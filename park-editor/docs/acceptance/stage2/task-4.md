# Task 4 验收证据：类别生成注册表、草地与水面

计划：`docs/superpowers/plans/2026-11-19-park-editor-stage2-full-generation.md`「Task 4」（2026-11-20 三轮裁定为最新效力）。
工作树：`.worktrees/park-editor-rebuild/park-editor`（全部命令在 park-editor/ 内执行）。

## 交付面

| 项 | 落点 |
| --- | --- |
| 类别生成注册表 | `src/generation/regionCatalog.ts`：`registerRegionBuilder` 注册；`generatableRegionCategories()` 由已注册 builder 派生（渐进点亮：本任务花坛/草地/水面；广场/停车场未注册不可见不可触发）；`isRegionBuildable` 供控制器中性轮廓守卫；`buildRegionArtifacts` 为 Worker 侧派发入口 |
| 目录数据不动 | `src/state/editorStore.ts` `REGION_PRESET_CATALOG` 保持全量五类零改动（由 `tests/unit/regionCatalog.test.ts` 断言） |
| MATERIAL_ROLES 单源 | `src/domain/materialRole.ts`（零依赖叶子，物理定义）＋`src/domain/generation.ts` re-export（canonical 入口）；`GeneratedArtifact.role`/materialRegistry 描述符/manifest v2 `GeometryEntry.role`＋`BatchMaterial.role` 全部类型化为 `MaterialRole`；生成器与消费面（flowerbed/roadNetwork/grassRegion/waterRegion/geometryRegistry/thumbnails/snapshotBuilder/viewerChunks/instancedPool）零本地 role 字面量（源码扫描断言）；本任务扩 `grass`/`water`/`waterShore` |
| 草地 | `src/generation/grassRegion.ts`：草皮层整体抬升 `GRASS_SURFACE_Y=0.012` 防 z-fight；ShapeGeometry 按跨度自适应细分（目标边长 1.25m、≤5 级）＋种子哈希值噪声隆起（幅度 2–5cm 夹取带，只向上不穿地面，0.5m 贴边收敛不开缝）；两预设参数差异（养护草坪默认起伏 0.02/自然草地 0.05，材质草纹/粗糙度噪声差异在 materialRegistry grass 角色）；纯视觉——单几何、无实例表/档位表，不作高程输入 |
| 水面 | `src/generation/waterRegion.ts`：浅水盆体＝壁面＋底（下沉深度 `params.depth` 缺省 0.35、夹取 [0.1,1.0]）；半透明水面材质（opacity 0.78、depthWrite false、波纹高度场驱动凹凸/粗糙度）＋水面在地面下 `WATER_RIM_DROP=0.05`；自然驳岸＝0.4m 渐变坡带（轮廓 y=0 线性收到内缩轮廓 y=-depth，水位线等高线按 band×落差/水深 等比内缩，Clipper jtRound）；硬质驳岸＝直壁收边；区域过小内缩塌缩确定性降级直壁 |
| 注册表派发 | `generationController.reconcileRegion` 撤花坛专用分支改 `isRegionBuildable(category) && preset !== null` 守卫＋通用 `operation:'region'` 请求；`generation.worker.ts` 经 `buildRegionArtifacts` 按注册表路由；`viewerZip.assertExportReady` 的区域期待同样注册表派生 |
| UI | `ContextPanel.tsx`：类别下拉只列已注册类别（`['未分类','草地','花坛','水面']`）；草地「起伏（m）」0.01–0.05、水面「下沉深度（m）」0.1–1 数值面 |
| 地面开洞（实测新增） | `projectBase.ts` `waterOutlines` 设置：水面轮廓处地面 ShapeGeometry 开洞（无水面时保持 PlaneGeometry 既有路径零变化，草坪纹理周期两形态对齐）；重叠轮廓并集 `unionWaterOutlines`（waterRegion.ts，Clipper）在 Viewport 主线程派生——projectBase 在查看器 ZIP 闭包内，不引入 Clipper/设计源依赖 |
| seed 恒定 | 草地噪声按 `(seed,x,z)` 哈希、水面几何无随机流——同输入两次生成逐位一致（unit 断言） |

## 测试证据（本任务实际执行）

- 定向 unit：`npx vitest run tests/unit/regionCatalog.test.ts tests/unit/grassWater.test.ts` → **25/25 绿**（regionCatalog 7：注册表派生/渐进点亮/中性轮廓守卫不提交 Worker/单源类型一致/非 plant 角色全可构造/源码零 role 字面量；grassWater 18：草地恒定·齐平·边界齐平·两预设差异·起伏夹取、水面盆体·两驳岸·深度参数·材质半透明、地面开洞射线三例）。
- TDD 红灯记录：初版两文件因模块缺失失败（Cannot find module regionCatalog/grassRegion）；地面开洞三测先红（洞内射线未穿空）后绿；水面材质组测试先红（`groups: []`）后绿。
- 全量 unit：`npm run test:unit` → **29 文件 / 303 测试全绿**（含 viewerZip ZIP 闭包解析测试——materialRole 入闭包、projectBase 零新依赖后通过）。
- typecheck：`npm run typecheck` → **exit 0 零错**。
- 定向 e2e：`npm run test:e2e -- tests/e2e/grass-water.spec.ts` → **3/3 绿**（草地：选类别即生成/草皮支撑面/下拉只含已注册类别/换预设原位重算/撤销·重做覆盖预设变更/起伏可调；水面：盆体＋水面两 Mesh 非支撑面/硬质切换/撤销恢复/下沉深度可调/近景截图；草地近景截图）。
- e2e 回归：`npx playwright test --project=default` → **41/41 绿**（4.8m，含 stage1-golden-path/flowerbed-generation/region-editing/navigation-transform/project-file/recovery/reference-image/road-junction 等）。
- viewer-export（重，附加验证 ZIP 闭包可构建）：见下「重门附加验证」。

