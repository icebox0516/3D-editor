// T026.3 UI 冒烟（沿 026.1 ui-smoke.mjs 体例，资产/色点/卡数适配批二，双轮扩展）：
// 第一轮 suv 黑卡（六点第二点）→ 第二轮 shuttle 青绿卡（三点第二点）——每轮全链：
// 色点渲染判据（titles 与 presets 声明序一致）→ 点卡持久化 localStorage
// t3d-editor.asset-presets → UI 放置链带卡（Ghost + 落地像素）→ 重载激活态补读
//（025.2 教训：afterClick 可能读 React 滞后旧态，以 store + 重载为准）→ 持久化
// 端到端近景（storage → preset → 池分桶 → 渲染全链）→ console 全动作零错误零警告
//（收集器重载之后安装——025.1 教训；每轮开始清 storage 干净链）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5261');
  await setViewport(1920, 1080);
  await sleep(3000);

  const installCollector = () => evalJs(`(() => {
    window.__t02603UiConsole = window.__t02603UiConsole || [];
    const push = (level) => (...a) => window.__t02603UiConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  // 单轮全链：clean store → reload → collector → dots → 点卡(presetIndex) → ghost → 落地 → 重载激活 → 端到端近景
  const runRound = async (assetId, presetIndex, expectedStore, framePrefix, frameCount) => {
    // ── 0. 干净链：清色卡存储 → 重载（storeBefore 必为 null）──
    await evalJs(`localStorage.removeItem('t3d-editor.asset-presets')`);
    await navigate('http://localhost:5261');
    await sleep(3000);
    await installCollector();

    // ── 1. 展开浏览器 + 色点渲染判据（toggle 有界重试）──
    const toggleRetry = await evalJs(`(async () => {
      const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
      const tgl = document.querySelector('.ed-browser__toggle');
      const visible = () => {
        const card = document.querySelector('.ed-card[data-asset-id="${assetId}"]');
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
      const card = document.querySelector('.ed-card[data-asset-id="${assetId}"]');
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
    await screenshot(`docs/acceptance/t026/026.3/frames/${framePrefix}-dots.png`);

    // ── 2. 点目标卡：持久化 + 激活态（afterClick 滞后旧态已知——以 store + 重载双证）──
    const afterClick = await evalJs(`(() => {
      const card = document.querySelector('.ed-card[data-asset-id="${assetId}"]');
      const dots = [...card.querySelectorAll('.ed-card__preset-dot')];
      dots[${presetIndex}].click();
      return {
        activeAfter: [...card.querySelectorAll('.ed-card__preset-dot')].map((d) => d.className.includes('--on')),
      };
    })()`);
    await sleep(200);
    const storeAfterClick = await evalJs(`localStorage.getItem('t3d-editor.asset-presets')`);
    await screenshot(`docs/acceptance/t026/026.3/frames/${framePrefix}-selected.png`);

    // ── 3. 点卡片进放置 + Ghost 带卡（视口中央）──
    await evalJs(`document.querySelector('.ed-card[data-asset-id="${assetId}"] .ed-card__main').click()`);
    await sleep(400);
    await evalJs(`(() => {
      const c = document.querySelector('canvas');
      c.dispatchEvent(new PointerEvent('pointermove', { clientX: 960, clientY: 480, button: 0, bubbles: true }));
      return 'ghost-moved';
    })()`);
    await sleep(1500);
    await screenshot(`docs/acceptance/t026/026.3/frames/${framePrefix}-ghost.png`);

    // ── 4. 左键落地（UI 放置链带卡）──
    await evalJs(`(() => {
      const c = document.querySelector('canvas');
      c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 960, clientY: 480, button: 0, bubbles: true }));
      c.dispatchEvent(new PointerEvent('pointerup', { clientX: 960, clientY: 480, button: 0, bubbles: true }));
      return 'placed-ui';
    })()`);
    await sleep(1800);
    await screenshot(`docs/acceptance/t026/026.3/frames/${framePrefix}-placed.png`);

    // ── 5. 退出放置 ──
    await evalJs(`(() => {
      const c = document.querySelector('canvas');
      c.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      return 'escaped';
    })()`);
    await sleep(300);

    // ── 6. 重载激活态补读 ──
    await navigate('http://localhost:5261');
    await sleep(3000);
    await installCollector();
    await evalJs(`(async () => {
      const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
      const tgl = document.querySelector('.ed-browser__toggle');
      for (let i = 0; i < 3; i++) {
        const card = document.querySelector('.ed-card[data-asset-id="${assetId}"]');
        if (card && card.offsetParent !== null) break;
        tgl.click();
        await sleep(700);
      }
      return 'expanded';
    })()`);
    await sleep(400);
    const activeReload = await evalJs(`(() => {
      const card = document.querySelector('.ed-card[data-asset-id="${assetId}"]');
      const dots = [...card.querySelectorAll('.ed-card__preset-dot')];
      return {
        active: dots.map((d) => d.className.includes('--on')),
        store: localStorage.getItem('t3d-editor.asset-presets'),
      };
    })()`);
    await screenshot(`docs/acceptance/t026/026.3/frames/${framePrefix}-active-reload.png`);

    // ── 7. 持久化端到端：重载态直接放置 → Home 近景 ──
    await evalJs(`document.querySelector('.ed-card[data-asset-id="${assetId}"] .ed-card__main').click()`);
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
    await screenshot(`docs/acceptance/t026/026.3/frames/${framePrefix}-placed-close.png`);

    return { toggleRetry, dotsCheck, afterClick, storeAfterClick, expectedStore, activeReload };
  };

  // 第一轮：suv 黑卡（presets 序 [default 白, black 黑, gray, silver, red, blue] → 第二点）
  const round1 = await runRound('asset_suv', 1, '{"asset_suv":"black"}', 'ui-01-suv-black', 6);
  // 第二轮：shuttle 青绿卡（presets 序 [default 白, green 青绿, yellow 明黄] → 第二点）
  const round2 = await runRound('asset_shuttle', 1, '{"asset_shuttle":"green"}', 'ui-07-shuttle-green', 6);

  const consoleLog = await evalJs('window.__t02603UiConsole');
  return { round1, round2, consoleLog };
};
