// T026.5 族门 件② 尺度谱横照·帧采集（026.4 _ortho.mjs 同法扩全家族 8 入口）：
// az90/el0/25m 固定相机（不按 Home，相机逐位一致）→ freezeTime(25) → o-empty 空场参考帧
// + 8 入口单放帧 spec-<id>.png（place(1) → sleep → 截图 → stats → clear）。
// 离线测量归 gate-spectrum-measure.mjs（共享接地行 + 差分顶行窗口法——026.4 O-5 修正口径：
// diff 限主 canvas 区裁剪，避开放置后 UI 变化污染）。
// 环境要求：dev server localhost:5271 + CDP 9338。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5271');
  await setViewport(1920, 1080);
  await sleep(3500);
  const out = {};

  await evalJs(`(() => {
    window.__t0265SpecConsole = [];
    const push = (level) => (...a) => window.__t0265SpecConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  // 金丝雀 + 主 canvas 精确窗口（bounding rect——diff 裁剪窗）
  const canary = await evalJs(`(() => {
    const c = document.querySelector('canvas');
    const r = c.getBoundingClientRect();
    return { client: [c.clientWidth, c.clientHeight], rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }, inner: [innerWidth, innerHeight], dpr: window.devicePixelRatio };
  })()`);
  out.canary = canary;

  // 固定正交机位（026.4 口径：az90/el0/25m——el0 下地面/影子塌缩到地平线带 <3 行，
  // stable rows ≥3px 过滤天然剔除；25m 下 1px ≈ 25mm）
  await evalJs(`window.__tree3aPerf.view({ distance: 25, azimuthDeg: 90, elevationDeg: 0 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(600);
  await screenshot('docs/acceptance/t026/026.5/frames/_measure/o-empty.png');

  const entries = [
    'asset_bicycle', 'asset_sedan', 'asset_suv', 'asset_shuttle', 'asset_truck',
    'asset_people_standing', 'asset_people_walking', 'asset_people_worker',
  ];
  out.frames = [];
  for (const id of entries) {
    const placed = await evalJs(`window.__tree3aPerf.place({ assetId: '${id}', count: 1, seedBase: 1, spacing: 4, jitter: false })`);
    await sleep(2500); // 程序化几何异步编译
    await screenshot(`docs/acceptance/t026/026.5/frames/_measure/spec-${id}.png`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(300);
    out.frames.push({ id, placed, stats: st });
  }

  out.consoleLog = await evalJs('window.__t0265SpecConsole');
  return out;
};
