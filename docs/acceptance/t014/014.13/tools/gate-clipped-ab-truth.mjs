// T014.13 族门仲裁探针：place 产品路径 euonymus clipped 几何分源桶账真值对照。
// 质疑链：件④ 子代理判「place({preset:'clipped'}) 渲染自然丛——几何未分源」（VLM 三判
// + 像素差分 38107px）；但 ①asset build（asset_shrub_euonymus.asset.ts:270）正确消费
// params.preset ②缓存键/池键/Renderer→Router→Cache 全链含卡 ③件① 矩阵几何真值
// clipped High 9800 ≠ default 10370。像素差分与「分源生效」相容（材质 clipped 也有
// 表面处理差），VLM 输出仅作导航（判读纪律）——本探针以 renderer.info 三角形桶账
// 定案：default 3 棵 vs clipped 3 棵同位同档，帧三角形差 ≈ (10370−9800)×3 = 1710
// 为分源生效；相等为未生效。
// 环境要求：dev server localhost:5173 + CDP 9333。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  for (let i = 0; i < 40 && (await evalJs(`typeof window.__tree3aPerf`)) !== 'object'; i++) {
    await sleep(500);
  }
  await evalJs(`
    (function () {
      window.__ablog = [];
      const push = (kind) => (...args) => window.__ablog.push(kind + ':' + args.map(String).join(' '));
      window.__abOrigError = console.error; window.__abOrigWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });
  const out = {};
  const run = async (preset) => {
    const placed = await evalJs(
      `window.__tree3aPerf.place({ assetId: 'asset_shrub_euonymus', count: 3, spacing: 4, seedBase: 7, preset: '${preset}' })`,
    );
    // 默认相机视锥外会全 cull（分布诊断实证）——移相机到原点 12m 观察位再轮询
    await evalJs(`window.__tree3aPerf.view({ distance: 12, azimuthDeg: 35, elevationDeg: 8 })`);
    // 轮询等源到达（占位盒 ≈14 tri → 真实几何 ≫1000 tri；dev 首次模块链编译较慢）
    let stats = null;
    for (let i = 0; i < 40; i++) {
      await sleep(1000);
      stats = await evalJs(`window.__tree3aPerf.stats()`);
      if ((stats?.triangles ?? 0) > 1000) break;
    }
    const dist = await evalJs(`window.__tree3aPerf.distribution()`);
    const clearOk = await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(800);
    return { placed, clearOk, stats, dist };
  };
  out.default = await run('default');
  out.clipped = await run('clipped');
  out.delta = {
    triangles: (out.clipped?.stats?.triangles ?? 0) - (out.default?.stats?.triangles ?? 0),
    clippedTriangles: out.clipped?.stats?.triangles,
    defaultTriangles: out.default?.stats?.triangles,
    expectationIfSplit: 1710,
  };
  out.consoleNoise = await evalJs('(function(){ console.error = window.__abOrigError; console.warn = window.__abOrigWarn; return window.__ablog })()');
  return out;
};
