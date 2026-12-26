// 夭夭的红果（Rex 模块，独立于夭夭的榜单）
// 红果短剧官方榜单：全部/系列剧/漫剧/真人剧/AI剧/角色 6 分类子模块，榜单二级筛选，
// 35 组合+新剧日历读 GitHub 分页数据（每页20条，下拉懒加载），详情自制信息卡+分集，播放走自有解密 Worker。

var WidgetMetadata = {
id: "cccccc.rex.hongguo",
title: "夭夭的红果",
description: "红果短剧官方榜单",
author: "cccccc",
site: "https://rexnow.tv",
icon: "https://raw.githubusercontent.com/TaoHua-cc/rex-charts/main/image.png",
version: "2026.12.26.110",
continuousPlay: false,
contentType: "video",
requiredVersion: "0.1.0",
globalActions: [{ id: "hgSendCode", title: "1. 红果发送验证码", functionName: "hgSendCode" }, { id: "hgVerifyLogin", title: "2. 红果验证码登录", functionName: "hgVerifyLogin" }, { id: "hgLoginStatus", title: "3. 红果登录状态", functionName: "hgLoginStatus" }, { id: "hgLogout", title: "4. 红果退出登录", functionName: "hgLogout" }, { id: "hgSaveSearch", title: "5. 搜剧收藏（保存剧名）", functionName: "hgSaveSearch" }, { id: "hgClearSearch", title: "6. 清除搜剧剧名", functionName: "hgClearSearch" }],
detailCacheDuration: 300,
globalParams: [
{ name: "snapshotUrl", title: "【不用填·已有默认值】红果数据目录地址", type: "input", value: "https://raw.githubusercontent.com/TaoHua-cc/rex-charts/main/hongguo/" },
{ name: "workerBase", title: "【不用填·已有默认值】红果播放 Worker", type: "input", value: "https://hongguo-play.gctykxy.workers.dev" },
{ name: "bridgeToken", title: "【不用填·已有默认值】播放 Worker Token", type: "input", value: "hg9Kx4Pm7Qv2Rn8Ls5Tw3Yz6Ab1CdEf0" },
{ name: "hgPhone", title: "【登录时填】红果手机号（填好再点操作1）", type: "input", value: "", placeholders: [{ title: "输入红果账号手机号", value: ""}]},
{ name: "hgSmsCode", title: "【登录时填】红果短信验证码（收到后填，再点操作2）", type: "input", value: "", placeholders: [{ title: "输入6位验证码", value: ""}]},
{ name: "hgSession", title: "【自动·勿填勿改】红果登录态", type: "input", value: "" },
{ name: "hgPending", title: "【自动·勿填勿改】红果登录状态", type: "input", value: "" },
{ name: "hgSearchKeyword", title: "【搜剧时填】剧名（填好点操作5，再打开「搜剧收藏」）", type: "input", value: "", placeholders: [{ title: "输入要收藏的剧名", value: ""}]},
],
modules: [
{
id: "hgsearch",
title: "搜剧收藏",
description: "红果短剧官方榜单",
functionName: "hongguoSearch",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
params: [
{ name: "keyword", title: "剧名（长按编辑填）", type: "input", value: "", placeholders: [{ title: "输入剧名", value: ""}]},
{ name: "page", title: "页码", type: "page", value: "1" },
],
},
{
id: "all",
title: "全部",
description: "红果短剧官方榜单",
functionName: "hongguoAll",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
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
{ name: "keyword", title: "搜索关键词", type: "input", value: "", placeholders: [
{ title: "不限", value: ""},
]},
{ name: "page", title: "页码", type: "page", value: "1" },
],
},
{
id: "series",
title: "系列剧",
description: "红果短剧官方榜单",
functionName: "hongguoSeries",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
params: [
{ name: "board", title: "榜单", type: "enumeration", value: "recommend", enumOptions: [
{ title: "推荐榜", value: "recommend"},
{ title: "新季榜", value: "new"},
]},
{ name: "keyword", title: "搜索关键词", type: "input", value: "", placeholders: [
{ title: "不限", value: ""},
]},
{ name: "page", title: "页码", type: "page", value: "1" },
],
},
{
id: "comic",
title: "漫剧",
description: "红果短剧官方榜单",
functionName: "hongguoComic",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
params: [
{ name: "board", title: "榜单", type: "enumeration", value: "hot", enumOptions: [
{ title: "推荐榜", value: "recommend"},
{ title: "热播榜", value: "hot"},
{ title: "臻果榜", value: "prestige"},
{ title: "新剧榜", value: "new"},
{ title: "预约榜", value: "subscribe"},
{ title: "热搜榜", value: "search"},
]},
{ name: "keyword", title: "搜索关键词", type: "input", value: "", placeholders: [
{ title: "不限", value: ""},
]},
{ name: "page", title: "页码", type: "page", value: "1" },
],
},
{
id: "human",
title: "真人剧",
description: "红果短剧官方榜单",
functionName: "hongguoHuman",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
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
{ name: "keyword", title: "搜索关键词", type: "input", value: "", placeholders: [
{ title: "不限", value: ""},
]},
{ name: "page", title: "页码", type: "page", value: "1" },
],
},
{
id: "ai",
title: "AI剧",
description: "红果短剧官方榜单",
functionName: "hongguoAi",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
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
{ name: "keyword", title: "搜索关键词", type: "input", value: "", placeholders: [
{ title: "不限", value: ""},
]},
{ name: "page", title: "页码", type: "page", value: "1" },
],
},
{
id: "role",
title: "人物",
type: "person",
description: "红果短剧官方榜单",
functionName: "hongguoRole",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
params: [
{ name: "board", title: "榜单", type: "enumeration", value: "actor", enumOptions: [
{ title: "剧星榜", value: "actor"},
{ title: "星光榜", value: "fans"},
{ title: "年度大赏（App榜·接口未开放）", value: "annual"},
{ title: "角色星光榜（App榜·接口未开放）", value: "character"},
]},
{ name: "keyword", title: "搜索关键词", type: "input", value: "", placeholders: [
{ title: "不限", value: ""},
]},
{ name: "page", title: "页码", type: "page", value: "1" },
],
},
{
id: "mine",
title: "我的",
description: "红果短剧官方榜单",
functionName: "hongguoMine",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
params: [
{ name: "board", title: "我的", type: "enumeration", value: "favorites", enumOptions: [
{ title: "我的收藏", value: "favorites"},
]},
{ name: "page", title: "页码", type: "page", value: "1" },
],
},
{
id: "reservations",
title: "预约",
description: "红果短剧官方榜单",
functionName: "hongguoReservations",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
params: [
{ name: "board", title: "预约", type: "enumeration", value: "new", enumOptions: [
{ title: "新剧预约", value: "new"},
{ title: "我的预约", value: "mine"},
]},
{ name: "page", title: "页码", type: "page", value: "1" },
],
},
{ id: "musicArtists", title: "红果演员", type: "person", functionName: "loadActorFilms", cacheDuration: 0, params: [{ name: "peopleId", title: "演员", type: "input", value: "" }, { name: "section", title: "分区", type: "input", value: "" }, { name: "page", title: "页码", type: "page", value: "1" }] },
{ id: "loadResource", title: "红果资源", type: "stream", functionName: "loadResource", cacheDuration: 0, params: [] },
],
search: { id: "search", title: "红果短剧搜索", functionName: "search", cacheDuration: 0, params: [{ name: "page", title: "页码", type: "page", value: "1" }] },
};

// ---------- 通用 ----------

var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";

var HG_LAST_HTTP = "";
async function httpGet(url, options) {
var opts = {}; if (options) for (var k in options) if (k !== "__timeoutMs") opts[k] = options[k];
HG_LAST_HTTP = url.replace(/at=[^&]+/, "at=***");
try {
// v73 真机日志证实 Rex 引擎不支持 setTimeout/Promise 竞速（hgRace 抛错全行挂），直接等原生 http。
var res = await Widget.http.get(url, opts);
HG_LAST_HTTP += " -> " + (res && res.status !== undefined ? res.status : "ok");
return res && res.data !== undefined ? res.data : res;
} catch (e) { HG_LAST_HTTP += " -> ERR " + hgStr(e && e.message || e); throw e; }
}
function hgDiagCard(fn, params, err, extra) {
var p = {}; try { for (var k in (params || {})) if (!/token|session|phone|code/i.test(k)) p[k] = params[k]; } catch (e) {}
return { id: "hongguo:diag", type: "url", mediaType: "tv", title: "红果诊断 v91（点开看原因）", posterPath: "", backdropPath: "", rating: 0, genreTitle: "红果诊断", subtitle: fn, description: "函数：" + fn + "\n参数：" + JSON.stringify(p) + "\n最近请求：" + HG_LAST_HTTP + "\n" + (extra || "") + "\n错误：" + hgStr(err && (err.stack || err.message) || err || "返回空结果"), link: "hongguo:diag" };
}
async function hgGuard(fn, params, impl) {
try { var r = await impl(params); if (Array.isArray(r) && r.length) return r; var page = Math.max(1, parseInt(params && params.page, 10) || 1); return page > 1 ? (r || []) : [hgInfoCard("暂无内容", "下拉刷新再试。")]; }
catch (e) { var pg = Math.max(1, parseInt(params && params.page, 10) || 1); return pg > 1 ? [] : [hgDiagCard(fn, params, e)]; }
}


// v71: v65/v66 分片缓存键可能已被写坏/写满（真机回退旧版仍全行无法加载），
// 换命名空间强制弃用旧 hg_fav_*/hg_res_*/hg_chart_* 键，缓存从云端重建。
// 登录态 hg_session/hg_pending 与条目 hongguoItem: 不动。
function hgKey71(key) { return /^hg_(fav|res|chart)_/.test(key) ? "hg71_" + key.slice(3) : key; }
function storageGet(key) {
try {
if (Widget.storage && Widget.storage.get) return Widget.storage.get(hgKey71(key));
} catch (e) {}
return null;
}
function storageSet(key, value) {
try {
if (Widget.storage && Widget.storage.set) Widget.storage.set(hgKey71(key), value);
} catch (e) {}
}

// ---------- 红果短剧（新分类，下分全部/系列剧/漫剧/真人剧/AI剧/角色 6 子模块） ----------
// 数据：GitHub 分页小文件 hongguo/<slug>-p<N>.json（每页20条，下拉懒加载；
// 由 scripts/sync-hongguo.mjs 生成；数据未就绪时列表返回一张说明卡，不报错、不编造数据）。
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

var HG_DEFAULT_SNAPSHOT = "https://raw.githubusercontent.com/TaoHua-cc/rex-charts/main/hongguo/";
var HG_PAGE_SIZE = 20;
var HG_DEFAULT_WORKER = "https://hongguo-play.gctykxy.workers.dev";
var HG_DEFAULT_TOKEN = "hg9Kx4Pm7Qv2Rn8Ls5Tw3Yz6Ab1CdEf0";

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
["role/annual", "年度大赏", "ranklist_celebrity", "ranklist_series_actor", "演员", "年度大赏"],
["role/character", "角色星光榜", "ranklist_celebrity", "ranklist_actor_fans", "演员", "角色星光榜"],
];
var HG_COMBO_TITLE = {}, HG_COMBO_MAP = {};
HG_COMBOS.forEach(function (c) { HG_COMBO_TITLE[c[0]] = c[1]; HG_COMBO_MAP[c[0]] = c; });

function hgCanonCombo(combo) {
combo = hgStr(combo).trim();
return HG_COMBO_TITLE[combo] ? combo : "all/hot";
}

// 数据目录归一化：旧设置存的是整包 hongguo-data.json 地址，自动换成分页目录 hongguo/
function hgBaseDir(u) {
u = hgStr(u).trim();
if (/hongguo-data\.json/i.test(u)) u = u.replace(/hongguo-data\.json.*$/i, "hongguo/");
if (u && u.charAt(u.length - 1) !== "/") u += "/";
return u || HG_DEFAULT_SNAPSHOT;
}
function hgCfg(params) {
params = params || {};
var saved = {};
try { saved = JSON.parse(storageGet("hongguoCfg") || "{}") || {}; } catch (e) {}
// v71 自愈：保存的/传入的地址只认已知域名，写坏的 hongguoCfg 或被清空的
// globalParams 不再毒化后续版本；不再把 cfg 写回 storage。
function pickUrl(cands, okRe, dflt) { for (var i = 0; i < cands.length; i++) { var v = hgStr(cands[i]).trim(); if (v && okRe.test(v)) return v; } return dflt; }
var cfg = {
snapshotUrl: hgBaseDir(pickUrl([params.snapshotUrl, saved.snapshotUrl], /raw\.githubusercontent\.com|cdn\.jsdelivr\.net|fastly\.jsdelivr\.net/, HG_DEFAULT_SNAPSHOT)),
workerBase: pickUrl([params.workerBase, saved.workerBase], /workers\.dev/, HG_DEFAULT_WORKER).replace(/\/+$/, ""),
bridgeToken: hgStr(params.bridgeToken).trim() || HG_DEFAULT_TOKEN,
};
return cfg;
}
function hgWorkerIsPlaceholder(cfg) {
return !cfg.workerBase || /example\.|占位|your-|xxx/i.test(cfg.workerBase);
}
function hgPlayUrl(cfg, seriesId, ep, vid) {
var q = "series_id=" + encodeURIComponent(seriesId) + "&episode=" + encodeURIComponent(ep || 1);
if (vid) q += "&episode_id=" + encodeURIComponent(vid);
if (cfg.bridgeToken) q += "&at=" + encodeURIComponent(cfg.bridgeToken);
return cfg.workerBase + "/play?" + q;
}

