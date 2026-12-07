# Park Editor Stage 1 End-to-End Thin Slice Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在阶段 0 编辑器基座上交付可绘制自然混植花坛、两条步行园路及十字路口、一棵香樟、参考底图、保存恢复和独立查看器 ZIP 的完整薄链路。

**Architecture:** 设计源仍是唯一项目事实。轮廓、路径、类别、预设和资产 seed 经语义命令更新；单个 Dedicated Worker 返回带任务身份的可转移几何数据，主线程创建材质并按稳定业务 ID 局部替换场景内容。`.park.json` 只保存设计源；查看器只读取版本化快照，不运行生成器。

**Tech Stack:** TypeScript、React、Zustand、Three.js/WebGL2、Dedicated Web Worker、ClipperLib、IndexedDB、fflate、Vitest、Playwright。

**Spec:**
- `docs/superpowers/specs/2026-11-16-park-rapid-editor-design.md`
- `docs/superpowers/specs/2026-11-17-park-editor-architecture-design.md`
- `DECISIONS.md` N001–N026
- 前置计划：`docs/superpowers/plans/2026-11-17-park-editor-stage0-ui-foundation.md`

## Global Constraints

- 只在 `park-editor/` 内实现；不得 import、引用或运行旧区代码、配置、脚本和资源。
- 旧资产按本计划列出的文件复制到新区薄适配；旧资产库保持原样。
- 不保存资产库版本；打开项目使用当前最新生成器重算，旧项目外观允许随算法升级变化。
- 不自动提交 Git。每个任务完成后只报告变更与验证结果，由用户决定提交。
- 不停止用户已有服务或页面；测试仅使用 Playwright 自己启动的 WebServer 和浏览器，并在结束时清理。
- 阶段 1 固定香樟 `high`、芒草和葱莲 `mid`；动态分块 LOD、双档实例性能、其他面线类别和整体脱离归阶段 2，SVG／GeoJSON 归阶段 3。
- 每个任务执行 `npm run typecheck`、受影响的 `npm run test:unit`；UI／交互任务还执行受影响的 `npm run test:e2e`。
- 测试证据写入 `park-editor/docs/acceptance/stage1/`，不得用 headless 软件渲染结果冒充硬件性能验收。

## File Structure

在阶段 0 文件之外新增或修改：

```text
park-editor/
  scripts/verify-isolation.mjs
  src/
    assets/
      types.ts                         # 窄化 ProceduralLevel 与资产元数据
      geometryData.ts                  # BufferGeometry ↔ 可转移数据
      catalog.ts                       # 三资产展示与几何参数目录
      geometryRegistry.ts              # Worker 专用几何注册表
      materialRegistry.ts              # 编辑器/查看器共用主线程材质注册表
      materialClock.ts                 # uTime 生命周期
      legacy/                          # 仅本计划复制的旧资产源码及窄依赖
    domain/
      project.ts                       # 中性区域、独立资产与底图设计源类型
      generation.ts                    # Worker 请求、结果与 Artifact 类型
      polygon.ts                       # 轮廓校验、面积、点内测试
    generation/
      generation.worker.ts             # 唯一 Dedicated Worker 入口
      workerClient.ts                  # 任务提交、transferable 与错误
      taskLedger.ts                    # 最新任务/源修订判定
      artifactCache.ts                 # 已接受生成结果
      flowerbed.ts                     # 实体花坛与确定性散布
      roadNetwork.ts                   # Clipper 路口并集与路缘
      generationController.ts          # 设计源修订到局部结果的编排
    runtime/
      projectBase.ts                   # 默认地面、天空、光照
      threeResources.ts                # Three 资源递归释放
      sceneReconciler.ts               # 按 owner/artifact 局部更新与释放
      drawingController.ts             # 轮廓/路径绘制及顶点编辑
      selection.ts                     # 派生实例归属拾取
      referenceImagePlane.ts           # 编辑器专用底图平面
    dev/diagnostics.ts                 # DEV-only 生成故障注入与测量
    persistence/
      projectFile.ts                   # .park.json 校验/打开/下载
      recoveryDb.ts                    # IndexedDB 原子恢复点
      recoveryService.ts               # 防抖、串行写入、flush
    snapshot/
      manifest.ts                      # 快照格式和二进制校验
      snapshotBuilder.ts               # 从 ArtifactCache 构建快照
      viewerZip.ts                     # fflate ZIP 源码项目
    ui/
      ContextPanel.tsx                 # 区域/路径/资产/底图属性
      AssetDrawer.tsx                  # 香樟放置入口
      RecoveryDialog.tsx               # 用户选择恢复或忽略
      ExportButton.tsx                 # 导出健康检查与状态
  viewer-template/                     # 独立 Vanilla TS + Three + Vite 源码模板
    package.json
    package-lock.json
    src/main.ts
    src/viewer.ts
    src/snapshotLoader.ts
  tests/
    unit/                              # 各纯函数、格式与 Worker 协议测试
    e2e/                               # 真实浏览器完整链路
    fixtures/reference.png
  docs/acceptance/stage1/
```

---

### Task 1: Worker 协议、最新任务判定与可转移 Artifact

**Files:**
- Create: `park-editor/src/domain/generation.ts`
- Create: `park-editor/src/generation/taskLedger.ts`
- Create: `park-editor/src/generation/workerClient.ts`
- Create: `park-editor/src/generation/generation.worker.ts`
- Create: `park-editor/src/generation/artifactCache.ts`
- Create: `park-editor/tests/unit/taskLedger.test.ts`
- Create: `park-editor/tests/unit/artifactCache.test.ts`

**Interfaces:**
- Consumes: `ParkProject`、`Region`、`ParkPath`、`AssetInstance` from `src/domain/project.ts`。
- Produces: `GenerateRequest`、`GenerateSuccess`、`GenerateFailure`、`GeneratedArtifact`、`GeometryData`、`WorkerClient.generate(request): Promise<GenerateSuccess | GenerateFailure>`、`TaskLedger.isLatest(message)`、`ArtifactCache.accept(message)`；后续所有生成与导出只使用这些名称。

- [ ] **Step 1: 写最新任务和源修订的失败测试**

```ts
import { describe, expect, it } from 'vitest';
import { TaskLedger } from '../../src/generation/taskLedger';

describe('TaskLedger', () => {
  it('只接受同 owner 的最新 taskId 和当前 sourceRevision', () => {
    const ledger = new TaskLedger();
    ledger.begin({ kind: 'region', id: 'r1' }, 't1', 1);
    ledger.begin({ kind: 'region', id: 'r1' }, 't2', 2);
    expect(ledger.isLatest({ owner: { kind: 'region', id: 'r1' }, taskId: 't1', sourceRevision: 1 })).toBe(false);
    expect(ledger.isLatest({ owner: { kind: 'region', id: 'r1' }, taskId: 't2', sourceRevision: 2 })).toBe(true);
  });

  it('无关 owner 的新任务不会使旧任务失效', () => {
    const ledger = new TaskLedger();
    ledger.begin({ kind: 'region', id: 'r1' }, 'r1-task', 3);
    ledger.begin({ kind: 'path-network', id: 'main' }, 'p1-task', 8);
    expect(ledger.isLatest({ owner: { kind: 'region', id: 'r1' }, taskId: 'r1-task', sourceRevision: 3 })).toBe(true);
  });
});
```

- [ ] **Step 2: 运行测试确认红灯**

```bash
cd /d/3D-editor/park-editor && npm run test:unit -- tests/unit/taskLedger.test.ts
```

预期：因 `taskLedger` 不存在而失败。

- [ ] **Step 3: 定义唯一协议与 TaskLedger**

```ts
// src/domain/generation.ts
import type { AssetInstance, ParkPath, Region } from './project';

export type OwnerRef = { kind: 'region' | 'path-network' | 'asset'; id: string };
export type TypedArrayData = Float32Array | Uint16Array | Uint32Array;
export interface GeometryData {
  attributes: Record<string, { array: TypedArrayData; itemSize: number }>;
  index?: Uint32Array;
  groups: Array<{ start: number; count: number; materialIndex: number }>;
  bounds: { min: [number, number, number]; max: [number, number, number] };
}
export interface GeneratedArtifact {
  id: string;
  role: 'soil' | 'border' | 'paving' | 'curb' | 'plant';
  geometry: GeometryData;
  assetId?: 'asset_tree_camphor' | 'asset_herb_miscanthus' | 'asset_herb_zephyranthes';
  preset?: string;
  level?: 'high' | 'mid' | 'low';
  instances?: Float32Array;
}
interface RequestBase {
  taskId: string;
  owner: OwnerRef;
  sourceRevision: number;
}
export type GenerateRequest = RequestBase & (
  | { operation: 'flowerbed'; region: Region }
  | { operation: 'road-network'; paths: ParkPath[] }
  | { operation: 'asset'; asset: AssetInstance }
);
export interface GenerateSuccess extends RequestBase {
  type: 'result';
  artifacts: GeneratedArtifact[];
  elapsedMs: number;
}
export interface GenerateFailure extends RequestBase {
  type: 'error';
  message: string;
}
```

```ts
// src/generation/taskLedger.ts
import type { OwnerRef } from '../domain/generation';
const keyOf = (owner: OwnerRef) => `${owner.kind}:${owner.id}`;
export class TaskLedger {
  private latest = new Map<string, { taskId: string; sourceRevision: number }>();
  begin(owner: OwnerRef, taskId: string, sourceRevision: number): void {
    this.latest.set(keyOf(owner), { taskId, sourceRevision });
  }
  isLatest(message: { owner: OwnerRef; taskId: string; sourceRevision: number }): boolean {
    const current = this.latest.get(keyOf(message.owner));
    return current?.taskId === message.taskId && current.sourceRevision === message.sourceRevision;
  }
}
```

- [ ] **Step 4: 实现 WorkerClient、缓存及 transferable 收集**

