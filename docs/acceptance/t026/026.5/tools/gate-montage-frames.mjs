// T026.5 族门 件③ montage 素材补采：8 入口 az35/15m/el12 单放帧重拍 + 每帧 clear 后
// 同机位空参照帧（_measure/single-empty-<id>.png）——montage 裁剪需逐帧同机位 diff
//（Home 按对象尺寸重对焦距，各资产机位互异，群像空参照不可代用）。
// 帧命名 _measure/single-<id>.png（不覆盖 frames/ 主帧）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5271');
  await setViewport(1920, 1080);
  await sleep(3500);
  const out = {};
  await evalJs(`(() => {
    window.__t0265MontConsole = [];
    const push = (level) => (...a) => window.__t0265MontConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);
  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  const ENTRIES = [
    'asset_bicycle', 'asset_sedan', 'asset_suv', 'asset_shuttle', 'asset_truck',
    'asset_people_standing', 'asset_people_walking', 'asset_people_worker',
  ];
  out.frames = [];
  for (const id of ENTRIES) {
    await evalJs(`window.__tree3aPerf.place({ assetId: '${id}', count: 1, seedBase: 11, spacing: 4, jitter: false })`);
    await evalJs(`window.__tree3aPerf.view({ distance: 15, azimuthDeg: 35, elevationDeg: 12 })`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(800);
    await pressHome();
    await sleep(900);
    await screenshot(`docs/acceptance/t026/026.5/frames/_measure/single-${id}.png`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(500);
    await screenshot(`docs/acceptance/t026/026.5/frames/_measure/single-empty-${id}.png`);
    out.frames.push({ id, stats: st });
  }
  out.consoleLog = await evalJs('window.__t0265MontConsole');
  return out;
};
