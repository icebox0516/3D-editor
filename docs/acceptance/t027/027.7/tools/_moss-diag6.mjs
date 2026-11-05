// 诊断 6：027.1 shot 链复刻（place → view → freeze → sleep → pressHome → sleep → 截）
// vs 我的链（view → freeze → place → sleep → 截）——Home 键是否修复 moss 渲染
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  const out = {};
  await navigate('http://localhost:5274');
  await setViewport(1920, 1080);
  for (let i = 0; i < 30; i++) {
    const ok = await evalJs('typeof window.__tree3aPerf !== "undefined"');
    if (ok) break;
    await sleep(1000);
  }
  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  // Y1: 我的链 + Home（place 后补 Home）
  await evalJs(`window.__tree3aPerf.view({ distance: 5, azimuthDeg: 35, elevationDeg: 12 })`);
  await evalJs('window.__tree3aPerf.freezeTime(25)');
  await sleep(600);
  out.y1 = await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_garden_rock', count: 1, seedBase: 6, preset: 'moss', jitter: false })`);
  await sleep(2200);
  await pressHome();
  await sleep(1200);
  await screenshot('../frames/_moss/_diag6-Y1-mychain-home.png');
  // Y2: 027.1 完整链（place → view → freeze → sleep → Home → sleep → 截）
  await evalJs('window.__tree3aPerf.clear()');
  await sleep(400);
  out.y2 = await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_garden_rock', count: 1, seedBase: 6, preset: 'moss', jitter: false })`);
  await evalJs(`window.__tree3aPerf.view({ distance: 5, azimuthDeg: 35, elevationDeg: 12 })`);
  await evalJs('window.__tree3aPerf.freezeTime(25)');
  await sleep(800);
  await pressHome();
  await sleep(1000);
  await screenshot('../frames/_moss/_diag6-Y2-0271chain.png');
  out.stats = await evalJs('window.__tree3aPerf.stats()');
  await evalJs('window.__tree3aPerf.clear()');
  return out;
};
