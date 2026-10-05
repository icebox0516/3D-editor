// T014.1 缺陷诊断（Step 4 恢复轮——叶卡渲染不可见根因定位）：
// A. 结构对账：mesh 几何属性/组表/包围盒 + 材质数组特征 + renderer.info 实绘账目
// B. 线框二分：canopy 材质 wireframe=true——几何在屏 vs 片元灭（discard/alpha）判别
// C. 材质隔离：bark 隐藏 canopy-only 帧（canopy 是否贡献任何像素）
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1700, 1100);
  for (let i = 0; i < 30 && (await evalJs('typeof window.__euonymus')) !== 'object'; i++) await sleep(500);
  for (let i = 0; i < 10 && (await evalJs('typeof window.__envProbe')) !== 'object'; i++) await sleep(300);

  const out = {};
  out.mounted = await evalJs(`(async function () {
    window.__euonymus.mount();
    window.__euonymus.freezeTime();
    window.__euonymus.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 });
    return true;
  })()`);
  await sleep(1500);

  // ── A. 结构对账：经 envProbe.scene.traverse 找 euonymus-dev-stage 组 ──
  out.structure = await evalJs(`(function () {
    let stage = null;
    window.__envProbe.scene.traverse((n) => { if (n.name === 'euonymus-dev-stage') stage = n; });
    if (!stage) return { found: false };
    const info = { found: true, children: [] };
    stage.traverse((n) => {
      if (n.isMesh !== true) return;
      const g = n.geometry;
      const attrs = {};
      for (const k of Object.keys(g.attributes)) {
        const a = g.attributes[k];
        attrs[k] = { itemSize: a.itemSize, count: a.count, min: a.min ?? null, max: a.max ?? null };
      }
      g.computeBoundingBox();
      const bb = g.boundingBox;
      const mats = Array.isArray(n.material) ? n.material : [n.material];
      info.children.push({
        visible: n.visible, castShadow: n.castShadow,
        groups: (g.groups || []).map((gr) => ({ start: gr.start, count: gr.count, matIdx: gr.materialIndex })),
        attrs,
        bbox: bb ? { min: [bb.min.x, bb.min.y, bb.min.z].map((v) => +v.toFixed(3)), max: [bb.max.x, bb.max.y, bb.max.z].map((v) => +v.toFixed(3)) } : null,
        materials: mats.map((m) => ({
          type: m.type, name: m.name ?? '', visible: m.visible !== false,
          transparent: m.transparent, alphaTest: m.alphaTest, side: m.side,
          hasOBC: typeof m.onBeforeCompile === 'function',
          cacheKey: typeof m.customProgramCacheKey === 'function' ? m.customProgramCacheKey() : null,
          defines: m.defines ? Object.keys(m.defines) : null,
        })),
      });
    });
    return info;
  })()`);

  // 卡组 uv 抽样（materialIndex 1 的组内首 8 顶点：uv.v 域验证 [0,6)）
  out.uvSample = await evalJs(`(function () {
    let stage = null;
    window.__envProbe.scene.traverse((n) => { if (n.name === 'euonymus-dev-stage') stage = n; });
    if (!stage) return null;
    let res = null;
    stage.traverse((n) => {
      if (n.isMesh !== true || res) return;
      const g = n.geometry; const uv = g.attributes.uv; const pos = g.attributes.position;
      const cardGroup = (g.groups || []).find((gr) => gr.materialIndex === 1);
      if (!cardGroup || !uv) return;
      const vs = [];
      for (let i = 0; i < 8 && i < cardGroup.count; i++) {
        const vi = cardGroup.start + i;
        vs.push({ vi, u: +uv.getX(vi).toFixed(3), v: +uv.getY(vi).toFixed(3), y: +pos.getY(vi).toFixed(3) });
      }
      // 卡组 v 域全扫（min/max）
      let vmin = 1e9, vmax = -1e9, umin = 1e9, umax = -1e9, yv6 = 0;
      for (let i = cardGroup.start; i < cardGroup.start + cardGroup.count; i++) {
        const v = uv.getY(i), u = uv.getX(i);
        if (v < vmin) vmin = v; if (v > vmax) vmax = v;
        if (u < umin) umin = u; if (u > umax) umax = u;
      }
      const barkGroup = (g.groups || []).find((gr) => gr.materialIndex === 0);
      let bvmin = 1e9, bvmax = -1e9;
      if (barkGroup) for (let i = barkGroup.start; i < barkGroup.start + barkGroup.count; i++) {
        const v = uv.getY(i); if (v < bvmin) bvmin = v; if (v > bvmax) bvmax = v;
      }
      res = { cardVerts: vs, cardDomain: { u: [umin, umax], v: [vmin, vmax] }, barkVDomain: [bvmin, bvmax] };
    });
    return res;
  })()`);

  out.rendererInfo = await evalJs(`window.__envProbe.info ? JSON.parse(JSON.stringify(window.__envProbe.info())) : null`);
  if (!out.rendererInfo) out.rendererInfo = await evalJs(`(function(){ const i = window.__envProbe.webgl.info; return { render: JSON.parse(JSON.stringify(i.render)), memory: JSON.parse(JSON.stringify(i.memory)) }; })()`);
  await screenshot('docs/acceptance/t014/014.1/diag-a-default.png');

  // ── B. 线框二分：canopy 线框（几何可见性 vs 片元丢弃判别）──
  await evalJs(`(function () {
    let stage = null;
    window.__envProbe.scene.traverse((n) => { if (n.name === 'euonymus-dev-stage') stage = n; });
    stage.traverse((n) => { if (n.isMesh) { const m = Array.isArray(n.material) ? n.material[1] : n.material; if (m) m.wireframe = true; } });
  })()`);
  await sleep(600);
  await screenshot('docs/acceptance/t014/014.1/diag-b-wire.png');
  await evalJs(`(function () {
    let stage = null;
    window.__envProbe.scene.traverse((n) => { if (n.name === 'euonymus-dev-stage') stage = n; });
    stage.traverse((n) => { if (n.isMesh) { const m = Array.isArray(n.material) ? n.material[1] : n.material; if (m) m.wireframe = false; } });
  })()`);

  // ── C. canopy-only（bark 隐藏——canopy 是否贡献任何像素）──
  await evalJs(`(function () {
    let stage = null;
    window.__envProbe.scene.traverse((n) => { if (n.name === 'euonymus-dev-stage') stage = n; });
    stage.traverse((n) => { if (n.isMesh) { const m = Array.isArray(n.material) ? n.material[0] : n.material; if (m) m.visible = false; } });
  })()`);
  await sleep(600);
  await screenshot('docs/acceptance/t014/014.1/diag-c-canopy-only.png');

  out.consoleTail = await evalJs('(window.__t0141log || []).slice(-5)');
  return out;
};
