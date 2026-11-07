// T028.6 Step 3b 批 2：近缘差分（Spec §13 三向：vs 汀步石〔域界——抬升跨空 vs
// 贴水步石〕/ vs 廊架/连廊〔其上通过 vs 其下通过 + 跨空悬空 vs 全底贴地〕/
// vs 亭〔**拱承重结构曲线 vs 攒尖覆盖轮廓曲线分立判据**——拱洞通透 vs 屋面
// 实体〕）+ 域内六件同场 + 尺度横照（**桥面通行语义——人上桥起步可读 + 人立
// 拱下净空 + 栏杆安全高度锚读向**，026.2 行人同场）+ 疑点仲裁帧（近景帧
// 柱头帽/寻杖不可见 vs az90/az0 可见——栏杆低平视特写 + 拱顶 clip 放大）。
// 布局法沿 028.1–028.5 批 2：place assetIds → 沿 X ±spacing/2；人 spacing 0.03
// = 立资产中心（桥中心 = 拱洞跨中——拱腹净空 2.2 vs 人 1.68 读向）。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.6/frames';
const GB = 'asset_garden_bridge';
const SS = 'asset_stepping_stone';
const PG = 'asset_pergola';
const PC = 'asset_pergola_corridor';
const PV = 'asset_garden_pavilion';
const GBH = 'asset_guard_booth';
const PS = 'asset_people_standing';
const CAMPHOR = 'asset_tree_camphor';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02806bConsole2 = [];
    const push = (level) => (...a) => window.__t02806bConsole2.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-b2-on';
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
  const shot = async (label, placeOpts, viewOpts, file, postHome = null, clip = null) => {
    const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await pressHome();
    await sleep(1400);
    if (postHome) { await postHome(); await sleep(600); }
    await screenshot(`${FRAMES}/${file}`, clip ? { clip } : undefined);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.unfreezeTime()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(300);
    results.shots.push({ label, placed: placed?.placed ?? placed, dc: st.drawCalls, tri: st.triangles, obj: st.objects, file });
  };

  // ── 疑点仲裁帧 ⓪：栏杆低平视特写（望柱柱头帽/栏板/寻杖/地袱全高侧读——
  //    近景 el30 帧不可见 vs az90/az0 可见的三帧仲裁补帧）+ 拱顶 clip 放大 ──
  await shot('rail-closeup-az100', { assetId: GB, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 100, elevationDeg: 6, distance: 6.5 }, 'identity-rail-closeup-az100.png', () => wheel(-1));
  await shot('crown-closeup', { assetId: GB, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 100, elevationDeg: 10, distance: 8 }, 'identity-crown-closeup.png', null,
    { x: 760, y: 260, width: 520, height: 420, scale: 2 });

  // ── 差分 ① vs 汀步石（域界注记：抬升跨空结构 vs 贴水步石——Spec §13①）──
  await shot('diff-vs-stepping-stone', { assetIds: [GB, SS], count: 2, seedBase: 1, spacing: 8, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 20 }, 'diff-vs-stepping-stone.png');

  // ── 差分 ② vs 廊架（其上通过 vs 其下通过——通行位位移 + 实体石砌 vs 透空格栅）──
  await shot('diff-vs-pergola', { assetIds: [GB, PG], count: 2, seedBase: 1, spacing: 11, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 22 }, 'diff-vs-pergola.png');

  // ── 差分 ③ vs 连廊（跨空悬空就位 vs 全底贴地长向 + 跨空通行 vs 长向通行）──
  await shot('diff-vs-corridor', { assetIds: [GB, PC], count: 2, seedBase: 1, spacing: 13, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 25 }, 'diff-vs-corridor.png');

  // ── 差分 ④ vs 亭（拱承重结构曲线 vs 攒尖覆盖轮廓曲线——任务书分立判据：拱洞通透 vs 屋面实体）──
  await shot('diff-vs-pavilion', { assetIds: [GB, PV], count: 2, seedBase: 1, spacing: 10, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 21 }, 'diff-vs-pavilion.png');

  // ── 域内六件同场（桥+汀步+廊架+连廊+亭+岗亭——域界 + 域内谱位横照）──
  await shot('diff-six-kinds', { assetIds: [GB, SS, PG, PC, PV, GBH], count: 6, seedBase: 1, spacing: 11, jitter: false }, { azimuthDeg: 35, elevationDeg: 16, distance: 44 }, 'diff-six-kinds.png');

  // ── 尺度横照 ①：人立拱洞跨中（拱腹净空 2.2 vs 人 1.68——头顶距拱腹 ~0.5m 可读
  //    + 桥下通行读向；行人 spacing 0.03 = 立桥中心）──
  await shot('scale-under-arch-az90', { assetIds: [GB, PS], count: 2, seedBase: 1, spacing: 0.03, jitter: false }, { azimuthDeg: 90, elevationDeg: 4, distance: 9 }, 'scale-under-arch-az90.png');
  await shot('scale-under-arch-az35', { assetIds: [GB, PS], count: 2, seedBase: 1, spacing: 0.03, jitter: false }, { azimuthDeg: 35, elevationDeg: 6, distance: 10 }, 'scale-under-arch-az35.png');

  // ── 尺度横照 ②：人上桥起步（行人立桥端起步位侧邻——台阶第一步人机工程 +
  //    栏高锚读向：寻杖/栏板带相对人体位置；spacing 5.6 = 人落桥端侧旁）──
  await shot('scale-at-steps-az35', { assetIds: [GB, PS], count: 2, seedBase: 1, spacing: 5.6, jitter: false }, { azimuthDeg: 35, elevationDeg: 8, distance: 9 }, 'scale-at-steps-az35.png');
  await shot('scale-at-steps-az90', { assetIds: [GB, PS], count: 2, seedBase: 1, spacing: 5.6, jitter: false }, { azimuthDeg: 90, elevationDeg: 6, distance: 8 }, 'scale-at-steps-az90.png');

  // ── 尺度横照 ③：与树比例（园区语境——香樟同场）──
  await shot('with-tree', { assetIds: [GB, CAMPHOR], count: 2, seedBase: 1, spacing: 11, jitter: true }, { azimuthDeg: 35, elevationDeg: 12, distance: 22 }, 'scale-with-tree.png');

  results.console = await evalJs(`window.__t02806bConsole2`);
  writeFileSync('docs/acceptance/t028/028.6/tools/batch2-diff-scale.result.json', JSON.stringify(results, null, 2));
  return { shotCount: results.shots.length, consoleCount: (results.console || []).length };
};
