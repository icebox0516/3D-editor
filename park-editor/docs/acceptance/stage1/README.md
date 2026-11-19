# 阶段 1 薄切片收口验收记录（Task 13）

记录日期：2026-11-19（最终轮，全部门在最终代码上实测；同日 broad review 裁决修订见文末专节）。范围：阶段 1 全链路（黄金路径）、局部性能与资源释放实测、近中远视觉证据、双区隔离独立实测。本 README 逐项链接证据；各任务过程证据见 `task-*.md`。

证据同步口径（2026-11-19 裁决）：本目录的 PNG 截图与性能 JSON 由各 spec 固定输出路径在**每轮全量 e2e 时重写**——判读与数字以磁盘最新一轮为准（场景确定性：固定 seed/机位/环境/uTime 冻结，各轮内容等价；性能阈值在测试内硬断言，任何一轮超标即测试红）。文件 mtime 反映最近一轮运行，不构成溯源问题。

本轮前置说明：上一轮执行被协调方叫停以修复测试基建负载——Playwright 默认 8 路并行无头浏览器使 SwiftShader 软件渲染相互争抢整机，性能断言自干扰（feedbackMs p50=229ms > 100ms 预算，违背 N024「冻结测试条件」）。协调方已把 `playwright.config.ts` 固定为 `workers: 2` 并关闭失败 trace 的截屏/DOM 快照附件（保留 actions/network/console）。本任务保留该配置（仅把 `screenshots/snapshots: 'off'` 修为 `false`——本仓 Playwright 1.65 的类型只接受 boolean，意图不变），全部质量门在该冻结条件下实测。

## 质量门（本任务为全量六门 + lint；unit/e2e/build/check:isolation 为 2026-11-19 裁决修订轮复跑值，见文末专节）

| 命令 | 结果 |
| --- | --- |
| `npm run test:unit` | **16 文件 170 passed**，exit 0 |
| `npm run test:e2e` | **60 passed（10.3m）**，exit 0（15 文件；重负载 spec 已拆 heavy project 串行错峰） |
| `npm run typecheck` | exit 0 零错误 |
| `npm run check:isolation` | **Isolation scan passed**，exit 0 |
| `npm run build` | exit 0（既有 rolldown 单 chunk >500kB 警告，非新增） |
| `npm run verify:isolation` | **全部通过**（STEP 1–6、8–10 共 10 步 exit code 全 0；STEP 7/11 为脚本内浏览器流程断言无独立 exit code，见「隔离实测」与 `isolation/summary.json`；为 Task 13 轮实测，裁决修订轮未复跑，见文末） |
| `npm run lint`（附加） | 0 warnings 0 errors |

## Step 1 完整黄金路径（`tests/e2e/stage1-golden-path.spec.ts`，1 用例，1.8m）

按用户顺序一次完成的完整链路，每步断言状态栏、选中对象、生成 ready 与控制台零错误：

空白默认底座 → 导入底图 → 描摹花坛（四点双击成区 → 类别 flowerbed → 自然混植 natural-mixed）→ 调密度（1→2）→ 编辑顶点（拖 (6,4)→(9,6)，面积状态栏同步变化）→ 画两条交叉园路（-10..10 横路与 -10..10 竖路，共享路网 owner 整体重算）→ 放香樟（确定性形态槽 seed）并数值输入移动（-12→-14）/旋转（0→90°）/缩放（1→1.5）→ 撤销×3/重做×3（变换整体回退与恢复）→ 图层开关（道路层 visible false↔true，`__PARK_EDITOR_DEV__.isLayerVisible` 双断言）→ 保存 `黄金路径园区.park.json`（下载名/状态栏/文件内容逐区对照）→ 刷新触发恢复对话框并选「恢复」（回到保存前内容，含密度 2 与缩放 1.5）→ 打开保存文件继续编辑（设计源逐位一致，密度 2→2.2 继续生效）→ 导出查看器 ZIP（`黄金路径园区-viewer.zip`，manifest 无 `data:image`/`referenceImage`——底图不进查看器）。

全程控制台零错误、零 pageerror、零 WebGL shader 错误（显式 `/shader|glsl|webgl/i` 关键字过滤）。相机手势与 F 聚焦复位亦在路径内断言（拖动相机位姿改变 → F 聚焦选中香樟位姿再变化）。此前阶段交付的菜单、快捷键与抽屉测试（`interactions.spec.ts`/`layout.spec.ts` 等）在 Step 5 全量 `test:e2e` 中继续通过（60/60）。

## Step 2 局部性能与资源释放（`tests/e2e/local-regeneration.spec.ts`，3 用例）

