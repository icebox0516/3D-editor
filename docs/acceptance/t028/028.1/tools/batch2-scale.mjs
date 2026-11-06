// T028.1 Step 3b 批 2：尺度横照含人可通行（任务书待裁决位 4 / architecture workflow
// Step 3「与行人同场——通行净高语义可读；与树/设施比例读向」）+ 批 1 六架合桶 dc 补帧。
// 布局法：place 网格 count=2 columns=2 rows=1 → 两对象沿 X 轴 ±spacing/2 —— spacing 0.03
// 使行人（对象 1）与廊架（对象 0）几乎同点 = 行人立于廊架通道正中（架下通行语义）。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.1/frames';
const PG = 'asset_pergola', PS = 'asset_people_standing', PW = 'asset_people_walking';
const CAMPHOR = 'asset_tree_camphor', PARASOL = 'asset_parasol';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02801ConsoleB2 = [];
    const push = (level) => (...a) => window.__t02801ConsoleB2.push(level + ':' + a.map(String).join(' '));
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
    results.shots.push({ label, placed, dc: st.drawCalls, tri: st.triangles, obj: st.objects, file });
  };

  // ── 人可通行横照（行人立于通道正中——净高 2.5 vs 人 1.68：头顶净空 0.8m 语义可读）──
  // az35 侧前中近距（人全高 + 主梁底同帧——净高读向主帧）
  await shot('passage-stand-az35',
    { assetIds: [PG, PS], count: 2, seedBase: 1, spacing: 0.03, jitter: false },
    { azimuthDeg: 35, elevationDeg: 8, distance: 7.5 }, 'scale-passage-stand-az35.png');
  // az90 正侧（沿长轴纵深——通道延展 + 柱列节奏 + 人前通行面）
  await shot('passage-stand-az90',
    { assetIds: [PG, PS], count: 2, seedBase: 1, spacing: 0.03, jitter: false },
    { azimuthDeg: 90, elevationDeg: 7, distance: 8 }, 'scale-passage-stand-az90.png');
  // 行走行人（通行进行时——步态 + 架下纵深）
  await shot('passage-walk-az35',
    { assetIds: [PG, PW], count: 2, seedBase: 1, spacing: 0.03, jitter: false },
    { azimuthDeg: 55, elevationDeg: 7, distance: 7 }, 'scale-passage-walk-az55.png');
  // 近距（人锚 1.68 与坐凳 0.45/净高 2.5 的近场比例——坐憩联动语境）
  await shot('passage-near',
    { assetIds: [PG, PS], count: 2, seedBase: 1, spacing: 0.03, jitter: false },
    { azimuthDeg: 120, elevationDeg: 8, distance: 4.5 }, 'scale-passage-near-az120.png');
  // 双人（一立一行——通行 + 坐憩双语义位；一人在凳侧）
  await shot('passage-two-people',
    { assetIds: [PG, PS, PW], count: 3, seedBase: 1, spacing: 0.9, jitter: false },
    { azimuthDeg: 35, elevationDeg: 10, distance: 8 }, 'scale-passage-two-people.png');

  // ── 与树比例读向（香樟 ~8-10m vs 廊架 2.8m——园区可信度：树冠远高于廊架、廊下人尺度）──
  await shot('with-tree',
    { assetIds: [PG, CAMPHOR], count: 2, seedBase: 1, spacing: 10, jitter: true },
    { azimuthDeg: 35, elevationDeg: 12, distance: 17 }, 'scale-with-tree.png');
  // ── 与设施比例读向（遮阳伞 2.43——近人尺度休憩设施与建筑件并置：伞面 ≈ 净高同档）──
  await shot('with-parasol',
    { assetIds: [PG, PARASOL], count: 2, seedBase: 1, spacing: 6.5, jitter: true },
    { azimuthDeg: 35, elevationDeg: 10, distance: 11 }, 'scale-with-parasol.png');

  // ── 批 1 补：六架同槽合桶 dc（shot 流程——截图后 stats 时机可信）──
  await shot('six-bucket',
    { assetId: PG, count: 6, seedBase: 1, jitter: false, spacing: 12 },
    { azimuthDeg: 35, elevationDeg: 16, distance: 30 }, 'six-buckets-az35.png');

  results.console = await evalJs(`window.__t02801ConsoleB2`);
  writeFileSync('docs/acceptance/t028/028.1/tools/batch2-scale.result.json', JSON.stringify(results, null, 2));
  return { shotCount: results.shots.length, consoleCount: (results.console || []).length };
};
