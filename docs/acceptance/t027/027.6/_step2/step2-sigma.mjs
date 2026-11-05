// T027.6 Step 2 缝场分布探针：uv 调试通道 σ 直方图（10 桶 × v 5 区）+ v 直方图——
// 判定可见表面 σ 饱和度（contactσ 0.9 上限 vs rimσ 1.0 的分布结构）。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1280, 800);
  await sleep(3000);

  return evalJs(`(async () => {
    const THREE = await import('/node_modules/.vite/deps/three.js?v=d53dc4e6');
    const rockery = await import('/src/runtime/procedural/assets/asset_rockery.asset.ts');
    const W = 512, H = 512;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
    renderer.setPixelRatio(1); renderer.setSize(W, H, false);
    renderer.setClearColor(0xff00ff, 1);
    const src = rockery.build();
    const geo = src.geometry.clone();
    geo.computeBoundingBox();
    const bb = geo.boundingBox;
    const cx = (bb.min.x + bb.max.x) / 2, cy = (bb.min.y + bb.max.y) / 2, cz = (bb.min.z + bb.max.z) / 2;
    const halfW = Math.max(bb.max.x - bb.min.x, bb.max.y - bb.min.y) * 0.62;
    const cam = new THREE.OrthographicCamera(-halfW, halfW, halfW, -halfW, 0.1, 100);
    cam.position.set(cx, cy, cz + 20); cam.lookAt(cx, cy, cz);
    const scene = new THREE.Scene();
    const debugMat = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      vertexShader: 'varying vec2 vDiag; void main(){ vDiag = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'varying vec2 vDiag; void main(){ gl_FragColor = vec4(vDiag.x, vDiag.y, 0.0, 1.0); }',
    });
    scene.add(new THREE.Mesh(geo, debugMat));
    renderer.render(scene, cam);
    const gl = renderer.getContext();
    const buf = new Uint8Array(W * H * 4);
    gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, buf);
    let rock = 0;
    const hist = new Array(10).fill(0);
    const vHist = new Array(10).fill(0);
    const cross = []; // v 5 区 × σ 10 桶
    for (let i = 0; i < 5; i++) cross.push(new Array(10).fill(0));
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      if (buf[i] === 255 && buf[i + 1] === 0 && buf[i + 2] === 255) continue;
      rock++;
      const u = buf[i] / 255, v = buf[i + 1] / 255;
      hist[Math.min(9, Math.floor(u * 10))]++;
      vHist[Math.min(9, Math.floor(v * 10))]++;
      cross[Math.min(4, Math.floor(v * 5))][Math.min(9, Math.floor(u * 10))]++;
    }
    debugMat.dispose(); geo.dispose(); renderer.dispose();
    src.geometry.dispose(); src.material.dispose();
    return { rock, hist, vHist, cross };
  })()`);
};
