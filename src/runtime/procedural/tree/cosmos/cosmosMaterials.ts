/**
 * runtime/procedural/tree/cosmos/cosmosMaterials —— 秋英（中文泛称主档
 * 「波斯菊」*Cosmos bipinnatus* Cav.，菊科 Asteraceae 秋英属——族内同科
 * 第二成员〔coreopsis 015.8 开科后第二位〕，asset_herb_cosmos）茎生羽裂
 * 梳齿透空叶卡 / 头状双域花卡 / 茎管 / 冠卡影深度材质（T015.9 Step 3b，
 * **草本族第九成员材质实例·轻轨常轨第七例 + 头状双域卡第十七式第二消费者
 * + 二回羽裂梳齿透空叶族内裂叶首例 + 粉白 population 色轴第九位 + 高茎
 * 大花头风动上探档**）：茎生体双层株型（48 真比例羽裂叶卡对生十字沿茎 +
 * 8 头朵级真比例头状花卡高出粉白花层）的两卡域材质。
 *
 * 【裁定 1 专属位——头状双域花卡 SDF 第十七式第二消费者（coreopsis 整卡
 *   承接 + 色轴三调 / 端部平截钝齿 / 盘心黄亮三差分）】**朵级真比例第十二
 *   例**（花径工程主档 4.0-5.5cm ⊇ 链下界 3.5；归一域器官卡 DAG〔3a 冻结
 *   misc 穗面卡同型——cosmosHeadCardWidthOf 花径 ×1.30 单源〕：零 s_c 锚零
 *   Site 链零方案 A 重建 ⇒ 归一头半径恒 0.5/1.3 = 0.38462 卡幅，SDF 三域
 *   全比率直读）三域复合单卡：
 *   ① **舌轮域**——**cos8θ 八瓣场**（整数瓣场第二例消费：cos8 coreopsis
 *      首创后同科同数记档——rayCount 8 organ 单源〔照片 4 帧读全 8 + NCS
 *      7-20 下限旁证〕；**z⁸ = ((z²)²)² 三重平方链**免 atan + |z|⁸ =
 *      (r²)⁴ 显式界 + 朵心 0 除守卫）+ **椭圆状倒卵外宽于内**（obovate
 *      pow 宽差指数 rayObovateStrength 0.45 organ 单源——**vs coreopsis
 *      cuneate 0.55 的更圆宽带**：同向（外宽于内）但内半宽抬升〔pow(rad,
 *      0.45) > pow(rad, 0.55) ∀ rad ∈ (0,1)〕——瓣带更圆宽〔舌片宽 12-
 *      18mm vs coreopsis 5-10mm 的近满轮读向 ⇒ 瓣尖最大半宽 0.62-0.72
 *      vs coreopsis 0.52-0.60〕）+ **端部平截 3-5 钝齿弱表达**
 *      （rayNotchStrength 0.25 organ 单源——「先端平截……具 3-5 钝齿」
 *      FRPS + "apices ± truncate, dentate" FOC 双源：平截基调 + 钝齿波
 *      |瓣心距| 域 7π 弧度 ≈ 3.5 周期/侧 → 3-5 钝齿统计档；深度 ≤3.75%
 *      Rb——**vs coreopsis conspicuously notched 0.60 深缺刻 ≤9% 的浅钝
 *      端差分锁**）+ 平展一轮零俯仰（方位相位 rng 归 3a 卡框旋转——SDF
 *      零重复旋转记档沿 coreopsis）；
 *   ② **盘心域**——discGold 黄亮层（「管状花黄色」FRPS + "Disk corollas
 *      yellow or orange" FOC + S1/S2 金黄实读——**vs coreopsis discBronze
 *      深金青铜的同科双色读向差分**：粉白瓣 + 金黄心同为亮色系远读「粉浮
 *      层 + 金点心」）+ **盘心点阵统计纹理 40 点**（discDotCount organ
 *      单源 = 5 环 × 8 点/环交错相位——hyl sunflower 位阵方法的卡内子域
 *      适配〔coreopsis 48 点同构承接〕；**色层位非 alpha 位**——影 pass
 *      不吃点阵账族判例）；
 *   ③ **总苞环背衬域**——8 齿绿环（phyllaryRingCount 8 × 环宽 0.20
 *      organ 单源 × 0.5 投影折减——"(5-)8, ± 2-seriate" FOC 属级两层账目
 *      的环带统计表达；外沿 8 齿相位偏 π/8 与舌轮错列；budGreen 弱表达
 *      ——蕾态绿苞球的绿件承载；外层深紫条纹细节归色层记档不承重沿
 *      profile）。
 *   **蕾-开 + 三调 population 双门 = 色层路由非几何二态**（3a 冻结接口④：
 *   gate = aLeafRand 宿主同值双消费——gate < budFraction 0.25 ⇒ 蕾态
 *   budGreen 主导色读向；开态三调 = **重映射式 tone = (gate − 0.25)/0.75
 *   三段**〔< 0.30 rayPurple 深紫红 / < 0.80 rayPink 玫红主档 / ≥ 0.80
 *   rayWhite 白端——misc 穗双色门近邻扩展三档的 raw 直读版，**与 3a
 *   toneOf 冻结式同式消费零几何承载**〕；SDF 零 rand 输入——卡形恒开态
 *   轮廓；3a stats.budCards/tonePurple/tonePink/toneWhite 人口账同式对账
 *   ）；谢花残头不建模（deadheading 消费态背书——模块头记档沿 profile）。
 *
 * 【裁定 3 专属位——二回羽裂梳齿透空叶 SDF 族内裂叶首例（第九位）】茎生
 *   叶卡（caulineLeaf 域 [3.0, 5.95]）lv ∈ [0,1] 叶基 0 → 叶尖 1（**aspect
 *   语义重构首例的卡面侧**：卡宽 = 整叶轮廓横幅 / 卡长 = 整叶全长——几何
 *   侧 3a 承载；材质侧零 aspect 通道）：
 *   ① **三角-卵形整叶轮廓包络**（"broadly triangular-ovate" S3 双问——
 *      峰前位 pk 0.16-0.28 宽端近基 + 基宽比 0.55-0.72 + 顶端渐尖指数
 *      0.85-1.25 近直边三角侧 ± 凸度；整叶轮廓比 1.5-3.5 归 3a 卡幅域）；
 *   ② **一回裂片对梳齿调制 7 对/侧**（pinnaPairCount organ 单源——沿中
 *      轴梳齿波调制包络边〔裂缺切入 28%〕：羽轴梳齿剪影读向；对生十字
 *      叶序载波归 3a 几何——材质侧零消费记档）；
 *   ③ **羽裂丝带透空网格**（**蕾丝身份轴——丝裂透空不可降级为实心叶**：
 *      丝带占空 = pinnaWidth/pinnaPitch = 1.5/3.5 ≈ 0.42857 organ 双单源
 *      折算〔透空率 ~57%——"ultimate lobes to 1.5 mm wide" FOC/FNA 定量
 *      锚 + lacy thread-like NCS 直证〕；丝带数 = pinnaPairCount 7 × 4
 *      丝/回裂片 = **28 条/侧**〔二回丝裂数工程档 4——典型叶长 ~10cm 下
 *      丝宽 ≈1.5mm / 中距 ≈3.5mm 的归一域直配记档〕；misc 穗卡放射梳齿
 *      → 羽状梳齿方法近邻：带位 = 叶轴归一坐标）+ 中轴实心旁路（近无柄
 *      抱茎 + 丝带载轴）+ 基带实心（叶基抱茎连续）；
 *   ④ **深度面裂隙简化判定记档**：表面 High/Mid = 全蕾丝（身份轴全档
 *      保留——细网格 A2C 统计承载）；**Low 表面 + 深度三档 = 统计等价
 *      简化**（包络 + 梳齿剪影、去丝带网格——**misc silkEdge 深度 SIMPLE
 *      先例对位**：影贴图 texel 下 3.5mm 级丝带为亚像素噪声，影 pass 不
 *      吃细网格账；Low 表面同步简化 = 茎叶柱壳卡的体量剪影不可透空〔壳
 *      卡 v 域与茎生叶卡同址——蕾丝网格会在 Low 壳上穿孔破坏体量读向，
 *      键控档位分版〕——vs「同源 GLSL 单串」原则的 sanctioned 偏差记档：
 *      包络 + 梳齿核心同源共享，丝带网格为表面 High/Mid 独占层）；
 *   ⑤ **第十绿 leaf 0x709a62**（丝裂灰绿混相端——R−B = +14 微暖尾 +
 *      G−R = 42 中低饱和 + luma ≈133 中亮；十重互异逐位核验注释见 profile
 *      色锚表；hue 变奏两端钳绿轴禁黄绿外推——暖端 R 抬升 ≤ +3%，族内
 *      最黄尾已归 hosta/iris）+ **零脉载波 absence**（末回裂片丝状细度
 *      已由丝带网格承载——脉序志书面缺位不编造）+ **两面近同色 absence**
 *      （无背面色直句——零 gl_FrontFacing 全 canopy 域零正背面语义）。
 *
 * 【茎管材质（皮语言组不设沿族第八例——器官账目判定：草本无皮）】stem
 *   0x5f8f52 光滑绿中细茎（"Stems … green or red/burgundy, smooth" NCS →
 *   绿主档〔红/酒红 population 端记档 3b 不承重——色锚九键无红端键〕+
 *   FRPS 无毛或稍被柔毛——**无枝龄门控**〔当季单轴无老化段〕+ **节间纹理
 *   absence**〔细茎节远读不可辨——零节环零节间载波，测试锁〕+ 零沟脊/
 *   零皮孔/零毛被）+ 平滑微变 ±4%（High/Mid）+ 基部微暗（High——0.08-
 *   0.37m 近丛带 ×0.90 低调弱档，0.875m 锚等比）+ **茎管透射 0.12 低透**
 *   （Ø 3.6-5.5mm 实心细茎长光程端——misc 0.12 / coreopsis 0.12 同判
 *   〔scape 材质透射注入第四例：hyl 0.20 / misc 0.12 / coreopsis 0.12 后〕
 *   ；High/Mid；Low 去透光）+ roughness **0.52 光滑微泽**（光滑圆绿细茎
 *   ——vs 叶 0.46 的光泽差分位）。**foliage 恒消费**（scapeClosesAtAlt
 *   例外行第二例：管组两卡恒在〔主茎管骨架〕——foliage 恒消费管色键 hyl
 *   后第二例；材质侧无 preset 参——两卡同源单件）。
 *
 * 【域路由组织（冻结 v 契约四域——阈值消费五处：canopy 分支 / 深度三路 /
 *   风动路由 / 透射 / fat 域门）】**v 域卡组四域** = fan 叶域 [0.0, 2.97]
 *   〔**空置**——fanCount 0 零值谱位第二例：域位保留零几何零材质消费位，
 *   v < 3 死区零采样〕∥ 茎生叶卡域 [3.0, 5.95] ∥ 茎管域 [6.0, 6.97] ∥
 *   花卡域 [7.0, 9.95]（阈值 3.0/6.0/7.0 族先例同构；tube = emitBark
 *   DomainTube 皮域原生同址〔D49 #4 禁改写〕⇒ 花卡域恒后置——域序结构
 *   性锁定）。canopy 分支两路（v ≥ 7.0 花卡 ∥ else 茎生叶卡——hyl 茎生
 *   体同构两路版）；深度三路（v < 6.0 叶 SOLID / [6.0, 7.0) 茎管实心〔主
 *   茎 + 分枝管〕/ v ≥ 7.0 花卡 SIMPLE）；风动路由 step(7.0)（茎生叶 ∥
 *   花头两档——fan 空置无第三档；茎管域 aBend ≡ 0 恒静）；透射域路由
 *   7.0（花卡 0.22 ∥ 叶域 0.32）+ 茎管独立注入 0.12；fat 域门 step(7.0,
 *   vUv.y)（朵级真比例第十二资产——014.10R 补偿强制消费）。
 *
 * 【冻结接口记档（3a 并行对账基准——派遣简报六项逐位）】
 *   ① **色锚单源** = profile COSMOS_PRESET_COLOR_ANCHORS 九键（leaf
 *      0x709a62 第十绿 / stem 0x5f8f52 / budGreen 0x82b56e / rayPurple
 *      0x8e3568 / rayPink 0xdc5f8a / rayWhite 0xf3ecef / discGold
 *      0xf0c53c / crownBlossom 0xaa7e82 / crownFoliage 0x8fb985）——
 *      **3b 定档零微调记档**（工程候选值逐位采纳：第十绿互异核验 / 双正
 *      窗裕量 / 葶同调差分均已在位，无回调需求）；键集与单源结构不变；
 *      材质侧七键消费〔crown 双键 = 3c 冠色行消费面本文件零 GLSL 消费〕
 *      ——**代码面 hex 零内联，全部经该导出**；
 *   ② **v 域四域**：3a 已并行落地 cosmosGeometry——本文件几何单源 import
 *      再导出 COSMOS_CARD_V_DOMAINS（族常例 DAG）：fanLeaf [0.0, 2.97]
 *      空置 ∥ caulineLeaf [3.0, 5.95] ∥ tube [6.0, 6.97] ∥ head [7.0,
 *      9.95]——阈值 3.0/6.0/7.0 与族先例逐位同构；字段名 caulineLeaf
 *      〔茎生体命名——vs coreopsis scapeCard 的谱位差分〕+ head；
 *   ③ **蕾-开 + 三调门** = 蕾态 step(vLeafRand, budFraction 0.25) + 开态
 *      tone = (vLeafRand − 0.25)/0.75 三段 0.30/0.80（budFraction /
 *      rayPurpleFraction / rayPinkFraction organ 组单源——**3a toneOf
 *      冻结式同式消费**：raw aLeafRand 直读，色层路由非几何二态，3a
 *      stats 人口账同式对账）；
 *   ④ **花卡宽/花径常量**：3a 冻结接口 1a/1b 已落地 cosmosHeadCard
 *      WidthOf（花径 ×1.30 整头变径——coreopsis 1.30 同值承接）+ COSMOS_
 *      HEAD_RB_NORM（0.5/1.3 ≈ 0.38462 归一头半径恒定）——本文件几何
 *      单源 import 派生：GAIN 1.30 ∥ W_MID = cosmosHeadCardWidthOf(头径
 *      域中值 0.0475) = **0.06175**（记账位 re-export）——花径逐卡涌现
 *      全由几何卡宽承载，SDF 全比率直读零涌现位；
 *   ⑤ **树高锚 0.875m**：profile slot-0 heightDomain [0.80, 0.15] 域中值
 *      直读（3a cosmosGeometry 模块头「树高锚同步轮」同口径——材质侧
 *      零独立导出锚；3c 实测偏差 >2% 归校准轮同步回调〔回调位 = COS_WIND
 *      position.y 行 + COS_CANOPY_SHADE 丛冠基行〕）；
 *   ⑥ **aBend 头状花卡 hw ≈ 1 随动**（3a 冻结接口 5：头卡 = 分枝端/茎顶
 *      挂点随动——aBend 卡内根→尖非降承载高茎大花头摆动档；aSeed/aBend/
 *      aLeafRand 契约字段零改动）。
 *
 * 【风动两层——草本档·高茎大花头摆幅上探端（裁定 8 落位；aSeed/aBend
 *   契约字段零改动）】整丛缓摆 ~1.4Hz / 顶梢 ~4.4cm（**大体量草本 0.875m
 *   + 多茎细茎构型**：摆幅 **0.044**——相对摆幅 **5.0%**〔0.044/0.875——
 *   briefing ~5% 候选带直配：zeph 4.9% / iris 5.1% / coreopsis 5.1% /
 *   hem 5.6% / hosta 5.8% / oph 6.2% / misc 6.1% 谱中位带〕；频率 **1.4**
 *   ——0.875m 大体量端插值档〔coreopsis 1.6@0.55 与 misc 1.25@1.50
 *   之间〕；高出花头层经 h² 顶权共构〔茎顶 0.90-0.96×h ⇒ 顶权高位——
 *   分枝头随动语义：整丛缓摆 h² 顶权 + 卡级高频共构〕）+ 卡级快颤两档域
 *   路由（uv.y 阈值 7.0 = 冻结 v 契约派生〔fan 域空置——两档〕）：**
 *   茎生叶梳齿卡 = 大羽裂叶铰接摆档 6-11 rad/s × ≤12mm**（6-11cm 大羽
 *   裂叶铰接摆——幅值 0.012〔briefing ≤10-15mm 候选带中值；hyl 茎生叶
 *   ≤6mm 的大叶上探端 + 丝裂轻质高响应〕+ aBend 卡基 0 → 尖权重契约实
 *   值〔3a hw 家族公式〕〕∥ **花头 = 高茎大花头档 7-12 rad/s × ≤13mm**
 *   （Ø 3.6-5.5mm 细茎 × 1m 级茎 × 4-5.5cm 头的花头摇曳——幅值 0.013
 *   〔briefing ≤12-15mm 候选带中值；misc 穗头 ≤6 / coreopsis ≤9 后的
 *   **1m 长茎弹性上探档**——细茎大花头观赏动感核心读向〕）；**茎管域
 *   aBend 恒 0 恒静**（细茎弹性摆动由整丛缓摆 h² 顶权承载——族判例沿承
 *   ）。aSeed 个体相位，hash 常数 89.317/73.529（与先例相位流去相关）。
 *   风动两档两卡同源不动（档间/卡间风相位一致 = 身份一致）。
 *
 * 【COS_WIND 十常数清单（3c species registry 消费转录源——canopy 单式取
 *   default 卡位花头 0.013 主导档常数转录）】
 *   ① 树高锚 0.875 m（倒数 1.14286——species 表/漂移锁同源）；② 缓摆摆幅
 *   0.044（相对摆幅 5.0%——briefing ~5% 候选带）；③ 缓摆频率 1.4 Hz 级；
 *   ④ 整丛相位 hash 常数 89.317（偏移 4.1）；⑤ 快颤相位 hash 常数 73.529
 *   （偏移 6.3）；⑥ 茎生叶梳齿卡幅值 0.012（≤12mm 大羽裂叶档）；⑦ 花头
 *   幅值 0.013（≤13mm 高茎大花头上探档）；⑧ 频率带 茎生叶 6.0+5.0（6-11）
 *   / 花头 7.0+5.0（7-12 rad/s）；⑨ 风标 (0.894, 0.447) + 下垂分量 0.15 +
 *   法线扑 0.9 + v 域路由阈值 7.0。
 *
 * 【透射四域——丝裂透空叶高透档（值域链记档）】**茎生羽裂叶域 0.32 丝裂
 *   高透**（briefing 0.30+ 候选带——misc 穗面 0.36 族内高位同量级带下段
 *   〔透空 alpha + 逆光蕾丝发亮读向；丝带宽 1.5mm 薄组织端——vs coreopsis
 *   实叶 0.26 的透空组织抬升〕；中绿透光色）∥ **舌片（花卡域）0.22 中透**
 *   （briefing 0.20-0.25 候选带中值——薄平展舌片逆光白粉透〔coreopsis
 *   0.23 邻位〕；**盘心实心低透 0.10**〔discRatio 盘域覆盖调制〕∥ **蕾态
 *   绿苞实心低透 0.10**〔蕾-开门调制——绿苞球实心读向〕——双调制 mix 链）
 *   ∥ **茎管 0.12 低透**（briefing 0.10-0.14 候选带中值——实心细茎长光程
 *   端〔misc/coreopsis 0.12 同判〕；scape 材质独立注入第四例）。
 *
 * 【014.10R 白短波吸收修**适用**判定（白端 population 第五消费者——交付
 *   即注入记档）】**rayWhite 0xf3ecef = 弱染色近白端**（luma ≈238 + spread
 *   r−g = +7 / b−g = +3 微粉晕白——hosta/zeph/hyl/misc 近白端链的同一谱
 *   位带：hyl 冷粉 spread 13 / misc 银白 spread 3 活体证伪双先例后，弱
 *   染色近白端对 day IBL 蓝谱暴露的**结构性敏感已成立为族判例** ⇒ 本例
 *   **交付即注入**〔misc「占位→校准轮改写」时序教训吸收——预判期占位
 *   交付已被活体证伪一次，同类谱位不再占位〕）⇒ warm 层注入
 *   （COS_HEAD_WARM_ABSORB——lights_fragment_end 后 append）+ '+warm' 键
 *   （default 三档 +dither+fat+warm）。**适用面 = 白端像素窗**（tone ≥
 *   0.80 开态白端舌片——三调门色层路由的罩直读）；**饱和端结构性免疫绕
 *   过**（misc 铜端绕过同构）：玫红 rayPink（r−g +125）/ 紫红 rayPurple
 *   （r−g +89）饱和端——tone 门三段路由天然绕过（白端罩 step(0.80, tone)
 *   = 0）；盘心 discGold（g−b +137 黄窗）/ 蕾态绿苞（绿窗）——(1 −
 *   max(disc, ring)) 域罩绕过 + (1 − budOn)；叶/茎域罩恒 0。3c/4 活体
 *   复核窗口保留（若白端未翻冷 ⇒ D30 校准轮按misc 反向时序改写不适用）。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 6 键，scape/depth
 *   = level 各 3 键——全 12 键互异）】
 *   - canopy default：花卡域 High = 头状双域全形（cos8θ 舌轮 + obovate
 *     宽差 + 端部平截钝齿 + 盘心点阵 40 + 总苞环 8 齿 + 蕾-开 + 三调门）
 *     / Mid·Low 花卡域 SIMPLE（**8 瓣粗轮剪影 + 盘域 coarse + 蕾-开 +
 *     三调 population 统计保留**——粉白混生谱远读身份主承载；点阵/钝齿/
 *     环齿随档去——影 pass 不吃点阵账族判例）；茎生叶域 High/Mid = 全蕾丝
 *     SDF（**身份轴全档保留至 Mid**）/ **Low = SOLID 简版**（柱壳卡体量
 *     剪影——丝带网格去〔Low 壳卡穿孔防御〕+ 色层档差：High = 叶团 /
 *     Mid·Low 去叶团 / Low = 去透射片元零噪声）；'+fat'（014.10R 花卡域
 *     对称阈补偿——朵级真比例第十二资产强制消费）+ '+warm'（白端像素窗
 *     ——default 三档 × '+dither+fat+warm'）。
 *   - canopy foliage：茎生叶域三档与 default 逐字同源（叶色两卡同源冻结
 *     ——**一年生营养体相**：主茎管 + 茎生叶保留〔scapeClosesAtAlt 例外
 *     行第二例〕）；花卡域分支不编译（键控兜底——结构性关闭由几何保证
 *     〔花序层关闭型：花卡/分枝管恒 0〕）。
 *   - scape：High = 平滑微变 + 基部微暗 + 透射 0.12；Mid = 平滑微变 + 透射
 *     （去基部微暗）；Low = 色调均值化零噪声采样 + 去透射。**不随 preset**
 *     （无 preset 参——管组两卡恒在〔例外行〕：foliage 同件消费）。
 *   - depth：茎生叶 SOLID SDF + 花卡 SIMPLE 两函数三档同体 + 茎管实心
 *     （不随 preset 分叉——两卡共享深度链，foliage 几何下花卡域分支 =
 *     无害死码，koe「深度色无关」先例同款）。
 *   - customProgramCacheKey：'cosmos:canopy'[:level][:preset]（default
 *     三档 × '+dither+fat+warm' / foliage 三键 × '+dither'）+ 'cosmos:
 *     scape'[:level]+dither + depth 3 键裸 = **12 键全异**。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High default 片元（域互斥取最重）：花卡路径 = z⁸ 三重平方链
 *     （9 mul + pow(r²,4) + 2 div ≈ 4×）+ 舌轮/环/盘域（min/max/pow 链 ≈
 *     3×）+ 盘心点阵（sin+cos + 环带场 ≈ 3.5×）+ 钝齿波（cos ×1 ≈ 1×）+
 *     色合成（三调 mix 链 + 双色 ≈ 2×）+ warm 修（lights 段 2× mix 纯
 *     ALU ≈ +1×）≈ **14.5×**（花卡 16 面/丛屏占小端——misc 穗面 14× 同
 *     量级）；叶路径 = 包络 SDF（pow×2 + min/mix ≈ 3.5×）+ 梳齿/丝带
 *     （fract/floor ≈ 3×）+ 色合成 ≈ 2× + 叶团 1× vnoise 3× ≈ **11.5×**
 *     → 取 **14.5×**（花卡路径最重）；Mid ≈ 7× / Low ≈ 3×；
 *   - scape High/Mid 片元 = 1× vnoise + ALU ≈ **4.5×**（透射注入纯 ALU
 *     +0）/ Low ≈ 1×；
 *   - 深度片元 = 叶 SOLID SDF + 花卡 SIMPLE（z⁸ 链 + 粗轮 pow）纯 ALU
 *     ≈ **6×**，**零噪声采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 卡种域开关 mix，无循环。**全资产零
 *     atan**（z⁸ 复数幂链免角向——misc 零 atan 判定的延续；总苞环齿/盘心
 *     点阵/钝齿波 = 复数域正弦余弦前向场；max/min 全双参）。
 *
 * 【镜像偏离记档（vs coreopsis/miscanthus 复制源——简报明示项，非契约
 *   破例）】
 *   ① vs coreopsis（第十七式首创者——整卡承接）：**三调 population 色
 *      轴 vs 单色金黄**（misc 穗双色门扩展三档的 tone remap 三段 raw 直
 *      读——色层路由三色 mix 链 vs coreopsis 单锚乘子）；**obovate 0.45
 *      更圆宽带 vs cuneate 0.55**（同向外宽于内、内半宽抬升——瓣带更圆
 *      宽 + wm 0.62-0.72 vs 0.52-0.60 近满轮）；**端部平截钝齿 0.25 ×
 *      钝齿波 vs 深缺刻 0.60 单楔缺**（≤3.75% Rb 浅钝端 + |a| 域 7π 钝齿
 *      波 3-5 齿 vs ≤9% Rb 瓣轴单楔缺——同科舌片端部语言差分锁）；**
 *      盘心黄亮 vs 深金青铜**（discGold vs discBronze——粉白瓣+金黄心
 *      同亮色系远读）；**warm 修适用 vs 不适用占位**（白端 population
 *      第五消费者 vs 高饱和黄端结构性免疫——coreopsis 占位 it 记档沿
 *      承）；**茎生体两卡域 vs 三卡域**（fan 空置——hyl 同构；cauline
 *      Leaf 域名 vs scapeCard）；**风动花头 0.013 上探 vs 0.009**（1m
 *      长茎弹性端）。
 *   ② vs miscanthus（梳齿条带 + 双色门近邻）：**羽状梳齿 vs 放射梳齿**
 *      （带位 = 叶轴归一坐标〔丝带横向排布〕vs 穗面扇收束带位——线性
 *      包络下带位 ∝ 位位的同族等价）；**透空 alpha 身份轴 vs 绒透点隙**
 *      （丝带占空 0.42857 organ 双单源 vs 点隙 0.42 统计——蕾丝透空为
 *      本资产身份轴不可降级）；**三档门 vs 双色门**（tone remap 三段扩
 *      展）；**深度 SIMPLE 统计等价先例对位**（misc 毛缘噪声影 pass 不
 *      吃 → cosmos 丝带细网格影 pass 不吃——同判例的两次适用）；**warm
 *      链时序差分**（misc 占位→校准轮改写 vs 本例交付即注入——misc 教
 *      训吸收记档）。
 *
 * 【契约缺口候选（归 015 族级收口；本文件零公共抽象扩展）】
 *   ① 整叶轮廓比 1.5-3.5 全谱带由 3a 卡幅域承载（SDF 归一域工作——族
 *      先例同判）；
 *   ② 丝带物理宽（1.5mm/3.5mm 定量锚）在归一域的折算 = 28 条/侧典型叶
 *      长直配——跨卡幅（横幅 2.5-6.9cm）丝带物理宽随卡幅漂移 ±40% 记档
 *      （统计纹理档恒定优先——远读等价；实测疑点归 3c）；
 *   ③ 二回丝裂数 4 丝/回裂片工程档无现实直句（一回 7 对 organ + 二回
 *      统计档——近帧 1m 可辨密度读向；族门横向复核候选）；
 *   ④ 蕾-开跨侧一致性（材质色门 raw posHash 直读 vs 3a stats 人口账——
 *      同式同源，跨侧恒等无缺口）；
 *   ⑤ 茎色红/酒红 population 端（NCS green or red/burgundy——绿主档，
 *      红端 aLeafRand 统计谱候选不承重记档沿 profile）；
 *   ⑥ 品种域（'Sensation'/'Purity'/'Seashells'/'Sonata' 等 14 系——
 *      域外记档归族门变体线〔iris f. alba 判例链第十例沿 profile〕）。
 *
 * 【合并对账记档（3a∥3b 冻结接口单显式对账——cosmosGeometry 已并行落地
 *   （2026-10-29 在盘）：本文件几何单源 import 消费，合并对账当日收口——
 *   四域 v 域值/字段名 + 头状花卡宽公式 ×1.3 + RB_NORM + toneOf 冻结式
 *   + 树高锚 0.875 逐位一致零回调】
 *   ① COSMOS_CARD_V_DOMAINS〔几何单源 re-export〕：四域值见域路由节；
 *      与 3a cosmosGeometry 导出逐位恒等（测试锁）；
 *   ② 花卡宽公式 ×1.30〔3a 冻结接口 1a——cosmosHeadCardWidthOf 几何
 *      单源〕+ COSMOS_HEAD_RB_NORM〔冻结接口 1b——直接 import 再导出
 *      零双写〕：本文件派生 GAIN 1.30 / W_MID 0.06175 导出；SDF 归一域
 *      恒定 Rb 直读（零涌现换算零重建分母零 Site 链）；
 *   ③ 蕾-开 + 三调门〔3a toneOf 冻结式同式〕：GLSL tone = (vLeafRand −
 *      0.25) × (1/0.75) 与 3a toneOf(gate) = (gate − budFraction)/
 *      (1 − budFraction) 逐式恒等（organ 单源注入——测试锁同式镜像）；
 *   ④ 花卡 aLeafRand = 蕾-开 + 三调 gate posHash raw ∈ [0,1)〔3a rand
 *      宿主同值双消费〕：蕾态 card.rand < 0.25 ⇒ 绿苞色读向；花卡 uv.u
 *      = 卡内横向 0-1 空间坐标（整头器官大卡零 s_c 锚——3a 冻结 misc
 *      DAG）；花径域 rng 归 3a（卡宽涌现 + 舌轮相位折入卡框）——材质
 *      SDF RB_NORM 恒定零尺寸涌现位 ⇒ 零双源冲突（结构性消除）；
 *   ⑤ 管组保留例外行〔对账预期〕：foliage 几何管组恒在〔主茎管 160〕⇒
 *      scape 材质 foliage 下 = 正常消费件（**vs coreopsis 无害多余件的
 *      反向差分**——hyl 同构例外行第二例）；3a 入口消费 buildCosmos
 *      Materials(level, preset) → { scape; canopy; canopyDepth } 冻结名
 *      逐位一致；
 *   ⑥ 树高锚 0.875m：profile slot-0 heightDomain 域中值直读（锚同步轮
 *      ——与 3a cosmosGeometry 模块头「树高锚同步轮」同口径）。
 *
 * uTime 接线（业界标准模式，沿先例）：材质级 material.uniforms.uTime
 *   （TimeUniformService 的扫描面）与 onBeforeCompile 里 shader.uniforms.uTime 挂同一对象
 *   引用——服务写一次，程序 uniform 即时生效，不触发重编译。
 *
 * 边界：工厂每次调用 new 全部材质（D17 所有权随调用移交，禁止模块级共享对象）；
 *   零贴图/零 DataTexture（D13）；GLSL float 字面量全带小数点；aSeed=0（DEV 普通
 *   Mesh 无该属性，WebGL 缺省属性值 0）路径相位退化为正常数——hash 无除法无
 *   NaN；多参 max 一律嵌套双参 max(a, max(b, c))（GLSL ES 无三参重载——hem 3b
 *   编译失败教训锁；本文件 max/min 全双参）；与先例的通用段（风动公式等）为
 *   复制改造非 import（资产私有，跨资产不耦合——organization.md 边界）；canopy
 *   冠色行（CROWN 双行——3c 接线 default=粉紫白混相 crownBlossom / foliage=
 *   丝裂灰绿 crownFoliage）与 meta swatch（3a）消费 COSMOS_PRESET_COLOR_
 *   ANCHORS（多处同源锚点，合并对账用）；树高锚直读 profile slot-0
 *   heightDomain（锚同步轮无独立锚值）；色锚九键 3b 定档零微调（冻结接口①
 *   记档——实测涌现需回调时报回主代理对账后改）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
// 冻结接口（3a cosmosGeometry 已并行落地 2026-10-29——**几何单源 import 消费，合并对账当日收口：
// 四域 v 域值/字段名逐位一致零回调 + 头状花卡宽公式 cosmosHeadCardWidthOf〔花径×1.3 整头变径〕
// + COSMOS_HEAD_RB_NORM 归一头半径 + toneOf 冻结式同式**，记档见模块尾合并对账节）
import {
  COSMOS_CARD_V_DOMAINS,
  COSMOS_HEAD_RB_NORM,
  cosmosHeadCardWidthOf,
} from './cosmosGeometry';
import {
  COSMOS_HEAD_PARAMS,
  COSMOS_LEAF_PARAMS,
  COSMOS_PRESET_COLOR_ANCHORS,
  COSMOS_SLOT0_PROFILE,
} from './cosmosShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`cosmos 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口落点（3a cosmosGeometry 已并行落地——族常例 DAG = 几何单源 import
//    再导出〔iris/hem/oph/hosta/zeph/hyl/misc/coreopsis 同构〕；合并对账记档
//    ①②③④⑤⑥ 见模块尾〕──────────────────────────────────────────────────────

/**
 * 四域卡组 v 域（fan 叶〔空置〕∥ 茎生叶卡 ∥ 茎管 ∥ 头状花卡——茎生体双层
 * 株型四域构型）。**3a 几何冻结导出再导出**（测试锁 re-export 恒等——族
 * DAG 单源；阈值 3.0/6.0/7.0 与族先例逐位同值；字段名 caulineLeaf〔茎生体
 * 命名〕+ head；tube = emitBarkDomainTube 皮域原生同址〔D49 #4 禁改写〕⇒
 * 花卡域恒后置——域序结构性锁定；fanLeaf [0.0, 2.97] 空置域——fanCount 0
 * 零值谱位第二例的域结构侧，hyl 先例）。
 */
