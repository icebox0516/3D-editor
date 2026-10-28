/**
 * runtime/procedural/tree/coreopsis/coreopsisMaterials —— 金鸡菊（种口径 =
 * 剑叶金鸡菊 *Coreopsis lanceolata* L.，菊科 Asteraceae 金鸡菊属——项目新科
 * 第八位，asset_herb_coreopsis）fan 披针-匙形长柄叶卡 / 茎生叶卡（无柄线形
 * 缩小版）/ 头状双域花卡 / 葶管 / 冠卡影深度材质（T015.8 Step 3b，**草本族
 * 第八成员材质实例·轻轨常轨第六例 + 金鸡菊属首例 + 头状花序形态语言族内
 * 首例〔花型谱系第十七式「头状双域卡」〕+ 披针-匙形叶 SDF 第八位（族内谱
 * 空档填补）+ 黄花色轴 herb 首例第八位 + 第九绿中绿均衡端 + 细葶大花头
 * 风动档**）：双层株型（fan 中端 30 卡低矮外展叶层 + 10 细葶单头高出层）
 * 的三卡域材质。
 *
 * 【裁定 1 专属位——头状双域花卡 SDF（第十七式候选「头状双域卡」；实现裁定
 *   记档归 flowering.md 族线）】**朵级真比例第十一例**（花径工程主档 4-6cm
 *   ⊇ 链下界 3.5cm——014.10R 沿链 fat 补偿〔裁定 5〕；**归一域器官卡 DAG
 *   〔3a 冻结 misc 穗面卡同型〕**：零 s_c 锚零 Site 链零方案 A 重建——卡宽
 *   = coreopsisHeadCardWidthOf(花径) = 花径×1.30 逐卡涌现 ⇒ 归一头半径恒
 *   0.5/1.3 = 0.38462 卡幅，SDF 三域全比率直读）三域复合单卡：
 *   ① **舌轮域**——**cos8θ 八瓣场**（整数瓣场第四消费者：iris Re(z³)→zeph
 *      cos6θ→hyl cos5θ 后 cos8θ 首例；舌状花 8 三重源 [2][4][5] + S2 双问
 *      硬数值承重；**z⁸ = ((z²)²)² 三重平方链**——幂二链免 atan 免 Chebyshev
 *      多项式；|z|⁸ = (r²)⁴ 显式界 clamp + 朵心 0 除守卫）+ **舌片楔形宽差**
 *      （cuneate 最宽远端 FNA "broadest distal to middles" 直句——**pow
 *      宽差外宽于内**〔半宽 = wMax·pow(rn, rayCuneateStrength 0.55)——vs
 *      hem 内宽于外的反向端差分记档〕）+ **端部缺刻微表达**（rayNotch
 *      Strength 0.60 organ 单源——"conspicuously notched at apex" 顶端齿裂
 *      的近帧识别点：瓣轴顶端楔缺 ≤ 9% Rb）+ 平展一轮零姿态偏置（方位相位
 *      rng 归 3a 卡朝向——SDF 零重复旋转记档）；
 *   ② **盘心域**——discBronze 深金-青铜色层（S2 双问「盘心深于舌片」照片
 *      侧承证 + C5 黄主档/深色层并载）+ **盘心点阵统计纹理 48 点**（disc
 *      DotCount organ 单源 = 6 环 × 8 点/环交错相位——hyl 花点 sunflower
 *      位阵方法的**卡内子域适配**〔hyl = 逐点一卡几何级散布 vs 本例卡内
 *      统计纹理——方法近邻非逐字复制记档〕；逐环 hash 相位散布；**色层位
 *      非 alpha 位**——影 pass 不吃点阵账族判例）；
 *   ③ **总苞环背衬域**——8 齿绿环（phyllaryRingCount 8 × 环宽 0.18 organ
 *      单源 × 0.5 投影折减——"phyllaries usually ca. 8, ca. 2-seriate" 属级
 *      直句的环带统计表达；外沿 8 齿相位偏 π/8 与舌轮错列；budGreen 弱表达
 *      ——蕾态绿苞球的绿件承载）。
 *   **蕾-开 posHash 阈值门**（hyl hyBudOn 同式逐字承接）：step(vLeafRand,
 *   budFraction 0.25 organ 单源) raw 直读——蕾态 = budGreen 主导色读向 /
 *   开态 = 金黄舌轮 flowerGold + discBronze 盘心；**色层路由非几何二态**
 *   （SDF 零 rand 输入——卡形恒开态轮廓，绿苞球 = 远读色读向非几何球；
 *   花卡 aLeafRand = posHash raw 值宿主双消费——3a 蕾-开人口账同式对账）。
 *   谢花褐变头不建模（deadheading 消费态背书 [4]——模块头记档沿 profile）。
 *
 * 【裁定 3 专属位——披针-匙形长柄叶 SDF 第八位（族内谱空档填补；实现裁定
 *   记档）】卡内 lv ∈ [0,1] 柄基 0 → 叶尖 1 两段：
 *   ① **柄段** [0, pf)：直立窄条（半宽 0.030-0.048 细柄工程档 + 基部微喇叭
 *      ×1.35 柄束抱合——hosta 柄段同构）；**柄叶配比 rand 直读**（ratio =
 *      0.45 + 0.45·rand ← COREOPSIS_FAN_LEAF_PARAMS organ 单源——**3a
 *      coreopsisPetioleRatioOf 同式单源镜像**〔hosta 同构；柄 = 叶片 ×
 *      0.45-0.90 近等主档——FRPS「有长柄」柄 6-7cm / FOC petioles 1-5(-8)cm
 *      的重叠收敛〕⇒ pf = ratio/(1+ratio) ∈ [0.310, 0.474]）；
 *   ② **叶片段** [pf, 1]：**披针主档宽端下 1/3**（峰前位 pk 0.30-0.40——
 *      FOC ovate-lanceolate + S4 双问 widest near base；**vs FRPS 匙形宽端
 *      前读向的张力记档**：匙形观感主要来自长柄 + 窄基整体共构，叶片本体
 *      宽端下为主档〔裁定 3〕）+ **基部楔形**（base cuneate——基宽比 0.24-
 *      0.40 渐狭弓升，vs hosta 心形基内凹 notch 的正曲率差分）+ **顶端钝圆-
 *      渐尖两可域 population 层**（逐卡 hash 门 ~50% 对半工程谱——FRPS「钝
 *      或圆形」vs FOC lanceolate 渐尖双端无频度直句记档；钝 dome 指数 0.55-
 *      0.85 ∥ 渐尖凸锥 1.45-1.95——hyl/zeph 两可域同法）；
 *   ③ **全缘 absence 锁**（全缘为常型 [2][4][5]+S4——沿 oph/hosta 判例：
 *      alpha 零缘载波，测试锁；1-2 对侧裂变幅不建模记档沿 profile）+ **零
 *      脉载波 absence**（志书面缺位——工程不编造依据，hyl 同判）+ **两面
 *      近同色 absence**（无背面色直句——零 gl_FrontFacing 全 canopy 域零
 *      正背面语义，hyl 同判测试锁）；
 *   ④ **第九绿 leaf 0x5c9e44**（中绿均衡端——R−B = +24 微暖尾 + G−R = 66
 *      中高饱和 + luma ≈128 中中亮；九重互异逐位核验注释见 profile 色锚表；
 *      hue 变奏两端钳绿轴**禁黄绿外推**——暖端 R 抬升 ≤ +3%，族内最黄尾已
 *      归 hosta/iris）。
 *   茎生叶卡（scapeCard 域 [3.0, 5.95]）= **无柄线形缩小版独立 SDF**（caul
 *   ineLeafScale 0.40 归 3a 卡幅；材质侧 sessile 直配零柄段域——FRPS「茎
 *   上部叶少数，无柄，线形或线状披针形」直句；线形窄幅 hw 0.36-0.42 + 峰位
 *   中前 + 宽基带 0.55-0.75 无柄抱茎连续；端形两可域与基生叶 population
 *   共享——种级无独立直句记档）。
 *
 * 【茎管材质（皮语言组不设沿族第七例——器官账目判定：草本无皮）】stem
 *   0x4f8a3c 光滑绿细茎（"Smooth round green stems" NCS [4] 直句 + FRPS
 *   直立绿茎——**无枝龄门控**〔当季单轴无老化段〕+ 节弱表达记档 = 节间纹理
 *   absence〔细葶节远读不可辨——零节环零节间载波，测试锁〕+ 零沟脊/零皮孔/
 *   零毛被）+ 平滑微变 ±4%（High/Mid）+ 基部微暗（High——0.05-0.23m 近丛带
 *   ×0.90 低调弱档，0.55m 锚等比）+ **茎管透射 0.12 低透**（细葶实心长光程
 *   端——misc 0.12 同判〔scape 材质透射注入第三例：hyl 0.20 / misc 0.12 后〕
 *   ；High/Mid；Low 去透光）+ roughness **0.52 光滑微泽**（光滑圆绿茎——vs
 *   叶 0.46 的光泽差分位）。苞片/总苞绿件色层 = 花卡总苞环背衬域承载（bud
 *   Green 弱表达——非独立材质件）。
 *
 * 【域路由组织（冻结 v 契约四域——阈值消费五处：canopy 分支 / 深度四路 /
 *   风动路由 / 透射 / fat 域门）】**v 域卡组四域** = fan 叶域 [0.0, 2.97] ∥
 *   茎生叶卡域 [3.0, 5.95] ∥ 葶管域 [6.0, 6.97] ∥ 花卡域 [7.0, 9.95]（阈值
 *   3.0/6.0/7.0 + span 2.97/2.95/0.97/2.95 与 iris/hemerocallis/ophiopogon/
 *   hosta/zephyranthes/hylotelephium 族先例逐位同构；tube = emitBarkDomain
 *   Tube 皮域原生同址〔D49 #4 禁改写〕⇒ 花卡域恒后置——域序结构性锁定）。
 *   canopy 分支三路（v ≥ 7.0 花卡 ∥ [3.0, 7.0) 茎生叶卡 ∥ else fan 叶卡）；
 *   深度四路（v < 3.0 fan 叶 SDF / [3.0, 6.0) 茎生叶 SDF / [6.0, 7.0) 葶管
 *   实心 / v ≥ 7.0 花卡 SIMPLE）；风动路由 step(3.0)/step(7.0)（fan 叶 ∥
 *   茎生叶 ∥ 花头三档；葶管域 aBend ≡ 0 恒静）；透射域路由 7.0（花卡 0.23 ∥
 *   叶域〔fan + 茎生同叶组织〕0.26）+ 茎管独立注入（scape 材质 0.12）；fat
 *   域门 step(7.0, vUv.y)（朵级真比例第十一资产——014.10R 补偿强制消费）。
 *
 * 【冻结接口记档（3a 并行对账基准——派遣简报六项逐位）】
 *   ① **色锚单源** = profile COREOPSIS_PRESET_COLOR_ANCHORS 七键（leaf
 *      0x5c9e44 第九绿 / stem 0x4f8a3c / budGreen 0x6ebe52 / flowerGold
 *      0xf5c211 / discBronze 0xa8751c / crownBlossom 0xb8b425 / crown
 *      Foliage 0x74bb4e）——3b 定档零微调记档（工程候选值逐位采纳：第九绿
 *      互异核验 / 黄窗双正裕量 / 葶同调差分均已在位，无回调需求）；键集与
 *      单源结构不变；材质侧五键消费〔crown 双键 = 3c 冠色行消费面本文件零
 *      GLSL 消费〕；
 *   ② **v 域四域**：**3a 已并行落地（2026-10-28）——本文件 coreopsisGeometry
 *      单源 import 再导出 COREOPSIS_CARD_V_DOMAINS（族常例 DAG——iris/hem/
 *      oph/hosta/zeph/hyl/misc 同构；合并对账当日收口：四域值/字段名逐位
 *      一致零回调）**：fanLeaf [0.0, 2.97] ∥ scapeCard [3.0, 5.95] ∥ tube
 *      [6.0, 6.97] ∥ head [7.0, 9.95]——阈值 3.0/6.0/7.0 + 花卡域 [7,
 *      9.95] 与族先例逐位同构；字段名 head（头状器官卡命名）；
 *   ③ **蕾-开门** = step(vLeafRand, budFraction 0.25)（budFraction organ
 *      组单源；raw aLeafRand = posHash 直读——3a 蕾-开人口账同式对账；色层
 *      路由非几何二态）；
 *   ④ **花卡宽/花径常量**：**3a 冻结接口 1a 已落地 coreopsisHeadCardWidthOf
 *      （花径×1.30 整头变径——billboard 余量 30% 相对增益 vs 先例 iris/
 *      hem/hosta 绝对余量 0.02 链的差分记档）**——本文件几何单源 import
 *      派生三常量：GAIN 1.30 ∥ W_MID = coreopsisHeadCardWidthOf(头径域中值
 *      0.05) = **0.065**（记账位 re-export）∥ RB_NORM = 0.5/1.3 ≈ 0.38462
 *      （归一头半径恒定——花径逐卡涌现全由几何卡宽承载，SDF 全比率直读）；
 *      **合并对账当日收口（briefing 豁免条款随 3a 落地撤销——原 3b 先交付
 *      派生值 0.062 绝对余量架构废弃记档）**；
 *   ⑤ **petioleRatio 同式镜像**：GLSL rand 直读 ratio = petioleRatioMin +
 *      petioleRatioSpan·rand（0.45 + 0.45·rand）——**3a coreopsisPetiole
 *      RatioOf 同式**（hosta hostaPetioleRatioOf 同构）；3a 未落盘 ⇒ 本文件
 *      organ 组字面直读单源 + 测试锁同式镜像断言；3a 落地后合并对账值恒等；
 *   ⑥ **树高锚 0.55m**：profile slot-0 heightDomain [0.48, 0.14] 域中值
 *      直读（briefing 冻结口径；锚同步轮无独立锚值；3c 实测偏差 >2% 归校准
 *      轮同步回调〔回调位 = COR_WIND position.y 行 + COR_CANOPY_SHADE 丛冠
 *      基行〕）。
 *
 * 【风动两层——草本档·细葶多头高出层（Step 1 裁定 8 落位；aSeed/aBend 契约
 *   字段零改动）】整丛缓摆 ~1.6Hz / 顶梢 ~2.8cm（**中体量草本 0.55m + 披针
 *   长柄叶中柔度**：摆幅 **0.028**——相对摆幅 **5.1%**〔0.028/0.55——
 *   briefing ~5% 候选带内定档：zeph 4.9% / iris 5.1% / hem 5.6% / hosta
 *   5.8% / oph 6.2% / misc 6.1% 谱中位带——briefing「整丛缓摆 ~5% 相对摆幅
 *   候选」直配；与 iris 5.1% 同值不同体量记档〕；频率 **1.6**——中体量
 *   0.55m 插值档〔hosta 1.55@0.59 / hyl 1.7@0.50 之间〕；**高出葶层与 fan
 *   上段经 h² 顶权共构**〔葶顶 0.78-0.95×h ⇒ 顶权高位〕）+ 卡级快颤三档域
 *   路由（uv.y 阈值 3.0/7.0 = 冻结 v 契约派生）：**fan 叶卡 = 中端档 6-10
 *   rad/s × ≤26mm**（5-12cm 披针长柄叶铰接摆——幅值 0.026〔briefing ≤20-
 *   30mm 候选带中值；族内 8-70mm 谱中段：hyl ≤6 / zeph ≤8 / hem ≤42 / iris
 *   ≤26 同值不同叶形 / hosta ≤48 / misc ≤70〕+ aBend 卡基 0 → 尖权重契约
 *   实值〔3a hw 家族公式〕〕∥ **茎生叶卡 = 贴葶微摆档 5-8 rad/s × ≤5mm**
 *   （briefing 风动三档未列茎生叶位——hosta 葶系统卡档沿承补位记档：无柄
 *   线形小叶贴葶随动）∥ **花头 = 细葶大花头档 8-13 rad/s × ≤9mm**（Ø2-
 *   3mm 细葶 × 4-6cm 单头高出层花头摇曳——**misc 穗头 ≤6mm 档的更柔端**
 *   〔briefing ≤8-10mm 候选带取 9mm——细茎大花头观赏动感核心读向〕；葶顶
 *   随动语义：整丛缓摆 h² 顶权 + 本档高频摇曳共构）；**葶管域 aBend 恒 0
 *   恒静**（细葶弹性摆动由整丛缓摆 h² 顶权承载——族判例沿承）。aSeed 个体
 *   相位，hash 常数 97.413/61.237（与先例相位流去相关）。风动三档两卡同源
 *   不动（档间/卡间风相位一致 = 身份一致）。
 *
 * 【COR_WIND 十常数清单（3c species registry 消费转录源——canopy 单式取
 *   default 卡位 fan 叶卡 30 ⊂ 卡面 60 主导档常数转录）】
 *   ① 树高锚 0.55 m（倒数 1.81818——species 表/漂移锁同源）；② 缓摆摆幅
 *   0.028（相对摆幅 5.1%——briefing ~5% 候选带）；③ 缓摆频率 1.6 Hz 级；
 *   ④ 整丛相位 hash 常数 97.413（偏移 3.9）；⑤ 快颤相位 hash 常数 61.237
 *   （偏移 5.8）；⑥ fan 叶卡幅值 0.026（≤26mm 中端档）；⑦ 茎生叶卡幅值
 *   0.005（≤5mm 贴葶微摆）；⑧ 花头幅值 0.009（≤9mm 细葶大花头档）；⑨ 频
 *   率带 fan 6.0+4.0（6-10）/ 茎生叶 5.0+3.0（5-8）/ 花头 8.0+5.0（8-13
 *   rad/s）；⑩ 风标 (0.894, 0.447) + 下垂分量 0.15 + 法线扑 0.9 + v 域路
 *   由阈值 3.0/7.0。
 *
 * 【透射三域——舌片薄平中透档（值域链记档）】**舌片（花卡域）0.23 中透**
 *   （briefing 0.20-0.26 候选带中值——薄平展舌片逆光暖金透：hyl 花瓣 0.16
 *   与 zeph 叶 0.26 之间的舌片薄组织带；**盘心实心低透 0.10**〔discRatio
 *   盘域覆盖调制〕∥ **蕾态绿苞实心低透 0.10**〔蕾-开门调制——绿苞球实心
 *   读向〕）∥ **叶域（fan + 茎生同叶组织）0.26 中透**（briefing 0.24-0.28
 *   候选带中值——zeph 0.26 同值薄草叶带）∥ **茎管 0.12 低透**（briefing
 *   0.10-0.14 候选带中值——细葶实心长光程端〔misc 0.12 同判〕；scape 材质
 *   独立注入第三例）。
 *
 * 【014.10R 白短波吸收修不适用预判（占位 it 记档）】**高饱和黄端结构性
 *   免疫先例沿承**（iris/hem 饱和色同判）：flowerGold 0xf5c211（R−G = +51
 *   ∧ G−B = +177 黄窗双正高饱和端——spread 228）与 discBronze 0xa8751c
 *   （R−G = +51 ∧ G−B = +89 黄窗内深端——spread 140）均非弱染色近白端
 *   （gardenia→hosta→zeph→hyl→misc 银白穗端适用链的白/冷粉/银白端谱位），
 *   day IBL 蓝谱暴露免疫 ⇒ **不适用占位记档**：零 warm 层注入 + 零 '+warm'
 *   键 + 测试锁 vec3(1.8, 0.7, 0.16) absence——**3c/4 活体确认 b−r 深负暖
 *   端**（flowerGold b−r = −228 / discBronze b−r = −140——深负暖端读向锚）；
 *   若活体翻冷证伪 ⇒ D30 校准轮按 misc 时序改写适用（misc 先例：预判期占位
 *   交付 → 活体实证 → 校准轮改写）。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 6 键，scape/depth
 *   = level 各 3 键——全 12 键互异）】
 *   - canopy default：花卡域 High = 头状双域全形（cos8θ 舌轮 + cuneate 宽差
 *     + 端部缺刻 + 盘心点阵 48 + 总苞环 8 齿 + 蕾-开门）/ Mid·Low 花卡域
 *     SIMPLE（**8 瓣粗轮剪影 + 盘域 coarse + 蕾-开门统计保留**——金黄远读
 *     身份主承载；点阵/缺刻/环齿随档去——影 pass 不吃点阵账族判例）；fan/
 *     茎生叶域三档同体 SDF（全缘 absence ⇒ 无 alpha 档差位）+ 色层档差
 *     （High = 叶团 / Mid·Low 去叶团 / Low = 去透射片元零噪声）；'+fat'
 *     （014.10R 花卡域对称阈补偿——朵级真比例第十一资产强制消费；花头
 *     @M3 ≈ 20-40px 中侵蚀端——补偿沿链）default 三档 × '+dither+fat'。
 *   - canopy foliage：fan 叶域三档与 default 逐字同源（叶色两卡同源冻结）；
 *     茎生叶/花卡域分支不编译（键控兜底——结构性关闭由几何保证〔scape
 *     ClosesAtAlt 标准型 foliage 葶系统全链关：茎生叶卡/花卡/葶管面恒 0〕）。
 *   - scape：High = 平滑微变 + 基部微暗 + 透射 0.12；Mid = 平滑微变 + 透射
 *     （去基部微暗）；Low = 色调均值化零噪声采样 + 去透射。
 *   - depth：fan 叶 SDF + 茎生叶 SDF + 花卡 SIMPLE 三函数三档同体 + 葶管实
 *     心（不随 preset 分叉——两卡共享深度链，foliage 几何下茎生叶/花卡域
 *     分支 = 无害死码，koe「深度色无关」先例同款）。
 *   - customProgramCacheKey：'coreopsis:canopy'[:level][:preset]（default
 *     三档 × '+dither+fat' / foliage 三键 × '+dither'）+ 'coreopsis:scape'
 *     [:level]+dither + depth 3 键裸 = **12 键全异**。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High default 片元（域互斥取最重）：花卡路径 = z⁸ 三重平方链
 *     （9 mul + pow(r²,4) + 2 div ≈ 4×）+ 舌轮/环/盘域（min/max/pow 链 ≈
 *     3×）+ 盘心点阵（sin+cos + 环带场 ≈ 3.5×）+ 色合成（双色 + 蕾-开 ≈
 *     1.5×）≈ **12×**（花卡 20 面/丛屏占小端——misc 穗面 14× 同量级）；
 *     叶路径 = 柄叶两段 SDF（pow×2 + min/mix ≈ 4×）+ 色合成 ≈ 2× + 叶团
 *     1× vnoise 3× ≈ **9×** → 取 **12×**（花卡路径最重）；Mid ≈ 6× / Low
 *     ≈ 3×；
 *   - scape High/Mid 片元 = 1× vnoise + ALU ≈ **4.5×**（透射注入纯 ALU
 *     +0）/ Low ≈ 1×；
 *   - 深度片元 = 柄叶/茎生叶 SDF + 花卡 SIMPLE（z⁸ 链 + 粗轮 pow）纯 ALU
 *     ≈ **6.5×**，**零噪声采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 卡种域开关 mix，无循环。**全资产零
 *     atan**（z⁸ 复数幂链免角向——misc 零 atan 首例后的延续判定记档；叶
 *     包络 |s| 对称；总苞环齿/盘心点阵 = 复数域正弦余弦前向场；max/min 全
 *     双参）。
 *
 * 【镜像偏离记档（vs miscanthus/hosta/hylotelephium 复制源——简报明示项，
 *   非契约破例）】
 *   ① vs hosta（柄叶二段 + 朵级 Site 卡双先例）：**柄比 < 1 的下段带**（0.45-
 *      0.90 vs hosta 1.2-1.7 柄长于叶——pf ∈ [0.310, 0.474] vs [0.545,
 *      0.63] 柄段占卡高反转）；**披针楔形基 vs 心形内凹**（正曲率渐狭 vs
 *      负曲率 notch——基部二分反向）；**花头面视径向场 vs 侧视纵剖面场**
 *      （第十七式 vs 第十三式的结构轴差分——cos8θ 径向轮 vs 管钟双段纵
 *      向）；**透射盘域调制**（盘心实心低透色层内调制 vs hosta 域常量）。
 *   ② vs hylotelephium（蕾-开门 + 花点统计先例）：**蕾-开 raw 直读同式承接**
 *      （step(vLeafRand, budFraction) 逐字同构——人口账跨侧对账同式）；
 *      **卡内点阵 vs 逐点一卡**（盘心点阵 = 卡内子域统计纹理〔6 环 × 8 点
 *      交错相位 + 逐环 hash 散布〕vs hyl 每花点一卡几何级 posHash 散布——
 *      hyl 方法近邻的层级适配记档；色层位非 alpha 位两者同判）；**朵级
 *      Site 链 vs 统计卡零 Site**（花径 ⊇ 3.5cm vs 1cm 亚像素——014.10R
 *      锚定语义的链位差分）。
 *   ③ vs miscanthus（细葶高出层 + 零 atan 先例）：**花头档 vs 穗头档**（≤9mm
 *      更柔端 vs ≤6mm——大花头质量档摆幅上探）；**茎管透射同值**（0.12 实
 *      心细茎同判）；**零 atan 延续**（z⁸ 链免角向——cos nθ 整数瓣场的免
 *      atan 路线族第三型：Re(z³)/cos6θ 链/cos5θ 链后 z⁸ 平方链）。
 *
 * 【契约缺口候选（归 015 族级收口；本文件零公共抽象扩展）】
 *   ① 披针-匙形 aspect 6-10 全谱带由 3a 卡幅域承载（SDF 归一域工作——族
 *      先例同判）；
 *   ② 柄段绝对宽（真柄 2-3mm 工程读向 vs 卡幅折算半宽 0.030-0.048）远端
 *      软化（坡宽 0.022 与柄半宽同量级——远距柄读向并入 AA 软边，hosta 缺
 *      口②同款；实测疑点归 3c）；
 *   ③ 盘心点阵的卡内环带近似（6 环 × 8 点交错相位 = sunflower 位阵的统计
 *      等价——真 sunflower 黄金角散布需逐点 atan〔禁〕或循环〔禁〕；近帧
 *      1m 密度读向等价记档）；
 *   ④ 蕾-开跨侧一致性（材质色门 raw posHash 直读 vs 3a 蕾-开人口账——同式
 *      同源〔raw 直读非独立 hash 域〕，跨侧恒等无 hosta 开/蕾错位缺口）；
 *   ⑤ 顶端钝圆-渐尖两可域频度无直句——对半工程谱记档（hyl 同款；族门横向
 *      复核候选）；
 *   ⑥ 品种域（'Sunburst'/'Sunfire' 重瓣系 + grandiflora 杂交谱 + 'Moon
 *      beam'）域外记档归族门变体线（iris f. alba 判例链第九例沿 profile）。
 *
 * 【合并对账记档（3a∥3b 冻结接口单显式对账——**coreopsisGeometry 已并行
 *   落地（2026-10-28）：本文件几何单源 import 消费，合并对账当日收口——
 *   四域 v 域值/字段名 + 头状花卡宽公式 ×1.3 + petioleRatio 同式 + 蕾-开
 *   gate raw 直读逐位一致零回调**〔恢复轮补缺收绿——原「3b 先交付」豁免
 *   条款随 3a 落地撤销记档〕）】
 *   ① COREOPSIS_CARD_V_DOMAINS〔几何单源 re-export〕：四域值见域路由
 *      节；与 3a coreopsisGeometry 导出逐位恒等（测试锁）；
 *   ② 花卡宽公式 ×1.30〔3a 冻结接口 1a 收口——coreopsisHeadCardWidthOf
 *      几何单源〕：本文件派生 GAIN 1.30 / W_MID 0.065 / RB_NORM 0.38462
 *      导出；SDF 归一域恒定 Rb 直读（零涌现换算零重建分母零 Site 链）；
 *   ③ petioleRatio 同式〔3b organ 字面直读〕：GLSL ratio = 0.45 + 0.45·
 *      rand 与 3a coreopsisPetioleRatioOf 同式——3a 落地后函数值恒等对账
 *      （几何卡全长 = 叶片长 × (1+ratio) 与 SDF 柄/叶分位逐位一致）；
 *   ④ 花卡 aLeafRand = 蕾-开 gate posHash raw ∈ [0,1)〔对账收口——3a rand
 *      宿主同值双消费〕：蕾-开门 raw 直读与 3a 蕾-开人口账同式（card.rand
 *      < budFraction 0.25 ⇒ 蕾态）；花卡 uv.u = 卡内横向 0-1 空间坐标（整
 *      头器官大卡零 s_c 锚——3a 冻结 misc DAG）；花径域 rng 归 3a（卡宽涌
 *      现 + 舌轮方位相位折入卡框）——材质 SDF RB_NORM 恒定零尺寸涌现位 ⇒
 *      零双源冲突（结构性消除）；
 *   ⑤ 管组保留标准型〔对账预期〕：foliage 几何管组不存在（scapeCloses
 *      AtAlt 标准型管面恒 0）⇒ scape 材质 foliage 下 = 无害多余件（hem/
 *      misc 先例同判）；3a 入口消费 buildCoreopsisMaterials(level, preset)
 *      → { scape; canopy; canopyDepth } 冻结名逐位一致；
 *   ⑥ 树高锚 0.55m：profile slot-0 heightDomain 域中值直读（锚同步轮）。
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
 *   冠色行（CROWN 双行——3c 接线 default=盛花金黄混相 crownBlossom / foliage=
 *   中绿叶丛 crownFoliage）与 meta swatch（3a）消费 COREOPSIS_PRESET_COLOR_
 *   ANCHORS（多处同源锚点，合并对账用）；树高锚直读 profile slot-0
 *   heightDomain（锚同步轮无独立锚值）；色锚七键 3b 定档零微调（冻结接口①
 *   记档——实测涌现需回调时报回主代理对账后改）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
// 冻结接口（3a 已并行落地 2026-10-28——**几何单源 import 消费，合并对账当日收口：
// 四域 v 域值/字段名逐位一致零回调 + 头状花卡宽公式 coreopsisHeadCardWidthOf〔花径×1.3
// 整头变径——归一域器官卡 DAG〕+ petioleRatio 同式恒等**，记档见模块尾合并对账节）
import {
  COREOPSIS_CARD_V_DOMAINS,
  coreopsisHeadCardWidthOf,
  coreopsisPetioleRatioOf,
} from './coreopsisGeometry';
import {
  COREOPSIS_FAN_LEAF_PARAMS,
  COREOPSIS_HEAD_PARAMS,
  COREOPSIS_PRESET_COLOR_ANCHORS,
  COREOPSIS_SLOT0_PROFILE,
} from './coreopsisShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`coreopsis 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口落点（3a coreopsisGeometry **已并行落地**——族常例 DAG = 几何单源
//    import 再导出〔iris/hem/oph/hosta/zeph/hyl/misc 同构〕；合并对账记档
//    ①②③④⑤ 见模块尾〔2026-10-28 当日收口——值逐位一致零回调〕〕──────────────

/**
 * 四域卡组 v 域（fan 披针-匙形长柄叶卡 ∥ 茎生叶卡〔无柄线形缩小版〕∥ 葶管 ∥
 * 头状双域花卡——双层株型四域构型）。**3a 几何冻结导出再导出**（测试锁 re-export
 * 恒等——族 DAG 单源；阈值 3.0/6.0/7.0 + span 2.97/2.95/0.97/2.95 与族先例
 * 逐位同值；字段名 head〔头状器官卡命名〕；tube = emitBarkDomainTube 皮域原生
 * 同址〔D49 #4 禁改写〕⇒ 花卡域恒后置——域序结构性锁定）。
 */
