// T028.3 Step 3b 批 4：契约对账（tri/dc 精算——帧等待版，沿 028.2 batch1b 教训：
// stats() = 「上一完整帧」语义，place 后须等帧再读，否则读到旧帧 triDelta 0 假象）。
// 账目预期（meta.triangleCount 216 / 6 groups 合批档）：
//   单柜 = 基线 + 2×216（主+影双 pass）/ dc = 基线 + 6×2
//   两卡两柜 = 基线 + 4×216 / dc = 基线 + 6×2桶×2
//   六柜同槽 = dc 与单柜逐位相同（同槽合 1 桶 dc 不增）
import { writeFileSync } from 'node:fs';

const PC = 'asset_power_cabinet';
const PS = 'asset_people_standing';
const CAMPHOR = 'asset_tree_camphor';

export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  const frameStats = async () => {
    // 双读帧等待：睡两帧后读两次，取第二次（确保读到含放置的完整帧）
    await sleep(500);
    const a = await evalJs(`window.__tree3aPerf.stats()`);
    await sleep(300);
    const b = await evalJs(`window.__tree3aPerf.stats()`);
    return b ?? a;
  };

  const results = {};

  // 空场景基线
  results.emptyBaseline = await frameStats();

  const measure = async (label, placeOpts) => {
    const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    const st = await frameStats();
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(400);
    const after = await frameStats();
    return { label, placed: placed?.placed ?? placed, dc: st.drawCalls, tri: st.triangles, obj: st.objects, prog: st.programs, afterClear: { dc: after.drawCalls, tri: after.triangles, obj: after.objects } };
  };

  results.singleDefault = await measure('single-default', { assetId: PC, count: 1, seedBase: 1, jitter: false });
  results.singleGreen = await measure('single-teal-green', { assetId: PC, count: 1, seedBase: 1, preset: 'teal-green', jitter: false });
  results.twoCards = await measure('two-cards', { assetId: PC, count: 2, seedBase: 1, presets: ['default', 'teal-green'], spacing: 2.5, jitter: false });
  results.sixSameSlot = await measure('six-same-slot', { assetId: PC, count: 6, seedBase: 1, jitter: false, spacing: 1.2 });

  // 混景分解（柜 + 站姿人 + 香樟——分资产单测再合成对账）
  results.singlePerson = await measure('single-people-standing', { assetId: PS, count: 1, seedBase: 1, jitter: false });
  results.singleCamphor = await measure('single-camphor-s1', { assetId: CAMPHOR, count: 1, seedBase: 1, jitter: true });
  results.mixedScene = await measure('mixed-pc-ps-camphor', { assetIds: [PC, PS, CAMPHOR], count: 3, seedBase: 1, spacing: 3, jitter: true });

  writeFileSync('docs/acceptance/t028/028.3/tools/batch4-contract.result.json', JSON.stringify(results, null, 2));
  return {
    empty: `${results.emptyBaseline.drawCalls}dc/${results.emptyBaseline.triangles}tri`,
    single: `${results.singleDefault.dc}dc/${results.singleDefault.triangles}tri`,
    green: `${results.singleGreen.dc}dc/${results.singleGreen.triangles}tri`,
    twoCards: `${results.twoCards.dc}dc/${results.twoCards.triangles}tri`,
    six: `${results.sixSameSlot.dc}dc/${results.sixSameSlot.triangles}tri`,
    mixed: `${results.mixedScene.dc}dc/${results.mixedScene.triangles}tri`,
    person: results.singlePerson.triangles,
    camphor: results.singleCamphor.triangles,
  };
};
