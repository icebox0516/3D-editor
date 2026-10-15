/**
 * tests/runtime/procedural/tree/gardeniaShapeSlots.test.ts —— 栀子 8 槽形态
 * 向量表参数面自检测试（T014.10 Step 2，分件组织对称 euonymus/…/cercis
 * ShapeSlots 先例；**本文件 = 参数面自检**：51 字段核对 + 模块头算术摘要 vs
 * 数据行一致性 + 拓扑展开（皮面数等）+ heightDomain 消费主窗 + **w/h 本资产
 * 裁定谱带锁 [0.88, 1.14] ⊆ 族工程带 [0.74, 1.22] 无越带槽**（裁定 8——
 * NC State 高幅同带 ≈1）+ 双卡分源 schema 封闭 + 色锚单源 DAG（十键）——
 * tree workflow §Step 2 纪律，拦截笔误类缺陷〔012.1 childPlan 笔误实证〕。
 * 几何构建类断言〔皮面实测 / 确定性双建 / 资产路由一致 / 槽间真实差异 /
 * 双卡分源 rng 恒等涌现面〕归 Step 3a 的 Structure / Lod 分件。
 *
 * 覆盖（零 mock——纯配置断言，GARDENIA_SHAPE_PROFILES 八槽 +
 * GARDENIA_CARD_PRESETS 双卡分源切换表 + GARDENIA_PRESET_COLOR_ANCHORS
 * 色锚 = config 雏形的参数面锁）：
 * - **51/51 纯消费核对（定稿后第八例——稳定性第九轮续证）**：契约 9 接口
 *   51 声明属性逐位可寻址（槽 profile 侧 46 = 35 扁平 + stemMaterial 2 +
 *   stems 3 + levels 4 + childPlan 2；preset 维 5 = envelopeType +
 *   shearedSurface + 剪切面 3）——零字段增删/改名的配置侧锁；
 * - 拓扑展开一致性（**4 级链族默认**——常绿密圆冠多干自由分枝）：childPlan×
 *   basalStemCount 展开枝级 [6, 12, 24, 48, 96]（2/2/2/2 均匀叉）、簇位 432
 *   （L3 48×3 + L4 96×3——末两级挂簇）、卡候选 3888（双卡分源共用 K=9 对列
 *   卡）、皮面 3180（基盖 per 干 + 管面公式复算）——与模块头算术摘要逐项
 *   一致；High 总面结构性上限 10956 ≤ 灌木带 20000（100% 存活最坏情形——
 *   双卡分源共享同一结构性保证，不依赖实测）；
 * - 结构计数跨槽恒等（伪差异禁止——配置侧锁）：basalStemCount、stems/
 *   levels radial/segs、childPlan、簇位数、每簇卡候选 K、stemRank 数组长度
 *   与叶身份类（对列卡尺寸/长宽比域、stemMaterial）逐位同 slot-0；
 *   canopyDensity ≤ 1；childPlan 不变式（ts 升序 + 末位 1.0 延伸枝 +
 *   **phaseStep = π 对生二列**——族内对生第三成员〔euonymus → viburnum →
 *   本例〕；**首过渡 ts = 0.18 近地面密丛段**〔euonymus 同值承接〕）；
 * - heightDomain 消费主窗（Step 1 裁定 8）：8 槽域 ⊆ [0.6, 2.0]m 工程主窗
 *   （双志书 0.3–3m × NC State 1.2–2.4m 园艺典型的交集工程窗）；slot-0 域
 *   中值 = 锚 1.3；体量轴槽分离（slot-4 域上界 < slot-0 域下界 < slot-5 域
 *   下界）；
 * - **w/h 本资产裁定谱带锁 [0.88, 1.14]**（裁定 8——NC State 高幅同带 ≈1 +
 *   照片近等-微高；谱 ⊆ 族工程带 [0.74, 1.22] **无越带槽**）；开展端 >
 *   标准锚 > 直立窄端序；
 * - 密圆冠谱系锁（slot-0 stemLean 8–15°：rosa 5–13° 直立圆整 ↔
 *   rhododendron 7–14° 开张 ↔ camellia 9–16° 密圆冠 M14 之间的 M8 档 +
 *   stemCurve 0.32 微拱）；
 * - 双卡分源字段可寻址（default 盛花 ∥ foliage 纯叶两卡源位在 config 中可
 *   寻址——preset 维槽外恒定）：切换表恰 default/foliage 两态；**两态包络恒
 *   natural**（花相类 preset 经卡内容分源不改包络——契约 doc 泛化句消费实证
 *   第八例；无 clipped〔裁定 6/9/7〕）；shearedSurface 两态零占位；**schema
 *   封闭**（切换表无任何结构计数/候选数字段——双卡源 rng 消费恒等的结构性
 *   保证）；槽 profile 不含双形位；
 * - 对列革质叶卡域 Spec 对账（裁定 4）：卡宽域 = 0.04–0.08（真叶幅宽 2–5cm
 *   × ≈2 家族单叶映射——对生对组织合并，euonymus 对列卡首例口径；中大卡档
 *   ）逐位一致；卡长宽比 ⊆ [1.9, 2.6]（真叶 5–12 ÷ 2–5cm 配对推断带中段
 *   ——长圆状披针/倒卵状长圆/椭圆纵长主形）；**K = 9 奇数 = 4 对生对叶列
 *   （j0–7）+ 顶位 1 花位（j8）**（Mid 掩码 j%2<1 下 j = K−1 = 8 恒入选 =
 *   花身份 Mid 延续的结构位——nandina K3 / hibiscus K9 / rosa K7 /
 *   rhododendron K9 同判例第五例；**K 按叶幅负调**：euonymus K12 小叶 ↔
 *   viburnum K8 大叶——5–12cm 中大卡带内取 9）；簇半径与卡半宽共带（卡贴
 *   挂点）；**全枝散生中段挂点锁**（clusterInnerStart 0.34/0.40——euonymus
 *   密生内布 0.28/0.24 ↔ camellia 全枝散生 0.36/0.42 的中段偏内）；
 * - 密度轴槽差量：密丛带 0.80–0.95 + 账目存活率 ∈ (0,1] + 簇距换算档全槽
 *   ⊆ [0.10, 0.14]（中卡簇尺度换算带）；
 * - 枝干色组：嫩端绿与老端灰两色恒定且互异（**两段谱两端——无中段**〔
 *   裁定 6 第十式——嫩端绿非红紫不触发 rosa 三段〕）；
 * - **色锚单源 DAG（十键冻结表）**：leaf + 花谱两端白主/乳黄转色 + 白蕾 +
 *   绿萼 + 柱头黄 + 皮两段谱 twig/oldStem + crown 双行 blossom/foliage；
 *   twig/oldStem = 槽 profile stemMaterial 单源再导出（DAG 上游一致性）；
 *   两段谱两色互异；叶绿与族内九绿底逐位互异（同绿对教训锁——九成员全
 *   表）；花谱结构合法性（白端最亮主读向 + 乳黄转色端互异——人口层时序场
 *   的两端锚）；crown 双行互异（**白花疏布混相端明度 > foliage 端**——白点
 *   提亮读向 + 双 G 主相——观花子域白花首例的冠色行人口）。
 */
