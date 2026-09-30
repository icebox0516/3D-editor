/**
 * runtime/procedural/tree/kaizuka/kaizukaMaterials —— 龙柏（Juniperus chinensis
 * 'Kaizuca'，asset_tree_kaizuka）鳞卡/刺卡/树皮（含浆果球果卡）/针影深度材质
 * （T012.6 Step 3b，针叶族 conifer **第五例材质实例**——组织照抄族先例〔juniperus
 * 绳卡同系统 + bungeana bundle 工厂组织〕，形态语言按龙柏改写：**绳状鳞卡 = 第 3
 * 叶语言族内首个同语言第二成员重复消费——零新 SDF 语言** + 幼态梢刺卡 minority +
 * 浆果霜蓝色相改写 + 第 16 树皮种级同型继承〔单色皮〕）。
 *
 * 职责：复制族内已验收的配方方法（onBeforeCompile 注入工厂全套纪律：replaceOnce
 * 缺失即抛 / customProgramCacheKey 必写且键唯一 / 原生 chunk 原句保留后追加 /
 * <color_fragment> 绝不触碰），物种配方按龙柏自己的 Reference Spec 换装——Spec
 * docs/research/kaizuka-reference.md **@1.1**（任务书锚点 1.1，开工前已校验一致，
 * 2026-09-30 落盘 + 主代理采样终审通过）。消费冻结契约（只读）：conifer/
 * coniferShapeProfile（定稿 80 位）+ kaizuka/kaizukaShapeProfile（8 槽数值面）——
 * needleMaterial / bark / wind / cone 色字段为本文件消费面；**数值按家族先例以
 * 字面量 + 同源注释消费（与 profile 侧无联动通道——cedrus ⑥ 同型家族缺口，记
 * 缺口候选⑤；材质测试以 profile 导入值做 JS 锚交叉——笔误防线）**。例外 =
 * **#8 同源锚面（D46 第 8 条——首个消费成员，硬性）**：树高锚 / 冠基 / 皮频率
 * 从 kaizukaShapeProfile 导出的 KAIZUKA_ANCHOR_SCALE **import 派生，禁另设锚
 * 常数**（见下 #8 节 + 测试红线断言）。
 *
 * 【与几何侧（3a）的材质侧契约声明（并行冻结面，合并阶段对账——派遣简报冻结接口）】
 *   - **工厂签名 `createKaizukaTreeMaterials(level, preset)`（冻结接口——3a 入口
 *     调用）**：bundle 聚合工厂（bungeana 冻结接口⑥先例组织），返回
 *     KaizukaMaterialSet { needle, bark, depth } 三件套；preset = 色卡 id
 *     （D44）——**常绿单卡资产忽略此参**（待裁决位 7：无季相证据不建卡；D44
 *     「未支持色卡的资产 build 忽略此参」占位期语义，cedrus/juniperus/bungeana
 *     同款）。分立工厂（needle / bark / depth）一并具名导出（测试与直接消费面，
 *     bungeana 组织）。每次调用全部 new（D17——所有权随调用移交调用方）。
 *   - customDepthMaterial 通道同圆柏结构：build 返回 depth（档位匹配，分档语义
 *     在工厂内；InstanceSource 契约通道——池三建网格点统一挂载，Shadow SOP §1）。
 *   - 恰两组（沿 juniperus/metasequoia 组织：器官卡入组 0）：组 0 = **皮管 +
 *     浆果球果卡**（createKaizukaBarkMaterial 按 uv v 域二分支〔皮条片 v<1.0 /
 *     球果 [1,2)〕；器官单面卡交叉双卡需双面读向 → DoubleSide + alphaTest
 *     0.5——皮域 alpha 恒 1 实心不受裁，皮管闭合由深度测试淘汰背面，微 overdraw
 *     记档）；组 1 = 叶卡（createKaizukaNeedleMaterial——绳卡 + 刺卡双帧：**成株
 *     ≥90% 鳞叶 + 幼态梢刺叶 minority**〔NC State Verified [3]〕——vs 圆柏二型
 *     兼刺常态，判定 3 刺卡消费位收缩但机制同）。
 *   - **uv v 帧域三级（冻结接口 2，阈值 1.0/2.0——从 1.0 起连续族规范，材质判别
 *     阈值结构对齐圆柏）**：绳状鳞卡 v∈[0, 0.99] 卡基→卡尖（u = 横向全幅——四列
 *     域）；浆果球果卡 v∈[1.0, 1.95] 沿果轴（u = **逐果熟度色档 ∈ [0.02, 0.98]
 *     常量**——见果分类编码）；刺卡 v∈[2.0, 2.95] 刺基→刺尖（u = 横向）；0.95
 *     安全边距沿 metasequoia 器官帧惯例。
 *   - **果分类编码（冻结接口 3——cedrus 机制先例名路线，零新增 attribute）**：
 *     单 v 帧下分类走 **u 色档域：u ≥ 0.5 翌年霜蓝熟果（coneClassRatio 0.72 主导）
 *     / u < 0.5 当年绿幼果**（几何 posHash 账目逐果定类后按域编码 u——账目归 3a，
 *     冻结接口 4 分工；juniperus 同位做法直承）。合并阶段与 3a 实编码对账。
 *   - attribute 契约（沿家族先例命名）：aLeafRand = 叶卡（绳卡/刺卡）逐卡 ∈ [0,1)
 *     非零种子；器官卡（球果）随皮组恒 0（器官刚性——aBend 亦恒 0）；aBend = 叶卡
 *     沿枝末端权重（组 0 恒 0 免颤）；aSeed = 实例个体相位（Runtime 逐实例——几何
 *     零 aSeed 顶点属性）。**零几何 rng**（本文件纯 uv/attribute 函数）。
 *   - 皮管域 v ∈ [0, 0.92] 逐管归一（TUBE_V_MAX——沿 metasequoia 同名冻结契约
 *     假设；与器官域恒隔离）；条片纵向频率按逐管归一口径定档（见皮配方节）。3a
 *     若实编码不同 → 合并阶段对账。
 *   - 卡轮廓契约（几何侧定幅，SDF 消费卡内归一 uv，幅值不进材质）：绳卡 =
 *     rosetteCardMin/Span 0.24–0.32 m × needleCardAspect 2.0–3.2；刺卡 =
 *     needleCardLen 0.12–0.20 m（幼态梢残留端）；球果卡 = coneSize 6–8 mm ×
 *     交叉双卡边距。
 *
 * 【#8 同源锚面（D46 第 8 条——首个消费成员，硬性；派遣简报冻结接口）】
 *   树高锚（风动）/ 冠基（受光 ramp）/ 皮频率（条片段频率）三者从 kaizukaShapeProfile
 *   导出的 **KAIZUKA_ANCHOR_SCALE import 派生**（推导源 = deriveKaizukaScaleAnchors
 *   单函数——profile Step 2 落地；材质侧禁另设锚常数）：
 *   - 树高锚 = KAIZUKA_WIND_ANCHOR_HEIGHT = KAIZUKA_ANCHOR_SCALE.windAnchorHeight
 *     （7.5——slot-0 totalHeight 本源；风动高度权重 1/7.5 = 0.13333 注入 GLSL +
 *     测试红线断言「材质内树高锚值 === KAIZUKA_ANCHOR_SCALE.windAnchorHeight」）；
 *   - 冠基 = KAIZUKA_ANCHOR_SCALE.crownBaseHeight（1.125 = 7.5 × 0.15）——受光
 *     色差 ramp 冠基下限注入（juniperus 1.2 同位改写）；
 *   - 皮频率 = KAIZUKA_BARK_SEG_FREQ（72 段/管程）——从锚点皮单元域反推：段长 =
 *     锚高 / (0.92 × F) ⊂ barkUnitMin + barkUnitSpan 域（0.0825–0.1425——#8 推导
 *     值；7.5/(0.92×72) ≈ 0.113 m ⊂ 域）。周向 24 条片列 = trunk.radial 12 × 2
 *     奈奎斯特（profile 记档：周向频率归 trunk.radial 分工，非 #8 推导源面）。
 *
 * 【绳状鳞卡 SDF——第 3 叶语言族内首个同语言第二成员重复消费（零新语言——本任务
 *   轻轨正面考点核心，判定 3）】
 *   绳状鳞卡 SDF 从 juniperus **复制改造**（结构不变：「中轴枝 + 四列交互对生贴生
 *   鳞叶轮廓并集」的绳状 3D 聚合——对生行窗列 + 四列错位法 + 绳单元带 + 细杆轮廓
 *   包络 + 中轴渐细条，全直承）：
 *   ① 对生行窗列：s = v × N（N = 绳单元数 = profile rosetteNeedles 24 为 High
 *      基准——冻结单 **24/14/8** 分档）；逐单元 hash → 单元位抖动 ±13%；
 *   ② 四列错位（交互对生四列贴枝的投影抽象——种级机制承接 juniperus @1.1）：
 *      u 四列域 floor(u×4) + **邻列半节距错位**（decussate stagger）+ 奇偶行斜向
 *      交替剪切；
 *   ③ 绳单元带：带占节距 80% + 绳隙 20%（密实柱冠卡面质量基调——成株 ≥90% 鳞叶
 *      密覆 [3] Verified）；
 *   ④ **隆起微调（判定 3③——kaizuka 唯一 SDF 改写点）**：「圆柏的鳞形叶与龙柏
 *      的鳞状叶相比，在形态上更为扁平」（广西大对比句 [4]——**弱承重单源，不
 *      承重**）→ 列内横向圆顶系数 kzkDome = 0.94 + 0.06·sin(π·列内 u)：可解析
 *      域绳单元带肩部随列缘收窄 6%（带占 0.80 → 0.752——鳞叶不扁平的隆起读向，
 *      列心 0.80 逐位同圆柏）；**门控于可解析域**（亚像素域 duty 恒 1.00——
 *      H1 修复逐位保持，隆起不稀释中距覆盖）。小幅系数 + 不承重注记：探针回调
 *      归零即回圆柏同型（零结构变化——仅 duty 一项乘子）；
 *   ⑤ 细杆轮廓包络 + 中轴枝常覆盖条（结构直承——零改动）；
 *   ⑥ **导数感知亚像素退化门第四次消费**（012.3 建 / 012.4 三 / 龙柏四——绳列
 *      薄元素卡同型直承）：近景可解析度 kzkRead = max(绳节距门, 卡宽门)——任一
 *      向可读即原值；可解析域带占 0.80（列心）/坡宽 0.02/剪影原值**逐位不动**
 *      （近景绳列身份不变）；亚像素域带占 → 1.00 + 坡宽 max(0.02, fwidth(d))
 *      footprint AA + 剪影厚度保持 kzkSolidify（低尾裁除/高段饱和/+0.19 补宽；
 *      绳卡/刺卡共用）。
 *   全 ALU 零 facVnoise（窗列/错位 hash 全 inline sin-hash）——深度材质不挂噪声
 *   库的前提。
 *   **刺卡帧（幼态梢刺叶 minority——判定 3「做」，cedrus 散生针机制复用、
 *   juniperus 同位做法直承）**：sin 单针包络 + 指数 0.65（披针-钻形最宽中下段
 *   ≈0.35——种级刺叶形态承接 juniperus @1.1，同种同形零改写）+ **刺卡独立退化门
 *   smoothstep(1.2, 4.5, 1/fwidth)** 同构 + 两条白粉带归色层（刺叶上面气孔带
 *   FRPS 种级 Verified 承接——近景两调来源）；三棱/截面卡分辨率不可读记档不表达。
 *   浆果球果帧轮廓 = v 埧圆端带（mm 级器官 AA 肩 0.08）。
 *   三帧同函数同签名（表面/深度同源取用——单一来源经生成器保证；SDF 随档变体 =
 *   绳单元数 24/14/8，器官/刺卡帧三档同体）。
 *
 * 叶卡（组 1）其余配方（每条记 Spec 引用；工程校准值标注「工程设定」）：
 *   - **鲜绿/翠绿基色（default 单卡——待裁决位 7：常绿无季相证据不建卡；族内
 *     第 5 色相数据点）**：构造中点 #406d46 = (needleColorSun 0x548a58 +
 *     needleColorShade 0x2b5034) 严格中点（cedrus 构造中点式；暴露度 0.5 处即
 *     此色）。Spec §5.1 四源同向 Verified：FRPS「幼嫩时淡黄绿色，后呈翠绿色」+
 *     Bean's "vivid green" + NC State "vivid bluish-green" + 广西大「颜色翠绿」
 *     ——**vs 圆柏深绿-暗绿蓝灰霜调：色相带偏鲜亮、灰霜调弱**（Spec 差分结论）。
 *   - **阳鲜绿亮/荫深绿暗受光色差（家族先例带消费——第三例 ramp 同型）**：冠层
 *     暴露度 ramp（冠基 **1.125 m** = #8 同源 KAIZUKA_ANCHOR_SCALE.crownBaseHeight
 *     + 3.5 m 渐入带 + 逐卡 ±0.12 抖动破纯竖向梯度）mix(荫深绿 ×(0.790, 0.827,
 *     0.833), 阳鲜绿亮 ×(1.210, 1.173, 1.167))——端点 = needleColorShade/Sun 对
 *     构造中点的 sRGB 比值 × 0.65 观感软化（算术对称）。**无两面色差**（鳞叶
 *     四列贴枝着生无两面差语义——同圆柏；needleFaceContrast 省略即「无两面差」）：
 *     无 BACK 段、色路零 gl_FrontFacing、两面糙度同值。
 *   - **白粉 needleGlaucousBloom 0.06（弱档——灰霜调弱差异结论的参数面）**：
 *     整冠微弱冷灰调随暴露度 ×(1.017, 1.012, 1.024)（B > R > G——cedrus 0.35 档
 *     (1.10,1.07,1.14) 的等比弱化 ×0.06/0.35；vs 圆柏 0.15 档 (1.04,1.03,1.06)
 *     ——灰霜调显弱，鲜绿主导）。
 *   - **新梢淡黄绿 needleJuvenility 0.26**（域内变体非季相卡——常绿 default 单
 *     卡）：12% 卡（0.26 × 新梢少数相 0.45 ≈ 0.117）×(1.14, 1.15, 0.88)（FRPS
 *     「幼嫩时**淡黄绿色**」原句直证——黄端较圆柏 (1.12,1.15,0.95) 更亮黄）。
 *   - **刺叶两条白粉带（种级色层承接）**：v≥2 帧门 + u 双带位 0.5±0.18 ×(1.17,
 *     1.19, 1.15) 0.55（刺叶上面气孔带 FRPS 种级 Verified 承接——近景两调来源；
 *     卡投影无法定向上面 → 双面同显记档）。
 *   - 逐卡变奏 aLeafRand：色相两端冷绿↔暖绿（通道摆幅 ≤15% 纪律——常绿冠均一；
 *     冷端 (0.97,1.00,1.02) 较圆柏 (0.96,1.00,1.03) 蓝灰更弱——鲜绿域）+ 明度
 *     ±8%（去相关取样）。
 *   - 中频簇团斑块（High）：密实连续柱冠内簇聚尺度 ≈0.87 m（频率 1.15——密实
 *     冠块状簇聚读向同判）。
 *   - 糙度 0.64（同种鳞叶硬质蜡质贴生——种级同型直采；family 链：樟 0.50 革质亮
 *     < 圆柏/龙柏 0.64 蜡质鳞叶 < 雪松 0.66 角质；无两面糙度差）。
 *   - **背光透射（密实柱冠·低幅 0.26——判定 9 / 圆柏密质低幅同判）**：家族链
 *     夏栎 0.65 > 水杉 0.46 > 雪松 0.38 > 圆柏 0.28 > **龙柏 0.26** > 樟 0.22
 *     ——密实连续柱冠（≥90% 鳞叶密覆 + 无层隙）读向在圆柏密质档带内微收（先例
 *     带内取值 + 注记依据：幅值 0.26 ∈ 带内且 < 圆柏 0.28）；组 1 双叶帧均透光
 *     （幅值按密实主导观感定档）。透射色 (0.48, 0.74, 0.44) 鲜绿向（鲜绿/翠绿
 *     冠透光读向——vs 圆柏深青绿 (0.42,0.70,0.48) 的暗端）。**Step 4 校准回路
 *     开放**。
 *   - 裁切走 alphaTest 0.5 + alphaToCoverage（MSAA 抗锯边；不 transparent）；
 *     零贴图零 DataTexture（D13）。
 *   - **缘齿载波/脉型消费裁定（判定 3 同圆柏）：零消费**——鳞叶全缘（贴生鳞叶
 *     无锯齿缘），卡缘纹理由 SDF 绳隙/单元界/杆包络承担；鳞叶无脉型（mm 级卡分
 *     辨率下不可读——记档不表达）。
 *
 * 浆果球果域（组 0 v∈[1,2) 帧体——判定 6 熟果色相改写：**霜蓝纯调 + 双熟度并存
 * + 白粉霜层**）：
 *   - **翌年霜蓝熟果（u ≥ 0.5 主导 0.72）**：霜蓝果体 coneColorMature 0x4f6a9e
 *     sRGB→线性 (0.078, 0.144, 0.342) × 档内 ±15%——FRPS「**球果蓝色，微被白粉**」
 *     原句直证 [1] Verified + NC State "blue, fleshy 'berry'" [3] 同向；**vs 圆柏
 *     暗蓝紫底暗褐调 (0.042,0.044,0.084)：蓝调显强纯调**（判定 6 唯一改写点——
 *     B 主导 R≈G·G>R 的亮蓝果体，无暗紫褐底）+ **白粉霜层**（「微被白粉」——
 *     加性白蓝覆层 mix →(0.235, 0.265, 0.320)，霜量 0.14–0.28 逐果浮动〔微被 =
 *     较圆柏 0.22–0.46 收〕）；**白粉霜层三档保留**（中距霜蓝果点布冠 = Spec §7
 *     中距身份信号——juniperus 同判分化 vs cedrus Mid 去白粉）；糙度 0.45（蜡质
 *     果霜微泽——种级同型直采）。
 *   - **当年绿幼果（u < 0.5）**：coneColorYoung 0x567143 线性 (0.093, 0.165,
 *     0.056) × 档内 ±12%（机制承接绿幼果端）；糙度 0.58。
 *   - 两端收边暗 0.18（近球明暗读向）；轮廓 = 三帧生成器 v 埧圆端带（单一来源）。
 *
 * 皮（组 0 皮域）配方——**第 16 语言种级同型继承（灰-灰褐基调纵长条片剥落——
 *   判定 7；同种 *J. chinensis* 树皮，机制 juniperus 同构直承；FRPS 龙柏段无树皮
 *   分述 = 同型承接依据）**：
 *   - 主调 #595955 深灰（barkBaseColor——种级「树皮深灰色，纵裂，成条片开裂」
 *     Verified 承接）。
 *   - 条片网格（机制直承第 16）：周向 24 条片列 × 纵向 **72 段频率/管程**（**#8
 *     同源派生 KAIZUKA_BARK_SEG_FREQ**——段长 = 7.5 m 锚高 / (0.92 × 72) ≈
 *     0.113 m ⊂ barkUnitMin/Span 0.0825–0.1425 #8 推导域；v ∈ [0,0.92] 逐管归一
 *     契约）+ 低频游走 warp + 逐条片/逐段 hash + 纵向段相位逐列错开（断口交错）。
 *   - 脊:沟 ≈ 2.9:1（沟半宽 = 0.08 + 0.09 × barkGrooveDepth 0.55 = 0.1295——种级
 *     同型直采）；陡壁剖面 ±0.035 急变。
 *   - **三调色（灰-灰褐轴——种级同型直采，R ≥ G ≥ B 乘子）**：脊顶风化灰褐 =
 *     barkPlateColor 0x786f60 比值 × 0.70 软化 → ×(1.244, 1.173, 1.091)；脊侧 =
 *     基色 ×1.0；沟底暗褐 = barkGrooveColor 0x33302b 比值 × 0.90 软化 → ×(0.616,
 *     0.585, 0.555)。
 *   - 长纤维条翘边（第 16 机制）：条片缘区高频纵向锯齿游走 + 缘区微暗 ×0.88
 *     （High/Mid；Mid 去微暗留几何微扰）+ 横向断口沟（细于纵沟 ×0.18 暗化——
 *     **固定深，无高位衰减轴**）+ 逐段深浅 hash（剥落代际）。
 *   - **单色皮（判定 7 / kaizuka Spec §5.3 承接口径——无 y-ramp 年龄轴）**：
 *     圆柏「枝皮灰长纤维高位门 + 幼枝灰绿株内梯度」两条 y-门控色轴**不消费**
 *     （juniperus s04/s02 照片 Observed 读向——龙柏 Spec 照片通道不可用 + 无记述
 *     = 不编造；单色皮 #26 不触发维持预判）。干基暗化弱档（家族惯例 ×0.35）保留
 *     ——接地暗化非年龄轴（家族共享惯例面）。
 *   - 纤维细纹（High 1× vnoise——条片表面长纤维拉丝；Mid/Low 去采样）。
 *   - 苔藓/地衣不做（Spec 无记载——不做不编造）；微起伏归几何层（契约记档同先例）。
 *
 * 风动（**两成分**——判定 8 + Spec §5.4 承接推导 Inferred：密实连续柱冠 + 硬质
 *   鳞叶绳状小枝 → **整冠低频小幅摆为主成分** + 末级鳞叶枝细幅微颤；**顶梢成分
 *   不消费**——slot 谱全柱无独立顶梢〔判定 8 / profile windLeader×2 零值占位〕，
 *   族内可选·雪松消费位第四例）：
 *   - 成分① 整冠低频小幅摆（**主成分**——密实质量体）：0.32 Hz（windTierFrequency）
 *     × 幅 0.02 m 顶（windTierAmplitude——tier > fringe 的主成分排位）；高度权重²
 *     × 1/7.5 锚（#8 同源）。
 *   - 成分② 末级鳞叶枝细幅微颤：2.0 Hz（windFringeFrequency）× 幅 0.016 m
 *     （windFringeAmplitude——幅度 < 水杉羽状 0.055、频率 < 其 2.6 Hz：密质硬质
 *     读向；family 快颤链 9–23 rad/s 内带 12.57）；权重 = aBend（组 0 恒 0 免颤）；
 *     相位 = hash(aSeed + aLeafRand)——个体 + 逐卡双相位差。
 *   - **树高锚 7.5 m**（KAIZUKA_WIND_ANCHOR_HEIGHT = KAIZUKA_ANCHOR_SCALE.
 *     windAnchorHeight **import 同源**——#8 红线：禁另设锚常数；1/7.5 = 0.13333
 *     命名常量注入 + 测试锚断言）。两成分皮/叶同公式同相位（不撕裂穿帮）；hash
 *     常数 113.219/85.729 与先例相位流去相关。
 *
 * 深度材质（针影裁切，customDepthMaterial 契约通道——沿 SOP §1.4 全守）：
 *   - 单一来源：MeshDepthMaterial + RGBADepthPacking + alphaTest 0.5，SDF alpha 与
 *     叶表面材质共享同一 GLSL 生成器输出（同档同串——表面改叶形深度自动同步）。
 *   - **零噪声库注入**：三帧 SDF 全 ALU。保护性约束：SDF 字符串内不得引入
 *     facVnoise——引入即深度材质编译暴雷。
 *   - 多材质网格守卫：组 0（皮 + 浆果卡）以恒等 attribute（aLeafRand=0）走实心
 *     分支（triadica 恒等 attribute 先例）；浆果卡随皮组 → 影 = 实心方卡剪影
 *     （mm 级果在影贴图 ~16 cm/texel 下不可辨，记档取舍沿 metasequoia 口径）。
 *   - 档位匹配：Mid = Mid SDF（14 绳单元）/ Low = Low SDF（8）——表面/影档内一致。
 *     customProgramCacheKey 三档分键（9 键契约）。
 *   - 风动不进 depth pass（静态影取舍已裁定，沿先例）。
 *
 * 分档记档（T012.6，分立工厂 level 参数缺省 'high' + bundle 透传；档位配套传参归
 *   asset build 路由）：
 *   - 鳞卡 Mid：SDF 绳单元 24→14（几何簇卡数同步降——剪影连续归 3a 档间不变量）；
 *     去簇团噪声/糙度簇团项；受光色差/白粉/新梢/刺带/透光/hue·luma 三档保留
 *     （颜色层次档间连续保留面）。
 *   - 鳞卡 Low：SDF 8 单元 + 去透光（远距逆光透射不可辨）/簇团；受光色差/白粉/
 *     刺带/hue·luma 保留；片元零噪声。刺卡/球果帧 SDF 三档同体（Low 几何若省略
 *     器官/刺卡发射 → 分支死代码无害——归 3a）。
 *   - 皮 Mid：去翘边微暗/纤维细纹（近景细节）；条片网格/三色剖面/断口/逐段深浅/
 *     干基暗化保留；球果帧三档同体（**白霜层三档保留**——中距身份信号）。
 *   - 皮 Low：再去逐段深浅/干基暗化（低调项）；条片三色剖面 + 断口剪影保留
 *     （远距「灰-灰褐纵长条片」身份——第 16 语言剪影位）；1× vnoise（游走）。
 *   - 深度：Mid/Low = 各自档 SDF（表面/影裁切档内一致）。
 *   - customProgramCacheKey 分档唯一（配方变即键变；kaizuka 前缀不与先例混缓存）：
 *     'kaizuka:needle' / ':mid' / ':low'；'kaizuka:bark' …；'kaizuka:needle-depth'
 *     …（9 键全异；叶/皮经 applyTreeFadeDither 追加 '+dither'）。
 *   - 风动（同一常量）三档同源不动——档间风相位一致是身份一致的一部分（D19.7）。
 *
 * 成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径，沿先例记账体例）：
 *   - 鳞卡 High 片元 = 1× vnoise（簇团）= 3× + 绳卡 SDF（窗列 + 四列错位 + 双
 *     hash + rod/rachis + dome）≈ 3.5× + 受光/白粉/新梢/刺带/hue ≈ 2.5× ≈ **9×**
 *     （与圆柏绳列同档）；Mid/Low = 0 噪声 + ALU ≈ 5× / 4.5×；
 *   - 皮 High 片元（域互斥取最重路径）= 皮路径 2× vnoise（游走 + 纤维细纹）= 6× +
 *     条片网格/翘边 ALU ≈ 2× ≈ **8×** / 球果帧纯 ALU ≈ 2×；
 *   - 皮 Mid/Low = 1× vnoise + ALU ≈ 5×；
 *   - 深度片元 = SDF 纯 ALU ≈ 3.5×（三帧路由 + 绳列窗列），**零噪声采样**；
 *   - 顶点 = 两次 sin（两成分）+ 一次法线乘，无循环；全源零数据依赖循环/零纹理采样。
 *
 * 契约缺口候选（归 T012 族级验收门 / D33.7 增补后族级复核；本文件零公共抽象扩展）：
 *   ① 绳状鳞卡 SDF 同语言第二成员：**本文件 = 复制改造非 import**（资产私有，
 *      organization.md 边界——跨资产不耦合）——同语言消费计数 2（圆柏/龙柏），
 *      第三成员出现后评估提炼家族公共 SDF 模式（暂不动公共抽象——真实消费者
 *      触发；juniperus 缺口候选① 同位更新）；
 *   ② 果双熟度 u 色档编码（u ≥ 0.5 霜蓝熟 / < 0.5 绿幼）为材质侧契约——需与 3a
 *      posHash 编码合并阶段对齐冻结（juniperus ② 同型风险直承）；
 *   ③ 刺叶两条白粉带双面同显（卡投影无法定向上面——juniperus ③ 同位直承）；
 *   ④ 绳卡分型与受光/白粉/变奏共用 aLeafRand 单属性统计近似（家族共有缺口）；
 *   ⑤ 风动幅频/皮周向频率（24）/簇聚频率材质侧硬编码——与 profile 侧无联动通道
 *      （cedrus ⑥ 同型家族缺口；**#8 三锚面除外**——已 import 同源）；
 *   ⑥ 皮管 v ∈ [0,0.92] 逐管归一（TUBE_V_MAX）沿 metasequoia 契约假设——3a 实
 *      编码若异 → 合并阶段对账（冻结接口隐式面）；
 *   ⑦ 隆起微调 kzkDome（判定 3③ 弱承重单源）——不承重注记：无照片证据通道，
 *      探针回调归零即回圆柏同型（Step 4 校准回路）。
 *
 * uTime 接线（业界标准模式，沿先例）：材质级 material.uniforms.uTime
 *   （TimeUniformService 的扫描面）与 onBeforeCompile 里 shader.uniforms.uTime 挂同一对象
 *   引用——服务写一次，程序 uniform 即时生效，不触发重编译。
 *
 * 边界：工厂每次调用 new 全部材质（D17 所有权随调用移交，禁止模块级共享对象）；
 *   零贴图/零 DataTexture（D13）；GLSL float 字面量全带小数点；aSeed=0（DEV 普通
 *   Mesh 无该属性，WebGL 缺省属性值 0）路径相位退化为正常数——hash 无除法无 NaN；
 *   与先例的通用段（风动公式等）为复制改造非 import（资产私有，跨资产不耦合）；
 *   **真实编译验证（console 零错误零警告）归 3c 合并后执行**（无浏览器环境——
 *   本 Step 以测试基建 GLSL 组装断言〔真实 ShaderLib 源 + include 展开 + 配平
 *   校验〕先行，沿 cedrus/metasequoia/juniperus 同款记档；X4000 纪律：单返回/
 *   零 out 参/全路径初始化）。Geometry/入口/profile/契约文件零触碰（3a 并行面）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { KAIZUKA_ANCHOR_SCALE } from './kaizukaShapeProfile';

/**
 * 树高锚（#8 同源红线——D46 第 8 条首个消费成员）：**import 派生自
 * KAIZUKA_ANCHOR_SCALE.windAnchorHeight**（= slot-0 totalHeight 7.5 本源，推导源
 * 单函数 deriveKaizukaScaleAnchors——kaizukaShapeProfile Step 2 落地），禁另设
 * 锚常数。1/7.5 = 0.13333 命名常量注入风动 GLSL + 测试锚红线断言（cedrus /
 * juniperus 先例的 import 化改写——#8 之前资产为字面量 + 测试交叉锚）。
 */
