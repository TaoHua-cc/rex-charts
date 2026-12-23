// 自写 CENC (cenc-aes-ctr) 解析与原地解密。仅依据 ISO/IEC 23001-7 公开格式
// 与红果片源的已知封装特征（moov 前置、非分片 MP4、每样本 8 字节 IV、
// 无 subsample 为主）；未复制任何 GPL 项目代码。
// 关键约束：所有改写等长（encv->hvc1、sinf/senc/pssh->free），
// 因此明文与密文同长同偏移，Range 请求可逐段解密、互不依赖。

const u32 = (b, o) => (b[o] * 2 ** 24 + (b[o + 1] << 16) + (b[o + 2] << 8) + b[o + 3]) >>> 0;
const u16 = (b, o) => (b[o] << 8) + b[o + 1];
const typeAt = (b, o) => String.fromCharCode(b[o], b[o + 1], b[o + 2], b[o + 3]);

export function* boxes(b, start, end) {
  let o = start;
  while (o + 8 <= end) {
    let size = u32(b, o);
    const type = typeAt(b, o + 4);
    let header = 8;
    if (size === 1) { size = Number(BigInt(u32(b, o + 8)) * 4294967296n + BigInt(u32(b, o + 12))); header = 16; }
    else if (size === 0) size = end - o;
    if (size < header || o + size > end + 8) break;
    yield { type, start: o, size, header, body: o + header, end: Math.min(o + size, end) };
    o += size;
  }
}
const find = (b, s, e, t) => [...boxes(b, s, e)].find((x) => x.type === t);

function parseTenc(b, box) {
  const v = b[box.body];
  let o = box.body + 4; // version/flags
  if (v === 0) o += 1; // reserved
  else if (v === 1) {
    const pattern = (b[o] & 0x0f) | (b[o + 1] & 0x0f); o += 2;
    if (pattern !== 0) throw new Error('CENC_UNSUPPORTED: pattern encryption (cbcs)');
  }
  o += 1; // reserved
  const isProtected = b[o]; o += 1;
  const ivSize = b[o]; o += 1;
  const kid = b.slice(o, o + 16); o += 16;
  let constantIv = null;
  if (isProtected && ivSize === 0) {
    const n = b[o]; o += 1;
    constantIv = b.slice(o, o + n);
  }
  return { isProtected, ivSize, kid, constantIv };
}

function parseSenc(b, box, ivSize, constantIv) {
  const flags = (b[box.body + 1] << 16) | (b[box.body + 2] << 8) | b[box.body + 3];
  const hasSub = (flags & 0x2) !== 0;
  let o = box.body + 4;
  const count = u32(b, o); o += 4;
  const out = [];
  for (let i = 0; i < count; i++) {
    let iv;
    if (ivSize > 0) { iv = b.slice(o, o + ivSize); o += ivSize; }
    else iv = constantIv;
    let subs = null;
    if (hasSub) {
      const n = u16(b, o); o += 2; subs = [];
      for (let j = 0; j < n; j++) { subs.push({ clear: u16(b, o), prot: u32(b, o + 2) }); o += 6; }
    }
    out.push({ iv, subs });
  }
  return out;
}

// 解析 moov（head 为文件头字节，moov 须完整包含其中；base 为 head 在文件中的偏移，通常 0）
export function parseMoov(head, base = 0) {
  const moov = find(head, 0, head.length, 'moov');
  if (!moov) throw new Error('CENC_UNSUPPORTED: moov not in head (need moov-front file)');
  if (moov.end - moov.start > head.length - moov.start) throw new Error('MOOV_INCOMPLETE');
  const rewrites = []; // {offset(文件绝对), bytes}
  const samples = [];  // {offset,size,iv,subs}
  for (const pssh of boxes(head, moov.body, moov.end))
    if (pssh.type === 'pssh') rewrites.push({ offset: base + pssh.start + 4, bytes: enc('free') });

  for (const trak of boxes(head, moov.body, moov.end)) {
    if (trak.type !== 'trak') continue;
    const mdia = find(head, trak.body, trak.end, 'mdia');
    const minf = mdia && find(head, mdia.body, mdia.end, 'minf');
    const stbl = minf && find(head, minf.body, minf.end, 'stbl');
    if (!stbl) continue;
    // stsd -> encv/enca -> sinf(frma/tenc)
    let tenc = null;
    const stsd = find(head, stbl.body, stbl.end, 'stsd');
    if (stsd) {
      let o = stsd.body + 8; // version/flags + entry_count
      for (const entry of boxes(head, o, stsd.end)) {
        if (entry.type !== 'encv' && entry.type !== 'enca') continue;
        // sample entry 固定头：视频 78 字节、音频 28 字节（自 body 起）
        const fixed = entry.type === 'encv' ? 78 : 28;
        const sinf = find(head, entry.body + fixed, entry.end, 'sinf');
        if (!sinf) continue;
        const frma = find(head, sinf.body, sinf.end, 'frma');
        const schi = find(head, sinf.body, sinf.end, 'schi');
        const tencBox = schi && find(head, schi.body, schi.end, 'tenc');
        if (frma) rewrites.push({ offset: base + entry.start + 4, bytes: head.slice(frma.body, frma.body + 4) });
        rewrites.push({ offset: base + sinf.start + 4, bytes: enc('free') });
        if (tencBox) tenc = parseTenc(head, tencBox);
      }
    }
    if (!tenc || !tenc.isProtected) continue; // 未加密轨原样透传
    const sencBox = find(head, stbl.body, stbl.end, 'senc');
    if (!sencBox) throw new Error('CENC_UNSUPPORTED: protected track without senc in stbl');
    rewrites.push({ offset: base + sencBox.start + 4, bytes: enc('free') });
    const senc = parseSenc(head, sencBox, tenc.ivSize, tenc.constantIv);

    const stsz = find(head, stbl.body, stbl.end, 'stsz');
    const stsc = find(head, stbl.body, stbl.end, 'stsc');
    const stco = find(head, stbl.body, stbl.end, 'stco');
    const co64 = find(head, stbl.body, stbl.end, 'co64');
    if (!stsz || !stsc || (!stco && !co64)) throw new Error('CENC_UNSUPPORTED: missing stsz/stsc/stco');
    const uniform = u32(head, stsz.body + 4);
    const count = u32(head, stsz.body + 8);
    const sizes = Array.from({ length: count }, (_, i) => uniform || u32(head, stsz.body + 12 + i * 4));
    const chunkOffsets = [];
    if (stco) { const n = u32(head, stco.body + 4); for (let i = 0; i < n; i++) chunkOffsets.push(u32(head, stco.body + 8 + i * 4)); }
    else { const n = u32(head, co64.body + 4); for (let i = 0; i < n; i++) chunkOffsets.push(Number(BigInt(u32(head, co64.body + 8 + i * 8)) * 4294967296n + BigInt(u32(head, co64.body + 12 + i * 8)))); }
    const runs = [];
    { const n = u32(head, stsc.body + 4); for (let i = 0; i < n; i++) runs.push({ first: u32(head, stsc.body + 8 + i * 12), per: u32(head, stsc.body + 12 + i * 12) }); }
    let idx = 0;
    for (let c = 0; c < chunkOffsets.length && idx < count; c++) {
      let per = runs[0].per;
      for (const r of runs) if (c + 1 >= r.first) per = r.per;
      let off = chunkOffsets[c];
      for (let s = 0; s < per && idx < count; s++, idx++) {
        const encInfo = senc[idx] || { iv: tenc.constantIv, subs: null };
        samples.push({ offset: off, size: sizes[idx], iv: encInfo.iv, subs: encInfo.subs });
        off += sizes[idx];
      }
    }
  }
  samples.sort((a, b) => a.offset - b.offset);
  return { samples, rewrites, moovEnd: base + moov.end };
}
const enc = (s) => new TextEncoder().encode(s);

