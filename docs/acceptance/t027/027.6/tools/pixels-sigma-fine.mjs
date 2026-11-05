// T027.6 Step 4 补充探针：σ 高带十分位细分（可见表面 σ 分布集中 ≥0.85——Step 2 带位
// 校准注释记档的结构性；本探针把 u 0.80–1.00 细分 4 带 × v 三区，读「缝富集：σ 越高
// 苔覆覆率越高」的直接响应 + default 同带全零）。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1280, 800);
  await sleep(3000);

  return evalJs(`(async () => {
    let THREE;
    try { THREE = await import('/node_modules/.vite/deps/three.js?v=d53dc4e6'); }
    catch { THREE = await import('/node_modules/.vite/deps/three.js'); }
    const rockery = await import('/src/runtime/procedural/assets/asset_rockery.asset.ts');
    const mats = await import('/src/runtime/procedural/materials/facilityMaterials.ts');

    const W = 512, H = 512;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
    renderer.setPixelRatio(1); renderer.setSize(W, H, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setClearColor(0xff00ff, 1);

    const mod = await import('/src/domain/assets/shapeFamily.ts');
    const first = {};
    for (let s = 1; s < 20000; s++) {
      const slot = mod.shapeSlotOf(s, 6);
      if (first[slot] === undefined) first[slot] = s;
      if (Object.keys(first).length === 6) break;
    }

    const run = (seed) => {
      const src = rockery.build({ seed, preset: 'moss' });
      const geo = src.geometry.clone();
      geo.computeBoundingBox();
      const bb = geo.boundingBox;
      const cx = (bb.min.x + bb.max.x) / 2, cy = (bb.min.y + bb.max.y) / 2, cz = (bb.min.z + bb.max.z) / 2;
      const halfW = Math.max(bb.max.x - bb.min.x, bb.max.y - bb.min.y) * 0.62;
      const cam = new THREE.OrthographicCamera(-halfW, halfW, halfW, -halfW, 0.1, 100);
      cam.position.set(cx, cy, cz + 20); cam.lookAt(cx, cy, cz);
      const scene = new THREE.Scene();
      scene.add(new THREE.AmbientLight(0xffffff, 1.0));
      const gl = renderer.getContext();
      const read = () => { const b = new Uint8Array(W * H * 4); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, b); return b; };
      const debugMat = new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        vertexShader: 'varying vec2 vDiag; void main(){ vDiag = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: 'varying vec2 vDiag; void main(){ gl_FragColor = vec4(vDiag.x, vDiag.y, 0.0, 1.0); }',
      });
      const mesh = new THREE.Mesh(geo, debugMat);
      scene.add(mesh); renderer.render(scene, cam);
      const uv = read(); scene.remove(mesh);

      const collect = (rgb) => {
        // σ 4 细分带（0.80–0.85 / 0.85–0.90 / 0.90–0.95 / 0.95–1.00）× v 三区（低 0–0.42 湿带 /
        // 中 0.42–0.78 / 高 0.78–1.0 排除带）
        const bands = [[0.80,0.85],[0.85,0.90],[0.90,0.95],[0.95,1.001]];
        const vZ = [[0,0.42],[0.42,0.78],[0.78,1.001]];
        const out = [];
        for (const [vl, vh] of vZ) {
          const row = [];
          for (const [ul, uh] of bands) {
            let n = 0, m = 0;
            for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
              const i = (y * W + x) * 4;
              if (rgb[i] === 255 && rgb[i+1] === 0 && rgb[i+2] === 255) continue;
              const u = uv[i] / 255, v = uv[i+1] / 255;
              if (u >= ul && u < uh && v >= vl && v < vh) {
                n++;
                if (rgb[i+1] > rgb[i] + 6 && rgb[i+1] > rgb[i+2] + 6) m++;
              }
            }
            row.push(n >= 8 ? { n, mossFrac: +(m / n).toFixed(3) } : null);
          }
          out.push(row);
        }
        return out;
      };

      mesh.material = src.material;
      scene.add(mesh); renderer.render(scene, cam);
      const moss = collect(read());
      mesh.material = mats.createFacilityRockeryStoneMaterial({ color: 0xb08a4f, metalness: 0, roughness: 0.88 });
      mesh.material.flatShading = true;
      renderer.render(scene, cam);
      const def = collect(read());
      src.geometry.dispose(); src.material.dispose();
      mesh.material.dispose(); debugMat.dispose(); geo.dispose(); renderer.dispose();
      return { moss, def };
    };

    return { slot0: run(first[0]), slot1: run(first[1]) };
  })()`);
};
