// R-asset_signpost CDP 取证驱动（parkbench cdp-audit.mjs 先例派生——裸 WebSocket）：
// 金丝雀（单 canvas 全视口 1280×800）→ 逐机位截图 → 结构化账落盘。
// 用法：node tools/cdp-audit.mjs（假定 vite :5187 与 chrome CDP :9354 已起）
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const DEBUG_PORT = 9354;
const PAGE_URL = 'http://localhost:5187/docs/audit/quality-audit-2026-11/asset_trashbin/vlm-recheck2/tools/audit.html';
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
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: PAGE_URL });

let audit = null;
for (let i = 0; i < 120; i++) {
  await new Promise((r) => setTimeout(r, 500));
  try { const v = await evaluate('window.__tbAudit?.ready ? window.__tbAudit : null'); if (v) { audit = v; break; } } catch { /* loading */ }
}
if (!audit?.views) {
  writeFileSync(join(OUT, 'audit-data.json'), JSON.stringify({ error: 'TIMEOUT or failed', audit }, null, 2));
  console.error('TIMEOUT/failed:', JSON.stringify(audit));
  process.exit(1);
}

const canary = {
  canvasCount: await evaluate('document.querySelectorAll("canvas").length'),
  rect: await evaluate('(() => { const r = document.querySelector("canvas").getBoundingClientRect(); return { w: r.width, h: r.height, x: r.x, y: r.y }; })()'),
  dpr: await evaluate('window.devicePixelRatio'),
  viewport: await evaluate('({ w: window.innerWidth, h: window.innerHeight })'),
  webgl2: audit.webgl2,
  canvasBuffer: audit.canvas,
};
const canaryOk = canary.canvasCount === 1 && canary.rect.w === 1280 && canary.rect.h === 800;
console.log('CANARY', JSON.stringify(canary), 'OK', canaryOk);

const frameInfos = [];
let idx = 0;
for (const name of audit.views) {
  idx += 1;
  const ok = await evaluate(`window.__tbAudit.setView('${name}')`);
  if (ok !== true) throw new Error(`setView(${name}) → ${ok}`);
  await new Promise((r) => setTimeout(r, 250));
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  const file = `${String(idx).padStart(2, '0')}-${name}.png`;
  writeFileSync(join(OUT, file), Buffer.from(shot.data, 'base64'));
  frameInfos.push({ file, ...(await evaluate('window.__tbAudit.lastInfo')) });
  console.log(`captured ${file}`);
}

const finalDump = await evaluate('({ ...window.__tbAudit, setView: undefined, views: undefined, lastInfo: undefined })');
writeFileSync(join(OUT, 'audit-data.json'), JSON.stringify({
  page: PAGE_URL,
  date: new Date().toISOString(),
  canary: { ...canary, ok: canaryOk, note: '单 WebGLRenderer 最小页——canvas 即唯一视口' },
  audit: finalDump,
  frameInfos,
}, null, 2));

const errors = consoleEntries.filter((l) => /\[console\.error\]|\[exception\]/i.test(l));
writeFileSync(join(OUT, 'console-readout.txt'), [
  `=== asset_trashbin 独立复核取证（vite :5187 + headless Chrome CDP :9354）===`,
  `date: ${new Date().toISOString()}`,
  `canary ok=${canaryOk} / build: ${JSON.stringify(finalDump.build)}`,
  `=== console 全量（${consoleEntries.length} 条）===`,
  ...(consoleEntries.length ? consoleEntries : ['（零输出）']),
  `=== 判定 === error/exception: ${errors.length} / shader issues: ${finalDump.issues?.length ?? 'n/a'} / glError: ${finalDump.glError} / 重建确定性: ${finalDump.build?.rebuildIdentical}`,
].join('\n') + '\n', 'utf8');
console.log(`console ${consoleEntries.length} entries, errors ${errors.length}, glError ${finalDump.glError}, rebuildIdentical ${finalDump.build?.rebuildIdentical}`);
ws.close();
process.exit(0);
