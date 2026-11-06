// T028.1 量化修正轮 v2：
//   ① 色卡判别改法：card-default.png vs card-carbonized.png 同机位（az35/el12/d9）中央固定窗口
//      采样对比（消除并置帧布局/遮挡差异）
//   ② 格栅带行扫描限定画面中央带（0.35H–0.8H）+ 暗带宽 3–60px 过滤（排背景大块）
//   ③ 人簇过滤收紧（深藏青族窄带 + 中央视口区）
//   ④ 螺栓候选窗口裁剪放大 3×（probe-bolt-node-a.png (923,282)/(1255,351) 邻域）
import { readFileSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { decodePng } from './_png.mjs';

const FRAMES = 'docs/acceptance/t028/028.1/frames';
const out = {};
const lum = (r, g, b) => 0.3 * r + 0.55 * g + 0.15 * b;

// ── ① 色卡：同机位单卡帧中央窗口（柱+梁区域 x[0.30W,0.70W] y[0.25H,0.75H]）──
{
  const sample = (file) => {
    const img = decodePng(readFileSync(`${FRAMES}/${file}`));
    const W = img.width, H = img.height;
    const X0 = Math.floor(W * 0.30), X1 = Math.floor(W * 0.70), Y0 = Math.floor(H * 0.25), Y1 = Math.floor(H * 0.75);
    const s = { n: 0, r: 0, g: 0, b: 0 };
    for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) {
      const [r, g, b] = img.get(x, y);
      if (!(r > 60 && r >= g && g > b && r - b > 25 && r - g > 8)) continue; // 棕木色族
      s.n++; s.r += r; s.g += g; s.b += b;
    }
    if (s.n > 0) { s.r = Math.round(s.r / s.n); s.g = Math.round(s.g / s.n); s.b = Math.round(s.b / s.n); }
    return s;
  };
  const def = sample('card-default.png');
  const carb = sample('card-carbonized.png');
  out.colorCardsV2 = {
    windowDefault: def, windowCarbonized: carb,
    dR: def.r - carb.r, dG: def.g - carb.g, dB: def.b - carb.b,
    deltaMag: Math.round(Math.hypot(def.r - carb.r, def.g - carb.g, def.b - carb.b)),
    verdict: def.r > carb.r + 10 && def.n > 500 && carb.n > 200 ? 'default-lighter(carbonized-darker) PASS' : 'CHECK',
  };
}

// ── ② 格栅带（中央带 + 带宽过滤）──
{
  const img = decodePng(readFileSync(`${FRAMES}/identity-slats-zenith.png`));
  const W = img.width, H = img.height;
  const Y0 = Math.floor(H * 0.35), Y1 = Math.floor(H * 0.80);
  let best = { y: 0, score: 0, transitions: 0 };
  for (let y = Y0; y < Y1; y += 2) {
    let tr = 0, prev = -1, darkW = 0, lightW = 0, runStart = 0;
    const runs = [];
    for (let x = 250; x < W - 250; x++) {
      const [r, g, b] = img.get(x, y);
      const bin = lum(r, g, b) < 120 ? 1 : 0;
      if (prev >= 0 && bin !== prev) { runs.push({ bin: prev, w: x - runStart }); runStart = x; }
      prev = bin;
    }
    if (prev >= 0) runs.push({ bin: prev, w: W - 250 - runStart });
    const dark = runs.filter((r2) => r2.bin === 1 && r2.w >= 3 && r2.w <= 60);
    const light = runs.filter((r2) => r2.bin === 0 && r2.w >= 3 && r2.w <= 80);
    // 评分：暗带数多（格栅条多）且暗亮带数接近（交替规则）
    const score = Math.min(dark.length, light.length);
    if (score > best.score) best = { y, score, transitions: dark.length + light.length };
  }
  const y = best.y;
  const runs = []; let prev = -1, runStart = 0;
  for (let x = 250; x < W - 250; x++) {
    const [r, g, b] = img.get(x, y);
    const bin = lum(r, g, b) < 120 ? 1 : 0;
    if (prev >= 0 && bin !== prev) { runs.push({ bin: prev, w: x - runStart }); runStart = x; }
    prev = bin;
  }
  if (prev >= 0) runs.push({ bin: prev, w: W - 250 - runStart });
  const dark = runs.filter((r2) => r2.bin === 1 && r2.w >= 3 && r2.w <= 60);
  const light = runs.filter((r2) => r2.bin === 0 && r2.w >= 3 && r2.w <= 80);
  const dw = dark.reduce((a, r2) => a + r2.w, 0), lw = light.reduce((a, r2) => a + r2.w, 0);
  out.slatBandV2 = {
    scanRow: y, darkCount: dark.length, lightCount: light.length,
    darkWidths: dark.map((r2) => r2.w), lightWidths: light.map((r2) => r2.w),
    meanDark: dark.length ? +(dw / dark.length).toFixed(1) : null,
    meanLight: light.length ? +(lw / light.length).toFixed(1) : null,
    openRatio: dw + lw > 0 ? +(lw / (dw + lw)).toFixed(3) : null,
    gapToSlat: dark.length && light.length ? +((lw / light.length) / (dw / dark.length)).toFixed(2) : null,
    note: '几何预期 gap:slat = 0.30:0.05 = 6:1（屏幕比受 el55 透视与条向缩短影响，数量级主导）',
  };
}

