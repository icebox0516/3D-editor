// T028.6 Step 3b 批 1：三必做① 身份判定（园桥语义首证三要件 + 拱曲线结构语言
// 读向——拱轴曲线/矢跨比可读 + vs 亭攒尖屋面覆盖曲线分立判据沿批 2）+ ② 统一
// 基线帧（与 _step2/frames/bridge-mid.png 同参数跨会话逐位比对）+ console 转台轮。
// 机位协议沿 028.1–028.5 / _step2 实证：place → view(az/el) → freezeTime(25) →
// Home（落距者）；近景 wheel 缩放补偿。
// 桥 = 9.50(X 长) × 2.40(Z 宽) × 3.87(H)——az90 垂直长轴 = 拱洞正面（拱曲线读向
// 主面）；az0 沿长轴 = 桥端台阶起步纵深（「其上通过」通行位语义）。
// 帧规划：
//   baseline（az35/el10/d14——与 _step2/frames/bridge-mid.png 同参数，跨会话比对）
//   + baseline-retake（批内复拍）——三必做②；
//   identity-az90-side（垂直长轴侧视：拱洞轮廓 + 台阶蹬道立面 + 望柱节奏——拱曲线读向主面）
//   identity-arch-through-az90（低平视 el2：视线穿过拱洞见对侧背景——拱承重结构
//     曲线 vs 亭屋面实体覆盖的分立判据像素位 + 跨下净空读向）
//   identity-az0-along（沿长轴桥端：台阶向上纵深 + 双侧栏杆夹峙通行带 = 桥面通行位）
//   identity-near-az60（近景：台阶踏面/望柱柱头帽/栏板/寻杖 + grain-fine 面）
//   ground-shadow-az35（地影：拱洞下地面受光 vs 桥台实影——跨段悬空就位语义像素证据）
//   topview-az90-el70（垂直俯视：台阶蹬道节奏可数 + 拱顶平台 + 双侧栏杆带）
//   转台 az 0/60/120/180/240/300（console 零错零警轮，双桥并置 spacing 14）。
const FRAMES = 'docs/acceptance/t028/028.6/frames';
const GB = 'asset_garden_bridge';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02806bConsole1 = [];
    const push = (level) => (...a) => window.__t02806bConsole1.push(level + ':' + a.map(String).join(' '));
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
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: GB, count: 1, seedBase: 1, jitter: false })})`);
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

  // ── 三必做② 基线帧（+ 批内复拍；az35/el10/d14 = _step2 bridge-mid 同参数）──
  results.push(await shot('baseline', { azimuthDeg: 35, elevationDeg: 10, distance: 14 }, 'baseline.png'));
  results.push(await shot('baseline-retake', { azimuthDeg: 35, elevationDeg: 10, distance: 14 }, 'baseline-retake.png'));

  // ── 三必做① 身份机位组 ──
  results.push(await shot('az90-side', { azimuthDeg: 90, elevationDeg: 8, distance: 13 }, 'identity-az90-side.png'));
  results.push(await shot('arch-through-az90', { azimuthDeg: 90, elevationDeg: 2, distance: 15 }, 'identity-arch-through-az90.png'));
  results.push(await shot('az0-along', { azimuthDeg: 0, elevationDeg: 14, distance: 13 }, 'identity-az0-along.png'));
  results.push(await shot('near-az60', { azimuthDeg: 60, elevationDeg: 30, distance: 5 }, 'identity-near-az60.png', () => wheel(-1)));
  results.push(await shot('ground-shadow-az35', { azimuthDeg: 35, elevationDeg: 30, distance: 14 }, 'ground-shadow-az35.png'));
  results.push(await shot('topview-az90', { azimuthDeg: 90, elevationDeg: 70, distance: 15 }, 'topview-az90.png'));

  // ── 转台轮（console 零错零警——az 扫描 6 向双桥并置）──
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
  const turntableConsole = await evalJs(`window.__t02806bConsole1`);

  return { canary, results, turntableConsole };
};