export { COSMOS_CARD_V_DOMAINS };
export type { CosmosCardVDomains } from './cosmosGeometry';

/** 路由阈值：茎生叶卡域起点（叶 SDF 域内归一基） */
const V_LEAF_CAULINE = COSMOS_CARD_V_DOMAINS.caulineLeaf.vBase;
/** 茎管域起点（深度实心分支——冻结值派生；主茎管 + 分枝管双管域） */
const TUBE_BASE = COSMOS_CARD_V_DOMAINS.tube.vBase;
/** 花卡域起点（canopy 花分支 / 深度花分支 / 风动花档路由 / 透射花域 / fat 域门——冻结值派生） */
const HEAD_BASE = COSMOS_CARD_V_DOMAINS.head.vBase;

/** 茎生叶卡域跨度（lv 归一分母） */
const CAULINE_LEAF_SPAN = COSMOS_CARD_V_DOMAINS.caulineLeaf.vTip - COSMOS_CARD_V_DOMAINS.caulineLeaf.vBase;
/** 花卡 v 域上界/跨度（归一卡心框派生） */
const HEAD_TIP = COSMOS_CARD_V_DOMAINS.head.vTip;
const HEAD_SPAN = HEAD_TIP - HEAD_BASE;

// ── organ 参数单源派生（COSMOS_HEAD_PARAMS / COSMOS_LEAF_PARAMS——全部经
//    profile 器官组派生注入，零本地魔法数；3a 几何不读蕾-开/三调门——3b 独占
//    消费〔冻结接口③〕〕──────────────────────────────────────────────────────

