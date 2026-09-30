# T031 树资产生产流程轻量化基建

> 状态：**done（2026-09-30——四 Step 四件套全交付收口：①规则修订 8 项〔D46〕②Baseline+Diff 生成器 ③共享 Harness ④族级 Visual Probe；门内验收 = 四件套就位零补建 ✓；轻轨效果对账归后继龙柏试点）** ｜ 无 epic（独立任务）｜ 前置：012.5 族门收官 ✅（2026-09-30）＋ 重轨对照组封存 ✅（`docs/process-baseline/t0124-bungeana-heavy-track/`）｜ 非资产生产任务（无 workflow 声明；Research Gate 见下）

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

### Step 1 规则修订 8 项（2026-09-30，文档面主代理执行）

**结果：8 项全部落盘（D46 为决策锚）+ 012.5 承接 4 项裁定收口；零代码执行面变化（npm test 判据不触发，D40）。**

| # | 项 | 落点 |
|---|---|---|
| 1 | 轻轨规则 | tree.md §1.1「同族后续成员轻轨路径」（Step 0–4 全走、裁证据重建与重复调研、不可裁项恒真、效果对账不入生产门内）+ spine §5 族级基建消费原则句（跨方法恒真部分）+ tree.md §1 Family 参数位「族级基建」行（conifer = T031 四件套，落点待 Step 2/3/4 回填） |
| 2 | D26 显式修订 | DECISIONS「D26 修订 · 同族后续成员 Gate 口径显式化」子节（逐资产判定不变 + 调研聚焦差异面 + Spec 仍落盘 + 承重锚终审照走） |
| 3 | D30·族门条款修订 | DECISIONS「D30 修订 · 族门方法本体升格」子节 + spine §5 七件套正文（011.13 首跑提案 + 012.5 二跑同构——正式归属，双轨消除） |
| 4 | D37 语义限定句 | DECISIONS D37 第 2 条行内限定注 + spine §6 第 6 步限定句（「第二例起增量」限契约层语义，非轻轨授权） |
| 5 | 先验句改 Baseline | tree.md Step 2 先验句 = Baseline 工程基线带优先、先例索引终值带兜底（前向引用待 Step 2 落产物闭合） |
| 6 | 立项差异面清单 ≤10 行 | docs/task-authoring.md「行数上限」节 + tasks/_template.md 待裁决位注释 |
| 7 | 准入总纲第一条 | spine §3 首条补共享 Harness 口径（新成员默认消费 Harness 不复制族级断言；Harness 扩充按「公共能力新场景边界首现」准入） |
| 8 | 已否决项记档 | **按性质分流**：流程级 ×5 落 DECISIONS D46 第 9 条（Step 2+3a 合并派遣维持分立 / GLSL 前移不采纳 / tier-2 不动 / 轻轨效果验收入门内否决 / T030 重开否决——完成记录不产生当前约束，防重议须落决策层）；资产语义类 ×3（#1/#8/#26）落 precedents/conifer.md |

**012.5 承接项裁定**（源 = 族门 28 主题裁定表「转 T031」6 项）：

- **#1 层数/结构计数槽间展开 → 维持记档、不立后续**：仅雪松层状消费此轴、龙柏（圆柏基座）不触发、无族内横向需求；扩位属预防性泛化，违家族契约纪律（conifer.md 层状骨架节记档）。
- **#8 树高锚/冠基/皮频率硬编码联动 → 维持记档 + 新成员同源口径**：四树零漂移证据、扩位收益不抵触碰+回归成本；第五成员起三者从同一推导源派生、禁各自独立硬编码（conifer.md 风动节记档——零成本防未来漂移路径）。
- **#26 D31.2① 树皮年龄轴连续位 → 维持记档**：y-ramp 梯度替代承载成立（第 17 语言先例）、龙柏单色皮不触发；触发条件 = 未来成员真实皮色年龄序列需求且 y-ramp 不承载（走 D33.7 增补或 D31.2 例外）（conifer.md 树皮谱系节记档）。
- **#4 proxy 接入双重 cast → 本轮裁定不动、记档转下个触碰**：runtime 公共面泛型化无当前缺陷证据，触碰公共面 + 全量回归成本不抵收益；下个真实触碰 proxy 公共面的任务顺带裁定（排程语义留本记录）。
- #19 密度谱系「树冠投影带」口径升级 → 归 **Step 2** 生成器承接（非本 Step，不动量化工具）。
- 族门方法升格提案 → 子项 3 正式归属（双轨消除）。

