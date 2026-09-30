// conifer 族级混植检视探针：全 conifer 成员 + 阔叶跨族对照（夏栎基线 + 朴）同场
// round-robin（T021.8 扩展 A 语义）——检视口径（非性能口径，性能见 conifer-perf.mjs）
// 46m/90m 双距取证 + console 捕获（011.13/012.5 混植口径同构）
// spacing 12：conifer 体量带最大冠幅 ~10m 级——12m 间距防交叠；体量差接受 = epic Constraints 现实同构
// 用法：node cdp.mjs conifer-mixed.mjs [--extra asset_tree_kaizuka] [--out <dir>]
import { mkdirSync } from 'node:fs';
import { parseMembers, parseOutDir, speciesOf } from './conifer-members.mjs';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  const argv = process.argv.slice(3);
  const members = parseMembers(argv);
  const outDir = parseOutDir(argv);
  mkdirSync(outDir, { recursive: true });

  await navigate('http://localhost:5193');
  await setViewport(1920, 1080);
  await evalJs(`
    (function () {
      window.__coniferLog = [];
      const push = (kind) => (...args) => window.__coniferLog.push(kind + ':' + args.map(String).join(' '));
      const origError = console.error, origWarn = console.warn;
      console.error = push('error'), console.warn = push('warn');
      window.__coniferLogRestore = () => { console.error = origError; console.warn = origWarn; return window.__coniferLog; };
    })()
  `, { awaitPromise: false });

  const assetIds = [...members.map((m) => m.id), 'asset_tree_3a', 'asset_tree_celtis'];
  const perAsset = 4; // round-robin ×4
  await evalJs(`window.__tree3aPerf.place({ count: ${assetIds.length * perAsset}, assetIds: ${JSON.stringify(assetIds)}, spacing: 12 })`);
  await sleep(900);
  await evalJs('window.__tree3aPerf.freezeTime(3.5)');

  const stats = {};
  for (const d of [46, 90]) {
    await evalJs(`window.__tree3aPerf.view({ distance: ${d}, azimuthDeg: 35, elevationDeg: 12 })`);
    await sleep(900);
    await screenshot(`${outDir}/mixed-planting-${d}m.png`);
    stats[d] = await evalJs('window.__tree3aPerf.stats()');
  }

  await evalJs('window.__tree3aPerf.clear()');
  const consoleNoise = await evalJs('window.__coniferLogRestore()');
  return { members: members.map((m) => speciesOf(m.id)), trees: assetIds.length * perAsset, spacing: 12, stats, consoleNoise };
};
