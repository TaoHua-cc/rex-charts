// 虚拟 Emby 服务器：把「我的榜单」筛选变成 SenPlayer 媒体库
// 部署：Cloudflare Worker，环境变量 TMDB_API_KEY（TMDB v3 key），可选 ACCESS_TOKEN
const LIBRARIES = [
  { id: "lib-global-tv", name: "今日全球榜单", kind: "tv", region: "all" },
  { id: "lib-global-movie", name: "全球热门电影", kind: "movie", region: "all" },
  { id: "lib-cn-tv", name: "热门国产剧", kind: "tv", region: "cn" },
  { id: "lib-cn-movie", name: "热门国产电影", kind: "movie", region: "cn" },
  { id: "lib-west-tv", name: "热门欧美剧", kind: "tv", region: "usgb" },
  { id: "lib-kr-tv", name: "热门韩剧", kind: "tv", region: "kr" },
  { id: "lib-jp-tv", name: "热门日剧", kind: "tv", region: "jp" },
  { id: "lib-hktw-tv", name: "热门港台剧", kind: "tv", region: "hktw" },
  { id: "lib-cn-anime", name: "热门国产动漫", kind: "anime", region: "cn" },
  { id: "lib-global-anime", name: "热门全球番剧", kind: "anime", region: "all" },
  { id: "lib-us-anime", name: "热门美漫", kind: "anime", region: "us" },
  { id: "lib-cn-variety", name: "热门国产综艺", kind: "variety", region: "cn" },
  { id: "lib-global-variety", name: "热门全球综艺", kind: "variety", region: "all" },
];
const GENRES = {28:"动作",12:"冒险",16:"动画",35:"喜剧",80:"犯罪",99:"纪录",18:"剧情",10751:"家庭",14:"奇幻",36:"历史",27:"恐怖",10402:"音乐",9648:"悬疑",10749:"爱情",878:"科幻",53:"惊悚",10752:"战争",37:"西部",10759:"动作冒险",10762:"儿童",10764:"真人秀",10765:"科幻奇幻",10767:"脱口秀"};
const USER_ID = "cccccc-user";
const SERVER_ID = "cccccc-virtual-emby";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } });
}
function mediaTypeOf(kind) { return kind === "movie" ? "movie" : "tv"; }

async function tmdb(env, path, params) {
  const u = new URL("https://api.themoviedb.org/3/" + path);
  u.searchParams.set("api_key", env.TMDB_API_KEY || "");
  u.searchParams.set("language", "zh-CN");
  for (const [k, v] of Object.entries(params || {})) u.searchParams.set(k, v);
  const r = await fetch(u.toString());
  if (!r.ok) throw new Error("TMDB " + r.status);
  return r.json();
}