/** 蕾-开人口比（organ 组 budFraction 0.25 单源直读——蕾-开 posHash 阈值门；**导出供测试单源消费**） */
export const COSMOS_BUD_FRACTION = COSMOS_HEAD_PARAMS.budFraction;
/** 舌轮瓣数（organ 组 rayCount 8 单源直读——cos8θ 八瓣场结构计数锚；整数瓣场第二例消费） */
export const COSMOS_RAY_COUNT = COSMOS_HEAD_PARAMS.rayCount;
/** 舌片倒卵宽差强度（organ 组 rayObovateStrength 0.45 单源直读——obovate pow 宽差指数；vs coreopsis cuneate 0.55 更圆宽带） */
export const COSMOS_RAY_OBOVATE_STRENGTH = COSMOS_HEAD_PARAMS.rayObovateStrength;
/** 舌片端部平截钝齿强度（organ 组 rayNotchStrength 0.25 单源直读——浅钝端弱表达；vs coreopsis 0.60 深缺刻差分锁） */
export const COSMOS_RAY_NOTCH_STRENGTH = COSMOS_HEAD_PARAMS.rayNotchStrength;
/** 盘心直径/花径占比（organ 组 discRatio 0.20 单源直读——盘心域径向边界） */
export const COSMOS_DISC_RATIO = COSMOS_HEAD_PARAMS.discRatio;
/** 盘心管状花点阵数（organ 组 discDotCount 40 单源直读——盘心点阵统计纹理密度） */
export const COSMOS_DISC_DOT_COUNT = COSMOS_HEAD_PARAMS.discDotCount;
/** 总苞环齿数（organ 组 phyllaryRingCount 8 单源直读——总苞环 8 齿结构计数） */
export const COSMOS_PHYLLARY_RING_COUNT = COSMOS_HEAD_PARAMS.phyllaryRingCount;
/** 总苞环带宽/花径（organ 组 phyllaryRingWidth 0.20 单源直读——环带径向宽比率） */
export const COSMOS_PHYLLARY_RING_WIDTH = COSMOS_HEAD_PARAMS.phyllaryRingWidth;
/** 三调门·深紫红端比值（organ 组 rayPurpleFraction 0.30 单源直读——tone remap 第一段阈值） */
export const COSMOS_RAY_PURPLE_FRACTION = COSMOS_HEAD_PARAMS.rayPurpleFraction;
/** 三调门·玫红主档比值（organ 组 rayPinkFraction 0.50 单源直读——population 主档端） */
export const COSMOS_RAY_PINK_FRACTION = COSMOS_HEAD_PARAMS.rayPinkFraction;
/** 三调门·白端比值（organ 组 rayWhiteFraction 0.20 单源直读——白短波修适用候选端人口） */
export const COSMOS_RAY_WHITE_FRACTION = COSMOS_HEAD_PARAMS.rayWhiteFraction;
/** 三调 tone remap 白端门限（紫红 0.30 + 玫红 0.50 = 0.80——tone ≥ 本值路由 rayWhite；**3a toneOf 三段同式冻结**） */
export const COSMOS_TONE_WHITE_GATE = COSMOS_RAY_PURPLE_FRACTION + COSMOS_RAY_PINK_FRACTION;
/** 三调 tone remap 玫红门限（紫红 0.30——tone < 本值路由 rayPurple） */
export const COSMOS_TONE_PINK_GATE = COSMOS_RAY_PURPLE_FRACTION;
/** 盘心点阵环数（discDotCount / rayCount 单源派生 = 40/8 = 5 环 × 8 点——色层统计位非 alpha 位） */
export const COSMOS_DISC_RING_COUNT = COSMOS_HEAD_PARAMS.discDotCount / COSMOS_HEAD_PARAMS.rayCount;
/** 末回裂片丝宽（organ 组 pinnaWidth 0.0015 单源直读——"ultimate lobes to 1.5 mm wide" FOC/FNA 定量锚） */
export const COSMOS_PINNA_WIDTH = COSMOS_LEAF_PARAMS.pinnaWidth;
/** 梳齿条带中心距（organ 组 pinnaPitch 0.0035 单源直读——丝带间距/齿距） */
export const COSMOS_PINNA_PITCH = COSMOS_LEAF_PARAMS.pinnaPitch;
/** 沿中轴一回裂片对数（organ 组 pinnaPairCount 7 单源直读——包络梳齿站数） */
export const COSMOS_PINNA_PAIR_COUNT = COSMOS_LEAF_PARAMS.pinnaPairCount;
/** 二回丝裂数/回裂片（工程档 4——一回裂片对 × 丝带数的二回统计折算：7 × 4 = 28 丝带/侧，典型叶长 ~10cm 下丝宽 ≈1.5mm / 中距 ≈3.5mm 归一域直配） */
export const COSMOS_PINNA_THREADS_PER_PINNA = 4;
/** 羽裂丝带总数/侧（pinnaPairCount × 4 = 28——SDF 丝带网格条带数单源派生） */
export const COSMOS_PINNA_THREAD_COUNT = COSMOS_LEAF_PARAMS.pinnaPairCount * COSMOS_PINNA_THREADS_PER_PINNA;
/** 羽裂丝带占空（pinnaWidth/pinnaPitch = 1.5/3.5 ≈ 0.42857 organ 双单源折算——透空率 ~57% 蕾丝身份轴） */
export const COSMOS_PINNA_THREAD_DUTY = COSMOS_LEAF_PARAMS.pinnaWidth / COSMOS_LEAF_PARAMS.pinnaPitch;
/** 上部茎生叶尺度乘子（organ 组 upperLeafScale 0.60——3a 卡幅消费；材质侧 re-export 记账） */
export const COSMOS_UPPER_LEAF_SCALE = COSMOS_LEAF_PARAMS.upperLeafScale;

/**
 * 头状花卡归一域常数（**几何单源 3a 冻结接口 1a/1b**）：花卡宽 =
 * cosmosHeadCardWidthOf(花径) = 花径 × 1.30 ⇒ **归一头半径恒 = 0.5/1.3 ≈
 * 0.38462 卡幅**（COSMOS_HEAD_RB_NORM 几何导出 import 再导出——禁双写；
 * 各向同性方卡——SDF 全比率直读：盘心 discRatio 0.20 / 舌轮 / 总苞环宽
 * 均以 Rb 比率工作，花径逐卡涌现全档精确缩放——**零 s_c 锚零 Site 链零
 * 方案 A 重建**〔misc 穗面卡同构 DAG〕）。
 */
export { COSMOS_HEAD_RB_NORM };
/** 头状花卡宽增益（几何单源派生 = 卡宽/花径 = 1.30——测试锁同式恒等） */
export const COSMOS_HEAD_CARD_W_GAIN = cosmosHeadCardWidthOf(0.05) / 0.05;
/** 头径域中值花卡宽（记账位 re-export——3c 转录/合并对账用；GLSL 零消费） */
export const COSMOS_HEAD_CARD_W_MID =
  cosmosHeadCardWidthOf(COSMOS_HEAD_PARAMS.headDiameterMin + COSMOS_HEAD_PARAMS.headDiameterSpan / 2);

/**
 * 树高锚（风动摆幅归一 / 丛内自遮蔽参考）：profile slot-0 heightDomain 域
 * 中值 **0.875m** 同源直读（[0.80, 0.15] → 0.80 + 0.075 = 0.875——3a
 * cosmosGeometry 模块头「树高锚同步轮」同口径；草本锚同步；锚同步轮直读
 * 涌现值无独立锚值；3c 实测后偏差 >2% 归校准轮同步回调）。**导出供测试
 * 单源对账**。
 */
export const COSMOS_TREE_HEIGHT =
  COSMOS_SLOT0_PROFILE.heightDomain[0] + COSMOS_SLOT0_PROFILE.heightDomain[1] / 2;

// ── 色锚单源（冻结接口①——COSMOS_PRESET_COLOR_ANCHORS 单源 import 消费，
//    禁手写十六进制禁双写；DAG 上游 = cosmosShapeProfile 冻结表——9 键中
//    七键材质侧消费〔crownBlossom/crownFoliage = 3c 冠色行消费面本文件零
//    GLSL 消费〕；**3b 定档零微调记档**〔九键工程候选值逐位采纳——代码面
//    hex 零内联，全部经该导出〕〕────────────────────────────────────────────

export { COSMOS_PRESET_COLOR_ANCHORS };
export type { CosmosPresetColorAnchors } from './cosmosShapeProfile';

/** 茎生叶卡基色：第十绿丝裂灰绿混相端 #709a62（leaf——default/foliage 两卡同源；本种叶色志书无直句〔缺位〕→ S1/S3 medium-green 照片端 Inferred 弱档 + 透空视觉混相暗化效应〔裁定 3〕→ (112,154,98)——R−B = +14 微暖尾 + G−R = 42 中低饱和 + luma ≈133——族内叶绿十重互异逐位核验注释见 profile 色锚表） */
export const COSMOS_LEAF_CARD_COLOR = COSMOS_PRESET_COLOR_ANCHORS.leaf;
/** 茎管基色：中绿微深 #5f8f52（stem——**主茎管 + 分枝管材质色单源键**；"Stems … green or red/burgundy, smooth" NCS → 绿主档〔红端 population 记档不承重〕→ (95,143,82)——R−B = +13 + G−R = 48——vs leaf（14/42/133）同调微深差分〔细茎微暗于丝裂叶面的器官对比——coreopsis stem/leaf 同型派生〕；**foliage 卡同消费**〔scapeClosesAtAlt 例外行第二例：管组两卡恒在〕） */
export const COSMOS_STEM_COLOR = COSMOS_PRESET_COLOR_ANCHORS.stem;
/** 蕾态绿苞锚 #82b56e（budGreen——**蕾-开门蕾态端色键**：蕾期绿苞球读向〔总苞绿苞 + 未展舌轮绿基调〕→ leaf 提亮一档派生 (130,181,110)——R−B = +20 + G−R = 51 + luma ≈155 亮一档同绿相〔hosta bract / coreopsis budGreen 同构派生〕；蕾态人口 posHash < 0.25 的色层路由端 + 总苞环背衬域绿件色） */
export const COSMOS_BUD_GREEN_COLOR = COSMOS_PRESET_COLOR_ANCHORS.budGreen;
/** 舌片深紫红锚 #8e3568（rayPurple——**三调门第一档色层键**：「紫红色」FRPS + FOC key "purple/purplish/violet" + S2 violet-purple 实读 → (142,53,104)——R−G = +89 ∧ B−G = +51 双正窗深端〔粉紫窗 r−g ≥ N ∧ b−g ≥ N 的深端人口——hyl 弱双正的饱和升级版，窗型 3c 标定〕+ luma ≈90 深端；开态 tone < 0.30 人口路由；白短波修结构性免疫端〔饱和深紫红〕） */
export const COSMOS_RAY_PURPLE_COLOR = COSMOS_PRESET_COLOR_ANCHORS.rayPurple;
/** 舌片玫红主档锚 #dc5f8a（rayPink——**花色主锚 = 粉白 population 色轴第九位的主档端**：「粉红色」FRPS + FOC "pink, rose-pink" + S2 rose-pink/S4 品红主档实读 → (220,95,138)——R−G = +125 ∧ B−G = +43 双正窗主读端（玫红饱和谱）+ luma ≈146；**粉谱位 herb 第二例**（hyl 冷粉 0xe9dce4 弱双正 +5/+8 后的饱和玫红端——同键位谱位差分）；开态 0.30 ≤ tone < 0.80 主档人口路由；default 花卡舌轮主体色〔aLeafRand 统计谱——S4 第四调淡粉紫 ⊂ 本档统计谱变异承载〕；白短波修结构性免疫端〔饱和端〕） */
export const COSMOS_RAY_PINK_COLOR = COSMOS_PRESET_COLOR_ANCHORS.rayPink;
/** 舌片白端锚 #f3ecef（rayWhite——**三调门第三档色层键**：「白色」FRPS/FOC/NCS 三源 + S2 white/S4 白实读 → (243,236,239)——R−G = +7 / R−B = +4 / B−G = +3 近中性微粉晕白端（暖白微粉——非纯白）+ luma ≈238 高亮低饱——白窗双阈主读端；开态 tone ≥ 0.80 白端人口路由；**014.10R 白短波修适用端**〔弱染色近白端第五消费者——本文件交付即注入，罩 = 白端像素窗〕） */
export const COSMOS_RAY_WHITE_COLOR = COSMOS_PRESET_COLOR_ANCHORS.rayWhite;
/** 盘心黄亮锚 #f0c53c（discGold——**头状双域卡的盘心域色键·黄亮端**〔vs coreopsis discBronze 0xa8751c 深金青铜的同科双色读向差分：粉白瓣 + 金黄心同为亮色系远读「粉浮层+金点心」〕：「管状花黄色」FRPS + "Disk corollas yellow or orange" FOC + S1/S2 金黄双实读 → (240,197,60)——R−G = +43 ∧ G−B = +137 + luma ≈194 亮金黄〔黄端窗内保持 r−g = 43 ≥ 25 ∧ g−b = 137 ≥ 80——盘心 = 花信号的一部分〕；盘心点阵亮色层；白短波修免疫端〔b−r = −180 深负暖端〕） */
export const COSMOS_DISC_GOLD_COLOR = COSMOS_PRESET_COLOR_ANCHORS.discGold;

