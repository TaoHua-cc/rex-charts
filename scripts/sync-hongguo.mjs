// sync-hongguo.mjs — 红果榜单快照同步（自建红果第一阶段）
// 仓库目标路径：scripts/sync-hongguo.mjs（TaoHua-cc/rex-charts）
// 依赖：openhongguo@0.4.1（beilunyang/openhongguo 匿名 SDK，Node>=20，ESM）
//   本地/Actions 先装：npm install --no-save openhongguo@0.4.1
// 用法：node scripts/sync-hongguo.mjs
// 环境变量：
//   HONGGUO_OUT          旧整包快照输出路径（默认仓库根 hongguo-data.json，兼容旧模块）
//   HONGGUO_OUT_DIR      分页数据目录（默认仓库根 hongguo/，模块 v2 按页拉取）
//   HONGGUO_LIMIT        每组合条数上限（默认 100；上游单榜上限约 100，演员榜约 50）
//   HONGGUO_PAGE_SIZE    分页文件每页条数（默认 20）
//   HONGGUO_CONCURRENCY  详情补全并发（默认 6）
//   HONGGUO_NO_ENRICH=1  跳过详情补全（简介/演员为空，仅调试）
//
// 快照结构（体积控制：剧目信息去重存 series 字典，榜单只存 [id, score] 引用）：
// {
//   meta: { generated_at, sdk, limit, combos, failures, cover_note, ... },
//   boards: [ { content, content_name, board, board_name,
//               items: [[series_id, score] | [series_id, score, 1=promoted], ...] } ],
//   actor_boards: [ { content, content_name, board, board_name,
//                     items: [{ user_id, actor_id, name, avatar, score, intro, details, change }] } ],
//   series: { [series_id]: { t:标题, c:封面URL, e:集数, d:简介(截140字),
//                             a:演员, tags:[], heat:热度数值, right:角标文案 } },
//   new_releases: { date, dates, items: [{ id, t, c, e, heat, online, publish_at, categories, d }] }
// }
// 封面说明：cover URL 是带签名的 HEIC（image/heic，tplv-...:400:0.heic），
//   改扩展名/去签名参数均 403，只能原样保存；签名有效期约 2-3 个月，3 小时刷新足够。
//   Rex/iOS 能否直接渲染 HEIC 待第二阶段实测，必要时走转码代理。
// 推荐榜说明：匿名冷启动，推荐榜为个人化榜的冷启动结果，非登录态个性化。

import { writeFileSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient, memoryProfileStore } from 'openhongguo';

const LIMIT = Number(process.env.HONGGUO_LIMIT || 100);
const PAGE_SIZE = Number(process.env.HONGGUO_PAGE_SIZE || 20);
const CONCURRENCY = Number(process.env.HONGGUO_CONCURRENCY || 6);
const NO_ENRICH = process.env.HONGGUO_NO_ENRICH === '1';
const OUT = process.env.HONGGUO_OUT
  ? resolve(process.env.HONGGUO_OUT)
  : resolve(dirname(fileURLToPath(import.meta.url)), '..', 'hongguo-data.json');
const OUT_DIR = process.env.HONGGUO_OUT_DIR
  ? resolve(process.env.HONGGUO_OUT_DIR)
  : resolve(dirname(fileURLToPath(import.meta.url)), '..', 'hongguo');

