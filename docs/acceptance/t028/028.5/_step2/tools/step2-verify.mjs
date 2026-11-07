// T028.5 Step 2 材质真实编译验证（花架连廊 default 红棕 + 碳化卡 + 转台 6 向——
// console 零错零警）。机位口径沿 028.1–028.4 Step 2 实证协议：place → view(az/el)
// → freezeTime(25) → Home（place 触发自动对焦 fly-to 覆盖 view() 位置——view 只
// 贡献方向、Home 才是落距者）；近景 wheel 缩放补偿。
// 必编译 program 全集（Step 2 两裁定——零新键两直复用）：timber-planed（木面
// 直复用键——柱/横梁/纵梁/格栅/坐凳 67 部件面族分闸木纹，与廊架/亭跨资产共享
// program 断言位）+ metal-brush-pole（金属直复用键——螺栓头 ×20 沿轴拉丝，与
// 廊架螺栓/路灯杆共享 program 断言位）。
// 连廊 = 16.15m 长向连续 × 3.645 高 × 2.70 宽建筑件（域内最长单体）——中距
// distance 18（长轴斜视全廊可读），双廊并置 spacing 20 / distance 26；柱列/
// 坐凳近距 4（垂直长轴 az 90 读柱面竖纹 + 坐面长轴纹）；格栅近景 el 40 + wheel
// （条板阵列 + 漏空节奏）；檐下仰视 el -12（格栅底面 + 梁底窄带 + 柱脚贴地）；
// 俯视 el 70（格栅单向阵列节奏 + 双排柱列韵律——长向连续身份面）。
const FRAMES = 'docs/acceptance/t028/028.5/_step2/frames';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02805Console = [];
    const push = (level) => (...a) => window.__t02805Console.push(level + ':' + a.map(String).join(' '));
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

  const PC = 'asset_pergola_corridor';

  // ── 批 1：中距身份（长向连续柱列节奏 + 透空格栅条状光影 + 双排坐憩带 + 通行净空）──
  results.push(await shot('mid', { assetId: PC, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 18 }, 'corridor-mid.png'));
  // 双廊并置（programs 不增 + 跨实例共享 program + 长向体量横照）
  results.push(await shot('two', { assetId: PC, count: 2, seedBase: 1, spacing: 20, jitter: false }, { azimuthDeg: 60, elevationDeg: 14, distance: 26 }, 'corridor-two.png'));

  // ── 批 2：近景（柱面竖纹〔timber-planed 面族分闸身份承重面〕+ 坐面长轴纹 + 螺栓 + 梁侧细理）──
  results.push(await shot('column-near', { assetId: PC, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 100, elevationDeg: 6, distance: 4 }, 'corridor-column-near.png', () => wheel(-1)));
  // 格栅层近景（单向条板阵列 + 漏空节奏 + 纵梁顶长轴纹 + 横梁顶窄带——谱位差失真位消费距判读）
  results.push(await shot('lattice-near', { assetId: PC, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 55, elevationDeg: 40, distance: 6 }, 'corridor-lattice-near.png', () => wheel(-1)));
  // 檐下仰视（格栅底面 + 横梁底窄带〔±Y 失真位仰视判读〕+ 柱脚贴地）
  results.push(await shot('underside', { assetId: PC, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 70, elevationDeg: -12, distance: 5 }, 'corridor-underside.png'));
  // 俯视（格栅单向阵列节奏 + 双排柱列韵律——多开间连续长向身份面 + 开间可数性）
  results.push(await shot('topview', { assetId: PC, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 20, elevationDeg: 70, distance: 20 }, 'corridor-topview.png'));

  // ── 批 3：碳化卡单帧（跨卡共享 program——木变栓不变色卡链证据）──────────────
  results.push(await shot('carbonized', { assetId: PC, count: 1, seedBase: 1, preset: 'carbonized', jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 18 }, 'corridor-carbonized.png'));

  // ── 批 4：转台轮（console 干净轮 az 扫描 6 向——双廊并置，无截图只收集 console）──
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: PC, count: 2, seedBase: 1, spacing: 20, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 18, azimuthDeg: az, elevationDeg: 16 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  const turntableConsole = await evalJs(`window.__t02805Console`);

  return { canary, results, turntableConsole };
};
