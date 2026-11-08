// T028.9 族门——金丝雀（docs/threejs-debugging.md §1.2：canvas 拓扑主视口级才可信）
// 读取页面三个 canvas 的宽高 + renderer 数，确认主 canvas ≈ 1292×932（028.1–028.8 同拓扑）。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const topo = await evalJs(`(() => {
    const canvases = [...document.querySelectorAll('canvas')].map((c) => ({
      w: c.width, h: c.height, clientW: c.clientWidth, clientH: c.clientHeight,
    }));
    return { canvases, url: location.href, hasPerf: typeof window.__tree3aPerf === 'object' };
  })()`);
  return topo;
};
