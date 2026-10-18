// T014.10R Step 2 CPU 复算先验：单朵卡心锚定修复验证（几何真值锚——修复后 build 直读）
//
// 验证面（修复即仲裁——CPU 验证不过不开浏览器）：
//   ① 锚定精确性：每张花卡 uv.x（= aLeafRand）=== dot(卡心, normalize(cross(UP, 法线)))/W_MID
//     （shader 重建轴逐位对账——Step 1 dot=+1 ×14/14 的修复后复验）；
//   ② 每卡位点数 = 1：α≥0.5 掩膜 4-连通分量恰 1（位点阵折叠废止——单朵）；
//   ③ 朵心偏移 ≤ 0.05 卡宽：α≥0.5 掩膜质心（卡内 bx/by 坐标）偏移量；
//   ④ 朵形各向同性：横向/纵向有效半径比（物理米口径——by 名义折算 1 by 单位 = L 米）；
//   ⑤ α≥0.5 覆盖恢复圆盘量级（预期 ~30–45%——修复前 43.3% 为压扁横带口径）；
//   ⑥ hash 链分布质量：fract(s_c·4093.7) 散列预处理后 Rb/budOn/age/rot 在 14 实卡
//     + 密集 s_c 扫描域的分布（直入 fract(ph·k) 小系数链的对照组读数）；
//   ⑦ 深度守卫安全：|s_c| 全卡 > 0.0001（abs 判零通过）+ SIMPLE 版覆盖同判。
//
// 精度口径：JS double；GLSL 常量按 fmt() 五位截断字面量（ASP2 = 0.33898、VC = 4.475）。
//
// 跑法：npx tsx docs/acceptance/t014/014.10/tools/step2-anchor-verify.mjs
//   （产物：同目录 step2-anchor-gardenia.json）
import { writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildGardeniaGeometry, GARDENIA_FLOWER_CARD_W_MID } from '../../../../../src/runtime/procedural/tree/gardenia/gardeniaGeometry';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets/shapeFamily';

const HERE = dirname(fileURLToPath(import.meta.url));
const W_MID = GARDENIA_FLOWER_CARD_W_MID; // 0.065
const ASP2 = 1 / 2.95; // 纵向 v 单位→卡宽单位名义折算（GLSL 字面 0.33898）
const VC = 4.475; // 卡心 v = (3.0 + 5.95) / 2
const ASP2_GLSL = 0.33898; // fmt() 五位截断——GLSL 实际字面量
const UP = { x: 0, y: 1, z: 0 };
const fr1 = (x) => x - Math.floor(x);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const mix = (a, b, m) => a + (b - a) * m;
const step = (edge, x) => (x >= edge ? 1 : 0);

