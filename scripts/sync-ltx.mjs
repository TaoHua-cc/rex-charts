// Hourly sync: official LTX homepage SSR firstPage merged over mirror catalog.
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
const MIRROR = 'https://raw.githubusercontent.com/DowenAI/jasna-ltx-site/main/data/movies.json';
const wrap = u => (!u || /[?&]u=/.test(u)) ? (u || '') : '/api/img?u=' + encodeURIComponent(u);
async function get(url) { const r = await fetch(url, { headers: { 'User-Agent': UA } }); if (!r.ok) throw new Error(url + ' HTTP ' + r.status); return r; }
const mirror = await (await get(MIRROR)).json();
const html = await (await get('https://ltxlib.dpdns.org/')).text();
const m = html.match(/__LTX_INIT__\s*=\s*(\{.*?\})\s*;?\s*<\/script>/s) || html.match(/(\{"firstPage".*?\})\s*<\/script>/s);
if (!m) throw new Error('__LTX_INIT__ not found');
const init = JSON.parse(m[1]);
const official = (init.firstPage && init.firstPage.items) || [];
if (!official.length) throw new Error('official items empty');
const byCode = new Map();
for (const it of mirror.items || []) byCode.set(String(it.code).toUpperCase(), { ...it });
let added = 0, updated = 0;
for (const o of official) {
  const code = String(o.code || '').toUpperCase(); if (!code) continue;
  const old = byCode.get(code) || {};
  const merged = { ...old };
  for (const [k, v] of Object.entries(o)) {
    if (v === '' || v === null || v === undefined || v === 0 || (Array.isArray(v) && !v.length)) continue; // keep mirror link/size etc.
    merged[k] = v;
  }
  merged.cover = wrap(merged.cover); merged.shot = wrap(merged.shot);
  if (!old.code) added++; else updated++;
  byCode.set(code, merged);
}

// JavRanking LTX catalog supplement (user-directed 2026-12-22): fill codes missing from mirror/official.
let jrAdded = 0;
try {
  const jr = await (await get('https://javranking.cc/zh-hans/filter-index.json')).json();
  const cols = jr.cols || []; const ix = n => cols.indexOf(n);
  for (const v of jr.videos || []) {
    if (v[ix('ltx')] !== 1) continue;
    const code = String(v[ix('code')] || '').toUpperCase(); if (!code || code.includes('.')) continue;
    const cover = v[ix('cover')] === 1 ? 'https://static.javranking.cc/video/cover/' + v[ix('id')] + '.webp' : (typeof v[ix('cover')] === 'string' ? v[ix('cover')] : '');
    const actors = (v[ix('actors')] || []).map(a => a[1]).filter(Boolean);
    const old = byCode.get(code);
    if (!old) { byCode.set(code, { code, title_zh: v[ix('title')] || '', title: v[ix('title')] || '', actors, date: v[ix('date')] || '', cover: wrap(cover), jrScore: v[ix('score')] || 0 }); jrAdded++; }
    else { if (!old.cover && cover) old.cover = wrap(cover); if (!old.title_zh && v[ix('title')]) old.title_zh = v[ix('title')]; if ((!old.actors || !old.actors.length) && actors.length) old.actors = actors; old.jrScore = v[ix('score')] || old.jrScore || 0; }
  }
} catch (e) { console.log('javranking supplement failed', e.message); }
const KEYS=['code','title','title_zh','actors','date','maker','cover','shot','score','votes','subtitle','link','size','added_at','likers','comments','lists','director','genres','jrScore'];
const slim=[...byCode.values()].map(i=>Object.fromEntries(KEYS.filter(k=>i[k]!==''&&i[k]!=null&&i[k]!==0&&!(Array.isArray(i[k])&&!i[k].length)).map(k=>[k,i[k]])));
let history = {};
try { const prevPath = new URL('../ltx-data.json', import.meta.url); if (existsSync(prevPath)) history = JSON.parse(readFileSync(prevPath, 'utf8')).history || {}; } catch (e) {}
const todayCodes = official.map(o=>String(o.code||'').toUpperCase());
history[new Date().toISOString().slice(0,10)] = todayCodes;
const cutoff = Date.now() - 31*864e5;
for (const d of Object.keys(history)) if (new Date(d).getTime() < cutoff) delete history[d];
function agg(days){ const sc={}; const from=Date.now()-days*864e5; for(const [d,codes] of Object.entries(history)){ if(new Date(d).getTime()<from) continue; codes.forEach((c,i)=>{ sc[c]=(sc[c]||0)+(codes.length-i); }); } return Object.keys(sc).sort((a,b)=>sc[b]-sc[a]); }
const out = { history, week: agg(7), month: agg(30), updated_at: new Date().toISOString(), source: 'ltxlib.dpdns.org firstPage + mirror + javranking ltx', official_count: official.length, items: slim, avatars: mirror.avatars || {}, buzz: mirror.buzz || {}, today: todayCodes };
writeFileSync(new URL('../ltx-data.json', import.meta.url), JSON.stringify(out));
console.log('items', out.items.length, 'official', official.length, 'added', added, 'updated', updated, 'jrAdded', jrAdded);
