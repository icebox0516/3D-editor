// T028.7 Step 2 疑点放大取证：wall-front 墙面平坦区 2×/4× clip + 像素剖面扫描
// （定性「斜向波浪条纹」= 摩尔纹〔高频噪声欠采样，透视疏密渐变〕vs 自阴影
// acne〔等距平行条纹〕vs 叶影〔无序斑块〕）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const GW = 'asset_garden_wall';
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: GW, count: 1, seedBase: 1, jitter: false })})`);
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 90, elevationDeg: 6, distance: 7 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(700);
  await evalJs(`document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`);
  await sleep(1200);
  // 墙面右上平坦区（避开窗洞/横带）2× 与 4× 放大
  await screenshot('docs/acceptance/t028/028.7/_step2/frames/wall-zoom-2x.png', { clip: { x: 1150, y: 300, width: 480, height: 300, scale: 2 } });
  await screenshot('docs/acceptance/t028/028.7/_step2/frames/wall-zoom-4x.png', { clip: { x: 1300, y: 350, width: 240, height: 160, scale: 4 } });
  // 像素剖面：沿水平行扫 200px 记录明度序列（条纹周期/方向定性）
  const profile = await evalJs(`(() => {
    const c = document.querySelector('canvas');
    const ctx = c.getContext('2d');
    const y = Math.floor(c.height * 0.38); // 墙面平坦带（窗洞上方）
    const row = [];
    for (let x = 700; x < 1500; x += 4) row.push(ctx.getImageData(x, y, 1, 1).data[0]);
    return { y, n: row.length, luma: row };
  })()`);
  // 对照：距离拉远 2 倍（14m）同一墙面带——摩尔纹随采样密度变化而 acne/叶影不变
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 90, elevationDeg: 6, distance: 14 })})`);
  await sleep(600);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(700);
  await evalJs(`document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`);
  await sleep(1200);
  await screenshot('docs/acceptance/t028/028.7/_step2/frames/wall-far14.png');
  const profileFar = await evalJs(`(() => {
    const c = document.querySelector('canvas');
    const ctx = c.getContext('2d');
    const y = Math.floor(c.height * 0.38);
    const row = [];
    for (let x = 700; x < 1500; x += 4) row.push(ctx.getImageData(x, y, 1, 1).data[0]);
    return { y, n: row.length, luma: row };
  })()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  return { near: profile, far: profileFar };
};