/** canopy 工厂 preset 参合法值（default/foliage = 结构级双卡分源〔3a 卡内容路由〕——本类型 = 材质侧路由面） */
export type CosmosMaterialPresetId = 'default' | 'foliage';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(COSMOS_LEAF_CARD_COLOR);
const stemLinear = new THREE.Color(COSMOS_STEM_COLOR);
const budGreenLinear = new THREE.Color(COSMOS_BUD_GREEN_COLOR);
const rayPurpleLinear = new THREE.Color(COSMOS_RAY_PURPLE_COLOR);
const rayPinkLinear = new THREE.Color(COSMOS_RAY_PINK_COLOR);
const rayWhiteLinear = new THREE.Color(COSMOS_RAY_WHITE_COLOR);
const discGoldLinear = new THREE.Color(COSMOS_DISC_GOLD_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/scape 共用：同公式同相位同常数——管卡同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆大体量草本档（aSeed 个体相位）+ 卡级快颤两档**卡种
 * 域路由**（uv.y 阈值 7.0 = 冻结 v 契约派生〔fan 域空置——茎生叶 ∥ 花头
 * 两档；hyl 茎生体两档同构〕）：茎生羽裂梳齿卡**大羽裂叶铰接摆档**（6-11
 * rad/s × ≤12mm——briefing ≤10-15mm 候选带中值；hyl 茎生叶 ≤6mm 的大叶
 * 上探端 + 丝裂轻质高响应；aBend 卡基 0 → 尖权重契约实值〔3a hw 家族
 * 公式〕）/ 花卡**高茎大花头档**（7-12 rad/s × ≤13mm——Ø3.6-5.5mm 细茎 ×
 * 1m 级茎 × 4-5.5cm 头的花头摇曳；misc 穗头 ≤6 / coreopsis ≤9 后的 **1m
 * 长茎弹性上探档**——briefing ≤12-15mm 候选带中值；茎顶/分枝端头随动语义：
 * 整丛缓摆 h² 顶权〔茎顶 0.90-0.96×h 顶权高位〕+ 本档高频摇曳共构）。
 * 茎管域 aBend ≡ 0 恒静（细茎弹性摆动由整丛缓摆 h² 顶权承载——族判例
 * 沿承）。公式方法沿先例验收配方；数值记档：hash 常数 89.317/73.529
 * （与先例相位流去相关）+ 树高锚 **0.875m 同源**（×1.14286——profile
 * slot-0 heightDomain 域中值直读）。
 */
const COS_WIND = /* glsl */ `
// cosmos wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float cosWindPhase = fract(sin(aSeed * 89.317 + 4.1) * 43758.5453);
float cosWindH = clamp(position.y * ${fmt(1 / COSMOS_TREE_HEIGHT)}, 0.0, 1.0); // /0.875m 同源锚（profile slot-0 heightDomain [0.80, 0.15] 域中值 0.875 直读——3a 模块头锚同步轮同口径；3c 实测偏差 >2% 归校准轮）
float cosSway = cosWindH * cosWindH * 0.044 * sin(uTime * 1.4 + cosWindPhase * 6.28318 + cosWindH * 1.7); // 摆幅 0.044 大体量草本档（相对摆幅 5.0%〔0.044/0.875——briefing ~5% 候选带：zeph 4.9% / iris 5.1% / coreopsis 5.1% / hem 5.6% / hosta 5.8% / oph 6.2% / misc 6.1% 谱中位带〕）/ 频率 1.4（0.875m 大体量端插值档——coreopsis 1.6@0.55 与 misc 1.25@1.50 之间）；高出花头层经 h² 顶权共构（茎顶 0.90-0.96×h 顶权高位——分枝头随动）
// 卡级快颤两档（卡种域路由 uv.y 阈值 7.0 = 冻结 v 契约派生〔fan 域空置——茎生叶 ∥ 花头两档〕；茎管域 aBend ≡ 0 恒静）：茎生羽裂梳齿卡大叶档（6–11 rad/s × ≤12mm——丝裂轻质高响应）/ 花头高茎大花头档（7–12 × ≤13mm——misc ≤6 / coreopsis ≤9 后 1m 长茎弹性上探端）
float cosIsHead = step(${fmt(HEAD_BASE)}, uv.y);
float cosFlutterPhase = fract(sin((aSeed + aLeafRand) * 73.529 + 6.3) * 43758.5453);
float cosFlutterAmp = mix(0.012, 0.013, cosIsHead); // 茎生叶梳齿卡 ≤12mm（6-11cm 大羽裂叶铰接摆——hyl ≤6mm 大叶上探端）/ 花头 ≤13mm（高茎大花头摇曳——briefing ≤12-15mm 候选带中值）
float cosFlutterW = mix(6.0 + 5.0 * cosFlutterPhase, 7.0 + 5.0 * cosFlutterPhase, cosIsHead); // 6–11 / 7–12 rad/s 两档
float cosFlutter = aBend * cosFlutterAmp * sin(uTime * cosFlutterW + cosFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (cosSway + cosFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(cosSway) * 0.15; // 摆动弧线下垂分量
transformed += objectNormal * cosFlutter * 0.9; // 卡面沿法线微扑（茎管 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/scape 共用同一常量——茎管组 aLeafRand/aBend 恒 0 契约） */
const COS_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 二回羽裂梳齿透空叶 SDF（茎生叶卡专用——族内裂叶首例；表面 High/Mid 全蕾丝
//    与 Low/深度 SOLID 简版两变体——深度面裂隙简化判定记档见模块头裁定 3 ④）──────

/**
 * 秋英茎生羽裂叶覆盖率·全蕾丝版（茎生叶卡 uv：**u = 卡内横向空间坐标
 * [0,1]（s = u−0.5 卡心居中——014.1 修复轮族规范，禁相位式误用/零世界投影）**
 * ；v = 域原始坐标 [caulineLeaf 域 3.0-5.95] 归一 lv ∈ [0,1] 叶基 0 →
 * 叶尖 1：1 卡 = 1 叶真比例〔整叶轮廓横幅 × 整叶全长——**aspect 语义重构
 * 首例的卡面侧**，几何 3a 承载〕；逐卡 hash 源 = **aLeafRand**〔茎生叶
 * = rng 第 6 draw 原始值宿主——hyl 同构〕）：**三角-卵形包络 × 羽裂梳齿
 * 透空网格**三层：
 * ① **三角-卵形整叶包络**（"broadly triangular-ovate" S3 双问：峰前位
 *    pk 0.16-0.28 宽端近基 + 基宽比 bwf 0.55-0.72 抱茎宽带 + 顶端渐尖
 *    指数 ap 0.85-1.25 近直边三角侧 ± 凸度〔ap ≈ 1 = 直边三角〕——半宽 =
 *    hwm·min(基侧弓升, 峰后渐尖锥)；整叶轮廓比 1.5-3.5 归 3a 卡幅域）；
 * ② **一回裂片对梳齿调制 7 对/侧**（pinnaPairCount organ 单源——沿中轴
 *    梳齿波 fract(lv·7 + 逐卡偏移)：齿体 duty ~0.6 / 裂缺切入 28%——羽
 *    轴梳齿剪影读向〔misc 穗卡放射梳齿 → 羽状梳齿方法近邻：带位 = 叶轴
 *    归一坐标〕；对生十字叶序载波归 3a 几何零消费）；
 * ③ **羽裂丝带透空网格**（**蕾丝身份轴——丝裂透空不可降级为实心叶**：
 *    丝带占空 = pinnaWidth/pinnaPitch ≈ 0.42857 organ 双单源折算〔透空率
 *    ~57%〕；丝带数 28 条/侧 = pinnaPairCount 7 × 4 丝/回〔典型叶长
 *    ~10cm 下丝宽 ≈1.5mm / 中距 ≈3.5mm 归一域直配〕；**中轴实心旁路**
 *    〔近无柄抱茎 + 丝带载轴——半宽 0.030-0.075 软过渡〕+ **基带实心**
 *    〔lv < 0.04-0.09 叶基抱茎连续——max 双参联合〕）。
 * **零脉载波 absence**（末回丝状细度已由丝带网格承载——脉序志书面缺位
 * 不编造）；**两面近同色 absence**（零 gl_FrontFacing）。**零 facVnoise
 * 引用是深度材质不挂噪声库的前提**；返回近似符号距离的覆盖率坡（edge/
 * 0.03 中卡 AA 口径）。out 参三通道无条件覆写（X4000 口径）。**High/Mid
 * 表面变体**（Low 表面 + 深度 = SOLID 简版——模块头裁定 3 ④）。
 */
const COS_LEAF_SDF = /* glsl */ `
float cosLeafAlpha(vec2 cosLUv, float cosLR, out float cosLLw, out float cosLLv, out float cosLLh) {
  cosLLw = 0.0; cosLLv = 0.5; cosLLh = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float cosLS = cosLUv.x - 0.5; // 卡内横向空间坐标（014.1 修复轮族规范——u [0,1] 卡心居中）
  float cosLLn = (cosLUv.y - ${fmt(V_LEAF_CAULINE)}) * ${fmt(1 / CAULINE_LEAF_SPAN)}; // 茎生叶域归一（caulineLeaf [3.0, 5.95] → lv 叶基 0 → 叶尖 1）
  float cosLLvN = clamp(cosLLn, 0.0, 1.0);
  // 逐卡变奏（aLeafRand 通道）：包络四参 + 梳齿相位 + 丝带相位
  float cosLH1 = fract(cosLR * 8.31);
  float cosLHwm = 0.46 + 0.04 * fract(cosLH1 * 6.17); // 最宽半幅 0.46-0.50（真比例满幅——NCS 轮廓横幅 2.5-7.6cm 直配卡宽）
  float cosLPk = 0.16 + 0.12 * fract(cosLH1 * 3.37); // 峰前位 0.16-0.28（三角-卵形宽端近基——S3 双问 broadly triangular-ovate）
  float cosLBwf = 0.55 + 0.17 * fract(cosLH1 * 6.53); // 基宽比 0.55-0.72（抱茎宽带——近无柄 0-1cm 柄段不建二段）
  float cosLAp = 0.85 + 0.40 * fract(cosLH1 * 5.29); // 顶端渐尖指数 0.85-1.25（近直边三角侧 ± 凸度——ap ≈ 1 直边三角）
  float cosLLow = cosLBwf + (1.0 - cosLBwf) * smoothstep(0.0, cosLPk, cosLLvN); // 基侧弓升（宽端近基）
  float cosLUpT = clamp((1.0 - cosLLvN) / max(1.0 - cosLPk, 0.0001), 0.0, 1.0); // 峰后归一（峰位 → 叶尖）
  float cosLUp = pow(cosLUpT, cosLAp); // 峰后渐尖锥（直边三角侧 ± 凸度）
  float cosLWidth = min(cosLLow, cosLUp); // 包络宽比（双侧拼接）
  // ② 一回裂片对梳齿调制（pinnaPairCount 7 organ 单源——裂缺切入 28% 的羽轴梳齿剪影）
  float cosLPn = fract(cosLLvN * ${fmt(COSMOS_PINNA_PAIR_COUNT)} + fract(cosLH1 * 3.71)); // 梳齿站（7 对/侧 + 逐卡相位偏移）
  float cosLPnTooth = 1.0 - smoothstep(0.58, 0.76, cosLPn); // 齿窗（齿体 duty ~0.6 / 裂缺 0.4）
  float cosLEnvHw = cosLHwm * cosLWidth * (0.72 + 0.28 * cosLPnTooth); // 梳齿调制包络半宽（裂缺切入 28%）
  cosLLw = clamp(abs(cosLS) / max(cosLEnvHw, 0.0001), 0.0, 1.5); // 横向归一（0 中轴 → 1 叶缘）
  cosLLv = cosLLvN; // 叶纵向
  cosLLh = cosLH1; // 逐卡 hash（变奏色层消费）
  float cosLEnv = clamp((cosLEnvHw - abs(cosLS)) / 0.03 + 0.5, 0.0, 1.0); // 包络覆盖率（坡宽 0.03 中卡 AA——三档同步）
  // ③ 羽裂丝带透空网格（蕾丝身份轴——占空 0.42857 = pinnaWidth/pinnaPitch organ 双单源折算；透空率 ~57%）
  float cosLBand = cosLLvN * ${fmt(COSMOS_PINNA_THREAD_COUNT)} + fract(cosLH1 * 7.13); // 丝带位（28 条/侧 = 7 回裂片对 × 4 丝/回 + 逐卡相位偏移）
  float cosLComb = 1.0 - smoothstep(${fmt(COSMOS_PINNA_THREAD_DUTY - 0.08)}, ${fmt(COSMOS_PINNA_THREAD_DUTY + 0.08)}, fract(cosLBand)); // 丝带窗（fract < 0.42857 丝带 / ≥ 裂隙——AA 带 0.08）
  float cosLRachis = 1.0 - smoothstep(0.030, 0.075, abs(cosLS)); // 中轴实心旁路（近无柄抱茎 + 丝带载轴）
  float cosLBase = 1.0 - smoothstep(0.04, 0.09, cosLLvN); // 基带实心（叶基抱茎连续）
  float cosLSolid = max(cosLRachis, cosLBase); // 实心旁路联合（双参 max）
  return clamp(cosLEnv * mix(cosLComb, 1.0, cosLSolid), 0.0, 1.0); // 包络 × 丝带网格（旁路实心）
}
`;

/**
 * 秋英茎生羽裂叶覆盖率·SOLID 简版（**Low 表面 + 深度三档同体**）：alpha
 * 核心 = 三角-卵形包络 + 一回裂片对梳齿剪影（**丝带网格去——统计等价
 * 简化**：misc silkEdge 深度 SIMPLE 先例对位〔影贴图 texel 下 3.5mm 级
 * 丝带 = 亚像素噪声，影 pass 不吃细网格账〕+ Low 表面 = 茎叶柱壳卡体量
 * 剪影〔壳卡 v 域与茎生叶卡同址——蕾丝网格会在 Low 壳上穿孔破坏体量
 * 读向〕）；包络/梳齿核心与全蕾丝版逐式同源（同参数同 hash——剪影连续
 * ）；坡宽 0.05（远读软）。out 参三通道无条件覆写。
 */
const COS_LEAF_SDF_SOLID = /* glsl */ `
float cosLeafAlpha(vec2 cosLUv, float cosLR, out float cosLLw, out float cosLLv, out float cosLLh) {
  cosLLw = 0.0; cosLLv = 0.5; cosLLh = 0.0; // 无条件覆写基线（X4000 口径）
  float cosLS = cosLUv.x - 0.5; // 卡内横向空间坐标（族规范）
  float cosLLn = (cosLUv.y - ${fmt(V_LEAF_CAULINE)}) * ${fmt(1 / CAULINE_LEAF_SPAN)}; // 茎生叶域归一
  float cosLLvN = clamp(cosLLn, 0.0, 1.0);
  float cosLH1 = fract(cosLR * 8.31);
  float cosLHwm = 0.46 + 0.04 * fract(cosLH1 * 6.17); // 最宽半幅（与全蕾丝版逐式同源）
  float cosLPk = 0.16 + 0.12 * fract(cosLH1 * 3.37); // 峰前位（三角-卵形宽端近基）
  float cosLBwf = 0.55 + 0.17 * fract(cosLH1 * 6.53); // 基宽比（抱茎宽带）
  float cosLAp = 0.85 + 0.40 * fract(cosLH1 * 5.29); // 顶端渐尖指数
  float cosLLow = cosLBwf + (1.0 - cosLBwf) * smoothstep(0.0, cosLPk, cosLLvN);
  float cosLUpT = clamp((1.0 - cosLLvN) / max(1.0 - cosLPk, 0.0001), 0.0, 1.0);
  float cosLUp = pow(cosLUpT, cosLAp);
  float cosLWidth = min(cosLLow, cosLUp);
  float cosLPn = fract(cosLLvN * ${fmt(COSMOS_PINNA_PAIR_COUNT)} + fract(cosLH1 * 3.71)); // 梳齿站（与全蕾丝版同式）
  float cosLPnTooth = 1.0 - smoothstep(0.58, 0.76, cosLPn);
  float cosLEnvHw = cosLHwm * cosLWidth * (0.72 + 0.28 * cosLPnTooth); // 梳齿调制包络半宽（丝带网格去——统计等价简化记档）
  cosLLw = clamp(abs(cosLS) / max(cosLEnvHw, 0.0001), 0.0, 1.5);
  cosLLv = cosLLvN;
  cosLLh = cosLH1;
  return clamp((cosLEnvHw - abs(cosLS)) / 0.05 + 0.5, 0.0, 1.0); // 坡宽 0.05（远读软——影 pass 统计剪影）
}
`;

// ── 头状双域花卡 SDF（第十七式第二消费者——表面 High 全形 / Mid·Low·深度 SIMPLE 共用族）──────

/**
 * 头状双域花卡覆盖率·High 全形（花卡 uv：**u = 卡内横向空间坐标 [0,1]
 * （s = u−0.5 卡心居中——014.1 族规范）∥ v = 花卡域归一卡心框 tv = (v−
 * 7.0)·(1/2.95) − 0.5 ∈ [-0.5, 0.5]**——**归一域器官卡 DAG〔3a 冻结 misc
 * 穗面卡同型〕**：零 s_c 锚零 Site 链零方案 A 重建，花径 4.0-5.5cm 逐卡
 * 涌现由**卡宽** = cosmosHeadCardWidthOf(花径) = 花径 ×1.30 承载 ⇒ 归一
 * 头半径恒 0.38462 卡幅（Rb 常量——SDF 全比率直读）；逐卡 hash 源 =
 * **aLeafRand raw posHash**〔蕾-开 + 三调门共源——misc 穗面卡同判：门
 * raw 直读 + h1 = fract(rand·6.89) 变奏共源弱相关记档〕）：三域复合单卡：
 * - **舌轮域**：cos8θ 八瓣场（整数瓣场第二例消费——**z⁸ = ((z²)²)² 三重
 *   平方链**免 atan；|z|⁸ = (r²)⁴ 显式界 + 朵心 0 除守卫）+ **obovate
 *   pow 宽差**（半宽 = wm·pow(rn, rayObovateStrength 0.45 organ 单源)
 *   ——**外宽于内且更圆宽**〔vs coreopsis cuneate 0.55：pow(rad, 0.45) >
 *   pow(rad, 0.55) ∀ rad ∈ (0,1)——内半宽抬升；wm 0.62-0.72 近满轮
 *   （舌片宽 12-18mm → 周长覆盖 ~76-83% saucer 平展一轮）〕）+ **端部
 *   平截 3-5 钝齿弱表达**（rayNotchStrength 0.25 organ 单源 × 0.15 深度
 *   系数 × 平截带 × 钝齿波 cos(|a|·7π)——3-5 钝齿统计档、深度 ≤3.75% Rb
 *   〔vs coreopsis 0.60 深缺刻 ≤9% Rb 的浅钝端差分锁——"apices ±
 *   truncate, dentate" FOC 双源〕）+ 平展一轮零姿态偏置（舌片平面外倾
 *   posHash 归 3a 卡朝向——SDF 零重复旋转）；
 * - **盘心域**：discRatio 0.20 organ 单源径向界 + discGold 色层 + **盘心
 *   点阵统计纹理 40 点**（discDotCount organ 单源 = 5 环 × 8 点/环交错
 *   相位——hyl sunflower 位阵方法的卡内子域适配〔coreopsis 6 环 × 8 同
 *   构〕；逐环 hash 相位散布；**色层位 cosHDot 非 alpha 位**——影 pass
 *   不吃点阵账族判例）；
 * - **总苞环背衬域**：8 齿绿环（phyllaryRingWidth 0.20 × 0.5 投影折减
 *   ——budGreen 弱表达；外沿 8 齿相位偏 π/8 与舌轮错列——蕾态绿苞球的
 *   绿件承载）。
 * **蕾-开 + 三调门不在本函数**（色层路由——卡形恒开态轮廓）。out 参五
 * 通道（var 双谱 / disc 盘域 / dot 点阵 / ring 环域 / rad 舌片径向进度）
 * 无条件覆写（X4000 口径）。零 facVnoise 零 atan（深度同源红线）。坡宽
 * 0.03（朵缘级——族花卡同档）。
 */
const COS_HEAD_ALPHA = /* glsl */ `
float cosHeadAlpha(vec2 cosHUv, float cosR, out float cosHVar, out float cosHDisc, out float cosHDot, out float cosHRing, out float cosHRad) {
  cosHVar = 0.5; cosHDisc = 0.0; cosHDot = 0.5; cosHRing = 0.0; cosHRad = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float cosHS = cosHUv.x - 0.5; // 卡内横向空间坐标（014.1 族规范——归一域器官卡零 s_c 锚〔3a 冻结 misc DAG〕）
  float cosHTv = (cosHUv.y - ${fmt(HEAD_BASE)}) * ${fmt(1 / HEAD_SPAN)} - 0.5; // 花卡域归一卡心框（[7.0, 9.95] → [-0.5, 0.5] 卡心居中）
  float cosH1 = fract(cosR * 6.89); // 逐卡 hash（aLeafRand raw posHash——蕾-开 + 三调门共源〔misc 穗面卡同判〕）
  cosHVar = clamp(0.35 + (fract(cosH1 * 4.13) - 0.5) * 0.70 + (fract(cosH1 * 6.37) - 0.5) * 0.30, 0.0, 1.0); // 逐头深浅双谱
  float cosHRb = ${fmt(COSMOS_HEAD_RB_NORM)}; // 归一头半径常量（0.5/1.3 = 0.38462——cosmosHeadCardWidthOf 几何单源派生：花径 ×1.3 卡宽 ⇒ 头径逐卡涌现由卡宽承载，SDF 比率恒定）
  float cosHRd = cosHRb * ${fmt(COSMOS_DISC_RATIO)}; // 盘心半径（discRatio 0.20 organ 单源——盘径/头径占比 ⇒ 半径同比）
  float cosHRingO = cosHRd + cosHRb * ${fmt(COSMOS_PHYLLARY_RING_WIDTH * 0.5)}; // 总苞环外沿（环宽 0.20 × 0.5 投影折减——可见环缘 10% Rb 弱表达）
  // —— cos8θ 八瓣场（整数瓣场第二例消费：z⁸ = ((z²)²)² 三重平方链——幂二链免 atan；|z|⁸ = (r²)⁴ 显式界 + 朵心 0 除守卫）——
  vec2 cosFZ = vec2(cosHS, cosHTv);
  vec2 cosFZ2 = vec2(cosFZ.x * cosFZ.x - cosFZ.y * cosFZ.y, 2.0 * cosFZ.x * cosFZ.y); // z²
  vec2 cosFZ4 = vec2(cosFZ2.x * cosFZ2.x - cosFZ2.y * cosFZ2.y, 2.0 * cosFZ2.x * cosFZ2.y); // z⁴ = (z²)²
  vec2 cosFZ8 = vec2(cosFZ4.x * cosFZ4.x - cosFZ4.y * cosFZ4.y, 2.0 * cosFZ4.x * cosFZ4.y); // z⁸ = (z⁴)²——正确链终点（瓣数 8 恒定）
  float cosFR2 = max(dot(cosFZ, cosFZ), 0.000001);
  float cosFR8 = pow(cosFR2, 4.0); // |z|⁸ = (r²)⁴
  float cosFC8 = clamp(cosFZ8.x / cosFR8, -1.0, 1.0); // cos8θ
  float cosFS8 = clamp(cosFZ8.y / cosFR8, -1.0, 1.0); // sin8θ（总苞环齿/盘心点阵相位用）
  float cosFPet = 0.5 + 0.5 * cosFC8; // 八瓣波（峰 = 瓣心 / 谷 = 瓣间）
  float cosFA = 1.0 - cosFPet; // 瓣心距（0 瓣轴 → 1 瓣间中点）
  float cosFD = length(cosFZ); // 裸径向
  cosHRad = clamp((cosFD - cosHRingO) / max(cosHRb - cosHRingO, 0.0001), 0.0, 1.0); // 舌片径向进度（环沿 0 → 瓣尖 1）
  // —— 舌轮域（obovate pow 宽差外宽于内·更圆宽 + 端部平截 3-5 钝齿弱表达）——
  float cosHWm = 0.62 + 0.10 * fract(cosH1 * 6.17); // 瓣尖最大半宽（a 域——近满轮带：舌片宽 12-18mm 周长覆盖 ~76-83%）
  float cosHPw = cosHWm * pow(cosHRad, ${fmt(COSMOS_RAY_OBOVATE_STRENGTH)}); // obovate pow 宽差（organ 单源指数 0.45——外宽于内且更圆宽 vs coreopsis cuneate 0.55）
  float cosFDent = 0.5 + 0.5 * cos(cosFA * 21.99); // 平截钝齿波（|瓣心距| 域 7π 弧度 ≈ 3.5 周期/侧 → 3-5 钝齿统计档——齿数归 3b SDF 缘细节沿 profile）
  float cosHNotch = ${fmt(COSMOS_RAY_NOTCH_STRENGTH)} * 0.15 * smoothstep(0.82, 0.96, cosHRad) * (1.0 - 0.6 * cosFDent); // 端部平截钝齿（organ 0.25 × 0.15 深度系数——平截基调 0.4-1.0 起伏、深度 ≤3.75% Rb 弱表达；vs coreopsis 0.60 深缺刻 ≤9% 的浅钝端差分锁）
  float cosHRTip = cosHRb * (1.0 - cosHNotch); // 瓣尖半径（平截钝齿调制）
  float cosHRayE = min((cosHPw - cosFA) * cosFD * 0.3927, cosHRTip - cosFD); // 角向弧长近似（0.3927 = π/8 半周期折算）∥ 径向界 min 联合
  // —— 总苞环背衬域（外沿 8 齿相位偏 π/8 与舌轮错列——cos(8θ+π/8) = 0.70711(cos8θ − sin8θ)）——
  float cosFRTooth = 0.5 + 0.5 * clamp((cosFC8 - cosFS8) * 0.70711, -1.0, 1.0); // 8 齿波（phyllaryRingCount 8 organ 单源——同 8 重场错列相位）
  float cosHRingOut = cosHRingO * (0.86 + 0.14 * cosFRTooth); // 环外沿（齿幅 14% 弱表达）
  float cosHRingE = cosHRingOut - cosFD;
  // —— 盘心域（discRatio 界 + 点阵统计纹理色层）——
  float cosHEdgeD = cosHRd - cosFD;
  float cosHRn = cosFD / max(cosHRd, 0.0001); // 盘内归一半径
  float cosHRingId = floor(cosHRn * ${fmt(COSMOS_DISC_RING_COUNT)}); // 点阵环序（discDotCount/rayCount = 5 环单源派生）
  float cosHRingF = fract(cosHRn * ${fmt(COSMOS_DISC_RING_COUNT)}); // 环内径向相位
  float cosHEv = cosHRingId - 2.0 * floor(cosHRingId * 0.5); // 奇偶环（0/1——交错相位 π/8 错列 sunflower 近邻）
  float cosHDotJit = (fract(cosH1 * (3.17 + cosHRingId)) - 0.5) * 0.30; // 逐环 hash 相位散布（posHash 散布读向的确定性 hash 适配）
  float cosHDotPhase = cosHEv * 0.3927 + cosHDotJit; // 环相位（奇偶 π/8 + 逐环散布）
  float cosHDotW = cosFC8 * cos(cosHDotPhase) - cosFS8 * sin(cosHDotPhase); // cos(8θ + phase) 前向场（免 atan）
  float cosHDotP = 0.5 + 0.5 * clamp(cosHDotW, -1.0, 1.0); // 环相位八点波
  float cosHDotR = 1.0 - smoothstep(0.18, 0.34, abs(cosHRingF - 0.5)); // 点核径向（点径 ~0.6 环宽——1m 近帧 2-3px 可辨密度）
  cosHDot = cosHDotR * smoothstep(0.60, 0.85, cosHDotP); // 5 环 × 8 点 = 40 点/头（discDotCount organ 单源；色层位非 alpha 位）
  cosHDisc = 1.0 - smoothstep(cosHRd * 0.90, cosHRd * 1.04, cosFD); // 盘域覆盖（色层路由/透射调制消费）
  cosHRing = (1.0 - cosHDisc) * (1.0 - smoothstep(cosHRingOut * 0.94, cosHRingOut * 1.02, cosFD)); // 环域覆盖（绿件色层）
  // alpha = 三域 max 联合（舌轮 ∥ 盘心 ∥ 总苞环——色层不进 disc：族判例）
  float cosHEdge = max(cosHRayE, max(cosHEdgeD, cosHRingE));
  return clamp(cosHEdge / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（朵缘级——族花卡同档）
}
`;

/**
 * 头状双域花卡覆盖率（Mid/Low 简版 + 深度三档同体）：alpha 核心 = **8 瓣
 * 粗轮剪影**（z⁸ 链保留 + 谷底 kf 0.36-0.44 粗瓣形 pow 0.80——点阵/钝齿/
 * 环齿随档去，**影 pass 不吃点阵账族判例**）+ 盘域 coarse 覆盖保留（透射/
 * 色路由由消费）；色通道降为统计（var 双谱 + disc coarse + bud 门 + **三调
 * population 统计保留**——粉白混生谱远读身份主承载〔色合成段消费〕；dot
 * 哑值 0.5 均值化 / ring 恒 0）。坡宽 0.05（远读软）。
 */
const COS_HEAD_ALPHA_SIMPLE = /* glsl */ `
float cosHeadAlpha(vec2 cosHUv, float cosR, out float cosHVar, out float cosHDisc, out float cosHDot, out float cosHRing, out float cosHRad) {
  cosHVar = 0.5; cosHDisc = 0.0; cosHDot = 0.5; cosHRing = 0.0; cosHRad = 0.0; // 中性（近景子域随档去）
  float cosHS = cosHUv.x - 0.5; // 卡内横向空间坐标（归一域器官卡零 s_c 锚）
  float cosHTv = (cosHUv.y - ${fmt(HEAD_BASE)}) * ${fmt(1 / HEAD_SPAN)} - 0.5; // 花卡域归一卡心框
  float cosH1 = fract(cosR * 6.89); // 逐卡 hash（aLeafRand raw posHash——蕾-开 + 三调门共源）
  cosHVar = clamp(0.35 + (fract(cosH1 * 4.13) - 0.5) * 0.70 + (fract(cosH1 * 6.37) - 0.5) * 0.30, 0.0, 1.0); // 双谱统计保留（远读粉白混生身份主承载）
  float cosHRb = ${fmt(COSMOS_HEAD_RB_NORM)}; // 归一头半径常量（几何单源派生——与 High 同值）
  float cosHRd = cosHRb * ${fmt(COSMOS_DISC_RATIO)};
  // cos8θ 八瓣粗轮场（z⁸ 链保留——粗瓣形 pow 0.80；钝齿/点阵/环齿随档去）
  vec2 cosFZ = vec2(cosHS, cosHTv);
  vec2 cosFZ2 = vec2(cosFZ.x * cosFZ.x - cosFZ.y * cosFZ.y, 2.0 * cosFZ.x * cosFZ.y);
  vec2 cosFZ4 = vec2(cosFZ2.x * cosFZ2.x - cosFZ2.y * cosFZ2.y, 2.0 * cosFZ2.x * cosFZ2.y);
  vec2 cosFZ8 = vec2(cosFZ4.x * cosFZ4.x - cosFZ4.y * cosFZ4.y, 2.0 * cosFZ4.x * cosFZ4.y);
  float cosFR2 = max(dot(cosFZ, cosFZ), 0.000001);
  float cosFC8 = clamp(cosFZ8.x / pow(cosFR2, 4.0), -1.0, 1.0); // cos8θ（z⁸ 链——与 High 逐式同源）
  float cosFPet = 0.5 + 0.5 * cosFC8;
  float cosFKf = 0.36 + 0.08 * fract(cosH1 * 8.53); // 粗轮谷底（瓣间隙远读带——近满轮 0.62-0.72 半宽的粗轮配档）
  float cosFD = length(cosFZ);
  float cosFRad = cosHRb * (cosFKf + (1.0 - cosFKf) * pow(cosFPet, 0.80)); // 8 瓣粗轮
  cosHDisc = 1.0 - smoothstep(cosHRd * 0.90, cosHRd * 1.05, cosFD); // 盘域 coarse（色路由/透射消费）
  cosHRad = clamp((cosFD - cosHRd) / max(cosHRb - cosHRd, 0.0001), 0.0, 1.0);
  float cosHEdge = cosFRad - cosFD;
  return clamp(cosHEdge / 0.05 + 0.5, 0.0, 1.0); // 坡宽 0.05（远读软——影 pass 统计剪影）
}
`;

/**
 * 深度 alpha 三路域路由 + 实心守卫（冠卡影深度材质）：**v < 6.0 茎生叶
 * SOLID SDF〔v ∈ [0, 3.0) fan 空置死区零卡零采样 + [3.0, 6.0) 茎生叶卡〕
 * / [6.0, 7.0) 茎管实心〔守卫赋值 1.0——主茎管 + 分枝管〕/ v ≥ 7.0 花卡
 * SIMPLE alpha〔花卡域〕**（域守卫 + rand 守卫双保险——叶/花卡域 rand 判
 * 零 = 管组 aLeafRand 恒 0 实心守卫〔platanus 恒等 attribute 先例〕；**
 * 无 abs 守卫位**——全 rand 无符号〔花卡 rand = posHash raw〕）。**不随
 * preset 分叉**（两卡共享深度链——foliage 几何下花卡域分支 = 无害死码）。
 * 单返回形态 + 声明处初始化（T021.8 X4000 修复口径——初值 1.0 = 守卫方
 * 向：未初始化读绝不 < alphaTest 误裁影几何）。域序结构性锁定（tube =
 * emitBarkDomainTube 原生 [6.0,6.97] ⇒ 花卡恒后置）。
 */
const COS_DEPTH_ALPHA = /* glsl */ `
float cosDepthAlpha(vec2 cosUv, float cosRand) {
  float cosD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；未匹配域 → 守卫方向实心）
  if (cosUv.y < ${fmt(TUBE_BASE)}) {
    float cosDLw = 0.0; float cosDLv = 0.5; float cosDLh = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    cosD = mix(1.0, cosLeafAlpha(vec2(cosUv.x, cosUv.y), cosRand, cosDLw, cosDLv, cosDLh), step(0.0001, cosRand)); // 茎生叶 SOLID 裁切（统计等价简化——丝带细网格影 pass 不吃；域 + rand 双守卫；v ∈ [0, 3.0) fan 空置死区零采样）
  } else if (cosUv.y < ${fmt(HEAD_BASE)}) {
    cosD = 1.0; // 茎管实心（主茎管 + 分枝管——光滑圆截面细茎无裁切〔emitBarkDomainTube 皮域原生实心 D49 #4〕）
  } else {
    float cosDVar = 0.5; float cosDDisc = 0.0; float cosDDot = 0.5; float cosDRing = 0.0; float cosDRad = 0.0; // 哑元 out 参（色通道哑元——影 pass 不吃点阵账）
    cosD = mix(1.0, cosHeadAlpha(vec2(cosUv.x, cosUv.y), cosRand, cosDVar, cosDDisc, cosDDot, cosDRing, cosDRad), step(0.0001, cosRand)); // 花卡 SIMPLE 裁切（三档同体坡宽 0.05 远读软；花卡 rand = posHash raw 派生非零——归一域器官卡零重建链）
  }
  return cosD;
}
`;

// ── 叶域体（茎生叶卡骨架）────────────────────────────────────────────────────────

/** 茎生叶卡头（<map_fragment> 后注入；u = 卡内横向坐标 / v 域原始坐标——冻结 uv 契约消费） */
const cosLeafHead = (baseColor: string): string => /* glsl */ `
// cosmos:leaf —— 二回羽裂梳齿透空叶 SDF 裁切 + 基色（族内裂叶首例：三角-卵形包络 × 梳齿调制 × 丝带透空网格；卡内横向坐标〔卡心居中〕+ v 域原始坐标——冻结 uv 契约消费；逐卡 hash 源 = vLeafRand〔cosLh 域〕）
float cosLw; float cosLv; float cosLh;
float cosAlpha = cosLeafAlpha(vUv, vLeafRand, cosLw, cosLv, cosLh);
diffuseColor.a = cosAlpha;
cosCardAlpha = cosAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${baseColor}; // 基色（绝对赋值；茎生叶 = leaf 第十绿丝裂灰绿混相端——色锚单源）
`;

/** 逐卡变奏（SDF 逐卡 hash cosLh 域——hue 中心阻尼式 ∥ luma 单边式：**色相
 *  两端钳绿轴·中绿域禁黄绿外推**（冷端 (0.98, 1.00, 1.04) ↔ 暖端 (1.01,
 *  1.00, 0.98)——基色 R−B = +14 微暖尾的暖端 R 抬升 ≤ +3%〔族内最黄尾已
 *  归 hosta/iris 的收窄档——misc 同值钳〕）+ 明度 ±5%〔中亮中绿域窄摆幅
 *  ——luma ≈133 端〕） */
const cosLeafVarOf = (h: string): string => /* glsl */ `
float cosHueT = 0.5 + (fract(${h} * 5.317 + 0.37) - 0.5);
vec3 cosHue = mix(vec3(0.98, 1.00, 1.04), vec3(1.01, 1.00, 0.98), cosHueT);
float cosLuma = 0.95 + 0.10 * fract(${h} * 7.113 + 0.19);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.125m
 *  ≈ 丛幅 1/6〔0.74m 丛径档——0.875m 锚等比 ×8.0〕；采样偏移与先例去相关） */
const COS_LEAF_CLUMP = /* glsl */ `
cosClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.53, vTreePos.y * 1.9 - vTreePos.z * 0.47) * 8.0 + vec2(117.7, 33.9));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 ≈0.10m 工程占位锚
 *  〔0.875m 锚等比 0.115——茎基密叶带；coreopsis 0.06/0.55 同比〕；带宽
 *  0.30 ≈ 茎生叶柱主体带 0.05-0.35m〔caulineLeafT 0.05-0.70 折减〕；
 *  3c 实测同步轮回调位） */
const COS_CANOPY_SHADE = /* glsl */ `
float cosShade = clamp((vTreePos.y - 0.10) / 0.30, 0.0, 1.0); // 丛冠基 ≈0.10m 工程占位（0.875m 锚等比——3c 未出实测占位保留，同步轮回调位见模块头）
`;

/** 茎生叶 High：合成（叶团乘子；**两面近同色 absence**——无背面色直句
 *  hyl 同判：零 gl_FrontFacing 色差 tint 零背面糙度差〔全 canopy 域零正
 *  背面语义，测试锁〕；**零脉载波 absence**——末回丝状细度已由丝带网格
 *  承载） */
const COS_LEAF_MUL_HIGH = /* glsl */ `
vec3 cosMul = cosHue * cosLuma * (0.78 + 0.22 * cosShade) * (0.94 + 0.10 * cosClumpR); // shade 地板 0.78（沿先例宏距暗叶可读性口径）
diffuseColor.rgb *= cosMul;
`;

/** 茎生叶 Mid：合成（去叶团——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const COS_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 cosMul = cosHue * cosLuma * (0.78 + 0.22 * cosShade); // Mid：叶团乘子均值化消去
diffuseColor.rgb *= cosMul;
`;

/** 茎生叶域体组装（基色 = leaf 第十绿丝裂灰绿混相端；档位差在色层段 +
 *  Low 的 SOLID alpha 变体〔茎叶柱壳卡体量剪影——丝带网格去〕） */
const caulineLeafBody = (level: ProceduralLevel): string =>
  level === 'high'
    ? cosLeafHead(v3(leafLinear)) + cosLeafVarOf('cosLh') + COS_LEAF_CLUMP + COS_CANOPY_SHADE + COS_LEAF_MUL_HIGH
    : level === 'mid'
      ? cosLeafHead(v3(leafLinear)) + cosLeafVarOf('cosLh') + COS_CANOPY_SHADE + COS_LEAF_MUL_SIMPLE
      : cosLeafHead(v3(leafLinear)) + cosLeafVarOf('cosLh') + COS_CANOPY_SHADE + COS_LEAF_MUL_SIMPLE; // Low：SOLID alpha 变体（leafSdf 选版）+ 色层同 Mid 去叶团去透射

// ── 花卡域体（default 卡专属段）────────────────────────────────────────────────

/** 花卡域头（alpha 调用——归一域器官卡直读：cosR = aLeafRand raw posHash
 *  〔蕾-开 + 三调门共源——misc 穗面卡同判〕；三档同体头——档差在
 *  cosHeadAlpha 变体。**蕾-开 + 三调 population 双门 = 色层路由非几何
 *  二态**〔3a 冻结接口④：tone = (gate − 0.25)/0.75 三段与 3a toneOf 同式
 *  ——零几何承载，几何侧零读零分支〕） */
const COS_HEAD_HEAD = /* glsl */ `
// cosmos:head —— 头状双域花卡 SDF 裁切（第十七式第二消费者：舌轮 cos8θ 八瓣场 + 盘心点阵 + 总苞环；归一域器官卡直读〔3a 冻结 misc DAG——零 s_c 锚零 Site 链零方案 A 重建，花径涌现由几何卡宽 cosmosHeadCardWidthOf ×1.3 承载〕）——花卡域，冻结 v 契约消费；u = 卡内横向 0-1 空间坐标
float cosHVar; float cosHDisc; float cosHDot; float cosHRing; float cosHRad;
float cosHAlpha = cosHeadAlpha(vUv, vLeafRand, cosHVar, cosHDisc, cosHDot, cosHRing, cosHRad);
diffuseColor.a = cosHAlpha;
cosCardAlpha = cosHAlpha; // 跨 include 域变量（透光消费）
cosBudOn = step(vLeafRand, ${fmt(COSMOS_BUD_FRACTION)}); // 蕾-开 posHash 人口门（**raw aLeafRand 直读**——budFraction organ 单源；hyl/coreopsis 同式承接；色层路由非几何二态——SDF 零 rand 输入卡形恒开态轮廓；3a stats.budCards 人口账同式对账〔card.rand < 0.25 ⇒ 蕾态〕）
float cosTone = (vLeafRand - ${fmt(COSMOS_BUD_FRACTION)}) * ${fmt(1 / (1 - COSMOS_BUD_FRACTION))}; // 开态三调重映射（**冻结式——3a toneOf 同式**：tone = (gate − 0.25)/0.75 ∈ [0,1)〔蕾态 gate < 0.25 ⇒ tone < 0——色合成段 budOn 覆写前哑值〕；零 rng 不进流）
cosHDiscT = cosHDisc; // 盘域透传（透射盘心低透调制消费）
cosWarmM = (1.0 - cosBudOn) * step(${fmt(COSMOS_TONE_WHITE_GATE)}, cosTone) * (1.0 - max(cosHDisc, cosHRing)); // 白端像素窗罩（014.10R 白短波修第五消费者——tone ≥ 0.80 开态白端舌片；饱和端免疫绕过：三调门三段路由天然排除玫红/紫红端 + (1 − max(disc, ring)) 排除盘心金黄/总苞绿件 + (1 − budOn) 排除蕾态绿苞——misc 铜端绕过同构）
`;

/** 花卡域色合成·High（**三调 population 舌轮 + 盘心黄亮 + 总苞绿环 + 蕾态
 *  绿苞主导**——色锚常量 = COSMOS_PRESET_COLOR_ANCHORS 单源直进 GLSL 绝对
 *  赋值〔profile 上游〕；三调 mix 链 = misc 穗双色门扩展三档的 tone remap
 *  三段路由〔0.30 深紫红 / 0.80 玫红主档 / 白端〕+ 舌片径向层次〔基部微深
 *  ——舌基色差 Unknown 弱档〕+ 盘心点阵深浅统计 + 环绿件弱表达 + 蕾-开色
 *  层路由〔蕾态 budGreen 主导——色读向非几何球〕） */
const COS_HEAD_COLOR = /* glsl */ `
// cosmos:head-color —— 三调 population 舌轮 + 盘心黄亮 + 总苞绿环 + 蕾态绿苞主导（色锚单源直进绝对赋值；014.10R 白短波修适用注入——见 lights 段 cosWarmM）
vec3 cosRayC = mix(mix(${v3(rayPurpleLinear)}, ${v3(rayPinkLinear)}, step(${fmt(COSMOS_TONE_PINK_GATE)}, cosTone)), ${v3(rayWhiteLinear)}, step(${fmt(COSMOS_TONE_WHITE_GATE)}, cosTone)); // 三调色层路由（tone remap 三段：< 0.30 rayPurple 深紫红 / < 0.80 rayPink 玫红主档 / ≥ 0.80 rayWhite 白端——misc 穗双色门近邻扩展三档）
cosRayC *= 0.88 + 0.20 * cosHVar; // 逐头深浅双谱（S4 第四调淡粉紫 ⊂ 玫红主档统计谱变异承载）
cosRayC *= mix(vec3(0.88, 0.84, 0.80), vec3(1.0), smoothstep(0.0, 0.55, cosHRad)); // 舌片径向层次（基部微深 → 端部净——舌基色差 Unknown 弱档不承重）
vec3 cosDiscC = ${v3(discGoldLinear)} * (0.86 + 0.24 * cosHDot); // 盘心黄亮层 + 点阵深浅统计（40 点统计纹理）
vec3 cosHC = mix(cosRayC, cosDiscC, cosHDisc); // 盘心域路由
cosHC = mix(cosHC, ${v3(budGreenLinear)} * (0.88 + 0.12 * cosHVar), cosHRing * 0.85); // 总苞环绿件弱表达（8 齿绿环——蕾态绿苞球的绿件承载）
cosHC = mix(cosHC, ${v3(budGreenLinear)} * (0.92 + 0.16 * cosHVar), cosBudOn * 0.88); // 蕾态绿苞主导（posHash < 0.25 人口——色层路由非几何二态；远读绿苞球色读向）
diffuseColor.rgb = cosHC;
`;

/** 花卡域色合成·Mid/Low 简版（三调 population 远读主承载 + 盘心黄亮 coarse
 *  + 蕾-开统计保留；点阵/环齿/径向层次近景子域随档去〔族判例〕——三调
 *  mix 链三档同式〔粉白混生谱 = 远读身份轴不可降级〕） */
const COS_HEAD_COLOR_SIMPLE = /* glsl */ `
vec3 cosRayC = mix(mix(${v3(rayPurpleLinear)}, ${v3(rayPinkLinear)}, step(${fmt(COSMOS_TONE_PINK_GATE)}, cosTone)), ${v3(rayWhiteLinear)}, step(${fmt(COSMOS_TONE_WHITE_GATE)}, cosTone)) * (0.90 + 0.14 * cosHVar); // 三调远读主承载 + 双谱（混生谱身份三档同式保留）
vec3 cosHC = mix(cosRayC, ${v3(discGoldLinear)}, cosHDisc); // 盘心黄亮 coarse 路由
cosHC = mix(cosHC, ${v3(budGreenLinear)} * (0.92 + 0.16 * cosHVar), cosBudOn * 0.88); // 蕾-开统计保留（远读绿苞人口）
diffuseColor.rgb = cosHC;
`;

/** 背光透射·default（<opaque_fragment> 前注入 outgoingLight）。**花卡域
 *  0.22 舌片薄平中透**（briefing 0.20-0.25 候选带中值——薄平展舌片逆光
 *  白粉透〔coreopsis 0.23 邻位〕；**盘心实心低透 0.10**〔cosHDiscT 盘域
 *  调制〕∥ **蕾态绿苞实心低透 0.10**〔cosBudOn 调制——绿苞球实心读向〕
 *  ——双调制 mix 链）+ 白粉透光色 ∥ **茎生叶域 0.32 丝裂高透**（briefing
 *  0.30+ 候选带——misc 穗面 0.36 族内高位同量级带下段：透空 alpha + 逆光
 *  蕾丝发亮读向 + 丝带宽 1.5mm 薄组织端〔vs coreopsis 实叶 0.26 抬升〕；
 *  中绿透光色）。**茎管 0.12 低透归 scape 材质独立注入**（透射四域的管域
 *  ——hyl 0.20 / misc 0.12 / coreopsis 0.12 后第四例）。 */
const COS_TRANSLUCENCY_DEFAULT = /* glsl */ `
// cosmos:canopy —— 背光透射（域分档 v 路由：花卡域 0.22 舌片中透〔盘心/蕾态实心 0.10 调制〕/ 茎生叶域 0.32 丝裂高透；茎管 0.12 归 scape 材质）
#if NUM_DIR_LIGHTS > 0
  float cosBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float cosTransVar = 0.55 + 0.45 * fract(vLeafRand * 9.713 + 0.63); // 逐卡透光强度变奏（main 顶层声明：跨 include 域可见）
  if (vUv.y >= ${fmt(HEAD_BASE)}) {
    outgoingLight += vec3(1.00, 0.93, 0.95) * directionalLights[0].color * pow(cosBackF, 3.0) * cosTransVar * cosCardAlpha * mix(mix(0.22, 0.10, cosHDiscT), 0.10, cosBudOn); // 花卡域舌片薄平中透（白粉透光色；盘心实心低透 + 蕾态绿苞实心低透双调制）
  } else {
    outgoingLight += vec3(0.62, 0.88, 0.30) * directionalLights[0].color * pow(cosBackF, 3.0) * cosTransVar * cosCardAlpha * 0.32; // 茎生叶域丝裂高透（中绿透光色——透空蕾丝逆光发亮读向）
  }
#endif
`;

/** foliage 版透射（茎生叶域 only——花卡域分支不编译；canopy 单式取叶域 0.32——3c 转录源） */
const COS_TRANSLUCENCY_FOLIAGE = /* glsl */ `
// cosmos:canopy:foliage —— 背光透射（茎生叶域 only——foliage 卡花序层关闭）
#if NUM_DIR_LIGHTS > 0
  float cosBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float cosTransVar = 0.55 + 0.45 * fract(vLeafRand * 9.713 + 0.63);
  outgoingLight += vec3(0.62, 0.88, 0.30) * directionalLights[0].color * pow(cosBackF, 3.0) * cosTransVar * cosCardAlpha * 0.32;
#endif
`;

// ── 花卡域 alphatest fwidth 距离侵蚀补偿（014.10R 观花族公共修强制消费——default canopy 专属）────

/**
 * alphatest_fragment 花卡域补偿替换块（A2C 分支域限定改写——**coreopsis
 * 实现/三维逐字结构〔域门常量 = 本资产花卡域 vBase = 7.0 冻结值派生〕**，
 * 观花族公共修消费第十二资产）：three r0.186 原式 `smoothstep(alphaTest,
 * alphaTest + fwidth(α), α)` 的窗以 0.5 为下阈、随 fwidth 上展——花头
 * @中距物理亚像素时 quad 级 w = fwidth(α) ⇒ 平区 α=1 覆盖率被压低 = 天空
 * 幽灵（gardenia Step 2 读数同型——朵级真比例第十二资产沿链强制消费
 * 〔profile 裁定 1〕）。补偿 = **对称窗 + 窗宽钳 1**（平区恒满覆盖 / 边缘
 * 恒半覆盖 = AA 判定中心 = 硬阈中心 = 影 pass 中心——Color/Depth 裁切语
 * 义一致 / AA 带屏宽 ≤1px）。非花卡域（vUv.y < 7.0——茎生叶卡）保持
 * r0.186 原式逐位。fwidth 在顶层均匀控制流求值（域路由 step 非 if）；
 * `#else` 硬阈分支与原 chunk 逐句一致。注入方式 = **applyTreeFadeDither
 * 之后的第三层 hook 包装**（fade append-only 先行保留 include 行，本层
 * 随后替换——顺序结构性）。default 三档专属。缓存键追加 '+fat'。
 */
const COS_ALPHATEST_HEAD_COMP = /* glsl */ `
#ifdef USE_ALPHATEST
  #ifdef ALPHA_TO_COVERAGE
    float cosFwRaw = fwidth(diffuseColor.a);
    float cosFwAA = min(cosFwRaw, 1.0); // 窗宽钳 1（AA 带屏宽 ≤1px 的物理上界）
    diffuseColor.a = mix(
      smoothstep(alphaTest, alphaTest + cosFwRaw, diffuseColor.a), // 非花卡域：r0.186 原式逐位（花卡域起点以下——叶卡 AA 零影响）
      smoothstep(alphaTest - 0.5 * cosFwAA, alphaTest + 0.5 * cosFwAA, diffuseColor.a), // 花卡域：对称窗（花卡域起点以上——平区恒满覆盖 + 边缘恒半覆盖）
      step(${fmt(HEAD_BASE)}, vUv.y)); // 冻结 v 契约域路由（非 if——fwidth 顶层均匀控制流）
    if (diffuseColor.a == 0.0) discard;
  #else
    if (diffuseColor.a < alphaTest) discard;
  #endif
#endif
`;

/** 花卡域补偿缓存键后缀（014.10R 观花族公共修——program 内容变化即键变） */
const COS_ALPHATEST_COMP_KEY = '+fat';

// ── 花卡域白端 population 短波吸收（014.10R 适用注入——default canopy 专属第四层 hook）────────

/**
 * 白端 population 短波吸收注入块（`<lights_fragment_end>` 行后 append——
 * include 行保留；hyl/misc 同款结构）：花卡域白端罩 cosWarmM（COS_HEAD_
 * HEAD 赋值——跨 include 域变量）上对 reflectedLight.**indirectDiffuse
 * （主账）+ indirectSpecular（镜面同罩——薄瓣天空镜反不读冷蓝）** 施短波
 * 吸收/暖白环境响应 ramp **vec3(1.8, 0.7, 0.16)**（r 暖白补偿 / g 温和衰
 * 减 / b 强衰减——短波吸收随频率单调；b 强衰减 → r 相对抬升 → r−g 回正；
 * mix 平滑罩缘无接缝）。**适用判据（014.10R 白短波修第五消费者——交付
 * 即注入记档）**：适用面 = 弱染色近白端 albedo——rayWhite 0xf3ecef 微粉
 * 晕白端（spread r−g +7 / b−g +3，luma ≈238）对 day 预设天空 IBL 间接漫
 * 射蓝谱敏感；hyl 冷粉（spread 13）与 misc 银白（spread 3）活体证伪双
 * 先例后，弱染色近白端的结构性敏感已成立为族判例 ⇒ **本例交付即注入**
 * （misc「3b 占位→3c 活体证伪→校准轮改写」时序教训吸收——同类谱位不再
 * 占位）。**适用面 = 白端像素窗**（tone ≥ 0.80 开态白端舌片——人口 ~20%/
 * 开态 0.80 门限）；**饱和端结构性免疫绕过**（misc 铜端绕过同构）：玫红
 * rayPink（r−g +125）/ 紫红 rayPurple（r−g +89）经三调门路由天然绕过；
 * 盘心 discGold（g−b +137 黄窗）/ 总苞环绿件经 (1 − max(disc, ring)) 绕
 * 过；蕾态绿苞经 (1 − budOn) 绕过；叶/茎域罩恒 0。**default 三档专属**
 * （foliage 花卡域分支不编译 + cosWarmM 声明不进 foliage 程序——注入 =
 * 恒等死码，不注入；scape/深度纯色路零涉——**深度链零改动**〔影 pass
 * 不吃色账；花卡 SIMPLE SDF 字符串共享面零变化〕）。直射两项零触碰
 * （直射零触碰判据沿 014.10R——暖白基础不在直射侧）。缓存键 '+warm'
 * （default 三档 → +dither+fat+warm）。纯 ALU 2× mix（成本记账 ≈ +1×）。
 * 3c/4 活体复核窗口保留（白端未翻冷 ⇒ D30 校准轮反向改写）。
 */
const COS_HEAD_WARM_ABSORB = /* glsl */ `
// cosmos 白端 population 短波吸收（014.10R 第五消费者——弱染色近白端交付即注入）——花卡域白端罩 cosWarmM 上间接光（漫射主账 + 镜面同罩）短波衰减（day 天空 IBL 蓝谱的资产材质面白端恢复 r−g 回正；tone ≥ 0.80 白端像素窗——玫红/紫红饱和端三调门绕过 + 盘心/总苞/蕾态罩绕过；叶域罩恒 0 零影响；直射零触碰）
reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, reflectedLight.indirectDiffuse * vec3(1.8, 0.7, 0.16), cosWarmM);
reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, reflectedLight.indirectSpecular * vec3(1.8, 0.7, 0.16), cosWarmM);
`;

/** 白端 population 短波吸收缓存键后缀（program 内容变化即键变） */
const COS_WARM_ABSORB_KEY = '+warm';

// ── 茎管（实心组）配方主体（<map_fragment> 后注入）──────────────────────────────

/** 茎管域：平滑低纹理微变 ±4%（High/Mid 共用——**皮语言组不设**的材质侧
 *  落位：茎面即材质色〔"Stems … green … smooth" NCS 绿主档〕；**节间纹理
 *  absence**〔细茎节远读不可辨——零节环零节间载波，测试锁〕；零沟脊/
 *  零皮孔/零毛被〔光滑圆绿细茎近景光滑端〕；Low 保留面的唯一采样） */
const COS_STEM_TONE = /* glsl */ `
float cosTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(61.9, 83.1)); // 平滑低纹理微变 ±4%（茎面光滑——零节环零节间载波〔节弱表达 absence 记档〕；偏移盐与先例去相关）
`;

/** High：合成（平滑微变 + 基部微暗——0.08-0.37m 近丛带 = 0.875m 锚等比
 *  〔coreopsis 0.05-0.23/0.55 同比〕低调弱档） */
const COS_STEM_MUL = /* glsl */ `
vec3 cosStemMul = vec3(0.96 + 0.08 * cosTone); // 平滑微变
cosStemMul *= mix(vec3(1.0), vec3(0.90, 0.91, 0.90), (1.0 - smoothstep(0.08, 0.37, vTreePos.y)) * 0.35); // 基部微暗（0.08–0.37m 近丛带——0.875m 锚等比，低调弱档）
diffuseColor.rgb *= cosStemMul;
`;

/** Mid：合成（平滑微变——基部微暗随档去） */
const COS_STEM_MUL_MID = /* glsl */ `
vec3 cosStemMul = vec3(0.96 + 0.08 * cosTone);
diffuseColor.rgb *= cosStemMul;
`;

/** Low：合成（色调均值化，零噪声采样） */
const COS_STEM_MUL_LOW = /* glsl */ `
diffuseColor.rgb *= vec3(1.0); // 色调均值化（±4% 微变远距不可辨；茎绿单色 = 远距竖线剪影项）
`;

/**
 * 茎管透射（**scape 材质透射注入第四例——hyl 0.20 / misc 0.12 /
 * coreopsis 0.12 后**；<opaque_fragment> 前注入；High/Mid 专属，Low 去
 * 透光）：实心细茎低透 **0.12**（briefing 0.10-0.14 候选带中值——Ø 3.6-
 * 5.5mm 实心细茎长光程端〔misc/coreopsis 0.12 同判〕；微绿透光色；uv
 * 域变奏——管组 aLeafRand ≡ 0 契约不用 attribute 相位）。
 */
const COS_STEM_TRANSLUCENCY = /* glsl */ `
// cosmos:stem —— 茎管背光透射（实心细茎低透 0.12——透射四域管域；uv 域变奏）
#if NUM_DIR_LIGHTS > 0
  float cosBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float cosTransVar = 0.55 + 0.45 * fract(vUv.y * 3.17 + 0.41); // 沿管长透光变奏（管组 aLeafRand 恒 0 契约——uv 域 hash）
  outgoingLight += vec3(0.56, 0.84, 0.40) * directionalLights[0].color * pow(cosBackF, 3.0) * cosTransVar * 0.12;
#endif
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（两卡域 v 路由——茎生羽裂梳齿透空叶卡〔族内裂叶首例〕∥ 头状
 * 双域花卡〔第十七式第二消费者〕；fan 叶域 [0, 2.97] 空置死区零采样）。
 * preset 双路由（冻结接口）：缺省/'default'/未知 id = default **盛花粉白
 * population 身份卡**（观花资产卡序反转跨族第十六例·herb 第九例——散布
 * 恒 default 即盛花；**两卡域全配方**：茎生叶卡〔与 foliage 逐字同源
 * ——叶色两卡同源〕+ 花卡〔cos8θ 舌轮 + obovate 宽差 + 端部平截钝齿 +
 * 盘心点阵 + 总苞环 + 蕾-开 + 三调 population 门〕）；'foliage' = 茎叶
 * 营养态（**茎生叶域 only 配方——花序层结构性关闭由几何保证〔scape
 * ClosesAtAlt 例外行第二例：花卡/分枝管恒 0 + 主茎管/茎生叶保留〕，材质
 * 键控兜底**；**一年生——营养体相非全年有效**〔Annual 霜杀 + 冬季空档
 * Constraints 记档沿 profile〕）。level 分档（缺省 'high'）：Mid = 花卡
 * 域 SIMPLE + 去叶团（**透射 High/Mid 保留**——逆光蕾丝/舌片中距读向）；
 * Low = 花卡域 SIMPLE + **茎生叶域 SOLID 简版**（柱壳卡体量剪影——丝带
 * 网格去）+ 去透射，片元零噪声。风动两档两卡同源不动（快颤经 uv.y 域
 * 阈值 7.0 卡种路由——茎生叶大羽裂档）。底参：default 基色 COSMOS_RAY_
 * PINK_COLOR 玫红主档（default 主读向粉白 population 花冠身份——记账位，
 * GLSL 域内绝对赋值）/ foliage COSMOS_LEAF_CARD_COLOR 第十绿 / m 0 / r
 * **0.46 光滑微泽**（无毛丝裂薄组织普通草叶微泽档——coreopsis 同值；
 * 花卡域 0.55 舌片薄平微哑经 roughnessmap 注入覆写）/ DoubleSide（卡面
 * 双面可见——**两面近同色零正背面语义**：双侧同色同糙度）/ alphaTest
 * 0.5 + alphaToCoverage（SDF 裁切）。构造色为记账位（GLSL 域内绝对赋值）。
 */
export function createCosmosCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: CosmosMaterialPresetId = preset === 'foliage' ? 'foliage' : 'default';
  const isDefault = presetId === 'default';
  const material = new THREE.MeshStandardMaterial({
    color: isDefault ? COSMOS_RAY_PINK_COLOR : COSMOS_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = profile 单源）
    metalness: 0,
    roughness: 0.46, // 光滑微泽（无毛丝裂薄组织——vs 茎管 0.52 的器官光泽差分位）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const headAlpha = level === 'high' ? COS_HEAD_ALPHA : COS_HEAD_ALPHA_SIMPLE; // 头状双域全形（cos8θ 舌轮 + 钝齿 + 点阵 + 环齿）只在近景 High（SIMPLE 8 瓣粗轮三档同体含深度）
  const headColor = level === 'high' ? COS_HEAD_COLOR : COS_HEAD_COLOR_SIMPLE; // 三调 population 统计 + 蕾-开 + 盘心黄亮远读主承载（Mid/Low——三调 mix 链三档同式）
  // 茎生叶 SDF 选版：High/Mid 全蕾丝（身份轴）/ Low SOLID（柱壳卡体量剪影——丝带网格去）
  const leafSdf = level === 'low' ? COS_LEAF_SDF_SOLID : COS_LEAF_SDF;
  // 跨 include 域变量预声明（map 域分支内赋值 / transl·roughness·lights 消费——块外声明防作用域遮蔽）；
  // cosBudOn/cosHDiscT/cosWarmM 仅 default（蕾-开 + 盘域透射调制 + 白端短波吸收罩——花卡域分支赋值 / opaque·lights 后消费；
  // foliage 无花卡域分支零消费零声明 = 程序零花卡域痕迹）
  const domainVars = isDefault
    ? 'float cosCardAlpha = 1.0; float cosClumpR = 0.5; float cosBudOn = 0.0; float cosHDiscT = 0.0; float cosWarmM = 0.0; // 透光 alpha / 叶团 / 蕾-开（posHash raw）/ 盘域透射调制 / 白端短波吸收罩（014.10R 第五消费者——叶域恒 0）\n'
    : 'float cosCardAlpha = 1.0; float cosClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isDefault
    ? /* glsl */ `
// cosmos:canopy —— 两卡域 v 路由（茎生羽裂梳齿透空叶卡 ∥ 头状双域花卡〔第十七式第二消费者〕——阈值 ${fmt(HEAD_BASE)} 冻结 v 契约派生〔fan 叶域 [0, 3.0) 空置死区零卡零采样——fanCount 0 零值谱位第二例〕；盛花粉白 population 身份卡全链；全卡种 uv 契约统一：u = 卡内横向 0-1 空间坐标〔3a emitCardSpatial uPhase=false——花卡 = 整头器官大卡零 s_c 锚，归一域器官卡 DAG〕）
${domainVars}if (vUv.y >= ${fmt(HEAD_BASE)}) {
${COS_HEAD_HEAD}${headColor}
} else {
${caulineLeafBody(level)}
}`
    : /* glsl */ `
// cosmos:canopy:foliage —— 茎生叶域 only（茎叶营养态——花序层结构性关闭由几何保证〔scapeClosesAtAlt 例外行第二例：主茎管/茎生叶保留 + 花卡/分枝管关〕，v ≥ ${fmt(HEAD_BASE)} 分支不编译 = 材质键控兜底；茎生叶域 GLSL 与 default 逐字同源——叶色两卡同源冻结；一年生营养体相；u = 卡内横向坐标〔族级契约〕）
${domainVars}${caulineLeafBody(level)}`;
  // 光滑微泽糙度（叶域 High 含叶团 ±；**两面糙度差 absence**——两面近同色：双侧同值；花卡域 0.55 薄平微哑覆写）
  const leafRoughHigh = 'clamp(0.46 + (cosClumpR - 0.5) * 0.04, 0.05, 1.0)';
  const leafRoughSimple = '0.46';
  const leafRough = level === 'high' ? leafRoughHigh : leafRoughSimple;
  const roughness = isDefault
    ? `if (vUv.y >= ${fmt(HEAD_BASE)}) {
  roughnessFactor = 0.55; // 舌片薄平微哑（4-5.5cm 平展薄舌片——非蜡质微哑端）
} else {
  roughnessFactor = ${leafRough}; // 叶域：${level === 'high' ? '叶团糙度 ± ' : ''}光滑微泽 0.46
}`
    : `roughnessFactor = ${leafRough}; // 叶域：${level === 'high' ? '叶团糙度 ± ' : ''}光滑微泽 0.46（foliage）`;
  const transl = isDefault ? COS_TRANSLUCENCY_DEFAULT : COS_TRANSLUCENCY_FOLIAGE;
  // 顶点/片元声明段预拼装（isDefault 分支——花卡 SDF 函数不进 foliage 程序〔键控兜底〕；归一域器官卡零重建链 ⇒ 零 vCardNrm 死 varying）
  const headFuncs = isDefault ? headAlpha : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${COS_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽消费面（风前 position——图案不随风游走）
`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${COS_WIND}
`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
${FACILITY_GLSL_NOISE}
${leafSdf}
${headFuncs}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
${body}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <roughnessmap_fragment>',
      `#include <roughnessmap_fragment>
${roughness}`,
    );
    if (level !== 'low') { // Low 去透光（远距逆光透射不可辨）；High/Mid 注入（域分档透射）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${transl}
#include <opaque_fragment>`,
      );
    }
  };
  const presetKeySuffix = presetId === 'default' ? '' : `:${presetId}`;
  material.customProgramCacheKey = () => `cosmos:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  if (isDefault) {
    // 014.10R 观花族公共修强制消费：花卡域 A2C fwidth 距离侵蚀补偿（第三层
    // hook——fade append-only 先行保留 include 行，本层随后替换为
    // COS_ALPHATEST_HEAD_COMP；default 三档全注入〔Mid/Low 花卡域 SIMPLE 同
    // 0.05 坡宽同侵蚀——coreopsis/hyl 同判〕；朵级真比例第十二资产沿链
    // 〔profile 裁定 1〕）
    const fadeHook = material.onBeforeCompile;
    const fadeKeyFn = material.customProgramCacheKey as () => string;
    const fadeBaseKey = fadeKeyFn.call(material); // cosmos:canopy[:level][:preset]+dither
    material.onBeforeCompile = (shader, renderer) => {
      fadeHook.call(material, shader, renderer); // fade 注入先行（append-only——本层替换目标因此存在）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <alphatest_fragment>',
        COS_ALPHATEST_HEAD_COMP,
      );
    };
    material.customProgramCacheKey = () => `${fadeBaseKey}${COS_ALPHATEST_COMP_KEY}`;
    // 014.10R 白短波吸收修（warm 层）**适用注入**（第四层 hook——lights
    // 注入 + 键 +warm；见 COS_HEAD_WARM_ABSORB 块头注）——**白端 population
    // 第五消费者·交付即注入**：rayWhite 0xf3ecef 弱染色近白端（spread
    // r−g +7 / b−g +3）对 day IBL 蓝谱不免疫——hyl 冷粉 + misc 银白活体
    // 证伪双先例后弱染色近白端结构性敏感成立为族判例（misc 占位时序教训
    // 吸收——同类谱位交付即注入）；适用面 = 白端像素窗（tone ≥ 0.80），
    // 玫红/紫红饱和端 + 盘心/总苞/蕾态罩绕过（misc 铜端绕过同构）；
    // 3c/4 活体复核窗口保留。default 三档全注入：Mid/Low 花卡域 SIMPLE
    // 同一天空 IBL 蓝谱暴露——白端罩在 COS_HEAD_HEAD 层三档同式
    const fatHook = material.onBeforeCompile;
    const fatKeyFn = material.customProgramCacheKey as () => string;
    const fatBaseKey = fatKeyFn.call(material); // cosmos:canopy[:level]+dither+fat
    material.onBeforeCompile = (shader, renderer) => {
      fatHook.call(material, shader, renderer); // 前层注入先行（各层锚点独立——append 无序依赖）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
${COS_HEAD_WARM_ABSORB}`,
      );
    };
    material.customProgramCacheKey = () => `${fatBaseKey}${COS_WARM_ABSORB_KEY}`;
  }
  return material;
}

