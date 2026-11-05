// T027.7 族门 件② 尺度谱横照·帧采集（026.5 gate-spectrum.mjs / 026.4 _ortho.mjs
// 近正交续测法扩六自然小物资产）：az90/el0 纯侧视（el0 地面/影子塌缩地平线行带
// <3 行——026.4 O-5 口径）+ freezeTime(25) + jitter:false 纯网格恒等姿态（canonical
// slot-0：place seedBase=6 → shapeSlotOf(6)=0 → morphSeedOf(id,0) 锚点几何）。
// 六资产体量跨 0.03–3.96m（40×）→ 按体量分三档固定距离（档内同源逐位一致）：
//   远 30m：rockery（3.74m 露出）｜ 25m：garden_rock（2.27）/ deadwood（X 展幅 2.01）
//   中 10m：tree_stump（0.45）/ field_rock（0.22）
//   近 8m：stepping_stone（0.082 露出——最小件；el0 视心高 3.6 固定 → 近距地面行
//         仍在画面内，8m 为可框下限）。
// 每档先拍 o-empty 空场参考帧；离线测量归 gate-abc-scale-measure.mjs。
// 环境要求：dev server localhost:5274 + CDP 9340。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5274');
  await setViewport(1920, 1080);
  // __tree3aPerf 就绪轮询（027.6 竞态防御先例——首访 vite 编译慢）
  for (let i = 0; i < 30; i++) {
    const ok = await evalJs('typeof window.__tree3aPerf !== "undefined"');
    if (ok) break;
    await sleep(1000);
  }
  const out = {};

  await evalJs(`(() => {
    window.__t0277ScaleConsole = [];
    const push = (level) => (...a) => window.__t0277ScaleConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  // 金丝雀 + 主 canvas 精确窗口（bounding rect——diff 裁剪窗；小地图 200×140 即弃用）
  const canary = await evalJs(`(() => {
    const main = [...document.querySelectorAll('canvas')].sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight)[0];
    const r = main.getBoundingClientRect();
    return { client: [main.clientWidth, main.clientHeight], rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }, inner: [innerWidth, innerHeight], dpr: window.devicePixelRatio };
  })()`);
  out.canary = canary;

  // 档距配置（az90/el0 全档一致；距离按体量三档）
  const TIERS = [
    { dist: 30, entries: ['asset_rockery'] },
    { dist: 25, entries: ['asset_garden_rock', 'asset_deadwood'] },
    { dist: 10, entries: ['asset_tree_stump', 'asset_field_rock'] },
    { dist: 8, entries: ['asset_stepping_stone'] },
  ];

  out.frames = [];
  for (const tier of TIERS) {
    await evalJs(`window.__tree3aPerf.view({ distance: ${tier.dist}, azimuthDeg: 90, elevationDeg: 0 })`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(600);
    await screenshot(`docs/acceptance/t027/027.7/frames/_scale/o-empty-d${tier.dist}.png`);
    for (const id of tier.entries) {
      const placed = await evalJs(`window.__tree3aPerf.place({ assetId: '${id}', count: 1, seedBase: 6, spacing: 4, jitter: false })`);
      await sleep(2500); // 程序化几何异步编译
      await screenshot(`docs/acceptance/t027/027.7/frames/_scale/spec-d${tier.dist}-${id}.png`);
      const st = await evalJs(`window.__tree3aPerf.stats()`);
      await evalJs(`window.__tree3aPerf.clear()`);
      await sleep(300);
      out.frames.push({ id, dist: tier.dist, placed, stats: st });
    }
  }

  out.consoleLog = await evalJs('window.__t0277ScaleConsole');
  return out;
};