export const KAIZUKA_WIND_ANCHOR_HEIGHT = KAIZUKA_ANCHOR_SCALE.windAnchorHeight;

/** 风动高度权重 = 1/树高锚（0.13333——注入 GLSL 字面量；5 位小数 = 家族同步轮精度口径） */
const KAIZUKA_WIND_H_SCALE = (1.0 / KAIZUKA_WIND_ANCHOR_HEIGHT).toFixed(5);

/** 受光色差 ramp 冠基（m）——#8 同源 KAIZUKA_ANCHOR_SCALE.crownBaseHeight（1.125 = 7.5 × 0.15） */
const KAIZUKA_CROWN_BASE = KAIZUKA_ANCHOR_SCALE.crownBaseHeight.toFixed(3);

/**
 * 皮频率：纵向条片段频率/管程——**#8 同源派生**（D46 第 8 条）：从锚点皮单元域
 * 反推（段长 = 锚高 / (0.92 × F) ⊂ barkUnitMin + barkUnitSpan 推导域 0.0825–
 * 0.1425 → F = 72，段长 ≈0.113 m）。周向 24 条片列 = trunk.radial 12 × 2 奈奎斯特
 * （profile 记档：周向频率归 trunk.radial 分工，非 #8 推导源面——字面量 + 注释）。
 */
