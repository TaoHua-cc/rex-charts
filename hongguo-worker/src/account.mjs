// 红果账号：短信登录 + 收藏/关注/历史（只读、低频）。
// 协议形状依据公开实现 sssdex/dsh-hongguo 的端点说明与本地拦截验证自写：
//  passport security.snssdk.com send_code/sms_login，账号 api fqnovel bookshelf 等。
// session 无状态：cookie 经 AES-GCM（BRIDGE_TOKEN 派生）加密成 sealed blob
// 返回模块存 Rex 本地，每次请求带回 Worker 解密；明文 cookie 永不下发、
// 不落日志、不进 GitHub。播放继续走匿名身份，与账号身份分离。
import { signRequest } from './hongguo/sign/request.js';
import { VERSION_NAME, VERSION_CODE, userAgent } from './hongguo/protocol/app.js';

const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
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

function pairs(extra = [], withDevice = false) {
  const base = [
    ['ac', 'wifi'], ['channel', 'update_64'], ['aid', '8662'], ['app_name', 'novelread'],
    ['version_code', VERSION_CODE], ['version_name', VERSION_NAME], ['device_platform', 'android'],
    ['os', 'android'], ['ssmix', 'a'], ['device_type', '25053RT47C'], ['device_brand', 'Redmi'],
    ['language', 'zh'], ['os_api', '36'], ['os_version', '16'], ['manifest_version_code', VERSION_CODE],
    ['resolution', '1280*2772'], ['dpi', '520'], ['update_version_code', VERSION_CODE],
    ['host_abi', 'arm64-v8a'], ['dragon_device_type', 'phone'], ['pv_player', VERSION_CODE],
    ['compliance_status', '0'], ['need_personal_recommend', '1'], ['player_so_load', '1'], ['is_android_pad_screen', '0'],
  ];
  if (withDevice) base.push(['device_id', ''], ['iid', '']);
  return [...base, ...extra];
}

async function call(method, origin, path, extraPairs, { body = null, cookie = '', withDevice = false } = {}) {
  const now = Date.now();
  const bodyBytes = body ? new TextEncoder().encode(body) : null;
  const { query, headers } = signRequest(path, pairs(extraPairs, withDevice), now, '', VERSION_NAME, bodyBytes);
  headers['User-Agent'] = userAgent();
  if (cookie) headers.Cookie = cookie;
  if (body) headers['Content-Type'] = 'application/x-www-form-urlencoded';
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
    title: v.title || v.book_name || v.series_title || x.title || '',
    cover: v.cover || v.cover_url || v.thumb_url || x.cover || '',
    episodeCount: Number(v.episode_count || v.total_episode_count || x.episode_count || 0),
    description: v.abstract || v.description || '',
    bookType: Number(x.book_type || v.book_type || 2),
  };
}).filter((x) => x.id && x.title);

async function enrich(cookie, items) {
  const missing = items.filter((x) => !x.cover || !x.episodeCount);
  if (!missing.length) return items;
  try {
    const ids = missing.map((x) => x.id).join(',');
    const { data } = await call('GET', API, '/reading/bookapi/multi-detail/v1/', [['book_ids', ids], ['need_video_detail', '1']], { cookie, withDevice: true });
    const list = data?.data?.data_list || data?.data?.list || data?.data || [];
    const byId = new Map(pickItems(Array.isArray(list) ? list : []).map((x) => [x.id, x]));
    return items.map((x) => ({ ...byId.get(x.id), ...Object.fromEntries(Object.entries(x).filter(([, v]) => v)) }));
  } catch { return items; }
}

export async function handleAccount(request, env, url) {
  const path = url.pathname;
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
      const prof = await call('GET', API, '/reading/user/info/v1/', [], { cookie, withDevice: true }).catch(() => null);
      const nickname = prof?.data?.data?.user_name || '';
      const session = await seal(env, { cookie, nickname, at: Date.now() });
      return json({ ok: true, session, nickname });
    }
    if (['/account/favorites', '/account/follows', '/account/history', '/account/profile'].includes(path) && request.method === 'GET') {
      const sealed = url.searchParams.get('session') || '';
      if (!sealed) return json({ error: 'NOT_LOGGED_IN', message: '未登录' }, 401);
      const s = await unseal(env, sealed).catch(() => null);
      if (!s?.cookie) return json({ error: 'SESSION_INVALID', message: '登录态失效，重新登录' }, 401);
      const cookie = s.cookie;
      if (path === '/account/profile') return json({ ok: true, nickname: s.nickname || '' });
      let items = [];
      if (path === '/account/favorites') {
        const { data } = await call('GET', API, '/reading/bookapi/bookshelf/video/list/v1/', [], { cookie, withDevice: true });
        const err = bizError(data); if (err) throw Object.assign(new Error(err.message), { status: 401, code: err.code });
        items = pickItems(data?.data?.data_list || data?.data?.list || data?.data?.books || data?.data || []);
        items = await enrich(cookie, items);
      } else if (path === '/account/follows') {
        const { data } = await call('GET', API, '/reading/user/subscribe/list/v1/', [], { cookie, withDevice: true });
        const err = bizError(data); if (err) throw Object.assign(new Error(err.message), { status: 401, code: err.code });
        items = pickItems(data?.data?.data_list || data?.data?.list || data?.data || []);
        items = await enrich(cookie, items);
      } else {
        const [a, b] = await Promise.all([
          call('GET', API, '/reading/bookapi/read_progress/list/v1/', [], { cookie, withDevice: true }).catch(() => null),
          call('GET', API, '/reading/bookapi/read_history/list/v1/', [], { cookie, withDevice: true }).catch(() => null),
        ]);
        const seen = new Set();
        for (const r of [a, b]) {
          for (const x of pickItems(r?.data?.data?.data_list || r?.data?.data?.list || r?.data?.data || [])) {
            if (!seen.has(x.id)) { seen.add(x.id); items.push(x); }
          }
        }
        items = await enrich(cookie, items);
      }
      return json({ ok: true, nickname: s.nickname || '', items });
    }
    return json({ error: 'NOT_FOUND' }, 404);
  } catch (e) {
    return json({ error: e.code || 'ACCOUNT_ERROR', message: String(e.message || e) }, e.status && e.status < 500 ? e.status : 502);
  }
}
