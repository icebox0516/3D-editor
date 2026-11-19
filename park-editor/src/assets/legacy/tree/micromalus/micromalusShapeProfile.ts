/**
 * runtime/procedural/tree/micromalus/micromalusShapeProfile —— 西府海棠 shapeProfile
 * 数值面（T013.6 Step 2，阔叶家族契约**第十九实例化**——**花木族第六成员·苹果属第二例 +
 * spectabilis 同构参数面首消费〔本任务核心路径——苹果属内第二例直接复制先例参数组织〕+
 * 团簇卡方法复制第三消费者〔伞形聚簇 4–7 朵——spectabilis 团簇结构复制 + 参数改写〕+
 * 花叶同放混布双卡（cerasifera 型）第三例 + heightDomain 逐槽体量域机制复制第三例
 * 〔mume 首例 / spectabilis 第二例链〕+ 粉系主花色族内首例〔蕾 carmine→开粉·族内首个
 * 瓣内径向双色〕+ 皮第 19 语言 spectabilis 变体直接复制**；方法复制自海棠花 T013.5 通路
 * ../spectabilis/spectabilisShapeProfile〔**同构参数面直接模板**——苹果属第二例 + 双卡
 * 人口组语法 + 团簇卡语言组织 + heightDomain 逐槽机制 + 窄冠直立骨架改写起点〕+ 梅花
 * T013.4〔heightDomain 逐槽机制首例〕+ 东京樱花 T013.1〔团簇卡语言结构〕+ 紫叶李
 * T013.2〔default/blossom 卡位语义——花叶同放型首例〕）。
 *
 * 职责：西府海棠（*Malus × micromalus* Makino〔FRPS 36:386 条目 11「西府海棠（群芳谱）」
 * ——异名链 *M. spectabilis* var. *kaido* / *Pyrus micromalus* 等；FOC Vol.9 同组合；
 * iNat 现行 *M. × kaido*（taxon 1456986）命名处理差异记档不进参数面；英文 Midget
 * Crabapple〕，蔷薇科苹果属落叶小乔木——**杂交种（Rehder 推断 *M. baccata* ×
 * *M. spectabilis* 三源同）**，果树/观赏双身份——**长季绿叶满冠 = default 卡身份 +
 * 花季花叶同放粉花混布 = blossom 卡〔蕾 carmine→开浅粉外深内浅瓣内径向双色 + 顶生
 * 伞形聚簇 4–7 朵 + 长梗 2–3cm 斜展疏松〕**）枝干/冠层/双卡人口的形态参数**数值面**——
 * 类型契约 = 阔叶家族契约 ../broadleaf/broadleafShapeProfile（BroadleafShapeProfile，
 * 零修改第十九实例化——013.1 Step 1 裁定 Family 复用；字段语义、【家族共性候选】标注、
 * T009.3 消费语义与槽间恒等纪律见家族文件）。**十八先例的数值是证据不是家族真理**，
 * 本文件全部数值依据 docs/research/micromalus-reference.md（Spec Version 1.0——主代理
 * 采样终审通过 2026-10-03，记档措辞修正 2 处零参数面修正；生产以「消费摘要」区为准，
 * 承重数值下钻 §2 硬数值表）西府海棠自己的现实事实重定；下方逐字段标注三标注之一：
 * 【家族共性候选】（沿家族默认）/【西府海棠特有】（本资产新证据）/【工程设定无现实
 * 基准】（不编造现实依据）。**本文件在 BroadleafShapeProfile 之外镜像先例新增两组资产
 * 侧参数**（MicromalusFlowerClusterCard / MicromalusCardPopulation + 逐槽 heightDomain
 * 字段〔MicromalusShapeProfile 子类型〕）——花卡语言与树高域为资产侧语言位：家族契约
 * 无对应字段（013.1 先例语法），profile 单一数据源承载两套卡人口 + 逐槽体量域。
 * **色锚常量 MICROMALUS_PRESET_COLOR_ANCHORS 冻结导出本文件**（冻结接口①——
 * spectabilis/mume 色锚在材质侧或入口组装的先例反向：**本资产色锚单源在 profile**
 * 〔纯数据文件无循环 import 风险〕，3b 材质 / 3c CROWN_PRESETS / 注册面 swatch 全部从
 * 本导出 import 消费，注册面零手写十六进制）。
 * 边界：西府海棠资产私有数值面——不进 ProceduralBuild 公共签名（build 消费 params.preset
 * 按卡分源路由到卡人口，骨架/干/密度场共享——树类池键 sourceKeyOf(assetId, slot,
 * preset) 原生支持，见 assets/asset_tree_micromalus.asset，Step 3a 交付）；比率字段以
 * totalHeight（形态参数域树高）或实际涌现高度为基；角度字段以度存、弧度算。
 *
 * ── Step 1 结构分析裁定（Spec 1.0 × 先例方法基线对照，任务书待裁决位 1–8 回填；
 *    参数面承载要点）──
 *
 * ■ 双卡机制（裁定 1——**花叶同放型（cerasifera 型）复制第三例**）：profile 为单一
 *   数据源——骨架/干/密度场参数两卡共享（BroadleafShapeProfile 字段），卡人口参数
 *   两套：**default = 长季绿叶满冠相**（叶卡 only、零花卡、零裸枝、无壳带地板——
 *   yedoensis/cerasifera/spectabilis foliage 同型 {0, 1, 0, 无地板}：满冠由
 *   canopyDensity 0.90 密度场承载）；**blossom = 花季花叶同放混布相**（花簇卡 0.62 +
 *   幼叶卡 0.33 + 裸枝 0.05、**无壳带满壳地板**〔中档混布相——花叶同放非满壳型，配比
 *   阈值承载〕——spectabilis blossom 先验 0.60/0.35/0.05 + **花量密集上修** flower
 *   0.60→0.62〔FRPS「花朵密集」+ Bean's "copious blossom" 双源文字——强于 spectabilis
 *   单源 profusely；幼叶 0.35→0.33 平衡三分量和〕）；blossom 幼叶卡 = 嫩绿端〔新叶
 *   微红褐弱倾向 Inferred 不承重——无键控红端，spectabilis 简化面第三例〕，与 default
 *   成叶共用叶卡域。远景 canopy 快颤两档取叶档（default 零花卡——镜像转录第三例）；
 *   干/骨架几何双卡共享（第 19 皮语言 spectabilis 变体两卡同渲）。
 *
 * ■ 双卡 rng 消费恒等设计（「同槽同消费次数」的可断言性——3a 几何消费纪律，模块级
 *    承诺，spectabilis 同法直接复制）：① 骨架/干/簇位生成**不读 preset**——两卡逐位
 *    同流；② 每簇位卡候选 K = clusterLeavesL5/L4 = 10（结构计数类：槽间恒等**且卡间
 *    恒等**——K 不进双卡人口表 = 恒等的结构性保证）；每候选固定消费 8 次（簇内位形
 *    φ 1 + 球面抖动 2 + 壳偏置 r̂ 1 + 滚转 1 + 宽度抽样 1 + 长宽比抽样 1 + 卡随机 1）
 *    ——消费次数与 preset 无关；③ preset 差异全部落在「消费后映射」——零新增 rng
 *    （卡种角色 = 候选中心确定性散列 + 卡人口配比阈值；卡尺寸域按 (preset 无关, 角色)
 *    键控映射；两卡壳带地板全 0）⇒ 同槽 default/blossom 两卡 rng 消费次数逐位恒等。
 *
 * ■ 花簇卡语言（裁定 2——**团簇卡复制第三消费者 + 参数改写，不立新卡型**）：几何
 *   1 卡 = **1 个顶生伞形聚簇（伞形总状 4–7 朵）**——FRPS「伞形总状花序，有花4-7朵，
 *   集生于小枝顶端」＝ FOC「umbel-like corymb, 4–7-flowered」＝ Bean's "4–7-flowered
 *   corymbs" 三源 Verified（spectabilis 团簇卡结构复制——同为短轴聚簇，伞形总状 vs
 *   伞房近伞形几何差异弱，参数化承载 D36 判据过第三证）。**参数面改写四件**：朵数带
 *   **4–7**（三源 vs spectabilis 4–6 上延 1 朵）+ 花径 **ca.4cm 档**（三源裁定——
 *   FRPS「花直径约4厘米」+ Bean's roughly 4 cm + 瓣 1.5×5 算术自洽；spectabilis
 *   4–5cm 微收）+ 聚簇径 4–6cm（FOC 直证）+ **长梗斜展疏松聚簇**（梗 2–3cm 双源
 *   「等长梗基点辐射球冠面展开、簇成员松散孔隙大」——spectabilis 同式复制；「下垂」
 *   不成立：下垂为垂丝海棠专属〔halliana 原句反证〕）。**瓣形近圆**（照片双问主形
 *   近圆/圆卵——窄椭圆并载变幅不入主形；vs spectabilis 卵形带爪）+ **蕾 carmine→
 *   开浅粉外深内浅瓣内径向双色**（族内首个开瓣自身双色——朵级色层 = hash 蕾/开子域
 *   〔沿 spectabilis〕+ 瓣内径向渐变层〔新〕；色锚见 MICROMALUS_PRESET_COLOR_
 *   ANCHORS）+ 蕊盘黄约 20 瓣半长（FRPS「雄蕊约20…比花瓣稍短」——spectabilis 蕊盘
 *   先例第二消费者）+ 萼片弱表达位 SDF 域层承接（萼宿存性修正不进花卡——「多数脱落
 *   少数宿存」为果期性状，花卡萼位 = 花期常态在花）——朵级绘制归 micromalusMaterials
 *   SDF 层〔3b 并行交付〕；**瓣内径向渐变 uv 子域**（冻结接口③：几何侧 aPetalRadial
 *   径向 0→1 坐标通道——域值语义 = 朵心域（聚簇基点·梗汇聚位）0 → 瓣缘域（聚簇外围）
 *   1，沿卡轴根→尖；见 micromalusGeometry 模块头）。
 *
 * ■ 花色谱粉系落点（裁定 3——**粉系主花色族内首例三端锚**）：开瓣瓣缘粉 R−G=33
 *   （照片承重端 (238,205,218)——谱系链第七点：yedoensis 白 8 / spectabilis 开白 10 /
 *   cerasifera 粉白 20 / mume 白 17 / micromalus **33** / persica 淡红 36 / 蕾端 60–70
 *   ——cerasifera 20 与 persica 36 带间）+ 蕾 carmine R−G=70 端 + 瓣心近白 R−G≈2 端
 *   （材质内渐变端）；远距冠层混相偏粉端 R−G=15（CROWN_PRESETS blossom 行用 crown_
 *   Blossom 锚）。M25 覆盖带 = **复合花支口径**（crownband-white 亮支 ∪ 粉支
 *   r−g≥15 && mean>100——开粉三端 RGB 全过亮支阈〔(238,205,218) 类〕+ 暗蕾粉支兜底）
 *   ——**带与口径成对标定记档**：粉系复合口径带 **[0.70, 0.90]**（Step 4 裁定重标
 *   落码——3c 实测 74.1 近缘越带的结构性重标〔卡微收 + 幼叶放大 + 面积账闭合 84%
 *   佐证 + 视觉「花朵密集」成立〕，粉系与白系带 [0.75,0.90] 分立首数据点、族门第二
 *   点再校；花量密集双源文字承重——人口 0.62/0.33 维持不动；013.5 越带重标先例
 *   直接承接）。
 *
 * ■ 果账目 Constraints（裁定 4——三判据重走：**果不建模第六例 + 张力升级记档〔族门
 *   复核项——果卡线候选清单首位，若开线本种为首位候选〕**）：①显著性中强偏上（红果
 *   顶凹满枝醒目照片双问 + FRPS 果树身份直证——确强于 spectabilis〔Bean's 非否定句
 *   "small but not minute"〕）②主语境覆盖否（主视觉 = 春花粉花满树〔"virtues are
 *   vigour and copious blossom"〕+ 果期 8–9 月 vs 花季 4 月时窗错位 + default 长季绿叶
 *   卡全年挂果季节诚实性不成立——果需第三卡而族内无果卡先例，单资产任务不开族级
 *   扩展线）③独有性弱（红 1–1.5cm 梨果 vs koe 果串先例——色独有但中距 @25m ≈2px
 *   亚像素档〔mume 纪律〕）。→ 不建模，零果字段。
 *
 * ■ 体量轴与窄冠直立骨架（裁定 5——**heightDomain 第三例 + 族内最矮端 + 枝姿直立
 *   四证**）：**树高生产锚 2.5–5 m 三源**（FRPS 独立树高句「小乔木，高达2.5-5米」＝
 *   FOC「to 2.5–5 m」＝ Bean's「small tree to 5 m」——族内最小体量端：mume 5.5 /
 *   spectabilis 6.0 / persica 4.9 / **micromalus 3.8** 对照），slot-0 目标 **≈3.8 m**
 *   （三源域 2.5–5 公园典型中值偏上——小乔木修剪整形语境；**材质树高锚 3.8 预定
 *   〔×1/3.8 写死，3b〕对账：涌现须落 3.8 ±2%**，heightDomain 机制承载〔mume 首例/
 *   spectabilis 第二例链——树高锚前置一次锚准〕）；8 槽带 ≈**3.2–4.6 m** 全 ⊂ 2.5–5
 *   （体量档差异轴：slot-4 小体量 ≈3.2 / slot-5 大体量 ≈4.5–4.6〔域内上段〕）；
 *   **冠幅比生产锚 [0.7, 0.9] 窄冠档**（族内最窄端——直立椭圆冠照片弱读 Inferred +
 *   直立枝姿推导；vs spectabilis [0.9, 1.1] 宽圆开张 / yedoensis 带内窄端同档先例）；
 *   **枝姿直立四证**（FRPS「树枝直立性强」+「树姿直立」+ Bean's "erect branches" +
 *   照片双问主枝 >45° 陡直）→ **大枝角域上收 30–46°**（对铅垂——vs spectabilis 斜伸
 *   开张 44–60°；**连续参数域承载不立新语言位**〔D36——mume 大枝弧弯同款先例〕，
 *   角度梯度 + 挂点分级 + upturn 链共构直立椭圆冠剪影）。
 *
 * ■ LOD 预算（裁定 6）：阔叶行消费（High ≤ 40000 / Mid 6000–10000 / Low 1500–3000
 *   ——lod-spec §5.2 家族行沿用，独立带评估归族门；无预判，3c/4 实测落带）。
 *
 * ■ 第 19 皮语言（裁定 7——**spectabilis 变体直接复制，不立新号不立新变体号**）：
 *   三志书零树皮句 + 照片灰-灰褐较光滑弱读——与 spectabilis **完全同型缺口**（同属
 *   同缺口零分化证据）→ 工程口径 = spectabilis 灰褐平滑 **#8d8a85 同域直接沿用**
 *   （barkRelief 0.011/{3,5}/drift 3 同款平滑缓变浅浮雕——mume 同源机制值）+ 小枝
 *   色谱位差微调（紫红-暗褐〔vs spectabilis 红褐-紫褐〕——门控带随 3.8m 树高锚等比
 *   重算）+ 小枝「具稀疏皮孔」FRPS 句进小枝域弱表达记档（稀疏点状 ≠ 第 18 系横纹带
 *   ——不进干侧语言）；【工程设定无现实基准】标注沿用（干皮色弱证据工程定档）。
 *
 * ■ 叶 SDF 尺度域（裁定 8）：长椭圆-椭圆 **5–10 × 2.5–5 cm 大一档**（三源——vs
 *   spectabilis 5–8 × 2–3）+ 长宽比 ≈**2.0–2.7:1** 谱位近同（形不变——叶形 SDF 沿
 *   spectabilis 椭圆-长椭圆域，3b）+ **尖锐锯齿差分**（FRPS「边缘有尖锐锯齿」+「锯齿
 *   稍锐」vs spectabilis 紧贴细锯齿——缘齿载波幅值/频率微调档归 3b）+ 卡尺度域放大
 *   一档（leafWidth 0.05–0.10 = 真叶宽 2.5–5 cm × ≈2 单叶工程映射——本文件承载）；
 *   叶柄 2–3.5cm 细长（差分句——挂点几何弱表达记档不承重建模）。
 *
 * ■ 密度初值先验（任务书指定——阔叶族级基建无〔同 013.1–013.5 重轨〕，从满冠带
 *   校准终值起步记档）：canopyDensity 0.90 / crownShellStart 0.46 / crownCoreStart
 *   0.12 / coreDensityFloor 0.10 / clusterShellBias 0.44（yedoensis/persica/mume/
 *   spectabilis 满冠带直承——default 绿叶满冠 ≈ 四先例 foliage 满冠同型）；两卡均无
 *   壳带地板。实测偏差 3c 回调记档（涌现值回调正常回路）。
 *
 * 拓扑预算（模块头算术摘要——tests/runtime/procedural/tree/micromalusShapeSlots.test.ts
 * 逐项断言，拦截笔误类缺陷〔012.1 childPlan 笔误实证〕）：
 *   L1 = 6（5 骨架 + 1 领导）→ 五级枝数 [6, 18, 54, 162, 324]（childPlan 3/3/3/2 叉）；
 *   簇位 = L4 162×1 + L5 324×2 = **810**（顶生聚簇拓扑——L5 枝端一簇〔倒序优先保留〕
 *   + 外段近端一簇候选 + L4 次级枝近端一位；spectabilis 同拓扑同数）；
 *   卡候选 = 810 × K(=10) = **8100**（双卡共用）；
 *   皮面 = 干基盖 14 + 干 14×14×2 + L1 6×8×9×2 + L2 18×7×8×2 + L3 54×6×5×2
 *          + L4 162×5×5×2 + L5 324×4×3×2 = **22402**（spectabilis 同拓扑恒等）；
 *   High 总面结构性上限 = 皮 22402 + 卡候选 8100×2 = **38602 ≤ 家族行 40000**（100%
 *   存活最坏情形仍带内——blossom 卡混布档的预算结构性保证，不依赖实测）。
 *
 * 不建模记档（Spec 有事实、工程不表达——本 Step 只记参数面相关项）：果（红 1–1.5cm
 *   顶凹基洼 8–9 月——三判据不建模，果卡线族门候选首位记档，见花账目 Constraints）；
 *   蕾 carmine→开粉双色时相/近圆瓣短爪/蕊盘黄约 20 瓣半长/萼片花期常态位/苞片早落
 *   （Verified——花簇卡 SDF 内部，归材质 3b）；尖锐锯齿单级载波微调/椭圆-长椭圆逐叶
 *   变奏/两面色差/背光透射/新叶微红褐弱倾向（归材质 3b——Inferred 不承重建模）；
 *   小枝紫红-暗褐/稀疏皮孔/干基灰褐暗化/光泽档（归材质 3b——第 19 语言色主体在材质
 *   层）；芳香（无源）；叶柄细长挂点弱表达（记档不承重）；栽培品种群七名（热花红/
 *   八楞海棠等）/无重瓣变体/垂丝 halliana 五重差分/*M. robusta* 近缘/北美品种群/iNat
 *   命名处理差异（口径排除域外或记档——不进 8 槽）。
 */
