// R-asset_shrub_pittosporum 编辑器页取证驱动（014.2 tools/cdp.mjs + t0142-visual.mjs
// 先例派生——裸 WebSocket）：__pittosporum 生产 DEV 句柄（speciesRegistry:1979 表驱动
// 挂载），blossom 距离扫描 4/8/12/16/25/41m（az35/el8 + freezeTime——家族统一基线；
// 高档静态 Mesh 无运行时换档 ⇒ 本扫描隔离 B4-F2 的光栅化侵蚀变量）+ default 对照
// 8/25m + 各距空帧（同机位卸载后）。金丝雀 = 主画布拓扑（最大 canvas 为主视口）。
// 用法：node tools/cdp-editor.mjs（假定 vite :5185 + Chrome CDP :9350 已起）
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const DEBUG_PORT = 9350;
const PAGE_URL = 'http://localhost:5185';
const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, '..');
mkdirSync(OUT, { recursive: true });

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
    if (msg.error) reject(new Error(msg.error.message)); else resolve(msg.result);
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
  new Promise((resolve, reject) => { const id = ++seq; pending.set(id, { resolve, reject }); ws.send(JSON.stringify({ id, method, params })); });
const evaluate = async (expression) => {
  const res = await send('Runtime.evaluate', { expression, returnByValue: true });
  if (res.exceptionDetails) throw new Error(`evaluate failed: ${expression.slice(0, 80)} → ${res.exceptionDetails.text}`);
  return res.result.value;
};

await send('Runtime.enable');
await send('Log.enable').catch(() => {});
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: PAGE_URL });

let ready = false;
for (let i = 0; i < 120; i++) {
  await new Promise((r) => setTimeout(r, 500));
  try { if ((await evaluate('typeof window.__pittosporum')) === 'object') { ready = true; break; } } catch { /* loading */ }
}
if (!ready) { writeFileSync(join(OUT, 'editor-data.json'), JSON.stringify({ error: 'TIMEOUT waiting __pittosporum', consoleEntries }, null, 1)); console.error('TIMEOUT'); process.exit(1); }

// ── 金丝雀：canvas 拓扑（三渲染器编辑器——最大 canvas = 主视口才可信结构化/截图面）──
const canary = await evaluate(`(() => {
  const cs = [...document.querySelectorAll('canvas')].map((c) => ({ w: c.clientWidth, h: c.clientHeight, x: c.offsetLeft, y: c.offsetTop }));
  const main = cs.slice().sort((a, b) => b.w * b.h - a.w * a.h)[0] || null;
  return { canvasCount: cs.length, canvases: cs, main, viewport: { w: innerWidth, h: innerHeight } };
})()`);
const canaryOk = canary.canvasCount >= 2 && canary.main && canary.main.w > 1000 && canary.main.w * canary.main.h > 4 * (canary.canvases.reduce((m, c) => Math.max(m, 0), 0) || 0);
console.log('CANARY', JSON.stringify(canary), 'mainIsViewport:', canaryOk);

const results = { canary, stats: {}, steps: [] };
const shot = async (name) => {
  const s = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(OUT, `${name}.png`), Buffer.from(s.data, 'base64'));
  console.log('captured', name);
};

// ── 距离扫描（blossom 高档静态——B4-F2 光栅化侵蚀隔离测量）──
for (const d of [4, 8, 12, 16, 25, 41]) {
  await evaluate(`window.__pittosporum.mount({ preset: 'blossom' })`);
  await evaluate(`window.__pittosporum.freezeTime()`);
  await evaluate(`window.__pittosporum.view({ distance: ${d}, azimuthDeg: 35, elevationDeg: 8 })`);
  await new Promise((r) => setTimeout(r, 1500));
  results.stats[`blossom-${d}m`] = await evaluate('window.__pittosporum.stats()');
  await shot(`blossom-${d}m`);
  await evaluate(`window.__pittosporum.unmount()`);
  await new Promise((r) => setTimeout(r, 1000));
  await shot(`empty-${d}m`); // 同机位卸载后（相机不动）
  results.steps.push(`blossom-${d}m`);
}
// ── default 对照（白支判据标定——default 白% 应 ≈ 0）──
for (const d of [8, 25]) {
  await evaluate(`window.__pittosporum.mount()`);
  await evaluate(`window.__pittosporum.freezeTime()`);
  await evaluate(`window.__pittosporum.view({ distance: ${d}, azimuthDeg: 35, elevationDeg: 8 })`);
  await new Promise((r) => setTimeout(r, 1500));
  results.stats[`default-${d}m`] = await evaluate('window.__pittosporum.stats()');
  await shot(`default-${d}m`);
  await evaluate(`window.__pittosporum.unmount()`);
  await new Promise((r) => setTimeout(r, 1000));
  results.steps.push(`default-${d}m`);
}

results.consoleTail = consoleEntries.slice(-20);
results.errorCount = consoleEntries.filter((l) => /\[console\.error\]|\[exception\]/i.test(l)).length;
writeFileSync(join(OUT, 'editor-data.json'), JSON.stringify(results, null, 1));
writeFileSync(join(OUT, 'console-readout.txt'), consoleEntries.join('\n') || '(empty)');
console.log('stats blossom-8m:', JSON.stringify(results.stats['blossom-8m']));
console.log('console entries', consoleEntries.length, 'errors', results.errorCount);
ws.close();
process.exit(0);
