/**
 * runtime/procedural/tree/yedoensis/yedoensisShapeProfile —— 东京樱花 shapeProfile 数值面
 * （T013.1 Step 2，阔叶家族契约第十四实例——**花木族首成员·花卡语言首证**；方法复制自
 * 夏栎第一实例经朴树（T011.1）/香樟（T011.2）/榉树（T011.3）/银杏（T011.4）/悬铃木
 * （T011.5）/栾树（T011.6 花果账目先例）/乌桕（T011.7）/重阳木（T011.8）/国槐
 * （T011.9 宽冠密度先验）/白蜡（T011.10）/柳（T011.11）/女贞（T011.12）十三次验证的
 * 通路：../ligustrum/ligustrumShapeProfile 同构——最新方法复制模板）。
 *
 * 职责：东京樱花（*Cerasus yedoensis* (Matsum.) Yü et Li〔FRPS 38:74 口径〕=
 * *Prunus × yedoensis*〔iplant 现口径正名——「×」杂交起源记号，大岛樱 × 江户彼岸；
 * 双口径并列记档，生产标识 yedoensis〕，蔷薇科樱属落叶乔木——**花先叶开放 + 满树
 * 繁花 = 花木族身份轴**）枝干/冠层/双卡人口的形态参数**数值面**——类型契约 = 阔叶
 * 家族契约 ../broadleaf/broadleafShapeProfile（BroadleafShapeProfile，零修改第十四
 * 实例化——Step 1 裁定：伞形开张杯状冠 ⊂ 阔叶参数域 + 观花 = 资产侧语言位，零契约级
 * 结构需求；字段语义、【阔叶共性候选】标注、T009.3 消费语义与槽间恒等纪律见家族
 * 文件）。**十三先例的数值是证据不是家族真理**，本文件全部数值依据
 * docs/research/yedoensis-reference.md（Spec Version 1.0——主代理采样终审零修正，
 * 2026-10-01；生产以「消费摘要」区为准，承重数值下钻 §2 硬数值表）东京樱花自己的
 * 现实事实重定；下方逐字段标注【家族共性候选】沿用 /【东京樱花特有】新证据 / 工程
 * 设定（无现实基准不编造依据）。**本文件在 BroadleafShapeProfile 之外新增双卡人口
 * 参数组（YedoensisFlowerClusterCard / YedoensisCardPopulation）——花卡语言首证的
 * 资产侧语言位：家族契约无花卡字段（koelreuteria 花果账目走几何常数的先例在双卡
 * 分源机制下升级为 config 数据源——profile 单一数据源承载两套卡人口，任务书待裁决
 * 位 4 裁定）。**
 * 边界：东京樱花资产私有数值面——不进 ProceduralBuild 公共签名（build 消费
 * params.preset 按卡分源路由到卡人口，骨架/干/密度场共享——无 resolvePoolKey 扩展
 * 需求〔树类池键 sourceKeyOf(assetId, slot, preset) 原生支持〕，见
 * assets/asset_tree_yedoensis.asset，Step 3a 交付）；比率字段以 totalHeight（形态参数
 * 域树高）或实际涌现高度为基；角度字段以度存、弧度算。
 *
 * ── Step 1 结构分析裁定（Spec 1.0 × 先例方法基线对照，任务书待裁决位 1–5 回填；
 *    参数面承载要点）──
 *
 * ■ 双卡机制（裁定 1——几何侧按卡分源）：profile 为单一数据源——骨架/干/密度场参数
 *   两卡共享（BroadleafShapeProfile 字段），卡人口参数两套（default = 花期满树繁花相：
 *   冠壳层花簇卡近满布 + 零星叶 0–5% + 裸枝 10–15%；foliage = 花后绿叶相：绿叶满冠、
 *   无花卡）。远景 canopy 共享冠代理几何 + BROADLEAF_CANOPY_CROWN_PRESETS 加行（花相
 *   白粉晕冠色 / 叶相亮绿——「冠变干不变」推广读向，Step 3c/4 增行）；干/骨架几何双卡
 *   共享（第 18 皮语言两卡同渲）。
 *
 * ■ 双卡 rng 消费恒等设计（「同槽同消费次数」的可断言性——3a 几何消费纪律，模块级
 *    承诺）：
 *   ① 骨架/干/簇位生成不读 preset——两卡逐位同流（同 seed 同骨架的卡间骨架一致性
 *      验收项〔Step 1 Unknown 项〕的参数面保证）；
 *   ② 每簇位卡候选数 K = clusterLeavesL5/L4 = 10（结构计数类：槽间恒等**且卡间恒等
 *      ——K 不进双卡人口表 = 恒等的结构性保证**）；每候选固定消费（簇内位形/尺寸/
 *      朝向抽样）——消费次数与 preset 无关；
 *   ③ preset 差异全部落在「消费后映射」——零新增 rng：卡种角色（花簇卡/零星叶/裸枝
 *      vs 绿叶卡）= 候选确定性散列 + 卡人口配比阈值（koelreuteria 花果「保留簇位表
 *      确定性区域判据 + 位置散列排序 + 固定步长抽选」零 rng 账目法的双卡推广）；
 *      卡尺寸域按 (preset, 角色) 键控映射（花簇卡域 vs 叶卡域——同一尺寸抽样 u 的
 *      值域改写，消费数不变）；default 壳带存活地板 = 密度场键控抬升（数据分支不
 *      回卷 rng——家族「消费次数与数据分支无关」纪律直接继承）。
 *   ⇒ 同槽 default/foliage 两卡 rng 消费次数逐位恒等；参数面自检（本文件配套测试）
 *      锁：双卡人口表 schema 封闭（无每卡计数字段）+ K 槽间恒等。
 *
 * ■ 花簇卡语言（裁定 2——首证三件之语言定义；几何 1 卡 = 1 个伞形总状花序簇，朵/瓣/
 *    蕾渐变/缺口归材质 SDF 层——平移不变 SDF 方案 A 承载〔横向坐标 dot(position,
 *    cross(UP, normal)) 重建，011.6 修复轮先例；uv.u 逐花序相位序同值契约维持〕）：
 *    簇 = 伞形总状 3–4 朵主锚（域 3–6）+ 总梗极短贴轴 + 花梗 2–2.5 cm 细梗 + 花径
 *    3–3.5 cm 单瓣 5 枚平开 + 蕾淡粉→开白渐变（近景位）+ 瓣端下凹缺口（弱表达）——
 *    结构/尺度锚进本 config（YEDOENSIS_FLOWER_CLUSTER_CARD），视觉表达归
 *    yedoensisMaterials（Step 3b 交付）；**花壳密度档** = 冠面 80–90% 花覆盖读向
 *    （Spec 照片双问承重）→ 工程目标带：簇间缝隙 + 参差缘 ≤10–25% 视觉损失、M25 白
 *    覆盖像素目标 75–90%（YEDOENSIS_M25_WHITE_COVERAGE_BAND——校准初值依据记档，
 *    观花首证无族级基线带可引；Step 3c 像素量化验证，实测偏差回调参数面记档〔涌现值
 *    回调正常回路〕）。
 *
 * ■ 果不建模（裁定 3——三判据：显著性弱〔黑核果 0.7–1 cm 信号低，Bean's "bitter"
 *    非观赏位〕+ 时窗错位〔果期 5 月 vs 花期 3 月下旬–4 月上中旬——ligustrum 花不做
 *    的同构判据〕+ 无家族独有性〔黑小核果读向与 ligustrum 肾形核果同类〕）——**零果
 *    字段**，Constraints 记档于此。
 *
 * ■ 第 18 皮语言（裁定 4）：灰–灰褐基 + 横向皮孔纹带 + 光泽（NC State "Glossy bark
 *    with prominent horizontal lenticels" Verified 文字承重 + FRPS「树皮灰色」）——
 *    vs koelreuteria 第 7「浅色光滑 + 皮孔麻点」差分 = 点状散布 → 横纹带状 + 光泽档
 *    + 灰褐基；横纹带/光泽主体在材质侧（yedoensisMaterials），geometry 只管光滑基底
 *    微起伏 + 高游走短纹（barkRelief）。
 *
 * ■ 叶（裁定 5——foliage 主卡 + default 零星叶共用域）：椭圆卵形/倒卵形 5–12 ×
 *    2.5–7 cm + 尖锐重锯齿（两级载波：主齿 + 副齿——zelkova 单频法扩展，归材质
 *    SDF；齿端腺体不承重不做）+ 上面深绿/下面淡绿两面色差（归材质）；卡尺寸域进
 *    基础 profile 的 leafWidth/leafAspect（契约字段——叶卡身份槽间不动）。
 *
 * ■ 冠形（裁定 6）：伞形开张杯状、冠幅比 0.8–1.2（宽 ≥ 高倾向——"usually wider
 *    than high"）、干短（首枝 1/4–1/3 树高）、大枝横展斜上/拱起外倾；树高生产锚
 *    6–12 m（中龄公园典型主体段；簇尺度等绝对量按域中段 ~9 m 量级校准——主代理未
 *    另裁单点默认锚值，Step 3 探针定档记档）。
 *
 * ■ 小枝两档（裁定 7）：淡紫褐小枝 / 嫩枝绿（FRPS 枝色双段 Verified）——fraxinus
 *    先例口径，归材质层近景身份点。
 *
 * ■ 密度初值先验（任务书指定）：叶幕密度无本资产读数（Spec 无花后冠透明度记载）→
 *    从 sophora 宽冠档带起步（canopyDensity 0.92〔带 0.92–0.94 中下沿——花壳覆盖由
 *    default 卡壳带地板独立承载，叶幕密度不叠加花壳目标〕/ crownShellStart 0.46 /
 *    crownCoreStart 0.12 / coreDensityFloor 0.10 / voidCount 2 + 0.42–0.72 /
 *    clusterShellBias 0.44）；花壳密度无先例 → 按裁定 2 定档记档（上条）。
 *
 * 不建模记档（Spec 有事实、工程不表达——本 Step 只记参数面相关项）：核果（黑
 *    0.7–1 cm 果期 5 月——三判据裁定，零果字段）；花瓣 5 枚平开/先端下凹二裂/蕾淡粉
 *    →开白/雄蕊约 32/黄蕊盘读向/花梗暗红被短柔毛（Verified——花簇卡 SDF 内部，归
 *    材质）；尖锐重锯齿两级载波/齿端腺体/叶两面色差/侧脉 7–10 对/叶柄 1.3–1.5 cm
 *    顶端腺体（Verified——叶卡 SDF 内部，归材质）；小枝两档（归材质）；树皮横纹带/
 *    光泽（归材质主体）；秋色黄–金黄（季相归材质/风格层）；花后新叶色相细分
 *    （Unknown——绿色域亮绿带起步归材质基线）；口径排除——垂枝品系（f.
 *    perpendens / 'Ivensii'）/粉色型（'Pink Shell' / 'Akebono'）/重瓣八重系（Verified
 *    域外——不进 8 槽；垂枝形态域归 salix 先例域）。
 *
 * 拓扑预算（模块头算术摘要——tests/runtime/procedural/tree/yedoensisShapeSlots.test.ts
 * 逐项断言，拦截笔误类缺陷〔012.1 childPlan 笔误实证〕）：
 *   L1 = 6（5 骨架 + 1 领导）→ 五级枝数 [6, 18, 54, 162, 324]（childPlan 3/3/3/2 叉）；
 *   簇位 = L4 162×1 + L5 324×2 = 810；卡候选 = 810 × K(=10) = 8100（双卡共用）；
 *   皮面 = 干基盖 14 + 干 14×14×2 + L1 6×8×9×2 + L2 18×7×8×2 + L3 54×6×5×2
 *          + L4 162×5×4×2 + L5 324×4×3×2 = **20782**（= 管面 radial×segs×2 + 干基盖
 *          radial——koelreuteria 同拓扑同数，族内低皮面档）；
 *   High 总面结构性上限 = 皮 20782 + 卡候选 8100×2 = **36982 ≤ 家族行 40000**（100%
 *   存活最坏情形仍带内——default 卡花壳满布档的预算结构性保证，不依赖实测）。
 *
 * ── 参数面回调记档（2026-10-01 Step 3c/4 涌现 w/h 带回调轮——探针驱动，先例正常
 *    回路，本轮收口）──
 *   触发：3a 几何实测涌现冠幅比带 0.74–1.34 越生产锚带 [0.8, 1.2]（Spec 消费摘要
 *   「树形与体量」节——identity 承重轴）——slot-0 0.74 / slot-1 0.76 低下带
 *   （crownWidthRatio 0.45/0.37 对本资产小卡尺度外泄 ≈×1.6，不足 koe 复叶大卡
 *   参照 ×2.0–2.2）、slot-2 1.31 越上带（弱领导 0.40 压高 + 首枝 ×1.28）；几何侧
 *   ARCH/TAPER 已加强一档（0.36/0.14、[1.20,0.68]）后再调触发 slot-0/slot-2
 *   跷跷板 → 参数面回调为正解。
 *   变更（4 处，全为宽度/高度轴）：slot-0 crownWidthRatio 0.45→**0.58**（两步：
 *    中间档 0.52 涌现 0.844 已入生产带但低于锚点自身照片读数带 0.9–1.0 → 再推一档
 *    涌现 0.941/0.973 落照片带中）；slot-1 0.37→**0.41**（涌现 0.76→0.834 贴下带）；
 *    slot-2 0.52→**0.48** + leaderLengthRatio 0.40→**0.46**（涌现 1.31→1.108/1.162
 *    贴上带）。其余槽零改动——两字段各槽显式覆写，回调不外溢。
 *   终测（8 槽 × 双卡，2026-10-01）：w/h **0.834–1.162 全带落 [0.8, 1.2]**；谱带
 *   排序 slot-1 0.834（窄端贴下带）< slot-6/3/5 0.885–0.898 < slot-0 0.941/0.973
 *   （锚点落照片双问带 0.9–1.0 中）< slot-7/4 1.038–1.082 < slot-2 1.108/1.162
 *   （宽端贴上带）；树高带 7.96–9.45 ⊂ 生产锚 6–12 m 不动（回调全为宽度轴）。
 *   连带账目：密度场存活随冠参考系加宽微移——slot-0 High default 花簇卡 2566→2785
 *   / 零星叶 72→81（面数 26058→26514）、rng 消费快照 76624→**76854**（存活账 +219
 *   卡 → 通透 roll +230——双卡/三档恒等语义不受影响，仅快照数 stale：测试快照锁
 *   同步归主代理裁定，记档于此）。
 *   记档注意：crownWidthRatio 参数位 slot-0(0.58) > slot-2(0.48) 的参数面倒置为有
 *   意现象——涌现 w/h 排序仍 slot-2 > slot-0（宽端身份由横展角 56–72°/低挂 0.36/
 *   首枝 ×1.28/扁冠 0.58 的骨架差量轴承载），该字段非槽身份排序轴。
 *
 * ── 参数面回调记档（2026-10-01 Step 4 视觉校准轮 1——M25 双问判读两项疑点的参数
 *    面微调，D30 校准护栏第 1 轮；探针 = 临时几何探针〔8 槽 × 双卡 w/h + slot-0 面
 *    数/rng + 冠带透过率代理（几何卡正交投影栅格）〕+ M25 帧像素带复测）──
 *   疑点①冠顶通透（主代理双问读数顶 18–20% vs 中下 6–8%，针孔密度 2.5–3×；Spec
 *   读向 = dense cloudy mass 连续花壳；校准轮对既有 M25 基线帧的差分包络三分带复测
 *   ——顶 17.4% / 中 40.1% / 下 22.6%，顶带读数与双问一致）：探针定位主因 = 冠顶
 *   领导链窄柱候选落在密度场梯度带（端盖地板 rShell 0.3×crownR 下 q <
 *   crownShellStart）+ 壳带地板 0.95 封顶——存活阈值类杠杆（crownTopBias 实测对
 *   顶带零效）非主因，分布类杠杆 = 冠参考系抬升候选 q。
 *   疑点②slot-0 领导枝突出（中轴领导枝向上突出、其上花密 70–80% 弱于主冠，vs
 *   「shortly trunked, usually wider than high」伞形开张身份）。
 *   变更（4 处）：YEDOENSIS_CARD_POPULATIONS.default.shellSurvivalFloor
 *   0.95→**0.98**（壳带存活地板抬升——种级键控全槽生效，无槽排序面）；slot-0
 *   crownCenterRatio 0.54→**0.50**（密度场参考系中心下移 ~0.3m 级——冠顶带候选 q
 *   抬入壳带使地板对冠顶生效；纯密度场参考系，骨架/几何零改动；slot-2/4 同值 0.50
 *   并列、非排序轴）；slot-0 leaderLengthRatio 0.46→**0.42**（疑点②弱化一档——
 *   涌现 w/h 0.941/0.973→**0.976/1.002** 落照片带 0.9–1.0 中部、树高 9.258→8.925；
 *   槽间 leaderLengthRatio 全槽显式覆写，slot-1…7 零外溢）；canopyDensity
 *   0.92→**0.90**（总账补偿——地板抬升的冠面卡增量下壳带地板覆盖本字段，只在梯度
 *   带作用于冠中下内衬：裸枝预算向中下集中 + 整体白覆盖回落 0.90 上沿内；连带
 *   slot-1 foliage w/h 0.858→0.852（继承字段的卡密度效应，骨架零动，带内〕。
 *   试错回退记档（探针证伪即回）：clusterMinSeparation 0.48（保留簇 +26 但全部落
 *   冠中下密集区、顶带零增益且全槽 w/h 漂移）/ clusterShellBias 0.42（顶带
 *   −0.005 量级且全槽 bbox 漂移）/ crownTopBias 0（顶带零效）/ voidRadius 域
 *   0.55–0.80·0.66–0.84 / voidCenterBias 0.5 / channelRadius 0.46（均为规则③空腔
 *   剔卡归零的恢复尝试——实测空腔球恒落无候选死区〔近轴候选先被规则①通道剔除〕，
 *   全部对统计账零效应，均回退原值）——最小改动面原则。
 *   **测试断言影响记档（回传主代理裁定）**：slot-0 领导枝弱化后 stats.voidRejects
 *   = 0（基线 4 张边缘命中——通道先行剔除的伴生效应，规则③机制本体未动）→
 *   yedoensisStructure「通透规则实际生效」it 的 voidRejects > 0 断言在 SEED0 失败
 *   ——断言语义非本轮授权面（仅常量/注释），未擅改，回传裁定。
 *   终测（探针读数，2026-10-01）：slot-0 顶 1/3 透过率代理 0.222→**0.161**（−28%
 *   相对；像素侧估 ~17.4%→~12.5%，对应 M25 帧顶带针孔显著收敛）；中下带代理
 *   0.298→0.295（补偿对冲）；slot-0 面数 26514→26680（花簇卡 2785→2863）、rng 消费
 *   76854→**76844**（领导枝弱化 → 保留簇 396→395 → 候选 −10；双卡/三档恒等语义
 *   不变）；8 槽 × 双卡 w/h 0.834–1.162 全带维持 [0.8, 1.2]（slot-0 0.976/1.002）。
 *   M25 白覆盖像素复测与三分账对账见 docs/acceptance/t013/013.1（复拍记录）。
 */
