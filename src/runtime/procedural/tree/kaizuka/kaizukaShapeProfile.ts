/**
 * runtime/procedural/tree/kaizuka/kaizukaShapeProfile —— 龙柏 shapeProfile 数值面
 * （T012.6 Step 2 · **轻轨试点首例**〔D46 / tree.md §1.1〕，针叶家族契约**第五实例
 * 化**——契约 = ../conifer/coniferShapeProfile（ConiferShapeProfile **定稿 80 位**，
 * 012.2 转正、012.3/012.4 增量消费；本任务定稿态增量消费、**契约文件零触碰**）。
 * 最近缘同型先例 = 圆柏（012.3——绳卡 / 柱冠 / 散生参数组织直接参照）；槽组织 /
 * 差量展开语法 / 三标注 / 模块头纪律沿族先例（八槽差量结构同构 juniperus，数值
 * 独立依据本资产 Spec 与工程基线带）。
 *
 * 职责：龙柏（*Juniperus chinensis* 'Kaizuca'，柏科 Cupressaceae 刺柏属——圆柏
 *      栽培变种，常绿乔木、**雌株品系**）枝干/冠层/器官/材质参数的**数值面**。
 *      全部数值依据 docs/research/kaizuka-reference.md（**Spec Version 1.1**，
 *      2026-09-30 落盘 + 主代理采样终审通过——开工校验：任务书锚点 @1.1 与当前
 *      Spec 一致；家族共性面引用承接 juniperus-reference @1.1 + conifer-reality-
 *      baseline @1.0）；逐字段标注【家族共性】/【本资产特有】/【工程设定无现实
 *      基准】+ Evidence Status（Verified / Inferred / 承接 / 工程设定）+ 消费差异
 *      标记〔消费 / 零值消费 / 不适用 / 退化消费〕。
 *
 * ── Step 1 判定记档 → 字段落位（T012.6 任务书，2026-09-30）──
 *   高度域连续散生**第三例直承**（判定 1：圆柏建 / 白皮松第二例 → 龙柏第三例，
 *   零契约修订）→ 层位字段退化消费（tierCount 密层 10 + jitter 0.50 大抖动 +
 *   tierGapBand 0 + rng 方位双省略 → 近连续散生柱冠）；**恒上举域**枝角（判定 1：
 *   「枝条向上直展」贴干密生上举——vs 圆柏下 40–70°→上 20–40° 梯度，龙柏全槽
 *   上举窄域）→ tierAngleBase/Top；**螺旋方位律**（判定 1 identity：azimuth 沿
 *   高度缓转 + 枝端等长密簇）→ 资产侧拧转谱（见下）+ 端聚 clusterInnerStart
 *   上移；**全柱带恒定**（判定 2：狭圆柱 0.2–0.35 无卵圆/开张端——Spec 无记述
 *   零发明）→ crownWidthRatio 槽谱收窄全柱带 + 近等宽收顶比 + 近柱指数；绳卡
 *   第 3 语言**族内首个同语言第二成员**（判定 3：零新 SDF）→ rosette* 主卡 24
 *   元素冻结 + 刺卡**残留端收缩**（成株 ≥90% 鳞叶〔NC State Verified〕→ 1/1，
 *   vs 圆柏二型兼刺 2/1）；鲜绿/翠绿卡带（判定 3）→ needleMaterial 色组；浆果
 *   双熟度账目继承 + **熟果色相改写霜蓝**（判定 6：FRPS「球果蓝色，微被白粉」
 *   vs 圆柏暗褐）→ cone* 组；树皮第 16 语言**种级同型直承**（判定 7：同种
 *   J. chinensis 树皮，单色皮 #26 不触发）→ bark 组；风动两成分（判定 8：密实
 *   柱冠族性承接，顶梢专路不消费第四例）→ wind 组 + leaderDroop 0；密度/卡尺度
 *   **工程基线带起步**（判定 9）；干基微膨弱端（族带承接）→ trunkFlareRatio
 *   ≤1.2；**#8 同源口径首个消费成员**（判定 8 / D46 第 8 条）→ 单推导源（下节）。
 *
 * ── #8 同源推导源（D46 第 8 条——首个消费成员，硬性）──
 *   树高锚（风动）/ 冠基 / 皮频率三者从**同一推导源函数** deriveKaizukaScaleAnchors
 *   派生（单函数 + 派生注释，禁各自独立硬编码）：
 *   - **树高锚** = windAnchorHeight = totalHeight 本源（3b 材质风动摆幅归一直读
 *     ——Step 3b 消费树高锚时 import 本函数/本导出，不得另设独立锚常数；锚同步
 *     轮逐槽 = 逐槽 totalHeight 经本函数派生）；
 *   - **冠基** = crownBaseHeight = totalHeight × trunkHeightRatio（3a 首层挂高
 *     锚——逐槽经本函数派生，不独立定标）；
 *   - **皮频率** = barkUnit 域（barkPlateMin/Span——沿干条片单元密度，由锚点
 *     树高定标派生；**皮域为叶身份槽间恒等位**：全槽消费锚点推导值〔槽恒等纪律
 *     优先〕，派生记录数值溯源）。
 *   锚点定标：KAIZUKA_ANCHOR_HEIGHT 7.5 m（slot-0 生产锚）× 比率 0.011 / 0.008
 *   （**工程设定**——最近缘同体量带圆柏 0.08–0.16 @8 m ≈ 0.010–0.020 的下段收）
 *   → barkUnit 0.0825–0.1425（7.5 m 锚）。皮频率的周向侧由 trunk.radial 12 承载
 *   （条片 SDF 周向奈奎斯特——拓扑预算计数类，不在推导源内）。
 *
 * ── 螺旋方位律参数位（identity 承重——Step 1 判定 1）──
 *   「常有扭转上升之势」的量化位 = **资产侧参数，非契约位**（Step 1 判定 1 明文
 *   「几何算法细节非契约位」——80 位零触碰；organization.md §1 Asset 层拥有资产
 *   私有算法参数）。落位 = KAIZUKA_TWIST_STRENGTH_BY_SLOT（8 槽拧转强度谱——
 *   **slot 主轴**，弱/中/强三档）+ KAIZUKA_SPIRAL_MAX_TURNS_DEG（强度 1.0 的
 *   全冠累计方位转角）。3a 几何消费：rate = strength × MAX / 冠高，azimuth 沿
 *   高度确定性缓转（**零 rng**——拧转参数不新增 rng 消费，消费次数与数据分支
 *   无关）；「枝端成几相等长之密簇」**端聚** = clusterInnerStartL5/L4 契约连续位
 *   （ts 分布上移——槽差量承载，见 slot-0 注释）。Spec 量化 Unknown（§4 Unknown①）
 *   → 弱/中/强三档为**工程设定从基线带起步**（禁编造现实依据；Step 3/4 探针
 *   回调）。族级维度候选：Step 1 Diff 新维度 twistedBranchIdentity 记档——是否
 *   立族级带归 D33.7 增补裁定，本任务不预建。
 *
 * ── 契约 80 位消费分类（定稿态增量消费记档，归增补后族级复核素材）──
 *   全消费 64 ｜ 退化消费 4（tierCount / tierBranchCount / tierSpacingJitter /
 *   tierGapBand——层位量化骨架退化承载高度域连续散生柱冠，散生第三例直承）｜
 *   零值消费 4（leaderDroop / coneAxisColor / windLeaderAmplitude /
 *   windLeaderFrequency——语义不驱动的显式占位）｜ 不适用 8（tierPhaseStagger /
 *   clusterAzimuthStep〔散生 = rng 方位散布双省略——同雪松/圆柏/白皮松〕+
 *   needleFaceContrast〔鳞叶四列贴枝无两面差——同圆柏〕+ strobili 组 5〔雌株
 *   品系雄球花不做——012.3/012.4 同判〕）＝ 80。族内可选位消费谱系：
 *   needleCardLen* / longShootCards* / coneClassRatio / coneColorYoung /
 *   needleGlaucousBloom（雪松+圆柏消费）**本例消费**（刺卡残留端 1/1——第三
 *   消费者）；省略位 = tierPhaseStagger / clusterAzimuthStep / needleFaceContrast
 *   / strobili（水杉侧位）——差异逐位见各字段注释。
 *
 * ── 结构裁定与预算推算（起步值，Step 3 探针 / Step 4 校准回调回路开放）──
 *   - 拓扑（散生骨架第三例直承圆柏同构档）：tierCount 10 × tierBranchCount 2
 *     （散生 rng 方位）= 20 L1；childPlan [2,2,2,2] → L1–L5 = [20,40,80,160,320]；
 *     皮面基数 = trunk 12×12×2 = 288 + L1 20×7×7×2 = 1960 + L2 40×6×5×2 = 2400 +
 *     L3 80×5×4×2 = 3200 + L4 160×4×3×2 = 3840 + L5 320×4×2×2 = 5120 →
 *     **皮恒 16808**。
 *   - 卡账（起步值）：绳卡标称位 = L5 320×13 + L4 160×9 = **5600**；刺卡标称位 =
 *     320×1 + 160×1 = **480**（幼态梢残留端——vs 圆柏二型兼刺 800）；交叉双卡
 *     4 tri → 卡面标称 (5600+480)×4 = **24320**。
 *   - High 推算 ≈ 16808 + 24320×存活(~0.70–0.85) + 浆果账目(~0.8–1.5K) ≈
 *     **34.6–39.0K** ⊂ 预算行 High ≤40000（Step 1 设计值 33000 ⊂ 推算带；最高槽
 *     slot-2〔9 m〕预算适配 = 抑制 0.03 槽位上调——圆柏 slot-2 先例）。
 *   - Mid 推算 ~7.8–8.2K ⊂ 6000–10000（设计值 7800）；Low 推算 ~2.3–2.5K ⊂
 *     1500–3000（设计值 2300——**超族内实测参考带 [2418,2734] 为已记档超带项**
 *     〔Step 1 Diff〕：预算行内即合法，Step 3 实测复核 + 90m 剪影证据按 012.5
 *     #11 口径）。
 *   - **密度/卡尺度起步先验（轻轨 Step 2 先验句——工程基线带起步）**：M25 固定窗
 *     冠带绿起步 33.0%（族谱系带 [22.8,45.2] 命中——Step 1 Diff）+ **6–9 m 小树
 *     体量稀释 caveat**（圆柏 8 m 同窗 22.8% 先例——判读对照体量，Step 4 以 #19
 *     双分母〔固定窗 + 树冠投影带〕采集，不机械「低于带即疑点」）；参数面起步 =
 *     簇 13/9（最近缘同系统〔绳卡〕校准终值带起步）+ 绳卡 0.24–0.32（**族终值
 *     带直采**）+ 抑制 0.02（族校准带）——**起步值 vs 终值演进记注释**（Step 3/4
 *     校准后此处与对应字段注释更新）。
 *   - **层数轴不进槽差异**（沿族先例处置）：tierCount 结构计数类全槽恒等 10，
 *     表观密度差由层距/展幅连续参数承载；层数轴槽间展开 = 契约缺口候选归增补后
 *     族级复核（三先例已记同位缺口）。
 *
 * ── Unknown / 不消费记档（Spec §Unknown + Step 1 留档，工程不编造依据）──
 *   Unknown（Step 3/4 探针消化）：①拧转强度几何读向（弱/中/强三档工程起步——
 *   槽谱落点 Step 4 复核）②密度落带与体量稀释关系（#19 双口径采集）③鲜绿卡色
 *   带中距可辨性（vs 圆柏深绿——拼图横向对照）④Low 档 2300 实测落点（参考带
 *   [2418,2734] 复核 + 90m 剪影）⑤幼态梢刺卡 minority 观感（近景位）。
 *   不消费（工程占位零值，字段语义不驱动）：leaderDroop / windLeader*（顶梢专路
 *   = 族内可选·雪松消费位——密实柱冠无独立顶梢摆证据，通直无点头第四例）/
 *   coneAxisColor（浆果整果脱落无中轴暴露——占位色）；省略位 = tierPhaseStagger /
 *   clusterAzimuthStep（散生 rng 方位散布）+ needleFaceContrast（鳞叶四列无两面
 *   差）+ strobili 整组（雌株品系——雄球花不做）。
 *
 * ── 消费差异记档归增补后族级复核（D33.7——零阻塞，不动契约文件）──
 *   1. **minority 叶型连续比例位缺**（沿圆柏 012.3 同位缺口）：longShootCards*
 *      为结构计数类（全槽恒等 1/1）——「幼态梢刺叶残留」轴无法以现有字段进槽
 *      差异；本任务恒定低计数消费（幼态端身份全槽在位），幼端残留读向由 slot-1
 *      幼态柱形态（柱状塔形 / 顶梢主导）间接暗示。缺口候选：minority 叶型连续
 *      比例位。
 *   2. **拧转强度族级维度未立带**：twistedBranchIdentity 为族基线未覆盖新维度
 *      （Step 1 Diff 记档）——本任务资产侧参数承载，是否立族级带归 D33.7 增补
 *      裁定（本文件不预建族级结构）。
 *   3. 浆果白霜层表达：coneColorMature 为果体表征色，霜粉高光/色相位归 3b 材质
 *      侧（同圆柏分工记档）——非契约缺口，消费分工记档。
 *
 * 边界：龙柏资产私有数值面——不进 ProceduralBuild 公共签名（build 只负责把
 *      morphSeed 路由到对应槽的 profile，见 assets/asset_tree_kaizuka.asset，
 *      Step 3 交付）；比率字段以 totalHeight（形态参数域树高）为基；角度字段以
 *      度存、弧度算（本资产无 clusterAzimuthStep——省略位）；颜色字段为 sRGB
 *      hex（0xRRGGBB），3b 材质负责工作色域转换。
 */