// 分页懒加载：列表只拉当前页小文件 hongguo/<slug>-p<N>.json（每页20条），
// 首页行无 page 参数即第1页；下拉到底 Rex 以 page+1 再调本函数才拉下一页。
// 搜索/演员/详情兜底才拉 hongguo/search.json；分页文件缺失（旧数据未同步）
// 时回退旧整包 hongguo-data.json 切片，保证不白屏。
var __hgPageCache = {};
var __hgBoardCache = {};
async function hgFetchJson(url) {
// v71: 手机侧 raw.githubusercontent 可能挂起（订阅刷不动+榜单行全挂、走 TMDB
// 的榜单模块正常即此状）。主源 4 秒超时后切 jsDelivr 镜像，再切 fastly。
var bust = (url.indexOf("?") >= 0 ? "&" : "?") + "t=" + Math.floor(Date.now() / 600000);
var urls = [url];
var m = url.match(/^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/main\/(.+)$/);
if (m) {
urls.push("https://cdn.jsdelivr.net/gh/" + m[1] + "/" + m[2] + "@main/" + m[3]);
urls.push("https://fastly.jsdelivr.net/gh/" + m[1] + "/" + m[2] + "@main/" + m[3]);
}
var lastErr = null;
for (var i = 0; i < urls.length; i++) {
try {
var data = await httpGet(urls[i] + bust, { headers: { "User-Agent": UA }, __timeoutMs: i === 0 ? 4000 : 7000 });
if (typeof data === "string") data = JSON.parse(data);
if (!data || typeof data !== "object") throw new Error("不是 JSON 对象");
return data;
} catch (e) { lastErr = e; }
}
throw lastErr || new Error("数据拉取失败");
}
function hgSlugOf(combo) { return hgCanonCombo(combo).replace("/", "-"); }
async function hgLoadPage(cfg, combo, page) {
combo = hgCanonCombo(combo);
page = Math.max(1, parseInt(page, 10) || 1);
var key = cfg.snapshotUrl + "|" + combo + "|" + page;
var hit = __hgPageCache[key];
if (hit && Date.now() - hit.at < 600000) return hit.data;
try {
var data = await hgFetchJson(cfg.snapshotUrl + hgSlugOf(combo) + "-p" + page + ".json");
if (!Array.isArray(data.items)) throw new Error("分页文件无 items");
__hgPageCache[key] = { at: Date.now(), data: data };
return data;
} catch (e) {
// 超出最后一页：文件不存在即到底，返回空页让 Rex 停止加载
if (page > 1) return { meta: { page: page, pages: page - 1, total: (page - 1) * HG_PAGE_SIZE }, items: [] };
// 第1页拉不到：返回 null 出说明卡，不拉旧整包（2.2MB）兜底
return null;
}
}
var __hgSearch = null, __hgSearchAt = 0, __hgSearchUrl = "", __hgSearchP = null;
async function hgLoadSearch(cfg) {
if (__hgSearch && __hgSearchUrl === cfg.snapshotUrl && Date.now() - __hgSearchAt < 600000) return __hgSearch;
if (__hgSearchP && __hgSearchUrl === cfg.snapshotUrl) return __hgSearchP;
__hgSearchUrl = cfg.snapshotUrl;
__hgSearchP = hgLoadSearchInner(cfg);
try { return await __hgSearchP; } finally { __hgSearchP = null; }
}
async function hgLoadSearchInner(cfg) {
try {
var data;
try { data = await hgFetchJson(cfg.snapshotUrl + "search-lite.json"); }
catch (e0) { data = await hgFetchJson(cfg.snapshotUrl + "search.json"); }
if (data && data.series) for (var sid9 in data.series) { var r9 = data.series[sid9]; if (r9 && r9.c && !/^https?:/.test(r9.c)) r9.c = hgCoverExpand(r9.c); }
__hgSearch = data; __hgSearchAt = Date.now(); __hgSearchUrl = cfg.snapshotUrl;
return data;
} catch (e) { return null; }
}
async function hgLoadIndex(cfg) {
try { return await hgFetchJson(cfg.snapshotUrl + "index.json"); } catch (e) { return null; }
}
function hgMerge(base, extra) {
var out = {}, k;
for (k in (base || {})) out[k] = base[k];
for (k in (extra || {})) if (extra[k] !== undefined) out[k] = extra[k];
return out;
}
function hgStr(v) { return v === undefined || v === null ? "" : String(v); }
function hgNum(v) { var n = parseFloat(v); return isNaN(n) ? 0 : n; }
function hgTagsOf(m) {
var t = m.tags || m.genres || m.categories || m.tagNames || [];
if (typeof t === "string") t = t.split(/[,，/、|]/);
return (Array.isArray(t) ? t : []).map(hgStr).filter(Boolean).slice(0, 8);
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
rating: 0, scoreText: hgStr(m.score || m.scoreText), heatText: "", heat: "", board: hgStr(m._board || ""),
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
if (!rating && hgNum(m.rating) > 0 && hgNum(m.rating) <= 10) rating = hgNum(m.rating);
return {
kind: "series", id: id,
title: hgStr(m.t || m.title || m.name || m.bookName || m.seriesName),
cover: hgStr(m.c || m.cover || m.poster || m.posterPath || m.coverUrl || m.image || m.thumb),
backdrop: hgStr(m.backdrop || m.backdropPath || m.banner || ""),
total: total, updated: updated, finished: finished, status: status,
rating: rating, scoreText: scoreText, heatText: heatText, heat: heatText, board: hgStr(m._board || ""),
tags: hgTagsOf(m), actors: hgActorsOf(m),
intro: hgStr(m.d || m.intro || m.description || m.desc || m.synopsis || m.overview),
date: hgStr(m.date || m.publish_at || m.releaseDate || m.onlineTime || m.publishTime || ""),
rightText: right, promoted: !!m.promoted,
play: hgNum(m.play || m.play_count), follow: hgNum(m.follow || m.follow_count),
digg: hgNum(m.digg || m.digg_count), comments: hgNum(m.comments),
album: hgStr(m.album || m.related_album_id), season: Math.round(hgNum(m.season || m.season_index)),
publish: hgStr(m.publish || m.publishAt || m.publish_at || ""), note: hgStr(m.note || m.onlineText || ""), reserveText: hgStr(m.reserveText || ""), reserveCount: hgNum(m.reserveCount),
episodesList: Array.isArray(m.episodesList) ? m.episodesList : (Array.isArray(m.episodeList) ? m.episodeList : null),
raw: m,
};
}
function hgEpisodeText(n) {
if (/^全0集$/.test(n.rightText || "") || (!n.total && !n.updated && /未开播|预约/.test(n.rightText || ""))) return "未开播";
if (/^(全[1-9]\d*集|更新至\d+集)$/.test(n.rightText || "")) return n.rightText;
if (n.finished && n.total) return "全" + n.total + "集";
if (n.updated && n.total && n.updated < n.total) return "更新至" + n.updated + "集 总" + n.total + "集";
if (n.updated) return "更新至" + n.updated + "集";
if (n.total) return "共" + n.total + "集";
return "";
}
function hgWan(n, suffix) {
n = hgNum(n); if (!n) return "";
if (n >= 10000) return String(Math.round(n / 1000) / 10).replace(/\.0$/, "") + "万" + suffix;
return Math.round(n) + suffix;
}
// 官方指标信息行：榜单指标(scoreText)打头，再带评分/热度/收藏/点赞/播放，去重
function hgOnlineText(v) {
var raw = hgStr(v).trim(); if (!raw) return "";
var t = /^\d+$/.test(raw) ? (raw.length > 10 ? parseInt(raw, 10) : parseInt(raw, 10) * 1000) : Date.parse(raw.replace(" ", "T"));
if (!t || isNaN(t)) return "";
var d = new Date(t + 8 * 3600 * 1000);
var hh = ("0" + d.getUTCHours()).slice(-2), mm = ("0" + d.getUTCMinutes()).slice(-2);
var when = (d.getUTCMonth() + 1) + "月" + d.getUTCDate() + "日 " + hh + ":" + mm;
return t > Date.now() ? "预计" + when + "上线" : "已于" + when + "上线";
}
var __hgPubMap = null;
async function hgFillPublish(cfg, recs) {
// v105: 预约榜/搜索快照无上线时间，官方详情也不下发；上新日历(mode=new,未来7天)有
// schedule_publish_time，按 id/剧名合并补齐。只在有未上线缺时间时拉，10分钟内存缓存。
try {
var need = (recs || []).some(function (r) { var n = hgNormalize(r); return (hgEpisodeText(n) === "未开播" || n.raw.isOnline === false) && (!hgPublishTs(n.publish || n.date) || (!n.reserveText && !n.reserveCount)); });
if (!need || hgWorkerIsPlaceholder(cfg)) return recs;
if (!__hgPubMap || Date.now() - __hgPubMap.at > 600000) {
var url = cfg.workerBase + "/account/reservations?mode=new&at=" + encodeURIComponent(cfg.bridgeToken || "");
var data = await httpGet(url, { headers: { "User-Agent": UA }, __timeoutMs: 15000 });
if (typeof data === "string") data = JSON.parse(data);
var byId = {}, byTitle = {};
((data && data.items) || []).forEach(function (x) { if (x.publishAt) { byId[hgStr(x.id)] = x; if (x.title) byTitle[x.title] = x; } });
__hgPubMap = { at: Date.now(), byId: byId, byTitle: byTitle };
}
(recs || []).forEach(function (r) {
var hit = __hgPubMap.byId[hgStr(r.id || r.seriesId)] || __hgPubMap.byTitle[hgStr(r.t || r.title)];
if (hit) { if (!hgPublishTs(r.publish || r.publishAt || r.date)) { r.publish = hit.publishAt; r.date = hit.publishAt; r.publishAt = hit.publishAt; } if (!r.note && hit.onlineText) r.note = hit.onlineText; if (hit.reserveText) r.reserveText = hit.reserveText; if (hit.reserveCount) r.reserveCount = hit.reserveCount; r.isOnline = false; if (!r.itemId && hit.itemId) r.itemId = hit.itemId; }
});
} catch (e) {}
return recs;
}
function hgBoardOf(n) {
// v109 名字下面字段按榜区分：board 由入口打标记传入；缺标记时按官方指标文案反推
if (n.board) return n.board;
var t = n.scoreText || "";
if (/最高热度/.test(t)) return "must";
if (/热搜/.test(t)) return "search";
if (/人在追/.test(t)) return "chase";
if (/期待/.test(t)) return "subscribe";
if (/收藏/.test(t)) return "collect";
if (/推荐/.test(t)) return "recommend";
if (/^\d+(\.\d+)?分$/.test(t)) return "prestige";
if (/热度/.test(t)) return "hot";
return "";
}
function hgInfoLine(n) {
// v109：各榜官方指标打头，副字段按榜配，不同榜单名字下面不一样
// 推荐 万推荐·热度·收藏·点赞 / 热播 万热度·播放·收藏 / 新剧·新季 万热度·上线时间·收藏
// 臻果 分·收藏·点赞 / 预约 万期待或人预约·上线时间 / 热搜 万热搜·热度·播放
// 追更 万人在追·热度·点赞 / 必看 万最高热度·评分·收藏 / 收藏 万收藏·评分·点赞
// 日历 上线时间·热度 / 搜索·演员作品·我的收藏 热度·评分·收藏·点赞（不冒充榜单指标）
var board = hgBoardOf(n);
var parts = [];
function add(x) { if (x && parts.indexOf(x) < 0) parts.push(x); }
var unrel = hgEpisodeText(n) === "未开播" || (n.raw && n.raw.isOnline === false) || hgPublishTs(n.publish || n.date) > Date.now();
var ot0 = hgOnlineText(n.publish || n.date);
if (unrel || board === "subscribe") {
// 未上线/预约榜：只显示预约人数（或万期待）+ 上线时间，不再堆评分/热度/收藏等已上线口径
var resTxt = (/人预约|万期待|万人/.test(n.reserveText || "") ? n.reserveText : "") || (n.reserveCount ? hgWan(n.reserveCount, "人预约") : "") || (/期待|预约/.test(n.scoreText || "") ? n.scoreText : "");
add(resTxt);
add(ot0 || (/上线|开播/.test(n.note || "") && !/预约|期待/.test(n.note || "") ? n.note : "上线时间待公布"));
return parts.join(" · ");
}
var score = n.scoreText || "";
var rating = n.rating ? n.rating.toFixed(1) + "分" : "";
var follow = n.follow >= 10000 ? hgWan(n.follow, "收藏") : "";
var digg = n.digg >= 10000 ? hgWan(n.digg, "点赞") : "";
var play = n.play >= 100000000 ? (String(Math.round(n.play / 10000000) / 10).replace(/\.0$/, "") + "亿播放") : (n.play >= 10000 ? hgWan(n.play, "播放") : "");
var online = ot0 || (/上线|开播/.test(n.note || "") ? n.note : "");
if (board === "recommend") { add(score); add(n.heatText); add(follow); add(digg); }
else if (board === "hot") { add(score); if (score === "平台推荐") add(n.heatText); add(play); add(follow); }
else if (board === "new") { add(score); if (score === "平台推荐") add(n.heatText); add(online); add(follow || digg); }
else if (board === "prestige") { add(score); add(follow); add(digg); }
else if (board === "search") { add(score); add(n.heatText); add(play); }
else if (board === "chase") { add(score); add(n.heatText); add(digg); }
else if (board === "must") { add(score); add(rating); add(follow); }
else if (board === "collect") { add(score); add(rating); add(digg); }
else if (board === "calendar") { add(online); add(score || n.heatText); add(follow); }
else if (board === "find" || board === "works" || board === "mine") { add(n.heatText); add(rating); add(follow); add(digg); }
else {
add(score);
if (n.note) add(n.note); else if (ot0) add(ot0);
add(rating);
if (n.heatText && score.indexOf("热度") < 0) add(n.heatText);
if (n.follow && score.indexOf("收藏") < 0 && score.indexOf("人在追") < 0) add(hgWan(n.follow, "收藏"));
if (n.digg) add(hgWan(n.digg, "点赞"));
if (!n.digg && n.play) add(hgWan(n.play, "播放"));
}
return parts.slice(0, 4).join(" · ");
}

