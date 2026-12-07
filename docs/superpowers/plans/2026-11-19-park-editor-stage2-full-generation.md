# Park Editor Stage 2 完整首版生成能力实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在阶段 1 薄链路上交付完整首版生成能力：N027 三区停靠 UI 基线、五类区域及全部预设、道路四预设、围墙、绿篱、T 字与端点连接、轮廓边线转路径快照、停车场布局、派生资产整体脱离、双档实例性能验收，并完成阶段 1 遗留清理。

**Architecture:** 设计源仍是唯一项目事实。新增能力沿既有主数据流：类别与预设仍是设计源字段，区域/路径生成经既有 Dedicated Worker（请求类型扩展），主线程经 `sceneReconciler` 按稳定业务 ID 局部替换。新增两块横切基建：①类别生成注册表（`regionCatalog`/路径预设配方）取代阶段 1 的花坛专用分支；②空间分块实例化与 LOD（N024），花坛/绿篱带散布与基准场景统一走分块实例池，查看器快照升 v2 携带分块与 LOD 数据。

**Tech Stack:** 沿阶段 1（TypeScript、React、Zustand、Three.js/WebGL2、Dedicated Web Worker、ClipperLib、IndexedDB、fflate、Vitest、Playwright）；变换 gizmo 使用 Three.js 自带 `TransformControls`（`three/examples`，非新依赖）。

**Spec:**
- `docs/superpowers/specs/2026-11-16-park-rapid-editor-design.md`（§4.4–4.7 预设面、§5 UI 基线〔N027 修订版〕、§8.2 双档性能、§10 阶段 2）
- `DECISIONS.md` N001–N027
- 前置计划：`docs/superpowers/plans/2026-11-17-park-editor-stage0-ui-foundation.md`、`2026-11-17-park-editor-stage1-thin-slice.md`

**2026-11-19 用户十项前置裁定（grill-me，本计划依据）:**
1. N027 UI 基线并入本计划并排在最前（Task 1–2）。
2. 阶段 1 遗留按 ①–⑤ 全部纳入（映射见各任务）；仅「e2e 经 DEV 模块路径直读 store」继续延后记档。
3. 性能冒烟前置（Task 3，UI 基线后），正式冻结验收收口（Task 14）。
4. 基准场景用现有三资产（香樟＋芒草/葱莲）；预设所需新资产照常按需迁移。
5. 独显档＝本机 NVIDIA RTX 2080 Ti；核显档机型待用户提供，正式验收前冻结。
6. 开工前先提交阶段 0+1 成果（切分方案报用户批准）；此后每任务一提交。
7. 两个中期过目点：Task 2 后（UI 基线）、Task 3 后（性能冒烟）。
8. 轻门每任务＋重门关键节点（定义见 Global Constraints）。
9. 任务骨架与顺序＝本计划 Task 1–14。
10. 新资产选型由本计划直接指定旧区迁移候选（见 Task 5/8），用户审计划时确认。

**2026-11-20 评审修订（grill-me 终审七项裁定，本版依据；只改本计划，不动规格/DECISIONS/阶段 0-1 计划）:**
1. Task 3——LOD 命名全链统一 `level` 族（废除 `lodLevel`）；多档 LOD＝同一设计对象的不同表现（单 Artifact/单缓存条目/单实例源，`lods` 按档几何表）；Files 补 `domain/generation.ts`、`artifactCache.ts`、`viewer-template/src/snapshotLoader.ts`；验收升级为「生成→缓存→保存→加载→切换」全链。
2. Task 4/7/8——材质 Role 单源 `MATERIAL_ROLES`/`MaterialRole`（`domain/generation.ts`，manifest v2 role 类型化，禁止生成器自定义角色字面量）；类别目录数据保持全量，可生成显示＝已注册 builder 派生（渐进点亮），未注册类别不可见不可触发。
3. Task 9——道路按连通分量划分、只重算受影响网络（分量 owner 由成员道路 ID 确定性推导；连通分量粒度＝N011「受影响路段和相连路口」首版落地粒度，记档不改 N011 原文），替换单一 `path-network:main` 全网整体重算。
4. Task 12——严守 spec §4.7：仅整体脱离资产层、不做逐株脱离；实例身份只存在于脱离命令边界（稳定序枚举＋稳定独立 ID＋撤销栈映射；撤销时源已变化以源当前状态恢复派生；重做复用原 ID）。
5. Task 13——接触阴影验收降为视觉观察指标（固定 seed/机位/环境对比截图＋人工判读，N026 口径）；不设数值门槛（规格无该数值要求，非规格偏离；同日二轮修订进一步取消数值测量，见下）。
6. Task 1——参考底图场景树语义钉死：单一节点、可选中、选中展示既有底图属性面、显隐走图层开关、描摹期默认锁定；底图删除出口首版不提供（用户裁定延后记档）。
7. Task 14——黄金路径双文件：新增 `stage2-golden-path.spec.ts` 覆盖阶段 2 全链；`stage1-golden-path.spec.ts` 原样保留作既有功能回归。

**2026-11-20 定点修订二轮（六项核对后用户裁定；只改本计划，不重排/不增任务、不动规格与 DECISIONS）:**
1. Task 13——取消亮度比测量与测量条件记录（ROI/公式等），验收纯视觉观察（固定 seed/机位/环境截图＋人工判读）；0.87 仅作阶段 1 历史记录。
2. Task 1——底图选择正式化：`Selection` 联合扩展 `reference-image` kind，沿用既有 `ReferenceImage` 数据不建新业务对象；图层可见性为唯一权威入口（属性面显隐走同一图层开关，节点 `visible` 仅反映有效态）；不增删除功能。
3. Task 3——LOD 缓存规则：同 Owner 同修订号部分档合并保留有效档、修订号变化旧档全失效禁混版；缓存缺失档可再补齐、快照 manifest 只记实含档位；`lods` 与 `level` 标量字段归属划清；按资产声明可用档位、缺档就近回退；不要求迁移资产补齐三档；测试并入既有文件。
4. Task 9——旧分量 Owner 清理：缓存与场景几何清除、在途任务失效防迟到写回；连通判定沿用既有交点检测与吸附容差。
5. Task 12——撤销映射生命周期：映射仅存在会话撤销/重做中，保存只存独立资产 ID/变换/图层，重开不恢复撤销历史（N014）。
6. Task 2——缩略图按需生成（展示时渲染＋内存缓存＋空闲分帧先占位后填充），不再启动时全量渲染；无缩略图服务/数据库。

