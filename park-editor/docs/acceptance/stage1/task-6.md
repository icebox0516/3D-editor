# Stage 1 Task 6 验收记录

记录日期：2026-11-18。范围：两条步行园路与同高程十字路口。真实浏览器为 Playwright 启动的 Chromium（webServer `npm run dev` @127.0.0.1:4173，视口 1440×900）。

## 依赖与许可核对（Step 1）

| 包 | lock 解析版本 | 安装位置 | 许可核对结果 |
| --- | --- | --- | --- |
| clipper-lib | 6.4.2（package.json `^6.4.2`） | dependencies | `package.json` license 字段 `"BSL"`；`clipper.js` 源文件头注释（第 9–11 行）实测文本：`Use, modification & distribution is subject to Boost Software License Ver 1. http://www.boost.org/LICENSE_1_0.txt`（Copyright Angus Johnson 2010-2017；另有 jsbn/Tom Wu 归属段按其 LICENSE）。包内无独立 LICENSE 全文文件，许可文本以 clipper.js 头注释为准 |
| @types/clipper-lib | 6.4.0（package.json `^6.4.0`） | devDependencies | MIT，包内含完整 LICENSE 文件 |

Clipper 只用整数坐标：`offsetCenterline`/并集全部在 `SCALE=1000` 整数域上进行，结果除回米（`src/generation/roadNetwork.ts`，单测「只用整数坐标」锁定）。

## TDD 轨迹

1. **RED（unit）**：新建 `tests/unit/roadNetwork.test.ts` 后 `npm run test:unit -- tests/unit/roadNetwork.test.ts` 失败于 `Cannot find module '../../src/generation/roadNetwork'`（14 个断言未运行）。
2. **GREEN（unit）**：实现 `src/generation/roadNetwork.ts` 后首轮 11/14，3 处失败为**测试期望自身的几何账目错误**（见下节），修正测试后 14/14 通过。实现侧补一处：空道路集合短路返回空结果（Clipper 对空 subject 的 `Execute` 返回 false，不应按「并集失败」抛错）。
3. **e2e**：新建 `tests/e2e/road-junction.spec.ts` 2 个测试。首轮 1 失败：Vite dev 首次发现新依赖 clipper-lib 时触发整页 reload 销毁执行上下文——`parkDevReady` 的 poll 加 `.catch(() => false)` 容忍 reload 后重试，复跑 2/2 通过。

## 几何账目与两处期望修正（如实记录）

调试（node 直跑 clipper-lib）确认两个事实，修正了测试初稿中的错误期望：

1. **平头端不外伸**：`etOpenButt` 的偏移带在中心线端点处平截止。因此十字路面 bounds 是 ±10（中心线端点），不是 ±11；UV 世界米范围同理。
2. **共享端点 L 形路口的重叠是 1×1=1m²**（两条中心线同起于 (0,0)，各自带子只在该象限重叠），并集 = 20+20−1 = **39m²**，不是 40+40−4 的类比。十字（交点为内部点）重叠 [−1,1]²=4m²，并集 76m² 与计划字面一致。

## 核心行为（unit 14 it 锁定）

- `offsetCenterline`：20m 中心线 + 2m 宽 → 平头闭合带面积精确 40m²；全部整数坐标。
- `unionRoadRibbons`：十字两带并集单一外轮廓 76m²（重叠区只算一次）；分离双路 → 两个外轮廓共 80m²。
- `buildRoadNetwork`：junction 线段相交 + 量化去重（`10^-4` m），`[{x:0,y:0,kind:'cross',pathIds:['p1','p2']}]`；共享端点 L 形只记一个交点；三路两两相交 3 个 junction 且 pathIds 顺序稳定；非 road 类别（wall/hedge）不参与网络。
- `generateRoadNetwork`：恰 2 个 artifact——paving（`y=0.06` 单一连续面片，UV 即世界米，bounds/UV 均为 ±10）+ curb（顶面 `y=0.16`、底面低于路面防缝）；确定性逐位一致；artifact id 前缀 `road-network:`。
- 路缘沿并集 PolyTree 的外边界及洞边界生成（内竖墙+顶盖+外竖墙条带，miter 限幅 2），外侧方向用「边中点 ±2mm 探针的点在路面多边形内外」判定，不依赖 Clipper 输出方向约定；**禁止沿中心线各自生成路口内部路缘**。

## 集成行为（e2e 2 测试承证）

