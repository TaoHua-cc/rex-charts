// 本地实测：起 Range 静态服务喂 CENC 样片，调用 Worker fetch 处理器，
// 验证 /play 全量与任意 Range 切片解密、鉴权与未配置分支。
import http from 'node:http';
import fs from 'node:fs';
import worker from '../src/worker.mjs';

const encPath = process.argv[2], outPath = process.argv[3], key = process.argv[4];
const data = fs.readFileSync(encPath);
const server = http.createServer((req, res) => {
  const m = /^bytes=(\d+)-(\d+)$/.exec(req.headers.range || '');
  if (!m) { res.writeHead(200, { 'content-length': data.length }); return res.end(data); }
  const a = +m[1], b = Math.min(+m[2], data.length - 1);
  res.writeHead(206, { 'content-range': `bytes ${a}-${b}/${data.length}`, 'content-length': b - a + 1 });
  res.end(data.subarray(a, b + 1));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const src = `http://127.0.0.1:${server.address().port}/enc.mp4`;
const env = { BRIDGE_TOKEN: 'test-token', ALLOW_DIRECT: '1' };
const base = `http://worker.test/play?src=${encodeURIComponent(src)}&key=${key}`;
const call = (url, headers = {}, method = 'GET') => worker.fetch(new Request(url, { headers, method }), env);

console.log('no-token status', (await call(base)).status);
const head = await call(base, { authorization: 'Bearer test-token' }, 'HEAD');
console.log('HEAD', head.status, head.headers.get('content-length'), head.headers.get('accept-ranges'));
const full = new Uint8Array(await (await call(base, { authorization: 'Bearer test-token' })).arrayBuffer());
console.log('full bytes', full.length, 'enc bytes', data.length, 'ftyp', String.fromCharCode(...full.slice(4, 8)));
fs.writeFileSync(outPath, full);
// 任意中段 Range（非块对齐起点）应与全量解密的对应切片逐字节一致
for (const [a, b] of [[0, 999], [12345, 23456], [data.length - 5000, data.length - 1]]) {
  const r = await call(base, { authorization: 'Bearer test-token', range: `bytes=${a}-${b}` });
  const slice = new Uint8Array(await r.arrayBuffer());
  const ok = slice.length === b - a + 1 && slice.every((v, i) => v === full[a + i]);
  console.log(`range ${a}-${b}`, r.status, r.headers.get('content-range'), 'match-full=', ok);
  if (!ok) process.exitCode = 1;
}
console.log('resolve-not-configured', (await call('http://worker.test/play?series_id=1&episode=1', { authorization: 'Bearer test-token' })).status);
const acct = await call('http://worker.test/account/favorites', { authorization: 'Bearer test-token' });
console.log('account-not-configured', acct.status, await acct.text());
server.close();
