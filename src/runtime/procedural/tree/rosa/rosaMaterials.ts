/**
 * runtime/procedural/tree/rosa/rosaMaterials —— 月季花（*Rosa chinensis* Jacq.，
 * 蔷薇科 Rosaceae 蔷薇属，asset_shrub_rosa）奇数羽状复叶整叶卡 / 朵级半重瓣花卡 /
 * 枝干 / 冠卡影深度材质（T014.6 Step 3b，**灌木族第六成员材质实例·蔷薇科灌木首例**：
 * **半重瓣花卡族内首例半重瓣档**〔外轮 5 瓣 cos5θ + 内轮 5 瓣错 π/5 相位径向缩
 * 0.55–0.65 + 蕊心残存——双轮 10 瓣读向〕+ **复叶整叶卡族内第二例**〔奇数羽状
 * 3–5 稀 7 小叶对生槽位 + 顶生小叶——nandina 三回级联的一回粗档简化〕+ **锐锯齿
 * 载波族内最强锐齿档**〔均一 sharp serrate——强于木槿不整齐齿缺一档〕+ **枝龄
 * v 域门控皮第六式·三段谱首例**〔嫩红紫→绿→褐上两段点三区间——红紫嫩端族内
 * 首例〕）。
 *
 * 职责：复制 hibiscus（主参照——观花子域首例：朵级真比例花卡 + 四端点色谱 +
 * 双卡 default 盛花/foliage 无花路由 + 快颤两档域路由 + 全套 onBeforeCompile 纪律）/
 * nandina（复叶整叶卡先例——1 卡 1 复叶 + v/2.97 归一窗口 + u 卡内横向空间坐标
 * 族规范 + 对生槽位 |s| 折叠）/ persica（重瓣近邻——内轮层语言参照：**本种 = 半重瓣
 * 双轮离生，非 persica 重瓣满填**）/ mume（朵位点阵复制源）先例已验收的配方方法
 * （onBeforeCompile 注入工厂全套纪律：replaceOnce 缺失即抛 / customProgramCacheKey
 * 必写且键唯一 / 原生 chunk 原句保留后追加 / <color_fragment> 绝不触碰），物种配方
 * 按月季自己的 Reference Spec 换装——Spec docs/research/rosa-reference.md **1.0**
 * （任务书锚点 1.0，开工前已校验一致〔任务书记 D38 终审通过零修正；Spec 文件
 * 「终审记录」行未同步更新——记档上报主代理，版本锚一致故未打回〕；生产一律以
 * 「消费摘要」区为准，花型谱/色谱/复叶/皮三段分置下钻 §5）。
 *
 * 【与几何侧（3a）的冻结接口（主代理简报冻结，不得偏离）】
 *   - 四工厂签名：createRosaCanopyMaterial(level, preset) / createRosaBarkMaterial
 *     (level) / createRosaCanopyDepthMaterial(level) => MeshStandardMaterial /
 *     MeshDepthMaterial + 单入口三件套 buildRosaMaterials(level, preset) →
 *     { bark; canopy; canopyDepth }；每次调用全部 new（D17）。
 *   - **preset 双卡路由（卡内容分源——几何分源归 3a）**：缺省/'default'/未知 id →
 *     default **盛花绿叶同放身份卡**（连续花期盛花统计态——观花身份资产 default
 *     即身份卡；双域全配方：v∈[0,2.97] 复叶整叶卡 + v∈[3.0,5.95] 朵级半重瓣花卡
 *     〔朵级时相零承诺——裁定 2〕）；'foliage' → 无花绿叶态（**叶域 only 配方——
 *     花域分支不编译 = 材质键控兜底**〔foliage 态花卡零人口由几何保证，本侧程序级
 *     兜底〕；叶色两卡同源——叶域 GLSL 与 default 逐字同源，测试锁）。
 *   - **卡 uv 契约（冻结——两卡种分立双契约）**：
 *     v∈[0.0, 2.97] = **复叶整叶卡**（**u = 卡内横向空间坐标 [0,1]——族级契约
 *     〔014.1 修复轮〕；SDF 消费 s = u−0.5 卡心居中 + v 归一 t = v/2.97 ∈ [0,1]
 *     〔顶边 0.03 安全边——nandina 复叶卡同款归一窗口〕；**1 卡 = 1 复叶连叶柄，
 *     卡内坐标即全部结构信息，零方案 A 重建零世界投影——nandina 复叶卡同判记档**）；
 *     v∈[3.0, 5.95] = **朵级半重瓣花卡**（**u = 卡心横向锚 s_c——T014.10R
 *     Step 3b-2 语义升级**〔花木族花卡 u「逐卡相位」的观花族铺开，gardenia
 *     Step 2 首例演化〕：s_c = dot(卡心, 右手基宽轴)/ROSA_FLOWER_CARD_W_MID
 *     〔3a emitCardSpatial uPhase=true 六顶点同值，与 aLeafRand 同值双消费
 *     ——signed 实数〕；横向重建 s = dot(风前 position, normalize(cross(UP,
 *     卡法线)))/ROSA_FLOWER_CARD_W_MID〔方案 A 保留〕——几何 placement.w 与
 *     重建轴逐位同向〔Step 3b-2 右手基〕⇒ **卡心处 s = s_c 精确，SDF 朵位
 *     锚定卡 uv 中心〔单朵卡心锚定——平移不变位点阵折叠废止〕**）；v ≥ 6.0 =
 *     皮组实心（域 + rand **abs 判零**双守卫——花卡 rand = s_c signed）。
 *     [2.97,3.0) ∪ [5.95,6.0) = 安全隔离带（几何不产出）。
 *   - **ROSA_FLOWER_CARD_W_MID（冻结名——3a 几何侧单源导出目标；3a 并行交付中
 *     尚未落地 → 本文件按消费摘要花径 4–5cm〔FRPS+FOC 双志书〕带中值假设 0.045
 *     实现于单点常量位〔hibiscus/pittosporum DAG 对账纪律：几何侧为真相源，合并
 *     对账时统一——本常量替换为 import 或几何侧对账此值；禁双写禁第二常量〕；
 *     花径 4–5cm ⊂ 卡宽域 [0.04, 0.05] 近 1:1——朵级真比例直绘：花径 ≈ 0.88–0.96
 *     卡宽〔hibiscus 0.85–0.90 之后族内第二例真比例朵级卡〕）。花卡各向同性比
 *     ASP = 1/0.85（家族花卡冻结比）；复叶卡各向同性比 = **1.60 profile 域中值
 *     派生**（合并对账项④ 已收口——leafAspect 域 [1.3,1.9] 中值，nandina 同式，
 *     见常量注）。
 *   - **色锚单源（本文件定档——rosaShapeProfile 并行交付中，mume/hibiscus 首版
 *     先例「色锚所有权在材质文件」+ 合并对账；禁手写十六进制禁双写——全 GLSL/
 *     构造色/3a swatch/3c 冠色行消费面经 ROSA_PRESET_COLOR_ANCHORS）**：十一值 =
 *     白 / 粉红 / 红 / 紫四端点花色谱（红主读向「月月红」）+ 蕊黄 + 新叶红紫 +
 *     叶暗绿（常带光泽）+ crownBlossom（3c 冠色行消费面，材质 GLSL 零消费）+
 *     枝龄三段（twig 嫩红紫 ↔ stemGreen 绿 ↔ oldStem 褐——第六式三段谱）。
 *   - attribute 接线：vTreePos（风前 position——叶团噪声域/丛内自遮蔽/花卡横向
 *     重建消费面）全卡声明；vCardNrm（原始 normal——**花卡横向重建专用，仅
 *     default 编译进**〔foliage 零重建链〕）；aSeed/aBend/aLeafRand 契约字段沿
 *     用（aSeed 几何零提供恒 0 缺省安全——实例相位归 Runtime/D20.4；**花卡 aBend
 *     契约实值**〔卡根低 → 尖高——yedoensis/hibiscus 花卡先例；皮组 aBend/
 *     aLeafRand 恒 0〕）。**树高锚 = 1.5m 本地单源**（×0.66667——任务书裁定 7
 *     slot-0 锚 1.5m〔8 槽 ⊆ [1.0,2.0]m + M8 档 1.5×5.4〕；profile 未落地本地
 *     单源，合并对账项③：profile heightDomain 落地后域中值须 ≈1.5 ±对账；3c
 *     Stage 实测后偏差 >2% 归校准轮同步回调〔回调位 = ROS_WIND position.y ×
 *     0.66667 行 + ROS_LEAF_SHADE 冠基行 + 皮基部暗化带〕；摆幅 0.021 / 频率
 *     1.33 为绝对物理量不随锚联动）。
 *   - 深度材质同源 GLSL（shadow-visual-sop §1.4）：SDF alpha 与表面材质共享同一
 *     GLSL 字符串；**深度材质不随 preset 分叉**（两卡共享深度链——叶 SDF 按档
 *     High/Mid/Low 版 ∥ 花卡 SIMPLE 三档同体〔影 pass 不吃瓣级账〕∥ 皮实心；
 *     v 域三路路由恒在，foliage 几何下花域分支 = 无害死码——Runtime 跨卡共享
 *     一份，koe「深度色无关」先例同款）。**深度片元不挂噪声库**（SDF 字符串零
 *     facVnoise——引入即深度编译暴雷的保护性约束）。
 *
 * 【朵级半重瓣花卡 SDF——族内首例半重瓣档（hibiscus 单轮五瓣场的双轮改写 +
 *   mume 朵位点阵复制源；限定文件内最小扩展）】
 *   结构 = **朵位点阵 + 朵级双轮十瓣场**两层平移不变 SDF（全 ALU 零噪声）：
 *   ① 横向重建 rosFSpread（方案 A——朵级离散卡周期前提成立）：s = dot(风前
 *      position, 卡水平轴)/0.045（卡水平轴 = normalize(cross(UP, 卡法线))——
 *      卡法线与 UP 非共线为 3a 卡姿态前提；±号对 |s| 结构无关；归一分母单源 =
 *      ROSA_FLOWER_CARD_W_MID）。表面/深度两材质同名同值。
 *   ② 朵位点阵（hibiscus/mume 点阵复制 + 参数域去相关）：行距 0.90–0.96 + 行内
 *      点距 0.95–1.03 + 行错位逐行 hash → 1×1 卡窗期望 ≈1 朵（**朵级真比例约束
 *      ——4–5cm 大花卡窗单朵**；「花几朵集生 4–5 朵簇」的簇内多朵归几何侧多卡
 *      同腋挂点承载，缺口候选⑥记档）；95% 点有花（缺席 = 花间空隙）。
 *   ③ **半重瓣双轮场（朵级直接驱动 alpha——单生花卡必然，mume/hibiscus 同判）**：
 *      **外轮 5 瓣 cos5θ 复数幂 z→z²→z⁴→z⁵ 正确链**（Re(z⁵)/|z|⁵——viburnum/
 *      micromalus 修正链；**禁 pittosporum pitFRe5 的 Re(z³) 缺陷式**）+ 倒卵形
 *      外瓣场 radO = Rb·(0.50 + 0.52·Pet^0.62)（「花瓣倒卵形」双志书——瓣端
 *      宽圆平展）；**内轮 = 反相波 Pin = 1 − Pet**（cos5θ 反相 = 内轮 5 瓣峰错
 *      π/5 相位——**零第二套复乘**，外轮链谐波直读）+ **径向缩 kIn = 0.55–0.65**
 *      （「半重瓣 = 双轮 10 瓣外大内小错相位」读向——内轮峰 0.52–0.62 Rb > 外轮
 *      谷 0.50 Rb = 10 瓣剪影可辨；vs persica 重瓣内轮满填蕊不可见——半重瓣蕊
 *      心残存差分）；轮廓 = max(radO, radI) 双轮并集。
 *   ④ **瓣先端凹缺（apex emarginate——「先端有凹缺」FRPS 直句）**：外/内轮瓣缘
 *      V 型微凹差分位 = rim − Rb·0.07·Pet^20 / Rb·kIn·0.05·Pin^20（pow20 窄带
 *      dip：瓣心角 rim 下陷 0.03–0.06 Rb、两翼抬升——V 型微凹剪影；微档非深裂
 *      缺刻）。
 *   ⑤ **蕊心残存（半重瓣特征蕊可见——「中央黄蕊群」P2 照片双问承重）**：蕊域
 *      d < StR（StR = Rb·0.155–0.180——**≪ 内轮谷径 kIn·0.50 Rb**：蕊群从双轮
 *      心部露出）+ 蕊黄域 ×0.82 + **残存蕊点**（花药深点 = cos10θ 谐波自 cos5θ
 *      恒等式 8P²−8P+1 导出 pow3 锐化——10 点环，零第二套复乘）。
 *   ⑥ **花色谱四端点（红 / 粉红 / 白稀 / 紫端原种谱——红主读向「月月红」）**：
 *      朵谱位 w = 卡级偏置（vLeafRand 同卡窗聚邻）+ 朵级 hash 混合变奏 → 四端点
 *      三段 smoothstep mix 链（白↔粉红 ↔ 红↔紫）——**红带 [0.34,0.78) 主导
 *      ≈54% + 白稀端 ≈0.6% + 紫端 ≈27%**（紫月季花 var. semperflorens 栽培常见
 *      记档统计）；**瓣基无洋红眼**（vs hibiscus f. amplissimus——本种无瓣基
 *      眼直句，absence 锁，测试锁）；内轮微深化 ×(0.93, 0.86, 0.89) 0.30（双轮
 *      层次读向）。
 *   ⑦ **纸质瓣感延续（paper-like）**：瓣缘轻透亮带（rdl 0.78–0.98 微亮 +0.06）
 *      + 微皱 ripple（cos10θ ±0.03——谐波恒等式零第二套复乘）+ 瓣谷微暗 0.86
 *      + roughness 0.68 纸质瓣亚光 + 透射 0.19 纸质瓣透（hibiscus 纸质瓣谱位
 *      直接延续）。
 *   ⑧ 花萼绿筒/花梗带不建（消费摘要无色直句——花梗 2.5–6cm 细长下垂读向由
 *      几何侧挂点承载，缺口候选⑧）；蕾态不建（连续盛花统计态 + 朵级时相零承诺
 *      ——裁定 2，缺口候选⑦）；重瓣内轮满填层不建（vs persica——半重瓣双轮
 *      离生，absence 锁）。
 *   Mid/Low = 花域 SIMPLE（盘级 alpha Rb·0.90 + **盘级蕊心黄**〔红盘黄心中距
 *      色征——半重瓣蕊读向的盘级保留〕+ 谱位统计——瓣场/蕊点随档去〔影 pass
 *      同判〕）。
 *
 * 【复叶整叶卡 SDF——奇数羽状 3–5（稀 7）对生槽位 + 顶生小叶（nandina 三回级联
 *   的一回粗档简化；族内复叶第二例）】
 *   - **小叶对数统计**：1 对（3 小叶）47% / 2 对（5 小叶）48% / 3 对（7 小叶稀）
 *     5%（「小叶 3–5，稀 7」双志书逐字——卡级 hash 统计实现；少对卡小叶补偿
 *     放大 ×1.12/1.06/1.00）；**槽位无缺席 hash**（奇数羽状小叶数 = 诊断特征，
 *     随机缺席会模糊 3/5/7 统计——对生槽位全在场，vs hibiscus 列卡 96% 在场）。
 *   - 主轴 rachis：半宽 0.016·(1−0.40t) 渐细全 t 连续（第一对小叶以下 = 裸总
 *     叶柄段——「连叶柄长 5–11cm」柄段读向）；对生槽位 t_j = 0.18 + j·0.58/
 *     (pairs+0.75)（羽列沿轴 + 裸柄带 0.18 上界）。
 *   - **侧生小叶帧**：|s| 折叠对生双侧（「小叶对生」——零 offset，nandina 同判
 *     vs hibiscus 互生选边）+ 上举 lean 0.62–0.92 rad（35–53° 羽状斜上）+ **近
 *     无柄**（「侧生小叶片近无柄」——小叶基直接贴轴零柄隙：包络 v=0 即轴位）；
 *     **宽卵形至卵状长圆形包络**：峰位指数 0.82–0.98（峰 v ≈ 0.44–0.49 中下位
 *     ——卵形最宽处低于中点）+ 基指数 0.62（「基部近圆形或宽楔形」圆基端）+
 *     先端指数 1.55（「先端长渐尖或渐尖」渐尖收口——vs hibiscus 钝先端 0.60–
 *     0.70 反向差分）；长宽比 1.30–1.70（真叶 2.5–6 × 1–3cm 谱带）。
 *   - **顶生小叶**（奇数羽状 terminator）：贴轴近直立（lean 1.20–1.35 rad）+
 *     最大（LL 0.37–0.43——「顶生小叶有柄」柄亚像素不建，尺寸最大档承载）。
 *   - **锐锯齿载波（族内最强锐齿档）**：载波 **68.49 ≈ 2π·10.9**（10.9 齿/侧
 *     ——频不与族先例撞号〔micromalus 65.97 锐齿/mume 50.27/hibiscus 42.73〕）
 *     pow **2.4 锐尖齿**（vs hibiscus pow2.0 钝圆齿缺——锐/钝差分）+ 峰幅
 *     **≤0.13×半宽**（强于 hibiscus 0.10×半宽一档、弱于 euonymus 0.18×半宽）
 *     + **均一无逐齿变奏**（「锐锯齿」整齐齿列 vs hibiscus「不整齐」逐齿 hash
 *     变奏——蔷薇属/Malus 同科整齐锐齿读向）+ 齿布两端渐隐（基部近全缘 + 先端
 *     渐尖近全缘）。外/内双帧（侧生 + 顶生）各自独立载波相位。
 *   - Mid = **去齿版**（齿缺亚像素非身份承重——对生槽位剪影 + 包络保留 = 中距
 *     身份「羽状复叶层叠」）；Low = **椭圆版**（包络退化 hw·sin(πv) 去峰位/渐尖
 *     塑形——远距羽列剪影；槽位/主轴/顶生与 High 逐字同源）。
 *   - 叶色面：**上面暗绿常带光泽** 0x2f5a37（FRPS 主锚）+ 色相两端变奏 ≤10% +
 *     明度 ±6% + **下面颜色较浅**（FRPS 直句——**两面固有色差 presence**：背面
 *     ×(1.14, 1.16, 1.03) 淡化 tint + 背面糙度 +0.06〔vs hibiscus 叶背 Unknown
 *     absence 锁——本种直句承重反转记档〕）+ **新叶红紫卡级键控**（"Young
 *     leaves are reddish purple" + P1 照片——15% 卡 ×0.55 混向红紫端）+ 羽状
 *     中脉/侧脉色层（High：中脉 + 侧脉两条斜伸——真羽状脉 vs hibiscus 掌状脉
 *     差分）+ 主轴红紫细位（嫩茎红紫谱系同向 0.30）；roughness 0.48 草本光泽
 *     档（「常带光泽」非革质——革质光亮带 0.44–0.48 上沿邻位记档）+ 透射 0.27
 *     草本半光泽独立值（薄革质 0.24 < rosa 0.27 < 纸质 0.31）。
 *   - 托叶贴生弱表达**不建**（亚像素零承诺——裁定 3，缺口候选④）。
 *
 * 【皮语言不立号第六例维持（裁定 4 皮刺不建模）——枝龄 v 域门控第六式·三段谱
 *   首例】
 *   - **枝龄 v 域门控三段色分置（euonymus 首例法第六消费者·上两段点三区间——
 *     红紫嫩端族内首例）**：v = 6.0 + ageNorm·0.97（3a 冻结编码；老 0 → 嫩 1）
 *     上两段点 g1 = smoothstep(6.30, 6.44)〔褐→绿，中点 6.37〕+ g2 =
 *     smoothstep(6.58, 6.72)〔绿→嫩红紫，中点 6.65〕→ **v∈[6.0,6.37) 褐 ↔
 *     v∈[6.37,6.65) 绿 ↔ v∈[6.65,6.97] 嫩红紫**（NC State "very attractive
 *     reddish purple…turns from purple to green then brown" 三段谱直句——
 *     **谱系第六式**：绿/绿红/褐/红灰/黄绿之后的三段式首例；先例均两段式）。
 *   - **皮刺 absence 锁**（裁定 4：不建模——密度种内全域无典型档 + 亚像素；
 *     零刺几何零刺色层，测试锁 absence）+ **零皮孔/剥落/纵裂**（全源零句
 *     Unknown——absence 锁）；roughness 0.66 Unknown 工程档（茎面质地带无直句
 *     ——vs nandina 0.64 光滑直句 / hibiscus 0.68 星状毛端）。平滑低纹理微变
 *     ±4% + 基部弱暗化（多干近地 0.10–0.60m 带 ×0.35——1.5m 锚等比，High）；
 *     苔藓/地衣不做。
 *
 * 【风动两层——中小灌木档 + 花卡快颤档（uv.y 阈值 3.0 域路由两档；花卡 aBend
 *   契约实值——hibiscus 花卡先例）】整丛缓摆 ~0.21Hz / 顶梢 ~2.1cm（**中小灌木
 *   档**：1.5m 丛高中杠杆——摆幅 0.021 介于小体量 0.020〔nandina/euonymus 1.4m〕
 *   与中大 0.024〔hibiscus 2.6m〕之间；频率 1.33；aSeed 个体相位，hash 常数
 *   117.313/89.517 与先例相位流去相关）+ 卡级快颤两档域路由：**花卡 = 高频低幅
 *   快颤档 17–25 rad/s × ≤3.0mm**（纸质轻瓣——hibiscus 花卡先例语义 + aBend
 *   契约实值）∥ **叶卡 = 中频中幅档 11–16 rad/s × ≤5.2mm**（0.05–0.11m 复叶
 *   中卡惯量档——介于 euonymus 小叶卡 12–17 × 4.6mm 与 nandina 大平展卡 9–14
 *   × 7.5mm 之间）；皮组 aBend 恒 0 恒静。**树高锚 1.5m 本地单源**（×0.66667
 *   ——任务书裁定 7；合并对账项③）。风动三档两卡同源不动（档间/卡间风相位一致
 *   = 身份一致）。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 6 键，bark/depth = level
 *   各 3 键——全 12 键互异）】
 *   - canopy default：花域 High = 朵级半重瓣双轮场（位点阵 + cos5θ 正确链 + 内轮
 *     反相 0.55–0.65 + 瓣先端凹缺 + 蕊心黄域/蕊点 + 四端点色谱红主导 + 纸质缘）+
 *     Mid/Low 花域 SIMPLE（盘级 + 盘级蕊心黄 + 谱位统计）；叶域 High = 复叶全形
 *     （对生槽位 + 顶生 + 宽卵包络 + 锐锯齿 + 羽状脉 + 新叶键控 + 叶团）/ Mid =
 *     去齿版（槽位剪影保留——中距身份 = 羽状层叠）+ 去脉/叶团（透射 High/Mid
 *     保留）/ Low = 椭圆版 + 去透射，片元零噪声。
 *   - canopy foliage：叶域三档与 default 逐字同源（叶身份跨卡恒定——两卡叶色
 *     同源冻结）；花域分支不编译。
 *   - bark：High = 平滑微变 + 三段枝龄分置 + 基部弱暗化；Mid = 平滑微变 + 三段
 *     分置（暗化随档去——中距身份 = 枝龄三段色分置）；Low = 色调均值化 + 三段
 *     分置（远距剪影项三档保留——冠缘红紫嫩枝 vs 绿枝 vs 褐干），零噪声采样。
 *   - depth：复叶 SDF 档内同步（High = 全形 / Mid = 去齿版 / Low = 椭圆版）+
 *     花卡 SIMPLE 三档同体 + 皮组实心守卫（aLeafRand ≡ 0 → step(0.0001) mix +
 *     v≥6.0 域守卫双保险——platanus 恒等 attribute 先例）；不随 preset 分叉。
 *   - customProgramCacheKey：'rosa:canopy'[:level][:foliage] / 'rosa:bark'
 *     [:level] / 'rosa:canopy-depth'[:level]（canopy default 三档 × '+dither+fat+
 *     warm'〔fade + Step 3b-2 花域 A2C 补偿 + 白端短波吸收三层追加〕+ canopy
 *     foliage 三键 × '+dither' + bark 3 键 +dither + depth 3 键裸 = 12 键全异；
 *     rosa 前缀不与先例混缓存）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High default 片元（域互斥取最重）：叶路径 = 1× vnoise（叶团）3× +
 *     复叶 SDF（槽位统计 + 双帧小叶〔侧生+顶生〕×〔包络 pow×2 + 锐齿载波 pow〕
 *     ≈ nandina 三回 6.5× 的双帧粗档）≈ 5× + 羽状脉 ≈ 1× + 色合成（变奏/新叶
 *     键控/两面差/透射）≈ 2× ≈ **11×**（nandina 11.5× 同量级——复叶双帧的账）；
 *     花路径 = 朵位点阵 ≈ 1.5× + 半重瓣双轮场（z²/z⁴ 复乘 + 双轮 pow×4 + 凹缺
 *     pow×2 ≈ 3.5×）+ 色合成（四端点 + 蕊域/蕊点 + 纸质缘）≈ 1.5× ≈ **6.5×**
 *     （内轮 = 1−Pet 反相零第二套复乘）→ 取 **11×**（叶路径）；Mid ≈ 6× /
 *     Low ≈ 3×；
 *   - bark High/Mid 片元 = 1× vnoise + 枝龄三段门控 ALU ≈ 1× ≈ **4×** /
 *     Low ≈ 1×；
 *   - 深度片元 = 复叶 SDF + 花盘级 纯 ALU ≈ **6.5×**，**零噪声采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 卡种域开关 mix，无循环。**全资产零 atan**
 *     （复数幂五瓣场免 atan + 复叶 |s| 折叠）。
 *
 * 【镜像偏离记档（vs hibiscus/nandina/persica/mume 复制源——简报明示项，非契约
 *   破例）】
 *   ① vs hibiscus 花卡：**半重瓣双轮**（内轮 Pin = 1−Pet 反相错 π/5 + 径向缩
 *      0.55–0.65——零第二套复乘）vs 单轮五瓣；**蕊心残存**（黄蕊域 + 蕊点）vs
 *      蕊柱合生成柱 + 顶柱头；**瓣先端凹缺**（pow20 V 微凹差分位）vs 圆瓣缘；
 *      **瓣基洋红眼 absence**（无 f. amplissimus 型直句——vs hibiscus 洋红眼
 *      跨色谱恒在，本种锁）；真比例带 0.88–0.96 卡宽（4–5cm 朵级）vs 0.85–0.90；
 *      色谱换装红主读向（vs 淡紫主读向）。
 *   ② vs hibiscus 叶卡：**复叶整叶卡**（对生槽位 + 顶生小叶——nandina 型归一窗
 *      口卡）vs 互生单叶列卡；**锐锯齿均一载波**（68.49 pow2.4 ≤0.13×半宽 整齐
 *      齿列）vs 不整齐齿缺（42.73 pow2.0 ≤0.10×半宽 逐齿 hash 变奏）；**两面
 *      固有色差 presence**（「下面颜色较浅」直句——gl_FrontFacing 淡化 tint +
 *      背面糙度 +0.06）vs absence 锁；**羽状侧脉** vs 掌状脉；**新叶红紫卡级
 *      键控**（15% 卡）vs 零键控；渐尖先端 1.55 vs 钝先端 0.60–0.70。
 *   ③ vs nandina 复叶卡：**一回粗档**（3–5 稀 7 对生槽位 + 顶生——双帧）vs 三回
 *      级联（带 + 槽窗 + scallop 三向分离）；**锐锯齿载波** vs 全缘零齿 absence
 *      （族内叶缘差分两极对位）；**两面固有色差淡化 tint** vs 叶脉隆起权重反置
 *      （同为两面表达——rosa = 色差直句、nandina = 结构读向）；无果卡（果不
 *      建模——裁定 5）。
 *   ④ vs persica 重瓣：**半重瓣 = 双轮离生 + 蕊心残存**（内轮独立 5 瓣场反相
 *      波）vs 重瓣三层满填（内轮环带 + 心部密集域 + 蕊不可见）——半重瓣/重瓣
 *      花型谱系差分位；无蕾态场（连续盛花统计态）。
 *   ⑤ 皮：**三段谱第六式**（嫩红紫→绿→褐上两段点三区间）vs 先例两段式（含
 *      hibiscus 第五式黄绿端）；**皮刺 absence 锁**（族内唯一带刺属——裁定 4
 *      不建模）；roughness 0.66 Unknown 档 vs nandina 0.64 光滑直句/hibiscus
 *      0.68 星状毛端。
 *   ⑥ preset 角色同 hibiscus（default = 盛花双域身份卡 / foliage = 叶域 only
 *      ——卡序反转第二例语义承接；nandina 是 default 叶域/autumn 双域的对调位）。
 *
 * 【合并对账结论（2026-10-07 主代理裁定收口——3a∥3b 双侧落地后；hibiscus/
 *   pittosporum DAG 纪律）】
 *   ① **ROSA_FLOWER_CARD_W_MID** 已收口：几何侧派生单源 0.045（值逐位一致）
 *      ——本文件 import 再导出；
 *   ② **色锚** 已收口：profile 数值集胜出（014.5 先例——DAG 上游自洽 + Spec
 *      引用注释承载）——本地表已删改 import 再导出；3b 独有键 newLeaf
 *      #83414e（P1 照片背书）上栽 profile 表；键名映射 midStem→stemGreen；
 *   ③ **树高锚 1.5m** 已对账：profile slot-0 heightDomain 域中值 ≈1.52，
 *      偏差 1.3% < 2% 容差——锚维持 1.5 不回调（3c 实测复验）；
 *   ④ **复叶卡 ASP** 已收口〔2026-10-02 恢复验证轮〕：改 **profile 域中值派生
 *      1.60**（= leafAspectMin + leafAspectSpan/2——nandina 单常量先例同式；
 *      域下界 1.30 弃用记档：aspectU 均匀抽样下域中值 = 无偏估计 + 最坏偏差
 *      减半〔±19% vs +46%〕；profile 派生 = 上游单源自动跟账）；
 *
 * 【契约缺口候选（归 014 族级收口；本文件零公共抽象扩展）】
 *   ① 花卡宽 0.045 假设值 + 卡 v 跨度 ≈1 域单位假设（mume/hibiscus 同型——平移
 *      不变场对任意窗口稳健）；
 *   ② 卡法线与 UP 非共线前提（花卡横向重建——3a 卡姿态契约项）；
 *   ③ 顶生小叶有柄/侧生近无柄的柄差亚像素不建（附轴差异由贴轴基承载——近无柄
 *      直句即基线）；
 *   ④ 托叶贴生不建（亚像素零承诺——裁定 3 absence 锁）；
 *   ⑤ 皮刺不建（裁定 4——零刺几何零刺色层，absence 锁）；
 *   ⑥ 「花几朵集生」簇内多朵表达归几何侧（朵级真比例卡窗单朵——4–5 朵簇 =
 *      3a 多卡同腋挂点）；
 *   ⑦ 蕾态不建（连续盛花统计态 + 朵级时相零承诺——裁定 2）；
 *   ⑧ 花萼绿筒/花梗带不建（无色直句——花梗细长下垂读向由几何侧承载）；
 *   ⑨ 白端谱位频率 0.6%（白稀端统计假设——族门视觉复核候选）。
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
 *   default=盛花红粉混相 / foliage=叶绿）与 meta swatch（3a）消费
 *   ROSA_PRESET_COLOR_ANCHORS（多处同源锚点，合并对账用）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { ROSA_FLOWER_CARD_W_MID } from './rosaGeometry';
import {
  ROSA_PRESET_COLOR_ANCHORS,
  ROSA_SLOT0_PROFILE,
  type RosaPresetColorAnchors,
} from './rosaShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`rosa 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（合并对账后单源 = 几何侧/profile 上游；DAG 见模块头）──────

/**
 * 花卡宽域中值（横向归一分母——方案 A）：**几何侧单源 import 再导出**（3a
 * rosaGeometry 派生 (FLOWER_CARD_W_MIN + (FLOWER_CARD_W_MIN +
 * FLOWER_CARD_W_SPAN)) / 2 = 0.045——合并对账项①已收口：值逐位一致，本地
 * 常量已删禁双写。朵级真比例直绘：花径 ≈ 0.88–0.96 卡宽（hibiscus 0.85–0.90
 * 后族内第二例真比例朵级卡）。
 */
