// T027.6 Step 4 苔覆位像素量化（沿本任务 _step2/step2-pixels.mjs 曲线方法独立复核——
// 任务位 4 判读以本地像素量化为准）：同一页内离屏渲染真实 asset_rockery 几何 × 真实
// 配方材质（WebGL 真编译），readPixels 双通道采样——通道 A = uv 调试材质（u=缝场 σ /
// v=全局高度归一）；通道 B = moss 卡配方 / default 卡配方。逐像素 (σ, v, rgb) 聚合 →
// ① v 10 带苔覆覆率曲线（moss——下部湿带抬升 + 收顶排除趋零）；② σ 5 带覆率（v 中区
// 0.30–0.78 纯缝因子响应——缝富集递增）；③ default 全零核验（isMoss 判据全带 0）；
// ④ default σ 明度剖面（u 20 桶——rim 线勾缝深色衰减）。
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
    let THREE;
    try { THREE = await import('/node_modules/.vite/deps/three.js?v=d53dc4e6'); }
    catch { THREE = await import('/node_modules/.vite/deps/three.js'); }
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

    // 双槽独立复核：槽 0 独峰（大体量）+ 槽 1 主宾三峰（次体量；first-seed 路由探针值
    // 由调用侧传入 —— build 用 params.seed = first[slot]）
    const runSlot = (seed) => {
      const srcMoss = rockery.build({ seed, preset: 'moss' });
      const geo = srcMoss.geometry.clone();
      geo.computeBoundingBox();
      const bb = geo.boundingBox;
      const cx = (bb.min.x + bb.max.x) / 2, cy = (bb.min.y + bb.max.y) / 2, cz = (bb.min.z + bb.max.z) / 2;
      const halfW = Math.max(bb.max.x - bb.min.x, bb.max.y - bb.min.y) * 0.62;
      const cam = new THREE.OrthographicCamera(-halfW, halfW, halfW, -halfW, 0.1, 100);
      cam.position.set(cx, cy, cz + 20);
      cam.lookAt(cx, cy, cz);
      const scene = new THREE.Scene();
      scene.add(new THREE.AmbientLight(0xffffff, 1.0)); // 平光 = 输出色即 albedo × 配方乘子

      const readRGBA = () => {
        const gl = renderer.getContext();
        const buf = new Uint8Array(W * H * 4);
        gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, buf);
        return buf;
      };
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

      const defMat = mats.createFacilityRockeryStoneMaterial({ color: 0xb08a4f, metalness: 0, roughness: 0.88 });
      defMat.flatShading = true;
      const mossMat = srcMoss.material;

      const collect = (rgbBuf) => {
        // mossy 判据沿 _step2/step2-pixels.mjs：g 显著高于 r 与 b（苔绿 #7b8760 独有，
        // 土黄 #b08a4f / 灰褐 / 阴影变体均 r≥g）
        const rows = [];
        let mossy = 0, rock = 0;
        for (let y = 0; y < H; y++) {
          for (let x = 0; x < W; x++) {
            const i = (y * W + x) * 4;
            if (rgbBuf[i] === 255 && rgbBuf[i + 1] === 0 && rgbBuf[i + 2] === 255) continue;
            const r = rgbBuf[i], g = rgbBuf[i + 1], b = rgbBuf[i + 2];
            const u = uvBuf[i] / 255, v = uvBuf[i + 1] / 255;
            const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
            const isMoss = g > r + 6 && g > b + 6;
            if (isMoss) mossy++;
            rock++;
            rows.push({ u, v, r, g, b, lum, isMoss });
          }
        }
        // ① v 10 带覆率曲线（苔覆主判读——下部湿带 + 收顶排除）
        const byV = [];
        for (let vb = 0; vb < 10; vb++) {
          const sel = rows.filter(p => p.v >= vb / 10 && p.v < vb / 10 + 0.1);
          byV.push(sel.length >= 8 ? { n: sel.length, mossFrac: +(sel.filter(p => p.isMoss).length / sel.length).toFixed(3) } : null);
        }
        // ② σ 5 带覆率（v 中区 0.30–0.78——排除下部湿带与顶部排除带，纯缝因子响应）
        const byU = [];
        for (let ub = 0; ub < 5; ub++) {
          const sel = rows.filter(p => p.u >= ub / 5 && p.u < ub / 5 + 0.2 && p.v >= 0.30 && p.v < 0.78);
          byU.push(sel.length >= 8 ? { n: sel.length, mossFrac: +(sel.filter(p => p.isMoss).length / sel.length).toFixed(3) } : null);
        }
        // ③ matrix v 10 × σ 5（结构全景）
        const matrix = [];
        for (let vb = 0; vb < 10; vb++) {
          const row = [];
          for (let ub = 0; ub < 5; ub++) {
            const sel = rows.filter(p => p.v >= vb / 10 && p.v < vb / 10 + 0.1 && p.u >= ub / 5 && p.u < ub / 5 + 0.2);
            row.push(sel.length >= 8 ? +(sel.filter(p => p.isMoss).length / sel.length).toFixed(2) : null);
          }
          matrix.push(row);
        }
        // ④ σ 20 桶明度剖面（v 中区 0.30–0.78——default 勾缝 rim 深色读向）
        const sigmaLum = [];
        for (let fb = 0; fb < 20; fb++) {
          const sel = rows.filter(p => p.u >= fb / 20 && p.u < fb / 20 + 0.05 && p.v >= 0.30 && p.v < 0.78);
          sigmaLum.push(sel.length >= 8 ? +(sel.reduce((s, p) => s + p.lum, 0) / sel.length).toFixed(1) : null);
        }
        return { rockPixels: rock, mossFracTotal: +(mossy / Math.max(rock, 1)).toFixed(3), byV, byU, matrix, sigmaLum };
      };

      mesh.material = mossMat;
      scene.add(mesh);
      renderer.render(scene, cam);
      const moss = collect(readRGBA());
      mesh.material = defMat;
      renderer.render(scene, cam);
      const def = collect(readRGBA());

      mossMat.dispose(); defMat.dispose(); debugMat.dispose(); geo.dispose();
      srcMoss.geometry.dispose(); srcMoss.material.dispose();
      renderer.dispose();
      return { moss, def };
    };

    // seed 路由：first[slot]（027.5/027.6 _step2 实测 {0:6,1:3,2:1,3:4,4:2,5:10}——页内重探）
    const mod = await import('/src/domain/assets/shapeFamily.ts');
    const first = {};
    for (let s = 1; s < 20000; s++) {
      const slot = mod.shapeSlotOf(s, 6);
      if (first[slot] === undefined) first[slot] = s;
      if (Object.keys(first).length === 6) break;
    }
    return { first, slot0: runSlot(first[0]), slot1: runSlot(first[1]) };
  })()`);

  const pixConsole = await evalJs(`window.__t02706PixConsole`);
  return { pixConsole, result };
};
