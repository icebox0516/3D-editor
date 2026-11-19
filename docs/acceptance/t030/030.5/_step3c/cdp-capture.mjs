// T030.5 Step 3c 出图取证 CDP 驱动（_step3b/cdp-verify.mjs 派生——裸 WebSocket
// 先例；vite dev :5175 复用 Step 3b 端口；headless Chrome CDP :9338）：
// 导航 verify.html → 逐帧 __vnt3c.step() → Page.captureScreenshot 落盘 10 帧
// （step-<i>-<name>.png）→ 采集 console 全量 + __vnt3c.results → 落盘
// console-readout.txt + results.json。
// 用法：node cdp-capture.mjs（假定 vite :5175 与 chrome :9338 已起）
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const DEBUG_PORT = 9338;
const PAGE_URL = 'http://localhost:5175/docs/acceptance/t030/030.5/_step3c/verify.html';

async function getWsUrl() {
  const res = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/new?about:blank`, { method: 'PUT' });
  const tab = await res.json();
  return tab.webSocketDebuggerUrl;
}

const ws = new WebSocket(await getWsUrl());
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let seq = 0;
const pending = new Map();
const consoleEntries = [];
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(msg.error.message));
    else resolve(msg.result);
  } else if (msg.method === 'Runtime.consoleAPICalled') {
    const { type, args } = msg.params;
    consoleEntries.push(`[console.${type}] ${args.map((a) => a.value ?? a.description ?? '').join(' ')}`);
  } else if (msg.method === 'Log.entryAdded') {
    const e = msg.params.entry;
    consoleEntries.push(`[log.${e.level}] ${e.source} ${e.text}`);
  } else if (msg.method === 'Runtime.exceptionThrown') {
    const d = msg.params.exceptionDetails;
    consoleEntries.push(`[exception] ${d.text} ${d.exception?.description ?? ''}`);
  }
};
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++seq;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });

await send('Runtime.enable');
await send('Log.enable').catch(() => {});
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: PAGE_URL });
// 轮询就绪
for (let i = 0; i < 60; i++) {
  await new Promise((r) => setTimeout(r, 500));
  try {
    const res = await send('Runtime.evaluate', { expression: 'window.__vnt3c?.ready ?? false', returnByValue: true });
    if (res.result.value) break;
  } catch { /* loading */ }
}

// 逐帧 step → 截图
for (let i = 0; i < 10; i++) {
  const r = await send('Runtime.evaluate', { expression: 'window.__vnt3c.step()', returnByValue: true });
  const name = r.result.value;
  if (!name) break;
  await new Promise((r2) => setTimeout(r2, 900)); // 渲染稳定（turntable 帧转起）
  if (name === 'baseline-default') {
    // coverage 在渲染帧后采样（mount 后首帧渲染完成——setAnimationLoop 异步）
    await send('Runtime.evaluate', { expression: 'window.__vnt3c.coverageNow()', returnByValue: true });
  }
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(HERE, `step-${String(i).padStart(2, '0')}-${name}.png`), Buffer.from(shot.data, 'base64'));
  console.log(`captured step-${i}: ${name}`);
}

const res = await send('Runtime.evaluate', { expression: 'window.__vnt3c.results', returnByValue: true });
const results = res.result.value;
writeFileSync(join(HERE, 'results.json'), JSON.stringify(results, null, 2), 'utf8');

const errors = consoleEntries.filter((l) => /\[console\.error\]|\[log\.(error|warning)\]|\[exception\]/i.test(l));
const warns = consoleEntries.filter((l) => /\[console\.warn\]/i.test(l));
const lines = [
  '=== T030.5 Step 3c 出图面取证（Vite dev :5175 + headless Chrome CDP :9338）===',
  `page: ${PAGE_URL}`,
  `date: ${new Date().toISOString()}`,
  '',
  '=== window.__vnt3c.results（stats 对账 + coverage 单帧 + canopy 独立通道账）===',
  JSON.stringify(results, null, 2),
  '',
  `=== console 全量（${consoleEntries.length} 条）===`,
  ...(consoleEntries.length ? consoleEntries : ['（零输出——console 零错误零警告）']),
  '',
  `=== 判定 === console error/exception: ${errors.length} / console warning: ${warns.length}`,
];
writeFileSync(join(HERE, 'console-readout.txt'), lines.join('\n') + '\n', 'utf8');
console.log(lines.at(-1));
ws.close();
process.exit(0);
