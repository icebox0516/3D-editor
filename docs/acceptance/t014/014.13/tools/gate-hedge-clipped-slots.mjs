// T014.13 绿篱取证·补帧：place 路径 euonymus clipped 几何未变球（视觉三判一致 +
// A/B 差分 38k px = 材质级生效）——用 **Stage 句柄路径**（几何真源 build({preset})）
// mountSlots({preset:'clipped'}) 8 球 4×2 阵补「绿篱球排读向」证据帧（与 place 帧
// 并列记档：产品路径 presetSplitsGeometry 疑似缺口归主代理裁定，不在族门修 src）。
// 机位 viewSlots({distance:12, az35, el8})——绿篱球阵读向。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  for (let i = 0; i < 40 && (await evalJs('typeof window.__euonymus')) !== 'object'; i++) await sleep(500);
  await evalJs(`window.__euonymus.mountSlots({ preset: 'clipped' })`);
  await evalJs('window.__euonymus.freezeTime()');
  await evalJs('window.__euonymus.viewSlots({ distance: 12, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot('docs/acceptance/t014/014.13/hedge-clipped-slots-12m.png');
  const stats = await evalJs('window.__euonymus.stats()');
  await evalJs('window.__euonymus.unmount()');
  return { stats };
};
