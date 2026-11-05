// 诊断 5：presets 数组同帧双对象（027.5 已验证手法）+ place 后连续截图时序
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  const out = {};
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
  // X1: presets 双对象同帧（左 default 右 moss——i0 网格左列 i1 右列）
  out.x1 = await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_garden_rock', count: 2, seedBase: 6, presets: ['default', 'moss'], spacing: 3, jitter: false })`);
  await sleep(2400);
  await screenshot('../frames/_moss/_diag5-X1-presets-pair.png');
  out.statsX1 = await evalJs('window.__tree3aPerf.stats()');
  // X2: 单 moss place 后连续三截图（时序观察）
  out.x2 = await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_garden_rock', count: 1, seedBase: 6, preset: 'moss', jitter: false })`);
  await sleep(600);
  await screenshot('../frames/_moss/_diag5-X2a-600ms.png');
  await sleep(1800);
  await screenshot('../frames/_moss/_diag5-X2b-2400ms.png');
  await sleep(3600);
  await screenshot('../frames/_moss/_diag5-X2c-6000ms.png');
  out.statsX2 = await evalJs('window.__tree3aPerf.stats()');
  await evalJs('window.__tree3aPerf.clear()');
  return out;
};
