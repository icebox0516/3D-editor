// R-asset_tree_platanus-1 整改复检驱动（复检版——与 ../tools/cdp-editor.mjs 同法同机位：
// 产品页 __platanus 句柄 + freezeTime + 同等待时序；新增 slots 账目 + 裸判页冠下仰视两帧
// 〔负仰角在产品页被 controls clamp 至水平——011.5 记档，冠下仰视走裸判页通道同审计原法〕）。
// 端口避让：vite :5191 + Chrome CDP :9361（并行会话 5173/5175/5180 未触碰）。
// 用法：node tools/shoot.mjs（假定 vite :5191 + Chrome CDP :9361 已起）
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const DEBUG_PORT = 9361;
const PAGE_URL = 'http://localhost:5191';
const BARE_URL = 'http://localhost:5191/docs/audit/quality-audit-2026-11/asset_tree_platanus/tools/bare-page.html';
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
  const main = cs.slice().sort((a, b) => b.w * b.h - a.w * b.h)[0] || null;
  const r = main ? document.querySelector('canvas.ed-viewport__canvas')?.getBoundingClientRect() : null;
  return { canvasCount: cs.length, canvases: cs, main, viewport: { w: innerWidth, h: innerHeight }, rect: r ? { x: r.x, y: r.y, w: r.width, h: r.height } : null };
})()`);
const canaryOk = canary.canvasCount >= 2 && canary.main && canary.main.w > 1000;
console.log('CANARY', JSON.stringify(canary), 'mainIsViewport:', canaryOk);

const results = { canary, canaryOk, stats: {}, steps: [] };
const rect = canary.rect;
const shot = async (name) => {
  const s = await send('Page.captureScreenshot', { format: 'png', clip: { x: rect.x, y: rect.y, width: rect.w, height: rect.h, scale: 1 } });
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

// 与原审计逐位同机位（整改前后唯一变量 = 果序冠缘承重加权）
await mountView(`{}`, `{ distance: 25, azimuthDeg: 35, elevationDeg: 8 }`, 'baseline-25m', 'baseline');
await mountView(`{}`, `{ distance: 11, azimuthDeg: 35, elevationDeg: 3 }`, 'crown-edge-11m-az35', 'edge35');
await mountView(`{}`, `{ distance: 11, azimuthDeg: 110, elevationDeg: 3 }`, 'crown-edge-11m-az110');
await mountView(`{}`, `{ distance: 11, azimuthDeg: 245, elevationDeg: 3 }`, 'crown-edge-11m-az245');
await mountView(`{}`, `{ distance: 6, azimuthDeg: 35, elevationDeg: 0 }`, 'fruit-near-6m');
await mountView(`{}`, `{ distance: 4, azimuthDeg: 90, elevationDeg: 5 }`, 'fruit-near-4m');
await mountView(`{ preset: 'autumn' }`, `{ distance: 11, azimuthDeg: 35, elevationDeg: 3 }`, 'autumn-crown-11m-az35');
// 空参照（冠缘主机位）
await evaluate(`window.__platanus.unmount()`);
await new Promise((r) => setTimeout(r, 1000));
await shot('empty-11m-az35');

// 8 槽账目复核（整改摘要声明带 26518–27298——mountSlots stats 不拍特写，只拍全景一帧）
await evaluate(`window.__platanus.mountSlots()`);
await evaluate(`window.__platanus.freezeTime()`);
await evaluate(`window.__platanus.viewSlots()`);
await new Promise((r) => setTimeout(r, 1500));
results.stats.slots = await evaluate('window.__platanus.stats()');
await shot('slots-42m');
await evaluate(`window.__platanus.unmount()`);
await new Promise((r) => setTimeout(r, 500));

// 裸判页：冠下仰视双帧（产品页负仰角被 clamp——同审计原法走 bare-page；页面自建场景读当前代码）
await send('Page.navigate', { url: BARE_URL });
let bareReady = false;
for (let i = 0; i < 40; i++) {
  await new Promise((r) => setTimeout(r, 500));
  try { if ((await evaluate('!!(window.__plBare && window.__plBare.ready)')) === true) { bareReady = true; break; } } catch { /* loading */ }
}
if (bareReady) {
  const bareRect = await evaluate(`(() => { const r = document.querySelector('canvas').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; })()`);
  const bareShot = async (name) => {
    const s = await send('Page.captureScreenshot', { format: 'png', clip: { x: bareRect.x, y: bareRect.y, width: bareRect.w, height: bareRect.h, scale: 1 } });
    writeFileSync(join(OUT, `${name}.png`), Buffer.from(s.data, 'base64'));
    console.log('captured', name);
  };
  results.bareCanary = await evaluate('window.__plBare.canary');
  await evaluate(`window.__plBare.setView('under-canopy', true)`);
  await new Promise((r) => setTimeout(r, 300));
  await bareShot('under-canopy-leaf');
  await evaluate(`window.__plBare.setView('under-canopy', false)`);
  await new Promise((r) => setTimeout(r, 300));
  await bareShot('under-canopy-bare');
  await evaluate(`window.__plBare.setView('bare-11m-az35', false)`);
  await new Promise((r) => setTimeout(r, 300));
  await bareShot('bare-11m-az35');
  results.steps.push('bare-page: under-canopy-leaf / under-canopy-bare / bare-11m-az35');
} else {
  results.bareError = 'TIMEOUT waiting __plBare';
}

results.errorCount = consoleEntries.filter((l) => /\[console\.error\]|\[exception\]/i.test(l)).length;
writeFileSync(join(OUT, 'editor-data.json'), JSON.stringify(results, null, 1));
writeFileSync(join(OUT, 'console-readout.txt'), consoleEntries.join('\n') || '(empty)');
console.log('stats baseline:', JSON.stringify(results.stats.baseline));
console.log('stats slots bark per slot:', JSON.stringify(results.stats.slots?.slots?.map((s) => s.barkTriangles)));
console.log('console entries', consoleEntries.length, 'errors', results.errorCount);
ws.close();
process.exit(0);
