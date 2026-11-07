// T028.4 Step 3b 批 2：近缘差分三向（任务书 Acceptance——vs 廊架〔实体攒尖屋面 vs
// 通透格架〕/ vs 岗亭〔开敞柱列游憩 vs 封闭值守〕/ vs 遮阳伞〔攒尖建筑亭 vs 可动伞面〕）
// + 域内四件同场横照 + 尺度横照（人可入驻——亭下净空可读 + 步态 + 坐憩 + 树比例）。
// 布局法沿 028.1/028.3 批 2：place assetIds → 沿 X ±spacing/2；人入驻帧 spacing 0.03
// = 行人立于亭中心（对象 0 亭 + 对象 1 人几乎同点）。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.4/frames';
const PV = 'asset_garden_pavilion';
const PG = 'asset_pergola';
const GB = 'asset_guard_booth';
const PARASOL = 'asset_parasol';
const PS = 'asset_people_standing';
const PW = 'asset_people_walking';
const CAMPHOR = 'asset_tree_camphor';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02804bConsole2 = [];
    const push = (level) => (...a) => window.__t02804bConsole2.push(level + ':' + a.map(String).join(' '));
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

  // ── 近缘差分 ① vs 廊架（域内正交谱位：实体攒尖屋面 vs 通透格架漏空顶——差分判据①结构承证帧）──
  await shot('diff-vs-pergola', { assetIds: [PV, PG], count: 2, seedBase: 1, spacing: 6, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 12 }, 'diff-vs-pergola.png');
  await shot('diff-vs-pergola-az90', { assetIds: [PV, PG], count: 2, seedBase: 1, spacing: 6, jitter: false }, { azimuthDeg: 90, elevationDeg: 10, distance: 12 }, 'diff-vs-pergola-az90.png');

  // ── 近缘差分 ② vs 岗亭（开敞柱列四面临空游憩 vs 封闭值守箱体——谱位同档不同语义）──
  await shot('diff-vs-guard-booth', { assetIds: [PV, GB], count: 2, seedBase: 1, spacing: 5, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 11 }, 'diff-vs-guard-booth.png');

  // ── 近缘差分 ③ vs 遮阳伞（攒尖建筑亭〔屋面+柱列+额枋+坐凳〕vs 可动伞面〔单伞面+伞杆〕）──
  await shot('diff-vs-parasol', { assetIds: [PV, PARASOL], count: 2, seedBase: 1, spacing: 5, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 11 }, 'diff-vs-parasol.png');

  // ── 域内四件同场（亭+廊架+岗亭+伞——园区建筑件语汇横照：点式/线式/箱式/伞式四谱位）──
  await shot('diff-four-kinds', { assetIds: [PV, PG, GB, PARASOL], count: 4, seedBase: 1, spacing: 7, jitter: false }, { azimuthDeg: 35, elevationDeg: 14, distance: 16 }, 'diff-four-kinds.png');

  // ── 人可入驻横照（亭下净空 2.40 vs 人 1.68：头顶净空 0.72m 语义可读）──
  await shot('in-stand-az35', { assetIds: [PV, PS], count: 2, seedBase: 1, spacing: 0.03, jitter: false }, { azimuthDeg: 35, elevationDeg: 8, distance: 7.5 }, 'scale-in-stand-az35.png');
  await shot('in-stand-az90', { assetIds: [PV, PS], count: 2, seedBase: 1, spacing: 0.03, jitter: false }, { azimuthDeg: 90, elevationDeg: 7, distance: 8 }, 'scale-in-stand-az90.png');
  // 步态入驻（通行进行时 + 柱列纵深）
  await shot('in-walk-az55', { assetIds: [PV, PW], count: 2, seedBase: 1, spacing: 0.03, jitter: false }, { azimuthDeg: 55, elevationDeg: 7, distance: 7 }, 'scale-in-walk-az55.png');
  // 近距（坐凳座面 0.45 vs 人 1.68 近场比例——坐憩联动语境）
  await shot('in-near-az120', { assetIds: [PV, PS], count: 2, seedBase: 1, spacing: 0.03, jitter: false }, { azimuthDeg: 120, elevationDeg: 8, distance: 4.5 }, 'scale-in-near-az120.png');

  // ── 与树比例（园区语境——香樟同场 + 光影同向）──
  await shot('with-tree', { assetIds: [PV, CAMPHOR], count: 2, seedBase: 1, spacing: 9, jitter: true }, { azimuthDeg: 35, elevationDeg: 12, distance: 18 }, 'scale-with-tree.png');

  results.console = await evalJs(`window.__t02804bConsole2`);
  writeFileSync('docs/acceptance/t028/028.4/tools/batch2-diff-scale.result.json', JSON.stringify(results, null, 2));
  return { shotCount: results.shots.length, consoleCount: (results.console || []).length };
};
