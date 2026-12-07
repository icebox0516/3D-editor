// 验收自写（review 目录内）：竖纹塔 low（shader 画翼板）vs high（几何翼板）列均值剖面的周期与相位。
// 用法：node temp/building-probe/review/fin-phase.mjs <dir> [distance=110] [x0 x1]（可显式给定楼体正面列范围）
// 取证帧机位正面朝向 +Z 面（相机 x = 塔心 x），列方向节距均匀。
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
const argv = process.argv.slice(2).filter((x) => !x.startsWith('--shift='));
const [dir, dArg, x0Arg, x1Arg] = argv;
const forcedShift = Number(process.argv.find((x) => x.startsWith('--shift='))?.slice(8) ?? 0);
const distance = dArg ?? '110';
function decode(file) {
  const buf = readFileSync(file);
  let o = 8, w = 0, h = 0, ct = 0; const idat = [];
  while (o < buf.length) { const len = buf.readUInt32BE(o); const t = buf.toString('ascii', o + 4, o + 8); const d = buf.subarray(o + 8, o + 8 + len);
    if (t === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); ct = d[9]; } else if (t === 'IDAT') idat.push(d); else if (t === 'IEND') break; o += 12 + len; }
  const bpp = ct === 6 ? 4 : ct === 2 ? 3 : 0;
  if (!bpp) throw new Error('unsupported color type ' + ct);
  const raw = inflateSync(Buffer.concat(idat)); const stride = w * bpp; const px = Buffer.alloc(h * stride); let pos = 0;
  for (let y = 0; y < h; y++) { const f = raw[pos++]; const rs = y * stride;
    for (let x = 0; x < stride; x++) { const l = x >= bpp ? px[rs + x - bpp] : 0; const u = y > 0 ? px[rs - stride + x] : 0; const ul = y > 0 && x >= bpp ? px[rs - stride + x - bpp] : 0; const v = raw[pos + x]; let r;
      if (f === 0) r = v; else if (f === 1) r = v + l; else if (f === 2) r = v + u; else if (f === 3) r = v + ((l + u) >> 1); else { const p = l + u - ul; const pa = Math.abs(p - l); const pb = Math.abs(p - u); const pc = Math.abs(p - ul); r = v + (pa <= pb && pa <= pc ? l : pb <= pc ? u : ul); } px[rs + x] = r & 0xff; } pos += stride; }
  return { w, h, px, stride, bpp };
}
// 行带：塔身立面中段（避开顶部冠圈与底部大堂段）。
const Y0 = 150, Y1 = 620;
const low = decode(`${dir}/ribbed_tower-d${distance}-low.png`);
const high = decode(`${dir}/ribbed_tower-d${distance}-high.png`);
if (low.w !== high.w || low.h !== high.h) throw new Error('尺寸不一致');
const { w } = low;
const lumaAt = (img, x, y) => { const i = y * img.stride + x * img.bpp; return 0.299 * img.px[i] + 0.587 * img.px[i + 1] + 0.114 * img.px[i + 2]; };
function columnStats(img) {
  const luma = new Float64Array(w), sd = new Float64Array(w);
  for (let x = 0; x < w; x++) { let s = 0, s2 = 0;
    for (let y = Y0; y < Y1; y++) { const v = lumaAt(img, x, y); s += v; s2 += v * v; }
    luma[x] = s / (Y1 - Y0); sd[x] = Math.sqrt(Math.max(0, s2 / (Y1 - Y0) - luma[x] * luma[x])); }
  return { luma, sd };
}
const sHigh = columnStats(high);
let x0, x1;
if (x0Arg && x1Arg) { x0 = +x0Arg; x1 = +x1Arg; }
else {
  // 楼体列 = 列内纵向标准差大（楼层横线/逐格明暗）；天空列平滑。取超过阈值的以画面中心为准的最长连续段。
  const center = w / 2; const sorted = Float64Array.from(sHigh.sd).sort(); const skySd = sorted[20]; const thr = Math.max(skySd * 3, 4);
  let run = null; const runs = [];
  for (let x = 0; x <= w; x++) { const on = x < w && sHigh.sd[x] > thr; if (on && run === null) run = x; if (!on && run !== null) { runs.push([run, x - 1]); run = null; } }
  // 以列范围中点最接近画面中心者为塔身正面
  runs.sort((p, q) => Math.abs((p[0] + p[1]) / 2 - center) - Math.abs((q[0] + q[1]) / 2 - center));
  [x0, x1] = runs[0];
  console.log(`列内纵向标准差阈值 ${thr.toFixed(1)}（天空列 sd≈${skySd.toFixed(1)}）；候选连续段 ${runs.slice(0, 4).map((r) => r.join('-')).join(' ')}`);
}
console.log(`楼体正面列范围 x=${x0}..${x1}（宽 ${x1 - x0 + 1}px；端点列均值 sd = ${sHigh.sd[x0]?.toFixed(1)} / ${sHigh.sd[x1]?.toFixed(1)}）`);
const a = x0 + 6, b = x1 - 6, n = b - a + 1;
function detrend(v) { let sx = 0, sy = 0, sxx = 0, sxy = 0; for (let i = 0; i < n; i++) { sx += i; sy += v[i]; sxx += i * i; sxy += i * v[i]; }
  const m = (n * sxx - sx * sx) === 0 ? 0 : (n * sxy - sx * sy) / (n * sxx - sx * sx), c = (sy - m * sx) / n; return Float64Array.from(v, (_, i) => v[i] - (m * i + c)); }