**2026-11-20 无人值守裁定（第三轮，用户指令；取代本文件所有「暂停等用户」语义，记档取代关系如下）:**
1. 执行形态＝无人值守工作流：唯一人工触点＝开工前用户对工作流脚本的确认；确认后 14 任务全自动推进（含每任务质量门、重门独立评审与处置、每任务一次 git 提交）。
2. 两个中期过目点（Task 2/Task 3 重门后）改由独立过目 agent 判读，取代 2026-11-19 裁定 7 与 Global Constraints 的「等用户放行」：材料清单不变（①三区布局/导航/gizmo/卡片截图集；②两档帧率数据/密集区画面/LOD 切换帧/迭代记录），PASS 自动继续；FAIL 处置循环上限 2 轮，仍不过由仲裁 agent 裁定（追加修复轮/按记档偏差接受/如实终止并留报告），不暂停等用户；过目材料照常归档供用户事后复核。
3. Task 3 Step 6 不达标路径由仲裁 agent 裁定，取代「停下向用户上报裁定」：迭代手段仍限 N024/N025 清单（块大小/LOD 阈值/阴影分级/分辨率），累计轮数上限 4；仍不达标则如实标「未达标」收口并留完整迭代史，不伪造数字、不以独显代测。
4. Task 14 Step 1 冻结清单改为自动采集冻结（独显/驱动/OS/Chrome/分辨率/画质档/p95 操作集与样本数/seed/资产构成），核显档沿既有兜底标「未验证—待硬件」；冻结结果写入验收报告供用户事后复核。

## Global Constraints

- 只在 `park-editor/` 内实现；不得 import、引用或运行旧区代码、配置、脚本和资源。旧资产只按本计划列出的文件复制到新区薄适配（来源与许可记录到 `docs/acceptance/stage2/asset-migration.md`），旧区保持原样。
- 不保存资产库版本；打开项目始终用当前最新生成器重算。不新增 npm 依赖（TransformControls 属 three 包内模块）。
- **Git 节奏（2026-11-19 用户裁定）**：开工前先按用户批准的切分方案提交阶段 0+1 成果；此后每任务通过其质量门后提交一次（`git add park-editor/ + 本任务文档`，message 注明任务号）。不 push；不提交主仓旧区任何改动。
- **质量门（2026-11-19 用户裁定「不要过度质量门，关键节点即可」）**：
  - **轻门（每任务）**：`npm run typecheck` ＋受影响的 `npm run test:unit`；UI/交互任务另跑受影响的 `npm run test:e2e`。不做独立评审。
  - **重门（关键节点：Task 2、3、5、8、11、13 完成时与 Task 14）**：`lint`＋`typecheck`＋`check:isolation`＋全量 `test:unit`＋全量 `test:e2e`＋`build`，并由独立评审员对 diff 做一轮评审（结论必须逐条处置）。全量 e2e 失败时先单跑复核再判（阶段 1 既例）。
  - Task 2、3 重门通过后各由独立过目 agent 按过目清单判读（2026-11-20 无人值守裁定；材料归档供用户事后复核）：PASS 自动继续；FAIL 处置循环上限 2 轮，仍不过由仲裁 agent 裁定，不暂停等用户。
- 每任务只报告实际执行结果；未执行项明确标为未验证。测试证据写入 `park-editor/docs/acceptance/stage2/`。
- 不停止用户已有服务或页面；测试只用 Playwright 自起 WebServer/浏览器并清理。调试只清理本任务启动的进程。
- 性能实测不得用 headless 软件渲染冒充；冒烟与正式验收都以真实 GPU、真实浏览器窗口执行并记录设备与驱动。
- 阶段 3（SVG/GeoJSON）不在本计划范围，不预设其接口。

## File Structure

在阶段 1 文件之外新增或修改（按任务；`*` 为修改）：

```text
park-editor/
  src/
    domain/
      generation.ts                  # * T3 GeneratedArtifact lods 多档载荷；T4 MATERIAL_ROLES 单源
    generation/
      regionCatalog.ts               # T1…T12 类别生成注册表（区域五类）
      grassRegion.ts                 # T4 草地
      waterRegion.ts                 # T4 水面
      plazaRegion.ts                 # T5 广场
      roadPresets.ts                 # T6 道路四预设配方
      wallPath.ts                    # T7 实体围墙/铁艺围栏
      hedgePath.ts                   # T8 连续修剪绿篱体+有机绿篱带轨道
      parkingLayout.ts               # T11 停车布局纯函数
      edgeReuse.ts                   # T10 轮廓边线→路径快照纯函数
      benchmarkRecipe.ts             # T3 双档固定 seed 基准配方
      generation.worker.ts           # * 请求类型扩展（类别/levels LOD 档）
      generationController.ts        # * 注册表派发+分块资产编排；T9 连通分量 owner 派发
      artifactCache.ts               # * T3 按 owner 存取多档载荷
      roadNetwork.ts                 # * T9 连通分量划分＋T 字/端点连接与 junction kind
      flowerbed.ts                   # * T5 formal-bed 预设分支
    instancing/
      chunkGrid.ts                   # T3 空间分块与块包围体
      instancedPool.ts               # T3 块级 InstancedMesh+LOD 滞后+裁剪
    runtime/
      transformGizmo.ts              # T2 Q/W/E/R 变换接线
      cameraController.ts            # * T2 中键环绕/Shift 平移手势
      drawingController.ts           # * T2 locked 消费、T7 路径类别、T10 边线复用交互
      sceneReconciler.ts             # * T3 消费分块实例池；T9 多网络 owner 消费
    state/editorStore.ts             # * 三区布局/折叠/资产库/工具/路径类别状态
    ui/
      SceneTree.tsx                  # T1 对象级场景树+图层入口
      AssetLibrary.tsx               # T2 底部资产库卡片
      ContextPanel.tsx               # * T1 单一上下文；T6/T7/T8/T10/T11/T12 各属性面
      StatusBar.tsx                  # * T2 生成中状态
      Drawers.tsx                    # * T1 拆除（功能并入 SceneTree/全局属性）
    assets/
      catalog.ts                     # * 新资产条目+缩略图引用
      thumbnails.ts                  # T2 卡片缩略图离屏渲染
      geometryRegistry.ts            # * 新物种+LOD 档
      materialRegistry.ts            # * 新 role（水/铺装/墙体/绿篱）+新物种材质
      legacy/tree/shrub/shrubShapeProfile.ts   # T8 新家族共享 profile
      legacy/tree/euonymus/                    # T8 冬青卫矛（4 文件）
      legacy/tree/hemerocallis/               # T5 萱草（4 文件）
      legacy/tree/ophiopogon/                # T5 麦冬（4 文件）
    snapshot/
      manifest.ts                    # * v2：分块/LOD/新材质描述
      snapshotBuilder.ts             # * T13 路径自检等修复
    persistence/recoveryDb.ts        # * T13 多项目残留
    persistence/recoveryService.ts   # * T13 单例化
  viewer-template/src/viewer.ts      # * T3 分块加载+LOD 策略
  viewer-template/src/snapshotLoader.ts # * T3 v2 分块/LOD 快照加载
  tests/unit/（各任务同目录镜像）
  tests/e2e/（layout*、navigation-transform、asset-library、perf-benchmark、grass-water、plaza-formal-bed、road-presets、wall、hedge、junction-extensions、edge-reuse、parking、detach、hygiene、stage2-golden-path）
  docs/acceptance/stage2/
```

---

## 批次 A：N027 UI 基线（过目点①）

### Task 1: 三区停靠布局、场景树与单一上下文属性

