// 夭夭的红果（Rex 模块，独立于夭夭的榜单）
// 红果短剧官方榜单：全部/系列剧/漫剧/真人剧/AI剧/角色 6 分类子模块，榜单二级筛选，
// 35 组合+新剧日历读 GitHub 快照，详情自制信息卡+分集，播放走自有解密 Worker。

var WidgetMetadata = {
id: "cccccc.rex.hongguo",
title: "夭夭的红果",
description: "红果短剧官方榜单：全部/系列剧/漫剧/真人剧/AI剧/角色 6 分类，榜单二级筛选（同 App tab 结构），35 组合+新剧日历读 GitHub 快照，搜索、详情分集、演员页，播放走自有解密 Worker。推荐榜为匿名冷启动序，与 App 个人推荐不一致。",
author: "cccccc",
site: "https://rexnow.tv",
icon: "https://raw.githubusercontent.com/TaoHua-cc/rex-charts/main/image.png",
version: "2026.12.23.1",
requiredVersion: "0.0.1",
detailCacheDuration: 3600,
globalParams: [
{ name: "snapshotUrl", title: "红果快照地址（GitHub raw JSON）", type: "input", value: "https://raw.githubusercontent.com/TaoHua-cc/rex-charts/main/hongguo-data.json" },
{ name: "workerBase", title: "红果播放 Worker（部署后填真实地址）", type: "input", value: "https://hongguo.example.workers.dev" },
],
modules: [
{
title: "全部",
description: "红果短剧 · 全部，榜单二级筛选（同 App tab 结构），数据读 GitHub 快照，详情自制信息卡+分集，播放走自有解密 Worker（设置里填地址）",
functionName: "hongguoAll",
cacheDuration: 600, requiresWebView: false, sectionMode: false,
params: [
{ name: "board", title: "榜单", type: "enumeration", value: "hot", enumOptions: [
{ title: "推荐榜", value: "recommend"},
{ title: "热播榜", value: "hot"},
{ title: "臻果榜", value: "prestige"},
{ title: "预约榜", value: "subscribe"},
{ title: "新剧榜", value: "new"},
{ title: "热搜榜", value: "search"},
{ title: "追更榜", value: "chase"},
{ title: "必看榜", value: "must"},
{ title: "收藏榜", value: "collect"},
{ title: "新剧日历 · 今日上新", value: "calendar"},
]},
{ name: "keyword", title: "搜索关键词（在快照榜单内搜）", type: "input", value: "", placeholders: [
{ title: "不限", value: ""},
]},
{ name: "limit", title: "数量", type: "enumeration", value: "30", enumOptions: [
{ title: "20", value: "20"}, { title: "30", value: "30"}, { title: "50", value: "50"}, { title: "100", value: "100"},
]},
],
},
{
title: "系列剧",
description: "红果短剧 · 系列剧，榜单二级筛选（同 App tab 结构），数据读 GitHub 快照，详情自制信息卡+分集，播放走自有解密 Worker（设置里填地址）",
functionName: "hongguoSeries",
cacheDuration: 600, requiresWebView: false, sectionMode: false,
params: [
{ name: "board", title: "榜单", type: "enumeration", value: "recommend", enumOptions: [
{ title: "推荐榜", value: "recommend"},
{ title: "新季榜", value: "new"},
]},
{ name: "keyword", title: "搜索关键词（在快照榜单内搜）", type: "input", value: "", placeholders: [
{ title: "不限", value: ""},
]},
{ name: "limit", title: "数量", type: "enumeration", value: "30", enumOptions: [
{ title: "20", value: "20"}, { title: "30", value: "30"}, { title: "50", value: "50"}, { title: "100", value: "100"},
]},
],
},
{
title: "漫剧",
description: "红果短剧 · 漫剧，榜单二级筛选（同 App tab 结构），数据读 GitHub 快照，详情自制信息卡+分集，播放走自有解密 Worker（设置里填地址）",
functionName: "hongguoComic",
cacheDuration: 600, requiresWebView: false, sectionMode: false,
params: [
{ name: "board", title: "榜单", type: "enumeration", value: "hot", enumOptions: [
{ title: "推荐榜", value: "recommend"},
{ title: "热播榜", value: "hot"},
{ title: "臻果榜", value: "prestige"},
{ title: "新剧榜", value: "new"},
{ title: "预约榜", value: "subscribe"},
{ title: "热搜榜", value: "search"},
]},
{ name: "keyword", title: "搜索关键词（在快照榜单内搜）", type: "input", value: "", placeholders: [
{ title: "不限", value: ""},
]},
{ name: "limit", title: "数量", type: "enumeration", value: "30", enumOptions: [
{ title: "20", value: "20"}, { title: "30", value: "30"}, { title: "50", value: "50"}, { title: "100", value: "100"},
]},
],
},
{
title: "真人剧",
description: "红果短剧 · 真人剧，榜单二级筛选（同 App tab 结构），数据读 GitHub 快照，详情自制信息卡+分集，播放走自有解密 Worker（设置里填地址）",
functionName: "hongguoHuman",
cacheDuration: 600, requiresWebView: false, sectionMode: false,
params: [
{ name: "board", title: "榜单", type: "enumeration", value: "hot", enumOptions: [
{ title: "推荐榜", value: "recommend"},
{ title: "热播榜", value: "hot"},
{ title: "臻果榜", value: "prestige"},
{ title: "新剧榜", value: "new"},
{ title: "预约榜", value: "subscribe"},
{ title: "热搜榜", value: "search"},
{ title: "必看榜", value: "must"},
{ title: "收藏榜", value: "collect"},
]},
{ name: "keyword", title: "搜索关键词（在快照榜单内搜）", type: "input", value: "", placeholders: [
{ title: "不限", value: ""},
]},
{ name: "limit", title: "数量", type: "enumeration", value: "30", enumOptions: [
{ title: "20", value: "20"}, { title: "30", value: "30"}, { title: "50", value: "50"}, { title: "100", value: "100"},
]},
],
},
{
title: "AI剧",
description: "红果短剧 · AI剧，榜单二级筛选（同 App tab 结构），数据读 GitHub 快照，详情自制信息卡+分集，播放走自有解密 Worker（设置里填地址）",
functionName: "hongguoAi",
cacheDuration: 600, requiresWebView: false, sectionMode: false,
params: [
{ name: "board", title: "榜单", type: "enumeration", value: "hot", enumOptions: [
{ title: "推荐榜", value: "recommend"},
{ title: "热播榜", value: "hot"},
{ title: "臻果榜", value: "prestige"},
{ title: "新剧榜", value: "new"},
{ title: "预约榜", value: "subscribe"},
{ title: "热搜榜", value: "search"},
{ title: "必看榜", value: "must"},
{ title: "收藏榜", value: "collect"},
]},
{ name: "keyword", title: "搜索关键词（在快照榜单内搜）", type: "input", value: "", placeholders: [
{ title: "不限", value: ""},
]},
{ name: "limit", title: "数量", type: "enumeration", value: "30", enumOptions: [
{ title: "20", value: "20"}, { title: "30", value: "30"}, { title: "50", value: "50"}, { title: "100", value: "100"},
]},
],
},
{
title: "角色",
description: "红果短剧 · 角色，榜单二级筛选（同 App tab 结构），数据读 GitHub 快照，详情自制信息卡+分集，播放走自有解密 Worker（设置里填地址）",
functionName: "hongguoRole",
cacheDuration: 600, requiresWebView: false, sectionMode: false,
params: [
{ name: "board", title: "榜单", type: "enumeration", value: "actor", enumOptions: [
{ title: "剧星榜", value: "actor"},
{ title: "星光榜", value: "fans"},
]},
{ name: "keyword", title: "搜索关键词（在快照榜单内搜）", type: "input", value: "", placeholders: [
{ title: "不限", value: ""},
]},
{ name: "limit", title: "数量", type: "enumeration", value: "30", enumOptions: [
{ title: "20", value: "20"}, { title: "30", value: "30"}, { title: "50", value: "50"}, { title: "100", value: "100"},
]},
],
},
{ id: "loadResource", title: "红果资源", type: "stream", functionName: "loadResource", cacheDuration: 0, params: [] },
],
};

