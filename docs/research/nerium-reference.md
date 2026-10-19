# nerium Reference Spec

Species: *Nerium oleander* L.（夹竹桃科 Apocynaceae 夹竹桃属）——中文接受名「夹竹桃」（俗名：红花夹竹桃、欧洲夹竹桃）
Asset: `nerium`（`asset_shrub_nerium`）｜Domain: plant（tree workflow · Family 参数位 shrub 列）
Spec Version: 1.0
Updated: 2026-10-19
主代理终审：通过（2026-10-19——FRPS 63:147 主描述〔体量/轮生叶句/叶尺寸/副花冠句〕+ 63:149 池句 + FOC 属页〔whorls of 3/corona/One species〕+ NC State〔体量/花径/毒性〕独立重拉 8 项承重锚逐位一致零修正）

## 消费摘要（Step 1–4 默认只读本节）

- 身份：单种属（FOC 属描述原句 "One species: Asia, Europe, North Africa"[4]）；工程锚定 *N. oleander* 学名域（FRPS 63 分立「夹竹桃 N. indicum」63:147 +「欧洲夹竹桃 N. oleander」63:149 → FOC 16:173 归并为 N. oleander，N. indicum / N. odorum 为异名；现行 iPlant 系统同 FOC 口径[3][7]）。Verified。
- 体量档：常绿直立大灌木，高 2–5m（FRPS「常绿直立大灌木，高达5米」[1]；FOC "Stem to 6 m tall"[3]；NC State 5–19.5 ft = 1.5–5.9m 高、6–10 ft = 1.8–3.0m 冠宽、冠形 rounded[6]）。株型 = 多干丛生（照片双问一致 multi-stemmed clump；NC State suckering 佐证）——多干定性为 Inferred（组合证据），「直立大灌木」Verified。任务书候选 2–4(–5)m 核验通过（上限 5m FRPS）。
- 花序：聚伞花序顶生、着花数朵（FRPS 原句[1]）；FOC 属级 "Inflorescences corymbose, terminal"[4]；NC State "showy, terminal … in cymes"[6]。顶生簇结构 Verified；每序精确朵数 Unknown（志书只给「数朵」定性）。
- 花径域：~3–3.8cm 主锚（FRPS 单瓣漏斗状「长和直径约3厘米」[1]；NC State 1–1.5 in = 2.5–3.8cm[6]）；照片双问 4–5cm（大花个体上限佐证，不承主锚）。朵级真比例链判定输入 = 花径 ⊂ 3.5cm+ 链带成立（文献主锚 3cm + 照片 4–5cm）。
- 花冠构型：单瓣 5 裂、漏斗状（FRPS「花冠为单瓣呈5裂时，其花冠为漏斗状……花冠筒圆筒形，上部扩大呈钟形，长1.6-2厘米……花冠裂片倒卵形，顶端圆形，长1.5厘米，宽1厘米」[1]；FOC 属 "Corolla funnelform, cylindric near base, throat open, wide, lobes overlapping to right"[4]）。**副花冠（corona）权威原句三源**：FRPS「花冠喉部具5片宽鳞片状副花冠，每片其顶端撕裂，并伸出花冠喉部之外」[1]；FOC "corona segments 5, petal-like, large, fringed"[4]；NC State "The flowers have a corona"[6]。照片双问 corona 可见性不一致（一可辨一不可辨）→ 该主张转志书三源承重，照片仅证 @消费距离 subtle（定档输入）。雄蕊 5 内藏（FRPS「雄蕊着生在花冠筒中部以上……花药箭头状，内藏，与柱头连生」[1]；FOC 属 "Stamens inserted at apex of corolla tube"[4]）。花萼 5 深裂、红色、披针形 3–4mm（FRPS[1]；FOC "Sepals narrowly triangular to narrowly ovate, 3-10 mm"[3]）。
- 花色域：主谱深红/粉红（FRPS「花冠深红色或粉红色，栽培演变有白色或黄色」[1]；池句「花红色」原位核验 = FRPS 63:149 欧洲夹竹桃条「花红色，常作绿化观赏」[2]）；端点谱 FOC "purplish red, pink, white, salmon, or yellow"[3]、NC State "pink to peach to white"[6]。单瓣原种 = 主锚；重瓣仅栽培形式（FOC 科描述 "Double flowers are known only from cultivated forms of *Nerium oleander* …"[5]；FRPS 重瓣 15–18 枚三轮构型句[1]）→ 品种群域外记档依据。
- 花期身份季：几乎全年、夏秋最盛（FRPS「花期几乎全年，夏秋为最盛」[1]；FOC "Fl. spring-autumn"[3]；NC State "late spring to late summer"[6]）——三源一致；任务书候选 6–10 核验结果 = 更长季谱，身份季锚「夏秋盛」。
- Showy / 芳香 / 毒性：FOC "Flowers showy, fragrant"[3]；FRPS「花芳香」[1]「花大、艳丽、花期长，常作观赏」[1]；毒性 FRPS「叶、树皮、根、花、种子均含有多种配醣体，毒性极强，人、畜误食能致死」[1]、FOC "All parts of the plant are extremely toxic."[3]、NC State "highly poisonous"[6]。芳香记档不建模（先例链第四例）；毒性入 Constraints 层记档不建模。
- 叶挂点律（本资产差异面）：**叶 3–4 枚轮生、下枝对生**（FRPS「叶3-4枚轮生，下枝为对生」[1]；NC State "opposite or in whorls of 3 or 4"[6]；FOC 属 "Leaves in whorls of 3"[4]；照片两槽 whorl-like 一致）。Verified。
- 叶形/尺寸：窄披针形、顶端急尖、基部楔形、叶缘反卷、长 11–15cm、宽 2–2.5cm（FRPS[1]——任务书候选宽 1–2.5cm 修正为 FRPS 2–2.5cm；FOC 归并宽域 5–21 × 1–3.5cm 记档[3]；NC State 10–18cm × <2.5cm[6]）；aspect ~4.4–7.5（FRPS 域），族内最窄单叶候选成立。革质（FOC "leathery"[3] + NC State evergreen broadleaf[6]——FRPS 未用「革质」字样，记档）。中脉上面凹入/下面凸起、侧脉密生平行每边达 120 条直达叶缘、叶柄扁平 5–8mm 内具腺体（FRPS[1]）。叶面深绿、叶背浅绿具洼点（FRPS[1]）。
- 果裁定输入：蓇葖果 2、离生、平行或并连，长圆形 10–23cm × 6–10mm、绿色（FRPS[1]；FOC "Follicles cylindric, 12-23 cm"[3]）；果期冬春季、**栽培很少结果**（FRPS[1]）；观果权威句无（FRPS 只言花观赏）→ 果不建模三判据输入齐（Non-showy 预期）。
- 干皮/枝：枝条灰绿色、含水液；嫩枝具稜被微毛、老时毛脱落（FRPS[1]；照片 pale-grey stems 佐证）。皮孔无志书句 → Unknown 记档不阻塞。皮语言不立号维持预期。
- 地域：全国各省区有栽培、尤以南方为多，公园/风景区/道路旁/河湖旁栽培；长江以北须温室越冬（FRPS[1]）——工程只锚南方地栽典型态。FOC "widely cultivated and naturalized in tropical, sub-tropical, and temperate parts"[3]。
- 变体：白花变体 cv. Paihua（FRPS 1a「花为白色。花期几乎全年。云南、广西、广东和河北等省区有栽培」[1]）——栽培变体，端点统计谱记档；重瓣品种群域外记档归族门变体线。

