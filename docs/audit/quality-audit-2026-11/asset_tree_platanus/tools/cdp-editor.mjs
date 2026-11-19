// R-asset_tree_platanus 果序形态取证驱动（B1-F1：现行果序〔球形+细梗+绿褐，c6204be〕
// 无存档帧——011.5/011.13 果序帧均为优化前黄褐横条形态）。编辑器产品页 __platanus
// 生产 DEV 句柄；基线 + 冠缘多方位 + 果序近帧 + 秋卡对照（果序跨卡不变）+ 空帧。
// 用法：node tools/cdp-editor.mjs（假定 vite :5188 + Chrome CDP :9356 已起）
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const DEBUG_PORT = 9356;
const PAGE_URL = 'http://localhost:5188';
const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, '..');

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
  try { if ((await evaluate('typeof window.__platanus')) === 'object') { ready = true; break; } } catch { /* loading */ }
}
if (!ready) { writeFileSync(join(OUT, 'editor-data.json'), JSON.stringify({ error: 'TIMEOUT waiting __platanus' }, null, 1)); console.error('TIMEOUT'); process.exit(1); }

const canary = await evaluate(`(() => {
  const cs = [...document.querySelectorAll('canvas')].map((c) => ({ w: c.clientWidth, h: c.clientHeight, x: c.offsetLeft, y: c.offsetTop }));
  const main = cs.slice().sort((a, b) => b.w * b.h - a.w * a.h)[0] || null;
  return { canvasCount: cs.length, canvases: cs, main, viewport: { w: innerWidth, h: innerHeight } };
})()`);
const canaryOk = canary.canvasCount >= 2 && canary.main && canary.main.w > 1000;
console.log('CANARY', JSON.stringify(canary), 'mainIsViewport:', canaryOk);

const results = { canary, stats: {}, steps: [] };
const shot = async (name) => {
  const s = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(OUT, `${name}.png`), Buffer.from(s.data, 'base64'));
  console.log('captured', name);
};
const mountView = async (opts, view, name, statKey) => {
  await evaluate(`window.__platanus.mount(${opts})`);
  await evaluate(`window.__platanus.freezeTime()`);
  await evaluate(`window.__platanus.view(${view})`);
  await new Promise((r) => setTimeout(r, 1500));
  if (statKey) results.stats[statKey] = await evaluate('window.__platanus.stats()');
  await shot(name);
  results.steps.push(name);
};

// 基线（家族统一 M25/35/8）
await mountView(`{}`, `{ distance: 25, azimuthDeg: 35, elevationDeg: 8 }`, 'baseline-25m', 'baseline');
// 冠缘三方位（低仰角近距——果球挂冠缘对天背景）
await mountView(`{}`, `{ distance: 11, azimuthDeg: 35, elevationDeg: 3 }`, 'crown-edge-11m-az35', 'edge35');
await mountView(`{}`, `{ distance: 11, azimuthDeg: 110, elevationDeg: 3 }`, 'crown-edge-11m-az110');
await mountView(`{}`, `{ distance: 11, azimuthDeg: 245, elevationDeg: 3 }`, 'crown-edge-11m-az245');
// 果序近帧（更近——果球 + 细梗 + 叶幕下悬挂读向）
await mountView(`{}`, `{ distance: 6, azimuthDeg: 35, elevationDeg: 0 }`, 'fruit-near-6m');
await mountView(`{}`, `{ distance: 4, azimuthDeg: 90, elevationDeg: 5 }`, 'fruit-near-4m');
// 秋卡对照（果序跨卡不变——同机位差分可剥离叶色变量看果）
await mountView(`{ preset: 'autumn' }`, `{ distance: 11, azimuthDeg: 35, elevationDeg: 3 }`, 'autumn-crown-11m-az35');
// 空参照（冠缘主机位）
await evaluate(`window.__platanus.unmount()`);
await new Promise((r) => setTimeout(r, 1000));
await shot('empty-11m-az35');

results.errorCount = consoleEntries.filter((l) => /\[console\.error\]|\[exception\]/i.test(l)).length;
writeFileSync(join(OUT, 'editor-data.json'), JSON.stringify(results, null, 1));
writeFileSync(join(OUT, 'console-readout.txt'), consoleEntries.join('\n') || '(empty)');
console.log('stats baseline:', JSON.stringify(results.stats.baseline));
console.log('console entries', consoleEntries.length, 'errors', results.errorCount);
ws.close();
process.exit(0);
