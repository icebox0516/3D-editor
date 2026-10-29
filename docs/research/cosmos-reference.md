# Cosmos 秋英（波斯菊）Reference Spec

Spec Version: 1.0
Domain: plant（herb 族第九成员——家族共性 fan+葶构件方法论 / 双卡机制 / 契约工程面 / 头状双域卡几何结构〔coreopsis 第十七式〕引用族级 Baseline 与八先例 Spec，不进本文件；同科差分提取见消费摘要 6/13 与 §4 对位记档）
Asset: cosmos（id `asset_herb_cosmos`）
选型学名: 秋英 *Cosmos bipinnatus* Cav.（菊科 Asteraceae 秋英属；FRPS 正名「秋英」，异名「大波斯菊（植物学大辞典）/波斯菊（华北习见观赏植物）」；英文 garden cosmos / Mexican aster）
调研日期: 2026-10-28
Spec Version 锚定: @1.0（任务书执行快照锚定此字段；开工前确认与本字段一致）

## 消费摘要（Step 1–4 默认只读本节；主代理终审抽样框）

1. **身份**：秋英 *Cosmos bipinnatus* Cavanilles, Icon. 1: 10, t. 14. 1791（FOC 属检索表位种 1；FRPS 75: 368, 1979，图版 62:1-3）；一年生草本（FRPS「一年生或多年生」中国归化语境口径 vs NCS/FNA Annual 主档——一年生主档，C1 关联）；原产墨西哥-美国西南（FOC/FNA），「Widely introduced in China ... escaped and naturalized widely in warm climates almost worldwide」（FOC），云南四川西部大面积归化、海拔至 2700m（FRPS）。【Verified，1/2/3/4】
2. **种界（防「波斯菊」混入 + 与 coreopsis 金黄轴撞位差分）**：检索表级判据链——vs 黄秋英/硫华菊 *C. sulphureus*：FOC key 直句「**Ray floret lamina pink, purple, purplish, rose-pink, violet, or white → 1. C. bipinnatus** ／ **yellow to red-orange → 2. C. sulphureus**」（舌色主判据）+ 三差分：①末回裂片宽 **≤1.5mm 丝状**（bipinnatus）vs **2–5mm 较宽**（sulphureus）——任务书「sulphureus 一回羽裂?」修正：二者均多回羽裂，差分在裂片宽度非级数（FRPS：裂片线形/丝状线形 vs 裂片较宽披针形-椭圆形）；②叶柄近无至 1cm vs 明显叶柄 1–7cm；③瘦果 7–16mm 无毛 vs 15–30mm 被粗毛、喙纤弱。**撞位警示**：sulphureus 金黄-橙舌与 coreopsis lanceolata 金黄轴近位（族内差分记档——本资产 bipinnatus 粉紫-白主档不撞金黄轴，黄舌秋英才撞）。**混称域**：FRPS 正名「秋英」；「波斯菊/大波斯菊」为 FRPS 异名记名（中文泛称主档即本种）；iplant 俗名列另收「**格桑花**、扫地梅」——格桑花为藏语多源泛称（多物种指向的通名），收名录记档不构成换种压力（C9）。【Verified，1/2/5】
3. **株型（一年生自播丛生机制族内第八型候选）**：一年生直根草本——根「纺锤状，多须根，或近茎基部生不定根」（FRPS，无根茎/宿根直句）；自播成丛：FRPS「路旁、田埂、溪岸常自生」+ NCS「The plants will readily reseed」+ FNA「seeded along roadsides by some highway departments」；**株高三口径**：FRPS 1–2m（中国归化语境）／FOC/FNA 30–200cm／NCS 2–4 ft（0.6–1.2m）+ 照片实读 1–1.5m——**工程带 0.6–1.2m 主档（NCS+照片主流）、归化语境上限 1.5–2m**（C1 并列）；**丛径展幅 NCS Width 2–3 ft（0.6–0.9m）**；**倒伏/披散性**：NCS「Taller varieties may need staking if subjected to high winds and frequent storms」+ 照片披散倾读向（S1/S4）——高茎披散语义直句级在案。【Verified，1/2/3/4/S1/S4】
4. **分枝性（branchCount 大值档承重）**：FOC 属级「Stems usually 1, erect or ascending, **branched distally or ± throughout**」（上部或近全体分枝）+「Synflorescence of solitary capitula **or corymbose**」（单生头序或伞房状）——多分枝伞房状头序志书直句级在案；照片实读：**主茎 3–5 从基 + 上半部稀分枝、每枝端一头、每株 6–8 头**（S1 双读）；NCS「Unbranched along the erect to ascending stem」句与照片/FOC 张力（C2：NCS 句义指主茎近轴段不分枝而多 stalks 从基，工程按「多茎从基 + 上部分枝、每枝一头」主档）。**茎生体判定输入**：FOC 属级「**Leaves mostly cauline**」+ S1 双读「叶沿茎分布、非基生莲座」——**基生叶簇无（fanCount 0 谱位）**，茎管 = 株型骨架（scapeClosesAtAlt 例外行候选输入）。茎：无毛或稍被柔毛（FRPS）；绿或红/酒红色、平滑（NCS）。【Verified（除每株头数/主茎数为 Inferred 照片读），2/3/4/S1】
5. **叶（族内裂叶首例——最高承重）**：**二回羽状全裂**——FRPS「二次羽状深裂，裂片**线形或丝状线形**」+ FOC/FNA「blades 6–11 cm, **ultimate lobes to 1.5 mm wide**, margin entire, apex acute」——整叶 6–11cm × 末回裂片宽至 1.5mm（丝状细度定量锚）；园艺带 NCS「Pinnatisect / Compound (Pinnately, Bipinnately, Palmately)」+「Leaf Length: 3-6 inches, Leaf Width: 1-3 inches」（7.6–15.2 × 2.5–7.6cm——**整叶轮廓横幅口径**，含轮廓非裂片）；**整叶轮廓三角-卵形**（S3 照片双读 broadly triangular-ovate）；**对生叶序**（FOC 属级 opposite + NCS + S3 双问一致）；叶柄 0–1cm（FOC 近无柄或至 1cm）；叶色无志书直句（照片 medium-green 读向，Inferred）；**茎上部叶简化序列无文字直句**（Unknown——照片读向「上部枝近花处叶少/裸」Inferred，工程保守可全茎同型羽裂）；叶面无毛（FOC glabrous/NCS no hairs）。**aspect 双轴输入**：整叶轮廓比 ≈1–4 宽带（6–11 ÷ 2.5–7.6）× 裂片丝状细度轴（≤1.5mm）——族内 aspect 语义重构承重。【Verified（除注明项），1/2/4/S3】
6. **头状花序结构账目（同科 coreopsis 第十七式第二消费者——对位记档）**：**头状花序单生枝端**（FRPS「头状花序单生」+ FOC「Capitula solitary」+ 照片每枝一头双读）；**花径三口径**：FRPS/FOC 均 **3–6cm**（连舌状花）／NCS「2-4-inch saucer-shaped」(5–10cm) + 泛列 1–3 in——志书主档 3–6cm、园艺大花系 5–10 记变幅带（C4 并列；任务书 5–8cm 预期按大花系园艺带上端记档，工程主档建议 3–6、典型 4–5）；**花序梗长** FRPS 6–18cm / FOC 10–20cm（C3 并列）；花序梗先端增粗：三志书均无直句（**Unknown**，不阻塞）；**舌状花一轮常 8 枚**——无志书直句（FOC/FNA 种文未给 ray 数），NCS「**7 - 20 petals/rays**」园艺带 + **照片 4 帧双问全部读 8**（S1/S2/S4 承重帧 + c10 快筛帧）——主档 8（照片承重 + 园艺带 7 下限旁证；7–20 记园艺/品种域变幅）；舌片形 **椭圆状倒卵形至倒披针形**（FRPS 椭圆状倒卵形 + FOC obovate to oblanceolate）、**长 FRPS 2–3cm／FOC 15–50mm**（C5 并列）、**宽 1.2–1.8cm**（FRPS 独有直句）、**先端平截 + 3–5 钝齿**（FRPS「具 3-5 钝齿」+ FOC「apices ± truncate, dentate」+ 照片 notched/toothed 读向）；**vs coreopsis 差分**：coreopsis 楔形 cuneate（最宽中部以上）+ conspicuously notched 缺刻 vs cosmos 椭圆状倒卵宽端 + 平截钝齿（3–5）——形状语言差分点（同判承接面：舌数 8 同判 ✅／花径同量级（cosmos 3–6 vs coreopsis 4–6）／总苞 (5–)8 片 2 层 vs coreopsis 属级 ca. 8 片 2-seriate 同构 ✅）；**盘心管状花黄色**（FRPS「管状花黄色」+ FOC 属级「Disk corollas **yellow or orange**」+ 照片金黄实读）——黄主档-橙端谱位；管状花花冠长 FRPS 6–8mm / FOC 5–7mm（C6 并列）；盘心数量无直句（Unknown 不阻塞；coreopsis sect. 带 30–150+ 可旁证量级，属间不直引）；**总苞片 (5–)8 片、± 2 层**（FOC 属级）+ FRPS「外层披针形或线状披针形，近革质、淡绿色并具深紫色条纹，长 10–15 毫米；内层椭圆状卵形，膜质」——两层账目闭合（外革质带紫纹 + 内膜质差分描述）；副萼苞 FOC「spreading, linear to lanceolate, 6–13 mm, apices acuminate」。**蕾-开 posHash 门沿承判定输入**：粉紫 population 多头并存观感 S4/S2 在案。【Verified（除注明项），1/2/4/S1/S2/S4】
7. **花色（粉白秋花色轴第九位）**：**舌状花粉紫-玫红主档 + 白端 population 混生**——FRPS「紫红色、粉红色或白色」+ FOC「white, pink, or purplish」+ NCS 花色列 **Pink / Purple/Lavender / White**（+ 品种域 maroon）+ 照片 population 实读（S2「white + rose-pink + violet-purple 同株群」/S4「紫粉/品红/淡粉紫/白 4 调混生」）——**population 谱 Verified；混生比例无权威数值（Unknown，工程端定）**；盘心黄双色（黄主档-橙端）；**舌片基部色差/紫红脉无直句（Unknown，不阻塞）**；无权威 RGB 级色值源（色名谱三源闭合，hex 工程端定）；品种域色变幅 FNA 直句「varying widely in stature and in coloration of **both ray and disc corollas**」（ray 与 disc 双色变）。【Verified（谱位）+ Unknown（混生比/基部脉），1/2/3/4/S2/S4】
8. **果与自播（消费距离判读）**：瘦果 FRPS「**黑紫色，长 8-12 毫米**，无毛，上端具**长喙**，有 **2-3 尖刺**」+ FOC/FNA「Cypselae **7-16 mm**, glabrous, papillose; pappi 0, or of **2-3 ascending to erect awns 1-3 mm**」——瘦果（含喙）8–16mm 级 + 芒 2–3 根 1–3mm：**单体远中景亚像素不可辨（果不建模判例链候选第二十五例）**；群体观感：秋末**褐色干枯残头宿存**（c10 快筛实读 dried spent heads with needle-like beaks + fresh blooms 并存）——残头观感进消费态；**舌状花不育**（FOC 属级「Ray florets neuter」——自播种子来自盘花，与 coreopsis 同判）；自播行为双直句（FRPS 常自生 + NCS readily reseed）→ 自播回归 Constraints 记档输入。【Verified（形态面）+ Inferred（消费距离），1/2/4,c10】
9. **花期果期窗口（秋花轴第二点）**：FRPS **花期 6–8 月、果期 9–10 月**；FOC Fl. **Jun–Aug**；FNA「Flowering **summer–fall**」；NCS Bloom Time **Spring/Summer/Fall**「bloom all season」；照片时点佐证：7/20（S1）/8/20（S4）/8/25（S3）/10/24（S2）/**11/03**（c10 秋末花+残头并存）——**主窗 6–8 月（志书双源）+ 园艺秋延至霜（10–11 月照片实证）**（C7 并列）；族内谱位：hosta 8–10 秋窗后**第二点秋花轴**、与 misc 芒草秋穗同窗、epic「秋花语义」承重。【Verified，1/2/3/4,S1-S4,c10】
10. **园林应用语境（.edu 承重）**：NCS Uses 直列 **Cottage / Cutting / Butterfly gardens + Borders / Mass plantings / Meadows / Naturalized areas / Containers / Pollinator gardens**——**mass/meadow/cottage/cut flower 四位 .edu 直句闭合**；切花直句「valued as showy, long-lasting cut flowers」；**deadheading**「Deadheading will promote further blooms」；**一年生冬枯管理**：NCS Annual + zones 2a–11b + 播种 65°F 土温/7–21 天发芽——冬枯拔除/翻耕无专门直句，按 Annual 霜杀语义 Inferred（无宿根冬枯相 Constraints 记档输入）；耐粗放：**Tolerates drought, heat, dry and poor soils** + deer resistant；倒伏管理 NCS staking 直句（见 3）。【Verified（应用面）+ Inferred（冬枯管理），4】
11. **品种域（域外记档——归族门变体线）**：NCS 品种列 'Antiquity'/'Candy Stripe' Mix/'Chocolate'/'Cosmic' Series/'Daydream'/'Early Wonder'/'Gazebo' Mix/'Picotee'/'Psyche' Mix/**'Purity'**(白花)/'Seashells' Mix(管状卷舌 3′)/**'Sensation'** Series(「Large flowers in shades of pink, red and white」)/'Sonata'(1–2′ 矮)/'Versailles' Series(切花大花)——任务书 'Versa' 不在 NCS 列（'Versailles' 在），疑为 PanAm Versa® 系或任务书缩写，并存记档（C8）；FNA var. *exaristatus*（无芒变体，栽培中 pappi 缺失）记档。域外不进消费主面。【Verified（NCS 列）+ Unknown（'Versa' 口径），4/3/7】
12. **科口径与族内谱位**：Asteraceae 菊科——**族内同科第二成员**（015.8 coreopsis 开科后第二位，科谱不新开）；头状花序二元结构形态语言**第十七式第二消费者**（舌轮场 + 盘心 + 总苞环单卡三域直接承接 + 色轴/株型差分——对位见 6）；**粉白秋花色轴第九位**人口（epic「花海语义·粉白秋花」选型承重）；**二回羽状全裂叶族内首例**（叶形谱新端）；**一年生自播丛生机制第八型候选**；染色体 2n = 24（FOC/FNA）。【Verified，1/2/3/4】
13. **风动形态基础（3b 输入现实面）**：1m 级细茎（Ø 数 mm）抬 3–6cm 大花头——高茎大花头摆幅读向（coreopsis ≤9mm 花径档的上探候选）；丝裂叶透空度高（≤1.5mm 裂片网格）——透射/摆幅读向 + 披散端语义（NCS staking 语境）；观感直句「lacy, thread-like leaves」「fine texture」（NCS）。摆幅工程值归任务书。【Verified（形态面），4,S1-S3】
14. **分布生境**：原产墨西哥-美国西南（FOC/FNA）；FNA 生境「Disturbed sites, roadsides; 0–1000 m」；中国：FRPS「栽培甚广，路旁、田埂、溪岸常自生；云南、四川西部大面积归化，海拔可达 2700 米」+ FOC「Widely introduced in China」。【Verified，1/2/3】

## Research Scope（本次差异面）

族内共性（fan 基生叶丛 + 花葶构件方法论、双卡机制、契约工程面、头状双域卡几何结构〔coreopsis 第十七式〕）引用族级 Baseline 与八先例 Spec 不重复调研；同科差分提取除外（头状器官几何锚位交叉对位记档，见消费摘要 6/13 与 §4 末）。本次差异面 = ①种口径与种界（bipinnatus vs sulphureus 检索表级直句链 +「波斯菊/格桑花」混称域 + 品种域界）②株型（一年生直根/自播丛生机制谱位 + 茎高域/茎径/直立-披散性 + 分枝性〔branchCount 大值承重〕+ 基部叶簇有无〔fanCount 谱位〕+ 丛径展幅）③叶（二回羽状全裂——整叶轮廓×裂片级数与形×aspect 双轴 + 对生叶序 + 茎上部叶简化 + 叶色域）④花序（单生枝端 + 花序梗长与先端增粗核实 + 花径域 + 舌状花数/长宽/先端形〔vs coreopsis 差分〕+ population 谱与混生比 + 盘心黄-橙谱位 + 总苞 2 层账目）⑤花色（粉紫-玫红主档 + 白端混生 + 盘心双色 + 舌基色差）⑥果（瘦果喙芒消费距离 + 自播 Constraints）⑦花期果期窗口（秋花轴谱位）⑧花海/秋播应用语境（.edu 四位 + deadheading + 一年生冬枯管理）⑨品种域。

## 1. 身份（种口径与种界）

- 学名：*Cosmos bipinnatus* Cavanilles, Icon. 1: 10, t. 14. 1791（FOC 种位 1；FNA Vol.21 种位 1）。【Value / Verified / 2,3】
- FRPS 卷册：中国植物志 75: 368, 1979，图版 62:1-3（iplant getfrps API 直拉全文：「秋英（广州常见经济植物）大波斯菊（植物学大辞典），波斯菊（华北习见观赏植物）」）。【Value / Verified / 1】
- FOC 卷册：Flora of China Vol.20-21 (Asteraceae) 属 206 Cosmos（efloras 官方站：属 taxon_id=108151 / bipinnatus 220003373 / sulphureus 242416319）。【Value / Verified / 2】
- FNA 卷册：Flora of North America Vol.21（efloras flora_id=1, taxon_id=220003373，与 FOC 同源文本 + 分布/注释补充）。【Value / Verified / 3】
- 属级结构直句（FOC 206 秋英属）：「Annuals, perennials, or subshrubs. **Stems usually 1, erect or ascending, branched distally or ± throughout**. Leaves **mostly cauline, opposite**, petiolate or sessile; blades usually pinnately 1-3-lobed or undivided... Synflorescence of solitary capitula or corymbose. Capitula radiate... calycular bracts (5-)8...; involucres hemispheric or subhemispheric, 3-15 mm in diam.; **phyllaries persistent, (5-)8, ± 2-seriate**... **Ray florets neuter**; corollas white to pink or purple, or yellow to red-orange. **Disk florets bisexual, fertile; corollas yellow or orange**... Achenes relatively slender, quadrangular-cylindric or -fusiform... **attenuate-beaked**, wingless...; **pappus of 2-4(-8) retrorsely barbed awns**, sometimes absent. x = 12」——**茎分枝 + 叶茎生对生 + 总苞 8 片 2 层 + 舌花不育 + 盘花黄-橙 + 瘦果具喙 + 冠毛芒刺**的属级承重。【Qualitative / Verified / 2】
- 中国分布口径：FOC「About 26 species...; two species (both introduced) in China」+「Widely introduced in China [native to Mexico and SW United States]」+「A favorite garden plant, this species has escaped and naturalized widely in warm climates almost worldwide」。【Qualitative / Verified / 2】
- 中文混称域：FRPS 正名「秋英」；异名记名「大波斯菊/波斯菊」——中文泛称主档即本种；iplant 俗名列另收「格桑花、扫地梅、波斯菊、大波斯菊」——格桑花为藏语泛称多源指向（多物种通名），收名录记档不构成换种压力（C9）。【Qualitative / Verified / 1,5】
- 英文泛称：garden cosmos（iNat preferred common name）/ Mexican aster（NCS 等园艺语境）。【Qualitative / Verified / 4,5】

### 种界检索表级直句链

vs **黄秋英/硫华菊 *C. sulphureus***（FOC 种位 2；FRPS 并列种「硫磺菊」）：
- FOC 属检索表直句（couplet 1）：「**Ray floret lamina pink, purple, purplish, rose-pink, violet, or white → 1. C. bipinnatus** ／ **Ray floret lamina yellow to red-orange → 2. C. sulphureus**」——舌色主判据。【Relative / Verified / 2】
- 裂片宽度差分：bipinnatus「ultimate lobes **to 1.5 mm wide**」vs sulphureus「ultimate lobes **2-5 mm wide**」——丝状细裂 vs 较宽裂片（任务书「sulphureus 一回羽裂?」修正：FRPS sulphureus「叶 2-3 次羽状深裂，裂片较宽（披针形至椭圆形）」——差分在裂片宽度非回数）。【Relative / Verified / 1,2】
- 叶柄差分：bipinnatus「petioles 0 or to 1 cm」vs sulphureus「petiole 1-7 cm」。【Relative / Verified / 2】
- 瘦果差分：bipinnatus「7-16 mm, glabrous, papillose」+ 芒 2-3 根 1-3mm ascending-erect vs sulphureus「15-30 mm, usually hispidulous」+ 芒 1-7mm widely divergent + FRPS「瘦果有粗毛，连喙长 18-25 毫米，喙纤弱」。【Relative / Verified / 1,2】
- 花期差分：bipinnatus Fl. Jun-Aug vs sulphureus Fl. Jun-Sep（FOC）/ FRPS 7-8 月。【Range / Verified / 1,2】
- 中国归化差分：bipinnatus 云南四川西部大面积归化海拔至 2700m vs sulphureus 云南西南、南部常见归化海拔 500-1500m（FRPS）；FOC sulphureus「Introduced in Beijing, Guangdong, and Yunnan」。【Qualitative / Verified / 1,2】
- **金黄轴撞位记档（族内）**：sulphureus 舌金黄-橘黄（FRPS）与 coreopsis lanceolata 金黄轴近位——本资产 bipinnatus 粉紫-白主档不撞；黄舌类（sulphureus）为族内潜在后续成员时再引种界链。【Qualitative / Verified / 1】

## 2. 株型

- 习性与株高（志书）：FRPS「一年生或多年生草本，**高 1-2 米**」（中国归化语境）；FOC/FNA「Plants **30-200 cm tall**」——全域覆盖园艺带。【Range / Verified / 1,2,3】
- 株高（园艺带）：NCS Height **2–4 ft（0.6–1.2m）**+「stalks that will get up to 4 feet tall」。【Range / Verified / 4】
- 工程带：**0.6–1.2m 主档（NCS+照片主流：S1/S3/S5 实读 1–1.2m、S4/墨西哥 1–1.5m）、归化语境上限 1.5–2m**（C1 并列）；照片读向与任务书 0.3–1.2m 预期上段一致。【Range / Inferred / 本 Spec 由三口径带内取】
- 丛径展幅：NCS Width **2–3 ft（0.6–0.9m）**+ Spacing 12 in–3 ft。【Range / Verified / 4】
- 习性 Habit：Annual；「Clumping」「Erect」（NCS）+ Rapid growth。【Qualitative / Verified / 4】
- 根系：FRPS「**纺锤状，多须根，或近茎基部生不定根**」——直根-须根系无根茎/宿根（一年生语义志书侧；C1 关联：FRPS「多年生」字样为归化语境宽容口径，园艺主档 Annual）。【Qualitative / Verified / 1】
- 分枝性：FOC 属级「Stems usually 1, erect or ascending, **branched distally or ± throughout**」+「capitula borne singly or **in corymbiform arrays**」；NCS「**Unbranched along the erect to ascending stem**」（张力记档 C2）；照片：**主茎 3–5 从基 + 上半部稀分枝、每枝端一头、每株 6–8 头**（S1 双读；S5 单株「branching in upper parts, flowers at branch tips」同向）——**多茎从基 + 上部分枝、每枝一头**主档。【Qualitative+Range / Verified（志书）+ Inferred（每株头数/主茎数照片读）/ 2,4,S1,S5】
- 基部叶簇：**无基生莲座**——FOC 属级「Leaves **mostly cauline**」+ S1 双读「叶沿茎分布（下部略密）、非基生 rosette」——fanCount 0 谱位判定输入（hyl 茎生体参考系）。【Qualitative / Verified / 2,S1】
- 茎表：FRPS「无毛或稍被柔毛」；NCS 茎色 green or red/burgundy、smooth。【Qualitative / Verified / 1,4】
- 倒伏/披散性：NCS「**Taller varieties may need staking if subjected to high winds and frequent storms**」+ 照片披散倾读向（S1「slight lean/arch」/S4「leaning/scattered outward」/S5「upright but slightly wavering」）——高茎披散端语义直句+实读双承。【Qualitative / Verified / 4,S1,S4,S5】
- 自播成丛：FRPS「路旁、田埂、溪岸**常自生**」+ NCS「**readily reseed**」+ FNA「seeded along roadsides by some highway departments」——一年生自播丛生机制第八型候选直句链。【Qualitative / Verified / 1,3,4】

## 3. 叶（族内裂叶首例——最高承重）

- 叶序与叶位：**对生**（FOC 属级「opposite」+ NCS opposite + S3 双问一致「clearly opposite pairs」）；叶主要茎生（FOC「mostly cauline」；S1「along stems 非基生」）。【Qualitative / Verified / 2,4,S1,S3】
- 分裂方式：FRPS「**二次羽状深裂**，裂片**线形或丝状线形**」；NCS「Pinnatisect」「Compound (Pinnately, Bipinnately, Palmately)」——二回羽状全裂主档。【Qualitative / Verified / 1,4】
- 整叶尺寸：FOC/FNA「**blades 6-11 cm**」（长）；NCS「Leaf Length: 3-6 inches（7.6–15.2cm）」「Leaf Width: 1-3 inches（2.5–7.6cm）」——NCS 为**整叶轮廓横幅口径**（含裂叶伸展横幅，非裂片宽；coreopsis C3 同型口径辨析惯例），与 FOC 叶长 6–11cm 调和带：**整叶 6–11(–15)cm × 轮廓横幅 2.5–7.6cm**。【Range / Verified / 2,3,4】
- **末回裂片细度**：FOC/FNA「**ultimate lobes to 1.5 mm wide**」——丝状定量锚（SDF 裂隙宽度/条带卡宽度下界输入）；裂片「线形或丝状线形」（FRPS）、lacy thread-like（NCS）。【Value+Qualitative / Verified / 2,3,1,4】
- 裂片级数与形：二回（ultimate 丝状）；裂片缘 entire、先端 acute（FOC）。【Qualitative / Verified / 2】
- 整叶轮廓：**三角-卵形**（S3 照片双读「broadly triangular-ovate」——工程整叶轮廓 SDF 输入；任务书「卵形-三角形?」照片侧确认）。【Qualitative / Verified / S3（双问一致）】
- 叶柄：FOC「sessile or with petioles up to 1 cm」——近无柄（vs sulphureus 明显叶柄 1–7cm 种界位）。【Range / Verified / 2】
- 叶色：无志书直句（FRPS/FOC/FNA/NCS 均无叶色数值句）；照片 medium-green 读向（弱承重）。【Qualitative / Inferred / S1,S3】
- 茎上部叶简化序列：**志书园艺均无文字直句（Unknown）**；照片读向「上部枝近花处叶少/裸」（S1「bare or nearly bare upper branch stems near flowers」+ S5 部分读向）——Inferred 次档，工程保守可全茎同型羽裂。【Qualitative / Unknown（直句）/ Inferred（照片读向）/ S1,S5】
- 叶面：FOC「both surfaces usually glabrous」+ NCS no hairs——无毛主档（变幅 scabridulous）。【Qualitative / Verified / 2,4】
- aspect 双轴工程语义输入：整叶轮廓比 ≈1–4（6–11 ÷ 2.5–7.6 宽带）× 裂片丝状细度轴（≤1.5mm）——族内 aspect 谱位重构承重（整叶宽带近 hosta 宽端 + 丝裂细度新轴）。【Relative / Inferred / 本 Spec 由上锚推得】

## 4. 头状花序结构（同科第二消费者——coreopsis 对位承重最优先）

- 着生：**头状花序单生枝端**——FRPS「头状花序单生」+ FOC「Capitula solitary」+ S1/S5 双读「one head per branch tip」；伞房状合轴变幅（FOC「or corymbiform arrays」/FRPS 属级位）——**多枝多头 vs coreopsis 单生茎顶（每枝一头 + 分枝变幅）差分**：cosmos 分枝性强、头序数 6–8+/株（照片读）。【Qualitative / Verified / 1,2,S1,S5】
- 花序梗：FRPS「花序梗长 **6-18 厘米**」／FOC「**peduncles 10-20 cm**」（C3 并列——重叠段 10–18，工程带 6–20 全包）+ S1「裸花区长约株高 1/4–1/3」读向；**花序梗先端增粗：三志书无直句（Unknown，不阻塞）**——任务书「Cosmos 花序梗先端增粗特征核实」结论 = 未获志书级证据，工程不采。【Range + Unknown / Verified（长度）+ Unknown（增粗）/ 1,2】
- 花径（连舌状花）：FRPS「径 **3-6 厘米**」+ FOC「3-6 cm in diam.」双志书同句 ／ NCS「**2-4-inch** saucer-shaped daisy-like blooms」（5–10cm）+ 泛列 1-3 in——**志书主档 3–6cm、园艺大花系 5–10cm 变幅带**（C4 并列；任务书 5–8cm 预期 = 大花系园艺带上段，非志书主档）。【Range / Verified / 1,2,4】
- 舌状花枚数：**主档 8**——无志书直句（FOC/FNA 种文未给 ray 数、属级未给数）；NCS「**7 - 20 petals/rays**」+「radial」单轮；**照片 4 帧读数全 8**（S1 双问 8/8、S2 双问 8/8、S4 第二问 8、c10 快筛 8）——照片承重主档 + 园艺带 7 下限旁证；7–20 记园艺/品种域变幅（'Psyche' 类重瓣谱域外）。【Value / Verified（照片+园艺带）/ 4,S1,S2,S4,c10】
- 舌片形：FRPS「**椭圆状倒卵形**」+ FOC「lamina **obovate to oblanceolate**」——椭圆状倒卵-倒披针（vs coreopsis「倒卵形或楔形 cuneate」——cosmos 宽端更圆润、无楔形收狭基差分）。【Qualitative / Verified / 1,2】
- 舌片长：FRPS「长 **2-3 厘米**」／FOC「**15-50 mm**」（C5 并列——FRPS 窄带 20–30 为典型段、FOC 宽带含品种域，工程典型 20–30/带宽 15–50）。【Range / Verified / 1,2】
- 舌片宽：FRPS「宽 **1.2-1.8 厘米**」（独有直句——**比 coreopsis（S2 推 5–10mm）更宽端**，大花舌）。【Range / Verified / 1】
- 舌片先端：FRPS「**具 3-5 钝齿**」+ FOC「**apices ± truncate, dentate**」+ 照片读向「shallowly notched / few small rounded teeth」（S2/S1）——平截 + 3–5 钝齿（vs coreopsis「conspicuously notched」明显缺刻——差分：钝齿数少而浅 + 平截基调）。【Qualitative / Verified / 1,2,S1,S2】
- 舌片姿态：平展一轮 saucer-shaped（NCS「saucer-shaped」+ S1「单层平展」读向；非下垂）。【Qualitative / Verified / 4,S1】
- 盘心管状花色：FRPS「**管状花黄色**」+ FOC 属级「**Disk corollas yellow or orange**」+ 照片金黄实读（S1「golden yellow button center」/S2「brilliant yellow center」）——**黄主档-橙端谱位**（vs coreopsis 黄主档+深橙褐变幅——同判承接 + 橙端读向差异记档）。【Qualitative / Verified / 1,2,S1,S2】
- 盘心管状花形与冠长：FRPS「管状花狭钟状……长 6-8 毫米」（FOC「Disk corollas 5-7 mm」C6 并列）；裂片披针状（FRPS）。【Range / Verified / 1,2】
- 盘心数量：种级无直句（Unknown 不阻塞；统计卡/盘心点阵密度工程判定——coreopsis sect. 30–150+ 带仅作量级旁证不作直引）。【— / Unknown / —】
- 总苞片：FOC 属级「phyllaries persistent, **(5-)8, ± 2-seriate**」+ FOC 种文「phyllaries erect, lanceolate to ovate-lanceolate, **7-13 mm**, apices rounded or obtuse」+ FRPS「**外层披针形或线状披针形，近革质、淡绿色并具深紫色条纹，长 10-15 毫米；内层椭圆状卵形，膜质**」——**两层账目闭合**（外革质淡绿紫纹 + 内膜质；属级 8 片主档；长 7–15mm）。【Value+Range+Qualitative / Verified / 1,2】
- 副萼苞：FOC「calycular bracts spreading, linear to lanceolate, **6-13 mm**, apices acuminate」（FRPS「托片平展，上端丝状，与瘦果近等长」）。【Range / Verified / 2,1】
- **同科对位总结（coreopsis Spec 交叉——承接/差分）**：承接 = 舌数 8 同判 ✅／总苞 8 片 2 层同构 ✅／盘心黄主档 ✅／舌花不育 + 盘花可育同判 ✅／单轮平展 ✅；差分 = 着生（多枝多头分枝强 vs 单生茎顶）／舌片（椭圆状倒卵宽端 + 平截 3–5 钝齿 + 宽 12–18mm vs 楔形缺刻 + 宽 5–10mm）／花径（3–6 vs 4–6 同带略宽）／色轴（粉紫-白 vs 金黄）／株型（一年生多茎丛 vs 多年生根丛）。【Relative / Verified / 本 Spec 综合 1/2/4 + coreopsis Spec】

## 5. 花色（粉白秋花色轴第九位）

- 舌片色谱：FRPS「紫红色、粉红色或白色」+ FOC「**white, pink, or purplish**」+ FOC key「pink, purple, purplish, rose-pink, violet, or white」+ NCS Flower Color 列 **Gold/Yellow + Pink + Purple/Lavender + White**（终审补正：Gold/Yellow = 盘心黄与品种域 ray/disc 双色变端——FNA 双色变直句承接，非本种舌片主档）——**粉紫-玫红主档 + 白端 population 三源色名谱闭合**。【Qualitative / Verified / 1,2,4】
- population 混生实读：S2「white + rose-pink + violet-purple 同株群混生」／S4「紫粉/品红/淡粉紫/白 4 调混生」／S1 主株粉紫——population 谱照片侧承重（posHash 人口门输入）；**混生比例无权威数值（Unknown，工程端定）**；品种域 Sensation Series「shades of pink, red and white」混色系佐证混生语义。【Qualitative+Range / Verified（谱）+ Unknown（比）/ S1,S2,S4,4】
- 盘心层：黄主档-橙端（FRPS 黄 + FOC yellow or orange + 照片金黄）——双色读向带「黄-橙」。【Qualitative / Verified / 1,2,S1,S2】
- 舌片基部色差/紫红脉：**无直句（Unknown，不阻塞）**——任务书「紫红脉/白喉?」未获志书/园艺/照片证据级支持，工程端按需定。【— / Unknown / —】
- RGB 级色值：无权威源（色名谱三源闭合；hex 工程端定）。【— / Unknown（RGB）/ Verified（色名）/ 1,2,4】
- 品种域色变幅：FNA「Many cultivated races and hybrids... varying widely in stature and in coloration of **both ray and disc corollas**」——ray 与 disc 双色变直句（maroon/deep red 品种域 NCS 记档）。【Qualitative / Verified / 3,4】

## 6. 果与自播

- 瘦果（志书）：FRPS「**黑紫色，长 8-12 毫米，无毛，上端具长喙，有 2-3 尖刺**」。【Value+Qualitative / Verified / 1】
- 瘦果（对源）：FOC/FNA「**Achenes/Cypselae 7-16 mm**, glabrous, papillose; pappus absent, or of **2 or 3 ascending to erect awns 1-3 mm**」——含喙总长 7–16mm、芒（冠毛）2–3 根 1–3mm（属级「pappus of 2-4(-8) retrorsely barbed awns」带位）。【Range / Verified / 2,3】
- 瘦果形：细长四棱柱-纺锤形、渐狭成喙、无翅（FOC 属级「slender, quadrangular-cylindric or -fusiform, attenuate-beaked, wingless」）。【Qualitative / Verified / 2】
- 可育性：**舌状花不育（neuter）、盘花两性可育**（FOC 属级直句）——自播种子来自盘花（coreopsis 同判承接）。【Qualitative / Verified / 2】
- 自播行为：FRPS「常自生」+ NCS「**readily reseed**」——自播回归 Constraints 直句双源。【Qualitative / Verified / 1,4】
- 消费距离预判：8–16mm 含喙瘦果 + 1–3mm 芒——**单体远中景亚像素不可辨（果不建模第二十五例候选，裁决归 Step 1）**；群体褐色干枯残头宿存观感（c10 实读 dried spent heads + fresh blooms 并存）——残头/枯头观感进消费态记档。【Qualitative / Inferred / 本 Spec 综合,c10】
- 变体记档：FNA var. *exaristatus*（栽培中无芒变体 pappi 缺失）——不进消费主面。【Qualitative / Verified / 3】

## 7. 花期果期窗口

- FRPS：**花期 6-8 月，果期 9-10 月**。【Range / Verified / 1】
- FOC：Fl. **Jun-Aug**；FNA「**Flowering summer-fall**」。【Range / Verified / 2,3】
- 园艺带：NCS Bloom Time **Spring/Summer/Fall** +「bloom all season」长花季直句。【Range / Verified / 4】
- 照片时点佐证（research grade）：07-20（S1）/08-20（S4）/08-25（S3）/10-24（S2)/**11-03**（c10 秋末花+残头并存）。【Range / Verified / S1-S4,c10】
- 综合轴位：**主窗 6–8 月（志书双源主档）+ 园艺秋延至霜（9–11 月，FNA summer-fall + NCS fall + 照片 10/11 月实证）**（C7 并列）——秋花轴第二点（hosta 8–10 后）、epic「秋花语义」承重；果期 9–10 月与秋延花并窗。【Range / Verified（各源）+ Inferred（轴位综合）/ 1,2,3,4,S2,c10】

## 8. 园林应用语境（消费态判读承重）

- 应用位直句（NCS Uses 列）：**Cottage / Cutting / Butterfly gardens + Borders / Mass plantings / Meadows / Naturalized areas / Containers / Pollinator gardens**——**mass/meadow/cottage/cut flower 四位 .edu 直句闭合**；切花「valued as showy, long-lasting **cut flowers**」；招蜂蝶鸟（pollinator 语义）。【Qualitative / Verified / 4】
- 花海语义（mass planting 读向）：S4 列植带实读「organized border strip planting along a fence line / massed together / 远读粉色浮层」+ 墨西哥 c4 原生地 colony 实读「loose colony of 8-12+ 自然化种群」——mass/自然化观感照片双语境佐证。【Qualitative / Verified / 4,S4,c4】
- deadheading 惯例：「**Deadheading will promote further blooms**」（促二茬）；播种：土温 65°F 后播、发芽 7–21 天、湿润 5–10 天。【Qualitative / Verified / 4】
- 一年生冬枯管理：NCS **Annual** + zones 2a–11b——霜杀冬枯、无宿根；冬枯拔除/翻耕无专门直句（**Inferred**：按 Annual 语义 + 秋花至霜）；**无宿根冬枯相 Constraints 记档输入**（与宿根族先例差分）。【Qualitative / Verified（Annual）/ Inferred（管理惯例）/ 4】
- 耐粗放：**Tolerates drought, heat, dry and poor soils** + deer resistant + 耐贫瘠直句。【Qualitative / Verified / 4】
- 倒伏管理：taller varieties 需 staking（高风/暴雨语境）——披散端消费观感记档。【Qualitative / Verified / 4】
- 病虫记档（不进消费主面）：aphids、powdery mildew 等（NCS）。【Qualitative / Verified / 4】
- 逃逸/归化记档：FOC「escaped and naturalized widely in warm climates almost worldwide」+ FRPS 云川大面积归化——自播扩散语义（非入侵等级警示，与 coreopsis「aggressive」措辞差分）。【Qualitative / Verified / 1,2】

## 9. 科口径

- 菊科：Asteraceae（FOC Vol.20-21 Asteraceae；FRPS 菊科系统位）——**族内同科第二成员**（coreopsis 015.8 开科后第二位，项目科清单零新增：鸢尾/阿福花/天门冬×2/石蒜/景天/禾本/菊科）。【Qualitative / Verified / 1,2】
- 族内形态语言：头状花序二元结构（舌轮 + 盘心 + 总苞环）**第十七式第二消费者**（coreopsis 首例后直接承接 + 差分——见 §4 对位总结）；粉白秋花色轴第九位；二回羽状全裂叶族内首例（叶形谱新端）；一年生自播丛生机制第八型候选。【Qualitative / Verified / 本 Spec 综合】
- 属种规模：约 26 种、热带亚热带美洲主布（墨西哥为中心）；中国归化 2 种（bipinnatus + sulphureus，均引入）【Value / Verified / 2】
- 染色体：2n = 24（FOC/FNA；sulphureus 2n = 24, 48）。【Value / Verified / 2,3】

## 10. 变体范围（品种域——域外记档，归族门变体线）

- NCS 品种列（全列记档）：'Antiquity'/'Candy Stripe' Mix/'Chocolate'/'Cosmic' Series/'Daydream'/'Early Wonder'/'Gazebo' Mix/'Picotee'/'Psyche' Mix（4–5′ 高）/**'Purity'**（White flower 白花纯系）/'Seashells' Mix（**petals rolled into tubes 管状卷舌**、3′）/**'Sensation'** Series（「Large flowers in shades of pink, red and white」大花混色系）/'Sonata'（1–2′ 矮系）/**'Versailles'** Series（cut flower 切花大花系）。【Qualitative / Verified / 4】
- 任务书 'Versa'：不在 NCS 列（'Versailles' 在）——疑为 PanAmerican Seed Versa® 系独立系谱或任务书缩写，**并存记档不采信**（C8；归族门变体线裁决）。【Qualitative / Unknown / 4,7】
- FNA 种内变体：var. *exaristatus* de Candolle（无芒——栽培中 pappi 缺失群）；「Many cultivated races and hybrids differ considerably from the wild type」——栽培系/杂交谱大幅偏离野生型（体量 + ray/disc 双色变）。【Qualitative / Verified / 3】
- 野生型 vs 品种域记档：本 Spec 数值锚以野生型志书主档为准（照片池含野生/园艺混合语境，research grade 定位承身份）。【Qualitative / Verified / 本 Spec 综合】

## 11. 硬数值锚表（两轴标注：Form × Evidence Status）

| # | 事实 | 数值/单位 | Form | Evidence | Source |
|---|------|-----------|------|----------|--------|
| 1 | 株高（FRPS 归化语境） | 1–2 m | Range | Verified | [1] |
| 2 | 株高（FOC/FNA） | 30–200 cm | Range | Verified | [2,3] |
| 3 | 株高（园艺带 NCS） | 2–4 ft（0.6–1.2 m） | Range | Verified | [4] |
| 4 | 株高工程带 | 0.6–1.2 m 主档（归化上限 1.5–2，C1） | Range | Inferred | 本 Spec（C1 带内取）+ S1-S5 |
| 5 | 丛径展幅 | 2–3 ft（0.6–0.9 m） | Range | Verified | [4] |
| 6 | 习性 | Annual；Clumping Erect；Rapid | Qualitative | Verified | [4] |
| 7 | 根系 | 纺锤状多须根 + 近茎基不定根（无根茎） | Qualitative | Verified | [1] |
| 8 | 自播成丛 | 常自生（FRPS）+ readily reseed（NCS）+ 公路播种（FNA） | Qualitative | Verified | [1,3,4] |
| 9 | 分枝性（志书） | branched distally or ± throughout（属级） | Qualitative | Verified | [2](属) |
| 10 | NCS 主茎句 | Unbranched along the erect to ascending stem（张力 C2） | Qualitative | Verified(原句) | [4] |
| 11 | 分枝照片读 | 主茎 3–5 从基 + 上半稀分枝、每枝一头 | Qualitative | Inferred | [S1,S5] |
| 12 | 每株头数 | 6–8 头（照片读） | Range | Inferred | [S1] |
| 13 | 头序着生 | 单生枝端（每枝一头）+ 伞房状变幅 | Qualitative | Verified | [1,2,S1,S5] |
| 14 | 基部叶簇 | 无基生莲座；叶 mostly cauline（fanCount 0 输入） | Qualitative | Verified | [2,S1] |
| 15 | 茎表 | 无毛或稍被柔毛；绿或红/酒红 | Qualitative | Verified | [1,4] |
| 16 | 倒伏/披散 | taller varieties may need staking；照片披散读向 | Qualitative | Verified | [4,S1,S4,S5] |
| 17 | 叶分裂 | 二次羽状深裂（二回羽状全裂） | Qualitative | Verified | [1,2,4] |
| 18 | 整叶长 | 6–11 cm（FOC）／7.6–15.2 cm（NCS 含柄口径带） | Range | Verified | [2,3,4] |
| 19 | 整叶轮廓横幅 | 1–3 in（2.5–7.6 cm，NCS 轮廓口径） | Range | Verified | [4] |
| 20 | **末回裂片宽** | **至 1.5 mm（丝状）** | Value | Verified | [2,3] |
| 21 | 裂片形 | 线形或丝状线形；缘 entire 先端 acute | Qualitative | Verified | [1,2] |
| 22 | 整叶轮廓形 | 三角-卵形（照片双问一致） | Qualitative | Verified | [S3] |
| 23 | 叶序 | 对生 opposite（属级+园艺+照片双问） | Qualitative | Verified | [2,4,S3] |
| 24 | 叶柄 | 0–1 cm（近无柄） | Range | Verified | [2] |
| 25 | 叶色 | medium-green（照片读向，无直句） | Qualitative | Inferred | [S1,S3] |
| 26 | 茎上部叶简化 | 无文字直句；照片「上部枝近花处叶少/裸」 | Qualitative | Unknown(直句)+Inferred(照片) | [S1,S5] |
| 27 | 叶面 | 无毛（变幅 scabridulous） | Qualitative | Verified | [2,4] |
| 28 | 整叶 aspect 工程带 | ≈1–4（轮廓比宽带）× 丝裂细度轴 | Relative | Inferred | 本 Spec 由 18/19/20 推得 |
| 29 | 花序梗长（FRPS） | 6–18 cm | Range | Verified | [1] |
| 30 | 花序梗长（FOC） | 10–20 cm（C3 并列，工程带 6–20） | Range | Verified | [2] |
| 31 | 花序梗先端增粗 | 三志书无直句 | — | Unknown | （不阻塞，工程不采） |
| 32 | 花径（志书双源） | 3–6 cm（连舌状花） | Range | Verified | [1,2] |
| 33 | 花径（园艺） | 2–4 in（5–10 cm）+ 泛列 1–3 in（C4） | Range | Verified | [4] |
| 34 | 花径工程主档 | 3–6 cm、典型 4–5（大花系 5–10 变幅） | Range | Inferred | 本 Spec（C4 带内取） |
| 35 | **舌状花数主档** | **8**（照片 4 帧读全 8；单轮一轮） | Value | Verified | [S1,S2,S4,c10] |
| 36 | 舌状花数园艺带 | 7–20 petals/rays（含品种域） | Range | Verified | [4] |
| 37 | 舌片形 | 椭圆状倒卵形至倒披针形 | Qualitative | Verified | [1,2] |
| 38 | 舌片长（FRPS） | 2–3 cm | Range | Verified | [1] |
| 39 | 舌片长（FOC 带宽） | 15–50 mm（C5 并列） | Range | Verified | [2] |
| 40 | **舌片宽** | **1.2–1.8 cm**（FRPS 独有直句） | Range | Verified | [1] |
| 41 | 舌片先端 | 平截 + 3–5 钝齿（±truncate dentate） | Qualitative | Verified | [1,2,S1,S2] |
| 42 | 舌片姿态 | 平展一轮（saucer-shaped，非下垂） | Qualitative | Verified | [4,S1] |
| 43 | 舌片色谱 | 紫红/粉红/白（white, pink, purplish） | Qualitative | Verified | [1,2,4] |
| 44 | population 混生 | 粉紫-玫红-白同群混生（照片 4 调） | Qualitative | Verified | [S2,S4] |
| 45 | 混生比例 | 无权威数值 | — | Unknown | （工程端定） |
| 46 | 盘心管状花色 | 黄主档-橙端（yellow or orange；照片金黄） | Qualitative | Verified | [1,2,S1,S2] |
| 47 | 管状花花冠长 | 6–8 mm（FRPS）／5–7 mm（FOC，C6） | Range | Verified | [1,2] |
| 48 | 盘心数量 | 种级无直句 | — | Unknown | （不阻塞） |
| 49 | 总苞片层数片数 | (5–)8 片、± 2 层（2-seriate） | Value | Verified | [2](属) |
| 50 | 总苞片长 | 外层 10–15 mm／FOC 7–13 mm | Range | Verified | [1,2] |
| 51 | 总苞片差分 | 外层近革质淡绿带深紫条纹 + 内层膜质椭圆状卵形 | Qualitative | Verified | [1] |
| 52 | 副萼苞 | 平展线形-披针形 6–13 mm、先端渐尖 | Range | Verified | [2,1] |
| 53 | 瘦果（志书） | 黑紫色 8–12 mm、上端长喙、2–3 尖刺 | Value | Verified | [1] |
| 54 | 瘦果（对源） | 7–16 mm 无毛乳凸；芒 2–3 根 1–3 mm | Range | Verified | [2,3] |
| 55 | 瘦果形 | 细长四棱柱-纺锤形渐狭成喙、无翅 | Qualitative | Verified | [2](属) |
| 56 | 舌状花可育性 | neuter 不育；盘花两性可育 | Qualitative | Verified | [2](属) |
| 57 | 果消费距离 | 8–16 mm 含喙——单体亚像素不可辨（果不建模候选） | Qualitative | Inferred | 本 Spec 综合 |
| 58 | 残头观感 | 秋末干枯残头宿存 + 新花并存（照片实读） | Qualitative | Verified | [c10] |
| 59 | 花期（FRPS） | 6–8 月 | Range | Verified | [1] |
| 60 | 花期（FOC/FNA） | Jun–Aug／summer–fall | Range | Verified | [2,3] |
| 61 | 花期（园艺+照片） | Spring/Summer/Fall all season；照片至 11-03 | Range | Verified | [4,S2,c10] |
| 62 | 工程主窗 | 6–8 月主窗 + 秋延至霜 9–11（C7） | Range | Inferred | 本 Spec 综合 |
| 63 | 果期 | 9–10 月 | Range | Verified | [1] |
| 64 | 种界主判据 | 舌色 pink/purple/white（sulphureus yellow-orange） | Relative | Verified | [2](key) |
| 65 | 种界裂片宽差分 | bipinnatus ≤1.5 mm vs sulphureus 2–5 mm | Relative | Verified | [2] |
| 66 | 种界叶柄差分 | 0–1 cm vs 1–7 cm | Relative | Verified | [2] |
| 67 | 种界瘦果差分 | 7–16 无毛 vs 15–30 被粗毛喙纤弱 | Relative | Verified | [2,1] |
| 68 | 「波斯菊」钉位 | FRPS 正名秋英；波斯菊/大波斯菊 = 异名记名；格桑花 iplant 俗名（泛称，C9） | Qualitative | Verified | [1,5] |
| 69 | 原产与归化 | 墨西哥-美西南原产；中国广布归化（云川至 2700 m） | Qualitative | Verified | [1,2,3] |
| 70 | FNA 生境 | Disturbed sites, roadsides; 0–1000 m | Range | Verified | [3] |
| 71 | 应用位 | Cottage/Cutting/Butterfly + Border/Mass/Meadow/Naturalized/Container | Qualitative | Verified | [4] |
| 72 | 切花 | showy, long-lasting cut flowers | Qualitative | Verified | [4] |
| 73 | deadheading | 促二茬；播种 65°F/发芽 7–21 天 | Qualitative | Verified | [4] |
| 74 | 冬枯管理 | Annual 霜杀无宿根（拔除/翻耕惯例 Inferred） | Qualitative | Verified(Annual)+Inferred(惯例) | [4] |
| 75 | 耐粗放 | 耐旱/热/干贫土/鹿不食 | Qualitative | Verified | [4] |
| 76 | 品种域 | NCS 14 系列列（Sensation/Purity/Seashells/Sonata/Versailles 等） | Qualitative | Verified | [4] |
| 77 | 'Versa' 口径 | 不在 NCS 列（C8 并存记档） | Qualitative | Unknown | [4,7] |
| 78 | 品种色变幅 | ray 与 disc 双色变（FNA） | Qualitative | Verified | [3] |
| 79 | 染色体 | 2n = 24 | Value | Verified | [2,3] |
| 80 | 科口径 | Asteraceae 族内同科第二成员（第十七式第二消费者） | Qualitative | Verified | [1,2] |

统计：锚行 80——**Verified 66 + Inferred 8（#4/11/12/25/28/34/57/62）+ Unknown 4（#31/45/48/77）+ 混合 2（#26 直句 Unknown+照片 Inferred、#74 Annual Verified+管理惯例 Inferred）**。

（家族共性现实事实——fan+葶构件方法论 / 双卡机制 / 头状双域卡几何结构〔coreopsis 第十七式〕——按 D26 同族后续成员口径引用族级 Baseline 与先例 Spec，不入本表；同科差分提取见 #35/40/41/46/49 对位。）

## 12. 冲突显式记档（不折中，并列双源）

- **C1 株高三口径**：FRPS 1–2 m（中国归化语境）vs FOC/FNA 30–200 cm vs NCS 0.6–1.2 m + 照片 1–1.5 m。并列——FOC 全域带覆盖园艺带与归化带；工程主档 0.6–1.2 m（NCS+照片主流）、归化语境上限 1.5–2 m（FRPS/墨西哥照片）；任务书 0.3–1.2 m 预期与 FOC 下限 30 cm 一致。FRPS「一年生或多年生」宽容口径 vs 园艺 Annual 主档——采 Annual（FNA/NCS 双源 + 无宿根直句）。
- **C2 分枝性张力**：FOC 属级「branched distally or ± throughout」+ 照片上部分枝每枝一头 vs NCS「Unbranched along the erect to ascending stem」。并列——NCS 句义指主茎近轴段不分枝而多 stalks 从基（Clumping）；工程主档「多茎从基 + 上部分枝、每枝一头」（志书+照片双承）；NCS 句不弃用（主茎近轴形态语义保留）。
- **C3 花序梗长**：FRPS 6–18 cm vs FOC/FNA 10–20 cm。并列——重叠段 10–18 为典型；工程带 6–20 全包；裸花区长约株高 1/4–1/3（照片读向佐证）。
- **C4 花径带宽**：志书双源 3–6 cm（FRPS/FOC 同句）vs NCS 2–4 in（5–10 cm 大花园艺系）+ 泛列 1–3 in。并列——工程主档 3–6（志书主档）、典型 4–5；5–10 记大花系变幅（任务书 5–8 cm 预期落此带上段，非志书主档）。
- **C5 舌片长带宽**：FRPS 2–3 cm（窄带）vs FOC 15–50 mm（宽带含品种域）。并列——典型 20–30（FRPS 段），带宽 15–50；工程主档 20–30。
- **C6 管状花花冠长**：FRPS 6–8 mm vs FOC 5–7 mm。并列；典型 6–7。
- **C7 花期窗宽**：FRPS/FOC 6–8 月 vs FNA summer–fall vs NCS Spring/Summer/Fall all season + 照片 10/11 月。并列——志书主窗 6–8；园艺秋延至霜 9–11（照片实证）；工程主窗 6–8 + 秋延记档（秋花轴语义由秋延段承重）。
- **C8 品种名录 'Versa'**：任务书 'Versa' vs NCS 'Versailles' Series（'Versa' 不在 NCS 列）。并列——疑为 PanAmerican Seed Versa® 独立系或缩写；本 Spec 不采信 'Versa'，'Versailles'（切花大花系）入品种域主档。
- **C9 「格桑花」俗名**：iplant 收为本种俗名 vs 藏语语境多源泛称（多物种通名）。并列——收名录记档；「波斯菊」中文泛称主档即本种（FRPS 异名记名），不构成换种压力；防混入以种界链（#64–67 锚）为准。
- **C10 NCS 果型口径**：NCS Fruit type 列「capsule」vs 菊科瘦果（FRPS/FOC/FNA cypsela/achene 三源直句）。并列——NCS 该字段为园艺站粗口径错误，弃用；瘦果形态按志书三源。

## 13. 来源证据

| # | 来源 | 类型 | URL/文献 | 检索日期 | 覆盖面 |
|---|------|------|----------|----------|--------|
| 1 | 中国植物志 FRPS 75: 368 (1979)（iplant getfrps API 直拉 JSON 全文：秋英种文 + 并列种黄秋英 sulphureus 段） | 志书 | https://www.iplant.cn/info/秋英（API https://www.iplant.cn/ashx/getfrps.ashx?key=Cosmos%20bipinnatus） | 2026-10-28 | 身份/株高/根/叶裂/头序着生/花径/花序梗/总苞/舌片尺寸色/管状花/瘦果喙芒/花果期/归化 |
| 2 | Flora of China Vol.20-21 (Asteraceae) 属 206 Cosmos + 种 1 bipinnatus + 种 2 sulphureus（efloras 官方站 curl 直拉：属 taxon_id=108151 / bipinnatus 220003373 / sulphureus 242416319） | 志书 | https://www.efloras.org/florataxon.aspx?flora_id=2&taxon_id=220003373（种）；…242416319；…108151（属） | 2026-10-28 | 英文对源全项 + 属级结构（茎分枝/叶对生茎生/总苞 8 片 2 层/舌花不育/盘花黄橙/瘦果喙芒）+ 属检索表种界 + 归化直句 |
| 3 | Flora of North America Vol.21（efloras flora_id=1 taxon_id=220003373 curl 直拉） | 志书 | https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=220003373 | 2026-10-28 | 对源逐字一致 + Flowering summer-fall + 生境海拔 + 品种色变直句 + var. exaristatus |
| 4 | NC State Extension Plant Toolbox（cosmos-bipinnatus 种页） | 园艺权威 .edu | https://plants.ces.ncsu.edu/plants/cosmos-bipinnatus/ | 2026-10-28 | 体量/丛径/Annual/分枝句/倒伏/叶形尺寸/花径/rays 7-20/花色列/盘心/deadheading/自播/应用四位/耐性/品种 14 系 |
| 5 | iPlant 植物智 名录页（学名检索） | 专业数据库 | https://www.iplant.cn/info/Cosmos%20bipinnatus | 2026-10-28 | 俗名域（格桑花/扫地梅/波斯菊/大波斯菊） |
| 7 | 任务书立项口径（015.9 §立项选型记档） | 任务文档 | tasks/015.9-cosmos.md | 2026-10-28 | 品种名录（'Versa'）与预期带（茎高 0.3–1.2/花径 5–8/舌 8）口径记档 |
| S1–S4 | iNaturalist 观察照片（research grade；taxon 68562） | 照片 | 见下照片槽位表 | 2026-10-28 | 株型分枝/头序结构/叶形尺度/应用语境 |
| c4/c10 | iNaturalist 观察照片（research grade；快筛佐证帧） | 照片 | 见下佐证行 | 2026-10-28 | 原生地野生态 / 秋末残头观感 |

注（降级处置记档）：Missouri Botanical Garden PlantFinder 端点于本会话证书链失败 + 搜索页 JS 渲染空壳（与 015.7/015.8 会话同降级）；Clemson HGIC factsheet 404；UW Hort Extension 404；Minnesota Wildflowers 未收录本种（404）；Wikipedia 超时不可达。.edu 四源偏好以 **NCS（.edu 直句承重）+ FOC/FNA/FRPS 志书三源**闭合，覆盖面无损（mass/meadow/cottage/cut flower/deadheading/自播/耐粗放全直句在案）。

### 照片来源明细（一行化；双问制已执行）

| 槽位 | 内容 | 来源（URL） | 承重结论（一行） | 双问记档 |
|------|------|-------------|------------------|----------|
| S1 整株株型（多茎丛/分枝/高出比） | 单丛主株多茎 + 草地背景（St. Louis Park, MN；2022-07-20；obs 127185378） | https://www.inaturalist.org/observations/127185378（照片 https://inaturalist-open-data.s3.amazonaws.com/photos/456061565/original.jpg ——**终审修正：初版误书 photos/215895690〔他观察照片 ID〕，经 iNat API observation_photos 核对更正为本观察实照 456061565**；第二帧 221143410 直拉受限不承重〕 | **主茎 3–5 从基 + 上半部稀分枝、每枝端一头、每株 6–8 头**；叶沿茎分布（下部略密）非基生莲座；裸花区约占株高 1/4–1/3；舌片 8 枚金黄盘心粉紫色；株高约 1–1.2m 微倾——株型/fanCount 0/分枝账目/高出比/舌数四点承重 | 两问一致（8 rays 两问同数；叶位两问同结论 along stems 非莲座；主茎 3–5 首问同段）——主代理终审对实照 456061565 重做双问复证一致（8 舌/粉紫/金绿盘心/叶沿茎/花高出叶层） |
| S2 花部近景（舌数/舌片形/盘心色/population） | 高位单株花部群像（Ashburn, VA——Janelia 研究园区；2021-10-24；obs 99265095） | https://www.inaturalist.org/observations/99265095（照片 https://inaturalist-open-data.s3.amazonaws.com/photos/165439619/original.jpg ） | 近花部 15+ 头：**舌片 8 枚一轮**、椭圆状倒卵宽端、先端浅缺刻/钝齿、**盘心亮黄-金黄**、**white + rose-pink + violet-purple 混生 population**、丝裂对生叶沿茎——舌数主档/盘心黄主档/population 谱/先端形四点承重 + 10 月下旬秋窗实证 | 两问一致（8 rays 两问同数；先端 notched/缺刻两问同结论；population 三色调混生两问同列） |
| S3 叶部近景（裂叶 SDF 输入） | 叶主导帧 feathery foliage（West Orange, NJ；2019-08-25；obs 31507681） | https://www.inaturalist.org/observations/31507681（照片 https://static.inaturalist.org/photos/49316404/original.jpg ） | 叶主导帧：**对生叶序清晰** + **整叶轮廓三角-卵形** + **二回羽状全裂、末回裂片丝状**（相对 ~1cm 茎径估 <1–1.5mm）+ lacy 透空质感 + 细茎——叶序/轮廓/级数/细度四点承重（aspect 双轴输入） | 两问一致（opposite 两问同判；bipinnately divided 两问同判；丝状细度两问同估） |
| S4 应用语境（花海/列植 mass） | 围栏列植带 mass 群像（Boulder, CO；2023-08-20；obs 179419945） | https://www.inaturalist.org/observations/179419945（照片 https://static.inaturalist.org/photos/312358418/original.jpg ） | **路缘/围栏列植带（organized border strip planting）8–15+ 株 mass 观感**、远读「粉色浮层」（花层高出叶幕 on thin bare-ish stems）、**紫粉/品红/淡粉紫/白 4 调 population 混生**、1–1.5m 披散倾、舌片 8——mass 应用位/population 谱/高出比/倒伏观感四点承重 | 两问一致（roadside/border strip 种植语境两问同判；花层高出叶层两问同读；8 rays 第二问同数） |
| c4 佐证（快筛不占槽） | 墨西哥原生地野生态 colony（Nochistlán, Zac.；2019-09-22；obs 258338580） | https://www.inaturalist.org/observations/258338580（照片 https://static.inaturalist.org/photos/463474926/original.jpg ） | 原生野化群 8–12+ 株松散 colony：1–1.5m、上部分枝每枝一头、粉紫谱——野生型体量与分枝形态佐证（品种域偏离的野生基线） | 单次快筛（不承重单点主张） |
| c10 佐证（快筛不占槽） | 秋末花+残头并存（Burke, VA；2022-11-03；obs 140971815） | https://www.inaturalist.org/observations/140971815（照片 https://inaturalist-open-data.s3.amazonaws.com/photos/241398706/original.jpg ） | **11 月初新花与干枯残头（needle-like beaks 瘦果喙芒）并存**、细茎披散 1–1.2m、8 rays、丝裂叶——秋延窗极晚端实证 + 残头观感消费态佐证 | 双问一致（both flowers and seed heads 两问同判；8 rays 两问同数） |

（照片判读：本会话经独立视觉模型对承重槽逐张双问（S1–S4 各两次独立措辞提问、不泄露对象名与预设答案），四槽双问全部一致、零分歧；候选 2 张下载失败（S3 错误 XML）预筛弃用。6 张 original URL 均经 iNat API JSON 获取 + 完整下载验证（750KB–1.9MB）。参考图暂存 screenshots/ref-tmp/、不进运行时与 Git。终审抽样由主代理按 D38 执行。）

## 终审记录（一行）

**D38 终审 PASS（2026-10-28 主代理，修正 2 项后定稿）**：①志书独立重拉逐位一致——FRPS iplant API 直拉种文全段（株高 1-2m/纺锤根/二次羽状深裂丝状裂片/头状单生径 3-6/花序梗 6-18/总苞外层 10-15mm 淡绿紫纹内层膜质/舌片 2-3×1.2-1.8cm 具 3-5 钝齿/管状花黄 6-8mm/瘦果黑紫 8-12mm 具长喙 2-3 尖刺/花期 6-8 果期 9-10 + 黄秋英种界差分段）+ FOC efloras 直拉种文全段（30-200cm/叶柄 ≤1cm 叶片 6-11cm 末回裂片 ≤1.5mm/头状单生 3-6cm/梗 10-20cm/舌片 15-50mm ±truncate dentate/盘花 5-7mm/瘦果 7-16mm 芒 2-3 根 1-3mm/Fl. Jun-Aug/2n=24）+ FOC 属级直句（stems branched distally or ± throughout / leaves mostly cauline, opposite / phyllaries (5-)8 ± 2-seriate / ray neuter / disk yellow or orange）+ NCS .edu 直拉（Height 2-4 ft/Width 2-3 ft/Annual Clumping Erect/7-20 petals/rays/2-4-inch saucer/mass·meadow·cottage·cutting 四位/deadheading/readily reseed/staking/耐旱热贫土/Capsule 错误口径）；②照片主代理对承重槽重做双问——S1 实照 456061565 两问一致（8 舌/粉紫/金黄盘心/叶沿茎无莲座/花高出叶层/主茎 3-5）+ S3 两问一致（对生/三角-卵形轮廓/二回羽状全裂丝状 ~1mm/蕾丝透空）+ S2 两问一致（8 舌/金黄盘心/白-浅粉-深紫红三调混生/舌端平截带钝齿）；**修正项 2**——S1 槽照片 URL 错位更正（photos/215895690 → 456061565，iNat API observation_photos 核对）+ NCS 花色列补记 Gold/Yellow（盘心/品种域黄端语义）。
