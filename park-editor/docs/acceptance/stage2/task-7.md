# Task 7 验收证据：围墙（实体围墙＋铁艺围栏）

- 日期：2026-11-22
- 工作目录：`D:/3D-editor/.worktrees/park-editor-rebuild/park-editor`
- 计划节：`docs/superpowers/plans/2026-11-19-park-editor-stage2-full-generation.md` Task 7（以 2026-11-20 三轮裁定块为最新效力；T7 相关裁定＝材质 Role 单源 `MATERIAL_ROLES` 扩 `wall`、禁生成器自定义角色字面量）
- TDD：红灯确认（`Cannot find module '../../src/generation/wallPath'`，tests/unit/wallPath.test.ts 0 test）→ 绿灯迭代

## 实现

| 文件 | 变更 |
|---|---|
| `src/domain/materialRole.ts` | `MATERIAL_ROLES` 扩 `wall`（单源物理载体；查看器 ZIP 经 raw 打包自动同源） |
| `src/domain/generation.ts` | 请求类型扩 `{ operation: 'wall-path'; path }` |
| `src/domain/project.ts` | `ParkPath.params` 扩可选 `height`/`postSpacing`（width＝道路宽度/围墙厚度，语义随类别；可选字段向后兼容） |
| `src/persistence/projectFile.ts` | zod params schema 补可选 height/postSpacing |
| `src/generation/wallPath.ts` | **新建**。两预设配方表（`solid-wall` 实体围墙：默认高 2.2m/厚 0.24m；`iron-fence` 铁艺围栏：默认高 1.6m/厚 0.09m/柱距 2.5m）；实体围墙＝闭截面轮廓（基础 0.35m＋外扩 0.06／连续墙身／压顶 0.06m＋外扩 0.05）沿 miter 站位放样＋两端截面三角化封边；铁艺围栏＝`planWallPosts`（跨数=round(长/柱距)、柱距就近均分、端柱严格对齐）立柱＋逐跨上下横梁沿子折线放样（跨内转角跟随 miter 站位）＋跨内均布竖条；全部 Worker 端纯几何、纯函数确定性输出；`buildWallArtifacts` 产出单 `wall` artifact（role=`MATERIAL_ROLES.wall`、preset 随行） |
| `src/generation/generation.worker.ts` | `wall-path` 操作分支 |
| `src/generation/generationController.ts` | `reconcileWallPaths`：wall 类别逐条独立 owner `path-network:wall:<pathId>`（不参与路网；参数/顶点变化只重算该墙）；墙删除作废在途＋回收缓存/Group/状态 |
| `src/state/editorStore.ts` | `drawingPathCategory`＋`setDrawingPathCategory`；`drawingPathPreset` 放宽为两目录通用 string；`setPathParam` 扩 height/postSpacing（标签随类别）；`setPathPreset` 围墙分支（单命令同改预设＋配方默认厚度/高度/柱距） |
| `src/runtime/drawingController.ts` | `finishPathDraft` 按绘制携带类别分流（围墙落 wall 类别＋配方默认参数，铁艺带 postSpacing） |
| `src/ui/ContextPanel.tsx` | 绘制中类别下拉（道路/围墙）＋预设下拉按类别过滤＋配方默认展示；选中围墙→「围墙属性」面（预设下拉＋高度/厚度；柱距字段仅铁艺）；生成状态键随 owner（`path-network:wall:<id>`） |
| `src/domain/sceneTree.ts` | 路径节点按类别命名（围墙 N／道路 N，类别内计数） |
| `src/assets/materialRegistry.ts` | `createWallMaterials`（实体围墙＝砌体噪声；铁艺＝深色金属漆面 metalness 0.55）＋`createArtifactMaterials` 接线 |
| `tests/unit/wallPath.test.ts` | **新建** 25 it |
| `tests/unit/regionCatalog.test.ts` | Role 词汇单源断言更新为含 `wall`（计划裁定 T7 扩展）；wallPath.ts 加入「无本地角色字面量」消费面清单 |
| `tests/e2e/wall.spec.ts` | **新建** 2 test |

## 测试证据（本任务实际执行的命令与结果）