import type { BroadleafShapeProfile } from '../broadleaf/broadleafShapeProfile';

/** 双卡卡位键（任务书待裁决位 4——T024 卡位语义先例命名：default = 花期满树繁花相 /
 *  foliage = 花后绿叶相） */
export type YedoensisPresetId = 'default' | 'foliage';

/**
 * 花簇卡语言参数组（default 卡人口的结构/尺度锚——**花卡语言首证**；几何 1 卡 = 1 个
 * 伞形总状花序簇，朵数/瓣形/蕾渐变/缺口的 SDF 绘制归 yedoensisMaterials，几何按
 * cardWidth×(1/cardWidthLengthRatio) 建四边形。全部【东京樱花特有】——家族契约无花卡
 * 字段；槽间/卡间不进入（花卡身份恒定）。数值依据 Spec §4 花器官组（identity 承重①）。
 */
export interface YedoensisFlowerClusterCard {
  /** 卡内花朵数域下限（伞形总状朵数）。FRPS「花序伞形总状，总梗极短，有花 3–4 朵」
   *  Verified——**主锚 3–4 朵**。域 [blossomsMin, blossomsMin+blossomsSpan]。【东京
   *  樱花特有】 */
  blossomsMin: number;
  /** 卡内花朵数域跨度：3+3 = 域 3–6（NC State 5–6 / Bean's 4+ 域宽合读 Inferred——
   *  主锚 3–4〔FRPS〕+ 上限 6；确定性散列分布向主锚带收缩的实现归几何/材质侧）。
   *  【东京樱花特有（域宽 Inferred 记档）】 */
  blossomsSpan: number;
  /** 花径域下限（米）。FRPS「花直径 3–3.5 厘米」量测原句 Verified（NC State "<1 in"
   *  展示桶值冲突不承重记档）。SDF 朵径比与卡宽的换算锚。【东京樱花特有】 */
  blossomDiameterMin: number;
  /** 花径域跨度：0.03–0.035 m（Verified 域直录）。【东京樱花特有】 */
  blossomDiameterSpan: number;
  /** 花梗长域下限（米）。FRPS「花梗长 2–2.5 厘米，被短柔毛」Verified——卡内朵位
   *  布点半径锚（暗红色调 Bean's 读向归材质）。【东京樱花特有】 */
  pedicelLengthMin: number;
  /** 花梗长域跨度：0.02–0.025 m（Verified 域直录）。【东京樱花特有】 */
  pedicelLengthSpan: number;
  /** 花簇卡宽域下限（米）。工程映射推导（工程设定记档——映射系数无现实基准）：真簇
   *  展幅 ≈ 2×(花梗 2–2.5 + 花半径 1.5–1.75) ≈ 7–8.5 cm、3–6 朵布点展幅至 ~10–12 cm
   *  × ≈2 卡映射（单叶卡 ×2 先例口径——簇 SDF 满幅绘多朵 + 瓣端缺口近景位需卡内
   *  余量）⇒ 卡宽 0.16–0.24（观花首证——无族级花卡带可引，Step 3 视觉验收校）。
   *  【东京樱花特有（真叶/花径锚 Verified + 映射系数工程设定）】 */
  cardWidthMin: number;
  /** 花簇卡宽域跨度：0.16–0.24 m（见 cardWidthMin 推导）。【东京樱花特有】 */
  cardWidthSpan: number;
  /** 花簇卡宽/长比**冻结 0.85**（伞形总状簇近径向对称——布点各向同性读向；卡长/宽
   *  aspect = 1/0.85 ≈ 1.1765 恒定。**材质-几何冻结接口**——koe 花卡 0.65 / sophora
   *  一回羽叶 0.34 冻结先例语法；尺寸抖动仅缩放不改比例）。【东京樱花特有（冻结
   *  接口）】 */
  cardWidthLengthRatio: number;
}

