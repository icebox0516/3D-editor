# Stage 2 Task 5a 资产迁移记录（萱草＋麦冬）

记录日期：2026-11-21。本记录覆盖计划 Task 5 资产迁移段在阶段 2 的实际执行面：
萱草 `asset_herb_hemerocallis` 与麦冬 `asset_herb_ophiopogon` 的薄适配接线
（Task 3 模式）与迁移第四文件落地。未复制 Stage（DEV 出图面）、旧注册表、
旧资产聚合类型或旧测试。

## 来源与许可证

- 来源：同一仓库旧区 `src/runtime/procedural/tree/hemerocallis/` 与
  `src/runtime/procedural/tree/ophiopogon/`（Geometry/Materials/ShapeProfile
  三文件本体；两属共享依赖 `herb/herbShapeProfile`、`shared/` 四件、
  `treeFadeDither`、`materials/facilityGlsl` 已先期在 `legacy/` 就位）。
- 本体复制时点：两属三文件本体并非本任务新复制——已随 N028 全量分批迁移的
  草本地被批（第四批，commit `06d216c`「park-editor 资产迁移·草本地被」）入库。
  本任务实测核验：旧区源文件与新区迁移件除 `ProceduralLevel` import 路径
  （`../../../../domain/assets` → `../../../types`）外逐位一致（本会话 diff）。
- 许可证：仓库根目录未声明开源许可证；这些文件是本项目自有旧实现，按用户
  已批准的新版计划复制迁移，仅在 `park-editor/` 内使用，不作为第三方开源
  代码再分发（与 `docs/acceptance/stage1/asset-migration.md` 同一口径）。
- 依赖版本：旧区 `three` 0.186 → 新区 0.187（阶段 1 已实测适配）。

## 本任务（Task 5a）迁移面

| 项 | 内容 |
| --- | --- |
| 第四文件（每属 4 文件齐备） | 新增 `hemerocallis/materialDomains.ts`（`HEMEROCALLIS_CARD_V_DOMAINS` 四域卡组 v 域＋`HEMEROCALLIS_FLOWER_CARD_W_MID = 0.125`）与 `ophiopogon/materialDomains.ts`（`OPHIOPOGON_CARD_V_DOMAINS`——第四域＝果卡域）。常量自旧区 Geometry 冻结接口 1/2 原位下沉，单源不双写；miscanthus/zephyranthes 阶段 1 同型（`docs/acceptance/stage1/asset-migration.md` 同款记档）。 |
| Geometry 改造 | 两属 Geometry 删除本地常量定义，改 `import ... from './materialDomains'` 并再导出（冻结名与消费面零改动；`hemerocallisGeometry` 内部无其他 `HEMEROCALLIS_FLOWER_CARD_W` 裸引用，本会话 grep 实测）。 |
| Materials 改造 | 两属 Materials 的冻结常量 import 由 `./<genus>Geometry` 改 `./materialDomains`——主线程材质不再 import 几何模块（阶段 1 同型目标）。 |
| catalog 接线 | `catalog.ts` 两属条目按 Task 3 模式增 `levels: ['high', 'mid', 'low']` 声明（家族工厂既有三档能力：`lodPlanFor(level)` 全档发射；`level` 标量声明面 `mid` 落于可用档内）。 |
| geometryRegistry 接线 | 既有（批次四已接线）：`asset_herb_hemerocallis`/`asset_herb_ophiopogon` 经 `defineGeometry<HerbShapeProfile>` 注册，build 闭包 `buildX(rng, profile, level, parseHerbPreset(preset))`——level/preset 四参全透传不烧死单档，本任务未改动。 |
| viewerZip | raw 清单增列两属 `materialDomains.ts`（材质闭包改经该文件解析）；两属 `*Geometry.ts` 沿批次四既有清单保留——Geometry 入列是 2026-11-19 主代理裁定的成文例外（`tests/unit/viewerZip.test.ts` 记档），非本任务回收面。 |
| 未下沉项 | `OPHIOPOGON_FRUIT_CARD_W_MID`（旧区冻结接口 1，源码记档「零消费面」）维持几何侧原位——无材质消费面，下沉无意义。 |

## 三档构建核验（真值带）

slot-0 seed、双预设、三档实测三角形数（本会话探针，2026-11-21）：

| 资产/预设 | high | mid | low | 旧区对照 |
| --- | ---: | ---: | ---: | --- |
| 萱草 default | 1470 | 574 | 256 | 旧区 T015.2 记档带 1470/574/256——逐位一致 |
| 萱草 foliage | 126 | 70 | 28 | 旧区记档带 126/70/28——逐位一致 |
| 麦冬 default | 400 | 300 | 152 | high 400 = 旧区 meta triangleCount（b4 探针）一致 |
| 麦冬 foliage | 160 | 80 | 32 | 旧区同构（葶系统关断降密） |

## 验证口径

最终命令均在当前代码实测（详见 `docs/acceptance/stage2/task-5a.md`）：

| 命令 | 退出码 | 结果 |
| --- | ---: | --- |
| `npx vitest run tests/unit/assetMigration2.test.ts` | 0 | 6/6（Worker 三档构建零错＋catalog 声明＋materialDomains 单源）。 |
| `npx vitest run tests/unit/assetCatalog.test.ts tests/unit/herbAssets.test.ts tests/unit/viewerZip.test.ts tests/unit/workerClient.test.ts tests/unit/assetMigration2.test.ts` | 0 | 5 文件 45/45（受影响面）。 |
| `npm run typecheck` | 0 | 无诊断。 |

- 全量 unit／e2e／build／lint／check:isolation 归 Task 5 任务边界重门③执行
  （本任务为 Task 5 资产迁移段，重门由编排器在任务边界统一跑）。
