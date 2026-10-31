// T026.5 件④ 混植判读（gate-mixed 主场景 + layered 分层帧）：
// 1) 帧对差分（vs 同机位空景）→ 前景掩码行占用 → 分层带量化（前景人物带 ∥ 中景车流 ∥ 背景树冠线）；
// 2) 掩码连通域粗分簇 → 每簇 bbox（高 px / 底行）——底行对齐 = 接地读向（同 z 带对象底行一致性）；
// 3) 尺度带对账：已知布局下逐簇「高 px ↔ spec 高 m」距离归一比值带（人 1.68 锚 vs 车/树/设施）。
// PNG 解码器与 _probe.mjs 同源（自包含）。
import { readFileSync, writeFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

function decodePng(buf) {
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error('not png');
  let pos = 8, width = 0, height = 0, colorType = 0, idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') { width = data.readUInt32BE(0); height = data.readUInt32BE(4); if (data[8] !== 8 || (data[9] !== 2 && data[9] !== 6)) throw new Error('unsupported'); colorType = data[9]; }
    else if (type === 'IDAT') idat.push(data);
    else if (type === 'IEND') break;
    pos += 12 + len;
  }
  const bpp = colorType === 2 ? 3 : 4;
  const raw = inflateSync(Buffer.concat(idat));
  const stride = width * bpp;
  const out = Buffer.alloc(height * stride);
  for (let y = 0; y < height; y++) {
    const f = raw[y * (stride + 1)];
    const rowStart = y * (stride + 1) + 1;
    for (let x = 0; x < stride; x++) {
      const i = rowStart + x;
      const a = x >= bpp ? out[y * stride + x - bpp] : 0;
      const b = y > 0 ? out[(y - 1) * stride + x] : 0;
      const c = y > 0 && x >= bpp ? out[(y - 1) * stride + x - bpp] : 0;
      let v = raw[i];
      if (f === 1) v = (v + a) & 0xff; else if (f === 2) v = (v + b) & 0xff;
      else if (f === 3) v = (v + ((a + b) >> 1)) & 0xff;
      else if (f === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v = (v + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c)) & 0xff; }
      out[y * stride + x] = v;
    }
  }
  return { width, height, get: (x, y) => [out[y * stride + x * bpp], out[y * stride + x * bpp + 1], out[y * stride + x * bpp + 2]] };
}

// 主视口窗（金丝雀 1292×932 @ x 308-1600 / y 66-998——026.3/026.4 实测同位）
const CX0 = 308, CX1 = 1600, CY0 = 66, CY1 = 998;

const diffMask = (img, base, thr = 18) => {
  const mask = [];
  let fg = 0;
  for (let y = CY0; y <= CY1; y++) {
    const row = new Uint8Array(CX1 - CX0 + 1);
    for (let x = CX0; x <= CX1; x++) {
      const [r1, g1, b1] = img.get(x, y), [r2, g2, b2] = base.get(x, y);
      if (Math.abs(r1 - r2) > thr || Math.abs(g1 - g2) > thr || Math.abs(b1 - b2) > thr) { row[x - CX0] = 1; fg++; }
    }
    mask.push(row);
  }
  return { mask, fg, w: CX1 - CX0 + 1, h: CY1 - CY0 + 1 };
};

// 行占用 → 带（连续行段，占用 ≥ minRow 判在带；段间隙 ≥ gap 断带）
const rowBands = (d, minRow = 3, gap = 12) => {
  const occ = d.mask.map((r) => r.reduce((a, b) => a + b, 0));
  const bands = [];
  let cur = null;
  for (let i = 0; i < occ.length; i++) {
    const y = CY0 + i;
    if (occ[i] >= minRow) { if (!cur) cur = { y0: y, y1: y, peak: occ[i] }; else { cur.y1 = y; cur.peak = Math.max(cur.peak, occ[i]); } }
    else if (cur && y - cur.y1 >= gap) { bands.push(cur); cur = null; }
  }
  if (cur) bands.push(cur);
  return bands.map((b) => ({ ...b, rows: b.y1 - b.y0 + 1 }));
};

