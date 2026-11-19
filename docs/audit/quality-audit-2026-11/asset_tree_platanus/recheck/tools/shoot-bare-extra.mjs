// 复检裸判页补拍：az35/110/245 三方位 × 叶可见/透明 双态（叶可见态兼作裸页口径的叶帧）。
// 假定 vite :5191 + Chrome CDP :9361 在役。
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const DEBUG_PORT = 9361;
const PAGE_URL = 'http://localhost:5191/docs/audit/quality-audit-2026-11/asset_tree_platanus/recheck/tools/bare-page-recheck.html';
const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, '..');

const res = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/new?about:blank`, { method: 'PUT' });
const tab = await res.json();
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
let seq = 0; const pending = new Map();
ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result); } };
const send = (method, params = {}) => new Promise((res2, rej) => { const id = ++seq; pending.set(id, { resolve: res2, reject: rej }); ws.send(JSON.stringify({ id, method, params })); });
const evaluate = async (expression) => { const r = await send('Runtime.evaluate', { expression, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.text); return r.result.value; };

await send('Runtime.enable'); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: PAGE_URL });
let ready = false;
for (let i = 0; i < 40; i++) { await new Promise((r) => setTimeout(r, 500)); try { if (await evaluate('!!(window.__plBareR && window.__plBareR.ready)') === true) { ready = true; break; } } catch {} }
if (!ready) { console.error('TIMEOUT'); process.exit(1); }
const rect = await evaluate(`(() => { const r = document.querySelector('canvas').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; })()`);
console.log('canvas rect', JSON.stringify(rect));
for (const name of ['bare-11m-az35', 'bare-11m-az110', 'bare-11m-az245']) {
  for (const [suffix, vis] of [['-leaf', true], ['-bare', false]]) {
    await evaluate(`window.__plBareR.setView('${name}', ${vis})`);
    await new Promise((r) => setTimeout(r, 300));
    const s = await send('Page.captureScreenshot', { format: 'png', clip: { x: rect.x, y: rect.y, width: rect.w, height: rect.h, scale: 1 } });
    writeFileSync(join(OUT, `${name}${suffix}.png`), Buffer.from(s.data, 'base64'));
    console.log('captured', `${name}${suffix}`);
  }
}
ws.close(); process.exit(0);
