// T027.7 族门 件③ _contact 六入口 Contact Sheet（027.6 verify-main.mjs 批 B 手法
// + 027.5 step4-batch contact-sheet 派生——每入口一帧 6 槽 default 卡逐槽可辨）：
//   每入口：扫描 seedBase 使连续 6 seed 经 shapeSlotOf(seed,6) 恰覆盖 0–5 全槽
//   （槽全覆盖——逐槽可辨判读面）；count:6 → 3×2 网格 jitter:false 恒等姿态；
//   同机位协议 az35/el30 + freezeTime(25)（027.6 contact sheet 同源），档距按
//   体量适配（六资产 40× 体量差——_scale 三档手法；档内同源）。
//   每资产先拍同距 o-empty 空参照帧（问二空参照 diff 基准——逐资产同机位同距）。
//   产出：frames/_contact/contact-<id>.png ×6 + o-empty-<id>.png ×6 +
//   contact-sheet-6entries.png（3×2 总拼——gate-abc-png.mjs composeGrid）。
// 环境要求：dev server localhost:5274 + CDP 9340。
import { writeFileSync, mkdirSync } from 'node:fs';
import { readFileSync } from 'node:fs';
import { cropCanvas, composeGrid, writePng, decodePng } from './gate-abc-png.mjs';

const ROOT = process.cwd().replace(/\\/g, '/').replace(/\/docs\/acceptance\/t027\/027.7\/tools$/, '');
const OUT = ROOT + '/docs/acceptance/t027/027.7';
const FRAME_DIR = OUT + '/frames/_contact';

// 档距/间距按体量适配（az35/el30 全档一致——同机位协议；dist 参照 _scale 档）
const ENTRIES = [
  { id: 'asset_garden_rock', dist: 22, spacing: 5.5 },
  { id: 'asset_tree_stump', dist: 7, spacing: 1.6 },
  { id: 'asset_field_rock', dist: 8, spacing: 2.0 },
  { id: 'asset_deadwood', dist: 20, spacing: 4.5 },
  { id: 'asset_stepping_stone', dist: 11, spacing: 2.6 },
  { id: 'asset_rockery', dist: 32, spacing: 7.0 },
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
    window.__t0277ContactLog = [];
    const push = (k) => (...a) => window.__t0277ContactLog.push(k + ':' + a.map(String).join(' '));
    window.__t0277ContactOrigE = console.error; window.__t0277ContactOrigW = console.warn;
    console.error = push('error'); console.warn = push('warn');
  })()`, { awaitPromise: false });

  const canary = await evalJs(`(() => {
    const main = [...document.querySelectorAll('canvas')].sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * b.clientHeight)[0];
    const r = main.getBoundingClientRect();
    return { client: [main.clientWidth, main.clientHeight], rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }, inner: [innerWidth, innerHeight], dpr: window.devicePixelRatio };
  })()`);

  // 每资产扫描槽全覆盖 seedBase（连续 6 seed 恰映射 0–5 各一）
  const slotMap = await evalJs(`
    (async () => {
      const sf = await import('/src/domain/assets/shapeFamily.ts');
      const out = {};
      for (const id of ${JSON.stringify(ENTRIES.map((e) => e.id))}) {
        let base = null;
        for (let b = 1; b < 20000; b++) {
          const seen = new Set();
          for (let i = 0; i < 6; i++) seen.add(sf.shapeSlotOf(b + i, 6));
          if (seen.size === 6) { base = b; break; }
        }
        out[id] = { seedBase: base, slots: [...Array(6)].map((_, i) => sf.shapeSlotOf(base + i, 6)) };
      }
      return out;
    })()
  `);

  mkdirSync(FRAME_DIR, { recursive: true });
  const frames = [];
  for (const e of ENTRIES) {
    await evalJs(`window.__tree3aPerf.view({ distance: ${e.dist}, azimuthDeg: 35, elevationDeg: 30 })`);
    await evalJs('window.__tree3aPerf.freezeTime(25)');
    await sleep(600);
    await screenshot(`${FRAME_DIR}/o-empty-${e.id}.png`);
    const placed = await evalJs(`window.__tree3aPerf.place({ assetId: '${e.id}', count: 6, seedBase: ${slotMap[e.id].seedBase}, spacing: ${e.spacing}, jitter: false })`);
    await sleep(2500); // 程序化几何异步编译
    await screenshot(`${FRAME_DIR}/contact-${e.id}.png`);
    const st = await evalJs('window.__tree3aPerf.stats()');
    await evalJs('window.__tree3aPerf.clear()');
    await sleep(300);
    frames.push({ id: e.id, dist: e.dist, spacing: e.spacing, seedBase: slotMap[e.id].seedBase, slotOrder: slotMap[e.id].slots, placed, stats: st });
  }

  const consoleLog = await evalJs('(function(){ console.error = window.__t0277ContactOrigE; console.warn = window.__t0277ContactOrigW; return window.__t0277ContactLog })()');

  // ── 3×2 总拼（canvas 窗裁剪——canary rect 同款）──
  const cells = ENTRIES.map((e) => {
    const img = decodePng(readFileSync(`${FRAME_DIR}/contact-${e.id}.png`));
    return cropCanvas(img, canary.rect);
  });
  // 等大缩至半幅（3 列 × 2 行——全宽 ≈1920 内）
  const targetW = 620, targetH = Math.round(620 * canary.rect.h / canary.rect.w);
  const scaled = cells.map((c) => {
    const rgb = Buffer.alloc(targetW * targetH * 3);
    for (let y = 0; y < targetH; y++) {
      const sy = Math.min(c.h - 1, Math.round(y * c.h / targetH));
      for (let x = 0; x < targetW; x++) {
        const sx = Math.min(c.w - 1, Math.round(x * c.w / targetW));
        const [r, g, b] = c.get(sx, sy);
        const i = (y * targetW + x) * 3;
        rgb[i] = r; rgb[i + 1] = g; rgb[i + 2] = b;
      }
    }
    return { w: targetW, h: targetH, get: (x, y) => [rgb[(y * targetW + x) * 3], rgb[(y * targetW + x) * 3 + 1], rgb[(y * targetW + x) * 3 + 2]] };
  });
  const sheet = composeGrid(scaled, 3);
  writePng(`${FRAME_DIR}/contact-sheet-6entries.png`, sheet);

  const result = { canary, frames, sheet: { file: 'frames/_contact/contact-sheet-6entries.png', cols: 3, rows: 2, cell: [targetW, targetH] }, consoleLog };
  writeFileSync(OUT + '/gate-abc-contact.result.json', JSON.stringify(result, null, 2));
  return { canary, frames: frames.map((f) => ({ id: f.id, dist: f.dist, seedBase: f.seedBase, slotOrder: f.slotOrder, placed: f.placed, objects: f.stats.objects })), sheet: result.sheet, consoleLog };
};
