# Task 10 验收证据：轮廓边线转路径快照

日期：2026-11-23 ｜ 工作树：`.worktrees/park-editor-rebuild`（park-editor/）

## 交付面

| 文件 | 角色 |
|---|---|
| `src/generation/edgeReuse.ts`（新建） | 纯函数：`chainEdges`（外环/连续边链，支持环绕；内环默认不选——`Region.outline` 为单一外环，schema 无洞环，链只取该外环并记档于模块头注释）、`offsetChain`（闭合环走 Clipper jtMiter 偏移〔CCW 归一，inner=负 delta/outer=正 delta；凹形深缩取面积最大主环、取向恒 CCW 不翻转；过度内缩=空数组〕；开放链走逐顶点 miter 横向偏移〔内侧由外环书序决定，限幅 2 与 wallPath 同值〕）、`applyOpenings`（开口段移除切分：闭合环弧长区间环绕拆分＋重叠合并；开放折线两端夹取）、`polylineArcLength`、`nearestOutlineEdge`（边拾取）、`resolveEdgeChainForPreview`（半选态归一）、`buildEdgeReusePreview`（链→偏移→开口合成，预览与确认共用单一推导） |
| `src/state/editorStore.ts`（修改） | `EdgeReuseDraft` 预览态（与 draft 同语义：不进撤销栈、reset 清空）＋ `beginEdgeReuse`/`updateEdgeReuse`/`pickEdgeReuseEdge`（首点起点/次点终点/再次重启）/`confirmEdgeReuse`（一条命令批量 append N 段；全外环无开口=闭合路径首尾复写，其余=开放路径；类别取入口按钮默认〔围墙/绿篱〕＋默认预设配方参数；seed=hashString(id) 与绘制同构）/`cancelEdgeReuse`；`setPathCategory`（路径类别后续选择：单命令同改类别＋默认预设＋配方默认参数） |
| `src/runtime/drawingController.ts`（修改） | 边线转路径交互：预览态＋选择工具下画布左键全部由边拾取消费（容差 1m）；`syncEdgeReuse` 渲染链高亮线（y=0.09）＋偏移/开口预览线（琥珀色，y=0.11，开口断口由分段自然显现），挂在 layer-paths 图层、不进 ArtifactCache/快照 |
| `src/ui/ContextPanel.tsx`（修改） | 区域属性面「边线转围墙/边线转绿篱」入口（入口按钮决定默认类别）；`EdgeReuseContext` 预览面板（状态文本/重置全环/偏移侧/偏移距离与开口宽度/位置滑杆实时预览/预览段数/确认〔空段禁用〕/取消）；路径面板新增「路径类别」下拉（后续选择） |
| `src/runtime/Viewport.tsx`、`src/ui/useKeyboardShortcuts.ts`（修改） | 预览态→控制器同步接线（初始＋订阅：预览参数或源区域轮廓变化即重建）；Esc 取消预览态 |

交互链路（计划 Task 10 Step 2）：区域选中 →「边线转围墙/绿篱」→ 点选起止边（第三次点选重启链；半选态预览回落全环）→ 偏移/开口滑杆实时预览 → 确认建独立可编辑路径快照。预览态不改设计源；确认才建路径（一条命令可撤销，开口切分多段一次全撤）；源区域不变、源轮廓后续修改不联动快照。

## 定向测试证据（本会话实测）

- 定向 unit：`npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run test:unit -- tests/unit/edgeReuse.test.ts`
  → **37 passed (37)**，红→绿齐全（初跑模块缺失红灯；实现后经两轮修复〔游走顶点二圈乱序、开放链终点取模〕转绿）。
  覆盖：全外环闭合链/连续边链（含环绕、单边、CW 取向标注、非法索引）/内·外偏移距离与方向（矩形 10×10 内缩=8×8、外扩=12×12；凹 L 形内缩全部点在原形内＋reflex miter 点 (1.5,1.5) 在位＋面积 9、取向不变；开放链直边与 90° 转角 miter 精确交点；CW 取向内侧翻转；过度内缩=空）/开口切分（闭合环单开口=1 段 38m、双开口=2 段各 18m、跨接缝环绕、重叠合并=34m、开放链跨顶点插值=2 段、零宽=原样、过宽=空）/合成与半选态归一/边拾取容距/store 命令语义（预览态不进撤销栈、闭合确认 5 点首尾相接±5/±3、开口两段一条命令、源轮廓修改不联动、区域消失安全清态、类别后续切换单命令）。
