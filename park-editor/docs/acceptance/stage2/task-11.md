# Task 11 验收证据：停车场布局（重门⑤）

日期：2026-11-23 ｜ 工作树：`.worktrees/park-editor-rebuild`（park-editor/）

## 重门⑤独立评审处置（2026-11-23，五条全处置——四修复一修复型补齐，零反驳）

| # | 评审发现（severity） | 处置 | 复验 |
|---|---|---|---|
| ① | `ParkingStall.corners` 注释称「设计坐标、CCW」但 direction=90 的 `toDesign` 轴交换是反射（det=−1），四角实际变 CW（low） | **修复实现**：swap 时反转角序（`orderedLayout = swap ? [...cornersLayout].reverse() : cornersLayout`），设计坐标恒 CCW；接口文档与实现一致 | 新增双向鞋带断言（direction 0/90 全部 `shoelace > 0`），`parkingLayout.test.ts` 24 it 绿 |
| ② | MATERIAL_ROLES 单源守卫 consumerSources 字面量扫描列表未加 parkingLayout.ts（也无 plazaRegion/hedgePath）——守卫对新生成器失效（low；parkingLayout.ts 本身合规） | **修复守卫**：扫描列表补 `parkingLayout.ts`＋顺带补齐评审点名的 `plazaRegion.ts`/`hedgePath.ts`（生成器全覆盖） | `regionCatalog.test.ts` 7 it 绿（含字面量扫描对 13 文件全过） |
| ③ | L 形 fixture 注释「挖去右上 10×10 角」与顶点实际（缺失区 x∈[5,15]、y∈[−10,0]＝右下）不符（low；数字断言自洽） | **修复注释**：fixture 注释与用例标题改「右下缺角」（缺失区间标注写入注释） | 文本勘误，测试数字不变（22→18、dropped 4 手算复核成立） |
| ④ | 两行为缺直接断言：共享侧线去重数量、场地过小时 asphalt-marked 只产出 surface 单件（low） | **补齐断言三处**：unit 新增「22 位＝每排 12 条侧线×2＋4 臂×22＝112 条漆条（position.count＝112×24，BoxGeometry 每条 24 顶点——去重失效即多 20×24 顶点红）」；unit 新增「30×8 零车位 asphalt-marked 只 1 件 role paving」；e2e 降级段新增 `ownerSnapshot children` 长度 1＋supportSurface 断言（不再仅靠截图 VLM 判读） | `parkingLayout.test.ts` 24 it 绿（+3 新 it）；`parking.spec.ts` 2 用例绿 |
| ⑤ | 沿排宽度不足（alongWidth＜pitch）时降级提示仍说「需要 X m 进深」——数字与失败原因错配（low） | **修复提示**：按失败原因分岔——宽度不足说「场地过窄，无法放下整排车位（…需要 X m 沿排宽度，内缩后可用 Y m）」、进深不足文案不变；零保留兜底文案改为形状受限（不再引用尺寸文案避免错配） | unit 新增 2m 宽场地断言（hint 匹配「沿排宽度」且不含「进深」）＋进深分支文案断言收紧；24 it 绿 |

处置后复跑（本会话实测）：定向 unit `run test:unit -- tests/unit/parkingLayout.test.ts tests/unit/regionCatalog.test.ts` → **31 passed (31)**；定向 e2e `run test:e2e -- tests/e2e/parking.spec.ts` → **2 passed**；`run typecheck` → exit 0 零错；全量 unit `run test:unit` → **38 文件 495 passed（495）**（+3 处置 it）；历史证据文件零改写（收口 git status 复核仅 task-11 新增文件）。

## 全量重门失败项最小修复（2026-11-23 第二轮：bambooAssets 超时）