**Files:**
- Create: `park-editor/src/ui/SceneTree.tsx`、`park-editor/src/domain/sceneTree.ts`
- Modify: `park-editor/src/App.tsx`、`park-editor/src/styles.css`、`park-editor/src/state/editorStore.ts`、`park-editor/src/ui/ContextPanel.tsx`
- Remove: `park-editor/src/ui/Drawers.tsx`（图层/场景功能并入 SceneTree）
- Test: `park-editor/tests/unit/sceneTree.test.ts`、`park-editor/tests/e2e/layout.spec.ts`

**Interfaces:**
- Consumes: 设计源 `ParkProject`、图层系统、语义命令选择入口。
- Produces: `buildSceneTree(project): SceneTreeNode[]`（纯函数）；`ui.layout = { sceneTreeCollapsed: boolean; contextCollapsed: boolean; assetLibraryCollapsed: boolean }`；右栏容器（上场景树 40%／下上下文 60%，各自可折叠、折叠后另一区占满）；底部资产库停靠容器（展开约 280px、可折叠成窄条，本任务只交付容器与折叠行为，卡片内容归 Task 2）。

**Steps:**

- [ ] **Step 1: 写场景树推导失败测试**：`buildSceneTree` 依次产出：项目底座（固定节点，不可删）、五个图层分组、各分组下区域/路径/独立资产/参考底图节点；节点带 `kind/id/name/layerId/visible`；空项目只含底座与图层。选中节点触发既有选择命令；显隐走图层开关（不做对象级显隐）。参考底图语义（2026-11-20 裁定＋二轮细化）：底图为场景树单一节点（图层分组下），沿用既有 `ReferenceImage` 项目数据、不新增业务对象；选择＝在既有 `Selection` 联合（现 `'region' | 'path' | 'asset'`）中扩展 `reference-image` kind，场景树点击底图节点即设置该选择，右侧展示既有底图属性面（变换/透明度/显隐/复位，不扩参数）；图层可见性为唯一权威控制入口——底图属性面的显隐操作调用同一图层开关，场景树节点 `visible` 仅反映有效显示状态；描摹期默认锁定（spec §7.1）；底图删除出口首版不提供（延后记档）。
- [ ] **Step 2: 确认红灯** `npm run test:unit -- tests/unit/sceneTree.test.ts`。
- [ ] **Step 3: 实现纯推导与三区 Grid**：CSS Grid 改为 顶栏/左工具栏/（视口+右栏）/底部资产库/状态栏；右栏内部 flex 纵向 40/60 两块，各自折叠按钮，折叠时另一块 `flex:1` 占满；上下文属性不随选择自动开合（保持用户折叠态）。pure3d 仍隐藏全部 UI。旧 `Drawers.tsx` 移除，图层入口在场景树顶部，收进右栏。
- [ ] **Step 4: 单一上下文属性**：`ContextPanel` 改为单内容切换——选中对象（沿既有区域/路径/资产/底图属性面，本任务不扩参数）、正在绘制/放置（当前工具与预设）、空闲＝园区全局属性（项目名称、单位、场地概况、环境、网格、参考底图入口）。删除并列标签/重复入口。
- [ ] **Step 5: e2e 与轻门**：更新 `layout.spec.ts`——三区默认全开；折叠场景树→属性占满；折叠属性→场景树占满；底部折叠成窄条再展开；场景树点选区域→视口选中同步；场景树点选参考底图→右侧显示既有底图属性面；图层显隐生效；pure3d 全隐。跑 `npm run test:e2e -- tests/e2e/layout.spec.ts && npm run test:unit -- tests/unit/sceneTree.test.ts && npm run typecheck`。

### Task 2: 场景导航、Q/W/E/R 变换 gizmo、资产库卡片与状态栏（重门①＋过目①）

**Files:**
- Create: `park-editor/src/runtime/transformGizmo.ts`、`park-editor/src/ui/AssetLibrary.tsx`、`park-editor/src/assets/thumbnails.ts`
- Modify: `park-editor/src/runtime/cameraController.ts`（或既有相机模块）、`drawingController.ts`、`editorStore.ts`、`LeftToolbar.tsx`、`StatusBar.tsx`、`App.tsx`
- Test: `park-editor/tests/unit/transformCommit.test.ts`、`park-editor/tests/e2e/navigation-transform.spec.ts`、`park-editor/tests/e2e/asset-library.spec.ts`

**Interfaces:**
- Consumes: 语义命令、`coalesceKey` 手势合并、`ArtifactCache` 就绪态。
- Produces: `TransformGizmo.activate(mode:'translate'|'rotate'|'scale')`、`commitTransform(target, delta, gestureId)`；缩略图 `getAssetThumbnail(assetId): Promise<string>`（按需离屏渲染＋内存缓存，dataURL）；ToolId 删除 `'pan'`。

**Steps:**

- [ ] **Step 1: 写变换提交失败测试**：区域整体移动/旋转/等比缩放各一条命令（一次拖拽合并，`coalesceKey` 同手势）；非等比缩放对区域/路径不可达（gizmo 统一模式）；独立资产三变换齐备；变换提交后触发所属 owner 重算请求；撤销一次恢复变换前状态。
- [ ] **Step 2: 确认红灯** `npm run test:unit -- tests/unit/transformCommit.test.ts`。
- [ ] **Step 3: 导航手势**：左键只留选择与工具交互；中键拖拽环绕、Shift＋中键平移、滚轮缩放；无中键以 Ctrl＋左键平移兜底；删除「平移」工具按钮与 ToolId；工具/绘制激活时 Esc 与右键取消回选择工具。参考底图 `locked=true` 时底图手势（拖动/缩放/旋转）全部禁用但导航可用（消费阶段 1 遗留 `locked` 字段）。
- [ ] **Step 4: TransformControls 接线**：W/E/R 切换 translate/rotate/scale 模式，Q 回选择；gizmo 作用于当前选择：独立资产直接变换；区域/路径作用于代理 Object3D，`mouseUp` 提交整体变换命令并按当前预设重算（松手重算、一次拖拽一条撤销）。旋转/缩放锚点＝对象包围盒底面中心。
- [ ] **Step 5: 资产库卡片**：底部停靠面板渲染资产卡片＝缩略图预览＋卡上预设选择（下拉/分段）；缩略图按需生成（2026-11-20 二轮裁定）——卡片需要展示时才离屏渲染（固定灯位机位、透明底）生成 dataURL 并内存缓存，同一资产不重复渲染；空闲分帧生成、先占位后填充（迁移后目录已达 84 条，不再启动时全量渲染）；不引入缩略图服务、数据库或持久缓存。点卡片进入放置工具（携带所选预设），选择资产后库保持展开。不做筛选/搜索/收藏/右键/拖拽（N027 后置）。
- [ ] **Step 6: 状态栏与定档**：状态栏＝光标坐标、绘制中长度/面积、选中对象数、单位；存在 pending 生成时显示「生成中…」（修复打开项目后瞬时缺状态遗留）。顶点手柄对比度定档：调大句柄尺寸/对比色并以截图对比留档（阶段 1 遗留③之一）。
- [ ] **Step 7: 轻门＋重门①**：`npm run test:e2e -- tests/e2e/navigation-transform.spec.ts tests/e2e/asset-library.spec.ts && npm run typecheck` 后跑全量重门（lint/typecheck/check:isolation/全量 unit/全量 e2e/build）＋独立评审一轮，处置评审意见；提交本任务；**过目①交独立过目 agent 判读**（三区布局、导航、gizmo、卡片的截图集＋dev server 指引；PASS 自动继续，FAIL 走处置循环与仲裁，材料归档供用户事后复核——2026-11-20 无人值守裁定）。