import type { ConiferShapeProfile } from '../conifer/coniferShapeProfile';

// ═══════════════════════════════════════════════════════════════════
// #8 同源推导源（D46 第 8 条——首个消费成员）：树高锚（风动）/ 冠基 / 皮频率
// 三者单函数派生，禁各自独立硬编码；Step 3a/3b 消费引用本导出。
// ═══════════════════════════════════════════════════════════════════

/** #8 同源推导源输出（三锚——树高锚 / 冠基 / 皮频率）。 */
export interface KaizukaScaleAnchors {
  /** 树高锚（米）——风动两层归一基准（= totalHeight 本源；3b 摆幅归一直读）。 */
  readonly windAnchorHeight: number;
  /** 冠基高（米）——首层挂高锚 = totalHeight × trunkHeightRatio。 */
  readonly crownBaseHeight: number;
  /** 皮单元长域下限（米）——皮频率（沿干条片单元密度）的定标侧。 */
  readonly barkUnitMin: number;
  /** 皮单元长域幅度（米，min + rng×span 消费——同 bark 组口径）。 */
  readonly barkUnitSpan: number;
}

/**
 * #8 同源推导源函数（单点）：从 (totalHeight, trunkHeightRatio) 派生树高锚 / 冠基 /
 * 皮频率三锚。派生注释：
 * - 树高锚 = totalHeight（恒等式——锚的本源即树高，防独立锚常数漂移）；
 * - 冠基 = totalHeight × trunkHeightRatio（比率字段以 totalHeight 为基的契约口径）；
 * - 皮单元域 = totalHeight × {0.011, 0.008}（**工程设定无现实基准**——比率取最近缘
 *   同体量带圆柏 0.08–0.16 m @8 m ≈ 0.010–0.020 的下段收；龙柏 Spec 无树皮尺寸
 *   分述〔§5.3 种级同型承接〕，探针复核）。
 * 逐槽使用：风动锚/冠基逐槽派生（连续参数随槽）；皮域以 slot-0 锚点定标后全槽
 * 恒等消费（叶身份槽间恒等纪律优先——见 KAIZUKA_ANCHOR_SCALE）。
 */
export function deriveKaizukaScaleAnchors(
  totalHeight: number,
  trunkHeightRatio: number,
): KaizukaScaleAnchors {
  return {
    windAnchorHeight: totalHeight,
    crownBaseHeight: totalHeight * trunkHeightRatio,
    barkUnitMin: totalHeight * 0.011,
    barkUnitSpan: totalHeight * 0.008,
  };
}

