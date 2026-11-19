// R-asset_bamboo_ventricosa CDP 取证驱动（030.5 _step3c/cdp-capture.mjs 裸 WebSocket
// 先例派生）：金丝雀（canvas 拓扑 = 单 canvas 全视口 1920×1080 才可信）→ 逐帧
// __vntAudit.step() → Page.captureScreenshot 落盘 → timings() → results 落盘。
// 用法：node cdp-audit.mjs（假定 vite :5183 与 chrome CDP :9346 已起）
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, '..');
const DEBUG_PORT = 9346;
const PAGE_URL = 'http://localhost:5183/docs/audit/quality-audit-2026-11/asset_bamboo_ventricosa/tools/audit.html';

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
await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: PAGE_URL });
for (let i = 0; i < 60; i++) {
  await new Promise((r) => setTimeout(r, 500));
  try {
    const res = await send('Runtime.evaluate', { expression: 'window.__vntAudit?.ready ?? false', returnByValue: true });
    if (res.result.value) break;
  } catch { /* loading */ }
}

// ── 金丝雀：canvas 拓扑（单 canvas ≈ 全视口 1920×1080 才可信）──
const canary = (await send('Runtime.evaluate', { expression: 'window.__vntAudit.canary()', returnByValue: true })).result.value;
console.log('CANARY', JSON.stringify(canary));
const canaryOk = canary.canvasCount === 1
  && canary.canvasRect.w === 1920 && canary.canvasRect.h === 1080
  && canary.drawingBufferSize.w === 1920 && canary.drawingBufferSize.h === 1080;
console.log('CANARY_OK', canaryOk);
if (!canaryOk) {
  consoleEntries.push(`[audit] CANARY FAIL: ${JSON.stringify(canary)} —— 结构化数据弃用口径`);
}

// ── 逐帧 step → 截图（渲染稳定等待）──
const frames = [];
for (;;) {
  const r = await send('Runtime.evaluate', { expression: 'window.__vntAudit.step()', returnByValue: true });
  const name = r.result.value;
  if (!name) break;
  await new Promise((r2) => setTimeout(r2, 700));
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(OUT, `${name}.png`), Buffer.from(shot.data, 'base64'));
  frames.push(name);
  console.log('captured', name);
}

// ── 构建耗时 + results 落盘 ──
const timings = (await send('Runtime.evaluate', { expression: 'window.__vntAudit.timings()', returnByValue: true })).result.value;
const results = (await send('Runtime.evaluate', { expression: 'window.__vntAudit.results', returnByValue: true })).result.value;
results.timings = timings;
writeFileSync(join(OUT, 'forensics-data.json'), JSON.stringify({ canary, canaryOk, timings, ...results }, null, 1));
writeFileSync(join(OUT, 'console-readout.txt'), consoleEntries.join('\n') || '(empty)');
console.log('TIMINGS', JSON.stringify(timings));
console.log('frames', frames.length, 'console entries', consoleEntries.length);
ws.close();
process.exit(0);
