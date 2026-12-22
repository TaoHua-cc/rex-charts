// host-worker.mjs — 自写纯 JS 宿主层，让 fork 的红果签名客户端
// (src/hongguo/, Apache-2.0, 见其 LICENSE/NOTICE) 能直接跑在
// Cloudflare Worker 里，不依赖外部取址适配器主机。
// 只实现客户端实际用到的子集：storage/cache(内存)、encoding、
// crypto.md5/sha256/aes-cbc-128/randomBytes/uuid。算法均为公开标准
// (RFC 1321 / FIPS 180-4 / FIPS 197) 的自写实现。

const te = new TextEncoder();
const td = new TextDecoder();
const toBytes = (d) => (typeof d === "string" ? te.encode(d) : d instanceof Uint8Array ? d : new Uint8Array(d));
const hexOf = (b) => [...b].map((x) => x.toString(16).padStart(2, "0")).join("");

// ---------- MD5 (RFC 1321) ----------
const MD5_S = [7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
export function md5Hex(data) {
  const msg = toBytes(data);
  const bitLen = msg.length * 8;
  const padded = new Uint8Array(((msg.length + 9 + 63) >> 6) << 6);
  padded.set(msg); padded[msg.length] = 0x80;
  const dv = new DataView(padded.buffer);
  dv.setUint32(padded.length - 8, bitLen >>> 0, true);
  dv.setUint32(padded.length - 4, Math.floor(bitLen / 4294967296), true);
  let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
  const M = new Int32Array(16);
  for (let off = 0; off < padded.length; off += 64) {
    for (let i = 0; i < 16; i++) M[i] = dv.getInt32(off + i * 4, true);
    let A = a0, B = b0, C = c0, D = d0;
    for (let i = 0; i < 64; i++) {
      let F, g;
      if (i < 16) { F = (B & C) | (~B & D); g = i; }
      else if (i < 32) { F = (D & B) | (~D & C); g = (5 * i + 1) % 16; }
      else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) % 16; }
      else { F = C ^ (B | ~D); g = (7 * i) % 16; }
      const K = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) | 0;
      F = (F + A + K + M[g]) | 0;
      A = D; D = C; C = B;
      B = (B + ((F << MD5_S[i]) | (F >>> (32 - MD5_S[i])))) | 0;
    }
    a0 = (a0 + A) | 0; b0 = (b0 + B) | 0; c0 = (c0 + C) | 0; d0 = (d0 + D) | 0;
  }
  const out = new Uint8Array(16); const odv = new DataView(out.buffer);
  [a0, b0, c0, d0].forEach((v, i) => odv.setInt32(i * 4, v, true));
  return hexOf(out);
}

// ---------- SHA-256 (FIPS 180-4) ----------
const SHA_K = [];
{ const primes = []; for (let n = 2; primes.length < 64; n++) { if (primes.every((p) => n % p)) primes.push(n); }
  for (const p of primes) { const c = Math.cbrt(p); SHA_K.push(Math.floor((c - Math.floor(c)) * 4294967296)); } }
export function sha256Hex(data) {
  const msg = toBytes(data);
  const bitLen = msg.length * 8;
  const padded = new Uint8Array(((msg.length + 9 + 63) >> 6) << 6);
  padded.set(msg); padded[msg.length] = 0x80;
  const dv = new DataView(padded.buffer);
  dv.setUint32(padded.length - 4, bitLen >>> 0);
  dv.setUint32(padded.length - 8, Math.floor(bitLen / 4294967296));
  let H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const W = new Int32Array(64);
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  for (let off = 0; off < padded.length; off += 64) {
    for (let i = 0; i < 16; i++) W[i] = dv.getInt32(off + i * 4);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(W[i-15],7) ^ rotr(W[i-15],18) ^ (W[i-15] >>> 3);
      const s1 = rotr(W[i-2],17) ^ rotr(W[i-2],19) ^ (W[i-2] >>> 10);
      W[i] = (W[i-16] + s0 + W[i-7] + s1) | 0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e,6) ^ rotr(e,11) ^ rotr(e,25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + SHA_K[i] + W[i]) | 0;
      const S0 = rotr(a,2) ^ rotr(a,13) ^ rotr(a,22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) | 0;
      h=g; g=f; f=e; e=(d+t1)|0; d=c; c=b; b=a; a=(t1+t2)|0;
    }
    H = H.map((v, i) => (v + [a,b,c,d,e,f,g,h][i]) | 0);
  }
  const out = new Uint8Array(32); const odv = new DataView(out.buffer);
  H.forEach((v, i) => odv.setInt32(i * 4, v));
  return hexOf(out);
}

// ---------- AES-128 (FIPS 197), CBC only ----------
const SBOX = new Uint8Array(256), INV_SBOX = new Uint8Array(256);
{ const p = new Uint8Array(256), q = new Uint8Array(256);
  let x = 1, y = 1;
  do { x = x ^ ((x << 1) & 0xff) ^ (x & 0x80 ? 0x1b : 0);
       y ^= (y << 1) & 0xff; y ^= (y << 2) & 0xff; y ^= (y << 4) & 0xff; y &= 0xff;
       if (y & 0x80) y ^= 0x09; y &= 0xff;
       const s = (y ^ ((y << 1) | (y >> 7)) ^ ((y << 2) | (y >> 6)) ^ ((y << 3) | (y >> 5)) ^ ((y << 4) | (y >> 4)) ^ 0x63) & 0xff;
       p[x] = s; q[s] = x;
     } while (x !== 1);
  p[0] = 0x63; q[0x63] = 0;
  SBOX.set(p); INV_SBOX.set(q); }