`WorkerClient` 构造参数为 `new Worker(new URL('./generation.worker.ts', import.meta.url), { type: 'module' })`。`generate(request)` 先 `ledger.begin`，再以 `postMessage(request)` 发送纯设计数据，并按 taskId 保存 Promise resolver。Worker 返回成功时调用 `postMessage(success, collectTransferables(success.artifacts))`；主线程 `onmessage` 按 taskId resolve，不自动写 ArtifactCache。`GenerationController` 在 Task 5 再次核对 `ledger.isLatest` 后才接受结果，过期响应直接忽略，失败响应保留缓存旧值。`WorkerClient.dispose()` terminate Worker、拒绝未完成任务并清空 resolver。

```ts
export function collectTransferables(artifacts: GeneratedArtifact[]): ArrayBuffer[] {
  const buffers = new Set<ArrayBuffer>();
  for (const artifact of artifacts) {
    for (const { array } of Object.values(artifact.geometry.attributes)) buffers.add(array.buffer as ArrayBuffer);
    if (artifact.geometry.index) buffers.add(artifact.geometry.index.buffer as ArrayBuffer);
    if (artifact.instances) buffers.add(artifact.instances.buffer as ArrayBuffer);
  }
  return [...buffers];
}
```

`ArtifactCache` 以 `owner.kind:owner.id` 为键保存最近一次 `GenerateSuccess`，提供 `get(owner): GenerateSuccess | undefined`、`accept(success): GenerateSuccess | undefined`（返回被替换值）、`remove(owner)`、`entries(): GenerateSuccess[]`、`clear()`；测试断言过期结果不覆盖、新结果原子替换、删除 owner 不影响其他 owner，entries 按 owner key 排序。Task 1 的 Worker 入口对尚未接入的 operation 返回明确 `GenerateFailure`，后续任务逐个替换为真实生成分支。

- [ ] **Step 5: 运行协议测试和质量门**

```bash
npm run test:unit -- tests/unit/taskLedger.test.ts tests/unit/artifactCache.test.ts && npm run typecheck
```

预期：全绿。记录：Worker 尚未做性能提速声明，后续以实测耗时验收。

---

### Task 2: 默认项目底座、程序化天空、光照和相机命令

**Files:**
- Create: `park-editor/src/runtime/projectBase.ts`
- Create: `park-editor/src/runtime/threeResources.ts`
- Modify: `park-editor/src/runtime/viewportRuntime.ts`
- Modify: `park-editor/src/runtime/Viewport.tsx`
- Modify: `park-editor/src/state/editorStore.ts`
- Modify: `park-editor/src/ui/ContextPanel.tsx`
- Modify: `park-editor/src/ui/Drawers.tsx`
- Test: `park-editor/tests/e2e/project-base.spec.ts`

**Interfaces:**
- Consumes: 阶段 0 `createViewportRuntime(container)` 和 `CameraPose`。
- Produces: `ProjectBaseSettings`、`createProjectBase(settings): ProjectBase`、`disposeObject3D(root)`；运行时新增 `setCameraGestureListener((before: CameraPose, after: CameraPose) => void)`、`focusBounds(box: THREE.Box3)`、`setLayerVisible(id: string, visible: boolean)`；store 新增 `toggle-layer` 语义命令。

- [ ] **Step 1: 写默认底座与相机保存的浏览器失败测试**

```ts
await page.goto('/');
await expect(page.locator('canvas')).toBeVisible();
await expect(page.getByTestId('base-ready')).toHaveText('ready');
await page.getByRole('spinbutton', { name: '场地宽度' }).fill('100');
await page.getByRole('spinbutton', { name: '太阳方位角' }).fill('120');
await page.getByRole('spinbutton', { name: '网格尺寸' }).fill('10');
await expect(page.getByTestId('base-ready')).toHaveText('ready');
await page.screenshot({ path: 'docs/acceptance/stage1/base-default.png' });
const before = await page.getByTestId('camera-pose').textContent();
await page.mouse.move(760, 420);
await page.mouse.down();
await page.mouse.move(890, 455, { steps: 12 });
await page.mouse.up();
await expect.poll(() => page.getByTestId('camera-pose').textContent()).not.toBe(before);
```

同时断言初始图层为“地面、区域、道路、资产、参考底图”，参考底图初始隐藏，控制台无错误。点击“道路”图层开关后，断言 `project.layers` 中对应 `visible` 变为 `false`、运行时道路组隐藏；撤销后两者恢复，随后重做再次隐藏。

- [ ] **Step 2: 运行测试确认红灯**

```bash
npm run test:e2e -- tests/e2e/project-base.spec.ts
```

预期：`base-ready` 不存在。

- [ ] **Step 3: 实现项目底座**

使用 Three.js `Sky`、`HemisphereLight`、`DirectionalLight` 和水平地面。地面 `PlaneGeometry(site.width, site.depth)` 旋转 `-Math.PI / 2`，材质用 seed 生成的 128×128 `DataTexture` 作为颜色、粗糙度与 bumpMap；视觉起伏只进入 bump，不改变支撑高程 `y=0`。方向光阴影 map 为 2048，覆盖首版场地，启用 ACES tone mapping 与 sRGB 输出。

```ts
import { Sky } from 'three/examples/jsm/objects/Sky.js';

export interface ProjectBaseSettings {
  site: { width: number; depth: number };
  environment: { preset: 'sunny-morning'; sunAzimuth: number; sunElevation: number };
  ground: { preset: 'maintained-lawn'; seed: number };
}
export interface ProjectBase { group: THREE.Group; update(settings: ProjectBaseSettings): void; dispose(): void }
function createLawnMaterial(seed: number): THREE.MeshStandardMaterial {
  const size = 128; const data = new Uint8Array(size * size * 4); let state = seed >>> 0;
  for (let i = 0; i < size * size; i++) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const n = (state / 4294967296 - 0.5) * 24;
    data[i * 4] = 76 + n; data[i * 4 + 1] = 105 + n; data[i * 4 + 2] = 62 + n * 0.5; data[i * 4 + 3] = 255;
  }
  const colorTexture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  const dataTexture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  for (const texture of [colorTexture, dataTexture]) {
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping; texture.repeat.set(12, 9); texture.needsUpdate = true;
  }
  colorTexture.colorSpace = THREE.SRGBColorSpace;
  dataTexture.colorSpace = THREE.NoColorSpace;
  return new THREE.MeshStandardMaterial({ map: colorTexture, roughnessMap: dataTexture,
    bumpMap: dataTexture, bumpScale: 0.025, roughness: 0.96 });
}
export function createProjectBase(settings: ProjectBaseSettings): ProjectBase {
  const group = new THREE.Group(); group.name = 'project-base';
  const sky = new Sky(); sky.scale.setScalar(450000); group.add(sky);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), createLawnMaterial(settings.ground.seed));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; ground.userData.layerId = 'layer-ground';
  group.add(ground);
  const hemisphere = new THREE.HemisphereLight('#d9ecff', '#526044', 1.25); group.add(hemisphere);
  const sun = new THREE.DirectionalLight('#fff3db', 3.0); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.camera.left = sun.shadow.camera.bottom = -70;
  sun.shadow.camera.right = sun.shadow.camera.top = 70; group.add(sun);
  let groundSeed = settings.ground.seed;
  const update = (next: ProjectBaseSettings) => {
    ground.scale.set(next.site.width, next.site.depth, 1);
    if (groundSeed !== next.ground.seed) {
      const previous = ground.material; ground.material = createLawnMaterial(next.ground.seed);
      disposeMaterial(previous); groundSeed = next.ground.seed;
    }
    const sunPosition = new THREE.Vector3().setFromSphericalCoords(1,
      THREE.MathUtils.degToRad(90 - next.environment.sunElevation),
      THREE.MathUtils.degToRad(next.environment.sunAzimuth));
    sky.material.uniforms.sunPosition.value.copy(sunPosition); sun.position.copy(sunPosition).multiplyScalar(80);
  };
  update(settings);
  return { group, update, dispose: () => { sun.shadow.dispose(); disposeObject3D(group); group.clear(); } };
}
```

`threeResources.ts` 导出 `disposeMaterial(material)` 和 `disposeObject3D(root)`：收集并去重 geometry、material 及 material 上所有 `THREE.Texture` 字段，逐项 dispose，不重复释放共享资源。`projectBase.ts` 不 import `ParkProject` 或生成器，查看器可直接复用这一窄模块。

右栏新增场地宽/深（各 10–500m）、太阳方位角（0–360°）、太阳高度角（5–85°）和网格尺寸（1–50m）数值控件，全部经语义命令补丁更新；非法输入不提交。`OrbitControls.start` 记录 before，`end` 记录 after 并发送 `set-camera` 语义命令；一次拖动只产生一条命令。底图、区域、道路、资产分别绑定既有图层 ID。场景抽屉的图层开关派发 `toggle-layer`，以 `{path:['layers',index,'visible'],before,after}` 更新设计源，再由运行时投影调用 `setLayerVisible`；不得只改 Three.js 对象。DEV 下 `Viewport` 提供 `data-testid="base-ready"` 与 `camera-pose` 诊断文本，生产构建不显示。

- [ ] **Step 4: 运行浏览器验证并留近景截图**

```bash
npm run test:e2e -- tests/e2e/project-base.spec.ts && npm run typecheck
```

人工检查 `base-default.png`：草地非纯色、天空非黑色、地面无闪烁、相机拖动后撤销/重做恢复 before/after。

---

### Task 3: 芒草与葱莲薄适配及主线程材质边界

**Files:**
- Create: `park-editor/src/assets/types.ts`
- Create: `park-editor/src/assets/geometryData.ts`
- Create: `park-editor/src/assets/catalog.ts`
- Create: `park-editor/src/assets/geometryRegistry.ts`
- Create: `park-editor/src/assets/materialRegistry.ts`
- Create: `park-editor/src/assets/materialClock.ts`
- Create: `park-editor/src/assets/legacy/**`（仅下列来源）
- Test: `park-editor/tests/unit/herbAssets.test.ts`
- Test: `park-editor/tests/e2e/herb-shaders.spec.ts`

