/**
 * runtime/procedural/tree/hosta/hostaMaterials —— 玉簪
 * （*Hosta plantaginea* (Lam.) Aschers.，天门冬科 Asparagaceae〔APG——NC
 * State/iNat〕/ 百合科 Liliaceae〔FRPS/FOC 系统〕口径分置记档，玉簪属首例，
 * asset_herb_hosta）宽卵心形柄叶两段 fan 叶卡 / 葶系统卡（茎生叶+外苞共域）/
 * 朵级长管骤扩钟花卡 / 葶管 / 冠卡影深度材质（T015.4 Step 3b，**草本族第四
 * 成员材质实例·轻轨常轨第二例 + 玉簪属首例 + 观花子域跨族第十一例·herb 第三
 * 例〔花型谱系新式第十三式候选——长管骤扩钟式 + 白花身份轴 herb 首例〕**）：
 * **宽卵心形叶 SDF = 新语言位第四端**（剑形 12.5-15 / 带状 26-36 / 细线
 * 100-120 纵长形三端之后的近等长宽横向形首端）+ **柄叶两段进卡内两域**
 * （柄 20-40cm 显式长柄——HOSTA_FAN_LEAF_PARAMS 配比组单源消费：柄段
 * 直立窄条域 + 叶片宽卵域，几何侧不新开构件位〔裁定 1〕）+ **心形基内凹**
 * （base cordate notch——SDF 基部负曲率缺口 = 基生双裂瓣 + 叶柄束中央凹口）
 * + **近渐尖端**（apex abruptly acute——短骤尖带 + 凸指数）+ **弧形平行脉
 * 首例**（6-10 对弧拱 curving arches——相位弓弯载波 vs 先例直出平行纵脉；
 * 脉表达弱-中 0.032）+ **亮绿莱姆调 leaf 0x9dbe50**（族内最黄尾最亮端——
 * R−B = 77 / luma ≈168；hue 变奏两端钳绿轴黄尾限幅）+ **光泽面 glossy**
 * （roughness 0.40 光泽档——vs 族先例 0.46 光滑微泽）+ 两面无二面色差
 * （hem 同判——志书无背面色句；背面糙度 +0.04 物理面处理）+ 微波状缘
 * 消费距离不可见不进几何（margin slightly undulate 单句——沿 oph 叶缘
 * 锯齿判例 absence 锁）。
 *
 * 【裁定 1 专属位——宽卵心形叶 SDF（新语言位第四端；实现裁定记档）】卡内
 *   lv ∈ [0,1] 基 0 → 尖 1 分两段：**柄段** [0, pf) = 直立窄条（半宽 0.028-
 *   0.042 卡幅 + 基部微喇叭 flare——柄束抱合读向；pf = ratio/(1+ratio) ∈
 *   [0.545, 0.63] 由 HOSTA_FAN_LEAF_PARAMS〔柄 = 叶片 × 1.2-1.7〕单源派生）
 *   ∥ **叶片段** [pf, 1] = 宽卵心形包络（最宽带 hw 0.44-0.48 + **卵形峰前位
 *   pk 0.30-0.36**〔最宽处下 1/3——宽卵形读向〕+ **基肩 0.78 起弓**〔cordate
 *   基宽肩——基端非尖灭非满宽，min(下段弓升, 上段骤尖锥) 双侧拼接〕+
 *   **骤尖带 ac 0.12-0.18 × 凸指数 ap 1.6-2.0**〔apex abruptly acute——
 *   短骤尖的凸加速收窄〕）+ **心形基内凹 notch**（中央抛物线凹口：半宽
 *   0.34-0.44·hw × 深 0.10-0.16 叶片段——基生双裂瓣 + 叶柄束上延中央凹口的
 *   族内首个负曲率基结构位；抛物边界 smooth AA）。**弧形平行脉**（色层位
 *   High only——Nv 6-10 对志书直句真实脉数 × 弓弯相位 arc 0.35〔载波相位
 *   沿 bv 正弦偏移 = 条纹中段外弓——curving arches 的相位式统计形，免
 *   atan〕× 幅值 0.032 弱-中档 × 叶内域门控）。**absence 锁**：微波状缘
 *   （消费距离不可见不进几何——oph 全缘零齿判例同款）+ 肋凸（「具弧形脉」
 *   无显著肋凸直句——载波归色层弱档）。逐卡变奏 hash = aLeafRand。
 *
 * 【裁定 3 专属位——花型谱系新式第十三式候选（长管骤扩钟式；实现裁定记档
 *   归 flowering.md 族线）】**纵向双段场**（vs 先例十一/十二式面视径向场——
 *   花轴平展-外斜 35° 的侧视纵剖面语言位首开）：**朵级真比例第九例**
 *   （全长 10-13cm ⊂ iris 10 同档上端——卡方 0.135 = 全长主锚 0.115 +
 *   billboard 余量 0.02；花长 fl ∈ [0.74, 0.94] 卡幅 ⇒ 涌现 9.99-12.7cm
 *   ⊂ 志书带）三段结构：
 *   ① **下半窄管域**（管长占比 tf 0.42-0.55 ⊂ 裁定 3 推定带 40-60%——
 *      下半部窄管状 [2] 的工程推定主锚；管半宽 0.030-0.042 卡幅 ⇒ 8-11mm
 *      径细管 + 基部微收 0.82 锥——花梗短 1cm 近葶贴生不建模记档）；
 *   ② **上半骤扩钟域**（管-钟接缝骤扩：半宽自 tw 经 pow(u, pe 0.45-0.65)
 *      骤升至钟口 rm 0.195-0.23 卡幅 ⇒ 钟口径 5.3-6.2cm ⊂ flowerDiameter
 *      0.058 主锚——abruptly bell-shaped apically [7] 的骤扩指数位）；
 *   ③ **6 裂合生钟口缘**（connate 裂片端缘不分离到基——口缘 3 峰波
 *      sin(3π·bx/rm) 微幅 0.014 × 口缘带门控〔6 裂片环形分布的侧视投影
 *      统计形——3 峰 = 近缘 3 裂尖读向，无深切零分离——裂至基 absence〕）。
 *   **单朵卡心锚定修第九资产**（014.10R——Site vec4 逐字结构 + fat 对称阈
 *   补偿 + 深度链 abs 守卫）+ **开/蕾二态色变**（蕾淡绿 → 开纯白——
 *   bloomOpenCount 20/40 高比端人口门；蕾色 = flowerWhite×bract 0.55 冻结
 *   表内派生零新 hex〔mix 白份额 0.45——淡绿蕾读向〕；形态位归 3a 卡内容
 *   路由，材质侧 = 色变位，hash 域独立 hem 同构）+ 白二段同相（长管骤扩钟
 *   二段同相白——profile 色锚裁定：喉部色层无直句不设键）+ 口缘内暗层
 *   （钟口开孔的口缘微暗读向——High only 色层）。
 *
 * 【裁定 2 专属位——白短波吸收修（014.10R warm 层）herb 族首个强制消费】
 *   iris/hem「不适用〔无白花卡〕」记档的对位兑现——hosta 为**首个白花卡
 *   herb 资产**：day 预设天空 IBL 间接漫射蓝谱与直射近等强（gardenia Step
 *   3b-1 实测链——白 albedo 对环境谱全谱吸收致冷白，b−r +38 ≈ 天空族远读
 *   混辨），flowerWhite 0xf7f6f2 纯白 albedo 的冷白缺陷修直接适用。实施 =
 *   gardenia GARD_FLOWER_WARM_ABSORB 逐字结构（`<lights_fragment_end>`
 *   行后 append）：**花域白端罩 hosFWarmM 上间接光（indirectDiffuse 主账 +
 *   indirectSpecular 镜面同罩）短波吸收/暖白环境响应 ramp vec3(1.8, 0.7,
 *   0.16)**（r 暖白补偿 / g 温和衰减 / b 强衰减——蜡质短波吸收随频率单调
 *   物理序；"waxy white blooms" NC State 蜡质直句的资产语义承接）。**域
 *   限定**：开朵白瓣全罩 1.0 + 蕾淡绿白份额 0.45 部分罩（mix(0.45, 1.0,
 *   open)——蕾色 = 白×0.45 混合的白 albedo 份额，gardenia 蕾盘白芯同判）；
 *   直射两项零触碰；叶域罩恒 0；foliage/深度材质零涉。缓存键 '+warm' 追加
 *   （default 三档 → +dither+fat+warm）。白花读向三重护栏承接（default ∥
 *   foliage 双帧白轴差分 + 高亮低饱双阈 + 行带剖面分离——Step 4 验收侧）。
 *
 * 【葶系统卡配方——茎生叶/外苞共域统一（3a 冻结接口的材质侧落位，iris
 *   合并裁定同款第二例——简报「茎生叶共用叶 SDF scale + 外苞专属 SDF」期望
 *   在共域不可分约束下降级为域级统一）】3a 将茎生叶 10 卡 + 外苞 40 卡共用
 *   scapeCard 域 [3.0, 5.95] 发射（冻结接口②单域）⇒ 材质侧零判别通道 ⇒
 *   域级统一 **卵状-披针形 SDF**：「外苞片卵形或披针形」[1][3] 的统一语言
 *   对茎生叶同成立（「苞片状叶」属级直句 [2][4]——苞片状叶 = 卵状披针
 *   形叶，两卡种同形异幅：外苞 2.5-7cm 近叶尺度族内最大苞〔卡幅归 3a〕/
 *   茎生叶 = 基生叶卡 × 0.45 缩减的小型同形件）+ **卵形峰前位 pw 0.55-
 *   0.70**（最宽处下 1/3——卵形读向，vs oph/hem 苞片披针峰 0.76-0.90 的
 *   前位反向）+ 纺锤指数 0.70-0.95 宽带 + 双端收窄零 floor + **苞绿基色
 *   bract 0xa8c866**（外苞 40 > 茎生叶 10 多数档 + 蕾期显著绿件身份〔裁定
 *   4〕；叶锚提亮一档同黄绿相——iris/hem/oph bract 同构派生）+ 弱表达位
 *   （2.5-7cm 大苞缘带不建〔志书无膜质缘句——absence〕，变奏 + shade 承载）。
 *
 * 【葶管材质（皮语言组不设——器官账目判定：草本无皮；葶面即材质色，iris/
 *   hem/oph 同判第四例）】scape 0x6e983e 光滑绿（葶无色直句〔FRPS/FOC〕，
 *   照片 thin upright green stalks P1/P2 双读 Inferred 工程档）+ **无枝龄
 *   门控**（当季单轴无老化段）+ 平滑微变 ±4%（High/Mid）+ 基部微暗（High
 *   ——0.05-0.25m 近丛带 ×0.90 低调弱档，0.59m 锚等比〔hem 0.10-0.42/1.075
 *   同比〕）。roughness 0.55 光滑端。FrontSide 闭合实体。风动 = 整丛缓摆
 *   与卡同公式同相位（aBend 恒 0 快颤层天然不作用——葶弹性摆动由整丛缓摆
 *   承载）。
 *
 * 【风动两层——草本三档参数档（裁定 7：大而薄心形叶 = 族内受风面积最大
 *   候选；aSeed/aBend 契约字段零改动）】整丛缓摆 ~1.55Hz / 顶梢 ~3.4cm
 *   （**中体量草本 + 最大叶面档**：摆幅 **0.034**——大而薄心形叶受风面积
 *   族内最大 ⇒ 相对摆幅 **5.8%**〔0.034/0.59——iris 5.1% / hem 5.6% / oph
 *   6.2% 谱带内上探：宽叶面积主导的受风放大〕；频率 **1.55**——中体量
 *   轻质量高频档〔体量越小频率越高谱：oph 1.75 / iris 1.60 / hem 1.35 的
 *   0.59m 档插值〕；**高葶 0.8m 摆幅绝对值带** = 整丛缓摆按 h² 顶权承载
 *   〔葶顶 0.85-1.00 × h 即包络顶——0.034 绝对值作用于全丛含葶〕）+ 卡级
 *   快颤三档域路由（uv.y 阈值 3.0/7.0 = 冻结 v 契约派生）：**fan 大摆幅档
 *   5-10 rad/s × ≤48mm**（43cm 单叶全长长柄大卡铰接摆——**摆幅上限高于
 *   先例**〔vs hem ≤42mm——族内最大叶面候选的幅值上探；频率带低于 hem
 *   6-10——大宽叶惯量 heavier 端〕；aBend 高值域契约实值〔3a 冻结〕）∥
 *   **葶系统卡 = 挺直微摆档 5-8 rad/s × ≤5mm**（贴葶大苞 + 苞状茎生叶
 *   随动——hem 同档）∥ **花卡 = 微摆档 8-13 rad/s × ≤6mm**（10-13cm 长
 *   管花 + 0.8m 葶端弹性——葶端花头微颤读向）；葶管域 aBend 恒 0 恒静。
 *   aSeed 个体相位，hash 常数 89.527/71.349（与先例相位流去相关）。**树高
 *   锚 0.59m 同源**（×1.69492——profile slot-0 heightDomain [0.50, 0.18]
 *   域中值直读〔草本锚同步，无独立锚值；3c 实测后偏差 >2% 归校准轮同步
 *   回调〕；摆幅/频率为绝对物理量不随锚联动）。风动三档两卡同源不动
 *   （档间/卡间风相位一致 = 身份一致）。
 *
 * 【HOS_WIND 十常数清单（3c species registry 消费转录源——canopy 单式取
 *   default 卡位 fan 叶卡 16 ⊂ 卡面 106 主导档常数转录：16 大卡面积主导）】
 *   ① 树高锚 0.59 m（倒数 1.69492——species 表/漂移锁同源）；② 缓摆摆幅
 *   0.034（最大叶面草本档——相对摆幅 5.8% 上探语义）；③ 缓摆频率 1.55 Hz
 *   级；④ 整丛相位 hash 常数 89.527（偏移 3.3）；⑤ 快颤相位 hash 常数
 *   71.349（偏移 5.6）；⑥ fan 叶卡幅值 0.048（≤48mm 大摆幅档——高于 hem
 *   42 先例上限）；⑦ 葶系统卡幅值 0.005（≤5mm 挺直微摆）；⑧ 花卡幅值
 *   0.006（≤6mm 微摆）；⑨ 频率带 fan 5.0+5.0（5-10）/ 葶卡 5.0+3.0
 *   （5-8）/ 花卡 8.0+5.0（8-13 rad/s）；⑩ 风标 (0.894, 0.447) + 下垂
 *   分量 0.15 + 法线扑 0.9；⑪ 开/蕾人口 fraction 20/40 = 0.5
 *   （bloomOpenCount 单源派生——色变门非风动常数，registry 色位转录）。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 6 键，scape/depth
 *   = level 各 3 键——全 12 键互异）】
 *   - canopy default：花域 High = 长管骤扩钟全形（卡心锚定 + 双段场 + 6 裂
 *     口缘波 + 开/蕾二态 + 口缘内暗）/ Mid·Low 花域 SIMPLE（双段剪影粗形
 *     + 二态统计——远读白花层主承载）；fan 叶域三档同体 SDF（微波缘
 *     absence ⇒ 无 alpha 档差）+ 色层档差（High = 叶团 + 弧形脉 / Mid·Low
 *     去〔透射 High/Mid 保留〕/ Low = 去透射片元零噪声）；葶系统卡 = 卵状
 *     披针 SDF 三档同体 + 变奏/shade 色层。'+fat'（014.10R 花域对称阈补偿）
 *     + '+warm'（014.10R 白短波吸收）三档追加——default 三档 ×
 *     '+dither+fat+warm'。
 *   - canopy foliage：fan 叶域三档与 default 逐字同源（叶色两卡同源冻结）；
 *     葶系统/花域分支不编译（键控兜底——结构性关闭由几何保证）。
 *   - scape：High = 平滑微变 + 基部微暗；Mid = 平滑微变；Low = 色调均值化
 *     零噪声采样。
 *   - depth：宽卵心形叶 SDF + 卵状披针苞 SDF + 花卡 SIMPLE 三函数三档同体
 *     + 葶管实心（不随 preset 分叉——两卡共享深度链，foliage 几何下葶系
 *     统/花域分支 = 无害死码，koe「深度色无关」先例同款）。
 *   - customProgramCacheKey：'hosta:canopy'[:level][:preset]（default 三档
 *     × '+dither+fat+warm' / foliage 三键 × '+dither'）+ 'hosta:scape'
 *     [:level]+dither + depth 3 键裸 = 12 键全异。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High default 片元（域互斥取最重）：叶路径 = 柄叶两段 SDF
 *     （pow×3 + min/mix + 抛物缺口 ≈ 4×）+ 色合成（变奏/shade/弧形脉
 *     ≈ 2×）+ 叶团 1× vnoise 3× ≈ **9×**（族谱上端——两段场 + 缺口的
 *     ALU 代价）；苞路径 ≈ 纺锤 pow×2 + 色合成 ≈ **5.5×**；花路径 =
 *     Site ≈ 1× + 双段场（mix/pow/口缘 sin ≈ 1.5×）+ 色合成 ≈ 1× ≈
 *     **3.5×** → 取 **9×**（叶路径）；Mid ≈ 5× / Low ≈ 3×；
 *   - scape High/Mid 片元 = 1× vnoise + ALU ≈ **4.5×** / Low ≈ 1×；
 *   - 深度片元 = 柄叶两段/苞 SDF + 花双段剪影 纯 ALU ≈ **4.5×**，**零噪声
 *     采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 卡种域开关 mix，无循环。**全资产零
 *     atan**（两段场纵向拼段免角向 + 口缘波 bx 域载波 + 弧形脉相位式免
 *     atan）。
 *
 * 【镜像偏离记档（vs ophiopogon/hemerocallis/iris/gardenia 复制源——简报
 *   明示项，非契约破例）】
 *   ① vs ophiopogon（最近轻轨先例）：**宽卵心形 vs 细线高原**（叶形谱两
 *      对极端——柄叶两段 + 心形缺口 vs 单段高原；参数面全改写非收窄）；
 *      **葶系统卡两卡种共域 vs 单卡种**（iris 型茎生叶回归谱位的材质承接
 *      ——卵状披针统一）；**花卡 vs 果盘卡**（观花 vs 观果的器官面差分：
 *      Site 锚定链 + fat + warm 三公共修全消费 vs 整类 absence）。
 *   ② vs hemerocallis（花型最近参照）：**纵向双段场 vs 面视径向双层场**
 *      （第十三式 vs 第十二式的结构轴差分——平展花轴侧视剖面 vs 仰展花
 *      面视；双 z³ 链整类 absence——角向瓣场不适用侧视纵剖面语言）+ **
 *      管段占比上探**（tf 0.42-0.55 vs hem 管基 ≈1/4——管段显著更长的差分
 *      位一）+ **裂片 6 合生 vs 瓣带分离**（口缘 3 峰微幅波 vs 皱波缘全幅
 *      ——裂至基 absence 锁）+ **白花 vs 橙红**（warm 修强制消费 vs 结构
 *      性免疫 absence——herb 族内白/非白两态对位）。
 *   ③ vs iris（花色轴对位 + 四域首例）：白花 herb 首例 vs 蓝紫首例——
 *      warm 修「不适用记档」到「首个强制消费」的谱系闭环；四域 v 域阈值
 *      3.0/6.0/7.0 逐位同构消费（iris 四域首例的第四成员）。
 *   ④ vs gardenia（014.10R 三公共修宿主）：Site 卡心锚逐字结构 + fat 逐
 *      字消费 + **warm 逐字结构跨族移植**（gardenia 白花宿主 → herb 族首
 *      个消费者——白端罩语义改蕾白份额 0.45 部分罩〔gardenia 蕾盘白芯
 *      内盘同判〕）。
 *
 * 【契约缺口候选（归 015 族级收口；本文件零公共抽象扩展）】
 *   ① 宽卵心形 aspect 1.2-2.0 全谱带由 3a 卡幅域承载（SDF 归一域工作——
 *      族先例同判）；
 *   ② 柄段绝对宽（真柄 4-8mm vs 卡幅折算半宽 0.028-0.042）远端亚像素
 *      软化（坡宽 0.022 与柄半宽同量级——远距柄读向并入 AA 软边，近帧
 *      可辨；实测疑点归 3c）；
 *   ③ 弧形脉逐脉不复刻（相位弓弯载波 = 6-10 对弧拱的统计形——camellia
 *      细锯齿档同型记档）；
 *   ④ 开/蕾二态跨侧一致性（材质色门 hash 域独立 vs 3a 形态门——hem 契约
 *      缺口②同款：人口占比恒等 50% 逐朵不对齐，错位读向均在 Spec 色域内
 *      不破身份）；
 *   ⑤ 心形缺口深度域端配对（nd 0.10-0.16 工程带——志书「基部心形」定性
 *      无深度直句；探针回调候选）；
 *   ⑥ 品种系谱（数千 cultivars 蓝灰/黄叶/花叶/皱叶/矮型 + 'Aphrodite'
 *      重瓣）与近缘种紫萼组域外记档归族门变体线（iris f. alba 判例链
 *      第五例）。
 *
 * 【合并对账记档（3a∥3b 冻结接口单显式对账——**hostaGeometry 并行未落地
 *   （3b 先交付），本文件按派遣简报冻结值落点导出，3a 侧落地后主代理逐位
 *   对账**）】
 *   ① **HOSTA_CARD_V_DOMAINS〔3b 落点——简报冻结值直落〕**：fanLeaf
 *      [0, 2.97] ∥ scapeCard [3.0, 5.95]〔茎生叶+外苞共域〕∥ tube [6.0,
 *      6.97] ∥ flower [7.0, 9.95]——阈值 3.0/6.0/7.0 + span 2.97/2.95/
 *      0.97/2.95 与 iris/hemerocallis/ophiopogon 逐位同值（派遣简报冻结
 *      接口②）；tube = emitBarkDomainTube 皮域原生同址（D49 #4 禁改写）
 *      ⇒ 花域恒后置 [7.0, 9.95]——域序结构性锁定。**3a 若另导出同名表，
 *      合并对账逐位核对；3a 亦可直接 import 本导出**（单源方向主代理
 *      裁定）；
 *   ② **HOSTA_FLOWER_CARD_W_MID = 0.135〔3b 派生式落点〕**：花被全长
 *      主锚（perianthLengthMin + span/2 = 0.115——profile 单源派生）+
 *      billboard 余量 0.02（iris 0.10+0.02 / hem 0.105+0.02 同构 ≈20%）；
 *      **方卡 0.135 × 0.135**（朵级真比例第九例——Site by ∈ [-0.5, 0.5]
 *      名义折算要求方卡；花长 fl ∈ [0.74, 0.94] 卡幅 ⇒ 涌现 9.99-12.7cm
 *      ⊂ 志书 10-13cm 带）——3a cardEmit 花卡尺寸消费同值（同式派生或
 *      import 本导出，合并对账）；
 *   ③ **花卡 v 向语义〔3b 侧冻结假设——3a 对账必核〕**：v 域基（7.0/
 *      by=-0.5）= **管基（花梗端）** → v 域尖（9.95/by=+0.5）= **钟口端**
 *      （族「基 0 → 尖 1」惯例的花向延伸；花轴平展-外斜 35° 俯角姿态 +
 *      卡长轴沿花轴归 3a；若 3a 反向发射 → 花场上下颠倒即红）；
 *   ④ **茎生叶/外苞共域合并**：iris 合并裁定同款第二例（简报「茎生叶
 *      共用叶 SDF scale」期望降级为域级统一卵状披针 SDF + 苞绿基色——
 *      外苞 40 > 茎生叶 10 多数档；「苞片状叶」属级直句语义同形无损）；
 *   ⑤ **开/蕾二态跨侧门**：3a = 确定性 hash（seed × 花位）人口门取 20/40
 *      开 + 蕾相卡形态路由；材质侧 = 每朵变奏散列 fract(hm·7.77) top
 *      fraction 0.5 位开相色——**两侧 hash 域独立**（人口占比恒等 50%、
 *      逐朵不对齐——hem 合并对账③同构记档；错位读向 ⊂ Spec 色域不破
 *      身份）；
 *   ⑥ **卡 uv 契约**：fan 叶卡/葶系统卡 u = 卡内横向空间坐标 [0,1]（s =
 *      u−0.5 卡心居中——014.1 族规范）+ 花卡 u = 卡心横向锚 s_c（014.10R
 *      Step 2——3a cardEmit uPhase=true 已冻结，kind === 'flower' 判别）
 *      + 方案 A 横向重建归一分母单源 = HOSTA_FLOWER_CARD_W_MID；葶管 =
 *      实心组（rand 恒 0 守卫）；fan 叶卡 aBend 卡基 0 → 尖权重（柄叶
 *      两段卡的卡基 = 柄基——hw 家族公式沿承）；
 *   ⑦ **树高锚 0.59m**：profile slot-0 heightDomain 域中值直读（锚同步
 *      轮——3c 实测偏差 >2% 归校准轮同步回调〔回调位 = HOS_WIND
 *      position.y 行 + HOS_LEAF_SHADE 丛冠基行〕）。
 *
 * uTime 接线（业界标准模式，沿先例）：材质级 material.uniforms.uTime
 *   （TimeUniformService 的扫描面）与 onBeforeCompile 里 shader.uniforms.uTime 挂同一对象
 *   引用——服务写一次，程序 uniform 即时生效，不触发重编译。
 *
 * 边界：工厂每次调用 new 全部材质（D17 所有权随调用移交，禁止模块级共享对象）；
 *   零贴图/零 DataTexture（D13）；GLSL float 字面量全带小数点；aSeed=0（DEV 普通
 *   Mesh 无该属性，WebGL 缺省属性值 0）路径相位退化为正常数——hash 无除法无
 *   NaN；多参 max 一律嵌套双参 max(a, max(b, c))（GLSL ES 无三参重载——hem
 *   3b 编译失败教训锁）；与先例的通用段（风动公式等）为复制改造非 import（资产
 *   私有，跨资产不耦合——organization.md 边界）；canopy 冠色行（CROWN 双行
 *   ——3c 接线 default=夜开盛花白花层混相 crownBlossom / foliage=亮绿叶丛
 *   crownFoliage）与 meta swatch（3a）消费 HOSTA_PRESET_COLOR_ANCHORS（多处
 *   同源锚点，合并对账用）；树高锚直读 profile slot-0 heightDomain（锚同步轮
 *   无独立锚值）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { HOSTA_CARD_V_DOMAINS, HOSTA_FLOWER_CARD_W_MID } from './hostaGeometry'; // 冻结接口（3a 并行已落地——import 单源消费，合并对账见模块尾记档）
import {
  HOSTA_FAN_LEAF_PARAMS,
  HOSTA_PRESET_COLOR_ANCHORS,
  HOSTA_SCAPE_FLOWER_PARAMS,
  HOSTA_SLOT0_PROFILE,
} from './hostaShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`hosta 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口落点（3a hostaGeometry 并行已落地——DAG 回归几何单源：import 再导出，
//    合并对账记档①②③ 已收口见模块尾）────────────────────────────────────────

/** 四域卡组 v 域（3a 冻结导出再导出——测试锁恒等）。fan 叶卡 ∥ 葶系统卡〔茎生
 * 叶+外苞共域〕∥ 葶管 ∥ 花卡（开/蕾两态共用）。阈值 3.0/6.0/7.0 + span
 * 2.97/2.95/0.97/2.95 与 iris/hemerocallis/ophiopogon 逐位同值（派遣简报冻结
 * 接口②——3a 落地值与本侧冻结约定逐位一致，合并对账收口免回调）；tube
 * [6.0, 6.97] = emitBarkDomainTube 皮域原生同址（D49 #4 禁改写）⇒ 花域恒后置
 * [7.0, 9.95]——域序结构性锁定。
 */
