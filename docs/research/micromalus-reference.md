# micromalus Reference Spec

Spec Version: 1.0（2026-10-03 落盘）
Domain: plant
Asset: tree_micromalus（西府海棠，*Malus × micromalus* Makino〔Makino in Bot. Mag. Tokyo 22: 69. 1908；FRPS 36:386 **条目 11**「西府海棠（群芳谱）」，别名行「海红（本草纲目），小果海棠（华北经济植物志要），子母海棠（河北土名）」；异名链 *Malus spectabilis* var. *kaido* Sieb. / *M. microcarpa* var. *kaido* Carr. / *M. spectabilis* var. *micromalus* Koidz. / *Pyrus micromalus* Bailey / *M. kaido* auct. non Dippel；FOC Vol.9 同组合 *Malus × micromalus*；iplant 物种页接受名 *Malus × micromalus*——「*M. micromalus* 为错误拼写」提示记档（FRPS 检索键须带 ×，无 × 键返回空）；**iNat 现行组合处理 = *Malus × kaido*（taxon 1456986，rank hybrid，active，preferred common "Kaido crabapple"）——baccata × spectabilis 同一生物学实体之异名处理差异，记档不进参数面**；英文 Midget Crabapple〔Bean's〕〕）
Updated: 2026-10-03
调研执行: 通用子代理 · asset-research 技能 · Research Gate 判定 = 强制调研·差异面聚焦（013.6 §Research Gate——八条差异面：①花色域与瓣形②花序与着生③花叶时序④果三重分化账目⑤体量与树形⑥叶⑦干皮相⑧口径排除与命名）；文字线 FRPS + FOC + Bean's 三源全达；照片线 iNaturalist 中国池定向检索（taxon_id=1456986 + place_id=6903，158 条元数据三页全量），下载 13 帧本地 12 帧完整、analyze_image 判读 7 次（承重双问 3 帧六读全一致——整树 A + 花序近观 B + 果期各双问，弃帧单问 1 次）；详细双问过程归任务完成记录
主代理采样终审（D38）: **通过（2026-10-03）**——三源端点独立重拉（FRPS 10 锚 / FOC 10 锚 / Bean's 8 锚）承重数值逐位一致零参数面修正；记档措辞修正 2 处（①FOC 花径字段实存「ca. 4 mm」单位错误句——013.5 简表如实转写非转写误植；②Bean's 蕾色句原文「copious blossom, clear pink from carmine buds」无独立 pink; buds 句——蕾 carmine→开粉实质结论双证不变）
调研范围声明: **差异面 Spec（013.6 口径，承 spectabilis @1.0 差异面组织）**——只调研上述八条差异面；家族共性面（骨架机制/冠形包络方法/树皮机制谱系背景/花卡语言方法轴四式与双卡两型机制/落叶季相/风动族性）不重复调研，以引用承接：`docs/research/spectabilis-reference.md`（@1.0——**最近同类先例·苹果属首例**：伞房聚簇团簇卡复制先例 + 长梗斜展朵姿 + 花叶同放型双卡第二例 + 蕾粉开白双色时相 + heightDomain 复制第二例 + halliana 五重差分原句锚）+ `docs/research/yedoensis-reference.md`（@1.0）+ `docs/research/cerasifera-reference.md`（@1.0）+ `docs/research/persica-reference.md`（@1.0）+ `docs/research/mume-reference.md`（@1.0）+ `docs/procedural-assets/precedents/broadleaf.md` + 阔叶 Spec 体系（家族基线 `tree3a-reference.md` @1.0）

## 消费摘要（Step 1–4 默认只读本节）

身份与定名口径: 西府海棠 = 落叶小乔木（落叶性沿苹果属家族共性承接阔叶域），**FRPS 36:386 条目 11 独立树高句「小乔木，高达2.5-5米，树枝直立性强」**＝FOC「Trees small, to 2.5–5 m tall」＝Bean's「a small tree to 5 m with erect branches」——**体量三源 Verified + 树高独立句确证（spectabilis 简表 FOC 单源锚升级三源，无修正）**；「为常见栽培的果树及观赏树。树姿直立，花朵密集。果味酸甜，可供鲜食及加工用」（FRPS 身份句——**果树/观赏双身份直证**）＝FOC「planted ornamentally in N China for its edible fruit, and used as grafting stock for *M. asiatica* and *M. pumila*」＝Bean's「Long cultivated in China as a rootstock, ornamental, and for fruit … fruits are eaten fresh or dried in China」；产辽宁、河北、山西、山东、陕西、甘肃、云南，海拔 100–2400 米（FRPS），FOC 分布行增 Guizhou/Nei Mongol/Zhejiang 记档；杂交谱系三源同（Rehder 推断 *M. baccata* × *M. spectabilis*——FRPS/FOC/Bean's 亲本方向表述互反、生物学同一）。生产标识 micromalus（任务书定名）。［Verified，[1][2][3]］

**花色域与瓣形（identity 承重①·蕾 carmine 深粉 → 开浅粉粉白·外深内浅双色）**: **主花色粉色域三源成立**：「花瓣近圆形或长椭圆形，长约1.5厘米，基部有短爪，**粉红色**」（FRPS）＝「Petals pink, suborbicular or narrowly elliptic, ca. 1.5 cm, shortly clawed」（FOC）＝Bean's「copious blossom, **clear pink from carmine buds**」（D38 终审修正措辞：原文无独立「Petals are pink; buds are carmine」句）——**蕾色分层句：蕾 carmine（深粉-绯红端）→ 开 clear pink**。照片双问承重（B 帧两读同向）：开瓣**外深内浅双色读向成立**（瓣缘软粉 RGB≈(238,205,218) R−G≈33 / 瓣心近白 (250,248,246) R−G≈2–0——两读均报 inner lighter than edges），蕾深粉暗于开瓣（(230,160,185) R−G≈70 / (230,180,200) R−G≈50——两读同向）。**色谱链落点输入（粉系主花色首例）**：族内锚 yedoensis 白 8 / cerasifera 粉白 20 / persica 淡红 36 / mume 白 17 / spectabilis 开白 10 蕾深粉 60（均主花色 R−G 差）——micromalus 近观开瓣主读落 **R−G≈30–35（瓣缘粉域，cerasifera 20 与 persica 36 带间）** + 蕾端 50–70 + 瓣心近白端 0–5 + 远距冠层混相 10–15（A 帧两读 (215,205,205)/(225,210,210)）——**带与口径成对标定纪律承接（013.5 越带重标先例），落带归 Step 1**。**瓣形两形并载裁定**：文字「近圆形或长椭圆形」（FRPS）＝「suborbicular or narrowly elliptic」（FOC）两形并记——照片判读 B 帧两读同向主形 = **近圆/圆卵**（Q1「broad, rounded-ovate, not elongated」+ Q2「(a) nearly circular/round」；窄椭圆形零读）→ **主形近圆、窄椭圆为并载变幅（文字单证不入主形）**——朵级 SDF 改写判定输入 = 近圆瓣（vs spectabilis 卵形带爪——短爪两源同载沿用）。**花径 ca.4cm 档三源裁定**：「花直径约4厘米」（FRPS 原句）＝Bean's「roughly 4 cm across」+ 瓣 1.5cm × 5 瓣展开算术自洽（≈4cm）——**FOC 原文花径字段实存但为「Flowers ca. 4 mm in diam.」单位错误句**（D38 终审修正：与同条瓣 1.5cm×5 瓣展开 ≈4cm 算术自相矛盾——mm/cm 单位笔误在 FOC 原文，013.5 简表「ca. 4 mm」系如实转写非转写误植；mm/cm 口径裁定 = 4cm 档 Verified 三源）。**花色与 spectabilis 横照（主分化参数面）**：spectabilis 蕾粉红→开白（白主调）vs micromalus 蕾 carmine→开浅粉粉白（粉主调 + 外深内浅）——粉系主花色族内首例（cerasifera 粉白 20 为辅位对照）。［Verified（花色三源+照片双问/瓣形照片双问主形/花径三源），[1][2][3]+[6][7] 双问］