**Interfaces:**
- Consumes: `GeometryData`、`GeneratedArtifact`。
- Produces: `buildAssetGeometry({ assetId, preset, level, seed }): GeneratedArtifact`、`bufferGeometryToData(geometry)`、`geometryDataToBuffer(data)`、`ArtifactMaterialDescriptor`、`createArtifactMaterials(descriptor): { materials: THREE.Material[]; depthMaterial?: THREE.Material; dispose(): void }`、`materialClock.update(seconds)`。材质注册表只接收本地 descriptor，不 import 设计源或 Worker 类型。

- [ ] **Step 1: 写迁移资产确定性、尺寸和双卡失败测试**

```ts
for (const assetId of ['asset_herb_miscanthus', 'asset_herb_zephyranthes'] as const) {
  const a = buildAssetGeometry({ assetId, preset: 'default', level: 'mid', seed: 12345 });
  const b = buildAssetGeometry({ assetId, preset: 'default', level: 'mid', seed: 12345 });
  expect(a.geometry.attributes.position.array).toEqual(b.geometry.attributes.position.array);
  expect(a.geometry.bounds.min[1]).toBeCloseTo(0, 5);
  expect(a.geometry.groups).toHaveLength(2);
  const foliage = buildAssetGeometry({ assetId, preset: 'foliage', level: 'mid', seed: 12345 });
  expect(foliage.geometry.attributes.position.array).not.toEqual(a.geometry.attributes.position.array);
}
```

尺寸断言：芒草高 `0.44–1.94m`、宽 `0.85–1.58m`；葱莲高 `0.16–0.37m`、宽 `0.12–0.29m`。材质测试断言返回 scape、canopy、canopyDepth，`customProgramCacheKey` 按 level/preset 可区分。

- [ ] **Step 2: 运行测试确认红灯**

```bash
npm run test:unit -- tests/unit/herbAssets.test.ts
```

- [ ] **Step 3: 只复制实际依赖到新区**

从旧区复制到 `park-editor/src/assets/legacy/`，保持相对目录：

```text
src/core/random.ts                         → core/random.ts
src/domain/assets/shapeFamily.ts           → shapeFamily.ts（random import 改为 ./core/random）
src/runtime/procedural/tree/herb/herbShapeProfile.ts
src/runtime/procedural/tree/broadleaf/broadleafShapeProfile.ts
src/runtime/procedural/tree/shared/treeGeometryMath.ts
src/runtime/procedural/tree/shared/barkEmit.ts
src/runtime/procedural/tree/shared/barkRelief.ts
src/runtime/procedural/tree/shared/cardEmit.ts
src/runtime/procedural/tree/treeFadeDither.ts
src/runtime/procedural/materials/facilityGlsl.ts
src/runtime/procedural/tree/miscanthus/{miscanthusGeometry,miscanthusShapeProfile,miscanthusMaterials}.ts
src/runtime/procedural/tree/zephyranthes/{zephyranthesGeometry,zephyranthesShapeProfile,zephyranthesMaterials}.ts
```

新增 `src/assets/types.ts`：`export type ProceduralLevel = 'high' | 'mid' | 'low'`。`legacy/tree/<species>/` 下几何和材质模块的旧 `domain/assets` import 改为 `../../../types`；其他复制文件只改 `shapeFamily.ts` 的 random import 与材质常量 import，保持其余相对依赖结构。删除复制文件中的 `InstanceSource`、`ProceduralBuildParams` 与旧资产聚合类型依赖，改为本任务注册表参数。不得复制 `InstancedAssetPool`、缓存、Stage、旧注册表或旧 LOD。

- [ ] **Step 4: 下沉材质共享常量并接注册表**

把 `MISCANTHUS_CARD_V_DOMAINS` 原值移到 `miscanthus/materialDomains.ts`，把 `ZEPHYRANTHES_CARD_V_DOMAINS`、`ZEPHYRANTHES_FLOWER_CARD_W_MID` 原值移到 `zephyranthes/materialDomains.ts`；几何和材质都从该纯常量模块 import，主线程材质不得反向 import 几何模块。

```ts
function profileForSeed<Profile>(
  assetId: 'asset_tree_camphor' | 'asset_herb_miscanthus' | 'asset_herb_zephyranthes',
  profiles: readonly Profile[],
  seed: number,
): Profile {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(assetId, slot)) return profiles[slot]!;
  }
  return profiles[0]!;
}

function buildWithDefinition<Profile>(
  request: AssetGeometryRequest,
  definition: {
    profiles: readonly Profile[];
    build: (rng: () => number, profile: Profile, level: ProceduralLevel, preset: string) => { geometry: THREE.BufferGeometry };
  },
): GeneratedArtifact {
  const profile = profileForSeed(request.assetId, definition.profiles, request.seed);
  const built = definition.build(mulberry32(request.seed), profile, request.level, request.preset);
  built.geometry.computeBoundingBox();
  return {
    id: `plant:${request.assetId}:${request.preset}:${request.level}:${request.seed}`,
    role: 'plant', assetId: request.assetId, preset: request.preset, level: request.level,
    geometry: bufferGeometryToData(built.geometry),
  };
}
export function buildAssetGeometry(request: AssetGeometryRequest): GeneratedArtifact {
  switch (request.assetId) {
    case 'asset_herb_miscanthus': return buildWithDefinition(request, geometryDefinitions[request.assetId]);
    case 'asset_herb_zephyranthes': return buildWithDefinition(request, geometryDefinitions[request.assetId]);
  }
}
```

`geometryData.ts` 实现双向转换：`bufferGeometryToData` 保留所有 attribute 的原 TypedArray、itemSize、groups 和计算后的 bounds，索引转成 `Uint32Array`；`geometryDataToBuffer` 用相同数组构造 `THREE.BufferAttribute`、groups、index 和 boundingBox，不重新随机生成。`geometryRegistry` 的 definition 分别绑定对应 `*_SHAPE_PROFILES`，并用统一 `(rng, profile, level, preset: string)` 签名的物种 wrapper 调 `buildMiscanthusGeometry`／`buildZephyranthesGeometry`，在 wrapper 内校验并窄化 preset。`buildAssetGeometry` 必须先按 assetId switch 窄化，再调用泛型 `buildWithDefinition`，不得直接对多个 definition 的 union 调 `build`。测试中另加非 slot-0 的 `morphSeedOf(assetId, 3)`，断言它路由 `profiles[3]` 而非恒用 slot 0。

`materialRegistry.ts` 定义并消费窄化 descriptor：

```ts
export interface ArtifactMaterialDescriptor {
  id: string;
  role: 'soil' | 'border' | 'paving' | 'curb' | 'plant';
  assetId?: 'asset_tree_camphor' | 'asset_herb_miscanthus' | 'asset_herb_zephyranthes';
  preset?: string;
  level?: 'high' | 'mid' | 'low';
}
```

`createArtifactMaterials` 不 import `GeneratedArtifact`、`ParkProject` 或 generation 模块；植物 descriptor 调用原 `buildMiscanthusMaterials`／`buildZephyranthesMaterials`，按 geometry groups 的 materialIndex 顺序返回实际 scape/canopy 材质和对应深度材质。`MaterialClock` 注册含 `uTime` 的材质与深度材质，渲染循环统一更新，dispose 时注销。GLSL 浏览器测试覆盖两物种×default/foliage×mid，共四组主材质和阴影深度渲染，收集 `gl.getError()`、console error/warning。

- [ ] **Step 5: 运行迁移验证与隔离扫描**

```bash
npm run test:unit -- tests/unit/herbAssets.test.ts && npm run test:e2e -- tests/e2e/herb-shaders.spec.ts && npm run typecheck && npm run check:isolation
```

预期：无旧区引用、无 Node/DOM 几何依赖、四组 shader 零编译错误。记录复制来源与许可证到 `docs/acceptance/stage1/asset-migration.md`。

---

### Task 4: 中性轮廓、类别预设、有效性与顶点编辑

**Files:**
- Create: `park-editor/src/domain/polygon.ts`
- Create: `park-editor/src/runtime/drawingController.ts`
- Create: `park-editor/src/runtime/selection.ts`
- Modify: `park-editor/src/state/editorStore.ts`
- Modify: `park-editor/src/ui/LeftToolbar.tsx`
- Modify: `park-editor/src/ui/ContextPanel.tsx`
- Modify: `park-editor/src/ui/StatusBar.tsx`
- Test: `park-editor/tests/unit/polygon.test.ts`
- Test: `park-editor/tests/e2e/region-editing.spec.ts`

**Interfaces:**
- Consumes: 语义命令、Worker `GenerateRequest`、选择工具。
- Produces: `validatePolygon(points): string[]`、`DrawingController`、`Region.category: RegionCategory | null`、`Region.preset: string | null`。

- [ ] **Step 1: 写轮廓有效性的失败测试**

```ts
expect(validatePolygon([{ x: 0, y: 0 }, { x: 1, y: 0 }])).toContain('至少需要 3 个顶点');
expect(validatePolygon([{ x: 0, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 0 }])).toContain('轮廓面积必须大于 0');
expect(validatePolygon([
  { x: 0, y: 0 }, { x: 2, y: 2 }, { x: 2, y: 0 }, { x: 0, y: 2 },
])).toContain('轮廓不能自交');
expect(validatePolygon([
  { x: 0, y: 0 }, { x: 4, y: 0 }, { x: 4, y: 4 }, { x: 0, y: 4 },
])).toEqual([]);
```

浏览器测试：激活“绘制区域”，单击四点，双击结束；选中区域但类别为空，显示中性半透明轮廓；选择“花坛／自然混植”，右侧出现密度参数；拖动一个顶点产生一次命令，撤销恢复轮廓。

- [ ] **Step 2: 运行测试确认红灯**