export { COREOPSIS_CARD_V_DOMAINS };
export type { CoreopsisCardVDomains } from './coreopsisGeometry';

/** 路由阈值：fan 叶卡 → 茎生叶卡域起点 */
const V_LEAF_SCAPE = COREOPSIS_CARD_V_DOMAINS.scapeCard.vBase;
/** 葶管域起点（深度实心分支——冻结值派生） */
const TUBE_BASE = COREOPSIS_CARD_V_DOMAINS.tube.vBase;
/** 花卡域起点（canopy 花分支 / 深度花分支 / 风动花档路由 / 透射花域 / fat 域门——冻结值派生） */
const HEAD_BASE = COREOPSIS_CARD_V_DOMAINS.head.vBase;

/** fan 叶卡 v 跨度（lv 归一分母） */
const FAN_LEAF_SPAN = COREOPSIS_CARD_V_DOMAINS.fanLeaf.vTip - COREOPSIS_CARD_V_DOMAINS.fanLeaf.vBase;
/** 茎生叶卡域跨度（lv 归一分母） */
const SCAPE_CARD_SPAN = COREOPSIS_CARD_V_DOMAINS.scapeCard.vTip - COREOPSIS_CARD_V_DOMAINS.scapeCard.vBase;
/** 花卡 v 域上界/跨度（Site 纵向锚派生） */
const HEAD_TIP = COREOPSIS_CARD_V_DOMAINS.head.vTip;
const HEAD_SPAN = HEAD_TIP - HEAD_BASE;

