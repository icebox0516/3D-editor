# Task 3c 验收证据（Step 5–6：基准配方、perf e2e、e2e 降载开关、双档冒烟）

- 日期：2026-11-21；worktree `D:/3D-editor/.worktrees/park-editor-rebuild/park-editor`
- 范围：计划 Task 3 Step 5–6（Steps 1–4 由 task-3a/task-3b 完成，本文件不重复）

## 交付物

| 文件 | 内容 |
|---|---|
| `src/generation/benchmarkRecipe.ts` | `BENCHMARK_RECIPES`（`20k-igpu`/`100k-dgpu` 固定 seed：香樟骨架 15%＋芒草/葱莲地表 85%、穿越密集区相机路径、cell 12m 数据定档＋注释记依据）＋ `buildBenchmarkInstanceTables`（纯函数、抖动网格散布、形态槽分组、逐位确定） |
| `benchmark.html` ＋ `src/benchmark/main.ts` | 基准场景页（生产组件装配：`buildAssetLods` 三档 → `buildChunkGrid` → `InstancedPool` → `createProjectBase` 草地地面）；页内 vsync 校准（中位间隔）＋rAF 采样 harness（预热 10s＋60s、平均 fps/分位帧时/渲染统计/LOD 直方图/有效性自证）；迭代旋钮 query 覆盖（cell/enterHigh/enterMid/dprCap，留痕 overrides） |
| `tests/e2e/perf-benchmark.spec.ts` | 两配方定向 e2e：实例总数/确定性断言、有效性门（真实 GPU 串/校准 ≥50Hz/全程可见聚焦/1920×1080/协议逐位）、**平均 fps ≥30 门**、环境快照（nvidia-smi＋CPU LoadPercentage 测前测后）、工件归档 perf/＋checkpoint-2/ |
| `playwright.config.ts` | 新增 `perf` project（headed、1920×1080、workers:1、依赖 default 收口、防后台节流启动参数）；default project 注入测试模式（storageState `parkTestMode=1`，本版 Playwright 无 extraHTTPParams 的替代通道）；perf-benchmark 移出 default/heavy 匹配 |
| `src/runtime/viewportRuntime.ts` | 渲染模式开关：`continuous`（缺省不变）｜`on-demand`（测试模式挂起连续渲染，仅交互/变更时渲染一帧：canvas 指针/滚轮＋窗口键盘事件、变更方法内 invalidate、`waitForFrame` 页内采样）；dispose 清理测试监听与等待者 |
| `src/runtime/Viewport.tsx` | 测试模式检测（localStorage/URL）→ on-demand；store 订阅统一 invalidate（变更时渲染一帧主通道）；DEV 桥扩 `requestFrame`/`waitForFrame`（setMaterialTime 后 invalidate） |
| 截图等待替换（阶段 1 遗留④） | `independent-asset` / `flowerbed-generation` / `stage1-golden-path` 三 spec 的截图/取景等待由固定 `waitForTimeout` 改为 `__PARK_EDITOR_DEV__.waitForFrame()` 页内采样 |

## 测试证据（本会话实际执行）

| 门 | 命令 | 结果 |
|---|---|---|
| 定向 e2e（完成定义） | `npx playwright test tests/e2e/perf-benchmark.spec.ts --project=perf --no-deps` | **2 passed（2.6m）**——20k 53.24fps、100k 36.71fps，均 ≥30；门失败修复轮后复跑 **2 passed（2.6m）**——20k 53.16fps、100k 36.75fps（噪声内一致） |
| typecheck（完成定义） | `npm run typecheck` | 首轮上报基于修复 openBench 前的旧跑（误报绿）；门复跑红 2 处→修复后 **0 错误**（见下「门失败修复轮」） |
| lint | `npm run lint` | 0 错误（4 条 warning 均为旧资产文件既有全角空格，非本次改动） |
| 全量 default e2e（降载开关回归） | `npx playwright test --project=default` | **72 passed（3.2m）**，exit 0 |
| 全量单测 | `npm run test:unit` | **269 passed（27 文件）** |

TDD 顺序：先写 perf spec（红——perf project 缺失→基准页缺失→桥序列化丢函数→
favicon 404 四轮红），实现后转绿；降载开关先接全套 default（3 处红：viewport
rAF 断言语义、asset-library 缩略图快照竞态×2、recovery 负载抖动单跑复核过），
修复后全绿。

**门失败修复轮（第 1 次定向门，如实记档）**：编排器复跑 typecheck 报 2 处
TS2741/TS2740——perf spec `openBench` 本地包装的 `getState`/`poolStats` 实际
返回 `page.evaluate` 的 Promise，而 `BenchApi` 类型声明为同步返回（openBench
重写后未重跑 typecheck 即上报，属流程失误）。修复＝`BenchApi` 两方法类型改
Promise 返回（运行时行为不变，调用点均已 await）；复跑 `npm run typecheck`
0 错误＋定向 perf e2e 2/2 绿（53.16/36.75fps，与修复前 53.24/36.71 噪声内
一致；新工件 `perf/perf-20k-igpu-20261121045522.json`、
`perf/perf-100k-dgpu-20261121045638.json`，checkpoint-2 截图同步刷新）。

## 冒烟结果与迭代（详见 `perf-smoke.md` / `checkpoint-2/README.md`）

- `20k-igpu`：**53.24 fps ✅**（复测 53.16；p95 18.7ms；1,398 calls；61.5M tris；构建 287ms）
- `100k-dgpu`：**36.71 fps ✅**（复测 36.75；p95 36.9ms；3,484 calls；114.2M tris；构建 377ms）
- 迭代（块大小杠杆，3 轮实测留痕 perf/ 时间戳 JSON）：cell 8→12（100k 32.77→
  36.70fps、p95 55.3→36.9ms、calls −46%）→ cell 16 回落（裁剪劣化）→ **定档
  12m 写入两配方**，复测 53.24/36.71 确认。LOD 阈值与阴影未动用即达标。
- 真实性自证：渲染器串 `ANGLE (NVIDIA GeForce RTX 2080 Ti … D3D11)`（非
  SwiftShader/软件渲染）；全程 visible＋聚焦；1920×1080 断言；GPU 占用测前
  0–7%→测后 87–100%（nvidia-smi）；呈现节奏上限 ~54Hz 如实记档（远程链路
  虚拟显示，空页探针同值；20k 档为节奏受限非负载受限）。

## 偏差记档

1. 核显档待机型（2026-11-19 裁定 5）：`20k-igpu` 为核显目标配方，本机仅
   2080 Ti，先以独显实测留档；不以独显代测核显的正式验收位。
2. 广场地面预设归 Task 4/5，基准地面为底座草坪（「覆盖草地/广场地面」之草地侧）。
3. e2e 降载开关因本版 Playwright（1.65）无 `extraHTTPParams` 测试选项，改经
   per-project `storageState` 注入 `localStorage.parkTestMode=1`（等价通道，
   注释记档）。
4. heavy project（local-regeneration/viewer-export）保持连续渲染与冻结测试
   条件不变（不带测试模式）——降载范围＝default project 全部 spec。
5. stage1/task-1 验收 PNG 因截图时点改为确定性落帧而由 spec 重写（同一场景
   的刷新取证，属预期 diff）。
6. 100k 档 1% 低帧 p99 54.3ms（≈18fps）如实记录于 perf-smoke.md §3，平均门
   达标；数据留作后续 N024/N025 迭代基线。
