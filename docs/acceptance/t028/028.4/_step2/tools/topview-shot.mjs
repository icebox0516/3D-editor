// T028.4 Step 2 屋面俯视取证帧：el 80 az 0 正俯视（az 0 下 +X 面居屏幕右象限、
// 垂脊线沿两对角——瓦垄条纹列向周期 / 搭接缝行向周期的确定性探针取帧）。
const FRAMES = 'docs/acceptance/t028/028.4/_step2/frames';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_garden_pavilion', count: 1, seedBase: 1, jitter: false })`);
  await evalJs(`window.__tree3aPerf.view({ azimuthDeg: 0, elevationDeg: 80, distance: 7 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(700);
  await pressHome();
  await sleep(1200);
  await screenshot(`${FRAMES}/pavilion-topview.png`);
  const st = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  return { stats: { dc: st.drawCalls, tri: st.triangles, prog: st.programs } };
};
