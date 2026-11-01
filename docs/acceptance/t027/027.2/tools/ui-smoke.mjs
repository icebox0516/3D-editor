// T027.2 UI 冒烟批（027.1 _rebuild2-ui 同源 + 027.1 教训吸收）：
//   - 断言通道 = DOM / localStorage / renderer stats（**不依赖** __uiDebugStore/__sceneManager——
//     027.1 S-1 教训：该二通道从未挂载，靠它断言 = 假阴性）
//   - 渲染态证明 = 截图差分（ghost→落地像素三态）
//   - console 采集：合成 PointerEvent 的 setPointerCapture NotFoundError = 已知工具伪影
//     （027.2 Step 2 已证与资产零相关）——判读时按类排除，其余不可放过
const FRAMES = 'docs/acceptance/t027/027.2/frames';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5291');
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`localStorage.removeItem('t3d-editor.asset-presets')`);
  await navigate('http://localhost:5291');
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02702UiConsole = [];
    const push = (level) => (...a) => window.__t02702UiConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  const sleepJs = 'const sleep=(ms)=>new Promise((r)=>setTimeout(r,ms));';
  // ① 展开浏览器 + nature 分栏（DOM 重试）
  const expand = await evalJs(`(async () => {
    ${sleepJs}
    let tgl = null;
    for (let i = 0; i < 30 && !tgl; i++) { tgl = document.querySelector('.ed-browser__toggle'); if (!tgl) await sleep(500); }
    if (!tgl) return { expanded: false, reason: 'toggle-not-found' };
    const vis = () => { const c = document.querySelector('.ed-card[data-asset-id="asset_tree_stump"]'); return !!c && c.offsetParent !== null; };
    for (let i = 0; i < 10 && !vis(); i++) { tgl.click(); await sleep(700); }
    return { expanded: vis() };
  })()`);
  const chip = await evalJs(`(async () => {
    ${sleepJs}
    let chips = [];
    for (let i = 0; i < 20 && chips.length === 0; i++) { chips = [...document.querySelectorAll('.ed-chip')]; if (!chips.length) await sleep(500); }
    const nat = chips.find((c) => c.textContent.trim().startsWith('nature'));
    if (!nat) return { found: false, labels: chips.map((c) => c.textContent.trim()) };
    nat.click(); await sleep(700);
    const cards = [...document.querySelectorAll('.ed-card')].map((c) => c.dataset.assetId);
    return { found: true, chipText: nat.textContent.trim(), active: nat.className.includes('--active'), cards };
  })()`);
  // ② 树桩卡：名称 + 缩略图（img data:uri 加载）
  const thumb = await evalJs(`(() => {
    const card = document.querySelector('.ed-card[data-asset-id="asset_tree_stump"]');
    const img = card ? card.querySelector('.ed-card__thumb img') : null;
    return {
      name: card?.querySelector('.ed-card__name')?.textContent,
      thumbSrcOk: img ? img.src.startsWith('data:image') : false,
      thumbLoaded: img ? (img.complete && img.naturalWidth > 0) : false,
      naturalW: img?.naturalWidth, naturalH: img?.naturalHeight,
    };
  })()`);
  await screenshot(`${FRAMES}/ui-01-nature-chip.png`);
  // ③ 双色点（titles 序 = presets 声明序）
  const dots = await evalJs(`(async () => {
    ${sleepJs}
    let ds = [];
    for (let i = 0; i < 20 && ds.length === 0; i++) {
      const card = document.querySelector('.ed-card[data-asset-id="asset_tree_stump"]');
      if (card) ds = [...card.querySelectorAll('.ed-card__preset-dot')];
      if (!ds.length) await sleep(500);
    }
    return { count: ds.length, titles: ds.map((d) => d.title), store: localStorage.getItem('t3d-editor.asset-presets') };
  })()`);

  // ④ 放置链：Esc 清选中（收起浏览器→重展开）→ 点卡 → ghost → 落地（截图三态 + stats 对账）
  await evalJs(`(() => { document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return 'esc'; })()`);
  await sleep(400);
  await evalJs(`(async () => { ${sleepJs} const vis = () => { const c = document.querySelector('.ed-card[data-asset-id="asset_tree_stump"]'); return !!c && c.offsetParent !== null; }; for (let i = 0; i < 4 && !vis(); i++) { document.querySelector('.ed-browser__toggle')?.click(); await sleep(700); } return 'reopened'; })()`);
  const stats0 = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`(async () => { ${sleepJs} let main = null; for (let i = 0; i < 10 && !main; i++) { main = document.querySelector('.ed-card[data-asset-id="asset_tree_stump"] .ed-card__main'); if (!main) await sleep(500); } if (main) main.click(); return main ? 'card-clicked' : 'no-card'; })()`);
  await sleep(600);
  await evalJs(`(() => { const c = document.querySelector('canvas'); c.dispatchEvent(new PointerEvent('pointermove', { clientX: 960, clientY: 470, button: 0, bubbles: true })); return 'ghost-moved'; })()`);
  await sleep(1500);
  await screenshot(`${FRAMES}/ui-02-ghost.png`);
  await evalJs(`(() => {
    const c = document.querySelector('canvas');
    c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 960, clientY: 470, button: 0, bubbles: true }));
    c.dispatchEvent(new PointerEvent('pointerup', { clientX: 960, clientY: 470, button: 0, bubbles: true }));
    return 'placed';
  })()`);
  await sleep(1800);
  const stats1 = await evalJs(`window.__tree3aPerf.stats()`);
  await screenshot(`${FRAMES}/ui-03-placed.png`);

  // ⑤ 换卡 decayed：重展开 → 点色点 → store → 重载激活态 → 放置第二轮（decayed 落地）
  const decayedClick = await evalJs(`(async () => {
    ${sleepJs}
    const vis = () => { const c = document.querySelector('.ed-card[data-asset-id="asset_tree_stump"]'); return !!c && c.offsetParent !== null; };
    for (let i = 0; i < 4 && !vis(); i++) { document.querySelector('.ed-browser__toggle')?.click(); await sleep(700); }
    let ds = [];
    for (let i = 0; i < 20 && ds.length < 2; i++) {
      const card = document.querySelector('.ed-card[data-asset-id="asset_tree_stump"]');
      if (card) ds = [...card.querySelectorAll('.ed-card__preset-dot')];
      if (ds.length < 2) await sleep(500);
    }
    if (ds.length < 2) return { clicked: false, ds: ds.length };
    ds[1].click(); await sleep(400);
    return { clicked: true, store: localStorage.getItem('t3d-editor.asset-presets') };
  })()`);
  await navigate('http://localhost:5291');
  await sleep(3500);
  await evalJs(`(() => { window.__t02702UiConsole = window.__t02702UiConsole || []; const push = (l) => (...a) => window.__t02702UiConsole.push(l + ':' + a.map(String).join(' ')); console.error = push('error'); console.warn = push('warn'); return 'c2'; })()`);
  await evalJs(`(async () => { ${sleepJs} let tgl = null; for (let i = 0; i < 20 && !tgl; i++) { tgl = document.querySelector('.ed-browser__toggle'); if (!tgl) await sleep(500); } if (!tgl) return 'no-toggle'; const vis = () => { const c = document.querySelector('.ed-card[data-asset-id="asset_tree_stump"]'); return !!c && c.offsetParent !== null; }; for (let i = 0; i < 10 && !vis(); i++) { tgl.click(); await sleep(700); } return 'exp2'; })()`);
  const activeReload = await evalJs(`(() => {
    const ds = [...document.querySelectorAll('.ed-card[data-asset-id="asset_tree_stump"] .ed-card__preset-dot')];
    return { active: ds.map((d) => d.className.includes('--on')), store: localStorage.getItem('t3d-editor.asset-presets') };
  })()`);
  await screenshot(`${FRAMES}/ui-04-reload-decayed.png`);
  // decayed 落地：Esc → 重展开 → 点卡 → ghost → 落地
  await evalJs(`(() => { document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return 'esc2'; })()`);
  await sleep(400);
  await evalJs(`(async () => { ${sleepJs} const vis = () => { const c = document.querySelector('.ed-card[data-asset-id="asset_tree_stump"]'); return !!c && c.offsetParent !== null; }; for (let i = 0; i < 4 && !vis(); i++) { document.querySelector('.ed-browser__toggle')?.click(); await sleep(700); } return 'reopened2'; })()`);
  await evalJs(`(async () => { ${sleepJs} let main = null; for (let i = 0; i < 10 && !main; i++) { main = document.querySelector('.ed-card[data-asset-id="asset_tree_stump"] .ed-card__main'); if (!main) await sleep(500); } if (main) main.click(); return main ? 'clicked' : 'no-card'; })()`);
  await sleep(500);
  await evalJs(`(() => { const c = document.querySelector('canvas'); c.dispatchEvent(new PointerEvent('pointermove', { clientX: 880, clientY: 460, button: 0, bubbles: true })); return 'ghost2'; })()`);
  await sleep(1200);
  await screenshot(`${FRAMES}/ui-05-ghost-decayed.png`);
  await evalJs(`(() => {
    const c = document.querySelector('canvas');
    c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 880, clientY: 460, button: 0, bubbles: true }));
    c.dispatchEvent(new PointerEvent('pointerup', { clientX: 880, clientY: 460, button: 0, bubbles: true }));
    return 'placed-decayed';
  })()`);
  await sleep(1800);
  const stats2 = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`(() => { const c = document.querySelector('canvas'); c.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true })); return 'home'; })()`);
  await sleep(1500);
  await screenshot(`${FRAMES}/ui-06-decayed-placed.png`);

  const consoleLog = await evalJs('window.__t02702UiConsole');
  return {
    expand, chip, thumb, dots,
    placeStats: { before: { dc: stats0.drawCalls, tri: stats0.triangles }, afterGhostPlaced: { dc: stats1.drawCalls, tri: stats1.triangles }, afterDecayedPlaced: { dc: stats2.drawCalls, tri: stats2.triangles } },
    decayedClick, activeReload, consoleLog,
  };
};
