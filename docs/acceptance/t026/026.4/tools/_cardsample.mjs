// T026.4 六卡逐卡色样采集 v2（WebGL canvas 无 2D ctx → 截图离线采样）：
// 每卡单放 + 固定相机（8m/az90/el6 不按 Home）各拍一帧到 _measure/card-<id>.png，
// 离线 _probe 按投影位（座管中点/下管中点/鞍下座杆带）开窗采样非背景中位色。
// 同步回传每卡 stats（六卡同几何承证）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5264');
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`(() => {
    window.__t02604CardConsole = [];
    const push = (level) => (...a) => window.__t02604CardConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);
  await evalJs(`window.__tree3aPerf.view({ distance: 8, azimuthDeg: 90, elevationDeg: 6 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  const out = [];
  for (const card of ['default', 'silver', 'gray', 'blue', 'green', 'white']) {
    await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_bicycle', count: 1, preset: '${card}', seedBase: 3, spacing: 4, jitter: false })`);
    await sleep(2000);
    await screenshot(`docs/acceptance/t026/026.4/frames/_measure/card-${card}.png`);
    const stats = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(200);
    out.push({ card, triangles: stats.triangles, objects: stats.objects });
  }
  const consoleLog = await evalJs('window.__t02604CardConsole');
  return { out, consoleLog };
};
