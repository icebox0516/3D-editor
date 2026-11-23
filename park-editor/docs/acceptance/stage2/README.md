# 阶段 2 完整首版生成能力验收证据集（Task 14 收口）

- 计划：`docs/superpowers/plans/2026-11-19-park-editor-stage2-full-generation.md`（以文件头部
  2026-11-19/11-20 三轮裁定块为效力基线）。
- 范围：N027 三区停靠 UI 基线、五类区域与预设、道路四预设、围墙、绿篱、T 字/端点连接、
  边线转路径、停车场布局、派生资产整体脱离、双档实例性能验收、阶段 1 遗留清理。
- 本 README 是阶段 2 证据总入口（计划 Task 14 Step 5）；各任务过程证据见 `task-*.md`。
- 证据同步口径（沿阶段 1）：PNG/JSON 工件由各 spec 固定输出路径**每轮运行重写**——判读与数字以
  磁盘最新一轮为准；性能阈值在测试内硬断言，任何一轮超标即测试红。
- 收口状态：Task 14 Step 1–3＋5 已执行（`task-14a.md`／`task-14b.md`）；Step 4 全量重门⑦
  （lint/typecheck/check:isolation/全量 unit/全量 e2e/build＋`verify:isolation` 独立实测＋独立
  评审终轮）由编排器在收口段执行，**不在本 README 宣称范围**。

## 1. 黄金路径双文件（2026-11-20 裁定 7）

| 文件 | 角色 | 状态 |
|---|---|---|
| `tests/e2e/stage1-golden-path.spec.ts` | 阶段 1 既有功能回归——**原样保留，不修改不覆盖**（git diff 零改动） | 绿（本轮 95 用例 default 全量内） |
| `tests/e2e/stage2-golden-path.spec.ts` | 阶段 2 全链（新增，`task-14b.md`） | 绿（定向 1 passed，3.5m） |

阶段 2 全链用户顺序：空白底座→草地/水面/广场/停车场各一→花坛两预设→道路四预设与 T 字/拐角→
围墙/绿篱→边线转路径→放树与资产库新资产→整体变换→脱离→底图描摹→保存/恢复→导出查看器
（分块+LOD 同机位对照、视图复位、图层显隐）；撤销/重做穿插全程。每步断言全部生成 owner ready、
零 failed 日志，收口零 console/pageerror/WebGL shader 错误。

定向门实测（TDD 红绿史与命令，`task-14b.md` §1）：

```bash
npm --prefix park-editor run test:e2e -- tests/e2e/stage2-golden-path.spec.ts --project=heavy --no-deps
# → 1 passed (3.5m)（终轮；此前两轮红灯均为测试侧口径修正，无产品改动）
npm --prefix park-editor run typecheck   # → exit 0
```

首轮未加 `--project` 过滤时按 heavy 依赖链先跑 default 全量：**95 passed**（含 stage1 黄金路径），
同时承证 `playwright.config.ts` 的 project 路由两行不破坏既有套件。

## 2. 测试输出索引

- **阶段 2 黄金路径**：`task-14b.md`（红绿史＋全链断言矩阵＋查看器段机制清单）。
- **既有 e2e 全量**：default 95 用例绿（2026-11-23 首轮实测，本任务代码前基线之上＋project 路由两行；
  最终代码全量 e2e 归收口段重门⑦）。各 spec 证据：`task-2a/2b`（布局/gizmo/卡片/缩略图）、
  `task-4`（草地/水面）、`task-5a/5b`（广场/规则花坛/新资产放置）、`task-6`（道路四预设/混合路口）、
  `task-7`（围墙）、`task-8a/8b`（绿篱）、`task-9`（T/拐角/端点/局部重算）、`task-10`（边线转路径）、
  `task-11`（停车场）、`task-12`（脱离）、`task-13a/b/c`（技术卫生）。
- **unit 测试**：各任务轻门/重门记录于对应 `task-*.md`（重门③④⑤⑥全量绿在案；最终代码全量归重门⑦）。
- **typecheck**：`task-14b.md` §1 终态 exit 0。

## 3. 性能报告（正式验收＋冒烟迭代史）

- **正式双档验收（Task 14 Step 1–2）**：`task-14a.md`——冻结清单自动采集（`perf/frozen-conditions-*.json`）、
  60s×档实测（`perf/perf-100k-dgpu-*.json`／`perf/perf-20k-igpu-*.json`）、编辑器 p95 操作集与
  新类别重算（`perf/task-14a-operations-*.json`）、文件耗时单列（`perf/task-14a-file-timings-*.json`）。
  - 独显档（RTX 2080 Ti，正式验收位）：100k 实例平均 **36.83 fps**（复跑 36.87）≥30 ✅；
    可见反馈 p95 28.1ms＜100ms ✅；区域/路径重算 p95 1.1/0.5ms＜2s ✅。
  - 核显档：**未验证—待硬件**（机型未提供，不以独显代测冒充；本机独显 20k 参照 53.46/53.48 fps）。
  - 在档 stamp 两枚：`20261123131833`（首测）＋`20261123133235`（复跑），两轮均达标。
