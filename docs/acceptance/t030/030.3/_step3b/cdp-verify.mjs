// T030.3 Step 3b GLSL 编译验证 CDP 驱动（030.2 _step3b/cdp-verify.mjs 派生——
// 沿 t006 cdp.mjs 裸 WebSocket 先例；手动 headless Chrome :9336；
// 导航 verify.html → 轮询 window.__multiplexVerify → 采集 console（error/warning
// 全记）+ 页内 issues → 落盘 console-readout.txt）。
// 用法：node cdp-verify.mjs（假定 vite dev :5173 与 chrome :9336 已起）
import { writeFileSync } from 'node:fs';

const DEBUG_PORT = 9336;
const PAGE_URL = 'http://localhost:5173/docs/acceptance/t030/030.3/_step3b/verify.html';
const OUT = new URL('./console-readout.txt', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');

async function getWsUrl() {
  const res = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/new?about:blank`, { method: 'PUT' });
  const tab = await res.json();
  return tab.webSocketDebuggerUrl;
}

const wsUrl = await getWsUrl();
const ws = new WebSocket(wsUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let seq = 0;
const pending = new Map();
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(msg.error.message));
    else resolve(msg.result);
  }
};
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++seq;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });

const consoleEntries = [];
await send('Runtime.enable');
await send('Log.enable').catch(() => {});
await send('Page.enable');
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

await send('Page.navigate', { url: PAGE_URL });
// 轮询 __multiplexVerify.done（上限 90s）
let verify = null;
for (let i = 0; i < 180; i++) {
  await new Promise((r) => setTimeout(r, 500));
  try {
    const res = await send('Runtime.evaluate', { expression: 'window.__multiplexVerify ?? null', returnByValue: true });
    if (res.result.value?.done) { verify = res.result.value; break; }
  } catch { /* 页面加载中 */ }
}

const lines = [];
lines.push('=== T030.3 Step 3b GLSL 真实编译验证（Vite dev :5173 + headless Chrome CDP :9336）===');
lines.push(`page: ${PAGE_URL}`);
lines.push(`date: ${new Date().toISOString()}`);
lines.push('');
lines.push('=== window.__multiplexVerify ===');
lines.push(verify ? JSON.stringify(verify, null, 2) : 'TIMEOUT: __multiplexVerify 未置 done（90s）');
lines.push('');
lines.push(`=== console 全量（${consoleEntries.length} 条）===`);
lines.push(...(consoleEntries.length ? consoleEntries : ['（零输出——console 零错误零警告）']));
const errors = consoleEntries.filter((l) => /\[console\.error\]|\[log\.(error|warning)\]|\[exception\]/i.test(l));
const warnings = consoleEntries.filter((l) => /\[console\.warn\]/i.test(l));
lines.push('');
lines.push(`=== 判定 === console error/exception: ${errors.length} 条 / console warning: ${warnings.length} 条 / 页内 issues: ${verify?.issues?.length ?? 'n/a'} / ok: ${verify?.ok ?? false}`);
writeFileSync(OUT, `${lines.join('\n')}\n`, 'utf8');
console.log(lines.join('\n'));
ws.close();
process.exit(0);
