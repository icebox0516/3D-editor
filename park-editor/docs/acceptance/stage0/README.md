# Stage 0 验收记录（Task 5）

记录日期：2026-11-18。以下仅记录本任务在隔离工程中的实际执行与截图检查结果，不代表后续整体复核已完成。

## 最终命令

在 `park-editor/` 中分别执行：

| 命令 | 退出码 | 实际结果 |
| --- | ---: | --- |
| `npm run test:e2e` | 0 | 3 个 spec 文件，26/26 通过：`layout.spec.ts` 14、`viewport.spec.ts` 5、`interactions.spec.ts` 7；真实 Chromium，3 workers，23.9 秒。 |
| `npm run test:unit` | 0 | 4 个测试文件，49/49 通过：`project` 1、`commands` 19、`editorStore` 7、`scaffold` 22。 |
| `npm run typecheck` | 0 | `tsc -b --pretty false` 无错误。 |
| `npm run check:isolation` | 0 | 输出 `Isolation scan passed`。 |
| `npm run build` | 0 | Vite 8.3.8，34 个模块完成转换并生成 `dist/`，212 毫秒。 |
| `npm run lint` | 0 | oxlint 检查 24 个文件、116 条规则，0 warning / 0 error。 |

最终未通过项：无。TDD RED、测试取证修正和中间失败见 Task 5 实现报告；上表只采用当前代码上的最终结果。

## Chromium 与 console 采集

- 浏览器：Chromium `159.0.8154.6`。
- 视口：五张指定截图均为 `1440×900`。
- `console.json` 统计：7 条 `interactions.spec.ts` 测试，`console.error` 0、`console.warn` 4、`pageerror` 0。
- 采集范围：仅 `tests/e2e/interactions.spec.ts` 的全部测试，采集 `console.error`、`console.warn` 和 `pageerror`。不包含 `layout.spec.ts` 或 `viewport.spec.ts`，不得将此 JSON 解读为全套 E2E 的 console 汇总。
- 四条 warning 均来自首条交互测试的 WebGL 驱动性能提示：`GL Driver Message (OpenGL, Performance, GL_CLOSE_PATH_NV, High): GPU stall due to ReadPixels`，其中末条带 `this message will no longer repeat`。完整原文与所属测试保留在 `console.json`，未删除或改写。
- `layout.spec.ts` 与 `viewport.spec.ts` 仍执行各自的错误监听/断言；`viewport.spec.ts` 的 WebGL 初始化失败用例按原测试设计预期产生 WebGL console error，不属于上述正常交互采集。

## 截图与人工检查

所有指定 PNG 都由最终 `interactions.spec.ts` 的真实 Chromium 页面流程生成，不是复制或静态合成。

| 文件 | 尺寸 | 实测画面与检查 |
| --- | --- | --- |
| `idle-1440.png` | 1440×900 | 默认布局完整，WebGL 网格清晰铺满主视口，右侧面板、顶部、工具栏和状态栏均在位；既有视口测试另行验证真实 WebGL2 与 drawing buffer resize。 |
| `right-collapsed.png` | 1440×900 | 右侧属性通过“收起”按钮实际收起，只留展开入口，视口随之扩展，无异常裁切。 |
| `drawers-overlay.png` | 1440×900 | 场景／图层和资产两个覆盖抽屉同时可见；资产抽屉只显示“当前没有可用资产”，无按钮。测试对抽屉前后 viewport bounding box 做精确相等断言。 |
| `pure3d.png` | 1440×900 | 顶部、左侧、右侧和状态 HUD 均隐藏，1440×900 全视口只显示连续 WebGL 网格。 |
| `help-keyboard.png` | 1440×900 | 对话框只列五组快捷键：Ctrl/Cmd+Z、Ctrl/Cmd+Shift+Z、Ctrl/Cmd+Y、Esc、Tab（含 Shift+Tab）；通过键盘进入对话框，“关闭”按钮有清晰暖金焦点圈。 |

人工逐张检查结合 26 条 E2E 的实际状态断言确认：

- 中文可读，无空白 canvas 或异常裁切；正文和关键数值未见 8–9px 小字，既有属性／图层 13px 测试通过。
- 抽屉不调整 viewport 尺寸；纯三维保留同一个 `#viewport` 的既有测试继续通过。
- 选择／平移、四菜单及其命令、撤销／重做、网格、属性收起、两个抽屉、纯三维、新建确认、帮助关闭均有真实状态变化。
- 原生 button 的 Enter／Space 与 Tab／Shift+Tab 路径通过；菜单 Esc、外部点击、命令后的焦点恢复，以及帮助最高层 Esc 顺序通过。
- 无模式选择、无空菜单；资产抽屉没有新增关闭按钮或额外文案。

## Stage 0 Exit Criteria 逐项证据

1. **独立工程安装、类型检查、测试、构建和启动**：本任务未修改依赖，也未重复执行安装；最终 typecheck、unit、E2E、build 均退出 0，E2E 的独立 webServer 实际启动 Vite `127.0.0.1:4173` 并完成真实浏览器测试。安装能力不由本轮重复声明。
2. **可序列化设计源、名称撤销／重做与连续输入合并**：最终 49 条 unit 全绿，其中 `project`、`commands`、`editorStore` 套件覆盖默认设计源、补丁命令、撤销／重做及连续 rename 合并；新增真实 Chromium 测试覆盖 Ctrl/Cmd+Z、Ctrl/Cmd+Shift+Z、Ctrl/Cmd+Y 和输入宿主保护。
3. **视口优先 UI 与输入安全快捷键**：三个 E2E 文件最终 26/26，覆盖四菜单、直接工具、上下文属性、覆盖抽屉、精简状态栏、纯三维、菜单／对话框焦点与 Esc 顺序；五张截图提供视觉证据。
4. **WebGL2 resize 与资源生命周期**：既有 `viewport.spec.ts` 5/5 原样通过，包含真实 WebGL2、resize、网格像素变化、OrbitControls、初始化失败、两次 React 根卸载／重挂载，以及 canvas／RAF／ResizeObserver 清理。
5. **静态隔离**：`npm run check:isolation` 退出 0。**临时排除旧区的独立实测归阶段 1 最终任务，本阶段未执行**，此处不预写通过。
6. **完成声明证据**：本 README 只引用本轮最终命令、测试、console JSON 和实际截图；未使用旧版测试数量或历史完成记录替代。

## 非阻塞提示

- `npm run build` 成功，但 Vite 报告 `dist/assets/index-KnV3Zb2A.js` 为 786.33 kB（gzip 209.61 kB），超过 500 kB chunk 提示阈值。本任务未改构建配置或依赖，留待后续任务评估代码拆分。
- 软件 WebGL 驱动产生上述 4 条 `ReadPixels` 性能 warning；正常交互 `console.error` 与 `pageerror` 均为 0。