/**
 * 卡人口参数组（双卡分源的 preset 键控值——**schema 封闭**：无任何结构计数/每卡候选
 * 字段（候选数 K = 基础 profile clusterLeavesL5/L4，槽间卡间恒等——双卡 rng 消费恒等
 * 的结构性保证，见模块头设计 ②③）；本组只承载「消费后映射」的阈值与配比）。
 */
export interface YedoensisCardPopulation {
  /** 冠面花簇卡配比（卡种角色阈值——确定性散列下冠面候选划归花簇卡的比例上限读向）。
   *  default = 0.85：**工程设定**（依据 = Spec 冠面 80–90% 花覆盖〔照片双问承重
   *  Verified〕带中值——覆盖读数为相对读数，配比→像素覆盖换算归 Step 3c 校准）；
   *  foliage = 0（无花卡——花后绿叶相，结构性零消费）。【东京樱花特有（工程设定 +
   *  Spec 覆盖读数推导）】 */
  flowerFraction: number;
  /** 冠面叶卡配比。default = 0.025：**工程设定**（Spec 绿叶 0–5%〔照片双问 Verified〕
   *  带中值——零星叶相）；foliage = 1（绿叶满冠——叶卡人口 = 共享密度场全量）。
   *  【东京樱花特有（工程设定 + Spec 读数推导）】 */
  leafFraction: number;
  /** 裸枝配比（无卡簇位——枝干网络裸露读向）。default = 0.125：**工程设定**（Spec
   *  裸枝 10–15%〔照片双问 Verified〕带中值）；foliage = 0（裸枝比例由共享密度场
   *  存活率自然承载，不设显式配比）。【东京樱花特有（工程设定 + Spec 读数推导）】 */
  bareFraction: number;
  /** 壳带存活地板（密度场键控抬升——q ≥ crownShellStart 壳带候选存活率的下限抬升，
   *  花壳近满布的实现位；数据分支不回卷 rng）。default = 0.98：**工程设定**（花壳
   *  密度档——观花首证无族级基线带可引；初值 0.95 经 Step 3c M25 白覆盖 87.9% 带
   *  内验证 + **校准轮 1（2026-10-01 Step 4）抬升 0.95→0.98**——冠顶带花覆盖向主
   *  冠密度靠拢（顶部透过收敛，配 crownCenterRatio 0.50 冠顶候选入壳带），总账由
   *  canopyDensity 0.90 补偿，记档见模块头校准轮记档）；foliage = 0（0 = 不抬升
   *  ——家族密度场原值直行）。【东京樱花特有（工程设定）】 */
  shellSurvivalFloor: number;
}