DEV 诊断（`window.__parkDev`，仅 `import.meta.env.DEV` 暴露）本任务扩展 `rendererInfo()`（`renderer.info.memory`）与 `pendingTaskCount()`；`feedbackMs`/`elapsedMs` 由 `generationLog()` 提供。TDD：先写测试引用未实现接口 → 红灯（`rendererInfo is not a function`）→ 实现 `viewportRuntime.getRendererInfo()` + `dev/diagnostics.ts` 扩展 → 绿灯。

真实测量数据（`local-regeneration.json` / `resource-release.json`；两 JSON 每轮全量 e2e 重写、以最新一轮为准，下为 Task 13 最终轮 12:14–12:16 实测记录，workers:2 冻结条件）：

- **30 次顶点编辑**（花坛顶点 (6,4)↔(9,6) 交替拖拽）：
  - 操作后状态/预览可见反馈（mouseup→项目修订→下一帧渲染）：p50 **2.1ms** / p95 **3.2ms** / max **3.2ms** —— 目标 <100ms ✔
  - 局部重算（region owner Worker 生成 elapsedMs，31 样本）：p50 **9ms** / p95 **75.1ms** / max **87.9ms** —— 目标 p95<2000ms ✔（端到端 feedbackMs p50 130.4 / p95 158.4 / max 160.9）
  - 无关资产不变：香樟 owner 的 geometry UUID 与实例矩阵逐位不变、seed（1994803898）不变、缓存键保持
- **20 轮密度替换**（1↔2 交替，每轮 settle 后采样）：geometry 24↔27 稳定有界交替（两密度各自稳态值）、texture 恒 9、每轮 settle 后 pendingTaskCount 恒 0 —— 无持续无界增长 ✔
- **过期任务不覆盖撤销状态**：密度改 2 触发重算后立即 Ctrl+Z，settle 后密度回到 1 且再等 800ms 不被迟到的旧结果改写，全部 owner ready ✔

**阶段 2 的 2 万/10 万实例双档性能：未验收，归阶段 2。**（本任务不运行也不宣称；上述数据均为阶段 1 薄切片规模。）

## Step 3 近中远视觉与交互证据（固定 seed、机位、环境、uTime=0）

由黄金路径测试在内容最终态（顶点编辑后、保存前）冻结 `uTime=0` 以 `focusBounds` 确定性取景保存，本日逐帧判读：

| 截图 | 取景 | 判读结论 |
| --- | --- | --- |
| `overview-far.png` | 全场地（±55×40m） | 远景总览：花坛/道路/香樟相对位置正确，光照阴影方向统一，草地天空材质正常，无渲染缺陷 |
| `overview-mid.png` | 中央 ±22m | 花坛呈有轮廓实体种植区（深褐土面+浅色收边）、十字路衔接连续无断裂错位、香樟干-枝-冠三层结构与斜向长影统一、草地天空材质正常、植物落地无悬浮 |
| `overview-near.png` | 中央 ±12m | 十字路连贯（路口与花坛基座自然衔接，无 z-fighting）、花坛土面与园路层级清晰无穿模、植物落地、无渲染异常 |
| `junction-detail.png` | 路口 ±3m | 可见路面片段平整连续、砖纹材质正常、无重叠双面与 z-fighting。注：黄金路径场景中花坛叠在路口正上方，±3m 帧内路口核心被花坛土面部分遮挡——路口并集连续性由 `road-junction.spec.ts`（cross junction renders one continuous surface，e2e 实测通过）与 mid/near 两帧共同承证 |
| `flowerbed-detail.png` | 花坛 | 芒草/葱莲根部贴合土面无悬浮无穿模、散布自然非网格化（中部偏密边缘稀疏）、收边整齐、材质无异常。观察位：个别植株贴收边边缘（散布点落点多边形边界附近）、土面缘浅色条带与路侧灰蓝矩形为收边/路面材质的设计读向，非缺陷 |
| `tree-detail.png` | 香樟 ±4m | 单株乔木干-枝-冠三层结构、落地且投影方向与光照一致、材质正常、相对地面网格无玩具感/巨物感。观察位（非阻塞，记档）：冠层叶量对 12m 级香樟偏疏、树冠不对称（形态槽/风动读向），远景细枝末梢叶片轻微碎感（软渲染取样） |

控制台错误与 WebGL shader 错误由测试硬断言为零（含 `/shader|glsl|webgl/i` 显式过滤）；视图复位（相机拖动 → F 聚焦）在路径内断言；底图不进入查看器由 ZIP manifest 断言。

## Step 4 隔离实测（`npm run verify:isolation`，`scripts/verify-isolation.mjs`）——全部通过

