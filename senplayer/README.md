# 虚拟 Emby 服务器（SenPlayer / EplayerX 共用）

与 Rex「我的榜单」v2026.12.22.9 **同一榜单、实时同步**：worker.js 原样嵌入 Rex 模块全部筛选逻辑
（分桶配额 20/12/8+门槛、最新季分桶、短剧 <15 分钟排除、儿童排除、全球行 40、
国产动漫 Bangumi+TMDB 合并、全球番剧 48、欧美多国），每次请求实时拉 TMDB/Bangumi，不缓存榜单。

13 个库与 Rex 首页 13 个榜单行逐行一致（banner/继续观看/今日更新为 Rex 原生行，不建库）：
全球热门剧集、全球热门电影、热门国产剧、热门国产电影、热门欧美剧、热门韩剧、
热门日剧、热门港台剧、热门国产动漫、热门全球番剧、热门美漫、热门国产综艺、热门全球综艺。

## 更新部署（重要）

在 Cloudflare 打开**现有** Worker `rex-virtual-emby` 重新部署（Deployments 里重试/重新部署，或把新
worker.js 粘贴到现有 Worker 后 Deploy）。**不要新建 Worker**，新建会丢 `TMDB_API_KEY`。
环境变量：`TMDB_API_KEY`（必填，现有 Worker 已配置）；可选 `ACCESS_TOKEN`。

## 客户端添加

SenPlayer / EplayerX 添加 Emby 服务器：地址 `https://rex-virtual-emby.gctykxy.workers.dev`，
端口 443，HTTPS，用户名密码任意（设了 ACCESS_TOKEN 时密码填它）。

注意：虚拟库只有榜单信息和海报，没有片源，不能直接播放；点开看详情，播放用你自己的资源库。
客户端可能缓存库列表/海报，更新后刷新媒体库即可看到新顺序。

## 动漫行秒回缓存（全球番剧/国产动漫）

Bangumi trends 页源站响应约 17–20 秒，EPX 同步等待会超时把行丢掉（刷新后全球番剧行消失）。
现改为 stale-while-revalidate：动漫两库先秒回旧数据（内存 → KV → GitHub 快照 `anime-snapshot.json`），
过期（5 分钟）在后台刷新；Views 请求与每 5 分钟定时任务会预热。其余 11 库仍实时拉取。
注：Cloudflare Cache API 在 workers.dev 子域名上不可用，旧版边缘缓存实际从未生效，这次已绕开。

可选但强烈推荐绑定 KV 让缓存跨实例持久：Cloudflare 控制台 → Storage & Databases → KV →
Create namespace → 复制 namespace id → 按 `wrangler.toml` 里注释填好 `[[kv_namespaces]]` 后重新部署。
未绑 KV 时靠内存+快照兜底，行不会消失，但冷实例首开可能先看到快照旧数据，刷新一次即最新。
