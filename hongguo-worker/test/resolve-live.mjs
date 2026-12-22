import { installHost } from "./host-shim.mjs";
installHost();
const { HongguoClient } = await import("../src/hongguo/client.js");
const c = new HongguoClient();
const ep = process.argv[2] || "7621226646028160024"; // 万妖图录传第一季 第1集
try {
  const pb = await c.resolvePlayback(ep);
  console.log("protected", pb.protected, "streams", pb.streams?.length);
  for (const s of pb.streams || []) console.log(s.definition, s.codec, s.bitrate, new URL(s.url).host);
  const key = c.contentKey(pb);
  console.log("contentKey", key ? `len=${key.key?.length ?? key.length} hexprefix=${String(key.key||key).slice(0,8)}…` : null);
} catch (e) { console.log("ERR", e.code || e.kind, e.message); process.exit(1); }
