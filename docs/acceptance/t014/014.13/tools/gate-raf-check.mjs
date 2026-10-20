// T014.13 仲裁探针辅助：headless tab rAF 是否触发（渲染循环活跃性检查）
export default async ({ navigate, setViewport, evalJs }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  const raf = await evalJs(`new Promise((resolve) => {
    let n = 0;
    const t0 = performance.now();
    const tick = () => { n++; if (n < 10) requestAnimationFrame(tick); else resolve({ frames: n, ms: performance.now() - t0 }); };
    requestAnimationFrame(tick);
    setTimeout(() => resolve({ frames: n, ms: performance.now() - t0, stalled: true }), 5000);
  })`);
  return { raf };
};
