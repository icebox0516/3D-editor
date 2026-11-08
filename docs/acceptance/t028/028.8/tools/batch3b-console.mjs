// T028.8 Step 3b 批 3b（终审补产物）：UI 冒烟 console 证据补拍。
// 缘起：batch3-ui-smoke.mjs v1 在第 5 步 navigate() 页面刷新之后才读
// window.__t02808bConsole3（:121 → :132）——刷新清空收集器 → undefined 被
// JSON 序列化省略 → batch3-ui-smoke.result.json 无 console 字段，批 3 全流程
// console 零错误不可考（终审缺口）。本补拍：同流程（换卡/放置/持久化）不刷新，
// 收集器安装于流程前、读取于流程后（无 navigate），落 console 字段产物。
// 帧不重拍（v1 帧有效）；storeAfterReload 跨刷新语义 v1 已证不复跑。
import { writeFileSync } from 'node:fs';

const ID = 'asset_entrance_gate';

export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02808bConsole3b = [];
    const push = (level) => (...a) => window.__t02808bConsole3b.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    localStorage.removeItem('t3d-editor.asset-presets');
    return 'ready';
  })()`);

  const results = {};
  const sleepJs = 'const sleep=(ms)=>new Promise((r)=>setTimeout(r,ms));';

  // ── 同批 3 流程：打开资产浏览器 → 换卡 → 激活 → 放置 ×2 → Escape（无刷新）──
  const flow = await evalJs(`(async () => { ${sleepJs}
    let tgl = null; for (let i = 0; i < 30 && !tgl; i++) { tgl = document.querySelector('.ed-browser__toggle'); if (!tgl) await sleep(500); }
    if (!tgl) return 'no-toggle';
    let card = null;
    for (let i = 0; i < 12 && !card; i++) { card = document.querySelector('.ed-card[data-asset-id="${ID}"]'); if (!card) tgl.click(); await sleep(800); }
    if (!card) return 'no-card';
    const dots = [...card.querySelectorAll('.ed-card__preset-dot')];
    const swatches = dots.map((d) => d.style.backgroundColor);
    dots[1].click();
    await sleep(400);
    const storeAfterSelect = localStorage.getItem('t3d-editor.asset-presets');
    card.querySelector('.ed-card__main').click();
    await sleep(500);
    const c = document.querySelector('canvas');
    c.dispatchEvent(new PointerEvent('pointermove', { clientX: 900, clientY: 430, button: 0, bubbles: true }));
    await sleep(1200);
    c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 900, clientY: 430, button: 0, bubbles: true }));
    c.dispatchEvent(new PointerEvent('pointerup', { clientX: 900, clientY: 430, button: 0, bubbles: true }));
    await sleep(1200);
    document.querySelectorAll('.ed-card[data-asset-id="${ID}"] .ed-card__preset-dot')[0].click();
    await sleep(400);
    const storeAfterBack = localStorage.getItem('t3d-editor.asset-presets');
    c.dispatchEvent(new PointerEvent('pointermove', { clientX: 1150, clientY: 460, button: 0, bubbles: true }));
    await sleep(1200);
    c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 1150, clientY: 460, button: 0, bubbles: true }));
    c.dispatchEvent(new PointerEvent('pointerup', { clientX: 1150, clientY: 460, button: 0, bubbles: true }));
    await sleep(1200);
    c.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await sleep(800);
    return { swatches, storeAfterSelect, storeAfterBack };
  })()`);
  results.flow = flow;

  // stats 于 Escape 后读取（同 v1 时序——tri/dc 对账可复现）
  const after = await evalJs(`window.__tree3aPerf.stats()`);
  results.statsAfter = { dc: after.drawCalls, tri: after.triangles, obj: after.objects };

  // ── console 读取：无任何 navigate/刷新之前 ──
  results.console = await evalJs(`window.__t02808bConsole3b`);

  writeFileSync('docs/acceptance/t028/028.8/tools/batch3b-console.result.json', JSON.stringify(results, null, 2));
  return { flowOk: typeof flow === 'object', consoleCount: (results.console || []).length, tri: after.triangles, dc: after.drawCalls };
};
