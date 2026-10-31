// T026.5 人车族门 件④ 混植检视 · 主场景（family-specific② 承重）：
// 人（standing×2 槽 + worker×2 槽）+ 五车（sedan/suv/shuttle/truck/bicycle 各 1 槽）+
// 树（香樟 asset_tree_camphor）+ 设施（asset_streetlamp + asset_parkbench + asset_bike_rack）
// 同场——place() 多资产 round-robin（015.10 混植同法；13 槽 × count 26 = 每槽 2 株）。
// 双距（近 15m / 远 30m）× az35/az90 固定机位帧（不按 Home——近/远距差承重，015.10 同法）
// + az35 Home 全景收口帧（026.4 scale-context 同款）。
// O-5 记档：place() 网格 columns=ceil(√N) 单排横照不可达（026.4 在档）——本场景为群像
// 网格检视口径（az35 群像 + az90 侧向），受控排布分层帧另由 gate-mixed-layered.mjs
// openScene 模板链承证（026.4 _racklink.mjs 先例）。
// 空景参考帧：每机位 clear 后同相机补拍（差分掩码判读接地/悬浮疑点备用——疑点触发才细查）。
// console 收集器装于导航后；金丝雀主 canvas ≈1292×932 才可信。
import { writeFileSync } from 'node:fs';

const OUT = 'docs/acceptance/t026/026.5';
const PORT = 'http://localhost:5272';

// 13 槽 round-robin（人物槽重复 = standing/worker 各 ×2 槽 → count 26 时各 4 实例）
const ASSET_IDS = [
  'asset_people_standing', 'asset_people_worker',
  'asset_people_standing', 'asset_people_worker',
  'asset_sedan', 'asset_suv', 'asset_shuttle', 'asset_truck', 'asset_bicycle',
  'asset_tree_camphor', 'asset_streetlamp', 'asset_parkbench', 'asset_bike_rack',
];
const COUNT = 26;
const SPACING = 5; // 026.4 bicycle-scale-context 同档（spacing 8 经 Home 全景拟合后过远不可判读教训）
const POSES = [
  { distance: 15, azimuthDeg: 35, elevationDeg: 12, tag: 'near-az35' },
  { distance: 15, azimuthDeg: 90, elevationDeg: 12, tag: 'near-az90' },
  { distance: 30, azimuthDeg: 35, elevationDeg: 12, tag: 'far-az35' },
  { distance: 30, azimuthDeg: 90, elevationDeg: 12, tag: 'far-az90' },
];

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate(PORT);
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`(() => {
    window.__t02605mConsole = [];
    const push = (level) => (...a) => window.__t02605mConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  // 句柄就位 + 金丝雀
  for (let i = 0; i < 50 && (await evalJs('typeof window.__tree3aPerf')) !== 'object'; i++) await sleep(500);
  const canary = await evalJs(`(() => {
    const c = document.querySelector('canvas');
    return { cw: c.clientWidth, ch: c.clientHeight, iw: innerWidth, ih: innerHeight };
  })()`);

  await evalJs('window.__tree3aPerf.setSunShadow(true)');
  const log = {
    canary,
    assembly: { assetIds: ASSET_IDS, count: COUNT, spacing: SPACING, seedBase: 1, jitter: false, note: '13 槽 round-robin × count 26 = 每槽 2 实例（standing/worker 各 4、五车各 2、香樟/路灯/长椅/车架各 2）' },
    grid: { columns: Math.ceil(Math.sqrt(COUNT)), rows: Math.ceil(COUNT / Math.ceil(Math.sqrt(COUNT))), extentM: [(Math.ceil(Math.sqrt(COUNT)) - 1) * SPACING, (Math.ceil(COUNT / Math.ceil(Math.sqrt(COUNT))) - 1) * SPACING] },
    poses: POSES,
    frames: {},
    consoleNoise: null,
  };

  // ── 空景参考帧（每机位）────────────────────────────────────────────────────────
  await evalJs('window.__tree3aPerf.clear()');
  await evalJs('window.__tree3aPerf.freezeTime(25)');
  for (const p of POSES) {
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(p)})`);
    await sleep(700);
    await screenshot(`${OUT}/frames/_measure/gate-mixed-empty-${p.tag}.png`);
  }

  // ── 混植主场景（place round-robin）→ 四机位帧 + Home 全景 ──────────────────────
  const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetIds: ASSET_IDS, count: COUNT, spacing: SPACING, jitter: false, seedBase: 1 })})`);
  await sleep(900);
  await evalJs('window.__tree3aPerf.freezeTime(25)');
  for (const p of POSES) {
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(p)})`);
    await sleep(900);
    await screenshot(`${OUT}/frames/gate-mixed-main-${p.tag}.png`);
    log.frames[p.tag] = { stats: await evalJs('window.__tree3aPerf.stats()') };
  }
  // Home 全景收口帧（focusAll 保方向重对焦距——026.4 scale-context 同款）
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 30, azimuthDeg: 35, elevationDeg: 12 })})`);
  await sleep(400);
  await evalJs(`document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`);
  await sleep(1200);
  await screenshot(`${OUT}/frames/gate-mixed-main-hero-az35.png`);
  log.frames['hero-az35'] = { stats: await evalJs('window.__tree3aPerf.stats()') };

  log.placed = placed;
  log.consoleNoise = await evalJs('window.__t02605mConsole');
  writeFileSync(`${OUT}/gate-mixed-scene-raw.json`, JSON.stringify(log, null, 2));
  writeFileSync(`${OUT}/console-error.mixed-scene.txt`, log.consoleNoise.filter((l) => l.startsWith('error:')).join('\n') + (log.consoleNoise.some((l) => l.startsWith('error:')) ? '\n' : ''));
  writeFileSync(`${OUT}/console-warn.mixed-scene.txt`, log.consoleNoise.filter((l) => l.startsWith('warn:')).join('\n') + (log.consoleNoise.some((l) => l.startsWith('warn:')) ? '\n' : ''));
  // 保留场景供 gate-mixed-layered 复用同一 tab？——不：clear 后由下一脚本自行装配
  await evalJs('window.__tree3aPerf.clear()');
  return { canary, placed, statsByFrame: Object.fromEntries(Object.entries(log.frames).map(([k, v]) => [k, v.stats])), consoleCount: log.consoleNoise.length };
};
