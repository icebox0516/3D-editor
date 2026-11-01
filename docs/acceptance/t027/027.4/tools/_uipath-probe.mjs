// T027.4 Step 4 UI 放置路径 tri 对账补探针：同 UI 链（点卡→放置）逐态采样 stats + 
// 场景对象清单（SceneManager 只读侧经 renderer.info 三态分解：放置前 / 放置后选中态 /
// Esc 取消选中后——分离「选中高亮 pass」与对象本体 tri）。
const ID = 'asset_deadwood';
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5297');
  await setViewport(1920, 1080);
  await sleep(3500);

  const sleepJs = 'const sleep=(ms)=>new Promise((r)=>setTimeout(r,ms));';
  await evalJs(`(async () => { ${sleepJs} let tgl = null; for (let i = 0; i < 30 && !tgl; i++) { tgl = document.querySelector('.ed-browser__toggle'); if (!tgl) await sleep(500); } const vis = () => { const c = document.querySelector('.ed-card[data-asset-id="${ID}"]'); return !!c && c.offsetParent !== null; }; for (let i = 0; i < 10 && !vis(); i++) { tgl.click(); await sleep(700); } return 'opened'; })()`);
  const s0 = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`(async () => { ${sleepJs} let main = null; for (let i = 0; i < 10 && !main; i++) { main = document.querySelector('.ed-card[data-asset-id="${ID}"] .ed-card__main'); if (!main) await sleep(500); } if (main) main.click(); return 'clicked'; })()`);
  await sleep(500);
  await evalJs(`(() => { const c = document.querySelector('canvas'); c.dispatchEvent(new PointerEvent('pointermove', { clientX: 960, clientY: 470, button: 0, bubbles: true })); return 'ghost'; })()`);
  await sleep(1000);
  const sg = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`(() => { const c = document.querySelector('canvas'); c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 960, clientY: 470, button: 0, bubbles: true })); c.dispatchEvent(new PointerEvent('pointerup', { clientX: 960, clientY: 470, button: 0, bubbles: true })); return 'placed'; })()`);
  await sleep(1500);
  const s1 = await evalJs(`window.__tree3aPerf.stats()`);
  // Esc 取消选中（选中高亮 pass 分离）
  await evalJs(`(() => { document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return 'esc'; })()`);
  await sleep(900);
  const s2 = await evalJs(`window.__tree3aPerf.stats()`);
  return {
    before: { dc: s0.drawCalls, tri: s0.triangles },
    ghost: { dc: sg.drawCalls, tri: sg.triangles },
    placedSelected: { dc: s1.drawCalls, tri: s1.triangles, obj: s1.objects },
    afterEsc: { dc: s2.drawCalls, tri: s2.triangles, obj: s2.objects },
  };
};