export { ROSA_FLOWER_CARD_W_MID };

/** 花卡 v 域卡心（T014.10R Step 3b-2 单朵卡心锚定）：(3.0 + 5.95) / 2 = 4.475——朵位
 *  锚定卡 uv 中心的纵向锚（**v 域 [3.0,5.95] 数值不动**——域路由判定 v ≥ 3 依赖，
 *  族冻结契约；gardenia GARD_FLOWER_V_CENTER 同值直搬）。旧 ROS_FLOWER_ASP =
 *  1/0.85 常量随位点阵废止移除（gardenia GARD_FLOWER_ASP 同判）。 */
const ROS_FLOWER_V_CENTER = (3.0 + 5.95) / 2;

/** 花卡纵向折算 ASP2（v 单位 → 卡宽单位）：名义 1/2.95 ≈ 0.33898（v 跨度 2.95 ↔
 *  名义卡长 1×W_MID——几何 width 0.04–0.05 × ratio 0.9–1.1 逐卡变化 ⇒ 名义外各向
 *  异性公差记档口径；不引入每卡 attribute——名义常量 + 公差记档。旧位点阵 ASP =
 *  1/0.85 折算隐含 1 v ≈ 0.85 卡宽 vs 实测 1 v ≈ 0.34 卡宽——错配 ~3.4× 即 Step 1
 *  仲裁确证的 squeeze 根因〔gardenia GARD_FLOWER_V_TO_S 同值直搬〕） */
