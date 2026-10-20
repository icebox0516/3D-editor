# T014.13 灌木族族级验收门（族门取证与裁定表）

> 七件套 = spine §5 / D46；任务书 = [tasks/014.13-acceptance.md](../../../tasks/014.13-acceptance.md)（承接清单 A–E）。
> 本 README 为件⑦ 主代理裁定表终态落盘（**done 2026-10-21——七件套全 PASS + place 分源验证 + 承接清单全量裁定；T014 epic 收官**）。

## 件① 预算全表（done——budget-matrix.json）

- **81 组合（12 成员 × 27 卡 × 三档）：75 落带 / 0 越上 / 6 越下**——6 越下全部为已知构型项（nandina Mid 598 + Low 640 双卡 4 行少大卡构型 + rosa Mid 2462 双卡 2 行微越 −38），零意外越带；81/81 groups=2 组契约干净。
- **meta.triangleCount 对账 12/12 High default 逐位一致**；族内 High 最大面 camellia 13172（≤20000 带内）。
- 材质级变体恒等复证：euonymus aurea/albo ≡ default、pittosporum variegata ≡ default（三档逐位）。
- syringa「High 9282 上溢」核实 = 槽域上界（测试锁 7208–9282）带内——slot-0 锚 8862 in-band，非族带矛盾。
- **槽级涌现账（96 槽）**：w/h 同源统一实测（High default 全几何 bbox，w = max(xExtent,zExtent)）**全族 [0.801,1.209] ⊆ 旧带 [0.74,1.22] 零越带**；槽高越窗仅 nerium 2 槽（3.211/3.415 超 2.5–3.2 主窗——014.12 裁定记档不回调复现）。

## 件② 密度谱系（done——density-spectrum.json）

- 八观花成员花轴读数汇编 + **A3 五资产重测完成**（coverage-gate-retest.mjs 同法：三帧组 + 双帧净差 + 行带分离，锚色 29 锚全 pass）：rosa 净红粉 +22.7pp/796px、杜鹃净红 +6.3pp、山茶净暗红 +3.2pp、木槿净紫粉 +3.0pp、栀子净白 +0.5pp——**rosa 4.7%→22.7pp 为 014.10R 朵压扁解除的直接功效终验**；山茶 M14 红轴冠带干净（重拉在主距离档成立）。
- **A4 行带分离护栏机制化实证**：五资产净花人口全集中冠带 y420-599，帧底文字带净差 |≤8px| 双帧相消（camellia 原始 maxBand 在文字带 1020-1079、净差后冠带干净）。
- hibiscus 紫粉轴窗宽记档（淡紫端天空混相残值——净差消解）；gardenia 白轴 58px 与 @7m 白雾物理天花板一致量级。

## 件③ 拼图双问（done——contact-default.png / contact-second.png + frames/ 24 帧）

- 协议：12 成员 × 双卡（default + 第二卡位：clipped/blossom×2/autumn/foliage×8），各成员自己主距离档（euonymus 8 / pittosporum 8 / viburnum 25 / nandina 8 / hibiscus 14 / rosa 8 / rhododendron 8 / camellia 14 / cercis 17 / gardenia 7 / syringa 14.5 / nerium 14.5——Stage 源码常量实测）+ az35/el8 + freezeTime；金丝雀主画布 1292×932 通过；console 双 dump 零噪声；帧级双卡差分确认 12 植株全在场。
- **问一 身份互异：成立**——12 格全可辨；混淆组均为设计语义：绿篱三员远观同绿（euonymus/pittosporum/viburnum——绿篱族语义，身份轴在近距叶形）∥ 杜鹃↔山茶（花径谱位差 = 族内最大 vs 小花档身份轴）∥ 月季↔紫丁香（粉 vs 蓝紫 B−R 谱位分立）∥ 珊瑚树↔紫荆（M25 vs M14 观距差，见下）。第二卡语义谱系成立：修剪几何球 / 白花双员（海桐伞形 + 珊瑚树圆锥序）/ 南天竹秋相红调 / 纯绿叶 ×8（花身份资产负对照组——格间以叶形/冠形区分）。
- **问二 缺陷扫描：零新增族级类别**——两项疑点复核均为取证伪影非资产缺陷：①南天竹格「双重视觉重叠」→ 单帧复核无重影无裁切无渲染错误（拼图格间相邻植株视觉邻近误读）；②珊瑚树格「稀疏灰白」→ 单帧复核密实深绿轮廓饱满无伪影（**M25 帧在拼图缩略格内下采样读向——A8 数据点实证：M25 帧判读须单帧原尺寸**）。夹竹桃格「半透明透空感」= A6 窄披针 materialPixels 0.70× 已知记档项复现。

