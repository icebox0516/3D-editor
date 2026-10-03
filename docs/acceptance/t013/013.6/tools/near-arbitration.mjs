// T013.6 Step 4 近帧像素仲裁（本地 node，零依赖；013.5 near-arbitration.mjs 派生——
// 蕾 carmine 计数 + 粉支存在性 + 花/蕾/绿密度峰裁剪 + cards-8m 双树对照裁剪）。
// 背景：GLM-4.5V 对 near-cluster-4m 报「竖条碎片 / 无径向双色 / 矩形叶」、对 cards-8m
// 报「右树体量大 + 细碎噪点」——按 013.5 判读纪律做像素级复核与放大仲裁。
// 用法：node near-arbitration.mjs（帧固定 ../near-cluster-4m.png 与 ../cards-8m.png）
import { readFileSync, writeFileSync } from 'node:fs';
import { inflateSync, deflateSync } from 'node:zlib';

function decodePng(buf) {
  let pos = 8, width = 0, height = 0, colorType = 0;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') { width = data.readUInt32BE(0); height = data.readUInt32BE(4); colorType = data[9]; }
    else if (type === 'IDAT') idat.push(data);
    else if (type === 'IEND') break;
    pos += 12 + len;
  }
  const raw = inflateSync(Buffer.concat(idat));
  const bpp = colorType === 6 ? 4 : 3;
  const stride = width * bpp;
  const out = Buffer.alloc(width * height * 3);
  const prev = Buffer.alloc(stride);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    const cur = Buffer.alloc(stride);
    for (let i = 0; i < stride; i++) {
      const a = i >= bpp ? cur[i - bpp] : 0, b = prev[i], c = i >= bpp ? prev[i - bpp] : 0;
      let v = line[i];
      if (filter === 1) v += a; else if (filter === 2) v += b;
      else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) {
        const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      cur[i] = v & 0xff;
    }
    for (let x = 0; x < width; x++) {
      out[(y * width + x) * 3] = cur[x * bpp];
      out[(y * width + x) * 3 + 1] = cur[x * bpp + 1];
      out[(y * width + x) * 3 + 2] = cur[x * bpp + 2];
    }
    prev.set(cur);
  }
  return { width, height, rgb: out };
}

const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, 'ascii');
  data.copy(out, 8);
  out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length);
  return out;
}
function encodePng(width, height, rgb) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; ihdr[9] = 2;
  const raw = Buffer.alloc(height * (width * 3 + 1));
  for (let y = 0; y < height; y++) {
    raw[y * (width * 3 + 1)] = 0;
    rgb.copy(raw, y * (width * 3 + 1) + 1, y * width * 3, (y + 1) * width * 3);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0)),
  ]);
}

const px = (img, x, y) => {
  const i = (y * img.width + x) * 3;
  return [img.rgb[i], img.rgb[i], img.rgb[i + 2]];
};

// 分类域（crownband-micromalus 口径同源）：蕾 carmine #e6a0b9（r−g≈70）/ 粉支
// r−g≥15（瓣缘粉 #eecdda r−g≈33 + 远距混相 #e1d2d2 r−g=15）/ 亮支 / 绿支
const isBudCarmine = ([r, g, b]) => r > 175 && r - g >= 30 && r - g <= 95 && g < r - 20 && b > g - 20 && b < r && (r + g + b) / 3 > 120;
const isPinkBranch = ([r, g, b]) => r - g >= 15 && r - g < 30 && (r + g + b) / 3 > 100 && g > 100;
const isBrightFlower = ([r, g, b]) => r > 185 && g > 170 && b > 165 && r >= g && g >= b - 12;
const isGreen = ([r, g, b]) => g > r + 8 && g > b + 8;

function cropZoom(img, name, cx, cy, w, h, scale) {
  const { width: W, height: H } = img;
  const x0 = Math.max(0, Math.min(W - w, Math.round(cx - w / 2)));
  const y0 = Math.max(0, Math.min(H - h, Math.round(cy - h / 2)));
  const out = Buffer.alloc(w * scale * h * scale * 3);
  for (let y = 0; y < h * scale; y++) for (let x = 0; x < w * scale; x++) {
    const src = ((y0 + ((y / scale) | 0)) * W + x0 + ((x / scale) | 0)) * 3;
    const dst = (y * w * scale + x) * 3;
    out[dst] = img.rgb[src]; out[dst + 1] = img.rgb[src + 1]; out[dst + 2] = img.rgb[src + 2];
  }
  writeFileSync(`docs/acceptance/t013/013.6/${name}`, encodePng(w * scale, h * scale, out));
  console.log(`${name}: src(${x0},${y0}) ${w}x${h} @${scale}x`);
}

