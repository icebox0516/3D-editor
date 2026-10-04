// T013.9 族门 ④ Stage 网格混植检视（spine §5 / D46 七件套之四——检视口径非性能口径）：
// 8 花木成员（default 身份卡）+ 阔叶邻居×2（夏栎/朴）+ conifer 邻居×2（雪松/圆柏）
// round-robin × 24 棵 spacing 12（011.13/012.5 混植口径同构——跨族邻居参照验证族间
// 视觉相容性与族内横向一致性）；46m/90m 双距取证 + console 捕获。
// 环境要求：dev server localhost:5173 + CDP 9333。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await evalJs(`
    (function () {
      window.__t0139logm = [];
      const push = (kind) => (...args) => window.__t0139logm.push(kind + ':' + args.map(String).join(' '));
      const origError = console.error, origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
      window.__t0139restorem = () => { console.error = origError; console.warn = origWarn; return window.__t0139logm; };
    })()
  `, { awaitPromise: false });

  const stats = {};
  await evalJs(`
    window.__tree3aPerf.place({
      count: 24,
      assetIds: [
        'asset_tree_yedoensis', 'asset_tree_cerasifera', 'asset_tree_persica', 'asset_tree_mume',
        'asset_tree_spectabilis', 'asset_tree_micromalus', 'asset_tree_lagerstroemia', 'asset_tree_osmanthus',
        'asset_tree_3a', 'asset_tree_celtis',
        'asset_tree_cedrus', 'asset_tree_juniperus'
      ],
      spacing: 12
    })
  `);
  await sleep(900);
  await evalJs('window.__tree3aPerf.freezeTime(3.5)');

  for (const d of [46, 90]) {
    await evalJs(`window.__tree3aPerf.view({ distance: ${d}, azimuthDeg: 35, elevationDeg: 12 })`);
    await sleep(900);
    await screenshot(`docs/acceptance/t013/013.9/mixed-planting-${d}m.png`);
    stats[d] = await evalJs('window.__tree3aPerf.stats()');
  }

  await evalJs('window.__tree3aPerf.clear()');
  const log = await evalJs('window.__t0139restorem()');
  return { stats, consoleNoise: log };
};