## 件④ 混植检视 + 绿篱/色块横照（done——mixed-planting-24m/46m + hedge-*/colorbed-mix）

- **混植双距（24m/46m）**：24 棵 = 12 成员族谱序 + 邻居参照（camphor/celtis 阔叶 + cedrus/metasequoia 针叶——换种记档：弃窄柱取常态阔冠参照）round-robin 1.5 轮；24 棵 dc 103-105 / tri 36-42 万。判读：比例协调（灌木显著矮于乔木无失真）/ 远株色彩轮廓身份保留（46m 红调绿调剪影对比仍清晰）/ 双距零渲染缺陷 / 混植观感协调。双距记档：原 46/90 按 spacing 12 同比例降距（本族 spacing 6）。
- **绿篱屏横照（hedge-viburnum-row）**：5 株珊瑚树连续绿墙读向成立（株间衔接交叠无断口 + 密实遮蔽匹配绿篱语义）——族特有 D2 承证。
- **色块混植横照（colorbed-mix）**：15 株四资产交错（深绿球丛/秋相红叶/盛花淡紫）色彩层次分明色块读向成立——族特有 D2 承证。
- **绿篱球排（hedge-clipped-slots-12m Stage 路径 + place 5m high）**：见下「place 链验证」——修剪球读向双路径承证。
- console 全零（contact/retest/mixed/hedge 四组双 dump 0 字节）。

## 件⑤ perf 循环（done——perf-raw.json / perf-run.log）

- 环境：RTX 2080 Ti Chrome 155 headless，vsync 钳制未复现（空基线 2237.6fps——T013.9 同机被钳 ~55；fps 分辨力可用，预算账仍主承重）。
- **12 资产 × 5 档峰值谱**：dc 峰 67 ≪ 2000 预算 / tri 峰 0.66M（viburnum @1000）≪ 12M / 全档最低 fps 1256（1000 棵最重档 ≫ 30fps 目标一个数量级以上）；500/1000 档 dc 下降 = LOD 表示分布收敛（预期行为）。
- **资源契约**（camellia 最大面 / euonymus 四卡分源 / nandina 双卡+果卡代表）：place↔clear 10 循环 geometries/textures/programs 逐位 stable、clear 后 objects=0——三条全过。
- **Shadow A/B**（camellia 1000 棵）：off 1486 ↔ on 1423fps（−4.3% 同会话）无恶化。
- console 双 dump 零噪声；60 次放置共 532,800 采样帧。

## place 产品路径 preset→几何分源验证（族门新增验收面——子代理发现仲裁终案）

- **子代理发现（件④ 横照伴生）**：`place({preset:'clipped'})` 12m/7m/3× 帧三次 VLM 判读「自然丛生放射非修剪球」+ 像素 A/B 差分 38107px——初判「材质级生效但几何未分源」。
- **主代理仲裁（三重真值对照——014.10R 三盲纪律执行）推翻初判**：
  1. **代码链核验**：Renderer resolvePoolKey/declaredPresetOf → RepresentationSourceRouter → AssetSourceRouter → ProceduralSourceCache（键含卡段 + build 传 preset）→ asset build（asset_shrub_euonymus.asset.ts:270 正确消费 `params.preset === 'clipped' ? 'clipped' : 'default'`）——全程含卡；
  2. **几何真值**（件① 矩阵）：clipped High 9800 / Mid 4414 ≠ default 10370 / 4718（build 层分源成立）；
  3. **桶账真值**（tools/gate-clipped-ab-truth.mjs）：place 3 棵同 seed 同档 A/B——default @mid 27370 tri vs clipped @mid 25298 tri（**delta −2072；几何未分源时 delta 应 ≈0，材质差不产生三角形差**）；@5m high 档 VLM 判读「标准密实修剪绿篱球」（tools/hedge-ab-clipped-5m-high.png，dist 2 high + 1 mid）。
- **终案：place 产品路径 preset→几何分源无缺陷**；视觉「稀疏放射」真实成因 = **mid 档 50% 卡掩码（j%2<1 存活子集——014.1「Mid 掩码回归族标准」既有设计）在 12m 观距单株 ~150px 的观感**，子代理 A/B 档位不对等（place 12m→mid vs Stage mount 默认 high）。伴生记档：①中近距 mid 档稀疏观感带（灌木单株 12m 级观感——归观感读向记档，非缺陷；后续 Style/LOD 观感线若需密实中近距观感可评估 mid 掩码策略）②VLM 对下采样小目标的形态判读不可承重（本例三连误判）——「VLM 输出仅导航 + 像素/几何真值定案」纪律第四例（crop 纪律链 014.6/7/8 + 本例）。

## 件⑥⑦ 裁定表（桌面裁定已定项——证据项待回填后终态）

