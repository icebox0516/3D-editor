
import { createServer } from 'vite';
import { writeFileSync } from 'node:fs';
const server = await createServer({ root: process.cwd(), server: { middlewareMode: true }, logLevel: 'error' });
try {
  const domainMod = await server.ssrLoadModule('/src/domain/assets/index.ts');
  const assetMod = await server.ssrLoadModule('/src/runtime/procedural/assets/asset_tree_platanus.asset.ts');
  const seed = domainMod.morphSeedOf('asset_tree_platanus', 0);
  const { geometry } = assetMod.build({ seed, level: 'high' });
  const uv = geometry.getAttribute('uv'); const pos = geometry.getAttribute('position');
  const fruits = [];
  for (let i = 0; i < uv.count; i++) { const v = uv.getY(i); if (v >= 4 && v <= 5) fruits.push([pos.getX(i), pos.getY(i), pos.getZ(i)]); }
  const clusters = [];
  for (const p of fruits) {
    let hit = null;
    for (const c of clusters) { if (Math.hypot(p[0]-c.x, p[1]-c.y, p[2]-c.z) < 0.14) { hit = c; break; } }
    if (hit) { hit.x=(hit.x*hit.n+p[0])/(hit.n+1); hit.y=(hit.y*hit.n+p[1])/(hit.n+1); hit.z=(hit.z*hit.n+p[2])/(hit.n+1); hit.n++; }
    else clusters.push({ x:p[0], y:p[1], z:p[2], n:1 });
  }
  writeFileSync('docs/audit/quality-audit-2026-11/asset_tree_platanus/recheck/all-clusters.json', JSON.stringify(clusters));
  console.log('clusters', clusters.length);
  geometry.dispose();
} finally { await server.close(); }
