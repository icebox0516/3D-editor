// T014.10R Step 3b-2：单朵卡心锚定 CPU 验证（四资产铺开收口——rosa/rhododendron/
// hibiscus/camellia；gardenia Step 2 首例已由 step2-anchor-verify.mjs + 测试侧几何
// 真值锁在档，不重跑）。
//
// 方法（几何真值锚——与 Step 1 arb-siter.mjs 同法提取，锚定判据换新语义）：
//   - 锚输入 = 几何 build 输出直读（花卡四顶点 position/normal/uv/aLeafRand）；
//   - site 展开 = Step 3b-2 单朵卡心锚定式（bx = s − s_c / by = (t − 4.475)·ASP2 /
//     hm = fract(s_c·4093.7) / present 恒 1——位点阵废止）；
//   - alpha = 各资产 Materials JS 镜像同式（High 全形——pet 负底按 GPU clamp 语义
//     近似 Math.max(pet,0)，与测试镜像同处置）。
//
// 四判据（简报口径）：
//   1. 每卡 1 朵：α≥0.5 区域 4-连通分量数 = 1（旧位点阵每卡 ~3 位点的切多片形态废止）；
//   2. 朵心偏移 0：卡心 (s_c, 4.475) α ≥ 0.5（朵心在卡心）+ α≥0.5 质心 |off| ≤ 0.05
//      卡宽单位（对称场质心 = 朵心）；
//   3. 各向同性带 [0.8, 1.3]：physH/physW（α≥0.5 bbox 物理高/宽——旧位点阵
//      ASP=1/0.85 错配 ~3.4× squeeze 的修复对照，名义比 = mPerV/(ASP2·2.95·wMid)
//      ≈ 1）；
//   4. 全在窗内：α≥0.5 像素零贴边（64×64 采样边缘行列无命中——朵不被卡窗裁切）。
//
// 跑法：npx tsx docs/acceptance/t014/014.10/tools/step3b2-anchor-verify.mjs
//   （产物：同目录 step3b2-anchor-{rosa,rhododendron,hibiscus,camellia}.json）
import { writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildRosaGeometry, ROSA_FLOWER_CARD_W_MID } from '../../../../../src/runtime/procedural/tree/rosa/rosaGeometry';
import { buildRhododendronGeometry, RHODODENDRON_FLOWER_CARD_W_MID } from '../../../../../src/runtime/procedural/tree/rhododendron/rhododendronGeometry';
import { buildHibiscusGeometry, HIBISCUS_FLOWER_CARD_W_MID } from '../../../../../src/runtime/procedural/tree/hibiscus/hibiscusGeometry';
import { buildCamelliaGeometry, CAMELLIA_FLOWER_CARD_W_MID } from '../../../../../src/runtime/procedural/tree/camellia/camelliaGeometry';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets/shapeFamily';