| 承接项 | 裁定 | 依据 |
|---|---|---|
| B4 pittosporum 朵级公式 pitFRe5 | **已闭合（现状核验）** | `pittosporumMaterials.ts:571` 现为 `z⁴·z` 复数幂 = Re(z⁵) 正确链（014.3 记档的 Re(z³) 旧态已被后续轮修正）；cos5θ 载波 + 朵心 0 除守卫正常 |
| B5 thinStations 恒径管丢末站 | **已闭合（现状核验）** | T032 阶段二 D49 收敛：`treeGeometryMath.ts:103` 索引判版唯一实现（「末站恒保」注释明示 hibiscus 修正版原样合入）——014.5 归族门事项已被 T032 消化 |
| B3 高绿篱墙/盒形包络契约位 | **维持不开（记档）** | 契约位现状 `envelopeType: 'natural' \| 'clipped'`（shrubShapeProfile.ts:172）两态；绿篱墙/盒形属 D31.2 修订域且无消费驱动（绿篱消费读向已由 clipped 球 + viburnum 自然宽幅密丛承载）——Style/散布线需要时再立 |
| C1 果卡线 | **不开线（判据法常轨）** | 13 数据点终态：nandina 唯一正例且前提 = 观叶身份资产（红叶红果同窗即身份）；其余 12 员不开（含 nerium 物理缺席强否决新形态）。euonymus 候选首位处置 = 亚像素否决维持。三判据法（显著性/主语境/独有性）升级族级常轨——后续资产逐个走判据不预建果卡位 |
| C2 皮刺线 | **不开线（判据法常轨）** | rosa 三判据否核心 = 「密度种内全域无典型档不可锚定」——结构元素建账须密度可锚定判据与果卡线同法；归判据法常轨 |
| C3 季相线 | **维持（季相卡位归 Style 线）** | 落叶四员（hibiscus/rosa/cercis/syringa）无 winter 卡 + 常绿六员同处置 + syringa 秋色双源直句域外记档——族级惯例确认：**季相键控前提 = 观叶身份资产（nandina 唯例）**；花身份/绿篱身份资产季相卡不建；散布冬季诚实性归 T003 恢复联动 |
| C4 变体线 | **维持（presets 主锚原种 + 差分位准入判据）** | 六员域外记档（rosa 品种群/hibiscus 8 变型/camellia 重瓣群/syringa var. alba/nerium 重瓣群/nandina 'Nana'）vs 三例变体卡（euonymus aurea/albo + pittosporum variegata）——族级准入判据确认：**材质级参数位差分可入卡；花色全域翻转/品种群/重瓣群域外记档**（增补轮候选池） |
| C5 混相比工程定档 | **维持** | pittosporum 82:18/65:35 为单资产参数位（无横向第二消费点——不立族规则） |
| D3 provideSource 不携 preset | **维持（归 T003 记档）** | 承 T013.9 ①同构裁定——散布链恢复时统一处置 |
| D4 杂项复核 | **四项维持** | cercis 分科标签（FOC Fabaceae 工程口径维持）；cercis default 绿叶 17.2%@M14（残叶富集嫩枝端已记档维持）；euonymus Mid 掩码（不立族规则——已在 precedents）；gardenia @7m 白雾（14 朵疏布物理天花板记档）；euonymus 38.4% 绿支（观叶侧覆盖数据点入 A3 谱） |
| E1 day IBL 蓝谱全局平衡 | **上收（独立观察项）** | 环境光照域非灌木族资产面——014.10R warm 修不动全局的裁定维持；归 T019 颜色管线/T018 环境线后续统一平衡（不设族门动作） |
| B1 w/h 工程带重估 | **带 [0.74,1.22] 维持 + 同源 bbox 实测为带判定口径（升格注记）**；候选新带 [0.60,1.22] 撤销 | 件① 槽级账：96 槽同源统一实测（High default 全几何 bbox，w = max(xExtent,zExtent)）全族 [0.801,1.209] 零越带——历史越带读数（nandina 0.62–0.67 / hibiscus 0.68 / rosa 1.25）均为开发期异构口径产物（设计 envelopeWidthRatio / 双包络合读 / 现实尺寸比），非真越带；nandina 测试锁放宽 [0.60,1.25] 防御性维持不追改 |
| B2 预算带按构型分带重估 | **维持 Mid 2500–5000 / Low 800–1600（密丛卡构型定义带）+ 少大卡构型越下界记档为结构性差分**（不立第二带） | 件① 证据：6 越下 = nandina Mid 598/Low 640（79 整叶卡少大卡构型）+ rosa Mid 2462（朵级小卡+复叶，−38=1.5% 微越）——两构型样本不足以立带（D40「单族执行经验不足以泛化」精神）；0 越上 + syringa 9282 为槽域上界带内 + nerium 槽高 2 槽超主窗维持 014.12 记档不回调；第三例少大卡成员出现时再评估分带 |
| B6 组合维度缺口 | **维持单维（记档）** | euonymus 金边×clipped + pittosporum blossom×variegata 超单维 preset 语义——preset 单选契约下组合爆炸无消费驱动；材质级变体（aurea/albo/variegata）与结构级变体（clipped/blossom）分轴正交是设计语义非缺陷 |
| B7 ASP2 名义公差 | **维持记档（几何契约变更未做）** | 014.10R 遗留：按卡实测宽参数化 ASP2 属几何契约变更（族门不硬磨）；最坏况 rho 单卡 92 出纵向半幅 7.5% + 瓣尖贴边 <0.6% 均记档在案——后续契约修订窗口统一处置 |