/** slot-0 锚点树高（米）——Spec §尺度锚生产锚 6–9 m 域中位（Inferred）。 */
export const KAIZUKA_ANCHOR_HEIGHT = 7.5;
/** slot-0 锚点裸干比——族带 0.1–0.2 弱承接中值（Inferred）。 */
export const KAIZUKA_ANCHOR_TRUNK_HEIGHT_RATIO = 0.15;
/**
 * slot-0 锚点的 #8 同源推导值（**皮域恒等基准**——bark 组全槽消费本组推导值，
 * 叶身份槽间恒等；树高锚/冠基逐槽另行经函数派生）。7.5 m 锚 → 皮单元
 * 0.0825–0.1425 / 冠基 1.125 m / 树高锚 7.5 m。
 */
export const KAIZUKA_ANCHOR_SCALE: KaizukaScaleAnchors = deriveKaizukaScaleAnchors(
  KAIZUKA_ANCHOR_HEIGHT,
  KAIZUKA_ANCHOR_TRUNK_HEIGHT_RATIO,
);

// ═══════════════════════════════════════════════════════════════════
// 螺旋方位律参数位（identity 承重——资产侧参数，非契约位；见模块头）
// ═══════════════════════════════════════════════════════════════════

/**
 * 拧转强度 1.0 的全冠累计方位转角（度）——「扭转上升之势」的工程定标上限。
 * 【工程设定无现实基准】（Spec §4 量化 Unknown——无螺旋角文献 + 照片判读通道
 * 受限；从工程基线带起步，Step 3/4 探针回调）。3a 消费：azimuth 累计转角
 * = strength × 本值，沿冠高确定性线性缓转（零 rng）。
 */
export const KAIZUKA_SPIRAL_MAX_TURNS_DEG = 360;

/**
 * 8 槽拧转强度谱（**slot 主轴**——弱 ≤0.30 / 中 0.40–0.60 / 强 ≥0.70 三档；
 * 索引与 KAIZUKA_SHAPE_PROFILES 对齐）。档位语义（工程设定——方向锚 = FRPS
 * 「常有扭转上升之势」〔Verified 四源同向，强度谱 Unknown〕）：
 * - slot-0 标准密柱 **0.50 中档**（「常有」= 常态中值——identity 默认相）；
 * - slot-1 幼态柱 0.30 / slot-3 宽柱端 0.25 / slot-5 劲直窄柱 **0.15 弱档**
 *   （幼龄与劲直个体——拧转表达弱端；slot-5 近零对照端）；
 * - slot-2 高柱 0.55 / slot-6 丰满密柱 0.50 / slot-7 疏松柱 0.45（中档带）；
 * - slot-4 强拧转柱 **0.85 强档**（identity 强调端——「盘龙」名源观感的参数面
 *   满档 + 端聚最强 + rank 对内最等长，见该槽注释）。
 * 全值 > 0：identity 恒在位（「常有」——无零拧转槽）；全值确定性常数（非 rng
 * 抽样）——拧转参数不改变 rng 消费次数（rng 恒等性的结构性前提）。
 */
export const KAIZUKA_TWIST_STRENGTH_BY_SLOT: readonly number[] = [
  0.5, 0.3, 0.55, 0.25, 0.85, 0.15, 0.5, 0.45,
];

/**
 * slot-0 标准组合初值（锚点形态）：**中龄公园典型单干密柱**（T012.6 Step 1 +
 * Spec §尺度锚——树高 ≈7.5（生产锚 6–9 域中位）/ 冠幅比 ≈0.28（狭圆柱主形
 * 0.2–0.35 带中位）/ 裸干比 0.15（族带 0.1–0.2 弱承接））——密实连续柱冠
 * （tierCount 10 密层退化 + jitter 0.50 散布 + tierGapBand 0）+ 恒上举域枝角
 * （base 30 / top 16 贴干上举）+ 拧转中档 0.50 + 端聚中档（cluster ts 上移
 * 0.20/0.18）+ 近等宽收顶（taper 0.88 近柱体）+ 刺卡残留端（1/1）。结构计数类
 * （tierCount / tierBranchCount / trunk·levels radial·segs / childPlan / 簇位与
 * 刺卡计数 / cone 候选 / tierRank* 数组长度）与叶身份类（绳卡元素数与尺度域 /
 * 刺卡长域与轮廓比域 / 球果组 / needleMaterial / bark / wind / 挂点语言位〔双
 * 省略即散生 rng 语言〕）全槽恒等；槽差异全部落连续形态参数 + 资产侧拧转谱。
 */