const ROS_FLOWER_V_TO_S = 1 / 2.95;

/**
 * 复叶卡各向同性折算（t 卡长单位→s 卡宽单位）：**profile 域中值单源派生** =
 * ROSA_SLOT0_PROFILE.leafAspectMin + leafAspectSpan/2 = 1.3 + 0.6/2 = **1.60**
 * （**合并对账项④ 已收口〔2026-10-02 恢复验证轮裁定〕**：几何侧逐卡 aspectU
 * 均匀抽样 leafAspect 域 [1.3, 1.9] → 期望 aspect = 域中值 1.6——材质单常量
 * 取无偏估计，最坏映射偏差 ±0.3〔±19%〕；维持 1.30 = 取域下界 → 平均卡
 * 系统性 −19% 各向异性偏差 + 最坏 +46%〔1.9 端〕，故改 1.60。**nandina 单常量
 * 先例同式**：NAN_LEAF_ASP = leafAspectMin + leafAspectSpan/2〔0.72 + 0.16/2
 * = 0.80 sub-1.0 伞形〕——该式即域中值派生先例，本种羽状竖长卡 > 1 承接同式；
 * 由 profile 派生 = DAG 上游单源，几何侧卡幅域调整自动跟账）。
 */
const ROSA_LEAF_ASP = ROSA_SLOT0_PROFILE.leafAspectMin + ROSA_SLOT0_PROFILE.leafAspectSpan / 2;

/** 树高锚（风动摆幅归一 / 冠基带参考）：**1.5m 本地单源**（任务书裁定 7 slot-0
 *  锚〔8 槽 ⊆ [1.0,2.0]m + M8 档 1.5×5.4〕；合并对账项③已对账：profile
 *  heightDomain 域中值 ≈1.52 偏差 1.3% < 2% 容差——锚维持不回调；3c 实测
 *  偏差 >2% 归校准轮同步回调） */
const ROSA_TREE_HEIGHT = 1.5;

// ── 色锚单源（**profile 上游 = ROSA_PRESET_COLOR_ANCHORS**——合并对账项②已收口：
//    本地表已删改 import 再导出；谱四端点 + 蕊黄 stamen + 新叶红紫 newLeaf +
//    叶暗绿 + 冠色双键 + 枝龄三段〔twig/stemGreen/oldStem〕；GLSL 绝对赋值 /
//    构造色 / 3a swatch / 3c 冠色行全部经该表；profile 数值集胜出〔014.5 先例
//    ——DAG 上游自洽 + Spec 引用注释承载〕，3b 独有键 newLeaf 上栽 profile）──────

export { ROSA_PRESET_COLOR_ANCHORS };
export type { RosaPresetColorAnchors };

/** 叶卡基色：上面暗绿 #2f5a37（leaf——default/foliage 两卡同源） */
export const ROSA_LEAF_CARD_COLOR = ROSA_PRESET_COLOR_ANCHORS.leaf;
/** 新叶红紫端 #83414e（newLeaf——卡级键控红紫端） */
export const ROSA_NEW_LEAF_COLOR = ROSA_PRESET_COLOR_ANCHORS.newLeaf;
/** 花白端 #f6f3ee（flowerWhite——谱白稀端） */
export const ROSA_FLOWER_WHITE_COLOR = ROSA_PRESET_COLOR_ANCHORS.flowerWhite;
/** 花粉红端 #efa8b8（flowerPink——谱粉红端） */
export const ROSA_FLOWER_PINK_COLOR = ROSA_PRESET_COLOR_ANCHORS.flowerPink;
/** 花红端 #c03040（flowerRed——谱红端 + default 主读向） */
export const ROSA_FLOWER_RED_COLOR = ROSA_PRESET_COLOR_ANCHORS.flowerRed;
/** 花紫端 #93487b（flowerPurple——谱紫深端） */
export const ROSA_FLOWER_PURPLE_COLOR = ROSA_PRESET_COLOR_ANCHORS.flowerPurple;
/** 蕊黄 #e6c34d（stamen——蕊心残存黄蕊域） */
export const ROSA_STAMEN_COLOR = ROSA_PRESET_COLOR_ANCHORS.stamen;
/** 嫩枝红紫 #8f4f5b（twig——枝龄三段嫩端 + 主轴红紫细位） */
export const ROSA_TWIG_COLOR = ROSA_PRESET_COLOR_ANCHORS.twig;
/** 枝龄中段绿 #5e7a4c（stemGreen——三段中段；profile 键名 stemGreen） */
export const ROSA_MID_STEM_COLOR = ROSA_PRESET_COLOR_ANCHORS.stemGreen;
/** 老枝褐 #7d6a5e（oldStem——三段老端 + bark 基色记账位） */
export const ROSA_OLD_STEM_COLOR = ROSA_PRESET_COLOR_ANCHORS.oldStem;

