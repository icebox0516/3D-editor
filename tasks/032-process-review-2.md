# T032 流程评审二轮：资产生产体系优化（T013/T014 一周对比）

> 状态：**in-progress（2026-10-08 立项——用户 grill-me 会话六裁定〔全按推荐〕；阶段一 done〔文档面〕+ 阶段二 done 2026-10-08〔共享几何工具模块 + shrubFamilyHarness + 测试消费迁移〕+ 阶段三 done 2026-10-12〔注册面单源化 speciesRegistry〕——插队授权 D49 第 6 条已消费完毕，D35 串行链恢复 epic 表序；阶段四随 014.7 生效验证）** ｜ 无 workflow（流程任务） ｜ 前置：无 ｜ 决策锚：D48（收口记录单源）/ D49（轻轨基建推广 + 代码复制收敛）。

## Goal

对比调研 2026-10-01 至 10-08 资产任务（T013 花木八成员 + T014 灌木六成员 + 两族门收口），从流程 / 冗余 / 必要性 / 结构合理性 / 复杂度五维 + 技能 / 子代理 / 规则文件三面定位优化空间，按用户六裁定收敛执行。承 T030（流程优化）/ T031（轻量化）谱系——本轮证据 = 高频生产期的真实成本分布。

## 评审结论（事实基线，量化）

- **规模**：29 commits / 约 13.0 万行插入；单资产全链 7,455–9,518 行插入；每资产新增 133–137 条测试；抽样 12 资产代码+测试约 9.2 万行；单资产交付量单调上涨（yedoensis 6,700 行 → rosa 8,200 行）。
- **流程**：6 灌木成员 8–10 次中断/恢复事件（夜间定时死亡 / 子代理配额中止 [1301][1308] / 通道拦截），每恢复轮 ≈ 一次全量重验（6,000–7,000 测试重跑 + 取证重拍 + 文档回写）——T030 关闭时记档的「夜间长尾」「结论仅在回传携带」升格候选未处置即原样复发；T031 轻轨红利（用户占用 -63% / 核验停点 -78%）仅覆盖 conifer，T013/T014 全程重轨。
- **冗余（四层硬证据）**：① 14 个几何工具函数在 32 个物种文件逐字节复制，`thinStations` 两版本分叉（其一即归族门的「丢末站」缺陷——复制模式已产出真实维护风险）；② 测试「同构复制」自证（文件头自述 + 物种名归一后 it() 名 100% 相同；shrub/broadleaf 无族级 harness——conifer 有 477 行先例）；③ 收口事实集三重写入（完成记录 / epic 单元格 / commit message，014.6 三处逐项相同）；④ 注册面每资产触动 15+ 文件（4 处 src + 7 个既有测试锁表 + 文档），`bootstrap.ts` 每资产 +39 行线性堆积至 2,296 行。
- **必要性（反向证据）**：014.4–014.6 自发压缩完成记录至 12–18 行仍全验收通过（014.1/013.x 式 60% 篇幅非必需）；precedents「第 N 例」计数有真实消费（nandina 果卡开线显式回查前九例——保留）；取证 tools 逐任务复制（`cdp.mjs` ×8 / `near-frames.mjs` ×6 hash 分叉，acceptance 累计 512MB）。
- **技能 / 子代理 / 规则**：D26 Spec 锚两个 agent prompt 逐字重复；park-shader-agent prompt 421 行自带可归技能知识（vs threejs-runtime-agent 49 行正例）；四个 threejs 技能（procedural-vegetation / geometry / materials / towers）约 1,800 行全任务史零引用且内容为 r185 WebGPU 通用方法论（与项目 WebGL2 0.186 栈不符）。

## 六裁定（用户 2026-10-08，执行时不再复议）

1. **Q1 优先级 = A→B→D→C 组合**：A 代码去重 + shrub 族 harness 先行；B 记录瘦身随下个成员生效；D 技能/代理/规则清理随时；C 注册面单源独立立项。
2. **Q2 收口记录单源 = commit message**（D48）：epic 单元格一行指针；完成记录偏差例外式。
3. **Q3 轻轨推广 = shrub 回补 harness**（D49）：flowering/broadleaf 已收官不回补；新族第二例前 Harness 就位。
4. **Q4 清理三动作全做**：归档四个零引用 threejs 技能；瘦身 park-shader-agent；D26 重复收敛。
5. **Q5 注册面单源化立项，插 014.7 前执行**（一次性打断 D35 串行链）。
6. **Q6 落盘 + 本轮先执行文档面**；代码面（A/C）按排期派专业子代理。

