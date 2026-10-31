// T026.5 件④ 判读执行：_projector.mjs 相机模型 + layered/主场景帧逐对象测量。
// 步骤：① streetlamp 双机位投影校验（模型自证）→ ② layered-az35(30m) / layered-near(15m)
// 逐对象高·底行·换算米数 vs spec → ③ 三层带预测行带 vs 行占用密度 → ④ rack-zoom 联动簇。
import { writeFileSync } from 'node:fs';
import { camera, buildMask, measure, rowOccupancy, CX0, CY0, CH } from './_projector.mjs';

const OUT = 'docs/acceptance/t026/026.5';
const F = (n) => `${OUT}/frames/${n}.png`;
const E = (n) => `${OUT}/frames/_measure/gate-mixed-${n}.png`;

const result = {};

const cam35 = camera({ distance: 30, azimuthDeg: 35, elevationDeg: 12 });
const cam90 = camera({ distance: 30, azimuthDeg: 90, elevationDeg: 10 });
const camNear = camera({ distance: 15, azimuthDeg: 35, elevationDeg: 10 });
const camFac = camera({ distance: 12, azimuthDeg: 215, elevationDeg: 10 }); // az215——rack/bike 免小地图遮挡机位

const m35 = buildMask(F('gate-mixed-layered-az35'), E('layered-empty-az35'));
const m90 = buildMask(F('gate-mixed-layered-az90'), E('layered-empty-az90'));
const mNear = buildMask(F('gate-mixed-layered-near'), E('layered-empty-near'));
const mFac = buildMask(F('gate-mixed-layered-facility'), E('layered-empty-facility'));


// ── ① streetlamp 投影自证（az35 与 near 双机位：预测 vs 实测底/顶行）──────────────
// 布局（gate-mixed-layered.mjs）：lamp1(-9,-2.5) / lamp2(3,-2.5) 高 4.21；树 (-7|0|7,-8/-8.6)
// 高取香樟 spec 7.41-9.32 用 8.0 名义；车 z=0：sedan-8 / suv-4 / shuttle0.5 / truck6.5
// / bicycle(10.5, z1.5)；人 z=5：st(-4|0) wk(-2|2)；bench(-1,-2.8) 0.83；rack(9.5,-2.5)。

// 对象清单（与 gate-mixed-layered.mjs 布局逐位对应；specH = 各资产 Spec bbox 高）
const OBJECTS = [
  { label: 'streetlamp-1', x: -9, z: -2.5, h: 4.21 }, // Spec bbox h 4.2075
  { label: 'streetlamp-2', x: 3, z: -2.5, h: 4.21 },
  { label: 'camphor-1', x: -7, z: -8, h: 8.0 },
  { label: 'camphor-2', x: 0, z: -8.6, h: 8.0 },
  { label: 'camphor-3', x: 7, z: -8, h: 8.0 },
  { label: 'sedan', x: -8, z: 0, h: 1.47 },
  { label: 'suv', x: -4, z: 0, h: 1.73 },
  { label: 'shuttle', x: 0.5, z: 0, h: 2.04 },
  { label: 'truck', x: 6.5, z: 0, h: 2.90 },
  { label: 'bicycle-free', x: 10.5, z: 1.5, h: 0.95 },
  { label: 'parkbench', x: -1, z: -2.8, h: 0.81 }, // Spec bbox h 0.8147（靠背顶）
  { label: 'person-st-1', x: -4, z: 5, h: 1.678 },
  { label: 'person-st-2', x: 0, z: 5.4, h: 1.678 },
  { label: 'person-wk-1', x: -2, z: 5.6, h: 1.678 },
  { label: 'person-wk-2', x: 2, z: 5.2, h: 1.678 },
];

// 用 az35 帧测全对象；near 帧测前景带（人 + 车 + 灯）复测；
// az90 侧向帧复测车列（az35 下 sedan/suv 列窗与人/灯列窗重叠的交叉复核）
result.az35 = OBJECTS.map((o) => measure(m35.mask, cam35, o.label, o.x, o.z, o.h));
result.az90 = OBJECTS.map((o) => measure(m90.mask, cam90, o.label, o.x, o.z, o.h));
result.near = ['person-st-1', 'person-st-2', 'person-wk-1', 'person-wk-2', 'bicycle-free', 'sedan', 'suv', 'shuttle', 'truck', 'streetlamp-2', 'camphor-2']
  .map((l) => OBJECTS.find((o) => o.label === l))
  .map((o) => measure(mNear.mask, camNear, o.label, o.x, o.z, o.h, 34));

