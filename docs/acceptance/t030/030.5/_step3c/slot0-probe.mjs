// slot-0 实测包络探针（T030.5 Step 3c——VIEW_TARGET_Y 定档 + 树高锚对账第五数据点）
import { createServer } from 'vite';
const server = await createServer({ root: process.cwd(), server: { middlewareMode: true }, logLevel: 'error' });
try {
  const { createRequire } = await import('node:module');
  // three 由 vite 处理
  const domainMod = await server.ssrLoadModule('/src/domain/assets/index.ts');
  const assetMod = await server.ssrLoadModule('/src/runtime/procedural/assets/asset_bamboo_ventricosa.asset.ts');
  const { morphSeedOf } = domainMod;
  const { build } = assetMod;
  const seed = morphSeedOf('asset_bamboo_ventricosa', 0);
  for (const level of ['high', 'mid', 'low']) {
    const { geometry } = build({ seed, level });
    geometry.computeBoundingBox();
    const bb = geometry.boundingBox;
    console.log(level, 'y', bb.min.y.toFixed(4), bb.max.y.toFixed(4), 'x', bb.min.x.toFixed(4), bb.max.x.toFixed(4), 'z', bb.min.z.toFixed(4), bb.max.z.toFixed(4));
    const pos = geometry.getAttribute('position');
    let culmMaxY = 0;
    // 主秆弧高近似：组 0（秆组）顶点 y 最大值
    const g0 = geometry.groups[0];
    for (let i = g0.start; i < g0.start + g0.count; i++) { const y = pos.getY(i); if (y > culmMaxY) culmMaxY = y; }
    console.log(level, 'culmGroupMaxY', culmMaxY.toFixed(4));
    geometry.dispose();
  }
} finally { await server.close(); }