```bash
npm run test:unit -- tests/unit/polygon.test.ts && npm run test:e2e -- tests/e2e/region-editing.spec.ts
```

- [ ] **Step 3: 实现纯轮廓算法**

`polygonArea` 使用鞋带公式，`segmentsIntersect` 用方向测试并排除共享端点的相邻边；`pointInPolygon` 用射线法；`validatePolygon` 依次检查顶点数、相邻重复点、非有限数、面积和自交。所有函数只操作 `{x,y}`，不引用 Three.js。

- [ ] **Step 4: 实现草稿与提交**

Raycaster 与 `y=0` 平面求交，命中的世界坐标统一转换为设计坐标 `{x: point.x, y: -point.z}`。单击加入草稿点，双击或 Enter 完成，Esc 只取消草稿。有效多边形通过 `create-region` 命令提交：

```ts
const id = crypto.randomUUID();
const region: Region = {
  id, kind: 'region', name: '未分类区域',
  layerId: 'layer-regions', category: null, preset: null,
  outline: points.slice(0, -1), params: { density: 1, height: 0.18 }, seed: hashString(id),
};
execute({ id: crypto.randomUUID(), label: '绘制区域', scope: { kind: 'region', id: region.id },
  patches: [{ path: ['regions', project.regions.length], before: undefined, after: region }] });
```

把 `ToolId` 扩展为 `'select' | 'pan' | 'draw-region'`，左栏绘制按钮与工具状态使用同一联合类型。状态栏在绘制草稿或选中区域时以 `polygonArea` 显示平方米面积，保留既有光标坐标、选择数和米单位。未分类区域只显示中性轮廓，不提交 Worker。类别改为 `flowerbed`、预设改为 `natural-mixed` 后才开始生成。顶点手势用 `coalesceKey: region:${id}:outline`，拖动结束合并一条命令。派生植物拾取读取 `object.userData.owner`，始终选择所属花坛而非单株。

- [ ] **Step 5: 运行轮廓与交互测试**

```bash
npm run test:unit -- tests/unit/polygon.test.ts && npm run test:e2e -- tests/e2e/region-editing.spec.ts && npm run typecheck
```

保留无效自交草稿供修正，不创建设计对象；截图 `region-neutral.png` 与 `region-selected.png`。

---

### Task 5: 实体自然混植花坛、确定性散布与局部更新

**Files:**
- Create: `park-editor/src/generation/flowerbed.ts`
- Create: `park-editor/src/generation/generationController.ts`
- Create: `park-editor/src/runtime/sceneReconciler.ts`
- Modify: `park-editor/src/generation/generation.worker.ts`
- Modify: `park-editor/src/ui/ContextPanel.tsx`
- Test: `park-editor/tests/unit/flowerbed.test.ts`
- Test: `park-editor/tests/e2e/flowerbed-generation.spec.ts`

**Interfaces:**
- Consumes: `buildAssetGeometry`、`WorkerClient`、`ArtifactCache`、`createArtifactMaterials`。
- Produces: `generateFlowerbed(region): GeneratedArtifact[]`、`GenerationController.reconcileProject(project)`、`SceneReconciler.apply(owner, artifacts)`、DEV-only `window.__parkDev.failNextGeneration()`。

- [ ] **Step 1: 写散布确定性和归属失败测试**

```ts
const region = flowerbedFixture();
const a = generateFlowerbed(region);
const b = generateFlowerbed(region);
expect(a).toEqual(b);
const changed = generateFlowerbed({ ...region, seed: region.seed + 1 });
expect(changed.find(x => x.assetId === 'asset_herb_miscanthus')?.instances)
  .not.toEqual(a.find(x => x.assetId === 'asset_herb_miscanthus')?.instances);
for (const artifact of a.filter(x => x.role === 'plant')) {
  for (let i = 0; i < artifact.instances!.length; i += 16) {
    expect(pointInPolygon({ x: artifact.instances![i + 12], y: -artifact.instances![i + 14] }, region.outline)).toBe(true);
    expect(artifact.instances![i + 13]).toBeCloseTo(region.params.height, 5);
  }
}
```

- [ ] **Step 2: 运行测试确认红灯**

```bash
npm run test:unit -- tests/unit/flowerbed.test.ts
```

- [ ] **Step 3: 实现实体花坛与散布**

土壤顶面 `ShapeGeometry` 位于 `params.height`，侧面从 `y=0` 到顶面；底面不重复渲染。自然混植默认高 `0.18m`。边缘由沿轮廓每边的石质长方体组成，宽 `0.08m`、高 `0.12m`，中心位于土壤顶面之上。种植土使用噪波颜色/粗糙度，不用平面绿色代替花坛。

散布用 `mulberry32(region.seed)` 和固定顺序：先芒草后葱莲。芒草数量 `max(1, floor(area * 0.08 * density))`，最小间距 `0.7m`；葱莲数量 `floor(area * 0.9 * density)`，最小间距 `0.22m`；两者离边至少 `0.25m`。候选点在包围盒内最多尝试 30 次，失败即跳过，不无限循环。每株矩阵含平移、Y 旋转和 `0.85–1.10` 等比缩放，世界位置为 `[point.x, params.height, -point.y]`；形态 seed 用 `morphSeedOf(assetId, hashCell(region.seed, index, speciesIndex) % 8)`，遍历顺序固定。

散布先记录每株的完整几何键 `{assetId, preset:'default', level:'mid', seed}`，再按该键分组；每组调用一次 `buildAssetGeometry`，artifact ID 直接使用 Task 3 的 `plant:${assetId}:${preset}:${level}:${seed}`，矩阵只加入对应 artifact。不同 seed 绝不能共享同一份 morph geometry，同 seed 才合并为 InstancedMesh；测试按 artifact ID 检查 seed 与分组，并把全部同物种 artifact 的矩阵汇总后做 seed 变化断言。

- [ ] **Step 4: 实现局部场景协调**

`GenerationController` 为每个区域维护 `sourceRevision`；只有类别和预设齐全才发 Worker。类别或预设为空、对象删除时，作废旧任务并移除该 owner 的缓存与 Group，回到中性轮廓。结果返回时核对 owner、taskId、sourceRevision；成功后才由 `SceneReconciler` 原子替换该 owner 的 Group。每个 artifact 以 `{id, role, assetId, preset, level}` 调用 `createArtifactMaterials`，不从场景对象反推设计源；soil/paving 顶面 Mesh 标记 `userData.supportSurface=true`，路缘、植物和边缘不作为支撑面。旧 geometry、material、texture 和实例缓冲随后 dispose。失败保留旧 Group，在状态栏显示“生成失败，已保留上一次结果”及错误，允许继续编辑与撤销；过期结果忽略且不改错误状态。

```ts
export function applyGeneratedResult(message: GenerateSuccess | GenerateFailure): void {
  if (!ledger.isLatest(message)) return;
  if (message.type === 'error') {
    setGenerationState(message.owner, { status: 'failed', message: message.message });
    return;
  }
  artifactCache.accept(message);
  sceneReconciler.apply(message.owner, message.artifacts);
  setGenerationState(message.owner, { status: 'ready', elapsedMs: message.elapsedMs });
}
```

无关独立资产 geometry UUID 在花坛重算前后必须保持不变；点击派生植物选择整个花坛。

`src/dev/diagnostics.ts` 只在 `import.meta.env.DEV` 时安装 `window.__parkDev.failNextGeneration()`：它让下一次生成在 ledger 已 begin 后异步返回同 owner/taskId/sourceRevision 的 `GenerateFailure('开发故障注入')`，随后自动恢复。E2E 先生成 default，记录 canvas 与缓存 ID，注入失败并切换 preset，断言显示失败且旧画面/缓存不变；再正常编辑一次，断言新结果替换成功。生产构建不得暴露该故障入口。

- [ ] **Step 5: 浏览器验证及耗时记录**

测试完成花坛生成、顶点连续编辑、快速连续 preset 切换、生成中撤销、上述真实失败后恢复。开发诊断记录 `feedbackMs` 和每轮 `elapsedMs`；测试至少 20 次局部重算，报告 p95，目标 `<2000ms`，不得把未达标写成通过。

```bash
npm run test:unit -- tests/unit/flowerbed.test.ts && npm run test:e2e -- tests/e2e/flowerbed-generation.spec.ts && npm run typecheck
```

截图 `flowerbed-near.png`、`flowerbed-mid.png`，人工检查抬升、土壤、边缘、自然混植和落地。

---

### Task 6: 两条步行园路与同高程十字路口

**Files:**
- Create: `park-editor/src/generation/roadNetwork.ts`
- Modify: `park-editor/src/generation/generation.worker.ts`
- Modify: `park-editor/src/runtime/drawingController.ts`
- Modify: `park-editor/src/ui/ContextPanel.tsx`
- Modify: `park-editor/src/ui/StatusBar.tsx`
- Modify: `park-editor/package.json`
- Test: `park-editor/tests/unit/roadNetwork.test.ts`
- Test: `park-editor/tests/e2e/road-junction.spec.ts`

**Interfaces:**
- Consumes: `ParkPath`、`DrawingController`、`GenerationController`。
- Produces: `buildRoadNetwork(paths): RoadNetworkResult`、`generateRoadNetwork(paths): GeneratedArtifact[]`、`offsetCenterline`、`unionRoadRibbons`。

- [ ] **Step 1: 安装锁定道路与类型依赖**

```bash
cd /d/3D-editor/park-editor
npm install clipper-lib@6.4.2
npm install -D @types/clipper-lib@6.4.0
```

核对包内实际 BSL 许可文本并记录。只用整数坐标，缩放系数 `SCALE=1000`。

- [ ] **Step 2: 写十字路口面积的失败测试**

