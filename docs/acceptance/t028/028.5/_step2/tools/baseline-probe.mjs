// T028.5 Step 2 环境基线探针——programs 账目闭环（clear 后空场景 stats：
// 基线 dc/tri/programs，连廊场景 8 = 基线 + timber-planed + metal-brush-pole）。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const before = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(800);
  const afterClear = await evalJs(`window.__tree3aPerf.stats()`);
  // 混景对账：廊架 + 连廊同场（timber-planed 跨资产共享 program——混景 programs 应 = 基线 + 2〔timber-planed + metal-brush-pole 廊架金属同键〕）
  await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_pergola', count: 1, seedBase: 1, jitter: false })`);
  await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_pergola_corridor', count: 1, seedBase: 2, jitter: false })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(700);
  const mixed = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  return { before, afterClear, mixed };
};
