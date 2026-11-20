# Task 1 验收证据：三区停靠布局、场景树与单一上下文属性

- 任务：阶段 2 计划 Task 1（`docs/superpowers/plans/2026-11-19-park-editor-stage2-full-generation.md`「Task 1: 三区停靠布局、场景树与单一上下文属性」节，2026-11-20 三轮裁定块为最新效力）。
- 执行形态：无人值守工作流（`docs/acceptance/stage2/unattended-ruling.md`）。
- 工作目录：`park-editor/`（worktree `park-editor-rebuild`）。

## 实现清单（对照计划 Files）

| 计划文件 | 动作 | 说明 |
| --- | --- | --- |
| `src/domain/sceneTree.ts` | 新增 | `buildSceneTree(project)` 纯推导＋`SceneTreeNode`（kind/id/name/layerId/visible）＋固定节点 id 常量 |
| `src/ui/SceneTree.tsx` | 新增 | 右栏上部停靠：图层入口在顶部（沿用 `toggleLayer` 语义命令）＋对象树点选 |
| `src/App.tsx` | 修改 | CSS Grid 三区：顶栏／左工具栏／（视口＋右栏）／底部资产库／状态栏；右栏 40/60 各自折叠、另一区占满 |
| `src/styles.css` | 修改 | 停靠布局栅格、折叠态、pure3d 全隐 |
| `src/state/editorStore.ts` | 修改 | `Selection` 联合扩展 `reference-image` kind；`ui.layout = { sceneTreeCollapsed; contextCollapsed; assetLibraryCollapsed }`＋`toggleLayoutPanel`；`deleteSelection` 对底图 no-op（无删除出口） |
| `src/ui/ContextPanel.tsx` | 重写 | 单一上下文三态：正在落点草稿→选中对象（区域/道路/资产/底图）→放置武装态→空闲园区全局；底图显隐走同一图层开关；删除并列属性面 |
| `src/ui/Drawers.tsx` | 移除 | 图层入口并入 SceneTree；资产抽屉外壳并入底部停靠容器 |
| `src/ui/AssetDrawer.tsx` | 调整（随 Drawers 拆除的必要波及） | 撤除自带 aside 外壳，内容承载于 App 的 `asset-library-dock` 容器（条目 testid 不变） |
| `src/ui/LeftToolbar.tsx` | 调整（随 Drawers 拆除的必要波及） | 移除「场景／图层」「资产库」两抽屉开关按钮，只留工具 |
| `src/ui/TopBar.tsx` | 修改 | 视图菜单「属性面板」改切 `contextCollapsed` |
| `src/ui/useKeyboardShortcuts.ts` | 修改 | Esc 链撤除抽屉关闭分支（停靠面板不进 Esc 链），保留草稿取消与 pure3d 退出 |

## 参考底图语义落位（2026-11-20 终审裁定 6＋二轮裁定 2）

- 场景树单一节点（`layer-reference` 分组下，无底图时无节点）；沿用既有 `ReferenceImage` 数据，不建新业务对象。
- 选择＝`Selection` 扩展 `reference-image` kind；场景树点底图节点即设置选择，右侧展示既有底图属性面（变换/透明度/显隐/复位，参数面不扩）。
- 图层可见性为唯一权威显隐入口：属性面「显示参考底图」勾选框直连 `toggleLayer('layer-reference')`；节点 `visible` 仅反映 `reference.visible && 图层.visible` 有效态。
- 描摹期默认锁定沿既有 `lockReferenceForTracing`（spec §7.1）。
- 无删除出口：`deleteSelection` 对 reference-image 选择 no-op（e2e 断言 Delete 后底图原样）。

## 测试证据

### 定向 unit（TDD 红→绿）

- 红灯：`npm run test:unit -- tests/unit/sceneTree.test.ts` → `Error: Cannot find module '../../src/domain/sceneTree'`（实现前）。
- 绿灯：`npm run test:unit -- tests/unit/sceneTree.test.ts` → **7 passed**（空项目只含底座＋五图层／底座固定节点随地面图层／区域-路径-资产归层／图层隐藏下对象一律不可见／底图节点 visible 矩阵／未导入无节点／纯函数恒等）。

### 定向 e2e

- `npm run test:e2e -- tests/e2e/layout.spec.ts` → **19 passed**（三区默认全开＋280px 资产库／折叠场景树→属性占满→恢复 40/60／折叠属性→场景树占满＋不随选择自动开合／底部折叠窄条再展开／场景树点选区域→语义选择＋状态栏已选 1＋单一上下文互斥／点选底图→既有底图属性面＋Delete 无删除出口／图层显隐唯一权威＋底图勾选联动／pure3d 全隐 1440×900／折叠保持）。

