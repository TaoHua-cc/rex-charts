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
version: "2026.12.23.58",
contentType: "video",
requiredVersion: "0.0.7",
globalActions: [{ id: "hgSendCode", title: "1. 红果发送验证码", functionName: "hgSendCode" }, { id: "hgVerifyLogin", title: "2. 红果验证码登录", functionName: "hgVerifyLogin" }, { id: "hgLoginStatus", title: "3. 红果登录状态", functionName: "hgLoginStatus" }, { id: "hgLogout", title: "4. 红果退出登录", functionName: "hgLogout" }, { id: "hgFavRefresh", title: "5. 刷新红果收藏", functionName: "hgFavRefresh" }],
detailCacheDuration: 300,
globalParams: [
{ name: "snapshotUrl", title: "【不用填·已有默认值】红果数据目录地址", type: "input", value: "https://raw.githubusercontent.com/TaoHua-cc/rex-charts/main/hongguo/" },
{ name: "workerBase", title: "【不用填·已有默认值】红果播放 Worker", type: "input", value: "https://hongguo-play.gctykxy.workers.dev" },
{ name: "bridgeToken", title: "【不用填·已有默认值】播放 Worker Token", type: "input", value: "hg9Kx4Pm7Qv2Rn8Ls5Tw3Yz6Ab1CdEf0" },
{ name: "hgPhone", title: "【登录时填】红果手机号（填好再点操作1）", type: "input", value: "", placeholders: [{ title: "输入红果账号手机号", value: ""}]},
{ name: "hgSmsCode", title: "【登录时填】红果短信验证码（收到后填，再点操作2）", type: "input", value: "", placeholders: [{ title: "输入6位验证码", value: ""}]},
{ name: "hgSession", title: "【自动·勿填勿改】红果登录态", type: "input", value: "" },
{ name: "hgPending", title: "【自动·勿填勿改】红果登录状态", type: "input", value: "" },
{ name: "hgFavChanged", title: "【自动·勿填勿改】红果收藏变更", type: "input", value: "" },
],
modules: [
{
id: "all",
title: "全部",
description: "红果短剧官方榜单",
functionName: "hongguoAll",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
params: [
{ name: "board", title: "【选填】榜单", type: "enumeration", value: "hot", enumOptions: [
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
{ name: "keyword", title: "【选填】搜索关键词（全库实时搜）", type: "input", value: "", placeholders: [
{ title: "不限", value: ""},
]},
{ name: "page", title: "【不用填·自动翻页】页码", type: "page", value: "1" },
],
},
{
id: "series",
title: "系列剧",
description: "红果短剧官方榜单",
functionName: "hongguoSeries",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
params: [
{ name: "board", title: "【选填】榜单", type: "enumeration", value: "recommend", enumOptions: [
{ title: "推荐榜", value: "recommend"},
{ title: "新季榜", value: "new"},
]},
{ name: "keyword", title: "【选填】搜索关键词（全库实时搜）", type: "input", value: "", placeholders: [
{ title: "不限", value: ""},
]},
{ name: "page", title: "【不用填·自动翻页】页码", type: "page", value: "1" },
],
},
{
id: "comic",
title: "漫剧",
description: "红果短剧官方榜单",
functionName: "hongguoComic",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
params: [
{ name: "board", title: "【选填】榜单", type: "enumeration", value: "hot", enumOptions: [
{ title: "推荐榜", value: "recommend"},
{ title: "热播榜", value: "hot"},
{ title: "臻果榜", value: "prestige"},
{ title: "新剧榜", value: "new"},
{ title: "预约榜", value: "subscribe"},
{ title: "热搜榜", value: "search"},
]},
{ name: "keyword", title: "【选填】搜索关键词（全库实时搜）", type: "input", value: "", placeholders: [
{ title: "不限", value: ""},
]},
{ name: "page", title: "【不用填·自动翻页】页码", type: "page", value: "1" },
],
},
{
id: "human",
title: "真人剧",
description: "红果短剧官方榜单",
functionName: "hongguoHuman",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
params: [
{ name: "board", title: "【选填】榜单", type: "enumeration", value: "hot", enumOptions: [
{ title: "推荐榜", value: "recommend"},
{ title: "热播榜", value: "hot"},
{ title: "臻果榜", value: "prestige"},
{ title: "新剧榜", value: "new"},
{ title: "预约榜", value: "subscribe"},
{ title: "热搜榜", value: "search"},
{ title: "必看榜", value: "must"},
{ title: "收藏榜", value: "collect"},
]},
{ name: "keyword", title: "【选填】搜索关键词（全库实时搜）", type: "input", value: "", placeholders: [
{ title: "不限", value: ""},
]},
{ name: "page", title: "【不用填·自动翻页】页码", type: "page", value: "1" },
],
},
{
id: "ai",
title: "AI剧",
description: "红果短剧官方榜单",
functionName: "hongguoAi",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
params: [
{ name: "board", title: "【选填】榜单", type: "enumeration", value: "hot", enumOptions: [
{ title: "推荐榜", value: "recommend"},
{ title: "热播榜", value: "hot"},
{ title: "臻果榜", value: "prestige"},
{ title: "新剧榜", value: "new"},
{ title: "预约榜", value: "subscribe"},
{ title: "热搜榜", value: "search"},
{ title: "必看榜", value: "must"},
{ title: "收藏榜", value: "collect"},
]},
{ name: "keyword", title: "【选填】搜索关键词（全库实时搜）", type: "input", value: "", placeholders: [
{ title: "不限", value: ""},
]},
{ name: "page", title: "【不用填·自动翻页】页码", type: "page", value: "1" },
],
},
{
id: "role",
title: "角色",
description: "红果短剧官方榜单",
functionName: "hongguoRole",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
params: [
{ name: "board", title: "【选填】榜单", type: "enumeration", value: "actor", enumOptions: [
{ title: "剧星榜", value: "actor"},
{ title: "星光榜", value: "fans"},
]},
{ name: "keyword", title: "【选填】搜索关键词（全库实时搜）", type: "input", value: "", placeholders: [
{ title: "不限", value: ""},
]},
{ name: "page", title: "【不用填·自动翻页】页码", type: "page", value: "1" },
],
},
{
id: "hgsearch",
title: "搜索",
description: "红果短剧官方榜单",
functionName: "hongguoSearch",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
params: [
{ name: "keyword", title: "【选填】搜索关键词（全库实时搜）", type: "input", value: "", placeholders: [{ title: "输入剧名", value: ""}]},
{ name: "page", title: "【不用填·自动翻页】页码", type: "page", value: "1" },
],
},
{
id: "mine",
title: "【选填】我的",
description: "红果短剧官方榜单",
functionName: "hongguoMine",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
params: [
{ name: "board", title: "【选填】我的", type: "enumeration", value: "favorites", enumOptions: [
{ title: "我的收藏", value: "favorites"},
]},
{ name: "page", title: "【不用填·自动翻页】页码", type: "page", value: "1" },
],
},
{
id: "reservations",
title: "预约",
description: "红果短剧官方榜单",
functionName: "hongguoReservations",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
params: [
{ name: "board", title: "【选填】预约", type: "enumeration", value: "new", enumOptions: [
{ title: "新剧预约", value: "new"},
{ title: "我的预约", value: "mine"},
]},
{ name: "page", title: "【不用填·自动翻页】页码", type: "page", value: "1" },
],
},
{
id: "login",
title: "登录红果",
description: "红果短剧官方榜单",
functionName: "hongguoLogin",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
params: [
{ name: "hgPhone", title: "【登录时填】红果手机号（填好再点操作1）", type: "input", value: "", placeholders: [{ title: "输入红果账号手机号", value: ""}]},
{ name: "hgSmsCode", title: "【登录时填】红果短信验证码（收到后填，再点操作2）", type: "input", value: "", placeholders: [{ title: "输入6位验证码", value: ""}]},
{ name: "hgSession", title: "【自动·勿填勿改】红果登录态", type: "input", value: "" },
{ name: "hgPending", title: "【自动·勿填勿改】红果登录状态", type: "input", value: "" },
{ name: "hgFavChanged", title: "【自动·勿填勿改】红果收藏变更", type: "input", value: "" },
],
},
{ id: "loadResource", title: "红果资源", type: "stream", functionName: "loadResource", cacheDuration: 0, params: [] },
],
events: [{ id: "favoriteAdded", functionName: "hgOnFavEvent" }, { id: "favoriteRemoved", functionName: "hgOnFavEvent" }],
search: { id: "search", title: "红果短剧搜索", functionName: "search", cacheDuration: 0, params: [{ name: "page", title: "【不用填·自动翻页】页码", type: "page", value: "1" }] },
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

// 官方 globalAction 网页回调路（v58）：
// 审查结论：条目菜单动作官方只支持 message/refresh（0.0.9），返回 openUrl 不在支持范围，
// v57 条目动作 openUrl=https://rexnow.tv/module-kv 真机不执行（无 Safari 闪现、无刷新）。
// Widget.openWebView 官方仅在 globalAction/回调动作可用。链路：
// 收藏/预约写入成功后，条目动作内尝试 Widget.openWebView 打开 Worker /rex-refresh 页，
// Rex 自动附带 callback=rex://module-callback?id=cccccc.rex.hongguo&action=hgFavRefresh，
// 页面顶层跳转 callback 唤起 globalAction 处理函数 hgFavRefresh，返回 refresh:true
// + globalParams 回写，Rex 刷新模块预览/列表，「我的收藏」行重拉云端。
// 若条目动作上下文不允许 openWebView（抛错），降级返回 openUrl+callbackAction
// （globalAction 同款返回形状），再不行保留 refresh+globalParams；模块设置里
// 「5. 刷新红果收藏」可手动走同一官方链路兜底。
function hgRefreshPageUrl(cfg) {
return (cfg && cfg.workerBase ? cfg.workerBase : "https://hongguo-play.gctykxy.workers.dev") + "/rex-refresh?t=" + Date.now();
}
async function hgTriggerFavRefresh(cfg) {
try {
if (typeof Widget !== "undefined" && Widget.openWebView) {
await Widget.openWebView({ url: hgRefreshPageUrl(cfg), title: "刷新红果收藏", callbackAction: "hgFavRefresh" });
return true;
}
} catch (e) {}
return false;
}
async function hgFavRefresh(params) {
params = params || {};
var cfg = hgCfg(params);
// 网页回调唤起（带 callbackUrl 或页面追加的 hg_fav_changed）：直接刷新。
if (params.callbackUrl || params.hg_fav_changed) {
storageSet("hg_fav_changed", String(Date.now()));
return { message: "红果收藏已刷新", refresh: true, globalParams: { hgFavChanged: String(Date.now()) } };
}
// 模块设置里手动点「5. 刷新红果收藏」：打开回调页走官方链路。
return { openUrl: hgRefreshPageUrl(cfg), title: "刷新红果收藏", callbackAction: "hgFavRefresh" };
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
// 旧版 boards 字典 + 全字段条目写法仍容错兼容（见 hgBoardList 末段）。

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
var cfg = {
snapshotUrl: hgBaseDir(String(params.snapshotUrl || saved.snapshotUrl || HG_DEFAULT_SNAPSHOT).trim()),
workerBase: String(params.workerBase || saved.workerBase || HG_DEFAULT_WORKER).trim().replace(/\/+$/, ""),
bridgeToken: String(params.bridgeToken || saved.bridgeToken || HG_DEFAULT_TOKEN).trim(),
};
if (params.snapshotUrl || params.workerBase || params.bridgeToken) {
try { storageSet("hongguoCfg", JSON.stringify(cfg)); } catch (e) {}
}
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
async function hgFetchJson(url) {
var data = await httpGet(url + (url.indexOf("?") >= 0 ? "&" : "?") + "t=" + Math.floor(Date.now() / 600000), { headers: { "User-Agent": UA } });
if (typeof data === "string") data = JSON.parse(data);
if (!data || typeof data !== "object") throw new Error("不是 JSON 对象");
return data;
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
// 第1页拉不到：回退旧整包切片（分页数据未同步时）
var snap = await hgLoadLegacySnapshot(cfg);
if (!snap) return null;
var list = hgBoardList(snap, combo);
if (!list) return { meta: { page: 1, pages: 0, total: 0 }, items: [], _missing: true, _snap: snap };
return { meta: { page: 1, pages: Math.ceil(list.length / HG_PAGE_SIZE), total: list.length },
items: list.slice(0, HG_PAGE_SIZE), _legacy: snap };
}
}
var __hgLegacy = null, __hgLegacyAt = 0, __hgLegacyUrl = "";
async function hgLoadLegacySnapshot(cfg) {
var url = cfg.snapshotUrl.replace(/hongguo\/$/, "hongguo-data.json");
if (__hgLegacy && __hgLegacyUrl === url && Date.now() - __hgLegacyAt < 600000) return __hgLegacy;
try {
var data = await hgFetchJson(url);
__hgLegacy = data; __hgLegacyAt = Date.now(); __hgLegacyUrl = url;
return data;
} catch (e) { return null; }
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
} catch (e) {
// 回退旧整包：结构等价（series 字典 + actor_boards）
var snap = await hgLoadLegacySnapshot(cfg);
if (!snap) return null;
var actors = [];
(snap.actor_boards || []).forEach(function (b) {
(b.items || []).forEach(function (it) { actors.push(hgMerge(it, { _kind: "actor", boardTitle: b.board_name || "" })); });
});
var out = { meta: snap.meta || {}, series: snap.series || {}, actors: actors, _legacy: snap };
__hgSearch = out; __hgSearchAt = Date.now(); __hgSearchUrl = cfg.snapshotUrl;
return out;
}
}
async function hgLoadIndex(cfg) {
try { return await hgFetchJson(cfg.snapshotUrl + "index.json"); } catch (e) { return null; }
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
if (!rating && hgNum(m.rating) > 0 && hgNum(m.rating) <= 10) rating = hgNum(m.rating);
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
play: hgNum(m.play || m.play_count), follow: hgNum(m.follow || m.follow_count),
digg: hgNum(m.digg || m.digg_count), comments: hgNum(m.comments),
album: hgStr(m.album || m.related_album_id), season: Math.round(hgNum(m.season || m.season_index)),
publish: hgStr(m.publish || ""), note: hgStr(m.note || ""),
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
function hgInfoLine(n) {
var parts = [];
function add(x) { if (x && parts.indexOf(x) < 0) parts.push(x); }
add(n.scoreText);
if (n.note) add(n.note);
else { var ot = hgOnlineText(n.publish || n.date); if (ot) add(ot); }
if (n.rating) add(n.rating.toFixed(1) + "分");
if (n.heatText && n.scoreText.indexOf("热度") < 0) add(n.heatText);
if (n.follow && n.scoreText.indexOf("收藏") < 0 && n.scoreText.indexOf("人在追") < 0) add(hgWan(n.follow, "收藏"));
if (n.digg) add(hgWan(n.digg, "点赞"));
if (!n.digg && n.play) add(hgWan(n.play, "播放"));
return parts.join(" · ");
}

// 长按条目菜单（Rex 0.0.9+ actions）：收藏同步红果云端，待看存模块本地列表。
// 本地收藏状态 hg_fav_ids 由「我的收藏」全量读取与每次写入确认后同步，
// 只用于菜单标题（加入/取消）显示，云端收藏以红果为准。
function hgIdSet(key) {
try { var o = JSON.parse(storageGet(key) || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; }
}
function hgSaveIdSet(key, o) { try { storageSet(key, JSON.stringify(o)); } catch (e) {} }
var HG_FAV_SET = null, HG_FAV_SET_AT = 0, HG_FAV_REFRESH_P = null;
function hgFavSet() { return HG_FAV_SET || hgIdSet("hg_fav_ids"); }
// 菜单标题以云端收藏为准：首页行是 widgetURL 独立实例，本地 hg_fav_ids
// 与已装模块不共享、且行数据曾缓存 600 秒，加入后长按仍显示「加入」。
// 每次列表生成前拉一次云端收藏（服务端登录态），标题当场正确。
async function hgRefreshFavSet(cfg, params) {
// 加入/取消后 Rex 会 refresh 操作行重拉本列表：本地收藏集刚由 toggle 以云端确认结果更新，
// 2 分钟内直接复用，不再串行等云端收藏接口——这是整行白闪时长的主因之一。
var cachedAt = HG_FAV_SET_AT || Number(storageGet("hg_fav_ids_at") || 0);
if (HG_FAV_SET && Date.now() - cachedAt < 120000) return HG_FAV_SET;
if (!HG_FAV_SET && cachedAt && Date.now() - cachedAt < 120000) { HG_FAV_SET = hgIdSet("hg_fav_ids"); HG_FAV_SET_AT = cachedAt; return HG_FAV_SET; }
if (HG_FAV_REFRESH_P) return HG_FAV_REFRESH_P;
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
var res = !!opts.reserved || !!hgIdSet("hg_res_ids")[id] || !!(opts.itemId && hgIdSet("hg_res_ids")[opts.itemId]);
// 未上线剧红果官方只有预约、没有收藏：书架写入会被上游拒绝/回读不确认（502）。
// 菜单只给预约，不给收藏入口；已收藏的（上线后收藏又延期等）仍可取消。
if (opts.unreleased && !fav) return [
{ id: "hg-reservation", title: res ? "取消红果预约" : "加入红果预约", functionName: "hongguoToggleReservation" },
];
return [
{ id: "hg-reservation", title: res ? "取消红果预约" : "加入红果预约", functionName: "hongguoToggleReservation" },
{ id: "hg-favorite", title: fav ? "取消红果收藏" : "加入红果收藏", functionName: "hongguoToggleFavorite" },
];
}
async function hongguoToggleFavorite(params) {
params = params || {};
var cfg = hgCfg(params);
var id = hgStr(params.itemId || params.id || "").replace(/^hongguo:/, "").split(":")[0];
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
storageSet("hg_fav_changed", String(Date.now()));
// 用户 2026-12-23 17:24 定：长按收藏后不要刷新长按所在行（不带 refresh:true），
// 只回写 hgFavChanged 信号；首页模板检测到收藏状态变化后发 module-kv 动作，
// 让「我的收藏」行获取最新收藏。菜单标题由模板轮询云端状态同步。
// 核心触发：动作本身发官方 module-kv（refresh=true 立即刷新模块缓存），
 // 「我的收藏」行随之重拉 hongguoMine 获取最新收藏，菜单标题同源翻转；
 // 不依赖模板轮询/自查通道（真机均未通）。openUrl 走 rex:// 内部回调。
try { if (Widget.sharedCache && Widget.sharedCache.set) Widget.sharedCache.set("cccccc.rex.hongguo", "hg_fav_changed", String(Date.now())); } catch (e2) {}
 // v58 globalAction 网页回调：写入成功后打开回调页唤起 hgFavRefresh 刷新收藏行。
 var opened = await hgTriggerFavRefresh(cfg);
 var favRet = { message: data.message || (add ? "已加入红果收藏" : "已取消红果收藏"), refresh: true, globalParams: { hgFavChanged: String(Date.now()) } };
 if (!opened) { favRet.openUrl = hgRefreshPageUrl(cfg); favRet.title = "刷新红果收藏"; favRet.callbackAction = "hgFavRefresh"; }
 return favRet;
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
var hit = (data.items || []).filter(function (x) { return hgStr(x.id) === hgStr(seriesId); })[0];
return hit ? hit.progress : null;
} catch (e) { return null; }
}
function hgItem(m, rank, mark, home) {
var n = hgNormalize(m);
if (n.kind === "actor") {
var aitem = {
id: "hongguo-actor:" + (n.id || n.title), type: "url", mediaType: "movie",
title: n.title, posterPath: n.cover, coverUrl: n.cover, backdropPath: n.cover,
rating: 0, rank: rank || 0, releaseDate: "",
genreTitle: [mark ? "红果演员" : "", n.scoreText, n.tags[0] || ""].filter(Boolean).join(" · "),
subtitle: [mark ? "红果演员" : "", n.status, n.scoreText, n.tags.join("/")].filter(Boolean).join(" · "),
description: [infoLine, n.intro].filter(Boolean).join("\n"), episodeText: "", scoreText: n.scoreText,
link: "hongguo-actor:" + (n.id || n.title),
};
try { storageSet("hongguoActor:" + (n.id || n.title), JSON.stringify(m).slice(0, 20000)); } catch (e) {}
return aitem;
}
var epText = hgEpisodeText(n);
var genre = n.tags.join("/");
var infoLine = hgInfoLine(n);
var progText = hgProgressText(m.progress);
if (progText) infoLine = [progText, infoLine].filter(Boolean).join(" · ");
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
actions: (function () { var unrel = m.isOnline === false || hgPublishTs(m.publish || m.publishAt || n.date) > Date.now(); var acts = hgFavActions(n.id, { unreleased: unrel, reserved: !!m.reserved, itemId: hgStr(m.itemId || "") }); var sess = storageGet("hg_session"); var c = hgCfg({}); if (acts && acts[0]) acts[0].favSync = { url: c.workerBase + "/account/favorite", token: c.bridgeToken, session: sess, id: n.id, bookType: Number(m.bookType || m.book_type || 2), favorited: !!hgFavSet()[n.id] }; return acts; })(),
favSync: (function () { var sess = storageGet("hg_session"); var c = hgCfg({}); return { url: c.workerBase + "/account/favorite", token: c.bridgeToken, session: sess || "", id: n.id, bookType: Number(m.bookType || m.book_type || 2), favorited: !!hgFavSet()[n.id] }; })(),
};
try { storageSet("hongguoItem:" + n.id, JSON.stringify(m).slice(0, 20000)); } catch (e) {}
return item;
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
function hgSetupText(cfg, combo, index, snap) {
var lines = ["红果短剧数据走 GitHub 分页数据 + 自有解密 Worker，模块内不直连红果官方接口（直连需签名/解密，统一由 Worker 处理）。列表每页 20 条，下拉到底继续加载下一页。"];
if (!index && !snap) {
lines.push("当前分页数据拉取失败：" + cfg.snapshotUrl + hgSlugOf(combo) + "-p1.json");
lines.push("请确认同步脚本已生成 hongguo/ 分页文件并推送，或在模块设置「红果数据目录地址」改成真实 raw 目录。");
} else {
var names = [];
if (index && index.boards) {
for (var slug in index.boards) names.push(index.boards[slug].title || slug);
} else if (snap) {
(snap.boards || []).forEach(function (b) { if (b && b.board_name) names.push((b.content_name || b.content) + "·" + b.board_name); });
(snap.actor_boards || []).forEach(function (b) { if (b && b.board_name) names.push((b.content_name || b.content) + "·" + b.board_name); });
if (snap.new_releases && snap.new_releases.items) names.push("新剧日历·今日上新");
}
lines.push("数据已拉到，但组合「" + (HG_COMBO_TITLE[combo] || combo) + "」(" + combo + ") 在本次数据里没有对应榜单（个别榜如追更榜服务端时有时无，等下一次同步即可）。");
var gen = (index && index.meta && index.meta.generated_at) || (snap && snap.meta && snap.meta.generated_at);
if (gen) lines.push("数据生成时间：" + gen);
lines.push("现有榜单：" + (names.length ? names.join("、") : "（无）"));
}
if (hgWorkerIsPlaceholder(cfg)) lines.push("播放 Worker 还是占位地址（" + cfg.workerBase + "），部署解密 Worker 后在模块设置「红果播放 Worker」填真实地址，分集点击才会真正播放。");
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

// 全库实时搜索：Worker /api/search（官方搜索接口），失败回退快照索引
async function hgRealtimeSearch(cfg, keyword, page) {
try {
var url = cfg.workerBase + "/api/search?keyword=" + encodeURIComponent(keyword) + "&count=20" + (cfg.bridgeToken ? "&at=" + encodeURIComponent(cfg.bridgeToken) : "");
var data = await httpGet(url, { headers: { "User-Agent": UA } });
if (typeof data === "string") data = JSON.parse(data);
if (!data || !Array.isArray(data.items) || !data.items.length) return null;
var recs = data.items.map(function (x) { return { id: hgStr(x.id), t: hgStr(x.title), c: hgStr(x.coverUrl || x.cover), e: hgNum(x.episodeCount), d: hgStr(x.description), tags: x.category ? [x.category] : [], _kind: "series" }; }).filter(function (x) { return x.id && x.t; });
return recs.length ? recs : null;
} catch (e) { return null; }
}
// v18: 搜索优先走 Worker 服务端过滤（只回小 JSON），手机拉 1MB 索引
// 冷搜易被 Rex 全局搜索超时丢弃（v15-v17 真机搜不到）；失败回退本地索引链路。
async function hgSnapshotSearch(cfg, keyword) {
try {
var url = cfg.workerBase + "/api/snapshot-search?keyword=" + encodeURIComponent(keyword) + (cfg.bridgeToken ? "&at=" + encodeURIComponent(cfg.bridgeToken) : "");
var data = await httpGet(url, { headers: { "User-Agent": UA } });
if (typeof data === "string") data = JSON.parse(data);
if (!data || !Array.isArray(data.items) || !data.items.length) return null;
return data.items;
} catch (e) { return null; }
}
async function hongguoSearch(params) {
params = params || {};
var kw = hgStr(params.keyword || params.query || params.title || params.name || params.text || "").trim();
if (!kw) return [hgSetupCard(hgCfg(params), "all/hot", "在搜索框输入剧名即可全库实时搜索红果短剧。")];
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
async function hongguoLogin(params) {
params = params || {};
var card = function (title, text) { return [hgInfoCard(title, text)]; };
if (hgSessionOf(params)) return card("红果已登录", "去「我的」看收藏、「预约」看新剧预约/我的预约，短剧首页「我的收藏」行同步显示。退出：模块设置点操作4「红果退出登录」。");
return card("红果登录（模块设置里操作）", "像 115 登录一样在模块设置走流程：1）填「红果手机号」，点操作1「红果发送验证码」；2）填「红果短信验证码」，点操作2「红果验证码登录」。登录后首页收藏行同步显示。");
}
async function hongguoMine(params) {
params = params || {};
var cfg = hgCfg(params);
var kind = hgStr(params.board || "favorites");
var page = Math.max(1, parseInt(params.page, 10) || 1);
var label = kind === "reservations" ? "预约" : kind === "history" ? "历史" : "收藏";
// 不用占位预留卡位（用户 2026-12-23 决定）：收藏变化后整行重拉刷新。
var favMark = function (it) { it.hgFavRow = 1; it.hgFavWatch = { url: cfg.workerBase + "/account/favorites", token: cfg.bridgeToken, session: storageGet("hg_session") || "" }; it.genreTitle = [it.genreTitle, "HGFAVROW"].filter(Boolean).join(" · "); return it; };
var card = function (title, text) { if (page > 1) return []; var c = hgInfoCard(title, text); if (kind === "favorites") { favMark(c); return [c]; } return [c]; };
try {
var session = hgSessionOf(params);
// 首页行是独立实例拿不到模块登录态：无 session 也调 Worker，
// Worker 用服务端保存的登录态（登录时存入）返回收藏。
var url = cfg.workerBase + "/account/" + kind + "?at=" + encodeURIComponent(cfg.bridgeToken || "") + (session ? "&session=" + encodeURIComponent(session) : "");
var data = await httpGet(url, { headers: { "User-Agent": UA } });
if (typeof data === "string") data = JSON.parse(data);
if (data && Array.isArray(data.items)) {
if (data.session) storageSet("hg_session", data.session);
if (kind === "favorites" && page === 1) { var fset = {}; data.items.forEach(function (x) { var fid = hgStr(x.id || x.series_id); if (fid) fset[fid] = 1; (x.ids || []).forEach(function (v) { var vv = hgStr(v); if (vv) fset[vv] = 1; }); }); HG_FAV_SET = fset; HG_FAV_SET_AT = Date.now(); hgSaveIdSet("hg_fav_ids", fset); storageSet("hg_fav_ids_at", String(HG_FAV_SET_AT)); }
if (!data.items.length) return card(label + "是空的", kind === "favorites" ? "去红果 App 收藏几部再回来刷新。" : kind === "reservations" ? "在红果 App 预约未上线剧后，这里显示预约剧和上线时间。" : "这里暂时没有内容。");
var recs = data.items.map(function (x) { var pub = hgStr(x.publishAt || x.publish_at || x.onlineTime || x.releaseTime || ""); return { id: hgStr(x.id || x.series_id), t: hgStr(x.title || x.t), c: hgStr(x.cover || x.c), e: hgNum(x.episodeCount || x.e), d: hgStr(x.description || x.d), bookType: Number(x.bookType || x.book_type || 2), progress: x.progress || null, publish: pub, date: pub, itemId: hgStr(x.itemId || ""), seriesId: hgStr(x.id || x.series_id), isOnline: x.isOnline, reserved: !!x.reserved, note: kind === "reservations" ? (hgOnlineText(pub) || hgStr(x.onlineText) || "上线时间待公布") : "", _kind: "series" }; }).filter(function (x) { return x.id && x.t; });
if (kind === "reservations") recs.sort(function (a, b) { var ta = Date.parse(a.publish) || 0, tb = Date.parse(b.publish) || 0; if (!ta && !tb) return 0; if (!ta) return 1; if (!tb) return -1; return ta - tb; });
var pageItems = recs.slice((page - 1) * HG_PAGE_SIZE, page * HG_PAGE_SIZE).map(function (m, i) { var it = hgItem(m, (page - 1) * HG_PAGE_SIZE + i + 1, false, !!params.home); if (kind === "favorites") favMark(it); return it; });
return pageItems;
}
if (data && data.error === "NOT_LOGGED_IN") return card("未登录红果（点开看说明）", "在模块设置里登录：填手机号点操作1发送验证码，填验证码点操作2登录。登录后这里和短剧首页「我的收藏」行同步显示你的" + label + "。");
throw new Error((data && data.message) || "未登录");
} catch (e) {
return card("我的" + label + "加载失败", String(e && e.message || e) + "。登录态失效时在模块设置重新登录（操作1、2）。");
}
}

async function hongguoToggleReservation(params) {
params = params || {};
var cfg = hgCfg(params);
var id = hgStr(params.itemId || params.id || "").replace(/^hongguo:/, "").split(":")[0];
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
if (cur && Array.isArray(cur.items)) { var s2 = {}; cur.items.forEach(function (x) { var xid = hgStr(x.id); if (xid) s2[xid] = 1; var xi2 = hgStr(x.itemId || ""); if (xi2) s2[xi2] = 1; }); set = s2; hgSaveIdSet("hg_res_ids", set); reserve = !(set[id] || set[itemId]); }
} catch (e0) {}
try {
var data = await hgAccountPost(cfg, "/account/reservation", { session: session, id: itemId, seriesId: id, reserve: reserve });
if (!data || !data.ok) return { message: (data && data.message) || "预约操作失败，稍后再试" };
if (reserve) { set[id] = 1; set[itemId] = 1; } else { delete set[id]; delete set[itemId]; }
hgSaveIdSet("hg_res_ids", set);
var openedR = await hgTriggerFavRefresh(cfg);
var resRet = { message: data.message || (reserve ? "已加入我的预约" : "已取消预约"), refresh: true, globalParams: { hgFavChanged: String(Date.now()) } };
if (!openedR) { resRet.openUrl = hgRefreshPageUrl(cfg); resRet.title = "刷新红果收藏"; resRet.callbackAction = "hgFavRefresh"; }
return resRet;
} catch (e) {
return { message: "预约操作失败：" + String(e && e.message || e) };
}
}
async function hongguoReservations(params) {
params = params || {};
var cfg = hgCfg(params);
var mode = hgStr(params.board || "new") === "mine" ? "mine" : "new";
var page = Math.max(1, parseInt(params.page, 10) || 1);
var card = function (title, text) { return page > 1 ? [] : [hgInfoCard(title, text)]; };
try {
var session = hgSessionOf(params);
var url = cfg.workerBase + "/account/reservations?mode=" + mode + "&at=" + encodeURIComponent(cfg.bridgeToken || "") + (session ? "&session=" + encodeURIComponent(session) : "");
var data = await httpGet(url, { headers: { "User-Agent": UA } });
if (typeof data === "string") data = JSON.parse(data);
if (data && Array.isArray(data.items)) {
if (data.session) storageSet("hg_session", data.session);
if (mode === "mine" && page === 1) { var set = {}; data.items.forEach(function (x) { var xid = hgStr(x.id); if (xid) set[xid] = 1; var xi2 = hgStr(x.itemId || ""); if (xi2) set[xi2] = 1; }); hgSaveIdSet("hg_res_ids", set); }
if (!data.items.length) return card(mode === "mine" ? "我的预约是空的" : "暂无新剧预约", mode === "mine" ? "去「预约-新剧预约」长按加入预约，或在红果 App 预约后回来刷新。" : "稍后再来看看。");
var recs = data.items.map(function (x) { var pub = hgStr(x.publishAt || x.publish_at || ""); return { id: hgStr(x.id), t: hgStr(x.title || x.t), c: hgStr(x.cover || x.c), e: hgNum(x.episodeCount || x.e), d: hgStr(x.description || x.d), bookType: 2, publish: pub, date: pub, note: hgOnlineText(pub) || hgStr(x.onlineText) || "上线时间待公布", reserved: !!x.reserved, itemId: hgStr(x.itemId || ""), seriesId: hgStr(x.id), isOnline: x.isOnline, _kind: "series" }; }).filter(function (x) { return x.id && x.t; });
if (mode === "new") { var set2 = hgIdSet("hg_res_ids"); recs.forEach(function (r) { if (r.reserved) { set2[r.id] = 1; if (r.itemId) set2[r.itemId] = 1; } }); hgSaveIdSet("hg_res_ids", set2); }
return recs.slice((page - 1) * HG_PAGE_SIZE, page * HG_PAGE_SIZE).map(function (m, i) { return hgItem(m, (page - 1) * HG_PAGE_SIZE + i + 1, false, !!params.home); });
}
if (data && data.error === "NOT_LOGGED_IN") return card("未登录红果（点开看说明）", "在模块设置里登录：填手机号点操作1发送验证码，填验证码点操作2登录。登录后新剧预约可长按加入我的预约。");
throw new Error((data && data.message) || "未登录");
} catch (e) {
return card("预约加载失败", String(e && e.message || e) + "。登录态失效时在模块设置重新登录（操作1、2）。");
}
}
async function hongguoChart(params) {
params = params || {};
var cfg = hgCfg(params);
var favP = hgRefreshFavSet(cfg, params); // 与榜单数据并行，不串行阻塞行重拉
var combo = hgCanonCombo(params.combo || ((params.category || "all") + "/" + (params.board || "hot")));
var page = Math.max(1, parseInt(params.page, 10) || 1);
var keyword = hgStr(params.keyword || params.query || "").trim().toLowerCase();
if (keyword) {
var snapItems = await hgSnapshotSearch(cfg, params.keyword || keyword);
if (snapItems) {
var sslice = snapItems.slice((page - 1) * HG_PAGE_SIZE, page * HG_PAGE_SIZE);
await favP; return sslice.map(function (m, i) { return hgItem(m, (page - 1) * HG_PAGE_SIZE + i + 1, true); }).filter(function (it) { return it.title; });
}
// v7: 快照索引优先（约1-2s），实时搜索3.5-6s易被全局搜索超时丢弃；快照无命中才走实时全库
var both = await Promise.all([hgLoadSearch(cfg), hgLoadSeasons(cfg)]);
var idx = both[0], sidxPre = both[1];
if (!idx) {
var live2 = await hgRealtimeSearch(cfg, params.keyword || keyword, page);
if (live2) { live2 = await hgEnrichSearch(cfg, live2, null, keyword, sidxPre); await favP; return live2.slice((page - 1) * HG_PAGE_SIZE, page * HG_PAGE_SIZE).map(function (m, i) { return hgItem(m, (page - 1) * HG_PAGE_SIZE + i + 1, true); }).filter(function (it) { return it.title; }); }
return page > 1 ? [] : [hgSetupCard(cfg, combo, hgSetupText(cfg, combo, null, null))];
}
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
found.sort(function (x, y) {
var xn = hgNormalize(x), yn = hgNormalize(y);
var xt = (x._exact || xn.title.toLowerCase() === keyword) ? 0 : 1;
var yt = (y._exact || yn.title.toLowerCase() === keyword) ? 0 : 1;
if (xt !== yt) return xt - yt;
// 同族按季号升序（1/2/3 部相邻不乱序），其余按热度
var xb = hgSeasonParse(xn.title).base, yb = hgSeasonParse(yn.title).base;
if (xb && xb === yb) return (xn.season || hgSeasonParse(xn.title).season) - (yn.season || hgSeasonParse(yn.title).season);
return hgNum(yn.raw.heat) - hgNum(xn.raw.heat);
});
if (!found.length) {
var live = await hgRealtimeSearch(cfg, params.keyword || keyword, page);
if (live) {
live = await hgEnrichSearch(cfg, live, idx, keyword, sidxPre);
var lslice = live.slice((page - 1) * HG_PAGE_SIZE, page * HG_PAGE_SIZE);
await favP; return lslice.map(function (m, i) { return hgItem(m, (page - 1) * HG_PAGE_SIZE + i + 1, true); }).filter(function (it) { return it.title; });
}
return page > 1 ? [] : [hgSetupCard(cfg, combo, "没有搜到「" + params.keyword + "」。已快照索引+全库实时搜索，换个关键词再试。")];
}
var slice = found.slice((page - 1) * HG_PAGE_SIZE, page * HG_PAGE_SIZE);
await favP; return slice.map(function (m, i) { return hgItem(m, (page - 1) * HG_PAGE_SIZE + i + 1, true); }).filter(function (it) { return it.title; });
}
var bothData = await Promise.all([favP, hgLoadPage(cfg, combo, page)]);
var data = bothData[1];
if (!data) return page > 1 ? [] : [hgSetupCard(cfg, combo, hgSetupText(cfg, combo, null, null))];
if (data._missing) {
var index = await hgLoadIndex(cfg);
return [hgSetupCard(cfg, combo, hgSetupText(cfg, combo, index, data._snap))];
}
if (page === 1) { try { hgLoadSearch(cfg); hgLoadSeasons(cfg); } catch (e) {} }
return (data.items || []).map(function (m, i) {
return hgItem(m, (page - 1) * HG_PAGE_SIZE + i + 1, false, !!params.home);
}).filter(function (it) { return it.title; });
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
rows.push(hgMerge(entry, { id: id, _kind: "series" }));
}
}
rows.sort(function (x, y) { return hgNum(y.heat) - hgNum(x.heat); });
return rows.slice(0, 50).map(function (r, i) { return hgItem(r, i + 1); });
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
var aname = actor ? hgStr(actor.name) : akey;
var films = aidx ? hgActorFilms(aidx, aname, actor && actor.intro) : [];
var ainfo = [];
if (actor && actor.intro) ainfo.push(hgStr(actor.intro));
var ameta = [actor && actor.boardTitle, actor && actor.score,
actor && Array.isArray(actor.details) ? actor.details.join(" · ") : ""].filter(Boolean).join(" · ");
if (ameta) ainfo.push(ameta);
ainfo.push(aname + " 在当前数据中的作品（共 " + films.length + " 部），点作品进详情。");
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
var sindex = await hgLoadIndex(cfg);
return { id: "hongguo:setup", type: "url", link: link, mediaType: "tv", title: "红果短剧 · 接入说明", subtitle: "红果短剧 · GitHub 分页数据", description: hgSetupText(cfg, "all/hot", sindex, null) };
}
var seriesId = rest.split(":")[0];
var raw = null;
try { raw = JSON.parse(storageGet("hongguoItem:" + seriesId) || "null"); } catch (e) {}
// 并行拉取：季索引 + 热播榜（相关推荐）+ 必要时搜索索引，不再串行等
var seasonsPromise = hgLoadSeasons(cfg);
var progressPromise = hgCloudProgress(cfg, seriesId);
var hotPromise = hgLoadPage(cfg, "all/hot", 1).catch(function () { return null; });
var didx = null, idxRec = null;
if (!raw || !raw.t) { didx = await hgLoadSearch(cfg); idxRec = hgFindInIndex(didx, seriesId); }
var sidx0 = await seasonsPromise;
if (idxRec) raw = hgMerge(raw || {}, idxRec);
else if (raw && didx && didx.albums) {
// 索引 series 里没有该季时，从 albums 反查补 album/season，避免切换后断链
for (var aid0 in didx.albums) {
var hit0 = (didx.albums[aid0].seasons || []).filter(function (x) { return hgStr(x.id) === seriesId; })[0];
if (hit0) { raw = hgMerge(raw, { album: aid0, season: hit0.i, t: raw.t || hit0.t, c: raw.c || hit0.c, e: raw.e || hit0.e }); break; }
}
}
if (!raw) {
return { id: link, type: "url", link: link, mediaType: "tv", title: "红果短剧", subtitle: "数据里找不到这部剧", description: "当前数据没有 id=" + seriesId + " 的条目，可能数据已更新换榜。回列表刷新后再点。\n数据目录：" + cfg.snapshotUrl };
}
var n = hgNormalize(raw);
var eps = hgEpisodesOf(cfg, n);
var info = [];
var cloudProg = await progressPromise;
var cloudProgText = hgProgressText(cloudProg);
if (cloudProgText) info.push(cloudProgText + "（红果云端进度，点对应集续看；Rex 内播放进度会自动回写红果）");
if (n.intro) info.push(n.intro);
var metaParts = [hgEpisodeText(n),
n.promoted ? "平台推荐" : "", n.tags.join(" / "),
n.actors.length ? "主演：" + n.actors.join("、") : ""].filter(Boolean);
if (metaParts.length) info.push(metaParts.join(" · "));
if (!eps.length) info.push("暂无分集：该剧尚未开播" + (n.note ? "（" + n.note + "）" : "") + "，开播后数据更新会自动出现分集。");
if (hgWorkerIsPlaceholder(cfg)) info.push("⚠️ 播放 Worker 还是占位地址，点分集暂时播不了；部署后在模块设置「红果播放 Worker」填真实地址即可。");
var related = [];
var sidx = sidx0 || didx || await hgLoadSearch(cfg);
var allSeasons = hgSeasonItems(sidx, n, seriesId);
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
var curSeasonNo = n.season || hgSeasonParse(n.title).season || 1;
info.unshift("共 " + allSeasons.length + " 季，当前第 " + curSeasonNo + " 季。分集区顶部点「第" + curSeasonNo + "季」下拉可切其他季；页面下方相关推荐前排也可点任意一季切换。");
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
if (!cnt) mergedEps.push({ id: "hongguo:" + x.id + ":ep0", type: "url", title: "未开播", season: x.season || 1, episode: 1, link: "hongguo:" + x.id });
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
related = seasonSwitch.slice();
var seenRel = {};
related.forEach(function (x) { seenRel[x.id] = true; });
// 多季剧相关推荐只放全部季，不再等热播榜；单季才用并行预取的热播补位
var hotPage = seasonSwitch.length > 1 ? null : await hotPromise;
var hot = (hotPage && hotPage.items) || [];
for (var r = 0; r < hot.length && related.length < seasonSwitch.length + 12; r++) {
var hid = "hongguo:" + hgNormalize(hot[r]).id;
if (hid !== "hongguo:" + seriesId && !seenRel[hid]) { related.push(hgItem(hot[r], related.length + 1)); seenRel[hid] = true; }
}
return {
id: "hongguo:" + n.id, type: "url", link: "hongguo:" + n.id, mediaType: "tv",
title: n.title, posterPath: n.cover, backdropPath: n.backdrop || n.cover,
rating: n.rating ? Math.round(n.rating * 10) / 10 : 0,
releaseDate: n.date,
genreTitle: [hgInfoLine(n), hgEpisodeText(n)].filter(Boolean).join(" · "),
subtitle: [allSeasons.length > 1 ? "共" + allSeasons.length + "季 · 当前第" + (n.season || hgSeasonParse(n.title).season) + "季" : "", hgEpisodeText(n), hgInfoLine(n)].filter(Boolean).join(" · "),
description: [hgInfoLine(n)].concat(info).filter(Boolean).join("\n\n"),
season: allSeasons.length > 1 ? (n.season || hgSeasonParse(n.title).season || 1) : undefined,
childItems: seasonSwitch,
peoples: n.actors.map(function (a) { return { id: "hongguo-actor:" + a, type: "url", mediaType: "movie", title: a, name: a, role: "演员", link: "hongguo-actor:" + a }; }),
relatedItems: related,
actions: hgFavActions(n.id),
episodeItems: mergedEps || eps,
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
description: "来源：自有解密 Worker\n地址：" + cfg.workerBase + "/play?series_id=" + seriesId + "&episode=" + ep + (hgWorkerIsPlaceholder(cfg) ? "\n⚠️ Worker 还是占位地址，部署后在模块设置「红果播放 Worker」填真实地址。" : ""),
}];
}

async function hgOnFavEvent(params) { try { storageSet("hg_fav_changed", String(Date.now())); if (Widget.sharedCache && Widget.sharedCache.set) Widget.sharedCache.set("cccccc.rex.hongguo", "hg_fav_changed", String(Date.now())); } catch (e) {} return { refresh: true }; }
