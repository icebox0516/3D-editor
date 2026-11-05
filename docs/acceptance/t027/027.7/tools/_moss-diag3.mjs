// 诊断 3：初始页面（不 place）+ 首次 default/moss 单 place 画面 + 页面环境信息
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5274');
  await setViewport(1920, 1080);
  for (let i = 0; i < 30; i++) {
    const ok = await evalJs('typeof window.__tree3aPerf !== "undefined"');
    if (ok) break;
    await sleep(1000);
  }
  const out = {};
  out.env = await evalJs(`(() => ({
    localStorage: Object.fromEntries(Object.keys(localStorage).map((k) => [k, (localStorage.getItem(k) || '').slice(0, 80)])),
    sessionStorage: Object.keys(sessionStorage),
    title: document.title,
  }))()`);
  await evalJs(`window.__tree3aPerf.view({ distance: 5, azimuthDeg: 35, elevationDeg: 12 })`);
  await evalJs('window.__tree3aPerf.freezeTime(25)');
  await sleep(800);
  await screenshot('../frames/_moss/_diag3-0-initial.png');
  out.stats0 = await evalJs('window.__tree3aPerf.stats()');
  out.a = await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_garden_rock', count: 1, seedBase: 6, preset: 'moss', jitter: false })`);
  await sleep(2400);
  await screenshot('../frames/_moss/_diag3-1-moss.png');
  out.stats1 = await evalJs('window.__tree3aPerf.stats()');
  await evalJs('window.__tree3aPerf.clear()');
  return out;
};
