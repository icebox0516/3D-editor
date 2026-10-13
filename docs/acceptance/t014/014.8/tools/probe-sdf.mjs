// 一次性 SDF alpha 直方图探针（3c 取证——用后即删）：JS 手移植 CAM_LEAF_SDF High 版（照源逐行）
function fract(x) { return x - Math.floor(x); }
function smooth(a, b, x) { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }

// —— CAM_LEAF_SDF High（camelliaMaterials.ts 逐行手植）——
function camLeafAlpha(u, v, camR) {
  const camS = u - 0.5;
  const camT = Math.min(0.999, Math.max(0.001, v / 2.97));
  const camH = fract(Math.sin(camR * 91.7 + 33.1) * 43758.5453);
  const camPw = 0.94 + (1.10 - 0.94) * fract(camH * 5.13);
  const camEb = 0.84 + (0.92 - 0.84) * fract(camH * 7.37);
  const camHw = 0.46 + 0.03 * fract(camH * 3.71);
  const camEnv = camHw * Math.pow(Math.sin(Math.PI * Math.pow(camT, camPw)), camEb + (1.30 - camEb) * smooth(0.28, 0.92, camT));
  const camTph = fract(camH * 2.17);
  const camTooth = Math.pow(0.5 + 0.5 * Math.cos(camT * 81.68 - camTph * 6.28318), 2.0);
  const camGate = smooth(0.10, 0.26, camT) * (1 - smooth(0.86, 0.96, camT));
  const camSerr = (camTooth - 0.5) * camHw * 0.10 * camGate;
  const camEdge = camEnv + camSerr - Math.abs(camS);
  return Math.min(1, Math.max(0, camEdge / 0.016 + 0.5));
}

const bins = [0, 0, 0, 0];
let total = 0, pass = 0;
for (let iu = 0; iu <= 20; iu++) {
  for (let iv = 0; iv <= 60; iv++) {
    for (const camR of [0.1, 0.3, 0.5, 0.7, 0.9]) {
      const u = iu / 20, v = (iv / 60) * 2.97;
      const a = camLeafAlpha(u, v, camR);
      total++;
      if (a >= 0.5) pass++;
      if (a < 0.05) bins[0]++; else if (a < 0.5) bins[1]++; else if (a < 0.99) bins[2]++; else bins[3]++;
    }
  }
}
console.log('total', total, 'pass alphaTest>=0.5:', pass, `(${((pass / total) * 100).toFixed(1)}%)`);
console.log('alpha bins [~0, <0.5, 0.5-0.99, ~1]:', bins);
