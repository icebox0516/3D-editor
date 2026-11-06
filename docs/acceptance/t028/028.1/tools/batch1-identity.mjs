// T028.1 Step 3b 批 1：三必做（身份判定 + 统一基线帧 + tri/dc 契约对账）+ 色卡链横向
// + 转台 console 干净轮。机位口径沿 027.x/_step2 实证协议：place → view(az/el) →
// freezeTime(25) → Home（place 触发自动对焦 fly-to 覆盖 view() 位置——view 只贡献方向、
// Home 才是落距者）；近景 wheel 缩放补偿。
// 廊架 = 6.5m 宽 × 3.4m 深 × 2.8m 高建筑件——中距 9–10、近距 3.5–4（沿 _step2 实证档）。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.1/frames';
const PG = 'asset_pergola';
const TRI_DECLARED = 756; // meta.triangleCount（模块头面数账目：木面 372 + 金属 384）

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02801ConsoleB1 = [];
    const push = (level) => (...a) => window.__t02801ConsoleB1.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-b1-on';
  })()`);

  // 金丝雀：canvas 拓扑（主 canvas 应 ≈ 主视口级——错绑小地图即弃用结构化工具）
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

  const results = { canary, shots: [] };
  const emptyStats = await evalJs(`window.__tree3aPerf.stats()`);
  results.emptyBaseline = emptyStats;

  const shot = async (label, placeOpts, viewOpts, file, postHome = null) => {
    const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await pressHome();
    await sleep(1200);
    if (postHome) { await postHome(); await sleep(700); }
    await screenshot(`${FRAMES}/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.unfreezeTime()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(300);
    results.shots.push({ label, placed, dc: st.drawCalls, tri: st.triangles, obj: st.objects, prog: st.programs, geo: st.geometries, file });
    return st;
  };

  // ── 三必做 2：统一基线帧（M25 同构口径 az35/el12 + freezeTime(25) + day 固定灯光）──
  await shot('baseline', { assetId: PG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 9 }, 'baseline.png');

  // ── 三必做 1：身份判定（Spec §1 中距三要素 + 近缘差分）──
  // az35 主方位中距（柱列节奏 + 整体比例全帧）——基线帧兼任，另拍稍远全貌
  await shot('identity-mid', { assetId: PG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 12 }, 'identity-az35-mid.png');
  // 背光位（BS22 同构 az215 带——格栅条状漏光 = 第一身份面 + 通透剪影）
  await shot('identity-backlit', { assetId: PG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 245, elevationDeg: 14, distance: 11 }, 'identity-az245-backlit.png');
  // 影同框低角（地影条状光斑——格栅漏光影子）
  await shot('identity-shadow', { assetId: PG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 215, elevationDeg: 8, distance: 12 }, 'identity-az215-shadow.png');
  // 侧方位（az110——柱列开间节奏 + 架深读向）
  await shot('identity-side', { assetId: PG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 110, elevationDeg: 10, distance: 11 }, 'identity-az110-side.png');
  // 格栅俯视（光影节奏 + 单向阵列读向）
  await shot('identity-slats-top', { assetId: PG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 55, distance: 8 }, 'identity-slats-zenith.png');
  // 近景构造（柱/梁/格栅三层语言 + 螺栓节点）
  await shot('identity-near', { assetId: PG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 55, elevationDeg: 6, distance: 3.6 }, 'identity-near-az55.png', () => wheel(-2));

  // ── 色卡链横向（同件多卡 Contact Sheet——逐卡可辨）──
  // 单卡帧 ×2（统一机位逐卡对照）
  await shot('card-default', { assetId: PG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 9 }, 'card-default.png');
  await shot('card-carbonized', { assetId: PG, count: 1, seedBase: 1, preset: 'carbonized', jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 9 }, 'card-carbonized.png');
  // 两卡并置帧（az90 侧向——两架并排，色差同帧可辨 + 几何同构）
  await shot('cards-pair', { assetId: PG, count: 2, seedBase: 1, presets: ['default', 'carbonized'], spacing: 10, jitter: false }, { azimuthDeg: 90, elevationDeg: 12, distance: 14 }, 'cards-pair-az90.png');

  // ── 契约对账：tri/dc（声明 756 × [主+影] pass + 环境；2 groups 合批档）──
  const contract = {};
  const s1 = await evalJs(`(async () => {
    window.__tree3aPerf.place(${JSON.stringify({ assetId: PG, count: 1, seedBase: 1, jitter: false })});
    window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 12, distance: 9 })});
    window.__tree3aPerf.freezeTime(25);
    return window.__tree3aPerf.stats();
  })()`);
  contract.single = s1;
  contract.triDelta = s1.triangles - emptyStats.triangles; // 主 pass 756 + 影 pass 756 = 1512 预期
  contract.triDeltaOverDeclared = contract.triDelta / TRI_DECLARED;
  // 同槽 6-run 合桶 dc 不增（六架同槽 = 1 桶 ×2 材质组——dc 恒定）
  const s6 = await evalJs(`(async () => {
    window.__tree3aPerf.place(${JSON.stringify({ assetId: PG, count: 6, seedBase: 1, jitter: false, spacing: 12 })});
    window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 16, distance: 28 })});
    window.__tree3aPerf.freezeTime(25);
    return window.__tree3aPerf.stats();
  })()`);
  contract.six = s6;
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(300);
  const afterClear = await evalJs(`window.__tree3aPerf.stats()`);
  contract.afterClear = afterClear;
  results.contract = contract;

  // ── 转台轮（console 干净轮 az 扫描 6 向——无截图，只收集 console）──
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: PG, count: 2, seedBase: 1, presets: ['default', 'carbonized'], spacing: 10, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 11, azimuthDeg: az, elevationDeg: 16 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  results.turntableConsole = await evalJs(`window.__t02801ConsoleB1`);

  writeFileSync('docs/acceptance/t028/028.1/tools/batch1-identity.result.json', JSON.stringify(results, null, 2));
  return { canary, shotCount: results.shots.length, triDelta: contract.triDelta, consoleCount: results.turntableConsole.length };
};
