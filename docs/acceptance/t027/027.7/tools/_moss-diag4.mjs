// 诊断 4：E（重载绕开：每帧独立页面加载，首次 place 即 moss）+ F（长等待看异步滞后）
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  const out = {};
  const boot = async () => {
    await navigate('http://localhost:5274');
    await setViewport(1920, 1080);
    for (let i = 0; i < 30; i++) {
      const ok = await evalJs('typeof window.__tree3aPerf !== "undefined"');
      if (ok) break;
      await sleep(1000);
    }
    await evalJs(`window.__tree3aPerf.view({ distance: 5, azimuthDeg: 35, elevationDeg: 12 })`);
    await evalJs('window.__tree3aPerf.freezeTime(25)');
    await sleep(700);
  };
  // E1: 重载 → default → 截
  await boot();
  out.e1 = await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_garden_rock', count: 1, seedBase: 6, jitter: false })`);
  await sleep(2400);
  await screenshot('../frames/_moss/_diag4-E1-default.png');
  // E2: 重载 → moss → 截
  await boot();
  out.e2 = await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_garden_rock', count: 1, seedBase: 6, preset: 'moss', jitter: false })`);
  await sleep(2400);
  await screenshot('../frames/_moss/_diag4-E2-moss.png');
  out.statsE2 = await evalJs('window.__tree3aPerf.stats()');
  // F: 同页 default → clear → moss 长等待 6s + 二次 clear/place 循环
  await evalJs('window.__tree3aPerf.clear()');
  await sleep(400);
  out.f0 = await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_garden_rock', count: 1, seedBase: 6, jitter: false })`);
  await sleep(2400);
  await evalJs('window.__tree3aPerf.clear()');
  await sleep(400);
  out.f1 = await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_garden_rock', count: 1, seedBase: 6, preset: 'moss', jitter: false })`);
  await sleep(6000);
  await screenshot('../frames/_moss/_diag4-F-moss-6s.png');
  out.statsF = await evalJs('window.__tree3aPerf.stats()');
  await evalJs('window.__tree3aPerf.clear()');
  return out;
};
