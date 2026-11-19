// 质量审计 2026-11 · asset_parkbench CDP 驱动（t030.2 _step3b/cdp-verify.mjs 派生——
// 裸 WebSocket 先例；逐机位 setView → Page.captureScreenshot 落盘 PNG + audit-data.json
// + console-readout.txt）。用法：node cdp-audit.mjs（假定 vite dev :5196 与
// headless Chrome CDP :9366 已起）。
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const DEBUG_PORT = 9366;
const PAGE_URL = 'http://localhost:5196/docs/audit/quality-audit-2026-11/parkbench/verify.html';
const HERE = dirname(fileURLToPath(import.meta.url));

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
    if (msg.error) reject(new Error(msg.error.message));
    else resolve(msg.result);
  } else if (msg.method === 'Runtime.consoleAPICalled') {
    const { type, args } = msg.params;
    consoleEntries.push(`[console.${type}] ${args.map((a) => a.value ?? a.description ?? JSON.stringify(a.preview?.properties ?? a)).join(' ')}`);
  } else if (msg.method === 'Log.entryAdded') {
    const e = msg.params.entry;
    consoleEntries.push(`[log.${e.level}] ${e.source} ${e.text}`);
  } else if (msg.method === 'Runtime.exceptionThrown') {
    const d = msg.params.exceptionDetails;
    consoleEntries.push(`[exception] ${d.text} ${d.exception?.description ?? ''}`);
  }
};
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++seq;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
const evaluate = async (expression) => {
  const res = await send('Runtime.evaluate', { expression, returnByValue: true });
  if (res.exceptionDetails) throw new Error(`evaluate failed: ${expression} → ${res.exceptionDetails.text}`);
  return res.result.value;
};

await send('Runtime.enable');
await send('Log.enable').catch(() => {});
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: PAGE_URL });

// 轮询 __pbAudit.ready（上限 60s）
let audit = null;
for (let i = 0; i < 120; i++) {
  await new Promise((r) => setTimeout(r, 500));
  try {
    const v = await evaluate('window.__pbAudit?.ready ? window.__pbAudit : null');
    if (v) { audit = v; break; }
  } catch { /* 页面加载中 */ }
}
if (!audit?.views) {
  writeFileSync(join(HERE, 'audit-data.json'), JSON.stringify({ error: 'TIMEOUT or failed', audit }, null, 2));
  console.error('TIMEOUT/failed:', JSON.stringify(audit));
  process.exit(1);
}

// 逐机位：setView → 等 1 帧 → 截图落盘 → 读 lastInfo
const frameInfos = [];
let idx = 0;
for (const name of audit.views) {
  idx += 1;
  const ok = await evaluate(`window.__pbAudit.setView('${name}')`);
  if (ok !== true) throw new Error(`setView(${name}) → ${ok}`);
  await new Promise((r) => setTimeout(r, 250)); // 渲染落定 + 阴影图就绪
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  const file = `${String(idx).padStart(2, '0')}-${name}.png`;
  writeFileSync(join(HERE, file), Buffer.from(shot.data, 'base64'));
  frameInfos.push(await evaluate('window.__pbAudit.lastInfo'));
  console.log(`captured ${file}`);
}

const finalDump = await evaluate('({ ...window.__pbAudit, setView: undefined, views: undefined, lastInfo: undefined })');
const data = {
  page: PAGE_URL,
  date: new Date().toISOString(),
  canary: { renderers: 1, canvas: finalDump.canvas, note: '单 WebGLRenderer 最小页（无编辑器三上下文拓扑）——canvas 即唯一视口，renderer.info 与截图同源该 canvas，无错绑面' },
  audit: finalDump,
  frameInfos,
};
writeFileSync(join(HERE, 'audit-data.json'), JSON.stringify(data, null, 2));

const lines = [];
lines.push('=== asset_parkbench 质量审计取证（Vite dev :5196 + headless Chrome CDP :9366）===');
lines.push(`page: ${PAGE_URL}`);
lines.push(`date: ${data.date}`);
lines.push(`env: ${JSON.stringify(finalDump.env)} / webgl2: ${finalDump.webgl2} / canvas: ${JSON.stringify(finalDump.canvas)}`);
lines.push(`build: ${JSON.stringify(finalDump.build)}`);
lines.push('');
lines.push(`=== frames（${frameInfos.length}）===`);
for (const f of frameInfos) lines.push(JSON.stringify(f));
lines.push('');
lines.push(`=== console 全量（${consoleEntries.length} 条）===`);
lines.push(...(consoleEntries.length ? consoleEntries : ['（零输出）']));
const errors = consoleEntries.filter((l) => /\[console\.error\]|\[log\.(error|warning)\]|\[exception\]/i.test(l));
const warnings = consoleEntries.filter((l) => /\[console\.warn\]/i.test(l));
lines.push('');
lines.push(`=== 判定 === console error/exception: ${errors.length} / warning: ${warnings.length} / shader issues: ${finalDump.issues?.length ?? 'n/a'} / glError: ${finalDump.glError} / 重建确定性: ${finalDump.build?.rebuildIdentical}`);
writeFileSync(join(HERE, 'console-readout.txt'), `${lines.join('\n')}\n`, 'utf8');
console.log(lines.join('\n'));
ws.close();
process.exit(0);
