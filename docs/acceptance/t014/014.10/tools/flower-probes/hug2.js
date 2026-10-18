(() => {
  // T014.10R Step 3b-1：第二张花卡（卡 2——step3a-hug-card2-18cm 同卡同法）正对定位
  // （hug.js 首卡变体：vs.slice(6,12) 第二花卡 6 顶点块；卡心 + 法线 × 0.18m 正对）
  const scene = window.__envProbe.scene;
  let mesh = null;
  scene.traverse((n) => { if (!mesh && n.isMesh && n.geometry && n.geometry.attributes && n.geometry.attributes.aLeafRand && n.geometry.attributes.aLeafRand.array.some((v) => v > 0)) mesh = n; });
  const g = mesh.geometry, uv = g.attributes.uv.array, pos = g.attributes.position.array;
  let vs = [];
  for (let i = 0; i < uv.length / 2; i++) if (uv[i * 2 + 1] >= 3.0 && uv[i * 2 + 1] < 6.0) vs.push(i);
  const card6 = vs.slice(6, 12);
  const c = [0,1,2].map(k => (pos[card6[0]*3+k] + pos[card6[1]*3+k] + pos[card6[2]*3+k] + pos[card6[5]*3+k]) / 4);
  const nrm = [0,1,2].map(k => g.attributes.normal.array[card6[0]*3+k]);
  const cam = c.map((v,k) => v + nrm[k] * 0.18);
  const camObj = window.__envProbe.camera;
  camObj.position.set(cam[0], cam[1], cam[2]);
  window.__envProbe.controls.target.set(c[0], c[1], c[2]);
  window.__envProbe.controls.update();
  window.__gardHugInfo = { cardCenter: c, normal: nrm, camPos: cam, card2UV: [uv[card6[0]*2], uv[card6[0]*2+1]] };
  return JSON.stringify(window.__gardHugInfo);
})()
