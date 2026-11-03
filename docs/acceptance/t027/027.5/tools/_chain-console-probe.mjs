// T027.5 Step 4 成链 UI 路径 console 补采探针（恢复代理补缺——不写任何帧文件）：
// 目的：前任 step4-chain-ui.mjs 三式跑批的 console 采集结果未落档；本探针以同款
// 路径（取景态 place→view→freeze→Esc→激活卡→连续点击 ×3→Esc 稳态）独立采集
// console error/warn + stats + canary（顺带钉本次重跑构图偏移根因——主视口 canvas 拓扑）。
import { writeFileSync } from 'node:fs';

export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(4000);
  const canary = await evalJs(`(() => ({
    canvases: [...document.querySelectorAll('canvas')].map((c) => [c.clientWidth, c.clientHeight]),
    dpr: window.devicePixelRatio,
    inner: [window.innerWidth, window.innerHeight],
  }))()`);
  await evalJs(`(() => {
    window.__t02705ChainProbe = [];
    const push = (l) => (...a) => window.__t02705ChainProbe.push(l + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-probe-on';
  })()`);
  const sleepJs = 'const sleep=(ms)=>new Promise((r)=>setTimeout(r,ms));';

  // 取景态场景准备（与 step4-chain-ui.mjs formation() 同款）：2 墩标尺对 + view + freeze
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: 'asset_stepping_stone', count: 2, seedBase: 64, jitter: false, spacing: 0.62 })})`);
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 42, distance: 6.5 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(900);
  const statsPrep = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`);
  await sleep(400);
  // 激活汀步石卡（UI 产品路径）
  const armed = await evalJs(`(async () => { ${sleepJs}
    let tgl = null; for (let i = 0; i < 30 && !tgl; i++) { tgl = document.querySelector('.ed-browser__toggle'); if (!tgl) await sleep(500); }
    if (!tgl) return 'no-toggle';
    let card = null;
    for (let i = 0; i < 12 && !card; i++) { card = document.querySelector('.ed-card[data-asset-id="asset_stepping_stone"]'); if (!card) tgl.click(); await sleep(800); }
    if (!card) return 'no-card';
    const nat = [...document.querySelectorAll('.ed-chip')].find((c) => c.textContent.trim().startsWith('nature'));
    if (nat) { nat.click(); await sleep(600); }
    const main = card.querySelector('.ed-card__main'); if (main) main.click();
    await sleep(500); return 'armed';
  })()`);
  // 连续点击 ×3（主视口中部偏左——链向；与 formation 点击同款合成事件）
  const clicks = [[900, 640], [840, 610], [780, 580]];
  for (const [x, y] of clicks) {
    await evalJs(`(() => { const cv = document.querySelector('canvas');
      cv.dispatchEvent(new PointerEvent('pointermove', { clientX: ${x}, clientY: ${y}, button: 0, bubbles: true }));
      return 'mv'; })()`);
    await sleep(260);
    await evalJs(`(() => { const cv = document.querySelector('canvas');
      cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: ${x}, clientY: ${y}, button: 0, bubbles: true }));
      cv.dispatchEvent(new PointerEvent('pointerup', { clientX: ${x}, clientY: ${y}, button: 0, bubbles: true }));
      return 'click'; })()`);
    await sleep(550);
  }
  await sleep(900);
  const statsAfter = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`);
  await sleep(800);
  const statsStable = await evalJs(`window.__tree3aPerf.stats()`);
  const consoleLog = await evalJs('window.__t02705ChainProbe');
  const out = { canary, armed, clicks, statsPrep, statsAfter, statsStable, consoleLog };
  writeFileSync('docs/acceptance/t027/027.5/tools/_chain-console-probe.result.json', JSON.stringify(out, null, 2));
  return out;
};
