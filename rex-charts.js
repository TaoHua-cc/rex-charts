// 夭夭的榜单（Rex 模块）
// 按「影视榜单」模块的结构复刻：TMDB 热门/高分、豆瓣热榜/榜单 API、IMDb Top250、Bangumi 近期热门/总排行
// 子模块函数名与参数与原模块一致，方便套用同样的首页包编排

var WidgetMetadata = {
id: "cccccc.rex.yingshi",
title: "夭夭的榜单",
description: "聚合 TMDB、豆瓣、IMDb、Bangumi、红果短剧五大榜单。TMDB 按影视类型、国家/地区筛选，近半年热门新作优先，排序可选热度/评分/票数/最新；豆瓣实时热门与 Top250；IMDb Top250 电影/剧集；Bangumi 近期热门、排行榜与国产动漫合并榜。海报带评分与更新集数角标，全部列表副标题显示年份、题材、集数与评分。红果短剧为新分类，下分全部/系列剧/漫剧/真人剧/AI剧/角色 6 子模块，榜单二级筛选，35 组合+新剧日历读 GitHub 快照，播放走自有解密 Worker。",
author: "cccccc",
site: "https://rexnow.tv",
icon: "https://raw.githubusercontent.com/TaoHua-cc/rex-charts/main/image.png",
version: "2026.12.23.9",
requiredVersion: "0.0.1",
detailCacheDuration: 3600,
globalParams: [
{ name: "snapshotUrl", title: "红果快照地址（GitHub raw JSON）", type: "input", value: "https://raw.githubusercontent.com/TaoHua-cc/rex-charts/main/hongguo-data.json" },
{ name: "workerBase", title: "红果播放 Worker（部署后填真实地址）", type: "input", value: "https://hongguo.example.workers.dev" },
],
modules: [
{
title: "TMDB 榜单",
description: "TMDB 热门/高分，按影视类型、国家/地区、排序筛选",
functionName: "loadTodayHotAll",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
params: [
{ name: "mediaType", title: "影视类型", type: "enumeration", value: "all", enumOptions: [
{ title: "剧集+电影", value: "all"}, { title: "剧集", value: "tv"}, { title: "电影", value: "movie"},
{ title: "动漫", value: "anime"}, { title: "综艺", value: "variety"}, 
]},
{ name: "sort_by", title: "排序方式", type: "enumeration", value: "", enumOptions: [
{ title: "默认（热度）", value: ""}, { title: "评分最高", value: "vote_average.desc"},
{ title: "票数最多", value: "vote_count.desc"}, { title: "最新", value: "first_air_date.desc"},
]},
{ name: "region", title: "国家/地区", type: "enumeration", value: "all", enumOptions: [
{ title: "不限", value: "all"}, { title: "中国大陆", value: "cn"}, { title: "美国", value: "us"},
{ title: "欧美", value: "usgb"}, { title: "日本", value: "jp"}, { title: "韩国", value: "kr"},
{ title: "英国", value: "gb"}, { title: "港台", value: "hktw"},
]},
],
},
{
title: "豆瓣榜单",
description: "豆瓣实时热榜/Top250（热门源电影/剧集各10条、动漫35条，数量超源上限按源返回；综艺为推荐序），自动匹配 TMDB",
functionName: "doubanChart",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
params: [
{ name: "listType", title: "榜单", type: "enumeration", value: "hot", enumOptions: [
{ title: "实时热门", value: "hot"}, { title: "Top250", value: "top250"},
]},
{ name: "type", title: "影视类型", type: "enumeration", value: "movie", enumOptions: [
{ title: "电影", value: "movie"}, { title: "剧集", value: "tv"},
{ title: "动漫", value: "anime"}, { title: "综艺", value: "variety"}, 
{ title: "剧集+电影", value: "all"},
]},
{ name: "region", title: "国家/地区", type: "enumeration", value: "all", enumOptions: [
{ title: "不限", value: "all"}, { title: "中国大陆", value: "cn"}, { title: "美国", value: "us"},
{ title: "欧美", value: "usgb"}, { title: "日本", value: "jp"}, { title: "韩国", value: "kr"},
{ title: "英国", value: "gb"}, { title: "港台", value: "hktw"},
]},
{ name: "limit", title: "数量", type: "enumeration", value: "20", enumOptions: [
{ title: "10", value: "10"}, { title: "20", value: "20"}, { title: "30", value: "30"}, { title: "50", value: "50"},
]},
],
},
{
title: "IMDb 榜单",
description: "IMDb Top250 电影/剧集（2026-12-10 数据集近似榜，非官网实时榜），自动匹配 TMDB",
functionName: "loadImdbCardItems",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
params: [
{ name: "url", title: "榜单", type: "input", value: "https://www.imdb.com/chart/top/?ref_=nv_mv_250", placeholders: [
{ title: "Top250 电影", value: "https://www.imdb.com/chart/top/?ref_=nv_mv_250"},
{ title: "Top250 剧集", value: "https://www.imdb.com/chart/toptv/?ref_=nv_tvv_250"},
]},
{ name: "limit", title: "数量", type: "enumeration", value: "20", enumOptions: [
{ title: "10", value: "10"}, { title: "20", value: "20"}, { title: "30", value: "30"}, { title: "50", value: "50"},
]},
],
},
{
title: "Bangumi 榜单",
description: "Bangumi 近期热门/排行榜，按类型/年份/月份/排序筛选",
functionName: "bangumiChart",
cacheDuration: 0, requiresWebView: false, sectionMode: false,
params: [
{ name: "listType", title: "榜单", type: "enumeration", value: "recent", enumOptions: [
{ title: "近期热门", value: "recent"}, { title: "排行榜", value: "ranking"}, { title: "国产动漫合并榜", value: "merged"},
]},
{ name: "type", title: "类型", type: "enumeration", value: "all", enumOptions: [
{ title: "全部动画", value: "all"}, { title: "TV", value: "tv"},
{ title: "剧场版", value: "movie"}, { title: "三次元", value: "real"},
]},
{ name: "year", title: "年份", type: "input", value: "", placeholders: [
{ title: "不限", value: ""}, { title: "2026", value: "2026"},
{ title: "2025", value: "2025"}, { title: "2024", value: "2024"},
]},
{ name: "month", title: "月份", type: "enumeration", value: "all", enumOptions: [
{ title: "全部月份", value: "all"},
{ title: "1月", value: "1"}, { title: "2月", value: "2"}, { title: "3月", value: "3"},
{ title: "4月", value: "4"}, { title: "5月", value: "5"}, { title: "6月", value: "6"},
{ title: "7月", value: "7"}, { title: "8月", value: "8"}, { title: "9月", value: "9"},
{ title: "10月", value: "10"}, { title: "11月", value: "11"}, { title: "12月", value: "12"},
]},
{ name: "sort", title: "排序", type: "enumeration", value: "rank", enumOptions: [
{ title: "排名", value: "rank"}, { title: "热门趋势", value: "trends"}, { title: "标题", value: "title"},
]},
{ name: "region", title: "国家/地区", type: "enumeration", value: "all", enumOptions: [
{ title: "不限", value: "all"}, { title: "中国大陆", value: "cn"}, { title: "美国", value: "us"},
{ title: "欧美", value: "usgb"}, { title: "日本", value: "jp"}, { title: "韩国", value: "kr"},
{ title: "英国", value: "gb"}, { title: "港台", value: "hktw"},
]},
],
},
{
title: "红果短剧 · 全部",
description: "红果短剧新分类 · 全部，榜单二级筛选（同 App tab 结构），数据读 GitHub 快照，详情自制信息卡+分集，播放走自有解密 Worker（设置里填地址）",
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
title: "红果短剧 · 系列剧",
description: "红果短剧新分类 · 系列剧，榜单二级筛选（同 App tab 结构），数据读 GitHub 快照，详情自制信息卡+分集，播放走自有解密 Worker（设置里填地址）",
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
title: "红果短剧 · 漫剧",
description: "红果短剧新分类 · 漫剧，榜单二级筛选（同 App tab 结构），数据读 GitHub 快照，详情自制信息卡+分集，播放走自有解密 Worker（设置里填地址）",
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
title: "红果短剧 · 真人剧",
description: "红果短剧新分类 · 真人剧，榜单二级筛选（同 App tab 结构），数据读 GitHub 快照，详情自制信息卡+分集，播放走自有解密 Worker（设置里填地址）",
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
title: "红果短剧 · AI剧",
description: "红果短剧新分类 · AI剧，榜单二级筛选（同 App tab 结构），数据读 GitHub 快照，详情自制信息卡+分集，播放走自有解密 Worker（设置里填地址）",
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
title: "红果短剧 · 角色",
description: "红果短剧新分类 · 角色，榜单二级筛选（同 App tab 结构），数据读 GitHub 快照，详情自制信息卡+分集，播放走自有解密 Worker（设置里填地址）",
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

function withQuery(url, query) {
var parts = [];
for (var k in query) {
if (query[k] === undefined || query[k] === null || query[k] === "") continue;
parts.push(encodeURIComponent(k) + "=" + encodeURIComponent(query[k]));
}
return parts.length ? url + (url.indexOf("?") >= 0 ? "&" : "?") + parts.join("&") : url;
}

async function httpGet(url, options) {
var res = await Widget.http.get(url, options || {});
return res && res.data !== undefined ? res.data : res;
}

async function tmdbGet(api, params) {
var res = await Widget.tmdb.get(api, { params: params || {} });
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

async function mapLimit(list, limit, fn) {
var out = new Array(list.length);
var idx = 0;
async function worker() {
while (idx < list.length) {
var i = idx++;
out[i] = await fn(list[i], i);
}
}
var workers = [];
for (var w = 0; w < Math.min(limit, list.length); w++) workers.push(worker());
await Promise.all(workers);
return out;
}

var TMDB_GENRES = {
28: "动作", 12: "冒险", 16: "动画", 35: "喜剧", 80: "犯罪", 99: "纪录",
18: "剧情", 10751: "家庭", 14: "奇幻", 36: "历史", 27: "恐怖", 10402: "音乐",
9648: "悬疑", 10749: "爱情", 878: "科幻", 10770: "电视电影", 53: "惊悚",
10752: "战争", 37: "西部", 10759: "动作冒险", 10762: "儿童", 10763: "新闻",
10764: "真人秀", 10765: "科幻奇幻", 10766: "肥皂剧", 10767: "脱口秀", 10768: "战争政治",
};

// 副标题只保留简短的「年份 · 题材」（用户 2026-12-22 反馈全部列表显示不全长副标题）；
// 集数/评分只在首页角标和 episodeText/rating 字段，不进副标题。rating 参数保留兼容调用处，不再拼入。
function subtitleOf(year, genre, rating) {
var parts = [];
if (year) parts.push(String(year));
if (genre) parts.push(genre);
return parts.join(" · ");
}

function genreOf(m) {
var ids = (m && m.genre_ids) || [];
var names = [];
for (var i = 0; i < ids.length && names.length < 2; i++) {
if (TMDB_GENRES[ids[i]] && names.indexOf(TMDB_GENRES[ids[i]]) < 0) names.push(TMDB_GENRES[ids[i]]);
}
return names.join("/");
}

function tmdbItem(m, mediaType, extra) {
var item = {
id: String(m.id),
tmdbId: m.id,
type: "tmdb",
mediaType: mediaType,
title: m.title || m.name || "",
posterPath: m.poster_path || "",
backdropPath: m.backdrop_path || "",
rating: m.vote_average ? Math.round(m.vote_average * 10) / 10 : 0,
releaseDate: m.release_date || m.first_air_date || "",
description: m.overview || "",
genreTitle: genreOf(m),
originCountry: (m.origin_country || []).join(","),
subtitle: subtitleOf(yearOf(m.release_date || m.first_air_date || ""), genreOf(m), m.vote_average || 0),
};
if (extra) {
for (var k in extra) {
if (extra[k] !== undefined && extra[k] !== "") item[k] = extra[k];
}
}
if (!item.posterPath && item.coverUrl) item.posterPath = item.coverUrl;
return item;
}

// 标题不是中文时（TMDB zh-CN 缺译名，如银翼杀手），查翻译表补中文名
async function fixChineseTitle(item) {
if (!item || !item.tmdbId || /[\u4e00-\u9fff]/.test(item.title || "")) return item;
try {
var data = await tmdbGet(item.mediaType + "/" + item.tmdbId + "/translations", {});
var trs = (data && data.translations) || [];
var order = ["zh-CN", "zh-TW", "zh-HK", "zh-SG"];
for (var i = 0; i < order.length; i++) {
for (var j = 0; j < trs.length; j++) {
var t = trs[j];
var code = (t.iso_639_1 || "") + "-" + (t.iso_3166_1 || "");
var name = t.data && (t.data.name || t.data.title);
if (code === order[i] && name && /[\u4e00-\u9fff]/.test(name)) { item.title = name; return item; }
}
}
} catch (e) {}
return item;
}
async function fixChineseTitles(items) {
return mapLimit(items, 5, fixChineseTitle);
}

// 集数角标文本另带 episodeText 字段（原生若支持可显示）；副标题不拼集数/评分，保持简短。
function episodeBadgeText(ended, season, last, seasonTotal, totalAll) {
if (ended) return totalAll ? "全" + totalAll + "集" : "";
var prefix = season > 1 ? "第" + season + "季 " : "";
if (last && seasonTotal) return prefix + last + "/" + seasonTotal + "集";
if (last) return prefix + "更新至" + last + "集";
if (seasonTotal) return prefix + "共" + seasonTotal + "集";
return "";
}
function subtitleWithEpisode(item, badge) {
// 副标题只留年份·题材：剥掉可能残留的集数/评分段，不再拼 badge 和 ★评分
var parts = String(item.subtitle || "").split("·").map(function (x) { return x.trim(); })
.filter(function (x) { return x && !/集$/.test(x) && !/^(★\d+(\.\d+)?|\d+\.\d+)$/.test(x); });
item.subtitle = parts.join(" · ");
if (badge) item.episodeText = badge; else delete item.episodeText;
}

// 剧集集数角标（本季口径）：已更新=最新正季已播集数，总集数=该季 episode_count，
// 季号>1 时 genreTitle 带「第X季更新至Y集 总Z集」，首页模板显示「第X季 Y/Z集」；单季「更新至Y集 总Z集」→「Y/Z集」。
// 已完结（Ended/Canceled）只输出一份「全N集」（N=全剧总集数）。
async function addEpisodeInfo(item, tmdbId) {
try {
var d = await tmdbGet("tv/" + tmdbId, { language: "zh-CN" });
if (!d) return item;
item._runtime = (d.episode_run_time && d.episode_run_time[0]) || 0;
item._tmdbType = d.type || "";
var today = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
var regular = (d.seasons || []).filter(function (s) { return s && s.season_number > 0; });
var totalAll = d.number_of_episodes || regular.reduce(function (a, s) { return a + (s.episode_count || 0); }, 0);
var ended = d.status === "Ended" || d.status === "Canceled";
var season = 0, last = 0, seasonTotal = 0;
if (!ended) {
var lastEp = d.last_episode_to_air;
if (lastEp && lastEp.episode_number > 0 && lastEp.season_number !== 0) {
season = lastEp.season_number || 1;
last = lastEp.episode_number;
} else {
// last_episode_to_air 缺失（新剧开播初期 TMDB 未填，如《新聊斋》首日）或指向 season 0 特别篇：
// 回退到最新已开播正季，按 next_episode_to_air 推算或逐集 air_date 数已播集数（北京时间今天及以前），
// 不让特别篇集号冒充正季已更新集数。
var airedSeasons = regular.filter(function (s) { return s.air_date && s.air_date <= today; });
var pool = airedSeasons.length ? airedSeasons : regular.filter(function (s) { return !s.air_date; });
pool.sort(function (a, b) { return (b.season_number || 0) - (a.season_number || 0); });
if (pool.length && (d.first_air_date || item.releaseDate || "") <= today) {
season = pool[0].season_number;
var nextEp = d.next_episode_to_air;
if (nextEp && nextEp.season_number === season && nextEp.episode_number > 1) {
last = nextEp.episode_number - 1;
} else if (nextEp && nextEp.season_number > season) {
last = pool[0].episode_count || 0;
} else {
try {
var sd = await tmdbGet("tv/" + tmdbId + "/season/" + season, { language: "zh-CN" });
last = ((sd && sd.episodes) || []).filter(function (e) { return e && e.air_date && e.air_date <= today; }).length;
} catch (e2) {}
}
}
}
if (!season) season = 1;
// 分季拆条目（TMDB 里只有第1季、标题带「第X季」结尾，如综艺第二季独立条目）：季号按标题显示，总集数仍是该条目本季集数
if (season === 1) { var tm = String(item.title || d.name || d.original_name || "").match(/第([一二三四五六七八九十\d]+)季\s*$/) || String(item.title || d.name || d.original_name || "").match(/[^\d]([2-9])\s*$/); if (tm) { var cn = {"一":1,"二":2,"三":3,"四":4,"五":5,"六":6,"七":7,"八":8,"九":9,"十":10}; season = cn[tm[1]] || parseInt(tm[1], 10) || season; } }
var entry = null;
for (var i = 0; i < regular.length; i++) {
// 标题季号覆盖时条目内实际季号是 1，按第1季取总集数
if (regular[i].season_number === season || (regular.length === 1 && regular[i].season_number === 1)) entry = regular[i];
}
if (entry) seasonTotal = entry.episode_count || 0;
else if (!d.number_of_seasons || d.number_of_seasons <= 1) seasonTotal = totalAll;
if (seasonTotal && last > seasonTotal) seasonTotal = last;
}
var tags = [];
if (ended) {
if (totalAll) tags.push("全" + totalAll + "集");
} else {
var prefix = season > 1 ? "第" + season + "季" : "";
if (last) tags.push(prefix + "更新至" + last + "集");
if (seasonTotal) tags.push((last ? "" : prefix) + "总" + seasonTotal + "集");
}
// 去掉已有的集数标签（含 Bangumi 预置「总X集」），避免重复角标
var base = String(item.genreTitle || "").replace(/第\d+季更新至\d+集|更新至\d+集|第\d+季全\d+集|全\d+集|第\d+季总\d+集|总\d+集|共\d+集/g, "").replace(/\s+/g, " ").trim();
item.genreTitle = (base ? base + " " : "") + tags.join(" ");
item.durationText = tags.join(" ");
subtitleWithEpisode(item, episodeBadgeText(ended, season, last, seasonTotal, totalAll));
if (ended) {
item.episodeCount = totalAll;
item.totalEpisodes = totalAll;
item.numberOfEpisodes = totalAll;
} else {
item.episodeCount = last || seasonTotal;
item.totalEpisodes = seasonTotal;
item.numberOfEpisodes = seasonTotal;
}
} catch (e) {}
return item;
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

function normTitle(s) {
return String(s || "").toLowerCase().replace(/[\s·・:：\-—_'"“”‘’()（）\[\]【】]/g, "");
}

// 按标题在 TMDB 搜索并挑最像的一条；mediaTypes 按优先级
async function matchTmdbByTitle(titles, mediaTypes, year, language) {
titles = (titles || []).filter(Boolean);
if (!titles.length) return null;
var cacheKey = "match2:" + normTitle(titles[0]) + ":" + (year || "") + ":" + mediaTypes.join(",");
var cached = storageGet(cacheKey);
if (cached) {
try {
var c = JSON.parse(cached);
if (c && c.item && c.at && Date.now() - c.at < 30 * 86400000) return c;
} catch (e) {}
}
for (var t = 0; t < mediaTypes.length; t++) {
var mediaType = mediaTypes[t];
for (var q = 0; q < titles.length; q++) {
var data = await tmdbGet("search/" + mediaType, {
query: titles[q],
language: language || "zh-CN",
include_adult: false,
}).catch(function () { return null; });
var results = (data && data.results) || [];
var best = null, bestScore = 0;
for (var i = 0; i < results.length; i++) {
var r = results[i];
var names = [r.title, r.name, r.original_title, r.original_name].filter(Boolean).map(normTitle);
var score = 0;
for (var n = 0; n < titles.length; n++) {
var nt = normTitle(titles[n]);
if (names.indexOf(nt) >= 0) score = Math.max(score, 100);
else if (nt.length >= 3 && names.some(function (x) { return x.length >= 3 && (x.indexOf(nt) >= 0 || nt.indexOf(x) >= 0); })) score = Math.max(score, 75);
}
var ry = yearOf(r.release_date || r.first_air_date || "");
if (year && ry) score += ry === String(year) ? 30 : Math.abs(+ry - +year) <= 1 ? 10 : -20;
score += Math.min(10, (r.popularity || 0) / 20);
if (score > bestScore) { bestScore = score; best = r; }
}
if (best && bestScore >= 70) {
var out = { item: best, mediaType: mediaType, at: Date.now() };
storageSet(cacheKey, JSON.stringify(out));
return out;
}
}
}
return null;
}

// ---------- TMDB ----------

// 影视类型区分：剧集排除动漫/综艺，电影排除动漫，动漫=动画题材，综艺=真人秀/脱口秀
function typeGenreQuery(kind, mediaType, strictDrama) {
if (kind === "anime") return { with_genres: "16", without_genres: "10751,10762" };
if (kind === "variety") return { with_genres: "10764|10767", without_genres: "10762" };
// 地区剧集行（2026-12-23 日剧审计修复）：源头只抓 Scripted(4)/Miniseries(2) 剧情类，
// 排除纪录片题材(99)；摔角/综艺/纪录片常被误标剧情题材，靠 with_type 在源头挡掉。
if (mediaType === "tv" && strictDrama) return { without_genres: "16,99,10764,10767,10763,10762", with_type: "4|2" };
if (mediaType === "tv") return { without_genres: "16,10764,10767,10763,10762" };
return { without_genres: "16,10762" };
}
function typeGenreFilter(kind, mediaType) {
return function (m) {
var g = m.genre_ids || [];
if (kind === "anime") return g.indexOf(16) >= 0;
if (kind === "variety") return g.indexOf(10764) >= 0 || g.indexOf(10767) >= 0;
if (g.indexOf(16) >= 0) return false;
if (mediaType === "tv" && (g.indexOf(10764) >= 0 || g.indexOf(10767) >= 0 || g.indexOf(10763) >= 0 || g.indexOf(10762) >= 0)) return false;
return true;
};
}
function kindToMediaType(kind, fallback) {
if (kind === "movie") return "movie";
if (kind === "tv" || kind === "anime" || kind === "variety") return "tv";
return fallback;
}
// 按排序参数排原始结果：评分/票数走数值，最新走日期字符串（有效日期优先）
function sortResults(results, sortBy) {
if (!sortBy) return results;
var key = String(sortBy).replace(".desc", "");
return results.slice().sort(function (a, b) {
if (key === "first_air_date" || key === "primary_release_date") {
var da = a._effectiveDate || a.first_air_date || a.release_date || "";
var db = b._effectiveDate || b.first_air_date || b.release_date || "";
return da < db ? 1 : da > db ? -1 : (b.popularity || 0) - (a.popularity || 0);
}
if (key === "vote_average") { var wa = (a.vote_count ? (a.vote_average || 0) * (a.vote_count / (a.vote_count + 50)) : (a.vote_average || 0) * 0.5); var wb = (b.vote_count ? (b.vote_average || 0) * (b.vote_count / (b.vote_count + 50)) : (b.vote_average || 0) * 0.5); return wb - wa; }
return (b[key] || 0) - (a[key] || 0);
});
}

// 老剧出新季：有效时间取最新一季（不含特别篇、未播季）的首播日期，而不是第一季首播。
// 只查首播早于窗口起点的候选（靠近期播出进池的回归剧），新剧不额外请求。
async function addSeasonPremiereDates(results, sinceStr) {
var today = new Date().toISOString().slice(0, 10);
return mapLimit(results, 5, async function (m) {
m._effectiveDate = m.first_air_date || m.release_date || "";
if (!m.first_air_date || (sinceStr && m.first_air_date >= sinceStr)) return m;
try {
var d = await tmdbGet("tv/" + m.id, { language: "zh-CN" });
m._status = (d && d.status) || "";
m._tmdbType = (d && d.type) || "";
m._inProduction = !!(d && d.in_production);
m._lastAirDate = (d && d.last_air_date) || "";
var seasons = (d && d.seasons) || [];
for (var i = 0; i < seasons.length; i++) {
var sd = seasons[i] && seasons[i].air_date;
if (seasons[i] && seasons[i].season_number > 0 && sd && sd <= today && sd > m._effectiveDate) m._effectiveDate = sd;
}
} catch (e) {
try {
var d2 = await tmdbGet("tv/" + m.id, { language: "zh-CN" });
m._status = (d2 && d2.status) || "";
m._tmdbType = (d2 && d2.type) || "";
m._inProduction = !!(d2 && d2.in_production);
m._lastAirDate = (d2 && d2.last_air_date) || "";
var seasons2 = (d2 && d2.seasons) || [];
for (var j = 0; j < seasons2.length; j++) {
var sd2 = seasons2[j] && seasons2[j].air_date;
if (seasons2[j] && seasons2[j].season_number > 0 && sd2 && sd2 <= today && sd2 > m._effectiveDate) m._effectiveDate = sd2;
}
} catch (e2) {}
}
return m;
});
}

async function loadTodayHot(params, mediaType) {
var kind = params.mediaType || mediaType;
if (kind === "all") return loadTodayHotAll(params);
mediaType = kindToMediaType(kind, mediaType);
var region = String(params.region || "all").toLowerCase();
// 热门全球综艺（用户 2026-12-23 定）：按全球最热门排序，不走分桶回填凑数。
// TMDB discover 综艺题材按 popularity 抓候选；排除 >365 天无新季且已停播的陈年节目
// （1964/2007 尾巴），在播长寿节目保留、年份显示最新季。查不到详情的老节目宁可不进。
if (kind === "variety" && region === "all") {
var vResults = [];
var vYearAgoQ = new Date(Date.now() - 365 * 86400000).toISOString().slice(0, 10);
for (var vp = 1; vp <= 6 && vResults.length < 120; vp++) {
var vq = Object.assign({ language: "zh-CN", page: vp, sort_by: "popularity.desc", include_adult: false, "air_date.gte": vYearAgoQ }, typeGenreQuery(kind, mediaType));
var vdata = await tmdbGet("discover/tv", vq);
var vbatch = ((vdata && vdata.results) || []).filter(typeGenreFilter(kind, mediaType));
if (!vbatch.length) break;
vResults = vResults.concat(vbatch);
}
var vSeen = {};
vResults = vResults.filter(function (m) { if (vSeen[m.id]) return false; vSeen[m.id] = true; return true; });
var vToday = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
var vYearAgo = new Date(Date.now() - 365 * 86400000).toISOString().slice(0, 10);
vResults = vResults.filter(function (m) { var d = m.first_air_date || ""; return d && d <= vToday; });
vResults = await addSeasonPremiereDates(vResults, vYearAgo);
// 长寿在播节目 TMDB 可能只有一季、季首播是首播年：有效日期取最近播出日，年份显示最新
vResults.forEach(function (m) { if (m._lastAirDate && m._lastAirDate > (m._effectiveDate || "")) m._effectiveDate = m._lastAirDate; });
vResults = vResults.filter(function (m) {
var eff = m._effectiveDate || m.first_air_date || "";
if (eff >= vYearAgo) return true;
if (m._inProduction || m._status === "Returning Series") return true;
if (m._lastAirDate && m._lastAirDate >= vYearAgo) return true;
return false;
});
vResults.sort(function (a, b) { return (b.popularity || 0) - (a.popularity || 0); });
if (params.sort_by) vResults = sortResults(vResults, params.sort_by);
vResults = vResults.slice(0, 80);
var vItems = vResults.map(function (m) {
var it = tmdbItem(m, "tv");
if (m._effectiveDate && m._effectiveDate !== it.releaseDate) {
it.releaseDate = m._effectiveDate;
it.subtitle = subtitleOf(yearOf(m._effectiveDate), genreOf(m), m.vote_average || 0);
}
return it;
});
vItems = await mapLimit(vItems, 5, function (item) { return addEpisodeInfo(item, item.tmdbId); });
vItems = vItems.filter(function (it) { return !it._runtime || it._runtime >= 15; });
return fixChineseTitles(vItems.slice(0, 50));
}
var results = [];
var strictDrama = mediaType === "tv" && kind === "tv" && region !== "all";
if (region !== "all" || kind === "anime" || kind === "variety") {
// 选了国家/地区：今日趋势里该国条目太少，改走 discover。
// 目标是「近期最热门」：先看近半年（电影近一年）按热度排，票数门槛滤掉冷门噪音；
// 结果太少（港台/日剧等）再逐步放宽到一年、两年，避免空榜。
// 分桶配额优化（用户 2026-12-22 批准试）：近30天20、31-90天20、91-180天10，合并后默认热度倒序50，更偏新剧。
// 三桶分别按热度抓候选（20/20/10 配额各留回填余量，总页数与旧版相当），新剧有保底名额不被老热剧挤掉。
var bucketRanges = strictDrama ? [{ from: 0, to: 30, fetch: 140 }, { from: 31, to: 90, fetch: 140 }, { from: 91, to: 240, fetch: 100 }] : [{ from: 0, to: 30, fetch: 50 }, { from: 31, to: 90, fetch: 50 }, { from: 91, to: 240, fetch: 50 }];
var windowSince = new Date(Date.now() - 240 * 86400000).toISOString().slice(0, 10);
for (var bi = 0; bi < bucketRanges.length; bi++) {
var br = bucketRanges[bi];
var bucketResults = [];
var fetchVariants = strictDrama ? ["air_date", "first_air_date"] : [mediaType === "tv" ? "air_date" : "primary_release_date"];
for (var fv = 0; fv < fetchVariants.length; fv++) {
for (var dp = 1; dp <= (strictDrama ? 4 : 3) && bucketResults.length < br.fetch; dp++) {
var dq = Object.assign({ language: "zh-CN", page: dp, sort_by: "popularity.desc", include_adult: false }, typeGenreQuery(kind, mediaType, strictDrama));
if (region !== "all") {
dq.with_origin_country = region === "usgb" ? "US|GB|FR|DE|ES|IT|CA|AU" : region === "hktw" ? "HK|TW" : region.toUpperCase();
var langMap = { jp: "ja", kr: "ko", cn: "zh", hktw: "zh" };
if (langMap[region] && kind !== "anime" && kind !== "variety") dq.with_original_language = langMap[region];
}
var sinceStr = new Date(Date.now() - br.to * 86400000).toISOString().slice(0, 10);
var untilStr = new Date(Date.now() + 8 * 3600000 - br.from * 86400000).toISOString().slice(0, 10);
dq[fetchVariants[fv] + ".gte"] = sinceStr; dq[fetchVariants[fv] + ".lte"] = untilStr;
var ddata = await tmdbGet("discover/" + mediaType, dq);
var dbatch = (ddata && ddata.results) || [];
if (!dbatch.length) break;
bucketResults = bucketResults.concat(dbatch);
}
}
results = results.concat(bucketResults.slice(0, br.fetch));
}
// 总窗上限 240 天（2026-12-23 用户定）：桶凑不满先自适应扩窗（30→45→60 / 90→120→150 / 180→210→240），
// 不回填 240 天以上旧节目、不绕门槛凑数；扩到封顶仍不足如实少给。
} else {
// 全球行：过滤动漫/综艺/新闻后每页剩不下20，多抓几页并留75个候选，
// 短剧过滤后再取50。
for (var pg = 1; pg <= 8 && results.length < 75; pg++) {
var data = await tmdbGet("trending/" + mediaType + "/day", { language: "zh-CN", page: pg });
var batch = (data && data.results) || [];
if (!batch.length) break;
batch = batch.filter(typeGenreFilter(kind, mediaType));
results = results.concat(batch);
}
var todayG = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
results = results.filter(function (m) { var d = m.first_air_date || m.release_date || ""; return !d || d <= todayG; }).slice(0, 75);
}
var seenHot = {};
results = results.filter(function (m) { if (seenHot[m.id]) return false; seenHot[m.id] = true; return true; });
if (!results.length) throw new Error("TMDB 今日热门为空");
if (region !== "all" || kind === "anime" || kind === "variety") {
// 分桶配额：按有效日期（老剧最新一季首播、新剧/电影首播/上映）分桶，
// 近30天20、31-90天20、91-180天10；分桶按有效日期=最新一季首播（老剧新季近期首播进新桶，不进老桶）；
// 新桶优先评分人数>=10（防刚上无口碑噪音）；老桶只留高热高分（评分>=7.0、票数>=30、
// 热度>=新桶最高热度的30%），不够不拿老冷剧凑数、由新/中桶顺延补满50（全池不足50才最后回填）。
// 最终合并默认按热度倒序显示（2026-12-23 纠正：此前默认日期倒序与「最新」同序）；选最新才按有效日期倒序。
if (mediaType === "tv") results = await addSeasonPremiereDates(results, windowSince);
var todaySel = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
var todayMs = Date.parse(todaySel + "T00:00:00Z");
results = results.filter(function (m) { var d = m._effectiveDate || m.first_air_date || m.release_date || ""; return d && d <= todaySel; });
results.forEach(function (m) {
var d = m._effectiveDate || m.first_air_date || m.release_date || "";
var age = Math.floor((todayMs - Date.parse(d + "T00:00:00Z")) / 86400000);
m._age = age;
m._bucket = age <= 60 ? 0 : age <= 150 ? 1 : age <= 240 ? 2 : 3;
});
results = results.filter(function (m) { return m._age <= 240; });
results = results.slice().sort(function (a, b) {
if (a._bucket !== b._bucket) return a._bucket - b._bucket;
return (b.popularity || 0) - (a.popularity || 0);
});
// 先按最新季首播分桶、桶内热度序，再截取候选做详情校验/集数富集，避免长寿周更节目占满名额后才发现落入旧桶。
var enrichCaps = strictDrama ? [80, 80, 40] : [50, 60, 40];
var capped = [], capCount = [0, 0, 0];
results.forEach(function (m) { if (capCount[m._bucket] < enrichCaps[m._bucket]) { capped.push(m); capCount[m._bucket]++; } });
results = capped;
}
if (region === "all" && kind !== "anime" && kind !== "variety") {
// 全球行：老剧出新季显示新季年份（只查首播早于近半年的），排序参数在此生效
if (mediaType === "tv") {
var sinceGlobal = new Date(Date.now() - 180 * 86400000).toISOString().slice(0, 10);
results = await addSeasonPremiereDates(results, sinceGlobal);
}
if (params.sort_by) results = sortResults(results, params.sort_by);
}
var items = results.map(function (m) {
var it = tmdbItem(m, mediaType);
it._bucket = m._bucket;
it._popularity = m.popularity || 0;
it._voteCount = m.vote_count || 0;
it._voteAverage = m.vote_average || 0;
it._tmdbType = m._tmdbType || "";
it._age = m._age;
if (m._effectiveDate && m._effectiveDate !== it.releaseDate) {
it.releaseDate = m._effectiveDate;
it.subtitle = subtitleOf(yearOf(m._effectiveDate), genreOf(m), m.vote_average || 0);
}
return it;
});
if (mediaType === "tv") {
items = await mapLimit(items, 5, function (item) { return addEpisodeInfo(item, item.tmdbId); });
// 排除短剧：单集时长不足15分钟
items = items.filter(function (it) { return !it._runtime || it._runtime >= 15; });
if (strictDrama) items = items.filter(function (it) { return !it._tmdbType || it._tmdbType === "Scripted" || it._tmdbType === "Miniseries"; });
}
// 地区/动漫/综艺行分桶配额入选：items 已按桶内热度序且短剧已剔除，
// 每桶取配额（20/20/10）：新桶(0)评分人数>=10优先、门槛外顺延；
// 老桶(2，含>180天回填桶3)只取高热高分（评分>=7.0、票数>=30、热度>=新桶最高热度30%），
// 不够由新/中桶补，不拿很老没人看的凑数；全池不足50才最后回填。默认按热度倒序显示（与标签一致），选最新才按有效日期倒序。
// 全球行保持趋势序截50。明确选了排序时只改显示顺序，不改变入选集合。
var finalItems;
if (region !== "all" || kind === "anime" || kind === "variety") {
var quotas = [20, 20, 10];
var newTopPop = 0;
items.forEach(function (it) { if (it._bucket === 0 && (it._popularity || 0) > newTopPop) newTopPop = it._popularity || 0; });
var oldPopFloor = newTopPop * 0.3;
var bucketGate = function (it) {
if (it._bucket === 0) return (it._voteCount || 0) >= 10 ? 0 : 1;
if (it._bucket >= 2) return ((it._voteAverage || 0) >= 7 && (it._voteCount || 0) >= 30 && (it._popularity || 0) >= oldPopFloor) ? 0 : 1;
return 0;
};
// 自适应扩窗：按合格候选数定三桶边界（不重叠）。新桶数门槛内（票数>=10），老桶数门槛内（高热高分）。
var gatePass = function (it, b) {
if (b === 0) return (it._voteCount || 0) >= 10;
if (b === 2) return (it._voteAverage || 0) >= 7 && (it._voteCount || 0) >= 30 && (it._popularity || 0) >= oldPopFloor;
return true;
};
var countIn = function (lo, hi, b) { return items.filter(function (it) { return it._age > lo && it._age <= hi && gatePass(it, b); }).length; };
var pickEnd = function (ends, lo, quota, b) { for (var ei = 0; ei < ends.length; ei++) { if (ends[ei] > lo && countIn(lo, ends[ei], b) >= quota) return ends[ei]; } return ends[ends.length - 1]; };
var b0End = pickEnd([30, 45, 60], -1, quotas[0], 0);
var b1End = pickEnd([90, 105, 120, 150], b0End, quotas[1], 1);
var b2End = pickEnd([180, 210, 240], b1End, quotas[2], 2);
items = items.filter(function (it) { return it._age <= b2End; });
items.forEach(function (it) { it._bucket = it._age <= b0End ? 0 : it._age <= b1End ? 1 : 2; it._bucketWindows = [b0End, b1End, b2End]; });
var picked = [], pickedIds = {};
for (var qi = 0; qi < quotas.length; qi++) {
var inBucket = items.filter(function (it) { return it._bucket === qi; })
.slice().sort(function (a, b) {
var ga = bucketGate(a), gb = bucketGate(b);
if (ga !== gb) return ga - gb;
return (b._popularity || 0) - (a._popularity || 0);
});
if (qi === 2) inBucket = inBucket.filter(function (it) { return bucketGate(it) === 0; });
inBucket = inBucket.slice(0, quotas[qi]);
inBucket.forEach(function (it) { picked.push(it); pickedIds[it.tmdbId] = true; });
}
if (picked.length < 50) {
var rest = items.filter(function (it) { return !pickedIds[it.tmdbId] && it._bucket <= 2 && !(it._bucket >= 2 && bucketGate(it) === 1); })
.slice().sort(function (a, b) {
var ga = bucketGate(a), gb = bucketGate(b);
if (ga !== gb) return ga - gb;
var oa = (ga === 1 && a._bucket >= 2) ? 1 : 0, ob = (gb === 1 && b._bucket >= 2) ? 1 : 0;
if (oa !== ob) return oa - ob;
return (b._popularity || 0) - (a._popularity || 0);
});
for (var ri = 0; ri < rest.length && picked.length < 50; ri++) picked.push(rest[ri]);
}
picked.sort(function (a, b) {
var dp = (b._popularity || 0) - (a._popularity || 0);
if (dp) return dp;
var da = a.releaseDate || "", db = b.releaseDate || "";
return da < db ? 1 : da > db ? -1 : 0;
});
finalItems = picked.slice(0, 50);
} else {
finalItems = items.slice(0, 50);
}
if ((region !== "all" || kind === "anime" || kind === "variety") && params.sort_by) {
var byId = {};
results.forEach(function (m) { byId[m.id] = m; });
var sortedRaw = sortResults(finalItems.map(function (it) { return byId[it.tmdbId]; }).filter(Boolean), params.sort_by);
var itemById = {};
finalItems.forEach(function (it) { itemById[it.tmdbId] = it; });
finalItems = sortedRaw.map(function (m) { return itemById[m.id]; });
}
finalItems.forEach(function (it) { delete it._bucket; delete it._voteAverage; delete it._tmdbType; delete it._runtime; delete it._age; delete it._bucketWindows; if (!params._keepSortKeys) { delete it._popularity; delete it._voteCount; } });
return fixChineseTitles(finalItems);
}


async function loadTodayHotAll(params) {
params = params || {};
var wantKind0 = params.mediaType || "all";
if (wantKind0 !== "all") return loadTodayHot(params, wantKind0 === "movie" ? "movie" : "tv");
var region = String(params.region || "all").toLowerCase();
if (region !== "all") {
var pair = await Promise.all([
loadTodayHot(Object.assign({}, params, { mediaType: "tv", sort_by: "", _keepSortKeys: true }), "tv").catch(function () { return []; }),
loadTodayHot(Object.assign({}, params, { mediaType: "movie", sort_by: "", _keepSortKeys: true }), "movie").catch(function () { return []; }),
]);
var mergedAll = [];
for (var mi = 0; mi < 50; mi++) { if (pair[0][mi]) mergedAll.push(pair[0][mi]); if (pair[1][mi]) mergedAll.push(pair[1][mi]); }
var mergedFinal = mergedAll.slice(0, 50);
if (params.sort_by === "vote_average.desc") mergedFinal.sort(function (a, b) { return (b.rating || 0) - (a.rating || 0); });
else if (params.sort_by === "vote_count.desc") mergedFinal.sort(function (a, b) { return (b._voteCount || 0) - (a._voteCount || 0); });
else if (params.sort_by === "first_air_date.desc") mergedFinal.sort(function (a, b) { var da = a.releaseDate || "", db = b.releaseDate || ""; return da < db ? 1 : da > db ? -1 : 0; });
else mergedFinal.sort(function (a, b) { var dp = (b._popularity || 0) - (a._popularity || 0); if (dp) return dp; var da = a.releaseDate || "", db = b.releaseDate || ""; return da < db ? 1 : da > db ? -1 : 0; });
mergedFinal.forEach(function (it) { delete it._popularity; delete it._voteCount; });
return mergedFinal;
}
var results = [];
for (var pg = 1; pg <= 8 && results.length < 75; pg++) {
var data = await tmdbGet("trending/all/day", { language: "zh-CN", page: pg });
var wantKind = params.mediaType || "all";
var batch = ((data && data.results) || []).filter(function (m) {
if (m.media_type !== "movie" && m.media_type !== "tv") return false;
if (wantKind === "all") { var gg = m.genre_ids || []; return gg.indexOf(16) < 0 && gg.indexOf(10764) < 0 && gg.indexOf(10767) < 0 && gg.indexOf(10762) < 0 && gg.indexOf(10763) < 0; }
if (wantKind === "anime") return (m.genre_ids || []).indexOf(16) >= 0;
if (wantKind === "variety") return m.media_type === "tv" && ((m.genre_ids || []).indexOf(10764) >= 0 || (m.genre_ids || []).indexOf(10767) >= 0);
return m.media_type === wantKind && (m.genre_ids || []).indexOf(16) < 0;
});
if (!batch.length) break;
if (region !== "all") {
var codes = region === "usgb" ? ["US", "GB"] : region === "hktw" ? ["HK", "TW"] : [region.toUpperCase()];
batch = batch.filter(function (m) {
return (m.origin_country || []).some(function (c) { return codes.indexOf(c) >= 0; });
});
}
results = results.concat(batch);
}
var seenAll = {};
var todayAll = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
results = results.filter(function (m) { var d = m.first_air_date || m.release_date || ""; if (d && d > todayAll) return false; if (seenAll[m.id]) return false; seenAll[m.id] = true; return true; }).slice(0, 75);
if (!results.length) throw new Error("TMDB 今日热门为空");
if (params.sort_by) results = sortResults(results, params.sort_by);
var items = results.map(function (m) { return tmdbItem(m, m.media_type); });
items = await mapLimit(items, 5, function (item) {
return item.mediaType === "tv" ? addEpisodeInfo(item, item.tmdbId) : item;
});
items = items.filter(function (it) { return it.mediaType !== "tv" || !it._runtime || it._runtime >= 15; });
return fixChineseTitles(items.slice(0, 50));
}

async function loadTodayHotTV(params) { return loadTodayHot(params || {}, "tv"); }
async function loadTodayHotMovies(params) { return loadTodayHot(params || {}, "movie"); }

// ---------- 豆瓣 ----------

// 从榜单链接里解析 subject_collection id（支持 dispatch uri 和 rexxar api 两种链接）
function doubanCollectionId(url) {
var s = String(url || "");
var m = s.match(/subject_collection\/([a-z0-9_]+)/i);
return m ? m[1] : "";
}

async function fetchDoubanCollection(collectionId, limit) {
var items = [];
var start = 0;
while (items.length < limit) {
var count = Math.min(50, limit - items.length);
var data = await httpGet(
withQuery("https://m.douban.com/rexxar/api/v2/subject_collection/" + collectionId + "/items", { start: start, count: count }),
{ headers: { "User-Agent": UA, Referer: "https://m.douban.com/" } }
);
var batch = (data && data.subject_collection_items) || [];
if (!batch.length) break;
items = items.concat(batch);
start += batch.length;
if (batch.length < count) break;
}
return items.slice(0, limit);
}

function doubanGenre(s) {
var seg = String(s.card_subtitle || "").split("/").map(function (x) { return x.trim(); });
for (var i = 0; i < seg.length; i++) {
if (/^(19|20)\d{2}$/.test(seg[i])) continue;
if (/^[\u4e00-\u9fa5]{2,4}(\s[\u4e00-\u9fa5]{2,4})*$/.test(seg[i]) && i >= 2) return seg[i].split(" ")[0];
}
return "";
}

function doubanRating(s) {
if (s.rating && s.rating.value) return s.rating.value;
return parseFloat(s.rate) || 0;
}

async function doubanItemsToVideoItems(subjects, mediaType) {
return mapLimit(subjects, 5, async function (s, i) {
var rank = s.rank || i + 1;
var rating = doubanRating(s);
var cover = (s.pic && (s.pic.large || s.pic.normal)) || s.cover_url || s.cover || "";
var countryMap = { "中国大陆": "CN", "中国": "CN", "美国": "US", "英国": "GB", "日本": "JP", "韩国": "KR", "中国香港": "HK", "香港": "HK", "中国台湾": "TW", "台湾": "TW", "法国": "FR", "德国": "DE", "印度": "IN", "泰国": "TH", "西班牙": "ES", "意大利": "IT", "加拿大": "CA", "澳大利亚": "AU" };
var countrySeg = String(s.card_subtitle || "").split("/").map(function (x) { return x.trim(); })[1] || "";
var countryCodes = countrySeg.split(/\s+/).map(function (c) { return countryMap[c]; }).filter(Boolean);
var extra = {
title: s.title,
rating: rating,
coverUrl: cover,
originCountry: countryCodes.length ? countryCodes.join(",") : undefined,
genreTitle: "豆瓣 #" + rank,
subtitle: subtitleOf(s.year || yearOf(s.card_subtitle || ""), doubanGenre(s), rating),
};
var stripped = String(s.title || "").replace(/\s*第[一二三四五六七八九十\d]+季.*$/, "").replace(/\s*Season\s*\d+.*$/i, "");
var matched = await matchTmdbByTitle(stripped !== s.title ? [s.title, stripped] : [s.title], [mediaType], s.year || yearOf(s.card_subtitle || ""));
if (matched) {
var item = tmdbItem(matched.item, matched.mediaType, extra);
if (!doubanGenre(s)) item.subtitle = subtitleOf(s.year || yearOf(s.card_subtitle || ""), genreOf(matched.item), rating);
delete item.tmdbId; // 剥离 TMDB 身份字段，防宿主覆盖副标题/角标
item.doubanId = s.id;
if (matched.mediaType === "tv") await addEpisodeInfo(item, matched.item.id);
return item;
}
return {
id: String(s.id),
doubanId: s.id,
type: "douban",
mediaType: mediaType,
title: s.title,
posterPath: cover,
coverUrl: cover,
rating: rating,
releaseDate: s.year ? s.year + "-01-01" : "",
genreTitle: extra.genreTitle,
subtitle: extra.subtitle,
originCountry: extra.originCountry || "",
description: s.card_subtitle || s.info || "",
};
});
}

// 地区过滤：按匹配到的 TMDB 出品国；过滤后为空就如实返回空，不再静默回退全榜
function filterByRegion(items, region) {
var r = String(region || "all").toLowerCase();
if (r === "all") return items;
var codes = r === "usgb" ? ["US", "GB", "FR", "DE", "ES", "IT", "CA", "AU"] : r === "hktw" ? ["HK", "TW"] : [r.toUpperCase()];
return items.filter(function (it) {
return String(it.originCountry || "").split(",").some(function (c) { return codes.indexOf(c) >= 0; });
});
}

async function loadDoubanHotListWithTmdb(params) {
params = params || {};
var kind = params.type || "movie";
var limit = limitOf(params, 20);
if (kind === "all") {
var dboth = await Promise.all([
loadDoubanHotListWithTmdb(Object.assign({}, params, { type: "movie" })),
loadDoubanHotListWithTmdb(Object.assign({}, params, { type: "tv" })),
]);
var dall = [];
for (var di = 0; di < limit; di++) { if (dboth[0][di]) dall.push(dboth[0][di]); if (dboth[1][di]) dall.push(dboth[1][di]); }
dall = dall.slice(0, limit);
dall.forEach(function (it, i) { it.genreTitle = "豆瓣 #" + (i + 1); });
return dall;
}
var mediaType = kindToMediaType(kind, "movie");
var region = String(params.region || "all").toLowerCase();
// 选了地区要多抓候选再过滤；数量参数决定最终返回条数（豆瓣热门源本身电影/剧集各10条、动漫35条）
var fetchCount = region !== "all" ? 50 : limit;
if (kind === "variety") {
var vcache = null;
try { vcache = JSON.parse(storageGet("doubanVariety") || "null"); } catch (e) {}
var vdata = null;
if (vcache && Date.now() - vcache.at < 3600000) vdata = vcache.data;
else {
try {
vdata = await httpGet(withQuery("https://movie.douban.com/j/search_subjects", {
type: "tv", tag: "综艺", sort: "recommend", page_limit: fetchCount, page_start: 0,
}), { headers: { "User-Agent": UA, Referer: "https://movie.douban.com/" } });
if (vdata && vdata.subjects && vdata.subjects.length) storageSet("doubanVariety", JSON.stringify({ at: Date.now(), data: vdata }));
} catch (e) { if (vcache) vdata = vcache.data; else throw e; }
}
var vsubjects = ((vdata && vdata.subjects) || []).map(function (x) {
return { id: x.id, title: x.title, year: "", rank: 0, rating: { value: parseFloat(x.rate) || 0 }, pic: { large: x.cover || "" }, card_subtitle: "" };
});
if (!vsubjects.length) throw new Error("豆瓣综艺榜为空，可能被限流，稍后再试");
var vitems = await doubanItemsToVideoItems(vsubjects, "tv");
var vout = filterByRegion(vitems.filter(Boolean), region).slice(0, limit);
if (region !== "all" && !vout.length) throw new Error("豆瓣综艺该地区暂无条目");
return vout;
}
var collectionId = kind === "anime" ? "tv_animation" :
kind === "tv" ? "tv_real_time_hotest" :
kind === "movie" ? "movie_real_time_hotest" :
doubanCollectionId(params.url) || "movie_real_time_hotest";
var subjects = await fetchDoubanCollection(collectionId, fetchCount);
if (!subjects.length) throw new Error("豆瓣热榜为空，可能被限流，稍后再试");
var items = await doubanItemsToVideoItems(subjects, mediaType);
var hout = filterByRegion(items.filter(Boolean), region).slice(0, limit);
if (region !== "all" && !hout.length) throw new Error("豆瓣热门该地区暂无条目（源头条目少）");
return hout;
}

async function loadDoubanItemsFromApi(params) {
params = params || {};
var kind = params.type || "movie";
// 豆瓣官方只有电影 Top250（tv_top250 接口不存在，2026-12-22 实测 404），选剧集/动漫/综艺如实报错不冒充
if (kind !== "movie" && kind !== "all") throw new Error("豆瓣 Top250 只有电影榜，请把影视类型切到电影或剧集+电影");
var limit = limitOf(params, 20);
var region = String(params.region || "all").toLowerCase();
var collectionId = doubanCollectionId(params.url) || "movie_top250";
// 选了地区要从整榜里筛，多抓候选
var subjects = await fetchDoubanCollection(collectionId, region !== "all" ? 250 : limit);
if (!subjects.length) throw new Error("豆瓣榜单为空，可能被限流，稍后再试");
var items = await doubanItemsToVideoItems(subjects, "movie");
var tout = filterByRegion(items.filter(Boolean), region).slice(0, limit);
if (region !== "all" && !tout.length) throw new Error("豆瓣 Top250 该地区暂无条目");
return tout;
}

// ---------- IMDb ----------
// Top250 走内嵌官方数据集（datasets.imdbws.com 按 IMDb 加权公式计算，2026-12-10 生成），TMDB 匹配补海报/详情
var IMDB_TOP_MOVIE = [["tt0111161","The Shawshank Redemption","1994",9.3],["tt0068646","The Godfather","1972",9.2],["tt0468569","The Dark Knight","2008",9.1],["tt0167260","The Lord of the Rings: The Return of the King","2003",9.0],["tt0108052","Schindler's List","1993",9.0],["tt0071562","The Godfather Part II","1974",9.0],["tt0050083","12 Angry Men","1957",9.0],["tt0120737","The Lord of the Rings: The Fellowship of the Ring","2001",8.9],["tt1375666","Inception","2010",8.8],["tt0137523","Fight Club","1999",8.8],["tt0109830","Forrest Gump","1994",8.8],["tt0110912","Pulp Fiction","1994",8.8],["tt0167261","The Lord of the Rings: The Two Towers","2002",8.8],["tt0060196","The Good, the Bad and the Ugly","1966",8.8],["tt0816692","Interstellar","2014",8.7],["tt0133093","The Matrix","1999",8.7],["tt0080684","Star Wars: Episode V - The Empire Strikes Back","1980",8.7],["tt0099685","GoodFellas","1990",8.7],["tt0114369","Seven","1995",8.6],["tt0102926","The Silence of the Lambs","1991",8.6],["tt0120815","Saving Private Ryan","1998",8.6],["tt0120689","The Green Mile","1999",8.6],["tt0076759","Star Wars: Episode IV - A New Hope","1977",8.6],["tt0103064","Terminator 2: Judgment Day","1991",8.6],["tt0073486","One Flew Over the Cuckoo's Nest","1975",8.6],["tt0245429","Spirited Away","2001",8.6],["tt0317248","City of God","2002",8.6],["tt0118799","Life Is Beautiful","1997",8.6],["tt0038650","It's a Wonderful Life","1946",8.6],["tt0047478","Seven Samurai","1954",8.6],["tt1853728","Django Unchained","2012",8.5],["tt0172495","Gladiator","2000",8.5],["tt0482571","The Prestige","2006",8.5],["tt0407887","The Departed","2006",8.5],["tt0088763","Back to the Future","1985",8.5],["tt0110413","Léon: The Professional","1994",8.5],["tt0120586","American History X","1998",8.5],["tt0110357","The Lion King","1994",8.5],["tt0114814","The Usual Suspects","1995",8.5],["tt6751668","Parasite","2019",8.5],["tt2582802","Whiplash","2014",8.5],["tt1675434","The Intouchables","2011",8.5],["tt0253474","The Pianist","2002",8.5],["tt0054215","Psycho","1960",8.5],["tt0034583","Casablanca","1942",8.5],["tt9362722","Spider-Man: Across the Spider-Verse","2023",8.5],["tt15097216","Jai Bhim","2021",8.6],["tt0095327","Grave of the Fireflies","1988",8.5],["tt0064116","Once Upon a Time in the West","1968",8.5],["tt1345836","The Dark Knight Rises","2012",8.4],["tt0361748","Inglourious Basterds","2009",8.4],["tt4154796","Avengers: Endgame","2019",8.4],["tt0209144","Memento","2000",8.4],["tt4154756","Avengers: Infinity War","2018",8.4],["tt0095765","Cinema Paradiso","1988",8.5],["tt0910970","WALL·E","2008",8.4],["tt0119217","Good Will Hunting","1997",8.4],["tt0081505","The Shining","1980",8.4],["tt23849204","12th Fail","2023",8.6],["tt0082971","Raiders of the Lost Ark","1981",8.4],["tt0078748","Alien","1979",8.4],["tt0027977","Modern Times","1936",8.5],["tt0090605","Aliens","1986",8.4],["tt4633694","Spider-Man: Into the Spider-Verse","2018",8.4],["tt15239678","Dune: Part Two","2024",8.4],["tt0078788","Apocalypse Now","1979",8.4],["tt2380307","Coco","2017",8.4],["tt10811166","The Kashmir Files","2022",8.4],["tt0047396","Rear Window","1954",8.4],["tt28089784","Punjab '95","2026",8.7],["tt1187043","3 Idiots","2009",8.4],["tt0086879","Amadeus","1984",8.4],["tt0021749","City Lights","1931",8.5],["tt0405094","The Lives of Others","2006",8.4],["tt5311514","Your Name.","2016",8.4],["tt10189514","Soorarai Pottru","2020",8.6],["tt7286456","Joker","2019",8.3],["tt0169547","American Beauty","1999",8.3],["tt1049413","Up","2009",8.3],["tt0086190","Star Wars: Episode VI - Return of the Jedi","1983",8.3],["tt0114709","Toy Story","1995",8.3],["tt0338013","Eternal Sunshine of the Spotless Mind","2004",8.3],["tt0112573","Braveheart","1995",8.3],["tt0086250","Scarface","1983",8.3],["tt0435761","Toy Story 3","2010",8.3],["tt0180093","Requiem for a Dream","2000",8.3],["tt0252487","The Chaos Class","1975",9.1],["tt0113277","Heat","1995",8.3],["tt0043014","Sunset Boulevard","1950",8.4],["tt0062622","2001: A Space Odyssey","1968",8.3],["tt0032553","The Great Dictator","1940",8.4],["tt0364569","Oldboy","2003",8.3],["tt0050825","Paths of Glory","1957",8.4],["tt33764258","The Odyssey","2026",8.3],["tt0057012","Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb","1964",8.3],["tt45368240","You Can See Everything","2026",8.7],["tt0119698","Princess Mononoke","1997",8.3],["tt2106476","The Hunt","2012",8.3],["tt0087843","Once Upon a Time in America","1984",8.3],["tt0056058","Harakiri","1962",8.6],["tt0056172","Lawrence of Arabia","1962",8.3],["tt6019206","Kill Bill: The Whole Bloody Affair","2004",8.7],["tt0993846","The Wolf of Wall Street","2013",8.2],["tt0372784","Batman Begins","2005",8.2],["tt1130884","Shutter Island","2010",8.2],["tt0051201","Witness for the Prosecution","1957",8.4],["tt0120382","The Truman Show","1998",8.2],["tt0082096","Das Boot","1981",8.3],["tt0266697","Kill Bill: Vol. 1","2003",8.2],["tt0045152","Singin' in the Rain","1952",8.3],["tt0266543","Finding Nemo","2003",8.2],["tt0477348","No Country for Old Men","2007",8.2],["tt0107290","Jurassic Park","1993",8.2],["tt0105236","Reservoir Dogs","1992",8.2],["tt0167404","The Sixth Sense","1999",8.2],["tt1832382","A Separation","2011",8.3],["tt15398776","Oppenheimer","2023",8.2],["tt0268978","A Beautiful Mind","2001",8.2],["tt0075314","Taxi Driver","1976",8.2],["tt0095016","Die Hard","1988",8.2],["tt0208092","Snatch","2000",8.2],["tt1392214","Prisoners","2013",8.2],["tt0066921","A Clockwork Orange","1971",8.2],["tt1255953","Incendies","2010",8.3],["tt1745960","Top Gun: Maverick","2022",8.2],["tt0097576","Indiana Jones and the Last Crusade","1989",8.2],["tt0093058","Full Metal Jacket","1987",8.2],["tt0211915","Amélie","2001",8.2],["tt8579674","1917","2019",8.2],["tt5074352","Dangal","2016",8.3],["tt0457430","Pan's Labyrinth","2006",8.2],["tt0469494","There Will Be Blood","2007",8.2],["tt6966692","Green Book","2018",8.2],["tt0986264","Like Stars on Earth","2007",8.3],["tt0119488","L.A. Confidential","1997",8.2],["tt0112641","Casino","1995",8.2],["tt12042730","Project Hail Mary","2026",8.2],["tt0053604","The Apartment","1960",8.3],["tt0084787","The Thing","1982",8.2],["tt0347149","Howl's Moving Castle","2004",8.2],["tt0033467","Citizen Kane","1941",8.2],["tt0105695","Unforgiven","1992",8.2],["tt0052357","Vertigo","1958",8.2],["tt8267604","Capernaum","2018",8.4],["tt0363163","Downfall","2004",8.2],["tt0022100","M","1931",8.3],["tt0036775","Double Indemnity","1944",8.3],["tt0053125","North by Northwest","1959",8.2],["tt0031381","Gone with the Wind","1939",8.2],["tt0056592","To Kill a Mockingbird","1962",8.2],["tt20850406","Sita Ramam","2022",8.5],["tt0053291","Some Like It Hot","1959",8.2],["tt0070735","The Sting","1973",8.2],["tt0059578","For a Few Dollars More","1965",8.2],["tt0080678","The Elephant Man","1980",8.2],["tt0057115","The Great Escape","1963",8.2],["tt0325980","Pirates of the Caribbean: The Curse of the Black Pearl","2003",8.1],["tt0264464","Catch Me If You Can","2002",8.1],["tt0434409","V for Vendetta","2005",8.1],["tt1392190","Mad Max: Fury Road","2015",8.1],["tt2267998","Gone Girl","2014",8.1],["tt33175825","Attack on Titan: The Last Attack","2024",8.9],["tt0198781","Monsters, Inc.","2001",8.1],["tt10872600","Spider-Man: No Way Home","2021",8.1],["tt1201607","Harry Potter and the Deathly Hallows: Part 2","2011",8.1],["tt0088247","The Terminator","1984",8.1],["tt2278388","The Grand Budapest Hotel","2014",8.1],["tt0382932","Ratatouille","2007",8.1],["tt3315342","Logan","2017",8.1],["tt2096673","Inside Out","2015",8.1],["tt10272386","The Father","2020",8.2],["tt0118715","The Big Lebowski","1998",8.1],["tt0892769","How to Train Your Dragon","2010",8.1],["tt0083658","Blade Runner","1982",8.1],["tt8503618","Hamilton","2020",8.3],["tt1205489","Gran Torino","2008",8.1],["tt1305806","The Secret in Their Eyes","2009",8.2],["tt4729430","Klaus","2019",8.2],["tt0116282","Fargo","1996",8.1],["tt2024544","12 Years a Slave","2013",8.1],["tt0117951","Trainspotting","1996",8.1],["tt0405159","Million Dollar Baby","2004",8.1],["tt0073195","Jaws","1975",8.1],["tt9263550","Rocketry: The Nambi Effect","2022",8.6],["tt8110330","Dil Bechara","2020",8.3],["tt0075148","Rocky","1976",8.1],["tt2119532","Hacksaw Ridge","2016",8.1],["tt0097165","Dead Poets Society","1989",8.1],["tt0120735","Lock, Stock and Two Smoking Barrels","1998",8.1],["tt5027774","Three Billboards Outside Ebbing, Missouri","2017",8.1],["tt0071853","Monty Python and the Holy Grail","1975",8.1],["tt1950186","Ford v Ferrari","2019",8.1],["tt1979320","Rush","2013",8.1],["tt1895587","Spotlight","2015",8.1],["tt1291584","Warrior","2011",8.1],["tt1454029","The Help","2011",8.1],["tt0091251","Come and See","1985",8.3],["tt0017136","Metropolis","1927",8.2],["tt0070047","The Exorcist","1973",8.1],["tt0092005","Stand by Me","1986",8.1],["tt3170832","Room","2015",8.1],["tt0032138","The Wizard of Oz","1939",8.1],["tt0040522","Bicycle Thieves","1948",8.2],["tt0096283","My Neighbor Totoro","1988",8.1],["tt0081398","Raging Bull","1980",8.1],["tt0395169","Hotel Rwanda","2004",8.1],["tt0077416","The Deer Hunter","1978",8.1],["tt0112471","Before Sunrise","1995",8.1],["tt0071315","Chinatown","1974",8.1],["tt10698680","K.G.F: Chapter 2","2022",8.2],["tt1028532","Hachi: A Dog's Tale","2009",8.1],["tt0381681","Before Sunset","2004",8.1],["tt0089881","Ran","1985",8.2],["tt0059742","The Sound of Music","1965",8.1],["tt33014583","Dhurandhar","2025",8.2],["tt0044741","Ikiru","1952",8.3],["tt5323662","A Silent Voice: The Movie","2016",8.2],["tt0042192","All About Eve","1950",8.2],["tt0353969","Memories of Murder","2003",8.1],["tt0052618","Ben-Hur","1959",8.1],["tt0012349","The Kid","1921",8.2],["tt0848228","The Avengers","2012",8.0],["tt0129167","The Iron Giant","1999",8.1],["tt0120338","Titanic","1997",8.0],["tt0055630","Yojimbo","1961",8.2],["tt2015381","Guardians of the Galaxy","2014",8.0],["tt1431045","Deadpool","2016",8.0],["tt0040897","The Treasure of the Sierra Madre","1948",8.2],["tt0055031","Judgment at Nuremberg","1961",8.3],["tt0050212","The Bridge on the River Kwai","1957",8.1],["tt1160419","Dune","2021",8.0],["tt3659388","The Martian","2015",8.0],["tt0057565","High and Low","1963",8.4],["tt29623480","The Wild Robot","2024",8.1],["tt3011894","Wild Tales","2014",8.1],["tt4849438","Baahubali 2: The Conclusion","2017",8.2],["tt1663202","The Revenant","2015",8.0],["tt10295212","Shershaah","2021",8.2],["tt0246578","Donnie Darko","2001",8.0],["tt0317705","The Incredibles","2004",8.0],["tt1010048","Slumdog Millionaire","2008",8.0],["tt0947798","Black Swan","2010",8.0],["tt2084970","The Imitation Game","2014",8.0],["tt0378194","Kill Bill: Vol. 2","2004",8.0],["tt0113247","La haine","1995",8.1],["tt0401792","Sin City","2005",8.0],["tt2338151","PK","2014",8.1],["tt0304141","Harry Potter and the Prisoner of Azkaban","2004",8.0],["tt3783958","La La Land","2016",8.0],["tt1856101","Blade Runner 2049","2017",8.0]];
var IMDB_TOP_TV = [["tt0903747","Breaking Bad","2008",9.5],["tt0417299","Avatar: The Last Airbender","2005",9.3],["tt0306414","The Wire","2002",9.3],["tt0944947","Game of Thrones","2011",9.2],["tt0141842","The Sopranos","1999",9.2],["tt2560140","Attack on Titan","2013",9.1],["tt14392248","Aspirants","2021",9.1],["tt1355642","Fullmetal Alchemist: Brotherhood","2009",9.1],["tt1475582","Sherlock","2010",9.0],["tt3032476","Better Call Saul","2015",9.0],["tt0386676","The Office","2005",9.0],["tt2861424","Rick and Morty","2013",9.0],["tt11126994","Arcane","2021",9.0],["tt0388629","One Piece","1999",9.0],["tt30263074","Sapne Vs Everyone","2023",9.2],["tt2098220","Hunter X Hunter","2011",9.0],["tt0877057","Death Note","2006",8.9],["tt33043892","Dexter: Resurrection","2025",9.0],["tt0103359","Batman: The Animated Series","1992",9.0],["tt0303461","Firefly","2002",8.9],["tt12004706","Panchayat","2020",9.0],["tt14986406","Bleach: Thousand-Year Blood War","2022",9.0],["tt0108778","Friends","1994",8.8],["tt0052520","The Twilight Zone","1959",9.0],["tt1865718","Gravity Falls","2012",8.9],["tt2356777","True Detective","2014",8.8],["tt5622316","The Chosen","2017",9.1],["tt1831164","Leyla and Mecnun","2011",9.0],["tt31938062","The Pitt","2025",8.9],["tt0213338","Cowboy Bebop","1998",8.9],["tt2802850","Fargo","2014",8.8],["tt10233448","Vinland Saga","2019",8.9],["tt9432978","Kota Factory","2019",9.0],["tt0098904","Seinfeld","1989",8.8],["tt7660850","Succession","2018",8.8],["tt7678620","Bluey","2018",9.2],["tt0472954","It's Always Sunny in Philadelphia","2005",8.8],["tt4742876","TVF Pitchers","2015",9.0],["tt3398228","BoJack Horseman","2014",8.8],["tt28227737","Sandeep Bhaiya","2023",9.0],["tt0200276","The West Wing","1999",8.9],["tt0214341","Dragon Ball Z","1996",8.8],["tt0081912","Only Fools and Horses","1981",9.0],["tt2442560","Peaky Blinders","2013",8.7],["tt2085059","Black Mirror","2011",8.7],["tt0264235","Curb Your Enthusiasm","2000",8.8],["tt0412142","House","2004",8.7],["tt5753856","Dark","2017",8.7],["tt2707408","Narcos","2015",8.7],["tt10986410","Ted Lasso","2020",8.7],["tt22248376","Frieren: Beyond Journey's End","2023",8.9],["tt38268282","Steel Ball Run: JoJo's Bizarre Adventure","2026",9.3],["tt0121955","South Park","1997",8.7],["tt6741278","Invincible","2021",8.7],["tt0804503","Mad Men","2007",8.7],["tt5687612","Fleabag","2016",8.7],["tt0098936","Twin Peaks","1990",8.7],["tt1606375","Downton Abbey","2010",8.7],["tt0072500","Fawlty Towers","1975",8.8],["tt0988824","Naruto: Shippuden","2007",8.7],["tt0121220","Dragon Ball Z","1989",8.8],["tt3530232","Last Week Tonight with John Oliver","2014",8.8],["tt0384766","Rome","2005",8.7],["tt1910272","Steins; Gate","2011",8.8],["tt0407362","Battlestar Galactica","2004",8.7],["tt4574334","Stranger Things","2016",8.6],["tt5555260","This Is Us","2016",8.7],["tt0248654","Six Feet Under","2001",8.7],["tt0193676","Freaks and Geeks","1999",8.7],["tt0773262","Dexter","2006",8.6],["tt0063929","Monty Python's Flying Circus","1969",8.8],["tt0092455","Star Trek: The Next Generation","1987",8.7],["tt0318871","Berserk","1997",8.8],["tt8111088","The Mandalorian","2019",8.6],["tt7920978","Persona","2018",8.9],["tt1856010","House of Cards","2013",8.6],["tt3322312","Daredevil","2015",8.6],["tt1628033","Top Gear","2002",8.7],["tt1305826","Adventure Time","2010",8.7],["tt0096697","The Simpsons","1989",8.6],["tt0353049","Chappelle's Show","2003",8.8],["tt0434706","Monster","2004",8.8],["tt11280740","Severance","2022",8.6],["tt5290382","Mindhunter","2017",8.6],["tt14650074","Dhindora","2021",8.7],["tt0367279","Arrested Development","2003",8.6],["tt4236770","Yellowstone","2018",8.6],["tt1266020","Parks and Recreation","2009",8.6],["tt0118421","Oz","1997",8.7],["tt35495073","Heated Rivalry","2025",8.7],["tt27497448","A Knight of the Seven Kingdoms","2026",8.6],["tt9253284","Andor","2022",8.6],["tt4786824","The Crown","2016",8.6],["tt0994314","Code Geass: Lelouch of the Rebellion","2006",8.7],["tt0106179","The X-Files","1993",8.6],["tt13309742","Blue Eye Samurai","2023",8.7],["tt2788316","Shōgun","2024",8.6],["tt13675832","As If","2021",9.0],["tt0096548","Blackadder Goes Forth","1989",8.8],["tt4508902","One Punch Man","2015",8.6],["tt0286486","The Shield","2002",8.7],["tt5712554","The Grand Tour","2016",8.7],["tt1486217","Archer","2009",8.6],["tt5788792","The Marvelous Mrs. Maisel","2017",8.6],["tt2303687","Line of Duty","2012",8.7],["tt0096657","Mr. Bean","1990",8.6],["tt0758745","Friday Night Lights","2006",8.7],["tt1190634","The Boys","2019",8.5],["tt4934214","Taskmaster","2015",9.0],["tt1870479","The Newsroom","2012",8.6],["tt2306299","Vikings","2013",8.5],["tt0387764","Peep Show","2003",8.7],["tt1489428","Justified","2010",8.6],["tt10530900","Gullak","2019",9.0],["tt0348914","Deadwood","2004",8.6],["tt1442437","Modern Family","2009",8.5],["tt4158110","Mr. Robot","2015",8.5],["tt9544034","The Family Man","2019",8.6],["tt1124373","Sons of Anarchy","2008",8.5],["tt1586680","Shameless","2011",8.5],["tt14452776","The Bear","2022",8.5],["tt2243973","Hannibal","2013",8.5],["tt1439629","Community","2009",8.5],["tt21279678","NCR Days","2022",8.8],["tt0149460","Futurama","1999",8.5],["tt4288182","Atlanta","2016",8.6],["tt0436992","Doctor Who","2005",8.5],["tt16026746","X-Men '97","2024",8.7],["tt0268093","Ramayan","1987",9.0],["tt9335498","Demon Slayer: Kimetsu no Yaiba","2019",8.5],["tt12343534","Jujutsu Kaisen","2020",8.5],["tt0979432","Boardwalk Empire","2010",8.5],["tt3398540","Haikyuu!!","2014",8.7],["tt7472896","Mr Inbetween","2018",8.7],["tt3230854","The Expanse","2015",8.5],["tt4179452","The Last Kingdom","2015",8.5],["tt1733785","The Bridge","2011",8.6],["tt2575988","Silicon Valley","2014",8.5],["tt5421602","Anne with an E","2017",8.6],["tt3526078","Schitt's Creek","2015",8.5],["tt0487831","The IT Crowd","2006",8.5],["tt1710308","Regular Show","2010",8.6],["tt0458290","Star Wars: The Clone Wars","2008",8.5],["tt1795096","Behzat Ç: An Ankara Detective Story","2010",8.8],["tt0290978","The Office","2001",8.5],["tt7908628","What We Do in the Shadows","2019",8.5],["tt21209876","Solo Leveling","2024",8.5],["tt1909015","Undercover","2011",8.9],["tt3581920","The Last of Us","2023",8.4],["tt0158417","Mahabharat","1988",8.9],["tt8595766","Yeh Meri Family","2018",8.9],["tt0112159","Neon Genesis Evangelion","1995",8.5],["tt7927936","Flames","2018",8.8],["tt0475784","Westworld","2016",8.4],["tt0460681","Supernatural","2005",8.4],["tt1632701","Suits","2011",8.4],["tt2359704","JoJo's Bizarre Adventure","2012",8.6],["tt2467372","Brooklyn Nine-Nine","2013",8.4],["tt5071412","Ozark","2017",8.4],["tt0094525","Poirot","1989",8.6],["tt3502248","Bosch","2014",8.5],["tt6077448","Sacred Games","2018",8.5],["tt5675620","The Punisher","2017",8.4],["tt10638036","Heartstopper","2022",8.5],["tt1442449","Spartacus","2010",8.4],["tt0285403","Scrubs","2001",8.4],["tt4093826","Twin Peaks","2017",8.5],["tt1119644","Fringe","2008",8.4],["tt3895150","Your Lie in April","2014",8.6],["tt0088484","Blackadder II","1986",8.6],["tt3920596","Big Little Lies","2017",8.4],["tt7221388","Cobra Kai","2018",8.4],["tt0421357","Fullmetal Alchemist","2003",8.5],["tt9561862","Love, Death & Robots","2019",8.4],["tt1492966","Louie","2010",8.5],["tt1641384","Young Justice","2010",8.6],["tt1839578","Person of Interest","2011",8.4],["tt0285331","24","2001",8.4],["tt0092324","Blackadder the Third","1987",8.6],["tt2049116","Gomorrah","2014",8.6],["tt7120662","Derry Girls","2018",8.5],["tt0280249","Dragon Ball","1995",8.5],["tt0088509","Dragon Ball","1986",8.5],["tt0387199","Entourage","2004",8.4],["tt0111958","Father Ted","1995",8.6],["tt0409591","Naruto","2002",8.4],["tt3428912","Happy Valley","2014",8.5],["tt5875444","Slow Horses","2022",8.4],["tt8398600","After Life","2019",8.4],["tt7657124","The Heroes","2008",8.4],["tt5897304","Mob Psycho 100","2016",8.5],["tt1474684","Luther","2010",8.4],["tt2017109","Banshee","2013",8.4],["tt31510819","MobLand","2025",8.4],["tt0863046","Flight of the Conchords","2007",8.5],["tt0068098","M*A*S*H","1972",8.5],["tt1534360","Ezel","2009",8.6],["tt0278238","Samurai Jack","2001",8.5],["tt0423731","Samurai Champloo","2004",8.5],["tt2149175","The Americans","2013",8.4],["tt20859920","Alchemy of Souls","2022",8.7],["tt0491738","Psych","2006",8.4],["tt0187664","Spaced","1999",8.5],["tt0290988","Trailer Park Boys","2001",8.5],["tt0118480","Stargate SG-1","1997",8.4],["tt0275137","Justice League","2001",8.5],["tt0459159","The Thick of It","2005",8.7],["tt0460649","How I Met Your Mother","2005",8.3],["tt2701582","Endeavour","2012",8.6],["tt0411008","Lost","2004",8.3],["tt0455275","Prison Break","2005",8.3],["tt2788432","American Crime Story","2016",8.4],["tt0060028","Star Trek","1966",8.4],["tt1220617","The Inbetweeners","2008",8.4],["tt0402711","Boston Legal","2004",8.5],["tt7562112","Pose","2018",8.6],["tt6473300","Mirzapur","2018",8.4],["tt6439752","Snowfall","2017",8.5],["tt2100976","Impractical Jokers","2011",8.5],["tt12637874","Fallout","2024",8.3],["tt1983079","Call the Midwife","2012",8.6],["tt0086661","The Adventures of Sherlock Holmes","1984",8.7],["tt9471962","Halka","2019",8.7],["tt1796960","Homeland","2011",8.3],["tt0380136","QI","2003",8.6],["tt0237123","Coupling","2000",8.5],["tt4189022","Ash vs Evil Dead","2015",8.4],["tt6025022","Justice League Unlimited","2004",8.7],["tt0163507","Whose Line Is It Anyway?","1998",8.5],["tt5834204","The Handmaid's Tale","2017",8.3],["tt11737520","One Piece","2023",8.3],["tt11854694","Special OPS","2020",8.5],["tt1759761","Veep","2012",8.4],["tt3006802","Outlander","2014",8.3],["tt11912196","Asur: Welcome to Your Dark Side","2020",8.4],["tt0904208","Californication","2007",8.3],["tt10332508","Primal","2019",8.6],["tt0373732","The Boondocks","2005",8.5],["tt5288312","Skam","2015",8.5],["tt0118276","Buffy the Vampire Slayer","1997",8.3],["tt0417373","The Venture Bros.","2003",8.6],["tt26743760","The Apothecary Diaries","2023",8.6],["tt3647998","Taboo","2017",8.3],["tt0262150","Black Books","2000",8.4],["tt1695360","The Legend of Korra","2012",8.3],["tt5348176","Barry","2018",8.3],["tt0925266","Pushing Daisies","2007",8.4],["tt2249364","Broadchurch","2013",8.3],["tt12590266","Cyberpunk: Edgerunners","2022",8.3],["tt0496424","30 Rock","2006",8.3]];

async function loadImdbCardItems(params) {
params = params || {};
var imdbUrl = String(params.url || "").toLowerCase();
if (imdbUrl && imdbUrl.indexOf("chart/top") < 0) throw new Error("IMDb 榜单链接不对，请选 Top250 电影或剧集");
var isTv = /toptv/.test(imdbUrl);
var mediaType = isTv ? "tv" : "movie";
var limit = limitOf(params, 20);
var rows = (isTv ? IMDB_TOP_TV : IMDB_TOP_MOVIE).slice(0, limit);
var items = await mapLimit(rows, 5, async function (r, i) {
var extra = {
genreTitle: "IMDb #" + (i + 1),
rating: r[3],
subtitle: subtitleOf(r[2], "", r[3]),
};
var found = await tmdbGet("find/" + r[0], { external_source: "imdb_id", language: "zh-CN" }).catch(function () { return null; });
var hit = found && ((found.movie_results && found.movie_results[0]) || (found.tv_results && found.tv_results[0]));
if (hit) {
var mt = found.movie_results && found.movie_results[0] ? "movie" : "tv";
var item = tmdbItem(hit, mt, extra);
item.subtitle = subtitleOf(r[2], genreOf(hit), r[3]);
delete item.tmdbId;
item.imdbId = r[0];
if (mt === "tv") await addEpisodeInfo(item, hit.id);
return item;
}
return {
id: r[0],
imdbId: r[0],
type: "imdb",
mediaType: mediaType,
title: r[1],
rating: r[3],
releaseDate: r[2] ? r[2] + "-01-01" : "",
genreTitle: extra.genreTitle,
subtitle: extra.subtitle,
};
});
return items.filter(Boolean);
}

// ---------- Bangumi ----------
// 列表走 bangumi.tv 榜单页解析

function parseBangumiPage(html) {
var rows = [];
var blocks = String(html || "").split('<li id="item_').slice(1);
for (var i = 0; i < blocks.length; i++) {
var b = blocks[i];
var idM = b.match(/^(\d+)"/);
var titleM = b.match(/<a href="\/subject\/\d+" class="l">([^<]+)<\/a>/);
if (!idM || !titleM) continue;
var coverM = b.match(/<img src="([^"]+)"/);
var rankM = b.match(/<span class="rank"><small>Rank <\/small>(\d+)<\/span>/);
var rateM = b.match(/<small class="fade">([\d.]+)<\/small>/);
var yearM = b.match(/(19|20)\d{2}年/);
var epM = b.match(/(\d+)话/);
rows.push({
id: parseInt(idM[1], 10),
name: titleM[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim(),
cover: coverM ? (coverM[1].indexOf("//") === 0 ? "https:" + coverM[1] : coverM[1]) : "",
score: rateM ? parseFloat(rateM[1]) : 0,
rank: rankM ? parseInt(rankM[1], 10) : 0,
date: yearM ? yearM[0].slice(0, 4) + "-01-01" : "",
episodes: epM ? parseInt(epM[1], 10) : 0,
});
}
return rows;
}

async function fetchBangumiRows(path, sort, limit) {
var rows = [];
var page = 1;
while (rows.length < limit) {
var html = await httpGet("https://bangumi.tv" + path + "?sort=" + sort + "&page=" + page, {
headers: { "User-Agent": UA },
});
if (typeof html !== "string") break;
var batch = parseBangumiPage(html);
if (!batch.length) break;
rows = rows.concat(batch);
if (batch.length < 24) break;
page++;
}
return rows.slice(0, limit);
}

async function bangumiRowsToItems(rows, mediaType) {
return mapLimit(rows, 5, async function (s) {
var extra = {
title: s.name,
rating: s.score || 0,
coverUrl: s.cover,
genreTitle: "Bangumi" + (s.rank ? " #" + s.rank : "") + (s.episodes ? " 总" + s.episodes + "集" : ""),
subtitle: subtitleOf(yearOf(s.date), "动画", s.score || 0),
};
var mediaTypes = mediaType === "movie" ? ["movie", "tv"] : ["tv", "movie"];
var matched = await matchTmdbByTitle([s.name], mediaTypes, yearOf(s.date));
if (matched) {
var item = tmdbItem(matched.item, matched.mediaType, extra);
delete item.tmdbId;
item.bangumiId = s.id;
if (matched.mediaType === "tv") await addEpisodeInfo(item, matched.item.id);
else {
// 剧场版匹配到电影：清掉 Bangumi 预置的「总X集」，电影不显示集数角标
item.genreTitle = String(item.genreTitle || "").replace(/总\d+集|共\d+集/g, "").replace(/\s+/g, " ").trim();
delete item.episodeCount; delete item.totalEpisodes; delete item.numberOfEpisodes; delete item.durationText; delete item.episodeText;
}
return item;
}
var unmatched = {
id: "bangumi:" + s.id,
bangumiId: s.id,
type: "url",
mediaType: mediaType,
title: s.name,
posterPath: s.cover,
coverUrl: s.cover,
rating: s.score || 0,
releaseDate: s.date || "",
genreTitle: extra.genreTitle,
subtitle: extra.subtitle,
description: "",
link: "bangumi:" + s.id,
};
unmatched.rating = s.score || 0;
subtitleWithEpisode(unmatched, s.episodes ? "共" + s.episodes + "集" : "");
return unmatched;
});
}

var BANGUMI_REGION_TAGS = {
cn: ["中国大陆", "中国", "国产", "华语"], hk: ["中国香港", "香港", "港产"],
tw: ["中国台湾", "台湾", "台产"], jp: ["日本", "日本动画"], us: ["美国", "欧美"],
kr: ["韩国"], gb: ["英国", "欧美"],
};

function bangumiBasePath(type) {
return type === "real" ? "/real/browser" :
type === "movie" ? "/anime/browser/movie" :
type === "tv" ? "/anime/browser/tv" : "/anime/browser";
}
function bangumiAirtimePath(base, params) {
var year = String(params.year || "").trim();
if (!/^\d{4}$/.test(year) && String(params.month || "all") !== "all") year = String(new Date().getFullYear());
var month = String(params.month || "all");
if (/^\d{4}$/.test(year)) {
base += "/airtime/" + year + (month !== "all" ? "-" + (month.length === 1 ? "0" + month : month) : "");
}
return base;
}
// 选了地区走 Bangumi API 标签搜索：类型/年份/月份/排序都进筛选
async function fetchBangumiByRegion(params, defaultSort) {
var region = String(params.region || "all").toLowerCase();
var type = params.type || "all";
var tags = region === "hktw" ? ["台湾", "香港"] :
[{ cn: "中国", jp: "日本", kr: "韩国", us: "美国", usgb: "欧美", gb: "英国" }[region] || "日本"];
var sortParam = params.sort || defaultSort;
var apiSort = sortParam === "trends" ? "heat" : "rank";
var year = String(params.year || "").trim();
var month = String(params.month || "all");
if (!/^\d{4}$/.test(year) && month !== "all") year = String(new Date().getFullYear());
var airDate = null;
if (/^\d{4}$/.test(year) && month !== "all") {
var m = parseInt(month, 10);
airDate = [">=" + year + "-" + (m < 10 ? "0" + m : m) + "-01",
"<" + (m === 12 ? (+year + 1) + "-01-01" : year + "-" + (m + 1 < 10 ? "0" + (m + 1) : m + 1) + "-01")];
} else if (/^\d{4}$/.test(year)) {
airDate = [">=" + year + "-01-01", "<" + (+year + 1) + "-01-01"];
} else if (defaultSort === "trends") {
// 近期热门无年份时看近半年，太少放宽到一年
airDate = "recent";
}
async function searchOnce(tag, since) {
var filter = { type: [type === "real" ? 6 : 2], tag: [tag] };
if (type === "movie") filter.tag.push("剧场版");
if (type === "tv") filter.tag.push("TV");
if (since) filter.air_date = [">=" + since];
else if (airDate && airDate !== "recent") filter.air_date = airDate;
var allSub = [];
for (var off = 0; off < 100 && allSub.length < 60; off += 50) {
var res = await Widget.http.post("https://api.bgm.tv/v0/search/subjects?limit=50&offset=" + off, {
keyword: "", filter: filter, sort: apiSort,
}, { headers: { "User-Agent": "cccccc/rex-charts (Rex widget)", "Content-Type": "application/json" } });
var data = res && res.data !== undefined ? res.data : res;
var batchS = (data && data.data) || [];
allSub = allSub.concat(batchS);
if (batchS.length < 50) break;
}
return allSub;
}
var subjects = [];
var windows = airDate === "recent" ? [180, 365] : [0];
for (var wi = 0; wi < windows.length && subjects.length < 20; wi++) {
subjects = [];
var since = windows[wi] ? new Date(Date.now() - windows[wi] * 86400000).toISOString().slice(0, 10) : "";
for (var ti = 0; ti < tags.length; ti++) {
try { subjects = subjects.concat(await searchOnce(tags[ti], since)); } catch (e) {}
}
var seenB = {};
subjects = subjects.filter(function (x) {
if (seenB[x.id]) return false; seenB[x.id] = true;
var names = (x.meta_tags || []).concat((x.tags || []).map(function (t) { return typeof t === "string" ? t : t.name || ""; }));
if (names.indexOf("儿童") >= 0 || names.indexOf("少儿") >= 0 || names.indexOf("子供向") >= 0) return false;
if (apiSort === "rank" && !(x.rating && x.rating.rank > 0)) return false;
var todayB = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
if (x.date && x.date > todayB) return false;
return true;
});
}
if (!subjects.length) throw new Error("Bangumi 该地区榜单为空，筛选条件可能过窄");
if (sortParam === "title") {
subjects.sort(function (a, b) { return String(a.name_cn || a.name).localeCompare(String(b.name_cn || b.name), "zh"); });
} else if (apiSort === "rank") {
subjects.sort(function (a, b) { return ((a.rating && a.rating.rank) || 999999) - ((b.rating && b.rating.rank) || 999999); });
}
var apiRows = subjects.slice(0, 50).map(function (x) {
return { id: x.id, name: x.name_cn || x.name, cover: (x.images && x.images.large) || "", score: (x.rating && x.rating.score) || 0, rank: (x.rating && x.rating.rank) || 0, date: x.date || "", episodes: x.eps || 0 };
});
var apiItems = await bangumiRowsToItems(apiRows, type === "movie" ? "movie" : "tv");
return apiItems.filter(Boolean);
}

async function fetchRecentHot_bg(params) {
params = params || {};
var region = String(params.region || "all").toLowerCase();
if (region !== "all") return fetchBangumiByRegion(params, "trends");
// 近期热门默认趋势序；选标题按标题排，选排名仍是趋势（近期热门的定义）
var sort = params.sort === "title" ? "title" : "trends";
var base = bangumiAirtimePath(bangumiBasePath(params.type || "tv"), params);
var explicitYear = /^\d{4}$/.test(String(params.year || "").trim());
// 全球近期热门默认榜（用户 2026-12-23 定）：trends 是讨论热度，经典老番/未播 announced
// 也会上榜。多抓候选后过滤：未来年份出局；首播超过约180天且无新季标识出局
// （页面只解析到年份、日期是当年01-01占位，故当年条目全留防误杀当年新季，
// 上一年只留带新季标识的，更早全出局）；同 franchise 双份只留年份最新的一份。
// 用户显式选了年份浏览时不滤。按 trends 序取50，不够如实少给。
var rows = await fetchBangumiRows(base, sort, explicitYear ? 50 : 72);
if (!explicitYear) {
var curYear = new Date(Date.now() + 8 * 3600000).getFullYear();
var seasonMark = /第[一二三四五六七八九十\d]+[季期]|Season\s*\d|Part\s*\d|续篇|最终季|完结篇/i;
rows = rows.filter(function (r) {
var y = parseInt(String(r.date || "").slice(0, 4), 10);
if (!y || y > curYear) return false;
if (y >= curYear) return true;
if (y === curYear - 1) return seasonMark.test(r.name || "");
return false;
});
var franchiseBest = {};
rows.forEach(function (r, idx) {
var k = String(r.name || "").replace(/\s+/g, "").replace(/第[一二三四五六七八九十\d]+[季期]$/, "").replace(/Season\s*\d+$/i, "");
r._franchise = k; r._trendsIdx = idx;
var y = parseInt(String(r.date || "").slice(0, 4), 10) || 0;
if (!franchiseBest[k] || y > franchiseBest[k].y) franchiseBest[k] = { y: y, idx: idx };
});
rows = rows.filter(function (r) { return franchiseBest[r._franchise].idx === r._trendsIdx; });
rows = rows.slice(0, 50);
}
if (params.sort === "rank") rows = rows.filter(function (r) { return r.rank > 0; }).sort(function (a, b) { return a.rank - b.rank; });
if (!rows.length) throw new Error("Bangumi 近期热门为空，筛选条件可能过窄");
var items = await bangumiRowsToItems(rows, params.type === "movie" ? "movie" : "tv");
return items.filter(Boolean);
}

async function fetchAirtimeRanking_bg(params) {
params = params || {};
var region = String(params.region || "all").toLowerCase();
if (region !== "all") return fetchBangumiByRegion(params, "rank");
var type = params.type || "all";
var sort = params.sort || "rank";
var base = bangumiAirtimePath(bangumiBasePath(type), params);
var year = String(params.year || "").trim();
var month = String(params.month || "all");
var rows = await fetchBangumiRows(base, sort, 50);
if (!rows.length) throw new Error("Bangumi 排行为空，筛选条件可能过窄");
var items = await bangumiRowsToItems(rows, type === "movie" ? "movie" : "tv");
return items.filter(Boolean);
}

// Bangumi 未匹配到 TMDB 时的详情页

async function doubanChart(params) {
params = params || {};
if (params.listType === "top250") {
return loadDoubanItemsFromApi({ type: params.type || "movie", region: params.region || "all", limit: params.limit || "20" });
}
return loadDoubanHotListWithTmdb({ type: params.type || "movie", region: params.region || "all", limit: params.limit || "20" });
}
async function bangumiChart(params) {
params = params || {};
if (params.listType === "merged") {
var mtype = params.type || "tv";
var both = await Promise.all([
mtype === "movie" || mtype === "real" ? Promise.resolve([]) :
loadTodayHot({ mediaType: "anime", region: params.region || "cn", sort_by: "" }, "tv").catch(function () { return []; }),
fetchRecentHot_bg(Object.assign({}, params, { region: params.region || "cn" })).catch(function () { return []; }),
]);
var seenT = {};
var merged = [];
both[1].slice(0, 20).concat(both[0]).concat(both[1].slice(20)).forEach(function (it) {
var k = String(it.title || "").replace(/\s+/g, "").replace(/第[一二三四五六七八九十\d]+季$/, "");
var kid = it.id ? "id:" + it.id : "";
if (k && !seenT[k] && !(kid && seenT[kid])) { seenT[k] = true; if (kid) seenT[kid] = true; merged.push(it); }
});
var myear = String(params.year || "").trim();
var mmonth = String(params.month || "all");
if (/^\d{4}$/.test(myear)) {
merged = merged.filter(function (it) {
var d = it.releaseDate || "";
if (d.slice(0, 4) !== myear) return false;
return mmonth === "all" || parseInt(d.slice(5, 7), 10) === parseInt(mmonth, 10);
});
}
if (params.sort === "title") {
merged.sort(function (a, b) { return String(a.title || "").localeCompare(String(b.title || ""), "zh"); });
} else if (params.sort === "rank") {
merged.sort(function (a, b) { return (b.rating || 0) - (a.rating || 0); });
} else {
// 趋势/默认：保留合并热度序（Bangumi trends 前20 + TMDB 热度序 + Bangumi 其余），不再按日期重排
}
return merged.slice(0, 50);
}
if (params.listType === "ranking") return fetchAirtimeRanking_bg(params);
return fetchRecentHot_bg(params);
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
