// MCP 金丝雀（docs/threejs-debugging.md §1.2）：initialize → tools/call renderer_info →
// canvas 尺寸 ≈ 主视口才可信；否则结构化工具弃用（§1.4 回退页内 eval + 截图）。
const HTTP_PORT = 9305;
const base = `http://127.0.0.1:${HTTP_PORT}/mcp`;
const initRes = await fetch(base, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
  body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'trashbin-canary', version: '1.0' } } }),
});
const sid = initRes.headers.get('mcp-session-id');
const raw = await initRes.text();
console.log('initialize status:', initRes.status, 'session:', sid);
console.log('initialize body head:', raw.slice(0, 300).replace(/\n/g, ' '));
if (!sid) process.exit(1);
await fetch(base, { method: 'POST', headers: { 'Content-Type': 'application/json', 'mcp-session-id': sid }, body: JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) });
const call = await fetch(base, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'mcp-session-id': sid, Accept: 'application/json, text/event-stream' },
  body: JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name: 'renderer_info', arguments: {} } }),
});
const callRaw = await call.text();
console.log('renderer_info status:', call.status);
console.log('renderer_info body:', callRaw.slice(0, 1200).replace(/\n/g, ' '));