// 已实测的 35 组合（2026-12-23）：全部9/系列2/漫剧6/真人8/AI8/演员2。
// 服务端目录偶尔少给（如全部的追更榜 ranklist_chase_update 时有时无），
// 故运行时目录与此表取并集；目录新增组合也会自动纳入。
const KNOWN = [
  ['all', '全部', 'ranklist_hot_sc', '推荐榜'],
  ['all', '全部', 'ranklist_hot_play_sc', '热播榜'],
  ['all', '全部', 'ranklist_prestige', '臻果榜'],
  ['all', '全部', 'ranklist_subscribe', '预约榜'],
  ['all', '全部', 'ranklist_new_rank_sc', '新剧榜'],
  ['all', '全部', 'ranklist_hot_search_sc', '热搜榜'],
  ['all', '全部', 'ranklist_chase_update', '追更榜'],
  ['all', '全部', 'ranklist_must_watch', '必看榜'],
  ['all', '全部', 'ranklist_followed', '收藏榜'],
  ['series_album', '系列剧', 'series_album_hot_sc', '推荐榜'],
  ['series_album', '系列剧', 'series_album_new_rank', '新季榜'],
  ['comic_series_rank', '漫剧', 'comic_series_hot_rank', '推荐榜'],
  ['comic_series_rank', '漫剧', 'comic_series_hot_play', '热播榜'],
  ['comic_series_rank', '漫剧', 'comic_series_prestige', '臻果榜'],
  ['comic_series_rank', '漫剧', 'comic_series_new_rank', '新剧榜'],
  ['comic_series_rank', '漫剧', 'comic_series_subscribe', '预约榜'],
  ['comic_series_rank', '漫剧', 'comic_series_hot_search', '热搜榜'],
  ['human', '真人剧', 'human_hot_sc', '推荐榜'],
  ['human', '真人剧', 'human_hot_play', '热播榜'],
  ['human', '真人剧', 'human_prestige', '臻果榜'],
  ['human', '真人剧', 'human_new_rank', '新剧榜'],
  ['human', '真人剧', 'human_subscribe', '预约榜'],
  ['human', '真人剧', 'human_hot_search', '热搜榜'],
  ['human', '真人剧', 'human_must_watch', '必看榜'],
  ['human', '真人剧', 'human_followed', '收藏榜'],
  ['ai_playlet', 'AI剧', 'ai_playlet_hot_sc', '推荐榜'],
  ['ai_playlet', 'AI剧', 'ai_playlet_hot_play', '热播榜'],
  ['ai_playlet', 'AI剧', 'ai_playlet_prestige', '臻果榜'],
  ['ai_playlet', 'AI剧', 'ai_playlet_new_rank', '新剧榜'],
  ['ai_playlet', 'AI剧', 'ai_playlet_subscribe', '预约榜'],
  ['ai_playlet', 'AI剧', 'ai_playlet_hot_search', '热搜榜'],
  ['ai_playlet', 'AI剧', 'ai_playlet_must_watch', '必看榜'],
  ['ai_playlet', 'AI剧', 'ai_playlet_followed', '收藏榜'],
  ['ranklist_celebrity', '演员', 'ranklist_series_actor', '剧星榜'],
  ['ranklist_celebrity', '演员', 'ranklist_actor_fans', '星光榜'],
];
const ACTOR_CONTENT = 'ranklist_celebrity';