export { HOSTA_CARD_V_DOMAINS };
export type { HostaCardVDomains } from './hostaGeometry';

/** 路由阈值：fan 叶卡 → 葶系统卡（茎生叶+外苞共域起点） */
const V_LEAF_SCAPE = HOSTA_CARD_V_DOMAINS.scapeCard.vBase;
/** 葶管域起点（深度实心分支——冻结值派生） */
const TUBE_BASE = HOSTA_CARD_V_DOMAINS.tube.vBase;
/** 花卡域起点（canopy 花分支 / 深度花分支 / 风动花档路由 / 透射花域 / fat·warm 域门——冻结值派生） */
const FLOWER_BASE = HOSTA_CARD_V_DOMAINS.flower.vBase;

/** fan 叶卡 v 跨度（lv 归一分母） */
const FAN_LEAF_SPAN = HOSTA_CARD_V_DOMAINS.fanLeaf.vTip - HOSTA_CARD_V_DOMAINS.fanLeaf.vBase;
/** 葶系统卡域基位与跨度（茎生叶+外苞共域） */
const SCAPE_CARD_BASE = HOSTA_CARD_V_DOMAINS.scapeCard.vBase;
const SCAPE_CARD_SPAN = HOSTA_CARD_V_DOMAINS.scapeCard.vTip - HOSTA_CARD_V_DOMAINS.scapeCard.vBase;
/** 花卡 v 域基位/上界/跨度（Site 纵向锚派生） */
const FLOWER_TIP = HOSTA_CARD_V_DOMAINS.flower.vTip;
const FLOWER_SPAN = FLOWER_TIP - FLOWER_BASE;