## Research Scope

- 新物种差异面：轮生叶序挂点律 / 窄披针新叶形 / 副花冠花型构型 / 花色域 / N. oleander ∥ N. indicum 归并口径 / 单种属核验
- 花账目判定输入：Showy + 花径域（朵级真比例链）+ 花序结构 + 花冠构型 + 花色域 + 花期身份季 + 芳香与毒性权威句
- 体量档判定输入（2–4(–5)m 候选核验）+ 叶账目 + 果（观果判定输入）+ 干皮枝（枝龄两段门控输入）+ 南方栽培域界
- 裁减面（轻轨同族口径）：多干骨架/叶卡管线/材质方法/表示链/测试组织引用族先例不重复调研

## 1. 身份与口径钉死

- 接受名：*Nerium oleander* L., Sp. Pl. 1: 209. 1753（FOC 16: 173[3]；FRPS 63: 149[2]）
  - Form: Value ｜ Evidence Status: Verified ｜ Source: [3][2]
- 归并口径：FRPS 63（1977）分立两种——「1. 夹竹桃 *Nerium indicum* Mill.」（63:147，主形态描述 + 图版49）与「2. 欧洲夹竹桃 *Nerium oleander* Linn.」（63:149，「本种性状与夹竹桃相同，惟本种的花冠为单瓣，微香，花萼裂片广展，花冠筒喉部鳞片顶端多裂」）[1][2]；FOC 处理为单种 *N. oleander*，异名 "Nerium indicum Miller; N. odorum Solander."[3]；现行 iPlant 系统：接受名 *N. oleander*、中文接受名「夹竹桃」、异名 N. indicum / N. odorum / N. oleander var. indicum[7]。工程口径 = *N. oleander* 学名域（钉死）。
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1][2][3][7]
- 单种属核验：FOC 属描述末句 "One species: Asia, Europe, North Africa."[4]
  - Form: Value ｜ Evidence Status: Verified ｜ Source: [4]
