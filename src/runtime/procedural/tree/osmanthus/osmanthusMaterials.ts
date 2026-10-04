/**
 * runtime/procedural/tree/osmanthus/osmanthusMaterials —— 桂花
 * （*Osmanthus fragrans* (Thunb.) Lour.〔FRPS 61:107 条目 21「木犀（桂花·通称）」〕，
 * asset_tree_osmanthus）冠卡（腋生花簇卡 + 成叶双域）/ 皮 / 冠卡影深度材质
 * （T013.8 Step 3b，阔叶族第二十二材质实例——**花木族第八成员·§3 原批末位 + 木犀科
 * 首例〔族内第三科——与库内女贞 ligustrum 同科异属跨族对位〕+ 秋花轴首例〔9–10 月〕
 * + 常绿花木首例〔前七成员全落叶——default 即常绿身份卡〕+ 花冠 4 裂第三值〔5/6 后〕
 * + 团簇卡第四消费者〔紧凑档〕+ 花极小亚像素档〔3–4mm 族内最小端——朵级统计承载〕
 * + 香花身份视觉代理〔簇级/冠级承载记档〕+ 皮第 19 语言同系变体跨属第三例**）。
 *
 * 职责：复制 lagerstroemia/spectabilis 先例已验收的配方方法（onBeforeCompile 注入
 * 工厂全套纪律：replaceOnce 缺失即抛 / customProgramCacheKey 必写且键唯一 / 原生
 * chunk 原句保留后追加 / <color_fragment> 绝不触碰），物种配方按桂花自己的 Reference
 * Spec 换装——Spec docs/research/osmanthus-reference.md **1.0**（任务书锚点 1.0，
 * 开工前已校验一致；生产一律以「消费摘要」区为准，花簇/叶/皮色值域下钻 §5）。
 *
 * 【与几何侧的冻结接口（主代理简报冻结，不得偏离）】
 *   - 三工厂签名：createOsmanthusCanopyMaterial(level, preset) /
 *     createOsmanthusBarkMaterial(...) / createOsmanthusCanopyDepthMaterial(...)
 *     => MeshStandardMaterial / MeshDepthMaterial；每次调用全部 new（D17）。
 *     **双卡双路由（cerasifera 型第五例——花叶同放型）**：default = 常绿深绿满冠
 *     长季主视觉相（叶域 only 配方，花域分支不编译——**常绿身份 = 秋冬亦绿冠，
 *     族内前七成员 default 均落叶长季相，本资产 default 即常绿身份卡**）；
 *     blossom = 秋季花叶同放混布相（v 域双分支全配方——**成叶同域零键控**〔常绿 +
 *     秋花 ⇒ 花期满冠成叶必然 + 腋生簇挂成叶叶腋——无幼叶相无裸枝开花态，
 *     lagerstroemia 先例直接对位〕）；缺省/'default'/未知 id → default；
 *     'blossom' → blossom。远景 canopy 快颤两档取**叶档**（default 零花卡——
 *     镜像转录第五例，注册面归 3c）。
 *   - **色锚六值（冻结接口①——单源 = osmanthusShapeProfile 的
 *     OSMANTHUS_PRESET_COLOR_ANCHORS import 消费**〔Step 2 已交付，六值与简报冻结值
 *     逐位一致；禁手写十六进制禁双写〕）：flower 开花黄白端 0xe6e1b4（R−G=**5**、
 *     R−B=**50**——照片双问 A 帧武汉淡黄白簇直录；**谱系链第九点 = 淡黄-金黄系
 *     族内首黄端——白/粉/紫三带外新带**）/ flowerGold 开花金黄端 0xe1b464（R−G=**45**、
 *     R−B=**125**——双问 B 帧嘉兴金黄簇带中值定档；朵级 hash 黄白/金黄子域深端）/
 *     leaf 常绿深绿直锚 0x38683a（三源「lustrous/glossy, dark green」——族内成叶色
 *     罕见有直句锚）/ bark 干皮基灰褐 0x8d8a85（FRPS「树皮灰褐色」唯一种级直句）/
 *     crownLeaf 远距冠深绿 0x496b4b + crownBlossom 远距绿冠白点混相 0x889975
 *     （3c CROWN_PRESETS 双卡两行消费面，材质 GLSL 零消费——多处同源锚点）。
 *   - **uv 帧域契约（族冻结逐字镜像——冻结接口②；本实现零偏离）**：花簇卡 uv.u =
 *     逐卡相位（**不得当横向空间坐标用**——011.6 缺陷根因）；横向重建方案 A：
 *     s = dot(风前 position, normalize(cross(UP, 卡法线)))/卡宽域中值（卡宽域中值 =
 *     OSMANTHUS_FLOWER_CLUSTER_CARD 单源派生 = 0.07m〔cardWidthMin 0.05 + span
 *     0.04/2〕）。**v 域分配：花簇卡域 v∈[0.0,6.0) / 叶卡域 v∈[6.0,7.0)——材质域
 *     阈值 6.0**；叶域归一 (v−6.0)/0.97（顶边 0.03 安全边）；花簇域 v 采原始域坐标
 *     平移不变场消费；蕾/开瓣区分 = 花簇域内 SDF 子域（hash 子域非 v 分域）。
 *     **帧域偏离声明：零偏离**（花簇卡 v∈[0,6) 原始坐标 + 叶卡 v∈[6,7) 归一——
 *     沿 lagerstroemia/spectabilis 帧域形态逐字消费，无新 v 子域）。
 *   - attribute 接线（冻结接口③）：vTreePos（风前 position）/ vCardNrm（原始
 *     normal attribute——卡法线与 UP 非共线为 3a 卡姿态前提）；aSeed/aBend/
 *     aLeafRand 契约沿用（aSeed 恒 0 缺省安全；卡内 aBend 根<尖）；**花簇卡快颤档
 *     （cerasifera 形态——高频低幅：梗 4–10mm 细弱紧凑簇 19–29 rad/s × ≤3.5mm，
 *     幅值略低于 cerasifera 4mm 档一档记档）/ 叶卡中频中幅常档（14–20 rad/s ×
 *     ≤5mm）**；**树高锚 = 5.0m 写死（×0.2——作用于涌现空间 position.y〔真实树高〕；
 *     校准轮 1 收口对账 2026-10-04：heightDomain 重锁 [4.82, 0.36]→[5.03, 0.36] 中值
 *     5.21，涌现系数 0.965 → 涌现 5.027 ⊂ 5.0 ±2%——锚与涌现对齐成立（域中值 ≠ 5.0
 *     为涌现系数语义，非漂移；Structure 分件锁涌现带）；摆幅 0.035 / 频率 1.22 为绝对
 *     物理量不随锚联动）**；冠基 ≈1.6m 工程占位（profile 裁定 7——0.58 挂高段
 *     浓密圆头冠满树读向）。两卡同渲干皮故树高锚与 preset 无关。⑥皮面跨卡恒等
 *     （bark 工厂无 preset 参）。**无新顶点属性**（朵级 4 裂/管口/蕾全 SDF 域内
 *     ——沿 lagerstroemia 先例，冻结接口④形态）。
 *   - 深度材质同源 GLSL（冻结接口⑤，shadow-visual-sop §1.4）：SDF alpha 与表面
 *     材质共享同一 GLSL 字符串；表面/深度 vTreePos/vCardNrm 同名同值；深度材质
 *     不随卡分叉跨卡共享一份（koe「深度色无关」先例）。**单入口三件套
 *     buildOsmanthusMaterials(level, preset) → { bark; canopy; canopyDepth }**
 *     （3a asset 入口声明的冻结消费面——(level, preset) 路由序沿家族先例
 *     createXxx(level, preset) 形态收拢；见文件尾聚合工厂）。
 *
 * 【花簇卡 SDF——团簇卡第四消费者·紧凑档（Step 1 裁定 2/3；yedoensis 团簇结构谱系
 *   + 紧凑聚伞簇改写，方案 A 平移不变全 ALU 零噪声）】三层结构：
 *   ① 簇心列 + 短簇轴带：簇心间距 0.94–1.08 s 单位（**一卡一簇**——卡宽域中值归一；
 *      vs spectabilis 枝列间距 0.45–0.51 两枝列/卡——腋生簇几何 1 卡 = 1 个叶腋聚伞
 *      簇〔profile 裁定 2〕）；竖直短簇轴带（半宽 0.018–0.024 + 竖向门控 |dy| ≤
 *      CR·0.72–0.88——聚伞簇主轴短，叶腋发出读向）；
 *   ② 紧凑朵列：密格 lattice（格距 0.19 s 常数——**朵间距密读向**：花梗 4–10mm 与
 *      花冠 3–4mm 同量级的簇内紧凑，vs spectabilis 长梗 2–3cm 斜展疏松链；绝对格 +
 *      最近格心归属）；朵粒半径 0.185–0.215 s（**billboard 放大 ≈6.5×**〔真花径
 *      3–4mm/卡宽 0.07 = 0.043–0.057 s → 放大至 0.37–0.43 s 直径——cerasifera 朵卡
 *      5–6× 邻域上延一档：点簇层覆盖需求 + 格距 0.19 的朵粒连续性（r ≥ 格角距 0.147
 *      防格角洞）折衷记档〕）；88% 格有朵（缺席 = 簇内孔隙——疏粒度统计读向）；
 *   ③ 紧凑包络：簇包络半径 0.26–0.30 s（真簇展幅 1.2–2.4cm × billboard 满卡读向；
 *      CR + Rt ≤ 0.50 卡半宽约束——簇缘不越卡窗防 billboard 直边）+ 94% 簇位有簇
 *      （缺席 = 卡窗断口）。
 *   **JS 镜像锚（调参收口值）：每簇朵数 median 5 / p10 3 / p90 7 ⊂ 带 [3,8]
 *   （「每腋内有花多朵」FRPS + many flowered FOC + Small clusters RHS 定性三源 +
 *   照片双问带 3–10 下段保守档——Spec Unknown ① 工程带）；卡窗填充率 ≈0.21
 *   （**点簇稀粒档**——真簇覆盖率 ~19% × billboard 粒度保留折衷：低于 spectabilis
 *   团簇带 0.48–0.66 与 cerasifera 满卡档有意一档——绿冠白点层 + 成叶透现设计，
 *   M25 覆盖带 [0.30,0.55] 由人口配比承载〔带初值任务书裁定 4〕，3c 实测落带，
 *   越带走人口配比重标路径〔profile 记档〕）**。
 *
 * 【朵级 4 裂场 cos4θ（色层——不影响 alpha，族判例：朵级真实裁切破影 pass 亚像素
 *   稳定 + 拉低 M25 花覆盖）——Step 1 裁定 3 五件】
 *   - **四瓣场 cos4θ**（z⁴ 复数幂免 atan——z→z²→z⁴ 链，2 复乘；**瓣数 4 族内第三值
 *     〔5/6 后〕**：FRPS 属级「裂片4枚」+ FOC「lobes 4」+ 360百科「花冠合瓣四裂」
 *     四源 Verified——种级无裂片数句，属级双端点承重）+ 逐朵旋转 hash。
 *   - **裂至近基短管形态**（Bean's「divided almost to the base」+ FRPS「花冠管仅长
 *     0.5–1毫米」）：瓣形半径场 r(θ) = Rb·(0.36 + 0.56·P^0.65)——**谷 0.36 族内
 *     最深**（vs spectabilis 卵形带爪 0.47——裂至近基读向）+ pow0.65 瓣端圆；裂片长
 *     ≈2.5–3mm 算术 Inferred（Spec Unknown ②）。
 *   - **中心管口小域**（管 0.5–1mm/花冠 3–4mm ≈ 0.12–0.30 半径比 → 管口罩 rr∈
 *     [0.10,0.17] 弱表达 + 深化色——管口读向）。
 *   - **蕊不显不建模**（花丝 0.5mm 藏管内——vs 紫薇蕊显性建账对位不承重；亚像素
 *     禁建：零蕊域代码，测试锁定 absence）。
 *   - **朵级色层 = 黄白端 #e6e1b4 → 金黄端 #e1b464 hash 连续域统计承载**（银桂-
 *     金桂主带——default 读向；橙红丹桂端 RGB≈(230,110,30) 域外变面记档不进
 *     〔FOC 栽培品种级裁定句 + var. aurantiacus 域外钉死〕）+ 蕾端淡色微富集弱档
 *     （蕾乳白-淡黄端 ×(1.05,1.04,0.98)·0.45——蕾比 0.14–0.22 冠面带场）。
 *   - **可见性零承诺族内最严亚像素档**（3–4mm 朵径 @4m ≈1–2px——Bean's「visually
 *     rather insignificant」直句承重：**SDF 域存在性归材质测试锁定、不做可见性断言**；
 *     香花身份视觉代理上移簇级/冠级〔Step 1 裁定 10——M25 白点簇层覆盖带 + 常绿
 *     深绿浓密冠，3c/Step 4 验收位〕）。
 *   - 簇轴/花梗细位（结构骨架罩——花梗细弱绿褐 4–10mm FRPS；第二次场求值取轴带
 *     通道，spectabilis/lagerstroemia 同法）。
 *
 * 【叶 SDF——ligustrum 同科对位复制 + 修形（Step 1 裁定 6）】
 *   - 包络：椭圆↔椭圆状披针逐叶变奏（指数 0.84–1.00——峰位 v 0.44–0.50 中带微偏基
 *     〔披针端〕，vs ligustrum v^0.84 峰 0.438 偏基卵形）；基部渐狭楔形/宽楔形 0.70
 *     → 先端渐尖 1.10–1.32 逐叶变幅（FRPS「先端渐尖，基部渐狭呈楔形或宽楔形」
 *     直读）；**长宽比 2.3–3.2:1 归几何侧**，SDF 只管包络。
 *   - **上半部细锯齿弱载波**（「全缘或通常上半部具细锯齿」三源并载——主档全缘观感
 *     + 弱齿载波：**低频 37.70 ≈ 2π·6**〔6 齿/侧全缘域 → 上半部 ~3 齿——族齿载波
 *     频率不串种：≠ spectabilis 69.12/mume 50.27/cerasifera 47.12 等〕+ pow1.9 钝细
 *     + **峰幅 0.008 全族最小**〔坡宽 20%——弱于 spectabilis 0.012 一档〕+ **上半部
 *     门控**〔smoothstep(0.48,0.58)→(0.88,0.96)——「上半部具」直读，vs spectabilis
 *     齿布全缘〕）。**Mid/Low 去载波**（齿非身份承重〔「全缘或」并载〕→ 中距即去，
 *     vs spectabilis 齿带版对位记档——SDF 两变体：High 弱齿版 / Mid·Low 简版同串）。
 *   - **侧脉 6–8(–10) 对 FRPS 直读**（对数锚第二例——高于 lagerstroemia 3–7 对中值
 *     5 一档）：载波 43.98 ≈ 2π·7 中值 + 中脉亮带（High 弱层，中距档弱表达 0.34/
 *     0.20；上面凹入 adaxially impressed——族淡绿亮读向沿用）。**与 spectabilis 脉
 *     载波 43.98 同值偶然**（各自独立：osmanthus = FRPS 对数直读锚，spectabilis =
 *     工程设定弱层——对数锚归属本资产）。
 *   - 革质两面性：**上面深绿光亮**（camphor 革质光泽谱位——roughness 0.48：camphor
 *     0.50 / ligustrum 0.44 革质光亮带内中值偏 camphor；「lustrous/glossy dark
 *     green」园艺三源）+ **下面色差 Unknown → 灰绿端工程档**（×(1.08,1.10,1.06)
 *     + 两面糙度差 +0.12——Spec Unknown ③ 工程档标注）+ 腺点泡状突起近景不承重
 *     记档（FRPS 单源属征细节——不进 shader，缺口候选）。
 *   - 透射档：**0.215 中低档**（常绿革质深绿——camphor 0.22 / ligustrum 0.21 带
 *     内中低：ligustrum 0.21 < **osmanthus 0.215** < camphor 0.22）+ 深绿透光色；
 *     花域 0.10 弱档暖白（mm 级薄瓣小朵 + 簇密度散射——族内最低一档记档）。
 *
 * 【皮 = 第 19 语言同系变体直接复制第三例（Step 1 裁定 5——spectabilis 变体 →
 *   micromalus → 桂花跨属〔木犀科〕；弱证据双单源不立第 20 新号）】
 *   - **灰褐 #8d8a85 直接沿用**（spectabilis/micromalus 同值直承——同系变体色域内
 *     跨属复用；FRPS「树皮灰褐色」唯一种级直句 + NC State「Bark: Smooth」平滑单源
 *     = 同型弱证据缺口〔三志书皮句缺口——spectabilis 三志书零句先例示范〕）+
 *     **平滑主态零皮孔零纹带**（第 18 系横纹皮孔带场整段不进）+ roughness 0.63
 *     平滑主态光泽档（spectabilis/micromalus 同型同值）。
 *   - **小枝黄褐色单档门控**（FRPS「小枝黄褐色，无毛」单源——vs spectabilis/
 *     micromalus 小枝两档：色源单一记档一档）：×(1.16,1.02,0.78)·0.45 黄褐乘子
 *     （R 升 B 降——黄褐色读向）+ 无毛降糙 −0.08；门控带 2.33/3.50（**5.0m 树高锚
 *     等比** = spectabilis 2.8/4.2 × 5.0/6.0——cerasifera/fraxinus 两档先例语法）。
 *   - 老化路径无记载不进（纵裂/剥落/沟洼不编造）；苔藓/地衣不做；微起伏归几何层
 *     （barkRelief profile 承载——平滑缓变浅浮雕 0.011/{3,5}/drift 3）。
 *
 * 【风动两层 + 花叶双档（uv.y 域路由）】
 *   整树缓摆 ~0.19Hz / 顶部 ~3.5cm（aSeed 相位，hash 常数 111.317/84.229 与先例
 *   相位流去相关）+ 卡级快颤**两档**（uv.y ≥ 6.0 域开关）：**花簇卡快颤档
 *   （cerasifera 形态——高频低幅 19–29 rad/s ≈ 3.0–4.6Hz × ≤3.5mm**：花梗 4–10mm
 *   细弱 + 簇内紧凑——幅值低于 cerasifera 单生花 4mm 一档、频率同档；vs
 *   spectabilis 长梗放大档 21–31 × ≤5.5mm）/ 叶卡中频中幅常档（14–20 rad/s ×
 *   ≤5mm）；aBend 权重（卡根≈0 尖大）。**树高锚 5.0m 写死（×0.2——简报冻结
 *   slot-0 预定；3c 实测后偏差 >2% 归校准轮同步回调；摆幅 0.035 / 频率 1.22 为
 *   绝对物理量不随锚联动）**。风动三档两卡同源不动（档间/卡间风相位一致 = 身份
 *   一致）。
 *
 * 【分档记档（3 工厂；canopy 键维度 = level × preset，bark/depth = level）】
 *   - canopy blossom：花域 High = 团簇 alpha（簇心列 + 短轴带 + 紧凑朵列 + 包络）+
 *     朵级 4 裂色层（cos4θ + 裂至近基瓣形场 + 中心管口 + 黄白-金黄连续域 + 蕾淡色
 *     + 花梗绿褐）；Mid/Low = 花域 SIMPLE（**alpha 结构同源**〔紧凑朵列在位——簇
 *     形 = 点簇剪影中距身份〕+ 色通道降团级统计——var = 团级黄白-金黄谱位 / bud =
 *     团级蕾染弱层；**朵级 cos4θ/管口/瓣形场随档去**——中距朵级亚像素族判例）；
 *     叶域三档 = High 全形（上半部弱齿 + 脉 + 叶团）/ Mid·Low 去齿载波/叶脉/叶团
 *     （**叶 SDF 两变体——弱齿非身份承重 Mid 即去记档**；透射 High/Mid 保留——
 *     逆光绿晕中距读向）/ Low 去透射片元零噪声。
 *   - canopy default：叶域 only（花域分支不编译，program 更瘦；叶域 GLSL 与
 *     blossom 逐字同源——叶身份跨卡恒定〔成叶同域零键控——常绿 + 秋花无幼叶相〕）。
 *   - bark：High/Mid = 色调微变 + 小枝黄褐档（+High 干基暗化）；Low = 均值化 +
 *     小枝黄褐档（远距剪影项），零噪声采样。
 *   - depth：花域 SIMPLE 三档同体 + 叶 SDF 档内同步（High = 弱齿版 / Mid·Low =
 *     简版）+ 干皮实心守卫（aLeafRand ≡ 0 → step(0.0001) mix，platanus 先例）；
 *     **不随卡分叉**（v 域双分支恒在——Runtime 跨卡共享一份）。
 *   - customProgramCacheKey：'osmanthus:canopy'[:level][:blossom] /
 *     'osmanthus:bark'[:level] / 'osmanthus:canopy-depth'[:level]（12 键全异；
 *     osmanthus 前缀不与先例混缓存）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy blossom High 片元（域互斥取最重）：花路径 = 团簇场 ×2（直接 + 朵格心
 *     归属）≈ 4× + 朵级 cos4θ（z⁴ 链 2 复乘）≈ 2× + 色合成（连续域/管口/蕾/花梗
 *     四层）≈ 1.5× + 第三次场求值（花梗罩）≈ 1.5× ≈ **9×**；叶路径 = 1× vnoise
 *     （叶团）3× + 弱齿 SDF ≈2× + 脉 ≈1.5× + 透射/两面/hue ≈2× ≈ **8.5×** →
 *     **9×**（取花路径——与 lagerstroemia 花路径同量级）；Mid ≈ 6× / Low ≈ 3.5×；
 *   - bark High/Mid 片元 = 1× vnoise + 门控 ALU ≈ 1× ≈ **4×**（第 19 语言皮面
 *     最瘦档——spectabilis/mume 同型）/ Low ≈ 1×；
 *   - 深度片元 = 团簇场 ×2 + 叶 SDF 纯 ALU ≈ **5.5×**，**零噪声采样**（SDF/花簇
 *     字符串零 facVnoise——保护性约束，引入即深度编译暴雷）；
 *   - 顶点 = 两次 sin + 一次法线乘（uv.y 域开关 mix），无循环。
 *
 * 【镜像偏离记档（vs lagerstroemia/spectabilis 复制源——简报明示项，非契约破例）】
 *   ① 双卡角色 cerasifera 型**第五例**（default = 叶域 only 常绿深绿满冠长季主视觉
 *      ——**常绿身份卡**〔族内首例非落叶 default〕/ blossom = v 域全域秋花花叶同放
 *      混布——成叶同域零键控）；缺省路由 = default。
 *   ② 色锚**六值**（vs lagerstroemia 八值——皮剥落双色斑不适用：第 19 语言平滑带
 *      零剥落零皮孔）**profile 单源 import 消费**（Step 2 已交付——冻结接口①零
 *      偏离；黄白/金黄双锚为族内首黄端谱系对）。
 *   ③ 花簇 SDF = **团簇卡第四消费者·紧凑档**（vs lagerstroemia 圆锥序卡完全分源、
 *      vs spectabilis 团簇卡疏松链改写：一卡一簇 + 短簇轴带 + 紧凑朵列 + 密格
 *      0.19 + 紧凑包络；朵级 = cos4θ 第三值 + 裂至近基谷 0.36 族内最深 + 中心管口
 *      + 蕊不建模四改写点）；朵级色层 = 黄白-金黄 hash 连续域（vs 先例径向双色/
 *      白粉谱位——首黄端谱系承载）。
 *   ④ 叶 SDF = ligustrum 同科对位 + 修形（上半部门控细锯齿弱载波——vs
 *      lagerstroemia 零载波全缘 / spectabilis 全缘齿布；侧脉 43.98 = 2π·7 FRPS
 *      对数锚第二例；革质 roughness 0.48 / 透射 0.215 / 叶背灰绿 +0.12 三档新位）。
 *   ⑤ 皮 = **第 19 语言同系变体直接复制第三例**（灰褐 #8d8a85 同值直承 + 小枝黄褐
 *      单档〔vs spectabilis 红褐/紫褐两档——色源单一〕；vs lagerstroemia 第 4 语言
 *      剥落斑完全分源）。
 *   ⑥ 树高锚 5.0m 写死（×0.2）+ 皮门控带 2.33/3.50 等比 + 冠基 1.6m 工程占位。
 *   ⑦ 花簇卡快颤档幅值 3.5mm（cerasifera 形态 19–29 rad/s——细弱梗紧凑簇，低于
 *      cerasifera 4mm 一档记档）。
 *
 * 【契约缺口候选（归 013 族级收口；本文件零公共抽象扩展）】
 *   ① 每簇朵数 3–8 的统计近似（Spec Unknown ①——照片双问带 3–10 下段保守档；
 *      GLSL 真值归属包络/格距/存在率三参数统计实现，JS 镜像锁定 median 5 / p10 3
 *      / p90 7）；
 *   ② 卡窗填充率 0.21 点簇稀粒档（低于团簇卡同型带 0.48–0.66——**有意设计**：
 *      真簇覆盖率 ~19% × billboard 粒度保留 + 成叶透现读向；M25 覆盖带 [0.30,0.55]
 *      由人口配比 0.45 承载，越带走 profile 记档的人口配比重标路径——非缺口，
 *      记档防误判）；
 *   ③ 朵级真实 alpha 裁切不做（影 pass 亚像素稳定 + M25 花覆盖带保护——瓣形以
 *      色层表达，族判例记档取舍）；
 *   ④ 腺点泡状突起（FRPS「腺点在两面连成小水泡状突起」单源属征细节——近景不
 *      承重不进 shader；几何侧 bump 候选）；
 *   ⑤ 树高锚 5.0m 写死 + 冠基 1.6m 工程占位（3c Stage 实测同步轮回调——简报
 *      ±2% 对齐目标）；
 *   ⑥ 花簇卡 v 域满铺假设（卡 v 跨度 ≈1 域单位——平移不变场对任意窗口稳健；
 *      若 3a 采非 1 单位跨度需密度对账——spectabilis 缺口⑤同位）；
 *   ⑦ 卡法线与 UP 非共线前提（近水平法线卡横向重建退化——3a 卡姿态契约项）。
 *
 * uTime 接线（业界标准模式，沿先例）：材质级 material.uniforms.uTime
 *   （TimeUniformService 的扫描面）与 onBeforeCompile 里 shader.uniforms.uTime 挂同一对象
 *   引用——服务写一次，程序 uniform 即时生效，不触发重编译。
 *
 * 边界：工厂每次调用 new 全部材质（D17 所有权随调用移交，禁止模块级共享对象）；
 *   零贴图/零 DataTexture（D13）；GLSL float 字面量全带小数点；aSeed=0（DEV 普通
 *   Mesh 无该属性，WebGL 缺省属性值 0）路径相位退化为正常数——hash 无除法无
 *   NaN；与先例的通用段（风动公式等）为复制改造非 import（资产私有，跨资产不
 *   耦合——organization.md 边界）；canopy 冠色行（BROADLEAF_CANOPY_CROWN_PRESETS
 *   双卡两行——**快颤两档取叶档**）归 3c 接线，meta swatch 归 3a——两者消费
 *   OSMANTHUS_PRESET_COLOR_ANCHORS（多处同源锚点，合并对账用）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { OSMANTHUS_FLOWER_CLUSTER_CARD, OSMANTHUS_PRESET_COLOR_ANCHORS } from './osmanthusShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`osmanthus 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（OSMANTHUS_FLOWER_CLUSTER_CARD 单源 import 派生——
//    micromalus MCM_CARD_W_MID / lagerstroemia LGR_CARD_W_MID 同款接线）──────────────

/**
 * 花簇卡宽域中值（横向归一分母）：= cardWidthMin + cardWidthSpan/2 = 0.05 + 0.02 =
 * **0.07m**（profile OSMANTHUS_FLOWER_CLUSTER_CARD 单源派生——几何侧改域即随动，
 * 单侧漂移即红；**小卡档**：族内先例校准终值带 lagerstroemia 序卡 0.10–0.19 /
 * cerasifera 朵卡 0.10–0.16 下小一档——朵级 mm 级亚像素统计承载的点簇层卡尺度
 * 语义，profile 裁定 2）。
 */
