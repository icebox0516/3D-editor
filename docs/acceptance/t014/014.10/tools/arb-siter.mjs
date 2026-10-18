// T014.10R Step 1 一步仲裁：site 横向重建错位（几何真值锚 CPU 复算）
//
// 方法（vs 前轮 petviz-analyze.mjs 的关键差异——本步替换锚输入方式）：
//   - 锚输入 = **几何 build 输出直读**（14 张花卡四顶点 position/normal/uv/aLeafRand
//     取自合并网格本体，非 tmp-flower-cards.json blob 掩膜、非 JS 同源 spread 重放）；
//   - 逐卡对照位点阵命中图：位点中心卡内坐标 / present / 距卡边距离 / α≥0.5 覆盖 /
//     α 峰值 / 最大 α 位点坐标 / 位点对覆盖的归因；
//   - rosa 同管线对照组（同构 site/alpha，几何侧花卡真值同法提取）；
//   - 疑点 D：w 镜像（修复 2 前后）s 符号翻转对照——统计等价性记录。
//
// 精度口径：JS double；GLSL 常量按 fmt() 五位截断字面量取值（W_MID 0.065 /
// 0.045、ASP 1.17647——勿字面量折叠，X4008 教训）；sin-hash fract 链以 double
// 复算（与 GLSL highp float 的差异在 hash 间断面附近存在，但前轮 petviz 活体
// 读数 44.8% ≈ JS 锚 45.9% 已实测锚定该差异可忽略）。
//
// 跑法：npx tsx docs/acceptance/t014/014.10/tools/arb-siter.mjs
//   （产物：同目录 arb-siter-gardenia.json / arb-siter-rosa.json）
import { writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildGardeniaGeometry, GARDENIA_FLOWER_CARD_W_MID } from '../../../../../src/runtime/procedural/tree/gardenia/gardeniaGeometry';
import { buildRosaGeometry, ROSA_FLOWER_CARD_W_MID } from '../../../../../src/runtime/procedural/tree/rosa/rosaGeometry';
import { buildCamelliaGeometry, CAMELLIA_FLOWER_CARD_W_MID } from '../../../../../src/runtime/procedural/tree/camellia/camelliaGeometry';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets/shapeFamily';

const HERE = dirname(fileURLToPath(import.meta.url));
const ASP = 1.17647; // fmt(1/0.85) 五位截断——GLSL 实际字面量
const UP = { x: 0, y: 1, z: 0 };
const fr1 = (x) => x - Math.floor(x);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const mix = (a, b, m) => a + (b - a) * m;
const step = (edge, x) => (x >= edge ? 1 : 0);

// ── gardFSpread：横向重建（几何真值法 = dot(风前 position, normalize(cross(UP, normal)))/W_MID）──
function shaderAxisOf(nrm) {
  // normalize(cross(UP, n)) —— GLSL 逐式
  let cx = UP.y * nrm.z - UP.z * nrm.y, cy = UP.z * nrm.x - UP.x * nrm.z, cz = UP.x * nrm.y - UP.y * nrm.x;
  const len = Math.hypot(cx, cy, cz);
  return { x: cx / len, y: cy / len, z: cz / len };
}
const spreadS = (pos, axis, wMid) => (pos.x * axis.x + pos.y * axis.y + pos.z * axis.z) / wMid;