/**
 * 茎管材质（实心组——**葶广义化承体：中细茎 = 株型骨架 + 花头承体**）：
 * **皮语言组不设**的材质侧落位（器官账目判定——草本无皮；iris/hem/oph/
 * hosta/zeph/hyl/misc/coreopsis 同判第八例）。stem 0x5f8f52 光滑绿中细
 * 茎（"Stems … green or red/burgundy, smooth" NCS 绿主档〔红端 population
 * 记档不承重〕+ FRPS 无毛或稍被柔毛——**无枝龄门控**〔当季单轴无老化段〕
 * + **节间纹理 absence**〔细茎节远读不可辨——零节环零节间载波，测试锁〕
 * + 零沟脊/零皮孔/零毛被〔光滑圆绿细茎近景光滑端〕）+ 平滑微变 ±4% +
 * 基部微暗（High 低调弱档 0.08-0.37m 带——0.875m 锚等比）+ **茎管透射
 * 0.12 低透**（实心细茎长光程端——scape 材质透射注入第四例〔hyl 0.20 /
 * misc 0.12 / coreopsis 0.12 后〕；High/Mid；Low 去透光）。level 分档
 * （缺省 'high'）：Mid 去基部微暗；Low 色调均值化零噪声采样。风动 =
 * 整丛缓摆与卡同公式同相位（aBend 恒 0 快颤层天然不作用——**细茎弹性
 * 摆动由整丛缓摆 h² 顶权承载**〔茎顶 0.90-0.96×h 顶权高位——花头摇曳
 * 档共构〕）。**不随 preset（无 preset 参——两卡恒消费**：scapeCloses
 * AtAlt 例外行第二例〔主茎管 = 株型骨架非花器〕——foliage 管组恒在
 * 〔主茎管 160 面〕= 正常消费件〔**vs coreopsis 无害多余件的反向差分
 * ——hyl 同构〕〕）；FrontSide 闭合实体（无裁切无 alphaTest）。底参：
 * stem 绿（记账位——GLSL 域内绝对赋色；profile 单源）/ m 0 / r **0.52
 * 光滑微泽**（光滑圆绿细茎微泽端——vs 叶 0.46 的光泽差分位）。
 */
