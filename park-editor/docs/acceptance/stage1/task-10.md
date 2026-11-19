# Stage 1 Task 10 验收记录

记录日期：2026-11-19。范围：IndexedDB 原子恢复点（`park-editor-recovery` version 1 / store `records` 以项目 ID 为键）、400ms 防抖串行写入与 `flush()`、启动恢复对话框（恢复/忽略）、显式 `.park.json` 文件保护、写失败可见。真实浏览器为 Playwright 启动的 Chromium（webServer `npm run dev` @127.0.0.1:4173，视口 1440×900，`reuseExistingServer: false`）。本任务以 e2e 时序测试为主（计划明示无新增单元测试文件）；零新增依赖、零旧区触碰。

## TDD 轨迹

1. **RED（e2e）**：新建 `tests/e2e/recovery.spec.ts`（4 用例）后 `npx playwright test tests/e2e/recovery.spec.ts` → **4 failed**——失败点全部为功能未实现：IndexedDB `park-editor-recovery` 不存在（`readRecoveryRecords` 读到 `[]`，`expect(baseline).toHaveLength(1)` 失败）、`recovery-dialog` testid 不存在。预期红灯。
2. **GREEN 首轮 3/4**：实现 `recoveryDb.ts` / `recoveryService.ts` / `RecoveryDialog.tsx` 及 editorStore/TopBar/editorRuntime 接线后，用例 2/3/4 通过；用例 1 失败于 `getByRole('button', { name: '网格' })` 等待超时。
3. **测试侧缺陷修正（非实现缺陷，如实记录）**：用例 1 里「网格」命令在「视图」菜单，测试却先点了「文件」菜单——菜单找错（与 Task 9 同类的测试侧修正）。改为先点「视图」。
4. **GREEN 终轮 4/4**（17.0s / 5.9s / 11.9s / 10.3s，`npx playwright test tests/e2e/recovery.spec.ts` 与计划字面命令 `npm run test:e2e -- tests/e2e/recovery.spec.ts` 各复跑一次均 4/4）。

## 核心行为（4 用例承证，`tests/e2e/recovery.spec.ts`）

- **时序 1｜防抖落盘 + 刷新 + 恢复得到新修订**：画花坛 + 改名「恢复园区」→ 等待 400ms 防抖与事务完成（取证：直接读 IndexedDB `records` 恰 1 条）→ 刷新（新默认项目 ID ≠ 恢复点项目 ID）→ 恢复对话框出现（`recovery-dialog` 展示项目名「恢复园区」与恢复时间）→ 键盘可达验证（初始焦点在「恢复」、`Esc` 后对话框仍在、`Tab`/`Shift+Tab` 在两按钮间循环）→ `Enter` 恢复 → store 项目 ID 回到恢复点 ID、regions 逐位 `toEqual`、undoCount 0 → 生成链全量重算 ready → 切网格命令得到 revision 1（新修订）且与恢复前网格状态相反。
- **时序 2｜防抖窗口内刷新只保留完整 rev1**：rev1（「第一步」）取证落盘后触发 rev2（「第二步」）并立即刷新 → 直接读 IndexedDB：恰 1 条记录、`revision` 与 rev1 相等、`project.name === '第一步'`、`formatVersion === 1`——无半份 rev2；启动对话框读到的也是「第一步」。
- **时序 3｜显式文件保护**：显式保存「显式保护园区」取得 download（建议文件名 `显式保护园区.park.json`）后触发自动保存（改名 + 防抖落盘）→ 已下载文件内容逐字节不变（`readFile` 前后 `toBe`）；「恢复」回到自动保存内容、downloads 计数保持 1、恢复点被消费删除（IndexedDB 0 条）；再触发一轮自动保存后刷新选「忽略」→ 只删除记录（IndexedDB 0 条）、同样零新增 download。
- **时序 4｜失败可见与事务完整性**：rev「基线修订」落盘后页面内 patch `IDBObjectStore.prototype.put` 同步抛错 → 下一轮防抖写入后状态栏 `file-status` 显示「自动保存失败」且 IndexedDB 仍为基线修订（revision 不变）；换注入为 put 成功后 `transaction.abort()` → 同样失败可见 + 基线保留；解除注入后下一次防抖写入自愈（IndexedDB 前进到「自愈修订」，revision 递增）。两轮注入全程 console 零错误零 pageerror（失败经 `writeRecovery` 的 `onerror/onabort` reject → `RecoveryService` catch → `fileStatus`，无未处理 rejection）。