const OSM_CARD_W_MID = OSMANTHUS_FLOWER_CLUSTER_CARD.cardWidthMin + OSMANTHUS_FLOWER_CLUSTER_CARD.cardWidthSpan / 2;
/**
 * 卡各向同性比（t 单位/s 单位物理换算）：卡长/卡宽 = 1/cardWidthLengthRatio =
 * 1/0.85（**冻结比**——profile OSMANTHUS_FLOWER_CLUSTER_CARD.cardWidthLengthRatio
 * 冻结 0.85；cerasifera/persica/yedoensis/mume/spectabilis/micromalus 家族冻结比
 * 同值——近径向对称聚伞簇各向同性读向）。
 */
const OSM_CARD_ASP = 1 / OSMANTHUS_FLOWER_CLUSTER_CARD.cardWidthLengthRatio;

// ── 色锚六值（冻结接口①——**单源 = osmanthusShapeProfile 的
//    OSMANTHUS_PRESET_COLOR_ANCHORS，本文件 import 消费**；以下六常量为便捷再导出
//    〔测试/3c/注册面消费面〕，数值单源在 profile——禁手写十六进制禁双写）──────────────

/** 花期卡基色：开花黄白端 #e6e1b4（flower——R−G = 5、R−B = 50；照片双问 A 帧武汉淡黄白簇 (230,225,180) 直录；**谱系链第九点淡黄-金黄系族内首黄端**——白/粉/紫三带外新带；blossom 花簇卡主锚） */
export const OSMANTHUS_FLOWER_CARD_COLOR = OSMANTHUS_PRESET_COLOR_ANCHORS.flower;
/** 开花金黄端 #e1b464（flowerGold——R−G = 45、R−B = 125；双问 B 帧嘉兴金黄簇带中值定档；朵级 hash 黄白/金黄连续域深端——default 银桂-金桂主带金桂深端） */
export const OSMANTHUS_FLOWER_GOLD_COLOR = OSMANTHUS_PRESET_COLOR_ANCHORS.flowerGold;
/** 叶卡基色：常绿深绿 #38683a（leaf——G−R = 48 深绿；三源直锚 NC State lustrous dark green / RHS glossy dark green / Bean's glossy evergreen——族内成叶色罕见有直句锚；全仓零碰撞核验） */
export const OSMANTHUS_LEAF_CARD_COLOR = OSMANTHUS_PRESET_COLOR_ANCHORS.leaf;
/** 皮基色：灰褐 #8d8a85（bark——第 19 语言同系变体灰褐平滑带跨属第三例；FRPS「树皮灰褐色」唯一种级直句；spectabilis/micromalus 同值直承） */
export const OSMANTHUS_BARK_COLOR = OSMANTHUS_PRESET_COLOR_ANCHORS.bark;
/** 远距冠层深绿 #496b4b（crownLeaf——default 冠色；leaf 直锚距离混亮工程定档 ≈ +10% 天光；**3c CROWN_PRESETS default 行消费面，材质 GLSL 零消费**） */
export const OSMANTHUS_CROWN_LEAF_COLOR = OSMANTHUS_PRESET_COLOR_ANCHORS.crownLeaf;
/** 远距绿冠白点混相 #889975（crownBlossom——blossom 冠色；深绿冠 × 腋生黄白点簇层 ≈ 60:40 混相；**3c CROWN_PRESETS blossom 行消费面，材质 GLSL 零消费**） */
export const OSMANTHUS_CROWN_BLOSSOM_COLOR = OSMANTHUS_PRESET_COLOR_ANCHORS.crownBlossom;

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const flowerLinear = new THREE.Color(OSMANTHUS_FLOWER_CARD_COLOR);
const flowerGoldLinear = new THREE.Color(OSMANTHUS_FLOWER_GOLD_COLOR);
const leafLinear = new THREE.Color(OSMANTHUS_LEAF_CARD_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/bark 共用：同公式同相位同常数——皮叶同摆）────────────────────

/**
 * 风动顶点核心：整树缓摆（aSeed 个体相位）+ 卡级快颤两档（uv.y 域路由——花簇卡
 * 快颤档〔cerasifera 形态高频低幅：花梗 4–10mm 细弱紧凑簇〕/ 叶卡中频中幅常档）。
 * 公式方法沿先例验收配方；数值记档：hash 常数 111.317/84.229（与先例相位流去相关）
 * + 树高锚 **5.0m 写死**（×0.2——作用于涌现空间；校准轮 1 收口：涌现 5.027 ⊂
 * 5.0 ±2% 对账成立〔heightDomain 重锁 [5.03, 0.36] 中值 5.21 × 涌现系数 0.965〕；
 * 摆幅 0.035 / 频率 1.22 为绝对物理量不随锚联动）。
 */
const OSM_WIND = /* glsl */ `
// osmanthus wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵树个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float osmWindPhase = fract(sin(aSeed * 111.317 + 6.9) * 43758.5453);
float osmWindH = clamp(position.y * 0.2, 0.0, 1.0); // /5.0m 写死锚（涌现空间——校准轮 1 收口：涌现 5.027 ⊂ ±2% 对账成立，域中值差 = 涌现系数 0.965 语义）
float osmSway = osmWindH * osmWindH * 0.035 * sin(uTime * 1.22 + osmWindPhase * 6.28318 + osmWindH * 1.4); // 摆幅 0.035 / 频率 1.22（绝对物理量不随锚联动）
// 卡级快颤两档（uv.y 域路由——冻结 v 契约消费）：花簇卡快颤档（cerasifera 形态高频低幅——19–29 rad/s × ≤3.5mm：花梗 4–10mm 细弱紧凑簇，幅值低于 cerasifera 单生花 4mm 一档）/ 叶卡中频中幅常档（14–20 × ≤5mm）
float osmCardTier = step(6.0, uv.y); // 0 = 花簇卡 / 1 = 叶卡
float osmFlutterPhase = fract(sin((aSeed + aLeafRand) * 84.229 + 8.3) * 43758.5453);
float osmFlutterAmp = mix(0.0035, 0.005, osmCardTier);
float osmFlutterW = mix(19.0 + 10.0 * osmFlutterPhase, 14.0 + 6.0 * osmFlutterPhase, osmCardTier);
float osmFlutter = aBend * osmFlutterAmp * sin(uTime * osmFlutterW + osmFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (osmSway + osmFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(osmSway) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * osmFlutter * 0.9; // 卡面沿法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/bark 共用同一常量——皮组 aLeafRand/aBend 恒 0 契约） */
const OSM_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 叶 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────────────────

/**
 * 桂花单叶覆盖率·High 弱齿版（叶卡 uv：u 横 0–1 空间坐标 / v 域 [6,7) 归一 0 基 →
 * 1 先端；长宽比 2.3–3.2:1 归几何侧，SDF 只管包络）：ligustrum 同科对位复制 +
 * 修形——椭圆↔椭圆状披针逐叶变奏包络（指数 0.84–1.00——峰 v 0.44–0.50 中带微偏
 * 基〔披针端〕）+ 基部渐狭楔形/宽楔形 0.70 → 先端渐尖 1.10–1.32 逐叶变幅收口 +
 * **上半部细锯齿弱载波**（「全缘或通常上半部具细锯齿」三源——主档全缘观感：低频
 * 37.70 ≈ 2π·6 + pow1.9 钝细 + 峰幅 0.008 全族最小 + **上半部门控**〔「上半部具」
 * 直读——vs spectabilis 齿布全缘〕）；**零 facVnoise 引用是深度材质不挂噪声库的
 * 前提（引入即深度编译暴雷——保护性约束）**；返回近似符号距离的覆盖率坡（edge/
 * 0.04——单叶卡家族坡宽口径）。
 */
const OSM_LEAF_SDF = /* glsl */ `
float osmLeafAlpha(vec2 osmLUv, float osmLRand) {
  vec2 osmLP = vec2(osmLUv.x - 0.5, osmLUv.y);
  float osmLPow = mix(0.84, 1.00, fract(osmLRand * 3.617 + 0.35)); // 椭圆↔椭圆状披针逐叶变奏（峰 v 0.44–0.50 中带微偏基——FRPS「椭圆形、长椭圆形或椭圆状披针形」谱位；ligustrum v^0.84 偏基卵形对位）
  float osmLEnvSin = sin(3.14159 * pow(clamp(osmLP.y, 0.001, 0.999), osmLPow));
  float osmLApx = 1.10 + 0.22 * fract(osmLRand * 5.317 + 0.29); // 先端渐尖变指数逐叶 [1.10, 1.32]（FRPS「先端渐尖」——acuminate 读向）
  float osmLEnv = 0.5 * pow(osmLEnvSin, mix(0.70, osmLApx, smoothstep(0.30, 0.94, osmLP.y))); // 基部渐狭楔形-宽楔形 0.70（FRPS「基部渐狭呈楔形或宽楔形」）→ 先端渐尖
  // 上半部细锯齿弱载波（FRPS「全缘或通常上半部具细锯齿」＝ FOC entire or usually serrulate along distal half＝ Bean's entire or serrate in the upper half 三源）：
  // 低频 6 齿/侧（37.70 ≈ 2π·6——族齿载波频率不串种）pow1.9 钝细 + 峰幅 0.008 全族最小（主档全缘观感）+ 上半部门控（distal half 直读）
  float osmLTooth = pow(0.5 + 0.5 * cos(osmLP.y * 37.70 - osmLRand * 6.28), 1.9);
  float osmLGate = smoothstep(0.48, 0.58, osmLP.y) * (1.0 - smoothstep(0.88, 0.96, osmLP.y)); // 上半部门控（齿自中带以上至近端——「通常上半部具」）
  float osmLSerr = (osmLTooth - 0.5) * 0.016 * osmLGate; // 峰幅 0.008 = 坡宽 20%（全族最小幅——弱齿弱表达）
  float osmLEdge = osmLEnv + osmLSerr - abs(osmLP.x);
  return clamp(osmLEdge / 0.04 + 0.5, 0.0, 1.0); // 坡宽 0.04（单叶卡家族 AA 口径）
}
`;

/**
 * 叶形覆盖率·Mid/Low 简版（SDF 单一来源第二变体——**弱齿非身份承重 Mid 即去记档**
 * 〔「全缘或」并载——vs spectabilis 齿带版：齿身份承重中距保粗带〕；与 High 同函数
 * 名同签名，深度材质按档取用）：包络/收口/变奏三项与 High 逐字同源（档间叶形身份
 * 一致的去细节不改形原则）。零 facVnoise（深度同源前提）。
 */
const OSM_LEAF_SDF_SIMPLE = /* glsl */ `
float osmLeafAlpha(vec2 osmLUv, float osmLRand) {
  vec2 osmLP = vec2(osmLUv.x - 0.5, osmLUv.y);
  float osmLPow = mix(0.84, 1.00, fract(osmLRand * 3.617 + 0.35)); // （与 High 逐字同源）
  float osmLEnvSin = sin(3.14159 * pow(clamp(osmLP.y, 0.001, 0.999), osmLPow));
  float osmLApx = 1.10 + 0.22 * fract(osmLRand * 5.317 + 0.29);
  float osmLEnv = 0.5 * pow(osmLEnvSin, mix(0.70, osmLApx, smoothstep(0.30, 0.94, osmLP.y)));
  float osmLEdge = osmLEnv - abs(osmLP.x); // 去齿载波（弱齿非身份承重——中距即去；osmLRand 保留双参签名沿家族契约、Mid/Low 不用）
  return clamp(osmLEdge / 0.04 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

// ── 花簇卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）──────────────────────

/**
 * 花簇卡结构核心（方案 A 平移不变——团簇卡第四消费者·紧凑档：yedoensis 团簇结构
 * 谱系 + 紧凑聚伞簇改写）：osmFSpread = 横向坐标重建；osmFStrand = 簇心列 + 短簇
 * 轴带 + 紧凑包络（单返回 packed vec4 = (轴带 edge, 距簇心轴 l, 竖向距簇心 dy·ASP,
 * 包络 edge——单返回零 out 参，X4000 规避纪律）；**alpha = 轴带 ∪ 朵盘**（朵盘在
 * 覆盖率函数内求值——点簇粒度读向）；**零 facVnoise**（inline sin-hash ALU——深度
 * 同源红线）。v 采原始域坐标（平移不变场——卡内任意 v 窗口统计等价，对几何卡 v
 * 基位稳健）。
 */
const OSM_FLOWER_STRAND = /* glsl */ `
// 横向坐标重建（方案 A）：花簇卡 uv.u = 逐卡相位（序内同值，非空间坐标——011.6 教训），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/卡宽域中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——卡法线与 UP 非共线为几何侧卡姿态前提；±号对 |s| 结构无关）。表面/深度两材质
// 同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float osmFSpread(vec3 osmFWPos, vec3 osmFWNrm) {
  return dot(osmFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), osmFWNrm))) / ${fmt(OSM_CARD_W_MID)};
}
// 紧凑聚伞簇结构（团簇卡第四消费者——一卡一簇：簇心列 + 短簇轴带 + 紧凑包络；
// 朵列密格在覆盖率函数内求值。全 ALU 零噪声——深度同源红线）
vec4 osmFStrand(float osmFS, float osmFT, float osmFPh) {
  float osmFSig = 0.94 + 0.14 * fract(osmFPh * 9.1 + 0.27); // 簇心间距 0.94–1.08 s 单位（一卡一簇——vs spectabilis 枝列间距 0.45–0.51 两枝列/卡：腋生簇几何 1 卡 = 1 个叶腋聚伞簇）
  float osmFU = osmFS - osmFPh * 0.57;
  float osmFTc = osmFU / osmFSig;
  float osmFK = floor(osmFTc + 0.5);
  float osmFL = (osmFTc - osmFK) * osmFSig; // 距最近簇心轴有符号横向距离（s 单位）
  float osmFH = fract(sin(osmFK * 297.3 + 21.3 + osmFPh * 9.1) * 43758.5453); // 逐簇 hash（u 相位通道）
  float osmFCy = fract(osmFH * 3.13); // 簇心竖向位（域内均匀覆盖——任意卡窗统计等价）
  float osmFCR = 0.26 + 0.04 * fract(osmFH * 5.11); // 紧凑包络半径 0.26–0.30（真簇展幅 1.2–2.4cm × billboard 满卡读向；CR + 朵径 ≤ 0.50 卡半宽——簇缘不越卡窗防 billboard 直边）
  float osmFPresent = step(0.06, fract(osmFH * 7.1)); // 94% 簇位有簇（缺席 = 卡窗断口——簇间真实裁穿）
  vec2 osmFCd = vec2(osmFL, (osmFT - osmFCy) * ${fmt(OSM_CARD_ASP)}); // 距簇心（各向同性折算）
  float osmFCD = length(osmFCd);
  float osmFEnv = mix(-1.0, osmFCR - osmFCD, osmFPresent); // 包络 edge（朵格归属判定通道——不直接进 alpha）
  // 短簇轴带（聚伞簇主轴短——叶腋发出 + 花梗基网络；竖向门控包络内中带）
  float osmFAxW = 0.018 + 0.006 * fract(osmFH * 7.17); // 短轴半宽（vs spectabilis 细带连枝 0.014–0.019 同带——紧凑簇轴）
  float osmFAxIn = osmFPresent * (1.0 - smoothstep(osmFCR * 0.72, osmFCR * 0.88, abs(osmFCd.y)));
  float osmFAx = mix(-1.0, osmFAxW - abs(osmFL), osmFAxIn);
  return vec4(osmFAx, osmFL, osmFCd.y, osmFEnv);
}
`;

/**
 * 花簇覆盖率（High 全形）：alpha = **轴带 ∪ 朵盘**（紧凑朵列——密格 0.19 + 朵粒
 * 0.185–0.215 billboard 放大 ≈6.5× + 88% 格有朵簇内孔隙；单一来源核心 osmFStrand）；
 * 朵级 4 裂场为**色层**（var 逐朵黄白-金黄连续域谱位 / bud 蕾淡色微富集 / tint
 * 瓣谷微暗+瓣缘外留白 / tube 中心管口小域——不影响 alpha：朵级真实裁切破影 pass
 * 亚像素稳定 + 拉低 M25 花覆盖，族判例）。四瓣极坐标免 atan（复数幂 z→z²→z⁴ =
 * cos4θ——**瓣数 4 族内第三值〔5/6 后〕**：FRPS 属级「裂片4枚」四源承重）；
 * **蕊不显不建模**（花丝 0.5mm 藏管内——亚像素禁建，零蕊域代码）。out 参四通道
 * 无条件覆写（X4000 口径——深度调用以哑元接收）。零 facVnoise（深度同源红线）。
 */
const OSM_FLOWER_ALPHA = /* glsl */ `
float osmFlowerAlpha(vec2 osmFUv, float osmFS, float osmFBudFrac, out float osmFVar, out float osmFBud, out float osmFTint, out float osmFTube) {
  osmFVar = 0.0; osmFBud = 0.0; osmFTint = 1.0; osmFTube = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float osmFT = osmFUv.y; // 原始域坐标（平移不变场——卡内任意 v 窗口统计等价）
  float osmFPh = osmFUv.x; // 逐卡相位（几何冻结契约）
  vec4 osmFCh = osmFStrand(osmFS, osmFT, osmFPh);
  // 紧凑朵列（密格绝对格——最近格心；格距 0.19 常数：朵间距密读向〔梗 4–10mm 与花冠同量量的簇内紧凑〕）
  float osmFBs = 0.19;
  float osmFBx = floor(osmFS / osmFBs + 0.5) * osmFBs;
  float osmFBy = floor(osmFT / osmFBs + 0.5) * osmFBs;
  vec4 osmFChc = osmFStrand(osmFBx, osmFBy, osmFPh); // 朵格心归属（最近簇包络判定——env ≥ 0 即成员）
  float osmFBh = fract(sin((osmFBx * 127.1 + osmFBy * 311.7) + osmFPh * 9.1) * 43758.5453); // 逐朵 hash（u 相位变奏——每卡簇排布差异）
  vec2 osmFBp = vec2(osmFS - osmFBx, (osmFT - osmFBy) * ${fmt(OSM_CARD_ASP)}); // 朵内坐标（各向同性折算）
  float osmFD = length(osmFBp);
  float osmFBRt = 0.185 + 0.030 * fract(osmFBh * 5.13); // 朵粒半径 0.185–0.215（billboard 放大 ≈6.5×——真花径 3–4mm/卡宽 0.07 = 0.043–0.057 s；≥ 格角距 0.147 防格角洞 + 点簇层覆盖折衷）
  float osmFIn = step(0.0, osmFChc.w) * step(0.12, fract(osmFBh * 3.17)); // 簇包络内 + 88% 格有朵（缺席 = 簇内孔隙——疏粒度统计读向）
  float osmFDisk = mix(-1.0, osmFBRt - osmFD, osmFIn);
  float osmFEdge = max(osmFCh.x, osmFDisk); // alpha = 轴带 ∪ 朵盘（点簇粒度——簇内间隙真实裁穿）
  // 朵级 4 裂场（色层——瓣数 4 族内第三值：z⁴ 复数幂免 atan）+ 逐朵旋转
  float osmFRot = fract(osmFBh * 7.91) * 6.28318; // 逐朵旋转（与存在/蕾 hash 去相关）
  float osmFCR = cos(osmFRot);
  float osmFSR = sin(osmFRot);
  vec2 osmFZ = vec2(osmFBp.x * osmFCR + osmFBp.y * osmFSR, osmFBp.y * osmFCR - osmFBp.x * osmFSR); // 朵内旋转
  vec2 osmFZ2 = vec2(osmFZ.x * osmFZ.x - osmFZ.y * osmFZ.y, 2.0 * osmFZ.x * osmFZ.y);
  vec2 osmFZ4 = vec2(osmFZ2.x * osmFZ2.x - osmFZ2.y * osmFZ2.y, 2.0 * osmFZ2.x * osmFZ2.y); // z⁴
  float osmFR2 = max(dot(osmFBp, osmFBp), 0.000001);
  float osmFR4 = osmFR2 * osmFR2;
  float osmFCos4 = osmFZ4.x / osmFR4; // cos4θ（四瓣角载波——朵心 0 除守卫）
  float osmFPet = 0.5 + 0.5 * osmFCos4; // 四瓣波（峰 = 瓣心 / 谷 = 瓣间）
  // 裂至近基瓣形半径场（Bean's divided almost to the base + FRPS 管仅长 0.5–1mm：谷 0.36 族内最深——vs spectabilis 卵形带爪 0.47；pow0.65 瓣端圆）
  float osmFLobe = osmFBRt * (0.36 + 0.56 * pow(osmFPet, 0.65));
  // 色通道：逐朵黄白-金黄连续域谱位（hash 连续域——银桂-金桂主带统计承载）/ 蕾淡色微富集 / 瓣谷微暗 + 瓣缘外留白深一档 / 中心管口小域
  osmFVar = osmFIn * fract(osmFBh * 4.71); // 逐朵谱位（0 = 黄白端 / 1 = 金黄端——连续域统计）
  osmFBud = osmFIn * step(fract(osmFBh * 5.31), osmFBudFrac); // 蕾子域（冠面粉晕带驱动蕾比——SDF 子域非 v 分域）
  osmFTint = (mix(0.80, 1.0, pow(osmFPet, 0.55)) - 0.10 * step(osmFLobe, osmFD)) * osmFIn + (1.0 - osmFIn); // 瓣谷微暗 + 瓣缘外留白深一档（结构外中性 1.0）
  osmFTube = osmFIn * (1.0 - smoothstep(0.10, 0.17, clamp(osmFD / osmFBRt, 0.0, 1.3))); // 中心管口小域（管 0.5–1mm/花冠 3–4mm ≈ 0.12–0.30 半径比 → 0.10–0.17 弱表达）
  return clamp(osmFEdge / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（朵缘级——koe/yedoensis/spectabilis 花卡同档）
}
`;

/**
 * 花簇覆盖率（Mid/Low 简版）：alpha 核心（**轴带 ∪ 朵盘与 High 逐字同源**——簇形
 * = 点簇剪影为中距身份）+ 朵级 4 裂场随档去（中距朵级亚像素——瓣形/管口/瓣谷近景
 * 子域族判例），色通道降团级统计（var = 团级黄白-金黄谱位 / bud = 团级蕾染弱层）。
 * 深度材质按档取用本版（影 texel ~16cm 下朵级不可辨——影 pass 不吃朵级账）。
 */
const OSM_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float osmFlowerAlpha(vec2 osmFUv, float osmFS, float osmFBudFrac, out float osmFVar, out float osmFBud, out float osmFTint, out float osmFTube) {
  osmFVar = 0.0; osmFBud = 0.0; osmFTint = 1.0; osmFTube = 0.0; // tint 1.0 / tube 0.0 = 中性（朵级场随档去）
  float osmFT = osmFUv.y;
  float osmFPh = osmFUv.x;
  vec4 osmFCh = osmFStrand(osmFS, osmFT, osmFPh);
  float osmFBs = 0.19;
  float osmFBx = floor(osmFS / osmFBs + 0.5) * osmFBs;
  float osmFBy = floor(osmFT / osmFBs + 0.5) * osmFBs;
  vec4 osmFChc = osmFStrand(osmFBx, osmFBy, osmFPh);
  float osmFBh = fract(sin((osmFBx * 127.1 + osmFBy * 311.7) + osmFPh * 9.1) * 43758.5453);
  vec2 osmFBp = vec2(osmFS - osmFBx, (osmFT - osmFBy) * ${fmt(OSM_CARD_ASP)});
  float osmFD = length(osmFBp);
  float osmFBRt = 0.185 + 0.030 * fract(osmFBh * 5.13);
  float osmFIn = step(0.0, osmFChc.w) * step(0.12, fract(osmFBh * 3.17));
  float osmFDisk = mix(-1.0, osmFBRt - osmFD, osmFIn);
  float osmFEdge = max(osmFCh.x, osmFDisk); // alpha 与 High 逐字同源（点簇剪影中距身份）
  // 团级色通道（朵级 4 裂场随档去——中距身份 = 点簇剪影 + 黄白-金黄团级色带）
  float osmFHb2 = fract(osmFT * 12.7 + osmFS * 7.3 + osmFPh * 9.1); // 团位近似 hash（轻量——色统计不承形）
  float osmFIn2 = step(0.0, osmFEdge);
  osmFVar = osmFIn2 * fract(osmFHb2 * 4.71); // 团内黄白-金黄谱位
  osmFBud = osmFIn2 * step(fract(osmFHb2 * 5.31), osmFBudFrac * 0.7); // 团级蕾染（弱层）
  return clamp(osmFEdge / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 双分支 + 实心守卫（冠卡影深度材质的域路由）：v≥6.0 叶域（aLeafRand>0
 * → 叶 SDF〔档内同步：High = 弱齿版 / Mid·Low = 简版〕；干皮组 rand≡0 → 实心守卫
 * ——platanus 恒等 attribute 先例）；v<6.0 花簇卡 alpha（SIMPLE 版——影 pass 不吃
 * 朵级账）。**不随卡分叉**（v 域双分支恒在——Runtime 跨卡共享一份深度材质，koe
 * 「深度色无关」先例）。单返回形态 + 声明处初始化（T021.8 X4000 修复口径——初值
 * 1.0 = 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。
 */
const OSM_DEPTH_ALPHA = /* glsl */ `
float osmDepthAlpha(vec2 osmUv, float osmRand) {
  float osmD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径）
  if (osmUv.y >= 6.0) {
    osmD = mix(1.0, osmLeafAlpha(vec2(osmUv.x, clamp((osmUv.y - 6.0) / 0.97, 0.001, 0.999)), osmRand), step(0.0001, osmRand)); // 叶卡裁切（干皮守卫 rand≡0）
  } else {
    float osmDVar = 0.0; float osmDBud = 0.0; float osmDTint = 1.0; float osmDTube = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    osmD = mix(1.0, osmFlowerAlpha(vec2(osmUv.x, osmUv.y), osmFSpread(vTreePos, vCardNrm), 0.18, osmDVar, osmDBud, osmDTint, osmDTube), step(0.0001, osmRand)); // 花簇卡裁切（色通道哑元）
  }
  return osmD;
}
`;

// ── 叶域体（default/blossom 两卡共享段——叶身份跨卡恒定，成叶同域零键控）──────────

/** 叶片元头（<map_fragment> 后注入；v 域归一 (v−6.0)/0.97——顶边 0.03 安全边） */
const OSM_LEAF_HEAD = /* glsl */ `
// osmanthus:leaf —— 弱齿 SDF 裁切 + 逐叶变奏（叶域 v∈[6,7) 归一——冻结 v 契约消费）
float osmLAlpha = osmLeafAlpha(vec2(vUv.x, clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999)), vLeafRand);
diffuseColor.a = osmLAlpha;
osmCardAlpha = osmLAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${v3(leafLinear)}; // 常绿深绿基（绝对赋值——花/叶两域并存的冠卡材质结构；三源直锚 lustrous/glossy dark green；成叶同域零键控——常绿 + 秋花无幼叶相）
// 逐叶身份（aLeafRand）：色相两端（冷绿 ↔ 暖黄绿——深绿带变幅弱于落叶档〔常绿浓密冠一致性〕；通道摆幅 ≤10%）+ 明度 ±6%
vec3 osmLHue = mix(vec3(0.96, 1.00, 1.04), vec3(1.05, 1.03, 0.92), fract(vLeafRand * 5.831 + 0.37));
float osmLLuma = 0.91 + 0.10 * fract(vLeafRand * 3.917 + 0.53);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；采样偏移与先例去相关） */
const OSM_LEAF_CLUMP = /* glsl */ `
// 冠内：中频叶团斑块（波长 ≈1/1.12 ≈ 0.89m ≈ 团块 1/5–1/10 冠幅〔5.0m 档〕——常绿浓密叶幕层叠复合质感；采样偏移与先例去相关）
osmClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.71, vTreePos.y - vTreePos.z * 0.57) * 1.12 + vec2(67.3, 41.7));
`;

/** 冠内竖向自遮蔽（三档共用——颜色层次保留面；冠基 1.6m 工程占位锚——3c 同步轮记档位） */
const OSM_LEAF_SHADE = /* glsl */ `
float osmLShade = clamp((vTreePos.y - 1.6) / 1.6, 0.0, 1.0); // 冠基 ≈1.6m 工程占位（5.0m 写死档 0.58 挂高段——profile 裁定 7 浓密圆头冠满树读向；3c 未出冠基实测占位保留，同步轮回调位见模块头）；带宽 1.6 等比缩放
`;

/** High 专属：脉型（中脉亮带 + 侧脉斜伸——**侧脉 6–8(–10) 对 FRPS 直读中值 7：载波
 *  43.98 ≈ 2π·7 对数锚第二例**〔高于 lagerstroemia 3–7 对中值 5 一档——FRPS「侧脉
 *  6-8对，多达10对」直读；与 spectabilis 脉载波同值偶然——本资产为对数直读锚〕；
 *  上面凹入 adaxially impressed——族淡绿亮读向弱表达）。纯 ALU。 */
const OSM_LEAF_VEIN = /* glsl */ `
// 叶脉（侧脉 6–8(–10) 对 FRPS 直读——载波 43.98 ≈ 2π·7 中值对数锚第二例）：中脉亮带
// + 羽状侧脉斜伸（纤细不达缘）；纯 ALU
vec2 osmLVP = vec2(vUv.x - 0.5, clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999));
float osmLVeinMid = 1.0 - smoothstep(0.012, 0.040, abs(osmLVP.x)); // 中脉带（平顶加宽——家族口径）
float osmLVeinLat = pow(max(0.0, sin(osmLVP.y * 43.98 - abs(osmLVP.x) * 24.0 + (vLeafRand - 0.5) * 0.6)), 5.0)
  * (1.0 - osmLVeinMid)
  * smoothstep(0.035, 0.10, osmLVP.y) * (1.0 - smoothstep(0.82, 0.92, osmLVP.y)); // 侧脉斜伸（纤细不达缘；椭圆-椭圆状披针分布带）
`;

/** High 专属：合成（叶团乘子 + 脉两件调制——弱表达 0.34/0.20 中距档） */
const OSM_LEAF_MUL_HIGH = /* glsl */ `
vec3 osmLMul = osmLHue * osmLLuma * (0.80 + 0.20 * osmLShade) * (0.94 + 0.12 * osmClumpR); // shade 地板 0.80（沿先例宏距暗叶可读性口径）
osmLMul = mix(osmLMul, osmLMul * vec3(1.42, 1.20, 1.06), osmLVeinMid * 0.34 + osmLVeinLat * 0.20); // 中脉身份层 + 侧脉弱层（淡绿亮读向——革质叶脉上面凹入弱表达档）
diffuseColor.rgb *= osmLMul;
`;

/** Mid/Low：合成（去叶团/脉——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const OSM_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 osmLMul = osmLHue * osmLLuma * (0.80 + 0.20 * osmLShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= osmLMul;
`;

/** 叶背灰绿弱档（三档共用，纯 ALU 零采样零分支——Spec Unknown ③「叶背色差无直句」
 *  → 灰绿端工程档标注；革质上面光亮 → 背面哑光差见 roughnessmap 注入 +0.12） */
const OSM_LEAF_BACK = /* glsl */ `
// 叶背灰绿弱档（Unknown → 灰绿端工程档——深绿基提亮去饱和：R+8%/G+10%/B+6%）：gl_FrontFacing 区分背面（背面法线由 three 双面光照自动翻转，
// 只调固有色）；两面糙度差 +0.12（革质上面光亮——camphor +0.16 / 朴 +0.12 带内中低档）；纯 ALU 零采样零分支
diffuseColor.rgb *= mix(vec3(1.08, 1.10, 1.06), vec3(1.0), float(gl_FrontFacing));
`;

// ── 花域体（blossom 卡专属段）────────────────────────────────────────────────────

/** 花域头（alpha 调用 + 冠面粉晕带场；High/Mid/Low 同体——档差在 osmFlowerAlpha 变体） */
const OSM_FLOWER_HEAD = /* glsl */ `
// osmanthus:flower —— 花簇卡 SDF 裁切（方案 A 平移不变——v<6.0 花簇域，冻结 v 契约消费）
float osmFBudFrac = 0.14 + 0.08 * (0.5 + 0.5 * sin(vTreePos.x * 0.81 + vTreePos.z * 0.49) * sin(vTreePos.y * 0.57 - vTreePos.x * 0.40 + 2.1)); // 冠面粉晕带（ALU 低频场调制蕾比 0.14–0.22 弱档——蕾乳白-淡黄端微富集带，低于 spectabilis 0.20–0.32 一档：蕾-花色差弱）
float osmFVar; float osmFBud; float osmFTint; float osmFTube;
float osmFAlpha = osmFlowerAlpha(vUv, osmFSpread(vTreePos, vCardNrm), osmFBudFrac, osmFVar, osmFBud, osmFTint, osmFTube);
diffuseColor.a = osmFAlpha;
osmCardAlpha = osmFAlpha; // 跨 include 域变量（透光消费）
`;

/** 花域色合成（黄白-金黄 hash 连续域 → 瓣谷微暗/瓣缘留白 → 中心管口深化 → 蕾淡色
 *  微富集 → 花梗绿褐细位——三档同体；色锚常量 = 冻结接口①六值 import 单源直进
 *  GLSL 绝对赋值） */
const OSM_FLOWER_COLOR = /* glsl */ `
// 朵级色层 = 黄白端 #e6e1b4 → 金黄端 #e1b464 hash 连续域统计承载（银桂-金桂主带——default 读向三源一致；
// 谱系链第九点淡黄-金黄系族内首黄端；橙红丹桂端域外不入〔FOC 栽培品种级裁定句〕）
vec3 osmFCol = mix(${v3(flowerLinear)}, ${v3(flowerGoldLinear)}, pow(osmFVar, 1.15)); // 逐朵谱位（pow1.15 偏黄白端——default 主锚浅端读向）
osmFCol *= vec3(osmFTint); // 瓣谷微暗 + 瓣缘外留白深一档（High cos4θ 场；Mid/Low 恒 1.0 中性）
osmFCol = mix(osmFCol, osmFCol * vec3(0.92, 0.84, 0.70), osmFTube * 0.40); // 中心管口深化（裂至近基短管 0.5–1mm 的管口读向——弱表达弱档）
osmFCol = mix(osmFCol, osmFCol * vec3(1.05, 1.04, 0.98), osmFBud * 0.45); // 蕾端淡色微富集（弱档——蕾乳白-淡黄端亮微升）
// 簇轴/花梗绿褐细位（结构骨架罩——第二次场求值取轴带通道，spectabilis/lagerstroemia 同法；花梗细弱 4–10mm FRPS）
vec4 osmFRach = osmFStrand(osmFSpread(vTreePos, vCardNrm), vUv.y, vUv.x);
float osmFPed = smoothstep(-0.004, 0.004, osmFRach.x); // 轴带罩（簇轴 + 梗基网络）
osmFCol = mix(osmFCol, osmFCol * vec3(0.52, 0.60, 0.42), osmFPed * 0.55); // 花梗/簇轴绿褐（细带罩——朵间绿位读向）
diffuseColor.rgb = osmFCol;
`;

/** 背光透射（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调映射管线）。
 *  叶域：**0.215 中低档**（常绿革质深绿——ligustrum 0.21 < osmanthus 0.215 < camphor
 *  0.22 革质带内中低档）+ 深绿透光色；花域：**0.10 弱档暖白**（mm 级薄瓣小朵 + 簇
 *  密度散射——族内最低一档记档，vs lagerstroemia 0.12）。 */
const OSM_CANOPY_TRANSLUCENCY = /* glsl */ `
// osmanthus:canopy —— 背光透射（v 域双分支）：叶 0.215 革质中低档（常绿深绿——ligustrum 0.21 < osmanthus < camphor 0.22）深绿光晕 / 花 0.10 弱档暖白（mm 级薄瓣簇散射——族内最低档）
#if NUM_DIR_LIGHTS > 0
  float osmBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float osmTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.413 + 0.49); // 逐叶透光强度变奏（声明提升域顶——叶分支消费，跨 include 作用域守卫）
  if (vUv.y >= 6.0) {
    outgoingLight += vec3(0.50, 0.86, 0.32) * directionalLights[0].color * pow(osmBackF, 3.0) * osmTransVar * osmCardAlpha * 0.215;
  } else {
    outgoingLight += vec3(0.99, 0.96, 0.86) * directionalLights[0].color * pow(osmBackF, 3.0) * osmCardAlpha * 0.10; // 黄白簇弱透（暖白——逆光绿冠白点层读向）
  }
#endif
`;

/** default 卡透射（叶域 only——花域分支不编译） */
const OSM_DEFAULT_TRANSLUCENCY = /* glsl */ `
// osmanthus:canopy:default —— 背光透射（叶域 only——default 卡零花簇卡）
#if NUM_DIR_LIGHTS > 0
  float osmBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float osmTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.413 + 0.49);
  outgoingLight += vec3(0.50, 0.86, 0.32) * directionalLights[0].color * pow(osmBackF, 3.0) * osmTransVar * osmCardAlpha * 0.215;
#endif
`;

// ── 皮（组 0）配方主体（<map_fragment> 后注入）────────────────────────────────────

/**
 * 皮域：灰褐单色调微变（三档共用——Low 保留面的唯一采样）。**第 19 语言同系变体
 * 零皮孔横纹语直接复制第三例**：第 18 系的横纹皮孔带场（格 hash 抖动）整段不进
 * ——平滑主态唯一采样面即本微变（±4%——mume/spectabilis 第 19 平滑机制同型同值）。
 */
const OSM_BARK_TONE = /* glsl */ `
float osmTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(71.3, 43.9)); // 单色调微变 ±4%（灰褐平滑单色系——第 19 语言零皮孔零横纹零三色带；FRPS「树皮灰褐色」唯一种级直句 + NC State Smooth 单源）`;

/**
 * 小枝黄褐单档门控（三档共用——结构剪影项 + 近景身份点；**FRPS「小枝黄褐色，无毛」
 * 单源——vs spectabilis/micromalus 小枝两档：色源单一记档一档**；cerasifera/
 * fraxinus 门控语法）。高度带门控按树高锚 **5.0m 写死等比重算**（= spectabilis
 * 2.8/4.2 × 5.0/6.0——3c 实测同步轮回调位，模块头记档）；皮管 v = 累计弧长契约
 * 注记——细枝管 v 小。
 */
const OSM_BARK_TWIG = /* glsl */ `
// 小枝黄褐档（FRPS「小枝黄褐色，无毛」单源——色源单一一档〔vs spectabilis 红褐/紫褐两档〕）：
// 5.0m 写死锚门控带（= spectabilis 2.8/4.2 × 5.0/6.0 等比重算；3c 实测同步轮回调位）；皮管 v = 累计弧长契约注记——细枝管 v 小
float osmTwigYb = smoothstep(2.33, 3.50, vTreePos.y) * (1.0 - smoothstep(0.44, 0.92, vUv.y)); // 小枝黄褐域（5.0m 写死带——中高位细枝段）
`;

/** High：合成（色调微变 + 干基暗化 + 小枝黄褐档；**无纹带段——第 19 语言零皮孔**） */
const OSM_BARK_MUL = /* glsl */ `
vec3 osmBarkMul = vec3(0.96 + 0.08 * osmTone); // 灰褐基底（平滑主态——微变 ±4% 弱于横纹族 ±5%）
osmBarkMul *= mix(vec3(1.0), vec3(0.91, 0.90, 0.89), (1.0 - smoothstep(0.25, 1.25, vTreePos.y)) * 0.5); // 干基暗化（家族惯例低调项——5.0m 档等比 = spectabilis 0.3–1.5 × 5/6）
osmBarkMul = mix(osmBarkMul, osmBarkMul * vec3(1.16, 1.02, 0.78), osmTwigYb * 0.45); // 小枝黄褐（FRPS 单源——R 升 B 降黄褐读向；弱档 0.45）
diffuseColor.rgb *= osmBarkMul;
`;

/** Mid：合成（去干基暗化——低调项；小枝黄褐档保留——中距「灰褐平滑干 + 冠缘黄褐细枝」身份） */
const OSM_BARK_MUL_MID = /* glsl */ `
vec3 osmBarkMul = vec3(0.96 + 0.08 * osmTone);
osmBarkMul = mix(osmBarkMul, osmBarkMul * vec3(1.16, 1.02, 0.78), osmTwigYb * 0.45);
diffuseColor.rgb *= osmBarkMul;
`;

/** Low：合成（色调均值化常量 + 小枝黄褐档保留——远距剪影项；零噪声采样） */
const OSM_BARK_MUL_LOW = /* glsl */ `
vec3 osmBarkMul = vec3(1.0); // 色调均值化（±4% 微变远距不可辨）
osmBarkMul = mix(osmBarkMul, osmBarkMul * vec3(1.16, 1.02, 0.78), osmTwigYb * 0.45); // 小枝黄褐档（结构剪影项三档保留——冠缘黄褐细枝读向）
diffuseColor.rgb *= osmBarkMul;
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（腋生花簇卡 + 成叶双域 v 路由——**团簇卡第四消费者·紧凑档 + 花叶同放
 * 双卡第五例〔cerasifera 型〕**）。preset 双路由（几何侧按卡分源，cerasifera 型
 * 镜像第五例）：缺省/'default'/未知 id = default 常绿深绿满冠长季主视觉相（叶域
 * only——**花域分支不编译**，program 更瘦；**常绿身份卡**：族内首例非落叶
 * default——秋冬亦绿冠；叶色端 = 常绿深绿直锚，与 blossom 成叶共用色域零键控
 * 〔常绿 + 秋花无幼叶相〕）；'blossom' = 秋季花叶同放混布相（v<6.0 花簇域〔簇心
 * 列 + 短簇轴带 + 紧凑朵列 + 紧凑包络 + 朵级 4 裂色层 + 黄白-金黄连续域 + 蕾淡色
 * + 花梗绿褐〕+ v≥6.0 成叶域〔常绿深绿——成叶同域零键控〕）。level 分档（缺省
 * 'high'）：Mid 花域 SIMPLE（**alpha 结构同源**——点簇剪影；朵级 cos4θ/管口/瓣形
 * 场随档去）+ 叶域去弱齿载波/叶脉/叶团（**叶 SDF 两变体——弱齿非身份承重 Mid 即
 * 去记档**；透射 High/Mid 保留——逆光绿晕中距读向）；Low 再去透射，片元零噪声。
 * 风动三档两卡同源不动（档间/卡间风相位一致 = 身份一致；花簇卡快颤档经 uv.y 域
 * 开关与叶档差异化）。
 * 底参：blossom 基色 OSMANTHUS_FLOWER_CARD_COLOR 黄白端（开花主锚——谱系链第九点
 * 浅端）/ default OSMANTHUS_LEAF_CARD_COLOR 常绿深绿（多处同源——CROWN_PRESETS
 * 行〔3c 接线〕↔ meta presets swatch〔3a〕，经 OSMANTHUS_PRESET_COLOR_ANCHORS）/
 * m 0 / r 0.48（革质光亮——camphor 0.50 / ligustrum 0.44 革质带内中值偏 camphor；
 * 花域 0.72 经 roughnessmap 注入域覆写）/ DoubleSide（卡面双面可见）/
 * alphaTest 0.5 + alphaToCoverage（SDF 裁切）。构造色为记账位（GLSL 域内绝对赋值
 * ——花/叶基色不共享 uniform 通道）。
 */
export function createOsmanthusCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const isBlossom = preset === 'blossom';
  const material = new THREE.MeshStandardMaterial({
    color: isBlossom ? OSMANTHUS_FLOWER_CARD_COLOR : OSMANTHUS_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = 冻结接口①六值 profile 单源）
    metalness: 0,
    roughness: 0.48, // 叶域底参（革质光亮——camphor/ligustrum 革质带内中值偏 camphor；花域 0.72 经 roughnessmap 注入覆写）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime }; // 材质级（TimeUniformService 扫描面）
  // 叶 SDF 两变体（SDF 单一来源分档——弱齿非身份承重 Mid 即去记档）
  const leafSdf = level === 'high' ? OSM_LEAF_SDF : OSM_LEAF_SDF_SIMPLE;
  const flowerAlpha = level === 'high' ? OSM_FLOWER_ALPHA : OSM_FLOWER_ALPHA_SIMPLE; // 朵级 4 裂场只在近景 High
  const leafBody = level === 'high'
    ? OSM_LEAF_HEAD + OSM_LEAF_CLUMP + OSM_LEAF_SHADE + OSM_LEAF_VEIN + OSM_LEAF_MUL_HIGH + OSM_LEAF_BACK
    : OSM_LEAF_HEAD + OSM_LEAF_SHADE + OSM_LEAF_MUL_SIMPLE + OSM_LEAF_BACK; // Mid/Low 同体（档差在 SDF / 透光注入）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl 分支消费——块外声明防作用域遮蔽）
  const domainVars = 'float osmCardAlpha = 1.0; float osmClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isBlossom
    ? /* glsl */ `
// osmanthus:canopy:blossom —— 冠卡双域 v 路由（花簇卡域 v∈[0,6) + 成叶域 v∈[6,7)——冻结 v 契约消费；秋季花叶同放混布相）
${domainVars}if (vUv.y >= 6.0) {
${leafBody}
} else {
${OSM_FLOWER_HEAD}${OSM_FLOWER_COLOR}
}`
    : /* glsl */ `
// osmanthus:canopy —— 叶域 only（default 卡零花簇卡——花域分支不编译；常绿深绿满冠长季主视觉相〔常绿身份卡〕，叶色端与 blossom 成叶共用深绿域零键控〔常绿 + 秋花无幼叶相〕）
${domainVars}${leafBody}`;
  const transl = isBlossom ? OSM_CANOPY_TRANSLUCENCY : OSM_DEFAULT_TRANSLUCENCY;
  const roughness = isBlossom
    ? (level === 'high'
      ? `if (vUv.y >= 6.0) {
  roughnessFactor = clamp(0.48 + (osmClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.12, 0.05, 1.0); // 叶域：叶团糙度 + 两面糙度差（革质上面光亮——背面哑光 +0.12 中低档）
} else {
  roughnessFactor = 0.72; // 薄瓣微泽（mm 级小朵漫射）
}`
      : `if (vUv.y >= 6.0) {
  roughnessFactor = clamp(0.48 + (1.0 - float(gl_FrontFacing)) * 0.12, 0.05, 1.0); // Mid/Low 叶域（两面糙度差保留）
} else {
  roughnessFactor = 0.72; // 薄瓣微泽
}`)
    : (level === 'high'
      ? 'roughnessFactor = clamp(0.48 + (osmClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.12, 0.05, 1.0); // 叶域：叶团糙度 + 两面糙度差（革质上面光亮——背面哑光 +0.12 中低档）'
      : 'roughnessFactor = clamp(0.48 + (1.0 - float(gl_FrontFacing)) * 0.12, 0.05, 1.0); // Mid/Low 叶域（两面糙度差保留）');
  // 顶点/片元声明段预拼装（isBlossom 分支——花域 varying/函数不进 default 程序）
  const vCardNrmDecl = isBlossom ? 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n' : '';
  const vCardNrmAssign = isBlossom ? 'vCardNrm = normal;\n' : '';
  const flowerFuncs = isBlossom ? `${OSM_FLOWER_STRAND}\n${flowerAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${OSM_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${OSM_WIND}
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
  material.customProgramCacheKey = () => `osmanthus:canopy${levelKeySuffix(level)}${isBlossom ? ':blossom' : ''}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 皮材质（组 0）：**第 19 语言同系变体「灰褐平滑带」直接复制第三例**（Step 1 裁定
 * 5——spectabilis 变体 → micromalus → 桂花跨属〔木犀科〕；弱证据双单源〔FRPS 灰褐
 * 唯一直句 + NC State Smooth〕不立第 20 新语言号，【工程设定无现实基准】标注）。
 * **小枝黄褐单档**（FRPS「小枝黄褐色，无毛」单源——色源单一一档记档 vs
 * spectabilis/micromalus 两档）+ 无毛降糙 −0.08 光泽档；高度带门控按树高锚 5.0m
 * 写死等比重算（2.33/3.50——3c 实测同步轮回调位）。**零皮孔横纹语**（第 18 系
 * 横纹皮孔带场整段不进——三志书皮句缺口）；**老化路径无记载不进**（纵裂/剥落/
 * 沟洼均不编造）；苔藓/地衣不做；微起伏归几何层（barkRelief profile 承载——平滑
 * 缓变浅浮雕 0.011/{3,5}/drift 3）。level 分档（缺省 'high'）：Mid 去干基暗化
 * （低调项；小枝黄褐档保留——中距「灰褐平滑干 + 冠缘黄褐细枝」身份）；Low 色调
 * 均值化 + 小枝黄褐档保留（远距剪影项），零噪声采样。风动 = 整树缓摆与卡同公式
 * 同相位（aBend 恒 0 快颤层天然不作用）。**干变不随卡（冻结接口⑥——两卡同渲
 * 干皮，preset 无参）**。
 * 底参：灰褐主调 #8d8a85（FRPS 直句 + 同系变体跨属同值直承——R−G = 3 微暖灰去
 * 绿偏 / 亮度 138 第 19 带内中间位）/ m 0 / r **0.63 平滑主态光泽档**
 * （spectabilis/micromalus 同型同值）/ FrontSide（皮管闭合实体——无裁切无
 * alphaTest）。
 */
export function createOsmanthusBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: OSMANTHUS_BARK_COLOR, // 灰褐（第 19 语言同系变体跨属第三例——同域同值直承；R−G=3 去绿偏 / 亮度 138 带内中间位）
    metalness: 0,
    roughness: 0.63, // 平滑主态光泽档（第 19 平滑机制同型同值——spectabilis/micromalus 直承）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 纹带域 = 皮圆柱 uv（u=环绕一周、v=累计弧长）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime };
  // 第 19 语言零纹带段——barkBody 无 BAND 段（色调微变 + 小枝黄褐档 + 合成）
  const barkBody = level === 'low'
    ? OSM_BARK_TWIG + OSM_BARK_MUL_LOW // Low：零噪声采样（色调均值化常量 + 小枝黄褐档）
    : level === 'mid'
      ? OSM_BARK_TONE + OSM_BARK_TWIG + OSM_BARK_MUL_MID
      : OSM_BARK_TONE + OSM_BARK_TWIG + OSM_BARK_MUL;
  const body = `${barkBody}`;
  const barkRoughness = level === 'high'
    ? 'roughnessFactor = clamp(0.63 - osmTwigYb * 0.08 + (1.0 - smoothstep(0.25, 1.25, vTreePos.y)) * 0.02, 0.05, 1.0); // 小枝无毛降糙（FRPS「无毛」直译——光泽档 −0.08）+ 干基微糙（平滑主态 0.63 底）'
    : level === 'mid'
      ? 'roughnessFactor = clamp(0.63 - osmTwigYb * 0.08, 0.05, 1.0); // Mid：小枝降糙保留'
      : 'roughnessFactor = 0.63; // Low：平滑光泽档基底（远距镜面剪影不可辨——键一致性保留底参）';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${OSM_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${OSM_WIND}`,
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
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <roughnessmap_fragment>',
      `#include <roughnessmap_fragment>
${barkRoughness}`,
    );
  };
  material.customProgramCacheKey = () => `osmanthus:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：osmDepthAlpha 双分支（花簇卡
 * SIMPLE alpha / 叶卡 SDF / 干皮实心守卫）+ alphaTest 0.5。level 分档（leaf SDF
 * 档内同步——High = 弱齿版 / Mid·Low = 简版；花域 SIMPLE 三档同体——影 texel
 * ~16cm 下朵级不可辨，影 pass 不吃朵级账）。**深度片元不挂噪声库**——SDF/花簇
 * 字符串零 facVnoise 引入（inline sin-hash ALU；引入即深度编译暴雷——保护性约束）。
 * 花域横向坐标重建与表面同式同名（vTreePos = position〔depth 无风动〕/ vCardNrm =
 * 原始 normal——Color/Depth 裁切语义一致）。干皮守卫：皮组（aLeafRand 恒 0）→
 * step(0.0001) mix 实心——多材质网格共用本深度材质时皮组不被卡 SDF 误裁
 * （platanus 恒等 attribute 实心守卫先例）。**不随卡分叉**（v 域双分支恒在——
 * Runtime 跨卡共享一份深度材质，koe「深度色无关」先例同款）。风动位移不进 depth
 * pass（静态影取舍，沿先例）；影 pass 侧向由 shadowMap 按主材质 DoubleSide 覆写
 * 为双面（卡两面皆可投影）；alphaTest 由 shadowMap 按主材质 alphaToCoverage 覆写
 * 为 0.5（与本值一致）。
 */
export function createOsmanthusCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv
  const leafSdf = level === 'high' ? OSM_LEAF_SDF : OSM_LEAF_SDF_SIMPLE; // 档内与表面一致（弱齿 High / 简版 Mid·Low）
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aLeafRand;
varying float vLeafRand;
varying vec3 vTreePos; // 花域横向坐标重建用（= position——depth 无风动，与表面风前捕获同值）
varying vec3 vCardNrm; // 原始 normal attribute（与表面材质同名同值——花簇 SDF 单一来源前提）`,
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
${OSM_FLOWER_STRAND}
${OSM_FLOWER_ALPHA_SIMPLE}
${OSM_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = osmDepthAlpha(vUv, vLeafRand); // 双分支：花簇 SIMPLE alpha / 叶卡 SDF / 干皮实心守卫`,
    );
  };
  material.customProgramCacheKey = () => `osmanthus:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（冻结接口⑤——3a asset 入口声明的冻结消费面）────────────────────────

/** 三件套返回形（bark / canopy / canopyDepth 为 3a 侧声明的冻结件名——契约序 [皮, 冠卡] 归 asset 入口 build） */
export interface OsmanthusMaterialsBundle {
  bark: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（冻结接口⑤——3a asset 入口 build 的冻结消费面：
 * `buildOsmanthusMaterials(level, preset) → { bark; canopy; canopyDepth }`）。
 * (level, preset) 路由序沿家族先例 createXxx(level, preset) 形态收拢：canopy 随
 * preset 双路由（default 花域分支不编译 / blossom 全配方）；bark 无 preset 参
 * （干变不随卡——冻结接口⑥，两卡同渲干皮）；canopyDepth 不随卡分叉（v 域双分支
 * 恒在——Runtime 跨卡共享一份）。每次调用三件全部 new（D17 所有权随调用移交，
 * 禁止模块级共享对象——缓存 dispose 语义）；level 缺省 'high'。
 */
export function buildOsmanthusMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): OsmanthusMaterialsBundle {
  return {
    bark: createOsmanthusBarkMaterial(level),
    canopy: createOsmanthusCanopyMaterial(level, preset),
    canopyDepth: createOsmanthusCanopyDepthMaterial(level),
  };
}