/** 双卡人口表（两态字段齐备性 = 测试断言面；冠面配比三分量和恒 1〔可断言〕） */
export interface YedoensisPresetPopulations {
  default: YedoensisCardPopulation;
  foliage: YedoensisCardPopulation;
}

/** 花簇卡语言锚（数值依据见接口逐字段注释；槽间/卡间恒定——花卡身份） */
export const YEDOENSIS_FLOWER_CLUSTER_CARD: YedoensisFlowerClusterCard = {
  blossomsMin: 3,
  blossomsSpan: 3,
  blossomDiameterMin: 0.03,
  blossomDiameterSpan: 0.005,
  pedicelLengthMin: 0.02,
  pedicelLengthSpan: 0.005,
  cardWidthMin: 0.16,
  cardWidthSpan: 0.08,
  cardWidthLengthRatio: 0.85,
};

/**
 * 双卡人口参数（种级卡相身份——**槽间恒等**：槽差异由共享密度场/形态向量承载，花壳
 * 身份跨槽稳定〔疏密槽 default 卡差异落冠缘参差/内衬透度，不破壳带地板〕）。冠面
 * 配比三分量：default = 0.85 + 0.025 + 0.125 = 1（Spec 全树槽照片双问承重读数的带
 * 中值——80–90% 花 / 0–5% 叶 / 10–15% 裸枝）；foliage = 0 + 1 + 0 = 1（花先叶开放
 * Verified——花后绿叶相满冠无花卡，覆盖由共享密度场承载）。
 */
export const YEDOENSIS_CARD_POPULATIONS: YedoensisPresetPopulations = {
  default: {
    flowerFraction: 0.85,
    leafFraction: 0.025,
    bareFraction: 0.125,
    shellSurvivalFloor: 0.98,
  },
  foliage: {
    flowerFraction: 0,
    leafFraction: 1,
    bareFraction: 0,
    shellSurvivalFloor: 0,
  },
};

/**
 * M25 白覆盖像素目标带（Step 3c 像素量化校准锚——**工程设定**：Spec 冠面 80–90% 花
 * 覆盖读数推导，下沿放宽至 0.75（簇间缝隙 + 参差缘 ≤10–25% 视觉损失的容差并入）；
 * 观花首证无族级基线带可引记档；实测偏差回调 YEDOENSIS_CARD_POPULATIONS 配比/地板）。
 */
export const YEDOENSIS_M25_WHITE_COVERAGE_BAND: readonly [number, number] = [0.75, 0.9];

/**
 * slot-0 标准组合初值（锚点形态）：公园单干中龄个体（树高生产锚 6–12 m——域中段
 * ~9 m 量级校准）、**伞形开张杯状冠**（干短低位分枝 + 大枝横展斜上/拱起外倾〔upturn
 * 含负链〕+ 弱-中庸领导 + 散布方位 + 宽≥高倾向〔冠幅比 0.8–1.2〕）、**双卡分源**
 * （default = 花簇卡满壳 + 零星叶 + 裸枝；foliage = 绿叶满冠——卡人口见
 * YEDOENSIS_CARD_POPULATIONS，骨架/密度场共享）、灰-灰褐横纹皮孔树皮（第 18 语言
 * 几何侧浅浮雕）。T009.3 教训沿用：视觉冠底由挂高段 + 横展角 + upturn + 领导枝链
 * 涌现，不由 crownCenterRatio；伞形开张剪影由骨架侧驱动链（宽角 + 拱起负链 + 低挂
 * 高段）涌现。结构计数类（trunk/levels radial/segs、childPlan、簇位数、每簇叶量
 * K、voidCount、scaffoldCount）全槽恒等；叶卡尺寸/长宽比域槽间不动（叶身份——
 * foliage 主卡 + default 零星叶共用）；花簇卡语言/卡人口表槽外恒定（种级身份）。
 */
