// T028.9 族门 件④：园区全景混植收官场景（建筑八件 × 树 × 设施 × 人车同场 place 产品路径组景）
// + 人车尺度锚对照（门架/行人/轿车居网格中心三联）+ 接地信任行帧。
// 25 格 5×5 网格（每格一种、round-robin 恰一轮）：八建筑 + 5 树 + 3 人 + 3 车 + 6 设施/灌木。
// 门架/站姿人/轿车置于中心行 11/12/13 格（世界 x −16/0/+16, z 0）→ d24 中近帧为尺度锚帧。
import { writeFileSync } from 'node:fs';

const F = 'docs/acceptance/t028/028.9/frames';
// 25 格顺序（行优先 5×5；jitter false 定位确定）
const KINDS = [
  'asset_tree_camphor',        // 0  行0列0
  'asset_bollard',             // 1
  'asset_garden_pavilion',     // 2
  'asset_pergola_corridor',    // 3
  'asset_tree_ginkgo',         // 4
  'asset_guard_booth',         // 5  行1
  'asset_tree_metasequoia',    // 6
  'asset_garden_wall',         // 7
  'asset_parkbench',           // 8
  'asset_people_walking',      // 9
  'asset_pergola',             // 10 行2列0
  'asset_people_standing',     // 11 中心行左（x −16）
  'asset_entrance_gate',       // 12 中心
  'asset_sedan',               // 13 中心行右（x +16）
  'asset_power_cabinet',       // 14
  'asset_garden_bridge',       // 15 行3
  'asset_suv',                 // 16
  'asset_trashbin',            // 17
  'asset_shrub_gardenia',      // 18
  'asset_people_worker',       // 19
  'asset_shuttle',             // 20 行4
  'asset_stepping_stone',      // 21
  'asset_tree_yedoensis',      // 22
  'asset_bike_rack',           // 23
  'asset_tree_koelreuteria',   // 24
];

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  const init = await evalJs(`(() => {
    window.__t02809Console3 = [];
    const push = (level) => (...a) => window.__t02809Console3.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-b3-on';
  })()`);
  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  const results = { scenes: [], kinds: KINDS.length };
  const place = () => evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetIds: KINDS, count: 25, seedBase: 7, spacing: 16, jitter: false })})`);
  const view = (o) => evalJs(`window.__tree3aPerf.view(${JSON.stringify(o)})`);
  const freeze = () => evalJs(`window.__tree3aPerf.freezeTime(25)`);
  const snap = async (label, viewOpts, file) => {
    await view(viewOpts);
    await freeze();
    await sleep(600);
    await pressHome();
    await sleep(1500);
    await screenshot(`${F}/${file}`);
    await sleep(250);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    results.scenes.push({ label, dc: st.drawCalls, tri: st.triangles, obj: st.objects, file });
  };

  const placed = await place();
  results.placed = placed !== false;

  // 全景三帧（收官横照——az35 主方位 / az110 侧照 / 高俯 el26 总平面读向）
  await snap('pano-mid', { azimuthDeg: 35, elevationDeg: 16, distance: 78 }, 'pano-campus-az35.png');
  await snap('pano-az110', { azimuthDeg: 110, elevationDeg: 14, distance: 78 }, 'pano-campus-az110.png');
  await snap('pano-high', { azimuthDeg: 35, elevationDeg: 26, distance: 88 }, 'pano-campus-high.png');
  // 人车尺度锚三联帧（中心行 门架×行人×轿车）
  await snap('scale-trio', { azimuthDeg: 35, elevationDeg: 6, distance: 24 }, 'pano-scale-trio.png');
  await snap('scale-trio-az65', { azimuthDeg: 65, elevationDeg: 6, distance: 24 }, 'pano-scale-trio-az65.png');

  await evalJs(`window.__tree3aPerf.clear()`);
  results.console = await evalJs(`window.__t02809Console3`);
  results.collectorInit = init;
  writeFileSync('docs/acceptance/t028/028.9/tools/batch3-panorama.result.json', JSON.stringify(results, null, 2));
  return { placed: results.placed, scenes: results.scenes.map((s) => `${s.label}: dc=${s.dc} tri=${s.tri} obj=${s.obj}`), consoleCount: (results.console || []).length };
};
