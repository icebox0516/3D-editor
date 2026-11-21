# Task 8b 验收证据：绿篱两预设实现（hedgePath / role 扩 hedge / 有机带分块池）

日期：2026-11-22。工作目录 `D:/3D-editor/.worktrees/park-editor-rebuild/park-editor`。
范围＝计划 Task 8 的实现段（T8b；资产迁移段＝T8a 已先行落位见 `task-8a.md`，重门④
归 Task 8 任务边界由编排器执行）：

- `hedgePath.ts` 两预设——`formal-hedge` 连续修剪绿篱体（沿路径连续植物体：
  包络＝高度×厚度带噪声、表面叶卡壳层非光面〔复用 legacy/ `emitCardSpatial`
  卡发射器＋冬青卫矛叶卡冻结域〕、端头收边、材质 role `hedge`）；
  `organic-band` 有机绿篱带（沿路资产轨道散布冬青卫矛实例：双行错位＋密度
  参数，走 Task 3 分块实例池 scatter 标记）；
- 两预设沿路径连续转角封闭（复用 wallPath miter 站位）、高度/厚度/密度可调、
  实例数随长度与密度线性、落地无悬空、切换原位重算、不参与路网；
- `MATERIAL_ROLES` 扩 `hedge`（`domain/materialRole.ts` 单源）；属性面
  高度/厚度/密度；绘制入口携类别＋预设；项目文件 schema/场景树/生成状态键
  同步。

## TDD 红→绿

**Step 1 红**（先写 `tests/unit/hedgePath.test.ts` 27 条再实现，本会话实测）：

```
$ npx vitest run tests/unit/hedgePath.test.ts
FAIL tests/unit/hedgePath.test.ts [ tests/unit/hedgePath.test.ts ]
Error: Cannot find module '../../src/generation/hedgePath'
Test Files  1 failed (1)   Tests  no tests
```

**Step 2-3 实现后绿灯**（含如实修复轮，见「断言校准记档」）：

```
$ npx vitest run tests/unit/hedgePath.test.ts
Test Files  1 passed (1)   Tests  27 passed (27)
```

27 条用例覆盖：预设目录（两预设/默认值语义/未知预设拒绝）；MATERIAL_ROLES 扩
hedge（单源＋materialRegistry 两材质组＋深度材质可创建）；formal-hedge 几何
（直线成相落地/高度/厚度噪声带、多段折线包络连续无悬空、端头收边 ±切向法线、
L 形 miter 转角封闭、高度/厚度可调、叶卡两材质组＋密度线性（density 2 → 卡数
1.6–2.4×）＋aLeafRand/aBend/uv 叶卡域属性契约、seed 逐位确定、非法输入显式
失败）；organic-band（planOrganicBandPlacements 总数＝round(长×密度) 下限 2、
双行均分、行内等距、行 1 半行距错位、长度/密度线性、三档 lods＋scatter、24
实例落位、双行横向 ±厚度/2 两簇、沿向交错半行距、y 恒 0 落地、缩放＝株高目标
/1.1、seed 逐位确定）；不参与路网（generateRoadNetwork 空）；撤销/重做＋绘制
携带（hedge 参数/预设单命令配方/工作区偏好）；GenerationController 编排
（owner `path-network:hedge:<id>`、道路互不携带、organic-band 经分块池落地
InstancedMesh、预设切换同 owner 重算、参数变化只重算该绿篱、删除清理）；快照
导出链（manifest batch role `hedge` 单源校验放行）。

**断言校准记档（红→绿过程中的如实修正轮，非绕门——校准的是实现定义行为的
精确带，均附于断言注释）**：

1. 高度带上界加「叶卡壳层出挑」余量：修剪包络体＝h×(1±4%)，但叶卡条（冬青
   卫矛卡契约：宽 0.04–0.06 × 长/宽 1.5–2.2 ⇒ 条高 0.06–0.13m，顶面卡条限高
   8cm）立在修剪面上——卡尖高出剪切面是「叶片伸出剪切面」的定义读向，上限
   ≈ h×1.04+0.08（带 h×1.05+0.1 断言）。
2. planOrganicBandPlacements 行 1 末株恰落 s=length（端部闭合，s ≤ length）。
3. `setDrawingPathPreset('iron-fence')` 拒绝断言改为 `'gravel'`：跨目录合法
   预设 id 沿 wall 先例可设（wallPath.test.ts 同判），无效 id 才拒绝。

