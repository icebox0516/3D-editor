// T027.3 Step 4 补拍批：tri ×N 精确对账（加长 Home 飞行收敛 + 紧网格）——首轮 tri-batch-9
// 未传 spacing（缺省 11m 网格）+ 收敛不足致读数失真；Contact Sheet 首轮 13406 亦疑飞行中帧。
const FRAMES = 'docs/acceptance/t027/027.3/frames';
const F = 'asset_field_rock';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`(() => {
    window.__t02703ConsoleF = [];
    const push = (level) => (...a) => window.__t02703ConsoleF.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-f-on';
  })()`);

  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );

  const shot = async (placeOpts, viewOpts, file, settle = 2800) => {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await pressHome();
    await sleep(settle);
    await screenshot(`${FRAMES}/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.unfreezeTime()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(300);
    return { dc: st.drawCalls, tri: st.triangles, obj: st.objects, file };
  };

  const results = [];
  // 9 枚紧网格（spacing 2.2 → 3×3 ≈4.4m 见方全入画）：期望 2×4168+14 = 8350
  results.push(await shot(
    { assetId: F, count: 9, seedBase: 200, spacing: 2.2, jitter: false },
    { azimuthDeg: 35, elevationDeg: 50, distance: 10 },
    'tri-batch-9.png'));
  // Contact Sheet 重拍（2800ms 收敛）：期望 2×8236+14 = 16486（如仍差 = 影剔除 O-6 记档）
  results.push(await shot(
    { assetId: F, count: 18, seedBase: 200, presets: ['default', 'ochre', 'moss'], spacing: 2.2, jitter: true },
    { azimuthDeg: 35, elevationDeg: 50, distance: 14 },
    'contact-sheet-6slots-3cards.png'));
  // 粒径谱重拍（2600ms 收敛）：期望 2×2668+14 = 5350
  results.push(await shot(
    { assetId: F, count: 6, seedBase: 212, spacing: 1.6, jitter: false },
    { azimuthDeg: 35, elevationDeg: 30, distance: 7 },
    'size-spectrum-6slots.png'));

  const consoleF = await evalJs('window.__t02703ConsoleF');
  return { results, consoleF };
};
