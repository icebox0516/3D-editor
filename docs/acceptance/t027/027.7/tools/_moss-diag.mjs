// 诊断：place preset 是否落到场景对象/渲染（moss 卡 diff=0 根因）
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5274');
  await setViewport(1920, 1080);
  for (let i = 0; i < 30; i++) {
    const ok = await evalJs('typeof window.__tree3aPerf !== "undefined"');
    if (ok) break;
    await sleep(1000);
  }
  // 页面加载后（未 place）场景对象盘点
  const initial = await evalJs(`(() => {
    const s = window.__tree3aPerf;
    return { stats0: s.stats(), sceneDump: (s.dumpScene ? s.dumpScene() : 'no-dumpScene') };
  })()`);
  const afterDefault = await evalJs(`(async () => {
    const s = window.__tree3aPerf;
    s.view({ distance: 5, azimuthDeg: 35, elevationDeg: 12 });
    s.freezeTime(25);
    const placed = s.place({ assetId: 'asset_garden_rock', count: 1, seedBase: 6, jitter: false });
    await new Promise((r) => setTimeout(r, 2200));
    return { placed, stats: s.stats() };
  })()`);
  const afterMoss = await evalJs(`(async () => {
    const s = window.__tree3aPerf;
    const placed = s.place({ assetId: 'asset_garden_rock', count: 1, seedBase: 6, preset: 'moss', jitter: false });
    await new Promise((r) => setTimeout(r, 2200));
    return { placed, stats: s.stats() };
  })()`);
  // 读场景对象 preset 落盘值（tree3aPerf 有无对象列表 API——探测全部自有键）
  const apiKeys = await evalJs('Object.keys(window.__tree3aPerf)');
  const sampleRaw = await evalJs(`(async () => {
    // 从渲染侧读：three 场景遍历（若暴露）或对象系统
    const s = window.__tree3aPerf;
    const out = { hasSample: typeof s.sample, hasDumpScene: typeof s.dumpScene };
    if (s.dumpScene) out.dump = s.dumpScene();
    return out;
  })()`);
  return { initial, afterDefault, afterMoss, apiKeys, sampleRaw };
};