// 长按条目菜单（Rex 0.0.9+ actions）：收藏/预约同步红果云端。
// 本地收藏状态 hg_fav_ids 由「我的收藏」全量读取与每次写入确认后同步，
// 只用于菜单标题（加入/取消）显示，云端收藏以红果为准。
function hgIdSet(key) {
try { var o = JSON.parse(storageGet(key) || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; }
}
function hgSaveIdSet(key, o) { try { storageSet(key, JSON.stringify(o)); } catch (e) {} }
// v64 防白屏：慢接口一律 stale-while-revalidate——有本地缓存先秒回，
// 后台更新供下次；长按 refresh:true 重拉行时不再整行白卡等接口。
// v73: hgRace 已删除——Rex 引擎无 setTimeout，Promise 竞速真机抛错。慢接口靠缓存秒回，状态集后台更新不阻塞。
function hgCacheRecs(key) { try { var a = JSON.parse(storageGet(key) || "null"); return Array.isArray(a) && a.length ? a : null; } catch (e) { return null; } }
function hgSaveRecs(key, recs) { try { storageSet(key, JSON.stringify(recs)); storageSet(key + "_at", String(Date.now())); } catch (e) {} }
// v65: Widget.storage 单值上限按文档 module-kv 16KB 保守处理。v64 把 185 条
// 预约列表整包 JSON（实测约 115KB）塞一个键，真机写失败被 try 吞掉，缓存
// 永远不存在，refresh 后只能等 mode=new 约 9 秒整行白卡。改瘦身+分片：
// 每片 JSON < 12KB，片数存 key_n。读时拼回；旧整包键作兜底读。
function hgSlimRec(r) {
// v110: 人物条目不能按剧瘦身——此前 name/avatar/score/details 全丢且 _kind 改 series，
// 快照人物榜写缓存后回读整行无标题被过滤，人物显示不对。
if (r && (r._kind === "actor" || (r.name && r.avatar && !r.t && !r.title))) return { _kind: "actor", user_id: hgStr(r.user_id || r.userId), actor_id: hgStr(r.actor_id), name: hgStr(r.name), avatar: hgStr(r.avatar), score: hgStr(r.score || r.scoreText), details: (Array.isArray(r.details) ? r.details : []).map(hgStr).filter(Boolean), intro: hgStr(r.intro).slice(0, 300), _board: hgStr(r._board || "") };
return { id: hgStr(r.id), t: hgStr(r.t || r.title), c: hgStr(r.c || r.cover), e: hgNum(r.e || r.episodeCount), d: hgStr(r.d || r.description || r.intro).slice(0, 600), a: hgStr(r.a || (Array.isArray(r.actors) ? r.actors.join(" ") : r.actors)), tags: hgTagsOf(r), heat: r.heat !== undefined ? r.heat : (r.hotValue || r.playCount || ""), right: hgStr(r.right || r.rightText), scoreText: hgStr(r.scoreText), rating: hgNum(r.rating), play: hgNum(r.play || r.play_count), follow: hgNum(r.follow || r.follow_count), digg: hgNum(r.digg || r.digg_count), album: hgStr(r.album), season: hgNum(r.season), bookType: Number(r.bookType || 2), publish: hgStr(r.publish || r.date), date: hgStr(r.date || r.publish), note: hgStr(r.note), reserveText: hgStr(r.reserveText), reserveCount: hgNum(r.reserveCount), reserved: !!r.reserved, itemId: hgStr(r.itemId), seriesId: hgStr(r.seriesId || r.id), isOnline: r.isOnline, progress: r.progress || null, _board: hgStr(r._board || ""), _kind: "series" }; }
function hgSaveRecsChunked(key, recs) {
try {
var slim = recs.map(hgSlimRec), chunks = [], cur = [];
slim.forEach(function (r) { cur.push(r); if (JSON.stringify(cur).length > 10000) { chunks.push(cur); cur = []; } });
if (cur.length || !chunks.length) chunks.push(cur);
chunks.forEach(function (c, i) { storageSet(key + "_" + i, JSON.stringify(c)); });
storageSet(key + "_n", String(chunks.length));
storageSet(key + "_at", String(Date.now()));
} catch (e) {}
}
function hgCacheRecsChunked(key) {
try {
var n = Number(storageGet(key + "_n") || 0);
if (n > 0 && n <= 50) { var out = []; for (var i = 0; i < n; i++) { var a = JSON.parse(storageGet(key + "_" + i) || "null"); if (Array.isArray(a)) out = out.concat(a); } out = out.filter(function (r) { return r && hgStr(r.id) && hgStr(r.t || r.title); }); if (out.length) return out; }
} catch (e) {}
var whole = hgCacheRecs(key);
return whole ? whole.filter(function (r) { return r && hgStr(r.id) && hgStr(r.t || r.title); }) : null;
}
function hgClearRecsChunked(key) { try { storageSet(key + "_n", "0"); storageSet(key + "_at", "0"); storageSet(key, ""); } catch (e) {} }
var HG_FAV_SET = null, HG_FAV_SET_AT = 0, HG_FAV_REFRESH_P = null;
function hgFavSet() { return HG_FAV_SET || hgIdSet("hg_fav_ids"); }
// 菜单标题以云端收藏为准：本地 hg_fav_ids 可能过期，加入后长按仍显示「加入」。
// 每次列表生成前拉一次云端收藏（服务端登录态），标题当场正确。
async function hgRefreshFavSet(cfg, params) {
// 加入/取消后 Rex 会 refresh 操作行重拉本列表：本地收藏集刚由 toggle 以云端确认结果更新，
// 2 分钟内直接复用，不再串行等云端收藏接口——这是整行白闪时长的主因之一。
var cachedAt = HG_FAV_SET_AT || Number(storageGet("hg_fav_ids_at") || 0);
if (cachedAt) { if (!HG_FAV_SET) { HG_FAV_SET = hgIdSet("hg_fav_ids"); HG_FAV_SET_AT = cachedAt; }
if (Date.now() - cachedAt >= 120000 && !HG_FAV_REFRESH_P) hgRefreshFavSetInner(cfg, params);
return HG_FAV_SET; }
if (HG_FAV_REFRESH_P) return HG_FAV_REFRESH_P;
return hgRefreshFavSetInner(cfg, params);
}
function hgRefreshFavSetInner(cfg, params) {
HG_FAV_REFRESH_P = (async function () {
try {
var session = hgSessionOf(params || {});
var url = cfg.workerBase + "/account/favorites?at=" + encodeURIComponent(cfg.bridgeToken || "") + (session ? "&session=" + encodeURIComponent(session) : "");
var data = await httpGet(url, { headers: { "User-Agent": UA } });
if (typeof data === "string") data = JSON.parse(data);
if (data && Array.isArray(data.items)) {
var set = {};
data.items.forEach(function (x) { var fid = hgStr(x.id || x.series_id); if (fid) set[fid] = 1; (x.ids || []).forEach(function (v) { var vv = hgStr(v); if (vv) set[vv] = 1; }); });
HG_FAV_SET = set; HG_FAV_SET_AT = Date.now(); hgSaveIdSet("hg_fav_ids", set); storageSet("hg_fav_ids_at", String(HG_FAV_SET_AT));
}
} catch (e) {}
HG_FAV_REFRESH_P = null;
return hgFavSet();
})();
return HG_FAV_REFRESH_P;
}

// 我的预约集：Worker mode=new 不标记 reserved（实测 186 条全 false），
// 必须自己拉 mode=mine 合并。2 分钟缓存+在途去重，refresh 重拉不串行等。
var HG_RES_SET = null, HG_RES_SET_AT = 0, HG_RES_REFRESH_P = null, HG_RES_MINE = null;
function hgResSet() { return HG_RES_SET || hgIdSet("hg_res_ids"); }
function hgSaveResSet(set) { HG_RES_SET = set; HG_RES_SET_AT = Date.now(); hgSaveIdSet("hg_res_ids", set); try { storageSet("hg_res_ids_at", String(HG_RES_SET_AT)); } catch (e) {} }
async function hgRefreshResSet(cfg, params, force) {
var cachedAt = HG_RES_SET_AT || Number(storageGet("hg_res_ids_at") || 0);
if (!force && cachedAt) { if (!HG_RES_SET) { HG_RES_SET = hgIdSet("hg_res_ids"); HG_RES_SET_AT = cachedAt; }
if (Date.now() - cachedAt >= 120000 && !HG_RES_REFRESH_P) hgRefreshResSetInner(cfg, params);
return HG_RES_SET; }
if (HG_RES_REFRESH_P) return HG_RES_REFRESH_P;
return hgRefreshResSetInner(cfg, params);
}
function hgRefreshResSetInner(cfg, params) {
HG_RES_REFRESH_P = (async function () {
try {
var session = hgSessionOf(params || {});
var url = cfg.workerBase + "/account/reservations?mode=mine&at=" + encodeURIComponent(cfg.bridgeToken || "") + (session ? "&session=" + encodeURIComponent(session) : "");
var data = await httpGet(url, { headers: { "User-Agent": UA } });
if (typeof data === "string") data = JSON.parse(data);
if (data && Array.isArray(data.items)) {
var set = {};
data.items.forEach(function (x) { [x.id, x.itemId].concat(x.ids || []).forEach(function (v) { var vv = hgStr(v); if (vv) set[vv] = 1; }); });
hgSaveResSet(set);
HG_RES_MINE = data.items.map(hgResRec).filter(function (x) { return x.id && x.t; });
try { storageSet("hg_res_mine_items", JSON.stringify(HG_RES_MINE)); } catch (e) {}
}
} catch (e) {}
HG_RES_REFRESH_P = null;
return hgResSet();
})();
return HG_RES_REFRESH_P;
}
function hgMarkReserved(recs) {
var set = hgResSet();
// 预约集已加载过才严格重标（取消预约后清掉旧标记）；从未加载时保留条目自带标记。
var loaded = HG_RES_SET_AT || Number(storageGet("hg_res_ids_at") || 0);
recs.forEach(function (r) { var hit = !!(set[r.id] || (r.itemId && set[r.itemId])); r.reserved = loaded ? hit : (hit || !!r.reserved); });
return recs;
}
// 预约条目统一形状（mode=new / mode=mine 共用）
function hgResRec(x) {
var pub = hgStr(x.publishAt || x.publish_at || x.publish || x.date || "");
return { id: hgStr(x.id || x.seriesId || x.series_id || x.book_id || x.itemId), t: hgStr(x.title || x.t || x.series_title || x.name || x.book_name), c: hgStr(x.cover || x.c), e: hgNum(x.episodeCount || x.e), d: hgStr(x.description || x.d).slice(0, 200), bookType: Number(x.bookType || 2), publish: pub, date: pub, note: hgOnlineText(pub) || hgStr(x.onlineText) || "上线时间待公布", reserveText: hgStr(x.reserveText), reserveCount: hgNum(x.reserveCount), reserved: !!x.reserved, itemId: hgStr(x.itemId || x.item_id || ""), seriesId: hgStr(x.id || x.seriesId || x.series_id || x.book_id || x.itemId), isOnline: x.isOnline, _board: "subscribe", _kind: "series" };
}
function hgResMineRecs() {
if (Array.isArray(HG_RES_MINE)) return HG_RES_MINE;
try { var a = JSON.parse(storageGet("hg_res_mine_items") || "null"); if (Array.isArray(a)) { HG_RES_MINE = a; return a; } } catch (e) {}
return [];
}
// 上游 mode=new 会剔除已预约剧（实测我的预约 3 部全不在 new 里）：
// 把 mode=mine 真实条目合并回即将上线列表，按上线时间排序去重，保持显示。
function hgMergeMineIntoNew(recs) {
var mine = hgResMineRecs();
if (!mine.length) return hgMarkReserved(recs);
var seen = {};
recs.forEach(function (r) { seen[r.id] = 1; if (r.itemId) seen[r.itemId] = 1; });
var out = recs.slice();
mine.forEach(function (m) {
if (!m.id || !m.t) return;
var dup = seen[m.id] || (m.itemId && seen[m.itemId]);
if (!dup) { var c = Object.assign({}, m); c.reserved = true; out.push(c); seen[c.id] = 1; if (c.itemId) seen[c.itemId] = 1; }
});
hgMarkReserved(out);
out.sort(function (a, b) { var ta = hgPublishTs(a.publish || a.date), tb = hgPublishTs(b.publish || b.date); if (!ta && !tb) return 0; if (!ta) return 1; if (!tb) return -1; return ta - tb; });
return out;
}
function hgPublishTs(v) {
var raw = hgStr(v).trim(); if (!raw) return 0;
var t = /^\d+$/.test(raw) ? (raw.length > 10 ? parseInt(raw, 10) : parseInt(raw, 10) * 1000) : Date.parse(raw.replace(" ", "T"));
return t && !isNaN(t) ? t : 0;
}
function hgFavActions(id, opts) {
if (!/^\d+$/.test(hgStr(id))) return undefined;
opts = opts || {};
var fav = !!hgFavSet()[id];
// 待看走 Rex 官方待看（详情页原生按钮），模块不做本地待看、不加待看行。
var rset = hgResSet(); var res = !!opts.reserved || !!rset[id] || !!(opts.itemId && rset[opts.itemId]);
// 未上线剧红果官方只有预约、没有收藏：书架写入会被上游拒绝/回读不确认（502）。
// 菜单只给预约，不给收藏入口。
if (opts.unreleased) return [
{ id: "hg-reservation", title: res ? "取消红果预约" : "加入红果预约", functionName: "hongguoToggleReservation" },
];
// 已上线未预约：预约无用，只给收藏。已上线但已预约（仍在我的预约列表）：
// 保留取消预约入口清掉它，再加收藏。
var acts = [];
if (res) acts.push({ id: "hg-reservation", title: "取消红果预约", functionName: "hongguoToggleReservation" });
acts.push({ id: "hg-favorite", title: fav ? "取消红果收藏" : "加入红果收藏", functionName: "hongguoToggleFavorite" });
return acts;
}
async function hongguoToggleFavorite(params) {
params = params || {};
var cfg = hgCfg(params);
var id = hgStr(params.itemId || params.id || "").replace(/^hongguo2?:/, "").split(":")[0];
if (!/^\d+$/.test(id)) return { message: "这条不是红果短剧，无法收藏" };
var session = hgSessionOf(params);
var favs = hgIdSet("hg_fav_ids");
var add = !favs[id];
var raw0 = null; try { raw0 = JSON.parse(storageGet("hongguoItem:" + id) || "null"); } catch (e) {}
// 预约条目 id 可能是预约 item_id，收藏要用 series/book id，两者分开存（Worker v13 起）。
if (raw0 && /^\d+$/.test(hgStr(raw0.seriesId || ""))) id = hgStr(raw0.seriesId);
var publishAt = raw0 ? hgStr(raw0.publish || raw0.publishAt || raw0.date || "") : "";
var unreleased = !!(raw0 && (raw0.isOnline === false || hgPublishTs(publishAt) > Date.now()));
if (add && unreleased) return { message: "未上线剧不能加入红果收藏，长按选「加入红果预约」，上线后再收藏" };
try {
var cur = await httpGet(cfg.workerBase + "/account/favorites?at=" + encodeURIComponent(cfg.bridgeToken || "") + (session ? "&session=" + encodeURIComponent(session) : ""), { headers: { "User-Agent": UA } });
if (typeof cur === "string") cur = JSON.parse(cur);
if (cur && Array.isArray(cur.items)) { var fset2 = {}; cur.items.forEach(function (x) { var fid2 = hgStr(x.id || x.series_id); if (fid2) fset2[fid2] = 1; (x.ids || []).forEach(function (v) { var vv2 = hgStr(v); if (vv2) fset2[vv2] = 1; }); }); favs = fset2; hgSaveIdSet("hg_fav_ids", favs); add = !favs[id]; }
} catch (e0) {}
try {
var bt = raw0 ? Number(raw0.bookType || raw0.book_type || 2) : 2;
var data = await hgAccountPost(cfg, "/account/favorite", { session: session, id: id, add: add, bookType: bt, publishAt: publishAt });
if (!data || !data.ok) return { message: (data && data.message) || "收藏操作失败，稍后再试" };
if (data.session) storageSet("hg_session", data.session);
if (add) favs[id] = 1; else delete favs[id];
HG_FAV_SET = favs; HG_FAV_SET_AT = Date.now(); hgSaveIdSet("hg_fav_ids", favs); storageSet("hg_fav_ids_at", String(HG_FAV_SET_AT));
// 同步我的收藏列表缓存：refresh 重拉收藏行秒回且刚加入/取消的立刻准。
// v90：缓存必须是全量。旧逻辑缓存为空时只写刚加入的 1 部当全量，
// 收藏行从此只显示 1 部。写入前已拉过云端全量 cur，优先用它拼全量；
// 拿不到全量且本地无缓存时清缓存，逼下次收藏行直拉云端，不写残缺列表。
var favRecs = null;
if (cur && Array.isArray(cur.items)) {
favRecs = cur.items.map(function (x) { var pub2 = hgStr(x.publishAt || x.publish_at || ""); return { id: hgStr(x.id || x.series_id), t: hgStr(x.title || x.t), c: hgStr(x.cover || x.c), e: hgNum(x.episodeCount || x.e), d: hgStr(x.description || x.d), bookType: Number(x.bookType || x.book_type || 2), progress: x.progress || null, publish: pub2, date: pub2, seriesId: hgStr(x.id || x.series_id), isOnline: x.isOnline, _kind: "series" }; }).filter(function (x) { return x.id && x.t && x.id !== id; });
} else {
var cachedBefore = hgCacheRecsChunked("hg_fav_list");
if (cachedBefore) favRecs = cachedBefore.filter(function (r) { return hgStr(r.id) !== id; });
}
if (favRecs) {
if (add && raw0) { var fr = hgResRec(raw0); fr.id = id; fr.progress = raw0.progress || null; if (fr.t) favRecs.unshift(fr); }
hgSaveRecsChunked("hg_fav_list", favRecs);
} else hgClearRecsChunked("hg_fav_list");
var canRefresh = !!(hgCacheRecsChunked("hg_fav_list") || hgCacheRecsChunked("hg_res_list_new"));
return canRefresh ? { message: data.message || (add ? "已加入红果收藏" : "已取消红果收藏"), refresh: true } : { message: data.message || (add ? "已加入红果收藏" : "已取消红果收藏") };
} catch (e) {
return { message: "收藏操作失败：" + String(e && e.message || e) };
}
}

function hgProgressText(pr) {
if (!pr || !pr.episodeIndex) return "";
var mm = Math.floor((pr.positionSec || 0) / 60), ss = (pr.positionSec || 0) % 60;
return "红果看到第" + pr.episodeIndex + "集 " + mm + ":" + (ss < 10 ? "0" : "") + ss;
}
async function hgCloudProgress(cfg, seriesId) {
try {
var url = cfg.workerBase + "/account/history?at=" + encodeURIComponent(cfg.bridgeToken || "");
var data = await httpGet(url, { headers: { "User-Agent": UA } });
if (typeof data === "string") data = JSON.parse(data);
var hit = (data.items || []).filter(function (x) { return hgStr(x.id) === hgStr(seriesId) || (x.ids || []).some(function (v) { return hgStr(v) === hgStr(seriesId); }); })[0];
return hit ? hit.progress : null;
} catch (e) { return null; }
}
// v77 官方详情：Worker /account/detail 拉红果 video_detail（演员全名单+
// 头像+角色、题材标签、完整简介、热度、完结状态），详情优先用它补快照。
async function hgWorkerDetail(cfg, seriesId) {
try {
if (hgWorkerIsPlaceholder(cfg)) return null;
var url = cfg.workerBase + "/account/detail?id=" + encodeURIComponent(seriesId) + "&at=" + encodeURIComponent(cfg.bridgeToken || "");
var data = await httpGet(url, { headers: { "User-Agent": UA } });
if (typeof data === "string") data = JSON.parse(data);
return data && data.ok && data.detail ? data.detail : null;
} catch (e) { return null; }
}
// v104 官方 album/搜索实时：快照季集数滞后（新季开播后预约期旧 id 下架、
// 集数仍0，如废土黑作坊第四季已播124集快照仍未开播），详情/搜索靠实时补。
async function hgWorkerAlbum(cfg, albumId) {
try {
if (!albumId || hgWorkerIsPlaceholder(cfg)) return null;
var url = cfg.workerBase + "/account/album?id=" + encodeURIComponent(albumId) + "&at=" + encodeURIComponent(cfg.bridgeToken || "");
var data = await httpGet(url, { headers: { "User-Agent": UA }, __timeoutMs: 12000 });
if (typeof data === "string") data = JSON.parse(data);
return data && data.ok && data.album ? data.album : null;
} catch (e) { return null; }
}
async function hgWorkerSearch(cfg, kw) {
try {
if (!kw || hgWorkerIsPlaceholder(cfg)) return [];
var url = cfg.workerBase + "/account/search?kw=" + encodeURIComponent(kw) + "&at=" + encodeURIComponent(cfg.bridgeToken || "");
var data = await httpGet(url, { headers: { "User-Agent": UA }, __timeoutMs: 12000 });
if (typeof data === "string") data = JSON.parse(data);
return data && data.ok && Array.isArray(data.items) ? data.items : [];
} catch (e) { return []; }
}
var HG_ITEM_WRITTEN = {};
function hgItem(m, rank, mark, home) {
var n = hgNormalize(m);
var infoLine = hgInfoLine(n);
if (n.kind === "actor") {
// v96 人物卡干净圆头像+名字（照 LTX 女优卡形态）：无排名/分数/外围字段，
// type:"person" 点人走人物入口出该演员的剧。
try { storageSet("hongguoActor:" + n.title, JSON.stringify(m).slice(0, 20000)); } catch (e) {}
var actorData = [n.scoreText].concat(n.tags).filter(Boolean);
return { id: n.title, type: "person", mediaType: "person", title: n.title, avatar: n.cover, posterPath: n.cover, coverUrl: n.cover, genreTitle: actorData.join(" · "), subtitle: actorData.join(" · "), infoLine: actorData.join(" · "), description: n.intro };
}
var epText = hgEpisodeText(n);
var genre = n.tags.join("/");
var progText = hgProgressText(m.progress);
if (progText) infoLine = [progText, infoLine].filter(Boolean).join(" · ");
// 已预约标记写进标准信息行：自定义字段传模板会被剥，时间轴模板靠它显示「已预约」角标。
if (m.reserved && infoLine.indexOf("已预约") < 0) infoLine = ["已预约", infoLine].filter(Boolean).join(" · ");
var item = {
id: "hongguo:" + n.id,
type: "url",
mediaType: "tv",
title: mark ? n.title + "【红果短剧】" : n.title,
posterPath: n.cover,
coverUrl: n.cover,
backdropPath: n.backdrop || n.cover,
rating: n.rating ? Math.round(n.rating * 10) / 10 : 0,
rank: rank || 0,
releaseDate: n.date,
genreTitle: (mark ? ["红果短剧", epText, infoLine] : [infoLine, epText]).filter(Boolean).join(" · ") || [genre, epText].filter(Boolean).join(" "),
subtitle: (mark ? ["红果短剧", n.note, epText].concat(infoLine.split(" · ").filter(function (x) { return x && x !== n.note; })).filter(function (x, xi, arr) { return x && arr.indexOf(x) === xi; }) : [infoLine || genre]).filter(Boolean).join(" · ") || "红果短剧",
infoLine: infoLine,
description: n.intro,
episodeText: epText,
scoreText: n.scoreText, album: n.album, season: n.season || undefined,
totalEpisodes: (n.total || n.updated) || undefined,
link: "hongguo:" + n.id,
actions: hgFavActions(n.id, { unreleased: m.isOnline === false || hgPublishTs(m.publish || m.publishAt || n.date) > Date.now(), reserved: !!m.reserved, itemId: hgStr(m.itemId || "") }),
};
try { var __wk = n.id + "|" + (m.reserved ? 1 : 0) + "|" + hgStr(m.itemId || ""); if (!HG_ITEM_WRITTEN[__wk]) { HG_ITEM_WRITTEN[__wk] = 1; storageSet("hongguoItem:" + n.id, JSON.stringify(hgSlimRec(Object.assign({}, m, { id: n.id, t: n.title, c: n.cover, publish: m.publish || m.publishAt || n.date }))).slice(0, 4000)); } } catch (e) {}
return item;
}
// v87 搜索条目：Rex 全局搜索聚合层对条目解码比榜单列表严，自定义字段
// (infoLine/episodeText/album/season/totalEpisodes/rank 等)可能连带把 actions 丢掉，
// 真机表现为搜索结果长按无任何反应。搜索只回官方文档标准字段+actions；
// 榜单/首页行仍用 hgItem 全字段(模板要角标信息行)。
function hgSearchItem(m, rank) {
var it = hgItem(m, rank, true);
if (!it.actions) return it;
return { id: it.id, type: it.type, mediaType: it.mediaType, title: it.title, posterPath: it.posterPath, coverUrl: it.coverUrl, backdropPath: it.backdropPath, rating: it.rating, releaseDate: it.releaseDate, subtitle: it.subtitle, description: it.description, link: it.link, actions: it.actions };
}
function hgSetupCard(cfg, combo, reason) {
return {
id: "hongguo:setup", type: "url", mediaType: "tv",
title: "红果数据未就绪（点开看说明）",
posterPath: "", backdropPath: "", rating: 0,
genreTitle: "红果短剧", subtitle: "红果短剧 · GitHub 分页数据",
description: reason, link: "hongguo:setup",
};
}
function hgInfoCard(title, text) {
return {
id: "hongguo:info", type: "url", mediaType: "tv",
title: title,
posterPath: "", backdropPath: "", rating: 0,
genreTitle: "红果短剧", subtitle: "红果短剧",
description: text, link: "hongguo:info",
};
}
function hgSetupText(cfg, combo, index) {
var lines = ["红果短剧数据走 GitHub 分页数据 + 自有解密 Worker，模块内不直连红果官方接口（直连需签名/解密，统一由 Worker 处理）。列表每页 20 条，下拉到底继续加载下一页。"];
if (!index) {
lines.push("当前分页数据拉取失败：" + cfg.snapshotUrl + hgSlugOf(combo) + "-p1.json");
lines.push("请确认同步脚本已生成 hongguo/ 分页文件并推送，或在模块设置「红果数据目录地址」改成真实 raw 目录。");
} else {
var names = [];
if (index.boards) for (var slug in index.boards) names.push(index.boards[slug].title || slug);
lines.push("数据已拉到，但组合「" + (HG_COMBO_TITLE[combo] || combo) + "」(" + combo + ") 在本次数据里没有对应榜单（个别榜如追更榜服务端时有时无，等下一次同步即可）。");
if (index.meta && index.meta.generated_at) lines.push("数据生成时间：" + index.meta.generated_at);
lines.push("现有榜单：" + (names.length ? names.join("、") : "（无）"));
}
return lines.join("\n");
}




// 搜索同族合并：同一部剧多季只出一条，点进详情上方下拉切全部季。
// 并查集分组：同 album（官方同剧）或剧名族 base 精确相同才合并；
// 同名近似（冒姓琅琊 vs 琅琊重生）base 不同，不误合并。演员条目不合并。
function hgCollapseSearch(recs, sidx, keyword) {
var parent = recs.map(function (_, i) { return i; });
function find(x) { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }
function union(a, b) { a = find(a); b = find(b); if (a !== b) parent[b] = a; }
var byAlbum = {}, byBase = {};
recs.forEach(function (r, i) {
if (r._kind === "actor") return;
var album = hgStr(r.album);
if (album) { if (byAlbum[album] !== undefined) union(i, byAlbum[album]); else byAlbum[album] = i; }
var base = hgSeasonParse(r.t || r.title || "").base;
if (base && base.length >= 2) { if (byBase[base] !== undefined) union(i, byBase[base]); else byBase[base] = i; }
});
// 别名防御：实时搜索若返回「冒姓琅琊之冥阳天下」类副标题别名（快照第3季官方名为冒姓琅琊3，同album已合并），
// 前缀与同族 base 精确相同则并入同族，红果侧仍只出一条
recs.forEach(function (r, i) {
if (r._kind === "actor") return;
var tt = hgNormBase(hgStr(r.t || r.title || ""));
var zi = tt.indexOf("之");
if (zi >= 2) {
var pre = tt.slice(0, zi);
if (byBase[pre] !== undefined && find(byBase[pre]) !== find(i)) union(i, byBase[pre]);
}
});
// 全族季数预计算：album 季号集 + 剧名族季号集（搜索未补全全部季时也准）
var albumSeasons = {}, baseSeasons = {};
if (sidx) {
for (var aid in (sidx.albums || {})) {
var setA = {};
((sidx.albums[aid] || {}).seasons || []).forEach(function (x) { var i2 = Math.round(hgNum(x.i)); if (i2 > 0) setA[i2] = true; });
albumSeasons[aid] = setA;
}
for (var sid in (sidx.series || {})) {
var rec = sidx.series[sid] || {};
var pp = hgSeasonParse(rec.t || rec.title || "");
if (!pp.base || pp.base.length < 2) continue;
var sn = Math.round(hgNum(rec.season)) || pp.season;
if (sn > 0) { (baseSeasons[pp.base] = baseSeasons[pp.base] || {})[sn] = true; }
}
}
var groups = {}, order = [];
recs.forEach(function (r, i) {
var root = r._kind === "actor" ? "actor" + i : find(i);
if (!groups[root]) { groups[root] = []; order.push(root); }
groups[root].push(r);
});
function repScore(r) {
var n = hgNormalize(r);
var sc = 0;
if (keyword && n.title.toLowerCase() === keyword) sc += 1000;
if (n.cover) sc += 100;
if (n.total || n.updated) sc += 50;
if (hgNum(r.heat)) sc += 30;
if (n.rating) sc += 20;
if (n.intro) sc += 10;
sc += Math.min(40, n.season || hgSeasonParse(n.title).season || 0);
return sc;
}
return order.map(function (root) {
var members = groups[root];
if (members[0]._kind === "actor") return members[0];
// 代表条：标题与关键词完全一致优先，其次信息最全（封面/集数/热度/评分），再取最新季
var rep = members.slice().sort(function (a, b) { return repScore(b) - repScore(a); })[0];
var out = hgMerge(rep, {});
if (keyword && members.some(function (r) { return hgStr(r.t || r.title).toLowerCase() === keyword; })) out._exact = true;
var seasonSet = {};
function addSet(set) { if (set) for (var k in set) seasonSet[k] = true; }
addSet(albumSeasons[hgStr(out.album)]);
addSet(baseSeasons[hgSeasonParse(out.t || out.title || "").base]);
members.forEach(function (r) {
var sn2 = Math.round(hgNum(r.season)) || hgSeasonParse(r.t || r.title || "").season;
if (sn2 > 0) seasonSet[sn2] = true;
});
var totalSeasons = Object.keys(seasonSet).length;
if (totalSeasons > 1) out.note = "共" + totalSeasons + "季";
return out;
});
}

// 搜索补齐：榜单外季在 search.json 里是 stub（只有 t/e/album/season，无海报/信息），
// 海报在 seasons.json；评分/题材/简介/主演从同 album 最全的一季继承（热度等季专属数据不抄）。
// 标题命中的剧补全同族全部季（防缺季），按 id 去重（防重复）。
async function hgEnrichSearch(cfg, recs, idx, keyword, sidxPre) {
var sidx = sidxPre !== undefined ? sidxPre : await hgLoadSeasons(cfg);
var pool = (idx && idx.series) || {};
var coverOf = {}, seasonRecOf = {};
if (sidx) {
for (var sid0 in (sidx.series || {})) { var sr = sidx.series[sid0] || {}; seasonRecOf[sid0] = sr; if (sr.c) coverOf[sid0] = sr.c; }
for (var aid0 in (sidx.albums || {})) ((sidx.albums[aid0] || {}).seasons || []).forEach(function (x) {
if (!seasonRecOf[x.id]) seasonRecOf[x.id] = { t: x.t, e: x.e, c: x.c, album: aid0, season: x.i };
if (x.c) coverOf[x.id] = x.c;
});
}
// 同族最全记录（继承源）
var richestByAlbum = {}, richestByBase = {};
for (var pid in pool) {
var pr = pool[pid] || {};
var score = Object.keys(pr).length + (pr.c ? 5 : 0) + (pr.heat ? 3 : 0);
if (pr.album && (!richestByAlbum[pr.album] || score > richestByAlbum[pr.album]._s)) richestByAlbum[pr.album] = hgMerge(pr, { _s: score });
var base0 = hgSeasonParse(pr.t || "").base;
if (base0 && (!richestByBase[base0] || score > richestByBase[base0]._s)) richestByBase[base0] = hgMerge(pr, { _s: score });
}
// 补全缺季：标题命中的剧，把同 album / 同剧名族的其他季加进来
if (keyword && sidx) {
var have = {};
recs.forEach(function (r) { have[hgStr(r.id || r.series_id)] = true; });
var extra = [];
recs.slice().forEach(function (r) {
if (r._kind === "actor") return;
var title = hgStr(r.t || r.title);
if (!title || title.toLowerCase().indexOf(keyword) < 0) return;
var album = hgStr(r.album || (seasonRecOf[hgStr(r.id)] || {}).album);
var sibs = [];
if (album && sidx.albums && sidx.albums[album]) sibs = sidx.albums[album].seasons.map(function (x) { return x.id; });
else {
var base = hgSeasonParse(title).base;
for (var sid1 in (sidx.series || {})) if (hgSeasonParse((sidx.series[sid1] || {}).t || "").base === base) sibs.push(sid1);
}
sibs.forEach(function (sid2) {
if (have[sid2]) return;
have[sid2] = true;
var sr2 = seasonRecOf[sid2] || {};
extra.push(hgMerge(pool[sid2] || {}, { id: sid2, t: (pool[sid2] || {}).t || sr2.t, c: (pool[sid2] || {}).c || sr2.c, e: (pool[sid2] || {}).e || sr2.e, album: album || sr2.album, season: (pool[sid2] || {}).season || sr2.season, _kind: "series" }));
});
});
recs = recs.concat(extra);
}
// 去重：同 id 留信息最全的
var byKey = {}, order = [];
recs.forEach(function (r) {
var key = (r._kind || "series") + ":" + hgStr(r.id || r.actor_id || r.name || r.t || r.title);
var sc = Object.keys(r).length + ((r.c || r.cover || r.avatar) ? 5 : 0);
if (!byKey[key]) { byKey[key] = { r: r, s: sc }; order.push(key); }
else if (sc > byKey[key].s) byKey[key] = { r: r, s: sc };
});
recs = order.map(function (k) { return byKey[k].r; });
// 逐条补齐海报/集数/信息
recs = recs.map(function (r) {
if (r._kind === "actor") return r;
var id = hgStr(r.id || r.series_id);
var sr3 = seasonRecOf[id] || {};
var out = hgMerge(r, {});
if (!out.c && !out.cover) out.c = coverOf[id] || sr3.c || "";
if (!out.e && sr3.e) out.e = sr3.e;
if (!out.album && sr3.album) out.album = sr3.album;
if (!out.season && sr3.season) out.season = sr3.season;
var sib = (out.album && richestByAlbum[out.album]) || richestByBase[hgSeasonParse(out.t || out.title || "").base];
if (sib) {
if (!out.d && sib.d) out.d = sib.d;
if (!out.tags && sib.tags) out.tags = sib.tags;
if (!out.a && sib.a) out.a = sib.a;
if (!out.rating && sib.rating) out.rating = sib.rating;
if (!out.c && sib.c) out.c = sib.c;
}
var seasonNo = Math.round(hgNum(out.season)) || hgSeasonParse(out.t || out.title || "").season;
if (seasonNo && !out.note) out.note = "第" + seasonNo + "季";
return out;
});
return hgCollapseSearch(recs, sidx, keyword);
}

async function hongguoSearch(params) {
params = params || {};
// v101: 详情点演员 Rex 带 peopleId/title 重调源入口，源入口是收藏/预约/搜索时
// 此前不拦截，全部列表页串成我的收藏。所有入口先拦截演员。
var _awS = await hgActorIntercept(hgCfg(params), params); if (_awS) return _awS;
// v93: 关键词只认 keyword/query。首页大卡打开列表时 Rex 会带入行标题/模块名
// (title="搜剧收藏"/name="夭夭的红果")，旧兜底把它们当剧名搜，无结果只剩
// 「红果数据未就绪」一张卡（mock 复现确认）。行标题混进 keyword 时同样清掉。
var kw = hgStr(params.keyword || params.query || params.hgSearchKeyword || storageGet("hg_search_kw") || "").trim();
if (kw === "搜剧收藏" || kw === "夭夭的红果" || kw === "搜索") kw = "";
if (!kw) { var hot92 = await hongguoChart(Object.assign({}, params, { combo: "all/search", keyword: "" })); if (!hot92.length || hot92[0].id === "hongguo:setup") hot92 = await hongguoChart(Object.assign({}, params, { combo: "all/hot", keyword: "" })); hot92 = hot92.filter(function (x) { return x.id !== "hongguo:setup"; }); var page92 = Math.max(1, parseInt(params.page, 10) || 1); if (page92 > 1) return hot92; return [hgInfoCard("搜剧收藏：在模块设置填剧名", "全部列表页不支持输入。去模块设置「【搜剧时填】剧名」填好，点操作5「搜剧收藏（保存剧名）」，再回来打开「搜剧收藏」，结果长按加入收藏（未上线长按预约）。下面是热搜榜，也可以直接长按收藏。")].concat(hot92); }
return hongguoChart(Object.assign({}, params, { combo: "all/hot", keyword: kw }));
}
async function search(params) { return hongguoSearch(params); }
async function hgAccountPost(cfg, path, payload) {
var url = cfg.workerBase + path + (cfg.bridgeToken ? "?at=" + encodeURIComponent(cfg.bridgeToken) : "");
try {
var res = await Widget.http.post(url, JSON.stringify(payload), { headers: { "User-Agent": UA, "Content-Type": "application/json" } });
var data = res && res.data !== undefined ? res.data : res;
if (typeof data === "string") data = JSON.parse(data);
return data;
} catch (e) {
// Rex http 对非 2xx 直接抛错，错误里只有状态码（如 502）没有服务端 message：
// 尽量从抛错内容里抠出 message，抠不到给人话，绝不把裸 502 抛给用户。
var raw = String(e && e.message || e || "");
var m = raw.match(/"message"\s*:\s*"([^"]+)"/);
if (m) return { ok: false, message: m[1] };
if (/\b502\b|\b503\b|\b504\b/.test(raw)) return { ok: false, message: "红果服务暂时没响应，稍后再试" };
return { ok: false, message: raw || "操作失败，稍后再试" };
}
}
// 红果登录照 LTX 115 形态：模块设置 globalActions 点操作走流程，
// 登录态由操作回写 globalParams.hgSession（自动填写），首页行与模块共享同一登录态。
function hgSessionOf(params) {
var sess = hgStr((params && params.hgSession) || "").trim() || storageGet("hg_session") || "";
if (sess) storageSet("hg_session", sess);
return sess;
}
async function hgSendCode(params) {
params = params || {}; var cfg = hgCfg(params);
var phone = hgStr(params.hgPhone || params.phone || "").trim();
if (!/^1\d{10}$/.test(phone)) return { message: "先在模块设置「红果手机号」填手机号，再点操作1发送验证码" };
try {
var sent = await hgAccountPost(cfg, "/account/login/send", { phone: phone });
if (!sent || !sent.ok) return { message: "验证码发送失败：" + ((sent && sent.message) || "稍后再试") };
storageSet("hg_pending", sent.pending);
return { message: "验证码已发送到 " + sent.masked + "。在模块设置「红果短信验证码」填入后，点操作2「红果验证码登录」", globalParams: { hgPending: sent.pending, hgPhone: phone } };
} catch (e) { return { message: "发送失败：" + String(e && e.message || e) }; }
}
async function hgVerifyLogin(params) {
params = params || {}; var cfg = hgCfg(params);
var phone = hgStr(params.hgPhone || params.phone || "").trim();
var code = hgStr(params.hgSmsCode || params.smsCode || "").trim();
if (!/^1\d{10}$/.test(phone)) return { message: "先填手机号，点操作1发送验证码" };
if (!code) return { message: "先在模块设置「红果短信验证码」填收到的验证码，再点操作2" };
try {
var logged = await hgAccountPost(cfg, "/account/login/verify", { code: code, pending: hgStr(params.hgPending || "") || storageGet("hg_pending") || "", phone: phone });
if (!logged || !logged.ok) return { message: "登录失败：" + ((logged && logged.message) || "验证码不对或已过期，重新点操作1") };
storageSet("hg_session", logged.session); storageSet("hg_pending", "");
return { message: "红果登录成功" + (logged.nickname ? "（" + logged.nickname + "）" : "") + "。短剧首页「我的收藏」行同步显示收藏", globalParams: { hgSession: logged.session, hgPending: "", hgSmsCode: "" }, refresh: true };
} catch (e) { return { message: "登录失败：" + String(e && e.message || e) }; }
}
async function hgLoginStatus(params) {
return { message: hgSessionOf(params || {}) ? "红果已登录，短剧首页「我的收藏」行同步显示。退出点操作4" : "红果未登录：填手机号点操作1发送验证码，填验证码点操作2登录" };
}
async function hgLogout(params) {
var cfg = hgCfg(params || {});
try { await hgAccountPost(cfg, "/account/logout", {}); } catch (e) {}
storageSet("hg_session", ""); storageSet("hg_pending", "");
return { message: "已退出红果登录", globalParams: { hgSession: "", hgPending: "", hgSmsCode: "" }, refresh: true };
}
async function hgSaveSearch(params) {
params = params || {};
var kw = hgStr(params.hgSearchKeyword || "").trim();
if (!kw) return { message: "先在模块设置「【搜剧时填】剧名」填剧名，再点操作5" };
storageSet("hg_search_kw", kw);
return { message: "已保存剧名「" + kw + "」。返回打开第一个入口「搜剧收藏」，结果长按加入收藏（未上线长按预约）", globalParams: { hgSearchKeyword: kw }, refresh: true };
}
async function hgClearSearch(params) {
storageSet("hg_search_kw", "");
return { message: "已清除搜剧剧名，「搜剧收藏」恢复热搜榜", globalParams: { hgSearchKeyword: "" }, refresh: true };
}
async function hongguoLogin(params) {
params = params || {};
var _awL = await hgActorIntercept(hgCfg(params), params); if (_awL) return _awL;
var card = function (title, text) { return [hgInfoCard(title, text)]; };
if (hgSessionOf(params)) return card("红果已登录", "去「我的」看收藏、「预约」看新剧预约/我的预约，短剧首页「我的收藏」行同步显示。退出：模块设置点操作4「红果退出登录」。");
return card("红果登录（模块设置里操作）", "像 115 登录一样在模块设置走流程：1）填「红果手机号」，点操作1「红果发送验证码」；2）填「红果短信验证码」，点操作2「红果验证码登录」。登录后首页收藏行同步显示。");
}
async function hongguoMineImpl(params) {
params = params || {};
var cfg = hgCfg(params);
var _awM = await hgActorIntercept(cfg, params); if (_awM) return _awM;
var page = Math.max(1, parseInt(params.page, 10) || 1);
var card = function (title, text) { return page > 1 ? [] : [hgInfoCard(title, text)]; };
var session = hgSessionOf(params);
var resP = hgRefreshResSet(cfg, params);
var url = cfg.workerBase + "/account/favorites?at=" + encodeURIComponent(cfg.bridgeToken || "") + (session ? "&session=" + encodeURIComponent(session) : "");
var fetchFav = async function () { var d = await httpGet(url, { headers: { "User-Agent": UA } }); if (typeof d === "string") d = JSON.parse(d); return d; };
var toFavRecs = function (items) { return items.map(function (x) { var pub = hgStr(x.publishAt || x.publish_at || x.onlineTime || x.releaseTime || ""); return { id: hgStr(x.id || x.series_id), t: hgStr(x.title || x.t), c: hgStr(x.cover || x.c), e: hgNum(x.episodeCount || x.e), d: hgStr(x.description || x.d), bookType: Number(x.bookType || x.book_type || 2), progress: x.progress || null, publish: pub, date: pub, itemId: hgStr(x.itemId || ""), seriesId: hgStr(x.id || x.series_id), isOnline: x.isOnline, reserved: !!x.reserved, _board: "mine", _kind: "series" }; }).filter(function (x) { return x.id && x.t; }); };
var cachedFav = hgCacheRecsChunked("hg_fav_list");
// v90：旧逻辑有缓存就秒回、后台更新——后台 promise 在列表返回后常被
// Rex 挂起/杀掉，缓存永远停在旧值（红果 App 里加的收藏一直不显示，
// 3 部只显示 1 部）。只在缓存 60 秒内新鲜（刚长按收藏/取消写入）时秒回，
// 其余情况等云端全量再渲染；拉取失败才回退旧缓存。
var favCacheAge = Date.now() - Number(storageGet("hg_fav_list_at") || 0);
if (cachedFav && favCacheAge >= 0 && favCacheAge < 60000) {
fetchFav().then(function (d) { if (d && Array.isArray(d.items)) { hgSaveRecsChunked("hg_fav_list", toFavRecs(d.items));
if (page === 1) { var fs = {}; d.items.forEach(function (x) { var fid = hgStr(x.id || x.series_id); if (fid) fs[fid] = 1; (x.ids || []).forEach(function (v) { var vv = hgStr(v); if (vv) fs[vv] = 1; }); }); HG_FAV_SET = fs; HG_FAV_SET_AT = Date.now(); hgSaveIdSet("hg_fav_ids", fs); storageSet("hg_fav_ids_at", String(HG_FAV_SET_AT)); } } }).catch(function () {});
var recsC = cachedFav.slice(); hgMarkReserved(recsC);
return recsC.slice((page - 1) * HG_PAGE_SIZE, page * HG_PAGE_SIZE).map(function (m, i) { return hgItem(m, (page - 1) * HG_PAGE_SIZE + i + 1, false, !!params.home); });
}
try {
var favFetchP = fetchFav();
favFetchP.then(function (d) { if (d && Array.isArray(d.items) && d.items.length) hgSaveRecsChunked("hg_fav_list", toFavRecs(d.items)); }).catch(function () {});
var data = await favFetchP;
if (typeof data === "string") data = JSON.parse(data);
if (data && Array.isArray(data.items)) {
if (data.session) storageSet("hg_session", data.session);
if (page === 1) { var fset = {}; data.items.forEach(function (x) { var fid = hgStr(x.id || x.series_id); if (fid) fset[fid] = 1; (x.ids || []).forEach(function (v) { var vv = hgStr(v); if (vv) fset[vv] = 1; }); }); HG_FAV_SET = fset; HG_FAV_SET_AT = Date.now(); hgSaveIdSet("hg_fav_ids", fset); storageSet("hg_fav_ids_at", String(HG_FAV_SET_AT)); }
if (!data.items.length) { hgClearRecsChunked("hg_fav_list"); return card("收藏是空的", "去红果 App 收藏几部再回来刷新。"); }
resP.catch(function () {}); // 预约集后台更新，不阻塞收藏行
var recs = toFavRecs(data.items); hgSaveRecsChunked("hg_fav_list", recs);
hgMarkReserved(recs);
return recs.slice((page - 1) * HG_PAGE_SIZE, page * HG_PAGE_SIZE).map(function (m, i) { return hgItem(m, (page - 1) * HG_PAGE_SIZE + i + 1, false, !!params.home); });
}
if (data && data.error === "NOT_LOGGED_IN") return card("未登录红果（点开看说明）", "在模块设置里登录：填手机号点操作1发送验证码，填验证码点操作2登录。登录后这里和短剧首页「我的收藏」行同步显示你的收藏。");
throw new Error((data && data.message) || "未登录");
} catch (e) {
if (cachedFav && cachedFav.length) { var recsF = cachedFav.slice(); hgMarkReserved(recsF); return recsF.slice((page - 1) * HG_PAGE_SIZE, page * HG_PAGE_SIZE).map(function (m, i) { return hgItem(m, (page - 1) * HG_PAGE_SIZE + i + 1, false, !!params.home); }); }
return card("我的收藏加载失败", String(e && e.message || e) + "。登录态失效时在模块设置重新登录（操作1、2）。");
}
}