- 科内位置：FOC 科检索表 Nerium 行 "Corolla tube funnelform, 1.2-2.2 cm, with corona; leaves thick, lanceolate, with dark reticulate venation abaxially; fruit a united pair of follicles"[5]（corona 为属级检索特征——身份位）。
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [5]

## 2. 体量与株型

- 株高域：2–5m（FRPS「常绿直立大灌木，高达5米」[1]；FOC "Stem to 6 m tall"[3]；NC State "5 to 19.5 feet tall" = 1.5–5.9m[6]）
  - Form: Range ｜ Evidence Status: Verified ｜ Source: [1][3][6]
- 冠幅域：1.8–3.0m（NC State "6 to 10 feet wide"[6]）
  - Form: Range ｜ Evidence Status: Verified ｜ Source: [6]
- 冠形：rounded（NC State "rounded, broadleaf evergreen, woody perennial shrub"[6]）
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [6]
- 多干丛生：照片双问一致（Q1 "upright multi-stemmed shrub" / Q2 "multi-stemmed clump … numerous slender, pale-grey erect stems arise from the base … suckering"）+ NC State 语境佐证；志书无「丛生」直句（FRPS 只言「直立大灌木」「枝条灰绿色」）
  - Form: Qualitative ｜ Evidence Status: Inferred（组合证据：照片双问 + 园艺语境；FRPS「枝条」复数态相容） ｜ Source: [照片槽1][6]
- 常绿性：FRPS「常绿直立大灌木」[1]；NC State "broadleaf evergreen"[6]
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1][6]
- 北方域界（排除口径）：「长江以北栽培者须在温室越冬」[1]
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1]

## 3. 花账目

- 花序结构：FRPS「聚伞花序顶生，着花数朵；总花梗长约3厘米，被微毛；花梗长7-10毫米；苞片披针形，长7毫米，宽1.5毫米」[1]
  - Form: Qualitative + Value（总花梗 ~3cm / 花梗 7–10mm） ｜ Evidence Status: Verified ｜ Source: [1]
- 每序朵数：「数朵」定性——精确值 Unknown（志书未给硬数；不阻塞，顶生簇结构本身 Verified）
  - Form: Qualitative ｜ Evidence Status: Unknown（精确值） ｜ Source: [1]
- 花径（单瓣）：「花冠为单瓣呈5裂时，其花冠为漏斗状，长和直径约3厘米」[1]；NC State "5-petaled flowers that are 1 to 1.5 inches in size"（2.5–3.8cm）[6]；照片双问 4–5cm（相对 10–15cm 叶目测——大花个体，读数佐证上限不承主锚）
  - Form: Range（~3–3.8cm 主锚；照片上限 4–5cm 佐证） ｜ Evidence Status: Verified ｜ Source: [1][6][照片槽2]