export const KAIZUKA_BARK_SEG_FREQ = Math.round(
  KAIZUKA_ANCHOR_SCALE.windAnchorHeight /
    (0.92 * (KAIZUKA_ANCHOR_SCALE.barkUnitMin + KAIZUKA_ANCHOR_SCALE.barkUnitSpan * 0.5)),
);

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿家族范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`kaizuka 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/**
 * 绳卡 SDF 绳单元数分档（profile rosetteNeedles = 24 为 High 基准——契约注释「LOD
 * 降档 = 递减派生归 3b」；冻结单 24/14/8——juniperus 同位同值：同语言第二成员
 * 零新分档）。
 */
const KAIZUKA_ROPE_UNITS: Record<ProceduralLevel, number> = { high: 24, mid: 14, low: 8 };

// ── 风动 GLSL（鳞卡/皮共用：同公式同相位同常数——皮叶同摆）──────────────────────────

/**
 * 风动顶点核心：**两成分**（判定 8）——①整冠低频小幅摆（**主成分**——密实连续
 * 柱冠质量体）+ ②末级鳞叶枝细幅微颤（2.0 Hz × 0.016 m——幅度频率均低于水杉羽状
 * 单元，硬质密质读向；aBend 权重，组 0 恒 0 免颤）。**无顶梢成分**（slot 谱全柱
 * 无独立顶梢——族内可选·雪松消费位，判定 8 第四例）。频率 = windTier/
 * FringeFrequency (Hz) × 2π（profile 契约「频率 Hz（uTime 驱动）」）；幅度为米
 * （0.02/0.016——windTier/FringeAmplitude）。hash 常数 113.219/85.729 与先例相位
 * 流（juniperus 111.413/88.523 + sway 77.669–107.317）去相关；树高锚 7.5 m
 * （×0.13333——**#8 同源 import 派生**，锚同步轮 6–9 m 级）。
 */
const KZK_WIND = /* glsl */ `
// kaizuka wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵树个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float kzkWindPhase = fract(sin(aSeed * 113.219 + 5.8) * 43758.5453);
float kzkWindH = clamp(position.y * ${KAIZUKA_WIND_H_SCALE}, 0.0, 1.0); // /7.5m 树高锚（#8 同源 KAIZUKA_ANCHOR_SCALE.windAnchorHeight——slot-0 totalHeight 本源；锚同步轮 6–9m 级）
// 成分① 整冠低频小幅摆（主成分——密实柱冠质量体）：0.32Hz（2.0106 rad/s）× 幅 0.02m 顶（Spec §5.4 承接推导 Inferred——密实连续柱冠）
float kzkTier = kzkWindH * kzkWindH * 0.02 * sin(uTime * 2.0106 + kzkWindPhase * 6.28318 + kzkWindH * 1.2);
// 成分② 末级鳞叶枝细幅微颤：2.0Hz（12.5664 rad/s——family 快颤链 9–23 内带）× 幅 0.016m（< 水杉羽状 0.055/2.6Hz——硬质密质读向）；权重 = aBend（组 0 恒 0 免颤）
float kzkFlutterPhase = fract(sin((aSeed + aLeafRand) * 85.729 + 7.6) * 43758.5453);
float kzkFlutter = aBend * 0.016 * sin(uTime * 12.5664 + kzkFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (kzkTier + kzkFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(kzkTier) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * kzkFlutter * 0.9; // 叶卡沿卡法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（鳞卡/皮共用同一常量——组 0 aLeafRand/aBend 恒 0 契约） */
const KZK_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 三帧卡 SDF（表面材质与深度材质共用——单一来源生成器，禁复制粘贴）────────────────

/**
 * 龙柏三帧卡覆盖率生成器（uv v 帧域三级——派遣简报冻结接口 2，阈值 1.0/2.0；结构
 * 对齐圆柏——**第 3 叶语言同语言第二成员复制改造，零新语言**；见模块头【绳状鳞卡
 * SDF】节）：
 * - 绳状鳞卡 v∈[0,0.99]：对生行窗列 + 四列错位法（N 绳单元分档 24/14/8；逐单元
 *   hash 抖动 + 奇偶行斜切 + 邻列半节距错位）+ 细杆轮廓包络 + 中轴渐细条 +
 *   **隆起微调 kzkDome（判定 3③——唯一改写点，弱承重单源注记）**；
 * - 浆果球果卡 v∈[1.0,1.95]：v 埧圆端带（u = 逐果熟度色档常量——近球 6–8 mm
 *   种级承接 Verified，体积读向由几何交叉双卡承载）；
 * - 刺卡 v∈[2.0,2.95]：sin 单针包络（cedrus 机制复用、juniperus 同位做法；指数
 *   0.65 = 披针-钻形最宽中下段 ≈0.35——种级刺叶同形零改写）。
 * **零 facVnoise 引用是深度材质不挂噪声库的前提（引入即深度编译暴雷——保护性
 * 约束）**；坡宽 0.02（绳隙细结构口径——alphaToCoverage AA；亚像素域经 ⓪ 门
 * 导数化放宽至 ≈1px）；器官帧 0.08 mm 级器官的 AA 肩；单返回 + 声明处初始化
 * （X4000 纪律）。fwidth 为 WebGL2 GLSL ES 3.00 内建（零扩展依赖——表面/深度
 * 两 pass 通用）。
 */
function kaizukaCardSdfSource(level: ProceduralLevel): string {
  const n = KAIZUKA_ROPE_UNITS[level].toFixed(1); // High 24.0 / Mid 14.0 / Low 8.0（绳单元数分档派生）
  return /* glsl */ `
// 剪影厚度保持重映射（H3b——juniperus T012.3 Step 4 第二轮同型直承，第四次消费）：
// A2C 4x 样本量化下中低 alpha 边缘像素解析为 2–3/4 样本 → 天色淡染（身份色 g-b
// 边距经不起 <0.85 混合）。低尾裁除 + 高段饱和 + 薄卡 +0.19 上偏补宽。
// kzkRead = 近景可解析度（1 原值逐位返回 / 0 亚像素全治）。绳卡/刺卡剪影共用。
float kzkSolidify(float kzkA0, float kzkRead0) {
  return mix(clamp((kzkA0 + (1.0 - kzkRead0) * 0.19 - 0.25) / 0.24, 0.0, 1.0), kzkA0, kzkRead0);
}
float kzkCardAlpha(vec2 kzkUv, float kzkRand) {
  float kzkA = 1.0;
  if (kzkUv.y < 1.0) {
    // 绳状鳞卡帧（v∈[0,1) 卡基→卡尖——u 横向全幅，四列域 [0,0.25)…[0.75,1)）
    vec2 kzkP = vec2(kzkUv.x - 0.5, kzkUv.y);
    // ⓪ 导数感知亚像素退化门（第四次消费——同型直承：节距 px = 卡长px/N = 1/(N·|∇v|)、
    // 卡宽 px = 1/|∇u|；近景可解析度 kzkRead = max 双门——任一向可读即原值）
    float kzkPitchPx = 1.0 / max(fwidth(kzkP.y) * ${n}, 1e-4);
    float kzkRead = max(smoothstep(0.9, 1.3, kzkPitchPx), smoothstep(3.0, 12.0, 1.0 / max(fwidth(kzkP.x), 1e-4)));
    // ① 细杆轮廓包络（末级鳞枝绳状侧影——结构直承零改动）：sqrt(sin) 半椭圆端帽 × 基部微收
    float kzkRodW = 0.5 * sqrt(sin(3.14159 * clamp(kzkP.y, 0.005, 0.995))) * (0.82 + 0.18 * kzkP.y);
    float kzkSil = kzkRodW - abs(kzkP.x);
    // ② 对生行窗列：N 绳单元（相邻 2–4 对贴生鳞叶并为一单元；N = ${n} 分档 24/14/8——卡内 uv 固频，密度不随卡尺度稀释〔012.2 羽卡教训〕）
    float kzkS = kzkP.y * ${n} + kzkRand * ${n};
    float kzkK = floor(kzkS);
    float kzkH = fract(sin(kzkK * 12.9898 + kzkRand * 78.233) * 43758.5453); // 逐单元 hash（inline sin-hash——非噪声库）
    kzkS += (kzkH - 0.5) * 0.26; // 单元位抖动 ±13%（非机械规整）
    float kzkDir = 1.0 - 2.0 * mod(kzkK, 2.0); // 奇偶行斜向交替（交互对生 90° 交错的投影——绳股斜纹）
    float kzkRk = floor(clamp(kzkUv.x, 0.001, 0.999) * 4.0); // 四列域（鳞叶交互对生四列贴枝——种级机制承接）
    float kzkColU = fract(clamp(kzkUv.x, 0.001, 0.999) * 4.0); // 列内横向坐标（隆起微调消费）
    float kzkDome = 0.94 + 0.06 * sin(3.14159 * kzkColU); // 隆起微调（判定 3③）：列内横向圆顶 0.94 缘 ↔ 1.00 心——「圆柏鳞形叶与龙柏鳞状叶相比更为扁平」[4] 对比句弱承重单源（不承重：探针回调归零即回圆柏同型）
    kzkS += mod(kzkRk, 2.0) * 0.5 + kzkP.x * kzkDir * 0.30; // 邻列半节距错位（decussate stagger）+ 单元界斜切
    float kzkF = fract(kzkS);
    float kzkDuty = mix(1.00, 0.80 * kzkDome, kzkRead); // 带占（H1 + 隆起）：亚像素域恒 1.00（绳隙→带色收敛，逐位保持）↔ 可解析域 0.80×dome（列心 0.80 = 圆柏原值；列缘 0.752 肩部收窄 = 鳞叶隆起读向）
    float kzkBand = min(kzkF, kzkDuty - kzkF); // 绳单元带（可解析域带 80%·列心 + 绳隙 20%；0 带界 → 0.4 带心）
    // ③ 中轴枝常覆盖条（贴生鳞叶的枝轴——基部 0.014 → 尖部 0.007 渐细，近连续不断裂）
    float kzkRachis = mix(0.014, 0.007, kzkP.y) - abs(kzkP.x);
    float kzkD = max(min(kzkSil, kzkBand), kzkRachis); // (杆 ∩ 带) ∪ 中轴
    // H3 AA 坡宽导数化：亚像素域坡宽 ≈1px 覆盖 AA（footprint 均值化）；可解析域恒 0.02 原值（近景不动）
    float kzkAa = max(0.02, fwidth(kzkD) * (1.0 - kzkRead));
    kzkA = kzkSolidify(clamp(kzkD / kzkAa + 0.5, 0.0, 1.0), kzkRead);
  } else if (kzkUv.y < 2.0) {
    // 浆果球果卡（v∈[1.0,1.95] 沿果轴；u = 逐果熟度色档——双熟度分类）：v 埧圆端带
    //（近球径 6–8 mm 种级承接 Verified——体积读向由几何交叉双卡承载）
    float kzkCb = clamp((kzkUv.y - 1.0) / 0.95, 0.0, 1.0); // 卡内轴向帧
    kzkA = clamp((0.5 - abs(kzkCb - 0.5)) / 0.08 + 0.5, 0.0, 1.0); // 圆端带（器官 AA 肩 0.08——mm 级器官口径）
  } else {
    // 刺卡（v∈[2.0,2.95] 刺基→刺尖——幼态梢刺叶 minority，判定 3：cedrus 散生针机制复用、
    // juniperus 同位做法直承）：sin 单针包络（指数 0.65 = 披针-钻形最宽 ≈0.35 中下段——种级刺叶同形零改写）
    float kzkNd = clamp(kzkUv.y - 2.0, 0.001, 0.999);
    float kzkEnv = sin(3.14159 * pow(kzkNd, 0.65));
    // 剪影厚度保持（刺卡独立门——同构直承：M25 刺卡宽淡染域 / M8 面向可读带保护）
    float kzkSpineRead = smoothstep(1.2, 4.5, 1.0 / max(fwidth(kzkUv.x - 0.5), 1e-4));
    kzkA = kzkSolidify(clamp((0.5 * kzkEnv - abs(kzkUv.x - 0.5)) / 0.02 + 0.5, 0.0, 1.0), kzkSpineRead); // 坡宽 0.02（针形细结构口径）
  }
  return kzkA;
}
`;
}

// ── 叶卡帧片元配方（<map_fragment> 后注入——乘性调制 diffuseColor.rgb + alpha 写
//    diffuseColor.a；位于 <color_fragment> 之前，与 vColor 乘算交换律安全）──────────

/**
 * 叶卡帧配方头（双叶帧共用——绳卡 + 刺卡同 HEAD，帧差异走 vUv.y 门）。分段拼装
 * （沿先例体例）：High = HEAD + CLUMP + MUL_HIGH；Mid/Low = HEAD + MUL_SIMPLE（去
 * 簇团噪声——乘子均值化消去，值噪声均值 0.5 精确保均）。**无两面色差**（鳞叶
 * 四列贴枝无两面差语义——needleFaceContrast 省略；同圆柏）：无 BACK 段、色路零
 * gl_FrontFacing、两面糙度同值。
 */
const KZK_NEEDLE_HEAD = /* glsl */ `
// kaizuka:needle —— SDF 双叶帧覆盖 + 受光色差（阳鲜绿亮/荫深绿暗）+ 白粉弱档 + 新梢淡黄绿 + 刺叶白粉带 + 逐卡变奏（<color_fragment> 不触碰）
float kzkAlpha = kzkCardAlpha(vUv, vLeafRand);
diffuseColor.a = kzkAlpha;
// 受光色差 ramp（家族先例带消费——构造中点式）：冠层暴露度 mix（冠基 1.125m =
// #8 同源 KAIZUKA_ANCHOR_SCALE.crownBaseHeight + 3.5m 渐入带 + 逐卡 ±0.12 抖动破纯竖向梯度）
//——非叶面腹背语义（无两面色差）；Spec §5.1 鲜绿/翠绿域（vs 圆柏深绿蓝灰霜调：偏鲜亮灰霜调弱）
float kzkExp = clamp((vTreePos.y - ${KAIZUKA_CROWN_BASE}) / 3.5, 0.0, 1.0);
kzkExp = clamp(kzkExp + (fract(vLeafRand * 5.311 + 0.31) - 0.5) * 0.24, 0.0, 1.0);
vec3 kzkLight = mix(vec3(0.790, 0.827, 0.833), vec3(1.210, 1.173, 1.167), kzkExp); // 荫深绿 ↔ 阳鲜绿亮（端点 = needleColorShade/Sun 对构造中点 #406d46 的 sRGB 比值 × 0.65 观感软化——算术对称，暴露度 0.5 处 = 中点色）
kzkLight *= mix(vec3(1.0), vec3(1.017, 1.012, 1.024), kzkExp * 0.06); // 白粉（needleGlaucousBloom 0.06 弱档——灰霜调弱差异结论；B > R > G 去饱和冷灰，cedrus 0.35 档等比弱化）
kzkLight = mix(kzkLight, kzkLight * vec3(1.14, 1.15, 0.88), step(fract(vLeafRand * 7.717 + 0.41), 0.12)); // 新梢淡黄绿（needleJuvenility 0.26 × 新梢少数相 0.45 ≈ 12% 卡——FRPS「幼嫩时淡黄绿色」原句直证；域内变体非季相卡）
// 刺叶上面两条白粉带（v≥2 帧门——幼态梢刺叶色层：种级「上面微凹，有两条白粉带」FRPS Verified 承接；近景两调来源；双面同显记档缺口③）
float kzkSpine = step(2.0, vUv.y);
float kzkStoma = 1.0 - smoothstep(0.045, 0.095, abs(abs(vUv.x - 0.5) - 0.18)); // 双带位 0.5±0.18（横贯刺叶上面的两条气孔带）
kzkLight = mix(kzkLight, kzkLight * vec3(1.17, 1.19, 1.15), kzkSpine * kzkStoma * 0.55);
// 逐卡身份（aLeafRand）：色相两端（冷绿 ↔ 暖绿——鲜绿域基调 Spec §5.1；通道摆幅 ≤15% 纪律，冷端蓝灰较圆柏更弱）+ 明度 ±8%（去相关取样）
vec3 kzkHue = mix(vec3(0.97, 1.00, 1.02), vec3(1.04, 1.03, 0.95), fract(vLeafRand * 6.113 + 0.19));
float kzkLuma = 0.92 + 0.16 * fract(vLeafRand * 4.127 + 0.53);
`;

/** High 专属：中频簇团斑块（位置域 1× vnoise——Mid/Low 去采样；赋值域变量） */
const KZK_NEEDLE_CLUMP = /* glsl */ `
// 冠内：中频簇团斑块（波长 ≈1/1.15 ≈ 0.87m——密实连续柱冠的块状簇聚读向；采样偏移与先例去相关）
kzkClump = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.68, vTreePos.y - vTreePos.z * 0.61) * 1.15 + vec2(47.3, 31.7));
`;

/** High 专属：合成（簇团乘子——均值 0.5 精确保均；受光色差在 kzkLight——三档保留面） */
const KZK_NEEDLE_MUL_HIGH = /* glsl */ `
vec3 kzkMul = kzkHue * kzkLuma * kzkLight * (0.94 + 0.12 * kzkClump); // 簇团乘子
diffuseColor.rgb *= kzkMul;
`;

/** Mid/Low：合成（去簇团项——乘子均值化消去，值噪声均值 0.5 精确保均） */
const KZK_NEEDLE_MUL_SIMPLE = /* glsl */ `
vec3 kzkMul = kzkHue * kzkLuma * kzkLight; // Mid/Low：簇团乘子均值化消去（0.94 + 0.12×0.5 = 1.0）
diffuseColor.rgb *= kzkMul;
`;

/** 叶卡背光透射（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调映射管线）。
 *  密实柱冠·低幅 0.26（判定 9 / 圆柏密质低幅同判——先例带内取值）：家族链 夏栎
 *  0.65 > 水杉 0.46 > 雪松 0.38 > 圆柏 0.28 > **龙柏 0.26** > 樟 0.22——密实连续
 *  柱冠（≥90% 鳞叶密覆 + 无层隙）读向在圆柏密质档带内微收；组 1 双叶帧均透光
 *  （绳卡主导定档，刺卡 minority）。透射色鲜绿 (0.48, 0.74, 0.44)（鲜绿/翠绿冠
 *  透光读向——vs 圆柏深青绿暗端）；Step 4 校准回路开放。 */
const KZK_NEEDLE_TRANSLUCENCY = /* glsl */ `
// kaizuka:needle —— 背光透射（密实柱冠·低幅 0.26）：视线与阳光反向时叶体透鲜绿
//（鲜绿/翠绿域冠的透光读向；组 1 双叶帧均作用——幅值按密实主导观感定档）
#if NUM_DIR_LIGHTS > 0
  float kzkBack = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float kzkTransVar = 0.55 + 0.45 * fract(vLeafRand * 9.317 + 0.43); // 逐卡透光强度变奏
  outgoingLight += vec3(0.48, 0.74, 0.44) * directionalLights[0].color
    * pow(kzkBack, 3.0) * kzkTransVar * kzkAlpha * 0.26;
#endif
`;

// ── 浆果球果帧体（皮材质 v 域二分支之球果段——实色赋值非乘性；
//    alpha = 同一 SDF 生成器圆端带——aLeafRand 恒 0 传常数，变奏源 = vUv.x 熟度色档）──

/** 浆果球果帧体（皮材质分支之一，三档共用——双熟度双色 + 白粉霜层 + 圆端带轮廓） */
const KZK_CONE_BODY = /* glsl */ `
  // 浆果球果卡（v∈[1,2) 冻结域——沿果轴；u = 逐果熟度色档 ∈ [0.02,0.98]）：**u ≥ 0.5 翌年霜蓝熟果 /
  // u < 0.5 当年绿幼果**（cedrus 两类果并存机制的 u 域承载——juniperus 同位做法直承；
  // coneClassRatio 0.72 霜熟主导归几何 posHash 编码，判定 6 分工：双色值 + 白霜层归本文件）
  float kzkCs = clamp((vUv.y - 1.0) / 0.95, 0.0, 1.0); // 卡内轴向帧
  float kzkMatC = step(0.5, vUv.x); // 熟度分类门（u 域阈值 0.5）
  float kzkMg = clamp((vUv.x - 0.5) / 0.48, 0.0, 1.0); // 熟端档内变奏
  float kzkYg = clamp((0.5 - vUv.x) / 0.48, 0.0, 1.0); // 幼端档内变奏
  // 翌年霜蓝熟果（判定 6 唯一改写点）：霜蓝果体（coneColorMature 0x4f6a9e sRGB→线性
  // (0.078,0.144,0.342)——FRPS「球果蓝色，微被白粉」原句直证 Verified + NC State "blue" 同向；
  // **vs 圆柏暗蓝紫底暗褐调 (0.042,0.044,0.084)：蓝调显强纯调（B 主导亮蓝，无暗紫褐底）**）
  vec3 kzkConeM = vec3(0.078, 0.144, 0.342) * (0.85 + 0.30 * kzkMg); // 果体 ±15% 档内变奏
  kzkConeM = mix(kzkConeM, vec3(0.235, 0.265, 0.320), 0.14 + 0.14 * kzkMg); // 白粉霜覆层（「微被白粉」——霜量 0.14–0.28 逐果浮动，较圆柏 0.22–0.46 收；白蓝覆层亮端）
  // 当年绿幼果（coneColorYoung 0x567143 线性——异年并存机制承接绿端）
  vec3 kzkConeY = vec3(0.093, 0.165, 0.056) * (0.88 + 0.24 * kzkYg); // ±12% 档内变奏
  vec3 kzkCone = mix(kzkConeY, kzkConeM, kzkMatC); // 双熟度并存（判定 6）
  kzkCone *= 1.0 - smoothstep(0.32, 0.50, abs(kzkCs - 0.5)) * 0.18; // 两端收边暗（近球明暗读向）
  diffuseColor.rgb = kzkCone;
  kzkAlpha = kzkCardAlpha(vUv, 0.0); // 轮廓 = v 埧圆端带（三帧生成器单一来源——皮表面/叶表面/深度同串；器官帧不消费 rand）
`;

// ── 组 0（皮 + 浆果卡）配方主体（<map_fragment> 后注入——工厂 body 内 v 域二分支：
//    皮条片 v<1.0〔本节〕/ 浆果 [1,2)〔上节帧体〕）─────────────────────────────────

/**
 * 皮域：纵长条片剥落核心（第 16 语言种级同型继承——判定 7：机制 juniperus 同构
 * 直承，色相轴同灰-灰褐；三档共用——Low 保留面的唯一采样：低频游走 warp；皮域
 * 恒 alpha=1 实心——alphaTest 仅为浆果卡裁切而开）。域变量赋值段（kzkPlateau/
 * kzkSegH/kzkCross 在此赋值、合成段消费——跨 include 预声明见工厂内 domainVars）。
 * **单色皮（无 y-ramp 年龄轴）**：圆柏枝皮灰高位门/幼枝灰绿株内梯度不消费
 * （kaizuka Spec 无记述 + 照片通道不可用——不编造；断口沟固定深无高位衰减）。
 */
const KZK_BARK_STRIPS = /* glsl */ `
// 纵长条片剥落（第 16 语言种级同型继承，判定 7——机制直承圆柏：条片列 × 段频率 + 游走 + 逐段 hash + 断口交错；色相轴灰-灰褐同种）
// 周向 24 条片列（trunk.radial 12 × 2 奈奎斯特——周向频率归 trunk.radial 分工记档）× 纵向 72 段频率/管程（**#8 同源派生
// KAIZUKA_BARK_SEG_FREQ**——段长 = 7.5m 锚高 / (0.92 × 72) ≈ 0.113m ⊂ barkUnitMin/Span 0.0825–0.1425 推导域；v ∈ [0,0.92] 逐管归一契约）
// uv 契约（3a 对齐假设）：u = 环绕一周、v = 逐管归一 [0, 0.92]（TUBE_V_MAX——皮管与器官域恒隔离防线）
float kzkBarkWarp = facVnoise(vec2(vUv.x * 2.1, vUv.y * 0.9) + vec2(57.7, 39.1)); // 条片列低频游走（「纵裂不规则」缓歪防整齐阵列）
vec2 kzkBg = vec2(vUv.x * 24.0 + kzkBarkWarp * 1.5, vUv.y * ${KAIZUKA_BARK_SEG_FREQ.toFixed(1)} + kzkBarkWarp * 0.6);
float kzkStripId = floor(kzkBg.x);
float kzkStripH = fract(sin(kzkStripId * 127.1 + 29.7) * 43758.5453); // 逐条片 hash（inline sin-hash）
kzkBg.y += kzkStripH * 7.31; // 纵向段相位逐列错开（条片断口交错——「不规则」剥落）
float kzkSegId = floor(kzkBg.y);
kzkSegH = fract(sin(kzkStripId * 311.7 + kzkSegId * 74.7 + 19.1) * 43758.5453); // 逐段 hash（赋值域变量）
float kzkF0 = fract(kzkBg.x);
float kzkDe0 = min(kzkF0, 1.0 - kzkF0); // 距条片缘初距（0 缘 → 0.5 心）
float kzkEdgeZone = 1.0 - smoothstep(0.02, 0.10, kzkDe0); // 翘边缘区（长纤维条）
float kzkFray = kzkEdgeZone * sin(kzkBg.y * 47.0 + kzkStripH * 6.28318) * 0.05; // 长纤维条翘边（缘区高频细须——横向微扰）
float kzkFx = fract(kzkBg.x + kzkFray);
float kzkDe = min(kzkFx, 1.0 - kzkFx); // 翘边扰动后的距缘距离
float kzkGh = 0.08 + 0.09 * 0.55; // 沟半宽 0.1295（barkGrooveDepth 0.55 种级同型直采）→ 脊:沟 ≈ 2.9:1
kzkPlateau = 1.0 - smoothstep(kzkGh - 0.035, kzkGh + 0.035, kzkDe); // 陡壁剖面（±0.035 急变；赋值域变量）
kzkCross = 1.0 - smoothstep(0.025, 0.065, min(fract(kzkBg.y), 1.0 - fract(kzkBg.y))); // 横向断口沟（细于纵沟——固定深无高位衰减轴：单色皮；赋值域变量）
`;

/** High 专属：纤维细纹（1× vnoise——Mid/Low 去采样；条片表面长纤维拉丝） */
const KZK_BARK_GRAIN = /* glsl */ `
kzkGrain = facVnoise(vec2(vUv.x * 36.0, vUv.y * 2.5) + vec2(kzkStripH * 17.3, kzkStripH * 9.1)); // 纤维细纹（周向高频 × 纵向拉伸——长纤维拉丝；赋值域变量）
`;

/** High：合成（三色剖面 + 逐段深浅 + 翘边微暗 + 断口 + 纤维细纹 + 干基暗化） */
const KZK_BARK_MUL = /* glsl */ `
vec3 kzkRidge = mix(vec3(1.0), vec3(1.244, 1.173, 1.091), smoothstep(0.26, 0.40, kzkDe)); // 脊侧（基色）→ 脊顶风化灰褐（barkPlateColor 0x786f60 比值 × 0.70 软化——R ≥ G ≥ B 灰-灰褐轴）
vec3 kzkBarkMul = mix(vec3(0.616, 0.585, 0.555), kzkRidge, kzkPlateau); // 沟底暗褐深端（barkGrooveColor 0x33302b 比值 × 0.90 软化）↔ 脊（第 16 语言种级同型直采）
kzkBarkMul *= 0.92 + 0.16 * kzkSegH; // 逐段深浅（剥落代际明暗——条片段间差）
kzkBarkMul *= 1.0 - kzkEdgeZone * 0.12; // 翘边缘区微暗（长纤维条翘边投影）
kzkBarkMul *= 1.0 - kzkCross * 0.18; // 横向断口沟（固定深——单色皮无高位衰减轴）
kzkBarkMul *= 0.97 + 0.06 * kzkGrain; // 纤维细纹（条片表面长纤维拉丝——High）
kzkBarkMul *= mix(vec3(1.0), vec3(0.93, 0.93, 0.94), (1.0 - smoothstep(0.5, 2.0, vTreePos.y)) * 0.35); // 干基暗化弱档（家族惯例接地暗化——非年龄轴）
diffuseColor.rgb *= kzkBarkMul;
`;

/** Mid：合成（去翘边微暗/纤维细纹——近景细节；其余保留） */
const KZK_BARK_MUL_MID = /* glsl */ `
vec3 kzkRidge = mix(vec3(1.0), vec3(1.244, 1.173, 1.091), smoothstep(0.26, 0.40, kzkDe)); // 脊侧 → 脊顶风化灰褐（与 High 逐字同源）
vec3 kzkBarkMul = mix(vec3(0.616, 0.585, 0.555), kzkRidge, kzkPlateau); // 沟 ↔ 脊三色剖面（中距「灰-灰褐纵长条片」身份）
kzkBarkMul *= 0.92 + 0.16 * kzkSegH; // 逐段深浅保留
kzkBarkMul *= 1.0 - kzkCross * 0.18; // 断口沟保留（固定深）
kzkBarkMul *= mix(vec3(1.0), vec3(0.93, 0.93, 0.94), (1.0 - smoothstep(0.5, 2.0, vTreePos.y)) * 0.35); // 干基暗化保留（家族惯例）
diffuseColor.rgb *= kzkBarkMul;
`;

/** Low：合成（再去逐段深浅/干基暗化——低调项；条片三色剖面 + 断口剪影保留） */
const KZK_BARK_MUL_LOW = /* glsl */ `
vec3 kzkRidge = mix(vec3(1.0), vec3(1.244, 1.173, 1.091), smoothstep(0.26, 0.40, kzkDe)); // 脊侧 → 脊顶（与 High 逐字同源）
vec3 kzkBarkMul = mix(vec3(0.616, 0.585, 0.555), kzkRidge, kzkPlateau); // 条片三色剖面剪影（远距「灰-灰褐纵长条片」保留面——第 16 语言剪影位）
kzkBarkMul *= 1.0 - kzkCross * 0.18; // 断口沟保留（剥落段读向——条片分段身份）
diffuseColor.rgb *= kzkBarkMul;
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 叶卡材质（组 1——绳状鳞卡 v∈[0,1) 主语言〔第 3 语言第二成员，成株 ≥90% 鳞叶〕+
 * 刺卡 v∈[2,3) 幼态梢 minority 双帧同材质，判定 3）：SDF 三帧生成器同串（组 1
 * 顶点 v ∈ [0,1) ∪ [2,3) 只命中绳卡/刺卡帧——单一来源纪律 + 深度共享）alphaTest
 * 裁切 + 受光色差（阳鲜绿亮/荫深绿暗——**无两面色差**：无 BACK 段、零
 * gl_FrontFacing）+ 白粉弱档 0.06 + 新梢淡黄绿 + 刺叶两条白粉带（帧门）+ 密实
 * 柱冠低幅透光 0.26 + 逐卡变奏 + 风动两成分。level 分档（T012.6，缺省 'high'）：
 * Mid 绳单元 14 + 去簇团噪声/糙度项（受光/白粉/新梢/刺带/透光/hue·luma 保留——
 * 颜色层次档间连续保留面）；Low 绳单元 8 + 再去透光，片元零噪声；刺卡帧 SDF 三档
 * 同体。风动三档同源不动。
 * 底参：构造中点 #406d46（= needleColorSun 0x548a58 + needleColorShade 0x2b5034
 * 严格中点——暴露度 0.5 处即此色；cedrus 构造中点式——常绿单卡）/ m 0 / r 0.64
 * （同种鳞叶硬质蜡质贴生——种级同型直采；无两面糙度差）/ DoubleSide（卡面双面
 * 可见，背面法线由 three 双面光照自动翻转——两面固有色同值）。
 */
export function createKaizukaNeedleMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: 0x406d46, // 构造中点（受光色差 ramp 基点——严格中点下 sun/shade 端算术对称；Spec §5.1 鲜绿/翠绿域身份——族内第 5 色相数据点）
    metalness: 0,
    roughness: 0.64, // 同种鳞叶硬质蜡质贴生（种级同型直采；family 链：樟 0.50 < 圆柏/龙柏 0.64 蜡质鳞叶 < 雪松 0.66；无两面糙度差）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 三帧卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime }; // 材质级（TimeUniformService 扫描面）
  const cardSdf = kaizukaCardSdfSource(level); // 单一来源（表面/深度共享同档同串）
  const needleBody = level === 'high'
    ? KZK_NEEDLE_HEAD + KZK_NEEDLE_CLUMP + KZK_NEEDLE_MUL_HIGH
    : KZK_NEEDLE_HEAD + KZK_NEEDLE_MUL_SIMPLE; // Mid/Low 同体（档差在 SDF 绳单元数 / 簇团段 / 透光注入）
  // 跨 include 域变量预声明（map 注入块内赋值 / roughnessmap 注入消费——块内纯赋值
  // 不重声明防作用域遮蔽；kzkClump High 注入段赋值、Mid/Low 为无害死值 0.5）
  const domainVars = 'float kzkClump = 0.5; // 跨 include 预声明（roughness 注入消费；map 块内赋值不重声明——三档统一）\n';
  const body = /* glsl */ `
// kaizuka:needle —— 组 1 双叶帧（绳状鳞卡主语言〔第 3 语言第二成员——零新语言〕 + 刺卡幼态梢
// minority——判定 3；SDF 三帧路由保留为单一来源纪律 + 深度同串，组 1 顶点 v 恒 ∈ [0,1) ∪ [2,3) 不命中浆果帧）
${domainVars}${needleBody}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${KZK_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${KZK_WIND}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
${FACILITY_GLSL_NOISE}
${cardSdf}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
${body}`,
    );
    if (level === 'high') { // 糙度注入仅 High（簇团微变——无两面糙度差，Mid/Low 无项不注入）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + (kzkClump - 0.5) * 0.05, 0.05, 1.0); // 簇团糙度微变（两面同值——无两面语义）`,
      );
    }
    if (level !== 'low') { // Low 去透光（远距逆光透射不可辨）；High/Mid 注入
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${KZK_NEEDLE_TRANSLUCENCY}
#include <opaque_fragment>`,
      );
    }
  };
  material.customProgramCacheKey = () => `kaizuka:needle${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 组 0 材质（皮 + 浆果球果卡——沿 metasequoia/juniperus 组织：器官卡入皮组，v 域
 * 二分支）：皮 = **第 16 语言种级同型继承（灰-灰褐基调纵长条片剥落——判定 7）**
 * （周向 24 条片列 × 纵向 **#8 同源派生 72 段频率/管程**〔v ∈ [0,0.92] 逐管归一
 * 契约〕+ 脊:沟 ≈ 2.9:1 陡壁 + 三调色〔脊顶风化灰褐/脊侧基色/沟底暗褐——R ≥ G ≥
 * B 灰-灰褐轴，种级同型直采〕+ 长纤维翘边 + 横向断口〔**固定深——单色皮无 y-ramp
 * 年龄轴**〕+ 逐段深浅 + 纤维细纹【High】+ 干基暗化〔家族惯例接地暗化〕）；浆果
 * [1,2) = 双熟度双色（u ≥ 0.5 翌年**霜蓝熟果** + 白粉霜层 / u < 0.5 当年绿幼果）
 * ——判定 6 熟果色相改写。器官轮廓 = 三帧 SDF 圆端带（单一来源生成器——与叶
 * 表面/深度同串；aLeafRand 恒 0 传常数，变奏 = vUv.x 熟度色档）。level 分档
 * （T012.6，缺省 'high'）：Mid 去翘边微暗/纤维细纹（近景细节），条片/三色剖面/
 * 断口/段深浅/干基暗化保留、**白霜层三档保留**（中距霜蓝果点 = 身份信号——
 * juniperus 同判分化 vs cedrus Mid 去白粉）；Low 再去逐段深浅/干基暗化（低调项），
 * 条片三色剖面 + 断口剪影保留（远距「灰-灰褐纵长条片」身份），1× vnoise。风动 =
 * 两成分与叶卡同公式同相位（aBend 恒 0 高频颤层天然不作用；浆果卡随整冠摆）。
 * 底参：深灰主调 #595955（barkBaseColor——种级「树皮深灰色，纵裂，成条片开裂」
 * Verified 承接）/ m 0 / r 0.92（纤维条片高糙哑光；浆果帧定值 0.58/0.45 覆写）/
 * DoubleSide + alphaTest 0.5 + alphaToCoverage（**浆果单面卡交叉双卡需双面读向**
 * ——背面剔除留盲区角；皮域 alpha 恒 1 实心不受裁，皮管闭合由深度测试淘汰背面，
 * 微 overdraw 记档）。
 */
export function createKaizukaBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: 0x595955, // 深灰（barkBaseColor——种级「树皮深灰色，纵裂，成条片开裂」FRPS Verified 承接〔juniperus @1.1 §5.3〕）
    metalness: 0,
    roughness: 0.92, // 纤维条片高糙哑光（种级同型直采）
    side: THREE.DoubleSide, // 浆果单面卡双面读向（皮域实心闭合不受影响——见 docstring）
    alphaTest: 0.5, // 浆果卡圆端带裁切（皮域 alpha 恒 1 实心——不裁）
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // 条片域 = 皮圆柱 uv + 器官卡 v 帧（u=环绕一周、v=逐管归一 [0,0.92]——契约见 STRIPS 注释）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const cardSdf = kaizukaCardSdfSource(level); // 器官轮廓单一来源（与叶表面/深度同档同串）
  const barkBody = level === 'high'
    ? KZK_BARK_STRIPS + KZK_BARK_GRAIN + KZK_BARK_MUL
    : level === 'mid'
      ? KZK_BARK_STRIPS + KZK_BARK_MUL_MID
      : KZK_BARK_STRIPS + KZK_BARK_MUL_LOW;
  // 跨 include 域变量预声明（map 注入块内赋值 / roughnessmap 注入消费；Mid/Low 未赋
  // 项为无害死值——kzkGrain 0.5 等；单色皮：无高位门域变量）
  const domainVars = 'float kzkPlateau = 1.0; float kzkSegH = 0.5; float kzkCross = 0.0; float kzkGrain = 0.5; // 跨 include 预声明（roughness 注入消费；map 块内赋值不重声明——三档统一）\n';
  const body = /* glsl */ `
