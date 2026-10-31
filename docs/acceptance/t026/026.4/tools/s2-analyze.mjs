// T026.4 S-2 复证像素判读 v2（离线分析，以像素为准——ASCII 仅定位，本脚本回原尺寸逐像素量化）。
// 用法：
//   node s2-analyze.mjs <placed.png> <empty.png> <rearWin x0:x1> <frontWin x0:x1> <rows y0:y1>
//        [--old <preFix.png> <rearWin x0:x1> <frontWin x0:x1>]
// 判据输出（每轮）：
//   1) 定位：触地行 G（窗内暗像元最底行）→ G-6 暗带宽 → R=((w/2)²+d²)/2d → 轮心 (cx,cy)
//   2) 穿心采样线（轮心行）run 分段：胎环暗带 → 空腔(bg=与空景逐通道|Δ|≤18) → 胎环暗带
//   3) 空腔环形带 r∈[0.05,0.28]m（圈毂之间）逐像素四分类占比：bg/dark(lum<60)/bright(lum≥80)/mid
//   4) 径向辐条射线：0.25° 步进扫 360°，射线 r∈[0.06,0.27]m 非bg占比≥30% 的角带数与带宽
//      （结构性辐条证据，不依赖色彩判读；修前实心盘应为 100% 角度满非bg / 修后离散带）
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

function decodePng(buf) {
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error('not png');
  let pos = 8, width = 0, height = 0, colorType = 6, idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0); height = data.readUInt32BE(4);
      if (data[8] !== 8 || (data[9] !== 2 && data[9] !== 6)) throw new Error(`unsupported png depth=${data[8]} color=${data[9]}`);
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

const lum = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const THR = 18;
const args = process.argv.slice(2);
const parseWin = (s) => { const [a, b] = s.split(':').map(Number); return { x0: a, x1: b }; };

const placed = decodePng(readFileSync(args[0]));
const empty = decodePng(readFileSync(args[1]));

