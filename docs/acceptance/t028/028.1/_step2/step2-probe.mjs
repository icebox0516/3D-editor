// T028.1 Step 2 近距探针：单柱面/坐凳面超近距（distance 1.2–1.6 + wheel 补偿）
// ——判别「纹理未执行」vs「对比度/频率在消费距离过弱」（027.5 首轮实测修正同法）。
const FRAMES = 'docs/acceptance/t028/028.1/_step2/frames';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02801Console = [];
    const push = (level) => (...a) => window.__t02801Console.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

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

  const shots = [];
  const shot = async (label, placeOpts, viewOpts, file, wheelN) => {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(600);
    await pressHome();
    await sleep(1000);
    if (wheelN) { await wheel(wheelN); await sleep(600); }
    await screenshot(`${FRAMES}/${file}`);
    await evalJs(`window.__tree3aPerf.clear()`);
    shots.push(label);
  };

  const PG = 'asset_pergola';
  // 柱面超近距：目标 = 柱侧 15cm 面占屏 ~1/3（沿廊架长轴一侧看边柱）
  await shot('column-macro', { assetId: PG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 90, elevationDeg: 4, distance: 2.2 }, 'probe-column-macro.png', -6);
  // 坐凳坐面超近距（±Y 面 u 纹）
  await shot('bench-macro', { assetId: PG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 150, elevationDeg: 26, distance: 2.0 }, 'probe-bench-macro.png', -6);

  const console_ = await evalJs(`window.__t02801Console`);
  return { shots, console: console_ };
};