## 阶段划分与排期

- **阶段一（文档面，本会话）**：D48/D49 落盘 + task-authoring 修订 + 技能归档 ×4 + park-shader-agent 瘦身 + agent prompt D26 逐字段收敛 + 导航同步。
- **阶段二（代码面 A，插 014.7 前）**：共享几何工具模块抽取（32 份拷贝收敛 + thinStations 分叉收敛）+ `shrubFamilyHarness`（锁定既有六成员族级断言）+ 测试消费迁移。派遣 procedural-asset-agent；验收 = 全量测试零回归 + 六成员既有数值锚逐位不变 + 变更文件集记档。
- **阶段三（代码面 C，插 014.7 前）**：注册面单源化（单源物种表驱动 bootstrap / taxonomy / EXPECTED_PRESETS·CROWN_PRESETS / canopy 物种表 + 测试锁表生成）。派遣 threejs-runtime-agent 主导；验收 = 注册触点收敛记档 + 全量零回归。
- **阶段四（B 生效验证，随 014.7）**：014.7 按 D48 新规范收口首例实践 + check:tasks 是否增设「完成记录↔commit 重复度」信号评估（维持 report-only）。

## Scope（阶段一）

新建 `tasks/032-process-review-2.md` ｜ `DECISIONS.md`（D48 + D49 + 索引两行 + D46 Note 补注）｜ `docs/task-authoring.md`（收口记录单源节）｜ `.zcode/skills/_archive/`（四技能移入：threejs-procedural-vegetation / threejs-procedural-geometry / threejs-procedural-materials / threejs-towers）+ `.zcode/skills/README.md` ｜ `.zcode/agents/park-shader-agent.md`（瘦身重写）+ `procedural-asset-agent.md` / `threejs-runtime-agent.md`（D26 指针 + Skill Routing 随归档更新）｜ `TASKS.md` / `PROGRESS.md` / `tasks/014-shrubs.md`（014.7 前置注）。.zcode 面本地私有不入 git（D40 R1）。

## 完成记录

### 收官勾选（2026-10-21，随 T014 epic 收官）

- 四阶段全交付终态：阶段四「轻轨常轨化」经 014.7 三首例后，014.8–014.12 五成员轻轨常轨（registry 单行 + harness 消费 + 冠色键级递进 53→55→57）+ **014.13 族门探针工具链复用 013.9 派生体系**（gate-* 六件派生零重建）——D48 收口记录单源 / D49 轻轨基建推广两决策的后续实证完整；T014 收官时点触发本任务翻 done（TASKS Current 移 Done + 本行）。

阶段一（2026-10-08）：常规事实集见本任务 commit message（D48 首例实践）。记三条执行判断（用户裁定外的自主决策，供回看）：

1. **D26 收敛范围裁定**：评审所述「7 处重复」实际逐字重复 = 两个 agent prompt 的 D26 前置段（已改单行指针，agent 经 `injectAgentsMd` 已获 AGENTS 正文）；tree.md / simple-asset.md / asset-production SKILL / asset-research SKILL 中的单行锚定引用**保留**——各层读者的操作检查位，已带 D26 锚，属层间引用设计而非漂移。
2. **park-shader-agent 瘦身检查结论**：prompt 内 Performance / Wind / Shadow 知识已由 threejs-perf / shader-dev / DECISIONS（D12/D19/D41）与代码契约承载——采用指针收敛，不新建知识文件（避免制造第四份复制）；421 → 62 行，项目不变量句全部保留。
3. **threejs-towers 归档附注**：原预绑定 T028 建筑线（未立项）——T028 立项时从 `.zcode/skills/_archive/threejs-towers/` 恢复并重登记路由（README 已删除节登记）。

遗留：spine.md 两条「试行待补证」条款与 precedents 行宽膨胀为评审观察项，未在六裁定范围——归阶段四评估输入，不动正文。

阶段二（2026-10-08）：常规事实集见本任务 commit message（D48）。记偏差与例外：

