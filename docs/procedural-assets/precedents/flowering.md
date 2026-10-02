# Flowering 先例索引（观花语言方法轴 · 跨族）

> 定位（D36 第 8 条同构）：**方法摘要 + 导航**——既非纯导航、也非事实源；数值与细节仍回原任务书 / 原 Reference Spec。
> 边界：本索引 = **观花语言方法轴**（花器官卡语言 / 花季相双卡机制 / 花账目 / 观花验收口径），跨族共享——乔木花木（T013）为其首建族；灌木观花（T014）与草本花卡（T015，如鸢尾）消费同轴方法时在此加行。骨架/冠形/树皮/风动等树体语言归各族索引（broadleaf / conifer / 后续灌木草本族索引），不入本文件。
> 维护：每资产完成时同步（workflow §6——至少一条资产入口，新先例补项，不灌水）。
> 首建：T013.1 东京樱花（2026-10-01，真实消费者触发——D20.3 同构；epic = `tasks/013-flowering-trees.md`）。

## 资产总表

| 资产 | 入口 | 任务书 | Spec | 身份一句话 |
|---|---|---|---|---|
| 东京樱花 yedoensis | `asset_tree_yedoensis` | 013.1 | `docs/research/yedoensis-reference.md` | 观花语言首证：花先叶双卡几何分源 + 花簇卡满壳 SDF + 树皮第 18 语言；BroadleafShapeProfile 第十四实例化（Family 复用裁定首例） |
| 紫叶李 cerasifera | `asset_tree_cerasifera` | 013.2 | `docs/research/cerasifera-reference.md` | 花卡语言首个复制消费者 + 彩叶 identity 首例（canopy 第三色相紫红——库内首个非绿叶卡色链）；花叶同放双卡语义翻转首例；BroadleafShapeProfile 第十五实例化 |

## 花卡 SDF 谱系（观花器官语言）

- **花簇卡（满壳主视觉）** → yedoensis：方案 A 平移不变结构（横向坐标 `dot(position, normalize(cross(UP, normal)))` 重建——011.6 修复轮语言直接改写，uv.u 恒为逐卡相位序）+ 斜枝列梳 + 团链（团径 0.18–0.24、95% 存在断口）+ 蕾朵格 hash 子域渐变（蕾淡粉→开白，**非 v 分域**）+ 朵级五瓣场免 atan（z⁵ 复数幂 cos5θ）+ 瓣端下凹 + 蕊盘黄 + 花梗暗红近景弱表达。差分锚：vs koe 附加花卡（冠上外点缀、花卡入皮组 aBend 恒 0）= 满壳主视觉 + 花卡入卡组 aBend 契约实值两档快颤。
- **单生朵卡（花叶同放混布相）** → cerasifera：方案 A 平移不变结构复制 + 朵级语言改写——**单生朵点阵**（1 卡 = 1 朵稀 2 并生，行距/点距 ≈1 → 期望 1 朵/卡、93% 点有花〔缺席 = 花间见叶〕；vs yedoensis 斜枝列梳 + 团链 = 花密度结构低一档；视觉簇由相邻卡成群）+ **朵级五瓣波缘场直接驱动 alpha**（单生卡无「团级 alpha + 朵级色层」两层结构——影 pass SIMPLE 盘级同判）+ 瓣缘波状载波 cos25θ（每瓣 5 波、门控于瓣身——vs yedoensis 瓣端下凹缺口）+ 蕾深粉→开白粉（hash 子域）+ 蕊盘 + 花梗暗红。**朵径比记档**：真比例尺 0.15–0.19 → 卡填充 ≈2% M25 带结构性不可达 → 绘制尺寸 = 满卡 billboard 放大（瓣展 ≈0.6–0.7 卡宽——工程设定，与 yedoensis「真簇 2× 映射」同为卡抽象非逐 cm 复刻）。
- （后续观花成员在此加行：花型谱系 / 花序结构 / 花色域锚——方法复制 + 各自 Spec 差异）

## 花季相 / 双卡机制谱系

- **花先叶双卡 = 几何侧按卡分源** → yedoensis 首例：build 消费 `params.preset` → default = 花壳卡人口（花簇卡近满布 + 零星叶 0–5% + 裸枝 10–15%）/ foliage = 绿叶满冠；骨架/干/密度场同 rng 流共享（preset 只进消费后映射——rng 恒等可断言）。池键/源缓存 preset 段原生支持（树类 shapeFamily 声明 → `sourceKeyOf(assetId, slot, preset)`）；**结构级变体资产须声明 meta `presetSplitsGeometry: true`**（ProceduralSourceCache sharedKey 逐卡分行——否则 adoptSharedResource 按 D44 #3 剥卡段共享几何致错配；色不变几何树〔13 阔叶〕不受影响，D44 #3 语义零回退）。远景 canopy = 共享冠代理几何 + `BROADLEAF_CANOPY_CROWN_PRESETS` 冠色覆写行（花相/叶相各一色——「冠变干不变」推广）；干皮两卡同渲。
- **花叶同放双卡（语义镜像翻转首例）** → cerasifera：default = 紫叶长季满冠主视觉（彩叶 identity——零花卡）+ blossom = 花季花叶同放混布（花卡 ~55% + 幼叶卡 ~40% 嫩宝石红端——**preset 键控叶色端**）；epic 待裁决位 4「花叶同放类」首例落地。机制全套复制（build preset 消费 / presetSplitsGeometry / rng 恒等 / CROWN_PRESETS **双卡两行**冠色覆写——紫红 0x6f2637 + 粉白 0xf3dfe6）；远景 canopy 快颤两档取**叶档**（vs yedoensis 取花档——default 卡零花卡的镜像转录）。
- 卡位语义：`default` = 花期主视觉（花先叶类）或叶绿/彩叶主视觉（花叶同放类——按各自 Spec 花期证据定，epic 待裁决位 4）；第二卡 = 叶绿/花季卡，命名沿 T024 小写语义惯例（yedoensis = `foliage` / cerasifera = `blossom`——两型已各有实例）。

