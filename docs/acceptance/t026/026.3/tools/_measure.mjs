// T026.3 测量帧对采集（取证辅助——非交付帧）：与 visual-batch 同参 place/view/freezeTime，
// 但不按 Home（空场景无内容可聚焦，成对帧相机必须逐位一致才能像素差分）。
// 产出 _measure/m-empty-<key>.png 与 _measure/m-placed-<key>.png 供 _probe.mjs --diff。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5261');
  await setViewport(1920, 1080);
  await sleep(3500);

  const pair = async (key, placeExpr, view) => {
    // 空场基线
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(view)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await screenshot(`docs/acceptance/t026/026.3/frames/_measure/m-empty-${key}.png`);
    // 同参放置
    const placed = await evalJs(placeExpr);
    await sleep(2500); // 程序化几何异步编译——700ms 实测不足（空帧判据：diff 无前景）
    await screenshot(`docs/acceptance/t026/026.3/frames/_measure/m-placed-${key}.png`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(300);
    return placed;
  };

  const out = {};
  out.suv = await pair('suv', `window.__tree3aPerf.place({ assetId: 'asset_suv', count: 1, seedBase: 1, spacing: 4, jitter: false })`, { distance: 16, azimuthDeg: 35, elevationDeg: 12 });
  out.suvRear = await pair('suv-rear', `window.__tree3aPerf.place({ assetId: 'asset_suv', count: 1, seedBase: 1, spacing: 4, jitter: false })`, { distance: 16, azimuthDeg: 215, elevationDeg: 12 });
  out.shuttle = await pair('shuttle', `window.__tree3aPerf.place({ assetId: 'asset_shuttle', count: 1, seedBase: 1, spacing: 4, jitter: false })`, { distance: 16, azimuthDeg: 35, elevationDeg: 12 });
  out.shuttleRear = await pair('shuttle-rear', `window.__tree3aPerf.place({ assetId: 'asset_shuttle', count: 1, seedBase: 1, spacing: 4, jitter: false })`, { distance: 16, azimuthDeg: 215, elevationDeg: 12 });
  out.truck = await pair('truck', `window.__tree3aPerf.place({ assetId: 'asset_truck', count: 1, seedBase: 1, spacing: 4, jitter: false })`, { distance: 16, azimuthDeg: 35, elevationDeg: 12 });
  out.truckRear = await pair('truck-rear', `window.__tree3aPerf.place({ assetId: 'asset_truck', count: 1, seedBase: 1, spacing: 4, jitter: false })`, { distance: 16, azimuthDeg: 215, elevationDeg: 12 });
  out.sheet = await pair('sheet', `window.__tree3aPerf.place({ assetIds: ['asset_suv', 'asset_shuttle', 'asset_truck'], count: 3, spacing: 4, jitter: false, seedBase: 2 })`, { distance: 18, azimuthDeg: 35, elevationDeg: 12 });
  out.scale = await pair('scale', `window.__tree3aPerf.place({ assetIds: ['asset_sedan', 'asset_suv', 'asset_shuttle', 'asset_truck', 'asset_tree_camphor', 'asset_streetlamp', 'asset_people_standing'], count: 7, spacing: 8, jitter: false, seedBase: 5 })`, { distance: 26, azimuthDeg: 35, elevationDeg: 12 });
  out.suvEl45 = await pair('suv-el45', `window.__tree3aPerf.place({ assetId: 'asset_suv', count: 1, seedBase: 1, spacing: 4, jitter: false })`, { distance: 16, azimuthDeg: 35, elevationDeg: 45 });
  out.shuttleWin = await pair('shuttle-win', `window.__tree3aPerf.place({ assetId: 'asset_shuttle', count: 1, seedBase: 1, spacing: 4, jitter: false })`, { distance: 7, azimuthDeg: 90, elevationDeg: 6 });
  out.suvCards = await pair('suv-6cards', `window.__tree3aPerf.place({ assetId: 'asset_suv', count: 6, presets: ['default', 'black', 'gray', 'silver', 'red', 'blue'], spacing: 4, jitter: false, seedBase: 3 })`, { distance: 16, azimuthDeg: 35, elevationDeg: 12 });
  out.shuttleCards = await pair('shuttle-3cards', `window.__tree3aPerf.place({ assetId: 'asset_shuttle', count: 3, presets: ['default', 'green', 'yellow'], spacing: 4, jitter: false, seedBase: 3 })`, { distance: 16, azimuthDeg: 35, elevationDeg: 12 });
  out.truckCards = await pair('truck-3cards', `window.__tree3aPerf.place({ assetId: 'asset_truck', count: 3, presets: ['default', 'blue', 'green'], spacing: 4, jitter: false, seedBase: 3 })`, { distance: 16, azimuthDeg: 35, elevationDeg: 12 });
  return out;
};