- 「绘制道路」工具：单击 ≥2 点 + Enter 完成；默认 `road` / `permeable-paver` / 宽 2m（store 断言）。
- 十字生成后 `path-network:main` ready；场景快照恰 2 children：1 个 paving（`supportSurface=true` 唯一）+ 1 个 curb——**单 mesh 结构上排除叠面/Z-fighting，无内部路缘即无内部黑缝**。
- 拖动交点节点 (0,0)→(1.5,1.5)（水平路以交点为中间顶点）后重算，仍恰 1+1；撤销回拖动前内容指纹、重做回拖动后内容指纹（逐位）。
- 道路网络是唯一生成 owner：`cacheKeys()` 仅 `[path-network:main]`，区域/花坛不被连带重算；顶点拖动合并为一条命令（`coalesceKey: path:<id>:points`）。
- 状态栏在道路草稿或选中道路时显示相邻设计点欧氏距离之和（断言 `长度 20.00 m`）；右栏「道路属性」显示类别/预设/长度，宽度 2→3 触发整体重算（快照 geometryUuid 变化）后恢复。
- 生成内容按 owner 挂所属图层：region→layer-regions、path-network→layer-paths（`SceneReconciler` 构造收 parent 解析器，图层显隐语义保持）。
- `GenerationController` 泛化为 region + path-network 双 owner track：道路集合 JSON 快照 diff 驱动整体重算，同源在途不重发、变更先哨兵作废、过期结果忽略且不改错误状态（沿 Task 5 语义）。

## 道路网络生成耗时（真实数据，临时内联计时，非验收门槛）

Worker 侧 `generateRoadNetwork` 纯函数（Node/vitest 环境，10 次取 min/p50/max）：

| 输入 | min | p50 | max |
| --- | ---: | ---: | ---: |
| 十字两路（3+2 点） | 0.3ms | 0.5ms | 1.0ms |
| 折线压力（20+15 点，正弦/余弦弯曲） | 1.6ms | 2.0ms | 3.1ms |

计划未给 Task 6 设性能预算；量级与花坛 worker 生成（p95 7.4ms）同级，远低于 Task 5 的 2000ms 目标。e2e 全流程（绘制→生成→settled）含主线程往返均秒级内完成。

## 视觉检查（road-cross-near.png / road-cross-mid.png）

两帧均经 VLM 判读：

- **近景**：砖纹可见且比例合理（20–40cm 级砖块，无巨砖）、两条路砖纹方向色调一致；交叉口连续、无黑缝、无内部路缘切分痕迹；路缘沿外侧连续至端头、无断口；无破面/黑块/悬浮几何。判读者提示「交叉口角部不能完全排除极细接缝」——由结构断言（paving 恰 1 个单几何 mesh）排除叠面可能性。
- **中景**：同高程平交无台阶错层；路面贴地无悬浮/下沉；中景砖纹趋颗粒感但可辨规则铺装（远景正常退化）；四个端头平头收边整齐；无 Z-fighting/破面/异常光照。

观察项（非阻塞）：路缘高 0.10m 在俯视视角下立体感弱，近景斜视角可见；如需强化归后续微调。

## 全量 e2e 并行波动（如实记录）

本任务改动后全量 e2e（默认并行度）两轮：32/39 passed（7 failed）、33/39 passed（6 failed）。失败全部为 Stage 0/Task 2/Task 4 既有测试（interactions/project-base/region-editing/viewport），错误类型全部为 `Timeout 5000ms exceeded while waiting on the predicate` 或 30s 测试超时，**无一处断言差异**；两轮失败集合互有出入（上轮失败的 interactions:181 本轮通过、本轮新增 project-base:79），呈负载波动特征。对涉及的 4 个文件单跑（串行）：**18/18 全部通过**。与本仓 task-5.md 记录的「默认并行度下 Stage 0/Task 2/Task 4 既有测试超时波动、单跑全过」同型。本任务 2 个 road-junction 测试与受重构影响最大的 flowerbed-generation 4 测试在两轮全量中均通过（flowerbed 单跑 4/4，性能 p95 94.9ms 与 Task 5 基线持平）。

## 最终命令

| 命令 | 退出码 | 实际结果 |
| --- | ---: | --- |
| `npm run test:unit -- tests/unit/roadNetwork.test.ts` | 0 | 14/14 通过 |
| `npm run test:e2e -- tests/e2e/road-junction.spec.ts` | 0 | 2/2 通过（32.6s） |
| `npm run typecheck` | 0 | 无错误 |
| `npm run lint` | 0 | oxlint 75 files / 116 rules，0 warning / 0 error |
| `npm run check:isolation` | 0 | `Isolation scan passed` |
| `npm run test:unit`（全量） | 0 | 11 文件 104/104（Task 5 基线 90 + roadNetwork 14） |
| `npx playwright test`（全量） | 1 | 33/39（6 failed 均为既有测试并行超时，单跑 18/18 过；详见上节） |
