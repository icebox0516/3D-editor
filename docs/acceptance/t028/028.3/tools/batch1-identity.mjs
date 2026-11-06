// T028.3 Step 3b 批 1：三必做①身份判定 + ②统一基线帧 + 色卡链横向 + 转台 console。
// 机位协议沿 028.1/028.2/_step2 实证：place → view(az/el) → freezeTime(25) → Home
// （place 触发自动对焦 fly-to 覆盖 view() 位置——view 只贡献方向、Home 才是落距者）；
// 近景 wheel 缩放补偿。配电柜门面朝 +Z：az90 = 门面正对 / az0 = +X 侧向。
// baseline = az35/el12/d5（与 _step2/frames/cabinet-default-mid.png 同参数——跨会话
// 逐位复现对账用；028.1/028.2 baseline 同构「与 Step 2 中距帧同参数」先例）。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.3/frames';
const PC = 'asset_power_cabinet';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02803bConsole = [];
    const push = (level) => (...a) => window.__t02803bConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  // 金丝雀：canvas 拓扑（主 canvas 应 ≈ 主视口 1292×932 级——错绑小地图 200×140 即弃用）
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

  const results = { shots: [] };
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
    await sleep(300);
    results.shots.push({ label, placed: placed?.placed ?? placed, dc: st.drawCalls, tri: st.triangles, obj: st.objects, prog: st.programs, file });
  };

  // ── 三必做②统一基线帧（跨会话对账锚——与 _step2 default-mid 同参数）──
  await shot('baseline', { assetId: PC, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 5 }, 'baseline.png');
  // 基线复拍（批内第二拍——确定性双拍仲裁）
  await shot('baseline-retake', { assetId: PC, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 5 }, 'baseline-retake.png');

  // ── 三必做①身份判定帧（Spec §1 中距识别四要件 + §9 远近景保留）──
  // 中远距（中距不退化为「通用箱体」判定）
  await shot('identity-mid', { assetId: PC, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 9 }, 'identity-az35-mid.png');
  // 门面正对中近（整面门扇 + 门缝 + 警示组合 + 百叶带 + 竖把手全件读向）
  await shot('identity-door', { assetId: PC, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 90, elevationDeg: 10, distance: 3.5 }, 'identity-az90-door.png');
  // 背光剪影（封闭箱体轮廓——无通透漏光 vs 廊架条间透亮）
  await shot('identity-backlit', { assetId: PC, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 245, elevationDeg: 8, distance: 5 }, 'identity-az245-backlit.png');
  // 逆光影机位（柜 + 地影同框——封闭箱体整块实影 vs 廊架地影条状光斑）
  await shot('identity-shadow', { assetId: PC, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 215, elevationDeg: 14, distance: 5 }, 'identity-az215-shadow.png');
  // 侧向（柜体侧面同材质同色 + 窄深 0.4 + 竖长比例 2.36）
  await shot('identity-side', { assetId: PC, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 0, elevationDeg: 8, distance: 3.5 }, 'identity-az0-side.png');
  // 俯视（檐板四周出挑 0.10 = 柜高 6.1% + 檐板 X 展幅 0.9）
  await shot('identity-zenith', { assetId: PC, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 55, distance: 4.5 }, 'identity-zenith.png');
  // 近景材质（喷塑哑光板面 + 金属主调读向）
  await shot('identity-near', { assetId: PC, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 55, elevationDeg: 8, distance: 2.2 }, 'identity-near-az55.png', () => wheel(-2));

  // ── 色卡链横向（同机位两卡逐卡可辨 + 差分定位帧——板变框不变像素裁定输入）──
  await shot('card-default', { assetId: PC, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 5 }, 'card-default.png');
  await shot('card-teal-green', { assetId: PC, count: 1, seedBase: 1, preset: 'teal-green', jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 5 }, 'card-teal-green.png');
  await shot('cards-pair', { assetId: PC, count: 2, seedBase: 1, presets: ['default', 'teal-green'], spacing: 2.5, jitter: false }, { azimuthDeg: 90, elevationDeg: 14, distance: 7 }, 'cards-pair-az90.png');

  // ── 转台轮（console 干净——az 扫描 6 向两卡并置）──
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: PC, count: 2, seedBase: 1, presets: ['default', 'teal-green'], spacing: 2.5, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 6, azimuthDeg: az, elevationDeg: 18 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  const turntableConsole = await evalJs(`window.__t02803bConsole`);
  const batchConsole = turntableConsole; // 收集器覆盖本批全部动作

  results.canary = canary;
  results.turntableConsole = turntableConsole;
  results.batchConsole = batchConsole;
  writeFileSync('docs/acceptance/t028/028.3/tools/batch1-identity.result.json', JSON.stringify(results, null, 2));
  return { canary, shotCount: results.shots.length, consoleCount: (batchConsole || []).length };
};
