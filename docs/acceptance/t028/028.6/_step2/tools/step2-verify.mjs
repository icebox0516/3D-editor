// T028.6 Step 2 材质真实编译验证（景观桥 default 青灰 + 汉白玉卡 + 转台 6 向——
// console 零错零警）。机位口径沿 028.1–028.5 Step 2 实证协议：place → view(az/el)
// → freezeTime(25) → Home（place 触发自动对焦 fly-to 覆盖 view() 位置——view 只
// 贡献方向、Home 才是落距者）；近景 wheel 缩放补偿。
// 必编译 program 全集（Step 2 两裁定——一新增一直复用）：stone-course（新键——
// bed joint 水平层理行 + per-course 错缝竖缝 + 块间色差 + 拱脚湿暗带，桥身
// Extrude 世界米帧 + 拱圈块石 Box 0–1 副域混合尺度帧）+ grain-fine（直复用键
// ——石栏杆 64 部件细料石微颗粒，与配电柜/亭宝顶跨资产共享 program 断言位）。
// 桥 = 9.50m 长 × 3.87 高 × 2.40 宽跨空构筑物——中距 distance 14 全桥可读；
// 侧视 az 90 = 桥纵剖大面（stone-course 第一消费面：条石层理水平行身份承重）；
// 双桥并置 spacing 14 / distance 24；近景 az 55/el 40（台阶踏面 + 望柱栏板 +
// 寻杖 grain-fine 面）；桥下仰视 el -15（拱腹 + 拱圈块石 Box 副域演绎位 +
// 拱脚湿暗带）；汉白玉卡单帧（跨卡共享 program——整桥换石材色卡链证据）。
const FRAMES = 'docs/acceptance/t028/028.6/_step2/frames';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02806Console = [];
    const push = (level) => (...a) => window.__t02806Console.push(level + ':' + a.map(String).join(' '));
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

  const GB = 'asset_garden_bridge';

  // ── 批 1：中距身份（跨空拱洞 + 台阶蹬道 + 望柱栏板节奏 + 桥台接地/跨段悬空）──
  results.push(await shot('mid', { assetId: GB, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 14 }, 'bridge-mid.png'));
  // 侧视大面（stone-course 第一消费面：桥纵剖条石层理水平行 + 错缝竖缝 + 拱券块石环）
  results.push(await shot('side', { assetId: GB, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 90, elevationDeg: 8, distance: 12 }, 'bridge-side.png'));
  // 双桥并置（programs 不增 + 跨实例共享 program + 跨空体量横照）
  results.push(await shot('two', { assetId: GB, count: 2, seedBase: 1, spacing: 14, jitter: false }, { azimuthDeg: 60, elevationDeg: 14, distance: 24 }, 'bridge-two.png'));

  // ── 批 2：近景（台阶踏面/望柱柱头/栏板/寻杖 grain-fine 面 + 栏杆节奏近读）──
  results.push(await shot('rail-near', { assetId: GB, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 55, elevationDeg: 40, distance: 5 }, 'bridge-rail-near.png', () => wheel(-1)));
  // 桥下仰视（拱腹 + 拱圈块石 Box 副域层理演绎位 + 拱脚湿暗带 + 跨段悬空就位语义）
  results.push(await shot('soffit', { assetId: GB, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 70, elevationDeg: -15, distance: 6 }, 'bridge-soffit.png'));
  // 俯视（台阶蹬道节奏 + 拱顶平台 + 双侧栏杆带）
  results.push(await shot('topview', { assetId: GB, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 20, elevationDeg: 70, distance: 16 }, 'bridge-topview.png'));

  // ── 批 3：汉白玉卡单帧（跨卡共享 program——整桥换石材色卡链证据）──────────────
  results.push(await shot('marble', { assetId: GB, count: 1, seedBase: 1, preset: 'marble-white', jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 14 }, 'bridge-marble.png'));

  // ── 批 4：转台轮（console 干净轮 az 扫描 6 向——双桥并置，无截图只收集 console）──
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: GB, count: 2, seedBase: 1, spacing: 14, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 16, azimuthDeg: az, elevationDeg: 16 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  const turntableConsole = await evalJs(`window.__t02806Console`);

  return { canary, results, turntableConsole };
};
