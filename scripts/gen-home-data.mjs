// Generate JavRanking homepage snapshot files (rex-home-*.json), v152.
//
// Why: the homepage makes 113 module calls (19 rows; stack rows call once per
// entry). Each call used to download the whole library (16.7MB single file,
// then 31 shards) and Rex kept tripping its response-body / runaway-module
// fuse ("响应体过大 / 模块已暂停 / 没有内容"), even with <0.5MB shards.
// Now every homepage call is precomputed here into small snapshot files
// (one file per call, each <200KB); the module only fetches that one file.
// Random rows (随机神作 pool100 / 今天冲啥 pool60) store the pool; the module
// shuffles locally when it actually re-runs (list cacheDuration 600 serves
// the previous shuffle first, refresh/reopen reshuffles).
//
// Generation reuses the module itself (../rex-ltx.js) with a Widget stub that
// serves the just-written local data files and 404s rex-home-*.json, so the
// snapshot is exactly what the module would have returned from the shards.
// Runs after gen-home.mjs in sync-ltx.mjs so snapshot names match the layout
// in rex-home-javranking.rex. Workflow git add must include rex-home-*.json.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { inflateRawSync } from 'node:zlib';

const ROOT = new URL('../', import.meta.url);

function hash2(s) { let h = 0; s = String(s); for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h % 2; }

// Minimal store-method ZIP reader (gen-home.mjs writes store-only zips).
function unzipStore(buf) {
  const out = {};
  let off = 0;
  while (off + 30 <= buf.length && buf.readUInt32LE(off) === 0x04034b50) {
    const method = buf.readUInt16LE(off + 8);
    const compSize = buf.readUInt32LE(off + 18);
    const nameLen = buf.readUInt16LE(off + 26);
    const extraLen = buf.readUInt16LE(off + 28);
    const name = buf.toString('utf8', off + 30, off + 30 + nameLen);
    const start = off + 30 + nameLen + extraLen;
    const raw = buf.subarray(start, start + compSize);
    if (method === 0) out[name] = raw;
    else if (method === 8) out[name] = inflateRawSync(raw);
    else throw new Error('zip method ' + method + ' not supported for ' + name);
    off = start + compSize;
  }
  return out;
}

function loadModule() {
  const code = readFileSync(new URL('rex-ltx.js', ROOT), 'utf8');
  const storage = {};
  const Widget = {
    http: {
      get: async (url) => {
        const name = String(url).split('/main/')[1]?.split('?')[0];
        if (!name || name.startsWith('rex-home-')) throw new Error('404 ' + url);
        const p = new URL(name, ROOT);
        if (!existsSync(p)) throw new Error('404 ' + url);
        return { data: readFileSync(p, 'utf8') };
      },
    },
    storage: { get: (k) => storage[k] || '', set: (k, v) => { storage[k] = v; } },
    tmdb: { get: async () => ({ results: [] }) },
  };
  return new Function('Widget', code + '; return { jrChart };')(Widget);
}

const LIST_KEYS = new Set(['hottest', 'ltxai', 'randgod', 'western', 'uhd', 'javlibrary-monthly-2026-11', 'dmm-monthly-2026-11', 'pick', 'god', 'all']);
function resolveListKey(p) {
  let k = p.jrlist && p.jrlist !== 'all' ? p.jrlist : (p.jrhome || p.jrnav || p.jrlist || 'all');
  return LIST_KEYS.has(k) ? k : null;
}

function coverShort(u) {
  u = u || '';
  const m = u.match(/^https:\/\/static\.javranking\.cc\/video\/cover\/([^.?]+)\.webp$/);
  return m ? '@' + m[1] : u;
}

export async function generateHomeData() {
  const pkg = unzipStore(readFileSync(new URL('rex-home-javranking.rex', ROOT)));
  const rows = JSON.parse(pkg['rex-layout.json'].toString('utf8'));
  const calls = [];
  for (const r of rows) for (const it of r.items || []) {
    const p = {};
    for (const kv of it.params || []) p[kv.key] = kv.value;
    calls.push(p);
  }
  const mod = loadModule();
  // file -> { films: Map code->array, cards: {}, lists: {} }
  const files = {};
  const bucket = (name, trunc) => files[name] || (files[name] = { trunc, films: new Map(), cards: {}, lists: {} });
  let done = 0, skipped = 0;
  for (const p of calls) {
    let file, key, trunc = 0, runParams = { ...p };
    if (p.jrperson) { file = 'rex-home-persons-' + hash2(p.jrperson) + '.json'; key = 'person:' + p.jrperson; trunc = 24; }
    else if (p.jrcol) { file = 'rex-home-curated.json'; key = 'col:' + p.jrcol; }
    else if (p.jrpack) { file = 'rex-home-curated.json'; key = 'pack:' + p.jrpack; }
    else if (p.keyword) { file = 'rex-home-entities-' + hash2(p.keyword) + '.json'; key = 'kw:' + p.keyword; trunc = 24; }
    else {
      const lk = resolveListKey(p);
      if (!lk) { skipped++; continue; }
      file = 'rex-home-lists.json'; key = 'list:' + lk;
      if (lk === 'randgod') runParams.limit = '100'; // store whole pool, module shuffles
      if (lk === 'pick') runParams.limit = '60';
      if (lk === 'hottest') runParams.limit = '50';
    }
    const b = bucket(file, trunc);
    if (b.lists[key]) continue; // duplicate call (banner/row, god rows) already stored
    const out = await mod.jrChart(runParams);
    // Store known-empty entries as [] so the module returns empty from the
    // snapshot instead of falling back to downloading all shards on the homepage.
    if (!out || !out.length) { b.lists[key] = []; done++; continue; }
    b.lists[key] = out.map((it) => {
      if (String(it.id).startsWith('jractor:')) {
        b.cards[it.id] = [it.title || '', it.subtitle || '', it.genreTitle || '', it.description || '', it.biography || '', it.avatar || ''];
        return it.id;
      }
      if (!b.films.has(it.id)) {
        const titleZh = String(it.title || '').slice(String(it.id).length + 1);
        const score = (String(it.subtitle || '').match(/(\d+)分/) || [])[1] || '';
        b.films.set(it.id, [
          it.id,
          trunc ? [...titleZh].slice(0, trunc).join('') : titleZh,
          coverShort(it.posterPath),
          it.releaseDate || '',
          it.genreTitle || '',
          score ? Number(score) : 0,
        ]);
      }
      return it.id;
    });
    done++;
  }
  const written = {};
  for (const [name, b] of Object.entries(files)) {
    const films = [...b.films.values()];
    const idx = {};
    films.forEach((f, i) => { idx[f[0]] = i; });
    const lists = {};
    for (const [k, v] of Object.entries(b.lists)) lists[k] = v.map((id) => (typeof id === 'string' && id.startsWith('jractor:') ? id : idx[id]));
    const body = JSON.stringify({ v: 1, updated_at: new Date().toISOString(), films, cards: b.cards, lists });
    writeFileSync(new URL(name, ROOT), body);
    written[name] = Buffer.byteLength(body);
  }
  return { calls: calls.length, done, skipped, written };
}

if (import.meta.url === 'file://' + process.argv[1]) {
  console.log(await generateHomeData());
}
