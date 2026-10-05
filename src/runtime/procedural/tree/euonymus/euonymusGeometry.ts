/**
 * runtime/procedural/tree/euonymus/euonymusGeometry —— 冬青卫矛（*Euonymus
 * japonicus* Thunb.〔FRPS 45(3):14 条目 15 正名冬青卫矛、苗木通名大叶黄杨——非
 * 黄杨科，口径钉死本种〕，卫矛科卫矛属常绿灌木，Spec @1.0 终审 2026-10-04）
 * CPU 几何生成器（T014.1 Step 3a，**灌木族首成员——多干丛生骨架身份轴首证**：
 * 库内 27 个既有成员全为单干乔木〔阔叶 21 + 针叶 5 + 花木计入 broadleaf〕，本文件
 * = 首个多干基盘丛发射骨架）。方法复制自桂花 T013.8 通路 ../osmanthus/
 * osmanthusGeometry〔**主参照——最近先例**：rng 恒等设计 / 档位派生 / 挂点 /
 * 账目法〕+ 东京樱花 ../yedoensis/yedoensisGeometry〔**双卡几何分源先例**——
 * build 消费 preset 分源（natural ∥ clipped 包络）+ 骨架不读 preset〕；骨架按
 * 014.1 Step 1 裁定 3 改写为**多干基盘丛发射场**（阔叶契约 crownCenterRatio 系
 * 单干椭球密度场参考系不适配——强塞即违「家族契约默认零触碰」）；簇内方位 =
 * decussate 对生对（对生叶序科征——fraxinus/ligustrum/osmanthus 跨科同表达
 * 先例链第四例：Oleaceae → Celastraceae，FOC 属级「Leaves opposite」[3]）。
 *
 * 职责：morphRng（mulberry32 流，消费顺序即契约——同 seed 逐位同结果）驱动的
 *      **多干丛生骨架**（7 干自 basalOriginRadius 基盘圆域发射 → 干先直立后外拱
 *      〔stemLean 域 + stemCurve——erect at first [4] 读向〕→ 枝级 L1–L4 分层递归
 *      〔首过渡 ts 0.18 近地面分枝——branchDensityFloor 身份轴的挂点侧〕→ 簇位
 *      504（末两级 L3/L4 ×3）→ 叶卡组 K12 = 6 对生对），产出树皮/卡两层非索引
 *      几何；层间 mergeGeometries(useGroups=true) 恰 2 组（D15 免组膨胀：皮 0 /
 *      卡 1）。形态参数类型 = 灌木家族契约草案 ../shrub/shrubShapeProfile
 *      （**第一真实消费者**，D37.2），数值与槽组合见 ./euonymusShapeProfile
 *      （Step 2 交付——**该文件只读：参数面缺陷回传主代理裁决，Step 3a 纪律**）。
 *
 * ── 双形包络 rng 消费恒等（profile 模块头设计①②③的几何实现，模块级承诺——
 *    yedoensis 双卡同法复制 + 包络切换表 schema 封闭的结构性保证）──
 *   ① 骨架/干/枝/簇位生成**不读 preset**——default（自然圆丛）与 clipped（修剪
 *      几何球）两包络逐位同流（同 seed 同多干骨架：皮组 position 逐位相等——
 *      测试锁；**皮面跨包络恒等 3710**——bark 不读 preset 的结构性保证）；
 *   ② 每簇位卡候选 K = clusterLeavesL3/L4 = 12（结构计数类：槽间恒等**且包络间
 *      恒等**——K 不进 EUONYMUS_ENVELOPE_PRESETS = 恒等的结构性保证），每候选
 *      固定消费 8 次（簇内位形 φ 1 + 球面抖动 2 + 壳偏置 r̂ 1 + 滚转 1 + 宽度
 *      抽样 1 + 长宽比抽样 1 + 卡随机 1）+ 通透 roll 每候选 1 次（存活过滤段
 *      无条件消费）——消费次数与 preset / 包络 / 档位无关；
 *   ③ preset 差异全部落在「消费后映射」——**包络参考系切换**（零新增 rng）：
 *      - default = **natural 丛发射椭球密度场**：q 归一径向深度（壳芯梯度
 *        envelopeShellStart/CoreStart/CoreFloor）× 冠顶偏置 × canopyDensity ×
 *        cardKeepRatio + **branchDensityFloor 近地面密生地板**（丛域下段 hn <
 *        0.35 的存活阈值向 1 抬升——灌木身份轴：自地面起密生 vs 乔木冠基占位带）；
 *      - clipped = **几何球面约束**（EUONYMUS_ENVELOPE_PRESETS.clipped.
 *        shearedSurface 三参数）：球心 C = (0, topY×shearCenterRatio, 0) / 球径
 *        Rs = topY×shearRadiusRatio——存活 = 球面带判定（内膛〔r < Rs×(1−带厚)〕
 *        剔除——修剪球内膛净空；带内保活；外溢 (Rs, Rs×(1+fuzz)] 概率衰减），
 *        贴面 = 簇位投影到球面（newR = Rs×(1 + shearFuzz×(2h−1))——posHash 微参差
 *        零 rng；**下半球微参差向内拉** newR ∈ (Rs×(1−fuzz), Rs]——修复轮衍生修复：
 *        防球底卡越地致全树贴地平移悬空，带不变量保持），朝向 = 卡长方向改写为
 *        球面外向 + 上举（下半球附加贴地上举——底部枝叶上贴读向；side 确定性重建
 *        零 rng）；
 *      ⇒ 同槽 default/clipped 两包络 rng 消费次数逐位恒等（测试锁）；跨槽/跨
 *      seed 随保留簇数浮动（通透 roll 计数 = 候选数——家族机制）。
 *
 * ── 多干丛生骨架（灌木身份轴首证——vs 乔木单干 leader 链的三处正交，见
 *    shrubShapeProfile 模块头）──
 *    基盘丛发射：7 干自 basalOriginRadius×树高 基盘圆域发射（方位均分 +
 *    clumpAsymmetry 抖动 + rank 长度/起径势差——stemRank* 发射方位序）→ 干倾角
 *    stemLeanMin..+Span 自垂直（erect at first [4]：直立-斜出混合——工程定档
 *    6–22°）→ 干外拱 stemCurve（沿 t 增强的外向 + 微下垂确定性漂移——零 rng，
 *    yedoensis SCAFFOLD_ARCH 同法）→ 首过渡干→L1 ts 0.18 **近地面分枝**（vs
 *    乔木挂高段语义——P1 基部 5–10% 裸干照片弱读对齐：通道保护带承载裸带读向）
 *    → 逐级 2 叉（侧枝对生相位 π + 枝端延伸枝）至 L4 末级 → 末两级挂簇。
 *    无领导枝 / 无骨架枝位 / 无挂高段（多干即骨架——014.1 Step 1 裁定 3）。
 *
 * ── uv 契约（本资产冻结接口①——**3a 修复轮冻结改写 2026-10-05**：主代理像素 +
 *    CDP 根因裁定，叶卡 u 从「逐卡相位」改**族内叶卡契约 = 卡内横向 0–1 空间坐标**
 *    〔osmanthus OSM_LEAF_SDF「u 横 0–1 空间坐标」同契约——旧「u = 逐卡相位」实为
 *    族内花卡契约，叶卡误用致材质横向重建退化 → ~99% 卡片元被 alpha 丢弃的灾难级
 *    缺陷根因〕；与 3b euonymusMaterials 对账——违反即红）──
 *    - **叶卡域 v ∈ [0.0, 6.0)**：卡根（叶基）0.0 → 卡尖（叶尖）5.95（<6 守卫）
 *      ——本资产零花卡（花 Insignificant 不建模〔5〕），族内花簇域 [0,6) 让渡给
 *      叶卡独占（叶 SDF 的 5.95 宽纵向相位域——倒卵-椭圆钝圆先端 + 上半部钝齿
 *      载波 + 叶柄 ~1cm 基部的绘制余量，3b 消费）；
 *    - **皮域 v ∈ [6.0, 7.0)**：基干/枝管 uv = 环向 u = θ/2π × **逐管归一弧长
 *      v = 6.0 + (s/sTotal)×0.97**（每管 6.0 起 6.97 止——全网格 v 域身份标记
 *      单调可分：v < 6 ⇔ 卡 / 6 ≤ v < 7 ⇔ 皮；深度材质可纯 v 域路由实心守卫，
 *      皮材质按归一弧长做枝龄梯度〔twigColor ↔ oldStemColor——stemMaterial 组〕
 *      与环向纹带）；底盖 v = 6.485 带中位；
 *    - **叶卡 u = 卡内横向空间坐标 [0,1]**（卡局部系沿卡宽方向：r0 左缘 0 /
 *      中线 0.5 / r1 右缘 1，卡内根边与尖边同映射——**osmanthus 叶卡同契约**，
 *      材质叶 SDF 的横向包络 |u−0.5| 直接消费，零横向重建）；**逐卡相位/变奏
 *      宿主 = aLeafRand**（逐卡 ∈ [0,1) 同卡 6 顶点同值——材质相位/色相变奏通道；
 *      rng 消费与候选流不变——同一 rand 值的宿主迁移，双包络恒等语义保持）。
 *
 * ── 卡宽长比接口（与 3b 对账记档——派遣简报冻结句「卡 0.85 宽长比同源派生」的
 *    裁定读向）──：本资产零花卡 ⇒ 族内花卡冻结比 0.85 在卡组无直接消费者；叶卡
 *    长宽比 = profile 叶身份域 **[1.5, 2.2]（长/宽——Step 2 锁定 + ShapeSlots
 *    测试锁，真叶 3–5×2–3cm 配对推断带 [1] 的工程映射）**——材质叶 SDF 按此域
 *    设计（宽/长 ∈ [0.4545, 0.6667]）；Low 壳卡宽轴比 = **1/域中值 ≈ 0.56 同源
 *    派生**（aspect 域单源——壳卡与烘焙卡比例同源，档间剪影语义一致）。0.85 若
 *    3b 另有消费位（如缘齿载波子域）以合并对账为准——几何侧无 0.85 硬编码。
 *
 * ── 材质接线（与 3b 并行交付的冻结命名——派遣简报：createEuonymus* 系，按
 *    yedoensis 先例三工厂形态预留；3b 落地名不同则合并对账校正入口 import）──
 *    深度材质 SDF alpha 与表面材质共享同一 GLSL 字符串（shadow-visual-sop §1.4）
 *    ——**深度材质不随 preset 分叉**（同 GLSL 源：v 域双分支〔v<6 叶卡 SDF /
 *    v≥6 皮实心守卫〕恒在，Runtime 跨卡共享一份——冻结接口）；几何侧提供材质
 *    所需 attribute：**vTreePos = position（风前树位——叶团噪声/丛内自遮蔽消费
 *    面；3b varying 同名同值接线，几何侧零额外属性）**；vCardNrm 已随修复轮横向
 *    域回归卡内坐标（uv.u = 横 0–1 空间坐标）由 3b 删除——横向重建链不复存在；
 *    aLeafRand/aBend 契约字段沿用（aSeed 实例相位归 Runtime/D20.4 几何零提供）：
 *    - aLeafRand：Float32 itemSize 1，逐卡 ∈ [0,1) 同卡 6 顶点同值（组 1 全卡
 *      真实值；皮组恒 0）——**修复轮起 = 逐卡相位/变奏的唯一宿主**（uv.u 让渡给
 *      横向空间坐标后，材质相位通道全量消费本属性）；
 *    - aBend：卡内根→尖非降（根 0.12·hw / 尖 0.52+0.44·hw，hw = 冠内高度权重）
 *      ——**叶卡入卡组两档快颤的顶点契约实值**（快颤/常档分档在 3b 材质侧消费，
 *      顶点值同公式同常数——档间/包络间一致面）；皮组恒 0。
 *
 * ── 拓扑预算（profile 模块头算术摘要——euonymusShapeSlots 测试锁）──
 *   基干 = 7 干 → 枝级展开 [7, 14, 28, 56, 112]（childPlan 2/2/2/2 叉——首过渡
 *   干→L1 近地面分枝位 + 逐级）；
 *   簇位 = L3 56×3 + L4 112×3 = **504**（末两级挂簇——每枝 3 位）；
 *   卡候选 = 504 × K(=12) = **6048**（双包络共用）；
 *   皮面 = 基盖 7×6 + 基干管 7×6×4×2 + L1 14×5×3×2 + L2 28×4×3×2 + L3 56×4×2×2
 *          + L4 112×3×2×2 = **3710**（槽间/包络间恒等——拓扑结构性保证）；
 *   High 总面结构性上限 = 皮 3710 + 卡候选 6048×2 = **15806 ≤ 灌木候选带 20000**
 *   （100% 存活最坏情形——双包络共享同一结构性保证，不依赖实测；实测带见
 *   ../assets/asset_shrub_euonymus.asset 模块头预算锁定账目）。
 *
 * LOD 三档（家族方法复制：level 为 Runtime 可选参数——不参与 shapeSlot/
 *   morphSeed/sourceKey 形态身份计算；档位缓存维度归 ProceduralSourceCache）：
 *   三档共用**同一条 rng 消费流**与同一套骨架/簇位/卡候选决策路径，Mid/Low 只在
 *   「发射」阶段降密度/降段数——被省略发射的站点/卡候选照常决策（档间路径逐位
 *   同源）：
 *   - High：全发射（缺省档；皮 3710）；卡组全量烘焙（双包络各自映射）；
 *   - Mid：径向段保持 6/5/4/4/3 + 轴向站点隔 1 抽 1（站点全算·游走 rng 全消费——
 *     发射管为同一曲线的弦近似）+ L4 末梢管不发射（末梢径亚厘米级，Mid 观距亚
 *     像素；簇位/卡决策照常派生）+ **卡掩码 j % 2 < 1（12 选 6 = 50%——族内乔木
 *     Mid 子集语义回归**：首版「不掩码」系稀疏态〔存活 1122〕被 Mid 带下限 2500
 *     倒逼的产物，密度修复轮〔2026-10-05〕存活上修 ~3 倍后作废**）**+ 皮
 *     1386（基盖 42 + 基干 168 + L1 280 + L2 448 + L3 448）；
 *   - Low：基干 + L1 极简管（径向 6/5、隔 1 抽 1；递归照常走完消费 rng）+ 冠 =
 *     High 簇位表驱动的壳层卡（**隔 2 簇抽取**——504 位量级的灌木预算适配，
 *     juniperus/bungeana stride 先例同法；每入选簇 2 张交叉竖卡，半幅 = 簇半径 +
 *     0.08m 余量〔小卡尺度：叶卡半长 0.03–0.066 + 簇内常态伸出〕）；宽轴比 =
 *     1/aspect 域中值 0.56（同源派生）；v 域随卡语言走（叶域 [0, 5.95]——档间
 *     颜色语义与 High 卡组同卡同域；**clipped 包络的壳卡簇心先投影到几何球面**
 *     ——贴面语义跨档延续，零 rng）+ 皮 490（基盖 42 + 基干 168 + L1 280）；
 *   预算：High ≤ 20000 / Mid 2500–5000 / Low 800–1600（T014 立项候选带——
 *   lod-spec §5.3 候选带流程；实测锁定账目回写 asset 模块头，§5.2 灌木行回写
 *   归任务收口）。
 * 实测快照（**2026-10-05 3a 修复轮复测**——uv 契约改写 + 密度修复后全表重测，
 *   规范种子 morphSeedOf；预算账目详情见 ../assets/asset_shrub_euonymus.asset
 *   模块头）：**slot-0 树高锚**：涌现 1.130（default）/ 1.189（clipped——密度上修
 *   后顶带卡覆盖球顶 + 卡长外伸，贴面球压低读向让位覆盖读向；+2.7%/+8.1% vs 锚
 *   1.1 ±10% 宽带；3b 材质树高锚对账归锚同步轮）；8 槽 × 双包络 High w/h 全带
 *   **0.76–1.21**（slot-3 偏丛 0.76 / slot-2 宽扁 1.21 = 谱带两端设计位——圆丘
 *   工程带 [0.85, 1.15] 两端越带记档归主代理〔profile 杠杆 = slot-3
 *   stemRankLength / slot-2 envelopeWidthRatio〕；slot-0 1.027/1.042）；High 总面
 *   7304–10760 / Mid 3188–4906 / Low 1166–1434（全槽双包络落灌木候选带
 *   20000/2500–5000/800–1600）；皮面恒等 3710（High）/ 1386（Mid）/ 490（Low）；
 *   rng 消费 slot-0 三档 × 双包络六组合恒等 **56554**（= 基础 51250 + 候选 5304
 *   ——修复轮随保留簇数更新；快照锁）；簇位账 slot-0 保留 442 + 剔除 62 = 簇位
 *   504（簇级抑制修复后保留率 87.7%——L3 168 全保 / L4 274/336，剔除 = 真共位；
 *   卡存活 3330 = 位点 55.1% / 候选 62.8%，vs 修复前 1122 = 18.6%——丛面 8m 透窗
 *   三成因〔簇抑制 0.30 / 通道 0.10 / keep 0.72〕插桩定位后收口）；通透账
 *   channelRejects 1339〔基干通道收窄带——channelRadius 0.055〕/ densityRejects
 *   default 635 · clipped 920（含内膛净空 bandInteriorCut 854——修剪球内膛剔卡
 *   读数，随候选基数上修）；q 分桶保留率 [0.03, 0.37, 0.86, 0.89, 0.89]——外壳
 *   满密 0.89 / 内核近零的壳芯梯度读向。
 * 确定性纪律（家族纪律原样沿用）：簇生成与卡候选的 rng 消费均为无条件固定次数
 *   （每簇 2 次 + 每候选 8 次——对生方位公式/包络切换/球面贴面改写为零 rng 确定性
 *   函数），被簇级距离抑制丢弃的簇位足额消费后丢弃；通透 roll 每候选无条件 1 次
 *   ——任何条件跳过都禁止（档间同理：Mid/Low 的发射省略不省略消费；**双包络同
 *   理：preset 只改消费后映射，不改消费次数**）。**探针闭包教训（011.3 ③）**：
 *   rng 消费计数必须用包裹 rng 闭包实测，不得事后重建流复算——消费次数以测试
 *   锁定快照为准。
 * 边界：零外部模型（D13）；每次调用全部数据现算（无模块级缓存对象，D17 所有权随
 *      调用移交）；原点 = 底部中心（整体 Y 平移使 minY 精确 = 0）；不修改
 *      euonymusShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪律；涌现值
 *      偏差归 3c/Step 4 视觉校准轮回传主代理）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  EUONYMUS_ENVELOPE_PRESETS,
  EUONYMUS_SLOT0_PROFILE,
  type EuonymusEnvelopePresetId,
} from './euonymusShapeProfile';
import type { ShrubShapeProfile } from '../shrub/shrubShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';

/** 卡候选描述子：烘焙前先收集（候选 → 通透过滤 → 双包络映射 → 两段式烘焙，冠内
 *  高度权重需存活卡 Y 域）。尺寸/朝向 rng 无条件消费后存 **u 值**（不落域）——
 *  包络差异全部落在烘焙阶段的消费后映射（双包络 rng 恒等设计③：同一 u 值域改写） */
