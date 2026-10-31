// T026.5 族门取证代理 A 专用 CDP 驱动（026.4 tools/cdp.mjs 派生；DEBUG_PORT 9338——
// 代理 A 实例。注意：同目录 cdp.mjs 归并行取证代理 B（9339/5272），两 runner 并存勿互改）。
// 用法：node gate-cdp.mjs <script.js>  —— script.js 导出 async (api) => result
import { writeFileSync } from 'node:fs';

const DEBUG_PORT = 9338;

async function getWsUrl() {
  let lastErr;
  for (let i = 0; i < 5; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/new?about:blank`, { method: 'PUT' });
      const tab = await res.json();
      return tab.webSocketDebuggerUrl;
    } catch (err) { lastErr = err; await new Promise((r) => setTimeout(r, 1000)); }
  }
  throw lastErr;
}

async function main() {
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
  const api = {
    send,
    async navigate(url) {
      await send('Page.enable');
      await send('Page.navigate', { url });
      await new Promise((r) => setTimeout(r, 2500));
    },
    async setViewport(width, height) {
      await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    },
    async evalJs(expression, { awaitPromise = true } = {}) {
      const result = await send('Runtime.evaluate', {
        expression,
        awaitPromise,
        returnByValue: true,
      });
      if (result.exceptionDetails) {
        throw new Error('page eval failed: ' + JSON.stringify(result.exceptionDetails, null, 2));
      }
      return result.result.value;
    },
    async screenshot(filePath, { fullPage = false } = {}) {
      const params = { format: 'png' };
      if (fullPage) params.captureBeyondViewport = true;
      const result = await send('Page.captureScreenshot', params);
      writeFileSync(filePath, Buffer.from(result.data, 'base64'));
      return filePath;
    },
    sleep: (ms) => new Promise((r) => setTimeout(r, ms)),
    send,
  };
  const mod = await import(new URL(process.argv[2], `file:///${process.cwd().replace(/\\/g, '/')}/`).href);
  const result = await mod.default(api);
  console.log(JSON.stringify(result, null, 2));
  ws.close();
}

main().catch((err) => { console.error('CDP driver error:', err.message); process.exit(1); });