// ── 修复后 gardFSite / gardFlowerAlpha（High 全形）逐行移植——GARD_FLOWER_SITE 新形态 ──
function gardSiteNew(s, t, ph) {
  const hm = fr1(ph * 4093.7); // 散列预处理（乘法散列——CPU/GPU 逐位一致）
  return { bx: s - ph, by: (t - VC) * ASP2_GLSL, hm, present: 1 }; // present 恒 1（株级疏布归 3a 人口层）
}
function gardFlowerAlphaHigh(s, t, ph) {
  const si = gardSiteNew(s, t, ph);
  const bx = si.bx, by = si.by;
  const d = Math.hypot(bx, by);
  const Rb = 0.44 + 0.04 * fr1(si.hm * 6.11);
  const budOn = step(fr1(si.hm * 5.71), 0.18);
  const budR = Rb * (0.32 + 0.06 * fr1(si.hm * 9.31));
  const rot = fr1(si.hm * 7.61) * 6.28318;
  const tw = rot + 0.5 * d / Math.max(Rb, 0.0001);
  const cr = Math.cos(tw), sr = Math.sin(tw);
  const zx = bx * cr + by * sr, zy = by * cr - bx * sr;
  const z2x = zx * zx - zy * zy, z2y = 2 * zx * zy;
  const z3x = z2x * zx - z2y * zy, z3y = z2x * zy + z2y * zx;
  const re6 = z3x * z3x - z3y * z3y;
  const r2 = Math.max(bx * bx + by * by, 0.000001);
  const c6 = clamp(re6 / (r2 * r2 * r2), -1, 1); // 三守卫（014.10 修复轮硬化保持）
  const pet = clamp(0.5 + 0.5 * c6, 0, 1);
  const kf = 0.10 + 0.04 * fr1(si.hm * 8.53);
  const rad = Rb * (kf + (0.94 - kf) * Math.pow(pet, 0.72));
  const valley = 1 - smoothstep(0.30, 0.62, pet);
  const cyxR = Rb * (1.12 + 0.18 * fr1(si.hm * 3.29));
  const cyxE = mix(-1, cyxR - d, valley * si.present * (1 - budOn));
  const discO = mix(-1, rad - d, si.present * (1 - budOn));
  const discB = mix(-1, budR - d, si.present * budOn);
  const alpha = clamp(Math.max(Math.max(discO, cyxE), discB) / 0.03 + 0.5, 0, 1);
  return { si, d, Rb, budOn, rad, cyxR, alpha };
}
// SIMPLE 版（Mid/Low 表面 + 三档深度——盘级 alpha 同源锚定）
function gardFlowerAlphaSimple(s, t, ph) {
  const si = gardSiteNew(s, t, ph);
  const bx = si.bx, by = si.by;
  const d = Math.hypot(bx, by);
  const Rb = 0.44 + 0.04 * fr1(si.hm * 6.11);
  const budOn = step(fr1(si.hm * 5.71), 0.18);
  const budR = Rb * (0.32 + 0.06 * fr1(si.hm * 9.31));
  const discR = Rb * 0.88;
  const discO = mix(-1, discR - d, si.present * (1 - budOn));
  const discB = mix(-1, budR - d, si.present * budOn);
  return clamp(Math.max(discO, discB) / 0.03 + 0.5, 0, 1);
}

// ── 几何真值提取（uv.y∈[3,6) 的 6 顶点块 = 花卡——arb-siter 同法）──
function extractFlowerCards(geo, label) {
  const pos = geo.getAttribute('position');
  const nrm = geo.getAttribute('normal');
  const uv = geo.getAttribute('uv');
  const rand = geo.getAttribute('aLeafRand');
  const n = pos.count;
  const cards = [];
  let i = 0;
  while (i < n) {
    if (uv.getY(i) >= 3.0 && uv.getY(i) < 6.0) {
      const block = [];
      let j = i;
      while (j < n && uv.getY(j) >= 3.0 && uv.getY(j) < 6.0 && block.length < 6) { block.push(j); j++; }
      if (block.length !== 6) throw new Error(`${label}: 花卡块不完整 @${i}`);
      const g = (k) => ({ p: { x: pos.getX(k), y: pos.getY(k), z: pos.getZ(k) }, n: { x: nrm.getX(k), y: nrm.getY(k), z: nrm.getZ(k) }, u: uv.getX(k), v: uv.getY(k), r: rand.getX(k) });
      const r0 = g(block[0]), r1 = g(block[1]), t1 = g(block[2]), t0 = g(block[5]);
      if (Math.abs(r0.v - 3.0) > 1e-4 || Math.abs(t1.v - 5.95) > 1e-4) throw new Error(`${label}: 卡 v 域异常`);
      const anchorSet = new Set([r0.r, r1.r, t1.r, t0.r, rand.getX(block[3]), rand.getX(block[4])]);
      if (anchorSet.size !== 1) throw new Error(`${label}: 卡锚不一致`);
      if (r0.u !== r0.r) throw new Error(`${label}: uv.x ≠ aLeafRand（双消费断裂）`);
      cards.push({ r0, r1, t1, t0, nrm: r0.n, anchor: r0.r });
      i = j;
    } else i++;
  }
  return cards;
}

const sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
const dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
const norm3 = (a) => { const l = Math.hypot(a.x, a.y, a.z); return { x: a.x / l, y: a.y / l, z: a.z / l }; };
const cross = (a, b) => ({ x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x });
function shaderAxisOf(nrm) { return norm3(cross(UP, nrm)); }

/** α≥0.5 掩膜 4-连通分量计数 */
function connectedComponents(mask, W, H) {
  const seen = new Uint8Array(W * H);
  let comps = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const k = y * W + x;
    if (!mask[k] || seen[k]) continue;
    comps++;
    const stack = [k];
    seen[k] = 1;
    while (stack.length) {
      const c = stack.pop();
      const cx = c % W, cy = (c / W) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx, ny = cy + dy;
        if (nx < 0 || nx >= W || ny < 0 || ny >= H) continue;
        const nk = ny * W + nx;
        if (mask[nk] && !seen[nk]) { seen[nk] = 1; stack.push(nk); }
      }
    }
  }
  return comps;
}

// ── 逐卡分析 ──
const N = 64;
function analyzeCard(c, ci) {
  const ph = c.anchor;
  const wShader = shaderAxisOf(c.nrm);
  const sOf = (p) => dot(p, wShader) / W_MID;
  const sR0 = sOf(c.r0.p), sR1 = sOf(c.r1.p), sT1 = sOf(c.t1.p), sT0 = sOf(c.t0.p);
  const center = {
    x: (c.r0.p.x + c.r1.p.x + c.t1.p.x + c.t0.p.x) / 4,
    y: (c.r0.p.y + c.r1.p.y + c.t1.p.y + c.t0.p.y) / 4,
    z: (c.r0.p.z + c.r1.p.z + c.t1.p.z + c.t0.p.z) / 4,
  };
  const sCenter = sOf(center);
  const anchorErr = Math.abs(ph - sCenter); // 锚定精确性（shader 重建轴 vs 几何存储锚）
  const widthM = Math.hypot(c.r1.p.x - c.r0.p.x, c.r1.p.y - c.r0.p.y, c.r1.p.z - c.r0.p.z);
  const lenM = Math.hypot(c.t0.p.x - c.r0.p.x, c.t0.p.y - c.r0.p.y, c.t0.p.z - c.r0.p.z);
  // 64×64 采样（s 双线性 = 卡平面仿射精确；v 双线性）
  const mask = new Uint8Array(N * N);
  let cov = 0, covSimple = 0, aSum = 0, aPeak = 0;
  let minBx = 9, maxBx = -9, minBy = 9, maxBy = -9;
  let sumBx = 0, sumBy = 0, sumBx2 = 0, sumBy2 = 0, area = 0; // 质心 + 二阶矩（bp 单位）
  for (let bi = 0; bi < N; bi++) {
    const b = (bi + 0.5) / N;
    const v = 3.0 + b * 2.95;
    for (let ai = 0; ai < N; ai++) {
      const a = (ai + 0.5) / N;
      const sBot = sR0 * (1 - a) + sR1 * a;
      const sTop = sT0 * (1 - a) + sT1 * a;
      const s = sBot * (1 - b) + sTop * b;
      const r = gardFlowerAlphaHigh(s, v, ph);
      if (r.alpha >= 0.5) {
        const k = bi * N + ai;
        mask[k] = 1;
        cov++;
        const bx = s - ph, by = (v - VC) * ASP2_GLSL;
        minBx = Math.min(minBx, bx); maxBx = Math.max(maxBx, bx);
        minBy = Math.min(minBy, by); maxBy = Math.max(maxBy, by);
        sumBx += bx; sumBy += by; sumBx2 += bx * bx; sumBy2 += by * by; area++;
      }
      const as = gardFlowerAlphaSimple(s, v, ph);
      if (as >= 0.5) covSimple++;
      aSum += r.alpha;
      aPeak = Math.max(aPeak, r.alpha);
    }
  }
  const total = N * N;
  const comps = connectedComponents(mask, N, N);
  // 质心偏移（卡宽单位——by 名义口径）与各向同性（物理米口径：1 bx = W_MID m / 1 by = L m）
  const cBx = sumBx / area, cBy = sumBy / area;
  const centroidOff = Math.hypot(cBx, cBy);
  const mS = sumBx2 / area - cBx * cBx;
  const mV = sumBy2 / area - cBy * cBy;
  // 二阶矩各向异性（米口径）：σ_v/σ_s = sqrt(mV·L² / (mS·W_MID²))
  const momentRatio = Math.sqrt((mV * lenM * lenM) / (mS * W_MID * W_MID));
  // 包络口径（对照读数——萼尖星芒对轴位敏感，参考量）
  const extentRatio = ((maxBy - minBy) * lenM) / ((maxBx - minBx) * W_MID);
  const hm = fr1(ph * 4093.7);
  return {
    card: ci, anchorS: +ph.toFixed(6), sCenterShader: +sCenter.toFixed(6), anchorErr: +anchorErr.toExponential(2),
    widthM: +widthM.toFixed(4), lenM: +lenM.toFixed(4), lenOverMid: +(lenM / W_MID).toFixed(3),
    hm: +hm.toFixed(5),
    rb: +(0.44 + 0.04 * fr1(hm * 6.11)).toFixed(4),
    budOn: step(fr1(hm * 5.71), 0.18) === 1,
    age01: +clamp(3.1 * (fr1(hm * 4.31) - 0.70), 0, 1).toFixed(3),
    absAnchor: +Math.abs(ph).toFixed(6),
    bloom: {
      components: comps,
      centroidOff: +centroidOff.toFixed(4),
      cov05: +(cov / total).toFixed(4),
      cov05_simple: +(covSimple / total).toFixed(4),
      alphaMean: +(aSum / total).toFixed(4),
      alphaPeak: +aPeak.toFixed(4),
      extentRatioM: +extentRatio.toFixed(3),
      momentRatioM: +momentRatio.toFixed(3),
      physSizeM: { width: +(2 * (0.44 + 0.04 * fr1(hm * 6.11)) * W_MID).toFixed(4), height: +(2 * (0.44 + 0.04 * fr1(hm * 6.11)) * lenM).toFixed(4) },
    },
  };
}

