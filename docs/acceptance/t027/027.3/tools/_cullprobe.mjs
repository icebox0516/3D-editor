// T027.3 Step 4 剔除边界探针：实测相机距离 + 各实例 m 值——定位 spectrum/ankle 帧残余剔除根因。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  const out = [];
  const probe = async (label, placeOpts, viewOpts) => {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await pressHome();
    await sleep(2600);
    const info = await evalJs(`(() => {
      const st = window.__tree3aPerf.stats();
      const dist = window.__tree3aPerf.distribution();
      // 相机读数：无直接句柄——经 view 包内部不可达，改从渲染 DOM 无从取；用分布 + tri 间接。
      return { dc: st.drawCalls, tri: st.triangles, instances: dist.instances, buckets: dist.buckets, shadowCaster: dist.shadowCasterInstances };
    })()`);
    out.push({ label, ...info });
    await evalJs(`window.__tree3aPerf.unfreezeTime()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(300);
  };
  // spectrum 配置逐距（3 / 2.2）+ ankle（2.2 / 1.6）
  await probe('spectrum-d3', { assetId: 'asset_field_rock', count: 6, seedBase: 212, spacing: 1.2, jitter: false }, { azimuthDeg: 35, elevationDeg: 30, distance: 3 });
  await probe('spectrum-d2.2', { assetId: 'asset_field_rock', count: 6, seedBase: 212, spacing: 1.2, jitter: false }, { azimuthDeg: 35, elevationDeg: 30, distance: 2.2 });
  await probe('ankle-d2.2', { assetIds: ['asset_people_standing', 'asset_field_rock', 'asset_field_rock', 'asset_field_rock'], count: 4, seedBase: 9, spacing: 1.0, jitter: true }, { azimuthDeg: 60, elevationDeg: 15, distance: 2.2 });
  await probe('ankle-d1.6', { assetIds: ['asset_people_standing', 'asset_field_rock', 'asset_field_rock', 'asset_field_rock'], count: 4, seedBase: 9, spacing: 1.0, jitter: true }, { azimuthDeg: 60, elevationDeg: 15, distance: 1.6 });
  return out;
};
