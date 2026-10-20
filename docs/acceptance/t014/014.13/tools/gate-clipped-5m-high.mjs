// T014.13 仲裁探针收口帧：place clipped @5m（触发 high 档）——验证「稀疏丛生」读向
// 是否源于 mid 档 50% 卡掩码（distribution 已证 12m 观距 → mid 桶 3 实例）。
// 预期：high 档满卡 → 密实修剪球；则 place 链 preset→几何分源 + 视觉双成立，
// 子代理「几何未分源」判读 = VLM 导航误判 + A/B 档位不对等（place mid vs Stage high）。
export default async ({ navigate, setViewport, evalJs, sleep, screenshot }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  for (let i = 0; i < 40 && (await evalJs(`typeof window.__tree3aPerf`)) !== 'object'; i++) {
    await sleep(500);
  }
  await evalJs(
    `window.__tree3aPerf.place({ assetId: 'asset_shrub_euonymus', count: 3, spacing: 4, seedBase: 7, preset: 'clipped' })`,
  );
  await evalJs(`window.__tree3aPerf.view({ distance: 5, azimuthDeg: 35, elevationDeg: 8 })`);
  let stats = null;
  let dist = null;
  for (let i = 0; i < 40; i++) {
    await sleep(1000);
    stats = await evalJs(`window.__tree3aPerf.stats()`);
    dist = await evalJs(`window.__tree3aPerf.distribution()`);
    if ((stats?.triangles ?? 0) > 20000 && (dist?.instances?.high ?? 0) >= 3) break;
  }
  await screenshot('docs/acceptance/t014/014.13/tools/hedge-ab-clipped-5m-high.png');
  await evalJs(`window.__tree3aPerf.clear()`);
  return { stats, dist };
};