export const KAIZUKA_SLOT0_PROFILE: ConiferShapeProfile = {
  // ── 体量与干形 ──
  /** Spec §尺度锚 **中龄公园生产锚树高 6–9 m**（Inferred [3]+[6][7] 承接域——
   *  NC State 4.6–9.1 m 北美栽培域 + 族域 6–10 m 合域主体段）；slot-0 = 7.5
   *  （域中位）。**#8 同源风动树高锚**：本值 = KAIZUKA_ANCHOR_SCALE.
   *  windAnchorHeight（同源派生直读——3b 材质摆幅归一消费同源导出，锚同步轮
   *  无独立锚值，测试锚断言同源）。【字段 = 家族共性；锚值 = 本资产特有
   *  （Spec 尺度锚 Inferred）】〔消费〕 */
  totalHeight: KAIZUKA_ANCHOR_SCALE.windAnchorHeight,
  /** Spec §尺度锚 **冠幅比 0.2–0.35 狭圆柱主形**（Inferred [1][3]+[6][7]——谱系
   *  窄 + 恒柱状〔§3 无老树开张端记述 = 缺失性证据 Verified〕）；slot-0 = 0.28
   *  （带中位 0.275）。8 槽带 0.22–0.35——**全柱带恒定**（判定 2：无卵圆端/
   *  开张端 slot，Spec 无记述零发明）。【字段 = 家族共性；锚值 = 本资产特有
   *  （Spec 域 Inferred + 恒柱 Verified）】〔消费〕 */
  crownWidthRatio: 0.28,
  /** Spec §骨架 **裸干高无文献 → 族带 0.1–0.2 弱读承接**（Inferred [6][7]——列植
   *  修剪管理语境存在但无独立量化）；slot-0 = 0.15（族带中值——密柱贴地感）。
   *  **#8 冠基** = 本值 × totalHeight 经推导源派生（KAIZUKA_ANCHOR_SCALE.
   *  crownBaseHeight = 1.125 m——3a 首层挂高消费同源导出）。【字段 = 家族共性；
   *  锚值 = 本资产特有（族带 Inferred 承接）】〔消费〕 */
  trunkHeightRatio: KAIZUKA_ANCHOR_TRUNK_HEIGHT_RATIO,
  /** 干顶径/基径。方向 = **单干通直**（「树干挺直」[4] Verified + 圆柏种级通直
   *  承接 [6]）；数值 0.28 = 工程设定无现实基准（狭柱冠细干的缓收——Spec 无
   *  干形锥度数值）。【字段 = 家族共性；值 = 工程设定（方向 Verified）】〔消费〕 */
  trunkTaperRatio: 0.28,
  /** 根部展宽（基径/胸径）——族带承接（圆柏常态或微膨 ≤×1.3 Inferred 的弱端
   *  谱系）；slot-0 = 1.12（常态-微膨）。8 槽带 1.06–1.18（幼弱 ↔ 中龄强端，
   *  全程 ≤1.2 域内）。【字段 = 家族共性（水杉强端/圆柏弱端——本例弱端第三
   *  数据点）；锚值 = 本资产特有（族带 Inferred 承接）】〔消费〕 */
  trunkFlareRatio: 1.12,
  /** 散生冠的规整度载体（层内枝方位抖动幅度缩放）。方向 = **小枝密 + 拧转相干**
   *  （FRPS「小枝密」[1] Verified——密簇规整读向）→ 散布幅度较圆柏 0.34 略收
   *  （0.30）；幅度 = 工程设定。【方位抖动机制 = 家族共性；幅度 = 工程设定
   *  （方向 Verified）】〔消费〕 */
  crownAsymmetry: 0.3,

  // ── 层结构（退化消费：高度域连续散生第三例——层位量化骨架承载散生连续柱冠）──
  /** 主层数。判定 1 **高度域连续散生第三例直承**（圆柏建 / 白皮松第二例）→ 退化
   *  消费路径：密层 10（密层预估带 8–12 中值，圆柏同档直承）+ jitter 0.50 +
   *  tierGapBand 0 + rng 方位 → 层位量化退化为高度域连续散布挂点骨架（7.5 m ×
   *  10 层 ≈ 0.59 m 层距 ≪ 绳卡 0.24–0.32 尺度——表观无层）。绝对计数工程设定
   *  待探针。【结构计数类：槽间恒等】；【层数轴不进槽差异——缺口候选归增补后
   *  族级复核（三先例同位处置）】；【字段 = 家族共性；值 = 本资产特有（散生
   *  定性 Verified + 计数工程）】〔退化消费〕 */
  tierCount: 10,
  /** 每层主枝数 = **2 散生枝/高度片**（rng 任意方位——散生语言的层内实现第四例；
   *  3 枝/层预算超 High 带〔30 L1 皮面 ≈25K 无卡余量——圆柏同判〕→ 取 2/层 +
   *  密簇挂点承载密柱观感）。【结构计数类：槽间恒等】；【字段 = 家族共性；值 =
   *  工程设定（散生主律定枝实现 + 预算裁定——探针可全槽同调回调）】〔退化消费〕 */
  tierBranchCount: 2,
  /** 层位垂直抖动。方向 = **散生无轮生律**（种级承接 [6] + 判定 1）；幅度 0.50 =
   *  **大抖动破层端**（退化消费——> 雪松 0.18 / 水杉 0.26，同圆柏 0.50 档：层位
   *  读向被散布覆盖 → 近连续柱冠）。【字段 = 家族共性；值 = 工程设定（方向
   *  承接 Verified + 退化消费记档）】〔退化消费〕 */
  tierSpacingJitter: 0.5,
  /** 层角梯度下端（最下层自垂直角）。判定 1 **恒上举域**：FRPS「枝条向上直展」
   *  [1] + Bean's "Main stem and branches slanting" [2]（Verified 方向）——贴干
   *  密生上举，vs 圆柏下 40–70° 平展开张域（**反向锁**：本资产 base ≤35° 上举
   *  窄带）；角度数值 Unknown（Spec §4①）→ 工程设定上举窄域起步：slot-0 = 30°
   *  （全槽带 26–34°）。【层角梯度机制 = 家族共性；端值 = 本资产特有（方向
   *  Verified + 数值工程设定）】〔消费〕 */
  tierAngleBase: 30,
  /** 层角梯度上端（最上层自垂直角）——上举域上端：slot-0 = 16°（全槽带 13–20°，
   *  上部更贴干）。【同上】〔消费〕 */
  tierAngleTop: 16,
  /** 层内枝角抖动。工程设定（散生非机械规整的散布——密簇规整读向下取微幅 6°；
   *  Spec 无度数）。【字段 = 家族共性；值 = 工程设定】〔消费〕 */
  tierAngleJitter: 6,
  /** 顶层枝长/底层枝长。**圆柱状冠**（FRPS「树冠圆柱状或柱状塔形」[1] Verified）
   *  → 近等宽端 0.88（vs 雪松 0.22 / 水杉 0.15 锥收——柱冠语言沿圆柏 0.85–0.90
   *  带）；幼态柱状塔形槽降至 0.68（「或柱状塔形」的塔形端——Spec 同句内允许
   *  相）。【轮廓读向 = 家族共性（Verified）；数值 = 本资产特有（Spec 圆柱状
   *  Verified + 带内工程）】〔消费〕 */
  tierRadiusTaper: 0.88,
  /** 层半径沿高分布指数。**近柱体轮廓**（狭圆柱：半径沿高近常量）→ 1.15（近柱
   *  低段——圆柏柱端 1.1–1.2 带内；幼态塔形槽 1.45）。方向 = 冠形谱系 Verified
   *  [1]；数值 = 工程设定。【字段 = 家族共性；值 = 工程设定（方向 Verified）】〔消费〕 */
  tierProfileExponent: 1.15,
  /** 层板拱起。方向 = **大枝斜上直展贴干**（[1][2] Verified）→ 弱拱 0.02（<
   *  圆柏 0.03——贴干更平直）；幅度 = 工程。【层板轮廓机制 = 家族共性；幅度 =
   *  工程设定（方向 Verified）】〔消费〕 */
  tierPlateArch: 0.02,
  /** 层板外缘下卷。方向 = **小枝密、直伸**（[1]「小枝密」+ 种级「直或稍弧曲」
   *  承接 [6]——无垂帘/下垂读向）→ 弱 0.02。【同上】〔消费〕 */
  tierEdgeDroop: 0.02,
  /** 层内枝 rank 长度乘子（2 枝 = 散生对——**几相等长**：FRPS「在枝端成几相等长
   *  之密簇」[1] Verified → 对内近等基线 1.02/0.98〔< 圆柏 1.05/0.96 的对内差〕；
   *  强拧转槽 1.01/0.99 等长端，见 slot-4）。工程设定（方向 Verified）。
   *  【数组长度 = 结构计数类：槽间恒等；值 = 连续】〔消费〕 */
  tierRankLength: [1.02, 0.98],
  /** rank 起径乘子（与长度同向近等）。工程设定。【数组长度 = 结构计数类：槽间
   *  恒等】〔消费〕 */
  tierRankRadius: [1.02, 0.98],
  /** 层枝起径/主干挂点径。方向 = **密实柱冠由细枝密叶构成**（成株 ≥90% 鳞叶
   *  [3] Verified 的枝级读向 Inferred——近圆柏 0.36 纤细带）；数值 0.35 = 工程
   *  设定。【字段 = 家族共性；值 = 工程设定（方向 Inferred）】〔消费〕 */
  tierBranchRadiusRatio: 0.35,
  /** 顶梢段长/树高。方向 = **圆柱状冠顶钝延**（恒柱状 Verified [1]）；段长占比
   *  0.05 = 工程设定（柱顶钝圆的干顶延伸——通直无点头）；幼态柱状塔形槽升
   *  0.08（塔形顶梢主导强）。【字段 = 家族共性；值 = 工程设定（方向 Verified）】〔消费〕 */
  leaderLengthRatio: 0.05,
  /** 顶梢下垂强度。**零值消费占位 0**（判定 8：单干通直无点头——顶梢专路 = 族内
   *  可选·雪松消费位，密实柱冠第四例不消费）。【族内可选·雪松消费】〔零值消费〕 */
  leaderDroop: 0,
  /** 相邻主层方位交错角。**省略**（判定 1：散生 = rng 任意方位〔双省略族内第四
   *  例〕——层间方位相干由**资产侧拧转谱**承载〔确定性缓转，非本契约位〕）。
   *  【挂点语言身份：槽间恒等】【族内可选·水杉消费——本例省略】〔不适用〕 */
  // tierPhaseStagger: 省略

  // ── 绳状鳞卡挂点（第 3 叶语言族内首个同语言第二成员——零新 SDF）+ 刺卡残留端 ──
  /** 绳卡 SDF 叶元素数。判定 3 **零新 SDF**：绳卡系统复用（族内首个同语言第二
   *  成员）→ 元素数冻结 24（圆柏 SDF 抽象档——相邻鳞叶对合并为绳状单元，真叶
   *  mm 级由 SDF 内部纹理承载；LOD 降档递减派生归 3b 冻结单 24/14/8）。
   *  【叶身份：槽间恒等】；【字段 = 家族共性（主卡 SDF 叶元素数）；值 = 本资产
   *  特有（同语言复用冻结——判定 3 记档）】〔消费〕 */
  rosetteNeedles: 24,
  /** 绳卡尺度域（米，min + rng×span）。**族终值带直采起步 0.24–0.32**（轻轨
   *  Step 2 先验句——conifer-engineering-baseline cardScale.familyBand〔012.5
   *  #12 三代收敛〕；中距「面」质量杠杆②、禁亚像素初值）。**起步值 vs 终值
   *  演进记档**：Step 3 探针 / Step 4 密度校准后更新本注释。【卡尺度域类 = 家族
   *  共性；域值 = 本资产特有（族带直采起步 + 校准回路）】〔消费〕 */
  rosetteCardMin: 0.24,
  rosetteCardSpan: 0.08,
  /** 散生单针卡（幼态梢刺叶）长域（米，min–span rng 抽样——**残留端消费**：
   *  判定 3 刺卡收缩至幼态梢 minority〔NC State juvenile awl Verified [3]——
   *  成株 ≥90% 鳞叶〕；复用圆柏刺卡机制挂幼态梢位）。真刺叶 6–12 mm（种级
   *  承接 juniperus @1.1 Verified）× 近景聚合工程映射 → 0.12–0.20 m（近景
   *  身份细节位——中距无质量贡献，亚像素豁免同圆柏记档）。【叶身份：槽间
   *  恒等】；【族内可选·雪松消费——**本例消费（第三消费者，残留端）**】；
   *  【值 = 本资产特有（种级尺寸承接 Verified × 近景聚合工程映射）】〔消费〕 */
  needleCardLenMin: 0.12,
  needleCardLenSpan: 0.08,
  /** 绳卡轮廓长宽比域（绳状/corded 细长轮廓）。最近缘同系统校准终值带起步
   *  2.0–3.2（圆柏 Step 4 校准带——卡幅与 SDF 绳列占空联动档）；真末级小枝
   *  极细长径比由 SDF 内部承载。【字段 = 家族共性（叶卡轮廓比域）；域值 = 本
   *  资产特有（最近缘校准带起步 + 校准回路）】〔消费〕 */
  needleCardAspectMin: 2.0,
  needleCardAspectSpan: 1.2,
  /** 绳卡挂点位（末两级 L5/L4 每枝）。**最近缘同系统校准终值带起步 13/9**
  *  （圆柏 Step 4 终值——同体量 8 m 级 + 同绳卡系统；密度先验 M25 33.0 起步 +
   *  体量稀释 caveat 见模块头）。【结构计数类：槽间恒等】【工程设定——挂点
   *  采样计划位（族带起步，校准回调）】〔消费〕 */
  clustersL5: 13,
  clustersL4: 9,
  /** 散生刺卡数（L5/L4 逐枝固定计数——rng 无条件消费）。**幼态梢刺叶残留端
   *  1/1**（判定 3：成株 ≥90% 鳞叶〔Verified [3]〕→ 刺卡收缩至圆柏 2/1 之下；
   *  残留身份全槽在位——幼端读向由 slot-1 形态间接暗示，**比例轴缺口记档归
   *  增补后族级复核**〔沿圆柏同位缺口，见模块头〕）。【结构计数类：槽间恒等】
   *  【族内可选·雪松消费——**本例消费（第三消费者）**】；【值 = 工程设定
   *  （残留端定档）】〔消费〕 */
  longShootCardsL5: 1,
  longShootCardsL4: 1,
  /** 簇挂点 t 域下限。**端聚中档 0.20/0.18**（identity 承重：FRPS「小枝密、在
   *  枝端成几相等长之密簇」[1] Verified——簇 ts 分布上移至中外段〔vs 圆柏散布
   *  0.14/0.12〕；与资产侧拧转谱联动为槽差异轴，强拧转槽 0.26/0.24 满档）。
   *  【字段 = 家族共性（挂点采样计划位）；值 = 本资产特有（Spec 端聚读向
   *  Verified × ts 上移工程映射）】〔消费〕 */
  clusterInnerStartL5: 0.2,
  clusterInnerStartL4: 0.18,
  /** 簇级显式剔除抑制。**族校准带起步 0.02**（圆柏/metasequoia Step 4 同步值
   *  ——同卡尺度带直采；最高槽 slot-2 预算适配升 0.03、密端槽降 0.008，见各槽）。
   *  【工程设定——管线抑制位】〔消费〕 */
  clusterMinSeparation: 0.02,
  /** 末级枝长加长乘子。方向 = **小枝密、直伸**（[1][2] Verified——无下垂段
   *  加长读向）→ 近平 1.10（圆柏 1.12 直伸带内）；疏松槽 1.06、高柱 1.12。
   *  【垂帘机制 = 家族共性；乘子 = 工程设定（方向 Verified）】〔消费〕 */
  fringeLengthRatio: 1.1,
  /** 基准密度乘子（slot-0 = 1.0 满基准；密柱身份——疏密轴全槽带 0.85–1.0，
   *  成株 ≥90% 鳞叶密覆 [3] 的参数面投影）。【密度乘子类 = 家族共性；基调 =
   *  工程设定（密柱身份）】〔消费〕 */
  canopyDensity: 1.0,
  /** 层隙观感带。**零端消费 0**（判定 1：**密实无层连续柱冠**——冠体连续无
   *  层隙；零端 = 簇布点连续分布无层间空带——退化消费第四杠杆，水杉/圆柏/
   *  白皮松零端谱系第四数据点）。【字段 = 家族共性（零端谱系）；值 = 本资产
   *  特有（密柱读向 Verified + 判定 1）】〔退化消费〕 */
  tierGapBand: 0,
  /** 簇挂点方位步进。**省略**（判定 1：散生 = rng 方位散布〔双省略族内第四例〕
   *  ——无对生交错叶序挂点律；层间/簇位方位相干由资产侧拧转谱承载，非本位）。
   *  【挂点语言身份：槽间恒等】【族内可选·水杉消费——本例省略】〔不适用〕 */
  // clusterAzimuthStep: 省略

  // ── 浆果状球果账目（双熟度继承 + 熟果色相改写霜蓝——判定 6）──
  /** 结果枝带起点 t。方向 = **小枝腋生小簇**（浆果机制家族共性承接 juniperus
   *  @1.1 §5.2——肉质不开裂/两年熟/异年并存/宿存中量）→ 结果带中外段散布
   *  同机制承接（t ≥ 0.58；值工程映射）。【叶身份：槽间恒等（账位语言）】
   *  【账目机制 = 家族共性（承接）；值 = 本资产特有（机制承接直采）】〔消费〕 */
  coneFruitingZone: 0.58,
  /** 每结果位候选果数。方向 = **2–4 枚腋生小簇**（机制承接 [6] @1.1）→ 候选 3
   *  （簇中值；posHash 零 rng 账目归 3a 几何侧——圆柏法直承）。【结构计数类：
   *  槽间恒等】；【账目机制 = 家族共性；候选值 = 本资产特有（机制承接）】〔消费〕 */
  coneCandidates: 3,
  /** 候选存活比例。全冠量级 = **中量级同性消费**（判定 6 三判据：Spec §5.2 量级
   *  vs 圆柏差 Unknown → 同机制同性消费；圆柏 0.55 直采起步）：keep 0.55。
   *  【叶身份侧：槽间恒等】；【值 = 工程设定（量级 Unknown 的同性承接落位，
   *  Step 3 探针复核）】〔消费〕 */
  coneKeepRatio: 0.55,
  /** 球果尺度域（米）。种级近圆球形径 6–8 mm（机制承接 juniperus @1.1 §5.2
   *  Verified——同种浆果）×1 近真 → 0.006–0.008 ⊂ 域（中距亚像素——近景位
   *  为主中距点彩预期，同圆柏记档）。【叶身份：槽间恒等】；【尺寸域 = 本资产
   *  特有（种级尺寸承接 Verified ×1 映射）】〔消费〕 */
  coneSizeMin: 0.006,
  coneSizeSpan: 0.002,
  /** 两类果并存比（将熟果占比）。**消费**（机制承接：两年熟 → 当年绿幼果 +
   *  翌年霜蓝熟果同树并存〔juniperus @1.1 机制 Verified 承接〕）→ 0.72（霜熟
   *  果主导端；圆柏 0.75 为照片色构成定标、本例无照片证据 → 机制同性工程落位
   *  微降）。【叶身份：槽间恒等】【族内可选·雪松消费——**本例消费（第三消费
   *  者，翌年熟时窗错位同型语义）**】；【值 = 本资产特有（机制承接 Verified +
   *  工程落位）】〔消费〕 */
  coneClassRatio: 0.72,
  /** 主类果表征色（翌年霜熟果）。Spec **「球果蓝色，微被白粉」**（FRPS 龙柏句
   *  原句 [1] Verified）+ NC State "blue, fleshy 'berry'" [3] 同向——**vs 圆柏
   *  暗蓝紫 0x3a3b52：蓝调显强纯调**（判定 6 唯一改写点）→ 0x4f6a9e = 霜蓝
   *  果体表征（**白粉霜层高光归 3b**——分工记档同圆柏）。【叶身份：槽间恒等】；
   *  【表征色语义 = 家族共性（主类果色）；色值 = 本资产特有（Spec Verified
   *  原句 + 工程映射）】〔消费〕 */
  coneColorMature: 0x4f6a9e,
  /** 次类果色（当年绿幼果）。异年并存机制承接（绿幼果 + 霜熟果同树——机制
   *  Verified 承接 [6]）→ 0x567143 = 绿幼果表征。【叶身份：槽间恒等】【族内
   *  可选·雪松消费——**本例消费（第三消费者）**】；【色值 = 本资产特有（机制
   *  承接绿端）】〔消费〕 */
  coneColorYoung: 0x567143,
  /** 宿存中轴色。**零值消费占位**（浆果状肉质果**不开裂整果脱落**〔机制承接
   *  Verified〕——无种鳞散落中轴暴露相；族内可选·雪松消费位，占位色同圆柏
   *  惯例值）。【族内可选·雪松消费】〔零值消费〕 */
  coneAxisColor: 0x4a4438,
  /** 雄（花粉）球花第二器官账目。**省略整组**（判定 6 / 待裁决位 8：**雌株
   *  品系**〔Bean's "Female" Verified [2]〕——雄球花不做，012.3/012.4 同判；
   *  Bean's 反证检查通过）。【族内可选·水杉消费——本例省略】〔不适用〕 */
  // strobili: 省略

  /** 针叶色材质参数（3b 消费；**无两面色差**——鳞叶四列贴枝着生〔NC State
   *  Verified [3]〕，色差来自受光与弱白粉——needleFaceContrast 省略即「无两面
   *  差」语义，同圆柏。全组【叶身份：槽间恒等】。） */
  needleMaterial: {
    /** 受光面（阳面）叶色。Spec §5.1 **鲜绿/翠绿域**（FRPS「后呈翠绿色」[1] +
     *  Bean's "vivid green" [2] + NC State "vivid bluish-green" [3] + [4]「颜色
     *  翠绿」四源同向 Verified）——**vs 圆柏深绿蓝灰霜调 0x64785e：饱和绿
     *  主导、灰霜调弱** → 0x548a58 = 鲜绿亮端工程映射（受光 ramp 同源）。 */
    needleColorSun: 0x548a58,
    /** 荫面叶色（深绿暗端——受光色差 ramp 的暗端）。0x2b5034 = 深绿工程映射
     *  （绿主导暗端——无圆柏灰蓝底）。 */
    needleColorShade: 0x2b5034,
    /** 白粉强度。**弱档消费 0.06**（方向 = **灰霜调弱**〔Spec §5.1 差异结论
     *  Verified 四源——vs 圆柏灰蓝霜调 0.15〕+ 刺叶白粉带种级在位但幼态梢
     *  minority；弱承重在位非零）。【族内可选·雪松消费——**本例消费（第三
     *  消费者，弱档谱系）**】；【值 = 工程设定（Observed 差异读向弱档落位）】。 */
    needleGlaucousBloom: 0.06,
    /** 叶龄梯度强度。Spec §5.1 **「幼嫩时淡黄绿色，后呈翠绿色」**（FRPS 原句
     *  直证梯度 [1] Verified）的域内变体（非季相语义——常绿 default 单卡，
     *  待裁决位 7）；强度 0.26 = 工程（较圆柏 0.22 强——原句直证档）。
     *  【字段 = 家族共性；值 = 工程设定（方向 Verified 原句直证）】。 */
    needleJuvenility: 0.26,
    /** 两面色差强度。**省略**（鳞叶四列贴枝无两面差语义——同圆柏辐射着生
     *  口径；族内可选·水杉消费位，本例省略）。【族内可选·水杉消费——本例
     *  省略】〔不适用〕 */
    // needleFaceContrast: 省略
  },

  /** 树皮材质参数（3b 消费——**第 16 语言种级同型直承**（判定 7：灰-灰褐基调
   * 纵长条片剥落——同种 *J. chinensis* 树皮，kaizuka Spec §5.3 承接 juniperus
   * @1.1 §5.3；FRPS 龙柏段无树皮分述 = 同型承接依据；**单色皮——#26 不触发**
   * 维持预判）。三色种级同型直采 + 单元域 **#8 同源派生**（KAIZUKA_ANCHOR_
   * SCALE.barkUnit*——皮频率沿轴侧；周向频率归 trunk.radial）。全组【叶身份：
   * 槽间恒等】。） */
  bark: {
    /** 条片单元长域（#8 同源派生：7.5 m 锚 × 0.011/0.008 → 0.0825–0.1425——
     *  最近缘同体量带圆柏 0.08–0.16 @8 m 下段收；Spec 无树皮尺寸分述，
     *  工程设定 + 探针复核）。【单元尺度域类 = 家族共性；域值 = 本资产特有
     *  （#8 同源派生 + 工程比率）】 */
    barkPlateMin: KAIZUKA_ANCHOR_SCALE.barkUnitMin,
    barkPlateSpan: KAIZUKA_ANCHOR_SCALE.barkUnitSpan,
    /** 沟深强度。种级同型直承 0.55（圆柏沟脊条状纵走浮雕感中深档 Observed
     *  承接——同种树皮同档）。 */
    barkGrooveDepth: 0.55,
    /** 基色（深灰基调——FRPS「树皮深灰色」种级 Verified 承接）。0x595955 =
     *  深灰工程映射（种级同型直采）。 */
    barkBaseColor: 0x595955,
    /** 单元顶色（脊顶风化灰褐——种级 Observed 承接）。0x786f60 = 灰褐脊顶
     *  工程映射（种级同型直采）。 */
    barkPlateColor: 0x786f60,
    /** 沟色（沟底暗褐深端——种级 Observed 承接）。0x33302b = 暗褐沟底工程
     *  映射（三色 R≥G≥B 灰-灰褐基调——无水杉红褐基调，第 16 语言锁）。 */
    barkGrooveColor: 0x33302b,
  },

  /** 风动两层**两成分**（3b 消费；**树高锚 = totalHeight 同源**——#8 推导源
   *  派生〔逐槽 windAnchorHeight，锚同步轮无独立锚值〕，测试锚断言同源）。
   *  方向依据 = 判定 8（Spec §5.4 承接推导 Inferred）：密实连续柱冠 + 硬质
   *  鳞叶绳状小枝 → **整冠低频小幅摆为主成分** + 末级鳞叶枝细幅微颤（密实
   *  质量体读向——圆柏同判）。**顶梢成分不消费**（密实柱冠无独立顶梢摆证据
   *  ——族内可选·雪松消费位，零占位第四例）。数值 = 工程设定起步（3b 定档
   *  回路开放）。全组【叶身份：槽间恒等】。） */
  wind: {
    windTierAmplitude: 0.02,
    windTierFrequency: 0.32,
    windFringeAmplitude: 0.016,
    windFringeFrequency: 2.0,
    windLeaderAmplitude: 0,
    windLeaderFrequency: 0,
  },

  /** 主干拓扑（径向 12 承载条片 SDF 周向频率奈奎斯特域 + 近景圆度——7.5 m 级
   *  细干〔圆柏 8 m/12 同构档直承〕；环段 12 ≈0.63 m/环与层距 0.59 m 对齐）。
   *  【结构计数类：槽间恒等】；wander 0.015 = **单干通直**（「树干挺直」[4]
   *  Verified——三例最低带）。 */
  trunk: { radial: 12, segs: 12, wander: 0.015 },

  /** 五级枝拓扑（L1 层枝 → L5 末级细枝——散生连续柱冠的逐级分瓦密枝；绳卡
   *  系统同构档直承圆柏预算带）。radial/segs【结构计数类：槽间恒等】；wander/
   *  droop 连续：droop = **紧密直伸链**（小枝密直伸 Verified [1]——末级 0.05
   *  直伸端〔≤0.10 档，近圆柏 0.06〕；单调不降）；wander 主次分级（种级
   *  「直或稍弧曲」承接——末级 0.24 温和散乱端）。数值工程设定（方向
   *  Verified/承接）。 */
  levels: [
    { radial: 7, segs: 7, wander: 0.04, droop: 0 },
    { radial: 6, segs: 5, wander: 0.07, droop: 0.01 },
    { radial: 5, segs: 4, wander: 0.12, droop: 0.02 },
    { radial: 4, segs: 3, wander: 0.18, droop: 0.03 },
    { radial: 4, segs: 2, wander: 0.24, droop: 0.05 },
  ],

  /** 子枝挂点计划（L1→L2 … L4→L5 四过渡级，各 2 挂点〔侧枝 + 末位 1.0 延伸
   *  枝〕——L1–L5 = [20,40,80,160,320] 拓扑来源）。【结构计数类：槽间恒等】；
   *  ts 分布 = **最近缘校准终值带起步**（圆柏 Step 4 外推终值 [0.28,0.32,
   *  0.32,0.34]——8 m 级小树枝链自中外段展开的壳面覆盖档；Step 3 探针复核）；
   *  phaseStep = **π 二分基步进**（散生方位均匀化基步进 + crownAsymmetry rng
   *  抖动散布——判定 1 散生语言的级内表达；弧度口径）。 */
  childPlan: [
    { ts: [0.28, 1.0], phaseStep: Math.PI },
    { ts: [0.32, 1.0], phaseStep: Math.PI },
    { ts: [0.32, 1.0], phaseStep: Math.PI },
    { ts: [0.34, 1.0], phaseStep: Math.PI },
  ],
};

