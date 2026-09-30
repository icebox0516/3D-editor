// conifer 族级 Visual Probe —— CDP 驱动（族级本源，T031 Step 4 收编）
// 血缘：t009 → t011.13 → t012 系（012.1/012.2/012.4/012.5 各一份逐位复制件——冻结于各取证目录，
// 复制传播自本文件起终止；探针参数与形态沿 012.5 终态）。
// 用法：node cdp.mjs <script.mjs> [scriptArgs…] —— script.mjs 导出 async ({evalJs, screenshot, navigate, setViewport, sleep}) => result
// 环境：手动 Chrome --remote-debugging-port=9333（vsync-off 口径：--disable-gpu-vsync --disable-frame-rate-limit）
import { writeFileSync } from 'node:fs';

const DEBUG_PORT = 9333;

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
    async screenshot(filePath) {
      const result = await send('Page.captureScreenshot', { format: 'png' });
      writeFileSync(filePath, Buffer.from(result.data, 'base64'));
      return filePath;
    },
    /** 主视口 canvas 区域截图（D45 #4 场景域口径）：动态求最大 WebGL canvas 的 rect 后 clip——
     *  排除 DOM 覆盖盒（UI 面板/状态栏文字）对像素差分/绿覆盖统计的污染；canvas 面积过小
     *  （< 40% 视口，疑似错绑小地图）即抛错——金丝雀纪律。 */
    async screenshotCanvas(filePath) {
      const rectResult = await send('Runtime.evaluate', {
        expression: `(() => {
          let best = null;
          for (const c of document.querySelectorAll('canvas')) {
            const r = c.getBoundingClientRect();
            const area = r.width * r.height;
            if (!best || area > best.area) best = { area, x: r.x, y: r.y, width: r.width, height: r.height };
          }
          if (!best) return null;
          best.fraction = best.area / (window.innerWidth * window.innerHeight);
          return best;
        })()`,
        returnByValue: true,
      });
      if (rectResult.exceptionDetails) {
        throw new Error('screenshotCanvas rect eval failed: ' + JSON.stringify(rectResult.exceptionDetails));
      }
      const rect = rectResult.result.value;
      if (!rect || rect.fraction < 0.4) {
        throw new Error('screenshotCanvas canary failed: largest canvas ' + (rect ? (rect.fraction * 100).toFixed(1) + '% of viewport (suspect minimap mis-bind)' : 'not found'));
      }
      const result = await send('Page.captureScreenshot', {
        format: 'png',
        clip: { x: rect.x, y: rect.y, width: rect.width, height: rect.height, scale: 1 },
      });
      writeFileSync(filePath, Buffer.from(result.data, 'base64'));
      return { file: filePath, canvas: [Math.round(rect.width), Math.round(rect.height)], fraction: +(rect.fraction * 100).toFixed(1) };
    },
    sleep: (ms) => new Promise((r) => setTimeout(r, ms)),
  };
  const mod = await import(new URL(process.argv[2], `file:///${process.cwd().replace(/\\/g, '/')}/`).href);
  const result = await mod.default(api);
  console.log(JSON.stringify(result, null, 2));
  ws.close();
}

main().catch((err) => { console.error('CDP driver error:', err.message); process.exit(1); });