import type { BroadleafShapeProfile } from '../broadleaf/broadleafShapeProfile';

/** 双卡卡位键（013.6 待裁决位 1 裁定——**花叶同放型（cerasifera 型）复制第三例**：
 *  default = 长季绿叶满冠相 / blossom = 花季花叶同放混布相；命名 cerasifera/
 *  spectabilis 同 id 第三例——冻结接口②） */
export type MicromalusPresetId = 'default' | 'blossom';

/**
 * 三处同源色锚对账导出（**冻结接口①——派遣简报冻结六值 + 命名，不得单侧改值**；
 * **色锚单源在本 profile**〔纯数据文件〕——3b 材质配方 / 3c BROADLEAF_CANOPY_CROWN_
 * PRESETS blossom 冠色行 / 注册面 swatch 全部从本导出 import 消费，注册面零手写十六
 * 进制；实测涌现需回调时报回主代理对账后改）：粉系主花色族内首例三端锚 + 工程沿用
 * 两色。数值依据 Spec §5.1 花色域（照片双问承重端直录）。
 */
export const MICROMALUS_PRESET_COLOR_ANCHORS = {
  /** 开瓣瓣缘粉 0xeecdda = (238,205,218)，R−G=**33**（照片承重端——谱系链第七点：
   *  cerasifera 粉白 20 与 persica 淡红 36 带间；FRPS「粉红色」/FOC "pink"/Bean's
   *  "clear pink" 三源 + 瓣缘双问）。blossom 花簇卡开瓣主锚（瓣缘端——瓣内径向渐变
   *  外端；内端见 petalCore）；注册面 blossom swatch 同源。 */
  flower: 0xeecdda,
  /** 蕾 carmine 0xe6a0b9 = (230,160,185)，R−G=**70**（蕾深粉-绯红端——Bean's "clear
   *  pink from carmine buds" + 照片蕾 (230,160,185)/(230,180,200) R−G 50–70 双问暗
   *  于开瓣；谱系同档 spectabilis 蕾 60）。朵级 hash 蕾/开子域的蕾端色锚（3b 消费）。 */
  bud: 0xe6a0b9,
  /** 瓣心近白 0xfaf8f6 = (250,248,246)，R−G≈**2**（瓣心端——照片双问「inner lighter
   *  than edges」(250,248,246) 类；**族内首个瓣内径向双色的内端**——开瓣自身双色：
   *  瓣缘粉 #eecdda → 瓣心近白 #faf8f6 径向渐变，与 spectabilis 蕾粉→开白时相色层
   *  结构不同）。材质内渐变端（3b 消费——非 swatch）。 */
  petalCore: 0xfaf8f6,
  /** 叶 0x6aa14d = (106,161,77) 嫩绿 rich green 带（工程沿用——spectabilis/cerasifera
   *  同值；成叶色三源文字缺口〔中绿工程档〕+ 新叶微红褐弱倾向 Inferred 不承重——
   *  blossom 幼叶与 default 成叶共用域）。default swatch 同源。 */
  leaf: 0x6aa14d,
  /** 干皮 0x8d8a85 = (141,138,133) 灰褐（**spectabilis 复制**——第 19 语言变体直接
   *  裁定：三志书零树皮句 + 照片弱读与 spectabilis 完全同型缺口 → 同域直接沿用；
   *  皮语言色主体在材质 3b，profile 只留拓扑位）。 */
  bark: 0x8d8a85,
  /** 远距冠层混相偏粉端 0xe1d2d2 = (225,210,210)，R−G=**15**（远距混相 10–15 带的
   *  偏粉端工程定档——照片远距 (215,205,205)–(225,210,210) 混相读向；**CROWN_PRESETS
   *  blossom 行用**〔3c 接线——经本导出锚定，冠变干不变〕）。 */
  crownBlossom: 0xe1d2d2,
} as const;