// ── gardFSite / gardFlowerAlpha（High 全形）逐行移植——GARD_FLOWER_SITE L547-559 + GARD_FLOWER_ALPHA L579-622 ──
function gardSite(s, t, ph) {
  const sigT = 0.90 + 0.06 * fr1(ph * 7.3 + 0.41);
  const sigS = 0.93 + 0.08 * fr1(ph * 6.1 + 0.23);
  const ky = Math.floor(t / sigT + 0.5);
  const rh = fr1(Math.sin(ky * 293.3 + 37.9 + ph * 7.3) * 43758.5453);
  const tv = t - ky * sigT;
  const tc = (s - rh * sigS) / sigS;
  const km = Math.floor(tc + 0.5);
  const l = (tc - km) * sigS;
  const hm = fr1(Math.sin((ky * 7.0 + km) * 293.3 + 37.9 + ph * 6.1) * 43758.5453);
  const present = step(0.02, fr1(hm * 7.3));
  return { sigT, sigS, ky, rh, tv, km, l, hm, present };
}
function gardFlowerAlpha(s, t, ph) {
  const T = t, Ph = ph;
  const si = gardSite(s, T, Ph);
  const bx = si.l, by = si.tv * ASP;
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
  const c6 = clamp(re6 / (r2 * r2 * r2), -1, 1);      // 四守卫之一（014.10 修复轮）
  const pet = clamp(0.5 + 0.5 * c6, 0, 1);            // 四守卫之二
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
// Simple 版（Mid/Low 表面 + 三档深度材质——GARD_FLOWER_ALPHA_SIMPLE L634-652）
function gardFlowerAlphaSimple(s, t, ph) {
  const si = gardSite(s, t, ph);
  const bx = si.l, by = si.tv * ASP;
  const d = Math.hypot(bx, by);
  const Rb = 0.44 + 0.04 * fr1(si.hm * 6.11);
  const budOn = step(fr1(si.hm * 5.71), 0.18);
  const budR = Rb * (0.32 + 0.06 * fr1(si.hm * 9.31));
  const discR = Rb * 0.88;
  const discO = mix(-1, discR - d, si.present * (1 - budOn));
  const discB = mix(-1, budR - d, si.present * budOn);
  return clamp(Math.max(discO, discB) / 0.03 + 0.5, 0, 1);
}


// ── camFSite / camFlowerAlpha（High 全形）逐行移植——CAM_FLOWER_SITE L516-528 + CAM_FLOWER_ALPHA L544-587 ──
// site 与 gardenia 逐常数同构（同 293.3/37.9/7.3/6.1 hash 链——仅 present 0.04 阈）；alpha 无四守卫（未硬化资产——pet 越界按 GPU clamp 语义近似并计数）
function camSite(s, t, ph) {
  const sigT = 0.90 + 0.06 * fr1(ph * 7.3 + 0.41);
  const sigS = 0.93 + 0.08 * fr1(ph * 6.1 + 0.23);
  const ky = Math.floor(t / sigT + 0.5);
  const rh = fr1(Math.sin(ky * 293.3 + 37.9 + ph * 7.3) * 43758.5453);
  const tv = t - ky * sigT;
  const tc = (s - rh * sigS) / sigS;
  const km = Math.floor(tc + 0.5);
  const l = (tc - km) * sigS;
  const hm = fr1(Math.sin((ky * 7.0 + km) * 293.3 + 37.9 + ph * 6.1) * 43758.5453);
  const present = step(0.04, fr1(hm * 7.3));
  return { sigT, sigS, ky, rh, tv, km, l, hm, present };
}
function camFlowerAlpha(s, t, ph, nanStat) {
  const si = camSite(s, t, ph);
  const bx = si.l, by = si.tv * ASP;
  const d = Math.hypot(bx, by);
  const Rb = 0.44 + 0.04 * fr1(si.hm * 6.11);
  const budOn = step(fr1(si.hm * 5.71), 0.16);
  const budR = Rb * (0.30 + 0.07 * fr1(si.hm * 9.31));
  const rot = fr1(si.hm * 7.61) * 6.28318;
  const cr = Math.cos(rot), sr = Math.sin(rot);
  const zx = bx * cr + by * sr, zy = by * cr - bx * sr;
  const z2x = zx * zx - zy * zy, z2y = 2 * zx * zy;
  const z3x = z2x * zx - z2y * zy, z3y = z2x * zy + z2y * zx;
  const re6 = z3x * z3x - z3y * z3y;
  const r2 = Math.max(bx * bx + by * by, 0.000001);
  const c6 = re6 / (r2 * r2 * r2); // 无 clamp 守卫（camellia 未硬化）
  let pet = 0.5 + 0.5 * c6;
  if (!(pet >= 0) || pet > 1) { nanStat.petOOO++; if (pet < 0) nanStat.negBase++; pet = clamp(pet, 0, 1); }
  const kf = 0.20 + 0.05 * fr1(si.hm * 8.53);
  const rad = Rb * (kf + (0.94 - kf) * Math.pow(pet, 0.58)) - Rb * 0.05 * Math.pow(pet, 18.0);
  const valley = 1 - smoothstep(0.30, 0.62, pet);
  const cyxFr = (rad + Rb * 0.07 * valley) - d;
  const discO = mix(-1, Math.max(rad - d, cyxFr), si.present * (1 - budOn));
  const discB = mix(-1, budR - d, si.present * budOn);
  const alpha = clamp(Math.max(discO, discB) / 0.03 + 0.5, 0, 1);
  return { si, d, Rb, budOn, budR, alpha };
}

// ── rosFSite / rosFlowerAlpha（High 全形）逐行移植——ROS_FLOWER_SITE L640-651 + ROS_FLOWER_ALPHA L668-709 ──
function rosSite(s, t, ph) {
  const sigT = 0.90 + 0.06 * fr1(ph * 7.7 + 0.31);
  const sigS = 0.95 + 0.08 * fr1(ph * 6.3 + 0.53);
  const ky = Math.floor(t / sigT + 0.5);
  const rh = fr1(Math.sin(ky * 289.7 + 33.1 + ph * 7.7) * 43758.5453);
  const tv = t - ky * sigT;
  const tc = (s - rh * sigS) / sigS;
  const km = Math.floor(tc + 0.5);
  const l = (tc - km) * sigS;
  const hm = fr1(Math.sin((ky * 7.0 + km) * 289.7 + 33.1 + ph * 6.3) * 43758.5453);
  const present = step(0.05, fr1(hm * 7.7));
  return { sigT, sigS, ky, rh, tv, km, l, hm, present };
}
function rosFlowerAlpha(s, t, ph, nanStat) {
  const si = rosSite(s, t, ph);
  const bx = si.l, by = si.tv * ASP;
  const d = Math.hypot(bx, by);
  const Rb = 0.44 + 0.04 * fr1(si.hm * 6.31);
  const rot = fr1(si.hm * 7.91) * 6.28318;
  const cr = Math.cos(rot), sr = Math.sin(rot);
  const zx = bx * cr + by * sr, zy = by * cr - bx * sr;
  const z2x = zx * zx - zy * zy, z2y = 2 * zx * zy;
  const z4x = z2x * z2x - z2y * z2y, z4y = 2 * z2x * z2y;
  const re5 = z4x * zx - z4y * zy;
  const r2 = Math.max(bx * bx + by * by, 0.000001);
  const c5 = re5 / (r2 * r2 * Math.sqrt(r2)); // 无 clamp 守卫（rosa 未硬化——负底 pow NaN 路径在档）
  let pet = 0.5 + 0.5 * c5;
  if (!(pet >= 0) || pet > 1) {
    nanStat.petOOO++;
    if (pet < 0) nanStat.negBase++;
    pet = clamp(pet, 0, 1); // GPU 镜像近似：clamp(NaN/越界) 后按 0 处置（D3D NaN clamp 语义——记档非逐位等价）
  }
  const pin = 1 - pet;
  const radO = Rb * (0.50 + 0.52 * Math.pow(pet, 0.62)) - Rb * 0.07 * Math.pow(pet, 20.0);
  const kin = 0.55 + 0.10 * fr1(si.hm * 8.13);
  const radI = Rb * kin * (0.50 + 0.50 * Math.pow(pin, 0.62)) - Rb * kin * 0.05 * Math.pow(pin, 20.0);
  const rad = Math.max(radO, radI);
  const disc = mix(-1, rad - d, si.present);
  const alpha = clamp(disc / 0.03 + 0.5, 0, 1);
  return { si, d, Rb, rad, maxR: Rb * 1.02, alpha };
}

// ── 几何真值提取：合并网格中 uv.y∈[3,6) 的 6 顶点块 = 花卡（r0,r1,t1,r0,t1,t0）──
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
      const phaseSet = new Set([r0.r, r1.r, t1.r, t0.r, rand.getX(block[3]), rand.getX(block[4])]);
      if (phaseSet.size !== 1) throw new Error(`${label}: 卡相位不一致 ${[...phaseSet]}`);
      cards.push({ r0, r1, t1, t0, nrm: r0.n, phase: r0.r, u: r0.u });
      i = j;
    } else i++;
  }
  return cards;
}

const sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
const dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
const norm3 = (a) => { const l = Math.hypot(a.x, a.y, a.z); return { x: a.x / l, y: a.y / l, z: a.z / l }; };
const cross = (a, b) => ({ x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x });

// ── 逐卡位点阵枚举 + 覆盖采样 ──
function analyze(cfg, cards) {
  const out = [];
  const N = 64; // 64×64 采样（brief 建议口径）
  const tLo = 3.0, tHi = 5.95, tCenter = (tLo + tHi) / 2, tHalf = (tHi - tLo) / 2;
  for (let ci = 0; ci < cards.length; ci++) {
    const c = cards[ci];
    const ph = c.phase;
    const wGeo = norm3(sub(c.r1.p, c.r0.p)); // 发射 +w 边向（placement.w）
    const lGeo = norm3(sub(c.t0.p, c.r0.p));
    const wShader = shaderAxisOf(c.nrm);
    const dotW = dot(wGeo, wShader);
    const widthM = Math.hypot(c.r1.p.x - c.r0.p.x, c.r1.p.y - c.r0.p.y, c.r1.p.z - c.r0.p.z);
    const lenM = Math.hypot(c.t0.p.x - c.r0.p.x, c.t0.p.y - c.r0.p.y, c.t0.p.z - c.r0.p.z);
    const mPerV = lenM / (tHi - tLo);
    const vUnitToS = mPerV / cfg.wMid; // 实测 1 v 单位 = 多少 s 单位（卡宽单位）
    const sOf = (p) => spreadS(p, wShader, cfg.wMid);
    const sR0 = sOf(c.r0.p), sR1 = sOf(c.r1.p), sT1 = sOf(c.t1.p), sT0 = sOf(c.t0.p);
    const sCenter = (sR0 + sR1 + sT1 + sT0) / 4;
    const sHalf = Math.abs(sR1 - sR0) / 2; // abs：w_shader 与几何 w 反向（rosa 未修左手基）时 s 沿卡宽反向
    // —— 位点阵枚举（覆盖卡窗 ± 1.5 点距外延）——
    const site = cfg.siteFn(0, tCenter, ph); // 取 sigT/sigS（s=0 不影响）
    const sigT = site.si ? site.si.sigT : site.sigT;
    const sigS = site.si ? site.si.sigS : site.sigS;
    const rhOf = (ky) => fr1(Math.sin(ky * cfg.hConst + cfg.hOff + ph * cfg.hPhaseMul) * 43758.5453);
    const sites = [];
    const kyLo = Math.floor((tLo - sigT) / sigT + 0.5), kyHi = Math.floor((tHi + sigT) / sigT + 0.5);
    for (let ky = kyLo; ky <= kyHi; ky++) {
      const rh = rhOf(ky);
      const sBase = rh * sigS;
      const kmLo = Math.floor((sCenter - sHalf - 1.6 * sigS - sBase) / sigS + 0.5);
      const kmHi = Math.floor((sCenter + sHalf + 1.6 * sigS - sBase) / sigS + 0.5);
      for (let km = kmLo; km <= kmHi; km++) {
        const sSite = sBase + km * sigS;
        const tSite = ky * sigT;
        const h = cfg.siteFn(sSite, tSite, ph); // 以位点中心求值 → hm/present/Rb（l=tv=0）
        const hm = h.si ? h.si.hm : h.hm;
        const present = h.si ? h.si.present : h.present;
        const Rb = h.Rb;
        const dS = sSite - sCenter; // 位点中心相对卡心（s 单位；+ = +w 侧）
        const dT = (tSite - tCenter) * ASP; // 位点中心相对卡心（bp 纵向折算）
        const inWindow = Math.abs(dS) <= sHalf && tSite >= tLo && tSite <= tHi;
        const maxR = cfg.maxReach(h, hm); // 朵最大外伸半径（萼尖/外轮端）
        const dx = Math.max(Math.abs(dS) - sHalf, 0);
        const dy = Math.max(Math.abs(tSite - tCenter) - tHalf, 0) * ASP;
        const rectDist = Math.hypot(dx, dy); // 位点中心到卡窗矩形距离（bp 口径）
        const reach = rectDist <= maxR;
        sites.push({ ky, km, sSite: +sSite.toFixed(4), tSite: +tSite.toFixed(4), dS: +dS.toFixed(4), dT_bp: +dT.toFixed(4), hm: +hm.toFixed(4), present, Rb: +Rb.toFixed(4), budOn: h.budOn ?? null, maxReach: +maxR.toFixed(4), inWindow, rectDist_bp: +rectDist.toFixed(4), reach });
      }
    }
    // —— 覆盖采样（64×64；s 双线性（卡平面平行四边形 ⇒ s 仿射，双线性=精确）；镜面变体 s→−s）——
    let cov = 0, covSimple = 0, covMirror = 0, aSum = 0, aPeak = 0, argmax = null;
    const covPerSite = new Map();
    const nanStat = { petOOO: 0, negBase: 0 };
    for (let bi = 0; bi < N; bi++) {
      const b = (bi + 0.5) / N;
      const v = tLo + b * (tHi - tLo);
      for (let ai = 0; ai < N; ai++) {
        const a = (ai + 0.5) / N;
        const sBot = sR0 * (1 - a) + sR1 * a;
        const sTop = sT0 * (1 - a) + sT1 * a;
        const s = sBot * (1 - b) + sTop * b;
        const r = cfg.alphaFn(s, v, ph, nanStat);
        const rM = cfg.alphaFn(-s, v, ph, nanStat);
        if (r.alpha >= 0.5) { cov++; const k = `${r.si.ky}/${r.si.km}`; covPerSite.set(k, (covPerSite.get(k) || 0) + 1); }
        if (cfg.alphaSimple) { const as = cfg.alphaSimple(s, v, ph); if (as >= 0.5) covSimple++; }
        if (rM.alpha >= 0.5) covMirror++;
        aSum += r.alpha;
        if (r.alpha > aPeak) { aPeak = r.alpha; argmax = { a: +a.toFixed(3), b: +b.toFixed(3), s: +s.toFixed(4), v: +v.toFixed(3), site: `${r.si.ky}/${r.si.km}`, d_bp: +r.d.toFixed(3) }; }
      }
    }
    const total = N * N;
    // 最近卡心位点（设计真值轴：1 卡 1 朵 ⇒ 朵心 ≈ 卡心）
    let nearest = null;
    for (const s of sites) {
      const dd = Math.hypot(s.dS, s.dT_bp);
      if (!nearest || dd < nearest.dist_bp) nearest = { ...s, budR: +(s.Rb * (0.32 + 0.06 * fr1(s.hm * 9.31))).toFixed(4), dist_bp: +dd.toFixed(4) };
    }
    const centerProbe = cfg.alphaFn(sCenter, tCenter, ph, nanStat); // 卡心处 α
    out.push({
      card: ci, phase: +ph.toFixed(5), uvX: +c.u.toFixed(5),
      tiltDeg: +(Math.acos(clamp(dot(c.nrm, UP), -1, 1)) * 180 / Math.PI).toFixed(1),
      widthM: +widthM.toFixed(4), lenM: +lenM.toFixed(4), ratio: +(lenM / widthM).toFixed(3),
      mPerV: +mPerV.toFixed(5), vUnitToS: +vUnitToS.toFixed(4),
      squeezeVsASP: +(vUnitToS / ASP).toFixed(3), // 实测/假设（1 = 名义各向同性成立）
      dotW_geo_vs_shader: +dotW.toFixed(6),
      lTiltDeg: +(Math.acos(clamp(dot(lGeo, UP), -1, 1)) * 180 / Math.PI).toFixed(1), // 长轴与铅垂夹角（v 根→尖沿 l）
      sCorners: { r0: +sR0.toFixed(4), r1: +sR1.toFixed(4), t1: +sT1.toFixed(4), t0: +sT0.toFixed(4) },
      sCenter: +sCenter.toFixed(4), sHalf: +sHalf.toFixed(4),
      sitesInWindow: sites.filter((s) => s.inWindow),
      sitesReach: sites.filter((s) => s.reach && !s.inWindow).map((s) => ({ ky: s.ky, km: s.km, dS: s.dS, dT_bp: s.dT_bp, present: s.present, rectDist_bp: s.rectDist_bp })),
      nSitesInWindow: sites.filter((s) => s.inWindow).length,
      nSitesPresentInWindow: sites.filter((s) => s.inWindow && s.present).length,
      nearestToCenter: nearest ? { ky: nearest.ky, km: nearest.km, dS: nearest.dS, dT_bp: nearest.dT_bp, dist_bp: nearest.dist_bp, present: nearest.present, Rb: nearest.Rb, budOn: nearest.budOn ?? null, budR: nearest.budR ?? null, inWindow: nearest.inWindow } : null,
      nearestCoversCenter: nearest ? nearest.dist_bp <= (nearest.budOn ? nearest.budR : nearest.Rb) : null,
      centerAlpha: +centerProbe.alpha.toFixed(4),
      coverage: {
        cov05: +(cov / total).toFixed(4), alphaMean: +(aSum / total).toFixed(4),
        alphaPeak: +aPeak.toFixed(4), argmax,
        cov05_simple: +(covSimple / total).toFixed(4),
        cov05_mirrorW: +(covMirror / total).toFixed(4),
        petOutOfDomain: nanStat.petOOO, powNegBase: nanStat.negBase,
        covBySite: [...covPerSite.entries()].map(([k, n]) => ({ site: k, px: n })).sort((x, y) => y.px - x.px),
      },
      flowerPhysM: { width: +(2 * (centerProbe.Rb || nearest?.Rb || 0.46) * cfg.wMid).toFixed(4), height: +(2 * (centerProbe.Rb || nearest?.Rb || 0.46) * mPerV / ASP).toFixed(4) },
    });
  }
  return out;
}