interface CardCandidate {
  center: THREE.Vector3;
  /** 叶卡长方向（根→尖；decussate 对生对簇内方位语言——Celastraceae 对生科征；
   *  clipped 包络在烘焙阶段确定性改写为球面外向——零 rng） */
  leafDir: THREE.Vector3;
  /** 叶卡宽方向（滚转随机；clipped 包络烘焙阶段确定性重建） */
  leafSide: THREE.Vector3;
  /** 宽度抽样 u ∈ [0,1)（消费后映射：leafWidth 域——两包络共用同域） */
  widthU: number;
  /** 长宽比抽样 u ∈ [0,1)（leafAspect 域消费——两包络共用同域） */
  aspectU: number;
  /** 逐卡相位/变奏（**aLeafRand 宿主**——修复轮冻结：uv.u 让渡给卡内横向 0–1
   *  空间坐标后，相位通道全量消费本值；卡内 6 顶点同值） */
  rand: number;
  /** 簇内归一化半径（shellBias 归一——结构证据账目；**对内共享节位值**：对次卡
   *  无条件消费后丢弃复用对首卡落值——同节对生语义，osmanthus 冻结接口④消费-
   *  丢弃变体同法） */
  rhat: number;
  /** 所属簇（存活后归账 clusterLeaves） */
  clusterIndex: number;
  /** 簇内候选序：Mid 发射掩码 j % 2 < 1 的选择位——候选生成/通透过滤/rng 消费
   *  对全候选照常，掩码只在烘焙阶段生效（Mid 存活卡 ⊂ High 逐位同位）；**j 奇偶
   *  同时定对生对位（偶 = 对首 / 奇 = 对次）** */
  emitOrdinal: number;
}

/** 叶簇记录（BroadleafClusterRecord 共享契约的灌木消费——canopy 远景代理收割面；
 *  簇位表不读 preset：双包络同骨架同簇位） */
interface ClusterRecord {
  level: number;
  attach: THREE.Vector3;
  center: THREE.Vector3;
  radius: number;
  dir: THREE.Vector3;
}

/** 枝干发射槽：非索引三角形流（pos/normal/uv 三数组同步追加） */
interface BarkSink {
  pos: number[];
  nrm: number[];
  uv: number[];
}

/** 枝干通道线段（点到线段距离 < r 即硬抑制——通透规则①：基干近地裸带读向） */
interface ChannelSeg {
  ax: number;
  ay: number;
  az: number;
  bx: number;
  by: number;
  bz: number;
  r2: number; // 半径平方（判定预热）
}

/** 干记录（多干骨架账目——Structure 测试的基盘起源/干数带/倾角带断言面） */
interface StemRecord {
  originX: number;
  originZ: number;
  /** 自垂直倾角（度——stemLean 域抽样值） */
  leanDeg: number;
  /** 干长（米，rank × 抖动后） */
  length: number;
  /** 干基半径（米） */
  baseRadius: number;
  /** 干顶 Y（世界坐标 = 贴地平移前） */
  topY: number;
}

/** 构建上下文：发射槽 + 簇表 + 候选表 + 通道表 + 逐级统计（全树共享，逐枝累加） */
interface BuildCtx {
  bark: BarkSink;
  clusters: ClusterRecord[];
  clustersCulled: number;
  candidates: CardCandidate[];
  channels: ChannelSeg[];
  stems: StemRecord[];
  levelBranches: number[]; // [基干, L1..L4] = [7,14,28,56,112]
  levelRadiusSum: number[]; // 各级起径和（均值 = sum / branches——主次分级证据）
  l1AttachYs: number[]; // L1 挂点 Y（近地面分枝断言面——首过渡 ts 0.18 的涌现读数）
  maxY: number;
}