async function hongguoToggleReservation(params) {
params = params || {};
var cfg = hgCfg(params);
var id = hgStr(params.itemId || params.id || "").replace(/^hongguo2?:/, "").split(":")[0];
if (!/^\d+$/.test(id)) return { message: "这条不是红果短剧，无法预约" };
var session = hgSessionOf(params);
var set = hgIdSet("hg_res_ids");
var rawR = null; try { rawR = JSON.parse(storageGet("hongguoItem:" + id) || "null"); } catch (e) {}
// 预约写入要用预约 item_id；条目 id 是 series id 时从存储里取 itemId（Worker v13 起分开下发）。
var itemId = rawR && /^\d+$/.test(hgStr(rawR.itemId || "")) ? hgStr(rawR.itemId) : id;
var reserve = !(set[id] || set[itemId]);
try {
var cur = await httpGet(cfg.workerBase + "/account/reservations?mode=mine&at=" + encodeURIComponent(cfg.bridgeToken || "") + (session ? "&session=" + encodeURIComponent(session) : ""), { headers: { "User-Agent": UA } });
if (typeof cur === "string") cur = JSON.parse(cur);
if (cur && Array.isArray(cur.items)) { var s2 = {}; cur.items.forEach(function (x) { [x.id, x.itemId].concat(x.ids || []).forEach(function (v) { var vv = hgStr(v); if (vv) s2[vv] = 1; }); }); set = s2; hgSaveResSet(set); HG_RES_MINE = cur.items.map(hgResRec).filter(function (x) { return x.id && x.t; }); try { storageSet("hg_res_mine_items", JSON.stringify(HG_RES_MINE)); } catch (e) {} reserve = !(set[id] || set[itemId]); }
} catch (e0) {}
try {
var data = await hgAccountPost(cfg, "/account/reservation", { session: session, id: itemId, seriesId: id, reserve: reserve });
if (!data || !data.ok) return { message: (data && data.message) || "预约操作失败，稍后再试" };
if (reserve) { set[id] = 1; set[itemId] = 1; } else { delete set[id]; delete set[itemId]; }
hgSaveResSet(set);
// 同步我的预约条目缓存：加入后即将上线行靠它合并回显示，取消后靠它移除。
var mineRecs = hgResMineRecs().filter(function (r) { return r.id !== id && r.itemId !== itemId && r.id !== itemId; });
if (reserve && rawR) { var nr = hgResRec(rawR); if (!nr.id) nr.id = id; if (!nr.itemId) nr.itemId = itemId; nr.reserved = true; if (nr.t) mineRecs.push(nr); }
HG_RES_MINE = mineRecs;
try { storageSet("hg_res_mine_items", JSON.stringify(mineRecs)); } catch (e) {}
// v74: 始终 refresh 更新角标。即将上线缓存若只剩极少条目（疑似只存了已预约
// 条目），取消后会整行变空——作废该缓存，重拉时重新取 mode=new 全量。
try { storageSet("hg_res_list_mine_n", "0"); } catch (e) {} // v75: 预约变更后我的预约旧缓存作废，下次直拉云端
var cachedNew2 = hgCacheRecsChunked("hg_res_list_new");
if (!cachedNew2 || cachedNew2.length < 5) { try { storageSet("hg_res_list_new_n", "0"); } catch (e) {} }
return { message: data.message || (reserve ? "已加入我的预约" : "已取消预约"), refresh: true };
} catch (e) {
return { message: "预约操作失败：" + String(e && e.message || e) };
}
}
async function hongguoReservationsImpl(params) {
params = params || {};
var cfg = hgCfg(params);
var _awR = await hgActorIntercept(cfg, params); if (_awR) return _awR;
var mode = hgStr(params.board || "new") === "mine" ? "mine" : "new";
var page = Math.max(1, parseInt(params.page, 10) || 1);
var card = function (title, text) { return page > 1 ? [] : [hgInfoCard(title, text)]; };
// 即将上线行 refresh 重拉空白根因：mode=new 接口慢（实测约 10 秒、186 条），
// Rex 等数据期间整行白卡转圈。5 分钟内有缓存先秒回缓存（预约标记用最新
// hg_res_ids 当场重标，刚加入/取消的也准），后台再更新缓存。
var cacheKey = "hg_res_list_" + mode, cacheAtKey = cacheKey + "_at";
var cachedRecs = hgCacheRecsChunked(cacheKey);
// v74: 缓存为空/极少（mode=new 正常约186条，只剩已预约几条属坏缓存）视为无缓存，
// 重新拉 mode=new 全量；mine 为空也必须显示全部未上线剧，已预约只是角标。
if (mode === "new" && Array.isArray(cachedRecs) && cachedRecs.length < 5) cachedRecs = null;
// v84: 缓存 note 是缓存时算死的，跨时段后全变「已上线」；现算 note，并按
// 上线时间过滤：已上线保留 5 分钟（用户定，短剧上线量大），超过的剔除。缓存太旧或头部全已过期
// 时不秒回旧缓存，先拉新数据（失败再回退过滤后的缓存），避免整行全是
// 已上线甚至被 Rex 隐藏。
var HG_RES_KEEP_MS = 5 * 60 * 1000;
var hgResWindow = function (recs) { var cut = Date.now() - HG_RES_KEEP_MS; return (recs || []).filter(function (r) { var ts = hgPublishTs(r.publish || r.date); if (ts) r.note = hgOnlineText(r.publish || r.date) || r.note; return !ts || ts >= cut; }); };
var cacheAge = Date.now() - Number(storageGet(cacheAtKey) || 0);
var headStale = Array.isArray(cachedRecs) && cachedRecs.length && cachedRecs.slice(0, HG_PAGE_SIZE).every(function (r) { var ts = hgPublishTs(r.publish || r.date); return ts && ts < Date.now() - HG_RES_KEEP_MS; });
var cacheFresh = mode === "new" && Array.isArray(cachedRecs) && cachedRecs.length && cacheAge < 5 * 60 * 1000 && !headStale; // v75: 我的预约不靠缓存判定空/有，直拉云端 mode=mine 为准
var fetchList = async function () {
var session = hgSessionOf(params);
var url = cfg.workerBase + "/account/reservations?mode=" + mode + "&at=" + encodeURIComponent(cfg.bridgeToken || "") + (session ? "&session=" + encodeURIComponent(session) : "");
var data = await httpGet(url, { headers: { "User-Agent": UA } });
if (typeof data === "string") data = JSON.parse(data);
return data;
};
var toRecs = function (data) { return data.items.map(hgResRec).filter(function (x) { return x.id && x.t; }); };
var finishRecs = function (recs) { if (mode === "new") return hgMergeMineIntoNew(hgResWindow(recs)); recs.forEach(function (r) { r.reserved = true; }); return recs; }; // v75: mode=mine 条目本身即已预约，不用可能过期的预约集重标过滤
var saveCache = function (recs) { if (mode === "new" && (!recs || recs.length < 5)) return; hgSaveRecsChunked(cacheKey, recs); }; // v74: 坏/空列表不写缓存毒化后续
try {
if (cacheFresh) {
Promise.all([fetchList(), hgRefreshResSet(cfg, params, true)]).then(function (r) { if (r[0] && Array.isArray(r[0].items) && r[0].items.length) saveCache(finishRecs(toRecs(r[0]))); }).catch(function () {});
var recs0 = finishRecs(cachedRecs.slice());
if (mode === "mine") recs0 = recs0.filter(function (r) { return r.reserved; });
if (recs0.length) return recs0.slice((page - 1) * HG_PAGE_SIZE, page * HG_PAGE_SIZE).map(function (m, i) { return hgItem(m, (page - 1) * HG_PAGE_SIZE + i + 1, false, !!params.home); });
// 缓存过滤后为空：不返回空，落到下面重新拉全量
}
var data;
if (mode === "mine") { data = await fetchList(); }
else { var bothP = Promise.all([fetchList(), hgRefreshResSet(cfg, params, true).catch(function () { return null; })]); data = bothP && (await bothP)[0]; }
if (data && Array.isArray(data.items)) {
if (data.session) storageSet("hg_session", data.session);
var recs = finishRecs(toRecs(data));
if (mode === "new" && Array.isArray(cachedRecs)) { var seen84 = {}; recs.forEach(function (r) { seen84[r.id] = 1; }); hgResWindow(cachedRecs.slice()).forEach(function (r) { if (!seen84[r.id]) { recs.push(r); seen84[r.id] = 1; } }); recs = finishRecs(recs); }
if (mode === "mine") { var mset = {}; data.items.forEach(function (x) { [x.id, x.itemId].concat(x.ids || []).forEach(function (v) { var vv = hgStr(v); if (vv) mset[vv] = 1; }); }); hgSaveResSet(mset); HG_RES_MINE = recs.slice(); try { storageSet("hg_res_mine_items", JSON.stringify(HG_RES_MINE)); } catch (e) {} if (!recs.length) { try { storageSet("hg_res_list_mine_n", "0"); } catch (e) {} } }
if (!recs.length) return card(mode === "mine" ? "暂无预约" : "暂无新剧预约", mode === "mine" ? "去新剧预约里添加：切到「新剧预约」长按加入预约。" : "稍后再来看看。");
saveCache(recs);
return recs.slice((page - 1) * HG_PAGE_SIZE, page * HG_PAGE_SIZE).map(function (m, i) { return hgItem(m, (page - 1) * HG_PAGE_SIZE + i + 1, false, !!params.home); });
}
if (data && data.error === "NOT_LOGGED_IN") return card("未登录红果（点开看说明）", "在模块设置里登录：填手机号点操作1发送验证码，填验证码点操作2登录。登录后新剧预约可长按加入我的预约。");
throw new Error((data && data.message) || "未登录");
} catch (e) {
if (Array.isArray(cachedRecs) && cachedRecs.length) {
var recs1 = finishRecs(hgResWindow(cachedRecs.slice())); // v75 mine 缓存条目本身即已预约，finishRecs 不再过滤
if (!recs1.length) return card("即将上线加载中", "新剧预约数据拉取超时，下拉刷新再试。");
return recs1.slice((page - 1) * HG_PAGE_SIZE, page * HG_PAGE_SIZE).map(function (m, i) { return hgItem(m, (page - 1) * HG_PAGE_SIZE + i + 1, false, !!params.home); });
}
return card("预约加载失败", String(e && e.message || e) + "。登录态失效时在模块设置重新登录（操作1、2）。");
}
}

