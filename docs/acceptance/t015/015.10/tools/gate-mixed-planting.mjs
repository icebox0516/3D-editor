// T015.10 族门 ④ Stage 网格混植检视（spine §5 / D46 七件套之四——检视口径非性能口径）：
// **T014.13 gate-mixed-planting.mjs 结构逐字派生（自读源码保同构——__tree3aPerf.place
// 产品放置路径 round-robin 组装机制）**——差异记档：
// ① 成员 12 灌木 → 9 草本（族谱序 iris/hemerocallis/ophiopogon/hosta/zephyranthes/
//    hylotelephium/miscanthus/coreopsis/cosmos，default 身份卡）+ 邻居参照沿用阔叶×2
//    camphor/celtis + 针叶×2 cedrus/metasequoia（与 014.13 同四参照——跨族比例锚不变）；
// ② spacing 6 → 2（草本体量降距：misc 最大丛宽 1.58m 防交叠——任务书口径；参照乔灌
//    冠 6–9m 在 2m 网格显著交叠 = 检视口径记档不隐瞒〔014.13 spacing 6 略交叠先例的同
//    款记档，密度差由混植读向「草本显著矮于乔灌」承重〕）；
// ③ 双距 24/46 → 12/24（spacing 2 extent 10m 同比例降距——草本体量 ~1/3 于灌木）。
// count 26 = 13 成员 × 2 轮（全成员 ≥2 次入镜）；freezeTime + console 捕获 + 双 dump。
// **机位记档偏差（首跑实证修正）**：014.13 同款 tree3aPerf.view（az35/el12、视心高
// 3.6）在草本混植构图下结构性失败——2m 网格 × 6–9m 乔冠成墙，草本全被遮蔽
//（首跑帧读向 0 丛可辨，证据存 frames/mixed-planting-*-treepose-evidence.png）；
// 改用草本视心高机位（window.__miscanthus.view——共享相机、目标 (0,0.8,0)）
// az35/el8 双距同档重拍，帧读向可行（12m：6–10 丛可辨 + 比例读向成立；24m：
// 远株分级保留）。距离 12/24 仍为任务书口径，仅 pose 自主。
// 本件新增（族门口径）：**每株 asset/seed/dc/tri 逐株探针**——place({count:1, assetId,
// seedBase:1+i}) 单株原点同机位（12m/24m 双距）stats() 减空场基线 = 该株 draw call /
// 三角形贡献；与混植网格帧同种子同变体（seed=1+i、applyAssetVariants 同参）逐位同源。
// 记档偏差：探针株在原点（=网格中心距），网格边缘株实际相机距 ±~7m → LOD 选档可能
// 偏离边缘株（herb 档位切距近距带，12/24m 远端大概率同档；帧级 LOD 真值另由帧
// distribution() 快照佐证）。
// 环境要求：dev server localhost:5173 + CDP 9333；stdout → mixed-planting-stdout.json。
import { writeFileSync } from 'node:fs';