// ── organ 参数单源派生（COREOPSIS_HEAD_PARAMS / COREOPSIS_FAN_LEAF_PARAMS——
//    全部经 profile 器官组派生注入，零本地魔法数；3a 几何不读蕾-开门——3b 独占
//    消费〔冻结接口③〕〕──────────────────────────────────────────────────────

/** 蕾-开人口比（organ 组 budFraction 0.25 单源直读——蕾-开 posHash 阈值门；**导出供测试单源消费**〔派生式对账 import 锁〕） */
export const COREOPSIS_BUD_FRACTION = COREOPSIS_HEAD_PARAMS.budFraction;
/** 舌轮瓣数（organ 组 rayCount 8 单源直读——cos8θ 八瓣场结构计数锚；整数瓣场第四消费者） */
export const COREOPSIS_RAY_COUNT = COREOPSIS_HEAD_PARAMS.rayCount;
/** 舌片楔形宽差强度（organ 组 rayCuneateStrength 0.55 单源直读——cuneate pow 宽差指数） */
export const COREOPSIS_RAY_CUNEATE_STRENGTH = COREOPSIS_HEAD_PARAMS.rayCuneateStrength;
/** 舌片端部缺刻强度（organ 组 rayNotchStrength 0.60 单源直读——顶端齿裂微表达） */
export const COREOPSIS_RAY_NOTCH_STRENGTH = COREOPSIS_HEAD_PARAMS.rayNotchStrength;
/** 盘心直径/花径占比（organ 组 discRatio 0.26 单源直读——盘心域径向边界） */
export const COREOPSIS_DISC_RATIO = COREOPSIS_HEAD_PARAMS.discRatio;
/** 盘心点阵数（organ 组 discDotCount 48 单源直读——盘心点阵统计纹理密度） */
export const COREOPSIS_DISC_DOT_COUNT = COREOPSIS_HEAD_PARAMS.discDotCount;
/** 总苞环齿数（organ 组 phyllaryRingCount 8 单源直读——总苞环 8 齿结构计数） */
export const COREOPSIS_PHYLLARY_RING_COUNT = COREOPSIS_HEAD_PARAMS.phyllaryRingCount;
/** 总苞环带宽/花径（organ 组 phyllaryRingWidth 0.18 单源直读——环带径向宽比率） */
export const COREOPSIS_PHYLLARY_RING_WIDTH = COREOPSIS_HEAD_PARAMS.phyllaryRingWidth;
/** 盘心点阵环数（discDotCount / rayCount 单源派生 = 48/8 = 6 环 × 8 点——色层统计位非 alpha 位） */
export const COREOPSIS_DISC_RING_COUNT = COREOPSIS_HEAD_PARAMS.discDotCount / COREOPSIS_HEAD_PARAMS.rayCount;

/** 柄叶配比域（COREOPSIS_FAN_LEAF_PARAMS 单源折算——GLSL 字面派生：ratio = 0.45 + 0.45·hash ⇒ pf = ratio/(1+ratio) ∈ [0.310, 0.474]；**3a coreopsisPetioleRatioOf 同式单源镜像**——hosta 同构） */
export const COREOPSIS_PETIOLE_RATIO_MIN = COREOPSIS_FAN_LEAF_PARAMS.petioleRatioMin;
export const COREOPSIS_PETIOLE_RATIO_SPAN = COREOPSIS_FAN_LEAF_PARAMS.petioleRatioSpan;

/** 柄叶配比同式对账（**3a coreopsisPetioleRatioOf 几何单源 import 锁**——
 * GLSL rand 直读式与几何函数值恒等〔hosta 同构〕；导出供测试单源消费） */
export { coreopsisPetioleRatioOf };

/**
 * 头状花卡归一域常数（**几何单源派生——miscanthus 归一域器官卡 DAG**）：花卡
 * 宽 = coreopsisHeadCardWidthOf(花径) = 花径 × 1.30（3a 冻结接口 1a——整头
 * 变径公式单源，花径 4-6cm 逐卡涌现由**卡宽**承载）⇒ **归一头半径恒 =
 * 0.5 × 探针花径 / 卡宽(探针) = 0.5/1.3 ≈ 0.38462 卡幅**（各向同性方卡——
 * SDF 全比率直读：盘心 discRatio 0.26 / 舌轮半径 / 总苞环宽均以 Rb 比率工作，
 * 花径逐卡涌现全档精确缩放——**零 s_c 锚零 Site 链零方案 A 重建**〔vs hosta
 * 朵级 Site 卡的差分：3a 冻结整头器官大卡位点阵语义，misc 穗面卡同构〕）。
 * **导出供测试单源对账**（3a coreopsisHeadCardWidthOf import 锁）。
 */
const COREOPSIS_HEAD_RB_PROBE = 0.05; // 探针花径（域中值——比率派生与探针值无关）
export const COREOPSIS_HEAD_RB_NORM = (0.5 * COREOPSIS_HEAD_RB_PROBE) / coreopsisHeadCardWidthOf(COREOPSIS_HEAD_RB_PROBE);
/** 头状花卡宽增益（几何单源派生 = 卡宽/花径 = 1.30——测试锁同式恒等） */
export const COREOPSIS_HEAD_CARD_W_GAIN = coreopsisHeadCardWidthOf(COREOPSIS_HEAD_RB_PROBE) / COREOPSIS_HEAD_RB_PROBE;
/** 头径域中值花卡宽（记账位 re-export——3c 转录/合并对账用；GLSL 零消费） */
export const COREOPSIS_HEAD_CARD_W_MID =
  coreopsisHeadCardWidthOf(COREOPSIS_HEAD_PARAMS.headDiameterMin + COREOPSIS_HEAD_PARAMS.headDiameterSpan / 2);

/**
 * 树高锚（风动摆幅归一 / 丛内自遮蔽参考）：profile slot-0 heightDomain 域
 * 中值 **0.55m** 同源直读（[0.48, 0.14] → 0.48 + 0.07 = 0.55——briefing
 * 冻结口径；草本锚同步；锚同步轮直读涌现值无独立锚值；3c 实测后偏差 >2%
 * 归校准轮同步回调）。**导出供测试单源对账**。
 */
export const COREOPSIS_TREE_HEIGHT =
  COREOPSIS_SLOT0_PROFILE.heightDomain[0] + COREOPSIS_SLOT0_PROFILE.heightDomain[1] / 2;

// ── 色锚单源（冻结接口①——COREOPSIS_PRESET_COLOR_ANCHORS 单源 import 消费，
//    禁手写十六进制禁双写；DAG 上游 = coreopsisShapeProfile 冻结表——7 键中
//    五键材质侧消费〔crownBlossom/crownFoliage = 3c 冠色行消费面本文件零 GLSL
//    消费〕；**3b 定档零微调记档**〔七键工程候选值逐位采纳〕〕──────────────────

export { COREOPSIS_PRESET_COLOR_ANCHORS };
export type { CoreopsisPresetColorAnchors } from './coreopsisShapeProfile';

/** fan 叶卡基色：第九绿中绿均衡端 #5c9e44（leaf——default/foliage 两卡同源；本种叶色志书无直句〔缺位〕→「黄花衬绿叶」中绿主档工程候选〔裁定 3——第九绿·中绿均衡端〕；(92,158,68)——R−B = +24 微暖尾 + G−R = 66 中高饱和 + luma ≈128 中中亮——无极端轴；族内叶绿九重互异逐位核验注释见 profile 色锚表） */
export const COREOPSIS_LEAF_CARD_COLOR = COREOPSIS_PRESET_COLOR_ANCHORS.leaf;
/** 葶管基色：细葶绿 #4f8a3c（stem——**葶管材质色单源键**；"Smooth round green stems" NCS [4] + FRPS 直立绿茎直句 → (79,138,60)——R−B = +19 + G−R = 59——vs leaf（R−B = 24/G−R = 66）微深同调差分〔光滑圆绿细葶 vs 叶面的器官对比——光泽差分位 0.52 vs 0.46〕；default 单卡消费位〔scapeClosesAtAlt 标准型 foliage 管面恒 0——vs hyl stem 键 foliage 恒消费的分置记档沿 profile〕） */
export const COREOPSIS_STEM_COLOR = COREOPSIS_PRESET_COLOR_ANCHORS.stem;
/** 蕾态绿苞锚 #6ebe52（budGreen——**蕾-开门蕾态端色键**：蕾期绿苞球读向〔总苞绿苞 + 未展舌轮的绿基调〕→ leaf 提亮一档派生 (110,190,82)——R−B = +28 + G−R = 80 + luma ≈154 亮一档同绿相〔hosta bract 同构派生〕；蕾-开人口 posHash < budFraction 0.25 的蕾态色层路由端 + 总苞环背衬域绿件色） */
export const COREOPSIS_BUD_GREEN_COLOR = COREOPSIS_PRESET_COLOR_ANCHORS.budGreen;
/** 舌片金黄锚 #f5c211（flowerGold——**花色主锚 = 金黄花色轴 herb 首例第八位主档端**；「舌状花黄色」FRPS + "Ray limbs yellow" FOC + NCS Gold/Yellow Orange + S1/S2 golden-yellow 四源 → (245,194,17)——R−G = +51 / G−B = +177 高饱和金黄端〔净黄花轴双正信号窗 r−g ≥ 25 ∧ g−b ≥ 80 直配裕量〕；**白短波吸收修不适用预判**〔高饱和黄端 iris/hem 结构性免疫先例沿承——b−r = −228 深负暖端；占位 it 记档，3c/4 活体确认〕；default 花卡舌轮主体色〔0.75 开态人口〕） */
export const COREOPSIS_FLOWER_GOLD_COLOR = COREOPSIS_PRESET_COLOR_ANCHORS.flowerGold;
/** 盘心深金-青铜锚 #a8751c（discBronze——**头状双域卡的盘心域色键**：盘心黄主档 + 深橙-褐变幅层并载的深金-青铜双色读向〔S2 双问「盘心深于舌片」照片侧承证 + C5〕→ (168,117,28)——R−G = +51 / G−B = +89 黄窗内深端〔花信号的一部分〕+ luma ≈122 深一档余；盘心点阵深色层基色；**warm 修不适用**〔b−r = −140 深负暖端〕） */
export const COREOPSIS_DISC_BRONZE_COLOR = COREOPSIS_PRESET_COLOR_ANCHORS.discBronze;

