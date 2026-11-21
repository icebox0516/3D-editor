# Task 6 验收证据：道路四预设差异化（roadPresets / 路口归属规则 / 绘制携带预设）

日期：2026-11-22 · 工作树：`park-editor/`（阶段 2 批次 D 线状类别）

## 实现摘要

- **`src/generation/roadPresets.ts`（新增）**：`ROAD_PRESET_CATALOG` 四预设配方——
  `permeable-paver` 透水砖步行（默认，2m，路缘 0.08，无人行道）／`concrete-pedestrian`
  混凝土步行（2m，0.08，无人行道）／`asphalt-vehicle` 沥青车行（6m，路缘 0.15，
  双侧 1.5m 人行道）／`concrete-vehicle` 混凝土车行（6m，0.15，双侧 1.5m 人行道）。
  每条配方含等级（pedestrian/vehicle）、默认宽度、路面材质表面 id、路缘宽、人行道配方
  （`RoadSidewalkRecipe | null`，步行预设取 null——本体即步行面）。
  **路口铺装归属规则（记档）＝车行＞步行、同级取先建道路**（`paths` 数组序＝创建序），
  由 `roadPrecedenceOf(tier, creationIndex)` 给出全序。
- **`src/generation/roadNetwork.ts`（修改）**：新增 `attributeRoadSurfaces(paths)`——
  按归属全序「高优先级先占、低优先级扣除」分层（Clipper NonZero 差/并集）；各层互不
  重叠且层面积和＝并集面积（无叠面/无漏面），同表面份额合并为单层；车行预设另生成
  **双侧人行道带**（车行并集外扩〔路缘宽＋人行道宽〕jtRound 膨胀 − 全部路面并集，
  穿越步行路在带上自动开口），顶面 `ROAD_SIDEWALK_TOP_Y=0.13`（高于路面 0.06、低于
  路缘顶 0.16）；路缘带宽取网络内最高优先级预设的路缘配方（与归属规则同构）。
  `generateRoadNetwork` 产出：每归属层一个 paving artifact（`road-network:paving:<表面id>`，
  preset 随行驱动材质）＋ `road-network:curb` ＋ 有车行时 `road-network:sidewalk`
  （preset=`road-sidewalk`）。未知预设显式报错（Worker 失败保留旧画面）。
- **`src/assets/materialRegistry.ts`（修改，计划 Files 未列——Task 5 先例）**：
  `ROAD_PAVING_PARAMS` 五表面分格参数单源（透水砖 0.2×0.1 隔行半砖错缝／混凝土步行
  1.5m 格／沥青 gridless 细粒／混凝土车行 3m 大格／人行道 0.3×0.15 小板），与广场共用
  `createPatternPavingMaterials` shader builder（uniforms 挂 `userData.roadPattern`，
  程序缓存键 `road-paving:<id>` 互异）；paving 路由＝表面 id 命中 ROAD_PAVING_PARAMS
  → 道路，否则命中广场四预设 → 广场，preset 缺省 → 阶段 1 DataTexture 透水砖路径
  （零回归）。道路/广场表面 id 域不相交（`concrete-pedestrian` vs `concrete` 等）。
- **绘制携带预设（draw-path）**：`editorStore` 增 `drawingPathPreset`（默认
  permeable-paver，工作区偏好、不进撤销栈、reset 不重置）＋`setDrawingPathPreset`
  （未知 id 忽略）；`drawingController.finishPathDraft` 以当前预设＋配方默认宽度创建
  ParkPath（替换硬编码 permeable-paver/2m）。`ContextPanel.InteractionContext` 绘制中
  显示「绘制道路预设」下拉（草稿在场时可见——首点落下后可选）＋类别/默认宽度只读行。
- **ContextPanel 道路预设下拉激活**：选中道路的静态文本「预设：透水砖」替换为四选项
  下拉（aria-label="道路预设"）；`editorStore.setPathPreset`＝**单命令同改 preset 与
  默认宽度**（预设＝完整配方语义），撤销/重做一次覆盖两者；未知/相同预设不产生命令。
