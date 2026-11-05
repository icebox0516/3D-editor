// 最小重现：place default → 截 A → place moss → 截 B（不 clear——place 幂等自清）
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5274');
  await setViewport(1920, 1080);
  for (let i = 0; i < 30; i++) {
    const ok = await evalJs('typeof window.__tree3aPerf !== "undefined"');
    if (ok) break;
    await sleep(1000);
  }
  const out = {};
  await evalJs(`window.__tree3aPerf.view({ distance: 5, azimuthDeg: 35, elevationDeg: 12 })`);
  await evalJs('window.__tree3aPerf.freezeTime(25)');
  await sleep(600);
  // A: default
  out.a = await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_garden_rock', count: 1, seedBase: 6, jitter: false })`);
  await sleep(2200);
  await screenshot('../frames/_moss/_diag-A-default.png');
  out.statsA = await evalJs('window.__tree3aPerf.stats()');
  // B: moss（place 幂等先清 A）
  out.b = await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_garden_rock', count: 1, seedBase: 6, preset: 'moss', jitter: false })`);
  await sleep(2200);
  await screenshot('../frames/_moss/_diag-B-moss.png');
  out.statsB = await evalJs('window.__tree3aPerf.stats()');
  // C: 再回 default（复测回落）
  out.c = await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_garden_rock', count: 1, seedBase: 6, jitter: false })`);
  await sleep(2200);
  await screenshot('../frames/_moss/_diag-C-default-again.png');
  out.statsC = await evalJs('window.__tree3aPerf.stats()');
  await evalJs('window.__tree3aPerf.clear()');
  return out;
};
