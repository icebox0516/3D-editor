# pittosporum Reference Spec

Spec Version: 1.0（2026-10-05 落盘）
Domain: plant
Asset: asset_shrub_pittosporum（海桐〔正名，FRPS 35(2):6 条目 3「3．海桐（花镜）图版1：4」〕＝海桐科 Pittosporaceae 海桐属，*Pittosporum tobira* (Thunb.) W. T. Aiton in Hort. Kew. ed. 2, 2: 37. 1811〔FRPS 异名列 *Evonymus tobira* Thunb. 1780——历史异名曾置 *Evonymus* 拼写域，与 014.1 冬青卫矛无实质亲缘，记档防混〕；FOC **Vol.9 (2003)** Pittosporaceae 条目 3；iNat taxon 78592 species active〔observations_count 24987〕；英文名 Japanese Pittosporum / Japanese Cheesewood / Mockorange / Australian Laurel〔NC State/iNat〕）
Updated: 2026-10-05
调研执行: 通用子代理 · asset-research 技能 · Research Gate 判定 = 强制调研·差异面聚焦（T014.2 任务书 8 条差异面钉死——海桐科首例/挂点律差分/花身份裁定/银边变体卡）。文字线 FRPS 种级（35(2):6）+ FOC 种级（Vol.9）+ FOC 海桐属属级（叶序挂点律承重）+ Bean's + NC State + FRPS 光叶海桐 P. glabratum 差分（35(2):11）+ 宣城林业局园林植物配置页（中文弱补·政府源直句核验）+ iNat API（taxa 核验 + 中国池 145 条 research grade 全年分布元数据）；**关键修正两项：花期任务书预期 4–6 月 → 主锚 4–5 月（FOC 3–5 / NC State 4–5 / 宣城 5 月三源重叠带，6 月端无源支持）、株高志书口径 6m 两型并载（vs 任务书「灌丛态典型值 vs 小乔木化上限」双口径分置裁定）**；照片线 iNat 中国池 + image-search 双通道快筛 10 帧候选（弃用 3 非目标帧 + 4 特写/截断帧降级佐证），**承重双问 3 帧株型/花/果**（P1 上海佘山自然灌丛 + P2 长沙花帧 + P3 宁波开裂果帧——快筛问 + 结构化验证问两次独立远程判读，提示词互不泄露；本地像素通道不可用——通道替代记档承 014.1）；zh.wikipedia 000 金丝雀不可达（承 euonymus @1.0 记录）；**RHS 三通道未命中（搜索页 SPA 无服务端渲染 + 两个 API 猜测端点均落 error page）——止损记档，英文权威由 Bean's + NC State 双源承担**；台湾林务局 nativetree 超时未命中（搜索聚合句「台湾花期 6–8 月」不可直接溯源——弱读记档不入锚）；百度百科/baijiahao 重定向错误页（承先例）；详细快筛过程归任务完成记录
调研范围声明: **差异面 Spec（承 euonymus @1.0 差异面组织——灌木族第二例）**——只调研任务书钉死的 8 条差异面（体量双口径/基部分枝/叶序叶形/花账目/果账目/干皮/银边变体/排除链）；家族共性面（骨架机制/叶卡方法/材质/风动/表示链/LOD 体系）与灌木族结构语言基线不重复调研，以引用承接：`docs/research/euonymus-reference.md`（@1.0——**灌木族首成员/族内结构语言基线主承接**：多干丛生身份轴 + 修剪双形消费语义 + 差异面 Spec 组织先例）+ `docs/research/osmanthus-reference.md`（@1.0——常绿革质光亮叶谱位）+ `docs/procedural-assets/precedents/broadleaf.md`（阔叶域骨架/叶卡方法）+ 族链 Spec 体系

## 消费摘要（Step 1–4 默认只读本节）

身份与定名口径: 海桐 = **海桐科 Pittosporaceae 海桐属常绿灌木或小乔木**（「常绿灌木或小乔木，高达6米」FRPS＝「Shrubs or small trees to 6 m tall」FOC＝「evergreen, bushy shrub of stiff habit, sometimes 20 or more ft high」Bean's＝「attractive fast growing evergreen shrub」NC State）；原产日本南部/琉球/朝鲜南部/中国（FOC「Native in N Taiwan; introduced in Fujian, Guangdong, Guangxi, Guizhou, Hainan, Hubei, Jiangsu, Sichuan, Taiwan, Yunnan, Zhejiang [native to S Japan and S Korea]」+ Bean's「Native of Japan, the Ryukyus, Formosa, Korea, and China; first introduced to Kew in 1804」）——**任务书锚句独立重拉核验通过：FRPS 35(2):6「分布于长江以南滨海各省，内地多为栽培供观赏；亦见于日本及朝鲜」逐字一致**；滨海语境工程侧证 = NC State「tolerates drought, heat, and salt/salt spray — ideal for sandy coastal locations」+ 宣城页抗污染防尾气植物列表。**族内身份轴：灌木族第二成员（014.1 冬青卫矛后）+ 海桐科/属首例 + 常绿 + 叶假轮生聚顶（族内唯一轮盘挂点）+ 花 Showy（族内首例花入视觉身份的常绿灌木）+ 滨海绿篱/球状造型消费态。**［Verified，[1][2][4][5][7]］

**体量双口径（灌丛态典型 vs 小乔木化上限——任务书 heightDomain 上探裁定的输入）**: **志书锚「灌木或小乔木，高达6米」（FRPS＝FOC 双源逐字同）为两型合并上限**——6m = 小乔木化/野生老株语境（Bean's「sometimes 20 or more ft high」〔6m+〕+ 地中海 Lokrum「spreading bushes 20–25 ft high」互证同档）；**西方典型灌丛带 = NC State「Height: 8 ft. – 13 ft. / Width: 4 ft. – 8 ft.」（株高 2.4–4m × 冠幅 1.2–2.4m）**；**照片灌丛态双读 1.2–1.5m × 1.5–2m（P1 上海佘山自然灌丛帧）**。采信读向：**灌丛态典型 1.5–4m（志书 6m 为上限非典型）、heightDomain 灌木带 [0.6,2.2]m 内消费取值为主、上探档有志书级空间（6m 小乔木化 = 老株/单干语境域外记档）**；消费绿篱/球态照片带 0.8–1.5m（海桐球公园帧 + P1 灌丛帧下端）——**绿篱档绝对档位无直句源（Unknown 归 Step 1；宣城「作绿篱或盆栽」语义级）**。冠幅典型 ≈ 高的 0.7–1 倍（NC State 带内比例 + P1 高 1.2–1.5×宽 1.5–2m 宽略大于高）。［Verified（6m 上限双志书 + 西方典型带）/Inferred（消费绿篱档/高宽比），[1][2][4][5]+照片 P1/P4］

