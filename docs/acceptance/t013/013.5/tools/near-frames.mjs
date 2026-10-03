// T013.5 Step 4 近距仲裁帧（复用 013.1 tools/cdp.mjs 驱动 + spectabilisStage 句柄——
// 非重建量化工具，仅补两个近距机位：朵级卵形带爪瓣 + 蕾粉开白双色 + 长梗斜展疏松聚簇 /
// 椭圆-长椭圆叶形双身份读向仲裁；013.3/013.4 近帧仲裁纪律沿用〔朵级/叶形读向须 4–5m 近帧〕）。
// 冻结风相位（freezeTime）与基线帧同口径。
//   · near-cluster-4m.png：blossom 卡 4m 侧视——伞房近伞形 4–6 朵疏松聚簇读向
//     （大花径 4–5cm @4m ≈ 20–26px + 长梗 2–3cm 斜展 → 簇成员松散、天光透现
//     ——vs yedoensis 密团读向横照）+ 朵级卵形带爪瓣 + 蕾深粉 #e7abc0 → 开白 #f4eaed
//     双色时相（族内独有蕾-花强对比——近帧仲裁位）；
//   · near-foliage-5m.png：default 卡 5m——椭圆-长椭圆 5–8×2–3cm（≈2.3–2.6:1）
//     叶形谱位读向（persica near-foliage-5m 同机位口径——披针 3–4.3:1 横照对照）。
// 用法：node docs/acceptance/t013/013.1/tools/cdp.mjs docs/acceptance/t013/013.5/tools/near-frames.mjs
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  const OUT = 'docs/acceptance/t013/013.5';

  // 近距花季卡：4m 侧视——疏松聚簇 + 朵级瓣形 + 蕾粉开白双色
  await evalJs('window.__spectabilis.mount({ preset: "blossom" })');
  await evalJs('window.__spectabilis.freezeTime()');
  await evalJs('window.__spectabilis.view({ distance: 4, azimuthDeg: 35, elevationDeg: 10 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-cluster-4m.png`);
  await evalJs('window.__spectabilis.unmount()');

  // 近距长季卡：5m——椭圆-长椭圆叶形谱位读向
  await evalJs('window.__spectabilis.mount({ preset: "default" })');
  await evalJs('window.__spectabilis.freezeTime()');
  await evalJs('window.__spectabilis.view({ distance: 5, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-foliage-5m.png`);
  await evalJs('window.__spectabilis.unmount()');
  return { done: true };
};
