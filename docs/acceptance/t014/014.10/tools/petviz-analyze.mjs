// T014.10 复验轮 Phase A1 读回分析：petviz 八模式帧 → 花卡 blob 检测 + 卡身份匹配
// （相机投影 vs tmp-flower-cards.json 14 卡四角）+ 逐卡/聚合值统计 + JS 锚（SDF 数学
// float64 移植——与 tmp-flower-cards.json 同卡数据）比对。
// 通道完整性：G≈0.5 标记 ∧ |R+B−255|≤3；花域 blob = mask 帧 R>200∧G∈[120,135]∧B<60
// 连通域（≥20px）；叶域恒 (0,128,255) 不入窗。
// 用法：node petviz-analyze.mjs <OUT-dir>（读 probe-petviz-<mode>.png × 8 + tmp-petviz-cam.json + tmp-flower-cards.json）
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '../../../../..');
const OUT = process.argv[2] ? resolve(process.argv[2]) : ROOT;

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

// ── 相机投影（列主文 4×4）──────────────────────────────────────────────────────
const camRaw = JSON.parse(readFileSync(resolve(ROOT, 'tmp-petviz-cam.json'), 'utf8'));
const cam = typeof camRaw === 'string' ? JSON.parse(camRaw) : camRaw;
const { proj: P, view: V, rect } = cam;
function project(p) {
  // 视图变换（列主文）
  const cx = V[0] * p[0] + V[4] * p[1] + V[8] * p[2] + V[12];
  const cy = V[1] * p[0] + V[5] * p[1] + V[9] * p[2] + V[13];
  const cz = V[2] * p[0] + V[6] * p[1] + V[10] * p[2] + V[14];
  const cw = V[3] * p[0] + V[7] * p[1] + V[11] * p[2] + V[15];
  const ex = cx / cw, ey = cy / cw, ez = cz / cw;
  // 投影（列主文）+ 透视除（w = row3）
  const nx = P[0] * ex + P[4] * ey + P[8] * ez + P[12];
  const ny = P[1] * ex + P[5] * ey + P[9] * ez + P[13];
  const nz = P[2] * ex + P[6] * ey + P[10] * ez + P[14];
  const nw = P[3] * ex + P[7] * ey + P[11] * ez + P[15];
  const ndcX = nx / nw, ndcY = ny / nw;
  return { x: rect.l + (ndcX * 0.5 + 0.5) * rect.w, y: rect.t + (-ndcY * 0.5 + 0.5) * rect.h, z: nz };
}

// ── JS 锚：花 SDF 数学 float64 移植（与 GARD_FLOWER_SITE/ALPHA 逐式）──────────
const W_MID = (0.05 + 0.08) / 2; // GARDENIA_FLOWER_CARD_W_MID = (MIN + (MIN+SPAN))/2 = 0.065
const ASP = 1 / 0.85;
const fr1 = (x) => x - Math.floor(x);
function siteJS(s, t, ph) {
  const sigT = 0.90 + 0.06 * fr1(ph * 7.3 + 0.41);
  const sigS = 0.93 + 0.08 * fr1(ph * 6.1 + 0.23);
  const ky = Math.floor(t / sigT + 0.5);
  const rh = fr1(Math.sin(ky * 293.3 + 37.9 + ph * 7.3) * 43758.5453);
  const tv = t - ky * sigT;
  const tc = (s - rh * sigS) / sigS;
  const km = Math.floor(tc + 0.5);
  const l = (tc - km) * sigS;
  const hm = fr1(Math.sin((ky * 7.0 + km) * 293.3 + 37.9 + ph * 6.1) * 43758.5453);
  const present = 0.02 <= fr1(hm * 7.3) ? 1 : 0;
  return { l, tv: tv * ASP, hm, present };
}
function flowerJS(s, t, ph) {
  const si = siteJS(s, t, ph);
  const bx = si.l, by = si.tv;
  const d = Math.hypot(bx, by);
  const rb = 0.44 + 0.04 * fr1(si.hm * 6.11);
  const budOn = fr1(si.hm * 5.71) <= 0.18 ? 1 : 0;
  const budR = rb * (0.32 + 0.06 * fr1(si.hm * 9.31));
  const rot = fr1(si.hm * 7.61) * 6.28318;
  const tw = rot + (0.5 * d) / Math.max(rb, 0.0001);
  const cr = Math.cos(tw), sr = Math.sin(tw);
  const zx = bx * cr + by * sr, zy = by * cr - bx * sr;
  const z2x = zx * zx - zy * zy, z2y = 2 * zx * zy;
  const z3x = z2x * zx - z2y * zy, z3y = z2x * zy + z2y * zx;
  const re6 = z3x * z3x - z3y * z3y;
  const r2 = Math.max(bx * bx + by * by, 1e-6);
  const c6raw = re6 / (r2 * r2 * r2);
  const c6 = Math.min(1, Math.max(-1, c6raw));
  const pet = Math.min(1, Math.max(0, 0.5 + 0.5 * c6));
  const petraw = 0.5 + 0.5 * c6raw;
  const kf = 0.10 + 0.04 * fr1(si.hm * 8.53);
  const rad = rb * (kf + (0.94 - kf) * Math.pow(pet, 0.72));
  const valley = 1 - smoothstep(0.30, 0.62, pet);
  const cyxR = rb * (1.12 + 0.18 * fr1(si.hm * 3.29));
  const cyxE = -1 + (cyxR - d + 1) * (valley * si.present * (1 - budOn));
  const discO = -1 + (rad - d + 1) * (si.present * (1 - budOn));
  const discB = -1 + (budR - d + 1) * (si.present * budOn);
  const alpha = Math.min(1, Math.max(0, Math.max(Math.max(discO, cyxE), discB) / 0.03 + 0.5));
  return { si, d, rb, budOn, c6raw, c6, pet, petraw, rad, alpha };
}
function smoothstep(a, b, x) { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }

// ── 卡数据（tmp-flower-cards.json）→ 期望投影 + 锚场统计 ────────────────────────
const cards = JSON.parse(readFileSync(resolve(ROOT, 'tmp-flower-cards.json'), 'utf8')).cards;
const cardInfo = cards.map((c, ci) => {
  const corners = c.quad.map((q) => {
    const axisLen = Math.hypot(q.n[2], -q.n[0]) || 1; // normalize(cross(UP,n)) = (n.z,0,-n.x)/len
    const ax = q.n[2] / axisLen, az = -q.n[0] / axisLen;
    const s = (q.p[0] * ax + q.p[2] * az) / W_MID;
    return { s, v: q.v, proj: project(q.p) };
  });
  const ctr = {
    x: (c.quad[0].p[0] + c.quad[1].p[0] + c.quad[2].p[0] + c.quad[3].p[0]) / 4,
    y: (c.quad[0].p[1] + c.quad[1].p[1] + c.quad[2].p[1] + c.quad[3].p[1]) / 4,
    z: (c.quad[0].p[2] + c.quad[1].p[2] + c.quad[2].p[2] + c.quad[3].p[2]) / 4,
  };
  const cp = project([ctr.x, ctr.y, ctr.z]);
  // 锚场统计：uv 网格 24×24 双线性（s 沿角线性 / v 3→5.95 / u = rand）
  const ph = c.rand;
  const N = 24;
  let petSum = 0, petMin = 1, petMax = 0, cov = 0, cnt = 0, alphaSum = 0, petrawOOO = 0, c6rawOOO = 0;
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const a = (i + 0.5) / N, b = (j + 0.5) / N; // a: 0→corner0..1 边向；b: 3→5.95 向
    const sBot = corners[0].s * (1 - a) + corners[1].s * a;
    const sTop = corners[3].s * (1 - a) + corners[2].s * a;
    const s = sBot * (1 - b) + sTop * b;
    const v = 3 + b * 2.95;
    const f = flowerJS(s, v, ph);
    petSum += f.pet; alphaSum += f.alpha; cnt++;
    if (f.pet < petMin) petMin = f.pet;
    if (f.pet > petMax) petMax = f.pet;
    if (f.alpha >= 0.5) cov++;
    if (f.petraw < 0 || f.petraw > 1) petrawOOO++;
    if (f.c6raw < -1 || f.c6raw > 1) c6rawOOO++;
  }
  return { ci, ph, center: cp, corners: corners.map((k) => ({ x: k.proj.x, y: k.proj.y })), anchor: { petMean: petSum / cnt, petMin, petMax, alphaCov: cov / cnt, alphaMean: alphaSum / cnt, petrawOutOfDomain: petrawOOO / cnt, c6rawOutOfDomain: c6rawOOO / cnt } };
});

