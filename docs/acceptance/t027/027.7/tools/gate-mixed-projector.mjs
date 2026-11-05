// T027.7 族门件④ 判读支撑：相机投影模型 + 掩码测量（026.5 tools/_projector.mjs 派生
// ——复制改造勿原地改；差异：画布原点/尺寸参数化〔capture 轮运行时 getBoundingClientRect
// 实测写 gate-mixed-canvas.json，026.5 写死 308/66/1292×932 改为读文件防环境漂移〕）。
// 相机口径（__tree3aPerf.view 同源）：fov50 竖直 / 目标 (0,3.6,0) /
// pos = target + d·(cos(el)·cos(az), sin(el), cos(el)·sin(az))——az 自 +X 向 +Z 量。
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

export function decodePng(buf) {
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

/** 画布几何（capture 轮实测落盘 gate-mixed-canvas.json：主 canvas 在 1920×1080 视口内 rect） */
export function loadCanvasGeom(jsonPath) {
  const j = JSON.parse(readFileSync(jsonPath, 'utf8'));
  return { CX0: j.x, CY0: j.y, CW: j.w, CH: j.h };
}

export const FOVV = 50, TARGET = [0, 3.6, 0];

export function camera({ distance: d, azimuthDeg: az, elevationDeg: el }, geom) {
  const { CX0, CY0, CW, CH } = geom;
  const A = az * Math.PI / 180, E = el * Math.PI / 180;
  const pos = [TARGET[0] + d * Math.cos(E) * Math.cos(A), TARGET[1] + d * Math.sin(E), TARGET[2] + d * Math.cos(E) * Math.sin(A)];
  const fwd = [TARGET[0] - pos[0], TARGET[1] - pos[1], TARGET[2] - pos[2]];
  const fl = Math.hypot(...fwd); fwd[0] /= fl; fwd[1] /= fl; fwd[2] /= fl;
  let right = [-fwd[2], 0, fwd[0]];
  const rl = Math.hypot(...right); right = right.map((v) => v / rl);
  const up = [right[1] * fwd[2] - right[2] * fwd[1], right[2] * fwd[0] - right[0] * fwd[2], right[0] * fwd[1] - right[1] * fwd[0]];
  const f = (CH / 2) / Math.tan(FOVV / 2 * Math.PI / 180);
  const cx = CX0 + CW / 2, cy = CY0 + CH / 2;
  const project = (w) => {
    const vx = [w[0] - pos[0], w[1] - pos[1], w[2] - pos[2]];
    const depth = vx[0] * fwd[0] + vx[1] * fwd[1] + vx[2] * fwd[2];
    const sx = vx[0] * right[0] + vx[1] * right[1] + vx[2] * right[2];
    const sy = vx[0] * up[0] + vx[1] * up[1] + vx[2] * up[2];
    return { x: cx + f * sx / depth, y: cy - f * sy / depth, depth, dist: Math.hypot(...vx) };
  };
  return { pos, f, project };
}

/** 帧对差分掩码（主视口窗内 |Δ|>thr 任通道） */
export function buildMask(framePath, basePath, geom, thr = 18) {
  const { CX0, CY0, CW, CH } = geom;
  const img = decodePng(readFileSync(framePath));
  const base = decodePng(readFileSync(basePath));
  const mask = [];
  let fg = 0;
  for (let y = CY0; y < CY0 + CH; y++) {
    const row = new Uint8Array(CW);
    for (let x = CX0; x < CX0 + CW; x++) {
      const [r1, g1, b1] = img.get(x, y), [r2, g2, b2] = base.get(x, y);
      if (Math.abs(r1 - r2) > thr || Math.abs(g1 - g2) > thr || Math.abs(b1 - b2) > thr) { row[x - CX0] = 1; fg++; }
    }
    mask.push(row);
  }
  return { mask, fg, img };
}

/**
 * 对象测量（026.5 件④ 口径原样派生——列中位版）：列窗 [xk±halfWin] × 行窗
 * [predTop−15, predBase+12]；仅收「顶行落在 predTop±(8,12) 带内」的列（剔邻接对象），
 * 对象高 = 合格列 top/bot 中位差；接地 groundOff = 掩码底行 − 预测接地行（≥0 影裙）。
 * 自然小物 minY<0 埋深语义：mesh 底在地下、地面遮挡——可见接触 = 地面线，判据同 026.5。
 */
export function measure(mask, cam, label, wx, wz, specH, geom, halfWin = 26) {
  const { CX0, CY0, CW, CH } = geom;
  const p0 = cam.project([wx, 0, wz]);
  const pT = cam.project([wx, specH, wz]);
  const xk = Math.round(p0.x) - CX0;
  const x0 = Math.max(0, xk - halfWin), x1 = Math.min(CW - 1, xk + halfWin);
  const y0 = Math.max(0, Math.floor(Math.min(pT.y, p0.y) - 15) - CY0);
  const y1 = Math.min(CH - 1, Math.ceil(Math.max(p0.y, pT.y) + 12) - CY0);
  const med = (arr) => { if (!arr.length) return null; const s = [...arr].sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; };
  const tops = [], bots = [];
  for (let x = x0; x <= x1; x++) {
    let top = -1, bot = -1, n = 0;
    for (let y = y0; y <= y1; y++) if (mask[y][x]) { if (top < 0) top = y; bot = y; n++; }
    if (n < 2) continue;
    const topAbs = CY0 + top;
    if (topAbs >= pT.y - 8 && topAbs <= pT.y + 12) { tops.push(topAbs); bots.push(CY0 + bot); }
  }
  const medTop = med(tops), medBot = med(bots);
  const hpx = medTop != null && medBot != null ? medBot - medTop + 1 : 0;
  const predictedHpx = Math.abs(p0.y - pT.y);
  const groundOff = medBot != null ? medBot - p0.y : null;
  const hpxCorr = hpx > 0 && groundOff != null ? Math.max(1, hpx - Math.max(0, groundOff)) : hpx;
  return {
    label, wx, wz, specH, screenXk: Math.round(p0.x), dist: +p0.dist.toFixed(1),
    acceptedCols: tops.length, medTopPx: medTop, medBotPx: medBot, hpx,
    predictedHpx: +predictedHpx.toFixed(1),
    hpxOverPredicted: hpx > 0 ? +(hpx / predictedHpx).toFixed(3) : null,
    hpxCorr: hpxCorr || null,
    measuredM: +(hpx * p0.dist / cam.f).toFixed(3),
    measuredMCorr: +(hpxCorr * p0.dist / cam.f).toFixed(3),
    measuredMOverSpec: specH > 0 && hpx > 0 ? +((hpx * p0.dist / cam.f) / specH).toFixed(3) : null,
    predictedBaseRow: +p0.y.toFixed(1),
    groundOffsetPx: groundOff != null ? +groundOff.toFixed(1) : null,
  };
}

/** 掩码行占用直方图 */
export function rowOccupancy(mask, geom) {
  const CH = geom.CH, CW = geom.CW;
  const occ = [];
  for (let y = 0; y < CH; y++) { let n = 0; for (let x = 0; x < CW; x++) n += mask[y][x]; occ.push(n); }
  return occ;
}