---

## 批次 B：性能基建与双档冒烟（过目点②）

### Task 3: 分块实例化、LOD、基准场景脚手架与双档冒烟（重门②＋过目②）

**Files:**
- Create: `park-editor/src/instancing/chunkGrid.ts`、`park-editor/src/instancing/instancedPool.ts`、`park-editor/src/generation/benchmarkRecipe.ts`、`park-editor/tests/e2e/perf-benchmark.spec.ts`、`park-editor/docs/acceptance/stage2/perf-smoke.md`
- Modify: `src/domain/generation.ts`（`GeneratedArtifact` 多档 `lods` 扩展）、`src/generation/artifactCache.ts`（按 owner 存取多档载荷）、`src/assets/geometryRegistry.ts`（补 LOD 档）、`src/generation/generation.worker.ts`、`generationController.ts`、`src/runtime/sceneReconciler.ts`、`src/snapshot/manifest.ts`、`snapshotBuilder.ts`、`viewer-template/src/viewer.ts`、`viewer-template/src/snapshotLoader.ts`（v2 加载）、`playwright.config.ts`（e2e 降载开关）
- Test: `park-editor/tests/unit/chunkGrid.test.ts`、`tests/unit/instancedPool.test.ts`

**Interfaces:**
- Consumes: `GeneratedArtifact`（扩展多档载荷 `lods` 与分块实例表）、`ArtifactCache`（一 owner 一条缓存，载荷含全部已请求档位）。
- Produces: `buildChunkGrid(instances, cellSize): Chunk[]`；`InstancedPool.sync(chunks)`（块级 frustum＋距离裁剪、块内按 `(assetId,preset,level)` 组 `InstancedMesh`、LOD 距离切换带滞后）；`BENCHMARK_RECIPES: { '20k-igpu'; '100k-dgpu' }`（固定 seed 三资产混合配方）；快照 manifest v2（分块/按档几何）。
- 命名与语义（2026-11-20 裁定）：LOD 字段全链统一 `level` 命名族——标量 `level: ProceduralLevel`（沿阶段 1 契约）、Worker 请求 `levels?: ProceduralLevel[]`（缺省＝全三档，单次执行返回所请求各档）、多档载荷 `lods`（按 `ProceduralLevel` 寻址的几何表，仅资产实例类 artifact；表面/构造类维持单 `geometry`）；禁止 `lodLevel` 命名。多档 LOD＝同一设计对象的不同表现（单 Artifact、单缓存条目、单实例源），不是多个独立资产；材质按 `(assetId,preset,level)` 共享（N025）。
- LOD 缓存与档位规则（2026-11-20 二轮裁定）：字段归属——多档实例类 artifact 只以 `lods` 承载几何，不设语义不明的单一 `level` 标量（`level` 标量仅保留于材质描述符与资产目录声明面）；缓存合并——同一 Owner、同一设计源修订号（N022）的部分档更新合并新档并保留其余有效档，修订号变化时旧版本档位全部失效、禁止混合新旧版本几何；缓存内缺失档位＝可再请求补齐，快照 manifest 只记录实际包含的档位、缺失不冒充（无「待补齐」承诺语义，沿阶段 1「不伪造未生成的 LOD」先例）；可用档位——geometryRegistry/资产目录明确每资产实际支持档位（不要求迁移资产全部补齐三档），LOD 选择只取可用档、缺档就近向较高质量档回退不报错；测试在既有测试文件内覆盖部分档合并、修订号变化失效、快照往返与 LOD 切换，不逐资产建独立测试文件。

**Steps:**

- [ ] **Step 1: 写分块与 LOD 失败测试**：同 cell 实例聚为一 chunk（含包围球）；跨 cell 正确切分；LOD 距离带切换（进入阈值 `d1`、退出阈值 `1.2×d1` 滞后）；块内同 `(assetId,preset,level)` 恰一组；LOD 切换不改变实例业务 ID；裁剪只影响渲染不影响数据；多档全链断言——同一设计对象三档经生成→`ArtifactCache` 缓存→快照保存→`snapshotLoader` 加载→距离切档全链成立（验收不以「Worker 返回多档结果」为满足）；缓存规则断言——同修订号部分档合并保留有效档、修订号变化旧档全部失效（N022）。
- [ ] **Step 2: 确认红灯** `npm run test:unit -- tests/unit/chunkGrid.test.ts tests/unit/instancedPool.test.ts`。
- [ ] **Step 3: LOD 几何补档**：geometryRegistry 为三资产补齐 high/mid/low 三档构建（香樟补 mid/low、芒草葱莲补 low；同一构建器按 level 参数，旧资产本有 LOD 能力）；Worker 请求增加 levels 字段，一次返回该 owner 需要的全部档位。
- [ ] **Step 4: 实例池与接线**：花坛散布产物改走分块（`flowerbed.ts` 输出实例表→`generationController` 组块→`sceneReconciler` 经 `InstancedPool` 建 InstancedMesh；独立资产仍逐个 Mesh）；块大小与 LOD 阈值先取初始值（cell 8m、切换 35m/80m），冒烟后按数据定档并记档依据。
- [ ] **Step 5: 基准配方与冒烟 e2e**：`benchmarkRecipe` 以固定 seed 生成 2 万/10 万实例场景（香樟骨架约 15%＋芒草/葱莲地表覆盖约 85%，穿越密集区相机路径，覆盖草地/广场地面）；`perf-benchmark.spec.ts` 页内 rAF 采样：预热 10s 后连续 60s，输出平均 fps/分位数与渲染统计，写入 `perf-smoke.md`。e2e 降载开关：非性能 spec 在测试模式挂起连续渲染（仅交互/变更时渲染一帧）＋截图等待改页内采样（阶段 1 遗留④，替换轮询）。
- [ ] **Step 6: 冒烟执行**：本机 RTX 2080 Ti 实测 2 万与 10 万两配方（真实浏览器、1920×1080），记录帧率与画面截图；核显档因机型未定暂缓（记「待机型」）。任一档平均 fps＜30 时按 N024/N025 手段迭代（块大小/LOD 阈值/阴影分级/分辨率），两轮迭代仍不达标交仲裁 agent 裁定（手段不变、累计轮数上限 4；再不达标则如实标「未达标」收口并留完整迭代史——2026-11-20 无人值守裁定）；迭代过程如实记档。
- [ ] **Step 7: 查看器同步**：快照 v2 携带分块与各 LOD 几何，viewer-template 加载器按同一策略组块、切档与裁剪（N024/N026 查看器沿用）；同机位对照截图留档。
- [ ] **Step 8: 轻门＋重门②＋过目②**：全量重门＋独立评审；提交本任务；**过目②交独立过目 agent 判读**（两档帧率数据、密集区画面、LOD 切换帧、迭代记录；PASS 自动继续，材料归档供用户事后复核——2026-11-20 无人值守裁定）。

