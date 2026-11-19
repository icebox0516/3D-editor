/** 主秆弧高 + 8 槽包络带补探（stats 面——probe-slot0.mjs 的补充只读探针，不落正式清单） */
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(fileURLToPath(new URL('.', import.meta.url)), '../../../../../../');
const { createServer } = await import('vite');
const server = await createServer({ root, configFile: false, logLevel: 'error', server: { middlewareMode: true }, optimizeDeps: { noDiscovery: true } });
try {
  const geoMod = await server.ssrLoadModule('/src/runtime/procedural/tree/fortunei/fortuneiGeometry.ts');
  const profileMod = await server.ssrLoadModule('/src/runtime/procedural/tree/fortunei/fortuneiShapeProfile.ts');
  const randomMod = await server.ssrLoadModule('/src/core/random.ts');
  const domainMod = await server.ssrLoadModule('/src/domain/assets/index.ts');
  const { buildFortuneiGeometry } = geoMod;
  const { FORTUNEI_SHAPE_PROFILES } = profileMod;
  const { mulberry32 } = randomMod;
  const { morphSeedOf } = domainMod;
  const seed0 = morphSeedOf('asset_bamboo_fortunei', 0);
  const r = buildFortuneiGeometry(mulberry32(seed0), FORTUNEI_SHAPE_PROFILES[0], 'high');
  console.log('[arc] slot-0 totalHeight(主秆弧高) =', r.stats.totalHeight);
  for (let slot = 0; slot < 8; slot++) {
    const s = morphSeedOf('asset_bamboo_fortunei', slot);
    const g = buildFortuneiGeometry(mulberry32(s), FORTUNEI_SHAPE_PROFILES[Math.min(slot, FORTUNEI_SHAPE_PROFILES.length - 1)], 'high');
    g.geometry.computeBoundingBox();
    const b = g.geometry.boundingBox;
    const tri = (g.geometry.groups[0].count + g.geometry.groups[1].count) / 3;
    console.log(`[arc] slot-${slot}: maxY=${b.max.y.toFixed(4)} xSpan=${(b.max.x - b.min.x).toFixed(4)} zSpan=${(b.max.z - b.min.z).toFixed(4)} tri=${tri}`);
  }
} finally { await server.close(); }
