// T034 B9 批整改复检 · hydrant(R-asset_hydrant-2 磨损幅度 +30%) + ev_charger(B9-F3 文档闭合外观无回归)
// 通道：共享项目 dev server :5175（沿 hydrant/trashbin 取证先例，本会话未新起 vite）
//      + headless Chrome for Testing 151 CDP :9356（本会话自起，--enable-unsafe-swiftshader，端口避让并行会话）。
// 出帧：hydrant r01 基线 / r02/03 红漆近景双方位 / r06/07 注入 A/B 差分对 / r08 A/B 并排 / r10 散布场；
//      ev_charger e01 基线 / e02 操作面板正面近景 / e03 散布场（mergePartsByMaterial 后组段账 + 外观）。
// 数据：canvas 拓扑（金丝雀）+ renderer.info 逐帧 + build() 耗时 + scatter stats + console 全量。
// 用法：node recheck-shoot.mjs（假定 :5175 dev server 与 :9356 chrome 已起）
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const DEBUG_PORT = 9356;
const PAGE_URL = 'http://localhost:5175/';
const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_HYD = join(HERE, '..');
const OUT_EV = join(HERE, '..', '..', '..', 'asset_ev_charger', 'recheck');
mkdirSync(OUT_HYD, { recursive: true });
mkdirSync(OUT_EV, { recursive: true });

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

const data = {
  page: PAGE_URL,
  date: new Date().toISOString(),
  recheckTarget: 'R-asset_hydrant-2（paint-edge-worn 三幅度 +30%：0.45→0.58 / 0.28→0.36 / 0.10→0.13）+ B9-F3（ev_charger 面板占比头注对账 47.9%，几何零改动）+ C-2 mergePartsByMaterial 组段压缩（working tree 在位，视觉零变化声明验证）',
  hydrantFrames: [], evFrames: [], buildTimingHydrant: null, buildTimingEv: null,
  canvasTopology: null, envInfo: null, scatterStatsHydrant: null, scatterStatsEv: null,
};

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

// 金丝雀：三渲染器拓扑，主视口 972×752 @ (308,66) 与原审计帧同源才可信
data.canvasTopology = await js(`(() => {
  const main = document.querySelector('canvas.ed-viewport__canvas');
  const all = [...document.querySelectorAll('canvas')].map((c) => {
    const r = c.getBoundingClientRect();
    return { cls: c.className || '(anon)', w: c.width, h: c.height, cssW: Math.round(r.width), cssH: Math.round(r.height) };
  });
  const r = main.getBoundingClientRect();
  return { main: { w: main.width, h: main.height, cssW: Math.round(r.width), cssH: Math.round(r.height), rect: { x: r.x, y: r.y } }, all };
})()`);
const ct = data.canvasTopology.main;
if (!(ct.w === 972 && ct.h === 752)) throw new Error(`金丝雀失败：主视口 ${ct.w}×${ct.h} ≠ 972×752（错绑即弃用）`);
console.log(`[canary] PASS 主视口 ${ct.w}×${ct.h} @ (${ct.rect.x},${ct.rect.y}) / 三 canvas: ${data.canvasTopology.all.map((c) => `${c.cls}=${c.w}x${c.h}`).join(' ')}`);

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

data.buildTimingHydrant = await js(`(async () => {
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
  return { timesMs: times, min: sorted[0], median: sorted[6], mean: +(times.reduce((a, b) => a + b, 0) / times.length).toFixed(3), materialSlots: mod.build().material.length };
})()`);
data.buildTimingEv = await js(`(async () => {
  const mod = await import('/src/runtime/procedural/assets/asset_ev_charger.asset.ts');
  const times = [];
  let groups = 0, slots = 0;
  for (let i = 0; i < 12; i++) {
    const t0 = performance.now();
    const b = mod.build();
    const t1 = performance.now();
    times.push(+(t1 - t0).toFixed(3));
    groups = b.geometry.groups.length; slots = b.material.length;
    b.geometry.dispose();
    for (const m of b.material) m.dispose();
  }
  const sorted = [...times].sort((a, b) => a - b);
  return { timesMs: times, min: sorted[0], median: sorted[6], mean: +(times.reduce((a, b) => a + b, 0) / times.length).toFixed(3), materialSlots: slots, geometryGroups: groups };
})()`);
console.log(`[build] hydrant slots=${data.buildTimingHydrant.materialSlots} / ev_charger slots=${data.buildTimingEv.materialSlots} groups=${data.buildTimingEv.geometryGroups} (mergePartsByMaterial 组段账)`);

