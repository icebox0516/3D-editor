// T034 质量审计 · asset_shrub_viburnum 疑点 B4-F2（viburnum 型）渲染取证驱动
// （cercis 审计 cercis-shoot.mjs 同法派生；与 014.3 同源通道〔__viburnum 产品句柄 +
// day 固定灯光 + freezeTime + M25=25/35/8 缺省〕，量化复用 014.3/tools/
// coverage-viburnum.mjs 白系双轴同口径）。
// 疑点：blossom 圆锥序卡花域（viburnumMaterials.ts:612 坡宽 0.03 + alphaTest 0.5
// :842 无 fat）@M25 白点层带 41.4%（014.13 A7 / 014.3 录得——亮支 15.3 ∪ 蓝移支 26.0）
// 同型侵蚀疑虑——三资产中体量最大、序级朵密度最低（朵半径 0.030–0.036s 统计表达）
// ⇒ 单位站点侵蚀占比最高。
// 判定设计（帧内单变量对照，免疫跨会话口径/风相位差异）：①M25 复现位；
// ②fat(0.3)/thin(0.65) 对照——差分像素与白轴挽回量；③近距 5m fat 副作用
// （朵视在膨胀——7mm 双志书锚）；④观距带 5/25/40m 白轴曲线；⑤default 卡基线帧。
// 通道：vite dev :5175（共享）+ headless Chrome for Testing :9344。
// 用法：node viburnum-shoot.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const DEBUG_PORT = 9344;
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
  try { booted = await js('!!(window.__viburnum && window.__envProbe)'); if (booted) break; } catch { /* loading */ }
}
if (!booted) throw new Error('app 未在 60s 内挂 __viburnum/__envProbe');

const data = { page: PAGE_URL, date: new Date().toISOString(), canvasTopology: null, buildTiming: null, mountStats: null, frames: [], alphaTestProbe: null };
data.canvasTopology = await js(`(() => {
  const main = document.querySelector('canvas.ed-viewport__canvas');
  const all = [...document.querySelectorAll('canvas')].map((c) => ({ cls: c.className || '(anon)', w: c.width, h: c.height }));
  const r = main.getBoundingClientRect();
  return { main: { w: main.width, h: main.height, cssW: Math.round(r.width), cssH: Math.round(r.height), rect: { x: r.x, y: r.y } }, all };
})()`);
await js(`window.__envProbe.setPreset('day')`);
await sleep(1500);

data.buildTiming = await js(`(async () => {
  const mod = await import('/src/runtime/procedural/assets/asset_shrub_viburnum.asset.ts');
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

// blossom 卡锚点丛（疑点位）+ freeze
await js(`window.__viburnum.mount({ preset: 'blossom' }); window.__viburnum.freezeTime(); true`);
await sleep(600);
data.mountStats = await js(`window.__viburnum.stats()`);
data.alphaTestProbe = await js(`(() => {
  const g = [...window.__envProbe.scene.children].find((c) => c.name === 'viburnum-dev-stage');
  if (!g) return null;
  const mesh = g.children[0];
  return { mats: mesh.material.map((m) => ({ alphaTest: m.alphaTest, transparent: m.transparent })) };
})()`);

const setAlpha = (v) => js(`(() => {
  const g = [...window.__envProbe.scene.children].find((c) => c.name === 'viburnum-dev-stage');
  const m = g.children[0].material[1];
  m.alphaTest = ${v}; m.needsUpdate = true; return m.alphaTest;
})()`);
const V = (d) => `window.__viburnum.view({ distance: ${d}, azimuthDeg: 35, elevationDeg: 8 })`;

await js(V(25)); await shot('01-blossom-m25', 'M25 复现位（25/35/8——014.3 同参，白 41.4% 白系双轴对账）');
await js(`window.__viburnum.unmount(); true`); await shot('02-empty-m25', 'M25 空场');
await js(`window.__viburnum.mount({ preset: 'blossom' }); window.__viburnum.freezeTime(); ${V(5)}; true`); await sleep(500); await shot('03-near-5m', '近距 5m（朵级基准——014.3 near-5m 同档）');
await js(`window.__viburnum.unmount(); true`); await shot('04-empty-near-5m', '近距空场');
await js(`window.__viburnum.mount({ preset: 'blossom' }); window.__viburnum.freezeTime(); ${V(40)}; true`); await sleep(500); await shot('05-far-40m', '远读 40m（M25 之上观距带）');
await js(`window.__viburnum.unmount(); true`); await shot('06-empty-far-40m', '40m 空场');
await js(`window.__viburnum.mount({ preset: 'blossom' }); window.__viburnum.freezeTime(); ${V(25)}; true`); await sleep(500);
await setAlpha(0.3); await sleep(300); await shot('07-fat-m25', 'fat 对照（αT 0.3——02 差分）');
await setAlpha(0.65); await sleep(300); await shot('08-thin-m25', 'thin 对照（αT 0.65 反向敏感性）');
await setAlpha(0.5); await sleep(300);
await setAlpha(0.3); await js(V(5)); await sleep(400); await shot('09-fat-near-5m', 'fat 近距副作用（0.3 @5m——朵视在膨胀 vs 7mm 双志书锚）');
await setAlpha(0.5);
await js(`window.__viburnum.unmount(); true`);
await js(`window.__viburnum.mount({ preset: 'default' }); window.__viburnum.freezeTime(); ${V(25)}; true`); await sleep(500); await shot('10-default-m25', 'default 卡基线（常绿深绿宽幅密丛身份——外观成立面）');

const errors = notes.filter((l) => /\[console\.error\]|\[log\.(error|warning)\]|\[exc\]/i.test(l));
const warns = notes.filter((l) => /\[console\.warn/i.test(l));
const lines = [];
lines.push('=== T034 · asset_shrub_viburnum B4-F2 取证（vite :5175 + headless Chrome CDP :9344，app 实拍路径 __viburnum）===');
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