**花序与着生（identity 承重②·伞形聚簇 4–7 朵三源 + 长梗斜展承接验证成立）**: **朵数三源同构**：「伞形总状花序，有花4-7朵，集生于小枝顶端」（FRPS——**朵数 FRPS 核对 = 4-7，与 FOC 一致，无修正**）＝「Corymb umbel-like, 4–6 cm in diam., 4–7-flowered」（FOC——花序径 4–6cm 单源直证）＝Bean's「4–7-flowered corymbs」——**4–7 朵三源 Verified（vs spectabilis 4–6：朵数带上延 1 朵）**；轴结构 = 伞形外观短轴聚簇顶生（FRPS「伞形总状…集生于小枝顶端」/ FOC「umbel-like corymb」/ Bean's「corymbs」——与 spectabilis 伞房近伞形高度同构）。**花梗 2–3cm 承接验证成立（同 spectabilis 式）**：「花梗长2-3厘米，嫩时被长柔毛，逐渐脱落」（FRPS）＝「pedicels 2–3 cm, villous when young」（FOC）——长度双源 Verified（spectabilis 同 2–3cm——同式承接确认）；**朵姿照片双问同向 = 斜展辐射 + 盛花/果重微垂读向**（B 帧两读「outward and slightly upward / radially outward, gently arching」——斜展为主、重力微垂端记档；FRPS 无「下垂」语——halliana 专属反证承接）；**花梗红调照片双问弱承重**（两读同向 reddish/purplish tint——近景弱表达位候选）。苞片膜质线状披针形早落（FRPS）。［Verified（朵数三源/梗长双源/朵姿照片双问），[1][2][3]+[6][7] 双问；承接 [5]］

**花叶时序（卡位语义判据——照片双问承重）**: **花叶同放确认（双帧四读一致——spectabilis 同型第三例）**：FRPS/FOC/Bean's 均无花叶时序直句（文字缺口同 spectabilis）→ 照片承重：A 帧双问两读一致「**非裸枝开花——幼叶与花同在**（叶量读 40–50% vs 10–30% 两读分歧——比例不承重，结论同放一致）」+ B 帧双问两读一致「young leaves present among flowers / 植物体上幼叶可见」→ **定档证据：花叶同放型（cerasifera 型第三例——default 叶主视觉/blossom 花季卡两型选型输入）**；中国池最早帧 02-25（北京·芽态）→03-13 武汉→03-19/20 江南窗（济南/武汉/浙江海宁/南京）→03-24 北京→04 上中北京集中（04-01–04-16 多帧）→04-25 兰州→04-30 葫芦岛→05 月中尾窗——**花期窗 = 志书 4–5 月 + 实窗 3 月中–4 月中主窗（华北 4 月上中）+ 5 月尾——与 spectabilis 同窗（Apr–May）**。**花量级 = 密集双源文字**：FRPS「花朵密集」+ Bean's「its virtues are vigour and copious blossom」——**文字双源（强于 spectabilis 单源 profusely）+ 照片满冠读向 → 花账目档位 ≥ spectabilis 档起评，Step 1 定**。［Verified（花叶同放·双帧四读）/Verified（花期窗三源+时点链）/Verified（花量双源文字），[1][2][3]+[6][7] 双问+[4] 时点链］

叶: **长椭圆-椭圆大一档三源**：「叶片长椭圆形或椭圆形，长5-10厘米，宽2.5-5厘米，先端急尖或渐尖，基部楔形稀近圆形，边缘有**尖锐锯齿**，嫩叶被短柔毛，下面较密，老时脱落」（FRPS——**长椭圆列序首**）＝「narrowly elliptic or elliptic, 5–10 × 2.5–5 cm … margin serrate」（FOC）＝Bean's「5–10 × 2.5–5 cm, elliptic … serrate」——**vs spectabilis 5–8×2–3 大一档（长宽比 ≈2.0–2.7:1 谱位近同、绝对尺度上延）**；**齿系分化点 = 尖锐锯齿**（FRPS 差分句「叶边锯齿稍锐」直证——vs spectabilis 紧贴细锯齿 adpressed serrulate——缘齿读向分化输入）；叶柄 2–3.5cm（三源，**比 spectabilis 1.5–2cm 细长**——FRPS 差分句「叶柄细长」直证）；托叶膜质线状披针形早落、**边缘有疏生腺齿**（FRPS——spectabilis 无腺记载对照的微分化记档，非参数面）。**新叶色相 = 弱红褐调倾向（照片弱读·强度分歧不承重建模）**：B 帧双问两读「green with **distinct** reddish/bronze tint on new growth」vs「mostly green, only **slight** reddish/bronze tinting on newest leaves」——**存在性同向（最新叶端微红褐调）、强度分歧**→ Inferred 弱倾向（**vs spectabilis 三读纯绿否定性——两物种分化点**），Step 1 弱表达档终裁；FRPS 嫩叶句仅被毛义（色相无文字直句）。秋叶色无源（弱位 Unknown 不阻塞）。［Verified（叶形/尺度/齿系三源）/Inferred（新叶微红褐调·照片双问弱承重），[1][2][3]+[6] 双问］

树形与体量: **生产锚树高 2.5–5m 小体量端三源 Verified**：「小乔木，高达2.5-5米」（FRPS 独立树高句——**任务书「FRPS 有无独立树高句」核对 = 有**）＝「Trees small, to 2.5–5 m tall」（FOC）＝「small tree to 5 m」（Bean's）——**heightDomain 逐槽域承载第三例输入（树高锚上界 5m，族内最小体量端：spectabilis 8m ↔ micromalus 2.5–5m 差一档）**。**枝姿 = 直立（四证承重——族内枝姿新分化输入）**：FRPS「树枝直立性强」+ FRPS 用途句「树姿直立」+ Bean's「erect branches」+ 照片 A 帧双问一致（「more vertical than 45° / steeper than 45–60°」）——**vs spectabilis 斜伸-开张（vase-to-spreading）：苹果属内枝姿谱位分化（直立 vs 开张），骨架参数面 Crown 分化输入**。**冠形 = 直立椭圆-卵形读向**（A 帧 Q1 单读「upright-oval to irregular」+ 直立四证推断——弱承重 Inferred；文字零冠形句同 spectabilis）。照片树高弱读「4–8m 仰拍无参照」超上限记档不承重（文字 2.5–5m 主锚）。**干型**：A 帧多干细干弱读单证（栽培修剪变体读向——spectabilis 同型记档），工程口径归 Step 1。［Verified（2.5–5m 三源/直立四证）/Inferred（冠形/干型），[1][2][3]+[6] 双问］

