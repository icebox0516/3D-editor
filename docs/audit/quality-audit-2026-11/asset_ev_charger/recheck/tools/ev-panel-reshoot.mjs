// T034 B9 批整改复检 · ev_charger 面板正对补拍（e02 place 掷骰旋Y 构图偏转——B9-F3 面板占比 47.9% 视觉对账需正对帧）
// 通道：共享 dev server :5175 + headless Chrome CDP :9356；页内 import build() 直建 Mesh（rotation.y=0，零掷骰）。
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const DEBUG_PORT = 9356;
const PAGE_URL = 'http://localhost:5175/';
const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_EV = join(HERE, '..', '..', '..', 'asset_ev_charger', 'recheck');
mkdirSync(OUT_EV, { recursive: true });

const res = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/new?about:blank`, { method: 'PUT' });
const tab = await res.json();
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let seq = 0;
const pending = new Map();
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(msg.error.message));
    else resolve(msg.result);
  }
};
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++seq;
  pending.set(id, { resolve, reject });
  ws.send(JSON.stringify({ id, method, params }));
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function js(expression) {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(`页内求值失败: ${r.exceptionDetails.text}`);
  return r.result.value;
}
await send('Runtime.enable');
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1600, height: 900, deviceScaleFactor: 1, mobile: false }).catch(() => {});
await send('Page.navigate', { url: PAGE_URL });
let booted = false;
for (let i = 0; i < 120; i++) {
  await sleep(500);
  try { booted = await js('!!(window.__envProbe)'); if (booted) break; } catch { /* loading */ }
}
if (!booted) throw new Error('app 未装配 DEV 句柄');

const topology = await js(`(() => {
  const main = document.querySelector('canvas.ed-viewport__canvas');
  const r = main.getBoundingClientRect();
  return { w: main.width, h: main.height, cssW: Math.round(r.width), cssH: Math.round(r.height), rect: { x: r.x, y: r.y } };
})()`);
if (!(topology.w === 972 && topology.h === 752)) throw new Error(`金丝雀失败：${topology.w}×${topology.h} ≠ 972×752`);
console.log(`[canary] PASS ${topology.w}×${topology.h} @ (${topology.rect.x},${topology.rect.y})`);

await js(`window.__envProbe.setPreset('day')`);
await sleep(1500);
const ok = await js(`(async () => {
  const THREE = await import('/node_modules/three/build/three.module.js');
  const mod = await import('/src/runtime/procedural/assets/asset_ev_charger.asset.ts');
  const b = mod.build();
  const m = new THREE.Mesh(b.geometry, b.material);
  m.rotation.y = 0; // 正对：面板位于 +Z 面（panel translate CAB.d/2 + 0.006）
  m.castShadow = m.receiveShadow = true;
  window.__envProbe.scene.add(m);
  window.__evMesh = m;
  return true;
})()`);
if (!ok) throw new Error('ev Mesh 组装失败');
await sleep(600);

await js(`window.__setCam = (azDeg, elDeg, dist, tx, ty, tz) => {
  const p = window.__envProbe;
  const az = (azDeg * Math.PI) / 180, el = (elDeg * Math.PI) / 180;
  p.camera.position.set(tx + dist * Math.cos(el) * Math.sin(az), ty + dist * Math.sin(el), tz + dist * Math.cos(el) * Math.cos(az));
  p.controls.target.set(tx, ty, tz);
  p.controls.update();
}; true`);

async function shot(name) {
  await sleep(350);
  const info = await js(`window.__envProbe.info()`);
  const r = await send('Page.captureScreenshot', {
    format: 'png',
    clip: { x: topology.rect.x, y: topology.rect.y, width: topology.cssW, height: topology.cssH, scale: 1 },
  });
  writeFileSync(join(OUT_EV, `${name}.png`), Buffer.from(r.data, 'base64'));
  console.log(`[shot] ${name} — calls=${info.render.calls} tris=${info.render.triangles}`);
  return info;
}

// e04：正对全身（az0 沿 +Z 正面，2.2m——柜体全高入画，面板占正面比例可测）
await js(`window.__setCam(0, 6, 2.2, 0, 0.7, 0)`);
await shot('e04-front-full');

// e05：正对面板近景（target y=0.96 面板中心，0.85m——面板细分：屏/刷卡区/指示灯带/急停）
await js(`window.__setCam(0, 2, 0.85, 0, 0.96, 0)`);
await shot('e05-panel-front-close');

await js(`(() => { window.__evMesh.geometry.dispose(); for (const m of window.__evMesh.material) m.dispose(); window.__envProbe.scene.remove(window.__evMesh); return true; })()`);
await send('Page.close').catch(() => {});
ws.close();
process.exit(0);
