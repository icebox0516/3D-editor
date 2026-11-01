// 相机行为探针：view() 后相机位置是否稳定（排查放置后自动 fly-to/对焦拉远）
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5291');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: 'asset_tree_stump', count: 1, seedBase: 6, spacing: 4, jitter: false })})`);
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 8, azimuthDeg: 35, elevationDeg: 55 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);

  const read = () => evalJs(`(() => {
    // 从 __tree3aPerf 无法直读相机——用 WebGL canvas 投影反推不可行；
    // 改用 scene？无全局句柄。改用画布像素采样反推：取视口中线三点的颜色签名
    const c = document.querySelector('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    // 读回 framebuffer 中心像素（preserveDrawingBuffer 未知——试）
    let px = null;
    try {
      const buf = new Uint8Array(4);
      gl.readPixels(Math.floor(gl.drawingBufferWidth/2), Math.floor(gl.drawingBufferHeight/2), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, buf);
      px = [buf[0], buf[1], buf[2]];
    } catch (e) { px = 'err'; }
    return { centerPx: px, w: gl.drawingBufferWidth, h: gl.drawingBufferHeight };
  })()`);

  const t0 = await read();
  await sleep(300);
  const t1 = await read();
  await sleep(800);
  const t2 = await read();
  await sleep(1500);
  const t3 = await read();

  // 复测：clear 后再 place + view，看第二次是否同样
  await evalJs(`window.__tree3aPerf.clear()`);
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: 'asset_tree_stump', count: 1, seedBase: 6, spacing: 4, jitter: false })})`);
  await sleep(2000);
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 8, azimuthDeg: 35, elevationDeg: 55 })})`);
  await sleep(200);
  const t4 = await read();
  await sleep(1200);
  const t5 = await read();

  await evalJs(`window.__tree3aPerf.clear()`);
  return { t0, t1, t2, t3, t4, t5 };
};
