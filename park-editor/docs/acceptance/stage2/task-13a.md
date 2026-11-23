# Task 13a：pointercancel 回滚 / recovery 多项目＋单例——验收证据

计划：`docs/superpowers/plans/2026-11-19-park-editor-stage2-full-generation.md`「Task 13: 技术卫生与阶段 1 遗留清理（重门⑥）」Steps 项 1–2（以文件头部 2026-11-20 三轮裁定块为最新效力）。
本批范围＝项 1（pointercancel 回滚）＋项 2（recovery 多项目＋模块级单例）；项 3–5（snapshotBuilder/MOUSE/viewerZip/接触阴影）不在本批，由后续批次承担。

## 实现面

| 文件 | 变更 |
|---|---|
| `src/runtime/drawingController.ts` | `onPointerCancel` 从「只清 dragState/pressState」升级为回滚：顶点拖动预览曾直接改写中性可视化几何＋手柄位置（`previewVertexDrag`），手势被打断时按设计源（手势期间未提交）重建被拖 region/path 的 fill/outline/line 几何与全部顶点手柄——预览回滚到手势前，不残留「画面已动、设计源未提交」的半提交状态；dragState 已清空 ⇒ 迟到的 pointerup 不再提交任何命令 |
| `src/persistence/recoveryService.ts` | 新增 `dropProject(projectId)`：同步取消该项目 pending 快照与 400ms 定时器（否则迟到落盘会复活已放弃项目的恢复点）；删除事务排队在 `writeChain` 之后（在途写 settle 后才删，杜绝「先删后写」复活）；内存 `latest` 属于该项目时一并清空。模块 doc 同步登记 |
| `src/runtime/editorRuntime.ts` | 新增私有 `dropReplacedProjectRecord(nextProjectId)`：读替换前项目 ID，ID 不同则消费其恢复点（同 ID 重开不消费——记录与显式打开时间仍可比较，交启动恢复对话框语义）；删除失败只记不阻塞替换。接入 `openProjectFile`（打开项目＝替换当前项目）与 `restoreRecoveryRecord`（恢复＝替换当前项目） |
| `src/ui/TopBar.tsx` | `createNewProject`（新建＝删除当前项目并新建）：reset 前捕获被替换项目 ID，fire-and-forget `dropProject`（其 pending 取消为同步语义）；删除失败不阻塞新建 |
| `tests/e2e/region-editing.spec.ts` | 新用例「pointercancel during vertex drag rolls the preview back with no half-committed state」：注入 `PointerEvent('pointercancel')`；DevBridge 类型扩 `requestFrame`/`waitForFrame`（on-demand 渲染下取消后显式落帧取证） |
| `tests/unit/recoveryService.test.ts`（新） | 6 it：单例钉住（静态/动态重复导入同实例）＋dropProject 五面（pending 取消、正对照、在途写后排删除、只消费目标项目、latest 清空）；recoveryDb 原语全 mock（node 环境无 IndexedDB，零新依赖） |
| `tests/e2e/recovery.spec.ts` | 新用例「replacing the project consumes the replaced project recovery point (multi-project isolation)」：落盘→新建→记录 0；防抖窗口内新建→pending 不迟到落盘；新项目自己的恢复点照常；刷新后启动只提示当前编辑过项目 |

## TDD 红绿记录（本会话实测）

### 项 1：pointercancel 回滚

- **红**：`npx playwright test tests/e2e/region-editing.spec.ts --grep "pointercancel"` →
  **1 failed**，失败于回滚断言 `region-editing.spec.ts:223`（`canvas must return to the pre-gesture frame` 收到 false）——取消后画面仍停在拖动半程；前置自证断言（拖动预览上屏可见）已通过，证明红来自取消回滚缺失而非拖动无效。
- **绿**（实现 `onPointerCancel` 回滚后）：同命令 → **1 passed (5.2s)**；回归组合跑中复验 **ok (6.0s)**。

