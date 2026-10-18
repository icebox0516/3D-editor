/**
 * runtime/procedural/tree/hibiscus/hibiscusMaterials —— 木槿（*Hibiscus syriacus*
 * L.，锦葵科 Malvaceae s.l. 木槿属，asset_shrub_hibiscus）互生单叶列卡 / 朵级
 * 腋生花卡 / 枝干 / 冠卡影深度材质（T014.5 Step 3b，**灌木族第五成员材质实例**：
 * **族内观花子域首例**〔朵级大花 5–8cm 族内最大花档——单生枝端叶腋离散〕+
 * **菱形 3 裂新叶形差分位**〔互生单叶列卡族内第二例 + 中上部两缺刻中档三裂〕+
 * **不整齐齿缺缘载波族内第三档齿语**〔弱于 euonymus 钝齿密列、异于 viburnum
 * 浅波状——「不整齐」= 逐齿变奏位〕+ 瓣内面基部洋红径向双色〔f. amplissimus
 * 锚——micromalus aPetalRadial 近邻改写〕+ 枝龄 v 域门控皮第五消费者）。
 *
 * 职责：复制 nandina（主参照——四工厂纪律全套 + 卡组三域 v 域 3.0/6.0 + 深度域
 * 路由 + 双卡 default 全域/foliage 叶域的 preset 键控兜底结构）/ pittosporum·mume
 * （花卡先例——朵级位点阵 + cos5θ 复数幂；**z→z²→z⁴→z⁵ 正确链——禁 pittosporum
 * pitFRe5 的 Re(z³) 缺陷式**）/ micromalus（瓣内径向双色近邻）/ viburnum（列卡
 * 结构近邻 + 齿语对位）先例已验收的配方方法（onBeforeCompile 注入工厂全套纪律：
 * replaceOnce 缺失即抛 / customProgramCacheKey 必写且键唯一 / 原生 chunk 原句
 * 保留后追加 / <color_fragment> 绝不触碰），物种配方按木槿自己的 Reference Spec
 * 换装——Spec docs/research/hibiscus-reference.md **1.0**（任务书锚点 1.0，开工
 * 前已校验一致——D38 终审 2026-10-07 零修正；生产一律以「消费摘要」区为准，花
 * 色谱/蕊柱/瓣基洋红/纸质瓣/菱形 3 裂叶/枝龄端点分置下钻 §5）。
 *
 * 【与几何侧（3a）的冻结接口（主代理简报冻结，不得偏离）】
 *   - 四工厂签名：createHibiscusCanopyMaterial(level, preset) / createHibiscusBarkMaterial
 *     (level) / createHibiscusCanopyDepthMaterial(level) => MeshStandardMaterial /
 *     MeshDepthMaterial + 单入口三件套 buildHibiscusMaterials(level, preset) →
 *     { bark; canopy; canopyDepth }；每次调用全部 new（D17）。
 *   - **preset 双卡路由（卡内容分源——几何分源归 3a）**：缺省/'default'/未知 id →
 *     default **盛花绿叶同放身份卡**（观花身份资产 default 即身份卡——散布链恒
 *     default；双域全配方：v∈[0,2.97] 互生单叶列卡 + v∈[3.0,5.95] 朵级腋生花卡
 *     ——花叶同放型 + 朝开暮落统计态〔株级满树盛花表达 + 朵级开谢时相零承诺〕）；
 *     'foliage' → 无花绿叶态（**叶域 only 配方——花域分支不编译 = 材质键控兜底**
 *     〔foliage 态花卡零人口由几何保证，本侧程序级兜底〕；叶色两卡同源——叶域
 *     GLSL 与 default 逐字同源，测试锁）。
 *   - **卡 uv 契约（冻结——两卡种分立双契约）**：
 *     v∈[0.0, 2.97] = **互生单叶列卡**（**u = 卡内横向空间坐标 [0,1]——族级契约
 *     〔014.1 修复轮教训：非周期叶图案禁相位契约误用/禁世界投影〕；SDF 消费
 *     s = u−0.5 卡心居中；v 采原始域坐标——互生节列周期场平移不变，卡内任意 v
 *     基位统计等价，对 3a 卡 v 基位稳健〔viburnum 列卡同款〕）；v∈[3.0, 5.95] =
 *     **朵级腋生花卡**（**u = 逐卡相位——花木族花卡契约**；横向重建走**方案 A
 *     平移不变**〔011.6〕：s = dot(风前 position, normalize(cross(UP, 卡法线)))/
 *     HIBISCUS_FLOWER_CARD_W_MID——**方案 A 平移不变前提成立：瓣图案以卡心为
 *     周期单元（朵级离散卡适用——1 卡 1 朵位点阵，任取最近位点自然折叠任意 s，
 *     mume/cerasifera 同判）**）；v ≥ 6.0 = 皮组实心（域 + rand 双守卫）。
 *     [2.97,3.0) ∪ [5.95,6.0) = 安全隔离带（几何不产出）。
 *   - **HIBISCUS_FLOWER_CARD_W_MID（冻结名——3a 几何侧单源导出目标；3a 并行交付
 *     中尚未落地 → 本文件按消费摘要 5–8cm 带中值假设 0.065 实现于单点常量位
 *     〔pittosporum DAG 对账纪律：几何侧为真相源，合并对账时统一——本常量替换
 *     为 import 或几何侧对账此值；禁双写禁第二常量〕；花径 5–8cm〔FRPS+Morton
 *     up to 3in 四源〕× 卡宽域 [0.05, 0.08] 中值 = 0.065——朵级真比例直绘：花
 *     径 ≈ 0.85–0.90 卡宽〔vs mume/cerasifera 真比例 0.15–0.21 需 billboard 放
 *     大——族内首例真比例朵级卡记档〕）。花卡各向同性比 ASP = 1/0.85（家族花卡
 *     冻结比——cerasifera/persica/yedoensis/mume/spectabilis/pittosporum 一致）；
 *     叶卡各向同性比 = 1/0.85（对列卡家族冻结比——viburnum 同语言沿用）。
 *   - **色锚单源（本文件定档——3a profile 未落地，mume 先例「色锚所有权在材质
 *     文件」+ 合并对账；禁手写十六进制禁双写——全 GLSL/构造色/3a swatch/3c 冠色
 *     行消费面经 HIBISCUS_PRESET_COLOR_ANCHORS）**：十值 = 白 / 淡粉红 / 淡紫 /
 *     紫红花色谱四端点 + 瓣基洋红（f. amplissimus 锚）+ 蕊柱乳黄 + 叶绿（盛夏
 *     浓绿）+ crownBlossom（3c 冠色行消费面，材质 GLSL 零消费）+ 枝龄两端（twig
 *     嫩枝灰黄绿 ↔ oldStem 老枝灰褐 Unknown 端）。
 *   - attribute 接线：vTreePos（风前 position——叶团噪声域/丛内自遮蔽/花卡横向
 *     重建消费面）全卡声明；vCardNrm（原始 normal——**花卡横向重建专用，仅
 *     default 编译进**〔foliage 零重建链〕）；aSeed/aBend/aLeafRand 契约字段沿
 *     用（aSeed 几何零提供恒 0 缺省安全——实例相位归 Runtime/D20.4；**花卡 aBend
 *     契约实值**〔卡根低 → 尖高——yedoensis 花卡先例；皮组 aBend/aLeafRand 恒
 *     0〕）。**树高锚 = 2.6m 本地单源（×0.38462——任务书裁定 7 slot-0 锚 2.6m
 *     〔8 槽 ⊆ [2.4,4.0]m〕；profile 未落地本地单源，合并对账项③：profile
 *     heightDomain 落地后域中值须 ≈2.6 ±对账**；3c Stage 实测后偏差 >2% 归校准
 *     轮同步回调〔回调位 = HIB_WIND position.y × 0.38462 行 + HIB_LEAF_SHADE 冠
 *     基行 + 皮基部暗化带〕；摆幅 0.024 / 频率 1.31 为绝对物理量不随锚联动）。
 *   - 深度材质同源 GLSL（shadow-visual-sop §1.4）：SDF alpha 与表面材质共享同一
 *     GLSL 字符串；**深度材质不随 preset 分叉**（两卡共享深度链——叶 SDF 按档
 *     High/Mid/Low 版 ∥ 花卡 SIMPLE 三档同体〔影 pass 不吃瓣级账〕∥ 皮实心；
 *     v 域三路路由恒在，foliage 几何下花域分支 = 无害死码——Runtime 跨卡共享
 *     一份，koe「深度色无关」先例同款）。**深度片元不挂噪声库**（SDF 字符串零
 *     facVnoise——引入即深度编译暴雷的保护性约束）。
 *
 * 【朵级腋生花卡 SDF——族内观花子域首例·朵级大花 5–8cm（mume 单生朵卡复制源 +
 *   本资产差分改写；限定文件内最小扩展）】
 *   结构 = **朵位点阵 + 朵级钟形五瓣场**两层平移不变 SDF（全 ALU 零噪声）：
 *   ① 横向重建 hibFSpread（方案 A——朵级离散卡周期前提成立）：s = dot(风前
 *      position, 卡水平轴)/0.065（卡水平轴 = normalize(cross(UP, 卡法线))——
 *      卡法线与 UP 非共线为 3a 卡姿态前提；±号对 |s| 结构无关；归一分母单源 =
 *      HIBISCUS_FLOWER_CARD_W_MID）。表面/深度两材质同名同值。
 *   ② 朵位点阵（单生枝端叶腋间——FRPS「单生于枝端叶腋间」+ "appear on new
 *      season growth" 双源；mume 点阵复制 + 参数域去相关）：行距 0.92–0.98 +
 *      行内点距 0.94–1.02 + 行错位逐行 hash → 1×1 卡窗期望 ≈1 朵；95% 点有花
 *      （缺席 = 花间空隙——朵级离散分布的透隙读向）。
 *   ③ 朵级钟形五瓣场（**朵级直接驱动 alpha**——单生花卡必然，mume/cerasifera
 *      同判）：**5 瓣场 cos5θ 复数幂 z→z²→z⁴→z⁵ 正确链**（Re(z⁵)/|z|⁵ ——
 *      viburnum/micromalus 修正链；**禁 pittosporum pitFRe5 的 Re(z³) 缺陷式**
 *      ——族门复核修正记档承接）+ **钟形喇叭花平展读向**：倒卵形瓣场
 *      r(θ) = Rb·(0.48 + 0.52·P^0.60)——谷 0.48 瓣基收拢（喇叭筒基读向）+
 *      pow0.60 瓣端宽圆平展（「花瓣 5、倒卵形」FRPS 直句——瓣端最宽 = 喇叭口
 *      平展）；朵半径 Rb 0.40–0.45（**族内最大花档 + 真比例直绘**：2·Rb ≈
 *      0.85–0.90 卡宽 → 物理花径 ≈ 5.5–5.9cm ⊂ 5–8cm 带中段——vs mume/cerasifera
 *      billboard 放大记档差分）。
 *   ④ **中央蕊柱显著（prominent central column）**：蕊域色层 = 中央柱状域
 *      d < colR（colR = Rb·(0.24–0.27)——**显著但短于花瓣**：「雄蕊多数合生成
 *      柱，短于花瓣」FRPS 直句 → 面读柱域 ≪ 瓣展谷径 0.48Rb）+ 蕊柱乳黄
 *      ×0.72 + **顶柱头位**（柱心深红点 d < 0.40·colR——柱头 5 裂的缩读位；
 *      弱表达 0.85 档）；药隔 fringe 点环不建（亚像素——记档缺口候选④）。
 *   ⑤ **瓣内面基部洋红径向双色（f. amplissimus 锚——micromalus aPetalRadial
 *      近邻改写）**：rdl = d/瓣形半径场归一（0 = 朵心 → 1 = 瓣缘——SDF 朵内真
 *      径向；**朵级卡无聚簇层——单层径向即真径向，aPetalRadial 簇径向基通道不
 *      需要**，micromalus 两层复合的朵级退化式记档）+ 基部洋红带
 *      mix(瓣面谱色, 洋红 #93275f, (1−smoothstep(0.10, 0.48, rdl))·0.88)——
 *      **瓣基深红紫 × 瓣面淡紫粉径向两层（心深缘浅方向——与 micromalus 缘深
 *      心浅反向、lagerstroemia 同向第二例改写）**；洋红眼跨色谱恒在（白花型
 *      深红眼为木槿属普遍读向——单源不变奏记档）。
 *   ⑥ **花色谱四端点（白 / 淡粉红 / 淡紫 / 紫红原种谱）**：朵谱位 w = 卡级偏置
 *      （vLeafRand——同卡窗花色聚邻）+ 朵级 hash（±0.42）混合变奏 → 四端点
 *      三段 smoothstep mix 链（白↔淡粉红 ↔ 淡紫↔紫红）；**不建重瓣变体卡**
 *      （裁定 5：单瓣原种态即 default——无内轮层/无皱波缘重瓣语，测试锁
 *      absence）。
 *   ⑦ **纸质瓣缘（paper-like）**：瓣缘轻透亮带（rdl 0.78–0.98 微亮 +0.06——
 *      薄纸缘透光读向，非肉质厚瓣）+ 微皱 ripple（cos10θ——每瓣 2 皱**自
 *      cos5θ 谐波恒等式导出〔8P²−8P+1〕，零第二套复乘**：±0.03 微档）+ 瓣谷
 *      微暗 0.85（倒卵瓣间谷）。
 *   ⑧ 副萼线形弱表达**不建**（亚像素档零承诺——简报「不建或极弱」取不建；
 *      6–8 枚线形小苞片 @朵基 6–15mm M8 亚像素——absence 锁，缺口候选⑤）；
 *      花萼绿筒/花梗带不建（消费摘要无花萼花梗色直句——朵级离散卡悬浮读向由
 *      几何侧挂点承载，缺口候选⑥）；蕾态不建（朝开暮落 = 盛花统计态 + 朵级
 *      开谢时相零承诺——裁定 2，缺口候选⑦）。
 *   Mid/Low = 花域 SIMPLE（盘级 alpha Rb·0.90 + 盘级径向双色〔洋红眼随档保留
 *      ——盘级色征读向〕+ 谱位统计——瓣场/蕊柱/微皱随档去〔影 pass 同判〕）。
 *
 * 【互生单叶列卡 SDF——菱形 3 裂新差分位（对列卡语言互生改写 + 菱形轮廓换装；
 *   viburnum 列卡结构近邻）】
 *   - **互生节列（裁定 3：对列卡 π 步进 → 单侧互生螺旋序列——nandina 互生螺旋
 *      相位复用）**：节距 0.30–0.38 t 单位（互生单叶密一档 vs viburnum 对距
 *      0.44–0.54——单侧叶位加倍承载同密度带）+ 节位 hash 严格奇偶交替选边
 *      （side = ±1 by floor(k·0.5) 奇偶——互生科征卡内表达；片元侧 sign(s)·side
 *      ≥ 0 门控）+ 96% 节位有叶（缺席 = 节间裁穿——簇内孔隙）；卡全跨度
 *      [0,2.97] 每卡 ≈8–10 节。
 *   - 着轴带（短枝 + 叶柄带）0.018–0.025 半宽通贯卡窗 + 嫩枝灰黄绿细位（twig
 *      色锚弱档罩 0.35）。
 *   - **菱形至三角状卵形包络**：峰位指数 1.24–1.42 → **峰 v ≈ 0.57–0.61 中上
 *      部**（三角状卵形——中上部最宽 + 侧裂片位）+ 基指数 0.74–0.62 **楔形基**
 *      （「基部楔形」——窄于 viburnum 宽楔端一档）+ 先端指数 0.60–0.70 **钝
 *      先端**（「先端钝」——euonymus 0.62 钝圆带邻位）；长宽比 1.45–2.00（真叶
 *      3–10 × 2–4cm ≈ 1.5–2.5 主带下段；菱形宽于矩圆列带）。
 *   - **中上部两缺刻三裂（中档——非深裂）**：缺刻带 = 包络宽度收缩带 v ≈ 0.63
 *      中心（cos 窗 pow1.6 V 型缺刻——两侧对称同刻 = 「两缺刻」）× 裂深
 *      0.05–0.34 逐叶变奏（「裂深浅不一至不裂」FRPS 直句——深端 0.34 = 中档
 *      三裂读向，非深裂档；浅端 ≈ 不裂）；侧裂片 = 峰位 bulge（v 0.5 邻）+
 *      中裂片 = 缺刻以上钝先端段——两凸夹一谷的 3 裂剪影。
 *   - **不整齐齿缺缘载波（族内第三档齿语）**：载波 **42.73 ≈ 2π·6.8**（6.8
 *      齿/侧——疏于 euonymus 7.5 密列/viburnum 8.5 波状；频率不与族先例撞号）
 *      pow **2.0 钝圆齿缺** + 峰幅 **≤0.10×半宽**（弱于 euonymus 0.18×半宽一
 *      档；viburnum 0.10 同幅档）+ **逐齿幅值变奏 0.35–1.0（「不整齐」= 缺刻
 *      变奏位——逐齿 hash：弱齿/缺齿位 = 齿缺读向，vs euonymus 均一钝齿密列
 *      / viburnum 均一浅波）** + 齿布近全缘（基端楔形近全缘渐隐 + 先端渐隐）。
 *   - Mid = **去齿版**（齿缺亚像素非身份承重——菱形 3 裂剪影 + 缺刻保留 = 中距
 *      身份）；Low = **包络版**（去缺刻——远距菱形轮廓剪影；着轴带/包络/节列
 *      与 High 逐字同源）。
 *   - 叶色面：盛夏浓绿基 0x3a6344 + 色相两端变奏 ≤10% + 明度 ±7% + **掌状脉
 *      色层（High）**：中脉带 + 基出侧脉两条斜伸向侧裂片（lw−min(1.9v, 1.2)
 *      斜带——锦葵科菱形裂叶的掌状脉读向 vs 族先例羽状侧脉，差分记档）；**两
 *      面固有色差零编造**（Spec 无叶背直句——absence 锁，零 gl_FrontFacing
 *      色路）；纸质薄叶 roughness 0.66 + 透射 0.33（纸质带上沿——「纸质」瓣
 *      质同谱位：革质厚叶带 0.205–0.22 < 薄革质 0.24 < 纸质 0.31–0.33）。
 *
 * 【皮语言不立号第五例维持（裁定 8）——枝龄 v 域门控第五消费者】
 *   - **枝龄 v 域门控色分置（euonymus 首例法第五消费者）**：v∈[6.0,6.5) 老枝
 *     灰褐 0x83756a（**Unknown 端**——Spec 老枝干皮色谱 Unknown，灰褐工程档
 *     承接）↔ v∈[6.5,7.0) 嫩枝灰黄绿 0x9b9a6c（「嫩枝密被黄色星状绒毛」FRPS
 *     直句——黄色星状毛的灰黄绿读向端，**第五式谱系**：绿/绿红/褐/红灰之后
 *     的黄绿端）；smoothstep(6.42, 6.58) 中带过渡同 euonymus 法；3a 冻结编码
 *     v = 6.0 + ageNorm·0.97。
 *   - **零皮孔/剥落/纵裂语**（全源零句——Unknown，absence 锁）；星状毛不建
 *     独立纹理层（毛被由色端 + roughness 承载——嫩端毛面微糙端 0.68 记档）；
 *     苔藓/地衣不做。平滑低纹理微变 ±4% + 基部弱暗化（多干近地 0.15–1.00m
 *     带 ×0.35——2.6m 锚等比，High）。
 *
 * 【风动两层——中大灌木档 + 花卡快颤档（uv.y 阈值 3.0 域路由两档；花卡 aBend
 *   契约实值——yedoensis 花卡先例）】整丛缓摆 ~0.21Hz / 顶梢 ~2.4cm（**中大
 *   灌木档**：2.4–4m 丛高中杠杆——摆幅 0.024 介于小体量灌木 0.020〔nandina/
 *   pittosporum 1.4–1.5m〕与大体量灌木 0.030〔viburnum 4.5m〕之间；频率 1.31；
 *   aSeed 个体相位，hash 常数 113.917/91.713 与先例相位流去相关）+ 卡级快颤
 *   两档域路由：**花卡 = 高频低幅快颤档 17–25 rad/s × ≤3.0mm**（纸质轻瓣——
 *   yedoensis 花卡先例语义 + aBend 契约实值）∥ **叶卡 = 中频中幅档 12–17
 *   rad/s × ≤4.6mm**（菱形薄叶硬枝——euonymus tier 语义同值）；皮组 aBend
 *   恒 0 恒静。**树高锚 2.6m 本地单源**（×0.38462——任务书裁定 7；合并对账
 *   项③）。风动三档两卡同源不动（档间/卡间风相位一致 = 身份一致）。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 6 键，bark/depth =
 *   level 各 3 键——全 12 键互异）】
 *   - canopy default：花域 High = 朵级钟形五瓣场（位点阵 + cos5θ 正确链 + 蕊柱
 *     乳黄 + 顶柱头 + 瓣基洋红径向双色 + 四端点色谱 + 纸质缘）+ Mid/Low 花域
 *     SIMPLE（盘级 + 盘级径向双色 + 谱位统计）；叶域 High = 列卡全形（互生节列
 *     + 菱形包络 + 两缺刻 + 不整齐齿缺 + 掌状脉 + 叶团）/ Mid = 去齿版（缺刻
 *     保留——中距身份 = 菱形 3 裂剪影）+ 去脉/叶团（透射 High/Mid 保留）/ Low
 *     = 包络版 + 去透射，片元零噪声。
 *   - canopy foliage：叶域三档与 default 逐字同源（叶身份跨卡恒定——两卡叶色
 *     同源冻结）；花域分支不编译。
 *   - bark：High = 平滑微变 + 枝龄分置 + 基部弱暗化；Mid = 平滑微变 + 枝龄分置
 *     （暗化随档去——中距身份 = 枝龄色分置）；Low = 色调均值化 + 枝龄分置
 *     （远距剪影项三档保留——冠缘灰黄绿嫩枝 vs 灰褐老干），零噪声采样。
 *   - depth：叶 SDF 档内同步（High = 全形 / Mid = 去齿版 / Low = 包络版）+
 *     花卡 SIMPLE 三档同体 + 皮组实心守卫（aLeafRand ≡ 0 → step(0.0001) mix +
 *     v≥6.0 域守卫双保险——platanus 恒等 attribute 先例）；不随 preset 分叉。
 *   - customProgramCacheKey：'hibiscus:canopy'[:level][:foliage] /
 *     'hibiscus:bark'[:level] / 'hibiscus:canopy-depth'[:level]（canopy default 三档 × '+dither+fat'〔Step 3b-2 花域 A2C 补偿〕+ foliage 三键 × '+dither' + bark 3 键 +dither + depth 3 键裸 = 12 键全异；hibiscus
 *     前缀不与先例混缓存）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High default 片元（域互斥取最重）：叶路径 = 1× vnoise（叶团）3× +
 *     互生列卡 SDF（节列 + 选边折叠 + 包络 + 缺刻 + 逐齿 hash 载波）≈ 3.5× +
 *     掌状脉 ≈ 1× + 色合成（变奏/透射/轴带）≈ 2× ≈ **9.5×**；花路径 = 朵位
 *     点阵 ≈ 1.5× + 钟形五瓣场（z²/z⁴ 复乘 + pow）≈ 3× + 色合成（四端点谱 +
 *     径向双色 + 蕊柱/柱头 + 纸质缘）≈ 1.5× ≈ **6×**（朵级卡无 strand 二次
 *     求值——nandina 果序 / pittosporum 花梗色位均省）→ 取 **9.5×**（叶路径）；
 *     Mid ≈ 5.5× / Low ≈ 3×；
 *   - bark High/Mid 片元 = 1× vnoise + 枝龄门控 ALU ≈ 1× ≈ **4×** / Low ≈ 1×；
 *   - 深度片元 = 列卡 SDF + 花盘级 纯 ALU ≈ **6.5×**，**零噪声采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 卡种域开关 mix，无循环。**全资产零 atan**
 *     （复数幂五瓣场免 atan + 列卡 |s| 折叠——vs pittosporum 轮盘放射 1 处）。
 *
 * 【镜像偏离记档（vs nandina/pittosporum/micromalus/mume/viburnum 复制源——
 *   简报明示项，非契约破例）】
 *   ① vs nandina：**朵级位点阵 + 朵级场直接驱动 alpha**（vs 圆锥序三层 strand
 *      ——单生腋花无序轴结构）；**互生单侧节列**（vs 三回羽轴级联——对列卡
 *      改写非复叶）；**齿缺载波**（vs 全缘零齿 absence——本种齿语第三档）；
 *      preset 角色对调（default = 双域盛花 / foliage = 叶域——vs nandina
 *      default 叶域/autumn 双域；观花身份资产 default 即身份卡）。
 *   ② vs pittosporum：**cos5θ 正确链 z→z²→z⁴→z⁵**（pitFRe5 实为 Re(z³) 缺陷
 *      记档——本文件消费 viburnum 修正链）；**真比例直绘**（花径 ≈ 0.85–0.90
 *      卡宽 vs billboard 放大）；无同簇转色 age 场（vs 白→乳黄）。
 *   ③ vs micromalus：**瓣基径向双色 = SDF 朵内真径向单层**（朵级卡无聚簇层
 *      ——aPetalRadial 簇径向基通道退化为不需要）+ **心深缘浅方向**（瓣基洋
 *      红深端在心——vs micromalus 缘深心浅；lagerstroemia 同向第二例改写）。
 *   ④ vs mume：朵位点阵复制 + 参数域去相关；**花径档差**（5–8cm vs 2–2.5cm
 *      ——真比例 vs billboard）；无蕾态/无萼子域（朝开暮落统计态 + 无萼色直句
 *      absence）；瓣形谷 0.48 + pow0.60（vs mume 圆瓣谷 0.54 + pow0.62——倒卵
 *      瓣基收拢差分）。
 *   ⑤ vs viburnum：**互生选边**（奇偶交替单侧 vs 对生 ±s 镜像）；**菱形包络
 *      峰中上部 + 两缺刻带**（vs 矩圆 + 无缺刻）；**齿语第三档**（逐齿变奏
 *      钝齿缺 42.73 pow2.0 ≤0.10×半宽 vs 均一浅波 53.41 pow1.8 上半部门控）；
 *      掌状脉色层（vs 羽状侧脉）。
 *
 * 【合并对账项（3a 并行交付中——合并门统一；pittosporum/mume DAG 纪律）】
 *   ① **HIBISCUS_FLOWER_CARD_W_MID**：本文件 0.065（5–8cm 带中值假设）→ 3a
 *      落地后几何侧为真相源（import 化或值对账——禁双写）；
 *   ② **色锚十值**：本文件定档（mume 先例——3a swatch / 3c 冠色行反向消费本
 *      导出；若 profile 落地 ANCHORS 表，按 micromalus 先例迁 DAG 上游）；
 *   ③ **树高锚 2.6m**：任务书裁定 7 slot-0 锚 → profile heightDomain 域中值
 *      对账 ±；3c 实测 >2% 归校准轮同步回调。
 *
 * 【契约缺口候选（归 014 族级收口；本文件零公共抽象扩展）】
 *   ① 花卡宽 0.065 假设值 + 卡 v 跨度 ≈1 域单位假设（mume 同型——平移不变场
 *      对任意窗口稳健；3a 采非 1 单位跨度需密度对账）；
 *   ② 卡法线与 UP 非共线前提（花卡横向重建——3a 卡姿态契约项）；
 *   ③ Mid 档瓣场保留候选（5–8cm 大花 @M8 ≈ 16–25px 瓣场或可辨——本版按族
 *      判例 Mid 降盘级；3c/Step 4 视觉校准轮裁定）；
 *   ④ 药隔 fringe 点环不建（蕊柱亚像素细节）；
 *   ⑤ 副萼线形不建（亚像素档零承诺——absence 锁）；
 *   ⑥ 花萼绿筒/花梗带不建（消费摘要无直句——朵级悬浮读向由几何侧承载）；
 *   ⑦ 蕾态不建（朝开暮落统计态 + 朵级开谢时相零承诺——裁定 2）；
 *   ⑧ 叶背两面色差 Unknown 不进（零直句 absence 锁——族先例叶背 tint 不串种）。
 *
 * uTime 接线（业界标准模式，沿先例）：材质级 material.uniforms.uTime
 *   （TimeUniformService 的扫描面）与 onBeforeCompile 里 shader.uniforms.uTime 挂同一对象
 *   引用——服务写一次，程序 uniform 即时生效，不触发重编译。
 *
 * 边界：工厂每次调用 new 全部材质（D17 所有权随调用移交，禁止模块级共享对象）；
 *   零贴图/零 DataTexture（D13）；GLSL float 字面量全带小数点；aSeed=0（DEV 普通
 *   Mesh 无该属性，WebGL 缺省属性值 0）路径相位退化为正常数——hash 无除法无
 *   NaN；与先例的通用段（风动公式等）为复制改造非 import（资产私有，跨资产不
 *   耦合——organization.md 边界）；canopy 冠色行（CROWN_PRESETS 双行——3c 接线
 *   default=盛花混相 / foliage=叶绿）与 meta swatch（3a）消费 HIBISCUS_PRESET_
 *   COLOR_ANCHORS（多处同源锚点，合并对账用）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { HIBISCUS_FLOWER_CARD_W_MID } from './hibiscusGeometry';
import { HIBISCUS_PRESET_COLOR_ANCHORS } from './hibiscusShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`hibiscus 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（3a 并行交付中——本地单源 + 合并对账；DAG 见模块头）──────────────

// 花卡宽域中值（横向归一分母——方案 A）：**几何单源**（hibiscusGeometry 派生导出
// (FLOWER_CARD_W_MIN + (FLOWER_CARD_W_MIN + FLOWER_CARD_W_SPAN)) / 2 = 0.065——消费摘要
// 花径 5–8cm〔FRPS + Morton "up to 3 in." 四源〕带中值映射卡宽域 [0.05, 0.08] 中值；
// **合并对账项① 已收口**——pittosporum DAG 纪律，禁双写禁第二常量；re-export 保测试导入面）。
// 朵级真比例直绘：花径 ≈ 0.85–0.90 卡宽（族内首例真比例朵级卡——vs mume/cerasifera
// billboard 放大记档差分）。
export { HIBISCUS_FLOWER_CARD_W_MID };

/** 花卡 v 域卡心（T014.10R Step 3b-2 单朵卡心锚定）：(3.0 + 5.95) / 2 = 4.475——朵位
 *  锚定卡 uv 中心的纵向锚（**v 域 [3.0,5.95] 数值不动**——域路由判定 v ≥ 3 依赖，
 *  族冻结契约；gardenia GARD_FLOWER_V_CENTER 同值直搬）。旧 HIB_FLOWER_ASP =
 *  1/0.85 常量随位点阵废止移除（gardenia/rosa 同判）。 */