/** canopy 工厂 preset 参合法值（default/foliage = 结构级双卡分源〔3a 卡内容路由〕——本类型 = 材质侧路由面） */
export type CoreopsisMaterialPresetId = 'default' | 'foliage';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(COREOPSIS_LEAF_CARD_COLOR);
const stemLinear = new THREE.Color(COREOPSIS_STEM_COLOR);
const budGreenLinear = new THREE.Color(COREOPSIS_BUD_GREEN_COLOR);
const flowerGoldLinear = new THREE.Color(COREOPSIS_FLOWER_GOLD_COLOR);
const discBronzeLinear = new THREE.Color(COREOPSIS_DISC_BRONZE_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/scape 共用：同公式同相位同常数——管卡同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆中体量草本档（aSeed 个体相位）+ 卡级快颤三档**卡种
 * 域路由**（uv.y 阈值 3.0/7.0 = 冻结 v 契约派生）：fan 披针长柄叶卡**中端档**
 * （6-10 rad/s × ≤26mm——briefing ≤20-30mm 候选带中值 + aBend 卡基 0 → 尖
 * 权重契约实值〔3a hw 家族公式〕）/ 茎生叶卡**贴葶微摆**（无柄线形小叶随动
 * 5-8 rad/s × ≤5mm——hosta 葶系统卡档沿承补位记档）/ 花卡**细葶大花头档**
 * （8-13 rad/s × ≤9mm——misc 穗头 ≤6mm 档的更柔端〔briefing ≤8-10mm 候选
 * 带取 9mm〕；葶顶随动语义：整丛缓摆 h² 顶权〔葶顶 0.78-0.95×h 顶权高位〕
 * + 本档高频摇曳共构——细茎大花头观赏动感核心读向）。葶管域 aBend ≡ 0 恒静
 * （细葶弹性摆动由整丛缓摆 h² 顶权承载——族判例沿承）。公式方法沿先例验收
 * 配方；数值记档：hash 常数 97.413/61.237（与先例相位流去相关）+ 树高锚
 * **0.55m 同源**（×1.81818——profile slot-0 heightDomain 域中值直读）。
 */
const COR_WIND = /* glsl */ `
// coreopsis wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float corWindPhase = fract(sin(aSeed * 97.413 + 3.9) * 43758.5453);
float corWindH = clamp(position.y * ${fmt(1 / COREOPSIS_TREE_HEIGHT)}, 0.0, 1.0); // /0.55m 同源锚（profile slot-0 heightDomain [0.48, 0.14] 域中值 0.55 直读——briefing 冻结口径；3c 实测偏差 >2% 归校准轮）
float corSway = corWindH * corWindH * 0.028 * sin(uTime * 1.6 + corWindPhase * 6.28318 + corWindH * 1.7); // 摆幅 0.028 中体量草本档（相对摆幅 5.1%〔0.028/0.55——briefing ~5% 候选带：zeph 4.9% / iris 5.1% / hem 5.6% / hosta 5.8% / oph 6.2% / misc 6.1% 谱中位带——与 iris 同值不同体量记档〕）/ 频率 1.6（0.55m 中体量插值档——hosta 1.55@0.59 / hyl 1.7@0.50 之间）；高出葶层与 fan 上段经 h² 顶权共构（葶顶 0.78-0.95×h 顶权高位）
// 卡级快颤三档（卡种域路由 uv.y 阈值 3.0/7.0 = 冻结 v 契约派生；葶管域 aBend ≡ 0 恒静——细葶弹性摆动由整丛缓摆 h² 顶权承载）：fan 披针长柄叶中端档（6–10 rad/s × ≤26mm——briefing ≤20-30mm 候选带中值）/ 茎生叶贴葶微摆（5–8 × ≤5mm——hosta 葶系统卡档沿承补位）/ 花头细葶大花头档（8–13 × ≤9mm——misc 穗头 ≤6mm 的更柔端）
float corIsHead = step(${fmt(HEAD_BASE)}, uv.y);
float corIsCauline = step(${fmt(V_LEAF_SCAPE)}, uv.y) * (1.0 - corIsHead);
float corFlutterPhase = fract(sin((aSeed + aLeafRand) * 61.237 + 5.8) * 43758.5453);
float corFlutterAmp = mix(mix(0.026, 0.005, corIsCauline), 0.009, corIsHead); // 中端 ≤26mm（fan 披针长柄叶）/ 贴葶微摆 ≤5mm（茎生叶卡）/ 细葶大花头 ≤9mm（花头摇曳）
float corFlutterW = mix(mix(6.0 + 4.0 * corFlutterPhase, 5.0 + 3.0 * corFlutterPhase, corIsCauline), 8.0 + 5.0 * corFlutterPhase, corIsHead); // 6–10 / 5–8 / 8–13 rad/s 三档
float corFlutter = aBend * corFlutterAmp * sin(uTime * corFlutterW + corFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (corSway + corFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(corSway) * 0.15; // 摆动弧线下垂分量
transformed += objectNormal * corFlutter * 0.9; // 卡面沿法线微扑（葶管 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/scape 共用同一常量——葶管组 aLeafRand/aBend 恒 0 契约） */
const COR_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 披针-匙形长柄叶 SDF（fan 叶卡专用——柄叶二段；表面材质与深度材质共用，单一来源禁复制粘贴）──────

/**
 * 金鸡菊披针-匙形长柄叶覆盖率·全缘版（fan 叶卡 uv：**u = 卡内横向空间坐标
 * [0,1]（s = u−0.5 卡心居中——014.1 修复轮族规范，禁相位式误用/零世界投影）**；
 * v = 域原始坐标 [fanLeaf 域 0.0-2.97] 归一 lv ∈ [0,1] 柄基 0 → 叶尖 1：1 卡
 * = 1 叶真比例〔柄 + 叶片两段——hosta 柄叶二段同构第二消费；几何侧不新开
 * 构件位〕；逐卡 hash 源 = **aLeafRand**）：**柄叶两段结构** =
 * ① 柄段 [0, pf)：直立窄条（半宽 0.030-0.048 细柄工程档 + 基部微喇叭 flare
 *    ×1.35——柄束抱合读向；带限 [0, pf] 上界门外恒负——柄条不贯通叶片段）；
 *    **pf = ratio/(1+ratio) ∈ [0.310, 0.474]** 由 COREOPSIS_FAN_LEAF_PARAMS
 *    〔柄 = 叶片 × 0.45-0.90 近等主档〕rand 直读单源折算——**3a coreopsis
 *    PetioleRatioOf 同式单源镜像**（hosta 同构）；
 * ② 叶片段 [pf, 1]：**披针-匙形包络**（族内叶形谱第八位——aspect 6-10 中
 *    间带空档填补）：**峰前位 pk 0.30-0.40**（宽端下 1/3——FOC ovate-
 *    lanceolate + S4 双问 widest near base；vs FRPS 匙形宽端前读向张力记档
 *    ——匙形观感主要来自长柄 + 窄基整体共构）+ **基部楔形 base cuneate**
 *    （基宽比 bwf 0.24-0.40 渐狭弓升——vs hosta 心形基内凹的正曲率差分）+
 *    **顶端钝圆-渐尖两可域个体门**（~50% 对半工程谱——志书双端无频度直句
 *    记档：钝 dome 指数 0.55-0.85 ∥ 渐尖凸锥 1.45-1.95，hyl/zeph 两可域
 *    同法）+ 端带占比 ac 0.16-0.26——半宽 = hw·min(基侧弓升, 端带锥)。
 * **全缘 absence 锁**（全缘为常型双源 + S4——沿 oph/hosta 判例：alpha 零缘
 * 载波，测试锁；1-2 对侧裂变幅不建模记档）；**零脉载波 absence**（志书面
 * 缺位——工程不编造依据）；**两面近同色 absence**（零 gl_FrontFacing——全
 * canopy 域零正背面语义）。**零 facVnoise 引用是深度材质不挂噪声库的前提**；
 * 返回近似符号距离的覆盖率坡（edge/0.022——窄幅中卡 AA 口径，族同值）。
 * out 参三通道无条件覆写（X4000 口径）。**单一变体三档同体**（全缘 ⇒ 无
 * alpha 档差位；档差全在色层）。
 */
const COR_LEAF_SDF = /* glsl */ `
float corLeafAlpha(vec2 corUv, float corR, out float corLw, out float corLv, out float corLh) {
  corLw = 0.0; corLv = 0.5; corLh = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float corS = corUv.x - 0.5; // 卡内横向空间坐标（014.1 修复轮族规范——u [0,1] 卡心居中）
  float corLn = corUv.y * ${fmt(1 / FAN_LEAF_SPAN)}; // fan 叶域归一（fan [0.0, 2.97] → lv 柄基 0 → 叶尖 1）
  float corLvN = clamp(corLn, 0.0, 1.0);
  // 逐卡变奏（aLeafRand 通道）：**柄叶配比 rand 直读**（ratio = COREOPSIS_FAN_LEAF_PARAMS 域直读——3a coreopsisPetioleRatioOf 同式单源，几何卡全长 = 叶片长 × (1+ratio) 与本 SDF 柄/叶分位逐位一致）+ 柄宽 + 叶片包络四参 + 端形两可门
  float corH1 = fract(corR * 8.17);
  float corPetoRatio = ${fmt(COREOPSIS_PETIOLE_RATIO_MIN)} + ${fmt(COREOPSIS_PETIOLE_RATIO_SPAN)} * corR; // 柄/叶片长比 0.45–0.90（profile organ 直读——3a coreopsisPetioleRatioOf 同式单源镜像）
  float corPf = corPetoRatio / (1.0 + corPetoRatio); // 柄段占卡高比 0.310–0.474（柄叶两段分界——柄短于叶片的反向带 vs hosta 1.2-1.7 柄长端）
  float corPetoW = 0.030 + 0.018 * fract(corH1 * 4.13); // 柄半宽 0.030–0.048（细柄工程档——真柄 2-3mm 卡幅折算）
  float corHwm = 0.42 + 0.05 * fract(corH1 * 6.17); // 叶片最宽半幅 0.42–0.47（真比例满幅——真叶片宽 8-18mm 直配卡宽）
  float corPk = 0.30 + 0.10 * fract(corH1 * 3.37); // 披针峰前位 0.30–0.40（宽端下 1/3——FOC ovate-lanceolate + S4 双问）
  float corBwf = 0.24 + 0.16 * fract(corH1 * 6.53); // 基宽比 0.24–0.40（基部楔形 cuneate 渐狭弓升）
  float corAc = 0.16 + 0.10 * fract(corH1 * 8.37); // 端带占比 0.16–0.26（顶端钝圆-渐尖段）
  float corObtuseOn = step(0.5, fract(corH1 * 9.31)); // 顶端钝圆-渐尖两可域个体门（~50% 对半工程谱——FRPS 钝或圆形 vs FOC 渐尖双端无频度直句记档）
  float corAp = mix(1.45 + 0.50 * fract(corH1 * 5.29), 0.55 + 0.30 * fract(corH1 * 7.41), corObtuseOn); // 端形指数（渐尖凸锥 1.45–1.95 ∥ 钝圆 dome 0.55–0.85——两可域个体差）
  // —— 柄段（直立窄条 + 基部微喇叭——柄束抱合读向；带限 [0, pf]：上界门外恒负——柄条不贯通叶片段）——
  float corPetoFlare = corPetoW * (1.0 + 0.35 * (1.0 - smoothstep(0.0, 0.08, corLvN)));
  float corPetoBand = 1.0 - smoothstep(corPf - 0.02, corPf + 0.02, corLvN); // 柄段带门（0.02 平滑 AA）
  float corPetoEdge = mix(-0.06, corPetoFlare - abs(corS), corPetoBand);
  // —— 叶片段（披针-匙形包络：基侧楔形弓升 ∥ 端带锥——min 双侧拼接）——
  float corBv = clamp((corLvN - corPf) / max(1.0 - corPf, 0.0001), 0.0, 1.0); // 叶片段局部（0 叶基 → 1 叶尖）
  float corLow = corBwf + (1.0 - corBwf) * smoothstep(0.0, corPk, corBv); // 基部楔形弓升（cuneate 渐狭）
  float corTaper = clamp((1.0 - corBv) / corAc, 0.0, 1.0); // 端带归一（bv ≤ 1−ac 恒 1 平直——近等宽主体段）
  float corUp = pow(corTaper, corAp); // 端带锥（渐尖凸加速 ∥ 钝圆 dome——两可域）
  float corWidth = corHwm * min(corLow, corUp); // 包络半宽（峰前位 = 弓升与锥的 min 交点域）
  float corEdge = max(corPetoEdge, corWidth - abs(corS)); // 柄叶联合（max——柄条上延贯通叶基中央）
  corLw = clamp(abs(corS) / max(corWidth, 0.0001), 0.0, 1.5); // 横向归一（0 中轴 → 1 叶缘）
  corLv = corBv; // 叶片段局部纵向
  corLh = corH1; // 逐卡 hash（变奏色层消费）
  return clamp(corEdge / 0.022 + 0.5, 0.0, 1.0); // 坡宽 0.022（窄幅中卡 AA——三档同步；全缘零缘载波）
}
`;

// ── 茎生叶 SDF（scapeCard 域专用——无柄线形缩小版；表面/深度共用）──────────────────

/**
 * 金鸡菊茎生叶覆盖率·无柄线形版（茎生叶卡 uv：u = 卡内横向空间坐标 [0,1]；
 * v = 茎生叶卡域 [3.0, 5.95] 归一 lv ∈ [0,1] 基 0 → 尖 1）：**无柄直配**（
 * FRPS「茎上部叶少数，无柄，线形或线状披针形」——sessile 零柄段域，vs fan
 * 叶柄叶两段；caulineLeafScale 0.40 缩小档归 3a 卡幅）+ **线形窄幅** hw
 * 0.36-0.42（线形-线状披针的窄幅读向）+ **峰位中前** pk 0.34-0.48（线形近
 * 等宽的弱峰）+ **宽基带** bwf 0.55-0.75（无柄抱茎基连续——vs fan 叶楔形
 * 基的反向）+ **端形两可域 population 共享**（与基生叶同门同指数——种级
 * 无茎生叶端形独立直句记档）。全缘 absence 沿承。坡宽 0.022。out 参三通道
 * 无条件覆写。**单一变体三档同体**。零 facVnoise（深度同源红线）。
 */
const COR_CAULINE_SDF = /* glsl */ `
float corCaulineAlpha(vec2 corUv, float corR, out float corLw, out float corLv, out float corLh) {
  corLw = 0.0; corLv = 0.5; corLh = 0.0; // 无条件覆写基线（X4000 口径）
  float corS = corUv.x - 0.5; // 卡内横向空间坐标（族规范）
  float corLn = (corUv.y - ${fmt(V_LEAF_SCAPE)}) * ${fmt(1 / SCAPE_CARD_SPAN)}; // 茎生叶卡域归一（scapeCard [3.0, 5.95] → lv 基 0 → 尖 1）
  float corLvN = clamp(corLn, 0.0, 1.0);
  // 逐卡变奏：线形窄幅 0.36–0.42 + 峰位中前 0.34–0.48 + 宽基带 0.55–0.75（无柄抱茎）+ 端形两可域共享门
  float corH1 = fract(corR * 8.53);
  float corHwm = 0.36 + 0.06 * fract(corH1 * 4.13); // 线形窄幅（「线形或线状披针形」）
  float corPk = 0.34 + 0.14 * fract(corH1 * 3.37); // 峰位中前（线形近等宽弱峰）
  float corBwf = 0.55 + 0.20 * fract(corH1 * 6.53); // 宽基带（无柄抱茎基连续——vs fan 叶楔形基反向）
  float corAc = 0.14 + 0.08 * fract(corH1 * 8.37); // 端带占比
  float corObtuseOn = step(0.5, fract(corH1 * 9.31)); // 端形两可域个体门（与基生叶 population 共享——种级无独立直句记档）
  float corAp = mix(1.45 + 0.50 * fract(corH1 * 5.29), 0.55 + 0.30 * fract(corH1 * 7.41), corObtuseOn); // 端形指数（两可域——同基生叶谱）
  float corLow = corBwf + (1.0 - corBwf) * smoothstep(0.0, corPk, corLvN);
  float corTaper = clamp((1.0 - corLvN) / corAc, 0.0, 1.0);
  float corUp = pow(corTaper, corAp);
  float corWidth = corHwm * min(corLow, corUp); // 线形包络半宽（无柄——零柄段域直配）
  float corEdge = corWidth - abs(corS);
  corLw = clamp(abs(corS) / max(corWidth, 0.0001), 0.0, 1.5);
  corLv = corLvN;
  corLh = corH1;
  return clamp(corEdge / 0.022 + 0.5, 0.0, 1.0); // 坡宽 0.022（小卡 AA——三档同步；全缘零缘载波）
}
`;

// ── 头状双域花卡 SDF（第十七式「头状双域卡」——表面 High 全形 / Mid·Low·深度 SIMPLE 共用族）──────

/**
 * 头状双域花卡覆盖率·High 全形（花卡 uv：**u = 卡内横向空间坐标 [0,1]（s =
 * u−0.5 卡心居中——014.1 族规范）∥ v = 花卡域归一卡心框 tv = (v−7.0)·
 * (1/2.95) − 0.5 ∈ [-0.5, 0.5]**——**miscanthus 归一域器官卡 DAG〔3a 冻结〕：
 * 零 s_c 锚零 Site 链零方案 A 重建**，花径 4-6cm 逐卡涌现由**卡宽** = 花径×
 * 1.30（coreopsisHeadCardWidthOf 单源）承载 ⇒ 归一头半径恒 0.38462 卡幅
 * （Rb 常量——SDF 全比率直读）；逐卡 hash 源 = **aLeafRand raw posHash**
 * 〔蕾-开门共源——misc 穗面卡同判：门 raw 直读 + h1 = fract(rand·6.89) 变奏
 * 共源弱相关记档〕）：三域复合单卡：
 * - **舌轮域**：cos8θ 八瓣场（整数瓣场第四消费者——**z⁸ = ((z²)²)² 三重平
 *   方链**免 atan；|z|⁸ = (r²)⁴ 显式界 + 朵心 0 除守卫）+ **cuneate pow 宽
 *   差**（半宽 = wMax·pow(rn, rayCuneateStrength 0.55 organ 单源)——**外宽
 *   于内**，vs hem 内宽于外反向端差分）+ **端部缺刻**（rayNotchStrength
 *   0.60 organ 单源 × 0.15 深度系数——瓣轴顶端楔缺 ≤ 9% Rb，顶端齿裂近帧
 *   识别点）+ 平展一轮零姿态偏置（舌片平面外倾 posHash 归 3a 卡朝向——SDF
 *   零重复旋转）；
 * - **盘心域**：discRatio 0.26 organ 单源径向界 + discBronze 色层 + **盘心
 *   点阵统计纹理 48 点**（discDotCount organ 单源 = 6 环 × 8 点/环交错相
 *   位——hyl sunflower 位阵方法的卡内子域适配；逐环 hash 相位散布；**色层
 *   位 corHDot 非 alpha 位**——影 pass 不吃点阵账族判例）；
 * - **总苞环背衬域**：8 齿绿环（phyllaryRingWidth 0.18 × 0.5 投影折减——
 *   budGreen 弱表达；外沿 8 齿相位偏 π/8 与舌轮错列——蕾态绿苞球的绿件
 *   承载）。
 * **蕾-开 posHash 阈值门不在本函数**（色层路由——卡形恒开态轮廓）。out 参
 * 五通道（var 双谱 / disc 盘域 / dot 点阵 / ring 环域 / rad 舌片径向进度）
 * 无条件覆写（X4000 口径）。零 facVnoise 零 atan（深度同源红线）。坡宽
 * 0.03（朵缘级——族花卡同档）。
 */
const COR_HEAD_ALPHA = /* glsl */ `
float corHeadAlpha(vec2 corHUv, float corR, out float corHVar, out float corHDisc, out float corHDot, out float corHRing, out float corHRad) {
  corHVar = 0.5; corHDisc = 0.0; corHDot = 0.5; corHRing = 0.0; corHRad = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float corHS = corHUv.x - 0.5; // 卡内横向空间坐标（014.1 族规范——归一域器官卡零 s_c 锚〔3a 冻结 misc DAG〕）
  float corHTv = (corHUv.y - ${fmt(HEAD_BASE)}) * ${fmt(1 / HEAD_SPAN)} - 0.5; // 花卡域归一卡心框（[7.0, 9.95] → [-0.5, 0.5] 卡心居中）
  float corH1 = fract(corR * 6.89); // 逐卡 hash（aLeafRand raw posHash——蕾-开门共源〔misc 穗面卡同判〕）
  corHVar = clamp(0.35 + (fract(corH1 * 4.13) - 0.5) * 0.70 + (fract(corH1 * 6.37) - 0.5) * 0.30, 0.0, 1.0); // 逐头深浅双谱
  float corHRb = ${fmt(COREOPSIS_HEAD_RB_NORM)}; // 归一头半径常量（0.5/1.3 = 0.38462——coreopsisHeadCardWidthOf 几何单源派生：花径 ×1.3 卡宽 ⇒ 头径逐卡涌现由卡宽承载，SDF 比率恒定）
  float corHRd = corHRb * ${fmt(COREOPSIS_DISC_RATIO)}; // 盘心半径（discRatio 0.26 organ 单源——盘径/头径占比 ⇒ 半径同比）
  float corHRingO = corHRd + corHRb * ${fmt(COREOPSIS_PHYLLARY_RING_WIDTH * 0.5)}; // 总苞环外沿（环宽 0.18 × 0.5 投影折减——可见环缘 ~9% Rb 弱表达）
  // —— cos8θ 八瓣场（整数瓣场第四消费者：z⁸ = ((z²)²)² 三重平方链——幂二链免 atan；|z|⁸ = (r²)⁴ 显式界 + 朵心 0 除守卫）——
  vec2 corFZ = vec2(corHS, corHTv);
  vec2 corFZ2 = vec2(corFZ.x * corFZ.x - corFZ.y * corFZ.y, 2.0 * corFZ.x * corFZ.y); // z²
  vec2 corFZ4 = vec2(corFZ2.x * corFZ2.x - corFZ2.y * corFZ2.y, 2.0 * corFZ2.x * corFZ2.y); // z⁴ = (z²)²
  vec2 corFZ8 = vec2(corFZ4.x * corFZ4.x - corFZ4.y * corFZ4.y, 2.0 * corFZ4.x * corFZ4.y); // z⁸ = (z⁴)²——正确链终点（瓣数 8 恒定）
  float corFR2 = max(dot(corFZ, corFZ), 0.000001);
  float corFR8 = pow(corFR2, 4.0); // |z|⁸ = (r²)⁴
  float corFC8 = clamp(corFZ8.x / corFR8, -1.0, 1.0); // cos8θ
  float corFS8 = clamp(corFZ8.y / corFR8, -1.0, 1.0); // sin8θ（总苞环齿/盘心点阵相位用）
  float corFPet = 0.5 + 0.5 * corFC8; // 八瓣波（峰 = 瓣心 / 谷 = 瓣间）
  float corFA = 1.0 - corFPet; // 瓣心距（0 瓣轴 → 1 瓣间中点）
  float corFD = length(corFZ); // 裸径向
  corHRad = clamp((corFD - corHRingO) / max(corHRb - corHRingO, 0.0001), 0.0, 1.0); // 舌片径向进度（环沿 0 → 瓣尖 1）
  // —— 舌轮域（cuneate pow 宽差外宽于内 + 端部缺刻微表达）——
  float corHWm = 0.52 + 0.08 * fract(corH1 * 6.17); // 瓣尖最大半宽（a 域——瓣间隙可见带）
  float corHPw = corHWm * pow(corHRad, ${fmt(COREOPSIS_RAY_CUNEATE_STRENGTH)}); // cuneate pow 宽差（organ 单源指数——外宽于内 vs hem 反向端差分）
  float corHNotch = ${fmt(COREOPSIS_RAY_NOTCH_STRENGTH)} * 0.15 * smoothstep(0.86, 0.98, corHRad) * (1.0 - smoothstep(0.0, 0.30, corFA)); // 端部缺刻（顶端齿裂——瓣轴顶端楔缺 ≤ 9% Rb 近帧识别点）
  float corHRTip = corHRb * (1.0 - corHNotch); // 瓣尖半径（缺刻调制）
  float corHRayE = min((corHPw - corFA) * corFD * 0.3927, corHRTip - corFD); // 角向弧长近似（0.3927 = π/8 半周期折算）∥ 径向界 min 联合
  // —— 总苞环背衬域（外沿 8 齿相位偏 π/8 与舌轮错列——cos(8θ+π/8) = 0.70711(cos8θ − sin8θ)）——
  float corFRTooth = 0.5 + 0.5 * clamp((corFC8 - corFS8) * 0.70711, -1.0, 1.0); // 8 齿波（phyllaryRingCount 8 organ 单源——同 8 重场错列相位）
  float corHRingOut = corHRingO * (0.86 + 0.14 * corFRTooth); // 环外沿（齿幅 14% 弱表达）
  float corHRingE = corHRingOut - corFD;
  // —— 盘心域（discRatio 界 + 点阵统计纹理色层）——
  float corHEdgeD = corHRd - corFD;
  float corHRn = corFD / max(corHRd, 0.0001); // 盘内归一半径
  float corHRingId = floor(corHRn * ${fmt(COREOPSIS_DISC_RING_COUNT)}); // 点阵环序（discDotCount/rayCount = 6 环单源派生）
  float corHRingF = fract(corHRn * ${fmt(COREOPSIS_DISC_RING_COUNT)}); // 环内径向相位
  float corHEv = corHRingId - 2.0 * floor(corHRingId * 0.5); // 奇偶环（0/1——交错相位 π/8 错列 sunflower 近邻）
  float corHDotJit = (fract(corH1 * (3.17 + corHRingId)) - 0.5) * 0.30; // 逐环 hash 相位散布（posHash 散布读向的确定性 hash 适配）
  float corHDotPhase = corHEv * 0.3927 + corHDotJit; // 环相位（奇偶 π/8 + 逐环散布）
  float corHDotW = corFC8 * cos(corHDotPhase) - corFS8 * sin(corHDotPhase); // cos(8θ + phase) 前向场（免 atan）
  float corHDotP = 0.5 + 0.5 * clamp(corHDotW, -1.0, 1.0); // 环相位八点波
  float corHDotR = 1.0 - smoothstep(0.18, 0.34, abs(corHRingF - 0.5)); // 点核径向（点径 ~0.6 环宽——1m 近帧 1.5-2px 可辨密度）
  corHDot = corHDotR * smoothstep(0.60, 0.85, corHDotP); // 6 环 × 8 点 = 48 点/头（discDotCount organ 单源；色层位非 alpha 位）
  corHDisc = 1.0 - smoothstep(corHRd * 0.90, corHRd * 1.04, corFD); // 盘域覆盖（色层路由/透射调制消费）
  corHRing = (1.0 - corHDisc) * (1.0 - smoothstep(corHRingOut * 0.94, corHRingOut * 1.02, corFD)); // 环域覆盖（绿件色层）
  // alpha = 三域 max 联合（舌轮 ∥ 盘心 ∥ 总苞环——色层不进 disc：族判例）
  float corHEdge = max(corHRayE, max(corHEdgeD, corHRingE));
  return clamp(corHEdge / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（朵缘级——族花卡同档）
}
`;

/**
 * 头状双域花卡覆盖率（Mid/Low 简版 + 深度三档同体）：alpha 核心 = **8 瓣粗
 * 轮剪影**（z⁸ 链保留 + 谷底 kf 0.34-0.42 粗瓣形 pow 0.80——点阵/缺刻/环齿
 * 随档去，**影 pass 不吃点阵账族判例**）+ 盘域 coarse 覆盖保留（透射/色路
 * 由消费）；色通道降为统计（var 双谱 + disc coarse + bud 门统计保留——
 * 金黄远读身份主承载〔色合成段消费〕；dot 哑值 0.5 均值化 / ring 恒 0）。
 * 坡宽 0.05（远读软）。
 */
const COR_HEAD_ALPHA_SIMPLE = /* glsl */ `
float corHeadAlpha(vec2 corHUv, float corR, out float corHVar, out float corHDisc, out float corHDot, out float corHRing, out float corHRad) {
  corHVar = 0.5; corHDisc = 0.0; corHDot = 0.5; corHRing = 0.0; corHRad = 0.0; // 中性（近景子域随档去）
  float corHS = corHUv.x - 0.5; // 卡内横向空间坐标（归一域器官卡零 s_c 锚）
  float corHTv = (corHUv.y - ${fmt(HEAD_BASE)}) * ${fmt(1 / HEAD_SPAN)} - 0.5; // 花卡域归一卡心框
  float corH1 = fract(corR * 6.89); // 逐卡 hash（aLeafRand raw posHash——蕾-开门共源）
  corHVar = clamp(0.35 + (fract(corH1 * 4.13) - 0.5) * 0.70 + (fract(corH1 * 6.37) - 0.5) * 0.30, 0.0, 1.0); // 双谱统计保留（远读金黄身份主承载）
  float corHRb = ${fmt(COREOPSIS_HEAD_RB_NORM)}; // 归一头半径常量（几何单源派生——与 High 同值）
  float corHRd = corHRb * ${fmt(COREOPSIS_DISC_RATIO)};
  // cos8θ 八瓣粗轮场（z⁸ 链保留——粗瓣形 pow 0.80；缺刻/点阵/环齿随档去）
  vec2 corFZ = vec2(corHS, corHTv);
  vec2 corFZ2 = vec2(corFZ.x * corFZ.x - corFZ.y * corFZ.y, 2.0 * corFZ.x * corFZ.y);
  vec2 corFZ4 = vec2(corFZ2.x * corFZ2.x - corFZ2.y * corFZ2.y, 2.0 * corFZ2.x * corFZ2.y);
  vec2 corFZ8 = vec2(corFZ4.x * corFZ4.x - corFZ4.y * corFZ4.y, 2.0 * corFZ4.x * corFZ4.y);
  float corFR2 = max(dot(corFZ, corFZ), 0.000001);
  float corFC8 = clamp(corFZ8.x / pow(corFR2, 4.0), -1.0, 1.0); // cos8θ（z⁸ 链——与 High 逐式同源）
  float corFPet = 0.5 + 0.5 * corFC8;
  float corFKf = 0.34 + 0.08 * fract(corH1 * 8.53); // 粗轮谷底（瓣间隙远读带）
  float corFD = length(corFZ);
  float corFRad = corHRb * (corFKf + (1.0 - corFKf) * pow(corFPet, 0.80)); // 8 瓣粗轮
  corHDisc = 1.0 - smoothstep(corHRd * 0.90, corHRd * 1.05, corFD); // 盘域 coarse（色路由/透射消费）
  corHRad = clamp((corFD - corHRd) / max(corHRb - corHRd, 0.0001), 0.0, 1.0);
  float corHEdge = corFRad - corFD;
  return clamp(corHEdge / 0.05 + 0.5, 0.0, 1.0); // 坡宽 0.05（远读软——影 pass 统计剪影）
}
`;

/**
 * 深度 alpha 四路域路由 + 实心守卫（冠卡影深度材质）：**v < 3.0 披针-匙形
 * 长柄叶 SDF〔fan 域〕/ [3.0, 6.0) 茎生叶 SDF〔无柄线形〕/ [6.0, 7.0) 葶管
 * 实心〔守卫赋值 1.0〕/ v ≥ 7.0 花卡 SIMPLE alpha〔花卡域〕**（域守卫 + rand
 * 守卫双保险——叶/茎生叶/花卡域 rand 判零 = 管组 aLeafRand 恒 0 实心守卫
 * 〔platanus 恒等 attribute 先例〕；**无 abs 守卫位**——本资产全 rand 无符
 * 号〔花卡 rand = posHash raw ∈ [0,1) 非 hosta s_c signed——蕾-开门 raw 直
 * 读位〕）。**不随 preset 分叉**（两卡共享深度链——foliage 几何下茎生叶/
 * 花卡域分支 = 无害死码）。单返回形态 + 声明处初始化（T021.8 X4000 修复口
 * 径——初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。域序
 * 结构性锁定（tube = emitBarkDomainTube 原生 [6.0,6.97] ⇒ 花卡恒后置）。
 */
const COR_DEPTH_ALPHA = /* glsl */ `
float corDepthAlpha(vec2 corUv, float corRand) {
  float corD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；未匹配域 → 守卫方向实心）
  if (corUv.y < ${fmt(V_LEAF_SCAPE)}) {
    float corDLw = 0.0; float corDLv = 0.5; float corDLh = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    corD = mix(1.0, corLeafAlpha(vec2(corUv.x, corUv.y), corRand, corDLw, corDLv, corDLh), step(0.0001, corRand)); // fan 叶卡披针-匙形裁切（域 + rand 双守卫）
  } else if (corUv.y < ${fmt(TUBE_BASE)}) {
    float corCLw = 0.0; float corCLv = 0.5; float corCLh = 0.0; // 哑元 out 参
    corD = mix(1.0, corCaulineAlpha(vec2(corUv.x, corUv.y), corRand, corCLw, corCLv, corCLh), step(0.0001, corRand)); // 茎生叶卡无柄线形裁切（域 + rand 双守卫）
  } else if (corUv.y < ${fmt(HEAD_BASE)}) {
    corD = 1.0; // 葶管实心（光滑圆截面细茎无裁切——emitBarkDomainTube 皮域原生实心〔D49 #4〕）
  } else {
    float corDVar = 0.5; float corDDisc = 0.0; float corDDot = 0.5; float corDRing = 0.0; float corDRad = 0.0; // 哑元 out 参（色通道哑元——影 pass 不吃点阵账）
    corD = mix(1.0, corHeadAlpha(vec2(corUv.x, corUv.y), corRand, corDVar, corDDisc, corDDot, corDRing, corDRad), step(0.0001, corRand)); // 花卡 SIMPLE 裁切（三档同体坡宽 0.05 远读软；花卡 rand = posHash raw 派生非零——归一域器官卡零重建链）
  }
  return corD;
}
`;

// ── 叶域体（fan 叶卡骨架）────────────────────────────────────────────────────────

/** fan 叶卡头（<map_fragment> 后注入；u = 卡内横向坐标 / v 域原始坐标——冻结 uv 契约消费） */
const corLeafHead = (baseColor: string): string => /* glsl */ `
// coreopsis:leaf —— 披针-匙形长柄叶 SDF 裁切 + 基色（柄叶两段卡内两域——hosta 同构第二消费；卡内横向坐标〔卡心居中〕+ v 域原始坐标——冻结 uv 契约消费；逐卡 hash 源 = vLeafRand〔corLh 域〕）
float corLw; float corLv; float corLh;
float corAlpha = corLeafAlpha(vUv, vLeafRand, corLw, corLv, corLh);
diffuseColor.a = corAlpha;
corCardAlpha = corAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${baseColor}; // 基色（绝对赋值；fan 叶 = leaf 第九绿中绿均衡端——色锚单源）
`;

/** 逐卡变奏（SDF 逐卡 hash 域〔fan = corLh / 茎生叶 = corCLh——参数化注入〕
 *  ——hue 中心阻尼式 ∥ luma 单边式：**色相两端钳绿轴·中绿域禁黄绿外推**
 *  （冷端 (0.98, 1.00, 1.04) ↔ 暖端 (1.01, 1.00, 0.98)——基色 R−B = +24 微
 *  暖尾的暖端 R 抬升 ≤ +3%〔族内最黄尾已归 hosta/iris 的收窄档——misc 同值
 *  钳〕）+ 明度 ±5%〔中亮中绿域窄摆幅——luma ≈128 端〕） */
const corLeafVarOf = (h: string): string => /* glsl */ `
float corHueT = 0.5 + (fract(${h} * 5.317 + 0.37) - 0.5);
vec3 corHue = mix(vec3(0.98, 1.00, 1.04), vec3(1.01, 1.00, 0.98), corHueT);
float corLuma = 0.95 + 0.10 * fract(${h} * 7.113 + 0.19);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.083m
 *  ≈ 丛幅 1/6〔0.48m 丛径档——hosta ×9.0/0.52 同比换算〕；采样偏移与先例去相关） */
const COR_LEAF_CLUMP = /* glsl */ `
corClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.53, vTreePos.y * 1.9 - vTreePos.z * 0.47) * 12.0 + vec2(103.7, 47.3));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 ≈0.06m 工程占位锚
 *  〔0.55m 锚等比 0.11——fan 基盘密生带；hosta 0.065/0.59 同比〕；带宽
 *  0.20 ≈ 叶丛主体带 0.05-0.25m〔叶层上沿 0.35-0.43×h 折减〕；3c 实测同步
 *  轮回调位） */
const COR_CANOPY_SHADE = /* glsl */ `
float corShade = clamp((vTreePos.y - 0.06) / 0.20, 0.0, 1.0); // 丛冠基 ≈0.06m 工程占位（0.55m 锚等比——3c 未出实测占位保留，同步轮回调位见模块头）
`;

/** fan 叶 High：合成（叶团乘子；**两面近同色 absence**——志书无背面色句
 *  hyl 同判：零 gl_FrontFacing 色差 tint 零背面糙度差〔全 canopy 域零正背
 *  面语义，测试锁〕；**零脉载波 absence**——志书面缺位） */
const COR_LEAF_MUL_HIGH = /* glsl */ `
vec3 corMul = corHue * corLuma * (0.78 + 0.22 * corShade) * (0.94 + 0.10 * corClumpR); // shade 地板 0.78（沿先例宏距暗叶可读性口径）
diffuseColor.rgb *= corMul;
`;

/** fan 叶 Mid/Low：合成（去叶团——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const COR_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 corMul = corHue * corLuma * (0.78 + 0.22 * corShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= corMul;
`;

/** fan 叶域体组装（基色 = leaf 第九绿中绿均衡端；档位差在色层段） */
const fanLeafBody = (level: ProceduralLevel): string =>
  level === 'high'
    ? corLeafHead(v3(leafLinear)) + corLeafVarOf('corLh') + COR_LEAF_CLUMP + COR_CANOPY_SHADE + COR_LEAF_MUL_HIGH
    : corLeafHead(v3(leafLinear)) + corLeafVarOf('corLh') + COR_CANOPY_SHADE + COR_LEAF_MUL_SIMPLE;

/** 茎生叶卡合成（变奏 + shade——无柄线形缩小版：sessile 直配零柄段域；三档
 *  同体；零 High-only 色层〔小卡近景子域不设〕） */
const caulineCardBody = (): string => /* glsl */ `
// coreopsis:cauline —— 无柄线形茎生叶 SDF 裁切 + 基色（sessile 直配零柄段域——FRPS「茎上部叶少数，无柄，线形或线状披针形」；u = 卡内横向坐标 + v 域原始坐标）
float corCLw; float corCLv; float corCLh;
float corCAlpha = corCaulineAlpha(vUv, vLeafRand, corCLw, corCLv, corCLh);
diffuseColor.a = corCAlpha;
corCardAlpha = corCAlpha;
diffuseColor.rgb = ${v3(leafLinear)}; // 叶绿基色（绝对赋值——与 fan 叶同源 leaf 锚；茎生叶 = 基生叶同组织色）
${corLeafVarOf('corCLh')}float corCShade = clamp((vTreePos.y - 0.06) / 0.20, 0.0, 1.0); // 丛内自遮蔽（与 fan 叶同带——0.55m 锚等比占位）
vec3 corCMul = corHue * corLuma * (0.80 + 0.20 * corCShade); // 茎生叶变奏 + shade（弱表达位）
diffuseColor.rgb *= corCMul;
`;

// ── 花卡域体（default 卡专属段）────────────────────────────────────────────────

/** 花卡域头（alpha 调用——归一域器官卡直读：corR = aLeafRand raw posHash
 *  〔蕾-开门共源——misc 穗面卡同判〕；三档同体头——档差在 corHeadAlpha
 *  变体。**命名收口记档（恢复轮）**：前会话改写遗留悬空名 COR_HEAD_SITE
 *  已删除——3a 冻结归一域器官卡零 Site 链零方案 A 重建，本块即花卡域头
 *  唯一定义（vs 旧架构 vCardNrm 重建链的死引用已随架构收口清除）） */
const COR_HEAD_HEAD = /* glsl */ `
// coreopsis:head —— 头状双域花卡 SDF 裁切（第十七式：舌轮 cos8θ 八瓣场 + 盘心点阵 + 总苞环背衬；归一域器官卡直读〔3a 冻结 misc DAG——零 s_c 锚零 Site 链零方案 A 重建，花径涌现由几何卡宽 coreopsisHeadCardWidthOf 承载〕）——花卡域，冻结 v 契约消费；u = 卡内横向 0-1 空间坐标
float corHVar; float corHDisc; float corHDot; float corHRing; float corHRad;
float corHAlpha = corHeadAlpha(vUv, vLeafRand, corHVar, corHDisc, corHDot, corHRing, corHRad);
diffuseColor.a = corHAlpha;
corCardAlpha = corHAlpha; // 跨 include 域变量（透光消费）
corBudOn = step(vLeafRand, ${fmt(COREOPSIS_BUD_FRACTION)}); // 蕾-开 posHash 人口门（**raw aLeafRand 直读**——budFraction organ 单源；hyl hyBudOn 同式逐字承接；色层路由非几何二态——SDF 零 rand 输入卡形恒开态轮廓；3a 蕾-开人口账同式对账〔card.rand < 0.25 ⇒ 蕾态〕）
corHDiscT = corHDisc; // 盘域透传（透射盘心低透调制消费）
`;

/** 花卡域色合成·High（**金黄舌轮 + 深金盘心双色 + 总苞绿环 + 蕾态绿苞主导**
 *  ——色锚常量 = COREOPSIS_PRESET_COLOR_ANCHORS 单源直进 GLSL 绝对赋值
 *  〔profile 上游〕；舌片径向层次〔基部深金 → 端部明金〕+ 盘心点阵深浅统
 *  计 + 环绿件弱表达 + 蕾-开色层路由〔蕾态 budGreen 主导——色读向非几何
 *  球〕） */
const COR_HEAD_COLOR = /* glsl */ `
// coreopsis:head-color —— 金黄舌轮 + 深金盘心双色 + 总苞绿环 + 蕾态绿苞主导（色锚单源直进绝对赋值；014.10R warm 修不适用占位——高饱和黄端结构性免疫，零 warm 层）
vec3 corRayC = ${v3(flowerGoldLinear)} * (0.88 + 0.20 * corHVar); // 舌轮金黄 + 逐头深浅双谱
corRayC *= mix(vec3(0.86, 0.82, 0.74), vec3(1.0), smoothstep(0.0, 0.55, corHRad)); // 舌片径向层次（基部深金 → 端部明金——cuneate 宽差的受光读向）
vec3 corDiscC = ${v3(discBronzeLinear)} * (0.86 + 0.24 * corHDot); // 盘心深金-青铜 + 点阵深浅统计（48 点统计纹理）
vec3 corHC = mix(corRayC, corDiscC, corHDisc); // 盘心域路由
corHC = mix(corHC, ${v3(budGreenLinear)} * (0.88 + 0.12 * corHVar), corHRing * 0.85); // 总苞环绿件弱表达（8 齿绿环——蕾态绿苞球的绿件承载）
corHC = mix(corHC, ${v3(budGreenLinear)} * (0.92 + 0.16 * corHVar), corBudOn * 0.88); // 蕾态绿苞主导（posHash < 0.25 人口——色层路由非几何二态；远读绿苞球色读向）
diffuseColor.rgb = corHC;
`;

/** 花卡域色合成·Mid/Low 简版（金黄远读主承载 + 盘心深端 + 蕾-开统计保留；
 *  点阵/环齿/径向层次近景子域随档去〔族判例〕） */
const COR_HEAD_COLOR_SIMPLE = /* glsl */ `
vec3 corHC = mix(${v3(flowerGoldLinear)} * (0.90 + 0.14 * corHVar), ${v3(discBronzeLinear)}, corHDisc); // 金黄远读主承载 + 盘心深端（coarse 盘域路由）
corHC = mix(corHC, ${v3(budGreenLinear)} * (0.92 + 0.16 * corHVar), corBudOn * 0.88); // 蕾-开统计保留（远读绿苞人口）
diffuseColor.rgb = corHC;
`;

/** 背光透射·default（<opaque_fragment> 前注入 outgoingLight）。**花卡域
 *  0.23 舌片薄平中透**（briefing 0.20-0.26 候选带中值——薄平展舌片逆光暖
 *  金透〔hyl 花瓣 0.16 与 zeph 叶 0.26 之间的舌片薄组织带〕；**盘心实心
 *  低透 0.10**〔corHDiscT 盘域调制〕∥ **蕾态绿苞实心低透 0.10**〔corBudOn
 *  调制——绿苞球实心读向〕）+ 暖金透光色 ∥ **叶域 0.26 草叶中透**（briefing
 *  0.24-0.28 候选带中值——fan + 茎生叶同叶组织；zeph 0.26 同值带；中绿透
 *  光色）。**茎管 0.12 低透归 scape 材质独立注入**（透射三域的管域——
 *  hyl 0.20 / misc 0.12 后第三例）。 */
const COR_TRANSLUCENCY_DEFAULT = /* glsl */ `
// coreopsis:canopy —— 背光透射（域分档 v 路由：花卡域 0.23 舌片中透〔盘心/蕾态实心 0.10 调制〕/ 叶域〔fan+茎生〕0.26 草叶中透；茎管 0.12 归 scape 材质）
#if NUM_DIR_LIGHTS > 0
  float corBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float corTransVar = 0.55 + 0.45 * fract(vLeafRand * 9.713 + 0.63); // 逐卡透光强度变奏（main 顶层声明：跨 include 域可见）
  if (vUv.y >= ${fmt(HEAD_BASE)}) {
    outgoingLight += vec3(1.00, 0.90, 0.44) * directionalLights[0].color * pow(corBackF, 3.0) * corTransVar * corCardAlpha * mix(mix(0.23, 0.10, corHDiscT), 0.10, corBudOn); // 花卡域舌片薄平中透（暖金透光色；盘心实心低透 + 蕾态绿苞实心低透双调制）
  } else {
    outgoingLight += vec3(0.62, 0.88, 0.30) * directionalLights[0].color * pow(corBackF, 3.0) * corTransVar * corCardAlpha * 0.26; // 叶域草叶中透（中绿透光色——fan + 茎生叶同叶组织）
  }
#endif
`;

/** foliage 版透射（叶域 only——花卡/茎生叶域分支不编译；canopy 单式取叶域 0.26——3c 转录源） */
const COR_TRANSLUCENCY_FOLIAGE = /* glsl */ `
// coreopsis:canopy:foliage —— 背光透射（叶域 only——foliage 卡零葶系统）
#if NUM_DIR_LIGHTS > 0
  float corBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float corTransVar = 0.55 + 0.45 * fract(vLeafRand * 9.713 + 0.63);
  outgoingLight += vec3(0.62, 0.88, 0.30) * directionalLights[0].color * pow(corBackF, 3.0) * corTransVar * corCardAlpha * 0.26;
#endif
`;

// ── 花卡域 alphatest fwidth 距离侵蚀补偿（014.10R 观花族公共修强制消费——default canopy 专属）────

/**
 * alphatest_fragment 花卡域补偿替换块（A2C 分支域限定改写——**hosta 实现
 * 逐字结构〔域门常量改本资产花卡域 vBase = 7.0 冻结值派生〕**，观花族公共
 * 修消费第十一资产）：three r0.186 原式 `smoothstep(alphaTest, alphaTest +
 * fwidth(α), α)` 的窗以 0.5 为下阈、随 fwidth 上展——花头 @中距物理亚像素
 * 时 quad 级 w = fwidth(α) ⇒ 平区 α=1 覆盖率被压低 = 天空幽灵（gardenia
 * Step 2 读数同型——朵级真比例第十一资产沿链强制消费〔profile 裁定 5〕）。
 * 补偿 = **对称窗 + 窗宽钳 1**（平区恒满覆盖 / 边缘恒半覆盖 = AA 判定中心
 * = 硬阈中心 = 影 pass 中心——Color/Depth 裁切语义一致 / AA 带屏宽 ≤1px）。
 * 非花卡域（vUv.y < 7.0——fan/茎生叶卡）保持 r0.186 原式逐位。fwidth 在顶
 * 层均匀控制流求值（域路由 step 非 if）；`#else` 硬阈分支与原 chunk 逐句
 * 一致。注入方式 = **applyTreeFadeDither 之后的第三层 hook 包装**（fade
 * append-only 先行保留 include 行，本层随后替换——顺序结构性）。default
 * 三档专属。缓存键追加 '+fat'。
 */
const COR_ALPHATEST_HEAD_COMP = /* glsl */ `
#ifdef USE_ALPHATEST
  #ifdef ALPHA_TO_COVERAGE
    float corFwRaw = fwidth(diffuseColor.a);
    float corFwAA = min(corFwRaw, 1.0); // 窗宽钳 1（AA 带屏宽 ≤1px 的物理上界）
    diffuseColor.a = mix(
      smoothstep(alphaTest, alphaTest + corFwRaw, diffuseColor.a), // 非花卡域：r0.186 原式逐位（花卡域起点以下——叶卡 AA 零影响）
      smoothstep(alphaTest - 0.5 * corFwAA, alphaTest + 0.5 * corFwAA, diffuseColor.a), // 花卡域：对称窗（花卡域起点以上——平区恒满覆盖 + 边缘恒半覆盖）
      step(${fmt(HEAD_BASE)}, vUv.y)); // 冻结 v 契约域路由（非 if——fwidth 顶层均匀控制流）
    if (diffuseColor.a == 0.0) discard;
  #else
    if (diffuseColor.a < alphaTest) discard;
  #endif
#endif
`;

/** 花卡域补偿缓存键后缀（014.10R 观花族公共修——program 内容变化即键变） */
const COR_ALPHATEST_COMP_KEY = '+fat';

// ── 葶管（实心组）配方主体（<map_fragment> 后注入）──────────────────────────────

/** 葶管域：平滑低纹理微变 ±4%（High/Mid 共用——**皮语言组不设**的材质侧
 *  落位：葶面即材质色〔"Smooth round green stems" NCS 直句〕；**节弱表达
 *  记档 = 节间纹理 absence**〔细葶节远读不可辨——零节环零节间载波，测试
 *  锁〕；零沟脊/零皮孔/零毛被〔光滑圆绿细茎近景光滑端〕；Low 保留面的唯一
 *  采样） */
const COR_STEM_TONE = /* glsl */ `
float corTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(71.3, 55.9)); // 平滑低纹理微变 ±4%（葶面光滑——零节环零节间载波〔节弱表达 absence 记档〕；偏移盐与先例去相关）
`;

/** High：合成（平滑微变 + 基部微暗——0.05-0.23m 近丛带 = 0.55m 锚等比
 *  〔hosta 0.05-0.25/0.59 同比〕低调弱档） */
const COR_STEM_MUL = /* glsl */ `
vec3 corStemMul = vec3(0.96 + 0.08 * corTone); // 平滑微变
corStemMul *= mix(vec3(1.0), vec3(0.90, 0.91, 0.90), (1.0 - smoothstep(0.05, 0.23, vTreePos.y)) * 0.35); // 基部微暗（0.05–0.23m 近丛带——0.55m 锚等比，低调弱档）
diffuseColor.rgb *= corStemMul;
`;

/** Mid：合成（平滑微变——基部微暗随档去） */
const COR_STEM_MUL_MID = /* glsl */ `
vec3 corStemMul = vec3(0.96 + 0.08 * corTone);
diffuseColor.rgb *= corStemMul;
`;

/** Low：合成（色调均值化，零噪声采样） */
const COR_STEM_MUL_LOW = /* glsl */ `
diffuseColor.rgb *= vec3(1.0); // 色调均值化（±4% 微变远距不可辨；葶绿单色 = 高出竖线剪影项）
`;

/**
 * 葶管透射（**scape 材质透射注入第三例——hyl 0.20 / misc 0.12 后**；
 * <opaque_fragment> 前注入；High/Mid 专属，Low 去透光）：细葶实心低透
 * **0.12**（briefing 0.10-0.14 候选带中值——Ø 1.8-3.1mm 实心细葶长光程端
 * 〔misc 0.12 同判〕；微绿透光色；uv 域变奏——管组 aLeafRand ≡ 0 契约
 * 不用 attribute 相位）。
 */
const COR_STEM_TRANSLUCENCY = /* glsl */ `
// coreopsis:stem —— 葶管背光透射（细葶实心低透 0.12——透射三域管域；uv 域变奏）
#if NUM_DIR_LIGHTS > 0
  float corBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float corTransVar = 0.55 + 0.45 * fract(vUv.y * 3.17 + 0.41); // 沿管长透光变奏（管组 aLeafRand 恒 0 契约——uv 域 hash）
  outgoingLight += vec3(0.56, 0.84, 0.40) * directionalLights[0].color * pow(corBackF, 3.0) * corTransVar * 0.12;
#endif
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（三卡域 v 路由——fan 披针-匙形长柄叶卡〔柄叶两段〕∥ 茎生叶卡
 * 〔无柄线形缩小版〕∥ 头状双域花卡〔第十七式〕）。preset 双路由（冻结接
 * 口）：缺省/'default'/未知 id = default **盛花金黄身份卡**（观花资产卡序
 * 反转跨族第十五例·herb 第八例——散布恒 default 即盛花〔夏花主窗 5-7 月
 * 盛花单帧态承诺〕；**三卡域全配方**：fan 叶卡〔与 foliage 逐字同源——叶
 * 色两卡同源〕+ 茎生叶卡〔无柄线形〕+ 花卡〔cos8θ 舌轮 + cuneate 宽差 +
 * 端部缺刻 + 盘心点阵 + 总苞环 + 蕾-开门〕）；'foliage' = 纯叶丛营养态
 * （**fan 叶域 only 配方——葶系统全链路由结构性关闭由几何保证〔scape
 * ClosesAtAlt 标准型：茎生叶卡/花卡/葶管面恒 0〕，材质键控兜底**；落叶
 * 宿根——foliage 卡非全年有效〔冬枯相 Constraints 记档沿 profile〕）。
 * level 分档（缺省 'high'）：Mid = 花卡域 SIMPLE + 去叶团（**透射 High/
 * Mid 保留**——逆光舌片/草叶中距读向）；Low = 花卡域 SIMPLE + 去透射，
 * 片元零噪声。**叶 SDF 单变体三档同体**（全缘 absence ⇒ 无 alpha 档差位
 * ——档差全在色层）。风动三档两卡同源不动（快颤经 uv.y 域阈值 3.0/7.0 卡
 * 种路由——fan 中端档）。底参：default 基色 COREOPSIS_FLOWER_GOLD_COLOR
 * 金黄（default 主读向金黄花冠身份——记账位，GLSL 域内绝对赋值）/ foliage
 * COREOPSIS_LEAF_CARD_COLOR 第九绿 / m 0 / r **0.46 光滑微泽**（无毛-
 * 疏被硬毛普通草叶微泽档——族谱 misc 0.48 粉霜哑与 hyl 0.42 蜡被之间的
 * 普通草叶端；花卡域 0.55 舌片薄平微哑经 roughnessmap 注入覆写）/
 * DoubleSide（卡面双面可见——**两面近同色零正背面语义**：双侧同色同糙度）/
 * alphaTest 0.5 + alphaToCoverage（SDF 裁切）。构造色为记账位（GLSL 域内
 * 绝对赋值）。
 */
export function createCoreopsisCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: CoreopsisMaterialPresetId = preset === 'foliage' ? 'foliage' : 'default';
  const isDefault = presetId === 'default';
  const material = new THREE.MeshStandardMaterial({
    color: isDefault ? COREOPSIS_FLOWER_GOLD_COLOR : COREOPSIS_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = profile 单源）
    metalness: 0,
    roughness: 0.46, // 光滑微泽（无毛-疏被硬毛普通草叶——vs 葶管 0.52 光滑微泽的器官光泽差分位）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const headAlpha = level === 'high' ? COR_HEAD_ALPHA : COR_HEAD_ALPHA_SIMPLE; // 头状双域全形（cos8θ 舌轮 + 点阵 + 缺刻 + 环齿）只在近景 High（SIMPLE 8 瓣粗轮三档同体含深度）
  const headColor = level === 'high' ? COR_HEAD_COLOR : COR_HEAD_COLOR_SIMPLE; // 蕾-开统计 + 金黄远读主承载（Mid/Low）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl·roughness 消费——块外声明防作用域遮蔽）；
  // corBudOn/corHDiscT 仅 default（蕾-开门 + 盘域透射调制——花卡域分支赋值 / opaque_fragment 后消费；
  // foliage 无花卡域分支零消费零声明 = 程序零花卡域痕迹）
  const domainVars = isDefault
    ? 'float corCardAlpha = 1.0; float corClumpR = 0.5; float corBudOn = 0.0; float corHDiscT = 0.0; // 透光 alpha / 叶团 / 蕾-开门（posHash raw） / 盘域透射调制\n'
    : 'float corCardAlpha = 1.0; float corClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isDefault
    ? /* glsl */ `
// coreopsis:canopy —— 三卡域 v 路由（fan 披针-匙形长柄叶卡 ∥ 茎生叶卡〔无柄线形〕∥ 头状双域花卡〔第十七式〕——阈值 ${fmt(V_LEAF_SCAPE)}/${fmt(HEAD_BASE)} 冻结 v 契约派生；盛花金黄身份卡全链；全卡种 uv 契约统一：u = 卡内横向 0-1 空间坐标〔3a emitCardSpatial uPhase=false——花卡 = 整头器官大卡零 s_c 锚，归一域器官卡 DAG〕）
${domainVars}if (vUv.y >= ${fmt(HEAD_BASE)}) {
${COR_HEAD_HEAD}${headColor}
} else if (vUv.y >= ${fmt(V_LEAF_SCAPE)}) {
${caulineCardBody()}
} else {
${fanLeafBody(level)}
}`
    : /* glsl */ `
// coreopsis:canopy:foliage —— fan 叶域 only（纯叶丛营养态——葶系统全链结构性关闭由几何保证〔scapeClosesAtAlt 标准型〕，v ≥ ${fmt(V_LEAF_SCAPE)} 分支不编译 = 材质键控兜底；fan 叶域 GLSL 与 default 逐字同源——叶色两卡同源冻结；u = 卡内横向坐标〔族级契约〕）
${domainVars}${fanLeafBody(level)}`;
  // 光滑微泽糙度（叶域 High 含叶团 ±；**两面糙度差 absence**——两面近同色：双侧同值；花卡域 0.55 薄平微哑覆写）
  const leafRoughHigh = 'clamp(0.46 + (corClumpR - 0.5) * 0.04, 0.05, 1.0)';
  const leafRoughSimple = '0.46';
  const leafRough = level === 'high' ? leafRoughHigh : leafRoughSimple;
  const roughness = isDefault
    ? `if (vUv.y >= ${fmt(HEAD_BASE)}) {
  roughnessFactor = 0.55; // 舌片薄平微哑（4-6cm 平展薄舌片——非蜡质微哑端）
} else {
  roughnessFactor = ${leafRough}; // 叶域〔fan+茎生同叶组织〕：${level === 'high' ? '叶团糙度 ± ' : ''}光滑微泽 0.46
}`
    : `roughnessFactor = ${leafRough}; // 叶域：${level === 'high' ? '叶团糙度 ± ' : ''}光滑微泽 0.46（foliage）`;
  const transl = isDefault ? COR_TRANSLUCENCY_DEFAULT : COR_TRANSLUCENCY_FOLIAGE;
  // 顶点/片元声明段预拼装（isDefault 分支——茎生叶/花卡域 SDF 函数不进 foliage 程序〔键控兜底〕；归一域器官卡零重建链 ⇒ 零 vCardNrm 死 varying〔3a 冻结 misc DAG——恢复轮清除〕）
  const headFuncs = isDefault ? `${COR_CAULINE_SDF}\n${headAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${COR_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽消费面（风前 position——图案不随风游走）
`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${COR_WIND}
`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
${FACILITY_GLSL_NOISE}
${COR_LEAF_SDF}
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
  material.customProgramCacheKey = () => `coreopsis:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  if (isDefault) {
    // 014.10R 观花族公共修强制消费：花卡域 A2C fwidth 距离侵蚀补偿（第三层
    // hook——fade append-only 先行保留 include 行，本层随后替换为
    // COR_ALPHATEST_HEAD_COMP；default 三档全注入〔Mid/Low 花卡域 SIMPLE 同
    // 0.05 坡宽同侵蚀——hosta/hyl 同判〕；朵级真比例第十一资产沿链〔profile
    // 裁定 5〕）
    const fadeHook = material.onBeforeCompile;
    const fadeKeyFn = material.customProgramCacheKey as () => string;
    const fadeBaseKey = fadeKeyFn.call(material); // coreopsis:canopy[:level][:preset]+dither
    material.onBeforeCompile = (shader, renderer) => {
      fadeHook.call(material, shader, renderer); // fade 注入先行（append-only——本层替换目标因此存在）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <alphatest_fragment>',
        COR_ALPHATEST_HEAD_COMP,
      );
    };
    material.customProgramCacheKey = () => `${fadeBaseKey}${COR_ALPHATEST_COMP_KEY}`;
    // 014.10R 白短波吸收修（warm 层）**不适用占位记档**——高饱和黄端结构性
    // 免疫（iris/hem 先例沿承）：flowerGold/discBronze 均深负暖端（b−r
    // −228/−140）非弱染色近白端 ⇒ 零 warm 注入零 '+warm' 键（测试锁
    // absence）；3c/4 活体确认——若翻冷证伪归 D30 校准轮改写（misc 时序）
  }
  return material;
}

