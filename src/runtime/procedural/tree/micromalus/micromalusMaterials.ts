/**
 * runtime/procedural/tree/micromalus/micromalusMaterials —— 西府海棠
 * （*Malus × micromalus* Makino〔FRPS 36:386 条目 11〕，asset_tree_micromalus）
 * 冠卡（花簇 + 叶双域）/ 皮 / 冠卡影深度材质（T013.6 Step 3b，阔叶族第二十材质实例——
 * **花木族第六成员·苹果属第二例 + 团簇卡结构第三消费者 + 花叶同放双卡第三例〔cerasifera
 * 型〕+ 粉系主花色族内首例〔开瓣自身瓣内径向双色——族内首个〕+ 皮第 19 语言
 * spectabilis 变体直接复制**）。
 *
 * 职责：复制十九先例已验收的配方方法（onBeforeCompile 注入工厂全套纪律：replaceOnce
 * 缺失即抛 / customProgramCacheKey 必写且键唯一 / 原生 chunk 原句保留后追加 /
 * <color_fragment> 绝不触碰），物种配方按西府海棠自己的 Reference Spec 换装——Spec
 * docs/research/micromalus-reference.md **1.0**（任务书锚点 1.0，开工前已校验一致；
 * 生产一律以「消费摘要」区为准，花色/叶/皮色值域下钻 §5）。
 *
 * 【与几何侧的冻结接口（主代理简报冻结，不得偏离；偏离清单见文件尾「镜像偏离记档」
 *   ——全部为简报明示的设计差异，非契约破例）】
 *   - 三工厂签名（简报冻结⑤）：createMicromalusCanopyMaterial(level, preset) /
 *     createMicromalusBarkMaterial(...) / createMicromalusCanopyDepthMaterial(...)
 *     => MeshStandardMaterial / MeshDepthMaterial；每次调用全部 new（D17）。**双卡双
 *     路由（cerasifera 型镜像第三例——花叶同放型）**：default = 绿叶满冠长季主视觉
 *     （叶卡 only——canopy 工厂叶域 only 配方，花域分支不编译）；blossom = 花季花叶
 *     同放混布相（花簇卡 + 幼叶嫩绿混布——v 域双分支全配方）。缺省/'default'/未知
 *     id → default 配方；'blossom' → blossom 配方（简报冻结②）。
 *   - **色锚六值（简报冻结①——单源 = micromalusShapeProfile 的
 *     MICROMALUS_PRESET_COLOR_ANCHORS，本文件 import 消费不得自定义；合并对账
 *     2026-10-03 收口：3a 会话内落地，六值与冻结值逐位一致零偏差）**：flower 瓣缘
 *     粉 0xeecdda / bud 蕾 carmine 0xe6a0b9 / petalCore 瓣心近白 0xfaf8f6 / leaf
 *     0x6aa14d / bark 0x8d8a85 / crownBlossom 远距混相冠色 0xe1d2d2（后者 = 3c
 *     CROWN_PRESETS 消费面，材质 GLSL 零消费——三处同源锚点）。
 *   - **uv 契约（spectabilis 冻结契约逐字镜像 + 瓣内径向渐变子域〔简报冻结③〕）**：
 *     花簇卡 uv.u = 逐卡相位（序内同值，**不得当横向空间坐标用**——011.6 缺陷根因）；
 *     横向重建走平移不变方案 A：s = dot(风前 position, normalize(cross(UP, 卡法线)))/
 *     0.23。**v 域分配冻结：花簇卡域 v∈[0.0,6.0) / 叶卡域 v∈[6.0,7.0)**——材质域
 *     阈值 6.0；叶域归一 (v−6.0)/0.97（顶边 0.03 安全边，koe 果域同款）。蕾/开瓣/
 *     萼区分 = 花簇域内 SDF 子域（hash 子域，非 v 分域）；花簇域 v 采原始域坐标平移
 *     不变场消费。**瓣内径向渐变子域（径向 0→1——冻结接口③，合并对账 2026-10-03
 *     收口：3a 实装 = 顶点属性 aPetalRadial〔花簇卡根 0〔聚簇基点·梗汇聚位·朵心域
 *     读向端〕→ 尖 1〔聚簇外围·瓣缘域读向端〕卡内线性；叶卡/皮组恒 0〕；3a 模块头
 *     消费语义 = **两层复合**——通道提供聚簇径向基 + 3b SDF 朵内真径向（mcmFD/
 *     mcmFRad 瓣形半径场归一，0 = 朵心 → 1 = 瓣缘），与 v 域/aBend 语义正交禁止互
 *     替 → 本侧消费两点：①渐变调幅 mcmRdlEff = mcmFRdl × mix(0.84, 1.0,
 *     vPetalRadial)〔簇基端压缩向瓣心近白端、外围满幅至瓣缘粉端〕②蕾 carmine 聚簇
 *     基点富集 budFrac × (1 + 0.30·(1−vPetalRadial))；缺省属性 0 = 簇基端行为无
 *     NaN〕**。**uv 帧域档位表（模块头记档——供几何侧对账；3a 实装帧域 = 花簇
 *     [0.0,5.95] / 叶 [6.0,6.97] ⊂ 本表域）**：v∈[0,6) 花簇卡（团级 alpha + 朵级
 *     色层 + 瓣内径向渐变层）/ v∈[6,7) 叶卡（归一 0.97）/ 皮组 = 圆柱 uv（u 环绕 /
 *     v 累计弧长，aLeafRand ≡ 0 恒等实心）。
 *   - attribute 接线（简报冻结④）：树位 vTreePos（风前 position）/ 卡法线 vCardNrm
 *     （原始 normal attribute——花簇卡横向重建专用；**卡法线与 UP 非共线为几何侧卡
 *     姿态前提**，合并对账项②）；aSeed/aBend/aLeafRand 契约字段沿用（aSeed 恒 0
 *     缺省路径安全；卡内 aBend 根<尖）；**树高锚 = 3.8m 写死（×0.26316——简报冻结：
 *     heightDomain slot-0 ≈3.8m 预定〔2.5–5m 三源公园典型中值偏上——族内最矮端〕，
 *     与几何侧对齐 ±2%，3c Stage 实测后偏差 >2% 归校准轮同步回调〔回调位 =
 *     MCM_WIND position.y × 0.26316 行 + 皮门控两带 MCM_BARK_TWIG 两行 +
 *     MCM_LEAF_SHADE 冠基行；摆幅 0.035 / 频率 1.22 为绝对物理量不随锚联动〕）**；
 *     冠基 1.45m 工程占位（3.8m 档 0.38 挂高段读向——spectabilis 2.3/6.0 等比）。
 *     两卡同渲干皮故树高锚与 preset 无关。⑥皮面跨卡恒等（bark 工厂无 preset 参）。
 *   - 深度材质同源 GLSL：SDF alpha 与表面材质共享同一 GLSL 字符串
 *     （shadow-visual-sop §1.4）；表面/深度 vTreePos/vCardNrm 同名同值接线；深度
 *     材质不随卡分叉（v 域双分支恒在——**Runtime 跨卡共享一份深度材质**，koe 先例
 *     「深度色无关跨卡共享」同款）。
 *
 * 【花簇卡 SDF——团簇卡结构第三消费者（spectabilis 团簇卡直接复制 + 参数面改写，
 *   Step 1 裁定 2；限定文件内最小扩展）】
 *   结构 = **斜枝列梳 + 伞房团链 + 朵级近圆短爪五瓣场**三层平移不变 SDF（全 ALU
 *   零噪声）：
 *   ① 横向重建 mcmFSpread：花簇卡 uv 无横向空间坐标（u = 逐卡相位）→ 取绝对横向量
 *      s = dot(position, 卡水平轴)/0.23（卡水平轴 = normalize(cross(UP, 卡法线))；
 *      /0.23 = 花簇卡宽域中值本地单源——聚簇径 4–6cm〔FOC 直证〕与 spectabilis 同
 *      带推定，合并对账项②；±号对 |s| 结构无关）。表面/深度两材质同名同值
 *      （vTreePos = 风前 position / vCardNrm = 原始 normal）。
 *   ② 斜枝列梳 + ③ 伞房团链（spectabilis 参数面直接复制——伞形总状〔FRPS〕vs 伞房
 *      近伞形〔spectabilis〕同为短轴聚簇顶生，聚簇径 4–6cm 同带 → 结构参数零改写）：
 *      枝列间距 0.45–0.51 / 逐卡相干倾角 ±0.22 / 细带连枝半宽 0.014–0.019（花梗
 *      2–3cm 双源同 spectabilis——长梗网络）/ 团距 0.33–0.39 / 团径 0.25–0.28 /
 *      94% 团位有团（缺席 = 团链断口）；各向同性比 ASP = 1/0.85 进团距度量（家族
 *      冻结比）。**JS 镜像锚（调参收口值）：每团朵数中位 6 / p10 3 / p90 7——
 *      「伞形总状花序，有花4-7朵」三源 Verified 的统计实现（朵格 0.160 + 94% 格
 *      有朵上探——朵数带 4–7 vs spectabilis 4–6 上延 1 朵的统计承载；卡窗填充率
 *      ≈0.618 团簇卡同型带）**。
 *   ④ 朵级近圆短爪五瓣场（**色层——不影响 alpha**，族判例：朵级真实裁切破影 pass
 *      亚像素稳定 + 拉低 M25 花覆盖〔带 0.75–0.90〕）：朵格 0.160 ≈ 花径 ca.4cm
 *      档/卡宽 0.23 直读（vs spectabilis 0.170——4–5cm 档微收；格即朵距）；格中心
 *      链场门控（团内朵存在）+ **94% 格有朵**（step 0.06——上探一档 vs spectabilis
 *      92%：朵数带 4–7 承载；6% 留白——疏松孔隙）；**五瓣免 atan 复数幂 z⁵→cos5θ**
 *      （族内共用第六例）+ **瓣形场改写点 = 近圆短爪**（vs spectabilis 卵形带爪
 *      谷 0.47）：瓣缘半径场 r(θ) = Rb·(0.52 + 0.35·P^0.58)——**谷 0.52 浅于
 *      spectabilis 0.47（短爪——FRPS「基部有短爪」三源，爪深浅一档）+ 峰 0.87 +
 *      pow0.58 瓣端圆（FOC「apex rounded」端圆佐证 + 照片双问主形近圆/圆卵——窄
 *      椭圆并载变幅不入主形）；谷径比 0.598 = 族内最浅谷（spectabilis 0.540 带爪
 *      深谷 < mume 圆瓣 0.587 < micromalus 近圆短爪）**；朵半径 0.078–0.090（花径
 *      ca.4cm 三源裁定直读——瓣 1.5cm×5 算术自洽）。
 *   ⑤ **蕾 carmine→开粉外深内浅瓣内径向渐变（族内首个开瓣自身双色——Step 1 裁定
 *      2/3）**：蕾子域 hash < budFrac → 蕾盘（0.032–0.044 实盘）整域**绝对混合蕾
 *      carmine** MICROMALUS_FLOWER_BUD_COLOR #e6a0b9（R−G = 70——Spec 蕾端 50–70
 *      带内：照片 (230,160,185)/(230,180,200) 双问同向；Bean's「clear pink from
 *      carmine buds」）；budFrac = 0.20 + 0.12·冠面带场 → 0.20–0.32（沿
 *      spectabilis 常档——蕾/开两态 hash 子域）；**瓣内径向渐变层** = 开瓣基色
 *      mix(瓣心近白 #faf8f6, 瓣缘粉 #eecdda, pow(rdl, 1.15))——rdl = mcmFD/
 *      mcmFRad 瓣形半径场归一（0 = 朵心/瓣心 → 1 = 瓣缘；pow1.15 外深内浅偏缘端
 *      读向——照片双问 缘 (238,205,218) R−G≈33 / 心 (250,248,246) R−G≈2 两端锚；
 *      开瓣主读 R−G 33 = 谱系链第七点 8/20/36/17/10·60/33——cerasifera 20 与
 *      persica 36 带间）；逐朵粉深浅谱位乘子（浅端微收 R−G 33→≈29——不越 persica
 *      36 深端）。
 *   ⑥ 蕊盘黄约 20 瓣稍短（spectabilis 蕊盘先例第二消费者——FRPS「雄蕊约20，花丝
 *      长短不等，**比花瓣稍短**」Verified → 外露可见）：开朵中心黄盘 d∈[0.018,
 *      0.050]（盘外缘 0.050 ≈ 0.68 瓣峰径——vs spectabilis 瓣半长 0.038 ≈ 0.5：
 *      「稍短」vs「之半」读向上探一档）× (1.00,0.88,0.46)·0.78。
 *   ⑦ **萼片弱表达域**（花卡萼位 = 花期常态在花——FRPS 花描述含萼片形态三源；「多
 *      数脱落少数宿存」为果期性状不进花卡，Step 1 裁定 2；萼色 Unknown 绿萼工程档
 *      承接；mume 亚像素纪律：SDF 域存在性进测试锁定，可见性不承诺）：开朵瓣间谷
 *      心环带（d∈[0.044,0.130] 环——三角卵形-披针形 5–8mm 工程档〔vs spectabilis
 *      2–4mm 环带放大一档，FRPS「萼片与萼筒等长或稍长」〕）+ 蕾下半盘（萼片包裹
 *      蕾基读向），绿萼 ×(0.55,0.82,0.52)·0.45；**Mid/Low/depth 随档去**（近景子
 *      域）。
 *   ⑧ 花梗淡绿细位（沿 spectabilis 复制——FRPS「花梗长2-3厘米，嫩时被长柔毛」
 *      长度承重同款；**Spec 照片双问花梗红调弱承重未进简报改写清单 → 缺口候选记
 *      档归主代理**，文件尾⑧）：细带连枝域 ×(0.44,0.58,0.40)·0.55。
 *
 * 【叶 SDF——椭圆-长椭圆尖锐锯齿单级细载波（default 满冠主卡 + blossom 幼叶共用
 *   域——两卡逐字同源，无 preset 键控红端〔Spec 新叶微红褐 Inferred 弱倾向不承重
 *   ——强度分歧，Step 1 裁定 1 无键控第三例〕）】
 *   - 包络（谱位沿用 spectabilis 域——长宽比 ≈2.0–2.7:1 与 2.3–2.6 近同，形不变）：
 *     椭圆↔长椭圆逐叶变奏（FRPS「长椭圆形或椭圆形」长椭圆列序首 Verified——指数
 *     0.92–1.06 逐叶 rand，峰 v 0.47–0.52 中带）+ 变指数收口 mix(0.80→1.14)（基
 *     部楔形稀近圆形 0.80——FRPS「基部楔形稀近圆形」/ 先端短渐尖-圆钝 1.14〔急尖
 *     端 1.18 为简报外缺口候选记档⑦〕）；**长宽比与尺度域〔5–10×2.5–5cm 大一档
 *     ——vs spectabilis 5–8×2–3〕归几何侧卡长/宽参数**，SDF 只管包络。
 *   - **尖锐锯齿单级细载波（幅值/频率微调档——FRPS「边缘有尖锐锯齿」+ 差分句「锯
 *     齿稍锐」vs spectabilis「紧贴细锯齿」三源差分）**：载波 2π·10.5 = 65.97
 *     （**10.5 齿/侧——频率微调一档**：vs spectabilis 11 齿最密档；叶尺度放大一
 *     档〔中值长 7.5 vs 6.5cm〕下物理齿距 0.71 vs 0.59cm——粗一档非细；zelkova
 *     62.83 载波不撞号）pow **2.1 锐**（「尖锐」直读——锐于 spectabilis 1.8 钝细
 *     贴伏、钝于 mume 2.4 小锐一档）+ **峰幅 0.014**（幅值微调一档——vs
 *     spectabilis 0.012 全族最小幅上探，仍 < mume 0.016「小」档；「稍锐」外伸读
 *     向）；齿布全缘端部渐隐（族同型 gate）。**vs yedoensis 重锯齿两级（56.55/
 *     131.9）不串种**。JS 镜像：峰谷缘交替 ≈0.39（spectabilis 同法 0.23）——锐
 *     齿可辨档。
 *   - Mid = **齿带版**（族判例镜像：中距细齿亚像素化 → 粗齿带剪影保锯齿身份——载
 *      波 28.27〔4.5 齿/侧〕pow 2.2 峰幅 0.020——锐一档读向）；Low = SDF_LOW 去载
 *      波（包络逐字同源——去细节不改形）。
 *   - 绿叶两面色差弱档 + 背光透射沿 spectabilis 常档复制（FRPS「嫩叶被短柔毛……
 *      老时脱落」成叶近无毛同款弱档）：背面 ×(1.04,1.06,1.02) + 两面糙度差 +0.04；
 *      **无叶柄腺点**（托叶腺齿 FRPS 句为托叶位微分化记档非叶柄腺点——腺点层整段
 *      不进，测试锁定 absence）。
 *   - 背光透射（普通薄叶中带——工程设定标注，沿 spectabilis 同值）：透射峰值
 *      **0.325**（家族值域链中带）+ 透射色 (0.58,0.89,0.38) 绿黄；花域弱透射 0.14
 *      暖白（4cm 粉瓣厚——族内最低一档同 spectabilis）。
 *   - 脉型（High，中距档弱表达；侧脉对数 Spec 无载——载波 43.98 ≈ 2π·7 工程设定
 *      弱层，不立对数锚）：中脉亮带 0.36 + 侧脉 0.22；脉淡绿亮读向 ×(1.42,1.20,
 *      1.06)。roughness 0.64（叶质未载——家族中带，沿 spectabilis）。
 *   - 叶色锚 #6aa14d 嫩绿带（Spec 成叶色文字缺口中绿工程档——**与 spectabilis 同
 *      值同档**：苹果属近缘叶色域连续，新叶微红褐弱倾向 Inferred 不承重不键控；
 *      亮度链 mume #649a4c < micromalus = spectabilis < 东京樱花 #6fa24a）。
 *
 * 【皮 = 第 19 语言 spectabilis 变体直接复制（Step 1 裁定 7——三志书零树皮句 +
 *   照片灰-灰褐较光滑弱读 = 与 spectabilis 完全同型缺口，不立新号不立新变体号；
 *   【工程设定无现实基准】标注）】
 *   - **零皮孔横纹语**（第 19 语言机制同型：第 18 系横纹皮孔带场整段不进——三志书
 *     零皮孔/lenticel 干皮记载；High 档皮面 = 平滑主态 + 单色调微变 ±4%）。**小枝
 *     「具稀疏皮孔」FRPS 句 = 记档不进 shader**（稀疏点状小枝端亚像素 + 干侧语言
 *     红线零皮孔——缺口候选⑧，测试锁定 absence）。
 *   - **基色灰褐 #8d8a85 spectabilis 同值直接沿用**（复制恒等断言基准——R−G = 3
 *     微暖灰去绿偏；亮度链 yedoensis 134 < micromalus = spectabilis 138 < mume
 *     140——第 19 带内中间位）。
 *   - **平滑主态光泽档**：roughness **0.63**（spectabilis 同型同值——平滑主态读
 *     向；光泽词锚在小枝端非干皮，工程设定记档）。
 *   - **小枝紫红-暗褐两档门控带**（三源 Verified 近景身份点——FRPS「小枝细弱圆
 *     柱形……紫红色或暗褐色，具稀疏皮孔」＝ FOC「purplish or dark brown」＝
 *     Bean's「slender, brown」；**色谱位差微调 vs spectabilis 红褐-紫褐**：中高位
 *     紫红 ×(1.16,0.80,0.94)·0.50（「紫红色」主锚——B 通道抬升红调略收 vs
 *     spectabilis 红褐 (1.20,0.84,0.80)）+ 末梢暗褐 ×(0.94,0.80,0.72)·0.40（「暗
 *     褐色」端——亮度略压暗读向 vs spectabilis 紫褐 (1.10,0.85,0.95)）+ **降糙
 *     −0.10 光泽档**（「嫩时被长柔毛老时脱落」光滑直译）；**高度带门控 1.77/2.66
 *     + 2.66/3.55（3.8m 树高锚等比重算——spectabilis 2.8/4.2 + 4.2/5.6 ×
 *     3.8/6.0；3c 实测同步轮回调位，模块头记档）**。
 *   - **老化路径无记载不进**（三志书零老化句——纵裂/剥落/沟洼均不编造）；苔藓/
 *     地衣不做；微起伏归几何层（barkRelief profile 承载）。
 *
 * 【风动两层 + 花叶双档（uv.y 域路由——卡种差异化记档）】
 *   整树缓摆 ~0.19Hz / 顶部 ~3.5cm（aSeed 相位，hash 常数 109.417/88.271 与十九先
 *   例相位流去相关）+ 卡级快颤**两档**（uv.y ≥ 6.0 域开关）：**花簇卡 = 快颤档 +
 *   长梗斜展摆幅放大档（spectabilis 长梗放大档直接承接——梗 2–3cm 双源同值）**
 *   （21–31 rad/s ≈ 3.3–4.9Hz × ≤5.5mm）/ 叶卡 = 中频中幅常档（14–20 rad/s ×
 *   ≤5mm）；aBend 权重（卡根≈0 尖大）。**树高锚 3.8m 写死（×0.26316——简报冻结
 *   slot-0 ≈3.8m 预定；3c 实测后偏差 >2% 归校准轮同步回调；摆幅 0.035 / 频率
 *   1.22 为绝对物理量不随锚联动）**。风动三档两卡同源不动（档间/卡间风相位一致
 *   = 身份一致）。
 *
 * 【分档记档（3 工厂；canopy 键维度 = level × preset，bark/depth = level）】
 *   - canopy blossom：花域 High = 团簇 alpha（梳 + 团链）+ 朵级近圆短爪五瓣色层 +
 *     **瓣内径向渐变层** + 蕊盘黄 + 萼片绿子域 + 蕾 carmine 绝对混合 + 花梗淡绿；
 *     Mid/Low = 花域 SIMPLE（团级 alpha + 团级色统计——中距身份 = 均值粉团 +
 *     carmine 蕾点 + 谱位；径向渐变/萼/蕊近景子域随档去——rdl 恒 0.5 中点均值色）；
 *     叶域三档 = High 全形（尖锐锯齿 + 脉 + 叶团）/ Mid 齿带版 + 去叶脉/叶团（透射
 *     High/Mid 保留——逆光绿晕中距读向）/ Low SDF_LOW + 去透射 + 片元零噪声。
 *   - canopy default：叶域 only（**花域分支不编译**，program 更瘦；叶域 GLSL 与
 *     blossom 逐字同源——叶身份跨卡恒定〔无 preset 键控红端——两卡同色域〕）。
 *   - bark：High/Mid = 色调微变 + 小枝紫红/暗褐两档（+High 干基暗化；**无纹带段
 *     ——第 19 语言零皮孔**）；Low = 色调均值化 + 小枝紫红档（远距剪影项），1×→0×
 *     噪声。
 *   - depth：leaf SDF 档内同步（Mid = SDF_MID 齿带版 / Low = SDF_LOW）+ 花域
 *     SIMPLE 版三档同体 + 干皮实心守卫（aLeafRand ≡ 0 → step(0.0001) mix，
 *     platanus 先例）；**不随卡分叉**（v 域双分支恒在——Runtime 跨卡共享一份）。
 *   - customProgramCacheKey：'micromalus:canopy'[:level][:blossom] /
 *     'micromalus:bark'[:level] / 'micromalus:canopy-depth'[:level]（12 键全异；
 *     micromalus 前缀不与十九先例混缓存）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy blossom High 片元（域互斥取最重）：叶路径 = 1× vnoise（叶团）3× + 尖锐
 *     锯齿 SDF ≈2× + 脉 ≈1.5× + 透射/两面/hue ≈2× ≈ **8.5×**；花路径 = 团簇场
 *     ×2（片段 + 朵格中心）≈ 3× + 朵级五瓣场（复数幂单套 + hash）≈ 3× + 色合成
 *     （径向渐变/萼/蕊/蕾/花梗六层）≈ 1.5× ≈ **7.5×** → **8.5×**（取叶路径——
 *     与 spectabilis 同量级）；Mid ≈ 5.5× / Low ≈ 3×；
 *   - bark High/Mid 片元 = 1× vnoise + 色调/门控 ALU ≈ 1× ≈ **4×** / Low ≈ 1×
 *     （**无纹带格 hash——第 19 语言皮面最瘦档与 spectabilis 同型**）；
 *   - 深度片元 = 团簇场 SIMPLE + 叶 SDF 纯 ALU ≈ **5×**，**零噪声采样**（SDF/花簇
 *     字符串零 facVnoise——保护性约束，引入即深度编译暴雷）；
 *   - 顶点 = 两次 sin + 一次法线乘（uv.y 域开关 mix），无循环。
 *
 * 【镜像偏离记档（vs spectabilis 复制源——简报明示项，非契约破例）】
 *   ① **双卡角色 cerasifera 型镜像第三例**（default = 叶域 only 绿叶满冠长季主视觉
 *      / blossom = v 域全域花叶同放混布——花叶同放型〔cerasifera 型〕第三例：Spec
 *      照片双帧四读一致承重）；缺省路由 = default。
 *   ② **色锚六值单源 import 收口**（3a 会话内落地——合并对账 2026-10-03：六值与
 *      简报冻结值逐位一致零偏差，本地冻结值先行副本已替换为 profile import；vs
 *      spectabilis 色锚单源在材质文件四常量的 DAG 方向不同——micromalus 色锚上游
 *      归 profile）。
 *   ③ 花簇 SDF = spectabilis 团簇结构直接复制第三消费者（结构参数零改写 + **朵格
 *      0.160 + 94% 格有朵上探**〔朵数带 4–7 统计承载〕+ **近圆短爪瓣形场**〔谷
 *      0.52 浅于 spectabilis 0.47 + pow0.58 端圆〕+ **瓣内径向渐变层**〔族内首个
 *      开瓣自身双色——新色通道 rdl〕+ 蕊盘外缘上探〔稍短 vs 之半〕+ 萼环带放大
 *      〔5–8mm vs 2–4mm〕五改写点）。
 *   ④ 叶 SDF = 谱位沿用 + **尖锐锯齿载波微调**（65.97/pow2.1/幅0.014——「锯齿稍
 *      锐」差分句直读；尺度域 5–10×2.5–5 大一档归几何侧卡长/宽参数）。
 *   ⑤ 树高锚 3.8m 写死（×0.26316——slot-0 ≈3.8m 预定，族内最矮端）+ 皮门控两带
 *      1.77/2.66、2.66/3.55 + 冠基 1.45m = 等比重算/工程占位（3c Stage 实测同步
 *      轮回调位记档）。
 *   ⑥ 小枝色谱位差微调（紫红-暗褐 vs spectabilis 红褐-紫褐——三源主锚分别对应）。
 *
 * 【合并对账项（3a 会话内落地——**①②③已收口 2026-10-03**；④留 3c 同步轮）】
 *   ① **色锚六值（收口）**：单源 = micromalusShapeProfile.MICROMALUS_PRESET_
 *      ANCHORS（冻结接口①）——3a 落地六值与简报冻结值逐位一致零偏差，本文件六
 *      常量已改 import 再导出（测试锁 materials↔profile 双源恒等）；
 *   ② **花簇卡宽域中值（收口）**：本地推定 0.23 → profile MICROMALUS_FLOWER_
 *      CLUSTER_CARD 派生 **0.215**（卡宽域 0.19–0.24 中值——微收档；ASP = 1/
 *      cardWidthLengthRatio 同源 import 派生 1/0.85）；材质侧 s 归一分母随
 *      profile 单源联动；
 *   ③ **瓣内径向渐变域语义（收口）**：3a 实装 = aPetalRadial 顶点属性（卡级聚簇
 *      径向基，根 0 → 尖 1）+ 模块头消费语义 = 两层复合（通道聚簇径向基 + 3b SDF
 *      朵内真径向）——本侧照此消费（渐变调幅 + 蕾基点富集两点，见冻结接口③段），
 *      域值语义与帧域注释对账一致无出入；
 *   ④ 树高锚 3.8m 写死 + 冠基 1.45m 工程占位（3c Stage 实测同步轮回调——简报
 *      ±2% 对齐目标；spectabilis 已收口对照）；
 *   ⑤ **朵格物理直读 ↔ 3a 卡宽域联动回调位（合并门/3c 裁定项）**：朵格 0.160/
 *      朵半径 0.078–0.090 为 s 单位常量（计数带 4–7 统计锚——median 6/p10 3/
 *      p90 7 已 JS 镜像锁定），物理花径 = 朵格 × 卡宽中值随 3a 卡宽域自动缩放——
 *      卡宽中值 0.23 推定时 ≈3.6–4.1cm（ca.4cm 档直读）；3a 迭代收窄后（当前域
 *      0.18+0.03 → 中值 0.195）≈3.0–3.5cm（profile blossomDiameter 域 3.8–4.2cm
 *      下探端）。若 3a 卡宽终值 <0.21：回调选项 A = 朵格上探 ~0.19（物理花径回
 *      档但计数带 median 落 ~4 带下沿——失去 vs spectabilis +1 朵统计分化）/
 *      选项 B = 团径上探补偿（保计数带 + 聚簇物理径上探风险）——像素取证归 3c/
 *      Step 4 裁定，本文件计数带统计锚不动。
 *
 * 【契约缺口候选（归 013 族级收口；本文件零公共抽象扩展）】
 *   ① 团簇朵数 4–7 的统计近似（GLSL 真值归属 med 6 / p10 3 / p90 7——存在率 94%
 *      为朵数带 Verified 优先的统计代价；spectabilis 同型缺口第二例）；
 *   ② 朵级真实 alpha 裁切不做（影 pass 亚像素稳定 + M25 花覆盖带 [0.75,0.90] 保护
 *      ——瓣形以色层表达，族判例记档取舍）；
 *   ③ **花梗红调**（Spec 照片双问弱承重 reddish/purplish tint——近景弱表达位候选）
 *      未进简报改写清单 → 沿 spectabilis 淡绿复制记档，归 Step 4 校准轮/族门裁定；
 *   ④ 叶先端急尖/渐尖端（FRPS「先端急尖或渐尖」Verified——vs spectabilis 短渐尖-
 *      圆钝）：收口 1.14 沿 spectabilis 中带（简报改写清单未列急尖改写；
 *      cerasifera 急尖 1.18 档为候选）；
 *   ⑤ 果卡线（秋相第三卡）——任务书 Step 1 裁定 4 记档族门候选首位（红果 1–1.5cm
 *      顶凹基洼满枝），归族门；
 *   ⑥ 树高锚 3.8m 写死 + 冠基 1.45m 工程占位（3c Stage 实测同步轮回调——合并对账
 *      项④同位）；
 *   ⑦ 花簇卡 v 域满铺假设（卡 v 跨度 ≈1 域单位——平移不变场对任意窗口稳健；若 3a
 *      采非 1 单位跨度需密度对账——合并对账项②同位）；
 *   ⑧ 卡法线与 UP 非共线前提（近水平法线卡横向重建退化——3a 卡姿态契约项，合并
 *      对账项②同位）；
 *   ⑨ 萼片/蕊盘/蕾端/径向渐变心端四弱表达位亚像素预期（mume 纪律沿用——SDF 域存
 *      在性归材质测试锁定，可见性不承诺）；
 *   ⑩ 小枝稀疏皮孔（FRPS 单源）——记档不进 shader（第 19 语言零皮孔红线 + 亚像素；
 *      测试锁定 absence）。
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
 *   双卡两行）归 3c 接线，meta swatch 归 3a——两者消费 MICROMALUS_PRESET_COLOR_
 *   ANCHORS（三处同源锚点，合并对账用）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { MICROMALUS_FLOWER_CLUSTER_CARD, MICROMALUS_PRESET_COLOR_ANCHORS } from './micromalusShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`micromalus 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（合并对账 2026-10-03 收口：profile 单源 import 派生——3a 落地
//    后本段由本地推定值 0.23 改为 MICROMALUS_FLOWER_CLUSTER_CARD 派生 0.215）──────

/**
 * 花簇卡宽域中值（横向归一分母）：= cardWidthMin + cardWidthSpan/2 = **0.215**（3a
 * 卡宽域 0.19–0.24 中值——微收档：花径 ca.4cm 主导 + 朵数 4–7 上延 1 的展幅补偿取中，
 * vs spectabilis 0.23〔3a 探针回调终值 0.20–0.26 中值〕；聚簇径 4–6cm FOC 直证同带；
 * **合并对账项②已收口**：profile 单源 import 派生，几何侧改域即随动）。
 */
