// T034 质量审计 · asset_tree_stump B7-F2 整改复检出图驱动（stepping_stone shoot.mjs 派生）。
// 通道：自建 verify.html 走 vite :5185 + headless Chrome CDP :9356。用法：node shoot.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const DEBUG_PORT = 9356;
const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(HERE, '..');
mkdirSync(OUT_DIR, { recursive: true });
const URL_ = 'http://localhost:5185/docs/audit/quality-audit-2026-11/asset_tree_stump/tools/verify.html';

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
const evaluate = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true });
  if (r.exceptionDetails) throw new Error(`evaluate failed: ${r.exceptionDetails.text}`);
  return r.result.value;
};

await send('Runtime.enable'); await send('Log.enable').catch(() => {}); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: URL_ });

let audit = null;
for (let i = 0; i < 120; i++) {
  await sleep(500);
  try { const v = await evaluate('window.__stumpAudit?.ready ? window.__stumpAudit : null'); if (v) { audit = v; break; } } catch { /* loading */ }
}
if (!audit?.views) {
  writeFileSync(join(OUT_DIR, 'audit-data.json'), JSON.stringify({ error: 'TIMEOUT or failed', audit }, null, 2));
  console.error('TIMEOUT/failed:', JSON.stringify(audit));
  process.exit(1);
}
const frameInfos = [];
let idx = 0;
for (const name of audit.views) {
  idx += 1;
  const ok = await evaluate(`window.__stumpAudit.setView('${name}')`);
  if (ok !== true) throw new Error(`setView(${name}) → ${ok}`);
  await sleep(250);
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  const file = `${String(idx).padStart(2, '0')}-${name}.png`;
  writeFileSync(join(OUT_DIR, file), Buffer.from(shot.data, 'base64'));
  frameInfos.push(await evaluate('window.__stumpAudit.lastInfo'));
  console.log(`captured ${file}`);
}
const finalDump = await evaluate('({ ...window.__stumpAudit, setView: undefined, views: undefined, lastInfo: undefined })');
const data = {
  page: URL_, date: new Date().toISOString(),
  canary: { renderers: 1, canvas: finalDump.canvas, note: '单 WebGLRenderer 最小页——canvas 即唯一视口（先例同款）' },
  audit: finalDump, frameInfos,
};
writeFileSync(join(OUT_DIR, 'audit-data.json'), JSON.stringify(data, null, 2));
const lines = [];
lines.push('=== asset_tree_stump B7-F2 整改复检出图（vite :5185 + headless Chrome CDP :9356）===');
lines.push(`date: ${data.date} / canvas: ${JSON.stringify(finalDump.canvas)} / webgl2: ${finalDump.webgl2}`);
lines.push(`quant: ${JSON.stringify(finalDump.quant, null, 1)}`);
lines.push(`deterministic: ${JSON.stringify(finalDump.deterministic)}`);
lines.push(`timingMs: ${JSON.stringify(finalDump.timingMs)}`);
lines.push('');
for (const f of frameInfos) lines.push(JSON.stringify(f));
lines.push('');
lines.push(`=== console（${notes.length}）===`); lines.push(...(notes.length ? notes : ['（零输出）']));
const errors = notes.filter((l) => /\[console\.error\]|\[log\.(error|warning)\]|\[exc\]/i.test(l));
lines.push(`=== 判定 === errors: ${errors.length} / shader issues: ${finalDump.issues?.length ?? 'n/a'} / glError: ${finalDump.glError}`);
writeFileSync(join(OUT_DIR, 'console-readout.txt'), lines.join('\n') + '\n', 'utf8');
console.log(lines.join('\n'));
ws.close();
process.exit(0);