**验证**：check:tasks warning 持平零新增（56）+ check:layers 685 + typecheck 零错；npm test 判据不触发（改动面 = DECISIONS / spine（本地私有）/ tree.md（本地私有）/ task-authoring / _template / precedents / 任务书——零代码执行面）。

**偏离记档**：无——8 项落点与任务书共识清单零偏离；子项 8 落点分流裁定 = 流程级 DECISIONS（D46 §9）+ 资产语义级 precedents（任务书预列三选一中的两选并用，按性质分流本身即任务书授权）。

### Step 2 ConiferBaseline + Diff 生成器（2026-09-30，代码面 procedural-asset-agent 派遣）

**结果：双源三产物 + 生成器/Diff 生成器 + 测试 14 例交付；npm test 300 份测试文件、4904 条用例全数通过（+1 文件 +14 条）；零 `src/**` 触碰 + 旧 conifer 19 件测试 git diff 为空 + 事实源文件零改动。**

**产物清单**（交付代理 agent_76b79b90，≈55min / 4.82M tokens）：

- `scripts/conifer-baseline.mjs`（923 行）——生成器 + Diff 生成器合一（`generate` / `diff --member <id>` 自比通道 / `diff <file.json>` 文件通道）；族基线数据内嵌、每数值带来源锚、生成确定无时间戳；npm script `conifer:baseline`（package.json 只增一行）
- `docs/procedural-assets/baselines/conifer-reality-baseline.md` —— **现实基线**（4 成员 × 形态/尺度/叶语言/树皮/果账目，行行带 Spec @版本锚，数值零发明）
- `docs/procedural-assets/baselines/conifer-engineering-baseline.json` —— **工程基线**（机读 schema 1.0：triBands 8 槽×3 档 + meta=High 逐位 / budgetRow / canopyProxy / densitySpectrum / cardScale / uvFrameDomains / rngLedger / lowShellBand / slotAnchor / familyLanguageIndex / presets / newMemberRulings / notes）
- `docs/procedural-assets/baselines/conifer-engineering-baseline.md` —— 工程基线说明（字段语义表 + 来源锚体系 + Diff 用法与输入模板）
- `tests/scripts/conifer-baseline.test.mjs` —— 14 例：schema 完整性 + **再生成逐位一致**（产物可再生机器证明）+ Diff 自比零差异 + 判别力（防恒命中假绿）

**#19 密度谱系口径承接落点**：`densitySpectrum.crownProjection` = 槽位预留（status: reserved-for-pilot-collection）——固定窗历史值 ×4 带口径注不动、树冠投影带新口径数值留给龙柏试点采集回填（空值为设计态非缺失）。

**Diff 门内自测**：`node scripts/conifer-baseline.mjs diff --member bungeana` → 8 维度全命中零冲突（三类判定齐备：带检查 / 规则检查〔uv 从 1.0 起连续分域〕/ 基线未覆盖新维度）；文件通道以龙柏示例数据实测可用。

**事实源冲突记档 3 条（产物 notes 不取舍）**：① 水杉密度 34.3（族门闭合值两源一致）vs 012.3 对照句引 34.2——取 34.3，0.1pp 差记档；② 卡尺度成员值与族带两端历史差（cedrus ≥0.3 无上界 / 水杉 0.18–0.30 先于族带收敛）——两存：族带为新成员先验、成员值为历史终态不回改，测试锁「自比超带项 ⊆ 记档例外集」防漂移；③ 水杉 rng 恒等数值未记档——null + note 不回补测，恒等语义归 Step 3 Harness 断言。

**验证**：npm test **300 份测试文件、4904 条用例全数通过**（主代理复跑 81.8s 逐字核对）+ check:layers 685 + typecheck 零错 + check:tasks 102 份 warning 56 持平；git 改动面 = package.json(+1 行) + 4 新文件/目录，src/、tests/runtime/procedural/tree/（19 件）、4 Spec、4 任务书、conifer.md、DECISIONS diff 全空。

**偏离记档**：无——双源分离按「现实 MD / 工程 JSON+MD」两源三文件落（任务书只约束分离产出，未约束文件数）；产物目录 `docs/procedural-assets/baselines/` 如建议落位。tree.md Family 参数位「族级基建」行的 Baseline 落点由本记录闭合（本 Step 部分）。

### Step 3 conifer 共享测试 Harness（2026-09-30，代码面 procedural-asset-agent 派遣）

**结果：族级断言面三件交付——4 成员真实消费全绿（25 例·96 次真实几何构建）+ mutation 四类必红（32 例）+ 三门槛 302 份测试文件、4961 条用例全数通过；旧 conifer 19 件 git diff 为空 + src/ 零触碰。含一项主代理裁定：juniperus band 带缘实测重锁。**