/**
 * 花卡 v 域卡心（014.10R Step 2 单朵卡心锚定——gardenia/iris/hem 逐字结构）：
 * (vBase + vTip) / 2——朵位锚定卡 uv 中心的纵向锚（v 域数值不动——域路由判定
 * 依赖 vBase）。
 */
const HOS_FLOWER_V_CENTER = (FLOWER_BASE + FLOWER_TIP) / 2;

/** 花卡纵向折算 ASP2（v 单位 → 卡宽单位——族先例同型：名义 1/span） */
const HOS_FLOWER_V_TO_S = 1 / FLOWER_SPAN;

/** 花被全长主锚（profile 单源派生——perianthLength 域 [0.10, 0.13] 中值 0.115；朵级真比例第九例尺度锚；与 3a HOSTA_FLOWER_CARD_W = 0.115 + 0.02 同式互证——合并对账位②已收口；**导出供测试单源消费**〔测试派生式对账 import 锁〕） */
export const HOSTA_PERIANTH_LENGTH_MAIN =
  HOSTA_SCAPE_FLOWER_PARAMS.perianthLengthMin + HOSTA_SCAPE_FLOWER_PARAMS.perianthLengthSpan / 2;

/**
 * 花卡宽域中值（横向归一分母——方案 A）：**几何侧单源 import 再导出**（3a
 * hostaGeometry = 花被全长主锚 0.115 + billboard 余量 0.02 = **0.135** 方卡
 * 0.135 × 0.135；iris 0.10+0.02 / hem 0.105+0.02 同构算术）。朵级真比例
 * 第九例：花长 fl ∈ [0.74, 0.94] 卡幅 ⇒ 涌现 9.99-12.7cm ⊂ 志书 10-13cm 带。
 * 本文件零本地数值零双写——测试锁 import 恒等。
 */
export { HOSTA_FLOWER_CARD_W_MID };

/**
 * 树高锚（风动摆幅归一 / 丛内自遮蔽参考）：profile slot-0 heightDomain 域
 * 中值 **0.59m** 同源直读（[0.50, 0.18] → 0.59——草本锚同步；锚同步轮直读
 * 涌现值无独立锚值；3c 实测后偏差 >2% 归校准轮同步回调）。
 */
const HOSTA_TREE_HEIGHT = HOSTA_SLOT0_PROFILE.heightDomain[0] + HOSTA_SLOT0_PROFILE.heightDomain[1] / 2;

/**
 * 开/蕾二态人口 fraction（单源派生——**bloomOpenCount / 花位总数**，profile
 * 器官组 + slot-0 结构计数复算，零魔法数）：花位 = 葶 5 × 苞节 4 × 每节 2
 * = 40 → 20/40 = 0.5（**夜开高比端**——单花持续 1-2 天长于 hem 单花一日 ⇒
 * 同刻开比率高〔hem 6/42 ≈ 0.14 低比端的高比端对位〕；hash 人口门语义 =
 * 变奏散列 top fraction 位为开相）。与几何侧卡内容路由的跨侧对齐 = 合并
 * 对账位⑤（hash 域独立、人口占比恒等）。
 */
const HOS_FLOWER_POSITIONS = HOSTA_SLOT0_PROFILE.scape.scapeCount
  * HOSTA_SCAPE_FLOWER_PARAMS.racemeNodeCount
  * HOSTA_SCAPE_FLOWER_PARAMS.flowersPerNode;
const HOS_BLOOM_OPEN_FRACTION = HOSTA_SCAPE_FLOWER_PARAMS.bloomOpenCount / HOS_FLOWER_POSITIONS;

/** 柄叶配比域（HOSTA_FAN_LEAF_PARAMS 单源折算——GLSL 字面派生：ratio = 1.2 + 0.5·hash ⇒ pf = ratio/(1+ratio) ∈ [0.545, 0.63]） */
const HOS_PETIOLE_RATIO_MIN = HOSTA_FAN_LEAF_PARAMS.petioleRatioMin;
const HOS_PETIOLE_RATIO_SPAN = HOSTA_FAN_LEAF_PARAMS.petioleRatioSpan;

// ── 色锚单源（冻结接口——HOSTA_PRESET_COLOR_ANCHORS 单源 import 消费，禁手写
//    十六进制禁双写；DAG 上游 = hostaShapeProfile 冻结表——6 键中四键材质侧
//    消费〔crownBlossom/crownFoliage = 3c 冠色行消费面本文件零消费〕）──────────

export { HOSTA_PRESET_COLOR_ANCHORS };
export type { HostaPresetColorAnchors } from './hostaShapeProfile';

/** fan 叶卡基色：亮绿-莱姆绿 #9dbe50（leaf——default/foliage 两卡同源；"lime-green" NC State ＝ "bright green-yellow" + "fresh lime green" Clemson + green FOC + 照片 medium yellowish-green 双读；(157,190,80)——G−R = 33 绿主相 + **R−B = 77 族内最黄尾** + **luma ≈168 族内最亮叶绿**〔与 iris #7a9a48 R−B=50 五重互异校验——profile 色锚表〕；光泽面归 roughness 位） */
export const HOSTA_LEAF_CARD_COLOR = HOSTA_PRESET_COLOR_ANCHORS.leaf;
/** 花葶绿 #6e983e（scape——葶无色直句〔FRPS/FOC〕+ thin upright green stalks P1/P2 双读 Inferred 工程档；(110,152,62) 略深于叶锚的莱姆绿同调——高出葶管材质色单源键） */
export const HOSTA_SCAPE_COLOR = HOSTA_PRESET_COLOR_ANCHORS.scape;
/** 大型绿苞 #a8c866（bract——「外苞片卵形或披针形」[1][3] 近叶色大型绿苞——蕾期显著绿件身份〔裁定 4〕；(168,200,102) R−B = 66 = 叶锚提亮一档同黄绿相〔iris/hem/oph bract 同构派生〕；葶系统卡〔茎生叶+外苞共域〕基色——合并对账记档④；兼蕾淡绿派生基〔mix flowerWhite×bract 0.55〕） */
export const HOSTA_BRACT_COLOR = HOSTA_PRESET_COLOR_ANCHORS.bract;
/** 花白 #f7f6f2（flowerWhite——**花色主锚 = 白花身份轴 herb 族首例**：「白色」FRPS ＝ white FOC ＝ White NC State ＝ large and white Clemson 纯白四源 + "waxy white blooms" 蜡质白直句；(247,246,242) 近纯白微暖——**白短波吸收修（014.10R）herb 首个强制消费锚**〔本文件 warm 层〕；default 花卡长管骤扩钟主体色〔二段同相白〕+ aLeafRand 统计谱 luma 双谱） */
export const HOSTA_FLOWER_WHITE_COLOR = HOSTA_PRESET_COLOR_ANCHORS.flowerWhite;

