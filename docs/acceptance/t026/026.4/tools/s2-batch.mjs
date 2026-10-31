// T026.4 S-2 修复复证批（胎实心柱→环面开管胎后复证取证）：
//   近景镂空判据核心帧 s2-detail-4m（az90/4m/el6，同 bicycle-detail-4m 口径）
//   + 中距身份三特征 s2-identity-az90/az35/rear（15m el12，同 close-asset_bicycle* 口径）。
// 每帧同链 place(1) → view → freezeTime(25) → Home → 截图 → stats → clear；
//   clear 后同相机补拍空景参考帧（_measure/s2-empty-*，供差分掩码与空腔背景占比量化——
//   裁到主 canvas 区 x308-1600/y66-998 后 UI 面不污染，O-5 全局 diff 教训不适用窗口内）。
// 判读离线：_probe.mjs ASCII 定位 + s2-analyze.mjs 穿心采样线/空腔环形带量化（以像素为准）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5264');
  await setViewport(1920, 1080);
  await sleep(3500); // 程序化缩略图离屏快照回填

  await evalJs(`(() => {
    window.__s2Console = [];
    const push = (level) => (...a) => window.__s2Console.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  const canary = await evalJs(`(() => {
    const c = document.querySelector('canvas');
    return { cw: c.clientWidth, ch: c.clientHeight, iw: innerWidth, ih: innerHeight };
  })()`);

  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );

  const spec = [
    // [交付帧, 空景参考帧, az, view 附加参数]
    ['s2-detail-4m.png', '_measure/s2-empty-4m.png', 90, { distance: 4, elevationDeg: 6 }],
    ['s2-identity-az90.png', '_measure/s2-empty-az90.png', 90, { distance: 15, elevationDeg: 12 }],
    ['s2-identity-az35.png', '_measure/s2-empty-az35.png', 35, { distance: 15, elevationDeg: 12 }],
    ['s2-identity-rear.png', '_measure/s2-empty-rear.png', 215, { distance: 15, elevationDeg: 12 }],
  ];

  const shots = [];
  for (const [file, ref, az, extra] of spec) {
    const placed = await evalJs(
      `window.__tree3aPerf.place({ assetId: 'asset_bicycle', count: 1, seedBase: 1, spacing: 4, jitter: false })`,
    );
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: az, ...extra })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(800);
    await pressHome();
    await sleep(1000);
    await screenshot(`docs/acceptance/t026/026.4/frames/${file}`);
    const stats = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(600);
    await screenshot(`docs/acceptance/t026/026.4/frames/${ref}`);
    shots.push({ file, placed, stats });
  }

  const consoleLog = await evalJs('window.__s2Console');
  return { canary, shots, consoleLog };
};
