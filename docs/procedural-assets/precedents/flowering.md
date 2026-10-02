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
| 碧桃 persica | `asset_tree_persica` | 013.3 | `docs/research/persica-reference.md` | 重瓣花语言首例（花型谱系第三式：团簇/单生朵/重瓣朵）+ 花色谱淡红系第三系 + 先花后叶满壳型方法复制第二例（卡位语义两型各第二例——推广性闭环）；树皮第 18 语言第三变体；BroadleafShapeProfile 第十六实例化 |
| 梅花 mume | `asset_tree_mume` | 013.4 | `docs/research/mume-reference.md` | 单生朵卡谱系第二例（**腋生列布局第三式**）+ **zigzag 枝姿强表达首例**（花期裸枝直接可见 vs 国槐叶幕下弱表达）+ 花色谱白系回环第二点（谱系链第五点 17）；**树皮第 19 新语言**（灰绿平滑带零皮孔）；BroadleafShapeProfile 第十七实例化（**逐槽 heightDomain 扩展**——树高锚前置几何侧首例） |

## 花卡 SDF 谱系（观花器官语言）

- **花簇卡（满壳主视觉）** → yedoensis：方案 A 平移不变结构（横向坐标 `dot(position, normalize(cross(UP, normal)))` 重建——011.6 修复轮语言直接改写，uv.u 恒为逐卡相位序）+ 斜枝列梳 + 团链（团径 0.18–0.24、95% 存在断口）+ 蕾朵格 hash 子域渐变（蕾淡粉→开白，**非 v 分域**）+ 朵级五瓣场免 atan（z⁵ 复数幂 cos5θ）+ 瓣端下凹 + 蕊盘黄 + 花梗暗红近景弱表达。差分锚：vs koe 附加花卡（冠上外点缀、花卡入皮组 aBend 恒 0）= 满壳主视觉 + 花卡入卡组 aBend 契约实值两档快颤。
- **单生朵卡（花叶同放混布相）** → cerasifera：方案 A 平移不变结构复制 + 朵级语言改写——**单生朵点阵**（1 卡 = 1 朵稀 2 并生，行距/点距 ≈1 → 期望 1 朵/卡、93% 点有花〔缺席 = 花间见叶〕；vs yedoensis 斜枝列梳 + 团链 = 花密度结构低一档；视觉簇由相邻卡成群）+ **朵级五瓣波缘场直接驱动 alpha**（单生卡无「团级 alpha + 朵级色层」两层结构——影 pass SIMPLE 盘级同判）+ 瓣缘波状载波 cos25θ（每瓣 5 波、门控于瓣身——vs yedoensis 瓣端下凹缺口）+ 蕾深粉→开白粉（hash 子域）+ 蕊盘 + 花梗暗红。**朵径比记档**：真比例尺 0.15–0.19 → 卡填充 ≈2% M25 带结构性不可达 → 绘制尺寸 = 满卡 billboard 放大（瓣展 ≈0.6–0.7 卡宽——工程设定，与 yedoensis「真簇 2× 映射」同为卡抽象非逐 cm 复刻）。
- **重瓣朵卡（满壳主视觉·先花后叶）** → persica（花型谱系第三式）：方案 A 平移不变结构复制 + 朵级**三层结构**首例——**外轮五瓣场（cos5θ 复数幂族内共用）+ 内轮瓣化填充层（心部密集短瓣域——双问「心部被瓣填充蕊不可见」直接证据，蕊不建模）+ 皱波缘载波 cos25θ（cerasifera 波缘参数域变体）+ 中心深化色渐变（蕾深粉→开淡红玫瑰粉）**；瓣数 10–30+ 不逐瓣建模（SDF 统计表达 = 外轮 5 + 内轮密集层——中距重瓣判据 = 瓣层密度感/心部不透空，vs 单瓣轻薄感）；**贴枝几无梗布局**（FRPS「花梗极短或几无梗」——花沿一年生枝列贴生：贴枝竖卡，宽轴 = 所属簇切向水平投影、法线水平朝外——vs cerasifera 点阵悬垂）；花色锚淡红 #f0ccd8（R−G 36——花色谱第三系，谱系链白 8/紫红 20/淡红 36 三系互斥）。GLSL 成本 ≈ cerasifera 朵级 +1 内轮场（成本记账对账归 3b——12 变体 48 帧真实编译冒烟）。
- **单生朵卡·腋生列（满壳主视觉·先花后叶——布局第三式）** → mume（单生朵卡谱系第二例）：cerasifera 朵级语言复制（1 卡 = 1 朵稀同芽 2）+ **布局第三式腋生节位列**（挂点语义 = 末级 zigzag 枝节位——L5 三节位拓扑 1134 簇位 vs cerasifera 冠面点阵悬垂 / persica 贴枝竖卡——三式布局横照面齐）；朵级 SDF = **单瓣 5 圆瓣平开碟形**（瓣端圆、无波缘无下凹——vs cerasifera 波缘 / persica 重瓣三层）+ 蕊心淡黄（单瓣蕊外露——vs persica 蕊不建模）+ 萼紫红褐 × 白瓣 + 蕾粉端→开白淡粉（**三个近景弱表达位均为亚像素级**：像素 0.002–0.04% @4m——2–2.5cm 朵径物理分辨率极限，SDF 域存在性归材质测试锁定、非逐 cm 可见性承诺）；花色锚白-淡粉 #f2e1e5（R−G 17——白系回环第二点，谱系链 8/20/36/17 四系第五点）。**zigzag 枝姿与花卡同帧身份**（裸枝态折角中距可辨——枝姿语言见 broadleaf.md）。
- （后续观花成员在此加行：花型谱系 / 花序结构 / 花色域锚——方法复制 + 各自 Spec 差异）