// 掩码连通域（4 邻接，粗粒度——按 4px 降采样网格扫描后回原坐标）
const components = (d, step = 4) => {
  const gw = Math.ceil(d.w / step), gh = Math.ceil(d.h / step);
  const grid = new Uint8Array(gw * gh);
  for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
    let hit = 0;
    for (let y = gy * step; y < Math.min((gy + 1) * step, d.h) && !hit; y++) for (let x = gx * step; x < Math.min((gx + 1) * step, d.w); x++) if (d.mask[y][x]) { hit = 1; break; }
    grid[gy * gw + gx] = hit;
  }
  const seen = new Uint8Array(gw * gh);
  const comps = [];
  for (let s = 0; s < grid.length; s++) {
    if (!grid[s] || seen[s]) continue;
    const stack = [s]; seen[s] = 1;
    let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1, n = 0;
    while (stack.length) {
      const c = stack.pop(); n++;
      const cx = c % gw, cy = (c / gw) | 0;
      if (cx < x0) x0 = cx; if (cx > x1) x1 = cx;
      if (cy < y0) y0 = cy; if (cy > y1) y1 = cy;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx, ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= gw || ny >= gh) continue;
        const ni = ny * gw + nx;
        if (grid[ni] && !seen[ni]) { seen[ni] = 1; stack.push(ni); }
      }
    }
    comps.push({ x0: CX0 + x0 * step, x1: CX0 + (x1 + 1) * step - 1, y0: CY0 + y0 * step, y1: CY0 + (y1 + 1) * step - 1, cells: n, wpx: (x1 - x0 + 1) * step, hpx: (y1 - y0 + 1) * step });
  }
  return comps.sort((a, b) => b.cells - a.cells);
};

const pair = (framePath, basePath) => {
  const img = decodePng(readFileSync(framePath));
  const base = decodePng(readFileSync(basePath));
  const d = diffMask(img, base);
  return { d, img, base, bands: rowBands(d), comps: components(d) };
};

const OUT = 'docs/acceptance/t026/026.5';
const result = {};

// ── 分层帧 az35（30m）三带量化 ──────────────────────────────────────────────────
{
  const r = pair(`${OUT}/frames/gate-mixed-layered-az35.png`, `${OUT}/frames/_measure/gate-mixed-layered-empty-az35.png`);
  result.layeredAz35 = {
    fgPx: r.d.fg,
    rowBands: r.bands,
    topComps: r.comps.slice(0, 24).map((c) => ({ bbox: [c.x0, c.y0, c.x1, c.y1], w: c.wpx, h: c.hpx, cells: c.cells })),
  };
}
// ── 分层帧 near（15m az35）尺度细读 ─────────────────────────────────────────────
{
  const r = pair(`${OUT}/frames/gate-mixed-layered-near.png`, `${OUT}/frames/_measure/gate-mixed-layered-empty-near.png`);
  result.layeredNear = {
    fgPx: r.d.fg,
    rowBands: r.bands,
    topComps: r.comps.slice(0, 24).map((c) => ({ bbox: [c.x0, c.y0, c.x1, c.y1], w: c.wpx, h: c.hpx, cells: c.cells })),
  };
}
// ── 主场景 far-az35 群像（26 对象混植群像）──
{
  const r = pair(`${OUT}/frames/gate-mixed-main-far-az35.png`, `${OUT}/frames/_measure/gate-mixed-empty-far-az35.png`);
  result.mainFarAz35 = { fgPx: r.d.fg, rowBands: r.bands, compCount: r.comps.length, topComps: r.comps.slice(0, 12).map((c) => ({ bbox: [c.x0, c.y0, c.x1, c.y1], h: c.hpx, cells: c.cells })) };
}
// ── rack-zoom（联动同场读向）──
{
  const r = pair(`${OUT}/frames/gate-mixed-layered-rack-zoom.png`, `${OUT}/frames/_measure/gate-mixed-layered-empty-rack-zoom.png`);
  result.rackZoom = { fgPx: r.d.fg, rowBands: r.bands, topComps: r.comps.slice(0, 10).map((c) => ({ bbox: [c.x0, c.y0, c.x1, c.y1], w: c.wpx, h: c.hpx, cells: c.cells })) };
}

writeFileSync(`${OUT}/gate-mixed-analysis.json`, JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