/**
 * 花簇卡语言参数组（blossom 卡人口的结构/尺度锚——**团簇卡方法复制第三消费者 +
 * 参数改写**〔spectabilis 团簇结构复制——伞形聚簇参数化承载，不立新卡型〕；几何
 * 1 卡 = 1 个顶生伞形聚簇〔伞形总状 4–7 朵〕，朵数/近圆瓣/蕾-开瓣内径向双色/蕊盘/
 * 萼位的 SDF 绘制归 micromalusMaterials，几何按 cardWidth×(1/cardWidthLengthRatio)
 * 建四边形 + aPetalRadial 径向通道（冻结接口③）。全部【西府海棠特有】——家族契约
 * 无花卡字段（013.1 先例语法）；槽间/卡间不进入（花卡身份恒定）。数值依据 Spec §2/
 * §4 花器官组（identity 承重①②）。
 */
export interface MicromalusFlowerClusterCard {
  /** 卡内花朵数域下限（伞形聚簇朵数）。FRPS「伞形总状花序，有花4-7朵」＝ FOC
   *  "4–7-flowered"＝ Bean's "4–7-flowered corymbs" **三源同构原句**——vs
   *  spectabilis 4–6 **上延 1 朵**。域 [blossomsMin, blossomsMin+blossomsSpan]。
   *  【西府海棠特有】 */
  blossomsMin: number;
  /** 卡内花朵数域跨度：4+3 = 域 **4–7**（Verified 域直录；确定性散列分布的实现归
   *  几何/材质侧）。【西府海棠特有】 */
  blossomsSpan: number;
  /** 花径域下限（米）。FRPS「花直径约4厘米」＝ Bean's "roughly 4 cm across" + 瓣
   *  1.5cm×5 算术自洽——**三源 ca.4cm 档裁定**（FOC「ca. 4 mm」单位错误句记档——
   *  D38 终审；spectabilis 4–5cm **微收**）。SDF 朵径比与卡宽的换算锚。
   *  【西府海棠特有】 */
  blossomDiameterMin: number;
  /** 花径域跨度：0.038–0.042 m（ca.4cm 档 ±0.2cm 工程域——三源裁定档微收窄）。
   *  【西府海棠特有】 */
  blossomDiameterSpan: number;
  /** 花梗长域下限（米）。FRPS「花梗长2-3厘米」＝ FOC "pedicels 2–3 cm" 双源——
   *  **与 spectabilis 同式长梗承接验证成立**；**朵姿 = 斜展辐射 + 盛花/果重微垂端**
   *  （照片双问「radially outward, gently arching」；FRPS 无「下垂」语——halliana
   *  专属反证）：3b SDF 朵位布点的换算锚（等长梗基点辐射球冠面——簇内孔隙大的疏松
   *  聚簇）。【西府海棠特有】 */
  pedicelLengthMin: number;
  /** 花梗长域跨度：0.02–0.03 m（Verified 域直录——同 spectabilis 同值）。【西府海棠
   *  特有】 */
  pedicelLengthSpan: number;
  /** 花簇卡宽域下限（米）。工程映射推导（工程设定记档——映射系数无现实基准）：真簇
   *  展幅 = 花序径 4–6cm〔FOC 直证——**聚簇径**〕+ 花外缘 ≈ 8–10cm、4–7 朵斜展布点
   *  展幅至 ~11–15cm × ≈2 卡映射（spectabilis 同法推导——簇 SDF 满幅绘多朵 + 疏松
   *  聚簇孔隙余量）⇒ 卡宽 **0.18–0.21**（**微收档**：花径 ca.4cm 主导——vs
   *  spectabilis 0.20–0.26 花径 4–5 主导下探一档；朵数 4–7 上延 1 的展幅补偿取中）。
   *  【西府海棠特有（花序径/花径/梗长锚 Verified + 映射系数工程设定）】 */
  cardWidthMin: number;
  /** 花簇卡宽域跨度：0.18–0.21 m（见 cardWidthMin 推导——**卡宽中值 0.195**；
   *  **探针回调**：首版 0.19–0.24 的卡尖上伸使 blossom 涌现树高越 3.8 材质锚上带
   *  → 两轮收档〔spectabilis 0.22–0.30→0.20–0.26 同款回调先例——双卡锚带窗
   *  0.152m < 卡尖差 0.164m 的硬约束〕，微收档身份不变）。【西府海棠特有】 */
  cardWidthSpan: number;
  /** 花簇卡宽/长比**冻结 0.85**（伞形聚簇近径向对称——等长梗辐射布点各向同性读向；
   *  五先例冻结同值同语法；卡长/宽 aspect = 1/0.85 ≈ 1.1765 恒定。**材质-几何冻结
   *  接口**——尺寸抖动仅缩放不改比例）。【西府海棠特有（冻结接口）】 */
  cardWidthLengthRatio: number;
}

/**
 * 卡人口参数组（双卡分源的 preset 键控值——**schema 封闭**：无任何结构计数/每卡候选
 * 字段（候选数 K = 基础 profile clusterLeavesL5/L4，槽间恒等且卡间恒等——双卡 rng
 * 消费恒等的结构性保证，见模块头设计②③）；本组只承载「消费后映射」的阈值与配比）。
 */