export const YEDOENSIS_SLOT0_PROFILE: BroadleafShapeProfile = {
  // 冠形
  /** Spec §3：冠幅/树高比 **≈0.8–1.2 开张伞形/杯状（宽 ≥ 高倾向——Bean's "usually
   *  wider than high" + NC 高宽域 + 照片双问 0.9–1.0 / 终审重读宽≈高 1.0–1.2；
   *  Inferred）**。初值 0.45（外泄系数参照 sophora 最开展档 ×1.63 / koe 广角外弯
   *  ×2.19 回推）涌现 0.74 越下带 → **回调终值 0.58**（探针回路两步：0.52 涌现
   *  0.844 已入生产带但低于锚点自身照片读数带 0.9–1.0，再推一档）→ 终测涌现
   *  default 0.941 / foliage 0.973 落照片带中——回调全程记档见模块头「参数面回调
   *  记档」。【冠幅比类 = 家族共性候选沿用；锚值 = 东京樱花特有（Spec 域 + 探针
   *  回调定档）】 */
  crownWidthRatio: 0.58,
  /** 工程设定（消费语义 T009.3：不动几何只进密度场参考系；伞形开张冠最宽带中低
   *  读向的参考系，实际由骨架侧驱动链承载；**校准轮 1 下调 0.54→0.50（2026-10-01
   *  Step 4）**：冠参考系中心下移 0.3m 级——冠顶带候选（领导链列 + 上部骨架梢簇）
   *  归一化径向深度 q 抬入壳带（q ≥ crownShellStart）→ default 壳带存活地板对冠顶
   *  生效（顶部透过率收敛的主密度场杠杆；骨架/几何零改动），记档见模块头校准轮
   *  记档）。 */
  crownCenterRatio: 0.5,
  /** 工程设定（同上；开张冠纵域中带参考系——杯状浅冠读向）。 */
  crownHeightRatio: 0.64,
  /** Spec 域扩展无骨架排列口径（Unknown）——散布互生为族内主流读向沿用（花芽沿
   *  一年生枝密布着花 [1] 与排列无关）。slot-0 = 0.44（散布端）。【散布机制 = 家族
   *  共性候选沿用；幅度 = 东京樱花特有（散布口径 + 工程默认）】 */
  asymmetry: 0.44,
  /** Spec §3 伞形开张杯状（Bean's rounded, spreading + NC Habit 词集 Spreading/Vase
   *  /Arching + 照片双问宽圆伞形）——伞顶略平的密度场高度向微负偏置；几何侧顶圆化
   *  由拱起负链 + 高位收角承载。【东京樱花特有定档依据 = Spec §3 Verified〔质性〕；
   *  幅度工程设定】 */
  crownTopBias: -0.06,

  // 骨架
  /** 主枝数 Unknown（Spec 无骨架枝数量化；大枝横展外倾的伞形读向 [2][3]+[5] 使主枝
   *  数典型 3–6）→ slot-0 = **5 骨架枝 + 1 领导枝**（L1=6 拓扑——**花壳卡面预算承载**
   *  ：皮面 20782 族内低档，default 卡满布存活上限 8100 卡 × 2 + 皮 = 36982 ≤ 家族
   *  High 40000 的结构性保证，见模块头算术摘要）。【结构计数类：槽间恒等；取 5 =
   *  工程默认（Unknown 域 + 伞形横展读向带内 + 预算余量）】 */
  scaffoldCount: 5,
  /** Spec §3 大枝横展斜上（照片双问 widely spreading/arching + NC Arching 词——
   *  定性 Verified）；度数 Unknown——**横展斜上域中带 48–64°**（起角低于近水平端、
   *  拱起外倾由 levels.upturn 负链 + 几何侧拱起漂移承载至开张终态）。分级记档：定性
   *  Verified / 度数工程默认。【东京樱花特有】 */
  scaffoldAngleMin: 48,
  scaffoldAngleMax: 64,
  /** Spec §3 **干短 shortly trunked**（Bean's Verified）+ 照片双关最低主枝约
   *  1/4–1/3 树高（双问 [5]）——挂高段低起 0.46 + span 0.20（挂点 0.46–0.66 沿干
   *  弧长；挂高段→实际首枝高/视觉冠底换算系数几何侧依赖——trunk 管长与拱垂效应，
   *  **Step 3 探针校准记档**〔先例同款：koe attachMin 0.55 → 涌现冠底 0.193〕）。
   *  【东京樱花特有（干短 Verified + 1/4–1/3 双问读向的带内初值 + 换算系数探针校）】 */
  scaffoldAttachMin: 0.46,
  scaffoldAttachSpan: 0.2,
  /** 工程设定（DBH Unknown——Spec 无干径量化；6–12 m 域中段量级瘦干读向取 0.54
   *  家族带内，Step 3 探针校）。 */
  scaffoldThickness: 0.54,
  /** rank 长度乘子（5 枝方位序递减，rank0 首枝主导）。工程设定（主次分级家族方法
   *  沿用；散布互生骨架的环内势差——偏冠槽加大首枝势差承载）。 */
  scaffoldRankLength: [1.14, 1.04, 0.96, 0.9, 0.85],
  /** rank 起径乘子（与长度同向）。工程设定。 */
  scaffoldRankRadius: [1.04, 0.97, 0.92, 0.89, 0.86],
  /** Spec §3 干短伞形开张（apical_dominance 无强领导口径——NC Vase/Spreading habit
   *  [3]）——领导枝 **0.42**（弱-中庸带（vs sophora 0.48 / koe 0.50）：伞形顶由骨架链
   *  共构、领导不翻转树顶（T009.3 弱领导翻转警示的安全带内）；**Step 3 探针回推**
   *  （9 m 级领导链复利外伸 ≈×1.8 先例量级——涌现树高越锚域即回调，记档）；
   *  **校准轮 1 下调一档 0.46→0.42（2026-10-01 Step 4）**：M25 双问判读中轴领导枝
   *  向上突出显突兀（其上花密 70–80% 弱于主冠）vs「shortly trunked, usually wider
   *  than high」伞形开张身份——弱化后涌现 w/h 0.941→0.97+ 向照片带 0.9–1.0 中部
   *  微移、领导带花覆盖向主冠靠拢（记档见模块头校准轮记档）。
   *  【东京樱花特有（定性 Verified [3] + 幅度工程设定 + 探针回推 + 校准轮回调）】 */
  leaderLengthRatio: 0.42,

  // 逐级分级（主次分级；低级陡、末级缓——家族方法沿用）
  /** 工程设定（branch_radius_decay Unknown，无现实基准；6 L1 下起径落差由
   *  scaffoldThickness/rank 承载，逐级比沿用家族量级）。 */
  radiusRatio: [0.48, 0.54, 0.6, 0.65],
  /** 工程设定（branch_length_decay Unknown；末级枝拱起外倾由 levels.upturn 负链
   *  承载——方法恒同，长度比沿用家族量级）。 */
  lengthRatioBase: 0.42,
  lengthRatioSpan: 0.15,
  /** L1 0.62 通体锥度（大枝横展拱起的骨架级通体收张）。工程设定（Spec 无锥度数值）。 */
  endRatio: [0.62, 0.6, 0.6, 0.6, 0.6],

  // 冠内通透（密度先验 = sophora 宽冠档带起步——任务书指定；本资产叶幕无透明度读数记档）
  /** 叶幕密度无本资产读数（Spec 无花后冠透明度记载）→ **sophora 宽冠档带（0.92–
   *  0.94）起步**（花壳覆盖由 default 卡壳带地板独立承载——叶幕密度不叠加花壳目标；
   *  疏密差异归槽 6/7）。**校准轮 1 微降 0.92→0.90（2026-10-01 Step 4）**：壳带
   *  地板 0.95→0.98 与冠参考系下移（crownCenterRatio 0.50）抬升冠顶花覆盖后的总账
   *  补偿——本字段在 default 卡只作用于梯度带（壳带被地板覆盖），裸枝预算向冠中下
   *  内衬集中、整体白覆盖回落 ≤0.90 带内（三分账 80–90/0–5/10–15 全带维持）；
   *  slot-6/7 显式覆写 0.80/0.96 槽间疏密序不动。【canopyDensity 类 = 家族共性候选；
   *  基调 = 密度先验（sophora 宽冠档带，工程设定记档）+ 校准轮补偿】 */
  canopyDensity: 0.9,
  /** 外密内疏为家族方向沿用；sophora 宽冠档 0.46 厚壳带起步（default 卡花壳布壳带
   *  同源——壳带即花簇卡主布区）。【连续形态参数；值 = 密度先验（sophora 宽冠档）】 */
  crownShellStart: 0.46,
  /** 芯层起点与地板值：sophora 宽冠档带起步（花相冠内膛相对少花 [5] 弱读 + 叶相中密
   *  芯层的共用折衷）。工程设定幅度。 */
  crownCoreStart: 0.12,
  coreDensityFloor: 0.1,
  /** 规则①（枝干通道：主干大枝进冠不被封死——裸枝 10–15% 读向的「透」侧保险）；
   *  数值工程设定（家族量级沿用）。 */
  channelRadius: 0.5,
  /** 规则①骨架枝通道；工程设定。 */
  channelBranchScale: 0.75,
  channelLengthRatio: 0.45,
  /** 规则③（局部空腔：花后满冠相的冠内空隙表达——数量少（2，sophora 宽冠档同款））。
   *  【结构计数类：槽间恒等】数量工程设定。 */
  voidCount: 2,
  /** 空腔半径域小档（0.42–0.72：sophora 宽冠档小腔域起步——花壳连续读向〔dense
   *  cloudy mass [6]〕不以大空腔破壳）。半径域机制 = 家族共性候选；值 = 密度先验。 */
  voidRadiusMin: 0.42,
  voidRadiusMax: 0.72,
  /** 工程设定（空腔聚冠心、避冠壳——家族沿用）。 */
  voidCenterBias: 0.6,

  // 叶簇与拓扑预算（叶簇挂末两级 L4/L5——家族语义沿用；东京樱花「簇位」= 双卡共用
  // 布置球：default 卡 = 花簇卡布点（冠壳层近满布）+ 零星叶；foliage 卡 = 叶卡满冠
  // ——同一簇位表/候选流，卡种与配比由 YEDOENSIS_CARD_POPULATIONS 键控）
  /** Spec §4 着花位：花芽沿一年生枝密布（先叶开放机制 [1]）——簇位沿末级枝全长
   *  散布。簇位数 L5=2 + L4=1（家族沿用——「末级枝外段 + 枝端」位点）。【结构计数
   *  类：槽间恒等】 */
  clustersL5: 2,
  clustersL4: 1,
  /** 工程设定（「外段」幅度的家族沿用——末级枝外段受光区；花簇卡/叶卡共用站位带）。 */
  clusterInnerStartL5: 0.44,
  clusterInnerStartL4: 0.4,
  /** 簇半径 0.18–0.27（花簇卡宽 0.16–0.24 与叶卡长 0.10–0.28 的双卡共用布置球——
   *  6–12 m 域中段量级；簇半径 ≈ 花簇卡宽量级〔簇位即花序簇位〕+ 叶卡布点外裕）；
   *  L4 簇 ×1.15 承接更粗末级枝——家族沿用。【簇半径比类 = 家族共性候选；绝对量级
   *  = 东京樱花特有（双卡共用簇位的折衷量级）】 */
  clusterRadiusMinL5: 0.18,
  clusterRadiusSpanL5: 0.09,
  clusterRadiusScaleL4: 1.15,
  /** 工程设定（家族沿用——短枝梢簇随之缩小的 cap 语义：L5 枝长 ~0.4–0.6m 下 cap
   *  0.22–0.33，簇半径实际由 cap 主导）。 */
  clusterRadiusLengthCap: 0.55,
  /** 簇级显式剔除的间距保险：0.50（**密端起步**——sophora 0.55 带内密端：花壳簇间
   *  缝隙 ≤10–25% 视觉损失带的初值读向〔观花首证无族级花壳带可引记档〕+ 叶幕密档
   *  同向；簇心距 ≥ 0.50×(ri+rj) ≈ 0.18–0.27m；挂点 rng/卡 rng 无条件消费后丢弃，
   *  确定性不破）。【间距机制 = 家族共性候选；值 = 东京樱花特有（花壳缝隙带密端
   *  起步）】 */
  clusterMinSeparation: 0.5,
  /** 工程设定（簇-枝梢生长关系幅度项，家族沿用）。 */
  clusterForwardOffset: 0.2,
  /** 每簇卡候选数 **K = 10 = 双卡共用候选数**（结构计数类：槽间恒等**且卡间恒等**
   *  ——rng 消费恒等的结构性保证，见模块头设计 ②）：default 卡 = 10 花簇卡候选/簇位
   *  （810 簇位 × 10 × 卡内 3–6 朵 → 整树 ≈ 1.5–3.5 万朵量级——绝对朵数 Spec
   *  Unknown 不作验收锚，密度语义由卡铺贴覆盖率承载）；foliage 卡 = 10 叶卡候选/
   *  簇位（sophora 10 同档——中密叶幕）。【每簇叶量类 = 家族共性候选；绝对值 =
   *  东京樱花特有（双卡共用折衷 + 实测待校）】 */
  clusterLeavesL5: 10,
  clusterLeavesL4: 10,
  /** 外壳偏置 0.44（sophora 宽冠档同款——花簇卡沿簇壳偏置 = 花壳外表面布点读向
   *  〔着花位 [5] 冠壳层外表面〕与叶卡外密内疏的共用值；r̂ ∈ [0.56, 1] 宽域分布）。
   *  【壳偏置机制 = 家族共性候选；值 = 密度先验（sophora 宽冠档）】 */
  clusterShellBias: 0.44,
  clusterShellGamma: 0.9,
  /** 真叶宽 2.5–7 cm（FRPS「宽 2.5–7 厘米」Verified [1][4]）× ≈2 单叶工程映射
   *  （夏栎第一实例口径——叶卡 = 叶簇抽象非等比复刻）→ **卡宽 0.05–0.14**（中带
   *  单叶卡档；先例口径：悬铃木 0.30–0.44 / 栾 0.38–0.56 / 重阳 0.21–0.315 / 国槐
   *  0.07–0.12 / 夏栎 0.08–0.13——东京樱花与国槐/夏栎同量级中带）。foliage 主卡 +
   *  default 零星叶共用。【卡尺寸域类 = 家族共性候选；绝对量级 = 东京樱花特有
   *  （真叶域 Verified × 家族映射）】 */
  leafWidthMin: 0.05,
  leafWidthSpan: 0.09,
  /** 真叶长/宽独立域（长 5–12 / 宽 2.5–7 Verified [1]）的**配对推断** L/W ≈ 1.7–2.2
   *  （独立域配对相关假设记档——椭圆卵形/倒卵形长宽正相关；域宽保守取 1.7–2.2）。
   *  【长宽比域类 = 家族共性候选；值 = 东京樱花特有（配对推断 Inferred 记档）】 */
  leafAspectMin: 1.7,
  leafAspectSpan: 0.5,

  // 树皮近景微起伏（东京樱花特有分化：**灰–灰褐基 + 横向皮孔纹带 + 光泽**——第 18
  // 树皮语言几何侧（Step 1 裁定 4：NC State "Glossy bark with prominent horizontal
  // lenticels" Verified 文字承重 + FRPS「树皮灰色」）；vs koe 第 7「浅色光滑 + 皮孔
  // 麻点」{3,5,6}+5 差分 = **点状散布 → 横纹带状**：谐波收敛 {3,6} + **drift 高档
  // 10**（轴向去相关 ≈2π/10 ≈ 0.63m——短纹带的轴向断裂读向：横纹 = 高频轴向去相关，
  // vs 悬铃木 11 断裂拼贴 / 栾局部细裂 5 / 顺直脊沟族 2.6–3.2）；**横纹带/光泽/
  // 灰褐基主体在材质侧**（yedoensisMaterials 配方层——并行交付），geometry 只管
  // 光滑基底微起伏）
  /** 光滑基底浅浮雕锚定 0.012（**族内最浅档**——vs 栾 0.013 最浅档再收一档：glossy
   *  光泽读向的近于平基底；皮孔横纹带为材质层语言不入几何谐波）。主干基环半径
   *  ≈0.22–0.28m（Step 3 域）→ 峰幅度 ≈2.6–3.4mm——近景微起伏可辨、中景剪影光滑。
   *  亚视觉地板联动：0.012 下细枝管平滑发射——仅主干有效起伏（横纹显于干 [3]
   *  「add winter interest」的干侧读向）。【幅度 ∝ 半径量级挂钩 = 家族共性候选沿用；
   *  绝对值 = 东京樱花特有（最浅档）】槽间恒等（barkRelief 非形态差异维度——
   *  slot-0 定义、其余槽 spread 继承） */
  barkRelief: {
    amplitudeRatio: 0.012,
    /** 低谐波 {3,6}：k3 光滑基底微起伏 + k6 皮孔横纹带的周向稀布（横纹带为短弧段
     *  非全周连续——中次谐波 + 高游走的复合读向）；≤ 主干 radial 14 的奈奎斯特域 7
     *  留 1 档边际——家族同款边际纪律。【谐波语言 = 东京樱花特有定档（横纹带差分）】 */
    harmonics: [3, 6],
    /** 轴向游走基率 10 rad/m（**高档断裂**——轴向去相关 ≈2π/10 ≈ 0.63m：横向皮孔
     *  短纹带的轴向快速断裂〔横纹语言 = 高游走〕，vs 纵脊族低游走 2.6–3.2 的反向
     *  取向；悬铃木 11 拼贴档与栾 5 细裂档之间的横纹带位）。【游走机制 = 家族共性
     *  候选；速率值 = 东京樱花特有（横纹带高档）】 */
    drift: 10,
  },

  /** 主干拓扑（径向 14：奈奎斯特域容纳谐波 6（14/2=7 ≥ 6+1 边际）+ 近景圆度；环段 14
   *  承载根部 flare 与挂点插值。工程设定（trunk_taper_ratio / basal_flare_ratio 均
   *  Unknown——flare 沿家族常量，Step 3 微调归几何））。 */
  trunk: { radial: 14, segs: 14, wander: 0.05, upturn: 0.05 },

  /** 五级枝拓扑（L1 骨架枝 → L5 末梢）——家族五级方法沿用，级数槽间不动。姿态分级
   *  为东京樱花**横展斜上→拱起外倾**语言：upturn [0.08,0.05,0.02,-0.02,-0.05] 单调
   *  递减**含负链**（大枝斜上〔L1–L2 低正〕→ 中级平伸〔L3 近零〕→ 枝梢外拱下倾
   *  〔L4/L5 微负——照片双问大枝横展拱起外倾 + 花枝朝外/微垂弱读〕；koe ascending→
   *  arching 负链先例语法的更强档）；wander 骨架级 0.08 顺直 + 末级乱幅 0.36 家族
   *  量级（花芽着一年生细枝密布 [1] 的细枝网读向）；分级单调性保持。各级数值工程
   *  设定（方向 Spec Verified [2][3]+[5] 双问）。 */
  levels: [
    { radial: 8, segs: 9, wander: 0.08, upturn: 0.08 },
    { radial: 7, segs: 8, wander: 0.13, upturn: 0.05 },
    { radial: 6, segs: 5, wander: 0.2, upturn: 0.02 },
    { radial: 5, segs: 4, wander: 0.28, upturn: -0.02 },
    { radial: 4, segs: 3, wander: 0.36, upturn: -0.05 },
  ],
  /** 子枝挂点计划 L1→L2 / L2→L3 / L3→L4 / L4→L5（结构计数类：改值即改面数——槽间
   *  恒等；挂点分布沿用家族拓扑——L3→L4 三挂点 + L4→L5 两挂点承载 5 骨架下的簇位
   *  量 810）。工程设定。 */
  childPlan: [
    { ts: [0.45, 0.72, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.5, 0.78, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.5, 0.78, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.62, 1.0], phaseStep: Math.PI },
  ],
};

