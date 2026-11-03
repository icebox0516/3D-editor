// T027.5 Step 4 UI 冒烟 v2（027.4 step4-ui-smoke 同源适配 stepping_stone 三卡）：
// nature 分栏第五件（汀步石）+ 缩略图 + 三卡色点（灰青 #67707a / 黄褐 #b08a4f / 苔面
// #7b8760——meta preset swatch 同源断言）+ ghost→落地→换卡 moss 像素三态 + localStorage
// 重载激活态 + stats 对账。
// v2 修正（boot 态放置对象不渲染——_place-debug2 A/B 实证：boot 相机下 UI 点击 commit
// 后对象不入渲染账〔ghost 在/对象缺〕；place+view+freeze 取景态同路径全正常 tri 精确〕：
// 放置链改为取景态执行（place() 两墩标尺对作场景准备 = in-frame 尺度锚 + 027.4 同构图）。
// console 采集排除合成 PointerEvent 伪影类（027.2 在档）。
const FRAMES = 'docs/acceptance/t027/027.5/frames/step4';
const ID = 'asset_stepping_stone';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`localStorage.removeItem('t3d-editor.asset-presets')`);
  await navigate('http://localhost:5173');
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02705UiConsole = [];
    const push = (level) => (...a) => window.__t02705UiConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-ui-on';
  })()`);

  const sleepJs = 'const sleep=(ms)=>new Promise((r)=>setTimeout(r,ms));';
  const openBrowser = () => evalJs(`(async () => { ${sleepJs} const vis = () => { const c = document.querySelector('.ed-card[data-asset-id="${ID}"]'); return !!c && c.offsetParent !== null; }; for (let i = 0; i < 6 && !vis(); i++) { document.querySelector('.ed-browser__toggle')?.click(); await sleep(700); } return 'opened'; })()`);

  // ① 展开浏览器 + nature 分栏（nature 第五件）
  const expand = await evalJs(`(async () => {
    ${sleepJs}
    let tgl = null;
    for (let i = 0; i < 30 && !tgl; i++) { tgl = document.querySelector('.ed-browser__toggle'); if (!tgl) await sleep(500); }
    if (!tgl) return { expanded: false, reason: 'toggle-not-found' };
    const vis = () => { const c = document.querySelector('.ed-card[data-asset-id="${ID}"]'); return !!c && c.offsetParent !== null; };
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
  // ② 汀步石卡：名称 + 缩略图 + 分栏序
  const card = await evalJs(`(() => {
    const el = document.querySelector('.ed-card[data-asset-id="${ID}"]');
    const img = el ? el.querySelector('.ed-card__thumb img') : null;
    const name = el?.querySelector('.ed-card__name')?.textContent;
    const order = [...document.querySelectorAll('.ed-card')].map((c) => c.dataset.assetId);
    return {
      name, order,
      thumbSrcOk: img ? img.src.startsWith('data:image') : false,
      thumbLoaded: img ? (img.complete && img.naturalWidth > 0) : false,
      naturalW: img?.naturalWidth, naturalH: img?.naturalHeight,
    };
  })()`);
  await screenshot(`${FRAMES}/ui-01-nature-chip.png`);
  // ③ 三卡色点（titles 序 = presets 声明序：灰青/黄褐/苔面）
  const dots = await evalJs(`(async () => {
    ${sleepJs}
    let ds = [];
    for (let i = 0; i < 20 && ds.length === 0; i++) {
      const el = document.querySelector('.ed-card[data-asset-id="${ID}"]');
      if (el) ds = [...el.querySelectorAll('.ed-card__preset-dot')];
      if (!ds.length) await sleep(500);
    }
    return { count: ds.length, titles: ds.map((d) => d.title), swatches: ds.map((d) => getComputedStyle(d).backgroundColor), store: localStorage.getItem('t3d-editor.asset-presets') };
  })()`);

  // ── 放置链（v2 取景态）：场景准备（标尺对 + view + freeze）→ Esc → 点卡 → ghost → 落地 ──
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: ID, count: 2, seedBase: 64, jitter: false, spacing: 0.62 })})`);
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 42, distance: 6.5 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(800);
  const stats0 = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`(() => { document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return 'esc'; })()`);
  await sleep(400);
  await openBrowser();
  await evalJs(`(async () => { ${sleepJs} let main = null; for (let i = 0; i < 10 && !main; i++) { main = document.querySelector('.ed-card[data-asset-id="${ID}"] .ed-card__main'); if (!main) await sleep(500); } if (main) main.click(); return main ? 'card-clicked' : 'no-card'; })()`);
  await sleep(600);
  await evalJs(`(() => { const c = document.querySelector('canvas'); c.dispatchEvent(new PointerEvent('pointermove', { clientX: 960, clientY: 640, button: 0, bubbles: true })); return 'ghost-moved'; })()`);
  await sleep(1400);
  await screenshot(`${FRAMES}/ui-02-ghost.png`);
  const statsGhost = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`(() => {
    const c = document.querySelector('canvas');
    c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 960, clientY: 640, button: 0, bubbles: true }));
    c.dispatchEvent(new PointerEvent('pointerup', { clientX: 960, clientY: 640, button: 0, bubbles: true }));
    return 'placed';
  })()`);
  await sleep(1800);
  const stats1 = await evalJs(`window.__tree3aPerf.stats()`);
  await screenshot(`${FRAMES}/ui-03-placed.png`);
  // 稳态复探针（Esc 脱选中——对象应保持：deactivate 零 Command）
  await evalJs(`(() => { document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return 'esc-stable'; })()`);
  await sleep(1000);
  const statsStable = await evalJs(`window.__tree3aPerf.stats()`);

  // ── ⑤ 换卡 moss（第三点）：点色点 → store → 重载激活态 → moss 落地（取景态）────────
  const mossClick = await evalJs(`(async () => {
    ${sleepJs}
    const vis = () => { const c = document.querySelector('.ed-card[data-asset-id="${ID}"]'); return !!c && c.offsetParent !== null; };
    for (let i = 0; i < 4 && !vis(); i++) { document.querySelector('.ed-browser__toggle')?.click(); await sleep(700); }
    let ds = [];
    for (let i = 0; i < 20 && ds.length < 3; i++) {
      const el = document.querySelector('.ed-card[data-asset-id="${ID}"]');
      if (el) ds = [...el.querySelectorAll('.ed-card__preset-dot')];
      if (ds.length < 3) await sleep(500);
    }
    if (ds.length < 3) return { clicked: false, ds: ds.length };
    ds[2].click(); await sleep(400);
    return { clicked: true, store: localStorage.getItem('t3d-editor.asset-presets') };
  })()`);
  await navigate('http://localhost:5173');
  await sleep(3500);
  await evalJs(`(() => { window.__t02705UiConsole = window.__t02705UiConsole || []; const push = (l) => (...a) => window.__t02705UiConsole.push(l + ':' + a.map(String).join(' ')); console.error = push('error'); console.warn = push('warn'); return 'c2'; })()`);
  await openBrowser();
  const activeReload = await evalJs(`(() => {
    const ds = [...document.querySelectorAll('.ed-card[data-asset-id="${ID}"] .ed-card__preset-dot')];
    return { active: ds.map((d) => d.className.includes('--on')), store: localStorage.getItem('t3d-editor.asset-presets') };
  })()`);
  await screenshot(`${FRAMES}/ui-04-reload-moss.png`);
  // moss 落地（取景态）：场景准备 → Esc → 点卡（store moss 自动注入）→ ghost → 落地 → Home
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: ID, count: 2, seedBase: 64, jitter: false, spacing: 0.62 })})`);
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 42, distance: 6.5 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(800);
  await evalJs(`(() => { document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return 'esc2'; })()`);
  await sleep(400);
  await openBrowser();
  await evalJs(`(async () => { ${sleepJs} let main = null; for (let i = 0; i < 10 && !main; i++) { main = document.querySelector('.ed-card[data-asset-id="${ID}"] .ed-card__main'); if (!main) await sleep(500); } if (main) main.click(); return main ? 'clicked' : 'no-card'; })()`);
  await sleep(500);
  await evalJs(`(() => { const c = document.querySelector('canvas'); c.dispatchEvent(new PointerEvent('pointermove', { clientX: 880, clientY: 620, button: 0, bubbles: true })); return 'ghost2'; })()`);
  await sleep(1200);
  await screenshot(`${FRAMES}/ui-05-ghost-moss.png`);
  await evalJs(`(() => {
    const c = document.querySelector('canvas');
    c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 880, clientY: 620, button: 0, bubbles: true }));
    c.dispatchEvent(new PointerEvent('pointerup', { clientX: 880, clientY: 620, button: 0, bubbles: true }));
    return 'placed-moss';
  })()`);
  await sleep(1800);
  const stats2 = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`(() => { const c = document.querySelector('canvas'); c.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true })); return 'home'; })()`);
  await sleep(2200);
  await screenshot(`${FRAMES}/ui-06-moss-placed.png`);

  const consoleLog = await evalJs('window.__t02705UiConsole');
  return {
    expand, chip, card, dots,
    placeStats: {
      prep: { dc: stats0.drawCalls, tri: stats0.triangles },
      ghost: { dc: statsGhost.drawCalls, tri: statsGhost.triangles },
      afterPlaced: { dc: stats1.drawCalls, tri: stats1.triangles },
      afterEscStable: { dc: statsStable.drawCalls, tri: statsStable.triangles },
      afterMossPlaced: { dc: stats2.drawCalls, tri: stats2.triangles },
    },
    mossClick, activeReload, consoleLog,
  };
};