## 实现要点

- `src/persistence/recoveryDb.ts`：`openRecoveryDb()`（version 1，`onupgradeneeded` 建 `records` store，连接意外关闭后允许重开）、`writeRecovery(record)`（计划字面实现：整条 `put`，`transaction.oncomplete` 才 resolve，`onerror/onabort` reject 并保留库内上一份）、`readRecovery(projectId)`（单键读 + `formatVersion/savedAt/revision/project.id/name` 形态校验，坏形态当 null）、`readLatestRecovery()`（只读 cursor 遍历全库取 `savedAt` 最新完整记录——刷新后即使新默认项目 ID 不同也能发现上一份恢复点）、`deleteRecovery(projectId)`。
- `src/persistence/recoveryService.ts`：`RecoveryService` 保存 pending 最新快照，`writeChain` 串行执行（前一次 settle——无论成败——后才发起下一次）；`schedule(project, revision)` 清旧 timer、400ms（`RECOVERY_DEBOUNCE_MS`）后 flush；`flush()` 清 timer、立即写 pending；成功才更新内存 `latest`（`oncomplete` 后语义），失败回调 `onError` 且库中保留上一份；`readLatest(projectId?)`（带参单读 / 无参 cursor 全库最新）、`discard(projectId)`；`noteExplicitSave(projectId, at?)` / `lastExplicitSaveAt(projectId)` 按「项目 ID」在 localStorage 持久记录最近显式保存时间（打开外部文件传 `File.lastModified`）。模块导出单例 `recoveryService`。
- `src/ui/RecoveryDialog.tsx`：展示项目名、恢复时间、与最近显式保存的比较结论（晚于/不晚于/无法比较——无法比较时同样由用户选择，不自动消失）；「恢复」「忽略」两个按钮，打开时聚焦「恢复」，`Tab/Shift+Tab` 焦点循环；**刻意不监听 `Esc`（Esc 不代替用户选择），backdrop 点击也不关闭**；复用 `help-backdrop`/`help-dialog` 骨架 + 少量 `recovery-*` 样式。
- `src/state/editorStore.ts`：新增 `recoveryPrompt: RecoveryRecord | null` 与 `setRecoveryPrompt`（类型 import 不引入 IndexedDB 运行时依赖，node 环境单元测试不受影响）。
- `src/ui/TopBar.tsx`：挂载时接线——`setBeforeProjectSave(() => recoveryService.flush())`（Task 9 预留挂点的 Task 10 落地：显式保存前 await flush）；`recoveryService.configure({ onError })` → 状态栏 `自动保存失败：…`；`useEditorStore.subscribe`：`revision > previous.revision && revision > 0` 时 `schedule(project, revision)`（execute/undo/redo 触发；reset 类动作 revision 归 0 不写恢复点——新建/打开/恢复的内容由各自来源承载）；启动无参 `readLatest()` → `setRecoveryPrompt`（读取失败静默，不打断编辑）。**未注册任何 `beforeunload`/`pagehide` flush 或写恢复点**（计划明令禁止，时序 2 依赖该语义）。渲染 `RecoveryDialog`，「忽略」= 删记录 + 关闭；「恢复」走 runtime。
- `src/runtime/editorRuntime.ts`：`saveProject` 成功后 `noteExplicitSave(project.id)`；`openProjectFile` 成功后 `noteExplicitSave(project.id, file.lastModified)`（外部文件以文件时间为比较基准）；新增 `restoreRecoveryRecord(record)`——恢复记录经 `parseProject(JSON.stringify(...))` 重新校验 → `rebuildAll` 全量重算 → `reset`（使用记录自己的项目 ID）→ `recoveryPrompt: null` + 状态栏「已恢复自动保存的项目 …」→ 成功后 `discard` 消费记录（删除失败不影响已完成的恢复）；校验失败显示「恢复失败：…」且当前项目不变。不写任何文件。