// v96 点人物出他的剧：官方 actor-works 优先（userId 来自详情存储或演员榜索引），
// 快照名字匹配兜底。Rex 点 peoples/人物卡不一定调 musicArtists（LTX 真机证实会
// 带 peopleId/keyword/title 重调源入口），各入口先拦截演员名。
async function hgActorWorks(cfg, rawName) {
var name = hgStr(rawName).replace(/^hongguo-actor:/, "").trim();
try { name = decodeURIComponent(name); } catch (e) {}
if (!name) return null;
var stored = null;
try { stored = JSON.parse(storageGet("hongguoActor:" + name) || "null"); } catch (e) {}
var userId = /^\d+$/.test(name) ? name : (stored && (stored.userId || stored.user_id) ? hgStr(stored.userId || stored.user_id) : "");
var idx = null, actorRec = null;
idx = await hgLoadSearch(cfg); var found = hgFindActor(idx, name);
if (found) { actorRec = found; if (!userId) userId = hgStr(found.user_id || found.userId || ""); }
// v110: 首页人物卡绑 keyword=人名，模板取返回列表里的人物条目画圆头像+名字+数据；
// 此前只返回作品列表，模板只能拿第一部剧当人物，显示不对。实时演员榜补
// 头像/人气/作品数（Worker 10 分钟缓存），失败用快照/详情存储兜底。
if (!hgWorkerIsPlaceholder(cfg)) {
try {
var adata2 = await httpGet(cfg.workerBase + "/account/actors?board=actor&at=" + encodeURIComponent(cfg.bridgeToken || ""), { headers: { "User-Agent": UA } });
if (typeof adata2 === "string") adata2 = JSON.parse(adata2);
var aitems2 = (adata2 && adata2.items) || [];
for (var ai2 = 0; ai2 < aitems2.length; ai2++) if (hgStr(aitems2[ai2].name) === name || (userId && hgStr(aitems2[ai2].user_id) === userId)) { actorRec = aitems2[ai2]; if (!userId) userId = hgStr(aitems2[ai2].user_id || ""); break; }
} catch (e) {}
}
if (!actorRec && stored && stored.name) actorRec = { name: stored.name, avatar: stored.avatar || "", score: stored.score || "", details: stored.details || [], intro: stored.intro || "" };
var official = [];
if (userId && /^\d+$/.test(userId) && !hgWorkerIsPlaceholder(cfg)) {
try {
var wurl = cfg.workerBase + "/account/actor-works?user_id=" + encodeURIComponent(userId) + "&at=" + encodeURIComponent(cfg.bridgeToken || "");
var wdata = await httpGet(wurl, { headers: { "User-Agent": UA } });
if (typeof wdata === "string") wdata = JSON.parse(wdata);
if (wdata && wdata.ok && Array.isArray(wdata.items)) official = wdata.items;
} catch (e) {}
}
// v99: 官方全量 + 快照名字匹配取并集去重，任一来源缺的剧都补上
var snap = idx ? hgActorFilms(idx, name, stored && stored.intro) : [];
var seen = {}, out = [];
official.forEach(function (x) {
var sid = hgStr(x.seriesId); if (!sid || seen[sid]) return; seen[sid] = 1;
out.push(hgItem({ id: sid, t: hgStr(x.title), c: hgStr(x.coverUrl), e: hgNum(x.episodeCount), d: hgStr(x.description), heat: x.heat || "", tags: (x.tags || []).filter(function (t) { return !/^\d+集$/.test(t); }), _board: "works", _kind: "series" }, out.length + 1));
});
snap.forEach(function (it) {
var sid = hgStr(it.id).replace(/^hongguo:/, ""); if (!sid || seen[sid]) return; seen[sid] = 1;
it.rank = out.length + 1; out.push(it);
});
if (out.length && actorRec && hgStr(actorRec.name)) out.unshift(hgItem(Object.assign({}, actorRec, { _kind: "actor" }), 0));
return out.length ? out : null;
}
async function loadActorFilms(params) {
params = params || {};
var cfg = hgCfg(params);
var name = hgStr(params.peopleId || params.personId || params.actor || params.id || params.title || params.name || params.keyword || "").trim();
if (params.section === "profile" && name) {
var stored = null; try { stored = JSON.parse(storageGet("hongguoActor:" + name) || "null"); } catch (e) {}
return [{ id: name, type: "person", mediaType: "person", title: name, avatar: hgStr(stored && stored.avatar), description: hgStr(stored && stored.intro) }];
}
var works = await hgActorWorks(cfg, name);
if (!works) return [hgInfoCard("暂无该演员作品", "换个演员再试。")];
var pg2 = Math.max(1, parseInt(params.page, 10) || 1);
return works.slice((pg2 - 1) * HG_PAGE_SIZE, pg2 * HG_PAGE_SIZE);
}
async function hgActorIntercept(cfg, params) {
var raw = hgStr(params.peopleId || params.personId || params.actor || "").trim();
// v100: title 只在确为已知演员名时拦截。详情点演员时 Rex 可能带剧名 title 重调源入口，
    // 盲目拦截会让不同演员都落到同一榜单列表。
    if (!raw && params.title && (params.board || params.combo || params.category)) {
    var tname = hgStr(params.title).trim();
    if (["我的收藏","我的预约","新剧预约","即将上线","搜剧收藏","我的","预约","人物","全部","系列剧","漫剧","真人剧","AI剧","登录红果","夭夭的红果"].indexOf(tname) >= 0) tname = "";
    var tst = null; try { tst = JSON.parse(storageGet("hongguoActor:" + tname) || "null"); } catch (e) {}
    if (tname && (tst || params.board === "actor" || params.board === "fans")) raw = tname;
    else if (tname) { var tidx = await hgLoadSearch(cfg); if (hgFindActor(tidx, tname)) raw = tname; }
    }
// v99: 首页人物卡绑 keyword=人名+board=actor，此前落到快照关键词搜索只出榜单里的剧，筛选不全。
// keyword 精确等于演员名（或带演员榜 board）时走官方演员作品全量。
if (!raw && params.keyword) {
var kw = hgStr(params.keyword).trim();
if (kw && (params.board === "actor" || params.board === "fans" || hgStr(params.combo).indexOf("role/") === 0)) raw = kw;
else if (kw) {
var st = null; try { st = JSON.parse(storageGet("hongguoActor:" + kw) || "null"); } catch (e) {}
if (st) raw = kw;
else { var idx2 = await hgLoadSearch(cfg); if (hgFindActor(idx2, kw)) raw = kw; }
}
}
if (!raw) return null;
var works = await hgActorWorks(cfg, raw);
if (!works) return null;
// 全部列表页按 page 分页（每页20），下拉继续加载全量，不一次塞几十条被截断
var pg = Math.max(1, parseInt(params.page, 10) || 1);
return works.slice((pg - 1) * HG_PAGE_SIZE, pg * HG_PAGE_SIZE);
}
async function hongguoChartImpl(params) {
params = params || {};
var cfg = hgCfg(params);
var actorWorks = await hgActorIntercept(cfg, params); if (actorWorks) return actorWorks;
var favP = Promise.all([hgRefreshFavSet(cfg, params), hgRefreshResSet(cfg, params)]); // 与榜单数据并行，不串行阻塞行重拉
var combo = hgCanonCombo(params.combo || ((params.category || "all") + "/" + (params.board || "hot")));
var page = Math.max(1, parseInt(params.page, 10) || 1);
var keyword = hgStr(params.keyword || params.query || "").trim().toLowerCase();
if (keyword) {
var both = await Promise.all([hgLoadSearch(cfg), hgLoadSeasons(cfg)]);
var idx = both[0], sidxPre = both[1];
if (!idx) return page > 1 ? [] : [hgSetupCard(cfg, combo, hgSetupText(cfg, combo, null))];
var found = [];
var pool = idx.series || {};
for (var id in pool) {
var rec = pool[id] || {};
var hay = (hgStr(rec.t || rec.title) + " " + (Array.isArray(rec.tags) ? rec.tags.join(" ") : hgStr(rec.tags)) + " " + (Array.isArray(rec.a) ? rec.a.join(" ") : hgStr(rec.a))).toLowerCase();
if (hay.indexOf(keyword) >= 0) found.push(hgMerge(rec, { id: id, _kind: "series" }));
}
(idx.actors || []).forEach(function (a) {
if (hgStr(a.name).toLowerCase().indexOf(keyword) >= 0) found.push(a);
});
found = await hgEnrichSearch(cfg, found, idx, keyword, sidxPre);
// v104 官方搜索实时合并：快照滞后的新季（集数0/旧id下架）用实时 id+集数覆盖，缺的补入
try {
var liveHits = await hgWorkerSearch(cfg, params.keyword || params.query || keyword);
liveHits.forEach(function (h) {
var ht = hgStr(h.title || h.t); if (!ht || ht.toLowerCase().indexOf(keyword) < 0) return;
var hSeason = hgSeasonParse(ht).season, hBase = hgSeasonParse(ht).base, matched = null;
found.forEach(function (r) { var rt = hgStr(r.t || r.title); if (hgSeasonParse(rt).base === hBase && hgSeasonParse(rt).season === hSeason) matched = r; });
var rec = { id: hgStr(h.id), t: ht, c: hgStr(h.coverUrl || h.c), e: hgNum(h.episodeCount || h.e), d: hgStr(h.description || h.d), season: hSeason, _kind: "series" };
if (rec.e > 0) rec.right = "全" + rec.e + "集";
if (matched) { if (rec.id) matched.id = rec.id; if (rec.e) { matched.e = rec.e; matched.right = rec.right; } if (rec.c && !matched.c) matched.c = rec.c; }
else if (rec.id) found.push(rec);
});
} catch (e) {}
found.sort(function (x, y) {
var xn = hgNormalize(x), yn = hgNormalize(y);
var xt = (x._exact || xn.title.toLowerCase() === keyword) ? 0 : 1;
var yt = (y._exact || yn.title.toLowerCase() === keyword) ? 0 : 1;
if (xt !== yt) return xt - yt;
var xb = hgSeasonParse(xn.title).base, yb = hgSeasonParse(yn.title).base;
if (xb && xb === yb) return (xn.season || hgSeasonParse(xn.title).season) - (yn.season || hgSeasonParse(yn.title).season);
return hgNum(yn.raw.heat) - hgNum(xn.raw.heat);
});
if (!found.length) return page > 1 ? [] : [hgSetupCard(cfg, combo, "没有搜到「" + params.keyword + "」，换个关键词再试。")];
var slice = await hgFillPublish(cfg, found.slice((page - 1) * HG_PAGE_SIZE, page * HG_PAGE_SIZE));
slice.forEach(function (r) { if (r && !r._board) r._board = "find"; });
favP.catch(function () {}); return slice.map(function (m, i) { return hgSearchItem(m, (page - 1) * HG_PAGE_SIZE + i + 1); }).filter(function (it) { return it.title; });
}
// v97 人物榜实时：Worker 官方 shortRank 现拉（10 分钟缓存），失败回退快照分页。
if ((combo === "role/actor" || combo === "role/fans" || combo === "role/annual" || combo === "role/character") && !hgWorkerIsPlaceholder(cfg)) {
try {
var aurl = cfg.workerBase + "/account/actors?board=" + ((combo === "role/fans" || combo === "role/character") ? "fans" : "actor") + "&at=" + encodeURIComponent(cfg.bridgeToken || "");
var adata = await httpGet(aurl, { headers: { "User-Agent": UA }, __timeoutMs: 8000 });
if (typeof adata === "string") adata = JSON.parse(adata);
if (adata && adata.ok && Array.isArray(adata.items) && adata.items.length) {
var aitems = adata.items.slice((page - 1) * HG_PAGE_SIZE, page * HG_PAGE_SIZE).map(function (m, i) { return hgItem(m, (page - 1) * HG_PAGE_SIZE + i + 1, false, !!params.home); }).filter(function (it) { return it.title; });
if (page === 1 && combo === "role/annual") aitems.unshift(hgInfoCard("年度大赏接口未开放", "红果App年度大赏女/男演员榜是活动榜，官方接口匿名和登录态都不下发，activityId无公开来源。下面是最接近的实时演员剧星榜，不是年度榜。"));
if (page === 1 && combo === "role/character") aitems.unshift(hgInfoCard("角色星光榜接口未开放", "红果App角色星光榜排的是剧中角色，官方接口匿名和登录态都不下发。下面是最接近的实时演员星光榜，不是角色榜。"));
if (aitems.length) return aitems;
// 实时榜本页为空（旧 Worker 只回第一页）时落到快照分页继续拉，不截断下滑

}
} catch (e) {}
}
var chartKey = "hg_chart_" + combo.replace("/", "-") + "_" + page;
favP.catch(function () {}); // 收藏/预约状态集后台更新，菜单标题靠本地集，不阻塞榜单
var data = await hgLoadPage(cfg, combo, page);
if (data && Array.isArray(data.items) && data.items.length) hgSaveRecsChunked(chartKey, data.items);
var boardKey109 = combo === "calendar/today" ? "calendar" : combo.split("/").pop();
if (!data) {
var cachedChart = hgCacheRecsChunked(chartKey);
if (cachedChart) { cachedChart.forEach(function (r) { r._board = boardKey109; }); return (await hgFillPublish(cfg, cachedChart)).map(function (m, i) { return hgItem(m, (page - 1) * HG_PAGE_SIZE + i + 1, false, !!params.home); }).filter(function (it) { return it.title; }); }
}
var snapItems = (data && data.items) || [];
// v100: 快照本页不足20（到底或推荐榜快照只有20）时走 Worker 实时榜单全量续拉，下滑继续获取
var comboDef = HG_COMBO_MAP[combo];
if ((snapItems.length < HG_PAGE_SIZE || combo.indexOf("/recommend") > 0) && comboDef && comboDef[2] && combo.indexOf("role/") !== 0 && !hgWorkerIsPlaceholder(cfg)) {
try {
var bcache = __hgBoardCache[combo];
var bdata = bcache && Date.now() - bcache.at < 600000 ? bcache.data : null;
if (!bdata) {
var burl = cfg.workerBase + "/account/board?content=" + encodeURIComponent(comboDef[2]) + "&board=" + encodeURIComponent(comboDef[3]) + "&at=" + encodeURIComponent(cfg.bridgeToken || "");
bdata = await httpGet(burl, { headers: { "User-Agent": UA }, __timeoutMs: 15000 });
if (typeof bdata === "string") bdata = JSON.parse(bdata);
if (bdata && bdata.ok) __hgBoardCache[combo] = { at: Date.now(), data: bdata };
}
if (bdata && bdata.ok && Array.isArray(bdata.items) && bdata.items.length > (page - 1) * HG_PAGE_SIZE) {
var bidx = await hgLoadSearch(cfg);
var liveSlice = bdata.items.slice((page - 1) * HG_PAGE_SIZE, page * HG_PAGE_SIZE).map(function (m) {
var rec = bidx && bidx.series ? bidx.series[m.id] : null;
// v109: 实时榜官方指标 scoreText 必须保留——此前合并搜索索引时被丢弃，
// 推荐行等只剩通用热度/收藏/点赞，和其他行看起来一样
var out109 = rec ? hgMerge(rec, { id: m.id, _kind: "series" }) : hgMerge(m, {});
if (m.scoreText) out109.scoreText = m.scoreText;
if (m.t && !out109.t) out109.t = m.t;
if (m.c && !out109.c) out109.c = m.c;
if (m.e && !out109.e) out109.e = m.e;
out109._board = boardKey109;
return out109;
});
if (liveSlice.length >= snapItems.length) return (await hgFillPublish(cfg, liveSlice)).map(function (m, i) { return hgItem(m, (page - 1) * HG_PAGE_SIZE + i + 1, false, !!params.home); }).filter(function (it) { return it.title; });
}
} catch (e) {}
}
if (!data) return page > 1 ? [] : [hgSetupCard(cfg, combo, hgSetupText(cfg, combo, null))];
if (page === 1) { try { hgLoadSearch(cfg); hgLoadSeasons(cfg); } catch (e) {} }
snapItems.forEach(function (r) { r._board = boardKey109; });
return (await hgFillPublish(cfg, snapItems)).map(function (m, i) {
return hgItem(m, (page - 1) * HG_PAGE_SIZE + i + 1, false, !!params.home);
}).filter(function (it) { return it.title; });
}


