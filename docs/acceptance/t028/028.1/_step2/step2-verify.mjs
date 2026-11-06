// T028.1 Step 2 材质真实编译验证（廊架 default/carbonized 两卡 + 转台 6 向——console
// 零错零警）。机位口径沿 027.x 实证协议：place → view(az/el) → freezeTime(25) →
// Home（place 触发自动对焦 fly-to 覆盖 view() 位置——view 只贡献方向、Home 才是
// 落距者）；近景 wheel 缩放补偿。
// 必编译 program 全集：timber-planed（default/carbonized 两卡——跨底色共享
// program 断言）+ metal-brush-pole（谱系直复用键）。
// 廊架 = 6.5m 宽 × 2.8m 高建筑件——中距 distance 8–12、近距 3–4（vs 027.x 自然
// 小物 2–4m）；近景帧承重读向 = 柱竖纹（侧面族 v 纹）/ 坐面长轴纹（±Y 族 u 纹）/
// 木油缎面 / 螺栓金属。
const FRAMES = 'docs/acceptance/t028/028.1/_step2/frames';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02801Console = [];
    const push = (level) => (...a) => window.__t02801Console.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  // 金丝雀：canvas 拓扑（主 canvas 应 ≈ 主视口 1292×932 级——错绑小地图即弃用）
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

  const PG = 'asset_pergola';

  // ── 批 1：两卡中距身份（timber-planed program 两底色编译 + 整体读向）──────────
  results.push(await shot('default-mid', { assetId: PG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 9 }, 'pergola-default-mid.png'));
  results.push(await shot('carbonized-mid', { assetId: PG, count: 1, seedBase: 1, preset: 'carbonized', jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 9 }, 'pergola-carbonized-mid.png'));
  // 两卡并置（同构横照——色差可辨 + 几何同构）
  results.push(await shot('two-cards', { assetId: PG, count: 2, seedBase: 1, presets: ['default', 'carbonized'], spacing: 10, jitter: false }, { azimuthDeg: 90, elevationDeg: 14, distance: 13 }, 'pergola-two-cards.png'));

  // ── 批 2：木面读向近景（柱竖纹 = 侧面族 v 纹承重位 + 坐凳坐面 + 螺栓）────────
  results.push(await shot('column-near', { assetId: PG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 55, elevationDeg: 6, distance: 3.6 }, 'pergola-column-near.png', () => wheel(-2)));
  results.push(await shot('bench-near', { assetId: PG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 150, elevationDeg: 10, distance: 3.8 }, 'pergola-bench-near.png', () => wheel(-2)));
  // 格栅层俯视（±Y 面族 + 侧条——光影节奏 + 木理）
  results.push(await shot('slats-top', { assetId: PG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 55, distance: 7 }, 'pergola-slats-top.png'));

  // ── 批 3：转台轮（console 干净轮 az 扫描 6 向——无截图，只收集 console）────────
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: PG, count: 2, seedBase: 1, presets: ['default', 'carbonized'], spacing: 10, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 10, azimuthDeg: az, elevationDeg: 18 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  const turntableConsole = await evalJs(`window.__t02801Console`);

  return { canary, results, turntableConsole };
};