/**
 * slot-1 幼态柱组合（幼态端）：Spec §3 幼树冠形序列 Unknown（零记述——生产锚
 * 中龄、幼态端为边缘相外推）+ NC State juvenile awl 刺叶限幼态期（Verified）。
 * 组合：树高 6.0（生产锚下端——幼龄个体）+ 冠幅 0.24 + 裸干 0.10（幼树下枝
 * 极低枝到地端）+ 膨大 1.06（最弱）+ **柱状塔形相**（FRPS「或柱状塔形」同句
 * 允许相——收顶比 0.68 急收 + 指数 1.45 + 顶梢段 0.08 主导强）+ 层角最贴干
 * （26/13）+ 方位最规整（asymmetry 0.27）+ 端聚最弱（0.16/0.14）+ 垂帘最短
 * （1.06）+ 姿态刚直（wander ×~0.9）。**幼态梢刺叶残留读向最强端**（计数类
 * 恒等不进槽差异——缺口记档归增补后族级复核，见模块头）。**拧转弱档 0.30**
 * （幼龄拧转表达弱——工程设定：强度谱 Unknown，档位语义见
 * KAIZUKA_TWIST_STRENGTH_BY_SLOT 注释）。
 */
const KAIZUKA_SLOT1_PROFILE: ConiferShapeProfile = {
  ...KAIZUKA_SLOT0_PROFILE,
  totalHeight: 6,
  crownWidthRatio: 0.24,
  trunkHeightRatio: 0.1,
  trunkTaperRatio: 0.25,
  trunkFlareRatio: 1.06,
  crownAsymmetry: 0.27,
  tierSpacingJitter: 0.44,
  tierAngleBase: 26,
  tierAngleTop: 13,
  tierAngleJitter: 5,
  tierRadiusTaper: 0.68,
  tierProfileExponent: 1.45,
  leaderLengthRatio: 0.08,
  fringeLengthRatio: 1.06,
  clusterInnerStartL5: 0.16,
  clusterInnerStartL4: 0.14,
  trunk: { radial: 12, segs: 12, wander: 0.013 },
  levels: [
    { radial: 7, segs: 7, wander: 0.036, droop: 0 },
    { radial: 6, segs: 5, wander: 0.065, droop: 0 },
    { radial: 5, segs: 4, wander: 0.11, droop: 0.01 },
    { radial: 4, segs: 3, wander: 0.16, droop: 0.02 },
    { radial: 4, segs: 2, wander: 0.22, droop: 0.04 },
  ],
};

