// T028.3 Step 2 材质真实编译验证（配电柜 default 电气灰/teal-green 青绿两卡 + 转台
// 6 向——console 零错零警）。机位口径沿 028.1/028.2 Step 2 实证协议：place →
// view(az/el) → freezeTime(25) → Home（place 触发自动对焦 fly-to 覆盖 view() 位置
// ——view 只贡献方向、Home 才是落距者）；近景 wheel 缩放补偿。
// 必编译 program 全集（Step 2 四裁定——零新键）：paint-matte-fade（default/teal-green
// 两卡板面——同键跨卡共享 program 断言）+ grain-fine（深色构件/混凝土基座两槽同键
// 异底材共享 program 断言）+ metal-brush-pole（谱系直复用键）+ 警示黄/牌面白 plain
// 两槽（GB 2894 安全色块——无配方键，原生 physical program）。
// 配电柜 = 0.9m 宽（檐板展幅）× 1.96m 高竖长柜建筑件——中距 distance 5、近距 2–2.5
//（vs 028.2 岗亭 7–8/3：体量更小收近）；近景帧承重读向 = 整面门扇 + 门缝折边 /
// 百叶带明度对比 / 警示组合色块 / 竖把手锁五金。
const FRAMES = 'docs/acceptance/t028/028.3/_step2/frames';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02803Console = [];
    const push = (level) => (...a) => window.__t02803Console.push(level + ':' + a.map(String).join(' '));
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

  const PC = 'asset_power_cabinet';

  // ── 批 1：两卡中距身份（paint-matte-fade program 两卡编译 + 整面门扇/百叶带/警示色块读向）──
  results.push(await shot('default-mid', { assetId: PC, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 5 }, 'cabinet-default-mid.png'));
  results.push(await shot('green-mid', { assetId: PC, count: 1, seedBase: 1, preset: 'teal-green', jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 5 }, 'cabinet-green-mid.png'));
  // 两卡并置（板变框不变横照——电气灰 vs 青绿 + 五层跨卡恒定 + 几何同构）
  results.push(await shot('two-cards', { assetId: PC, count: 2, seedBase: 1, presets: ['default', 'teal-green'], spacing: 3, jitter: false }, { azimuthDeg: 90, elevationDeg: 14, distance: 8 }, 'cabinet-two-cards.png'));

  // ── 批 2：正面近景（板面喷塑桔纹 + 整面门扇门缝 + 警示组合色块 + 百叶带明度对比 + 五金拉丝）──
  results.push(await shot('front-near', { assetId: PC, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 0, elevationDeg: 8, distance: 2.5 }, 'cabinet-front-near.png', () => wheel(-1)));
  // 侧斜近景（竖把手锁五金 + 檐板出挑 + 柜体侧面同材质）
  results.push(await shot('hardware-near', { assetId: PC, count: 1, seedBase: 1, preset: 'teal-green', jitter: false }, { azimuthDeg: 320, elevationDeg: 10, distance: 2.2 }, 'cabinet-hardware-near.png', () => wheel(-1)));

  // ── 批 3：转台轮（console 干净轮 az 扫描 6 向——无截图，只收集 console）────────
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: PC, count: 2, seedBase: 1, presets: ['default', 'teal-green'], spacing: 3, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 6, azimuthDeg: az, elevationDeg: 18 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  const turntableConsole = await evalJs(`window.__t02803Console`);

  return { canary, results, turntableConsole };
};