| 命令 | 结果 |
|---|---|
| `npm run test:unit -- tests/unit/wallPath.test.ts` | **25 passed**（预设目录／Role 单源／实体围墙连续·封边·miter·参数·确定性／铁艺柱位·栏板·射线梁连续·转角／不参与路网／撤销重做·绘制携带／controller owner·清理·隔离／快照导出链） |
| `npm run test:unit`（全量） | **371 passed / 33 文件** |
| `npm run typecheck` | exit 0 |
| `npm run test:e2e -- tests/e2e/wall.spec.ts` | **2 passed**（绘制携带类别预设→配方默认落径·独立 owner·高度可调·撤销重做·预设切换原位重算·铁艺柱距字段；L 形铁艺·路网隔离恒等指纹·删除清理） |
| `npm run test:e2e -- tests/e2e/road-presets.spec.ts tests/e2e/layout.spec.ts tests/e2e/road-junction.spec.ts tests/e2e/interactions.spec.ts` | 30 passed（受影响回归①） |
| `npm run test:e2e -- tests/e2e/stage1-golden-path.spec.ts tests/e2e/project-file.spec.ts tests/e2e/navigation-transform.spec.ts` | 13 passed（受影响回归②） |
| `npm run test:e2e -- tests/e2e/region-editing.spec.ts tests/e2e/independent-asset.spec.ts tests/e2e/viewport.spec.ts` | 11 passed（受影响回归③） |

e2e 全部经 Playwright 自起 WebServer（127.0.0.1:4173）与浏览器并自动清理；零 console error / pageerror 断言在两 wall test 内生效。

## 截图归档与判读（人工判读材料）

| 文件 | 内容 | 判读 |
|---|---|---|
| `task-7-wall-straight.png` | 实体围墙直线 20m 全长 | 连续无缺口、落地无悬空、无渲染缺陷；正侧视角下三段分层与端面细节不可辨（几何面由 unit 断言承证：基础顶 0.35／压顶底 2.14／压顶顶面 2.2／端面法线 ±切向） |
| `task-7-wall-end-closeup.png` | 实体围墙端头近景 | 端头被顶点手柄部分遮挡，无缺口/悬空/缺陷；端面封闭由 unit 端面法线断言承证 |
| `task-7-iron-fence.png` | 铁艺围栏直线（预设切换原位重算后） | 柱均匀 2.5m 且两端有端柱、横梁连续贯通、竖条均匀、贴地无悬浮、无缺面 |
| `task-7-wall-l-iron.png` | L 形铁艺（先建道路再建围墙） | 沿折线全长连续、转角干净、与道路几何完全分离（路网指纹恒等另由 e2e 断言） |
| `task-7-wall-corner-closeup.png` | L 形转角近景 | 横梁绕角连续无断、角点附近竖条齐全、柱落地、无缺陷 |

判读方式：视觉模型对截图逐张判读（连续性/落地/缺陷四问）；实体围墙三段分层与端头封闭的视觉判读在该尺度下不可辨——如实记档，几何承证转由 unit 顶点高度与端面法线断言承担。

## 设计记档（非偏差）

- **端柱对齐语义**：柱心严格落在路径两端点（柱体方断面实体向两端各外探厚度/2）；bounds 断言按此口径（±10.045）。
- **实体围墙底面不生成**（放样跳过底闭合边）：底面贴地 y=0 与地面共面，生成会 z-fight；封闭性由端面封边承担。
- **围墙厚度＝`params.width`**：沿路径法向的构造厚度（与道路宽度同字段不同类别语义，避免 schema 分裂）。
- **铁艺柱距就近均分**：跨数=round(总长/柱距)，柱距=总长/跨数（请求值 [0.5×,1.5×) 带内），首末柱严格在端点。

## 偏差记档

1. **regionCatalog.test.ts 单源词汇断言更新**：Task 4 锁定的 8 角色清单按计划裁定（T7 扩 wall）扩为 9——受影响测试的合法更新，非绕过；同时把 wallPath.ts 纳入「生成器无本地角色字面量」扫描清单（检查面增强）。
2. **测试期望三轮修正**（红绿迭代内，均以实现几何为准修正测试口径）：① L 形外角 miter 顶点朝 (+x,−y) 设计向（期望曾误写为 −z 侧）；② 立柱顶点容差从柱位严格 x 改为柱位±半宽（柱顶盖四角偏移）；③ 材质互异断言从 `color` 改为 metalness＋map 在位（`createSolidNoiseMaterial` 颜色载于 DataTexture，`material.color` 恒白）。
3. **实体围墙三段分层/端头封闭的视觉判读不可辨**（尺度＋光照＋手柄遮挡）：如上记档，由 unit 几何断言承证；截图留档供用户事后复核。
