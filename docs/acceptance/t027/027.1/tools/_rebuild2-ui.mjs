// T027.1 重建批 2：UI 冒烟终验全链（S-1 翻案版——Esc 清选中开局；分栏/色点/缩略图/
// ghost/落地/换卡/持久化/meta 断言 + 5 帧）。原 ui-smoke.mjs/final-ui.mjs 被环境回滚，
// 本批为合并重建（断言集与原两批等价）。
const FRAMES = 'docs/acceptance/t027/027.1/frames';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5281');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`localStorage.removeItem('t3d-editor.asset-presets')`);
  await navigate('http://localhost:5281');
  await sleep(3500);
  await evalJs(`(() => {
    window.__t02701UiConsole = [];
    const push = (level) => (...a) => window.__t02701UiConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  // 展开浏览器 + nature 分栏（DOM 就绪重试——navigate 后 React 挂载有抖动）
  const expand = await evalJs(`(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    let tgl = null;
    for (let i = 0; i < 30 && !tgl; i++) { tgl = document.querySelector('.ed-browser__toggle'); if (!tgl) await sleep(500); }
    if (!tgl) return { expanded: false, reason: 'toggle-not-found' };
    const vis = () => { const c = document.querySelector('.ed-card[data-asset-id="asset_garden_rock"]'); return !!c && c.offsetParent !== null; };
    for (let i = 0; i < 10 && !vis(); i++) { tgl.click(); await sleep(700); }
    return { expanded: vis() };
  })()`);
  const chip = await evalJs(`(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    let chips = [];
    for (let i = 0; i < 20 && chips.length === 0; i++) { chips = [...document.querySelectorAll('.ed-chip')]; if (!chips.length) await sleep(500); }
    const nat = chips.find((c) => c.textContent.trim() === 'nature');
    if (!nat) return { found: false, labels: chips.map((c) => c.textContent.trim()) };
    nat.click(); await sleep(600);
    const cards = [...document.querySelectorAll('.ed-card')].map((c) => c.dataset.assetId);
    return { found: true, active: nat.className.includes('--active'), cards };
  })()`);
  const thumb = await evalJs(`(() => {
    const card = document.querySelector('.ed-card[data-asset-id="asset_garden_rock"]');
    const cv = card ? card.querySelector('.ed-card__thumb img') : null;
    return { name: card?.querySelector('.ed-card__name')?.textContent, thumbSrcOk: cv ? cv.src.startsWith('data:image') : false, thumbLoaded: cv ? (cv.complete && cv.naturalWidth > 0) : false, naturalW: cv?.naturalWidth, naturalH: cv?.naturalHeight };
  })()`);
  await screenshot(`${FRAMES}/ui-01-nature-chip.png`);

  const dots = await evalJs(`(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    let ds = [];
    for (let i = 0; i < 20 && ds.length === 0; i++) {
      const card = document.querySelector('.ed-card[data-asset-id="asset_garden_rock"]');
      if (card) ds = [...card.querySelectorAll('.ed-card__preset-dot')];
      if (!ds.length) await sleep(500);
    }
    return { count: ds.length, titles: ds.map((d) => d.title), store: localStorage.getItem('t3d-editor.asset-presets') };
  })()`);

  // ── 默认卡放置链（Esc 清选中〔会收起浏览器〕→ 重展开 → 点卡 → ghost → 落地）────
  await evalJs(`(() => { const c = document.querySelector('canvas'); c.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return 'esc'; })()`);
  await sleep(400);
  const reopen = await evalJs(`(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const vis = () => { const c = document.querySelector('.ed-card[data-asset-id="asset_garden_rock"]'); return !!c && c.offsetParent !== null; };
    for (let i = 0; i < 4 && !vis(); i++) { document.querySelector('.ed-browser__toggle')?.click(); await sleep(700); }
    return { reopened: vis() };
  })()`);
  const cardClick1 = await evalJs(`(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    let main = null;
    for (let i = 0; i < 10 && !main; i++) { main = document.querySelector('.ed-card[data-asset-id="asset_garden_rock"] .ed-card__main'); if (!main) await sleep(500); }
    if (!main) return { clicked: false };
    main.click();
    return { clicked: true };
  })()`);
  await sleep(500);
  const state1 = await evalJs(`window.__uiDebugStore?.()`);
  await evalJs(`(() => { const c = document.querySelector('canvas'); c.dispatchEvent(new PointerEvent('pointermove', { clientX: 960, clientY: 480, button: 0, bubbles: true })); return 'ghost-moved'; })()`);
  await sleep(1500);
  await screenshot(`${FRAMES}/ui-02-ghost.png`);
  await evalJs(`(() => {
    const c = document.querySelector('canvas');
    c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 960, clientY: 480, button: 0, bubbles: true }));
    c.dispatchEvent(new PointerEvent('pointerup', { clientX: 960, clientY: 480, button: 0, bubbles: true }));
    return 'placed';
  })()`);
  await sleep(1800);
  const placed1 = await evalJs(`(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    for (let i = 0; i < 20 && !window.__sceneManager; i++) await sleep(500);
    if (!window.__sceneManager) return { err: 'sceneManager-not-mounted' };
    const objs = window.__sceneManager.getActiveScene().objects;
    return { count: objs.length, ids: objs.map((o) => o.asset.assetId), transforms: objs.map((o) => ({ y: o.transform.position.y, s: o.transform.scale })) };
  })()`);
  await screenshot(`${FRAMES}/ui-03-placed.png`);

  // ── 换卡 ochre：重展开（落地后浏览器自动收起）→ 点卡 → store → 重载激活态 → 放置第二轮 ──
  const ochreClick = await evalJs(`(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const vis = () => { const c = document.querySelector('.ed-card[data-asset-id="asset_garden_rock"]'); return !!c && c.offsetParent !== null; };
    for (let i = 0; i < 4 && !vis(); i++) { document.querySelector('.ed-browser__toggle')?.click(); await sleep(700); }
    let ds = [];
    for (let i = 0; i < 20 && ds.length < 2; i++) {
      const card = document.querySelector('.ed-card[data-asset-id="asset_garden_rock"]');
      if (card) ds = [...card.querySelectorAll('.ed-card__preset-dot')];
      if (ds.length < 2) await sleep(500);
    }
    if (ds.length < 2) return { clicked: false, ds: ds.length };
    ds[1].click();
    return { clicked: true, store: localStorage.getItem('t3d-editor.asset-presets') };
  })()`);
  await navigate('http://localhost:5281');
  await sleep(3500);
  await evalJs(`(() => { window.__t02701UiConsole = window.__t02701UiConsole || []; const push = (l) => (...a) => window.__t02701UiConsole.push(l + ':' + a.map(String).join(' ')); console.error = push('error'); console.warn = push('warn'); return 'c2'; })()`);
  await evalJs(`(async () => { const sleep = (ms) => new Promise((r) => setTimeout(r, ms)); let tgl = null; for (let i = 0; i < 20 && !tgl; i++) { tgl = document.querySelector('.ed-browser__toggle'); if (!tgl) await sleep(500); } if (!tgl) return 'no-toggle'; const vis = () => { const c = document.querySelector('.ed-card[data-asset-id="asset_garden_rock"]'); return !!c && c.offsetParent !== null; }; for (let i = 0; i < 10 && !vis(); i++) { tgl.click(); await sleep(700); } return 'exp'; })()`);
  await sleep(400);
  const activeReload = await evalJs(`(() => {
    const ds = [...document.querySelectorAll('.ed-card[data-asset-id="asset_garden_rock"] .ed-card__preset-dot')];
    return { active: ds.map((d) => d.className.includes('--on')), store: localStorage.getItem('t3d-editor.asset-presets') };
  })()`);
  await screenshot(`${FRAMES}/ui-04-reload-ochre.png`);
  await evalJs(`(() => { const c = document.querySelector('canvas'); c.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return 'esc2'; })()`);
  await sleep(400);
  await evalJs(`(async () => { const sleep = (ms) => new Promise((r) => setTimeout(r, ms)); const vis = () => { const c = document.querySelector('.ed-card[data-asset-id="asset_garden_rock"]'); return !!c && c.offsetParent !== null; }; for (let i = 0; i < 4 && !vis(); i++) { document.querySelector('.ed-browser__toggle')?.click(); await sleep(700); } return 'reopened2'; })()`);
  await evalJs(`(async () => { const sleep = (ms) => new Promise((r) => setTimeout(r, ms)); let main = null; for (let i = 0; i < 10 && !main; i++) { main = document.querySelector('.ed-card[data-asset-id="asset_garden_rock"] .ed-card__main'); if (!main) await sleep(500); } if (main) main.click(); return main ? 'clicked' : 'no-card'; })()`);
  await evalJs(`(() => {
    const c = document.querySelector('canvas');
    c.dispatchEvent(new PointerEvent('pointermove', { clientX: 860, clientY: 460, button: 0, bubbles: true }));
    c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 860, clientY: 460, button: 0, bubbles: true }));
    c.dispatchEvent(new PointerEvent('pointerup', { clientX: 860, clientY: 460, button: 0, bubbles: true }));
    return 'placed-ochre';
  })()`);
  await sleep(1800);
  const placed2 = await evalJs(`(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    for (let i = 0; i < 20 && !window.__sceneManager; i++) await sleep(500);
    if (!window.__sceneManager) return { err: 'sceneManager-not-mounted' };
    const objs = window.__sceneManager.getActiveScene().objects;
    return { count: objs.length, objs: objs.map((o) => ({ id: o.asset.assetId, preset: o.asset.preset, y: o.transform.position.y })) };
  })()`);
  await evalJs(`(() => { const c = document.querySelector('canvas'); c.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true })); return 'home'; })()`);
  await sleep(1500);
  await screenshot(`${FRAMES}/ui-05-ochre-placed.png`);

  const consoleLog = await evalJs('window.__t02701UiConsole');
  return { expand, chip, thumb, dots, state1, placed1, ochreClick, activeReload, placed2, consoleLog };
};