干皮相: **文字零句缺口（三志书均无树皮描述——FRPS 正文仅小枝「紫红色或暗褐色，具稀疏皮孔」/ FOC「purplish or dark brown」/ Bean's「Branchlets slender, brown」）+ 照片弱读**：A 帧 Q1 弱读「灰-灰褐、较光滑」+ 上海 9 月帧「dark, textured」弱读张力——**灰-灰褐较光滑倾向（弱读不承重档）/志书 Unknown——与 spectabilis 干皮相完全同型（同缺口同弱读向）→ 第 19 系变体 or spectabilis 变体直接复制两开口均成立，Step 1 按弱证据处置**。**小枝端三源 Verified**：「紫红色或暗褐色」（FRPS）＝「purplish or dark brown」（FOC）＝「brown」（Bean's）——**苹果属小枝色身份点承接验证成立（spectabilis「老时红褐-紫褐」同系）+ 稀疏皮孔（FRPS 单源记档）**；冬芽暗紫色卵形（FRPS+FOC+Bean's 三源）。［Unknown（干皮文字）/Inferred（照片弱读）/Verified（小枝色三源），[1][2][3]+[6][8] 弱读］

果账目输入（Step 1 三判据，只记档不裁定）: **红果 1–1.5cm 顶凹基洼三源 Verified + 照片双问**：「果实近球形，直径1-1.5厘米，红色，萼洼梗洼均下陷，萼片多数脱落，少数宿存」（FRPS）＝「Pome red, subglobose, 1–1.5 cm in diam., impressed at apex, with cavity at base; fruiting pedicel 2–3 cm; sepals caducous or a few persistent」（FOC）＝ Bean's「Yellow-brown to red, subglobose, small at 1–2 cm diameter, ripening August–September. Descriptions of colour vary from red to yellow-green to yellow blushed red, likely depending on clone」——**色红/径 1–1.5/顶凹基洼三源；Bean's 克隆变幅（黄绿-红晕端 + 至 2cm 端）记档不入种级主锚**；果期照片双问同向：红-橙红 RGB≈(170–190, 40–60, 45–60)/(190,60,45)、**顶凹可见（两读一致——文字三源佐证）**、簇挂 3–8 果/组、25–35 果满帧、樱桃级 1–1.5cm 读。**果树/观赏双身份张力裁定输入（三判据证据强面）**：FRPS「果味酸甜，可供鲜食及加工用」+ FOC「for its edible fruit」+ Bean's「eaten fresh or dried in China」（果树身份三源）vs Bean's 观赏评价「its virtues are vigour and copious blossom rather than fruit size」（**非否定句——spectabilis「far less ornamental in fruit」不自动继承，任务书预判成立**）+ 照片双问「visually striking, heavily laden / 满枝醒目」两读一致——**果相观赏性照片强正面 + 文字中性偏花——证据倾向果建账候选强于 spectabilis（红 vs 黄 2cm、果树身份、满枝醒目读向），裁定归 Step 1**。**果期窗**：志书 8–9 月三源 + 中国池实挂 8 月中（西宁）→11 月中（北京）长尾——**观赏果窗远长于志书果熟窗（宿存果晚挂记档）**。果梗 2–3cm（FOC——vs spectabilis 果梗 3–4cm 先端肥厚：micromalus 果梗短且无肥厚句，聚簇保持读向照片佐证）。**萼宿存性修正（重要）**：「萼片多数脱落，少数宿存」（FRPS）＝「sepals caducous or a few persistent」（FOC）＝ Bean's「persist on some fruits but not others — a distinguishing feature」——**三源同构：micromalus 果萼多数脱落（vs spectabilis 萼宿存——苹果属内萼宿存性分化点；任务书「萼宿存承接」假设修正）**；照片果顶干萼可见为「少数宿存」端读向（两帧读向与文字不冲突）。［Verified（果形态/果期/果食性三源+照片双问），[1][2][3]+[8] 双问］

口径排除与命名: **准入 = 标准种 *M. × micromalus*（单瓣 5〔架构承重——「花柱5」5 数花架构 + B 帧照片 5 瓣读向，FRPS/FOC/Bean's 种级正文无瓣数直句同 spectabilis 式 Inferred〕、蕾 carmine 开粉）**。域外排除（原句直证）：①**栽培品种群**——FRPS 原句「栽培品种很多，果实形状、大小、颜色和成熟期均有差别，所以有**热花红、冷花红、铁花红、紫海棠、红海棠、老海红、八楞海棠**等名称」（果树品种域——Bean's 果色克隆变异谱为其园艺表现，不入种级参数面）；②**重瓣变体**——无记载（FRPS 条目零变种行〔subsplist 空〕+ Bean's「No cultivars are described」——**本种无重瓣变体记录，与 spectabilis var. riversii/var. albiplena 对照记档**）；③**垂丝海棠 *M. halliana***——五重差分引用承接 spectabilis @1.0 §口径排除（梗细弱下垂紫色/花粉红/果 6–8mm 梨形紫/萼脱落/花期 3–4 月——不重拉）；④***M. robusta* 近缘处理**——FRPS 原句「有些种类，果形较大，果梗细长，萼片无毛，部分宿存或脱落，另名为 *M. robusta* (Carr.) Rehd.（推断 *M. baccata* × *M. prunifolia*）」——近缘杂交类域外记档；⑤**北美现代观赏海棠品种群**（志书外园艺杂交品种，种级口径自动域外——spectabilis 承接）；⑥**通名泛指群**（「海棠」园艺泛指——本生产口径钉死 FRPS 条目名「西府海棠」，别名海红/小果海棠/子母海棠记档）。**命名处理差异记档（不进参数面）**：iNat 现行 *M. × kaido*（taxon 1456986，hybrid，active）——照片池即该 taxon 下中国观测；FRPS 用 *M. micromalus* Makino（iplant 判「无 × 为错误拼写」）——同一实体组合处理差异。［Verified，[1][2][3]+承接 [5]］

Unknown（不阻塞）: ①**干皮相志书句**（三志书零树皮描述——照片弱读灰-灰褐较光滑不承重；与 spectabilis 同型缺口，第 19 变体 or spectabilis 复制归 Step 1）；②**萼色文字直句**（FRPS 仅被毛义——B 帧红紫萼单证弱读不承重；近景萼位按结构消费，色归 Step 1）；③**蕊色**（无文字直句——B 帧单读 pale yellow filaments + bright yellow anthers 弱证；沿 yedoensis 蕊盘黄先例工程惯例，Step 1 定）；④**新叶红褐调强度**（照片双问存在性同向、强度分歧——弱倾向 Inferred 不承重建模，Step 1 终裁）；⑤**秋叶色**（无源——落叶季相沿阔叶域家族共性）；⑥**花芳香**（无源句）；⑦**干型单/多干**（照片单例弱读）；⑧**花量级绝对档**（「密集/copious」双源文字定性 + 照片满冠读向——绝对配比归 Step 1）；⑨**果色克隆变异谱**（Bean's yellow-green/yellow-blushed 端——品种群幅度记档，种级主锚红三源不动摇）。

## Research Scope

本次生产需确认（差异面 8 条）: ①花色域与瓣形（蕾 carmine→开浅粉粉白外深内浅双色/近圆主形窄椭圆并载变幅/花径 ca.4cm 三源裁定〔FOC ca.4mm 误植确证〕/色谱链粉系主花色首例落点 R−G≈30–35 近观瓣缘域）②花序与着生（伞形总状 4–7 朵三源/花序径 4–6cm FOC/梗 2–3cm 双源斜展同 spectabilis 式/朵姿照片双问斜展+微垂端）③花叶时序（**花叶同放照片双帧四读承重**——cerasifera 型第三例/花期 4–5 月志书+3 月中–4 月中实窗/花量密集双源文字）④果账目输入（红 1–1.5cm 顶凹基洼三源+照片双问/果树观赏双身份张力——Bean's 非否定句+照片满枝醒目/果期 8–9 月+实挂至 11 月中/萼多数脱落稀宿存三源——**修正任务书萼宿存承接假设**）⑤体量与树形（2.5–5m 三源小体量端/枝姿直立四证——vs spectabilis 开张分化/冠直立椭圆弱读）⑥叶（长椭圆 5–10×2.5–5 大一档三源/尖锐锯齿 vs 贴齿分化/柄 2–3.5cm 细长/新叶微红褐弱倾向）⑦干皮相（文字零句 + 照片弱读——spectabilis 同型处置/小枝紫红暗褐三源承接验证）⑧口径排除（品种群七名原句/无重瓣变体记档/halliana 承接不重拉/*M. robusta* 近缘/iNat *M. × kaido* 命名记档）。家族共性面不在本 Spec 重复调研——引用承接 spectabilis @1.0 为主 + yedoensis/cerasifera/persica/mume @1.0 + broadleaf.md + 阔叶 Spec 体系。

