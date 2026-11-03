// 诊断 2：chain-ui 同构条件（place+view+freeze 后 UI 点击）vs boot 条件；加 console 采集 + 大纲计数
const ID = 'asset_stepping_stone';
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const sleepJs = 'const sleep=(ms)=>new Promise((r)=>setTimeout(r,ms));';
  await evalJs(`(() => { window.__dbg2con = []; const push=(l)=>(...a)=>window.__dbg2con.push(l+':'+a.map(String).join(' ').slice(0,200)); console.error=push('E'); console.warn=push('W'); return 'con'; })()`);
  // 大纲对象计数读取器
  const outlineCount = `(() => { const els = [...document.querySelectorAll('[class*="outline"] [class*="item"], [class*="outline"] li')]; return els.length; })()`;
  const o0 = await evalJs(outlineCount);
  // 条件 A：boot 相机直接试
  await evalJs(`(async () => { ${sleepJs} let tgl = null; for (let i = 0; i < 30 && !tgl; i++) { tgl = document.querySelector('.ed-browser__toggle'); if (!tgl) await sleep(500); } const vis = () => { const c = document.querySelector('.ed-card[data-asset-id="${ID}"]'); return !!c && c.offsetParent !== null; }; for (let i = 0; i < 10 && !vis(); i++) { tgl.click(); await sleep(700); } return 'opened'; })()`);
  await evalJs(`(async () => { ${sleepJs} let main = null; for (let i = 0; i < 10 && !main; i++) { main = document.querySelector('.ed-card[data-asset-id="${ID}"] .ed-card__main'); if (!main) await sleep(500); } if (main) main.click(); return 'clicked'; })()`);
  await sleep(400);
  await evalJs(`(() => { const c = document.querySelector('canvas'); c.dispatchEvent(new PointerEvent('pointermove', { clientX: 960, clientY: 640, button: 0, bubbles: true })); return 'mvA'; })()`);
  await sleep(800);
  const triA1 = (await evalJs(`window.__tree3aPerf.stats()`)).triangles;
  await evalJs(`(() => { const c = document.querySelector('canvas'); c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 960, clientY: 640, button: 0, bubbles: true })); c.dispatchEvent(new PointerEvent('pointerup', { clientX: 960, clientY: 640, button: 0, bubbles: true })); return 'clickA'; })()`);
  await sleep(1200);
  const triA2 = (await evalJs(`window.__tree3aPerf.stats()`)).triangles;
  const oA = await evalJs(outlineCount);
  await evalJs(`(() => { document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return 'escA'; })()`);
  await sleep(600);
  // 条件 B：chain-ui 同构（place + view + freeze 后再 arm + click）
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: ID, count: 2, seedBase: 64, jitter: false, spacing: 0.62 })})`);
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 42, distance: 6.5 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(700);
  const triB0 = (await evalJs(`window.__tree3aPerf.stats()`)).triangles;
  await evalJs(`(async () => { ${sleepJs} const vis = () => { const c = document.querySelector('.ed-card[data-asset-id="${ID}"]'); return !!c && c.offsetParent !== null; }; for (let i = 0; i < 4 && !vis(); i++) { document.querySelector('.ed-browser__toggle')?.click(); await sleep(700); } return 'reopen'; })()`);
  await evalJs(`(async () => { ${sleepJs} let main = null; for (let i = 0; i < 10 && !main; i++) { main = document.querySelector('.ed-card[data-asset-id="${ID}"] .ed-card__main'); if (!main) await sleep(500); } if (main) main.click(); return 'clickedB'; })()`);
  await sleep(400);
  await evalJs(`(() => { const c = document.querySelector('canvas'); c.dispatchEvent(new PointerEvent('pointermove', { clientX: 960, clientY: 640, button: 0, bubbles: true })); return 'mvB'; })()`);
  await sleep(800);
  const triB1 = (await evalJs(`window.__tree3aPerf.stats()`)).triangles;
  await evalJs(`(() => { const c = document.querySelector('canvas'); c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 960, clientY: 640, button: 0, bubbles: true })); c.dispatchEvent(new PointerEvent('pointerup', { clientX: 960, clientY: 640, button: 0, bubbles: true })); return 'clickB'; })()`);
  await sleep(1200);
  const triB2 = (await evalJs(`window.__tree3aPerf.stats()`)).triangles;
  const con = await evalJs(`window.__dbg2con`);
  return { o0, triA: { ghost: triA1, after: triA2, outline: oA }, triB: { base: triB0, ghost: triB1, after: triB2 }, console: con };
};
