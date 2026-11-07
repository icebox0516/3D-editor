// T028.4 Step 3b 批 1：三必做① 身份判定 + ② 统一基线帧 + console 转台轮。
// 机位协议沿 028.1–028.3 / _step2 实证：place → view(az/el) → freezeTime(25) →
// Home（落距者）；近景 wheel 缩放补偿。
// 帧规划：
//   baseline（az35/el10/d9——与 _step2/pavilion-mid.png 同参数，跨会话逐位比对）
//   + baseline-retake（批内复拍）——三必做②；
//   identity-az215-backlit（背光剪影：攒尖轮廓+凹曲屋面+翼角起翘+宝顶四要素）
//   identity-az90-side（侧向：柱列开敞四面临空+方柱网+檐口线）
//   identity-near-az35（近距：柱/额枋双环/坐凳楣子/椽头带/瓦垄）
//   roof-silhouette-az90-low / roof-silhouette-az0-low（屋面斜边贴天空低仰角 ×2
//     ——凹曲轮廓像素量化取帧，孤证多帧仲裁）
//   corner-az45（对角翼角：起翘+角部放射垄+老角梁+椽头带——屋顶语言必答）
//   eave-underside-az35（檐下仰视：望板底面封闭+椽头带+额枋层）
//   转台 az 0/60/120/180/240/300（console 零错零警轮，无截图）。
const FRAMES = 'docs/acceptance/t028/028.4/frames';
const PV = 'asset_garden_pavilion';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02804bConsole1 = [];
    const push = (level) => (...a) => window.__t02804bConsole1.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  // 金丝雀：canvas 拓扑（主 canvas 应 ≈ 主视口级——错绑小地图即弃用结构化工具）
  const canary = await evalJs(`(() => ({
    canvases: [...document.querySelectorAll('canvas')].map((c) => c.width + 'x' + c.height),
    perf: typeof window.__tree3aPerf,
  }))()`);

  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  const wheel = (n) => evalJs(`(() => {
    const c = document.querySelector('canvas');
    for (let i = 0; i < Math.abs(${n}); i++) {
      c.dispatchEvent(new WheelEvent('wheel', { deltaY: ${n} < 0 ? -120 : 120, clientX: 960, clientY: 500, bubbles: true, cancelable: true }));
    }
    return 'wheel';
  })()`);

  const results = [];
  const shot = async (label, viewOpts, file, postHome = null, placeOpts = null) => {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts ?? { assetId: PV, count: 1, seedBase: 1, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await pressHome();
    await sleep(1200);
    if (postHome) { await postHome(); await sleep(600); }
    await screenshot(`${FRAMES}/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    return { label, stats: { dc: st.drawCalls, tri: st.triangles, obj: st.objects, prog: st.programs }, file };
  };

  // ── 三必做② 基线帧（+ 批内复拍）──
  results.push(await shot('baseline', { azimuthDeg: 35, elevationDeg: 10, distance: 9 }, 'baseline.png'));
  results.push(await shot('baseline-retake', { azimuthDeg: 35, elevationDeg: 10, distance: 9 }, 'baseline-retake.png'));

  // ── 三必做① 身份机位组 ──
  results.push(await shot('az215-backlit', { azimuthDeg: 215, elevationDeg: 12, distance: 10 }, 'identity-az215-backlit.png'));
  results.push(await shot('az90-side', { azimuthDeg: 90, elevationDeg: 8, distance: 8 }, 'identity-az90-side.png'));
  results.push(await shot('near-az35', { azimuthDeg: 35, elevationDeg: 6, distance: 6 }, 'identity-near-az35.png'));
  results.push(await shot('roof-silhouette-az90', { azimuthDeg: 90, elevationDeg: 3, distance: 8 }, 'roof-silhouette-az90-low.png'));
  results.push(await shot('roof-silhouette-az0', { azimuthDeg: 0, elevationDeg: 4, distance: 8 }, 'roof-silhouette-az0-low.png'));
  results.push(await shot('corner-az45', { azimuthDeg: 45, elevationDeg: 10, distance: 6 }, 'corner-az45.png', () => wheel(-1)));
  results.push(await shot('eave-underside-az35', { azimuthDeg: 35, elevationDeg: -8, distance: 4.5 }, 'eave-underside-az35.png'));

  // ── 转台轮（console 零错零警——az 扫描 6 向双亭并置）──
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: PV, count: 2, seedBase: 1, spacing: 7, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 10, azimuthDeg: az, elevationDeg: 16 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  const turntableConsole = await evalJs(`window.__t02804bConsole1`);

  return { canary, results, turntableConsole };
};