// —— ① near-cluster-4m 全帧分类统计 + 密度峰 ——
const near = decodePng(readFileSync('docs/acceptance/t013/013.6/near-cluster-4m.png'));
const { width: W, height: H } = near;
const CELL = 64;
const cells = { bud: new Map(), pink: new Map(), flower: new Map(), green: new Map() };
const totals = { bud: 0, pink: 0, flower: 0, green: 0 };
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const c = [near.rgb[(y * W + x) * 3], near.rgb[(y * W + x) * 3 + 1], near.rgb[(y * W + x) * 3 + 2]];
  const k = ((y / CELL) | 0) * 1000 + ((x / CELL) | 0);
  if (isBudCarmine(c)) { totals.bud++; cells.bud.set(k, (cells.bud.get(k) || 0) + 1); }
  if (isPinkBranch(c)) { totals.pink++; cells.pink.set(k, (cells.pink.get(k) || 0) + 1); }
  if (isBrightFlower(c)) { totals.flower++; cells.flower.set(k, (cells.flower.get(k) || 0) + 1); }
  if (isGreen(c)) { totals.green++; cells.green.set(k, (cells.green.get(k) || 0) + 1); }
}
const peak = (m) => [...m.entries()].sort((a, b) => b[1] - a[1])[0]
  ? { cx: ((([...m.entries()].sort((a, b) => b[1] - a[1])[0][0]) % 1000) + 0.5) * CELL, cy: (((([...m.entries()].sort((a, b) => b[1] - a[1])[0][0]) / 1000) | 0) + 0.5) * CELL, n: [...m.entries()].sort((a, b) => b[1] - a[1])[0][1] }
  : null;
const pb = peak(cells.bud), pp = peak(cells.pink), pf = peak(cells.flower), pg = peak(cells.green);
const M = W * H;
console.log(`near-cluster-4m ${W}x${H}: budCarmine=${totals.bud} (${(100 * totals.bud / M).toFixed(3)}%) pink15-30=${totals.pink} (${(100 * totals.pink / M).toFixed(3)}%) brightFlower=${totals.flower} (${(100 * totals.flower / M).toFixed(2)}%) green=${totals.green} (${(100 * totals.green / M).toFixed(2)}%)`);
console.log(`peaks: bud=${JSON.stringify(pb)} pink=${JSON.stringify(pp)} flower=${JSON.stringify(pf)} green=${JSON.stringify(pg)}`);

// —— ②仲裁裁剪（近帧：蕾峰 3× + 粉峰 3× + 绿峰 4× + 花峰 3×）——
if (pb) cropZoom(near, 'arb-bud-peak-3x.png', pb.cx, pb.cy, 240, 160, 3);
if (pp) cropZoom(near, 'arb-pink-peak-3x.png', pp.cx, pp.cy, 240, 160, 3);
if (pf) cropZoom(near, 'arb-flower-peak-3x.png', pf.cx, pf.cy, 240, 160, 3);
if (pg) cropZoom(near, 'arb-leaf-peak-4x.png', pg.cx, pg.cy, 180, 120, 4);

// —— ③ cards-8m 双树对照（树干基部并排 2× + 右树冠心 3×）——
const cards = decodePng(readFileSync('docs/acceptance/t013/013.6/cards-8m.png'));
// 树干基部：两树根位在画面下部（cards 并排缺省 s=4m、视心 2.6——先扫下部 40% 行的
// 树干色像素（灰褐 #8d8a85 邻域）密度峰定位两干）
const trunkPeak = new Map();
for (let y = Math.floor(H * 0.55); y < H * 0.95; y++) for (let x = 0; x < cards.width; x++) {
  const i = (y * cards.width + x) * 3;
  const [r, g, b] = [cards.rgb[i], cards.rgb[i + 1], cards.rgb[i + 2]];
  if (Math.abs(r - 141) < 26 && Math.abs(g - 138) < 26 && Math.abs(b - 133) < 30 && Math.abs(r - g) < 12) {
    const k = ((y / CELL) | 0) * 1000 + ((x / CELL) | 0);
    trunkPeak.set(k, (trunkPeak.get(k) || 0) + 1);
  }
}
const trunks = [...trunkPeak.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6)
  .map(([k, n]) => ({ cx: ((k % 1000) + 0.5) * CELL, cy: (((k / 1000) | 0) + 0.5) * CELL, n }))
  .sort((a, b) => a.cx - b.cx);
console.log('cards-8m trunk base candidates (x-sorted):', JSON.stringify(trunks));
if (trunks.length >= 2) {
  const lx = trunks[0].cx, rx = trunks[trunks.length - 1].cx;
  const midY = trunks[0].cy;
  // 双干并排一帧：左干到右干横向拼一帧 2×（含两干与两侧地面）
  const spanW = Math.min(1000, rx - lx + 260);
  cropZoom(cards, 'arb-cards-trunks-2x.png', (lx + rx) / 2, midY, spanW, 200, 2);
}
// 右树（blossom）冠心噪点仲裁 3×——右半画面中上部的花密集区
const rightFlower = new Map();
for (let y = Math.floor(H * 0.2); y < H * 0.6; y++) for (let x = Math.floor(cards.width / 2); x < cards.width; x++) {
  const i = (y * cards.width + x) * 3;
  const [r, g, b] = [cards.rgb[i], cards.rgb[i + 1], cards.rgb[i + 2]];
  if (isBrightFlower([r, g, b]) || isPinkBranch([r, g, b])) {
    const k = ((y / CELL) | 0) * 1000 + ((x / CELL) | 0);
    rightFlower.set(k, (rightFlower.get(k) || 0) + 1);
  }
}
const rf = peak(rightFlower);
if (rf) cropZoom(cards, 'arb-cards-blossom-3x.png', rf.cx, rf.cy, 240, 160, 3);
console.log('cards-8m right-tree blossom peak:', JSON.stringify(rf));