import { describe, expect, it } from 'vitest';
import {
  GARDENIA_CARD_PRESETS,
  GARDENIA_PRESET_COLOR_ANCHORS,
  GARDENIA_SHAPE_PROFILES,
} from '../../../../src/runtime/procedural/tree/gardenia/gardeniaShapeProfile';
import type { ShrubShapeProfile } from '../../../../src/runtime/procedural/tree/shrub/shrubShapeProfile';

/** 枝级展开：branches[0] = 基干数；逐级 × childPlan[i].ts.length（首过渡 = 干→L1
 *  ——**4 级链**：branches = [干, L1, L2, L3, L4]） */
function levelBranches(p: ShrubShapeProfile): number[] {
  const counts: number[] = [p.basalStemCount];
  for (const plan of p.childPlan) {
    counts.push(counts[counts.length - 1]! * plan.ts.length);
  }
  return counts;
}

/** 皮面数 = 基盖（per 干 stems.radial）+ 基干管面（干数×radial×segs×2）+ 逐级枝管面
 *  （枝数×radial×segs×2）——多干基盘的拓扑展开口径（branches[i+1] 对 levels[i]） */
function skinFaces(p: ShrubShapeProfile, branches: number[]): number {
  let total = p.basalStemCount * p.stems.radial;
  total += p.basalStemCount * p.stems.radial * p.stems.segs * 2;
  p.levels.forEach((level, i) => {
    total += branches[i + 1]! * level.radial * level.segs * 2;
  });
  return total;
}

/** 簇位数 = 次末级（L3）枝数×clustersL3 + 末级（L4）枝数×clustersL4（末两级
 *  挂簇——4 级链下末两级 = L3/L4：branches[3] → clustersL3 / branches[4] →
 *  clustersL4 的实例映射） */
function clusterSites(p: ShrubShapeProfile, branches: number[]): number {
  return branches[3]! * p.clustersL3 + branches[4]! * p.clustersL4;
}

/** 契约槽 profile 侧 35 扁平字段清单（9 接口 51 声明属性中的三个 extends 组——
 *  ShrubClumpProfile 11 + ShrubEnvelopeProfile 5 + ShrubFoliageProfile 19） */