TDD：先在 package.json 加 script 并运行 → 红灯（`MODULE_NOT_FOUND: scripts/verify-isolation.mjs`）→ 实现 → 全链绿灯。

脚本行为：`fs.mkdtemp` 两个临时目录；**只复制** `park-editor/`（排除 node_modules、dist、test-results、playwright-report、docs/acceptance 证据产物；源工程零改动零移动）；4173 端口被占时如实失败而不停止任何已有服务；finally 只清理本脚本启动的 vite/浏览器与两个 mkdtemp 目录（本轮结束后实测临时目录已全部删除）。

第一目录（隔离编辑器）顺序执行并逐项记录绝对命令、exit code 与日志（`isolation/`）：`npm ci` → `npm run typecheck` → `npm run test:unit` → `npm run build` → `npm run check:isolation` → `npm run test:e2e`（Playwright 自起 WebServer，先预热全新 node_modules 的 Vite 依赖预打包）。

随后在隔离副本上以真实 Chromium 复刻薄链路场景（花坛+十字路+香樟，项目名「隔离验收园区」）导出查看器 ZIP（**1,277,925 bytes**——本轮隔离产物实测值，未落入 summary.json，以此处记档为准；确定性修复固定 mtime 后各轮导出字节稳定），冻结 uTime=0 截编辑器同机位帧（`isolation/editor-frame.png`）并断言 manifest 相机与编辑器导出机位逐位一致、manifest 无底图泄漏；ZIP 解压到第二空目录（隔离查看器）执行 `npm ci` → `typecheck` → `build` → 启动 → `?freezeTime=0` 同机位浏览器验收（`[data-viewer-ready="true"]`、canvas 可见、`#viewer-error` 隐藏、控制台零错误、`isolation/viewer-frame.png` 存档）。

**最终轮实测结果（`isolation/summary.json`，`passed: true`）**：STEP 1–6 隔离编辑器全部 exit 0（其中 test:unit **163 passed**、test:e2e **60 passed（9.4m）**）；STEP 7 导出成功且相机逐位一致；STEP 8–10 查看器 `npm ci`/`typecheck`/`build` 全 exit 0；STEP 11 同机位浏览器验收通过。两帧判读：编辑器/查看器同机位同构图、场景要素一致、查看器仅自带图层面板与复位按钮（无编辑器残留 UI）、无渲染异常。每步日志见 `isolation/01-*.log` … `isolation/10-*.log`。

### 本任务收口轮修复记录（如实记档）

1. **`playwright.config.ts` 类型修正**：协调方性能审计写入的 `trace: { screenshots: 'off', snapshots: 'off' }` 在本仓 Playwright 1.65（`screenshots?: boolean`）下 typecheck 红——改为 `screenshots: false, snapshots: false`，意图（关闭重附件）与 workers:2 配置不变。
2. **查看器 ZIP 逐字节确定性修复（`src/snapshot/viewerZip.ts`）**：隔离实测 STEP 3 暴露 fflate `zipSync` 默认把每条记录 mtime 写为 `Date.now()`（DOS 2 秒粒度）——两次导出跨时间界即「长度相等、字节不同」，`viewerZip.test.ts` 确定性用例在隔离副本翻红（12:05 首轮隔离运行 `1 failed | 162 passed`，断言 `expected false to be true`；主树同一用例靠时序幸运通过——两次导出落在同一 2 秒 DOS 桶内）。TDD 修复：先把该用例加固为固定 `Date.now` 强制两次导出跨 3 秒时间界（主树修复前必红复现，`npx vitest run tests/unit/viewerZip.test.ts -t "逐字节确定"` → 1 failed）→ 给全部 ZIP 记录固定 mtime（DOS 纪元 1980-01-01T00:00:00Z）→ 绿灯（14/14）；隔离副本复跑 STEP 3 exit 0（163 passed，现行 `isolation/03-editor-test-unit.log` 为最终通过轮，已覆盖首轮失败日志）。这是 Task 12 交付面的缺陷，由本收口任务修复并回归。
3. **11:47 失败轮补记（2026-11-19 裁决补档）**：`isolation/run-console.log` 留存的是 11:47 一轮 STEP 6（隔离副本全量 e2e）失败的控制台输出（exit 4294967295，与主树同型的并行负载超时波），非最终通过轮；12:52 最终通过轮（`summary.json` passed:true）的控制台未单独归档，分步日志 `01–10-*.log` 在档。最终门全绿的判定不受影响，此处补记以对齐证据轮次。

## 保存恢复与查看器独立证据（沿用 Task 9–12 既有证据 + 本轮隔离复证）