// 分页文件名 slug：与模块 combo 一一对应（hongguo/<slug>-p<N>.json）
const SLUGS = {
  'all/ranklist_hot_sc': 'all-recommend', 'all/ranklist_hot_play_sc': 'all-hot',
  'all/ranklist_prestige': 'all-prestige', 'all/ranklist_subscribe': 'all-subscribe',
  'all/ranklist_new_rank_sc': 'all-new', 'all/ranklist_hot_search_sc': 'all-search',
  'all/ranklist_chase_update': 'all-chase', 'all/ranklist_must_watch': 'all-must',
  'all/ranklist_followed': 'all-collect',
  'series_album/series_album_hot_sc': 'series-recommend', 'series_album/series_album_new_rank': 'series-new',
  'comic_series_rank/comic_series_hot_rank': 'comic-recommend', 'comic_series_rank/comic_series_hot_play': 'comic-hot',
  'comic_series_rank/comic_series_prestige': 'comic-prestige', 'comic_series_rank/comic_series_new_rank': 'comic-new',
  'comic_series_rank/comic_series_subscribe': 'comic-subscribe', 'comic_series_rank/comic_series_hot_search': 'comic-search',
  'human/human_hot_sc': 'human-recommend', 'human/human_hot_play': 'human-hot',
  'human/human_prestige': 'human-prestige', 'human/human_new_rank': 'human-new',
  'human/human_subscribe': 'human-subscribe', 'human/human_hot_search': 'human-search',
  'human/human_must_watch': 'human-must', 'human/human_followed': 'human-collect',
  'ai_playlet/ai_playlet_hot_sc': 'ai-recommend', 'ai_playlet/ai_playlet_hot_play': 'ai-hot',
  'ai_playlet/ai_playlet_prestige': 'ai-prestige', 'ai_playlet/ai_playlet_new_rank': 'ai-new',
  'ai_playlet/ai_playlet_subscribe': 'ai-subscribe', 'ai_playlet/ai_playlet_hot_search': 'ai-search',
  'ai_playlet/ai_playlet_must_watch': 'ai-must', 'ai_playlet/ai_playlet_followed': 'ai-collect',
  'ranklist_celebrity/ranklist_series_actor': 'role-actor', 'ranklist_celebrity/ranklist_actor_fans': 'role-fans',
  'new_releases/today': 'calendar-today',
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const trunc = (s, n) => (s && s.length > n ? s.slice(0, n) : s || undefined);

async function withRetry(fn, label) {
  try {
    return await fn();
  } catch (e) {
    console.warn(`retry ${label}: ${e.code || ''} ${e.message}`);
    await sleep(2000);
    return fn();
  }
}

// 翻页抓一个组合到 LIMIT 条。注意：续页只能传 cursor，
// 同时传 content/board 在演员榜会报 cursor belongs to a different ranking。
async function fetchBoard(client, content, board) {
  const items = [];
  const seen = new Set();
  let cursor;
  for (let page = 0; page < 25 && items.length < LIMIT; page++) {
    const r = await withRetry(
      () => client.shortRank(cursor ? { cursor } : { content, board }),
      `${content}/${board} p${page}`,
    );
    for (const it of r.items || []) {
      const key = it.series_id || it.user_id || it.actor_id;
      if (!key || seen.has(key)) continue;
      seen.add(key);
      items.push(it);
      if (items.length >= LIMIT) break;
    }
    cursor = r.cursor;
    if (!r.has_more || !cursor) break;
  }
  return items;
}

async function pool(items, n, fn) {
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(n, items.length) }, async () => {
      while (i < items.length) await fn(items[i++]);
    }),
  );
}

