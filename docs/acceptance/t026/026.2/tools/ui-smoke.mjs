// T026.2 UI 冒烟（沿 026.1 ui-smoke.mjs 体例，人物资产适配：worker 四色点 + 环卫橘红卡）：
// 工作人员四色点渲染判据 → 点环卫橘红卡持久化 → UI 放置链带卡（Ghost + 落地橘红像素）→ 重载激活态
// 补读（025.2 教训：afterClick 可能读 React 滞后旧态，以 store + 重载为准）→ 持久化端到端
// 近景（storage → preset → 池分桶 → 渲染全链）→ console 全动作零错误零警告。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5262');
  await setViewport(1920, 1080);
  await sleep(3500);

  // 干净链：清色卡存储 → 重载（storeBefore 必为 null）
  await evalJs(`localStorage.removeItem('t3d-editor.asset-presets')`);
  await navigate('http://localhost:5262');
  await sleep(3000);

  // console 收集（重载之后安装——025.1 教训）
  await evalJs(`(() => {
    window.__t02602UiConsole = [];
    const push = (level) => (...a) => window.__t02602UiConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  // ── 1. 展开浏览器 + 六色点渲染判据（toggle 有界重试）──
  const toggleRetry = await evalJs(`(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const tgl = document.querySelector('.ed-browser__toggle');
    const visible = () => {
      const card = document.querySelector('.ed-card[data-asset-id="asset_people_worker"]');
      return !!card && card.offsetParent !== null;
    };
    let attempts = 0;
    for (let i = 0; i < 3 && !visible(); i++) {
      tgl.click();
      attempts++;
      await sleep(700);
    }
    return { attempts, expanded: visible() };
  })()`);
  await sleep(400);
  const dotsCheck = await evalJs(`(() => {
    const card = document.querySelector('.ed-card[data-asset-id="asset_people_worker"]');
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
  await screenshot('docs/acceptance/t026/026.2/frames/ui-01-worker-dots.png');

  // ── 2. 点环卫橘红卡（第二点）：持久化 + 激活态（presets 序 [default 荧光黄绿, sanitation 橘红, security 深蓝, cleaner 灰]）──
  const afterClick = await evalJs(`(() => {
    const card = document.querySelector('.ed-card[data-asset-id="asset_people_worker"]');
    const dots = [...card.querySelectorAll('.ed-card__preset-dot')];
    dots[1].click();
    return {
      activeAfter: [...card.querySelectorAll('.ed-card__preset-dot')].map((d) => d.className.includes('--on')),
    };
  })()`);
  await sleep(200);
  const storeAfterClick = await evalJs(`localStorage.getItem('t3d-editor.asset-presets')`);
  await screenshot('docs/acceptance/t026/026.2/frames/ui-02-orange-selected.png');

  // ── 3. 点卡片进放置 + Ghost 带卡（视口中央）──
  await evalJs(`document.querySelector('.ed-card[data-asset-id="asset_people_worker"] .ed-card__main').click()`);
  await sleep(400);
  await evalJs(`(() => {
    const c = document.querySelector('canvas');
    c.dispatchEvent(new PointerEvent('pointermove', { clientX: 960, clientY: 480, button: 0, bubbles: true }));
    return 'ghost-moved';
  })()`);
  await sleep(1500);
  await screenshot('docs/acceptance/t026/026.2/frames/ui-03-ghost-orange.png');

  // ── 4. 左键落地（UI 放置链带卡）──
  await evalJs(`(() => {
    const c = document.querySelector('canvas');
    c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 960, clientY: 480, button: 0, bubbles: true }));
    c.dispatchEvent(new PointerEvent('pointerup', { clientX: 960, clientY: 480, button: 0, bubbles: true }));
    return 'placed-ui';
  })()`);
  await sleep(1800);
  await screenshot('docs/acceptance/t026/026.2/frames/ui-04-placed-orange.png');

  // ── 5. 退出放置 ──
  await evalJs(`(() => {
    const c = document.querySelector('canvas');
    c.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    return 'escaped';
  })()`);
  await sleep(300);

  // ── 6. 重载激活态补读（025.2 教训：以 store + 重载为准）──
  await navigate('http://localhost:5262');
  await sleep(3000);
  await evalJs(`(() => {
    window.__t02602UiConsole = window.__t02602UiConsole || [];
    const push = (level) => (...a) => window.__t02602UiConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-reon';
  })()`);
  await evalJs(`(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const tgl = document.querySelector('.ed-browser__toggle');
    for (let i = 0; i < 3; i++) {
      const card = document.querySelector('.ed-card[data-asset-id="asset_people_worker"]');
      if (card && card.offsetParent !== null) break;
      tgl.click();
      await sleep(700);
    }
    return 'expanded';
  })()`);
  await sleep(400);
  const activeReload = await evalJs(`(() => {
    const card = document.querySelector('.ed-card[data-asset-id="asset_people_worker"]');
    const dots = [...card.querySelectorAll('.ed-card__preset-dot')];
    return {
      active: dots.map((d) => d.className.includes('--on')),
      store: localStorage.getItem('t3d-editor.asset-presets'),
    };
  })()`);
  await screenshot('docs/acceptance/t026/026.2/frames/ui-05-orange-active-reload.png');

  // ── 7. 持久化橘红卡端到端：重载态直接放置 → Home 近景 ──
  await evalJs(`document.querySelector('.ed-card[data-asset-id="asset_people_worker"] .ed-card__main').click()`);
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
  await screenshot('docs/acceptance/t026/026.2/frames/ui-06-placed-orange-close.png');

  const consoleLog = await evalJs('window.__t02602UiConsole');
  return { toggleRetry, dotsCheck, afterClick, storeAfterClick, activeReload, consoleLog };
};
