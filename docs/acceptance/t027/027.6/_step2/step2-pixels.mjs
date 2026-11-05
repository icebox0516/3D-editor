// T027.6 Step 2 像素级因子响应取证（park-shader-agent）：同一页内离屏渲染真实
// asset_rockery 几何 × 真实配方材质（WebGL 真编译），readPixels 双通道采样——
// 通道 A = uv 调试材质（u=缝场 σ / v=全局高度）；通道 B = moss 卡 / default 卡
// 配方材质。逐像素 (σ, v, rgb) 聚合 → 苔覆覆率对 σ/v 的响应曲线 + 勾缝明度对 σ
// 的衰减曲线（等缝距轮廓环伪影 = σ 向高频振荡，曲线可检测）。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1280, 800);
  await sleep(3000);

  await evalJs(`(() => {
    window.__t02706PixConsole = [];
    const push = (level) => (...a) => window.__t02706PixConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  const result = await evalJs(`(async () => {
    const THREE = await import('/node_modules/.vite/deps/three.js?v=d53dc4e6');
    const rockery = await import('/src/runtime/procedural/assets/asset_rockery.asset.ts');
    const mats = await import('/src/runtime/procedural/materials/facilityMaterials.ts');

    const W = 512, H = 512;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
    renderer.setPixelRatio(1);
    renderer.setSize(W, H, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setClearColor(0xff00ff, 1); // magenta sentinel = background

    // 槽 0 独峰式（最大体量 = 缝带/苔覆带像素最多）；seed 缺省 = morphSeedOf(id,0)
    const src = rockery.build({ preset: 'moss' });
    const geo = src.geometry.clone();
    geo.computeBoundingBox();
    const bb = geo.boundingBox;
    const cx = (bb.min.x + bb.max.x) / 2, cy = (bb.min.y + bb.max.y) / 2, cz = (bb.min.z + bb.max.z) / 2;
    const halfW = Math.max(bb.max.x - bb.min.x, bb.max.y - bb.min.y) * 0.62;
    const cam = new THREE.OrthographicCamera(-halfW, halfW, halfW, -halfW, 0.1, 100);
    cam.position.set(cx, cy, cz + 20);
    cam.lookAt(cx, cy, cz);
    const scene = new THREE.Scene();
    scene.add(new THREE.AmbientLight(0xffffff, 1.0)); // 平光 = 输出色即 albedo × 配方乘子（分类无光影干扰）

    const readRGBA = () => {
      const gl = renderer.getContext();
      const buf = new Uint8Array(W * H * 4);
      gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, buf);
      return buf;
    };

    // ── 通道 A：uv 调试材质（u=σ, v=高度归一）──────────────────────────────
    const debugMat = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      vertexShader: 'varying vec2 vDiag; void main(){ vDiag = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'varying vec2 vDiag; void main(){ gl_FragColor = vec4(vDiag.x, vDiag.y, 0.0, 1.0); }',
    });
    const mesh = new THREE.Mesh(geo, debugMat);
    scene.add(mesh);
    renderer.render(scene, cam);
    const uvBuf = readRGBA();
    scene.remove(mesh);

    // ── 通道 B/C：moss 卡与 default 卡配方材质（真实 onBeforeCompile 注入编译）──
    const mossMat = rockery.build({ preset: 'moss' }).material;
    const defMat = mats.createFacilityRockeryStoneMaterial({ color: 0xb08a4f, metalness: 0, roughness: 0.88 });
    defMat.flatShading = true;

    const out = { consoleBaseline: null, moss: null, def: null };
    const collect = (rgbBuf) => {
      // 逐像素：背景（magenta）剔除；mossy 判据 = g 显著高于 r 与 b（苔绿 #7b8760 独有，
      // 土黄 #b08a4f / 灰褐 / 阴影变体均 r≥g）
      const rows = [];
      let mossy = 0, rock = 0;
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          const i = (y * W + x) * 4;
          if (rgbBuf[i] === 255 && rgbBuf[i + 1] === 0 && rgbBuf[i + 2] === 255) continue;
          const r = rgbBuf[i], g = rgbBuf[i + 1], b = rgbBuf[i + 2];
          const u = uvBuf[i] / 255, v = uvBuf[i + 1] / 255; // 通道 A 同位写入 u,v
          const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          const isMoss = g > r + 6 && g > b + 6;
          if (isMoss) mossy++;
          rock++;
          rows.push({ u, v, r, g, b, lum, isMoss });
        }
      }
      // 聚合：v 10 带 × σ 5 带覆率矩阵 + σ 细分 20 桶（v 中区 0.35–0.65）明度剖面
      const vBands = 10, uBands = 5;
      const matrix = [];
      for (let vb = 0; vb < vBands; vb++) {
        const row = [];
        for (let ub = 0; ub < uBands; ub++) {
          const lo = { v: vb / vBands, u: ub / uBands };
          const sel = rows.filter(p => p.v >= lo.v && p.v < lo.v + 1 / vBands && p.u >= lo.u && p.u < lo.u + 1 / uBands);
          row.push(sel.length >= 8 ? { n: sel.length, mossFrac: +(sel.filter(p => p.isMoss).length / sel.length).toFixed(2), lum: +(sel.reduce((s, p) => s + p.lum, 0) / sel.length).toFixed(1) } : null);
        }
        matrix.push(row);
      }
      const fineBins = [];
      for (let fb = 0; fb < 20; fb++) {
        const lo = fb / 20;
        const sel = rows.filter(p => p.u >= lo && p.u < lo + 0.05 && p.v >= 0.35 && p.v < 0.65);
        fineBins.push(sel.length >= 8 ? +(sel.reduce((s, p) => s + p.lum, 0) / sel.length).toFixed(1) : null);
      }
      const byV = [];
      for (let vb = 0; vb < vBands; vb++) {
        const sel = rows.filter(p => p.v >= vb / vBands && p.v < vb / vBands + 0.1);
        byV.push(sel.length >= 8 ? { n: sel.length, mossFrac: +(sel.filter(p => p.isMoss).length / sel.length).toFixed(2) } : null);
      }
      return { rockPixels: rock, mossFracTotal: +(mossy / Math.max(rock, 1)).toFixed(3), byV, matrix, sigmaLumProfileMidV: fineBins };
    };

    mesh.material = mossMat;
    scene.add(mesh);
    renderer.render(scene, cam);
    if (!renderer.info.programs) throw new Error('no programs');
    const progCount = renderer.info.programs.length;
    out.moss = collect(readRGBA());
    mesh.material = defMat;
    renderer.render(scene, cam);
    out.def = collect(readRGBA());
    out.programs = progCount;

    mossMat.dispose(); defMat.dispose(); debugMat.dispose(); geo.dispose();
    renderer.dispose();
    src.geometry.dispose(); src.material.dispose();
    return out;
  })()`);

  const pixConsole = await evalJs(`window.__t02706PixConsole`);

  // 转台主场景 console 轮已由 step2-verify.mjs 收口（turntableConsole []）——此处只报离屏诊断轮
  return { pixConsole, result };
};
