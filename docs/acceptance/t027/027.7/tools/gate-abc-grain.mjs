// T027.7 族门 件③ _grain 石面四键近距横照 + 木质直复用一致对比（任务书 family-
// specific①「石材质感横向」采集面）：
//   石面四键（同光照近机位读向互异判读面——主代理终审）：
//     rock-grain      → garden_rock default slot0（风化粗面·竖向侵蚀槽）
//     pebble-smooth   → field_rock  default slot2（大水冲石圆槽·河磨光滑零方向槽）
//     stepping-grain  → stepping_stone default slot0（剁斧麻点·极坐标顶面帧）
//     rockery-grain   → rockery default slot0（矿物斑 + rim 线勾缝·缝场帧）
//   木质直复用一致（stump-bark 于 tree_stump vs deadwood 同帧对比——域内跨资产
//   直复用首例的族级横照）：tree_stump default slot0 ∥ deadwood default slot0。
//   全帧 az35 同方位协议 + freezeTime(25)（el 按件形适配：立石 12° / 扁件 25°），
//   单实例 count:1 + 槽路由 seed 扫描（shapeSlotOf(base,6)=targetSlot）+ jitter:false。
//   产出：frames/_grain/grain-*.png ×4 + wood-*.png ×2 + grain-4keys-sheet.png +
//   wood-bark-pair.png + gate-abc-grain.result.json。
// 环境要求：dev server localhost:5274 + CDP 9340。
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { cropCanvas, composeGrid, writePng, decodePng } from './gate-abc-png.mjs';

const ROOT = process.cwd().replace(/\\/g, '/').replace(/\/docs\/acceptance\/t027\/027.7\/tools$/, '');
const OUT = ROOT + '/docs/acceptance/t027/027.7';
const FRAME_DIR = OUT + '/frames/_grain';

