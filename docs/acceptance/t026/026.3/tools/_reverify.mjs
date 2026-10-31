// T026.3 S-1 修复后复证批（主代理裁定成立 → procedural-asset-agent 修复 → 本批复证）：
// 修复 = 侧窗暗色背板 z 0.6/0.58 → 0.05/0.04（视线序 窗→座椅(0.27)→暗背板，背板保留对比底语义；
// 纯平移 1918 tri 不变）。复拍两帧（机位口径与原 S-1 采样逐参一致）：
//   1) close-asset_shuttle.png —— 统一基线 16m/az35/el12 + freezeTime(25) + Home（覆盖为修复后版本）；
//   2) shuttle-window-seats.png —— az90 侧向近距 7m/el6 + freeze + Home（原 S-1 疑点采样机位）。
// 判据：窗带内米色座椅色块可见（暖色像素非零，色读向 #d8c9a6 邻域）+ console 本批零错误零警告。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5261');
  await setViewport(1920, 1080);
  await sleep(3500); // 程序化缩略图离屏快照回填

  await evalJs(`(() => {
    window.__t02603ReConsole = [];
    const push = (level) => (...a) => window.__t02603ReConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  // 金丝雀：主 canvas ≈ 视口主视口区（既往口径 1292×932）
  const canary = await evalJs(`(() => {
    const c = document.querySelector('canvas');
    return { cw: c.clientWidth, ch: c.clientHeight, iw: innerWidth, ih: innerHeight };
  })()`);

  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  const shot = async (file, view) => {
    const placed = await evalJs(
      `window.__tree3aPerf.place({ assetId: 'asset_shuttle', count: 1, seedBase: 1, spacing: 4, jitter: false })`,
    );
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(view)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(800);
    await pressHome();
    await sleep(1000);
    await screenshot(`docs/acceptance/t026/026.3/frames/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    return { placed, stats: st };
  };

  const close = await shot('close-asset_shuttle.png', { distance: 16, azimuthDeg: 35, elevationDeg: 12 });
  const seats = await shot('shuttle-window-seats.png', { distance: 7, azimuthDeg: 90, elevationDeg: 6 });

  const consoleLog = await evalJs('window.__t02603ReConsole');
  return { canary, close, seats, consoleLog };
};