- **预设切换原位重算**：`ParkPath.preset` 属路网 owner 输入快照
  （`JSON.stringify(roadPaths)`），预设/宽度变化即触发 `path-network:main` 整体重算
  （generationController 既有机制，无新增分支）。

## 测试证据（实际执行）

| 门 | 命令 | 结果 |
|---|---|---|
| TDD 红灯 | `npx vitest run tests/unit/roadPresets.test.ts`（实现前） | 红：`Cannot find module '../../src/generation/roadPresets'` |
| 定向 unit | `npx vitest run tests/unit/roadPresets.test.ts` | **18/18 绿** |
| 全量 unit | `npm run test:unit` | **32 文件 346/346 绿**（任务前基线 31 文件 328＋本任务 18，算术闭合） |
| 定向 e2e | `npx playwright test tests/e2e/road-presets.spec.ts --project=default` | **2/2 绿** |
| 受影响 e2e | road-junction／stage1-golden-path／plaza-formal-bed／grass-water | **11/11 绿** |
| 全量 e2e（default） | `npx playwright test --project=default` | **80/80 绿**（3.7m） |
| typecheck | `npm run typecheck`（`tsc -b --pretty false`） | **exit 0 零错** |

定向 unit 覆盖：四配方目录钉死（等级/宽度/路缘/人行道）；表面 id 与
ROAD_PAVING_PARAMS 交叉锁定（5 项、基色互异、广场表不变）；五表面 shader 材质
互异（缓存键/uniforms 对单源）；阶段 1 无 preset 路径不回归；单预设成相
（步行 2 件/车行 3 件、bounds 高度/宽度钉死、人行道外沿 4.65/11.65、路缘 miter
0.15×√2）；**混合等级相交路口归车行**（后建车行胜先建步行：车行层 120 全额、
步行层 28=40−12、层和 148＝并集）；**同级取先建**（40/36/76）；**无叠面**
（层间两两交集 ≈0、人行道带∩路面并集 ≈0 含穿行开口）；纯步行无人行道；
混合网络路缘取 0.15；多段铺装层单材质全区间组（拾取射线不越界）；
setPathPreset 单命令撤销/重做、未知/同预设零命令；绘制携带预设缺省与切换。

定向 e2e 覆盖（`tests/e2e/road-presets.spec.ts`）：①默认绘制透水砖 2m（2 件）→
预设下拉激活四选项 → 切混凝土步行（原位重算、宽度 2、几何指纹恒等）→ 切沥青车行
（宽度重置 6、人行道出现 children=3、外沿 4.65 bounds 断言）→ 切混凝土车行 →
撤销×1 回沥青（预设＋宽度＋指纹逐位恢复）→ 重做回混凝土车行 → 再撤×3 回透水砖
（children=2、指纹＝基线）；②绘制携带预设（先建沥青车行、后建透水砖步行）→
混合网络 4 件（三条铺装面＋路缘；bounds 判定车行 z 半幅 3/沿路 12、人行道外沿
4.65、步行纵贯 10/半幅 1）→ 路口差分截图 → 步行预设切换后**整体 bounds 指纹恒等**
（路口归车行——步行预设变化不触碰车行份额）→ 撤销回透水砖；零 console 错误
（GLSL 注入编译经真实浏览器过编译）＋零 page error。

## 截图与视觉判读（独立图像模型判读）

