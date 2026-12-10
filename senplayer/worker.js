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
  if (lib.region === "all" && (lib.kind === "tv" || lib.kind === "movie")) {
    for (let p = 1; p <= 2 && results.length < 40; p++) {
      const d = await tmdb(env, `trending/${mt}/day`, { page: p });
      results = results.concat((d.results || []).filter(m => !(m.genre_ids || []).includes(16)));
    }
  } else {
    const days = (lib.kind === "anime" || lib.kind === "variety") ? 730 : mt === "tv" ? 180 : 365;
    const since = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);
    const q = { sort_by: "popularity.desc", include_adult: "false", page: 1 };
    if (lib.region !== "all") {
      q.with_origin_country = lib.region === "usgb" ? "US|GB" : lib.region === "hktw" ? "HK|TW" : lib.region.toUpperCase();
      const lang = { jp: "ja", kr: "ko", cn: "zh", hktw: "zh" }[lib.region];
      if (lang && lib.kind !== "anime" && lib.kind !== "variety") q.with_original_language = lang;
    }
    if (lib.kind === "anime") q.with_genres = "16";
    else if (lib.kind === "variety") q.with_genres = "10764|10767";
    else if (mt === "tv") q.without_genres = "16,10764,10767,10763";
    else q.without_genres = "16";
    if (mt === "tv") q["first_air_date.gte"] = since; else q["primary_release_date.gte"] = since;
    for (let p = 1; p <= 2 && results.length < 40; p++) {
      q.page = p;
      const d = await tmdb(env, `discover/${mt}`, q);
      if (!(d.results || []).length) break;
      results = results.concat(d.results);
    }
  }
  const seen = new Set();
  return results.filter(m => !seen.has(m.id) && seen.add(m.id)).slice(0, 40)
    .map(m => toItem(m, mt, lib.id));
}