const FLAT_FIELDS = [
  // ShrubClumpProfile（11）
  'heightDomain', 'basalStemCount', 'basalOriginRadius', 'stemLeanMin', 'stemLeanSpan',
  'stemCurve', 'clumpCenterHeight', 'branchDensityFloor', 'clumpAsymmetry',
  'stemRankLength', 'stemRankRadius',
  // ShrubEnvelopeProfile（5）
  'envelopeWidthRatio', 'envelopeTopBias', 'envelopeShellStart', 'envelopeCoreStart',
  'envelopeCoreFloor',
  // ShrubFoliageProfile（19）
  'canopyDensity', 'cardKeepRatio', 'channelRadius', 'channelLengthRatio',
  'clustersL3', 'clustersL4', 'clusterInnerStartL3', 'clusterInnerStartL4',
  'clusterRadiusMin', 'clusterRadiusSpan', 'clusterRadiusScaleL3',
  'clusterRadiusLengthCap', 'clusterMinSeparation', 'clusterLeavesL3',
  'clusterLeavesL4', 'leafWidthMin', 'leafWidthSpan', 'leafAspectMin', 'leafAspectSpan',
] as const;

describe('51/51 纯消费核对（契约定稿后第八例——9 接口 51 声明属性逐位可寻址，零字段增删）', () => {
  it('槽 profile 侧 46：35 扁平字段恰集 + stemMaterial 2 + stems 3 + levels 逐项 4 + childPlan 逐项 2（4 级链）', () => {
    const anchor = GARDENIA_SHAPE_PROFILES[0]!;
    const keys = Object.keys(anchor);
    // 39 顶层键 = 35 扁平 + 4 嵌套组引用（stemMaterial / stems / levels / childPlan）
    expect(keys.length, 'slot-0 顶层键数应 = 39（35 扁平 + 4 组）').toBe(39);
    const flat = keys.filter((k) => !['stemMaterial', 'stems', 'levels', 'childPlan'].includes(k));
    expect([...flat].sort(), '35 扁平字段应与契约三 extends 组字段名恰集一致（零增删/改名）').toEqual(
      [...FLAT_FIELDS].sort(),
    );
    expect(Object.keys(anchor.stemMaterial).sort(), 'stemMaterial 应恰 2 键（twigColor/oldStemColor）').toEqual(
      ['oldStemColor', 'twigColor'],
    );
    expect(Object.keys(anchor.stems).sort(), 'stems 应恰 3 键（radial/segs/wander）').toEqual(
      ['radial', 'segs', 'wander'],
    );
    for (const level of anchor.levels) {
      expect(Object.keys(level).sort(), 'levels 逐项应恰 4 键（radial/segs/wander/arch）').toEqual(
        ['arch', 'radial', 'segs', 'wander'],
      );
    }
    for (const plan of anchor.childPlan) {
      expect(Object.keys(plan).sort(), 'childPlan 逐项应恰 2 键（ts/phaseStep）').toEqual(
        ['phaseStep', 'ts'],
      );
    }
    // 46 = 35 扁平 + stemMaterial 2 + stems 3 + levels 单条目 4 键 + childPlan 单条目
    // 2 键（契约 ShrubShapeProfile 槽侧声明属性全消费——键位口径非出现次数）
    const consumed = flat.length + 2 + 3 + 4 + 2;
    expect(consumed, '槽 profile 侧消费属性计应 = 46').toBe(46);
  });

  it('preset 维 5：切换表 2 键 + 剪切面 3 键（合计 51 = 46 + 5）', () => {
    for (const id of ['default', 'foliage'] as const) {
      const sw = GARDENIA_CARD_PRESETS[id];
      expect(Object.keys(sw).sort(), `${id} 切换表应恰 2 键`).toEqual(['envelopeType', 'shearedSurface']);
      expect(Object.keys(sw.shearedSurface).sort(), `${id} 剪切面组应恰 3 键`).toEqual(
        ['shearCenterRatio', 'shearFuzz', 'shearRadiusRatio'],
      );
    }
    expect(46 + 5, '契约 9 接口 51 声明属性全消费').toBe(51);
  });
});