## 1. 身份

- 定名口径: FRPS 36:386 条目 11——「11. 西府海棠（群芳谱）　海红（本草纲目），小果海棠（华北经济植物志要），子母海棠（河北土名）」；基原 *Malus micromalus* Makino in Bot. Mag. Tokyo 22: 69. 1908；异名行 *M. spectabilis* var. *kaido* Sieb. / *M. microcarpa* var. *kaido* Carr. / *M. spectabilis* var. *micromalus* Koidz. / *Pyrus micromalus* Bailey / *M. kaido* auct. non Dippel；FOC Vol.9 现组合 *M. × micromalus*；iplant 接受名同（无 × 键判错拼）；iNat 现行 *M. × kaido*（1456986）。生产标识 micromalus（任务书定名）。
  - Form: Qualitative｜Evidence Status: Verified｜Source: [1][2][3][4]
- 分布与语境: 「产辽宁、河北、山西、山东、陕西、甘肃、云南。海拔100-2400米。」（FRPS）；FOC 分布行 Gansu, Guizhou, Hebei, Liaoning, Nei Mongol, Shaanxi, Shandong, Shanxi, Yunnan, Zhejiang（Guizhou/Nei Mongol/Zhejiang 增记）+ commonly cultivated；Bean's 中国长期栽培（砧木/观赏/果树三用途）+ 约 1845 年 von Siebold 引入欧洲（as *M. spectabilis* var. *kaido*）+ 1914 年 Wilson 自日本再引——中国北方公园春花 + 秋果标志树身份成立。
  - Form: Qualitative｜Evidence Status: Verified｜Source: [1][2][3]
- 杂交谱系: FRPS「据 A. Rehder 推断，本种是由山荆子和海棠花杂交而成 (*M. baccata* × *M. spectabilis*)」＝FOC Comment「a hybrid between *M. spectabilis* and probably *M. baccata*」＝Bean's「Of uncertain origin, presumed to be a cross between *M. spectabilis* and *M. baccata*」——三源同（亲本方向表述互反）。2n = 34*, 51*（FOC——非生产消费记档）。
  - Form: Qualitative｜Evidence Status: Verified｜Source: [1][2][3]
- 近缘差分（库内六成员横照——第五判据链扩展）: vs spectabilis（同属最近缘——FRPS 差分句原证）：「本种与前列的海棠花 *M. spectabilis* (Ait.) Borkh. 极近似，其区别在**叶片形状较狭长，基部楔形，叶边锯齿稍锐，叶柄细长，果实基部下陷**」+ 本 Spec 增补四分化（体量 8↔2.5–5m / 花色白↔粉 / 枝姿开张↔直立 / 果萼宿存↔多数脱落）；vs yedoensis——伞形聚簇 4–7 vs 3–4 朵 + 粉 vs 白 + 花叶同放同型；vs cerasifera——聚簇 vs 单生 + 粉 vs 粉白 20 辅位 + 同花叶同放型（第三例同型）；vs persica——单瓣近圆 vs 重瓣 10–30+ + 粉浅 vs 淡红 36 + 同放 vs 先花后叶；vs mume——聚簇长梗 vs 节位单生近无梗 + 同放 vs 先花后叶。判据链压缩记档（族内第六员引用扩展——花序结构与花色域为第一判据）。
  - Form: Qualitative｜Evidence Status: Verified｜Source: [1][2][3]+家族 Spec 承接 [5]

## 2. 主要尺度（硬数值表——原句见 §8 锚句）

| 参数 | 数值 | Form | Evidence | Source |
|---|---|---|---|---|
| **树高** | **「小乔木，高达2.5-5米」（FRPS 独立树高句）**＝「Trees small, to 2.5–5 m tall」（FOC）＝「small tree to 5 m」（Bean's）——**三源同值；族内最小体量端（heightDomain 逐槽第三例输入）** | Range | Verified | [1][2][3] |
| **花序朵数** | **「伞形总状花序，有花4-7朵」（FRPS）**＝「umbel-like corymb … 4–7-flowered」（FOC）＝「4–7-flowered corymbs」（Bean's）——**三源同构（vs spectabilis 4–6 上延 1 朵）**；照片双问同向（B1 4–6/簇 + B2 最大簇 6–7） | Value | Verified | [1][2][3]+[6][7] 双问 |
| **花序径** | 「4–6 cm in diam.」（FOC 单源直证；照片簇径 3–4cm 读向合域） | Range | Verified（FOC 直证）/Inferred（照片读向） | [2]+[6][7] |
| **花梗** | 「花梗长2-3厘米，嫩时被长柔毛，逐渐脱落」（FRPS）＝「pedicels 2–3 cm, villous when young」（FOC）——**同 spectabilis 式长梗（承接验证成立）**；朵姿 = 斜展辐射 + 盛花/果重微垂（照片双问）；花梗红调（照片双问弱承重） | Range+Qualitative | Verified（长度双源）/Verified（朵姿照片双问） | [1][2]+[6][7] 双问；承接 [5] |
| **花径** | **「花直径约4厘米」（FRPS）**＝「roughly 4 cm across」（Bean's）+ 瓣 1.5cm×5 算术自洽——**三源 4cm 档裁定；FOC 花径字段实存但为「ca. 4 mm」单位错误句（D38 终审修正——013.5 简表如实转写非转写误植）** | Value | Verified | [1][3]+算术自证；[2] 单位错误句记档 |
| **花瓣** | 「花瓣近圆形或长椭圆形，长约1.5厘米，基部有短爪，粉红色」（FRPS）＝「pink, suborbicular or narrowly elliptic, ca. 1.5 cm, shortly clawed」（FOC）＝「pink; buds carmine」（Bean's）——**主形近圆（照片双问主形）+ 窄椭圆并载变幅；短爪三源** | Range+Qualitative | Verified | [1][2][3]+[7] 双问 |
| **花瓣数** | 单瓣 5——种级正文无瓣数直句：「花柱5」5 数架构 + B 帧照片 5 瓣读向；**本种无重瓣变体记载**（FRPS 零变种 + Bean's no cultivars） | Value | **Inferred**（架构+照片） | [1]+[7] 双问之一读 |
| **萼片** | 「三角卵形，三角披针形至长卵形，先端急尖或渐尖，全缘，长5-8毫米，内面被白色绒毛，外面较稀疏，萼片与萼筒等长或稍长」（FRPS）＝「triangular-ovate to triangular-lanceolate, 5–8 mm, about as long as hypanthium」（FOC）；**果期「多数脱落，少数宿存」（FRPS）＝「caducous or a few persistent」（FOC）＝ Bean's「persist on some fruits but not others」——三源（vs spectabilis 宿存——分化点）**；萼色无直句（Unknown——照片红紫单证弱读） | Value+Qualitative | Verified（形态/宿存性三源）/Unknown（色） | [1][2][3]+[7] 弱读 |
| **雄蕊/花柱** | 「雄蕊约20，花丝长短不等，比花瓣稍短；花柱5，基部具绒毛，约与雄蕊等长」（FRPS）＝ stamens ca. 20, slightly shorter than petals; styles 5（FOC/Bean's） | Value | Verified | [1][2][3] |
| **叶尺度** | **「叶片长椭圆形或椭圆形，长5-10厘米，宽2.5-5厘米，先端急尖或渐尖，基部楔形稀近圆形，边缘有尖锐锯齿」（FRPS）**＝ narrowly elliptic or elliptic 5–10 × 2.5–5 cm, margin serrate（FOC）＝ 5–10 × 2.5–5 cm（Bean's）——**大一档（vs spectabilis 5–8×2–3）；长宽比 ≈2.0–2.7:1 谱位近同**；齿 = 尖锐锯齿（差分句「锯齿稍锐」vs spectabilis 贴齿） | Range | Verified | [1][2][3] |
| 叶柄/托叶 | 「叶柄长2-3.5厘米」（三源——差分句「叶柄细长」vs spectabilis 1.5–2cm）；托叶膜质线状披针形早落、**边缘有疏生腺齿**（FRPS——vs spectabilis 无腺记载微分化记档） | Range+Qualitative | Verified | [1][2][3] |
| **花期/果期** | **「花期4-5月，果期8-9月」（FRPS）**＝ Fl. Apr–May, fr. Aug–Sep（FOC/Bean's）；中国池实窗花期 3 月中–4 月中主窗（华北 4 月上中）+ 5 月尾、**果挂 8 月中–11 月中长尾** | Range | Verified | [1][2][3]+[4] 时点链 |
| **果** | **「果实近球形，直径1-1.5厘米，红色，萼洼梗洼均下陷，萼片多数脱落，少数宿存」（FRPS）**＝ Pome red, subglobose, 1–1.5 cm, impressed at apex, with cavity at base; fruiting pedicel 2–3 cm（FOC）＝ Bean's yellow-brown to red 1–2 cm, colour varies by clone（变幅记档）；照片双问红-橙红 + 顶凹可见 + 樱桃级 | Range | Verified | [1][2][3]+[8] 双问 |

