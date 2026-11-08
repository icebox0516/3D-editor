// T028.8 Step 3b 批 2：近缘差分 + 尺度横照。
// 差分必答（Spec §1 近缘差分 + 任务书 Acceptance）：
// ① vs 人行护栏段（T025 设施侧段式围栏/阻拦域——标识门架〔静态标识构筑物〕vs
//    管控阻拦设施域界注记，任务书待裁决位 6）
// ② vs 岗亭（028.2 值守容器——旁侧值守 ↔ 边界穿越口标识承载）
// ③ vs 景墙（028.7 纯围合不可穿「其侧通过」↔ 穿越口「其间通过」+ 漏窗装饰
//    观眺负空间 ↔ 门洞通行功能负空间——负空间三分立判据之一）
// ④ vs 桥（028.6 拱洞结构承重负空间 ↔ 门洞通行功能负空间——负空间三分立判据之二）
// ⑤ vs 廊架（「其下通过」↔「其间通过」）⑥ vs 连廊 ⑦ vs 亭
// + 域内八件同场（门架+护栏+岗亭+墙+桥+廊架+连廊+亭——域内谱位横照互不混淆）。
// 尺度横照：人从门洞中通过（spacing 5 = 人落 x+2.5 门洞内 z=0 门架平面——
// 楣下净空 4.0 vs 人 1.68 读向 + 门洞净宽读向）+ 与树比例（香樟园区语境）。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.8/frames';
const EG = 'asset_entrance_gate';
const PB = 'asset_pedestrian_barrier';
const GB = 'asset_guard_booth';
const GW = 'asset_garden_wall';
const BR = 'asset_garden_bridge';
const PG = 'asset_pergola';
const PC = 'asset_pergola_corridor';
const PV = 'asset_garden_pavilion';
const PS = 'asset_people_standing';
const CAMPHOR = 'asset_tree_camphor';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02808bConsole2 = [];
    const push = (level) => (...a) => window.__t02808bConsole2.push(level + ':' + a.map(String).join(' '));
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

  // ── 差分 ① vs 人行护栏段（T025 域界——标识门架 vs 管控/围栏设施）──
  await shot('diff-vs-barrier', { assetIds: [EG, PB], count: 2, seedBase: 1, spacing: 12, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 18 }, 'diff-vs-barrier.png');

  // ── 差分 ② vs 岗亭（值守容器 ↔ 穿越口标识承载——域界分立照片实证 P2/P3 读向）──
  await shot('diff-vs-booth', { assetIds: [EG, GB], count: 2, seedBase: 1, spacing: 11, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 18 }, 'diff-vs-booth.png');

  // ── 差分 ③ vs 景墙（纯围合不可穿「其侧通过」↔ 穿越口「其间通过」+ 负空间三分立之一）──
  await shot('diff-vs-wall', { assetIds: [EG, GW], count: 2, seedBase: 1, spacing: 11, jitter: false }, { azimuthDeg: 70, elevationDeg: 8, distance: 18 }, 'diff-vs-wall.png');

  // ── 差分 ④ vs 桥（拱洞结构承重负空间 ↔ 门洞通行功能负空间——三分立之二必答）──
  await shot('diff-vs-bridge', { assetIds: [EG, BR], count: 2, seedBase: 1, spacing: 14, jitter: false }, { azimuthDeg: 90, elevationDeg: 8, distance: 22 }, 'diff-vs-bridge.png');

  // ── 差分 ⑤ vs 廊架（其下通过 ↔ 其间通过）──
  await shot('diff-vs-pergola', { assetIds: [EG, PG], count: 2, seedBase: 1, spacing: 11, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 20 }, 'diff-vs-pergola.png');

  // ── 差分 ⑥ vs 连廊 ──
  await shot('diff-vs-corridor', { assetIds: [EG, PC], count: 2, seedBase: 1, spacing: 14, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 24 }, 'diff-vs-corridor.png');

  // ── 差分 ⑦ vs 亭 ──
  await shot('diff-vs-pavilion', { assetIds: [EG, PV], count: 2, seedBase: 1, spacing: 11, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 20 }, 'diff-vs-pavilion.png');

  // ── 域内八件同场（门架+护栏+岗亭+墙+桥+廊架+连廊+亭——域内谱位横照互不混淆）──
  await shot('diff-eight-kinds', { assetIds: [EG, PB, GB, GW, BR, PG, PC, PV], count: 8, seedBase: 1, spacing: 12, jitter: false }, { azimuthDeg: 35, elevationDeg: 16, distance: 55 }, 'diff-eight-kinds.png');

  // ── 尺度横照 ①：人从门洞中通过（spacing 5 = 人落 x+2.5 门洞内〔柱内面 ±4.0 内
  //    1.5m 余量〕z=0 门架平面——「其间通过」+ 楣下净空 4.0 vs 人 1.68 人机工程读向）──
  await shot('scale-person-through-az90', { assetIds: [EG, PS], count: 2, seedBase: 1, spacing: 5, jitter: false }, { azimuthDeg: 90, elevationDeg: 6, distance: 14 }, 'scale-person-through-az90.png');
  await shot('scale-person-through-az60', { assetIds: [EG, PS], count: 2, seedBase: 1, spacing: 5, jitter: false }, { azimuthDeg: 60, elevationDeg: 8, distance: 14 }, 'scale-person-through-az60.png');

  // ── 尺度横照 ②：与树比例（香樟园区语境——树冠 vs 门架体量）──
  await shot('scale-with-tree', { assetIds: [EG, CAMPHOR], count: 2, seedBase: 1, spacing: 12, jitter: true }, { azimuthDeg: 35, elevationDeg: 10, distance: 22 }, 'scale-with-tree.png');

  results.console = await evalJs(`window.__t02808bConsole2`);
  writeFileSync('docs/acceptance/t028/028.8/tools/batch2-diff-scale.result.json', JSON.stringify(results, null, 2));
  return { shotCount: results.shots.length, shots: results.shots.map((s) => `${s.label}: dc=${s.dc} tri=${s.tri}`), consoleCount: (results.console || []).length };
};
