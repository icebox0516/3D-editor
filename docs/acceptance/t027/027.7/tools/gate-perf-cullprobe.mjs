// T027.7 件⑤ 附针 2：FR slot0 单实例距离剔除边界实测（place seedBase=6 → slot0）——
// 澄清同槽桶证 S1/S2 中 FR 组被剔的距离语义（m=60 口径对账）。
import { writeFileSync } from 'node:fs';
const ROOT = process.cwd().replace(/\\/g, '/');

export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5275');
  await setViewport(1920, 1080);
  await sleep(3500);
  for (let i = 0; i < 40 && (await evalJs(`typeof window.__tree3aPerf`)) !== 'object'; i++) await sleep(500);

  const sweep = {};
  for (const asset of ['asset_field_rock', 'asset_stepping_stone', 'asset_rockery']) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: asset, count: 1, seedBase: 6, spacing: 1, jitter: true })})`);
    const row = {};
    for (const d of [5, 10, 15, 20, 25, 30, 36, 42, 50]) {
      await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: d, azimuthDeg: 35, elevationDeg: 16 })})`);
      await sleep(700);
      const dist = await evalJs(`window.__tree3aPerf.distribution()`);
      row[d] = dist.instances.culled ? 'culled' : (dist.instances.high ? 'high' : JSON.stringify(dist.instances));
    }
    sweep[asset] = row;
  }
  await evalJs(`window.__tree3aPerf.clear()`);
  writeFileSync(ROOT + '/docs/acceptance/t027/027.7/gate-perf-cullprobe.result.json', JSON.stringify(sweep, null, 2));
  return sweep;
};