// ---------- 通用 ----------

var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";

async function httpGet(url, options) {
var res = await Widget.http.get(url, options || {});
return res && res.data !== undefined ? res.data : res;
}

function yearOf(s) {
var m = String(s || "").match(/(\d{4})/);
return m ? m[1] : "";
}

function limitOf(params, def) {
var n = parseInt(params && params.limit, 10);
return n > 0 ? Math.min(n, 250) : def || 20;
}

function storageGet(key) {
try {
if (Widget.storage && Widget.storage.get) return Widget.storage.get(key);
} catch (e) {}
return null;
}
function storageSet(key, value) {
try {
if (Widget.storage && Widget.storage.set) Widget.storage.set(key, value);
} catch (e) {}
}


// ---------- 红果短剧（新分类，下分全部/系列剧/漫剧/真人剧/AI剧/角色 6 子模块） ----------
// 数据：GitHub 快照 JSON（snapshotUrl 设置项，默认 rex-charts 仓 hongguo-data.json，
// 由 scripts/sync-hongguo.mjs 生成；快照未就绪时列表返回一张说明卡，不报错、不编造数据）。
// 红果直连需要签名/解密，模块内不直连官方接口——直连与解密统一走自有 Worker
// （workerBase 设置项，默认占位地址，部署后在模块设置里改成真实地址）。
// 真实快照结构（2026-12-23 上线版，v7 起按此解析）：
// { meta:{generated_at,combos_ok,...},
//   boards:[{content,content_name,board,board_name,items:[[series_id,scoreText]|[series_id,scoreText,1=平台推荐]]}],
//   actor_boards:[{content,content_name,board,board_name,
//     items:[{user_id,actor_id,name,avatar,score,intro,details,change}]}],
//   series:{ "<series_id>":{t:标题,c:封面,e:集数,d:简介,a:演员(空格分隔),tags,heat:热度数值,right:角标文案} },
//   new_releases:{date,dates,items:[{id,t,c,e,heat,online,publish_at,categories,d}]} }
// boards 只存 [id,score] 引用，剧目信息在 series 字典里，展开时合并；
// 旧版 boards 字典 + 全字段条目写法仍容错兼容（见 hgBoardList 末段）。

var HG_DEFAULT_SNAPSHOT = "https://raw.githubusercontent.com/TaoHua-cc/rex-charts/main/hongguo-data.json";
var HG_DEFAULT_WORKER = "https://hongguo.example.workers.dev";

