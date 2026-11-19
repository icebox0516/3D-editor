// T030.6 Step 3a 探针：8 槽 × 四档真实构建实测（面数 / rng / bbox / spanRatio / 枝盘带）
import { createServer } from 'vite';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = process.cwd();
console.log('root=', root);
const server = await createServer({ root, configFile: false, logLevel: 'error', server: { middlewareMode: true }, optimizeDeps: { noDiscovery: true } });
try {
  const { mulberry32 } = await server.ssrLoadModule('/src/core/random.ts');
  const { morphSeedOf } = await server.ssrLoadModule('/src/domain/assets/index.ts');
  const geom = await server.ssrLoadModule('/src/runtime/procedural/tree/fortunei/fortuneiGeometry.ts');
  const prof = await server.ssrLoadModule('/src/runtime/procedural/tree/fortunei/fortuneiShapeProfile.ts');
  const ASSET_ID = 'asset_bamboo_fortunei';
  const tiers = ['high', 'mid', 'low', 'canopy'];
  const totals = {}; const spans = {}; const whorls = []; const rngCalls = {};
  for (let slot = 0; slot < 8; slot++) {
    const profile = prof.FORTUNEI_SHAPE_PROFILES[Math.min(slot, 7)];
    const s = {};
    for (const tier of tiers) {
      const rng = mulberry32(morphSeedOf(ASSET_ID, slot)); let n = 0;
      const r = tier === 'canopy'
        ? geom.buildFortuneiCanopyGeometry(() => (n++, rng()), profile)
        : geom.buildFortuneiGeometry(() => (n++, rng()), profile, tier);
      rngCalls[`${slot}/${tier}`] = n;
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox;
      s[tier] = { y: b.max.y - b.min.y, xz: Math.max(b.max.x - b.min.x, b.max.z - b.min.z) };
      if (!totals[slot]) totals[slot] = {};
      totals[slot][tier] = r.stats.totalTriangles;
      if (tier === 'high') for (const c of r.stats.culms) whorls.push(c.whorlCount);
    }
    spans[slot] = {
      yMid: s.mid.y / s.high.y, yLow: s.low.y / s.high.y, yCanopy: s.canopy.y / s.high.y,
      xzMid: s.mid.xz / s.high.xz, xzLow: s.low.xz / s.high.xz, xzCanopy: s.canopy.xz / s.high.xz,
      bboxH: s.high.y, bboxW: s.high.xz,
    };
  }
  console.log(JSON.stringify({ totals, rngCalls, whorlBand: [Math.min(...whorls), Math.max(...whorls)], spans }, null, 1));
} finally { await server.close(); }