describe('拓扑展开与算术摘要一致性（模块头账目 vs 数据行——笔误拦截；4 级链族默认）', () => {
  it('枝级 [6,12,24,48,96]、簇位 432、卡候选 3888、皮面 3180、High 结构性上限 10956 ≤ 灌木带 20000', () => {
    const anchor = GARDENIA_SHAPE_PROFILES[0]!;
    const branches = levelBranches(anchor);
    expect(branches, 'childPlan×basalStemCount 展开应与模块头摘要一致（6 干 × 2/2/2/2——4 级链）').toEqual([
      6, 12, 24, 48, 96,
    ]);
    const sites = clusterSites(anchor, branches);
    expect(sites, '簇位数应与模块头摘要一致（L3 48×3 + L4 96×3——末两级挂簇）').toBe(432);
    // K = 双卡分源共用候选数：L3/L4 每簇卡候选必须相等（「同槽同消费次数」的卡源间恒等面）
    expect(anchor.clusterLeavesL3, 'K 应 L3/L4 相等（双卡分源共用候选流）').toBe(anchor.clusterLeavesL4);
    const candidates = sites * anchor.clusterLeavesL3;
    expect(candidates, '卡候选总数应与模块头摘要一致（432×K=9——双卡分源共用）').toBe(3888);
    const faces = skinFaces(anchor, branches);
    expect(faces, '皮面数应与模块头摘要一致（基盖 per 干 6×6 + 管面和——segs 5 体量档）').toBe(3180);
    const worstCaseHigh = faces + candidates * 2;
    expect(worstCaseHigh, 'High 总面结构性上限（皮 + 候选×2，100% 存活最坏情形）应与模块头摘要一致').toBe(10956);
    expect(worstCaseHigh, '结构性上限应 ≤ 灌木 LOD 带 High 20000（§5.2 灌木行——实测锁定归 3a/3c）').toBeLessThanOrEqual(20000);
  });

  it('4 级链锁（常绿密圆冠多干自由分枝——4 级链族默认）：全槽 levels = childPlan = 4 级', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = GARDENIA_SHAPE_PROFILES[slot]!;
      expect(p.levels.length, `slot-${slot} levels 应 = 4（4 级链族默认）`).toBe(4);
      expect(p.childPlan.length, `slot-${slot} childPlan 应 = levels 级数（4）`).toBe(p.levels.length);
    }
  });

  it('childPlan 不变式：ts 升序 + 末位 1.0（延伸延续枝）+ phaseStep = π 对生二列（非黄金角互生）；首过渡 ts = 0.18 近地面密丛段（常绿密圆冠下段带）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = GARDENIA_SHAPE_PROFILES[slot]!;
      for (const plan of p.childPlan) {
        const sorted = [...plan.ts].sort((a, b) => a - b);
        expect(plan.ts, `slot-${slot} ts 应升序`).toEqual(sorted);
        expect(plan.ts[plan.ts.length - 1]!, `slot-${slot} ts 末位应 = 1.0（延伸延续枝）`).toBe(1);
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 > 0`).toBeGreaterThan(0);
        // 对生二列方位律：π = 180° 步进（栀子「叶对生」FRPS＝FOC "opposite"＝NC State
        // Opposite/Whorled 三源——族内对生第三成员 vs euonymus/viburnum π 先例）
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 = π（对生叶序级内方位律——对列卡第三例）`).toBeCloseTo(Math.PI, 10);
      }
      // 首过渡近地面密丛段 = 干→L1 常绿密圆冠下段带（族谱系：euonymus 0.18 近地面
      // 密丛同值承接 ↔ rhododendron 0.22 中低位 ↔ rosa 0.30 中下位）
      expect(p.childPlan[0]!.ts[0]!, '首过渡 ts 首值应为近地面密丛段（≤ 0.20——euonymus 同段）').toBeLessThanOrEqual(0.2);
      expect(p.childPlan[0]!.ts[0]!, '首过渡 ts 首值应为近地面密丛段（≥ 0.14——族谱系下界段）').toBeGreaterThanOrEqual(0.14);
    }
    expect(GARDENIA_SHAPE_PROFILES[0]!.childPlan[0]!.ts[0]!, 'slot-0 首过渡 ts 应 = 0.18（模块头摘要）').toBeCloseTo(0.18, 10);
  });
});

