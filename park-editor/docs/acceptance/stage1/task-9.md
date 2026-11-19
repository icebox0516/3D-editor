# Stage 1 Task 9 验收记录

记录日期：2026-11-19。范围：`.park.json` 严格校验、文件菜单（新建/打开项目/保存项目/另存为）、Ctrl/Cmd+S 显式保存、打开后全量重算与继续编辑。真实浏览器为 Playwright 启动的 Chromium（webServer `npm run dev` @127.0.0.1:4173，视口 1440×900，`reuseExistingServer: false`）。本任务无旧区复制迁移（计划 Files 未列 legacy 复制项）；新增依赖 `zod@4.6.7`（计划 Step 1 明示 `npm install zod`）。

## TDD 轨迹

1. **RED（unit）**：新建 `tests/unit/projectFile.test.ts`（16 用例）后 `npm run test:unit -- tests/unit/projectFile.test.ts` 失败于模块不存在（`Failed to resolve import "../../src/persistence/projectFile"`，1 failed / no tests）——预期红灯。
2. **GREEN（unit）**：实现 `src/persistence/projectFile.ts`（zod 严格 schema）后同命令 **16/16 通过**。
3. **RED（e2e）**：Step 3 实现前新建 `tests/e2e/project-file.spec.ts`（4 用例），跑 `--grep "corrupt"` 失败于 `waiting for getByRole('button', { name: '打开项目' })` 超时——菜单命令未实现的预期红灯。
4. **GREEN 首轮（e2e）2/4**：实现 Step 3 接线后 corrupt 与 Ctrl+S 用例通过，主用例与另存为用例失败。
5. **测试侧两处缺陷修正（非实现缺陷，如实记录）**：
   - **另存为用例与 dialog 死锁**：`await click('另存为')` 会等待输入事件确认，而 `window.prompt` 阻塞页面主线程，与后行的 `await dialog.accept()` 互等（经独立诊断脚本 `diag-saveas.tmp.mjs` 实证：dialog 事件已发出、click 卡在 `performing click action`）。修正为 Playwright 官方模式——click 不先行 await，先 `await dialog.accept(...)` 再 `await clickAs`；取消分支同款。
   - **主用例拖动落空**：打开项目后相机恢复到保存时 F 聚焦香樟的位姿（target ≈ 设计 (-11.6,-8.3)），花坛顶点 (6,4) 不在视野内，顶点拖动手势落空（outline[2].x 收到 6.0 而非 9.0）。修正为拖动前用 DEV 桥 `focusBounds([-8,0,-6],[8,2,6])` 聚焦花坛——这只移动相机，不改变被断言的设计源。
6. **GREEN 终轮（e2e）4/4**（35.5s / 7.9s / 4.3s / 6.8s）。

## 核心行为（4 用例承证，`tests/e2e/project-file.spec.ts`）

