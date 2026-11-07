// T028.7 Step 3b 批 2：近缘差分 + 尺度横照。
// 差分必答（Spec §1/§14 + 任务书 Acceptance）：① vs 人行护栏段（T025 设施侧
// 段式围栏——**竖向界面体量 vs 段式围栏域界差分**，任务书待裁决位 6 域界注记）
// ② vs 廊架（其下通过 ↔ 其侧界面 + 透空格栅 ↔ 实墙漏窗）③ vs 连廊（长向连续
// 通行界面 ↔ 竖向阻隔界面）④ vs 桥（**漏窗装饰性负空间 ↔ 拱洞结构功能负空间
// 分立判据**——任务书 Goal ②）⑤ vs 亭（纯界面无内空 ↔ 入驻庇护）
// + 域内六件同场（墙+护栏+廊架+连廊+亭+桥）。
// 尺度横照：人立墙端侧旁（墙高 2.40 vs 人 1.68——墙顶高过头顶 ~0.72m 全遮
// 视线语义 #1/#4 障景带；人必须落墙端外 x>2.06 防穿模——spacing 5 = 人 x+2.5）
// + 与树比例（香樟园区语境）。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.7/frames';
const GW = 'asset_garden_wall';
const PB = 'asset_pedestrian_barrier';
const PG = 'asset_pergola';
const PC = 'asset_pergola_corridor';
const PV = 'asset_garden_pavilion';
const GB = 'asset_garden_bridge';
const PS = 'asset_people_standing';
const CAMPHOR = 'asset_tree_camphor';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02807bConsole2 = [];
    const push = (level) => (...a) => window.__t02807bConsole2.push(level + ':' + a.map(String).join(' '));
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

  // ── 差分 ① vs 人行护栏段（域界必答——竖向界面体量 ↔ 段式围栏）──
  await shot('diff-vs-barrier', { assetIds: [GW, PB], count: 2, seedBase: 1, spacing: 7, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 16 }, 'diff-vs-barrier.png');

  // ── 差分 ② vs 廊架（其侧界面 ↔ 其下通过；实墙漏窗 ↔ 透空格栅）──
  await shot('diff-vs-pergola', { assetIds: [GW, PG], count: 2, seedBase: 1, spacing: 9, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 18 }, 'diff-vs-pergola.png');

  // ── 差分 ③ vs 连廊（竖向阻隔界面 ↔ 长向连续通行）──
  await shot('diff-vs-corridor', { assetIds: [GW, PC], count: 2, seedBase: 1, spacing: 11, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 21 }, 'diff-vs-corridor.png');

  // ── 差分 ④ vs 桥（漏窗装饰性负空间 ↔ 拱洞结构功能负空间——分立判据必答）──
  await shot('diff-vs-bridge', { assetIds: [GW, GB], count: 2, seedBase: 1, spacing: 9, jitter: false }, { azimuthDeg: 90, elevationDeg: 8, distance: 18 }, 'diff-vs-bridge.png');

  // ── 差分 ⑤ vs 亭（纯界面无内空 ↔ 入驻庇护）──
  await shot('diff-vs-pavilion', { assetIds: [GW, PV], count: 2, seedBase: 1, spacing: 8, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 17 }, 'diff-vs-pavilion.png');

  // ── 域内六件同场（墙+护栏+廊架+连廊+亭+桥——域界 + 域内谱位横照互不混淆）──
  await shot('diff-six-kinds', { assetIds: [GW, PB, PG, PC, PV, GB], count: 6, seedBase: 1, spacing: 11, jitter: false }, { azimuthDeg: 35, elevationDeg: 16, distance: 46 }, 'diff-six-kinds.png');

  // ── 尺度横照 ①：人立墙端侧旁（墙高 2.40 vs 人 1.68——全遮视线读向；
  //    spacing 5 = 人 x+2.5 落墙端外 0.44m 防穿模）──
  await shot('scale-person-az35', { assetIds: [GW, PS], count: 2, seedBase: 1, spacing: 5, jitter: false }, { azimuthDeg: 35, elevationDeg: 6, distance: 9 }, 'scale-person-az35.png');
  await shot('scale-person-az90', { assetIds: [GW, PS], count: 2, seedBase: 1, spacing: 5, jitter: false }, { azimuthDeg: 90, elevationDeg: 4, distance: 8 }, 'scale-person-az90.png');

  // ── 尺度横照 ②：与树比例（香樟园区语境——树冠高于墙）──
  await shot('scale-with-tree', { assetIds: [GW, CAMPHOR], count: 2, seedBase: 1, spacing: 9, jitter: true }, { azimuthDeg: 35, elevationDeg: 10, distance: 18 }, 'scale-with-tree.png');

  results.console = await evalJs(`window.__t02807bConsole2`);
  writeFileSync('docs/acceptance/t028/028.7/tools/batch2-diff-scale.result.json', JSON.stringify(results, null, 2));
  return { shotCount: results.shots.length, shots: results.shots.map((s) => `${s.label}: dc=${s.dc} tri=${s.tri}`), consoleCount: (results.console || []).length };
};
