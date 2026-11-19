// R-asset_tree_platanus-1 整改复检 · 果序位置探针（复检版——与 ../tools/fruit-probe.mjs
// 同法：uv v∈[4,5] 果序域顶点 → 0.14m 聚类；读整改后（冠缘承重加权）新簇位分布）。
// 输出写 recheck/fruit-probe.json（不触碰原审计产物）。
import { createServer } from 'vite';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, '..');
const server = await createServer({ root: process.cwd(), server: { middlewareMode: true }, logLevel: 'error' });
try {
  const domainMod = await server.ssrLoadModule('/src/domain/assets/index.ts');
  const assetMod = await server.ssrLoadModule('/src/runtime/procedural/assets/asset_tree_platanus.asset.ts');
  const { morphSeedOf } = domainMod;
  const { build } = assetMod;
  const seed = morphSeedOf('asset_tree_platanus', 0);
  const t0 = performance.now();
  const { geometry } = build({ seed, level: 'high' });
  const buildMs = performance.now() - t0;
  const barkTriangles = (geometry.groups[0]?.count ?? 0) / 3;
  const leafTriangles = (geometry.groups[1]?.count ?? 0) / 3;
  const uv = geometry.getAttribute('uv');
  const pos = geometry.getAttribute('position');
  const fruits = [];
  for (let i = 0; i < uv.count; i++) {
    const v = uv.getY(i);
    if (v >= 4 && v <= 5) fruits.push([pos.getX(i), pos.getY(i), pos.getZ(i)]);
  }
  const clusters = [];
  for (const p of fruits) {
    let hit = null;
    for (const c of clusters) {
      if (Math.hypot(p[0] - c.x, p[1] - c.y, p[2] - c.z) < 0.14) { hit = c; break; }
    }
    if (hit) { hit.x = (hit.x * hit.n + p[0]) / (hit.n + 1); hit.y = (hit.y * hit.n + p[1]) / (hit.n + 1); hit.z = (hit.z * hit.n + p[2]) / (hit.n + 1); hit.n++; }
    else clusters.push({ x: p[0], y: p[1], z: p[2], n: 1 });
  }
  clusters.sort((a, b) => b.n - a.n);
  const ys = clusters.map((c) => c.y);
  const rs = clusters.map((c) => Math.hypot(c.x, c.z));
  const result = {
    buildMs: +buildMs.toFixed(2),
    fruitVertices: fruits.length,
    clusters: clusters.length,
    groups: { barkTriangles, leafTriangles, fruitBalls: +((barkTriangles - 24178) / 26).toFixed(1) },
    yRange: [+Math.min(...ys).toFixed(3), +Math.max(...ys).toFixed(3)],
    radialRange: [+Math.min(...rs).toFixed(3), +Math.max(...rs).toFixed(3)],
    radialMean: +(rs.reduce((a, b) => a + b, 0) / rs.length).toFixed(3),
    topClusters: clusters.slice(0, 12).map((c) => [+c.x.toFixed(3), +c.y.toFixed(3), +c.z.toFixed(3), c.n]),
  };
  writeFileSync(join(OUT, 'fruit-probe.json'), JSON.stringify(result, null, 1));
  console.log(JSON.stringify(result, null, 1));
  geometry.dispose();
} finally { await server.close(); }