const xtime = (a) => ((a << 1) ^ (a & 0x80 ? 0x1b : 0)) & 0xff;
const mul = (a, b) => { let r = 0; while (b) { if (b & 1) r ^= a; a = xtime(a); b >>= 1; } return r; };
function expandKey(key) {
  const w = new Uint8Array(176); w.set(key);
  let rcon = 1;
  for (let i = 16; i < 176; i += 4) {
    let t = [w[i-4], w[i-3], w[i-2], w[i-1]];
    if (i % 16 === 0) { t = [SBOX[t[1]] ^ rcon, SBOX[t[2]], SBOX[t[3]], SBOX[t[0]]]; rcon = xtime(rcon); }
    for (let j = 0; j < 4; j++) w[i+j] = w[i-16+j] ^ t[j];
  }
  return w;
}
function aesBlock(block, w, decrypt) {
  const s = new Uint8Array(block);
  const addRK = (round) => { for (let i = 0; i < 16; i++) s[i] ^= w[round * 16 + i]; };
  const shift = (inv) => { const t = new Uint8Array(s);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++)
      s[c*4+r] = t[((c + (inv ? 4-r : r)) % 4)*4 + r]; };
  const mix = (inv) => { for (let c = 0; c < 4; c++) { const a = [s[c*4],s[c*4+1],s[c*4+2],s[c*4+3]];
    const m = inv ? [14,11,13,9] : [2,3,1,1];
    for (let r = 0; r < 4; r++) s[c*4+r] = mul(a[0],m[(4-r)%4]) ^ mul(a[1],m[(5-r)%4]) ^ mul(a[2],m[(6-r)%4]) ^ mul(a[3],m[(7-r)%4]); } };
  if (!decrypt) {
    addRK(0);
    for (let round = 1; round < 10; round++) { for (let i=0;i<16;i++) s[i]=SBOX[s[i]]; shift(false); mix(false); addRK(round); }
    for (let i=0;i<16;i++) s[i]=SBOX[s[i]]; shift(false); addRK(10);
  } else {
    addRK(10);
    for (let round = 9; round >= 1; round--) { shift(true); for (let i=0;i<16;i++) s[i]=INV_SBOX[s[i]]; addRK(round); mix(true); }
    shift(true); for (let i=0;i<16;i++) s[i]=INV_SBOX[s[i]]; addRK(0);
  }
  return s;
}
export function aesCbc({ mode, key, iv, data, decrypt = false, padding = "pkcs7" }) {
  if (mode !== "cbc") throw new Error(`host aes: only cbc, got ${mode}`);
  const k = toBytes(key); if (k.length !== 16) throw new Error("host aes: only 128-bit key");
  let input = toBytes(data);
  if (!decrypt && padding === "pkcs7") {
    const pad = 16 - (input.length % 16);
    const t = new Uint8Array(input.length + pad); t.set(input); t.fill(pad, input.length); input = t;
  }
  const w = expandKey(k);
  const out = new Uint8Array(input.length);
  let prev = toBytes(iv).slice(0, 16);
  for (let off = 0; off < input.length; off += 16) {
    const block = input.subarray(off, off + 16);
    if (!decrypt) {
      const x = block.map((b, i) => b ^ prev[i]);
      const enc = aesBlock(x, w, false);
      out.set(enc, off); prev = enc;
    } else {
      const dec = aesBlock(block, w, true);
      out.set(dec.map((b, i) => b ^ prev[i]), off);
      prev = new Uint8Array(block);
    }
  }
  if (decrypt && padding === "pkcs7") return out.subarray(0, out.length - out[out.length - 1]);
  return out;
}

// ---------- host ----------
export function installWorkerHost() {
  if (globalThis.host) return globalThis.host;
  const storageMap = new Map(), cacheMap = new Map();
  const host = {
    storage: {
      get: (k) => storageMap.get(String(k)),
      set: (k, v) => storageMap.set(String(k), String(v)),
      delete: (k) => storageMap.delete(String(k)),
    },
    cache: {
      get(k) { const e = cacheMap.get(String(k)); if (!e) return undefined;
        if (e.exp && e.exp <= Date.now()) { cacheMap.delete(String(k)); return undefined; } return e.v; },
      set(k, v, ttl) { cacheMap.set(String(k), { v: String(v), exp: ttl > 0 ? Date.now() + ttl * 1000 : null }); },
      add(k, v, ttl) { if (host.cache.get(k) !== undefined) return false; host.cache.set(k, v, ttl); return true; },
      delete: (k) => cacheMap.delete(String(k)),
    },
    crypto: {
      md5: (d) => md5Hex(d),
      sha256: (d) => sha256Hex(d),
      sha1: () => { throw new Error("host sha1 not implemented"); },
      hmac: () => { throw new Error("host hmac not implemented"); },
      aes: (opts) => aesCbc(opts),
      randomBytes: (n) => crypto.getRandomValues(new Uint8Array(n)),
      uuid: () => crypto.randomUUID(),
    },
    encoding: {
      utf8: (s) => te.encode(String(s)),
      fromUtf8: (b) => td.decode(toBytes(b)),
      hex: (b) => hexOf(toBytes(b)),
      fromHex: (s) => Uint8Array.from(String(s).trim().match(/../g) || [], (h) => parseInt(h, 16)),
      base64: (b) => btoa(String.fromCharCode(...toBytes(b))),
      fromBase64: (s) => { let n = String(s).trim().replace(/-/g, "+").replace(/_/g, "/");
        while (n.length % 4) n += "=";
        return Uint8Array.from(atob(n), (c) => c.charCodeAt(0)); },
      gunzip: () => { throw new Error("host gunzip not implemented (fetch auto-decompresses)"); },
    },
  };
  globalThis.host = host;
  return host;
}
