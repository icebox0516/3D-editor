// 一次性本地像素判读探针（R2——用后即删）：帧身份指纹（绿/红/亮像素数）+
// ①near-3m 花团尺寸分布（连通域红轴像素团 bbox 直径 px）②cards-7m 左右半帧
// 红点数 ③baseline mask/绿覆盖。全部本地解码零依赖，杜绝 VLM 帧错位。
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
function decode(buf) {
  let pos = 8, w = 0, h = 0, ct = 0; const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos); const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') { w = data.readUInt32BE(0); h = data.readUInt32BE(4); ct = data[9]; }
    else if (type === 'IDAT') idat.push(data); else if (type === 'IEND') break;
    pos += 12 + len;
  }
  const raw = inflateSync(Buffer.concat(idat)); const bpp = ct === 6 ? 4 : 3; const stride = w * bpp;
  const out = Buffer.alloc(w * h * 3); const prev = Buffer.alloc(stride);
  for (let y = 0; y < h; y++) {
    const filter = raw[y * (stride + 1)]; const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    const cur = Buffer.alloc(stride);
    for (let i = 0; i < stride; i++) {
      const a = i >= bpp ? cur[i - bpp] : 0, b = prev[i], c = i >= bpp ? prev[i - bpp] : 0; let v = line[i];
      if (filter === 1) v += a; else if (filter === 2) v += b; else if (filter === 3) v += (a + b) >> 1; else if (filter === 4) {
        const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      cur[i] = v & 0xff;
    }
    for (let x = 0; x < w; x++) { out[(y * w + x) * 3] = cur[x * bpp]; out[(y * w + x) * 3 + 1] = cur[x * bpp + 1]; out[(y * w + x) * 3 + 2] = cur[x * bpp + 2]; }
    prev.set(cur);
  }
  return { width: w, height: h, data: out };
}
const dir = 'D:/3D-editor/docs/acceptance/t014/014.8/';
const isRed = (r, g, b, mean) => r - g >= 30 && mean > 80;
// —— 花团尺寸（near-3m）：红轴像素连通域（4 邻接）——
{
  const img = decode(readFileSync(`${dir}near-3m.png`));
  const { width: W, height: H, data } = img;
  const red = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 3; const r = data[i], g = data[i + 1], b = data[i + 2];
    if (isRed(r, g, b, (r + g + b) / 3)) red[y * W + x] = 1;
  }
  let totalRed = 0; for (const v of red) if (v) totalRed++;
  // 连通域
  const seen = new Uint8Array(W * H); const blobs = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const k = y * W + x;
    if (!red[k] || seen[k]) continue;
    const stack = [k]; seen[k] = 1;
    let n = 0, minX = x, maxX = x, minY = y, maxY = y;
    while (stack.length) {
      const c = stack.pop(); const cx = c % W, cy = (c - cx) / W;
      n++; if (cx < minX) minX = cx; if (cx > maxX) maxX = cx; if (cy < minY) minY = cy; if (cy > maxY) maxY = cy;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx, ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        const nk = ny * W + nx;
        if (red[nk] && !seen[nk]) { seen[nk] = 1; stack.push(nk); }
      }
    }
    if (n >= 3) blobs.push({ n, w: maxX - minX + 1, h: maxY - minY + 1, y: (minY + maxY) / 2 });
  }
  blobs.sort((u, v) => v.n - u.n);
  console.log('== near-3m.png（指纹：红轴总像素', totalRed, '｜花团 ≥3px:', blobs.length, '个）==');
  for (const b of blobs.slice(0, 12)) console.log(`  团 n=${b.n} bbox ${b.w}×${b.h}px y=${Math.round(b.y)}`);
  if (blobs.length) {
    const dm = blobs.slice(0, 8).map((b) => Math.max(b.w, b.h)).sort((u, v) => u - v);
    console.log('  最大 8 团直径 px：', dm.join(','));
  }
}
// —— 双卡红点（cards-7m 左右半帧）——
{
  const img = decode(readFileSync(`${dir}cards-7m.png`));
  const { width: W, height: H, data } = img;
  let leftRed = 0, rightRed = 0, leftGreen = 0, rightGreen = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 3; const r = data[i], g = data[i + 1], b = data[i + 2];
    const red = isRed(r, g, b, (r + g + b) / 3);
    const green = g > r + 8 && g > b + 8;
    if (x < W / 2) { if (red) leftRed++; if (green) leftGreen++; } else { if (red) rightRed++; if (green) rightGreen++; }
  }
  console.log('== cards-7m.png ==');
  console.log(`左半（default）：红轴 ${leftRed} px / 绿 ${leftGreen} px｜右半（foliage）：红轴 ${rightRed} px / 绿 ${rightGreen} px｜红差分 ${leftRed - rightRed} px`);
}
// —— baseline mask / 绿覆盖（对 empty 差分）——
{
  const a = decode(readFileSync(`${dir}empty.png`));
  const b = decode(readFileSync(`${dir}baseline.png`));
  let mask = 0, green = 0, red = 0;
  for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    if (bl - r > 20 && bl >= g) continue;
    mask++;
    if (g > r + 8 && g > bl + 8) green++;
    else if (isRed(r, g, bl, (r + g + bl) / 3)) red++;
  }
  console.log('== baseline.png vs empty.png ==');
  console.log(`diff mask ${mask} px｜绿 ${green}｜红轴 ${red}（修复前 R1 读数对照：mask 2159/绿 380/红 67）`);
}