## 3. 轮廓与比例

- 冠形: **直立椭圆-卵形读向（弱承重）**：A 帧 Q1 单读「upright-oval to irregular crown, width ≈ or slightly less than height」+ 直立四证推断——文字零冠形句（同 spectabilis 缺口）；生产主形 = 直立椭圆冠（Step 1 定整形准入口径）。
  - Form: Qualitative｜Evidence Status: Inferred｜Source: [6] 双问之一读+[1][2][3] 直立推断
- 枝姿: **直立（四证承重——本资产最大骨架差异面）**：FRPS「树枝直立性强」+「树姿直立」+ Bean's「erect branches」+ A 帧双问一致（主枝角 >直立 45° 陡向）——**vs spectabilis「斜伸-开张 30–60° 梢端上翘」：苹果属内枝姿谱位分化（直立 vs 开张）——Crown/骨架参数面分化输入**。
  - Form: Qualitative｜Evidence Status: Verified｜Source: [1][2][3]+[6] 双问
- 干型: FRPS「小乔木」单干口径 + A 帧多干细干弱读单证（栽培变体读向）——工程口径 Step 1（Unknown 记档不阻塞）。
  - Form: Qualitative｜Evidence Status: Unknown（干型变体）/Verified（小乔木体型）｜Source: [1]+[6] 弱读
- 体量带: 2.5–5m 三源同值（无上限分歧——比 spectabilis 8m 上限口径更收敛）；照片仰拍 4–8m 弱读无参照不承重——**生产锚 2.5–5m 全带（heightDomain 逐槽第三例——mume 5.5 锚/spectabilis 复制先例沿承）**。
  - Form: Range｜Evidence Status: Verified｜Source: [1][2][3]

## 4. 结构层级（花序结构 = identity 承重）

- 层级: 干→大枝→小枝→花序/叶——骨架机制 = 家族共性承接（broadleaf.md + tree3a @1.0 + spectabilis @1.0），本节只记差异面。
- **花序结构（伞形聚簇——团簇卡消费第三例判定输入）**: **顶生伞形总状、4–7 朵、集生于小枝顶端、花序径 4–6cm**——三源原句同构（FRPS「伞形总状花序」/FOC「umbel-like corymb」/Bean's「corymbs」）+ 照片双问同向（umbel-like fan 聚簇）——**与 spectabilis 伞房近伞形 4–6 朵高度同构 +1 朵上延 → 团簇卡方法复制第三例成立候选（参数面 = 朵数带 4–7 + 簇径 4–6cm + 花径 4cm 档 + 直立骨架冠面），归 Step 1**。
  - Form: Value+Range｜Evidence Status: Verified｜Source: [1][2][3]+[6][7] 双问；承接 [5]
- **朵姿（长梗斜展 + 微垂端——spectabilis 式承接验证成立）**: 花梗 2–3cm（≈1× 花径——花径 4cm 档下梗花比小于 spectabilis 4–5cm 花径同梗长）斜展辐射、盛花/果重微垂端（照片双问「outward and slightly upward / radially outward, gently arching」）；非下垂（FRPS 无「下垂」语——halliana 专属反证承接）非贴枝——**斜展聚簇读向 = spectabilis 布局同式**。
  - Form: Qualitative｜Evidence Status: Verified（照片双问）｜Source: [6][7] 双问+[1] 反证；承接 [5]
- 着花位与花量: 花序集生小枝顶端（FRPS「集生于小枝顶端」直句——顶生聚簇文字直证强于 spectabilis 照片推断）；花量 = 密集（FRPS「花朵密集」+ Bean's「copious blossom」双源文字 + 照片满冠读向——绝对档 Step 1）。
  - Form: Relative｜Evidence Status: Verified（文字双源）/Inferred（绝对档）｜Source: [1][3]+[6][7] 读向
- 果序结构: 果梗 2–3cm（FOC——vs spectabilis 3–4cm 先端肥厚：短 1cm 且无肥厚句）；果期聚簇保持（照片簇挂 3–8 果/组双问同向）。
  - Form: Range｜Evidence Status: Verified（果梗）/Inferred（聚簇保持照片双问佐证）｜Source: [2]+[8] 双问

## 5. 材质与表面（差异面）

### 5.1 花色与花量（blossom 卡色锚·蕾 carmine → 开浅粉粉白双色）

- 花色域: **蕾 carmine 深粉 → 开浅粉-粉白（外深内浅双色）——粉系主花色族内首例**——FRPS「粉红色」/FOC「pink」/Bean's「pink; buds carmine」三源 + 照片双问（外缘软粉 (238,205,218) R−G≈33 / 瓣心近白 (250,248,246) R−G≈0–2 / 蕾 (230,160,185)→(230,180,200) R−G≈50–70 / 远距冠层混相 (215,205,205)–(225,210,210) R−G≈10–15）——**色谱链落点：近观开瓣主读 R−G≈30–35（cerasifera 20 与 persica 36 带间——粉系新带输入）+ 蕾端 50–70（spectabilis 蕾 60 同档）+ 心端近白——带与口径成对标定纪律承接，Step 1 落带**；vs spectabilis 蕾粉开白（白主调）——**白↔粉 = 本资产主分化参数面（013.5 评估结论验证成立）**。
  - Form: Qualitative｜Evidence Status: Verified（三源+照片双问）｜Source: [1][2][3]+[6][7] 双问
