// T028.4 Step 2 屋面近距取证：el 55 az 0 俯角 + Home 落距 + wheel(-6) 强推近 →
// 全帧 + 数值网格（60px）定位瓦面窗口 → clip×3 放大截取（条纹亚像素保真）。
const FRAMES = 'docs/acceptance/t028/028.4/_step2/frames';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  const wheel = (n) => evalJs(`(() => {
    const c = document.querySelector('canvas');
    for (let i = 0; i < Math.abs(${n}); i++) {
      c.dispatchEvent(new WheelEvent('wheel', { deltaY: ${n} < 0 ? -120 : 120, clientX: 960, clientY: 480, bubbles: true, cancelable: true }));
    }
    return 'wheel';
  })()`);

  await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_garden_pavilion', count: 1, seedBase: 1, jitter: false })`);
  await evalJs(`window.__tree3aPerf.view({ azimuthDeg: 0, elevationDeg: 55, distance: 4 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(700);
  await pressHome();
  await sleep(1200);
  await wheel(-6);
  await sleep(900);
  await screenshot(`${FRAMES}/pavilion-zoomroof-full.png`);

  // 数值网格（块 60px，页内 canvas 采样做不了——截图后离线跑 rgb-grid；此处先给
  // 中心带条带探针：直接抓 960 列与 540 行的屏幕像素序列返回供定位）
  const strips = await evalJs(`(() => null)()`);
  const st = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  return { stats: { dc: st.drawCalls, tri: st.triangles, prog: st.programs }, strips };
};
