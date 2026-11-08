// T028.7 Step 3b CDP 驱动（复制自本任务 _step2 cdp.mjs〔源流 …→028.3 _step2（9360）→028.4
// _step2（9361）→028.5 _step2（9362）→028.6 _step2（9363）→028.7（9364）〕；
// DEBUG_PORT 9364——028.7 Step 2 取证 Chrome 实例，与历史实例互不干扰）。
// 用法：node cdp.mjs <script.mjs>  —— script.mjs 导出 async (api) => result
import { writeFileSync } from 'node:fs';

const DEBUG_PORT = 9366; // 028.8 Step 3b 验收实例（源流 …→028.7 _step2（9364）→028.7 Step3b（9365）→028.8 _step2（9365）→ 本轮 9366）

async function getWsUrl() {
  const res = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/new?about:blank`, { method: 'PUT' });
  const tab = await res.json();
  return tab.webSocketDebuggerUrl;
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
    async screenshot(filePath, { fullPage = false, clip = null } = {}) {
      const params = { format: 'png' };
      if (fullPage) params.captureBeyondViewport = true;
      if (clip) params.clip = clip; // { x, y, width, height, scale } — 放大截取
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