// ── ③ 人簇收紧（深藏青窄带 + 中央视口）──
{
  const img = decodePng(readFileSync(`${FRAMES}/scale-passage-stand-az35.png`));
  const W = img.width, H = img.height;
  let pts = [];
  for (let y = 150; y < H - 80; y++) for (let x = 500; x < 1450; x++) {
    const [r, g, b] = img.get(x, y);
    if (r >= 15 && r <= 80 && g >= 25 && g <= 100 && b >= 40 && b <= 130 && b - r >= 8 && b - r <= 55 && g >= r - 5) {
      pts.push({ x, y });
    }
  }
  if (pts.length < 30) { out.passageV2 = { error: 'no-cluster', n: pts.length }; }
  else {
    // 取最大 x 连通簇的中位 x（人是单一竖直簇）
    const xs = pts.map((p) => p.x).sort((a, b2) => a - b2);
    const xMed = xs[Math.floor(xs.length / 2)];
    const col = pts.filter((p) => Math.abs(p.x - xMed) <= 40);
    const ys = col.map((p) => p.y).sort((a, b2) => a - b2);
    const yTop = ys[Math.floor(ys.length * 0.02)], yBot = ys[Math.floor(ys.length * 0.98)];
    const hPerson = yBot - yTop;
    // 梁底：人顶上方最近的棕木族（自 yTop 向上逐列找，取中位）
    const beams = [];
    for (const dx of [-25, -15, -5, 5, 15, 25]) {
      for (let y = yTop - 2; y > 80; y--) {
        const [r, g, b] = img.get(xMed + dx, y);
        if (r > 80 && r >= g && g > b && r - b > 25) { beams.push(y); break; }
      }
    }
    beams.sort((a, b2) => a - b2);
    const yBeam = beams.length ? beams[Math.floor(beams.length / 2)] : null;
    const hClear = yBeam !== null ? yBot - yBeam : null;
    out.passageV2 = {
      n: pts.length, xMed, yTop, yBot, hPerson, yBeam,
      pixelRatio: hClear ? +(hPerson / hClear).toFixed(3) : null,
      expected: 0.672,
      deviationPct: hClear ? +(((hPerson / hClear) / 0.672 - 1) * 100).toFixed(1) : null,
    };
  }
}

// ── ④ 螺栓候选窗口裁剪放大 3×（最近邻）──
const cropZoom = (srcFile, outFile, cx, cy, halfW, halfH, zoom) => {
  const img = decodePng(readFileSync(`${FRAMES}/${srcFile}`));
  const X0 = Math.max(0, cx - halfW), X1 = Math.min(img.width, cx + halfW);
  const Y0 = Math.max(0, cy - halfH), Y1 = Math.min(img.height, cy + halfH);
  const w = (X1 - X0) * zoom, h = (Y1 - Y0) * zoom;
  const buf = Buffer.alloc(w * h * 3 + 200);
  // 手写 PNG（无过滤、zlib deflate）
  let o = 0;
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  buf.set(sig, o); o += 8;
  const chunk = (type, data) => {
    buf.writeUInt32BE(data.length, o);
    buf.write(type, o + 4, 'ascii');
    buf.set(data, o + 8);
    const crcTable = [];
    for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; crcTable[n] = c >>> 0; }
    let crc = 0xffffffff;
    for (const byte of Buffer.concat([Buffer.from(type, 'ascii'), data])) crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
    buf.writeUInt32BE(crc >>> 0, o + 8 + data.length);
    o += 12 + data.length;
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  chunk('IHDR', ihdr);
  const rawRows = [];
  for (let y = 0; y < h; y++) {
    const row = Buffer.alloc(1 + w * 3); row[0] = 0;
    const sy = Y0 + Math.floor(y / zoom);
    for (let x = 0; x < w; x++) {
      const sx = X0 + Math.floor(x / zoom);
      const [r, g, b] = img.get(sx, sy);
      row[1 + x * 3] = r; row[2 + x * 3] = g; row[3 + x * 3] = b;
    }
    rawRows.push(row);
  }
  chunk('IDAT', deflateSync(Buffer.concat(rawRows)));
  chunk('IEND', Buffer.alloc(0));
  writeFileSync(`${FRAMES}/${outFile}`, buf.subarray(0, o));
  return { file: outFile, w, h };
};
out.boltCrops = [
  cropZoom('probe-bolt-node-a.png', 'probe-bolt-crop-a.png', 923, 282, 60, 45, 3),
  cropZoom('probe-bolt-node-a.png', 'probe-bolt-crop-b.png', 1255, 351, 60, 45, 3),
];

writeFileSync('docs/acceptance/t028/028.1/tools/pixel-quantify2.result.json', JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