## 花季相 / 双卡机制谱系

- **花先叶双卡 = 几何侧按卡分源** → yedoensis 首例：build 消费 `params.preset` → default = 花壳卡人口（花簇卡近满布 + 零星叶 0–5% + 裸枝 10–15%）/ foliage = 绿叶满冠；骨架/干/密度场同 rng 流共享（preset 只进消费后映射——rng 恒等可断言）。池键/源缓存 preset 段原生支持（树类 shapeFamily 声明 → `sourceKeyOf(assetId, slot, preset)`）；**结构级变体资产须声明 meta `presetSplitsGeometry: true`**（ProceduralSourceCache sharedKey 逐卡分行——否则 adoptSharedResource 按 D44 #3 剥卡段共享几何致错配；色不变几何树〔13 阔叶〕不受影响，D44 #3 语义零回退）。远景 canopy = 共享冠代理几何 + `BROADLEAF_CANOPY_CROWN_PRESETS` 冠色覆写行（花相/叶相各一色——「冠变干不变」推广）；干皮两卡同渲。
- **花叶同放双卡（语义镜像翻转首例）** → cerasifera：default = 紫叶长季满冠主视觉（彩叶 identity——零花卡）+ blossom = 花季花叶同放混布（花卡 ~55% + 幼叶卡 ~40% 嫩宝石红端——**preset 键控叶色端**）；epic 待裁决位 4「花叶同放类」首例落地。机制全套复制（build preset 消费 / presetSplitsGeometry / rng 恒等 / CROWN_PRESETS **双卡两行**冠色覆写——紫红 0x6f2637 + 粉白 0xf3dfe6）；远景 canopy 快颤两档取**叶档**（vs yedoensis 取花档——default 卡零花卡的镜像转录）。
- **先花后叶型复制第二例** → persica：yedoensis 型直接复制（default = 花期淡红重瓣满壳 / foliage = 花后绿叶，命名 `default`+`foliage` 同 yedoensis）——卡位语义两型（先花后叶 / 花叶同放镜像）**各第二例，推广性闭环**（Spec 先花后叶四路承重〔FRPS/NC State/中文维基/双问照片〕定卡）；满壳密度上探一档：裸枝配比 0.95/0.025/0.025 + 壳带地板 0.98（裸枝 0–5%——比 yedoensis 10–15% 更满，Spec「fully shell-like」承重）；远景 canopy 快颤取**花档**（yedoensis 同向——default 花卡快颤 / foliage 叶卡常档）。
- **先花后叶型复制第三例** → mume：机制全套直接复制第三例（`default`+`foliage` 同 id 命名 / presetSplitsGeometry / rng 恒等 69690 / CROWN_PRESETS 双卡两行 0xf2e1e5 + 0x649a4c——`MUME_PRESET_COLOR_ANCHORS` import 三处同源）；满壳带 = yedoensis/persica 壳带地板 0.98 带（裸枝实测 10.6% ⊂ 10–15% 读向带——yedoensis 档）；**树高锚一次锚准零校准轮**（材质锚 5.5 预定 + 几何侧逐槽 heightDomain 承载——涌现 5.4798/5.4530 偏差 −0.37%/−0.85% ⊂ ±2%；**树高域前置几何侧扩展字段** `MumeShapeProfile.heightDomain: [min, span]`——persica 事后校准轮（−10.8%）的前置化改写，proxy 接入行经 as 收窄消费〔conifer cast 先例同型〕）；远景 canopy 快颤取花档。
- 卡位语义：`default` = 花期主视觉（花先叶类）或叶绿/彩叶主视觉（花叶同放类——按各自 Spec 花期证据定，epic 待裁决位 4）；第二卡 = 叶绿/花季卡，命名沿 T024 小写语义惯例（yedoensis = `foliage` / cerasifera = `blossom`——两型已各有实例；persica 沿 `foliage`——先花后叶型两例同 id）。

