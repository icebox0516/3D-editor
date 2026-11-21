# Task 2b 验收证据：资产库卡片、按需缩略图、状态栏遗留与顶点手柄定档

> 范围（计划 `docs/superpowers/plans/2026-11-19-park-editor-stage2-full-generation.md`
> Task 2 Step 5–6＋过目①材料）：底部停靠面板资产卡片（缩略图预览＋卡上预设选择）、
> 缩略图按需生成（2026-11-20 二轮裁定）、状态栏「生成中…」打开项目瞬时缺失修复、
> 顶点手柄对比度定档（阶段 1 遗留③）、过目①材料归档。
> 前置：T2a（Step 1–4：变换提交/导航手势/TransformControls）已在同工作区完成
> 未提交，本任务在其上叠加；Git 提交归编排器任务边界。

## 实现要点

- `src/assets/thumbnails.ts`（新建）：`getAssetThumbnail(assetId): Promise<string>`
  ——离屏 WebGLRenderer（128×96、透明底 `alpha:true`＋clearColor alpha 0、
  `preserveDrawingBuffer`）固定灯位（半球环境＋暖主光＋冷补光）固定机位（方位
  ≈东南 35°/俯角≈22°，按几何包围球自动取距）；几何走 `buildAssetGeometry`
  （catalog 声明 level、首卡 preset、slot-0 seed）＋`createArtifactMaterials`，
  渲染后 geometry/material 即弃、renderer 会话级复用；产物 PNG dataURL 内存缓存
  （`Map<assetId, string>`），in-flight Promise 去重＋空闲分帧队列
  （`requestIdleCallback`，fallback `setTimeout 32ms`，每回调至多渲一张）；
  风动材质 uTime 固定 10s（同一资产渲染结果确定）。DEV 诊断桥
  `window.__PARK_EDITOR_THUMBS__.diagnostics()`：`rendered/renderCalls/queued/
  inFlight`。
- `src/ui/AssetLibrary.tsx`（新建，取代 `src/ui/AssetDrawer.tsx` 删除）：分组
  卡片列表；卡片＝按钮（缩略图＋名称，可达名保持资产 label 精确匹配——既有
  spec `getByRole('button', { name: '香樟', exact: true })` 兼容）＋卡上预设
  选择（`presets.length >= 2` 才渲染，单卡/无卡资产不渲染）；缩略位经
  IntersectionObserver（root＝滚动容器、rootMargin 96px）进入展示区才请求，
  先占位（虚线框）后填充；点卡片 `beginPlaceAsset(assetId, preset)` 携带所选
  预设进入放置工具，库保持展开（折叠态归停靠容器不随选择改变）。
- `src/state/editorStore.ts`：新增 `placingAssetPreset`（beginPlaceAsset 第二参
  可选、缺省 catalog 首卡；placeAsset 落点写入实例 preset；setTool/reset 离开
  放置即清空）。
- `src/generation/generationController.ts`：`syncTrack` 同源在途分支重断言
  `pending`——打开项目 `rebuildAll`（置 pending）→ `reset`（清空 generation）→
  订阅以同项目再 reconcile 时原路径提前返回不再补状态，生成全程状态栏无
  「生成中…」（阶段 1 遗留）；修复后同分支补回 pending，不重发 Worker。
- `src/runtime/drawingController.ts`：顶点手柄定档（区域/道路两处）——
  `0.45×0.09×0.45 #f4c95d` → `0.62×0.14×0.62 #ffb020`＋`depthTest:false`＋
  `renderOrder:10`（overlay：不再被花坛土面/路面生成内容遮挡）。
- `src/styles.css`：卡片样式（128px 宽卡、4:3 缩略位、占位虚线框、预设下拉）。

## TDD 记录（红→绿，命令与结果如实）

1. **红灯①（Step 6 单测）**：`npm --prefix park-editor run test:unit --
   tests/unit/generationController.test.ts` → `1 failed | 2 passed`（新测试
   「同源任务在途时再次 reconcile：重断言 pending」expected 'pending' received
   undefined——复现打开项目瞬时缺状态）。实现修复后复跑 → `3 passed (3)`。
2. **红灯②（Step 5 e2e）**：`npm --prefix park-editor run test:e2e --
   tests/e2e/asset-library.spec.ts` → `3 failed`（asset-preset-*/asset-thumb-*
   均不存在——卡片与缩略图未实现）。实现后（含 2 处测试自身缺陷修正，见偏差）
   复跑 → `3 passed`。
3. **定向门终跑**：`npm --prefix park-editor run typecheck` → exit 0 零错；
   `npm --prefix park-editor run test:e2e -- tests/e2e/asset-library.spec.ts`
   → `3 passed (12.2s)`（卡片结构/按需生成＋透明底/预设携带放置＋库保持展开）。
4. **受影响面**：unit `generationController/editorStore/camphorAsset` →
   `22 passed`；e2e `project-file/layout/interactions`（打开项目链路＋资产库
   停靠折叠＋Esc 行为）→ `30 passed (1.6m)`；`npm run lint` → 0 errors
   （4 warnings 均旧迁移文件既有全角空格，非本任务引入）。

## e2e 断言面（tests/e2e/asset-library.spec.ts）

- 卡片结构：分组 testid、精确可达名按钮、芒草卡选项 `['default','foliage']`
  且缺省首卡、香樟（单卡）/防撞柱（无卡）不渲染选择器。
