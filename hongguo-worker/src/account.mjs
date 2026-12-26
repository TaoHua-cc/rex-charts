// 红果账号：短信登录 + 收藏/预约/历史（只读、低频）。
// 协议形状依据公开实现 sssdex/dsh-hongguo 的端点说明与本地拦截验证自写：
//  passport security.snssdk.com send_code/sms_login，账号 api fqnovel bookshelf 等。
// session 无状态：cookie 经 AES-GCM（BRIDGE_TOKEN 派生）加密成 sealed blob
// 返回模块存 Rex 本地，每次请求带回 Worker 解密；明文 cookie 永不下发、
// 不落日志、不进 GitHub。播放继续走匿名身份，与账号身份分离。
import { signRequest } from './hongguo/sign/request.js';
import { VERSION_NAME, VERSION_CODE, userAgent } from './hongguo/protocol/app.js';
import { HongguoClient } from './hongguo/client.js';

const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type, authorization', 'access-control-allow-methods': 'GET, POST, OPTIONS' } });
const API = 'https://api5-normal-sinfonlinea.fqnovel.com';
const PASSPORT = 'https://security.snssdk.com';

async function deriveKey(env) {
  const secret = env.SESSION_SECRET || env.BRIDGE_TOKEN;
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('hongguo-session:' + secret));
  return crypto.subtle.importKey('raw', hash, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
}
export async function seal(env, obj) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await deriveKey(env), new TextEncoder().encode(JSON.stringify(obj))));
  const all = new Uint8Array(iv.length + ct.length); all.set(iv); all.set(ct, iv.length);
  let bin = ''; for (const b of all) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export async function unseal(env, s) {
  const bin = atob(String(s).replace(/-/g, '+').replace(/_/g, '/'));
  const all = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: all.slice(0, 12) }, await deriveKey(env), all.slice(12));
  return JSON.parse(new TextDecoder().decode(pt));
}

let cachedDevice = null;
async function registeredDevice(sessionDevice) {
  if (sessionDevice?.deviceId && sessionDevice?.installId) return sessionDevice;
  if (cachedDevice) return cachedDevice;
  try {
    const prof = await new HongguoClient().ensureGuest(false);
    if (prof?.device_id_str && prof?.install_id_str) {
      cachedDevice = { deviceId: String(prof.device_id_str), installId: String(prof.install_id_str), cdid: prof.cdid || '', openudid: prof.openudid || '' };
      return cachedDevice;
    }
  } catch {}
  return null;
}

function pairs(extra = [], device = null) {
  const base = [
    ['ac', 'wifi'], ['channel', 'update_64'], ['aid', '8662'], ['app_name', 'novelread'],
    ['version_code', VERSION_CODE], ['version_name', VERSION_NAME], ['device_platform', 'android'],
    ['os', 'android'], ['ssmix', 'a'], ['device_type', '25053RT47C'], ['device_brand', 'Redmi'],
    ['language', 'zh'], ['os_api', '36'], ['os_version', '16'], ['manifest_version_code', VERSION_CODE],
    ['resolution', '1280*2772'], ['dpi', '520'], ['update_version_code', VERSION_CODE],
    ['host_abi', 'arm64-v8a'], ['dragon_device_type', 'phone'], ['pv_player', VERSION_CODE],
    ['compliance_status', '0'], ['need_personal_recommend', '1'], ['player_so_load', '1'], ['is_android_pad_screen', '0'],
  ];
  if (device) {
    base.unshift(['iid', device.installId], ['device_id', device.deviceId]);
    if (device.cdid) base.push(['cdid', device.cdid]);
    if (device.openudid) base.push(['openudid', device.openudid]);
  }
  return [...base, ...extra];
}