```ts
const horizontal: ParkPath = roadFixture('p1', [{ x: -10, y: 0 }, { x: 10, y: 0 }]);
const vertical: ParkPath = roadFixture('p2', [{ x: 0, y: -10 }, { x: 0, y: 10 }]);
const result = buildRoadNetwork([horizontal, vertical]);
expect(result.junctions).toEqual([{ x: 0, y: 0, kind: 'cross', pathIds: ['p1', 'p2'] }]);
expect(Math.abs(result.area)).toBeCloseTo(76, 6); // 40 + 40 - 2*2
expect(result.surfacePaths).toHaveLength(1);
```

两条道路宽均 `2m`，开放端使用平头，中心重叠区只能算一次。浏览器测试画十字两路，渲染单一连续路面，拖动交点附近节点后仍无内部路缘或叠面。

- [ ] **Step 3: 实现 Clipper 偏移、并集和外边界**

```ts
const SCALE = 1000;
export function offsetCenterline(points: Vec2[], width: number): ClipperLib.Paths {
  const path = points.map(p => ({ X: Math.round(p.x * SCALE), Y: Math.round(p.y * SCALE) }));
  const offset = new ClipperLib.ClipperOffset(2, 0.05 * SCALE);
  offset.AddPath(path, ClipperLib.JoinType.jtRound, ClipperLib.EndType.etOpenButt);
  const solution: ClipperLib.Paths = [];
  offset.Execute(solution, width * 0.5 * SCALE);
  return solution;
}
export interface RoadNetworkResult {
  surfacePaths: ClipperLib.Paths;
  surfaceShapes: THREE.Shape[];
  area: number;
  junctions: Array<{ x: number; y: number; kind: 'cross'; pathIds: string[] }>;
}
export function unionRoadRibbons(ribbons: ClipperLib.Paths[]): ClipperLib.PolyTree {
  const clipper = new ClipperLib.Clipper();
  for (const ribbon of ribbons) clipper.AddPaths(ribbon, ClipperLib.PolyType.ptSubject, true);
  const solution = new ClipperLib.PolyTree();
  const succeeded = clipper.Execute(ClipperLib.ClipType.ctUnion, solution,
    ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
  if (!succeeded) throw new Error('道路轮廓并集失败');
  return solution;
}
const toVec2 = (p: ClipperLib.IntPoint) => new THREE.Vector2(p.X / SCALE, p.Y / SCALE);
export function roadPolyTreeToShapes(tree: ClipperLib.PolyTree): THREE.Shape[] {
  const shapes: THREE.Shape[] = [];
  for (let node = tree.GetFirst(); node; node = node.GetNext()) {
    if (node.IsHole()) continue;
    const shape = new THREE.Shape(node.Contour().map(toVec2));
    for (const child of node.Childs()) {
      if (child.IsHole()) shape.holes.push(new THREE.Path(child.Contour().map(toVec2)));
    }
    shapes.push(shape);
  }
  return shapes;
}
```

`RoadNetworkResult.surfacePaths` 由同一 `GetFirst()/GetNext()` 遍历收集每个 `node.Contour()`，用于路缘和测试，不引入额外转换 API。面积按每个外轮廓绝对面积减其直接孔洞绝对面积求和；ShapeGeometry 在 XY 构建后 `rotateX(-Math.PI/2)`，因此设计坐标统一映射为 `(x, y) → (x, 0, -y)`，mesh 再置于 `y=0.06m`。路缘沿同一 PolyTree 的外边界及洞边界生成，顶面 `y=0.16m`，禁止沿原始中心线各自生成路口内部路缘。透水砖 UV 以世界米为单位，砖缝进入材质纹理。交叉口检测使用线段相交并去重，两条路四个臂记 `cross`。

- [ ] **Step 4: 接入路径绘制与局部重算**

`ToolId` 增加 `'draw-path'`。“绘制道路”单击两个以上点，Enter 完成；默认类别 `road`、预设 `permeable-paver`、宽度 `2m`。状态栏在道路草稿或选中道路时显示相邻设计点欧氏距离之和，单位为米。所有道路共享 owner `{kind:'path-network',id:'main'}`，任一节点变化只重算道路网络，不重算花坛或资产。顶点拖动同样合并命令并携带 sourceRevision。

- [ ] **Step 5: 运行路口验证**

```bash
npm run test:unit -- tests/unit/roadNetwork.test.ts && npm run test:e2e -- tests/e2e/road-junction.spec.ts && npm run typecheck
```

截图 `road-cross-near.png`、`road-cross-mid.png`；检查砖纹尺度、交叉口无黑缝、路缘连续、撤销/重做后几何一致。

---

### Task 7: 香樟薄适配、资产放置与独立变换

**Files:**
- Create: `park-editor/src/assets/legacy/tree/camphor/**`
- Create: `park-editor/src/assets/legacy/tree/broadleaf/broadleafClusterField.ts`
- Create: `park-editor/src/ui/AssetDrawer.tsx`
- Modify: `park-editor/src/assets/catalog.ts`
- Modify: `park-editor/src/assets/geometryRegistry.ts`
- Modify: `park-editor/src/assets/materialRegistry.ts`
- Modify: `park-editor/src/generation/artifactCache.ts`
- Modify: `park-editor/src/runtime/drawingController.ts`
- Modify: `park-editor/src/runtime/selection.ts`
- Modify: `park-editor/src/state/editorStore.ts`
- Modify: `park-editor/src/ui/useKeyboardShortcuts.ts`
- Modify: `park-editor/src/ui/ContextPanel.tsx`
- Test: `park-editor/tests/unit/camphorAsset.test.ts`
- Test: `park-editor/tests/e2e/independent-asset.spec.ts`

**Interfaces:**
- Consumes: Task 3 资产注册表、Task 5 局部协调、语义命令。
- Produces: `asset_tree_camphor` 几何/材质定义、`placeAsset(assetId, position)`、`updateAssetTransform(id, transform)`、`deleteSelection()`、`ArtifactCache.updateInstances(owner: OwnerRef, artifactId: string, instances: Float32Array): void`、`pickSupportSurface(raycaster: THREE.Raycaster, roots: THREE.Object3D[]): THREE.Vector3 | null`。

- [ ] **Step 1: 写香樟形态和独立性的失败测试**

```ts
const tree = buildAssetGeometry({ assetId: 'asset_tree_camphor', preset: 'default', level: 'high', seed: 24680 });
expect(tree.geometry.bounds.min[1]).toBeCloseTo(0, 5);
const height = tree.geometry.bounds.max[1] - tree.geometry.bounds.min[1];
const width = Math.max(
  tree.geometry.bounds.max[0] - tree.geometry.bounds.min[0],
  tree.geometry.bounds.max[2] - tree.geometry.bounds.min[2],
);
expect(height).toBeGreaterThanOrEqual(7.41);
expect(height).toBeLessThanOrEqual(9.32);
expect(width).toBeGreaterThanOrEqual(5.09);
expect(width).toBeLessThanOrEqual(7.96);
```

浏览器测试：从资产抽屉选择香樟且抽屉保持展开，在地面移动预览，按 R 旋转预览，单击放置；W 移动、E 旋转、R 切换等比缩放，右侧数值输入与拖动得到相同 transform。另把树分别放到花坛土壤、道路和空地面，断言锚点 Y 依次为 `0.18/0.06/0`，移动到不同支撑面时同步更新。重算花坛后未位于其上的树 geometry UUID、seed、transform 不变。

- [ ] **Step 2: 运行测试确认红灯**

```bash
npm run test:unit -- tests/unit/camphorAsset.test.ts && npm run test:e2e -- tests/e2e/independent-asset.spec.ts
```

- [ ] **Step 3: 复制香樟及其尚未迁移的窄依赖**

复制 `camphorGeometry.ts`、`camphorShapeProfile.ts`、`camphorMaterials.ts` 和 `broadleafClusterField.ts` 到与旧区相同的 `legacy/tree/...` 相对位置。`legacy/tree/camphor/` 下旧 `domain/assets` import 改为 `../../../types`，材质沿用 Task 3 的 `facilityGlsl` 与 `treeFadeDither`。几何工厂适配保持 `buildCamphorGeometry(rng, profile, 'high')` 的随机消费顺序；主线程保留 bark、leaf、leafDepth 三个实际材质和 `customProgramCacheKey`。

- [ ] **Step 4: 实现放置和变换手势**

香樟注册表沿用 Task 3 的 seed 路由规则：`for slot=0..7` 比较 `morphSeedOf('asset_tree_camphor', slot)`，命中返回 `CAMPHOR_SHAPE_PROFILES[slot]`，未命中返回 slot 0。扩展 `AssetGeometryRequest` 与 `buildAssetGeometry` 的 switch，在香樟分支把 request 和香樟 definition 一起传给 `buildWithDefinition`；definition 用统一 wrapper 调 `buildCamphorGeometry(rng, profile, level)`，artifact ID 含 seed，不允许绕过物种窄化直接调用联合类型工厂。放置 seed 取 `morphSeedOf(assetId, 同种既有资产数量 % 8)`，删除后新增允许复用形态槽。`selection.ts` 新增 `pickSupportSurface`：射线只接受地面及 `userData.supportSurface=true` 的土壤/铺装顶面，取最高有效构造面，排除底图、路缘、植物和树冠。放置位置来自该支撑射线，预览 R 每次旋转 15°；确认时创建：

```ts
const asset: AssetInstance = {
  id: crypto.randomUUID(), kind: 'asset', assetId: 'asset_tree_camphor',
  name: '香樟', layerId: 'layer-assets', preset: 'default', seed,
  position: [point.x, point.y, point.z], rotationY: previewRotation, scale: 1,
};
```

