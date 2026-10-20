// T014.13 族门 ④ Stage 网格混植检视（spine §5 / D46 七件套之四——检视口径非性能口径）：
// **T013.9 gate-mixed-planting.mjs 结构逐字派生（自读源码保同构——__tree3aPerf.place
// 产品放置路径 round-robin 组装机制）**——差异三处：
// ① 成员 8 花木 → 12 灌木（default 身份卡，asset_shrub_* 族谱序）+ 邻居参照换种
//    记档：阔叶×2 = camphor 香樟 + celtis 朴树、conifer×2 = cedrus 雪松 +
//    metasequoia 水杉（原 T013.9 选种 3a/celtis + cedrus/juniperus——本族换
//    camphor/metasequoia 与 juniperus 窄柱剪影区分：混植读向取常态阔冠参照）；
// ② spacing 12 → 6（灌木体量降距：最大冠幅 viburnum 4.34m / 众成员 1.1–2.7m，
//    6m 网格灌木可辨不交叠；参照阔叶/conifer 冠 6–9m 略交叠 = 检视口径可接受，
//    记档）；
// ③ 双距 46/90 → 24/46（原距按 spacing 12 网格 extent 48m 定档——本族 spacing 6
//    extent ~24m 同比例降距；记档理由 = 灌木体量约半于花木）。
// count 24 = 12 成员 + 4 邻居 round-robin 1.5 轮（全成员 ≥1 次入镜）；freezeTime +
// console 捕获。环境要求：dev server localhost:5173 + CDP 9333。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await evalJs(`
    (function () {
      window.__t01413logm = [];
      const push = (kind) => (...args) => window.__t01413logm.push(kind + ':' + args.map(String).join(' '));
      const origError = console.error, origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
      window.__t01413restorem = () => { console.error = origError; console.warn = origWarn; return window.__t01413logm; };
    })()
  `, { awaitPromise: false });

  const stats = {};
  await evalJs(`
    window.__tree3aPerf.place({
      count: 24,
      assetIds: [
        'asset_shrub_euonymus', 'asset_shrub_pittosporum', 'asset_shrub_viburnum', 'asset_shrub_nandina',
        'asset_shrub_hibiscus', 'asset_shrub_rosa', 'asset_shrub_rhododendron', 'asset_shrub_camellia',
        'asset_shrub_cercis', 'asset_shrub_gardenia', 'asset_shrub_syringa', 'asset_shrub_nerium',
        'asset_tree_camphor', 'asset_tree_celtis',
        'asset_tree_cedrus', 'asset_tree_metasequoia'
      ],
      spacing: 6
    })
  `);
  await sleep(900);
  await evalJs('window.__tree3aPerf.freezeTime(3.5)');

  for (const d of [24, 46]) {
    await evalJs(`window.__tree3aPerf.view({ distance: ${d}, azimuthDeg: 35, elevationDeg: 12 })`);
    await sleep(900);
    await screenshot(`docs/acceptance/t014/014.13/mixed-planting-${d}m.png`);
    stats[d] = await evalJs('window.__tree3aPerf.stats()');
  }

  await evalJs('window.__tree3aPerf.clear()');
  const log = await evalJs('window.__t01413restorem()');
  return { stats, consoleNoise: log };
};
