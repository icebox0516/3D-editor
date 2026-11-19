// T034 质量审计 · asset_stepping_stone B7-F3 整改复检（零行为改动声明验证）。
// 整改为纯注释（asset:332-339 记档块，freq 表达式零改动）——复检口径：同 harness
// （在档 tools/verify.html + 同 15 机位）重拍，与 2026-11-16 在档帧逐帧字节比对；
// 全等 ⇒ 渲染面零行为改动坐实。通道：vite :5185 + headless Chrome CDP :9356。
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { createHash } from 'node:crypto';

const DEBUG_PORT = 9356;
const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = HERE;
const ARCHIVE_DIR = join(HERE, '..');
mkdirSync(OUT_DIR, { recursive: true });
const URL_ = 'http://localhost:5185/docs/audit/quality-audit-2026-11/asset_stepping_stone/tools/verify.html';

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
  try { const v = await evaluate('window.__ssAudit?.ready ? window.__ssAudit : null'); if (v) { audit = v; break; } } catch { /* loading */ }
}
if (!audit?.views) {
  writeFileSync(join(OUT_DIR, 'recheck-data.json'), JSON.stringify({ error: 'TIMEOUT or failed', audit }, null, 2));
  console.error('TIMEOUT/failed:', JSON.stringify(audit));
  process.exit(1);
}
const frameInfos = [];
const compare = [];
let idx = 0;
for (const name of audit.views) {
  idx += 1;
  const ok = await evaluate(`window.__ssAudit.setView('${name}')`);
  if (ok !== true) throw new Error(`setView(${name}) → ${ok}`);
  await sleep(250);
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  const file = `${String(idx).padStart(2, '0')}-${name}.png`;
  const buf = Buffer.from(shot.data, 'base64');
  writeFileSync(join(OUT_DIR, file), buf);
  let archived = null;
  try { archived = readFileSync(join(ARCHIVE_DIR, file)); } catch { /* missing */ }
  compare.push({
    file,
    recheckMd5: createHash('md5').update(buf).digest('hex'),
    archivedMd5: archived ? createHash('md5').update(archived).digest('hex') : null,
    byteIdentical: archived ? buf.equals(archived) : null,
  });
  frameInfos.push(await evaluate('window.__ssAudit.lastInfo'));
  console.log(`captured ${file} identical=${compare[compare.length - 1].byteIdentical}`);
}
const finalDump = await evaluate('({ ...window.__ssAudit, setView: undefined, views: undefined, lastInfo: undefined })');
const data = {
  page: URL_, date: new Date().toISOString(),
  purpose: 'B7-F3 整改 = 纯注释记档（asset_stepping_stone.asset.ts:332-339，freq 表达式零改动）——同 harness 重拍与在档 2026-11-16 帧字节级比对',
  canary: { renderers: 1, canvas: finalDump.canvas, note: '单 WebGLRenderer 最小页——canvas 即唯一视口（先例同款）' },
  quant: finalDump.quant,
  frameInfos, compare,
};
writeFileSync(join(OUT_DIR, 'recheck-data.json'), JSON.stringify(data, null, 2));
const identicalCount = compare.filter((c) => c.byteIdentical === true).length;
console.log(`byte-identical frames: ${identicalCount}/${compare.length}`);
ws.close();
process.exit(0);
