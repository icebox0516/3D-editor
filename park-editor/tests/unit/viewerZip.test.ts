import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { beforeEach, describe, expect, it } from 'vitest';
import type { GeneratedArtifact, GenerateSuccess, GeometryData, OwnerRef } from '../../src/domain/generation';
import { createDefaultProject, type ParkProject, type Region } from '../../src/domain/project';
import { ArtifactCache } from '../../src/generation/artifactCache';
import { TaskLedger } from '../../src/generation/taskLedger';
import { useEditorStore } from '../../src/state/editorStore';
import { parseManifest } from '../../src/snapshot/manifest';
import { assertExportReady, buildViewerZip, viewerZipFileName } from '../../src/snapshot/viewerZip';
import { unzipSync } from 'fflate';

/** 计划 Task 12 Step 2：ZIP 内容与导出暂停的验收测试。 */

const PLANT_ARTIFACT_ID = 'plant:asset_herb_miscanthus:default:mid:12345';
const CAMPHOR_ARTIFACT_ID = 'plant:asset_tree_camphor:default:high:24680';

function plantGeometry(): GeometryData {
  return {
    attributes: {
      position: { array: Float32Array.from([0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0]), itemSize: 3 },
      normal: { array: Float32Array.from([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1]), itemSize: 3 },
      uv: { array: Float32Array.from([0, 0, 1, 0, 0, 1, 1, 1]), itemSize: 2 },
      aSeed: { array: Float32Array.from([0.25, 0.5, 0.75, 1]), itemSize: 1 },
    },
    index: Uint32Array.from([0, 1, 2, 3, 2, 1]),
    groups: [
      { start: 0, count: 3, materialIndex: 0 },
      { start: 3, count: 3, materialIndex: 1 },
    ],
    bounds: { min: [0, 0, 0], max: [1, 1, 0] },
  };
}

function soilGeometry(): GeometryData {
  return {
    attributes: {
      position: { array: Float32Array.from([0, 0.18, 0, 2, 0.18, 0, 0, 0.18, 2]), itemSize: 3 },
      normal: { array: Float32Array.from([0, 1, 0, 0, 1, 0, 0, 1, 0]), itemSize: 3 },
      uv: { array: Float32Array.from([0, 0, 2, 0, 0, 2]), itemSize: 2 },
    },
    index: Uint32Array.from([0, 2, 1]),
    groups: [{ start: 0, count: 3, materialIndex: 0 }],
    bounds: { min: [0, 0, 0], max: [2, 0.18, 2] },
  };
}

function borderGeometry(): GeometryData {
  return {
    attributes: {
      position: { array: Float32Array.from([0, 0.18, 0, 0.3, 0.3, 0, 0, 0.3, 0.3]), itemSize: 3 },
      normal: { array: Float32Array.from([0, 1, 0, 0, 1, 0, 0, 1, 0]), itemSize: 3 },
      uv: { array: Float32Array.from([0, 0, 0.3, 0, 0, 0.3]), itemSize: 2 },
    },
    groups: [{ start: 0, count: 3, materialIndex: 0 }],
    bounds: { min: [0, 0, 0], max: [0.3, 0.3, 0.3] },
  };
}

function treeGeometry(): GeometryData {
  return {
    attributes: {
      position: { array: Float32Array.from([0, 0, 0, 0.4, 8.2, 0, -0.4, 8.2, 0.2, 0, 0, 0.5]), itemSize: 3 },
    },
    index: Uint32Array.from([0, 1, 2, 0, 2, 3]),
    groups: [{ start: 0, count: 6, materialIndex: 0 }],
    bounds: { min: [-0.4, 0, 0], max: [0.4, 8.2, 0.5] },
  };
}

function matrices(...translations: number[]): Float32Array {
  const out = new Float32Array(translations.length * 16);
  for (const [index, x] of translations.entries()) {
    out.set(Float32Array.from([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, 0.18, 0, 1]), index * 16);
  }
  return out;
}