export interface MicromalusCardPopulation {
  /** 冠面花簇卡配比（卡种角色阈值——确定性散列下冠面候选划归花簇卡的比例上限读向）。
   *  blossom = 0.62：**工程设定**（任务书混布初值带 0.60–0.65 中值偏上 + **花量密集
   *  上修**〔FRPS「花朵密集」+ Bean's "copious blossom" 双源文字——强于 spectabilis
   *  单源，0.60→0.62〕；M25 复合花支口径带 [0.70, 0.90]〔Step 4 重标终值〕）；default = 0
   *  （长季绿叶相**零花卡**——结构性零消费）。【西府海棠特有（工程设定 + Spec 花量
   *  双源文字上修）】 */
  flowerFraction: number;
  /** 冠面叶卡配比。default = 1：**工程设定**（绿叶满冠——yedoensis/cerasifera/
   *  spectabilis foliage 同型 {0,1,0}：满冠由 canopyDensity 0.90 密度场承载，无壳带
   *  地板）；blossom = 0.33：**工程设定**（任务书幼叶初值带 0.30–0.40 带内——花量
   *  上修后三分量平衡值；**幼叶卡语义**：花季嫩叶同放纯绿端〔照片双帧四读承重〕，
   *  与 default 成叶共用叶卡域，色相区分归材质 preset 键控色档）。【西府海棠特有
   *  （工程设定 + Spec 双帧四读推导）】 */
  leafFraction: number;
  /** 裸枝配比（无卡簇位——枝干网络裸露读向）。default = 0 / blossom = 0.05：
   *  **工程设定**（default 满冠零裸枝——先例 foliage 同型；blossom 混布相 =
   *  spectabilis/cerasifera 0.05 同值——「花间见叶」读向下小档）。【西府海棠特有
   *  （工程设定）】 */
  bareFraction: number;
  /** 壳带存活地板（密度场键控抬升——q ≥ crownShellStart 壳带候选存活率的下限抬升，
   *  数据分支不回卷 rng）。两卡全 0：**工程设定**（default 满冠无地板——同
   *  yedoensis/cerasifera/mume/spectabilis foliage {floor 0} 满冠由密度场承载；
   *  blossom 无满壳地板——**混布相**〔花叶同放非满壳型，花/叶配比由阈值承载、密度
   *  场原值直行〕——cerasifera/spectabilis blossom 同判）。【西府海棠特有（工程
   *  设定）】 */
  shellSurvivalFloor: number;
}

/** 双卡人口表（两态字段齐备性 = 测试断言面；冠面配比三分量和恒 1〔可断言〕） */
export interface MicromalusPresetPopulations {
  default: MicromalusCardPopulation;
  blossom: MicromalusCardPopulation;
}

/** 花簇卡语言锚（数值依据见接口逐字段注释；槽间/卡间恒定——花卡身份） */
export const MICROMALUS_FLOWER_CLUSTER_CARD: MicromalusFlowerClusterCard = {
  blossomsMin: 4,
  blossomsSpan: 3,
  blossomDiameterMin: 0.038,
  blossomDiameterSpan: 0.004,
  pedicelLengthMin: 0.02,
  pedicelLengthSpan: 0.01,
  cardWidthMin: 0.18,
  cardWidthSpan: 0.03,
  cardWidthLengthRatio: 0.85,
};

/**
 * 双卡人口参数（种级卡相身份——**槽间恒等**：槽差异由共享密度场/形态向量承载，卡相
 * 身份跨槽稳定）。冠面配比三分量：default = 0 + 1 + 0 = 1（长季绿叶满冠相——叶卡
 * only，零花卡零裸枝）；blossom = 0.62 + 0.33 + 0.05 = 1（花季花叶同放混布相——
 * 任务书初值带 0.60–0.65 / 0.30–0.40 + 花量密集双源上修 / spectabilis 裸枝小档同值）。
 */
export const MICROMALUS_CARD_POPULATIONS: MicromalusPresetPopulations = {
  default: {
    flowerFraction: 0,
    leafFraction: 1,
    bareFraction: 0,
    shellSurvivalFloor: 0,
  },
  blossom: {
    flowerFraction: 0.62,
    leafFraction: 0.33,
    bareFraction: 0.05,
    shellSurvivalFloor: 0,
  },
};

/**
 * M25 花覆盖像素目标带（blossom 卡 Step 3c 像素量化校准锚——**工程设定**；**带与
 * 口径成对标定记档**〔013.5 越带重标先例直接承接〕）：**粉系复合口径带 [0.70, 0.90]
 * ——Step 4 主代理裁定重标落码 2026-10-03**（3c 实测 **74.1%** vs 起步带 [0.75,0.90]
 * 下缘 0.9pp 近缘越带——结构分解：花簇卡宽 0.18–0.21 微收〔双卡锚带窗硬约束回调〕
 * 单卡面积 −28% + 幼叶卡尺度放大一档〔叶 5–10cm Spec 域〕绿占比结构性上移 + 人口
 * 0.62 仅 +2pp 不足补偿 → **粉系口径结构性低于白系档，非密度异常**；卡面积账闭合
 * 设计 84% vs 实测 74.1 = 渲染遮蔽/AA 常态缺口〔spectabilis 同向〕；窗敏感性 <1pp/5px
 * 近缘落点 + Step 4 视觉判读「花朵密集」成立〔25m 花主导满冠 + shell 满冠〕→ 不启
 * 校准轮〔配比不动——0.62 花量密集双源证据承重〕；**粉系带与白系带 [0.75,0.90]
 * 分立——粉系复合口径首数据点，族门第二点再校**）；**口径 = 复合花支**（crownband
 * 判据粉系扩展：crownband-white 亮支 ∪ 粉支 r−g≥15 && mean>100——开粉三端 RGB 全过
 * 亮支阈〔(238,205,218) 类〕+ 暗蕾粉支兜底——粉系主花色首例的口径适配，判据工具
 * 扩展归 3c）。
 */
export const MICROMALUS_M25_FLOWER_COVERAGE_BAND: readonly [number, number] = [0.7, 0.9];

/**
 * 西府海棠 shapeProfile 子类型：BroadleafShapeProfile + 逐槽树高域（资产侧扩展字段
 * ——**mume heightDomain 机制复制第三例**〔mume 首例/spectabilis 第二例链〕：家族
 * 契约无树高字段〔树高本体由几何侧 totalHeight 常量承载的族先例语法〕，本资产以
 * **体量档差异轴**（slot-4 小体量 ≈3.2m / slot-5 大体量 ≈4.5–4.6m——2.5–5m 生产锚
 * 域宽的槽内展开）引入逐槽 heightDomain: [min, span]（形态参数域 = min + rng×span，
 * rng 消费 1 次不随槽变——结构/rng 恒等纪律不破；连续形态参数非结构计数）。槽间不进
 * BroadleafShapeProfile 契约（资产侧语言位，mume/spectabilis 先例语法）。
 */
export interface MicromalusShapeProfile extends BroadleafShapeProfile {
  /** 本槽形态参数域树高 [min, span]（米）——几何侧 totalHeight = min + rng()×span；
   * slot-0 锚 ≈3.8m（**材质树高锚 3.8 对账——3.8 ±2% 涌现带**，Geometry/Structure
   * 测试锁；探针回调记档见各槽注释）。【西府海棠特有（体量档差异轴——2.5–5m 三源
   * 承重域的槽内展开；FRPS 独立树高句域内公园典型中值偏上 slot-0 锚 + slot-4 ≈3.2 /
   * slot-5 ≈4.5–4.6——族内最矮端）】 */
  heightDomain: readonly [number, number];
}

/**
 * slot-0 标准组合初值（锚点形态）：公园单干中龄个体（**树高生产锚 2.5–5 m 三源承重，
 * slot-0 目标 ≈3.8 m**〔FRPS 独立树高句域内公园典型中值偏上——小乔木修剪整形语境；
 * 族内最矮端：mume 5.5 / spectabilis 6.0 / persica 4.9 对照；**材质树高锚 3.8 预定
 * 对账**：涌现带 3.8 ±2% 由几何/测试锁定〕；绝对量按 3.8m 中值校准）、**直立椭圆-
 * 卵形窄冠**（直立枝姿四证——大枝角域上收 30–46° 对铅垂〔vs spectabilis 斜伸开张
 * 44–60°——苹果属内枝姿谱位分化：直立 vs 开张，连续参数域承载〕+ 干向长度分级 +
 * 角度梯度低枝微展/高枝上收 + upturn 正链〔大枝斜上直立 → 枝梢微上翘〕+ 中庸偏强
 * 领导 + 散布方位）、**双卡分源**（default = 绿叶满冠〔叶卡 only 无地板〕；blossom =
 * 花簇卡 + 幼叶卡混布〔0.62/0.33/0.05 无地板〕——卡人口见 MICROMALUS_CARD_
 * POPULATIONS，骨架/密度场共享）、**顶生聚簇拓扑**（L5 枝端一簇优先 + 外段近端候选
 * + L4 近端一位——伞形总状集生小枝顶端）、灰褐平滑树皮（第 19 语言 spectabilis 变体
 * 直接复制——几何侧平滑缓变浅浮雕）。T009.3 教训沿用：视觉冠底由挂高段 + 横展角 +
 * upturn + 领导枝链涌现，不由 crownCenterRatio；直立椭圆剪影由骨架侧驱动链（窄角域
 * + 角度梯度 + upturn 正链 + 领导枝）涌现。结构计数类（trunk/levels radial/segs、
 * childPlan、簇位数〔顶生聚簇拓扑〕、每簇卡候选 K、voidCount、scaffoldCount）全槽
 * 恒等；叶卡尺寸/长宽比域槽间不动（叶身份——default 成叶与 blossom 幼叶共用域）；
 * 花簇卡语言/卡人口表槽外恒定（种级身份）。
 */
