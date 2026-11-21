# Task 8a 验收证据：冬青卫矛资产迁移接线（计划 Task 8 资产迁移段）

日期：2026-11-22。工作目录 `D:/3D-editor/.worktrees/park-editor-rebuild/park-editor`。
范围＝计划 Task 8 的资产迁移段（重门④归 Task 8 任务边界，由编排器执行）：
冬青卫矛 `asset_shrub_euonymus`（大叶黄杨——1.1m 级致密满丛、灌木族多干丛生
骨架首成员，中篱语义形态来源；唯一 clipped 修剪 preset＝修剪几何球包络）——
shrub 家族契约＋属内 4 文件齐备（Geometry/Materials/ShapeProfile＋
materialDomains），按 Task 3 模式接线 geometryRegistry/catalog（三档 LOD、
level/preset 透传），来源与许可记 `asset-migration.md`，备选珊瑚树 viburnum
记档不迁，定向测试 `tests/unit/assetMigration3.test.ts` 覆盖三档 LOD Worker
构建零错（含 clipped 预设窄化）。

## TDD 红→绿

**Step 1 红**（先写 `tests/unit/assetMigration3.test.ts` 再实现，2026-11-22
本会话实测）：

```
$ npx vitest run tests/unit/assetMigration3.test.ts
FAIL tests/unit/assetMigration3.test.ts [ tests/unit/assetMigration3.test.ts ]
Error: Cannot find module '../../src/assets/legacy/tree/euonymus/materialDomains'
      imported from .../tests/unit/assetMigration3.test.ts:15:1
Test Files  1 failed (1)   Tests  no tests    Duration  732ms
```

（materialDomains 第四文件不存在＝第一红灯。中间态复核实测：实现落地后单独
撤销 catalog `levels` 声明重跑定向件——3 红 5 绿，红者恰为 catalog 三档声明、
Worker 缺省三档、Worker 部分档三条（`expected [ 'high' ] to deeply equal
[ 'high', 'mid', 'low' ]`），恢复声明后全绿——接线面独立承证，非仅靠 import
错误承红。）

**Step 2-3 实现**（见下方变更清单），**绿灯**：

```
$ npx vitest run tests/unit/assetMigration3.test.ts
Test Files  1 passed (1)    Tests  8 passed (8)    Duration  1.45s
```

八条用例：catalog 全三档声明＋resolveAssetLevels 缺省/部分档；注册表四卡
三档 lods 齐且密度随档位下降；clipped 预设窄化（clipped 几何分叉、aurea/albo
材质级变体与 default 共享）；materialDomains 单源（几何再导出与
materialDomains 恒等＋冻结值字面锁定）；骨架不读 preset（皮组账目跨包络恒等
3710、X/Z 零位移＋Y 单一贴地平移、叶卡内膛剔除减卡）；Worker 四卡缺省
levels 三档 lods 单 artifact 零错（id 无 level 标量、单位实例矩阵、seed 重放
逐位恒等、clipped 全链分叉）；显式部分档只返回所请求档；未知预设显式报错
（`资产 asset_shrub_euonymus 不支持预设 sheared`）。

测试断言修正记档（红→绿过程中的如实修复轮，非绕门）：初版断言「皮组 position
逐位相等」与「叶卡数不等」过强——本会话探针实测（slot-0 seed）：clipped 包络
对全树施加贴地平移（X/Z 逐位恒等、Y 为单一常量偏移 ≈0.0146——模块头「防球底
卡越地致全树贴地平移悬空」修复衍生的定义行为），叶卡 3330→3045（修剪球内膛
剔除）。断言改为「皮组账目恒等＋X/Z 逐位恒等＋Y 位移 float32 舍入带内一致且
非零＋叶卡数不等」，锁定的是实际结构语义。

## 变更清单（git diff --stat 实测）