const MCM_CARD_W_MID = MICROMALUS_FLOWER_CLUSTER_CARD.cardWidthMin + MICROMALUS_FLOWER_CLUSTER_CARD.cardWidthSpan / 2;
/** 卡各向同性比（t 单位/s 单位物理换算）：卡长/卡宽 = 1/cardWidthLengthRatio = 1/0.85
 *  （**材质-几何冻结接口**——profile 显式冻结 0.85，家族六先例一致；合并对账②收口：
 *  profile 单源 import 派生） */
const MCM_CARD_ASP = 1 / MICROMALUS_FLOWER_CLUSTER_CARD.cardWidthLengthRatio;

// ── 色锚六值（冻结接口①——**单源 = micromalusShapeProfile.MICROMALUS_PRESET_COLOR_
//    ANCHORS，本文件 import 消费**；合并对账 2026-10-03 收口：3a 会话内落地，六值
//    与简报冻结值逐位一致零偏差，本地冻结值先行副本已替换为 import——以下六常量为
//    便捷再导出〔测试/3c 消费面〕，数值单源在 profile）─────────────────────────

/** 花期卡基色：瓣缘粉 #eecdda（flower——R−G = 33 谱系链第七点：yedoensis 8 / cerasifera 20 / mume 17 / spectabilis 开白 10·蕾 60 / persica 36 与 cerasifera 带间；照片双问 缘 (238,205,218) 主读） */
export const MICROMALUS_FLOWER_EDGE_COLOR = MICROMALUS_PRESET_COLOR_ANCHORS.flower;
/** 蕾 carmine #e6a0b9（bud——R−G = 70 Spec 蕾端 50–70 带内：照片 (230,160,185)/(230,180,200) 双问同向；Bean's「clear pink from carmine buds」；蕾-开对比 Δ37） */
export const MICROMALUS_FLOWER_BUD_COLOR = MICROMALUS_PRESET_COLOR_ANCHORS.bud;
/** 瓣心近白 #faf8f6（petalCore——R−G = 2 照片双问瓣心 (250,248,246)——开瓣自身双色内浅端，族内首个瓣内径向渐变层消费） */
export const MICROMALUS_PETAL_CORE_COLOR = MICROMALUS_PRESET_COLOR_ANCHORS.petalCore;
/** 叶卡基色：嫩绿带 #6aa14d（leaf——Spec 成叶色文字缺口中绿工程档，与 spectabilis 同值同档：苹果属近缘叶色域连续 + 新叶微红褐 Inferred 不承重不键控） */
export const MICROMALUS_LEAF_CARD_COLOR = MICROMALUS_PRESET_COLOR_ANCHORS.leaf;
/** 皮基色：灰褐 #8d8a85（bark——第 19 语言 spectabilis 变体直接复制同值：R−G = 3 微暖灰去绿偏 / 亮度 138 第 19 带内中间位；照片弱读灰褐较光滑工程定档；【工程设定无现实基准】） */
export const MICROMALUS_BARK_COLOR = MICROMALUS_PRESET_COLOR_ANCHORS.bark;
/** 远距混相冠色 #e1d2d2（crownBlossom——R−G = 15 Spec 远距冠层混相 10–15 偏粉端工程定档；3c CROWN_PRESETS blossom 行消费面，材质 GLSL 零消费） */
export const MICROMALUS_CROWN_BLOSSOM_COLOR = MICROMALUS_PRESET_COLOR_ANCHORS.crownBlossom;

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const flowerEdgeLinear = new THREE.Color(MICROMALUS_FLOWER_EDGE_COLOR);
const budLinear = new THREE.Color(MICROMALUS_FLOWER_BUD_COLOR);
const petalCoreLinear = new THREE.Color(MICROMALUS_PETAL_CORE_COLOR);
const leafLinear = new THREE.Color(MICROMALUS_LEAF_CARD_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/bark 共用：同公式同相位同常数——皮叶同摆）────────────────────

/**
 * 风动顶点核心：整树缓摆（aSeed 个体相位）+ 卡级快颤两档（uv.y 域路由——花簇卡
 * 快颤 + 长梗斜展摆幅放大档〔spectabilis 长梗放大档直接承接——梗 2–3cm 双源同值〕
 * / 叶卡中频中幅常档）。公式方法沿先例验收配方；数值记档：hash 常数 109.417/
 * 88.271（与十九先例相位流去相关）+ 树高锚 **3.8m 写死**（×0.26316——简报冻结
 * slot-0 ≈3.8m 预定〔2.5–5m 三源公园典型中值偏上——族内最矮端：mume 5.5 /
 * spectabilis 6.0 / persica 4.9 对照〕；**同步轮纪律记档位：3c Stage 实测后偏差
 * >2% 归校准轮同步回调**；摆幅 0.035 / 频率 1.22 为绝对物理量不随锚联动）。
 */
const MCM_WIND = /* glsl */ `
// micromalus wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵树个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float mcmWindPhase = fract(sin(aSeed * 109.417 + 5.9) * 43758.5453);
float mcmWindH = clamp(position.y * 0.26316, 0.0, 1.0); // /3.8m 写死锚（简报冻结 slot-0 预定——与几何侧 heightDomain 对齐 ±2%；3c 实测偏差 >2% 归校准轮同步回调，模块头记档）
float mcmSway = mcmWindH * mcmWindH * 0.035 * sin(uTime * 1.22 + mcmWindPhase * 6.28318 + mcmWindH * 1.4); // 摆幅 0.035 / 频率 1.22（3.8m 档——绝对物理量不随锚联动）
// 卡级快颤两档（uv.y 域路由——冻结 v 契约消费）：花簇卡快颤 + 长梗斜展摆幅放大档（21–31 rad/s × ≤5.5mm——梗 2–3cm 同 spectabilis 承接：> 贴节系 mume 2mm/persica 3mm、< 悬垂串 koe 11mm）/ 叶卡中频中幅常档（14–20 × ≤5mm）
float mcmCardTier = step(6.0, uv.y); // 0 = 花簇卡 / 1 = 叶卡
float mcmFlutterPhase = fract(sin((aSeed + aLeafRand) * 88.271 + 7.3) * 43758.5453);
float mcmFlutterAmp = mix(0.0055, 0.005, mcmCardTier);
float mcmFlutterW = mix(21.0 + 10.0 * mcmFlutterPhase, 14.0 + 6.0 * mcmFlutterPhase, mcmCardTier);
float mcmFlutter = aBend * mcmFlutterAmp * sin(uTime * mcmFlutterW + mcmFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (mcmSway + mcmFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(mcmSway) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * mcmFlutter * 0.9; // 卡面沿法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/bark 共用同一常量——皮组 aLeafRand/aBend 恒 0 契约） */
const MCM_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 叶 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────────────────

/**
 * 西府海棠单叶覆盖率（叶卡 uv：u 横 0–1 空间坐标 / v 域 [6,7) 归一 0 基 → 1 先端；
 * 长宽比 ≈2.0–2.7:1 与尺度域〔5–10×2.5–5cm 大一档〕归几何侧卡长/宽参数，SDF 只
 * 管包络）：椭圆↔长椭圆逐叶变奏包络（谱位沿用 spectabilis 域——峰 v 0.47–0.52
 * 中带）+ 基部楔形稀近圆→先端短渐尖-圆钝收口 + **尖锐锯齿单级细载波**（10.5 齿/
 * 侧 pow2.1 锐 + 峰幅 0.014——FRPS「边缘有尖锐锯齿」+ 差分句「锯齿稍锐」vs
 * spectabilis 紧贴细锯齿；**零 facVnoise 引用是深度材质不挂噪声库的前提（引入即
 * 深度编译暴雷——保护性约束）**；返回近似符号距离的覆盖率坡（edge/0.04——单叶卡
 * 家族坡宽口径）。
 */
const MCM_LEAF_SDF = /* glsl */ `
float mcmLeafAlpha(vec2 mcmLUv, float mcmLRand) {
  vec2 mcmLP = vec2(mcmLUv.x - 0.5, mcmLUv.y);
  float mcmLPow = mix(0.92, 1.06, fract(mcmLRand * 3.617 + 0.35)); // 椭圆↔长椭圆逐叶变奏（峰 v 0.47–0.52 中带——FRPS「长椭圆形或椭圆形」长椭圆列序首 Verified；谱位沿用 spectabilis 域）
  float mcmLEnvSin = sin(3.14159 * pow(clamp(mcmLP.y, 0.001, 0.999), mcmLPow));
  float mcmLEnv = 0.5 * pow(mcmLEnvSin, mix(0.80, 1.14, smoothstep(0.30, 0.94, mcmLP.y))); // 基部楔形稀近圆 0.80 → 先端短渐尖-圆钝 1.14（急尖端 1.18 为缺口候选记档——简报改写清单未列）
  // 尖锐锯齿单级细载波（FRPS「边缘有尖锐锯齿」+ 差分句「锯齿稍锐」vs spectabilis「紧贴细锯齿」三源差分）：10.5 齿/侧（频率微调一档——叶尺度放大一中值 7.5 vs 6.5cm 下物理齿距 0.71cm 粗一档非细）pow 2.1 锐（vs spectabilis 1.8 钝细贴伏 / mume 2.4 小锐——「尖锐」直读中带）+ 峰幅 0.014（幅值微调——vs spectabilis 0.012 全族最小上探、< mume 0.016）
  float mcmLTooth = pow(0.5 + 0.5 * cos(mcmLP.y * 65.97 - mcmLRand * 6.28), 2.1);
  float mcmLGate = smoothstep(0.02, 0.10, mcmLP.y) * (1.0 - smoothstep(0.88, 0.96, mcmLP.y)); // 齿布全缘端部渐隐
  float mcmLSerr = (mcmLTooth - 0.5) * 0.028 * mcmLGate; // 峰幅 0.014 = 坡宽 35%（「稍锐」外伸读向）
  float mcmLEdge = mcmLEnv + mcmLSerr - abs(mcmLP.x);
  return clamp(mcmLEdge / 0.04 + 0.5, 0.0, 1.0);
}
`;

/**
 * Mid 档叶形覆盖率（SDF 单一来源第二变体——**齿带版**，族判例镜像：中距细齿在观
 * 距亚像素化 + alphaToCoverage 半透明边 → 碎点/纱窗风险——中距身份 = 粗齿带剪影
 * 〔4.5 齿/侧〕保锯齿辨识）；与 High/Low 并列同函数名同签名，深度材质按档取用。
 * 包络/收口/变奏三项与 High 逐字同源。零 facVnoise（深度同源前提）。
 */
const MCM_LEAF_SDF_MID = /* glsl */ `
float mcmLeafAlpha(vec2 mcmLUv, float mcmLRand) {
  vec2 mcmLP = vec2(mcmLUv.x - 0.5, mcmLUv.y);
  float mcmLPow = mix(0.92, 1.06, fract(mcmLRand * 3.617 + 0.35)); // （与 High 逐字同源）
  float mcmLEnvSin = sin(3.14159 * pow(clamp(mcmLP.y, 0.001, 0.999), mcmLPow));
  float mcmLEnv = 0.5 * pow(mcmLEnvSin, mix(0.80, 1.14, smoothstep(0.30, 0.94, mcmLP.y)));
  // 齿带版（Mid）：4.5 齿/侧粗带 pow2.2（峰幅 0.020——锐一档读向）——中距细齿亚像素 → 粗带剪影
  float mcmLTooth = pow(0.5 + 0.5 * cos(mcmLP.y * 28.27 - mcmLRand * 6.28), 2.2);
  float mcmLGate = smoothstep(0.02, 0.10, mcmLP.y) * (1.0 - smoothstep(0.88, 0.96, mcmLP.y));
  float mcmLSerr = (mcmLTooth - 0.5) * 0.040 * mcmLGate; // 峰幅 0.020 = 坡宽 50%（粗带档·锐）
  float mcmLEdge = mcmLEnv + mcmLSerr - abs(mcmLP.x);
  return clamp(mcmLEdge / 0.04 + 0.5, 0.0, 1.0);
}
`;

/**
 * Low 档叶形覆盖率（SDF 单一来源分档——与 High 版同函数名同签名，深度材质按档取
 * 用）：包络 + 变奏即可——去齿载波（**锯齿细化**：远距齿不可辨 Spec §7 牺牲顺序
 * 首位；片元零噪声先天成立）。包络/收口/变奏三项与 High 逐字同源（档间叶形身份
 * 一致的去细节不改形原则）。
 */
const MCM_LEAF_SDF_LOW = /* glsl */ `
float mcmLeafAlpha(vec2 mcmLUv, float mcmLRand) {
  vec2 mcmLP = vec2(mcmLUv.x - 0.5, mcmLUv.y);
  float mcmLPow = mix(0.92, 1.06, fract(mcmLRand * 3.617 + 0.35)); // （与 High 逐字同源）
  float mcmLEnvSin = sin(3.14159 * pow(clamp(mcmLP.y, 0.001, 0.999), mcmLPow));
  float mcmLEnv = 0.5 * pow(mcmLEnvSin, mix(0.80, 1.14, smoothstep(0.30, 0.94, mcmLP.y)));
  float mcmLEdge = mcmLEnv - abs(mcmLP.x); // 去齿载波（mcmLRand 保留双参签名沿家族契约、Low 不用）
  return clamp(mcmLEdge / 0.04 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

// ── 花簇卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）──────────────────────

/**
 * 花簇卡结构核心（方案 A 平移不变——spectabilis 团簇结构直接复制第三消费者：结构
 * 参数零改写〔聚簇径 4–6cm FOC 直证同带〕）：mcmFSpread = 横向坐标重建；
 * mcmFStrand = 斜枝列梳 + 伞房团链（单返回 packed vec4 = (合成 edge, 距枝轴 l,
 * 距团心 lv, 枝列活动 act)——单返回零 out 参，X4000 规避纪律）；**零 facVnoise**
 * （inline sin-hash ALU——深度同源红线）。v 采原始域坐标（平移不变场——卡内任意
 * v 窗口统计等价，对几何卡 v 基位稳健）。
 */
const MCM_FLOWER_STRAND = /* glsl */ `
// 横向坐标重建（方案 A）：花簇卡 uv.u = 逐卡相位（序内同值，非空间坐标——011.6 教训），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/卡宽中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——卡法线与 UP 非共线为几何侧卡姿态前提；±号对 |s| 结构无关）。表面/深度两材质
// 同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float mcmFSpread(vec3 mcmFWPos, vec3 mcmFWNrm) {
  return dot(mcmFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), mcmFWNrm))) / ${fmt(MCM_CARD_W_MID)};
}
// 斜枝列梳 + 伞房团链（spectabilis 团簇结构第三消费者——结构参数直接复制：伞形总状〔FRPS〕
// 与伞房近伞形〔spectabilis〕同为短轴聚簇顶生、聚簇径 4–6cm 同带；枝列间距 0.45–0.51 /
// 团距 0.33–0.39 / 团径 0.25–0.28 大花档 / 94% 团位有团；朵数带 4–7 由朵格/存在率承载）
vec4 mcmFStrand(float mcmFS, float mcmFT, float mcmFPh) {
  float mcmFSig = 0.45 + 0.06 * fract(mcmFPh * 9.1 + 0.27); // 枝列间距（spectabilis 复制——vs 樱 0.34–0.40 两档上探）
  float mcmFLean = (fract(mcmFPh * 4.3 + 0.19) - 0.5) * 0.44; // 逐卡相干倾角 ±0.22（分枝斜展读向；间距/倾角/错位三相位去相关）
  float mcmFU = mcmFS - mcmFPh * 0.57 - mcmFLean * mcmFT; // 沿倾角折算回竖直梳帧
  float mcmFTc = mcmFU / mcmFSig;
  float mcmFK = floor(mcmFTc + 0.5);
  float mcmFL = (mcmFTc - mcmFK) * mcmFSig; // 距最近枝轴有符号距离
  float mcmFH = fract(sin(mcmFK * 297.3 + 19.7 + mcmFPh * 9.1) * 43758.5453); // 逐枝 hash（u 相位通道）
  float mcmFLen = 3.0 + 2.2 * fract(mcmFH * 5.17); // 枝列长度 3.0–5.2（参差收边源）
  float mcmFV0 = fract(mcmFH * 3.13) * (6.0 - mcmFLen); // 枝列基底全域散布（域内均匀覆盖——任意卡窗统计等价）
  float mcmFTv = mcmFT - mcmFV0;
  float mcmFAct = smoothstep(0.0, 0.05, mcmFTv) * smoothstep(0.0, 0.05, mcmFLen - mcmFTv);
  float mcmFRb = mix(-1.0, 0.014 + 0.005 * fract(mcmFH * 7.17) - abs(mcmFL), mcmFAct); // 细带连枝（半宽 0.014–0.019——花梗网络，梗 2–3cm 双源同 spectabilis）
  float mcmFBsp = 0.33 + 0.06 * fract(mcmFH * 9.07); // 团距（spectabilis 复制）
  float mcmFBt = mcmFTv / mcmFBsp;
  float mcmFKb = floor(mcmFBt + 0.5);
  float mcmFLv = (mcmFBt - mcmFKb) * mcmFBsp; // 距最近团心（沿枝）
  float mcmFHb = fract(sin((mcmFK * 7.0 + mcmFKb) * 297.3 + 19.7 + mcmFPh * 9.1) * 43758.5453); // 逐团 hash
  float mcmFRt = 0.25 + 0.03 * fract(mcmFHb * 5.17); // 团径 0.25–0.28（大花档簇体量——聚簇径 4–6cm FOC 直证同 spectabilis 带）
  float mcmFPresent = step(0.06, fract(mcmFHb * 7.1)); // 94% 团位有团（缺席 = 团链断口——枝间团间真实裁穿）
  float mcmFBlob = mix(-1.0, mcmFRt - length(vec2(mcmFL, mcmFLv * ${fmt(MCM_CARD_ASP)})), mcmFAct * mcmFPresent); // 各向同性比 ASP = 1/0.85 冻结接口
  return vec4(max(mcmFRb, mcmFBlob), mcmFL, mcmFLv, mcmFAct);
}
`;

/**
 * 花簇覆盖率（High 全形）：alpha = 梳 + 团（单一来源核心 mcmFStrand——**团级
 * alpha**）；朵级近圆短爪五瓣场为**色层**（cen 蕊盘 / bud 蕾罩 / var 逐朵粉深浅
 * 谱位 / tint 瓣谷微暗 / sep 萼片绿 / **rdl 瓣内径向坐标 0→1〔冻结接口③——0 =
 * 朵心/瓣心 → 1 = 瓣缘，瓣形半径场归一；族内首个开瓣自身双色消费〕**——不影
 * 响 alpha：朵级真实裁切破影 pass 亚像素稳定 + 拉低 M25 花覆盖，族判例）。五瓣
 * 极坐标免 atan（复数幂 z⁵ 实部/|z|⁵ = cos5θ）；**瓣形改写点 = 近圆短爪**（谷
 * 0.52 浅于 spectabilis 0.47——短爪「基部有短爪」三源爪深浅一档 + pow0.58 瓣
 * 端圆「apex rounded」——照片双问主形近圆/圆卵）。out 参六通道无条件覆写
 * （X4000 口径——深度调用以哑元接收）。零 facVnoise（深度同源红线）。
 */
const MCM_FLOWER_ALPHA = /* glsl */ `
float mcmFlowerAlpha(vec2 mcmFUv, float mcmFS, float mcmFBudFrac, out float mcmFCen, out float mcmFBud, out float mcmFVar, out float mcmFTint, out float mcmFSep, out float mcmFRdl) {
  mcmFCen = 0.0; mcmFBud = 0.0; mcmFVar = 0.0; mcmFTint = 1.0; mcmFSep = 0.0; mcmFRdl = 0.5; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性：rdl 0.5 = 径向渐变中点均值色）
  float mcmFT = mcmFUv.y; // 原始域坐标（平移不变场——卡内任意 v 窗口统计等价）
  float mcmFPh = mcmFUv.x; // 逐卡相位（几何冻结契约）
  vec4 mcmFCh = mcmFStrand(mcmFS, mcmFT, mcmFPh);
  // 朵级格（色层）：格距 0.160 ≈ 花径 ca.4cm 档/卡宽 0.23 直读（vs spectabilis 0.170——4–5cm 档微收；格即朵距）；格中心链场门控（团内朵存在）+ 94% 格有朵（上探一档 vs spectabilis 92%——朵数带 4–7 承载；6% 留白疏松孔隙）
  float mcmFBs = 0.160;
  float mcmFBx = floor(mcmFS / mcmFBs + 0.5) * mcmFBs;
  float mcmFBy = floor(mcmFT / mcmFBs + 0.5) * mcmFBs;
  vec4 mcmFChc = mcmFStrand(mcmFBx, mcmFBy, mcmFPh);
  vec2 mcmFBp = vec2(mcmFS - mcmFBx, (mcmFT - mcmFBy) * ${fmt(MCM_CARD_ASP)}); // 朵内坐标（各向同性折算）
  float mcmFD = length(mcmFBp);
  float mcmFBh = fract(sin((mcmFBx * 127.1 + mcmFBy * 311.7) + mcmFPh * 9.1) * 43758.5453); // 逐朵 hash（u 相位变奏——每卡花簇排布差异）
  float mcmFIn = step(0.0, mcmFChc.x) * step(0.06, fract(mcmFBh * 3.19)); // 团内且 ~94% 格有朵（瓣间留白——朵数带 4–7 Verified 优先的统计存在率）
  float mcmFBudOn = step(fract(mcmFBh * 5.31), mcmFBudFrac); // 蕾子域（冠面粉晕带驱动蕾比——SDF 子域非 v 分域）
  // 单瓣 5 枚近圆短爪朵形（免 atan 复数幂 z⁵→cos5θ——族内共用第六例）：瓣端圆 pow0.58（FOC「apex rounded」）+ 基部浅爪谷 0.52（短爪——FRPS「基部有短爪」三源；浅于 spectabilis 卵形爪谷 0.47 一档、谷径比 0.598 族内最浅谷）
  float mcmFRot = fract(mcmFBh * 7.91) * 6.28318; // 逐朵旋转（与存在/蕾 hash 去相关）
  float mcmFCR = cos(mcmFRot);
  float mcmFSR = sin(mcmFRot);
  vec2 mcmFZ = vec2(mcmFBp.x * mcmFCR + mcmFBp.y * mcmFSR, mcmFBp.y * mcmFCR - mcmFBp.x * mcmFSR); // 朵内旋转
  vec2 mcmFZ2 = vec2(mcmFZ.x * mcmFZ.x - mcmFZ.y * mcmFZ.y, 2.0 * mcmFZ.x * mcmFZ.y);
  vec2 mcmFZ4 = vec2(mcmFZ2.x * mcmFZ2.x - mcmFZ2.y * mcmFZ2.y, 2.0 * mcmFZ2.x * mcmFZ2.y);
  float mcmFRe5 = mcmFZ4.x * mcmFZ.x - mcmFZ4.y * mcmFZ.y; // Re(z⁵)
  float mcmFR2 = max(dot(mcmFBp, mcmFBp), 0.000001);
  float mcmFC5 = mcmFRe5 / (mcmFR2 * mcmFR2 * sqrt(mcmFR2)); // cos5θ（五瓣角载波——朵心 0 除守卫）
  float mcmFPet = 0.5 + 0.5 * mcmFC5; // 五瓣波（峰 = 瓣心 / 谷 = 瓣间）
  float mcmFRb = 0.078 + 0.012 * fract(mcmFBh * 7.13); // 朵半径 0.078–0.090（花径 ca.4cm 三源裁定/卡宽 0.23 直读——vs spectabilis 0.082–0.096 微收）
  float mcmFRad = mcmFRb * (0.52 + 0.35 * pow(mcmFPet, 0.58)); // 近圆短爪半径场（谷 0.52 浅爪 + pow0.58 瓣端圆——无波缘载波/无缺口负陷/无内轮层）
  // 色通道：蕊盘中心（雄蕊约20 比花瓣稍短外露——spectabilis 蕊盘先例第二消费者，盘外缘上探一档）/ 蕾罩（carmine 端绝对混合）/ 逐朵粉深浅谱位 / 瓣谷微暗 + 瓣缘外留白深一档 / 萼片绿子域 / 瓣内径向坐标
  mcmFCen = (1.0 - smoothstep(0.018, 0.050, mcmFD)) * mcmFIn * (1.0 - mcmFBudOn); // 蕊盘黄（开朵中心——蕾不带；「比花瓣稍短」→ 盘外缘 0.050 ≈ 0.68 瓣峰径 vs spectabilis 瓣半长 0.038）
  float mcmFBudR = 0.032 + 0.012 * fract(mcmFBh * 9.13);
  mcmFBud = (1.0 - smoothstep(mcmFBudR, mcmFBudR + 0.014, mcmFD)) * mcmFIn * mcmFBudOn; // 蕾盘（carmine 端——蕾 carmine→开粉双色时相的蕾端）
  mcmFVar = mcmFIn * fract(mcmFBh * 4.71); // 逐朵粉深浅谱位（浅端微收——不越 persica 36 深端）
  mcmFTint = (mix(0.84, 1.0, pow(mcmFPet, 0.55)) - 0.08 * step(mcmFRad, mcmFD)) * mcmFIn + (1.0 - mcmFIn); // 瓣谷微暗（浅谷一档——近圆瓣谷浅 vs spectabilis 0.78）+ 瓣缘外留白深一档（结构外中性 1.0）
  // 萼片绿萼子域（花卡萼位 = 花期常态在花——「多数脱落少数宿存」为果期性状不进花卡；萼色 Unknown 绿萼工程档；mume 亚像素纪律：域存在性锁定、可见性不承诺）：开朵瓣间谷心环带（三角卵形-披针形 5–8mm 工程档——vs spectabilis 2–4mm 放大一档）+ 蕾下半盘（萼片包裹蕾基读向）
  float mcmFSepOpen = (1.0 - mcmFBudOn) * (1.0 - smoothstep(0.25, 0.75, mcmFPet)) * smoothstep(0.044, 0.060, mcmFD) * (1.0 - smoothstep(0.095, 0.130, mcmFD));
  float mcmFSepBud = mcmFBudOn * (1.0 - smoothstep(-0.05, 0.01, mcmFBp.y)) * (1.0 - smoothstep(mcmFBudR * 0.9, mcmFBudR * 1.1, mcmFD));
  mcmFSep = mcmFIn * max(mcmFSepOpen, mcmFSepBud);
  mcmFRdl = mix(0.5, clamp(mcmFD / mcmFRad, 0.0, 1.0), mcmFIn); // 瓣内径向坐标 0→1（冻结接口③——0 = 朵心/瓣心 → 1 = 瓣缘；结构外 0.5 中性中点）
  return clamp(mcmFCh.x / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（团缘级——koe/yedoensis/spectabilis 花卡同档）
}
`;

/**
 * 花簇覆盖率（Mid/Low 简版）：alpha 核心（梳 + 团）与 High 逐字同源；朵级格随档
 * 去（中距朵级亚像素——簇粒度团链 = 中距身份），色通道降为团级统计（var = 团内
 * 粉深浅谱位 / bud = 团级蕾染弱层 / **rdl 恒 0.5 中点均值色**——径向渐变为近景
 * 层随档去；**萼/蕊近景子域随档去**——族判例）。深度材质按档取用本版（影 texel
 * ~16cm 下朵级不可辨——影 pass 不吃朵级账）。
 */
const MCM_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float mcmFlowerAlpha(vec2 mcmFUv, float mcmFS, float mcmFBudFrac, out float mcmFCen, out float mcmFBud, out float mcmFVar, out float mcmFTint, out float mcmFSep, out float mcmFRdl) {
  mcmFCen = 0.0; mcmFBud = 0.0; mcmFVar = 0.0; mcmFTint = 1.0; mcmFSep = 0.0; mcmFRdl = 0.5; // rdl 0.5 = 径向渐变中点（中距开瓣 = 外深内浅混相均值粉——近景层随档去）
  float mcmFT = mcmFUv.y;
  float mcmFPh = mcmFUv.x;
  vec4 mcmFCh = mcmFStrand(mcmFS, mcmFT, mcmFPh);
  // 团级色通道（朵级格随档去——中距身份 = 簇粒度团链 + 均值粉团 + carmine 蕾点）
  float mcmFHb2 = fract(mcmFT * 11.9 + mcmFS * 7.7 + mcmFPh * 9.4); // 团位近似 hash（轻量——色统计不承形）
  float mcmFIn2 = step(0.0, mcmFCh.x);
  mcmFVar = mcmFIn2 * fract(mcmFHb2 * 4.71); // 团内粉深浅谱位
  mcmFBud = mcmFIn2 * step(fract(mcmFHb2 * 5.31), mcmFBudFrac * 0.7); // 团级蕾染（弱层）
  return clamp(mcmFCh.x / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 双分支 + 实心守卫（冠卡影深度材质的域路由）：v≥6.0 叶域（aLeafRand>0
 * → 叶 SDF；干皮组 rand≡0 → 实心守卫——platanus 恒等 attribute 先例）；v<6.0 花
 * 簇卡 alpha（SIMPLE 版——影 pass 不吃朵级账）。**不随卡分叉**（v 域双分支恒在
 * ——Runtime 跨卡共享一份深度材质，koe「深度色无关」先例）。单返回形态 + 声明处
 * 初始化（T021.8 X4000 修复口径——初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest
 * 误裁影几何）。
 */
const MCM_DEPTH_ALPHA = /* glsl */ `
float mcmDepthAlpha(vec2 mcmUv, float mcmRand) {
  float mcmD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径）
  if (mcmUv.y >= 6.0) {
    mcmD = mix(1.0, mcmLeafAlpha(vec2(mcmUv.x, clamp((mcmUv.y - 6.0) / 0.97, 0.001, 0.999)), mcmRand), step(0.0001, mcmRand)); // 叶卡裁切（干皮守卫 rand≡0）
  } else {
    float mcmDCen = 0.0; float mcmDBud = 0.0; float mcmDVar = 0.0; float mcmDTint = 1.0; float mcmDSep = 0.0; float mcmDRdl = 0.5; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    mcmD = mix(1.0, mcmFlowerAlpha(vec2(mcmUv.x, mcmUv.y), mcmFSpread(vTreePos, vCardNrm), 0.26, mcmDCen, mcmDBud, mcmDVar, mcmDTint, mcmDSep, mcmDRdl), step(0.0001, mcmRand)); // 花簇卡裁切（色通道哑元）
  }
  return mcmD;
}
`;

// ── 叶域体（default/blossom 两卡共享段——叶身份跨卡恒定，无 preset 键控红端）────────

/** 叶片元头（<map_fragment> 后注入；v 域归一 (v−6.0)/0.97——顶边 0.03 安全边） */
const MCM_LEAF_HEAD = /* glsl */ `
// micromalus:leaf —— 尖锐锯齿 SDF 裁切 + 逐叶变奏（叶域 v∈[6,7) 归一——冻结 v 契约消费）
float mcmLAlpha = mcmLeafAlpha(vec2(vUv.x, clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999)), vLeafRand);
diffuseColor.a = mcmLAlpha;
mcmCardAlpha = mcmLAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${v3(leafLinear)}; // 嫩绿带基（绝对赋值——花/叶两域并存的冠卡材质结构；幼叶/成叶共用色域无键控——Spec 新叶微红褐 Inferred 弱倾向不承重）
// 逐叶身份（aLeafRand）：色相两端（冷绿 ↔ 暖黄绿——嫩绿带变幅；通道摆幅 ≤15% 纪律）+ 明度 ±7%
vec3 mcmLHue = mix(vec3(0.95, 1.00, 1.05), vec3(1.06, 1.04, 0.90), fract(vLeafRand * 6.313 + 0.31));
float mcmLLuma = 0.90 + 0.14 * fract(vLeafRand * 4.217 + 0.45);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；采样偏移与先例去相关） */
const MCM_LEAF_CLUMP = /* glsl */ `
// 冠内：中频叶团斑块（波长 ≈0.86m ≈ 团块 1/7–1/14 冠幅〔3.8m 档〕——叶幕层叠复合质感；采样偏移与先例去相关）
mcmClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.71, vTreePos.y - vTreePos.z * 0.57) * 1.19 + vec2(51.3, 43.7));
`;

/** 冠内竖向自遮蔽（三档共用——颜色层次保留面；冠基 1.45m 工程占位锚——3c 同步轮记档位） */
const MCM_LEAF_SHADE = /* glsl */ `
float mcmLShade = clamp((vTreePos.y - 1.45) / 1.20, 0.0, 1.0); // 冠基 ≈1.45m 工程占位（3.8m 写死档 0.38 挂高段读向——spectabilis 2.3/6.0 等比；3c 未出冠基实测占位保留，同步轮回调位见模块头）；带宽 1.20 等比缩放
`;

/** High 专属：脉型（中脉亮带 + 侧脉斜伸——侧脉对数 Spec 无载，工程设定弱层不立对数锚，
 *  中距档弱表达）。纯 ALU。 */
const MCM_LEAF_VEIN = /* glsl */ `
// 叶脉（侧脉对数 Spec 无载——工程设定弱层，中距档弱表达不承重）：中脉亮带 + 羽状
// 侧脉斜伸（载波 43.98 ≈ 2π·7——椭圆-长椭圆分布带）；纯 ALU
vec2 mcmLVP = vec2(vUv.x - 0.5, clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999));
float mcmLVeinMid = 1.0 - smoothstep(0.012, 0.040, abs(mcmLVP.x)); // 中脉带（平顶加宽——家族口径）
float mcmLVeinLat = pow(max(0.0, sin(mcmLVP.y * 43.98 - abs(mcmLVP.x) * 24.0 + (vLeafRand - 0.5) * 0.6)), 5.0)
  * (1.0 - mcmLVeinMid)
  * smoothstep(0.035, 0.10, mcmLVP.y) * (1.0 - smoothstep(0.84, 0.94, mcmLVP.y)); // 侧脉斜伸（纤细不达缘；椭圆-长椭圆分布带）
`;

/** High 专属：合成（叶团乘子 + 脉两件调制——弱表达 0.36/0.22） */
const MCM_LEAF_MUL_HIGH = /* glsl */ `
vec3 mcmLMul = mcmLHue * mcmLLuma * (0.80 + 0.20 * mcmLShade) * (0.94 + 0.12 * mcmClumpR); // shade 地板 0.80（沿先例宏距暗叶可读性口径）
mcmLMul = mix(mcmLMul, mcmLMul * vec3(1.42, 1.20, 1.06), mcmLVeinMid * 0.36 + mcmLVeinLat * 0.22); // 中脉身份层 + 侧脉弱层（淡绿亮读向）
diffuseColor.rgb *= mcmLMul;
`;

/** Mid/Low：合成（去叶团/脉——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const MCM_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 mcmLMul = mcmLHue * mcmLLuma * (0.80 + 0.20 * mcmLShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= mcmLMul;
`;

/** 叶背淡绿弱档（三档共用，纯 ALU 零采样零分支——FRPS「嫩叶被短柔毛，下面较密，
 *  老时脱落」成叶近无毛 → 弱档沿 spectabilis；无叶柄腺点〔托叶腺齿为托叶位记档
 *  非叶柄腺点——腺点层整段不进〕） */
const MCM_LEAF_BACK = /* glsl */ `
// 叶背淡绿弱档（成叶近无毛——弱档；沿 spectabilis (1.04,1.06,1.02) 同档）：gl_FrontFacing 区分背面（背面法线由 three 双面光照自动翻转，
// 只调固有色）；两面糙度差 +0.04（残毛最弱档——见 roughnessmap 注入）；纯 ALU 零采样零分支
diffuseColor.rgb *= mix(vec3(1.04, 1.06, 1.02), vec3(1.0), float(gl_FrontFacing));
`;

// ── 花域体（blossom 卡专属段）────────────────────────────────────────────────────

/** 花域头（alpha 调用 + 冠面粉晕带场 + aPetalRadial 蕾基点富集复合；High/Mid/Low
 *  同体——档差在 mcmFlowerAlpha 变体） */
const MCM_FLOWER_HEAD = /* glsl */ `
// micromalus:flower —— 花簇卡 SDF 裁切（方案 A 平移不变——v<6.0 花簇域，冻结 v 契约消费）
float mcmFBudFracBase = 0.20 + 0.12 * (0.5 + 0.5 * sin(vTreePos.x * 0.83 + vTreePos.z * 0.47) * sin(vTreePos.y * 0.55 - vTreePos.x * 0.38 + 2.3)); // 冠面粉晕带（ALU 低频场调制蕾比基带 0.20–0.32——蕾 carmine→开粉双色时相带，沿 spectabilis 常档）
float mcmFBudFrac = mcmFBudFracBase * (1.0 + 0.30 * (1.0 - vPetalRadial)); // 两层复合之二（冻结接口③通道消费）：蕾 carmine 聚簇基点富集——通道根端（朵心域·梗汇聚位）×1.30 → 尖端（瓣缘域）×1.0（伞形聚簇向心开花读向）
float mcmFCen; float mcmFBud; float mcmFVar; float mcmFTint; float mcmFSep; float mcmFRdl;
float mcmFAlpha = mcmFlowerAlpha(vUv, mcmFSpread(vTreePos, vCardNrm), mcmFBudFrac, mcmFCen, mcmFBud, mcmFVar, mcmFTint, mcmFSep, mcmFRdl);
diffuseColor.a = mcmFAlpha;
mcmCardAlpha = mcmFAlpha; // 跨 include 域变量（透光消费）
`;

/** 花域色合成（**瓣内径向渐变基色〔SDF 朵内径向 × aPetalRadial 聚簇径向基两层复合〕
 *  × 谱位 × 瓣谷微暗 → 萼片绿 → 蕊盘黄 → 蕾 carmine 绝对混合 → 花梗淡绿细位**——
 *  三档同体；色锚常量 = profile 单源 import〔合并对账①收口〕直进 GLSL 绝对赋值） */
const MCM_FLOWER_COLOR = /* glsl */ `
// 开瓣基色 = 瓣内径向渐变（族内首个开瓣自身双色——Step 1 裁定 2/3：瓣心近白 #faf8f6 R−G≈2 → 瓣缘粉 #eecdda R−G=33；pow 1.15 外深内浅偏缘端读向——照片双问 缘 (238,205,218)/心 (250,248,246) 两端锚）。
// 两层复合之一（冻结接口③通道消费——3a 模块头消费语义）：SDF 朵内真径向 mcmFRdl（朵心距离/瓣形半径场）× 聚簇径向基 vPetalRadial（卡级 0→1）——簇基端渐变压缩向瓣心近白端（幼花浅读向 ×0.84）、外围满幅至瓣缘粉端（×1.0）；Mid/Low rdl 恒 0.5 = 均值粉
float mcmRdlEff = mcmFRdl * mix(0.84, 1.0, vPetalRadial);
vec3 mcmFCol = mix(${v3(petalCoreLinear)}, ${v3(flowerEdgeLinear)}, pow(mcmRdlEff, 1.15));
mcmFCol = mix(mcmFCol, mcmFCol * vec3(0.985, 1.0, 1.0), mcmFVar); // 逐朵粉深浅谱位（浅端微收 R−G 33→≈29——不越 persica 36 深端）
mcmFCol *= vec3(mcmFTint); // 瓣谷微暗（朵级五瓣角载波——High；Mid/Low 恒 1.0 中性；浅谷一档 0.84——近圆瓣谷浅）
mcmFCol = mix(mcmFCol, mcmFCol * vec3(0.55, 0.82, 0.52), mcmFSep * 0.45); // 萼片绿萼（花卡萼位 = 花期常态在花——宿存性修正不进花卡；萼色 Unknown 绿萼工程档近景弱表达）
mcmFCol = mix(mcmFCol, mcmFCol * vec3(1.00, 0.88, 0.46), mcmFCen * 0.78); // 蕊盘黄（雄蕊约20 比花瓣稍短外露——spectabilis 蕊盘先例第二消费者，盘外缘上探一档）
mcmFCol = mix(mcmFCol, ${v3(budLinear)}, mcmFBud); // 蕾 carmine（蕾盘整域绝对混合——蕾 carmine→开粉双色时相蕾端：R−G 70 Spec 蕾端 50–70 带内 × 开瓣主读 33 = 对比 Δ37）
vec4 mcmFPedCh = mcmFStrand(mcmFSpread(vTreePos, vCardNrm), vUv.y, vUv.x); // 花梗淡绿细位（细带连枝域——第二次场求值取 l/act 通道，spectabilis 同法）
float mcmFPed = mcmFPedCh.w * (1.0 - smoothstep(0.012, 0.022, abs(mcmFPedCh.y))); // 细带罩（半宽内）
mcmFCol = mix(mcmFCol, mcmFCol * vec3(0.44, 0.58, 0.40), mcmFPed * 0.55); // 花梗淡绿（沿 spectabilis 复制——梗 2–3cm 承重；红调照片双问弱承重未进简报改写清单 → 缺口候选③记档）
diffuseColor.rgb = mcmFCol;
`;

/** 背光透射（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调映射管线）。
 *  叶域：0.325 家族中带（沿 spectabilis 同值——普通薄叶中带无 translucent 证据，
 *  工程设定标注）+ 绿黄透射色；花域：0.14 暖白弱透（4cm 粉瓣厚——族内最低一档
 *  同 spectabilis，工程设定）。 */
const MCM_CANOPY_TRANSLUCENCY = /* glsl */ `
// micromalus:canopy —— 背光透射（v 域双分支）：叶 0.325（家族中带沿 spectabilis）绿黄光晕 / 花 0.14 暖白（4cm 粉瓣厚——族内最低档）
#if NUM_DIR_LIGHTS > 0
  float mcmBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  if (vUv.y >= 6.0) {
    float mcmTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.413 + 0.49); // 逐叶透光强度变奏
    outgoingLight += vec3(0.58, 0.89, 0.38) * directionalLights[0].color * pow(mcmBackF, 3.0) * mcmTransVar * mcmCardAlpha * 0.325;
  } else {
    outgoingLight += vec3(1.00, 0.94, 0.93) * directionalLights[0].color * pow(mcmBackF, 3.0) * mcmCardAlpha * 0.14; // 粉白瓣弱透（暖白——逆光粉冠读向）
  }
#endif
`;

/** default 卡透射（叶域 only——花域分支不编译） */
const MCM_DEFAULT_TRANSLUCENCY = /* glsl */ `
// micromalus:canopy:default —— 背光透射（叶域 only——default 卡零花簇卡）
#if NUM_DIR_LIGHTS > 0
  float mcmBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float mcmTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.413 + 0.49);
  outgoingLight += vec3(0.58, 0.89, 0.38) * directionalLights[0].color * pow(mcmBackF, 3.0) * mcmTransVar * mcmCardAlpha * 0.325;
#endif
`;

// ── 皮（组 0）配方主体（<map_fragment> 后注入）────────────────────────────────────

/**
 * 皮域：灰褐单色调微变（三档共用——Low 保留面的唯一采样）。**第 19 语言
 * spectabilis 变体直接复制零皮孔横纹语**：第 18 系的横纹皮孔带场（格 hash 抖动）
 * 整段不进——平滑主态唯一采样面即本微变（±4% 弱于横纹族 ±5%——spectabilis 第 19
 * 同型同值；小枝「稀疏皮孔」FRPS 句记档不进 shader〔缺口候选⑧〕）。
 */
const MCM_BARK_TONE = /* glsl */ `
float mcmTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(59.3, 41.9)); // 单色调微变 ±4%（灰褐平滑单色系——第 19 语言零皮孔零横纹零三色带；照片弱读「灰-灰褐较光滑」工程定档同 spectabilis）`;

/**
 * 小枝紫红-暗褐两档门控（三档共用——结构剪影项 + 近景身份点；**苹果属小枝色身份
 * 第二例**：FRPS「小枝细弱圆柱形……紫红色或暗褐色，具稀疏皮孔」三源 Verified——
 * 色谱位差微调 vs spectabilis 红褐-紫褐）。fraxinus/mume/spectabilis 两档先例语
 * 法；高度带门控按树高锚 **3.8m 写死等比重算**（spectabilis 2.8/4.2 + 4.2/5.6 ×
 * 3.8/6.0——3c 实测同步轮回调位，模块头记档）；皮管 v = 累计弧长契约注记——细
 * 枝管 v 小。
 */
const MCM_BARK_TWIG = /* glsl */ `
// 小枝紫红-暗褐两档（FRPS「紫红色或暗褐色」+ FOC purplish or dark brown 三源 Verified——色谱位差微调 vs spectabilis 红褐 (1.20,0.84,0.80)/紫褐 (1.10,0.85,0.95)）：
// 中高位小枝紫红（「紫红色」主锚——B 通道抬升红调略收）+ 末梢暗褐（「暗褐色」端——亮度略压暗读向）；3.8m 写死锚
// 门控带（= spectabilis 2.8/4.2 + 4.2/5.6 × 3.8/6.0 等比重算；3c 实测同步轮回调位）；皮管 v = 累计弧长契约注记——细枝管 v 小
float mcmTwigRb = smoothstep(1.77, 2.66, vTreePos.y) * (1.0 - smoothstep(0.44, 0.92, vUv.y)); // 小枝紫红域（3.8m 写死带）
float mcmTwigPu = smoothstep(2.66, 3.55, vTreePos.y) * (1.0 - smoothstep(0.40, 0.88, vUv.y)); // 末梢暗褐域（3.8m 写死带）
`;

/** High：合成（色调微变 + 干基暗化 + 小枝紫红/暗褐两档；**无纹带段——第 19 语言零皮孔**） */
const MCM_BARK_MUL = /* glsl */ `
vec3 mcmBarkMul = vec3(0.96 + 0.08 * mcmTone); // 灰褐基底（平滑主态——微变 ±4% 弱于横纹族 ±5%；spectabilis 同型同值）
mcmBarkMul *= mix(vec3(1.0), vec3(0.90, 0.89, 0.88), (1.0 - smoothstep(0.19, 0.95, vTreePos.y)) * 0.6); // 干基暗化（家族惯例低调项——3.8m 档等比）
mcmBarkMul = mix(mcmBarkMul, mcmBarkMul * vec3(1.16, 0.80, 0.94), mcmTwigRb * 0.50); // 小枝紫红（「紫红色」主锚——三源 Verified 近景身份点；色谱位差微调 vs spectabilis 红褐）
mcmBarkMul = mix(mcmBarkMul, mcmBarkMul * vec3(0.94, 0.80, 0.72), mcmTwigPu * 0.40); // 末梢暗褐（「暗褐色」端——暗读向 vs spectabilis 紫褐）
diffuseColor.rgb *= mcmBarkMul;
`;

/** Mid：合成（去干基暗化——低调项；小枝两档保留——中距「灰褐平滑干 + 冠缘紫红细枝」身份） */
const MCM_BARK_MUL_MID = /* glsl */ `
vec3 mcmBarkMul = vec3(0.96 + 0.08 * mcmTone);
mcmBarkMul = mix(mcmBarkMul, mcmBarkMul * vec3(1.16, 0.80, 0.94), mcmTwigRb * 0.50);
mcmBarkMul = mix(mcmBarkMul, mcmBarkMul * vec3(0.94, 0.80, 0.72), mcmTwigPu * 0.40);
diffuseColor.rgb *= mcmBarkMul;
`;

/** Low：合成（色调均值化常量 + 小枝紫红档保留——远距剪影项；零噪声采样） */
const MCM_BARK_MUL_LOW = /* glsl */ `
vec3 mcmBarkMul = vec3(1.0); // 色调均值化（±4% 微变远距不可辨）
mcmBarkMul = mix(mcmBarkMul, mcmBarkMul * vec3(1.16, 0.80, 0.94), mcmTwigRb * 0.50); // 小枝紫红档（结构剪影项三档保留——冠缘紫红细枝读向）
diffuseColor.rgb *= mcmBarkMul;
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（花簇 + 叶双域 v 路由——**团簇卡结构第三消费者 + 花叶同放双卡第三例
 * 〔cerasifera 型〕**）。preset 双路由（几何侧按卡分源，cerasifera 型镜像）：缺省/
 * 'default'/未知 id = default 绿叶满冠长季主视觉相（叶域 only——**花域分支不编译**，
 * program 更瘦；叶色端 = 嫩绿带，与 blossom 幼叶共用色域无键控）；'blossom' = 花季
 * 花叶同放混布相（v<6.0 花簇域〔斜枝列梳 + 伞房团链 + 朵级近圆短爪五瓣色层 + 瓣内
 * 径向渐变层 + 蕊盘黄 + 萼片绿 + 蕾 carmine 绝对混合〕+ v≥6.0 幼叶域〔嫩绿带——花
 * 叶同放照片双帧四读承重〕）。level 分档（缺省 'high'）：Mid 花域 SIMPLE（朵级场
 * 随档去——团级 + 径向渐变/萼/蕊近景子域随档去）+ 叶域换 SDF_MID 齿带版（中距尖
 * 锐细齿亚像素→粗齿带剪影）+ 去叶脉/叶团（透射 High/Mid 保留——逆光绿晕中距读
 * 向）；Low 再换叶 SDF_LOW（去齿载波）+ 去透射，片元零噪声。风动三档两卡同源不动
 * （档间/卡间风相位一致 = 身份一致；花簇卡快颤 + 长梗斜展摆幅放大档经 uv.y 域开关
 * 与叶档差异化）。
 * 底参：blossom 基色 MICROMALUS_FLOWER_EDGE_COLOR 瓣缘粉（开瓣主读端）/ default
 * MICROMALUS_LEAF_CARD_COLOR 嫩绿（三处同源——CROWN_PRESETS 行〔3c 接线〕↔ meta
 * presets swatch〔3a〕，经 MICROMALUS_PRESET_COLOR_ANCHORS）/ m 0 / r 0.64（叶质
 * 未载家族中带；花域 0.74 经 roughnessmap 注入域覆写）/ DoubleSide（卡面双面可
 * 见）/ alphaTest 0.5 + alphaToCoverage（SDF 裁切）。构造色为记账位（GLSL 域内
 * 绝对赋值——花/叶基色不共享 uniform 通道）。
 */
export function createMicromalusCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const isBlossom = preset === 'blossom';
  const material = new THREE.MeshStandardMaterial({
    color: isBlossom ? MICROMALUS_FLOWER_EDGE_COLOR : MICROMALUS_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = 冻结接口①六值先行副本〔合并对账项①〕）
    metalness: 0,
    roughness: 0.64, // 叶域底参（叶质未载家族中带——沿 spectabilis；花域 0.74 经 roughnessmap 注入覆写）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime }; // 材质级（TimeUniformService 扫描面）
  // 叶 SDF 三变体（SDF 单一来源分档——Mid 齿带版族判例镜像 / Low 去载波）
  const leafSdf = level === 'low' ? MCM_LEAF_SDF_LOW : level === 'mid' ? MCM_LEAF_SDF_MID : MCM_LEAF_SDF;
  const flowerAlpha = level === 'high' ? MCM_FLOWER_ALPHA : MCM_FLOWER_ALPHA_SIMPLE; // 朵级近圆短爪场只在近景 High
  const leafBody = level === 'high'
    ? MCM_LEAF_HEAD + MCM_LEAF_CLUMP + MCM_LEAF_SHADE + MCM_LEAF_VEIN + MCM_LEAF_MUL_HIGH + MCM_LEAF_BACK
    : MCM_LEAF_HEAD + MCM_LEAF_SHADE + MCM_LEAF_MUL_SIMPLE + MCM_LEAF_BACK; // Mid/Low 同体（档差在 SDF / 透光注入）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl 分支消费——块外声明防作用域遮蔽）
  const domainVars = 'float mcmCardAlpha = 1.0; float mcmClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isBlossom
    ? /* glsl */ `
// micromalus:canopy:blossom —— 冠卡双域 v 路由（花簇卡域 v∈[0,6) + 幼叶域 v∈[6,7)——冻结 v 契约消费；花季花叶同放混布相）
${domainVars}if (vUv.y >= 6.0) {
${leafBody}
} else {
${MCM_FLOWER_HEAD}${MCM_FLOWER_COLOR}
}`
    : /* glsl */ `
// micromalus:canopy —— 叶域 only（default 卡零花簇卡——花域分支不编译；绿叶满冠长季主视觉相，叶色端与 blossom 幼叶共用嫩绿带无键控）
${domainVars}${leafBody}`;
  const transl = isBlossom ? MCM_CANOPY_TRANSLUCENCY : MCM_DEFAULT_TRANSLUCENCY;
  const roughness = isBlossom
    ? (level === 'high'
      ? `if (vUv.y >= 6.0) {
  roughnessFactor = clamp(0.64 + (mcmClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.04, 0.05, 1.0); // 叶域：叶团糙度 + 两面糙度差（成叶近无毛弱档）
} else {
  roughnessFactor = 0.74; // 花瓣微泽
}`
      : `if (vUv.y >= 6.0) {
  roughnessFactor = clamp(0.64 + (1.0 - float(gl_FrontFacing)) * 0.04, 0.05, 1.0); // Mid/Low 叶域（两面糙度差保留）
} else {
  roughnessFactor = 0.74; // 花瓣微泽
}`)
    : (level === 'high'
      ? 'roughnessFactor = clamp(0.64 + (mcmClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.04, 0.05, 1.0); // 叶域：叶团糙度 + 两面糙度差（成叶近无毛弱档）'
      : 'roughnessFactor = clamp(0.64 + (1.0 - float(gl_FrontFacing)) * 0.04, 0.05, 1.0); // Mid/Low 叶域（两面糙度差保留）');
  // 顶点/片元声明段预拼装（isBlossom 分支——花域 varying/函数/径向通道不进 default 程序）
  const vCardNrmDecl = isBlossom ? 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n' : '';
  const vCardNrmAssign = isBlossom ? 'vCardNrm = normal;\n' : '';
  // aPetalRadial 径向通道（冻结接口③——3a 顶点属性：花簇卡根 0〔聚簇基点·朵心域〕→ 尖 1〔瓣缘域〕线性；叶卡/皮组恒 0 无语义——default/皮/深度程序不声明；缺省属性 0 = 簇基端行为，无除法无 NaN）
  const petalRadialVertDecl = isBlossom ? 'attribute float aPetalRadial;\nvarying float vPetalRadial; // 聚簇径向基（冻结接口③通道——花域两层复合消费）\n' : '';
  const petalRadialFragDecl = isBlossom ? 'varying float vPetalRadial;\n' : '';
  const petalRadialAssign = isBlossom ? 'vPetalRadial = aPetalRadial;\n' : '';
  const flowerFuncs = isBlossom ? `${MCM_FLOWER_STRAND}\n${flowerAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${MCM_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}${petalRadialVertDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${petalRadialAssign}${MCM_WIND}
`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}${petalRadialFragDecl}${FACILITY_GLSL_NOISE}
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
  material.customProgramCacheKey = () => `micromalus:canopy${levelKeySuffix(level)}${isBlossom ? ':blossom' : ''}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 皮材质（组 0）：**第 19 语言 spectabilis 变体直接复制「灰褐平滑带」**（Step 1
 * 裁定 7——三志书零树皮句 + 照片灰-灰褐较光滑弱读 = 与 spectabilis 完全同型缺口，
 * 不立新号不立新变体号；【工程设定无现实基准】标注）。**小枝紫红-暗褐两档**（三源
 * Verified 近景身份点——色谱位差微调 vs spectabilis 红褐-紫褐：FRPS「紫红色或暗
 * 褐色」主锚分别对应）+ 「嫩时被长柔毛老时脱落」降糙 −0.10 光泽档；高度带门控按
 * 树高锚 3.8m 写死等比重算（1.77/2.66 + 2.66/3.55——3c 实测同步轮回调位）。**老
 * 化路径无记载不进**（三志书零老化句——纵裂/剥落/沟洼均不编造）；**小枝稀疏皮孔
 * FRPS 句记档不进 shader**（缺口候选⑧）。level 分档（缺省 'high'）：Mid 去干基暗
 * 化（低调项；小枝两档保留——中距「灰褐平滑干 + 冠缘紫红细枝」身份）；Low 色调均
 * 值化 + 小枝紫红档保留（远距剪影项），零噪声采样。风动 = 整树缓摆与卡同公式同相
 * 位（aBend 恒 0 快颤层天然不作用）。**干变不随卡（冻结接口⑥——两卡同渲干皮，
 * preset 无参）**。
 * 底参：灰褐主调 #8d8a85（spectabilis 同值直接沿用——复制恒等断言基准；R−G = 3
 * 微暖灰去绿偏；亮度链 yedoensis 134 < micromalus = spectabilis 138 < mume 140）
 * / m 0 / r **0.63 平滑主态光泽档**（spectabilis 同型同值——光泽词锚在小枝端非
 * 干皮，工程设定记档；小枝降糙见注入）/ FrontSide（皮管闭合实体——无裁切无
 * alphaTest）。
 */
export function createMicromalusBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: MICROMALUS_BARK_COLOR, // 灰褐（第 19 语言 spectabilis 变体直接复制同值——R−G=3 去绿偏 / 亮度 138 第 19 带内中间位：yedoensis 134 < micromalus = spectabilis 138 < mume 140）
    metalness: 0,
    roughness: 0.63, // 平滑主态光泽档（spectabilis 同型同值——光泽词锚在小枝非干皮，工程设定记档；小枝降糙见注入）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 纹带域 = 皮圆柱 uv（u=环绕一周、v=累计弧长）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime };
  // 第 19 语言零纹带段——barkBody 无 BAND 段（色调微变 + 小枝两档 + 合成）
  const barkBody = level === 'low'
    ? MCM_BARK_TWIG + MCM_BARK_MUL_LOW // Low：零噪声采样（色调均值化常量 + 小枝紫红档）
    : level === 'mid'
      ? MCM_BARK_TONE + MCM_BARK_TWIG + MCM_BARK_MUL_MID
      : MCM_BARK_TONE + MCM_BARK_TWIG + MCM_BARK_MUL;
  const body = `${barkBody}`;
  const barkRoughness = level === 'high'
    ? 'roughnessFactor = clamp(0.63 - max(mcmTwigRb, mcmTwigPu) * 0.10 + (1.0 - smoothstep(0.19, 0.95, vTreePos.y)) * 0.02, 0.05, 1.0); // 小枝老时无毛降糙（FRPS「嫩时被长柔毛……老时脱落」直译——光泽档）+ 干基微糙（平滑主态 0.63 底）'
    : level === 'mid'
      ? 'roughnessFactor = clamp(0.63 - max(mcmTwigRb, mcmTwigPu) * 0.10, 0.05, 1.0); // Mid：小枝降糙保留'
      : 'roughnessFactor = 0.63; // Low：平滑光泽档基底（远距镜面剪影不可辨——键一致性保留底参）';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${MCM_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${MCM_WIND}`,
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
  material.customProgramCacheKey = () => `micromalus:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：mcmDepthAlpha 双分支（花簇卡
 * SIMPLE alpha / 叶卡 SDF / 干皮实心守卫）+ alphaTest 0.5。level 分档（leaf SDF 档
 * 内同步——Mid = SDF_MID 齿带版 / Low = SDF_LOW；花域 SIMPLE 三档同体——影 texel
 * ~16cm 下朵级不可辨，影 pass 不吃朵级账）。**深度片元不挂噪声库**——SDF/花簇
 * 字符串零 facVnoise 引入（inline sin-hash ALU；引入即深度编译暴雷——保护性约束）。
 * 花域横向坐标重建与表面同式同名（vTreePos = position（depth 无风动）/ vCardNrm =
 * 原始 normal——Color/Depth 裁切语义一致）。干皮守卫：皮组（aLeafRand 恒 0）→
 * step(0.0001) mix 实心——多材质网格共用本深度材质时皮组不被卡 SDF 误裁
 * （platanus 恒等 attribute 实心守卫先例）。**不随卡分叉**（v 域双分支恒在——
 * Runtime 跨卡共享一份深度材质，koe「深度色无关」先例同款）。风动位移不进 depth
 * pass（静态影取舍，沿先例）；影 pass 侧向由 shadowMap 按主材质 DoubleSide 覆写
 * 为双面（卡两面皆可投影）；alphaTest 由 shadowMap 按主材质 alphaToCoverage 覆写
 * 为 0.5（与本值一致）。
 */
export function createMicromalusCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv
  const leafSdf = level === 'low' ? MCM_LEAF_SDF_LOW : level === 'mid' ? MCM_LEAF_SDF_MID : MCM_LEAF_SDF; // Mid 深度 = SDF_MID（齿带版——档内与表面一致）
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
${MCM_FLOWER_STRAND}
${MCM_FLOWER_ALPHA_SIMPLE}
${MCM_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = mcmDepthAlpha(vUv, vLeafRand); // 双分支：花簇 SIMPLE alpha / 叶卡 SDF / 干皮实心守卫`,
    );
  };
  material.customProgramCacheKey = () => `micromalus:canopy-depth${levelKeySuffix(level)}`;
  return material;
}
