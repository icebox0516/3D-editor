/**
 * tests/runtime/procedural/tree/rhododendronShapeSlots.test.ts —— 杜鹃 8 槽形态
 * 向量表参数面自检测试（T014.7 Step 2 + 3a，分件组织对称 euonymus/…/rosa
 * ShapeSlots 先例；**本文件 = 参数面自检**：51 字段核对 + 模块头算术摘要 vs
 * 数据行一致性 + 拓扑展开（皮面数等）+ heightDomain 消费主档 + **w/h 本资产
 * 裁定谱带锁 [0.86, 1.20] ⊆ 族工程带 [0.74, 1.22] 无越带槽**（裁定 8——近球形
 * 谱收紧）+ 双卡分源 schema 封闭 + 色锚单源 DAG（十二键）——tree workflow
 * §Step 2 纪律，拦截笔误类缺陷〔012.1 childPlan 笔误实证〕。几何构建类断言
 * 〔皮面实测 / 确定性双建 / 资产路由一致 / 槽间真实差异 / 双卡分源 rng 恒等
 * 涌现面〕归 Step 3a 的 Structure / Lod 分件。
 *
 * 覆盖（零 mock——纯配置断言，RHODODENDRON_SHAPE_PROFILES 八槽 +
 * RHODODENDRON_CARD_PRESETS 双卡分源切换表 + RHODODENDRON_PRESET_COLOR_ANCHORS
 * 色锚 = config 雏形的参数面锁）：
 * - **51/51 纯消费核对（定稿后第五例——稳定性第六轮续证）**：契约 9 接口 51
 *   声明属性逐位可寻址（槽 profile 侧 46 = 35 扁平 + stemMaterial 2 + stems 3
 *   + levels 4 + childPlan 2；preset 维 5 = envelopeType + shearedSurface +
 *   剪切面 3）——零字段增删/改名的配置侧锁；
 * - 拓扑展开一致性（**4 级链族默认**——「分枝多而纤细」自由分枝）：childPlan×
 *   basalStemCount 展开枝级 [6, 12, 24, 48, 96]（2/2/2/2 均匀叉）、簇位 432
 *   （L3 48×3 + L4 96×3——末两级挂簇）、卡候选 3888（双卡分源共用 K=9 互生
 *   单叶列）、皮面 3180（基盖 per 干 + 管面公式复算）——与模块头算术摘要逐项
 *   一致；High 总面结构性上限 10956 ≤ 灌木带 20000（100% 存活最坏情形——双卡
 *   分源共享同一结构性保证，不依赖实测）；
 * - 结构计数跨槽恒等（伪差异禁止——配置侧锁）：basalStemCount、stems/levels
 *   radial/segs、childPlan、簇位数、每簇卡候选 K、stemRank 数组长度与叶身份
 *   类（单叶卡尺寸/长宽比域、stemMaterial）逐位同 slot-0；canopyDensity ≤ 1；
 *   childPlan 不变式（ts 升序 + 末位 1.0 延伸枝 + phaseStep = 黄金角互生螺旋
 *   ——互生第五成员；**首过渡 ts = 0.22 中低位**〔族谱系：euonymus 0.14–0.18
 *   近地面 ↔ rosa 0.30 中下位——多干纤细密丛中低位〕）；
 * - heightDomain 消费主档（Step 1 裁定 8）：8 槽域 ⊆ [1.0, 2.5]m 体量主档
 *   （FOC/Bean's/FRPS 三源交集主域）；slot-0 域中值 = 锚 1.5；体量轴槽分离
 *   （slot-4 域上界 < slot-0 域下界 < slot-5 域下界）；
 * - **w/h 本资产裁定谱带锁 [0.86, 1.20]**（裁定 8——hab2 近球形 ~1:1 主锚 +
 *   直立/开展端谱；谱 ⊆ 族工程带 [0.74, 1.22] **无越带槽**〔vs rosa slot-2
 *   1.25 微越记档——本例近球形谱收紧〕）；开展端 > 标准锚 > 直立窄端序；
 * - 开张谱系锁（slot-0 stemLean 7–14°：rosa 5–13° 直立圆整谱之上微开一档
 *   〔探针回调终值——初值 8–18° 涌现 w/h 1.34 越带 → 收档〕+ stemCurve 0.32
 *   拱曲）；
 * - 双卡分源字段可寻址（default 盛花 ∥ foliage 无花两卡源位在 config 中可
 *   寻址——preset 维槽外恒定）：切换表恰 default/foliage 两态；**两态包络恒
 *   natural**（花相类 preset 经卡内容分源不改包络——契约 doc 泛化句消费实证
 *   第六例；无 clipped〔裁定 6/9/7〕）；shearedSurface 两态零占位；**schema
 *   封闭**（切换表无任何结构计数/候选数字段——双卡源 rng 消费恒等的结构性
 *   保证）；槽 profile 不含双形位；
 * - 互生单叶卡域 Spec 对账（裁定 4）：卡宽域 = 0.03–0.05（真叶幅宽 0.5–3cm ×
 *   枝端簇生扇面合并系数的配对推断带——小卡档）逐位一致；卡长宽比 ⊆ [1.5,
 *   2.2]（真叶 1.5–5 ÷ 0.5–3cm 配对推断带中段——椭圆-倒披针纵长主形）；
 *   **K = 9 奇数**（Mid 掩码 j%2<1 下花位序 j = K−1 = 8 恒入选 = 花身份 Mid
 *   延续的结构位——nandina K3 / hibiscus K9 / rosa K7 同判例第四例）；簇半径
 *   与卡半宽共带（卡贴挂点）；**枝端簇生读向挂点锁**（clusterInnerStart 外段
 *   抬升 0.50/0.56——「叶常集生枝端」FRPS＋hab1「叶簇枝端」）；
 * - 密度轴槽差量：密丛带 0.80–0.95 + 账目存活率 ∈ (0,1] + 簇距换算档全槽 ⊆
 *   [0.10, 0.14]（小卡簇尺度换算带）；
 * - 枝干色组：嫩端棕褐与老端灰黄两色恒定且互异（**两段谱两端——无中段**〔vs
 *   rosa 三段谱的第三段归色锚表；本例两色字段即全谱，裁定 6〕）；
 * - **色锚单源 DAG（十二键冻结表）**：leaf + 花谱四端点鲜红/深红/玫红/粉白稀
 *   + 蕊环药点 stamen + 皮两段谱 stemYoung/stemOld + crown 双行 blossom/
 *   foliage + twig/oldStem；twig/oldStem/stemYoung/stemOld = 槽 profile
 *   stemMaterial 单源再导出（DAG 上游一致性）；两段谱两色互异；叶绿与族内七
 *   常绿/观花成员绿底逐位互异（同绿对教训锁）；花谱四端点结构合法性（粉白端
 *   最亮、鲜红端 R−G 最大〔主读向「映山红」名锚〕、四端点互异）；crown 双行
 *   互异（卡序反转惯例第三例的冠色双行需求）。
 */