---

## 批次 C：面状类别补齐

### Task 4: 类别生成注册表、草地与水面

**Files:**
- Create: `park-editor/src/generation/regionCatalog.ts`、`grassRegion.ts`、`waterRegion.ts`
- Modify: `src/domain/generation.ts`（建 `MATERIAL_ROLES` 单源）、`generation.worker.ts`、`generationController.ts`、`materialRegistry.ts`（改消费 `MaterialRole`）、`ContextPanel.tsx`（类别参数面）
- Test: `park-editor/tests/unit/regionCatalog.test.ts`、`tests/unit/grassWater.test.ts`、`tests/e2e/grass-water.spec.ts`

**Interfaces:**
- Consumes: `Region`、`REGION_PRESET_CATALOG`（目录数据保持全量五类不动）。
- Produces: `registerRegionBuilder(category, builder)`；`buildGrassRegion(region, preset)`、`buildWaterRegion(region, preset)`（Worker 端纯函数，返回几何＋材质描述＋可选实例表）；草地/水面进入「选类别即生成、换预设原位重算」。
- Role 单源（2026-11-20 裁定）：`MATERIAL_ROLES` 常量＋`MaterialRole` 派生 union 单源于 `domain/generation.ts`；`GeneratedArtifact.role`、materialRegistry 描述符、manifest v2（role 自裸 `string` 类型化）与全部生成器只消费该单源，禁止生成器自定义材质角色字面量；本任务扩 `grass`/`water`/`waterShore`（T7 扩 `wall`、T8 扩 `hedge`）——新增 Role 时生成/缓存/序列化/加载/渲染链路由编译期强制一致。
- 类别注册≠生成能力（2026-11-20 裁定）：UI 可生成类别列表＝已注册 builder 派生，渐进点亮（本任务亮草地/水面，T5 亮广场，T11 亮停车场）；未注册类别不可见、不可触发无效生成；注册表内部保留中性轮廓守卫（未注册类别不提交 Worker）。

**Steps:**

- [ ] **Step 1: 写注册表与生成失败测试**：已注册类别（花坛/草地/水面）进入可生成列表；未注册类别（广场/停车场）不显示、不可触发且注册表守卫不提交 Worker；`MaterialRole` 单源断言（materialRegistry/manifest 与 domain 同源、生成器无本地角色字面量）；草地在两预设下产出草皮层几何与材质描述（与场地齐平、噪声参数差异）；水面产出盆体（下沉深度参数）＋水面材质＋驳岸差异（自然＝渐变驳岸带／硬质＝硬质收边）；seed 恒定输出恒定。
- [ ] **Step 2: 确认红灯** `npm run test:unit -- tests/unit/regionCatalog.test.ts tests/unit/grassWater.test.ts`。
- [ ] **Step 3: 实现**：`generationController` 撤除花坛专用分支改注册表派发；草地＝齐平草皮层（y 偏移防 z-fight）＋程序化草纹/粗糙度噪声＋轻微起伏（幅度 2–5cm，纯视觉不作高程输入）；水面＝浅水盆体（壁面＋底）＋半透明水面材质＋轻微水波噪声；自然驳岸带 0.4m 渐变，硬质驳岸直壁收边。材质描述走 materialRegistry 新 role（`grass`/`water`/`waterShore`）。
- [ ] **Step 4: e2e 与轻门**：绘制→选草地/水面→立即生成；换预设原位重算；参数（下沉深度/起伏）可调；撤销/重做覆盖类别与预设变更；水面近景截图留档。`npm run test:e2e -- tests/e2e/grass-water.spec.ts && npm run typecheck`。

### Task 5: 广场四预设与规则花坛（含新资产迁移）（重门③）

**Files:**
- Create: `park-editor/src/generation/plazaRegion.ts`、`src/assets/legacy/tree/hemerocallis/*`（4 文件）、`src/assets/legacy/tree/ophiopogon/*`（4 文件）
- Modify: `flowerbed.ts`（formal-bed 分支）、`geometryRegistry.ts`、`materialRegistry.ts`、`catalog.ts`、`viewerZip.ts`（raw 清单增列）
- Test: `park-editor/tests/unit/plazaFormalBed.test.ts`、`tests/unit/assetMigration2.test.ts`、`tests/e2e/plaza-formal-bed.spec.ts`

**Interfaces:**
- Consumes: 注册表、旧区萱草 `asset_herb_hemerocallis` 与麦冬 `asset_herb_ophiopogon`（同家族，共享依赖已在 legacy/ 就位，每属仅复制 Geometry/Materials/ShapeProfile＋materialDomains 四文件）。
- Produces: 广场四预设（混凝土默认/透水砖/石材/沥青）完整构造；花坛 `formal-bed`＝规则行列种植（萱草主植＋麦冬镶边）＋硬质边缘；两新资产进入资产库卡片（缩略图/预设/放置）。

**Steps:**

- [ ] **Step 1: 写广场与规则花坛失败测试**：四预设各有铺装层＋分格/砖缝差异（混凝土大格/透水砖小格/石材错缝/沥青无格）＋收边；表面轻微变化；`formal-bed` 下散布为规则行列（行距/列距参数、萱草为主体、麦冬沿边行）且边缘为硬质收边（对照 natural-mixed 的自然散布＋土缘）；seed 确定性；迁移资产 Worker 构建三档 LOD 零错。
- [ ] **Step 2: 确认红灯**，然后复制迁移两属文件并接线（沿 Task 3 的 geometryRegistry 模式；记录来源与许可到 `asset-migration.md`）。
- [ ] **Step 3: 实现广场与规则花坛**：铺装分格用几何＋材质双承载（格线入 shader，UV 按世界坐标）；formal-bed 行列生成器（含边界裁剪，不出半截株）；边缘石块视觉定档（阶段 1 遗留「0.08m 不可辨」：加高/加对比两方案截图对比，按对比结果定档并记档）。
- [ ] **Step 4: e2e 与轻门**：广场四预设切换原位重算；formal-bed 与 natural-mixed 并排差分截图；两新资产卡片放置/变换。跑受影响 e2e＋typecheck。
- [ ] **Step 5: 重门③**：全量门＋独立评审，处置意见后提交。

---

## 批次 D：线状类别

### Task 6: 道路四预设差异化

**Files:**
- Create: `park-editor/src/generation/roadPresets.ts`
- Modify: `roadNetwork.ts`（预设材质/宽度消费）、`drawingController.ts`（绘制携带预设）、`ContextPanel.tsx`（道路预设可选）
- Test: `park-editor/tests/unit/roadPresets.test.ts`、`tests/e2e/road-presets.spec.ts`

**Interfaces:**
- Consumes: 既有 `generateRoadNetwork`（并集路面/路缘/人行道）。
- Produces: `ROAD_PRESETS`（透水砖步行默认 2m／混凝土步行 2m／沥青车行 6m／混凝土车行 6m，各含材质、路缘与人行道配方）；路口铺装归属规则＝车行＞步行、同级取先建道路（记档）；绘制中可选类别+预设。