- 花冠筒：圆筒形、上部扩大呈钟形，长 1.6–2cm（FRPS[1]）；FOC "tube 1.2-2.2 cm"[3]；筒内面被长柔毛（FRPS[1]）
  - Form: Range ｜ Evidence Status: Verified ｜ Source: [1][3]
- 花冠裂片：倒卵形、顶端圆形，长 1.5cm × 宽 1cm（FRPS[1]）；FOC "lobes 1.3-3 cm"[3]；属级 "lobes overlapping to right"[4]
  - Form: Range ｜ Evidence Status: Verified ｜ Source: [1][3][4]
- **副花冠（corona）权威原句**：FRPS「花冠喉部具5片宽鳞片状副花冠，每片其顶端撕裂，并伸出花冠喉部之外」[1]；FOC "corona segments 5, petal-like, large, fringed"[4]；NC State "The flowers have a corona"[6]；FRPS 63:149 补充「花冠筒喉部鳞片顶端多裂」[2]。照片双问可见性不一致 → @消费距离 subtle（定档输入：弱表达位/中档候选，Step 1/3 按像素预算裁定）
  - Form: Qualitative（5 片、流苏状/撕裂状、伸出喉部） ｜ Evidence Status: Verified（文献三源）；照片承重处置记档 ｜ Source: [1][4][6][2]
- 雄蕊：5 枚内藏（FRPS「雄蕊着生在花冠筒中部以上，花丝短，被长柔毛，花药箭头状，内藏，与柱头连生，基部具耳，顶端渐尖，药隔延长呈丝状」[1]；FOC 属 "Stamens inserted at apex of corolla tube; anthers sagittate … connivent, adherent to pistil head"[4]）——内藏减法位输入
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1][4]
- 花萼：FRPS「花萼5深裂，红色，披针形，长3-4毫米，宽1.5-2毫米，外面无毛，内面基部具腺体」[1]；FOC "Sepals narrowly triangular to narrowly ovate, 3-10 mm"[3]
  - Form: Range ｜ Evidence Status: Verified ｜ Source: [1][3]
- 花色域：主谱深红/粉红（FRPS「花冠深红色或粉红色，栽培演变有白色或黄色」[1]）；端点谱 FOC "purplish red, pink, white, salmon, or yellow"[3]、NC State "pink to peach to white"[6]；池句主谱锚 FRPS 63:149「花红色，常作绿化观赏」原位核验一致[2]
  - Form: Qualitative + Range ｜ Evidence Status: Verified ｜ Source: [1][3][6][2]
- 单瓣 ∥ 重瓣域界：单瓣 5 裂为原种主锚[1]；重瓣 "15-18枚时，裂片组成三轮，内轮为漏斗状，外面二轮为辐状……每花冠裂片基部具长圆形而顶端撕裂的鳞片"[1]；FOC "single or double"[3]；**重瓣仅栽培形式**（FOC 科级 "Double flowers are known only from cultivated forms of *Nerium oleander* …"[5]）→ 重瓣品种群域外记档、presets 主锚原种单瓣
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1][3][5]
- 花期：FRPS「花期几乎全年，夏秋为最盛」[1]；FOC "Fl. spring-autumn"[3]；NC State "blooms in late spring to late summer"[6]——身份季锚「夏秋盛」，全年长季谱记档
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1][3][6]
- Showy / 芳香：FOC "Flowers showy, fragrant"[3]；FRPS「花芳香」[1]、「花大、艳丽、花期长，常作观赏」[1]；FRPS 63:149「微香」[2]
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1][3]
- 毒性（记档不建模，Constraints 层）：FRPS「叶、树皮、根、花、种子均含有多种配醣体，毒性极强，人、畜误食能致死」[1]；FOC "All parts of the plant are extremely toxic."[3]；NC State "This plant is highly poisonous. Do not burn this plant, as the smoke is injurious."[6]
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1][3][6]

