// T028.4 Step 2 场景对象定位探针：查 __tree3aPerf 暴露面 + 场景内 pavilion
// 实例的世界包围盒 → 相机投影像素框（屋面坡面定位的确定性 ground truth）。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const perfKeys = await evalJs(`Object.keys(window.__tree3aPerf)`);
  await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_garden_pavilion', count: 1, seedBase: 1, jitter: false })`);
  await evalJs(`window.__tree3aPerf.view({ azimuthDeg: 35, elevationDeg: 30, distance: 5.5 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(600);
  const sceneProbe = await evalJs(`(() => {
    // 场景遍历：从任意 Object3D 根出发找 pavilion InstancedMesh 与相机
    const out = { perfKeys: Object.keys(window.__tree3aPerf) };
    const anyObj = window.__tree3aPerf;
    for (const k of Object.keys(anyObj)) {
      const v = anyObj[k];
      out['type:' + k] = typeof v;
    }
    return out;
  })()`);
  return { perfKeys, sceneProbe };
};