/** canopy 工厂 preset 参合法值（default/foliage = 结构级双卡分源〔3a ROSA_CARD_PRESETS〕——本类型 = 材质侧路由面） */
export type RosaMaterialPresetId = 'default' | 'foliage';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(ROSA_LEAF_CARD_COLOR);
const newLeafLinear = new THREE.Color(ROSA_NEW_LEAF_COLOR);
const flowerWhiteLinear = new THREE.Color(ROSA_FLOWER_WHITE_COLOR);
const flowerPinkLinear = new THREE.Color(ROSA_FLOWER_PINK_COLOR);
const flowerRedLinear = new THREE.Color(ROSA_FLOWER_RED_COLOR);
const flowerPurpleLinear = new THREE.Color(ROSA_FLOWER_PURPLE_COLOR);
const stamenLinear = new THREE.Color(ROSA_STAMEN_COLOR);
const twigLinear = new THREE.Color(ROSA_TWIG_COLOR);
const midStemLinear = new THREE.Color(ROSA_MID_STEM_COLOR);
const oldStemLinear = new THREE.Color(ROSA_OLD_STEM_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/bark 共用：同公式同相位同常数——皮叶同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆中小灌木档（aSeed 个体相位——1.5m 丛高中杠杆）+ 卡级
 * 快颤两档**卡种域路由**（uv.y 阈值 3.0——冻结 v 契约消费）：花卡高频低幅快颤
 * （纸质轻瓣——hibiscus 花卡先例语义 + aBend 契约实值）/ 叶卡中频中幅（0.05–
 * 0.11m 复叶中卡惯量档——介于 euonymus 小叶卡与 nandina 大平展卡之间）。公式
 * 方法沿先例验收配方；数值记档：hash 常数 117.313/89.517（与先例相位流去相关）
 * + 树高锚 **1.5m 本地单源**（×0.66667——任务书裁定 7 slot-0 锚；合并对账项③；
 * 摆幅 0.021 / 频率 1.33 为绝对物理量不随锚联动）。
 */
const ROS_WIND = /* glsl */ `
// rosa wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float rosWindPhase = fract(sin(aSeed * 117.313 + 5.9) * 43758.5453);
float rosWindH = clamp(position.y * ${fmt(1 / ROSA_TREE_HEIGHT)}, 0.0, 1.0); // /1.5m 本地单源锚（任务书裁定 7 slot-0 锚——profile 未落地合并对账项③；3c 实测偏差 >2% 归校准轮）
float rosSway = rosWindH * rosWindH * 0.021 * sin(uTime * 1.33 + rosWindPhase * 6.28318 + rosWindH * 1.4); // 摆幅 0.021 中小灌木档（1.5m 丛高中杠杆——小体量 0.020 < 0.021 < 中大 0.024）/ 频率 1.33（绝对物理量不随锚联动）
// 卡级快颤两档（卡种域路由 uv.y 阈值 3.0——冻结 v 契约消费；皮组 v≥6 落花卡档但 aBend ≡ 0 恒静）：花卡高频低幅快颤（纸质轻瓣 17–25 rad/s × ≤3.0mm——hibiscus 花卡先例 + aBend 契约实值）/ 叶卡中频中幅（复叶中卡惯量 11–16 rad/s × ≤5.2mm——介于 euonymus 小叶卡与 nandina 大平展卡之间）
float rosIsFlower = step(3.0, uv.y);
float rosFlutterPhase = fract(sin((aSeed + aLeafRand) * 89.517 + 8.3) * 43758.5453);
float rosFlutterAmp = mix(0.0052, 0.0030, rosIsFlower); // 中频中幅 ≤5.2mm（复叶中卡）/ 高频低幅 ≤3.0mm（纸质轻瓣花卡）
float rosFlutterW = mix(11.0 + 5.0 * rosFlutterPhase, 17.0 + 8.0 * rosFlutterPhase, rosIsFlower); // 11–16 / 17–25 rad/s 两档
float rosFlutter = aBend * rosFlutterAmp * sin(uTime * rosFlutterW + rosFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (rosSway + rosFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(rosSway) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * rosFlutter * 0.9; // 卡面沿法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/bark 共用同一常量——皮组 aLeafRand/aBend 恒 0 契约） */
const ROS_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 奇数羽状复叶整叶卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）──────────

/**
 * 月季奇数羽状复叶整叶卡覆盖率·High 全形（复叶卡 uv：**u = 卡内横向空间坐标
 * [0,1]（s = u − 0.5 卡心居中——族级契约〔014.1 修复轮〕，单枚整叶非周期图案
 * 禁相位契约/零世界投影——零方案 A 重建记档）** / v∈[0, 2.97] 归一 t = v/2.97
 * ∈ [0,1]〔顶边 0.03 安全边——nandina 复叶卡同款〕；逐卡 hash 源 = **aLeafRand**）：
 * 主轴 rachis（渐细 + 裸总叶柄段）+ **对生小叶槽位**（1/2/3 对统计——「小叶 3–5
 * 稀 7」卡级 hash 统计实现；**槽位无缺席**——奇数羽状小叶数 = 诊断特征）+ **顶生
 * 小叶**（奇数羽状 terminator 近直立最大）+ 侧生/顶生双帧宽卵包络（峰中下位 +
 * 圆基 + 渐尖先端）+ **锐锯齿载波**（68.49 ≈ 2π·10.9 pow2.4 ≤0.13×半宽 均一
 * 整齐齿列——族内最强锐齿档）。**零 facVnoise 引用是深度材质不挂噪声库的前提**
 * （引入即深度编译暴雷——保护性约束）；返回近似符号距离的覆盖率坡（edge/0.026
 * ——列卡大卡 AA 口径）。out 参四通道无条件覆写（X4000 口径——深度调用以哑元
 * 接收）。
 */
const ROS_LEAF_SDF = /* glsl */ `
float rosLeafAlpha(vec2 rosUv, float rosR, out float rosLw, out float rosLv, out float rosLh, out float rosAx) {
  rosLw = 0.0; rosLv = 0.5; rosLh = 0.0; rosAx = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float rosS = rosUv.x - 0.5; // 卡内横向空间坐标（族级契约——u [0,1] 卡心居中）
  float rosT = clamp(rosUv.y / 2.97, 0.001, 0.999); // 长度归一 [0,1]（0 复叶基 → 1 先端；顶边 0.03 安全边）
  // 主轴 rachis（一回羽轴 + 总叶柄）：渐细全 t 连续（第一对小叶以下 = 裸总叶柄段——「连叶柄长 5-11 厘米」柄段读向）
  float rosRachW = 0.016 * (1.0 - 0.40 * rosT);
  float rosRachE = rosRachW - abs(rosS);
  rosAx = step(0.0, rosRachE); // 主脊罩（色层主轴红紫细位消费）
  // 小叶对数统计（「小叶3-5，稀7」双志书——卡级 hash 统计：47% 1 对〔3 小叶〕/ 48% 2 对〔5 小叶〕/ 5% 3 对〔7 小叶稀〕）；槽位无缺席（奇数羽状小叶数 = 诊断特征——随机缺席模糊 3/5/7 统计）
  float rosCnt = fract(rosR * 11.13);
  float rosPairs = mix(1.0, 2.0, step(0.47, rosCnt)) + step(0.95, rosCnt);
  // 对生小叶槽位（羽列沿轴）：t_j = bare + j·step（bare = 裸柄带上界 0.18；顶位让位顶生小叶）
  float rosStepT = 0.58 / (rosPairs + 0.75);
  float rosJ = clamp(floor((rosT - 0.18) / rosStepT + 0.5), 1.0, rosPairs);
  float rosTk = 0.18 + rosJ * rosStepT;
  float rosLh2 = fract(sin(rosJ * 137.3 + 27.1 + rosR * 9.1) * 43758.5453); // 逐槽（对）hash（aLeafRand 通道——逐叶变奏源）
  // 侧生小叶帧（|s| 折叠对生双侧——「小叶对生」零 offset；上举 lean 羽状斜上；近无柄——包络 v=0 即轴位零柄隙）
  float rosLean = 0.62 + 0.30 * fract(rosLh2 * 3.17); // 上举 0.62–0.92 rad（约 35–53°）
  float rosLL = (0.34 + 0.06 * fract(rosLh2 * 5.31)) * (1.12 - 0.06 * (rosPairs - 1.0)); // 小叶轴长（少对卡补偿放大 ×1.12/1.06/1.00）
  float rosAsp = 1.30 + 0.40 * fract(rosLh2 * 4.71); // 长宽比 1.30–1.70（宽卵形至卵状长圆形——真叶 2.5-6 × 1-3cm 谱带）
  float rosHw = rosLL / (2.0 * rosAsp); // 半宽极值
  vec2 rosDt = vec2(abs(rosS), (rosT - rosTk) * ${fmt(ROSA_LEAF_ASP)}); // 节位相对量（|s| 对生折算 + t ×ASP 物理各向同性）
  float rosXp = rosDt.x * cos(rosLean) + rosDt.y * sin(rosLean); // 沿小叶轴（0 轴位 → L 先端）
  float rosYp = abs(rosDt.y * cos(rosLean) - rosDt.x * sin(rosLean)); // 横小叶轴
  float rosV = clamp(rosXp / rosLL, 0.001, 0.999); // 小叶内纵向 0 基 → 1 尖
  // 宽卵形至卵状长圆形包络：峰位指数 0.82–0.98 → 峰 v ≈ 0.44–0.49 中下位（卵形最宽处低于中点）+ 基指数 0.62（「基部近圆形或宽楔形」圆基端）+ 先端指数 1.55（「先端长渐尖或渐尖」渐尖收口——vs hibiscus 钝先端反向差分）
  float rosPw = mix(0.82, 0.98, fract(rosLh2 * 6.13));
  float rosEnvSin = sin(3.14159 * pow(rosV, rosPw));
  float rosEnv = rosHw * pow(rosEnvSin, mix(0.62, 1.55, smoothstep(0.25, 0.95, rosV)));
  // 锐锯齿载波（蔷薇属 sharp serrate——族内最强锐齿档）：68.49 ≈ 2π·10.9（10.9 齿/侧——频不与族先例撞号〔micromalus 65.97/hibiscus 42.73〕）pow2.4 锐尖齿 + 峰幅 ≤0.13×半宽 + 均一无逐齿变奏（整齐锐齿列 vs hibiscus「不整齐」逐齿 hash）+ 齿布两端渐隐（基部近全缘 + 先端渐尖近全缘）
  float rosTph = fract(rosLh2 * 2.13);
  float rosTth = pow(0.5 + 0.5 * cos(rosV * 68.49 - rosTph * 6.28318), 2.4);
  float rosTGate = smoothstep(0.10, 0.22, rosV) * (1.0 - smoothstep(0.80, 0.90, rosV)); // 齿布近全缘（基端渐隐 + 先端渐隐）
  float rosSerr = (rosTth - 0.5) * rosHw * 0.26 * rosTGate; // 峰幅 ≤0.13×半宽（强于 hibiscus 0.10×半宽一档）
  float rosLatE = rosEnv + rosSerr - rosYp;
  // 顶生小叶（奇数羽状 terminator）：近直立最大（「顶生小叶有柄」柄亚像素不建——尺寸最大档承载；卡级 hash）
  float rosTh = fract(sin(rosR * 17.7 + 3.1) * 43758.5453);
  float rosLeanT = 1.20 + 0.15 * fract(rosTh * 3.7); // 近直立 1.20–1.35 rad（69–77°）
  float rosLLt = 0.37 + 0.06 * fract(rosTh * 5.9); // 顶生最大档
  float rosAspT = 1.30 + 0.30 * fract(rosTh * 4.17);
  float rosHwt = rosLLt / (2.0 * rosAspT);
  vec2 rosDtT = vec2(abs(rosS), (rosT - 0.70) * ${fmt(ROSA_LEAF_ASP)}); // 顶生附着位 0.70（顶对槽让位）
  float rosXpT = rosDtT.x * cos(rosLeanT) + rosDtT.y * sin(rosLeanT);
  float rosYpT = abs(rosDtT.y * cos(rosLeanT) - rosDtT.x * sin(rosLeanT));
  float rosVT = clamp(rosXpT / rosLLt, 0.001, 0.999);
  float rosPwT = mix(0.82, 0.98, fract(rosTh * 6.13));
  float rosEnvT = rosHwt * pow(sin(3.14159 * pow(rosVT, rosPwT)), mix(0.62, 1.55, smoothstep(0.25, 0.95, rosVT)));
  float rosTphT = fract(rosTh * 2.13);
  float rosTthT = pow(0.5 + 0.5 * cos(rosVT * 68.49 - rosTphT * 6.28318), 2.4); // 锐锯齿独立相位（顶生帧）
  float rosTGateT = smoothstep(0.10, 0.22, rosVT) * (1.0 - smoothstep(0.80, 0.90, rosVT));
  float rosSerrT = (rosTthT - 0.5) * rosHwt * 0.26 * rosTGateT;
  float rosTermE = rosEnvT + rosSerrT - rosYpT;
  // 合成：主轴 ∪ 侧生 ∪ 顶生（对生羽列剪影——双帧并集）；色通道随主导帧（顶生/侧生切换）
  float rosUseT = step(rosLatE, rosTermE);
  float rosEdge = max(rosRachE, max(rosLatE, rosTermE));
  rosLw = mix(clamp(rosYp / max(rosHw, 0.0001), 0.0, 1.5), clamp(rosYpT / max(rosHwt, 0.0001), 0.0, 1.5), rosUseT); // 小叶横向归一（0 中脉 → 1 叶缘——羽状脉色层消费）
  rosLv = mix(rosV, rosVT, rosUseT); // 小叶内纵向（羽状脉色层消费）
  rosLh = mix(rosLh2, rosTh, rosUseT); // 逐小叶 hash（变奏/新叶键控消费）
  return clamp(rosEdge / 0.026 + 0.5, 0.0, 1.0); // alpha = 主轴 ∪ 小叶（坡宽 0.026——复叶大卡 AA，档间 AA 边一致）
}
`;

/**
 * Mid 档覆盖率（SDF 单一来源第二变体——**去齿版**：锐锯齿亚像素非身份承重中距
 * 即去〔族判例〕；对生槽位剪影 + 顶生 + 宽卵包络保留 = 中距身份「羽状复叶层叠
 * 剪影」——去细节不改形）。与 High 同函数名同签名，深度材质按档取用。零
 * facVnoise（深度同源前提）。
 */
const ROS_LEAF_SDF_MID = /* glsl */ `
float rosLeafAlpha(vec2 rosUv, float rosR, out float rosLw, out float rosLv, out float rosLh, out float rosAx) {
  rosLw = 0.0; rosLv = 0.5; rosLh = 0.0; rosAx = 0.0;
  float rosS = rosUv.x - 0.5;
  float rosT = clamp(rosUv.y / 2.97, 0.001, 0.999);
  float rosRachW = 0.016 * (1.0 - 0.40 * rosT); // （与 High 逐字同源）
  float rosRachE = rosRachW - abs(rosS);
  rosAx = step(0.0, rosRachE);
  float rosCnt = fract(rosR * 11.13);
  float rosPairs = mix(1.0, 2.0, step(0.47, rosCnt)) + step(0.95, rosCnt);
  float rosStepT = 0.58 / (rosPairs + 0.75);
  float rosJ = clamp(floor((rosT - 0.18) / rosStepT + 0.5), 1.0, rosPairs);
  float rosTk = 0.18 + rosJ * rosStepT;
  float rosLh2 = fract(sin(rosJ * 137.3 + 27.1 + rosR * 9.1) * 43758.5453);
  float rosLean = 0.62 + 0.30 * fract(rosLh2 * 3.17);
  float rosLL = (0.34 + 0.06 * fract(rosLh2 * 5.31)) * (1.12 - 0.06 * (rosPairs - 1.0));
  float rosAsp = 1.30 + 0.40 * fract(rosLh2 * 4.71);
  float rosHw = rosLL / (2.0 * rosAsp);
  vec2 rosDt = vec2(abs(rosS), (rosT - rosTk) * ${fmt(ROSA_LEAF_ASP)});
  float rosXp = rosDt.x * cos(rosLean) + rosDt.y * sin(rosLean);
  float rosYp = abs(rosDt.y * cos(rosLean) - rosDt.x * sin(rosLean));
  float rosV = clamp(rosXp / rosLL, 0.001, 0.999);
  float rosPw = mix(0.82, 0.98, fract(rosLh2 * 6.13));
  float rosEnv = rosHw * pow(sin(3.14159 * pow(rosV, rosPw)), mix(0.62, 1.55, smoothstep(0.25, 0.95, rosV))); // 包络塑形保留（峰位/渐尖——中距羽列剪影）
  float rosLatE = rosEnv - rosYp; // 去锐锯齿载波（亚像素非身份承重）
  float rosTh = fract(sin(rosR * 17.7 + 3.1) * 43758.5453);
  float rosLeanT = 1.20 + 0.15 * fract(rosTh * 3.7);
  float rosLLt = 0.37 + 0.06 * fract(rosTh * 5.9);
  float rosAspT = 1.30 + 0.30 * fract(rosTh * 4.17);
  float rosHwt = rosLLt / (2.0 * rosAspT);
  vec2 rosDtT = vec2(abs(rosS), (rosT - 0.70) * ${fmt(ROSA_LEAF_ASP)});
  float rosXpT = rosDtT.x * cos(rosLeanT) + rosDtT.y * sin(rosLeanT);
  float rosYpT = abs(rosDtT.y * cos(rosLeanT) - rosDtT.x * sin(rosLeanT));
  float rosVT = clamp(rosXpT / rosLLt, 0.001, 0.999);
  float rosPwT = mix(0.82, 0.98, fract(rosTh * 6.13));
  float rosEnvT = rosHwt * pow(sin(3.14159 * pow(rosVT, rosPwT)), mix(0.62, 1.55, smoothstep(0.25, 0.95, rosVT)));
  float rosTermE = rosEnvT - rosYpT; // 去锐锯齿（同判）
  float rosUseT = step(rosLatE, rosTermE);
  float rosEdge = max(rosRachE, max(rosLatE, rosTermE));
  rosLw = mix(clamp(rosYp / max(rosHw, 0.0001), 0.0, 1.5), clamp(rosYpT / max(rosHwt, 0.0001), 0.0, 1.5), rosUseT);
  rosLv = mix(rosV, rosVT, rosUseT);
  rosLh = mix(rosLh2, rosTh, rosUseT);
  return clamp(rosEdge / 0.026 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

/**
 * Low 档覆盖率（SDF 单一来源第三变体——**椭圆版**：远距「小叶形不可辨」Spec §7
 * 牺牲顺序——去峰位/渐尖塑形两级细化（包络退化 hw·sin(πv) 椭圆）+ 去锐锯齿，
 * 对生槽位/主轴/顶生/lean 与 High 逐字同源——去细节不改形；片元零噪声先天成立）。
 */
const ROS_LEAF_SDF_LOW = /* glsl */ `
float rosLeafAlpha(vec2 rosUv, float rosR, out float rosLw, out float rosLv, out float rosLh, out float rosAx) {
  rosLw = 0.0; rosLv = 0.5; rosLh = 0.0; rosAx = 0.0;
  float rosS = rosUv.x - 0.5;
  float rosT = clamp(rosUv.y / 2.97, 0.001, 0.999);
  float rosRachW = 0.016 * (1.0 - 0.40 * rosT); // 主轴（与 High 逐字同源）
  float rosRachE = rosRachW - abs(rosS);
  rosAx = step(0.0, rosRachE);
  float rosCnt = fract(rosR * 11.13); // 对数统计（与 High 逐字同源——远距羽列档数保留）
  float rosPairs = mix(1.0, 2.0, step(0.47, rosCnt)) + step(0.95, rosCnt);
  float rosStepT = 0.58 / (rosPairs + 0.75);
  float rosJ = clamp(floor((rosT - 0.18) / rosStepT + 0.5), 1.0, rosPairs);
  float rosTk = 0.18 + rosJ * rosStepT;
  float rosLh2 = fract(sin(rosJ * 137.3 + 27.1 + rosR * 9.1) * 43758.5453);
  float rosLean = 0.62 + 0.30 * fract(rosLh2 * 3.17);
  float rosLL = (0.34 + 0.06 * fract(rosLh2 * 5.31)) * (1.12 - 0.06 * (rosPairs - 1.0));
  float rosAsp = 1.30 + 0.40 * fract(rosLh2 * 4.71);
  float rosHw = rosLL / (2.0 * rosAsp);
  vec2 rosDt = vec2(abs(rosS), (rosT - rosTk) * ${fmt(ROSA_LEAF_ASP)});
  float rosXp = rosDt.x * cos(rosLean) + rosDt.y * sin(rosLean);
  float rosYp = abs(rosDt.y * cos(rosLean) - rosDt.x * sin(rosLean));
  float rosV = clamp(rosXp / rosLL, 0.001, 0.999);
  float rosEnv = rosHw * sin(3.14159 * rosV); // 椭圆包络（去峰位/渐尖塑形——远距小叶剪影）
  float rosLatE = rosEnv - rosYp;
  float rosTh = fract(sin(rosR * 17.7 + 3.1) * 43758.5453);
  float rosLeanT = 1.20 + 0.15 * fract(rosTh * 3.7);
  float rosLLt = 0.37 + 0.06 * fract(rosTh * 5.9);
  float rosAspT = 1.30 + 0.30 * fract(rosTh * 4.17);
  float rosHwt = rosLLt / (2.0 * rosAspT);
  vec2 rosDtT = vec2(abs(rosS), (rosT - 0.70) * ${fmt(ROSA_LEAF_ASP)});
  float rosXpT = rosDtT.x * cos(rosLeanT) + rosDtT.y * sin(rosLeanT);
  float rosYpT = abs(rosDtT.y * cos(rosLeanT) - rosDtT.x * sin(rosLeanT));
  float rosVT = clamp(rosXpT / rosLLt, 0.001, 0.999);
  float rosEnvT = rosHwt * sin(3.14159 * rosVT); // 椭圆包络（顶生同判）
  float rosTermE = rosEnvT - rosYpT;
  float rosUseT = step(rosLatE, rosTermE);
  float rosEdge = max(rosRachE, max(rosLatE, rosTermE));
  rosLw = mix(clamp(rosYp / max(rosHw, 0.0001), 0.0, 1.5), clamp(rosYpT / max(rosHwt, 0.0001), 0.0, 1.5), rosUseT);
  rosLv = mix(rosV, rosVT, rosUseT);
  rosLh = mix(rosLh2, rosTh, rosUseT);
  return clamp(rosEdge / 0.026 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

// ── 朵级半重瓣花卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────

/**
 * 花卡结构核心（**T014.10R Step 3b-2：单朵卡心锚定**——gardenia Step 2 首例的
 * 观花族铺开，原「方案 A 平移不变位点阵」废止。Step 1 仲裁确证：花几何发射单朵
 * 近方卡〔ratio 0.9–1.1〕而位点阵从叶卡族「每卡多结构」语义冻结继承——ASP=1/0.85
 * 折算隐含 1 v ≈ 0.85 卡宽 vs 实测 1 v ≈ 0.34 卡宽错配 ~3.4× ⇒ 朵被纵向压扁成
 * 横带 + 每卡 ~3 位点 vs「1 卡 = 1 朵」设计叙事）：rosFSpread = 横向坐标重建保留
 * （s 仍为位心绝对坐标——表面/深度两材质同名同值）；**rosFSite = 朵位锚定卡 uv
 * 中心**——bx = s − s_c（卡内横向坐标；s_c = uv.x 卡心横向锚，几何侧 placement.w
 * 与重建轴逐位同向〔Step 3b-2 右手基修复〕⇒ 卡心处 s = s_c 精确）、by = (t −
 * 4.475)·ASP2（名义折算 1/2.95）、变奏 hash 源 = 散列预处理 fract(s_c·4093.7)
 * （s_c 为 |值| ~5 的 signed 实数——直入 fract(s_c·k) 小系数链分布质量不足；
 * 乘大系数散列后进族内 fract(hm·k) 链，且乘法散列 CPU/GPU 逐位一致无 sin 大参数
 * 差）、present 恒 1（**株级花人口归 3a 挂点路由**〔L4 顶位簇候选末 n 位段〕
 * ——卡级 5% 缺席语义废止：几何每卡一朵已保证，卡级缺席 = 空卡与「1 卡 = 1 朵」
 * 叙事冲突——Step 2 裁定记档）。**零 facVnoise**（inline ALU——深度同源红线）。
 * v 采原始域坐标（v 域 [3.0,5.95] 数值不动——族冻结契约）。
 */
const ROS_FLOWER_SITE = /* glsl */ `
// 横向坐标重建（方案 A 保留）：花卡 uv.u = 卡心横向锚 s_c（T014.10R Step 3b-2 语义升级——原逐卡相位废止；signed 实数，与 aLeafRand 同值双消费），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/花卡宽域中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——卡法线与 UP 非共线为几何侧卡姿态前提；几何 placement.w 与本轴逐位同向〔Step 3b-2 右手基〕；
// 归一分母单源 = ROSA_FLOWER_CARD_W_MID）。表面/深度两材质同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float rosFSpread(vec3 rosFWPos, vec3 rosFWNrm) {
  return dot(rosFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), rosFWNrm))) / ${fmt(ROSA_FLOWER_CARD_W_MID)};
}
// 朵位锚定（T014.10R Step 3b-2 单朵卡心锚定——平移不变位点阵折叠废止）：1 卡 = 1 朵（朵人 = 3a 挂点路由〔L4 顶位簇候选末 n 位段〕）⇒ 位心 = 卡 uv 中心；
// bx = s − s_c（卡内横向坐标）/ by = (t − 4.475)·ASP2（卡心纵向锚 + 名义折算 1/2.95）/ hash 源 = fract(s_c·4093.7) 散列预处理 / present 恒 1（株级花人口归 3a 挂点路由——卡级缺席语义废止）。
vec4 rosFSite(float rosFS, float rosFT, float rosFPh) {
  float rosFHm = fract(rosFPh * 4093.7); // 散列预处理（s_c signed 实数 → [0,1) 变奏 hash 源；乘法散列 CPU/GPU 逐位一致）
  return vec4(rosFS - rosFPh, (rosFT - ${fmt(ROS_FLOWER_V_CENTER)}) * ${fmt(ROS_FLOWER_V_TO_S)}, rosFHm, 1.0);
}
`;

/**
 * 花卡覆盖率（High 全形——**朵级半重瓣双轮场直接驱动 alpha**）：alpha = 双轮并集
 * 瓣形场（位点阵单一来源 rosFSite）；**5 瓣场 cos5θ 复数幂 z→z²→z⁴→z⁵ 正确链**
 * （Re(z⁵)/|z|⁵——viburnum/micromalus 修正链；禁 pittosporum Re(z³) 缺陷式）+
 * **半重瓣双轮**：外轮倒卵瓣场 radO（谷 0.50 + pow0.62 瓣端宽圆）+ **内轮反相波
 * Pin = 1 − Pet**（cos5θ 反相 = 内轮 5 瓣峰错 π/5 相位——零第二套复乘）+ 径向缩
 * kIn 0.55–0.65（内小外大双轮 10 瓣读向）+ **瓣先端凹缺**（pow20 窄带 V 微凹差分
 * 位）+ 朵半径 0.44–0.48（**真比例直绘**：2·Rb ≈ 0.88–0.96 卡宽）。色通道六路
 * （cen 蕊域 / dot 蕊点 / rdl 朵内径向 / var 四端点谱位 / tint 纸质缘 / inr 内轮
 * 深化层）不影响 alpha 形状、只乘色。out 参六通道无条件覆写（X4000 口径——深度
 * 调用以哑元接收）。零 facVnoise（深度同源红线）。
 */
const ROS_FLOWER_ALPHA = /* glsl */ `
float rosFlowerAlpha(vec2 rosFUv, float rosFS, float rosFRand, out float rosFCen, out float rosFDot, out float rosFRdl, out float rosFVar, out float rosFTint, out float rosFInr) {
  rosFCen = 0.0; rosFDot = 0.0; rosFRdl = 0.5; rosFVar = 0.5; rosFTint = 1.0; rosFInr = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float rosFT = rosFUv.y; // 原始域坐标（平移不变场——卡内任意 v 窗口统计等价）
  float rosFPh = rosFUv.x; // 逐卡相位（几何冻结契约——花木族花卡契约）
  vec4 rosFSi = rosFSite(rosFS, rosFT, rosFPh);
  vec2 rosFBp = vec2(rosFSi.x, rosFSi.y); // 朵内坐标（各向同性折算）
  float rosFD = length(rosFBp); // 距点心
  float rosFRb = 0.44 + 0.04 * fract(rosFSi.z * 6.31); // 朵半径 0.44–0.48（真比例直绘——2·Rb ≈ 0.88–0.96 卡宽，物理花径 ⊂ 4–5cm 带）
  // 半重瓣双轮场（免 atan 复数幂 z→z²→z⁴→z⁵ 正确链——Re(z⁵)/|z|⁵ = cos5θ；viburnum/micromalus 修正链，禁 Re(z³) 缺陷式）
  float rosFRot = fract(rosFSi.z * 7.91) * 6.28318; // 逐朵旋转（与存在 hash 去相关）
  float rosFCR = cos(rosFRot);
  float rosFSR = sin(rosFRot);
  vec2 rosFZ = vec2(rosFBp.x * rosFCR + rosFBp.y * rosFSR, rosFBp.y * rosFCR - rosFBp.x * rosFSR); // 朵内旋转
  vec2 rosFZ2 = vec2(rosFZ.x * rosFZ.x - rosFZ.y * rosFZ.y, 2.0 * rosFZ.x * rosFZ.y); // z²
  vec2 rosFZ4 = vec2(rosFZ2.x * rosFZ2.x - rosFZ2.y * rosFZ2.y, 2.0 * rosFZ2.x * rosFZ2.y); // z⁴
  float rosFRe5 = rosFZ4.x * rosFZ.x - rosFZ4.y * rosFZ.y; // Re(z⁵)——正确链终点（非 z³）
  float rosFR2 = max(dot(rosFBp, rosFBp), 0.000001);
  float rosFC5 = rosFRe5 / (rosFR2 * rosFR2 * sqrt(rosFR2)); // cos5θ（五瓣角载波——朵心 0 除守卫）
  float rosFPet = 0.5 + 0.5 * rosFC5; // 外轮五瓣波（峰 = 外瓣心 / 谷 = 瓣间）
  float rosFPin = 1.0 - rosFPet; // 内轮五瓣波（cos5θ 反相 = 内轮瓣峰错 π/5 相位——零第二套复乘；半重瓣核心）
  // 外轮大瓣场 + 瓣先端凹缺（「先端有凹缺」FRPS——pow20 窄带 V 微凹：瓣心 rim 下陷、两翼抬升）
  float rosFRadO = rosFRb * (0.50 + 0.52 * pow(rosFPet, 0.62)) - rosFRb * 0.07 * pow(rosFPet, 20.0); // 倒卵形外瓣（谷 0.50 瓣基 + pow0.62 瓣端宽圆平展——「花瓣倒卵形」双志书）
  // 内轮小瓣场（半重瓣 = 双轮外大内小错相位——径向缩 kIn 0.55–0.65 + 独立凹缺 0.05）
  float rosFKin = 0.55 + 0.10 * fract(rosFSi.z * 8.13); // 内轮径向缩（内轮峰 0.52–0.62 Rb > 外轮谷 0.50 Rb = 10 瓣剪影可辨）
  float rosFRadI = rosFRb * rosFKin * (0.50 + 0.50 * pow(rosFPin, 0.62)) - rosFRb * rosFKin * 0.05 * pow(rosFPin, 20.0);
  float rosFRad = max(rosFRadO, rosFRadI); // 双轮并集轮廓（10 瓣剪影——半重瓣读向）
  // 蕊心残存（半重瓣特征蕊可见——「中央黄蕊群」P2 照片双问）：蕊域 ≪ 内轮谷径 kIn·0.50 Rb（蕊群从双轮心部露出）
  float rosFStR = rosFRb * (0.155 + 0.025 * fract(rosFSi.z * 9.13)); // 蕊域径 0.155–0.180 Rb
  rosFCen = (1.0 - smoothstep(rosFStR * 0.78, rosFStR, rosFD)) * rosFSi.w; // 黄蕊域（色层蕊黄消费）
  // 残存蕊点（花药深点——cos10θ 谐波自 cos5θ 恒等式 8P²−8P+1 导出 pow3 锐化 10 点环，零第二套复乘）
  float rosFRip = 8.0 * rosFPet * rosFPet - 8.0 * rosFPet + 1.0; // cos10θ（P = (1+cos5θ)/2 → 8P²−8P+1 恒等）
  rosFDot = pow(max(rosFRip, 0.0), 3.0) * rosFSi.w; // 蕊点锐化（色层深金点消费）
  rosFRdl = mix(0.5, clamp(rosFD / max(rosFRad, 0.0001), 0.0, 1.0), rosFSi.w); // 朵内径向 0→1（0 = 朵心 → 1 = 瓣缘——纸质缘亮带消费；结构外 0.5 中性）
  // 花色谱四端点谱位（红/粉红/白稀/紫端原种谱——红主读向「月月红」：朵 hash 双通道变奏 → 红带 [0.34,0.78) 主导 ≈56% / 白稀 ≈1.8%〔Step 3b-2 卡偏置通道换散列源后人口微升——原双独立通道 ≈0.6%，同源多系数链为 gardenia 已验收族内范式〕/ 紫端 ≈23%）
  rosFVar = rosFSi.w * clamp(0.60 + (fract(rosFSi.z * 4.71) - 0.5) * 0.80 + (fract(rosFSi.z * 6.31) - 0.5) * 0.40, 0.0, 1.0);
  // 纸质瓣缘（paper-like——hibiscus 谱位延续）：瓣谷微暗（双轮任一瓣峰即亮）+ 缘轻透亮带 + 微皱 cos10θ ±0.03 + 盘外留白深一档
  float rosFMarg = smoothstep(0.78, 0.98, rosFRdl); // 瓣缘轻透亮带（薄纸缘透光读向）
  rosFTint = (mix(0.86, 1.0, pow(max(rosFPet, rosFPin), 0.55)) + 0.06 * rosFMarg + (rosFRip - 0.5) * 0.06 - 0.08 * step(rosFRad, rosFD)) * rosFSi.w + (1.0 - rosFSi.w); // 结构外中性 1.0
  rosFInr = step(rosFRadO, rosFRadI) * rosFSi.w; // 内轮主导层（内轮瓣域——色层微深化消费：双轮层次读向）
  float rosFDisc = mix(-1.0, rosFRad - rosFD, rosFSi.w);
  return clamp(rosFDisc / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（朵缘级——族花卡同档）
}
`;

/**
 * 花卡覆盖率（Mid/Low 简版）：alpha 核心 = **盘级**（Rb·0.90 缓坡圆——影 pass
 * 不吃瓣级账同判，双轮场/蕊点随档去）；色通道降为盘级统计（var 谱位 + **盘级
 * 蕊心黄**〔红盘黄心中距色征——半重瓣蕊读向的盘级保留〕+ 盘级径向）。深度材质
 * 三档同体取用本版。
 */
const ROS_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float rosFlowerAlpha(vec2 rosFUv, float rosFS, float rosFRand, out float rosFCen, out float rosFDot, out float rosFRdl, out float rosFVar, out float rosFTint, out float rosFInr) {
  rosFCen = 0.0; rosFDot = 0.0; rosFRdl = 0.5; rosFVar = 0.5; rosFTint = 1.0; rosFInr = 0.0;
  float rosFT = rosFUv.y;
  float rosFPh = rosFUv.x;
  vec4 rosFSi = rosFSite(rosFS, rosFT, rosFPh);
  vec2 rosFBp = vec2(rosFSi.x, rosFSi.y);
  float rosFD = length(rosFBp);
  float rosFRb = 0.44 + 0.04 * fract(rosFSi.z * 6.31);
  float rosFDiscR = rosFRb * 0.90;
  float rosFDisc = mix(-1.0, rosFDiscR - rosFD, rosFSi.w); // 盘级 alpha（双轮场随档去——影 texel 下不可辨）
  // 盘级色通道（谱位 + 盘级蕊心黄——红盘黄心中距色征；蕊点近景子域随档去；Step 3b-2：卡级偏置通道同式换散列 hash 源）
  rosFVar = rosFSi.w * clamp(0.60 + (fract(rosFSi.z * 4.71) - 0.5) * 0.80 + (fract(rosFSi.z * 6.31) - 0.5) * 0.40, 0.0, 1.0);
  rosFRdl = mix(0.5, clamp(rosFD / max(rosFDiscR, 0.0001), 0.0, 1.0), rosFSi.w);
  rosFCen = (1.0 - smoothstep(rosFDiscR * 0.20, rosFDiscR * 0.34, rosFD)) * rosFSi.w; // 盘级蕊心黄（中距色征——红盘黄心）
  return clamp(rosFDisc / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 三路域路由 + 实心守卫（冠卡影深度材质）：**v < 3.0 复叶整叶卡 SDF
 * 裁切（档内同步：High = 全形 / Mid = 去齿版 / Low = 椭圆版）/ v∈[3.0, 6.0)
 * 花卡 SIMPLE alpha / v ≥ 6.0 皮组实心**（域守卫 + aLeafRand ≡ 0 rand 守卫双
 * 保险——platanus 恒等 attribute 先例）。**不随 preset 分叉**（两卡共享深度链
 * ——foliage 几何下花域分支 = 无害死码，Runtime 跨卡共享一份，koe「深度色无关」
 * 先例同款）。单返回形态 + 声明处初始化（T021.8 X4000 修复口径——初值 1.0 =
 * 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。
 */
const ROS_DEPTH_ALPHA = /* glsl */ `
float rosDepthAlpha(vec2 rosUv, float rosRand) {
  float rosD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；v ≥ 6.0 皮组域 → 守卫方向实心）
  if (rosUv.y < 3.0) {
    float rosDLw = 0.0; float rosDLv = 0.5; float rosDLh = 0.0; float rosDAx = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    rosD = mix(1.0, rosLeafAlpha(vec2(rosUv.x, rosUv.y), rosRand, rosDLw, rosDLv, rosDLh, rosDAx), step(0.0001, rosRand)); // 复叶卡裁切（皮组 rand≡0 双守卫；rand 兼逐卡 hash 源——与表面 vLeafRand 同源）
  } else if (rosUv.y < 6.0) {
    float rosDCen = 0.0; float rosDDot = 0.0; float rosDRdl = 0.5; float rosDVar = 0.5; float rosDTint = 1.0; float rosDInr = 0.0; // 哑元 out 参（色通道哑元——影 pass 不吃瓣级账）
    rosD = mix(1.0, rosFlowerAlpha(vec2(rosUv.x, rosUv.y), rosFSpread(vTreePos, vCardNrm), rosRand, rosDCen, rosDDot, rosDRdl, rosDVar, rosDTint, rosDInr), step(0.0001, abs(rosRand))); // 花卡裁切（SIMPLE 三档同体；T014.10R Step 3b-2：花卡 rand = 卡心横向锚 s_c 为 signed 实数——abs 判零保持皮组 ≡0 双守卫语义，负锚卡不误判实心）
  }
  return rosD;
}
`;

// ── 叶域体（default/foliage 两卡共享骨架——SDF 结构同源，叶色两卡同源冻结）────────

/** 复叶卡头（<map_fragment> 后注入；u = 卡内横向空间坐标 / v 归一 v/2.97——冻结 uv 契约消费；两卡同源） */
const ROS_LEAF_HEAD = /* glsl */ `
// rosa:leaf —— 奇数羽状复叶整叶卡 SDF 裁切 + 暗绿基色 + 新叶红紫卡级键控（复叶卡域 u 卡内横向坐标 + v/2.97 归一——冻结 uv 契约消费；逐卡 hash 源 = vLeafRand；两卡同源）
float rosLw; float rosLv; float rosLh; float rosAx;
float rosAlpha = rosLeafAlpha(vUv, vLeafRand, rosLw, rosLv, rosLh, rosAx);
diffuseColor.a = rosAlpha;
rosCardAlpha = rosAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${v3(leafLinear)}; // 上面暗绿基（绝对赋值——default/foliage 两卡同源）
float rosYoungK = step(0.85, fract(vLeafRand * 3.117 + 0.29)); // 新叶卡级键（15% 卡——"Young leaves are reddish purple" + P1 照片统计档）
diffuseColor.rgb = mix(diffuseColor.rgb, ${v3(newLeafLinear)}, rosYoungK * 0.55); // 新叶红紫调（新生组织红紫谱系——与嫩茎红紫同向）
`;

/** 主轴红紫细位（两卡共享——总叶柄/羽轴的新生组织红紫谱系弱档罩：嫩茎红紫同向） */
const ROS_LEAF_AXIS = /* glsl */ `
diffuseColor.rgb = mix(diffuseColor.rgb, ${v3(twigLinear)} * vec3(1.02, 0.96, 0.94), rosAx * 0.30); // 主轴/叶柄红紫细位（嫩茎红紫谱系同向——弱档罩）
`;

/** 逐小叶变奏（SDF 逐槽 hash：色相两端冷绿↔暖黄绿 ≤10% + 明度 ±6%——暗绿一致性弱摆幅） */
const ROS_LEAF_VAR = /* glsl */ `
float rosHueT = 0.5 + (fract(rosLh * 6.517 + 0.37) - 0.5);
vec3 rosHue = mix(vec3(0.95, 1.00, 1.04), vec3(1.06, 1.04, 0.91), rosHueT);
float rosLuma = 0.93 + 0.13 * fract(rosLh * 4.517 + 0.37);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.26m ≈
 *  丛幅 1/4〔1.5m 档缩频〕；采样偏移与先例去相关） */
const ROS_LEAF_CLUMP = /* glsl */ `
rosClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.63, vTreePos.y - vTreePos.z * 0.66) * 3.8 + vec2(51.3, 45.7));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 0.25m 工程占位锚——圆整
 *  密丛冠基低〔vs nandina cane 疏朗高位〕；1.5m 锚等比；3c 实测同步轮回调位） */
const ROS_LEAF_SHADE = /* glsl */ `
float rosShade = clamp((vTreePos.y - 0.25) / 0.85, 0.0, 1.0); // 丛冠基 ≈0.25m 工程占位（圆整密丛贴地密生——1.5m 档 0.17 挂高比）；带宽 0.85 ≈ 丛高主体带；3c 未出实测占位保留，同步轮回调位见模块头
`;

/** High 专属：羽状脉色层（真羽状脉 vs hibiscus 锦葵科掌状脉差分记档——中脉带 +
 *  侧脉两条自中脉斜伸向外渐细〔羽状 pinnate 读向〕）。纯 ALU。 */
const ROS_LEAF_VEIN = /* glsl */ `
float rosVMid = 1.0 - smoothstep(0.012, 0.055, rosLw); // 中脉带（lw 归一域——平顶加宽）
float rosVLatLane = rosLw - min(1.7 * rosLv, 1.15); // 羽状侧脉斜带（自小叶基斜伸向外——向叶缘渐抬）
float rosVLat = (1.0 - smoothstep(0.028, 0.095, abs(rosVLatLane))) * smoothstep(0.06, 0.14, rosLv) * (1.0 - smoothstep(0.52, 0.70, rosLv)); // 侧脉两条（渐隐不达缘——弱表达）
`;

/** High 专属：合成（叶团乘子 + 羽状脉调制 + **背面淡化 tint**——「下面颜色较浅」
 *  FRPS 直句 presence：两面固有色差唯一族内直句承重位） */
const ROS_LEAF_MUL_HIGH = /* glsl */ `
vec3 rosMul = rosHue * rosLuma * (0.80 + 0.20 * rosShade) * (0.94 + 0.12 * rosClumpR); // shade 地板 0.80（沿先例宏距暗叶可读性口径）
rosMul = mix(rosMul, rosMul * vec3(1.32, 1.20, 1.05), rosVMid * 0.28 + rosVLat * 0.18); // 中脉身份层 + 羽状侧脉弱层（淡绿亮读向）
rosMul *= mix(vec3(1.0), vec3(1.14, 1.16, 1.03), 1.0 - float(gl_FrontFacing)); // 下面颜色较浅（FRPS 直句——背面淡化 tint：亮度抬升 + 微黄移）
diffuseColor.rgb *= rosMul;
`;

/** Mid/Low：合成（去叶团/脉——叶团乘子均值化消去，值噪声均值 0.5 精确保均；
 *  背面淡化 tint 保留〔直句承重不随档去〕） */
const ROS_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 rosMul = rosHue * rosLuma * (0.80 + 0.20 * rosShade); // Mid/Low：叶团乘子均值化消去
rosMul *= mix(vec3(1.0), vec3(1.14, 1.16, 1.03), 1.0 - float(gl_FrontFacing)); // 下面颜色较浅（直句承重全档保留）
diffuseColor.rgb *= rosMul;
`;

// ── 花域体（default 卡专属段）────────────────────────────────────────────────────

/** 花域头（alpha 调用——方案 A 横向重建；High/Mid/Low 同体——档差在 rosFlowerAlpha 变体） */
const ROS_FLOWER_HEAD = /* glsl */ `
// rosa:flower —— 朵级半重瓣花卡 SDF 裁切（方案 A 横向重建 + 卡心锚定〔T014.10R Step 3b-2〕——v∈[3.0,5.95] 花卡域，冻结 v 契约消费；u = 卡心横向锚 s_c）
float rosFCen; float rosFDot; float rosFRdl; float rosFVar; float rosFTint; float rosFInr;
float rosFAlpha = rosFlowerAlpha(vUv, rosFSpread(vTreePos, vCardNrm), vLeafRand, rosFCen, rosFDot, rosFRdl, rosFVar, rosFTint, rosFInr);
diffuseColor.a = rosFAlpha;
rosCardAlpha = rosFAlpha; // 跨 include 域变量（透光消费）
rosFWarmM = (1.0 - rosFCen) * (1.0 - smoothstep(0.06, 0.34, rosFVar)); // 白端短波吸收罩（T014.10R Step 3b-2——跨 include 域变量）：瓣面全量 × 谱位白端权重——白稀端〔var<0.06〕满幅 + 粉端〔0.06–0.34〕弱权渐消 + 红/紫端零染〔结构性免疫：红/紫 albedo 掩盖天空蓝谱〕；蕊心黄域〔rosFCen〕不经此路；叶域不进本分支恒 0
`;

/** 花域色合成（**四端点花色谱红主导 → 内轮深化 → 纸质缘 tint → 蕊心黄域+蕊点**
 *  ——三档同体；色锚常量 = ROSA_PRESET_COLOR_ANCHORS 单源直进 GLSL 绝对赋值；
 *  **瓣基无洋红眼**〔vs hibiscus f. amplissimus——本种无直句，absence 锁〕） */
const ROS_FLOWER_COLOR = /* glsl */ `
// 花色谱四端点（白稀 #f6f3ee / 粉红 #efa8b8 / 红 #c03040 主读向 / 紫 #93487b——原种谱三段 mix 链；朵谱位 = 卡级偏置 + 朵 hash 混合变奏，红带主导）
vec3 rosFCol = mix(mix(${v3(flowerWhiteLinear)}, ${v3(flowerPinkLinear)}, smoothstep(0.06, 0.32, rosFVar)), mix(${v3(flowerRedLinear)}, ${v3(flowerPurpleLinear)}, smoothstep(0.78, 0.96, rosFVar)), smoothstep(0.34, 0.70, rosFVar));
rosFCol *= mix(vec3(1.0), vec3(0.93, 0.86, 0.89), rosFInr * 0.30); // 内轮微深化（半重瓣双轮层次读向——内轮瓣常深一档）
rosFCol *= vec3(rosFTint); // 纸质缘（瓣谷微暗 + 缘轻透亮带 + cos10θ 微皱——High；Mid/Low 恒 1.0 中性）
rosFCol = mix(rosFCol, ${v3(stamenLinear)} * mix(vec3(1.0), vec3(0.78, 0.60, 0.40), rosFDot), rosFCen * 0.82); // 蕊心残存（黄蕊域 + 花药深金点——半重瓣特征蕊可见）
diffuseColor.rgb = rosFCol;
`;

/** 背光透射·default（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调
 *  映射管线）。花域 **0.19 纸质瓣透**（值域链：肉质厚瓣带 0.14–0.15 < 纸质瓣
 *  0.19 < 薄革质 0.24——hibiscus 纸质瓣谱位直接延续）+ 暖白粉透光色；叶域
 *  **0.27 草本半光泽独立值**（薄革质 0.24 < rosa 0.27 < 纸质 0.31——「常带
 *  光泽」草本叶介于革质与纸质间）+ 绿黄透光色。 */
const ROS_TRANSLUCENCY_DEFAULT = /* glsl */ `
// rosa:canopy —— 背光透射（v 域双分支）：花 0.19 纸质瓣透（暖白粉——薄纸瓣逆光）/ 叶 0.27 草本半光泽（绿黄光晕）
#if NUM_DIR_LIGHTS > 0
  float rosBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float rosTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.917 + 0.37); // 逐卡透光强度变奏（叶域——main 顶层声明：跨 include 域可见）
  if (vUv.y >= 3.0) {
    outgoingLight += vec3(0.97, 0.89, 0.91) * directionalLights[0].color * pow(rosBackF, 3.0) * rosCardAlpha * 0.19; // 纸质瓣透（暖白粉——paper-like 逆光读向）
  } else {
    outgoingLight += vec3(0.50, 0.86, 0.34) * directionalLights[0].color * pow(rosBackF, 3.0) * rosTransVar * rosCardAlpha * 0.27;
  }
#endif
`;

/** foliage 版透射（叶域 only——花域分支不编译） */
const ROS_TRANSLUCENCY_FOLIAGE = /* glsl */ `
// rosa:canopy:foliage —— 背光透射（叶域 only——foliage 卡零花卡）
#if NUM_DIR_LIGHTS > 0
  float rosBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float rosTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.917 + 0.37);
  outgoingLight += vec3(0.50, 0.86, 0.34) * directionalLights[0].color * pow(rosBackF, 3.0) * rosTransVar * rosCardAlpha * 0.27;
#endif
`;

// ── 花域 alphatest fwidth 距离侵蚀补偿（T014.10R Step 3a→3b-2 观花族铺开——default canopy 专属）────

/**
 * alphatest_fragment 花域补偿替换块（A2C 分支域限定改写——gardenia
 * GARD_ALPHATEST_FLOWER_COMP 直搬）：three r0.186 原式 smoothstep(alphaTest,
 * alphaTest + fwidth(α), α) 的窗以 0.5 为下阈、随 fwidth 上展——小花（M8/2m
 * 花径 8–37px）时 2×2 quad 跨越整个 SDF 坡（坡宽 0.03 卡内单位 ≈ 0.4–1.1px）
 * ⇒ quad 级 w = fwidth(α) ≈ 1–2 ⇒ 瓣内平区 α=1 的输出覆盖率被压到 0.16–0.26
 * ——α_out 作为 MSAA 覆盖率 resolve 后花色被背景稀释 = 天空幽灵。
 *
 * 补偿（**花域 vUv.y ≥ 3.0 域限定**——冻结 v 契约）：**对称窗 + 窗宽钳 1**
 * smoothstep(0.5−0.5·w', 0.5+0.5·w', α)，w' = min(w, 1.0)——① 平区 α=1 恒满
 * 覆盖（远距恢复）；② 边缘 α=0.5 恒窗中心 = 影 pass 硬阈中心（Color/Depth 裁切
 * 语义一致性改善）；③ AA 带屏宽 ≤1px（钳位只作用于 w>1 的远距亚像素花）。叶域
 * （vUv.y < 3.0）保持 r0.186 原式逐位。fwidth 在顶层均匀控制流求值（域路由用
 * mix/step 非 if）；`#else` 硬阈分支 = 原版逐位。注入方式：applyTreeFadeDither
 * 之后的第三层 hook 包装（fade 注入锚 alphatest_fragment 行 append-only 先行
 * 保留，本层随后替换——顺序结构性；详见 gardenia 同名块）。**default 三档专属**
 * （foliage 花域分支不编译、vUv.y 恒 < 3.0；bark 无 alphaTest；深度材质走 #else
 * 硬阈——影 pass 无 A2C 无侵蚀零改动）。缓存键追加 +fat。
 */
const ROS_ALPHATEST_FLOWER_COMP = /* glsl */ `
#ifdef USE_ALPHATEST
  #ifdef ALPHA_TO_COVERAGE
    float rosFwRaw = fwidth(diffuseColor.a);
    float rosFwAA = min(rosFwRaw, 1.0); // 窗宽钳 1（AA 带屏宽 ≤1px 的物理上界——w>1 仅远距亚像素花）
    diffuseColor.a = mix(
      smoothstep(alphaTest, alphaTest + rosFwRaw, diffuseColor.a), // 叶域：r0.186 原式逐位（vUv.y < 3.0——叶卡 AA 零影响）
      smoothstep(alphaTest - 0.5 * rosFwAA, alphaTest + 0.5 * rosFwAA, diffuseColor.a), // 花域：对称窗（vUv.y ≥ 3.0——平区恒满覆盖 + 边缘恒半覆盖）
      step(3.0, vUv.y)); // 冻结 v 契约域路由（非 if——fwidth 顶层均匀控制流）
    if (diffuseColor.a == 0.0) discard;
  #else
    if (diffuseColor.a < alphaTest) discard;
  #endif
#endif
`;

/** 花域补偿缓存键后缀（T014.10R Step 3b-2——program 内容变化即键变） */
const ROS_ALPHATEST_COMP_KEY = '+fat';

// ── 花域白端短波吸收（T014.10R Step 3b-2——default canopy 专属第四层 hook）────

/**
 * 白瓣短波吸收注入块（gardenia GARD_FLOWER_WARM_ABSORB 同式直搬——`<lights_fragment_end>`
 * 行后 append，include 行保留）：花域白端罩 rosFWarmM（ROS_FLOWER_HEAD 赋值——
 * 跨 include 域变量）上对 reflectedLight.**indirectDiffuse + indirectSpecular**
 * （镜面同罩）施短波吸收/暖白环境响应 ramp **vec3(1.8, 0.7, 0.16)**（day 天空
 * IBL 蓝谱的白花资产材质面暖白恢复——幅度依据 = gardenia Step 3b-1 会话实测
 * 〔间接 linear b 分量 4× 直射——暖白化必须同时补 r/g〕，族内同一天空基线同
 * ramp；物理叙事：纸质薄瓣透光散射的短波吸收端）。**rosa 域限定**：罩 =
 * 瓣面 × 谱位白端权重（ROS_FLOWER_HEAD 行注释）——白稀端满幅 + 粉端弱权 +
 * **红/紫端零染**（红/粉深/紫 albedo 对蓝谱吸收掩盖同问题，结构性免疫——不铺
 * 记档）；蕊心黄域不经此路；叶域罩恒 0。**default 三档专属**（foliage 花域
 * 分支不编译 + rosFWarmM 声明不进 foliage 程序；bark/深度纯色路零涉——深度链
 * 零改动）。直射两项零触碰。缓存键 '+warm'（default 三档 → +dither+fat+warm）。
 */
const ROS_FLOWER_WARM_ABSORB = /* glsl */ `
// rosa 白端短波吸收（T014.10R Step 3b-2）——花域白端罩 rosFWarmM 上间接光（漫射主账 + 镜面同罩）短波衰减（day 天空 IBL 蓝谱的白/粉端暖化恢复；红/紫端罩恒 0 零影响）
reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, reflectedLight.indirectDiffuse * vec3(1.8, 0.7, 0.16), rosFWarmM);
reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, reflectedLight.indirectSpecular * vec3(1.8, 0.7, 0.16), rosFWarmM);
`;

/** 白端短波吸收缓存键后缀（T014.10R Step 3b-2——program 内容变化即键变） */
const ROS_WARM_ABSORB_KEY = '+warm';

// ── 枝干（组 0）配方主体（<map_fragment> 后注入）──────────────────────────────────

/** 枝干域：平滑低纹理微变 ±4%（High/Mid 共用——皮语言不立号第六例的工程处理：
 *  皮孔/剥落全源零句 Unknown + 皮刺不建模〔裁定 4——零刺几何零刺色层〕；
 *  Low 保留面的唯一采样） */
const ROS_BARK_TONE = /* glsl */ `
float rosTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(83.1, 47.9)); // 平滑低纹理微变 ±4%（皮不立号第六例——零皮孔零横纹零剥落零纵裂零皮刺）
`;

/** 枝龄 v 域三段门控（三档共用——euonymus 首例法第六消费者·**上两段点三区间
 *  首例**：嫩红紫→绿→褐——NC State "reddish purple → green → brown" 三段谱
 *  直句；冻结编码：皮管 v∈[6,7)，v = 6.0 + ageNorm·0.97〔老 0 → 嫩 1〕——3a
 *  枝龄映射契约；段点 g1 = 6.30/6.44〔褐→绿，中点 6.37〕+ g2 = 6.58/6.72
 *  〔绿→嫩红紫，中点 6.65〕——谱系第六式三段〔先例均两段式〕） */
const ROS_BARK_AGE = /* glsl */ `
float rosAgeG1 = smoothstep(6.30, 6.44, vUv.y); // 段点一：褐 → 绿（v∈[6.0,6.37) 褐 ↔ v∈[6.37,6.65) 绿）
float rosAgeG2 = smoothstep(6.58, 6.72, vUv.y); // 段点二：绿 → 嫩红紫（v∈[6.65,6.97] 红紫嫩端——族内首例）
`;

/** High：合成（三段枝龄色分置 + 平滑微变 + 基部弱暗化） */
const ROS_BARK_MUL = /* glsl */ `
vec3 rosBarkMul = mix(${v3(oldStemLinear)}, ${v3(midStemLinear)}, rosAgeG1); // 褐 → 绿（第一段）
rosBarkMul = mix(rosBarkMul, ${v3(twigLinear)}, rosAgeG2); // 绿 → 嫩红紫（第二段——三段链完成）
rosBarkMul *= vec3(0.96 + 0.08 * rosTone); // 平滑低纹理微变 ±4%
rosBarkMul *= mix(vec3(1.0), vec3(0.92, 0.91, 0.90), (1.0 - smoothstep(0.10, 0.60, vTreePos.y)) * 0.35); // 基部弱暗化（多干近地 0.10–0.60m 带——1.5m 锚等比，低调弱档）
diffuseColor.rgb *= rosBarkMul;
`;

/** Mid：合成（三段分置 + 平滑微变——基部暗化随档去；中距身份 = 枝龄三段色分置） */
const ROS_BARK_MUL_MID = /* glsl */ `
vec3 rosBarkMul = mix(${v3(oldStemLinear)}, ${v3(midStemLinear)}, rosAgeG1);
rosBarkMul = mix(rosBarkMul, ${v3(twigLinear)}, rosAgeG2);
rosBarkMul *= vec3(0.96 + 0.08 * rosTone);
diffuseColor.rgb *= rosBarkMul;
`;

/** Low：合成（三段分置三档保留——远距剪影项「冠缘红紫嫩枝 vs 绿枝 vs 褐干」；色调均值化，零噪声采样） */
const ROS_BARK_MUL_LOW = /* glsl */ `
vec3 rosBarkMul = mix(${v3(oldStemLinear)}, ${v3(midStemLinear)}, rosAgeG1); // 色调均值化（±4% 微变远距不可辨；三段分置 = 结构剪影项三档保留）
rosBarkMul = mix(rosBarkMul, ${v3(twigLinear)}, rosAgeG2);
diffuseColor.rgb *= rosBarkMul;
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（奇数羽状复叶整叶卡 + 朵级半重瓣花卡双域 v 路由——**族内首例半重瓣
 * 档 + 复叶第二例**）。preset 双路由（冻结接口）：缺省/'default'/未知 id =
 * default **盛花绿叶同放身份卡**（连续花期盛花统计态——双域全配方：v∈[3.0,5.95]
 * 花卡〔朵位点阵 + 半重瓣双轮场 cos5θ 正确链 + 内轮反相 0.55–0.65 + 瓣先端凹缺
 * + 蕊心黄域/蕊点 + 四端点色谱红主导 + 纸质缘〕+ v∈[0,2.97] 复叶卡〔与 foliage
 * 逐字同源——叶色两卡同源〕）；'foliage' = 无花绿叶态（叶域 only——花域分支
 * 不编译 = 材质键控兜底；花卡零人口由几何保证）。level 分档（缺省 'high'）：
 * Mid = 花域 SIMPLE（盘级 + 盘级蕊心黄——红盘黄心中距色征）+ 叶 SDF 去齿版
 * （对生槽位剪影保留——中距身份 = 羽状复叶层叠）+ 去脉/叶团（透射 High/Mid
 * 保留——逆光绿晕中距读向）；Low = 花域 SIMPLE + 叶 SDF 椭圆版（去包络塑形
 * ——远距羽列剪影）+ 去透射，片元零噪声。风动三档两卡同源不动（档间/卡间风
 * 相位一致 = 身份一致；快颤两档经 uv.y 域 3.0 阈值卡种路由——花卡 aBend 契约
 * 实值快颤档）。
 * 底参：default 基色 ROSA_FLOWER_RED_COLOR 红（default 主读向「月月红」——记账
 * 位，GLSL 域内四端点谱绝对赋值）/ foliage ROSA_LEAF_CARD_COLOR 暗绿 / m 0 /
 * r **0.48 草本光泽档**（「常带光泽」非革质——革质光亮带 0.44–0.48 上沿邻位
 * 记档；花域 0.68 纸质瓣亚光经 roughnessmap 注入域覆写）/ DoubleSide（卡面双面
 * 可见——**背面淡化 tint**：下面颜色较浅 FRPS 直句 + 背面糙度 +0.06〔两面表达
 * 唯一族内直句承重位〕）/ alphaTest 0.5 + alphaToCoverage（SDF 裁切）。构造色
 * 为记账位（GLSL 域内绝对赋值）。
 */
export function createRosaCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: RosaMaterialPresetId = preset === 'foliage' ? 'foliage' : 'default';
  const isDefault = presetId === 'default';
  const material = new THREE.MeshStandardMaterial({
    color: isDefault ? ROSA_FLOWER_RED_COLOR : ROSA_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = 本文件单源定档）
    metalness: 0,
    roughness: 0.48, // 草本光泽档（「常带光泽」——革质光亮带上沿邻位；花域 0.68 经 roughnessmap 注入覆写）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime }; // 材质级（TimeUniformService 扫描面）
  const leafSdf = level === 'low' ? ROS_LEAF_SDF_LOW : level === 'mid' ? ROS_LEAF_SDF_MID : ROS_LEAF_SDF; // SDF 三变体（全形 / 去齿 / 椭圆）
  const flowerAlpha = level === 'high' ? ROS_FLOWER_ALPHA : ROS_FLOWER_ALPHA_SIMPLE; // 半重瓣双轮场只在近景 High
  const leafBody = level === 'high'
    ? ROS_LEAF_HEAD + ROS_LEAF_AXIS + ROS_LEAF_VAR + ROS_LEAF_CLUMP + ROS_LEAF_SHADE + ROS_LEAF_VEIN + ROS_LEAF_MUL_HIGH
    : ROS_LEAF_HEAD + ROS_LEAF_AXIS + ROS_LEAF_VAR + ROS_LEAF_SHADE + ROS_LEAF_MUL_SIMPLE; // Mid/Low 同体（档差在 SDF / 透光注入；背面 tint 两体均保留）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl·roughness·lights 消费——块外声明防作用域遮蔽）；
  // rosFWarmM 仅 default（T014.10R Step 3b-2 白端短波吸收罩——花域分支赋值 / lights_fragment_end 后消费；
  // foliage 无花域分支零消费零声明 = 程序零花域痕迹）
  const domainVars = isDefault
    ? 'float rosCardAlpha = 1.0; float rosClumpR = 0.5; float rosFWarmM = 0.0; // 透光 alpha / 叶团 / 白端短波吸收罩（Step 3b-2——叶域恒 0）\n'
    : 'float rosCardAlpha = 1.0; float rosClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isDefault
    ? /* glsl */ `
// rosa:canopy —— 双域 v 路由（花卡域 v∈[3.0,5.95] + 复叶卡域 v∈[0,2.97]——冻结 v 契约消费；盛花绿叶同放身份卡〔连续花期盛花统计态——朵级时相零承诺〕；花卡 u = 逐卡相位〔花木族契约〕+ 方案 A 横向重建 / 复叶卡 u = 卡内空间坐标〔族级契约〕——两卡种 uv 契约分立）
${domainVars}if (vUv.y >= 3.0) {
${ROS_FLOWER_HEAD}${ROS_FLOWER_COLOR}
} else {
${leafBody}
}`
    : /* glsl */ `
// rosa:canopy:foliage —— 叶域 only（无花绿叶态——花卡零人口由几何保证，花域分支不编译 = 材质键控兜底；叶域 GLSL 与 default 逐字同源——叶色两卡同源冻结；u = 卡内横向坐标〔族级契约〕）
${domainVars}${leafBody}`;
  // 背面糙度差（+0.06「常带光泽上面」的下面端）全档保留——直句承重不随档去（vs hibiscus foliage Mid/Low 无注入的差异记档）
  const leafRoughHigh = 'clamp(0.48 + (rosClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.06, 0.05, 1.0)';
  const leafRoughSimple = 'clamp(0.48 + (1.0 - float(gl_FrontFacing)) * 0.06, 0.05, 1.0)';
  const roughness = isDefault
    ? (level === 'high'
      ? `if (vUv.y >= 3.0) {
  roughnessFactor = 0.68; // 纸质瓣亚光（paper-like——微糙于叶面：薄纸瓣面漫射读向）
} else {
  roughnessFactor = ${leafRoughHigh}; // 叶域：叶团糙度 + 背面微糙 +0.06（下面较浅端——上面光泽下面哑）
}`
      : `if (vUv.y >= 3.0) {
  roughnessFactor = 0.68; // 纸质瓣亚光（Mid/Low 花域）
} else {
  roughnessFactor = ${leafRoughSimple}; // Mid/Low 叶域（叶团项随段去——两面糙度差保留）
}`)
    : (level === 'high'
      ? `roughnessFactor = ${leafRoughHigh}; // 叶域：叶团糙度 + 背面微糙（foliage High）`
      : `roughnessFactor = ${leafRoughSimple}; // Mid/Low 叶域（叶团项随段去——两面糙度差保留）`);
  const transl = isDefault ? ROS_TRANSLUCENCY_DEFAULT : ROS_TRANSLUCENCY_FOLIAGE;
  // 顶点/片元声明段预拼装（isDefault 分支——花域 varying/函数不进 foliage 程序：vCardNrm 零重建链）
  const vCardNrmDecl = isDefault ? 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n' : '';
  const vCardNrmAssign = isDefault ? 'vCardNrm = normal;\n' : '';
  const flowerFuncs = isDefault ? `${ROS_FLOWER_SITE}\n${flowerAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${ROS_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽/花卡横向重建消费面（风前 position——图案不随风游走）
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${ROS_WIND}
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
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <roughnessmap_fragment>',
      `#include <roughnessmap_fragment>