const sLow = columnStats(low);
// --shift=k 自检：把 low 剖面循环平移 k 列（右移），相位差应报出 ≈ k。
const pLow = detrend(Float64Array.from({ length: n }, (_, i) => sLow.luma[a + ((i - forcedShift % n + n) % n)]));
const pHigh = detrend(Float64Array.from({ length: n }, (_, i) => sHigh.luma[a + i]));
// DFT 扫描：周期 5..30px 步长 0.01px，取幅值最大者（去均值后主频）。
function dftPeriod(p) {
  let best = { T: 0, amp: 0 }; const mean = p.reduce((s, v) => s + v, 0) / n;
  for (let T = 5; T <= 30; T += 0.01) { let re = 0, im = 0; for (let i = 0; i < n; i++) { const ph = 2 * Math.PI * i / T; re += (p[i] - mean) * Math.cos(ph); im -= (p[i] - mean) * Math.sin(ph); }
    const amp = Math.hypot(re, im) / n; if (amp > best.amp) best = { T, amp }; }
  return best;
}
const dLow = dftPeriod(pLow), dHigh = dftPeriod(pHigh);
// 互相关求相位差：lag 使 mean(pHigh[i]·pLow[i+lag]) 最大，lag ∈ [−P, P]（含 P 的整数取整 + 2px 余量）。
const P = dHigh.T;
const corr = new Map();
for (let lag = -Math.round(P) - 2; lag <= Math.round(P) + 2; lag++) { let s = 0, cnt = 0; for (let i = 0; i < n; i++) { const j = i + lag; if (j < 0 || j >= n) continue; s += pHigh[i] * pLow[j]; cnt++; } corr.set(lag, s / cnt); }
let bestLag = 0; for (const [lag, c] of corr) if (c > corr.get(bestLag)) bestLag = lag;
const cm = corr.get(bestLag - 1), c0 = corr.get(bestLag), cp = corr.get(bestLag + 1); const d2 = cm - 2 * c0 + cp; const subLag = d2 !== 0 ? (cm - cp) / (2 * d2) : 0;
const lagPx = bestLag + subLag;
function corr0(u, v) { let suv = 0, su2 = 0, sv2 = 0; for (let i = 0; i < n; i++) { suv += u[i] * v[i]; su2 += u[i] * u[i]; sv2 += v[i] * v[i]; } return suv / Math.sqrt(su2 * sv2); }
const rms = (p) => Math.sqrt(p.reduce((s, v) => s + v * v, 0) / n);
// 条纹对比度：按各自主周期折叠平均后的峰谷差
function foldContrast(p, T) { const bins = 32; const acc = new Float64Array(bins); const cnt = new Float64Array(bins); for (let i = 0; i < n; i++) { const k = Math.floor(((i / T) % 1) * bins) % bins; acc[k] += p[i]; cnt[k] += 1; } const prof = Array.from(acc, (s, k) => cnt[k] ? s / cnt[k] : 0); return Math.max(...prof) - Math.min(...prof); }
console.log(`条纹主周期（DFT）  low = ${dLow.T.toFixed(2)} px（幅 ${dLow.amp.toFixed(2)}）   high = ${dHigh.T.toFixed(2)} px（幅 ${dHigh.amp.toFixed(2)}）   周期相对差 = ${(Math.abs(dLow.T - dHigh.T) / dHigh.T * 100).toFixed(1)}%`);
console.log(`相位差（互相关峰滞后，high 相对 low；正 = high 条纹相对 low 右移）= ${lagPx.toFixed(2)} px   判据 |Δφ| ≤ 周期/4 = ${(P / 4).toFixed(2)} px → ${Math.abs(lagPx) <= P / 4 ? '达成' : '未达成'}`);
console.log(`零滞后剖面相关系数 = ${corr0(pLow, pHigh).toFixed(3)}；最佳滞后相关系数 = ${(corr.get(bestLag) / Math.sqrt(pHigh.reduce((s, v) => s + v * v, 0) / n * (pLow.reduce((s, v) => s + v * v, 0) / n))).toFixed(3)}`);
console.log(`剖面 RMS low=${rms(pLow).toFixed(2)} high=${rms(pHigh).toFixed(2)}；折叠条纹峰谷差 low=${foldContrast(pLow, dLow.T).toFixed(2)} high=${foldContrast(pHigh, dHigh.T).toFixed(2)}（亮度级）`);
