#!/usr/bin/env node
/**
 * T030.4 Step 3a A4 探针（一次性——nigra/multiplex Step 3a 探针同型）：
 * 8 槽 × 四档 32 组合真实构建实测（totals / Σ盘 / rng 计数注入 / bbox h/w /
 * Low·Canopy 跨槽恒值 / 结构式对账）。宿主 = vite ssrLoadModule（bamboo-baseline.mjs
 * 同法——零新增依赖）；进程脚本内自清（server.close）。
 * 用法：node docs/acceptance/t030/030.4/_step3a-tools/probe.mjs
 */
import { createServer } from 'vite';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(import.meta.url), '../../../../../..');
const SLOTS = [0, 1, 2, 3, 4, 5, 6, 7];
const TIERS = ['high', 'mid', 'low', 'canopy'];

const server = await createServer({ root, configFile: false, logLevel: 'error', server: { middlewareMode: true }, optimizeDeps: { noDiscovery: true } });
try {
  const { mulberry32 } = await server.ssrLoadModule('/src/core/random.ts');
  const { morphSeedOf } = await server.ssrLoadModule('/src/domain/assets/index.ts');
  const geom = await server.ssrLoadModule('/src/runtime/procedural/tree/propinqua/propinquaGeometry.ts');
  const { PROPINQUA_SHAPE_PROFILES } = await server.ssrLoadModule('/src/runtime/procedural/tree/propinqua/propinquaShapeProfile.ts');
  const ASSET_ID = 'asset_bamboo_propinqua';
  const built = [];
  const tierBuild = (slot, tier) => {
    const profile = PROPINQUA_SHAPE_PROFILES[Math.min(slot, PROPINQUA_SHAPE_PROFILES.length - 1)];
    const r = tier === 'canopy'
      ? geom.buildPropinquaCanopyGeometry(mulberry32(morphSeedOf(ASSET_ID, slot)), profile)
      : geom.buildPropinquaGeometry(mulberry32(morphSeedOf(ASSET_ID, slot)), profile, tier);
    built.push(r);
    return r;
  };

  console.log('slot | high  mid   low  canopy | Σ盘(slot high) | rng');
  const totals = {};
  const whorlSums = {};
  let rngAll = new Set();
  for (const slot of SLOTS) {
    const row = {};
    for (const tier of TIERS) row[tier] = tierBuild(slot, tier).stats.totalTriangles;
    totals[slot] = row;
    const high = tierBuild(slot, 'high');
    whorlSums[slot] = high.stats.culms.reduce((s, c) => s + c.whorlCount, 0);
    for (const tier of TIERS) {
      const profile = PROPINQUA_SHAPE_PROFILES[slot];
      const stream = mulberry32(morphSeedOf(ASSET_ID, slot));
      let n = 0;
      const rng = () => (n++, stream());
      if (tier === 'canopy') geom.buildPropinquaCanopyGeometry(rng, profile);
      else geom.buildPropinquaGeometry(rng, profile, tier);
      rngAll.add(n);
    }
    console.log(`${slot}    | ${String(row.high).padStart(5)} ${String(row.mid).padStart(5)} ${String(row.low).padStart(4)} ${String(row.canopy).padStart(6)}  | Σ盘 ${String(whorlSums[slot]).padStart(3)}        | `);
  }
  console.log('rng 恒等值：', [...rngAll].join(','), '（32 组合）');

  // High/Mid 结构式对账：total = 3795 + 18×Σ盘 / 3036 + 8×Σ⌈盘/2⌉
  for (const slot of SLOTS) {
    const high = tierBuild(slot, 'high');
    const mid = tierBuild(slot, 'mid');
    const sw = high.stats.culms.reduce((s, c) => s + c.whorlCount, 0);
    const shw = high.stats.culms.reduce((s, c) => s + Math.ceil(c.whorlCount / 2), 0);
    if (high.stats.totalTriangles !== 3795 + 18 * sw) throw new Error(`slot-${slot} High 结构式失配: ${high.stats.totalTriangles} ≠ ${3795 + 18 * sw}`);
    if (mid.stats.totalTriangles !== 3036 + 8 * shw) throw new Error(`slot-${slot} Mid 结构式失配: ${mid.stats.totalTriangles} ≠ ${3036 + 8 * shw}`);
  }
  console.log('High/Mid 结构式 8 槽逐位对账 OK（High = 3795+18×Σ盘 / Mid = 3036+8×Σ⌈盘/2⌉）');

  // bbox 8 槽 High + minY 四档
  let hMin = Infinity, hMax = -Infinity, wMin = Infinity, wMax = -Infinity;
  for (const slot of SLOTS) {
    const r = tierBuild(slot, 'high');
    r.geometry.computeBoundingBox();
    const b = r.geometry.boundingBox;
    const h = b.max.y - b.min.y;
    const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
    hMin = Math.min(hMin, h); hMax = Math.max(hMax, h);
    wMin = Math.min(wMin, w); wMax = Math.max(wMax, w);
    for (const tier of TIERS) {
      const t = tierBuild(slot, tier);
      t.geometry.computeBoundingBox();
      if (Math.abs(t.geometry.boundingBox.min.y) > 1e-9) throw new Error(`slot-${slot} ${tier} minY ≠ 0`);
    }
  }
  console.log(`bbox 8 槽 High：h ${hMin.toFixed(4)}–${hMax.toFixed(4)} / w ${wMin.toFixed(4)}–${wMax.toFixed(4)}（外沿取整 h ${Math.floor(hMin * 100) / 100}–${Math.ceil(hMax * 100) / 100} / w ${Math.floor(wMin * 100) / 100}–${Math.ceil(wMax * 100) / 100}）`);
  console.log('minY 四档 × 8 槽全 0 OK');

  // slot-0 明细（meta.triangleCount 候选）
  const s0 = tierBuild(0, 'high');
  console.log('slot-0 High total =', s0.stats.totalTriangles, '（Σ盘', whorlSums[0], '）→ meta.triangleCount 候选');
  const c0 = tierBuild(0, 'canopy');
  console.log('slot-0 canopy：total', c0.stats.totalTriangles, '= culmLines', c0.stats.culmTriangles, '+ shellCards', c0.stats.cardTriangles);
  for (const { geometry } of built.splice(0)) geometry.dispose();
} finally {
  await server.close();
}
