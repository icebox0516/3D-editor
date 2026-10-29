// 临时机位探针 2：草本视心高（misc view targetY 0.8）双距试拍
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  for (let i = 0; i < 40 && (await evalJs('typeof window.__tree3aPerf')) !== 'object'; i++) await sleep(500);
  await evalJs(`window.__tree3aPerf.place({ count: 26, assetIds: [
    'asset_herb_iris','asset_herb_hemerocallis','asset_herb_ophiopogon','asset_herb_hosta',
    'asset_herb_zephyranthes','asset_herb_hylotelephium','asset_herb_miscanthus',
    'asset_herb_coreopsis','asset_herb_cosmos',
    'asset_tree_camphor','asset_tree_celtis','asset_tree_cedrus','asset_tree_metasequoia'], spacing: 2 })`);
  await sleep(900);
  await evalJs('window.__tree3aPerf.freezeTime(3.5)');
  const poses = [
    ['h12-el8', 12, 8], ['h24-el8', 24, 8],
  ];
  for (const [tag, d, el] of poses) {
    await evalJs(`window.__miscanthus.view({ distance: ${d}, azimuthDeg: 35, elevationDeg: ${el} })`);
    await sleep(800);
    await screenshot(`docs/acceptance/t015/015.10/_tmp-pose-${tag}.png`);
  }
  await evalJs('window.__tree3aPerf.clear()');
  return poses.map((p) => p[0]);
};
