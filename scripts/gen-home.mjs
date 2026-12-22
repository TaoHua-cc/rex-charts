// Regenerate rex-home-javranking.rex from the official JavRanking entity rankings
// (user-directed 2026-12-22: every sync, fetch the official 女优战力榜 and auto
// add/update the homepage person entries). Template = homepage v30 (stack rows,
// title shows only with iconUrl empty + params keyword-only, real-Rex verified).
import { readFileSync, writeFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';

const ACTRESS_ROWS = ['女优战力总榜'];
// 今天冲谁 mirrors the official pick page's random logic (user-directed
// 2026-12-22: it duplicated 女优战力总榜): random 20 from official power top 300 (jrActresses300, harem dataset),
// reshuffled on every sync. 战力总榜/女优榜 keep official order top 20.
const TOP = 20;

// Person rows (actress + director, user-directed 2026-12-22): stack style,
// title/subtitle = person name, iconUrl empty; actress params jrperson-only
// (tap opens info card + films, user-directed 2026-12-22), director/maker keyword-only
// (the exact shape whose title renders in real Rex, v30-verified).
function personItem(name, key = 'jrperson') {
  return {
    widgetId: 'cccccc.rex.ltx', subtitle: name, widgetURL: '', count: 0, iconUrl: '',
    gridSize: [2, 1], params: [{ key, value: name }], id: randomUUID(),
    title: name, name: 'LTX / JavRanking', widgetBundleId: 'cccccc.rex.ltx',
    style: 'stack', functionId: 'jr',
  };
}

// Maker row: official Rex 播出平台 entry shape (user-directed 2026-12-22:
// stack, grid [3,1.5], count 0, single param), title/subtitle/keyword = maker
// name, iconUrl empty.
function makerItem(name) {
  return { ...personItem(name, 'keyword'), style: 'stack', gridSize: [3, 1.5] };
}

// 精选专栏/资源榜 rows (user-directed 2026-12-22): cover 大图入口 showed no
// text in real Rex, so stack 大格入口 instead (grid [3,1.5], count 0,
// iconUrl empty = title renders, v30-verified shape), title = column/pack
// name, subtitle = 部数, single param jrcol/jrpack opens that film list.
function stackEntryItem(title, subtitle, key, value) {
  return {
    widgetId: 'cccccc.rex.ltx', subtitle, widgetURL: '', count: 0, iconUrl: '',
    gridSize: [3, 1.5], params: [{ key, value }], id: randomUUID(),
    title, name: 'LTX / JavRanking', widgetBundleId: 'cccccc.rex.ltx',
    style: 'stack', functionId: 'jr',
  };
}

// Minimal store-method ZIP writer (no deps available in the Action runner).
const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c; }
  return t;
})();
function crc32(buf) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
function zipStore(entries) {
  const chunks = [], central = [];
  let offset = 0;
  for (const [name, data] of entries) {
    const nameBuf = Buffer.from(name), crc = crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6); // UTF-8 filename flag
    local.writeUInt16LE(0, 8); // store
    local.writeUInt32LE(crc, 14); local.writeUInt32LE(data.length, 18); local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    chunks.push(local, nameBuf, data);
    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0); cen.writeUInt16LE(20, 4); cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(0x0800, 8); cen.writeUInt32LE(crc, 16);
    cen.writeUInt32LE(data.length, 20); cen.writeUInt32LE(data.length, 24);
    cen.writeUInt16LE(nameBuf.length, 28); cen.writeUInt32LE(offset, 42);
    central.push(cen, nameBuf);
    offset += local.length + nameBuf.length + data.length;
  }
  const cenSize = central.reduce((s, b) => s + b.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(cenSize, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...chunks, ...central, end]);
}

export function generateHomePackage({ jrActresses = [], jrActresses300 = [], jrMakers = [], jrDirectors = [], jrItems = [], jrCurated = [], jrPacks = [] }) {
  if (jrActresses.length < TOP) throw new Error('jrActresses only ' + jrActresses.length + ', skip home regen');
  const tpl = JSON.parse(readFileSync(new URL('./rex-home-template.json', import.meta.url), 'utf8'));
  // Drop the user's self-added last row (deleted at user direction 2026-12-22).
  // 女优榜 duplicates 女优战力总榜: keep only 战力总榜 (user-directed 2026-12-22).
  const rows = tpl.layout.filter(r => r.title !== 'LTX / JavRanking' && r.title !== '女优榜');
  const actresses = jrActresses.slice(0, TOP).map(e => e.name).filter(Boolean);
  const pool = (jrActresses300.length >= 300 ? jrActresses300 : jrActresses).slice(0, 300).map(e => e.name).filter(Boolean);
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const pick = pool.slice(0, TOP);
  for (const row of rows) {
    row.id = randomUUID();
    if (ACTRESS_ROWS.includes(row.title)) row.items = actresses.map(personItem);
    else if (row.title === '今天冲谁') row.items = pick.map(personItem);
    else if (row.title === '导演榜' && jrDirectors.length >= TOP)
      row.items = jrDirectors.slice(0, TOP).map(e => personItem(e.name, 'keyword'));
    else if (row.title === '片商榜' && jrMakers.length >= TOP)
      row.items = jrMakers.slice(0, TOP).map(e => makerItem(e.name));
    else if (row.title === '精选专栏' && jrCurated.length >= 16)
      row.items = jrCurated.map(c => stackEntryItem(String(c.name || '').split(' · ')[0], (c.codes || []).length + '部', 'jrcol', c.slug));
    else if (row.title === '资源榜' && jrPacks.length >= 4)
      row.items = jrPacks.map(pk => stackEntryItem(pk.name, pk.count + '部 · ' + pk.size + ' · ' + (pk.volumes || []).length + '卷 PikPak', 'jrpack', pk.key));
    else for (const item of row.items || []) item.id = randomUUID();
  }
  const pkg = zipStore([
    ['rex-manifest.json', Buffer.from(JSON.stringify(tpl.manifest))],
    ['rex-layout.json', Buffer.from(JSON.stringify(rows))],
    ['rex-home.json', Buffer.from(JSON.stringify(tpl.home))],
  ]);
  writeFileSync(new URL('../rex-home-javranking.rex', import.meta.url), pkg);
  return { actresses, bytes: pkg.length };
}
