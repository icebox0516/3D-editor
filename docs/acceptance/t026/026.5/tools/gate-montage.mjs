// T026.5 族门 件③ montage 合成（无 CDP）：8 入口 az35 单放帧（_measure/single-*）vs
// 各自同机位空参照 diff → 物体 bbox 裁剪（+边距）→ 统一缩放 4×2 网格 + 序号标签
//（3×5 点阵数字）→ frames/gate-contact-montage.png（零依赖 PNG 编码：zlib deflate + filter 0）。
// 每格坐标/源帧记档 → gate-contact.json（contactSheet.question1_identity.montage 补充字段）。
import { readFileSync, writeFileSync } from 'node:fs';
import { inflateSync, deflateSync } from 'node:zlib';

const ROOT = process.cwd().replace(/\\/g, '/');
const DIR = ROOT + '/docs/acceptance/t026/026.5';

function decodePng(buf) {
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error('not png');
  let pos = 8, width = 0, height = 0, colorType = 0, idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0); height = data.readUInt32BE(4);
      if (data[8] !== 8 || (data[9] !== 2 && data[9] !== 6)) throw new Error('unsupported png');
      colorType = data[9];
    } else if (type === 'IDAT') idat.push(data);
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
      if (f === 1) v = (v + a) & 0xff;
      else if (f === 2) v = (v + b) & 0xff;
      else if (f === 3) v = (v + ((a + b) >> 1)) & 0xff;
      else if (f === 4) {
        const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v = (v + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c)) & 0xff;
      }
      out[y * stride + x] = v;
    }
  }
  return { width, height, bpp, get: (x, y) => [out[y * stride + x * bpp], out[y * stride + x * bpp + 1], out[y * stride + x * bpp + 2]] };
}

