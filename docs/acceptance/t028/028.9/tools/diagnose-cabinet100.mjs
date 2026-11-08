// T028.9 诊断：配电柜 n100 档 stats 空读复现检查（批 4 异常行——obj 100 但 dc3/tri14）。
// 复跑同 place + 多次 stats 读数间隔 + 截图取证（tri 账目以截图驱动渲染后的帧等待版为准）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const place = JSON.stringify({ assetId: 'asset_power_cabinet', count: 100, seedBase: 1, spacing: 12, jitter: false });
  const placed = await evalJs(`window.__tree3aPerf.place(${place})`);
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 16, distance: 80 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(600);
  await evalJs(`document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`);
  await sleep(1400);
  const reads = [];
  for (let i = 0; i < 4; i++) {
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    reads.push({ i, dc: st.drawCalls, tri: st.triangles, obj: st.objects });
    await sleep(700);
  }
  await screenshot('docs/acceptance/t028/028.9/frames/diag-cabinet-100.png');
  const st2 = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  return { placed, reads, afterScreenshot: { dc: st2.drawCalls, tri: st2.triangles, obj: st2.objects } };
};