// ── ③ 三层带量化：预测行带（各层对象群 top..base 屏幕行区间）vs 帧行占用 ──────────
const bandPredict = (cam) => {
  const layerBand = (objs) => {
    let y0 = 1e9, y1 = -1;
    for (const o of objs) {
      const t = cam.project([o.x, o.h, o.z]), b = cam.project([o.x, 0, o.z]);
      y0 = Math.min(y0, t.y); y1 = Math.max(y1, b.y);
    }
    return [Math.round(y0), Math.round(y1)];
  };
  return {
    canopy: layerBand(OBJECTS.filter((o) => o.label.startsWith('camphor'))),
    vehicles: layerBand(OBJECTS.filter((o) => ['sedan', 'suv', 'shuttle', 'truck', 'bicycle-free'].includes(o.label))),
    people: layerBand(OBJECTS.filter((o) => o.label.startsWith('person'))),
    facilities: layerBand(OBJECTS.filter((o) => ['streetlamp-1', 'streetlamp-2', 'parkbench'].includes(o.label))),
  };
};
result.bandPredictAz35 = bandPredict(cam35);
result.bandPredictNear = bandPredict(camNear);
result.bandPredictAz90 = bandPredict(cam90);

// 帧行占用（az35 掩码行占用直方图——分层帧）
result.rowOccupyAz35 = { every: 8, rows: rowOccupancy(m35.mask).map((v, i) => [CY0 + i, v]).filter(([y], i0, arr) => y % 8 === 0) };

// ── ④ facility 帧（az35 18m——rack 9.5,-2.5 + docked bike 9.8,-1.963 + 灯/长椅同带）──
result.facility = {
  rack: measure(mFac.mask, camFac, 'bike_rack', 9.5, -2.5, 1.05, 40),
  dockedBike: measure(mFac.mask, camFac, 'bicycle-docked', 9.8, -1.963, 0.95, 40),
  lamp2: measure(mFac.mask, camFac, 'streetlamp-2', 3, -2.5, 4.21, 30),
  bench: measure(mFac.mask, camFac, 'parkbench', -1, -2.8, 0.83, 30),
};

// ── 主场景 hero 帧（place 网格群像 26 对象——Read 用 az35 Home 全景；网格坐标重建：
//    columns=6 rows=5 spacing5 居中——place 公式镜像（015.10 同法））───────────────────
const ASSETS = [
  'asset_people_standing', 'asset_people_worker', 'asset_people_standing', 'asset_people_worker',
  'asset_sedan', 'asset_suv', 'asset_shuttle', 'asset_truck', 'asset_bicycle',
  'asset_tree_camphor', 'asset_streetlamp', 'asset_parkbench', 'asset_bike_rack',
];
const SPEC_H = {
  asset_people_standing: 1.678, asset_people_worker: 1.678, asset_sedan: 1.47, asset_suv: 1.73,
  asset_shuttle: 2.04, asset_truck: 2.9, asset_bicycle: 0.95, asset_tree_camphor: 8.0,
  asset_streetlamp: 4.21, asset_parkbench: 0.83, asset_bike_rack: 1.05,
};
const COUNT = 26, SP = 5, COLS = Math.ceil(Math.sqrt(COUNT));
const grid = [];
for (let i = 0; i < COUNT; i++) grid.push({ i, asset: ASSETS[i % ASSETS.length], x: ((i % COLS) - (COLS - 1) / 2) * SP, z: ((Math.floor(i / COLS) - (Math.ceil(COUNT / COLS) - 1) / 2)) * SP });
result.mainGrid = grid;

writeFileSync(`${OUT}/gate-mixed-measure.json`, JSON.stringify(result, null, 2));
// 摘要打印
console.log('== az35 (30m) measurements ==');
for (const r of result.az35) console.log(`${r.label.padEnd(14)} dist=${String(r.dist).padStart(5)} hpx=${String(r.hpx).padStart(3)} pred=${String(r.predictedHpx).padStart(6)} h/pred=${r.hpxOverPredicted} cols=${r.acceptedCols} m=${r.measuredM} spec=${r.specH} m/spec=${r.measuredMOverSpec} groundOff=${r.groundOffsetPx}`);
console.log('== az90 (30m side) ==');
for (const r of result.az90) console.log(`${r.label.padEnd(14)} dist=${String(r.dist).padStart(5)} hpx=${String(r.hpx).padStart(3)} pred=${String(r.predictedHpx).padStart(6)} h/pred=${r.hpxOverPredicted} cols=${r.acceptedCols} m=${r.measuredM} spec=${r.specH} m/spec=${r.measuredMOverSpec} groundOff=${r.groundOffsetPx}`);
console.log('== near (15m) ==');
for (const r of result.near) console.log(`${r.label.padEnd(14)} dist=${String(r.dist).padStart(5)} hpx=${String(r.hpx).padStart(3)} pred=${String(r.predictedHpx).padStart(6)} h/pred=${r.hpxOverPredicted} cols=${r.acceptedCols} m=${r.measuredM} spec=${r.specH} m/spec=${r.measuredMOverSpec} groundOff=${r.groundOffsetPx}`);
console.log('== facility (az215 12m) ==');
for (const k of Object.keys(result.facility)) { const r = result.facility[k]; console.log(`${r.label.padEnd(14)} dist=${String(r.dist).padStart(5)} hpx=${String(r.hpx).padStart(3)} pred=${String(r.predictedHpx).padStart(6)} h/pred=${r.hpxOverPredicted} groundOff=${r.groundOffsetPx}`); }
console.log('== bands az35 ==', JSON.stringify(result.bandPredictAz35));
console.log('== bands near ==', JSON.stringify(result.bandPredictNear));