- 保存/恢复/打开继续编辑：本页 Step 1 + `task-10.md`（恢复对话框全链）
- 查看器独立安装/构建/运行：`viewer-install.log`、`viewer-typecheck.log`、`viewer-build.log`、`editor-view.png`/`viewer-view.png`/`viewer-layers.png`（Task 12）+ 本轮 `isolation/08–10-*.log`（隔离副本独立 ci/typecheck/build/运行）

## 各任务过程证据索引

`task-1.md`（Worker 协议）· `task-2.md`（项目底座）· `asset-migration.md`（Task 3 资产迁移）· `task-4.md`（花坛）· `task-5.md`（生成链）· `task-6.md`（路网）· `task-7.md`（独立资产）· `task-8.md`（底图）· `task-9.md`（保存打开）· `task-10.md`（恢复）· `task-11.md`（快照）· `task-12.md`（查看器导出）。本任务（Task 13 收口）证据即本 README 与其链接文件。

## 2026-11-19 broad review 裁决修订（同日，Task 13 收口之后）

用户对工作流评审意见（约 50 条建议级）逐项裁决后的修订轮，修复与记档：

1. **failed 状态残留修复（`src/generation/generationController.ts`，TDD）**：生成失败后撤销回已显示源时状态栏残留「生成失败」而画面正确。新增 `tests/unit/generationController.test.ts`（真件编排：真 ledger/cache/reconciler + 真花坛产物 + 可控 transport；transport 契约含发送前 `ledger.begin`，与 workerClient 一致）先红（`expected 'failed' to be 'ready'`）→ Track 增 `failed` 标记、源回到 displayedJson 时 `restoreDisplayedState` 恢复 ready → 绿。`flowerbed-generation.spec.ts` 补 e2e 回归段（注入故障 → Ctrl+z 撤销回旧源 → 状态栏 generation-status 元素消失 + store ready + 画面逐位不变；该元素只在有非 ready 状态时渲染）。
2. **散布约束直接断言（`tests/unit/flowerbed.test.ts`）**：每株离边 ≥0.25m、同物种株距 ≥0.7（芒草）/0.22（葱莲）由株数间接承证改为逐株直接断言（离边距离函数与实现同式）。
3. **重负载 spec 错峰（`playwright.config.ts`）**：viewer-export 与 local-regeneration 拆入 heavy project（workers:1，依赖 default 完成后串行）——缓解残余偶发超时，并使性能测量免受并发自干扰（N024 冻结测试条件）。
4. **check-isolation 绝对路径/URL 补齐（`scripts/check-isolation.mjs` + `tests/unit/scaffold.test.ts`）**：盘符绝对路径与 file:// URL 指向旧区目录（src/tests/assets）即判跨区（POSIX 根相对 dev-server URL 不误伤）；新增 3 拒收 + 1 放行用例（夹具路径运行时拼接，避免测试源被自身扫描误报），真树复扫零误报。
5. **waitForSettled 稳定判定**：复核确认 Task 13 已在全部三份拷贝（independent-asset/flowerbed-generation/local-regeneration/road-junction）落实「单次 evaluate 原子读 + 连续两轮稳定」，该评审项已闭合，本轮未改。
6. **证据同步（本 README + `task-12.md`）**：性能数字/截图改为「每轮重写、以最新一轮为准」口径；补记 11:47 隔离失败轮；修正 verify:isolation 步数表述与 ZIP 字节数来源；task-12.md 补记 viewer-template tsconfig 三项额外参数。

裁决后质量门复跑（最终代码）：lint 0 warnings 0 errors、typecheck exit 0、check:isolation passed、test:unit **16 文件 170 passed**、test:e2e **60 passed（10.3m，heavy 错峰生效）**、build exit 0（既有 chunk 警告）。**verify:isolation 未复跑**：本轮改动全部位于新区内部（src/tests/scripts/config/docs），静态隔离门已在最新代码复跑绿；临时排除旧区动态实测沿用 Task 13 轮结果，如需最终代码复测可另行安排。当轮性能（`local-regeneration.json`）：visibleFeedback p95 2.7ms、局部重算 p95 240.3ms——均在预算内（阈值由测试硬断言）。

约 20 条计划偏差记档经用户认可（各 `task-N.md` 原文在档）；其余低危观察（pointercancel 暂态、边缘石块视觉、junction kind 单值、locked 未消费、打开项目瞬时无「生成中」、recovery 残留、snapshotBuilder 加固、MOUSE 类型卫生、viewerZip 冗余三元等）与剩余性能候选（渲染循环 e2e 降载开关、页内像素采样）归阶段 2 输入清单，见仓库 TASKS/PROGRESS。

阶段 2 计划需用户确认后另行编写，本阶段不自动开始。
