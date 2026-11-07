// T028.4 Step 2 檐下仰视补帧：el -25 低机位仰拍（望板底面 DoubleSide 渲染验证——
// 椽头带 + 底面无露空/无背面剔除缺失）。
const FRAMES = 'docs/acceptance/t028/028.4/_step2/frames';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_garden_pavilion', count: 1, seedBase: 1, jitter: false })`);
  await evalJs(`window.__tree3aPerf.view({ azimuthDeg: 35, elevationDeg: -25, distance: 3.5 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(700);
  await pressHome();
  await sleep(1200);
  await screenshot(`${FRAMES}/pavilion-underside2.png`);
  const st = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  return { stats: { dc: st.drawCalls, tri: st.triangles, prog: st.programs } };
};