function summarize(label, cards, wMid) {
  const n = cards.length;
  const mean = (f) => cards.reduce((a, c) => a + f(c), 0) / n;
  return {
    label, cardCount: n, wMid,
    cov05: { mean: +mean((c) => c.coverage.cov05).toFixed(4), min: +Math.min(...cards.map((c) => c.coverage.cov05)).toFixed(4), max: +Math.max(...cards.map((c) => c.coverage.cov05)).toFixed(4), cardsBelow005: cards.filter((c) => c.coverage.cov05 < 0.05).length, cardsBelow02: cards.filter((c) => c.coverage.cov05 < 0.2).length },
    cov05_simple_mean: +mean((c) => c.coverage.cov05_simple).toFixed(4),
    cov05_mirrorW_mean: +mean((c) => c.coverage.cov05_mirrorW).toFixed(4),
    alphaPeakMin: +Math.min(...cards.map((c) => c.coverage.alphaPeak)).toFixed(4),
    dotW: { min: +Math.min(...cards.map((c) => c.dotW_geo_vs_shader)).toFixed(6), max: +Math.max(...cards.map((c) => c.dotW_geo_vs_shader)).toFixed(6) },
    sitesPerCard: { meanInWindow: +mean((c) => c.nSitesInWindow).toFixed(2), meanPresent: +mean((c) => c.nSitesPresentInWindow).toFixed(2), min: Math.min(...cards.map((c) => c.nSitesInWindow)), max: Math.max(...cards.map((c) => c.nSitesInWindow)) },
    nearestSite: { meanDist_bp: +mean((c) => c.nearestToCenter.dist_bp).toFixed(3), maxDist_bp: +Math.max(...cards.map((c) => c.nearestToCenter.dist_bp)).toFixed(3), inWindowFrac: +(cards.filter((c) => c.nearestToCenter.inWindow).length / n).toFixed(3), coversCenterFrac: +(cards.filter((c) => c.nearestCoversCenter).length / n).toFixed(3), meanAbsDS: +mean((c) => Math.abs(c.nearestToCenter.dS)).toFixed(3) },
    sCenter: { min: +Math.min(...cards.map((c) => c.sCenter)).toFixed(2), max: +Math.max(...cards.map((c) => c.sCenter)).toFixed(2), absMean: +mean((c) => Math.abs(c.sCenter)).toFixed(2) },
    squeezeVsASP: { mean: +mean((c) => c.squeezeVsASP).toFixed(3), min: +Math.min(...cards.map((c) => c.squeezeVsASP)).toFixed(3), max: +Math.max(...cards.map((c) => c.squeezeVsASP)).toFixed(3) },
    flowerPhys: { widthMeanM: +mean((c) => c.flowerPhysM.width).toFixed(4), heightMeanM: +mean((c) => c.flowerPhysM.height).toFixed(4) },
    centerAlphaMean: +mean((c) => c.centerAlpha).toFixed(3),
    centerAlphaAbove05: cards.filter((c) => c.centerAlpha >= 0.5).length,
    coversCenterEffFrac: +(cards.filter((c) => c.nearestCoversCenter).length / n).toFixed(3),
    rowPitchM: +(mean((c) => c.mPerV) * 0.93).toFixed(4), // 行距 ~0.93 v 单位的物理米值
  };
}