/**
 * slot-2 高柱组合（体量上端）：Spec §尺度锚生产锚 6–9 m 上端（NC State 30 ft
 * ≈9.1 m 域上沿内）。组合：树高 9.0（生产锚上端）+ 冠幅 0.26（窄柱带——高
 * 个体相对收窄）+ 裸干 0.18 + 膨大 1.18（中龄强端 ≤1.2）+ 近等宽满档（收顶比
 * 0.90 + 指数 1.12 近柱体）+ 垂帘 1.12 + 端聚 0.22/0.20 + 抑制 0.03（**最高槽
 * 预算适配**——High 压回 ≤40000，圆柏 slot-2 先例同款处置；密度乘子不动 = 密柱
 * 身份语义不变）。**拧转中偏强 0.55**。
 */
const KAIZUKA_SLOT2_PROFILE: ConiferShapeProfile = {
  ...KAIZUKA_SLOT0_PROFILE,
  totalHeight: 9,
  crownWidthRatio: 0.26,
  trunkHeightRatio: 0.18,
  trunkTaperRatio: 0.3,
  trunkFlareRatio: 1.18,
  crownAsymmetry: 0.31,
  tierSpacingJitter: 0.5,
  tierAngleBase: 31,
  tierAngleTop: 17,
  tierRadiusTaper: 0.9,
  tierProfileExponent: 1.12,
  leaderLengthRatio: 0.04,
  fringeLengthRatio: 1.12,
  clusterInnerStartL5: 0.22,
  clusterInnerStartL4: 0.2,
  clusterMinSeparation: 0.03,
  trunk: { radial: 12, segs: 12, wander: 0.017 },
  levels: [
    { radial: 7, segs: 7, wander: 0.045, droop: 0 },
    { radial: 6, segs: 5, wander: 0.08, droop: 0.01 },
    { radial: 5, segs: 4, wander: 0.13, droop: 0.02 },
    { radial: 4, segs: 3, wander: 0.19, droop: 0.04 },
    { radial: 4, segs: 2, wander: 0.25, droop: 0.06 },
  ],
};