${roughness}`,
    );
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
  material.customProgramCacheKey = () => `rosa:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  if (isDefault) {
    // T014.10R Step 3b-2：花域 A2C fwidth 距离侵蚀补偿（第三层 hook——fade append-only
    // 先行保留 include 行，本层随后替换为 ROS_ALPHATEST_FLOWER_COMP；见该块头注的
    // 顺序论证与域限定。default 三档全注入〔Mid/Low 花域 SIMPLE 同 0.03 坡宽同侵蚀〕）
    const fadeHook = material.onBeforeCompile;
    const fadeKeyFn = material.customProgramCacheKey as () => string;
    const fadeBaseKey = fadeKeyFn.call(material); // rosa:canopy[:level]+dither
    material.onBeforeCompile = (shader, renderer) => {
      fadeHook.call(material, shader, renderer); // fade 注入先行（append-only——本层替换目标因此存在）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <alphatest_fragment>',
        ROS_ALPHATEST_FLOWER_COMP,
      );
    };
    material.customProgramCacheKey = () => `${fadeBaseKey}${ROS_ALPHATEST_COMP_KEY}`;
    // T014.10R Step 3b-2：白端短波吸收（第四层 hook——lights 注入 + 键 +warm；见
    // ROS_FLOWER_WARM_ABSORB 块头注。default 三档全注入：Mid/Low 花域 SIMPLE 同一
    // 天空 IBL 蓝谱暴露——白端罩在 ROS_FLOWER_HEAD 层三档同式）
    const fatHook = material.onBeforeCompile;
    const fatKeyFn = material.customProgramCacheKey as () => string;
    const fatBaseKey = fatKeyFn.call(material); // rosa:canopy[:level]+dither+fat
    material.onBeforeCompile = (shader, renderer) => {
      fatHook.call(material, shader, renderer); // 前层注入先行（各层锚点独立——append 无序依赖）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
${ROS_FLOWER_WARM_ABSORB}`,
      );
    };
    material.customProgramCacheKey = () => `${fatBaseKey}${ROS_WARM_ABSORB_KEY}`;
  }
  return material;
}

/**
 * 枝干材质（组 0）：**皮语言不立号第六例维持 + 皮刺不建模**（裁定 4——密度种内
 * 全域无典型档 + 亚像素：零刺几何零刺色层，absence 锁）。**枝龄 v 域三段门控色
 * 分置（euonymus 首例法第六消费者·上两段点三区间首例）**：v∈[6.0,6.37) 褐
 * 0x7d6a5e（"then brown" 老端）↔ v∈[6.37,6.65) 绿 0x5e7a4c（"turns…to green"
 * 中段）↔ v∈[6.65,6.97] 嫩红紫 0x8f4f5b（"very attractive reddish purple" 嫩端
 * ——**第六式三段谱**：先例均两段式；色端 = ANCHORS.oldStem/stemGreen/twig 单源；
 * 3a 枝龄映射 v = 6.0 + ageNorm·0.97）+ 平滑微变 ±4% + 基部弱暗化（High 低调
 * 弱档——1.5m 锚等比带 0.10–0.60m）。**零皮孔/横纹/剥落/纵裂/皮刺**（全源零句
 * Unknown + 裁定 4——absence 锁）；苔藓/地衣不做。level 分档（缺省 'high'）：
 * Mid 去基部暗化（三段分置保留——中距身份）；Low 色调均值化 + 三段分置保留
 * （远距剪影项），零噪声采样。风动 = 整丛缓摆与卡同公式同相位（aBend 恒 0 快颤
 * 层天然不作用）。**枝干不随 preset（两卡同渲枝干——几何级分源归 3a，皮面跨卡
 * 恒等）**；无 roughness 注入（茎面质地带无直句——底参 0.66 Unknown 工程档承载）。
 * 底参：oldStem 褐 #7d6a5e（记账位——GLSL 域内三段分置绝对赋色；本文件单源）/
 * m 0 / r 0.66 Unknown 工程档（茎面质感无直句——vs nandina 0.64 光滑直句 /
 * hibiscus 0.68 星状毛端记档差分）/ FrontSide（皮管闭合实体——无裁切无
 * alphaTest）。
 */
export function createRosaBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: ROSA_OLD_STEM_COLOR, // 褐（记账位——GLSL 三段分置绝对赋色；本文件单源）
    metalness: 0,
    roughness: 0.66, // Unknown 工程档（茎面质感带无直句——不编造光滑/毛面端）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 枝龄域 = 皮管 uv（u=环绕一周、v∈[6,7) 枝龄编码）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime };
  const barkBody = level === 'low'
    ? ROS_BARK_AGE + ROS_BARK_MUL_LOW // Low：零噪声采样（三段分置保留）
    : level === 'mid'
      ? ROS_BARK_TONE + ROS_BARK_AGE + ROS_BARK_MUL_MID
      : ROS_BARK_TONE + ROS_BARK_AGE + ROS_BARK_MUL;
  const body = `${barkBody}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${ROS_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${ROS_WIND}`,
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
  material.customProgramCacheKey = () => `rosa:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：rosDepthAlpha 三路域路由
 * （**v < 3.0 复叶整叶卡 SDF〔档内同步：High = 全形 / Mid = 去齿版 / Low =
 * 椭圆版〕/ v∈[3.0, 6.0) 花卡 SIMPLE alpha / v ≥ 6.0 皮组实心**——域 + rand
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
export function createRosaCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（双卡种 + 皮组域路由）
  const leafSdf = level === 'low' ? ROS_LEAF_SDF_LOW : level === 'mid' ? ROS_LEAF_SDF_MID : ROS_LEAF_SDF; // 档内与表面一致（全形 / 去齿 / 椭圆）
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
${ROS_FLOWER_SITE}
${ROS_FLOWER_ALPHA_SIMPLE}
${ROS_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = rosDepthAlpha(vUv, vLeafRand); // 三路域路由：v<3.0 复叶 SDF / v∈[3,6) 花卡 SIMPLE / v≥6.0 皮组实心（双守卫）`,
    );
  };
  material.customProgramCacheKey = () => `rosa:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（bark / canopy / canopyDepth 为 3a 侧声明的冻结件名——契约序 [枝干, 冠卡] 归 asset 入口 build） */
export interface RosaMaterialsBundle {
  bark: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildRosaMaterials(level, preset) → { bark; canopy; canopyDepth }`）。
 * (level, preset) 路由序沿家族先例 createXxx(level, preset) 形态收拢：canopy 随
 * preset 双路由（default/foliage——default = 盛花双域全配方 / foliage = 叶域
 * only 键控兜底；叶 SDF 与叶色跨 preset 恒同）；bark 无 preset 参（枝干不随卡
 * ——两卡同渲枝干，几何级分源归 3a）；canopyDepth 不随 preset 分叉（两卡共享
 * 深度链——foliage 几何下花域分支 = 无害死码）。每次调用三件全部 new（D17
 * 所有权随调用移交，禁止模块级共享对象——缓存 dispose 语义）；level 缺省
 * 'high'。
 */
export function buildRosaMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): RosaMaterialsBundle {
  return {
    bark: createRosaBarkMaterial(level),
    canopy: createRosaCanopyMaterial(level, preset),
    canopyDepth: createRosaCanopyDepthMaterial(level),
  };
}