- **冒烟迭代史（Task 3 Step 5–6，重门②/过目②）**：`perf-smoke.md`（cell 12m 数据定档迭代、
  20k/100k 两档冒烟达标 53.24/36.71 fps）；过目②材料 `checkpoint-2/`（密集区/远机位 LOD 帧）。
- **阶段 1 薄切片性能**：`../stage1/README.md` §2（`../stage1/local-regeneration.json`）。

## 4. 近中远与各预设差分截图

- **阶段 1 近中远总览**（底座/十字路/花坛/香樟三档机位）：`../stage1/overview-far|mid|near.png`。
- **分块+LOD 同机位对照**：`task-3d-editor-frame.png`↔`task-3d-viewer-frame.png`＋
  `task-3d-viewer-far-lod.png`（Task 3 Step 7）；`task-14b-editor-frame.png`↔
  `task-14b-viewer-frame.png`＋`task-14b-viewer-far-lod.png`（阶段 2 全链终态，manifest 相机
  逐位断言承证同机位）。
- **草地/水面**：`task-4-grass-near.png`、`task-4-water-near.png`。
- **广场四预设**：`task-5-plaza-concrete|permeable-brick|stone|asphalt.png`。
- **花坛两预设**：`task-5-formal-vs-natural.png`（同框差分）、`task-5-formal-near.png`、
  `task-5-edge-baseline|raise|contrast-{near,mid}.png`（边缘石定档对比）。
- **道路四预设**：`task-6-concrete-pedestrian|asphalt-vehicle|concrete-vehicle.png`＋透水砖
  （`task-6-junction-mixed.png` 内步行层）；混合路口前后差分 `task-6-junction-mixed(-after).png`。
- **T 字/拐角/端点**：`task-9-tee-near|mid.png`、`task-9-corner-near.png`、`task-9-end-near.png`。
- **围墙/绿篱**：`task-7-wall-straight|end-closeup|l-iron|corner-closeup.png`、
  `task-7-iron-fence.png`、`task-8-hedge-formal(-closeup)|band(-closeup).png`、
  `task-8-hedge-vs-wall.png`（并排差分）。
- **边线转路径**：`task-10-preview-ring-offset|preview-chain-opening|wall-closed|hedge-open-split|
  source-edit-no-sync.png`。
- **停车场**：`task-11-parking-marked|paving-only|60deg|parallel|degraded.png`。
- **脱离**：`task-12-detach-before|after|diff.png`＋`task-12-diff-stats.json`（差分像素占比 <30%）。
- **接触阴影（视觉观察口径，Task 13c/N025）**：`task-13c-before|after-{near,mid}.png`＋
  `task-13c-{before,after}-renderer.txt`／`task-13c-{before,after}-meta.json`。
- **UI 基线（Task 1/2，过目①）**：`task-1-*.png`、`task-2a-*.png`、`task-2b-*.png`、`checkpoint-1/`。

## 5. 迁移记录

- `asset-migration.md`——旧资产按计划候选表复制薄适配全记录（T5：萱草/麦冬；T8：冬青卫矛；
  来源/许可/level/preset 透传纪律；连续修剪绿篱本体为 Worker 构造不迁资产）。

## 6. 遗留清单（阶段 2 收口时点）

1. **e2e 经 DEV 模块路径直读 store**（阶段 1 延续延后项，2026-11-19 前置裁定 2）：全部 e2e spec
   （含本任务 stage2 黄金路径）沿用 `import('/src/state/editorStore.ts')` 页内直读模式；重构为正式
   诊断接口归后续批次。
2. **核显档性能**：机型待用户提供——正式验收位「未验证—待硬件」（`task-14a.md` §3）。
3. **观察位（非阻塞，各任务新记）**：
   - `layer-reference` 字面量仅收敛 sceneTree＋snapshotBuilder，UI 侧消费点未扩面（`task-13b.md` 5）。
   - `project-base.spec.ts` 无条件再生 `stage1/base-default.png` 的写盘点未门控（`task-13c.md` 5）。
   - bambooAssets 全量偶发超时 flake（Task 11 收口绿、单跑绿；`task-11.md` 6）。
   - end 对接近景轻微偏角＝绘制落点像素级噪声（`task-9.md` 5）。
   - MCP 亲判通道间歇 400（`task-9.md` 6；本任务查看器帧 ×2——`task-14b.md` §5.4）。
   - 查看器与编辑器 canvas 宽高比不同，同机位对照为「manifest 相机逐位断言＋两帧留档」双轨
     （`task-14b.md` §5.3）。
4. **阶段 3（SVG/GeoJSON）**：不在本计划范围；计划待用户确认后另行编写，不自动开始。

## 7. 复跑入口

```bash
npm --prefix park-editor run test:e2e -- tests/e2e/stage2-golden-path.spec.ts --project=heavy --no-deps
npm --prefix park-editor run test:e2e -- tests/e2e/perf-benchmark.spec.ts --project=perf --no-deps
npm --prefix park-editor run typecheck
```

（定向门均以 Playwright 自起 WebServer/浏览器并自清理；性能门为真实浏览器窗口＋真实 GPU，
冻结条件见 `task-14a.md` §1。）