/**
 * slot-3 宽柱端组合（冠幅带上端）：Spec §尺度锚狭圆柱主形 0.2–0.35 带上端
 * （株间栽培/修剪变幅——Spec §6 株内变体带；仍 ⊂ 全柱带，无卵圆/开张端）。
 * 组合：树高 6.5 + 冠幅 0.35（带上端）+ 裸干 0.16 + 膨大 1.14 + 层角稍开张
 * （34/20——宽柱带内最开）+ 方位较散（asymmetry 0.34）+ 微拱 0.03 + 端聚
 * 0.18/0.16 + 垂帘 1.08。**拧转弱档 0.25**（宽柱开张个体——拧转表达弱）。
 */
const KAIZUKA_SLOT3_PROFILE: ConiferShapeProfile = {
  ...KAIZUKA_SLOT0_PROFILE,
  totalHeight: 6.5,
  crownWidthRatio: 0.35,
  trunkHeightRatio: 0.16,
  trunkTaperRatio: 0.29,
  trunkFlareRatio: 1.14,
  crownAsymmetry: 0.34,
  tierSpacingJitter: 0.52,
  tierAngleBase: 34,
  tierAngleTop: 20,
  tierAngleJitter: 7,
  tierRadiusTaper: 0.84,
  tierProfileExponent: 1.2,
  tierPlateArch: 0.03,
  fringeLengthRatio: 1.08,
  clusterInnerStartL5: 0.18,
  clusterInnerStartL4: 0.16,
};

