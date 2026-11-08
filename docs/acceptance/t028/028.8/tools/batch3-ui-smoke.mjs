// T028.8 Step 3b 批 3：UI 冒烟（放置链真实消费 + 色点 UI 放置一轮——双卡版沿
// 028.3/028.5/028.6/028.7 先例：色点条 2 dot〔default 银白 #c9cdd1 = rgb(201,205,209)
// + dark-grey 深灰 #3f4347 = rgb(63,67,71)〕换卡 + localStorage 持久化 + 回默认卡
// 省略不落盘 + 真实命令管线放置 tri 对账）。
// 预期账目：单门架 = tri 182 = 14 + 2×84 / dc 9 = 3 + 3 groups×2 pass；
// 放置态 triA = 14 + 2×84 + 84〔ghost 单 pass〕= 262 → triB 两门架落地
// = 14 + 4×84 = 350 / dcB 15 = 3 + 2桶×3groups×2pass（两色卡两 sourceKey 两桶）。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.8/frames';
const ID = 'asset_entrance_gate';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02808bConsole3 = [];
    const push = (level) => (...a) => window.__t02808bConsole3.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    localStorage.removeItem('t3d-editor.asset-presets');
    return 'ready';
  })()`);

  const results = {};
  const sleepJs = 'const sleep=(ms)=>new Promise((r)=>setTimeout(r,ms));';

  // ── 1. 打开资产浏览器 + 门架卡 DOM 断言（2 dots + swatch 逐位 + building 分类）──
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
    writeFileSync('docs/acceptance/t028/028.8/tools/batch3-ui-smoke.result.json', JSON.stringify(results, null, 2));
    return results;
  }
  await screenshot(`${FRAMES}/ui-browser-card.png`);

  // ── 2. 色点换卡（dark-grey 第二点 → localStorage 持久化 + --on 态）──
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

  // ── 3. 激活门架卡 → canvas 点击放置（真实命令管线 CreateObjectCommand；dark-grey 卡）──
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
  await screenshot(`${FRAMES}/ui-place-one-grey.png`);

  // ── 4. 回 default 色点后第二次放置（换卡后放置链持续正确 + 回默认省略落盘语义）──
  await evalJs(`(() => { const dots = document.querySelectorAll('.ed-card[data-asset-id="${ID}"] .ed-card__preset-dot');
    dots[0].click(); return 'back-to-default'; })()`);
  await sleep(400);
  const storeAfterBackToDefault = await evalJs(`localStorage.getItem('t3d-editor.asset-presets')`);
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
    storeAfterSelect: results.selectCheck.store,
    storeAfterBackToDefault,
    storeAfterPlace: await evalJs(`localStorage.getItem('t3d-editor.asset-presets')`),
  };

  // ── 4.5 终审补齐：console 收集器在刷新前读取（原版在 navigate 刷新后才读 →
  //     undefined 被序列化省略——批 3 console 零错误无产物支撑，独立终审推翻项②）──
  const consoleBeforeReload = await evalJs(`window.__t02808bConsole3`);

  // ── 5. localStorage 持久化跨刷新 ──
  await navigate('http://localhost:5173');
  await sleep(3000);
  results.storeAfterReload = await evalJs(`localStorage.getItem('t3d-editor.asset-presets')`);

  // ── 6. 视角取景（UI 放置双门架同框帧——注：刷新已清场景，此帧为空场景记档 O-2）──
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 10, distance: 16 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(900);
  await screenshot(`${FRAMES}/ui-place-two-framed.png`);
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);

  results.console = consoleBeforeReload;
  writeFileSync('docs/acceptance/t028/028.8/tools/batch3-ui-smoke.result.json', JSON.stringify(results, null, 2));
  return {
    renderOk: results.renderCheck.cardFound,
    dots: results.renderCheck.dotCount,
    swatches: results.renderCheck.dotSwatches,
    cardName: results.renderCheck.cardName,
    chipBuilding: results.renderCheck.chipBuilding,
    storeAfterSelect: results.selectCheck.store,
    storeAfterBackToDefault,
    objects: [beforePlace.objects, afterPlaceA.objects, afterPlaceB.objects],
    triA: afterPlaceA.triangles,
    triB: afterPlaceB.triangles,
    dcA: afterPlaceA.drawCalls,
    dcB: afterPlaceB.drawCalls,
    consoleCount: (results.console || []).length,
  };
};