/** 生成结果：合并几何（恰 2 组）+ 面数/结构账目（测试与预算锁定消费） */
export interface EuonymusGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    barkTriangles: number;
    /** 叶卡账目（组 1——v∈[0,6) 叶域；2 tri/卡；Low 壳卡归账同口径） */
    leafCards: number;
    leafTriangles: number;
    /** 消费包络回显（账目口径——几何路由值：default/aurea/albo → 'default' 包络） */
    preset: EuonymusEnvelopePresetId;
    /** 包络消费账目：type = 生效包络；sphere* = clipped 球参数（natural 零占位）；
     *  projectedCards = clipped 贴面改写卡数（= 烘焙卡数——投影无条件作用于全部
     *  烘焙卡；natural 恒 0）；bandInteriorCut = clipped 内膛剔卡读数（natural 0） */
    envelope: {
      type: 'natural' | 'clipped';
      sphereCenterY: number;
      sphereRadius: number;
      projectedCards: number;
      bandInteriorCut: number;
    };
    /** 通透账目：候选数与规则剔卡数（natural：密度场〔含地板〕；clipped：球面带
     *  ——口径 = 概率/带判定剔卡合计） */
    cardCandidates: number;
    channelRejects: number;
    gradientRejects: number;
    /** 多干骨架账目：干记录（基盘起源/倾角/干长/干径）+ 逐级枝数与平均起径
     *  （[基干, L1..L4] = [7,14,28,56,112]）+ L1 挂点 Y（近地面分枝断言面） */
    stems: StemRecord[];
    levelBranches: number[];
    levelMeanStartRadius: number[];
    l1AttachYs: number[];
    /** 冠参考系（密度场判定基准，米；世界坐标 = 贴地平移前） */
    crownCenterY: number;
    crownRadius: number;
    crownHalfHeight: number;
    /** 冠内归一化径向深度 q 五分桶（0–0.2 … 0.8+）：候选数与存活数——外密内疏
     *  的结构化证据（natural 口径；clipped 桶按同 qOf 归账——骨架参考系不变） */
    qCandidates: number[];
    qSurvived: number[];
    /** 通道线段表（诊断/测试口径：ax..bz + 半径 r；世界坐标 = 贴地平移前） */
    channels: { ax: number; ay: number; az: number; bx: number; by: number; bz: number; r: number }[];
    /** 叶簇账目（BroadleafClusterStatsRecord 兼容扁平形态——canopy 收割面） */
    clusters: {
      level: number;
      attachX: number;
      attachY: number;
      attachZ: number;
      cx: number;
      cy: number;
      cz: number;
      radius: number;
      dirX: number;
      dirY: number;
      dirZ: number;
    }[];
    clustersCulled: number;
    /** 逐簇烘焙卡数（索引对齐 clusters）与 min/mean/max */
    clusterLeaves: number[];
    clusterLeafMin: number;
    clusterLeafMean: number;
    clusterLeafMax: number;
    /** 逐烘焙卡簇内归一化半径（对齐烘焙卡序；对内共享节位值；Low 壳卡 = 壳面恒 1.0） */
    cardRhat: number[];
  };
}

/** 世界向上基向量（只读复用） */
const UP = new THREE.Vector3(0, 1, 0);

/** rng → [0,1) 均匀；对称抖动 ±span */
function jitter(rng: () => number, span: number): number {
  return (rng() - 0.5) * 2 * span;
}

/** rng → 单位球面随机方向（两次 rng 消费：z 平均分布 + 方位角均匀） */
function randUnit(rng: () => number): THREE.Vector3 {
  const z = rng() * 2 - 1;
  const az = rng() * Math.PI * 2;
  const r = Math.sqrt(Math.max(0, 1 - z * z));
  return new THREE.Vector3(r * Math.cos(az), z, r * Math.sin(az));
}

/** 点到线段距离平方（通道判定；p 在 [a,b] 参数域外取端点距离） */
function distToSegmentSq(
  px: number,
  py: number,
  pz: number,
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
): number {
  const abx = bx - ax;
  const aby = by - ay;
  const abz = bz - az;
  const apx = px - ax;
  const apy = py - ay;
  const apz = pz - az;
  const lenSq = abx * abx + aby * aby + abz * abz;
  const t = lenSq > 1e-12 ? Math.max(0, Math.min(1, (apx * abx + apy * aby + apz * abz) / lenSq)) : 0;
  const dx = apx - abx * t;
  const dy = apy - aby * t;
  const dz = apz - abz * t;
  return dx * dx + dy * dy + dz * dz;
}

/** x → [0,1)（确定性散列分量） */
function fract01(x: number): number {
  return x - Math.floor(x);
}

/** 位置确定性散列（salt 分通道——球面微参差/朝向抖动/壳卡身份共用，零 rng） */
function posHash(px: number, py: number, pz: number, salt: number): number {
  return fract01(Math.sin(px * 12.9898 + py * 78.233 + pz * 37.719 + salt * 53.71) * 43758.5453);
}

// ── 冬青卫矛骨架姿态常量（结构常数：槽间恒等——连续形态方法常量，非槽差异维度）──

/** 叶卡取向常量（革质对生叶平展层叠语言——ligustrum/osmanthus 同值直承）：
 *  平展上举 0.11 + 前倾 0.24 + 弱抖动 0.15 */
const ALT_FORWARD_TILT = 0.24;
const ALT_WOBBLE = 0.15;
const PLANE_LIFT = 0.11;

/** decussate 对生对步进角（π/2 = 90°——对生叶序的交互对生标准式；φ_j = ⌊j/2⌋×90°
 *  + (j mod 2)×180°——对内两卡正对（180°）、相邻对交互 90°；**方位公式零 rng**
 *  （jitter 每候选恰 1 次不变——对生结构是身份信号，抖动只提供自然不齐）；K=12
 *  = 6 对生对（FOC 属级「Leaves opposite」[3]——fraxinus/ligustrum/osmanthus
 *  跨科同表达先例链第四例） */
const DECUSSATE_PAIR_STEP = Math.PI / 2;
/** 对生对方位抖动 ±0.20 rad（≈±11.5°——对生科征可读优先的小档抖动；ligustrum/
 *  osmanthus 同值直承） */
const DECUSSATE_JITTER = 0.2;

/** 簇内壳偏置（家族方法常量——shrub 契约无此字段位，几何侧方法常数：r̂ =
 *  mix(1−bias, 1, rng^γ) 的宽域平摊；对内共享节位——对首落值对次复用） */
const CLUSTER_SHELL_BIAS = 0.44;
const CLUSTER_SHELL_GAMMA = 0.9;

/** 干外拱漂移强度（stemCurve 的几何消费系数：外向分量 ×t×0.55 / 下垂 ×t×0.18——
 *  erect at first [4] 后段外拱 + Mounding [5] 丘状的确定性零 rng 漂移；与 levels
 *  .arch 枝级外拱两段共构灌木丛拱语言〔shrub 契约正交决策记档〕） */
const STEM_ARCH_OUT = 0.55;
const STEM_ARCH_DROOP = 0.18;
/** 枝级外拱漂移强度（levels[].arch 的几何消费系数：外向 ×t×0.55 / 下垂 ×t×0.30
 *  ——末级外拱下垂偏置的枝级侧） */
const LEVEL_ARCH_OUT = 0.55;
const LEVEL_ARCH_DROOP = 0.3;

/** 干长上升补偿（倾角 + 外拱下垂的垂直效率与枝链叠加的对锚补偿——涌现树高对
 *  heightDomain 中值的几何侧校准常数；探针实测定档：slot-0 涌现 ≈1.1m 对锚） */
const STEM_RISE_BOOST = 0.66;

/** 干基半径域（比例——×树高：1.1m 档 ≈ 10.5–16.5mm Ø 基径，2.2m 档 ≈ 21–33mm；
 *  DBH Unknown——工程设定，低矮多干灌木细干读向；rank 起径乘子另乘） */
const STEM_BASE_R_MIN = 0.0095;
const STEM_BASE_R_SPAN = 0.0055;
/** 干顶径锥度（基径 → 顶径比例）+ 根部轻度张拉（家族常量） */
const STEM_TOP_TAPER = 0.45;
const STEM_BASE_FLARE = 0.15;

/** 子级长度衰减链（L1→L4 相对父级比例——密生小枝的快衰减：1.1m 级灌木枝长远短
 *  于干〔枝链叠加的干顶延伸链是涌现树高的第二贡献项，首档 0.30 压制〕；工程
 *  设定——细枝快衰减是丛生密实读向的结构成因之一） */
const LEVEL_LENGTH_RATIO = [0.24, 0.5, 0.55, 0.6] as const;
/** 子级长度抖动 ±6%（family 0.94+rng×0.12 同带宽） */
const LEVEL_LENGTH_JITTER = 0.06;
/** 子级起径比例（相对挂点父径——主次分级：粗干细枝）+ 末径锥度 */
const LEVEL_RADIUS_RATIO = [0.58, 0.62, 0.62, 0.62] as const;
const LEVEL_END_TAPER = 0.5;
/** 延伸枝上举偏置（干/枝顶延续方向的上扬分量——灌木低值档：干顶延伸链以拱外
 *  为主〔erect at first 后段外拱〕，上举 0.08 仅补偿游走下垂；vs 乔木 0.18） */
const TIP_EXTEND_LIFT = 0.08;
/** 侧枝方向上举混合域（对生侧枝自簇平面向上展开的分量域——family 同式） */
const CHILD_UP_MIN = 0.2;
const CHILD_UP_SPAN = 0.35;

/** 近地面密生地板的作用带（归一树高——branchDensityFloor 在 hn < 此值的丛域下段
 *  生效；P1 基部裸带与裙幅满贴的带边界工程定档） */
const DENSITY_FLOOR_BAND = 0.35;

/** 基干通道半径沿保护段的段末收窄比（基带全幅 → 段末此值×channelRadius——裸带
 *  读向集中干基、裙幅段释放的通道消费几何位） */
const CHANNEL_TAPER_END = 0.35;

/** clipped 球面带厚度（存活带内缘 = Rs×(1−此值)——修剪球壳层读向：内膛净空 +
 *  表面带保活；工程设定——与 shearedSurface 三参数〔preset 维〕正交的几何消费位） */
const SHEAR_BAND_THICKNESS = 0.42;

/** 球面微参差判定盐（posHash 分通道——贴面半径抖动/朝向抖动/壳卡身份错开） */
const SHEAR_RADIUS_SALT = 11.3;
const SHEAR_TILT_SALT = 13.9;

// ── 卡语言常量（冻结接口的几何实现位——数值真相源 = euonymusShapeProfile 导出）──

/** 叶域 uv 常量（v 域分配冻结：叶卡域 v ∈ [0.0, 6.0)）：卡根（叶基）0.0 → 卡尖
 *  （叶尖）5.95（<6 守卫——与皮域 v ≥ 6.0 严格隔离）；**u = 卡内横向空间坐标
 *  [0,1]**（r0 左缘 0 / r1 右缘 1——osmanthus 叶卡同契约，修复轮冻结改写；逐卡
 *  相位宿主 = aLeafRand） */
const LEAF_UV_V_BASE = 0.0;
const LEAF_UV_V_TIP = 5.95;
/** 皮域 uv 常量（v 域分配冻结：皮域 v ∈ [6.0, 7.0)）：逐管归一弧长 6.0 → 6.97
 *  （<7 守卫；底盖 = 带中位 6.485）——全网格 v 域身份标记单调可分（v<6 ⇔ 卡） */
