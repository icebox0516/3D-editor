// T028.5 Step 3b 批 2：近缘差分（任务书 Acceptance——**核心差分 = vs 廊架**
// 〔同构件语言不同形制：连续多开间长廊 4 开间 10 柱总长 16.15 vs 双开间单体 6 柱
// 6.50——柱列开间数与总长比像素级可读〕+ vs 岗亭/亭/遮阳伞域内差分沿承 + 域内
// 五件同场横照）+ 尺度横照（**长向通行语义——人沿廊通行可读**，026.2 行人同场：
// 步态帧 ×3 机位 + 坐憩近场 + 树比例）。
// 布局法沿 028.1/028.3/028.4 批 2：place assetIds → 沿 X ±spacing/2；人通行帧
// spacing 0.03 = 行人立于廊中心（对象 0 廊 + 对象 1 人几乎同点——净通行带 1.45m 中）。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.5/frames';
const PC = 'asset_pergola_corridor';
const PG = 'asset_pergola';
const GB = 'asset_guard_booth';
const PV = 'asset_garden_pavilion';
const PARASOL = 'asset_parasol';
const PS = 'asset_people_standing';
const PW = 'asset_people_walking';
const CAMPHOR = 'asset_tree_camphor';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02805bConsole2 = [];
    const push = (level) => (...a) => window.__t02805bConsole2.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-b2-on';
  })()`);

  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );

  const results = { shots: [] };
  const shot = async (label, placeOpts, viewOpts, file) => {
    const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await pressHome();
    await sleep(1400);
    await screenshot(`${FRAMES}/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.unfreezeTime()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(300);
    results.shots.push({ label, placed: placed?.placed ?? placed, dc: st.drawCalls, tri: st.triangles, obj: st.objects, file });
  };

  // ── 核心差分 ① vs 廊架（同构件语言不同形制——任务书差分判据：开间数与总长比像素级可读）──
  await shot('diff-vs-pergola', { assetIds: [PC, PG], count: 2, seedBase: 1, spacing: 13, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 26 }, 'diff-vs-pergola.png');
  await shot('diff-vs-pergola-az90', { assetIds: [PC, PG], count: 2, seedBase: 1, spacing: 13, jitter: false }, { azimuthDeg: 90, elevationDeg: 10, distance: 26 }, 'diff-vs-pergola-az90.png');

  // ── 差分 ② vs 岗亭（长向连续通透柱列 vs 封闭值守箱体——沿承）──
  await shot('diff-vs-guard-booth', { assetIds: [PC, GB], count: 2, seedBase: 1, spacing: 11, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 22 }, 'diff-vs-guard-booth.png');

  // ── 差分 ③ vs 亭（线式多开间延展 vs 点式中心对称——沿承）──
  await shot('diff-vs-pavilion', { assetIds: [PC, PV], count: 2, seedBase: 1, spacing: 12, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 24 }, 'diff-vs-pavilion.png');

  // ── 差分 ④ vs 遮阳伞（建筑构件谱长廊 vs 家具构件谱可动伞——沿承）──
  await shot('diff-vs-parasol', { assetIds: [PC, PARASOL], count: 2, seedBase: 1, spacing: 11, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 22 }, 'diff-vs-parasol.png');

  // ── 域内五件同场（连廊+廊架+岗亭+亭+伞——园区建筑件语汇横照：线式长廊/线式单体/箱式/点式/伞式五谱位）──
  await shot('diff-five-kinds', { assetIds: [PC, PG, GB, PV, PARASOL], count: 5, seedBase: 1, spacing: 10, jitter: false }, { azimuthDeg: 35, elevationDeg: 16, distance: 36 }, 'diff-five-kinds.png');

  // ── 长向通行语义横照（任务书：人沿廊通行可读——026.2 行人同场；净高 3.2 vs 人 1.68 头顶净空 1.52m）──
  await shot('in-walk-az90', { assetIds: [PC, PW], count: 2, seedBase: 1, spacing: 0.03, jitter: false }, { azimuthDeg: 90, elevationDeg: 7, distance: 7 }, 'scale-in-walk-az90.png');
  await shot('in-walk-az35', { assetIds: [PC, PW], count: 2, seedBase: 1, spacing: 0.03, jitter: false }, { azimuthDeg: 35, elevationDeg: 8, distance: 8 }, 'scale-in-walk-az35.png');
  // 沿长轴纵深（柱列纵深 + 人前方净空连续——长向连续通行语义最直接读向）
  await shot('in-walk-az0', { assetIds: [PC, PW], count: 2, seedBase: 1, spacing: 0.03, jitter: false }, { azimuthDeg: 0, elevationDeg: 7, distance: 9 }, 'scale-in-walk-az0.png');
  // 近场坐憩语境（坐憩带 0.42 坐面高 vs 站姿人 1.68——连廊特有连续坐憩带）
  await shot('in-near-az100', { assetIds: [PC, PS], count: 2, seedBase: 1, spacing: 0.03, jitter: false }, { azimuthDeg: 100, elevationDeg: 8, distance: 4.5 }, 'scale-in-near-az100.png');

  // ── 与树比例（园区语境——香樟同场 + 光影同向）──
  await shot('with-tree', { assetIds: [PC, CAMPHOR], count: 2, seedBase: 1, spacing: 12, jitter: true }, { azimuthDeg: 35, elevationDeg: 12, distance: 26 }, 'scale-with-tree.png');

  results.console = await evalJs(`window.__t02805bConsole2`);
  writeFileSync('docs/acceptance/t028/028.5/tools/batch2-diff-scale.result.json', JSON.stringify(results, null, 2));
  return { shotCount: results.shots.length, consoleCount: (results.console || []).length };
};