// 红果分类子模块入口：分类固定，榜单作二级筛选（board 参数）；新剧日历归「全部」。

async function hongguoMine(params) { return hgGuard("hongguoMine", params, hongguoMineImpl); }
async function hongguoReservations(params) { return hgGuard("hongguoReservations", params, hongguoReservationsImpl); }
async function hongguoChart(params) { return hgGuard("hongguoChart", params, hongguoChartImpl); }
async function hgCategoryChart(category, params) { return hgGuard("hongguo:" + category, params, function (p) { return hgCategoryChartImpl(category, p); }); }
async function hgCategoryChartImpl(category, params) {
params = params || {};
var board = hgStr(params.board || "").trim();
var combo = (category === "all" && board === "calendar") ? "calendar/today" : category + "/" + (board || "hot");
var p = Object.assign({}, params, { combo: combo });
return hongguoChartImpl(p);
}
async function hongguoAll(params) { return hgCategoryChart("all", params); }
async function hongguoSeries(params) { return hgCategoryChart("series", params); }
async function hongguoComic(params) { return hgCategoryChart("comic", params); }
async function hongguoHuman(params) { return hgCategoryChart("human", params); }
async function hongguoAi(params) { return hgCategoryChart("ai", params); }
async function hongguoRole(params) { return hgCategoryChart("role", params); }