const BARK_UV_V_BASE = 6.0;
const BARK_UV_V_TIP = 6.97;
const BARK_UV_V_CAP = 6.485;

// ── LOD 三档发射计划（家族方法复制——档位只改「发射」，不改骨架决策/rng 消费序）──

/** LOD 发射档：三档共用同一条 rng 流与同一套骨架/簇位/卡候选决策，差异全在发射密度 */
interface LodEmissionPlan {
  /** 逐管径向段 [基干, L1..L4]（High = profile 原值；Mid/Low 为降段阶梯——细枝三边管） */
  radial: number[];
  /** 逐管轴向发射站点抽取步长（1 = 全发射；>1 = 每隔 step 站发射一站 + 恒保末站） */
  stationStep: number[];
  /** 基干与 L1..L4 逐级是否发射管（false = 只递归不发射——子枝/簇位/卡候选/rng 照常派生） */
  emitTube: boolean[];
  /** 簇内卡发射掩码（每簇 K=12 候选中，仅 j % cardEmitEvery < cardEmitKeep 者进
   *  烘焙；Mid 掩码 j%2<1〔12 选 6 = 50%〕——密度修复轮回归族内乔木 Mid 子集
   *  语义；候选生成/通透过滤/rng 消费对全候选照常，掩码只在烘焙阶段生效） */
  cardEmitEvery: number;
  cardEmitKeep: number;
  /** Low 壳卡模式：不烘焙簇内卡（候选/过滤照常），隔 stride 簇发射交叉壳卡
   *  （504 位量级的灌木预算适配——juniperus/bungeana stride 先例同法） */
  shellCards: boolean;
  /** Low 壳卡簇抽取步长（隔 2 簇取 1——约 150–200 入选簇 × 2 卡 × 2 tri ≈ 1.2–1.6K 面，落 Low 带 800–1600） */
  shellStride: number;
}

/**
 * 档位 → 发射计划（预算记账 = 8 槽 × 3 档 × 双包络实测口径，正式预算带锁定见
 * ../assets/asset_shrub_euonymus.asset 模块头）：
 * - High 皮 3710（拓扑恒等不动：基盖 42 + 基干 336 + L1 420 + L2 672 + L3 896 +
 *   L4 1344）；Mid 皮 1386 = 基盖 42 + 基干 168 + L1 280 + L2 448 + L3 448，L4
 *   不发射（径向原段 + 站点隔 1 抽 1）；Low 皮 490 = 基盖 42 + 基干 168 + L1 280。
 * - Mid 卡 = High 存活卡 × 掩码率（j % 2 < 1——12 选 6 = 50%；密度修复轮回归族
 *   内乔木 Mid 子集语义：稀疏态「不掩码」是 Mid 带下限倒逼产物，随存活上修作废）。
 * - Low 卡 = 隔 2 簇抽取的入选簇 × 2 壳卡 × 2 三角（簇内卡省略——Low 观距簇粒度
 *   团块读向）。
 */
function lodPlanFor(profile: ShrubShapeProfile, level: ProceduralLevel): LodEmissionPlan {
  if (level === 'high') {
    // 缺省档全发射：profile 原值直读 + 步长 1（thinStations 原数组透传）——皮面数
    // 3710 / rng 消费快照（euonymusLod 测试锁）延续
    return {
      radial: [profile.stems.radial, ...profile.levels.map((l) => l.radial)],
      stationStep: [1, 1, 1, 1, 1],
      emitTube: [true, true, true, true, true],
      cardEmitEvery: 1,
      cardEmitKeep: 1,
      shellCards: false,
      shellStride: 1,
    };
  }
  if (level === 'mid') {
    // 径向 6/5/4/4/3 → 6/5/4/4/3 原段 + 隔 1 抽 1（曲线弦近似）+ L4 末梢不发射
    // （亚厘米径亚像素）；**卡掩码 j % 2 < 1（12 选 6 = 50%——族内乔木 Mid 子集
    // 语义回归）**：首版「Mid 卡不掩码」系稀疏态（存活 1122）被 Mid 带下限 2500
    // 倒逼的产物——密度修复轮（2026-10-05）存活上修 ~3 倍后 Mid 不掩码即撞带上限
    // 5000（1386 皮 + 全存活 ~3330×2 ≈ 8000），回归族标准掩码；通透过滤对全候选
    // 照常执行 → Mid 存活卡 ⊂ High 逐位同位（掩码只在烘焙阶段生效）
    return {
      radial: [6, 5, 4, 4, 3],
      stationStep: [2, 2, 2, 2, 2],
      emitTube: [true, true, true, true, false],
      cardEmitEvery: 2,
      cardEmitKeep: 1,
      shellCards: false,
      shellStride: 1,
    };
  }
  // Low：基干 + L1 极简管（径向 6/5——近距剪影圆度档 + Low 带下限的面数适配）；
  // L2–L4 不发射（递归照常走完消费 rng/派生簇位与卡候选）；冠层转隔 2 簇壳卡模式
  return {
    radial: [6, 5, 4, 4, 3],
    stationStep: [2, 2, 2, 2, 2],
    emitTube: [true, true, false, false, false],
    cardEmitEvery: 1,
    cardEmitKeep: 1,
    shellCards: true,
    shellStride: 2,
  };
}

/** 轴向站点抽取（step ≤ 1 原数组透传——High 逐位不变；step > 1 每 step 站取一 + 恒保末站） */
function thinStations<T>(list: T[], step: number): T[] {
  if (step <= 1) return list;
  const out: T[] = [];
  for (let i = 0; i < list.length; i += step) out.push(list[i]!);
  const last = list[list.length - 1]!;
  if (out[out.length - 1] !== last) out.push(last);
  return out;
}

/** Low 壳卡半幅余量（米）：High 卡自簇心的常态伸出 ≈ r̂×簇半径 + 半卡长（叶卡半长
 *  0.030–0.066——小卡档）——取 0.08 使壳卡吞并簇半径 + 常态伸出域，极值叶尖仍由
 *  High 决定冠包络（Low 不涨出） */
const LOW_SHELL_MARGIN = 0.08;
/** Low 每入选簇壳卡数（交叉双竖卡：任意水平方位至少一卡正面可读——确定性几何，非 billboard） */
const LOW_SHELL_CARDS_PER_CLUSTER = 2;
/** Low 壳卡宽轴比 = 1/aspect 域中值（同源派生——冻结接口对账记档：aspect 域
 *  [1.5, 2.2] 单源，壳卡与烘焙卡比例同源，档间剪影语义一致） */
const LOW_SHELL_RATIO = 1 / ((1.5 + 2.2) / 2);

/** Low 壳卡逐卡身份（aLeafRand 契约值 ∈ [0,1)）：簇心 sin 散列 + 第二卡派生错相（零 rng
 *  ——簇位表跨档同源，壳卡身份随簇确定；同簇双卡色相微错开避免同色块读向） */
function shellCardRandOf(cx: number, cy: number, cz: number, derive: number): number {
  const base = fract01(Math.sin(cx * 12.9898 + cy * 78.233 + cz * 37.719) * 43758.5453);
  return derive === 0 ? base : fract01(base * 7.31 + 0.37);
}

/**
 * 锥度管发射（平行传输标架——**无树皮微起伏**：皮语言不立号〔014.1 Step 1 裁定
 * ——多干灌木叶幕密生皮面近距可见度低 + 干皮谱系 Unknown，小枝绿微棱归 3b 细节〕）
 * ：沿站点序列逐段发射外向绕制四边形（三角形 (a0,b1,b0)/(a0,a1,b1)——右手系
 * (N,B,T) 下外向）；uv = 环向 θ/2π × **逐管归一弧长 v ∈ [6.0, 6.97]**（皮域冻结
 * 接口①——每管归一：枝龄梯度/环向纹带的材质消费面）。
 */
function emitTube(
  sink: BarkSink,
  points: THREE.Vector3[],
  radii: number[],
  radial: number,
): void {
  const stations = points.length;
  const tangents: THREE.Vector3[] = [];
  for (let i = 0; i < stations; i++) {
    const prev = points[Math.max(0, i - 1)]!;
    const next = points[Math.min(stations - 1, i + 1)]!;
    tangents.push(next.clone().sub(prev).normalize());
  }
  // 平行传输法向：首站取与世界 up 最不共线基，后续投影去切向分量
  const normals: THREE.Vector3[] = [];
  const t0 = tangents[0]!;
  let seed = Math.abs(t0.y) < 0.9 ? UP : new THREE.Vector3(1, 0, 0);
  normals.push(seed.clone().sub(t0.clone().multiplyScalar(t0.dot(seed))).normalize());
  for (let i = 1; i < stations; i++) {
    const t = tangents[i]!;
    const n = normals[i - 1]!.clone().sub(t.clone().multiplyScalar(t.dot(normals[i - 1]!)));
    if (n.lengthSq() < 1e-8) n.copy(seed).sub(t.clone().multiplyScalar(t.dot(seed)));
    normals.push(n.normalize());
  }
  const arcs: number[] = [0];
  for (let i = 1; i < stations; i++) arcs.push(arcs[i - 1]! + points[i]!.distanceTo(points[i - 1]!));
  const totalArc = Math.max(1e-6, arcs[stations - 1]!);
  const vOf = (i: number): number => BARK_UV_V_BASE + (arcs[i]! / totalArc) * (BARK_UV_V_TIP - BARK_UV_V_BASE);

  for (let i = 0; i < stations - 1; i++) {
    const tA = tangents[i]!;
    const nA = normals[i]!;
    const bA = tA.clone().cross(nA); // B = T×N（(N,B,T) 右手系）
    const tB = tangents[i + 1]!;
    const nB = normals[i + 1]!;
    const bB = tB.clone().cross(nB);
    const pA = points[i]!;
    const pB = points[i + 1]!;
    const rA = radii[i]!;
    const rB = radii[i + 1]!;
    const vA = vOf(i);
    const vB = vOf(i + 1);
    for (let j = 0; j < radial; j++) {
      const u0 = j / radial;
      const u1 = (j + 1) / radial;
      /** 单顶点发射（θ 分数 u → 环向基展开；法线 = 环向外向 e(θ)） */
      const emit = (p: THREE.Vector3, n: THREE.Vector3, b: THREE.Vector3, r: number, u: number, v: number): void => {
        const theta = u * Math.PI * 2;
        const ct = Math.cos(theta);
        const st = Math.sin(theta);
        sink.pos.push(p.x + (n.x * ct + b.x * st) * r, p.y + (n.y * ct + b.y * st) * r, p.z + (n.z * ct + b.z * st) * r);
        sink.nrm.push(n.x * ct + b.x * st, n.y * ct + b.y * st, n.z * ct + b.z * st);
        sink.uv.push(u, v);
      };
      // 顶点流：a0 a1 b1 | a0 b1 b0（外向绕制——wrap 位 j1 取 j=0 的 θ=2π ≡ 0）
      emit(pA, nA, bA, rA, u0, vA);
      emit(pA, nA, bA, rA, u1, vA);
      emit(pB, nB, bB, rB, u1, vB);
      emit(pA, nA, bA, rA, u0, vA);
      emit(pB, nB, bB, rB, u1, vB);
      emit(pB, nB, bB, rB, u0, vB);
    }
  }
}

/** 基干底盖（per 干）：封住从上方斜看进空心干身的可见洞；扇面 (c, V_j, V_{j+1})，
 *  法线 −Y（贴地朝下——近地视角不可见，封洞功能位）；v = 皮域带中位。 */