1. **事故与中断**：Step B（shrubFamilyHarness + 测试迁移）首次派遣因子代理 5 小时限额 [1308] 中断——半成品自洽（harness 554 行 + 基线 JSON + mutation 27 it + 12 测试文件已迁 5，定向 111 例绿）；限额重置后续作代理「先审计后补完」，并修复中断遗留的 15 个 typecheck 错（vitest 不做类型检查，定向跑测试未暴露）。
2. **超出简报预期的迁移面**：`broadleafCanopyProxy.ts` 作为第 33 个文件并入共享模块消费（清册复扫发现其 UP/fract01/shellCardRandOf 为逐字节第 33 份副本，模块头自述「与 13 树种同常数同式」）——留副本即违背 D49-4，并入。
3. **行为变化面 = 仅 thinStations**：30 个值判旧版文件全量测试证实潜伏「丢末站」缺陷零触发，迁移消费索引判版后无一需保留旧包装；其余收敛点均为零行为差改写（同算式同常量同求值序），首轮迁移曾因参数序错位红 3 例（osmanthusLod 等），修共享签名对齐调用点后全绿——未改任何测试期望值。
4. **未收敛项记档（主代理接受执行代理判定）**：① Materials/ShapeSlots/Stage 测试不迁 harness（纯物种材质语义 / 配置面断言 / mount 常量——非族级期望数值面；如族门横向验收需要再整族同改评估）；② Step A 侧真变体留物种文件——lagerstroemia 斑驳补层全套 / conifer 结构卡 emitCard ×5 / 单·双文件 shell 卡变体 ×4 / micromalus petal 卡 / osmanthus roleOf 双段 / 骨架逻辑（growBranch/lodPlanFor/针叶递归）——「真实逻辑差异或收益不抵签名面扩张」，shared 模块头已记档。
5. **stale 文本顺手修正两处**（非锁定值）：nandinaLod it 标题引校准前旧带 [0.90,1.36]（可执行常量 0.75/1.11 与基线一致）；euonymusLod/hibiscusLod 消息文本中修复轮前旧 rng 数——权威锁定在 Structure 分件与基线，Lod 文件不计数 rng。

阶段三（2026-10-12）：常规事实集见本任务 commit message（D48）。记偏差与例外：

1. **事故与中断**：首派 threejs-runtime-agent 于 speciesRegistry 数据迁入中途 [1308] 限额中断——半成品含断言口径错（assetColorPresets 冠色锁 assetId 级 30 与键级 45 混用比对）与两处 `asset_signpost` 重复键残留（TS1117）；限额重置后续作代理脚本化审计 + 修复收口。
2. **主代理断点误判纠偏（自主决策记档）**：中断评估时判「crownPresets 30/45 截断需补行」——续作逐字段审计证伪（45/45 零截断，红因纯在断言侧）。教训：中断半成品的状态结论以脚本审计为准，不以外层单点观察推断（已作为续作简报前置信息传给代理并由其纠正）。
3. **锁面增强（增向偏差）**：assetColorPresets 冠色锁升键级计数 45（任何单键丢失即红——判别力 ⊇ HEAD assetId 级锁 30）；broadleafCanopyMaterials 的 autumn 覆写 it 首跑即抓出 HEAD 盲区——nandina（族内首例 autumn 冠色行）从未进该覆盖面，补登工厂 + 混相分层语义分支。
4. **触点终态与残留手维锚**：新增物种 = 物种自有文件 + `*.asset.ts` 自描述 + **speciesRegistry 一行**；残留手维锚三处记档 014.7 消费路径——冠色键级计数 45（冠卡新物种 +1/+2 手调）/ SPECIES_LEAF_AUTUMN（新 autumn 卡物种 +1）/ 设施行（非物种域）。
5. **flaky 观察项（未定位）**：续作轮全量首跑 1 红未留名（输出 tail 截断），复跑两轮 + 主代理终验一轮全绿判 flaky——不阻塞收口，如复发再定位。
6. **bootstrap 语义逐项保持自查**：DEV 守卫（import.meta.env.DEV && renderer && window）/ dispose identity-check（StrictMode 先卸载者不拆后挂载者钩子）/ window 槽类型面迁 registry mapped 声明——均由续作记档 + Stage 侧测试全绿承证。
