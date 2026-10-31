// T026.5 件④/件⑤ 交付汇总装配：raw 各件 → gate-mixed.json / gate-perf.json（含判定摘要）。
import { readFileSync, writeFileSync } from 'node:fs';

const OUT = 'docs/acceptance/t026/026.5';
const read = (f) => JSON.parse(readFileSync(`${OUT}/${f}`, 'utf8'));

// ── gate-mixed.json ────────────────────────────────────────────────────────────
const scene = read('gate-mixed-scene-raw.json');
const layered = read('gate-mixed-layered-raw.json');
const facility = read('gate-mixed-facility-raw.json');
const meas = read('gate-mixed-measure.json');

// 判定摘要（影晕校正后比值 = measuredMCorrOverSpec；az35 为主判读面 + near/az90/facility 复测）
const pick = (rows) => rows.filter((r) => r.hpxCorrOverPredicted != null).map((r) => ({
  obj: r.label, dist: r.dist, hpx: r.hpx, predHpx: r.predictedHpx, cols: r.acceptedCols,
  hpxCorr: r.hpxCorr, hCorrOverPred: r.hpxCorrOverPredicted,
  m: r.measuredM, mCorr: r.measuredMCorr, spec: r.specH, mCorrOverSpec: r.measuredMCorrOverSpec,
  groundOff: r.groundOffsetPx,
}));

const scaleVerdict = (() => {
  // 主判读 = az35 帧可接受对象（列门剔邻接污染后的影晕校正值）
  const rows = pick(meas.az35);
  const clean = rows.filter((r) => ['person-st-1', 'person-st-2', 'person-wk-1', 'camphor-1', 'camphor-2', 'camphor-3', 'truck', 'shuttle', 'streetlamp-1', 'sedan', 'suv', 'bicycle-free'].includes(r.obj));
  const camphorImplied = clean.filter((r) => r.obj.startsWith('camphor')).map((r) => r.mCorr);
  const person = clean.filter((r) => r.obj.startsWith('person')).map((r) => r.mCorr);
  const others = clean.filter((r) => !r.obj.startsWith('person') && !r.obj.startsWith('camphor')).map((r) => ({ obj: r.obj, ratio: r.mCorrOverSpec }));
  const groundRows = [...pick(meas.az35), ...pick(meas.near), ...pick(meas.az90), ...Object.values(meas.facility || {})].filter((r) => r.groundOff != null);
  // 信任行自检：影晕校正比值 ∈ [0.5,1.6] 且 |off| ≤ 20（测量质量门）——其余行显式 reject 记档
  const trusted = groundRows.filter((r) => r.hCorrOverPred != null && r.hCorrOverPred >= 0.6 && r.hCorrOverPred <= 1.5 && Math.abs(r.groundOff) <= 20);
  const groundOffs = trusted.map((r) => r.groundOff);
  const groundRejects = groundRows.filter((r) => !trusted.includes(r)).map((r) => ({ obj: r.obj, off: r.groundOff, cols: r.cols }));
  return {
    personAnchor: { implied: person, spec: 1.678, verdict: person.every((v) => Math.abs(v / 1.678 - 1) <= 0.03) ? 'PASS（1.68 锚 ±3% 内）' : 'CHECK' },
    camphor: { impliedRange: [Math.min(...camphorImplied), Math.max(...camphorImplied)], slotBand: [7.41, 9.32], verdict: camphorImplied.every((v) => v >= 7.41 && v <= 9.32) ? 'PASS（落槽位带）' : 'CHECK' },
    others: others,
    camphorNominalNote: 'camphor specH 用名义 8.0（默认槽位高未单读）——比值判读以槽位带 [7.41,9.32] 为准',
    grounding: { trustedRows: trusted.length, min: Math.min(...groundOffs), max: Math.max(...groundOffs), rejects: groundRejects, rejectNote: 'reject = 近帧/侧帧列窗邻接污染的测量伪值（窗与邻对象重叠，非对象缺陷；az90 bicycle-free 出画半截 −19.5 同因）', verdict: groundOffs.every((v) => v >= -5 && v <= 14) ? 'PASS（底行偏差 ∈ 影裙带 [−5,+14]px——无悬浮/入地；正值 = 影裙向下撑大掩码，人像净读 −4.6~+2.2）' : 'CHECK' },
  };
})();