function hgFindInIndex(idx, id) {
if (!idx || !id) return null;
var pool = idx.series || {};
if (pool[id]) return hgMerge(pool[id], { id: id, _kind: "series" });
return null;
}
function hgFindActor(idx, key) {
if (!idx || !key) return null;
var actors = idx.actors || [];
for (var i = 0; i < actors.length; i++) {
var a = actors[i] || {};
if (hgStr(a.actor_id) === key || hgStr(a.user_id) === key || hgStr(a.name) === key) return a;
}
return null;
}
function hgActorFilms(idx, name, intro) {
// 作品来源：search 索引 series 里 a 含该演员，或演员榜 intro 里《剧名》与标题对上；按热度降序
var titles = {}, m, re = /《([^》]+)》/g;
while ((m = re.exec(hgStr(intro)))) titles[m[1]] = true;
var pool = (idx && idx.series) || {}, rows = [];
for (var id in pool) {
var entry = pool[id] || {};
var actors = hgActorsOf(entry);
if (actors.indexOf(name) >= 0 || titles[hgStr(entry.t || entry.title)]) {
rows.push(hgMerge(entry, { id: id, _board: "works", _kind: "series" }));
}
}
// 同 album 其他季一并算该演员作品（如只在第1季标了主演，第2季也要出现）
var albums = {}, have = {};
rows.forEach(function (r) { if (r.album) albums[r.album] = 1; have[r.id] = 1; });
for (var id2 in pool) { var e2 = pool[id2] || {}; if (e2.album && albums[e2.album] && !have[id2]) { rows.push(hgMerge(e2, { id: id2, _board: "works", _kind: "series" })); have[id2] = 1; } }
rows.sort(function (x, y) { return hgNum(y.heat) - hgNum(x.heat); });
return rows.map(function (r, i) { return hgItem(r, i + 1); });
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
link: "hongguo:" + n.id + ":" + e.num,
videoUrl: hgPlayUrl(cfg, n.id, e.num, e.vid),
};
});
}


