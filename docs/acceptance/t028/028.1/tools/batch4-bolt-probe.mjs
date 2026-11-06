// T028.1 Step 3b 批 4：疑点触发补证——螺栓连接件超近距探针（批 1 近景帧 az55/d3.6
// VLM 判读「未见明显螺栓头」—— Φ12mm 头在中距不可辨；几何声明 12 螺栓 ×32 tri =
// 384 tri 金属组实存，需像素证据闭环：柱顶梁柱节点超近距（节点 y≈2.6 = 净高 2.5 +
// 梁半高 0.095——view 视心 y≈3.6，用低 el 压视心 + wheel 拉近）。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.1/frames';
const PG = 'asset_pergola';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02801ConsoleB4 = [];
    const push = (level) => (...a) => window.__t02801ConsoleB4.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-b4-on';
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

  const results = { shots: [] };
  const shot = async (label, placeOpts, viewOpts, file, wheelN = 0, el2 = null) => {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await pressHome();
    await sleep(1200);
    if (wheelN) { await wheel(wheelN); await sleep(700); }
    if (el2 !== null) {
      await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ ...viewOpts, elevationDeg: el2 })})`);
      await sleep(700);
    }
    await screenshot(`${FRAMES}/${file}`);
    await evalJs(`window.__tree3aPerf.unfreezeTime()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(300);
    results.shots.push(label);
  };

  // 梁柱节点超近距：az55 侧向对柱顶（柱 x=-3 边柱——az55 时近侧左端柱顶入画）
  await shot('bolt-node-a', { assetId: PG, count: 1, seedBase: 1, jitter: false },
    { azimuthDeg: 55, elevationDeg: 20, distance: 2.6 }, 'probe-bolt-node-a.png', -5);
  // 第二机位：az145（对侧柱）+ 微俯
  await shot('bolt-node-b', { assetId: PG, count: 1, seedBase: 1, jitter: false },
    { azimuthDeg: 145, elevationDeg: 24, distance: 2.4 }, 'probe-bolt-node-b.png', -5);

  results.console = await evalJs(`window.__t02801ConsoleB4`);
  writeFileSync('docs/acceptance/t028/028.1/tools/batch4-bolt-probe.result.json', JSON.stringify(results, null, 2));
  return { shotCount: results.shots.length, consoleCount: (results.console || []).length };
};
