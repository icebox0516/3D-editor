// T014.10R Step 3a 静态推演——alphatest fwidth 距离侵蚀三案公式对比（CPU 侧，
// 判据输入之一：不替代浏览器实测）。机制（three r0.186 alphatest_fragment A2C 分支）：
//   out = smoothstep(0.5, 0.5 + fwidth(α), α); if (out == 0.0) discard;
//   out 即 MSAA 覆盖率（GL_SAMPLE_ALPHA_TO_COVERAGE）→ 瓣内平区 α=1 被 quad 级
//   fwidth（小花场景 2×2 quad 跨整个 SDF 坡 → w ≈ 1–2）压到 0.16–0.26 覆盖率
//   = 背景稀释 74–84% 幽灵。discard 只杀 α ≤ 0.5 外半坡。
// 场景 w_raw 标定（Step 2 读数 + 几何投影换算）：
//   M8 7m：花径 ≈8px、SDF 坡带 0.03 卡宽 ≈0.4px → quad 跨全坡 w ≈ 1.2–2.0
//   2m：花径 ≈37px、坡带 ≈1.1px → 边缘 quad w ≈ 0.9–1.4，内部 quad w ≈ 0
//   18cm：花径 ≈410px、坡带 ≈12px → w ≈ 0.17
// 用法：node step3a-static.mjs > step3a-static.json
const clamp = (x, a, b) => Math.min(Math.max(x, a), b);
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a || 1e-12), 0, 1); return t * t * (3 - 2 * t); };

const AT = 0.5; // alphaTest
const variants = {
  original: (a, w) => sstep(AT, AT + w, a),
  a_symclamp: (a, w) => sstep(AT - 0.5 * Math.min(w, 1), AT + 0.5 * Math.min(w, 1), a),
  b_hard: (a, _w) => (a < AT ? 0 : a), // 花域绕平滑保 SDF α（α≥0.5 存活，覆盖率 = SDF α）
  c_slope3: (a, w) => sstep(AT, AT + w / 3, a), // 坡宽 0.03→0.09：斜率 ÷3 ⇒ w 等效 ÷3
};
const alphas = { 'flat_a=1.0': 1.0, 'near-flat_a=0.95': 0.95, 'edge_a=0.5': 0.5, 'aa_a=0.55': 0.55, 'outer_a=0.3': 0.3 };
const scenes = { M8: [1.2, 1.6, 2.0], '2m': [0.9, 1.4], '18cm': [0.17] };

const out = { tool: 'T014.10R Step 3a 静态推演（三案公式 × 场景 w × α 采样 → 输出覆盖率）', note: '覆盖率 = resolve 后花色权重；平区目标 = 1.0（满覆盖），边缘 0.5 目标 ≈ 0.5（半覆盖 AA）', scenarios: {} };
for (const [scene, ws] of Object.entries(scenes)) {
  out.scenarios[scene] = {};
  for (const w of ws) {
    out.scenarios[scene][`w=${w}`] = {};
    for (const [aName, a] of Object.entries(alphas)) {
      out.scenarios[scene][`w=${w}`][aName] = Object.fromEntries(
        Object.entries(variants).map(([v, fn]) => [v, Number(fn(a, w).toFixed(3))]),
      );
    }
  }
}
// 白轴口径影响估算：花色 weight × flowerWhite mean 241 + 背景 weight × 天空 mean ≈ (170,190,220) mean 193
// → mean_out = 241·cov + 193·(1−cov)；白轴窗 mean≥185 需 cov ≥ (185−193)/(241−193) ≈ 负 ⇒ 但 spread 护栏：
// 冷背景混入推高 b−r → spread 上升。粗判据：cov ≥ 0.7 才能保 spread ≤ 75（flowerWhite spread 12 + 混入 60+）。
const mixMean = (cov) => Number((241 * cov + 193 * (1 - cov)).toFixed(1));
out.whiteAxisEstimate = {
  note: '平区 α=1 像素 mean 估算 = 241·cov + 193·(1−cov)（背景近似天空 mean 193）',
  rows: Object.fromEntries(Object.entries(variants).map(([v, fn]) => {
    const covM8 = fn(1.0, 1.6), cov2m = fn(1.0, 1.4), covNear = fn(1.0, 0.17);
    return [v, { M8_cov: Number(covM8.toFixed(3)), M8_mean: mixMean(covM8), '2m_cov': Number(cov2m.toFixed(3)), '2m_mean': mixMean(cov2m), '18cm_cov': Number(covNear.toFixed(3)), '18cm_mean': mixMean(covNear) }];
  })),
};
console.log(JSON.stringify(out, null, 2));