const HIB_FLOWER_V_CENTER = (3.0 + 5.95) / 2;

/** 花卡纵向折算 ASP2（v 单位 → 卡宽单位）：名义 1/2.95 ≈ 0.33898（v 跨度 2.95 ↔
 *  名义卡长 1×W_MID——名义常量 + 公差记档口径。旧位点阵 ASP = 1/0.85 折算隐含
 *  1 v ≈ 0.85 卡宽 vs 实测 1 v ≈ 0.34 卡宽——错配 ~3.4× 即 Step 1 仲裁确证的
 *  squeeze 根因〔gardenia/rosa 同值直搬〕） */
const HIB_FLOWER_V_TO_S = 1 / 2.95;

/** 叶卡各向同性比（列卡 t 单位→s 单位物理折算）：1/0.85（对列卡家族冻结比——viburnum 同语言沿用） */
const HIB_CARD_ASP = 1 / 0.85;

/** 树高锚（风动摆幅归一 / 冠基带参考）：**2.6m 本地单源**（任务书裁定 7 slot-0
 *  锚〔8 槽 ⊆ [2.4,4.0]m + M14 主机位 2.6×5.4〕；profile 未落地——合并对账项③：
 *  heightDomain 域中值落地后对账；3c 实测偏差 >2% 归校准轮同步回调） */