// kaizuka:bark —— 组 0 皮 + 浆果球果卡 v 埧二分支（皮 <1.0 / 浆果 [1,2)——冻结域表；
// 刺卡帧 v∈[2,3) 归组 1 叶材质，组 0 顶点不命中；判别阈值 1.0）
${domainVars}float kzkAlpha = 1.0; // 皮域实心（分支内浆果帧覆写为圆端带 SDF）
if (vUv.y >= 1.0) {
${KZK_CONE_BODY}
} else {
${barkBody}
}
diffuseColor.a = kzkAlpha;`;
  const barkRoughness = `if (vUv.y >= 1.0) {
  roughnessFactor = mix(0.58, 0.45, step(0.5, vUv.x)); // 浆果帧定值（当年绿幼果 0.58 / 翌年霜蓝熟果 0.45 蜡质果霜微泽——种级同型直采，三档同）
} else {
  roughnessFactor = clamp(0.92 + (1.0 - kzkPlateau) * 0.04, 0.05, 1.0); // 沟糙（纤维条片浮雕糙度响应；单色皮无高位微泽项——三档同，Mid/Low 死值无项）
}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${KZK_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${KZK_WIND}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying vec3 vTreePos;
${FACILITY_GLSL_NOISE}
${cardSdf}`,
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
${barkRoughness}`,
    );
  };
  material.customProgramCacheKey = () => `kaizuka:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 针影裁切深度材质（customDepthMaterial 用）：同一 SDF alpha 函数 + alphaTest 0.5。
 * level 分档（**SDF 随档变体**——绳单元数 24/14/8 递减即 LOD 内容）：Mid = Mid
 * SDF / Low = Low SDF（表面/影档内一致——表面/影裁切叶形同档同步）。**深度片元
 * 不挂噪声库**——三帧 SDF 全 ALU（inline sin-hash 非 facVnoise）。组 0 守卫：皮域
 * + 浆果卡（aLeafRand 恒 0）→ alpha=1 实心——多材质网格共用本深度材质时组 0 不被
 * 绳卡 SDF 误裁（triadica 恒等 attribute 先例）；浆果卡影 = 实心方卡剪影（vs 表面
 * 圆端带略大——mm 级果在影贴图 ~16 cm/texel 下不可辨，记档取舍沿 metasequoia
 * 口径）。风动位移不进 depth pass（静态影取舍，沿先例）；影 pass 侧向由
 * shadowMap 按主材质 DoubleSide 覆写为双面（叶卡/浆果卡两面皆可投影）；alphaTest
 * 由 shadowMap 按主材质 alphaToCoverage 覆写为 0.5（与本值一致）。
 */
export function createKaizukaNeedleDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 三帧卡 uv
  const cardSdf = kaizukaCardSdfSource(level); // 与叶表面同档同串（单一来源生成器）
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aLeafRand;
varying float vLeafRand;`,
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
${cardSdf}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = mix(1.0, kzkCardAlpha(vUv, vLeafRand), step(0.0001, vLeafRand)); // 组 0 aLeafRand=0 → 实心（皮圆柱/浆果卡 uv 域不误裁）；叶卡非零 → 三帧 SDF 裁切`,
    );
  };
  material.customProgramCacheKey = () => `kaizuka:needle-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 冻结接口 bundle（3a 入口调用面——bungeana 冻结接口⑥先例组织）──────────────────

/**
 * 龙柏材质成套聚合（冻结接口——3a 入口按此 import）：返回 { needle, bark, depth }
 * 三件套。装配分工：组 0（皮管 + 浆果球果卡）→ bark；组 1（绳卡 + 刺卡）→
 * needle；depth → InstanceSource.customDepthMaterial 通道（池三建网格点统一挂载
 * ——同圆柏结构）。每次调用全部 new（D17——所有权随调用移交调用方）；level 透传
 * 三工厂（档位配套传参归 asset build 路由，缺省 'high'）。
 */
export interface KaizukaMaterialSet {
  /** 组 1 叶卡材质（绳卡 v∈[0,1) + 刺卡 v∈[2,3) 帧顶点） */
  needle: THREE.MeshStandardMaterial;
  /** 组 0 皮 + 浆果球果卡材质（皮管 v<1.0 + 球果卡 v∈[1,2)——冻结接口②） */
  bark: THREE.MeshStandardMaterial;
  /** 深度材质（customDepthMaterial 通道——与叶表面同档同串 SDF） */
  depth: THREE.MeshDepthMaterial;
}

/**
 * 龙柏材质成套工厂（**冻结接口签名 `createKaizukaTreeMaterials(level, preset)`**
 * ——3a 入口调用）。preset = 色卡 id（D44）——**常绿单卡资产忽略此参**（待裁决位
 * 7：无季相证据不建卡；D44「未支持色卡的资产 build 忽略此参」占位期语义，
 * cedrus/juniperus/bungeana 同款；调用传 'default' 或省略行为逐位一致）。
 */
export function createKaizukaTreeMaterials(
  level: ProceduralLevel = 'high',
  _preset?: string,
): KaizukaMaterialSet {
  return {
    needle: createKaizukaNeedleMaterial(level),
    bark: createKaizukaBarkMaterial(level),
    depth: createKaizukaNeedleDepthMaterial(level),
  };
}