## 4. 叶账目

- 挂点律（差异面核心）：FRPS「叶3-4枚轮生，下枝为对生」[1]；NC State "Narrow leaves are opposite or in whorls of 3 or 4"[6]；FOC 属 "Leaves in whorls of 3"[4]；照片两槽 whorl-like clusters 一致[照片槽1/槽3]
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1][6][4]
- 叶形与尺寸：窄披针形，长 11–15cm × 宽 2–2.5cm（FRPS[1]）；FOC 归并域 "very narrowly elliptic, 5-21 X 1-3.5 cm"[3]（宽域含原生种群，记档不承主锚）；NC State "4 to 7 inches long and less than an inch wide"（10–18cm × <2.5cm）[6]
  - Form: Range ｜ Evidence Status: Verified ｜ Source: [1][3][6]
- 长宽比：FRPS 域 aspect ≈ 4.4–7.5（11–15 ÷ 2–2.5）——族内最窄单叶新叶形候选成立
  - Form: Range ｜ Evidence Status: Inferred（由 FRPS 长宽数值推导） ｜ Source: [1]
- 叶先端/基部：顶端急尖、基部楔形（FRPS[1]）；FOC "base cuneate or decurrent on petiole, apex acuminate or acute"[3]
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1][3]
- 叶缘：反卷（FRPS「叶缘反卷」[1]）+ 全缘（侧脉平行密生语境[1]）
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1]
- 革质：FOC "leathery"[3]；NC State broadleaf evergreen 语境[6]；FRPS 未用「革质」字样（记档）
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [3][6]
- 中脉二面：FRPS「中脉在叶面陷入，在叶背凸起」[1]
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1]
- 侧脉：「侧脉两面扁平，纤细，密生而平行，每边达120条，直达叶缘」[1]
  - Form: Qualitative + Value ｜ Evidence Status: Verified ｜ Source: [1]
- 叶色二面：「叶面深绿，无毛，叶背浅绿色，有多数洼点，幼时被疏微毛，老时毛渐脱落」[1]
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1]
- 叶柄：扁平、基部稍宽、长 5–8mm、幼被微毛老脱落、叶柄内具腺体[1]
  - Form: Range ｜ Evidence Status: Verified ｜ Source: [1]

## 5. 果（果不建模判定输入）

- 果型与尺寸：FRPS「蓇葖2，离生，平行或并连，长圆形，两端较窄，长10-23厘米，直径6-10毫米，绿色，无毛，具细纵条纹」[1]；FOC "Follicles cylindric, 12-23 cm"[3]；属级 FOC "Follicles united until just before dehiscence"[4]；NC State "Fruit is a pair of follicles, each of which splits open along one side"[6]
  - Form: Range ｜ Evidence Status: Verified ｜ Source: [1][3][6]
- 果期与结果性：「果期一般在冬春季，栽培很少结果」[1]——栽培态少见果
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1]
- 观果语义：无「观果」权威句（FRPS 观赏语境全部指花：「花大、艳丽、花期长，常作观赏」[1]）→ 三判据（观果权威句无 + 果期冬春错位 + 无独有观果语义）支持 Non-showy / 果不建模
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1]
- 种子（记档）：FRPS「种子长圆形……顶端具黄褐色绢质种毛；种毛长约1厘米」[1]；FOC "Seeds oblong, coma 0.9-1.2 cm"[3]
  - Form: Range ｜ Evidence Status: Verified ｜ Source: [1][3]

## 6. 干皮与枝（枝龄两段门控输入）

- 枝色与质地：FRPS「枝条灰绿色，含水液」[1]；照片佐证 pale-grey stems[照片槽1]
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1]
- 枝龄两段：「嫩枝条具稜，被微毛，老时毛脱落」[1]——嫩枝（具棱+微毛）∥ 老枝（毛脱落、灰绿）两段输入
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1]
- 皮孔：志书无句 → Unknown（记档不阻塞；皮语言不立号维持预期）
  - Form: Qualitative ｜ Evidence Status: Unknown ｜ Source: —

