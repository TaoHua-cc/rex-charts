# hongguo-play — 红果解密播放 Worker（自建，2026-12-23 取址已通）

## 结构与许可边界
- `src/cenc.mjs`：自写 CENC(cenc-aes-ctr) 解析+原地等长解密（encv→frma 原格式、
  sinf/senc/pssh→free，样本逐段 AES-CTR，IV 放 counter 高位）。依据 ISO/IEC
  23001-7 公开格式，未复制 Den hongguo-worker / hongguoTV / hongguo-web 的
  GPL-3.0 代码；仅借鉴其公开说明的封装特征（moov 前置、非分片、8 字节 IV）。
- `src/worker.mjs`：鉴权、取址适配、Range 分块解密转发（1MiB/块，不整片入内存）。
- `src/account.mjs`：登录收藏只读骨架（见下）。
- 签名取址已内嵌自建（2026-12-23，用户拍板不等上游发版）：
  `src/hongguo/` 是 Apache-2.0 纯 JS 客户端 fork（ichiwa-hongguo
  1.1.3 ← openhongguo 0.4.1，LICENSE/NOTICE 随附），自建补丁把
  `MEDUSA_DEVICE_FLAGS` 风险标志清零（上游 PR #30 同款修复，PR
  截至 2026-12-23 仍 open、npm 最新仍 0.4.1 未含修复，实测取址
  仍 ANONYMOUS_LIMITED）；`src/host-worker.mjs` 是自写纯 JS 宿主
  层（MD5/SHA256/AES-CBC/内存 storage），使签名客户端直接跑在
  Worker 内，无需外部适配器主机。`RESOLVER_URL` 外部适配器保留
  为可选覆盖（resolver-example 已过时，仅作参考）。

## 接口（均需 `Authorization: Bearer <BRIDGE_TOKEN>`，播放器可用 `?at=`）
- `GET /health`（免鉴权，仅报配置状态）
- `GET /api/resolve?series_id=&episode=` 或 `?episode_id=` → 元信息+play_url（不含地址/密钥）
- `GET|HEAD /play?series_id=&episode=&q=auto|1080p|...` → 明文 MP4，支持 Range 206
- `GET|HEAD /play?episode_id=`（同上；`/stream` 为别名）
- `POST /account/login/send {phone}` / `POST /account/login/verify {code}` /
  `POST /account/logout` / `GET /account/favorites` / `GET /account/history`
  未配置时一律 501 `ACCOUNT_NOT_CONFIGURED`，不假装登录。

## 本地实测（2026-12-23）
1. 真实取址（2026-12-23 自建补丁后）：《万妖图录传第一季》第 1 集
   取到 5 档流（360p–1080p，bytevc1/HEVC）+ 16 字节内容密钥；
   360p 全量下载 3.9MB 经本 Worker 解密逻辑解出 HEVC 640×360 +
   AAC、时长 149s，ffprobe/解码正常。Worker 本体本地实测
   /health、/api/resolve、/play Range 206 均通。
2. 解密链：ffmpeg 生成 CENC-AES-CTR HEVC+AAC 样片（360×640，3s，
   moov 前置）→ 本 Worker `/play` 全量与三段任意 Range（0-999、
   12345-23456、尾段）均 206 且与全量切片逐字节一致；解密文件
   ffprobe 为 hevc 360×640 + aac，整片解码无报错，framemd5 与
   ffmpeg `-decryption_key` 官方解密逐帧一致。无 token 返回 401。

## 部署到用户 CF（新建 hongguo-play，绝不覆盖 rex-virtual-emby）
本机无 Cloudflare 登录凭据，未能代部署。手动步骤（电脑终端）：
```bash
cd hongguo/worker
npx wrangler login          # 浏览器登录用户自己的 CF 账号
npx wrangler whoami         # 确认账号；子域名应为 gctykxy
npx wrangler deploy         # 按 wrangler.toml 新建 hongguo-play
# 生成口令并设置（不要写进代码/GitHub）：
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
npx wrangler secret put BRIDGE_TOKEN
# 取址已内置，无需 RESOLVER_URL/RESOLVER_TOKEN
curl https://hongguo-play.gctykxy.workers.dev/health
curl -H "Authorization: Bearer <BRIDGE_TOKEN>" \
  "https://hongguo-play.gctykxy.workers.dev/api/resolve?series_id=<id>&episode=1"
```
注意：`workers.dev` 在部分国内网络被重置，播放器连不上时给 hongguo-play
单独绑自定义域名路由（控制台操作），不要动 rex-virtual-emby 的任何配置。
CF 控制台手动粘贴不推荐：本项目多文件（worker/cenc/account），需 wrangler
打包；实在要用控制台，需先本地 `npx wrangler deploy --dry-run --outdir dist`
生成单文件再粘贴，且名称务必新建为 hongguo-play。

## 登录收藏设计（只读、低频，本阶段不真登录）
- 协议依据公开说明：passport 短信登录（手机号→6 位码）；收藏=视频书架
  `bookshelf/video/list/v1/`（+`multi-detail/v1/` 补全）；历史=
  `read_progress/list/v1/`+`read_history/list/v1/` 合并去重。签名与 cookie
  换取放在 `ACCOUNT_UPSTREAM_URL` 适配器内（与取址适配器同理），Worker
  只保管 session：cookie 经 AES-GCM（SESSION_SECRET 派生）加密存 KV，
  永不下发前端，删 KV 记录即退出。
- 只读策略：只提供 favorites/history 的 GET（5 分钟缓存），不提供收藏
  写入、进度上报；短信 60 秒冷却；失败不自动重试、不自动重登。
- 顶号/风控风险：CF 出口为异地 IP，登录可能触发二次验证或风控拦截；
  同一账号 App 与 Worker 双端在线可能互相顶号或被判异常（公开实现亦
  提到固定登录设备写收藏会被风控 `101144 HIT_SHARK_RULE` 拒绝）。
  因此真登录前应先确认：是否接受 App 可能被顶下线、是否只在需要同步
  收藏时短时登录后立即退出。扫码登录红果官方未见公开通道，本设计只做
  短信；不要把手机号/验证码/cookie 写进代码或聊天记录长期保存。
