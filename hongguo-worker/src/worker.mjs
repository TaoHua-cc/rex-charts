// hongguo-play：红果解密播放 Worker（自建，不等上游发版）。
// 签名取址已内嵌：src/hongguo/ 为 Apache-2.0 纯 JS 客户端 fork
// (ichiwa-hongguo ← openhongguo，见其 LICENSE/NOTICE)，自建补丁
// 把设备风险标志清零（2026-12 风控后非零标志取址返回空体），
// 宿主层 src/host-worker.mjs 为自写纯 JS。2026-12-23 实测真实
// 一集取址+密钥+解密全链通。
import { parseMoov, parseKey, decryptRange, importKey } from './cenc.mjs';
import { handleAccount, reportProgress } from './account.mjs';
import { installWorkerHost } from './host-worker.mjs';
import { HongguoClient } from './hongguo/client.js';

installWorkerHost();
let hgClient = null;
async function builtinResolve(q, env) {
  hgClient ||= new HongguoClient();
  // 设备档案跨 isolate 持久化（DO）：内存 storage 每次冷启动都要重新注册
  // 匿名设备（实测约 3s）。预载后 ensureGuest 直接复用；取址后回存最新档案。
  try {
    if (!globalThis.host.storage.get('hongguo_device_profile')) {
      const stub = env?.SESSION_DO?.get(env.SESSION_DO.idFromName('session'));
      if (stub) {
        const r = await stub.fetch('https://do/profile-get');
        const d = await r.json().catch(() => ({}));
        if (d.profile) globalThis.host.storage.set('hongguo_device_profile', d.profile);
      }
    }
  } catch {}
  let epId = q.episode_id;
  let title; let durationMs = 0; let episodeCount = 0; let epNumber = Number(q.episode) || 0;
  if (!epId) {
    const detail = await hgClient.getSeriesDetail(String(q.series_id));
    title = detail.series?.title;
    const ep = detail.episodes.find((e) => e.number === Number(q.episode)) || detail.episodes[Number(q.episode) - 1];
    if (!ep) throw Object.assign(new Error('episode not found'), { status: 404 });
    epId = ep.id; durationMs = Math.round((ep.durationSeconds || 0) * 1000); episodeCount = detail.episodes.length; epNumber = ep.number || epNumber;
  }
  const pb = await hgClient.resolvePlayback(String(epId));
  try {
    const profile = globalThis.host.storage.get('hongguo_device_profile');
    const stub = env?.SESSION_DO?.get(env.SESSION_DO.idFromName('session'));
    if (profile && stub) await stub.fetch('https://do/profile-put', { method: 'POST', body: JSON.stringify({ profile }) });
  } catch {}
  const key = hgClient.contentKey(pb);
  if (pb.protected && !key?.hex) throw Object.assign(new Error('no content key'), { status: 502, code: 'NO_CONTENT_KEY' });
  const streams = [...pb.streams].sort((a, b) => (b.bitrate || 0) - (a.bitrate || 0));
  const pick = q.quality && q.quality !== 'auto' ? streams.find((x) => x.definition === q.quality) || streams[0] : streams[0];
  return { url: pick.url, key: key?.hex, codec: pick.codec, definition: pick.definition, episode_id: String(epId), title, durationMs, episodeCount, episode: epNumber, series_id: q.series_id || '' };
}

const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const resolveCache = new Map(); // isolate 内短缓存，避免每 Range 都取址
const planCache = new Map();

function authed(request, env, url) {
  if (!env.BRIDGE_TOKEN) return false;
  const got = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '') || url.searchParams.get('at') || '';
  if (got.length !== env.BRIDGE_TOKEN.length) return false;
  let diff = 0;
  for (let i = 0; i < got.length; i++) diff |= got.charCodeAt(i) ^ env.BRIDGE_TOKEN.charCodeAt(i);
  return diff === 0;
}

async function resolveEpisode(env, q) {
  q.quality = q.quality || q.q || 'auto';
  const cacheKey = `${q.series_id || ''}|${q.episode_id || ''}|${q.episode || ''}|${q.quality}`;
  const hit = resolveCache.get(cacheKey);
  if (hit && hit.expires > Date.now()) return hit.value;
  // 跨 isolate 共享取址缓存（DO）：播放器多 Range 请求常落不同 isolate，
  // 内存缓存命中不了，每次都要重新注册设备+取址（实测数秒）。5 分钟内复用，
  // 签名地址过期时 play() 的 CDN 403 重试会清缓存重取。
  try {
    const stub = env.SESSION_DO?.get(env.SESSION_DO.idFromName('session'));
    if (stub) {
      const r = await stub.fetch('https://do/resolve-get?k=' + encodeURIComponent(cacheKey));
      const d = await r.json().catch(() => ({}));
      if (d.value && d.expires > Date.now()) {
        resolveCache.set(cacheKey, { value: d.value, expires: d.expires });
        return d.value;
      }
    }
  } catch {}
  const value = await builtinResolve(q, env);
  const expires = Date.now() + 300_000;
  resolveCache.set(cacheKey, { value, expires });
  if (resolveCache.size > 8) resolveCache.delete(resolveCache.keys().next().value);
  try {
    const stub = env.SESSION_DO?.get(env.SESSION_DO.idFromName('session'));
    if (stub) await stub.fetch('https://do/resolve-put', { method: 'POST', body: JSON.stringify({ k: cacheKey, value, expires }) });
  } catch {}
  return value;
}
async function clearResolveCache(env, q) {
  const cacheKey = `${q.series_id || ''}|${q.episode_id || ''}|${q.episode || ''}|${q.quality || q.q || 'auto'}`;
  resolveCache.delete(cacheKey);
  try {
    const stub = env.SESSION_DO?.get(env.SESSION_DO.idFromName('session'));
    if (stub) await stub.fetch('https://do/resolve-put', { method: 'POST', body: JSON.stringify({ k: cacheKey, value: null, expires: 0 }) });
  } catch {}
}