// 季识别：中文数字/第X季/第X部/尾数字/ plain(第一季) 统一解析，剧名族精确匹配（防前缀误报）
function hgCnNum(t) {
var map = { "一":1,"二":2,"三":3,"四":4,"五":5,"六":6,"七":7,"八":8,"九":9 };
t = hgStr(t).trim();
if (/^\d+$/.test(t)) return parseInt(t, 10);
if (t === "十") return 10;
var m = t.match(/^([一二三四五六七八九])?十([一二三四五六七八九])?$/);
if (m) return (m[1] ? map[m[1]] : 1) * 10 + (m[2] ? map[m[2]] : 0);
var m2 = t.match(/^([一二三四五六七八九])百([一二三四五六七八九])?十?([一二三四五六七八九])?$/);
if (m2) return map[m2[1]] * 100 + (m2[2] ? map[m2[2]] * 10 : 0) + (m2[3] ? map[m2[3]] : 0);
return map[t] || 0;
}
function hgNormBase(s) {
// 族名归一：去标点/空格/全半角差异，逗号标题与无逗号标题互认
return hgStr(s).replace(/[\s，。、；：？！·・\-—_~～:;,.!?'"“”‘’《》【】()（）\[\]]/g, "").toLowerCase();
}
function hgSeasonParse(title) {
var t = hgStr(title).trim();
var m = t.match(/^(.*?)[\s：:·\-—]*第([一二三四五六七八九十百\d]+)[季部].*$/);
if (m && m[1]) return { base: hgNormBase(m[1]), season: hgCnNum(m[2]) };
var m2 = t.match(/^(.*?)[\s：:·\-—]*(\d{1,2})[季部]$/);
if (m2 && m2[1].length >= 2) return { base: hgNormBase(m2[1]), season: parseInt(m2[2], 10) };
var m3 = t.match(/^(.*?[^\d])(\d{1,2})$/);
if (m3 && m3[1].length >= 2) return { base: hgNormBase(m3[1]), season: parseInt(m3[2], 10) };
return { base: hgNormBase(t), season: 1 };
}
function hgCoverExpand(c) {
// seasons.json 瘦身：封面只存 hash，展开回完整 URL（旧数据全 URL 原样返回）
c = hgStr(c);
if (!c || /^https?:/.test(c)) return c;
return "https://p6-novel.byteimg.com/novel-pic/" + c + "~tplv-shrink:640:0.image";
}
var __hgSeasons = null, __hgSeasonsAt = 0, __hgSeasonsUrl = "", __hgSeasonsP = null;
async function hgLoadSeasons(cfg) {
if (__hgSeasons && __hgSeasonsUrl === cfg.snapshotUrl && Date.now() - __hgSeasonsAt < 600000) return __hgSeasons;
if (__hgSeasonsP && __hgSeasonsUrl === cfg.snapshotUrl) return __hgSeasonsP;
__hgSeasonsUrl = cfg.snapshotUrl;
__hgSeasonsP = hgLoadSeasonsInner(cfg);
try { return await __hgSeasonsP; } finally { __hgSeasonsP = null; }
}
async function hgLoadSeasonsInner(cfg) {
// 小体积季索引（约350KB）：详情季切换不再拉 2.4MB search.json，真机易超时/超限导致只剩当前季
if (__hgSeasons && __hgSeasonsUrl === cfg.snapshotUrl && Date.now() - __hgSeasonsAt < 600000) return __hgSeasons;
try {
var data = await hgFetchJson(cfg.snapshotUrl + "seasons.json");
var albums = {}, pool = {};
for (var aid in (data.albums || {})) {
albums[aid] = { seasons: (data.albums[aid] || []).map(function (x) { return { id: x[0], i: x[1], t: x[2], e: x[3], c: hgCoverExpand(x[4] || "") }; }) };
albums[aid].seasons.forEach(function (x) { pool[x.id] = { t: x.t, e: x.e, album: aid, season: x.i, c: x.c }; });
}
for (var key in (data.families || {})) {
(data.families[key] || []).forEach(function (x) {
pool[x[0]] = { t: x[2], e: x[3], album: x[4] || "", season: x[1], c: hgCoverExpand(x[5] || "") };
});
}
var out = { albums: albums, series: pool };
__hgSeasons = out; __hgSeasonsAt = Date.now(); __hgSeasonsUrl = cfg.snapshotUrl;
return out;
} catch (e) { return null; }
}
function hgSeasonItems(sidx, n, seriesId) {
// 返回全部季（含当前季，current 标记），album 关系与剧名族并集，按季号排序去重
var byId = {}, order = [];
function add(id, rec, seasonNo, title, cover, eps) {
id = hgStr(id); if (!id) return;
var ex = byId[id];
var entry = { id: id, rec: rec || {}, season: seasonNo || 0, title: title || "", cover: cover || "", eps: eps || 0 };
if (!ex) { byId[id] = entry; order.push(id); }
else { if (!ex.season && entry.season) ex.season = entry.season; if (!ex.title) ex.title = entry.title; if (!ex.cover) ex.cover = entry.cover; if (!ex.eps) ex.eps = entry.eps; if (!Object.keys(ex.rec).length) ex.rec = entry.rec; }
}
var pool = (sidx && sidx.series) || {};
if (sidx && n.album && sidx.albums && sidx.albums[n.album]) {
(sidx.albums[n.album].seasons || []).forEach(function (x) {
add(x.id, pool[x.id] || {}, Math.round(hgNum(x.i)), x.t, x.c, x.e);
});
}
// 剧名族：当前季 plain/尾数字/第X季 都能反查同族（含第一季 plain 名）
var cur = hgSeasonParse(n.title);
if (cur.base && cur.base.length >= 2) {
for (var sid in pool) {
var rec = pool[sid] || {};
var t2 = hgStr(rec.t || rec.title);
if (!t2) continue;
var p2 = hgSeasonParse(t2);
if (p2.base === cur.base) add(sid, rec, Math.round(hgNum(rec.season)) || p2.season, t2, rec.c, rec.e);
}
}
add(seriesId, n.raw || {}, n.season || cur.season, n.title, n.cover, n.total || n.updated);
var list = order.map(function (id) { return byId[id]; });
// 同季号多 id（重复上架）只留信息最全的一条，当前季必留
var bySeason = {}, dedup = [];
list.sort(function (a, b) { return (a.season || 999) - (b.season || 999); });
list.forEach(function (x) {
if (x.id === seriesId) { dedup.push(x); if (x.season) bySeason[x.season] = x; return; }
if (x.season && bySeason[x.season]) {
var keep = bySeason[x.season];
if (keep.id !== seriesId && Object.keys(x.rec).length > Object.keys(keep.rec).length) {
dedup[dedup.indexOf(keep)] = x; bySeason[x.season] = x;
}
return;
}
dedup.push(x); if (x.season) bySeason[x.season] = x;
});
dedup.sort(function (a, b) { return (a.season || 999) - (b.season || 999); });
return dedup;
}

// 自制详情：只接管 hongguo: / hongguo-actor: 链接；Bangumi 未匹配条目给信息卡；
// 其余（TMDB/豆瓣/IMDb 原生详情）返回 null 不干预，保持原有 4 子模块行为。

async function loadDetail(link) {
link = hgStr(link);
var cfg = hgCfg({});
if (link.indexOf("hongguo-actor:") === 0) {
var akey = link.slice(14);
try { akey = decodeURIComponent(akey); } catch (e) {}
var aidx = await hgLoadSearch(cfg);
var actor = hgFindActor(aidx, akey);
var storedActor = null;
try { storedActor = JSON.parse(storageGet("hongguoActor:" + akey) || "null"); } catch (e) {}
if (storedActor && storedActor.name) actor = { name: storedActor.name, avatar: storedActor.avatar || (actor && actor.avatar) || "", intro: storedActor.intro || (actor && actor.intro) || "", boardTitle: actor && actor.boardTitle, score: actor && actor.score, details: actor && actor.details };
var aname = actor ? hgStr(actor.name) : akey;
// v77 演员作品走官方接口（Worker personWorks），快照名字匹配只作兜底。
var films = null;
if (storedActor && storedActor.userId && !hgWorkerIsPlaceholder(cfg)) {
try {
var wurl = cfg.workerBase + "/account/actor-works?user_id=" + encodeURIComponent(storedActor.userId) + "&at=" + encodeURIComponent(cfg.bridgeToken || "");
var wdata = await httpGet(wurl, { headers: { "User-Agent": UA } });
if (typeof wdata === "string") wdata = JSON.parse(wdata);
if (wdata && wdata.ok && Array.isArray(wdata.items) && wdata.items.length) {
films = wdata.items.map(function (x, i) { return hgItem({ id: hgStr(x.seriesId), t: hgStr(x.title), c: hgStr(x.coverUrl), e: hgNum(x.episodeCount), d: hgStr(x.description), heat: x.heat || "", tags: (x.tags || []).filter(function (t) { return !/^\d+集$/.test(t); }), _kind: "series" }, i + 1); });
if (wdata.person) {
if (wdata.person.avatarUrl && !(actor && actor.avatar)) actor = { name: aname, avatar: wdata.person.avatarUrl, intro: actor && actor.intro };
if (wdata.person.description && !(actor && actor.intro)) actor = { name: aname, avatar: actor && actor.avatar, intro: wdata.person.description };
}
}
} catch (e) {}
}
if (!films) films = aidx ? hgActorFilms(aidx, aname, actor && actor.intro) : [];
var ainfo = [];
if (actor && actor.intro) ainfo.push(hgStr(actor.intro));
return {
id: link, type: "url", link: link, mediaType: "tv", title: aname,
posterPath: actor ? hgStr(actor.avatar) : "", backdropPath: actor ? hgStr(actor.avatar) : "",
subtitle: [actor && actor.boardTitle, actor && actor.score, films.length + " 部红果短剧"].filter(Boolean).join(" · "),
description: ainfo.join("\n\n"), childItems: films, relatedItems: films,
};
}
if (link.indexOf("hongguo2:") !== 0 && link.indexOf("hongguo:") !== 0) return null;
var rest = link.replace(/^hongguo2?:/, "");
if (rest === "setup" || !rest) {
var sindex = await hgLoadIndex(cfg);
return { id: "hongguo:setup", type: "url", link: link, mediaType: "tv", title: "红果短剧 · 接入说明", subtitle: "红果短剧 · GitHub 分页数据", description: hgSetupText(cfg, "all/hot", sindex) };
}
var seriesId = rest.split(":")[0];
var raw = null;
try { raw = JSON.parse(storageGet("hongguoItem:" + seriesId) || "null"); } catch (e) {}
// 并行拉取：季索引 + 热播榜（相关推荐）+ 必要时搜索索引，不再串行等
var detailPromise = hgWorkerDetail(cfg, seriesId);
var seasonsPromise = hgLoadSeasons(cfg);
var progressPromise = hgCloudProgress(cfg, seriesId);
var resPromise = hgRefreshResSet(cfg, {});
var favPromise = hgRefreshFavSet(cfg, {});
var hotPromise = hgLoadPage(cfg, "all/hot", 1).catch(function () { return null; });
var didx = null, idxRec = null;
var needEnrich = !raw || !raw.t || !hgStr(raw.d || raw.description || raw.intro) || !hgActorsOf(raw).length || !hgTagsOf(raw).length || !(raw.heat || raw.hotValue);
if (needEnrich) { didx = await hgLoadSearch(cfg); idxRec = hgFindInIndex(didx, seriesId); }
var sidx0 = await seasonsPromise;
if (idxRec) { var merged0 = hgMerge(idxRec, raw || {}); for (var mk in idxRec) if (merged0[mk] === "" || merged0[mk] === undefined || merged0[mk] === null || (Array.isArray(merged0[mk]) && !merged0[mk].length)) merged0[mk] = idxRec[mk]; raw = merged0; }
// 本季快照缺演员/题材时，从同 album 其他季补（同剧主演/题材一致；热度/简介是季专属，不抄）
if (raw && didx && didx.series && (!hgActorsOf(raw).length || !hgTagsOf(raw).length)) {
var album0 = hgStr(raw.album || (didx.series[seriesId] || {}).album);
if (album0) for (var sid0 in didx.series) { var sib = didx.series[sid0] || {}; if (hgStr(sib.album) === album0 && (hgActorsOf(sib).length || hgTagsOf(sib).length)) { if (!hgActorsOf(raw).length && sib.a) raw.a = sib.a; if (!hgTagsOf(raw).length && sib.tags) raw.tags = sib.tags; if (hgActorsOf(raw).length && hgTagsOf(raw).length) break; } }
}
else if (raw && didx && didx.albums) {
// 索引 series 里没有该季时，从 albums 反查补 album/season，避免切换后断链
for (var aid0 in didx.albums) {
var hit0 = (didx.albums[aid0].seasons || []).filter(function (x) { return hgStr(x.id) === seriesId; })[0];
if (hit0) { raw = hgMerge(raw, { album: aid0, season: hit0.i, t: raw.t || hit0.t, c: raw.c || hit0.c, e: raw.e || hit0.e }); break; }
}
}
var official = await detailPromise;
var officialActors = official && Array.isArray(official.actors) ? official.actors : [];
if (official) {
// 官方详情为准补齐：完整简介/题材/演员/热度/集数状态，不截断简介。
raw = raw || { id: seriesId, _kind: "series" };
if (official.title) raw.t = official.title;
if (official.cover) raw.c = official.cover;
if (official.episodeCount) raw.e = official.episodeCount;
if (official.intro) raw.d = official.intro;
if (official.tags && official.tags.length) raw.tags = official.tags;
if (officialActors.length) raw.a = officialActors.map(function (a) { return a.name; }).join(" ");
if (official.heat) raw.heat = official.heat;
if (official.rightText) raw.right = official.rightText;
if (official.follow) raw.follow = official.follow;
if (official.digg) raw.digg = official.digg;
if (official.play) raw.play = official.play;
if (official.album && !raw.album) raw.album = official.album;
if (official.publishAt) { raw.publish = official.publishAt; raw.date = official.publishAt; }
if (official.onlineText && !raw.note) raw.note = official.onlineText;
if (official.season && !raw.season) raw.season = official.season;
officialActors.forEach(function (a) { try { storageSet("hongguoActor:" + a.name, JSON.stringify(a)); } catch (e) {} });
}
if (!raw) {
return { id: link, type: "url", link: link, mediaType: "tv", title: "红果短剧", subtitle: "数据里找不到这部剧", description: "当前数据没有 id=" + seriesId + " 的条目，可能数据已更新换榜。回列表刷新后再点。\n数据目录：" + cfg.snapshotUrl };
}
await hgFillPublish(cfg, [raw]);
var n = hgNormalize(raw);
var eps = hgEpisodesOf(cfg, n);
var info = [];
var cloudProg = await progressPromise;
var progText = hgProgressText(cloudProg);
await favPromise;
var epText0 = hgEpisodeText(n);
var onlineText104 = hgOnlineText(n.publish || n.date) || (/上线|开播/.test(n.note || "") ? n.note : "");
var statusText = n.finished ? "已完结" : (/更新至/.test(n.rightText || "") ? "更新中" : (eps.length ? "" : ("未开播" + (onlineText104 ? " · " + onlineText104 : " · 上线时间待公布"))));
var heatVal = hgNum(raw.heat || raw.hotValue);
var heatLine = heatVal >= 10000 ? "红果热度值" + Math.round(heatVal / 10000) + "万" : (n.heatText || "");
// v77 用户定：简介区只放核心官方内容——题材标签 + 官方简介全文。
// 状态/集数/热度放副标题一行，收藏/进度等堆叠行删掉。
if (n.tags.length) info.push(n.tags.join(" / "));
if (n.intro) info.push(n.intro);
if (!eps.length) info.push("暂无分集：该剧尚未开播" + (onlineText104 ? "，" + onlineText104 : "，上线时间待公布") + "，开播后会自动出现分集。");
if (hgWorkerIsPlaceholder(cfg)) info.push("⚠️ 播放 Worker 还是占位地址，点分集暂时播不了；部署后在模块设置「红果播放 Worker」填真实地址即可。");
var related = [];
var sidx = sidx0 || didx || await hgLoadSearch(cfg);
var allSeasons = hgSeasonItems(sidx, n, seriesId);
// v104 季集数实时校正：任一季快照集数为0（未开播占位）时拉官方 album+搜索，
// 新季已开播则换新 id+真实集数，不再显示未开播1集。失败保持快照。
if (allSeasons.some(function (x) { return !x.eps; })) {
try {
var liveSeasons = [];
var albumLive = await hgWorkerAlbum(cfg, (official && official.album) || n.album);
if (albumLive && Array.isArray(albumLive.seasons)) liveSeasons = albumLive.seasons.map(function (x) { return { id: hgStr(x.seriesId || x.id), season: Math.round(hgNum(x.index || x.season)), title: hgStr(x.title), cover: hgStr(x.coverUrl || x.c), eps: hgNum(x.episodeCount || x.e) }; });
if (!liveSeasons.some(function (x) { return x.eps > 0; })) {
var searchTitles = [n.title];
allSeasons.forEach(function (x) { if (!x.eps && x.title && searchTitles.indexOf(x.title) < 0) searchTitles.push(x.title); });
var liveHits104 = [];
for (var sti = 0; sti < searchTitles.length; sti++) liveHits104 = liveHits104.concat(await hgWorkerSearch(cfg, searchTitles[sti]));
liveHits104.forEach(function (h) {
var ht2 = hgStr(h.title || h.t);
if (hgSeasonParse(ht2).base === hgSeasonParse(n.title).base) liveSeasons.push({ id: hgStr(h.id), season: hgSeasonParse(ht2).season, title: ht2, cover: hgStr(h.coverUrl || h.c), eps: hgNum(h.episodeCount || h.e) });
});
}
liveSeasons.forEach(function (ls) {
if (!ls.eps) return;
var target = null;
allSeasons.forEach(function (x) { if (x.season === ls.season) target = x; });
if (target) { if (!target.eps || target.id !== ls.id) { target.id = ls.id || target.id; target.eps = Math.max(target.eps || 0, ls.eps); if (ls.title) target.title = ls.title; if (ls.cover) target.cover = ls.cover; target.rec = hgMerge(target.rec || {}, { id: target.id, t: target.title, c: target.cover, e: target.eps, right: "全" + target.eps + "集", season: target.season }); } }
else allSeasons.push({ id: ls.id, rec: { id: ls.id, t: ls.title, c: ls.cover, e: ls.eps, right: "全" + ls.eps + "集", season: ls.season }, season: ls.season, title: ls.title, cover: ls.cover, eps: ls.eps });
if (ls.season === (n.season || hgSeasonParse(n.title).season) && ls.eps > (n.total || 0)) { raw.e = ls.eps; raw.right = "全" + ls.eps + "集"; n = hgNormalize(raw); eps = hgEpisodesOf(cfg, n); }
});
allSeasons.sort(function (a, b) { return (a.season || 999) - (b.season || 999); });
} catch (e) {}
}
var seasonSwitch = [];
if (allSeasons.length > 1) {
seasonSwitch = allSeasons.map(function (x) {
var isCur = x.id === seriesId;
var rec = hgMerge(x.rec, { id: x.id, t: x.title || x.rec.t, c: x.cover || x.rec.c, e: x.eps || x.rec.e, album: n.album || x.rec.album, season: x.season, _kind: "series" });
var it = hgItem(rec, x.season || 0);
var unit = allSeasons.some(function (y) { return /第[一二三四五六七八九十百\d]+部/.test(y.title || ""); }) ? "部" : "季";
it.title = "第" + (x.season || "?") + unit + (isCur ? " ✓当前" : "") + " · " + (x.title || it.title);
it.subtitle = [isCur ? "当前季" : "点此切换到第" + (x.season || "?") + "季", hgEpisodeText(hgNormalize(rec)), hgInfoLine(hgNormalize(rec))].filter(Boolean).join(" · ");
it.genreTitle = it.subtitle;
if (!it.posterPath) { it.posterPath = n.cover; it.coverUrl = n.cover; it.backdropPath = n.cover; }
return it;
});
}
// 切季真机方案：全部季分集合并进 episodeItems，每集带 season 字段，
// Rex 原生详情季选择器（第X季下拉）直接切换；seasonItems 非官方字段不渲染，已移除。
var mergedEps = null;
if (allSeasons.length > 1) {
var totalEps = 0;
allSeasons.forEach(function (x) { totalEps += (x.id === seriesId ? eps.length : Math.min(x.eps || 0, 1000)); });
// 上限放开到 9000：万妖18季2094集也要上方切季；分集条目已轻量化（无海报），
if (totalEps > 0 && totalEps <= 9000) {
mergedEps = [];
allSeasons.forEach(function (x) {
var cnt = x.id === seriesId ? eps.length : Math.min(x.eps || 0, 1000);
if (!cnt) mergedEps.push({ id: "hongguo:" + x.id + ":ep0", type: "url", title: "未开播（预约中，暂无集数）", season: x.season || 1, episode: 1, link: "hongguo:" + x.id });
for (var ei = 1; ei <= cnt; ei++) {
mergedEps.push({
id: "hongguo:" + x.id + ":ep" + ei, type: "url",
title: "第" + ei + "集", season: x.season || 1, episode: ei,
link: "hongguo:" + x.id + ":" + ei,
videoUrl: hgPlayUrl(cfg, x.id, ei, ""),
});
}
});
}
}
related = []; // v89 相似作品只放相似剧；季切换走原生季下拉，不再占相似行
var seenRel = {};
seasonSwitch.forEach(function (x) { seenRel[x.id] = true; });
// 相似作品用并行预取的热播榜补位，同族各季不进相似行
var hotPage = await hotPromise;
var hot = (hotPage && hotPage.items) || [];
for (var r = 0; r < hot.length && related.length < 12; r++) {
var hid = "hongguo:" + hgNormalize(hot[r]).id;
if (hid !== "hongguo:" + seriesId && !seenRel[hid]) { related.push(hgItem(hgMerge(hot[r], { _board: "hot" }), related.length + 1)); seenRel[hid] = true; }
}
await resPromise;
// v89：相似作品只保留相似剧，单击进详情，不放收藏/预约/季切换功能卡。
return {
id: "hongguo:" + n.id, type: "url", link: "hongguo:" + n.id, mediaType: "tv",
title: n.title, posterPath: n.cover, backdropPath: n.backdrop || n.cover,
rating: n.rating ? Math.round(n.rating * 10) / 10 : 0,
releaseDate: n.date,
genreTitle: [hgEpisodeText(n), heatLine, n.tags.join("/")].filter(Boolean).join(" · "),
subtitle: [allSeasons.length > 1 ? "共" + allSeasons.length + "季 · 当前第" + (n.season || hgSeasonParse(n.title).season) + "季" : "", hgEpisodeText(n), heatLine, statusText, progText].filter(Boolean).join(" · "),
description: info.filter(Boolean).join("\n\n"),
season: allSeasons.length > 1 ? (n.season || hgSeasonParse(n.title).season || 1) : undefined,
childItems: seasonSwitch,
peoples: (officialActors.length ? officialActors : n.actors.map(function (a) { var ai = didx ? hgFindActor(didx, a) : null; return { name: a, avatar: ai ? hgStr(ai.avatar) : "", userId: ai ? hgStr(ai.user_id || ai.userId || "") : "" }; })).map(function (a) { var uid = hgStr(a.userId || a.user_id || ""); if (uid) { try { storageSet("hongguoActor:" + uid, JSON.stringify(a)); } catch (e) {} } return { id: uid || a.name, title: a.name, avatar: hgStr(a.avatar), role: "演员", link: "hongguo-actor:" + (uid || a.name) }; }),
relatedItems: related,
actions: hgFavActions(n.id, { unreleased: raw.isOnline === false || hgPublishTs(raw.publish || raw.publishAt || n.date) > Date.now(), reserved: !!raw.reserved, itemId: hgStr(raw.itemId || "") }),
episodeItems: mergedEps || eps,
};
}

// 播放资源：只处理红果分集，返回 Worker 播放地址；非红果返回空，不干预其他子模块。
async function loadResource(params) {
params = params || {};
var cfg = hgCfg(params);
var link = hgStr(params.link || params.id || params.url || "");
var m = link.match(/hongguo2?:([^:]+)(?::(?:ep)?(\d+))?/);
if (!m) return [];
var seriesId = m[1];
if (seriesId === "setup") return [];
var ep = parseInt(m[2] || params.episode || "1", 10) || 1;
var vid = hgStr(params.vid || params.videoId || "");
return [{
id: "hongguo-play",
name: "红果播放 · 第" + ep + "集" + (hgWorkerIsPlaceholder(cfg) ? "（Worker 占位，未配置）" : ""),
url: hgPlayUrl(cfg, seriesId, ep, vid),
description: "来源：自有解密 Worker\n地址：" + cfg.workerBase + "/play?series_id=" + seriesId + "&episode=" + ep + (hgWorkerIsPlaceholder(cfg) ? "\n⚠️ Worker 还是占位地址，部署后在模块设置「红果播放 Worker」填真实地址。" : ""),
}];
}

