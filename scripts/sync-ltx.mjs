// Hourly sync: official LTX homepage SSR firstPage merged over mirror catalog.
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
// Mirror source switched 2026-12-23 (user-directed): qun950303/jasna-ltx is the
// primary catalog (9898 items, daily commits, precise scores); DowenAI (5298)
// kept only as supplement for its ~822 unique codes + missing-field fill.
// qun genres are codes (c3=58) -> mapped to zh names via its genres dict.
const MIRROR = 'https://raw.githubusercontent.com/qun950303/jasna-ltx/main/data/movies.json';
const MIRROR2 = 'https://raw.githubusercontent.com/DowenAI/jasna-ltx-site/main/data/movies.json';
const wrap = u => (!u || /[?&]u=/.test(u)) ? (u || '') : '/api/img?u=' + encodeURIComponent(u);
async function get(url) { const r = await fetch(url, { headers: { 'User-Agent': UA } }); if (!r.ok) throw new Error(url + ' HTTP ' + r.status); return r; }
const mirror = await (await get(MIRROR)).json();
let mirror2 = { items: [], avatars: {} };
try { mirror2 = await (await get(MIRROR2)).json(); } catch (e) { console.log('mirror2 fetch failed', e.message); }
const genreName = {};
if (mirror.genres && !Array.isArray(mirror.genres)) for (const [k, v] of Object.entries(mirror.genres)) genreName[k] = (Array.isArray(v) ? v[0] : v) || k;
const normGenres = g => (g || []).map(x => genreName[x] || (/^c\d+=\d+$/.test(x) ? null : x)).filter(Boolean);
for (const it of mirror.items || []) it.genres = normGenres(it.genres);
console.log('mirror qun', (mirror.items || []).length, mirror.updated_at, 'dowen', (mirror2.items || []).length, mirror2.updated_at);
const html = await (await get('https://ltxlib.dpdns.org/')).text();
const m = html.match(/__LTX_INIT__\s*=\s*(\{.*?\})\s*;?\s*<\/script>/s) || html.match(/(\{"firstPage".*?\})\s*<\/script>/s);
if (!m) throw new Error('__LTX_INIT__ not found');
const init = JSON.parse(m[1]);
const official = (init.firstPage && init.firstPage.items) || [];
if (!official.length) throw new Error('official items empty');
const byCode = new Map();
for (const it of mirror.items || []) byCode.set(String(it.code).toUpperCase(), { ...it });
let suppAdded = 0;
for (const it of mirror2.items || []) {
  const code = String(it.code || '').toUpperCase(); if (!code) continue;
  const cur = byCode.get(code);
  if (!cur) { byCode.set(code, { ...it }); suppAdded++; continue; }
  for (const [k, v] of Object.entries(it)) {
    if (cur[k] === '' || cur[k] === null || cur[k] === undefined || cur[k] === 0 || (Array.isArray(cur[k]) && !cur[k].length)) {
      if (v !== '' && v !== null && v !== undefined && v !== 0 && !(Array.isArray(v) && !v.length)) cur[k] = v;
    }
  }
}
console.log('catalog merged', byCode.size, 'dowen-only added', suppAdded);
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
let jrItems = []; let jrLists = {}; const jrActorSlug = {}; const jrActorCount = {};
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
  // LTX最强AI破解 official list is TOP250 but ranking page SSR embeds only top100.
  // Verified 2026-12-22: filter-index LTX-flagged by score top100 set differs from official by 1 (tie 1135), order diffs are adjacent swaps.
  // So keep official first100 order, append score-ranked LTX items not present until 250.
  if (jrLists.ltxai && jrLists.ltxai.length) {
    const seen = new Set(jrLists.ltxai);
    for (const v of sorted) {
      if (jrLists.ltxai.length >= 250) break;
      if (v[ix('ltx')] !== 1) continue;
      const code = String(v[ix('code')] || '');
      if (!code || seen.has(code)) continue;
      seen.add(code); jrLists.ltxai.push(code); keep.add(v[ix('id')]);
    }
    console.log('jrLists.ltxai extended to', jrLists.ltxai.length);
  }
  for (const v of all) {
    if (!keep.has(v[ix('id')])) continue;
    const code = String(v[ix('code')] || ''); if (!code) continue;
    const cover = v[ix('cover')] === 1 ? 'https://static.javranking.cc/video/cover/' + v[ix('id')] + '.webp' : (typeof v[ix('cover')] === 'string' ? v[ix('cover')] : '');
    for (const a of (v[ix('actors')] || [])) { if (a[1] && a[0]) { jrActorSlug[a[1]] = a[0]; jrActorCount[a[1]] = (jrActorCount[a[1]] || 0) + 1; } }
    jrItems.push({ code, title_zh: v[ix('title')] || '', actors: (v[ix('actors')] || []).map(a => a[1]).filter(Boolean), date: v[ix('date')] || '', cover: wrap(cover), jrScore: v[ix('score')] || 0, sub: v[ix('sub')] || 0, scope: v[ix('scope')] || 0, ltx: v[ix('ltx')] || 0, uhd: v[ix('uhd')] || 0, cats: (v[ix('cats')] || []).map(id => catName[id]).filter(Boolean) });
  }
} catch (e) { console.log('javranking fetch failed', e.message); }
const KEYS=['code','title','title_zh','actors','date','maker','cover','shot','score','votes','subtitle','link','size','added_at','likers','comments','lists','director','genres'];
const slim=[...byCode.values()].map(i=>Object.fromEntries(KEYS.filter(k=>i[k]!==''&&i[k]!=null&&i[k]!==0&&!(Array.isArray(i[k])&&!i[k].length)).map(k=>[k,i[k]])));
// Actress height/cup from JavRanking /harem/ embedded shake-dataset (site's own data, user-directed 2026-12-22).
let jrProfiles = {}; let jrActresses300 = [];
try { const prevP = new URL('../ltx-data.json', import.meta.url); if (existsSync(prevP)) jrActresses300 = JSON.parse(readFileSync(prevP, 'utf8')).jrActresses300 || []; } catch (e) {}
try { const prevP = new URL('../ltx-data.json', import.meta.url); if (existsSync(prevP)) jrProfiles = JSON.parse(readFileSync(prevP, 'utf8')).jrProfiles || {}; } catch (e) {}
try {
  const harem = await (await get('https://javranking.cc/zh-hans/harem/')).text();
  const sm = harem.match(/<script id="shake-dataset" type="application\/json">([\s\S]*?)<\/script>/);
  if (sm) { const ds = JSON.parse(sm[1]).filter(a => a.name).sort((x, y) => (y.score || 0) - (x.score || 0)); if (ds.length >= 300) jrActresses300 = ds.slice(0, 300).map(a => ({ name: a.name, power: a.score || 0, height: a.height || 0, cup: a.cup || '' })); console.log('jrActresses300', jrActresses300.length); }
  if (sm) for (const a of JSON.parse(sm[1])) {
    if (!a.name || (!a.height && !a.cup)) continue;
    jrProfiles[a.name] = { ...(jrProfiles[a.name] || {}), height: a.height || 0, cup: a.cup || '', avatar: String(a.avatarUrl || '').split('?')[0], bust: a.bust || 0, waist: a.waist || 0, hip: a.hip || 0, age: a.age || 0, birth: a.birthDate || '', original: a.originalName || '', power: a.score || 0, slug: a.slug || '' };
  }
  console.log('jrProfiles', Object.keys(jrProfiles).length);
} catch (e) { console.log('jrProfiles fetch failed', e.message); }
// Expand actor avatars beyond harem top300: fetch actor pages for most-filmed
// actors missing an avatar, incremental (merge prev jrProfiles), 250/run.
try {
  const missing = Object.keys(jrActorCount).filter(n => !(jrProfiles[n] && jrProfiles[n].avatar && jrProfiles[n].bio) && jrActorSlug[n])
    .sort((a, b) => jrActorCount[b] - jrActorCount[a]).slice(0, 250);
  let got = 0;
  for (let i = 0; i < missing.length; i += 10) {
    await Promise.all(missing.slice(i, i + 10).map(async n => {
      try {
        const html = await (await get('https://javranking.cc/zh-hans/actors/' + jrActorSlug[n] + '/')).text();
        const am = html.match(/static\.javranking\.cc\/actor\/avatar\/(\d+)\.webp/);
        const prof = { ...(jrProfiles[n] || {}) };
        if (am) prof.avatar = 'https://static.javranking.cc/actor/avatar/' + am[1] + '.webp';
        const ld = html.match(/"alternateName":(\[[^\]]*\])/); if (ld) { try { prof.aliases = JSON.parse(ld[1]); } catch (e) {} }
        const tx = html.replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
        const mm = tx.match(/女优战力榜 #(\d+) · ([\d,]+) 分 · (.*?) (\d+) 岁 \((\d+)\) (\d+) cm (\w) 罩杯 B(\d+) W(\d+) · H(\d+) (.*?) 精选作品/);
        if (mm) { prof.rank = +mm[1]; prof.power = +mm[2].replace(/,/g, ''); let tag = mm[3]; for (const al of (prof.aliases || [])) tag = tag.split(al).join(''); prof.tagline = tag.replace(/^[ ·]+|[ ·]+$/g, ''); prof.age = +mm[4]; prof.height = +mm[6]; prof.cup = mm[7]; prof.bust = +mm[8]; prof.waist = +mm[9]; prof.hip = +mm[10]; prof.bio = mm[11].trim(); }
        jrProfiles[n] = prof; if (am || mm) got++;
      } catch (e) {}
    }));
  }
  console.log('jrProfiles avatar expansion', got, '/', missing.length, 'total', Object.keys(jrProfiles).length);
} catch (e) { console.log('jrProfiles avatar expansion failed', e.message); }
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
// 资源榜 = official 精选合辑 packs page: 4 TOP250 packs, each 3 PikPak volumes (+ magnet lists on site).
let jrPacks = [];
try { const prevP = new URL('../ltx-data.json', import.meta.url); if (existsSync(prevP)) jrPacks = JSON.parse(readFileSync(prevP, 'utf8')).jrPacks || []; } catch (e) {}
try {
  const packsHtml = await (await get('https://javranking.cc/zh-hans/packs/')).text();
  const vols = [];
  for (const m of packsHtml.matchAll(/href="(https:\/\/mypikpak\.com\/s\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
    const t = m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const vm = t.match(/^第 (\d) 卷 (#[\d–-]+) ([\d.]+ GB) 一键转存$/);
    if (vm && !vols.some(v => v.url === m[1])) vols.push({ label: '第 ' + vm[1] + ' 卷 ' + vm[2] + ' · ' + vm[3], url: m[1] });
  }
  const txt = packsHtml.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const meta = [
    { key: 'ltx', name: 'JavRanking LTX 去马 TOP 250', list: 'ltxai', re: /(\d+) 部精选作品 ([\d.]+ TB)/ },
    { key: 'god', name: 'JavRanking TOP 250', list: 'god', re: /(\d+) 部精选神作 ([\d.]+ TB)/ },
    { key: 'javdb', name: 'JAVDB TOP250', list: 'javdb', re: /JAVDB TOP250 (\d+) 部作品 · ([\d.]+ TB)/ },
    { key: 'javlibrary', name: 'JavLibrary TOP250', list: 'javlibrary', re: /JavLibrary TOP250 (\d+) 部作品 · ([\d.]+ TB)/ }
  ];
  if (vols.length === 12) {
    jrPacks = meta.map((mm, i) => { const hit = txt.match(mm.re); return { key: mm.key, name: mm.name, list: mm.list, count: hit ? Number(hit[1]) : 0, size: hit ? hit[2] : '', volumes: vols.slice(i * 3, i * 3 + 3) }; });
  }
  console.log('jrPacks', jrPacks.length, jrPacks.map(x => x.key + ':' + x.count + '/' + x.size).join(' '));
} catch (e) { console.log('jrPacks fetch failed', e.message); }
// 精选专栏 = official curated index: column entities, each page JSON-LD ItemList codes in official order.
let jrCurated = [];
try { const prevP = new URL('../ltx-data.json', import.meta.url); if (existsSync(prevP)) jrCurated = JSON.parse(readFileSync(prevP, 'utf8')).jrCurated || []; } catch (e) {}
try {
  const idxHtml = await (await get('https://javranking.cc/zh-hans/curated/')).text();
  const slugs = [...new Set([...idxHtml.matchAll(/href="\/zh-hans\/curated\/([^"/]+)\/"/g)].map(m => m[1]))];
  const cols = [];
  for (const slug of slugs) {
    const html = await (await get('https://javranking.cc/zh-hans/curated/' + slug + '/')).text();
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try { const ld = JSON.parse(m[1]); if (ld['@type'] === 'ItemList') cols.push({ slug, name: ld.name, desc: ld.description || '', codes: (ld.itemListElement || []).map(it => String(it.name || '').split(' ')[0]).filter(Boolean) }); } catch (e) {}
    }
  }
  if (cols.length) jrCurated = cols;
  console.log('jrCurated', jrCurated.length, jrCurated.map(c => c.codes.length).join(','));
} catch (e) { console.log('jrCurated fetch failed', e.message); }
let history = {};
try { const prevPath = new URL('../ltx-data.json', import.meta.url); if (existsSync(prevPath)) history = JSON.parse(readFileSync(prevPath, 'utf8')).history || {}; } catch (e) {}
const todayCodes = official.map(o=>String(o.code||'').toUpperCase());
history[new Date().toISOString().slice(0,10)] = todayCodes;
const cutoff = Date.now() - 31*864e5;
for (const d of Object.keys(history)) if (new Date(d).getTime() < cutoff) delete history[d];
function agg(days){ const sc={}; const from=Date.now()-days*864e5; for(const [d,codes] of Object.entries(history)){ if(new Date(d).getTime()<from) continue; codes.forEach((c,i)=>{ sc[c]=(sc[c]||0)+(codes.length-i); }); } return Object.keys(sc).sort((a,b)=>sc[b]-sc[a]); }
// Gfriends avatar index (open-source, jsDelivr CDN) fills actor photos JavRanking lacks.
// Keyed by our actor name; match by name / jrProfiles original / aliases. No poster fallback.
let gfAvatars = {};
try { const prevP = new URL('../ltx-data.json', import.meta.url); if (existsSync(prevP)) gfAvatars = JSON.parse(readFileSync(prevP, 'utf8')).gfAvatars || {}; } catch (e) {}
try {
  const tree = (await (await get('https://raw.githubusercontent.com/gfriends/gfriends/master/Filetree.json')).json()).Content || {};
  const idx = {};
  for (const [folder, files] of Object.entries(tree)) for (const [name, f] of Object.entries(files || {})) {
    const key = name.replace(/\.[^.]+$/, '');
    if (!idx[key]) { const [file, q] = String(f).split('?'); idx[key] = 'https://cdn.jsdelivr.net/gh/gfriends/gfriends@master/Content/' + encodeURIComponent(folder) + '/' + encodeURIComponent(file) + (q ? '?' + q : ''); }
  }
  const want = new Set([...Object.keys(jrActorCount || {}), ...Object.keys(jrProfiles)]);
  for (const it of slim) for (const a of (it.actors || [])) want.add(a);
  let hit = 0;
  for (const n of want) {
    if (jrProfiles[n] && jrProfiles[n].avatar) continue;
    const prof = jrProfiles[n] || {};
    const cand = [n, prof.original, ...(prof.aliases || [])].filter(Boolean);
    for (const c of cand) if (idx[c]) { gfAvatars[n] = idx[c]; hit++; break; }
  }
  console.log('gfAvatars', hit, '/', want.size, 'total', Object.keys(gfAvatars).length);
} catch (e) { console.log('gfAvatars fetch failed', e.message); }

// Official six boards (score/trending x 24h/7d/30d) via encrypted API.
// Site may require human verification (Turnstile) for session creation;
// on any failure keep previous boards and module falls back to approximations.
let boards = {}; let boardsOk = false, setCookieSeen = false, ltxPassVal = '';
try { const prevB = new URL('../ltx-data.json', import.meta.url); if (existsSync(prevB)) boards = JSON.parse(readFileSync(prevB, 'utf8')).boards || {}; } catch (e) {}
try {
  const { gunzipSync } = await import('node:zlib');
  const b64u = b => Buffer.from(b).toString('base64url');
  const unb64u = x => Buffer.from(x, 'base64url');
  const hdr = { 'Content-Type': 'application/json', 'User-Agent': UA, Referer: 'https://ltxlib.dpdns.org/', Origin: 'https://ltxlib.dpdns.org' };
  // ltx_pass verification cookie (portable, ~7d) from GitHub Secret LTX_PASS;
  // absent/expired/blocked -> session fails -> fallback approximations.
  const ltxPass = (process.env.LTX_PASS || '').trim(); ltxPassVal = ltxPass.replace(/^ltx_pass=/, '');
  if (ltxPass) hdr.Cookie = 'ltx_pass=' + ltxPass.replace(/^ltx_pass=/, '');
  console.log('ltx_pass credential:', ltxPass ? 'present' : 'absent');
  const kp = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveBits']);
  const pub = b64u(await crypto.subtle.exportKey('raw', kp.publicKey));
  const sr = await fetch('https://ltxlib.dpdns.org/api/crypto/session', { method: 'POST', headers: hdr, body: JSON.stringify({ v: 1, publicKey: pub }) });
  setCookieSeen = !!sr.headers.get('set-cookie'); console.log('set-cookie on session response:', setCookieSeen);
  const sess = await sr.json();
  if (!sr.ok || !sess.sid) throw new Error('session ' + sr.status + ' ' + (sess.reason || ''));
  const serverPub = await crypto.subtle.importKey('raw', unb64u(sess.publicKey), { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const bits = await crypto.subtle.deriveBits({ name: 'ECDH', public: serverPub }, kp.privateKey, 256);
  const hkdf = await crypto.subtle.importKey('raw', bits, 'HKDF', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: unb64u(sess.salt), info: new TextEncoder().encode('ltx-api-response-v1:' + sess.sid) }, hkdf, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  async function boardQuery(body) {
    const rid = b64u(crypto.getRandomValues(new Uint8Array(16)));
    const resp = await fetch('https://ltxlib.dpdns.org/api/items/query', { method: 'POST', headers: { ...hdr, 'X-LTX-Session': sess.sid, 'X-LTX-Request': rid }, body: JSON.stringify(body) });
    const a = await resp.json();
    if (a.v !== 1) throw new Error('query ' + resp.status);
    const aad = new TextEncoder().encode(JSON.stringify(['ltx-api-response-v1', sess.sid, rid, 'POST', '/api/items/query', resp.status, a.encoding]));
    let plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64u(a.iv), additionalData: aad }, key, unb64u(a.body));
    if (a.encoding === 'gzip') plain = gunzipSync(Buffer.from(plain));
    return JSON.parse(Buffer.from(plain).toString());
  }
  const fresh = {};
  for (const [name, field, winKey, win] of [['score24h','score','scoreWindow','24h'],['score7d','score','scoreWindow','7d'],['score30d','score','scoreWindow','30d'],['trend24h','trending','trendWindow','24h'],['trend7d','trending','trendWindow','7d'],['trend30d','trending','trendWindow','30d']]) {
    const d = await boardQuery({ sort: { field, dir: 'desc' }, [winKey]: win, limit: 120, offset: 0, metadata: true });
    fresh[name] = (d.items || []).map(i => String(i.code || '').toUpperCase()).filter(Boolean);
    await new Promise(r2 => setTimeout(r2, 600));
  }
  if (Object.values(fresh).every(v => v.length >= 10)) { boards = fresh; boardsOk = true; console.log('official boards ok', Object.entries(fresh).map(([k,v]) => k + ':' + v.length).join(' ')); }
  else console.log('official boards incomplete, keep previous');
} catch (e) { console.log('official boards fetch failed (fallback):', e.message); }

// ltx_pass expiry/failure alerts via Telegram bot DM (never channel).
// Creds from GitHub Secrets TG_BOT_TOKEN/TG_CHAT_ID; absent -> skip silently.
// Anti-spam: same alert key at most once per day; state persisted in ltx-data.json.
let passAlert = {};
try { const pp = new URL('../ltx-data.json', import.meta.url); if (existsSync(pp)) passAlert = JSON.parse(readFileSync(pp, 'utf8')).passAlert || {}; } catch (e) {}
try {
  const fp = ltxPassVal ? [...ltxPassVal].reduce((a, c) => ((a * 31 + c.charCodeAt(0)) >>> 0), 7).toString(16) : '';
  if (fp !== (passAlert.fp || '')) passAlert = { fp, failStreak: 0, lastNotify: {} };
  passAlert.failStreak = boardsOk ? 0 : (passAlert.failStreak || 0) + 1;
  let remainDays = null;
  const m = decodeURIComponent(ltxPassVal).match(/\d{13}/g) || [];
  for (const t of m) { const v = Number(t); if (v > Date.now() - 30 * 864e5 && v < Date.now() + 30 * 864e5) { remainDays = (v - Date.now()) / 864e5; break; } }
  console.log('ltx_pass remainDays:', remainDays === null ? 'unknown' : remainDays.toFixed(2), 'failStreak:', passAlert.failStreak, 'boardsOk:', boardsOk);
  const today = new Date().toISOString().slice(0, 10);
  const msgs = [];
  if (ltxPassVal && remainDays !== null && remainDays <= 3) msgs.push(['expiry', '⚠️ ltx_pass 还剩约 ' + Math.max(0, remainDays).toFixed(1) + ' 天过期，请重新过官网验证并更新 GitHub Secret LTX_PASS（和模块设置框）。']);
  if (ltxPassVal && !boardsOk && passAlert.failStreak >= 2) msgs.push(['failed', '⚠️ LTX 官网六榜连续 ' + passAlert.failStreak + ' 轮抓取失败，ltx_pass 可能已提前作废，请重新过验证更新 Secret。当前榜单已回退近似序。']);
  if (boardsOk && passAlert.alerted) msgs.push(['recovered', '✅ LTX 官网六榜已恢复真序抓取。']);
  const tgToken = (process.env.TG_BOT_TOKEN || '').trim(), tgChat = (process.env.TG_CHAT_ID || '').trim();
  for (const [key, text] of msgs) {
    if (passAlert.lastNotify && passAlert.lastNotify[key] === today) { console.log('alert suppressed (daily cap):', key); continue; }
    if (!tgToken || !tgChat) { console.log('alert skipped (no TG secrets):', key); continue; }
    const r = await fetch('https://api.telegram.org/bot' + tgToken + '/sendMessage', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: tgChat, text }) });
    console.log('alert sent:', key, r.status);
    if (r.ok) { passAlert.lastNotify = { ...(passAlert.lastNotify || {}), [key]: today }; if (key !== 'recovered') passAlert.alerted = true; else passAlert.alerted = false; }
  }
} catch (e) { console.log('pass alert failed', e.message); }

// buzz: mirror buzz is a frozen snapshot (identical across all mirror repos,
// never updates) -> dropped 2026-12-23. Computed here from live fields:
// engagement E = likers*3 + comments*2 + lists + votes*0.5, recency-decayed
// by added_at age into [24h, 7d, 30d] buckets matching module buzz[code][i]
// (module multiplies by 100, so values are E/100 scale).
const buzz = {};
{
  const now = Date.now();
  for (const it of slim) {
    const E = (it.likers || 0) * 3 + (it.comments || 0) * 2 + (it.lists || 0) + (it.votes || 0) * 0.5;
    if (!E) continue;
    const ageD = Math.max(0, (now - (it.added_at || now)) / 864e5);
    buzz[it.code] = [2, 10, 40].map(tau => Math.round(E * Math.exp(-ageD / tau)) / 100);
  }
  // Keep top 2500 by 30d bucket: meta is fetched whole by the module and
  // must stay small; tail items' buzz is ~0 anyway.
  const top = Object.entries(buzz).sort((a, b) => b[1][2] - a[1][2]).slice(0, 2500);
  for (const k of Object.keys(buzz)) delete buzz[k];
  for (const [k, v] of top) buzz[k] = v;
  console.log('buzz computed', Object.keys(buzz).length);
}
const out = { boards, passAlert, history, week: agg(7), month: agg(30), updated_at: new Date().toISOString(), source: 'ltx official+qun950303 mirror(+dowen supplement); jrItems separate javranking', official_count: official.length, items: slim, avatars: { ...(mirror2.avatars || {}), ...(mirror.avatars || {}) }, buzz, today: todayCodes, jrItems, jrLists, jrProfiles, jrMaleActors, jrMakers, jrDirectors, jrActresses, jrActresses300, jrPacks, jrCurated, gfAvatars };
writeFileSync(new URL('../ltx-data.json', import.meta.url), JSON.stringify(out));
// v150 sharded slim data: Rex http response-body limit chokes on the 16.7MB
// single file. Module fetches ltx-meta.json + jr-data-{0..19}.json +
// ltx-data-{0..9}.json (each <0.5MB, v151: 1.6-1.9MB shards still exceeded Rex limit and rows went empty, array-encoded, cats dictionary-encoded,
// covers stored decoded). Keep ltx-data.json as fallback. Workflow git add
// must include ltx-meta.json jr-data-*.json ltx-data-*.json.
try {
  const unwrap = u => { if (!u) return ''; const i = String(u).indexOf('u='); return i >= 0 ? decodeURIComponent(String(u).slice(i + 2).split('&')[0]) : u; };
  const catDict = [...new Set(jrItems.flatMap(m => m.cats || []))].sort();
  const ci = {}; catDict.forEach((c, i) => ci[c] = i);
  const jrArr = jrItems.map(m => [m.code, m.title_zh || '', m.actors || [], m.date || '', unwrap(m.cover), m.jrScore || 0, m.sub || 0, m.scope || 0, m.ltx || 0, m.uhd || 0, (m.cats || []).map(c => ci[c])]);
  const ltxArr = slim.map(m => [m.code, m.title || '', m.title_zh || '', m.actors || [], m.date || '', m.maker || '', unwrap(m.cover), m.added_at || 0, m.score || 0, m.votes || 0, m.subtitle || '', unwrap(m.shot), m.director || '', m.link || '', m.size || 0, m.lists || 0, m.comments || 0, m.likers || 0]);
  const shard = (arr, n, prefix, key) => { const per = Math.ceil(arr.length / n); for (let i = 0; i < n; i++) writeFileSync(new URL('../' + prefix + '-' + i + '.json', import.meta.url), JSON.stringify({ [key]: arr.slice(i * per, (i + 1) * per) })); };
  // Catalog grew 5298 -> ~10700 (qun mirror): shard count scales so each
  // shard stays <~450KB (Rex response-body limit); module reads meta.ltxShards.
  const ltxShards = Math.max(10, Math.ceil(Buffer.byteLength(JSON.stringify(ltxArr)) / 400000));
  shard(jrArr, 20, 'jr-data', 'jrItems'); shard(ltxArr, ltxShards, 'ltx-data', 'items');
  console.log('ltxShards', ltxShards);
  writeFileSync(new URL('../ltx-meta.json', import.meta.url), JSON.stringify({ updated_at: out.updated_at, jrLists, jrProfiles, jrMaleActors, jrMakers, jrDirectors, jrActresses, jrActresses300, jrPacks, jrCurated, gfAvatars, avatars: out.avatars, buzz: out.buzz, boards, today: todayCodes, week: out.week, month: out.month, catDict, jrShards: 20, ltxShards }));
  console.log('shards written');
} catch (e) { console.log('shard write failed', e.message); }
console.log('items', out.items.length, 'official', official.length, 'added', added, 'updated', updated, 'jrItems', jrItems.length);
// Actress info-card JPGs (v144): Rex rejects data: images, so cards are hosted
// files actress/card-{rank}.jpg committed by this Action; module references raw URL.
try {
  const { execFileSync } = await import('node:child_process');
  const { mkdirSync } = await import('node:fs');
  mkdirSync(new URL('../actress/', import.meta.url), { recursive: true });
  const cards = (jrActresses || []).slice(0, 20).map((e, i) => {
    const prof = jrProfiles[e.name] || {};
    return { rank: i + 1, name: e.name, power: e.power || prof.power || 0, height: prof.height || e.height || 0, cup: prof.cup || e.cup || '', bust: prof.bust || 0, waist: prof.waist || 0, hip: prof.hip || 0, age: prof.age || 0, avatar: prof.avatar || '' };
  }).filter(c => c.avatar);
  writeFileSync(new URL('../actress/cards.json', import.meta.url), JSON.stringify(cards));
  const py = [
    "import json,io,os,sys,urllib.request",
    "try:",
    " from PIL import Image,ImageDraw,ImageFont",
    "except ImportError:",
    " os.system(sys.executable+' -m pip install -q pillow')",
    " from PIL import Image,ImageDraw,ImageFont",
    "base=os.path.dirname(os.path.abspath(__file__))",
    "cards=json.load(open(os.path.join(base,'cards.json')))",
    "font=None",
    "for root,_,files in os.walk('/usr/share/fonts'):",
    " for f in files:",
    "  if 'NotoSansCJK' in f or 'NotoSansSC' in f: font=os.path.join(root,f)",
    "def F(sz):",
    " return ImageFont.truetype(font,sz) if font else ImageFont.load_default()",
    "for c in cards:",
    " try:",
    "  raw=urllib.request.urlopen(urllib.request.Request(c['avatar'],headers={'User-Agent':'Mozilla/5.0'}),timeout=20).read()",
    "  av=Image.open(io.BytesIO(raw)).convert('RGB')",
    "  W,H=400,600; img=Image.new('RGB',(W,H),(20,16,31)); d=ImageDraw.Draw(img)",
    "  av=av.resize((W,int(av.height*W/av.width)))",
    "  img.paste(av.crop((0,0,W,380)),(0,0))",
    "  d.rounded_rectangle([16,16,96,58],20,fill=(245,197,66)); d.text((56,37),'#'+str(c['rank']),font=F(26),fill=(35,26,5),anchor='mm')",
    "  d.rounded_rectangle([16,330,130,364],17,fill=(229,72,124)); d.text((73,347),'女优信息',font=F(20),fill=(255,255,255),anchor='mm')",
    "  d.text((24,392),c['name'],font=F(40),fill=(255,255,255))",
    "  lines=[]",
    "  if c['power']: lines.append('战力 '+str(c['power'])+' 分')",
    "  spec=' · '.join(x for x in [(str(c['height'])+'cm') if c['height'] else '',(c['cup']+' 罩杯') if c['cup'] else '',('B'+str(c['bust'])+' W'+str(c['waist'])+' · H'+str(c['hip'])) if c['bust'] else ''] if x)",
    "  if spec: lines.append(spec)",
    "  if c['age']: lines.append(str(c['age'])+' 岁 · 女优战力榜 #'+str(c['rank']))",
    "  y=452",
    "  for ln in lines: d.text((24,y),ln,font=F(24),fill=(255,217,122)); y+=40",
    "  img.save(os.path.join(base,'card-%d.jpg'%c['rank']),quality=85)",
    "  print('card',c['rank'],c['name'])",
    " except Exception as e: print('card fail',c.get('rank'),e)",
  ].join('\n');
  writeFileSync(new URL('../actress/gen_cards.py', import.meta.url), py);
  console.log(execFileSync('python3', [new URL('../actress/gen_cards.py', import.meta.url).pathname], { encoding: 'utf8', timeout: 180000 }));
} catch (e) { console.log('actress cards failed', e.message); }
// Auto-regenerate the JavRanking homepage package from this run's official
// rankings (女优战力榜/片商榜/导演榜 top 20) so homepage entries follow the site.
try {
  const { generateHomePackage } = await import('./gen-home.mjs');
  const home = generateHomePackage({ jrActresses, jrActresses300, jrMakers, jrDirectors, jrItems, jrCurated, jrPacks });
  console.log('rex-home-javranking.rex regenerated', home.bytes, 'bytes, top actress', home.actresses[0]);
} catch (e) { console.log('home package regen failed', e.message); }
try {
  // v152 homepage snapshot: precompute all 113 homepage calls into
  // rex-home-*.json so the module never downloads the whole library on the
  // homepage. Must run after gen-home so names match the layout.
  // Workflow git add must include rex-home-*.json (and ltx-meta.json
  // jr-data-*.json ltx-data-*.json rex-home-javranking.rex).
  const { generateHomeData } = await import('./gen-home-data.mjs');
  const snap = await generateHomeData();
  console.log('home snapshot', snap.calls, 'calls', snap.written);
} catch (e) { console.log('home snapshot regen failed', e.message); }
// v162 subtitle mirror: subtitlecat is unreachable from the user's Rex/Loon,
// so mirror zh SRTs into subs/<CODE>.srt (GitHub raw) incrementally,
// newest first, capped per run. Workflow git add must include `subs`.
try {
  const { mkdirSync, existsSync: ex2 } = await import('node:fs');
  mkdirSync(new URL('../subs/', import.meta.url), { recursive: true });
  const want = slim.filter(m => /-zh-(CN|TW)\.srt/i.test(m.subtitle || ''))
    .sort((a, b) => (b.added_at || 0) - (a.added_at || 0))
    .filter(m => !ex2(new URL('../subs/' + m.code + '.srt', import.meta.url)))
    .slice(0, 400);
  let ok = 0, fail = 0;
  for (let i = 0; i < want.length; i += 8) {
    await Promise.all(want.slice(i, i + 8).map(async m => {
      try {
        const r = await fetch(m.subtitle, { headers: { 'User-Agent': 'Mozilla/5.0', Referer: 'https://www.subtitlecat.com/' } });
        const t = await r.text();
        if (r.ok && t.includes('-->')) { writeFileSync(new URL('../subs/' + m.code + '.srt', import.meta.url), t); ok++; }
        else fail++;
      } catch (e) { fail++; }
    }));
  }
  console.log('subtitle mirror', ok, 'new,', fail, 'failed,', want.length, 'attempted');
} catch (e) { console.log('subtitle mirror failed', e.message); }
