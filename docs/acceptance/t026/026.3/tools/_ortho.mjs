// T026.3 近正交测量对采集（取证辅助——frames/_measure/ o-* 系列的生成器）：
// 40m/el3 近正交机位（透视压缩最小）下四车各一成对帧（空场/放置），
// 供 _heights.mjs / _probe.mjs --diff 做高度谱比值实测（四车类谱位差分承证）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5261');
  await setViewport(1920, 1080);
  await sleep(3500);
  const shots = [
    ['sedan', 'asset_sedan'], ['suv', 'asset_suv'], ['shuttle', 'asset_shuttle'], ['truck', 'asset_truck'],
  ];
  const out = {};
  for (const [key, id] of shots) {
    await evalJs(`window.__tree3aPerf.view({ distance: 40, azimuthDeg: 35, elevationDeg: 3 })`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(500);
    await screenshot(`docs/acceptance/t026/026.3/frames/_measure/o-empty-${key}.png`);
    out[key] = await evalJs(`window.__tree3aPerf.place({ assetId: '${id}', count: 1, seedBase: 1, spacing: 4, jitter: false })`);
    await sleep(2200);
    await screenshot(`docs/acceptance/t026/026.3/frames/_measure/o-placed-${key}.png`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(250);
  }
  return out;
};