// 35 组合（全部9/系列剧2/漫剧6/真人剧8/AI剧8/演员2，与快照 boards+actor_boards 一一对应）
// + 新剧日历 1 入口（new_releases）。每项：[combo, 标题, content, board, content_name, board_name]
var HG_COMBOS = [
["all/recommend", "全部 · 推荐榜", "all", "ranklist_hot_sc", "全部", "推荐榜"],
["all/hot", "全部 · 热播榜", "all", "ranklist_hot_play_sc", "全部", "热播榜"],
["all/prestige", "全部 · 臻果榜", "all", "ranklist_prestige", "全部", "臻果榜"],
["all/subscribe", "全部 · 预约榜", "all", "ranklist_subscribe", "全部", "预约榜"],
["all/new", "全部 · 新剧榜", "all", "ranklist_new_rank_sc", "全部", "新剧榜"],
["all/search", "全部 · 热搜榜", "all", "ranklist_hot_search_sc", "全部", "热搜榜"],
["all/chase", "全部 · 追更榜", "all", "ranklist_chase_update", "全部", "追更榜"],
["all/must", "全部 · 必看榜", "all", "ranklist_must_watch", "全部", "必看榜"],
["all/collect", "全部 · 收藏榜", "all", "ranklist_followed", "全部", "收藏榜"],
["calendar/today", "新剧日历 · 今日上新", "", "", "新剧日历", "今日上新"],
["series/recommend", "系列剧 · 推荐榜", "series_album", "series_album_hot_sc", "系列剧", "推荐榜"],
["series/new", "系列剧 · 新季榜", "series_album", "series_album_new_rank", "系列剧", "新季榜"],
["comic/recommend", "漫剧 · 推荐榜", "comic_series_rank", "comic_series_hot_rank", "漫剧", "推荐榜"],
["comic/hot", "漫剧 · 热播榜", "comic_series_rank", "comic_series_hot_play", "漫剧", "热播榜"],
["comic/prestige", "漫剧 · 臻果榜", "comic_series_rank", "comic_series_prestige", "漫剧", "臻果榜"],
["comic/new", "漫剧 · 新剧榜", "comic_series_rank", "comic_series_new_rank", "漫剧", "新剧榜"],
["comic/subscribe", "漫剧 · 预约榜", "comic_series_rank", "comic_series_subscribe", "漫剧", "预约榜"],
["comic/search", "漫剧 · 热搜榜", "comic_series_rank", "comic_series_hot_search", "漫剧", "热搜榜"],
["human/recommend", "真人剧 · 推荐榜", "human", "human_hot_sc", "真人剧", "推荐榜"],
["human/hot", "真人剧 · 热播榜", "human", "human_hot_play", "真人剧", "热播榜"],
["human/prestige", "真人剧 · 臻果榜", "human", "human_prestige", "真人剧", "臻果榜"],
["human/new", "真人剧 · 新剧榜", "human", "human_new_rank", "真人剧", "新剧榜"],
["human/subscribe", "真人剧 · 预约榜", "human", "human_subscribe", "真人剧", "预约榜"],
["human/search", "真人剧 · 热搜榜", "human", "human_hot_search", "真人剧", "热搜榜"],
["human/must", "真人剧 · 必看榜", "human", "human_must_watch", "真人剧", "必看榜"],
["human/collect", "真人剧 · 收藏榜", "human", "human_followed", "真人剧", "收藏榜"],
["ai/recommend", "AI剧 · 推荐榜", "ai_playlet", "ai_playlet_hot_sc", "AI剧", "推荐榜"],
["ai/hot", "AI剧 · 热播榜", "ai_playlet", "ai_playlet_hot_play", "AI剧", "热播榜"],
["ai/prestige", "AI剧 · 臻果榜", "ai_playlet", "ai_playlet_prestige", "AI剧", "臻果榜"],
["ai/new", "AI剧 · 新剧榜", "ai_playlet", "ai_playlet_new_rank", "AI剧", "新剧榜"],
["ai/subscribe", "AI剧 · 预约榜", "ai_playlet", "ai_playlet_subscribe", "AI剧", "预约榜"],
["ai/search", "AI剧 · 热搜榜", "ai_playlet", "ai_playlet_hot_search", "AI剧", "热搜榜"],
["ai/must", "AI剧 · 必看榜", "ai_playlet", "ai_playlet_must_watch", "AI剧", "必看榜"],
["ai/collect", "AI剧 · 收藏榜", "ai_playlet", "ai_playlet_followed", "AI剧", "收藏榜"],
["role/actor", "演员 · 剧星榜", "ranklist_celebrity", "ranklist_series_actor", "演员", "剧星榜"],
["role/fans", "演员 · 星光榜", "ranklist_celebrity", "ranklist_actor_fans", "演员", "星光榜"],
];
var HG_COMBO_TITLE = {}, HG_COMBO_MAP = {};
HG_COMBOS.forEach(function (c) { HG_COMBO_TITLE[c[0]] = c[1]; HG_COMBO_MAP[c[0]] = c; });

// v6 及更早的 combo 值（首页 v18 行/已保存参数）映射到真实榜单，不让旧参数失效。
// 真实快照没有的榜（飙升/漫剧必看等）映射到该分类最接近的真实榜，枚举里已不再出现旧名。
var HG_LEGACY_COMBO = {
"all/followed": "all/chase", "all/rising": "all/recommend",
"series/hot": "series/recommend",
"comic/must": "comic/recommend", "comic/followed": "comic/subscribe",
"human/followed": "human/collect", "ai/followed": "ai/collect",
"role/hot": "role/actor", "role/must": "role/fans",
};
function hgCanonCombo(combo) {
combo = hgStr(combo).trim();
if (HG_COMBO_TITLE[combo]) return combo;
if (HG_LEGACY_COMBO[combo]) return HG_LEGACY_COMBO[combo];
return "all/hot";
}

// 旧字典格式快照的键名别名（容错，真实快照走上面的 content/board 精确匹配）
var HG_CAT_ALIAS = {
all: ["all", "total", "全部"], series: ["series", "series_album", "系列", "系列剧"],
comic: ["comic", "comic_series", "comic_series_rank", "manju", "漫剧"],
human: ["human", "real", "真人", "真人剧"], ai: ["ai", "ai_playlet", "AI", "AI剧"],
role: ["role", "character", "actor", "ranklist_celebrity", "角色", "演员"],
calendar: ["calendar", "new_releases", "新剧日历"],
};
var HG_BOARD_ALIAS = {
recommend: ["recommend", "hot_sc", "hot_rank", "推荐", "推荐榜"],
hot: ["hot", "hot_play", "hot_play_sc", "热播", "热播榜"], must: ["must", "must_watch", "必看", "必看榜"],
prestige: ["prestige", "臻果", "臻果榜", "口碑"], new: ["new", "new_rank", "new_rank_sc", "新剧", "新季", "新作"],
search: ["search", "hot_search", "hot_search_sc", "热搜", "热搜榜"],
chase: ["chase", "chase_update", "追更", "追更榜"],
collect: ["collect", "followed", "收藏", "收藏榜"], subscribe: ["subscribe", "sub", "预约", "预约榜"],
actor: ["actor", "series_actor", "剧星", "剧星榜"], fans: ["fans", "actor_fans", "星光", "星光榜"],
today: ["today", "new_releases", "今日上新", "新剧日历"],
};