export const MICROMALUS_SLOT0_PROFILE: MicromalusShapeProfile = {
  // ── 体量域（资产侧差异轴载体——mume/spectabilis 机制复制第三例）──
  /** slot-0 锚 ≈3.8m（FRPS 独立树高句「高达2.5-5米」域内公园典型中值偏上——材质树高
   *  锚 3.8 预定〔×1/3.8〕对账：涌现带 3.8 ±2% 由几何/测试锁定；2.5–5m 生产锚三源
   *  承重；探针回调记档见几何模块头）。【西府海棠特有（体量域槽内展开——Spec 独立
   *  树高句三源 + 公园典型中值 Inferred 锚——族内最矮端）】 */
  heightDomain: [3.68, 0.24],

  // 冠形
  /** Spec §3：冠幅/树比 **0.7–0.9 窄冠档**（族内最窄端——直立椭圆-卵形弱读 Inferred
   *  + 直立枝姿四证推导；vs spectabilis [0.9, 1.1] 宽圆开张）。0.70（**cwr = 外泄
   *  补偿刻度**〔spectabilis/cerasifera/mume 回调轮同款杠杆——宽度涌现实测近严格 ∝
   *  crownWidthRatio，窄角 30–46° 的水平投影收缩补偿〕；涌现 w/h 双卡带 ⊂ [0.7, 0.9]
   *  由 ShapeSlots 测试锁）。【冠幅比类 = 家族共性候选】锚值 =【西府海棠特有（Spec
   *  域 Inferred + 直立枝姿推导 + 实测带内锚定）】 */
  crownWidthRatio: 0.7,
  /** 工程设定（消费语义 T009.3：不动几何只进密度场参考系；直立椭圆冠体中心中带偏上
   *  参考系——spectabilis 0.56 上探一档：3.8m 级小乔木 + 直立枝姿的冠心偏高读向）。
   *  【工程设定无现实基准】 */
  crownCenterRatio: 0.58,
  /** 工程设定（同上；直立椭圆纵域中带——spectabilis 0.68 上探：窄冠纵伸展读向；顶部
   *  圆化由 crownTopBias 微正 + upturn 正链共构）。【工程设定无现实基准】 */
  crownHeightRatio: 0.74,
  /** Spec 无骨架排列口径（Unknown）——散布互生为族内主流读向沿用。slot-0 = 0.44
   *  （散布端）。【家族共性候选】（散布机制沿用；幅度工程默认记档） */
  asymmetry: 0.44,
  /** Spec §3 直立椭圆-卵形（照片单读弱承重 + 直立四证推断）——椭圆冠顶微正偏置
   *  （直立冠顶密读向；几何侧顶圆化由窄角 + upturn 正链共构）。【西府海棠特有】
   *  （定性 Inferred〔弱读〕；幅度工程设定） */
  crownTopBias: 0.02,

  // 骨架
  /** 主枝数 Unknown（Spec 无骨架枝数量化）→ slot-0 = **5 骨架枝 + 1 领导枝**（L1=6
   *  拓扑——**卡面预算承载**：皮面 22402 中带档 + blossom 混布存活上限 8100 卡 × 2
   *  + 皮 = 38602 ≤ 家族 High 40000 的结构性保证，见模块头算术摘要；spectabilis 同
   *  拓扑同数——苹果属第二例直接沿用）。【结构计数类：槽间恒等；取 5 = 工程默认
   *  （Unknown 域 + 预算余量）】【工程设定无现实基准】 */
  scaffoldCount: 5,
  /** Spec §3 枝姿「**直立四证**：FRPS 树枝直立性强/树姿直立 + Bean's erect branches
   *  + 照片双问主枝 >45° 陡直」——**大枝角域上收 30–46°**（对铅垂；vs spectabilis
   *  斜伸-开张 44–60°——苹果属内枝姿谱位分化〔直立 vs 开张〕，**连续参数域承载不立
   *  新语言位**〔D36——mume 大枝弧弯同款先例〕；角度梯度低枝 +6…+8° 微展〔冠基〕/
   *  高枝 −6…−8° 上收〔椭圆顶〕由几何侧 SCAFFOLD_ANGLE_TAPER 承载）。【西府海棠
   *  特有】（定性 Verified 四证 / 度数工程默认——照片陡直带内中值） */
  scaffoldAngleMin: 30,
  scaffoldAngleMax: 46,
  /** 干型 Unknown（Spec 无干形/挂高量化——单干工程口径族惯例；照片多干细干弱读单证
   *  不承重）→ 挂高段**0.44 + span 0.18**（挂点 0.44–0.62 沿干弧长——spectabilis
   *  0.42/0.22 上收窄一档：直立冠挂高段略上移收窄；挂高段→实际首枝高/视觉冠底换算
   *  系数几何侧依赖，探针校准记档）。【西府海棠特有（干型 Unknown 记档 + 带内初值
   *  + 换算系数探针校）】 */
  scaffoldAttachMin: 0.44,
  scaffoldAttachSpan: 0.18,
  /** 工程设定（DBH Unknown——Spec 无干径量化；3.8m 级小乔木瘦干读向取 0.50——家族
   *  带内沿用，Step 3 探针校）。【工程设定无现实基准】 */
  scaffoldThickness: 0.5,
  /** rank 长度乘子（5 枝方位序递减，rank0 首枝主导）。工程设定（主次分级家族方法
   *  沿用；散布互生骨架的环内势差——偏冠槽加大首枝势差承载）。【工程设定无现实
   *  基准】 */
  scaffoldRankLength: [1.14, 1.03, 0.96, 0.9, 0.85],
  /** rank 起径乘子（与长度同向）。工程设定。【工程设定无现实基准】 */
  scaffoldRankRadius: [1.03, 0.97, 0.92, 0.89, 0.87],
  /** Spec §3 直立椭圆冠（照片单读 upright-oval + 直立四证推断——无强开张/强领导
   *  口径）——领导枝 **0.50**（中庸偏强带：直立小乔木顶由领导链 + 骨架链共构、领导
   *  不翻转树顶〔T009.3 弱领导翻转警示的安全带内〕；spectabilis 0.46 上探一档——
   *  直立相；**树高锚链承重位**：slot-0 涌现 3.8 ±2% 的骨架侧杠杆之一，探针回推
   *  记档）。【西府海棠特有（定性 Inferred + 直立四证推导 + 幅度工程设定 + 探针
   *  回推）】 */
  leaderLengthRatio: 0.5,

  // 逐级分级（主次分级；低级陡、末级缓——家族方法沿用）
  /** 工程设定（branch_radius_decay Unknown，无现实基准；6 L1 下起径落差由
   *  scaffoldThickness/rank 承载，逐级比沿用家族量级——末级 0.66 缓档保聚簇枝端
   *  可辨粗度）。【工程设定无现实基准】 */
  radiusRatio: [0.48, 0.54, 0.6, 0.66],
  /** 工程设定（branch_length_decay Unknown；末级枝长度链使 L4/L5 落 0.16/0.10m 带
   *  〔3.8m 档一年生枝量级——顶生聚簇的挂簇位前提〕，探针校）。【工程设定无现实
   *  基准】 */
  lengthRatioBase: 0.42,
  lengthRatioSpan: 0.15,
  /** L1 0.62 通体锥度（直立骨架的通体收张——spectabilis 同值沿用）。工程设定（Spec
   *  无锥度数值）。【工程设定无现实基准】 */
  endRatio: [0.62, 0.6, 0.6, 0.6, 0.6],

  // 冠内通透（密度先验 = yedoensis/persica/mume/spectabilis 满冠带校准终值直承——
  // 任务书指定）
  /** 叶幕密度无本资产独立读数（Spec 无冠透明度记载）→ **满冠带四先例校准终值
   *  0.90 起步**（default 满冠由密度场承载〔无地板〕；blossom 混布同场——花/叶
   *  配比由人口阈值独立承载，密度场不叠加花覆盖目标；疏密差异归槽 6/7 显式覆写
   *  0.80/0.96）。【家族共性候选】（canopyDensity 类）基调 = 密度先验（四先例
   *  终值带，工程设定记档） */
  canopyDensity: 0.9,
  /** 外密内疏为家族方向沿用；满冠带先例终值 0.46 厚壳带起步（blossom 花簇卡
   *  主布区 = 冠壳层一年生枝端〔顶生聚簇〕——壳带即聚簇主布区）。【家族共性候选】
   *  值 = 密度先验（先例终值） */
  crownShellStart: 0.46,
  /** 芯层起点与地板值：满冠带先例终值带起步（中密芯层 + default 满冠的共用
   *  折衷）。【家族共性候选】值 = 密度先验（先例终值） */
  crownCoreStart: 0.12,
  coreDensityFloor: 0.1,
  /** 规则①（枝干通道：主干大枝进冠不被封死）；数值工程设定（家族量级按 3.8m 树高
   *  档缩放——spectabilis 6m 档 0.34 × 3.8/6.0 ≈ 0.22）。【家族共性候选】值 =
   *  工程设定（树高档缩放） */
  channelRadius: 0.22,
  /** 规则①骨架枝通道；工程设定（家族量级沿用）。【工程设定无现实基准】 */
  channelBranchScale: 0.75,
  channelLengthRatio: 0.45,
  /** 规则③（局部空腔：满冠相的冠内空隙表达——数量少（2，先例终值同款））。
   *  【结构计数类：槽间恒等】数量工程设定。【工程设定无现实基准】 */
  voidCount: 2,
  /** 空腔半径域 3.8m 档缩放（0.22–0.40：spectabilis 6m 档 0.34–0.60 × 0.63——
   *  **顶生聚簇候选云小球化**〔簇球 × K=10 集中布点〕下空腔须命中候选云才实际剔卡
   *  ——花幕层内空隙实效；slot-6/7 疏密覆写）。【家族共性候选】（半径域机制
   *  沿用）值 =【西府海棠特有（3.8m 档 + 顶生聚簇实效档）】 */
  voidRadiusMin: 0.22,
  voidRadiusMax: 0.4,
  /** 工程设定（空腔偏置——**顶生聚簇实效档 0.95**〔spectabilis 同值直承〕：候选云贴
   *  冠壳〔顶生聚簇枝端布位〕→ 空腔球须近壳带才实际剔卡〔冠内空隙读向 = 花幕层内
   *  空隙〕；探针校准）。【西府海棠特有（顶生聚簇布位的实效偏置——spectabilis
   *  探针终值直承）】 */
  voidCenterBias: 0.95,

  // 叶簇与拓扑预算（叶簇挂末两级 L4/L5——家族语义沿用；西府海棠「簇位」= **顶生
  // 聚簇**位：default = 叶卡满冠布点 + blossom = 花簇卡 + 幼叶卡混布——同一簇位表/
  // 候选流，卡种与配比由 MICROMALUS_CARD_POPULATIONS 键控）
  /** Spec §4 着花位：**花序顶生枝端**（FRPS「集生于小枝顶端」直句——顶生聚簇文字
   *  直证强于 spectabilis 照片推断）→ **clustersL5 = 2（顶生聚簇拓扑**：枝端一簇
   *  〔t=1，倒序先生成优先保留〕+ 外段近端一簇候选〔同枝短梢由簇级距离抑制让位
   *  ——顶生读向的确定性实现〕）；L4 = 1（次级枝近端一位）。【结构计数类：槽间
   *  恒等】【簇位拓扑 = 西府海棠特有（顶生聚簇读向 FRPS 直句 Verified + 枝端/近端
   *  双位工程展开——spectabilis 同构复制）】 */
  clustersL5: 2,
  clustersL4: 1,
  /** 簇挂点 t 域下限：L5 **0.62**（**枝端聚簇档**——vs yedoensis 0.44 全长散布 /
   *  mume 0.30 节位列：顶生伞形语义的挂点域上收，枝端簇 + 外段近端候选——
   *  spectabilis 同值直承）；L4 0.55（次级枝近端）。工程设定（顶生聚簇读向 +
   *  伞形径 4–6cm 的簇位尺度对齐）。【西府海棠特有（顶生聚簇布局的挂点域）】 */
  clusterInnerStartL5: 0.62,
  clusterInnerStartL4: 0.55,
  /** 簇半径 **0.075–0.13**（花簇卡 0.19–0.24 与叶卡 0.05–0.10 的双卡共用布置球
   *  ——3.8m 档量级 ≈ spectabilis 0.08–0.14 下沿一档微收：**卡自簇心常态伸出**
   *  〔花簇卡半宽 0.095–0.12 > 簇半径——聚簇单元贴枝端读向〕；L4 簇 ×1.15 承接
   *  更粗末级枝；实际由 cap 主导〔L5 枝长 ~0.10–0.16m × 0.55〕）。【簇半径比类 =
   *  家族共性候选】绝对量级 =【西府海棠特有（3.8m 档 + 大花卡贴簇位）】 */
  clusterRadiusMinL5: 0.075,
  clusterRadiusSpanL5: 0.055,
  clusterRadiusScaleL4: 1.15,
  /** 工程设定（家族沿用——短枝梢簇随之缩小的 cap 语义：L5 枝长 ~0.10–0.16m 下
   *  cap 0.075–0.13，簇半径实际由 cap 与域共定）。【家族共性候选】值 = 工程设定 */
  clusterRadiusLengthCap: 0.55,
  /** 簇级显式剔除的间距保险：**0.46**（**聚簇近邻档**——spectabilis 同值直承：同枝
   *  枝端/近端簇位距离 < 0.46×(ri+rj) → 近端簇位让位枝端簇〔顶生聚簇语义的确定性
   *  实现——枝端簇倒序先生成优先〕，抑制目标收窄为跨枝共位；挂点 rng/卡 rng 无条件
   *  消费后丢弃，确定性不破）。【间距机制 = 家族共性候选】值 =【西府海棠特有（顶生
   *  聚簇近邻档——近端让位枝端的抑制带，spectabilis 探针终值直承）】 */
  clusterMinSeparation: 0.46,
  /** 工程设定（簇-枝梢生长关系幅度项，家族沿用）。【家族共性候选】值 = 工程设定 */
  clusterForwardOffset: 0.2,
  /** 每簇卡候选数 **K = 10 = 双卡共用候选数**（结构计数类：槽间恒等**且卡间恒等
   *  ——rng 消费恒等的结构性保证，见模块头设计②）：default 卡 = 10 叶卡候选/簇位
   *  （满冠由密度场承载）；blossom 卡 = 10 候选/簇位（花簇卡/幼叶卡角色由配比阈值
   *  划分——spectabilis 同 K 同档；簇位 × 10 × 卡内 4–7 朵 → 整树 ≈ 1–3 万朵量级
   *  ——绝对朵数 Spec Unknown 不作验收锚，密度语义由卡铺贴覆盖率承载）。【每簇叶量
   *  类 = 家族共性候选】绝对值 =【西府海棠特有（双卡共用折衷 + 实测待校）】 */
  clusterLeavesL5: 10,
  clusterLeavesL4: 10,
  /** 外壳偏置 0.44（满冠带先例终值同款——花簇卡沿簇壳偏置 = 聚簇朝冠壳外表面布点
   *  读向〔顶生聚簇 = 冠壳层一年生枝端〕与叶卡外密内疏的共用值；r̂ ∈ [0.56, 1] 宽域
   *  分布）。【家族共性候选】（壳偏置机制）值 = 密度先验（先例终值） */
  clusterShellBias: 0.44,
  clusterShellGamma: 0.9,
  /** 真叶宽 2.5–5 cm（FRPS「宽2.5-5厘米」Verified——**大一档**：vs spectabilis
   *  2–3）× ≈2 单叶工程映射（夏栎第一实例口径——叶卡 = 叶簇抽象非等比复刻）→
   *  **卡宽 0.05–0.10**（族内中档——叶尺度放大一档的几何承载；default 成叶与
   *  blossom 幼叶共用域）。【卡尺寸域类 = 家族共性候选】绝对量级 =【西府海棠特有
   *  （真叶域 Verified × 家族映射）】 */
  leafWidthMin: 0.05,
  leafWidthSpan: 0.05,
  /** 真叶长/宽独立域（长 5–10 / 宽 2.5–5 Verified）的**配对推断** L/W ≈ **2.0–2.7**
   *  （Spec §5.2 直读「长宽比 ≈2.0–2.7:1 谱位近同」——与 spectabilis 2.3–2.6 近同
   *  谱位、域带微宽；3b 叶 SDF 长宽比谱位对账锚——叶形 SDF 沿用椭圆-长椭圆域，
   *  尺度域放大一档）。【长宽比域类 = 家族共性候选】值 =【西府海棠特有（Spec
   *  Verified 配对直录）】 */
  leafAspectMin: 2.0,
  leafAspectSpan: 0.7,

  // 树皮近景微起伏（**第 19 皮语言 spectabilis 变体直接复制**——Step 1 裁定 7：
  // 三志书零树皮句 + 照片弱读与 spectabilis 完全同型缺口 → 不立新号不立新变体号，
  // 同款平滑缓变浅浮雕机制值直承；基色灰褐 0x8d8a85〔**MICROMALUS_PRESET_COLOR_
  // ANCHORS.bark——冻结接口①，spectabilis 同值复制**〕/ 小枝紫红-暗褐〔三源
  // Verified——近景身份点〕归 3b 材质消费——profile 只留皮拓扑位）
  /** 平滑缓变浅浮雕锚定 0.011（spectabilis 同款直承——平滑主态近于平基底读向；主干
   *  基环 ≈0.13–0.16m〔3.8m 档瘦干〕→ 峰幅度 ≈1.6–2.0mm——近景微起伏可辨、中景
   *  剪影光滑）。亚视觉地板联动同先例：细枝管平滑发射，仅主干有效起伏。【幅度 ∝
   *  半径量级挂钩 = 家族共性候选】绝对值 =【西府海棠特有（第 19 语言 spectabilis
   *  变体直接复制——同型缺口弱证据工程定档）】槽间恒等（barkRelief 非形态差异
   *  维度——slot-0 定义、其余槽 spread 继承） */
  barkRelief: {
    amplitudeRatio: 0.011,
    /** 低谐波 {3,5}（**平滑缓变**——k3/k5 宽缓起伏基频，无横纹带高频位；≤ 主干
     *  radial 14 的奈奎斯特域 7 留 2 档边际——家族同款边际纪律；小枝「稀疏皮孔」
     *  FRPS 句为点状弱表达不进干侧横纹语言）。【谐波语言 = 西府海棠特有（第 19
     *  spectabilis 变体平滑缓变档直接复制）】 */
    harmonics: [3, 5],
    /** 轴向游走基率 **3 rad/m**（**低游走**——轴向去相关 ≈ 2π/3 ≈ 2.1m：平滑树皮
     *  起伏沿轴长波缓变〔spectabilis 同值直承〕）。【游走机制 = 家族共性候选】速率
     *  值 =【西府海棠特有（spectabilis 变体低游走档直接复制）】 */
    drift: 3,
  },

  /** 主干拓扑（径向 14：奈奎斯特域容纳谐波 5（14/2=7 ≥ 5+2 边际）+ 近景圆度；环段 14
   *  承载根部 flare 与挂点插值——spectabilis 同拓扑同数）。工程设定（trunk_taper_
   *  ratio / basal_flare_ratio 均 Unknown——flare 沿家族常量，Step 3 微调归几何）。
   *  【工程设定无现实基准】 */
  trunk: { radial: 14, segs: 14, wander: 0.05, upturn: 0.05 },

  /** 五级枝拓扑（L1 骨架枝 → L5 末梢）——家族五级方法沿用，级数槽间不动。姿态分级
   *  为西府海棠**直立上举→枝梢微上翘语言**：upturn [0.10,0.08,0.05,0.04,0.03] 单调
   *  递减**全正链**（大枝斜上直立〔L1–L2 正带——「树枝直立性强」四证承载，vs
   *  spectabilis 0.09/0.07 斜伸带微升〕→ 中级平伸〔L3 低正〕→ 枝梢微上翘〔L4/L5
   *  低正——伞形聚簇顶生枝端微翘读向〕）；wander 骨架级 0.06 顺直（直立性强——
   *  vs spectabilis 0.07 微收）→ 末级 0.20/0.24 中带（末级细枝常规乱幅）。各级数值
   *  工程设定（方向 Spec Verified〔直立四证〕）。【连续形态参数 = 西府海棠特有
   *  （直立上举链定档）】【radial/segs = 结构计数类：槽间恒等】 */
  levels: [
    { radial: 8, segs: 9, wander: 0.06, upturn: 0.1 },
    { radial: 7, segs: 8, wander: 0.11, upturn: 0.08 },
    { radial: 6, segs: 5, wander: 0.16, upturn: 0.05 },
    { radial: 5, segs: 5, wander: 0.2, upturn: 0.04 },
    { radial: 4, segs: 3, wander: 0.24, upturn: 0.03 },
  ],
  /** 子枝挂点计划 L1→L2 / L2→L3 / L3→L4 / L4→L5（结构计数类：改值即改面数——槽间
   *  恒等；挂点分布沿用家族拓扑——L3→L4 三挂点 + L4→L5 两挂点承载 5 骨架下的簇位
   *  量 810，spectabilis 同拓扑同数）。工程设定。【工程设定无现实基准】 */
  childPlan: [
    { ts: [0.45, 0.72, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.5, 0.78, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.5, 0.78, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.62, 1.0], phaseStep: Math.PI },
  ],
};