// ── 配置（asset 差异面：site/alpha 实现 + 行 hash 常量 + 最大外伸半径）──
const GARD = {
  label: 'gardenia', wMid: GARDENIA_FLOWER_CARD_W_MID,
  siteFn: (s, t, ph) => { const si = gardSite(s, t, ph); return { si, sigT: si.sigT, sigS: si.sigS, hm: si.hm, present: si.present, Rb: 0.44 + 0.04 * fr1(si.hm * 6.11), budOn: step(fr1(si.hm * 5.71), 0.18) }; },
  alphaFn: (s, t, ph) => gardFlowerAlpha(s, t, ph),
  alphaSimple: (s, t, ph) => gardFlowerAlphaSimple(s, t, ph),
  hConst: 293.3, hOff: 37.9, hPhaseMul: 7.3,
  maxReach: (h, hm) => { const Rb = h.Rb; const budOn = h.budOn ?? 0; return budOn ? Rb * (0.32 + 0.06 * fr1(hm * 9.31)) : Rb * (1.12 + 0.18 * fr1(hm * 3.29)); },
};
const ROSA = {
  label: 'rosa', wMid: ROSA_FLOWER_CARD_W_MID,
  siteFn: (s, t, ph) => { const si = rosSite(s, t, ph); return { si, sigT: si.sigT, sigS: si.sigS, hm: si.hm, present: si.present, Rb: 0.44 + 0.04 * fr1(si.hm * 6.31) }; },
  alphaFn: (s, t, ph, nanStat) => rosFlowerAlpha(s, t, ph, nanStat),
  alphaSimple: null,
  hConst: 289.7, hOff: 33.1, hPhaseMul: 7.7,
  maxReach: (h, hm) => (0.44 + 0.04 * fr1(hm * 6.31)) * 1.02, // 外轮端 0.50+0.52 = 1.02 Rb（radO 峰值）
};