- **格式边界（unit 16 用例，`tests/unit/projectFile.test.ts`）**：`parseProject('{')` → 「项目文件不是有效 JSON」；`version:99` → 「不支持的项目格式版本」；字段缺失/未知顶层字段（含 `assetLibraryVersion`）→ 「项目字段不complete：…」前缀错误；重复对象 ID（数组内 + 跨对象集合）、非有限数（`1e999`→Infinity 注入 site.width）、无效多边形（<3 顶点与自交两种）、未知资产 ID（对 `ASSET_CATALOG` 检查）、非 PNG/JPEG Data URL（`^data:image\/(png|jpeg);base64,`）均被拒绝；完整 fixture serialize→parse 往返 `toEqual` 逐位相等；schema 为 `z.strictObject`（嵌套全 strict），不含生成几何/命令历史/查看器快照/资产库版本（`'assetLibraryVersion' in projectFixture() === false` 且注入被拒）。
- **保存（主用例）**：完整建立花坛+十字路口+香樟+底图后菜单「保存项目」→ download 建议文件名 `验收园区.park.json`，状态栏 `file-status` 显示「已保存 验收园区.park.json」；下载内容与 store 设计源逐位一致（regions/paths/assets/referenceImage.dataUrl/layers 各自 `toEqual`）。
- **captureInitialCamera**：保存前按 F 聚焦香樟（相机变化不经手势命令，store.camera 仍旧值）→ 下载文件 `camera` 为聚焦后位姿（断言 `saved.camera ≠ before.project.camera`）——位姿不同才提交 `set-camera` 命令的兜底被实证；位姿相同时不产生命令（undoCount 断言覆盖于取消分支前后）。
- **打开与全量重算（主用例）**：刷新后空项目（新默认 ID）上传刚下载的文件 → 状态栏「已打开项目 验收园区」；等待生成链稳定后断言：项目 ID/name 一致、区域/道路/资产数量 seed 变换逐位一致（`toEqual`）、底图 Data URL 逐位一致、图层一致、相机回到保存时固化的位姿（store.camera `toEqual saved.camera` + DEV 桥 `getCameraPose()` 逐轴 `toBeCloseTo`）、三个生成 owner 全部 ready、撤销栈为空。打开走 `GenerationController.rebuildAll`：作废全部在途任务（TaskLedger 哨兵）、清空 ArtifactCache 与已渲染 Group，再按当前生成器重算——不复用旧画面结果。
- **继续编辑（主用例）**：打开后拖动花坛顶点 (6,4)→(9,6) 并再次保存，第二次下载 outline 变化（`x≈9`）——不是只读还原。
- **另存为（用例 2）**：两次 download 分别断言建议文件名 `园区A.park.json` 与 `园区B存档.park.json`（`园区B/存档` 的路径分隔符被清理）；prompt 默认值为当前项目名；确认后项目名仍为「园区A」（仅影响本次下载文件名）；取消（dismiss）后零新增 download 且项目名不变。
- **Ctrl+S（用例 3）**：项目名称输入框聚焦时按 Ctrl+S → 恰一次项目下载（建议文件名 `快捷键园区.park.json`）、零 `dialog` 事件（无浏览器保存页）；「保存中重复按键不并发」经 `setBeforeProjectSave` 挂点注入受控 gate 实证：保存挂起期间连按三次 Ctrl+S，释放 gate 后 downloads 计数恰为 1。
- **损坏文件（用例 4）**：上传 `{` → 状态栏「打开失败：项目文件不是有效 JSON」且当前项目逐位不变（`project.id` 不变、`project` `toEqual`、undoCount 不变）；`version:99` → 「打开失败：不支持的项目格式版本」同样项目不变。
- 四用例全程 console 零错误零 pageerror。

## 实现要点

- `src/persistence/projectFile.ts`：`parseProject(text)`（计划字面实现：JSON.parse 失败/版本判定/首条 issue 消息）、`serializeProject = (project) => JSON.stringify(project, null, 2)`、`parkFileName(name)`（清理路径分隔符/控制字符/首尾空白 + 大小写不敏感剥除后统一 `.park.json` 后缀 + 空名回退「未命名园区」）、`downloadProject(project, fileName = project.name)`（Blob + anchor.click + `setTimeout(revokeObjectURL)` 点击后 revoke）。区域 outline 逐个走 `validatePolygon`（superRefine）；图层/区域/道路/资产四数组 ID 唯一性 + 对象 ID 跨集合全局唯一（superRefine）。
- `src/runtime/editorRuntime.ts`（计划 Files 外新增，见下节）：Viewport 挂载时注册 `{viewport, generation}` 的模块级桥；`captureInitialCamera()`（`viewportRuntime.getCameraPose()`，仅位姿不同提交一条设置相机命令）；`saveProject(fileName?)`（saveBusy 防并发 → captureInitialCamera → `await beforeProjectSave()` → **重新读取** store 最新 project 下载，不用捕获前旧引用）；`openProjectFile(file)`（`file.text()` → parse → `rebuildAll` → `reset` → 状态栏消息；失败只报错不改项目）；`setBeforeProjectSave(hook)` 为 Task 10 `recoveryService.flush()` 的预留挂点（当前默认立即完成）。
- `src/generation/generationController.ts`：新增 `rebuildAll(project)`——遍历 tracks 逐 owner `voidInflight`（TaskLedger 哨兵作废在途任务）+ `cache.remove` + `reconciler.remove` + `clearState`，`tracks.clear()` + `cache.clear()` 后 `reconcileProject(project)` 全量重发；track key（`${kind}:${id}`）经 `ownerFromKey` 反解。
- `src/state/editorStore.ts`：`fileStatus: { kind, text } | null` 与 `saveBusy: boolean` 两个状态字段（FileStatus 类型导出）；`reset` 语义不变（打开复用 reset 完成替换 store + 清撤销栈 + 清生成状态）。
- `src/ui/TopBar.tsx`：文件菜单新增「打开项目」（隐藏 input `accept=".park.json,application/json"`，`projectPicker` 同款点击时才访问 ref 的模式）、「保存项目」（`void saveProject()`）、「另存为」（`window.prompt('另存为文件名', project.name)`，null 取消即返回——不写文件不修改项目）；新建/导入参考底图保持原样。
- `src/ui/useKeyboardShortcuts.ts`：Ctrl/Cmd+S 在输入焦点 guard 与历史快捷键之前处理——`event.preventDefault()` 阻止浏览器默认保存页后调用与菜单同一个 `saveProject()` 异步动作。
- `src/ui/StatusBar.tsx`：`file-status` 显示 fileStatus（error 用 `status-error` 红、info 用新增 `status-file` 绿）。
- `src/runtime/Viewport.tsx`：创建 GenerationController 后 `setEditorRuntime({viewport, generation})`，cleanup 时注销。

