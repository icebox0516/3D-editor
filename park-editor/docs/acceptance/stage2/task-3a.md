# Task 3a 验收证据：LOD 契约与缓存段（domain lods / artifactCache 合并失效 / registry 三档 / worker levels）

> 范围＝计划 Task 3 的 LOD 契约与缓存段（2026-11-20 终审裁定 1＋二轮裁定 3）。
> 分块实例池／基准配方／性能冒烟／查看器 v2（Task 3 Steps 4–7 的 chunkGrid、instancedPool、benchmarkRecipe、perf-benchmark、snapshotLoader v2）归 Task 3 其余切片，不在本文件。
> 计划依据：`docs/superpowers/plans/2026-11-19-park-editor-stage2-full-generation.md`「Task 3: 分块实例化、LOD、基准场景脚手架与双档冒烟」节（文件头部 2026-11-20 三轮裁定块为最新效力；计划文件只读未改）。

## 裁定落位（2026-11-20 两轮裁定逐条）

| 裁定 | 落位 |
| --- | --- |
| LOD 命名全链统一 `level` 族（禁旧式双词命名） | 全仓 `grep -rn "lodLevel" src tests viewer-template` 零命中（含 docs）；标量 `level: ProceduralLevel` 沿阶段 1 契约仅存于材质描述符（`materialRegistry.ts` 描述符 `level?`）与资产目录声明面（`catalog.ts` 条目 `level`） |
| 多档 LOD＝同一设计对象的不同表现（单 Artifact/单缓存条目/单实例源，`lods` 按档几何表） | `domain/generation.ts` `GeneratedArtifact.lods?: Partial<Record<ProceduralLevel, GeometryData>>`；`GeneratedArtifact.level` 标量删除；`geometryRegistry.buildAssetLods(request, levels)` 产出 id 不含档位的多档单 Artifact |
| 仅资产实例类 artifact 用 `lods`；表面/构造类维持单 `geometry` | 类型面 `geometry?`/`lods?` 互斥＋`SingleGeometryArtifact` 窄化类型；花坛 soil/border、道路 paving/curb 维持单几何（`generateRoadNetwork` 返回类型窄化） |
| Worker 请求 `levels?: ProceduralLevel[]`（缺省＝全三档，单次执行返回所请求各档） | `GenerateRequest` asset 变体扩 `levels?`；`generation.worker.ts` `generateAssetArtifacts(asset, levels)` 经 `resolveAssetLevels` 解析后单次构建全部所请求档 |
| 同 Owner 同修订号（N022）部分档合并保留有效档 | `artifactCache.ts` `accept()`：`previous.sourceRevision === success.sourceRevision` 时 `mergeLeveledSuccess`——同 artifact id 的 lods 表按档合并（新档覆盖同档、其余档原对象保留）、非 lods artifact 同修订整体替换、缓存缺失 id 追加 |
| 修订号变化旧版本档位全部失效禁混版 | 修订号不同→整体替换（旧档零残留，测试断言旧 high/mid 均 undefined） |
| 缓存内缺失档可再请求补齐 | 同修订号多次部分档更新累积成全档（测试三次单档请求→三档齐） |
| 按资产声明可用档位、缺档就近向较高质量档回退不报错 | `catalog.ts` `AssetCatalogEntry.levels?`（缺省＝单档 `[level]`）＋`availableLevelsOf`＋`resolveAssetLevels`（请求缺省全三档；每个请求档回退到「质量不低于请求档的可用档中最接近者」，请求档高于全部可用档时取可用档最高档；去重按请求序返回） |
| 不要求迁移资产全部补齐三档 | 仅基准三资产声明 `levels: ['high','mid','low']`（香樟补 mid/low、芒草/葱莲补 low——同一构建器按 level 参数，工厂能力＝旧区 levels 全量）；其余 89 条目缺省单档，`assetCatalog.test.ts` 逐条目锁定 |
| `lods` 只记实含档位、缺失不冒充 | `buildAssetLods` 只按传入 levels 寻址记录；花坛散布当前实含 mid 档（`flowerbed.ts` 注释记档，分块多档接线归 Task 3 Step 4） |

## 实现清单

