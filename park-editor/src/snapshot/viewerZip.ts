import { zipSync, type Zippable } from 'fflate';
import type { OwnerRef } from '../domain/generation';
import type { ParkProject } from '../domain/project';
import { captureInitialCamera, getEditorRuntime, type SnapshotCacheSource } from '../runtime/editorRuntime';
import { recoveryService } from '../persistence/recoveryService';
import { useEditorStore } from '../state/editorStore';
import { buildSnapshot } from './snapshotBuilder';

/**
 * fflate ZIP 源码项目导出（计划 Task 12）：
 * - 模板源码（viewer-template/）经 `import.meta.glob(..., { query: '?raw' })`
 *   构建期内联收集，过滤 node_modules/、dist/、public/ 与测试产物后放 ZIP 根目录；
 * - 实际材质与底座 raw source 用显式 import 清单打包到与工程相同的相对路径
 *   （缺任一项构建即失败）——查看器模板 `src/` 代码从 `./assets/...`、
 *   `./runtime/...` 引用它们；
 * - 快照统一放 `public/snapshot/`（manifest + geometries/ + instances/）；
 * - 顺序固定：captureInitialCamera → await recoveryService.flush →
 *   assertExportReady → 从接受后的最新 store/cache 调 buildSnapshot。
 */

// 模板源文件（构建期内联为字符串；键形如 '../../viewer-template/<path>'）。
const templateSources = import.meta.glob('../../viewer-template/**/*', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

// 实际材质与底座 raw source：显式 import 清单，路径与 ZIP 内目录一一对应。
// 注意：materialRegistry 传递依赖 legacy/core/random（hashString），必须同清单打包。
import materialRegistrySource from '../assets/materialRegistry.ts?raw';
import materialClockSource from '../assets/materialClock.ts?raw';
import assetsTypesSource from '../assets/types.ts?raw';
import legacyRandomSource from '../assets/legacy/core/random.ts?raw';
import facilityGlslSource from '../assets/legacy/materials/facilityGlsl.ts?raw';
import treeFadeDitherSource from '../assets/legacy/tree/treeFadeDither.ts?raw';
import herbShapeProfileSource from '../assets/legacy/tree/herb/herbShapeProfile.ts?raw';
import miscanthusMaterialsSource from '../assets/legacy/tree/miscanthus/miscanthusMaterials.ts?raw';
import miscanthusShapeProfileSource from '../assets/legacy/tree/miscanthus/miscanthusShapeProfile.ts?raw';
import miscanthusMaterialDomainsSource from '../assets/legacy/tree/miscanthus/materialDomains.ts?raw';
import zephyranthesMaterialsSource from '../assets/legacy/tree/zephyranthes/zephyranthesMaterials.ts?raw';
import zephyranthesShapeProfileSource from '../assets/legacy/tree/zephyranthes/zephyranthesShapeProfile.ts?raw';
import zephyranthesMaterialDomainsSource from '../assets/legacy/tree/zephyranthes/materialDomains.ts?raw';
import camphorMaterialsSource from '../assets/legacy/tree/camphor/camphorMaterials.ts?raw';
import bambooShapeProfileSource from '../assets/legacy/tree/bamboo/bambooShapeProfile.ts?raw';
import mosoMaterialsSource from '../assets/legacy/tree/moso/mosoMaterials.ts?raw';
import mosoShapeProfileSource from '../assets/legacy/tree/moso/mosoShapeProfile.ts?raw';
import nigraMaterialsSource from '../assets/legacy/tree/nigra/nigraMaterials.ts?raw';
import nigraShapeProfileSource from '../assets/legacy/tree/nigra/nigraShapeProfile.ts?raw';
import multiplexMaterialsSource from '../assets/legacy/tree/multiplex/multiplexMaterials.ts?raw';
import multiplexShapeProfileSource from '../assets/legacy/tree/multiplex/multiplexShapeProfile.ts?raw';
import propinquaMaterialsSource from '../assets/legacy/tree/propinqua/propinquaMaterials.ts?raw';
import propinquaShapeProfileSource from '../assets/legacy/tree/propinqua/propinquaShapeProfile.ts?raw';
import ventricosaMaterialsSource from '../assets/legacy/tree/ventricosa/ventricosaMaterials.ts?raw';
import ventricosaShapeProfileSource from '../assets/legacy/tree/ventricosa/ventricosaShapeProfile.ts?raw';
import fortuneiMaterialsSource from '../assets/legacy/tree/fortunei/fortuneiMaterials.ts?raw';
import fortuneiShapeProfileSource from '../assets/legacy/tree/fortunei/fortuneiShapeProfile.ts?raw';
import projectBaseSource from '../runtime/projectBase.ts?raw';
import threeResourcesSource from '../runtime/threeResources.ts?raw';

const RAW_SOURCES: Record<string, string> = {
  'src/assets/materialRegistry.ts': materialRegistrySource,
  'src/assets/materialClock.ts': materialClockSource,
  'src/assets/types.ts': assetsTypesSource,
  'src/assets/legacy/core/random.ts': legacyRandomSource,
  'src/assets/legacy/materials/facilityGlsl.ts': facilityGlslSource,
  'src/assets/legacy/tree/treeFadeDither.ts': treeFadeDitherSource,
  'src/assets/legacy/tree/herb/herbShapeProfile.ts': herbShapeProfileSource,
  'src/assets/legacy/tree/miscanthus/miscanthusMaterials.ts': miscanthusMaterialsSource,
  'src/assets/legacy/tree/miscanthus/miscanthusShapeProfile.ts': miscanthusShapeProfileSource,
  'src/assets/legacy/tree/miscanthus/materialDomains.ts': miscanthusMaterialDomainsSource,
  'src/assets/legacy/tree/zephyranthes/zephyranthesMaterials.ts': zephyranthesMaterialsSource,
  'src/assets/legacy/tree/zephyranthes/zephyranthesShapeProfile.ts': zephyranthesShapeProfileSource,
  'src/assets/legacy/tree/zephyranthes/materialDomains.ts': zephyranthesMaterialDomainsSource,
  'src/assets/legacy/tree/camphor/camphorMaterials.ts': camphorMaterialsSource,
  'src/assets/legacy/tree/bamboo/bambooShapeProfile.ts': bambooShapeProfileSource,
  'src/assets/legacy/tree/moso/mosoMaterials.ts': mosoMaterialsSource,
  'src/assets/legacy/tree/moso/mosoShapeProfile.ts': mosoShapeProfileSource,
  'src/assets/legacy/tree/nigra/nigraMaterials.ts': nigraMaterialsSource,
  'src/assets/legacy/tree/nigra/nigraShapeProfile.ts': nigraShapeProfileSource,
  'src/assets/legacy/tree/multiplex/multiplexMaterials.ts': multiplexMaterialsSource,
  'src/assets/legacy/tree/multiplex/multiplexShapeProfile.ts': multiplexShapeProfileSource,
  'src/assets/legacy/tree/propinqua/propinquaMaterials.ts': propinquaMaterialsSource,
  'src/assets/legacy/tree/propinqua/propinquaShapeProfile.ts': propinquaShapeProfileSource,
  'src/assets/legacy/tree/ventricosa/ventricosaMaterials.ts': ventricosaMaterialsSource,
  'src/assets/legacy/tree/ventricosa/ventricosaShapeProfile.ts': ventricosaShapeProfileSource,
  'src/assets/legacy/tree/fortunei/fortuneiMaterials.ts': fortuneiMaterialsSource,
  'src/assets/legacy/tree/fortunei/fortuneiShapeProfile.ts': fortuneiShapeProfileSource,
  'src/runtime/projectBase.ts': projectBaseSource,
  'src/runtime/threeResources.ts': threeResourcesSource,
};

/** 模板必需文件：缺失即说明模板目录被破坏，导出必须失败而不是生成坏工程。 */
const REQUIRED_TEMPLATE_FILES = [
  'package.json',
  'package-lock.json',
  'index.html',
  'vite.config.ts',
  'tsconfig.json',
  'src/main.ts',
  'src/viewer.ts',
  'src/snapshotLoader.ts',
];

/** glob 条目过滤：排除 node_modules/、dist/、public/ 与测试产物目录。 */
const EXCLUDED_SEGMENTS = new Set(['node_modules', 'dist', 'test-results', 'coverage', '__snapshots__', '.cache']);

function templateZipPath(globKey: string): string | null {
  const match = globKey.match(/^(?:\.\.\/)+viewer-template\/(.+)$/);
  if (!match) return null;
  const relative = match[1]!;
  const segments = relative.split('/');
  if (segments.some((segment) => EXCLUDED_SEGMENTS.has(segment))) return null;
  return relative;
}

/** 导出暂停原因聚合（具体 owner 与原因，计划 Task 12 Step 2）。 */
export function assertExportReady(project: ParkProject, cache: SnapshotCacheSource): void {
  const generation = useEditorStore.getState().generation;
  const problems: string[] = [];

  for (const [key, state] of Object.entries(generation)) {
    if (state.status === 'pending') problems.push(`${key} 正在生成`);
    else if (state.status === 'failed') {
      problems.push(`${key} 生成失败${state.message ? `：${state.message}` : ''}`);
    }
  }

  // stale：项目对象当前应有生成结果但缓存缺失（画面对应旧源）。
  const expectedOwners: OwnerRef[] = [
    ...project.regions
      .filter((region) => region.category === 'flowerbed' && region.preset !== null)
      .map((region) => ({ kind: 'region' as const, id: region.id })),
    ...(project.paths.some((path) => path.category === 'road' && path.points.length >= 2)
      ? [{ kind: 'path-network' as const, id: 'main' }]
      : []),
    ...project.assets.map((asset) => ({ kind: 'asset' as const, id: asset.id })),
  ];
  for (const owner of expectedOwners) {
    if (!cache.get(owner)) {
      problems.push(`${owner.kind}:${owner.id} 画面已过期（尚无生成结果）`);
    }
  }

  if (problems.length > 0) {
    throw new Error(`导出暂停：${problems.join('；')}`);
  }
}

/** 导出下载名：`${项目名}-viewer.zip`，清理各平台非法文件名字符。 */
export function viewerZipFileName(projectName: string): string {
  const stem = projectName.replace(/[\\/:*?"<>|]/g, '_').trim() || '未命名园区';
  return `${stem}-viewer.zip`;
}

/**
 * 构建独立查看器 ZIP 源码项目。顺序固定：
 * captureInitialCamera（把当前视口固化进设计源，manifest 初始相机即导出时视口）
 * → await recoveryService.flush（pending 恢复点立即落盘）
 * → assertExportReady（pending/failed/stale 生成即抛错，不产生 ZIP）
 * → 从接受后的最新 store 调 buildSnapshot。
 */
export async function buildViewerZip(project: ParkProject, cache: SnapshotCacheSource): Promise<Uint8Array> {
  captureInitialCamera();
  await recoveryService.flush();
  assertExportReady(project, cache);

  // captureInitialCamera 可能刚提交 set-camera 命令：store 中已是最新项目。
  // store 与传入引用不同时（编辑器运行时提交了新命令）以 store 为准。
  const storeProject = useEditorStore.getState().project;
  const effectiveProject = storeProject === project ? project : storeProject;
  const snapshot = buildSnapshot(effectiveProject, cache);

  const encoder = new TextEncoder();
  const files: Record<string, Uint8Array> = {};

  for (const [globKey, source] of Object.entries(templateSources)) {
    const zipPath = templateZipPath(globKey);
    if (zipPath !== null) files[zipPath] = encoder.encode(source);
  }
  for (const required of REQUIRED_TEMPLATE_FILES) {
    if (!files[required]) throw new Error(`查看器模板缺少必需文件：viewer-template/${required}`);
  }
  for (const [zipPath, source] of Object.entries(RAW_SOURCES)) {
    files[zipPath] = encoder.encode(source);
  }

  files['public/snapshot/manifest.json'] = encoder.encode(snapshot.manifest);
  for (const [name, data] of Object.entries(snapshot.files)) {
    files[`public/snapshot/${name}`] = data;
  }

  // 每条记录固定 mtime：逐字节确定导出（见 FIXED_ZIP_MTIME 注释）。
  const fixedEntries: Zippable = {};
  for (const [name, data] of Object.entries(files)) {
    fixedEntries[name] = [data, { level: 6, mtime: FIXED_ZIP_MTIME }];
  }
  return zipSync(fixedEntries);
}

/** 导出 ZIP 内全部记录的固定 mtime（DOS 纪元 1980-01-01T00:00:00Z）。
 *  fflate 默认把每条记录的时间写为 Date.now()（DOS 2 秒粒度），两次导出跨时间界
 *  即「长度相等、字节不同」——固定时间戳保证同一输入逐字节确定（Task 13 回归）。 */
const FIXED_ZIP_MTIME = new Date(Date.UTC(1980, 0, 1, 0, 0, 0));

/** UI 辅助：读取当前运行时缓存（Viewport 挂载时注册）。 */
export function currentExportCache(): SnapshotCacheSource | null {
  return getEditorRuntime()?.cache ?? null;
}
