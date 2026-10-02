// T013.4 Step 3c/4 近距仲裁帧（复用 013.1 tools/cdp.mjs 驱动 + mumeStage 句柄——
// 非重建量化工具，仅补两个近距机位：朵级单瓣结构 / zigzag 枝姿双身份读向仲裁；
// 013.3 近帧仲裁纪律沿用〔朵级/枝姿读向须 4–5m 近帧〕）。冻结风相位（freezeTime）
// 与基线帧同口径。两帧均在 default 卡（花期裸枝相——朵级与裸枝 zigzag 同卡可读，
// 与花壳同帧身份＝Step 1 裁定 3 的可见性档位判读前提）。
//   · near-flower-4m.png：4m 侧仰视——朵级单瓣 5 圆瓣平开碟形 + 蕊心淡黄 + 萼紫红褐
//     × 白瓣对比（花径 2–2.5cm @4m ≈ 10–13px，朵级判读极限档——比 persica 4.5m 收半档
//     ＝花径小一档的近距补偿）；
//   · near-zigzag-5m.png：5m——zigzag 枝姿读向（L4/L5 末级方位角交替折角 + 节间段长
//     2–5cm〔@5m ≈ 8–20px/段〕；身份承重②判读项＝任务书待裁决位 3/7：中距裸枝折角
//     可辨〔M25/cards-14m 帧判读〕+ 近帧节间段长读向〔本帧〕）。
// 用法：node docs/acceptance/t013/013.1/tools/cdp.mjs docs/acceptance/t013/013.4/tools/near-frames.mjs
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  const OUT = 'docs/acceptance/t013/013.4';

  // 近距花期卡：4m 侧仰视——朵级结构（单瓣 5 圆瓣碟形 + 蕊心淡黄 + 萼紫红褐 × 白瓣）
  await evalJs('window.__mume.mount({ preset: "default" })');
  await evalJs('window.__mume.freezeTime()');
  await evalJs('window.__mume.view({ distance: 4, azimuthDeg: 35, elevationDeg: 12 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-flower-4m.png`);
  await evalJs('window.__mume.unmount()');

  // 近距花期卡（裸枝枝姿读向）：5m——zigzag 末级折角 + 节间段长 2–5cm 读向
  await evalJs('window.__mume.mount({ preset: "default" })');
  await evalJs('window.__mume.freezeTime()');
  await evalJs('window.__mume.view({ distance: 5, azimuthDeg: 35, elevationDeg: 10 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-zigzag-5m.png`);
  await evalJs('window.__mume.unmount()');
  return { done: true };
};