## 实现要点（与计划的接口对齐）

- **formal-hedge 连续植物体**（`src/generation/hedgePath.ts`，Worker 端纯
  几何）：闭截面（顶角倒角六边形）沿密集站位（弧长步距 0.4m＋折点 miter 站位
  原位保留——`computeWallStations` 复用，转角封闭与 roadNetwork/wallPath 同构）
  放样；包络噪声＝厚度 ±6%（波长 1.2m）/高度 ±4%（波长 1.7m）平滑值噪声
  （hashCell 晶格）；端头以截面多边形三角化收边（wallPath capProfile 同法）；
  底边贴地不生成（防 z-fight）。表面叶卡壳层＝emitCardSpatial 空间卡
  （u 卡内横向 [0,1]、v＝EUONYMUS_CARD_V_DOMAINS.leafCard [0,5.95] 冻结域），
  侧面向（两法向×列距 0.06m 铺满全高，up+outwardH×lean 0.25–0.55 外仰）＋
  顶面向（三横向位近直立微倾）；卡数随弧长（基准步距 0.1m/density，限幅
  0.04–0.5）与密度线性。几何两材质组〔0 内膛 / 1 叶卡〕，属性集两侧对齐
  （内膛 aLeafRand/aBend 恒 0——mergeGeometries 属性一致约束，euonymus 皮组
  同法）。
- **organic-band**：`planOrganicBandPlacements` 纯函数（总数
  max(2, round(L×density))、双行均分、行内等距、行 1 相位落后行 0 半行距）；
  实例＝`asset_shrub_euonymus` default 卡（Task 8a 迁移资产），morphSeedOf
  8 槽分组共享实例源（flowerbed 先例），catalog 声明全档 lods＋`scatter: true`
  （Task 3 分块实例池）；行心 ±width/2＋横向微抖动、y 恒 0 落地、uniform 缩放
  ＝height/1.1（参考株高＝迁移候选表「1.1m 级致密满丛」）×0.9–1.1 株间抖动。
- **role 单源**：`domain/materialRole.ts` 扩 `hedge`（Task 4/7 同法——新增
  Role 只改单源，生成/缓存/序列化/加载/渲染链路编译期强制一致；
  regionCatalog.test.ts 的单源枚举钉面随之 +hedge）。materialRegistry
  `createHedgeMaterials`：组 0＝致密内膛填充（程序噪声深绿，叶卡缝隙背衬）；
  组 1＝复用 `buildEuonymusMaterials('high','clipped').canopy` 卡材质（uv 叶卡
  冻结域/aLeafRand/aBend 契约与发射面一致，clipped 变体承载「修剪面更均匀」
  读向——非光面）；深度材质＝canopyDepth（alpha 裁切卡阴影：卡组 v<6 走叶
  SDF 裁切、内膛 rand≡0 守卫实心）。皮组 bark 不消费即建即弃。
- **接线面**：Worker `hedge-path` 操作（domain/generation.ts 请求类型扩展）；
  controller `reconcilePerPathOwners` 通用化（Task 7 围墙/Task 8 绿篱共用，
  owner `path-network:hedge:<id>` 逐条独立、删除清理、预设切换同 owner 原位
  重算）；sceneReconciler 非实例构造体按 bundle.depthMaterial 挂
  customDepthMaterial（绿篱卡裁切阴影；其他构造体无深度材质不受影响）；
  editorStore（setPathParam 标签/预设单命令配方含 density/setDrawingPathCategory
  扩 hedge）；drawingController 绘制携配方默认；ContextPanel（绘制类别/预设
  下拉＋绿篱属性面高度/厚度/密度）；sceneTree 类别命名；projectFile
  pathSchema.params 扩 `density`（可选，旧项目兼容）。

## 视觉判读（截图归档＝本目录）

| 截图 | 判读 |
| --- | --- |
| task-8-hedge-formal.png / -closeup.png | 连续修剪绿篱体中景/近景：贴地、包络连续、端头收边；表面叶卡壳层在位 |
| task-8-hedge-band.png / -closeup.png | 有机绿篱带：冬青卫矛双行错位散布成带、落地、带状连续 |
| task-8-hedge-vs-wall.png | 与围墙并排差分：绿篱（深绿叶幕读向）vs 实体围墙（灰砌体读向）互异可辨 |

