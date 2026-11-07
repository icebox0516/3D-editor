// T028.5 Step 3b 批 3：UI 冒烟（architecture workflow Step 3「放置链真实消费 +
// 色点 UI 放置一轮」——双卡版沿 028.3 先例：色点条 2 dot〔default 红棕 #8a5a3a =
// rgb(138,90,58) + carbonized 碳化棕 #5e3a28 = rgb(94,58,40)〕换卡 + localStorage
// 持久化 + 真实命令管线放置 tri 对账）。
// 预期账目：单廊 = tri 2902 = 14 + 2×1444 / dc 7 = 3 + 2 groups×2 pass；
// 放置态 triA = 14 + 2×1444 + 1444〔ghost 单 pass〕→ triB 两廊落地 = 14 + 4×1444。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.5/frames';
const ID = 'asset_pergola_corridor';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02805bConsole3 = [];
    const push = (level) => (...a) => window.__t02805bConsole3.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    localStorage.removeItem('t3d-editor.asset-presets');
    return 'ready';
  })()`);

  const results = {};
  const sleepJs = 'const sleep=(ms)=>new Promise((r)=>setTimeout(r,ms));';

  // ── 1. 打开资产浏览器 + 连廊卡 DOM 断言（2 dots + swatch 逐位 + building 分类）──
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
    writeFileSync('docs/acceptance/t028/028.5/tools/batch3-ui-smoke.result.json', JSON.stringify(results, null, 2));
    return results;
  }
  await screenshot(`${FRAMES}/ui-browser-card.png`);

  // ── 2. 色点换卡（carbonized 第二点 → localStorage 持久化 + --on 态）──
  const selectCheck = await evalJs(`(async () => { ${sleepJs}
    const card = document.querySelector('.ed-card[data-asset-id="${ID}"]');
    const dots = [...card.querySelectorAll('.ed-card__preset-dot')];
    const target = dots[1];
    if (!target) return { error: 'no-second-dot' };
    target.click();
    await sleep(400);
    return {
      clicked: target.title,
      activeAfter: [...card.querySelectorAll('.ed-card__preset-dot')].map((d) => d.className.includes('--on')),
      store: localStorage.getItem('t3d-editor.asset-presets'),
    };
  })()`);
  results.selectCheck = selectCheck;

  // ── 3. 激活连廊卡 → canvas 点击放置（真实命令管线 CreateObjectCommand；carbonized 卡）──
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
  await screenshot(`${FRAMES}/ui-place-one-carbonized.png`);

  // ── 4. 回 default 色点后第二次放置（同卡同槽 ×2——换卡后放置链持续正确）──
  await evalJs(`(() => { const dots = document.querySelectorAll('.ed-card[data-asset-id="${ID}"] .ed-card__preset-dot');
    dots[0].click(); return 'back-to-default'; })()`);
  await sleep(400);
  await evalJs(`(() => { const c = document.querySelector('canvas');
    c.dispatchEvent(new PointerEvent('pointermove', { clientX: 1150, clientY: 460, button: 0, bubbles: true }));
    return 'moved2'; })()`);
  await sleep(1200);
  await evalJs(`(() => { const c = document.querySelector('canvas');
    c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 1150, clientY: 460, button: 0, bubbles: true }));
    c.dispatchEvent(new PointerEvent('pointerup', { clientX: 1150, clientY: 460, button: 0, bubbles: true }));
    return 'placed-B'; })()`);
  await sleep(1200);
  await evalJs(`document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`);
  await sleep(800);
  const afterPlaceB = await evalJs(`window.__tree3aPerf.stats()`);
  await screenshot(`${FRAMES}/ui-place-two.png`);
  results.placeFlow = {
    objectsBefore: beforePlace.objects,
    objectsAfterA: afterPlaceA.objects,
    objectsAfterB: afterPlaceB.objects,
    triAfterA: afterPlaceA.triangles,
    triAfterB: afterPlaceB.triangles,
    dcAfterA: afterPlaceA.drawCalls,
    dcAfterB: afterPlaceB.drawCalls,
    storeAfterPlace: await evalJs(`localStorage.getItem('t3d-editor.asset-presets')`),
  };

  // ── 5. localStorage 持久化跨刷新（store 保持 = D44 换卡持久化语义）──
  await navigate('http://localhost:5173');
  await sleep(3000);
  results.storeAfterReload = await evalJs(`localStorage.getItem('t3d-editor.asset-presets')`);

  // ── 6. 视角取景（UI 放置双廊同框帧——长轴向斜视）──
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 12, distance: 24 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(900);
  await screenshot(`${FRAMES}/ui-place-two-framed.png`);
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);

  results.console = await evalJs(`window.__t02805bConsole3`);
  writeFileSync('docs/acceptance/t028/028.5/tools/batch3-ui-smoke.result.json', JSON.stringify(results, null, 2));
  return {
    renderOk: results.renderCheck.cardFound,
    dots: results.renderCheck.dotCount,
    swatches: results.renderCheck.dotSwatches,
    cardName: results.renderCheck.cardName,
    storeAfterSelect: results.selectCheck.store,
    storeAfterReload: results.storeAfterReload,
    objects: [beforePlace.objects, afterPlaceA.objects, afterPlaceB.objects],
    triA: afterPlaceA.triangles,
    triB: afterPlaceB.triangles,
    dcB: afterPlaceB.drawCalls,
    consoleCount: (results.console || []).length,
  };
};