const HIB_TREE_HEIGHT = 2.6;

// ── 色锚十值（**单源 = hibiscusShapeProfile HIBISCUS_PRESET_COLOR_ANCHORS**——
//    合并对账项② 已收口：谱四端点 + 瓣基洋红 flowerEye + 蕊柱 column + 叶绿 +
//    冠色 crownBlossom + 枝干两色〔twig/oldStem = 槽 profile contract 单源再导出〕；
//    本文件 re-export 保测试导入面；GLSL 绝对赋值 / 构造色 / 3a swatch / 3c 冠色行
//    全部经该表）────────────────
export { HIBISCUS_PRESET_COLOR_ANCHORS };

/** 花白端 #f5f2ec（flowerWhite——谱白端） */
export const HIBISCUS_FLOWER_WHITE_COLOR = HIBISCUS_PRESET_COLOR_ANCHORS.flowerWhite;
/** 花淡粉红端 #f0c4cd（flowerPink——谱淡粉红端） */
export const HIBISCUS_FLOWER_PINK_COLOR = HIBISCUS_PRESET_COLOR_ANCHORS.flowerPink;
/** 花淡紫端 #c9b7dd（flowerLilac——谱淡紫端 + default 主读向） */
export const HIBISCUS_FLOWER_LILAC_COLOR = HIBISCUS_PRESET_COLOR_ANCHORS.flowerLilac;
/** 花紫红端 #ab5f92（flowerRose——谱紫红深端） */
export const HIBISCUS_FLOWER_ROSE_COLOR = HIBISCUS_PRESET_COLOR_ANCHORS.flowerRose;
/** 瓣内面基部洋红 #b0326a（flowerEye——f. amplissimus 锚径向双色深端） */
export const HIBISCUS_PETAL_BASE_COLOR = HIBISCUS_PRESET_COLOR_ANCHORS.flowerEye;
/** 蕊柱乳黄 #ead9a6（column——蕊域柱色） */
export const HIBISCUS_COLUMN_COLOR = HIBISCUS_PRESET_COLOR_ANCHORS.column;
/** 叶卡基色：盛夏浓绿 #3a6344（leaf——default/foliage 两卡同源） */
export const HIBISCUS_LEAF_CARD_COLOR = HIBISCUS_PRESET_COLOR_ANCHORS.leaf;
/** 嫩枝灰黄绿 #9b9a6c（twig——枝龄门控嫩端 + 着轴带细位；槽 profile contract 单源） */
export const HIBISCUS_TWIG_COLOR = HIBISCUS_PRESET_COLOR_ANCHORS.twig;
/** 老枝灰褐 #83756a（oldStem——枝龄门控老端 + bark 基色记账位；槽 profile contract 单源） */
export const HIBISCUS_OLD_STEM_COLOR = HIBISCUS_PRESET_COLOR_ANCHORS.oldStem;

