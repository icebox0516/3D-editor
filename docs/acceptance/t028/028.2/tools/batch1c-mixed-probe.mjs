// T028.2 Step 3b 批 1c：混景精算探针——camphor 槽 tri 随 seed 路由（028.1 对账带 33580 为
// 其当时 seed 布局；本批以与混景完全相同的 seed（seedBase 1、i=2 → seed 3）单独测 camphor，
// person 同理（i=1 → seed 2），使混景 tri 可逐位精算分解）。
import { writeFileSync } from 'node:fs';

export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  const probe = async (opts) => {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify(opts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 14, distance: 18 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(900);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.unfreezeTime()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(500);
    return st;
  };

  const out = {};
  out.empty = await evalJs(`window.__tree3aPerf.stats()`);
  // 与混景同 seed：camphor 为 assetIds 第 3 位 → i=2 → seed = 1+2 = 3
  out.camphorSeed3 = await probe({ assetId: 'asset_tree_camphor', count: 1, seedBase: 3, jitter: false });
  // person 为第 2 位 → i=1 → seed = 2
  out.personSeed2 = await probe({ assetId: 'asset_people_standing', count: 1, seedBase: 2, jitter: false });
  // 复测混景（同参）
  out.mixed = await probe({ assetIds: ['asset_guard_booth', 'asset_people_standing', 'asset_tree_camphor'], count: 3, seedBase: 1, spacing: 7, jitter: false });

  const cTri = out.camphorSeed3.triangles - out.empty.triangles;
  const pTri = out.personSeed2.triangles - out.empty.triangles;
  out.decomposition = {
    camphorSlotTri: cTri / 2,
    personTri: pTri / 2,
    expectedMixed: out.empty.triangles + 2 * (372 + pTri / 2 + cTri / 2),
    mixedMatches: out.mixed.triangles === out.empty.triangles + 2 * (372 + pTri / 2 + cTri / 2),
  };
  writeFileSync('docs/acceptance/t028/028.2/tools/batch1c-mixed-probe.result.json', JSON.stringify(out, null, 2));
  return { camphor: cTri, person: pTri, mixedTri: out.mixed.triangles, matches: out.decomposition.mixedMatches };
};