// ── 主流程 ──
const seed = morphSeedOf('asset_shrub_gardenia', 0);
const built = buildGardeniaGeometry(mulberry32(seed)); // slot-0 / high / default（产品身份卡口径）
const cards = extractFlowerCards(built.geometry, 'gardenia');
const cardRows = cards.map(analyzeCard);

// hash 链分布质量：14 实卡 + 密集 s_c 扫描（直入小系数链对照组）
const hms = cards.map((c) => fr1(c.anchor * 4093.7));
let hmMinPairDist = 9;
for (let i = 0; i < hms.length; i++) for (let j = i + 1; j < hms.length; j++) { const d0 = Math.abs(hms[i] - hms[j]); hmMinPairDist = Math.min(hmMinPairDist, d0, 1 - d0); }
const B = 20;
const buckets = new Array(B).fill(0);
let rbMin = 9, rbMax = 0, budN = 0, creamN = 0, deepN = 0, sweepN = 0;
const directBuckets = new Array(B).fill(0); // 对照：直入 fract(ph·6.11) 小系数链（无散列）的 hm' 分布
for (let i = 0; i < 16000; i++) {
  const sc = -8 + (16 * i) / 15999;
  const hm = fr1(sc * 4093.7);
  buckets[Math.min(B - 1, Math.floor(hm * B))]++;
  directBuckets[Math.min(B - 1, Math.floor(fr1(fr1(sc * 6.11) * 1.0) * B))]++;
  const rb = 0.44 + 0.04 * fr1(hm * 6.11);
  rbMin = Math.min(rbMin, rb); rbMax = Math.max(rbMax, rb);
  if (fr1(hm * 5.71) < 0.18) budN++;
  const age = clamp(3.1 * (fr1(hm * 4.31) - 0.70), 0, 1);
  if (age > 0.05) creamN++;
  if (age > 0.8) deepN++;
  sweepN++;
}
// 卡方（均匀期望 16000/20 = 800）
const exp = sweepN / B;
const chi2 = buckets.reduce((s, b) => s + (b - exp) ** 2 / exp, 0);

