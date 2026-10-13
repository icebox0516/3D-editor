// 一次性花卡 alpha 探针（3c 取证——用后即删）：JS 手移植 camFSite + camFlowerAlpha（High 版核心路径）
function fract(x) { return x - Math.floor(x); }
function smooth(a, b, x) { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
const CAM_FLOWER_ASP = 1 / 0.85;

function camFSite(camFS, camFT, camFPh) {
  const camFSigT = 0.90 + 0.06 * fract(camFPh * 7.3 + 0.41);
  const camFSigS = 0.93 + 0.08 * fract(camFPh * 6.1 + 0.23);
  const camFKy = Math.floor(camFT / camFSigT + 0.5);
  const camFRh = fract(Math.sin(camFKy * 293.3 + 37.9 + camFPh * 7.3) * 43758.5453);
  const camFTv = camFT - camFKy * camFSigT;
  const camFTc = (camFS - camFRh * camFSigS) / camFSigS;
  const camFKm = Math.floor(camFTc + 0.5);
  const camFL = (camFTc - camFKm) * camFSigS;
  const camFHm = fract(Math.sin((camFKy * 7.0 + camFKm) * 293.3 + 37.9 + camFPh * 6.1) * 43758.5453);
  const camFPresent = 0.04 <= fract(camFHm * 7.3) ? 1 : 0;
  return [camFL, camFTv * CAM_FLOWER_ASP, camFHm, camFPresent];
}

function camFlowerAlpha(u, s, camFRand) {
  const camFT = u.y; // vUv.y ∈ [3.0, 5.95]
  const camFPh = u.x;
  const si = camFSite(s, camFT, camFPh);
  const bp = [si[0], si[1]];
  const d = Math.hypot(bp[0], bp[1]);
  const Rb = 0.44 + 0.04 * fract(si[2] * 6.11);
  const budOn = fract(si[2] * 5.71) < 0.16 ? 1 : 0;
  const budR = Rb * (0.30 + 0.07 * fract(si[2] * 9.31));
  const rot = fract(si[2] * 7.61) * 6.28318;
  const cR = Math.cos(rot), sR = Math.sin(rot);
  const z0 = [bp[0] * cR + bp[1] * sR, bp[1] * cR - bp[0] * sR];
  const z2 = [z0[0] * z0[0] - z0[1] * z0[1], 2 * z0[0] * z0[1]];
  const z3 = [z2[0] * z0[0] - z2[1] * z0[1], z2[0] * z0[1] + z2[1] * z0[0]];
  const re6 = z3[0] * z3[0] - z3[1] * z3[1];
  const r2 = Math.max(bp[0] * bp[0] + bp[1] * bp[1], 0.000001);
  const c6 = re6 / (r2 * r2 * r2);
  const pet = 0.5 + 0.5 * c6;
  const kf = 0.20 + 0.05 * fract(si[2] * 8.53);
  const rad = Rb * (kf + (0.94 - kf) * Math.pow(Math.max(pet, 0), 0.58)) - Rb * 0.05 * Math.pow(Math.max(pet, 0), 18.0);
  const valley = 1 - smooth(0.30, 0.62, pet);
  const cyxFr = (rad + Rb * 0.07 * valley) - d;
  const discO = si[3] * (1 - budOn) > 0 ? Math.max(rad - d, cyxFr) : -1;
  const discB = si[3] * budOn > 0 ? budR - d : -1;
  return Math.min(1, Math.max(0, Math.max(discO, discB) / 0.03 + 0.5));
}

// —— 采样：一张花卡（s 跨 ±0.5·(卡宽/0.08)、v ∈ [3.0,5.95]），多相位多 spread 基位 ——
let total = 0, pass = 0;
const samples = [];
for (const ph of [0.13, 0.41, 0.63, 0.87]) {
  for (const s0 of [-7.3, -2.1, 0.0, 3.7, 11.9]) {
    for (const wLat of [0.75, 1.0, 1.25]) { // 卡宽 0.06/0.08/0.10 → s 半宽
      for (let iu = 0; iu <= 12; iu++) {
        for (let iv = 0; iv <= 60; iv++) {
          const u = ph, v = 3.0 + (iv / 60) * 2.95;
          const s = s0 + (iu / 12 - 0.5) * wLat;
          const a = camFlowerAlpha({ x: u, y: v }, s, ph);
          total++;
          if (a >= 0.5) pass++;
          if (a < 0.01) samples.push(0);
        }
      }
    }
  }
}
console.log('flower card alpha: total', total, 'pass>=0.5:', pass, `(${((pass / total) * 100).toFixed(1)}%)`);
