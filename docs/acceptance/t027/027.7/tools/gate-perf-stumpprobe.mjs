// T027.7 件⑤ 附针：perf-loop 矩阵 tree_stump×1 格 0/1 可见异常澄清——单实例单档资产
// 在自适应机位（extent 9m）下的表示提交时序/距离剔除定位（garden_rock×1 同槽路径对照）。
import { writeFileSync } from 'node:fs';
const ROOT = process.cwd().replace(/\\/g, '/');
const OUT = ROOT + '/docs/acceptance/t027/027.7';

export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5275');
  await setViewport(1920, 1080);
  await sleep(3500);
  for (let i = 0; i < 40 && (await evalJs(`typeof window.__tree3aPerf`)) !== 'object'; i++) await sleep(500);

  const probe = async (assetId, distance) => {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId, count: 1, seedBase: 1, spacing: 2.0, jitter: true })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance, azimuthDeg: 35, elevationDeg: 16 })})`);
    const reads = [];
    for (const settle of [300, 700, 1500, 3000]) {
      await sleep(settle);
      const st = await evalJs(`window.__tree3aPerf.stats()`);
      const d = await evalJs(`window.__tree3aPerf.distribution()`);
      reads.push({ afterMs: settle, dc: st.drawCalls, tri: st.triangles, instances: d.instances });
    }
    return reads;
  };

  const out = {
    tree_stump_d9: await probe('asset_tree_stump', 9),
    tree_stump_d5: await probe('asset_tree_stump', 5),
    tree_stump_d9_again: await probe('asset_tree_stump', 9),   // 复测：缓存源二次进入（排除首次建源排队）
    garden_rock_d9: await probe('asset_garden_rock', 9),
  };
  await evalJs(`window.__tree3aPerf.clear()`);
  writeFileSync(OUT + '/gate-perf-stumpprobe.result.json', JSON.stringify(out, null, 2));
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.map((r) => `${r.afterMs}ms:dc${r.dc}/tri${r.triangles}/vis${JSON.stringify(r.instances)}`)]));
};