const canvasRect = data.canvasTopology.main.rect;
async function shot(outDir, framesArr, name, note) {
  await sleep(350);
  const info = await js(`window.__envProbe.info()`);
  const shotRes = await send('Page.captureScreenshot', {
    format: 'png',
    clip: { x: canvasRect.x, y: canvasRect.y, width: ct.cssW, height: ct.cssH, scale: 1 },
  });
  const file = join(outDir, `${name}.png`);
  writeFileSync(file, Buffer.from(shotRes.data, 'base64'));
  framesArr.push({ name, note, rendererInfo: info, file: `${name}.png` });
  console.log(`[shot] ${name} — calls=${info.render.calls} tris=${info.render.triangles} programs=${info.programs}`);
}

// ── 第一组：hydrant 单实例近景（真实命令管线 place → InstancedAssetPool，seed=7 与原审计一致）──
const placed = await js(`window.__tree3aPerf.place({ assetId: 'asset_hydrant', count: 1, seedBase: 7 })`);
if (!placed) throw new Error('__tree3aPerf.place(asset_hydrant) 返回 false');
await sleep(600);

await js(`window.__setCam(30, 10, 2.6, 0, 0.38, 0)`);
await shot(OUT_HYD, data.hydrantFrames, 'r01-baseline-3m', '单实例 2.6m 基线（整改后回归帧——五件剪影/比例/落地应与原审计 01 逐位同构）');

await js(`window.__setCam(105, 6, 0.72, 0, 0.42, 0)`);
await shot(OUT_HYD, data.hydrantFrames, 'r02-body-close-a', '栓身红漆近景 A（az105——磨损幅度 +30% 后观感：暗金属斑驳应更可辨）');

await js(`window.__setCam(215, 6, 0.72, 0, 0.42, 0)`);
await shot(OUT_HYD, data.hydrantFrames, 'r03-body-close-b', '栓身红漆近景 B（az215 逆向光——幅度上调后「无大面积剥落」范围控制保持承证帧）');

// ── 第二组：注入 A/B（同机位同几何仅差注入——幅度量化基准对）──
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
await shot(OUT_HYD, data.hydrantFrames, 'r06-ab-injected', 'A/B——注入版独拍（原点位，差分基准帧；幅度 +30% 后暗化/金属度/糙度联合应增大 vs 原审计 06）');
await js(`window.__ab.a.visible = false; window.__ab.b.visible = true`);
await shot(OUT_HYD, data.hydrantFrames, 'r07-ab-plain', 'A/B——剥离注入版独拍（同点位同机位同几何——差分帧）');
await js(`window.__ab.a.visible = true; window.__ab.a.position.x = -0.55; window.__ab.b.position.x = 0.55`);
await js(`window.__setCam(15, 10, 3.2, 0, 0.4, 0)`);
await shot(OUT_HYD, data.hydrantFrames, 'r08-ab-pair', 'A/B 并排（左注入 ∥ 右剥离——肉眼对照：幅度上调后差异可辨性）');

// ── 第三组：hydrant 散布场（mergePartsByMaterial 后批量消费 + draw call 账）──
await js(`(() => { window.__ab.a.visible = false; window.__ab.b.visible = false; window.__ab.a.geometry.dispose(); window.__ab.b.geometry.dispose(); for (const m of [...window.__ab.a.material, ...window.__ab.b.material]) m.dispose(); return true; })()`);
await js(`window.__scatterSmoke.scatter({ params: {
  polygon: [ { x: -30, y: -22.5 }, { x: 30, y: -22.5 }, { x: 30, y: 22.5 }, { x: -30, y: 22.5 } ],
  densityPerM2: 0.05,
  assets: [{ assetId: 'asset_hydrant', weight: 1 }],
  seed: 20261116,
  scaleRange: { min: 0.85, max: 1.15 },
} })`);
await sleep(1200);
await js(`window.__setCam(35, 16, 30, 0, 0.4, 0)`);
await shot(OUT_HYD, data.hydrantFrames, 'r10-scatter-field', '散布场（产品散布管线中距批量消费——C-2 组段压缩后 134 实例 4 chunk draw call 账）');
data.scatterStatsHydrant = await js(`window.__scatterSmoke.stats()`);
await js(`window.__scatterSmoke.clear()`);
await sleep(400);