/** canopy 工厂 preset 参合法值（default/foliage = 结构级双卡分源〔3a HIBISCUS_CARD_PRESETS〕——本类型 = 材质侧路由面） */
export type HibiscusMaterialPresetId = 'default' | 'foliage';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const flowerWhiteLinear = new THREE.Color(HIBISCUS_FLOWER_WHITE_COLOR);
const flowerPinkLinear = new THREE.Color(HIBISCUS_FLOWER_PINK_COLOR);
const flowerLilacLinear = new THREE.Color(HIBISCUS_FLOWER_LILAC_COLOR);
const flowerRoseLinear = new THREE.Color(HIBISCUS_FLOWER_ROSE_COLOR);
const petalBaseLinear = new THREE.Color(HIBISCUS_PETAL_BASE_COLOR);
const columnLinear = new THREE.Color(HIBISCUS_COLUMN_COLOR);
const leafLinear = new THREE.Color(HIBISCUS_LEAF_CARD_COLOR);
const twigLinear = new THREE.Color(HIBISCUS_TWIG_COLOR);
const oldStemLinear = new THREE.Color(HIBISCUS_OLD_STEM_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/bark 共用：同公式同相位同常数——皮叶同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆中大灌木档（aSeed 个体相位——2.4–4m 丛高中杠杆）+ 卡级
 * 快颤两档**卡种域路由**（uv.y 阈值 3.0——冻结 v 契约消费）：花卡高频低幅快颤
 * （纸质轻瓣——yedoensis 花卡先例语义 + aBend 契约实值）/ 叶卡中频中幅（菱形
 * 薄叶硬枝——euonymus tier 语义）。公式方法沿先例验收配方；数值记档：hash
 * 常数 113.917/91.713（与先例相位流去相关）+ 树高锚 **2.6m 本地单源**
 * （×0.38462——任务书裁定 7 slot-0 锚；合并对账项③；摆幅 0.024 / 频率 1.31
 * 为绝对物理量不随锚联动）。
 */
const HIB_WIND = /* glsl */ `
// hibiscus wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float hibWindPhase = fract(sin(aSeed * 113.917 + 6.3) * 43758.5453);
float hibWindH = clamp(position.y * ${fmt(1 / HIB_TREE_HEIGHT)}, 0.0, 1.0); // /2.6m 本地单源锚（任务书裁定 7 slot-0 锚——profile 未落地合并对账项③；3c 实测偏差 >2% 归校准轮）
float hibSway = hibWindH * hibWindH * 0.024 * sin(uTime * 1.31 + hibWindPhase * 6.28318 + hibWindH * 1.4); // 摆幅 0.024 中大灌木档（2.4–4m 中杠杆——小体量 0.020 < 0.024 < 大体量 0.030）/ 频率 1.31（绝对物理量不随锚联动）
// 卡级快颤两档（卡种域路由 uv.y 阈值 3.0——冻结 v 契约消费；皮组 v≥6 落花卡档但 aBend ≡ 0 恒静）：花卡高频低幅快颤（纸质轻瓣 17–25 rad/s × ≤3.0mm——yedoensis 花卡先例 + aBend 契约实值）/ 叶卡中频中幅（菱形薄叶硬枝 12–17 rad/s × ≤4.6mm——euonymus tier 语义）
float hibIsFlower = step(3.0, uv.y);
float hibFlutterPhase = fract(sin((aSeed + aLeafRand) * 91.713 + 7.7) * 43758.5453);
float hibFlutterAmp = mix(0.0046, 0.0030, hibIsFlower); // 中频中幅 ≤4.6mm（叶卡）/ 高频低幅 ≤3.0mm（纸质轻瓣花卡）
float hibFlutterW = mix(12.0 + 5.0 * hibFlutterPhase, 17.0 + 8.0 * hibFlutterPhase, hibIsFlower); // 12–17 / 17–25 rad/s 两档
float hibFlutter = aBend * hibFlutterAmp * sin(uTime * hibFlutterW + hibFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (hibSway + hibFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(hibSway) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * hibFlutter * 0.9; // 卡面沿法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/bark 共用同一常量——皮组 aLeafRand/aBend 恒 0 契约） */
const HIB_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 互生单叶列卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────────

/**
 * 木槿互生单叶列卡覆盖率·High 全形（叶卡 uv：**u = 卡内横向空间坐标 [0,1]（s =
 * u − 0.5 卡心居中——族级契约〔014.1 修复轮〕，非周期叶图案禁相位契约/零世界
 * 投影）** / v∈[0, 2.97] 原始坐标平移不变〔互生节列周期场——卡内任意 v 基位
 * 统计等价〕；逐卡 hash 源 = **aLeafRand**〔uv.u 空间坐标不承载逐卡常数〕）：
 * 互生节列（奇偶交替单侧选边——对列卡 ±s 镜像的互生改写）+ 着轴带 + 菱形至
 * 三角状卵形包络（峰中上部 + 楔形基 + 钝先端）+ **中上部两缺刻中档三裂** +
 * **不整齐齿缺缘载波（族内第三档齿语——逐齿幅值变奏）**。**零 facVnoise 引用
 * 是深度材质不挂噪声库的前提（引入即深度编译暴雷——保护性约束）**；返回近似
 * 符号距离的覆盖率坡（edge/0.026——大卡 AA 口径，列卡坡宽随卡尺度〔viburnum
 * 0.09–0.16 卡 0.028〕同档）。out 参四通道无条件覆写（X4000 口径——深度调用
 * 以哑元接收）。
 */
const HIB_LEAF_SDF = /* glsl */ `
float hibLeafAlpha(vec2 hibUv, float hibR, out float hibLw, out float hibLv, out float hibLh, out float hibAx) {
  hibLw = 0.0; hibLv = 0.5; hibLh = 0.0; hibAx = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float hibS = hibUv.x - 0.5; // 卡内横向空间坐标（族级契约——u [0,1] 卡心居中）
  float hibT = hibUv.y; // 原始域坐标 [0,2.97]（平移不变场——卡内任意 v 基位统计等价）
  // 互生节列（对列卡 π 步进 → 单侧互生序列——裁定 3；nandina 互生螺旋相位复用）：节距 0.30–0.38（互生单叶密一档 vs viburnum 对距 0.44–0.54）+ 基位相位平移
  float hibSig = 0.30 + 0.08 * fract(hibR * 9.1 + 0.27);
  float hibT0 = fract(hibR * 5.13) * hibSig;
  float hibK = floor((hibT - hibT0) / hibSig + 0.5);
  float hibTk = hibK * hibSig + hibT0; // 最近互生节位
  float hibH = fract(sin(hibK * 297.3 + 23.1 + hibR * 9.1) * 43758.5453); // 逐节 hash（aLeafRand 通道——逐叶变奏源）
  float hibPresent = step(0.04, fract(hibH * 7.1)); // 96% 节位有叶（缺席 = 节间裁穿——簇内孔隙）
  float hibSide = step(0.5, fract(hibK * 0.5 + 0.25)) * 2.0 - 1.0; // 互生选边（节位奇偶严格交替——单侧互生科征）
  float hibMatch = step(0.0, hibS * hibSide); // 片元侧与叶侧一致（轴向 0 两可——着轴带覆盖）
  float hibLeafIn = hibPresent * hibMatch;
  // 着轴带（短枝 + 叶柄带——通贯卡窗连续细带）
  float hibAxW = 0.018 + 0.007 * fract(hibR * 7.17);
  float hibAxE = hibAxW - abs(hibS);
  hibAx = step(0.0, hibAxE); // 着轴罩（色层嫩枝灰黄绿细位消费）
  // 叶帧（|s| 镜像折算 + 仰角 lean——viburnum 列卡同型）
  float hibLean = 0.45 + 0.38 * fract(hibH * 3.17); // 叶仰角 0.45–0.83 rad（约 26–48°）
  float hibLL = 0.40 + 0.10 * fract(hibH * 5.31); // 叶长 0.40–0.50 s 单位（大叶档）
  float hibAsp = 1.45 + 0.55 * fract(hibH * 4.71); // 长宽比 1.45–2.00（菱形至三角状卵形——真叶 3–10 × 2–4cm ≈ 1.5–2.5 主带下段）
  float hibHw = hibLL / (2.0 * hibAsp); // 半宽极值
  vec2 hibDt = vec2(abs(hibS), (hibT - hibTk) * ${fmt(HIB_CARD_ASP)}); // 节位相对量（|s| 折算进叶帧；t ×ASP 物理各向同性）
  vec2 hibAa = vec2(cos(hibLean), sin(hibLean)); // 叶轴
  float hibXp = dot(hibDt, hibAa); // 沿叶轴（0 节位 → L 叶尖）
  float hibYp = abs(dot(hibDt, vec2(-hibAa.y, hibAa.x))); // 横叶轴
  float hibV = clamp(hibXp / hibLL, 0.001, 0.999); // 叶内纵向 0 基 → 1 尖
  // 菱形至三角状卵形包络：峰位指数 1.24–1.42 → 峰 v ≈ 0.57–0.61 中上部（三角状卵形读向）+ 楔形基 0.74–0.62 + 钝先端 0.60–0.70（「先端钝」——euonymus 0.62 钝圆带邻位）
  float hibPw = mix(1.24, 1.42, fract(hibH * 6.13));
  float hibEnvSin = sin(3.14159 * pow(hibV, hibPw));
  float hibEnv = hibHw * pow(hibEnvSin, mix(mix(0.74, 0.62, fract(hibH * 8.31)), mix(0.60, 0.70, fract(hibH * 7.39)), smoothstep(0.30, 0.94, hibV)));
  // 中上部两缺刻中档三裂（「中部以上常 3 裂，裂深浅不一至不裂」FRPS 直句）：缺刻带 v ≈ 0.63 中心（cos 窗 pow1.6 V 型）× 裂深 0.05–0.34 逐叶变奏——两凸（侧裂片峰位 bulge + 中裂片钝先端段）夹一谷的 3 裂剪影；深端 0.34 = 中档非深裂
  float hibLobD = mix(0.05, 0.34, fract(hibH * 9.13));
  float hibLobBand = pow(0.5 + 0.5 * cos((hibV - 0.63) * 20.94), 1.6); // 缺刻带（两侧对称同刻 = 两缺刻）
  float hibEnv2 = hibEnv * (1.0 - hibLobD * hibLobBand);
  // 不整齐齿缺缘载波（族内第三档齿语：弱于 euonymus 钝齿密列 0.18×半宽、异于 viburnum 浅波状均一波——「不整齐」= 逐齿幅值变奏缺刻位）：载波 42.73 ≈ 2π·6.8（6.8 齿/侧——频率不与族先例撞号）pow2.0 钝圆齿缺 + 峰幅 ≤0.10×半宽 + 逐齿 hash 幅值 0.35–1.0（弱齿/缺齿 = 齿缺读向）+ 齿布近全缘端部渐隐（楔形基近全缘）
  float hibTph = fract(hibH * 2.13);
  float hibTth = pow(0.5 + 0.5 * cos(hibV * 42.73 - hibTph * 6.28318), 2.0);
  float hibTGate = smoothstep(0.12, 0.24, hibV) * (1.0 - smoothstep(0.86, 0.94, hibV)); // 齿布近全缘（基端楔形近全缘渐隐 + 先端渐隐）
  float hibTj = floor(hibV * 6.8 - hibTph); // 逐齿索引
  float hibTH = fract(sin((hibK * 7.0 + hibTj) * 127.3 + hibH * 9.1) * 43758.5453); // 逐齿 hash（不整齐变奏源）
  float hibSerr = (hibTth - 0.5) * hibHw * 0.20 * hibTGate * (0.35 + 0.65 * hibTH); // 峰幅 ≤0.10×半宽 × 逐齿幅值变奏
  float hibEdge = mix(-1.0, hibEnv2 + hibSerr - hibYp, hibLeafIn);
  hibLw = mix(0.0, clamp(hibYp / max(hibHw, 0.0001), 0.0, 1.5), hibLeafIn); // 横向归一（0 中脉 → 1 叶缘——缘带/掌状脉色层消费）
  hibLv = mix(0.5, hibV, hibLeafIn); // 叶内纵向（掌状脉色层消费）
  hibLh = mix(0.0, hibH, hibLeafIn); // 逐叶 hash（变奏色层消费）
  return clamp(max(hibAxE, hibEdge) / 0.026 + 0.5, 0.0, 1.0); // alpha = 着轴带 ∪ 叶（坡宽 0.026——列卡大卡 AA，档间 AA 边一致）
}
`;

/**
 * Mid 档覆盖率（SDF 单一来源第二变体——**去齿版**：齿缺亚像素非身份承重中距
 * 即去〔族判例〕；菱形包络 + 两缺刻三裂保留 = 中距身份「菱形 3 裂剪影」——
 * 去细节不改形）。与 High 同函数名同签名，深度材质按档取用。零 facVnoise
 * （深度同源前提）。
 */
const HIB_LEAF_SDF_MID = /* glsl */ `
float hibLeafAlpha(vec2 hibUv, float hibR, out float hibLw, out float hibLv, out float hibLh, out float hibAx) {
  hibLw = 0.0; hibLv = 0.5; hibLh = 0.0; hibAx = 0.0;
  float hibS = hibUv.x - 0.5;
  float hibT = hibUv.y;
  float hibSig = 0.30 + 0.08 * fract(hibR * 9.1 + 0.27); // （与 High 逐字同源）
  float hibT0 = fract(hibR * 5.13) * hibSig;
  float hibK = floor((hibT - hibT0) / hibSig + 0.5);
  float hibTk = hibK * hibSig + hibT0;
  float hibH = fract(sin(hibK * 297.3 + 23.1 + hibR * 9.1) * 43758.5453);
  float hibPresent = step(0.04, fract(hibH * 7.1));
  float hibSide = step(0.5, fract(hibK * 0.5 + 0.25)) * 2.0 - 1.0;
  float hibMatch = step(0.0, hibS * hibSide);
  float hibLeafIn = hibPresent * hibMatch;
  float hibAxW = 0.018 + 0.007 * fract(hibR * 7.17);
  float hibAxE = hibAxW - abs(hibS);
  hibAx = step(0.0, hibAxE);
  float hibLean = 0.45 + 0.38 * fract(hibH * 3.17);
  float hibLL = 0.40 + 0.10 * fract(hibH * 5.31);
  float hibAsp = 1.45 + 0.55 * fract(hibH * 4.71);
  float hibHw = hibLL / (2.0 * hibAsp);
  vec2 hibDt = vec2(abs(hibS), (hibT - hibTk) * ${fmt(HIB_CARD_ASP)});
  vec2 hibAa = vec2(cos(hibLean), sin(hibLean));
  float hibXp = dot(hibDt, hibAa);
  float hibYp = abs(dot(hibDt, vec2(-hibAa.y, hibAa.x)));
  float hibV = clamp(hibXp / hibLL, 0.001, 0.999);
  float hibPw = mix(1.24, 1.42, fract(hibH * 6.13));
  float hibEnvSin = sin(3.14159 * pow(hibV, hibPw));
  float hibEnv = hibHw * pow(hibEnvSin, mix(mix(0.74, 0.62, fract(hibH * 8.31)), mix(0.60, 0.70, fract(hibH * 7.39)), smoothstep(0.30, 0.94, hibV)));
  float hibLobD = mix(0.05, 0.34, fract(hibH * 9.13)); // 缺刻三裂保留（中距身份——菱形 3 裂剪影）
  float hibLobBand = pow(0.5 + 0.5 * cos((hibV - 0.63) * 20.94), 1.6);
  float hibEnv2 = hibEnv * (1.0 - hibLobD * hibLobBand);
  float hibEdge = mix(-1.0, hibEnv2 - hibYp, hibLeafIn); // 去齿载波（亚像素非身份承重）
  hibLw = mix(0.0, clamp(hibYp / max(hibHw, 0.0001), 0.0, 1.5), hibLeafIn);
  hibLv = mix(0.5, hibV, hibLeafIn);
  hibLh = mix(0.0, hibH, hibLeafIn);
  return clamp(max(hibAxE, hibEdge) / 0.026 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

/**
 * Low 档覆盖率（SDF 单一来源第三变体——**包络版**：远距「3 裂结构不可辨」Spec
 * §7 牺牲顺序——去缺刻/齿载波两级细化，菱形轮廓剪影保留；节列/着轴带/包络与
 * High 逐字同源——去细节不改形；片元零噪声先天成立）。
 */
const HIB_LEAF_SDF_LOW = /* glsl */ `
float hibLeafAlpha(vec2 hibUv, float hibR, out float hibLw, out float hibLv, out float hibLh, out float hibAx) {
  hibLw = 0.0; hibLv = 0.5; hibLh = 0.0; hibAx = 0.0;
  float hibS = hibUv.x - 0.5;
  float hibT = hibUv.y;
  float hibSig = 0.30 + 0.08 * fract(hibR * 9.1 + 0.27); // （与 High 逐字同源）
  float hibT0 = fract(hibR * 5.13) * hibSig;
  float hibK = floor((hibT - hibT0) / hibSig + 0.5);
  float hibTk = hibK * hibSig + hibT0;
  float hibH = fract(sin(hibK * 297.3 + 23.1 + hibR * 9.1) * 43758.5453);
  float hibPresent = step(0.04, fract(hibH * 7.1));
  float hibSide = step(0.5, fract(hibK * 0.5 + 0.25)) * 2.0 - 1.0;
  float hibMatch = step(0.0, hibS * hibSide);
  float hibLeafIn = hibPresent * hibMatch;
  float hibAxW = 0.018 + 0.007 * fract(hibR * 7.17);
  float hibAxE = hibAxW - abs(hibS);
  hibAx = step(0.0, hibAxE);
  float hibLean = 0.45 + 0.38 * fract(hibH * 3.17);
  float hibLL = 0.40 + 0.10 * fract(hibH * 5.31);
  float hibAsp = 1.45 + 0.55 * fract(hibH * 4.71);
  float hibHw = hibLL / (2.0 * hibAsp);
  vec2 hibDt = vec2(abs(hibS), (hibT - hibTk) * ${fmt(HIB_CARD_ASP)});
  vec2 hibAa = vec2(cos(hibLean), sin(hibLean));
  float hibXp = dot(hibDt, hibAa);
  float hibYp = abs(dot(hibDt, vec2(-hibAa.y, hibAa.x)));
  float hibV = clamp(hibXp / hibLL, 0.001, 0.999);
  float hibPw = mix(1.24, 1.42, fract(hibH * 6.13));
  float hibEnvSin = sin(3.14159 * pow(hibV, hibPw));
  float hibEnv = hibHw * pow(hibEnvSin, mix(mix(0.74, 0.62, fract(hibH * 8.31)), mix(0.60, 0.70, fract(hibH * 7.39)), smoothstep(0.30, 0.94, hibV)));
  float hibEdge = mix(-1.0, hibEnv - hibYp, hibLeafIn); // 去缺刻/齿（远距菱形剪影；hibR 保留双参签名沿家族契约）
  hibLw = mix(0.0, clamp(hibYp / max(hibHw, 0.0001), 0.0, 1.5), hibLeafIn);
  hibLv = mix(0.5, hibV, hibLeafIn);
  hibLh = mix(0.0, hibH, hibLeafIn);
  return clamp(max(hibAxE, hibEdge) / 0.026 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

// ── 朵级腋生花卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────────

/**
 * 花卡结构核心（**T014.10R Step 3b-2：单朵卡心锚定**——gardenia Step 2 首例的
 * 观花族铺开，原「方案 A 平移不变位点阵」废止。Step 1 仲裁确证：花几何发射单朵
 * 近方卡〔ratio 0.9–1.1〕而位点阵从叶卡族「每卡多结构」语义冻结继承——ASP=1/0.85
 * 折算隐含 1 v ≈ 0.85 卡宽 vs 实测 1 v ≈ 0.34 卡宽错配 ~3.4× ⇒ 朵被纵向压扁成
 * 横带 + 每卡 ~3 位点 vs「1 卡 = 1 朵」设计叙事）：hibFSpread = 横向坐标重建保留
 * （s 仍为位心绝对坐标——表面/深度两材质同名同值）；**hibFSite = 朵位锚定卡 uv
 * 中心**——bx = s − s_c（卡内横向坐标；s_c = uv.x 卡心横向锚，几何侧 placement.w
 * 与重建轴逐位同向〔Step 3b-2 右手基修复〕⇒ 卡心处 s = s_c 精确）、by = (t −
 * 4.475)·ASP2（名义折算 1/2.95）、变奏 hash 源 = 散列预处理 fract(s_c·4093.7)
 * （s_c 为 |值| ~5 的 signed 实数——乘大系数散列后进族内 fract(hm·k) 链，乘法
 * 散列 CPU/GPU 逐位一致）、present 恒 1（**株级花人口归 3a 挂点路由**——卡级
 * 缺席语义废止：几何每卡一朵已保证，卡级缺席 = 空卡与「1 卡 = 1 朵」叙事冲突
 * ——Step 2 裁定记档）。**零 facVnoise**（inline ALU——深度同源红线）。v 采原始
 * 域坐标（v 域 [3.0,5.95] 数值不动——族冻结契约）。
 */const HIB_FLOWER_SITE = /* glsl */ `
// 横向坐标重建（方案 A 保留）：花卡 uv.u = 卡心横向锚 s_c（T014.10R Step 3b-2 语义升级——原逐卡相位废止；signed 实数，与 aLeafRand 同值双消费），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/花卡宽域中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——卡法线与 UP 非共线为几何侧卡姿态前提；几何 placement.w 与本轴逐位同向〔Step 3b-2 右手基〕；
// 归一分母单源 = HIBISCUS_FLOWER_CARD_W_MID）。表面/深度两材质同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float hibFSpread(vec3 hibFWPos, vec3 hibFWNrm) {
  return dot(hibFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), hibFWNrm))) / ${fmt(HIBISCUS_FLOWER_CARD_W_MID)};
}
// 朵位锚定（T014.10R Step 3b-2 单朵卡心锚定——平移不变位点阵折叠废止）：1 卡 = 1 朵（朵人 = 3a 挂点路由）⇒ 位心 = 卡 uv 中心；
// bx = s − s_c（卡内横向坐标）/ by = (t − 4.475)·ASP2（卡心纵向锚 + 名义折算 1/2.95）/ hash 源 = fract(s_c·4093.7) 散列预处理 / present 恒 1（株级花人口归 3a 挂点路由——卡级缺席语义废止）。
vec4 hibFSite(float hibFS, float hibFT, float hibFPh) {
  float hibFHm = fract(hibFPh * 4093.7); // 散列预处理（s_c signed 实数 → [0,1) 变奏 hash 源；乘法散列 CPU/GPU 逐位一致）
  return vec4(hibFS - hibFPh, (hibFT - ${fmt(HIB_FLOWER_V_CENTER)}) * ${fmt(HIB_FLOWER_V_TO_S)}, hibFHm, 1.0);
}
`;

/**
 * 花卡覆盖率（High 全形——**朵级钟形五瓣场直接驱动 alpha**）：alpha = 朵级瓣
 * 形场（位点阵单一来源 hibFSite）；**5 瓣场 cos5θ 复数幂 z→z²→z⁴→z⁵ 正确链**
 * （Re(z⁵)/|z|⁵——viburnum/micromalus 修正链；禁 pittosporum Re(z³) 缺陷式）
 * + 倒卵形瓣场（谷 0.48 瓣基收拢〔喇叭筒基〕+ pow0.60 瓣端宽圆平展〔喇叭口〕
 * ——「钟形喇叭花平展读向」+「花瓣倒卵形」）+ 朵半径 0.40–0.45（**族内最大
 * 花档真比例直绘**：2·Rb ≈ 0.85–0.90 卡宽）。色通道五路（cen 蕊柱 / stg 顶柱
 * 头 / rdl 朵内径向 / var 四端点谱位 / tint 纸质缘〔瓣谷微暗 + 缘亮带 + cos10θ
 * 微皱——**复用 cos5θ 谐波平方，零第二套复乘**〕）不影响 alpha 形状、只乘色。
 * out 参五通道无条件覆写（X4000 口径——深度调用以哑元接收）。零 facVnoise
 * （深度同源红线）。
 */
const HIB_FLOWER_ALPHA = /* glsl */ `
float hibFlowerAlpha(vec2 hibFUv, float hibFS, float hibFRand, out float hibFCen, out float hibFStg, out float hibFRdl, out float hibFVar, out float hibFTint) {
  hibFCen = 0.0; hibFStg = 0.0; hibFRdl = 0.5; hibFVar = 0.5; hibFTint = 1.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float hibFT = hibFUv.y; // 原始域坐标（平移不变场——卡内任意 v 窗口统计等价）
  float hibFPh = hibFUv.x; // 逐卡相位（几何冻结契约——花木族花卡契约）
  vec4 hibFSi = hibFSite(hibFS, hibFT, hibFPh);
  vec2 hibFBp = vec2(hibFSi.x, hibFSi.y); // 朵内坐标（各向同性折算）
  float hibFD = length(hibFBp); // 距点心
  float hibFRb = 0.40 + 0.05 * fract(hibFSi.z * 6.31); // 朵半径 0.40–0.45（族内最大花档真比例直绘——2·Rb ≈ 0.85–0.90 卡宽，物理花径 ⊂ 5–8cm 带中段）
  // 朵级钟形五瓣场（免 atan 复数幂 z→z²→z⁴→z⁵ 正确链——Re(z⁵)/|z|⁵ = cos5θ；viburnum/micromalus 修正链，禁 Re(z³) 缺陷式）
  float hibFRot = fract(hibFSi.z * 7.91) * 6.28318; // 逐朵旋转（与存在 hash 去相关）
  float hibFCR = cos(hibFRot);
  float hibFSR = sin(hibFRot);
  vec2 hibFZ = vec2(hibFBp.x * hibFCR + hibFBp.y * hibFSR, hibFBp.y * hibFCR - hibFBp.x * hibFSR); // 朵内旋转
  vec2 hibFZ2 = vec2(hibFZ.x * hibFZ.x - hibFZ.y * hibFZ.y, 2.0 * hibFZ.x * hibFZ.y); // z²
  vec2 hibFZ4 = vec2(hibFZ2.x * hibFZ2.x - hibFZ2.y * hibFZ2.y, 2.0 * hibFZ2.x * hibFZ2.y); // z⁴
  float hibFRe5 = hibFZ4.x * hibFZ.x - hibFZ4.y * hibFZ.y; // Re(z⁵)——正确链终点（非 z³）
  float hibFR2 = max(dot(hibFBp, hibFBp), 0.000001);
  float hibFC5 = hibFRe5 / (hibFR2 * hibFR2 * sqrt(hibFR2)); // cos5θ（五瓣角载波——朵心 0 除守卫）
  float hibFPet = 0.5 + 0.5 * hibFC5; // 五瓣波（峰 = 瓣心 / 谷 = 瓣间）
  float hibFRad = hibFRb * (0.48 + 0.52 * pow(hibFPet, 0.60)); // 倒卵形瓣场（谷 0.48 瓣基收拢〔喇叭筒基〕+ pow0.60 瓣端宽圆平展〔喇叭口〕——钟形喇叭花平展读向）
  // 中央蕊柱显著（prominent central column——「雄蕊多数合生成柱，短于花瓣」FRPS）：柱域 ≪ 瓣谷径 0.48Rb
  float hibFColR = hibFRb * (0.24 + 0.03 * fract(hibFSi.z * 9.13)); // 柱径 0.24–0.27 Rb（短于花瓣——显著但小于瓣展）
  hibFCen = (1.0 - smoothstep(hibFColR * 0.80, hibFColR, hibFD)) * hibFSi.w; // 蕊柱域（色层乳黄消费）
  hibFStg = (1.0 - smoothstep(hibFColR * 0.24, hibFColR * 0.40, hibFD)) * hibFSi.w; // 顶柱头位（柱心深红点——柱头 5 裂缩读；色层消费）
  hibFRdl = mix(0.5, clamp(hibFD / max(hibFRad, 0.0001), 0.0, 1.0), hibFSi.w); // 朵内径向 0→1（0 = 朵心 → 1 = 瓣缘——瓣基洋红径向双色消费；结构外 0.5 中性）
  // 花色谱四端点谱位（白/淡粉红/淡紫/紫红原种谱——卡级/朵级混合变奏：卡偏置 vLeafRand 同卡窗聚邻 + 朵 hash ±0.42）
  hibFVar = hibFSi.w * clamp(0.5 + (fract(hibFSi.z * 4.71) - 0.5) * 0.85 + (fract(hibFSi.z * 6.31) - 0.5) * 0.50, 0.0, 1.0);
  // 纸质瓣缘（paper-like）：瓣谷微暗 + 缘轻透亮带 + 微皱 cos10θ（每瓣 2 皱——8P²−8P+1 恒等式自 cos5θ 谐波，零第二套复乘）
  float hibFRip = 8.0 * hibFPet * hibFPet - 8.0 * hibFPet + 1.0; // cos10θ（P = (1+cos5θ)/2 → 8P²−8P+1 恒等——每瓣 2 皱微皱载波）
  float hibFMarg = smoothstep(0.78, 0.98, hibFRdl); // 瓣缘轻透亮带（薄纸缘透光读向——非肉质厚瓣）
  hibFTint = (mix(0.85, 1.0, pow(hibFPet, 0.55)) + 0.06 * hibFMarg + (hibFRip - 0.5) * 0.06 - 0.08 * step(hibFRad, hibFD)) * hibFSi.w + (1.0 - hibFSi.w); // 瓣谷 0.85 微暗 + 缘亮 +0.06 + 微皱 ±0.03 + 盘外留白深一档（结构外中性 1.0）
  float hibFDisc = mix(-1.0, hibFRad - hibFD, hibFSi.w);
  return clamp(hibFDisc / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（朵缘级——族花卡同档）
}
`;

/**
 * 花卡覆盖率（Mid/Low 简版）：alpha 核心 = **盘级**（Rb·0.90 缓坡圆——影 pass
 * 不吃瓣级账同判，瓣场/蕊柱随档去）；色通道降为盘级统计（var 谱位 + **盘级径向
 * 双色**〔d/盘径归一——洋红眼随档保留 = 盘级色征读向〕）。深度材质三档同体
 * 取用本版。
 */
const HIB_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float hibFlowerAlpha(vec2 hibFUv, float hibFS, float hibFRand, out float hibFCen, out float hibFStg, out float hibFRdl, out float hibFVar, out float hibFTint) {
  hibFCen = 0.0; hibFStg = 0.0; hibFRdl = 0.5; hibFVar = 0.5; hibFTint = 1.0;
  float hibFT = hibFUv.y;
  float hibFPh = hibFUv.x;
  vec4 hibFSi = hibFSite(hibFS, hibFT, hibFPh);
  vec2 hibFBp = vec2(hibFSi.x, hibFSi.y);
  float hibFD = length(hibFBp);
  float hibFRb = 0.40 + 0.05 * fract(hibFSi.z * 6.31);
  float hibFDiscR = hibFRb * 0.90;
  float hibFDisc = mix(-1.0, hibFDiscR - hibFD, hibFSi.w); // 盘级 alpha（瓣场随档去——影 texel ~16cm 下不可辨）
  // 盘级色通道（谱位 + 盘级径向双色——洋红眼中距色征读向保留；蕊柱/微皱近景子域随档去）
  hibFVar = hibFSi.w * clamp(0.5 + (fract(hibFSi.z * 4.71) - 0.5) * 0.85 + (fract(hibFSi.z * 6.31) - 0.5) * 0.50, 0.0, 1.0);
  hibFRdl = mix(0.5, clamp(hibFD / max(hibFDiscR, 0.0001), 0.0, 1.0), hibFSi.w);
  return clamp(hibFDisc / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 三路域路由 + 实心守卫（冠卡影深度材质）：**v < 3.0 互生单叶列卡
 * SDF 裁切（档内同步：High = 全形 / Mid = 去齿版 / Low = 包络版）/ v∈[3.0, 6.0)
 * 花卡 SIMPLE alpha / v ≥ 6.0 皮组实心**（域守卫 + aLeafRand ≡ 0 rand 守卫双
 * 保险——platanus 恒等 attribute 先例）。**不随 preset 分叉**（两卡共享深度链
 * ——foliage 几何下花域分支 = 无害死码，Runtime 跨卡共享一份，koe「深度色无关」
 * 先例同款）。单返回形态 + 声明处初始化（T021.8 X4000 修复口径——初值 1.0 =
 * 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。
 */
const HIB_DEPTH_ALPHA = /* glsl */ `
float hibDepthAlpha(vec2 hibUv, float hibRand) {
  float hibD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；v ≥ 6.0 皮组域 → 守卫方向实心）
  if (hibUv.y < 3.0) {
    float hibDLw = 0.0; float hibDLv = 0.5; float hibDLh = 0.0; float hibDAx = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    hibD = mix(1.0, hibLeafAlpha(vec2(hibUv.x, hibUv.y), hibRand, hibDLw, hibDLv, hibDLh, hibDAx), step(0.0001, hibRand)); // 叶卡裁切（皮组 rand≡0 双守卫；rand 兼逐卡 hash 源——与表面 vLeafRand 同源）
  } else if (hibUv.y < 6.0) {
    float hibDCen = 0.0; float hibDStg = 0.0; float hibDRdl = 0.5; float hibDVar = 0.5; float hibDTint = 1.0; // 哑元 out 参（色通道哑元——影 pass 不吃瓣级账）
    hibD = mix(1.0, hibFlowerAlpha(vec2(hibUv.x, hibUv.y), hibFSpread(vTreePos, vCardNrm), hibRand, hibDCen, hibDStg, hibDRdl, hibDVar, hibDTint), step(0.0001, abs(hibRand))); // 花卡裁切（SIMPLE 三档同体；T014.10R Step 3b-2：花卡 rand = 卡心横向锚 s_c 为 signed 实数——abs 判零保持皮组 ≡0 双守卫语义，负锚卡不误判实心）
  }
  return hibD;
}
`;

// ── 叶域体（default/foliage 两卡共享骨架——SDF 结构同源，叶色两卡同源冻结）────────

/** 叶卡头（<map_fragment> 后注入；u = 卡内横向空间坐标 / v 原始域——冻结 uv 契约消费；两卡同源） */
const HIB_LEAF_HEAD = /* glsl */ `
// hibiscus:leaf —— 互生单叶列卡 SDF 裁切 + 盛夏浓绿基色 + 着轴带嫩枝细位（叶卡域 u 卡内横向坐标 + v 原始域平移不变——冻结 uv 契约消费；逐卡 hash 源 = vLeafRand；两卡同源）
float hibLw; float hibLv; float hibLh; float hibAx;
float hibAlpha = hibLeafAlpha(vUv, vLeafRand, hibLw, hibLv, hibLh, hibAx);
diffuseColor.a = hibAlpha;
hibCardAlpha = hibAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${v3(leafLinear)}; // 盛夏浓绿基（绝对赋值——default/foliage 两卡同源）
`;

/** 着轴带嫩枝灰黄绿细位（两卡共享——短枝/叶柄带的星状毛嫩枝读向弱档罩） */
const HIB_LEAF_AXIS = /* glsl */ `
diffuseColor.rgb = mix(diffuseColor.rgb, ${v3(twigLinear)} * vec3(1.01, 1.00, 0.94), hibAx * 0.35); // 着轴带灰黄绿细位（「嫩枝密被黄色星状绒毛」读向——弱档罩）
`;

/** 逐叶变奏（SDF 逐节 hash：色相两端冷绿↔暖黄绿 ≤10% + 明度 ±7%——盛夏浓绿一致性弱摆幅） */
const HIB_LEAF_VAR = /* glsl */ `
float hibHueT = 0.5 + (fract(hibLh * 6.517 + 0.33) - 0.5);
vec3 hibHue = mix(vec3(0.95, 1.00, 1.05), vec3(1.06, 1.04, 0.90), hibHueT);
float hibLuma = 0.92 + 0.14 * fract(hibLh * 4.317 + 0.41);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.42m ≈
 *  丛幅 1/5–1/6〔2.6m 档中大体量缩频〕；采样偏移与先例去相关） */
const HIB_LEAF_CLUMP = /* glsl */ `
hibClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.68, vTreePos.y - vTreePos.z * 0.61) * 2.4 + vec2(43.7, 57.1));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 0.35m 工程占位锚——vase
 *  直立开张型下部渐裸〔vs 密生地板贴地〕；2.6m 锚等比；3c 实测同步轮回调位） */
const HIB_LEAF_SHADE = /* glsl */ `
float hibShade = clamp((vTreePos.y - 0.35) / 1.30, 0.0, 1.0); // 丛冠基 ≈0.35m 工程占位（直立开张 vase 下部渐裸段——2.6m 档 0.13 挂高比）；带宽 1.30 ≈ 丛高主体带；3c 未出实测占位保留，同步轮回调位见模块头
`;

/** High 专属：掌状脉色层（锦葵科菱形裂叶的掌状脉读向——中脉带 + 基出侧脉两条
 *  斜伸向侧裂片；vs 族先例羽状侧脉差分记档）。纯 ALU。 */
const HIB_LEAF_VEIN = /* glsl */ `
float hibVMid = 1.0 - smoothstep(0.012, 0.052, hibLw); // 中脉带（lw 归一域——平顶加宽）
float hibVLatLane = hibLw - min(1.9 * hibLv, 1.2); // 基出侧脉斜带（自叶基向侧裂片外斜——掌状三脉读向）
float hibVLat = (1.0 - smoothstep(0.030, 0.100, abs(hibVLatLane))) * smoothstep(0.05, 0.12, hibLv) * (1.0 - smoothstep(0.50, 0.66, hibLv)); // 侧脉两条（渐隐不达缘——弱表达）
`;

/** High 专属：合成（叶团乘子 + 掌状脉调制——弱表达 0.30/0.20） */
const HIB_LEAF_MUL_HIGH = /* glsl */ `
vec3 hibMul = hibHue * hibLuma * (0.80 + 0.20 * hibShade) * (0.94 + 0.12 * hibClumpR); // shade 地板 0.80（沿先例宏距暗叶可读性口径）
hibMul = mix(hibMul, hibMul * vec3(1.36, 1.22, 1.06), hibVMid * 0.30 + hibVLat * 0.20); // 中脉身份层 + 掌状侧脉弱层（淡绿亮读向）
diffuseColor.rgb *= hibMul;
`;

/** Mid/Low：合成（去叶团/脉——叶团乘子均值化消去，值噪声均值 0.5 精确保均；
 *  **无两面固有色 tint**——叶背 Unknown absence 锁） */
const HIB_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 hibMul = hibHue * hibLuma * (0.80 + 0.20 * hibShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= hibMul;
`;

// ── 花域体（default 卡专属段）────────────────────────────────────────────────────

/** 花域头（alpha 调用——方案 A 横向重建；High/Mid/Low 同体——档差在 hibFlowerAlpha 变体） */
const HIB_FLOWER_HEAD = /* glsl */ `
// hibiscus:flower —— 朵级腋生花卡 SDF 裁切（方案 A 横向重建 + 卡心锚定〔T014.10R Step 3b-2〕——v∈[3.0,5.95] 花卡域，冻结 v 契约消费；u = 卡心横向锚 s_c）
float hibFCen; float hibFStg; float hibFRdl; float hibFVar; float hibFTint;
float hibFAlpha = hibFlowerAlpha(vUv, hibFSpread(vTreePos, vCardNrm), vLeafRand, hibFCen, hibFStg, hibFRdl, hibFVar, hibFTint);
diffuseColor.a = hibFAlpha;
hibCardAlpha = hibFAlpha; // 跨 include 域变量（透光消费）
`;

/** 花域色合成（**四端点花色谱 × 瓣基洋红径向双层 → 纸质缘 tint → 蕊柱乳黄 →
 *  顶柱头深红**——三档同体；色锚常量 = HIBISCUS_PRESET_COLOR_ANCHORS 单源直进
 *  GLSL 绝对赋值） */
const HIB_FLOWER_COLOR = /* glsl */ `
// 花色谱四端点（白 #f4f2ee / 淡粉红 #f0cbd6 / 淡紫 #dccfe6 / 紫红 #bd6b93——原种谱三段 mix 链；朵谱位 = 卡级偏置 + 朵 hash 混合变奏）
vec3 hibFCol = mix(mix(${v3(flowerWhiteLinear)}, ${v3(flowerPinkLinear)}, smoothstep(0.08, 0.38, hibFVar)), mix(${v3(flowerLilacLinear)}, ${v3(flowerRoseLinear)}, smoothstep(0.58, 0.92, hibFVar)), smoothstep(0.38, 0.58, hibFVar));
// 瓣内面基部洋红径向双色（f. amplissimus 锚——瓣基深红紫 × 瓣面谱色径向两层：心深缘浅方向〔rdl 0.10 内满幅 → 0.48 外消隐〕；洋红眼跨色谱恒在——木槿属深红眼普遍读向单源不变奏）
hibFCol = mix(hibFCol, ${v3(petalBaseLinear)}, (1.0 - smoothstep(0.10, 0.48, hibFRdl)) * 0.88);
hibFCol *= vec3(hibFTint); // 纸质缘（瓣谷微暗 + 缘轻透亮带 + cos10θ 微皱——High；Mid/Low 恒 1.0 中性）
hibFCol = mix(hibFCol, ${v3(columnLinear)}, hibFCen * 0.72); // 蕊柱乳黄（prominent central column——显著中央柱色层）
hibFCol = mix(hibFCol, hibFCol * vec3(0.60, 0.22, 0.38), hibFStg * 0.85); // 顶柱头位（柱心深红点——柱头 5 裂缩读；弱表达档）
diffuseColor.rgb = hibFCol;
`;

/** 背光透射·default（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调
 *  映射管线）。花域 **0.19 纸质瓣透**（值域链：肉质厚瓣带 0.14–0.15 < 纸质瓣
 *  0.19 < 纸质叶 0.31–0.33——「纸质」瓣质同谱位上探）+ 暖白紫透光色；叶域
 *  **0.33 纸质叶带上沿**（革质厚叶带 0.205–0.22 < 薄革质 0.24 < 纸质 0.31 <
 *  木槿 0.33）+ 绿黄透光色。 */
const HIB_TRANSLUCENCY_DEFAULT = /* glsl */ `
// hibiscus:canopy —— 背光透射（v 域双分支）：花 0.19 纸质瓣透（暖白紫——薄纸瓣逆光）/ 叶 0.33 纸质叶带上沿（绿黄光晕）
#if NUM_DIR_LIGHTS > 0
  float hibBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float hibTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.717 + 0.37); // 逐卡透光强度变奏（叶域——main 顶层声明：跨 include 域可见）
  if (vUv.y >= 3.0) {
    outgoingLight += vec3(0.97, 0.90, 0.95) * directionalLights[0].color * pow(hibBackF, 3.0) * hibCardAlpha * 0.19; // 纸质瓣透（暖白紫——paper-like 逆光读向）
  } else {
    outgoingLight += vec3(0.52, 0.87, 0.36) * directionalLights[0].color * pow(hibBackF, 3.0) * hibTransVar * hibCardAlpha * 0.33;
  }
#endif
`;

/** foliage 版透射（叶域 only——花域分支不编译） */
const HIB_TRANSLUCENCY_FOLIAGE = /* glsl */ `
// hibiscus:canopy:foliage —— 背光透射（叶域 only——foliage 卡零花卡）
#if NUM_DIR_LIGHTS > 0
  float hibBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float hibTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.717 + 0.37);
  outgoingLight += vec3(0.52, 0.87, 0.36) * directionalLights[0].color * pow(hibBackF, 3.0) * hibTransVar * hibCardAlpha * 0.33;
#endif
`;


// ── 花域 alphatest fwidth 距离侵蚀补偿（T014.10R Step 3a→3b-2 观花族铺开——default canopy 专属）────

/**
 * alphatest_fragment 花域补偿替换块（A2C 分支域限定改写——gardenia
 * GARD_ALPHATEST_FLOWER_COMP 直搬）：three r0.186 原式 smoothstep(alphaTest,
 * alphaTest + fwidth(α), α) 的窗以 0.5 为下阈、随 fwidth 上展——小花（M8/2m
 * 花径 8–37px）时 2×2 quad 跨越整个 SDF 坡（坡宽 0.03 卡内单位 ≈ 0.4–1.1px）
 * ⇒ quad 级 w = fwidth(α) ≈ 1–2 ⇒ 瓣内平区 α=1 的输出覆盖率被压到 0.16–0.26
 * ——α_out 作为 MSAA 覆盖率 resolve 后花色被背景稀释 = 天空幽灵（红瓣 × 透空
 * = 淡粉幽灵——camellia 014.8 红轴证伪读向的机制面）。
 *
 * 补偿（**花域 vUv.y ≥ 3.0 域限定**——冻结 v 契约）：**对称窗 + 窗宽钳 1**
 * smoothstep(0.5−0.5·w', 0.5+0.5·w', α)，w' = min(w, 1.0)——① 平区 α=1 恒满
 * 覆盖（远距恢复）；② 边缘 α=0.5 恒窗中心 = 影 pass 硬阈中心；③ AA 带屏宽
 * ≤1px。叶域（vUv.y < 3.0）保持 r0.186 原式逐位。fwidth 在顶层均匀控制流求值
 * （域路由用 mix/step 非 if）；`#else` 硬阈分支 = 原版逐位。注入方式：
 * applyTreeFadeDither 之后的第三层 hook 包装（fade 注入锚 alphatest_fragment 行
 * append-only 先行保留，本层随后替换——顺序结构性）。**default 三档专属**
 * （foliage 花域分支不编译；bark 无 alphaTest；深度材质走 #else 硬阈零改动）。
 * 缓存键追加 +fat。**无 warm 层记档**（T014.10R Step 3b-2：红/粉/紫红主导
 * albedo 对天空蓝谱结构性免疫——白端短波吸收仅 rosa 白稀端铺开，本资产不铺）。
 */
const HIB_ALPHATEST_FLOWER_COMP = /* glsl */ `
#ifdef USE_ALPHATEST
  #ifdef ALPHA_TO_COVERAGE
    float hibFwRaw = fwidth(diffuseColor.a);
    float hibFwAA = min(hibFwRaw, 1.0); // 窗宽钳 1（AA 带屏宽 ≤1px 的物理上界——w>1 仅远距亚像素花）
    diffuseColor.a = mix(
      smoothstep(alphaTest, alphaTest + hibFwRaw, diffuseColor.a), // 叶域：r0.186 原式逐位（vUv.y < 3.0——叶卡 AA 零影响）
      smoothstep(alphaTest - 0.5 * hibFwAA, alphaTest + 0.5 * hibFwAA, diffuseColor.a), // 花域：对称窗（vUv.y ≥ 3.0——平区恒满覆盖 + 边缘恒半覆盖）
      step(3.0, vUv.y)); // 冻结 v 契约域路由（非 if——fwidth 顶层均匀控制流）
    if (diffuseColor.a == 0.0) discard;
  #else
    if (diffuseColor.a < alphaTest) discard;
  #endif
#endif
`;

/** 花域补偿缓存键后缀（T014.10R Step 3b-2——program 内容变化即键变） */
const HIB_ALPHATEST_COMP_KEY = '+fat';
// ── 枝干（组 0）配方主体（<map_fragment> 后注入）──────────────────────────────────

/** 枝干域：平滑低纹理微变 ±4%（High/Mid 共用——皮语言不立号第五例的工程处理：
 *  老枝 Unknown + 星状毛由色端与 roughness 承载不建独立纹理层；Low 保留面的唯一采样） */
const HIB_BARK_TONE = /* glsl */ `
float hibTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(67.7, 49.3)); // 平滑低纹理微变 ±4%（皮不立号第五例——零皮孔零横纹零剥落零纵裂）
`;

/** 枝龄 v 域门控（三档共用——euonymus 首例法第五消费者：**嫩枝灰黄绿 ↔ 老枝灰
 *  褐**——「嫩枝密被黄色星状绒毛」FRPS 直句黄绿端 ↔ Unknown 灰褐端〔第五式
 *  谱系：绿/绿红/褐/红灰之后的黄绿端〕；冻结编码：皮管 v∈[6,7)，v = 6.0 +
 *  ageNorm·0.97〔老 0 → 嫩 1〕——3a 枝龄映射契约；阈值 6.42/6.58 中带过渡同
 *  euonymus 法） */
const HIB_BARK_AGE = /* glsl */ `
float hibTwigG = smoothstep(6.42, 6.58, vUv.y); // 枝龄门控（v 域——v∈[6.0,6.5) 老枝灰褐 ↔ v∈[6.5,7.0) 嫩枝灰黄绿；3a 冻结编码 ageNorm）
`;

/** High：合成（枝龄色分置 + 平滑微变 + 基部弱暗化） */
const HIB_BARK_MUL = /* glsl */ `
vec3 hibBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, hibTwigG); // 枝龄色分置（GLSL 绝对赋色——v 域门控：老枝灰褐 ↔ 嫩枝灰黄绿；色锚单源）
hibBarkMul *= vec3(0.96 + 0.08 * hibTone); // 平滑低纹理微变 ±4%
hibBarkMul *= mix(vec3(1.0), vec3(0.92, 0.91, 0.90), (1.0 - smoothstep(0.15, 1.00, vTreePos.y)) * 0.35); // 基部弱暗化（多干近地 0.15–1.00m 带——2.6m 锚等比，低调弱档）
diffuseColor.rgb *= hibBarkMul;
`;

/** Mid：合成（枝龄分置 + 平滑微变——基部暗化随档去；中距身份 = 枝龄色分置） */
const HIB_BARK_MUL_MID = /* glsl */ `
vec3 hibBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, hibTwigG);
hibBarkMul *= vec3(0.96 + 0.08 * hibTone);
diffuseColor.rgb *= hibBarkMul;
`;

/** Low：合成（枝龄分置三档保留——远距剪影项「冠缘灰黄绿嫩枝 vs 灰褐老干」；色调均值化，零噪声采样） */
const HIB_BARK_MUL_LOW = /* glsl */ `
vec3 hibBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, hibTwigG); // 色调均值化（±4% 微变远距不可辨；枝龄分置 = 结构剪影项三档保留）
diffuseColor.rgb *= hibBarkMul;
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（互生单叶列卡 + 朵级腋生花卡双域 v 路由——**族内观花子域首例 + 朵级
 * 大花 5–8cm 族内最大花档**）。preset 双路由（冻结接口）：缺省/'default'/未知
 * id = default **盛花绿叶同放身份卡**（双域全配方：v∈[3.0,5.95] 花卡〔朵位点阵
 * + 钟形五瓣场 cos5θ 正确链 + 蕊柱乳黄 + 顶柱头 + 瓣基洋红径向双色 + 四端点
 * 花色谱 + 纸质缘〕+ v∈[0,2.97] 叶卡〔与 foliage 逐字同源——叶色两卡同源〕
 * ——朝开暮落盛花统计态，朵级开谢时相零承诺）；'foliage' = 无花绿叶态（叶域
 * only——花域分支不编译 = 材质键控兜底；花卡零人口由几何保证）。level 分档
 * （缺省 'high'）：Mid = 花域 SIMPLE（盘级 + 盘级径向双色——洋红眼中距色征）
 * + 叶 SDF 去齿版（缺刻三裂保留——中距身份 = 菱形 3 裂剪影）+ 去脉/叶团（透射
 * High/Mid 保留——逆光绿晕中距读向）；Low = 花域 SIMPLE + 叶 SDF 包络版（去
 * 缺刻——远距菱形剪影）+ 去透射，片元零噪声。风动三档两卡同源不动（档间/卡间
 * 风相位一致 = 身份一致；快颤两档经 uv.y 域 3.0 阈值卡种路由——花卡 aBend 契约
 * 实值快颤档）。
 * 底参：default 基色 HIBISCUS_FLOWER_LILAC_COLOR 淡紫（default 主读向——记账位，
 * GLSL 域内四端点谱绝对赋值）/ foliage HIBISCUS_LEAF_CARD_COLOR 浓绿 / m 0 /
 * r **0.66 纸质薄叶档**（「纸质」谱位——革质带 0.44–0.48 之上、族普通薄叶带
 * 0.62–0.72 中带；花域 0.68 纸质瓣亚光经 roughnessmap 注入域覆写）/ DoubleSide
 * （卡面双面可见——**两面固有色同值**：叶背 Unknown 不编造〔absence 锁〕）/
 * alphaTest 0.5 + alphaToCoverage（SDF 裁切）。构造色为记账位（GLSL 域内绝对
 * 赋值）。
 */
export function createHibiscusCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: HibiscusMaterialPresetId = preset === 'foliage' ? 'foliage' : 'default';
  const isDefault = presetId === 'default';
  const material = new THREE.MeshStandardMaterial({
    color: isDefault ? HIBISCUS_FLOWER_LILAC_COLOR : HIBISCUS_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = 本文件单源定档）
    metalness: 0,
    roughness: 0.66, // 纸质薄叶档（「纸质」谱位——族普通薄叶带中带；花域 0.68 经 roughnessmap 注入覆写）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime }; // 材质级（TimeUniformService 扫描面）
  const leafSdf = level === 'low' ? HIB_LEAF_SDF_LOW : level === 'mid' ? HIB_LEAF_SDF_MID : HIB_LEAF_SDF; // SDF 三变体（全形 / 去齿 / 包络）
  const flowerAlpha = level === 'high' ? HIB_FLOWER_ALPHA : HIB_FLOWER_ALPHA_SIMPLE; // 朵级五瓣场只在近景 High
  const leafBody = level === 'high'
    ? HIB_LEAF_HEAD + HIB_LEAF_AXIS + HIB_LEAF_VAR + HIB_LEAF_CLUMP + HIB_LEAF_SHADE + HIB_LEAF_VEIN + HIB_LEAF_MUL_HIGH
    : HIB_LEAF_HEAD + HIB_LEAF_AXIS + HIB_LEAF_VAR + HIB_LEAF_SHADE + HIB_LEAF_MUL_SIMPLE; // Mid/Low 同体（档差在 SDF / 透光注入）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl·roughness 消费——块外声明防作用域遮蔽）
  const domainVars = 'float hibCardAlpha = 1.0; float hibClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isDefault
    ? /* glsl */ `
// hibiscus:canopy —— 双域 v 路由（花卡域 v∈[3.0,5.95] + 叶卡域 v∈[0,2.97]——冻结 v 契约消费；盛花绿叶同放身份卡〔族内观花子域首例——朝开暮落统计态〕；花卡 u = 逐卡相位〔花木族契约〕+ 方案 A 横向重建 / 叶卡 u = 卡内空间坐标〔族级契约〕——两卡种 uv 契约分立）
${domainVars}if (vUv.y >= 3.0) {
${HIB_FLOWER_HEAD}${HIB_FLOWER_COLOR}
} else {
${leafBody}
}`
    : /* glsl */ `
// hibiscus:canopy:foliage —— 叶域 only（无花绿叶态——花卡零人口由几何保证，花域分支不编译 = 材质键控兜底；叶域 GLSL 与 default 逐字同源——叶色两卡同源冻结；u = 卡内横向坐标〔族级契约〕）
${domainVars}${leafBody}`;
  const roughness = isDefault
    ? (level === 'high'
      ? `if (vUv.y >= 3.0) {
  roughnessFactor = 0.68; // 纸质瓣亚光（paper-like——微糙于叶面：薄纸瓣面漫射读向）
} else {
  roughnessFactor = clamp(0.66 + (hibClumpR - 0.5) * 0.05, 0.05, 1.0); // 叶域：叶团糙度（两面同值——叶背 Unknown 无两面糙度差）
}`
      : `if (vUv.y >= 3.0) {
  roughnessFactor = 0.68; // 纸质瓣亚光（Mid/Low 花域）
} else {
  roughnessFactor = 0.66; // Mid/Low 叶域（叶团项随段去——纸质薄叶底）
}`)
    : (level === 'high'
      ? 'roughnessFactor = clamp(0.66 + (hibClumpR - 0.5) * 0.05, 0.05, 1.0); // 叶域：叶团糙度（foliage High）'
      : ''); // Mid/Low foliage：无域覆写项不注入（底参 0.66 即纸质薄叶档）
  const transl = isDefault ? HIB_TRANSLUCENCY_DEFAULT : HIB_TRANSLUCENCY_FOLIAGE;
  // 顶点/片元声明段预拼装（isDefault 分支——花域 varying/函数不进 foliage 程序：vCardNrm 零重建链）
  const vCardNrmDecl = isDefault ? 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n' : '';
  const vCardNrmAssign = isDefault ? 'vCardNrm = normal;\n' : '';
  const flowerFuncs = isDefault ? `${HIB_FLOWER_SITE}\n${flowerAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${HIB_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽/花卡横向重建消费面（风前 position——图案不随风游走）
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${HIB_WIND}
`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}${FACILITY_GLSL_NOISE}
${leafSdf}
${flowerFuncs}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
${body}`,
    );
    if (roughness !== '') {
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
${roughness}`,
      );
    }
    if (level !== 'low') { // Low 去透光（远距逆光透射不可辨）；High/Mid 注入
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${transl}
#include <opaque_fragment>`,
      );
    }
  };
  const presetKeySuffix = presetId === 'default' ? '' : `:${presetId}`;
  material.customProgramCacheKey = () => `hibiscus:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  if (isDefault) {
    // T014.10R Step 3b-2：花域 A2C fwidth 距离侵蚀补偿（第三层 hook——fade append-only
    // 先行保留 include 行，本层随后替换为 HIB_ALPHATEST_FLOWER_COMP；见该块头注的
    // 顺序论证与域限定。default 三档全注入〔Mid/Low 花域 SIMPLE 同 0.03 坡宽同侵蚀〕）
    const fadeHook = material.onBeforeCompile;
    const fadeKeyFn = material.customProgramCacheKey as () => string;
    const fadeBaseKey = fadeKeyFn.call(material); // hibiscus:canopy[:level]+dither
    material.onBeforeCompile = (shader, renderer) => {
      fadeHook.call(material, shader, renderer); // fade 注入先行（append-only——本层替换目标因此存在）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <alphatest_fragment>',
        HIB_ALPHATEST_FLOWER_COMP,
      );
    };
    material.customProgramCacheKey = () => `${fadeBaseKey}${HIB_ALPHATEST_COMP_KEY}`;
  }
  return material;
}

/**
 * 枝干材质（组 0）：**皮语言不立号第五例维持**（裁定 8——老枝干皮色谱 Unknown
 * + 多干灌木中距皮面可见度；「平滑低纹理 + 色分置」工程处理）。**枝龄 v 域
 * 门控色分置（euonymus 首例法第五消费者）**：v∈[6.0,6.5) 老枝灰褐 0x83756a
 * （Unknown 端工程档）↔ v∈[6.5,7.0) 嫩枝灰黄绿 0x9b9a6c（「嫩枝密被黄色星状
 * 绒毛」FRPS 直句黄绿读向端——**第五式谱系黄绿端**；色端 = ANCHORS.oldStem/
 * twig 单源；3a 枝龄映射 v = 6.0 + ageNorm·0.97）+ 平滑微变 ±4% + 基部弱暗化
 * （High 低调弱档——2.6m 锚等比带 0.15–1.00m）。**零皮孔/横纹/剥落/纵裂**
 * （全源零句 Unknown——absence 锁）；星状毛不建独立纹理层（嫩端毛面由色端 +
 * 底参 0.68 微糙承载——星状毛毛面端记档）；苔藓/地衣不做。level 分档（缺省
 * 'high'）：Mid 去基部暗化（枝龄分置保留——中距身份）；Low 色调均值化 + 枝龄
 * 分置保留（远距剪影项），零噪声采样。风动 = 整丛缓摆与卡同公式同相位（aBend
 * 恒 0 快颤层天然不作用）。**枝干不随 preset（两卡同渲枝干——几何级分源归
 * 3a，皮面跨卡恒等）**；无 roughness 注入（除底参外无光泽档主张——星状毛毛
 * 面由底参 0.68 承载）。
 * 底参：oldStem 老枝灰褐 #827a6e（记账位——GLSL 域内枝龄分置绝对赋色；本文件
 * 单源）/ m 0 / r 0.68 毛面微糙端（嫩枝密被星状毛——微糙于 Unknown 档 0.66）/
 * FrontSide（皮管闭合实体——无裁切无 alphaTest）。
 */
export function createHibiscusBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: HIBISCUS_OLD_STEM_COLOR, // 老枝灰褐（记账位——GLSL 枝龄分置绝对赋色；本文件单源）
    metalness: 0,
    roughness: 0.68, // 毛面微糙端（嫩枝密被黄色星状绒毛——微糙于 Unknown 档 0.66 记档）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 枝龄域 = 皮管 uv（u=环绕一周、v∈[6,7) 枝龄编码）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime };
  const barkBody = level === 'low'
    ? HIB_BARK_AGE + HIB_BARK_MUL_LOW // Low：零噪声采样（枝龄分置保留）
    : level === 'mid'
      ? HIB_BARK_TONE + HIB_BARK_AGE + HIB_BARK_MUL_MID
      : HIB_BARK_TONE + HIB_BARK_AGE + HIB_BARK_MUL;
  const body = `${barkBody}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${HIB_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${HIB_WIND}`,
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
${body}`,
    );
  };
  material.customProgramCacheKey = () => `hibiscus:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：hibDepthAlpha 三路域路由
 * （**v < 3.0 互生单叶列卡 SDF〔档内同步：High = 全形 / Mid = 去齿版 / Low =
 * 包络版〕/ v∈[3.0, 6.0) 花卡 SIMPLE alpha / v ≥ 6.0 皮组实心**——域 + rand
 * 双守卫）+ alphaTest 0.5。**深度片元不挂噪声库**——SDF 字符串零 facVnoise
 * 引入（inline sin-hash ALU；引入即深度编译暴雷——保护性约束）。花域横向坐标
 * 重建与表面同式同名（vTreePos = position〔depth 无风动〕/ vCardNrm = 原始
 * normal——Color/Depth 裁切语义一致）。皮组守卫：rand ≡ 0 → step(0.0001) mix
 * 实心 + v≥6.0 域守卫（platanus 恒等 attribute 实心守卫先例）。**不随 preset
 * 分叉**（两卡共享深度链——foliage 几何下花域分支 = 无害死码；Runtime 跨卡
 * 共享一份，koe「深度色无关」先例同款）。风动位移不进 depth pass（静态影取舍，
 * 沿先例）；影 pass 侧向由 shadowMap 按主材质 DoubleSide 覆写为双面（卡两面
 * 皆可投影）；alphaTest 由 shadowMap 按主材质 alphaToCoverage 覆写为 0.5
 * （与本值一致）。
 */
export function createHibiscusCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（双卡种 + 皮组域路由）
  const leafSdf = level === 'low' ? HIB_LEAF_SDF_LOW : level === 'mid' ? HIB_LEAF_SDF_MID : HIB_LEAF_SDF; // 档内与表面一致（全形 / 去齿 / 包络）
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aLeafRand;
varying float vLeafRand; // SDF 逐卡 hash 源 + 皮组实心守卫双职（与表面同名同值——SDF 单一来源前提）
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
${leafSdf}
${HIB_FLOWER_SITE}
${HIB_FLOWER_ALPHA_SIMPLE}
${HIB_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = hibDepthAlpha(vUv, vLeafRand); // 三路域路由：v<3.0 叶卡 SDF / v∈[3,6) 花卡 SIMPLE / v≥6.0 皮组实心（双守卫）`,
    );
  };
  material.customProgramCacheKey = () => `hibiscus:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（bark / canopy / canopyDepth 为 3a 侧声明的冻结件名——契约序 [枝干, 冠卡] 归 asset 入口 build） */
export interface HibiscusMaterialsBundle {
  bark: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildHibiscusMaterials(level, preset) → { bark; canopy; canopyDepth }`）。
 * (level, preset) 路由序沿家族先例 createXxx(level, preset) 形态收拢：canopy 随
 * preset 双路由（default/foliage——default = 盛花双域全配方 / foliage = 叶域
 * only 键控兜底；叶 SDF 与叶色跨 preset 恒同）；bark 无 preset 参（枝干不随卡
 * ——两卡同渲枝干，几何级分源归 3a）；canopyDepth 不随 preset 分叉（两卡共享
 * 深度链——foliage 几何下花域分支 = 无害死码）。每次调用三件全部 new（D17
 * 所有权随调用移交，禁止模块级共享对象——缓存 dispose 语义）；level 缺省
 * 'high'。
 */
export function buildHibiscusMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): HibiscusMaterialsBundle {
  return {
    bark: createHibiscusBarkMaterial(level),
    canopy: createHibiscusCanopyMaterial(level, preset),
    canopyDepth: createHibiscusCanopyDepthMaterial(level),
  };
}
