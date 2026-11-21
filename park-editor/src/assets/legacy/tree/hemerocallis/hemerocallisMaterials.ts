/**
 * runtime/procedural/tree/hemerocallis/hemerocallisMaterials —— 萱草
 * （*Hemerocallis fulva* (L.) L.，阿福花科 Asphodelaceae〔APG——NC State〕/ 百合科
 * Liliaceae〔FOC 系统〕口径分置记档，萱草属首例，asset_herb_hemerocallis）
 * 线形带状 fan 叶卡 / 葶系统卡（苞片单卡种——裸葶零茎生叶）/ 朵级漏斗花卡 /
 * 葶管 / 冠卡影深度材质（T015.2 Step 3b，**草本族第二成员材质实例·观花子域
 * 跨族第十例 + 萱草属首例 + 花型谱系第十二式〔漏斗管基双段 + 内外两轮同形宽差
 * 复合场 + 蕊柱伸出相——双层复合场路径第三消费者〔persica/rosa/iris 谱系〕〕**）：
 * **线形带状平直包络**（近等宽高原——vs iris 中部略宽纺锤峰的带状改写 + apex
 * acute 渐尖端 + **全缘零齿载波 absence 锁**〔志书线形叶无缘齿词——pittosporum
 * 锁谱草本谱续例〕）+ **平行纵脉弱表达 High only**（「带状平行脉」Spec 材质相
 * 锚——Nv 8–12 亚像素弱档）+ 亮绿主调〔**R−B = 12 更绿端——禁调黄绿端**（vs
 * iris R−B = 50 族内最黄端：hue 变奏两端钳绿轴）〕+ **葶系统卡 = 苞片绿鳞状-
 * 披针形 SDF**（iris 苞片剑鞘〔纺锤+鞘基 floor〕改写为小鳞片域〔披针峰前位 +
 * 双端收窄零 floor〕）+ 葶管光滑绿无枝龄门控 + **朵级真比例第八例·漏斗花卡
 * 〔第十二式〕** + **014.10R 两公共修强制消费**（单朵卡心锚定第八资产 + 花域
 * fat 对称阈补偿；白瓣短波吸收不适用——橙红 albedo 结构性免疫记档）+ 风动
 * 草本三档参数档（长叶无刚度 + 1m+ 高葶弹性——aSeed/aBend 契约字段零改动）。
 *
 * 【裁定 2 专属位——漏斗花型第十二式 SDF 表达（Step 1 裁定 2 逐项落地，实现
 *   裁定记档）】**双层复合场路径第三消费者**（iris 机制直接复制：外轮 Re(z³)
 *   瓣基数 3 + 内轮 +60° 错相位〔1.0472 字面——3+3 互生轮，内峰对外谷〕，
 *   alpha = max 联合，色层按覆盖优先级混合）+ **三差分位**：
 *   ① **近等长同姿态**（免 iris 姿态差半径偏置项——iris 垂瓣下垂向 +10% /
 *      旗瓣上位 +5% 的方向偏置整项删除；内外轮真比例 0.9–1.0〔FNA 外 7–8 /
 *      内 7.5–8.5cm——Rb 双带近等重叠、内微长谱端〕——漏斗花被片同姿态展开
 *      〔「segments spreading」FOC 直句〕的结构性编码位）；
 *   ② **内轮宽于外轮**（iris 旗瓣恒短 RbS<RbF 的反对位——宽差 pow 域反转：
 *      外轮 pow 1.10–1.30 窄带状〔外瓣带 1.8–2.2cm——急落窄瓣〕/ 内轮 pow
 *      0.60–0.72 宽瓣〔内瓣带 3–3.5cm——缓落宽瓣〕；「inner segments wider
 *      than outer ones」FOC + 「内三片常比外三片宽大」FRPS 双语同构）；
 *   ③ **管基漏斗域**（新构件——nerium 管构型参照：管口圆柱恒径盘 kfT 0.15–
 *      0.19〔花被管 2–3cm 原变种主型 ≈ 全花长 1/4 的面视折算〕**进 alpha 联合**
 *      〔漏斗基无孔——盘 = max 第三项〕+ 圆柱-漏斗渐扩过渡 = 圆柱盘 ∪ 双轮爪
 *      环渐扩〔kfO 0.20–0.24 → kfI 0.24–0.28 递扩〕+ 管喉 throatGold 0xF2B544
 *      色层〔渐扩带 ×1.4 金晕域——FNA "yellow basally"〕）。
 *   语言位续：**皱波缘载波**（cerasifera cos25θ 谱消费——pet 域高频载波
 *   sin(pet·25)〔角向 ~25 周谱的 pet 域等价，免 atan〕× 缘带 pet³ 门；内外轮
 *   均可载、**内轮 margins wavy FNA 承重全幅 0.012 / 外轮 smooth 减半 0.006**）
 *   + **瓣端反曲**（often recurved apically FOC 属级——端部 r 衰减读向：外轮
 *   (1−0.05·pet⁶) / 内轮 (1−0.04·pet⁶) 中脉尖向缩短）+ **∧形眼斑色层**
 *   （「内花被裂片下部一般有∧形彩斑」FRPS 三源——内轮下部域中脉向延伸楔
 *   extent = 0.30+0.25·petI²〔∧/星臂统计形〕× 开相门；**色层位非 alpha 位**，
 *   nerium 副花冠色层同判 + iris 花柱层同判）+ **蕊柱伸出件**（花心伸出相为
 *   身份位——vs iris 黄药内藏位反对位、lagerstroemia 蕊显性档参照：长雄蕊丝
 *   4–5cm 浅色上弯〔petFil = max(petO, petI) 六向射线 pow¹⁰ × 径带——丝 6 与
 *   瓣带同向错列的统计代表〕+ 紫黑药点 antherPurple〔丝端径带点载波〕+ 细花柱
 *   styleCream 白-淡橙〔上位窄楔 pow(by/rg)¹⁴ 单向——细长直立无瓣化 FNA 9–10cm
 *   的面视统计形〕——**三件全色层位非 alpha 位 + 开相门控**〔蕾相闭合零伸出件〕）
 *   + **开/蕾二态色变**（iris 全开式差分：蕾深橙红端 hash 人口门——fraction =
 *   bloomOpenCount/花位 42 = 6/42 单源派生〔profile 器官组 import 复算，零魔法
 *   数〕；蕾色 = flowerOrange×eyePatch 0.42 派生混色〔11 键冻结表内派生零新
 *   hex——读向 ⊂ Spec 深橙红端〕；**形态位归 3a 卡内容路由，材质侧 = 色变位**；
 *   hash 源 = 材质侧每朵变奏散列——与几何侧人口门的同源对齐 = 合并对账位）。
 *
 * 职责：复制 iris（**最近成员先例**〔草本族首成员——方法管线全套同构〕：
 * onBeforeCompile 注入工厂全套纪律 / 014.10R 修实现文本 / 深度域路由守卫架构 /
 * GLSL 真实编译纪律〔本步以 tsc + 单元绿 + GLSL 静态守卫收口，活体 console 验证
 * 归 3c 合并后——两段验证法〕）/ gardenia（**单朵卡心锚定修首验宿主**——Site
 * vec4 卡心锚逐字结构 + fat 对称阈补偿第三层 hook）/ rosa（双层瓣场复合结构——
 * 错相位双层先例）/ persica（多层瓣场谱系）/ nerium（**管构型参照**——第十二式
 * 差分三的圆柱-漏斗双段结构参照）/ cerasifera（皱波缘 cos25θ 谱源）/ lagerstroemia
 * （蕊显性档参照）先例已验收的配方方法，物种配方按萱草自己的 Reference Spec
 * docs/research/hemerocallis-reference.md **@1.0** 换装（开工前已校验任务书锚点
 * @1.0 = 当前 Spec 1.0 一致；生产一律以「消费摘要」区为准）。
 *
 * 【与几何侧（3a）的冻结接口——**本文件按冻结名单源 import 即时消费，合并对账
 *   见模块尾「合并对账记档」**】
 *   - 四工厂签名（3a 入口 import 消费）：createHemerocallisCanopyMaterial(level,
 *     preset) / createHemerocallisScapeMaterial(level) /
 *     createHemerocallisCanopyDepthMaterial(level) => MeshStandardMaterial /
 *     MeshDepthMaterial + 单入口三件套 buildHemerocallisMaterials(level, preset)
 *     → { scape; canopy; canopyDepth }；每次调用全部 new（D17）。
 *   - **HEMEROCALLIS_CARD_V_DOMAINS（3a 四域卡组冻结导出——本文件 import 消费）**：
 *     fan 叶卡 ∥ 葶系统卡〔**苞片单卡种**——裸葶 caulineLeafCount 0 谱位，vs
 *     iris 茎生叶+苞片共域〕∥ 花卡 ∥ 葶管——**四域 v 值与后两域（花 ∥ 葶管）
 *     v 序均由冻结常量判定消费**（本文件零硬编码域值：路由阈值 = 域 vBase 派生；
 *     花/管先后序经 FLOWER_BEFORE_TUBE 布尔派生选择深度路由模板——两序自适应，
 *     合并对账以 3a 冻结值逐位核对）。
 *   - **HEMEROCALLIS_FLOWER_CARD_W_MID（花卡宽单源——3a 几何导出）**：花径主锚
 *     0.105m + billboard 余量；本文件 import 再导出禁双写。
 *   - preset 双卡路由（卡内容分源——几何分源归 3a）：缺省/'default'/未知 id →
 *     default **盛花身份卡**（观花子域卡序反转惯例跨族第八例——散布恒 default
 *     即盛花；**三卡域全配方**：fan 叶卡〔与 foliage 逐字同源——叶色两卡同源〕+
 *     葶系统卡〔苞片〕+ 朵级漏斗花卡〔开/蕾二态色变〕）；'foliage' → 纯叶丛簇
 *     态（**fan 叶域 only 配方——葶系统全链路由结构性关闭由几何保证，材质键控
 *     兜底**：v≥scapeCard.vBase 分支全部不编译）。
 *   - **卡 uv 契约（3a 冻结——卡种分立，族级勿混用）**：fan 叶卡/葶系统卡 =
 *     **u 卡内横向空间坐标 [0,1]**（014.1 修复轮族规范：SDF 消费 s = u−0.5 卡心
 *     居中，非周期图案禁相位式误用/禁世界投影）；花卡 = **u = 卡心横向锚 s_c**
 *     （014.10R Step 2 花木族语义：s_c = dot(卡心, 右手基宽轴)/W_MID〔3a
 *     emitCardSpatial uPhase=true——kind === 'flower' 判别，与 aLeafRand 同值双
 *     消费——signed 实数〕+ 方案 A 横向重建 s = dot(风前 position,
 *     normalize(cross(UP, 卡法线)))/W_MID ⇒ 卡心处 s = s_c 精确——单朵卡心
 *     锚定，gardenia/iris 逐字结构）；葶管 = 实心组（rand 恒 0 守卫）。
 *   - attribute 接线：vTreePos（风前 position——叶团噪声/丛内自遮蔽/花卡横向
 *     重建消费面）全卡声明；vCardNrm（原始 normal——花卡横向重建专用，仅
 *     default 编译）；aSeed/aBend/aLeafRand 契约字段沿用（aSeed 几何零提供恒 0
 *     缺省安全；fan 叶卡 aBend 契约实值高值域〔叶自基部铰接摆动读向——3a 卡基
 *     0 → 尖权重〕；葶管 aBend/aLeafRand 恒 0）。
 *   - 色锚单源（冻结——一律 import HEMEROCALLIS_PRESET_COLOR_ANCHORS，禁手写
 *     十六进制禁双写；profile Step 2 已交付 11 键冻结表）：材质侧九消费键 = 花
 *     三层三键（flowerOrange 瓣带橙红主调 0xe07b2d / eyePatch ∧形眼斑 0x7d3317
 *     〔兼蕾深端派生源〕/ throatGold 管喉金黄 0xf2b544）+ 蕊柱点缀三键
 *     （antherPurple 紫黑药 0x32212e / filamentPale 浅丝 0xead3ac / styleCream
 *     白橙柱 0xf5e7ce）+ 叶亮绿 leaf 0x58a24c（**R−B = 12 更绿端**——比 iris
 *     50 更绿）+ 葶绿 scape 0x5e9552（葶管基色）+ 苞绿 bract 0x6bae5b（葶系统
 *     卡基色）；crownBlossom/crownFoliage 两键 = 3c CROWN_PRESETS 双行消费面
 *     （**本文件 GLSL 零消费不导入消费**——材质/冠色分面纪律）。
 *
 * 【线形带状叶 SDF——fan 叶卡专用（vs iris 剑叶双域共用的单函数谱系差分：萱草
 *   葶系统卡 = 苞片小鳞片域独立 SDF〔见 HEM_BRACT_SDF〕，两卡种两函数）】结构 =
 *   单叶平直包络（卡内 lv ∈ [0,1] 基 0 → 尖 1）+ 三差分位：
 *   ① **近等宽平直高原**（「线形带状」FRPS 属级＝ linear FOC——taper = clamp
 *      ((1−lv)/lc) 高原：lv ≤ 1−lc 恒满宽 hw——**vs iris 中部略宽纺锤峰 pw
 *      0.94–1.04 的包络指数改写**；基端满宽 = equitant 鞘基全宽展出读向〔vs
 *      iris 纺锤基端尖灭 + floor 并集的结构简化位〕）；
 *   ② **apex acute 渐尖端**（「apex acute」FOC 直句——渐尖带 lc 0.30–0.42 占
 *      比 × 渐尖指数 ap 1.25–1.55 凸渐尖：pow(taper, ap) 端部加速收窄）；
 *   ③ **全缘零齿载波（absence 锁）**（种级无「全缘」明写〔志书线形叶句无缘齿
 *      词 + 带状语境 + FOC linear 三源构成记档——pittosporum 锁谱草本谱续〕；
 *      alpha 零齿载波，测试锁 absence）。
 *   平行纵脉弱表达（「带状平行脉」Spec §材质相——亚像素弱档：cos 载波 Nv 8–12
 *   × 幅值 0.024 × 叶内域门控，High only + 记档）。aspect 26–36 线形纵长主形由
 *   3a 卡幅物理比承载（SDF 在卡 uv 域工作——fan 卡 hw 0.40–0.46 卡半宽，真叶宽
 *   1.8–3.0cm 直配卡宽）。逐卡变奏 hash = aLeafRand（hw/lc/ap 三参抖动 + 色层
 *   hue/luma）。坡宽 0.022（小卡 AA 档——gardenia/iris 同值）。光滑表面（无毛
 *   被〔Hairs Present: No NC State〕——roughness 0.46 光滑微泽；两面无二面色差
 *   absence〔志书无二面色句记档——背面仅糙度 +0.04 物理面处理〕）。
 *
 * 【葶系统卡配方——苞片单卡种（3a 裸葶冻结的材质侧落位）】**鳞状-披针形小苞片
 *   SDF**（「bracts scalelike or lanceolate」FOC [3]——披针峰前位 pw 0.78–0.90
 *   〔包络峰 lv ≈ 0.41–0.46 中位前——披针形读向〕+ 纺锤指数 0.85–1.05 + **双
 *   端收窄零 floor**〔小鳞片无宽鞘基——vs iris 苞片大型剑鞘〔纺锤+鞘基 floor〕
 *   的卡种差分〕）+ **苞绿基色 bract 0x6bae5b**（草质色淡端 = 叶锚提亮一档〔iris
 *   bract 同构派生〕；葶系统卡仅苞片一卡种〔30 卡〕——vs iris 共域两卡种取苞绿
 *   的折衷记档：本例无茎生叶，基色无歧义）+ 弱表达位（1.4–2.0cm 小苞近景亚像素
 *   缘带不建〔志书无膜质缘句——absence〕，变奏 + shade 承载）。
 *
 * 【朵级花卡 SDF——花型谱系第十二式：漏斗管基双段 + 内外两轮同形宽差复合场 +
 *   蕊柱伸出件（花路径纯 ALU 零噪声零 atan——014.10R 守卫全套）】1 卡 = 1 朵，
 *   朵级真比例花径 0.105m（真比例链第八例·草本第二例；卡宽 = 3a 冻结 W_MID）。
 *   结构 = 单朵卡心锚定 Site（014.10R——gardenia/iris 逐字结构）+ 双层复合场
 *   （裁定 2 路径）+ 管基漏斗域 + 三色层族：
 *   ① **外轮 3 瓣**：Re(z³) 正确链（z→z²→z³ = z²·z——iris 机制直接复制）峰位
 *      基相位 −π/2 + 朵级微旋 ±0.24 rad（小抖动禁全周）+ **窄带状瓣 pow1.10–
 *      1.30**（宽差反转位）+ Rb 0.38–0.42 + 爪环 0.20–0.24 + **瓣端反曲**
 *      (1−0.05·pet⁶) + 皱波缘弱档 0.006；
 *   ② **内轮 3 瓣**：+60° 错相位（1.0472——3+3 互生轮）+ **宽瓣 pow0.60–0.72**
 *      + Rb 0.39–0.44（**近等长内微长谱**——免 iris 恒短锁的反对位）+ 爪环
 *      0.24–0.28（漏斗渐扩承接位）+ 反曲 (1−0.04·pet⁶) + 皱波缘全幅 0.012
 *      （margins wavy FNA 承重）；
 *   ③ **管基漏斗域**：管口圆柱恒径盘 kfT 0.15–0.19 × rbI（≈ 全花长 1/4 折算）
 *      **进 alpha 联合**（max 第三项——漏斗基无孔）+ 渐扩带 throatCov ×1.4
 *      金晕色层；
 *   ④ **∧形眼斑色层**（内轮下部域中脉向延伸楔——色层位非 alpha 位）；
 *   ⑤ **蕊柱伸出件三色层**（丝/药/柱——全色层位 + 开相门控；花心伸出相为
 *      身份位）；
 *   ⑥ **开/蕾二态色变**（hemOpen 人口门——蕾深橙红端/开主调；SIMPLE 档统计
 *      保留 = 盛花葶阵轮转读向的远距主承载）。
 *   Mid/Low 花域 SIMPLE（盘级 rbI·0.88 + 开/蕾二态统计 + 主调谱位统计——远读
 *   花色身份主承载；双层场/管喉/眼斑/蕊柱件近景子域随档去〔族判例〕；Low
 *   default 花面壳卡同 v 域消费——3a 壳卡判例）。
 *
 * 【花域 alphatest fwidth 距离侵蚀补偿（014.10R 观花族公共修强制消费——
 *   gardenia/iris 实现逐字复制〔域门常量改本资产花域 vBase——冻结值派生〕，
 *   观花族公共修消费第八资产】A2C 分支花域域限定：`w' = min(fwidth,1)、
 *   α_out = smoothstep(αTest−0.5w', αTest+0.5w', α)` 对称窗 + 窗宽钳 1——平区
 *   恒满覆盖/边缘恒半覆盖/AA 带屏宽 ≤1px；非花域保持 r0.186 原式逐位。注入方式
 *   = applyTreeFadeDither 之后第三层 hook 包装。**default 三档专属**（foliage
 *   花域分支不编译不注入；葶管无 alphaTest；深度材质走 #else 硬阈零涉）。缓存键
 *   追加 '+fat'。**白瓣短波吸收修不适用记档**（gardenia 白系专属修——本资产
 *   橙红 albedo 主谱对 day 预设 IBL 蓝谱结构性免疫，零复制零代码，测试锁
 *   absence〔无 warm 衰减 vec3(1.8, 0.7, 0.16)〕——萱草无白花卡〔H. citrina
 *   黄花菜独立种域外〕）。
 *
 * 【风动两层——草本三档参数档（裁定 8；aSeed/aBend 契约字段零改动）】整丛缓摆
 *   ~1.35Hz / 高葶顶 ~6cm（**萱草草本档**：摆幅 **0.060**——长线形薄叶无刚度 +
 *   1m+ 高葶弹性；**相对摆幅 5.6%**〔0.060/1.075——iris 5.1% 参照上探——「草
 *   薄叶无木质刚度」档位语义的大体量草本续例〕；频率 **1.35**——大体量草本
 *   轻质量高频率档〔vs 灌木 1.30 / iris 小丛 1.60——萱草体量大一档微降〕）+
 *   卡级快颤三档域路由（uv.y 阈值 = 冻结 v 契约派生）：**fan 叶卡 = 大摆幅档
 *   6–10 rad/s × ≤42mm**（63 张长线形薄叶铰接摆——0.47–1.0m 长叶摆幅绝对值
 *   上探〔iris ≤26mm/0.3m 叶——同比 6% 档〕；aBend 高值域契约实值〔3a 冻结〕）
 *   ∥ **葶系统卡 = 挺直微摆档 5–8 rad/s × ≤5mm**（小鳞片苞贴葶随动）∥ **花卡
 *   = 高频低幅档 11–16 rad/s × ≤7mm**（10.5cm 大花薄瓣 + 1m+ 弹性葶端——葶端
 *   花头微颤读向）；葶管域 aBend 恒 0 恒静（葶弹性摆动由整丛缓摆承载——葶高
 *   差域树高锚同轮〔裁定 8〕）。aSeed 个体相位，hash 常数 97.417/63.281（与
 *   先例相位流去相关）。**树高锚 1.075m 同源**（×0.93023——profile slot-0
 *   heightDomain [1.00, 0.15] 域中值直读〔1.00–1.15m 涌现带中位——草本锚
 *   同步，无独立锚值；3c Stage 实测后偏差 >2% 归校准轮同步回调〕；摆幅/频率
 *   为绝对物理量不随锚联动）。风动三档两卡同源不动（档间/卡间风相位一致 =
 *   身份一致）。
 *
 * 【HEM_WIND 十二常数清单（3c species registry 消费转录源——canopy 单式取
 *   default 卡位 fan 叶卡多数档常数转录：fan 叶卡 63 ⊂ 卡面 135 多数档）】
 *   ① 树高锚 1.075 m（倒数 0.93023——species 表/漂移锁同源）；② 缓摆摆幅
 *   0.060（大体量草本档——相对摆幅 5.6% 上探语义）；③ 缓摆频率 1.35 Hz 级；
 *   ④ 整丛相位 hash 常数 97.417（偏移 3.9）；⑤ 快颤相位 hash 常数 63.281
 *   （偏移 5.8）；⑥ fan 叶卡幅值 0.042（≤42mm 长叶大摆幅档）；⑦ 葶系统卡
 *   幅值 0.005（≤5mm 挺直微摆）；⑧ 花卡幅值 0.007（≤7mm 高频低幅）；⑨ 频率
 *   带 fan 6.0+4.0（6–10）/ 葶卡 5.0+3.0（5–8）/ 花卡 11.0+5.0（11–16 rad/s）；
 *   ⑩ 风标 (0.894, 0.447) + 下垂分量 0.15 + 法线扑 0.9；⑪ 开/蕾人口 fraction
 *   6/42 = 0.14286（bloomOpenCount 单源派生——色变门非风动常数，registry 色
 *   位转录）；⑫ 微旋带 ±0.24 rad（朵级姿态抖动上界）。
 *
 * 【葶管材质（皮语言组不设——器官账目判定：草本无皮；葶面即材质色）】
 *   scape 绿 0x5e9552 光滑单色（「Scape erect, hollow; glabrous」FOC——光滑
 *   无毛直句 + **无枝龄门控**〔vs nerium 枝龄两段式：葶为当季单轴无老化段语义
 *   ——iris 同判第二例〕）+ 平滑微变 ±4%（High/Mid）+ 基部微暗（High——
 *   0.10–0.42m 近丛带 ×0.90 低调弱档——1.075m 锚等比〔iris 0.04–0.16/0.39
 *   同比〕）。roughness 0.55 光滑端。FrontSide 闭合实体。风动 = 整丛缓摆与卡
 *   同公式同相位（aBend 恒 0 快颤层天然不作用）。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 6 键，scape/depth =
 *   level 各 3 键——全 12 键互异）】
 *   - canopy default：花域 High = 双层复合场全形（卡心锚定 + 双 z³ 链 + 管基
 *     漏斗域 + 皱波/反曲 + 眼斑 + 蕊柱件 + 开/蕾二态）/ Mid·Low 花域 SIMPLE
 *     （盘级 + 二态统计）；fan 叶域三档同体 SDF（全缘 ⇒ 无 alpha 档差）+ 色层
 *     档差（High = 叶团 + 纵脉 / Mid·Low 去〔透射 High/Mid 保留〕/ Low = 去透射
 *     片元零噪声）；葶系统卡 = 苞片 SDF 三档同体 + 变奏/shade 色层。'+fat'
 *     补偿三档追加（Mid/Low 花域 SIMPLE 同 0.03 坡宽同侵蚀——gardenia/iris
 *     同判全注入）。
 *   - canopy foliage：fan 叶域三档与 default 逐字同源（叶色两卡同源冻结）；
 *     葶系统/花域分支不编译。
 *   - scape：High = 平滑微变 + 基部微暗；Mid = 平滑微变；Low = 色调均值化
 *     零噪声采样。
 *   - depth：带状叶 SDF + 苞片 SDF 双函数三档同体 + 花卡 SIMPLE 三档同体 +
 *     葶管实心（不随 preset 分叉——两卡共享深度链，foliage 几何下葶系统/花域
 *     分支 = 无害死码，koe「深度色无关」先例同款）。
 *   - customProgramCacheKey：'hemerocallis:canopy'[:level][:preset]（default
 *     三档 × '+dither+fat' / foliage 三键 × '+dither'）+ 'hemerocallis:scape'
 *     [:level]+dither + depth 3 键裸 = 12 键全异。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High default 片元（域互斥取最重）：叶路径 = 带状叶 SDF（pow×2 +
 *     clamp ≈ 3×）+ 色合成（变奏/shade/纵脉 ≈ 2×）+ 叶团 1× vnoise 3× ≈
 *     **8×**；苞片路径 ≈ 纺锤 pow×2 + 色合成 + 无叶团 ≈ **5.5×**；花路径 =
 *     Site ≈ 1× + 双 z³ 链（4 复乘 ≈ 2×）+ 管基/爪环链 ≈ 1.5× + 色合成（眼斑
 *     /喉/蕊柱件 ≈ 2×）≈ **6.5×** → 取 **8×**（叶路径）；Mid ≈ 5× / Low ≈ 3×；
 *   - scape High/Mid 片元 = 1× vnoise + ALU ≈ **4.5×** / Low ≈ 1×；
 *   - 深度片元 = 带状叶/苞片 SDF + 花盘级 纯 ALU ≈ **6×**，**零噪声采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 卡种域开关 mix，无循环。**全资产零
 *     atan**（带状平直包络无角向场 + 双 z³ 复数幂免 atan + 蕊柱上位楔 =
 *     clamp(by/rg) 方向分量免 atan）。
 *
 * 【镜像偏离记档（vs iris/gardenia/rosa/nerium/cerasifera 复制源——简报明示
 *   项，非契约破例）】
 *   ① vs iris（最近成员主源）：**带状叶 SDF vs 剑叶纺锤**（平直高原+渐尖带
 *     改写包络指数族——近等宽无纺锤峰）；**苞片独立 SDF vs 剑叶双域共用**
 *     （裸葶单卡种——披针峰前位 + 零 floor 小鳞片）；**花型第十二式 vs 第十一
 *     式**（免姿态偏置 + pow 宽差反转 + 管基漏斗域进 alpha〔iris 花柱层纯色层
 *     ——萱草管基为花被结构位进联合〕+ 蕊柱伸出件色层族〔iris 药点内藏亚像素
 *     弱表达 vs 萱草丝/药/柱三件身份位〕+ 开/蕾二态色变〔iris 全开式〕）；
 *     **风动参数域上探**（0.060/1.35Hz/≤42mm——大体量草本档）；**白瓣修
 *     absence 同判续例**（橙红 albedo 免疫）。
 *   ② vs gardenia（014.10R 宿主）：Site 卡心锚逐字结构 + fat 补偿逐字消费 +
 *     深度链 abs 守卫同款（第八资产谱系）。
 *   ③ vs rosa/persica（双层瓣场谱系）：同基数 3 双层 + 错相位 60°（iris 机制
 *     中继）——差分 = 零姿态偏置 + pow 宽差反转。
 *   ④ vs nerium（管构型参照）：圆柱-漏斗双段结构参照（管口恒径盘 + 渐扩爪环
 *     承接）——差分 = 管比中短 ~0.25〔nerium 长筒 0.45–0.55〕+ 无副花冠〔眼斑
 *     为色层非结构位〕。
 *   ⑤ vs cerasifera（皱波缘谱源）：cos25θ 角向谱的 pet 域等价载波（免 atan
 *     ——pet = cos3θ 角向单调段内等价）。
 *
 * 【契约缺口候选（归 015 族级收口；本文件零公共抽象扩展）】
 *   ① 线形叶 aspect 26–36 全谱带由 3a 卡幅域承载（SDF 侧零逐卡 aspect 通道，
 *      族先例同判）；
 *   ② **开/蕾二态跨侧一致性**（材质侧色门 hash 源 = 每朵变奏散列 fract(hm·
 *      7.77)、形态门归 3a 卡内容路由——两侧 hash 域独立；错位结果 = 橙蕾/深
 *      开花均在 Spec 色域内不破身份，但精确同朵对齐需 3a 侧同源 hash 或状态
 *      attribute 通道——归 3a 契约演化/族级收口判定）；
 *   ③ 蕊柱丝逐丝不复刻（petFil 六向射线统计形——丝 6 与瓣带同向错列的统计
 *      代表，mume 亚像素纪律谱续例）；
 *   ④ 花被管圆柱段立面（管长 2–3cm 的侧视深度）@朵级面视卡亚像素——管基以
 *      面视恒径盘承载，独立管立面不建（nerium 长筒档反差记档）；
 *   ⑤ 眼斑∧形逐臂形态不复刻（中脉向延伸楔统计形——「∧形」读向的统计代表，
 *      camellia 细锯齿档同型）；
 *   ⑥ fan 叶背二面色差 absence（志书无句——Hairs No + 单色直句；背面糙度
 *      +0.04 为物理面处理非色差〔iris 同判〕）；
 *   ⑦ kwanso 重瓣 / H. citrina 黄花 / var. disticha / var. aurantiaca 域外
 *      （裁定 5 承载机制否决——归族门变体线）。
 *
 * 【合并对账记档（3a∥3b 冻结接口单显式对账——**hemerocallisGeometry 已落地，
 *   3b 侧逐位核对 2026-10-23**）】
 *   ① **HEMEROCALLIS_CARD_V_DOMAINS〔已对账 ✓〕**：3a 四域 = fanLeaf [0,2.97]
 *      ∥ scapeCard [3.0,5.95]〔苞片单卡种〕∥ tube [6.0,6.97]〔barkEmit 皮域
 *      原生同址〕∥ flower [7.0,9.95]〔开/蕾两态共用〕——**iris 同构序（管前
 *      花后）**，本文件 import 消费 ✓ 路由阈值 3.0/7.0 逐位一致（简报预告
 *      序〔花前管后〕作废——以 3a 冻结为准；两序自适应模板落在管前花后支，
 *      两支逐位等价核验由测试锁定）；
 *   ② **HEMEROCALLIS_FLOWER_CARD_W_MID〔已对账 ✓〕**：3a = 花径主锚 0.105 +
 *      0.02 billboard 余量 = **0.125** ✓ import 再导出禁双写；SDF 半径域按卡
 *      单位（rbO 0.38–0.42 / rbI 0.39–0.44 + 皱波余量 ≤0.46 ⊂ 卡半幅 0.5）；
 *   ③ **开/蕾二态跨侧门〔人口统计对齐·逐朵不共享——记档〕**：3a = posHash
 *      排序取前 bloomOpenCount 6 位开相（BLOOM_GATE_SALT 7.7）+ 蕾相缩幅卡
 *      （×0.52/0.55 + 近直立卡姿）；材质侧 = 每朵变奏散列 fract(hm·7.77) top
 *      fraction 6/42 位开相色——**两侧 hash 域独立（人口占比恒等 14%、逐朵
 *      不对齐）**：错位读向均在 Spec 色域内（深开〔FNA darker tawny zones
 *      谱内〕/ 橙蕾），不破身份；逐朵精确对齐需卡级状态通道 = 契约缺口候选②
 *      归族级收口；
 *   ④ **⚠ 蕾相卡心锚定分母偏离〔报主代理——3a 侧一行修正候选〕**：3a
 *      applyBloomGate 蕾相改写 `card.rand = root·side/card.width`（随蕾幅
 *      0.065 分母重算——"3b 归一分母一致"注释与实现相反），而材质方案 A 重建
 *      s = pos·w/W_MID(0.125) ⇒ 蕾相卡心 bx = ρ(1/0.125 − 1/0.065) ≈ −7.4ρ
 *      ≠ 0——**36/42 蕾相卡 SDF 场整体偏出卡外 ⇒ alpha ≈ 0 蕾卡全裁空**。
 *      修正候选 = 该行分母改 HEMEROCALLIS_FLOWER_CARD_W_MID（开相卡心锚逐字
 *      同式；蕾相卡 = 全幅漏斗场的中央段填充——细窄卡裁剪读向即未展蕾）。
 *      材质侧零单侧兼容路径（卡宽不进 attribute）；**归合并对账主代理裁定
 *      后执行，3c 派遣前必须收口**；
 *   ⑤ 卡种 u 语义：fan/葶系统卡 uPhase=false（卡内横向坐标——uPhase 花卡
 *      判别 kind === 'flower'）✓ + aLeafRand 同值双消费 ✓ 与材质实现逐位
 *      对齐；fan 叶卡 aBend 卡基 0 → 尖权重（hw 家族公式）✓；葶管组
 *      aLeafRand/aBend 恒 0 ✓（fill 0 数组直读核验）；组结构 = 管 0 / 卡 1
 *      两恰组（mergeGeometries useGroups）✓ 与三件套材质组对应。
 *
 * uTime 接线（业界标准模式，沿先例）：材质级 material.uniforms.uTime
 *   （TimeUniformService 的扫描面）与 onBeforeCompile 里 shader.uniforms.uTime 挂同一对象
 *   引用——服务写一次，程序 uniform 即时生效，不触发重编译。
 *
 * 边界：工厂每次调用 new 全部材质（D17 所有权随调用移交，禁止模块级共享对象）；
 *   零贴图/零 DataTexture（D13）；GLSL float 字面量全带小数点；aSeed=0（DEV 普通
 *   Mesh 无该属性，WebGL 缺省属性值 0）路径相位退化为正常数——hash 无除法无
 *   NaN；与先例的通用段（风动公式等）为复制改造非 import（资产私有，跨资产不
 *   耦合——organization.md 边界）；canopy 冠色行（CROWN 双行——3c 接线
 *   default=盛花橙红混相 / foliage=亮绿叶丛）与 meta swatch（3a）消费
 *   HEMEROCALLIS_PRESET_COLOR_ANCHORS（多处同源锚点，合并对账用）；树高锚直读
 *   profile slot-0 heightDomain（锚同步轮无独立锚值）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../types';
import { applyTreeFadeDither } from '../treeFadeDither';
import { HEMEROCALLIS_CARD_V_DOMAINS, HEMEROCALLIS_FLOWER_CARD_W_MID } from './materialDomains'; // 冻结接口（Task 5a 迁移第四文件——单源自几何侧下沉，miscanthus/zephyranthes 阶段 1 同型；import 单源消费，合并对账见模块尾记档）
import {
  HEMEROCALLIS_PRESET_COLOR_ANCHORS,
  HEMEROCALLIS_SCAPE_FLOWER_PARAMS,
  HEMEROCALLIS_SLOT0_PROFILE,
} from './hemerocallisShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`hemerocallis 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（materialDomains 单源 import 派生——DAG 上游 = 3a 冻结导出，Task 5a 下沉）────────

/**
 * 花卡宽域中值（横向归一分母——方案 A）：**materialDomains 单源 import 再导出**
 * （值 = 花径主锚 0.105 + billboard 余量——朵级真比例第八例）。
 * 本文件零本地数值零双写——测试锁 import 恒等。
 */