**Steps:**

- [ ] **Step 1: 失败测试**：四预设各产出对应路面/路缘/人行道材质描述与默认宽度；预设切换原位重算；混合等级相交时路口按归属规则取预设且整体重算无叠面；撤销/重做覆盖预设变更。
- [ ] **Step 2: 确认红灯 → 实现**：预设配方表＋绘制入口（draw-path 携带当前类别/预设）＋ContextPanel 道路预设下拉激活（替换静态文本）。
- [ ] **Step 3: 轻门**：受影响 e2e（四预设中远距截图、路口差分）＋unit＋typecheck。

### Task 7: 围墙（实体围墙＋铁艺围栏）

**Files:**
- Create: `park-editor/src/generation/wallPath.ts`
- Modify: `src/domain/generation.ts`（`MATERIAL_ROLES` 扩 `wall`）、`generation.worker.ts`/`generationController.ts`（wall 类别）、`drawingController.ts`、`ContextPanel.tsx`（墙参数：高度/厚度/柱距）
- Test: `park-editor/tests/unit/wallPath.test.ts`、`tests/e2e/wall.spec.ts`

**Interfaces:**
- Consumes: 路径设计源、wall 类别类型（已存在于 schema）。
- Produces: `buildWallPath(path, preset)`——实体围墙＝基础＋连续墙身＋压顶；铁艺围栏＝按柱距立柱＋重复栏板模块；两者均沿路径连续、转角封闭；不参与路网。

**Steps:**

- [ ] **Step 1: 失败测试**：两预设沿折线路径产出连续构造（分段间无缝隙/悬空，端头封边）；柱距参数生效且端柱对齐；高度/厚度可调；转角处墙身连接自然；撤销/重做；seed 确定。
- [ ] **Step 2: 确认红灯 → 实现**（Worker 端纯几何，材质走新 role `wall`）＋绘制入口与属性面。
- [ ] **Step 3: 轻门**：受影响 e2e（围墙直线/L 形/端头近景截图）＋unit＋typecheck。

### Task 8: 绿篱（连续修剪绿篱＋有机绿篱带，含新资产迁移）（重门④）

**Files:**
- Create: `park-editor/src/generation/hedgePath.ts`、`src/assets/legacy/tree/shrub/shrubShapeProfile.ts`、`src/assets/legacy/tree/euonymus/*`（4 文件）
- Modify: `src/domain/generation.ts`（`MATERIAL_ROLES` 扩 `hedge`）、`generation.worker.ts`/`generationController.ts`、`geometryRegistry.ts`、`materialRegistry.ts`、`catalog.ts`、`viewerZip.ts`
- Test: `park-editor/tests/unit/hedgePath.test.ts`、`tests/unit/assetMigration3.test.ts`、`tests/e2e/hedge.spec.ts`

**Interfaces:**
- Consumes: 路径设计源、旧区冬青卫矛 `asset_shrub_euonymus`（大叶黄杨，唯一 clipped 修剪 preset、致密小叶、中篱语义；迁移＝新家族加 `shrubShapeProfile.ts`＋属内 4 文件；备选珊瑚树 viburnum 记档不迁）。
- Produces: `buildHedgePath(path, preset, params)`——`formal-hedge` 连续修剪绿篱＝沿路径连续植物体（包络＝高度×厚度带噪声，表面叶卡壳层，材质 role `hedge`）；`organic-band` 有机绿篱带＝沿路资产轨道散布冬青卫矛实例（双行错位＋密度参数，走 Task 3 分块实例池）；不参与路网。

**Steps:**

- [ ] **Step 1: 失败测试**：连续绿篱体沿路径成型（包络连续、端头收边、高度/厚度参数、叶卡表面非光面）；有机带实例数随长度与密度线性、行距/错位正确、落地无悬空；两预设切换原位重算；euonymus 三档 LOD Worker 构建零错（含 clipped 预设窄化）。
- [ ] **Step 2: 确认红灯 → 迁移接线**（记录来源/许可）。
- [ ] **Step 3: 实现**＋属性面（高度/厚度/密度）＋e2e（两预设中近景、与围墙并排差分截图）。
- [ ] **Step 4: 重门④**：全量门＋独立评审，处置后提交。

---

## 批次 E–H：路口扩展、边线复用、停车场、脱离

### Task 9: T 字与端点连接、连通网络局部重算与撤销

**Files:**
- Modify: `park-editor/src/generation/roadNetwork.ts`（连通分量划分＋junction 检测扩展）、`generationController.ts`（分量 owner 派发）、`sceneReconciler.ts`（多网络 owner 消费）、`ContextPanel.tsx`
- Test: `park-editor/tests/unit/roadNetworkJunctions.test.ts`、`tests/e2e/junction-extensions.spec.ts`

**Interfaces:**
- Consumes: 既有线段求交与并集路面。
- Produces: junction kind 扩展为 `'cross' | 'tee' | 'corner' | 'end'`（十字/T 字〔端点落于段内〕/拐角〔端点接端点成折角〕/端点对接）；各 kind 路缘与人行道重算不叠面（阶段 1 遗留①闭合）；检测容差参数化（吸附距离）。
- 连通网络局部重算（2026-11-20 裁定，替换单一 `path-network:main` 全网整体重算）：道路按连通关系划分为独立连通网络；`OwnerRef` 沿用 `kind:'path-network'`、id 按分量多例化——分量 ID 由成员道路 ID 排序确定性推导（保存/重开/重生成恒等，N018），道路合并/分离＝产生新分量 ID（定义行为）；道路修改、删除、连接关系变化只重算受影响网络，不连通网络互不影响；不引入通用依赖图。记档：连通分量粒度＝N011「只重算受影响路段和相连路口」的首版落地粒度（网络内并集路面使段级隔离无独立几何意义），不改 N011 原文。
- 旧 Owner 清理（2026-11-20 二轮裁定）：连通分量合并、分离或道路删除后，清理不再存在的旧分量 Owner 的 `ArtifactCache` 缓存与场景几何；旧 Owner 尚未完成的生成任务即时失效，防止迟到结果写回已消亡 Owner（N022「过期丢弃」纳入分量消亡来源）；连通判定沿用既有道路交点检测与吸附容差，不建第二套连接规则。

**Steps:**

- [ ] **Step 1: 失败测试**：T 字（端点在段内容差内）、拐角、端点对接各自归类正确；近距不误判多 kind；三类路口路面/路缘重算且差分截图无叠面；拖动任一相关路径节点→仅其所属连通网络重算→撤销/重做恢复（spec §10 路口验收）。隔离断言三条：①修改某连通网络内道路，只重算该网络（其它网络 artifact 零重生成）；②修改一个独立网络不影响其它独立网络；③删除/新增道路导致连通关系变化时，正确合并/分离受影响网络并更新分量 ID；旧 Owner 清理断言（消亡分量的缓存与场景对象清除）与过期任务结果拒绝断言（迟到结果不写回已消亡 Owner）。
- [ ] **Step 2: 确认红灯 → 实现检测与重算归属**（连通分量划分＋分量 owner 派发替换全网单 owner；补 kind 语义与路缘差异）。
- [ ] **Step 3: 轻门**：受影响 e2e（三 kind 近景截图、节点拖动录迹）＋unit＋typecheck。

