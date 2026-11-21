# Task 5a 验收证据：萱草＋麦冬资产迁移接线（计划 Task 5 资产迁移段）

日期：2026-11-21。工作目录 `D:/3D-editor/.worktrees/park-editor-rebuild/park-editor`。
范围＝计划 Task 5 的资产迁移段（重门③归 Task 5 任务边界，由编排器执行）：
复制迁移 `asset_herb_hemerocallis`＋`asset_herb_ophiopogon`（每属
Geometry/Materials/ShapeProfile＋materialDomains 四文件），按 Task 3 模式接线
geometryRegistry/catalog（三档 LOD 能力沿家族既有、适配签名透传 level/preset
不烧死单档），来源与许可记 `asset-migration.md`，定向测试
`tests/unit/assetMigration2.test.ts` 覆盖 Worker 三档构建零错。

## TDD 红→绿

**Step 1 红**（先写 `tests/unit/assetMigration2.test.ts` 再实现）：

```
$ npx vitest run tests/unit/assetMigration2.test.ts
FAIL tests/unit/assetMigration2.test.ts
Error: Cannot find module '../../src/assets/legacy/tree/hemerocallis/materialDomains'
Test Files  1 failed (1)   Tests  no tests
```

**Step 2-3 实现**（见下方变更清单），**绿灯**：

```
$ npx vitest run tests/unit/assetMigration2.test.ts
Test Files  1 passed (1)    Tests  6 passed (6)    Duration  780ms
```

六条用例：catalog 全三档声明＋resolveAssetLevels 缺省/部分档；注册表两预设
三档互异且密度随档位下降；materialDomains 单源（几何再导出与 materialDomains
恒等＋冻结值字面锁定）；Worker 两属×双预设缺省 levels 三档 lods 单 artifact
零错（id 无 level 标量、单位实例矩阵、seed 重放逐位恒等）；显式部分档只返回
所请求档；未知预设显式报错（`资产 asset_herb_hemerocallis 不支持预设 blossom`）。

## 变更清单（git diff --stat 实测）

```
 park-editor/src/assets/catalog.ts                                 |  7 ++-
 .../legacy/tree/hemerocallis/hemerocallisGeometry.ts              | 54 ++++-----
 .../legacy/tree/hemerocallis/hemerocallisMaterials.ts             | 12 ++--
 .../legacy/tree/ophiopogon/ophiopogonGeometry.ts                  | 31 +++-----
 .../legacy/tree/ophiopogon/ophiopogonMaterials.ts                 | 17 ++---
 park-editor/src/snapshot/viewerZip.ts                             | 12 +++-
 park-editor/tests/unit/assetCatalog.test.ts                       | 12 +++-
 新增：legacy/tree/hemerocallis/materialDomains.ts、
       legacy/tree/ophiopogon/materialDomains.ts、
       tests/unit/assetMigration2.test.ts
 7 files changed, 60 insertions(+), 85 deletions(-)
```

- **本体三文件非本任务新复制**：批次四（commit 06d216c，N028 全量分批迁移）
  已入库并接线 geometryRegistry/materialRegistry/catalog/viewerZip；本会话
  diff 实测旧区源与迁移件仅 `ProceduralLevel` import 路径一行差异/文件。
- **第四文件**：常量自 Geometry 冻结接口下沉 materialDomains.ts（阶段 1
  miscanthus/zephyranthes 同型），Geometry/Materials 改 import 并保留再导出，
  冻结名与消费面零改动。
- **catalog**：两属条目增 `levels: ['high','mid','low']`（Task 3 模式——家族
  工厂 `lodPlanFor(level)` 既有三档能力点亮；`level: 'mid'` 落于可用档内）。
- **assetCatalog.test.ts 钉面更新**：全三档声明集合由基准三资产扩为＋两属
  （钉的是目录现状枚举，非不变量；注释标注 Task 5a 来源）。
- **viewerZip**：增列两属 materialDomains raw 两条（材质闭包新解析面）；
  两属 Geometry 条目保留（2026-11-19 成文例外，非本任务回收面）。

## 三档真值带（slot-0，双预设，探针实测后即删探针文件）

| 资产/预设 | high | mid | low | 旧区对照 |
| --- | ---: | ---: | ---: | --- |
| 萱草 default | 1470 | 574 | 256 | 旧区记档带逐位一致 |
| 萱草 foliage | 126 | 70 | 28 | 旧区记档带逐位一致 |
| 麦冬 default | 400 | 300 | 152 | high=旧区 meta triangleCount |
| 麦冬 foliage | 160 | 80 | 32 | 葶系统关断降密同构 |

## 完成定义核验（本任务口径）

| 命令 | 退出码 | 结果 |
| --- | ---: | --- |
| `npx vitest run tests/unit/assetMigration2.test.ts`（定向） | 0 | 6/6 |
| `npm --prefix .../park-editor run typecheck` | 0 | 无诊断（exit code 单独实测） |
| 受影响 unit：assetCatalog＋herbAssets＋viewerZip＋workerClient＋assetMigration2 | 0 | 5 文件 45/45 |

迭代轮次：1 轮修复（测试辅助函数 preset 形参收窄导致非法预设用例编译错
TS2345——形参放宽为 string，窄化归 AssetInstance 契约面；修复后 typecheck
exit 0）。过程无跳过用例、无 todo/only。

## 未验证项（如实记档）

- 全量 unit／e2e／build／lint／check:isolation：归 Task 5 任务边界重门③，
  由编排器统一执行——本任务未跑，不代声明。
- 性能/e2e 视觉（卡片放置、formal-bed 差分）：归 Task 5 其余段（T5b+）。
- 旧区 `three` 0.186 与新区 0.187 的版本差异适配面：阶段 1 已记档实测，
  本任务未新增依赖（package.json 零改动）。