## 截图证据

- `docs/acceptance/stage2/task-4-water-near.png`：水面近景（自然驳岸、下沉 0.5）——土色渐变坡带盆体＋青绿半透明水面（透视可见池底），洞缘与地面相接无破面。
- `docs/acceptance/stage2/task-4-grass-near.png`：草地近景（养护草坪、起伏 0.02）——与周围地面可辨的均匀亮草面，无渲染异常。

两图均经独立图像判读（VLM 亲判通道）确认：盆体/水面/草面在相、无黑块破面闪烁；草面 2cm 起伏近景不可辨（设计幅度内）。

## 实测迭代记档（视觉验证驱动的两轮修复）

1. **水面整体不可见（第一轮截图判读）**：盆体与水面下沉地面之下，被整幅 y=0 地面面片遮挡——计划未列「地面开洞」，但无洞则水面物理不可见。修复＝projectBase `waterOutlines` 开洞（TDD：三例射线测试先红后绿）。
2. **水面仍不可见（第二轮截图判读＋页内探针）**：水面 Mesh 在场景、可见、几何/材质健全，但几何 `groups: []`——three 对「材质数组」按组逐段绘制，无组＝零绘制（草皮/盆体自带全区间组故正常）。修复＝水面几何补全区间材质组（unit 先红后绿）＋sceneReconciler「单材质且无组直传材质本体」防御回退。
3. ZIP 闭包纪律两处返工（viewerZip 闭包解析测试红灯驱动）：projectBase 不得 import Clipper（→并集上移 Viewport/waterRegion）；不得 import domain/project（→就地结构点类型 DesignPoint）。

## 偏差记档

1. **单源物理定义点**：`MATERIAL_ROLES` 常量本体放零依赖叶子 `src/domain/materialRole.ts`，`domain/generation.ts` re-export 为 canonical 消费入口（裁定锚点）。动因：查看器 ZIP 把 materialRegistry/viewerChunks 源码原样打入独立工程，其闭包禁携带设计源 `domain/project.ts`（viewerZip.test 钉死），而 `domain/generation.ts` 请求类型 import 它——描述符要编译期消费单源必须有一个 ZIP 可携带定义点。两入口、一份定义，新增 Role 仍只改一处。
2. **计划 Files 未列的修改面**（均为功能必需的最小扩展，逐条理由）：
   - `domain/project.ts`＋`state/editorStore.ts`＋`persistence/projectFile.ts`：`Region.params` 扩可选 `undulation?/depth?`（「下沉深度/起伏可调」需设计源承载；向后兼容，旧项目照常打开按预设缺省）。
   - `runtime/Viewport.tsx`＋`runtime/projectBase.ts`：地面开洞（见迭代记档 1——无洞水面不可见）。
   - `dev/diagnostics.ts`：ownerSnapshot 增 `bounds` 字段（e2e 内容指纹需稳定几何内容比较，uuid 重建即变不可用）。
   - `snapshot/snapshotBuilder.ts`/`snapshot/viewerChunks.ts`/`instancing/instancedPool.ts`/`assets/geometryRegistry.ts`/`assets/thumbnails.ts`：role 字面量改 `MATERIAL_ROLES` 成员引用（运行时等值，单源纪律统一；viewerChunks 经 ZIP 可携带叶子消费）。
3. **`GenerateRequest` 操作改名**：`operation:'flowerbed'` → 通用 `operation:'region'`（撤花坛专用分支的必然组成）；同步更新 `tests/unit/transformCommit.test.ts` 既有断言（361–364）。
4. lint：`npm run lint` 0 error、4 条警告均为 legacy 注释全角空格的既有信号（非本任务引入；轻门不含 lint，记录备查）。
5. 性能：本任务非性能任务，未做帧率测量（Task 3/14 口径）；定向 e2e 中水面生成就绪 ≈1ms（状态栏读数）、草地/水面 e2e 全链 4–5s/用例（含导航与等待），未见性能异常信号。

## 重门附加验证

- viewer-export（heavy，附加非本任务门）：`npx playwright test tests/e2e/viewer-export.spec.ts --project=heavy --no-deps` → **1/1 绿（1.1m）**——导出的查看器 ZIP 在空目录独立 `npm ci`＋`tsc --noEmit`＋`vite build` 并运行通过，实证 materialRole 叶子入 ZIP 闭包后「序列化/加载/渲染」链路编译期一致（本任务收口时执行，Task 5 重门还会复跑）。
- `npm run lint`：0 error、4 警告（legacy 既有，非本任务引入）。

## 结论

完成定义达成：定向 unit（regionCatalog 7＋grassWater 18）全绿、定向 e2e（grass-water 3）全绿、`npm run typecheck` 零错；全量 unit 303/303 与 default project e2e 41/41 无回归。未验证项：无（重门全量 e2e/build/lint/check:isolation 归 Task 5 任务边界，本任务已提前跑 lint 与 viewer-export 附加验证）。