### Task 10: 轮廓边线转路径快照

**Files:**
- Create: `park-editor/src/generation/edgeReuse.ts`
- Modify: `drawingController.ts`（边选择/偏移/开口交互模式）、`ContextPanel.tsx`（入口与参数）
- Test: `park-editor/tests/unit/edgeReuse.test.ts`、`tests/e2e/edge-reuse.spec.ts`

**Interfaces:**
- Consumes: `Region.outline`、Clipper 多边形偏移。
- Produces: `chainEdges(outline, startEdge, endEdge): EdgeChain`（外环或连续边链，内环默认不选）；`offsetChain(chain, side:'inner'|'outer', distance): Polyline`；`applyOpenings(polyline, openings): Polyline[]`（开口段移除）；生成＝独立可编辑路径快照（闭合边界→闭合路径／局部边→开放路径，类别由用户后续选择，默认围墙或绿篱由入口按钮决定）；源区域不变、无隐式同步。

**Steps:**

- [ ] **Step 1: 失败测试**：全外环→闭合路径；连续边链→开放路径；内/外偏移方向与距离正确（凹多边形不翻转）；开口切分段数正确；预览态不改设计源；确认才建路径（一条命令可撤销）；源轮廓后续修改不联动快照。
- [ ] **Step 2: 确认红灯 → 实现纯函数与交互**（区域选中→「边线转路径」→点选起止边→偏移/开口滑杆实时预览→确认）。
- [ ] **Step 3: 轻门**：受影响 e2e（预览/开口/确认/撤销链路截图）＋unit＋typecheck。

### Task 11: 停车场布局（重门⑤）

**Files:**
- Create: `park-editor/src/generation/parkingLayout.ts`
- Modify: `regionCatalog.ts` 停车位接线、`ContextPanel.tsx`（布局参数与车位统计）
- Test: `park-editor/tests/unit/parkingLayout.test.ts`、`tests/e2e/parking.spec.ts`

**Interfaces:**
- Consumes: 注册表、`parking` 类别两预设（asphalt-marked 默认/仅铺装）。
- Produces: `layoutParking(outline, params): ParkingResult`——params＝角度（90/60/45/平行）、单双排、主排列方向（0/90°）、边距、车位尺寸（默认 2.5×5.5m）、通道宽度（默认 6m）；result＝车位矩形列表＋通道面＋`stats { stalls; rows; aisles }`；不可完整布局时降级（减车位保通道，或提示不生成半截车位）；标线可关闭（仅铺装）。

**Steps:**

- [ ] **Step 1: 失败测试**：矩形场地 90° 双排布局车位数解析正确（可手算样例钉死）；45°/平行车位形状与通道关系正确；窄场地降级（减排不减半截）；统计数字与列表一致；角度/方向/边距参数敏感；seed 只影响标线噪声不影响布局。
- [ ] **Step 2: 确认红灯 → 实现布局算法**（纯函数：内缩边距→主轴条带切分→排/通道交替→车位填充→降级规则）＋标线几何（白线/角位）＋统计面板。
- [ ] **Step 3: e2e 与轻门**：绘制停车场→默认沥青划线成相；切仅铺装；调角度/双排统计变化；降级提示出现。截图留档。
- [ ] **Step 4: 重门⑤**：全量门＋独立评审，处置后提交。

### Task 12: 派生资产整体脱离

**Files:**
- Modify: `park-editor/src/state/editorStore.ts`（命令）、`generationController.ts`（脱离后散布剔除）、`ContextPanel.tsx`（入口）、`snapshotBuilder.ts`
- Test: `park-editor/tests/unit/detachAssets.test.ts`、`tests/e2e/detach.spec.ts`

**Interfaces:**
- Consumes: `ArtifactCache` 中该 owner 的实例表。
- Produces: `detach-asset-layer` 语义命令——把区域/路径的派生资产实例全部转为独立资产（世界变换、图层与独立资产一致、名称带来源）；执行后该 owner 后续预设/参数修改只重算表面构造不再生成这些资产；区域/路径表面仍归设计源管理；撤销一条命令恢复派生态。身份与撤销语义（2026-11-20 裁定，严守 spec §4.7——仅整体脱离、不做逐株脱离，不为派生实例建持久身份体系）：实例身份只存在于脱离命令边界——按该 owner 当前实例表稳定序枚举，脱离时为每个独立资产分配稳定独立 ID，撤销栈持有「独立资产↔原派生实例」映射；撤销＝删除独立资产、恢复派生态（若源在脱离后已重生成，以源当前状态恢复派生，不回滚源）；重做复用原独立 ID 不重新分配；脱离资产随保存/重开与查看器导出保留。映射生命周期（2026-11-20 二轮裁定）：「独立资产↔原派生实例」映射只存在于当前编辑会话的撤销/重做命令中——保存项目只保存脱离后独立资产的 ID、变换与图层状态，重开后保留独立资产、不恢复撤销历史，重做复用原 ID 仅限当前会话（N014：项目文件不保存命令历史）。

**Steps:**

- [ ] **Step 1: 失败测试**：脱离后独立资产逐株可选可变换；原区域改密度/预设→表面重算而脱离资产不动（diff 断言）；撤销恢复派生关系（改预设又整体重算）；脱离资产随项目保存/重开、进入快照；导出健康检查不受脱离影响；重做复用原独立资产 ID（断言不重新分配）；源在脱离后已重生成时撤销脱离→按源当前状态恢复派生（不回滚源）。
- [ ] **Step 2: 确认红灯 → 实现**（命令补丁＋controller 分支＋UI 按钮「脱离资产层」带确认提示）。
- [ ] **Step 3: 轻门**：受影响 e2e（脱离前后差分截图、撤销链路）＋unit＋typecheck。

---

## 批次 I–J：技术卫生与收口

### Task 13: 技术卫生与阶段 1 遗留清理（重门⑥）

**Files:**
- Modify: `src/runtime/drawingController.ts`（pointercancel）、`src/persistence/recoveryDb.ts`、`recoveryService.ts`、`src/snapshot/snapshotBuilder.ts`、`tests/e2e/viewport.spec.ts`（MOUSE 断言）、`src/snapshot/viewerZip.ts`（冗余三元）、`src/runtime/projectBase.ts` 或光照模块（接触阴影）
- Test: 对应各修复项的单测/e2e 红绿

**Steps（每项＝独立红绿＋验证命令）:**