function emitBaseCapTri(sink: BarkSink, center: THREE.Vector3, radius: number, radial: number): void {
  const tangent = new THREE.Vector3(0, 1, 0);
  const seed = Math.abs(tangent.y) < 0.9 ? UP : new THREE.Vector3(1, 0, 0);
  const n = seed.clone().sub(tangent.clone().multiplyScalar(tangent.dot(seed))).normalize();
  const b = tangent.clone().cross(n);
  for (let j = 0; j < radial; j++) {
    const th0 = (j / radial) * Math.PI * 2;
    const th1 = ((j + 1) / radial) * Math.PI * 2;
    const v0 = center.clone().addScaledVector(n, radius * Math.cos(th0)).addScaledVector(b, radius * Math.sin(th0));
    const v1 = center.clone().addScaledVector(n, radius * Math.cos(th1)).addScaledVector(b, radius * Math.sin(th1));
    for (const [vtx, u, vv] of [
      [center, 0.5, BARK_UV_V_CAP],
      [v1, 0.5 + 0.5 * Math.cos(th1), BARK_UV_V_CAP],
      [v0, 0.5 + 0.5 * Math.cos(th0), BARK_UV_V_CAP],
    ] as const) {
      sink.pos.push(vtx.x, vtx.y, vtx.z);
      sink.nrm.push(-tangent.x, -tangent.y, -tangent.z);
      sink.uv.push(u, vv);
    }
  }
}

// ── 卡发射（组 1——叶卡 v∈[0,5.95]；u = 卡内横向 0–1 空间坐标；无新顶点属性——
//    冻结接口修复轮口径）──

/**
 * 单卡发射（6 顶点 2 tri 四边形；根边 → 尖边）。uv 契约（冻结接口①修复轮）：
 * **u = 卡内横向空间坐标 [0,1]**（r0 左缘 0 / r1 右缘 1、根边与尖边同映射——
 * osmanthus 叶卡同契约，材质 SDF 横向包络 |u−0.5| 直接消费零重建）、v = 沿卡长轴
 * 根 → 尖（叶域 [0.0, 5.95]）。aLeafRand = cardRand（**逐卡相位/变奏唯一宿主**）；
 * aBend 根→尖非降（根 0.12·hw / 尖 0.52+0.44·hw——**叶卡入卡组两档快颤的顶点
 * 契约实值**，分档在 3b 材质侧消费，包络间/档间一致面）。
 */
function emitCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  rand: number[],
  bend: number[],
  r0: THREE.Vector3,
  r1: THREE.Vector3,
  t0: THREE.Vector3,
  t1: THREE.Vector3,
  normal: THREE.Vector3,
  cardRand: number,
  vBase: number,
  vTip: number,
  hw: number,
): void {
  const bendRoot = 0.12 * hw; // 根边（节位端语义）≈ 0
  const bendTip = 0.52 + 0.44 * hw; // 尖边大；丛顶卡 > 丛底卡（家族公式）
  const verts: [THREE.Vector3, number, number, number][] = [
    [r0, 0, vBase, bendRoot],
    [r1, 1, vBase, bendRoot],
    [t1, 1, vTip, bendTip],
    [r0, 0, vBase, bendRoot],
    [t1, 1, vTip, bendTip],
    [t0, 0, vTip, bendTip],
  ];
  for (const [v, u, vv, bb] of verts) {
    pos.push(v.x, v.y, v.z);
    nrm.push(normal.x, normal.y, normal.z);
    uv.push(u, vv);
    rand.push(cardRand);
    bend.push(bb);
  }
}

/**
 * Low 壳卡发射：簇心交叉竖卡——宽轴 w（水平单位向量）× 宽半幅 = ratio × 半幅（卡
 * 语言比例同源派生 0.56）、高轴 UP × 半幅；六顶点卡 / **uv u = 卡内横向空间坐标
 * [0,1]**（r0 左缘 0 / r1 右缘 1——与 High 烘焙卡同契约，档间 SDF 横向包络同消费）/
 * v 域 = 叶域 [0.0, 5.95]（档间颜色语义与 High 卡组同卡同域）/ aLeafRand = 壳卡
 * 簇心散列身份（逐卡相位宿主）/ aBend 契约与 High 卡同构（同公式同常数）；卡面
 * 法线 = w × UP（水平——竖卡双面读向）。
 */
function emitShellCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  rand: number[],
  bend: number[],
  center: THREE.Vector3,
  w: THREE.Vector3,
  half: number,
  ratio: number,
  cardRand: number,
  hw: number,
): void {
  const halfW = half * ratio; // 卡语言比例延续（宽轴）
  const r0 = center.clone().addScaledVector(w, -halfW);
  const r1 = center.clone().addScaledVector(w, halfW);
  const t0 = r0.clone().addScaledVector(UP, half);
  const t1 = r1.clone().addScaledVector(UP, half);
  const n = w.clone().cross(UP).normalize();
  emitCard(pos, nrm, uv, rand, bend, r0, r1, t0, t1, n, cardRand, LEAF_UV_V_BASE, LEAF_UV_V_TIP, hw);
}

/** 通道线段构造（半径平方预热） */
function segOf(a: THREE.Vector3, b: THREE.Vector3, radius: number): ChannelSeg {
  return { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z, r2: radius * radius };
}

/**
 * 分枝递归：level 0–3（L1–L4）；路径 = 起点方向 + 每步游走 + **末级外拱下垂偏置**
 * （levels[].arch 沿 t 增强——丛冠拱垂收缘的姿态，与干级 stemCurve 两段共构灌木
 * 丛拱语言）；起径 = 挂点父径 × LEVEL_RADIUS_RATIO[level]、末径 = 起径 ×
 * LEVEL_END_TAPER；子枝挂点内埋父径内（起点回退 2.5×子径，杜绝接缝黑洞）；末两级
 * （L3/L4）挂簇：簇空间 + K=12 候选 = 6 decussate 对生对〔对内共享节位 r̂——对首
 * 卡落值、对次卡无条件消费后丢弃复用〕；通透过滤在收冠后统一执行，内层稀疏由密度
 * 场/球面带接管。
 * LOD：站点序列全分辨率计算（游走 rng 全消费——档间逐位同源），管发射按 lod 计划
 * 抽稀（径向降段 + 站点隔 1 抽 1 + 未发射级跳过 emitTube）；簇决策/簇内候选生成
 * 与档位、preset 均无关（发射省略不省略消费）。
 */
