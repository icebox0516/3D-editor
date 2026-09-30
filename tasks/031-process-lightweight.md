# T031 树资产生产流程轻量化基建

> 状态：**pending（2026-09-30 立项——R3-Q1 共识执行序；四 Step 各一会话为默认粒度，D16）** ｜ 无 epic（独立任务）｜ 前置：012.5 族门收官 ✅（2026-09-30）＋ 重轨对照组封存 ✅（`docs/process-baseline/t0124-bungeana-heavy-track/`）｜ 非资产生产任务（无 workflow 声明；Research Gate 见下）

## Goal

为同族后续成员（第五成员龙柏起）提供**轻轨生产路径**的规则与基建四件套：规则修订（8 项）＋ ConiferBaseline 与 Diff 生成器 ＋ 共享 Harness ＋ 族级 Visual Probe。本任务只交付基建与规则；轻轨效果验收属后继龙柏试点的事后被动成本对账（质量不降前提下 Token / 被动时长 / 停点**三选二**改善），不入本任务门内。

## Research Gate

`Status: waived` ｜ Reason: 流程基建任务，无现实对象依赖（D26 纯技术/流程例外）｜ Evidence: 改动面 = 规则文档 / scripts / tests / 探针工具，零资产 Spec 消费；龙柏试点立项时另行过 Gate 判定（圆柏基座复用口径届时裁定）。

## 待裁决位（R3-Q1 共识 2026-09-30，执行时不再复议）

1. 四 Step 结构与内容 = 本任务书 Scope 所列共识清单，不扩项不缩项
2. 轻轨效果验收 = 质量不降前提下 Token / 被动时长 / 停点三选二改善——**龙柏试点事后被动对账**，非 T031 门内；重轨对照组 = `docs/process-baseline/t0124-bungeana-heavy-track/`（任务级上界 ≈85.1M，其中 3a/3b 失败首跑 31.35M ≈ 37% 中断/恢复成本；口径 caveat 五条见其 README，**对账前必读**，对账口径先声明）
3. Step 2 结构 = 现实基线与工程基线**双源分离**
4. Step 3 强度判据 = mutation 四类必红 ＋ 4 成员全绿 ＋ 旧测试不动
5. Step 4 = 旧 **9 份**任务目录复制件冻结（R3-Q1 口径；执行时枚举核对清单并记档，以枚举结果为准）
6. 试点前对照快照已封存（2026-09-30 一次性归档保险）；试点侧被动数据按同法导出即可对账

## Scope

### Step 1 规则修订 8 项（文档面）

| # | 项 | 落点锚（现状） | 说明 |
|---|---|---|---|
| 1 | 轻轨规则（新增） | tree.md（树族剖面承载；spine 只升格跨方法恒真部分——T023 保守提取纪律） | 同族第二例起消费 Baseline / Harness / Probe 的轻量生产路径（停点与证据裁减口径） |
| 2 | D26 显式修订 | DECISIONS D26（append-only：修订子节或新 D 条 + 索引行 Note 随动） | 同族后续成员的 Gate 口径显式化 |
| 3 | D30·族门条款修订 | spine §5 七项骨架 + D30 修订子节 | 族门方法升格提案**正式归属**（011.13 首跑悬置 + 012.5 第二跑同构成立——避免双轨） |
| 4 | D37「第二例起增量」语义限定句 | DECISIONS D37 + spine §6 新 Family 首例流程 | 增量语义限定（防误读），句文按共识落 |
| 5 | tree.md 初值先验句改 Family Baseline | `workflows/tree.md` ≈:69「密度/卡尺度初值先验…从 Family 先例索引所记同族校准终值带起步」 | 句改指向 Step 2 Baseline 产物（前向引用在本任务内闭合——Step 2 落产物） |
| 6 | 立项差异面清单节 ≤10 行 | `docs/task-authoring.md` + `tasks/_template.md` | Lean Task 收紧：任务书立项差异面清单节行数上限 |
| 7 | 准入总纲第一条 | spine §3 首条（五者准入） | 共享 Harness / 基线一致性测试的准入口径修订 |
| 8 | 已否决项记档 | 落点执行时定（spine / precedents / DECISIONS 三选一按性质分流） | 已否决提案固化，防跨会话重议 |