`ToolId` 增加 `'place-asset' | 'move' | 'rotate' | 'scale'`。W 手势改 `position.x/z` 并随当前支撑面同步 `position.y`，E 只改 `rotationY`，R 只改正数 `scale`；数值输入 clamp `scale` 到 `0.1–10`。手势结束写一条带 before/after 的命令。`ArtifactCache` 新增 `updateInstances(owner, artifactId, instances)`，只替换已存在 artifact 的矩阵副本并保持 geometry/seed/sourceRevision 不变。资产变换由同一设计源投影同时更新场景 Matrix 和缓存实例矩阵，不调用 Worker，避免画面与导出位置分叉；测试在移动/旋转/缩放后读取缓存矩阵并导出核对。F 用包围盒设置相机与 controls target。`deleteSelection()` 按 selection.kind 定位 regions/paths/assets 数组，用 before 对象、after `undefined` 的单补丁命令删除并清空选择；非输入焦点下 Delete 调用它，Q 回到 select，撤销/重做完整恢复。W/E/R 仅在有选中资产时切换 move/rotate/scale，资产放置预览中的 R 仍只旋转预览，输入控件和绘制草稿优先消费自己的键盘事件。

- [ ] **Step 5: 验证真实树、风动与阴影**

测试香樟 default/high 的主材质、逆光与自定义深度材质，冻结 `uTime=0` 截图，再以 `uTime=1` 验证风动变化；不得出现 shader 编译错误。保存 `tree-near.png`、`tree-shadow.png`，检查树干落地、树冠尺度、近中景接触阴影。

```bash
npm run test:unit -- tests/unit/camphorAsset.test.ts && npm run test:e2e -- tests/e2e/independent-asset.spec.ts && npm run typecheck && npm run check:isolation
```

---

### Task 8: 参考底图导入、锁定描摹和随项目保存

**Files:**
- Create: `park-editor/src/runtime/referenceImagePlane.ts`
- Modify: `park-editor/src/ui/TopBar.tsx`
- Modify: `park-editor/src/ui/ContextPanel.tsx`
- Modify: `park-editor/src/runtime/drawingController.ts`
- Test: `park-editor/tests/e2e/reference-image.spec.ts`
- Create: `park-editor/tests/fixtures/reference.png`

**Interfaces:**
- Consumes: `ReferenceImage`、图层显隐、语义命令。
- Produces: `importReferenceImage(file): Promise<ReferenceImage>`、`ReferenceImagePlane.update(reference)`。

- [ ] **Step 1: 写底图导入与锁定的失败测试**

使用真实 PNG fixture 上传，断言显示原比例且项目中的 `name` 等于上传文件名；输入移动 X/Z、旋转、等比缩放、透明度均更新平面和右侧读数。修改这些值后点击“复位底图”，位置、旋转、缩放、透明度回到初值且 Data URL/name 不变，并可用一次撤销恢复修改前状态。激活“绘制区域”时自动设 `locked=true`，底图不接收拾取；绘制结束保持锁定，用户可手动解锁。切换图层显隐不修改 Data URL。

- [ ] **Step 2: 实现导入边界**

沿用阶段 0 已定义的完整 `ReferenceImage`，只接受 PNG/JPEG，文件上限 10MB；用 `FileReader.readAsDataURL` 和 `Image` 解码，失败显示错误且不修改项目。初始平面宽 20m，高按 `width/aspectRatio`，位置 `[0,0]`、旋转 0、缩放 1、透明度 0.55、锁定 false。

```ts
export async function importReferenceImage(file: File): Promise<ReferenceImage> {
  if (!['image/png', 'image/jpeg'].includes(file.type)) throw new Error('仅支持 PNG 或 JPEG 底图');
  if (file.size > 10 * 1024 * 1024) throw new Error('底图不能超过 10MB');
  const dataUrl = await readFileAsDataUrl(file);
  const image = await loadImage(dataUrl);
  return { dataUrl, name: file.name, aspectRatio: image.naturalWidth / image.naturalHeight,
    position: [0, 0], rotation: 0, scale: 1, opacity: 0.55, visible: true, locked: false };
}
```

- [ ] **Step 3: 实现 Three.js 平面和命令更新**

`PlaneGeometry(20, 20/aspectRatio)` 水平放置于 `y=0.01`，`MeshBasicMaterial` transparent、`depthWrite=false`、`toneMapped=false`，纹理 colorSpace 为 sRGB。平面只在编辑器层，不进入 ArtifactCache 或快照。导入由一条 `import-reference-image` 命令同时写 `referenceImage` 与参考图层 `visible:true`，一次撤销恢复导入前状态；平面最终可见性取 `reference.visible && 参考图层.visible`，避免默认隐藏图层导致导入后不可见。所有变换经 `update-reference-image` 补丁命令，滑杆手势合并。“复位底图”在同一条命令内写回 `position:[0,0]`、`rotation:0`、`scale:1`、`opacity:0.55`，保留 dataUrl/name/aspectRatio/visible/locked。绘制 Raycaster 明确排除 `userData.referenceImage=true`。

- [ ] **Step 4: 运行底图浏览器测试**

```bash
npm run test:e2e -- tests/e2e/reference-image.spec.ts && npm run typecheck
```

截图 `reference-tracing.png`，人工确认底图不遮挡区域且描摹时不会误选底图。

---

### Task 9: `.park.json` 校验、打开、保存与继续编辑

**Files:**
- Create: `park-editor/src/persistence/projectFile.ts`
- Modify: `park-editor/src/ui/TopBar.tsx`
- Modify: `park-editor/src/ui/useKeyboardShortcuts.ts`
- Modify: `park-editor/src/state/editorStore.ts`
- Modify: `park-editor/package.json`
- Test: `park-editor/tests/unit/projectFile.test.ts`
- Test: `park-editor/tests/e2e/project-file.spec.ts`

**Interfaces:**
- Consumes: 完整 `ParkProject`、相机手势命令、GenerationController。
- Produces: `parseProject(text): ParkProject`、`serializeProject(project): string`、`downloadProject(project, fileName?): void`、`captureInitialCamera(): void`。

- [ ] **Step 1: 安装 schema 校验依赖并写失败测试**

```bash
npm install zod
```

```ts
const text = serializeProject(projectFixture());
expect(parseProject(text)).toEqual(projectFixture());
expect(() => parseProject('{')).toThrow('项目文件不是有效 JSON');
expect(() => parseProject(JSON.stringify({ ...projectFixture(), version: 99 }))).toThrow('不支持的项目格式版本');
expect(() => parseProject(JSON.stringify({ ...projectFixture(), regions: [{ id: 'broken' }] }))).toThrow('项目字段不完整');
expect('assetLibraryVersion' in projectFixture()).toBe(false);
```

重复对象 ID、非有限数、无效多边形、未知资产 ID、非 PNG/JPEG Data URL 均必须拒绝。

- [ ] **Step 2: 用严格 schema 实现格式边界**

使用 `z.strictObject` 和 `z.discriminatedUnion` 覆盖当前全部字段；数组 ID 用 `superRefine` 检查唯一性，区域 outline 调用 `validatePolygon`，`referenceImage.dataUrl` 限制 `^data:image/(png|jpeg);base64,`。schema 不包含生成几何、命令历史、查看器快照或资产库版本。

```ts
export function parseProject(text: string): ParkProject {
  let value: unknown;
  try { value = JSON.parse(text); } catch { throw new Error('项目文件不是有效 JSON'); }
  const result = parkProjectSchema.safeParse(value);
  if (!result.success) {
    if (isRecord(value) && value.format === 'park-project' && value.version !== 1)
      throw new Error('不支持的项目格式版本');
    throw new Error(`项目字段不完整：${result.error.issues[0]?.message ?? '未知字段'}`);
  }
  return result.data;
}
export const serializeProject = (project: ParkProject) => JSON.stringify(project, null, 2);
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
```

- [ ] **Step 3: 实现打开、下载和全量重算**

打开文件先 parse，成功后替换 store、清空撤销栈与 ArtifactCache、终止旧 Worker 任务，再按当前生成器重算所有区域/道路/资产；失败保持当前项目不变并显示错误。`captureInitialCamera()` 调用 `viewportRuntime.getCameraPose()`，只在位姿不同的时候提交一条 `set-camera` 命令。显式保存先执行它，再重新读取 store 中最新的 project 并下载 `${安全文件名}.park.json`，不得继续使用捕获前的旧引用；Task 10 接入后还必须在下载前 `await recoveryService.flush()`。Blob URL 在点击后 revoke。保存/打开结果必须在状态栏可见。

“文件”菜单提供真实可用的“新建、打开项目、保存项目、另存为”。“保存项目”直接使用当前安全项目名；“另存为”用 `window.prompt('另存为文件名', project.name)` 获取新名称，取消不写文件也不修改项目，确认后仅影响本次下载文件名。`downloadProject(project, fileName = project.name)` 统一清理路径分隔符、控制字符和首尾空白，并保证 `.park.json` 后缀；E2E 分别等待两次 download 并断言建议文件名。`useKeyboardShortcuts` 在输入焦点 guard 之前处理 Ctrl/Cmd+S：阻止浏览器默认保存页并调用同一个异步保存动作，重复按键在保存进行中不并发下载；E2E 在项目名称输入框聚焦时按 Ctrl+S，仍只得到一次项目下载且不触发浏览器对话框。

- [ ] **Step 4: 浏览器证明保存后可继续编辑**

完整建立花坛、十字路口、香樟和底图，下载项目；刷新新建空项目后上传该文件；等待所有生成状态 ready，断言数量、seed、变换、底图 Data URL、图层和相机一致。再拖动花坛顶点并保存，证明不是只读还原。损坏文件测试后当前项目 ID 不变。

```bash
npm run test:unit -- tests/unit/projectFile.test.ts && npm run test:e2e -- tests/e2e/project-file.spec.ts && npm run typecheck
```

---

### Task 10: IndexedDB 原子恢复点与显式文件保护

**Files:**
- Create: `park-editor/src/persistence/recoveryDb.ts`
- Create: `park-editor/src/persistence/recoveryService.ts`
- Create: `park-editor/src/ui/RecoveryDialog.tsx`
- Modify: `park-editor/src/state/editorStore.ts`
- Modify: `park-editor/src/ui/TopBar.tsx`
- Test: `park-editor/tests/e2e/recovery.spec.ts`