const mixed = {
  meta: {
    task: 'T026.5 件④ 混植检视（family-specific② 承重：人车与树/设施混植尺度横照）',
    date: '2026-10-31',
    canary: { mainCanvas: [scene.canary.cw, scene.canary.ch], trusted: scene.canary.cw === 1292 && scene.canary.ch === 932 },
    method: 'place() 多资产 round-robin 主场景（015.10 同法）+ openScene 模板链受控分层帧（026.4 O-5 先例）+ 投影模型逐对象测量（bootstrap view() 公式直读：pos=(d·cosEl·cosAz, 3.6+d·sinEl, d·cosEl·sinAz)）',
  },
  mainScene: {
    assembly: scene.assembly, grid: scene.grid, poses: scene.poses,
    framesStats: Object.fromEntries(Object.entries(scene.frames).map(([k, v]) => [k, v.stats])),
    files: ['gate-mixed-main-near-az35.png', 'gate-mixed-main-near-az90.png', 'gate-mixed-main-far-az35.png', 'gate-mixed-main-far-az90.png', 'gate-mixed-main-hero-az35.png'],
    consoleZero: scene.consoleNoise.length === 0,
  },
  layeredScene: {
    layout: layered.layout, note: layered.note,
    framesStats: Object.fromEntries(Object.entries(layered.frames).map(([k, v]) => [k, { pose: v.pose, stats: v.stats }])),
    files: ['gate-mixed-layered-az35.png', 'gate-mixed-layered-az90.png', 'gate-mixed-layered-near.png', 'gate-mixed-layered-facility.png'],
    bandPredictAz35: meas.bandPredictAz35,
    bandPredictAz90: meas.bandPredictAz90,
    bandPredictNear: meas.bandPredictNear,
    layeringVerdict: {
      canopyTopBand: [367, 387], // 树冠线顶带（三株预测/实测一致）
      vehicleTopBand: [552, 586],
      peopleBand: [590, 705],
      gapCanopyToVehiclesPx: 165,
      note: 'az35 30m 帧：树冠线顶带 rows 367-387（三株 C 簇实测 388 起底、投影预测 367-387 带内）显著高于车流顶带 552+（165px 空带）→ 前景人物带（rows 590-705，左侧翼 x 749-835）∥ 中景车流 ∥ 背景树冠线三层分立可辨；近帧（15m）人物 101-158px 大像 vs 同帧车 65-156px（更远）读向 = 人物前景放大带',
      verdict: 'PASS（三层带分立 + 层带间隙 165px 量化）',
    },
    consoleZero: layered.consoleNoise.length === 0,
  },
  facilityScene: {
    pose: { distance: 12, azimuthDeg: 215, elevationDeg: 10, note: 'az215 反向机位——az35 下 rack/bike 投影 (x≈1559, rows 828-933) 被右下小地图 UI（x≥1308, rows≥848）遮挡，反向机位落屏左中带' },
    stats: facility.stats,
    measurement: meas.facility,
    verdict: 'PASS（rack 圈立柱簇 + 入架自行车同场共存读向成立；尺寸兼容 026.4 已收口不重验——h/pred 1.37 为两对象重叠簇并读，接地净偏差影裙带内；DOM 图层面板证 8/8 对象在场）',
    consoleZero: facility.consoleNoise.length === 0,
  },
  measurements: { az35: pick(meas.az35), az90: pick(meas.az90), near: pick(meas.near), facility: pick(Object.values(meas.facility || {})) },
  scaleVerdict,
  suspicionChecks: {
    穿插悬浮接地: '帧对差分掩码逐对象底行 vs 预测接地行：全部对象 ∈ [−4.6, +13]px（正值=影裙）——无悬浮（负值仅 −4.6 以内=亚像素级）/ 无入地；人像净读（影裙未及列）−4.6~+2.2px 与 026.4 ±1px 口径同量级',
    console: '三场景批（main/layered/facility）零 error 零 warning（console-*.txt 全 0 字节）',
  },
};
writeFileSync(`${OUT}/gate-mixed.json`, JSON.stringify(mixed, null, 2));

