// T028.9 补批：① 八件同场六向转台（az 0/60/120/180/240/300——console 收集，spine §4 含转台纪律）
// ② G-1 桥栏杆近帧（族门横向复核再证——028.6 遗留几何待修的族门可见性证据）
// ③ cards-gate 双卡帧已拍（batch2）；本批补拍 gate 双卡 90° 正面（涂装第一消费面差分读向）。
import { writeFileSync } from 'node:fs';

const F = 'docs/acceptance/t028/028.9/frames';
const EIGHT = ['asset_pergola', 'asset_guard_booth', 'asset_power_cabinet', 'asset_garden_pavilion',
  'asset_pergola_corridor', 'asset_garden_bridge', 'asset_garden_wall', 'asset_entrance_gate'];

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const init = await evalJs(`(() => {
    window.__t02809Console5 = [];
    const push = (level) => (...a) => window.__t02809Console5.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'on';
  })()`);
  const pressHome = () => evalJs(`document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`);
  const results = { turntable: [], shots: [] };
  const shot = async (label, placeOpts, viewOpts, file) => {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(500);
    await pressHome();
    await sleep(1300);
    await screenshot(`${F}/${file}`);
    await sleep(250);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    results.shots.push({ label, dc: st.drawCalls, tri: st.triangles, file });
  };

  // ① 六向转台（八件同场）
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetIds: EIGHT, count: 8, seedBase: 1, spacing: 16, jitter: false })})`);
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: az, elevationDeg: 14, distance: 62 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(900);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    results.turntable.push({ az, dc: st.drawCalls, tri: st.triangles, obj: st.objects });
  }
  await screenshot(`${F}/turntable-az300.png`);

  // ② G-1 桥栏杆近帧（az90 正侧 d7——望柱/栏板带读向）
  await shot('g1-bridge-railing-near', { assetId: 'asset_garden_bridge', count: 1, seedBase: 1, jitter: false },
    { azimuthDeg: 90, elevationDeg: 6, distance: 8 }, 'g1-bridge-railing-near.png');

  // ③ 门架双卡正面 90°（涂装第一消费面）
  await shot('cards-gate-front', { assetId: 'asset_entrance_gate', count: 2, seedBase: 1, spacing: 16, jitter: false, presets: ['default', 'dark-grey'] },
    { azimuthDeg: 90, elevationDeg: 8, distance: 18 }, 'cards-gate-front.png');

  await evalJs(`window.__tree3aPerf.clear()`);
  results.console = await evalJs(`window.__t02809Console5`);
  results.collectorInit = init;
  writeFileSync('docs/acceptance/t028/028.9/tools/batch5-turntable-g1.result.json', JSON.stringify(results, null, 2));
  return { turntable: results.turntable.map((t) => `az${t.az}: dc=${t.dc} tri=${t.tri} obj=${t.obj}`), shots: results.shots, consoleCount: (results.console || []).length };
};
