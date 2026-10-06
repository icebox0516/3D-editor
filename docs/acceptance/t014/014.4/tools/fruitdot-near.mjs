// T014.4 近距 4m 果序红点层判读（one-off——双卡同机位差分口径：near-4m〔default〕与
// near-autumn-4m〔autumn〕同 seed 同骨架同相机 ⇒ 差分 d≥10 恰 = 双卡色差域〔键控红
// 叶 + 果序卡换装〕；绝对口径经 empty 金丝雀证伪弃用〔空舞台暖光地面即 9790 红支
// 像素——背景结构性命中，见 run 记档〕）。判据沿用 coverage-nandina.mjs：red 支
// r>g+8 && r>bl+8 + 红点层 r>150 && r−g>70（高饱和鲜果端 vs 键控红叶 #8e3040
// r−g 94 的分层）；两侧分别计数——default 侧红点应 ≈ 0（对照面：同差分域内 default
// 无鲜果端 ⇒ autumn 侧红点 = 果序红点层的差分证据）。
// 用法：node fruitdot-near.mjs <default.png> <autumn.png>
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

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
      if (filter === 1) v += a; else if (filter === 2) v += b; else if (filter === 3) v += (a + b) >> 1; else if (filter === 4) {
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
  return { width, height, data: out };
}

const [defaultFile, autumnFile] = process.argv.slice(2);
const a = decodePng(readFileSync(defaultFile));
const b = decodePng(readFileSync(autumnFile));
if (a.width !== b.width || a.height !== b.height) throw new Error('frame size mismatch');

let mask = 0;
const side = { default: { red: 0, redDot: 0 }, autumn: { red: 0, redDot: 0 } };
let minX = a.width, minY = a.height, maxX = 0, maxY = 0;
for (let y = 0; y < a.height; y++) {
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    mask++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    for (const [name, img] of [['default', a], ['autumn', b]]) {
      const r = img.data[i], g = img.data[i + 1], bl = img.data[i + 2];
      if (r > g + 8 && r > bl + 8) {
        side[name].red++;
        if (r > 150 && r - g > 70) side[name].redDot++;
      }
    }
  }
}
console.log(JSON.stringify({
  frame: `${a.width}x${b.width && a.height}`,
  diffPixels: mask,
  bbox: mask > 0 ? { minX, minY, maxX, maxY } : null,
  defaultSide: { red: side.default.red, redDot: side.default.redDot, redDotPctOfMask: Number(((side.default.redDot / Math.max(1, mask)) * 100).toFixed(2)) },
  autumnSide: { red: side.autumn.red, redDot: side.autumn.redDot, redDotPctOfMask: Number(((side.autumn.redDot / Math.max(1, mask)) * 100).toFixed(2)), redDotPctOfRed: Number(((side.autumn.redDot / Math.max(1, side.autumn.red)) * 100).toFixed(1)) },
}, null, 2));
