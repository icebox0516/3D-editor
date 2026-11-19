// 渲染取证员·2 · asset_parkbench 近景身份/材质终验 VLM 亲判复检驱动
// （002.5「终验留待用户过目」+ 前序审计会话 VLM 断连缺口的补拍判读轮）。
// 复用 ../verify-page.mjs 产品同源页（零改动——环境/机位/预热逻辑单源），
// 本驱动仅换端口（vite :5184 / CDP :9348——并行会话避让）并把产物落
// vlm-recheck/（前序会话产物不动）。用法：node tools/cdp-recheck.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const DEBUG_PORT = 9348;
const PAGE_URL = 'http://localhost:5184/docs/audit/quality-audit-2026-11/parkbench/verify.html';
const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, '..');
mkdirSync(OUT, { recursive: true });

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

let audit = null;
for (let i = 0; i < 120; i++) {
  await new Promise((r) => setTimeout(r, 500));
  try {
    const v = await evaluate('window.__pbAudit?.ready ? window.__pbAudit : null');
    if (v) { audit = v; break; }
  } catch { /* 页面加载中 */ }
}
if (!audit?.views) {
  writeFileSync(join(OUT, 'recheck-data.json'), JSON.stringify({ error: 'TIMEOUT or failed', audit }, null, 2));
  console.error('TIMEOUT/failed:', JSON.stringify(audit));
  process.exit(1);
}

// ── 金丝雀：canvas 拓扑 = 单 canvas 全视口 1280×800 才可信 ──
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

// ── 逐机位：setView → 截图 + lastInfo ──
const frameInfos = [];
let idx = 0;
for (const name of audit.views) {
  idx += 1;
  const ok = await evaluate(`window.__pbAudit.setView('${name}')`);
  if (ok !== true) throw new Error(`setView(${name}) → ${ok}`);
  await new Promise((r) => setTimeout(r, 250));
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  const file = `${String(idx).padStart(2, '0')}-${name}.png`;
  writeFileSync(join(OUT, file), Buffer.from(shot.data, 'base64'));
  frameInfos.push({ file, ...(await evaluate('window.__pbAudit.lastInfo')) });
  console.log(`captured ${file}`);
}

const finalDump = await evaluate('({ ...window.__pbAudit, setView: undefined, views: undefined, lastInfo: undefined })');
writeFileSync(join(OUT, 'recheck-data.json'), JSON.stringify({
  page: PAGE_URL,
  date: new Date().toISOString(),
  canary: { ...canary, ok: canaryOk, note: '单 WebGLRenderer 最小页——canvas 即唯一视口，结构化账与截图同源' },
  audit: finalDump,
  frameInfos,
}, null, 2));

const errors = consoleEntries.filter((l) => /\[console\.error\]|\[log\.(error|warning)\]|\[exception\]/i.test(l));
const warnings = consoleEntries.filter((l) => /\[console\.warn\]/i.test(l));
writeFileSync(join(OUT, 'console-readout.txt'), [
  `=== asset_parkbench VLM 亲判复检轮（vite :5184 + headless Chrome CDP :9348）===`,
  `date: ${new Date().toISOString()}`,
  `canary: ${JSON.stringify(canary)} ok=${canaryOk}`,
  `frames: ${frameInfos.length}`,
  `=== console 全量（${consoleEntries.length} 条）===`,
  ...(consoleEntries.length ? consoleEntries : ['（零输出）']),
  `=== 判定 === error/exception: ${errors.length} / warning: ${warnings.length} / shader issues: ${finalDump.issues?.length ?? 'n/a'} / glError: ${finalDump.glError} / 重建确定性: ${finalDump.build?.rebuildIdentical}`,
].join('\n') + '\n', 'utf8');
console.log(`console entries ${consoleEntries.length}, errors ${errors.length}, warnings ${warnings.length}, glError ${finalDump.glError}, rebuildIdentical ${finalDump.build?.rebuildIdentical}`);
ws.close();
process.exit(0);