### 项 2：recovery 多项目＋单例

- **红（unit）**：`npx vitest run tests/unit/recoveryService.test.ts` → **4 failed / 2 passed**——4 处 `TypeError: service.dropProject is not a function`；2 通过＝单例钉住断言（模块级单例在实现前已成立，属钉住性质，见偏差①）＋防抖正对照（设计内，防 mock 失真）。
- **红（e2e 接线）**：`npx playwright test tests/e2e/recovery.spec.ts --grep "multi-project isolation"` → **1 failed**，失败于 `recovery.spec.ts:313`（新建后 `readRecoveryRecords` 仍 1 条——被替换项目恢复点残留）。
- **绿（unit）**：同命令 → **6 passed (6/6)**。其间修正 1 处测试笔误（dropProject 后误 mockClear 掉 delete 调用记录，属测试代码修正非产品代码）。
- **绿（e2e）**：同命令 → **1 passed (7.8s)**；组合跑复验 **ok (7.4–7.6s)**。

## 完成定义·定向门（本会话实测）

| 门 | 命令 | 结果 |
|---|---|---|
| 全量 unit | `npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run test:unit` | **40 文件 / 511 tests 全绿**（含新增 recoveryService.test.ts 6 it；42.80s） |
| typecheck | `npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run typecheck` | **exit 0 零错** |
| lint（增测自证，非本批完成定义） | `npm --prefix .../park-editor run lint` | exit 0；4 warning 全在既有 legacy 迁移资产（osmanthusShapeProfile/osmanthusGeometry/fortuneiGeometry/asset_deadwood），零涉及本批文件 |
| 受影响面 e2e 回归 | `npx playwright test tests/e2e/recovery.spec.ts tests/e2e/region-editing.spec.ts`（workers:2 组合） | 3 轮：首轮 9 例中 1 failed（「debounced recovery point survives reload」，300s 重用例）→**单跑复核立即 1 passed (8.2s)**→组合第 2、3 轮均 **9 passed (39.2s/38.8s)**。判并行负载时序抖动（该用例含生成链 waitForSettled 轮询；playwright.config 已注高负载超时既例），非本批回归——本批改动对该用例唯一路径＝恢复入口新增的 `dropReplacedProjectRecord`，对无记录的新默认项目是成功 no-op delete，无失败机理 |

## 偏差记档

1. **单例测试为钉住断言（非红）**：`recoveryService` 模块级单例（`export const recoveryService = new RecoveryService()`）在实现前已成立，全仓唯一实例化点即模块自身；单测断言（静态/动态重复导入同实例）按计划「单测断言」要求落位并钉住该保证，红信号由同项的多项目隔离测试承担（4 处 dropProject 缺失）。
2. **`recoveryDb.ts` 零改动**：计划 Files 行列 `Modify: src/persistence/recoveryDb.ts`——按项目 ID 隔离的 DB 原语已就位（object store 以 `project.id` 为键、`deleteRecovery(projectId)`），缺口在服务编排（pending 取消/删除排队）与替换流程接线层，均在 `recoveryService.ts`/`editorRuntime.ts`/`TopBar.tsx` 落位；未为改而改。
3. **接线范围扩展到「打开/恢复」**：计划文本点名「删除/新建项目」；当前 UI 无独立删除项目出口（新建即「替换当前项目」），而 `openProjectFile`/`restoreRecoveryRecord` 与新建同属项目替换路径，残留问题同型，故接入同一 `dropReplacedProjectRecord` 语义（同 ID 重开不消费）。此为对计划语义的等价落位，非范围外新功能。
4. **组合 e2e 首轮 1 例失败**：见上表回归行——单跑复核通过＋组合连跑 2 次全绿，按计划 Global Constraints「全量 e2e 失败时先单跑复核再判」处理并记档；编排器重门复跑如再现将按同一通道复核。