**色度实测记档（视觉初判「近黑」的取证闭合）**：VLM 初判 formal-hedge
「近黑」；像素级取样实测——绿篱主体均值 RGB ≈ (39–44, 66–71, 28–31)（G 通道
主导＝深绿），与同机位同光照下冬青卫矛资产实例本体 (37–39, 63–66, 27–28)
逐位同量级（formal 略亮）。即「近黑」实为深绿蜡亮叶色（EUONYMUS_LEAF_CARD_
COLOR 冻结色锚＋GLSL 域内绝对赋色）在明亮草地对照下的暗读向，与迁移资产视觉
同源一致——非渲染缺陷。页内独立 WebGL 探针（同几何＋同材质，2.6 直射光＋0.7
环境光）实测 G 主导绿色输出、glError 0，卡材质链路无异常。

## 验证命令（本会话实测）

| 命令 | 退出码 | 结果 |
| --- | ---: | --- |
| `npx vitest run tests/unit/hedgePath.test.ts`（定向 unit） | 0 | 27/27 |
| `npx vitest run tests/unit/projectFile.test.ts`（评审处置②新用例） | 0 | 18/18（原 16＋density 回环 2） |
| `npm run test:unit`（全量 unit，评审处置后复跑） | 0 | 35 文件 408/408 |
| `npm run test:e2e -- tests/e2e/hedge.spec.ts tests/e2e/wall.spec.ts`（定向 e2e＋受影响面） | 0 | 4/4（hedge 2＋wall 2） |
| `npm run typecheck`（评审处置后复跑） | 0 | 无诊断 |

受影响面 unit 复核（hedgePath/wallPath/generationController/regionCatalog/
roadNetwork/roadPresets/sceneTree/transformCommit/assetMigration3/assetCatalog/
projectFile/snapshot）＝12 文件 172/172 绿（regionCatalog 单源枚举钉面按 Task 8
裁定 +hedge）。

## 未执行项

- 全量 e2e／build／lint／check:isolation：归 Task 8 任务边界重门④，
  由编排器执行（本任务为实现段；重门独立评审已完成，处置见下节）——**未验证**。

## 重门独立评审处置（2026-11-22，三条逐条处置）

1. **覆写 Task 7 三帧证据 PNG（low）——已修复**：定向复核 wall.spec 时
   task-7-iron-fence.png / task-7-wall-corner-closeup.png / task-7-wall-l-iron.png
   被同一测试流重渲（git status 标记 M）。处置＝恢复 HEAD 原帧
   （`git checkout HEAD -- docs/acceptance/stage2/task-7-*.png`，恢复后
   task-7-iron-fence.png 字节数 743220＝评审所指 HEAD 原值，三帧 git status
   干净）——Task 7 归档证据保持原样，Task 8 变更面不再触碰前序任务证据文件。
   先前「等价重渲保留、如需原帧可复跑」的记档作废，以本处置为准。
2. **路径 params.density 无保存/加载回环单测（low）——已修复**：
   `tests/unit/projectFile.test.ts` 新增两条用例——①绿篱路径
   （width/height/density）serialize→parse 往返逐位相等（density 1.2 精确
   保留）；②旧项目路径无 density 键照常打开（可选字段向后兼容，parse 后
   density undefined、生成器按预设缺省）。实测
   `npx vitest run tests/unit/projectFile.test.ts`＝18/18 绿（原 16＋新 2）。
3. **公开入口命名 buildHedgeArtifacts vs 计划 buildHedgePath（low）——书面
   反驳（记档供编排器确认）**：计划 Task 8 Interfaces 写
   `buildHedgePath(path, preset, params)`，交付为
   `buildHedgeArtifacts(path)`（hedgePath.ts）。这是计划内既有先例的同型
   落位：计划 Task 7 Interfaces 同样写 `buildWallPath(path, preset)`
   （计划 :272），交付并通过其重门③评审提交的是
   `buildWallArtifacts(path)`（wallPath.ts:561，commit d054e0f）——preset/
   params 经 ParkPath 设计源整体携带（Worker 请求携带 path 对象、
   setPathParam/setPathPreset 同源读写），避免第二套参数管道与设计源漂移；
   语义（连续修剪绿篱体＋双行错位散布、分块实例池、不参与路网）逐项交付
   且有 27 条 unit＋2 条 e2e 覆盖。维持命名，不改造。