function growBranch(
  ctx: BuildCtx,
  rng: () => number,
  profile: ShrubShapeProfile,
  lod: LodEmissionPlan,
  level: number,
  start: THREE.Vector3,
  dirIn: THREE.Vector3,
  length: number,
  startR: number,
  phase: number,
): void {
  const spec = profile.levels[level]!;
  const endR = Math.max(startR * LEVEL_END_TAPER, 0.0025);
  const pts: THREE.Vector3[] = [];
  const radii: number[] = [];
  let d = dirIn.clone().normalize();
  // 末级外拱外向基向（枝基水平径向——近铅垂枝的确定性回退）
  const outDir = new THREE.Vector3(dirIn.x, 0, dirIn.z);
  if (outDir.lengthSq() < 1e-6) outDir.set(1, 0, 0);
  outDir.normalize();
  // 子枝起点内埋（回退进父枝体内；末级细枝回退量加大遮梢孔）
  const p0 = start.clone().addScaledVector(d, -(startR * 2.5 + 0.008));
  let p = p0;
  for (let i = 0; i <= spec.segs; i++) {
    const t = i / spec.segs;
    pts.push(p.clone());
    radii.push(startR + (endR - startR) * t); // 线性锥度（连续到子级）
    if (i < spec.segs) {
      d.add(randUnit(rng).multiplyScalar(spec.wander)).normalize();
      // 末级外拱下垂：漂移随 t 增强（erect at first 后段外拱 [4] + Mounding 收缘 [5]
      // ——确定性零 rng）
      d.addScaledVector(outDir, spec.arch * t * LEVEL_ARCH_OUT).addScaledVector(UP, -spec.arch * t * LEVEL_ARCH_DROOP);
      p = p.clone().addScaledVector(d, length / spec.segs);
    }
  }
  // 管发射按档位计划：未发射级（Mid L4 / Low L2–L4）只递归不发射——站点/簇位/卡候选/rng 照常
  if (lod.emitTube[1 + level]!) {
    emitTube(ctx.bark, thinStations(pts, lod.stationStep[1 + level]!), thinStations(radii, lod.stationStep[1 + level]!), lod.radial[1 + level]!);
  }
  ctx.levelBranches[1 + level]!++;
  ctx.levelRadiusSum[1 + level]! += startR;
  ctx.maxY = Math.max(ctx.maxY, pts[pts.length - 1]!.y);

  const radiusAt = (t: number): number => {
    const idx = t * spec.segs;
    const i = Math.min(spec.segs - 1, Math.floor(idx));
    return THREE.MathUtils.lerp(radii[i]!, radii[i + 1]!, idx - i);
  };
  const pointAt = (t: number): THREE.Vector3 => {
    const idx = t * spec.segs;
    const i = Math.min(spec.segs - 1, Math.floor(idx));
    return pts[i]!.clone().lerp(pts[i + 1]!, idx - i);
  };

  // ── 末两级簇位（L3 次级 / L4 末级——「末两级挂簇」家族语义的灌木实例）──
  const clusterCount = level === 2 ? profile.clustersL3 : level === 3 ? profile.clustersL4 : 0;
  if (clusterCount > 0) {
    const isL4 = level === 3;
    const inner = isL4 ? profile.clusterInnerStartL4 : profile.clusterInnerStartL3;
    const candidatesPerCluster = isL4 ? profile.clusterLeavesL4 : profile.clusterLeavesL3;
    for (let i = clusterCount - 1; i >= 0; i--) {
      // 簇沿枝 t：末位簇 = 枝端（t=1），其余自 inner 起均匀散布（+抖动）；生成序枝端
      // 簇优先（倒序）——簇级抑制先保证枝端簇位，沿途簇让位
      const spread = clusterCount === 1 ? 0.6 : i / (clusterCount - 1);
      const t = THREE.MathUtils.clamp(inner + spread * (1 - inner) + jitter(rng, 0.05), 0, 1);
      const attach = pointAt(t);
      // 簇方向承接挂点局部切向（簇-枝梢生长关系）
      const tangent = pointAt(Math.min(1, t + 0.15)).sub(pointAt(Math.max(0, t - 0.15))).normalize();
      // 簇半径：profile 域抽样 × 次级乘子 × 挂簇枝长比例上限 cap（rng 先消费再 cap——
      // 消费次数恒定；簇尺度随枝条活力 + 同枝簇间间隙保证）
      const radius = Math.min(
        (profile.clusterRadiusMin + rng() * profile.clusterRadiusSpan) * (isL4 ? 1 : profile.clusterRadiusScaleL3),
        length * profile.clusterRadiusLengthCap,
      );
      // 簇中心 = 挂点位（叶柄 ~1cm 三源 [1][2][4] → 簇紧凑近贴枝——vs 阔叶
      // clusterForwardOffset 前移位，灌木契约无此字段：贴枝语义）
      const center = attach.clone();
      // 簇级显式剔除：与已保留簇中心距 < clusterMinSeparation×(ri+rj) 的簇位丢弃（跨枝
      // 拓扑共位——后生成者让位）；簇位与候选 rng 仍无条件消费（确定性纪律）
      let kept = true;
      for (const k of ctx.clusters) {
        if (center.distanceTo(k.center) < profile.clusterMinSeparation * (radius + k.radius)) {
          kept = false;
          break;
        }
      }
      const clusterIndex = ctx.clusters.length;
      if (kept) {
        ctx.clusters.push({ level, attach: attach.clone(), center: center.clone(), radius, dir: tangent.clone() });
      } else {
        ctx.clustersCulled++;
      }
      // 簇平面基（⊥ 簇方向 = 挂点枝切向——对生叶对平展摊开的簇平面，族默认）
      let u1 = tangent.clone().cross(UP);
      if (u1.lengthSq() < 1e-4) u1 = new THREE.Vector3(1, 0, 0); // 近铅垂切向的确定性回退
      u1.normalize();
      const u2 = tangent.clone().cross(u1).normalize();
      /** 对内共享簇内径向位（同节对生语义——对首卡（j 偶）消费 rng 落值、对次卡
       *  （j 奇）**无条件消费后丢弃复用对首值**：每候选恰 8 次不随 j 奇偶变，对生
       *  共享语义不变——osmanthus 冻结接口④消费-丢弃变体直接复制） */
      let pairRhat = 1;
      for (let j = 0; j < candidatesPerCluster; j++) {
        // decussate 对生对方位：φ_j = ⌊j/2⌋×90° + (j mod 2)×180° + 微抖动——对内两卡
        // 正对（相差 180° = 对生成对）、相邻对交互 90°（「Leaves opposite」[3] 科征
        // 的几何落地——fraxinus/ligustrum/osmanthus 跨科第四例）；jitter 每候选恰
        // 1 次（方位公式分支不消费——rng 恒等不破）1 次
        const phi =
          Math.floor(j / 2) * DECUSSATE_PAIR_STEP + (j % 2) * Math.PI + jitter(rng, DECUSSATE_JITTER);
        const wobble = randUnit(rng); // 2 次（对生自然不齐的弱球面抖动）
        // 外壳偏置（对内共享）：r̂ = mix(1−shellBias, 1, rng^γ)——对首卡消费落值、对次卡
        // 无条件消费后丢弃复用 1 次
        const rhatDraw =
          1 - CLUSTER_SHELL_BIAS + CLUSTER_SHELL_BIAS * Math.pow(rng(), CLUSTER_SHELL_GAMMA);
        if (j % 2 === 0) pairRhat = rhatDraw;
        const rhat = pairRhat;
        // 对生偏移方向：簇平面辐射正对 + 沿枝向前倾（FORWARD_TILT——革质对生叶略前倾）
        // + 弱抖动
        const offsetDir = u1
          .clone()
          .multiplyScalar(Math.cos(phi))
          .add(u2.clone().multiplyScalar(Math.sin(phi)))
          .add(tangent.clone().multiplyScalar(ALT_FORWARD_TILT))
          .add(wobble.clone().multiplyScalar(ALT_WOBBLE))
          .normalize();
        const cardCenter = center.clone().addScaledVector(offsetDir, rhat * radius);
        // 卡尖方向：辐射外向 + 平展上举（革质对生叶平展层叠——PLANE_LIFT）
        const cardDir = offsetDir.clone().add(UP.clone().multiplyScalar(PLANE_LIFT)).normalize();
        let side = cardDir.clone().cross(UP);
        if (side.lengthSq() < 1e-4) side = new THREE.Vector3(1, 0, 0);
        side.normalize();
        const roll = rng() * Math.PI; // 卡面滚转（取向随机——打散规则感）1 次
        side.applyAxisAngle(cardDir, roll).normalize();
        // 卡根朝内：cardDir 与簇内偏移方向反向时 dir/side 同取负（卡面不变、根尖互换、
        // 法线不变），叶尖恒指簇外——「叶自节位向外生长」读向（根边 v = 叶域基端
        // = aBend 低端 = 叶基）
        if (cardDir.dot(offsetDir) < 0) {
          cardDir.negate();
          side.negate();
        }
        // 尺寸抽样无条件消费（含被剔除簇位——消费次数与 kept 分支无关）；**存 u 值不
        // 落域**——两包络共用同域（双包络 rng 恒等设计③：包络不改尺寸域）
        const widthU = rng(); // 1 次
        const aspectU = rng(); // 1 次
        const rand = rng(); // 1 次（aLeafRand 逐卡相位——修复轮起相位唯一宿主）
        if (kept) {
          ctx.candidates.push({
            center: cardCenter,
            leafDir: cardDir,
            leafSide: side,
            widthU,
            aspectU,
            rand,
            rhat,
            clusterIndex,
            emitOrdinal: j, // 簇内候选序（Mid 掩码位 + 对生对位奇偶）
          });
        }
      }
    }
  }

  // 子级递归（L4 末级无子）
  if (level < profile.levels.length - 1) {
    const plan = profile.childPlan[level]!;
    for (let i = 0; i < plan.ts.length; i++) {
      const t = Math.min(1, plan.ts[i]! + jitter(rng, 0.05));
      const attach = pointAt(t);
      const attachR = radiusAt(t);
      const isTip = plan.ts[i] === 1.0;
      // 挂点父向（局部切向——侧枝混合用）
      const tTan = pointAt(Math.min(1, t + 0.15)).sub(pointAt(Math.max(0, t - 0.15))).normalize();
      let childDir: THREE.Vector3;
      let childPhase = phase;
      if (isTip) {
        // 延伸枝：延续父向 + 轻微上扬与游走
        childDir = tTan.clone().add(UP.clone().multiplyScalar(TIP_EXTEND_LIFT)).add(randUnit(rng).multiplyScalar(0.25)).normalize();
      } else {
        // 侧枝：方位按父相位角 π 步进展开（对生二列步进——phaseStep = π〔profile〕；
        // 二级枝对一级枝张角 Unknown〔全源零句〕，家族方法常量承载）
        childPhase = phase + i * plan.phaseStep + jitter(rng, 0.35);
        const h = new THREE.Vector3(Math.cos(childPhase), 0, Math.sin(childPhase));
        childDir = h
          .multiplyScalar(0.8)
          .add(UP.clone().multiplyScalar(CHILD_UP_MIN + rng() * CHILD_UP_SPAN))
          .add(tTan.clone().multiplyScalar(0.25))
          .normalize();
      }
      const lenRatio = LEVEL_LENGTH_RATIO[level]! + jitter(rng, LEVEL_LENGTH_JITTER);
      growBranch(
        ctx,
        rng,
        profile,
        lod,
        level + 1,
        attach,
        childDir,
        length * lenRatio,
        attachR * LEVEL_RADIUS_RATIO[level]!,
        childPhase,
      );
    }
  }
}

/**
 * 主生成入口：rng（morphRng）+ shapeProfile + level + preset → 合并几何 + 账目。
 * 拓扑：**多干基盘丛发射**（7 干自基盘圆域发射 → 直立-斜出混合倾角 + 外拱曲率 →
 * 近地面首分枝 ts 0.18 → 逐级 2 叉至 L4）→ 末两级簇位（504 位）→ K12 对生对候选
 * → **双形包络消费后映射**（natural 椭球密度场 + 近地面密生地板 ∥ clipped 几何球
 * 面约束〔簇位投影 + sheared 表面带〕）。profile 缺省 = slot-0 标准组合（锚点回落
 * ——单测直调便捷路径，资产路径显式传槽 profile）。level 缺省 = 'high'（三档同流
 * 派生——档位只改发射密度，不改骨架决策/rng 消费序，见 lodPlanFor）。preset 缺省
 * = 'default'（自然圆丛态——**preset 只进消费后映射，rng 消费次数与 preset 无关**，
 * 模块头设计①②③）。
 */