/**
 * slot-1 直立窄端组合（009.3 语法复制）：**冠幅比域窄端**——Spec §3 冠幅比 0.7–0.9
 * 谱带窄端（0.7 下沿读向；直立椭圆变奏的最窄端个体）。组合：冠幅比降 + 冠高比升
 * （0.80 直立纵域——全槽最高）+ 冠心升（0.64）+ 横展角收窄上举（24–36°）+ 挂高段
 * 上移收窄（0.50–0.62 span 0.12）+ 领导枝偏强（0.56——直立端）+ crownTopBias 正
 * （0.08 顶密）+ upturn 链 ×~1.2（直立相）+ wander 收紧。upturn 分级结构不动（同种
 * 语言——窄端个体而非柱冠）。
 */
const MICROMALUS_SLOT1_PROFILE: MicromalusShapeProfile = {
  ...MICROMALUS_SLOT0_PROFILE,
  /** 体量域：直立端涌现偏高（upturn ×1.2 + 领导 0.56）→ 域下压回落 3.8 锚（探针
   *  回调记档几何模块头）。【西府海棠特有（锚回落回调）】 */
  heightDomain: [3.5, 0.24],
  /** 回调轮记档见几何模块头（窄端骨架链〔窄角 24–36° + 高挂段 + upturn ×1.2 +
   *  领导 0.56 的水平投影收缩〕的外泄补偿刻度）。【西府海棠特有（实测回调锚定）】 */
  crownWidthRatio: 0.65,
  crownCenterRatio: 0.64,
  crownHeightRatio: 0.8,
  crownTopBias: 0.08,
  scaffoldAngleMin: 24,
  scaffoldAngleMax: 36,
  scaffoldAttachMin: 0.5,
  scaffoldAttachSpan: 0.12,
  scaffoldRankLength: [1.08, 1.02, 0.96, 0.92, 0.88],
  scaffoldRankRadius: [1.02, 0.97, 0.93, 0.9, 0.88],
  leaderLengthRatio: 0.56,
  /** 簇间距：0.44（顶生聚簇近邻档的窄端微收——kept 账目带内回调）。 */
  clusterMinSeparation: 0.44,
  levels: [
    { radial: 8, segs: 9, wander: 0.04, upturn: 0.12 },
    { radial: 7, segs: 8, wander: 0.08, upturn: 0.1 },
    { radial: 6, segs: 5, wander: 0.13, upturn: 0.06 },
    { radial: 5, segs: 5, wander: 0.17, upturn: 0.05 },
    { radial: 4, segs: 3, wander: 0.2, upturn: 0.04 },
  ],
};