/**
 * slot-4 强拧转柱组合（**identity 强调端**）：FRPS「常有扭转上升之势，小枝密、
 * 在枝端成几相等长之密簇」的满档表达（名源「侧枝螺旋向上抱合生长，仿佛一条
 * 盘旋而上的巨龙」[4]——观感端点；强度谱工程设定起步）。组合：**拧转强档
 * 0.85** + **端聚满档 0.26/0.24**（簇 ts 分布最上移）+ **rank 对内最等长
 * [1.01, 0.99]**（几相等长之密簇的参数面满档）+ 方位最规整（asymmetry 0.26
 * ——拧转相干散布收窄）+ 层角贴干（28/15）+ 树高 7.0 + 冠幅 0.27 + 裸干
 * 0.14。其余维度贴标准（identity 差异集中螺旋轴）。
 */
const KAIZUKA_SLOT4_PROFILE: ConiferShapeProfile = {
  ...KAIZUKA_SLOT0_PROFILE,
  totalHeight: 7,
  crownWidthRatio: 0.27,
  trunkHeightRatio: 0.14,
  trunkTaperRatio: 0.27,
  trunkFlareRatio: 1.1,
  crownAsymmetry: 0.26,
  tierSpacingJitter: 0.46,
  tierAngleBase: 28,
  tierAngleTop: 15,
  tierAngleJitter: 5,
  tierRankLength: [1.01, 0.99],
  tierRankRadius: [1.01, 0.99],
  clusterInnerStartL5: 0.26,
  clusterInnerStartL4: 0.24,
};

/**
 * slot-5 劲直窄柱组合（拧转弱端对照）：「枝条向上直展」的劲直极端对照相
 * （Spec 原句直展端——拧转「常有」非恒有，弱端个体存在；工程设定）。组合：
 * **拧转近零弱档 0.15** + 极窄冠幅 0.22（带下端）+ 树高 8.0 + 裸干 0.13 +
 * 膨大 1.08 + 近等宽满档（0.90/1.10 近柱体）+ 层角贴干（27/14）+ 端聚弱
 * （0.17/0.15）+ 垂帘 1.08。与 slot-4 构成拧转谱两端对照。
 */
const KAIZUKA_SLOT5_PROFILE: ConiferShapeProfile = {
  ...KAIZUKA_SLOT0_PROFILE,
  totalHeight: 8,
  crownWidthRatio: 0.22,
  trunkHeightRatio: 0.13,
  trunkTaperRatio: 0.26,
  trunkFlareRatio: 1.08,
  crownAsymmetry: 0.29,
  tierSpacingJitter: 0.48,
  tierAngleBase: 27,
  tierAngleTop: 14,
  tierRadiusTaper: 0.9,
  tierProfileExponent: 1.1,
  leaderLengthRatio: 0.04,
  fringeLengthRatio: 1.08,
  clusterInnerStartL5: 0.17,
  clusterInnerStartL4: 0.15,
};

/**
 * slot-6 丰满密柱组合（密端）：密实连续柱冠的密端（成株 ≥90% 鳞叶密覆 [3]
 * 的满档——「密柱」身份读向的密端）。组合：canopyDensity 1.0（满基准同
 * slot-0——密端以抑制/内移差异化）+ 簇抑制最低（**0.008 近零**：仅剔近正重合
 * 堆叠位，圆柏密端同款处置）+ 簇内移（0.18/0.16——自中内段布满）+ 树高 7.0 +
 * 冠幅 0.30（密簇体量）+ 裸干 0.13（枝到地端）+ 膨大 1.16。**拧转中档 0.50**
 * （同锚——密端只差异密度面）。
 */
const KAIZUKA_SLOT6_PROFILE: ConiferShapeProfile = {
  ...KAIZUKA_SLOT0_PROFILE,
  totalHeight: 7,
  crownWidthRatio: 0.3,
  trunkHeightRatio: 0.13,
  trunkFlareRatio: 1.16,
  crownAsymmetry: 0.3,
  tierAngleBase: 29,
  tierAngleTop: 16,
  tierRadiusTaper: 0.87,
  tierProfileExponent: 1.16,
  clusterMinSeparation: 0.008,
  clusterInnerStartL5: 0.18,
  clusterInnerStartL4: 0.16,
};

/**
 * slot-7 疏松柱组合（疏端）：密实谱系的相对疏端（株间密度变幅——Spec §6 株内
 * 变体带；仍 ⊂ 密柱带 ≥0.85）。组合：canopyDensity 0.85（密柱身份下限锁）+
 * 簇抑制升（**0.04** 疏端档）+ 簇外移（0.22/0.20——外段受光集中）+ 树高 6.5 +
 * 冠幅 0.32（疏冠开阔端）+ 裸干 0.19（净干抬升）+ 膨大 1.10 + 垂帘 1.06 +
 * 方位最散（0.35）+ 层角 32/18。**拧转中档 0.45**（疏端微降）。
 */
const KAIZUKA_SLOT7_PROFILE: ConiferShapeProfile = {
  ...KAIZUKA_SLOT0_PROFILE,
  totalHeight: 6.5,
  crownWidthRatio: 0.32,
  trunkHeightRatio: 0.19,
  trunkFlareRatio: 1.1,
  crownAsymmetry: 0.35,
  tierAngleBase: 32,
  tierAngleTop: 18,
  tierRadiusTaper: 0.85,
  tierProfileExponent: 1.18,
  fringeLengthRatio: 1.06,
  canopyDensity: 0.85,
  clusterMinSeparation: 0.04,
  clusterInnerStartL5: 0.22,
  clusterInnerStartL4: 0.2,
};

/**
 * 形态槽路由表：索引 = shapeSlot（八槽差量语法沿族先例——slot-1…7 以 slot-0
 * 锚点为底展开定义；方向名仅为标签，槽身份 = 多维取值整体组合 + 资产侧拧转
 * 谱 KAIZUKA_TWIST_STRENGTH_BY_SLOT 同索引联动）。8 槽主轴覆盖（判定 1/2 ⊂
 * Spec 域）：树高 6.0–9.0 ⊂ 生产锚 6–9 × 冠幅比 0.22–0.35 ⊂ **全柱带 0.2–0.35
 * 恒定**（判定 2：无卵圆端/开张端 slot——Spec 无记述零发明）× 拧转强度弱/中/
 * 强三档（资产侧主轴——工程设定起步）× 幼态梢刺叶残留（**计数类恒等不进槽
 * 差异**——缺口记档归增补后族级复核，见模块头）× 果量（账目叶身份全槽恒等
 * ——中量级同性消费，无连续位非缺口〔契约有意归叶身份〕）× 裸干 0.10–0.19 ⊂
 * 族带 0.1–0.2；**层数轴因结构计数类跨槽恒等不进槽差异**（全槽 tierCount 10
 * ——表观差异由层距/展幅连续参数承载，缺口候选归增补后族级复核，三先例同位）。
 * **结构计数类**（tierCount / tierBranchCount / trunk·levels radial·segs /
 * childPlan / clustersL5·L4 / longShootCardsL5·L4 / coneCandidates / tierRank*
 * 数组长度）与**叶身份类**（绳卡元素数与尺度域 / 刺卡长域与轮廓比域 / 球果
 * 组 / needleMaterial / bark / wind / 挂点语言位〔双省略即散生 rng 语言〕）
 * 由差量展开继承**逐位恒等**（皮面数恒等 16808 与 rng 消费次数恒等的结构性
 * 保证）；槽差异全部落连续形态参数 + 拧转谱（确定性常数——零 rng）。morphSeed
 * 路由见 assets/asset_tree_kaizuka.asset（Step 3 交付）。
 */
export const KAIZUKA_SHAPE_PROFILES: ConiferShapeProfile[] = [
  KAIZUKA_SLOT0_PROFILE,
  KAIZUKA_SLOT1_PROFILE,
  KAIZUKA_SLOT2_PROFILE,
  KAIZUKA_SLOT3_PROFILE,
  KAIZUKA_SLOT4_PROFILE,
  KAIZUKA_SLOT5_PROFILE,
  KAIZUKA_SLOT6_PROFILE,
  KAIZUKA_SLOT7_PROFILE,
];