async function main() {
  const t0 = Date.now();
  // 内存设备档案：每次运行注册新匿名设备（Actions 无持久盘），推荐榜即冷启动结果。
  const client = await createClient({ profile: memoryProfileStore() });

  // 1) 目录发现：默认目录（5 分类）+ 演员目录，与 KNOWN 35 取并集
  const combos = new Map(KNOWN.map(([c, cn, b, bn]) => [`${c}/${b}`, { content: c, content_name: cn, board: b, board_name: bn }]));
  for (const q of [{}, { content: ACTOR_CONTENT }]) {
    try {
      const r = await withRetry(() => client.shortRank(q), `directory ${JSON.stringify(q)}`);
      for (const c of r.contents || []) {
        for (const b of c.boards || []) {
          const key = `${c.id}/${b.id}`;
          if (!combos.has(key)) combos.set(key, { content: c.id, content_name: c.name, board: b.id, board_name: b.name });
        }
      }
    } catch (e) {
      console.warn(`directory failed ${JSON.stringify(q)}: ${e.code || ''} ${e.message}（用 KNOWN 表继续）`);
    }
  }
  const comboList = [...combos.values()];
  console.log(`combos: ${comboList.length}`);

  // 2) 逐组合抓前 LIMIT（串行，避免限流；单组合失败不拖垮全量）
  const boards = [];
  const actorBoards = [];
  const series = {};
  const failures = [];
  for (const combo of comboList) {
    const label = `${combo.content_name}·${combo.board_name} (${combo.content}/${combo.board})`;
    try {
      const items = await fetchBoard(client, combo.content, combo.board);
      if (!items.length) throw new Error('empty items');
      if (combo.content === ACTOR_CONTENT) {
        actorBoards.push({
          ...combo,
          items: items.map((it) => ({
            user_id: it.user_id,
            actor_id: it.actor_id,
            name: it.actor,
            avatar: it.avatar_url,
            score: it.score,
            intro: it.intro,
            details: it.details,
            change: it.change,
          })),
        });
        console.log(`${label}: ${items.length} 头部=${items[0].actor} ${items[0].score || ''}`);
      } else {
        boards.push({
          ...combo,
          items: items.map((it) => (it.promoted ? [it.series_id, it.score, 1] : [it.series_id, it.score])),
        });
        for (const it of items) {
          if (!series[it.series_id]) {
            series[it.series_id] = { t: it.title, c: it.cover_url, e: it.episode_count };
          }
        }
        console.log(`${label}: ${items.length} 头部=${items[0].title} ${items[0].score || ''}`);
      }
    } catch (e) {
      failures.push({ ...combo, error: `${e.code || ''} ${e.message}`.trim() });
      console.warn(`FAIL ${label}: ${e.code || ''} ${e.message}`);
    }
  }

  // 保护：成功组合太少说明接口/设备异常，不覆盖旧快照
  const okCombos = boards.length + actorBoards.length;
  if (okCombos < 30) {
    console.error(`only ${okCombos}/${comboList.length} combos ok, abort without writing`);
    process.exit(1);
  }

  // 3) 新剧日历（今天，前 LIMIT；服务端一天有 180+ 条，只取头部）
  let newReleases = { date: undefined, dates: [], items: [] };
  try {
    const items = [];
    let cursor;
    for (let page = 0; page < 25 && items.length < LIMIT; page++) {
      const r = await withRetry(() => client.newReleases(cursor ? { cursor } : {}), `newReleases p${page}`);
      newReleases.date = r.date;
      if (r.dates?.length) newReleases.dates = r.dates;
      items.push(...(r.items || []));
      cursor = r.cursor;
      if (!r.has_more || !cursor) break;
    }
    newReleases.items = items.slice(0, LIMIT).map((it) => ({
      id: it.series_id,
      t: it.title,
      c: it.cover_url,
      e: it.episode_count,
      heat: it.heat,
      online: it.online,
      publish_at: it.publish_at,
      categories: it.categories,
      d: trunc(it.description, 140),
    }));
    console.log(`新剧日历 ${newReleases.date}: ${newReleases.items.length} 头部=${newReleases.items[0]?.t || ''}`);
  } catch (e) {
    failures.push({ content: 'new_releases', board: 'today', error: `${e.code || ''} ${e.message}`.trim() });
    console.warn(`FAIL 新剧日历: ${e.code || ''} ${e.message}`);
  }

  // 4) 详情补全：简介/演员/标签/热度数值（榜单行本身没有这些字段）
  let enrichOk = 0;
  let enrichFail = 0;
  const ids = Object.keys(series);
  if (!NO_ENRICH) {
    const te = Date.now();
    await pool(ids, CONCURRENCY, async (id) => {
      try {
        const s = await withRetry(() => client.getSeries(id), `getSeries ${id}`);
        const rec = series[id];
        rec.t = s.title || rec.t;
        rec.c = s.cover_url || rec.c;
        rec.e = s.episode_count ?? rec.e;
        rec.d = trunc(s.description, 140);
        const actorRow = (s.rows || []).find((r) => r.kind === 33);
        if (actorRow) rec.a = actorRow.text.replace(/^演员·/, '');
        const tags = (s.rows || []).filter((r) => r.kind === 3).map((r) => r.text);
        if (tags.length) rec.tags = tags;
        if (s.heat != null) rec.heat = s.heat;
        if (s.right_text) rec.right = s.right_text;
        const ratingRow = (s.rows || []).find((r) => r.kind === 4);
        if (ratingRow) { const rm = String(ratingRow.text).match(/(\d+(?:\.\d+)?)/); if (rm) rec.rating = parseFloat(rm[1]); }
        if (s.play_count != null) rec.play = s.play_count;
        if (s.follow_count != null) rec.follow = s.follow_count;
        if (s.related_album_id) rec.album = s.related_album_id;
        if (s.season_index != null) rec.season = s.season_index;
        // 点赞：详情 digg_count 匿名不返回，汇总分集 digg_count（官方点赞口径）
        if ((rec.e || 0) > 0) {
          try {
            const ep = await withRetry(() => client.listEpisodes(id), `episodes ${id}`);
            let digg = 0, cmt = 0;
            for (const e of ep.items || []) { digg += e.digg_count || 0; cmt += e.comment_count || 0; }
            if (digg) rec.digg = digg;
            if (cmt) rec.comments = cmt;
          } catch {}
        }
        enrichOk++;
      } catch {
        enrichFail++;
      }
    });
    console.log(`enrich: ${enrichOk}/${ids.length} ok, ${enrichFail} fail, ${((Date.now() - te) / 1000).toFixed(1)}s`);
  }

  // 预约上线日期：未来一周新剧日历按 id 匹配（预约榜头部多在更远日期，无匹配则无日期，不编造）
  try {
    const today = newReleases.date || '';
    for (const d of (newReleases.dates || []).filter((x) => x > today)) {
      let cursor, got = 0;
      for (let page = 0; page < 8 && got < 160; page++) {
        const r = await withRetry(() => client.newReleases(cursor ? { cursor } : { date: d }), `future ${d} p${page}`);
        for (const it of r.items || []) {
          got++;
          const rec = series[it.series_id];
          if (rec && !it.online) { rec.publish = it.publish_at; if (it.note) rec.note = it.note; }
        }
        cursor = r.cursor;
        if (!r.has_more || !cursor) break;
      }
    }
  } catch (e) { console.warn(`future calendar failed: ${e.message}`); }

  // 多季关系：按 album 去重抓 seasons()，详情季切换用
  const albums = {};
  if (!NO_ENRICH) {
    const albumIds = [...new Set(Object.values(series).map((r) => r.album).filter(Boolean))];
    const rep = {};
    for (const [id, rec] of Object.entries(series)) if (rec.album && !rep[rec.album]) rep[rec.album] = id;
    let albOk = 0;
    await pool(albumIds, CONCURRENCY, async (albumId) => {
      try {
        const alb = await withRetry(() => client.seasons(rep[albumId]), `seasons ${albumId}`);
        if (alb && (alb.seasons || []).length > 1) {
          albums[albumId] = {
            t: alb.title,
            seasons: alb.seasons.map((x) => ({ id: x.series_id, t: x.title, i: x.index, e: x.episode_count, c: x.cover_url })),
          };
          albOk++;
        }
      } catch {}
    });
    console.log(`albums: ${albOk}/${albumIds.length} multi-season`);
  }

  const snapshot = {
    meta: {
      generated_at: new Date().toISOString(),
      sdk: 'openhongguo@0.4.1',
      limit: LIMIT,
      combos_ok: okCombos,
      combos_total: comboList.length,
      series_count: ids.length,
      enrich_ok: enrichOk,
      enrich_fail: enrichFail,
      failures,
      cover_note: 'cover_url 为带签名 HEIC（image/heic），改扩展名/去签名 403，只能原样用；签名约2-3个月有效',
      recommend_note: '匿名冷启动，推荐榜非登录态个性化',
      elapsed_ms: Date.now() - t0,
    },
    boards,
    actor_boards: actorBoards,
    series,
    albums,
    new_releases: newReleases,
  };
  const json = JSON.stringify(snapshot);
  writeFileSync(OUT, json);

  // 分页小文件（模块 v2 懒加载：首页/列表首屏只拉第 1 页，下拉才拉下一页）
  mkdirSync(OUT_DIR, { recursive: true });
  for (const f of readdirSync(OUT_DIR)) {
    if (/^[a-z]+-[a-z]+-p\d+\.json$/.test(f)) unlinkSync(resolve(OUT_DIR, f));
  }
  const genAt = snapshot.meta.generated_at;
  const index = { meta: { generated_at: genAt, page_size: PAGE_SIZE, limit: LIMIT }, boards: {} };
  let pageFiles = 0, pageBytes = 0;
  const writePages = (slug, title, fullItems) => {
    const pages = Math.max(1, Math.ceil(fullItems.length / PAGE_SIZE));
    index.boards[slug] = { title, total: fullItems.length, pages, page_size: PAGE_SIZE };
    for (let pg = 1; pg <= pages; pg++) {
      const body = JSON.stringify({
        meta: { generated_at: genAt, combo: slug, title, page: pg, pages, total: fullItems.length, page_size: PAGE_SIZE },
        items: fullItems.slice((pg - 1) * PAGE_SIZE, pg * PAGE_SIZE),
      });
      writeFileSync(resolve(OUT_DIR, `${slug}-p${pg}.json`), body);
      pageFiles++; pageBytes += Buffer.byteLength(body);
    }
  };
  for (const b of boards) {
    const slug = SLUGS[`${b.content}/${b.board}`];
    if (!slug) { console.warn(`no slug for ${b.content}/${b.board}, skip pages`); continue; }
    writePages(slug, `${b.content_name} · ${b.board_name}`, b.items.map(([id, score, promoted]) => ({
      ...(series[id] || {}), id, scoreText: score, ...(promoted ? { promoted: true } : {}),
    })));
  }
  for (const b of actorBoards) {
    const slug = SLUGS[`${b.content}/${b.board}`];
    if (!slug) continue;
    writePages(slug, `${b.content_name} · ${b.board_name}`,
      b.items.map((it) => ({ ...it, _kind: 'actor', boardTitle: b.board_name })));
  }
  if (newReleases.items.length) {
    writePages('calendar-today', '新剧日历 · 今日上新', newReleases.items.map((it) => ({
      ...it, scoreText: it.heat, date: it.publish_at,
    })));
  }
  writeFileSync(resolve(OUT_DIR, 'index.json'), JSON.stringify(index));
  // 搜索/演员作品/详情兜底索引（仅关键词搜索或点演员时拉取，不进首屏）
  // album season stubs: 榜单外的其他季也进索引，详情季切换不断链；album/season 回填
  for (const [aid, a] of Object.entries(albums)) {
    for (const x of a.seasons || []) {
      const sid = String(x.id);
      if (!series[sid]) series[sid] = Object.fromEntries(Object.entries({ t: x.t, c: x.c, e: x.e, album: aid, season: x.i }).filter(([, v]) => v != null && v !== ''));
      else { if (!series[sid].c && x.c) series[sid].c = x.c; if (!series[sid].album) series[sid].album = aid; if (!series[sid].season && x.i) series[sid].season = x.i; }
    }
  }
  // stub enrich: album 未给集数的季补详情集数/简介，下轮同步后分集不空
  const stubIds = Object.keys(series).filter((id) => series[id].album && !series[id].e);
  await pool(stubIds, CONCURRENCY, async (id) => {
    try { const d = await withRetry(() => client.getSeries(id), `stub ${id}`);
      if (d.episode_count) series[id].e = d.episode_count;
      if (d.right_text) series[id].right = d.right_text;
      if (d.description) series[id].d = trunc(d.description, 140);
      if (d.heat != null) series[id].heat = d.heat;
    } catch {}
  });
  console.log(`stub enrich: ${stubIds.length} checked`);
  const searchBody = JSON.stringify({
    meta: { generated_at: genAt },
    series,
    albums,
    actors: actorBoards.flatMap((b) => b.items.map((it) => ({ ...it, _kind: 'actor', boardTitle: b.board_name }))),
  });
  writeFileSync(resolve(OUT_DIR, 'search.json'), searchBody);
  // 瘦身搜索索引：去简介全文/播放评论、封面只存 hash，2.4MB->约1MB，防全局搜索超时丢弃
  const slimSeries = {};
  for (const [sid, v] of Object.entries(series)) {
    const o = {};
    for (const k of ['t','e','album','season','rating','heat','right','tags','a','note','publish','follow','digg'])
      if (v[k] != null && v[k] !== '' && v[k] !== 0) o[k] = v[k];
    const m = String(v.c || '').match(/novel-pic\/([0-9a-f]{32})/);
    if (m) o.c = m[1]; else if (v.c) o.c = v.c;
    if (v.d) o.d = String(v.d).slice(0, 60);
    slimSeries[sid] = o;
  }
  writeFileSync(resolve(OUT_DIR, 'search-lite.json'), JSON.stringify({
    meta: { generated_at: genAt }, series: slimSeries,
    actors: actorBoards.flatMap((b) => b.items.map((it) => ({ ...it, _kind: 'actor', boardTitle: b.board_name }))),
  }));
  // 小体积季索引：详情季切换专用，避免真机拉 2.4MB search.json 超时只剩当前季
  const cnNum = { '一':1,'二':2,'三':3,'四':4,'五':5,'六':6,'七':7,'八':8,'九':9 };
  const parseSeason = (title) => {
    let m = title.match(/^(.*?)[\s：:·\-—]*第([一二三四五六七八九十百\d]+)[季部].*$/);
    if (m) { const s = m[2]; let n = /^\d+$/.test(s) ? +s : (cnNum[s] || 0);
      if (!n && s.includes('十')) { const [a, b] = s.split('十'); n = (a ? cnNum[a] : 1) * 10 + (b ? cnNum[b] || 0 : 0); }
      return [m[1], n]; }
    m = title.match(/^(.*?)[\s：:·\-—]*(\d{1,2})[季部]$/);
    if (m && m[1].length >= 2) return [m[1], +m[2]];
    m = title.match(/^(.*?[^\d])(\d{1,2})$/);
    if (m && m[1].length >= 2) return [m[1], +m[2]];
    return [title, 1];
  };
  const normBase = (s) => s.replace(/[\s，。、；：？！·・\-—_~～:;,.!?'“”‘’《》【】()（）\[\]]/g, '').toLowerCase();
  const families = {};
  for (const [sid, rec] of Object.entries(series)) {
    if (!rec.t) continue;
    const [base, sn] = parseSeason(rec.t);
    const key = normBase(base);
    if (key.length < 2) continue;
    (families[key] ||= []).push([sid, rec.season || sn, rec.t, rec.e || 0, rec.album || '', rec.c || '']);
  }
  for (const k of Object.keys(families)) if (families[k].length < 2) delete families[k];
  // 瘦身：封面只存 hash（模块展开回 URL）；families 与 albums 重复的条目删掉（模块从 albums 建池）
  const slimCover = (c) => { const pre = 'https://p6-novel.byteimg.com/novel-pic/', suf = '~tplv-shrink:640:0.image';
    return c && c.startsWith(pre) && c.endsWith(suf) ? c.slice(pre.length, -suf.length) : (c || ''); };
  const slimAlbums = {}, albumIds = new Set();
  for (const [aid, a] of Object.entries(albums)) {
    if ((a.seasons || []).length > 1) { slimAlbums[aid] = a.seasons.map((x) => [String(x.id), x.i || 0, x.t || '', x.e || 0, slimCover(x.c || (series[String(x.id)] || {}).c || '')]);
      a.seasons.forEach((x) => albumIds.add(String(x.id))); }
  }
  for (const k of Object.keys(families)) {
    const ss = families[k], albs = new Set(ss.map((x) => x[4]).filter(Boolean));
    if (albs.size <= 1 && ss.every((x) => albumIds.has(x[0]))) delete families[k];
    else families[k] = ss.map((x) => [x[0], x[1], x[2], x[3], x[4], slimCover(x[5])]);
  }
  writeFileSync(resolve(OUT_DIR, 'seasons.json'),
    JSON.stringify({ meta: { generated_at: genAt }, albums: slimAlbums, families }));
  console.log(`paged: ${pageFiles} files, ${(pageBytes / 1024).toFixed(0)} KiB total, ` +
    `search.json ${(Buffer.byteLength(searchBody) / 1024).toFixed(0)} KiB, dir=${OUT_DIR}`);
  console.log(
    `wrote ${OUT}: ${(Buffer.byteLength(json) / 1024).toFixed(0)} KiB, ` +
      `${okCombos}/${comboList.length} combos, ${ids.length} series, ` +
      `failures=${failures.length}, total ${((Date.now() - t0) / 1000).toFixed(1)}s`,
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