/**
 * slot-1 挺拔组合（009.3 语法复制）：**冠幅比域窄端个体**——Spec §6 冠幅比 0.8–1.2
 * 谱带窄端（0.8 下沿读向；幼龄直立→成龄开张序列无文献〔Spec §6 记档〕——窄端槽位
 * 只作带内个体读向、不作龄级断言）。组合：冠幅比降（**回调终值 0.41**——终测涌现
 * w/h 0.834/0.858 贴 0.8 下沿〔窄端设计位〕；初值 0.37 涌现 0.76 越下带，回调记档见
 * 模块头）+ 冠高比升（0.74 直立纵域）+ 冠心升（0.60）
 * + 横展角收窄上举（38–52°）+ 挂高段上移收窄（0.56–0.70 span 0.14）+ 领导枝偏强
 * （0.54——直立 excurrent 端；涌现树高读向偏高，探针回调记档）+ crownTopBias 转正
 * （0.06 顶密）+ upturn 链 ×1.3（直立相——L4/L5 仍微负保拱起语言）+ wander 收紧。
 * upturn 分级结构不动（同种语言——窄端个体而非柱冠）。
 */
const YEDOENSIS_SLOT1_PROFILE: BroadleafShapeProfile = {
  ...YEDOENSIS_SLOT0_PROFILE,
  crownWidthRatio: 0.41,
  crownCenterRatio: 0.6,
  crownHeightRatio: 0.74,
  crownTopBias: 0.06,
  scaffoldAngleMin: 38,
  scaffoldAngleMax: 52,
  scaffoldAttachMin: 0.56,
  scaffoldAttachSpan: 0.14,
  scaffoldRankLength: [1.1, 1.02, 0.96, 0.91, 0.87],
  scaffoldRankRadius: [1.02, 0.97, 0.93, 0.9, 0.88],
  leaderLengthRatio: 0.54,
  levels: [
    { radial: 8, segs: 9, wander: 0.06, upturn: 0.1 },
    { radial: 7, segs: 8, wander: 0.1, upturn: 0.07 },
    { radial: 6, segs: 5, wander: 0.15, upturn: 0.04 },
    { radial: 5, segs: 4, wander: 0.21, upturn: 0.0 },
    { radial: 4, segs: 3, wander: 0.27, upturn: -0.04 },
  ],
};