## 花账目法（零 rng 确定性 · koe 账目法双卡推广）

- 卡人口消费后映射 → yedoensis：骨架/簇位/候选生成与通透 roll 全程不读 preset；preset 差异全落「确定性散列角色配比 + 尺寸域 u 值键控改写 + 壳带地板阈值比较」⇒ 同槽双卡 × 三档六组合 rng 消费逐位恒等（测试锁——花木族首证口径）。
- 果/花建否三判据（属相内显著性 / 生长季主语境覆盖 / 家族独有性）先例对照：ligustrum 花时窗错位不做 / bischofia 幼果低量级不做 → yedoensis 花建账（花期即身份季）+ 果不做（三判据全否——黑核果 0.7–1 cm 信号弱 + 果期 5 月时窗错位 + 无独有性）。
- **花叶同放账目（中档混布）** → cerasifera：花建账但密度档低于 yedoensis（花卡 ~50–60% 冠壳位 + 幼叶混布——「花覆绿叶间」读向 vs 满壳；独有性 = 花叶同放混布相库内独有 + 蕾深粉开白粉双层）；果不做（紫红果 on 紫红叶同色系对比弱 + 7–8 月短窗 vs 长季主视觉 + 紫叶已为身份信号——**果量两页张力记档不承重**〔NC State 种页 little/no vs 品种页 prolifically〕）。
- **满壳最高档账目** → persica：花建账满壳最高档（①显著性中强——淡红重瓣满壳公园早春标志〔Bean's「some of the loveliest of all trees」〕②主语境覆盖——先花后叶型 default 卡即身份卡③库内独有——重瓣朵语言 + 淡红谱第三系 + 贴枝单生三重无先例）；裸枝 0–5% 比 yedoensis 更满一档（壳带地板 0.98）；果不做三判据（毛桃果实用品种语境果相域外 + 观赏型蕊瓣化低育〔Bean's often bear fruit vs 低育张力并记〕+ 8–9 月时窗错位 vs 3–4 月花季 + 核果读向 ligustrum/cerasifera 同类不建模先例）。
- **满壳账目 + 果不做第三例** → mume：花建账满壳（①显著性中强——冬末早春满树白花公园标志〔FRPS 三千年栽培〕②主语境覆盖——default 即身份卡③库内独有——最早轴 1–3 月 + zigzag 裸枝花相 + 白系单生朵三重无先例）；密度档 = 满壳（双问 85–90%——yedoensis/persica 同带起步直中零校准）；果不做三判据（观赏型果量无量化源 Inferred + 果期 5–6 月 vs 花期 1–3 月时窗错位 + 核果读向 cerasifera/persica 同判先例第三例）。

## 观花验收口径（D30 增量 + 语言首证三件）

