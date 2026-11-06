// T028.2 Step 3b 批 1b：契约对账补测（stats() = 「上一完整帧」语义——place 后须等渲染帧
// 完成再读数；批 1 contract 探针未等待读到旧帧，本批以等待+双读复核重测，不重拍帧）。
import { writeFileSync } from 'node:fs';

const GB = 'asset_guard_booth';
const TRI_DECLARED = 372;

export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  const placeViewFreeze = async (placeOpts, viewOpts) => {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(900); // 等待 ≥1 完整渲染帧后 stats 才反映放置
    return evalJs(`window.__tree3aPerf.stats()`);
  };
  const clearAll = async () => {
    await evalJs(`window.__tree3aPerf.unfreezeTime()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(600);
  };

  const results = {};
  results.empty = await evalJs(`window.__tree3aPerf.stats()`);
  const emptyTri = results.empty.triangles, emptyDc = results.empty.drawCalls;

  results.singleDefault = await placeViewFreeze({ assetId: GB, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 7 });
  results.singleDefault.triDelta = results.singleDefault.triangles - emptyTri;
  await clearAll();

  results.singlePolice = await placeViewFreeze({ assetId: GB, count: 1, seedBase: 1, preset: 'police', jitter: false }, { azimuthDeg: 35, elevationDeg: 12, distance: 7 });
  results.policeTriEqualsDefault = results.singlePolice.triangles === results.singleDefault.triangles;
  await clearAll();

  results.twoCards = await placeViewFreeze({ assetId: GB, count: 2, seedBase: 1, presets: ['default', 'police'], spacing: 7, jitter: false }, { azimuthDeg: 90, elevationDeg: 14, distance: 11 });
  await clearAll();

  results.sixSameSlot = await placeViewFreeze({ assetId: GB, count: 6, seedBase: 1, jitter: false, spacing: 12 }, { azimuthDeg: 35, elevationDeg: 16, distance: 28 });
  await clearAll();

  results.mixedBoothPersonTree = await placeViewFreeze({ assetIds: [GB, 'asset_people_standing', 'asset_tree_camphor'], count: 3, seedBase: 1, spacing: 7, jitter: false }, { azimuthDeg: 35, elevationDeg: 14, distance: 18 });
  await clearAll();

  results.afterClear = await evalJs(`window.__tree3aPerf.stats()`);

  // 精算表（声明 372；主+影双 pass）
  results.expected = {
    singleTri: emptyTri + 2 * TRI_DECLARED,
    singleDc: emptyDc + 5 * 2, // 5 groups × (主+影) 2 pass
    twoCardsTri: emptyTri + 4 * TRI_DECLARED,
    twoCardsDc: emptyDc + 5 * 2 * 2, // 2 桶 × 5 groups × 2 pass
    sixTri: emptyTri + 12 * TRI_DECLARED, // InstancedMesh ×6 实例
    sixDc: emptyDc + 5 * 2, // 同槽合 1 桶 dc 不增
    mixedTri: emptyTri + 2 * (TRI_DECLARED + 976 + 33580), // people_standing 976 / camphor 33580（028.1 对账带）
  };

  writeFileSync('docs/acceptance/t028/028.2/tools/batch1b-contract.result.json', JSON.stringify(results, null, 2));
  return {
    empty: [emptyTri, emptyDc],
    single: [results.singleDefault.triangles, results.singleDefault.drawCalls],
    twoCards: [results.twoCards.triangles, results.twoCards.drawCalls],
    six: [results.sixSameSlot.triangles, results.sixSameSlot.drawCalls],
    mixed: [results.mixedBoothPersonTree.triangles, results.mixedBoothPersonTree.drawCalls],
    afterClear: [results.afterClear.triangles, results.afterClear.drawCalls, results.afterClear.objects],
  };
};
