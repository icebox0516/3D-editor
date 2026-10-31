// T026.4 UI 冒烟（沿 026.3 ui-smoke.mjs 体例，单轮——任务书「放置 + 色点 UI 换卡一轮」）：
// asset_bicycle blue 卡（六点第四点——presets 声明序 [default 炭黑, silver 银灰, gray 深灰,
// blue 蓝, green 青绿, white 白]）全链：色点渲染判据（titles 与声明序一致）→ 点卡持久化
// localStorage t3d-editor.asset-presets → UI 放置链带卡（Ghost + 落地像素采样——blue
// #3280da 邻域命中数，Day 光照下经渲染偏移按蓝族带判定）→ 重载激活态补读（025.2 教训：
// afterClick 可能读 React 滞后旧态，以 store + 重载为准）→ 持久化端到端近景
//（storage → preset → 池分桶 → 渲染全链）→ console 全动作零错误零警告
//（收集器重载之后安装——025.1 教训；轮始清 storage 干净链）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5264');
  await setViewport(1920, 1080);
  await sleep(3000);

  const ASSET = 'asset_bicycle';
  const PRESET_INDEX = 3; // blue
  const PREFIX = 'ui-01-bicycle-blue';

  // ── 0. 干净链：清色卡存储 → 重载（storeBefore 必为 null）+ 收集器 ────────────────
  await evalJs(`localStorage.removeItem('t3d-editor.asset-presets')`);
  await navigate('http://localhost:5264');
  await sleep(3000);
  await evalJs(`(() => {
    window.__t02604UiConsole = [];
    const push = (level) => (...a) => window.__t02604UiConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  // ── 1. 展开浏览器 + 色点渲染判据（toggle 有界重试）──────────────────────────────
  const toggleRetry = await evalJs(`(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const tgl = document.querySelector('.ed-browser__toggle');
    const visible = () => {
      const card = document.querySelector('.ed-card[data-asset-id="${ASSET}"]');
      return !!card && card.offsetParent !== null;
    };
    let attempts = 0;
    for (let i = 0; i < 3 && !visible(); i++) { tgl.click(); attempts++; await sleep(700); }
    return { attempts, expanded: visible() };
  })()`);
  await sleep(400);
  const dotsCheck = await evalJs(`(() => {
    const card = document.querySelector('.ed-card[data-asset-id="${ASSET}"]');
    if (!card) return { found: false };
    const dots = [...card.querySelectorAll('.ed-card__preset-dot')];
    return {
      found: true,
      hasStrip: !!card.querySelector('.ed-card__presets'),
      dotCount: dots.length,
      dotTitles: dots.map((d) => d.title),
      storeBefore: localStorage.getItem('t3d-editor.asset-presets'),
    };
  })()`);
  await screenshot(`docs/acceptance/t026/026.4/frames/${PREFIX}-dots.png`);

  // ── 2. 点 blue 卡：持久化 + 激活态（afterClick 滞后旧态已知——store + 重载双证）──
  const afterClick = await evalJs(`(() => {
    const card = document.querySelector('.ed-card[data-asset-id="${ASSET}"]');
    const dots = [...card.querySelectorAll('.ed-card__preset-dot')];
    dots[${PRESET_INDEX}].click();
    return { activeAfter: [...card.querySelectorAll('.ed-card__preset-dot')].map((d) => d.className.includes('--on')) };
  })()`);
  await sleep(200);
  const storeAfterClick = await evalJs(`localStorage.getItem('t3d-editor.asset-presets')`);
  await screenshot(`docs/acceptance/t026/026.4/frames/${PREFIX}-selected.png`);

  // ── 3. 点卡片进放置 + Ghost 带卡（视口中央）+ Ghost 像素采样 ────────────────────
  await evalJs(`document.querySelector('.ed-card[data-asset-id="${ASSET}"] .ed-card__main').click()`);
  await sleep(400);
  await evalJs(`(() => {
    const c = document.querySelector('canvas');
    c.dispatchEvent(new PointerEvent('pointermove', { clientX: 960, clientY: 480, button: 0, bubbles: true }));
    return 'ghost-moved';
  })()`);
  await sleep(1500);
  await screenshot(`docs/acceptance/t026/026.4/frames/${PREFIX}-ghost.png`);

  // ── 4. 左键落地（UI 放置链带卡）─────────────────────────────────────────────────
  await evalJs(`(() => {
    const c = document.querySelector('canvas');
    c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 960, clientY: 480, button: 0, bubbles: true }));
    c.dispatchEvent(new PointerEvent('pointerup', { clientX: 960, clientY: 480, button: 0, bubbles: true }));
    return 'placed-ui';
  })()`);
  await sleep(1800);
  await screenshot(`docs/acceptance/t026/026.4/frames/${PREFIX}-placed.png`);

  // ── 5. 退出放置 ────────────────────────────────────────────────────────────────
  await evalJs(`(() => {
    const c = document.querySelector('canvas');
    c.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    return 'escaped';
  })()`);
  await sleep(300);

  // ── 6. 重载激活态补读 ──────────────────────────────────────────────────────────
  await navigate('http://localhost:5264');
  await sleep(3000);
  await evalJs(`(() => {
    window.__t02604UiConsole = window.__t02604UiConsole || [];
    const push = (level) => (...a) => window.__t02604UiConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on-2';
  })()`);
  await evalJs(`(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const tgl = document.querySelector('.ed-browser__toggle');
    for (let i = 0; i < 3; i++) {
      const card = document.querySelector('.ed-card[data-asset-id="${ASSET}"]');
      if (card && card.offsetParent !== null) break;
      tgl.click();
      await sleep(700);
    }
    return 'expanded';
  })()`);
  await sleep(400);
  const activeReload = await evalJs(`(() => {
    const card = document.querySelector('.ed-card[data-asset-id="${ASSET}"]');
    const dots = [...card.querySelectorAll('.ed-card__preset-dot')];
    return {
      active: dots.map((d) => d.className.includes('--on')),
      store: localStorage.getItem('t3d-editor.asset-presets'),
    };
  })()`);
  await screenshot(`docs/acceptance/t026/026.4/frames/${PREFIX}-active-reload.png`);

  // ── 7. 持久化端到端：重载态直接放置 → Home 近景（蓝族像素占比复核）───────────────
  await evalJs(`document.querySelector('.ed-card[data-asset-id="${ASSET}"] .ed-card__main').click()`);
  await sleep(400);
  await evalJs(`(() => {
    const c = document.querySelector('canvas');
    c.dispatchEvent(new PointerEvent('pointermove', { clientX: 960, clientY: 480, button: 0, bubbles: true }));
    c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 960, clientY: 480, button: 0, bubbles: true }));
    c.dispatchEvent(new PointerEvent('pointerup', { clientX: 960, clientY: 480, button: 0, bubbles: true }));
    return 'placed-persisted';
  })()`);
  await sleep(800);
  await evalJs(`(() => {
    const c = document.querySelector('canvas');
    c.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    return 'focused';
  })()`);
  await sleep(1500);
  await screenshot(`docs/acceptance/t026/026.4/frames/${PREFIX}-placed-close.png`);

  // ── 8. 落地像素采样（blue #3280da 邻域命中——Ghost 与落地两帧同窗扫描由 _probe 承担，
  //        此处回传 canvas 中央窗口的 in-page 快读供双证交叉）─────────────────────────
  const blueScan = await evalJs(`(() => {
    const c = document.querySelector('canvas');
    const ctx = c.getContext('2d');
    if (!ctx || c.width < 100) return { ok: false, w: c.width };
    const x0 = Math.max(0, Math.floor(c.width / 2 - 200)), x1 = Math.min(c.width, Math.ceil(c.width / 2 + 200));
    const y0 = Math.max(0, Math.floor(c.height / 2 - 200)), y1 = Math.min(c.height, Math.ceil(c.height / 2 + 200));
    let n = 0, blue = 0;
    for (let y = y0; y < y1; y += 2) for (let x = x0; x < x1; x += 2) {
      const d = ctx.getImageData(x, y, 1, 1).data;
      const [r, g, b] = [d[0], d[1], d[2]];
      n++;
      if (b > 110 && b > r + 40 && b > g + 22 && g < 195) blue++;
    }
    return { ok: true, n, blue, pct: +(blue / n * 100).toFixed(2) };
  })()`);

  const consoleLog = await evalJs('window.__t02604UiConsole');
  return { toggleRetry, dotsCheck, afterClick, storeAfterClick, activeReload, blueScan, consoleLog };
};
