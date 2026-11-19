// T034 质量审计 · asset_shrub_cercis 疑点 B4-F2 渲染取证驱动（app 实拍路径——
// hydrant shoot.mjs 同法派生；与 014.9 同源通道〔__cercis 产品句柄 + day 固定
// 灯光 + freezeTime〕，coverage 量化复用 014.9/tools/coverage-cercis.mjs 同口径）。
// 疑点：干生束卡花域（坡宽 0.03 软场 cercisMaterials.ts:583 + alphaTest 0.5 :851
// 无 fat 补偿）在产品观距带是否出现 alphaTest 距离侵蚀导致紫红花雾（crownBlossom
// #9c5a72 远读承重位，014.9 录 2.8% @M14=17m）实际覆盖低于设计意图。
// 判定设计：①M14 复现帧（确定性对账 2.8%）；②观距带 17/25/35m 覆盖曲线；
// ③fat 对照——同机位 alphaTest 0.5→0.3（fat 方向保留边缘碎片）挽回量 +
// 0.65 反向敏感性 + 近距 fat 副作用；④「M17」无代码定义（M14 档=17m，
// cercisStage.ts:26）——以 17/25/35m 距离带覆盖产品观距带，记档口径注记。
// 通道：vite dev :5175（共享）+ headless Chrome for Testing :9342。
// 用法：node cercis-shoot.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const DEBUG_PORT = 9342;
const PAGE_URL = 'http://localhost:5175/';
const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(HERE, '..');
mkdirSync(OUT_DIR, { recursive: true });