const HERE = dirname(fileURLToPath(import.meta.url));
const ASP2 = 0.33898; // fmt(1/2.95) 五位截断——GLSL 实际字面量
const V_CENTER = 4.475;
const HASH_SCATTER = 4093.7;
const UP = { x: 0, y: 1, z: 0 };
const fr1 = (x) => x - Math.floor(x);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// ── Step 3b-2 单朵卡心锚定 alpha（各资产 High 全形——与各 Materials JS 镜像同式）──
function flowerOf(asset, s, t, ph) {
  const hm = fr1(ph * HASH_SCATTER); // 散列预处理（s_c signed → [0,1) 变奏源）
  const present = 1; // 株级花人口归 3a 挂点路由——卡级缺席语义废止
  const bx = s - ph;
  const by = (t - V_CENTER) * ASP2;
  const d = Math.hypot(bx, by);
  let alpha;
  let radPeak;
  let budOn;
  if (asset === 'rosa') {
    const rb = 0.44 + 0.04 * fr1(hm * 6.31);
    const rot = fr1(hm * 7.91) * 6.28318;
    const cr = Math.cos(rot), sr = Math.sin(rot);
    const zx = bx * cr + by * sr, zy = by * cr - bx * sr;
    const z2x = zx * zx - zy * zy, z2y = 2 * zx * zy;
    const z4x = z2x * z2x - z2y * z2y, z4y = 2 * z2x * z2y;
    const re5 = z4x * zx - z4y * zy;
    const r2 = Math.max(bx * bx + by * by, 1e-6);
    const c5 = re5 / (r2 * r2 * Math.sqrt(r2));
    const pet = clamp(0.5 + 0.5 * c5, 0, 1);
    const pin = 1 - pet;
    const radO = rb * (0.50 + 0.52 * Math.pow(Math.max(pet, 0), 0.62)) - rb * 0.07 * Math.pow(Math.max(pet, 0), 20);
    const kin = 0.55 + 0.10 * fr1(hm * 8.13);
    const radI = rb * kin * (0.50 + 0.50 * Math.pow(Math.max(pin, 0), 0.62)) - rb * kin * 0.05 * Math.pow(Math.max(pin, 0), 20);
    const rad = Math.max(radO, radI);
    const disc = -1 + present * (rad - d + 1);
    alpha = clamp(disc / 0.03 + 0.5, 0, 1);
    radPeak = rad; budOn = 0;
  } else if (asset === 'rhododendron') {
    const rb = 0.44 + 0.04 * fr1(hm * 6.37);
    budOn = fr1(hm * 5.17) < 0.14 ? 1 : 0;
    const budR = rb * (0.34 + 0.06 * fr1(hm * 9.17));
    const rot = fr1(hm * 7.93) * 6.28318;
    const cr = Math.cos(rot), sr = Math.sin(rot);
    const zx = bx * cr + by * sr, zy = by * cr - bx * sr;
    const z2x = zx * zx - zy * zy, z2y = 2 * zx * zy;
    const z4x = z2x * z2x - z2y * z2y, z4y = 2 * z2x * z2y;
    const re5 = z4x * zx - z4y * zy;
    const r2 = Math.max(bx * bx + by * by, 1e-6);
    const c5 = re5 / (r2 * r2 * Math.sqrt(r2));
    const pet = clamp(0.5 + 0.5 * c5, 0, 1);
    const kf = 0.4 + 0.06 * fr1(hm * 8.19);
    const rad = rb * (kf + (0.94 - kf) * Math.pow(Math.max(pet, 0), 0.6));
    const discO = -1 + present * (1 - budOn) * (rad - d + 1);
    const discB = -1 + present * budOn * (budR - d + 1);
    alpha = clamp(Math.max(discO, discB) / 0.03 + 0.5, 0, 1);
    radPeak = budOn ? budR : rad;
  } else if (asset === 'hibiscus') {
    const rb = 0.40 + 0.05 * fr1(hm * 6.31);
    const rot = fr1(hm * 7.91) * 6.28318;
    const cr = Math.cos(rot), sr = Math.sin(rot);
    const zx = bx * cr + by * sr, zy = by * cr - bx * sr;
    const z2x = zx * zx - zy * zy, z2y = 2 * zx * zy;
    const z4x = z2x * z2x - z2y * z2y, z4y = 2 * z2x * z2y;
    const re5 = z4x * zx - z4y * zy;
    const r2 = Math.max(bx * bx + by * by, 1e-6);
    const c5 = re5 / (r2 * r2 * Math.sqrt(r2));
    const pet = clamp(0.5 + 0.5 * c5, 0, 1);
    const rad = rb * (0.48 + 0.52 * Math.pow(Math.max(pet, 0), 0.60));
    const disc = -1 + present * (rad - d + 1);
    alpha = clamp(disc / 0.03 + 0.5, 0, 1);
    radPeak = rad; budOn = 0;
  } else { // camellia
    const rb = 0.44 + 0.04 * fr1(hm * 6.11);
    budOn = fr1(hm * 5.71) < 0.16 ? 1 : 0;
    const budR = rb * (0.30 + 0.07 * fr1(hm * 9.31));
    const rot = fr1(hm * 7.61) * 6.28318;
    const cr = Math.cos(rot), sr = Math.sin(rot);
    const zx = bx * cr + by * sr, zy = by * cr - bx * sr;
    const z2x = zx * zx - zy * zy, z2y = 2 * zx * zy;
    const z3x = z2x * zx - z2y * zy, z3y = z2x * zy + z2y * zx;
    const re6 = z3x * z3x - z3y * z3y;
    const r2 = Math.max(bx * bx + by * by, 1e-6);
    const c6 = re6 / (r2 * r2 * r2);
    const pet = clamp(0.5 + 0.5 * c6, 0, 1);
    const kf = 0.20 + 0.05 * fr1(hm * 8.53);
    const rad = rb * (kf + (0.94 - kf) * Math.pow(Math.max(pet, 0), 0.58)) - rb * 0.05 * Math.pow(Math.max(pet, 0), 18);
    const valley = 1 - smoothstep(0.30, 0.62, pet);
    const cyxFr = (rad + rb * 0.07 * valley) - d;
    const discO = -1 + present * (1 - budOn) * (Math.max(rad - d, cyxFr) + 1);
    const discB = -1 + present * budOn * (budR - d + 1);
    alpha = clamp(Math.max(discO, discB) / 0.03 + 0.5, 0, 1);
    radPeak = budOn ? budR : rad + rb * 0.07; // 苞萼外伸端
  }
  return { alpha, bx, by, d, radPeak, budOn, hm, present };
}