export { HEMEROCALLIS_FLOWER_CARD_W_MID };

/** 四域卡组 v 域（冻结导出再导出——测试锁恒等） */
export { HEMEROCALLIS_CARD_V_DOMAINS };
export type { HemerocallisCardVDomains } from './materialDomains';

/** 路由阈值：fan 叶卡 → 葶系统卡（苞片单卡种起点） */
const V_LEAF_SCAPE = HEMEROCALLIS_CARD_V_DOMAINS.scapeCard.vBase;
/** 花卡域起点（fat 域门 / canopy 花分支 / 风动花档路由——冻结值派生） */
const FLOWER_BASE = HEMEROCALLIS_CARD_V_DOMAINS.flower.vBase;
/** 葶管域起点（深度实心分支——冻结值派生） */
const TUBE_BASE = HEMEROCALLIS_CARD_V_DOMAINS.tube.vBase;
/** 卡区上界（fan 叶 + 苞片两卡域 → 后两域〔花 ∥ 葶管〕的先到者） */
const FIRST_NONCARD = Math.min(FLOWER_BASE, TUBE_BASE);
/** 后两域 v 序判定（花前管后 ∥ 管前花后——冻结值派生零假设；合并对账位①） */
const FLOWER_BEFORE_TUBE = FLOWER_BASE < TUBE_BASE;