async function getWsUrl() {
  const res = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/new?about:blank`, { method: 'PUT' });
  return (await res.json()).webSocketDebuggerUrl;
}
const ws = new WebSocket(await getWsUrl());
await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
let seq = 0; const pending = new Map(); const notes = [];
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result); }
  else if (m.method === 'Runtime.consoleAPICalled') notes.push(`[console.${m.params.type}] ` + m.params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 300));
  else if (m.method === 'Log.entryAdded') notes.push(`[log.${m.params.entry.level}] ` + m.params.entry.text.slice(0, 300));
  else if (m.method === 'Runtime.exceptionThrown') notes.push('[exc] ' + JSON.stringify(m.params.exceptionDetails).slice(0, 300));
};
const send = (method, params = {}) => new Promise((res, rej) => { const id = ++seq; pending.set(id, { resolve: res, reject: rej }); ws.send(JSON.stringify({ id, method, params })); });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const js = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(`evaluate failed: ${r.exceptionDetails.text} ${(r.exceptionDetails.exception?.description ?? '').slice(0, 300)}`);
  return r.result.value;
};

await send('Runtime.enable'); await send('Log.enable').catch(() => {}); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false }).catch(() => {});
await send('Page.navigate', { url: PAGE_URL });

let booted = false;
for (let i = 0; i < 120; i++) {
  await sleep(500);
  try { booted = await js('!!(window.__cercis && window.__envProbe)'); if (booted) break; } catch { /* loading */ }
}
if (!booted) throw new Error('app 未在 60s 内挂 __cercis/__envProbe');

const data = { page: PAGE_URL, date: new Date().toISOString(), canvasTopology: null, buildTiming: null, mountStats: null, frames: [], alphaTestProbe: null };
data.canvasTopology = await js(`(() => {
  const main = document.querySelector('canvas.ed-viewport__canvas');
  const all = [...document.querySelectorAll('canvas')].map((c) => ({ cls: c.className || '(anon)', w: c.width, h: c.height }));
  const r = main.getBoundingClientRect();
  return { main: { w: main.width, h: main.height, cssW: Math.round(r.width), cssH: Math.round(r.height), rect: { x: r.x, y: r.y } }, all };
})()`);
await js(`window.__envProbe.setPreset('day')`);
await sleep(1500);

// build 计时（12 次，slot-0 default）
data.buildTiming = await js(`(async () => {
  const mod = await import('/src/runtime/procedural/assets/asset_shrub_cercis.asset.ts');
  const times = [];
  for (let i = 0; i < 12; i++) {
    const t0 = performance.now(); const b = mod.build(); const t1 = performance.now();
    times.push(+(t1 - t0).toFixed(3)); b.geometry.dispose(); for (const m of b.material) m.dispose();
  }
  const s = [...times].sort((a, b) => a - b);
  return { timesMs: times, min: s[0], median: s[6], mean: +(times.reduce((a, b) => a + b, 0) / times.length).toFixed(3) };
})()`);

const canvasRect = data.canvasTopology.main.rect;
async function shot(name, note) {
  await sleep(350);
  const info = await js('window.__envProbe.info()');
  const res = await send('Page.captureScreenshot', { format: 'png', clip: { x: canvasRect.x, y: canvasRect.y, width: data.canvasTopology.main.cssW, height: data.canvasTopology.main.cssH, scale: 1 } });
  writeFileSync(join(OUT_DIR, `${name}.png`), Buffer.from(res.data, 'base64'));
  data.frames.push({ name, note, rendererInfo: info });
  console.log(`[shot] ${name} — calls=${info.render.calls} tris=${info.render.triangles}`);
}

// mount + freeze + stats
await js(`window.__cercis.mount(); window.__cercis.freezeTime(); true`);
await sleep(600);
data.mountStats = await js(`window.__cercis.stats()`);

// alphaTest 探针：定位卡材质（material[1] = canopy——asset:306）并读现值
data.alphaTestProbe = await js(`(() => {
  const g = [...window.__envProbe.scene.children].find((c) => c.name === 'cercis-dev-stage');
  if (!g) return null;
  const mesh = g.children[0];
  return { mats: mesh.material.map((m) => ({ alphaTest: m.alphaTest, transparent: m.transparent, name: m.name || m.type })) };
})()`);

// alphaTest 变体切换（canopy = material[1]；needsUpdate 强制重编译保证 define/uniform 全链一致）
const setAlpha = (v) => js(`(() => {
  const g = [...window.__envProbe.scene.children].find((c) => c.name === 'cercis-dev-stage');
  const m = g.children[0].material[1];
  m.alphaTest = ${v}; m.needsUpdate = true; return m.alphaTest;
})()`);

// ── 观距带 + 变体帧序列（每机位 mounted/empty 成对）──
const V = (d) => `window.__cercis.view({ distance: ${d}, azimuthDeg: 35, elevationDeg: 8 })`;

await js(V(17)); await shot('01-baseline-m14', 'M14 复现位（17/35/8——014.9 同参，紫红轴 2.8% 确定性对账）');
await js(`window.__cercis.unmount(); true`); await shot('02-empty-m14', 'M14 空场（差分基线）');
await js(`window.__cercis.mount(); window.__cercis.freezeTime(); ${V(3)}; true`); await sleep(500); await shot('03-near-3m', '近距 3m（朵级设计意图基准——1.04–1.28cm 朵径可辨带）');
await js(`window.__cercis.unmount(); true`); await shot('04-empty-near-3m', '近距空场');
await js(`window.__cercis.mount(); window.__cercis.freezeTime(); ${V(25)}; true`); await sleep(500); await shot('05-far-25m', '远读 25m（花雾远读带）');
await js(`window.__cercis.unmount(); true`); await shot('06-empty-far-25m', '25m 空场');
await js(`window.__cercis.mount(); window.__cercis.freezeTime(); ${V(35)}; true`); await sleep(500); await shot('07-far-35m', '远读 35m（crownBlossom 承重观感带）');
await js(`window.__cercis.unmount(); true`); await shot('08-empty-far-35m', '35m 空场');
await js(`window.__cercis.mount(); window.__cercis.freezeTime(); ${V(17)}; true`); await sleep(500);
await setAlpha(0.3); await sleep(300); await shot('09-fat-m14', 'fat 对照（alphaTest 0.3——同机位同 seed，fat 方向保留边缘碎片；02 差分）');
await setAlpha(0.65); await sleep(300); await shot('10-thin-m14', 'thin 对照（alphaTest 0.65——反向敏感性）');
await setAlpha(0.5); await sleep(300);
await setAlpha(0.3); await js(V(3)); await sleep(400); await shot('11-fat-near-3m', 'fat 近距副作用（0.3 @3m——朵缘扩展/糊边检查；04 差分）');
await setAlpha(0.5);

const errors = notes.filter((l) => /\[console\.error\]|\[log\.(error|warning)\]|\[exc\]/i.test(l));
const warns = notes.filter((l) => /\[console\.warn/i.test(l));
const lines = [];
lines.push('=== T034 · asset_shrub_cercis B4-F2 取证（vite :5175 + headless Chrome CDP :9342，app 实拍路径 __cercis）===');
lines.push(`date: ${data.date}`);
lines.push(`canvas: ${JSON.stringify(data.canvasTopology.main)} all=${JSON.stringify(data.canvasTopology.all.map((c) => `${c.cls}:${c.w}x${c.h}`))}`);
lines.push(`build(): ${JSON.stringify(data.buildTiming)}`);
lines.push(`mountStats: ${JSON.stringify(data.mountStats)}`);
lines.push(`alphaTestProbe: ${JSON.stringify(data.alphaTestProbe)}`);
lines.push('');
for (const f of data.frames) lines.push(`${f.name}: calls=${f.rendererInfo.render.calls} tris=${f.rendererInfo.render.triangles} geometries=${f.rendererInfo.memory.geometries} textures=${f.rendererInfo.memory.textures} programs=${f.rendererInfo.programs} — ${f.note}`);
lines.push('');
lines.push(`=== console 全量（${notes.length}）===`); lines.push(...(notes.length ? notes : ['（零输出）']));
lines.push(`=== 判定 === error/exception: ${errors.length} / warn: ${warns.length}`);
writeFileSync(join(OUT_DIR, 'forensics-data.json'), JSON.stringify(data, null, 2));
writeFileSync(join(OUT_DIR, 'console-readout.txt'), lines.join('\n') + '\n', 'utf8');
console.log(lines.join('\n'));
await send('Page.close').catch(() => {});
ws.close();
process.exit(errors.length > 0 ? 2 : 0);
