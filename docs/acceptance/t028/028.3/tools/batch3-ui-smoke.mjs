// T028.3 Step 3b 批 3：UI 冒烟（architecture workflow Step 3「放置链真实消费 + 色点 UI
// 换卡放置一轮」）。路径沿 028.2 批 3 先例：ed-browser__toggle → 分类 chip（building）
// → ed-card preset-dot 色点换卡（localStorage 持久化）→ ed-card__main 激活 → canvas
// pointer 点击放置（真实命令管线）→ stats objects/tri 对账 → 截图。
// 预期账目：两柜（teal-green + default）= tri 878 = 14 + 4×216 / dc 27 = 3 + 6×2桶×2。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.3/frames';
const ID = 'asset_power_cabinet';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02803bConsole3 = [];
    const push = (level) => (...a) => window.__t02803bConsole3.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    localStorage.removeItem('t3d-editor.asset-presets');
    return 'ready';
  })()`);

  const results = {};
  const sleepJs = 'const sleep=(ms)=>new Promise((r)=>setTimeout(r,ms));';

  // ── 1. 打开资产浏览器 + 配电柜卡 DOM 断言（色点条 2 dots + swatch 色 + building 分类）──
  const renderCheck = await evalJs(`(async () => { ${sleepJs}
    let tgl = null; for (let i = 0; i < 30 && !tgl; i++) { tgl = document.querySelector('.ed-browser__toggle'); if (!tgl) await sleep(500); }
    if (!tgl) return 'no-toggle';
    let card = null;
    for (let i = 0; i < 12 && !card; i++) { card = document.querySelector('.ed-card[data-asset-id="${ID}"]'); if (!card) tgl.click(); await sleep(800); }
    if (!card) return 'no-card';
    const bld = [...document.querySelectorAll('.ed-chip')].find((c) => c.textContent.trim().startsWith('building'));
    if (bld) { bld.click(); await sleep(700); }
    const dots = [...card.querySelectorAll('.ed-card__preset-dot')];
    return {
      cardFound: true,
      chipBuilding: !!bld,
      cardName: card.querySelector('.ed-card__name')?.textContent ?? null,
      dotCount: dots.length,
      dotTitles: dots.map((d) => d.title),
      dotSwatches: dots.map((d) => d.style.backgroundColor),
      storeBefore: localStorage.getItem('t3d-editor.asset-presets'),
    };
  })()`);
  results.renderCheck = renderCheck;
  if (typeof renderCheck === 'string') {
    results.error = 'render-check-failed: ' + renderCheck;
    writeFileSync('docs/acceptance/t028/028.3/tools/batch3-ui-smoke.result.json', JSON.stringify(results, null, 2));
    return results;
  }
  await screenshot(`${FRAMES}/ui-browser-card.png`);

  // ── 2. 点青绿色点 → 持久化断言 ──
  const selectCheck = await evalJs(`(() => {
    const card = document.querySelector('.ed-card[data-asset-id="${ID}"]');
    const dots = [...card.querySelectorAll('.ed-card__preset-dot')];
    const target = dots.find((d) => d.title.includes('青绿')) ?? dots[1];
    target.click();
    return {
      clicked: target.title,
      activeAfter: [...card.querySelectorAll('.ed-card__preset-dot')].map((d) => d.className.includes('--on')),
      store: localStorage.getItem('t3d-editor.asset-presets'),
    };
  })()`);
  results.selectCheck = selectCheck;

  // ── 3. 激活配电柜卡 → canvas 点击放置（青绿柜 A）──
  await evalJs(`document.querySelector('.ed-card[data-asset-id="${ID}"] .ed-card__main').click()`);
  await sleep(500);
  const beforePlace = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`(() => { const c = document.querySelector('canvas');
    c.dispatchEvent(new PointerEvent('pointermove', { clientX: 900, clientY: 430, button: 0, bubbles: true }));
    return 'moved'; })()`);
  await sleep(1200);
  await evalJs(`(() => { const c = document.querySelector('canvas');
    c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 900, clientY: 430, button: 0, bubbles: true }));
    c.dispatchEvent(new PointerEvent('pointerup', { clientX: 900, clientY: 430, button: 0, bubbles: true }));
    return 'placed-A'; })()`);
  await sleep(1200);
  const afterPlaceA = await evalJs(`window.__tree3aPerf.stats()`);

  // ── 4. 换默认电气灰色点 → 连续放置（电气灰柜 B——同场两卡并置）──
  const switchCheck = await evalJs(`(() => {
    const card = document.querySelector('.ed-card[data-asset-id="${ID}"]');
    const dots = [...card.querySelectorAll('.ed-card__preset-dot')];
    dots[0].click();
    return { store: localStorage.getItem('t3d-editor.asset-presets') };
  })()`);
  await sleep(400);
  await evalJs(`(() => { const c = document.querySelector('canvas');
    c.dispatchEvent(new PointerEvent('pointermove', { clientX: 1100, clientY: 460, button: 0, bubbles: true }));
    return 'moved2'; })()`);
  await sleep(1200);
  await evalJs(`(() => { const c = document.querySelector('canvas');
    c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 1100, clientY: 460, button: 0, bubbles: true }));
    c.dispatchEvent(new PointerEvent('pointerup', { clientX: 1100, clientY: 460, button: 0, bubbles: true }));
    return 'placed-B'; })()`);
  await sleep(1200);
  await evalJs(`document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`);
  await sleep(800);
  const afterPlaceB = await evalJs(`window.__tree3aPerf.stats()`);
  await screenshot(`${FRAMES}/ui-place-two-cards.png`);
  results.placeFlow = {
    objectsBefore: beforePlace.objects,
    objectsAfterA: afterPlaceA.objects,
    objectsAfterB: afterPlaceB.objects,
    triAfterA: afterPlaceA.triangles,
    triAfterB: afterPlaceB.triangles,
    dcAfterB: afterPlaceB.drawCalls,
    switchCheck,
  };

  // ── 5. 视角取景再拍一张（UI 放置的两柜同框——双卡色差可辨）──
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 90, elevationDeg: 14, distance: 8 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(900);
  await screenshot(`${FRAMES}/ui-place-two-cards-framed.png`);
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);

  results.console = await evalJs(`window.__t02803bConsole3`);
  writeFileSync('docs/acceptance/t028/028.3/tools/batch3-ui-smoke.result.json', JSON.stringify(results, null, 2));
  return {
    renderOk: results.renderCheck.cardFound,
    dots: results.renderCheck.dotCount,
    swatches: results.renderCheck.dotSwatches,
    storeAfterSelect: results.selectCheck.store,
    objects: [beforePlace.objects, afterPlaceA.objects, afterPlaceB.objects],
    triB: afterPlaceB.triangles,
    dcB: afterPlaceB.drawCalls,
    consoleCount: (results.console || []).length,
  };
};