async function libraryItems(env, lib) {
  const mt = mediaTypeOf(lib.kind);
  let results = [];
  let windowSince = "";
  if (lib.region === "all" && (lib.kind === "tv" || lib.kind === "movie")) {
    // 全球行与 Rex 一致：剧集排除动漫/综艺/脱口秀/新闻，电影排除动漫；
    // 过滤后每页剩不下20，多抓几页留60个候选，短剧过滤后再取40。
    for (let p = 1; p <= 6 && results.length < 60; p++) {
      const d = await tmdb(env, `trending/${mt}/day`, { page: p });
      if (!(d.results || []).length) break;
      results = results.concat((d.results || []).filter(m => {
        const g = m.genre_ids || [];
        if (g.includes(16)) return false;
        if (mt === "tv" && (g.includes(10764) || g.includes(10767) || g.includes(10763))) return false;
        return true;
      }));
    }
    results = results.slice(0, 60);
  } else {
    // 与 Rex 模块一致：剧集近半年、电影近一年，太少自动放宽；票数门槛滤噪音
    const windows = [180, 365];
    const q = { sort_by: "popularity.desc", include_adult: "false", page: 1 };
    if (lib.region !== "all") {
      q.with_origin_country = lib.region === "usgb" ? "US|GB" : lib.region === "hktw" ? "HK|TW" : lib.region.toUpperCase();
      const lang = { jp: "ja", kr: "ko", cn: "zh", hktw: "zh" }[lib.region];
      if (lang && lib.kind !== "anime" && lib.kind !== "variety") q.with_original_language = lang;
    }
    if (lib.kind === "anime") { q.with_genres = "16"; q.without_genres = "10751,10762"; }
    else if (lib.kind === "variety") q.with_genres = "10764|10767";
    else if (mt === "tv") q.without_genres = "16,10764,10767,10763,10762";
    else q.without_genres = "16";
    for (const days of windows) {
      if (results.length >= 20) break;
      results = [];
      const since = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);
      windowSince = since;
      if (mt === "tv") q["air_date.gte"] = since; else q["primary_release_date.gte"] = since;
      for (let p = 1; p <= 5 && results.length < 100; p++) {
        q.page = p;
        const d = await tmdb(env, `discover/${mt}`, q);
        if (!(d.results || []).length) break;
        results = results.concat(d.results);
      }
    }
  }
  const seen = new Set();
  const today = new Date().toISOString().slice(0, 10);
  results = results.filter(m => !seen.has(m.id) && seen.add(m.id) && (m.release_date || m.first_air_date || "") <= today);
  const isGlobal = lib.region === "all" && (lib.kind === "tv" || lib.kind === "movie");
  if (!isGlobal || mt === "tv") {
    if (isGlobal) windowSince = new Date(Date.now() - 180 * 86400000).toISOString().slice(0, 10);
    // 与 Rex v2026.12.12.23 一致：老剧出新季时，有效时间取最新一季（不含特别篇/未播季）首播，
    // 只查首播早于窗口起点的回归剧，新剧不额外请求。
    if (mt === "tv") {
      const oldOnes = results.filter(m => m.first_air_date && windowSince && m.first_air_date < windowSince);
      for (let i = 0; i < oldOnes.length; i += 10) {
        const details = await Promise.all(oldOnes.slice(i, i + 10).map(m => tmdb(env, "tv/" + m.id, {}).catch(() => null)));
        details.forEach((d, j) => {
          const m = oldOnes[i + j];
          m._effectiveDate = m.first_air_date || "";
          for (const season of (d && d.seasons) || []) {
            const sd = season && season.air_date;
            if (season && season.season_number > 0 && sd && sd <= today && sd > m._effectiveDate) m._effectiveDate = sd;
          }
        });
      }
    }
    if (!isGlobal) {
      const eff = m => m._effectiveDate || m.release_date || m.first_air_date || "";
      results.sort((a, b) => { const da = eff(a), db = eff(b); if (da !== db) return db < da ? -1 : 1; return (b.popularity || 0) - (a.popularity || 0); });
      results = results.slice(0, 40).sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
    }
  }
  if (mt === "tv" && lib.kind !== "anime" && lib.kind !== "variety") {
    const cand = results.slice(0, 60);
    const details = [];
    for (let i = 0; i < cand.length; i += 10) {
      details.push(...await Promise.all(cand.slice(i, i + 10).map(m => tmdb(env, "tv/" + m.id, {}).catch(() => tmdb(env, "tv/" + m.id, {}).catch(() => null)))));
    }
    results = cand.filter((m, i) => { const d = details[i]; const rt = d && ((d.episode_run_time && d.episode_run_time[0]) || (d.last_episode_to_air && d.last_episode_to_air.runtime) || (d.next_episode_to_air && d.next_episode_to_air.runtime)); return rt ? rt >= 15 : !(d && d.number_of_episodes > 40); });
  }
  return results.slice(0, 40)
    .map((m, i) => toItem(m, mt, lib.id, i));
}