function toItem(m, mt, parentId) {
  const date = m.release_date || m.first_air_date || "";
  return {
    Id: `${mt}-${m.id}`,
    Name: m.title || m.name || "",
    OriginalTitle: m.original_title || m.original_name || "",
    Type: mt === "movie" ? "Movie" : "Series",
    MediaType: "Video",
    ParentId: parentId || "",
    ProductionYear: date ? Number(date.slice(0, 4)) : undefined,
    PremiereDate: date ? date + "T00:00:00.0000000Z" : undefined,
    CommunityRating: m.vote_average ? Math.round(m.vote_average * 10) / 10 : undefined,
    Overview: m.overview || "",
    Genres: (m.genre_ids || []).map(id => GENRES[id]).filter(Boolean),
    ProviderIds: { Tmdb: String(m.id) },
    ImageTags: m.poster_path ? { Primary: "poster" } : {},
    BackdropImageTags: m.backdrop_path ? ["backdrop"] : [],
    UserData: { Played: false, PlaybackPositionTicks: 0, PlayCount: 0, IsFavorite: false },
    _poster: m.poster_path || "", _backdrop: m.backdrop_path || "",
  };
}
function strip(item) { const { _poster, _backdrop, ...rest } = item; return rest; }

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    if (env.ACCESS_TOKEN && path !== "/System/Info/Public") {
      const token = req.headers.get("X-Emby-Token") || url.searchParams.get("api_key") || "";
      // 登录接口放行，登录后 SenPlayer 会带 token
      if (!path.startsWith("/Users/AuthenticateByName") && token && token !== env.ACCESS_TOKEN) {
        return json({ error: "unauthorized" }, 401);
      }
    }
    try {
      if (path === "/System/Info/Public" || path === "/System/Info") {
        return json({ Id: SERVER_ID, ServerName: "我的榜单", Version: "4.8.0.0", ProductName: "Emby Server", OperatingSystem: "Linux", LocalAddress: url.origin, WanAddress: url.origin });
      }
      if (path === "/Users/AuthenticateByName" && req.method === "POST") {
        return json({
          User: { Id: USER_ID, Name: "cccccc", ServerId: SERVER_ID, Policy: { IsAdministrator: true, EnableMediaPlayback: true } },
          SessionInfo: { Id: "session-1", UserId: USER_ID, ServerId: SERVER_ID, DeviceId: "senplayer", DeviceName: "SenPlayer", Client: "SenPlayer" },
          AccessToken: env.ACCESS_TOKEN || "virtual-token",
          ServerId: SERVER_ID,
        });
      }
      if (path === "/Users/Public") return json([{ Id: USER_ID, Name: "cccccc", ServerId: SERVER_ID }]);
      if (/^\/Users\/[^/]+$/.test(path)) {
        return json({ Id: USER_ID, Name: "cccccc", ServerId: SERVER_ID, Policy: { IsAdministrator: true, EnableMediaPlayback: true } });
      }
      if (/^\/Users\/[^/]+\/Views$/.test(path)) {
        return json({ Items: LIBRARIES.map(l => ({
          Id: l.id, Name: l.name, Type: "CollectionFolder", CollectionType: mediaTypeOf(l.kind) === "movie" ? "movies" : "tvshows",
          ImageTags: {}, UserData: { Played: false },
        })), TotalRecordCount: LIBRARIES.length });
      }
      const itemsMatch = path.match(/^\/(?:Users\/[^/]+\/)?Items(?:\/([^/]+))?$/);
      if (itemsMatch) {
        const itemId = itemsMatch[1];
        if (itemId && itemId.includes("-") && !itemId.startsWith("lib-")) {
          const [mt, id] = [itemId.slice(0, itemId.indexOf("-")), itemId.slice(itemId.indexOf("-") + 1)];
          const d = await tmdb(env, `${mt}/${id}`, {});
          const item = toItem({ ...d, genre_ids: (d.genres || []).map(g => g.id) }, mt, "");
          return json(strip(item));
        }
        const parentId = url.searchParams.get("ParentId") || itemId || "";
        const lib = LIBRARIES.find(l => l.id === parentId);
        if (!lib) {
          return json({ Items: LIBRARIES.map(l => ({ Id: l.id, Name: l.name, Type: "CollectionFolder", CollectionType: mediaTypeOf(l.kind) === "movie" ? "movies" : "tvshows", ImageTags: {} })), TotalRecordCount: LIBRARIES.length });
        }
        const items = await libraryItems(env, lib);
        // 海报路径存进 Cache 供图片接口跳转（简化：图片接口按 id 重新查 TMDB）
        return json({ Items: items.map(strip), TotalRecordCount: items.length });
      }
      const imgMatch = path.match(/^\/Items\/([^/]+)\/Images\/(Primary|Backdrop)/);
      if (imgMatch) {
        const itemId = imgMatch[1];
        const mt = itemId.slice(0, itemId.indexOf("-"));
        const id = itemId.slice(itemId.indexOf("-") + 1);
        const d = await tmdb(env, `${mt}/${id}`, {});
        const p = imgMatch[2] === "Backdrop" ? d.backdrop_path : d.poster_path;
        if (!p) return new Response("not found", { status: 404 });
        return Response.redirect("https://image.tmdb.org/t/p/w500" + p, 302);
      }
      if (path === "/Search/Hints" || path === "/Items/Search") {
        const term = url.searchParams.get("SearchTerm") || "";
        const d = await tmdb(env, "search/multi", { query: term });
        const items = (d.results || []).filter(m => m.media_type === "movie" || m.media_type === "tv")
          .map(m => strip(toItem(m, m.media_type, "")));
        return json({ Items: items, TotalRecordCount: items.length, SearchHints: items.map(i => ({ ItemId: i.Id, Name: i.Name, Type: i.Type, ProductionYear: i.ProductionYear })) });
      }
      if (/^\/Users\/[^/]+\/Items\/Latest$/.test(path) || path === "/Items/Latest") {
        const items = await libraryItems(env, LIBRARIES[0]);
        return json(items.slice(0, 16).map(strip));
      }
      if (path === "/Sessions" || path === "/Sessions/Capabilities" || path === "/Sessions/Capabilities/Full") {
        return json([]);
      }
      return json({ error: "not implemented: " + path }, 404);
    } catch (e) {
      return json({ error: String(e && e.message || e) }, 500);
    }
  },
};