/** fan 叶卡 v 跨度（lv 归一分母） */
const FAN_LEAF_SPAN = HEMEROCALLIS_CARD_V_DOMAINS.fanLeaf.vTip - HEMEROCALLIS_CARD_V_DOMAINS.fanLeaf.vBase;
/** 葶系统卡域基位与跨度（苞片单卡种） */
const SCAPE_CARD_BASE = HEMEROCALLIS_CARD_V_DOMAINS.scapeCard.vBase;
const SCAPE_CARD_SPAN = HEMEROCALLIS_CARD_V_DOMAINS.scapeCard.vTip - HEMEROCALLIS_CARD_V_DOMAINS.scapeCard.vBase;
/** 花卡 v 域基位/上界/跨度（Site 纵向锚派生） */
const FLOWER_TIP = HEMEROCALLIS_CARD_V_DOMAINS.flower.vTip;
const FLOWER_SPAN = FLOWER_TIP - FLOWER_BASE;

/**
 * 花卡 v 域卡心（014.10R Step 2 单朵卡心锚定——gardenia/iris 逐字结构）：
 * (vBase + vTip) / 2——朵位锚定卡 uv 中心的纵向锚（v 域数值不动——域路由判定
 * 依赖 vBase）。
 */
const HEM_FLOWER_V_CENTER = (FLOWER_BASE + FLOWER_TIP) / 2;

/** 花卡纵向折算 ASP2（v 单位 → 卡宽单位——gardenia/iris 同型：名义 1/span） */
const HEM_FLOWER_V_TO_S = 1 / FLOWER_SPAN;

/**
 * 树高锚（风动摆幅归一 / 丛内自遮蔽参考）：profile slot-0 heightDomain 域
 * 中值 **1.075m** 同源直读（[1.00, 0.15] → 1.075——草本锚同步；锚同步轮直读
 * 涌现值无独立锚值——3c 实测后偏差 >2% 归校准轮同步回调）。
 */
const HEMEROCALLIS_TREE_HEIGHT = HEMEROCALLIS_SLOT0_PROFILE.heightDomain[0] + HEMEROCALLIS_SLOT0_PROFILE.heightDomain[1] / 2;

/**
 * 开/蕾二态人口 fraction（单源派生——**bloomOpenCount / 花位总数**，profile
 * 器官组 + slot-0 结构计数复算，零魔法数）：花位 = 葶 6 × [主轴苞 2 × 花 2 +
 * 分枝 3 × 苞 1 × 花 1 = 7] = 42 → 6/42 ≈ 0.14286（同刻丛簇 5–6 朵开 Spec
 * 口径——P1/P4 双帧中位；hash 人口门语义 = 变奏散列 top fraction 位为开相）。
 * 与几何侧卡内容路由的跨侧对齐 = 合并对账位③。
 */
const HEM_FLOWER_POSITIONS = HEMEROCALLIS_SLOT0_PROFILE.scape.scapeCount
  * (HEMEROCALLIS_SCAPE_FLOWER_PARAMS.bractCountMain * HEMEROCALLIS_SCAPE_FLOWER_PARAMS.flowersPerBractMain
    + HEMEROCALLIS_SLOT0_PROFILE.scape.branchCount * HEMEROCALLIS_SCAPE_FLOWER_PARAMS.bractCountBranch * HEMEROCALLIS_SCAPE_FLOWER_PARAMS.flowersPerBractBranch);
const HEM_BLOOM_OPEN_FRACTION = HEMEROCALLIS_SCAPE_FLOWER_PARAMS.bloomOpenCount / HEM_FLOWER_POSITIONS;

// ── 色锚单源（冻结接口——HEMEROCALLIS_PRESET_COLOR_ANCHORS 单源 import 消费，禁手写
//    十六进制禁双写；DAG 上游 = hemerocallisShapeProfile 冻结表——11 键中九键材质侧
//    消费〔crownBlossom/crownFoliage = 3c 冠色行消费面本文件零消费〕）──────────────

export { HEMEROCALLIS_PRESET_COLOR_ANCHORS };
export type { HemerocallisPresetColorAnchors } from './hemerocallisShapeProfile';

