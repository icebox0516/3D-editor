// R-asset_tree_platanus 果序位置探针：从几何提取果序域顶点（uv v∈[4,5] 身份标记
// ——platanusGeometry 冻结接口），给出世界坐标包围球；供投影对位判定可见性。
import { createServer } from 'vite';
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
  const uv = geometry.getAttribute('uv');
  const pos = geometry.getAttribute('position');
  const fruits = [];
  for (let i = 0; i < uv.count; i++) {
    const v = uv.getY(i);
    if (v >= 4 && v <= 5) fruits.push([pos.getX(i), pos.getY(i), pos.getZ(i)]);
  }
  // 聚成球簇（近邻 0.12m 归一球/对）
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
  console.log(JSON.stringify({
    buildMs: +buildMs.toFixed(2),
    fruitVertices: fruits.length,
    clusters: clusters.length,
    yRange: [Math.min(...ys).toFixed(3), Math.max(...ys).toFixed(3)],
    radialRange: [Math.min(...rs).toFixed(3), Math.max(...rs).toFixed(3)],
    topClusters: clusters.slice(0, 12).map((c) => [+c.x.toFixed(3), +c.y.toFixed(3), +c.z.toFixed(3), c.n]),
  }, null, 1));
  geometry.dispose();
} finally { await server.close(); }