function hgCfg(params) {
params = params || {};
var saved = {};
try { saved = JSON.parse(storageGet("hongguoCfg") || "{}") || {}; } catch (e) {}
var cfg = {
snapshotUrl: String(params.snapshotUrl || saved.snapshotUrl || HG_DEFAULT_SNAPSHOT).trim(),
workerBase: String(params.workerBase || saved.workerBase || HG_DEFAULT_WORKER).trim().replace(/\/+$/, ""),
};
if (params.snapshotUrl || params.workerBase) {
try { storageSet("hongguoCfg", JSON.stringify(cfg)); } catch (e) {}
}
return cfg;
}
function hgWorkerIsPlaceholder(cfg) {
return !cfg.workerBase || /example\.|占位|your-|xxx/i.test(cfg.workerBase);
}
function hgPlayUrl(cfg, seriesId, ep, vid) {
var q = "seriesId=" + encodeURIComponent(seriesId) + "&ep=" + encodeURIComponent(ep || 1);
if (vid) q += "&vid=" + encodeURIComponent(vid);
return cfg.workerBase + "/play?" + q;
}

var __hgCache = null, __hgCacheAt = 0, __hgCacheUrl = "";
async function hgLoadSnapshot(cfg) {
if (__hgCache && __hgCacheUrl === cfg.snapshotUrl && Date.now() - __hgCacheAt < 600000) return __hgCache;
try {
var meta = JSON.parse(storageGet("hongguoSnapshotMeta") || "null");
if (meta && meta.url === cfg.snapshotUrl && Date.now() - meta.at < 600000) {
var cached = JSON.parse(storageGet("hongguoSnapshot") || "null");
if (cached && typeof cached === "object") { __hgCache = cached; __hgCacheAt = meta.at; __hgCacheUrl = cfg.snapshotUrl; return cached; }
}
} catch (e0) {}
try {
var data = await httpGet(cfg.snapshotUrl + (cfg.snapshotUrl.indexOf("?") >= 0 ? "&" : "?") + "t=" + Math.floor(Date.now() / 600000), { headers: { "User-Agent": UA } });
if (typeof data === "string") data = JSON.parse(data);
if (!data || typeof data !== "object") throw new Error("快照不是 JSON 对象");
__hgCache = data; __hgCacheAt = Date.now(); __hgCacheUrl = cfg.snapshotUrl;
try { storageSet("hongguoSnapshot", JSON.stringify(data).slice(0, 1500000)); storageSet("hongguoSnapshotMeta", JSON.stringify({ url: cfg.snapshotUrl, at: Date.now() })); } catch (e) {}
return data;
} catch (e) {
// 拉不到新快照时回退上次缓存（storage），再没有就返回 null 由上层出说明卡
try {
var old = JSON.parse(storageGet("hongguoSnapshot") || "null");
if (old && typeof old === "object") { __hgCache = old; __hgCacheAt = Date.now(); __hgCacheUrl = cfg.snapshotUrl; return old; }
} catch (e2) {}
return null;
}
}
function hgBoardsOf(snap) {
if (!snap) return {};
if (snap.boards && typeof snap.boards === "object") return snap.boards;
if (snap.lists && typeof snap.lists === "object") return snap.lists;
if (snap.charts && typeof snap.charts === "object") return snap.charts;
return snap;
}
function hgMerge(base, extra) {
var out = {}, k;
for (k in (base || {})) out[k] = base[k];
for (k in (extra || {})) if (extra[k] !== undefined) out[k] = extra[k];
return out;
}
function hgSeriesPool(snap) {
return (snap && (snap.series || snap.items || snap.details)) || {};
}
// 引用展开：[series_id, scoreText, promoted?] -> series 字典条目 + id/scoreText/promoted；
// 只有 id 的条目同理补全；全字段条目原样返回。
function hgExpand(snap, raw) {
if (Array.isArray(raw)) {
var id = hgStr(raw[0]);
var pool = hgSeriesPool(snap);
var base = (pool && !Array.isArray(pool) && pool[id]) || {};
return hgMerge(base, { id: id, scoreText: hgStr(raw[1]), promoted: raw[2] ? true : false, _kind: "series" });
}
raw = raw || {};
var rid = hgStr(raw.id || raw.seriesId || raw.series_id || raw.bookId || raw.book_id);
if (rid && !raw.t && !raw.title && !raw.name) {
var pool2 = hgSeriesPool(snap);
var base2 = (pool2 && !Array.isArray(pool2) && pool2[rid]) || {};
return hgMerge(base2, hgMerge(raw, { id: rid, _kind: "series" }));
}
return raw;
}
function hgBoardList(snap, combo) {
combo = hgCanonCombo(combo);
if (!snap) return null;
if (combo === "calendar/today") {
var nr = snap.new_releases;
var items = Array.isArray(nr) ? nr : (nr && Array.isArray(nr.items) ? nr.items : null);
if (!items) return null;
return items.map(function (m) {
return hgMerge(m, { _kind: "series", scoreText: hgStr(m.scoreText || m.heat), date: hgStr(m.publish_at || m.date) });
});
}
var meta = HG_COMBO_MAP[combo] || [];
var isRole = combo.indexOf("role/") === 0;
var src = isRole ? snap.actor_boards : snap.boards;
if (Array.isArray(src)) {
for (var i = 0; i < src.length; i++) {
var b = src[i] || {};
if ((b.content === meta[2] && b.board === meta[3]) ||
(b.content === meta[2] && b.board_name === meta[5]) ||
(b.content_name === meta[4] && b.board_name === meta[5])) {
return (b.items || []).map(function (m) {
var x = hgExpand(snap, m);
if (isRole && !Array.isArray(m)) x = hgMerge(x, { _kind: "actor", boardTitle: b.board_name || meta[5] });
return x;
});
}
}
// 数组格式但该组合本次快照缺失（如追更榜时有时无）：返回 null 出说明卡，不拿别的榜冒充
return null;
}
if (Array.isArray(snap.boards) || Array.isArray(snap.actor_boards)) return null;
// 旧字典格式容错：boards: { "all/hot": [...] } 等写法，条目同样走引用展开
var boards = hgBoardsOf(snap);
var parts = combo.split("/");
var cats = HG_CAT_ALIAS[parts[0]] || [parts[0]];
var bds = HG_BOARD_ALIAS[parts[1]] || [parts[1]];
var seps = ["/", "_", "-", ":"];
for (var ci = 0; ci < cats.length; ci++) {
for (var bj = 0; bj < bds.length; bj++) {
for (var sk = 0; sk < seps.length; sk++) {
var v = boards[cats[ci] + seps[sk] + bds[bj]];
var list = Array.isArray(v) ? v : (v && Array.isArray(v.items) ? v.items : (v && Array.isArray(v.list) ? v.list : null));
if (list) return list.map(function (m) { return hgExpand(snap, m); });
}
}
}
return null;
}
function hgStr(v) { return v === undefined || v === null ? "" : String(v); }
function hgNum(v) { var n = parseFloat(v); return isNaN(n) ? 0 : n; }
function hgTagsOf(m) {
var t = m.tags || m.genres || m.categories || m.tagNames || [];
if (typeof t === "string") t = t.split(/[,，/、|]/);
return (Array.isArray(t) ? t : []).map(hgStr).filter(Boolean).slice(0, 4);
}
function hgActorsOf(m) {
// series.a 是空格分隔字符串（"黄云云 王凯沐"），旧格式 actors 可为数组/逗号分隔
var a = m.actors || m.cast || m.stars || m.a || [];
if (typeof a === "string") a = a.split(/[,，/、|\s]+/);
return (Array.isArray(a) ? a : []).map(function (x) { return typeof x === "string" ? x : hgStr(x && (x.name || x.title)); }).filter(Boolean).slice(0, 8);
}
function hgHeatText(v) {
if (v === undefined || v === null || v === "") return "";
if (typeof v === "string" && /万|热度|推荐|收藏|期待|热搜|人在追|平台/.test(v)) return v;
var n = parseFloat(v);
if (isNaN(n) || !n) return hgStr(v);
if (n >= 10000) return String(Math.round(n / 1000) / 10).replace(/\.0$/, "") + "万热度";
return Math.round(n) + "热度";
}
function hgNormalize(m) {
m = m || {};
if (m._kind === "actor" || (m.actor_id && m.name && !m.t && !m.title)) {
return {
kind: "actor", id: hgStr(m.actor_id || m.user_id || m.id), title: hgStr(m.name),
cover: hgStr(m.avatar || m.cover || m.c), backdrop: "",
total: 0, updated: 0, finished: false, status: hgStr(m.boardTitle || ""),
rating: 0, scoreText: hgStr(m.score || m.scoreText), heatText: "", heat: "",
tags: (Array.isArray(m.details) ? m.details : []).map(hgStr).filter(Boolean),
actors: [hgStr(m.name)].filter(Boolean), intro: hgStr(m.intro), date: "",
rightText: "", promoted: false, episodesList: null, raw: m,
};
}
var id = hgStr(m.id || m.seriesId || m.bookId || m.series_id || m.book_id);
var total = Math.round(hgNum(m.episodes || m.episodeCount || m.totalEpisodes || m.total || m.episode_count || m.e));
var updated = Math.round(hgNum(m.updatedEpisodes || m.updated || m.latestEpisode || m.updateCount));
var status = hgStr(m.status || m.creationStatus || "");
var right = hgStr(m.right || m.rightText || "");
var finished = /完结|finished|completed|ended/i.test(status);
// right 角标文案决定集数语义：全N集=完结总集数，更新至N集=已播集数（此时 e 也是已播数），全0集=未开播
var rm = right.match(/更新至(\d+)集/);
var fm = right.match(/^全(\d+)集/);
if (rm) { updated = parseInt(rm[1], 10) || updated; if (total <= updated) total = 0; finished = false; }
else if (fm) { var ft = parseInt(fm[1], 10); total = ft > 0 ? ft : 0; if (ft > 0) finished = true; }
else if (total > 0 && updated >= total && updated > 0) finished = true;
var scoreText = hgStr(m.scoreText || (typeof m.score === "string" ? m.score : ""));
var rating = 0;
var sm = scoreText.match(/^(\d+(?:\.\d+)?)分$/);
if (sm) rating = parseFloat(sm[1]) || 0;
else if (hgNum(m.score || m.rating) > 0 && hgNum(m.score || m.rating) <= 10) rating = hgNum(m.score || m.rating);
var heatText = hgHeatText(m.heat !== undefined ? m.heat : (m.playCount || m.hotValue || m.popularity || ""));
return {
kind: "series", id: id,
title: hgStr(m.t || m.title || m.name || m.bookName || m.seriesName),
cover: hgStr(m.c || m.cover || m.poster || m.posterPath || m.coverUrl || m.image || m.thumb),
backdrop: hgStr(m.backdrop || m.backdropPath || m.banner || ""),
total: total, updated: updated, finished: finished, status: status,
rating: rating, scoreText: scoreText, heatText: heatText, heat: heatText,
tags: hgTagsOf(m), actors: hgActorsOf(m),
intro: hgStr(m.d || m.intro || m.description || m.desc || m.synopsis || m.overview),
date: hgStr(m.date || m.publish_at || m.releaseDate || m.onlineTime || m.publishTime || ""),
rightText: right, promoted: !!m.promoted,
episodesList: Array.isArray(m.episodesList) ? m.episodesList : (Array.isArray(m.episodeList) ? m.episodeList : null),
raw: m,
};
}
function hgEpisodeText(n) {
if (/^(全[1-9]\d*集|更新至\d+集)$/.test(n.rightText || "")) return n.rightText;
if (n.finished && n.total) return "全" + n.total + "集";
if (n.updated && n.total && n.updated < n.total) return "更新至" + n.updated + "集 总" + n.total + "集";
if (n.updated) return "更新至" + n.updated + "集";
if (n.total) return "共" + n.total + "集";
return "";
}
function hgItem(m, rank) {
var n = hgNormalize(m);
if (n.kind === "actor") {
var aitem = {
id: "hongguo-actor:" + (n.id || n.title), type: "url", mediaType: "movie",
title: n.title, posterPath: n.cover, coverUrl: n.cover, backdropPath: n.cover,
rating: 0, rank: rank || 0, releaseDate: "",
genreTitle: [n.scoreText, n.tags[0] || ""].filter(Boolean).join(" "),
subtitle: [n.status, n.scoreText, n.tags.join("/")].filter(Boolean).join(" · "),
description: n.intro, episodeText: "", scoreText: n.scoreText,
link: "hongguo-actor:" + (n.id || n.title),
};
try { storageSet("hongguoActor:" + (n.id || n.title), JSON.stringify(m).slice(0, 20000)); } catch (e) {}
return aitem;
}
var epText = hgEpisodeText(n);
var genre = n.tags.join("/");
var item = {
id: "hongguo:" + n.id,
type: "url",
mediaType: "tv",
title: n.title,
posterPath: n.cover,
coverUrl: n.cover,
backdropPath: n.backdrop || n.cover,
rating: n.rating ? Math.round(n.rating * 10) / 10 : 0,
rank: rank || 0,
releaseDate: n.date,
genreTitle: [genre, epText].filter(Boolean).join(" "),
subtitle: [yearOf(n.date), genre || "红果短剧", n.scoreText || n.heatText].filter(Boolean).join(" · "),
description: n.intro,
episodeText: epText,
scoreText: n.scoreText,
totalEpisodes: (n.total || n.updated) || undefined,
link: "hongguo:" + n.id,
};
try { storageSet("hongguoItem:" + n.id, JSON.stringify(m).slice(0, 20000)); } catch (e) {}
return item;
}
function hgSetupCard(cfg, combo, reason) {
return {
id: "hongguo:setup", type: "url", mediaType: "tv",
title: "红果快照未就绪（点开看说明）",
posterPath: "", backdropPath: "", rating: 0,
genreTitle: "红果短剧", subtitle: "红果短剧 · GitHub 快照",
description: reason, link: "hongguo:setup",
};
}
function hgSetupText(cfg, combo, snap) {
var lines = ["红果短剧数据走 GitHub 快照 + 自有解密 Worker，模块内不直连红果官方接口（直连需签名/解密，统一由 Worker 处理）。"];
if (!snap) {
lines.push("当前快照拉取失败：" + cfg.snapshotUrl);
lines.push("请确认同步脚本已生成快照并推送到该地址，或在模块设置「红果快照地址」改成真实 raw 地址。");
} else {
var names = [];
(snap.boards || []).forEach(function (b) { if (b && b.board_name) names.push((b.content_name || b.content) + "·" + b.board_name); });
(snap.actor_boards || []).forEach(function (b) { if (b && b.board_name) names.push((b.content_name || b.content) + "·" + b.board_name); });
if (snap.new_releases && snap.new_releases.items) names.push("新剧日历·今日上新");
lines.push("快照已拉到，但组合「" + (HG_COMBO_TITLE[combo] || combo) + "」(" + combo + ") 在本次快照里没有对应榜单（个别榜如追更榜服务端时有时无，等下一次同步即可）。");
if (snap.meta && snap.meta.generated_at) lines.push("快照生成时间：" + snap.meta.generated_at);
lines.push("快照现有榜单：" + (names.length ? names.join("、") : "（无）"));
}
if (hgWorkerIsPlaceholder(cfg)) lines.push("播放 Worker 还是占位地址（" + cfg.workerBase + "），部署解密 Worker 后在模块设置「红果播放 Worker」填真实地址，分集点击才会真正播放。");
return lines.join("\n");
}