**基部分枝习性（与 014.1 冬青卫矛「多干 = 种级自然默认」对照）**: **多干丛生倾向成立但证据强度略弱于冬青卫矛——无志书「丛生」直句，三源定性 + 照片承重**：Bean's「**bushy** shrub of stiff habit」（bushy 丛生读向）+ NC State Habit「**Dense, Erect, Mounding, Rounded, Spreading**」+ P1 照片双读「multi-stemmed (5–7 basal stems)」——**判读：多干丛生 = 自然默认态（Inferred 级——冬青卫矛为 Verified 级，本种无种级直句但三通道一致）；单干小乔木化 = 老株语境（「小乔木」两型并载 FRPS/FOC + Bean's 20ft+ 老株），非品种语境（vs 冬青卫矛北海道黄杨反向对位）**。**结构机理锚（NC State「Stems have sympodial growth」合轴分枝）**：枝顶花序终止→侧芽接续→每段枝顶成叶簇——与「叶聚生于枝顶」自洽，解释多干分叉与圆头丛姿的成因（Step 1 骨架语言输入）。干数绝对档无源（照片弱读 5–7，归 Step 1）；「stiff habit」（Bean's）+ Erect（NC State）= 枝硬直斜出读向；分枝角绝对值全源零句 Unknown。**枝叶近地面（P1 照片「foliage nearly to ground」双问一致 + 台湾搜索聚合「下枝覆地」弱读不可溯源记档）——vs 乔木族高位分枝，绿篱密实底部的照片级依据。**［Inferred（多干默认态/枝硬直/枝叶覆地）/Unknown（干数绝对档/分枝角），[4][5]+照片 P1］

**叶（叶序挂点律差分承重 + 倒卵革质全缘反卷微凹先端）**: **叶序 = 互生、外观假轮生聚顶（族内唯一轮盘挂点——挂点律差分主锚）**：「叶聚生于枝顶，二年生」（FRPS 种级）+ FRPS 种末裁定句「**簇生于枝顶呈假轮生状**」+ FOC 属级「**Leaves alternate, appearing opposite or pseudoverticillate, usually clustered at branchlet apex**」+ NC State「alternate…**crowded to twig apex**」——**四源一致：互生叶序 + 枝顶簇生呈假轮盘（vs 冬青卫矛整枝均匀对生——叶卡挂点模式结构性差异：轮盘簇顶生 vs 对生连续；Step 1 挂点律输入）。叶形四源**：倒卵形或倒卵状披针形（FRPS）＝ obovate or obovate-lanceolate（FOC）＝ obovate to spatulate（NC State）＝ obovate, blunt or rounded at the tip（Bean's）。**尺寸双层采信（同 014.1 处理）**：核心带「长4-9厘米，宽1.5-4厘米」（FRPS＝FOC **双志书逐字同**——生产锚核心）vs 栽培宽带 Bean's 1.5–4 in × 3/4–1.5 in（3.8–10.2×1.9–3.8cm）＝ NC State 1.5–4″×1–3″（至 10.2×7.6cm 宽端）——核心 4–9×1.5–4 + 宽带上探 10cm 记档。**先端四源**：「先端圆形或钝，常微凹入或为微心形」（FRPS）＝ apex rounded or obtuse, usually emarginate or slightly cordate（FOC）＝ obtuse（NC State）＝ blunt or rounded（Bean's）——**圆钝 + 常微凹 = 身份细节（vs 冬青卫矛钝圆无凹、乔木族渐尖——SDF 叶形差分输入）**。基部窄楔形四源。**叶缘全缘反卷三源**：「全缘，干后反卷」（FRPS）＝ margin entire, revolute（FOC）＝ Entire,「somewhat inrolled」（NC State——**活体亦内卷，非仅干后**）——**全缘反卷 = 与冬青卫矛上半钝齿的族内叶缘差分点**。**叶色光泽**：「上面深绿色，发亮」（FRPS）＝ dark green and shiny adaxially（FOC）＝「dark lustrous green」with a pale midrib（Bean's——中脉淡色单源细节）＝ Green, leathery, glabrous（NC State）——**深绿光亮四源（承 osmanthus/冬青卫矛常绿革质光亮谱位）；叶背色差无直句（Unknown——RGB 归 Step 1）**。侧脉 6–8 对近边缘结合（FRPS＝FOC）；叶柄长达 2cm / ca. 2 cm（FRPS＝FOC；Bean's「tapered to a short stalk at the base」）。**新叶萌发特征（任务书问）**：FRPS「嫩时上下两面有柔毛，以后变秃净」——嫩叶被柔毛后脱落（志书级唯一新叶句）；新叶色差/红芽无源 → Unknown。［Verified（叶序/形/尺寸核心/先端/缘/柄）/Unknown（叶背色/新叶色），[1][2][3][4][5]；叶背色差 Inferred 不立］

**花账目（族内首例「花入视觉身份」的常绿灌木——Showy 权威裁定）**: **花序四源**：「伞形花序或伞房状伞形花序顶生或近顶生，密被黄褐色柔毛，花梗长1-2厘米」（FRPS）＝ umbellate or corymbose, terminal or near so（FOC）＝ terminal umbels（NC State）＝ clusters 2–3 in. wide at shoot ends（Bean's）——**顶生伞形/伞房状伞形花序（vs 冬青卫矛腋生聚伞——着位差分）**。**花色转色四源强**：「花白色，有芳香，后变黄色」（FRPS）＝「white at first, becoming yellow later」（FOC）＝「creamy white and become dull yellowish with age…flowers turn yellow upon pollination」（NC State）＝「creamy white, becoming yellowish with age」（Bean's）——**白→黄转色（同簇新老花双色并存 = P2 照片双读佐证；4–5 月相身份色）**。**芳香四源**：「有芳香」＝ fragrant ＝「smell like sweet orange blossoms」（NC State 橙花香直句）。**花部数值**：花瓣 5 枚倒披针形离生长 1–1.2cm（FRPS＝FOC；NC State「5-petaled」）；单花径 ≈ 2–2.5cm（Bean's「about 1 in. across」单源 + 花瓣长 1–1.2cm 展开推算 Inferred）；花序径 5–7.6cm（Bean's「clusters 2–3 in. wide」＝ NC State「umbel 2–3″」双源——**位段澄清：NC State 2–3″ 指花序非单花，与 Bean's 单花 1″ 不冲突，分置采信**）；**花序朵数无志书直句**——P2 照片弱读 8–12 朵/簇（Inferred 单通道）。**花期（任务书 4–6 月预期修正）**：主锚 **4–5 月**（NC State「late spring (April-May)」+ 宣城「5月开花」+ iNat 中国 4 月下旬–5 月花帧）+ FOC 种级宽窗「Fl. Mar–May」记档（3 月早端 = 南方原生语境）；**6 月端无源支持（台湾 6–8 月为搜索聚合弱读不可溯源——不入锚）**。**可见性权威裁定（任务书点名项）**：NC State「Value to gardener: **Fragrant, Showy**」+「showy fragrant blooms」——**花入 4–5 月相视觉身份（vs 冬青卫矛花 Insignificant——族内花身份裁定反转；白/乳黄花簇 5–7.6cm 顶生 on 深绿冠面 = 远中距可辨，观花夏相资产位）；远距对比度照片读向 medium-high（白簇 vs 深绿冠面）**。［Verified（花序/转色/芳香/瓣数/花期主窗/Showy），[1][2][4][5][7]+照片 P2；单花径/朵数 Inferred］