/**
 * slot-2 开展宽端组合（009.3 语法复制）：**开张宽端**——Spec §3 冠幅比 0.7–0.9
 * 上段（直立椭圆变奏的开展端——照片直立读向的宽端个体：角域上沿开展）。组合：冠幅
 * 比升 + 冠高比降（0.66 卵圆端）+ 冠心降（0.54——冠最宽带下压）+ 横展角大（38–54°
 * 开展端——直立带内上沿）+ 挂高段下移放宽（0.38 起 span 0.20——低位分枝的宽端）+
 * 首枝 rank 主导强（×1.26）+ crownTopBias 负（−0.08 顶部圆化平展）。
 */
const MICROMALUS_SLOT2_PROFILE: MicromalusShapeProfile = {
  ...MICROMALUS_SLOT0_PROFILE,
  /** 体量域：开展卵圆端涌现偏矮（upturn 平展 + 挂高段下移）→ 域上抬回落 3.8 锚
   *  （探针回调记档几何模块头）。【西府海棠特有（锚回落回调）】 */
  heightDomain: [3.55, 0.22],
  /** 回调轮记档见几何模块头（开展端设计位涌现 ≈0.87 上带内——开展端 ×1.26 长枝
   *  上攀 + 低挂段的高度响应补偿后收窄刻度〔开展读向由角域上沿 + 挂高段下移承载，
   *  cwr 非开展端排序轴——族内回调轮同款记档〕）。【西府海棠特有（实测回调锚定）】 */
  crownWidthRatio: 0.61,
  crownCenterRatio: 0.54,
  crownHeightRatio: 0.66,
  crownTopBias: -0.08,
  scaffoldAngleMin: 38,
  scaffoldAngleMax: 54,
  scaffoldAttachMin: 0.38,
  scaffoldAttachSpan: 0.2,
  scaffoldRankLength: [1.26, 1.05, 0.95, 0.87, 0.82],
  scaffoldRankRadius: [1.06, 0.97, 0.91, 0.87, 0.84],
  leaderLengthRatio: 0.5,
  /** 簇间距（宽端簇网络散布——Low 档壳卡预算带内回调）。 */
  clusterMinSeparation: 0.48,
};

/**
 * slot-3 偏冠组合（009.3 语法复制）：冠不对称——一侧枝展显著强于对侧（现实依据：
 * 散布互生骨架的方位强弱分化〔骨架排列 Unknown——散布口径使偏侧势差更自由〕+
 * Spec §3 冠幅比株间变幅——方向采信；幅度工程设定）。组合：asymmetry 升（0.52）
 * + scaffoldRankLength 首枝 ×1.72 / 弱势 ×0.70（一侧枝展压倒性——族内同构量级带）
 * + scaffoldRankRadius 同向（×1.10）+ 角域贴标准微扩（32–48°）+ 挂高段贴标准。
 * 其余维度贴标准（偏冠 = 方位维差异）。
 */