/**
 * 葶管材质（实心组——**葶广义化承体：细葶 = 花头高出层承体**）：**皮语言组
 * 不设**的材质侧落位（器官账目判定——草本无皮；iris/hem/oph/hosta/zeph/
 * hyl/misc 同判第七例）。stem 0x4f8a3c 光滑绿细茎（"Smooth round green
 * stems" NCS [4] 直句 + FRPS 直立绿茎——**无枝龄门控**〔当季单轴无老化段〕
 * + **节弱表达记档 = 节间纹理 absence**〔细葶节远读不可辨——零节环零节间
 * 载波，测试锁〕+ 零沟脊/零皮孔/零毛被〔光滑圆绿细茎近景光滑端〕）+ 平滑
 * 微变 ±4% + 基部微暗（High 低调弱档 0.05-0.23m 带——0.55m 锚等比）+
 * **葶管透射 0.12 低透**（细葶实心长光程端——scape 材质透射注入第三例
 * 〔hyl 0.20 / misc 0.12 后〕；High/Mid；Low 去透光）。level 分档（缺省
 * 'high'）：Mid 去基部微暗；Low 色调均值化零噪声采样。风动 = 整丛缓摆与卡
 * 同公式同相位（aBend 恒 0 快颤层天然不作用——**细葶弹性摆动由整丛缓摆 h²
 * 顶权承载**〔葶顶 0.78-0.95×h 顶权高位——花头摇曳档共构〕）。**不随
 * preset（无 preset 参——default 单卡消费位：scapeClosesAtAlt 标准型
 * foliage 管面恒 0，foliage 几何下葶管组不存在 = 材质无害多余件，hem/misc
 * 先例同判）**；FrontSide 闭合实体（无裁切无 alphaTest）。底参：stem 绿
 * （记账位——GLSL 域内绝对赋色；profile 单源）/ m 0 / r **0.52 光滑微泽**
 * （光滑圆绿细茎微泽端——vs 叶 0.46 的器官光泽差分位）。
 */