**果账目（非观果 + 开裂红籽近景细节——栽培结实率低志书级依据）**: **蒴果球形三裂**：「蒴果圆球形，有棱或呈三角形，直径12毫米，多少有毛…3片裂开，果片木质，厚1.5毫米，内侧黄褐色，有光泽，具横格」（FRPS）＝「Capsule globose, angular, ca. 1.2 cm in diam., dehiscing by 3 valves, ± pubescent; pericarp yellow-brown and shiny adaxially, ca. 1.5 mm thick, woody, horizontally striate」（FOC）——**球形（±棱）径 12mm + 3 瓣裂 + 木质果片内面黄褐横格（志书双源）；NC State「Pear-shaped, three-valved capsule…green…matures to brown」+ Bean's「a pear-shaped capsule」的梨形读向记档不承重（球形主锚双志书；梨形 = 未熟+子房柄读向松端）**。**红色种子（黏质）**：「种子多数，长4毫米，多角形，红色」（FRPS）＝「Seeds numerous, red, angular, ca. 4 mm」（FOC）+ FOC 属级「Seeds usually surrounded by **glutinous or greasy material**」（黏质包被——任务书「露出红色黏性种子」读向的志书级支持）+ NC State「Once open at maturity **showy red seeds** are revealed」。**果期**：FOC「fr. May–Oct」宽窗 + NC State Fruit display「Fall」——**果熟/开裂主锚秋季（9–10 月），P3 宁波 9 月开裂果帧佐证**。**视觉显著性权威句（任务书点名 NC State 直引）**：「**often hidden by the foliage and are non-ornamental. Once open at maturity showy red seeds are revealed**」（NC State）——**裁定：果整体非观果（被叶遮）+ 开裂后红籽 showy = 近景细节层，不承担远/中距身份（vs 冬青卫矛果 Showy 粉红蒴果秋季身份——族内果身份差分对位）；FRPS「经长期栽培，雄蕊常表现退化而不育，结实率亦低」= 栽培消费态果出现频率低的志书级依据（Step 4 果卡触发概率输入）**。［Verified（果形/径/裂数/种子/物候/非观果裁定），[1][2][3][5]+照片 P3］

**干皮（嫩枝褐毛皮孔双志书——老干谱系 Unknown）**: 「嫩枝被褐色柔毛，有皮孔」（FRPS）＝「Young branchlets **lenticellate**」（FOC）——嫩枝褐色柔毛 + 皮孔双志书；老干皮色/质地/剥落全源零句 → **谱系 Unknown（承 osmanthus/冬青卫矛同型皮句缺口先例——Step 1 弱证据裁定，近景枝色可按嫩枝褐毛读向取灰褐带）**。［Verified（嫩枝）/Unknown（老干谱系），[1][2]］

**银边园艺变体（'Variegatum' 双源成立——presets 建卡前置）**: **'Variegatum'**：Bean's「**leaves margined with white**」（白边直句）+ NC State 'Variegata'「**Cream-edged**, vigorous to 6′」（乳白边 + 长势至 1.8m）——**银边变体卡证据成立（双源；色域 = 白–乳白边 on 深绿底；RGB 色值归 Step 1/T024 色卡）；RHS 品种名域本会话不可核验（RHS 三通道未命中——'Variegatum' 名按 Bean's 锚定）**。其他变体记档：秃序海桐 var. calvescens（FRPS 下级唯一变种——毛被变体非色叶变体，台闽分布，不入 presets）；'Wheeler's Dwarf'「Compact form, wider, dense mound」（矮密丘——矮篱位候选）；'Compacta'/'Mojo'（白奶油边更耐寒）/'Cream de Mint'（NC State 列名）。［Verified（银边双源），[4][5]；RHS 缺位记档］

**排除链（近缘差分判据——两志书对位）**: ①**光叶海桐 P. glabratum 排除**（FRPS 35(2):11 对位三判据）：嫩枝无毛/全体秃净 + 花序苞片萼片无毛 vs 海桐嫩枝被褐色柔毛 + 花序密被黄褐色柔毛；叶窄矩圆形或倒披针形先端**尖锐** vs 海桐倒卵形先端**圆钝微凹**；蒴果**椭圆形 2–2.5(–3.2)cm 长果**果壳薄 vs 海桐**圆球形 1.2cm** 果片木质——**毛被 + 叶尖 + 果形三判据链（分布两广黔湘山地带 vs 海桐滨海栽培带，同园语境低频共存）**；②**Ternstroemia gymnanthera（红淡比）+ P. heterophyllum 排除**：NC State「often confused with」直句列名（红淡比 = 常绿灌木叶全缘相似但叶小先端钝无微凹、花腋生；异叶海桐 = 叶狭披针形——判据读向记档）；③**柞木混淆无源**（任务书「柞木?」问号——本会话无可验证柞木混淆源，实际文献混淆对 = 上述两类，柞木说不落盘）。④与族内 014.1 冬青卫矛（同绿篱位消费混淆风险）：叶假轮生聚顶 + 全缘反卷 + 花 Showy 顶生 vs 对生 + 钝齿 + 花 Insignificant 腋生——族内差分三轴。［Verified，[1][6][5]；柞木不落盘］

Unknown（不阻塞）: ①**多干干数典型带绝对值**（照片弱读 5–7 + 三源定性——Step 1 按灌木身份轴定档）②**分枝角绝对值**（全源零句——Step 1 按 stiff/Erect 形态词读向）③**绿篱消费档绝对档位**（宣城语义级「作绿篱或盆栽」+ 照片带 0.8–1.5m——无 kknews 型档位直句源，档位归 Step 1 工程域）④**老干皮谱系**（嫩枝褐毛皮孔双志书，老干零句——同型缺口先例承接）⑤**叶背色差**（无 lighter below 类直句——RGB 归 Step 1，不作 Inferred 立）⑥**新叶萌发色相**（仅「嫩时有柔毛后秃净」志书句——色差无源）⑦**单花径精确值**（Bean's 1 in 单源 + 花瓣长推算 ~2–2.5cm——Inferred 级）⑧**花序朵数**（照片单通道 8–12 弱读——无志书锚）⑨**RHS 种页/AGM**（三通道未命中——缺位由 Bean's/NC State 承担记档）⑩**台湾原生花期 6–8 月**（搜索聚合不可直接溯源——弱读记档不入锚）⑪**海桐球商品档级**（搜索标题元数据「公园里常用的常绿灌木球」——档级阶梯归 Step 1）⑫**P3 快筛通道果态项截断**（开裂蒴果由结构化通道 + 文字三源承重——照片果径/瓣数不作数值锚，双问记档透明化）。

## Research Scope

本次生产需确认（差异面 8 条·任务书钉死）: ①体量双口径（志书 6m 两型合并上限 vs NC State 2.4–4m×1.2–2.4m 典型带 vs 照片 1.2–1.5m 灌丛态——heightDomain [0.6,2.2] 取值 + 上探输入）②基部分枝习性（多干丛生 Inferred 级——证据强度对照 014.1 Verified 级记档 + sympodial 结构机理 + 单干小乔木化 = 老株语境）③叶（互生假轮生聚顶四源挂点律差分 + 倒卵/倒卵披针 4–9×1.5–4 核心带 + 圆钝微凹先端 + 全缘反卷 + 深绿光亮 + 新叶仅毛被句）④花账目（顶生伞形/伞房伞形 + 白→黄转色四源 + 橙花香 + 花瓣 5 倒披针 1–1.2cm + 花序 5–7.6cm + 花期 4–5 月主锚修正任务书 4–6 预期 + Showy/Fragrant 权威裁定入视觉身份）⑤果账目（球形 12mm 3 裂 + 红籽 4mm 黏质 + 非观果被叶遮 + 开裂红籽 showy 近景 + 栽培结实率低 + 果期秋主锚）⑥干皮（嫩枝褐毛皮孔双志书/老干 Unknown）⑦银边变体（'Variegatum' Bean's 白边 + NC State 乳白边双源建卡成立）⑧排除链（glabratum 毛被/叶尖/果形三判据 + Ternstroemia/heterophyllum NC State 混淆列 + 柞木无源不落盘 + 族内 euonymus 三轴差分）。家族共性面不重复调研——引用承接 euonymus @1.0（族基线主承接）+ osmanthus @1.0 + broadleaf.md + 族链 Spec。

## 1. 身份

