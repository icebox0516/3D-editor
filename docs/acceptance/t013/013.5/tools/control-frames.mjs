// T013.5 Step 4 差分对照仲裁（复用 013.1 tools/cdp.mjs）——两帧：
//   · control-mume-4m.png：013.4 mume near-flower-4m 同协议复拍（已知良好对照组——
//     同 AI 判读器同近距侧切条件下 mume 应保持「可辨」读向；若对照组同样读出
//     噪声/矩形碎片 → 缺陷归近距视角 + 判读超读，非 spectabilis 特有）；
//   · shell-6m-el22.png：spectabilis blossom 上斜 22° 外壳视角（6m——外层簇对着
//     天空成像，无纵深堆叠干扰；疏松聚簇 + 朵级读向的正位判读帧）。
// 用法：node docs/acceptance/t013/013.1/tools/cdp.mjs docs/acceptance/t013/013.5/tools/control-frames.mjs
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  const OUT = 'docs/acceptance/t013/013.5';

  // 对照组：mume 花期卡 4m 侧仰视（013.4 near-flower-4m 逐字参数）
  await evalJs('window.__mume.mount({ preset: "default" })');
  await evalJs('window.__mume.freezeTime()');
  await evalJs('window.__mume.view({ distance: 4, azimuthDeg: 35, elevationDeg: 12 })');
  await sleep(1200);
  await screenshot(`${OUT}/control-mume-4m.png`);
  await evalJs('window.__mume.unmount()');

  // spectabilis blossom 外壳视角：6m / el22——外层簇对天空成像
  await evalJs('window.__spectabilis.mount({ preset: "blossom" })');
  await evalJs('window.__spectabilis.freezeTime()');
  await evalJs('window.__spectabilis.view({ distance: 6, azimuthDeg: 35, elevationDeg: 22 })');
  await sleep(1200);
  await screenshot(`${OUT}/shell-6m-el22.png`);
  await evalJs('window.__spectabilis.unmount()');
  return { done: true };
};
