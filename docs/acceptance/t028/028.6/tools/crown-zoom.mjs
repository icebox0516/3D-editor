// 疑点仲裁：拱顶柱位 4x 放大（板端收头状态——VLM 两帧报「V 形豁口/穿插」vs
// 几何账目 0.009 裕量不穿插）。同机位 clip 4 倍放大落盘。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`);
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: 'asset_garden_bridge', count: 1, seedBase: 1, jitter: false })})`);
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 100, elevationDeg: 10, distance: 8 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(700);
  await pressHome();
  await sleep(1400);
  // 拱顶柱位带（crown-closeup 2x 已知区域缩到一半再 4x）
  await screenshot('docs/acceptance/t028/028.6/frames/identity-crown-zoom4x.png',
    { clip: { x: 890, y: 320, width: 260, height: 220, scale: 4 } });
  // 栏杆带水平剖面直读：从 canvas 抓 WebGL 像素（drawImage 到 2D canvas）
  const profile = await evalJs(`(() => {
    const cv = document.querySelector('canvas');
    const c2 = document.createElement('canvas');
    c2.width = cv.width; c2.height = cv.height;
    const ctx = c2.getContext('2d');
    ctx.drawImage(cv, 0, 0);
    const rows = [];
    // 拱顶栏杆带所在屏幕区（约 y 320–540）每 4 行采样一行，行内找石色带边界
    for (let y = 300; y <= 560; y += 4) {
      const row = ctx.getImageData(0, y, cv.width, 1).data;
      let minX = -1, maxX = -1;
      for (let x = 600; x < 1500; x++) {
        const i = x * 4;
        // 石色（灰 100–190，饱和度低）
        const r = row[i], g = row[i+1], b = row[i+2];
        const isStone = r > 90 && r < 205 && Math.abs(r-g) < 22 && Math.abs(g-b) < 26 && b < r + 24;
        if (isStone) { if (minX < 0) minX = x; maxX = x; }
      }
      rows.push({ y, minX, maxX });
    }
    return rows;
  })()`);
  return { zoomSaved: true, profile };
};
