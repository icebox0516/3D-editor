// T013.6 Step 4 近距判读帧对（复用 013.1 tools/cdp.mjs 驱动 + micromalusStage 句柄——
// 非重建量化工具；013.5 判读距离纪律直接沿用〔簇级读向 6m+ / 朵级贴枝 4–5m——
// 013.5 近帧仲裁链引出的族级纪律〕）。冻结风相位（freezeTime）与基线帧同口径。
//   · shell-6m-el22.png：blossom 上斜 22° 外壳视角（6m——外层簇对着天空成像，无纵深
//     堆叠干扰；疏松聚簇 + 簇级读向的正位判读帧——**簇级读向 6m+ 纪律位**，013.5
//     shell-6m-el22 同位复刻）；
//   · near-cluster-4m.png：blossom 卡 4m 侧视——朵级贴枝读向（伞形聚簇 4–7 朵疏松 +
//     花径 ca.4cm @4m ≈ 18–22px + 长梗 2–3cm 斜展 → 簇成员松散、天光透现——vs
//     yedoensis 密团/spectabilis 4–6 朵横照）+ 朵级近圆瓣短爪 + 蕾 carmine #e6a0b9 →
//     开瓣缘粉 #eecdda / 瓣心近白 #faf8f6 外深内浅瓣内径向双色（族内首个开瓣自身
//     双色——近帧仲裁位）；**4m 侧切纵深堆叠伪缺陷教训（013.5）：簇级结论以
//     shell-6m 为准、本帧只作朵级贴枝参考**；
//   · near-foliage-5m.png：default 卡 5m——椭圆-长椭圆 5–10×2.5–5cm（≈2.0–2.7:1
//     尺度域放大一档）+ 尖锐锯齿载波读向（spectabilis 2.3–2.6:1 同谱位横照——形同
//     尺度大一档差分读向）。
// 用法：node docs/acceptance/t013/013.1/tools/cdp.mjs docs/acceptance/t013/013.6/tools/near-frames.mjs
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  const OUT = 'docs/acceptance/t013/013.6';

  // blossom 外壳视角：6m / el22——外层簇对天空成像（簇级读向正位帧）
  await evalJs('window.__micromalus.mount({ preset: "blossom" })');
  await evalJs('window.__micromalus.freezeTime()');
  await evalJs('window.__micromalus.view({ distance: 6, azimuthDeg: 35, elevationDeg: 22 })');
  await sleep(1200);
  await screenshot(`${OUT}/shell-6m-el22.png`);
  await evalJs('window.__micromalus.unmount()');

  // 近距花季卡：4m 侧视——朵级贴枝（疏松聚簇 + 近圆短爪瓣 + 瓣内径向双色）
  await evalJs('window.__micromalus.mount({ preset: "blossom" })');
  await evalJs('window.__micromalus.freezeTime()');
  await evalJs('window.__micromalus.view({ distance: 4, azimuthDeg: 35, elevationDeg: 10 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-cluster-4m.png`);
  await evalJs('window.__micromalus.unmount()');

  // 近距长季卡：5m——椭圆-长椭圆尺度放大一档 + 尖锐锯齿读向
  await evalJs('window.__micromalus.mount({ preset: "default" })');
  await evalJs('window.__micromalus.freezeTime()');
  await evalJs('window.__micromalus.view({ distance: 5, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-foliage-5m.png`);
  await evalJs('window.__micromalus.unmount()');
  return { done: true };
};
