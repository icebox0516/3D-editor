// 相机覆盖探针 2：view() 后立即截帧 vs 800ms 后截帧 vs 二次 view+100ms 截帧
// ——判定 view() 写入是否被逐帧相机控制器覆盖（时序差分）。
const FRAMES = 'docs/acceptance/t027/027.2/tools';
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5291');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: 'asset_tree_stump', count: 1, seedBase: 6, spacing: 4, jitter: false })})`);
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 8, azimuthDeg: 35, elevationDeg: 55 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await screenshot(`${FRAMES}/_cam-a-immediate.png`);          // view() 后 ~0ms
  await sleep(800);
  await screenshot(`${FRAMES}/_cam-b-after800.png`);           // 800ms 后
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 8, azimuthDeg: 35, elevationDeg: 55 })})`);
  await sleep(100);
  await screenshot(`${FRAMES}/_cam-c-secondview.png`);         // 二次 view + 100ms

  // 对照：不 view 只 place 的原始 boot 机位
  await evalJs(`window.__tree3aPerf.clear()`);
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: 'asset_tree_stump', count: 1, seedBase: 6, spacing: 4, jitter: false })})`);
  await sleep(800);
  await screenshot(`${FRAMES}/_cam-d-noview.png`);
  await evalJs(`window.__tree3aPerf.clear()`);
  return 'done';
};
