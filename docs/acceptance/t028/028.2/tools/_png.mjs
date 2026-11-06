// T027.4 Step 4 帧普查分析器：噪声剔除版暗斑检测（排除工具栏 y<120 / 小地图 x>1340&y>820 /
// 左右面板 x<310|x>1640）+ 每斑色彩统计 + 帧级汇总。用法：
//   node _analyze.mjs <file.png> [--json]            单帧：斑列表（位置/尺寸/均色/g−b）
//   node _analyze.mjs --all                          帧目录普查
import { readFileSync, readdirSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
import { join } from 'node:path';

export function decodePng(buf) {
  let pos = 8, width = 0, height = 0, colorType = 0, idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') { width = data.readUInt32BE(0); height = data.readUInt32BE(4); colorType = data[9]; }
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

const isUiNoise = (x0, y0, x1, y1) => y0 < 130 || (x0 > 1340 && y0 > 820) || x1 < 310 || x0 > 1640;

/** 汀步石暗斑（扁平暗体）检测（噪声剔除）：视口内 lum∈(45,168) 连通域 ≥6 像素；返回按面积降序 */
export function rockBlobs(file, { cell = 2, minArea = 24 } = {}) {
  const img = decodePng(readFileSync(file));
  const X0 = 310, X1 = 1640, Y0 = 130, Y1 = 1005;
  const gw = Math.floor((X1 - X0) / cell), gh = Math.floor((Y1 - Y0) / cell);
  const grid = new Uint8Array(gw * gh);
  const lum = new Float32Array(gw * gh);
  for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
    const [r, g, b] = img.get(X0 + gx * cell, Y0 + gy * cell);
    const l = 0.3 * r + 0.55 * g + 0.15 * b;
    lum[gy * gw + gx] = l;
    grid[gy * gw + gx] = l < 168 && l > 45 ? 1 : 0;
  }
  const seen = new Uint8Array(gw * gh);
  const found = [];
  for (let i = 0; i < grid.length; i++) {
    if (!grid[i] || seen[i]) continue;
    let stack = [i], cells = [], x0 = gw, x1 = 0, y0 = gh, y1 = 0;
    seen[i] = 1;
    while (stack.length) {
      const j = stack.pop();
      const jx = j % gw, jy = (j / gw) | 0;
      cells.push(j);
      x0 = Math.min(x0, jx); x1 = Math.max(x1, jx); y0 = Math.min(y0, jy); y1 = Math.max(y1, jy);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const kx = jx + dx, ky = jy + dy;
        if (kx < 0 || kx >= gw || ky < 0 || ky >= gh) continue;
        const k = ky * gw + kx;
        if (grid[k] && !seen[k]) { seen[k] = 1; stack.push(k); }
      }
    }
    const area = cells.length * cell * cell;
    if (area < minArea) continue;
    const bx0 = X0 + x0 * cell, by0 = Y0 + y0 * cell, bx1 = X0 + (x1 + 1) * cell, by1 = Y0 + (y1 + 1) * cell;
    if (isUiNoise(bx0, by0, bx1, by1)) continue;
    // 均色 + g−b + 绿相像素占比
    let sr = 0, sg = 0, sb = 0, n = 0, green = 0;
    for (const j of cells) {
      const jx = j % gw, jy = (j / gw) | 0;
      const [r, g, b] = img.get(X0 + jx * cell, Y0 + jy * cell);
      sr += r; sg += g; sb += b; n++;
      if (g > b + 8 && g > r + 4) green++;
    }
    found.push({ x: bx0, y: by0, w: bx1 - bx0, h: by1 - by0, area,
      avg: [Math.round(sr / n), Math.round(sg / n), Math.round(sb / n)],
      gm_b: Math.round((sg - sb) / n), greenPct: Math.round((green / n) * 100) });
  }
  found.sort((a, b) => b.area - a.area);
  return found;
}

// CLI 仅在直接调用时执行（被 import 时不跑普查——step4-chain-ui.mjs 复用 decodePng）
const invokedDirectly = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop());
if (!invokedDirectly) {
  // no-op（模块导入路径）
} else if (process.argv[2] === '--all') {
  const dir = process.argv[3] || 'docs/acceptance/t027/027.5/frames/step4';
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.png') && !x.startsWith('_')).sort()) {
    const bl = rockBlobs(join(dir, f));
    const tops = bl.slice(0, 5).map((b) => `${b.w}x${b.h}@${b.x},${b.y} avg(${b.avg}) g-b${b.gm_b >= 0 ? '+' : ''}${b.gm_b}${b.greenPct > 5 ? ' green' + b.greenPct + '%' : ''}`);
    console.log(`${f.padEnd(38)} blobs=${String(bl.length).padStart(2)} | ${tops.join(' | ')}`);
  }
} else if (process.argv[2] && !process.argv[2].startsWith('--')) {
  console.log(JSON.stringify(rockBlobs(process.argv[2]), null, 1));
}