export function parseKey(key) {
  if (!key) throw new Error('missing content key');
  const k = String(key).trim();
  if (/^[0-9a-fA-F]{32}$/.test(k)) return Uint8Array.from(k.match(/../g), (h) => parseInt(h, 16));
  const bin = atob(k.replace(/-/g, '+').replace(/_/g, '/'));
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  if (bytes.length !== 16) throw new Error('content key must be 16 bytes');
  return bytes;
}

// counter 高位放 IV（8 字节 IV 时低 64 位为块计数），与 cenc-aes-ctr 一致。
function counterFor(iv, blockIndex) {
  const c = new Uint8Array(16);
  c.set(iv.slice(0, Math.min(iv.length, 16)), 0);
  let carry = BigInt(blockIndex);
  for (let i = 15; i >= 8 && carry > 0n; i--) {
    const sum = BigInt(c[i]) + (carry & 0xffn);
    c[i] = Number(sum & 0xffn); carry = (carry >> 8n) + (sum >> 8n);
  }
  return c;
}

// 就地解密 buf（buf 对应文件区间 [fileStart, fileStart+buf.length)）
export async function decryptRange(buf, fileStart, plan, cryptoKey) {
  const fileEnd = fileStart + buf.length;
  for (const r of plan.rewrites)
    for (let i = 0; i < r.bytes.length; i++) {
      const p = r.offset + i;
      if (p >= fileStart && p < fileEnd) buf[p - fileStart] = r.bytes[i];
    }
  // 二分找第一个可能相交的样本
  let lo = 0, hi = plan.samples.length;
  while (lo < hi) { const m = (lo + hi) >> 1; if (plan.samples[m].offset + plan.samples[m].size <= fileStart) lo = m + 1; else hi = m; }
  const jobs = [];
  for (let i = lo; i < plan.samples.length; i++) {
    const s = plan.samples[i];
    if (s.offset >= fileEnd) break;
    if (!s.iv) continue;
    const segments = [];
    if (s.subs) { let p = s.offset; for (const sub of s.subs) { p += sub.clear; segments.push([p, sub.prot]); p += sub.prot; } }
    else segments.push([s.offset, s.size]);
    for (const [segStart, segLen] of segments) {
      const a = Math.max(segStart, fileStart), b = Math.min(segStart + segLen, fileEnd);
      if (a >= b) continue;
      jobs.push([s, segStart, a, b]);
    }
  }
  // 逐样本解密并行执行（旧版串行 await，每块上百次往返）
  await Promise.all(jobs.map(async ([s, segStart, a, b]) => {
    const within = a - segStart;
    const block = Math.floor(within / 16);
    const skip = within % 16;
    const input = new Uint8Array(skip + (b - a));
    input.set(buf.subarray(a - fileStart, b - fileStart), skip);
    const plain = new Uint8Array(await crypto.subtle.decrypt(
      { name: 'AES-CTR', counter: counterFor(s.iv, block), length: 64 }, cryptoKey, input));
    buf.set(plain.subarray(skip), a - fileStart);
  }));
  return buf;
}

export async function importKey(keyBytes) {
  return crypto.subtle.importKey('raw', keyBytes, { name: 'AES-CTR' }, false, ['decrypt']);
}