const OUT = 'docs/acceptance/t015/015.10';
const ASSET_IDS = [
  'asset_herb_iris', 'asset_herb_hemerocallis', 'asset_herb_ophiopogon', 'asset_herb_hosta',
  'asset_herb_zephyranthes', 'asset_herb_hylotelephium', 'asset_herb_miscanthus',
  'asset_herb_coreopsis', 'asset_herb_cosmos',
  'asset_tree_camphor', 'asset_tree_celtis', 'asset_tree_cedrus', 'asset_tree_metasequoia',
];
const COUNT = 26; // 13 成员 × 2 轮 round-robin
const SPACING = 2;
const SEED_BASE = 1; // place 缺省；对象 i 的 seed = seedBase + i
const DISTANCES = [12, 24];
// 草本视心高机位（misc Stage view 共享相机——target (0, 0.8, 0)；树参照仍全高入帧上半）
const POSE = (d) => `window.__miscanthus.view({ distance: ${d}, azimuthDeg: 35, elevationDeg: 8 })`;

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await evalJs(`
    (function () {
      window.__t01510logm = [];
      const push = (kind) => (...args) => window.__t01510logm.push(kind + ':' + args.map(String).join(' '));
      window.__t01510mErr = console.error; window.__t01510mWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  // 句柄就位（共享 headless Chrome——会话首跑金丝雀记录；__miscanthus = 草本视心高机位依赖）
  for (let i = 0; i < 40 && (await evalJs('typeof window.__tree3aPerf')) !== 'object'; i++) await sleep(500);
  for (let i = 0; i < 40 && (await evalJs('typeof window.__miscanthus')) !== 'object'; i++) await sleep(500);
  const canary = await evalJs(`(function () {
    const canvases = [...document.querySelectorAll('canvas')].map((c) => ({ w: c.clientWidth, h: c.clientHeight }));
    const main = canvases.slice().sort((a, b) => b.w * b.h - a.w * a.h)[0] || null;
    return { window: [window.innerWidth, window.innerHeight], dpr: window.devicePixelRatio, main };
  })()`);

  const log = {
    canary,
    assembly: { assetIds: ASSET_IDS, count: COUNT, spacing: SPACING, seedBase: SEED_BASE, preset: 'default' },
    pose: { convention: '草本视心高机位（window.__miscanthus.view 共享相机：target (0,0.8,0)、az35/el8）——014.13 同款 tree3aPerf.view（el12/视心 3.6）首跑结构性失败（乔冠墙遮蔽草本 0 丛可辨），证据 frames/mixed-planting-*-treepose-evidence.png；距离 12/24 任务书口径不变', distances: DISTANCES },
    probeConvention: 'place({count:1, assetId, seedBase:1+i}) 单株原点同机位减空场基线（与网格株同 asset/seed/变体；原点=网格中心距，边缘株 LOD 偏差记档见脚本头注）',
    frames: {},
    plants: [],
    consoleNoise: null,
  };

  await evalJs('window.__tree3aPerf.setSunShadow(true)');

  // ── 混植网格双距帧 ──
  await evalJs(`window.__tree3aPerf.place({
    count: ${COUNT},
    assetIds: ${JSON.stringify(ASSET_IDS)},
    spacing: ${SPACING}
  })`);
  await sleep(900);
  await evalJs('window.__tree3aPerf.freezeTime(3.5)');

  for (const d of DISTANCES) {
    await evalJs(POSE(d));
    await sleep(900);
    await screenshot(`${OUT}/mixed-planting-${d}m.png`);
    log.frames[d] = {
      stats: await evalJs('window.__tree3aPerf.stats()'),
      distribution: await evalJs('window.__tree3aPerf.distribution()'),
    };
  }
  await evalJs('window.__tree3aPerf.clear()');

  // ── 每株 asset/seed/dc/tri 逐株探针（双距）──
  // 网格位置（place 源码公式镜像：columns=ceil(√26)=6, rows=ceil(26/6)=5，居中原点）
  const columns = Math.ceil(Math.sqrt(COUNT));
  const rows = Math.ceil(COUNT / columns);
  const plants = [];
  for (let i = 0; i < COUNT; i++) {
    plants.push({
      i,
      asset: ASSET_IDS[i % ASSET_IDS.length],
      seed: SEED_BASE + i,
      x: +(((i % columns) - (columns - 1) / 2) * SPACING).toFixed(2),
      z: +((Math.floor(i / columns) - (rows - 1) / 2) * SPACING).toFixed(2),
      dc: {}, tri: {},
    });
  }
  for (const d of DISTANCES) {
    await evalJs('window.__tree3aPerf.clear()'); // 上一距档探针尾株防泄漏（place 只在下次放置时自动清——基线前显式清）
    await evalJs(POSE(d));
    await sleep(900);
    const base = await evalJs('window.__tree3aPerf.stats()'); // clear 后空场基线（地面/环境恒定项）
    log.frames[d].probeBaseline = base;
    for (const p of plants) {
      await evalJs(`window.__tree3aPerf.place({ count: 1, assetId: '${p.asset}', seedBase: ${p.seed} })`);
      await sleep(1000); // 淡入过渡（dual-submit 中间态）settling 后再采样
      const s = await evalJs('window.__tree3aPerf.stats()');
      p.dc[d] = s.drawCalls - base.drawCalls;
      p.tri[d] = s.triangles - base.triangles;
    }
  }
  await evalJs('window.__tree3aPerf.clear()');
  log.plants = plants;

  log.consoleNoise = await evalJs('(function(){ console.error = window.__t01510mErr; console.warn = window.__t01510mWarn; return window.__t01510logm })()');

  // 产物即时落盘
  writeFileSync(`${OUT}/mixed-planting-log.json`, JSON.stringify(log, null, 1));
  writeFileSync(`${OUT}/console-error.mixed.txt`, log.consoleNoise.filter((l) => l.startsWith('error:')).join('\n') + (log.consoleNoise.some((l) => l.startsWith('error:')) ? '\n' : ''));
  writeFileSync(`${OUT}/console-warn.mixed.txt`, log.consoleNoise.filter((l) => l.startsWith('warn:')).join('\n') + (log.consoleNoise.some((l) => l.startsWith('warn:')) ? '\n' : ''));
  return { canary, frames: { 12: log.frames[12].stats, 24: log.frames[24].stats }, plants: plants.length, consoleNoise: log.consoleNoise.length };
};