/**
 * slot-2 展开组合（009.3 语法复制）：**开张宽端**——Spec §3 Bean's "usually wider
 * than high" Verified + 照片双关 0.9–1.0 的宽端个体（冠幅比 0.8–1.2 上段）。
 * 组合：冠幅比（**回调终值 0.48**——初值 0.52 涌现 1.31 越上带，终测涌现 1.108/
 * 1.162 贴 1.2 上沿〔宽端设计位〕，回调记档见模块头）+ 冠高比降（0.58 扁伞端）+
 * 冠心降（0.50——冠最宽带下压）+ 横展角大（56–72° 开张
 * 端）+ 挂高段下移放宽（0.36 起 span 0.26——干短低位分枝的宽端）+ 首枝 rank 主导
 * 强（×1.28）+ crownTopBias 负（−0.12 顶部平展伞形）+ 领导枝回调至标准 0.46（初值
 * 0.40 压高致越上带——开张端压高改由冠高比/横展角/低挂高段差量轴承载，涌现树高
 * 读向仍偏矮 8.39）。
 */
const YEDOENSIS_SLOT2_PROFILE: BroadleafShapeProfile = {
  ...YEDOENSIS_SLOT0_PROFILE,
  crownWidthRatio: 0.48,
  crownCenterRatio: 0.5,
  crownHeightRatio: 0.58,
  crownTopBias: -0.12,
  scaffoldAngleMin: 56,
  scaffoldAngleMax: 72,
  scaffoldAttachMin: 0.36,
  scaffoldAttachSpan: 0.26,
  scaffoldRankLength: [1.28, 1.05, 0.95, 0.87, 0.81],
  scaffoldRankRadius: [1.06, 0.97, 0.91, 0.87, 0.84],
  leaderLengthRatio: 0.46,
};

/**
 * slot-3 偏冠组合（009.3 语法复制）：冠不对称——一侧枝展显著强于对侧（现实依据：
 * 散布互生骨架的方位强弱分化〔骨架排列 Unknown——散布口径使偏侧势差更自由〕+
 * Spec §6 冠幅比株间变幅——方向采信；幅度工程设定）。组合：asymmetry 升（0.52）
 * + scaffoldRankLength 首枝 ×1.72 / 弱势 ×0.70（一侧枝展压倒性——首枝质量占比
 * ≈0.32，配 4 弱枝近均分 → 质心稳定指向首枝方位；榉 ×1.50 / 悬 ×1.62 / 栾 ×1.78 /
 * 国槐 ×1.72 同构量级带）+ scaffoldRankRadius 同向（×1.10）+ 冠幅比 0.43 容纳域
 * + 角域贴标准微扩（50–66°）+ 挂高段贴标准。其余维度贴标准（偏冠 = 方位维差异）。
 */
const YEDOENSIS_SLOT3_PROFILE: BroadleafShapeProfile = {
  ...YEDOENSIS_SLOT0_PROFILE,
  crownWidthRatio: 0.43,
  crownCenterRatio: 0.54,
  asymmetry: 0.52,
  scaffoldAngleMin: 50,
  scaffoldAngleMax: 66,
  scaffoldAttachMin: 0.48,
  scaffoldAttachSpan: 0.2,
  scaffoldRankLength: [1.72, 1.02, 0.9, 0.82, 0.7],
  scaffoldRankRadius: [1.1, 0.96, 0.9, 0.86, 0.8],
  leaderLengthRatio: 0.46,
};

/**
 * slot-4 低冠组合（009.3 语法复制）：低分枝点开张个体——Spec §3 干短 + 首枝 1/4
 * 树高端的低冠读向（干短域下段端个体）。组合：挂高段下移放宽（attachMin 0.34 +
 * span 0.28——低位分枝 + 挂高段松散）+ 冠心降（0.50）+ crownTopBias 负（−0.10
 * 底密）+ 横展角大（52–68° 低枝开张）+ 姿态下压（levels upturn ×0.6——拱起弱化
 * 端、冠缘摊平；L4/L5 微负保外倾；分级单调性保持）+ 簇半径微升（0.20–0.29 低开张
 * 大簇）+ 领导枝弱化（0.42——低冠槽弱顶与低位分枝同向，探针回调记档）+ 冠幅比
 * 0.45（涌现带内校）。
 */