async function fetchRange(url, start, end) {
  const r = await fetch(url, { headers: { range: `bytes=${start}-${end}` } });
  if (r.status !== 206 && r.status !== 200) throw Object.assign(new Error(`cdn ${r.status}`), { status: 502 });
  const buf = new Uint8Array(await r.arrayBuffer());
  const cr = r.headers.get('content-range');
  const total = cr ? Number(cr.split('/')[1]) : (r.headers.get('content-length') ? Number(r.headers.get('content-length')) : null);
  if (r.status === 200 && start > 0) return { buf: buf.slice(start, end + 1), total: buf.length, status: 206 };
  return { buf, total, status: r.status };
}

async function getPlan(url) {
  const hit = planCache.get(url);
  if (hit) return hit;
  // moov 实测约 216KB；旧版固定拉 4MB 头，CDN 大 Range 限速实测 15.6s，
  // 是播放加载慢的主因。先拉 512KB，不够再按 moov box 实际大小补拉。
  let { buf, total } = await fetchRange(url, 0, 512 * 1024 - 1);
  let plan;
  try { plan = parseMoov(buf); }
  catch (e) {
    if (!String(e.message).includes('MOOV_INCOMPLETE')) throw e;
    let need = 2 * 1024 * 1024;
    // 从已拉字节里读 moov box 大小，精确补拉到 moov 结束
    for (let o = 0; o + 8 <= buf.length;) {
      const size = (buf[o] * 2 ** 24 + (buf[o + 1] << 16) + (buf[o + 2] << 8) + buf[o + 3]) >>> 0;
      const type = String.fromCharCode(buf[o + 4], buf[o + 5], buf[o + 6], buf[o + 7]);
      if (type === 'moov' && size > 8) { need = o + size; break; }
      if (size < 8) break;
      o += size;
    }
    if (total) need = Math.min(need, total);
    const more = await fetchRange(url, 0, need - 1);
    buf = more.buf; total = more.total || total;
    plan = parseMoov(buf);
  }
  plan.total = total;
  plan.head = buf; // 首块直接复用，不再重复拉取
  planCache.set(url, plan);
  if (planCache.size > 4) planCache.delete(planCache.keys().next().value);
  return plan;
}