**＋ 012.5 承接映射**（族门 28 主题裁定表的「转 T031」6 项，含交叉归并；源 = `docs/acceptance/t012/012.5/README.md` 裁定表）：

| 主题 | 承接落位 |
|---|---|
| #1 层数/结构计数槽间展开 | Step 1 评估（记档或立后续，不阻塞） |
| #4 proxy 接入双重 cast | 落位执行时裁定（runtime 公共面泛型化——代码面；裁定不动则记档转下个触碰） |
| #8 树高锚/冠基/皮频率硬编码联动 | Step 1 评估（扩位收益 vs 触碰+回归成本，同源口径） |
| #19 密度谱系「树冠投影带」口径升级 | Step 2 生成器承接（量化口径：固定窗 → 树冠投影带） |
| #26 D31.2① 树皮年龄轴连续位 | Step 1 评估（龙柏单色皮不触发——维持或立后续） |
| 族门方法升格提案（011.13 悬置） | Step 1 子项 3 正式归属 |

### Step 2 ConiferBaseline + Diff 生成器（代码面）

- **事实源** = 4 成员 Reference Spec（`docs/research/{cedrus,metasequoia,juniperus,bungeana}-reference.md`）+ 各任务书完成记录 + `docs/procedural-assets/precedents/conifer.md`
- **双源分离**：现实基线（Spec 现实事实——形态/尺度/叶语言/树皮/果账目）与工程基线（tri 带 / 密度谱系 / 卡尺度终值带 / rng 账目 / uv 帧域 / Low 壳卡带等工程数值）分离产出
- 生成器落点 `scripts/`（先例 `scan-assets.mjs` / `generate-assets.mjs`）；产物落点执行时定（`docs/procedural-assets/` 域内）
- Diff 生成器 = 新成员 vs 基线差异报告（服务轻轨试点对账与 Step 3 harness 消费）

### Step 3 共享 Harness（代码面）

- conifer 族共享测试 harness：**4 成员全绿 + mutation 四类必红，旧测试不动**（`tests/runtime/procedural/tree/` 既有 conifer 19 件零改动——cedrus 5 / metasequoia 5 / juniperus 4 / bungeana 5）
- 新增测试按 Step 1 修订后的准入口径裁定；组织落点执行时定

### Step 4 族级 Visual Probe（工具/文档面）

- 旧 9 份任务目录复制件**冻结**（R3-Q1 口径；执行时枚举核对并记档清单）
- 产出统一族级视觉探针资产（基线帧 / 拼图 / 混植 / perf），轻轨成员复用、不再逐任务重写探针脚本
- 落点建议 `docs/procedural-assets/` 域（执行时定）；冻结件可运行性或冻结理由逐份记档

## 执行序与依赖

①→②→③→④（共识编号序）；②③ 文件集不相交、可并行派遣；子项 1-5 的前向引用由 Step 2 落产物闭合。派遣按 AGENTS 路由：Step 2/3 属 scripts/tests 面通用子代理可承，涉程序化几何内部语义时 procedural-asset-agent；Step 1/4 文档面主代理可写（纯机械性修改不受渲染实现派遣限制，本任务零 `src/**` 渲染面改动）。

## 特殊 Acceptance

- **Step 1/4（文档·工具面）**：三门槛判据式（预期不触代码执行面则 `npm test` 不强制，触则全量）＋ `check:tasks` 不新增 warning ＋ `check:layers` / `typecheck` 恒跑
- **Step 2/3（代码面）**：`npm test` 全量绿（测试基线数 = 收官时实测，本任务书不预写）
- **Step 3 强度**：mutation 四类必红 + 4 成员全绿 + 旧 conifer 测试文件 git diff 为空
- **Step 4**：冻结清单枚举核对（9 份口径）+ 逐份可运行性/冻结理由记档
- **全任务收口**：龙柏试点可启动性——四件套就位，试点任务书立项时直接消费本任务产物、零补建

## 取证路径

`docs/acceptance/T031/`（独立任务，无 epic）

## 完成记录

（待执行——每 Step 一段，D16 会话粒度）