const IDENTITY_MATRIX = Float32Array.from([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);

function flowerbedArtifacts(regionId: string, instances: Float32Array): GeneratedArtifact[] {
  return [
    { id: `flowerbed:${regionId}:soil`, role: 'soil', geometry: soilGeometry() },
    { id: `flowerbed:${regionId}:border`, role: 'border', geometry: borderGeometry() },
    {
      id: PLANT_ARTIFACT_ID,
      role: 'plant',
      assetId: 'asset_herb_miscanthus',
      preset: 'default',
      lods: { mid: plantGeometry() },
      instances,
    },
  ];
}

function projectFixture(): ParkProject {
  const project = createDefaultProject('viewer-zip-project-id');
  project.name = '导出测试园区';
  project.camera = { position: [12, 9, 16], target: [1, 2, 3] };
  const region = (id: string): Region => ({
    id,
    kind: 'region',
    name: `花坛 ${id}`,
    outline: [
      { x: 0, y: 0 },
      { x: 2, y: 0 },
      { x: 2, y: 2 },
      { x: 0, y: 2 },
    ],
    category: 'flowerbed',
    preset: 'natural-mixed',
    params: { density: 1, height: 0.18 },
    seed: 7,
    layerId: 'layer-regions',
  });
  project.regions = [region('r1')];
  project.paths = [
    {
      id: 'p1',
      kind: 'path',
      points: [
        { x: -10, y: 0 },
        { x: 10, y: 0 },
      ],
      category: 'road',
      preset: 'permeable-paver',
      params: { width: 2 },
      seed: 11,
      layerId: 'layer-paths',
    },
  ];
  project.assets = [
    {
      id: 'a1',
      kind: 'asset',
      assetId: 'asset_tree_camphor',
      name: '香樟',
      preset: 'default',
      seed: 24680,
      layerId: 'layer-assets',
      position: [3, 0, -3],
      rotationY: 0.5,
      scale: 1,
    },
  ];
  project.referenceImage = {
    dataUrl: 'data:image/png;base64,REFIMAGEPAYLOAD',
    name: 'ref.png',
    aspectRatio: 2,
    position: [0, 0],
    rotation: 0,
    scale: 1,
    opacity: 0.55,
    visible: true,
    locked: false,
  };
  return project;
}

function cacheFixture(project: ParkProject): ArtifactCache {
  const ledger = new TaskLedger();
  const cache = new ArtifactCache(ledger);
  const accept = (owner: OwnerRef, taskId: string, artifacts: GeneratedArtifact[]) => {
    ledger.begin(owner, taskId, 1);
    const success: GenerateSuccess = {
      type: 'result',
      taskId,
      owner,
      sourceRevision: 1,
      artifacts,
      elapsedMs: 5,
    };
    cache.accept(success);
  };
  accept({ kind: 'region', id: project.regions[0]!.id }, 't-r1', flowerbedArtifacts('r1', matrices(1, 2)));
  accept({ kind: 'path-network', id: 'road:p1' }, 't-road', [
    { id: 'road-network:paving', role: 'paving', geometry: soilGeometry() },
    { id: 'road-network:curb', role: 'curb', geometry: borderGeometry() },
  ]);
  accept({ kind: 'asset', id: project.assets[0]!.id }, 't-a1', [
    {
      id: CAMPHOR_ARTIFACT_ID,
      role: 'plant',
      assetId: 'asset_tree_camphor',
      preset: 'default',
      lods: { high: treeGeometry() },
      instances: new Float32Array(IDENTITY_MATRIX),
    },
  ]);
  return cache;
}

let project: ParkProject;
let cache: ArtifactCache;

/** ZIP 内路径恒为 posix；返回 `a/b/c.ts` 的目录部分 `a/b`。 */
const posixDirname = (path: string): string => {
  const separator = path.lastIndexOf('/');
  return separator < 0 ? '' : path.slice(0, separator);
};

/** 相对说明符 → ZIP 根相对 posix 路径（处理 `.`/`..` 段）。 */
const resolvePosix = (fromDir: string, specifier: string): string => {
  const parts = fromDir.split('/').filter(Boolean);
  for (const segment of specifier.split('/')) {
    if (segment === '.' || segment === '') continue;
    if (segment === '..') parts.pop();
    else parts.push(segment);
  }
  return parts.join('/');
};

beforeEach(() => {
  project = projectFixture();
  cache = cacheFixture(project);
  // buildViewerZip 固定顺序含 captureInitialCamera（Node 下 no-op）；store 换成
  // 当前 fixture，保证「接受后的最新 store」与传入项目一致。
  useEditorStore.setState({ project, generation: {}, recoveryPrompt: null });
});

const REQUIRED_ZIP_FILES = [
  'package.json',
  'package-lock.json',
  'src/main.ts',
  'src/viewer.ts',
  'public/snapshot/manifest.json',
  'index.html',
  'vite.config.ts',
];

/** 模板的 vite.config.ts 是否把 name 声明为别名键：只认对象字面量的字符串键（'<name>': 或 "<name>":）。 */
function declaresViteAlias(configText: string, name: string): boolean {
  return [`'${name}':`, `'${name}' :`, `"${name}":`, `"${name}" :`].some((key) => configText.includes(key));
}

/** 裸说明符的包名段：@scope/name 取前两段，其余取第一段（three/examples/... 归 three）。 */
function bareSpecifierPackage(specifier: string): string {
  return specifier.startsWith('@') ? specifier.split('/').slice(0, 2).join('/') : specifier.split('/')[0];
}

type TemplatePackage = {
  dependencies: Record<string, string>;
  devDependencies: Record<string, string>;
};

/**
 * raw 清单的传递 import 逐条解析，返回全部未解析项（空数组即通过）。
 * 相对 import 须在 ZIP 内；裸说明符须落在模板依赖内（node: 内置模块由运行时提供，不算依赖）；
 * 经 ?url 取包内数据文件的说明符，其包名段须是 ZIP 内 vite.config.ts 声明的 Vite 别名
 * （包名段取自说明符自身，本文件不写别名）。
 */
function unresolvedRawImports(files: Record<string, Uint8Array>, templatePackage: TemplatePackage): string[] {
  const problems: string[] = [];
  const bundled = new Set(Object.keys(files));
  // 模板自己的 Vite 配置随 ZIP 打包（REQUIRED_ZIP_FILES 含 vite.config.ts）。
  const templateViteConfig = new TextDecoder().decode(files['vite.config.ts'] ?? new Uint8Array());
  const importPattern = /(?:from\s*|import\s*\(\s*|import\s+)['"]([^'"]+)['"]/g;
  for (const name of [...bundled].sort()) {
    if (!name.endsWith('.ts')) continue;
    const text = new TextDecoder().decode(files[name]!);
    for (const match of text.matchAll(importPattern)) {
      const specifier = match[1]!;
      if (specifier.startsWith('.')) {
        const base = resolvePosix(posixDirname(name), specifier);
        const candidates = [base, `${base}.ts`, `${base}/index.ts`];
        if (!candidates.some((candidate) => bundled.has(candidate))) {
          problems.push(`${name} 的相对 import '${specifier}' 未打包进 ZIP（候选：${candidates.join(', ')}）`);
        }
        continue;
      }
      // node: 前缀是 Node 内置模块：由运行时提供，不是依赖，在 ZIP 里和 npm 包里都解析不到是正常的
      // （ZIP 内的 vite.config.ts 用 node:path 与 node:url 解析包目录）。
      if (specifier.startsWith('node:')) continue;
      const queryAt = specifier.indexOf('?');
      const withoutQuery = queryAt < 0 ? specifier : specifier.slice(0, queryAt);
      const query = queryAt < 0 ? '' : specifier.slice(queryAt + 1);
      const packageName = bareSpecifierPackage(withoutQuery);
      const inTemplate = templatePackage.dependencies[packageName] ?? templatePackage.devDependencies[packageName];
      // 别名是单段名：'@xxx-assets/a.exr' 形似 scoped 包加子路径，既有规则取不到别名键，所以这里另取第一段去查声明。
      const viaAlias = query === 'url' && declaresViteAlias(templateViteConfig, withoutQuery.split('/')[0]!);
      if (inTemplate === undefined && !viaAlias) {
        problems.push(`${name} 的裸 import '${specifier}' 既不在模板依赖中，其包名段也不是 ZIP 内 vite.config.ts 声明的别名`);
      }
    }
  }
  return problems;
}

describe('buildViewerZip ZIP 内容', () => {
  it('包含模板工程、锁文件与快照的必备文件', async () => {
    const files = unzipSync(await buildViewerZip(project, cache));
    for (const required of REQUIRED_ZIP_FILES) {
      expect(files[required], `ZIP 缺少 ${required}`).toBeDefined();
    }
    expect(files['src/snapshotLoader.ts']).toBeDefined();
    expect(files['tsconfig.json']).toBeDefined();
  });

  it('实际材质与底座源码按显式清单打入对应路径', async () => {
    const files = unzipSync(await buildViewerZip(project, cache));
    for (const raw of [
      'src/assets/materialRegistry.ts',
      'src/assets/materialClock.ts',
      'src/assets/types.ts',
      'src/assets/legacy/core/random.ts',
      'src/assets/legacy/materials/facilityGlsl.ts',
      'src/assets/legacy/tree/treeFadeDither.ts',
      'src/assets/legacy/tree/herb/herbShapeProfile.ts',
      'src/assets/legacy/tree/miscanthus/miscanthusMaterials.ts',
      'src/assets/legacy/tree/miscanthus/miscanthusShapeProfile.ts',
      'src/assets/legacy/tree/miscanthus/materialDomains.ts',
      'src/assets/legacy/tree/zephyranthes/zephyranthesMaterials.ts',
      'src/assets/legacy/tree/zephyranthes/zephyranthesShapeProfile.ts',
      'src/assets/legacy/tree/zephyranthes/materialDomains.ts',
      'src/assets/legacy/tree/camphor/camphorMaterials.ts',
      'src/runtime/projectColor.ts',
      'src/runtime/groundTextures.ts',
      'src/runtime/groundMaterial.ts',
      'src/runtime/groundPaving.ts',
      'src/runtime/projectCityLayout.ts',
      'src/runtime/projectCity.ts',
      'src/runtime/projectTerrain.ts',
      'src/runtime/projectBase.ts',
      'src/domain/groundPreset.ts',
      'src/runtime/threeResources.ts',
      'src/runtime/atmosphereProfile.ts',
      'src/runtime/atmosphereAssets.ts',
      'src/runtime/projectAtmosphere.ts',
    ]) {
      expect(files[raw], `ZIP 缺少 raw 源 ${raw}`).toBeDefined();
    }
    // 不得打入几何、生成器、Worker、设计源、ArtifactCache、React store 或底图。
    // *Geometry.ts 例外（仅限 src/assets/legacy/ 路径，其余路径零容忍）：
    // ①成因——旧区冻结接口「几何侧单源、材质 import 消费禁双写」（如
    //   camelliaMaterials ← CAMELLIA_FLOWER_CARD_W_MID 自 camelliaGeometry），
    //   灌木批起材质经 raw 清单传递闭包携带几何模块源文件，常量搬移会破单源
    //   纪律故不搬；②效果依据——Vite ESM tree-shake 使未引用的生成器函数不进
    //   viewer 构建产物，Task 12 运行时边界（查看器不携带生成机制）未被突破，
    //   被修订的只是 ZIP 内源文件的字面包含边界；③授权——本例外经工作流上报
    //   通道由主代理于 2026-11-19 裁定，属 Task 12 查看器导出边界的成文修订，
    //   随灌木批 commit 交付并记入收口治理记录，非静默放宽。
    expect(
      Object.keys(files).some((name) => /Geometry\.ts$/.test(name) && !name.startsWith('src/assets/legacy/')),
    ).toBe(false);
    for (const forbidden of [
      'src/generation/generation.worker.ts',
      'src/generation/flowerbed.ts',
      'src/generation/artifactCache.ts',
      'src/state/editorStore.ts',
      'src/domain/project.ts',
      'src/snapshot/manifest.ts',
      'src/snapshot/snapshotBuilder.ts',
      'src/snapshot/viewerZip.ts',
    ]) {
      expect(files[forbidden], `ZIP 不应包含 ${forbidden}`).toBeUndefined();
    }
  });

  it('源码文本不含 Worker/生成器/底图与跨区绝对路径', async () => {
    const files = unzipSync(await buildViewerZip(project, cache));
    const allSource = Object.entries(files)
      .filter(([name]) => /\.(ts|json|html)$/.test(name))
      .map(([, bytes]) => new TextDecoder().decode(bytes))
      .join('\n');
    expect(allSource).not.toContain('generation.worker');
    expect(allSource).not.toContain('createFlowerbed');
    expect(allSource).not.toContain(project.referenceImage?.dataUrl ?? '__no_reference__');
    expect(allSource).not.toMatch(/\.\.\/\.\.\/src|D:\\3D-editor/);
  });

  it('模板 Three.js 与工具链版本与编辑器 package.json 完全一致', async () => {
    const files = unzipSync(await buildViewerZip(project, cache));
    const template = JSON.parse(new TextDecoder().decode(files['package.json']!)) as {
      dependencies: Record<string, string>;
      devDependencies: Record<string, string>;
    };
    const editorPath = fileURLToPath(new URL('../../package.json', import.meta.url));
    const editor = JSON.parse(readFileSync(editorPath, 'utf8')) as typeof template;
    // 计划 Task 12 Step 1：直接比较字段，不靠「最近版本」隐式对齐。
    expect(template.dependencies.three).toBe(editor.dependencies.three);
    expect(template.devDependencies['@types/three']).toBe(editor.devDependencies['@types/three']);
    expect(template.devDependencies.vite).toBe(editor.devDependencies.vite);
    expect(template.devDependencies.typescript).toBe(editor.devDependencies.typescript);
  });

  it('raw 清单的传递 import 均能在 ZIP 内、npm 包或模板 Vite 别名中解析', async () => {
    const files = unzipSync(await buildViewerZip(project, cache));
    const templatePackage = JSON.parse(new TextDecoder().decode(files['package.json']!)) as TemplatePackage;
    expect(unresolvedRawImports(files, templatePackage)).toEqual([]);
  });

  it('ZIP 内快照与 buildSnapshot 逐位一致且可被 parseManifest 校验', async () => {
    const files = unzipSync(await buildViewerZip(project, cache));
    const manifestText = new TextDecoder().decode(files['public/snapshot/manifest.json']!);
    const manifest = parseManifest(JSON.parse(manifestText));
    expect(manifest.name).toBe('导出测试园区');
    expect(manifest.camera).toEqual({ position: [12, 9, 16], target: [1, 2, 3] });
    for (const geometry of manifest.geometries) {
      for (const attribute of Object.values(geometry.attributes)) {
        expect(files[`public/snapshot/${attribute.file}`]!.byteLength)
          .toBe(attribute.count * attribute.itemSize * attribute.bytesPerElement);
      }
    }
    expect(manifest.layers.map((layer) => layer.id)).toEqual([
      'layer-ground', 'layer-regions', 'layer-paths', 'layer-assets',
    ]);
  });

  it('同一输入两次导出逐字节确定（强制跨 DOS 2 秒时间界）', async () => {
    // Task 13 隔离实测回归（isolation/03-editor-test-unit.log）：fflate 未固定 mtime 时
    // 把每条 ZIP 记录的时间写为 Date.now()（DOS 2 秒粒度），两次导出跨时间界即出现
    // 「长度相等、字节不同」。固定 Date.now 使第二次导出观察到的墙钟比第一次晚 3 秒，
    // 跨过粒度界——不固定 mtime 的实现在此用例下必红。
    const realNow = Date.now.bind(Date);
    let shiftMs = 0;
    Date.now = () => realNow() + shiftMs;
    try {
      const first = await buildViewerZip(project, cache);
      shiftMs = 3000;
      const second = await buildViewerZip(project, cache);
      expect(second.byteLength).toBe(first.byteLength);
      expect(Buffer.from(second).equals(Buffer.from(first))).toBe(true);
    } finally {
      Date.now = realNow;
    }
  });

  it('导出文件名为 `${项目名}-viewer.zip`，非法文件名字符已清理', () => {
    expect(viewerZipFileName('验收园区')).toBe('验收园区-viewer.zip');
    expect(viewerZipFileName('a/b\\c:d*e?f"g<h>i|j')).toBe('a_b_c_d_e_f_g_h_i_j-viewer.zip');
  });
});

describe('assertExportReady 导出暂停', () => {
  it('pending 生成抛出具体 owner 与原因', () => {
    useEditorStore.setState({
      generation: { 'region:r1': { status: 'pending' } },
    });
    expect(() => assertExportReady(project, cache)).toThrow(/region:r1 正在生成/);
  });

  it('failed 生成抛出 owner 与失败消息', () => {
    useEditorStore.setState({
      generation: { 'region:r1': { status: 'failed', message: 'Worker 崩溃' } },
    });
    expect(() => assertExportReady(project, cache)).toThrow(/region:r1.*生成失败.*Worker 崩溃/);
  });

  it('项目对象缺生成结果时按 stale 抛出', () => {
    const staleCache = cacheFixture(project);
    staleCache.remove({ kind: 'region', id: project.regions[0]!.id });
    expect(() => assertExportReady(project, staleCache)).toThrow(/region:r1.*过期/);
    const missingAsset = cacheFixture(project);
    missingAsset.remove({ kind: 'asset', id: project.assets[0]!.id });
    expect(() => assertExportReady(project, missingAsset)).toThrow(/asset:a1.*过期/);
  });

  it('全部 ready 且缓存齐全时不抛', () => {
    useEditorStore.setState({
      generation: {
        'region:r1': { status: 'ready', elapsedMs: 12 },
        'path-network:road:p1': { status: 'ready', elapsedMs: 8 },
        'asset:a1': { status: 'ready', elapsedMs: 20 },
      },
    });
    expect(() => assertExportReady(project, cache)).not.toThrow();
  });

  it('有 pending 时 buildViewerZip 拒绝且不产生 ZIP', async () => {
    useEditorStore.setState({
      generation: { 'region:r1': { status: 'pending' } },
    });
    await expect(buildViewerZip(project, cache)).rejects.toThrow(/导出暂停.*region:r1/);
  });
});

describe('模板锁文件与工程一致', () => {
  it('viewer-template 锁文件存在且解析到与编辑器相同的包版本', () => {
    // 静态核对：模板目录内有锁文件且版本与编辑器 lock 一致（完整 npm ci 归 e2e）。
    const lockPath = fileURLToPath(new URL('../../viewer-template/package-lock.json', import.meta.url));
    const lock = JSON.parse(readFileSync(lockPath, 'utf8')) as {
      name: string;
      packages: Record<string, { version?: string }>;
    };
    const editorLock = JSON.parse(
      readFileSync(fileURLToPath(new URL('../../package-lock.json', import.meta.url)), 'utf8'),
    ) as { packages: Record<string, { version?: string }> };
    expect(lock.name).toBe('park-viewer');
    expect(lock.packages['']!.version).toBe('1.0.0');
    for (const packageName of ['node_modules/three', 'node_modules/@types/three', 'node_modules/typescript', 'node_modules/vite']) {
      expect(lock.packages[packageName]!.version, `模板锁文件 ${packageName} 版本`).toBe(
        editorLock.packages[packageName]!.version,
      );
    }
  });
});
