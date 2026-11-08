// T028.9 VLM 通道 400 补拍（028.7/028.8 O-2 同型处置）：同参数重拍为 JPEG（CDP captureScreenshot format=jpeg）。
export default async ({ navigate, setViewport, evalJs, send, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3000);
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: 'asset_guard_booth', count: 1, seedBase: 1, jitter: false })})`);
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 8, distance: 7 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(600);
  await evalJs(`document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`);
  await sleep(1300);
  const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
  const { writeFileSync } = await import('node:fs');
  writeFileSync('docs/acceptance/t028/028.9/frames/mat-metal-booth.jpg', Buffer.from(shot.data, 'base64'));
  const st = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  return { jpeg: 'frames/mat-metal-booth.jpg', dc: st.drawCalls, tri: st.triangles };
};
