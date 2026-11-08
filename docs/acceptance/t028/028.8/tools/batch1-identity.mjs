// T028.8 Step 3b 批 1：三必做①身份判定帧群 + 统一基线帧（双拍）+ 转台 console。
// 机位口径沿 028.1–028.7 实证协议：place → view(az/el) → freezeTime(25) → Home
// （place 触发自动对焦 fly-to 覆盖 view() 位置——view 只贡献方向、Home 落距）；
// 近景 wheel 缩放补偿。门架穿越方向 Z、楣长轴 X（bootstrap.ts view() 方位约定：
// az90 = 相机落 +Z 正对门面/穿越口展开 = 涂装第一消费面；az0 = 沿楣长轴 X）。
// 基线参数 = az35/el10/d14（与 _step2/frames/gate-mid.png 同参数——跨会话对比基准）。
// 身份承重帧：双柱横楣门架剪影（az35 中距）/ 门面正视（净宽 8.0 + 净高 4.0 比例
// + 牌位色带 + 深色收边出台）/ 门洞贯通透景（az90/az65 低角——楣下两柱之间见
// 地面与地平线 = 通行负空间几何开放非挖洞 + 无门扇无启闭机构）/ 牌位近景
// （涂装橘纹 + 牌板色带纯色）/ 低角（柱础深色带 + 收边出台下缘）/ 沿楣长轴
//（楣全长剪影 + 双柱重叠 + 门洞 X 跨侧证）。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.8/frames';
const EG = 'asset_entrance_gate';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02808bConsole1 = [];
    const push = (level) => (...a) => window.__t02808bConsole1.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-b1-on';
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
    for (let i = 0; i < ${Math.abs(n)}; i++) {
      c.dispatchEvent(new WheelEvent('wheel', { deltaY: ${n} < 0 ? -120 : 120, clientX: 960, clientY: 500, bubbles: true, cancelable: true }));
    }
    return 'wheel';
  })()`);

  // 环境基线（clear 后取真基线——028.4 O-9 教训）
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: EG, count: 0 })})`).catch(() => {});
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(900);
  const baseline = await evalJs(`window.__tree3aPerf.stats()`);

  const results = { shots: [] };
  const shot = async (label, placeOpts, viewOpts, file, postHome = null) => {
    const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await pressHome();
    await sleep(1400);
    if (postHome) { await postHome(); await sleep(600); }
    await screenshot(`${FRAMES}/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.unfreezeTime()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(300);
    results.shots.push({ label, placed: placed?.placed ?? placed, dc: st.drawCalls, tri: st.triangles, prog: st.programs, file });
  };

  // ── 统一基线帧（双拍——批内确定性）+ 身份帧群 ──
  await shot('baseline', { assetId: EG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 14 }, 'baseline.png');
  await shot('baseline-retake', { assetId: EG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 14 }, 'baseline-retake.png');
  // 门面正视（涂装第一消费面：双柱 + 横楣 + 牌位色带 + 收边出台 + 门洞净宽/净高比例读向）
  await shot('front-az90', { assetId: EG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 90, elevationDeg: 6, distance: 14 }, 'identity-front-az90.png');
  // 门洞贯通透景（低角 az90——楣下两柱之间见地面与地平线 = 通行负空间几何开放非挖洞）
  await shot('through-az90', { assetId: EG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 90, elevationDeg: 3, distance: 20 }, 'identity-through-az90.png');
  // 斜向透景（az65——门洞深度 + 双柱前后读 + 楣下净空侧证）
  await shot('through-az65', { assetId: EG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 65, elevationDeg: 5, distance: 16 }, 'identity-through-az65.png');
  // 牌位近景（涂装橘纹 + 牌板色带近读）+ wheel(-2) 补偿（_step2 near 同参）
  await shot('plate-near', { assetId: EG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 60, elevationDeg: 14, distance: 6 }, 'identity-plate-near.png', () => wheel(-2));
  // 低角（柱础深色带 grain-fine 面 + 基座出台 + 收边出台下缘）
  await shot('plinth-cap', { assetId: EG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 75, elevationDeg: -10, distance: 8 }, 'identity-plinth-cap.png');
  // 沿楣长轴（az0——楣全长剪影 + 双柱重叠 + 出挑端头 + 门洞 X 跨侧证）
  await shot('az0-along', { assetId: EG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 0, elevationDeg: 6, distance: 16 }, 'identity-az0-along.png');

  // ── 转台轮（console 干净轮 az 扫描 6 向——双门架并置，无截图只收集 console）──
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
  const turntableConsole = await evalJs(`window.__t02808bConsole1`);

  results.canary = canary;
  results.envBaseline = { dc: baseline.drawCalls, tri: baseline.triangles, geo: baseline.geometries, prog: baseline.programs, obj: baseline.objects };
  results.turntableConsole = turntableConsole;
  writeFileSync('docs/acceptance/t028/028.8/tools/batch1-identity.result.json', JSON.stringify(results, null, 2));
  return { canary, envBaseline: results.envBaseline, shots: results.shots.map((s) => `${s.label}: dc=${s.dc} tri=${s.tri} prog=${s.prog}`), consoleCount: (turntableConsole || []).length };
};