// 帧清单：slot = 目标槽（seed 扫描使 shapeSlotOf(base,6)=slot）；el 按件形适配
const SHOTS = [
  { key: 'rock-grain_garden_rock', id: 'asset_garden_rock', slot: 0, preset: 'default', dist: 5, el: 12, label: 'rock-grain 置石粗面（竖向侵蚀槽）' },
  { key: 'pebble-smooth_field_rock', id: 'asset_field_rock', slot: 2, preset: 'default', dist: 2.2, el: 12, label: 'pebble-smooth 大水冲石圆槽（河磨光滑零方向槽）' },
  { key: 'stepping-grain_stepping_stone', id: 'asset_stepping_stone', slot: 0, preset: 'default', dist: 2.5, el: 25, label: 'stepping-grain 汀步踏面（剁斧麻点·极坐标顶面帧）' },
  { key: 'rockery-grain_rockery', id: 'asset_rockery', slot: 0, preset: 'default', dist: 7, el: 12, label: 'rockery-grain 假山黄石（矿物斑+rim 勾缝·缝场帧）' },
  { key: 'stump-bark_tree_stump', id: 'asset_tree_stump', slot: 0, preset: 'default', dist: 1.6, el: 10, label: 'stump-bark 树桩新鲜皮（camphor 纵裂）' },
  { key: 'stump-bark_deadwood', id: 'asset_deadwood', slot: 0, preset: 'default', dist: 3.2, el: 10, label: 'stump-bark 倒木直复用（域内跨资产首例）' },
];

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5274');
  await setViewport(1920, 1080);
  for (let i = 0; i < 30; i++) {
    const ok = await evalJs('typeof window.__tree3aPerf !== "undefined"');
    if (ok) break;
    await sleep(1000);
  }

  await evalJs(`(() => {
    window.__t0277GrainLog = [];
    const push = (k) => (...a) => window.__t0277GrainLog.push(k + ':' + a.map(String).join(' '));
    window.__t0277GrainOrigE = console.error; window.__t0277GrainOrigW = console.warn;
    console.error = push('error'); console.warn = push('warn');
  })()`, { awaitPromise: false });

  const canary = await evalJs(`(() => {
    const main = [...document.querySelectorAll('canvas')].sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * b.clientHeight)[0];
    const r = main.getBoundingClientRect();
    return { client: [main.clientWidth, main.clientHeight], rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }, inner: [innerWidth, innerHeight], dpr: window.devicePixelRatio };
  })()`);

  // 槽路由 seed 扫描（shapeSlotOf(base,6)=targetSlot 的最小 base）
  const seedMap = await evalJs(`
    (async () => {
      const sf = await import('/src/domain/assets/shapeFamily.ts');
      const shots = ${JSON.stringify(SHOTS.map((s) => ({ key: s.key, id: s.id, slot: s.slot })))};
      const out = {};
      for (const s of shots) {
        let base = null;
        for (let b = 1; b < 20000; b++) {
          if (sf.shapeSlotOf(b, 6) === s.slot) { base = b; break; }
        }
        out[s.key] = { seedBase: base, slot: sf.shapeSlotOf(base, 6) };
      }
      return out;
    })()
  `);

  mkdirSync(FRAME_DIR, { recursive: true });
  const frames = [];
  for (const s of SHOTS) {
    await evalJs(`window.__tree3aPerf.view({ distance: ${s.dist}, azimuthDeg: 35, elevationDeg: ${s.el} })`);
    await evalJs('window.__tree3aPerf.freezeTime(25)');
    await sleep(600);
    const placed = await evalJs(`window.__tree3aPerf.place({ assetId: '${s.id}', count: 1, seedBase: ${seedMap[s.key].seedBase}, preset: '${s.preset}', jitter: false })`);
    await sleep(2200);
    const file = `${FRAME_DIR}/${s.key}.png`;
    await screenshot(file);
    const st = await evalJs('window.__tree3aPerf.stats()');
    await evalJs('window.__tree3aPerf.clear()');
    await sleep(300);
    frames.push({ ...s, seedBase: seedMap[s.key].seedBase, placed, stats: st, file: file.replace(OUT + '/', '') });
  }

  const consoleLog = await evalJs('(function(){ console.error = window.__t0277GrainOrigE; console.warn = window.__t0277GrainOrigW; return window.__t0277GrainLog })()');

  // ── 拼图：石面四键 2×2 + 木质对比 2×1 ──
  const cellOf = (key, w = 620) => {
    const img = decodePng(readFileSync(`${FRAME_DIR}/${key}.png`));
    const c = cropCanvas(img, canary.rect);
    const h = Math.round(w * c.h / c.w);
    const rgb = Buffer.alloc(w * h * 3);
    for (let y = 0; y < h; y++) {
      const sy = Math.min(c.h - 1, Math.round(y * c.h / h));
      for (let x = 0; x < w; x++) {
        const sx = Math.min(c.w - 1, Math.round(x * c.w / w));
        const [r, g, b] = c.get(sx, sy);
        const i = (y * w + x) * 3;
        rgb[i] = r; rgb[i + 1] = g; rgb[i + 2] = b;
      }
    }
    return { w, h, get: (x, y) => [rgb[(y * w + x) * 3], rgb[(y * w + x) * 3 + 1], rgb[(y * w + x) * 3 + 2]] };
  };
  const stoneCells = SHOTS.slice(0, 4).map((s) => cellOf(s.key));
  writePng(`${FRAME_DIR}/grain-4keys-sheet.png`, composeGrid(stoneCells, 2));
  const woodCells = SHOTS.slice(4).map((s) => cellOf(s.key, 880));
  writePng(`${FRAME_DIR}/wood-bark-pair.png`, composeGrid(woodCells, 2));

  const result = { canary, frames, sheets: ['frames/_grain/grain-4keys-sheet.png', 'frames/_grain/wood-bark-pair.png'], consoleLog };
  writeFileSync(OUT + '/gate-abc-grain.result.json', JSON.stringify(result, null, 2));
  return { canary, frames: frames.map((f) => ({ key: f.key, id: f.id, slot: f.slot, preset: f.preset, dist: f.dist, el: f.el, seedBase: f.seedBase, placed: f.placed, objects: f.stats.objects, file: f.file })), consoleLog };
};
