var WidgetMetadata = {
id: "cccccc.rex.ltx", title: "LTX", version: "2026.12.21.40", requiredVersion: "0.1.0",
description: "Jasna-LTX 资源库，115 云下载与直链播放", author: "cccccc",
detailCacheDuration: 0,
globalActions: [{ id: "login115", title: "1. 115 扫码登录", functionName: "login115" }, { id: "login115Done", title: "2. 115 扫码完成", functionName: "login115Done" }, { id: "loginOpen", title: "3. 115 直链授权", functionName: "loginOpen" }, { id: "loginOpenDone", title: "4. 115 授权完成", functionName: "loginOpenDone" }, { id: "folder115", title: "5. 115 设置LTX文件夹", functionName: "folder115" }, { id: "test115", title: "6. 115 测试云下载", functionName: "test115" }, { id: "search115", title: "7. 115 搜索测试", functionName: "search115" }],
globalParams: [{ name: "cookie115", title: "115 Cookie", type: "input", value: "" }],
modules: [
{ id: "ltx", title: "LTX 榜单", functionName: "ltxChart", cacheDuration: 0, params: [
{ name: "sort", title: "排序", type: "enumeration", value: "added", enumOptions: [{ title: "最新入库", value: "added" }, { title: "评分最高", value: "score" }, { title: "票数最多", value: "votes" }, { title: "发行最新", value: "date" }, { title: "点赞最多", value: "likers" }, { title: "评论最多", value: "comments" }, { title: "收藏最多", value: "lists" }, { title: "今日热门", value: "buzz0" }, { title: "本周热门", value: "buzz1" }, { title: "本月热门", value: "buzz2" }] },
{ name: "keyword", title: "关键词/番号/演员", type: "input", value: "", placeholders: [{ title: "不限", value: "" }] },
{ name: "year", title: "年份", type: "input", value: "", placeholders: [{ title: "不限", value: "" }] },
{ name: "subtitle", title: "字幕", type: "enumeration", value: "all", enumOptions: [{ title: "不限", value: "all" }, { title: "有中字", value: "zh" }] },
{ name: "limit", title: "数量", type: "enumeration", value: "50", enumOptions: [{ title: "20", value: "20" }, { title: "50", value: "50" }, { title: "100", value: "100" }] },
] },
{ id: "ltxActors", title: "LTX 演员", type: "person", functionName: "loadActorFilms", cacheDuration: 0, params: [{ name: "peopleId", title: "演员", type: "input", value: "" }, { name: "section", title: "分区", type: "input", value: "" }] },
{ id: "loadResource", title: "LTX 资源", type: "stream", functionName: "loadResource", cacheDuration: 0, params: [] },
],
};
async function httpGet(url, options) { var res = await Widget.http.get(url, options || {}); return res && res.data !== undefined ? res.data : res; }
function yearOf(s) { var m = String(s || "").match(/(\d{4})/); return m ? m[1] : ""; }
function limitOf(params, def) { var n = parseInt(params && params.limit, 10); return n > 0 ? n : def; }
// ---------- LTX ----------
async function loadActorFilms(params) {
params = params || {};
var data = await httpGet("https://raw.githubusercontent.com/DowenAI/jasna-ltx-site/main/data/movies.json");
if (typeof data === "string") data = JSON.parse(data);
var name = String(params.peopleId || params.id || "").replace(/^actor:/, "");
if (!name) {
return Object.keys(data.avatars || {}).slice(0, 100).map(function (a) {
var u = (data.avatars || {})[a] || ""; var mm = u.match(/[?&]u=([^&]+)/); var av = "";
if (mm) { try { av = decodeURIComponent(mm[1]); } catch (e) {} }
return { id: a, type: "person", mediaType: "person", title: a, avatar: av };
});
}
return ((data && data.items) || []).filter(function (m) { return m.link && (m.actors || []).indexOf(name) >= 0; })
.sort(function (a, b) { return String(b.date || "").localeCompare(String(a.date || "")); }).slice(0, 100).map(function (m) {
var cover = ""; var cm = String(m.cover || "").match(/[?&]u=([^&]+)/);
if (cm) { try { cover = decodeURIComponent(cm[1]); } catch (e) {} }
return { id: m.code, type: "url", mediaType: "movie", title: m.code + " " + (m.title_zh || m.title || ""), posterPath: cover, coverUrl: cover, rating: m.score || 0, releaseDate: m.date || "", genreTitle: (m.actors || []).join(" "), link: "ltx:" + m.code };
});
}
async function ltxChart(params) {
params = params || {};
var data = await httpGet("https://raw.githubusercontent.com/DowenAI/jasna-ltx-site/main/data/movies.json");
if (typeof data === "string") data = JSON.parse(data);
var items = ((data && data.items) || []).filter(function (m) { return m.link; });
var kw = String(params.keyword || "").trim().toLowerCase();
if (kw) items = items.filter(function (m) {
return ((m.code || "") + " " + (m.title_zh || m.title || "") + " " + (m.actors || []).join(" ")).toLowerCase().indexOf(kw) >= 0;
});
if (params.year) items = items.filter(function (m) { return String(m.date || "").indexOf(params.year) === 0; });
if (params.subtitle === "zh") items = items.filter(function (m) { return m.subtitle; });
var sort = params.sort || "added";
items.sort(function (a, b) {
if (sort === "score") return (b.score || 0) - (a.score || 0) || (b.votes || 0) - (a.votes || 0);
if (sort === "votes") return (b.votes || 0) - (a.votes || 0);
if (sort === "likers") return (b.likers || 0) - (a.likers || 0);
if (sort === "comments") return (b.comments || 0) - (a.comments || 0);
if (sort === "lists") return (b.lists || 0) - (a.lists || 0);
if (sort.indexOf("buzz") === 0) { var bi = Number(sort.slice(4)); return (((data.buzz || {})[b.code] || [])[bi] || 0) - (((data.buzz || {})[a.code] || [])[bi] || 0); }
if (sort === "date") return String(b.date || "") < String(a.date || "") ? -1 : 1;
return (b.added_at || 0) - (a.added_at || 0);
});
var out = items.slice(0, limitOf(params, 50)).map(function (m) {
var cover = "";
var cm = String(m.cover || "").match(/[?&]u=([^&]+)/);
if (cm) { try { cover = decodeURIComponent(cm[1]); } catch (e) {} }
var gb = m.size ? (Math.round(m.size / 107374182.4) / 10) + "GB" : "";
return {
id: m.code, type: "url", mediaType: "movie",
title: m.code + " " + (m.title_zh || m.title || ""),
posterPath: cover, coverUrl: cover,
rating: m.score || 0, releaseDate: m.date || "",
genreTitle: (m.actors || []).join(" "),
subtitle: [yearOf(m.date), gb, m.score ? "评分" + m.score : ""].filter(Boolean).join(" · "),
actions: [{ id: "save115", title: "存到115", functionName: "save115" }],
description: [m.code, (m.actors || []).join(" "), m.date, m.score ? "评分 " + m.score : "", gb, m.maker].filter(Boolean).join("\n"),
link: "ltx:" + m.code,
};
});
return out;
}

