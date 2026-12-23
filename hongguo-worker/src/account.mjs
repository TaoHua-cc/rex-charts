// 登录收藏骨架（只读、低频）。本阶段不做真实登录：未配置
// ACCOUNT_UPSTREAM_URL 时全部返回 501，绝不假装已登录。
// 设计要点（依据公开实现 sssdex/dsh-hongguo 的协议说明自写接口层）：
//  - 登录走红果官方 passport 短信通道：send(手机号)->verify(6位码)，
//    上游适配器负责签名与 cookie 换取；Worker 只保管 session。
//  - session cookie 用 SESSION_SECRET 派生密钥 AES-GCM 加密后存 KV，
//    永不下发前端；前端只见昵称/收藏条目。删除 KV 记录即退出。
//  - 收藏=红果「视频书架」bookshelf/video/list/v1/（+multi-detail 补全），
//    历史=read_progress/list/v1/ + read_history/list/v1/ 合并去重。
//    本阶段只读：不提供收藏写入/进度上报，避免风控与误写云端。
//  - 低频：短信 60s 冷却、收藏/历史 5 分钟缓存、失败不重试轰炸。
// 风险：异地 IP（CF 出口）登录可能触发风控/二次验证；同一账号在
// App 与 Worker 双端在线可能互相顶号或被判异常。缓解：只读、低频、
// 不并发、session 失效即停并提示用户在 App 内确认，不自动重登。

const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

async function deriveKey(secret) {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(secret));
  return crypto.subtle.importKey('raw', hash, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
}
export async function sealSession(env, obj) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await deriveKey(env.SESSION_SECRET), new TextEncoder().encode(JSON.stringify(obj))));
  const all = new Uint8Array(iv.length + ct.length); all.set(iv); all.set(ct, iv.length);
  return btoa(String.fromCharCode(...all));
}
export async function openSession(env, sealed) {
  const all = Uint8Array.from(atob(sealed), (c) => c.charCodeAt(0));
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: all.slice(0, 12) }, await deriveKey(env.SESSION_SECRET), all.slice(12));
  return JSON.parse(new TextDecoder().decode(pt));
}

async function upstream(env, path, body) {
  const r = await fetch(new URL(path, env.ACCOUNT_UPSTREAM_URL), {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...(env.ACCOUNT_UPSTREAM_TOKEN ? { authorization: `Bearer ${env.ACCOUNT_UPSTREAM_TOKEN}` } : {}) },
    body: JSON.stringify(body),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(data.message || `account upstream ${r.status}`), { status: r.status, code: data.code });
  return data;
}

export async function handleAccount(request, env, url) {
  if (!env.ACCOUNT_UPSTREAM_URL || !env.SESSION_KV || !env.SESSION_SECRET)
    return json({ error: 'ACCOUNT_NOT_CONFIGURED', message: '登录收藏未配置：需 ACCOUNT_UPSTREAM_URL + SESSION_KV + SESSION_SECRET，本阶段不做真实登录' }, 501);
  const path = url.pathname;
  try {
    if (path === '/account/login/send' && request.method === 'POST') {
      const { phone } = await request.json();
      if (!/^1\d{10}$/.test(phone || '')) return json({ error: 'BAD_PHONE' }, 400);
      const cool = await env.SESSION_KV.get('sms-cooldown');
      if (cool) return json({ error: 'SMS_COOLDOWN', retry_after_s: 60 }, 429);
      const out = await upstream(env, '/login/send', { phone });
      await env.SESSION_KV.put('sms-cooldown', '1', { expirationTtl: 60 });
      await env.SESSION_KV.put('sms-pending', await sealSession(env, { phone, at: Date.now() }), { expirationTtl: 600 });
      return json({ ok: true, phone_masked: phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2'), cooldown_s: out.cooldown_s ?? 60 });
    }
    if (path === '/account/login/verify' && request.method === 'POST') {
      const { code } = await request.json();
      const pending = await env.SESSION_KV.get('sms-pending');
      if (!pending) return json({ error: 'NO_PENDING_LOGIN' }, 400);
      const { phone } = await openSession(env, pending);
      const out = await upstream(env, '/login/verify', { phone, code }); // {cookie, nickname, avatar}
      if (!out.cookie) return json({ error: 'LOGIN_FAILED' }, 401);
      await env.SESSION_KV.put('session', await sealSession(env, { cookie: out.cookie, nickname: out.nickname || '', at: Date.now() }));
      await env.SESSION_KV.delete('sms-pending');
      return json({ ok: true, nickname: out.nickname || '' });
    }
    if (path === '/account/logout' && request.method === 'POST') {
      await env.SESSION_KV.delete('session');
      return json({ ok: true });
    }
    if ((path === '/account/favorites' || path === '/account/history' || path === '/account/follows') && request.method === 'GET') {
      const sealed = await env.SESSION_KV.get('session');
      if (!sealed) return json({ error: 'NOT_LOGGED_IN' }, 401);
      const cacheKey = `cache:${path}`;
      const cached = await env.SESSION_KV.get(cacheKey);
      if (cached) return json({ ...JSON.parse(cached), cached: true });
      const { cookie, nickname } = await openSession(env, sealed);
      const kind = path.endsWith('favorites') ? 'favorites' : path.endsWith('follows') ? 'follows' : 'history';
      const out = await upstream(env, `/${kind}`, { cookie }); // 只读拉取，适配器内做 bookshelf/read_progress 合并
      const payload = { ok: true, nickname, items: out.items || [] };
      await env.SESSION_KV.put(cacheKey, JSON.stringify(payload), { expirationTtl: 300 });
      return json(payload);
    }
    if (path === '/account/status' && request.method === 'GET') {
      const sealed = await env.SESSION_KV.get('session');
      if (!sealed) return json({ ok: true, logged_in: false });
      const { nickname } = await openSession(env, sealed);
      return json({ ok: true, logged_in: true, nickname: nickname || '' });
    }
    return json({ error: 'NOT_FOUND' }, 404);
  } catch (e) {
    // session 失效/风控：不自动重登、不重试，明确上报
    return json({ error: e.code || 'ACCOUNT_UPSTREAM_ERROR', message: String(e.message || e) }, e.status && e.status < 500 ? e.status : 502);
  }
}