- 定名口径: FRPS 35(2):6 条目 3——「3．海桐（花镜）图版1：4」；*Pittosporum tobira* (Thunb.) W. T. Aiton 1811（基名异体 *Evonymus tobira* Thunb. 1780 列名）；FOC Vol.9 (2003) Pittosporaceae 条目 3（**卷号查证：Vol.9/2003**——任务书「你查证卷号」完成）；iNat taxon 78592 active；英文名 Japanese Pittosporum / Japanese Cheesewood / Mockorange / Australian Laurel。生产标识 asset_shrub_pittosporum（任务书定名）。**族内身份轴：灌木族第二成员 + 海桐科/属首例 + 常绿 + 假轮生聚顶挂点 + 花 Showy + 滨海绿篱/球消费态。**
  - Form: Qualitative｜Evidence Status: Verified｜Source: [1][2][4][5][8]
- 分布与语境: 「分布于长江以南滨海各省，内地多为栽培供观赏；亦见于日本及朝鲜」（FRPS——**任务书锚句独立重拉核验逐字一致**）＝ FOC「Cultivated for ornament and possibly naturalized, forests, limestone areas, slopes, sandy seashores, roadsides; sea level to 1800 m. Native in N Taiwan; introduced in…[native to S Japan and S Korea]」＋ Bean's「Native of Japan, the Ryukyus, Formosa, Korea, and China」；消费语境 = 宣城「常绿阔叶树·灌木类」列名 + 抗污染防尾气植物列名 + 蜜源招鸟引蝶列名 +「适于基础种植，作绿篱或盆栽」；NC State 耐盐「ideal for sandy coastal locations」——**滨海/园区绿篱·球状造型·丛植消费态（任务书消费态口径志书+园林双证）**。
  - Form: Qualitative｜Evidence Status: Verified｜Source: [1][2][4][5][7]
- 近缘差分（压缩判据链）: 第一判据 = **挂点律**（叶互生假轮生聚顶轮盘 vs 属外常绿灌木对生/互生均匀——族内外第一读向）；第二判据 = **叶谱**（倒卵圆钝微凹 + 全缘反卷 + 深绿光亮）；第三判据 = **花果**（顶生伞形白→黄香花 Showy + 球形 3 裂蒴果红籽）。属内差分建档：vs P. glabratum 毛被/叶尖/果形三判据（后续同属资产引用不重查）；vs Ternstroemia gymnanthera / P. heterophyllum（NC State 混淆列）；柞木混淆无源不落盘。
  - Form: Qualitative｜Evidence Status: Verified｜Source: [1][2][5][6]

## 2. 主要尺度（硬数值表——原句见 §8 锚句）

| 参数 | 数值 | Form | Evidence | Source |
|---|---|---|---|---|
| **株高（志书锚·两型合并上限）** | 「常绿灌木或小乔木，高达6米」（FRPS）＝「Shrubs or small trees to 6 m tall」（FOC）——**6m = 小乔木化/老株上限（双志书逐字同）；灌丛态典型取下层带** | Range | Verified | [1][2] |
| **株高（西方典型灌丛带）** | NC State「Height: 8 ft. – 13 ft.」（2.4–4m）＝ Bean's「sometimes 20 or more ft high」（老株 6m+ / Lokrum 20–25ft）——**典型带与极限分置（同 014.1 双轨处理：6m 上限志书锚 + 西方典型 2.4–4m + 老株极限 6–7.6m 互证同档）** | Range | Verified | [4][5] |
| **冠幅（自然态）** | NC State「Width: 4 ft. – 8 ft.」（1.2–2.4m）+ P1 照片 1.5–2m——**典型 ≈ 株高 0.7–1 倍（宽可略大于高——P1 高 1.2–1.5×宽 1.5–2）** | Range | Verified（NC State 单源 + 照片同向） | [5]+P1 |
| **灌丛态照片带（消费现场）** | P1 自然灌丛 1.2–1.5m 高 × 1.5–2m 宽（上海佘山 2026-05）+ P4 海桐球公园帧 ~1–1.5m 球径——**消费态带 0.8–1.5m（绿篱/球/丛植）；绿篱绝对档位无直句源 Unknown 归 Step 1** | Range | Inferred | P1/P4 |
| **干数倾向（多干丛生）** | 「bushy shrub」（Bean's）+ Habit Dense/Mounding/Rounded（NC State）+ P1 双读「multi-stemmed, 5–7 basal stems」——**多干丛生 = 自然默认（Inferred 级——无志书直句；对照 014.1 冬青卫矛 Verified 级记档）；绝对干数档 Unknown 归 Step 1** | Qualitative | Inferred | [4][5]+P1 |
| **叶长×宽（核心带）** | 「倒卵形或倒卵状披针形，长4-9厘米，宽1.5-4厘米」（FRPS）＝「4–9 × 1.5–4 cm」（FOC）——**双志书逐字同 = 生产锚核心（族内最齐叶尺寸锚）** | Range | Verified | [1][2] |
| **叶长×宽（栽培宽带）** | Bean's 1.5–4 in × 3/4–1.5 in（3.8–10.2×1.9–3.8cm）＝ NC State 1.5–4″×1–3″——**宽带至 10cm 记档（栽培/西部语境），核心带外上探** | Range | Verified（双源）/宽带记档 | [4][5] |
| **叶长宽比** | 核心带 4–9/1.5–4 ≈ 1.8–2.7:1（倒卵-倒卵披针谱内）——**比例带归 Step 1 按叶卡谱位** | Relative | Inferred | [1][2] 推算 |
| **叶序（挂点律差分承重）** | 「叶聚生于枝顶」+「簇生于枝顶呈假轮生状」（FRPS）＝「Leaves alternate, appearing opposite or **pseudoverticillate**, usually clustered at branchlet apex」（FOC 属级）＝「alternate…crowded to twig apex」（NC State）——**互生 + 假轮生聚顶四源（族内唯一轮盘挂点）** | Qualitative | Verified | [1][2][3][5] |
| **花径（单花）** | Bean's「about 1 in. across」（~2.5cm）+ 花瓣倒披针形长 1–1.2cm（FRPS＝FOC）展开推算——**单花径 ≈ 2–2.5cm（Inferred 级——单源 + 推算）** | Value+Range | Inferred | [4]+[1][2] 推算 |
| **花序径 + 朵数** | 花序径 5–7.6cm（Bean's「clusters 2–3 in. wide」＝NC State「umbel 2–3″」双源）；朵数无志书锚——P2 照片弱读 8–12 朵/簇（单通道 Inferred） | Range+Value | Verified（径）/Inferred（朵数） | [4][5]+P2 |
| **花期起止** | 主锚 **4–5 月**（NC State「April-May」+ 宣城「5月开花」+ iNat 中国 4 月下旬–5 月花帧）vs FOC 种级宽窗「Fl. Mar–May」——**任务书 4–6 月预期修正（6 月端无源；3 月端 = 南方原生早端记档）** | Range | Verified（三源重叠带） | [2][5][7]+P2 |
| **果径 + 裂数** | 「蒴果圆球形，有棱或呈三角形，直径12毫米…3片裂开」（FRPS）＝「ca. 1.2 cm in diam., dehiscing by 3 valves」（FOC）——**球形±棱 12mm + 3 瓣裂（梨形读向 NC State/Bean's 记档不承重）** | Value | Verified | [1][2] |
| **果期** | FOC「fr. May–Oct」宽窗 + NC State Fruit display「Fall」+ P3 宁波 9 月开裂帧——**果熟/开裂主锚秋季（9–10 月）** | Range | Verified | [2][5]+P3 |
| **种子** | 「种子多数，长4毫米，多角形，红色，种柄长约2毫米」（FRPS）＝「Seeds numerous, red, angular, ca. 4 mm」（FOC）+ 属级「glutinous or greasy material」——**红籽 4mm 黏质三锚** | Value | Verified | [1][2][3] |
| **皮色（枝）** | 「嫩枝被褐色柔毛，有皮孔」（FRPS）＝「Young branchlets lenticellate」（FOC）——嫩枝褐毛+皮孔双志书；**老干谱系 Unknown（谱系记档）** | Qualitative | Verified（嫩枝）/Unknown（老干） | [1][2] |
| **变体色域** | 'Variegatum'「leaves margined with white」（Bean's）+ 'Variegata'「Cream-edged, vigorous to 6′」（NC State）——**白–乳白边 on 深绿底（双源）；RGB 归 Step 1/色卡** | Qualitative | Verified | [4][5] |