## 计划 Files 清单之外的必要联动文件（如实列出）

- `src/runtime/editorRuntime.ts`：Task 9 已注明「Task 10 接入 `recoveryService.flush()`」的挂点所在文件；显式保存时间记录与恢复入口同置于此。
- `src/styles.css`：`.recovery-hint/.recovery-record/.recovery-actions` 等样式（复用既有对话框骨架）。
- `tests/e2e/viewport.spec.ts`、`tests/e2e/project-file.spec.ts`：恢复对话框是全屏模态，「编辑过（revision>0）的页面刷新/React root 重挂载后会弹出」是本任务的预期产品行为——既有用例中 3 处显式 `page.reload()` 与 3 处 `remountApp()` 后新增 `dismissRecoveryDialogIfPresent`（点「忽略」后继续原断言）。这不是放松断言：两个 spec 的原断言全部保留（viewport 9 用例、project-file 4 用例全绿）。`road-junction.spec.ts` 的 Vite 依赖优化 reload 发生在页面加载期（任何命令之前，无恢复点）无需改动——全量 e2e 实证。

## 对计划的偏差与保守推广（记档）

1. **恢复成功后删除该恢复记录**：计划明文「忽略只删除该记录」；恢复路径计划未明说。实现为恢复成功即消费记录（`discard`），避免下次启动对已恢复内容重复弹窗（时序 3 断言恢复后 IndexedDB 0 条承证）。删除失败不回滚恢复。
2. **`schedule` 接线在 TopBar 的 store subscribe，而非 editorStore 内部**：保持 zustand store 纯净（不把 IndexedDB 生命周期带进 node 单元测试的 store import 链），接线条件 `revision 递增且 > 0` 同时天然排除 reset（新建/打开/恢复）写恢复点——打开外部文件后立即弹「恢复旧点」的误报因此不会发生。
3. **对话框弹出条件不设「当前项目为空」限制**：按计划「启动时调用无参 readLatest()……发现恢复记录时展示」，一律弹窗交用户选择（含「与最近显式保存同步」情形，文案三档区分）。

## 质量门自测汇总（本会话实测命令与结果）

| 命令 | 结果 |
| --- | --- |
| `npm run test:e2e -- tests/e2e/recovery.spec.ts && npm run typecheck`（计划 Step 4 字面命令） | 4 passed (47.4s)；typecheck exit 0 零错 |
| `npm run lint` | 0 warnings 0 errors（92 文件） |
| `npm run check:isolation` | Isolation scan passed |
| `npm run test:unit`（全量） | **13 文件 132 用例全绿**（与 Task 9 基线持平，本任务无新增 unit 文件，符合计划） |
| `npm run test:e2e -- --workers=1`（全量串行） | **15 文件 55 用例全部通过**（Task 9 基线 51 零回归 + 本任务 recovery 4/4），exit 0，9.6m |

## 结论

计划 Task 10 四个 Step 全部按 TDD 完成：三条时序（防抖落盘恢复、防抖窗口内刷新只保留完整 rev1、显式下载文件不被自动保存触碰且恢复/忽略零写文件）与失败注入（put 抛错、事务 abort → 上一份保留 + 状态栏失败 + 自愈）均由真实浏览器 IndexedDB 取证承证；`beforeunload`/`pagehide` 零注册。质量门全绿。
