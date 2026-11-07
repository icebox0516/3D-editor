// T028.4 Step 2 材质真实编译验证（亭 default 青灰瓦单卡 + 转台 6 向——console 零错零警）。
// 机位口径沿 028.1/028.2/028.3 Step 2 实证协议：place → view(az/el) →
// freezeTime(25) → Home（place 触发自动对焦 fly-to 覆盖 view() 位置——view 只贡献
// 方向、Home 才是落距者）；近景 wheel 缩放补偿。
// 必编译 program 全集（Step 2 三裁定——一新增两复用）：tile-course（瓦面新键——
// 构造等距瓦垄 u×26 周期条纹 + 搭接缝行 + 垂脊暗带 + 陶面微颗粒，DoubleSide 檐下
// 仰视同 program）+ timber-planed（木构直复用键——柱/枋/檩/角梁/坐凳/椽头 68 部件
// 面族分闸木纹）+ grain-fine（宝顶直复用键——陶质微颗粒，与配电柜跨资产共享
// program 断言位）。
// 亭 = 4.83m 展幅 × 4.60m 高建筑件（域内最大单体）——中距 distance 9、屋面近距
// 5–5.5（瓦垄可数判读）、檐下仰视 el −8 近距 4.5（椽头带 + 望板底面 DoubleSide）。
const FRAMES = 'docs/acceptance/t028/028.4/_step2/frames';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02804Console = [];
    const push = (level) => (...a) => window.__t02804Console.push(level + ':' + a.map(String).join(' '));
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

  const PV = 'asset_garden_pavilion';

  // ── 批 1：中距身份（攒尖轮廓 + 凹曲屋面 + 翼角起翘 + 宝顶 + 瓦垄中距读向 + 柱列）──
  results.push(await shot('mid', { assetId: PV, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 9 }, 'pavilion-mid.png'));
  // 双亭并置（programs 不增 + 跨实例共享 program + 体量横照）
  results.push(await shot('two', { assetId: PV, count: 2, seedBase: 1, spacing: 7, jitter: false }, { azimuthDeg: 90, elevationDeg: 12, distance: 14 }, 'pavilion-two.png'));

  // ── 批 2：屋面近景（瓦垄可数 + 垂脊暗带 + 搭接缝行 + 角部放射 + 翼角起翘）──
  results.push(await shot('roof-near', { assetId: PV, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 30, distance: 5.5 }, 'pavilion-roof-near.png', () => wheel(-1)));
  // 对角翼角特写（起翘 + 角部放射垄 + 老角梁 + 椽头带）
  results.push(await shot('corner-near', { assetId: PV, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 45, elevationDeg: 14, distance: 4.5 }, 'pavilion-corner-near.png', () => wheel(-1)));
  // 檐下仰视（椽头带 + 望板底面 DoubleSide + 柱列额枋）
  results.push(await shot('eave-underside', { assetId: PV, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: -8, distance: 4.5 }, 'pavilion-eave-underside.png'));

  // ── 批 3：转台轮（console 干净轮 az 扫描 6 向——无截图，只收集 console）────────
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: PV, count: 2, seedBase: 1, spacing: 7, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 10, azimuthDeg: az, elevationDeg: 16 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  const turntableConsole = await evalJs(`window.__t02804Console`);

  return { canary, results, turntableConsole };
};
