# Stage 1 Task 4 验收记录

记录日期：2026-11-18。范围：中性轮廓、类别预设、轮廓有效性与顶点编辑。真实浏览器为 Playwright 启动的 Chromium，视口 1440×900。本任务不做任何性能声明。

## TDD 轨迹

1. **有效 RED（unit）**：新建 `tests/unit/polygon.test.ts` 后 `npm run test:unit -- tests/unit/polygon.test.ts` 失败于 `Cannot find module '../../src/domain/polygon'`（18 个断言未运行）。
2. **有效 RED（e2e）**：新建 `tests/e2e/region-editing.spec.ts` 后 `npm run test:e2e -- tests/e2e/region-editing.spec.ts` 3 failed / 0 passed，全部超时在 `getByRole('button', { name: '绘制区域' }).click()`——按钮与工具尚不存在，符合计划预期。
3. **GREEN（unit）**：实现 `src/domain/polygon.ts`（鞋带面积、方向测试相交、even-odd 射线法、依次校验）后 18/18 通过。
4. **GREEN（e2e）**：实现 `selection.ts`、`drawingController.ts`、store/UI 扩展与 Viewport 装配后 region-editing 3/3 一次通过。
5. **typecheck 修正 3 处**：`Viewport.tsx` 扩展 DEV 仪器后与 `project-base.spec.ts` 的全局声明冲突（TS2717）——改为从 `Viewport.tsx` 导出 `DevRuntime` 类型供两个 spec 复用；`expectOutline` 在 noUncheckedIndexedAccess 下的可能 undefined（TS18048）——参数默认空数组后由 `toHaveLength` 承担失败信号。

## 与计划字面的两处偏差（均为计划笔误的语义修正，不是功能缩减）

1. **共线校验示例坐标**：计划 Step 1 断言 `[{0,0},{1,1},{2,0}]` 报「轮廓面积必须大于 0」，但该三点构成面积为 1 的三角形（边 (0,0)→(1,1) 与 (1,1)→(2,0) 方向分别为 (1,1)/(1,-1)，互相垂直），任何正确实现都不会对它报零面积。测试改用真共线三点 `[{0,0},{1,1},{2,2}]`，错误消息与计划一致。
2. **完成时去尾**：计划 Step 4 伪代码 `outline: points.slice(0, -1)` 无条件去掉最后一个草稿点。实现改为「仅当最后两点重复（双击会两次命中同点）时去尾」，对双击路径行为与计划一致，且 Enter 完成时不再丢掉用户最后单击的点。

## 最终命令

| 命令 | 退出码 | 实际结果 |
| --- | ---: | --- |
| `npm run test:unit -- tests/unit/polygon.test.ts` | 0 | 18/18 通过。 |
| `npm run test:e2e -- tests/e2e/region-editing.spec.ts` | 0 | 3/3 通过（25.6s）。 |
| `npm run test:unit` | 0 | 9 个文件、83/83 通过（Task 3 基线 65 + polygon 18）。 |
| `npx playwright test --workers=3`（全量） | 0 | 33/33 通过（3.0m）。 |
| `npm run typecheck` | 0 | 无错误。 |
| `npm run lint` | 0 | oxlint 66 files / 116 rules，0 warning / 0 error。 |
| `npm run check:isolation` | 0 | `Isolation scan passed`。 |
| `npm run build` | 0 | 1.09s，JS 848.59 kB（gzip 228.91 kB）。 |

### 全量 e2e 并行波动如实记录

首轮全量 `--workers=3` 出现 6 failed（interactions:209、layout:171/209/226、viewport:159/217），错误模式全部为 `Test timeout of 30000ms exceeded`，无断言差异；该轮总耗时 6.1m（约为平时的两倍，本轮工作流环境负载高）。逐个单跑这 6 个测试全部通过（7.2s–26.2s，无一边界接近超时）。第二轮全量剩 1 个失败（同为 interactions:209 超时），第三轮全量 33/33 通过（3.0m）。结论：失败为并行负载下的超时波动，非本任务回归；所有失败测试均为 Stage 0 遗留流程，本任务未修改其断言。

## 行为覆盖

- `polygon.ts`：`validatePolygon` 依次检查顶点数（<3 提前返回）、相邻重复点（含闭合对）、非有限数（提前返回）、零面积、自交（排除相邻边与闭合边对），返回全部命中的中文消息；`polygonArea` 鞋带绝对值；`segmentsIntersect` 方向测试（proper 相交＋端点接触＋共线重叠均命中）；`pointInPolygon` 射线法。全部纯 `{x,y}` 运算，零 Three.js 依赖。
- `drawingController.ts`：Raycaster 与 `y=0` 平面求交，世界→设计坐标 `{x: point.x, y: -point.z}`；draw-region 工具左键单击加草稿点、双击/Enter 完成、无效草稿（自交等）保留显示并实时报错但不创建设计对象；select 工具点击填充面/轮廓线/手柄拾取（`resolveSelection` 沿 parent 链读 `userData.owner`，派生实例归属设计对象）；顶点拖动结束提交一条 `调整区域顶点` 命令（`coalesceKey: region:${id}:outline`，连续拖动合并）；草稿折线＋顶点方块＋橡皮筋；区域中性可视化（半透明填充 + 轮廓线，选中态高亮 + 顶点手柄）；`hashString` FNV-1a 供 seed 派生。
- store：`ToolId` 扩展 `'draw-region'`；新增 `cursor`/`draft` 瞬态与 `setSelection/setCursor/setDraft`；`setRegionCategory`（类别与默认预设同命令成对 patch）、`setRegionPreset`、`setRegionParam`（密度/高度，coalesce）；`REGION_PRESET_CATALOG` 按产品规格 §4.4 五类别全部预设。
- UI：左栏「绘制区域」按钮与 `ToolId` 同一联合类型；draw-region 下 OrbitControls 左键置空（右键平移/滚轮缩放保留）；ContextPanel 选中区域显示类别/预设下拉，flowerbed 显示密度（0.1–3）与高度（0.05–0.6）；StatusBar 实装光标设计坐标、草稿或选中区域面积（`polygonArea`，m²）、草稿错误、选择数；Esc 优先取消草稿再走面板关闭链。
- 未分类区域只显示中性轮廓，不提交 Worker；生成接线按计划归 Task 5。
- 严格模式双重挂载下 DrawingController 事件监听与 Three 资源经 `dispose` 清理（viewport 既有 remount 测试覆盖通过）。

## 截图与判读

- `docs/acceptance/stage1/region-neutral.png`：绘制完成、类别为空。视觉模型判读确认：视口中央四边形中性轮廓（白线 + 半透明填充 + 黄色顶点手柄）；右栏「区域属性／未分类区域／类别：未分类」；状态栏「X 6.00 Y 4.00 面积 96.00 m² 已选 1」；左栏「绘制区域」高亮激活。
- `docs/acceptance/stage1/region-selected.png`：类别花坛＋自然混植＋顶点拖动撤销后。判读确认：区域选中高亮；类别「花坛」、预设「自然混植」；密度 1 与高度 0.18 输入框出现；面积回到 96.00 m²。

## 生产包检查

`dist/assets/*.js` 逐词 grep：`groundToScreen` / `screenToGround` / `__PARK_EDITOR_DEV__` 零命中（DEV 仪器被 `import.meta.env.DEV` 剔除）；`status-area` / `status-cursor` / `status-selection` / `region-fields` 为生产 UI 的 testid，属预期存在。
