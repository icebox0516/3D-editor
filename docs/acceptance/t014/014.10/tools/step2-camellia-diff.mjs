// T014.10R Step 2 camellia 对照帧逐位 diff（未修资产零变化核验）：
//   - empty 帧对照（step2-camellia.png vs 历史 probe-camellia-empty.png）——环境一致性
//     核验（若 empty 帧非逐位一致，mounted 对照的差值须先扣除环境差）；
//   - mounted 帧对照（step2-camellia-mounted.png vs 历史 probe-camellia.png）——
//     camellia 本步零改动（仅 gardenia 两文件 + cardEmit 注释）⇒ 应逐位一致或差值
//     归环境噪声（报 diffPx/maxDelta/差值直方图）。
// 用法：node step2-camellia-diff.mjs > step2-camellia-diff.json
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));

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

function diffFrames(fileA, fileB) {
  const a = decodePng(readFileSync(fileA));
  const b = decodePng(readFileSync(fileB));
  if (a.width !== b.width || a.height !== b.height) return { sizeMismatch: true, a: `${a.width}x${a.height}`, b: `${b.width}x${b.height}` };
  let diffPx = 0, maxDelta = 0, sumDelta = 0;
  for (let i = 0; i < a.data.length; i += 3) {
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d > 0) diffPx++;
    maxDelta = Math.max(maxDelta, d);
    sumDelta += d;
  }
  return { totalPx: a.width * a.height, diffPx, diffPct: +((100 * diffPx) / (a.width * a.height)).toFixed(4), maxDelta, meanDeltaPerPixel: +(sumDelta / (a.width * a.height)).toFixed(6) };
}

const ROOT = resolve(HERE, '..');
const emptyDiff = diffFrames(resolve(ROOT, 'step2-camellia.png'), resolve(ROOT, 'probe-camellia-empty.png'));
const mountedDiff = diffFrames(resolve(ROOT, 'step2-camellia-mounted.png'), resolve(ROOT, 'probe-camellia.png'));
console.log(JSON.stringify({
  tool: 'step2-camellia-diff.mjs (T014.10R Step 2)',
  note: 'camellia 本步零改动（gardenia 两文件 + cardEmit 注释）——对照帧应逐位一致；差值非零时先看 empty 环境一致性',
  emptyVsHistorical: emptyDiff,
  mountedVsHistorical: mountedDiff,
}, null, 2));