/** fan 叶卡基色：亮绿 #58a24c（leaf——default/foliage 两卡同源；「bright-green」NC State ＝「yellowish green」FNA 双源；(88,162,76)——G−R = 74 亮绿主相 + R−B = 12 微黄绿尾〔比 iris 50 更绿端——族内绿谱第二位〕） */
export const HEMEROCALLIS_LEAF_CARD_COLOR = HEMEROCALLIS_PRESET_COLOR_ANCHORS.leaf;
/** 瓣带橙红主调 #e07b2d（flowerOrange——「桔红色至桔黄色」FRPS ＝ "orange to reddish orange" FOC + tawny NC State + 照片六帧；(224,123,45)——R−G = 101 橙红主相 + R−B = 179 高暖——花色主锚〔开相主调 + 蕾深端派生基〕） */
export const HEMEROCALLIS_FLOWER_ORANGE_COLOR = HEMEROCALLIS_PRESET_COLOR_ANCHORS.flowerOrange;
/** ∧形眼斑深砖红 #7d3317（eyePatch——「内花被裂片下部一般有∧形彩斑」FRPS 三源同构；(125,51,23)——深砖红端；**色层位非 alpha 位**〔裁定 2〕；兼蕾深橙红端派生源〔mix 0.42——冻结表内派生零新 hex〕） */
export const HEMEROCALLIS_EYE_PATCH_COLOR = HEMEROCALLIS_PRESET_COLOR_ANCHORS.eyePatch;
/** 管喉金黄晕 #f2b544（throatGold——FNA "tepals yellow basally" + 照片四帧金黄喉区；(242,181,68) 高明度金黄——漏斗喉内域色层〔渐扩带金晕〕） */
export const HEMEROCALLIS_THROAT_GOLD_COLOR = HEMEROCALLIS_PRESET_COLOR_ANCHORS.throatGold;
/** 花药紫黑 #32212e（antherPurple——"anthers purplish black" FOC/FNA + 照片深褐黑药；(50,33,46)——紫偏置近黑端〔花药色轴族内第二人口 vs iris 鲜黄〕；蕊柱伸出件点缀一） */
export const HEMEROCALLIS_ANTHER_PURPLE_COLOR = HEMEROCALLIS_PRESET_COLOR_ANCHORS.antherPurple;
/** 花丝浅色 #ead3ac（filamentPale——"filaments free, slightly upcurved-reflexed" FOC 属级浅色丝上弯；(234,211,172) 高明度暖白；蕊柱伸出件点缀二） */
export const HEMEROCALLIS_FILAMENT_PALE_COLOR = HEMEROCALLIS_PRESET_COLOR_ANCHORS.filamentPale;
/** 花柱白-淡橙 #f5e7ce（styleCream——"style white to pale orange" FNA 9–10cm 细长无瓣化；(245,231,206) 白-淡橙端；蕊柱伸出件点缀三〔vs iris styleBlue 瓣化淡蓝——花心语言反对位〕） */
export const HEMEROCALLIS_STYLE_CREAM_COLOR = HEMEROCALLIS_PRESET_COLOR_ANCHORS.styleCream;
/** 花葶绿 #5e9552（scape——「Scape erect, hollow; glabrous」光滑绿葶工程档；(94,149,82) 略深于叶锚的绿同调——葶管/侧枝管材质色） */
export const HEMEROCALLIS_SCAPE_COLOR = HEMEROCALLIS_PRESET_COLOR_ANCHORS.scape;
/** 苞片绿 #6bae5b（bract——「bracts scalelike or lanceolate」绿色小苞弱表达位；(107,174,91) 草质色淡端 = 叶锚提亮一档〔iris bract 同构派生〕——葶系统卡基色） */
export const HEMEROCALLIS_BRACT_COLOR = HEMEROCALLIS_PRESET_COLOR_ANCHORS.bract;