## 7. 地域与栽培域界

- 中国栽培域：「全国各省区有栽培，尤以南方为多，常在公园、风景区、道路旁或河旁、湖旁周围栽培；长江以北栽培者须在温室越冬」[1]——工程只锚南方地栽典型态（行道/公园/河湖旁语境）
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1]
- 池句原位核验：FRPS 63:149「我国南方有栽培。原产地中海。现欧洲、美洲、亚洲热带和亚热带地区有栽植。花红色，常作绿化观赏。」[2]——与池引用一致（63:149 = 欧洲夹竹桃条目）
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [2]
- 世界域：FOC "Yunnan, widely cultivated and naturalized in tropical, sub-tropical, and temperate parts"[3]；野生于伊朗、印度、尼泊尔[1]
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1][3]

## 8. 变体范围

- 白花变体：FRPS 1a「白花夹竹桃（新拟）Nerium indicum Mill. cv. Paihua 花为白色。花期几乎全年。云南、广西、广东和河北等省区有栽培」[1]——栽培变体进统计端点谱记档
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1]
- 重瓣品种群：仅栽培形式[5]、15–18 枚三轮构型[1]——域外记档归族门变体线（presets 主锚原种单瓣）
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1][5]
- 花色谱栽培端点：白/黄/橙红（salmon）[1][3]——端点进统计变幅 ∥ 域外记档由 Step 1 裁定
  - Form: Qualitative ｜ Evidence Status: Verified ｜ Source: [1][3]

## 9. 来源证据

| # | 来源 | 类型 | URL/端点 | 检索日期 | 覆盖面 |
|---|------|------|----------|----------|--------|
| 1 | 《中国植物志》63:147「夹竹桃 Nerium indicum」条目（含 1a 白花变体） | 志书（FRPS 原句级） | iPlant www.iplant.cn/ashx/getfrps.ashx?key=Nerium indicum（spno 24345；卷页锚《中国植物志》63卷(1977) 147页） | 2026-10-19 | 主形态描述全文：株高/枝/叶轮生直句/花序/花冠副花冠/蕊/果/花期/毒性/栽培域 |
| 2 | 《中国植物志》63:149「欧洲夹竹桃 Nerium oleander」条目 | 志书（FRPS 原句级） | 同上 API key=Nerium oleander（spno 21941；63卷 149页） | 2026-10-19 | 分立口径 + 池句原位（我国南方有栽培/花红色常作绿化观赏/原产地中海） |
| 3 | Flora of China 16:173 *Nerium oleander* 种页 | 志书（FOC 原句级） | efloras.org florataxon.aspx?flora_id=2&taxon_id=200018424 | 2026-10-19 | 归并异名/stem 6m/叶尺/花色谱/showy+fragrant/花期 spring-autumn/毒性 |
| 4 | Flora of China 16:173 *Nerium* 属页 | 志书（FOC 原句级） | efloras.org florataxon.aspx?flora_id=2&taxon_id=122175 | 2026-10-19 | 属描述：whorls of 3/corymbose terminal/corona fringed/stamens apex/单种属原句 |
| 5 | Flora of China 16 Apocynaceae 科页（含检索表 Nerium 行） | 志书（FOC 原句级） | efloras.org florataxon.aspx?flora_id=2&taxon_id=10053 | 2026-10-19 | 科检索表 Nerium 行（funnelform 1.2-2.2cm with corona/united pair of follicles）+ 重瓣仅栽培形式句 |
| 6 | NC State Extension Gardener Plant Toolbox | 园艺权威 | plants.ces.ncsu.edu/plants/nerium-oleander/ | 2026-10-19 | 株型 rounded/高宽域/花期/花径 1–1.5in/whorls of 3 or 4/cymes/corona/follicles/毒性 |
| 7 | iPlant 植物智物种信息系统 | 权威数据库（口径） | www.iplant.cn/info/Nerium oleander | 2026-10-19 | 现行接受名/中文接受名「夹竹桃」/异名三枚/俗名 |
| 8 | iNaturalist（research-grade 照片） | 照片源 | api.inaturalist.org（obs id 见下表） | 2026-10-19 | 承重槽双问 + 佐证槽快筛 |

