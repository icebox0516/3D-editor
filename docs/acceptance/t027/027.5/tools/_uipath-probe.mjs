// T027.5 UI 放置路径稳态探针（027.4 _uipath-probe 同源）：低屏位点击（确保命中地面）
// 点卡 → ghost（低位）→ 落地 → Esc → 稳态 stats（对象应保持——deactivate 零 Command）
const ID = 'asset_stepping_stone';
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const sleepJs = 'const sleep=(ms)=>new Promise((r)=>setTimeout(r,ms));';
  await evalJs(`(async () => { ${sleepJs} let tgl = null; for (let i = 0; i < 30 && !tgl; i++) { tgl = document.querySelector('.ed-browser__toggle'); if (!tgl) await sleep(500); } const vis = () => { const c = document.querySelector('.ed-card[data-asset-id="${ID}"]'); return !!c && c.offsetParent !== null; }; for (let i = 0; i < 10 && !vis(); i++) { tgl.click(); await sleep(700); } return 'opened'; })()`);
  const s0 = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`(async () => { ${sleepJs} let main = null; for (let i = 0; i < 10 && !main; i++) { main = document.querySelector('.ed-card[data-asset-id="${ID}"] .ed-card__main'); if (!main) await sleep(500); } if (main) main.click(); return 'clicked'; })()`);
  await sleep(500);
  // 低位 pointermove（clientY 640——视口下部必命中地面）
  await evalJs(`(() => { const c = document.querySelector('canvas'); c.dispatchEvent(new PointerEvent('pointermove', { clientX: 960, clientY: 640, button: 0, bubbles: true })); return 'ghost-low'; })()`);
  await sleep(1200);
  const sg = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`(() => { const c = document.querySelector('canvas'); c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 960, clientY: 640, button: 0, bubbles: true })); c.dispatchEvent(new PointerEvent('pointerup', { clientX: 960, clientY: 640, button: 0, bubbles: true })); return 'placed'; })()`);
  await sleep(1500);
  const s1 = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`(() => { document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return 'esc'; })()`);
  await sleep(1000);
  const s2 = await evalJs(`window.__tree3aPerf.stats()`);
  return {
    before: { dc: s0.drawCalls, tri: s0.triangles },
    ghostLow: { dc: sg.drawCalls, tri: sg.triangles },
    placed: { dc: s1.drawCalls, tri: s1.triangles },
    afterEsc: { dc: s2.drawCalls, tri: s2.triangles },
  };
};