/** canopy 工厂 preset 参合法值（default/foliage = 结构级双卡分源〔3a 卡内容路由〕——本类型 = 材质侧路由面） */
export type HemerocallisMaterialPresetId = 'default' | 'foliage';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(HEMEROCALLIS_LEAF_CARD_COLOR);
const flowerOrangeLinear = new THREE.Color(HEMEROCALLIS_FLOWER_ORANGE_COLOR);
const eyePatchLinear = new THREE.Color(HEMEROCALLIS_EYE_PATCH_COLOR);
const throatGoldLinear = new THREE.Color(HEMEROCALLIS_THROAT_GOLD_COLOR);
const antherPurpleLinear = new THREE.Color(HEMEROCALLIS_ANTHER_PURPLE_COLOR);
const filamentPaleLinear = new THREE.Color(HEMEROCALLIS_FILAMENT_PALE_COLOR);
const styleCreamLinear = new THREE.Color(HEMEROCALLIS_STYLE_CREAM_COLOR);
const scapeLinear = new THREE.Color(HEMEROCALLIS_SCAPE_COLOR);
const bractLinear = new THREE.Color(HEMEROCALLIS_BRACT_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/scape 共用：同公式同相位同常数——管卡同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆大体量草本档（aSeed 个体相位）+ 卡级快颤三档**卡种域
 * 路由**（uv.y 阈值 = 冻结 v 契约派生）：fan 叶卡**大摆幅**（长线形薄叶 6–10
 * rad/s × ≤42mm——叶自基部铰接摆动读向 + aBend 高值域契约实值）/ 葶系统卡**
 * 挺直微摆**（小鳞片苞贴葶 5–8 rad/s × ≤5mm）/ 花卡**高频低幅**（10.5cm 大花
 * + 1m+ 弹性葶端 11–16 rad/s × ≤7mm）。公式方法沿先例验收配方；数值记档：
 * hash 常数 97.417/63.281（与先例相位流去相关）+ 树高锚 **1.075m 同源**
 * （×0.93023——profile slot-0 heightDomain 域中值直读）。
 */
const HEM_WIND = /* glsl */ `
// hemerocallis wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float hemWindPhase = fract(sin(aSeed * 97.417 + 3.9) * 43758.5453);
float hemWindH = clamp(position.y * ${fmt(1 / HEMEROCALLIS_TREE_HEIGHT)}, 0.0, 1.0); // /1.075m 同源锚（profile slot-0 heightDomain [1.00, 0.15] 域中值直读——草本锚同步，3c 实测偏差 >2% 归校准轮）
float hemSway = hemWindH * hemWindH * 0.060 * sin(uTime * 1.35 + hemWindPhase * 6.28318 + hemWindH * 1.7); // 摆幅 0.060 大体量草本档（长叶无刚度 + 1m+ 高葶弹性；相对摆幅 5.6%〔1.075m 锚〕——iris 5.1% 参照上探）/ 频率 1.35（大体量草本轻质量档）
// 卡级快颤三档（卡种域路由 uv.y 阈值 = 冻结 v 契约派生；葶管域 aBend ≡ 0 恒静——葶弹性摆动由整丛缓摆承载）：fan 叶卡大摆幅（长线形薄叶铰接摆 6–10 rad/s × ≤42mm——aBend 高值域契约实值）/ 葶系统卡挺直微摆（小鳞片苞贴葶 5–8 × ≤5mm）/ 花卡高频低幅（大花薄瓣弹性葶端 11–16 × ≤7mm）
float hemIsFlower = step(${fmt(FLOWER_BASE)}, uv.y);
float hemIsScapeCard = step(${fmt(V_LEAF_SCAPE)}, uv.y) * (1.0 - hemIsFlower);
float hemFlutterPhase = fract(sin((aSeed + aLeafRand) * 63.281 + 5.8) * 43758.5453);
float hemFlutterAmp = mix(mix(0.042, 0.005, hemIsScapeCard), 0.007, hemIsFlower); // 大摆幅 ≤42mm（fan 叶卡长叶档）/ 挺直微摆 ≤5mm（葶系统卡）/ 高频低幅 ≤7mm（花卡）
float hemFlutterW = mix(mix(6.0 + 4.0 * hemFlutterPhase, 5.0 + 3.0 * hemFlutterPhase, hemIsScapeCard), 11.0 + 5.0 * hemFlutterPhase, hemIsFlower); // 6–10 / 5–8 / 11–16 rad/s 三档
float hemFlutter = aBend * hemFlutterAmp * sin(uTime * hemFlutterW + hemFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (hemSway + hemFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(hemSway) * 0.15; // 摆动弧线下垂分量
transformed += objectNormal * hemFlutter * 0.9; // 卡面沿法线微扑（葶管 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/scape 共用同一常量——葶管组 aLeafRand/aBend 恒 0 契约） */
const HEM_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 带状叶 SDF（fan 叶卡专用——表面材质与深度材质共用，单一来源禁复制粘贴）──────────

/**
 * 萱草线形带状叶覆盖率·全缘版（fan 叶卡 uv：**u = 卡内横向空间坐标 [0,1]（s =
 * u−0.5 卡心居中——014.1 修复轮族规范，禁相位式误用/零世界投影）**；v = 域
 * 原始坐标 [fanLeaf 域] 归一 lv ∈ [0,1] 基 0 → 尖 1：1 卡 = 1 叶真比例〔无节点
 * 列无位点阵——fan 即结构〕；逐卡 hash 源 = **aLeafRand**）：**带状平直包络**
 * 三差分位 = 近等宽高原（taper = clamp((1−lv)/lc)：lv ≤ 1−lc 恒满宽 hw——**vs
 * iris 纺锤包络指数族的平直改写**；基端满宽 = equitant 鞘基全宽展出读向）+
 * **apex acute 渐尖端**（渐尖带 lc 0.30–0.42 × 渐尖指数 ap 1.25–1.55——
 * 「apex acute」FOC 直句的凸渐尖收窄）+ **全缘零齿载波（absence 锁）**；平行
 * 纵脉弱表达归色层（Nv 8–12 亚像素弱档——「带状平行脉」）。**零 facVnoise
 * 引用是深度材质不挂噪声库的前提**；返回近似符号距离的覆盖率坡（edge/0.022
 * ——1.8–3.0cm 小卡 AA 口径，gardenia/iris 同值）。out 参三通道无条件覆写
 * （X4000 口径——深度调用以哑元接收）。**单一变体三档同体**（全缘 ⇒ 无 alpha
 * 档差位；档差全在色层）。
 */
const HEM_LEAF_SDF = /* glsl */ `
float hemLeafAlpha(vec2 hemUv, float hemR, out float hemLw, out float hemLv, out float hemLh) {
  hemLw = 0.0; hemLv = 0.5; hemLh = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float hemS = hemUv.x - 0.5; // 卡内横向空间坐标（014.1 修复轮族规范——u [0,1] 卡心居中）
  float hemLn = hemUv.y * ${fmt(1 / FAN_LEAF_SPAN)}; // fan 叶域各自归一（fan [vBase, vTip] → lv 基 0 → 尖 1）
  float hemLvN = clamp(hemLn, 0.0, 1.0);
  // 逐卡变奏（aLeafRand 通道）：半宽 0.40–0.46（真比例满幅——真叶宽 1.8–3.0cm 直配卡宽）+ 渐尖带占比 0.30–0.42 + 渐尖指数 1.25–1.55
  float hemH1 = fract(hemR * 7.93);
  float hemHwm = 0.40 + 0.06 * fract(hemH1 * 4.13);
  float hemLc = 0.30 + 0.12 * fract(hemH1 * 6.17); // 渐尖带占比（apex acute 渐尖段——「apex acute」FOC）
  float hemAp = 1.25 + 0.30 * fract(hemH1 * 8.37); // 渐尖指数（凸渐尖——端部加速收窄）
  // 带状平直包络（近等宽高原 + apex acute 渐尖端；全缘零齿载波——absence：alpha 零齿项）
  float hemTaper = clamp((1.0 - hemLvN) / hemLc, 0.0, 1.0); // 高原归一（lv ≤ 1−lc 恒 1 平直——vs iris 纺锤 sin 包络）
  float hemWidth = hemHwm * pow(hemTaper, hemAp);
  float hemEdge = hemWidth - abs(hemS);
  hemLw = clamp(abs(hemS) / max(hemWidth, 0.0001), 0.0, 1.5); // 横向归一（0 中脉 → 1 叶缘——纵脉色层消费）
  hemLv = hemLvN;
  hemLh = hemH1; // 逐卡 hash（变奏色层消费）
  return clamp(hemEdge / 0.022 + 0.5, 0.0, 1.0); // 坡宽 0.022（小卡 AA——三档同步）
}
`;

// ── 苞片 SDF（葶系统卡专用——鳞状-披针形小苞片；表面/深度共用）────────────────────

/**
 * 萱草苞片覆盖率（葶系统卡 uv：u = 卡内横向空间坐标 [0,1]；v = 葶系统卡域
 * [scapeCard] 归一 lv ∈ [0,1] 基 0 → 尖 1）：**鳞状-披针形纺锤包络**（「bracts
 * scalelike or lanceolate」FOC [3]——披针峰前位 pw 0.78–0.90〔包络峰 lv ≈
 * 0.41–0.46 中位前——披针形最宽处中位前读向〕+ 纺锤指数 0.85–1.05 + **双端
 * 收窄零 floor**〔小鳞片无宽鞘基——vs iris 苞片大型剑鞘〔纺锤 + 鞘基 floor
 * 并集〕的卡种差分位〕）。1 卡 = 1 苞片（1.4–2.0cm 小苞弱表达位——真比例）。
 * 逐卡 hash 源 = aLeafRand；坡宽 0.022 同 leaf（小卡 AA 档）。out 参三通道
 * 无条件覆写。**单一变体三档同体**。零 facVnoise（深度同源红线）。
 */
const HEM_BRACT_SDF = /* glsl */ `
float hemBractAlpha(vec2 hemUv, float hemR, out float hemLw, out float hemLv, out float hemLh) {
  hemLw = 0.0; hemLv = 0.5; hemLh = 0.0; // 无条件覆写基线（X4000 口径）
  float hemS = hemUv.x - 0.5; // 卡内横向空间坐标（族规范）
  float hemLn = (hemUv.y - ${fmt(SCAPE_CARD_BASE)}) * ${fmt(1 / SCAPE_CARD_SPAN)}; // 葶系统卡域归一（苞片单卡种）
  float hemLvN = clamp(hemLn, 0.0, 1.0);
  // 逐卡变奏：半宽 0.42–0.48（小苞满幅）+ 披针峰前位 0.78–0.90 + 纺锤指数 0.85–1.05
  float hemH1 = fract(hemR * 8.29);
  float hemHwm = 0.42 + 0.06 * fract(hemH1 * 4.13);
  float hemPw = 0.78 + 0.12 * fract(hemH1 * 6.17); // 披针峰前位（「lanceolate」——最宽处中位前）
  float hemSp = 0.85 + 0.20 * fract(hemH1 * 5.29); // 纺锤指数（sin 包络腰身）
  // 鳞状-披针形纺锤包络（双端收窄零 floor——小鳞片无宽鞘基）
  float hemEnv = hemHwm * pow(sin(3.14159 * pow(hemLvN, hemPw)), hemSp);
  float hemEdge = hemEnv - abs(hemS);
  hemLw = clamp(abs(hemS) / max(hemEnv, 0.0001), 0.0, 1.5);
  hemLv = hemLvN;
  hemLh = hemH1;
  return clamp(hemEdge / 0.022 + 0.5, 0.0, 1.0); // 坡宽 0.022（小卡 AA——三档同步）
}
`;

// ── 花卡结构核心（单朵卡心锚定——014.10R；表面/深度共用）──────────────────────────

/**
 * 花卡结构核心（**014.10R Step 2 单朵卡心锚定——gardenia/iris 逐字结构**，
 * 朵级真比例第八资产·草本第二例）：hemFSpread = 横向坐标重建保留（方案 A——
 * s 为位心绝对坐标，表面/深度两材质同名同值）；**hemFSite = 朵位锚定卡 uv
 * 中心**——bx = s − s_c、by = (t − v_center)·ASP2〔名义 1/span〕、变奏 hash
 * 源 = 散列预处理 fract(s_c·4093.7)（signed 实数散列——CPU/GPU 逐位一致）、
 * present 恒 1（株级疏布归 3a 人口层〔花位自苞片位零 rng 确定性派生——蝶旋
 * 聚伞 sequential 读向的工程位〕；卡级缺席语义废止）。**零 facVnoise**
 * （inline ALU——深度同源红线）。v 采原始域坐标（域路由判定 v ≥ FLOWER_BASE
 * 依赖）。
 */
const HEM_FLOWER_SITE = /* glsl */ `
// 横向坐标重建（方案 A 保留）：花卡 uv.u = 卡心横向锚 s_c（014.10R Step 2 花木族语义——观花族铺开第八资产；signed 实数，与 aLeafRand 同值双消费），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/花卡宽域中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——3a 外向仰面卡法线恒与 UP 非共线，前提结构性成立；归一分母单源 = HEMEROCALLIS_FLOWER_CARD_W_MID）。
// 表面/深度两材质同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float hemFSpread(vec3 hemFWPos, vec3 hemFWNrm) {
  return dot(hemFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), hemFWNrm))) / ${fmt(HEMEROCALLIS_FLOWER_CARD_W_MID)};
}
// 朵位锚定（014.10R Step 2 单朵卡心锚定）：1 卡 = 1 朵（朵级真比例第八例）⇒ 位心 = 卡 uv 中心；
// bx = s − s_c（卡内横向坐标）/ by = (t − v_center)·ASP2（卡心纵向锚 + 名义折算）/ hash 源 = fract(s_c·4093.7) 散列预处理 / present 恒 1（株级疏布归 3a 人口层——卡级缺席语义废止）。
vec4 hemFSite(float hemFS, float hemFT, float hemFPh) {
  float hemFHm = fract(hemFPh * 4093.7); // 散列预处理（s_c signed 实数 → [0,1) 变奏 hash 源；乘法散列 CPU/GPU 逐位一致）
  return vec4(hemFS - hemFPh, (hemFT - ${fmt(HEM_FLOWER_V_CENTER)}) * ${fmt(HEM_FLOWER_V_TO_S)}, hemFHm, 1.0);
}
`;

/**
 * 花卡覆盖率（High 全形——**漏斗管基双段 + 内外两轮同形宽差复合场直接驱动
 * alpha**，花型谱系第十二式）：alpha = max(管基圆柱盘, 外轮 limb, 内轮 limb)
 * （三层联合——**管基漏斗域进 alpha 联合**〔漏斗基无孔——nerium 管构型参照
 * 的萱草差分：iris 第三层花柱为纯色层〕）。**双 z³ 正确链**（z→z²→z³ = z²·z
 * ——iris 机制直接复制；禁 z⁴/z⁵ 错链）+ **60° 错相位双层**（3+3 互生轮——
 * 内峰对外谷）+ **零姿态偏置**（裁定 2 差分一：近等长同姿态——iris 方向偏置
 * 项整项删除）+ **宽差 pow 域反转**（差分二：外轮窄带 pow1.10–1.30 / 内轮宽
 * pow0.60–0.72）+ **皱波缘载波**（cerasifera cos25θ 谱——sin(pet·25) pet 域
 * 等价免 atan；内轮全幅 0.012 / 外轮减半 0.006）+ **瓣端反曲**（(1−0.05·pet⁶)
 * 端部 r 衰减）。色通道九路（var / open / outCov / innCov / throat / eye /
 * fil / anth / style）不影响 alpha 形状、只乘色——蕊柱伸出件与眼斑均色层位
 * （disc 不含其场）。out 参九通道无条件覆写（X4000 口径）。零 facVnoise 零
 * atan（深度同源红线）。半径域按卡单位（W_MID = 3a 冻结）：rbO 0.38–0.42 /
 * rbI 0.39–0.44（近等长内微长谱——真比例 0.9–1.0）+ 皱波余量 ⊂ 卡半幅。
 */
const HEM_FLOWER_ALPHA = /* glsl */ `
float hemFlowerAlpha(vec2 hemFUv, float hemFS, float hemFRand, out float hemVar, out float hemOpen, out float hemOutCov, out float hemInnCov, out float hemThroatCov, out float hemEyeCov, out float hemFilCov, out float hemAnthCov, out float hemStyleCov) {
  hemVar = 0.5; hemOpen = 1.0; hemOutCov = 0.0; hemInnCov = 0.0; hemThroatCov = 0.0; hemEyeCov = 0.0; hemFilCov = 0.0; hemAnthCov = 0.0; hemStyleCov = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float hemFT = hemFUv.y; // 原始域坐标（平移不变场）
  float hemFPh = hemFUv.x; // 卡心横向锚 s_c（014.10R Step 2 几何冻结契约；signed 实数）
  vec4 hemFSi = hemFSite(hemFS, hemFT, hemFPh);
  vec2 hemFBp = vec2(hemFSi.x, hemFSi.y); // 朵内坐标（各向同性折算）
  float hemFD = length(hemFBp);
  float hemFRg = max(hemFD, 0.0001); // 方向分量除法守卫（蕊柱上位楔消费）
  float hemHm = hemFSi.z;
  // 朵级谱位（同花深浅双谱——FNA "darker tawny orange zones" 朵间统计变奏）
  hemVar = hemFSi.w * clamp(0.35 + (fract(hemHm * 4.13) - 0.5) * 0.70 + (fract(hemHm * 6.37) - 0.5) * 0.30, 0.0, 1.0);
  // 开/蕾二态人口门（bloomOpenCount/花位 单源派生 fraction = ${fmt(HEM_BLOOM_OPEN_FRACTION)}——hash top fraction 位为开相；蕾深橙红端；**色变位非形态位**——形态归 3a 卡内容路由）
  hemOpen = step(1.0 - ${fmt(HEM_BLOOM_OPEN_FRACTION)}, fract(hemHm * 7.77 + 0.21));
  // 半径与形态域（朵级真比例——面视瓣带投影物理域：rbO/rbI 近等长内微长谱〔差分一〕；kfT 管口圆柱 ≈ 全花长 1/4 折算〔差分三〕）
  float hemFRbO = 0.38 + 0.04 * fract(hemHm * 5.19); // 外轮半径 0.38–0.42
  float hemFRbI = 0.39 + 0.05 * fract(hemHm * 7.41); // 内轮半径 0.39–0.44（近等长——内微长谱端〔FNA 内 7.5–8.5 ≥ 外 7–8〕）
  float hemKfT = 0.15 + 0.04 * fract(hemHm * 3.67); // 管口圆柱域 0.15–0.19（花被管 2–3cm ≈ 全花长 1/4 的面视折算——nerium 管构型参照圆柱段）
  float hemKfO = 0.20 + 0.04 * fract(hemHm * 8.53); // 外轮爪环 0.20–0.24
  float hemKfI = 0.24 + 0.04 * fract(hemHm * 6.71); // 内轮爪环 0.24–0.28（漏斗渐扩承接位——圆柱→漏斗过渡域）
  float hemPwO = 1.10 + 0.20 * fract(hemHm * 4.77); // 外轮瓣形指数 1.10–1.30（窄带状——急落窄瓣〔差分二宽差反转〕）
  float hemPwI = 0.60 + 0.12 * fract(hemHm * 7.09); // 内轮瓣形指数 0.60–0.72（宽瓣——缓落〔「内三片常比外三片宽大」〕）
  float hemRot0 = (fract(hemHm * 9.41) - 0.5) * 0.48; // 朵级微旋 ±0.24 rad（小抖动禁全周——同姿态轮向多样）
  // —— 外轮场（z³ 正确链 z→z²→z³；**零方向偏置**——近等长同姿态〔裁定 2 差分一〕）——
  float hemAO = -1.5708 + hemRot0;
  float hemCO = cos(hemAO);
  float hemSO = sin(hemAO);
  vec2 hemZO = vec2(hemFBp.x * hemCO + hemFBp.y * hemSO, hemFBp.y * hemCO - hemFBp.x * hemSO);
  vec2 hemZO2 = vec2(hemZO.x * hemZO.x - hemZO.y * hemZO.y, 2.0 * hemZO.x * hemZO.y); // z²
  float hemRe3O = hemZO2.x * hemZO.x - hemZO2.y * hemZO.y; // Re(z³) = Re(z²·z)——正确链终点（iris 机制直接复制）
  float hemR2O = max(dot(hemFBp, hemFBp), 0.000001); // r² 除法下限守卫（014.10R 求值链 total 化）
  float hemC3O = clamp(hemRe3O / (hemR2O * sqrt(hemR2O)), -1.0, 1.0); // cos3θ 显式界 [-1,1]（|z|³ = r²·√r²）
  float hemPetO = clamp(0.5 + 0.5 * hemC3O, 0.0, 1.0); // 三瓣波显式界 [0,1]（峰 = 瓣心 / 谷 = 瓣间）
  // —— 内轮场（+60° 错相位 = 3+3 互生轮——内峰对外谷；z³ 同链独立旋转）——
  float hemAI = hemAO + 1.0472;
  float hemCI = cos(hemAI);
  float hemSI = sin(hemAI);
  vec2 hemZI = vec2(hemFBp.x * hemCI + hemFBp.y * hemSI, hemFBp.y * hemCI - hemFBp.x * hemSI);
  vec2 hemZI2 = vec2(hemZI.x * hemZI.x - hemZI.y * hemZI.y, 2.0 * hemZI.x * hemZI.y); // z²
  float hemRe3I = hemZI2.x * hemZI.x - hemZI2.y * hemZI.y; // Re(z³) 第二链
  float hemR2I = max(dot(hemFBp, hemFBp), 0.000001);
  float hemC3I = clamp(hemRe3I / (hemR2I * sqrt(hemR2I)), -1.0, 1.0);
  float hemPetI = clamp(0.5 + 0.5 * hemC3I, 0.0, 1.0);
  // —— 瓣端反曲（"often recurved apically" FOC 属级——端部 r 衰减读向：中脉尖向 pet⁶ 门缩短）——
  float hemRadO = hemFRbO * (1.0 - 0.05 * pow(hemPetO, 6.0)) * (hemKfO + (0.94 - hemKfO) * pow(hemPetO, hemPwO)); // 外轮场（窄带状 pow 1.10–1.30——宽差反转位）+ 反曲 −5%
  float hemRadI = hemFRbI * (1.0 - 0.04 * pow(hemPetI, 6.0)) * (hemKfI + (0.92 - hemKfI) * pow(hemPetI, hemPwI)); // 内轮场（宽瓣 pow 0.60–0.72）+ 反曲 −4%
  // —— 皱波缘载波（cerasifera cos25θ 谱消费——pet 域高频载波免 atan；缘带 pet³ 门：内轮 margins wavy FNA 承重全幅 0.012 / 外轮 smooth 减半 0.006）——
  float hemEdgeO = hemRadO - hemFD + 0.006 * sin(hemPetO * 25.0 + hemHm * 6.28318) * pow(hemPetO, 3.0); // 外轮 limb（弱波 ×0.5）
  float hemEdgeI = hemRadI - hemFD + 0.012 * sin(hemPetI * 25.0 + hemHm * 6.28318) * pow(hemPetI, 3.0); // 内轮 limb（皱波全幅——"margin sometimes crinkly-undulate"）
  // —— 管基漏斗域（差分三：管口圆柱恒径盘——**进 alpha 联合**〔漏斗基无孔〕；渐扩过渡 = 圆柱盘 ∪ 双轮爪环递扩 kfT→kfO→kfI）——
  float hemEdgeT = hemKfT * hemFRbI - hemFD; // 圆柱段恒径盘（nerium 管构型参照的圆柱位）
  // —— 内域罩（色层覆盖优先级：内轮 > 外轮；喉金 > 眼斑；蕊柱件最上）——
  hemOutCov = hemFSi.w * clamp(hemEdgeO / 0.05 + 0.5, 0.0, 1.0);
  hemInnCov = hemFSi.w * clamp(hemEdgeI / 0.05 + 0.5, 0.0, 1.0);
  hemThroatCov = hemFSi.w * clamp((hemKfT * 1.4 * hemFRbI - hemFD) / 0.05 + 0.5, 0.0, 1.0); // 漏斗渐扩金晕域（圆柱口 ×1.4 渐扩位——"yellow basally" FNA）
  // —— ∧形眼斑（「内花被裂片下部一般有∧形彩斑」FRPS 三源——内轮下部域中脉向延伸楔 extent = 0.30+0.25·petI²〔∧/星臂统计形——中脉向尖出〕；色层位非 alpha 位 + 开相门控）——
  float hemRnI = hemFD / max(hemRadI, 0.0001); // 内轮归一径向
  float hemEyeExt = 0.30 + 0.25 * pow(hemPetI, 2.0); // 中脉向延伸远 / 缘向近（∧楔形）
  hemEyeCov = pow(hemPetI, 2.5) * (1.0 - smoothstep(hemEyeExt - 0.06, hemEyeExt + 0.06, hemRnI)) * smoothstep(0.08, 0.14, hemRnI) * hemInnCov * hemOpen * (1.0 - hemThroatCov);
  // —— 蕊柱伸出件（花心伸出相为身份位——vs iris 黄药内藏位反对位；三件全色层位非 alpha 位 + 开相门控〔蕾相闭合零伸出件〕）——
  float hemPetFil = max(hemPetO, hemPetI); // 六向射线（外/内轮峰并——丝 6 与瓣带同向错列的统计代表）
  hemFilCov = pow(hemPetFil, 10.0) * smoothstep(0.13, 0.17, hemRnI) * (1.0 - smoothstep(0.40, 0.46, hemRnI)) * hemOpen * hemFSi.w; // 长雄蕊丝 4–5cm 浅色上弯（径带射线）
  hemAnthCov = pow(hemPetFil, 12.0) * smoothstep(0.36, 0.39, hemRnI) * (1.0 - smoothstep(0.43, 0.46, hemRnI)) * (0.55 + 0.45 * sin(hemFD * 120.0 + hemHm * 50.0)) * hemOpen * hemFSi.w; // 紫黑药点（丝端径带点载波——蕊位弱表达〔mume 纪律谱〕）
  float hemColW = pow(clamp(hemFBp.y / hemFRg, 0.0, 1.0), 14.0); // 上位窄楔（细长直立花柱的单向统计形——免 atan 方向分量幂门；命名 Col = column 楔——与 iris 姿态偏置 Up/Dn 标识符零混淆）
  hemStyleCov = hemColW * smoothstep(0.10, 0.14, hemRnI) * (1.0 - smoothstep(0.38, 0.50, hemRnI)) * hemOpen * hemFSi.w; // 细花柱白-淡橙（"style white to pale orange" 9–10cm 无瓣化）
  // alpha = 三层联合（管基圆柱盘 ∪ 外轮 ∪ 内轮——蕊柱件/眼斑色层不进 disc：色层不影响 alpha——族判例）
  float hemDisc = mix(-1.0, max(hemEdgeT, max(hemEdgeO, hemEdgeI)), hemFSi.w); // 嵌套双参 max（GLSL ES 无三参重载——3c 活体验证发现编译失败、主代裁 A 修复 2026-10-23；max 结合律语义逐位一致）
  return clamp(hemDisc / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（朵缘级——族花卡同档）
}
`;

/**
 * 花卡覆盖率（Mid/Low 简版）：alpha 核心 = **盘级**（rbI·0.88 缓坡圆——影
 * pass 不吃瓣级账同判，双层场/管喉/眼斑/蕊柱件随档去）；色通道降为盘级统计
 * （**开/蕾二态统计保留**——盛花葶阵轮转读向的远距主承载 + var 双谱位）。
 * 深度材质三档同体取用本版；Low default 花面壳卡同 v 域消费（3a 壳卡判例）。
 */
const HEM_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float hemFlowerAlpha(vec2 hemFUv, float hemFS, float hemFRand, out float hemVar, out float hemOpen, out float hemOutCov, out float hemInnCov, out float hemThroatCov, out float hemEyeCov, out float hemFilCov, out float hemAnthCov, out float hemStyleCov) {
  hemVar = 0.5; hemOpen = 1.0; hemOutCov = 0.0; hemInnCov = 0.0; hemThroatCov = 0.0; hemEyeCov = 0.0; hemFilCov = 0.0; hemAnthCov = 0.0; hemStyleCov = 0.0; // 中性（近景子域随档去）
  float hemFT = hemFUv.y;
  float hemFPh = hemFUv.x;
  vec4 hemFSi = hemFSite(hemFS, hemFT, hemFPh);
  vec2 hemFBp = vec2(hemFSi.x, hemFSi.y);
  float hemFD = length(hemFBp);
  float hemFRbI = 0.39 + 0.05 * fract(hemFSi.z * 7.41);
  float hemDiscR = hemFRbI * 0.88; // 盘级 alpha（双层场/管喉/眼斑/蕊柱件随档去——影 texel 与中距下不可辨）
  // 双谱位 + 开/蕾二态统计保留（远读花色身份主承载——盛花葶阵轮转读向）
  hemVar = hemFSi.w * clamp(0.35 + (fract(hemFSi.z * 4.13) - 0.5) * 0.70 + (fract(hemFSi.z * 6.37) - 0.5) * 0.30, 0.0, 1.0);
  hemOpen = step(1.0 - ${fmt(HEM_BLOOM_OPEN_FRACTION)}, fract(hemFSi.z * 7.77 + 0.21));
  hemInnCov = hemFSi.w * clamp((hemDiscR - hemFD) / 0.05 + 0.5, 0.0, 1.0); // 盘级内域
  float hemDisc = mix(-1.0, hemDiscR - hemFD, hemFSi.w);
  return clamp(hemDisc / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 四路域路由 + 实心守卫（冠卡影深度材质）：**v < V_LEAF_SCAPE 带状
 * 叶 SDF〔fan 域〕/ [V_LEAF_SCAPE, FIRST_NONCARD) 苞片 SDF〔葶系统卡域〕/
 * 后两域（花 ∥ 葶管）按冻结 v 序路由——花卡 SIMPLE alpha + 葶管实心〔守卫赋值
 * 1.0〕**（域守卫 + rand 守卫双保险；**花卡域 rand 守卫 = abs 判零**〔014.10R
 * Step 2——花卡 rand = 卡心横向锚 s_c 为 signed 实数，负锚卡不误判实心，
 * gardenia/iris 同款〕；叶/苞片卡域 rand 判零 = 管组 aLeafRand 恒 0 实心守卫
 * ——platanus 恒等 attribute 先例）。**不随 preset 分叉**（两卡共享深度链——
 * foliage 几何下葶系统/花域分支 = 无害死码）。单返回形态 + 声明处初始化
 * （T021.8 X4000 修复口径——初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest
 * 误裁影几何）。花/管先后序 = FLOWER_BEFORE_TUBE 冻结值派生（合并对账位①）。
 */
const hemDepthAlphaGLsl = (flowerFirst: boolean): string => (flowerFirst
  ? /* glsl */ `
float hemDepthAlpha(vec2 hemUv, float hemRand) {
  float hemD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；未匹配域 → 守卫方向实心）
  if (hemUv.y < ${fmt(V_LEAF_SCAPE)}) {
    float hemDLw = 0.0; float hemDLv = 0.5; float hemDLh = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    hemD = mix(1.0, hemLeafAlpha(vec2(hemUv.x, hemUv.y), hemRand, hemDLw, hemDLv, hemDLh), step(0.0001, hemRand)); // fan 叶卡带状裁切（域 + rand 双守卫）
  } else if (hemUv.y < ${fmt(FIRST_NONCARD)}) {
    float hemDBw = 0.0; float hemDBv = 0.5; float hemDBh = 0.0; // 哑元 out 参
    hemD = mix(1.0, hemBractAlpha(vec2(hemUv.x, hemUv.y), hemRand, hemDBw, hemDBv, hemDBh), step(0.0001, hemRand)); // 葶系统卡苞片裁切（域 + rand 双守卫）
  } else if (hemUv.y < ${fmt(TUBE_BASE)}) {
    float hemDVar = 0.5; float hemDOpen = 1.0; float hemDO = 0.0; float hemDI = 0.0; float hemDT = 0.0; float hemDE = 0.0; float hemDF = 0.0; float hemDA = 0.0; float hemDS = 0.0; // 哑元 out 参（色通道哑元——影 pass 不吃瓣级账）
    hemD = mix(1.0, hemFlowerAlpha(vec2(hemUv.x, hemUv.y), hemFSpread(vTreePos, vCardNrm), hemRand, hemDVar, hemDOpen, hemDO, hemDI, hemDT, hemDE, hemDF, hemDA, hemDS), step(0.0001, abs(hemRand))); // 花卡裁切（SIMPLE 三档同体；abs 判零——s_c signed）
  } else {
    hemD = 1.0; // 葶管实心（光滑圆截面管无裁切——emitBarkDomainTube 皮域原生实心）
  }
  return hemD;
}
`
  : /* glsl */ `
float hemDepthAlpha(vec2 hemUv, float hemRand) {
  float hemD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；未匹配域 → 守卫方向实心）
  if (hemUv.y < ${fmt(V_LEAF_SCAPE)}) {
    float hemDLw = 0.0; float hemDLv = 0.5; float hemDLh = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    hemD = mix(1.0, hemLeafAlpha(vec2(hemUv.x, hemUv.y), hemRand, hemDLw, hemDLv, hemDLh), step(0.0001, hemRand)); // fan 叶卡带状裁切（域 + rand 双守卫）
  } else if (hemUv.y < ${fmt(FIRST_NONCARD)}) {
    float hemDBw = 0.0; float hemDBv = 0.5; float hemDBh = 0.0; // 哑元 out 参
    hemD = mix(1.0, hemBractAlpha(vec2(hemUv.x, hemUv.y), hemRand, hemDBw, hemDBv, hemDBh), step(0.0001, hemRand)); // 葶系统卡苞片裁切（域 + rand 双守卫）
  } else if (hemUv.y < ${fmt(FLOWER_BASE)}) {
    hemD = 1.0; // 葶管实心（光滑圆截面管无裁切——emitBarkDomainTube 皮域原生实心）
  } else {
    float hemDVar = 0.5; float hemDOpen = 1.0; float hemDO = 0.0; float hemDI = 0.0; float hemDT = 0.0; float hemDE = 0.0; float hemDF = 0.0; float hemDA = 0.0; float hemDS = 0.0; // 哑元 out 参（色通道哑元——影 pass 不吃瓣级账）
    hemD = mix(1.0, hemFlowerAlpha(vec2(hemUv.x, hemUv.y), hemFSpread(vTreePos, vCardNrm), hemRand, hemDVar, hemDOpen, hemDO, hemDI, hemDT, hemDE, hemDF, hemDA, hemDS), step(0.0001, abs(hemRand))); // 花卡裁切（SIMPLE 三档同体；abs 判零——s_c signed）
  }
  return hemD;
}
`);

const HEM_DEPTH_ALPHA = hemDepthAlphaGLsl(FLOWER_BEFORE_TUBE);

// ── 叶域体（fan 叶卡骨架）────────────────────────────────────────────────────────

/** 带状叶卡头（<map_fragment> 后注入；u = 卡内横向坐标 / v 域原始坐标——冻结 uv 契约消费） */
const hemLeafHead = (baseColor: string): string => /* glsl */ `
// hemerocallis:leaf —— 带状叶 SDF 裁切 + 基色（卡内横向坐标〔卡心居中〕+ v 域原始坐标——冻结 uv 契约消费；逐卡 hash 源 = vLeafRand〔hemLh 域〕）
float hemLw; float hemLv; float hemLh;
float hemAlpha = hemLeafAlpha(vUv, vLeafRand, hemLw, hemLv, hemLh);
diffuseColor.a = hemAlpha;
hemCardAlpha = hemAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${baseColor}; // 基色（绝对赋值；fan 叶 = leaf 亮绿——色锚单源）
`;

/** 逐卡变奏（SDF 逐卡 hash hemLh 域——hue 中心阻尼式 ∥ luma 单边式：**色相两端
 *  钳绿轴**（冷绿 ↔ 亮绿——**禁调黄绿端**：暖端 R−B 上探 ≤ +6%〔基色 R−B = 12
 *  的比例上限〕，vs iris 暖端 +14% 黄绿——bright-green/yellowish green 双源
 *  直读的更绿端锁定）+ 明度 ±12%） */
const HEM_LEAF_VAR = /* glsl */ `
float hemHueT = 0.5 + (fract(hemLh * 5.317 + 0.37) - 0.5);
vec3 hemHue = mix(vec3(0.95, 1.00, 1.05), vec3(1.03, 1.02, 0.97), hemHueT);
float hemLuma = 0.94 + 0.12 * fract(hemLh * 7.113 + 0.19);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.17m
 *  ≈ 丛幅 1/4〔0.68m 档〕；采样偏移与先例去相关） */
const HEM_LEAF_CLUMP = /* glsl */ `
hemClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.53, vTreePos.y * 1.9 - vTreePos.z * 0.47) * 6.0 + vec2(37.7, 59.1));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 ≈0.12m 工程占位锚
 *  〔1.075m 锚等比 0.11——fan 基盘密生带〕；带宽 0.50 ≈ 叶丛主体带 0.4–0.7m；
 *  3c 实测同步轮回调位） */
const HEM_LEAF_SHADE = /* glsl */ `
float hemShade = clamp((vTreePos.y - 0.12) / 0.50, 0.0, 1.0); // 丛冠基 ≈0.12m 工程占位（1.075m 锚等比——3c 未出实测占位保留，同步轮回调位见模块头）
`;

/** High 专属：**平行纵脉弱表达**（「带状平行脉」Spec §材质相——亚像素弱档：
 *  cos 载波 Nv 8–12〔「数条」统计代表非逐脉复刻——记档同 camellia 细锯齿档〕
 *  × 幅值 0.024 × 叶内域门控〔自中脉向叶缘〕）。纯 ALU。 */
const HEM_LEAF_VEIN = /* glsl */ `
float hemVNv = 8.0 + 4.0 * fract(hemLh * 3.71); // 平行纵脉统计密度带（「带状平行脉」8–12 逐卡变奏；记档：逐脉不复刻）
float hemVein = cos(hemLw * 3.14159 * hemVNv); // 平行纵脉载波（沿叶长平行排列——cos 含中脉位 lw=0 峰）
float hemVGate = smoothstep(0.03, 0.10, hemLw) * (1.0 - smoothstep(0.82, 1.0, hemLw)) * smoothstep(0.05, 0.15, hemLv) * (1.0 - smoothstep(0.80, 0.92, hemLv)); // 纵脉域门控（叶内中段——渐尖段 lv 上界收）
`;

/** fan 叶 High：合成（叶团乘子 + 纵脉微载波） */
const HEM_LEAF_MUL_HIGH = /* glsl */ `
vec3 hemMul = hemHue * hemLuma * (0.78 + 0.22 * hemShade) * (0.94 + 0.10 * hemClumpR); // shade 地板 0.78（沿先例宏距暗叶可读性口径）
hemMul *= vec3(1.0 + hemVein * hemVGate * 0.024); // 平行纵脉微载波（亚像素弱档 ×0.024）
diffuseColor.rgb *= hemMul;
`;

/** fan 叶 Mid/Low：合成（去叶团/纵脉——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const HEM_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 hemMul = hemHue * hemLuma * (0.78 + 0.22 * hemShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= hemMul;
`;

/** fan 叶域体组装（基色 = leaf 亮绿；档位差在色层段） */
const fanLeafBody = (level: ProceduralLevel): string =>
  level === 'high'
    ? hemLeafHead(v3(leafLinear)) + HEM_LEAF_VAR + HEM_LEAF_CLUMP + HEM_LEAF_SHADE + HEM_LEAF_VEIN + HEM_LEAF_MUL_HIGH
    : hemLeafHead(v3(leafLinear)) + HEM_LEAF_VAR + HEM_LEAF_SHADE + HEM_LEAF_MUL_SIMPLE;

/** 葶系统卡 High：合成（变奏 + shade——小鳞片苞弱表达位：缘带不建〔志书无膜
 *  质缘句——absence〕，变奏 + shade 承载） */
const HEM_BRACT_MUL_HIGH = /* glsl */ `
vec3 hemMul = hemHue * hemLuma * (0.80 + 0.20 * hemShade); // 苞片变奏 + shade（小苞弱表达位）
diffuseColor.rgb *= hemMul;
`;

/** 葶系统卡域体组装（基色 = bract 苞绿；苞片 SDF 独立语言——vs iris 剑叶共域差分） */
const bractCardBody = (level: ProceduralLevel): string => {
  const head = /* glsl */ `
// hemerocallis:bract —— 苞片 SDF 裁切 + 基色（鳞状-披针形小苞片——葶系统卡单卡种〔裸葶零茎生叶〕；u = 卡内横向坐标 + v 域原始坐标）
float hemLw; float hemLv; float hemLh;
float hemAlpha = hemBractAlpha(vUv, vLeafRand, hemLw, hemLv, hemLh);
diffuseColor.a = hemAlpha;
hemCardAlpha = hemAlpha;
diffuseColor.rgb = ${v3(bractLinear)}; // 苞绿基色（绝对赋值——色锚单源）
`;
  return level === 'high'
    ? head + HEM_LEAF_VAR + HEM_LEAF_SHADE + HEM_BRACT_MUL_HIGH
    : head + HEM_LEAF_VAR + HEM_LEAF_SHADE + /* glsl */ `
vec3 hemMul = hemHue * hemLuma * (0.80 + 0.20 * hemShade); // Mid/Low 平色（变奏 + shade）
diffuseColor.rgb *= hemMul;
`;
};

// ── 花域体（default 卡专属段）────────────────────────────────────────────────────

/** 花域头（alpha 调用——方案 A 横向重建 + 卡心锚定；High/Mid/Low 同体——档差在 hemFlowerAlpha 变体） */
const HEM_FLOWER_HEAD = /* glsl */ `
// hemerocallis:flower —— 朵级漏斗花卡 SDF 裁切（方案 A 横向重建 + 卡心锚定〔014.10R Step 2〕——花卡域，冻结 v 契约消费；u = 卡心横向锚 s_c）
float hemVar; float hemOpen; float hemOutCov; float hemInnCov; float hemThroatCov; float hemEyeCov; float hemFilCov; float hemAnthCov; float hemStyleCov;
float hemFAlpha = hemFlowerAlpha(vUv, hemFSpread(vTreePos, vCardNrm), vLeafRand, hemVar, hemOpen, hemOutCov, hemInnCov, hemThroatCov, hemEyeCov, hemFilCov, hemAnthCov, hemStyleCov);
diffuseColor.a = hemFAlpha;
hemCardAlpha = hemFAlpha; // 跨 include 域变量（透光消费）
`;

/** 花域色合成·High（**外轮主调 → 内轮微亮覆盖 → ∧形眼斑 → 管喉金晕 → 蕊柱
 *  伸出件三色层**——色锚常量 = HEMEROCALLIS_PRESET_COLOR_ANCHORS 单源直进 GLSL
 *  绝对赋值〔profile 上游〕；蕾深端 = flowerOrange×eyePatch 0.42 冻结表派生
 *  〔零新 hex〕；开/蕾二态 = 色变位主结构） */
const HEM_FLOWER_COLOR = /* glsl */ `
// 开/蕾二态色变（iris 全开式差分——蕾深橙红端 + 开花主调；人口门 = 材质侧每朵 hash top fraction）
vec3 hemOpenCol = ${v3(flowerOrangeLinear)} * (0.90 + 0.18 * hemVar); // 开花主调（朵间 luma 双谱——"darker tawny orange zones" 统计）
vec3 hemBudCol = mix(${v3(flowerOrangeLinear)}, ${v3(eyePatchLinear)}, 0.42); // 蕾深橙红端（冻结表派生——读向 ⊂ Spec 深橙红端）
vec3 hemOutCol = mix(hemBudCol, hemOpenCol * 0.97, hemOpen); // 外轮（微深——窄带状瓣背读向）
vec3 hemInnCol = mix(hemBudCol, hemOpenCol * 1.03, hemOpen); // 内轮（微亮——宽瓣受光读向）
vec3 hemFCol = hemOutCol;
hemFCol = mix(hemFCol, hemInnCol, hemInnCov); // 内轮覆盖（内宽于外的近景读向）
hemFCol = mix(hemFCol, ${v3(eyePatchLinear)}, hemEyeCov * 0.88); // ∧形眼斑（内轮下部域——种级近景识别特征三源）
hemFCol = mix(hemFCol, ${v3(throatGoldLinear)}, hemThroatCov * 0.92); // 管喉金黄晕（漏斗渐扩内域——"yellow basally" FNA）
hemFCol = mix(hemFCol, ${v3(filamentPaleLinear)}, hemFilCov * 0.75); // 长雄蕊丝（浅色上弯——伸出相身份位）
hemFCol = mix(hemFCol, ${v3(antherPurpleLinear)}, hemAnthCov * 0.85); // 紫黑药点（丝端点缀——花药色轴族内第二人口）
hemFCol = mix(hemFCol, ${v3(styleCreamLinear)}, hemStyleCov * 0.85); // 细花柱（白-淡橙——无瓣化伸出 vs iris 瓣化反对位）
diffuseColor.rgb = hemFCol;
`;

/** 花域色合成·Mid/Low 简版（盘级：开/蕾二态 + 主调谱位统计——橙红主调 + 蕾深
 *  端 = 盛花葶阵轮转读向的远距主承载；管喉/眼斑/蕊柱件近景子域随档去〔族判例〕） */
const HEM_FLOWER_COLOR_SIMPLE = /* glsl */ `
vec3 hemFCol = mix(mix(${v3(flowerOrangeLinear)}, ${v3(eyePatchLinear)}, 0.42), ${v3(flowerOrangeLinear)} * (0.92 + 0.14 * hemVar), hemOpen); // 开/蕾二态远读统计（与 High 双谱底同锚）
diffuseColor.rgb = hemFCol;
`;

/** 背光透射·default（<opaque_fragment> 前注入 outgoingLight）。**fan 叶域
 *  0.30 草质薄叶高透端**（值域链：camellia 0.18 厚革质 < nerium 0.185 <
 *  syringa 0.192 革质-厚纸质 < iris 0.30 ＝ **本例 0.30 草质薄叶高透带**——
 *  「草质」高透带的草本第二例〔长线形薄叶同判〕）+ 亮绿透光色；葶系统卡 0.24
 *  草质；花域 **0.12 薄瓣微透**（lagerstroemia/iris 花域 0.12 同值——橙红透
 *  光色）。
 */
const HEM_TRANSLUCENCY_DEFAULT = /* glsl */ `
// hemerocallis:canopy —— 背光透射（域分档 v 路由：fan 叶域 0.30 草质薄叶高透 / 葶系统卡 0.24 / 花域 0.12 薄瓣微透）
#if NUM_DIR_LIGHTS > 0
  float hemBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float hemTransVar = 0.55 + 0.45 * fract(vLeafRand * 9.137 + 0.53); // 逐卡透光强度变奏（main 顶层声明：跨 include 域可见）
  if (vUv.y >= ${fmt(FLOWER_BASE)}) {
    outgoingLight += vec3(0.95, 0.55, 0.20) * directionalLights[0].color * pow(hemBackF, 3.0) * hemTransVar * hemCardAlpha * 0.12; // 花域薄瓣微透（橙红透光色）
  } else if (vUv.y >= ${fmt(V_LEAF_SCAPE)}) {
    outgoingLight += vec3(0.58, 0.86, 0.28) * directionalLights[0].color * pow(hemBackF, 3.0) * hemTransVar * hemCardAlpha * 0.24; // 葶系统卡草质透
  } else {
    outgoingLight += vec3(0.62, 0.90, 0.26) * directionalLights[0].color * pow(hemBackF, 3.0) * hemTransVar * hemCardAlpha * 0.30; // fan 叶域草质薄叶高透（亮绿透光色）
  }
#endif
`;

/** foliage 版透射（fan 叶域 only——葶系统/花域分支不编译；canopy 单式取叶域 0.30——3c 转录源） */
const HEM_TRANSLUCENCY_FOLIAGE = /* glsl */ `
// hemerocallis:canopy:foliage —— 背光透射（fan 叶域 only——foliage 卡零葶系统）
#if NUM_DIR_LIGHTS > 0
  float hemBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float hemTransVar = 0.55 + 0.45 * fract(vLeafRand * 9.137 + 0.53);
  outgoingLight += vec3(0.62, 0.90, 0.26) * directionalLights[0].color * pow(hemBackF, 3.0) * hemTransVar * hemCardAlpha * 0.30;
#endif
`;

// ── 花域 alphatest fwidth 距离侵蚀补偿（014.10R 观花族公共修强制消费——default canopy 专属）────

/**
 * alphatest_fragment 花域补偿替换块（A2C 分支域限定改写——**gardenia/iris
 * 实现逐字复制〔域门常量改本资产花域 vBase——冻结值派生〕**，观花族公共修
 * 消费第八资产）：three r0.186 原式 `smoothstep(alphaTest, alphaTest +
 * fwidth(α), α)` 的窗以 0.5 为下阈、随 fwidth 上展——朵 @近帧物理亚像素时
 * quad 级 w = fwidth(α) ≈ 1–2 ⇒ 平区 α=1 覆盖率被压到 0.16–0.26 = 天空幽灵
 * （gardenia Step 2 读数同型）。补偿 = **对称窗 + 窗宽钳 1**（数学性质：
 * ①平区恒满覆盖 ②边缘恒半覆盖 = AA 判定中心 = 硬阈中心 = 影 pass 中心——
 * Color/Depth 裁切语义一致 ③AA 带屏宽 ≤1px）。非花域（vUv.y < 花域起点
 * ——fan 叶/葶系统卡）保持 r0.186 原式逐位。fwidth 在顶层均匀控制流求值
 * （域路由 mix/step 非 if）；`#else` 硬阈分支与原 chunk 逐句一致。注入方式 =
 * **applyTreeFadeDither 之后的第三层 hook 包装**（fade append-only 先行保留
 * include 行，本层随后替换——顺序结构性）。default 三档专属。缓存键追加
 * '+fat'。
 */
const HEM_ALPHATEST_FLOWER_COMP = /* glsl */ `
#ifdef USE_ALPHATEST
  #ifdef ALPHA_TO_COVERAGE
    float hemFwRaw = fwidth(diffuseColor.a);
    float hemFwAA = min(hemFwRaw, 1.0); // 窗宽钳 1（AA 带屏宽 ≤1px 的物理上界）
    diffuseColor.a = mix(
      smoothstep(alphaTest, alphaTest + hemFwRaw, diffuseColor.a), // 非花域：r0.186 原式逐位（花域起点以下——叶/葶系统卡 AA 零影响）
      smoothstep(alphaTest - 0.5 * hemFwAA, alphaTest + 0.5 * hemFwAA, diffuseColor.a), // 花域：对称窗（花域起点以上——平区恒满覆盖 + 边缘恒半覆盖）
      step(${fmt(FLOWER_BASE)}, vUv.y)); // 冻结 v 契约域路由（非 if——fwidth 顶层均匀控制流）
    if (diffuseColor.a == 0.0) discard;
  #else
    if (diffuseColor.a < alphaTest) discard;
  #endif
#endif
`;

/** 花域补偿缓存键后缀（014.10R 观花族公共修——program 内容变化即键变） */
const HEM_ALPHATEST_COMP_KEY = '+fat';

// ── 葶管（实心组）配方主体（<map_fragment> 后注入）──────────────────────────────

/** 葶管域：平滑低纹理微变 ±4%（High/Mid 共用——**皮语言组不设**的材质侧
 *  落位：葶面即材质色〔「Scape erect, hollow; glabrous」光滑直句〕；无枝龄
 *  门控〔当季单轴无老化段——iris 同判第二例〕；零沟脊/零皮孔/零毛被〔光滑
 *  直句 + 亚像素判例〕；Low 保留面的唯一采样） */
const HEM_SCAPE_TONE = /* glsl */ `
float hemTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(83.1, 27.9)); // 平滑低纹理微变 ±4%（葶面光滑——零皮孔零沟脊零毛被）
`;

/** High：合成（平滑微变 + 基部微暗） */
const HEM_SCAPE_MUL = /* glsl */ `
vec3 hemScapeMul = vec3(0.96 + 0.08 * hemTone); // 平滑微变
hemScapeMul *= mix(vec3(1.0), vec3(0.90, 0.91, 0.90), (1.0 - smoothstep(0.10, 0.42, vTreePos.y)) * 0.35); // 基部微暗（0.10–0.42m 近丛带——1.075m 锚等比〔iris 0.04–0.16/0.39 同比〕，低调弱档）
diffuseColor.rgb *= hemScapeMul;
`;

/** Mid：合成（平滑微变——基部微暗随档去） */
const HEM_SCAPE_MUL_MID = /* glsl */ `
vec3 hemScapeMul = vec3(0.96 + 0.08 * hemTone);
diffuseColor.rgb *= hemScapeMul;
`;

/** Low：合成（色调均值化，零噪声采样） */
const HEM_SCAPE_MUL_LOW = /* glsl */ `
diffuseColor.rgb *= vec3(1.0); // 色调均值化（±4% 微变远距不可辨；葶绿单色 = 远距剪影项）
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（三卡域 v 路由——fan 带状叶卡 ∥ 葶系统卡〔苞片单卡种：鳞状-披针
 * SDF + 苞绿〕∥ 朵级漏斗花卡〔第十二式〕）。preset 双路由（冻结接口）：缺省/
 * 'default'/未知 id = default **盛花身份卡**（观花子域卡序反转跨族第八例——
 * **三卡域全配方**）；'foliage' = 纯叶丛簇态（**fan 叶域 only——葶系统/花域
 * 分支不编译 = 材质键控兜底**；结构性关闭由几何保证）。level 分档（缺省
 * 'high'）：Mid = 花域 SIMPLE + 去叶团/纵脉（**透射 High/Mid 保留**——逆光
 * 草质薄叶中距读向）；Low = 花域 SIMPLE + 去透射，片元零噪声。**叶/苞片 SDF
 * 单变体三档同体**（全缘 ⇒ 无 alpha 档差位——档差全在色层）。风动三档两卡
 * 同源不动（快颤三档经 uv.y 域阈值卡种路由——fan 叶卡大摆幅长叶档）。
 * 底参：default 基色 HEMEROCALLIS_FLOWER_ORANGE_COLOR 橙红（default 主读向
 * 「桔红色至桔黄色」——记账位，GLSL 域内绝对赋值）/ foliage
 * HEMEROCALLIS_LEAF_CARD_COLOR 亮绿 / m 0 / r **0.46 光滑微泽**（「光滑无毛」
 * NC State Hairs No——草叶光滑带）/ DoubleSide（卡面双面可见——背面糙度
 * +0.04 物理面处理）/ alphaTest 0.5 + alphaToCoverage（SDF 裁切）。构造色为
 * 记账位（GLSL 域内绝对赋值）。
 */
export function createHemerocallisCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: HemerocallisMaterialPresetId = preset === 'foliage' ? 'foliage' : 'default';
  const isDefault = presetId === 'default';
  const material = new THREE.MeshStandardMaterial({
    color: isDefault ? HEMEROCALLIS_FLOWER_ORANGE_COLOR : HEMEROCALLIS_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = profile 单源）
    metalness: 0,
    roughness: 0.46, // 光滑微泽（Hairs Present: No NC State + bright-green 光滑带）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const flowerAlpha = level === 'high' ? HEM_FLOWER_ALPHA : HEM_FLOWER_ALPHA_SIMPLE; // 双层复合场全形只在近景 High
  const flowerColor = level === 'high' ? HEM_FLOWER_COLOR : HEM_FLOWER_COLOR_SIMPLE; // 开/蕾二态统计 Mid/Low（远读花色主承载）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl·roughness 消费——块外声明防作用域遮蔽）
  const domainVars = 'float hemCardAlpha = 1.0; float hemClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isDefault
    ? /* glsl */ `
// hemerocallis:canopy —— 三卡域 v 路由（fan 叶卡 ∥ 葶系统卡〔苞片单卡种〕∥ 花卡——阈值 ${fmt(V_LEAF_SCAPE)}/${fmt(FLOWER_BASE)} 冻结 v 契约派生；盛花身份卡全链；卡种 uv 契约分立：叶/葶系统卡 u = 卡内空间坐标〔014.1 族规范〕/ 花卡 u = 卡心横向锚 s_c〔014.10R Step 2〕+ 方案 A 横向重建）
${domainVars}if (vUv.y >= ${fmt(FLOWER_BASE)}) {
${HEM_FLOWER_HEAD}${flowerColor}
} else if (vUv.y >= ${fmt(V_LEAF_SCAPE)}) {
${bractCardBody(level)}
} else {
${fanLeafBody(level)}
}`
    : /* glsl */ `
// hemerocallis:canopy:foliage —— fan 叶域 only（纯叶丛簇态——葶系统全链结构性关闭由几何保证，v ≥ ${fmt(V_LEAF_SCAPE)} 分支不编译 = 材质键控兜底；fan 叶域 GLSL 与 default 逐字同源——叶色两卡同源冻结；u = 卡内横向坐标〔族级契约〕）
${domainVars}${fanLeafBody(level)}`;
  // 两面糙度差（背面 +0.04 物理面处理）全档保留——草叶两面无二面色差〔absence〕糙度微差非色差
  const leafRoughHigh = 'clamp(0.46 + (hemClumpR - 0.5) * 0.04 + (1.0 - float(gl_FrontFacing)) * 0.04, 0.05, 1.0)';
  const leafRoughSimple = 'clamp(0.46 + (1.0 - float(gl_FrontFacing)) * 0.04, 0.05, 1.0)';
  const leafRough = level === 'high' ? leafRoughHigh : leafRoughSimple;
  const roughness = isDefault
    ? `if (vUv.y >= ${fmt(FLOWER_BASE)}) {
  roughnessFactor = 0.68; // 花瓣微泽（大花薄瓣微泽档——nerium/syringa/iris 花卡同值带）
} else if (vUv.y >= ${fmt(V_LEAF_SCAPE)}) {
  roughnessFactor = 0.52; // 草质苞片（小鳞片苞微哑端）
} else {
  roughnessFactor = ${leafRough}; // fan 叶域：${level === 'high' ? '叶团糙度 + ' : ''}背面微糙 +0.04
}`
    : `roughnessFactor = ${leafRough}; // fan 叶域：${level === 'high' ? '叶团糙度 + ' : ''}背面微糙（foliage）`;
  const transl = isDefault ? HEM_TRANSLUCENCY_DEFAULT : HEM_TRANSLUCENCY_FOLIAGE;
  // 顶点/片元声明段预拼装（isDefault 分支——花域 varying/函数与苞片 SDF 不进 foliage 程序：vCardNrm 零重建链 + 苞片域键控兜底）
  const vCardNrmDecl = isDefault ? 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n' : '';
  const vCardNrmAssign = isDefault ? 'vCardNrm = normal;\n' : '';
  const flowerFuncs = isDefault ? `${HEM_BRACT_SDF}\n${HEM_FLOWER_SITE}\n${flowerAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${HEM_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽/花卡横向重建消费面（风前 position——图案不随风游走）
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${HEM_WIND}
`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}${FACILITY_GLSL_NOISE}
${HEM_LEAF_SDF}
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
  material.customProgramCacheKey = () => `hemerocallis:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  if (isDefault) {
    // 014.10R 观花族公共修强制消费：花域 A2C fwidth 距离侵蚀补偿（第三层 hook——
    // fade append-only 先行保留 include 行，本层随后替换为 HEM_ALPHATEST_FLOWER_COMP；
    // default 三档全注入〔Mid/Low 花域 SIMPLE 同 0.03 坡宽同侵蚀——gardenia/iris 同判〕）
    const fadeHook = material.onBeforeCompile;
    const fadeKeyFn = material.customProgramCacheKey as () => string;
    const fadeBaseKey = fadeKeyFn.call(material); // hemerocallis:canopy[:level][:preset]+dither
    material.onBeforeCompile = (shader, renderer) => {
      fadeHook.call(material, shader, renderer); // fade 注入先行（append-only——本层替换目标因此存在）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <alphatest_fragment>',
        HEM_ALPHATEST_FLOWER_COMP,
      );
    };
    material.customProgramCacheKey = () => `${fadeBaseKey}${HEM_ALPHATEST_COMP_KEY}`;
  }
  return material;
}

/**
 * 葶管材质（实心组）：**皮语言组不设的材质侧落位**（器官账目判定——草本无
 * 皮；葶面即材质色〔iris 同判第二例〕）。scape 绿 0x5e9552 光滑单色（「Scape
 * erect, hollow; glabrous」FOC——**无枝龄门控**〔当季单轴无老化段语义，vs
 * nerium 枝龄两段式差分〕）+ 平滑微变 ±4% + 基部微暗（High 低调弱档
 * 0.10–0.42m 带——1.075m 锚等比）。零皮孔/沟脊/毛被（光滑直句 + 亚像素判例
 * ——absence 测试锁）。level 分档（缺省 'high'）：Mid 去基部微暗；Low 色调
 * 均值化零噪声采样。风动 = 整丛缓摆与卡同公式同相位（aBend 恒 0 快颤层天然
 * 不作用——葶弹性摆动由整丛缓摆承载）。**不随 preset（两卡同渲葶管——几何
 * 级分源归 3a；foliage 几何下葶管组不存在 = 材质无害多余件）**；FrontSide
 * 闭合实体（无裁切无 alphaTest）。底参：scape 绿（记账位——GLSL 域内绝对赋
 * 色；profile 单源）/ m 0 / r **0.55 光滑端**（光滑圆截面细管——iris 0.55
 * 同值带〔草茎 vs 木干的光泽差〕）。
 */
export function createHemerocallisScapeMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: HEMEROCALLIS_SCAPE_COLOR, // 葶绿（记账位——GLSL 域内绝对赋色；profile 单源）
    metalness: 0,
    roughness: 0.55, // 光滑端（草茎光滑圆截面——微哑于木干档）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 微变域 = 葶管自身 uv（几何侧 unwrap）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const scapeBody = level === 'low'
    ? HEM_SCAPE_MUL_LOW // Low：零噪声采样（色调均值化）
    : level === 'mid'
      ? HEM_SCAPE_TONE + HEM_SCAPE_MUL_MID
      : HEM_SCAPE_TONE + HEM_SCAPE_MUL;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${HEM_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${HEM_WIND}`,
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
diffuseColor.rgb = ${v3(scapeLinear)}; // 葶绿基（绝对赋值——「glabrous」光滑单色；色锚单源）
${scapeBody}`,
    );
  };
  material.customProgramCacheKey = () => `hemerocallis:scape${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：hemDepthAlpha 四路域路由
 * （**v < 葶系统卡起点 带状叶 SDF〔fan 域〕/ [叶→卡上界) 苞片 SDF〔葶系统卡〕
 * / 后两域按冻结 v 序：花卡 SIMPLE alpha + 葶管实心**——域 + rand 双守卫，
 * **花卡域 abs 判零**〔014.10R Step 2：花卡 rand = 卡心横向锚 s_c 为 signed
 * 实数——负锚卡不误判实心〕）+ alphaTest 0.5。**深度片元不挂噪声库**——SDF
 * 字符串零 facVnoise 引入（保护性约束）。花域横向坐标重建与表面同式同名
 * （vTreePos = position〔depth 无风动〕/ vCardNrm = 原始 normal——Color/Depth
 * 裁切语义一致）。葶管守卫：rand ≡ 0 → step(0.0001) mix 实心 + 域守卫
 * （platanus 恒等 attribute 实心守卫先例）。**不随 preset 分叉**（两卡共享
 * 深度链——foliage 几何下葶系统/花域分支 = 无害死码；Runtime 跨卡共享一份，
 * koe「深度色无关」先例同款）。风动位移不进 depth pass（静态影取舍，沿先例）；
 * 影 pass 侧向由 shadowMap 按主材质 DoubleSide 覆写为双面；alphaTest 由
 * shadowMap 按主材质 alphaToCoverage 覆写为 0.5（与本值一致）。
 */
export function createHemerocallisCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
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
${HEM_LEAF_SDF}
${HEM_BRACT_SDF}
${HEM_FLOWER_SITE}
${HEM_FLOWER_ALPHA_SIMPLE}
${HEM_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = hemDepthAlpha(vUv, vLeafRand); // 四路域路由：fan 带状叶 / 葶系统卡苞片 / 花 SIMPLE（abs 守卫——s_c signed）/ 葶管实心（冻结 v 序派生）`,
    );
  };
  material.customProgramCacheKey = () => `hemerocallis:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（scape / canopy / canopyDepth 为 3a 侧声明的冻结件名——契约序 [葶管, 冠卡] 归 asset 入口 build；命名沿 iris { scape; canopy; canopyDepth } 同构〔草本无 bark → scape〕） */
export interface HemerocallisMaterialsBundle {
  scape: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildHemerocallisMaterials(level, preset) → { scape; canopy; canopyDepth }`）。
 * (level, preset) 路由序与 iris/nerium/gardenia 对应函数同构（冻结接口）：
 * canopy 随 preset 双路由（default/foliage——default = 盛花三卡域全配方 /
 * foliage = fan 叶域 only 键控兜底；叶 SDF 与叶色跨 preset 恒同）；scape 无
 * preset 参（葶管不随卡——两卡同渲葶管，几何级分源归 3a；foliage 几何下葶管
 * 组不存在 = 材质无害多余件）；canopyDepth 不随 preset 分叉（两卡共享深度链
 * ——foliage 几何下葶系统/花域分支 = 无害死码）。每次调用三件全部 new（D17
 * 所有权随调用移交，禁止模块级共享对象——缓存 dispose 语义）；level 缺省
 * 'high'。
 */
export function buildHemerocallisMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): HemerocallisMaterialsBundle {
  return {
    scape: createHemerocallisScapeMaterial(level),
    canopy: createHemerocallisCanopyMaterial(level, preset),
    canopyDepth: createHemerocallisCanopyDepthMaterial(level),
  };
}
