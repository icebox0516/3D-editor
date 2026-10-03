// T013.7 Step 4 近距判读帧对（复用 013.1 tools/cdp.mjs 驱动 + lagerstroemiaStage
// 句柄——非重建量化工具；013.5 判读距离纪律直接沿用〔簇级读向 6m+ / 朵级贴枝
// 4–5m——013.5 近帧仲裁链引出的族级纪律〕）。冻结风相位（freezeTime）与基线帧同口径。
//   · shell-6m-el22.png：blossom 上斜 22° 外壳视角（6m——外层圆锥序对着天空成像，
//     无纵深堆叠干扰；序级锥形剪影 + 顶生挂序节奏的正位判读帧——**簇级读向 6m+ 纪律
//     位**，013.5/013.6 shell-6m-el22 同位复刻）；
//   · near-flower-4m.png：blossom 卡 4m 侧视——朵级贴枝读向（圆锥序朵粒 3–4cm
//     @4m ≈ 14–19px + 六瓣皱波全瓣面 + 长爪域 + 蕊显性 fringe + 心深缘浅径向双色
//     〔方向翻转第二例——近帧仲裁位〕+ 蕾 mauve #b5a3cf → 开瓣缘浅 #e1deeb 双色
//     时相；**4m 侧切纵深堆叠伪缺陷教训（013.5）：序级结论以 shell-6m 为准、本帧
//     只作朵级贴枝参考**；
//   · near-foliage-5m.png：default 卡 5m——椭圆-阔矩圆-倒卵 1.6–2.0:1 全缘叶形读向
//     （ligustrum 对位复制 + 倒卵端变幅 + 微凹端弱表达——013.6 near-foliage-5m 同位
//     横照：形同谱位差分读向）。
// 用法：node docs/acceptance/t013/013.1/tools/cdp.mjs docs/acceptance/t013/013.7/tools/near-frames.mjs
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  const OUT = 'docs/acceptance/t013/013.7';

  // blossom 外壳视角：6m / el22——外层圆锥序对天空成像（序级读向正位帧）
  await evalJs('window.__lagerstroemia.mount({ preset: "blossom" })');
  await evalJs('window.__lagerstroemia.freezeTime()');
  await evalJs('window.__lagerstroemia.view({ distance: 6, azimuthDeg: 35, elevationDeg: 22 })');
  await sleep(1200);
  await screenshot(`${OUT}/shell-6m-el22.png`);
  await evalJs('window.__lagerstroemia.unmount()');

  // 近距花季卡：4m 侧视——朵级贴枝（六瓣皱波 + 长爪 + 蕊 fringe + 心深缘浅双色时相）
  await evalJs('window.__lagerstroemia.mount({ preset: "blossom" })');
  await evalJs('window.__lagerstroemia.freezeTime()');
  await evalJs('window.__lagerstroemia.view({ distance: 4, azimuthDeg: 35, elevationDeg: 10 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-flower-4m.png`);
  await evalJs('window.__lagerstroemia.unmount()');

  // 近距长季卡：5m——椭圆-倒卵全缘叶形谱位读向（ligustrum 对位 + 微凹端弱表达）
  await evalJs('window.__lagerstroemia.mount({ preset: "default" })');
  await evalJs('window.__lagerstroemia.freezeTime()');
  await evalJs('window.__lagerstroemia.view({ distance: 5, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-foliage-5m.png`);
  await evalJs('window.__lagerstroemia.unmount()');
  return { done: true };
};