| 文件 | 动作 | 说明 |
| --- | --- | --- |
| `src/assets/types.ts` | 修改 | `PROCEDURAL_LEVEL_ORDER` 档位质量序单一序源（高→低） |
| `src/domain/generation.ts` | 修改 | `GeneratedArtifact` 多档 `lods`＋删 `level` 标量＋`SingleGeometryArtifact`；`highestAvailableLevel`/`renderGeometryOf`（就近向较高质量档回退）；asset 请求变体扩 `levels?: ProceduralLevel[]` |
| `src/assets/catalog.ts` | 修改 | 条目 `levels?` 声明面＋基准三资产补全三档；`availableLevelsOf`/`resolveAssetLevels` 导出 |
| `src/assets/geometryRegistry.ts` | 修改 | `buildAssetLods(request, levels)` 多档单 Artifact（id＝`plant:asset:preset:seed` 无档位）；`buildWithDefinition`/`buildAssetGeometry` 返回窄化单几何且不再产出 `level` 字段 |
| `src/generation/generation.worker.ts` | 修改 | asset 操作消费 `request.levels`（缺省全三档→按声明档回退去重）→ `buildAssetLods` 单次返回所请求各档 |
| `src/generation/artifactCache.ts` | 修改 | `accept()` 同修订合并/修订变化整体失效（见上表） |
| `src/generation/workerClient.ts` | 修改 | `collectTransferables` 覆盖 lods 逐档 buffer（单几何/lods 互斥分支） |
| `src/generation/flowerbed.ts` | 修改 | 植物实例 artifact 改 `buildAssetLods([PLANT_LEVEL])`（lods 承载 mid 档）；分组键去档位 |
| `src/generation/roadNetwork.ts` | 修改 | 返回类型窄化 `SingleGeometryArtifact[]`（表面/构造类维持单几何的类型面表达） |
| `src/runtime/sceneReconciler.ts` | 修改 | 渲染几何经 `renderGeometryOf`（多档取最高实含档）；材质描述符 `level`＝实际渲染档（花坛 mid/独立资产 high 行为不变） |
| `src/snapshot/snapshotBuilder.ts` | 修改 | v1 快照几何/材质记录经同一档位选择（v2 按档几何归 Task 3 Step 7） |

## 测试证据（TDD 红→绿）

### 新增测试（并入既有文件）

- `tests/unit/artifactCache.test.ts`：同修订部分档合并保留有效档／修订号变化旧档全失效禁混版／缺失档多次请求补齐／非 lods artifact 同修订整体替换＋缺失 id 追加。
- `tests/unit/workerClient.test.ts`：缺省 levels 多档 lods 单 artifact（id 无档位、无 level 标量、三档几何互异且密度随档单调降）＋未知资产失败／显式 `['low']` 只返回所请求档／单档声明资产缺省回退去重不报错；`collectTransferables` 扩 lods 逐档 buffer 去重。
- `tests/unit/camphorAsset.test.ts`：catalog 声明全三档且 `level ∈ levels`；`buildAssetLods` 三档互异＋档位越低顶点越少＋单档请求同档同值（确定性）。
- `tests/unit/herbAssets.test.ts`：芒草/葱莲补 low 后声明全三档＋三档互异。
- `tests/unit/assetCatalog.test.ts`：全条目可用档缺省＝`[level]`、`level ∈ levels`、序高→低不重复；基准三资产全三档其余单档；`resolveAssetLevels` 缺省/部分/回退去重。

### 红灯（实现前）

```
npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run test:unit -- \
  tests/unit/artifactCache.test.ts tests/unit/workerClient.test.ts \
  tests/unit/camphorAsset.test.ts tests/unit/herbAssets.test.ts tests/unit/assetCatalog.test.ts
→ Test Files 5 failed (5) / Tests 13 failed | 32 passed (45)
```

失败原因均为新契约缺失：合并丢失旧档（wholesale replace）、Worker 返回无 `lods`（`[]` ≠ `['high','low','mid']` 且 `'level' in artifact` 为 true）、`buildAssetLods`/`availableLevelsOf`/`resolveAssetLevels` 未导出（TypeError）。

### 绿灯（实现后，同命令）

```
→ Test Files 5 passed (5) / Tests 45 passed (45)
```

### 全量 unit

```
npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run test:unit
→ Test Files 25 passed (25) / Tests 252 passed (252)
```

### typecheck

```
npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run typecheck
→ exit 0（零错误；含 tests/e2e 规格的类型面）
```

### 命名红线

```
grep -rn "lodLevel" park-editor/src park-editor/tests park-editor/viewer-template park-editor/docs
→ 零命中（exit 1）
```

## 修复记录

- `resolveAssetLevels` 首版以 `.find` 取「质量不低于请求档」的候选，误取第一个（最高质量档）导致缺省请求坍缩为单档（定向测试红灯捕获）；改为取满足条件的最后一个候选（＝最接近请求档的可用高档），红灯转绿。

## 边界记档（非本切片义务，归 Task 3 其余步骤）

- 快照仍为 v1 单几何：多档 artifact 取最高实含档写入；v2 分块/按档几何/查看器加载（Step 7）未实现。衍生接缝：同资产同 preset/seed 的不同 owner 若请求档集不同，v1 快照按 artifact id 去重会共用首个 owner 的档（当前生成链请求恒为声明全档，不触发）。
- `sceneReconciler` 渲染多档取最高实含档（距离切档/滞后带归 Step 4 InstancedPool）；花坛散布未走分块（Step 4）。
- `generationController` 尚不发 `levels` 字段（资产 owner 全档缺省请求已覆盖当前需求；按需部分档补齐请求的编排归 Step 4 接线）。
- 性能实测（Step 6 重门）未执行——归 Task 3 冒烟切片。
