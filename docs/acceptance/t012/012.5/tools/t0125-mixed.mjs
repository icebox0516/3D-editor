// T012.5 族门 Step 1 混植批次：4 针叶成员 + 阔叶跨族代表（夏栎基线 + 朴）同场
// round-robin（T021.8 扩展 A 混植语义）——检视口径（非性能口径，性能见 perf 批）
// 46m/90m 双距取证 + console 捕获（011.13 混植口径同构）
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5193');
  await setViewport(1920, 1080);
  await evalJs(`
    (function () {
      window.__t0125logm = [];
      const push = (kind) => (...args) => window.__t0125logm.push(kind + ':' + args.map(String).join(' '));
      const origError = console.error, origWarn = console.warn;
      console.error = push('error'), console.warn = push('warn');
      window.__t0125restorem = () => { console.error = origError; console.warn = origWarn; return window.__t0125logm; };
    })()
  `, { awaitPromise: false });

  // 6 资产 round-robin × 4 棵 = 24 棵，spacing 12（011.13 混植口径；conifer 体量带
  // 雪松最大 ~10m 级冠幅——12m 间距防交叠，骨架树/庭荫树体量差接受 = epic Constraints）
  await evalJs(`
    window.__tree3aPerf.place({
      count: 24,
      assetIds: [
        'asset_tree_cedrus', 'asset_tree_metasequoia', 'asset_tree_juniperus', 'asset_tree_bungeana',
        'asset_tree_3a', 'asset_tree_celtis'
      ],
      spacing: 12
    })
  `);
  await sleep(900);
  await evalJs('window.__tree3aPerf.freezeTime(3.5)');

  const stats = {};
  for (const d of [46, 90]) {
    await evalJs(`window.__tree3aPerf.view({ distance: ${d}, azimuthDeg: 35, elevationDeg: 12 })`);
    await sleep(900);
    await screenshot(`mixed-planting-${d}m.png`);
    stats[d] = await evalJs('window.__tree3aPerf.stats()');
  }

  await evalJs('window.__tree3aPerf.clear()');
  const log = await evalJs('window.__t0125restorem()');
  return { stats, consoleNoise: log };
};