export function createCosmosScapeMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: COSMOS_STEM_COLOR, // 茎绿（记账位——GLSL 域内绝对赋色；profile 单源）
    metalness: 0,
    roughness: 0.52, // 光滑微泽（光滑圆绿细茎——vs 叶 0.46 的光泽差分位）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 微变域/透射变奏域 = 茎管自身 uv（几何侧 unwrap）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const stemBody = level === 'low'
    ? COS_STEM_MUL_LOW // Low：零噪声采样（色调均值化）+ 去透光
    : level === 'mid'
      ? COS_STEM_TONE + COS_STEM_MUL_MID
      : COS_STEM_TONE + COS_STEM_MUL;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${COS_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${COS_WIND}
`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying vec3 vTreePos;
${FACILITY_GLSL_NOISE}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.rgb = ${v3(stemLinear)}; // 茎绿基（绝对赋值——光滑单色；色锚单源）
${stemBody}`,
    );
    if (level !== 'low') { // Low 去透光；High/Mid 茎管透射（第四例注入）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${COS_STEM_TRANSLUCENCY}
#include <opaque_fragment>`,
      );
    }
  };
  material.customProgramCacheKey = () => `cosmos:scape${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：cosDepthAlpha 三路域路由
 * （**v < 6.0 茎生叶 SOLID SDF〔v ∈ [0, 3.0) fan 空置死区零卡零采样 +
 * [3.0, 6.0) 茎生叶卡〕/ [6.0, 7.0) 茎管实心〔主茎 + 分枝管〕/ v ≥ 7.0
 * 花卡 SIMPLE alpha〔花卡域〕**——域 + rand 双守卫；**无 abs 守卫位**——
 * 全 rand 无符号〔花卡 rand = posHash raw〕）+ alphaTest 0.5。**深度片元
 * 不挂噪声库**——SDF 字符串零 facVnoise 引入（保护性约束）。深度片元只读
 * vUv + vLeafRand（**归一域器官卡零重建链**——零 vTreePos/vCardNrm 死
 * varying；Color/Depth 裁切语义一致由同名同参 SDF 函数单源保证——花卡
 * SIMPLE 与表面 Mid/Low 逐字共享；茎生叶 SOLID = 表面 Low 同版〔统计等价
 * 简化：丝带细网格影 pass 不吃——misc silkEdge 先例对位记档〕）。茎管守
 * 卫：rand ≡ 0 → step(0.0001) mix 实心 + 域守卫（platanus 恒等 attribute
 * 实心守卫先例）。**不随 preset 分叉**（两卡共享深度链——foliage 几何下
 * 花卡域分支 = 无害死码；Runtime 跨卡共享一份，koe「深度色无关」先例同
 * 款）。风动位移不进 depth pass（静态影取舍，沿先例）；影 pass 侧向由
 * shadowMap 按主材质 DoubleSide 覆写为双面；alphaTest 由 shadowMap 按主
 * 材质 alphaToCoverage 覆写为 0.5（与本值一致）。
 */
export function createCosmosCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（两卡域 + 茎管域路由）
  material.onBeforeCompile = (shader) => {
    // 深度 pass 无 uTime 桥接（风动不进 depth——静态影取舍，沿先例；shader.uniforms 零触碰）
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aLeafRand;
varying float vLeafRand; // SDF 逐卡 hash 源 + 实心守卫双职（与表面同名同值——SDF 单一来源前提；花卡 rand = 蕾-开 + 三调 gate posHash raw）`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
${COS_LEAF_SDF_SOLID}
${COS_HEAD_ALPHA_SIMPLE}
${COS_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = cosDepthAlpha(vUv, vLeafRand); // 三路域路由：茎生叶 SOLID / 茎管实心 / 花卡 SIMPLE（冻结 v 序派生——管前花卡后结构性锁定）`,
    );
  };
  material.customProgramCacheKey = () => `cosmos:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（scape/canopy/canopyDepth 为 3a 侧声明的冻结件名——契约序 [茎管, 冠卡] 归 asset 入口 build；命名沿 iris/hemerocallis/ophiopogon/hosta/zephyranthes/hylotelephium/miscanthus/coreopsis { scape; canopy; canopyDepth } 同构〔草本无 bark → scape = 葶广义化承体茎管——键名沿族契约序，语义 = stem〕） */
export interface CosmosMaterialsBundle {
  scape: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildCosmosMaterials(level, preset) → { scape; canopy; canopyDepth }`）。
 * (level, preset) 路由序与 iris/hemerocallis/ophiopogon/hosta/zephyranthes/
 * hylotelephium/miscanthus/coreopsis 对应函数同构（冻结接口）：canopy 随
 * preset 双路由（default/foliage——default = 盛花两卡域全配方 / foliage =
 * 茎生叶域 only 键控兜底；叶 SDF 与叶色跨 preset 恒同）；scape 无 preset
 * 参（**茎管 = 两卡恒消费**——scapeClosesAtAlt 例外行第二例：foliage 主
 * 茎管恒在〔管组两卡恒在 ≠ 0——vs coreopsis 标准型管面恒 0 的反向差分〕
 * ：foliage 几何下 scape 材质 = 正常消费件〔hyl 同构〕）；canopyDepth 不
 * 随 preset 分叉（两卡共享深度链——foliage 几何下花卡域分支 = 无害死码）。
 * 每次调用三件全部 new（D17 所有权随调用移交，禁止模块级共享对象——缓存
 * dispose 语义）；level 缺省 'high'。
 */
export function buildCosmosMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): CosmosMaterialsBundle {
  return {
    scape: createCosmosScapeMaterial(level),
    canopy: createCosmosCanopyMaterial(level, preset),
    canopyDepth: createCosmosCanopyDepthMaterial(level),
  };
}