export function createCoreopsisScapeMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: COREOPSIS_STEM_COLOR, // 细葶绿（记账位——GLSL 域内绝对赋色；profile 单源）
    metalness: 0,
    roughness: 0.52, // 光滑微泽（光滑圆绿细茎——vs 叶 0.46 的光泽差分位）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 微变域/透射变奏域 = 葶管自身 uv（几何侧 unwrap）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const stemBody = level === 'low'
    ? COR_STEM_MUL_LOW // Low：零噪声采样（色调均值化）+ 去透光
    : level === 'mid'
      ? COR_STEM_TONE + COR_STEM_MUL_MID
      : COR_STEM_TONE + COR_STEM_MUL;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${COR_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${COR_WIND}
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
diffuseColor.rgb = ${v3(stemLinear)}; // 细葶绿基（绝对赋值——光滑单色；色锚单源）
${stemBody}`,
    );
    if (level !== 'low') { // Low 去透光；High/Mid 葶管透射（第三例注入）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${COR_STEM_TRANSLUCENCY}
#include <opaque_fragment>`,
      );
    }
  };
  material.customProgramCacheKey = () => `coreopsis:scape${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：corDepthAlpha 四路域路由
 * （**v < 3.0 披针-匙形长柄叶 SDF〔fan 域〕/ [3.0, 6.0) 茎生叶 SDF〔无柄
 * 线形〕/ [6.0, 7.0) 葶管实心 / v ≥ 7.0 花卡 SIMPLE alpha〔花卡域〕**——域
 * + rand 双守卫；**无 abs 守卫位**——全 rand 无符号〔花卡 rand = posHash
 * raw 非 hosta s_c signed〕）+ alphaTest 0.5。**深度片元不挂噪声库**——
 * SDF 字符串零 facVnoise 引入（保护性约束）。深度片元只读 vUv + vLeafRand
 * （**归一域器官卡零重建链**——3a 冻结 misc DAG：零 vTreePos/vCardNrm 死
 * varying〔恢复轮清除〕；Color/Depth 裁切语义一致由同名同参 SDF 函数单源
 * 保证）。葶管守卫：rand ≡ 0 → step(0.0001) mix 实心 +
 * 域守卫（platanus 恒等 attribute 实心守卫先例）。**不随 preset 分叉**（两
 * 卡共享深度链——foliage 几何下茎生叶/花卡域分支 = 无害死码；Runtime 跨卡
 * 共享一份，koe「深度色无关」先例同款）。风动位移不进 depth pass（静态影
 * 取舍，沿先例）；影 pass 侧向由 shadowMap 按主材质 DoubleSide 覆写为双
 * 面；alphaTest 由 shadowMap 按主材质 alphaToCoverage 覆写为 0.5（与本值
 * 一致）。
 */
export function createCoreopsisCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（三卡域 + 葶管域路由）
  material.onBeforeCompile = (shader) => {
    // 深度 pass 无 uTime 桥接（风动不进 depth——静态影取舍，沿先例；shader.uniforms 零触碰）
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aLeafRand;
varying float vLeafRand; // SDF 逐卡 hash 源 + 实心守卫双职（与表面同名同值——SDF 单一来源前提；花卡 rand = 蕾-开 gate posHash raw）`,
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
${COR_LEAF_SDF}
${COR_CAULINE_SDF}
${COR_HEAD_ALPHA_SIMPLE}
${COR_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = corDepthAlpha(vUv, vLeafRand); // 四路域路由：fan 披针-匙形长柄叶 / 茎生叶无柄线形 / 葶管实心 / 花卡 SIMPLE（冻结 v 序派生——管前花卡后结构性锁定）`,
    );
  };
  material.customProgramCacheKey = () => `coreopsis:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（scape/canopy/canopyDepth 为 3a 侧声明的冻结件名——契约序 [葶管, 冠卡] 归 asset 入口 build；命名沿 iris/hemerocallis/ophiopogon/hosta/zephyranthes/hylotelephium/miscanthus { scape; canopy; canopyDepth } 同构〔草本无 bark → scape = 葶广义化承体葶管——键名沿族契约序，语义 = stem〕） */
export interface CoreopsisMaterialsBundle {
  scape: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildCoreopsisMaterials(level, preset) → { scape; canopy; canopyDepth }`）。
 * (level, preset) 路由序与 iris/hemerocallis/ophiopogon/hosta/zephyranthes/
 * hylotelephium/miscanthus 对应函数同构（冻结接口）：canopy 随 preset 双路由
 * （default/foliage——default = 盛花三卡域全配方 / foliage = fan 叶域 only
 * 键控兜底；叶 SDF 与叶色跨 preset 恒同）；scape 无 preset 参（**葶管 =
 * default 单卡消费位**——scapeClosesAtAlt 标准型 foliage 管面恒 0〔vs hyl
 * 例外行两卡恒在的反向差分〕：foliage 几何下 scape 材质 = 无害多余件）；
 * canopyDepth 不随 preset 分叉（两卡共享深度链——foliage 几何下茎生叶/花卡
 * 域分支 = 无害死码）。每次调用三件全部 new（D17 所有权随调用移交，禁止模块
 * 级共享对象——缓存 dispose 语义）；level 缺省 'high'。
 */
export function buildCoreopsisMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): CoreopsisMaterialsBundle {
  return {
    scape: createCoreopsisScapeMaterial(level),
    canopy: createCoreopsisCanopyMaterial(level, preset),
    canopyDepth: createCoreopsisCanopyDepthMaterial(level),
  };
}
