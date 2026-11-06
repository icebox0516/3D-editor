// T028.2 Step 2 材质真实编译验证（岗亭 default/police 两卡 + 转台 6 向——console
// 零错零警）。机位口径沿 028.1 Step 2 实证协议：place → view(az/el) → freezeTime(25) →
// Home（place 触发自动对焦 fly-to 覆盖 view() 位置——view 只贡献方向、Home 才是
// 落距者）；近景 wheel 缩放补偿。
// 必编译 program 全集（Step 2 三裁定——零新键）：paint-matte-fade（default/police
// 两卡 × 裙板/上楣两槽——同键跨卡跨槽共享 program 断言）+ metal-brush-pole（谱系
// 直复用键）+ cast-iron（谱系直复用键）+ 玻璃 plain 半透（域内首例透明混合新位——
// 无配方键，原生 physical program 的 transparent 通路编译）。
// 岗亭 = 2.4m 宽（檐顶含出挑）× 2.8m 高建筑件——中距 distance 7–8、近距 3
//（vs 028.1 廊架 8–12：体量更小收近）；近景帧承重读向 = 下实上玻双段立面（警务卡
// 上白下蓝）/ 玻璃半透暗腔 + 反光带 / 框架金属竖棂。
const FRAMES = 'docs/acceptance/t028/028.2/_step2/frames';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02802Console = [];
    const push = (level) => (...a) => window.__t02802Console.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  // 金丝雀：canvas 拓扑（主 canvas 应 ≈ 主视口 1920×1080 级——错绑小地图即弃用）
  const canary = await evalJs(`(() => {
    const cs = [...document.querySelectorAll('canvas')].map((c) => c.width + 'x' + c.height);
    return { canvases: cs, perf: typeof window.__tree3aPerf };
  })()`);

  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  const wheel = (n) => evalJs(`(() => {
    const c = document.querySelector('canvas');
    for (let i = 0; i < Math.abs(${n}); i++) {
      c.dispatchEvent(new WheelEvent('wheel', { deltaY: ${n} < 0 ? -120 : 120, clientX: 960, clientY: 500, bubbles: true, cancelable: true }));
    }
    return 'wheel';
  })()`);

  const results = [];
  const shot = async (label, placeOpts, viewOpts, file, postHome = null) => {
    const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await pressHome();
    await sleep(1200);
    if (postHome) { await postHome(); await sleep(600); }
    await screenshot(`${FRAMES}/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    return { label, placed, stats: { dc: st.drawCalls, tri: st.triangles, obj: st.objects, prog: st.programs }, file };
  };

  const GB = 'asset_guard_booth';

  // ── 批 1：两卡中距身份（paint-matte-fade program 两卡两槽编译 + 下实上玻整体读向）──
  results.push(await shot('default-mid', { assetId: GB, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 7 }, 'booth-default-mid.png'));
  results.push(await shot('police-mid', { assetId: GB, count: 1, seedBase: 1, preset: 'police', jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 7 }, 'booth-police-mid.png'));
  // 两卡并置（同构横照——上白下蓝 vs 银白 + 几何同构）
  results.push(await shot('two-cards', { assetId: GB, count: 2, seedBase: 1, presets: ['default', 'police'], spacing: 7, jitter: false }, { azimuthDeg: 90, elevationDeg: 14, distance: 11 }, 'booth-two-cards.png'));

  // ── 批 2：玻璃半透 + 框架近景（域内首例透明混合通路 + 金属竖棂读向承重位）────
  // 门面在 +X 端侧：az 305° 从门侧斜入看玻璃门 + 门面窄条半透暗腔
  results.push(await shot('glass-near', { assetId: GB, count: 1, seedBase: 1, preset: 'police', jitter: false }, { azimuthDeg: 305, elevationDeg: 8, distance: 3.2 }, 'booth-glass-near.png', () => wheel(-2)));
  // 长面窗带（窗棂分格 + 玻璃反光带 + 窗台压条分界线）
  results.push(await shot('band-near', { assetId: GB, count: 1, seedBase: 1, preset: 'police', jitter: false }, { azimuthDeg: 55, elevationDeg: 10, distance: 3.4 }, 'booth-band-near.png', () => wheel(-1)));

  // ── 批 3：转台轮（console 干净轮 az 扫描 6 向——无截图，只收集 console）────────
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: GB, count: 2, seedBase: 1, presets: ['default', 'police'], spacing: 7, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 8, azimuthDeg: az, elevationDeg: 18 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  const turntableConsole = await evalJs(`window.__t02802Console`);

  return { canary, results, turntableConsole };
};