async function hongguoChart(params) {
params = params || {};
var cfg = hgCfg(params);
var combo = hgCanonCombo(params.combo || ((params.category || "all") + "/" + (params.board || "hot")));
var limit = limitOf(params, 30);
var keyword = hgStr(params.keyword || params.query || "").trim().toLowerCase();
var snap = await hgLoadSnapshot(cfg);
if (!snap) return [hgSetupCard(cfg, combo, hgSetupText(cfg, combo, null))];
var list;
if (keyword) {
// 搜索：在全部 35 组合+新剧日历里找（按剧/演员去重），标题/标签/演员命中
var seen = {}, found = [];
for (var i = 0; i < HG_COMBOS.length; i++) {
var bl = hgBoardList(snap, HG_COMBOS[i][0]) || [];
for (var j = 0; j < bl.length; j++) {
var n = hgNormalize(bl[j]);
var key = n.kind + ":" + n.id;
if (!n.id || seen[key]) continue;
var hay = (n.title + " " + n.tags.join(" ") + " " + n.actors.join(" ")).toLowerCase();
if (hay.indexOf(keyword) >= 0) { seen[key] = true; found.push(bl[j]); }
}
}
// 精确标题命中（如演员名）排最前，其余保持榜单顺序
found.sort(function (x, y) {
var xt = hgNormalize(x).title.toLowerCase() === keyword ? 0 : 1;
var yt = hgNormalize(y).title.toLowerCase() === keyword ? 0 : 1;
return xt - yt;
});
list = found;
if (!list.length) return [hgSetupCard(cfg, combo, "快照里没有搜到「" + params.keyword + "」。搜索范围是当前快照的 35 个榜单+新剧日历，换个关键词或等快照更新后再试。")];
} else {
list = hgBoardList(snap, combo);
if (!list || !list.length) return [hgSetupCard(cfg, combo, hgSetupText(cfg, combo, snap))];
}
return list.slice(0, limit).map(function (m, idx) { return hgItem(m, idx + 1); }).filter(function (it) { return it.title; });
}