**Interfaces:**
- Consumes: `parseProject`、完整设计源、项目修订号。
- Produces: `RecoveryService.schedule(project, revision)`、`flush()`、`readLatest(projectId?)`、`discard(projectId)`。

- [ ] **Step 1: 写恢复时序的失败测试**

Playwright 覆盖三条实际时序：
1. 完整命令后等待 400ms 防抖和事务完成，刷新，出现恢复对话框，选择“恢复”得到新修订。
2. rev1 完整写入后触发 rev2，但在 400ms 内刷新，只能看到 rev1，不能出现半份 rev2。
3. 已显式下载 `.park.json` 后触发自动保存，读取下载文件内容保持不变；恢复/忽略均不写文件。

- [ ] **Step 2: 实现 IndexedDB 原子记录**

数据库 `park-editor-recovery` version 1，object store `records` 以项目 ID 为键。记录为 `{project, revision, savedAt, formatVersion:1}`。每次写完整新记录，在 `transaction.oncomplete` 后才更新内存 latest；`onerror/onabort` 保留上一份并显示失败。

```ts
export async function writeRecovery(record: RecoveryRecord): Promise<void> {
  const db = await openRecoveryDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction('records', 'readwrite');
    tx.objectStore('records').put(record, record.project.id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('自动保存失败'));
    tx.onabort = () => reject(tx.error ?? new Error('自动保存事务已中止'));
  });
}
```

- [ ] **Step 3: 实现串行防抖、flush 和启动选择**

`RecoveryService` 保存 pending 最新快照，`writeChain` 串行执行；schedule 清除旧 timer，400ms 后 flush。显式保存和导出必须 `await recoveryService.flush()`。`readLatest(projectId)` 只读指定项目；启动时调用无参 `readLatest()`，用只读 cursor 遍历 records 并按 `savedAt` 取最新完整记录，因此刷新后即使新默认项目 ID 不同也能发现上一份恢复点。浏览器按项目 ID 持久记录最近显式保存时间；打开外部文件用 `File.lastModified` 作为比较时间。发现恢复记录时展示其项目名、恢复时间和“恢复/忽略”，无法可靠比较时也由用户选择；恢复使用该记录自己的项目 ID，忽略只删除该记录，不改文件。不要在 `beforeunload`/`pagehide` 中强制 flush 或写恢复点：延迟窗口内刷新必须自然保留上一完整事务，才能满足回退语义。

- [ ] **Step 4: 验证失败可见与事务完整性**

测试模拟 `put` 抛错和事务 abort，上一份恢复点仍可读取，状态栏显示失败。所有对话框按钮支持键盘焦点，Esc 不代替用户选择。

```bash
npm run test:e2e -- tests/e2e/recovery.spec.ts && npm run typecheck
```

---

### Task 11: 版本化快照、二进制布局与往返校验

**Files:**
- Create: `park-editor/src/snapshot/manifest.ts`
- Create: `park-editor/src/snapshot/snapshotBuilder.ts`
- Modify: `park-editor/src/generation/artifactCache.ts`
- Modify: `park-editor/package.json`
- Test: `park-editor/tests/unit/snapshot.test.ts`

**Interfaces:**
- Consumes: `ArtifactCache.entries()`、项目环境/图层/相机、GeometryData 和实例矩阵。
- Produces: `buildSnapshot(project, cache): SnapshotFiles`、`parseManifest(value): ViewerManifest`、二进制读取器。

- [ ] **Step 1: 写确定性布局与完整性失败测试**

```ts
const first = buildSnapshot(project, cache);
const second = buildSnapshot(project, cache);
expect(first.manifest).toEqual(second.manifest);
for (const [name, data] of Object.entries(first.files)) expect(data).toEqual(second.files[name]);
const manifest = parseManifest(JSON.parse(first.manifest));
for (const geometry of manifest.geometries) {
  for (const attribute of Object.values(geometry.attributes)) {
    expect(first.files[attribute.file].byteLength).toBe(attribute.count * attribute.itemSize * attribute.bytesPerElement);
  }
}
expect(first.manifest).not.toContain('referenceImage');
expect(first.manifest).not.toContain('assetLibraryVersion');
```

篡改 geometry 引用、二进制长度、format version、实例 stride 时必须明确报错。

- [ ] **Step 2: 定义 manifest 与稳定二进制布局**

```ts
type ArrayType = 'Float32Array' | 'Uint16Array' | 'Uint32Array';
interface BinaryAttribute {
  file: string; arrayType: ArrayType; bytesPerElement: 2 | 4; itemSize: number; count: number;
}
interface ViewerManifest {
  format: 'park-viewer'; version: 1; endian: 'little';
  name: string;
  site: { width: number; depth: number };
  environment: { preset: 'sunny-morning'; sunAzimuth: number; sunElevation: number };
  ground: { preset: 'maintained-lawn'; seed: number };
  camera: { position: [number, number, number]; target: [number, number, number] };
  layers: Array<{ id: string; name: string; visible: boolean }>;
  geometries: Array<{ id: string; role: string; assetId?: string; preset?: string; level?: string;
    attributes: Record<string, BinaryAttribute>;
    index?: { file: string; arrayType: 'Uint32Array'; bytesPerElement: 4; count: number };
    groups: GeometryData['groups']; bounds: GeometryData['bounds'] }>;
  batches: Array<{ id: string; geometryId: string; layerId: string;
    material: { id: string; role: string; assetId?: string; preset?: string; level?: string };
    instances?: { file: string; arrayType: 'Float32Array'; bytesPerElement: 4; count: number; stride: 16 } }>;
}
```

按 geometry ID、attribute 名、batch ID 排序。batch ID 固定为 `${owner.kind}:${owner.id}/${artifact.id}`，不同 owner 即使引用相同 morph artifact 也各有独立实例 batch，不得合并矩阵。position/normal/uv/custom attributes 保持原 TypedArray；每个条目从 `array.constructor.name` 写 `arrayType`，从 `array.BYTES_PER_ELEMENT` 写 `bytesPerElement` 并断言它与声明类型一致。索引统一 Uint32。相同 artifact ID 的共享几何只写一份，每个 batch 单独写实例矩阵。无实例的土壤/路面/边缘几何在 Worker 中就是世界坐标，batch 使用单位矩阵；独立树与派生植物使用实例矩阵。阶段 1 只写实际使用的香樟 high 与草本 mid，不伪造未生成的 LOD。快照测试必须包含两个引用同一 plant artifact ID、矩阵不同的花坛 owner，断言只有一份 geometry、两个 batch 且矩阵互不覆盖。

- [ ] **Step 3: 实现 loader 纯数据反序列化**

`readGeometry(manifest, id, files)` 用 `{Float32Array, Uint16Array, Uint32Array}` 白名单按 `arrayType` 构造数组，按声明 `count * itemSize * bytesPerElement` 检查字节数，禁止 `Scene.toJSON()`。manifest 内文件路径只使用 `geometries/<encoded-id>/<attribute>.bin` 与 `instances/<encoded-batch-id>.bin`；ZIP 时统一加 `public/snapshot/` 前缀，查看器运行时以 `${import.meta.env.BASE_URL}snapshot/` 为唯一快照根路径。loader 拒绝 `..`、反斜杠、绝对 URL 和协议。缓存 entries 必须含 owner、sourceRevision 和 artifacts，导出只读最近成功且与当前项目一致的数据。

- [ ] **Step 4: 运行快照单元测试**

```bash
npm run test:unit -- tests/unit/snapshot.test.ts && npm run typecheck
```

记录 manifest 示例到 `docs/acceptance/stage1/snapshot-manifest.json`，不得包含底图或编辑器状态。

---

### Task 12: 独立查看器模板与 ZIP 源码项目导出

**Files:**
- Create: `park-editor/viewer-template/package.json`
- Create: `park-editor/viewer-template/package-lock.json`
- Create: `park-editor/viewer-template/index.html`
- Create: `park-editor/viewer-template/vite.config.ts`
- Create: `park-editor/viewer-template/tsconfig.json`
- Create: `park-editor/viewer-template/src/main.ts`
- Create: `park-editor/viewer-template/src/viewer.ts`
- Create: `park-editor/viewer-template/src/snapshotLoader.ts`
- Create: `park-editor/src/snapshot/viewerZip.ts`
- Create: `park-editor/src/ui/ExportButton.tsx`
- Modify: `park-editor/scripts/check-isolation.mjs`
- Test: `park-editor/tests/unit/viewerZip.test.ts`
- Test: `park-editor/tests/e2e/viewer-export.spec.ts`

**Interfaces:**
- Consumes: `buildSnapshot`、`materialRegistry`、`projectBase`、`RecoveryService.flush`。
- Produces: `buildViewerZip(project, cache): Promise<Uint8Array>`、`assertExportReady()`、独立查看器加载和视图复位。

- [ ] **Step 1: 创建独立 Vanilla TS 查看器模板并生成自己的锁文件**

模板只依赖 `three`、`vite`、`typescript`、`@types/three`，不使用 React、Worker 或编辑器 store。先写最小 `package.json` 为 `{ "version": "1.0.0" }`，再执行下列命令补齐固定字段。`tsconfig.json` 使用 `target/module: ESNext`、`moduleResolution: Bundler`、`lib: [ES2022,DOM,DOM.Iterable]`、`types: ["vite/client"]`、`strict/noEmit: true`、`include: ["src"]`。`src/viewer.ts` 提供相机 OrbitControls、图层 checkbox、复位按钮、错误显示。`snapshotLoader` 以 `${import.meta.env.BASE_URL}snapshot/manifest.json` 为 manifest URL，二进制相对同一快照根路径加载，按 Task 11 schema 校验并创建 InstancedMesh/Mesh。快照缺失或版本不支持时显示错误，不渲染残缺场景。