- **失败项**：`tests/unit/bambooAssets.test.ts:70`「is deterministic, grounded, dual-grouped, dimension- and triangle-bounded across all slots」全量套件下 5000ms 默认超时，重门两跑均失败（本任务首轮已记档的既有 flake 在门负载下坐实）。
- **根因**：家族文件不一致——`treeAssets.test.ts:133` 与 `shrubAssets.test.ts:110` 的同名结构压力测试均带显式 `240_000` 超时（6 资产×8 槽×确定性双建＝96 次整几何构建，全量并行负载下超过默认 5s），bambooAssets 的同型测试漏带该参数。
- **修复（最小范围，一行）**：`bambooAssets.test.ts` 该 it 补 `}, 240_000);` 尾参＋三行注释说明，对齐 tree/shrub 同类压力测试约定；不改测试逻辑、不动其他用例（其余用例全量下从未超时）。该修复行在本轮开始时已在工作树就位（门周期内落盘），本轮核对引用（treeAssets:133/shrubAssets:110 实测同值）后采纳并自证。
- **自证（本会话实测）**：单文件 `npx vitest run tests/unit/bambooAssets.test.ts` → **7 passed (7)** 4.41s；全量 `npx vitest run` 连续三轮 → **495 passed（495）** / 59.86s、**495 passed（495）** / 65.95s、第三轮 bamboo 文件 4.6s 全绿；`npm run typecheck` → exit 0 零错。附带观察：全量运行会重写 `docs/acceptance/stage1/snapshot-manifest.json`（内容零差异、仅 EOL 字节噪音）——已 `git checkout` 还原，任务 diff 保持最小。

## 交付面

| 文件 | 角色 |
|---|---|
| `src/generation/parkingLayout.ts`（新建） | 纯函数 `layoutParking(outline, params)`——内缩边距→主轴条带切分→排/通道交替→车位填充→降级规则；params＝角度（0/45/60/90 度，0＝平行）/单双排（1/2）/主排列方向（0/90 度）/边距/车位尺寸（默认 2.5×5.5m）/通道宽（默认 6m，`PARKING_PARAM_DEFAULTS`）；result＝车位矩形列表（center/corners CCW/closedEnd/closedCorners/axis/angleRad）＋通道面 rect＋`stats { stalls; rows; aisles }`（统计与列表严格一致：多参数组单测逐组断言）＋`degraded/droppedStalls/hint`；模块几何＝md＝w·cosθ+d·sinθ（条带深）、s＝w·sinθ+d·cosθ（沿排间距）——θ＝90 退化垂直、θ＝0 退化平行（无特殊分支）；模块内部＝排/通道/排（通道居中、开侧朝通道、闭端朝模块外侧，相邻模块闭端背靠背）；降级＝放不下完整模块零车位提示不生成＋轮廓内放不下的车位整位剔除（四角内测试＋边相交测试，各缩 1e-6 容贴边）保通道、不出半截车位；`parkingParamsOf(region)` 缺省补齐＋域内夹取（UI 统计与 Worker 同源）；标线 `buildParkingMarkings(layout, seed)`＝每车位两侧线（相邻共享线 1e-6 网格键去重）＋闭端两角 L 形角位短线，`parkingMarkingJitter(seed, salt)` ±2cm 线长噪声——**seed 只进标线噪声不进布局**（单测：双 seed 车位逐位恒等/标线几何互异/同 seed 恒等）；`buildParkingRegion(region, preset)`＝铺装面（role paving、ShapeGeometry 顶面 `PARKING_SURFACE_Y`＝ROAD_SURFACE_Y 单源、UV＝世界米）＋标线（role parkingMark、`PARKING_MARK_Y`＝路面+0.012 薄漆层） |
| `src/generation/regionCatalog.ts`（修改） | 停车接线：`registerRegionBuilder('parking', buildParkingRegion)`（渐进点亮第五类——五类全量注册） |
| `src/ui/ContextPanel.tsx`（修改） | `ParkingFields` 布局参数面板（停车角度/停车排布/排列方向下拉＋边距/车位宽/车位深/通道宽数字字段）＋车位统计面板（`parking-stats-stalls/rows/aisles`，主线程调同一 `layoutParking` 纯函数即时推导——与 Worker 数字恒一致）；降级提示 `parking-stats-hint`；布局异常不崩树（try/catch 回落错误文案） |
| `src/domain/project.ts`、`src/persistence/projectFile.ts`（修改） | `Region.params` 扩 parking 族可选字段（angle/rows/direction/margin/stallWidth/stallDepth/aisleWidth）＋zod schema 同步（可选有限数、向后兼容）；**顺带补 Task 5 遗漏的 rowSpacing/columnSpacing**（见偏差③） |
| `src/domain/materialRole.ts`、`src/assets/materialRegistry.ts`（修改） | MATERIAL_ROLES 单源扩 `parkingMark`（标线白漆）；`PARKING_PAVING_PARAMS` 停车铺装两预设分格参数（沥青划线＝车行沥青同族；仅铺装＝素铺装略提亮）＋`createParkingMarkMaterials`（近白基色轻噪波漆面）；routing 按预设 id 域成员判定与广场/道路互不抢占；查看器 ZIP 原样打包 editor materialRegistry 源（viewerZip.ts:256 单源，自动携带） |
| `src/state/editorStore.ts`（修改） | `setRegionParam` 键联合扩 parking 七键（命令补丁/coalesce 沿用既有机制） |
| `tests/unit/parkingLayout.test.ts`（新建，21 it） | 定向 unit（红→绿） |
| `tests/e2e/parking.spec.ts`（新建，2 用例） | 定向 e2e（对实现前 src 复跑确认红灯） |
| `tests/unit/regionCatalog.test.ts`、`tests/unit/plazaFormalBed.test.ts`、`tests/e2e/grass-water.spec.ts`（修改） | 渐进点亮检查点前移（parking 入列；中性轮廓守卫改用类别/预设缺失路径——五类全量注册后无「未注册类别」可用） |