### A 线终态（证据回填完成）

| 承接项 | 裁定 | 依据 |
|---|---|---|
| A3 观花覆盖带重估 | **数字带正式退役 + 三层读法族级常轨升格** | 修复后八点（rosa 22.7 / 杜鹃 6.3 / 山茶 3.2 / 木槿 3.0 / 栀子 0.5 + 有效 cercis 2.8 / syringa 2.4 / nerium 1.9）跨两个数量级不成带；替代 = ①双帧净差主读数（花色轴信号窗 + 行带分离）②近帧朵级判读（A1/A2 协议）③crownBlossom 远读承载；rosa 4.7→22.7pp = 014.10R 功效终验 |
| A4 红轴帧底污染护栏 | **机制化实证通过，升格族级读数口径** | 五资产净花人口全集中冠带 y420-599、帧底文字带净差 \|≤8px\| 双帧相消（camellia 原始 maxBand 文字带 → 净差后冠带干净）——行带剖面分离法从「候选护栏」转「族级常轨」（coverage-gate-retest.mjs 工具化在档） |
| A5 M8 净差口径 | **cardsdiff warm/cool 为主读数维持（gardenia 口径族级确认）** | 白系资产 M8 净差受 foliage 侧高光残值漂移污染（014.10 记档）——白轴资产统一走双帧白轴差分 + 高亮低饱双阈（本族门 gardenia 重测口径） |
| A1 M14 判读协议 | **两轴谱终态（花可辨性 = 花色对比度 × 花径 px）** | 五数据点集齐：hibiscus 淡紫亮花端 / camellia 暗红低对比端（M14 红轴重测 3.2pp 冠带干净——修复后暗红端仍须近帧）/ cercis 亚像素端 / nerium 下端贴边 17px 盘级 / syringa 统计档 3m 帧——落 precedents/shrub.md 判读纪律节 |
| A2 超近帧协议 | **帧距 > near(1m) + 冠半径，判读距离按体量 × 花档双因子选档** | 三数据点：gardenia 1.3m 小丛 2m 成立 / syringa·nerium M14 冠半径 ~1.4m 2m 不可用（近剪面切穿条带化）/ nerium 执规不拍——协议执规族级确认 |
| A6 窄披针密度观感带 | **单数据点维持记档（不立分带）** | nerium materialPixels 0.70× 宽叶成员 + 拼图格 12「半透明透空感」复现——观感密度按叶形分带需多点（当前族内窄叶谱仅一员），后续窄叶成员出现再评估 |
| A7 crownBlossom 远读横谱 | **远读冠色行族级承载位确认（六色例）** | camellia #8f4a44 / cercis #9c5a72 / syringa #6d7a7f / nerium 红粉 / gardenia 白花键（已复验关闭）/ viburnum 白点带 41.4% + 46m 混植远株色彩轮廓身份保留实证——远近分层读法族级成立 |
| A8 M25 大灌木机位 | **M25 帧判读须单帧原尺寸（拼图缩略格下采样读向伪缺陷实证）** | viburnum M25 帧拼图内缩略判「灰白稀疏」vs 单帧原尺寸密实深绿饱满——拼图缩略判读不适用 M25 体量档；M8/M14/M25 三档机位谱 + 双因子选档纪律族级确认 |
| D1 观花花卡链横向 | **族级横谱确认（件③ 承证）** | 花色系带分立（红/粉/紫红五员 + 白/蓝紫/红粉补位——拼图混淆组全为设计语义）+ 卡序惯例八例 + 挂点七式 + 花型谱系十式 + 朵级真比例六例下端分级判据——T013 承接完成 |
| D2 绿篱/色块横照 | **两场景读向成立（族特有项 PASS）** | 绿篱屏连续绿墙（viburnum 5 株无断口密实遮蔽）+ 色块色彩层次（四资产交错色块读向）+ 修剪球排双路径（Stage slots 8 球阵 + place 5m high 密实球） |