| 文件 | 判读结论 |
|---|---|
| `task-6-concrete-pedestrian.png` | 浅冷灰混凝土、纵向分格缝可辨、无渲染异常；横向缝对比度偏弱记观察项 |
| `task-6-asphalt-vehicle.png` | 深灰无格沥青＋两侧浅灰小板人行道（约 1.5m 比例）＋连续路缘；无叠面闪烁 |
| `task-6-concrete-vehicle.png` | 中灰 3m 大格分格、色调较步行版略深、三段式层次（路缘→人行道→车行面）完整 |
| `task-6-junction-mixed.png` | 路口沥青连续占据、步行砖面接续、人行道带在穿越处开口、路缘连续 |
| `task-6-junction-mixed-after.png` | 步行路已切浅冷灰混凝土、**路口仍归沥青归属未变**、人行道开口对齐、无叠面 |

观察项（非阻塞）：①混凝土步行横向分格缝对比度偏弱；②路缘石与浅灰人行道色系区分
偏弱（车行 0.15 石宽结构可辨）；③人行道 0.13m 高差俯视视角不可辨（数值已单测锁定，
侧视截图未取——「未验证」）。均记微调候选，不阻塞本任务。

## 偏差记档

1. **materialRegistry.ts 修改不在计划 Task 6 Files 列表**（Task 5 同型先例）：四预设
   路面/人行道的材质视觉配方单源必须落在 materialRegistry（查看器导出 ZIP 闭包内，
   快照 manifest 携带 role+preset → 查看器同路由），生成侧 roadPresets.ts 只持表面 id；
   两表 id 由单测交叉锁定。ZIP 闭包未新增文件（materialRegistry 原已入清单）。
2. **路缘配方消费粒度＝网络级**：路缘带宽取网络内最高优先级预设（混合＝车行 0.15；
   纯步行＝0.08 与阶段 1 逐位一致），非逐段差异化——单条连续路缘带在预设交界处无法
   无缝变宽，按归属规则取整到网络级记档；逐段差异化路缘延后不实现。
3. **人行道带生成语义**：车行并集外扩膨胀−路面并集——沿全周生成（路端头也被人行道
   包过）、内环洞同侧随膨胀语义成带；穿越步行路在带上开口（步行面低于人行道 0.07m，
   过渡处为小台阶读向）。步行预设不设人行道（配方字段齐全、取 null——对「各含人行道
   配方」的工程解读）。
4. **预设切换重置宽度**：`setPathPreset` 单命令同写配方默认宽度（预设＝完整配方，
   与区域类别切换重置预设同构）；用户自定义宽度在切预设时被覆盖，撤销可恢复——记档
   为定义行为。
5. **修复既有隐性缺陷（阶段 1 同型隐患）**：`THREE.ShapeGeometry` 对每个 shape 生成
   一个 materialIndex 组——多段铺装层（步行层被路口切成两段）组索引越界致单材质消费
   面拾取崩溃/第二段零绘制；统一改写全区间单组（Task 5 广场同型定档）。阶段 1「两条
   分离道路」路径同型隐患一并修复（全量 e2e 80/80 无回归佐证）。
6. **e2e 归属规则断言面**：sceneReconciler 对 owner 整体重建（artifact 逐个重建，
   uuid 必变），「步行预设切换不触碰车行几何」以 bounds 内容指纹恒等断言＋路口差分
   截图承接；面积级无叠面/归属证明在定向 unit（Clipper 多边形级）。
7. **测试轮次修正（测试自身预期错误，非产品缺陷）**：①路缘端头 90° miter 外推＝
   0.15×√2 非 0.15；②bounds 数组下标序（[minX,minY,minZ,maxX,maxY,maxZ]）；③store
   测试跨例污染（resetStoreWith 改用 `createDefaultProject()`）。另 e2e 初轮暴露缺陷⑤
   并以临时探针定位（vitest 复现射线崩溃 → 全区间组修复 → 探针删除）。

## 未验证项

- 重门面（lint／check:isolation／build／全量 e2e heavy+perf／独立评审）归任务边界由
  编排器执行——本任务未跑（全量 default e2e 与全量 unit 为超出轻门的自主回归）。
- 查看器导出侧道路表面 shader 材质未单独出查看器截图验证（manifest role+preset 链路
  与广场同构；Task 5 同项观察）。
