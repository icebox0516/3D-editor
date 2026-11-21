# Task 2a 验收证据：相机导航手势 / TransformControls / 变换提交命令

> 范围＝计划 Task 2 的 Step 1–4（Step 5 资产库卡片、Step 6 状态栏归 T2b；Step 7 重门归编排器）。
> 计划依据：`docs/superpowers/plans/2026-11-19-park-editor-stage2-full-generation.md`「Task 2」节（2026-11-20 三轮裁定块为最新效力）。

## 实现面

| 文件 | 变更 |
| --- | --- |
| `src/runtime/transformGizmo.ts` | 新建：`buildTransformCommand`（纯命令构建：区域/路径整体移动/旋转/等比缩放逐顶点补丁、资产三变换、底图四目标面＋locked 兜底）、`normalizeProxyScale`（gizmo 统一等比模式）、`outlineAnchorWorld`（锚点＝轮廓包围盒底面中心）、`TransformGizmo` 类（three 包内 `TransformControls` 接线：代理 Object3D 入场景图、mouseDown/objectChange/mouseUp 生命周期、轴约束〔平移限定 XZ 面、旋转只留世界 Y 环、缩放中心等比〕、区域/路径中性轮廓实时预览、资产实例矩阵实时预览＋支撑面落点吸附、拖拽期间禁用导航） |
| `src/state/editorStore.ts` | `ToolId` 删除 `'pan'`；新增 `commitTransform(target, delta, gestureId)` action（gestureId 即 coalesceKey 手势合并键） |
| `src/runtime/viewportRuntime.ts` | 导航手势：左键只留选择与工具/gizmo 交互（LEFT=null）；中键环绕、Shift＋中键平移（OrbitControls 内建 ROTATE＋Shift→PAN 反转，MIDDLE 恒 ROTATE）；滚轮缩放；无中键 Ctrl＋左键平移兜底（Ctrl 按下时 LEFT=ROTATE 经内建反转成 PAN，仅选择工具）；新增 `setNavigationEnabled`（gizmo 拖拽期间禁用）与 `getMouseMapping` 诊断口 |
| `src/runtime/drawingController.ts` | 移除旧资产指针手势机（startAssetGesture 等五法）；新增右键取消（contextmenu→回选择＋清草稿）、Ctrl＋左键不产生点击选择、`applyOutlinePreview/resetOutlinePreview`（区域/道路轮廓 gizmo 实时预览宿主）、`supportHeightAt`（支撑面高度探测） |
| `src/ui/LeftToolbar.tsx` | 删除「平移」工具按钮 |
| `src/ui/useKeyboardShortcuts.ts` | W/E/R 扩到全部可变换选择（区域/路径/资产/底图；底图 locked 不进入）；Esc 重工：工具/绘制激活时取消回选择（无活动工具时保持 pure3d 既有行为）；Q 回选择 |
| `src/runtime/Viewport.tsx` | TransformGizmo 装配＋随 tool/selection/project/generation 变化重同步＋生命周期处置；DEV 桥新增 `worldToScreen`/`getGizmoState`/`getMouseMapping` |

## TDD 红绿记录

- **Step 1 红灯**（先写测试后实现）：`npx vitest run tests/unit/transformCommit.test.ts` →
  `FAIL tests/unit/transformCommit.test.ts — Error: Cannot find module '../../src/runtime/transformGizmo'`（10 例全部因模块缺失失败，红灯确认）。
- **绿灯**：实现 `transformGizmo.ts` 纯命令面＋store action 后 `10 passed (10)`。
- 期间两处测试断言精度修正（旋转 90° 浮点 cos 误差改逐坐标 toBeCloseTo；资产四命令需四次撤销），实现面零妥协。

## 定向测试证据

- 定向 unit：`npx vitest run tests/unit/transformCommit.test.ts` → **10 passed (10)**
  - 区域整体移动：单条命令逐顶点补丁、coalesceKey 同手势、撤销一次恢复
  - 区域整体旋转：绕包围盒底面中心（世界 Y 正角＝设计面逆时针，四顶点逐坐标断言）
  - 区域等比缩放：非等比在数据面不可表达（`TransformDelta` 缩放变体只有单一 `factor`）＋ `normalizeProxyScale((3,1,0.5))→(3,3,3)`＋纵横比保持
  - 路径整体移动＋等比缩放＋同手势两次提交合并为一条撤销（增量语义）
  - 零位移/非法目标/非法 factor 不产生命令（revision 不动）
  - 独立资产三变换齐备＋scale clamp 0.1–10＋四命令四撤销恢复
  - 底图三变换 patch referenceImage 字段；locked=true 数据面兜底禁用
  - owner 重算：真件 GenerationController 编排（TaskLedger/ArtifactCache/SceneReconciler/花坛产物＋可控 transport）——区域变换→region owner 重发携新轮廓、道路变换→path-network owner 重发、资产变换（形态键不变）不重发 Worker
- 定向 e2e：`npx playwright test tests/e2e/navigation-transform.spec.ts` → **8 passed**
  1. 中键环绕（机位变/注视点不变）、Shift＋中键平移（同向双变）、滚轮缩放；左键拖拽不再旋转相机
  2. Ctrl＋左键平移兜底（仅选择工具）且不产生点击选择
  3. 「平移」按钮已删；draw-region 右键取消、draw-path Esc 取消、place-asset Esc 取消（均回 select＋清草稿/放置目标）
  4. 区域 W 整体移动：gizmo 代理一次拖拽 undoCount+1、松手 region owner 按当前预设重算（generation log 增量断言）、撤销恢复绘制快照
  5. 区域 R 统一等比模式：抓 X 轴手柄（名义逐轴）沿轴 0.25u→0.5u，结果 10×4→20×8 等比（非等比不可达）
  6. 区域 E 旋转：绕锚点刚体旋转（顶点到锚点距离不变）＋首边向量转 ≈90°±15°（投影残差容差）
  7. 底图 locked：W/E/R 不进入变换工具＋gizmo 不挂接，中键导航仍可用；解锁后 W 挂接底图 gizmo
  8. 独立资产 gizmo 移动：一次拖拽一条撤销、X 轴约束 z 不变、撤销逐位恢复

