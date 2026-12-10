# 虚拟 Emby 服务器（SenPlayer 用）

把「我的榜单」13 个筛选库变成 SenPlayer 里的 Emby 媒体库：今日全球榜单、全球热门电影、热门国产剧/电影、欧美剧、韩剧、日剧、港台剧、国产动漫、全球番剧、热门美漫、国产综艺、全球综艺。筛选规则与 Rex 首页一致。

## 部署（Cloudflare Worker，免费）

推荐从已有仓库导入，之后推代码到仓库会自动重新部署：

1. 登录 dash.cloudflare.com → Workers & Pages → Create → Import a repository，选择 `TaoHua-cc/rex-charts`
2. Root directory（根目录）填 `senplayer`，Deploy
3. Worker 的 Settings → Variables and Secrets：添加 `TMDB_API_KEY`（themoviedb.org 设置 → API 申请的 v3 key，必填）；可选 `ACCESS_TOKEN` 自定义访问令牌
4. 打开 Worker 地址 `https://rex-virtual-emby.<你的子域>.workers.dev`，页面显示「已就绪」即配置成功

也可以一键部署（Cloudflare 会把本目录克隆成一个新仓库再部署，部署时按提示填 `TMDB_API_KEY`）：

https://deploy.workers.cloudflare.com/?url=https://github.com/TaoHua-cc/rex-charts/tree/main/senplayer

## SenPlayer 添加

添加 Emby 服务器：地址填 Worker 地址，端口 443，HTTPS，用户名任意（如 cccccc），密码任意（设了 ACCESS_TOKEN 时密码填它）。

注意：虚拟库只有榜单信息和海报，没有片源，不能直接播放；点开看详情，播放用你自己的资源库。