## 计划 Files 清单之外的必要联动文件（如实列出）

计划 Task 9 Files 未列但实现所需：`src/runtime/editorRuntime.ts`（新建——TopBar/快捷键访问 viewport 相机与全量重建的跨组件桥，避免把 three 实例塞进 zustand；保存/打开动作与 Task 10 flush 挂点同置于此）、`src/generation/generationController.ts`（`rebuildAll`——「清空 ArtifactCache、终止旧 Worker 任务、按当前生成器重算」的落点）、`src/ui/StatusBar.tsx`（计划要求「保存/打开结果必须在状态栏可见」）、`src/runtime/Viewport.tsx`（runtime 桥注册/注销，与既有接线同点）、`src/styles.css`（`.status-file` 一条样式）、`package-lock.json`（zod 安装产物）。

## 对计划的偏差与保守推广（记档）

1. **`z.discriminatedUnion` 未使用**：计划建议「schema 用 z.strictObject/z.discriminatedUnion」，但 domain（Task 1 已定型的 `ParkProject`）将 regions/paths/assets 设计为三个分立数组字段，类型判别已由三个独立 `z.strictObject`（各自 `kind` literal）完成；强行引入 discriminatedUnion 没有自然消费位置，只会增加一层无意义的包装。strictObject 全部照用。
2. **「终止旧 Worker 任务」的语义**：按既有 Worker 协议实现为 TaskLedger 哨兵作废（在途结果返回时 `isLatest=false` 被忽略），不新增 Worker 级 cancel API。
3. **`await recoveryService.flush()`（计划注明 Task 10 接入后）**：本任务以 `setBeforeProjectSave` 挂点预留（默认立即完成），Ctrl+S 防并发用例即注入该挂点验证——Task 10 接入时替换挂点实现即可，无需再改保存流程。

## 质量门自测汇总（本会话实测命令与结果）

| 命令 | 结果 |
| --- | --- |
| `npm run typecheck` | exit 0 零错 |
| `npm run lint` | 0 warnings 0 errors（88 文件；首轮 1 warning = 控制字符正则〔计划要求的清理逻辑〕，加注释禁用后归零） |
| `npm run check:isolation` | Isolation scan passed |
| `npm run test:unit` | **13 文件 132 用例全绿**（Task 8 基线 116 + 本任务 16） |
| `npm run test:e2e`（全量，`--workers=1` 串行） | **14 文件 51 用例全部通过**（既有 47 零回归 + 本任务 project-file 4/4），exit 0，8.8m |
| `npm run test:e2e`（全量，默认多 worker） | 首轮 41 passed / 10 failed——失败全部为既有用例的 30s/5s 超时（undo/redo、viewport 像素断言、菜单 popup 等，与本任务改动无逻辑交集），且失败点两轮漂移（layout:80→过、layout:52→挂）；单 worker 串行复跑同批 + 全量 51/51 全绿，确认为多 worker 并行 WebGL 的 GPU 负载抖动（诊断脚本曾捕获 `GPU stall due to ReadPixels` 警告），非本任务回归 |

## 结论

计划 Task 9 四个 Step 全部按 TDD 完成：`.park.json` 严格格式边界（unit 16 用例）、文件菜单四命令 + Ctrl+S 显式保存（含防并发与输入焦点语义）、打开后全量重算与继续编辑（e2e 4 用例浏览器证明）、损坏文件不破坏当前项目。质量门全绿。