- 定向 e2e：`npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run test:e2e -- tests/e2e/edge-reuse.spec.ts`
  → **2 passed**（用例①全外环闭合围墙〔预览纯度：滑杆后 paths 空/revision 不动/轮廓恒等；确认 5 点首尾相接、内缩 ±5/±3、wall owner 就绪；Esc 取消；撤销/重做；顶点拖动后区域变而快照点恒等〕；用例②局部边链＋外偏移＋开口＝2 条开放绿篱同一条命令〔两 hedge owner 就绪；撤销一次全撤、重做恢复〕）。
  初跑红灯：入口按钮缺失（功能缺失型失败）；第二轮暴露真实缺陷——半选态 `chainEdges(outline, n, null)` 抛「无效边索引」致 React 渲染树崩溃，加 `resolveEdgeChainForPreview` 归一修复＋回归单测后转绿。
- typecheck：`npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run typecheck` → exit 0 零错。

## 回归证据（改共享面后加跑）

- 全量 unit：`npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run test:unit` → **37 文件 471 passed**。
- 受波及 e2e（改动共享面 editorStore/ContextPanel/drawingController/快捷键/Viewport）：`run test:e2e -- tests/e2e/layout.spec.ts tests/e2e/wall.spec.ts tests/e2e/hedge.spec.ts tests/e2e/road-presets.spec.ts tests/e2e/junction-extensions.spec.ts tests/e2e/stage1-golden-path.spec.ts` → **29 passed**。

## 截图证据（docs/acceptance/stage2/，e2e 归档＋人工判读）

| 文件 | 内容 | 判读 |
|---|---|---|
| `task-10-preview-ring-offset.png` | 全外环＋内偏移 1m 预览 | 区域轮廓内琥珀内缩线框清晰，面板字段/滑杆/状态在位（VLM 亲判通过） |
| `task-10-preview-chain-opening.png` | 边 0→边 1 外偏移 0.5m＋开口 3m 预览 | L 形外偏移线中段断口明显，状态「边 0 → 边 1（开放，2 段）」（VLM 亲判通过） |
| `task-10-wall-closed.png` | 确认后闭合围墙成相 | 沿内缩环生成、owner 就绪（e2e 断言） |
| `task-10-hedge-open-split.png` | 确认后两段开放绿篱成相 | 两 hedge owner 就绪（e2e 断言） |
| `task-10-source-edit-no-sync.png` | 源区域顶点拖动后 | 区域轮廓变形、围墙快照原位不动（e2e 断言路径点恒等） |

## 环境与清理

- 测试均由 Playwright 自起 WebServer（127.0.0.1:4173）与浏览器并自清理；收口复检 `netstat` 4173 无监听（本会话输出「port-check-done」前无 LISTEN 行）。
- 本任务无性能实测项（轻门任务，无帧率采样），不涉 GPU 环境快照。

## 偏差记档

1. `applyOpenings` 签名在计划文本为 `(polyline, openings)`；实现显式携带 `closed` 标志（本仓闭合环约定不重复首顶点，无标志则不可判定环语义）——接口细化，非语义偏离。
2. 「内环默认不选」：`Region.outline` 为单一外环（schema 无洞环），chainEdges 即只消费该外环；无内环可选是 schema 事实，记档说明。
3. 半选态（已点起始边、未点结束边）为计划未定义的交互中间态；实现归一为全外环预览（`resolveEdgeChainForPreview` 单一归一入口，预览/状态/确认三处同读法），并在单测钉死。
4. 加跑受波及 e2e（六 spec 29 用例）令其归档截图二进制刷新（`git status` 中 task-1/6/7/8 及 stage1 若干 PNG）——用例全绿、为验证共享面改动的副产物，语义无变化。
