// T014.13 绿篱取证·机制疑点仲裁帧（place 路径 preset 生效性 A/B——hedge-clipped-row
// 视觉判读「自然丛生枝条」vs stage clipped 球形卡冲突时拉起的决策性取证，非七件套件）：
// euonymus place({preset:'clipped'}) 与 place()（default）各拍一帧同机位（az 80 / el 6 /
// d 12 与主取证同参）+ 一帧近距（d 7——球径读向放大），供像素差分与视觉复核。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  for (let i = 0; i < 40 && (await evalJs('typeof window.__tree3aPerf')) !== 'object'; i++) await sleep(500);

  // default 侧
  await evalJs(`window.__tree3aPerf.place({ count: 5, assetId: 'asset_shrub_euonymus', spacing: 2.4 })`);
  await evalJs('window.__tree3aPerf.freezeTime(3.5)');
  await evalJs('window.__tree3aPerf.view({ distance: 12, azimuthDeg: 80, elevationDeg: 6 })');
  await sleep(900);
  await screenshot('docs/acceptance/t014/014.13/tools/hedge-ab-default-12m.png');

  // clipped 侧
  await evalJs(`window.__tree3aPerf.place({ count: 5, assetId: 'asset_shrub_euonymus', preset: 'clipped', spacing: 2.4 })`);
  await evalJs('window.__tree3aPerf.freezeTime(3.5)');
  await evalJs('window.__tree3aPerf.view({ distance: 12, azimuthDeg: 80, elevationDeg: 6 })');
  await sleep(900);
  await screenshot('docs/acceptance/t014/014.13/tools/hedge-ab-clipped-12m.png');
  await evalJs('window.__tree3aPerf.view({ distance: 7, azimuthDeg: 80, elevationDeg: 6 })');
  await sleep(900);
  await screenshot('docs/acceptance/t014/014.13/tools/hedge-ab-clipped-7m.png');

  await evalJs('window.__tree3aPerf.clear()');
  return 'ab frames shot ok';
};
