// T028.7 Step 3b 批 1：三必做①身份判定帧群 + 统一基线帧（双拍）+ 转台 console。
// 机位口径沿 028.1–028.6 实证协议：place → view(az/el) → freezeTime(25) → Home
// （place 触发自动对焦 fly-to 覆盖 view() 位置——view 只贡献方向、Home 落距）；
// 近景 wheel 缩放补偿。墙面法向 Z：az90 正对墙面 = 白粉墙第一消费面。
// 基线参数 = az35/el10/d7（与 _step2/frames/wall-mid.png 同参数——跨会话对比基准）。
// 身份承重帧：竖向界面体量（az35 中距）/ 漏窗方洞 + 直棂阵列 + 外框（az90 正视
// + 近景）/ 贯通洞透景（az90/az65 洞后地平线可读 = 几何挖洞非贴图）/ 三段横带
// + 压顶出挑 + 勒脚（低角 el-6）/ 长轴向纵深（az0）。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.7/frames';
const GW = 'asset_garden_wall';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02807bConsole1 = [];
    const push = (level) => (...a) => window.__t02807bConsole1.push(level + ':' + a.map(String).join(' '));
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
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: GW, count: 0 })})`).catch(() => {});
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(900);
  const baseline = await evalJs(`window.__tree3aPerf.stats()`);

  const results = { shots: [] };
  const shot = async (label, placeOpts, viewOpts, file, postHome = null, clip = null) => {
    const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await pressHome();
    await sleep(1400);
    if (postHome) { await postHome(); await sleep(600); }
    await screenshot(`${FRAMES}/${file}`, clip ? { clip } : undefined);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.unfreezeTime()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(300);
    results.shots.push({ label, placed: placed?.placed ?? placed, dc: st.drawCalls, tri: st.triangles, prog: st.programs, file });
  };

  // ── 统一基线帧（双拍——批内确定性）+ 身份帧群 ──
  await shot('baseline', { assetId: GW, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 7 }, 'baseline.png');
  await shot('baseline-retake', { assetId: GW, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 7 }, 'baseline-retake.png');
  // 正对墙面（白粉墙第一消费面：漏窗方洞 + 直棂 5 条 + 外框 + 三段横带 + 压顶出挑）
  await shot('front-az90', { assetId: GW, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 90, elevationDeg: 8, distance: 6 }, 'identity-front-az90.png');
  // 漏窗近景（直棂阵列 + 外框凸出 + 棂条方截面近读）+ wheel(-1) 补偿
  await shot('window-near', { assetId: GW, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 78, elevationDeg: 14, distance: 2.6 }, 'identity-window-near.png', () => wheel(-1));
  // 贯通洞透景（az90 洞后远景地平线可读 = 几何挖洞非贴图——身份承重）
  await shot('through-az90', { assetId: GW, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 90, elevationDeg: 4, distance: 8 }, 'identity-through-az90.png');
  // 斜向透景（az65——洞内直棂与洞后景同读 + 墙厚 0.24 侧带）
  await shot('through-az65', { assetId: GW, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 65, elevationDeg: 8, distance: 5 }, 'identity-through-az65.png');
  // 低角（勒脚基座横带 + 压顶出挑收头——三段上下段同读）
  await shot('plinth-cap', { assetId: GW, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 75, elevationDeg: -6, distance: 5 }, 'identity-plinth-cap.png');
  // 长轴向纵深（az0——墙端立面 + 长向体量 + 压顶连续线）
  await shot('az0-along', { assetId: GW, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 0, elevationDeg: 6, distance: 9 }, 'identity-az0-along.png');

  // ── 转台轮（console 干净轮 az 扫描 6 向——双墙并置，无截图只收集 console）──
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: GW, count: 2, seedBase: 1, spacing: 6, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 9, azimuthDeg: az, elevationDeg: 10 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  const turntableConsole = await evalJs(`window.__t02807bConsole1`);

  results.canary = canary;
  results.envBaseline = { dc: baseline.drawCalls, tri: baseline.triangles, geo: baseline.geometries, prog: baseline.programs, obj: baseline.objects };
  results.turntableConsole = turntableConsole;
  writeFileSync('docs/acceptance/t028/028.7/tools/batch1-identity.result.json', JSON.stringify(results, null, 2));
  return { canary, envBaseline: results.envBaseline, shots: results.shots.map((s) => `${s.label}: dc=${s.dc} tri=${s.tri} prog=${s.prog}`), consoleCount: (turntableConsole || []).length };
};