- [ ] **pointercancel 回滚**：顶点拖动中触发 `pointercancel`→预览回滚到手势前、无残留半提交状态（e2e 注入事件断言）。
- [ ] **recovery 多项目**：IndexedDB 恢复点按项目 ID 隔离，删除/新建项目不残留他项目恢复点；`recoveryService` 模块级单例（重复导入同实例，单测断言）。
- [ ] **snapshotBuilder 三项**：构建前路径自检（缺失 owner 显式报错而非空快照）；`layerIdOf` 消除单图层假设（多图层对象按各自 layerId 落显隐状态）；`REFERENCE_LAYER_ID` 收敛单源（单测断言两模块同源引用）。
- [ ] **类型卫生**：MOUSE 双重断言收敛为一次类型安全断言；viewerZip 冗余三元删除（diff 等价性由既有 16 测试守卫）。
- [ ] **接触阴影定档**：N025 框架内增强近景接触（阴影偏差/近距 bias 或补光项）；验收＝视觉观察指标——固定 seed/机位/环境前后对比截图＋人工判读（N026 口径），不设数值门槛、不增加任何数值测量流程（2026-11-20 用户裁定降级并二轮收紧；规格本无该数值要求，非规格偏离；阶段 1 亮度比 0.87 仅作历史记录，不作为本轮量化指标）。
- [ ] **重门⑥**：全量门＋独立评审，处置后提交。

### Task 14: 双档性能正式验收与全链收口（重门⑦）

**Files:**
- Create: `park-editor/docs/acceptance/stage2/README.md`、`park-editor/tests/e2e/stage2-golden-path.spec.ts`（阶段 2 黄金路径）
- Modify: `tests/e2e/perf-benchmark.spec.ts`（验收模式）；`tests/e2e/stage1-golden-path.spec.ts` 原样保留作既有功能回归（不修改、不覆盖）

**Interfaces:**
- Consumes: 全部前序任务公开接口。
- Produces: 双档正式验收报告（冻结条件＋60s×2 档）；阶段 2 证据集；`verify:isolation` 复跑。

**Steps:**

- [ ] **Step 1: 冻结测试条件（自动采集——2026-11-20 无人值守裁定）**：自动采集并冻结清单——独显 RTX 2080 Ti、驱动版本、OS、Chrome 稳定版、1920×1080、画质档定义（默认画质：阴影开＋LOD 自动＋pixelRatio 1.0，写入报告）、p95 操作集（选择/绘制顶点/调参数/整体变换）与样本数、场景 seed 与资产构成；核显机型未提供，核显档沿兜底标「未验证—待硬件」单独收口。冻结结果写入验收报告供用户事后复核；冻结后不得测后择优。
- [ ] **Step 2: 正式双档测量**：预热 10s 后连续 60s×每档，平均 fps≥30 达标；同时测量可见反馈 p95＜100ms、单区域/路径重算 p95＜2s（扩到新类别）、加载/保存/导出耗时单列；核显档若机型仍未到位，如实标「未验证—待硬件」并单独收口，不得以独显代测冒充。
- [ ] **Step 3: 黄金路径回归（双文件，2026-11-20 裁定取代「升级改写」方案）**：新增 `stage2-golden-path.spec.ts` 覆盖阶段 2 全链——空白底座→草地/水面/广场/停车场各一→花坛两预设→道路四预设与 T 字/拐角→围墙/绿篱→边线转路径→放树与资产库新资产→整体变换→脱离→底图描摹→保存/恢复→导出查看器（分块+LOD 同机位对照、视图复位、图层显隐）→撤销/重做穿插全程；`stage1-golden-path.spec.ts` 原样保留作既有功能回归，两者均须全量通过。
- [ ] **Step 4: 全量重门⑦＋隔离实测**：lint/typecheck/check:isolation/全量 unit/全量 e2e/build＋`verify:isolation`（临时排除旧区独立实测，含查看器空目录安装构建）＋独立评审终轮。
- [ ] **Step 5: 证据集与收尾**：`docs/acceptance/stage2/README.md` 链接全部测试输出、性能报告（含冒烟迭代史）、近中远与各预设差分截图、迁移记录、遗留清单（预计仅剩：e2e 直读 store 延后项＋新记观察位）。向用户报告实际结果；阶段 3 计划待用户确认后另行编写，不自动开始。

---

## 任务与质量门对照表

| 批次 | 任务 | 门 | 门后动作 |
|---|---|---|---|
| A UI 基线 | 1 布局/场景树/属性 | 轻 | — |
| | 2 导航/gizmo/卡片/状态栏 | **重①** | **过目①（过目 agent 判读）** |
| B 性能 | 3 分块/LOD/冒烟 | **重②** | **过目②（过目 agent 判读）** |
| C 面状 | 4 注册表/草地/水面 | 轻 | — |
| | 5 广场/规则花坛＋迁移 | **重③** | — |
| D 线状 | 6 道路四预设 | 轻 | — |
| | 7 围墙 | 轻 | — |
| | 8 绿篱＋迁移 | **重④** | — |
| E 路口 | 9 T/端点/连通网络局部重算 | 轻 | — |
| F 边线 | 10 边线转路径 | 轻 | — |
| G 停车 | 11 停车布局 | **重⑤** | — |
| H 脱离 | 12 整体脱离 | 轻 | — |
| I 卫生 | 13 技术卫生 | **重⑥** | — |
| J 收口 | 14 正式验收+收口 | **重⑦** | 报告归档，用户事后验收 |

## 新资产迁移候选总表（N006/N017，用户审计划时确认）

| 用途 | 候选 | 旧区来源 | 迁移面 |
|---|---|---|---|
| 有机绿篱带实例 | 冬青卫矛 `asset_shrub_euonymus`（大叶黄杨，1.1m 致密满丛，clipped 修剪 preset，中篱语义） | `src/runtime/procedural/tree/euonymus/` | 新家族：`shrub/shrubShapeProfile.ts`＋属内 4 文件 |
| 规则花坛主植 | 萱草 `asset_herb_hemerocallis`（橙红高葶 1.08m） | `src/runtime/procedural/tree/hemerocallis/` | 同家族：属内 4 文件（共享依赖已就位） |
| 规则花坛镶边 | 麦冬 `asset_herb_ophiopogon`（0.23m 深绿地被） | `src/runtime/procedural/tree/ophiopogon/` | 同上 |
| 备选（不迁，记档） | 珊瑚树 `asset_shrub_viburnum`（族内唯一绿篱种，4.5m 偏高幕篱）、海桐 `pittosporum` | — | 若绿篱带成相不满意再议 |

连续修剪绿篱本体为连续植物体构造（Worker 生成，非实例资产），不迁移旧资产；叶卡表面复用已在 legacy/ 的 cardEmit/facilityGlsl 工具。

## 风险与记档位

- **10 万实例帧率**：最大技术风险，冒烟前置＋两轮迭代窗口＋不达标上报（Task 3 Step 6）。
- **快照 v2 兼容**：阶段 1 导出的旧 v1 快照无分块数据；查看器模板随阶段 2 代码同版本升级，v1 加载器保留版本判断（不支持即明确报错，N022 口径）。
- **路口预设归属**：车行＞步行、同级先建（Task 6），如视觉判读暴露问题归 Task 9 一并调整。
- **核显档硬件**：未定机型前所有核显数字标「待硬件」，不外推。
- 每任务执行偏差如实记档到 `docs/acceptance/stage2/`，不以计划文本替代实测。