- **M25 白覆盖像素量化** → yedoensis 首例：主口径 = 花像素/树剪影，三分账目（花/绿/裸枝）对账 Spec 三带；工具 = crownband-white（conifer-crownband 派生 + 观花白判据扩展：同机位空场帧 + 深度 ≥10 + 蓝移支）；目标带记 profile（`YEDOENSIS_M25_WHITE_COVERAGE_BAND` = [0.75, 0.90]）。
- **双卡骨架一致性并排帧** → yedoensis 首例：同 seed 同骨架只差卡人口与材质——Stage mountCards（A default / B foliage 并排）+ 目视/量化双证（包络重合 >90% + 皮组逐位相等断言）。
- **M25 双带量化（彩叶扩展）** → cerasifera：default 卡 = 紫红带覆盖（带 [0.75,0.90]，实测 78.2%）+ blossom 卡 = 花覆盖（带 [0.40,0.60]，实测 41.7%——混布相三分账：花/嫩叶红/枝）；工具 = crownband-cerasifera（crownband-white 紫红带扩展：判据 r−g≥6 亮支对称口径〔严口径 r−g≥10 = 72.4% 并记 README——主代理裁定采对称口径〕+ 本环境 day 地面蓝灰系蓝簇双剔除 + 冠带窗干柱不入分母〔Spec 花叶比为分支级口径〕）。
- 语言首证三件：语言定义（SDF 结构记档）/ 中距可辨（簇粒度团链 + 色 带 + 参差冠缘，非均质板）/ 差异化位（vs 附加花卡点缀 + vs 绿冠谱）。
- 校准先例：冠顶针孔梯度双问判读（顶/中下透过率倍差）+ 领导枝突出感——量化代理目标由任务书设，Spec 带为准；护栏一轮封顶不硬磨（yedoensis 轮 1 = shellSurvivalFloor 0.95→0.98 + crownCenterRatio 下移 + leaderLengthRatio 0.46→0.42 + canopyDensity 0.90 补偿）。
- **M25 淡红带量化（花色谱扩展）+ 近帧仲裁先例** → persica：default 淡红带 [0.75,0.90] 实测 **85.2%** + foliage 绿 83.9% 信息读数（沿 013.1 foliage 先例不设硬带）；工具 = crownband-persica（cerasifera 淡红改写：**稀疏花壳修正**——蓝剔限暗族 + 蓝移亮支救援 r−g≥−10/mean>100〔花缘天混像素归花，首轮双剔除直用 71.6% 假值〕+ 皮面暖红族归 pink 记档）。**判读距离纪律**：14m 帧叶形判读「圆钝」为距离分辨衰减误读——双身份读向（重瓣朵级/披针叶形）**须 4–5m 近帧仲裁**（near-frames.mjs 先例：近帧披针 3:1–4:1 成立 + 重瓣外大内密双层成立）；M25 判读者弱信号（裸枝区/冠幅比目测）与像素量化/几何账目冲突时以像素为准（孤证多帧仲裁纪律实例）。校准轮 1 = slot-2/3 crownWidthRatio 收冠（8 槽 w/h 全带 1.0–1.2 维持——yedoensis「全带维持」先例复制）+ 3b 树高锚同步轮（预定 5.5 → 实测 4.9052，探针实测驱动参数回调正常回路）。
- **M25 白系第二点 + 亚像素弱表达位判读 + 放大仲裁** → mume：default 白覆盖 **84.8%** ∈ [0.75,0.90]（crownband-white 口径直接复用——yedoensis 88.0 同带第二实测点；**白系判据族级注意项：勿引入单轴绿剔**——白-淡粉小卡 × 绿蓝天〔天色 g−r 本身 +14〕亚像素混色会被整片剔出致 99.5% 假值，绿判据恒双轴 g>r+8 && g>bl+8）；**近景弱表达位亚像素判读纪律**：朵级子域色（蕊/萼/蕾端）在 4m 机位像素占比 0.002–0.04% = 物理分辨率极限——像素量化为终判、视觉判读「可辨」为乐观读不采（3c 预验 vs Step 4 仲裁分歧实例）；**矩形感孤证放大仲裁**：整帧判读报「方片感」经 3× 原生放大裁切推翻（有机圆小花 + 边缘干净）——孤证须放大级仲裁先例（T011.6 缺陷类排除方法）；绿小枝透现 4.6% = 第 19 皮语言小枝绿身份读数位（yedoensis 1.1% 对照）。

## 已知边界 / 缺口（族门承接）

- 散布路径（ScatterChunkManager）provideSource 不携 preset → 散布实例恒 default 卡（观花背景主用例无碍，卡间季相一致反而成立）——T013 族门评估。
- 冠基 2.2m 工程占位 + profile 无材质联动通道——契约缺口清单（013.1 记档）。
- blossom 冠带枝位 33.6% 偏高读向（单生花小卡 0.10–0.16m + 无壳带地板的设计性通透）——花覆盖带内非阻塞，族门横向混植观感复核项（013.2 Step 4 判读：中距卡片语言达标无碎片感，嫩叶可见度偏弱为设计读向）。
