// T027.6 Step 4 收顶接触带仲裁帧（4.5V 两槽独立报「收顶石悬浮」疑点的多帧仲裁）：
// 槽 1 / 槽 3 收顶石近景特写 ×（平视近距 + 低角仰视 + 侧位）三向——判读接触缝是
// 「叠压暗缝（咬合）」还是「背景穿透亮缝（真脱开）」；背景 = day 天空亮色，真悬浮
// 时缝内可见天空/远景。
const FRAMES = 'docs/acceptance/t027/027.6/frames';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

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

  // 槽全高 3.51/2.33——机位：正视近距（el30）/ 低角仰视（el4——从山脚看峰顶接触带）/ 侧位
  const shots = [
    { slot: 1, seed: 3, view: { azimuthDeg: 35, elevationDeg: 30, distance: 5.0 }, wheel: -6, file: 'cap-slot1-front.png' },
    { slot: 1, seed: 3, view: { azimuthDeg: 35, elevationDeg: 4, distance: 4.2 }, wheel: -5, file: 'cap-slot1-lowangle.png' },
    { slot: 1, seed: 3, view: { azimuthDeg: 110, elevationDeg: 18, distance: 4.6 }, wheel: -5, file: 'cap-slot1-side.png' },
    { slot: 3, seed: 4, view: { azimuthDeg: 35, elevationDeg: 8, distance: 3.4 }, wheel: -4, file: 'cap-slot3-lowangle.png' },
  ];
  const out = [];
  for (const s of shots) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: 'asset_rockery', count: 1, seedBase: s.seed, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(s.view)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await pressHome();
    await sleep(1200);
    await wheel(s.wheel);
    await sleep(600);
    await screenshot(`${FRAMES}/${s.file}`);
    await evalJs(`window.__tree3aPerf.clear()`);
    out.push(s.file);
  }
  return { frames: out };
};