// 红果分类子模块入口：分类固定，榜单作二级筛选（board 参数）；新剧日历归「全部」。
async function hgCategoryChart(category, params) {
params = params || {};
var board = hgStr(params.board || "").trim();
var combo = (category === "all" && board === "calendar") ? "calendar/today" : category + "/" + (board || "hot");
var p = Object.assign({}, params, { combo: combo });
return hongguoChart(p);
}
async function hongguoAll(params) { return hgCategoryChart("all", params); }
async function hongguoSeries(params) { return hgCategoryChart("series", params); }
async function hongguoComic(params) { return hgCategoryChart("comic", params); }
async function hongguoHuman(params) { return hgCategoryChart("human", params); }
async function hongguoAi(params) { return hgCategoryChart("ai", params); }
async function hongguoRole(params) { return hgCategoryChart("role", params); }

function hgFindInSnapshot(snap, id) {
if (!snap || !id) return null;
var pool = hgSeriesPool(snap);
if (pool && typeof pool === "object" && !Array.isArray(pool) && pool[id]) {
return hgMerge(pool[id], { id: id, _kind: "series" });
}
if (Array.isArray(pool)) {
for (var i = 0; i < pool.length; i++) if (hgNormalize(pool[i]).id === id) return hgExpand(snap, pool[i]);
}
var nr = snap.new_releases;
var nitems = Array.isArray(nr) ? nr : (nr && Array.isArray(nr.items) ? nr.items : []);
for (var k = 0; k < nitems.length; k++) {
if (hgStr(nitems[k].id) === id) return hgMerge(nitems[k], { _kind: "series", scoreText: hgStr(nitems[k].heat), date: hgStr(nitems[k].publish_at || nitems[k].date) });
}
for (var c = 0; c < HG_COMBOS.length; c++) {
if (HG_COMBOS[c][0].indexOf("role/") === 0) continue;
var bl = hgBoardList(snap, HG_COMBOS[c][0]) || [];
for (var j = 0; j < bl.length; j++) if (hgNormalize(bl[j]).id === id) return bl[j];
}
return null;
}
function hgFindActor(snap, key) {
if (!snap || !key) return null;
var boards = snap.actor_boards || [];
for (var i = 0; i < boards.length; i++) {
var items = boards[i].items || [];
for (var j = 0; j < items.length; j++) {
var a = items[j] || {};
if (hgStr(a.actor_id) === key || hgStr(a.user_id) === key || hgStr(a.name) === key) {
return hgMerge(a, { _kind: "actor", boardTitle: boards[i].board_name || "" });
}
}
}
return null;
}
function hgActorFilms(snap, name, intro) {
// 作品来源：series 字典里 a 含该演员，或演员榜 intro 里《剧名》与 series 标题对上；按热度降序
var titles = {}, m, re = /《([^》]+)》/g;
while ((m = re.exec(hgStr(intro)))) titles[m[1]] = true;
var pool = hgSeriesPool(snap), rows = [];
if (pool && typeof pool === "object" && !Array.isArray(pool)) {
for (var id in pool) {
var entry = pool[id] || {};
var actors = hgActorsOf(entry);
if (actors.indexOf(name) >= 0 || titles[hgStr(entry.t || entry.title)]) {
rows.push(hgMerge(entry, { id: id, _kind: "series" }));
}
}
}
rows.sort(function (x, y) { return hgNum(y.heat) - hgNum(x.heat); });
return rows.slice(0, 50).map(function (r, idx) { return hgItem(r, idx + 1); });
}

