// T028.8 Step 2 材质真实编译验证（入口门架 default 银白 + dark-grey 卡 + 转台
// 6 向——console 零错零警）。机位口径沿 028.1–028.7 Step 2 实证协议：place →
// view(az/el) → freezeTime(25) → Home（place 触发自动对焦 fly-to 覆盖 view()
// 位置——view 只贡献方向、Home 才是落距者）；近景 wheel 缩放补偿。
// 必编译 program（Step 2 三裁定——零新键）：paint-matte-fade（0 组涂装：柱身
// + 门楣氟碳喷涂面——preset 消费面）+ grain-fine（1 组深色结构：柱础 + 楣顶
// 收边——与配电柜/亭宝顶/桥栏杆/景墙跨资产共享）；2 组牌位 plain 不注入。
// 门架 = 9.76m 宽 × 5.0 高 × 0.80 深——穿越方向 Z、楣板长轴 X：az 90 正对
// ±Z 大面 = 涂装第一消费面（氟碳喷涂橘纹 + 日晒褪色 + 楣上深色牌位色带 +
// 楣顶深色收边）；az 0 沿穿越向看门洞（其间通过通行负空间）；低角 el -10
// 柱础深色带 grain-fine 面；近景 az 60/el 14 涂装橘纹与牌位色带；深灰卡
// 单帧（跨卡共享 program——柱楣变硷边不变色卡链证据）；双门架并置
// spacing 12（同槽合批 dc 逐位不增）。
const FRAMES = 'docs/acceptance/t028/028.8/_step2/frames';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02808Console = [];
    const push = (level) => (...a) => window.__t02808Console.push(level + ':' + a.map(String).join(' '));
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

  const EG = 'asset_entrance_gate';

  // ── 批 1：中距身份（门架剪影 + 楣上牌位色带 + 深色收边 + 银白涂装主调）──
  results.push(await shot('mid', { assetId: EG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 14 }, 'gate-mid.png'));
  // 正视大面（az 90 正对 ±Z 涂装第一消费面：氟碳喷涂橘纹/褪色 + 牌位色带 + 收边出台）
  results.push(await shot('front', { assetId: EG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 90, elevationDeg: 6, distance: 14 }, 'gate-front.png'));
  // 穿越向（az 0 沿 Z 轴看门洞——其间通过通行负空间 + 双柱剪影）
  results.push(await shot('through', { assetId: EG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 0, elevationDeg: 4, distance: 16 }, 'gate-through.png'));
  // 双门架并置（同槽合批 dc 逐位不增 + 跨实例共享 program）
  results.push(await shot('two', { assetId: EG, count: 2, seedBase: 1, spacing: 12, jitter: false }, { azimuthDeg: 55, elevationDeg: 12, distance: 22 }, 'gate-two.png'));

  // ── 批 2：近景（涂装橘纹 + 轻褪色 + 楣段深色收边 + 牌位色带近读）──
  results.push(await shot('near', { assetId: EG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 60, elevationDeg: 14, distance: 6 }, 'gate-near.png', () => wheel(-2)));
  // 低角（柱础深色带 grain-fine 面 + 基座出台——接地构造层）
  results.push(await shot('plinth', { assetId: EG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 75, elevationDeg: -10, distance: 8 }, 'gate-plinth.png'));

  // ── 批 3：深灰卡单帧（跨卡共享 program——柱楣变硷边不变色卡链证据）──────────
  results.push(await shot('grey', { assetId: EG, count: 1, seedBase: 1, preset: 'dark-grey', jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 14 }, 'gate-grey.png'));

  // ── 批 4：转台轮（console 干净轮 az 扫描 6 向——双门架并置，无截图只收集 console）──
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: EG, count: 2, seedBase: 1, spacing: 12, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 18, azimuthDeg: az, elevationDeg: 12 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  const turntableConsole = await evalJs(`window.__t02808Console`);

  return { canary, baseline, results, turntableConsole };
};