备注：Morton Arboretum 与 RHS 端点本次不可达（Morton 404/超时；RHS 端点跳错物种）——园艺面由 NC State + 双志书承重，无证据缺口；iplant frps 子域 DNS 已死，FRPS 原文经 www.iplant.cn getfrps.ashx API 取得。

### 照片来源明细（一行化）

| 槽位 | 来源（iNat obs id / 照片 URL） | 承重结论（一行） | 分歧记档 |
|------|------|------------------|----------|
| 整株株型（双问） | obs 311332218（Biloxi MS, US）photos/562004249/large.jpg | 两问一致：多干丛生直立灌木（非单干）+ whorl-like 叶簇 | 无分歧，承重 |
| 花构型特写（双问） | obs 333885441（Waikato NZ）photos/606214082/large.jpg | 两问一致：5 裂/漏斗→平展 limb/花径 4–5cm（相对 10–15cm 叶） | corona 可见性不一致（Q1 可辨 subtle / Q2 不可见）→ corona 主张转志书三源承重，照片仅证消费距离下 subtle |
| 整株+花簇位置（快筛） | obs 336404552（Wadi Musa, JO）photos/611309182/large.jpg | 整株 + 顶生粉花簇集中冠周上部；花细节不可辨 | 不双问，佐证槽 |
| 整株营养态（快筛） | obs 78578929（Cádiz ES）photos/128617135/large.jpeg | 整株营养态、叶轮生可见 | 不双问，佐证槽 |
| 果+种毛（快筛） | obs 19856055（Tehran IR）photos/30614515/large.jpg | 棚拍果枝：开裂蓇葖 + 绢质种毛可见 | 不双问，佐证果形态（果不建模） |
| 弃用 | obs 221622549（St Kitts） | 棚拍剪切枝（黑背景）——非株型 | 不承株型 |
| 弃用 | obs 65197663（Vengurla IN） | 照片源失效（400，全尺寸变体） | — |

## 10. 疑点清单

1. **corona 消费距离可辨性**：照片双问不一致（一可辨 subtle / 一不可辨）——文献三源 Verified 但视觉表达档位（可辨中档 ∥ 弱表达位 ∥ 亚像素记档）留 Step 1/3 按像素预算裁定；照片证据倾向「弱表达位」。
2. **每序朵数精确值 Unknown**：志书只给「数朵」；不阻塞（顶生簇结构 Verified，朵数/序可按工程侧统计定档）。
3. **叶宽域口径差**：任务书候选 1–2.5cm vs FRPS 实测 2–2.5cm vs FOC 归并宽域 1–3.5cm——工程主锚 FRPS 域（中国栽培典型态），FOC 宽域含原生种群记档；aspect ~4.4–7.5（FRPS 域推导，Inferred）。
4. **花径照片读数 4–5cm 偏上限**：照片目测（大花个体 + 目测误差）高于文献主锚 3–3.8cm——主锚取文献域，照片作上限佐证；朵级真比例链判定按文献域 ⊂ 3.5cm+ 链带。
5. **多干丛生为 Inferred（组合证据）**：志书无「丛生」直句，照片双问 + 园艺语境承；与 FRPS「直立大灌木」相容，风险低。
6. **皮孔 Unknown**：志书无句——皮档输入弱，皮语言不立号维持预期，不阻塞。
7. **Morton/RHS 不可达**：园艺权威面由 NC State 单源 + 双志书补位承重；无缺口结论基于现有来源覆盖充分（株型/花账/毒性三源齐）。

## 终审记录（一行）

终审：通过——8 项承重锚独立重拉逐位一致零修正（FRPS API getfrps.ashx 双条目 + efloras FOC 16:173 属页 + NC State plants.ces.ncsu.edu；照片双问槽处置认可——corona 主张转志书三源承重合规）｜日期：2026-10-19