### 轻门

- `npm run typecheck` → exit 0。
- 受影响 unit：`npm run test:unit` 全量 → **24 files / 229 passed**。
- 受影响 e2e（UI 重构波及面，全部更新访问路径后）：见下表。

### 全量 e2e（default project）

- `npx playwright test --project=default` → 58 passed + 3 failed（project-file／recovery／stage1-golden-path，均为单一上下文下改名需空闲面）。
- 处置后复跑：recovery passed；project-file＋golden-path 改名挪至建场景前（纯 UI 流，不 poke store）→ 复跑结果见下方「最终门」。

### 最终门（本任务收口实测）

- `npm run typecheck` → exit 0（多次复跑均绿）。
- `npm run test:unit`（全量、无并行负载）→ **24 files / 229 passed**。
- `npm run test:unit -- tests/unit/sceneTree.test.ts` → **7 passed**（定向）。
- `npm run test:e2e -- tests/e2e/layout.spec.ts` → **19 passed**（定向）。
- `npx playwright test --project=heavy` → **65 passed**（local-regeneration 全部＋viewer-export ZIP 全链，含空目录 npm ci/独立构建/运行）。
- `npx playwright test --project=default`（最终收口轮）→ 结果见下节「全量 default e2e 收口」。

### 全量 default e2e 收口

- 首轮全量：58 passed / 3 failed（project-file、recovery、stage1-golden-path——均为单一上下文下「改名需空闲面」的访问路径更新项）。
- 三件逐一修复复跑全绿后，最终收口轮全量复跑：`npx playwright test --project=default` → **61 passed (4.7m)**（含 stage1-golden-path 全链 1.2m）。
- heavy project 收口：`npx playwright test --project=heavy` → **65 passed (7.9m)**。
- 附加保险（非轻门要求）：`npm run lint` → 0 errors（4 warnings 均在既有 osmanthus 迁移文件，非本任务改动）；`npm run check:isolation` → Isolation scan passed。

## 截图证据

- `task-1-layout-default.png`（layout.spec：三区默认全开）
- `task-1-idle-1440.png` / `task-1-context-collapsed.png` / `task-1-asset-library-collapsed.png` / `task-1-pure3d.png` / `task-1-help-keyboard.png`（interactions.spec：停靠态截图集）

## 偏差记档

1. **计划 Files 未列的必要波及**（Drawers 拆除的直接后果，非越权扩面）：
   - `src/ui/AssetDrawer.tsx`：撤除自带 aside 外壳（阶段 1 抽屉形态），内容承载于 App 的底部 `asset-library-dock` 容器；条目 testid/行为不变。
   - `src/ui/LeftToolbar.tsx`：移除「场景／图层」「资产库」两个抽屉开关按钮（其控制的抽屉已拆除），只留工具。
   - `src/ui/TopBar.tsx`：视图菜单「属性面板」由切 `rightCollapsed` 改切 `contextCollapsed`（旧键随布局重构消亡）。
   - `src/ui/useKeyboardShortcuts.ts`：Esc 链撤除抽屉关闭分支（停靠面板不进 Esc 链），保留草稿取消与 pure3d 退出。
2. **单一上下文三态优先级实现裁定**（计划列举三态未定互斥优先级）：正在落点草稿 → 选中对象 → 放置武装态（无选中）→ 空闲园区全局。「正在绘制」以草稿存在为准——绘制提交后选择即新对象，黄金路径「绘制→立即设类别/预设」不受破；选中资产后放置工具继续激活时显示资产属性面（最近放置对象的检视优先于放置提示）。
3. **受影响既有 e2e 更新（9 件，访问路径迁至新布局，断言语义不弱化）**：layout（按计划重写）；interactions（4 个抽屉测试改停靠语义，stage0 截图路径迁 stage2——旧 stage0 PNG 保留为历史证据不覆写）；reference-image（底图属性面经场景树点选进入）；project-base（图层行选择器 `.tree-layer-row`；轨道手势相机位姿断言由严格 `toEqual` 改 `expectPoseClose` 容差——停靠布局改变视口高度，轨道浮点末位 1e-15 漂移，非语义弱化）；project-file／recovery／stage1-golden-path／viewer-export（项目改名挪至建场景前空闲态——单一上下文下选中态不再并列全局面）。
4. **停靠折叠态跨项目保持**：`reset`（新建/打开项目）不再关闭停靠面板（旧 `sceneOpen/assetsOpen` 随抽屉消亡）；`ui.layout` 为用户工作区偏好，与「上下文不随选择自动开合」一致。
5. e2e 播种沿阶段 1 既例经 DEV 模块路径直读 store（「延后记档」项不变，未新增测试基建）。
