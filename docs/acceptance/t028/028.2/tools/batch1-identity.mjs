// T028.2 Step 3b 批 1：三必做（身份判定 + 统一基线帧 + tri/dc 契约对账）+ 色卡链横向
// + 转台 console 干净轮。机位口径沿 028.1/028.2 _step2 实证协议：place → view(az/el) →
// freezeTime(25) → Home（place 触发自动对焦 fly-to 覆盖 view() 位置——view 只贡献方向、
// Home 才是落距者）；近景 wheel 缩放补偿。
// 岗亭 = 2.4m 宽（檐顶含出挑）× 1.9m 深 × 2.8m 高建筑件——中距 7–8（_step2 实证档）、近距 3.2–3.4。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.2/frames';
const GB = 'asset_guard_booth';
const TRI_DECLARED = 372; // meta.triangleCount（模块头面数账目：裙板 60 + 楣顶 72 + 框架 156 + 玻璃 72 + 底架 12）

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02802ConsoleB1 = [];
    const push = (level) => (...a) => window.__t02802ConsoleB1.push(level + ':' + a.map(String).join(' '));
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

  // ── 三必做 2：统一基线帧（az35/el12/d7 + freezeTime(25) + day 固定灯光——与 _step2
  //    booth-default-mid.png 同参数，跨会话逐位可复现对比位）──
  await shot('baseline', { assetId: GB, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 7 }, 'baseline.png');

  // ── 三必做 1：身份判定（Spec §1 识别四要件 + 近缘差分）──
  // az35 主方位中距（下实上玻双段立面 + 檐口线全帧）——基线帧兼任，另拍稍远全貌
  await shot('identity-mid', { assetId: GB, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 9 }, 'identity-az35-mid.png');
  // 长面正视（az90 = +Z 侧——通长窗带 + 窗棂分格节奏 + 下实上玻分段主读面）
  await shot('identity-long', { assetId: GB, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 90, elevationDeg: 10, distance: 8 }, 'identity-az90-long.png');
  // 门面正视（az0 = +X 端侧——玻璃门扇 + 门梃 + 门面窄条下实上玻延续；门位主锚 P2/P3 端侧短边）
  await shot('identity-door', { assetId: GB, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 0, elevationDeg: 8, distance: 7 }, 'identity-az0-door.png');
  // 背光位（az245——全围护封闭箱体剪影 + 玻璃面反光带 ≠ 廊架通透格架）
  await shot('identity-backlit', { assetId: GB, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 245, elevationDeg: 14, distance: 8 }, 'identity-az245-backlit.png');
  // 影同框低角（az215——实影整块 + 檐口出挑影线 = 全围护身份对照廊架条状光斑）
  await shot('identity-shadow', { assetId: GB, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 215, elevationDeg: 8, distance: 9 }, 'identity-az215-shadow.png');
  // 俯视（az35/el55——檐口四周出挑 0.20 + 两步线脚压顶 + 全围护箱体俯轮廓）
  await shot('identity-zenith', { assetId: GB, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 55, distance: 6.5 }, 'identity-zenith.png');
  // 近景构造（az55——窗棂分格 + 窗台压条骑缝分界线 + 角柱框架 + 门横杆）
  await shot('identity-near', { assetId: GB, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 55, elevationDeg: 10, distance: 3.4 }, 'identity-near-az55.png', () => wheel(-1));

  // ── 色卡链横向（同件多卡 Contact Sheet——逐卡可辨 + 双段卡值）──
  await shot('card-default', { assetId: GB, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 7 }, 'card-default.png');
  await shot('card-police', { assetId: GB, count: 1, seedBase: 1, preset: 'police', jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 7 }, 'card-police.png');
  // 两卡并置帧（az90 侧向——两亭并排，双段色差同帧可辨 + 几何同构；与 _step2 同参数）
  await shot('cards-pair', { assetId: GB, count: 2, seedBase: 1, presets: ['default', 'police'], spacing: 7, jitter: false }, { azimuthDeg: 90, elevationDeg: 14, distance: 11 }, 'cards-pair-az90.png');

  // ── 契约对账：tri/dc（声明 372 × [主+影] pass + 环境；5 groups 合批档）──
  const contract = {};
  const sDefault = await evalJs(`(async () => {
    window.__tree3aPerf.place(${JSON.stringify({ assetId: GB, count: 1, seedBase: 1, jitter: false })});
    window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 12, distance: 7 })});
    window.__tree3aPerf.freezeTime(25);
    return window.__tree3aPerf.stats();
  })()`);
  contract.singleDefault = sDefault;
  contract.triDeltaDefault = sDefault.triangles - emptyStats.triangles; // 主 372 + 影 372 = 744 预期
  contract.triDeltaOverDeclared = contract.triDeltaDefault / TRI_DECLARED;
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(300);
  // 警务卡跨卡几何同构（tri 逐位相同）
  const sPolice = await evalJs(`(async () => {
    window.__tree3aPerf.place(${JSON.stringify({ assetId: GB, count: 1, seedBase: 1, preset: 'police', jitter: false })});
    window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 12, distance: 7 })});
    window.__tree3aPerf.freezeTime(25);
    return window.__tree3aPerf.stats();
  })()`);
  contract.singlePolice = sPolice;
  contract.policeTriEqualsDefault = sPolice.triangles === sDefault.triangles;
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(300);
  // 两卡同槽（presets 轮转 = 2 桶——dc = 3 + 5×2×2；tri = 14 + 4×372）
  const sTwoCards = await evalJs(`(async () => {
    window.__tree3aPerf.place(${JSON.stringify({ assetId: GB, count: 2, seedBase: 1, presets: ['default', 'police'], spacing: 7, jitter: false })});
    window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 90, elevationDeg: 14, distance: 11 })});
    window.__tree3aPerf.freezeTime(25);
    return window.__tree3aPerf.stats();
  })()`);
  contract.twoCards = sTwoCards;
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(300);
  // 同槽 6-run 合桶 dc 不增（六亭同槽 = 1 桶 ×5 材质组——dc 恒定；tri = 14 + 12×372）
  const s6 = await evalJs(`(async () => {
    window.__tree3aPerf.place(${JSON.stringify({ assetId: GB, count: 6, seedBase: 1, jitter: false, spacing: 12 })});
    window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 16, distance: 28 })});
    window.__tree3aPerf.freezeTime(25);
    return window.__tree3aPerf.stats();
  })()`);
  contract.sixSameSlot = s6;
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(300);
  // 混景（岗亭 + 行人 + 香樟——tri 全量精算：14 + 2×(372+976+33580)）
  const sMixed = await evalJs(`(async () => {
    window.__tree3aPerf.place(${JSON.stringify({ assetIds: [GB, 'asset_people_standing', 'asset_tree_camphor'], count: 3, seedBase: 1, spacing: 7, jitter: false })});
    window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 14, distance: 18 })});
    window.__tree3aPerf.freezeTime(25);
    return window.__tree3aPerf.stats();
  })()`);
  contract.mixedBoothPersonTree = sMixed;
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  const afterClear = await evalJs(`window.__tree3aPerf.stats()`);
  contract.afterClear = afterClear;
  results.contract = contract;

  // ── 转台轮（console 干净轮 az 扫描 6 向——两卡并置；无截图，只收集 console）──
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: GB, count: 2, seedBase: 1, presets: ['default', 'police'], spacing: 7, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 8, azimuthDeg: az, elevationDeg: 18 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  results.turntableConsole = await evalJs(`window.__t02802ConsoleB1`);

  writeFileSync('docs/acceptance/t028/028.2/tools/batch1-identity.result.json', JSON.stringify(results, null, 2));
  return { canary, shotCount: results.shots.length, triDelta: contract.triDeltaDefault, consoleCount: results.turntableConsole.length };
};
