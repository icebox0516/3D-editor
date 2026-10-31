// T026.5 族门 件③ 补充离线分析②：工装恒反光条近景采样（5m az90/el4 双卡）
// + 结果并入 gate-contact.json（worker.stripCheck 字段）。
// 采样：vs 同机位空参照 diff 物体带 → 胸背带 [22%,48%] 高度（马甲反光条带位）亮中性簇
//（lum≥150 chroma≤35）→ 双卡 hex/n 对账（恒反光条 = 跨制服卡恒定）。
import { readFileSync, writeFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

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
  return { width, height, get: (x, y) => [out[y * stride + x * bpp], out[y * stride + x * bpp + 1], out[y * stride + x * bpp + 2]] };
}

const lum = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const toHex = (r, g, b) => '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
function cluster(pixels, filter) {
  const clusters = new Map();
  for (const [r, g, b] of pixels) {
    if (filter && !filter(r, g, b)) continue;
    const key = `${r >> 5},${g >> 5},${b >> 5}`;
    const c = clusters.get(key) || { n: 0, r: 0, g: 0, b: 0 };
    c.n++; c.r += r; c.g += g; c.b += b;
    clusters.set(key, c);
  }
  if (!clusters.size) return null;
  const top = [...clusters.values()].sort((a, b) => b.n - a.n)[0];
  return { n: top.n, rgb: [Math.round(top.r / top.n), Math.round(top.g / top.n), Math.round(top.b / top.n)], hex: toHex(top.r / top.n, top.g / top.n, top.b / top.n) };
}

const run = JSON.parse(readFileSync(DIR + '/tools/gate-contact-worker-strip.result.json', 'utf8'));
const CANVAS = run.canary.rect;
const CENTER_X = CANVAS.x + CANVAS.w / 2;
const empty = decodePng(readFileSync(DIR + '/frames/_measure/worker-strip-empty.png'));

const samples = [];
for (const f of run.frames) {
  const img = decodePng(readFileSync(`${DIR}/frames/worker-strip-${f.card}.png`));
  const x0 = CANVAS.x, y0 = CANVAS.y, x1 = CANVAS.x + CANVAS.w - 1, y1 = CANVAS.y + CANVAS.h - 1;
  const colOcc = new Array(img.width).fill(0);
  const mask = [];
  for (let y = y0; y <= y1; y++) {
    mask.push([]);
    for (let x = x0; x <= x1; x++) {
      const [r1, g1, b1] = img.get(x, y);
      const [r2, g2, b2] = empty.get(x, y);
      const d = Math.abs(r1 - r2) > 18 || Math.abs(g1 - g2) > 18 || Math.abs(b1 - b2) > 18;
      mask[y - y0][x - x0] = d;
      if (d) colOcc[x]++;
    }
  }
  let band = null, bestD = 1e9, s = null;
  const colRuns = [];
  for (let x = x0; x <= x1 + 1; x++) {
    const on = colOcc[x] >= 3;
    if (on && s === null) s = x;
    if (!on && s !== null) { colRuns.push([s, x - 1]); s = null; }
  }
  for (const [a, b] of colRuns) {
    const d = Math.abs((a + b) / 2 - CENTER_X);
    if (d < bestD) { bestD = d; band = [a, b]; }
  }
  const rows = [];
  for (let y = y0; y <= y1; y++) {
    let n = 0;
    for (let x = band[0]; x <= band[1]; x++) if (mask[y - y0][x - x0]) n++;
    if (n >= 3) rows.push(y);
  }
  const top = rows[0], bottom = rows[rows.length - 1], H = bottom - top + 1;
  const vestBand = [];
  const brightRows = [];
  for (let y = top; y <= bottom; y++) {
    const fy = (y - top) / H;
    let rowBright = 0;
    for (let x = band[0]; x <= band[1]; x++) {
      if (!mask[y - y0][x - x0]) continue;
      const rgb = img.get(x, y);
      if (lum(rgb[0], rgb[1], rgb[2]) >= 150 && (Math.max(...rgb) - Math.min(...rgb)) <= 35) rowBright++;
      if (fy >= 0.5 && fy <= 0.58) vestBand.push(rgb);
    }
    if (rowBright >= 3) brightRows.push(y);
  }
  const strip = cluster(vestBand, (r, g, b) => lum(r, g, b) >= 150 && (Math.max(r, g, b) - Math.min(r, g, b)) <= 35);
  samples.push({ card: f.card, bbox: { top, bottom, h: H }, brightNeutralRows: brightRows, vestStripBrightNeutral: strip });
}

const spread = samples.every((x) => x.vestStripBrightNeutral)
  ? Math.max(0, ...[0, 1, 2].map((i) => Math.abs(samples[0].vestStripBrightNeutral.rgb[i] - samples[1].vestStripBrightNeutral.rgb[i])))
  : null;
const brightRowSetsEqual = JSON.stringify(samples[0].brightNeutralRows) === JSON.stringify(samples[1].brightNeutralRows);

const result = JSON.parse(readFileSync(DIR + '/gate-contact.json', 'utf8'));
result.workerStripCheck = {
  method: '5m az90/el4 + Home 近景；腰带反光条带 [50%,58%] 高度亮中性簇（lum≥150 chroma≤35——首轮 [22%,48%] 胸带采样命中弱，逐行扫描定位实际亮带 rows 548-572 ≈ fy 52-57% 腰带位）；双卡 = default 草绿黄 / security 深藏青（明暗制服各一）；另记全身高亮中性行清单跨卡互等（裤装/边缘恒定像元）',
  samples, crossCardMaxChannelSpread: spread, brightNeutralRowSetsEqualAcrossCards: brightRowSetsEqual,
  stats: run.frames.map((f) => ({ card: f.card, triangles: f.stats.triangles })),
  consoleLog: run.consoleLog,
};
writeFileSync(DIR + '/gate-contact.json', JSON.stringify(result, null, 2));
console.log(JSON.stringify(result.workerStripCheck, null, 1));