const summary = {
  cardCount: cards.length,
  anchorExactMaxErr: Math.max(...cardRows.map((r) => r.anchorErr)),
  absAnchorMin: Math.min(...cardRows.map((r) => r.absAnchor)), // 深度 abs 守卫安全（> 0.0001）
  componentsAll: [...new Set(cardRows.map((r) => r.bloom.components))],
  centroidOffMax: Math.max(...cardRows.map((r) => r.bloom.centroidOff)),
  cov05: {
    mean: +(cardRows.reduce((s, r) => s + r.bloom.cov05, 0) / cardRows.length).toFixed(4),
    min: +Math.min(...cardRows.map((r) => r.bloom.cov05)).toFixed(4),
    max: +Math.max(...cardRows.map((r) => r.bloom.cov05)).toFixed(4),
  },
  cov05_simple_mean: +(cardRows.reduce((s, r) => s + r.bloom.cov05_simple, 0) / cardRows.length).toFixed(4),
  momentRatioM: {
    min: +Math.min(...cardRows.map((r) => r.bloom.momentRatioM)).toFixed(3),
    max: +Math.max(...cardRows.map((r) => r.bloom.momentRatioM)).toFixed(3),
  },
  extentRatioM: {
    min: +Math.min(...cardRows.map((r) => r.bloom.extentRatioM)).toFixed(3),
    max: +Math.max(...cardRows.map((r) => r.bloom.extentRatioM)).toFixed(3),
  },
  lenOverMid: { min: +Math.min(...cardRows.map((r) => r.lenOverMid)).toFixed(3), max: +Math.max(...cardRows.map((r) => r.lenOverMid)).toFixed(3) },
  budCount14: cardRows.filter((r) => r.budOn).length,
  creamCount14: cardRows.filter((r) => r.age01 > 0.05).length,
  hashSweep: {
    samples: sweepN, chi2Uniform20: +chi2.toFixed(1),
    bucketMin: Math.min(...buckets), bucketMax: Math.max(...buckets),
    directSmallChainBucketMin: Math.min(...directBuckets), directSmallChainBucketMax: Math.max(...directBuckets),
    rbBand: [rbMin.toFixed(4), rbMax.toFixed(4)],
    budFrac: +(budN / sweepN).toFixed(4),
    creamFrac: +(creamN / sweepN).toFixed(4),
    deepFrac: +(deepN / sweepN).toFixed(4),
    hmMinPairDist14: +hmMinPairDist.toFixed(4),
  },
};

const out = {
  tool: 'step2-anchor-verify.mjs (T014.10R Step 2)', asset: 'asset_shrub_gardenia', seed,
  level: 'high', preset: 'default', statsFlowerCards: built.stats.flowerCards, extracted: cards.length,
  constants: { W_MID, ASP2: +ASP2.toFixed(5), ASP2_GLSL, VC, hashScatter: 'fract(s_c * 4093.7)', present: 1 },
  summary, cards: cardRows,
};
writeFileSync(resolve(HERE, 'step2-anchor-gardenia.json'), JSON.stringify(out, null, 1));
console.log(JSON.stringify(summary, null, 1));