## 花账目法（零 rng 确定性 · koe 账目法双卡推广）

- 卡人口消费后映射 → yedoensis：骨架/簇位/候选生成与通透 roll 全程不读 preset；preset 差异全落「确定性散列角色配比 + 尺寸域 u 值键控改写 + 壳带地板阈值比较」⇒ 同槽双卡 × 三档六组合 rng 消费逐位恒等（测试锁——花木族首证口径）。
- 果/花建否三判据（属相内显著性 / 生长季主语境覆盖 / 家族独有性）先例对照：ligustrum 花时窗错位不做 / bischofia 幼果低量级不做 → yedoensis 花建账（花期即身份季）+ 果不做（三判据全否——黑核果 0.7–1 cm 信号弱 + 果期 5 月时窗错位 + 无独有性）。
- **花叶同放账目（中档混布）** → cerasifera：花建账但密度档低于 yedoensis（花卡 ~50–60% 冠壳位 + 幼叶混布——「花覆绿叶间」读向 vs 满壳；独有性 = 花叶同放混布相库内独有 + 蕾深粉开白粉双层）；果不做（紫红果 on 紫红叶同色系对比弱 + 7–8 月短窗 vs 长季主视觉 + 紫叶已为身份信号——**果量两页张力记档不承重**〔NC State 种页 little/no vs 品种页 prolifically〕）。

## 观花验收口径（D30 增量 + 语言首证三件）

- **M25 白覆盖像素量化** → yedoensis 首例：主口径 = 花像素/树剪影，三分账目（花/绿/裸枝）对账 Spec 三带；工具 = crownband-white（conifer-crownband 派生 + 观花白判据扩展：同机位空场帧 + 深度 ≥10 + 蓝移支）；目标带记 profile（`YEDOENSIS_M25_WHITE_COVERAGE_BAND` = [0.75, 0.90]）。
- **双卡骨架一致性并排帧** → yedoensis 首例：同 seed 同骨架只差卡人口与材质——Stage mountCards（A default / B foliage 并排）+ 目视/量化双证（包络重合 >90% + 皮组逐位相等断言）。
- **M25 双带量化（彩叶扩展）** → cerasifera：default 卡 = 紫红带覆盖（带 [0.75,0.90]，实测 78.2%）+ blossom 卡 = 花覆盖（带 [0.40,0.60]，实测 41.7%——混布相三分账：花/嫩叶红/枝）；工具 = crownband-cerasifera（crownband-white 紫红带扩展：判据 r−g≥6 亮支对称口径〔严口径 r−g≥10 = 72.4% 并记 README——主代理裁定采对称口径〕+ 本环境 day 地面蓝灰系蓝簇双剔除 + 冠带窗干柱不入分母〔Spec 花叶比为分支级口径〕）。
- 语言首证三件：语言定义（SDF 结构记档）/ 中距可辨（簇粒度团链 + 色 带 + 参差冠缘，非均质板）/ 差异化位（vs 附加花卡点缀 + vs 绿冠谱）。
- 校准先例：冠顶针孔梯度双问判读（顶/中下透过率倍差）+ 领导枝突出感——量化代理目标由任务书设，Spec 带为准；护栏一轮封顶不硬磨（yedoensis 轮 1 = shellSurvivalFloor 0.95→0.98 + crownCenterRatio 下移 + leaderLengthRatio 0.46→0.42 + canopyDensity 0.90 补偿）。

## 已知边界 / 缺口（族门承接）

- 散布路径（ScatterChunkManager）provideSource 不携 preset → 散布实例恒 default 卡（观花背景主用例无碍，卡间季相一致反而成立）——T013 族门评估。
- 冠基 2.2m 工程占位 + profile 无材质联动通道——契约缺口清单（013.1 记档）。
- blossom 冠带枝位 33.6% 偏高读向（单生花小卡 0.10–0.16m + 无壳带地板的设计性通透）——花覆盖带内非阻塞，族门横向混植观感复核项（013.2 Step 4 判读：中距卡片语言达标无碎片感，嫩叶可见度偏弱为设计读向）。