function analyze(img, label, rearW, frontW, rows) {
  const fgAt = (x, y) => {
    const [r1, g1, b1] = img.get(x, y), [r2, g2, b2] = empty.get(x, y);
    return Math.abs(r1 - r2) > THR || Math.abs(g1 - g2) > THR || Math.abs(b1 - b2) > THR;
  };
  const bgAt = (x, y) => !fgAt(x, y);
  const darkAt = (x, y) => lum(img.get(x, y)) < 60 && fgAt(x, y);

  const locate = (win) => {
    // 触地行 G：窗内暗像元 ≥3 的最底行（rows 范围内）
    let G = -1;
    for (let y = rows.y1; y >= rows.y0 && G < 0; y--) {
      let c = 0;
      for (let x = win.x0; x <= win.x1; x++) if (darkAt(x, y)) c++;
      if (c >= 3) G = y;
    }
    if (process.env.S2_DEBUG) console.error(`[dbg] win=${JSON.stringify(win)} rows=${JSON.stringify(rows)} G=${G}`);
    // 轴行 = 暗像元横向展幅最大行（轮外缘 2R 直读——圈/胎侧缘即最外暗像元；
    // 叉/立管在轴高均落圈内不外延，优于弦长公式对底部圆曲的放大）
    let best = null;
    for (let y = G - 40; y >= G - 140; y--) { // 自下而上：实心盘展幅平顶时取最低满幅行（近轴行）
      if (y < rows.y0) continue;
      let l = null, r = null;
      for (let x = win.x0; x <= win.x1; x++) if (darkAt(x, y)) { if (l === null) l = x; r = x; }
      if (l === null) continue;
      const ext = r - l + 1;
      if (!best || ext > best.ext) best = { y, l, r, ext };
    }
    const R = best.ext / 2;
    const cx = Math.round((best.l + best.r) / 2);
    const cy = best.y;
    return { G, ext: best.ext, R, cx, cy, contactResid: G - (cy + R) };
  };

  const out = [];
  for (const [name, win] of [['后轮 rear(左)', rearW], ['前轮 front(右)', frontW]]) {
    const wl = locate(win);
    const { cx, cy, R } = wl;
    const pxPerM = R / 0.35;
    // 1) 穿心采样线
    const x0 = Math.round(Math.max(0, cx - R - 12)), x1 = Math.round(cx + R + 12);
    const segs = [];
    let s = null;
    for (let x = x0; x <= x1; x++) {
      const p = img.get(x, cy);
      const cls = bgAt(x, cy) ? 'bg' : lum(p) < 60 ? 'dark' : lum(p) >= 80 ? 'bright' : 'mid';
      if (!s || s.cls !== cls) { if (s) segs.push(s); s = { cls, x0: x, n: 1 }; } else s.n++;
    }
    if (s) segs.push(s);
    // 2) 空腔环形带
    const rIn = 0.05 * pxPerM, rOut = 0.28 * pxPerM;
    const counts = { bg: 0, dark: 0, bright: 0, mid: 0 };
    let n = 0;
    for (let y = Math.floor(cy - rOut) - 1; y <= Math.ceil(cy + rOut) + 1; y++)
      for (let x = Math.floor(cx - rOut) - 1; x <= Math.ceil(cx + rOut) + 1; x++) {
        const r = Math.hypot(x - cx, y - cy);
        if (r < rIn || r > rOut) continue;
        n++;
        if (bgAt(x, y)) counts.bg++;
        else { const l = lum(img.get(x, y)); if (l < 60) counts.dark++; else if (l >= 80) counts.bright++; else counts.mid++; }
      }
    // 3) 径向辐条射线（0.25° 步进）
    const rayIn = 0.06 * pxPerM, rayOut = 0.27 * pxPerM;
    const angles = [];
    for (let a = 0; a < 360; a += 0.25) {
      const rad = a * Math.PI / 180;
      let hit = 0, tot = 0;
      for (let rr = rayIn; rr <= rayOut; rr += 1) {
        const x = Math.round(cx + rr * Math.cos(rad)), y = Math.round(cy - rr * Math.sin(rad));
        if (x < 0 || y < 0 || x >= img.width || y >= img.height) continue;
        tot++; if (!bgAt(x, y)) hit++;
      }
      angles.push(hit / tot);
    }
    // 角带聚合：连续 frac≥0.3
    const bands = [];
    let bStart = -1;
    for (let i = 0; i <= angles.length; i++) {
      const f = angles[i % angles.length] >= 0.3;
      if (f && bStart < 0) bStart = i;
      if (!f && bStart >= 0) {
        const len = i - bStart;
        if (len >= 2) bands.push({ deg: +(bStart * 0.25).toFixed(2), widthDeg: +(len * 0.25).toFixed(2), meanFrac: +(angles.slice(bStart, i).reduce((a2, b2) => a2 + b2, 0) / len).toFixed(2) });
        bStart = -1;
      }
    }
    const fullCircle = angles.filter((f) => f >= 0.95).length / angles.length;
    out.push({
      name, win, ...wl, pxPerM: +pxPerM.toFixed(0),
      scanLine: segs.map((sg) => `${sg.cls}×${sg.n}`).join(' → '),
      annulus: { n, ...counts, bgPct: +(counts.bg / n * 100).toFixed(1), darkPct: +(counts.dark / n * 100).toFixed(1), brightPct: +(counts.bright / n * 100).toFixed(1), midPct: +(counts.mid / n * 100).toFixed(1) },
      spokes: { bands: bands.length, fullCirclePct: +(fullCircle * 100).toFixed(1), detail: bands },
    });
  }
  console.log(`\n══ ${label} ══`);
  for (const w of out) {
    console.log(`${w.name}: 窗x[${w.win.x0}-${w.win.x1}] 触地G=${w.G} 轴行展幅=${w.ext}px → R=${w.R}px 心=(${w.cx},${w.cy}) (${w.pxPerM}px/m) 触地残差=${w.contactResid}px`);
    console.log(`  穿心线: ${w.scanLine}`);
    console.log(`  空腔环带(r 0.05-0.28m, n=${w.annulus.n}): bg ${w.annulus.bgPct}% / dark ${w.annulus.darkPct}% / bright ${w.annulus.brightPct}% / mid ${w.annulus.midPct}%`);
    console.log(`  辐条射线: 离散角带 ${w.spokes.bands} 个, 满圈实心占比 ${w.spokes.fullCirclePct}%`);
    console.log(`  角带明细: ${w.spokes.detail.map((bb2) => `${bb2.deg}°(w${bb2.widthDeg}°,f${bb2.meanFrac})`).join(' ')}`);
  }
  return out;
}

const rowsArg = parseWin(args[4]);
const rows = { y0: rowsArg.x0, y1: rowsArg.x1 };
analyze(placed, `修复后 ${args[0].split('/').pop()}`, parseWin(args[2]), parseWin(args[3]), rows);
const oldIdx = args.indexOf('--old');
if (oldIdx >= 0) {
  const oldPng = decodePng(readFileSync(args[oldIdx + 1]));
  analyze(oldPng, `修复前对照 ${args[oldIdx + 1].split('/').pop()}`, parseWin(args[oldIdx + 2]), parseWin(args[oldIdx + 3]), rows);
}
