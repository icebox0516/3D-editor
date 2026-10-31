// T026.4 取证补拍批（判读中发现的取证口径修正，非资产缺陷）：
// ① family sheet 复拍 az35/el12 + Home：place() 网格 columns=ceil(√5)=3 → 3×2 两行网格
//   （az90 侧视下近行遮挡远行、首拍 bicycle/sedan 出画）——026.3 batch2-contact-sheet
//   同格式群像口径（az35 群像判读 + 谱位由②正交实测承证）。
// ② 四汽车正交单放帧（sedan/suv/shuttle/truck × 25m/el0 与 o-placed 同机位）：
//   五车高度谱同源像素实测（026.3 四车类谱位差分同法，bicycle 38px 入表续谱）。
// ③ 六卡正交帧（固定相机 12m/az90/el6 不按 Home）：3×2 网格近/远行经透视分离
//   （近行 z+1.1 与远行 z−1.1 屏幕列错开 ~34px、行错开 ~56px）——六卡色块逐位
//   采样可判（Home 版 bicycle-6cards.png 保留为观感帧）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5264');
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`(() => {
    window.__t02604FixConsole = [];
    const push = (level) => (...a) => window.__t02604FixConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);
  const out = {};

  // ── ① family sheet 复拍（az35 群像）───────────────────────────────────────────
  await evalJs(`window.__tree3aPerf.place({ assetIds: ['asset_bicycle', 'asset_sedan', 'asset_suv', 'asset_shuttle', 'asset_truck'], count: 5, spacing: 4, jitter: false, seedBase: 2 })`);
  await evalJs(`window.__tree3aPerf.view({ distance: 30, azimuthDeg: 35, elevationDeg: 12 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(800);
  await evalJs(`document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`);
  await sleep(1200);
  await screenshot('docs/acceptance/t026/026.4/frames/bicycle-family-sheet.png');
  out.family = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(300);

  // ── ② 四汽车正交单放（与 o-placed 同机位 25m/el0/az90，不按 Home）──────────────
  for (const [key, id] of [['sedan', 'asset_sedan'], ['suv', 'asset_suv'], ['shuttle', 'asset_shuttle'], ['truck', 'asset_truck']]) {
    await evalJs(`window.__tree3aPerf.view({ distance: 25, azimuthDeg: 90, elevationDeg: 0 })`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await evalJs(`window.__tree3aPerf.place({ assetId: '${id}', count: 1, seedBase: 1, spacing: 4, jitter: false })`);
    await sleep(2300);
    await screenshot(`docs/acceptance/t026/026.4/frames/_measure/o-${key}.png`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(250);
  }

  // ── ③ 六卡正交帧（固定相机 12m/az90/el6，不按 Home）───────────────────────────
  await evalJs(`window.__tree3aPerf.view({ distance: 12, azimuthDeg: 90, elevationDeg: 6 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_bicycle', count: 6, presets: ['default', 'silver', 'gray', 'blue', 'green', 'white'], spacing: 2.2, jitter: false, seedBase: 3 })`);
  await sleep(2300);
  await screenshot('docs/acceptance/t026/026.4/frames/_measure/o-6cards.png');
  out.cards = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.clear()`);

  out.consoleLog = await evalJs('window.__t02604FixConsole');
  return out;
};
