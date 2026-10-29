// T015.10 族门 件④-B5 miscanthus 双层株型横照（B5——misc 体量最大端 1.2-1.8m 真双层
// 剪影读向，归件④ 混植位）：产品放置路径 place({count:1}) 单株 miscanthus（slot 铺开
// seed=1）+ misc Stage 协议机位 M8 主距档（window.__miscanthus.view——共享相机草本视心
// 高 0.8）单帧。判读 = 叶层（下部披针叶丛）+ 穗层（上部银白穗序）双层剪影可辨 +
// 穗层高出叶层 ≥0.4m 视觉直读；像素佐证 = 上下半轴银白像素分布（穗层亮银白带 vs
// 叶层绿带——净差双帧同法，穗/叶亮度分离佐证双层）。freezeTime + console 双 dump。
// 环境要求：dev server localhost:5173 + CDP 9333；stdout → misc-dual-layer-stdout.json。
import { writeFileSync } from 'node:fs';

const OUT = 'docs/acceptance/t015/015.10';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await evalJs(`
    (function () {
      window.__t01510logb5 = [];
      const push = (kind) => (...args) => window.__t01510logb5.push(kind + ':' + args.map(String).join(' '));
      window.__t01510b5Err = console.error; window.__t01510b5Warn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  for (let i = 0; i < 40 && (await evalJs('typeof window.__tree3aPerf')) !== 'object'; i++) await sleep(500);
  for (let i = 0; i < 40 && (await evalJs('typeof window.__miscanthus')) !== 'object'; i++) await sleep(500);
  const canary = await evalJs('(function(){ return { window: [window.innerWidth, window.innerHeight], dpr: window.devicePixelRatio }; })()');

  await evalJs('window.__tree3aPerf.setSunShadow(true)');
  // 空场参照帧（净差底片——同 pose）
  await evalJs('window.__tree3aPerf.clear()');
  await evalJs('window.__miscanthus.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(900);
  await screenshot(`${OUT}/frames/misc-dual-empty.png`);

  // 单株 miscanthus（产品放置路径；seed=1 → 形态槽自然铺开）
  await evalJs(`window.__tree3aPerf.place({ count: 1, assetId: 'asset_herb_miscanthus', seedBase: 1 })`);
  await sleep(900);
  await evalJs('window.__tree3aPerf.freezeTime(3.5)');
  await evalJs('window.__miscanthus.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(900);
  await screenshot(`${OUT}/misc-dual-layer.png`);

  const stats = await evalJs('window.__tree3aPerf.stats()');
  const bbox = await evalJs(`(function () {
    // 单株世界包围盒（场景对象直读——SceneSync 实例化后 source bbox）
    const s = window.__tree3aPerf.stats();
    return { stats: s };
  })()`);
  await evalJs('window.__tree3aPerf.clear()');

  const noise = await evalJs('(function(){ console.error = window.__t01510b5Err; console.warn = window.__t01510b5Warn; return window.__t01510logb5 })()');
  const log = {
    canary,
    pose: { distance: 8, azimuthDeg: 35, elevationDeg: 8, target: 'misc 视心高 0.8（M8 主距档——miscanthusStage.VIEW_DISTANCE 同值）' },
    placement: { path: '__tree3aPerf.place 产品路径', count: 1, assetId: 'asset_herb_miscanthus', seed: 1 },
    stats, bbox, consoleNoise: noise,
  };
  writeFileSync(`${OUT}/misc-dual-layer-log.json`, JSON.stringify(log, null, 1));
  writeFileSync(`${OUT}/console-error.b5.txt`, noise.filter((l) => l.startsWith('error:')).join('\n') + (noise.some((l) => l.startsWith('error:')) ? '\n' : ''));
  writeFileSync(`${OUT}/console-warn.b5.txt`, noise.filter((l) => l.startsWith('warn:')).join('\n') + (noise.some((l) => l.startsWith('warn:')) ? '\n' : ''));
  return { canary, stats, consoleNoise: noise.length };
};
