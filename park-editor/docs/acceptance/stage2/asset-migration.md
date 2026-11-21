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

---

# Stage 2 Task 8a 资产迁移记录（冬青卫矛）

记录日期：2026-11-22。本记录覆盖计划 Task 8 资产迁移段在阶段 2 的实际执行面：
冬青卫矛 `asset_shrub_euonymus`（大叶黄杨，1.1m 级致密满丛、灌木族多干丛生骨架，
中篱语义形态来源；唯一 clipped 修剪 preset＝修剪几何球包络）的薄适配接线
（Task 3 模式）与迁移第四文件落地。备选珊瑚树 viburnum 记档不迁（见下节）。

## 来源与许可证

- 来源：同一仓库旧区 `src/runtime/procedural/tree/euonymus/`（Geometry/Materials/
  ShapeProfile 三文件本体）＋灌木家族契约 `src/runtime/procedural/tree/shrub/
  shrubShapeProfile`（家族类型面零运行时）；资产入口元数据回填自旧区
  `src/runtime/procedural/assets/asset_shrub_euonymus.asset.ts`（presets 四卡
  default/clipped/aurea/albo、triangleCount 10370、levels 三档声明——本任务
  catalog 点亮即以此能力为锚）。
- 本体复制时点：三文件与家族契约并非本任务新复制——已随 N028 全量分批迁移的
  灌木批（第三批，commit `b994e78`「park-editor 资产迁移·灌木」）入库。本任务
  实测核验：旧区源文件与新区批次入库版除 `ProceduralLevel` import 路径
  （`../../../../domain/assets` → `../../../types`）外逐位一致（本会话 diff：
  euonymusGeometry/euonymusMaterials 各 2 行 import 差异、euonymusShapeProfile
  与 shrub/shrubShapeProfile 零差异）。
- 许可证：仓库根目录未声明开源许可证；这些文件是本项目自有旧实现，按用户
  已批准的新版计划复制迁移，仅在 `park-editor/` 内使用，不作为第三方开源
  代码再分发（与 `docs/acceptance/stage1/asset-migration.md` 同一口径）。
- 依赖版本：旧区 `three` 0.186 → 新区 0.187（阶段 1 已实测适配）。

## 本任务（Task 8a）迁移面

| 项 | 内容 |
| --- | --- |
| 第四文件（属内 4 文件齐备） | 新增 `euonymus/materialDomains.ts`（`EUONYMUS_CARD_V_DOMAINS` 双域卡组 v 域：leafCard [0.0, 5.95]＋bark [6.0, 6.97]——枝龄编码 v = 6.0 + ageNorm·0.97）。叶域常量自旧区 Geometry 本地常量（LEAF_UV_V_BASE/TIP）原位下沉，单源不双写；阶段 1 miscanthus/zephyranthes、Task 5a hemerocallis/ophiopogon 同型。 |
| Geometry 改造 | `euonymusGeometry.ts` 删除本地 LEAF_UV_V_BASE/TIP 字面量定义，改自 `./materialDomains` 派生，并再导出 `EUONYMUS_CARD_V_DOMAINS`（消费面 import 路径零改动）。 |
| Materials 改造 | `euonymusMaterials.ts` 增 `./materialDomains` import：皮组域基 `EUO_BARK_V_BASE` 单源派生，深度域路由阈值（`euoDepthAlpha` 的 v 域分支）与枝龄门控（`euoTwigG` smoothstep 6.42/6.58 中带）GLSL 字面量经既有 `fmt` 注入——注入值与原字面量逐字符一致（fmt(6.0)="6.0"），GLSL 输出零变化；主线程材质仍零几何模块 import。 |
| catalog 接线 | `catalog.ts` 冬青卫矛条目按 Task 3 模式增 `levels: ['high', 'mid', 'low']` 声明（旧区 meta levels 本有三档能力：lodPlanFor(level) 全档发射；`level` 标量声明面 `high` 落于可用档内）；`assetCatalog.test.ts` benchmarkIds 同步增列。 |
| geometryRegistry 接线 | 既有（灌木批已接线）：`asset_shrub_euonymus` 经 `defineGeometry<ShrubShapeProfile>` 注册，build 闭包四参全消费——preset 经 `parseEuonymusPreset` 校验后窄化为两包络（clipped 修剪球 ∥ 其余自然圆丛），level 三档透传不烧死单档，本任务未改动。 |
| viewerZip | raw 清单增列 `euonymus/materialDomains.ts`（材质闭包改经该文件解析）；euonymus Geometry 仍不在闭包内（材质零几何 import 的既有边界不变）。 |
| 定向测试 | 新增 `tests/unit/assetMigration3.test.ts`（8 it）：catalog 三档声明／四卡 lods 密度随档位下降／clipped 窄化（clipped 分叉、aurea/albo 与 default 共享）／materialDomains 单源恒等／骨架不读 preset（皮组账目恒等 3710＋整体贴地平移、叶卡内膛剔除减卡）／Worker 四卡三档构建零错（含单位实例矩阵与 seed 确定性重放）／部分档请求／非法预设显式报错。 |

## 备选珊瑚树 viburnum 记档不迁

计划 Task 8 Interfaces 节裁定：绿篱带散布实例唯一消费冬青卫矛；备选珊瑚树
`asset_shrub_viburnum` 记档不迁——不进入 Task 8 绿篱生成链路（hedgePath 不消费、
不接线）。其本体三文件已随 N028 灌木批作为普通库资产入库（catalog 既有条目、
presets default/blossom），该事实与本裁定不冲突：库资产存在 ≠ 绿篱消费面迁移。

## 三档构建核验（真值带）

slot-0 seed 实测三角形数（本会话探针，2026-11-22；皮组账目跨包络恒等 3710）：

| 预设 | high | mid | low | 旧区对照 |
| --- | ---: | ---: | ---: | --- |
| default | 10370 | 4718 | 1374 | high 10370 = 旧区 meta triangleCount（皮 3710＋叶卡 3330×2）逐位一致 |
| clipped | 9800 | 4414 | 1374 | = 皮 3710＋叶卡 3045×2（修剪球内膛剔除减卡）；low 壳卡档包络不变式（1374 恒等，位置差＝贴地平移） |

## 验证口径

最终命令均在当前代码实测（详见 `docs/acceptance/stage2/task-8a.md`）：

| 命令 | 退出码 | 结果 |
| --- | ---: | --- |
| `npx vitest run tests/unit/assetMigration3.test.ts` | 0 | 8/8（定向门）。 |
| `npx vitest run tests/unit/assetMigration3.test.ts tests/unit/assetCatalog.test.ts tests/unit/shrubAssets.test.ts tests/unit/viewerZip.test.ts tests/unit/assetMigration2.test.ts tests/unit/workerClient.test.ts` | 0 | 6 文件 52/52（受影响面）。 |
| `npm run typecheck` | 0 | 无诊断。 |

- 全量 unit／e2e／build／lint／check:isolation 归 Task 8 任务边界重门④执行
  （本任务为 Task 8 资产迁移段，重门由编排器在任务边界统一跑）。
