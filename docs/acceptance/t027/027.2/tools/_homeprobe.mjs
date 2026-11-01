// Home(focusAll) 机位探针：place → view(方向) → freeze → Home → 树桩像素尺寸实测
const T = 'docs/acceptance/t027/027.2/tools';
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5291');
  await setViewport(1920, 1080);
  await sleep(3500);
  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  const shot = async (file) => {
    await screenshot(`${T}/${file}`);
    return file;
  };
  const out = {};
  // ① place → view(el55 方向) → Home
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: 'asset_tree_stump', count: 1, seedBase: 6, spacing: 4, jitter: false })})`);
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 8, azimuthDeg: 35, elevationDeg: 55 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(800);
  await pressHome();
  await sleep(1200);
  await shot('_home-a-el55.png');
  // ② 换方向：view(el10 az90) → Home（同对象不同方向——验证 Home 保方向）
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 8, azimuthDeg: 90, elevationDeg: 10 })})`);
  await sleep(200);
  await pressHome();
  await sleep(1200);
  await shot('_home-b-el10az90.png');
  // ③ 高仰角方向 view(el75 az35) → Home
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 8, azimuthDeg: 35, elevationDeg: 75 })})`);
  await sleep(200);
  await pressHome();
  await sleep(1200);
  await shot('_home-c-el75.png');
  await evalJs(`window.__tree3aPerf.clear()`);
  return out;
};