// ── 第四组：ev_charger（B9-F3 文档闭合——几何零改动外观无回归 + mergePartsByMaterial 组段账）──
const placedEv = await js(`window.__tree3aPerf.place({ assetId: 'asset_ev_charger', count: 1, seedBase: 7 })`);
if (!placedEv) throw new Error('__tree3aPerf.place(asset_ev_charger) 返回 false');
await sleep(600);

await js(`window.__setCam(25, 8, 3.0, 0, 0.7, 0)`);
await shot(OUT_EV, data.evFrames, 'e01-baseline-3m', '单实例 3m 基线（B9-F3 只改头注/行内注释不动几何——外观应与整改前逐位同构：柜体/面板/枪/缆五件组）');

await js(`window.__setCam(0, 4, 1.1, 0, 0.96, 0)`);
await shot(OUT_EV, data.evFrames, 'e02-panel-close', '操作面板正面近景（面板 280×780 实测占正面 47.9% 对账帧——B9-F3 记档值视觉复核）');

await js(`window.__tree3aPerf.clear()`);
await js(`window.__scatterSmoke.scatter({ params: {
  polygon: [ { x: -30, y: -22.5 }, { x: 30, y: -22.5 }, { x: 30, y: 22.5 }, { x: -30, y: 22.5 } ],
  densityPerM2: 0.05,
  assets: [{ assetId: 'asset_ev_charger', weight: 1 }],
  seed: 20261116,
  scaleRange: { min: 0.85, max: 1.15 },
} })`);
await sleep(1200);
await js(`window.__setCam(35, 16, 30, 0, 0.7, 0)`);
await shot(OUT_EV, data.evFrames, 'e03-scatter-field', '散布场（中距批量消费——组段压缩后批量 draw call 账）');
data.scatterStatsEv = await js(`window.__scatterSmoke.stats()`);
await js(`window.__scatterSmoke.clear()`);
await sleep(400);

const clearedInfo = await js(`window.__envProbe.info()`);

const errors = notifications.filter((l) => /\[console\.error\]|\[log\.(error|warning)\]|\[exception\]/i.test(l));
const warns = notifications.filter((l) => /\[console\.warn|\[console\.warning\]/i.test(l));
const lines = [];
lines.push('=== T034 B9 批整改复检出图（vite :5175 共享 dev server + headless Chrome CDP :9356，app 实拍路径）===');
lines.push(`date: ${data.date}`);
lines.push(`recheckTarget: ${data.recheckTarget}`);
lines.push(`canvas 拓扑(金丝雀 PASS 972×752): ${JSON.stringify(data.canvasTopology)}`);
lines.push(`env(day) info: ${JSON.stringify(data.envInfo)}`);
lines.push(`build() hydrant: ${JSON.stringify(data.buildTimingHydrant)}`);
lines.push(`build() ev_charger: ${JSON.stringify(data.buildTimingEv)}`);
lines.push(`清场后 info: ${JSON.stringify(clearedInfo)}`);
lines.push(`scatter stats hydrant: ${JSON.stringify(data.scatterStatsHydrant)}`);
lines.push(`scatter stats ev: ${JSON.stringify(data.scatterStatsEv)}`);
lines.push('');
lines.push(`=== 逐帧 renderer.info ===`);
for (const f of [...data.hydrantFrames, ...data.evFrames]) lines.push(`${f.file}: calls=${f.rendererInfo.render.calls} tris=${f.rendererInfo.render.triangles} points=${f.rendererInfo.render.points} lines=${f.rendererInfo.render.lines} geometries=${f.rendererInfo.memory.geometries} textures=${f.rendererInfo.memory.textures} programs=${f.rendererInfo.programs}`);
lines.push('');
lines.push(`=== console 全量（${notifications.length} 条）===`);
lines.push(...(notifications.length ? notifications : ['（零输出）']));
lines.push('');
lines.push(`=== 判定 === console error/exception: ${errors.length} 条 / console warning: ${warns.length} 条`);
writeFileSync(join(OUT_HYD, 'recheck-data.json'), JSON.stringify(data, null, 2), 'utf8');
writeFileSync(join(OUT_HYD, 'console-recheck.txt'), `${lines.join('\n')}\n`, 'utf8');
console.log(lines.join('\n'));

await send('Page.close').catch(() => {});
ws.close();
process.exit(errors.length > 0 ? 2 : 0);