/** canopy 工厂 preset 参合法值（default/foliage = 结构级双卡分源〔3a 卡内容路由〕——本类型 = 材质侧路由面） */
export type HostaMaterialPresetId = 'default' | 'foliage';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(HOSTA_LEAF_CARD_COLOR);
const scapeLinear = new THREE.Color(HOSTA_SCAPE_COLOR);
const bractLinear = new THREE.Color(HOSTA_BRACT_COLOR);
const flowerWhiteLinear = new THREE.Color(HOSTA_FLOWER_WHITE_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/scape 共用：同公式同相位同常数——管卡同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆最大叶面草本档（aSeed 个体相位）+ 卡级快颤三档**卡种
 * 域路由**（uv.y 阈值 3.0/7.0 = 冻结 v 契约派生）：fan 宽卵心形叶卡**大摆幅**
 * （长柄大卡铰接摆 5-10 rad/s × ≤48mm——**摆幅上限高于 hem ≤42 先例**〔大而
 * 薄心形叶 = 族内受风面积最大候选——裁定 7〕+ aBend 高值域契约实值）/ 葶系统
 * 卡**挺直微摆**（贴葶大苞 + 苞状茎生叶 5-8 rad/s × ≤5mm）/ 花卡**微摆**
 * （长管花 + 0.8m 葶端弹性 8-13 rad/s × ≤6mm）。葶管域 aBend ≡ 0 恒静（葶
 * 弹性摆动由整丛缓摆承载——高葶 0.8m 摆幅绝对值带 = h² 顶权缓摆全丛承载）。
 * 公式方法沿先例验收配方；数值记档：hash 常数 89.527/71.349（与先例相位流
 * 去相关）+ 树高锚 **0.59m 同源**（×1.69492——profile slot-0 heightDomain
 * 域中值直读）。
 */
const HOS_WIND = /* glsl */ `
// hosta wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float hosWindPhase = fract(sin(aSeed * 89.527 + 3.3) * 43758.5453);
float hosWindH = clamp(position.y * ${fmt(1 / HOSTA_TREE_HEIGHT)}, 0.0, 1.0); // /0.59m 同源锚（profile slot-0 heightDomain [0.50, 0.18] 域中值直读——草本锚同步，3c 实测偏差 >2% 归校准轮）
float hosSway = hosWindH * hosWindH * 0.034 * sin(uTime * 1.55 + hosWindPhase * 6.28318 + hosWindH * 1.7); // 摆幅 0.034 最大叶面草本档（大而薄心形叶受风面积族内最大 ⇒ 相对摆幅 5.8%〔0.034/0.59——iris 5.1% / hem 5.6% / oph 6.2% 谱带内上探〕）/ 频率 1.55（中体量轻质量高频档——0.59m 插值档）
// 卡级快颤三档（卡种域路由 uv.y 阈值 3.0/7.0 = 冻结 v 契约派生；葶管域 aBend ≡ 0 恒静——葶弹性摆动由整丛缓摆承载）：fan 宽卵大卡大摆幅（长柄大卡铰接摆 5–10 rad/s × ≤48mm——上限高于 hem ≤42〔最大叶面候选〕+ aBend 高值域契约实值）/ 葶系统卡挺直微摆（贴葶大苞 5–8 × ≤5mm）/ 花卡微摆（长管花弹性葶端 8–13 × ≤6mm）
float hosIsFlower = step(${fmt(FLOWER_BASE)}, uv.y);
float hosIsScapeCard = step(${fmt(V_LEAF_SCAPE)}, uv.y) * (1.0 - hosIsFlower);
float hosFlutterPhase = fract(sin((aSeed + aLeafRand) * 71.349 + 5.6) * 43758.5453);
float hosFlutterAmp = mix(mix(0.048, 0.005, hosIsScapeCard), 0.006, hosIsFlower); // 大摆幅 ≤48mm（fan 宽卵大卡——高于先例上限）/ 挺直微摆 ≤5mm（葶系统卡）/ 微摆 ≤6mm（花卡）
float hosFlutterW = mix(mix(5.0 + 5.0 * hosFlutterPhase, 5.0 + 3.0 * hosFlutterPhase, hosIsScapeCard), 8.0 + 5.0 * hosFlutterPhase, hosIsFlower); // 5–10 / 5–8 / 8–13 rad/s 三档
float hosFlutter = aBend * hosFlutterAmp * sin(uTime * hosFlutterW + hosFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (hosSway + hosFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(hosSway) * 0.15; // 摆动弧线下垂分量
transformed += objectNormal * hosFlutter * 0.9; // 卡面沿法线微扑（葶管 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/scape 共用同一常量——葶管组 aLeafRand/aBend 恒 0 契约） */
const HOS_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 宽卵心形叶 SDF（fan 叶卡专用——柄叶两段；表面材质与深度材质共用，单一来源禁复制粘贴）──────

/**
 * 玉簪宽卵心形叶覆盖率·微波缘 absence 版（fan 叶卡 uv：**u = 卡内横向空间
 * 坐标 [0,1]（s = u−0.5 卡心居中——014.1 修复轮族规范，禁相位式误用/零世界
 * 投影）**；v = 域原始坐标 [fanLeaf 域] 归一 lv ∈ [0,1] 柄基 0 → 叶尖 1：
 * 1 卡 = 1 叶〔柄+叶片两段——裁定 1 柄叶二段进卡内两域，几何侧不新开构件
 * 位〕；逐卡 hash 源 = **aLeafRand**）：**柄叶两段结构** =
 * ① 柄段 [0, pf)：直立窄条（半宽 0.028-0.042 + 基部微喇叭 flare ×1.35
 *    ——柄束抱合读向；**pf = ratio/(1+ratio) ∈ [0.545, 0.63]** 由
 *    HOSTA_FAN_LEAF_PARAMS〔柄 = 叶片 × 1.2-1.7〕单源折算——JS/TS 两侧同
 *    式派生零双写）；
 * ② 叶片段 [pf, 1]：**宽卵心形包络**（族内叶形谱第四端——近等长宽横向形
 *    首例）：最宽带 hw 0.44-0.48（真比例满幅——真叶宽 8-16cm 直配卡宽）+
 *    **卵形峰前位 pk 0.30-0.36**（最宽处下 1/3——宽卵形读向）+ **基肩弓升
 *    0.78→1.0**（cordate 基宽肩——基端 78% 满宽非尖灭非满宽）+ **骤尖带
 *    ac 0.12-0.18 × 凸指数 ap 1.6-2.0**（apex abruptly acute——短骤尖凸加
 *    速收窄）—— 半宽 = hw·min(下段弓升, 上段骤尖锥)；
 * ③ **心形基内凹 notch**（base cordate——基部负曲率缺口：中央抛物线凹口
 *    半宽 0.34-0.44·hw × 深 0.10-0.16 叶片段 ⇒ 基生双裂瓣 + 中央凹口——
 *    **族内首个负曲率基结构位**；抛物边界 0.02 平滑 AA）；
 * ④ **微波状缘 absence 锁**（margin slightly undulate [3] 单句——消费距离
 *    不可见不进几何，沿 oph 叶缘锯齿判例；alpha 零缘载波，测试锁）。
 * 弧形平行脉归色层（Nv 6-10 对 + 相位弓弯 arc 0.35——HOS_LEAF_VEIN）。
 * **零 facVnoise 引用是深度材质不挂噪声库的前提**；返回近似符号距离的覆盖
 * 率坡（edge/0.022——大卡 AA 口径，族同值）。out 参三通道无条件覆写
 * （X4000 口径）：hosLw = 叶片段横向归一（0 中脉 → 1 叶缘——弧形脉色层
 * 消费；柄段域 0）/ hosLv = **叶片段局部 bv**（0 叶基 → 1 叶尖——脉域门
 * 控消费；柄段域 0）/ hosLh = 逐卡 hash。**单一变体三档同体**（微波缘
 * absence ⇒ 无 alpha 档差位；档差全在色层）。
 */
const HOS_LEAF_SDF = /* glsl */ `
float hosLeafAlpha(vec2 hosUv, float hosR, out float hosLw, out float hosLv, out float hosLh) {
  hosLw = 0.0; hosLv = 0.0; hosLh = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float hosS = hosUv.x - 0.5; // 卡内横向空间坐标（014.1 修复轮族规范——u [0,1] 卡心居中）
  float hosLn = hosUv.y * ${fmt(1 / FAN_LEAF_SPAN)}; // fan 叶域归一（fan [vBase, vTip] → lv 柄基 0 → 叶尖 1）
  float hosLvN = clamp(hosLn, 0.0, 1.0);
  // 逐卡变奏（aLeafRand 通道）：**柄叶配比直读 rand**（ratio = HOSTA_FAN_LEAF_PARAMS 域直读——3a hostaPetioleRatioOf 同式单源，几何卡全长 = 叶片长 × (1+ratio) 与本 SDF 柄/叶分位逐位一致）+ 柄宽 + 叶片包络四参 + 缺口两参
  float hosH1 = fract(hosR * 7.61);
  float hosPetoRatio = ${fmt(HOS_PETIOLE_RATIO_MIN)} + ${fmt(HOS_PETIOLE_RATIO_SPAN)} * hosR; // 柄/叶片长比 1.2–1.7（HOSTA_FAN_LEAF_PARAMS 直读 rand——3a hostaPetioleRatioOf 同式）
  float hosPf = hosPetoRatio / (1.0 + hosPetoRatio); // 柄段占卡高比 0.545–0.63（柄叶两段分界）
  float hosPetoW = 0.028 + 0.014 * fract(hosH1 * 4.13); // 柄半宽 0.028–0.042（真柄 4–8mm 卡幅折算工程档）
  float hosHwm = 0.44 + 0.04 * fract(hosH1 * 6.17); // 叶片最宽半幅 0.44–0.48（真比例满幅——真叶宽 8–16cm 直配卡宽）
  float hosPk = 0.30 + 0.06 * fract(hosH1 * 3.37); // 卵形峰前位 0.30–0.36（最宽处下 1/3——宽卵形）
  float hosAc = 0.12 + 0.06 * fract(hosH1 * 8.37); // 骤尖带占比 0.12–0.18（apex abruptly acute——短骤尖段）
  float hosAp = 1.60 + 0.40 * fract(hosH1 * 9.13); // 骤尖凸指数 1.6–2.0（端部加速收窄）
  // —— 柄段（直立窄条 + 基部微喇叭——柄束抱合读向；带限于 [0, pf]：上界门外恒负——柄条不贯通叶片段）——
  float hosPetoFlare = hosPetoW * (1.0 + 0.35 * (1.0 - smoothstep(0.0, 0.08, hosLvN)));
  float hosPetoBand = 1.0 - smoothstep(hosPf - 0.02, hosPf + 0.02, hosLvN); // 柄段带门（0.02 平滑 AA）
  float hosPetoEdge = mix(-0.06, hosPetoFlare - abs(hosS), hosPetoBand);
  // —— 叶片段（宽卵心形包络：基肩弓升 ∥ 骤尖锥——min 双侧拼接）——
  float hosBv = clamp((hosLvN - hosPf) / max(1.0 - hosPf, 0.0001), 0.0, 1.0); // 叶片段局部（0 叶基 → 1 叶尖）
  float hosLow = 0.78 + 0.22 * smoothstep(0.0, hosPk, hosBv); // 基肩弓升（cordate 宽肩——基端 78% 起弓）
  float hosTaper = clamp((1.0 - hosBv) / hosAc, 0.0, 1.0); // 骤尖带归一（bv ≤ 1−ac 恒 1 宽平）
  float hosUp = pow(hosTaper, hosAp); // 凸骤尖（apex abruptly acute）
  float hosWidth = hosHwm * min(hosLow, hosUp); // 宽卵包络半宽（峰前位 = 弓升与锥的 min 交点域）
  // —— 心形基内凹（base cordate notch：中央抛物线凹口——基生双裂瓣 + 中央凹口）——
  float hosNw = (0.34 + 0.10 * fract(hosH1 * 7.29)) * hosHwm; // 凹口半宽（0.34–0.44·hw）
  float hosNd = 0.10 + 0.06 * fract(hosH1 * 6.53); // 凹口深（0.10–0.16 叶片段高）
  float hosParab = 1.0 - pow(clamp(abs(hosS) / max(hosNw, 0.0001), 0.0, 1.0), 2.0); // 抛物边界（中央 1 → 凹口缘 0）
  float hosNotchY = hosPf + hosNd * (1.0 - hosPf) * hosParab; // 凹口上界（lv 域抛物线）
  float hosNotchMask = 1.0 - smoothstep(hosNotchY - 0.02, hosNotchY + 0.02, hosLvN); // 凹口内 1（0.02 平滑 AA）
  float hosBladeEdge = hosWidth - abs(hosS);
  hosBladeEdge = mix(hosBladeEdge, -0.06, hosNotchMask); // 缺口裁切（负值 = 缺口内叶面整体切空；中央凹口下方柄条经 max 联合回填）
  // —— 柄叶联合（max——柄条上延贯通中央凹口 = 心形基读向的结构闭合）——
  float hosEdge = max(hosPetoEdge, hosBladeEdge);
  hosLw = clamp(abs(hosS) / max(hosWidth, 0.0001), 0.0, 1.5); // 叶片段横向归一（0 中脉 → 1 叶缘——弧形脉色层消费）
  hosLv = hosBv; // 叶片段局部纵向（脉域门控消费）
  hosLh = hosH1; // 逐卡 hash（变奏色层消费）
  return clamp(hosEdge / 0.022 + 0.5, 0.0, 1.0); // 坡宽 0.022（大卡 AA——三档同步；微波缘 absence：零缘载波）
}
`;

// ── 卵状披针苞 SDF（葶系统卡专用——茎生叶+外苞共域统一；表面/深度共用）──────────────

/**
 * 玉簪葶系统卡覆盖率（茎生叶+外苞**共域统一**——iris 合并裁定同款第二例：
 * 「外苞片卵形或披针形」[1][3] 统一语言对茎生叶同成立〔「苞片状叶」属级
 * 直句 [2][4]——两卡种同形异幅，卡幅差异归 3a〕；uv：u = 卡内横向空间坐标
 * [0,1]；v = 葶系统卡域 [scapeCard] 归一 lv ∈ [0,1] 基 0 → 尖 1）：**
 * 卵状-披针形纺锤包络**（**卵形峰前位 pw 0.55-0.70**——最宽处下 1/3 的
 * 卵形读向〔vs oph/hem 苞片披针峰 0.76-0.90 的前位反向〕+ 纺锤指数
 * 0.70-0.95 宽带〔近叶尺度宽苞〕+ 双端收窄零 floor〔无宽鞘基〕）。外苞
 * 2.5-7cm 族内最大苞（蕾期显著绿件——裁定 4）弱表达位：缘带不建〔志书
 * 无膜质缘句——absence〕，变奏 + shade 承载。逐卡 hash 源 = aLeafRand；
 * 坡宽 0.022。out 参三通道无条件覆写。**单一变体三档同体**。零
 * facVnoise（深度同源红线）。
 */
const HOS_BRACT_SDF = /* glsl */ `
float hosBractAlpha(vec2 hosUv, float hosR, out float hosLw, out float hosLv, out float hosLh) {
  hosLw = 0.0; hosLv = 0.5; hosLh = 0.0; // 无条件覆写基线（X4000 口径）
  float hosS = hosUv.x - 0.5; // 卡内横向空间坐标（族规范）
  float hosLn = (hosUv.y - ${fmt(SCAPE_CARD_BASE)}) * ${fmt(1 / SCAPE_CARD_SPAN)}; // 葶系统卡域归一（茎生叶+外苞共域）
  float hosLvN = clamp(hosLn, 0.0, 1.0);
  // 逐卡变奏：半宽 0.42-0.48（近叶尺度大苞满幅）+ 卵形峰前位 0.55-0.70 + 纺锤指数 0.70-0.95
  float hosH1 = fract(hosR * 8.53);
  float hosHwm = 0.42 + 0.06 * fract(hosH1 * 4.13);
  float hosPw = 0.55 + 0.15 * fract(hosH1 * 6.17); // 卵形峰前位（「卵形」——最宽处下 1/3，vs oph/hem 披针峰反向）
  float hosSp = 0.70 + 0.25 * fract(hosH1 * 5.29); // 纺锤指数（宽带——近叶尺度宽苞腰身）
  // 卵状-披针形纺锤包络（双端收窄零 floor——无宽鞘基）
  float hosEnv = hosHwm * pow(sin(3.14159 * pow(hosLvN, hosPw)), hosSp);
  float hosEdge = hosEnv - abs(hosS);
  hosLw = clamp(abs(hosS) / max(hosEnv, 0.0001), 0.0, 1.5);
  hosLv = hosLvN;
  hosLh = hosH1;
  return clamp(hosEdge / 0.022 + 0.5, 0.0, 1.0); // 坡宽 0.022（大苞 AA——三档同步）
}
`;

// ── 花卡结构核心（单朵卡心锚定——014.10R；表面/深度共用）──────────────────────────

/**
 * 花卡结构核心（**014.10R Step 2 单朵卡心锚定——gardenia/iris/hem 逐字结构**，
 * 朵级真比例第九资产·草本第三例）：hosFSpread = 横向坐标重建保留（方案 A
 * ——s 为位心绝对坐标，表面/深度两材质同名同值）；**hosFSite = 朵位锚定卡
 * uv 中心**——bx = s − s_c、by = (t − v_center)·ASP2〔名义 1/span〕、变奏
 * hash 源 = 散列预处理 fract(s_c·4093.7)（signed 实数散列——CPU/GPU 逐位
 * 一致）、present 恒 1（株级疏布归 3a 人口层〔花位自苞节位零 rng 确定性
 * 派生——总状 sequential 读向的工程位〕；卡级缺席语义废止）。**零
 * facVnoise**（inline ALU——深度同源红线）。v 采原始域坐标（域路由判定
 * v ≥ FLOWER_BASE 依赖）。
 */
const HOS_FLOWER_SITE = /* glsl */ `
// 横向坐标重建（方案 A 保留）：花卡 uv.u = 卡心横向锚 s_c（014.10R Step 2 花木族语义——观花族铺开第九资产；signed 实数，与 aLeafRand 同值双消费），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/花卡宽域中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——3a 外向侧视卡法线恒与 UP 非共线，前提结构性成立；归一分母单源 = HOSTA_FLOWER_CARD_W_MID）。
// 表面/深度两材质同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float hosFSpread(vec3 hosFWPos, vec3 hosFWNrm) {
  return dot(hosFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), hosFWNrm))) / ${fmt(HOSTA_FLOWER_CARD_W_MID)};
}
// 朵位锚定（014.10R Step 2 单朵卡心锚定）：1 卡 = 1 朵（朵级真比例第九例）⇒ 位心 = 卡 uv 中心；
// bx = s − s_c（卡内横向坐标）/ by = (t − v_center)·ASP2（卡心纵向锚 + 名义折算；v 基 = 管基 → v 尖 = 钟口端——合并对账位③）/
// hash 源 = fract(s_c·4093.7) 散列预处理 / present 恒 1（株级疏布归 3a 人口层——卡级缺席语义废止）。
vec4 hosFSite(float hosFS, float hosFT, float hosFPh) {
  float hosFHm = fract(hosFPh * 4093.7); // 散列预处理（s_c signed 实数 → [0,1) 变奏 hash 源；乘法散列 CPU/GPU 逐位一致）
  return vec4(hosFS - hosFPh, (hosFT - ${fmt(HOS_FLOWER_V_CENTER)}) * ${fmt(HOS_FLOWER_V_TO_S)}, hosFHm, 1.0);
}
`;

/**
 * 花卡覆盖率（High 全形——**长管骤扩钟式双段场直接驱动 alpha**，花型谱系
 * 新式第十三式候选）：**纵向双段场**（花轴侧视纵剖面——vs 先例径向面视场
 * 的结构轴差分；by 基 −0.5 = 管基〔花梗端〕→ +0.5 = 钟口端）：
 * - **下半窄管域**（管长占比 tf 0.42-0.55 ⊂ 裁定 3 推定带 40-60%——管半宽
 *   tw 0.030-0.042〔8-11mm 细管〕+ 基部微收 0.82 锥——花梗短 1cm 近葶贴生
 *   不建模记档）；
 * - **上半骤扩钟域**（管-钟接缝骤扩：半宽自 tw 经 pow(u, pe 0.45-0.65)
 *   骤升至钟口 rm 0.195-0.23〔钟口径 5.3-6.2cm ⊂ flowerDiameter 0.058
 *   主锚〕——abruptly bell-shaped 的骤扩指数位）；
 * - **6 裂合生钟口缘**（connate——口缘 3 峰波 sin(3π·bx/rm) 微幅 0.014 ×
 *   口缘带门 smoothstep(0.78, 0.98, bellU)：6 裂片环形分布的侧视投影统计
 *   形〔近缘 3 裂尖读向〕；**裂至基 absence**——微幅缘波零深切，裂片端缘
 *   不分离到基）；
 * - 花长 fl 0.74-0.94 卡幅（涌现 9.99-12.7cm ⊂ 志书 10-13 带——朵级真比
 *   例第九例）。
 * 色通道三路（var / open / mouthCov）不影响 alpha 形状、只乘色——口缘内暗
 * 为色层位（管/钟**二段同相白**——profile 色锚裁定喉部不设键，无段间色差
 * 通道）。out 参三通道无条件覆写（X4000 口径）。零 facVnoise 零 atan（深度
 * 同源红线）。坡宽 0.03（朵缘级——族花卡同档）。
 */
const HOS_FLOWER_ALPHA = /* glsl */ `
float hosFlowerAlpha(vec2 hosFUv, float hosFS, float hosFRand, out float hosVar, out float hosOpen, out float hosMouthCov) {
  hosVar = 0.5; hosOpen = 1.0; hosMouthCov = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float hosFT = hosFUv.y; // 原始域坐标（域路由判定依赖）
  float hosFPh = hosFUv.x; // 卡心横向锚 s_c（014.10R Step 2 几何冻结契约；signed 实数）
  vec4 hosFSi = hosFSite(hosFS, hosFT, hosFPh);
  float hosBx = hosFSi.x; // 卡内横向坐标（侧视纵剖面横向轴）
  float hosBy = hosFSi.y; // 卡内纵向坐标（管基 −0.5 → 钟口端 +0.5——花轴沿卡长轴）
  float hosHm = hosFSi.z;
  // 朵级谱位（同花深浅双谱——aLeafRand 统计谱）
  hosVar = hosFSi.w * clamp(0.35 + (fract(hosHm * 4.13) - 0.5) * 0.70 + (fract(hosHm * 6.37) - 0.5) * 0.30, 0.0, 1.0);
  // 开/蕾二态人口门（bloomOpenCount/花位 单源派生 fraction = ${fmt(HOS_BLOOM_OPEN_FRACTION)}——hash top fraction 位为开相；**色变位非形态位**——形态归 3a 卡内容路由；夜开高比端 20/40）
  hosOpen = step(1.0 - ${fmt(HOS_BLOOM_OPEN_FRACTION)}, fract(hosHm * 7.77 + 0.21));
  // —— 纵向几何帧（朵级真比例：花长 fl ⊂ 卡幅 + 管占比 tf + 管半宽 tw + 钟口半宽 rm + 骤扩指数 pe）——
  float hosFl = 0.74 + 0.20 * fract(hosHm * 5.19); // 花长 0.74–0.94 卡幅（涌现 9.99–12.7cm ⊂ 志书 10–13cm）
  float hosTf = 0.42 + 0.13 * fract(hosHm * 3.67); // 管长占比 0.42–0.55（下半窄管推定带 40–60% 中段——雄蕊贴生段 15–20mm 锚互证）
  float hosTw = 0.030 + 0.012 * fract(hosHm * 8.53); // 管半宽 0.030–0.042（8–11mm 细管）
  float hosRm = 0.195 + 0.035 * fract(hosHm * 7.41); // 钟口半宽 0.195–0.23（钟口径 5.3–6.2cm ⊂ flowerDiameter 0.058 主锚）
  float hosPe = 0.45 + 0.20 * fract(hosHm * 4.77); // 骤扩指数 0.45–0.65（abruptly bell-shaped——管-钟接缝骤扩）
  float hosBy0 = -0.5 * hosFl; // 管基（花梗端——花梗 1cm 近葶贴生不建模）
  float hosBy1 = 0.5 * hosFl; // 钟口端
  float hosByJ = hosBy0 + hosTf * hosFl; // 管-钟接缝
  // —— 下半窄管域（基部微收 0.82 锥——花被基窄瘦读向）——
  float hosTubeU = clamp((hosBy - hosBy0) / max(hosByJ - hosBy0, 0.0001), 0.0, 1.0);
  float hosTubeW = mix(hosTw * 0.82, hosTw, hosTubeU);
  // —— 上半骤扩钟域（pow 骤扩：接缝 tw → 钟口 rm）——
  float hosBellU = clamp((hosBy - hosByJ) / max(hosBy1 - hosByJ, 0.0001), 0.0, 1.0);
  float hosBellW = mix(hosTw, hosRm, pow(hosBellU, hosPe));
  float hosHalfW = mix(hosTubeW, hosBellW, step(hosByJ, hosBy)); // 纵向双段场（管 ∥ 钟按接缝切换）
  // —— 6 裂合生钟口缘（connate：口缘 3 峰微幅波 × 口缘带门——裂至基 absence：微幅缘波零深切）——
  float hosRim = 0.014 * sin((hosBx / max(hosRm, 0.0001)) * 9.42478 + hosHm * 6.28318); // 9.42478 = 3π（3 峰波——6 裂片环形分布的侧视投影统计形）
  float hosRimGate = smoothstep(0.78, 0.98, hosBellU); // 口缘带门（管段与钟主体不受缘波）
  float hosEdge = hosHalfW - abs(hosBx) + hosRim * hosRimGate;
  // —— 色层覆盖通道（不影响 alpha——色层位）——
  hosMouthCov = hosFSi.w * smoothstep(0.70, 0.92, hosBellU); // 口缘内暗带（钟口开孔微暗读向——近缘内域单调升带，High only 色层）
  // alpha = 双段场唯一驱动（色层不进 disc：族判例）
  float hosDisc = mix(-1.0, hosEdge, hosFSi.w);
  return clamp(hosDisc / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（朵缘级——族花卡同档）
}
`;

/**
 * 花卡覆盖率（Mid/Low 简版）：alpha 核心 = **双段剪影粗形**（管段加宽带
 * 〔tw×1.35〕∪ 钟段椭圆〔rx = rm×0.92 / ry = 钟段半高×0.95〕——max 联
 * 合；双层场/口缘波/口内暗随档去）；色通道降为二态统计（**开/蕾二态统计
 * 保留**——夜开盛花葶阵读向的远距主承载 + var 双谱位）。深度材质三档
 * 同体取用本版。
 */
const HOS_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float hosFlowerAlpha(vec2 hosFUv, float hosFS, float hosFRand, out float hosVar, out float hosOpen, out float hosMouthCov) {
  hosVar = 0.5; hosOpen = 1.0; hosMouthCov = 0.0; // 中性（近景子域随档去）
  float hosFT = hosFUv.y;
  float hosFPh = hosFUv.x;
  vec4 hosFSi = hosFSite(hosFS, hosFT, hosFPh);
  float hosBx = hosFSi.x;
  float hosBy = hosFSi.y;
  float hosHm = hosFSi.z;
  float hosFl = 0.74 + 0.20 * fract(hosHm * 5.19);
  float hosTf = 0.42 + 0.13 * fract(hosHm * 3.67);
  float hosTw = 0.030 + 0.012 * fract(hosHm * 8.53);
  float hosRm = 0.195 + 0.035 * fract(hosHm * 7.41);
  float hosBy0 = -0.5 * hosFl;
  float hosBy1 = 0.5 * hosFl;
  float hosByJ = hosBy0 + hosTf * hosFl;
  // 双段剪影：管段加宽带 ∥ 钟段椭圆（max 联合）
  float hosTubeEdge = hosTw * 1.35 - abs(hosBx); // 管段（加宽——远读竖线层）
  float hosCyc = (hosByJ + hosBy1) * 0.5; // 钟心
  float hosRy = (hosBy1 - hosByJ) * 0.5; // 钟段半高
  float hosSimpD = length(vec2(hosBx, (hosBy - hosCyc) * (hosRm / max(hosRy, 0.0001)))); // 椭圆折算圆距
  float hosBellEdge = hosRm * 0.92 - hosSimpD; // 钟段椭圆（rx = rm·0.92）
  float hosEdge = max(hosTubeEdge, hosBellEdge);
  // 双谱位 + 开/蕾二态统计保留（远读白花层主承载）
  hosVar = hosFSi.w * clamp(0.35 + (fract(hosHm * 4.13) - 0.5) * 0.70 + (fract(hosHm * 6.37) - 0.5) * 0.30, 0.0, 1.0);
  hosOpen = step(1.0 - ${fmt(HOS_BLOOM_OPEN_FRACTION)}, fract(hosHm * 7.77 + 0.21));
  float hosDisc = mix(-1.0, hosEdge, hosFSi.w);
  return clamp(hosDisc / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 四路域路由 + 实心守卫（冠卡影深度材质）：**v < 3.0 宽卵心形叶
 * SDF〔fan 域〕/ [3.0, 6.0) 卵状披针苞 SDF〔葶系统卡域〕/ [6.0, 7.0) 葶管
 * 实心〔守卫赋值 1.0〕/ v ≥ 7.0 花卡 SIMPLE alpha〔花域〕**（域守卫 + rand
 * 守卫双保险——叶/苞卡域 rand 判零 = 管组 aLeafRand 恒 0 实心守卫〔platanus
 * 恒等 attribute 先例〕；**花卡域 rand 守卫 = abs 判零**〔014.10R Step 2
 * ——花卡 rand = 卡心横向锚 s_c 为 signed 实数，负锚卡不误判实心〕）。
 * **不随 preset 分叉**（两卡共享深度链——foliage 几何下葶系统/花域分支 =
 * 无害死码）。单返回形态 + 声明处初始化（T021.8 X4000 修复口径——初值
 * 1.0 = 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。域序结构性锁定
 * （tube = emitBarkDomainTube 原生 [6.0,6.97] ⇒ 花恒后置——合并对账位①）。
 */
const HOS_DEPTH_ALPHA = /* glsl */ `
float hosDepthAlpha(vec2 hosUv, float hosRand) {
  float hosD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；未匹配域 → 守卫方向实心）
  if (hosUv.y < ${fmt(V_LEAF_SCAPE)}) {
    float hosDLw = 0.0; float hosDLv = 0.0; float hosDLh = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    hosD = mix(1.0, hosLeafAlpha(vec2(hosUv.x, hosUv.y), hosRand, hosDLw, hosDLv, hosDLh), step(0.0001, hosRand)); // fan 叶卡宽卵心形裁切（域 + rand 双守卫）
  } else if (hosUv.y < ${fmt(TUBE_BASE)}) {
    float hosDBw = 0.0; float hosDBv = 0.5; float hosDBh = 0.0; // 哑元 out 参
    hosD = mix(1.0, hosBractAlpha(vec2(hosUv.x, hosUv.y), hosRand, hosDBw, hosDBv, hosDBh), step(0.0001, hosRand)); // 葶系统卡卵状披针裁切（域 + rand 双守卫）
  } else if (hosUv.y < ${fmt(FLOWER_BASE)}) {
    hosD = 1.0; // 葶管实心（光滑圆截面管无裁切——emitBarkDomainTube 皮域原生实心〔D49 #4〕）
  } else {
    float hosDVar = 0.5; float hosDOpen = 1.0; float hosDM = 0.0; // 哑元 out 参（色通道哑元——影 pass 不吃花级账）
    hosD = mix(1.0, hosFlowerAlpha(vec2(hosUv.x, hosUv.y), hosFSpread(vTreePos, vCardNrm), hosRand, hosDVar, hosDOpen, hosDM), step(0.0001, abs(hosRand))); // 花卡裁切（SIMPLE 三档同体；abs 判零——s_c signed）
  }
  return hosD;
}
`;

// ── 叶域体（fan 叶卡骨架）────────────────────────────────────────────────────────

/** 宽卵心形叶卡头（<map_fragment> 后注入；u = 卡内横向坐标 / v 域原始坐标——冻结 uv 契约消费） */
const hosLeafHead = (baseColor: string): string => /* glsl */ `
// hosta:leaf —— 宽卵心形叶 SDF 裁切 + 基色（柄叶两段卡内两域——裁定 1；卡内横向坐标〔卡心居中〕+ v 域原始坐标——冻结 uv 契约消费；逐卡 hash 源 = vLeafRand〔hosLh 域〕）
float hosLw; float hosLv; float hosLh;
float hosAlpha = hosLeafAlpha(vUv, vLeafRand, hosLw, hosLv, hosLh);
diffuseColor.a = hosAlpha;
hosCardAlpha = hosAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${baseColor}; // 基色（绝对赋值；fan 叶 = leaf 亮绿-莱姆绿——色锚单源）
`;

/** 逐卡变奏（SDF 逐卡 hash hosLh 域——hue 中心阻尼式 ∥ luma 单边式：**色相
 * 两端钳绿轴·莱姆绿域限幅**（冷绿 ↔ 莱姆——暖端 (1.03, 1.01, 0.97) R−B
 * 上探 ≤ +6%〔基色 R−B = 77 已族内最黄尾——变奏禁再外推黄端：lime-green
 * 直读域内摆幅；vs iris 暖端 +14% / hem +6% 的限幅档〕）+ 明度 ±6%〔亮绿
 * 域变奏幅度——luma 168 高亮端的微差读向〕） */
const HOS_LEAF_VAR = /* glsl */ `
float hosHueT = 0.5 + (fract(hosLh * 5.317 + 0.37) - 0.5);
vec3 hosHue = mix(vec3(0.96, 1.00, 1.04), vec3(1.03, 1.01, 0.97), hosHueT);
float hosLuma = 0.94 + 0.12 * fract(hosLh * 7.113 + 0.19);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.11m
 *  ≈ 丛幅 1/4.5〔中丛幅 ~0.5m 工程带——iris 0.17/0.39×4 同比换算〕；采样
 * 偏移与先例去相关） */
const HOS_LEAF_CLUMP = /* glsl */ `
hosClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.53, vTreePos.y * 1.9 - vTreePos.z * 0.47) * 9.0 + vec2(51.3, 77.7));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 ≈0.065m 工程占位锚
 *  〔0.59m 锚等比 0.11——fan 基盘密生带；hem 0.12/1.075 同比〕；带宽 0.22
 *  ≈ 叶丛主体带 0.05-0.30m〔叶丛高 30-60cm 折减后〕；3c 实测同步轮回调位） */
const HOS_LEAF_SHADE = /* glsl */ `
float hosShade = clamp((vTreePos.y - 0.065) / 0.22, 0.0, 1.0); // 丛冠基 ≈0.065m 工程占位（0.59m 锚等比——3c 未出实测占位保留，同步轮回调位见模块头）
`;

/** High 专属：**弧形平行脉**（veins in 6-10 pairs 志书双源直句——**真实
 *  脉对数带** Nv 6-10 × 弓弯相位 arc 0.35 × 幅值 0.032 弱-中档 × 叶片段
 *  域门控。**相位弓弯载波**：cos(π·(Nv·lw − 0.35·sin(π·bv)))——载波相位
 *  沿 bv 正弦偏移 ⇒ 条纹中段外弓 = curving arches 的相位式统计形（免
 *  atan；vs 先例直出 cos(π·Nv·lw) 平行纵脉——脉语言族内首例弧形端）。
 *  纯 ALU。 */
const HOS_LEAF_VEIN = /* glsl */ `
float hosVNv = 6.0 + 4.0 * fract(hosLh * 3.71); // 弧形脉对数密度带（「具6-10对侧脉」双源直句——真实脉对数逐卡变奏；记档：逐脉不复刻）
float hosVArc = 0.35 * sin(3.14159 * hosLv); // 弓弯相位偏移（中段峰——弧拱 curving arches）
float hosVein = cos(3.14159 * (hosVNv * hosLw - hosVArc)); // 弧形平行脉载波（相位弓弯——条纹中段外弓的弧形读向）
float hosVGate = smoothstep(0.04, 0.12, hosLw) * (1.0 - smoothstep(0.82, 1.0, hosLw)) * smoothstep(0.10, 0.20, hosLv) * (1.0 - smoothstep(0.72, 0.86, hosLv)); // 弧形脉域门控（叶片段中域——避开心形基缺口带与骤尖段）
`;

/** fan 叶 High：合成（叶团乘子 + 弧形脉微载波；**两面无二面色差**——志书
 * 无背面色句 hem 同判，背面仅糙度 +0.04 物理面处理） */
const HOS_LEAF_MUL_HIGH = /* glsl */ `
vec3 hosMul = hosHue * hosLuma * (0.78 + 0.22 * hosShade) * (0.94 + 0.10 * hosClumpR); // shade 地板 0.78（沿先例宏距暗叶可读性口径）
hosMul *= vec3(1.0 + hosVein * hosVGate * 0.032); // 弧形平行脉微载波（弱-中档 ×0.032——弧形脉首例）
diffuseColor.rgb *= hosMul;
`;

/** fan 叶 Mid/Low：合成（去叶团/弧形脉——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const HOS_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 hosMul = hosHue * hosLuma * (0.78 + 0.22 * hosShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= hosMul;
`;

/** fan 叶域体组装（基色 = leaf 亮绿-莱姆绿；档位差在色层段） */
const fanLeafBody = (level: ProceduralLevel): string =>
  level === 'high'
    ? hosLeafHead(v3(leafLinear)) + HOS_LEAF_VAR + HOS_LEAF_CLUMP + HOS_LEAF_SHADE + HOS_LEAF_VEIN + HOS_LEAF_MUL_HIGH
    : hosLeafHead(v3(leafLinear)) + HOS_LEAF_VAR + HOS_LEAF_SHADE + HOS_LEAF_MUL_SIMPLE;

/** 葶系统卡合成（变奏 + shade——茎生叶+外苞共域统一：卵状披针 SDF + 苞绿
 * 基色〔合并对账记档④〕；缘带不建〔absence〕，变奏 + shade 承载；三档
 * 同体） */
const bractCardBody = (): string => /* glsl */ `
// hosta:bract —— 卵状披针 SDF 裁切 + 基色（茎生叶+外苞共域统一〔iris 合并裁定同款〕；u = 卡内横向坐标 + v 域原始坐标）
float hosLw; float hosLv; float hosLh;
float hosAlpha = hosBractAlpha(vUv, vLeafRand, hosLw, hosLv, hosLh);
diffuseColor.a = hosAlpha;
hosCardAlpha = hosAlpha;
diffuseColor.rgb = ${v3(bractLinear)}; // 苞绿基色（绝对赋值——色锚单源；外苞 40 > 茎生叶 10 多数档）
${HOS_LEAF_VAR}${HOS_LEAF_SHADE}vec3 hosMul = hosHue * hosLuma * (0.80 + 0.20 * hosShade); // 大苞变奏 + shade（弱表达位）
diffuseColor.rgb *= hosMul;
`;

// ── 花域体（default 卡专属段）──────────────────────────────────────────────────

/** 花域头（alpha 调用——方案 A 横向重建 + 卡心锚定；三档同体头——档差在 hosFlowerAlpha 变体） */
const HOS_FLOWER_HEAD = /* glsl */ `
// hosta:flower —— 朵级长管骤扩钟花卡 SDF 裁切（方案 A 横向重建 + 卡心锚定〔014.10R Step 2 第九资产〕——花卡域，冻结 v 契约消费；u = 卡心横向锚 s_c；v 基 = 管基 → v 尖 = 钟口端）
float hosVar; float hosOpen; float hosMouthCov;
float hosFAlpha = hosFlowerAlpha(vUv, hosFSpread(vTreePos, vCardNrm), vLeafRand, hosVar, hosOpen, hosMouthCov);
diffuseColor.a = hosFAlpha;
hosCardAlpha = hosFAlpha; // 跨 include 域变量（透光消费）
hosFWarmM = mix(0.45, 1.0, hosOpen); // 白端短波吸收罩（014.10R warm——开朵白瓣全罩 1.0 / 蕾淡绿白份额 0.45 部分罩；gardenia 蕾盘白芯同判）
`;

/** 花域色合成·High（**白二段同相 + 开/蕾二态 + 口缘内暗**——色锚常量 =
 *  HOSTA_PRESET_COLOR_ANCHORS 单源直进 GLSL 绝对赋值〔profile 上游〕；
 * 蕾淡绿 = flowerWhite×bract 0.55 冻结表派生〔零新 hex〕；二段同相白
 * 〔管/钟无色差——profile 色锚裁定喉部不设键〕） */
const HOS_FLOWER_COLOR = /* glsl */ `
// 开/蕾二态色变（蕾淡绿 → 开纯白——夜开盛花人口 20/40；色变位非形态位〔形态归 3a 卡内容路由〕）
vec3 hosOpenCol = ${v3(flowerWhiteLinear)} * (0.92 + 0.14 * hosVar); // 开花纯白（同花深浅双谱——aLeafRand 统计谱 luma 微差）
vec3 hosBudCol = mix(${v3(flowerWhiteLinear)}, ${v3(bractLinear)}, 0.55); // 蕾淡绿（冻结表派生——白份额 0.45 + 苞绿 0.55 的淡绿蕾读向）
vec3 hosFCol = mix(hosBudCol, hosOpenCol, hosOpen);
hosFCol = mix(hosFCol, hosFCol * vec3(0.88, 0.88, 0.90), hosMouthCov * 0.5); // 口缘内暗（钟口开孔微暗——High only 弱档；微冷不破白身份）
diffuseColor.rgb = hosFCol;
`;

/** 花域色合成·Mid/Low 简版（二态统计 + 白主调谱位——夜开白花层的远距主承载；
 * 口内暗/管基暗近景子域随档去〔族判例〕） */
const HOS_FLOWER_COLOR_SIMPLE = /* glsl */ `
vec3 hosFCol = mix(mix(${v3(flowerWhiteLinear)}, ${v3(bractLinear)}, 0.55), ${v3(flowerWhiteLinear)} * (0.94 + 0.10 * hosVar), hosOpen); // 开/蕾二态远读统计（与 High 双谱底同锚）
diffuseColor.rgb = hosFCol;
`;

/** 背光透射·default（<opaque_fragment> 前注入 outgoingLight）。**fan 叶域
 *  0.32 草质薄叶最高透端**（值域链：camellia 0.18 厚革质 < nerium 0.185 <
 *  syringa 0.192 < nandina 0.24 薄革 < oph 0.28 < iris 0.30 ＝ hem 0.30
 *  草质带 < **本例 0.32 大而薄心形叶最高透端**——族内最大叶面积的薄叶高
 *  透读向）+ 莱姆绿透光色；葶系统卡 0.24 草质；花域 **0.16 蜡质薄瓣微透**
 *  （gardenia 0.20 蜡质白厚瓣 < 本例 0.16 蜡质白薄质——「waxy white」+
 *  「薄质」双读向带）+ 暖白透光色（gardenia 同款）。
 */
const HOS_TRANSLUCENCY_DEFAULT = /* glsl */ `
// hosta:canopy —— 背光透射（域分档 v 路由：fan 叶域 0.32 草质薄叶最高透 / 葶系统卡 0.24 / 花域 0.16 蜡质薄瓣微透）
#if NUM_DIR_LIGHTS > 0
  float hosBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float hosTransVar = 0.55 + 0.45 * fract(vLeafRand * 9.137 + 0.53); // 逐卡透光强度变奏（main 顶层声明：跨 include 域可见）
  if (vUv.y >= ${fmt(FLOWER_BASE)}) {
    outgoingLight += vec3(1.00, 0.96, 0.88) * directionalLights[0].color * pow(hosBackF, 3.0) * hosTransVar * hosCardAlpha * 0.16; // 花域蜡质薄瓣微透（暖白——waxy white 逆光）
  } else if (vUv.y >= ${fmt(V_LEAF_SCAPE)}) {
    outgoingLight += vec3(0.58, 0.86, 0.28) * directionalLights[0].color * pow(hosBackF, 3.0) * hosTransVar * hosCardAlpha * 0.24; // 葶系统卡草质透
  } else {
    outgoingLight += vec3(0.72, 0.92, 0.24) * directionalLights[0].color * pow(hosBackF, 3.0) * hosTransVar * hosCardAlpha * 0.32; // fan 叶域草质薄叶最高透（莱姆绿透光色——大而薄心形叶）
  }
#endif
`;

/** foliage 版透射（fan 叶域 only——葶系统/花域分支不编译；canopy 单式取叶域 0.32——3c 转录源） */
const HOS_TRANSLUCENCY_FOLIAGE = /* glsl */ `
// hosta:canopy:foliage —— 背光透射（fan 叶域 only——foliage 卡零葶系统）
#if NUM_DIR_LIGHTS > 0
  float hosBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float hosTransVar = 0.55 + 0.45 * fract(vLeafRand * 9.137 + 0.53);
  outgoingLight += vec3(0.72, 0.92, 0.24) * directionalLights[0].color * pow(hosBackF, 3.0) * hosTransVar * hosCardAlpha * 0.32;
#endif
`;

// ── 花域 alphatest fwidth 距离侵蚀补偿（014.10R 观花族公共修强制消费——default canopy 专属）────

/**
 * alphatest_fragment 花域补偿替换块（A2C 分支域限定改写——**gardenia/iris/
 * hem 实现逐字复制〔域门常量改本资产花域 vBase = 7.0 冻结值派生〕**，观花
 * 族公共修消费第九资产）：three r0.186 原式 `smoothstep(alphaTest,
 * alphaTest + fwidth(α), α)` 的窗以 0.5 为下阈、随 fwidth 上展——朵
 * @近帧物理亚像素时 quad 级 w = fwidth(α) ≈ 1-2 ⇒ 平区 α=1 覆盖率被压到
 * 0.16-0.26 = 天空幽灵（gardenia Step 2 读数同型——白瓣 × 透空 = 冷灰蓝
 * 幽灵，hosta 白花同判直接适用）。补偿 = **对称窗 + 窗宽钳 1**（平区恒满
 * 覆盖 / 边缘恒半覆盖 = AA 判定中心 = 硬阈中心 = 影 pass 中心——Color/
 * Depth 裁切语义一致 / AA 带屏宽 ≤1px）。非花域（vUv.y < 7.0——fan 叶/
 * 葶系统卡）保持 r0.186 原式逐位。fwidth 在顶层均匀控制流求值（域路由
 * step 非 if）；`#else` 硬阈分支与原 chunk 逐句一致。注入方式 =
 * **applyTreeFadeDither 之后的第三层 hook 包装**（fade append-only 先行
 * 保留 include 行，本层随后替换——顺序结构性）。default 三档专属。缓存键
 * 追加 '+fat'。
 */
const HOS_ALPHATEST_FLOWER_COMP = /* glsl */ `
#ifdef USE_ALPHATEST
  #ifdef ALPHA_TO_COVERAGE
    float hosFwRaw = fwidth(diffuseColor.a);
    float hosFwAA = min(hosFwRaw, 1.0); // 窗宽钳 1（AA 带屏宽 ≤1px 的物理上界）
    diffuseColor.a = mix(
      smoothstep(alphaTest, alphaTest + hosFwRaw, diffuseColor.a), // 非花域：r0.186 原式逐位（花域起点以下——叶/葶系统卡 AA 零影响）
      smoothstep(alphaTest - 0.5 * hosFwAA, alphaTest + 0.5 * hosFwAA, diffuseColor.a), // 花域：对称窗（花域起点以上——平区恒满覆盖 + 边缘恒半覆盖）
      step(${fmt(FLOWER_BASE)}, vUv.y)); // 冻结 v 契约域路由（非 if——fwidth 顶层均匀控制流）
    if (diffuseColor.a == 0.0) discard;
  #else
    if (diffuseColor.a < alphaTest) discard;
  #endif
#endif
`;

/** 花域补偿缓存键后缀（014.10R 观花族公共修——program 内容变化即键变） */
const HOS_ALPHATEST_COMP_KEY = '+fat';

// ── 花域白端短波吸收（014.10R warm 层——herb 族首个强制消费；default canopy 专属第四层 hook）────

/**
 * 白瓣短波吸收注入块（`<lights_fragment_end>` 行后 append——include 行保留；
 * **gardenia GARD_FLOWER_WARM_ABSORB 逐字结构跨族移植**）：reflectedLight.
 * **indirectDiffuse（主账）+ indirectSpecular（镜面同罩——蜡面天空镜反不
 * 读冷蓝）** 施短波吸收/暖白环境响应 ramp **vec3(1.8, 0.7, 0.16)**（r 暖白
 * 补偿 / g 温和衰减 / b 强衰减——蜡质短波吸收随频率单调的物理序；"waxy
 * white blooms" NC State 蜡质直句）。物理叙事 + 实测幅度依据见 gardenia
 * 模块头【白瓣蜡质短波吸收】节（day 预设天空 IBL 蓝谱与直射近等强——白
 * albedo 对环境谱全谱吸收致冷白 b−r +38 ≈ 天空族远读混辨；**hosta 为 herb
 * 族首个白花卡资产——iris/hem「结构性免疫」记档后的首个强制消费兑现**）。
 * **域限定**：白端罩 hosFWarmM = mix(0.45, 1.0, open)（开朵白瓣全罩 + 蕾
 * 淡绿白份额 0.45 部分罩——蕾色 = 白×0.45 混合的白 albedo 份额；
 * gardenia 蕾盘白芯同判）——叶域罩恒 0 零影响。**直射两项零触碰**。
 * default 三档专属（foliage 花域分支不编译 + 罩恒 0 零声明 = 程序零花域
 * 痕迹；深度材质纯色路零涉）。缓存键 '+warm'（default 三档 →
 * +dither+fat+warm）。
 */
const HOS_FLOWER_WARM_ABSORB = /* glsl */ `
// hosta 白瓣蜡质短波吸收（014.10R——herb 族首个强制消费）——花域白端罩 hosFWarmM 上间接光（漫射主账 + 镜面同罩）短波衰减（day 天空 IBL 蓝谱的资产材质面暖白恢复；叶域罩恒 0 零影响；直射零触碰）
reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, reflectedLight.indirectDiffuse * vec3(1.8, 0.7, 0.16), hosFWarmM);
reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, reflectedLight.indirectSpecular * vec3(1.8, 0.7, 0.16), hosFWarmM);
`;

/** 白瓣短波吸收缓存键后缀（014.10R——program 内容变化即键变） */
const HOS_WARM_ABSORB_KEY = '+warm';

// ── 葶管（实心组）配方主体（<map_fragment> 后注入）──────────────────────────────

/** 葶管域：平滑低纹理微变 ±4%（High/Mid 共用——**皮语言组不设**的材质侧
 *  落位：葶面即材质色〔葶无色直句 Inferred 工程档〕；无枝龄门控〔当季单轴
 *  无老化段——iris/hem/oph 同判第四例〕；零沟脊/零皮孔/零毛被〔光滑 +
 *  细圆截面亚像素判例〕；Low 保留面的唯一采样） */
const HOS_SCAPE_TONE = /* glsl */ `
float hosTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(31.7, 93.5)); // 平滑低纹理微变 ±4%（葶面光滑——零皮孔零沟脊零毛被；偏移盐与先例去相关）
`;

/** High：合成（平滑微变 + 基部微暗——0.05-0.25m 近丛带 = 0.59m 锚等比〔hem
 *  0.10-0.42/1.075 同比〕低调弱档） */
const HOS_SCAPE_MUL = /* glsl */ `
vec3 hosScapeMul = vec3(0.96 + 0.08 * hosTone); // 平滑微变
hosScapeMul *= mix(vec3(1.0), vec3(0.90, 0.91, 0.90), (1.0 - smoothstep(0.05, 0.25, vTreePos.y)) * 0.35); // 基部微暗（0.05–0.25m 近丛带——0.59m 锚等比〔hem 0.10–0.42/1.075 同比〕，低调弱档）
diffuseColor.rgb *= hosScapeMul;
`;

/** Mid：合成（平滑微变——基部微暗随档去） */
const HOS_SCAPE_MUL_MID = /* glsl */ `
vec3 hosScapeMul = vec3(0.96 + 0.08 * hosTone);
diffuseColor.rgb *= hosScapeMul;
`;

/** Low：合成（色调均值化，零噪声采样） */
const HOS_SCAPE_MUL_LOW = /* glsl */ `
diffuseColor.rgb *= vec3(1.0); // 色调均值化（±4% 微变远距不可辨；葶绿单色 = 远距竖线剪影项）
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（三卡域 v 路由——fan 宽卵心形叶卡〔柄叶两段〕∥ 葶系统卡〔茎生
 * 叶+外苞共域：卵状披针 SDF + 苞绿〕∥ 朵级长管骤扩钟花卡〔新式第十三式〕）。
 * preset 双路由（冻结接口）：缺省/'default'/未知 id = default **夜开盛花身份
 * 卡**（观花子域卡序反转跨族第十一例·herb 第四例——散布恒 default 即盛花；
 * **三卡域全配方**）；'foliage' = 纯叶生长季丛簇态（**fan 叶域 only 配方
 * ——葶系统全链路由结构性关闭由几何保证，材质键控兜底**：v ≥ 3.0 分支
 * 全部不编译；落叶宿根——foliage 卡非全年有效〔profile 裁定 6 注记〕）。
 * level 分档（缺省 'high'）：Mid = 花域 SIMPLE + 去叶团/弧形脉（**透射
 * High/Mid 保留**——逆光草质薄叶中距读向）；Low = 花域 SIMPLE + 去透射，
 * 片元零噪声。**叶/苞 SDF 单变体三档同体**（微波缘 absence ⇒ 无 alpha 档
 * 差位——档差全在色层）。风动三档两卡同源不动（快颤三档经 uv.y 域阈值
 * 3.0/7.0 卡种路由——fan 宽卵大卡大摆幅档）。底参：default 基色
 * HOSTA_FLOWER_WHITE_COLOR 花白（default 主读向白花身份——记账位，GLSL
 * 域内绝对赋值）/ foliage HOSTA_LEAF_CARD_COLOR 亮绿 / m 0 / r **0.40
 * 光泽档**（"glossy" NC State + 照片 slightly glossy 双读——光泽叶面族内
 * 最亮档〔vs 族先例 0.46 光滑微泽〕；花域 0.52 经 roughnessmap 注入覆写）/
 * DoubleSide（卡面双面可见——背面糙度 +0.04 物理面处理）/ alphaTest 0.5 +
 * alphaToCoverage（SDF 裁切）。构造色为记账位（GLSL 域内绝对赋值）。
 */
export function createHostaCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: HostaMaterialPresetId = preset === 'foliage' ? 'foliage' : 'default';
  const isDefault = presetId === 'default';
  const material = new THREE.MeshStandardMaterial({
    color: isDefault ? HOSTA_FLOWER_WHITE_COLOR : HOSTA_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = profile 单源）
    metalness: 0,
    roughness: 0.40, // 光泽面（"glossy" NC State——亮绿莱姆叶光泽档；族先例 0.46 光滑微泽的上探档）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const flowerAlpha = level === 'high' ? HOS_FLOWER_ALPHA : HOS_FLOWER_ALPHA_SIMPLE; // 长管骤扩钟双段场全形只在近景 High
  const flowerColor = level === 'high' ? HOS_FLOWER_COLOR : HOS_FLOWER_COLOR_SIMPLE; // 开/蕾二态统计 Mid/Low（远读白花层主承载）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl·roughness·lights 消费——块外声明防作用域遮蔽）；
  // hosFWarmM 仅 default（014.10R warm 白端短波吸收罩——花域分支赋值 / lights_fragment_end 后消费；
  // foliage 无花域分支零消费零声明 = 程序零花域痕迹）
  const domainVars = isDefault
    ? 'float hosCardAlpha = 1.0; float hosClumpR = 0.5; float hosFWarmM = 0.0; // 透光 alpha / 叶团 / 白端短波吸收罩（014.10R——叶域恒 0）\n'
    : 'float hosCardAlpha = 1.0; float hosClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isDefault
    ? /* glsl */ `
// hosta:canopy —— 三卡域 v 路由（fan 宽卵心形叶卡〔柄叶两段〕∥ 葶系统卡〔茎生叶+外苞共域〕∥ 花卡——阈值 ${fmt(V_LEAF_SCAPE)}/${fmt(FLOWER_BASE)} 冻结 v 契约派生；夜开盛花身份卡全链；卡种 uv 契约分立：叶/葶系统卡 u = 卡内空间坐标〔014.1 族规范〕/ 花卡 u = 卡心横向锚 s_c〔014.10R Step 2〕+ 方案 A 横向重建）
${domainVars}if (vUv.y >= ${fmt(FLOWER_BASE)}) {
${HOS_FLOWER_HEAD}${flowerColor}
} else if (vUv.y >= ${fmt(V_LEAF_SCAPE)}) {
${bractCardBody()}
} else {
${fanLeafBody(level)}
}`
    : /* glsl */ `
// hosta:canopy:foliage —— fan 叶域 only（纯叶生长季丛簇态——葶系统全链结构性关闭由几何保证，v ≥ ${fmt(V_LEAF_SCAPE)} 分支不编译 = 材质键控兜底；fan 叶域 GLSL 与 default 逐字同源——叶色两卡同源冻结；u = 卡内横向坐标〔族级契约〕）
${domainVars}${fanLeafBody(level)}`;
  // 两面糙度差（背面 +0.04 物理面处理）全档保留——两面无二面色差〔absence——hem 同判〕糙度微差非色差
  const leafRoughHigh = 'clamp(0.40 + (hosClumpR - 0.5) * 0.04 + (1.0 - float(gl_FrontFacing)) * 0.04, 0.05, 1.0)';
  const leafRoughSimple = 'clamp(0.40 + (1.0 - float(gl_FrontFacing)) * 0.04, 0.05, 1.0)';
  const leafRough = level === 'high' ? leafRoughHigh : leafRoughSimple;
  const roughness = isDefault
    ? `if (vUv.y >= ${fmt(FLOWER_BASE)}) {
  roughnessFactor = 0.52; // 蜡质白薄瓣微泽（waxy+薄质双读向带——gardenia 0.41 蜡厚瓣与 hem 0.68 薄瓣之间）
} else if (vUv.y >= ${fmt(V_LEAF_SCAPE)}) {
  roughnessFactor = 0.50; // 草质大苞（近叶尺度苞微哑端）
} else {
  roughnessFactor = ${leafRough}; // fan 叶域：${level === 'high' ? '叶团糙度 + ' : ''}光泽面 0.40 + 背面微糙 +0.04（glossy）
}`
    : `roughnessFactor = ${leafRough}; // fan 叶域：${level === 'high' ? '叶团糙度 + ' : ''}光泽面 0.40 + 背面微糙（foliage）`;
  const transl = isDefault ? HOS_TRANSLUCENCY_DEFAULT : HOS_TRANSLUCENCY_FOLIAGE;
  // 顶点/片元声明段预拼装（isDefault 分支——花域 varying/函数不进 foliage 程序：vCardNrm 零重建链 + 苞/花域键控兜底）
  const vCardNrmDecl = isDefault ? 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n' : '';
  const vCardNrmAssign = isDefault ? 'vCardNrm = normal;\n' : '';
  const flowerFuncs = isDefault ? `${HOS_BRACT_SDF}\n${HOS_FLOWER_SITE}\n${flowerAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${HOS_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽/花卡横向重建消费面（风前 position——图案不随风游走）
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${HOS_WIND}
`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}${FACILITY_GLSL_NOISE}
${HOS_LEAF_SDF}
${flowerFuncs}`,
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
  material.customProgramCacheKey = () => `hosta:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  if (isDefault) {
    // 014.10R 观花族公共修强制消费一：花域 A2C fwidth 距离侵蚀补偿（第三层
    // hook——fade append-only 先行保留 include 行，本层随后替换为
    // HOS_ALPHATEST_FLOWER_COMP；default 三档全注入〔Mid/Low 花域 SIMPLE 同
    // 0.03 坡宽同侵蚀——gardenia/iris/hem 同判〕）
    const fadeHook = material.onBeforeCompile;
    const fadeKeyFn = material.customProgramCacheKey as () => string;
    const fadeBaseKey = fadeKeyFn.call(material); // hosta:canopy[:level][:preset]+dither
    material.onBeforeCompile = (shader, renderer) => {
      fadeHook.call(material, shader, renderer); // fade 注入先行（append-only——本层替换目标因此存在）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <alphatest_fragment>',
        HOS_ALPHATEST_FLOWER_COMP,
      );
    };
    material.customProgramCacheKey = () => `${fadeBaseKey}${HOS_ALPHATEST_COMP_KEY}`;
    // 014.10R 观花族公共修强制消费二：白瓣短波吸收 warm 层（第四层 hook——
    // lights 注入 + 键 +warm；**herb 族首个强制消费**〔iris/hem 结构性免疫
    // 记档后的白花卡兑现〕。default 三档全注入：Mid/Low 花域 SIMPLE 同一
    // 天空 IBL 蓝谱暴露——白端罩在 HOS_FLOWER_HEAD 层三档同式）
    const fatHook = material.onBeforeCompile;
    const fatKeyFn = material.customProgramCacheKey as () => string;
    const fatBaseKey = fatKeyFn.call(material); // hosta:canopy[:level]+dither+fat
    material.onBeforeCompile = (shader, renderer) => {
      fatHook.call(material, shader, renderer); // 前层注入先行（各层锚点独立——append 无序依赖）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
${HOS_FLOWER_WARM_ABSORB}`,
      );
    };
    material.customProgramCacheKey = () => `${fatBaseKey}${HOS_WARM_ABSORB_KEY}`;
  }
  return material;
}

/**
 * 葶管材质（实心组）：**皮语言组不设的材质侧落位**（器官账目判定——草本无
 * 皮；葶面即材质色〔iris/hem/oph 同判第四例〕）。scape 绿 0x6e983e 光滑单色
 * （葶无色直句〔FRPS/FOC〕+ thin upright green stalks P1/P2 双读 Inferred
 * 工程档——**无枝龄门控**〔当季单轴无老化段语义，vs nerium 枝龄两段式
 * 差分〕）+ 平滑微变 ±4% + 基部微暗（High 低调弱档 0.05-0.25m 带——
 * 0.59m 锚等比）。零皮孔/沟脊/毛被（光滑 + 细圆截面亚像素判例——absence
 * 测试锁）。level 分档（缺省 'high'）：Mid 去基部微暗；Low 色调均值化零
 * 噪声采样。风动 = 整丛缓摆与卡同公式同相位（aBend 恒 0 快颤层天然不作用
 * ——葶弹性摆动由整丛缓摆承载〔高葶 0.8m 摆幅绝对值带〕）。**不随 preset
 * （两卡同渲葶管——几何级分源归 3a；foliage 几何下葶管组不存在 = 材质
 * 无害多余件）**；FrontSide 闭合实体（无裁切无 alphaTest）。底参：scape
 * 绿（记账位——GLSL 域内绝对赋色；profile 单源）/ m 0 / r **0.55 光滑端**
 * （光滑圆截面细管——iris/hem/oph 0.55 同值带〔草茎 vs 木干的光泽差〕）。
 */
export function createHostaScapeMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: HOSTA_SCAPE_COLOR, // 葶绿（记账位——GLSL 域内绝对赋色；profile 单源）
    metalness: 0,
    roughness: 0.55, // 光滑端（草茎光滑圆截面——微哑于木干档）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 微变域 = 葶管自身 uv（几何侧 unwrap）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const scapeBody = level === 'low'
    ? HOS_SCAPE_MUL_LOW // Low：零噪声采样（色调均值化）
    : level === 'mid'
      ? HOS_SCAPE_TONE + HOS_SCAPE_MUL_MID
      : HOS_SCAPE_TONE + HOS_SCAPE_MUL;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${HOS_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${HOS_WIND}`,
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
diffuseColor.rgb = ${v3(scapeLinear)}; // 葶绿基（绝对赋值——光滑单色；色锚单源）
${scapeBody}`,
    );
  };
  material.customProgramCacheKey = () => `hosta:scape${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：hosDepthAlpha 四路域路由
 * （**v < 3.0 宽卵心形叶 SDF〔fan 域〕/ [3.0, 6.0) 卵状披针苞 SDF〔葶系统
 * 卡〕/ [6.0, 7.0) 葶管实心 / v ≥ 7.0 花卡 SIMPLE alpha〔花域〕**——域 +
 * rand 双守卫，**花卡域 abs 判零**〔014.10R Step 2：花卡 rand = 卡心横向
 * 锚 s_c 为 signed 实数——负锚卡不误判实心〕）+ alphaTest 0.5。**深度片元
 * 不挂噪声库**——SDF 字符串零 facVnoise 引入（保护性约束）。花域横向坐标
 * 重建与表面同式同名（vTreePos = position〔depth 无风动〕/ vCardNrm =
 * 原始 normal——Color/Depth 裁切语义一致）。葶管守卫：rand ≡ 0 →
 * step(0.0001) mix 实心 + 域守卫（platanus 恒等 attribute 实心守卫先例）。
 * **不随 preset 分叉**（两卡共享深度链——foliage 几何下葶系统/花域分支 =
 * 无害死码；Runtime 跨卡共享一份，koe「深度色无关」先例同款）。风动位移
 * 不进 depth pass（静态影取舍，沿先例）；影 pass 侧向由 shadowMap 按主
 * 材质 DoubleSide 覆写为双面；alphaTest 由 shadowMap 按主材质
 * alphaToCoverage 覆写为 0.5（与本值一致）。
 */
export function createHostaCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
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
varying float vLeafRand; // SDF 逐卡 hash 源 + 实心守卫双职（与表面同名同值——SDF 单一来源前提）
varying vec3 vTreePos; // 花域横向坐标重建用（= position——depth 无风动，与表面风前捕获同值）
varying vec3 vCardNrm; // 原始 normal attribute（与表面材质同名同值——花卡 SDF 单一来源前提）`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position;
vCardNrm = normal;`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
varying vec3 vCardNrm;
${HOS_LEAF_SDF}
${HOS_BRACT_SDF}
${HOS_FLOWER_SITE}
${HOS_FLOWER_ALPHA_SIMPLE}
${HOS_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = hosDepthAlpha(vUv, vLeafRand); // 四路域路由：fan 宽卵心形叶 / 葶系统卡卵状披针 / 葶管实心 / 花 SIMPLE（abs 守卫——s_c signed；冻结 v 序派生——管前花后结构性锁定）`,
    );
  };
  material.customProgramCacheKey = () => `hosta:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（scape / canopy / canopyDepth 为 3a 侧声明的冻结件名——契约序 [葶管, 冠卡] 归 asset 入口 build；命名沿 iris/hemerocallis/ophiopogon { scape; canopy; canopyDepth } 同构〔草本无 bark → scape〕） */
export interface HostaMaterialsBundle {
  scape: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildHostaMaterials(level, preset) → { scape; canopy; canopyDepth }`）。
 * (level, preset) 路由序与 iris/hemerocallis/ophiopogon 对应函数同构（冻结
 * 接口）：canopy 随 preset 双路由（default/foliage——default = 夜开盛花三卡
 * 域全配方 / foliage = fan 叶域 only 键控兜底；叶 SDF 与叶色跨 preset 恒
 * 同）；scape 无 preset 参（葶管不随卡——两卡同渲葶管，几何级分源归 3a；
 * foliage 几何下葶管组不存在 = 材质无害多余件）；canopyDepth 不随 preset
 * 分叉（两卡共享深度链——foliage 几何下葶系统/花域分支 = 无害死码）。每次
 * 调用三件全部 new（D17 所有权随调用移交，禁止模块级共享对象——缓存
 * dispose 语义）；level 缺省 'high'。
 */
export function buildHostaMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): HostaMaterialsBundle {
  return {
    scape: createHostaScapeMaterial(level),
    canopy: createHostaCanopyMaterial(level, preset),
    canopyDepth: createHostaCanopyDepthMaterial(level),
  };
}
