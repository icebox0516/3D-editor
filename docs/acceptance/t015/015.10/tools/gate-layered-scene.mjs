// T015.10 族门 件④-D2 园区分层场景横照（族特有②——epic Acceptance 节）：
// **gate-mixed-planting.mjs 同组装机制派生**（前景 herb 毯 = __tree3aPerf.place 产品
// 放置路径 4 成员 4×3 网格；中层灌木/背景乔木 = 物种 Stage mount DEV 挂载——place 单批
// 幂等不叠层，分层构图需异种异位多挂，路径差异记档不隐瞒）。三层：
//   · 前景 herb 毯：iris/hemerocallis/hosta/zephyranthes（族谱序前四员——剑叶/带叶/
//     阔叶/细叶四型叶相 + 蓝紫/橙红/白三花色点）12 丛 spacing 1.6 @origin
//   · 中层灌木：euonymus 大叶黄杨（左 x−2.5）+ nandina 南天竹（右 x+2.5）@z−7
//   · 背景乔木：camphor 香樟（左 x−4.5）+ cedrus 雪松（右 x+4.5）@z−15
// 机位：pose 探针两候选实测择优（A = nandina 视心高 0.85/20m/el6——三层均衡前景强调；
// B = tree3aPerf 视心 3.6/20m/el8——林冠线全高但草本压底 <4 丛不可辨弃用；探针帧
// 读向记档）→ 终版 poseA。freezeTime + console 双 dump + stats。
// 环境要求：dev server localhost:5173 + CDP 9333；stdout → layered-scene-stdout.json。
import { writeFileSync } from 'node:fs';

const OUT = 'docs/acceptance/t015/015.10';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await evalJs(`
    (function () {
      window.__t01510logd2 = [];
      const push = (kind) => (...args) => window.__t01510logd2.push(kind + ':' + args.map(String).join(' '));
      window.__t01510d2Err = console.error; window.__t01510d2Warn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  for (let i = 0; i < 40 && (await evalJs('typeof window.__tree3aPerf')) !== 'object'; i++) await sleep(500);
  for (const h of ['__nandina', '__euonymus', '__camphor', '__cedrus']) {
    for (let i = 0; i < 40 && (await evalJs(`typeof window.${h}`)) !== 'object'; i++) await sleep(500);
  }
  const canary = await evalJs('(function(){ return { window: [window.innerWidth, window.innerHeight], dpr: window.devicePixelRatio }; })()');

  await evalJs('window.__tree3aPerf.setSunShadow(true)');
  await evalJs(`window.__tree3aPerf.place({ count: 12, assetIds: [
    'asset_herb_iris', 'asset_herb_hemerocallis', 'asset_herb_hosta', 'asset_herb_zephyranthes'
  ], spacing: 1.6 })`);
  await evalJs('window.__euonymus.mount({ x: -2.5, z: -7 })');
  await evalJs('window.__nandina.mount({ x: 2.5, z: -7 })');
  await evalJs('window.__camphor.mount({ x: -4.5, z: -15 })');
  await evalJs('window.__cedrus.mount({ x: 4.5, z: -15 })');
  await sleep(1200);
  await evalJs('window.__tree3aPerf.freezeTime(3.5)');
  await evalJs('window.__nandina.view({ distance: 20, azimuthDeg: 35, elevationDeg: 6 })');
  await sleep(900);
  await screenshot(`${OUT}/layered-scene.png`);

  const stats = await evalJs('window.__tree3aPerf.stats()');
  await evalJs('window.__tree3aPerf.clear()');
  for (const h of ['__euonymus', '__nandina', '__camphor', '__cedrus']) await evalJs(`window.${h}.unmount()`);

  const noise = await evalJs('(function(){ console.error = window.__t01510d2Err; console.warn = window.__t01510d2Warn; return window.__t01510logd2 })()');
  const log = {
    canary,
    layers: {
      front: { path: '__tree3aPerf.place 产品路径', members: ['iris', 'hemerocallis', 'hosta', 'zephyranthes'], count: 12, spacing: 1.6, at: 'origin 4x3 网格' },
      mid: { path: '物种 Stage mount', euonymus: { x: -2.5, z: -7 }, nandina: { x: 2.5, z: -7 } },
      back: { path: '物种 Stage mount', camphor: { x: -4.5, z: -15 }, cedrus: { x: 4.5, z: -15 } },
    },
    pose: { distance: 20, azimuthDeg: 35, elevationDeg: 6, target: 'nandina 视心高 0.85（探针 A/B 择优——B 视心 3.6 草本压底弃用）' },
    stats, consoleNoise: noise,
  };
  writeFileSync(`${OUT}/layered-scene-log.json`, JSON.stringify(log, null, 1));
  writeFileSync(`${OUT}/console-error.d2.txt`, noise.filter((l) => l.startsWith('error:')).join('\n') + (noise.some((l) => l.startsWith('error:')) ? '\n' : ''));
  writeFileSync(`${OUT}/console-warn.d2.txt`, noise.filter((l) => l.startsWith('warn:')).join('\n') + (noise.some((l) => l.startsWith('warn:')) ? '\n' : ''));
  return { canary, stats, consoleNoise: noise.length };
};
