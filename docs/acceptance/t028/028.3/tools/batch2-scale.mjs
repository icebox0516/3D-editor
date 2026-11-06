// T028.3 Step 3b 批 2：尺度横照（人锚——柜顶 vs 人头顶 + 检修操作读向）+ 与树比例
// + 近缘差分（vs 岗亭 028.2——无人值守封闭壳体 vs 有人值守围护建筑）+ 域界对照
// 必答（vs T025 批 C 设备小件 cctv/ev_charger/manhole 同场——大件/小件三线判据可读性）。
// 布局法沿 028.1 批 2：place assetIds 数组 → 沿 X 轴 ±spacing/2（columns=count rows=1）。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.3/frames';
const PC = 'asset_power_cabinet';
const PS = 'asset_people_standing';
const WK = 'asset_people_worker';
const CAMPHOR = 'asset_tree_camphor';
const GB = 'asset_guard_booth';
const CCTV = 'asset_cctv_camera';
const EVC = 'asset_ev_charger';
const MH = 'asset_manhole';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02803bConsole2 = [];
    const push = (level) => (...a) => window.__t02803bConsole2.push(level + ':' + a.map(String).join(' '));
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

  // ── 人锚尺度（柜 1.96 vs 站姿人 1.68：柜顶过头顶 ~0.28m；az35 全景同框）──
  await shot('scale-beside-az35', { assetIds: [PC, PS], count: 2, seedBase: 1, spacing: 0.9, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 5 }, 'scale-beside-az35.png');
  // 检修操作读向（worker 立柜门面前侧方——柜前通道带 0.8–1.5 语义；表位/警示组合高带 vs 站姿眼高）
  await shot('scale-worker-front-az90', { assetIds: [PC, WK], count: 2, seedBase: 1, spacing: 1.0, jitter: false }, { azimuthDeg: 90, elevationDeg: 8, distance: 4.2 }, 'scale-worker-front-az90.png');
  // 双人仲裁帧（站立 + 行走——通行/检修双语义同场）
  await shot('scale-two-people', { assetIds: [PC, PS, WK], count: 3, seedBase: 1, spacing: 1.1, jitter: false }, { azimuthDeg: 55, elevationDeg: 10, distance: 6 }, 'scale-two-people.png');

  // ── 与树比例（园区语境——香樟 2–3× 柜高 + 光影同向）──
  await shot('scale-with-tree', { assetIds: [PC, CAMPHOR], count: 2, seedBase: 1, spacing: 8, jitter: true }, { azimuthDeg: 35, elevationDeg: 12, distance: 16 }, 'scale-with-tree.png');

  // ── 近缘差分 vs 岗亭（域内第二例——无人值守封闭设备壳体 vs 有人值守围护建筑：
  //    无窗带 vs 下实上玻 / 基座出露 vs 底架 / 检修门 vs 可入门）──
  await shot('diff-vs-guard-booth', { assetIds: [PC, GB], count: 2, seedBase: 1, spacing: 4, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 10 }, 'diff-vs-guard-booth.png');
  await shot('diff-vs-guard-booth-front', { assetIds: [PC, GB], count: 2, seedBase: 1, spacing: 4, jitter: false }, { azimuthDeg: 90, elevationDeg: 10, distance: 10 }, 'diff-vs-guard-booth-az90.png');

  // ── 域界对照必答（vs T025 批 C 设备小件同场：体量档 1.96 vs ≤1m + 多构件组合 + 功能枢纽）──
  await shot('domain-vs-smalls', { assetIds: [PC, CCTV, EVC, MH], count: 4, seedBase: 1, spacing: 3, jitter: false }, { azimuthDeg: 35, elevationDeg: 14, distance: 11 }, 'domain-vs-smalls.png');
  await shot('domain-vs-smalls-near', { assetIds: [PC, CCTV, EVC, MH], count: 4, seedBase: 1, spacing: 3, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 7 }, 'domain-vs-smalls-near.png');

  results.console = await evalJs(`window.__t02803bConsole2`);
  writeFileSync('docs/acceptance/t028/028.3/tools/batch2-scale.result.json', JSON.stringify(results, null, 2));
  return { shotCount: results.shots.length, consoleCount: (results.console || []).length };
};
