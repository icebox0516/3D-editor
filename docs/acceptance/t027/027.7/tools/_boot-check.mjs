// T027.7 环境自检：__tree3aPerf 就绪轮询 + canvas 金丝雀（027.6 竞态防御先例）
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5274');
  await setViewport(1920, 1080);
  let ready = false;
  for (let i = 0; i < 30; i++) {
    ready = await evalJs('typeof window.__tree3aPerf !== "undefined"');
    if (ready) break;
    await sleep(1000);
  }
  const canary = await evalJs(`(() => {
    const canvases = [...document.querySelectorAll('canvas')].map((c) => {
      const r = c.getBoundingClientRect();
      return { client: [c.clientWidth, c.clientHeight], rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) } };
    });
    return { perfReady: typeof window.__tree3aPerf !== 'undefined', canvases, inner: [innerWidth, innerHeight], dpr: window.devicePixelRatio };
  })()`);
  return { ready, canary };
};
