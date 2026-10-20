// T014.13 仲裁探针辅助 2：place 后读表示分布（池桶实例/换档状态）——定位源未到 vs 渲染侧
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  for (let i = 0; i < 40 && (await evalJs(`typeof window.__tree3aPerf`)) !== 'object'; i++) {
    await sleep(500);
  }
  const placed = await evalJs(
    `window.__tree3aPerf.place({ assetId: 'asset_shrub_euonymus', count: 3, spacing: 4, seedBase: 7, preset: 'default' })`,
  );
  await sleep(6000);
  const dist = await evalJs(`window.__tree3aPerf.distribution()`);
  const stats = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  return { placed, dist, stats };
};
