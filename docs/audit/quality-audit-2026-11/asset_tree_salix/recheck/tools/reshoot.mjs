// R-asset_tree_salix-2 整改裁定（零代码改动）· 现状维持复拍驱动（轻量三帧）。
// 与 ../tools/salix-shoot.mjs 同法（__salix 产品句柄 + __envProbe day + freezeTime +
// 同机位 25/18/38m），端口改 5191/9361 避让并行会话；产物落 recheck/ 不触原审计帧。
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const DEBUG_PORT = 9361;
const PAGE_URL = 'http://localhost:5191/';
const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, '..');

const res = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/new?about:blank`, { method: 'PUT' });
const ws = new WebSocket((await res.json()).webSocketDebuggerUrl);
await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
let seq = 0; const pending = new Map(); const notes = [];
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result); }
  else if (m.method === 'Runtime.consoleAPICalled') notes.push(`[console.${m.params.type}] ` + m.params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 200));
  else if (m.method === 'Log.entryAdded') notes.push(`[log.${m.params.entry.level}] ` + m.params.entry.text.slice(0, 200));
  else if (m.method === 'Runtime.exceptionThrown') notes.push('[exc] ' + JSON.stringify(m.params.exceptionDetails).slice(0, 200));
};
const send = (method, params = {}) => new Promise((res2, rej) => { const id = ++seq; pending.set(id, { resolve: res2, reject: rej }); ws.send(JSON.stringify({ id, method, params })); });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const js = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text);
  return r.result.value;
};

await send('Runtime.enable'); await send('Log.enable').catch(() => {}); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false }).catch(() => {});
await send('Page.navigate', { url: PAGE_URL });
let booted = false;
for (let i = 0; i < 120; i++) { await sleep(500); try { booted = await js('!!(window.__salix && window.__envProbe)'); if (booted) break; } catch {} }
if (!booted) throw new Error('app 未挂 __salix/__envProbe');

const data = { date: new Date().toISOString(), canvasTopology: null, mountStats: null, frames: [] };
data.canvasTopology = await js(`(() => {
  const main = document.querySelector('canvas.ed-viewport__canvas');
  const all = [...document.querySelectorAll('canvas')].map((c) => ({ cls: c.className || '(anon)', w: c.width, h: c.height }));
  const r = main.getBoundingClientRect();
  return { main: { w: main.width, h: main.height, cssW: Math.round(r.width), cssH: Math.round(r.height), rect: { x: r.x, y: r.y } }, all };
})()`);
await js(`window.__envProbe.setPreset('day')`);
await sleep(1500);
const canvasRect = data.canvasTopology.main.rect;
async function shot(name, note) {
  await sleep(350);
  const info = await js('window.__envProbe.info()');
  const res2 = await send('Page.captureScreenshot', { format: 'png', clip: { x: canvasRect.x, y: canvasRect.y, width: data.canvasTopology.main.cssW, height: data.canvasTopology.main.cssH, scale: 1 } });
  writeFileSync(join(OUT, `${name}.png`), Buffer.from(res2.data, 'base64'));
  data.frames.push({ name, note, rendererInfo: info });
  console.log(`[shot] ${name} — calls=${info.render.calls} tris=${info.render.triangles}`);
}

await js(`window.__salix.mount(); window.__salix.freezeTime(); true`);
await sleep(600);
data.mountStats = await js(`window.__salix.stats()`);
await js(`window.__salix.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 }); true`);
await shot('r-baseline-25m', '基线复拍（25/35/8——对照审计 01-baseline-25m）');
await js(`window.__salix.view({ distance: 18, azimuthDeg: 35, elevationDeg: 8 }); true`);
await sleep(400);
await shot('r-curtain-18m', '垂帘带中距复拍（18m——对照审计 03-curtain-18m）');
await js(`window.__salix.unmount(); true`);
await js(`window.__salix.mountLevels(); window.__salix.freezeTime(); true`);
await sleep(700);
await js(`window.__salix.viewLevels(); true`);
await sleep(400);
await shot('r-lod-levels-38m', '三档连续性复拍（38/35/16——对照审计 06-lod-levels-38m）');
await js(`window.__salix.unmount(); true`);

const errors = notes.filter((l) => /\[console\.error\]|\[exc\]/i.test(l));
data.consoleErrorCount = errors.length;
writeFileSync(join(OUT, 'reshoot-data.json'), JSON.stringify(data, null, 2));
writeFileSync(join(OUT, 'console-readout.txt'), notes.join('\n') || '(empty)');
console.log('mountStats:', JSON.stringify(data.mountStats));
console.log('console entries', notes.length, 'errors', errors.length);
ws.close(); process.exit(errors.length > 0 ? 2 : 0);
