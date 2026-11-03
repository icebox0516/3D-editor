// 诊断：pointerdown 路由到 viewport 元件了吗？工具放置了吗？对象进场景了吗？
const ID = 'asset_stepping_stone';
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const sleepJs = 'const sleep=(ms)=>new Promise((r)=>setTimeout(r,ms));';
  // 找 viewport 元件（canvas 的父链）+ 挂诊断监听
  const setup = await evalJs(`(() => {
    window.__dbg = [];
    const cv = document.querySelector('canvas');
    let el = cv, chain = [];
    for (let i = 0; i < 4 && el; i++) { chain.push(el.tagName + '.' + (el.className || '').slice(0, 30)); el = el.parentElement; }
    // 全部候选元件挂诊断（canvas + 各级父）
    el = cv;
    for (let i = 0; i < 4 && el; i++) {
      el.addEventListener('pointerdown', ((tag) => (e) => window.__dbg.push(['down@' + tag, e.clientX, e.clientY, e.button, e.isTrusted]))(el.tagName + i), true);
      el = el.parentElement;
    }
    return { chain, canvasRect: (() => { const r = cv.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; })() };
  })()`);
  // 开浏览器 + 点卡
  await evalJs(`(async () => { ${sleepJs} let tgl = null; for (let i = 0; i < 30 && !tgl; i++) { tgl = document.querySelector('.ed-browser__toggle'); if (!tgl) await sleep(500); } const vis = () => { const c = document.querySelector('.ed-card[data-asset-id="${ID}"]'); return !!c && c.offsetParent !== null; }; for (let i = 0; i < 10 && !vis(); i++) { tgl.click(); await sleep(700); } return 'opened'; })()`);
  await evalJs(`(async () => { ${sleepJs} let main = null; for (let i = 0; i < 10 && !main; i++) { main = document.querySelector('.ed-card[data-asset-id="${ID}"] .ed-card__main'); if (!main) await sleep(500); } if (main) main.click(); return 'clicked'; })()`);
  await sleep(500);
  await evalJs(`(() => { const c = document.querySelector('canvas'); c.dispatchEvent(new PointerEvent('pointermove', { clientX: 960, clientY: 640, button: 0, bubbles: true, cancelable: true, isPrimary: true, pointerId: 1, pointerType: 'mouse' })); return 'mv'; })()`);
  await sleep(900);
  const ghost = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`(() => { const c = document.querySelector('canvas'); c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 960, clientY: 640, button: 0, bubbles: true, cancelable: true, isPrimary: true, pointerId: 1, pointerType: 'mouse' })); c.dispatchEvent(new PointerEvent('pointerup', { clientX: 960, clientY: 640, button: 0, bubbles: true, cancelable: true, isPrimary: true, pointerId: 1, pointerType: 'mouse' })); return 'click'; })()`);
  await sleep(1400);
  const after = await evalJs(`window.__tree3aPerf.stats()`);
  const dbg = await evalJs(`window.__dbg`);
  // 状态栏 objects 计数（真场景对象数）
  const statusBar = await evalJs(`(() => { const t = [...document.querySelectorAll('*')].filter((e) => /^OBJECTS/.test(e.textContent) && e.children.length === 0); return t.map((e) => e.textContent).slice(0, 3); })()`);
  return { setup, ghostTri: ghost.triangles, afterTri: after.triangles, dbg, statusBar };
};