const progressReportAt = new Map();
async function play(request, env, url, ctx) {
  const q = Object.fromEntries(url.searchParams);
  if (!q.episode_id && !(q.series_id && q.episode))
    return json({ error: 'BAD_PARAMS', message: '需 episode_id，或 series_id+episode' }, 400);
  let ep = await resolveEpisode(env, q);
  let plan;
  try { plan = await getPlan(ep.url); }
  catch (e) {
    if (!/cdn (403|410)/.test(String(e.message || e))) throw e;
    await clearResolveCache(env, q); // 签名地址过期：清缓存重新取址再试一次
    ep = await resolveEpisode(env, q);
    plan = await getPlan(ep.url);
  }
  const key = await importKey(parseKey(ep.key));
  const total = plan.total;
  if (!total) return json({ error: 'NO_CONTENT_LENGTH' }, 502);
  let start = 0, end = total - 1, status = 200;
  const range = request.headers.get('range');
  if (range) {
    const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (!m) return json({ error: 'BAD_RANGE' }, 416);
    if (m[1] === '') { const n = Number(m[2]); start = Math.max(0, total - n); }
    else { start = Number(m[1]); end = m[2] === '' ? total - 1 : Math.min(Number(m[2]), total - 1); }
    if (start > end || start >= total) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${total}` } });
    status = 206;
  }
  const headers = {
    'content-type': 'video/mp4', 'accept-ranges': 'bytes',
    'content-length': String(end - start + 1), 'cache-control': 'private, no-store',
    ...(status === 206 ? { 'content-range': `bytes ${start}-${end}/${total}` } : {}),
  };
  // 进度回写推断：Range 起点/总长×时长≈播放位置（缓冲预取偏前，集数准、
  // 秒数近似）。同集 20 秒节流、位置前进才报；ctx.waitUntil 不阻塞播放。
  try {
    const sid = q.series_id || ep.series_id;
    if (sid && ep.episode_id && ep.durationMs > 0 && range && start > 0) {
      const posMs = Math.floor((start / total) * ep.durationMs);
      const key2 = sid + ':' + ep.episode_id;
      const last = progressReportAt.get(key2) || { at: 0, pos: 0 };
      if (posMs > 3000 && posMs > last.pos && Date.now() - last.at > 20000) {
        progressReportAt.set(key2, { at: Date.now(), pos: posMs });
        if (progressReportAt.size > 32) progressReportAt.delete(progressReportAt.keys().next().value);
        const task = reportProgress(env, { seriesId: sid, episode: ep.episode || Number(q.episode) || 1, episodeId: ep.episode_id, positionMs: posMs, durationMs: ep.durationMs, episodeCount: ep.episodeCount });
        if (ctx?.waitUntil) ctx.waitUntil(task); else task.catch(() => {});
      }
    }
  } catch {}
  if (request.method === 'HEAD') return new Response(null, { status, headers });
  // 分块解密转发：每块独立 Range 拉取+解密，背压由运行时处理，不整片入内存
  const CHUNK = 512 * 1024;
  const fetchChunk = async (pos) => {
    const chunkEnd = Math.min(pos + CHUNK - 1, end);
    let buf;
    if (plan.head && pos < plan.head.length) {
      buf = plan.head.slice(pos, Math.min(chunkEnd + 1, plan.head.length));
      if (buf.length < chunkEnd - pos + 1) {
        const rest = await fetchRange(ep.url, pos + buf.length, chunkEnd);
        const merged = new Uint8Array(chunkEnd - pos + 1);
        merged.set(buf); merged.set(rest.buf.subarray(0, merged.length - buf.length), buf.length);
        buf = merged;
      }
    } else {
      buf = (await fetchRange(ep.url, pos, chunkEnd)).buf;
    }
    return { buf, chunkEnd };
  };
  let nextFetch = null;
  const stream = new ReadableStream({
    async pull(controller) {
      if (this.pos === undefined) this.pos = start;
      if (this.pos > end) return controller.close();
      try {
        const cur = nextFetch || fetchChunk(this.pos);
        nextFetch = null;
        const { buf, chunkEnd } = await cur;
        // 解密当前块的同时预取下一块，串行等待变并行
        if (chunkEnd < end) { nextFetch = fetchChunk(chunkEnd + 1); nextFetch.catch(() => {}); }
        const plain = await decryptRange(buf.slice(), this.pos, plan, key);
        controller.enqueue(plain);
        this.pos = chunkEnd + 1;
      } catch (e) { controller.error(e); }
    },
  });
  return new Response(stream, { status, headers });
}

// 服务端登录态持久层（单用户）：sealed session 存 DO，跨 isolate/重启不丢。
export class SessionStore {
  constructor(state) { this.state = state; }
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/profile-get') return json({ profile: (await this.state.storage.get('deviceProfile')) || '' });
    if (url.pathname === '/profile-put') { const d = await request.json().catch(() => ({})); if (d.profile) await this.state.storage.put('deviceProfile', d.profile); return json({ ok: true }); }
    if (url.pathname === '/resolve-get') { const all = (await this.state.storage.get('resolveCache')) || {}; return json(all[url.searchParams.get('k')] || {}); }
    if (url.pathname === '/resolve-put') { const d = await request.json().catch(() => ({})); const all = (await this.state.storage.get('resolveCache')) || {}; if (d.value) all[d.k] = { value: d.value, expires: d.expires }; else delete all[d.k]; for (const k of Object.keys(all)) if (!(all[k].expires > Date.now())) delete all[k]; await this.state.storage.put('resolveCache', all); return json({ ok: true }); }
    if (url.pathname === '/fav-get') return json((await this.state.storage.get('favCache')) || {});
    if (url.pathname === '/fav-put') { const d = await request.json().catch(() => ({})); if (d.items) await this.state.storage.put('favCache', d); return json({ ok: true }); }
    if (url.pathname === '/fav-clear') { await this.state.storage.delete('favCache'); return json({ ok: true }); }
    if (url.pathname === '/put') {
      const d = await request.json().catch(() => ({}));
      if (d.session) await this.state.storage.put('session', d.session);
      else await this.state.storage.delete('session');
      return json({ ok: true });
    }
    return json({ session: (await this.state.storage.get('session')) || '' });
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/health')
      return json({ service: 'hongguo-play', ok: true, resolver: 'builtin', account: 'builtin-sms', accountVersion: 21 });
    if (!env.BRIDGE_TOKEN) return json({ error: 'TOKEN_NOT_CONFIGURED', message: '先设置 BRIDGE_TOKEN secret' }, 503);
    if (!authed(request, env, url)) return json({ error: 'UNAUTHORIZED' }, 401);
    try {
      if (url.pathname.startsWith('/account/')) return handleAccount(request, env, url);
      if (url.pathname === '/play') return await play(request, env, url, ctx);
      return json({ error: 'NOT_FOUND', routes: ['/health', '/play?series_id=&episode=', '/play?episode_id=', '/account/*'] }, 404);
    } catch (e) {
      return json({ error: e.code || 'PLAY_FAILED', message: String(e.message || e) }, e.status || 502);
    }
  },
};
