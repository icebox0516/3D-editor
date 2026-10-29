// T015.10 族门 件③-D1 近地面密度横照（族特有① 承重——低机位近距植毯观感）：
// **gate-mixed-planting.mjs 同组装机制派生**——每员 3 株群植（__tree3aPerf.place 产品
// 放置路径 count:3 = 2×2 缺一 3 株簇；spacing = 各员 Stage LEVELS_DEFAULT_SPACING 源码
// 常量〔015.10 件③-b ortho-levels 同表〕= 按丛宽防交叠距）+ 低机位（el 12 ∈ 任务书
// 10-15° 带）+ 近距（clamp(spacing×1.4, 1.0, 1.5) ∈ 任务书 1-1.5m）+ 各员自 Stage
// view（共享相机、视心高各员口径——tree3aPerf.view 视心 3.6 对草本压底不可用，件④
// 同款记档）。判读 = 丛簇密度观感（真比例单株群植是否读为可接受地被毯 vs 需密植才
// 成毯——观感差异记档非缺陷判据）。freezeTime + console 双 dump + stats/log。
// 环境要求：dev server localhost:5173 + CDP 9333；stdout → density-stdout.json。
import { writeFileSync } from 'node:fs';

const OUT = 'docs/acceptance/t015/015.10';
// spacing = Stage LEVELS_DEFAULT_SPACING（源码常量）；distance = clamp(spacing×1.4, 1.0, 1.5)
const MEMBERS = [
  { sp: 'iris', spacing: 1.0, d: 1.4 },
  { sp: 'hemerocallis', spacing: 1.2, d: 1.5 },
  { sp: 'ophiopogon', spacing: 0.6, d: 1.0 },
  { sp: 'hosta', spacing: 1.1, d: 1.5 },
  { sp: 'zephyranthes', spacing: 0.5, d: 1.0 },
  { sp: 'hylotelephium', spacing: 0.7, d: 1.0 },
  { sp: 'miscanthus', spacing: 2.0, d: 1.5 },
  { sp: 'coreopsis', spacing: 0.8, d: 1.1 },
  { sp: 'cosmos', spacing: 0.95, d: 1.3 },
];

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await evalJs(`
    (function () {
      window.__t01510logd1 = [];
      const push = (kind) => (...args) => window.__t01510logd1.push(kind + ':' + args.map(String).join(' '));
      window.__t01510d1Err = console.error; window.__t01510d1Warn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  for (const m of MEMBERS) {
    for (let i = 0; i < 40 && (await evalJs(`typeof window.__${m.sp}`)) !== 'object'; i++) await sleep(500);
  }
  const canary = await evalJs('(function(){ return { window: [window.innerWidth, window.innerHeight], dpr: window.devicePixelRatio }; })()');

  await evalJs('window.__tree3aPerf.setSunShadow(true)');
  await evalJs('window.__tree3aPerf.freezeTime(3.5)');

  const log = { canary, pose: { azimuthDeg: 35, elevationDeg: 12, distanceRule: 'clamp(spacing×1.4, 1.0, 1.5)——任务书 1-1.5m 带内', view: '各员自 Stage view（共享相机视心高各员口径）' }, members: {} };
  for (const m of MEMBERS) {
    await evalJs(`window.__tree3aPerf.place({ count: 3, assetId: 'asset_herb_${m.sp}', spacing: ${m.spacing} })`);
    await sleep(900);
    await evalJs(`window.__${m.sp}.view({ distance: ${m.d}, azimuthDeg: 35, elevationDeg: 12 })`);
    await sleep(900);
    await screenshot(`${OUT}/density-${m.sp}.png`);
    log.members[m.sp] = {
      spacing: m.spacing, distance: m.d,
      cluster: '2×2 缺一 3 株簇（place 网格公式：columns=2, rows=2）',
      stats: await evalJs('window.__tree3aPerf.stats()'),
    };
    await evalJs('window.__tree3aPerf.clear()');
    await sleep(300);
  }

  log.consoleNoise = await evalJs('(function(){ console.error = window.__t01510d1Err; console.warn = window.__t01510d1Warn; return window.__t01510logd1 })()');
  writeFileSync(`${OUT}/density-log.json`, JSON.stringify(log, null, 1));
  writeFileSync(`${OUT}/console-error.d1.txt`, log.consoleNoise.filter((l) => l.startsWith('error:')).join('\n') + (log.consoleNoise.some((l) => l.startsWith('error:')) ? '\n' : ''));
  writeFileSync(`${OUT}/console-warn.d1.txt`, log.consoleNoise.filter((l) => l.startsWith('warn:')).join('\n') + (log.consoleNoise.some((l) => l.startsWith('warn:')) ? '\n' : ''));
  return { canary, members: Object.keys(log.members).length, consoleNoise: log.consoleNoise.length };
};