- 花型: 单瓣 5 近圆瓣带短爪（照片双问主形近圆/圆卵——窄椭圆并载变幅）、平展浅杯（B 帧读向）；瓣 ca.1.5cm、花径 ca.4cm。
  - Form: Value+Range｜Evidence Status: Inferred（瓣数）/Verified（瓣形/花径）｜Source: [1][2][3]+[7] 双问
- 萼位（近景点候选）: **萼多数脱落稀宿存（果期）**——花期萼形态三源（三角卵形-披针形 5–8mm 白绒毛）；萼色 Unknown（红紫单证弱读）；花梗红调照片双问弱承重（近景弱表达位候选——mume 亚像素纪律沿承）。
  - Form: Value+Qualitative｜Evidence Status: Verified（形态/脱落性）/Unknown（色）｜Source: [1][2][3]+[7] 弱读
- 花期物候: **花叶同放（cerasifera 型第三例双卡选型输入——双帧四读照片承重）**：default 卡 = 叶主视觉 + blossom 卡 = 盛花粉花 + 幼叶同在（叶量两读 10–50% 分歧带——结论同放一致）；无裸枝满壳态（同 spectabilis 两型语义）。
  - Form: Qualitative｜Evidence Status: Verified（照片双帧四读）｜Source: [6][7] 双问
- 花量级: 密集（FRPS「花朵密集」+ Bean's「copious blossom」双源——强于 spectabilis 单源；绝对档 Step 1）。
  - Form: Relative｜Evidence Status: Verified（定性双源）｜Source: [1][3]+[6][7]
- 芳香: 无香源句（Unknown 弱位——不建模记档）。

### 5.2 叶色与叶面（foliage 卡锚）

- 叶色: 嫩叶被短柔毛下面较密老时脱落（FRPS——被毛义）；成长叶色无直句（三源同缺）——**中绿工程档 Step 1（文字缺口记档）**；**新叶微红褐调弱倾向**（照片双问存在性同向、强度分歧——vs spectabilis 三读纯绿否定性：两物种分化点；弱表达档 Step 1 终裁）；秋叶色 Unknown（家族共性承接落叶季相）。
  - Form: Qualitative｜Evidence Status: Unknown（成叶色文字）/Inferred（新叶微红褐弱倾向）｜Source: [1]+[7] 双问
- 叶形齿系: 长椭圆-椭圆 5–10 × 2.5–5 cm（≈2.0–2.7:1——大一档谱位同）+ **尖锐锯齿**（FRPS 差分句「锯齿稍锐」——vs spectabilis 紧贴细锯齿：缘齿读向分化）；先端急尖或渐尖、基部楔形稀近圆形。
  - Form: Range+Qualitative｜Evidence Status: Verified｜Source: [1][2][3]
- 叶柄: 2–3.5cm（三源——差分句「细长」vs spectabilis 1.5–2cm）；托叶有疏生腺齿（FRPS——微分化记档）。
  - Form: Range｜Evidence Status: Verified｜Source: [1][2][3]

### 5.3 干皮相（语言位判定输入·弱证据——spectabilis 同型）

- 树皮: **三志书零树皮描述句（FRPS/FOC/Bean's——与 spectabilis 完全同型缺口）**；照片弱读：A 帧「灰-灰褐、较光滑」（Q1 弱读）+ 上海帧「dark, textured」张力弱读——**灰-灰褐较光滑倾向（不承重档）**；**小枝端三源 Verified**：「小枝细弱圆柱形，嫩时被短柔毛，老时脱落，**紫红色或暗褐色，具稀疏皮孔**」（FRPS）＝「purplish or dark brown, terete, slender」（FOC）＝「Branchlets slender, brown」（Bean's）——**苹果属小枝色身份点承接验证成立（spectabilis「老时红褐-紫褐」同系）**；冬芽暗紫色卵形先端急尖（FRPS+FOC+Bean's）。**语言位判定输入（Step 1）**：与 spectabilis 干皮证据结构完全同型（零文字 + 灰褐光滑弱读 + 小枝红褐端）——**spectabilis 皮语言变体直接复制（最简路径）or 第 19 系变体两开口均成立——Step 1 弱证据处置**。
  - Form: Qualitative｜Evidence Status: Unknown（干皮文字）/Inferred（照片弱读）/Verified（小枝色三源）｜Source: [1][2][3]+[6][8] 弱读

## 6. 变体范围（口径排除）

- 不消费变体: ①**栽培品种群**（FRPS 原句七名：热花红、冷花红、铁花红、紫海棠、红海棠、老海红、八楞海棠——果树品种域外；Bean's 果色克隆变异谱为其表现记档）；②**重瓣变体**——无记载（FRPS 零变种行 + Bean's no cultivars——**本种无重瓣记录，排除面比 spectabilis 干净**）；③**垂丝海棠 *M. halliana***（五重差分原句引用承接 spectabilis @1.0——不重拉）；④***M. robusta* 近缘杂交类**（FRPS 原句「果形较大，果梗细长，萼片无毛，部分宿存或脱落」——baccata × prunifolia 推断，域外记档）；⑤**北美现代观赏海棠品种群**（志书外园艺品种自动域外——spectabilis 承接）；⑥**通名泛指群**（「海棠」园艺泛指——钉死 FRPS 条目名「西府海棠」）。
  - Form: Qualitative｜Evidence Status: Verified｜Source: [1][2][3]+承接 [5]
- 株内变体带: 蕾 carmine→开浅粉双色时相（株内时序变幅——卡色链双色读向依据）；聚簇朵数 4–7 = 花序变幅带；花瓣近圆/窄椭圆两形并载 = 瓣形变幅带（照片主形近圆）；新叶微红褐调端 = 幼叶色变幅；果色红-橙红端 + Bean's 克隆变幅谱（黄绿-红晕端——品种群幅度不入种级）。
  - Form: Range+Qualitative｜Evidence Status: Verified｜Source: [1][2][3]+[6][7][8]

## 7. 远近景保留优先级（差异面读向）

- 远景/中距剪影（身份第一读向）: **春季 4 月上中粉花满树 + 嫩绿叶同框的直立椭圆冠（花叶同放——绿底粉花读向，直立小体量 vs spectabilis 开张 8m 大体量——双分化剪影）**；蕾 carmine × 开浅粉双色在冠层呈现粉白-粉渐层（粉主调——族内粉系主花色首读向）。
- 中距: 伞形聚簇 4–7 朵结构 + 花梗斜展朵姿（聚簇几何——spectabilis 同式 +1 朵）+ 花密（copious 文字）+ 幼叶嫩绿（微红褐端弱）同在；直立枝姿冠形。
- 近景: ca.4cm 花径 + 近圆瓣短爪 + 外深内浅双色（缘粉/心白）+ 蕾 carmine + 雄蕊约 20 瓣稍短 + 花梗红调 + 小枝紫红-暗褐 + 长椭圆大叶尖锐锯齿 + 果期红果 1–1.5cm 顶凹基洼满枝（若建模——照片满枝醒目读向）。
- 不消费: 栽培品种群七名、*M. robusta*、halliana、北美品种群、果色克隆变幅端、果味酸甜（文字记档）、芳香（无源）、新叶红褐强调档（弱倾向不承重）、秋叶色（Unknown）。

## 8. 来源证据