function toItem(m, mt, parentId, rank) {
  const date = m._effectiveDate || m.release_date || m.first_air_date || "";
  return {
    Id: `${mt}-${m.id}`,
    Name: m.title || m.name || "",
    OriginalTitle: m.original_title || m.original_name || "",
    Type: mt === "movie" ? "Movie" : "Series",
    MediaType: "Video",
    ParentId: parentId || "",
    ProductionYear: date ? Number(date.slice(0, 4)) : undefined,
    PremiereDate: date ? date + "T" + String(23 - Math.floor((rank || 0) / 60)).padStart(2, "0") + ":" + String(59 - ((rank || 0) % 60)).padStart(2, "0") + ":00.0000000Z" : undefined,
    DateCreated: new Date(Date.now() - (rank || 0) * 60000).toISOString(),
    SortName: String(rank || 0).padStart(3, "0") + (m.title || m.name || ""),
    CommunityRating: m.vote_average ? Math.round(m.vote_average * 10) / 10 : undefined,
    Overview: m.overview || "",
    Genres: (m.genre_ids || []).map(id => GENRES[id]).filter(Boolean),
    ProviderIds: { Tmdb: String(m.id) },
    ImageTags: m.poster_path ? { Primary: "poster" } : {},
    BackdropImageTags: m.backdrop_path ? ["backdrop"] : [],
    ChildCount: m.number_of_seasons || undefined,
    RecursiveItemCount: m.number_of_episodes || undefined,
    UserData: { Played: false, PlaybackPositionTicks: 0, PlayCount: 0, IsFavorite: false },
    _poster: m.poster_path || "", _backdrop: m.backdrop_path || "",
    _popularity: m.popularity || 0, _voteCount: m.vote_count || 0, _date: date, _rank: rank || 0,
  };
}
function strip(item) { const { _poster, _backdrop, _popularity, _voteCount, _date, _rank, ...rest } = item; return rest; }

// SenPlayer 右下角排序通过 SortBy/SortOrder 传给服务器；之前完全没处理，所以切排序不生效。
// 默认（无 SortBy）保持榜单顺序；首播日期/评分/票数/热度按真实值排，添加日期/名称按榜单名次排。
function applySort(items, url) {
  const sortBy = (url.searchParams.get("SortBy") || url.searchParams.get("sortBy") || "").split(",")[0].trim();
  if (!sortBy) return items;
  const orderRaw = (url.searchParams.get("SortOrder") || url.searchParams.get("sortOrder") || "").split(",")[0].trim().toLowerCase();
  const keyOf = {
    premieredate: i => i._date || "",
    productionyear: i => i.ProductionYear || 0,
    communityrating: i => i.CommunityRating || 0,
    criticrating: i => i.CommunityRating || 0,
    officialrating: i => i.CommunityRating || 0,
    datecreated: i => -i._rank,
    datelastcontentadded: i => -i._rank,
    sortname: i => i._rank,
    name: i => i.Name || "",
    playcount: i => i._popularity || 0,
    popularity: i => i._popularity || 0,
    votecount: i => i._voteCount || 0,
  }[sortBy.toLowerCase()];
  if (!keyOf) return items;
  const defaultDesc = !["sortname", "name"].includes(sortBy.toLowerCase());
  const desc = orderRaw ? orderRaw.startsWith("desc") : defaultDesc;
  return items.slice().sort((a, b) => {
    const av = keyOf(a), bv = keyOf(b);
    if (av === bv) return a._rank - b._rank;
    const c = av < bv ? -1 : 1;
    return desc ? -c : c;
  });
}


