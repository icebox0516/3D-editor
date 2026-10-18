(() => {
  // T014.10R Step 3b-1：风补偿正对定位（开朵卡确定位——hug/hug2 的会话风位移盲修）。
  // hug.js/hug2.js 瞄准卡 REST 位——freezeTime 冻结的 uTime 逐会话不同（风相位彩票），
  // 实拍中心可能是邻卡（含唯一蕾卡——白芯亚像素 ⇒ 白端罩≈0，18cm 读数全盘失真）。
  // 本脚本：JS 侧逐顶点复算 GARD_WIND（sway+flutter 全式），取风后位姿瞄准
  // **hash 验证为开朵**（budOn=0）的花卡，正对距离 0.18m。
  const scene = window.__envProbe.scene;
  let mesh = null, uTime = 0;
  scene.traverse((n) => {
    if (!mesh && n.isMesh && n.geometry && n.geometry.attributes && n.geometry.attributes.aLeafRand && n.geometry.attributes.aLeafRand.array.some((v) => v > 0)) mesh = n;
  });
  const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
  for (const m of mats) { if (m.uniforms && m.uniforms.uTime) uTime = m.uniforms.uTime.value; }
  const g = mesh.geometry;
  const posA = g.attributes.position.array, nrmA = g.attributes.normal.array;
  const uvA = g.attributes.uv.array, randA = g.attributes.aLeafRand.array;
  const bendA = g.attributes.aBend ? g.attributes.aBend.array : null;
  const seedA = g.attributes.aSeed ? g.attributes.aSeed.array : null;
  const fract = (x) => x - Math.floor(x);
  // GARD_WIND 逐顶点（object space——mesh 世界恒等）
  const windAt = (i) => {
    const p = [posA[i*3], posA[i*3+1], posA[i*3+2]];
    const nrm = [nrmA[i*3], nrmA[i*3+1], nrmA[i*3+2]];
    const aSeed = seedA ? seedA[i] : 0;
    const aBend = bendA ? bendA[i] : 0;
    const aLeafRand = randA[i];
    const isFlower = uvA[i*2+1] >= 3.0 ? 1 : 0;
    const phase = fract(Math.sin(aSeed * 117.383 + 5.9) * 43758.5453);
    const H = Math.min(Math.max(p[1] / 1.3, 0), 1);
    const sway = H * H * 0.021 * Math.sin(uTime * 1.33 + phase * 6.28318 + H * 1.4);
    const flPhase = fract(Math.sin((aSeed + aLeafRand) * 91.511 + 6.9) * 43758.5453);
    const flAmp = isFlower ? 0.0040 : 0.0046;
    const flW = isFlower ? (10.0 + 5.0 * flPhase) : (12.0 + 5.0 * flPhase);
    const flutter = aBend * flAmp * Math.sin(uTime * flW + flPhase * 6.28318);
    const s = sway + flutter;
    return [
      p[0] + 0.894 * s + nrm[0] * flutter * 0.9,
      p[1] - Math.abs(sway) * 0.18 + nrm[1] * flutter * 0.9,
      p[2] + 0.447 * s + nrm[2] * flutter * 0.9,
    ];
  };
  // 花卡分块 + hash 验证开朵
  let blocks = [], cur = [];
  for (let i = 0; i < uvA.length / 2; i++) {
    if (uvA[i*2+1] >= 3.0 && uvA[i*2+1] < 6.0) { cur.push(i); if (cur.length === 6) { blocks.push(cur); cur = []; } }
    else if (cur.length) cur = [];
  }
  const cards = blocks.map((b, bi) => {
    const s_c = randA[b[0]];
    const hm = fract(s_c * 4093.7);
    const budOn = fract(hm * 5.71) < 0.18 ? 1 : 0;
    let c = [0, 0, 0], n = [0, 0, 0];
    for (const k of [0, 1, 2, 5]) {
      const w = windAt(b[k]);
      c[0] += w[0] / 4; c[1] += w[1] / 4; c[2] += w[2] / 4;
    }
    n = [nrmA[b[0]*3], nrmA[b[0]*3+1], nrmA[b[0]*3+2]];
    return { bi, budOn, hm: +hm.toFixed(4), c, n };
  });
  // 目标：window.__gardHugWant 指定块（缺省 1）；非开朵回退任一开朵卡
  const WANT = window.__gardHugWant ?? 1;
  const open = cards.filter((c) => !c.budOn);
  const target = open.find((c) => c.bi === WANT) || open[0];
  const cam = [target.c[0] + target.n[0] * 0.18, target.c[1] + target.n[1] * 0.18, target.c[2] + target.n[2] * 0.18];
  const camObj = window.__envProbe.camera;
  camObj.position.set(cam[0], cam[1], cam[2]);
  window.__envProbe.controls.target.set(target.c[0], target.c[1], target.c[2]);
  window.__envProbe.controls.update();
  window.__gardHugInfo = { targetCard: target.bi, budOn: target.budOn, hm: target.hm, cardCenter: target.c, normal: target.n, camPos: cam, uTime, openCards: open.map((o) => o.bi) };
  return JSON.stringify(window.__gardHugInfo);
})()