const CAMELLIA = {
  label: 'camellia', wMid: CAMELLIA_FLOWER_CARD_W_MID,
  siteFn: (s, t, ph) => { const si = camSite(s, t, ph); return { si, sigT: si.sigT, sigS: si.sigS, hm: si.hm, present: si.present, Rb: 0.44 + 0.04 * fr1(si.hm * 6.11), budOn: step(fr1(si.hm * 5.71), 0.16) }; },
  alphaFn: (s, t, ph, nanStat) => camFlowerAlpha(s, t, ph, nanStat),
  alphaSimple: null,
  hConst: 293.3, hOff: 37.9, hPhaseMul: 7.3,
  maxReach: (h, hm) => { const Rb = h.Rb; return h.budOn ? Rb * (0.30 + 0.07 * fr1(hm * 9.31)) : Rb * 1.01; }, // 开朵 rad 峰 0.94 Rb + 苞萼缘 0.07 Rb
};

// ── 主流程 ──
const seedG = morphSeedOf('asset_shrub_gardenia', 0);
const g = buildGardeniaGeometry(mulberry32(seedG)); // 缺省 = slot-0 profile / high / default（产品身份卡口径）
const gCards = extractFlowerCards(g.geometry, 'gardenia');
const gAnalysis = analyze(GARD, gCards);
const gOut = {
  tool: 'arb-siter.mjs (T014.10R Step 1)', asset: 'asset_shrub_gardenia', seed: seedG,
  level: 'high', preset: 'default', statsFlowerCards: g.stats.flowerCards, extracted: gCards.length,
  precision: 'JS double；常量按 fmt() 五位字面量（ASP=1.17647, W_MID=0.065）',
  crossCheck: { petvizGpuAlphaCov: 0.448, petvizJsAnchorCov: 0.459, thisToolCov: +(gAnalysis.reduce((a, c) => a + c.coverage.cov05, 0) / gAnalysis.length).toFixed(4) },
  summary: summarize('gardenia', gAnalysis, GARD.wMid),
  cards: gAnalysis,
};
writeFileSync(resolve(HERE, 'arb-siter-gardenia.json'), JSON.stringify(gOut, null, 1));

