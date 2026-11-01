// T027.3 Step 4 粒径谱机位迭代：三方案各落一帧（a: view+Home / b: +wheel / c: place 后置 view），
// 供本地像素对比择优。紧网格 1.2 全 6 槽入画目标。
const FRAMES = 'docs/acceptance/t027/027.3/frames';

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

  const PLACE = JSON.stringify({ assetId: 'asset_field_rock', count: 6, seedBase: 212, spacing: 1.2, jitter: false });
  const out = [];

  // a: 标准协议（view 方向 + Home 落距）
  await evalJs(`window.__tree3aPerf.place(${PLACE})`);
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 30, distance: 2.5 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(700);
  await pressHome();
  await sleep(3000);
  await screenshot(`${FRAMES}/_spec-a.png`);
  out.push({ f: '_spec-a.png', ...(await evalJs(`window.__tree3aPerf.stats()`)), dist: await evalJs(`window.__tree3aPerf.distribution()`) });

  // b: a 基础上 wheel 前推 4 步
  await wheel(-4);
  await sleep(1200);
  await screenshot(`${FRAMES}/_spec-b.png`);
  out.push({ f: '_spec-b.png', ...(await evalJs(`window.__tree3aPerf.stats()`)), dist: await evalJs(`window.__tree3aPerf.distribution()`) });

  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);

  // c: place → 等飞完 → view（后置 view 不被覆盖假说）
  await evalJs(`window.__tree3aPerf.place(${PLACE})`);
  await sleep(3500);
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 32, distance: 2.2 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(1000);
  await screenshot(`${FRAMES}/_spec-c.png`);
  out.push({ f: '_spec-c.png', ...(await evalJs(`window.__tree3aPerf.stats()`)), dist: await evalJs(`window.__tree3aPerf.distribution()`) });

  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  return out.map((r) => ({ f: r.f, dc: r.drawCalls, tri: r.triangles, culled: r.dist.instances.culled, high: r.dist.instances.high }));
};
