// 红果账号：短信登录 + 收藏/关注/历史（只读、低频）。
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

async function call(method, origin, path, extraPairs, { body = null, cookie = '', device = null, jsonBody = false } = {}) {
  const now = Date.now();
  const bodyBytes = body ? new TextEncoder().encode(body) : null;
  const { query, headers } = signRequest(path, pairs(extraPairs, device), now, device?.deviceId || '', VERSION_NAME, bodyBytes);
  headers['User-Agent'] = userAgent();
  headers['x-ss-dp'] = '8662'; headers.lc = '101';
  headers['x-reading-request'] = `${now}-${Math.floor(Math.random() * 2 ** 31)}`;
  if (cookie) headers.Cookie = cookie;
  if (body) headers['Content-Type'] = jsonBody ? 'application/json' : 'application/x-www-form-urlencoded';
  const r = await fetch(`${origin}${path}?${query}`, { method, headers, body: body || undefined });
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

const pickItems = (arr) => (Array.isArray(arr) ? arr : []).map((x) => {
  const v = x.video_data || x.series_data || x.book_data || x;
  return {
    id: String(v.series_id || v.book_id || v.id || x.series_id || x.book_id || ''),
    title: x.series_title || v.title || v.book_name || v.series_title || x.title || x.book_name || '',
    cover: x.series_cover_url || v.cover || v.cover_url || v.thumb_url || x.cover || x.thumb_url || '',
    episodeCount: Number(v.episode_cnt || v.episode_count || v.total_episode_count || x.episode_cnt || x.episode_count || 0),
    description: x.series_intro || v.abstract || v.description || v.video_desc || x.abstract || '',
    bookType: Number(x.book_type || v.book_type || 2),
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
    return items.map((x) => ({ ...byId.get(x.id), ...Object.fromEntries(Object.entries(x).filter(([, v]) => v)) }));
  } catch { return items; }
}


// 收藏全量读取（分页），供列表与写入后回读确认共用。
async function readFavorites(cookie, device) {
  const seen = new Set(); const items = [];
  let offset = 0, ok = false, lastErr = null;
  for (let page = 0; page < 20; page++) {
    const extra = offset ? [['offset', String(offset)], ['count', '100']] : [];
    const { data } = await call('GET', API, '/reading/bookapi/bookshelf/video/info/v1/', extra, { cookie, device }).catch((e) => ({ data: null, err: e }));
    const err = data ? bizError(data) : (lastErr = new Error('收藏接口请求失败'));
    if (err) { lastErr = err; break; }
    ok = true;
    for (const x of pickItems(listRows(data))) if (!seen.has(x.id)) { seen.add(x.id); items.push(x); }
    const d = data?.data || {};
    const next = Number(d.next_offset || 0);
    if (!d.has_more || next <= offset || !listRows(data).length) break;
    offset = next;
  }
  if (!ok) {
    const { data } = await call('GET', API, '/reading/bookapi/bookshelf/video/list/v', [], { cookie, device });
    const err = bizError(data); if (err) throw Object.assign(new Error(err.message || lastErr?.message || '收藏读取失败'), { status: 401, code: err.code });
    return pickItems(listRows(data));
  }
  return items;
}

// 写操作低频保护：同一登录态两次收藏写入至少间隔 2 秒（isolate 内记忆）。
const lastFavoriteWrite = new Map();

export async function handleAccount(request, env, url) {
  const path = url.pathname;
  if (request.method === 'OPTIONS') return json({ ok: true });
  try {
    if (path === '/account/login/send' && request.method === 'POST') {
      const { phone } = await request.json().catch(() => ({}));
      if (!/^1\d{10}$/.test(phone || '')) return json({ error: 'BAD_PHONE', message: '手机号格式不对' }, 400);
      const { data, cookies } = await call('POST', PASSPORT, '/passport/mobile/send_code/v1/', [['mobile', phone], ['type', '24']]);
      const err = bizError(data);
      if (err) return json({ error: 'SEND_FAILED', code: err.code, message: err.message }, 400);
      const pending = await seal(env, { phone, ticket: data.data.mobile_ticket, csrf: cookies.passport_csrf_token || '', at: Date.now() });
      return json({ ok: true, pending, masked: phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2'), retrySeconds: data.data.retry_time || 60 });
    }
    if (path === '/account/login/verify' && request.method === 'POST') {
      const { code, pending } = await request.json().catch(() => ({}));
      if (!/^\d{4,6}$/.test(code || '') || !pending) return json({ error: 'BAD_CODE', message: '验证码不对' }, 400);
      const p = await unseal(env, pending).catch(() => null);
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
      return json({ ok: true, session, nickname });
    }

    if (path === '/account/favorite' && request.method === 'POST') {
      const { session: sealed, id, add, bookType } = await request.json().catch(() => ({}));
      if (!sealed) return json({ error: 'NOT_LOGGED_IN', message: '未登录，先在「登录红果」登录' }, 401);
      if (!/^\d+$/.test(String(id || ''))) return json({ error: 'BAD_ID', message: '剧集编号无效' }, 400);
      const s = await unseal(env, sealed).catch(() => null);
      if (!s?.cookie) return json({ error: 'SESSION_INVALID', message: '登录态失效，重新登录' }, 401);
      const now = Date.now();
      if (now - (lastFavoriteWrite.get(sealed) || 0) < 2000)
        return json({ error: 'TOO_FAST', message: '操作太快，稍等两秒再试' }, 429);
      lastFavoriteWrite.set(sealed, now);
      if (lastFavoriteWrite.size > 64) lastFavoriteWrite.delete(lastFavoriteWrite.keys().next().value);
      const device = await registeredDevice(s.device);
      // 写入前回读云端：拿到条目原始 book_type（合集/单视频为 3/4，写错类型取消会无声失效），
      // 并确认当前状态，避免重复加入/重复取消。
      const before = await readFavorites(s.cookie, device).catch(() => null);
      const existing = before?.find((x) => x.id === String(id));
      if (before && !!existing === !!add)
        return json({ ok: true, id: String(id), favorited: !!add, confirmed: true, message: add ? '已在红果收藏里' : '已不在红果收藏里' });
      const bt = Number(existing?.bookType || bookType) || 2;
      const ts = Date.now();
      const payload = JSON.stringify({
        book_id_list: [String(id)], is_cancelled: !add, modify_time: [ts],
        update_bookshelf_video_list: [{ book_id: String(id), book_type: bt, group_name: '', modify_time: ts, video_shelf_operate_type: add ? 0 : 1 }],
      });
      // 写书架只提交一次、绝不自动重试（防重复提交与风控）；失败如实回传。
      const { data } = await call('POST', API, '/reading/bookapi/bookshelf/video/update/v1/', [], { body: payload, jsonBody: true, cookie: s.cookie, device });
      const err = bizError(data);
      if (err) {
        const risk = String(err.code) === '101144';
        return json({ error: risk ? 'RISK_CONTROL' : 'FAVORITE_WRITE_FAILED', code: err.code, message: risk ? '红果风控拒绝了这次收藏写入（101144），稍后再试或在红果 App 里收藏' : (err.message || '收藏写入失败') }, 502);
      }
      // 回读云端收藏确认（最多 3 次、间隔 1 秒，只读不重写）。
      let confirmed = false;
      for (let i = 0; i < 3 && !confirmed; i++) {
        if (i) await new Promise((r) => setTimeout(r, 1000));
        const list = await readFavorites(s.cookie, device).catch(() => null);
        if (list) confirmed = list.some((x) => x.id === String(id)) === !!add;
      }
      const refreshed = device && !s.device ? await seal(env, { ...s, device }) : undefined;
      return json({ ok: confirmed, id: String(id), favorited: confirmed ? !!add : !add, confirmed, message: confirmed ? (add ? '已加入红果收藏' : '已取消红果收藏，已同步红果') : '红果云端未确认同步，收藏状态未变，稍后再试或在红果 App 里操作', ...(refreshed ? { session: refreshed } : {}) }, confirmed ? 200 : 502);
    }
    if (['/account/favorites', '/account/follows', '/account/history', '/account/profile'].includes(path) && request.method === 'GET') {
      const sealed = url.searchParams.get('session') || '';
      if (!sealed) return json({ error: 'NOT_LOGGED_IN', message: '未登录' }, 401);
      const s = await unseal(env, sealed).catch(() => null);
      if (!s?.cookie) return json({ error: 'SESSION_INVALID', message: '登录态失效，重新登录' }, 401);
      const cookie = s.cookie;
      const device = await registeredDevice(s.device);
      if (path === '/account/profile') return json({ ok: true, nickname: s.nickname || '' });
      let items = [];
      if (path === '/account/favorites') {
        items = await enrich(cookie, await readFavorites(cookie, device), device);
      } else if (path === '/account/follows') {
        const { data } = await call('GET', API, '/reading/user/subscribe/list/v1/', [], { cookie, device });
        const err = bizError(data); if (err) throw Object.assign(new Error(err.message), { status: 401, code: err.code });
        items = await enrich(cookie, pickItems(listRows(data)), device);
      } else {
        const [a, b] = await Promise.all([
          call('GET', API, '/reading/bookapi/read_progress/list/v1/', [], { cookie, device }).catch(() => null),
          call('GET', API, '/reading/bookapi/read_history/list/v1/', [], { cookie, device }).catch(() => null),
        ]);
        const seen = new Set();
        for (const r of [a, b]) {
          for (const x of pickItems(listRows(r?.data))) {
            if (!seen.has(x.id)) { seen.add(x.id); items.push(x); }
          }
        }
        items = await enrich(cookie, items, device);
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