import { describe, expect, it } from 'vitest';
import {
  RHODODENDRON_CARD_PRESETS,
  RHODODENDRON_PRESET_COLOR_ANCHORS,
  RHODODENDRON_SHAPE_PROFILES,
} from '../../../../src/runtime/procedural/tree/rhododendron/rhododendronShapeProfile';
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

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

describe('51/51 纯消费核对（契约定稿后第五例——9 接口 51 声明属性逐位可寻址，零字段增删）', () => {
  it('槽 profile 侧 46：35 扁平字段恰集 + stemMaterial 2 + stems 3 + levels 逐项 4 + childPlan 逐项 2（4 级链）', () => {
    const anchor = RHODODENDRON_SHAPE_PROFILES[0]!;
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
      const sw = RHODODENDRON_CARD_PRESETS[id];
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
    const anchor = RHODODENDRON_SHAPE_PROFILES[0]!;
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

  it('4 级链锁（「分枝多而纤细」自由分枝——4 级链族默认）：全槽 levels = childPlan = 4 级', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = RHODODENDRON_SHAPE_PROFILES[slot]!;
      expect(p.levels.length, `slot-${slot} levels 应 = 4（4 级链族默认）`).toBe(4);
      expect(p.childPlan.length, `slot-${slot} childPlan 应 = levels 级数（4）`).toBe(p.levels.length);
    }
  });

  it('childPlan 不变式：ts 升序 + 末位 1.0（延伸延续枝）+ phaseStep = 黄金角互生螺旋（非对生 π）；首过渡 ts = 0.22 中低位（多干纤细密丛下段带）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = RHODODENDRON_SHAPE_PROFILES[slot]!;
      for (const plan of p.childPlan) {
        const sorted = [...plan.ts].sort((a, b) => a - b);
        expect(plan.ts, `slot-${slot} ts 应升序`).toEqual(sorted);
        expect(plan.ts[plan.ts.length - 1]!, `slot-${slot} ts 末位应 = 1.0（延伸延续枝）`).toBe(1);
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 > 0`).toBeGreaterThan(0);
        // 互生螺旋方位律：黄金角 ≈ 137.5° 步进（杜鹃花属「叶互生」FOC 属级——互生
        // 第五成员 vs euonymus/viburnum π 对生二列）
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 = 黄金角 π(3−√5)（互生叶序级内方位律）`).toBeCloseTo(GOLDEN_ANGLE, 10);
        expect(Math.abs(plan.phaseStep - Math.PI), `slot-${slot} phaseStep 应非 π（互生 vs 对生差分）`).toBeGreaterThan(0.5);
      }
      // 首过渡中低位 = 干→L1 多干纤细密丛下段带（族谱系：euonymus 0.14–0.18 近地面
      // ↔ rosa 0.30 中下位——本例 0.22 中低位：近地面密丛与中下位之间）
      expect(p.childPlan[0]!.ts[0]!, '首过渡 ts 首值应为中低位（≥ 0.20——高于 euonymus 近地面密丛段）').toBeGreaterThanOrEqual(0.2);
      expect(p.childPlan[0]!.ts[0]!, '首过渡 ts 首值应为中低位（< 0.28——低于 rosa 0.30 中下位的谱系差分）').toBeLessThan(0.28);
    }
    expect(RHODODENDRON_SHAPE_PROFILES[0]!.childPlan[0]!.ts[0]!, 'slot-0 首过渡 ts 应 = 0.22（模块头摘要）').toBeCloseTo(0.22, 10);
  });
});

