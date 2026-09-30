// conifer 族级基线帧拍摄探针：每成员 M25 基线帧 + 同机位空场帧（crownband 差分输入对）
// 机位载体 = 各树 Stage 出图面（window.__<species>——012.x baseline.png 同源口径；M25 缺省参数 =
//   view({distance:25, azimuthDeg:35, elevationDeg:8}) · day 预设默认装配 · freezeTime）。
//   注意：__tree3aPerf 是性能驱动面（place 网格）——拍基线帧勿用（机位目标不同，012.x 先例即 Stage）。
// 成员前提：每成员有 Stage DEV 面（tree.md §Step 3c 同构——轻轨成员标配；无 Stage 即抛错记档）。
// 顺序设计：先卸默认装配（__tree3a Stage = 组合根默认园区场景，不卸则叠加）→ 逐成员 mount/view
//   （每成员重设 M25 同参机位）→ 收尾 unmount 后同机位拍 empty（差分对要求同机位，空场无 Stage
//   提供机位，故 empty 放最后借上一成员遗留相机）。
// 输出：<out>/<species>-baseline.png ×成员 + empty.png；screenshotCanvas = 主视口 clip
//   （D45 #4 场景域口径——排除 DOM 覆盖盒文字差污染，含 canvas 占比金丝雀）。
// 用法：node cdp.mjs conifer-baseline-shot.mjs [--extra asset_tree_kaizuka] [--out <dir>]
import { mkdirSync } from 'node:fs';
import { parseMembers, parseOutDir, speciesOf } from './conifer-members.mjs';

export default async ({ navigate, setViewport, evalJs, screenshotCanvas, sleep }) => {
  const argv = process.argv.slice(3);
  const members = parseMembers(argv);
  const outDir = parseOutDir(argv);
  mkdirSync(outDir, { recursive: true });

  await navigate('http://localhost:5193');
  await setViewport(1920, 1080);

  const stageOf = (sp) => `window.__${sp}`;

  // 卸默认装配（组合根 openScene 默认挂 __tree3a Stage 园区场景——012.5 perf 探针同款第一行）
  await evalJs('window.__tree3a && window.__tree3a.unmount()');
  await sleep(400);

  const mount = (sp) => `(async () => {
    const st = ${stageOf(sp)};
    if (!st) return { ok: false, error: 'no Stage handle window.__${sp} (member lacks DEV stage surface — see tree.md Step 3c)' };
    st.unmount && st.unmount();
    st.mount();
    st.freezeTime();
    st.view(); // 缺省即 M25：25m / az35° / el8°
    return { ok: true };
  })()`;

  const shots = [];
  for (const m of members) {
    const sp = speciesOf(m.id);
    const r = await evalJs(mount(sp));
    if (!r.ok) throw new Error(r.error);
    await sleep(700);
    const shot = await screenshotCanvas(`${outDir}/${sp}-baseline.png`);
    await evalJs(`${stageOf(sp)}.unmount()`);
    shots.push(shot);
  }

  // 空场帧：相机保持最后成员的 M25 机位（unmount 不重置相机），同机位差分基准
  await sleep(400);
  const emptyShot = await screenshotCanvas(`${outDir}/empty.png`);

  return { outDir, empty: emptyShot, shots, m25: '25m/az35°/el8° · day · freezeTime（Stage 面）' };
};