- 按需生成：占位＋已填充＝卡片总数；默认视口已填充数＜目录总数（禁启动全量
  渲染，diagnostics.rendered 与 DOM 一致）；滚动到底补生成；折叠再展开——
  缓存资产仍在清单、`renderCalls` 增量＝新展示资产数（同一资产不重复渲染）；
  已填充缩略图解码四角 alpha=0（透明底）且存在不透明像素。
- 预设携带：卡上选 foliage→点卡片→store `tool='place-asset'`/
  `placingAssetPreset='foliage'`→视口单击→实例 `preset='foliage'`→生成 ready；
  全程资产库高度 ≥270px（保持展开）。

## 顶点手柄定档取证（截图对比留档）

| 图 | 参数 | 判读 |
| --- | --- | --- |
| `task-2b-handles-before.png` | 0.45×0.09×0.45 `#f4c95d` 深度测试开 | 选中花坛 4 手柄仅 2 个勉强可辨，被生成内容（土面高 0.18）遮挡、尺寸小对比弱 |
| `task-2b-handles-after.png` | 0.62×0.14×0.62 `#ffb020` `depthTest:false renderOrder:10` | 4 手柄全部醒目可辨，穿透生成内容（overlay），颜色/尺寸对比显著提升 |

采集：临时 Playwright spec（绘制 10×4 花坛→生成 ready→聚焦→选中→截图），
改参前后各跑一次，跑完即删（不进测试套件）。

## 过目①材料

`docs/acceptance/stage2/checkpoint-1/`：`README.md`（dev server 指引＋判读
要点＋边界声明）＋截图 6 张（`01-layout-three-zone` / `02-asset-cards` /
`03-gizmo-translate` / `04-gizmo-rotate` / `05-gizmo-scale` /
`06-navigation-orbit-pan`），Playwright 真实 Chromium 1440×900、自起 WebServer
并清理。

## 偏差记档

1. e2e 测试自身缺陷修正 2 处（非绕过，断言意图不变）：`toHaveValues` 误用于
   单选（Playwright 仅多选可用）改断言 option 清单＋`toHaveValue('default')`；
   占位定位器误标 `div` 标签（实现为 span）改标签无关定位器。
2. 「同一资产不重复渲染」断言以新增诊断字段 `renderCalls`（实际离屏渲染次数，
   缓存命中不计）增量＝新展示资产数表达——渲染清单长度不变在折叠重挂载场景
   下不成立（重挂载后可见集可扩大），按语义改按增量断言。
3. 计划 Files 列 `StatusBar.tsx` 为 Modify，实测阶段 1 版已含坐标/长度/面积/
   选中数/单位/pending「生成中…」全要素，本任务仅修其数据源缺口
   （generationController 重断言 pending），StatusBar.tsx 零改动。
4. `AssetDrawer.tsx` 删除：计划 Files 列 Create `AssetLibrary.tsx`，阶段 1 的
   AssetDrawer 卡片雏形被取代（App.tsx 换挂 AssetLibrary；既有 e2e 只依赖
   `asset-drawer` 容器 testid 与按钮可达名，均已保持）。
5. 手柄定档在「调大尺寸/对比色」之外引入 `depthTest:false` overlay 语义：
   截图取证显示遮挡是可见性缺陷根源之一（土面高 0.18＞手柄 Y 0.1），不关深度
   测试则尺寸/颜色定档不生效；语义变化（手柄可透视生成内容）记档备查。
6. 缩略图取距公式首轮实现有运算符优先级缺陷（`radius/sin(fov)/2` ≠
   `radius/sin(fov/2)`，实际取距过近致画幅溢出裁剪）；终跑前修正为半视角
   取距并重截 `02-asset-cards.png` 核实（修正前后图均已跑同一 e2e 门，绿）。
7. 未执行项：全量 unit/e2e/build/check:isolation 与独立评审（重门①归编排器
   任务边界）；缩略图性能未做数值测量（属 Task 3 性能冒烟口径，本任务为功能
   交付，空闲分帧行为以 e2e 时序断言覆盖）。

## 重门①独立评审处置（逐条）

1. **viewportRuntime.ts window keydown/keyup/blur 监听器 dispose 不移除（low，
   T2a 代码，本处置轮修复）**：属实——`viewportRuntime.ts:95-97` 三处
   `window.addEventListener` 在 `dispose()`（244-255）无对应移除，StrictMode/
   重挂载下每次泄漏三个引用已销毁 OrbitControls 的闭包。修复：dispose 增加
   三条 `window.removeEventListener`（与 add 一一对应）。实证（CDP
   DOMDebugger.getEventListeners，临时 spec 跑完即删）：修复前 window 计数
   keydown 5 / keyup 2 / blur 2 → 修复后 4 / 1 / 1（各 −1，StrictMode 双挂载
   的 cleanup 组正确移除）。回归门：`npm run typecheck` exit 0；
   `npm run test:e2e -- tests/e2e/navigation-transform.spec.ts
   tests/e2e/asset-library.spec.ts` → 11 passed（Ctrl＋左键兜底/中键手势/
   gizmo 三模式/定向门全绿）。
2. **计划 Produces `TransformGizmo.activate(mode)` 未产出且 task-2a.md 未记档
   （low，T2a 接口面，书面反驳＋补记档）**：实现经 tool→TOOL_MODES→sync()
   换模，行为等价（W/E/R 三模式断言在 navigation-transform.spec.ts 覆盖）。
   不补 activate 方法：模式单一事实源在 store.tool（撤销栈/工具栏按压态/
   e2e 断言同源），TransformGizmo 为无模式投影；activate 绕过 store 即造第二
   事实源、走 store 则是无消费者别名壳（未测试死代码）。偏差已补记入
   task-2a.md 偏差记档第 6 条（计划文件只读——红线）。