describe('结构计数跨槽恒等 + heightDomain 消费主档 + w/h 裁定谱带（伪差异禁止——配置侧锁）', () => {
  it('结构计数类与叶身份类全槽逐位同 slot-0：basalStemCount / radial·segs / childPlan / 簇位数 / K / stemRank 数组长度 / 单叶卡域 / stemMaterial', () => {
    const anchor = RHODODENDRON_SHAPE_PROFILES[0]!;
    for (let slot = 0; slot < 8; slot++) {
      const p = RHODODENDRON_SHAPE_PROFILES[slot]!;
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

  it(`heightDomain 消费主档：8 槽域 ⊆ [1.0, 2.5]m（FOC/Bean's/FRPS 三源交集主域——裁定 8）；slot-0 域中值 = 锚 1.5；体量轴槽分离（slot-4 上界 < slot-0 下界 < slot-5 下界）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const [min, span] = RHODODENDRON_SHAPE_PROFILES[slot]!.heightDomain;
      expect(min, `slot-${slot} 域下限应 ≥ 体量主档下界 1.0`).toBeGreaterThanOrEqual(1.0);
      expect(min! + span!, `slot-${slot} 域上限应 ≤ 体量主档上界 2.5`).toBeLessThanOrEqual(2.5);
    }
    const s0 = RHODODENDRON_SHAPE_PROFILES[0]!.heightDomain;
    expect(s0[0]! + s0[1]! / 2, 'slot-0 域中值应 = 锚 1.5').toBeCloseTo(1.5, 6);
    const s4 = RHODODENDRON_SHAPE_PROFILES[4]!.heightDomain;
    const s5 = RHODODENDRON_SHAPE_PROFILES[5]!.heightDomain;
    expect(s4[0]! + s4[1]!, 'slot-4 域上界应 < slot-0 域下界（体量轴槽分离）').toBeLessThan(s0[0]!);
    expect(s0[0]!, 'slot-0 域下界应 < slot-5 域下界（体量轴槽分离）').toBeLessThan(s5[0]!);
  });

  it(`w/h 本资产裁定谱带锁 [0.86, 1.20] ⊆ 族工程带 [0.74, 1.22] 无越带槽（裁定 8——hab2 近球形 ~1:1 主锚；vs rosa 宽端 1.25 微越记档——本例近球形谱收紧）；开展端 > 标准锚 > 直立窄端序`, () => {
    const wh = RHODODENDRON_SHAPE_PROFILES.map((p) => p.envelopeWidthRatio);
    for (let slot = 0; slot < 8; slot++) {
      expect(wh[slot]!, `slot-${slot} 配置 w/h 应 ⊆ 裁定谱带 [0.86, 1.20]`).toBeGreaterThanOrEqual(0.86);
      expect(wh[slot]!, `slot-${slot} 配置 w/h 应 ⊆ 裁定谱带 [0.86, 1.20]（族工程带内——无越带槽）`).toBeLessThanOrEqual(1.2);
    }
    expect(wh[2]!, '开展宽端应 > 标准锚（冠形轴序）').toBeGreaterThan(wh[0]!);
    expect(wh[0]!, '标准锚应 > 直立窄端（冠形轴序）').toBeGreaterThan(wh[1]!);
    expect(wh[0]!, 'slot-0 应 = 近球形主锚 1.04（hab2 ~1:1）').toBeCloseTo(1.04, 10);
  });

  it('开张谱系锁（slot-0 stemLean 7–14° + stemCurve 0.32——rosa 5–13° 直立圆整谱之上微开一档〔探针回调终值——初值 8–18° 涌现 w/h 1.34 越带〕）+ 密度轴槽差量（密丛带 0.80–0.95 + 簇距换算档 ⊆ [0.10, 0.14]）', () => {
    const s0 = RHODODENDRON_SHAPE_PROFILES[0]!;
    expect(s0.stemLeanMin).toBe(7);
    expect(s0.stemLeanMin + s0.stemLeanSpan, 'slot-0 干倾角域上界应 = 14°（开张谱）').toBe(14);
    expect(s0.stemCurve).toBeCloseTo(0.32, 10);
    for (let slot = 0; slot < 8; slot++) {
      const p = RHODODENDRON_SHAPE_PROFILES[slot]!;
      expect(p.canopyDensity, `slot-${slot} canopyDensity 应 ⊂ 密丛带 [0.80, 0.95]（槽 6/7 显式覆写端）`).toBeGreaterThanOrEqual(0.8);
      expect(p.canopyDensity).toBeLessThanOrEqual(0.95);
      expect(p.clusterMinSeparation, `slot-${slot} 簇抑制应 ⊆ [0.10, 0.14] 小卡换算带`).toBeGreaterThanOrEqual(0.1);
      expect(p.clusterMinSeparation).toBeLessThanOrEqual(0.14);
    }
  });
});

describe('双卡分源字段可寻址与 schema 封闭（default 盛花 ∥ foliage 无花——preset 维槽外恒定）', () => {
  it('切换表恰 default/foliage 两态 + 两态包络恒 natural（花相类 preset 经卡内容分源不改包络——消费实证第六例）+ shearedSurface 两态零占位 + schema 封闭（无任何结构计数/候选数字段——K 不进卡分源表 = 双卡源 rng 消费恒等的结构性保证）+ 槽 profile 不含双形位', () => {
    expect(Object.keys(RHODODENDRON_CARD_PRESETS).sort()).toEqual(['default', 'foliage']);
    for (const id of ['default', 'foliage'] as const) {
      const sw = RHODODENDRON_CARD_PRESETS[id];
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
    expect(RHODODENDRON_CARD_PRESETS.foliage, 'foliage 与 default 包络位应逐字段相同（卡内容分源零包络差异）').toEqual(
      RHODODENDRON_CARD_PRESETS.default,
    );
    expect('envelopeType' in RHODODENDRON_SHAPE_PROFILES[0]!, '槽 profile 不应含双形位（preset 维槽外恒定）').toBe(false);
  });
});

describe('互生单叶卡域 Spec 对账（裁定 4——椭圆-倒披针 1.5–5 × 0.5–3cm 配对推断 + 枝端簇生读向挂点）', () => {
  it('卡宽域 = 0.03–0.05（真叶幅宽 × 枝端簇生扇面合并系数——小卡档）+ 长宽比 ⊆ [1.5, 2.2]（椭圆-倒披针纵长主形）+ K = 9 奇数（花位 Mid 掩码延续的结构位）+ 簇半径与卡半宽共带（卡贴挂点）', () => {
    const p = RHODODENDRON_SHAPE_PROFILES[0]!;
    expect([p.leafWidthMin, p.leafWidthMin + p.leafWidthSpan], '卡宽域应 = [0.03, 0.05]（小卡档——rosa 复叶小卡同构型偏小一档）').toEqual([0.03, 0.05]);
    expect(p.leafAspectMin, '长宽比下限应 ≥ 1.5').toBeGreaterThanOrEqual(1.5);
    expect(p.leafAspectMin + p.leafAspectSpan, '长宽比上限应 ≤ 2.2（椭圆-倒披针配对推断带中段）').toBeLessThanOrEqual(2.2);
    expect(p.clusterLeavesL3, 'K 应 = 9（互生单叶列卡——hibiscus 同档；奇数保花位 Mid 掩码延续）').toBe(9);
    expect(p.clusterLeavesL3 % 2, 'K 应为奇数（Mid 掩码 j%2<1 下 j = K−1 恒入选 = 花身份 Mid 延续）').toBe(1);
    const leafHalfMax = (p.leafWidthMin + p.leafWidthSpan) / 2;
    expect(p.clusterRadiusMin, '簇半径下限应 ≥ 卡半宽上界（卡贴挂点纪律——簇尺度与卡尺度共带）').toBeGreaterThanOrEqual(leafHalfMax);
    expect(p.clusterRadiusMin + p.clusterRadiusSpan, '簇半径域上界应 ≤ 0.07（小卡档展开余量）').toBeLessThanOrEqual(0.07);
  });

  it('枝端簇生读向挂点锁：clusterInnerStart 外段抬升（L3 0.50 / L4 0.56——「叶常集生枝端」FRPS＋hab1「叶簇枝端」；营养枝沿枝散生记档中远景读向枝端簇）', () => {
    const p = RHODODENDRON_SHAPE_PROFILES[0]!;
    expect(p.clusterInnerStartL3, 'L3 簇位 t 下限应 = 0.50（枝端簇读向外段抬升）').toBeCloseTo(0.5, 10);
    expect(p.clusterInnerStartL4, 'L4 簇位 t 下限应 = 0.56（末级更外段——顶生花簇 + 枝端叶簇读向）').toBeCloseTo(0.56, 10);
    expect(p.clusterInnerStartL4, 'L4 应 ≥ L3（末级外段差分）').toBeGreaterThanOrEqual(p.clusterInnerStartL3);
    for (let slot = 0; slot < 8; slot++) {
      const q = RHODODENDRON_SHAPE_PROFILES[slot]!;
      expect(q.clusterInnerStartL3, `slot-${slot} L3 簇位应 ⊆ [0.42, 0.56] 外段带（槽 6/7 疏密覆写端）`).toBeGreaterThanOrEqual(0.42);
      expect(q.clusterInnerStartL3).toBeLessThanOrEqual(0.56);
      expect(q.clusterInnerStartL4).toBeGreaterThanOrEqual(0.48);
      expect(q.clusterInnerStartL4).toBeLessThanOrEqual(0.62);
    }
  });
});

describe('枝干色组与色锚单源 DAG（十二键冻结表——两段谱两端 + 花谱四端点 + 双卡冠色行）', () => {
  it('枝干色组：嫩端棕褐与老端灰黄两色恒定且互异（两段谱两端——无中段〔vs rosa 三段谱第三段归色锚表；本例两色字段即全谱，裁定 6〕）', () => {
    const p = RHODODENDRON_SHAPE_PROFILES[0]!;
    expect(p.stemMaterial.twigColor, '嫩端棕褐应 = 0x7a5138（亮棕褐扁平糙伏毛三源一致的工程端）').toBe(0x7a5138);
    expect(p.stemMaterial.oldStemColor, '老端灰黄应 = 0x857a58（老枝灰黄 Single-source 工程端）').toBe(0x857a58);
    expect(p.stemMaterial.twigColor, '两段谱两端应互异').not.toBe(p.stemMaterial.oldStemColor);
  });

  it('色锚 DAG 上游一致性：twig/oldStem = stemYoung/stemOld = 槽 profile stemMaterial 单源再导出（十二键冻结表）', () => {
    const a = RHODODENDRON_PRESET_COLOR_ANCHORS;
    const p = RHODODENDRON_SHAPE_PROFILES[0]!;
    expect(Object.keys(a).sort(), '色锚表应恰十二键（leaf + 花谱四端点 + stamen + 皮两端 + crown 双行 + twig/oldStem 再导出）').toEqual(
      ['crownBlossom', 'crownFoliage', 'flowerBlush', 'flowerDark', 'flowerRed', 'flowerRose', 'leaf', 'oldStem', 'stamen', 'stemOld', 'stemYoung', 'twig'].sort(),
    );
    expect(a.twig).toBe(p.stemMaterial.twigColor);
    expect(a.oldStem).toBe(p.stemMaterial.oldStemColor);
    expect(a.stemYoung, 'stemYoung = twig 单源再导出').toBe(a.twig);
    expect(a.stemOld, 'stemOld = oldStem 单源再导出').toBe(a.oldStem);
  });

  it('叶绿同绿对教训锁：leaf = 0x335c46 与族内七成员绿底逐位互异（euonymus/osmanthus/pittosporum/viburnum/nandina/hibiscus/rosa）', () => {
    const a = RHODODENDRON_PRESET_COLOR_ANCHORS;
    const familyGreens = [
      0x356844, // euonymus
      0x38683a, // osmanthus
      0x31623e, // pittosporum
      0x2e5e40, // viburnum
      0x2c5a4c, // nandina
      0x3a6344, // hibiscus
      0x2f5a37, // rosa
    ];
    expect(a.leaf, '杜鹃叶绿应 = 0x335c46').toBe(0x335c46);
    for (const green of familyGreens) {
      expect(a.leaf, `叶绿应与族内绿底 ${green.toString(16)} 逐位互异（同绿对教训锁）`).not.toBe(green);
    }
  });

  it('花谱四端点结构合法性（鲜红主读向「映山红」名锚）：粉白端最亮、鲜红端 R−G 最大（主读向）、深红端最暗红、四端点互异 + stamen 蕊环药点端互异于花谱', () => {
    const a = RHODODENDRON_PRESET_COLOR_ANCHORS;
    const endpoints = [a.flowerRed, a.flowerDark, a.flowerRose, a.flowerBlush];
    expect(new Set(endpoints).size, '花谱四端点应互异').toBe(4);
    const lum = (c: number): number => ((c >> 16) & 255) + ((c >> 8) & 255) + (c & 255);
    expect(lum(a.flowerBlush), '粉白端（稀）应为最亮端').toBeGreaterThan(Math.max(lum(a.flowerRed), lum(a.flowerRose), lum(a.flowerDark)));
    const rg = (c: number): number => ((c >> 16) & 255) - ((c >> 8) & 255);
    expect(rg(a.flowerRed), '鲜红端 R−G 应为四端最大（bright red 主读向——「映山红」名锚）').toBeGreaterThan(Math.max(rg(a.flowerDark), rg(a.flowerRose), rg(a.flowerBlush)));
    expect(lum(a.flowerDark), '深红端应为最暗端（dark red）').toBeLessThan(Math.min(lum(a.flowerRed), lum(a.flowerRose)));
    expect(a.flowerRed, '鲜红端应 = 0xd0342a').toBe(0xd0342a);
    expect(a.flowerDark, '深红端应 = 0x9c1f2e').toBe(0x9c1f2e);
    expect(a.flowerRose, '玫红端应 = 0xc75b78').toBe(0xc75b78);
    expect(a.flowerBlush, '粉白端应 = 0xf2dee3').toBe(0xf2dee3);
    expect(endpoints.includes(a.stamen), '蕊环药点端应互异于花谱四端点（近景可辨中档）').toBe(false);
  });

  it('crown 双行互异 + 色调结构（crownBlossom 暖红主相远读混相端 / crownFoliage 叶绿远距提亮端——卡序反转惯例第三例的双卡冠色行需求）', () => {
    const a = RHODODENDRON_PRESET_COLOR_ANCHORS;
    expect(a.crownBlossom).not.toBe(a.crownFoliage);
    const rOf = (c: number): number => (c >> 16) & 255;
    const gOf = (c: number): number => (c >> 8) & 255;
    expect(rOf(a.crownBlossom), 'crownBlossom 应 R 主相（鲜红花 × 暗绿叶远距混相端）').toBeGreaterThan(gOf(a.crownBlossom));
    expect(gOf(a.crownFoliage), 'crownFoliage 应 G 主相（绿叶冠远距端）').toBeGreaterThan(rOf(a.crownFoliage));
    expect(a.crownBlossom).toBe(0xa45748);
    expect(a.crownFoliage).toBe(0x417050);
  });
});
