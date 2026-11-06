// T028.1 批 5：螺栓候选数字放大（chrome 原生图片视图 + captureScreenshot clip/scale
// ——绕开手写 PNG 编码失败与相机取景限制）。放大 probe-bolt-node-a.png 的两个
// 金属灰小体候选 (923,282)/(1255,351) ×4。
export default async ({ navigate, setViewport, screenshot, sleep, evalJs }) => {
  const FRAMES = 'docs/acceptance/t028/028.1/frames';
  await setViewport(1920, 1080);
  await navigate('file:///D:/3D-editor/docs/acceptance/t028/028.1/frames/probe-bolt-node-a.png');
  await sleep(1200);
  // chrome 图片视图默认 fit-to-window；1920×1080 图在 1920×1080 视口应 1:1（若 fit 有
  // 偏移则以 body 实际图片尺寸校准——读 naturalWidth 与显示尺寸换算）
  const metrics = await evalJs(`(() => {
    const img = document.querySelector('img');
    if (!img) return { noImg: true, bodyChildren: document.body.children.length };
    const r = img.getBoundingClientRect();
    return { natural: [img.naturalWidth, img.naturalHeight], rect: [r.x, r.y, r.width, r.height] };
  })()`);
  let scaleFix = { kx: 1, ky: 1, ox: 0, oy: 0 };
  if (metrics && metrics.rect) {
    scaleFix = {
      kx: metrics.rect[2] / metrics.natural[0],
      ky: metrics.rect[3] / metrics.natural[1],
      ox: metrics.rect[0], oy: metrics.rect[1],
    };
  }
  const zoomAt = async (file, cx, cy, halfW, halfH, scale) => {
    const x = scaleFix.ox + (cx - halfW) * scaleFix.kx;
    const y = scaleFix.oy + (cy - halfH) * scaleFix.ky;
    const w = 2 * halfW * scaleFix.kx, h = 2 * halfH * scaleFix.ky;
    await screenshot(`${FRAMES}/${file}`, { clip: { x, y, width: w, height: h, scale } });
    return { file, clipPx: [Math.round(x), Math.round(y), Math.round(w), Math.round(h)], scale };
  };
  const shots = [];
  shots.push(await zoomAt('zoom-bolt-a.png', 923, 282, 70, 50, 4));
  shots.push(await zoomAt('zoom-bolt-b.png', 1255, 351, 70, 50, 4));
  // 对照区：同一梁线上远离螺栓的木面段（证伪检查——若「灰点」遍地都是则候选无效）
  shots.push(await zoomAt('zoom-bolt-ctrl.png', 1080, 300, 70, 50, 4));
  return { metrics, scaleFix, shots };
};