```bash
cd /d/3D-editor/park-editor/viewer-template
npm pkg set name="park-viewer" private=true type="module"
npm pkg set scripts.dev="vite" scripts.typecheck="tsc --noEmit" scripts.build="tsc --noEmit && vite build" scripts.preview="vite preview"
npm pkg set dependencies.three="$(node -p "require('../package.json').dependencies.three")"
npm pkg set devDependencies.typescript="$(node -p "require('../package.json').devDependencies.typescript")"
npm pkg set devDependencies.vite="$(node -p "require('../package.json').devDependencies.vite")"
npm pkg set devDependencies.@types/three="$(node -p "require('../package.json').devDependencies['@types/three']")"
npm install --package-lock-only
```

`vite.config.ts` 使用默认相对 base 配置 `base:'./'`；模板 manifest 的 Three.js 与 @types/three 版本必须和编辑器 `package.json` 完全一致，测试直接比较这两个字段，不靠“最近版本”隐式对齐。把 `viewer-template` 加入 `check-isolation.mjs` 的扫描 roots，模板与 raw 源码同样禁止旧区静态/动态 import、绝对路径和 URL 引用。

- [ ] **Step 2: 写 ZIP 内容和导出暂停失败测试**

```ts
const files = unzipSync(await buildViewerZip(project, cache));
for (const required of ['package.json', 'package-lock.json', 'src/main.ts', 'src/viewer.ts',
  'public/snapshot/manifest.json', 'index.html', 'vite.config.ts']) expect(files[required]).toBeDefined();
const allSource = Object.entries(files).filter(([name]) => /\.(ts|json|html)$/.test(name))
  .map(([, bytes]) => new TextDecoder().decode(bytes)).join('\n');
expect(allSource).not.toContain('generation.worker');
expect(allSource).not.toContain('createFlowerbed');
expect(allSource).not.toContain(project.referenceImage?.dataUrl ?? '__no_reference__');
expect(allSource).not.toMatch(/\.\.\/\.\.\/src|D:\\3D-editor/);
```

有 pending、failed 或 stale generation 时 `assertExportReady` 抛出具体 owner 和原因，导出按钮暂停且不产生 ZIP。

- [ ] **Step 3: 实现 fflate 导出与实际材质源码打包**

```bash
cd /d/3D-editor && npm install fflate@0.8.3 --prefix park-editor
```

用 Vite `import.meta.glob('../../viewer-template/**/*', { query:'?raw', import:'default', eager:true })` 收集模板源文件，条目过滤掉 `node_modules/`、`dist/`、`public/` 与测试产物。模板源码放 ZIP 根目录，快照统一放 `public/snapshot/`。

实际材质与底座 raw source 用显式 import 清单打包到对应路径，缺任一项即构建失败：

```text
src/assets/materialRegistry.ts
src/assets/materialClock.ts
src/assets/types.ts
src/runtime/projectBase.ts
src/runtime/threeResources.ts
src/assets/legacy/materials/facilityGlsl.ts
src/assets/legacy/tree/treeFadeDither.ts
src/assets/legacy/tree/herb/herbShapeProfile.ts
src/assets/legacy/tree/miscanthus/miscanthusMaterials.ts
src/assets/legacy/tree/miscanthus/miscanthusShapeProfile.ts
src/assets/legacy/tree/miscanthus/materialDomains.ts
src/assets/legacy/tree/zephyranthes/zephyranthesMaterials.ts
src/assets/legacy/tree/zephyranthes/zephyranthesShapeProfile.ts
src/assets/legacy/tree/zephyranthes/materialDomains.ts
src/assets/legacy/tree/camphor/camphorMaterials.ts
```

这些 import 的源文件路径与 ZIP 内目录一一对应；`viewer-template/src` 代码从 `./assets/...`、`./runtime/...` 引用它们。不得打入任何 `*Geometry.ts`、geometryRegistry、生成器、Worker、设计源、ArtifactCache、React store 或底图。隔离扫描额外断言 raw 清单的传递 import 均能在 ZIP 内或 npm 包中解析。

`buildViewerZip` 的顺序固定为：`captureInitialCamera()` → `await recoveryService.flush()` → `assertExportReady()` → 从接受后的最新 store/cache 调 `buildSnapshot`。这样 manifest 的初始相机就是导出时视口。fflate `zipSync(files, { level: 6 })` 输出单个 `${项目名}-viewer.zip`，manifest 与二进制沿用稳定顺序。

- [ ] **Step 4: 在第二个空目录独立安装、构建和运行**

Playwright 下载 ZIP，用 fflate 解压到 `mkdtemp` 空目录，在测试进程用 `execFile` 顺序执行 `npm ci`、`npm run typecheck`、`npm run build`。随后用 Node 在 127.0.0.1 的临时端口 0 获取空闲端口，并直接启动本次查看器的 Vite Node 入口，不经过 npm 子进程链：

```ts
const port = await getFreePort();
const server = spawn(process.execPath, [
  path.join(viewerDir, 'node_modules', 'vite', 'bin', 'vite.js'),
  '--host', '127.0.0.1', '--port', String(port), '--strictPort',
], { cwd: viewerDir, stdio: 'pipe' });
try {
  await waitForHttp(`http://127.0.0.1:${port}/`);
  await page.goto(`http://127.0.0.1:${port}/?freezeTime=0`);
  await expect(page.locator('[data-viewer-ready="true"]')).toBeVisible();
  await expect(page.locator('canvas')).toBeVisible();
} finally {
  if (server.exitCode === null) {
    server.kill();
    await once(server, 'exit');
  }
}
```

测试等待 `data-viewer-ready=true`，对照编辑器同机位、同 seed、同时间的 canvas 截图；检查项目底座、天空、光照、材质、图层和初始相机，点击图层显隐与“复位视图”。`getFreePort` 用 `net.createServer().listen(0,'127.0.0.1')` 实现；只 kill 本测试保存的 PID，不扫描端口、不停止已有服务，临时目录也只删除本次 `mkdtemp` 返回值。

- [ ] **Step 5: 运行导出验收**

```bash
npm run test:unit -- tests/unit/viewerZip.test.ts && npm run test:e2e -- tests/e2e/viewer-export.spec.ts && npm run typecheck && npm run check:isolation
```

保存 `editor-view.png`、`viewer-view.png`、`viewer-layers.png` 与独立安装/构建日志；记录视觉差异，人工判读为主，像素差仅辅助。

---

### Task 13: 阶段 1 全链路、局部性能与双区隔离收口

**Files:**
- Create: `park-editor/scripts/verify-isolation.mjs`
- Create: `park-editor/tests/e2e/stage1-golden-path.spec.ts`
- Create: `park-editor/tests/e2e/local-regeneration.spec.ts`
- Create: `park-editor/docs/acceptance/stage1/README.md`
- Modify: `park-editor/package.json`

**Interfaces:**
- Consumes: 阶段 0 和本计划全部公开接口。
- Produces: `npm run verify:isolation`、阶段 1 证据集和未验收项清单。

- [ ] **Step 1: 写完整黄金路径浏览器测试**

按用户顺序一次完成：空白默认底座 → 导入底图 → 描摹花坛 → 选择自然混植 → 调密度 → 编辑顶点 → 画两条交叉园路 → 放香樟并移动/旋转/缩放 → 撤销/重做 → 图层开关 → 保存 `.park.json` → 刷新触发恢复 → 打开保存文件继续编辑 → 导出查看器 ZIP。每步断言状态栏、选中对象、生成 ready 和控制台零错误；在此前阶段已交付的菜单、快捷键和抽屉测试必须继续通过。

- [ ] **Step 2: 验证可见反馈、局部重算和资源释放**

开发诊断只在 `import.meta.env.DEV` 暴露，记录 `feedbackMs`、每轮生成 `elapsedMs`、`renderer.info.memory`、当前任务数。连续 30 次顶点编辑测量：
- 操作后状态/预览可见反馈 `<100ms`；
- 局部重算 p95 目标 `<2000ms`，报告真实 p50/p95/max；
- 无关资产 geometry UUID 和 seed 不变；
- 20 轮替换后 geometry/texture 数量不持续无界增长；
- 过期任务不会覆盖撤销后的状态。

本任务不运行也不宣称阶段 2 的 2 万/10 万实例双档性能；这些项目写入“未验收，归阶段 2”。

- [ ] **Step 3: 留近中远视觉与交互证据**

固定 seed、机位、环境、`uTime=0`，保存：
`overview-near.png`、`overview-mid.png`、`overview-far.png`、`junction-detail.png`、`flowerbed-detail.png`、`tree-detail.png`。人工判读轮廓实体、道路连接、植物落地、香樟尺度、材质与阴影；检查控制台错误、WebGL shader error、视图复位、底图不进入查看器。

- [ ] **Step 4: 实现临时排除旧区的独立实测**

`verify-isolation.mjs` 用 `fs.mkdtemp` 创建两个临时目录，只复制 `park-editor/`，排除 node_modules、dist、test-results 和 acceptance 截图；不得移动或删除旧区。第一目录执行：

```bash
npm ci
npm run typecheck
npm run test:unit
npm run build
npm run check:isolation
npm run test:e2e
```

由隔离后的编辑器导出 ZIP，再解压到第二空目录执行查看器 `npm ci`、typecheck、build、启动和同机位浏览器验收。脚本记录绝对命令、exit code 和日志；finally 仅清理自己启动的服务与两个临时目录。

- [ ] **Step 5: 运行全部质量门并写验收记录**

```bash
cd /d/3D-editor/park-editor
npm run test:unit
npm run test:e2e
npm run typecheck
npm run check:isolation
npm run build
npm run verify:isolation
```

`docs/acceptance/stage1/README.md` 逐项链接测试输出、截图、局部重算数据、保存恢复证据、查看器独立日志和隔离实测。任何失败保持未完成，不以旧测试数量或历史记录替代。最后向用户报告阶段 1 实际结果；阶段 2 计划仍需用户确认后另行编写，不自动开始。

