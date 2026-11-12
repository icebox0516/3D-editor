/**
 * probe-slot0.mjs —— T030.4 Step 3c slot-0 包络探针（VIEW_TARGET_Y 定档依据）
 * （030.3 multiplex probe-slot0.mjs 逐行镜像派生：__multiplex→propinqua + canopy 工厂
 * 换 buildPropinquaCanopyGeometry——脚本方法从 scripts/bamboo-baseline.mjs 的 vite
 * ssrLoadModule 构建宿主派生，零新增依赖）。
 *
 * 输出：slot-0（缺省 seed）四档包围盒实测（minY/maxY/maxX/|minX|/maxZ/|minZ|）
 * + 高档主秆弧高（stats.totalHeight）+ canopy 档三值账——stdout 直接判读。
 * 用法：node docs/acceptance/t030/030.4/_step3c/tools/probe-slot0.mjs
 */
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)), '../../../../../../');
const { createServer } = await import('vite');
const server = await createServer({
  root,
  configFile: false,
  logLevel: 'error',
  server: { middlewareMode: true },
  optimizeDeps: { noDiscovery: true },
});

try {
  const entry = await server.ssrLoadModule('/src/runtime/procedural/assets/asset_bamboo_propinqua.asset.ts');
  const { build, meta } = entry;
  console.log('[probe] asset id =', meta.id, ' triangleCount =', meta.triangleCount);
  const box = (geometry) => {
    geometry.computeBoundingBox();
    const b = geometry.boundingBox;
    return { minY: b.min.y, maxY: b.max.y, minX: b.min.x, maxX: b.max.x, minZ: b.min.z, maxZ: b.max.z };
  };
  const splitGroups = (geometry) => ({
    culm: (geometry.groups[0]?.count ?? 0) / 3,
    card: (geometry.groups[1]?.count ?? 0) / 3,
  });
  for (const level of ['high', 'mid', 'low']) {
    const source = build({ level, preset: 'default' });
    const s = splitGroups(source.geometry);
    console.log(`[probe] slot-0 ${level}: bbox=${JSON.stringify(box(source.geometry))} culm=${s.culm} card=${s.card} total=${s.culm + s.card}`);
  }
  // canopy 独立工厂（经 speciesRegistry independentCanopy 通道——接线后派生；探针直调工厂）
  const geoMod = await server.ssrLoadModule('/src/runtime/procedural/tree/propinqua/propinquaGeometry.ts');
  const profileMod = await server.ssrLoadModule('/src/runtime/procedural/tree/propinqua/propinquaShapeProfile.ts');
  const randomMod = await server.ssrLoadModule('/src/core/random.ts');
  const domainMod = await server.ssrLoadModule('/src/domain/assets/index.ts');
  const { buildPropinquaCanopyGeometry } = geoMod;
  const { PROPINQUA_SHAPE_PROFILES } = profileMod;
  const { mulberry32 } = randomMod;
  const { morphSeedOf } = domainMod;
  const seed0 = morphSeedOf(meta.id, 0);
  const canopy = buildPropinquaCanopyGeometry(mulberry32(seed0), PROPINQUA_SHAPE_PROFILES[0]);
  const s = splitGroups(canopy.geometry);
  console.log(`[probe] canopy(slot-0): bbox=${JSON.stringify(box(canopy.geometry))} culmLines=${s.culm} shellCards=${s.card} total=${s.culm + s.card}`);
  console.log('[probe] slot-0 High stats.totalHeight =', build({ level: 'high' }).geometry.userData?.stats?.totalHeight ?? '(no stats)');
} finally {
  await server.close();
}