**产物清单**（交付代理 agent_715c9a47 两轮，合计 ≈100min / 13.54M tokens）：

- `tests/support/procedural-tree/coniferFamilyHarness.ts` —— **族级断言面**（纯函数断言集，期望值唯一来源 = 工程基线 JSON——数值零硬编码、Baseline↔代码双向对账〔任一侧漂移即红〕；含 schema 校验器 + 新成员消费指引注释块；与 T020 工具脚手架分层：工具函数层 vs 族级断言面）。断言面：① tri 带（8 槽×3 档落 budgetRow + 成员实测带 + slot-0/meta/皮面/rng 逐位对账 + slot-0 Low=lowShellBand）② uv 帧域族级规范（从 1.0 起 +1 连续 + 雪松 1.5 历史例外仅限本员；阈值从真实材质 GLSL 字面量提取非转抄）③ rng/结构计数恒等（三档恒等 + 皮面跨槽恒等；水杉 null → 只断恒等语义；数值 37764/61045/61045 与皮面 28142/16918/16996 对账一致）④ presets 非空（D44 口径 + 基线声明对账）⑤ 卡尺度带（自比超带 ⊆ 记档例外集防漂移锁）＋ 密度谱系固定窗带 + canopy proxy 恒值与预算红线
- `tests/runtime/procedural/tree/coniferFamily.test.ts` —— 4 成员真实消费主测试（25 例全绿；96 构建 + 8 材质组装 + 4 proxy 构建实测对账）
- `tests/runtime/procedural/tree/coniferFamily.mutation.test.ts` —— **mutation 四类必红**（32 例，每类绿对照先行防恒红；注入数据全从基线派生零硬编码）：① 数值带变异（11 红：超预算带/带内对账失配/密度卡尺度漂移/canopy 红线）② 恒等性破坏（5 红：三档 rng 不恒等〔水杉 null 档不豁免〕/皮面跨槽不恒等/恒等数值漂移）③ 帧域规则违背（6 红：例外误扩展/不从 1.0 起/非连续/例外漂移/记档失配）④ 结构缺失/schema 破坏（6 红 2 绿对照：缺槽/缺字段/presets 空/基线 schema 篡改 + 未知新成员合法数据全过证明消费路径通）

**主代理裁定——juniperus band 带缘实测重锁**（Baseline↔代码对账发现，活产物数据腐化非代码回归）：记档带 High [26438, 38892] 系 012.3 中间校准态，与基线内「slot-2 用满 98.3%」注记（=39336/40000）自相矛盾；slot-0/meta/皮面/rng 强锚全对账一致。裁定以实测为准重锁（Baseline 是 GENERATOR 可再生活产物，非 D31.1 不回改的历史记录）：High **[26366, 39336]** / Mid **[6264, 9204]** / Low **[1860, 2810]**（旧测试同口径 8 槽×3 档横扫；历史值与重锁原因留脚本注释 + 基线 notes 第 4 条）；harness 恢复 band 逐槽逐档硬门（×4）+ mutation 增 band 判别双例（含余量前提守卫防未来静默失效）；Step 2 测试经实跑实证零修正需求（Diff 维度注册表不消费 band）。

**验证**：npm test **302 份测试文件、4961 条用例全数通过**（主代理复跑核对；较上轮 300/4904 净增 2 文件 +57 条）+ check:layers **688**（+3 新 TS）+ typecheck 零错 + check:tasks warning 56 持平；`git diff --stat tests/runtime/procedural/tree/ | grep -v coniferFamily` 输出为空（旧 19 件零行变化）；src/ 与 package.json diff 为空。

**偏离记档**：① 断言面较任务书「五项」多出密度谱系与 canopy proxy——均为任务书断言面文字内点名项（mutation ①「越界密度值必红」靶面 + ①「canopyProxy 值」），非扩项；② 基线载入用 Vite JSON import（resolveJsonModule 已开）替代 readFileSync——@types/node 未安装且 package.json 禁改，运行时同一在盘产物语义等价；③ band 硬门恢复属本轮裁定授权范围。

### Step 4 族级 Visual Probe（2026-09-30，工具·文档面主代理执行）

**结果：族级探针 10 件落 `docs/procedural-assets/probes/conifer/` + 旧任务目录冻结清单枚举记档；冒烟 5/6 工具实测通过（perf 同构记档）+ 探针三轮修正实录（金丝雀纪律实战）；零 `src/**` 触碰。**

**产物清单**（README + tools/ 9 支）：

