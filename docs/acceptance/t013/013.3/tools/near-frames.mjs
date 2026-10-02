// T013.3 Step 4 近距仲裁帧（复用 013.1 tools/cdp.mjs 驱动 + persicaStage 句柄——非重建
// 量化工具，仅补两个近距机位：重瓣朵级结构 / 披针叶形双身份读向仲裁；14m 判读者建议
// 「3–5m 近距帧取证单朵结构」补帧）。冻结风相位（freezeTime）与基线帧同口径。
// 用法：node docs/acceptance/t013/013.1/tools/cdp.mjs docs/acceptance/t013/013.3/tools/near-frames.mjs
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  const OUT = 'docs/acceptance/t013/013.3';

  // 近距花期卡：4.5m 侧仰视——朵级结构（外轮五瓣场 + 内轮瓣化填充 + 皱波缘 + 中心深化）
  await evalJs('window.__persica.mount({ preset: "default" })');
  await evalJs('window.__persica.freezeTime()');
  await evalJs('window.__persica.view({ distance: 4.5, azimuthDeg: 35, elevationDeg: 12 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-flower-4m.png`);
  await evalJs('window.__persica.unmount()');

  // 近距叶相卡：5m——披针形叶（长宽比 3–4.3:1 细长读向 vs 圆钝）+ 小枝绿转红
  await evalJs('window.__persica.mount({ preset: "foliage" })');
  await evalJs('window.__persica.freezeTime()');
  await evalJs('window.__persica.view({ distance: 5, azimuthDeg: 35, elevationDeg: 12 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-foliage-5m.png`);
  await evalJs('window.__persica.unmount()');
  return { done: true };
};