function libraryFolder(l) {
  return { Id: l.id, Name: l.name, Type: "CollectionFolder",
    CollectionType: mediaTypeOf(l.kind) === "movie" ? "movies" : "tvshows",
    ImageTags: {}, UserData: { Played: false } };
}
function page(items, url) {
  const start = Number(url.searchParams.get("StartIndex") || url.searchParams.get("startIndex") || 0) || 0;
  const limit = Number(url.searchParams.get("Limit") || url.searchParams.get("limit") || 0) || 0;
  return limit > 0 ? items.slice(start, start + limit) : items.slice(start);
}
function emptyList() { return json({ Items: [], TotalRecordCount: 0 }); }

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    // SenPlayer 等客户端可能带 /emby 前缀，Emby 路径大小写不敏感
    let rawPath = url.pathname.replace(/\/+$/, "") || "/";
    if (/^\/emby(\/|$)/i.test(rawPath)) rawPath = rawPath.slice(5) || "/";
    const path = rawPath.toLowerCase();
    if (env.ACCESS_TOKEN && path !== "/system/info/public") {
      const token = req.headers.get("X-Emby-Token") || url.searchParams.get("api_key") || "";
      // 登录接口放行，登录后 SenPlayer 会带 token
      if (!path.startsWith("/users/authenticatebyname") && token && token !== env.ACCESS_TOKEN) {
        return json({ error: "unauthorized" }, 401);
      }
    }
    try {
      if (path === "/" || path === "/health") {
        const ready = !!env.TMDB_API_KEY;
        return new Response(
          "<!doctype html><meta charset=utf-8><title>我的榜单 · 虚拟 Emby</title>" +
          "<body style='font-family:-apple-system,sans-serif;padding:24px;line-height:1.7'>" +
          "<h2>我的榜单 · 虚拟 Emby 服务器</h2>" +
          (ready ? "<p>✅ 已就绪，TMDB_API_KEY 已配置。在 SenPlayer 里添加 Emby 服务器，地址填本站地址，端口 443，HTTPS，用户名密码任意。</p>"
                 : "<p>⚠️ 还差一步：请在 Cloudflare Worker 的 Settings → Variables 里添加 TMDB_API_KEY（themoviedb.org 申请的 v3 key），保存后刷新本页。</p>") +
          "<p>媒体库：" + LIBRARIES.map(l => l.name).join("、") + "</p></body>",
          { headers: { "Content-Type": "text/html; charset=utf-8" } });
      }
      if (path === "/library/mediafolders" || path === "/library/virtualfolders") {
        return json({ Items: LIBRARIES.map(libraryFolder), TotalRecordCount: LIBRARIES.length });
      }
      if (/^\/users\/[^/]+\/items\/latest$/.test(path) || path === "/items/latest") {
        const parentId = url.searchParams.get("ParentId") || url.searchParams.get("parentId") || "";
        const lib = LIBRARIES.find(l => l.id === parentId) || LIBRARIES[0];
        const items = await libraryItems(env, lib);
        return json(page(applySort(items, url), url).slice(0, 16).map(strip));
      }
      if (/^\/users\/[^/]+\/items\/(resume|favorites)$/.test(path) || path === "/items/resume") {
        return emptyList();
      }
      const similarMatch = path.match(/^\/items\/([^/]+)\/similar$/);
      if (similarMatch) {
        const itemId = similarMatch[1];
        const mt = itemId.slice(0, itemId.indexOf("-"));
        const id = itemId.slice(itemId.indexOf("-") + 1);
        const d = await tmdb(env, `${mt}/${id}/recommendations`, {});
        const items = (d.results || []).slice(0, 20).map(m => strip(toItem(m, mt, "")));
        return json({ Items: items, TotalRecordCount: items.length });
      }
      if (/^\/items\/[^/]+\/playbackinfo$/.test(path)) {
        return json({ MediaSources: [], PlaySessionId: "virtual-session" });
      }
      const seasonsMatch = path.match(/^\/shows\/([^/]+)\/seasons$/);
      if (seasonsMatch) {
        const itemId = seasonsMatch[1];
        const id = itemId.slice(itemId.indexOf("-") + 1);
        const d = await tmdb(env, `tv/${id}`, {});
        const items = (d.seasons || []).filter(x => x.season_number > 0).map(x => ({
          Id: `season-${id}-${x.season_number}`, Name: x.name || ("第 " + x.season_number + " 季"),
          Type: "Season", SeriesId: itemId, IndexNumber: x.season_number,
          ChildCount: x.episode_count, ProductionYear: x.air_date ? Number(x.air_date.slice(0, 4)) : undefined,
          PremiereDate: x.air_date ? x.air_date + "T00:00:00.0000000Z" : undefined,
          Overview: x.overview || "", ImageTags: x.poster_path ? { Primary: "poster" } : {},
          UserData: { Played: false },
        }));
        return json({ Items: items, TotalRecordCount: items.length });
      }
      const episodesMatch = path.match(/^\/shows\/([^/]+)\/episodes$/);
      if (episodesMatch) {
        const itemId = episodesMatch[1];
        const id = itemId.slice(itemId.indexOf("-") + 1);
        let seasonNo = Number(url.searchParams.get("Season") || 0);
        const seasonId = url.searchParams.get("SeasonId") || url.searchParams.get("seasonId") || "";
        if (!seasonNo && seasonId) seasonNo = Number(seasonId.split("-").pop()) || 1;
        if (!seasonNo) seasonNo = 1;
        const d = await tmdb(env, `tv/${id}/season/${seasonNo}`, {});
        const items = (d.episodes || []).map(x => ({
          Id: `episode-${id}-${seasonNo}-${x.episode_number}`,
          Name: x.name || ("第 " + x.episode_number + " 集"), Type: "Episode", MediaType: "Video",
          SeriesId: itemId, SeasonId: `season-${id}-${seasonNo}`,
          IndexNumber: x.episode_number, ParentIndexNumber: seasonNo,
          PremiereDate: x.air_date ? x.air_date + "T00:00:00.0000000Z" : undefined,
          CommunityRating: x.vote_average ? Math.round(x.vote_average * 10) / 10 : undefined,
          Overview: x.overview || "", ImageTags: x.still_path ? { Primary: "still" } : {},
          UserData: { Played: false, PlaybackPositionTicks: 0, PlayCount: 0 },
        }));
        return json({ Items: items, TotalRecordCount: items.length });
      }
      if (path === "/system/info/public" || path === "/system/info") {
        return json({ Id: SERVER_ID, ServerName: "我的榜单", Version: "4.8.0.0", ProductName: "Emby Server", OperatingSystem: "Linux", LocalAddress: url.origin, WanAddress: url.origin });
      }
      if (path === "/users/authenticatebyname" && req.method === "POST") {
        return json({
          User: { Id: USER_ID, Name: "cccccc", ServerId: SERVER_ID, Policy: { IsAdministrator: true, EnableMediaPlayback: true } },
          SessionInfo: { Id: "session-1", UserId: USER_ID, ServerId: SERVER_ID, DeviceId: "senplayer", DeviceName: "SenPlayer", Client: "SenPlayer" },
          AccessToken: env.ACCESS_TOKEN || "virtual-token",
          ServerId: SERVER_ID,
        });
      }
      if (path === "/users/public") return json([{ Id: USER_ID, Name: "cccccc", ServerId: SERVER_ID }]);
      if (/^\/users\/[^/]+$/.test(path)) {
        return json({ Id: USER_ID, Name: "cccccc", ServerId: SERVER_ID, Policy: { IsAdministrator: true, EnableMediaPlayback: true } });
      }
      if (/^\/users\/[^/]+\/views$/.test(path)) {
        return json({ Items: LIBRARIES.map(l => ({
          Id: l.id, Name: l.name, Type: "CollectionFolder", CollectionType: mediaTypeOf(l.kind) === "movie" ? "movies" : "tvshows",
          ImageTags: { Primary: "cover" }, UserData: { Played: false },
        })), TotalRecordCount: LIBRARIES.length });
      }
      const itemsMatch = path.match(/^\/(?:users\/[^/]+\/)?items(?:\/([^/]+))?$/);
      if (itemsMatch) {
        const itemId = itemsMatch[1];
        if (itemId && (itemId.startsWith("season-") || itemId.startsWith("episode-"))) {
          const sid = itemId.split("-")[1];
          const d = await tmdb(env, `tv/${sid}`, {});
          const item = toItem({ ...d, genre_ids: (d.genres || []).map(g => g.id) }, "tv", "");
          item.Id = itemId;
          item.Type = itemId.startsWith("season-") ? "Season" : "Episode";
          return json(strip(item));
        }
        if (itemId && itemId.includes("-") && !itemId.startsWith("lib-")) {
          const [mt, id] = [itemId.slice(0, itemId.indexOf("-")), itemId.slice(itemId.indexOf("-") + 1)];
          const d = await tmdb(env, `${mt}/${id}`, {});
          const item = toItem({ ...d, genre_ids: (d.genres || []).map(g => g.id) }, mt, "");
          return json(strip(item));
        }
        const parentId = url.searchParams.get("ParentId") || url.searchParams.get("parentId") || itemId || "";
        const lib = LIBRARIES.find(l => l.id === parentId);
        if (!lib) {
          return json({ Items: LIBRARIES.map(l => ({ Id: l.id, Name: l.name, Type: "CollectionFolder", CollectionType: mediaTypeOf(l.kind) === "movie" ? "movies" : "tvshows", ImageTags: { Primary: "cover" } })), TotalRecordCount: LIBRARIES.length });
        }
        const items = await libraryItems(env, lib);
        // 海报路径存进 Cache 供图片接口跳转（简化：图片接口按 id 重新查 TMDB）
        const sorted = applySort(items, url);
        return json({ Items: page(sorted, url).map(strip), TotalRecordCount: items.length });
      }
      const imgMatch = path.match(/^\/items\/([^/]+)\/images\/(primary|backdrop)/);
      if (imgMatch) {
        const itemId = imgMatch[1];
        let mt, id;
        if (itemId.startsWith("lib-")) {
          const lib = LIBRARIES.find(l => l.id === itemId);
          if (!lib) return new Response("not found", { status: 404 });
          const items = await libraryItems(env, lib);
          const first = items.find(i => i._backdrop || i._poster);
          const p = first && (first._backdrop || first._poster);
          if (!p) return new Response("not found", { status: 404 });
          return Response.redirect("https://image.tmdb.org/t/p/w780" + p, 302);
        } else if (itemId.startsWith("season-") || itemId.startsWith("episode-")) {
          mt = "tv"; id = itemId.split("-")[1];
        } else {
          mt = itemId.slice(0, itemId.indexOf("-"));
          id = itemId.slice(itemId.indexOf("-") + 1);
        }
        const d = await tmdb(env, `${mt}/${id}`, {});
        const p = imgMatch[2] === "backdrop" ? d.backdrop_path : d.poster_path;
        if (!p) return new Response("not found", { status: 404 });
        return Response.redirect("https://image.tmdb.org/t/p/w500" + p, 302);
      }
      if (path === "/search/hints" || path === "/items/search") {
        const term = url.searchParams.get("SearchTerm") || url.searchParams.get("searchTerm") || "";
        const d = await tmdb(env, "search/multi", { query: term });
        const items = (d.results || []).filter(m => m.media_type === "movie" || m.media_type === "tv")
          .map(m => strip(toItem(m, m.media_type, "")));
        return json({ Items: items, TotalRecordCount: items.length, SearchHints: items.map(i => ({ ItemId: i.Id, Name: i.Name, Type: i.Type, ProductionYear: i.ProductionYear })) });
      }
      if (path === "/sessions" || path === "/sessions/capabilities" || path === "/sessions/capabilities/full") {
        return json([]);
      }
      if (/^\/(genres|persons|studios|tags|years|artists|albums|songs|playlists|collections|livetv|channels|users\/[^/]+\/(favoriteitems|items\/favorites))/.test(path)) return emptyList();
      return json({ Items: [], TotalRecordCount: 0 });
    } catch (e) {
      return json({ error: String(e && e.message || e) }, 500);
    }
  },
};