function hgEpisodesOf(cfg, n) {
var eps = [];
if (n.episodesList && n.episodesList.length) {
eps = n.episodesList.map(function (e, idx) {
e = e || {};
var num = Math.round(hgNum(e.n || e.episode || e.index || e.ep)) || idx + 1;
return { num: num, title: hgStr(e.title || e.name), vid: hgStr(e.vid || e.videoId || e.id) };
});
} else {
var count = n.updated || n.total || 0;
for (var i = 1; i <= Math.min(count, 300); i++) eps.push({ num: i, title: "", vid: "" });
}
return eps.map(function (e) {
return {
id: "hongguo:" + n.id + ":ep" + e.num,
type: "url",
title: "第" + e.num + "集" + (e.title ? " " + e.title : ""),
episode: e.num,
posterPath: n.cover,
link: "hongguo:" + n.id + ":" + e.num,
videoUrl: hgPlayUrl(cfg, n.id, e.num, e.vid),
};
});
}

// 自制详情：只接管 hongguo: / hongguo-actor: 链接；Bangumi 未匹配条目给信息卡；
// 其余（TMDB/豆瓣/IMDb 原生详情）返回 null 不干预，保持原有 4 子模块行为。
async function loadDetail(link) {
link = hgStr(link);
var cfg = hgCfg({});
if (link.indexOf("hongguo-actor:") === 0) {
var akey = link.slice(14);
try { akey = decodeURIComponent(akey); } catch (e) {}
var asnap = await hgLoadSnapshot(cfg);
var actor = hgFindActor(asnap, akey);
var aname = actor ? hgStr(actor.name) : akey;
var films = asnap ? hgActorFilms(asnap, aname, actor && actor.intro) : [];
var ainfo = [];
if (actor && actor.intro) ainfo.push(hgStr(actor.intro));
var ameta = [actor && actor.boardTitle, actor && actor.score,
actor && Array.isArray(actor.details) ? actor.details.join(" · ") : ""].filter(Boolean).join(" · ");
if (ameta) ainfo.push(ameta);
ainfo.push(aname + " 在当前快照中的作品（共 " + films.length + " 部），点作品进详情。");
return {
id: link, type: "url", link: link, mediaType: "tv", title: aname,
posterPath: actor ? hgStr(actor.avatar) : "", backdropPath: actor ? hgStr(actor.avatar) : "",
subtitle: [actor && actor.boardTitle, actor && actor.score, films.length + " 部红果短剧"].filter(Boolean).join(" · "),
description: ainfo.join("\n\n"), childItems: films, relatedItems: films,
};
}
if (link.indexOf("bangumi:") === 0) {
return { id: link, type: "url", link: link, mediaType: "tv", title: "Bangumi 条目", subtitle: "未匹配到 TMDB", description: "该条目在 TMDB 没有匹配到对应作品，暂无详情页信息。可回列表换一条，或在 Bangumi 官网查看。" };
}
if (link.indexOf("hongguo:") !== 0) return null;
var rest = link.slice(8);
if (rest === "setup" || !rest) {
var ssnap = await hgLoadSnapshot(cfg);
return { id: "hongguo:setup", type: "url", link: link, mediaType: "tv", title: "红果短剧 · 接入说明", subtitle: "红果短剧 · GitHub 快照", description: hgSetupText(cfg, "all/hot", ssnap) };
}
var seriesId = rest.split(":")[0];
var snap = await hgLoadSnapshot(cfg);
var raw = hgFindInSnapshot(snap, seriesId);
if (!raw) {
try { raw = JSON.parse(storageGet("hongguoItem:" + seriesId) || "null"); } catch (e) {}
}
if (!raw) {
return { id: link, type: "url", link: link, mediaType: "tv", title: "红果短剧", subtitle: "快照里找不到这部剧", description: "当前快照没有 id=" + seriesId + " 的条目，可能快照已更新换榜。回列表刷新后再点。\n快照地址：" + cfg.snapshotUrl };
}
var n = hgNormalize(raw);
var eps = hgEpisodesOf(cfg, n);
var info = [];
if (n.intro) info.push(n.intro);
var metaParts = [hgEpisodeText(n), n.scoreText,
(n.heatText && n.heatText !== n.scoreText && n.scoreText.indexOf("热度") < 0) ? n.heatText : "",
n.promoted ? "平台推荐" : "", n.tags.join(" / "),
n.actors.length ? "主演：" + n.actors.join("、") : ""].filter(Boolean);
if (metaParts.length) info.push(metaParts.join(" · "));
if (!eps.length) info.push("暂无分集：该剧可能尚未开播或集数未公布（预约榜常见），开播后快照更新会自动出现分集。");
if (hgWorkerIsPlaceholder(cfg)) info.push("⚠️ 播放 Worker 还是占位地址，点分集暂时播不了；部署后在模块设置「红果播放 Worker」填真实地址即可。");
var related = [];
var hot = snap ? (hgBoardList(snap, "all/hot") || []) : [];
for (var r = 0; r < hot.length && related.length < 20; r++) {
if (hgNormalize(hot[r]).id !== seriesId) related.push(hgItem(hot[r], related.length + 1));
}
return {
id: "hongguo:" + n.id, type: "url", link: "hongguo:" + n.id, mediaType: "tv",
title: n.title, posterPath: n.cover, backdropPath: n.backdrop || n.cover,
rating: n.rating ? Math.round(n.rating * 10) / 10 : 0,
releaseDate: n.date,
genreTitle: [n.tags.join("/"), hgEpisodeText(n)].filter(Boolean).join(" "),
subtitle: [yearOf(n.date), n.tags.join("/") || "红果短剧", hgEpisodeText(n), n.scoreText || n.heatText].filter(Boolean).join(" · "),
description: info.join("\n\n"),
peoples: n.actors.map(function (a) { return { id: "hongguo-actor:" + a, type: "url", mediaType: "movie", title: a, name: a, role: "演员", link: "hongguo-actor:" + a }; }),
relatedItems: related,
episodeItems: eps,
};
}

// 播放资源：只处理红果分集，返回 Worker 播放地址；非红果返回空，不干预其他子模块。
async function loadResource(params) {
params = params || {};
var cfg = hgCfg(params);
var link = hgStr(params.link || params.id || params.url || "");
var m = link.match(/hongguo:([^:]+)(?::(?:ep)?(\d+))?/);
if (!m) return [];
var seriesId = m[1];
if (seriesId === "setup") return [];
var ep = parseInt(m[2] || params.episode || "1", 10) || 1;
var vid = hgStr(params.vid || params.videoId || "");
return [{
id: "hongguo-play",
name: "红果播放 · 第" + ep + "集" + (hgWorkerIsPlaceholder(cfg) ? "（Worker 占位，未配置）" : ""),
url: hgPlayUrl(cfg, seriesId, ep, vid),
description: "来源：自有解密 Worker\n地址：" + cfg.workerBase + "/play?seriesId=" + seriesId + "&ep=" + ep + (hgWorkerIsPlaceholder(cfg) ? "\n⚠️ Worker 还是占位地址，部署后在模块设置「红果播放 Worker」填真实地址。" : ""),
}];
}
