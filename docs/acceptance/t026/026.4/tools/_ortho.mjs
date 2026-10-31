// T026.4 近正交测量对采集（az90/el0 纯侧视——任务书 §二指定口径）：
// el0 水平机位下地面/影子均塌缩到地平线行带（<3 行），_probe --diff 的 stable rows/cols
//（占用 ≥3px 过滤）天然剔除影子——bbox 即车体本体。25m 距离下 1.785m → ~100px 级
//（±1px ≈ 1%），透视端差 sqrt(25²+0.9²)/25 − 1 ≈ 0.06% 可忽略。
// 成对帧：o-empty（空场）/ o-placed（bicycle 单放）/ o-pair（bicycle + person 并排
// spacing 2.5——0.95/1.678 ≈ 0.57 高度比同帧互证）。相机逐位一致（不按 Home）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5264');
  await setViewport(1920, 1080);
  await sleep(3500);
  const out = {};

  await evalJs(`window.__tree3aPerf.view({ distance: 25, azimuthDeg: 90, elevationDeg: 0 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(600);
  await screenshot('docs/acceptance/t026/026.4/frames/_measure/o-empty.png');

  out.bicycle = await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_bicycle', count: 1, seedBase: 1, spacing: 4, jitter: false })`);
  await sleep(2500); // 程序化几何异步编译
  await screenshot('docs/acceptance/t026/026.4/frames/_measure/o-placed.png');
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(300);

  out.pair = await evalJs(`window.__tree3aPerf.place({ assetIds: ['asset_bicycle', 'asset_people_standing'], count: 2, spacing: 2.5, jitter: false, seedBase: 7 })`);
  await sleep(2500);
  await screenshot('docs/acceptance/t026/026.4/frames/_measure/o-pair.png');
  await evalJs(`window.__tree3aPerf.clear()`);
  return out;
};