- `README.md` —— 定位（四件套之四）+ 能力用法表（环境口径 / `--extra` 轻轨扩展 / `--out` 取证落位）+ #19 crownProjection 双口径采集位说明 + **冻结清单**（57 件全量冻结域 + A/B/C 三类逐份可运行性/冻结理由 + 「9 份」口径对账）+ 冒烟验证记录
- `tools/cdp.mjs` —— CDP 驱动族级本源（012.5 血缘 + **新增 `screenshotCanvas`**：主视口 canvas 动态 rect + clip 截图〔D45 #4 场景域口径〕+ canvas 占比金丝雀 <40% 抛错）
- `tools/pixel-diff.mjs` —— 像素 diff 族级本源（012.5 逐字 + 头注）
- `tools/conifer-members.mjs` —— 成员表共享（默认冻结态 4 成员 + `--extra` 追加 + `--out` 解析）
- `tools/conifer-baseline-shot.mjs` —— M25 基线帧（Stage 面 + 同机位 empty 差分对）
- `tools/conifer-montage.mjs` / `conifer-montage-shot.mjs` —— 拼图（manifest 参数化）
- `tools/conifer-mixed.mjs` —— 混植（46/90m 双距 + console 捕获）
- `tools/conifer-budget.mjs` —— 预算与表示（slot-0 三档 + **工程基线 JSON 页面消费对账** + canopy 抽查）
- `tools/conifer-perf.mjs` —— 性能（SOP §4 全流程：阈值表/资源契约/Shadow A/B，012.5 同构参数化）
- `tools/conifer-crownband.mjs` —— 密度量化（t0124-crownband 泛化，**双分母输出**：固定窗 + 树冠投影带近似——#19 采集位）

**冻结清单枚举核对**（待裁决位 5「以枚举结果为准」）：冻结域 = `docs/acceptance/t012/` 五目录 tools **57 件全量**；A 类逐位复制件 **8 份**（cdp ×4 md5 一致 + pixel-diff ×4 md5 一致）+ B 类同源分化 5 族 10 份（t0123↔t0124 bandwindow/crownband/winmask/wind/evidence——diff 实证非逐位）+ C 类任务专属 39 件。「9 份」共识口径与枚举实差（8 份字面复制件）已记档 README——以枚举为准。

**冒烟验证**（vite 5193 + Chrome 154 headless CDP 9333 vsync-off；收尾进程全清实证 down）：montage/montage-shot ✅ / crownband ✅（**谱系局限记档**：t0122 绿判据 `g>b+8` 对雪松蓝绿叶色不命中——判据常数勿改，对账口径声明承接）/ baseline-shot ✅（三轮修正：①整页→canvas clip〔UI 文字差污染差分〕②tree3aPerf→Stage 面〔机位目标不同〕③补 `__tree3a.unmount()`〔默认装配叠加〕+ empty 收尾同机位）/ budget ✅（baselineMatch:true ×4）/ mixed ✅（console []）/ perf ⚠️同构未全量（README 记档首用先单成员试跑）。

**验证**：npm test 判据不触发（改动面 = docs 探针 + .gitignore〔out/ 临时产物〕+ 任务书——零 `src/**`/`tests/**`/构建脚本）+ check:layers 688 + typecheck 零错 + check:tasks warning 56 持平（收口复跑见下）。

## 全任务收口（四件套就位检查——龙柏试点可启动性）

| 件 | 产物 | 状态 |
|---|---|---|
| ① 规则 | D46 + tree.md §1.1 轻轨节 + spine 三处 + task-authoring/模板 | ✅ Step 1（2f83716） |
| ② Baseline + Diff | `docs/procedural-assets/baselines/` 三产物 + `scripts/conifer-baseline.mjs` + 测试 14 例 | ✅ Step 2（0ddeacc） |
| ③ 共享 Harness | `tests/support/procedural-tree/coniferFamilyHarness.ts` + 族级/mutation 测试 57 例 | ✅ Step 3（ad12615） |
| ④ Visual Probe | `docs/procedural-assets/probes/conifer/`（README + 9 支工具）+ 冻结清单 | ✅ Step 4（本节） |

**试点可启动性**：龙柏试点立项时直接消费——调研聚焦差异面（D26 同族口径）+ Step 1 Baseline Diff 对账（`node scripts/conifer-baseline.mjs diff <member.json>`）+ Step 2 初值从工程基线带起步 + Step 4 取证复用 `probes/conifer/`（`--extra asset_tree_kaizuka`）+ 测试消费 `coniferFamilyHarness`——**零补建**。tree.md Family 参数位「族级基建」行已标四件套就位。