const YEDOENSIS_SLOT4_PROFILE: BroadleafShapeProfile = {
  ...YEDOENSIS_SLOT0_PROFILE,
  crownWidthRatio: 0.45,
  crownCenterRatio: 0.5,
  crownHeightRatio: 0.66,
  crownTopBias: -0.1,
  scaffoldAngleMin: 52,
  scaffoldAngleMax: 68,
  scaffoldAttachMin: 0.34,
  scaffoldAttachSpan: 0.28,
  scaffoldRankLength: [1.18, 1.03, 0.96, 0.9, 0.85],
  scaffoldRankRadius: [1.03, 0.96, 0.92, 0.89, 0.87],
  leaderLengthRatio: 0.42,
  clusterRadiusMinL5: 0.2,
  clusterRadiusSpanL5: 0.09,
  levels: [
    { radial: 8, segs: 9, wander: 0.09, upturn: 0.05 },
    { radial: 7, segs: 8, wander: 0.13, upturn: 0.03 },
    { radial: 6, segs: 5, wander: 0.2, upturn: 0.01 },
    { radial: 5, segs: 4, wander: 0.28, upturn: -0.03 },
    { radial: 4, segs: 3, wander: 0.36, upturn: -0.06 },
  ],
};

/**
 * slot-5 高冠组合（009.3 语法复制）：高分枝清干个体——首枝 1/3 树高高端读向（公园
 * 清干修剪语境的自然变体——干短域上段端个体）。组合：挂高段上移收窄（attachMin
 * 0.68 + span 0.10——高挂点 + 挂高段集中）+ 冠心升（0.62）+ crownTopBias 转正
 * （0.04 顶密）+ 领导枝偏强（0.50——高冠槽树高读向偏高与身份同向，探针回调记档）
 * + 横展角收（40–54°）+ 姿态上举（levels upturn ×1.35；L4 平伸 L5 微负——分级
 * 单调性保持）+ 冠高比降（0.60 高挂点纵域收窄）+ 冠幅比 0.43 + asymmetry 降（0.38）。
 */
const YEDOENSIS_SLOT5_PROFILE: BroadleafShapeProfile = {
  ...YEDOENSIS_SLOT0_PROFILE,
  crownWidthRatio: 0.43,
  crownCenterRatio: 0.62,
  crownHeightRatio: 0.6,
  asymmetry: 0.38,
  crownTopBias: 0.04,
  scaffoldAngleMin: 40,
  scaffoldAngleMax: 54,
  scaffoldAttachMin: 0.68,
  scaffoldAttachSpan: 0.1,
  scaffoldRankLength: [1.1, 1.03, 0.97, 0.92, 0.88],
  scaffoldRankRadius: [1.02, 0.97, 0.93, 0.91, 0.89],
  leaderLengthRatio: 0.5,
  levels: [
    { radial: 8, segs: 9, wander: 0.06, upturn: 0.11 },
    { radial: 7, segs: 8, wander: 0.1, upturn: 0.07 },
    { radial: 6, segs: 5, wander: 0.15, upturn: 0.04 },
    { radial: 5, segs: 4, wander: 0.21, upturn: 0.0 },
    { radial: 4, segs: 3, wander: 0.27, upturn: -0.03 },
  ],
};

/**
 * slot-6 疏松组合（009.3 语法复制）：通透疏端——叶幕密度先验带（sophora 宽冠档
 * 0.92–0.94 带起步，本槽下探族内疏端读向）的疏端个体。**default 卡读向记档**：花壳
 * 身份跨槽稳定（壳带地板键控——冠面花覆盖不随本槽显著收缩），疏密差异落冠缘参差
 * 加深 / 内衬透度 / foliage 叶幕疏相（花相疏端 = 冠缘缝隙读向个体——裸枝配比不变
 * 下簇间通透感增强）。组合：canopyDensity 0.80 + crownShellStart ↑（0.52 壳带更薄）
 * + crownCoreStart ↓（0.10）+ coreDensityFloor ↓（0.05）+ 空腔半径域 ↑（0.50–0.88）
 * + clusterMinSeparation ↑（0.56 疏簇更散）+ clusterShellBias ↓（0.38 散布更宽）
 * + 领导枝弱（0.42——多枝共构开张端）+ 冠幅比 0.45。
 */
const YEDOENSIS_SLOT6_PROFILE: BroadleafShapeProfile = {
  ...YEDOENSIS_SLOT0_PROFILE,
  crownWidthRatio: 0.45,
  canopyDensity: 0.8,
  crownShellStart: 0.52,
  crownCoreStart: 0.1,
  coreDensityFloor: 0.05,
  voidRadiusMin: 0.5,
  voidRadiusMax: 0.88,
  clusterMinSeparation: 0.56,
  clusterShellBias: 0.38,
  leaderLengthRatio: 0.42,
};

/**
 * slot-7 丰满组合（009.3 语法复制）：密团冠端——密度先验带密端（中龄生长季满冠
 * 个体；default 卡 = 花壳最密实读向——盛花繁茂相个体，冠缘参差最小；foliage =
 * 浓密叶幕端）。组合：canopyDensity 0.96（先例同款预算校准流程带：朴 0.93 / 樟
 * 0.94 / 榉 0.92 / 银杏 0.92 / 悬 0.92 / 栾 0.92 / 国槐 slot-7 0.96 定档——结构性
 * 上限 36982（模块头）保证带内）+ crownShellStart ↓（0.42 满密壳带更厚）+
 * crownCoreStart ↑（0.14）+ coreDensityFloor ↑（0.12 团冠感）+ 空腔半径域 ↓
 * （0.36–0.62）+ clusterMinSeparation ↓（0.46 簇更密）+ clusterShellBias ↑（0.50
 * 簇更实）+ 冠幅/冠高比 0.44 / 0.70（团冠体量）+ 领导枝 0.44（团冠顶密带内——
 * 探针回调记档）。
 */
const YEDOENSIS_SLOT7_PROFILE: BroadleafShapeProfile = {
  ...YEDOENSIS_SLOT0_PROFILE,
  crownWidthRatio: 0.44,
  crownHeightRatio: 0.7,
  canopyDensity: 0.96,
  crownShellStart: 0.42,
  crownCoreStart: 0.14,
  coreDensityFloor: 0.12,
  voidRadiusMin: 0.36,
  voidRadiusMax: 0.62,
  clusterMinSeparation: 0.46,
  clusterShellBias: 0.5,
  leaderLengthRatio: 0.44,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽语法复制——标准 / 挺拔 / 展开 / 偏冠 /
 * 低冠 / 高冠 / 疏松 / 丰满；方向名仅为标签，槽身份 = 多维取值整体组合；东京樱花沿
 * Spec §6 幅度轴展开：冠幅比 0.8–1.2 谱带两端（slot-1 窄端 / slot-2 开张宽端——
 * "usually wider than high" 域上段）/ 偏冠端（slot-3）/ 干短域两侧（slot-4/5——
 * 首枝 1/4–1/3 树高带两端）/ 疏密端（slot-6/7——密度先验带两端；default 卡花壳
 * 身份跨槽稳定（壳带地板），疏密落冠缘/内衬/叶相））。slot-1…7 以 slot-0 锚点为底
 * 的差量展开定义——**结构计数类字段（trunk/levels radial/segs、childPlan、簇位数、
 * 每簇卡候选 K、voidCount、scaffoldCount）与叶卡尺寸/长宽比域（叶身份）由展开继承
 * 逐位恒等**（皮面数恒等 20782 与 rng 消费次数恒等的结构性保证）；barkRelief 槽间
 * 恒等（spread 继承）；**花簇卡语言（YEDOENSIS_FLOWER_CLUSTER_CARD）与双卡人口表
 * （YEDOENSIS_CARD_POPULATIONS）槽外恒定（种级身份，不随槽展开）**——双卡 rng 消费
 * 恒等设计见模块头。morphSeed 路由见 assets/asset_tree_yedoensis.asset（Step 3a
 * 交付）。
 */
export const YEDOENSIS_SHAPE_PROFILES: BroadleafShapeProfile[] = [
  YEDOENSIS_SLOT0_PROFILE,
  YEDOENSIS_SLOT1_PROFILE,
  YEDOENSIS_SLOT2_PROFILE,
  YEDOENSIS_SLOT3_PROFILE,
  YEDOENSIS_SLOT4_PROFILE,
  YEDOENSIS_SLOT5_PROFILE,
  YEDOENSIS_SLOT6_PROFILE,
  YEDOENSIS_SLOT7_PROFILE,
];
