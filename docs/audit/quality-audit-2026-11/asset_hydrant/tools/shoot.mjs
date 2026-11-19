// T034 资产质量审计 · asset_hydrant 渲染取证驱动（沿 trashbin 同款通道——app 实拍路径）
// 通道：vite dev :5175 + headless Chrome for Testing :9340（--enable-unsafe-swiftshader）。
// 出帧：3m 基线 / 栓身红漆近景两方位（缘磨损主证面）/ 双栓口剪影侧视 / 铸铁底座近景 /
//      注入 A/B 对照（同机位同几何仅差注入）/ 变体行 / hydrant 散布场；
//      数据：renderer.info 逐帧 + build() 耗时（页内 import 实测）+ canvas 拓扑 + console 全量。
// 用法：node shoot.mjs（假定 vite :5175 与 chrome :9340 已起）
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const DEBUG_PORT = 9340;
const PAGE_URL = 'http://localhost:5175/';
const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(HERE, '..');
mkdirSync(OUT_DIR, { recursive: true });

async function getWsUrl() {
  const res = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/new?about:blank`, { method: 'PUT' });
  const tab = await res.json();
  return tab.webSocketDebuggerUrl;
}

const wsUrl = await getWsUrl();
const ws = new WebSocket(wsUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let seq = 0;
const pending = new Map();
const notifications = [];
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(msg.error.message));
    else resolve(msg.result);
  } else if (msg.method === 'Runtime.consoleAPICalled') {
    const { type, args } = msg.params;
    notifications.push(`[console.${type}] ${args.map((a) => a.value ?? a.description ?? JSON.stringify(a.preview?.properties ?? a)).join(' ')}`);
  } else if (msg.method === 'Log.entryAdded') {
    const e = msg.params.entry;
    notifications.push(`[log.${e.level}] ${e.source} ${e.text}`);
  } else if (msg.method === 'Runtime.exceptionThrown') {
    const d = msg.params.exceptionDetails;
    notifications.push(`[exception] ${d.text} ${d.exception?.description ?? ''}`);
  }
};
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++seq;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function js(expression) {
  const res = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (res.exceptionDetails) throw new Error(`页内求值失败: ${res.exceptionDetails.text} ${res.exceptionDetails.exception?.description ?? ''}`);
  return res.result.value;
}

await send('Runtime.enable');
await send('Log.enable').catch(() => {});
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1600, height: 900, deviceScaleFactor: 1, mobile: false }).catch(() => {});

const data = { page: PAGE_URL, date: new Date().toISOString(), frames: [], buildTiming: null, canvasTopology: null, envInfo: null, scatterStats: null, headlessFps: null };

await send('Page.navigate', { url: PAGE_URL });

let booted = false;
for (let i = 0; i < 120; i++) {
  await sleep(500);
  try {
    booted = await js('!!(window.__tree3aPerf && window.__envProbe && window.__scatterSmoke)');
    if (booted) break;
  } catch { /* 页面加载中 */ }
}
if (!booted) throw new Error('app 未在 60s 内装配 DEV 句柄');

data.canvasTopology = await js(`(() => {
  const main = document.querySelector('canvas.ed-viewport__canvas');
  const all = [...document.querySelectorAll('canvas')].map((c) => {
    const r = c.getBoundingClientRect();
    return { cls: c.className || '(anon)', w: c.width, h: c.height, cssW: Math.round(r.width), cssH: Math.round(r.height) };
  });
  const r = main.getBoundingClientRect();
  return { main: { w: main.width, h: main.height, cssW: Math.round(r.width), cssH: Math.round(r.height), rect: { x: r.x, y: r.y } }, all };
})()`);

await js(`window.__envProbe.setPreset('day')`);
await sleep(1500);
data.envInfo = await js(`window.__envProbe.info()`);

await js(`window.__setCam = (azDeg, elDeg, dist, tx, ty, tz) => {
  const p = window.__envProbe;
  const az = (azDeg * Math.PI) / 180, el = (elDeg * Math.PI) / 180;
  p.camera.position.set(tx + dist * Math.cos(el) * Math.sin(az), ty + dist * Math.sin(el), tz + dist * Math.cos(el) * Math.cos(az));
  p.controls.target.set(tx, ty, tz);
  p.controls.update();
}; true`);

data.buildTiming = await js(`(async () => {
  const mod = await import('/src/runtime/procedural/assets/hydrant.asset.ts');
  const times = [];
  for (let i = 0; i < 12; i++) {
    const t0 = performance.now();
    const b = mod.build();
    const t1 = performance.now();
    times.push(+(t1 - t0).toFixed(3));
    b.geometry.dispose();
    for (const m of b.material) m.dispose();
  }
  const sorted = [...times].sort((a, b) => a - b);
  return { timesMs: times, min: sorted[0], median: sorted[6], mean: +(times.reduce((a, b) => a + b, 0) / times.length).toFixed(3) };
})()`);

const canvasRect = data.canvasTopology.main.rect;
async function shot(name, note) {
  await sleep(350);
  const info = await js(`window.__envProbe.info()`);
  const shotRes = await send('Page.captureScreenshot', {
    format: 'png',
    clip: { x: canvasRect.x, y: canvasRect.y, width: data.canvasTopology.main.cssW, height: data.canvasTopology.main.cssH, scale: 1 },
  });
  const file = join(OUT_DIR, `${name}.png`);
  writeFileSync(file, Buffer.from(shotRes.data, 'base64'));
  data.frames.push({ name, note, rendererInfo: info, file: `${name}.png` });
  console.log(`[shot] ${name} — calls=${info.render.calls} tris=${info.render.triangles} programs=${info.programs}`);
}

// ── 第一组：单实例近景（真实命令管线放置 → InstancedAssetPool 消费，seed=7）──
const placed = await js(`window.__tree3aPerf.place({ assetId: 'asset_hydrant', count: 1, seedBase: 7 })`);
if (!placed) throw new Error('__tree3aPerf.place(asset_hydrant) 返回 false');
await sleep(600);

await js(`window.__setCam(30, 10, 2.6, 0, 0.38, 0)`);
await shot('01-baseline-3m', '单实例 2.6m 基线（身份/比例/落地位——消火栓五件剪影：锥台座+栓身+双凸筋+顶球帽+双栓口）');

await js(`window.__setCam(105, 6, 0.72, 0, 0.42, 0)`);
await shot('02-body-close-a', '栓身红漆近景 A（az105——v 缘破碎磨损露暗金属 + 漆面细颗粒 + 凸筋环带）');

await js(`window.__setCam(215, 6, 0.72, 0, 0.42, 0)`);
await shot('03-body-close-b', '栓身红漆近景 B（az215 逆向光——磨损带金属度抬升的双向读向承证）');

await js(`window.__setCam(0, 4, 0.85, 0, 0.44, 0)`);
await shot('04-outlet-silhouette', '双栓口剪影（az0 沿 Z 轴正视——两侧横伸栓口左右对称展开，宽度 0.38m vs 栓身 0.176m 剪影比）');

await js(`window.__setCam(40, 2, 0.55, 0, 0.09, 0)`);
await shot('05-base-close', '铸铁底座近景（cast-iron：粗砂高频颗粒调糙 + 低频浇铸色斑）');

// ── 第二组：注入 A/B（同机位同几何，仅差 onBeforeCompile 注入；页内二级 three import 走 /node_modules 静态路径）──
await js(`window.__tree3aPerf.clear()`);
const abOk = await js(`(async () => {
  const THREE = await import('/node_modules/three/build/three.module.js');
  const mod = await import('/src/runtime/procedural/assets/hydrant.asset.ts');
  const real = mod.build();
  const plainGeo = real.geometry.clone();
  const plainMats = real.material.map((m) => new THREE.MeshStandardMaterial({ color: m.color.clone(), metalness: m.metalness, roughness: m.roughness }));
  const a = new THREE.Mesh(real.geometry, real.material);
  a.position.set(0, 0.03, 0);
  const b = new THREE.Mesh(plainGeo, plainMats);
  b.position.set(0, 0.03, 0);
  a.castShadow = a.receiveShadow = b.castShadow = b.receiveShadow = true;
  window.__envProbe.scene.add(a);
  window.__envProbe.scene.add(b);
  window.__ab = { a, b };
  return true;
})()`);
if (!abOk) throw new Error('A/B 对照组装失败');
await sleep(600);
await js(`window.__setCam(15, 10, 2.4, 0, 0.4, 0)`);
await js(`window.__ab.b.visible = false`);
await shot('06-ab-injected', 'A/B——注入版独拍（原点位，差分基准帧）');
await js(`window.__ab.a.visible = false; window.__ab.b.visible = true`);
await shot('07-ab-plain', 'A/B——剥离注入版独拍（同点位同机位同几何——差分帧）');
await js(`window.__ab.a.visible = true; window.__ab.a.position.x = -0.55; window.__ab.b.position.x = 0.55`);
await js(`window.__setCam(15, 10, 3.2, 0, 0.4, 0)`);
await shot('08-ab-pair', 'A/B 并排（左注入 ∥ 右剥离——肉眼对照）');

// ── 第三组：变体行（8 实例 jitter——scaleJitter 0.05 / rotationJitter 180° / hueJitter 5°）──
await js(`(() => { window.__ab.a.visible = false; window.__ab.b.visible = false; window.__ab.a.geometry.dispose(); window.__ab.b.geometry.dispose(); for (const m of [...window.__ab.a.material, ...window.__ab.b.material]) m.dispose(); return true; })()`);
const placedRow = await js(`window.__tree3aPerf.place({ assetId: 'asset_hydrant', count: 8, spacing: 1.0, seedBase: 100 })`);
if (!placedRow) throw new Error('变体行 place 失败');
await sleep(600);
await js(`window.__setCam(15, 8, 5.0, 0, 0.4, 0)`);
await shot('09-variants-row', '8 实例变体行（per-seed 掷骰：缩放/旋Y/色相微差——双栓口朝向随旋Y 各异）');

// ── 第四组：散布场（自定义 params——hydrant 单资产 60×45m density 0.05）──
await js(`window.__tree3aPerf.clear()`);
await js(`window.__scatterSmoke.scatter({ params: {
  polygon: [ { x: -30, y: -22.5 }, { x: 30, y: -22.5 }, { x: 30, y: 22.5 }, { x: -30, y: 22.5 } ],
  densityPerM2: 0.05,
  assets: [{ assetId: 'asset_hydrant', weight: 1 }],
  seed: 20261116,
  scaleRange: { min: 0.85, max: 1.15 },
} })`);
await sleep(1200);
await js(`window.__setCam(35, 16, 30, 0, 0.4, 0)`);
await shot('10-scatter-field', '散布场（产品散布管线 hydrant 单资产中距批量消费语境）');
data.scatterStats = await js(`window.__scatterSmoke.stats()`);
data.headlessFps = await js(`window.__tree3aPerf.sampleFrames(3000)`); // headless 口径只记录

await js(`window.__scatterSmoke.clear()`);
await sleep(400);
const clearedInfo = await js(`window.__envProbe.info()`);

const errors = notifications.filter((l) => /\[console\.error\]|\[log\.(error|warning)\]|\[exception\]/i.test(l));
const warns = notifications.filter((l) => /\[console\.warn|\[console\.warning\]/i.test(l));
const lines = [];
lines.push('=== T034 资产质量审计 · asset_hydrant 渲染取证（vite :5175 + headless Chrome CDP :9340，app 实拍路径）===');
lines.push(`date: ${data.date}`);
lines.push(`canvas 拓扑: ${JSON.stringify(data.canvasTopology)}`);
lines.push(`env(day) info: ${JSON.stringify(data.envInfo)}`);
lines.push(`build() 耗时: ${JSON.stringify(data.buildTiming)}`);
lines.push(`清场后 info: ${JSON.stringify(clearedInfo)}`);
lines.push(`scatter stats: ${JSON.stringify(data.scatterStats)}`);
lines.push(`headless FPS(软件渲染口径,只记录): ${JSON.stringify(data.headlessFps)}`);
lines.push('');
lines.push(`=== 逐帧 renderer.info ===`);
for (const f of data.frames) lines.push(`${f.file}: calls=${f.rendererInfo.render.calls} tris=${f.rendererInfo.render.triangles} points=${f.rendererInfo.render.points} lines=${f.rendererInfo.render.lines} geometries=${f.rendererInfo.memory.geometries} textures=${f.rendererInfo.memory.textures} programs=${f.rendererInfo.programs}`);
lines.push('');
lines.push(`=== console 全量（${notifications.length} 条）===`);
lines.push(...(notifications.length ? notifications : ['（零输出）']));
lines.push('');
lines.push(`=== 判定 === console error/exception: ${errors.length} 条 / console warning: ${warns.length} 条`);
writeFileSync(join(OUT_DIR, 'forensics-data.json'), JSON.stringify(data, null, 2), 'utf8');
writeFileSync(join(OUT_DIR, 'console-readout.txt'), `${lines.join('\n')}\n`, 'utf8');
console.log(lines.join('\n'));

await send('Page.close').catch(() => {});
ws.close();
process.exit(errors.length > 0 ? 2 : 0);