## 3. 轮廓与比例

- 自然态轮廓: **圆头-丘状密丛（树冠「圆形」宣城直句 + NC State Rounded/Mounding/Dense + P1 圆丘双读）**——「compact to broad-spreading」冠面（NC State）+「stiff habit」（Bean's 硬直枝构成密实圆头读向）；**枝叶近地面（P1 双问一致——绿篱密实底部的照片级依据，承 014.1 近地面分枝读向互证）**。
  - Form: Qualitative｜Evidence Status: Verified（形）/Inferred（枝叶覆地照片单帧承重）｜Source: [4][5][7]+P1
- 修剪态轮廓（消费语义）: **绿篱带 + 海桐球 + 基础种植/盆栽**——宣城「适于基础种植，作绿篱或盆栽」+ NC State Uses「hedge, screen/barrier, specimen, container」+「Withstands severe pruning」**（耐重剪直句——修剪耐受性 = 双形口径植物学可行性锚，承 014.1 同语义）**+ P4 海桐球公园帧；「next season's blossoms will appear on old growth」（NC State——**修剪时序约束：花芽在老枝，重剪 forfeit 次年花 = Step 4 修剪卡与花卡联动输入**）。
  - Form: Qualitative｜Evidence Status: Verified｜Source: [5][7]+P4
- 体量比例: 高宽比 0.7–1（宽 ≈ 高或略大——NC State 带内 + P1）；球态近 1:1；篱带薄剖面归 Step 1。
  - Form: Relative｜Evidence Status: Inferred｜Source: [5]+P1/P4

## 4. 结构层级（多干丛生 + 假轮生聚顶 = 双结构身份轴）

- 层级: **基部多干→分枝（合轴）→枝顶叶簇轮盘→花/果顶生**——与 014.1 同为「近地面分枝无主轴分层」灌木骨架，差异面 = **枝顶轮盘挂点**（sympodial 合轴机理：枝顶花序终止→侧芽接续→每段枝顶成簇——NC State「Stems have sympodial growth」结构自洽句）；干数绝对档 Unknown（照片 5–7 弱读）。
  - Form: Qualitative｜Evidence Status: Verified（层级定性/合轴）/Unknown（干数绝对值）｜Source: [1][5]+P1
- 分枝读向: 「stiff habit」（Bean's）+ Habit Erect/Dense（NC State）——**枝硬直-斜出混合密生（定性双源）；分枝角绝对值全源零句 Unknown**。
  - Form: Qualitative｜Evidence Status: Verified（定性）/Unknown（角度）｜Source: [4][5]
- 花果着位: 花序顶生或近顶生（FRPS/FOC/NC State 三源——**vs 冬青卫矛腋生聚伞：着位差分 + 顶生 = 与假轮生叶簇同位（花开在叶轮盘中心 = 视觉「轮盘托花」结构读向，Step 1/4 花挂点输入）**）；果顶生同位。
  - Form: Qualitative｜Evidence Status: Verified｜Source: [1][2][5]
- 二年生叶（叶龄结构）: 「叶聚生于枝顶，**二年生**」（FRPS＝FOC）——叶宿存两年 = 枝顶簇含两代叶（内层老叶/外层新叶同轮盘——叶簇密度与内膛保持度的志书级依据，弱表达归 Step 1）。
  - Form: Qualitative｜Evidence Status: Verified｜Source: [1][2]

## 5. 材质与表面（差异面）

### 5.1 叶色与叶面（foliage 卡锚·常绿深绿光亮 + 假轮生结构）

- 叶色: **上面深绿光亮四源**——「上面深绿色，发亮」（FRPS）＝「dark green and shiny adaxially」（FOC）＝「dark lustrous green」（Bean's）＝ Green/leathery/glabrous（NC State）+ Bean's「with a pale midrib」（中脉淡色单源细节）；叶背色差无直句（Unknown——不作 Inferred 立）；嫩叶被柔毛后秃净（FRPS 新叶句）。
  - Form: Qualitative｜Evidence Status: Verified（上面四源）/Unknown（叶背/新叶色）｜Source: [1][2][4][5]
- 叶形细节: 倒卵形-倒卵状披针形（含 spatulate NC State 端）；**先端圆形或钝常微凹入或微心形**（FRPS＝FOC emarginate/slightly cordate——微凹为身份细节）；基部窄楔形四源；侧脉 6–8 对近边缘结合 + 网脉稍明显（FRPS＝FOC）；叶柄长达 2cm。
  - Form: Qualitative｜Evidence Status: Verified｜Source: [1][2][4][5]
- 叶缘: **全缘 + 反卷/内卷三源**——「全缘，干后反卷」（FRPS）＝「margin entire, revolute」（FOC）＝「Entire, somewhat inrolled…Leaf margins will curl inward if stressed」（NC State——活体常态内卷 + 应激加重）——**全缘反卷 = 族内叶缘差分点（vs 冬青卫矛上半钝齿；SDF 缘形输入——反卷读向归 Step 1 表达档）**。
  - Form: Qualitative｜Evidence Status: Verified｜Source: [1][2][5]

### 5.2 茎面（twig/皮）

- 嫩枝: 褐色柔毛 + 皮孔（FRPS＝FOC lenticellate 双志书）。
  - Form: Qualitative｜Evidence Status: Verified｜Source: [1][2]
- 干皮: 老干色相/质地全源零句——**谱系 Unknown（osmanthus/冬青卫矛同型缺口先例承接——Step 1 弱证据裁定：近景枝色按嫩枝褐毛读向取灰褐带）**。
  - Form: Qualitative｜Evidence Status: Unknown（谱系）｜Source: 无（缺口记档）

### 5.3 花果色（blossom/fruit 卡锚——花入身份/果近景细节）

- 花色: **白→乳白→黄转色（四源 + P2 同簇双色并存照片佐证）**——「花白色，有芳香，后变黄色」＝「white at first, becoming yellow later」＝「creamy white…dull yellowish with age…turn yellow upon pollination」＝「creamy white, becoming yellowish」；香 = 橙花甜香（NC State）；**花 = 4–5 月相身份色（NC State「Fragrant, Showy」权威裁定——白/乳黄花簇顶生 on 深绿冠面，观花夏相资产位；vs 冬青卫矛 Insignificant 反转对位）**。
  - Form: Qualitative｜Evidence Status: Verified｜Source: [1][2][4][5]+P2
