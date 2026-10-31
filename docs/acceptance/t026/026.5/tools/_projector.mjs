// T026.5 件④ 判读支撑：相机投影模型 + 掩码测量（纯函数库——026.4 投影逐点校验法扩展）。
// 相机口径（__tree3aPerf.view 实测同源）：fov50 竖直 / canvas 1292×932 @(308,66) /
// 目标 (0,3.6,0) / pos = target + d·(cos(el)·sin(az), sin(el), cos(el)·cos(az))。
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

export const CX0 = 308, CY0 = 66, CW = 1292, CH = 932;
export const FOVV = 50, TARGET = [0, 3.6, 0];

export function camera({ distance: d, azimuthDeg: az, elevationDeg: el }) {
  // bootstrap.ts view() 实测公式：pos = (d·cosEl·cos az, 3.6 + d·sinEl, d·cosEl·sin az)
  //（az 自 +X 轴向 +Z 量——az90 = 相机在 +Z 轴上看 X 向侧视）
  const A = az * Math.PI / 180, E = el * Math.PI / 180;
  const pos = [TARGET[0] + d * Math.cos(E) * Math.cos(A), TARGET[1] + d * Math.sin(E), TARGET[2] + d * Math.cos(E) * Math.sin(A)];
  const fwd = [TARGET[0] - pos[0], TARGET[1] - pos[1], TARGET[2] - pos[2]];
  const fl = Math.hypot(...fwd); fwd[0] /= fl; fwd[1] /= fl; fwd[2] /= fl;
  const worldUp = [0, 1, 0];
  // right = normalize(cross(fwd, worldUp)) = (−fwd_z, 0, fwd_x)/|..|（朝向的反面横向轴）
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
export function buildMask(framePath, basePath, thr = 18) {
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
 * 对象测量（列中位版）：列窗 [xk±halfWin] × 行窗 [predTop−15, predBase+12]；仅收
 * 「顶行落在 predTop±(8,12) 带内」的列（剔邻接对象——同带对象距离差 ≥10% 时顶行差 >12px；
 * 斜向阴影拖尾同理剔除），对象高 = 合格列 top/bot 中位差；接地 = bot 中位 − predBase。
 * hpx vs predictedHpx 同投影互消 dist/f——比值即尺度带判据（无玩具感/巨人感量化）。
 */
export function measure(mask, cam, label, wx, wz, specH, halfWin = 26) {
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
  // 影晕偏差校正：groundOffsetPx = 掩码底行超出预测接地行的影裙宽度（≥0 时从高里扣除
  // ——影贴地延展只会向下/侧向撑大掩码，不会抬高对象本体；校正后与预测同源对账）
  const groundOff = medBot != null ? medBot - p0.y : null;
  const hpxCorr = hpx > 0 && groundOff != null ? Math.max(1, hpx - Math.max(0, groundOff)) : hpx;
  return {
    label, wx, wz, specH, screenXk: Math.round(p0.x), dist: +p0.dist.toFixed(1),
    acceptedCols: tops.length, medTopPx: medTop, medBotPx: medBot, hpx,
    predictedHpx: +predictedHpx.toFixed(1),
    hpxOverPredicted: hpx > 0 ? +(hpx / predictedHpx).toFixed(3) : null,
    hpxCorr: hpxCorr || null,
    hpxCorrOverPredicted: hpxCorr > 0 && predictedHpx > 0 ? +(hpxCorr / predictedHpx).toFixed(3) : null,
    measuredM: +(hpx * p0.dist / cam.f).toFixed(3),
    measuredMCorr: +(hpxCorr * p0.dist / cam.f).toFixed(3),
    measuredMOverSpec: specH > 0 && hpx > 0 ? +((hpx * p0.dist / cam.f) / specH).toFixed(3) : null,
    measuredMCorrOverSpec: specH > 0 && hpxCorr > 0 ? +((hpxCorr * p0.dist / cam.f) / specH).toFixed(3) : null,
    predictedBaseRow: +p0.y.toFixed(1),
    groundOffsetPx: groundOff != null ? +groundOff.toFixed(1) : null,
  };
}

/** 掩码行占用直方图 */
export function rowOccupancy(mask) {
  const occ = [];
  for (let y = 0; y < CH; y++) { let n = 0; for (let x = 0; x < CW; x++) n += mask[y][x]; occ.push(n); }
  return occ;
}
