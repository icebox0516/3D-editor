// 临时：D2 园区分层场景构图探针（两 pose 候选——判读择优后终版脚本复刻）
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  for (let i = 0; i < 40 && (await evalJs('typeof window.__tree3aPerf')) !== 'object'; i++) await sleep(500);
  for (const h of ['__nandina', '__euonymus', '__camphor', '__cedrus']) {
    for (let i = 0; i < 40 && (await evalJs(`typeof window.${h}`)) !== 'object'; i++) await sleep(500);
  }
  await evalJs('window.__tree3aPerf.setSunShadow(true)');
  // 前景 herb 毯：产品放置路径 4 成员 4×3 网格 @origin（iris/hem/hosta/zeph——族谱序前四员，
  // 含剑叶/带叶/阔叶/细叶四型叶相 + 三花色点）
  await evalJs(`window.__tree3aPerf.place({ count: 12, assetIds: [
    'asset_herb_iris', 'asset_herb_hemerocallis', 'asset_herb_hosta', 'asset_herb_zephyranthes'
  ], spacing: 1.6 })`);
  // 中层灌木 / 背景乔木：物种 Stage mount（place 单批幂等不叠层——分层构图异种异位多挂）
  await evalJs('window.__euonymus.mount({ x: -2.5, z: -7 })');
  await evalJs('window.__nandina.mount({ x: 2.5, z: -7 })');
  await evalJs('window.__camphor.mount({ x: -4.5, z: -15 })');
  await evalJs('window.__cedrus.mount({ x: 4.5, z: -15 })');
  await sleep(1200);
  await evalJs('window.__tree3aPerf.freezeTime(3.5)');
  // 候选 A：nandina 视心高 0.85（草本/灌木层显著，林冠线上缘）
  await evalJs('window.__nandina.view({ distance: 20, azimuthDeg: 35, elevationDeg: 6 })');
  await sleep(900);
  await screenshot('docs/acceptance/t015/015.10/_tmp-d2-poseA.png');
  // 候选 B：tree3aPerf 视心高 3.6（林冠线全高读向）
  await evalJs('window.__tree3aPerf.view({ distance: 20, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(900);
  await screenshot('docs/acceptance/t015/015.10/_tmp-d2-poseB.png');
  return 'probes ok';
};
