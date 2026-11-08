// T028.9 件⑤ 补测②：配电柜紧凑 n100 fps 稳定性复采（两次 sampleFrames 间隔 + transition 读数）。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: 'asset_power_cabinet', count: 100, seedBase: 1, spacing: 4, jitter: false })})`);
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 16, distance: 80 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(500);
  await evalJs(`document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`);
  await sleep(2500);
  const s1 = await evalJs(`window.__tree3aPerf.sampleFrames(3000)`);
  const dist1 = await evalJs(`window.__tree3aPerf.distribution()`);
  const s2 = await evalJs(`window.__tree3aPerf.sampleFrames(3000)`);
  const st = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  return {
    sample1: { fps: +s1.fps.toFixed(1), mean: +s1.mean.toFixed(2), p95: +s1.p95.toFixed(2), max: +s1.max.toFixed(2) },
    sample2: { fps: +s2.fps.toFixed(1), mean: +s2.mean.toFixed(2), p95: +s2.p95.toFixed(2), max: +s2.max.toFixed(2) },
    transition: dist1.transition, transitionInstances: dist1.transitionInstances, high: dist1.instances.high, culled: dist1.instances.culled,
    stats: { dc: st.drawCalls, tri: st.triangles },
  };
};
