// hongguo-play：红果解密播放 Worker（自建，不等上游发版）。
// 签名取址已内嵌：src/hongguo/ 为 Apache-2.0 纯 JS 客户端 fork
// (ichiwa-hongguo ← openhongguo，见其 LICENSE/NOTICE)，自建补丁
// 把设备风险标志清零（2026-12 风控后非零标志取址返回空体），
// 宿主层 src/host-worker.mjs 为自写纯 JS。2026-12-23 实测真实
// 一集取址+密钥+解密全链通。RESOLVER_URL 外部适配器仍可覆盖。
import { parseMoov, parseKey, decryptRange, importKey } from './cenc.mjs';
import { handleAccount, reportProgress } from './account.mjs';
import { installWorkerHost } from './host-worker.mjs';
import { HongguoClient } from './hongguo/client.js';

installWorkerHost();
let hgClient = null;
async function builtinResolve(q) {
  hgClient ||= new HongguoClient();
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
  let value;
  if (env.ALLOW_DIRECT === '1' && q.src && q.key) {
    const u = new URL(q.src);
    const local = ['127.0.0.1', 'localhost'].includes(u.hostname);
    if (u.protocol !== 'https:' && !local) throw Object.assign(new Error('direct src must be https'), { status: 400 });
    if (/^(10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.)/.test(u.hostname)) throw Object.assign(new Error('direct src private ip blocked'), { status: 400 });
    value = { url: q.src, key: q.key, codec: q.codec || 'hevc', definition: q.quality || 'direct' };
  } else if (env.RESOLVER_URL) {
    const r = await fetch(new URL('/resolve', env.RESOLVER_URL), {
      method: 'POST',
      headers: { 'content-type': 'application/json', ...(env.RESOLVER_TOKEN ? { authorization: `Bearer ${env.RESOLVER_TOKEN}` } : {}) },
      body: JSON.stringify({ series_id: q.series_id, episode: q.episode, episode_id: q.episode_id, quality: q.quality || 'auto' }),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok || !data.url) throw Object.assign(new Error(data.message || `resolver ${r.status}: 取址失败（上游空响应/风控时常见）`), { status: 502, code: data.code || 'RESOLVER_FAILED' });
    value = data; // {url,key,codec,definition,episode_id,title}
  } else {
    value = await builtinResolve(q); // 内置签名取址（默认）
  }
  resolveCache.set(cacheKey, { value, expires: Date.now() + 90_000 });
  if (resolveCache.size > 8) resolveCache.delete(resolveCache.keys().next().value);
  return value;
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

async function getPlan(url, totalHint) {
  const hit = planCache.get(url);
  if (hit) return hit;
  const headLen = Math.min(totalHint || 4 * 1024 * 1024, 4 * 1024 * 1024);
  const { buf, total } = await fetchRange(url, 0, headLen - 1);
  let plan;
  try { plan = parseMoov(buf); }
  catch (e) {
    if (String(e.message).includes('MOOV_INCOMPLETE') && total) {
      const more = await fetchRange(url, 0, Math.min(total, 16 * 1024 * 1024) - 1);
      plan = parseMoov(more.buf);
    } else throw e;
  }
  plan.total = total;
  planCache.set(url, plan);
  if (planCache.size > 4) planCache.delete(planCache.keys().next().value);
  return plan;
}

const progressReportAt = new Map();
async function play(request, env, url, ctx) {
  const q = Object.fromEntries(url.searchParams);
  if (!q.episode_id && !(q.series_id && q.episode) && !(env.ALLOW_DIRECT === '1' && q.src))
    return json({ error: 'BAD_PARAMS', message: '需 episode_id，或 series_id+episode' }, 400);
  const ep = await resolveEpisode(env, q);
  const key = await importKey(parseKey(ep.key));
  const plan = await getPlan(ep.url);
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
  const CHUNK = 1024 * 1024;
  const stream = new ReadableStream({
    async pull(controller) {
      if (this.pos === undefined) this.pos = start;
      if (this.pos > end) return controller.close();
      const chunkEnd = Math.min(this.pos + CHUNK - 1, end);
      try {
        const { buf } = await fetchRange(ep.url, this.pos, chunkEnd);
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
    if (url.pathname === '/rex-refresh') {
      // Rex globalAction 网页回调页：Rex 打开时附带 callback=rex://module-callback?...
      // 页面顶层跳转 callback 并追加 hg_fav_changed，唤起模块 hgFavRefresh 刷新收藏行。
      const html = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
        + '<title>刷新红果收藏</title><body style="font-family:-apple-system,sans-serif;text-align:center;padding:48px 24px;color:#333">'
        + '<p>正在刷新红果收藏…</p><script>'
        + 'var cb=new URLSearchParams(location.search).get("callback")||"";'
        + 'if(/^(rex|rexnow):\/\/module-callback\?/.test(cb)||cb.indexOf("https://rexnow.tv/module-callback?")===0){'
        + 'var t=new URL(cb);t.searchParams.set("hg_fav_changed",String(Date.now()));location.href=t.toString();}'
        + 'else{document.body.innerHTML="<p>请在 Rex 里打开此页刷新红果收藏。</p>";}'
        + '<\/script></body>';
      return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
    }
    if (url.pathname === '/health')
      return json({ service: 'hongguo-play', ok: true, resolver: env.RESOLVER_URL ? 'external' : 'builtin', account: 'builtin-sms', accountVersion: 16 });
    if (!env.BRIDGE_TOKEN) return json({ error: 'TOKEN_NOT_CONFIGURED', message: '先设置 BRIDGE_TOKEN secret' }, 503);
    if (!authed(request, env, url)) return json({ error: 'UNAUTHORIZED' }, 401);
    try {
      if (url.pathname.startsWith('/account/')) return handleAccount(request, env, url);
      if (url.pathname === '/api/resolve') {
        const ep = await resolveEpisode(env, Object.fromEntries(url.searchParams));
        const { url: _u, key: _k, ...safe } = ep; // 地址与密钥不出 Worker
        return json({ ok: true, ...safe, play_url: `/play?${url.searchParams}` });
      }
      if (url.pathname === '/play' || url.pathname === '/stream') return await play(request, env, url, ctx);
      return json({ error: 'NOT_FOUND', routes: ['/health', '/api/resolve?series_id=&episode=', '/play?series_id=&episode=&q=', '/play?episode_id=', '/account/*'] }, 404);
    } catch (e) {
      return json({ error: e.code || 'PLAY_FAILED', message: String(e.message || e) }, e.status || 502);
    }
  },
};