```
 park-editor/src/assets/catalog.ts                             |  6 +++++-
 .../src/assets/legacy/tree/euonymus/euonymusGeometry.ts       |  9 +++++++--
 .../src/assets/legacy/tree/euonymus/euonymusMaterials.ts     | 11 +++++++++--
 park-editor/src/snapshot/viewerZip.ts                         |  7 ++++++-
 park-editor/tests/unit/assetCatalog.test.ts                   |  5 ++++-
 新增：legacy/tree/euonymus/materialDomains.ts、
       tests/unit/assetMigration3.test.ts
 5 files changed, 31 insertions(+), 7 deletions(-)
```

- **本体三文件与家族契约非本任务新复制**：灌木批（commit b994e78，N028 全量
  分批迁移第三批）已入库并接线 geometryRegistry/materialRegistry/catalog/
  viewerZip；本会话 diff 实测旧区源与批次入库版仅 `ProceduralLevel` import
  路径一行差异/文件（euonymusShapeProfile 与 shrub/shrubShapeProfile 零差异）。
- **第四文件**：叶域 uv 常量（LEAF_UV_V_BASE/TIP）自 Geometry 本地常量下沉
  materialDomains.ts（`EUONYMUS_CARD_V_DOMAINS` 双域：leafCard [0.0, 5.95]＋
  bark [6.0, 6.97]——阶段 1 miscanthus/zephyranthes、Task 5a 同型），Geometry
  改 import 派生并再导出（冻结名与消费面零改动）。
- **Materials 单源消费**：皮组域基 `EUO_BARK_V_BASE` 派生自 materialDomains，
  深度域路由阈值与枝龄门控 GLSL 字面量经既有 `fmt` 注入——注入输出与原字面量
  逐字符一致（fmt(6.0)="6.0"、fmt(6.42)="6.42"、fmt(6.58)="6.58"），GLSL 零
  变化；材质仍零几何模块 import（shrubAssets 材质边界测试全绿佐证）。
- **catalog**：冬青卫矛条目增 `levels: ['high','mid','low']`（Task 3 模式——
  旧区 meta levels 三档能力点亮；`level: 'high'` 落于可用档内）。
- **assetCatalog.test.ts 钉面更新**：全三档声明集合由基准三资产＋Task 5a 两属
  扩为＋冬青卫矛（钉的是目录现状枚举，非不变量；注释标注 Task 8a 来源）。
- **viewerZip**：raw 清单增列 `euonymus/materialDomains.ts`（材质闭包经该文件
  解析——传递 import 解析测试要求）；Geometry 仍不入列（零几何 import 边界）。

## 三档真值带（本会话探针，slot-0 seed）

| 预设 | high | mid | low |
| --- | ---: | ---: | ---: |
| default | 10370 | 4718 | 1374 |
| clipped | 9800 | 4414 | 1374 |

- default high 10370 = 旧区 meta triangleCount（皮 3710＋叶卡 3330×2）逐位
  一致；clipped high 9800 = 皮 3710＋叶卡 3045×2（内膛剔除减卡）。
- low 两包络同值 1374（壳卡档包络不变式）；clipped low 位置仍有贴地平移差
  （窄化断言在 low 档经内容差分成立）。

## 验证命令（本会话实测）

| 命令 | 退出码 | 结果 |
| --- | ---: | --- |
| `npx vitest run tests/unit/assetMigration3.test.ts`（定向门） | 0 | 8/8 |
| `npx vitest run tests/unit/assetMigration3.test.ts tests/unit/assetCatalog.test.ts tests/unit/shrubAssets.test.ts tests/unit/viewerZip.test.ts tests/unit/assetMigration2.test.ts tests/unit/workerClient.test.ts`（受影响面） | 0 | 6 文件 52/52 |
| `npm run typecheck` | 0 | 无诊断 |

## 未执行项

- 全量 unit／e2e／build／lint／check:isolation：归 Task 8 任务边界重门④，
  由编排器执行（本任务为资产迁移段）——**未验证**。
- e2e（绿篱两预设中近景、与围墙并排差分截图）：属计划 Task 8 Step 3 的
  hedgePath/UI 段（T8b），不在本资产迁移段——**未验证**。