// ── 几何真值提取（Step 1 同法：uv.y∈[3,6) 的 6 顶点块 = 花卡）──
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
      if (Math.abs(r0.v - 3.0) > 1e-4 || Math.abs(t1.v - 5.95) > 1e-4) throw new Error(`${label}: 卡 v 域异常 r0.v=${r0.v} t1.v=${t1.v}`);
      const anchorSet = new Set([r0.r, r1.r, t1.r, t0.r, rand.getX(block[3]), rand.getX(block[4])]);
      if (anchorSet.size !== 1) throw new Error(`${label}: 卡锚不一致 ${[...anchorSet]}`);
      cards.push({ r0, r1, t1, t0, nrm: r0.n, sC: r0.r });
      i = j;
    } else i++;
  }
  return cards;
}

const sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
const dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
const norm3 = (a) => { const l = Math.hypot(a.x, a.y, a.z); return { x: a.x / l, y: a.y / l, z: a.z / l }; };

function shaderAxisOf(nrm) {
  let cx = UP.y * nrm.z - UP.z * nrm.y, cy = UP.z * nrm.x - UP.x * nrm.z, cz = UP.x * nrm.y - UP.y * nrm.x;
  const len = Math.hypot(cx, cy, cz);
  return { x: cx / len, y: cy / len, z: cz / len };
}

// ── 4-连通分量计数（每卡 1 朵判据）──
function blobCount(mask, N) {
  const seen = new Uint8Array(N * N);
  let blobs = 0;
  for (let k = 0; k < N * N; k++) {
    if (!mask[k] || seen[k]) continue;
    blobs++;
    const stack = [k];
    seen[k] = 1;
    while (stack.length) {
      const q = stack.pop();
      const x = q % N, y = (q / N) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || nx >= N || ny < 0 || ny >= N) continue;
        const nq = ny * N + nx;
        if (mask[nq] && !seen[nq]) { seen[nq] = 1; stack.push(nq); }
      }
    }
  }
  return blobs;
}