function encodePng(width, height, rgb) {
  const raw = Buffer.alloc(height * (width * 3 + 1));
  for (let y = 0; y < height; y++) {
    raw[y * (width * 3 + 1)] = 0; // filter none
    rgb.copy(raw, y * (width * 3 + 1) + 1, y * width * 3, (y + 1) * width * 3);
  }
  const chunk = (type, data) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
    return Buffer.concat([len, td, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; ihdr[9] = 2; // 8bit RGB
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

let CRC_T = null;
function crc32(buf) {
  if (!CRC_T) {
    CRC_T = new Uint32Array(256);
    for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; CRC_T[n] = c >>> 0; }
  }
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_T[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

// 3×5 点阵数字 0-8（montage 序号）
const DIGITS = {
  0: ['111', '101', '101', '101', '111'],
  1: ['010', '110', '010', '010', '111'],
  2: ['111', '001', '111', '100', '111'],
  3: ['111', '001', '111', '001', '111'],
  4: ['101', '101', '111', '001', '001'],
  5: ['111', '100', '111', '001', '111'],
  6: ['111', '100', '111', '101', '111'],
  7: ['111', '001', '010', '010', '010'],
  8: ['111', '101', '111', '101', '111'],
};

const ENTRIES = ['asset_bicycle', 'asset_sedan', 'asset_suv', 'asset_shuttle', 'asset_truck', 'asset_people_standing', 'asset_people_walking', 'asset_people_worker'];
const CANVAS_RECT = { x: 308, y: 66, w: 1292, h: 932 };
const CELL_W = 320, CELL_H = 260, MARGIN = 8, LABEL_H = 22;
const COLS = 4, ROWS = 2;

const cells = [];
for (const id of ENTRIES) {
  const img = decodePng(readFileSync(`${DIR}/frames/_measure/single-${id}.png`));
  const empty = decodePng(readFileSync(`${DIR}/frames/_measure/single-empty-${id}.png`));
  const x0 = CANVAS_RECT.x, y0 = CANVAS_RECT.y, x1 = x0 + CANVAS_RECT.w - 1, y1 = y0 + CANVAS_RECT.h - 1;
  const rowOcc = new Array(1080).fill(0), colOcc = new Array(1920).fill(0);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const [r1, g1, b1] = img.get(x, y);
    const [r2, g2, b2] = empty.get(x, y);
    if (Math.abs(r1 - r2) > 18 || Math.abs(g1 - g2) > 18 || Math.abs(b1 - b2) > 18) { rowOcc[y]++; colOcc[x]++; }
  }
  // 物体簇 = 距 canvas 中心最近的行/列稳定簇带（同件②法）
  let bL = null, bR = null, bestD = 1e9, s = null;
  const runs = [];
  for (let x = x0; x <= x1 + 1; x++) {
    const on = colOcc[x] >= 3;
    if (on && s === null) s = x;
    if (!on && s !== null) { runs.push([s, x - 1]); s = null; }
  }
  for (const [a, b] of runs) { const d = Math.abs((a + b) / 2 - (x0 + CANVAS_RECT.w / 2)); if (d < bestD) { bestD = d; bL = a; bR = b; } }
  // 行带：列带内逐行占用
  const rowList = [];
  for (let y = y0; y <= y1; y++) {
    let n = 0;
    for (let x = bL; x <= bR; x++) {
      const [r1, g1, b1] = img.get(x, y);
      const [r2, g2, b2] = empty.get(x, y);
      if (Math.abs(r1 - r2) > 18 || Math.abs(g1 - g2) > 18 || Math.abs(b1 - b2) > 18) n++;
    }
    if (n >= 3) rowList.push(y);
  }
  // 裁剪窗 = 行列稳定带 ± 边距（顺带剪掉下方影子带数行：取行带 97% 分位为底）
  const top = rowList[0];
  const bottomIdx = Math.floor(rowList.length * 0.985);
  const bottom = rowList[bottomIdx];
  const cx0 = Math.max(0, bL - 24), cy0 = Math.max(0, top - 16);
  const cx1 = Math.min(img.width - 1, bR + 24), cy1 = Math.min(img.height - 1, bottom + 10);
  cells.push({ id, crop: { x0: cx0, y0: cy0, x1: cx1, y1: cy1, w: cx1 - cx0 + 1, h: cy1 - cy0 + 1 }, img });
}

// 合成 4×2 网格
const gridW = COLS * CELL_W + (COLS + 1) * MARGIN;
const gridH = ROWS * (CELL_H + LABEL_H) + (ROWS + 1) * MARGIN;
const canvasOut = Buffer.alloc(gridW * gridH * 3);
for (let i = 0; i < canvasOut.length; i += 3) { canvasOut[i] = 245; canvasOut[i + 1] = 246; canvasOut[i + 2] = 248; } // 浅灰底
const putPx = (x, y, r, g, b) => { const i = (y * gridW + x) * 3; canvasOut[i] = r; canvasOut[i + 1] = g; canvasOut[i + 2] = b; };

cells.forEach((c, idx) => {
  const col = idx % COLS, row = Math.floor(idx / COLS);
  const ox = MARGIN + col * (CELL_W + MARGIN);
  const oy = MARGIN + row * (CELL_H + LABEL_H + MARGIN);
  // 等比缩放适配 cell
  const scale = Math.min((CELL_W - 8) / c.crop.w, (CELL_H - 8) / c.crop.h);
  const dw = Math.max(1, Math.round(c.crop.w * scale)), dh = Math.max(1, Math.round(c.crop.h * scale));
  const dx = ox + Math.floor((CELL_W - dw) / 2), dy = oy + LABEL_H + Math.floor((CELL_H - dh) / 2);
  for (let y = 0; y < dh; y++) for (let x = 0; x < dw; x++) {
    const sx = c.crop.x0 + Math.floor(x / scale), sy = c.crop.y0 + Math.floor(y / scale);
    const [r, g, b] = c.img.get(sx, sy);
    putPx(dx + x, dy + y, r, g, b);
  }
  // 序号标签（3×5 点阵 ×3 缩放）+ 白底标签条
  for (let x = 0; x < CELL_W; x++) for (let y = 0; y < LABEL_H; y++) putPx(ox + x, oy + y, 30, 34, 40);
  const glyph = DIGITS[idx + 1];
  const gs = 3;
  const gx = ox + 8, gy = oy + 4;
  for (let gy2 = 0; gy2 < 5; gy2++) for (let gx2 = 0; gx2 < 3; gx2++) {
    if (glyph[gy2][gx2] === '1') {
      for (let sy2 = 0; sy2 < gs; sy2++) for (let sx2 = 0; sx2 < gs; sx2++) putPx(gx + gx2 * gs + sx2, gy + gy2 * gs + sy2, 240, 244, 248);
    }
  }
});

writeFileSync(`${DIR}/frames/gate-contact-montage.png`, encodePng(gridW, gridH, canvasOut));

// 记档并入 gate-contact.json
const result = JSON.parse(readFileSync(`${DIR}/gate-contact.json`, 'utf8'));
result.contactSheet.question1_identity.montageCells = cells.map((c, i) => ({
  cell: i + 1, row: Math.floor(i / COLS) + 1, col: (i % COLS) + 1, entry: c.entry,
  sourceFrame: `frames/_measure/single-${c.entry}.png`, emptyRef: `frames/_measure/single-empty-${c.entry}.png`,
  crop: c.crop,
}));
result.contactSheet.question1_identity.montageFrame = 'frames/gate-contact-montage.png';
result.contactSheet.question1_identity.montageNote = `4×2 网格（cell ${CELL_W}×${CELL_H}，序号 ${ENTRIES.map((e, i) => (i + 1) + '=' + e.replace('asset_', '')).join(' / ')}）；每格 = az35/15m/el12 + Home 单放帧同机位空参照 diff 裁剪等比缩放——零遮挡身份对照，主代理亲判`;
writeFileSync(`${DIR}/gate-contact.json`, JSON.stringify(result, null, 2));
console.log(JSON.stringify({ montage: `${DIR}/frames/gate-contact-montage.png`, grid: `${gridW}x${gridH}`, cells: cells.map((c) => ({ id: c.entry, crop: c.crop.w + 'x' + c.crop.h })) }, null, 1));