const MICROMALUS_SLOT3_PROFILE: MicromalusShapeProfile = {
  ...MICROMALUS_SLOT0_PROFILE,
  /** 体量域：偏冠端涌现带内对锚（探针回调记档几何模块头）。【西府海棠特有（锚
   *  回调）】 */
  heightDomain: [2.44, 0.16],
  /** 回调轮记档见几何模块头（偏冠端首枝 ×1.72 外展 + 上攀的高度强响应——cwr 调
 *  〔窄冠下限补偿〕+ 弱侧 rank 上调〔对侧展宽：低高度代价的宽度杠杆——blossom
 *  卡面窄于叶卡的 w/h 双卡差补偿〕与域深降多杠杆）。【西府海棠特有（实测回调
 *  锚定）】 */
  crownWidthRatio: 0.74,
  crownCenterRatio: 0.6,
  asymmetry: 0.52,
  scaffoldAngleMin: 32,
  scaffoldAngleMax: 48,
  scaffoldAttachMin: 0.46,
  scaffoldAttachSpan: 0.18,
  /** 偏冠端 rank 谱：首枝 ×1.72 压倒性（主侧）+ 弱侧上调（0.88–0.98 对侧展宽带
 *  ——主导比 1.72/0.88 ≈ 2.0 偏冠读向保持；探针回调：弱侧展宽 = 低高度代价的
 *  w/h 杠杆）。【西府海棠特有（偏冠量级带内工程设定 + 实测回调）】 */
  scaffoldRankLength: [1.72, 1.05, 0.98, 0.92, 0.88],
  scaffoldRankRadius: [1.1, 0.98, 0.94, 0.9, 0.88],
  leaderLengthRatio: 0.5,
};

/**
 * slot-4 小体量端组合（**本资产体量档差异轴**——2.5–5m 生产锚域宽的槽内展开）：
 * **小体量个体 ≈3.2m**（公园年轻/低维护个体量级——域内下段；比 slot-0 3.8m 矮
 * 0.6m）。组合：heightDomain ≈3.2（体量轴主体——**结构计数/rng 恒等不破**：连续
 * 形态参数非结构计数）+ 冠幅比贴标准 + 冠心降（0.56 小树冠位偏低）+ 挂高段微降
 * （0.40——幼相低位分枝）+ 领导枝偏强（0.52 小树直立相）。其余贴标准（小体量 =
 * 尺度维差异非形态维）。
 */
const MICROMALUS_SLOT4_PROFILE: MicromalusShapeProfile = {
  ...MICROMALUS_SLOT0_PROFILE,
  heightDomain: [2.86, 0.21],
  /** 回调轮记档见几何模块头（小体量宽冠读向微升）。【西府海棠特有（实测回调锚定）】 */
  crownWidthRatio: 0.7,
  crownCenterRatio: 0.56,
  scaffoldAttachMin: 0.4,
  leaderLengthRatio: 0.52,
  /** 簇间距（kept 账目带内回调）。 */
  clusterMinSeparation: 0.44,
};

/**
 * slot-5 大体量端组合（体量档差异轴上端）：**大体量个体 ≈4.45–4.55m**（FRPS
 * 2.5–5m 域内上段——公园中高龄开放生长个体；比 slot-0 3.8m 高 0.6m、仍在生产锚
 * 内）。组合：heightDomain ≈4.45 + 冠幅比贴标准 + 冠高比微升（0.76 大树冠纵域舒展）
 * + 挂高段微升（0.47——高龄清干读向）+ 领导枝贴标准（0.50——大树顶由骨架链共构）。
 */
const MICROMALUS_SLOT5_PROFILE: MicromalusShapeProfile = {
  ...MICROMALUS_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈4.55m（探针回调记档几何模块头——blossom 卡尖上伸带计入
   *  上界）。 */
  heightDomain: [4.01, 0.25],
  /** 回调轮记档见几何模块头（高树 wh 响应低〔分母大〕——cwr 补偿刻度）。【西府
   *  海棠特有（实测回调锚定）】 */
  crownWidthRatio: 0.68,
  crownHeightRatio: 0.76,
  scaffoldAttachMin: 0.47,
  /** 簇间距（大体量冠网络散布——密簇保险收，kept 账目带内）。 */
  clusterMinSeparation: 0.5,
};

/**
 * slot-6 疏松组合（009.3 语法复制）：通透疏端——密度先验带（满冠带 0.90 起步带）的
 * 疏端个体。**default 卡读向记档**：满冠身份跨槽稳定（密度场承载），疏密差异落冠缘
 * 参差加深 / 内衬透度 / blossom 混布通透感（疏端 = 冠缘缝隙读向个体）。组合：
 * canopyDensity 0.80 + crownShellStart ↑（0.52 壳带更薄）+ crownCoreStart ↓（0.10）+
 * coreDensityFloor ↓（0.05）+ 空腔半径域 ↑（0.24–0.42）+ clusterMinSeparation ↑
 * （0.52 疏簇更散）+ clusterShellBias ↓（0.38 散布更宽）+ 领导枝弱（0.46——多枝
 * 共构开张端）+ 冠幅比微升。
 */
const MICROMALUS_SLOT6_PROFILE: MicromalusShapeProfile = {
  ...MICROMALUS_SLOT0_PROFILE,
  /** 体量域：疏端涌现带内对锚（探针回调记档几何模块头）。【西府海棠特有（锚回调）】 */
  heightDomain: [3.43, 0.22],
  /** 回调轮记档见几何模块头（疏端骨架链收缩的补偿刻度）。【西府海棠特有（实测回调
   *  锚定）】 */
  crownWidthRatio: 0.73,
  canopyDensity: 0.8,
  crownShellStart: 0.52,
  crownCoreStart: 0.1,
  coreDensityFloor: 0.05,
  voidRadiusMin: 0.24,
  voidRadiusMax: 0.42,
  clusterMinSeparation: 0.52,
  clusterShellBias: 0.38,
  leaderLengthRatio: 0.46,
};

/**
 * slot-7 丰满组合（009.3 语法复制）：密团冠端——密度先验带密端（盛花最密实满冠
 * 个体——FRPS「花朵密集」+ Bean's copious blossom 双源读向端；冠缘参差最小）。组合：
 * canopyDensity 0.96（先例同款预算校准流程带：结构性上限 38602（模块头）保证带内）
 * + crownShellStart ↓（0.42 满密壳带更厚）+ crownCoreStart ↑（0.14）+
 * coreDensityFloor ↑（0.12 团冠感）+ 空腔半径域 ↓（0.16–0.28）+
 * clusterMinSeparation ↓（0.42 聚簇密端）+ clusterShellBias ↑（0.50 簇更实）+
 * 冠幅/冠高比 0.66 / 0.76（团冠体量）+ 领导枝 0.48（团冠顶密带内——探针回调记档）。
 */
const MICROMALUS_SLOT7_PROFILE: MicromalusShapeProfile = {
  ...MICROMALUS_SLOT0_PROFILE,
  /** 体量域：密端涌现带内对锚（探针回调记档几何模块头）。【西府海棠特有（锚回调）】 */
  heightDomain: [3.73, 0.25],
  /** 回调轮记档见几何模块头（密端团冠补偿刻度）。【西府海棠特有（实测回调锚定）】 */
  crownWidthRatio: 0.64,
  crownHeightRatio: 0.76,
  canopyDensity: 0.96,
  crownShellStart: 0.42,
  crownCoreStart: 0.14,
  coreDensityFloor: 0.12,
  voidRadiusMin: 0.16,
  voidRadiusMax: 0.28,
  /** 簇间距密端（kept 账目带内的密档）。 */
  clusterMinSeparation: 0.42,
  clusterShellBias: 0.5,
  leaderLengthRatio: 0.48,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽语法复制——标准 / 直立窄端 / 开展宽端 /
 * 偏冠 / 小体量 / 大体量 / 疏松 / 丰满；方向名仅为标签，槽身份 = 多维取值整体组合）；
 * 西府海棠沿 Spec §3 幅度轴展开：**冠幅比 0.7–0.9 谱带两端**（slot-1 窄端 / slot-2
 * 开展宽端）/ **直立椭圆变奏**（slot-0 直立椭圆锚点 / slot-1 最窄直立 / slot-2 卵圆
 * 开展）/ **偏冠端**（slot-3）/ **体量档轴两端**（slot-4 小体量 ≈3.2m / slot-5
 * 大体量 ≈4.5–4.6m——2.5–5m 生产锚域宽的本资产差异轴）/ **疏密端**（slot-6/7——
 * 密度先验带两端；default 卡满冠身份跨槽稳定〔密度场承载〕，疏密落冠缘/内衬/blossom
 * 混布通透感）。slot-1…7 以 slot-0 锚点为底的差量展开定义——**结构计数类字段
 * （trunk/levels radial/segs、childPlan、簇位数〔顶生聚簇拓扑〕、每簇卡候选 K、
 * voidCount、scaffoldCount）与叶卡尺寸/长宽比域（叶身份）由展开继承逐位恒等**
 * （皮面数恒等 22402 与 rng 消费次数恒等的结构性保证）；barkRelief/花簇卡语言
 * （MICROMALUS_FLOWER_CLUSTER_CARD）/双卡人口表（MICROMALUS_CARD_POPULATIONS）/
 * 色锚（MICROMALUS_PRESET_COLOR_ANCHORS）槽间槽外恒等（种级身份，不随槽展开）；
 * **heightDomain 为连续形态参数（体量轴）——slot-4/5 显式覆写、其余 spread 继承后
 * 逐槽回调对锚**。morphSeed 路由见 assets/asset_tree_micromalus.asset（Step 3a
 * 交付）。
 */
export const MICROMALUS_SHAPE_PROFILES: MicromalusShapeProfile[] = [
  MICROMALUS_SLOT0_PROFILE,
  MICROMALUS_SLOT1_PROFILE,
  MICROMALUS_SLOT2_PROFILE,
  MICROMALUS_SLOT3_PROFILE,
  MICROMALUS_SLOT4_PROFILE,
  MICROMALUS_SLOT5_PROFILE,
  MICROMALUS_SLOT6_PROFILE,
  MICROMALUS_SLOT7_PROFILE,
];