const seedR = morphSeedOf('asset_shrub_rosa', 0);
const r = buildRosaGeometry(mulberry32(seedR));
const rCards = extractFlowerCards(r.geometry, 'rosa');
const nanR = { petOOO: 0, negBase: 0 };
const rAnalysis = analyze(ROSA, rCards);
const rOut = {
  tool: 'arb-siter.mjs (T014.10R Step 1)', asset: 'asset_shrub_rosa', seed: seedR,
  level: 'high', preset: 'default', statsFlowerCards: r.stats.flowerCards, extracted: rCards.length,
  precision: 'JS double；rosa pow 负底路径无 clamp 守卫——JS 侧 clamp(0,1) 镜像近似（D3D NaN clamp 语义记档）',
  summary: summarize('rosa', rAnalysis, ROSA.wMid),
  cards: rAnalysis,
};
writeFileSync(resolve(HERE, 'arb-siter-rosa.json'), JSON.stringify(rOut, null, 1));

const seedC = morphSeedOf('asset_shrub_camellia', 0);
const cm = buildCamelliaGeometry(mulberry32(seedC));
const cmCards = extractFlowerCards(cm.geometry, 'camellia');
const cmAnalysis = analyze(CAMELLIA, cmCards);
const cmOut = {
  tool: 'arb-siter.mjs (T014.10R Step 1)', asset: 'asset_shrub_camellia', seed: seedC,
  level: 'high', preset: 'default', statsFlowerCards: cm.stats.flowerCards, extracted: cmCards.length,
  precision: 'JS double；camellia pow 负底路径无 clamp 守卫——JS 侧 clamp(0,1) 镜像近似（GPU clamp 语义记档）',
  summary: summarize('camellia', cmAnalysis, CAMELLIA.wMid),
  cards: cmAnalysis,
};
writeFileSync(resolve(HERE, 'arb-siter-camellia.json'), JSON.stringify(cmOut, null, 1));

console.log(JSON.stringify({ gardenia: gOut.summary, rosa: rOut.summary, camellia: cmOut.summary }, null, 1));