async function call(method, origin, path, extraPairs, { body = null, cookie = '', device = null, jsonBody = false, gzipBody = false } = {}) {
  const now = Date.now();
  let bodyBytes = body ? new TextEncoder().encode(body) : null;
  if (gzipBody && bodyBytes) bodyBytes = new Uint8Array(await new Response(new Blob([bodyBytes]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
  const { query, headers } = signRequest(path, pairs(extraPairs, device), now, device?.deviceId || '', VERSION_NAME, bodyBytes);
  headers['User-Agent'] = userAgent();
  headers['x-ss-dp'] = '8662'; headers.lc = '101';
  headers['x-reading-request'] = `${now}-${Math.floor(Math.random() * 2 ** 31)}`;
  if (cookie) headers.Cookie = cookie;
  if (body) headers['Content-Type'] = jsonBody ? 'application/json' : 'application/x-www-form-urlencoded';
  if (gzipBody) headers['Content-Encoding'] = 'gzip';
  const r = await fetch(`${origin}${path}?${query}`, { method, headers, body: gzipBody ? bodyBytes : (body || undefined) });
  const text = await r.text();
  let data; try { data = JSON.parse(text); } catch { throw Object.assign(new Error('上游返回非 JSON'), { status: 502 }); }
  const setCookies = typeof r.headers.getSetCookie === 'function' ? r.headers.getSetCookie() : [r.headers.get('set-cookie')].filter(Boolean);
  const cookies = {};
  for (const line of setCookies) { const p = String(line).split(';')[0]; const i = p.indexOf('='); if (i > 0) cookies[p.slice(0, i).trim()] = p.slice(i + 1).trim(); }
  return { data, cookies, status: r.status };
}

function bizError(data) {
  const d = data?.data || {};
  if (data?.message === 'error' || d.error_code) return { code: d.error_code, message: d.description || data.message || '登录失败' };
  if (data?.code && data.code !== 0) return { code: data.code, message: data.message || '账号接口失败' };
  return null;
}

const DATE_KEYS = ['schedule_publish_time','expected_publish_time','publish_at','publish_time','publishTime','online_time','onlineTime','release_time','releaseTime','launch_time','premiere_time','first_publish_time','next_update_time','update_time','online_date','release_date','expected_online_time','plan_online_time'];
function publishAtOf(...objs) {
  for (const o of objs) {
    if (!o || typeof o !== 'object') continue;
    for (const k of DATE_KEYS) {
      const v = o[k]; if (v === undefined || v === null || v === '' || v === 0) continue;
      const t = /^\d+$/.test(String(v)) ? (String(v).length > 10 ? Number(v) : Number(v) * 1000) : Date.parse(String(v).replace(' ', 'T'));
      if (t && !isNaN(t) && t > 946684800000) return new Date(t).toISOString();
    }
  }
  return '';
}
const onlineTextOf = (...objs) => {
  for (const o of objs) {
    if (!o || typeof o !== 'object') continue;
    for (const k of ['online_text','update_desc','update_text','publish_desc','release_desc','expected_online_text']) {
      const v = String(o[k] || '').trim();
      if (v && /上线|更新|开播/.test(v)) return v;
    }
  }
  return '';
};
const pickItems = (arr) => (Array.isArray(arr) ? arr : []).map((x) => {
  const v = x.video_data || x.series_data || x.book_data || x;
  return {
    // 书架行可能同时带 series_id/book_id/id 多个编号，全部留作匹配键，
    // 避免取消时因编号口径不同误判「已不在收藏」。
    ids: [...new Set([v.series_id, v.book_id, v.id, x.series_id, x.book_id, x.id, x.book_id_str].filter(Boolean).map(String))],
    id: String(v.series_id || v.book_id || v.id || x.series_id || x.book_id || ''),
    title: x.series_title || v.title || v.book_name || v.series_title || x.title || x.book_name || '',
    cover: x.series_cover_url || v.cover || v.cover_url || v.thumb_url || x.cover || x.thumb_url || '',
    episodeCount: Number(v.episode_cnt || v.episode_count || v.total_episode_count || x.episode_cnt || x.episode_count || 0),
    description: x.series_intro || v.abstract || v.description || v.video_desc || x.abstract || '',
    bookType: Number(x.book_type || v.book_type || 2),
    publishAt: publishAtOf(v, x),
    onlineText: onlineTextOf(v, x),
  };
}).filter((x) => /^\d+$/.test(x.id));

// 账号列表响应形状不一：收藏 data.video_shelf_info、预约 data.subscribe_items 等。
function listRows(data) {
  const d = data?.data;
  if (Array.isArray(d)) return d;
  if (!d || typeof d !== 'object') return [];
  for (const k of ['video_shelf_info', 'subscribe_items', 'data_list', 'list', 'books', 'items']) {
    if (Array.isArray(d[k])) return d[k];
  }
  return [];
}

async function enrich(cookie, items, device) {
  const missing = items.filter((x) => !x.cover || !x.episodeCount);
  if (!missing.length) return items;
  try {
    const ids = missing.map((x) => x.id).join(',');
    const { data } = await call('GET', API, '/reading/bookapi/multi-detail/v1/', [['book_ids', ids], ['need_video_detail', '1']], { cookie, device });
    const list = listRows(data);
    const byId = new Map(pickItems(Array.isArray(list) ? list : []).map((x) => [x.id, x]));
    return items.map((x) => ({ ...byId.get(x.id), ...Object.fromEntries(Object.entries(x).filter(([, v]) => v)), ...(x.reserved !== undefined ? { reserved: x.reserved } : {}), ...(x.isOnline !== undefined ? { isOnline: x.isOnline } : {}), ...(x.publishAt ? { publishAt: x.publishAt } : {}) }));
  } catch { return items; }
}


// 收藏全量读取（分页），供列表与写入后回读确认共用。
// 两个上游口径都要读：info/v1（带标题封面，列表展示用）与 list/v1
// （公开实现 dsh-hongguo 的收藏口径）。只查一个会误判：取消后 info
// 先消失、list/App 里还在时曾报「已同步」但 App 收藏未取消。
async function readShelf(cookie, device, path) {
  const seen = new Set(); const items = [];
  let offset = 0, ok = false, lastErr = null;
  for (let page = 0; page < 20; page++) {
    const extra = offset ? [['offset', String(offset)], ['count', '100']] : [['offset', '0'], ['count', '100']];
    const { data } = await call('GET', API, path, extra, { cookie, device }).catch((e) => ({ data: null, err: e }));
    const err = data ? bizError(data) : (lastErr = new Error('收藏接口请求失败'));
    if (err) { lastErr = err; break; }
    ok = true;
    for (const x of pickItems(listRows(data))) if (!seen.has(x.id)) { seen.add(x.id); items.push(x); }
    const d = data?.data || {};
    const next = Number(d.next_offset || 0);
    if (!d.has_more || next <= offset || !listRows(data).length) break;
    offset = next;
  }
  if (!ok) throw Object.assign(new Error(lastErr?.message || '收藏读取失败'), { status: 401, code: lastErr?.code });
  return items;
}
async function readFavorites(cookie, device) {
  return readShelf(cookie, device, '/reading/bookapi/bookshelf/video/info/v1/');
}
// 双口径收藏状态：任一口径含该 id（含编号变体）即视为仍在收藏。
async function shelfState(cookie, device, id) {
  const [info, list] = await Promise.all([
    readShelf(cookie, device, '/reading/bookapi/bookshelf/video/info/v1/').catch(() => null),
    readShelf(cookie, device, '/reading/bookapi/bookshelf/video/list/v1/').catch(() => null),
  ]);
  if (!info && !list) return null;
  const has = (arr) => !!arr?.some((x) => x.id === id || x.ids?.includes(id));
  const row = [...(info || []), ...(list || [])].find((x) => x.id === id || x.ids?.includes(id));
  return { info, list, inInfo: has(info), inList: has(list), present: has(info) || has(list), row };
}

// 写操作低频保护：同一登录态两次收藏写入至少间隔 2 秒（isolate 内记忆）。
const lastFavoriteWrite = new Map();
// 模块参数登录去重：首页行与已装模块会用同一组参数各调一次，
// 发码 50 秒内同号返回同一 pending 不重发短信；同号同码登录返回同一 session。
const loginPendingByPhone = new Map();
const loginSessionByKey = new Map();
// 服务端登录态（单用户个人 Worker，请求已过 BRIDGE_TOKEN 鉴权）：
// Rex 首页行是 widgetURL 独立实例，拿不到已装模块的 globalParams/storage，
// 靠客户端共享登录态真机不通。登录成功/任一带 session 的账号请求都把
// sealed session 存这里，首页行不带 session 也能读收藏；退出登录清除。
let serverSession = '';
// 内存只作缓存：isolate 随机/重启会丢，首页行请求落到新实例就报未登录
// （列表带 session 能看、首页行不带看不了）。持久层用 Durable Object，
// 任一实例读同一份；绑定缺失时退回内存。
async function loadServerSession(env) {
  if (serverSession) return serverSession;
  try {
    if (env.SESSION_DO) {
      const stub = env.SESSION_DO.get(env.SESSION_DO.idFromName('hongguo'));
      const r = await stub.fetch('https://session/get');
      const d = await r.json().catch(() => null);
      if (d && d.session) serverSession = d.session;
    }
  } catch (e) {}
  return serverSession;
}
async function saveServerSession(env, session) {
  serverSession = session || '';
  try {
    if (env.SESSION_DO) {
      const stub = env.SESSION_DO.get(env.SESSION_DO.idFromName('hongguo'));
      await stub.fetch('https://session/put', { method: 'POST', body: JSON.stringify({ session: serverSession }) });
    }
  } catch (e) {}
}


// 收藏列表服务端缓存+在途去重：榜单行菜单标题与收藏行并行读收藏，
// 无缓存时每路串行打上游 info+enrich（实测 2.7-4.2 秒）。8 秒缓存命中
// <100ms；收藏写入成功立即失效，下一次读取拿到新列表。
let favCache = null, favPromise = null;
// 内存缓存跨 isolate 不命中，共享缓存放 Durable Object：
// 任一实例读同一份，8 秒内直接命中。
async function favStore(env, op, payload) {
  try {
    if (!env?.SESSION_DO) return null;
    const stub = env.SESSION_DO.get(env.SESSION_DO.idFromName('hongguo'));
    const r = await stub.fetch('https://session/fav-' + op, payload ? { method: 'POST', body: JSON.stringify(payload) } : undefined);
    return await r.json().catch(() => null);
  } catch { return null; }
}
function invalidateFavCache(env) { favCache = null; favStore(env, 'clear', {}); }
async function getFavoritesCached(env, cookie, device) {
  if (favCache && Date.now() - favCache.at < 8000) return favCache.items;
  const shared = await favStore(env, 'get');
  if (shared?.items && Date.now() - shared.at < 8000) { favCache = shared; return shared.items; }
  if (favPromise) return favPromise;
  favPromise = (async () => {
    try {
      const items = await enrich(cookie, await readFavorites(cookie, device), device);
      favCache = { at: Date.now(), items };
      await favStore(env, 'put', favCache);
      return items;
    } finally { favPromise = null; }
  })();
  return favPromise;
}


// 观看历史/进度解析（形状核自公开实现 jackotom/hongguo-drama）：
// read_history/list data.data_list（需 full_field 等参数），
// read_progress/list data.video_data（book_types=2&limit=50）。
// 旧版无参数+pickItems 解析恒空。合并口径同上游：history 为准，
// progress 只更新仍在 history 里的剧（不复活已删记录），history
// 读不到时才用 progress 兜底。云端时间毫秒。
function parseHistoryRows(rows) {
  return (Array.isArray(rows) ? rows : []).map((row) => {
    if (!row || row.is_delete === true || row.is_delete === 1 || row.is_delete === '1') return null;
    const id = String(row.book_id_str || row.book_id || row.series_id || '').trim();
    const episodeId = String(row.vid || row.item_id || '').trim();
    if (!/^\d+$/.test(id)) return null;
    const rawTime = Number(row.read_timestamp_ms || row.last_watch_time) || 0;
    return {
      ids: [id], id,
      title: row.series_title || row.book_name || '',
      cover: row.series_cover_url || row.thumb_url || row.cover || '',
      episodeCount: Number(row.episode_cnt || row.episode_count || 0),
      description: '', bookType: 2,
      progress: {
        episodeIndex: Math.max(0, Math.floor(Number(row.vid_index) || 0)),
        episodeId,
        positionSec: Math.max(0, Math.round((Number(row.current_play_position ?? row.current_play_time) || 0) / 1000)),
        durationSec: Math.max(0, Math.round((Number(row.duration ?? row.current_total_time) || 0) / 1000)),
        updatedAt: rawTime > 0 && rawTime < 10_000_000_000 ? rawTime * 1000 : rawTime,
      },
    };
  }).filter(Boolean);
}
async function readHistory(cookie, device) {
  const [h, pr] = await Promise.all([
    call('GET', API, '/reading/bookapi/read_history/list/v1/', [['book_type','2'],['limit','0'],['offset','0'],['last_min_read_timestamp_ms','0'],['full_field','true'],['is_first_load','true'],['query_soft_deleted','false']], { cookie, device }).catch(() => null),
    call('GET', API, '/reading/bookapi/read_progress/list/v1/', [['book_types','2'],['limit','50']], { cookie, device }).catch(() => null),
  ]);
  const historyRows = h && !bizError(h.data) ? parseHistoryRows(h.data?.data?.data_list) : null;
  const progressRows = pr && !bizError(pr.data) ? parseHistoryRows(pr.data?.data?.video_data ?? pr.data?.video_data) : [];
  const byId = new Map((historyRows || []).map((x) => [x.id, x]));
  for (const row of progressRows) {
    const old = byId.get(row.id);
    if (historyRows) {
      if (old && row.progress.updatedAt >= old.progress.updatedAt)
        byId.set(row.id, { ...row, title: old.title || row.title, cover: old.cover || row.cover, episodeCount: row.episodeCount || old.episodeCount });
    } else if (!old || row.progress.updatedAt >= old.progress.updatedAt) byId.set(row.id, row);
  }
  return [...byId.values()].sort((a, b) => b.progress.updatedAt - a.progress.updatedAt).slice(0, 50);
}
// 进度回写（播放代理推断调用）：read_progress/upload + read_history/update，
// 字段核自公开实现。无登录态/失败静默返回 false，绝不影响播放。
export async function reportProgress(env, { seriesId, episode, episodeId, positionMs, durationMs, episodeCount }) {
  try {
    const sealed = await loadServerSession(env);
    if (!sealed || !/^\d+$/.test(String(seriesId)) || !/^\d+$/.test(String(episodeId || ''))) return false;
    const s = await unseal(env, sealed).catch(() => null);
    if (!s?.cookie) return false;
    const device = await registeredDevice(s.device);
    const playMs = Math.max(1000, Math.round(positionMs));
    const totalMs = Math.max(playMs, Math.round(durationMs) || playMs);
    const now = Date.now();
    const book = { book_id: String(seriesId), item_id: String(episodeId), vid_index: Math.max(1, Math.floor(episode) || 1), current_play_time: playMs, current_total_time: totalMs, episode_count: Math.max(0, Math.floor(episodeCount) || 0), read_timestamp_ms: now, book_type: 2, progress_rate: String(Math.min(1, playMs / totalMs)), player_cumulative_total_duration: playMs };
    const r1 = await call('POST', API, '/reading/bookapi/read_progress/upload/v1/', [], { body: JSON.stringify({ books: [book], write_mode: 1 }), jsonBody: true, cookie: s.cookie, device });
    if (bizError(r1.data)) return false;
    const hist = `{"update_datas":[{"book_id":${seriesId},"book_type":2,"vid":${episodeId},"vid_index":${book.vid_index},"current_play_position":${playMs},"player_accumulate_total_time":${playMs},"read_timestamp_ms":${now},"update_timestamp_ms":${now},"is_delete":false}]}`;
    const r2 = await call('POST', API, '/reading/bookapi/read_history/update/v1/', [], { body: hist, jsonBody: true, cookie: s.cookie, device });
    return !bizError(r2.data);
  } catch { return false; }
}


// 我的预约（追更/预约订阅）：subscribe/list tab_type=14，响应 data.mix_data，
// 行形 common+expand（核自公开实现 aston314/hongguo-tv follow.go）。
// 旧版无参数+subscribe_items 解析恒空。
function parseReservationRows(rows, reservedDefault) {
  const items = [];
  for (const raw of rows || []) {
    const sub = raw?.subscribe_data || {};
    const m = { ...sub, ...(raw?.common || {}), ...(raw?.expand || {}), ...(raw?.expand?.extra || {}), ...(raw?.expand?.update_info || {}) };
    // 预约 item_id 与剧集 series/book id 是两个编号：收藏/详情要用 series id，
    // 预约写入要用 item_id。此前 id 优先取 item_id，拿它去写书架会失败（502）。
    const seriesId = String(m.series_id_str || m.series_id || m.book_id || '');
    const itemId = String(raw?.item_id || '');
    const id = seriesId || itemId || String(m.video_id || m.id || '');
    if (!/^\d+$/.test(id)) continue;
    items.push({
      ids: [...new Set([id, itemId].filter(Boolean))], id, itemId: itemId || id,
      title: raw?.name || m.series_title || m.title || m.book_name || '',
      cover: raw?.cover || m.series_cover_url || m.cover_url || m.cover || m.thumb_url || '',
      episodeCount: Number(m.episode_cnt || m.episode_count || m.total_episode_count || 0),
      description: raw?.item_desc || m.series_intro || m.abstract || '',
      bookType: 2,
      publishAt: publishAtOf(raw, m, sub),
      onlineText: onlineTextOf(raw, m, sub) || String(raw?.sub_info || ''),
      reserveText: [raw?.expected_rec_text, raw?.sub_info, m.expected_rec_text, m.subscribe_text, m.reserve_text,
        ...(Array.isArray(raw?.rec_tags) ? raw.rec_tags.map((t) => t?.content) : [])]
        .map((v) => String(v || '').trim()).find((v) => /人预约|万期待|万人/.test(v)) || '',
      reserveCount: Number(raw?.subscribe_cnt || raw?.reserve_cnt || raw?.expected_cnt || m.subscribe_cnt || m.reserve_cnt || m.followed_cnt || 0),
      reserved: reservedDefault !== undefined ? reservedDefault : !!(raw?.has_subscribed ?? m.has_subscribed),
      isOnline: !!(raw?.is_online ?? m.is_online),
    });
  }
  return items;
}
async function subscribePage(cookie, device, extra) {
  const { data } = await call('GET', API, '/reading/user/subscribe/list/v1/', extra, { cookie, device });
  const err = bizError(data); if (err) throw Object.assign(new Error(err.message), { status: 401, code: err.code });
  return data?.data || {};
}
// 我的预约：官方预约页 tab_type=13，待上线 is_online=false + 已上线 true 两段合并。
// 新剧预约：上新日历 tab_type=5，只留待上线，带 has_subscribed/schedule_publish_time。
async function readReservations(cookie, device, mode) {
  const seen = new Set(); const items = [];
  const push = (arr) => { for (const x of arr) if (!seen.has(x.id)) { seen.add(x.id); items.push(x); } };
  if (mode === 'new') {
    // v27: 上新日历按 target_date 逐日拉未来7天（此前只拉当天，
    // 预约榜/搜索里的未上线剧拿不到上线时间）。各日并行，单日失败不拖垮全量。
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(Date.now() + 8 * 3600e3 + i * 86400e3);
      dates.push(String(d.getUTCFullYear()) + String(d.getUTCMonth() + 1).padStart(2, '0') + String(d.getUTCDate()).padStart(2, '0'));
    }
    const perDay = await Promise.all(dates.map(async (targetDate) => {
      const out = []; let offset = 0, subOffset = 0, sessionId = '';
      for (let page = 0; page < 8; page++) {
        const extra = [['offset', String(offset)], ['tab_type', '5'], ['tab_style', '2'], ['active_panel', '6'], ['gender_type', '2'], ['need_calendar_schema', 'true'], ['target_date', targetDate]];
        extra.push(['subscribe_offset', String(subOffset)]);
        if (sessionId) extra.push(['session_id', sessionId]);
        const d = await subscribePage(cookie, device, extra).catch(() => null);
        if (!d) break;
        const rows = d.subscribe_items || d.mix_data || [];
        out.push(...parseReservationRows(rows).filter((x) => !x.publishAt || Date.parse(x.publishAt) > Date.now() - 5 * 60e3));
        const loc = d.calendar_loc_info || {};
        const nextOffset = Number(d.next_offset ?? loc.next_offset ?? 0);
        const nextSub = loc.subscribe_offset !== undefined ? Number(loc.subscribe_offset) : subOffset;
        sessionId = String(d.session_id || sessionId || '');
        const hasMore = !!(d.has_more || loc.down_has_more);
        if (!hasMore || !rows.length || (nextOffset <= offset && nextSub === subOffset)) break;
        offset = Math.max(nextOffset, offset); subOffset = nextSub;
      }
      return out;
    }));
    perDay.forEach(push);
  } else {
    for (const online of [false, true]) {
      let offset = 0, sessionId = '';
      for (let page = 0; page < 5; page++) {
        const extra = [['offset', String(offset)], ['tab_type', '13'], ['subscribe_order_type', '0'], ['swipe_type', '0'], ['need_calendar_schema', 'false'], ['limit', '20'], ['subscribe_offset', '0'], ['is_online', String(online)]];
        if (sessionId) extra.push(['session_id', sessionId]);
        const d = await subscribePage(cookie, device, extra);
        const rows = d.subscribe_items || d.mix_data || [];
        push(parseReservationRows(rows, true));
        const nextOffset = Number(d.next_offset || 0);
        sessionId = String(d.session_id || sessionId || '');
        if (!d.has_more || !rows.length || nextOffset <= offset) break;
        offset = nextOffset;
      }
    }
  }
  items.sort((a, b) => (Date.parse(a.publishAt) || Infinity) - (Date.parse(b.publishAt) || Infinity));
  return items;
}
// 官方详情：/novel/player/video_detail/v1/ 匿名签名可拉（2026-12-24 实测
// 《可否许我再少年2》），带 celebrities 全名单+头像+角色、category_schema
// 题材标签、series_intro 完整简介、hot_score 热度、episode_right_text。
// 快照缺字段时模块详情优先用这里补齐。isolate 内缓存 10 分钟。
const detailCache = new Map();
let resNewCache = { at: 0, items: null };
async function readDetail(seriesId) {
  const hit = detailCache.get(seriesId);
  if (hit && Date.now() - hit.at < 600_000) return hit.detail;
  const body = JSON.stringify({
    biz_param: { caller_scene: 'single_col', detail_page_version: 0, from_video_id: '', need_all_video_definition: false, need_mp4_align: false, source: 4, video_id_type: 1 },
    series_id: seriesId,
  });
  const { data } = await call('POST', API, '/novel/player/video_detail/v1/', [], { body, jsonBody: true });
  const err = bizError(data);
  if (err) throw Object.assign(new Error(err.message || '详情接口失败'), { status: 502, code: err.code });
  const v = data?.data?.video_data;
  if (!v || !v.series_title) throw Object.assign(new Error('官方详情无数据'), { status: 404 });
  let tags = [];
  try { tags = (JSON.parse(v.category_schema || '[]') || []).map((x) => x?.name).filter(Boolean); } catch {}
  if (!tags.length) tags = (v.secondary_infos || []).filter((x) => x?.data_type === 3 && x.content).map((x) => x.content);
  const detail = {
    id: String(v.series_id_str || seriesId),
    title: v.series_title || '',
    cover: v.series_cover || '',
    episodeCount: Number(v.episode_cnt || 0),
    rightText: v.episode_right_text || '',
    status: Number(v.series_status || 0),
    finished: /^全[1-9]\d*集$/.test(v.episode_right_text || ''),
    heat: Number(v.hot_score || 0),
    play: Number(v.series_play_cnt || 0),
    follow: Number(v.followed_cnt || 0),
    digg: Number(v.digg_cnt || 0),
    intro: v.series_intro || '',
    tags,
    actors: (v.celebrities || []).map((c) => ({
      name: c?.nickname || '',
      avatar: c?.avatar || '',
      role: c?.role_name || '',
      subTitle: c?.sub_title || (c?.role_name ? '饰 ' + c.role_name : ''),
      intro: c?.intro || '',
      celebrityId: String(c?.celebrity_id || ''),
      userId: (String(c?.schema || '').match(/uid=(\d+)/) || [])[1] || '',
    })).filter((a) => a.name),
    album: String(v.related_album_id || ''),
    publishAt: publishAtOf(v, v.subscribe_data, v.extra, v.update_info, v.calendar_info), onlineText: onlineTextOf(v, v.subscribe_data, v.extra, v.update_info),
    season: Number(v.season_index || 0),
  };
  detailCache.set(seriesId, { at: Date.now(), detail });
  if (detailCache.size > 64) detailCache.delete(detailCache.keys().next().value);
  return detail;
}
// v22 剧星榜/星光榜实时：官方 shortRank 匿名拉取，10 分钟内存缓存。
const actorsCache = new Map();
async function readActors(board) {
  const hit = actorsCache.get(board);
  if (hit && Date.now() - hit.at < 600_000) return hit.items;
  const client = new HongguoClient();
  // v25: 演员榜游标翻页拉全量（此前只拉第一页15人，下滑到底无更多）
  const rawItems = []; let cursor = ''; const seenA = new Set();
  for (let pg = 0; pg < 10; pg++) {
    const r = await client.shortRank({ content: 'ranklist_celebrity', board: board === 'fans' ? 'ranklist_actor_fans' : 'ranklist_series_actor', cursor });
    for (const it of r.items || []) { const k = String(it.userId || it.actorId || it.actor || ''); if (k && !seenA.has(k)) { seenA.add(k); rawItems.push(it); } }
    cursor = r.cursor || '';
    if (!cursor || !r.hasMore) break;
  }
  const items = rawItems.map((it) => ({
    user_id: String(it.userId || ''), actor_id: String(it.actorId || ''),
    name: it.actor || '', avatar: it.avatarUrl || '', score: it.score || '',
    details: Array.isArray(it.details) ? it.details : [], intro: it.intro || '',
  })).filter((x) => x.name);
  if (!items.length) throw new Error('演员榜为空');
  actorsCache.set(board, { at: Date.now(), items });
  return items;
}
// v23 App 可见榜单探测/接入：年度榜/合集/角色星光榜不在匿名 shortRank 目录，
// 用已登录 session 调同一榜单 cell，看服务端是否下发这些分类。
function collectSelectors(node, out, depth = 0) {
  if (!node || depth > 8 || out.length > 300) return;
  if (Array.isArray(node)) { for (const x of node) collectSelectors(x, out, depth + 1); return; }
  if (typeof node !== 'object') return;
  const name = node.name || node.title || node.text || node.label || '';
  const id = node.id || node.item_id || node.key || node.value || node.selected_item || '';
  if (typeof name === 'string' && name && name.length <= 20 && (typeof id === 'string' || typeof id === 'number') && String(id).length <= 60 && /年度|角色|合集|演员|星光|剧星|全部|系列|漫剧|真人|AI|榜|CP/.test(name)) {
    const entry = { name, id: String(id) };
    if (!out.some((x) => x.name === entry.name && x.id === entry.id)) out.push(entry);
  }
  for (const [k, v] of Object.entries(node)) {
    if (typeof v === 'string' && v.length <= 24 && /^(年度榜|角色|合集|女演员|男演员|最佳角色|心动CP|角色星光榜|年度大赏|全部|系列剧|漫剧|真人剧|AI剧)$/.test(v)) {
      const entry = { name: v, id: k + '=' + String(node.id || node.item_id || node.key || node.value || '') };
      if (!out.some((x) => x.name === entry.name && x.id === entry.id)) out.push(entry);
    }
  }
  for (const v of Object.values(node)) collectSelectors(v, out, depth + 1);
}
const boardCache = new Map();
async function readBoard(content, board) {
  const key = content + '/' + board;
  const hit = boardCache.get(key);
  if (hit && Date.now() - hit.at < 600_000) return hit.items;
  const client = new HongguoClient();
  const items = []; let cursor = ''; const seen = new Set();
  for (let pg = 0; pg < 12 && items.length < 200; pg++) {
    const r = await client.shortRank({ content, board, cursor });
    for (const it of r.items || []) {
      const id = String(it.seriesId || '');
      if (!id || seen.has(id)) continue;
      seen.add(id);
      items.push({ id, t: it.title || '', c: it.coverUrl || '', e: Number(it.episodeCount || 0), scoreText: it.score || '', _kind: 'series' });
    }
    cursor = r.cursor || '';
    if (!cursor || !r.hasMore) break;
  }
  if (!items.length) throw new Error('榜单为空');
  boardCache.set(key, { at: Date.now(), items });
  return items;
}
async function readAppBoard(env, sel, sub) {
  const sealed = await loadServerSession(env);
  const s = sealed ? await unseal(env, sealed).catch(() => null) : null;
  const device = await registeredDevice(s?.device);
  const extra = [['cell_id', '7470092475068071998'], ['tab_type', '26'], ['selected_items', sel || 'all']];
  if (sub) extra.push(['sub_selected_items', sub]);
  extra.push(['offset', '0'], ['limit', '0'], ['client_req_type', '2'], ['client_template', '2'], ['unlimited_selector_change_type', '1'], ['user_is_login', s?.cookie ? '1' : '0']);
  const { data } = await call('GET', API, '/reading/bookapi/bookmall/cell/change/v1/', extra, { cookie: s?.cookie || '', device });
  const selectors = [];
  collectSelectors(data, selectors);
  const text = JSON.stringify(data);
  const cells = data?.data?.cell_view?.cell_data || [];
  const structure = cells.map((c) => ({ show_type: c.show_type, name: c.cell_name || '', keys: Object.keys(c).slice(0, 20) }));
  return { loggedIn: !!s?.cookie, selectors, structure, bytes: text.length };
}
export async function handleAccount(request, env, url) {
  const path = url.pathname;
  if (request.method === 'OPTIONS') return json({ ok: true });
  try {
    if (path === '/account/app-boards' && request.method === 'GET') {
      const sel = url.searchParams.get('sel') || 'all';
      const sub = url.searchParams.get('sub') || '';
      return json({ ok: true, sel, sub, ...(await readAppBoard(env, sel, sub)) });
    }
    if (path === '/account/actors' && request.method === 'GET') {
      const board = url.searchParams.get('board') === 'fans' ? 'fans' : 'actor';
      return json({ ok: true, board, items: await readActors(board) });
    }
    if (path === '/account/board' && request.method === 'GET') {
      // v25: 榜单实时全量（游标翻页至多200条），快照只有20条的榜靠它下滑续拉
      const content = url.searchParams.get('content') || '';
      const board = url.searchParams.get('board') || '';
      if (!/^[a-z0-9_]+$/.test(content) || !/^[a-z0-9_]+$/.test(board)) return json({ error: 'BAD_BOARD', message: '榜单参数无效' }, 400);
      return json({ ok: true, content, board, items: await readBoard(content, board) });
    }
    if (path === '/account/album' && request.method === 'GET') {
      // v26: 官方 album 实时季列表。快照 seasons.json 滞后：新季开播后
      // 预约期旧 id 下架、集数仍0，详情靠这里拿到新 id+真实集数。
      const id = url.searchParams.get('id') || '';
      if (!/^\d+$/.test(id)) return json({ error: 'BAD_ID', message: '专辑编号无效' }, 400);
      const album = await new HongguoClient().getAlbum(id);
      return json({ ok: true, album });
    }
    if (path === '/account/search' && request.method === 'GET') {
      // v26: 官方搜索实时。快照搜索滞后，新季开播搜不到/集数为0。
      const kw = (url.searchParams.get('kw') || '').slice(0, 60);
      if (!kw) return json({ error: 'BAD_KW', message: '关键词为空' }, 400);
      const r = await new HongguoClient().search(kw, { pageSize: 20 });
      return json({ ok: true, items: r.items || [] });
    }
    if (path === '/account/detail' && request.method === 'GET') {
      const id = url.searchParams.get('id') || '';
      if (!/^\d+$/.test(id)) return json({ error: 'BAD_ID', message: '剧集编号无效' }, 400);
      return json({ ok: true, detail: await readDetail(id) });
    }
    if (path === '/account/actor-works' && request.method === 'GET') {
      // 演员作品走官方 personWorks（user_id 来自详情 celebrities schema uid），
      // 不靠快照名字匹配。2026-12-24 实测朱芝琳 18 部。
      const userId = url.searchParams.get('user_id') || '';
      if (!/^\d+$/.test(userId)) return json({ error: 'BAD_ID', message: '演员编号无效' }, 400);
      const client = new HongguoClient();
      const [person, works] = await Promise.all([
        client.person(userId).catch(() => null),
        (async () => {
          const items = []; let cursor = '';
          for (let page = 0; page < 10; page++) {
            const r = await client.personWorks(userId, cursor);
            items.push(...(r.items || []));
            cursor = r.cursor || '';
            if (!cursor || !r.hasMore) break;
          }
          return items;
        })(),
      ]);
      return json({ ok: true, person, items: works });
    }
    if (path === '/account/login/send' && request.method === 'POST') {
      const { phone } = await request.json().catch(() => ({}));
      if (!/^1\d{10}$/.test(phone || '')) return json({ error: 'BAD_PHONE', message: '手机号格式不对' }, 400);
      const cachedPending = loginPendingByPhone.get(phone);
      if (cachedPending && Date.now() - cachedPending.at < 50_000)
        return json({ ok: true, pending: cachedPending.pending, masked: phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2'), retrySeconds: 60, deduped: true });
      const { data, cookies } = await call('POST', PASSPORT, '/passport/mobile/send_code/v1/', [['mobile', phone], ['type', '24']]);
      const err = bizError(data);
      if (err) return json({ error: 'SEND_FAILED', code: err.code, message: err.message }, 400);
      const pending = await seal(env, { phone, ticket: data.data.mobile_ticket, csrf: cookies.passport_csrf_token || '', at: Date.now() });
      loginPendingByPhone.set(phone, { pending, at: Date.now() });
      return json({ ok: true, pending, masked: phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2'), retrySeconds: data.data.retry_time || 60 });
    }
    if (path === '/account/login/verify' && request.method === 'POST') {
      const { code, pending, phone } = await request.json().catch(() => ({}));
      if (!/^\d{4,6}$/.test(code || '')) return json({ error: 'BAD_CODE', message: '验证码不对' }, 400);
      const sessionKey = phone ? phone + ':' + code : '';
      const cachedSession = sessionKey && loginSessionByKey.get(sessionKey);
      if (cachedSession && Date.now() - cachedSession.at < 600_000)
        return json({ ok: true, session: cachedSession.session, nickname: cachedSession.nickname, deduped: true });
      const effectivePending = pending || (phone && loginPendingByPhone.get(phone)?.pending) || '';
      if (!effectivePending) return json({ error: 'PENDING_EXPIRED', message: '先发送验证码' }, 400);
      const p = await unseal(env, effectivePending).catch(() => null);
      if (!p || Date.now() - p.at > 600_000) return json({ error: 'PENDING_EXPIRED', message: '验证码已过期，重新发送' }, 400);
      const body = new URLSearchParams({ aid: '8662', app_name: 'novelread', device_platform: 'android', mobile: p.phone, type: '24', code, mobile_ticket: p.ticket }).toString();
      const { data, cookies } = await call('POST', PASSPORT, '/passport/mobile/sms_login/', [], { body, cookie: p.csrf ? `passport_csrf_token=${p.csrf}` : '' });
      const err = bizError(data);
      if (err) return json({ error: 'LOGIN_FAILED', code: err.code, message: err.message }, 401);
      const cookie = Object.entries(cookies).map(([k, v]) => `${k}=${v}`).join('; ');
      if (!/sessionid/.test(cookie)) return json({ error: 'LOGIN_FAILED', message: '未拿到登录态，可能需在 App 内确认' }, 401);
      const device = await registeredDevice(null);
      const prof = await call('GET', API, '/reading/user/info/v1/', [], { cookie, device }).catch(() => null);
      const nickname = prof?.data?.data?.user_name || '';
      const session = await seal(env, { cookie, nickname, device, at: Date.now() });
      if (sessionKey) loginSessionByKey.set(sessionKey, { session, nickname, at: Date.now() });
      await saveServerSession(env, session);
      loginPendingByPhone.delete(p.phone);
      return json({ ok: true, session, nickname });
    }

    if (path === '/account/logout' && request.method === 'POST') {
      await saveServerSession(env, '');
      return json({ ok: true, message: '已退出红果登录' });
    }
    if (path === '/account/favorite' && request.method === 'POST') {
      const { session: sealedIn, id, add, bookType, publishAt } = await request.json().catch(() => ({}));
      const sealed = sealedIn || await loadServerSession(env);
      if (sealedIn) await saveServerSession(env, sealedIn);
      if (!sealed) return json({ error: 'NOT_LOGGED_IN', message: '未登录，先在模块设置里登录' }, 401);
      if (!/^\d+$/.test(String(id || ''))) return json({ error: 'BAD_ID', message: '剧集编号无效' }, 400);
      const s = await unseal(env, sealed).catch(() => null);
      if (!s?.cookie) return json({ error: 'SESSION_INVALID', message: '登录态失效，重新登录' }, 401);
      const now = Date.now();
      if (now - (lastFavoriteWrite.get(sealed) || 0) < 2000)
        return json({ error: 'TOO_FAST', message: '操作太快，稍等两秒再试' }, 429);
      lastFavoriteWrite.set(sealed, now);
      if (lastFavoriteWrite.size > 64) lastFavoriteWrite.delete(lastFavoriteWrite.keys().next().value);
      const device = await registeredDevice(s.device);
      const sid = String(id);
      // 未上线剧官方只有预约没有收藏，书架写入会被拒/回读不确认。
      // 提前拦下给人话（200 + ok:false），不让用户看到裸 502。
      const pubTs = publishAt ? Date.parse(publishAt) : 0;
      if (add && pubTs && pubTs > Date.now())
        return json({ ok: false, id: sid, favorited: false, error: 'NOT_ONLINE', message: '未上线剧不能加入红果收藏，长按选「加入红果预约」，上线后再收藏' });
      // 写入前双口径回读：拿到原始 book_type（写错类型取消无声失效），
      // 且两个口径都与目标一致才算已达成，绝不单口径提前报成功。
      const before = await shelfState(s.cookie, device, sid);
      if (before && before.inInfo === !!add && before.inList === !!add) { invalidateFavCache(env);
        return json({ ok: true, id: sid, favorited: !!add, confirmed: true, message: add ? '已在红果收藏里' : '已不在红果收藏里' }); }
      const bt = Number(before?.row?.bookType || bookType) || 2;
      const writeOnce = async (variant) => {
        const ts = Date.now();
        // 字段名按公开 SDK 结构：顶层 modify_times（复数）；variant 1 为
        // 兼容形（is_cancelled 整数 + book_id_str），仅首写未生效时用一次。
        const payload = JSON.stringify(variant === 0 ? {
          book_id_list: [sid], is_cancelled: !add, modify_times: [ts],
          update_bookshelf_video_list: [{ book_id: sid, book_type: bt, group_name: '', modify_time: ts, video_shelf_operate_type: add ? 0 : 1 }],
        } : {
          book_id_list: [sid], is_cancelled: add ? 0 : 1, modify_times: [ts], modify_time: [ts],
          update_bookshelf_video_list: [{ book_id: sid, book_id_str: sid, book_type: bt, group_name: '', modify_time: ts, video_shelf_operate_type: add ? 0 : 1 }],
        });
        const { data } = await call('POST', API, '/reading/bookapi/bookshelf/video/update/v1/', [], { body: payload, jsonBody: true, cookie: s.cookie, device });
        return bizError(data);
      };
      // 回读确认：取消须双口径都消失、加入须双口径都出现，才报成功。
      const confirm = async (rounds) => {
        for (let i = 0; i < rounds; i++) {
          if (i) await new Promise((r) => setTimeout(r, 1200));
          const st = await shelfState(s.cookie, device, sid);
          if (st && st.inInfo === !!add && st.inList === !!add) return true;
        }
        return false;
      };
      let err = await writeOnce(0);
      if (err) {
        const risk = String(err.code) === '101144';
        return json({ ok: false, error: risk ? 'RISK_CONTROL' : 'FAVORITE_WRITE_FAILED', code: err.code, message: risk ? '红果风控拒绝了这次收藏写入（101144），稍后再试或在红果 App 里收藏' : ('收藏写入失败：' + (err.message || '红果未受理') + '。未上线剧请先加入预约') });
      }
      let confirmed = await confirm(3);
      if (!confirmed) {
        // 上游受理但未生效：换兼容形再写一次（取消/加入均幂等），再回读。
        err = await writeOnce(1);
        if (!err) confirmed = await confirm(3);
      }
      if (confirmed) invalidateFavCache(env);
      const refreshed = device && !s.device ? await seal(env, { ...s, device }) : undefined;
      return json({ ok: confirmed, id: sid, favorited: confirmed ? !!add : !add, confirmed, message: confirmed ? (add ? '已加入红果收藏，已同步红果' : '已取消红果收藏，已同步红果') : '未同步：红果云端收藏状态未变，请在红果 App 里操作或稍后再试', ...(refreshed ? { session: refreshed } : {}) });
    }
    if (path === '/account/reservation' && request.method === 'POST') {
      const { session: sealedIn, id, seriesId, reserve } = await request.json().catch(() => ({}));
      const sealed = sealedIn || await loadServerSession(env);
      if (sealedIn) await saveServerSession(env, sealedIn);
      if (!sealed) return json({ error: 'NOT_LOGGED_IN', message: '未登录，先在模块设置里登录' }, 401);
      if (!/^\d+$/.test(String(id || ''))) return json({ error: 'BAD_ID', message: '预约项目无效' }, 400);
      const s = await unseal(env, sealed).catch(() => null);
      if (!s?.cookie) return json({ error: 'SESSION_INVALID', message: '登录态失效，重新登录' }, 401);
      const device = await registeredDevice(s.device);
      const sid = String(id);
      const body = `{"item_id":${sid},"item_type":1,"op_type":${reserve ? 1 : 2},"shark_param":{"enter_from":"BulletActivity","previous_page":"MainFragmentActivity","page_list":"MainFragmentActivity,BulletActivity"},"wish_list_all_del":0}`;
      const { data } = await call('POST', API, '/reading/bookapi/search/uncover_subscribe/v', [], { body, jsonBody: true, gzipBody: true, cookie: s.cookie, device });
      const err = bizError(data);
      if (err) return json({ ok: false, error: 'RESERVATION_WRITE_FAILED', code: err.code, message: '预约操作失败：' + (err.message || '红果未受理') });
      let confirmed = false;
      for (let i = 0; i < 3 && !confirmed; i++) {
        if (i) await new Promise((r) => setTimeout(r, 1200));
        const mine = await readReservations(s.cookie, device, 'mine').catch(() => null);
        if (mine) confirmed = mine.some((x) => x.id === sid || x.itemId === sid || (seriesId && (x.id === String(seriesId) || x.itemId === String(seriesId)))) === !!reserve;
      }
      return json({ ok: confirmed, id: sid, reserved: confirmed ? !!reserve : !reserve, confirmed, message: confirmed ? (reserve ? '已加入我的预约，已同步红果' : '已取消预约，已同步红果') : '未同步：红果云端预约状态未变，请在红果 App 里操作或稍后再试' });
    }
    if (['/account/favorites', '/account/reservations', '/account/history'].includes(path) && request.method === 'GET') {
      const sealed = url.searchParams.get('session') || await loadServerSession(env);
      if (!sealed) return json({ error: 'NOT_LOGGED_IN', message: '未登录' }, 401);
      if (url.searchParams.get('session')) await saveServerSession(env, sealed);
      const s = await unseal(env, sealed).catch(() => null);
      if (!s?.cookie) return json({ error: 'SESSION_INVALID', message: '登录态失效，重新登录' }, 401);
      const cookie = s.cookie;
      const device = await registeredDevice(s.device);
      let items = [];
      if (path === '/account/favorites') {
        items = await getFavoritesCached(env, cookie, device);
      } else if (path === '/account/reservations') {
        const mode = url.searchParams.get('mode') === 'new' ? 'new' : 'mine';
        if (mode === 'new') {
          // v84: 新剧预约行只要标题/封面/上线时间，跳过 enrich 且 isolate
          // 缓存 3 分钟。原链路 190 条 178KB、9-11 秒，首页行等超时整行消失。
          if (resNewCache.items && Date.now() - resNewCache.at < 180000) items = resNewCache.items;
          else {
            items = (await readReservations(cookie, device, 'new')).map((x) => ({ ...x, description: String(x.description || '').slice(0, 80) }));
            resNewCache = { at: Date.now(), items };
          }
        } else items = await enrich(cookie, await readReservations(cookie, device, 'mine'), device);
      } else {
        items = await enrich(cookie, await readHistory(cookie, device), device);
      }
      items = items.map((x) => ({ ...x, title: x.title || `短剧 ${x.id}` }));
      // 旧 session 无 device：回传刷新后的 sealed session，模块存回，
      // 用户无需重新登录/收验证码。
      const refreshed = device && !s.device ? await seal(env, { ...s, device }) : undefined;
      return json({ ok: true, nickname: s.nickname || '', items, ...(refreshed ? { session: refreshed } : {}) });
    }
    return json({ error: 'NOT_FOUND' }, 404);
  } catch (e) {
    return json({ error: e.code || 'ACCOUNT_ERROR', message: String(e.message || e) }, e.status && e.status < 500 ? e.status : 502);
  }
}
