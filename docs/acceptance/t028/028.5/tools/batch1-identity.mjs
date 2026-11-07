// T028.5 Step 3b 批 1：三必做① 身份判定 + ② 统一基线帧 + console 转台轮。
// 机位协议沿 028.1–028.4 / _step2 实证：place → view(az/el) → freezeTime(25) →
// Home（落距者）；近景 wheel 缩放补偿。
// 连廊 = 16.15(X 长) × 2.70(Z 宽) × 3.645(H)——az35 斜视长轴 / az90 垂直长轴侧视
// / az0 沿长轴端头纵深；地影俯角 el30（格栅漏光条状光斑 = Spec §1 第一身份面）。
// 帧规划：
//   baseline（az35/el10/d18——与 _step2/frames/corridor-mid.png 同参数，跨会话逐位比对）
//   + baseline-retake（批内复拍）——三必做②；
//   identity-az215-backlit（背光：格栅漏空透亮 + 柱列剪影节奏——透空格架顶差分判据）
//   identity-az90-side（垂直长轴侧视：10 柱双排全展开 + 4 开间可数——多开间连续身份面）
//   identity-az0-along（沿长轴端头：纵深柱列 + 坐憩带纵深 + 通透净空）
//   identity-near-az100（近距：柱面竖纹 + 坐凳带 + 梁柱节点 + 纵梁）
//   ground-shadow-az35（地影：格栅漏光条状光斑可数——028.1 第一身份面判据沿承）
//   lattice-underside-az70（檐下仰视：格栅底面 + 横梁底窄带 + 柱脚贴地）
//   topview-az90（垂直轴俯视：开间沿 X 均布可数 + 双排柱列 + 单向格栅阵列）
//   转台 az 0/60/120/180/240/300（console 零错零警轮，双廊并置 spacing 20）。
const FRAMES = 'docs/acceptance/t028/028.5/frames';
const PC = 'asset_pergola_corridor';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02805bConsole1 = [];
    const push = (level) => (...a) => window.__t02805bConsole1.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  // 金丝雀：canvas 拓扑（主 canvas 应 ≈ 主视口级——错绑小地图即弃用结构化工具）
  const canary = await evalJs(`(() => ({
    canvases: [...document.querySelectorAll('canvas')].map((c) => c.width + 'x' + c.height),
    perf: typeof window.__tree3aPerf,
  }))()`);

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
  const shot = async (label, viewOpts, file, postHome = null) => {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: PC, count: 1, seedBase: 1, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await pressHome();
    await sleep(1200);
    if (postHome) { await postHome(); await sleep(600); }
    await screenshot(`${FRAMES}/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    return { label, stats: { dc: st.drawCalls, tri: st.triangles, obj: st.objects, prog: st.programs }, file };
  };

  // ── 三必做② 基线帧（+ 批内复拍；az35/el10/d18 = _step2 corridor-mid 同参数）──
  results.push(await shot('baseline', { azimuthDeg: 35, elevationDeg: 10, distance: 18 }, 'baseline.png'));
  results.push(await shot('baseline-retake', { azimuthDeg: 35, elevationDeg: 10, distance: 18 }, 'baseline-retake.png'));

  // ── 三必做① 身份机位组 ──
  results.push(await shot('az215-backlit', { azimuthDeg: 215, elevationDeg: 12, distance: 20 }, 'identity-az215-backlit.png'));
  results.push(await shot('az90-side', { azimuthDeg: 90, elevationDeg: 8, distance: 16 }, 'identity-az90-side.png'));
  results.push(await shot('az0-along', { azimuthDeg: 0, elevationDeg: 8, distance: 16 }, 'identity-az0-along.png'));
  results.push(await shot('near-az100', { azimuthDeg: 100, elevationDeg: 6, distance: 4 }, 'identity-near-az100.png', () => wheel(-1)));
  results.push(await shot('ground-shadow-az35', { azimuthDeg: 35, elevationDeg: 30, distance: 13 }, 'ground-shadow-az35.png'));
  results.push(await shot('underside-az70', { azimuthDeg: 70, elevationDeg: -12, distance: 5 }, 'lattice-underside-az70.png'));
  results.push(await shot('topview-az90', { azimuthDeg: 90, elevationDeg: 70, distance: 22 }, 'topview-az90.png'));

  // ── 转台轮（console 零错零警——az 扫描 6 向双廊并置）──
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
  const turntableConsole = await evalJs(`window.__t02805bConsole1`);

  return { canary, results, turntableConsole };
};
