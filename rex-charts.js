// 我的榜单（Rex 模块）
// 按「影视榜单」模块的结构复刻：TMDB 热门/高分、豆瓣热榜/榜单 API、IMDb Top250、Bangumi 近期热门/总排行
// 子模块函数名与参数与原模块一致，方便套用同样的首页包编排

var WidgetMetadata = {
id: "cccccc.rex.yingshi",
title: "我的榜单",
description: "聚合豆瓣、TMDB、IMDb、Bangumi 的影视动画榜单：TMDB 热门剧集/电影、TMDB 高分、豆瓣电影/剧集热榜、豆瓣 Top250、IMDb Top250 电影/剧集、Bangumi 近期热门/总排行。副标题为年份·类型·评分，剧集带集数角标。",
author: "cccccc",
site: "https://rexnow.tv",
version: "2026.12.11.2",
requiredVersion: "0.0.1",
detailCacheDuration: 3600,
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
description: "豆瓣实时热榜/Top250，按榜单和影视类型筛选，自动匹配 TMDB",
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
{ name: "limit", title: "数量", type: "enumeration", value: "20", enumOptions: [
{ title: "10", value: "10"}, { title: "20", value: "20"}, { title: "30", value: "30"}, { title: "50", value: "50"},
]},
],
},
{
title: "IMDb 榜单",
description: "IMDb Top250 电影/剧集（官方数据集），自动匹配 TMDB",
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
{ title: "近期热门", value: "recent"}, { title: "排行榜", value: "ranking"},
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

function subtitleOf(year, genre, rating) {
var parts = [];
if (year) parts.push(String(year));
if (genre) parts.push(genre);
if (rating) parts.push((Math.round(rating * 10) / 10).toFixed(1));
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

// 剧集集数角标：genreTitle 里带「更新至X集 总Y集」，首页模板据此显示角标
async function addEpisodeInfo(item, tmdbId) {
try {
var d = await tmdbGet("tv/" + tmdbId, { language: "zh-CN" });
if (!d) return item;
var total = d.number_of_episodes || 0;
var last = d.last_episode_to_air && d.last_episode_to_air.episode_number;
var tags = [];
if (d.status === "Ended" && total) tags.push("全" + total + "集");
else if (last) tags.push("更新至" + last + "集");
if (total) tags.push("总" + total + "集");
if (tags.length) {
// 去掉已有的集数标签，避免重复角标
var base = String(item.genreTitle || "").replace(/更新至\d+集|全\d+集|总\d+集/g, "").replace(/\s+/g, " ").trim();
item.genreTitle = (base ? base + " " : "") + tags.join(" ");
item.durationText = tags.join(" ");
item.episodeCount = last || total;
item.totalEpisodes = total;
item.numberOfEpisodes = total;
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
var cacheKey = "match:" + normTitle(titles[0]) + ":" + (year || "") + ":" + mediaTypes.join(",");
var cached = storageGet(cacheKey);
if (cached) {
try {
var c = JSON.parse(cached);
if (c && c.item) return c;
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
if (names.indexOf(normTitle(titles[n])) >= 0) score = Math.max(score, 100);
}
if (!score && i === 0) score = 40;
var ry = yearOf(r.release_date || r.first_air_date || "");
if (year && ry) score += ry === String(year) ? 30 : Math.abs(+ry - +year) <= 1 ? 10 : -20;
score += Math.min(10, (r.popularity || 0) / 20);
if (score > bestScore) { bestScore = score; best = r; }
}
if (best && bestScore >= 70) {
var out = { item: best, mediaType: mediaType };
storageSet(cacheKey, JSON.stringify(out));
return out;
}
}
}
return null;
}

// ---------- TMDB ----------

async function loadTmdbList(params, mediaType, api, extraQuery) {
var results = [];
for (var pg = 1; pg <= 2 && results.length < 40; pg++) {
var query = Object.assign({ language: "zh-CN", page: pg }, extraQuery || {});
var data = await tmdbGet(api, query);
var batch = (data && data.results) || [];
if (!batch.length) break;
results = results.concat(batch);
}
var seenIds = {};
results = results.filter(function (m) { if (seenIds[m.id]) return false; seenIds[m.id] = true; return true; }).slice(0, 40);
if (!results.length) throw new Error("TMDB 榜单为空");
var items = results.map(function (m) { return tmdbItem(m, mediaType); });
if (mediaType === "tv") {
items = await mapLimit(items, 5, function (item) { return addEpisodeInfo(item, item.tmdbId); });
}
return fixChineseTitles(items);
}

// 影视类型区分：剧集排除动漫/综艺，电影排除动漫，动漫=动画题材，综艺=真人秀/脱口秀
function typeGenreQuery(kind, mediaType) {
if (kind === "anime") return { with_genres: "16" };
if (kind === "variety") return { with_genres: "10764|10767" };
if (mediaType === "tv") return { without_genres: "16,10764,10767,10763" };
return { without_genres: "16" };
}
function typeGenreFilter(kind, mediaType) {
return function (m) {
var g = m.genre_ids || [];
if (kind === "anime") return g.indexOf(16) >= 0;
if (kind === "variety") return g.indexOf(10764) >= 0 || g.indexOf(10767) >= 0;
if (g.indexOf(16) >= 0) return false;
if (mediaType === "tv" && (g.indexOf(10764) >= 0 || g.indexOf(10767) >= 0 || g.indexOf(10763) >= 0)) return false;
return true;
};
}
function kindToMediaType(kind, fallback) {
if (kind === "movie") return "movie";
if (kind === "tv" || kind === "anime" || kind === "variety") return "tv";
return fallback;
}

async function loadTodayHot(params, mediaType) {
var kind = params.mediaType || mediaType;
if (kind === "all") return loadTodayHotAll(params);
mediaType = kindToMediaType(kind, mediaType);
var region = String(params.region || "all").toLowerCase();
var results = [];
if (region !== "all" || kind === "anime" || kind === "variety") {
// 选了国家/地区：今日趋势里该国条目太少，改走 discover。
// 目标是「近期最热门」：先看近半年（电影近一年）按热度排，票数门槛滤掉冷门噪音；
// 结果太少（港台/日剧等）再逐步放宽到一年、两年，避免空榜。
var windows = (kind === "anime" || kind === "variety") ? [730] : region === "cn" ? (mediaType === "tv" ? [120, 180, 365] : [180, 365]) : mediaType === "tv" ? [180, 365, 730] : [365, 730];
for (var wi = 0; wi < windows.length && results.length < 12; wi++) {
results = [];
for (var dp = 1; dp <= 2 && results.length < 40; dp++) {
var dq = Object.assign({ language: "zh-CN", page: dp, sort_by: params.sort_by || "popularity.desc", include_adult: false }, typeGenreQuery(kind, mediaType));
if (region !== "all") {
var wanted = BANGUMI_REGION_TAGS[region] || [];
var res = await Widget.http.post("https://api.bgm.tv/v0/search/subjects?limit=50", {
keyword: "", filter: { type: [2], tag: [wanted[0] || "日本"] }, sort: "rank",
}, { headers: { "User-Agent": "cccccc/rex-charts (Rex widget)", "Content-Type": "application/json" } });
var data = res && res.data !== undefined ? res.data : res;
var subjects = ((data && data.data) || []).slice(0, 40);
if (!subjects.length) throw new Error("Bangumi 该地区榜单为空");
var apiRows = subjects.map(function (x) {
return { id: x.id, name: x.name_cn || x.name, cover: (x.images && x.images.large) || "", score: x.score || 0, rank: x.rank || 0, date: x.date || "", episodes: 0 };
});
var apiItems = await bangumiRowsToItems(apiRows, "tv");
return apiItems.filter(Boolean);
}
var rows = await fetchBangumiRows("/anime/browser/tv", "trends", 48);
if (!rows.length) throw new Error("Bangumi 近期热门为空");
var items = await bangumiRowsToItems(rows, "tv");
return items.filter(Boolean);
}

async function fetchAirtimeRanking_bg(params) {
params = params || {};
var type = params.type || "all";
var sort = params.sort || "rank";
var base = type === "real" ? "/real/browser" :
type === "movie" ? "/anime/browser/movie" :
type === "tv" ? "/anime/browser/tv" : "/anime/browser";
var year = String(params.year || "").trim();
var month = String(params.month || "all");
if (/^\d{4}$/.test(year)) {
base += "/airtime/" + year + (month !== "all" ? "-" + (month.length === 1 ? "0" + month : month) : "");
}
var rows = await fetchBangumiRows(base, sort, 48);
if (!rows.length && month !== "all" && /^\d{4}$/.test(year)) {
rows = await fetchBangumiRows(base.replace(/-\d{2}$/, ""), sort, 48);
}
if (!rows.length && sort !== "rank") rows = await fetchBangumiRows(base, "rank", 48);
if (!rows.length) throw new Error("Bangumi 排行为空，筛选条件可能过窄");
var items = await bangumiRowsToItems(rows, type === "movie" ? "movie" : "tv");
return items.filter(Boolean);
}

// Bangumi 未匹配到 TMDB 时的详情页

async function doubanChart(params) {
params = params || {};
if (params.listType === "top250") {
return loadDoubanItemsFromApi({ url: "https://m.douban.com/rexxar/api/v2/subject_collection/movie_top250/items", limit: params.limit || "20" });
}
return loadDoubanHotListWithTmdb({ type: params.type || "movie" });
}
async function bangumiChart(params) {
params = params || {};
if (params.listType === "ranking") return fetchAirtimeRanking_bg(params);
return fetchRecentHot_bg(params);
}