## 全量回归证据（本任务自证，均真实执行）

| 门 | 命令 | 结果 |
| --- | --- | --- |
| typecheck | `npm run typecheck` | 0 错误 |
| 全量 unit | `npx vitest run` | 25 文件 **239 passed** |
| 全量 e2e | `npx playwright test`（default＋heavy 双 project） | **73 passed**（8.3m，含 local-regeneration 性能门与 viewer-export 独立构建） |
| lint | `npm run lint` | 0 错误（4 条警告全为旧资产文件既有：osmanthus 注释全角空格×2、deadwood/fortunei 乘零防御式×2，非本任务改动） |
| 隔离 | `npm run check:isolation` | Isolation scan passed |

### 受影响既有测试的机械适配（行为变化为计划明定）

- `tests/unit/editorStore.test.ts`：`setTool('pan')` → `setTool('draw-region'/'draw-path')`（pan 工具删除）。
- `tests/e2e/layout.spec.ts`：工具按压态测试改绘制区域，并断言「平移」按钮数为 0。
- `tests/e2e/viewport.spec.ts`：pan 工具拖拽断言 → 中键环绕/Shift＋中键平移手势断言；挂载/重挂载回归改手势驱动（工具保持断言改 draw-region）。
- `tests/e2e/project-base.spec.ts`、`tests/e2e/stage1-golden-path.spec.ts`：编辑器画布左键相机拖拽 → 中键（左键只留选择后的计划行为）；断言语义不变。
- `tests/e2e/independent-asset.spec.ts`：W/E/R 手势段改 gizmo 手柄驱动（DEV 桥 `getGizmoState` 手柄取点＋`worldToScreen` 精确目标）；选中树改场景树节点点击（视口点击穿过细树干落花坛面的偶发竞态）；E 旋转按 TransformControls 角公式（弦·切向×20/距离）精确解算 90°（旋转平面法向＝相机视线、切向投影回平面）。

## 截图证据（docs/acceptance/stage2/）

- `task-2a-region-translate.png` — 区域 W 拖拽后整体位移＋松手重算完成态
- `task-2a-region-rotate-gizmo.png` — 区域 E 旋转环 gizmo
- `task-2a-region-scale-gizmo.png` — 区域 R 缩放 gizmo（统一等比模式）
- `task-2a-asset-translate-gizmo.png` — 资产 W gizmo（代理锚在设计位置）
- `task-2a-toolbar-no-pan.png` — 左工具栏无「平移」按钮

## 偏差记档

1. **资产 gizmo 用代理而非直接挂接渲染 Group**：资产实例矩阵为绝对矩阵（Task 7 画面/导出同源设计，渲染 Group 停在世界原点），直接挂接会把 gizmo 放在原点（几何错误）。改为代理 Object3D 锚在资产设计位置＋拖拽实时预览直接改写实例矩阵（`updateInstances`），语义仍为「直接变换资产设计源」（单对象、不改轮廓、不重发 Worker）。计划原文「独立资产直接变换」按此落地。
2. **TransformControls 无 dragging-changed 事件**（three 0.187 事件面为 mouseDown/mouseUp/objectChange）：拖拽期间禁用导航改挂 mouseDown/mouseUp 对，效果等价。
3. **Shift＋中键平移依赖 OrbitControls 内建修饰键反转**（ROTATE＋Shift→PAN，源码 `onMouseDown` 分支）：未自建 Shift→PAN 映射，因内建反转会把 PAN＋Shift 反转回 ROTATE（自建映射与内建互斥，实测确认）。Ctrl＋左键兜底同理用 LEFT=ROTATE＋内建 Ctrl 反转实现。
4. **底图 gizmo 落地为代理**（同偏差 1 的理由族）：locked=true 时 gizmo 不挂接＋快捷键不进入变换＋命令构建器数据面兜底三层；解锁后 W/E/R 挂接，mouseUp 提交 patch referenceImage 字段。
5. **既有 e2e 机械适配**（见上节）：均为计划明定行为变化的对应改写，断言语义保持；stage1-golden-path.spec.ts 的相机拖拽改中键属「原样保留」裁定的最小机械适配（该测试断言旧左键环绕行为与新计划冲突，测试意图「机位变化后 F 聚焦复位」不变）。
6. **计划 Interfaces `TransformGizmo.activate(mode:'translate'|'rotate'|'scale')` 未按签名产出**（重门①独立评审指出，本条补记档）：实现走 `useKeyboardShortcuts`（W/E/R）→ `store.setTool('move'|'rotate'|'scale')` → Viewport 订阅 → `gizmo.sync()` → `TOOL_MODES[tool]` → `controls.setMode(mode)`＋`attachProxy`＋`applyAxisConstraints` 换模（transformGizmo.ts:252/296-346/414-423）。处置＝书面反驳不补方法：模式状态单一事实源在 store.tool（撤销栈/工具栏按压态/e2e 断言同源），TransformGizmo 为无模式投影（sync 从 store 派生）；若 activate 绕过 store 即造第二事实源，若走 store 则是无消费者的别名壳（未测试死代码）。行为等价性由 tests/e2e/navigation-transform.spec.ts W/E/R 三模式断言覆盖（`gizmoState.mode`＝translate/rotate/scale）。计划文件只读（红线），接口面偏差以本记档承接。
