// T014.1 归因诊断②：同机位空场参照 + canopy-only / bark-only 各自差分贡献
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1700, 1100);
  for (let i = 0; i < 30 && (await evalJs('typeof window.__euonymus')) !== 'object'; i++) await sleep(500);

  const withStage = (fn) => evalJs(`(function () {
    let stage = null;
    window.__envProbe.scene.traverse((n) => { if (n.name === 'euonymus-dev-stage') stage = n; });
    ${fn}
  })()`);

  // 定机位：mount → view M8 → freeze → unmount → 拍空场
  await evalJs('window.__euonymus.mount()');
  await evalJs('window.__euonymus.freezeTime()');
  await evalJs('window.__euonymus.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })');
  await evalJs('window.__euonymus.unmount()');
  await sleep(1200);
  await screenshot('docs/acceptance/t014/014.1/diag2-empty.png');

  // 重挂（同 seed 同形态）+ freeze + 同机位
  await evalJs('window.__euonymus.mount()');
  await evalJs('window.__euonymus.freezeTime()');
  await evalJs('window.__euonymus.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1200);
  await screenshot('docs/acceptance/t014/014.1/diag2-full.png');

  // bark 隐（canopy-only）
  await withStage(`stage.traverse((n) => { if (n.isMesh) { const m = Array.isArray(n.material) ? n.material[0] : n.material; if (m) m.visible = false; } });`);
  await sleep(800);
  await screenshot('docs/acceptance/t014/014.1/diag2-canopy-only.png');
  // 恢复 bark、隐 canopy（bark-only）
  await withStage(`stage.traverse((n) => { if (n.isMesh) { const ms = Array.isArray(n.material) ? n.material : [n.material]; if (ms[0]) ms[0].visible = true; if (ms[1]) ms[1].visible = false; } });`);
  await sleep(800);
  await screenshot('docs/acceptance/t014/014.1/diag2-bark-only.png');
  // 恢复
  await withStage(`stage.traverse((n) => { if (n.isMesh) { const ms = Array.isArray(n.material) ? n.material : [n.material]; if (ms[1]) ms[1].visible = true; } });`);

  // 附加探针：canopy 材质 uniform/注入串现场态（自定义程序 uniform 是否挂上）
  const probe = await evalJs(`(function () {
    let stage = null;
    window.__envProbe.scene.traverse((n) => { if (n.name === 'euonymus-dev-stage') stage = n; });
    let res = null;
    stage.traverse((n) => {
      if (n.isMesh !== true || res) return;
      const m = Array.isArray(n.material) ? n.material[1] : n.material;
      res = {
        type: m.type,
        uniforms: m.userData ? Object.keys(m.userData) : [],
        colorHex: m.color ? '#' + m.color.getHexString() : null,
        opacity: m.opacity,
        programCacheKey: typeof m.customProgramCacheKey === 'function' ? m.customProgramCacheKey() : null,
        // onBeforeCompile 源码前 120 字符（确认注入体非空）
        obcHead: typeof m.onBeforeCompile === 'function' ? String(m.onBeforeCompile).slice(0, 150) : null,
      };
    });
    return res;
  })()`);
  return { probe };
};