## 定向测试证据（本会话实测）

- 定向 unit：`npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run test:unit -- tests/unit/parkingLayout.test.ts`
  → 初跑 **1 failed（模块缺失：Cannot find module '../../src/generation/parkingLayout'）**＝功能缺失型红灯；实现后经三轮修复（模块内部通道位置〔带状→通道居中〕、平行车位闭端语义〔闭端边＝背离通道外侧边，非长轴端〕、四角断言浮点尘埃容差）转绿 → 首轮 **21 passed (21)**；重门评审处置后 **24 passed (24)**（+双向 CCW 鞋带、共享侧线去重计数 112×24 顶点、零车位单件、宽度提示分岔四组断言）。
  覆盖：矩形 30×20 边距 1 90° 双排手算钉死（2×11＝22 位＋1 通道、首位/末位四角与闭端逐位、通道面 [−14,−3.5]–[14,2.5]、四角 CCW 鞋带为正、同排中心距＝2.5）/45°（4 位、长轴 45°、矩形 2.5×5.5、旋转矩形内切条带、通道紧邻排上方）/平行（双排 10 位 2 排 1 通道、单排 10 位 2 排 2 通道、闭端朝模块外侧）/窄场地（30×8 零位提示不生成、30×13 零位、30×14 恰 1 模块 11 位不算降级）/L 形降级（22→18、dropped 4、通道保留横贯、保留位四角全在轮廓内）/参数敏感（方向 90→14 位且 angleRad→0、角度 22/8/0、边距 2→0、通道 7.5→0）/统计一致（7 参数组 stats≡列表）/无效参数显式报错（角度/排数/方向/非正尺寸/退化轮廓）/artifact（paving+parkingMark 双件、顶面＝ROAD_SURFACE_Y 单源、标线在面上且界内、paving-only 单件、未知预设报错）/seed 边界（双 seed 布局恒等标线互异、同 seed 恒等）/注册表点亮/持久化往返（parking 七键＋rowSpacing/columnSpacing）。
- 定向 e2e：`npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run test:e2e -- tests/e2e/parking.spec.ts`
  → **2 passed**（用例①绘制停车场→默认沥青划线成相〔surface 支撑面＋标线非支撑、owner ready〕→统计 22/2/1→切仅铺装标线关闭单件原位重算→撤销恢复双件→角度 60° 统计 22→10→单排 10→5 排数 2→1→通道宽 10 降级提示出现〔stalls 0＋hint visible〕；用例②平行双排近景截图）。**红灯复跑**：`git stash push -u -- src tests/unit tests/e2e/grass-water.spec.ts` 后对实现前 src 运行同 spec → **2 failed**（类别下拉无 parking 选项，功能缺失型），`git stash pop` 恢复后绿——红→绿链路两侧均实测。
- typecheck：`npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run typecheck` → exit 0 零错（收口复跑）。

## 回归证据（改共享面后加跑）

- 全量 unit：`npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run test:unit` → 首轮 38 文件 492 passed（492）；评审处置后 **38 文件 495 passed（495）**（+3 处置 it）。过程观察：首轮曾出现 `bambooAssets.test.ts`「is deterministic…」5000ms 超时 1 例——**干净树（stash 全部本任务改动）全量同样复现同超时**、单跑（含本任务改动）7/7 绿，判定为全量并行负载下的既有 flake（家族文件超时参数不一致，bambooAssets 漏带）；该 flake 后在全量重门两跑中坐实失败，已按最小范围修复并连续三轮全量自证（见下节「全量重门失败项最小修复」）。
- 受波及 e2e（共享面 editorStore/ContextPanel/projectFile/regionCatalog/materialRegistry）：`run test:e2e -- tests/e2e/grass-water.spec.ts tests/e2e/plaza-formal-bed.spec.ts tests/e2e/project-file.spec.ts tests/e2e/region-editing.spec.ts` → **13 passed**；`run test:e2e -- tests/e2e/layout.spec.ts tests/e2e/interactions.spec.ts tests/e2e/stage1-golden-path.spec.ts` → **27 passed**。
- 渐进点亮检查点更新三处（regionCatalog.test.ts 已注册集合＋parkingMark 角色清单、plazaFormalBed.test.ts 已注册集合、grass-water.spec.ts:181 类别下拉选项）随上述回归全绿。