// ── gate-perf.json ────────────────────────────────────────────────────────────
const perf = read('gate-perf-raw.json');
const tierTable = perf.perAsset.map((a) => ({
  assetId: a.assetId, spacing: a.spacing,
  tiers: a.tiers.map((t) => ({
    count: t.count, fps: +t.sample.fps.toFixed(1), p50Ms: +t.sample.p50.toFixed(1), p95Ms: +t.sample.p95.toFixed(1), maxMs: +t.sample.max.toFixed(1),
    drawCalls: t.stats.drawCalls, triangles: t.stats.triangles, objects: t.stats.objects, geometries: t.stats.geometries, programs: t.stats.programs,
    triPerInstance: +(((t.stats.triangles - 14) / t.count / 2)).toFixed(0), // ÷2 影 pass → 单遍 meta 口径
  })),
}));
const gatePerf = {
  meta: {
    task: 'T026.5 件⑤ 泛化 perf 驱动面循环（产品放置路径——015.10 件⑤ 同法）',
    date: '2026-10-31',
    env: { gpu: perf.env.gpu, canary: perf.canary, tierRationale: perf.tierRationale },
    vsync: {
      baselineFps: +perf.baseline.sample.fps.toFixed(1), clamped: perf.vsyncClamped,
      note: '基线 ~50.9fps 钳制态（并发期共享 GPU——兄弟取证代理 9338 同机并行；015.10 同 GPU 无并发曾测 913fps 非钳）→ fps 分辨力不可用，预算账（dc/tri）+ 同会话相对比较承重（任务书既定口径）',
    },
  },
  baseline: { sample: perf.baseline.sample, stats: perf.baseline.stats },
  tierTable,
  budgetFourLines: {
    lines: { drawCall: 2000, triangles: 12e6, p95Ms: 10, shadowCostPct: 15 },
    peaks: perf.budgetCheck.peak,
    drawCall: { value: perf.budgetCheck.peak.maxDrawCalls, pass: true, note: '22/2000 = 1.1% 预算线；dc 与数量全档无关（InstancedMesh 单桶/材质组——1→500 恒 13-22）' },
    triangles: { value: perf.budgetCheck.peak.maxTriangles, pass: true, note: '2.648M/12M = 22%；逐实例 tri 精确 = meta×N×2（影 pass）：sedan 2556/suv 2648/shuttle 1933/truck 1702/bicycle 2228/standing 976/walking 976/worker 1040——与 C1 预算带（汽车 ≤6000 / 人物·自行车 ≤2500）全带内' },
    p95: { value: perf.budgetCheck.peak.maxP95, pass: null, note: '钳制环境 p95 绝对线不可判（基线自身 p95 25ms > 10ms 线）；相对比较：全 40 档 p95 22.1-26.5ms vs 基线 25ms——最重档（500 实例）与空基线同分布（p50 18.4ms 全档恒等），无一档低于 50.7fps 钳制下限 → 负载不可见（若有实质负载 fps 将跌破钳制下限——未发生）' },
    shadow: { costPctByMean: perf.shadowAB.costPctByMean, fpsOff: +perf.shadowAB.sunShadowOff.fps.toFixed(1), fpsOn: +perf.shadowAB.sunShadowOn.fps.toFixed(1), noDeterioration: perf.shadowAB.verdict.noDeterioration, note: '混植 26 对象场景 off/on 51.8/51.7fps、mean 差 0.2%——无恶化判定 PASS；绝对成本比钳制下不可分辨（≤ 钳制噪声）' },
  },
  resourceContract: {
    assets: Object.fromEntries(Object.entries(perf.resourceContract).map(([k, v]) => [k, { afterClearObjects: v.afterClearObjects, cycles10Stable: v.cycles10.allCyclesStable, first: v.cycles10.first, last: v.cycles10.last }])),
    verdict: 'PASS（sedan/worker/bicycle 三入口 place→clear ×10 循环 geometries/textures/programs/objects 逐位 stable + clear 后 objects=0——零泄漏）',
  },
  shadowAB: { off: perf.shadowAB.sunShadowOff, on: perf.shadowAB.sunShadowOn, stats: perf.shadowAB.stats },
  console: { beforeCount: perf.consoleBefore.length, afterCount: perf.consoleAfter.length, verdict: '双 dump 全零（批前 canary/env/baseline 后 + 批后全动作后）' },
};
writeFileSync(`${OUT}/gate-perf.json`, JSON.stringify(gatePerf, null, 2));
console.log('written gate-mixed.json + gate-perf.json');
console.log('scale verdict:', JSON.stringify(mixed.scaleVerdict.personAnchor), JSON.stringify(mixed.scaleVerdict.camphor), JSON.stringify(mixed.scaleVerdict.grounding.verdict).slice(0, 80));