| # | 来源 | 类型 | URL/文献 | 检索日期 | 覆盖面 |
|---|------|------|----------|----------|--------|
| 1 | 《中国植物志》第 36 卷 西府海棠条目 11（iplant FRPS 数据端点全文；key=Malus × micromalus——**键名须带 ×**〔无 × 键返回空、*M. micromalus* 被物种页判错拼〕；任务书锚 FRPS 36:386 一致〔frpslink 第36卷 386 页〕） | 植物志 | https://www.iplant.cn/ashx/getfrps.ashx?key=Malus%20%C3%97%20micromalus | 2026-10-03 | 小乔木 2.5-5m 树枝直立性强/小枝细弱紫红暗褐稀疏皮孔/冬芽暗紫/叶长椭圆-椭圆 5–10×2.5–5 尖锐锯齿/柄 2–3.5 托叶腺齿/伞形总状 4–7 朵集生顶端梗 2–3cm/花径约 4cm/萼 5–8mm 与萼筒等长或稍长/瓣近圆或长椭圆 1.5cm 短爪粉红/雄蕊约 20/果近球 1–1.5cm 红萼洼梗洼均下陷萼片多数脱落少数宿存/花期 4–5 果期 8–9/产辽冀晋鲁陕甘滇 100–2400m/**果树及观赏树·树姿直立花朵密集·果味酸甜·品种七名·砧木抗旱**/spectabilis 差分五点/Rehder 杂交推断 |
| 2 | FOC Vol.9 — *Malus × micromalus*（iplant FOC 数据端点） | 植物志 | https://www.iplant.cn/ashx/getfoc.ashx?key=Malus%20%C3%97%20micromalus | 2026-10-03 | Trees small to 2.5–5 m/branchlets purplish or dark brown/buds dark purple/Corymb umbel-like 4–6 cm 4–7-flowered/pedicels 2–3 cm villous/**花径字段「Flowers ca. 4 mm in diam.」单位错误句**（D38 终审——与瓣 1.5cm×5 ≈4cm 算术矛盾，013.5 简表如实转写）/petals pink suborbicular or narrowly elliptic ca. 1.5 cm shortly clawed/stamens ca. 20/Pome red 1–1.5 cm impressed at apex cavity at base/fruiting pedicel 2–3 cm/**sepals caducous or a few persistent**/Fl. Apr–May fr. Aug–Sep/2n=34*,51*/十省 commonly cultivated/hybrid comment |
| 3 | Trees and Shrubs Online (Bean's) — *Malus × micromalus* 专论（**有效 slug = malus-x-micromalus**；× 编码与 micromalus 明文 slug 均 404 记档） | 园艺权威专论 | https://www.treesandshrubsonline.org/articles/malus/malus-x-micromalus/ | 2026-10-03 | Small tree to 5 m **erect branches**/branchlets slender brown/leaves 5–10×2.5–5 serrate/**flowers roughly 4 cm across Apr–May in 4–7-flowered corymbs**/**petals pink; buds carmine**/stamens ca. 20/styles 5/**sepals persist on some fruits but not others — a distinguishing feature**/fruit yellow-brown to red subglobose 1–2 cm Aug–Sep colour varies by clone/eaten fresh or dried in China/**virtues vigour and copious blossom rather than fruit size**/presumed spectabilis × baccata/中国长期栽培 rootstock + ornamental + fruit/1845 Siebold 引欧 1914 Wilson 再引/USDA 4–8 RHS H6/no cultivars |
| 4 | iNaturalist API 中国池（**taxon 1456986 = *Malus × kaido***〔taxa 端点核验 rank hybrid active，preferred common "Kaido crabapple"〕+ place 6903；158 条元数据三页） | 观测元数据 | https://api.inaturalist.org/v1/observations?taxon_id=1456986&place_id=6903 | 2026-10-03 | 花期时点链（02-25 北京芽态早端 / 03-13 武汉 / 03-19–20 江南窗 / 03-24 北京 / 04 上中北京集中 / 04-25 兰州 / 05 月中尾窗）+ 果期帧链（08-09/08-14 西宁 / 09-06 青岛 / 09-10/12/16 北京 / 09-23 上海 / 10-06/22/27 / 11-06/07/14 北京——实挂至 11 月中）+ 照片端点 |
| 5 | spectabilis Reference Spec @1.0（**引用承接条目——最近同类先例**） | 项目内先例/Spec | docs/research/spectabilis-reference.md | 2026-10-03 | 团簇卡复制第二例参数面（朵数带 4–6 + 簇径 4–6cm + 大花疏松聚簇）/斜展聚簇朵姿/花叶同放 cerasifera 型第二例双卡机制/heightDomain 复制第二例/halliana 五重差分原句（梗下垂紫色/花粉红/果梨形紫 6–8mm 萼脱落/花期 3–4 月）/苹果属萼宿存对照端/家族共性面全链（yedoensis/cerasifera/persica/mume @1.0 + broadleaf.md + tree3a） |
| 6 | iNaturalist obs（北京理工大学中关村校区 2024-04-06）· photo 363629298 | 照片（双问承重 A·整树/冠形/枝姿/花叶时序） | https://inaturalist-open-data.s3.amazonaws.com/photos/363629298/medium.jpg | 2026-10-03 | 整树仰拍帧: 直立椭圆-不规则冠宽≈或略小于高/**主枝陡直 >45°（双问一致——直立枝姿照片承重）**/**花叶同放非裸枝（双问一致；叶量 40–50% vs 10–30% 两读分歧——比例不承重）**/远距花色粉白-白带粉蕾（(215,205,205) R−G 10 / 粉晕 vs 白+粉蕾两读微张力记档——近观 B 帧双色结构解释）/干灰-灰褐较光滑（Q1 弱读不承重）/多干细干弱读单证 |
| 7 | iNaturalist obs（北京 2022-04-16）· photo 611903848 | 照片（双问承重 B·花序近观/瓣形/花色域） | https://inaturalist-open-data.s3.amazonaws.com/photos/611903848/medium.jpg | 2026-10-03 | 花序近观帧: **4–6 朵/簇 + 最大簇 6–7 伞形辐射顶生聚簇（双问一致）**/**花梗红调 1–2× 花径斜展辐射外张 + 重力微垂端（双问一致）**/**瓣近圆/圆卵主形（双问一致——窄椭圆零读）**/**外深内浅双色（双问一致：缘 (238,205,218) R−G 33 / 心 (250,248,246) R−G 2）**/**蕾深粉 (230,160,185)/(230,180,200) R−G 70/50 暗于开瓣（双问一致）**/**花叶同放幼叶同在（双问一致）**/**新叶绿带红褐调（存在性同向、强度 distinct vs slight 分歧——不承重建模）**/5 瓣浅杯（单读）/蕊淡黄花药亮黄（单读弱证）/萼红紫（单证弱读） |
| 8 | iNaturalist obs（北京 2026-09-10）· photo 733489708 | 照片（双问承重 C·果期近观） | https://inaturalist-open-data.s3.amazonaws.com/photos/733489708/medium.jpg | 2026-10-03 | 果期近观帧: **红-橙红果 (170–190,40–60,45–60)/(190,60,45)（双问一致）**/**顶凹 dimple 可见（双问一致）**/簇挂 3–8 果/组、25–35 果满帧（双问一致）/樱桃级 1–1.5cm 读（Q2）/叶健康绿满枝/**满枝醒目 heavily laden 观赏性强（双问一致——果账目显著性证据）**/果顶宿存干萼少数端读向（Q1） |
| 9 | 佐证/弃用帧组 | 照片（单问/弃用记档） | 739351559（上海威海路 2026-09-23——枝干仰拍无果，判读 1 次后弃）｜482425546（浙江海宁 2023-03-19——下载 318 字节截断弃，photo-verification §4）｜其余下载帧快筛未判读（598651580/598651628/363629324/632952475/634766100/397974741/397974758/552092920 共 8 帧——承重槽已满） | 2026-10-03 | 单问/快筛不承重；帧池留 docs/research 临时目录外（系统 temp mm_photos/——不进仓库） |

锚句（正文已逐句引用，此处存查证端点）: [1]「小乔木，高达2.5-5米，树枝直立性强；小枝细弱圆柱形，嫩时被短柔毛，老时脱落，紫红色或暗褐色，具稀疏皮孔；冬芽卵形，先端急尖，无毛或仅边缘有绒毛，暗紫色。」「叶片长椭圆形或椭圆形，长5-10厘米，宽2.5-5厘米，先端急尖或渐尖，基部楔形稀近圆形，边缘有尖锐锯齿，嫩叶被短柔毛，下面较密，老时脱落；叶柄长2-3.5厘米；托叶膜质，线状披针形，先端渐尖，边缘有疏生腺齿，近于无毛，早落。」「伞形总状花序，有花4-7朵，集生于小枝顶端，花梗长2-3厘米，嫩时被长柔毛，逐渐脱落；苞片膜质，线状披针形，早落；花直径约4厘米；萼筒外面密被白色长绒毛；萼片三角卵形，三角披针形至长卵形，先端急尖或渐尖，全缘，长5-8毫米，内面被白色绒毛，外面较稀疏，萼片与萼筒等长或稍长；花瓣近圆形或长椭圆形，长约1.5厘米，基部有短爪，粉红色；雄蕊约20，花丝长短不等，比花瓣稍短；花柱5，基部具绒毛，约与雄蕊等长。」「果实近球形，直径1-1.5厘米，红色，萼洼梗洼均下陷，萼片多数脱落，少数宿存。花期4-5月，果期8-9月。」「产辽宁、河北、山西、山东、陕西、甘肃、云南。海拔100-2400米。」「为常见栽培的果树及观赏树。树姿直立，花朵密集。果味酸甜，可供鲜食及加工用。栽培品种很多，果实形状、大小、颜色和成熟期均有差别，所以有热花红、冷花红、铁花红、紫海棠、红海棠、老海红、八楞海棠等名称。华北有些地区用作苹果或花红的砧木，生长良好，比山荆子抗旱力强。」「本种与前列的海棠花 M. spectabilis (Ait.) Borkh. 极近似，其区别在叶片形状较狭长，基部楔形，叶边锯齿稍锐，叶柄细长，果实基部下陷。据 A. Rehder 推断，本种是由山荆子和海棠花杂交而成 ( M. baccata × M. spectabilis )。」｜[2] "Trees small, to 2.5–5 m tall." "Corymb umbel-like, 4–6 cm in diam., 4–7-flowered; pedicels 2–3 cm, villous when young." "Petals pink, suborbicular or narrowly elliptic, ca. 1.5 cm, shortly clawed." "Pome red, subglobose, 1–1.5 cm in diam., impressed at apex, with cavity at base; fruiting pedicel 2–3 cm; sepals caducous or a few persistent." "Fl. Apr–May, fr. Aug–Sep."｜[3] "A small tree to 5 m with erect branches." "Flowers roughly 4 cm across, blooming April–May in China and the UK, in 4–7-flowered corymbs" + "copious blossom, clear pink from carmine buds"（D38 终审措辞修正——无独立 Petals are pink 句） "Sepals … persist on some fruits but not others — a distinguishing feature." "Fruit yellow-brown to red, subglobose, small at 1–2 cm diameter, ripening August–September. Descriptions of colour vary from red to yellow-green to yellow blushed red, likely depending on clone. The fruits are eaten fresh or dried in China. Ornamentally, its main virtues are vigour and copious blossom" + fruits "small but not minute"（D38 终审核验措辞——非否定句结论不变）｜[6]–[8] 照片双问记录见下表。

### 照片来源明细（一行化）

| 槽位 | 文件/端点 | 来源/许可 | 承重结论（一行） | 双问/分歧记档 |
|------|------|-----------|------------------|----------|
| 整树/冠形/枝姿/时序（承重 A） | photo 363629298（北京理工 2024-04-06） | iNaturalist | 直立椭圆冠宽≈或略小于高·主枝陡直 >45°·**花叶同放非裸枝**·远距粉白混相 R−G 10–15·干灰褐较光滑（弱读） | 双问一致（Q1 冠形/直立/同放/远距色 + Q2 叶在/裸枝/同放确认/色调/枝角逐位同向）；**分歧记档**：叶量 40–50% vs 10–30%（不承重）+ 远距色「粉白晕」vs「白+粉蕾」（微张力——B 帧双色结构解释，近观承重）——承重 |
| 花序近观（承重 B） | photo 611903848（北京 2022-04-16） | iNaturalist | **4–6 朵/簇（最大 6–7）伞形辐射聚簇**·梗红调 1–2× 花径**斜展+微垂端**·**瓣近圆主形**·**外深内浅双色（缘 R−G 33/心 R−G 0–2）**·**蕾深粉 R−G 50–70**·**花叶同放**·幼叶微红褐调（弱） | 双问一致（Q1 聚簇/梗/瓣形/双色/蕾深/幼叶 + Q2 计数/瓣形四选一/深浅分区/RGB/新叶/梗色逐位同向）；**分歧记档**：新叶红褐强度 distinct vs slight（存在性同向、强度不承重）；萼色/蕊色/瓣数 5 单读弱证不承重——承重 |
| 果期近观（承重 C） | photo 733489708（北京 2026-09-10） | iNaturalist | **红-橙红果 RGB(190,60,45) 端**·**顶凹可见**·簇挂 3–8 果·25–35 果满帧·樱桃级 1–1.5cm·**满枝醒目观赏性强**·果顶干萼少数端 | 双问一致（Q1 果色 RGB/顶凹/数量/排列/观赏印象/尺寸相对 + Q2 色调/顶凹/计数/排列/观赏印象/尺寸档逐位同向）——承重 |
| 枝干帧（弃用） | photo 739351559（上海 2026-09-23） | iNaturalist | 枝干仰拍无果——判读 1 次后弃（dark textured bark 弱读张力记档不承重） | 单问弃用 |
| 截断弃用 | photo 482425546（浙江海宁 2023-03-19） | iNaturalist | 318 字节截断（photo-verification §4 不入证据链） | 通道失败记档 |
| 快筛未判读 | 8 帧（济南泉城公园×2 / 未来科学城 / 北京海淀 / 武汉×2 / 西宁果期 / 北京海淀 2026） | iNaturalist | 承重槽已满不双问（帧池存系统 temp） | 快筛非承重 |
| 时点链（快筛） | 158 条池内花期 30+ 帧 + 果期 15+ 帧 | iNaturalist | 花期实窗 3 月中–4 月中主窗 + 5 月尾；果挂 8 月中–11 月中 | 快筛不判读（时点承重仅用元数据日期） |

照片通道记档（一行化）: iNat API 可用（taxon 1456986 + place 6903 三页 158 条；per_page=100 全字段超时截断一次——降 per_page=30 分页解决）；analyze_image 远程 URL 判读 7 次全成功零限流（承重 3 帧六读 + 弃帧 1 读）；image-search MCP 空参误触 1 次无产出（spectabilis 先例同型）；frps.iplant.cn 直连域名 ENOTFOUND + getfrps.ashx 无 × 键返回空（× 键成功）+ Bean's × 编码/micromalus 明文 slug 404（malus-x-micromalus 有效）——三志书文字线全达。

## 终审记录（一行）

（主代理 D38 采样终审后回填——建议抽样框：花径约 4 厘米 / 4–7 朵三源 / 瓣粉近圆 1.5cm 短爪 / 果红 1–1.5cm 顶凹基洼萼多数脱落 / 2.5–5m 直立 / 叶 5–10×2.5–5 尖锐锯齿 + 照片双问 B 帧花色域）