describe('结构计数跨槽恒等 + heightDomain 消费主窗 + w/h 裁定谱带（伪差异禁止——配置侧锁）', () => {
  it('结构计数类与叶身份类全槽逐位同 slot-0：basalStemCount / radial·segs / childPlan / 簇位数 / K / stemRank 数组长度 / 对列卡域 / stemMaterial', () => {
    const anchor = GARDENIA_SHAPE_PROFILES[0]!;
    for (let slot = 0; slot < 8; slot++) {
      const p = GARDENIA_SHAPE_PROFILES[slot]!;
      expect(p.basalStemCount, `slot-${slot} 干数应跨槽恒等（结构计数类）`).toBe(anchor.basalStemCount);
      expect(p.stems.radial).toBe(anchor.stems.radial);
      expect(p.stems.segs).toBe(anchor.stems.segs);
      for (let li = 0; li < 4; li++) {
        expect(p.levels[li]!.radial, `slot-${slot} L${li + 1} radial 应跨槽恒等`).toBe(anchor.levels[li]!.radial);
        expect(p.levels[li]!.segs).toBe(anchor.levels[li]!.segs);
      }
      expect(p.childPlan, `slot-${slot} childPlan 应跨槽恒等（结构计数类）`).toEqual(anchor.childPlan);
      expect(p.clustersL3).toBe(anchor.clustersL3);
      expect(p.clustersL4).toBe(anchor.clustersL4);
      expect(p.clusterLeavesL3, `slot-${slot} K 应跨槽恒等（结构计数类）`).toBe(anchor.clusterLeavesL3);
      expect(p.clusterLeavesL4).toBe(anchor.clusterLeavesL4);
      expect(p.stemRankLength, `slot-${slot} stemRankLength 数组长度应跨槽恒等`).toHaveLength(anchor.stemRankLength.length);
      // 叶身份类（槽间不动——叶与枝干身份）
      expect(p.leafWidthMin, `slot-${slot} 卡宽域下限应跨槽恒等（叶身份类）`).toBe(anchor.leafWidthMin);
      expect(p.leafWidthSpan).toBe(anchor.leafWidthSpan);
      expect(p.leafAspectMin).toBe(anchor.leafAspectMin);
      expect(p.leafAspectSpan).toBe(anchor.leafAspectSpan);
      expect(p.stemMaterial, `slot-${slot} 枝干色组应跨槽恒等（叶身份类）`).toEqual(anchor.stemMaterial);
      expect(p.canopyDensity, `slot-${slot} canopyDensity 应 ≤ 1`).toBeLessThanOrEqual(1);
      expect(p.cardKeepRatio, `slot-${slot} 存活率应 ∈ (0, 1]`).toBeGreaterThan(0);
      expect(p.cardKeepRatio).toBeLessThanOrEqual(1);
    }
  });

  it(`heightDomain 消费主窗：8 槽域 ⊆ [0.6, 2.0]m（双志书 0.3–3m × NC State 1.2–2.4m 园艺典型的交集工程窗——裁定 8）；slot-0 域中值 = 锚 1.3；体量轴槽分离（slot-4 上界 < slot-0 下界 < slot-5 下界）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const [min, span] = GARDENIA_SHAPE_PROFILES[slot]!.heightDomain;
      expect(min, `slot-${slot} 域下限应 ≥ 工程主窗下界 0.6`).toBeGreaterThanOrEqual(0.6);
      expect(min! + span!, `slot-${slot} 域上限应 ≤ 工程主窗上界 2.0`).toBeLessThanOrEqual(2.0);
    }
    const s0 = GARDENIA_SHAPE_PROFILES[0]!.heightDomain;
    expect(s0[0]! + s0[1]! / 2, 'slot-0 域中值应 = 锚 1.3').toBeCloseTo(1.3, 6);
    const s4 = GARDENIA_SHAPE_PROFILES[4]!.heightDomain;
    const s5 = GARDENIA_SHAPE_PROFILES[5]!.heightDomain;
    expect(s4[0]! + s4[1]!, 'slot-4 域上界应 < slot-0 域下界（体量轴槽分离）').toBeLessThan(s0[0]!);
    expect(s0[0]!, 'slot-0 域下界应 < slot-5 域下界（体量轴槽分离）').toBeLessThan(s5[0]!);
  });

  it(`w/h 本资产裁定谱带锁 [0.88, 1.14] ⊆ 族工程带 [0.74, 1.22] 无越带槽（裁定 8——NC State 高幅同带 ≈1 + 照片近等-微高）；开展端 > 标准锚 > 直立窄端序`, () => {
    const wh = GARDENIA_SHAPE_PROFILES.map((p) => p.envelopeWidthRatio);
    for (let slot = 0; slot < 8; slot++) {
      expect(wh[slot]!, `slot-${slot} 配置 w/h 应 ⊆ 裁定谱带 [0.88, 1.14]`).toBeGreaterThanOrEqual(0.88);
      expect(wh[slot]!, `slot-${slot} 配置 w/h 应 ⊆ 裁定谱带 [0.88, 1.14]（族工程带内——无越带槽）`).toBeLessThanOrEqual(1.14);
    }
    expect(wh[2]!, '开展宽端应 > 标准锚（冠形轴序）').toBeGreaterThan(wh[0]!);
    expect(wh[0]!, '标准锚应 > 直立窄端（冠形轴序）').toBeGreaterThan(wh[1]!);
    expect(wh[0]!, 'slot-0 应 = 密圆冠主锚 1.02（高幅同带 ≈1）').toBeCloseTo(1.02, 10);
  });

  it('密圆冠谱系锁（slot-0 stemLean 8–15° + stemCurve 0.32 微拱——rosa 5–13° 直立圆整 ↔ rhododendron 7–14° 开张 ↔ camellia 9–16° 密圆冠 M14 之间的 M8 档）+ 密度轴槽差量（密丛带 0.80–0.95 + 簇距换算档 ⊆ [0.10, 0.14]）', () => {
    const s0 = GARDENIA_SHAPE_PROFILES[0]!;
    expect(s0.stemLeanMin).toBe(8);
    expect(s0.stemLeanMin + s0.stemLeanSpan, 'slot-0 干倾角域上界应 = 15°（密圆冠谱 M8 档）').toBe(15);
    expect(s0.stemCurve).toBeCloseTo(0.32, 10);
    for (let slot = 0; slot < 8; slot++) {
      const p = GARDENIA_SHAPE_PROFILES[slot]!;
      expect(p.canopyDensity, `slot-${slot} canopyDensity 应 ⊂ 密丛带 [0.80, 0.95]（槽 6/7 显式覆写端）`).toBeGreaterThanOrEqual(0.8);
      expect(p.canopyDensity).toBeLessThanOrEqual(0.95);
      expect(p.clusterMinSeparation, `slot-${slot} 簇抑制应 ⊆ [0.10, 0.14] 中卡换算带`).toBeGreaterThanOrEqual(0.1);
      expect(p.clusterMinSeparation).toBeLessThanOrEqual(0.14);
    }
  });
});

describe('双卡分源字段可寻址与 schema 封闭（default 盛花 ∥ foliage 纯叶——preset 维槽外恒定）', () => {
  it('切换表恰 default/foliage 两态 + 两态包络恒 natural（花相类 preset 经卡内容分源不改包络——消费实证第八例）+ shearedSurface 两态零占位 + schema 封闭（无任何结构计数/候选数字段——K 不进卡分源表 = 双卡源 rng 消费恒等的结构性保证）+ 槽 profile 不含双形位', () => {
    expect(Object.keys(GARDENIA_CARD_PRESETS).sort()).toEqual(['default', 'foliage']);
    for (const id of ['default', 'foliage'] as const) {
      const sw = GARDENIA_CARD_PRESETS[id];
      expect(Object.keys(sw).sort(), `${id} 卡分源开关键应封闭`).toEqual(['envelopeType', 'shearedSurface']);
      expect(sw.envelopeType, `${id} 包络应恒 natural（卡内容分源不改包络）`).toBe('natural');
      expect(Object.keys(sw.shearedSurface).sort(), `${id} 剪切面组键应封闭`).toEqual([
        'shearCenterRatio',
        'shearFuzz',
        'shearRadiusRatio',
      ]);
      for (const v of Object.values(sw.shearedSurface)) {
        expect(v, `${id} 剪切面数值应为零占位——任何 ≥1 整数计数（K/簇位/干数）进表即红`).toBe(0);
      }
    }
    expect(GARDENIA_CARD_PRESETS.foliage, 'foliage 与 default 包络位应逐字段相同（卡内容分源零包络差异）').toEqual(
      GARDENIA_CARD_PRESETS.default,
    );
    expect('envelopeType' in GARDENIA_SHAPE_PROFILES[0]!, '槽 profile 不应含双形位（preset 维槽外恒定）').toBe(false);
  });
});

describe('对列革质叶卡域 Spec 对账（裁定 4——工程主域 5–12 × 2–5cm × ≈2 家族单叶映射 + 全枝散生中段挂点）', () => {
  it('卡宽域 = 0.04–0.08（真叶幅宽 2–5cm × ≈2 家族映射——对生对组织合并，euonymus 对列卡首例口径；中大卡档）+ 长宽比 ⊆ [1.9, 2.6]（长圆状披针/倒卵状长圆/椭圆纵长主形）+ K = 9 奇数（4 对生对 + 顶位 1 花位——花位 Mid 掩码延续的结构位）+ 簇半径与卡半宽共带（卡贴挂点）', () => {
    const p = GARDENIA_SHAPE_PROFILES[0]!;
    expect([p.leafWidthMin, p.leafWidthMin + p.leafWidthSpan], '卡宽域应 = [0.04, 0.08]（中大卡档——euonymus 0.04–0.06 小卡 ↔ viburnum 0.09–0.16 大卡之间）').toEqual([0.04, 0.08]);
    expect(p.leafAspectMin, '长宽比下限应 ≥ 1.9').toBeGreaterThanOrEqual(1.9);
    expect(p.leafAspectMin + p.leafAspectSpan, '长宽比上限应 ≤ 2.6（纵长主形配对推断带中段）').toBeLessThanOrEqual(2.6);
    expect(p.clusterLeavesL3, 'K 应 = 9（对列革质叶卡——K 按叶幅负调：euonymus K12 小叶 ↔ viburnum K8 大叶带内取 9）').toBe(9);
    expect(p.clusterLeavesL3 % 2, 'K 应为奇数（Mid 掩码 j%2<1 下 j = K−1 恒入选 = 花身份 Mid 延续——朵人恒 1 顶位花位）').toBe(1);
    // K = 9 = 4 对生对叶列（j0–7）+ 顶位 1 花位（j8）——对生叶序 + 枝顶单生的结构读向
    expect((p.clusterLeavesL3 - 1) % 2, 'K−1 应为偶数（j0–7 = 4 对生对 + j8 顶位花位/顶位单叶）').toBe(0);
    const leafHalfMax = (p.leafWidthMin + p.leafWidthSpan) / 2;
    expect(p.clusterRadiusMin, '簇半径下限应 ≥ 卡半宽上界（卡贴挂点纪律——簇尺度与卡尺度共带）').toBeGreaterThanOrEqual(leafHalfMax);
    expect(p.clusterRadiusMin + p.clusterRadiusSpan, '簇半径域上界应 ≤ 0.09（中大卡档对生列展开余量）').toBeLessThanOrEqual(0.09);
  });

  it('全枝散生中段挂点锁：clusterInnerStart 中段偏内（L3 0.34 / L4 0.40——euonymus 密生内布 0.28/0.24 ↔ camellia 全枝散生 0.36/0.42 之间；枝顶花位由 L4 末位顶位簇承接）', () => {
    const p = GARDENIA_SHAPE_PROFILES[0]!;
    expect(p.clusterInnerStartL3, 'L3 簇位 t 下限应 = 0.34（全枝散生中段偏内）').toBeCloseTo(0.34, 10);
    expect(p.clusterInnerStartL4, 'L4 簇位 t 下限应 = 0.40（末级中段——枝顶花位由末位顶位簇承接）').toBeCloseTo(0.4, 10);
    expect(p.clusterInnerStartL4, 'L4 应 ≥ L3（末级外段差分）').toBeGreaterThanOrEqual(p.clusterInnerStartL3);
    for (let slot = 0; slot < 8; slot++) {
      const q = GARDENIA_SHAPE_PROFILES[slot]!;
      expect(q.clusterInnerStartL3, `slot-${slot} L3 簇位应 ⊆ [0.30, 0.40] 中段带（槽 6/7 疏密覆写端）`).toBeGreaterThanOrEqual(0.3);
      expect(q.clusterInnerStartL3).toBeLessThanOrEqual(0.4);
      expect(q.clusterInnerStartL4).toBeGreaterThanOrEqual(0.36);
      expect(q.clusterInnerStartL4).toBeLessThanOrEqual(0.46);
    }
  });
});

describe('枝干色组与色锚单源 DAG（十键冻结表——两段谱两端 + 花谱两端 + 中景三端 + 双卡冠色行）', () => {
  it('枝干色组：嫩端绿与老端灰两色恒定且互异（两段谱两端——无中段〔枝龄门控第十式：嫩绿 ↔ 老灰-灰白，v 域门控沿承 euonymus 式〕）', () => {
    const p = GARDENIA_SHAPE_PROFILES[0]!;
    expect(p.stemMaterial.twigColor, '嫩端绿应 = 0x4d6e46（当年生绿端 + 芽树脂质 FOC 工程端）').toBe(0x4d6e46);
    expect(p.stemMaterial.oldStemColor, '老端灰应 = 0x7e7b74（「枝圆柱形，灰色」FRPS＝FOC "gray to grayish white" 工程端）').toBe(0x7e7b74);
    expect(p.stemMaterial.twigColor, '两段谱两端应互异').not.toBe(p.stemMaterial.oldStemColor);
  });

  it('色锚 DAG 上游一致性：twig/oldStem = 槽 profile stemMaterial 单源再导出（十键冻结表）', () => {
    const a = GARDENIA_PRESET_COLOR_ANCHORS;
    const p = GARDENIA_SHAPE_PROFILES[0]!;
    expect(Object.keys(a).sort(), '色锚表应恰十键（leaf + 花谱两端 white/cream + 蕾/萼/柱头 + 皮两端 twig/oldStem + crown 双行）').toEqual(
      ['bud', 'calyx', 'crownBlossom', 'crownFoliage', 'flowerCream', 'flowerWhite', 'leaf', 'oldStem', 'stigma', 'twig'].sort(),
    );
    expect(a.twig).toBe(p.stemMaterial.twigColor);
    expect(a.oldStem).toBe(p.stemMaterial.oldStemColor);
  });

  it('叶绿同绿对教训锁：leaf = 0x41723a 与族内九成员绿底逐位互异（euonymus/osmanthus/pittosporum/viburnum/nandina/hibiscus/rosa/rhododendron/camellia）', () => {
    const a = GARDENIA_PRESET_COLOR_ANCHORS;
    const familyGreens = [
      0x356844, // euonymus
      0x38683a, // osmanthus
      0x31623e, // pittosporum
      0x2e5e40, // viburnum
      0x2c5a4c, // nandina
      0x3a6344, // hibiscus
      0x2f5a37, // rosa
      0x335c46, // rhododendron
      0x27523d, // camellia
    ];
    expect(a.leaf, '栀子叶绿应 = 0x41723a（「上面亮绿」FRPS 亮绿主锚）').toBe(0x41723a);
    for (const green of familyGreens) {
      expect(a.leaf, `叶绿应与族内绿底 ${green.toString(16)} 逐位互异（同绿对教训锁）`).not.toBe(green);
    }
  });

  it('花谱结构合法性（白主读向 + 转色人口层两端锚）：白端最亮（纯白主锚 fl1/fl2 双问）+ 乳黄转色端互异且偏黄（NC State "age to yellow" 转色直句）+ 白蕾/绿萼/柱头黄三中景端互异于花谱', () => {
    const a = GARDENIA_PRESET_COLOR_ANCHORS;
    const lum = (c: number): number => ((c >> 16) & 255) + ((c >> 8) & 255) + (c & 255);
    const rg = (c: number): number => ((c >> 16) & 255) - ((c >> 8) & 255);
    expect(a.flowerWhite, '白主锚应 = 0xf6f3ea').toBe(0xf6f3ea);
    expect(a.flowerCream, '乳黄转色端应 = 0xe8d6a0').toBe(0xe8d6a0);
    expect(lum(a.flowerWhite), '白端应为最亮端（纯白主读向）').toBeGreaterThan(lum(a.flowerCream));
    expect(rg(a.flowerCream), '乳黄转色端应偏黄（R > G 于白端之上的暖黄位移——age to yellow 转色读向）').toBeGreaterThan(rg(a.flowerWhite));
    // 白蕾端近白微绿调（纺锤白蕾中景端）——亮度介于白端与乳黄端之间带内
    expect(lum(a.bud), '白蕾端应亮于乳黄端（蕾相近白）').toBeGreaterThan(lum(a.flowerCream));
    // 绿萼深于叶绿一档（长绿萼裂片——中景识别特征承载）
    const greenOf = (c: number): number => (c >> 8) & 255;
    expect(greenOf(a.calyx), '绿萼应深于叶绿一档（萼裂片 10–30mm 与管近等长的深绿端）').toBeLessThan(greenOf(a.leaf));
    // 柱头黄端（黄柱头微露喉部）互异于花谱两端
    expect(a.stigma, '柱头黄端应 = 0xd9b23f（纺锤柱头金黄端）').toBe(0xd9b23f);
    expect(a.stigma === a.flowerWhite || a.stigma === a.flowerCream, '柱头黄端应互异于花谱两端（朵级蕊点可辨）').toBe(false);
    // 五花相端互异
    expect(new Set([a.flowerWhite, a.flowerCream, a.bud, a.calyx, a.stigma]).size, '花相五端（白/乳黄/蕾/萼/柱头）应互异').toBe(5);
  });

  it('crown 双行互异 + 色调结构（crownBlossom 白花疏布混相端——G 主相 + 白点提亮明度高于 foliage 行 / crownFoliage 叶绿远距提亮端——观花子域白花首例的冠色行人口）', () => {
    const a = GARDENIA_PRESET_COLOR_ANCHORS;
    expect(a.crownBlossom).not.toBe(a.crownFoliage);
    const rOf = (c: number): number => (c >> 16) & 255;
    const gOf = (c: number): number => (c >> 8) & 255;
    const lum = (c: number): number => ((c >> 16) & 255) + ((c >> 8) & 255) + (c & 255);
    // 白花疏布低密度下混相仍绿主相（G > R——vs 杜鹃/山茶红花的 R 主相）
    expect(gOf(a.crownBlossom), 'crownBlossom 应 G 主相（白花 × 亮绿叶幕远距混相——白点提亮不换主相）').toBeGreaterThan(rOf(a.crownBlossom));
    expect(gOf(a.crownFoliage), 'crownFoliage 应 G 主相（绿叶冠远距端）').toBeGreaterThan(rOf(a.crownFoliage));
    // 白点提亮：blossom 行明度 > foliage 行（白花人口的远读读向差分）
    expect(lum(a.crownBlossom), 'crownBlossom 明度应 > crownFoliage（白花疏布提亮端 vs 纯叶端）').toBeGreaterThan(lum(a.crownFoliage));
    expect(a.crownBlossom).toBe(0x74925e);
    expect(a.crownFoliage).toBe(0x5c7f4b);
  });
});
