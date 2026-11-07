// T028.7 Step 2 材质真实编译验证（景墙 default 白粉墙 + 芝麻灰卡 + 转台 6 向——
// console 零错零警）。机位口径沿 028.1–028.6 Step 2 实证协议：place → view(az/el)
// → freezeTime(25) → Home（place 触发自动对焦 fly-to 覆盖 view() 位置——view 只
// 贡献方向、Home 才是落距者）；近景 wheel 缩放补偿。
// 必编译 program（Step 2 两裁定——零新键直复用）：grain-fine ×2 材质（0 组墙面
// 白粉墙粉刷抹面 + 漏窗堆塑白构件 / 1 组横带混凝土勒脚压顶——同键异底材共享
// program，与配电柜/亭宝顶/桥栏杆跨资产共享）。
// 景墙 = 4.12m 长 × 2.40 高 × 0.36 厚竖向界面——墙面法向 Z（az 90 正对墙面 =
// 白粉墙第一消费面：抹面 + 漏窗方洞透景 + 直棂 + 外框 + 三段横带）；中距
// distance 7 全墙可读；双墙并置 spacing 6 / distance 12；低角 el -8 勒脚横带；
// 近景 az 60/el 18（漏窗窗芯直棂 + 外框构件 grain-fine 小件颗粒位）；芝麻灰卡
// 单帧（跨卡共享 program——墙变带不变色卡链证据）。
const FRAMES = 'docs/acceptance/t028/028.7/_step2/frames';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02807Console = [];
    const push = (level) => (...a) => window.__t02807Console.push(level + ':' + a.map(String).join(' '));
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

  // 环境基线（clear 后——028.4 O-9 教训：place 前取真基线）
  const baseline = await evalJs(`window.__tree3aPerf.stats()`);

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

  const GW = 'asset_garden_wall';

  // ── 批 1：中距身份（竖向界面体量 + 漏窗透景 + 三段横带 + 白粉墙亮色界面）──
  results.push(await shot('mid', { assetId: GW, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 7 }, 'wall-mid.png'));
  // 正视大面（az 90 正对墙面 = 白粉墙第一消费面：抹面 + 漏窗方洞 + 直棂阵列 + 外框）
  results.push(await shot('front', { assetId: GW, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 90, elevationDeg: 6, distance: 7 }, 'wall-front.png'));
  // 双墙并置（programs 不增 + 跨实例共享 program + 连续式排列消费语).
  results.push(await shot('two', { assetId: GW, count: 2, seedBase: 1, spacing: 6, jitter: false }, { azimuthDeg: 55, elevationDeg: 12, distance: 12 }, 'wall-two.png'));

  // ── 批 2：近景（漏窗窗芯直棂 + 外框构件 grain-fine 小件颗粒位 + 白粉墙抹面微起伏）──
  results.push(await shot('near', { assetId: GW, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 60, elevationDeg: 18, distance: 3.5 }, 'wall-near.png', () => wheel(-1)));
  // 低角（勒脚基座横带 + 压顶出挑收头——深色横带 grain-fine 面）
  results.push(await shot('plinth', { assetId: GW, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 75, elevationDeg: -8, distance: 5 }, 'wall-plinth.png'));

  // ── 批 3：芝麻灰卡单帧（跨卡共享 program——墙变带不变色卡链证据）──────────────
  results.push(await shot('grey', { assetId: GW, count: 1, seedBase: 1, preset: 'sesame-grey', jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 7 }, 'wall-grey.png'));

  // ── 批 4：转台轮（console 干净轮 az 扫描 6 向——双墙并置，无截图只收集 console）──
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: GW, count: 2, seedBase: 1, spacing: 6, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 9, azimuthDeg: az, elevationDeg: 12 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  const turntableConsole = await evalJs(`window.__t02807Console`);

  return { canary, baseline, results, turntableConsole };
};