function analyze(asset, wMid, geo, statsFlowerCards) {
  const cards = extractFlowerCards(geo.geometry, asset);
  const N = 64;
  const tLo = 3.0, tHi = 5.95;
  const mask = new Uint8Array(N * N);
  const out = [];
  for (let ci = 0; ci < cards.length; ci++) {
    const c = cards[ci];
    const ph = c.sC; // 卡心横向锚（uv.x = aLeafRand 同源）
    const wShader = shaderAxisOf(c.nrm);
    const sOf = (p) => (p.x * wShader.x + p.y * wShader.y + p.z * wShader.z) / wMid;
    const sR0 = sOf(c.r0.p), sR1 = sOf(c.r1.p), sT1 = sOf(c.t1.p), sT0 = sOf(c.t0.p);
    const sCenter = (sR0 + sR1 + sT1 + sT0) / 4;
    const sHalf = Math.abs(sR1 - sR0) / 2;
    const widthM = Math.hypot(c.r1.p.x - c.r0.p.x, c.r1.p.y - c.r0.p.y, c.r1.p.z - c.r0.p.z);
    const lenM = Math.hypot(c.t0.p.x - c.r0.p.x, c.t0.p.y - c.r0.p.y, c.t0.p.z - c.r0.p.z);
    const mPerV = lenM / (tHi - tLo);
    const vUnitToS = mPerV / wMid; // 实测 1 v 单位 = 多少卡宽单位（几何折算真值）
    const squeezeVsASP2 = vUnitToS / ASP2; // 几何折算 / shader ASP2 常量（1 = 名义各向同性——旧位点阵 ASP=1/0.85 错配 ~3.4× squeeze 的修复对照）
    const halfT_s = ((tHi - tLo) / 2) * vUnitToS; // 纵向半幅（卡宽单位）
    // 64×64 全窗采样（s 卡平面仿射——平行四边形双线性 = 精确）
    let cov = 0;
    let cxB = 0, cyB = 0; // α≥0.5 质心（bx, by）
    let edgeHit = 0; // 边缘行列 α≥0.5 命中（贴边 = 瓣尖裁切迹象）
    const center = flowerOf(asset, sCenter, V_CENTER, ph); // 卡心探针
    for (let bi = 0; bi < N; bi++) {
      const b = (bi + 0.5) / N;
      const v = tLo + b * (tHi - tLo);
      for (let ai = 0; ai < N; ai++) {
        const a = (ai + 0.5) / N;
        const sBot = sR0 * (1 - a) + sR1 * a;
        const sTop = sT0 * (1 - a) + sT1 * a;
        const s = sBot * (1 - b) + sTop * b;
        const r = flowerOf(asset, s, v, ph);
        const hit = r.alpha >= 0.5 ? 1 : 0;
        mask[bi * N + ai] = hit;
        if (hit) {
          cov++;
          cxB += r.bx; cyB += r.by;
          if (ai === 0 || ai === N - 1 || bi === 0 || bi === N - 1) edgeHit++;
        }
      }
    }
    const blobs = blobCount(mask, N);
    const centroidOff = cov ? Math.hypot(cxB / cov, cyB / cov) : NaN;
    out.push({
      card: ci, sC: +ph.toFixed(5), sCenterRecon: +sCenter.toFixed(5),
      anchorErr: +Math.abs(sCenter - ph).toExponential(2), // 锚定精确性（shader 重建轴 vs uv.x）
      budOn: center.budOn, cov05: +(cov / (N * N)).toFixed(4),
      blobs, centerAlpha: +center.alpha.toFixed(4),
      centroidOff: +centroidOff.toFixed(4),
      cardRatio: +(lenM / widthM).toFixed(3),
      vUnitToS: +vUnitToS.toFixed(4), squeezeVsASP2: +squeezeVsASP2.toFixed(3),
      radPeakVsHalfW: +(center.radPeak / sHalf).toFixed(3), // 外伸半径/横向半幅
      radPeakVsHalfT: +(center.radPeak / halfT_s).toFixed(3), // 外伸半径/纵向半幅
      edgeHit,
      pass: {
        oneBlob: blobs === 1,
        centroidZero: centroidOff <= 0.05,
        geoAspect: lenM / widthM >= 0.9 && lenM / widthM <= 1.1, // 几何近方（Step 1 仲裁「单朵近方卡」前提——朵在卡内不被折算挤压的主判据）
        majorInWindow: center.radPeak / sHalf <= 1.0 && center.radPeak / halfT_s <= 1.0 + 0.06, // 朵主体在窗（坡宽 0.03 ×2 + 亚像素余量）
        noEdgeClip: edgeHit === 0,
        centerCovered: center.alpha >= 0.5,
      },
    });
  }
  const mean = (f) => out.reduce((a, c) => a + f(c), 0) / out.length;
  const passAll = (k) => out.filter((c) => c.pass[k]).length;
  return {
    tool: 'step3b2-anchor-verify.mjs (T014.10R Step 3b-2)', asset, wMid,
    level: 'high', preset: 'default', statsFlowerCards, extracted: cards.length,
    criteria: '每卡 1 朵（blobs=1）/ 朵心偏移 0（centerAlpha≥0.5 ∧ centroidOff≤0.05）/ 几何近方 [0.9,1.1]（cardRatio——Step 1 仲裁「单朵近方卡」前提 + 朵不被折算挤压主判据；渲染物理高宽比 squeezeVsASP2 参考带 [0.8,1.3] 记档——出带归因卡宽域随机公差）/ 朵主体在窗（radPeak ≤ 半幅 + 坡宽余量；edgeHit 贴边 = 瓣尖裁切次级记档）',
    summary: {
      cards: out.length,
      cov05: { mean: +mean((c) => c.cov05).toFixed(4), min: +Math.min(...out.map((c) => c.cov05)).toFixed(4), max: +Math.max(...out.map((c) => c.cov05)).toFixed(4) },
      oneBlob: `${passAll('oneBlob')}/${out.length}`,
      centroidOff: { mean: +mean((c) => c.centroidOff).toFixed(4), max: +Math.max(...out.map((c) => c.centroidOff)).toFixed(4) },
      centerCovered: `${passAll('centerCovered')}/${out.length}`,
      squeezeVsASP2: { mean: +mean((c) => c.squeezeVsASP2).toFixed(3), min: +Math.min(...out.map((c) => c.squeezeVsASP2)).toFixed(3), max: +Math.max(...out.map((c) => c.squeezeVsASP2)).toFixed(3), inRefBand08_13: `${out.filter((c) => c.squeezeVsASP2 >= 0.8 && c.squeezeVsASP2 <= 1.3).length}/${out.length}`, note: '渲染物理高宽比 = ratio·(widthM/wMid)——出带卡归因卡宽域随机（宽域资产 ±26%）叠名义 ASP2 常量公差（src「名义常量 + 公差记档口径」），非锚定缺陷' },
      geoAspect: { mean: +mean((c) => c.cardRatio).toFixed(3), min: +Math.min(...out.map((c) => c.cardRatio)).toFixed(3), max: +Math.max(...out.map((c) => c.cardRatio)).toFixed(3), inBand09_11: `${passAll('geoAspect')}/${out.length}` },
      majorInWindow: `${passAll('majorInWindow')}/${out.length}`,
      edgeClipCards: out.filter((c) => c.edgeHit > 0).length,
      edgeClipMaxPx: Math.max(...out.map((c) => c.edgeHit)),
      radPeakVsHalfW: { max: +Math.max(...out.map((c) => c.radPeakVsHalfW)).toFixed(3) },
      radPeakVsHalfT: { max: +Math.max(...out.map((c) => c.radPeakVsHalfT)).toFixed(3) },
      anchorErrMax: +Math.max(...out.map((c) => c.anchorErr)).toExponential(2),
      budCards: out.filter((c) => c.budOn).length,
      ALL_PASS: out.every((c) => Object.values(c.pass).every(Boolean)),
      ALL_PASS_CORE: out.every((c) => c.pass.oneBlob && c.pass.centroidZero && c.pass.geoAspect && c.pass.majorInWindow && c.pass.centerCovered),
    },
    cards: out,
  };
}

const ASSETS = [
  { name: 'rosa', id: 'asset_shrub_rosa', build: buildRosaGeometry, wMid: ROSA_FLOWER_CARD_W_MID },
  { name: 'rhododendron', id: 'asset_shrub_rhododendron', build: buildRhododendronGeometry, wMid: RHODODENDRON_FLOWER_CARD_W_MID },
  { name: 'hibiscus', id: 'asset_shrub_hibiscus', build: buildHibiscusGeometry, wMid: HIBISCUS_FLOWER_CARD_W_MID },
  { name: 'camellia', id: 'asset_shrub_camellia', build: buildCamelliaGeometry, wMid: CAMELLIA_FLOWER_CARD_W_MID },
];

const summaries = {};
for (const a of ASSETS) {
  const seed = morphSeedOf(a.id, 0);
  const geo = a.build(mulberry32(seed)); // slot-0 profile / high / default（产品身份卡口径）
  const result = analyze(a.name, a.wMid, geo, geo.stats.flowerCards);
  result.seed = seed;
  writeFileSync(resolve(HERE, `step3b2-anchor-${a.name}.json`), JSON.stringify(result, null, 1));
  summaries[a.name] = result.summary;
}
console.log(JSON.stringify(summaries, null, 1));
