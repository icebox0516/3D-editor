// 临时（收尾删除）：ofToScene 迭代次数与可达性核查——「增加迭代次数亦无效」是否成立、目标色是否在 ACES 可达色域内。
// 数学逐式同 temp/building-probe-r5-aces.mjs。用法：node temp/office-aces-iter.mjs
const OF_ACES_IN = [[0.59719, 0.07600, 0.02840], [0.35458, 0.90834, 0.13383], [0.04823, 0.01566, 0.83777]];
const OF_ACES_OUT = [[1.60475, -0.10208, -0.00327], [-0.53108, 1.10813, -0.07276], [-0.07367, -0.00605, 1.07602]];
const mulMat3 = (m, v) => [
  m[0][0] * v[0] + m[1][0] * v[1] + m[2][0] * v[2],
  m[0][1] * v[0] + m[1][1] * v[1] + m[2][1] * v[2],
  m[0][2] * v[0] + m[1][2] * v[1] + m[2][2] * v[2],
];
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const hadamard = (a, b) => [a[0] * b[0], a[1] * b[1], a[2] * b[2]];
const fit1 = (v) => (v * (v + 0.0245786) - 0.000090537) / (v * (0.983729 * v + 0.432951) + 0.238081);
const ofFit = (v) => v.map(fit1);
const ofFitInv = (y) => y.map((ch) => {
  const a = 0.0245786; const b = 0.983729; const c = 0.432951; const d = 0.238081;
  const A = Math.max(1 - ch * b, 1e-4); const yc = ch * c - a;
  return Math.max((yc + Math.sqrt(Math.max(yc * yc + 4 * A * ch * d, 0))) / (2 * A), 0);
});
const forward = (r, e) => mulMat3(OF_ACES_OUT, ofFit(hadamard(mulMat3(OF_ACES_IN, r), [e / 0.6, e / 0.6, e / 0.6]))).map(clamp01);
const forwardUnclamped = (r, e) => mulMat3(OF_ACES_OUT, ofFit(hadamard(mulMat3(OF_ACES_IN, r), [e / 0.6, e / 0.6, e / 0.6])));
const ofToSceneN = (d, e, n) => {
  const target = d.map((c) => Math.min(0.995, Math.max(0, c)));
  let r = hadamard(ofFitInv(target), [0.6 / e, 0.6 / e, 0.6 / e]);
  for (let i = 0; i < n; i += 1) {
    const f = forward(r, e);
    r = hadamard(r, f.map((c, k) => Math.min(4, Math.max(0.25, (target[k] + 1e-4) / (c + 1e-4)))));
  }
  return r;
};
// 可达性：带阻尼高斯–牛顿（对数参数化保证 r>0），最小化 Σ(forward(r) − target)²，前向不钳制。
const solve = (target, e, iters = 400) => {
  let logR = ofToSceneN(target, e, 2).map((v) => Math.max(Math.log(Math.max(v, 1e-12)), -20));
  const fOf = (lr) => forwardUnclamped(lr.map(Math.exp), e);
  let err = (y) => y.reduce((s, v, k) => s + (v - target[k]) ** 2, 0);
  let cur = err(fOf(logR));
  const eps = 1e-6; const lambda = 1e-3;
  for (let it = 0; it < iters; it += 1) {
    const f0 = fOf(logR);
    // Jacobian 3×3（数值差分）
    const J = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    for (let j = 0; j < 3; j += 1) { const lp = logR.slice(); lp[j] += eps; const fp = fOf(lp); for (let i = 0; i < 3; i += 1) J[i][j] = (fp[i] - f0[i]) / eps; }
    // 正规方程 (JᵀJ + λI) δ = −Jᵀ(f − t)
    const g = [0, 0, 0]; const H = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    for (let i = 0; i < 3; i += 1) { const res = f0[i] - target[i]; for (let j = 0; j < 3; j += 1) { g[j] += J[i][j] * res; } }
    for (let i = 0; i < 3; i += 1) for (let j = 0; j < 3; j += 1) for (let k = 0; k < 3; k += 1) H[i][j] += J[k][i] * J[k][j];
    for (let i = 0; i < 3; i += 1) H[i][i] += lambda;
    // 解 3×3（克莱姆）
    const det = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
    const D = det(H); if (!Number.isFinite(D) || D === 0) break;
    const rep = (m, col, v) => m.map((row, i) => row.map((x, j) => (j === col ? -v[i] : x)));
    const delta = [det(rep(H, 0, g)) / D, det(rep(H, 1, g)) / D, det(rep(H, 2, g)) / D];
    const next = logR.map((v, k) => v + delta[k]);
    const e1 = err(fOf(next));
    if (e1 < cur) { logR = next; cur = e1; } else { break; }
  }
  return { r: logR.map(Math.exp), residual: fOf(logR).map((v, k) => v - target[k]) };
};
const srgbToLinear = (x) => (x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4));
const toSrgb255 = (lin) => lin.map((v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(Math.max(v, 0), 1 / 2.4) - 0.055) * 255);
const E = 5;
for (const [label, hex] of [['default 点亮格', 0xffe2b0], ['dusk 点亮格', 0xffd08a]]) {
  const d = [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255].map((v) => srgbToLinear(v / 255));
  const target = d.map((c) => Math.min(0.995, c));
  console.log(`\n${label} 0x${hex.toString(16)}  显示入 0–255 = [${[(hex >> 16) & 255, (hex >> 8) & 255, hex & 255]}]`);
  for (const n of [2, 3, 4, 6, 8, 12, 16, 32]) {
    const out = toSrgb255(forward(ofToSceneN(d, E, n), E));
    console.log(`  乘性修正 ${String(n).padStart(2)} 轮：往返出 0–255 = [${out.map((v) => v.toFixed(1)).join(', ')}]  残差 = [${out.map((v, k) => (v - [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255][k]).toFixed(1)).join(', ')}]`);
  }
  const best = solve(target, E);
  const out = toSrgb255(best.residual.map((v, k) => v + target[k]));
  console.log(`  全 3×3 数值最优解（可达性）：r = [${best.r.map((v) => v.toFixed(4)).join(', ')}]  出 0–255 = [${out.map((v) => v.toFixed(1)).join(', ')}]  显示线性残差 = [${best.residual.map((v) => v.toFixed(4)).join(', ')}]`);
}