- 果色: 蒴果绿→褐（NC State「green…matures to brown」）+ 果片内面黄褐有光泽具横格（FRPS/FOC 开裂内面细节）+ **红籽 4mm 黏质**（FRPS/FOC/FOC 属级/NC State 四锚）——**果整体非观果（「often hidden by the foliage and are non-ornamental」NC State）+ 开裂红籽 showy = 近景细节层（秋季）；栽培结实率低（FRPS「经长期栽培，雄蕊常表现退化而不育，结实率亦低」——果卡触发概率输入）**。
  - Form: Qualitative｜Evidence Status: Verified｜Source: [1][2][3][5]+P3

## 6. 变体范围（银边卡成立 + 域外记档）

- 银边变体卡证据（presets 前置）: **'Variegatum'（Bean's）/'Variegata'（NC State）双源**——白边（Bean's「leaves margined with white」）+ 乳白边 + 长势至 1.8m（NC State「Cream-edged, vigorous to 6′」）；色域 = 白–乳白边 on 深绿底；建卡证据成立，RGB 归 Step 1/T024。
  - Form: Qualitative｜Evidence Status: Verified｜Source: [4][5]
- 志书下级分类: **var. calvescens 秃序海桐（FRPS 唯一变种——「嫩枝及幼叶仅有稀疏短毛…花序、苞片及萼片均无毛」毛被变体，分布台湾福建）**——非色叶变体不入 presets；原变种 var. tobira（FOC 检索表对位）。
  - Form: Qualitative｜Evidence Status: Verified｜Source: [1][2]
- 其他园艺变体（记档）: 'Wheeler's Dwarf'（矮密丘——矮篱位候选）｜'Compacta'｜'Mojo'（白奶油边更耐寒）｜'Cream de Mint'｜'Kansai Sunburst'（Bean's 图记）——Step 4 裁定域。
  - Form: Qualitative｜Evidence Status: Verified（列名）｜Source: [4][5]
- 口径排除（域外钉死）: ①**P. glabratum 光叶海桐**（FRPS 对位：嫩枝无毛全体秃净 vs 褐柔毛密被；叶矩圆/倒披**尖锐**先端 vs 倒卵**圆钝微凹**；蒴果椭圆 2–2.5(–3.2)cm 薄壳 vs 球形 1.2cm 木质——三判据链）②**Ternstroemia gymnanthera / P. heterophyllum**（NC State「often confused with」直句列名——红淡比叶小钝尖无微凹花腋生/异叶海桐狭披针叶，判据读向记档）③**柞木混淆无源不落盘**（任务书问号项——实际文献混淆对为上述两类）④**族内 euonymus 消费位混淆**（同绿篱/球位：假轮生聚顶 + 全缘反卷 + 花 Showy 顶生 vs 对生 + 钝齿 + 花 Insignificant 腋生——三轴差分）。
  - Form: Qualitative｜Evidence Status: Verified｜Source: [1][5][6]

## 7. 远近景保留优先级（灌木身份轴 + 轮盘挂点读向）

- 远景/中距剪影（身份第一读向）: **低-中高常绿深绿圆头密丛/绿篱带/海桐球三形制剪影**（枝叶近地面 + 冠面圆整）+ **4–5 月相白/乳黄花簇层顶生 on 深绿冠面**（花 Showy——季相身份；非花期 = 纯深绿圆丛剪影 + 假轮生轮盘的冠面质感）。
- 中距: 密实圆头冠面深绿光亮 + 枝顶叶簇轮盘节律（sympodial 轮层——冠面的尺度-节律质感读向）+ 花期白簇点层 + （秋季低频）开裂红籽零星点缀（非观果不承身份）。
- 近景: 革质倒卵-倒卵披针叶（互生假轮生聚顶 + 圆钝微凹先端 + 全缘反卷 + 深绿光亮 + 叶柄 ~2cm）+ 嫩枝褐色柔毛皮孔 + 花瓣 5 倒披针白→黄 + 蒴果球形 3 裂木质果片黄褐内面横格 + 红籽黏质。
- 不消费: 老干皮谱系（Unknown 缺口）、单花径精确值（2–2.5cm 推算档）、花序朵数绝对值（8–12 弱读）、梨形果读向、'Variegatum' 外品种名域、绿篱档位绝对值（归 Step 1）、柞木考据（无源）。

## 8. 来源证据