function codeFromParams(params) {
var link = String((params && params.link) || "");
var m = link.match(/ltx:([A-Za-z0-9]+-[0-9]+)/);
if (m) return m[1].toUpperCase();
var id = String((params && params.id) || "");
if (/^[A-Za-z0-9]+-[0-9]+$/.test(id)) return id.toUpperCase();
var name = String((params && (params.seriesName || params.episodeName)) || "");
m = name.match(/([A-Za-z0-9]+-[0-9]+)/);
return m ? m[1].toUpperCase() : "";
}
async function fetchLtxItem(code) {
try { var c = JSON.parse(Widget.storage.get("ltxItem3:" + code) || "null"); if (c && Date.now() - c.at < 86400000) return c.item; } catch (e) {}
var data = await httpGet("https://raw.githubusercontent.com/DowenAI/jasna-ltx-site/main/data/movies.json");
if (typeof data === "string") data = JSON.parse(data);
var item = ((data && data.items) || []).filter(function (x) { return String(x.code || "").toUpperCase() === code; })[0] || null;
if (item) { try { Widget.storage.set("ltxItem3:" + code, JSON.stringify({ at: Date.now(), item: { code: item.code, link: item.link, subtitle: item.subtitle || "", title_zh: item.title_zh, title: item.title, cover: item.cover, shot: item.shot, actors: item.actors, director: item.director, maker: item.maker, date: item.date, score: item.score, votes: item.votes, size: item.size, likers: item.likers, comments: item.comments, lists: item.lists, avatars: (item.actors || []).map(function (a) { var u = (data.avatars || {})[a] || ""; var mm = u.match(/[?&]u=([^&]+)/); if (mm) { try { return decodeURIComponent(mm[1]); } catch (e) {} } return ""; }) } })); } catch (e) {} }
if (item && !item.avatars) item.avatars = (item.actors || []).map(function (a) { var u = ((data && data.avatars) || {})[a] || ""; var mm = u.match(/[?&]u=([^&]+)/); if (mm) { try { return decodeURIComponent(mm[1]); } catch (e) {} } return ""; });
return item;
}
async function find115File(code, cookie) {
if (!cookie) return null;
try {
var fr = await Widget.http.get("https://webapi.115.com/files/search?search_value=" + encodeURIComponent(code) + "&offset=0&limit=20", { headers: { Cookie: cookie } });
var fl = (fr && fr.data && fr.data.data) || [];
var hit = fl.filter(function (x) { return (x.pc || x.pick_code) && String(x.n || "").toUpperCase().indexOf(code) >= 0; })[0] || fl.filter(function (x) { return x.pc || x.pick_code; })[0];
if (hit) return hit;
} catch (e) {}
try {
var cid = Widget.storage.get("folder115") || "0";
var lr = await Widget.http.get("https://webapi.115.com/files?aid=1&cid=" + cid + "&offset=0&limit=200&show_dir=0", { headers: { Cookie: cookie } });
var list = (lr && lr.data && lr.data.data) || [];
return list.filter(function (x) { return (x.pc || x.pick_code) && String(x.n || "").toUpperCase().indexOf(code) >= 0; })[0] || null;
} catch (e) { return null; }
}
async function direct115Url(pc, cookie) {
var token = Widget.storage.get("token115") || "";
try {
var dr = token ? await Widget.http.post("https://proapi.115.com/open/ufile/downurl", "pick_code=" + pc, { headers: { Authorization: "Bearer " + token, "Content-Type": "application/x-www-form-urlencoded", "User-Agent": "Mozilla/5.0" } }) : await Widget.http.get("https://webapi.115.com/files/download?pickcode=" + pc, { headers: { Cookie: cookie } });
var dd = dr && dr.data && dr.data.data;
var first = dd && typeof dd === "object" && Object.keys(dd).length ? dd[Object.keys(dd)[0]] : null;
var fu = dr && dr.data && (dr.data.file_url || (first && first.url) || (dd && dd.url));
if (fu && typeof fu === "object") fu = fu.url;
return fu || "";
} catch (e) { return ""; }
}
async function submit115(m, cookie) {
if (!m || !m.link || !cookie) return false;
try {
var folderId = Widget.storage.get("folder115") || "0";
var r = await Widget.http.post("https://115.com/web/lixian/?ct=lixian&ac=add_task_url", "url=" + encodeURIComponent(m.link) + "&wp_path_id=" + folderId, { headers: { Cookie: cookie, Referer: "https://115.com/", "Content-Type": "application/x-www-form-urlencoded" } });
return !!(r && r.data && (r.data.errcode === 0 || r.data.state));
} catch (e) { return false; }
}
function unpackPacked(html) {
var text = String(html || "");
var m = text.match(/eval\(function\(p,a,c,k,e,d\)\{[\s\S]*?\}\('((?:\\'|[^'])*)',(\d+),(\d+),'([^']*)'\.split\('\|'\)/);
if (!m) return text;
var p = m[1].split("\\'").join("'"), a = Number(m[2]), c = Number(m[3]), k = m[4].split("|"), d = {};
while (c--) d[c.toString(a)] = k[c] || c.toString(a);
return text + "\n" + p.replace(/\b\w+\b/g, function (w) { return d[w] || w; });
}
function extractM3u8Candidates(html) {
var text = unpackPacked(html).split("\\/").join("/");
var out = [], seen = {};
var preferred = text.match(/hlsUrl\s*=\s*["']([^"']+\.m3u8[^"']*)["']/i);
if (preferred) { out.push(preferred[1]); seen[preferred[1]] = 1; }
var re = /(https?:\/\/[^"'<>\s]+\.m3u8[^"'<>\s]*)/gi, m;
while ((m = re.exec(text)) && out.length < 6) {
var u = m[1];
if (/preview|trailer|sample|thumb|sprite/i.test(u)) continue;
if (!seen[u]) { seen[u] = 1; out.push(u); }
}
return out;
}
function resolveUrl(base, uri) {
if (/^https?:\/\//i.test(uri)) return uri;
if (uri.indexOf("//") === 0) return "https:" + uri;
var origin = (base.match(/^https?:\/\/[^/]+/i) || [""])[0];
if (uri.charAt(0) === "/") return origin + uri;
return base.replace(/[^/]*(\?.*)?$/, "") + uri;
}
async function bestVariant(url, headers) {
var fallback = { url: url, bandwidth: 0, width: 0, height: 0 };
var q = url.match(/(2160|1440|1080|720|540|480|360)p?/i);
if (q) fallback.height = Number(q[1]);
try {
var r = await Widget.http.get(url, { headers: headers });
var text = String(r && r.data !== undefined ? r.data : r || "");
var lines = text.split(/\r?\n/), best = null;
for (var i = 0; i < lines.length; i++) {
if (lines[i].indexOf("#EXT-X-STREAM-INF") !== 0) continue;
var bw = Number((lines[i].match(/BANDWIDTH=(\d+)/i) || [])[1] || 0);
var res = lines[i].match(/RESOLUTION=(\d+)x(\d+)/i);
var uri = "";
for (var j = i + 1; j < lines.length; j++) { if (lines[j] && lines[j].charAt(0) !== "#") { uri = lines[j].trim(); break; } }
if (!uri) continue;
var cand = { url: resolveUrl(url, uri), bandwidth: bw, width: res ? Number(res[1]) : 0, height: res ? Number(res[2]) : 0 };
if (!best || cand.bandwidth > best.bandwidth || (cand.bandwidth === best.bandwidth && cand.width * cand.height > best.width * best.height)) best = cand;
}
return best || fallback;
} catch (e) { return fallback; }
}
function b64encode(str) {
var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var out = "";
for (var i = 0; i < str.length; i += 3) {
var a = str.charCodeAt(i), b = i + 1 < str.length ? str.charCodeAt(i + 1) : 0, c = i + 2 < str.length ? str.charCodeAt(i + 2) : 0;
out += chars[a >> 2] + chars[((a & 3) << 4) | (b >> 4)] + (i + 1 < str.length ? chars[((b & 15) << 2) | (c >> 6)] : "=") + (i + 2 < str.length ? chars[c & 63] : "=");
}
return out;
}
async function onlineResources(code) {
// Cache key carries a version: bump it whenever the site list changes,
// otherwise a title cached by an older module version keeps showing only
// the old sites' cards until the cache expires.
var cacheKey = "onlineBest:v40:" + code;
try {
var cached = JSON.parse(Widget.storage.get(cacheKey) || "null");
if (cached && Date.now() - cached.at < ((cached.resources || []).length ? 3600000 : 300000)) return cached.resources || [];
} catch (e) {}
var sites = [
{ name: "MissAV 在线", urls: ["https://missav.media/" + code, "https://missav.fans/" + code, "https://missav.ws/" + code, "https://missav.ai/en/" + code], referer: "https://missav.ws/" },
{ name: "Jable 在线", urls: ["https://jable.fans/videos/" + code.toLowerCase() + "/", "https://jable.tv/videos/" + code.toLowerCase() + "/"], referer: "https://jable.fans/" }
];
var out = [];
var tasks = sites.map(function (site, i) { return (async function () {
try {
var headers = { "User-Agent": "Mozilla/5.0", Referer: sites[i].referer };
var candidates = [];
for (var u = 0; u < sites[i].urls.length && !candidates.length; u++) {
try {
var r = await Widget.http.get(sites[i].urls[u], { headers: headers });
var html = r && r.data !== undefined ? r.data : r;
candidates = extractM3u8Candidates(html).slice(0, 3);
} catch (e) {}
}
var best = null;
for (var k = 0; k < candidates.length; k++) {
var v = await bestVariant(candidates[k], headers);
if (!best || v.bandwidth > best.bandwidth || (v.bandwidth === best.bandwidth && v.height > best.height)) best = v;
}
if (best) {
var label = best.height ? best.height + "p" : "最高画质";
if (best.bandwidth) label += " · " + (Math.round(best.bandwidth / 100000) / 10) + "Mbps";
out.push({ name: sites[i].name + " · " + label, url: best.url, description: sites[i].name, customHeaders: headers, _bw: best.bandwidth, _h: best.height });
}
} catch (e) {}
})(); });
tasks.push((async function () {
try {
var h123 = { "User-Agent": "Mozilla/5.0", Referer: "https://123av.com/" };
var p123 = await Widget.http.get("https://123av.com/en/v/" + code.toLowerCase(), { headers: h123 });
var html123 = String((p123 && p123.data !== undefined ? p123.data : p123) || "").split("\\/").join("/");
var em = html123.match(/sadie-shop[^A-Za-z0-9]+site[^A-Za-z0-9]+e[^A-Za-z0-9]+([A-Za-z0-9_]+)/);
if (em) {
var s123 = await Widget.http.get("https://sadie-shop.site/stream?id=" + em[1], { headers: { "User-Agent": "Mozilla/5.0", Referer: "https://sadie-shop.site/e/" + em[1] } });
var d123 = s123 && s123.data !== undefined ? s123.data : s123;
if (typeof d123 === "string") d123 = JSON.parse(d123);
var stream123 = d123 && d123.media && d123.media.stream;
if (stream123) {
h123.Referer = "https://sadie-shop.site/";
var v123 = await bestVariant(stream123, h123);
var label123 = v123.height ? v123.height + "p" : "最高画质";
if (v123.bandwidth) label123 += " · " + (Math.round(v123.bandwidth / 100000) / 10) + "Mbps";
out.push({ name: "123AV 在线 · " + label123, url: v123.url, description: "123AV 在线", customHeaders: h123, _bw: v123.bandwidth, _h: v123.height });
}
}
} catch (e) {}
})());
tasks.push((async function () {
try {
var hb = { "User-Agent": "Mozilla/5.0", Referer: "https://bokuno.io/watch/" + code.toLowerCase() };
var rb = await Widget.http.get("https://bokuno.io/api/stream/" + code, { headers: hb });
var db = rb && rb.data !== undefined ? rb.data : rb;
if (typeof db === "string") db = JSON.parse(db);
if (db && db.stream) {
var vb = await bestVariant(db.stream, hb);
var labelb = vb.height ? vb.height + "p" : "最高画质";
if (vb.bandwidth) labelb += " · " + (Math.round(vb.bandwidth / 100000) / 10) + "Mbps";
out.push({ name: "Bokuno 在线 · " + labelb, url: vb.url, description: "Bokuno 在线", customHeaders: hb, _bw: vb.bandwidth, _h: vb.height });
}
} catch (e) {}
})());
tasks.push((async function () {
try {
// MemoJav (same source AVDB shows): signed get_video_info -> master.m3u8,
// single 1080P variant, segment-measured ~1.7Mbps on CAWD-365.
var hm = { "User-Agent": "Mozilla/5.0", Referer: "https://memojav.org/embed/" + code };
var tstamp = String(Date.now());
var sigfull = b64encode(tstamp);
var msig = sigfull.substr(sigfull.length - 12, 10);
var msts = 1;
for (var mi = 0; mi < msig.length; mi++) msts += msig.charCodeAt(mi) * mi * 1743;
var rm = await Widget.http.get("https://memojav.org/hls/get_video_info.php?id=" + code + "&sig=" + msig + "&sts=" + msts, { headers: hm });
var dm = String((rm && rm.data !== undefined ? rm.data : rm) || "");
var mm2 = dm.match(/"url":"([^"]+)"/);
if (mm2) {
var murl = decodeURIComponent(mm2[1]);
out.push({ name: "MemoJav 1080P", url: murl, description: "番号：" + code + "\n来源：MemoJav.org\n清晰度：FHD 1080P", customHeaders: { "User-Agent": "Mozilla/5.0", Referer: "https://memojav.org/" }, _bw: 1700000, _h: 1080 });
}
} catch (e) {}
})());
await Promise.all(tasks);
out.sort(function (a, b) { return (b._bw - a._bw) || (b._h - a._h); });
out.forEach(function (r) { delete r._bw; delete r._h; });
try { Widget.storage.set(cacheKey, JSON.stringify({ at: Date.now(), resources: out })); } catch (e) {}
return out;
}
async function trailerResource(code) {
try {
var m = code.match(/^([A-Za-z]+)-([0-9]+)$/); if (!m) return null;
var cid = m[1].toLowerCase() + ("00000" + m[2]).slice(-5);
var r = await Widget.http.get("https://r18.dev/videos/vod/movies/detail/-/id=" + cid + "/json", { headers: { "User-Agent": "Mozilla/5.0" } });
var d = r && r.data !== undefined ? r.data : r;
if (typeof d === "string") d = JSON.parse(d);
var url = d && d.sample && (d.sample.high || d.sample.medium);
if (!url) url = "https://cc3001.dmm.co.jp/litevideo/freepv/" + cid.charAt(0) + "/" + cid.slice(0, 3) + "/" + cid + "/" + cid + "_dm_w.mp4";
return { name: "预告片", url: url, description: "番号：" + code + "\n来源：官方预告片", customHeaders: { "User-Agent": "Mozilla/5.0" } };
} catch (e) {
var m2 = code.match(/^([A-Za-z]+)-([0-9]+)$/); if (!m2) return null;
var cid2 = m2[1].toLowerCase() + ("00000" + m2[2]).slice(-5);
return { name: "预告片", url: "https://cc3001.dmm.co.jp/litevideo/freepv/" + cid2.charAt(0) + "/" + cid2.slice(0, 3) + "/" + cid2 + "/" + cid2 + "_dm_w.mp4", description: "番号：" + code + "\n来源：官方预告片", customHeaders: { "User-Agent": "Mozilla/5.0" } };
}
}
async function loadResourceInner(params) {
params = params || {};
var code = codeFromParams(params);
if (!code) return [];
var m = await fetchLtxItem(code);
if (!m || !m.link) return [];
var cookie = params.cookie115 || Widget.storage.get("cookie115") || "";
var both = await Promise.all([onlineResources(code), find115File(code, cookie)]);
var resources = both[0], file = both[1];
if (file) {
var pc = file.pc || file.pick_code;
var fu = await direct115Url(pc, cookie);
if (fu) {
try { Widget.storage.remove("ltx115state:" + code); } catch (e) {}
resources.push({ name: "115 直链", url: fu, description: "115", customHeaders: { "User-Agent": "Mozilla/5.0" } });
return resources;
}
}
// 115 card is always listed. First call only lists it; a later call is Rex
// resolving playback after the user selects the card, so submit cloud
// download then. Once the file exists, this same card returns the direct URL.
var stateKey = "ltx115state:" + code;
var state = null;
try { state = JSON.parse(Widget.storage.get(stateKey) || "null"); } catch (e) {}
var now = Date.now();
var description = "115云下载 · 点击播放先云下载，下好后点此卡播放";
if (!state || now - state.at > 1800000) {
try { Widget.storage.set(stateKey, JSON.stringify({ stage: "listed", at: now })); } catch (e) {}
} else if (state.stage === "listed" && now - state.at > 2000) {
var submitted = await submit115(m, cookie);
try { Widget.storage.set(stateKey, JSON.stringify({ stage: "downloading", at: now })); } catch (e) {}
description = submitted ? "115云下载中 · 下好后点此卡播放" : "115云下载提交失败 · 请确认已登录115";
for (var i = 0; i < 10; i++) {
file = await find115File(code, cookie);
if (file) {
var pc2 = file.pc || file.pick_code;
var fu2 = await direct115Url(pc2, cookie);
if (fu2) {
try { Widget.storage.remove(stateKey); } catch (e) {}
resources.push({ name: "115 直链", url: fu2, description: "115", customHeaders: { "User-Agent": "Mozilla/5.0" } });
return resources;
}
break;
}
}
} else if (state.stage === "downloading") {
description = "115云下载中 · 下好后点此卡播放";
}
resources.push({ name: "115 云下载", url: m.link, description: "115" });
return resources;
}

async function login115() {
var r = await Widget.http.get("https://qrcodeapi.115.com/api/1.0/alipaymini/1.0/token");
var d = (r && r.data && r.data.data) || (r && r.data) || {};
Widget.storage.set("qr115", JSON.stringify(d));
return { openUrl: "https://qrcodeapi.115.com/api/1.0/alipaymini/1.0/qrcode?qrfrom=1&client=0&uid=" + d.uid, title: "用115 App扫码后返回点第二步" };
}
async function login115Done() {
var d = JSON.parse(Widget.storage.get("qr115") || "{}");
if (!d.uid) return { message: "先点第一步生成二维码" };
var st = await Widget.http.get("https://qrcodeapi.115.com/get/status/?uid=" + d.uid + "&time=" + d.time + "&sign=" + d.sign);
var status = st && st.data && st.data.data && st.data.data.status;
if (status !== 2) return { message: "还没扫码确认，扫完再点第二步" };
var r = await Widget.http.post("https://passportapi.115.com/app/1.0/alipaymini/1.0/login/qrcode", "account=" + encodeURIComponent(d.uid) + "&app=alipaymini", { headers: { "Content-Type": "application/x-www-form-urlencoded" } });
var c = (r && r.data && r.data.data && r.data.data.cookie) || (r && r.data && r.data.cookie) || (r && r.data && r.data.data) || {};
if (!c.UID) return { message: "登录返回异常：" + JSON.stringify(r && r.data).slice(0, 200) };
var cookie = "UID=" + c.UID + ";CID=" + c.CID + ";SEID=" + c.SEID + ";KID=" + c.KID;
Widget.storage.set("cookie115", cookie);
return { message: "115 登录成功", globalParams: { cookie115: cookie }, refresh: true };
}

async function test115(params) {
var cookie = (params && params.cookie115) || Widget.storage.get("cookie115") || "";
if (!cookie) return { message: "没有保存的115 Cookie" };
try {
var r = await Widget.http.post("https://115.com/web/lixian/?ct=lixian&ac=add_task_url", "url=" + encodeURIComponent("ed2k://|file|test.mp4|12345678|0123456789ABCDEF0123456789ABCDEF|/") + "&wp_path_id=0", { headers: { Cookie: cookie, Referer: "https://115.com/", "Content-Type": "application/x-www-form-urlencoded" } });
return { message: JSON.stringify(r && r.data).slice(0, 300) };
} catch (e) { return { message: "失败：" + e.message }; }
}

async function folder115(params) {
var cookie = (params && params.cookie115) || Widget.storage.get("cookie115") || "";
if (!cookie) return { message: "先登录115" };
var r = await Widget.http.get("https://webapi.115.com/files?aid=1&cid=0&offset=0&limit=200&show_dir=1", { headers: { Cookie: cookie } });
var list = (r && r.data && r.data.data) || [];
for (var i = 0; i < list.length; i++) {
if (list[i].n === "LTX") { Widget.storage.set("folder115", String(list[i].cid)); return { message: "已设置保存到 LTX 文件夹" }; }
}
var c = await Widget.http.post("https://webapi.115.com/files/add", "pid=0&cname=LTX", { headers: { Cookie: cookie, "Content-Type": "application/x-www-form-urlencoded" } });
var cid = c && c.data && c.data.cid;
if (cid) { Widget.storage.set("folder115", String(cid)); return { message: "已创建 LTX 文件夹并设为保存位置" }; }
return { message: "创建失败：" + JSON.stringify(c && c.data).slice(0, 200) };
}

async function save115(params) {
var code = (params && params.itemId) || "";
var cookie = (params && params.cookie115) || Widget.storage.get("cookie115") || "";
if (!cookie) return { message: "先登录115" };
var data = await httpGet("https://raw.githubusercontent.com/DowenAI/jasna-ltx-site/main/data/movies.json");
if (typeof data === "string") data = JSON.parse(data);
var m = ((data && data.items) || []).filter(function (x) { return x.code === code && x.link; })[0];
if (!m) return { message: "没找到资源" };
var folderId = Widget.storage.get("folder115") || "0";
var r = await Widget.http.post("https://115.com/web/lixian/?ct=lixian&ac=add_task_url", "url=" + encodeURIComponent(m.link) + "&wp_path_id=" + folderId, { headers: { Cookie: cookie, Referer: "https://115.com/", "Content-Type": "application/x-www-form-urlencoded" } });
return { message: r && r.data && r.data.errcode === 0 ? "已存到115云下载" : "存115失败：" + JSON.stringify(r && r.data).slice(0, 150) };
}

async function search115(params) {
var cookie = (params && params.cookie115) || Widget.storage.get("cookie115") || "";
var r = await Widget.http.get("https://webapi.115.com/files/search?search_value=IPX-580&offset=0&limit=50", { headers: { Cookie: cookie } });
var list = (r && r.data && r.data.data) || [];
var f = list[0] || {};
var pc = f.pc || f.pick_code || "";
var dr = pc ? await Widget.http.get("https://webapi.115.com/files/download?pickcode=" + pc, { headers: { Cookie: cookie } }) : null;
var token = Widget.storage.get("token115") || "";
var orr = token && pc ? await Widget.http.post("https://proapi.115.com/open/ufile/downurl", "pick_code=" + pc, { headers: { Authorization: "Bearer " + token, "Content-Type": "application/x-www-form-urlencoded", "User-Agent": "Mozilla/5.0" } }) : null;
return { message: "Token:" + (token ? "有" : "无") + " 开放直链:" + JSON.stringify(orr && orr.data).slice(0, 250) };
}

function trailerUrlFor(code) {
var m = code.match(/^([A-Za-z]+)-([0-9]+)$/); if (!m) return "";
var cid = m[1].toLowerCase() + ("00000" + m[2]).slice(-5);
return "https://awscc3001.r18.com/litevideo/freepv/" + cid.charAt(0) + "/" + cid.slice(0, 3) + "/" + cid + "/" + cid + "_dm_w.mp4";
}
async function relatedFor(code, actors) {
try { var c = JSON.parse(Widget.storage.get("ltxRelated:" + code) || "null"); if (c && Date.now() - c.at < 86400000) return c.items; } catch (e) {}
try {
var data = await httpGet("https://raw.githubusercontent.com/DowenAI/jasna-ltx-site/main/data/movies.json");
if (typeof data === "string") data = JSON.parse(data);
var items = ((data && data.items) || []).filter(function (x) { return x.link && x.code !== code && (x.actors || []).some(function (a) { return (actors || []).indexOf(a) >= 0; }); })
.sort(function (a, b) { return (b.score || 0) - (a.score || 0); }).slice(0, 20).map(function (x) {
var cover = ""; var cm = String(x.cover || "").match(/[?&]u=([^&]+)/);
if (cm) { try { cover = decodeURIComponent(cm[1]); } catch (e) {} }
return { id: x.code, type: "url", mediaType: "movie", title: x.code + " " + (x.title_zh || x.title || ""), posterPath: cover, coverUrl: cover, rating: x.score || 0, releaseDate: x.date || "", genreTitle: (x.actors || []).join(" "), link: "ltx:" + x.code };
});
try { Widget.storage.set("ltxRelated:" + code, JSON.stringify({ at: Date.now(), items: items })); } catch (e) {}
return items;
} catch (e) { return []; }
}
async function loadDetail(link) {
// One episode only: the film itself. Online sites and the 115 card are
// resource cards from loadResource, not episodes.
var code = String(link || "").replace("ltx115:", "").replace("ltx:", "").toUpperCase();
var cookie = Widget.storage.get("cookie115") || "";
var m = await fetchLtxItem(code) || {};
var cover = ""; var cm = String(m.cover || "").match(/[?&]u=([^&]+)/);
if (cm) { try { cover = decodeURIComponent(cm[1]); } catch (e) {} }
var subs = m.subtitle ? [{ title: "中文字幕", url: m.subtitle, language: "zh-CN" }] : [];
var file = await find115File(code, cookie);
var direct = "";
if (file) direct = await direct115Url(file.pc || file.pick_code, cookie);
var ep = { id: code, type: "url", title: code, episode: 1, link: "ltx:" + code, externalSubtitles: subs };
// Never set ep.videoUrl: Rex then shows only that one resource and does
// not list the loadResource cards (online sites + 115).
var note = direct ? "资源里可选在线播放，或115直链播放" : "资源里可选在线播放，或选115卡片云下载后播放";
var shot = ""; var sm = String(m.shot || "").match(/[?&]u=([^&]+)/);
if (sm) { try { shot = decodeURIComponent(sm[1]); } catch (e) {} }
var gb = m.size ? (Math.round(m.size / 107374182.4) / 10) + "GB" : "";
var info = [
"番号：" + code,
(m.actors || []).length ? "演员：" + m.actors.join("、") : "",
m.director ? "导演：" + m.director : "",
m.maker ? "厂牌：" + m.maker : "",
m.date ? "发行：" + m.date : "",
m.score ? "评分：" + m.score + (m.votes ? "（" + m.votes + "票）" : "") : "",
gb ? "大小：" + gb : "",
"字幕：" + (m.subtitle ? "中文字幕" : "无"),
(m.likers || m.comments || m.lists) ? "点赞 " + (m.likers || 0) + " · 评论 " + (m.comments || 0) + " · 收藏 " + (m.lists || 0) : "",
note
].filter(Boolean).join("\n");
var related = await relatedFor(code, m.actors || []);
var peoples = (m.actors || []).map(function (a, i) { return { id: a, title: a, role: "演员", avatar: (m.avatars || [])[i] || "", link: "actor:" + a }; });
if (m.director) peoples.push({ id: "director:" + m.director, title: m.director, role: "导演" });
var turl = trailerUrlFor(code);
var cm2 = code.match(/^([A-Za-z]+)-([0-9]+)$/);
var cid2 = cm2 ? cm2[1].toLowerCase() + ("00000" + cm2[2]).slice(-5) : "";
var stills = [];
var genres = m.maker ? [{ id: "0", title: m.maker }] : [];
try {
var r18 = await httpGet("https://r18.dev/videos/vod/movies/detail/-/id=" + cid2 + "/json");
var zh = {"Big Tits":"巨乳","Ass Lover":"美臀","Sister":"姐姐","Creampie":"中出","Beautiful Girl":"美少女","Slender":"苗条","Cosplay":"角色扮演","School Uniform":"校服","Mature Woman":"熟女","Married Woman":"人妻","Cowgirl":"骑乘","Blowjob":"口交","POV":"主观视角","Bukkake":"颜射","Facial":"颜射","Lesbian":"百合","Threesome":"三人","Orgy":"乱交","Squirting":"潮吹","Deep Throat":"深喉","Handjob":"手交","Footjob":"足交","Anal":"肛交","Bondage":"束缚","SM":"SM","Nurse":"护士","Teacher":"老师","Office Lady":"OL","Maid":"女仆","Swimsuit":"泳装","Stockings":"丝袜","Lingerie":"内衣","Outdoor":"户外","Massage":"按摩","Hot Spring":"温泉","Drama":"剧情","Solowork":"单体","Debut":"出道","Documentary":"纪录","Kiss":"接吻","Shaved":"剃毛","Hair":"毛发","Titty Fuck":"乳交","Titjob":"乳交","69":"69","Fingering":"指交","Toy":"玩具","Vibrator":"振动棒","Gonzo":"实拍","Hardcore":"硬核","Cuckold":"寝取","Cheating":"出轨","Incest":"近亲","Mother":"母亲","Daughter":"女儿","Aunt":"阿姨","Widow":"寡妇","Shemale":"伪娘","VR":"VR","4K":"4K","Hi-Def":"高清","Best":"精选","Compilation":"合集","Amateur":"素人","Idol":"偶像","Actress":"女优","Entertainer":"艺人","Model":"模特","Secretary":"秘书","Wife":"妻子","Girlfriend":"女友","Classmate":"同学","Subordinate":"下属","Boss":"上司","Rape":"强迫","Sleep":"睡眠","Drug":"药物","Hypnosis":"催眠","Blackmail":"胁迫","Shame":"羞耻","Public":"公开","Toilet":"厕所","Bath":"浴室","Pool":"泳池","Beach":"海滩","Car":"车内","Train":"电车","School":"学校","Hospital":"医院","Hotel":"酒店","Love Hotel":"情侣酒店"};
var cats = (r18 && r18.categories) || [];
if (cats.length) genres = cats.map(function (c, i) { return { id: String(i + 1), title: zh[c.name] || c.name }; });
if (r18 && r18.sample && (r18.sample.high || r18.sample.medium)) turl = r18.sample.high || r18.sample.medium;
if (r18 && r18.gallery && r18.gallery.length) stills = r18.gallery.map(function (g) { return (g.large || g.medium || "").replace("pics.r18.com", "pics.dmm.co.jp"); }).filter(Boolean);
} catch (e) {}
return { id: code, type: "url", link: "ltx:" + code, mediaType: "movie", title: code + " " + (m.title_zh || m.title || ""), posterPath: cover, coverUrl: cover, backdropPath: shot || cover, backdropPaths: stills.length ? stills : [shot, cover].filter(Boolean), rating: m.score || 0, releaseDate: m.date || "", genreTitle: (m.actors || []).join(" "), genreItems: genres, peoples: peoples, trailers: turl ? [{ coverUrl: shot || cover, videoUrl: turl, customHeaders: { Referer: "https://www.dmm.co.jp/", "User-Agent": "Mozilla/5.0" } }, { coverUrl: shot || cover, videoUrl: turl.replace("_dm_w.mp4", "_dmb_w.mp4"), customHeaders: { Referer: "https://www.dmm.co.jp/", "User-Agent": "Mozilla/5.0" } }] : [], relatedItems: related, description: info, episodeItems: [ep] };
}
function sha256(ascii){function rr(v,a){return(v>>>a)|(v<<(32-a));}var mp=Math.pow,mw=mp(2,32),i,j,result='';var words=[],abl=ascii.length*8;var hash=sha256.h=sha256.h||[],k=sha256.k=sha256.k||[];var pc=k.length;var isC={};for(var candidate=2;pc<64;candidate++){if(!isC[candidate]){for(i=0;i<313;i+=candidate){isC[i]=candidate;}hash[pc]=(mp(candidate,.5)*mw)|0;k[pc++]=(mp(candidate,1/3)*mw)|0;}}ascii+='\x80';while(ascii.length%64-56)ascii+='\x00';for(i=0;i<ascii.length;i++){j=ascii.charCodeAt(i);if(j>>8)return;words[i>>2]|=j<<((3-i)%4)*8;}words[words.length]=(abl/mw)|0;words[words.length]=abl;for(j=0;j<words.length;){var w=words.slice(j,j+=16),oh=hash;hash=hash.slice(0,8);for(i=0;i<64;i++){var w15=w[i-15],w2=w[i-2];var a=hash[0],e=hash[4];var temp1=hash[7]+(rr(e,6)^rr(e,11)^rr(e,25))+((e&hash[5])^((~e)&hash[6]))+k[i]+(w[i]=(i<16)?w[i]:(w[i-16]+(rr(w15,7)^rr(w15,18)^(w15>>>3))+w[i-7]+(rr(w2,17)^rr(w2,19)^(w2>>>10)))|0);var temp2=(rr(a,2)^rr(a,13)^rr(a,22))+((a&hash[1])^(a&hash[2])^(hash[1]&hash[2]));hash=[(temp1+temp2)|0].concat(hash);hash[4]=(hash[4]+temp1)|0;}for(i=0;i<8;i++){hash[i]=(hash[i]+oh[i])|0;}}for(i=0;i<8;i++){for(j=3;j+1;j--){var b=(hash[i]>>(j*8))&255;result+=((b<16)?0:'')+b.toString(16);}}return result;}
function b64urlHex(hex){var bin='';for(var i=0;i<hex.length;i+=2)bin+=String.fromCharCode(parseInt(hex.substr(i,2),16));var chars='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';var out='';for(var k=0;k<bin.length;k+=3){var a=bin.charCodeAt(k),b=k+1<bin.length?bin.charCodeAt(k+1):0,c=k+2<bin.length?bin.charCodeAt(k+2):0;out+=chars[a>>2]+chars[((a&3)<<4)|(b>>4)];if(k+1<bin.length)out+=chars[((b&15)<<2)|(c>>6)];if(k+2<bin.length)out+=chars[c&63];}return out;}

async function loginOpen() {
var verifier = "ltx" + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2) + "0123456789";
var challenge = b64urlHex(sha256(verifier));
var r = await Widget.http.post("https://passportapi.115.com/open/authDeviceCode", "client_id=100195125&code_challenge=" + challenge + "&code_challenge_method=sha256", { headers: { "Content-Type": "application/x-www-form-urlencoded" } });
var d = r && r.data && r.data.data;
if (!d) return { message: "授权码获取失败" };
Widget.storage.set("open115", JSON.stringify({ uid: d.uid, time: d.time, sign: d.sign, verifier: verifier }));
return { openUrl: "https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=" + encodeURIComponent(d.qrcode), title: "用115 App扫码授权后返回点第二步" };
}
async function loginOpenDone() {
var d = JSON.parse(Widget.storage.get("open115") || "{}");
if (!d.uid) return { message: "先点第一步" };
var st = await Widget.http.get("https://qrcodeapi.115.com/get/status/?uid=" + d.uid + "&time=" + d.time + "&sign=" + d.sign);
if (!(st && st.data && st.data.data && st.data.data.status === 2)) return { message: "还没扫码确认" };
var r = await Widget.http.post("https://passportapi.115.com/open/deviceCodeToToken", "uid=" + d.uid + "&code_verifier=" + d.verifier, { headers: { "Content-Type": "application/x-www-form-urlencoded" } });
var t = r && r.data && r.data.data;
if (!t || !t.access_token) return { message: "换Token失败：" + JSON.stringify(r && r.data).slice(0, 200) };
Widget.storage.set("token115", t.access_token);
if (t.refresh_token) Widget.storage.set("refresh115", t.refresh_token);
return { message: "开放平台授权成功" };
}

async function loadResource(params) {
var resources = await loadResourceInner(params);
try {
var code = codeFromParams(params || {});
var m = code ? await fetchLtxItem(code) : null;
if (m && m.subtitle) {
var subs = [{ title: "中文字幕", url: m.subtitle, language: "zh-CN", isDefault: true }];
resources.forEach(function (r) { r.externalSubtitles = subs; r.subtitles = subs; });
}
} catch (e) {}
return resources;
}