// ── mask 帧 blob 检测 ────────────────────────────────────────────────────────
const mask = decodePng(readFileSync(resolve(OUT, 'probe-petviz-mask.png')));
const isG = (g) => g >= 118 && g <= 138;
// 分析域限主视口 canvas 矩形（UI 区橙/蓝假阳性剔除）
const CX0 = Math.round(rect.l), CX1 = Math.round(rect.l + rect.w), CY0 = Math.round(rect.t), CY1 = Math.round(rect.t + rect.h);
const flowerPx = new Set();
let leafPx = 0;
for (let y = CY0; y < CY1; y++) for (let x = CX0; x < CX1; x++) {
  const i = (y * mask.width + x) * 3;
  const r = mask.data[i], g = mask.data[i + 1], b = mask.data[i + 2];
  if (!isG(g)) continue;
  if (Math.abs(r + b - 255) > 6) continue;
  if (r > 200 && b < 60) flowerPx.add(x + ',' + y);
  else if (r < 8 && b > 247) leafPx++;
}
// 连通域（4-邻接 flood fill）
const blobs = [];
const seen = new Set();
for (const key of flowerPx) {
  if (seen.has(key)) continue;
  const stack = [key]; seen.add(key);
  const pts = [];
  while (stack.length) {
    const k = stack.pop(); pts.push(k);
    const [x, y] = k.split(',').map(Number);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nk = (x + dx) + ',' + (y + dy);
      if (flowerPx.has(nk) && !seen.has(nk)) { seen.add(nk); stack.push(nk); }
    }
  }
  if (pts.length >= 20) {
    let sx = 0, sy = 0;
    for (const k of pts) { const [x, y] = k.split(',').map(Number); sx += x; sy += y; }
    blobs.push({ px: pts, cx: sx / pts.length, cy: sy / pts.length, size: pts.length });
  }
}
// 卡身份匹配（贪心最近）
const matches = [];
const usedBlob = new Set();
for (const ci of cardInfo.map((c) => c.ci)) {
  const info = cardInfo[ci];
  let best = -1, bd = 1e9;
  blobs.forEach((bl, bi) => {
    if (usedBlob.has(bi)) return;
    const d = Math.hypot(bl.cx - info.center.x, bl.cy - info.center.y);
    if (d < bd) { bd = d; best = bi; }
  });
  if (best >= 0 && bd < 40) { usedBlob.add(best); matches.push({ card: ci, blob: best, dist: +bd.toFixed(1) }); }
}

// ── 模式帧统计（逐 blob 像素 R→v；通道完整性校验）────────────────────────────
const modes = ['siw', 'd', 'c6raw', 'pet', 'pow', 'rad', 'alpha'];
const readStats = {};
for (const mode of modes) {
  const img = decodePng(readFileSync(resolve(OUT, `probe-petviz-${mode}.png`)));
  const perBlob = [];
  let integBad = 0, total = 0;
  for (const m of matches) {
    const bl = blobs[m.blob];
    const vs = [];
    for (const k of bl.px) {
      const [x, y] = k.split(',').map(Number);
      const i = (y * img.width + x) * 3;
      const r = img.data[i], g = img.data[i + 1], b = img.data[i + 2];
      total++;
      if (!isG(g) || Math.abs(r + b - 255) > 6) { integBad++; continue; }
      vs.push(r / 255);
    }
    vs.sort((a, b) => a - b);
    const q = (p) => vs[Math.min(vs.length - 1, Math.floor(p * vs.length))];
    perBlob.push({
      card: m.card, dist: m.dist, n: vs.length,
      vMin: vs[0], vMax: vs[vs.length - 1], vMean: vs.reduce((a, b) => a + b, 0) / vs.length,
      vP10: q(0.1), vMed: q(0.5), vP90: q(0.9),
      fracV0: vs.filter((v) => v < 0.02).length / vs.length,
      fracCov: mode === 'alpha' ? vs.filter((v) => v >= 0.5).length / vs.length : undefined,
    });
  }
  const all = perBlob.flatMap((p) => [p.vMean]);
  readStats[mode] = {
    perBlob,
    agg: {
      blobs: perBlob.length, pxTotal: total, integBadPct: total ? +(100 * integBad / total).toFixed(2) : null,
      vMeanOfMeans: all.length ? +(all.reduce((a, b) => a + b, 0) / all.length).toFixed(4) : null,
      covAll: mode === 'alpha' && perBlob.length ? +(perBlob.reduce((a, p) => a + (p.fracCov || 0) * p.n, 0) / perBlob.reduce((a, p) => a + p.n, 0)).toFixed(4) : undefined,
    },
  };
}

const result = {
  tool: 'petviz-analyze.mjs (T014.10 复验轮 Phase A1)',
  frame: `${mask.width}x${mask.height}`,
  canvasRect: rect,
  blobs: blobs.map((b) => ({ cx: +b.cx.toFixed(1), cy: +b.cy.toFixed(1), size: b.size })),
  blobCount: blobs.length, leafDomainPx: leafPx,
  matches,
  unmatchedCards: cardInfo.filter((c) => !matches.some((m) => m.card === c.ci)).map((c) => c.ci),
  anchor: cardInfo.map((c) => ({ card: c.ci, ph: +c.ph.toFixed(4), expCenter: { x: +c.center.x.toFixed(1), y: +c.center.y.toFixed(1) }, ...Object.fromEntries(Object.entries(c.anchor).map(([k, v]) => [k, +v.toFixed(4)])) })),
  reads: readStats,
};
console.log(JSON.stringify(result, null, 1));
