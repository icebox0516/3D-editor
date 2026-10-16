// T014.10 复验轮 Phase A3 下游定位载荷：P1 alphaToCoverage 状态关断（纯材质态——不碰着色器）
// 判读：A2C OFF + alphaTest 0.5 → 硬裁切路径（if (a<0.5) discard）。白花出现 ⇒ SDF α 值健康
// 且 discard 通过，灭片段层 = A2C 覆盖率转换（smoothstep(αT, αT+fwidth(a), a) 路径）；
// 仍无花 ⇒ α 值在 alphatest 处 <0.5（与 petviz 读数矛盾——进一层读回）。
(() => {
  window.__gardenia.unmount();
  window.__gardenia.mount();
  window.__gardenia.freezeTime();
  window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 });
  const scene = window.__envProbe.scene;
  let mesh = null;
  scene.traverse((n) => { if (!mesh && n.isMesh && n.geometry && n.geometry.attributes && n.geometry.attributes.aLeafRand && n.geometry.attributes.aLeafRand.array.some((v) => v > 0)) mesh = n; });
  const canopy = (Array.isArray(mesh.material) ? mesh.material : [mesh.material])[1];
  canopy.alphaToCoverage = false; // 运行时材质态（可逆——探针后重挂载即净）
  canopy.needsUpdate = true;
  return 'a2c-off armed (alphaToCoverage=false, alphaTest=' + canopy.alphaTest + ', transparent=' + canopy.transparent + ', depthWrite=' + canopy.depthWrite + ', side=' + canopy.side + ')';
})()