| # | 来源 | 类型 | URL/文献 | 检索日期 | 覆盖面 |
|---|------|------|----------|----------|--------|
| 1 | 《中国植物志》第 35(2) 卷 (1979) 海桐 条目 3（iplant FRPS 数据端点全文；key=Pittosporum tobira） | 植物志 | https://www.iplant.cn/ashx/getfrps.ashx?key=Pittosporum%20tobira | 2026-10-05 | 定名海桐（花镜）图版1:4/**常绿灌木或小乔木高达6米**/**嫩枝被褐色柔毛有皮孔**/**叶聚生于枝顶二年生 革质 倒卵形或倒卵状披针形 长4-9厘米宽1.5-4厘米 上面深绿色发亮 先端圆形或钝常微凹入或为微心形 基部窄楔形 全缘干后反卷 叶柄长达2厘米**/**伞形花序或伞房状伞形花序顶生或近顶生 密被黄褐色柔毛 花梗长1-2厘米 花白色有芳香后变黄色 花瓣倒披针形长1-1.2厘米离生**/**蒴果圆球形有棱或呈三角形直径12毫米 3片裂开 果片木质厚1.5毫米内侧黄褐色有光泽具横格 种子多数长4毫米多角形红色**/**簇生于枝顶呈假轮生状 经长期栽培雄蕊常表现退化而不育结实率亦低**/**分布于长江以南滨海各省内地多为栽培供观赏亦见于日本及朝鲜**（任务书锚句核验逐字一致）/var. calvescens 秃序海桐 |
| 2 | FOC Vol.9 (2003) Pittosporaceae *Pittosporum tobira* 条目 3（iplant FOC 端点；**卷号查证 Vol.9/2003**） | 植物志 | https://www.iplant.cn/ashx/getfoc.ashx?key=Pittosporum%20tobira | 2026-10-05 | **Shrubs or small trees to 6 m tall Young branchlets lenticellate**/**Leaves clustered at branchlet apex biennial petiole ca. 2 cm leaf blade dark green and shiny adaxially obovate or obovate-lanceolate 4–9 × 1.5–4 cm leathery margin entire revolute apex rounded or obtuse usually emarginate or slightly cordate** lateral veins 6–8-paired/**Inflorescences terminal umbellate or corymbose pedicels 1–2 cm flowers fragrant Petals free white at first becoming yellow later oblanceolate 1–1.2 cm**/**Capsule globose angular ca. 1.2 cm dehiscing by 3 valves Seeds numerous red angular ca. 4 mm**/**Fl. Mar–May fr. May–Oct**/Native in N Taiwan introduced 10 省区 native to S Japan and S Korea/sea level to 1800 m/var. tobira vs calvescens 检索表 |
| 3 | FOC Vol.9 — *Pittosporum* 属级描述（iplant FOC 端点；key=Pittosporum） | 植物志 | https://www.iplant.cn/ashx/getfoc.ashx?key=Pittosporum | 2026-10-05 | 属级：**Leaves alternate, appearing opposite or pseudoverticillate, usually clustered at branchlet apex**（挂点律属级承重句）/**Seeds usually surrounded by glutinous or greasy material**（黏质种子属级锚）/Capsule ellipsoid or globose dehiscing by 2–5 valves pericarp woody or leathery usually with horizontal striae adaxially |
| 4 | Trees and Shrubs Online (Bean's) — *Pittosporum tobira* 专论 | 园艺权威专论 | https://www.treesandshrubsonline.org/articles/pittosporum/pittosporum-tobira/ | 2026-10-05 | **evergreen bushy shrub of stiff habit sometimes 20 or more ft high**（Lokrum 20–25 ft）/**Leaves obovate blunt or rounded at the tip tapered to a short stalk at the base 1½ to 4 in. long ¾ to 1½ in. wide leathery and glabrous dark lustrous green with a pale midrib**/**Flowers about 1 in. across fragrant in clusters 2–3 in. wide at shoot ends petals broadly oblong creamy white becoming yellowish with age scent like orange blossom from April onwards**/**a pear-shaped capsule**/**Native of Japan the Ryukyus Formosa Korea and China first introduced to Kew in 1804**/**'Variegatum' — leaves margined with white**/'Kansai Sunburst' 图记/Not strictly hardy at Kew requires wall protection |
| 5 | NC State Extension — *Pittosporum tobira* 种页 | 园艺权威 | https://plants.ces.ncsu.edu/plants/pittosporum-tobira/ | 2026-10-05 | **attractive fast growing evergreen shrub Height 8–13 ft Width 4–8 ft**/**Habit Dense Erect Mounding Rounded Spreading canopy dense compact to broad-spreading Stems have sympodial growth**/**Leaves alternate obovate to spatulate obtuse apex cuneate base Entire somewhat inrolled 1.5–4 in long 1–3 in wide leathery crowded to twig apex**/**Flowers creamy white become dull yellowish with age showy fragrant blooms smell like sweet orange blossoms 5-petaled in terminal umbels umbel 2–3 in Bloom late spring April-May flowers turn yellow upon pollination Value Fragrant Showy**/**Fruit Pear-shaped three-valved capsule green matures to brown width <1 inch Fall often hidden by the foliage and are non-ornamental Once open at maturity showy red seeds are revealed**/**tolerates drought heat and salt-salt spray ideal for sandy coastal locations Withstands severe pruning next season's blossoms will appear on old growth**/Uses hedge screen specimen container/**often confused with P. heterophyllum and Ternstroemia gymnanthera**/'Variegata' Cream-edged vigorous to 6'/‘Wheeler's Dwarf’/'Compacta'/'Mojo'/'Cream de Mint'/Zones 8a–10b |
| 6 | 《中国植物志》第 35(2) 卷 光叶海桐 *Pittosporum glabratum* 条目 9（iplant FRPS 端点；差分源） | 植物志 | https://www.iplant.cn/ashx/getfrps.ashx?key=Pittosporum%20glabratum | 2026-10-05 | **常绿灌木高2-3米 嫩枝无毛老枝有皮孔 叶聚生于枝顶薄革质窄矩圆形或倒披针形长5-10厘米宽2-3.5厘米先端尖锐 花序伞形1-4枝簇生萼片卵形花瓣倒披针形长8-10毫米 蒴果椭圆形长2-2.5厘米有时长筒形长达3.2厘米3片裂开果片薄革质 种子大近圆形长5-6毫米红色**/全体秃净除萼片睫毛花梗微毛外/分布广东海南广西贵州湖南——**毛被+叶尖+果形三差分锚** |
| 7 | 宣城市林业局《600种园林植物配置大全》（政府源·中文弱补；curl 直取全文核验） | 园林配置（中文政府源） | https://lyj.xuancheng.gov.cn/News/show/1400544.html | 2026-10-05 | 「海桐 Pittosporum tobira 海桐科**圆形 白花芬芳，5月开花。适于基础种植，作绿篱或盆栽**」/常绿阔叶树·灌木类列名（与大叶黄杨、石楠、桂花并列）/**抗污染防尾气植物**列名/**蜜源、招鸟、引蝶植物**列名——树冠圆形 + 花期 5 月 + 绿篱/盆栽消费语义直句 |
| 8 | iNaturalist API（taxon 78592 = *Pittosporum tobira*〔taxa 端点核验 species active，observations 24987〕；中国池 place 6903 research grade **145 条**全年 1–12 月分布——元数据佐证常绿+全国栽培，非物候承重） | 观测元数据 | https://api.inaturalist.org/v1/observations?taxon_id=78592&place_id=6903 | 2026-10-05 | 常绿+滨海栽培全年观测分布（1–12 月连续：舟山/宁波/福州/温州/上海/苏州/合肥/成都/青岛/烟台等——滨海+内地栽培带地理分布佐证）+ 照片端点（P1/P2/P3 承重帧出池） |
| 9 | 承重照片三帧（iNat research grade——双问执行记档见下表） | 照片（承重） | P1 = obs 364219292 / photo 664897324（上海佘山 2026-05-23——自然灌丛株型槽）；P2 = obs 395908998 / photo 725985782（长沙 2026-04-21——花帧槽）；P3 = obs 399124723 / photo 732240153（宁波 2026-09-11——果/种子帧槽）——端点格式 https://inaturalist-open-data.s3.amazonaws.com/photos/<id>/medium.jpg | 2026-10-05 | 详见下照片明细表 |
| 10 | 快筛佐证帧组（单问快筛记档，不承重） | 照片（候选） | 724931169（iNat 福州 2026-08-29 圆丛灌丛态无花果——株型佐证）；8b869811f2fc（image-search OSS 海桐球公园帧 2362px——消费态球造型单问快筛）；弃用组 = 725539135（路灯鸟帧）/623332084（地面枯叶帧）/661780196（蝾螈帧）/623320845（格式错误）——iNat 首图常为杂项凭证帧，弃用记档 | 2026-10-05 | 灌丛态佐证/海桐球消费读向/弃用记档 |
| 11 | 族链 Spec 先例（引用承接条目） | 项目内先例/Spec | docs/research/euonymus-reference.md（@1.0——灌木族首成员/族内结构语言基线主承接：多干丛生身份轴 + 修剪双形 + 差异面组织）+ osmanthus-reference.md（@1.0——常绿革质光亮谱位）+ broadleaf.md（阔叶域骨架/叶卡方法）+ 族链 Spec 体系 | 2026-10-05 | 灌木族基线/常绿叶谱位/骨架方法承接 |

锚句（正文已逐句引用，此处存查证端点）: [1]「常绿灌木或小乔木，高达6米，嫩枝被褐色柔毛，有皮孔。叶聚生于枝顶，二年生，革质，嫩时上下两面有柔毛，以后变秃净，倒卵形或倒卵状披针形，长4-9厘米，宽1.5-4厘米，上面深绿色，发亮、干后暗晦无光，先端圆形或钝，常微凹入或为微心形，基部窄楔形，侧脉6-8对，在靠近边缘处相结合……全缘，干后反卷，叶柄长达2厘米。伞形花序或伞房状伞形花序顶生或近顶生，密被黄褐色柔毛，花梗长1-2厘米……花白色，有芳香，后变黄色；萼片卵形，长3-4毫米，被柔毛；花瓣倒披针形，长1-1.2厘米，离生……蒴果圆球形，有棱或呈三角形，直径12毫米，多少有毛，子房柄长1-2毫米，3片裂开，果片木质，厚1.5毫米，内侧黄褐色，有光泽，具横格；种子多数，长4毫米，多角形，红色，种柄长约2毫米。」「分布于长江以南滨海各省，内地多为栽培供观赏；亦见于日本及朝鲜。」「叶革质，倒卵形，先端圆，簇生于枝顶呈假轮生状，经长期栽培，雄蕊常表现退化而不育，结实率亦低。」｜[2] "Shrubs or small trees to 6 m tall. Young branchlets lenticellate. Leaves clustered at branchlet apex, biennial; petiole ca. 2 cm; leaf blade dark green and shiny adaxially, dull after drying, obovate or obovate-lanceolate, 4–9 × 1.5–4 cm, leathery…margin entire, revolute, apex rounded or obtuse, usually emarginate or slightly cordate." "Inflorescences terminal or near so, umbellate or corymbose…flowers fragrant…Petals free, white at first, becoming yellow later, oblanceolate, 1–1.2 cm." "Capsule globose, angular, ca. 1.2 cm in diam., dehiscing by 3 valves, ± pubescent; pericarp yellow-brown and shiny adaxially, ca. 1.5 mm thick, woody, horizontally striate…Seeds numerous, red, angular, ca. 4 mm. Fl. Mar–May, fr. May–Oct."｜[3] "Leaves alternate, appearing opposite or pseudoverticillate, usually clustered at branchlet apex…Seeds usually surrounded by glutinous or greasy material."｜[4] "An evergreen, bushy shrub of stiff habit, sometimes 20 or more ft high." "Leaves obovate, blunt or rounded at the tip and tapered to a short stalk at the base; 1½ to 4 in. long, ¾ to 1½ in. wide, leathery and glabrous, dark lustrous green, with a pale midrib." "Flowers about 1 in. across, fragrant, in clusters 2–3 in. wide at shoot ends; petals broadly oblong, creamy white, becoming yellowish with age…scent like orange blossom." "'Variegatum' — leaves margined with white."｜[5] "Height: 8 ft. – 13 ft. Width: 4 ft. – 8 ft." "Habit/Form: Dense / Erect / Mounding / Rounded / Spreading…Stems have sympodial growth" "Leaves…alternate…crowded to twig apex…somewhat inrolled" "showy fragrant blooms smell like sweet orange blossoms…late spring (April-May)…Value to gardener: Fragrant, Showy" "often hidden by the foliage and are non-ornamental. Once open at maturity showy red seeds are revealed" "tolerates drought, heat, and salt/salt spray — ideal for sandy coastal locations" "Withstands severe pruning, but next season's blossoms will appear on old growth" "often confused with Pittosporum heterophyllum and Ternstroemia gymnanthera"｜[6]「常绿灌木，高2-3米；嫩枝无毛，老枝有皮孔。叶聚生于枝顶，薄革质，二年生，窄矩圆形，或为倒披针形，长5-10厘米……先端尖锐……蒴果椭圆形，长2-2.5厘米，有时为长筒形，长达3.2厘米，3片裂开，果片薄，革质……种子大，近圆形，长5-6毫米，红色」｜[7]「海桐 Pittosporum tobira 海桐科圆形 白花芬芳，5月开花。适于基础种植，作绿篱或盆栽。」

### 照片来源明细（一行化）

| 槽位 | 端点 | 来源/许可 | 承重结论（一行） | 双问记档 |
|------|------|-----------|------------------|----------|
| 株型·自然灌丛 P1 | iNat photo 664897324（obs 364219292，上海佘山 2026-05-23） | iNaturalist（CC 各异） | 多干 5–7 干自基入冠 + 圆丘轮廓 + 1.2–1.5m 高 × 1.5–2m 宽 + 枝叶近地面 + 深绿光亮叶轮盘聚顶 + 无花果无斑变 + 公园栽植语境 | **双问一致**（快筛「rounded shrub form, no flowers or fruits」↔ 结构化「multi-stemmed 5–7 basal stems / rounded-mounding / 1.2–1.5m / foliage nearly to ground」） |
| 花 P2 | iNat photo 725985782（obs 395908998，长沙 2026-04-21） | iNaturalist（CC 各异） | 伞形花序顶生 8–12 朵/簇 + 同簇新老花双色并存（新开乳白/老花奶油黄——转色照片佐证）+ 花期 4 月下旬中国语境 + 深绿叶 backdrop 白簇对比 | **双问一致**（快筛「terminal clusters of small 5-petaled flowers white aging creamy yellow」↔ 结构化「umbel terminal / 8–12 flowers / cream-white aging yellow」；花瓣数/径/远距对比度项输出截断——以文字四源锚承担，照片不承此两项） |
| 果/种子 P3 | iNat photo 732240153（obs 399124723，宁波 2026-09-11） | iNaturalist（CC 各异） | 开裂蒴果可见（9 月开裂期照片佐证）+ 革质倒卵叶枝顶轮盘簇 + 深绿光亮叶面 | **双问部分一致记档**（快筛通道叶部描述一致但果态项输出截断——开裂蒴果由结构化通道确认 + 文字三源〔FRPS/FOC/NC State〕承重；照片果径/瓣数不作数值锚） |
| 灌丛态佐证（快筛） | iNat photo 724931169（obs 395363136，福州 2026-08-29） | iNaturalist | 圆丛灌丛态无花果 + 无任何修剪痕迹——自然态读向佐证 | 单问快筛（不承重） |
| 海桐球（快筛） | 8b869811f2fc（image-search OSS，源 baijiahao 标题「海桐球，公园里常用的常绿灌木球」2362px） | image-search OSS | 公园海桐球消费态——圆球造型 + 密实冠面——消费形制佐证（baijiahao 正文重定向错误页不可读——仅搜索元数据记档） | 单问快筛（不承重） |
| 弃用组 | 725539135（路灯鸟帧）｜623332084（地面枯叶帧）｜661780196（蝾螈帧）｜623320845（图片格式解析错误） | iNat | 非目标帧弃用——iNat 观测首图常为杂项凭证帧，预筛记档归任务完成记录 | 不适用 |

照片通道记档（一行化）: iNat API 可用（taxon 78592 核验 + 中国池 145 条 research grade + 承重帧出池）；image-search MCP 中查两轮（绿篱/球查询各一轮，返回结构部分截断仅首帧可靠）；**双问执行方式 = 同通道两次独立远程判读（快筛问 + 结构化验证问，提示词互不泄露预期答案；本地像素复核通道不可用——承 014.1 通道替代记档）**；P1 株型帧双问全项一致（干数/轮廓/尺度/覆地四承重）；P2 花帧前三项一致、尾项截断（花瓣数/花径/远距对比度归文字锚）；P3 果帧快筛通道截断（果态承重 = 结构化通道 + 文字三源，照片不作果数值锚——透明记档）；**zh.wikipedia 000（承 euonymus @1.0）；RHS 三通道未命中（搜索页 SPA 无服务端渲染 + 两 API 端点 error page——止损，Bean's + NC State 双英文权威承担）；台湾林务局 nativetree 超时（其「6–8 月」花期句仅存于搜索聚合，不可直接溯源——弱读记档不入锚）；baijiahao 海桐球文重定向错误页（仅标题元数据记档——正文不可读）；百度百科本会话未复测（承 euonymus @1.0 403 先例）；宣城林业局页 curl 直取全文核验通过**。

## 终审记录（一行）

**主代理 D38 终审 2026-10-05：两路独立重拉（FRPS iplant 端点 + NC State 种页）——FRPS 承重锚 8/8 逐字一致零修正〔6m 两型/叶聚顶/假轮生句/4–9×1.5–4/圆钝微凹/白花转黄/果 12mm 3 裂/滨海栽培分布/结实率低〕；NC State 三处措辞归一记档〔①尺寸字段格式化 8 ft. 0 in.–13 ft. 0 in. ≡ 8–13 ft——语义同；②"crowded toward" → 端点原文 "crowded to twig apex" 一字笔误已改（3 处）；③果句两分句合并〔"often hidden…non-ornamental" + "Once open at maturity showy red seeds are revealed"〕——端点两分句并存语义零偏差〕——零语义修正。Spec @1.0 终审定版。**
