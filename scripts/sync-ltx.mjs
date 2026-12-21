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

// JavRanking as a SEPARATE source (user-directed 2026-12-22): jrItems/jrLists only, never merged into LTX items.
let jrItems = []; let jrLists = {};
try {
  const jr = await (await get('https://javranking.cc/zh-hans/filter-index.json')).json();
  const cols = jr.cols || []; const ix = n => cols.indexOf(n); const catName = {}; for (const c of jr.categories || []) catName[c.id] = c.name;
  const byId = {}; const all = [];
  for (const v of jr.videos || []) { byId[v[ix('id')]] = v; all.push(v); }
  const keep = new Set();
  const sorted = [...all].sort((a,b)=>(b[ix('score')]||0)-(a[ix('score')]||0));
  const caps = { 0: 8000, 3: 3000 }; const keptByScope = {};
  for (const v of sorted) {
    const scope = v[ix('scope')];
    if (v[ix('ltx')] === 1 || scope === 1 || scope === 2) keep.add(v[ix('id')]);
    else if ((keptByScope[scope] || 0) < (caps[scope] || 0)) { keep.add(v[ix('id')]); keptByScope[scope] = (keptByScope[scope] || 0) + 1; }
  }
  const listPages = { ltxai:'curated-ltx-ai-uncensored', hottest:'javranking-hottest-top250-weekly', javdb:'javdb-top250', fc2:'javdb-fc2-top250', uncensored:'javdb-uncensored-top250', javlibrary:'javlibrary-top250', western:'western-top250' };
  try { const idx = await (await get('https://javranking.cc/zh-hans/rankings/')).text();
    for (const m of idx.matchAll(/\/rankings\/([a-z0-9-]+)\//g)) if (!Object.values(listPages).includes(m[1])) listPages[m[1]] = m[1];
  } catch (e) { console.log('jr rankings index failed', e.message); }
  for (const [key, slug] of Object.entries(listPages)) {
    try {
      const html = await (await get('https://javranking.cc/zh-hans/rankings/' + slug + '/')).text();
      const ids = [...new Set([...html.matchAll(/\/videos\/(\d+)\//g)].map(m => Number(m[1])))];
      jrLists[key] = ids.map(id => byId[id] ? String(byId[id][ix('code')] || '') : '').filter(Boolean);
      ids.forEach(id => keep.add(id));
    } catch (e) { console.log('jr list failed', key, e.message); }
  }
  for (const v of all) {
    if (!keep.has(v[ix('id')])) continue;
    const code = String(v[ix('code')] || ''); if (!code) continue;
    const cover = v[ix('cover')] === 1 ? 'https://static.javranking.cc/video/cover/' + v[ix('id')] + '.webp' : (typeof v[ix('cover')] === 'string' ? v[ix('cover')] : '');
    jrItems.push({ code, title_zh: v[ix('title')] || '', actors: (v[ix('actors')] || []).map(a => a[1]).filter(Boolean), date: v[ix('date')] || '', cover: wrap(cover), jrScore: v[ix('score')] || 0, sub: v[ix('sub')] || 0, scope: v[ix('scope')] || 0, ltx: v[ix('ltx')] || 0, uhd: v[ix('uhd')] || 0, cats: (v[ix('cats')] || []).map(id => catName[id]).filter(Boolean) });
  }
} catch (e) { console.log('javranking fetch failed', e.message); }
const KEYS=['code','title','title_zh','actors','date','maker','cover','shot','score','votes','subtitle','link','size','added_at','likers','comments','lists','director','genres'];
const slim=[...byCode.values()].map(i=>Object.fromEntries(KEYS.filter(k=>i[k]!==''&&i[k]!=null&&i[k]!==0&&!(Array.isArray(i[k])&&!i[k].length)).map(k=>[k,i[k]])));
// Actress height/cup from JavRanking /harem/ embedded shake-dataset (site's own data, user-directed 2026-12-22).
let jrProfiles = {};
try { const prevP = new URL('../ltx-data.json', import.meta.url); if (existsSync(prevP)) jrProfiles = JSON.parse(readFileSync(prevP, 'utf8')).jrProfiles || {}; } catch (e) {}
try {
  const harem = await (await get('https://javranking.cc/zh-hans/harem/')).text();
  const sm = harem.match(/<script id="shake-dataset" type="application\/json">([\s\S]*?)<\/script>/);
  if (sm) for (const a of JSON.parse(sm[1])) {
    if (!a.name || (!a.height && !a.cup)) continue;
    jrProfiles[a.name] = { height: a.height || 0, cup: a.cup || '', avatar: String(a.avatarUrl || '').split('?')[0] };
  }
  console.log('jrProfiles', Object.keys(jrProfiles).length);
} catch (e) { console.log('jrProfiles fetch failed', e.message); }
// Male-actor blacklist from JavRanking /most-awarded-male-actors/ JSON-LD (user-directed 2026-12-22: filter males out of actress power ranking).
let jrMaleActors = [];
try { const prevP = new URL('../ltx-data.json', import.meta.url); if (existsSync(prevP)) jrMaleActors = JSON.parse(readFileSync(prevP, 'utf8')).jrMaleActors || []; } catch (e) {}
try {
  const maleHtml = await (await get('https://javranking.cc/zh-hans/most-awarded-male-actors/')).text();
  const names = [...maleHtml.matchAll(/"@type":"ListItem","position":\d+,"name":"([^"]+)"/g)].map(m => m[1]);
  if (names.length) jrMaleActors = [...new Set([...jrMaleActors, ...names])];
  console.log('jrMaleActors', jrMaleActors.length);
} catch (e) { console.log('jrMaleActors fetch failed', e.message); }
// Maker/director rankings from JavRanking official pages (user-directed 2026-12-22: 片商榜/导演榜 must show maker/director names).
// Official page SSR: JSON-LD gives top-100 names in rank order; body gives power/count/representative codes for top 10 only.
// Film codes per entity: LTX items' maker/director field matched by code into jrItems (filter-index has no maker/director cols), sorted by jrScore.
async function jrEntities(page, field) {
  let prev = [];
  try { const prevP = new URL('../ltx-data.json', import.meta.url); if (existsSync(prevP)) prev = JSON.parse(readFileSync(prevP, 'utf8'))[field === 'maker' ? 'jrMakers' : 'jrDirectors'] || []; } catch (e) {}
  try {
    const html = await (await get('https://javranking.cc/zh-hans/' + page + '/')).text();
    const names = [...html.matchAll(/"@type":"ListItem","position":\d+,"name":"([^"]+)"/g)].map(m => m[1]);
    if (!names.length) throw new Error('no names');
    const txt = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    const detail = {};
    for (const m of txt.matchAll(/#(\d+) (.+?) 关注 ([\d,]+) 分 (\d+) 部影片/g)) detail[m[2].trim()] = { power: Number(m[3].replace(/,/g, '')), count: Number(m[4]) };
    const jrByCode = {}; for (const v of jrItems) jrByCode[String(v.code).toUpperCase()] = v;
    const codesByName = {};
    for (const it of slim) { const n = it[field]; const c = String(it.code || '').toUpperCase(); if (n && jrByCode[c]) (codesByName[n] = codesByName[n] || []).push(c); }
    const list = names.map(n => {
      const codes = [...new Set(codesByName[n] || [])].sort((a, b) => (jrByCode[b].jrScore || 0) - (jrByCode[a].jrScore || 0)).slice(0, 100);
      const d = detail[n] || {};
      return { name: n, power: d.power || 0, count: d.count || 0, codes };
    });
    console.log(field === 'maker' ? 'jrMakers' : 'jrDirectors', list.length, 'withCodes', list.filter(e => e.codes.length).length, 'withPower', list.filter(e => e.power).length);
    return list;
  } catch (e) { console.log(page, 'fetch failed', e.message); return prev; }
}
const jrMakers = await jrEntities('most-awarded-makers', 'maker');
const jrDirectors = await jrEntities('most-awarded-directors', 'director');
// Actress power ranking from JavRanking official page (user-directed 2026-12-22: 女优战力榜 must follow official order, not local aggregation).
// JSON-LD gives top-100 names in rank order; body gives power/height/cup for top ~11 only (no count on this page).
let jrActresses = [];
try { const prevP = new URL('../ltx-data.json', import.meta.url); if (existsSync(prevP)) jrActresses = JSON.parse(readFileSync(prevP, 'utf8')).jrActresses || []; } catch (e) {}
try {
  const actHtml = await (await get('https://javranking.cc/zh-hans/most-awarded-actors/')).text();
  const actNames = [...actHtml.matchAll(/"@type":"ListItem","position":\d+,"name":"([^"]+)"/g)].map(m => m[1]);
  if (!actNames.length) throw new Error('no names');
  const actTxt = actHtml.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const actDetail = {};
  for (const m of actTxt.matchAll(/(\S+) ([\d,]+) 分 (\d+)cm · ([A-Z])罩杯/g)) actDetail[m[1]] = { power: Number(m[2].replace(/,/g, '')), height: Number(m[3]), cup: m[4] };
  jrActresses = actNames.map(n => { const d = actDetail[n] || {}; return { name: n, power: d.power || 0, height: d.height || 0, cup: d.cup || '' }; });
  console.log('jrActresses', jrActresses.length, 'withPower', jrActresses.filter(e => e.power).length);
} catch (e) { console.log('jrActresses fetch failed', e.message); }
let history = {};
try { const prevPath = new URL('../ltx-data.json', import.meta.url); if (existsSync(prevPath)) history = JSON.parse(readFileSync(prevPath, 'utf8')).history || {}; } catch (e) {}
const todayCodes = official.map(o=>String(o.code||'').toUpperCase());
history[new Date().toISOString().slice(0,10)] = todayCodes;
const cutoff = Date.now() - 31*864e5;
for (const d of Object.keys(history)) if (new Date(d).getTime() < cutoff) delete history[d];
function agg(days){ const sc={}; const from=Date.now()-days*864e5; for(const [d,codes] of Object.entries(history)){ if(new Date(d).getTime()<from) continue; codes.forEach((c,i)=>{ sc[c]=(sc[c]||0)+(codes.length-i); }); } return Object.keys(sc).sort((a,b)=>sc[b]-sc[a]); }
const out = { history, week: agg(7), month: agg(30), updated_at: new Date().toISOString(), source: 'ltx official+mirror; jrItems separate javranking', official_count: official.length, items: slim, avatars: mirror.avatars || {}, buzz: mirror.buzz || {}, today: todayCodes, jrItems, jrLists, jrProfiles, jrMaleActors, jrMakers, jrDirectors, jrActresses };
writeFileSync(new URL('../ltx-data.json', import.meta.url), JSON.stringify(out));
console.log('items', out.items.length, 'official', official.length, 'added', added, 'updated', updated, 'jrItems', jrItems.length);