## 截图证据（docs/acceptance/stage2/，e2e 归档＋VLM 亲判）

| 文件 | 内容 | 判读 |
|---|---|---|
| `task-11-parking-marked.png` | 30×20 默认沥青划线（90° 双排）近景 | 深灰沥青面＋白色侧线与角位短线清晰、两排背靠背中置通道、标线贴面无悬浮/z-fighting、面板角度 90°/双排在位（VLM 亲判通过；统计 22/2/1 由 e2e 断言） |
| `task-11-parking-paving-only.png` | 切「仅铺装」预设 | 标线关闭仅余铺装面（children 1 由 e2e 断言），统计不变 |
| `task-11-parking-60deg.png` | 角度 60° 斜列双排 | 车位长轴与场地边约 60°、两侧斜列相对中留通道、面板「停车角度 60°」一致（VLM 亲判通过） |
| `task-11-parking-parallel.png` | 平行（0°）双排 | 10 位横置车位（e2e 断言统计 10） |
| `task-11-parking-degraded.png` | 通道宽 10m 降级（折叠资产库＋提示滚入视口） | 面板统计 0/0/0＋提示「场地过小，无法生成完整停车模块（不出半截车位；当前需要 22.03m 进深，内缩后可用 19.00m）」（VLM 逐字判读通过）；画面零划线仅铺装（处置④后 children 长度 1 由 e2e 直接断言，截图为辅助判读） |

## 环境与清理

- 测试均由 Playwright 自起 WebServer（127.0.0.1:4173）与浏览器并自清理；收口复检 `netstat` 4173 无 LISTEN（仅 TIME_WAIT 残留，正常 TCP 收尾）。
- 本任务无性能实测项（重门⑤的性能/评审门归编排器收口），不涉 GPU 环境快照。

## 偏差记档

1. **角度参数数值化**：计划文本「角度（90/60/45/平行）」实现为数值 0/45/60/90（0＝平行），随 `Region.params` 数值 bag 存储（与 zod/命令补丁/合并键路径一致）；UI 下拉以中文标签呈现——接口细化，非语义偏离。
2. **双排模块语义钉死**：计划「排/通道交替」落地为模块＝排/通道/排（通道居中、闭端朝模块外侧、相邻模块闭端背靠背；单排模块＝排/通道）。窄场地放不下完整模块时**零车位＋提示不生成**（不生成无相邻通道的孤立排——可使用性约束），「减车位保通道」分支用于轮廓形状受限场景（L 形整位剔除）。首版落地粒度记档。
3. **顺带修复 Task 5 schema 遗漏**：`projectFile.ts` region params 缺 rowSpacing/columnSpacing（formal-bed 调过行距/列距的项目保存后重开会被 strictObject 拒绝）——本任务触及同 schema 新增 parking 字段时一并补齐＋往返单测；属超任务文件清单的必要修复，记档供复核。
4. **文件清单外必要触点**：domain/project.ts（params 类型）、projectFile.ts（schema）、materialRole.ts/materialRegistry.ts（parkingMark 角色单源扩展——计划 Interfaces 的标线白漆需要材质链路）、editorStore.ts（参数键）——均为计划接口的必然落点；查看器侧经 viewerZip 打包 editor materialRegistry 源自动携带（零额外改动）。
5. **通道面不做多边形裁切**：L 形降级时通道面保留为模块条带整幅（「保通道」字面落地；通道面当前只作数据/统计消费，不渲染），记档。
6. **bambooAssets 全量超时 flake**：与本任务无关（干净树复现、单跑绿、收口轮全量亦绿），如实记档观察位。
7. **e2e 截图视口**：属性面板高于视口，降级提示截图需折叠底部资产库＋`scrollIntoViewIfNeeded`（DOM 断言不依赖滚动，仅归档画面需要）；测试步骤记档。
