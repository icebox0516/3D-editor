// T034 质量审计 · asset_tree_salix 疑点 B4-F2（B1-F1 密度回调后垂帘复核驱动
// （cercis 审计 cercis-shoot.mjs 同法派生；与 014.3 同源通道〔__salix 产品句柄 +
// day 固定灯光 + freezeTime + M25=25/35/8 缺省〕，量化复用 014.3/tools/
// coverage-viburnum.mjs 白系双轴同口径）。
// 疑点：blossom 圆锥序卡花域（viburnumMaterials.ts:612 坡宽 0.03 + alphaTest 0.5
// :842 无 fat）@M25 白点层带 41.4%（014.13 A7 / 014.3 录得——亮支 15.3 ∪ 蓝移支 26.0）
// 同型侵蚀疑虑——三资产中体量最大、序级朵密度最低（朵半径 0.030–0.036s 统计表达）
// ⇒ 单位站点侵蚀占比最高。
// 判定设计（帧内单变量对照，免疫跨会话口径/风相位差异）：①M25 复现位；
// ②fat(0.3)/thin(0.65) 对照——差分像素与白轴挽回量；③近距 5m fat 副作用
// （朵视在膨胀——7mm 双志书锚）；④观距带 5/25/40m 白轴曲线；⑤default 卡基线帧。
// 通道：vite dev :5175（共享）+ headless Chrome for Testing :9350。
// 用法：node viburnum-shoot.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const DEBUG_PORT = 9350;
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
  try { booted = await js('!!(window.__salix && window.__envProbe)'); if (booted) break; } catch { /* loading */ }
}
if (!booted) throw new Error('app 未在 60s 内挂 __salix/__envProbe');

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
  const mod = await import('/src/runtime/procedural/assets/asset_tree_salix.asset.ts');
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

// salix 锚点丛（密度回调 c6204be 后形态——保留簇 640–822）+ freeze
await js(`window.__salix.mount(); window.__salix.freezeTime(); true`);
await sleep(600);
data.mountStats = await js(`window.__salix.stats()`);

const V = (d) => `window.__salix.view({ distance: ${d}, azimuthDeg: 35, elevationDeg: 8 })`;

await js(V(25)); await shot('01-baseline-25m', '基线（25/35/8 stage 缺省 M 档——011.12 baseline 同参口径）');
await js(`window.__salix.unmount(); true`); await shot('02-empty-25m', '空场（差分基线）');
await js(`window.__salix.mount(); window.__salix.freezeTime(); ${V(18)}; true`); await sleep(500); await shot('03-curtain-18m', '垂帘带中距（18m——011.12 curtain-band-18m 同档：增密后垂帘观感主位 + 旧帧在盘可对比）');
await js(`${V(7)}; true`); await sleep(400); await shot('04-curtain-near-7m', '垂帘近距（7m——011.12 crown-7m 同档）');
await js(`window.__salix.view({ distance: 3.5, azimuthDeg: 35, elevationDeg: 14 }); true`); await sleep(400); await shot('05-leaf-closeup-3p5m', '叶细部（3.5m——011.12 leaf-closeup 同档）');
await js(`window.__salix.unmount(); true`);
await js(`window.__salix.mountLevels(); window.__salix.freezeTime(); true`); await sleep(700);
await js(`window.__salix.viewLevels(); true`); await sleep(400); await shot('06-lod-levels-38m', '三档一字排（38/35/16 缺省——high ∥ mid ∥ low：Low 档连续性判读位〔Low 1650–2014 壳卡 = 保留簇×1 单竖卡垂帘分化〕）');
await js(`window.__salix.viewLevel('low', { distance: 25 }); true`); await sleep(400); await shot('07-lod-low-solo-25m', 'Low 档单株（25m——垂帘壳卡观感）');
await js(`window.__salix.unmount(); true`);

const errors = notes.filter((l) => /\[console\.error\]|\[log\.(error|warning)\]|\[exc\]/i.test(l));
const warns = notes.filter((l) => /\[console\.warn/i.test(l));
const lines = [];
lines.push('=== T034 · asset_tree_salix B1-F1 取证（vite :5175 + headless Chrome CDP :9350，app 实拍路径 __salix）===');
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