export function buildEuonymusGeometry(
  rng: () => number,
  profile: ShrubShapeProfile = EUONYMUS_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: EuonymusEnvelopePresetId = 'default',
): EuonymusGeometryResult {
  const lod = lodPlanFor(profile, level);
  const envelopeSwitch = EUONYMUS_ENVELOPE_PRESETS[preset];
  const ctx: BuildCtx = {
    bark: { pos: [], nrm: [], uv: [] },
    clusters: [],
    clustersCulled: 0,
    candidates: [],
    channels: [],
    stems: [],
    levelBranches: [0, 0, 0, 0, 0],
    levelRadiusSum: [0, 0, 0, 0, 0],
    l1AttachYs: [],
    maxY: 0,
  };
  const bark = ctx.bark;

  // ── 全株形态参数（shapeProfile 域 + rng 连续抖动——皮结构计数固定）──
  const totalHeight = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!; // 形态参数域树高（逐槽体量轴——slot-0 域中值 1.1 对锚；**同源风动树高锚**：3b 材质摆幅归一直读本域涌现值）
  const crownRadius = (totalHeight * profile.envelopeWidthRatio * 0.5) * (0.94 + rng() * 0.12); // 丛包络半径 = 冠幅比驱动（含 ±6% 抖动）——预期涌现 w/h ⊂ 圆丘近等带
  const phase0 = rng() * Math.PI * 2; // 基盘方位基相（干群均分基）——1 次消费

  // ── 多干基盘丛发射（7 干——basalStemCount；基盘圆域 basalOriginRadius×树高；
  //    方位均分 + clumpAsymmetry 抖动 + rank 长度/起径势差〔发射方位序〕；干先直立
  //    后外拱〔stemLean 域 + stemCurve——erect at first [4] 读向〕）──
  const stemCount = profile.basalStemCount;
  for (let i = 0; i < stemCount; i++) {
    const rank = Math.min(i, profile.stemRankLength.length - 1);
    const az = phase0 + (i / stemCount) * Math.PI * 2 + jitter(rng, profile.clumpAsymmetry * 0.88); // 方位抖动（丛形规整度载体）
    const originR = profile.basalOriginRadius * totalHeight * (0.15 + 0.85 * rng()); // 基盘圆域内发射半径（丛基收聚读向——近心密集）
    const origin = new THREE.Vector3(Math.cos(az) * originR, 0, Math.sin(az) * originR);
    const leanDeg = profile.stemLeanMin + rng() * profile.stemLeanSpan; // 自垂直倾角域（直立-斜出混合）
    const lean = THREE.MathUtils.degToRad(leanDeg);
    const stemLen =
      totalHeight * profile.stemRankLength[rank]! * (0.94 + rng() * 0.12) * STEM_RISE_BOOST; // rank 长度势差（方位序——偏丛槽压倒性势差承载）
    const baseR = totalHeight * (STEM_BASE_R_MIN + rng() * STEM_BASE_R_SPAN) * profile.stemRankRadius[rank]!;
    // 干方向：az 水平分量 × sin(lean) + 铅垂 cos(lean)——erect at first 的倾角侧
    const dirH = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
    let d = dirH.clone().multiplyScalar(Math.sin(lean)).add(UP.clone().multiplyScalar(Math.cos(lean))).normalize();
    const outDir = dirH.clone(); // 干外拱外向基向（自基盘外指——逐干常量）
    const stemPts: THREE.Vector3[] = [];
    const stemRadii: number[] = [];
    const topR = baseR * STEM_TOP_TAPER;
    let p = origin.clone();
    for (let s = 0; s <= profile.stems.segs; s++) {
      const t = s / profile.stems.segs;
      stemPts.push(p.clone());
      const taper = baseR + (topR - baseR) * t;
      const flare = 1 + STEM_BASE_FLARE * Math.exp(-t * 7); // 根部轻度张拉
      stemRadii.push(Math.max(taper * flare, 0.002));
      if (s < profile.stems.segs) {
        d.add(randUnit(rng).multiplyScalar(profile.stems.wander)).normalize();
        // 干外拱：漂移随 t 增强（先直立后外拱成丛——Mounding 丘状 [5]；确定性零 rng）
        d.addScaledVector(outDir, profile.stemCurve * t * STEM_ARCH_OUT).addScaledVector(UP, -profile.stemCurve * t * STEM_ARCH_DROOP);
        p = p.clone().addScaledVector(d, stemLen / profile.stems.segs);
      }
    }
    emitTube(
      ctx.bark,
      thinStations(stemPts, lod.stationStep[0]!),
      thinStations(stemRadii, lod.stationStep[0]!),
      lod.radial[0]!,
    );
    emitBaseCapTri(ctx.bark, stemPts[0]!, stemRadii[0]!, lod.radial[0]!);
    ctx.levelBranches[0]!++;
    ctx.levelRadiusSum[0]! += baseR;
    ctx.maxY = Math.max(ctx.maxY, stemPts[stemPts.length - 1]!.y);
    ctx.stems.push({
      originX: origin.x,
      originZ: origin.z,
      leanDeg,
      length: stemLen,
      baseRadius: baseR,
      topY: stemPts[stemPts.length - 1]!.y,
    });

    /** 干半径插值（挂点处子枝起径连续源） */
    const stemRadiusAt = (t: number): number => {
      const idx = t * profile.stems.segs;
      const s = Math.min(profile.stems.segs - 1, Math.floor(idx));
      return THREE.MathUtils.lerp(stemRadii[s]!, stemRadii[s + 1]!, idx - s);
    };
    const stemPointAt = (t: number): THREE.Vector3 => {
      const idx = t * profile.stems.segs;
      const s = Math.min(profile.stems.segs - 1, Math.floor(idx));
      return stemPts[s]!.clone().lerp(stemPts[s + 1]!, idx - s);
    };

    // ── 首过渡干→L1（childPlan[0]：ts 0.18 近地面分枝位 + 1.0 延伸延续枝——
    //    灌木身份轴的工程位：干自低位分枝，vs 乔木挂高段语义）──
    const plan = profile.childPlan[0]!;
    for (let c = 0; c < plan.ts.length; c++) {
      const t = Math.min(1, plan.ts[c]! + jitter(rng, 0.05));
      const attach = stemPointAt(t);
      const attachR = stemRadiusAt(t);
      const isTip = plan.ts[c] === 1.0;
      const tTan = stemPointAt(Math.min(1, t + 0.15)).sub(stemPointAt(Math.max(0, t - 0.15))).normalize();
      let childDir: THREE.Vector3;
      let childPhase = az;
      if (isTip) {
        // 延伸枝：延续干向 + 轻微上扬与游走（干顶续长——多干即骨架无领导位）
        childDir = tTan.clone().add(UP.clone().multiplyScalar(TIP_EXTEND_LIFT)).add(randUnit(rng).multiplyScalar(0.25)).normalize();
      } else {
        // 近地面侧枝：π 对生二列步进 + 上举混合（丛内填充）；记账挂点（近地面分枝
        // 断言面——只记侧枝位〔ts < 1〕，干顶延伸枝挂点在干顶属延伸语义非分枝位）
        ctx.l1AttachYs.push(attach.y);
        childPhase = az + c * plan.phaseStep + jitter(rng, 0.35);
        const h = new THREE.Vector3(Math.cos(childPhase), 0, Math.sin(childPhase));
        childDir = h
          .multiplyScalar(0.8)
          .add(UP.clone().multiplyScalar(CHILD_UP_MIN + rng() * CHILD_UP_SPAN))
          .add(tTan.clone().multiplyScalar(0.25))
          .normalize();
      }
      const lenRatio = LEVEL_LENGTH_RATIO[0]! + jitter(rng, LEVEL_LENGTH_JITTER);
      growBranch(
        ctx,
        rng,
        profile,
        lod,
        0,
        attach,
        childDir,
        stemLen * lenRatio,
        attachR * LEVEL_RADIUS_RATIO[0]!,
        childPhase,
      );
    }

    // 枝干通道：基干基段保护带（初方向直线近似——基干近地裸带读向：通道半径
    // channelRadius × 保护段 channelLengthRatio×干长；多干即通道，无独立骨架枝通道位）。
    // **半径沿段收窄**（基带全幅 → 段末 0.35×：裸带读向集中在干基，裙幅段释放——
    // 常宽通道在 1.1m 级小体量上吞掉近半候选的校准记档，家族常宽语义的灌木缩档消费）
    const protectDir = d.clone().normalize();
    const protectLen = stemLen * profile.channelLengthRatio;
    const midProtect = origin.clone().addScaledVector(protectDir, protectLen * 0.5);
    const endProtect = origin.clone().addScaledVector(protectDir, protectLen);
    ctx.channels.push(segOf(origin, midProtect, profile.channelRadius));
    ctx.channels.push(segOf(midProtect, endProtect, profile.channelRadius * CHANNEL_TAPER_END));
  }

  // ── 冠参考系（密度场判定基准——骨架涌现，不读 preset）：丛心/半高/包络半径 ──
  const topY = ctx.maxY;
  const crownCenterY = topY * profile.clumpCenterHeight;
  const crownHalfH = topY * 0.5; // 丛发射场参考系：椭球纵域覆盖 [−0.02, 0.98]×topY（丛心 0.48）
  const crownR = crownRadius * 1.06; // 叶位径向外扩余量

  /** 冠内归一化径向深度（与密度场同口径：水平半径 / 该高度冠壳半径，端盖保护 0.3） */
  const qOf = (c: THREE.Vector3): number => {
    const dy = (c.y - crownCenterY) / crownHalfH;
    const shellFactor = Math.sqrt(Math.max(0, 1 - dy * dy));
    const rShell = Math.max(shellFactor, 0.3) * crownR;
    return Math.hypot(c.x, c.z) / rShell;
  };

  // ── 双形包络消费后映射（冻结接口：包络参考系切换——零新增 rng；通透 roll 每候选
  //    无条件恰 1 次）──
  const isClipped = envelopeSwitch.envelopeType === 'clipped';
  const shear = envelopeSwitch.shearedSurface;
  const sphereCenterY = topY * shear.shearCenterRatio;
  const sphereR = topY * shear.shearRadiusRatio;
  /** natural 密度场值（壳芯梯度 × 冠顶偏置 × canopyDensity × cardKeepRatio） */
  const densityOf = (c: THREE.Vector3): number => {
    const q = qOf(c);
    let density: number;
    if (q >= profile.envelopeShellStart) density = 1;
    else if (q <= profile.envelopeCoreStart) density = profile.envelopeCoreFloor;
    else {
      density =
        profile.envelopeCoreFloor +
        (1 - profile.envelopeCoreFloor) *
          ((q - profile.envelopeCoreStart) / (profile.envelopeShellStart - profile.envelopeCoreStart));
    }
    const heightBias = 1 + profile.envelopeTopBias * ((c.y / topY) * 2 - 1); // 冠顶偏置
    return profile.canopyDensity * profile.cardKeepRatio * density * heightBias;
  };
  /** 近地面密生地板（branchDensityFloor——灌木身份轴：丛域下段 hn < 0.35 的存活
   *  阈值向 1 抬升；圆丘裙幅满贴读向。消费后映射——不破 rng 恒等） */
  const floorLiftOf = (c: THREE.Vector3): number =>
    profile.branchDensityFloor * Math.max(0, 1 - c.y / topY / DENSITY_FLOOR_BAND);
  /** clipped 球面带存活值（内膛净空 + 表面带保活 + 外溢概率衰减——shearFuzz 微参差
   *  经 posHash 确定性逐位抖动，零 rng） */
  const bandSurvivalOf = (c: THREE.Vector3): number => {
    const r = Math.sqrt(c.x * c.x + (c.y - sphereCenterY) * (c.y - sphereCenterY) + c.z * c.z);
    const inner = sphereR * (1 - SHEAR_BAND_THICKNESS - shear.shearFuzz * posHash(c.x, c.y, c.z, SHEAR_RADIUS_SALT));
    if (r <= inner) return 0; // 内膛净空（修剪球内膛剔卡）
    if (r <= sphereR) return 1; // 表面带保活
    const over = (r - sphereR) / Math.max(1e-6, sphereR * shear.shearFuzz); // 外溢衰减带
    return Math.max(0, 1 - over);
  };
  const survivors: CardCandidate[] = [];
  let channelRejects = 0;
  let gradientRejects = 0;
  let bandInteriorCut = 0;
  const qCandidates = [0, 0, 0, 0, 0];
  const qSurvived = [0, 0, 0, 0, 0];
  for (const card of ctx.candidates) {
    const c = card.center;
    const qBucket = Math.min(4, Math.floor(qOf(c) / 0.2));
    qCandidates[qBucket]!++;
    const roll = rng(); // 无条件消费（消费次数与数据分支/preset 无关——冻结纪律）
    let keep = true;
    if (keep) {
      for (const ch of ctx.channels) {
        if (distToSegmentSq(c.x, c.y, c.z, ch.ax, ch.ay, ch.az, ch.bx, ch.by, ch.bz) < ch.r2) {
          keep = false;
          channelRejects++;
          break;
        }
      }
    }
    if (keep) {
      if (isClipped) {
        // clipped：球面带判定（内膛剔 + 带内保活 + 外溢衰减）
        const band = bandSurvivalOf(c);
        if (roll >= band) {
          keep = false;
          gradientRejects++;
          if (band === 0) bandInteriorCut++;
        }
      } else {
        // natural：椭球密度场 + 近地面密生地板（阈值向 1 抬升——数据分支不回卷 rng）
        const threshold = Math.min(1, densityOf(c) + (1 - densityOf(c)) * floorLiftOf(c));
        if (roll >= threshold) {
          keep = false;
          gradientRejects++;
        }
      }
    }
    if (keep) {
      survivors.push(card);
      qSurvived[qBucket]!++;
    }
  }

  // ── 烘焙名单：High = 全存活卡；Mid = 簇内候选序掩码子集（j % 2 < 1——12 候选
  //    6 张；通透过滤对全候选照常执行 → Mid 存活卡 ⊂ High 存活卡逐位同位）；Low
  //    壳卡模式不烘焙簇内卡（候选生成/通透过滤已照常走完）──
  const bakedCards: CardCandidate[] = lod.shellCards
    ? []
    : survivors.filter((c) => c.emitOrdinal % lod.cardEmitEvery < lod.cardEmitKeep);

  // ── 簇账目：逐簇烘焙卡数 + 逐烘焙卡簇内归一化半径（烘焙序对齐；Low 壳卡无簇内
  //    径向分布语义——r̂ 记壳面恒 1.0）──
  const clusterLeaves: number[] = new Array(ctx.clusters.length).fill(0);
  const cardRhat: number[] = [];
  if (lod.shellCards) {
    for (let ci = 0; ci < ctx.clusters.length; ci += lod.shellStride) {
      clusterLeaves[ci] = LOW_SHELL_CARDS_PER_CLUSTER;
    }
  } else {
    for (const card of bakedCards) {
      clusterLeaves[card.clusterIndex]!++;
      cardRhat.push(card.rhat);
    }
  }

  // ── 卡烘焙（两段式：Y 域 → 冠内高度权重 aBend；Mid 的 Y 域取全存活集——与 High
  //    逐位同源，两档公共卡 aBend 恒等；Low 的 Y 域取簇心域）──
  let crownMinY = Infinity;
  let crownMaxY = -Infinity;
  if (lod.shellCards) {
    for (const cluster of ctx.clusters) {
      crownMinY = Math.min(crownMinY, cluster.center.y);
      crownMaxY = Math.max(crownMaxY, cluster.center.y);
    }
  } else {
    for (const card of survivors) {
      crownMinY = Math.min(crownMinY, card.center.y);
      crownMaxY = Math.max(crownMaxY, card.center.y);
    }
  }
  const cardPos: number[] = [];
  const cardNrm: number[] = [];
  const cardUv: number[] = [];
  const cardRand: number[] = [];
  const cardBend: number[] = [];
  /** clipped 贴面投影（消费后映射——簇位投影到几何球面：newR = Rs×(1+fuzz×(2h−1))；
   *  零 rng，同 seed 同投影） */
  const projectToSphere = (c: THREE.Vector3): THREE.Vector3 => {
    const v = new THREE.Vector3(c.x, c.y - sphereCenterY, c.z);
    const r = v.length();
    if (r < 1e-6) return new THREE.Vector3(0, sphereCenterY + sphereR, 0); // 球心退化回退（顶点）
    const h = posHash(c.x, c.y, c.z, SHEAR_RADIUS_SALT);
    // **下半球微参差向内拉**（修复轮衍生修复：密度上修后下半球带卡存活——外向
    // fuzz 会把球底卡压到地面下 ~6cm，叠卡尖外伸使全树贴地平移 +14cm = 干基悬空；
    // 下半球 newR ∈ (Rs×(1−fuzz), Rs]——仍 ⊂ 贴面带 Rs×[1−fuzz, 1+fuzz] 的带不变量）
    const newR =
      v.y < 0 ? sphereR * (1 - shear.shearFuzz * h) : sphereR * (1 + shear.shearFuzz * (2 * h - 1));
    return new THREE.Vector3((v.x / r) * newR, sphereCenterY + (v.y / r) * newR, (v.z / r) * newR);
  };
  /** clipped 朝向改写（消费后映射——卡长方向 = 球面外向 + 上举；side 确定性重建 +
   *  hash 微转，零 rng）；**下半球附加贴地上举**（修复轮衍生修复：底带卡外向下扎
   *  → 卡尖越地 → 全树平移悬空；下探越深上举越强——底部枝叶上贴 = 贴地球底读向，
   *  与上半球 0.35 上举平滑衔接） */
  const shearOrientation = (c: THREE.Vector3): { dir: THREE.Vector3; side: THREE.Vector3 } => {
    const v = new THREE.Vector3(c.x, c.y - sphereCenterY, c.z);
    const r = v.length();
    const outward = r < 1e-6 ? UP.clone() : v.clone().divideScalar(r);
    const lift = 0.35 + 0.85 * Math.max(0, -outward.y); // 下半球附加（底极 1.2 = 微上指）
    const dir = outward.clone().add(UP.clone().multiplyScalar(lift)).normalize();
    let side = dir.clone().cross(UP);
    if (side.lengthSq() < 1e-4) side = new THREE.Vector3(1, 0, 0);
    side.normalize();
    const tilt = (posHash(c.x, c.y, c.z, SHEAR_TILT_SALT) * 2 - 1) * 0.6; // hash 微转 ±0.6 rad
    side.applyAxisAngle(dir, tilt).normalize();
    return { dir, side };
  };
  let projectedCards = 0;
  /** Low 壳卡入选簇数（隔 stride 抽取——账目与组 1 三角守恒一致的实际发射计数） */
  let shellClustersEmitted = 0;
  if (lod.shellCards) {
    // ── Low 壳卡烘焙：隔 stride 簇交叉双竖卡（宽轴 = 簇切向水平投影 / 其水平垂直
    //    ——任意水平方位至少一卡正面可读）；簇位/簇半径与 High 同源，半幅吞并簇
    //    半径 + 常态伸出域（LOW_SHELL_MARGIN）；比例 = 1/aspect 域中值同源派生；
    //    v 域 = 叶域 [0, 5.95]（档间颜色语义与 High 卡组同卡同域）；**clipped 包络
    //    簇心先投影到几何球面**（贴面语义跨档延续，零 rng）──
    for (let ci = 0; ci < ctx.clusters.length; ci += lod.shellStride) {
      const cluster = ctx.clusters[ci]!;
      shellClustersEmitted++;
      const center = isClipped ? projectToSphere(cluster.center) : cluster.center;
      let h = cluster.dir.clone();
      h.y = 0; // 簇切向（挂点枝切向）水平投影
      if (h.lengthSq() < 1e-6) h.set(1, 0, 0); // 近铅垂切向的确定性回退
      h.normalize();
      const perp = new THREE.Vector3(-h.z, 0, h.x); // h × UP（水平垂直）
      const hw = THREE.MathUtils.clamp(
        (cluster.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY),
        0,
        1,
      );
      const half = cluster.radius + LOW_SHELL_MARGIN;
      emitShellCard(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        center, h, half, LOW_SHELL_RATIO,
        shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 0), hw,
      );
      emitShellCard(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        center, perp, half, LOW_SHELL_RATIO,
        shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 1), hw,
      );
      cardRhat.push(1, 1); // 壳面 r̂ 恒 1.0（壳即簇外壳）
    }
  } else {
    // ── 叶卡烘焙（v∈[0.0,5.95] 叶域——decussate 对生对取向 + 平展 + 滚转；卡宽
    //    0.04–0.06 × 长/宽 1.5–2.2 = profile 契约域消费后映射；**两包络共用同尺寸
    //    域**；clipped = 贴面投影 + 朝向改写〔消费后映射〕）──
    for (const card of bakedCards) {
      const hw = THREE.MathUtils.clamp((card.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);
      const width = profile.leafWidthMin + card.widthU * profile.leafWidthSpan;
      const height = width * (profile.leafAspectMin + card.aspectU * profile.leafAspectSpan);
      const half = width / 2;
      let center = card.center;
      let dir = card.leafDir;
      let side = card.leafSide;
      if (isClipped) {
        center = projectToSphere(card.center);
        const oriented = shearOrientation(card.center);
        dir = oriented.dir;
        side = oriented.side;
        projectedCards++;
      }
      const r0 = center.clone().addScaledVector(side, -half);
      const r1 = center.clone().addScaledVector(side, half);
      const t0 = r0.clone().addScaledVector(dir, height);
      const t1 = r1.clone().addScaledVector(dir, height);
      const n = side.clone().cross(dir).normalize();
      emitCard(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, n, card.rand, LEAF_UV_V_BASE, LEAF_UV_V_TIP, hw);
    }
  }

  // ── minY 精确贴地：全株（皮+卡）最低点上移至 0 ──
  let minY = Infinity;
  for (let i = 1; i < bark.pos.length; i += 3) minY = Math.min(minY, bark.pos[i]!);
  for (let i = 1; i < cardPos.length; i += 3) minY = Math.min(minY, cardPos[i]!);
  if (minY !== 0 && Number.isFinite(minY)) {
    for (let i = 1; i < bark.pos.length; i += 3) bark.pos[i]! -= minY;
    for (let i = 1; i < cardPos.length; i += 3) cardPos[i]! -= minY;
  }

  // ── 层几何组装：树皮（aLeafRand/aBend 恒 0——mergeGeometries 属性集一致；无新
  //    顶点属性——冻结接口：vTreePos = 3b varying 对 position 的同名同值接线
  //    （vCardNrm 已随修复轮横向域回归 uv.u 删除），几何侧零额外属性）──
  const mkAttr = (arr: number[]): THREE.BufferAttribute => new THREE.BufferAttribute(new Float32Array(arr), 1);
  const barkGeo = new THREE.BufferGeometry();
  barkGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(bark.pos), 3));
  barkGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(bark.nrm), 3));
  barkGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(bark.uv), 2));
  barkGeo.setAttribute('aLeafRand', mkAttr(new Array(bark.pos.length / 3).fill(0)));
  barkGeo.setAttribute('aBend', mkAttr(new Array(bark.pos.length / 3).fill(0)));

  const cardGeo = new THREE.BufferGeometry();
  cardGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(cardPos), 3));
  cardGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(cardNrm), 3));
  cardGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(cardUv), 2));
  cardGeo.setAttribute('aLeafRand', mkAttr(cardRand));
  cardGeo.setAttribute('aBend', mkAttr(cardBend));

  const geometry = mergeGeometries([barkGeo, cardGeo], true); // 层间成组 → 恰 2 组（皮 0 / 卡 1）
  barkGeo.dispose(); // 合并拷贝数据，层中间体即弃
  cardGeo.dispose();
  if (!geometry) throw new Error('程序化资产 asset_shrub_euonymus 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

  return {
    geometry,
    stats: {
      barkTriangles: (geometry.groups[0]?.count ?? 0) / 3,
      leafCards: lod.shellCards
        ? shellClustersEmitted * LOW_SHELL_CARDS_PER_CLUSTER
        : bakedCards.length,
      leafTriangles: lod.shellCards
        ? shellClustersEmitted * LOW_SHELL_CARDS_PER_CLUSTER * 2
        : bakedCards.length * 2,
      preset,
      envelope: {
        type: envelopeSwitch.envelopeType,
        sphereCenterY: isClipped ? sphereCenterY : 0,
        sphereRadius: isClipped ? sphereR : 0,
        projectedCards: isClipped && !lod.shellCards ? projectedCards : 0,
        bandInteriorCut: isClipped ? bandInteriorCut : 0,
      },
      cardCandidates: ctx.candidates.length,
      channelRejects,
      gradientRejects,
      stems: ctx.stems,
      levelBranches: ctx.levelBranches,
      levelMeanStartRadius: ctx.levelBranches.map((n, i) => (n > 0 ? ctx.levelRadiusSum[i]! / n : 0)),
      l1AttachYs: ctx.l1AttachYs,
      crownCenterY,
      crownRadius: crownR,
      crownHalfHeight: crownHalfH,
      qCandidates,
      qSurvived,
      channels: ctx.channels.map((ch) => ({
        ax: ch.ax,
        ay: ch.ay,
        az: ch.az,
        bx: ch.bx,
        by: ch.by,
        bz: ch.bz,
        r: Math.sqrt(ch.r2),
      })),
      clusters: ctx.clusters.map((c) => ({
        level: c.level,
        attachX: c.attach.x,
        attachY: c.attach.y,
        attachZ: c.attach.z,
        cx: c.center.x,
        cy: c.center.y,
        cz: c.center.z,
        radius: c.radius,
        dirX: c.dir.x,
        dirY: c.dir.y,
        dirZ: c.dir.z,
      })),
      clustersCulled: ctx.clustersCulled,
      clusterLeaves,
      clusterLeafMin: clusterLeaves.length > 0 ? Math.min(...clusterLeaves) : 0,
      clusterLeafMean:
        clusterLeaves.length > 0 ? clusterLeaves.reduce((s, n) => s + n, 0) / clusterLeaves.length : 0,
      clusterLeafMax: clusterLeaves.length > 0 ? Math.max(...clusterLeaves) : 0,
      cardRhat,
    },
  };
  // 账目口径记档：组 0 = 纯皮拓扑（3710 恒等）、组 1 = 卡组（三角 = 叶卡 × 2——
  // 守恒断言消费几何 groups，先例同款口径）
}
