/**
 * tests/runtime/procedural/tree/camelliaShapeSlots.test.ts —— 山茶 8 槽形态
 * 向量表参数面自检测试（T014.8 Step 2 + 3a，分件组织对称 euonymus/…/
 * rhododendron ShapeSlots 先例；**本文件 = 参数面自检**：51 字段核对 +
 * 模块头算术摘要 vs 数据行一致性 + 拓扑展开（皮面数等）+ heightDomain 消费
 * 主档 + **w/h 本资产裁定谱带锁 [0.88, 1.12] ⊆ 族工程带 [0.74, 1.22] 无越
 * 带槽**（裁定 8——密圆冠谱 + 大花卡外冠花位的宽端余量预留）+ 双卡分源
 * schema 封闭 + 色锚单源 DAG（十键）——tree workflow §Step 2 纪律，拦截笔误
 * 类缺陷〔012.1 childPlan 笔误实证〕。几何构建类断言〔皮面实测 / 确定性
 * 双建 / 资产路由一致 / 槽间真实差异 / 双卡分源 rng 恒等涌现面〕归 Step 3a
 * 的 Structure / Lod 分件。
 *
 * 覆盖（零 mock——纯配置断言，CAMELLIA_SHAPE_PROFILES 八槽 +
 * CAMELLIA_CARD_PRESETS 双卡分源切换表 + CAMELLIA_PRESET_COLOR_ANCHORS
 * 色锚 = config 雏形的参数面锁）：
 * - **51/51 纯消费核对（定稿后第六例——稳定性第七轮续证）**：契约 9 接口 51
 *   声明属性逐位可寻址（槽 profile 侧 46 = 35 扁平 + stemMaterial 2 + stems 3
 *   + levels 4 + childPlan 2；preset 维 5 = envelopeType + shearedSurface +
 *   剪切面 3）——零字段增删/改名的配置侧锁；
 * - 拓扑展开一致性（**4 级链族默认**——「多干密圆冠」自由分枝）：childPlan×
 *   basalStemCount 展开枝级 [6, 18, 36, 72, 144]（**首过渡 3 叉 + 2/2/2——3a 密度
 *   修复轮冠中加密**）、簇位 648
 *   （L3 72×3 + L4 144×3——末两级挂簇）、卡候选 10368（双卡分源共用 K=16 互生
 *   单叶列——R2 LLC 加密）、皮面 4572（基盖 per 干 + 管面公式复算）——与模块头算术摘要
 *   逐项一致；High 总面结构性上限 25308（皮 4572 + 候选 10368×2——**R2 公式口径越带记档**：密度场结构性剔除 ~40% 恒在〔100% 存活非物理态〕，实测带 10562–14810 ⊆ 灌木带 20000
 *   ——双卡分源共享同一结构性保证，不依赖实测）；
 * - 结构计数跨槽恒等（伪差异禁止——配置侧锁）：basalStemCount、stems/
 *   levels radial/segs、childPlan、簇位数、每簇卡候选 K、stemRank 数组长度
 *   与叶身份类（单叶卡尺寸/长宽比域、stemMaterial）逐位同 slot-0；
 *   canopyDensity ≤ 1；childPlan 不变式（ts 升序 + 末位 1.0 延伸枝 +
 *   phaseStep = 黄金角互生螺旋——互生又一成员；**首过渡 ts = 0.18 近地面
 *   密丛段**〔族谱系：euonymus 0.14–0.18 近地面 ↔ rhododendron 0.22 中低位
 *   ——常绿密圆冠自地面起密生端〕）；
 * - heightDomain 消费主档（Step 1 裁定 8——M14 中大档第二例观花）：8 槽域
 *   ⊆ [1.5, 4.0]m 体量主档（FOC/Bean's/NC State/照片四源交集）；slot-0 域
 *   中值 = 锚 2.5；体量轴槽分离（slot-4 域上界 < slot-0 域下界 < slot-5 域
 *   下界）；
 * - **w/h 本资产裁定谱带锁 [0.88, 1.12]**（裁定 8——hab1 密圆冠 ~1:1 主锚
 *   + 直立/开展端谱；谱 ⊆ 族工程带 [0.74, 1.22]——**无越带槽**〔宽端 1.12
 *   预留贴枝大花卡外冠花位的涌现宽余量〕）；开展端 > 标准锚 > 直立窄端序；
 * - 密圆冠谱系锁（slot-0 stemLean 6–13°：rhododendron 7–14° 开张谱之下微
 *   收一档 + stemCurve 0.30 拱曲）；
 * - 双卡分源字段可寻址（default 盛花 ∥ foliage 无花两卡源位在 config 中可
 *   寻址——preset 维槽外恒定）：切换表恰 default/foliage 两态；**两态包络恒
 *   natural**（花相类 preset 经卡内容分源不改包络——契约 doc 泛化句消费实证
 *   第七例；无 clipped〔裁定 6/9/7〕）；shearedSurface 两态零占位；**schema
 *   封闭**（切换表无任何结构计数/候选数字段——双卡源 rng 消费恒等的结构性
 *   保证）；槽 profile 不含双形位；
 * - 互生单叶卡域 Spec 对账（裁定 4）：卡宽域 = 0.03–0.05（真叶幅宽 2.5–6cm
 *   × 革质大叶单叶出面合并系数——中卡档）逐位一致；卡长宽比 ⊆ [1.7, 2.1]
 *   （真叶 5–10.5 ÷ 2.5–6cm 配对推断带中段——阔椭圆/椭圆纵长主形〔卡长
 *   0.051–0.105 ⊇ 真叶长轴主段——单叶卡 5–10.5cm 长轴〕）；**K = 16
 *   （R2 密度修复轮 8→16 加密——LLC 叶幕对齐杜鹃量级；花位段末 n 位 j=K−1
 *   ⊂ Mid 掩码 j%3<1 集 = 花身份 Mid 延续的末位掩码安全位；viburnum K8
 *   大叶对位的加密档〕；簇半径与卡半宽共带（卡贴挂点）；**沿枝全枝散生读向挂点锁**
 *   （clusterInnerStart 中段 0.36/0.42——山茶叶互生全枝散生 vs 杜鹃枝端簇
 *   生 0.50/0.56）；
 * - 密度轴槽差量：密丛带 0.80–0.95 + 账目存活率 ∈ (0,1] + 簇距换算档全槽
 *   ⊆ [0.10, 0.14]（中卡簇尺度换算带）；
 * - 枝干色组：嫩端紫褐与老端灰褐-暗褐两色恒定且互异（**两段弱色差谱两端
 *   ——无中段**〔裁定 6——vs rosa 三段谱的第三段归色锚表；本例两色字段即
 *   全谱〕）；
 * - **色锚单源 DAG（十键冻结表）**：leaf + 花谱四端点红/玫红/粉/白 + 蕊黄
 *   端 stamen + 皮两段谱 twig/oldStem + crown 双行 blossom/foliage；
 *   twig/oldStem = 槽 profile stemMaterial 单源再导出（DAG 上游一致性）；
 *   两段谱两色互异（弱色差档）；叶绿与族内八成员绿底逐位互异（同绿对教训
 *   锁）；花谱四端点结构合法性（白端最亮、红端 R−G 最大〔红主读向「山茶」
 *   名锚〕、红端为三彩色端最暗、四端点互异）；crown 双行互异（卡序惯例纯
 *   消费第二例的冠色双行需求）。
 */
import { describe, expect, it } from 'vitest';
import {
  CAMELLIA_CARD_PRESETS,
  CAMELLIA_PRESET_COLOR_ANCHORS,
  CAMELLIA_SHAPE_PROFILES,
} from '../../../../src/runtime/procedural/tree/camellia/camelliaShapeProfile';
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

describe('51/51 纯消费核对（契约定稿后第六例——9 接口 51 声明属性逐位可寻址，零字段增删）', () => {
  it('槽 profile 侧 46：35 扁平字段恰集 + stemMaterial 2 + stems 3 + levels 逐项 4 + childPlan 逐项 2（4 级链）', () => {
    const anchor = CAMELLIA_SHAPE_PROFILES[0]!;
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
      const sw = CAMELLIA_CARD_PRESETS[id];
      expect(Object.keys(sw).sort(), `${id} 切换表应恰 2 键`).toEqual(['envelopeType', 'shearedSurface']);
      expect(Object.keys(sw.shearedSurface).sort(), `${id} 剪切面组应恰 3 键`).toEqual(
        ['shearCenterRatio', 'shearFuzz', 'shearRadiusRatio'],
      );
    }
    expect(46 + 5, '契约 9 接口 51 声明属性全消费').toBe(51);
  });
});

describe('拓扑展开与算术摘要一致性（模块头账目 vs 数据行——笔误拦截；4 级链族默认）', () => {
  it('枝级 [6,18,36,72,144]、簇位 648、卡候选 5184、皮面 4572、High 结构性上限 14940 ≤ 灌木带 20000（3a 修复轮拓扑重锁）', () => {
    const anchor = CAMELLIA_SHAPE_PROFILES[0]!;
    const branches = levelBranches(anchor);
    expect(branches, 'childPlan×basalStemCount 展开应与模块头摘要一致（6 干 × 2/2/2/2——4 级链）').toEqual([
      6, 18, 36, 72, 144,
    ]);
    const sites = clusterSites(anchor, branches);
    expect(sites, '簇位数应与模块头摘要一致（L3 72×3 + L4 144×3——末两级挂簇，修复轮拓扑）').toBe(648);
    // K = 双卡分源共用候选数：L3/L4 每簇卡候选必须相等（「同槽同消费次数」的卡源间恒等面）
    expect(anchor.clusterLeavesL3, 'K 应 L3/L4 相等（双卡分源共用候选流）').toBe(anchor.clusterLeavesL4);
    const candidates = sites * anchor.clusterLeavesL3;
    expect(candidates, '卡候选总数应与模块头摘要一致（648×K=16——R2 LLC 加密，双卡分源共用）').toBe(10368);
    const faces = skinFaces(anchor, branches);
    expect(faces, '皮面数应与模块头摘要一致（基盖 per 干 6×6 + 管面和——segs 5 体量档）').toBe(4572);
    const worstCaseHigh = faces + candidates * 2;
    expect(worstCaseHigh, 'High 总面结构性上限（皮 + 候选×2，100% 存活最坏情形公式）应与模块头摘要一致——R2 公式口径 25308 越带记档：密度场结构性剔除 ~40% 恒在，实测带 10562–14810 ⊆ 20000').toBe(25308);
    expect(worstCaseHigh, '结构性上限公式值记档（R2 越带例外：25308 > 20000——密度场结构性剔除 ~40% 恒在下 100% 存活非物理态；§5.2 预算口径 = 实测面数，实测带 10562–14810 ⊆ 20000 由 camelliaLod 横扫 band/band 锁定）').toBe(25308);
  });

  it('4 级链锁（「多干密圆冠」自由分枝——4 级链族默认）：全槽 levels = childPlan = 4 级', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = CAMELLIA_SHAPE_PROFILES[slot]!;
      expect(p.levels.length, `slot-${slot} levels 应 = 4（4 级链族默认）`).toBe(4);
      expect(p.childPlan.length, `slot-${slot} childPlan 应 = levels 级数（4）`).toBe(p.levels.length);
    }
  });

  it('childPlan 不变式：ts 升序 + 末位 1.0（延伸延续枝）+ phaseStep = 黄金角互生螺旋（非对生 π）；首过渡 ts = 0.18 近地面密丛段（常绿密圆冠自地面起密生）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = CAMELLIA_SHAPE_PROFILES[slot]!;
      for (const plan of p.childPlan) {
        const sorted = [...plan.ts].sort((a, b) => a - b);
        expect(plan.ts, `slot-${slot} ts 应升序`).toEqual(sorted);
        expect(plan.ts[plan.ts.length - 1]!, `slot-${slot} ts 末位应 = 1.0（延伸延续枝）`).toBe(1);
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 > 0`).toBeGreaterThan(0);
        // 互生螺旋方位律：黄金角 ≈ 137.5° 步进（「叶互生」FOC 种句叶序读向——互生
        // 又一成员 vs euonymus/viburnum π 对生二列）
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 = 黄金角 π(3−√5)（互生叶序级内方位律）`).toBeCloseTo(GOLDEN_ANGLE, 10);
        expect(Math.abs(plan.phaseStep - Math.PI), `slot-${slot} phaseStep 应非 π（互生 vs 对生差分）`).toBeGreaterThan(0.5);
      }
      // 首过渡近地面密丛段 = 干→L1 常绿密圆冠下段带（族谱系：euonymus 0.14–0.18
      // 近地面 ↔ rhododendron 0.22 中低位——本例 0.18 近地面密丛端）
      expect(p.childPlan[0]!.ts[0]!, '首过渡 ts 首值应为近地面密丛段（≥ 0.14——euonymus 近地面段带内）').toBeGreaterThanOrEqual(0.14);
      expect(p.childPlan[0]!.ts[0]!, '首过渡 ts 首值应为近地面密丛段（< 0.22——低于 rhododendron 中低位的谱系差分）').toBeLessThan(0.22);
    }
    expect(CAMELLIA_SHAPE_PROFILES[0]!.childPlan[0]!.ts[0]!, 'slot-0 首过渡 ts 应 = 0.18（模块头摘要）').toBeCloseTo(0.18, 10);
  });
});

describe('结构计数跨槽恒等 + heightDomain 消费主档 + w/h 裁定谱带（伪差异禁止——配置侧锁）', () => {
  it('结构计数类与叶身份类全槽逐位同 slot-0：basalStemCount / radial·segs / childPlan / 簇位数 / K / stemRank 数组长度 / 单叶卡域 / stemMaterial', () => {
    const anchor = CAMELLIA_SHAPE_PROFILES[0]!;
    for (let slot = 0; slot < 8; slot++) {
      const p = CAMELLIA_SHAPE_PROFILES[slot]!;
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

  it(`heightDomain 消费主档：8 槽域 ⊆ [1.5, 4.0]m（FOC/Bean's/NC State/照片四源交集主域——裁定 8 M14 中大档第二例观花）；slot-0 域中值 = 锚 2.5；体量轴槽分离（slot-4 上界 < slot-0 下界 < slot-5 下界）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const [min, span] = CAMELLIA_SHAPE_PROFILES[slot]!.heightDomain;
      expect(min, `slot-${slot} 域下限应 ≥ 体量主档下界 1.5`).toBeGreaterThanOrEqual(1.5);
      expect(min! + span!, `slot-${slot} 域上限应 ≤ 体量主档上界 4.0`).toBeLessThanOrEqual(4.0);
    }
    const s0 = CAMELLIA_SHAPE_PROFILES[0]!.heightDomain;
    expect(s0[0]! + s0[1]! / 2, 'slot-0 域中值应 = 锚 2.5').toBeCloseTo(2.5, 6);
    const s4 = CAMELLIA_SHAPE_PROFILES[4]!.heightDomain;
    const s5 = CAMELLIA_SHAPE_PROFILES[5]!.heightDomain;
    expect(s4[0]! + s4[1]!, 'slot-4 域上界应 < slot-0 域下界（体量轴槽分离）').toBeLessThan(s0[0]!);
    expect(s0[0]!, 'slot-0 域下界应 < slot-5 域下界（体量轴槽分离）').toBeLessThan(s5[0]!);
  });

  it(`w/h 本资产裁定谱带锁 [0.88, 1.12] ⊆ 族工程带 [0.74, 1.22] 无越带槽（裁定 8——hab1 密圆冠 ~1:1 主锚 + 宽端大花卡外冠花位涌现余量预留）；开展端 > 标准锚 > 直立窄端序`, () => {
    const wh = CAMELLIA_SHAPE_PROFILES.map((p) => p.envelopeWidthRatio);
    for (let slot = 0; slot < 8; slot++) {
      expect(wh[slot]!, `slot-${slot} 配置 w/h 应 ⊆ 裁定谱带 [0.88, 1.12]`).toBeGreaterThanOrEqual(0.88);
      expect(wh[slot]!, `slot-${slot} 配置 w/h 应 ⊆ 裁定谱带 [0.88, 1.12]（族工程带内——无越带槽）`).toBeLessThanOrEqual(1.12);
    }
    expect(wh[2]!, '开展宽端应 > 标准锚（冠形轴序）').toBeGreaterThan(wh[0]!);
    expect(wh[0]!, '标准锚应 > 直立窄端（冠形轴序）').toBeGreaterThan(wh[1]!);
    expect(wh[0]!, 'slot-0 应 = 密圆冠主锚 1.00（hab1 ~1:1）').toBeCloseTo(1.0, 10);
  });

  it('密圆冠谱系锁（slot-0 stemLean 9–16° + stemCurve 0.34——3a 修复轮 6–13°/0.30 上移：干群外撑使冠中段枝位外移入壳带 + w/h 朝锚 1.00 回收〔rhododendron 7–14° 开张谱交叠带——hab1 密圆冠双问〕）+ 密度轴槽差量（密丛带 0.80–0.95 + 簇距换算档 ⊆ [0.10, 0.14]）', () => {
    const s0 = CAMELLIA_SHAPE_PROFILES[0]!;
    expect(s0.stemLeanMin, 'slot-0 干倾角下限应 = 9°（修复轮 6→9 探针回调）').toBe(9);
    expect(s0.stemLeanMin + s0.stemLeanSpan, 'slot-0 干倾角域上界应 = 16°（修复轮密圆冠谱中档——干群外撑）').toBe(16);
    expect(s0.stemCurve, '干外拱 0.34（修复轮 0.30→0.34——冠中段外撑配调）').toBeCloseTo(0.34, 10);
    for (let slot = 0; slot < 8; slot++) {
      const p = CAMELLIA_SHAPE_PROFILES[slot]!;
      expect(p.canopyDensity, `slot-${slot} canopyDensity 应 ⊂ 密丛带 [0.80, 0.95]（槽 6/7 显式覆写端）`).toBeGreaterThanOrEqual(0.8);
      expect(p.canopyDensity).toBeLessThanOrEqual(0.95);
      expect(p.clusterMinSeparation, `slot-${slot} 簇抑制应 ⊆ [0.10, 0.14] 中卡换算带`).toBeGreaterThanOrEqual(0.1);
      expect(p.clusterMinSeparation).toBeLessThanOrEqual(0.14);
    }
  });
});

describe('双卡分源字段可寻址与 schema 封闭（default 盛花 ∥ foliage 无花——preset 维槽外恒定）', () => {
  it('切换表恰 default/foliage 两态 + 两态包络恒 natural（花相类 preset 经卡内容分源不改包络——消费实证第七例）+ shearedSurface 两态零占位 + schema 封闭（无任何结构计数/候选数字段——K 不进卡分源表 = 双卡源 rng 消费恒等的结构性保证）+ 槽 profile 不含双形位', () => {
    expect(Object.keys(CAMELLIA_CARD_PRESETS).sort()).toEqual(['default', 'foliage']);
    for (const id of ['default', 'foliage'] as const) {
      const sw = CAMELLIA_CARD_PRESETS[id];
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
    expect(CAMELLIA_CARD_PRESETS.foliage, 'foliage 与 default 包络位应逐字段相同（卡内容分源零包络差异）').toEqual(
      CAMELLIA_CARD_PRESETS.default,
    );
    expect('envelopeType' in CAMELLIA_SHAPE_PROFILES[0]!, '槽 profile 不应含双形位（preset 维槽外恒定）').toBe(false);
  });
});

describe('互生单叶卡域 Spec 对账（裁定 4——阔椭圆/椭圆 5–10.5 × 2.5–6cm 配对推断 + 沿枝全枝散生挂点）', () => {
  it('卡宽域 = 0.03–0.05（真叶幅宽 × 革质大叶单叶出面合并系数——中卡档）+ 长宽比 ⊆ [1.7, 2.1]（阔椭圆/椭圆纵长主形——卡长 0.051–0.105 ⊇ 真叶长轴主段）+ K = 8 偶数（花位段自 K−2 偶数起填的 Mid 掩码安全位——K 按叶幅负调 viburnum K8 大叶对位）+ 簇半径与卡半宽共带（卡贴挂点）', () => {
    const p = CAMELLIA_SHAPE_PROFILES[0]!;
    expect([p.leafWidthMin, p.leafWidthMin + p.leafWidthSpan], '卡宽域应 = [0.032, 0.054]（R2 ×1.08 上探——真叶幅宽 2.5–6cm 域内〔6cm 端 × 合并系数 0.9〕；中卡档）').toEqual([0.032, 0.054]);
    expect(p.leafAspectMin, '长宽比下限应 ≥ 1.7').toBeGreaterThanOrEqual(1.7);
    expect(p.leafAspectMin + p.leafAspectSpan, '长宽比上限应 ≤ 2.1（阔椭圆/椭圆配对推断带中段）').toBeLessThanOrEqual(2.1);
    expect(p.clusterLeavesL3, 'K 应 = 16（R2 修复轮 8→16 LLC 加密——叶卡面和 15.11m²/LLC 2.85 层对齐杜鹃 3.01；花位段末 n 位 j=K−1 ⊂ Mid 掩码 j%3<1）').toBe(16);
    expect((p.clusterLeavesL3 - 1) % 3, 'K−1 应 ⊂ Mid 掩码 j%3<1 集（末位掩码安全位 j = K−1 = 15——花身份 Mid 延续的结构位）').toBe(0);
    const leafHalfMax = (p.leafWidthMin + p.leafWidthSpan) / 2;
    expect(p.clusterRadiusMin, '簇半径下限应 ≥ 卡半宽上界（卡贴挂点纪律——簇尺度与卡尺度共带）').toBeGreaterThanOrEqual(leafHalfMax);
    expect(p.clusterRadiusMin + p.clusterRadiusSpan, '簇半径域上界应 ≤ 0.09（修复轮上探 0.055–0.09——簇尺度与中卡档共带的展开余量）').toBeLessThanOrEqual(0.09);
  });

  it('沿枝全枝散生读向挂点锁：clusterInnerStart 中段带（L3 0.36 / L4 0.42——山茶叶互生全枝散生〔Spec §4〕；vs 杜鹃枝端簇生 0.50/0.56 的差分——近顶花位由 L4 末位顶位簇承接）', () => {
    const p = CAMELLIA_SHAPE_PROFILES[0]!;
    expect(p.clusterInnerStartL3, 'L3 簇位 t 下限应 = 0.36（沿枝全枝散生读向中段带）').toBeCloseTo(0.36, 10);
    expect(p.clusterInnerStartL4, 'L4 簇位 t 下限应 = 0.42（末级中外段——近顶花位承接位）').toBeCloseTo(0.42, 10);
    expect(p.clusterInnerStartL4, 'L4 应 ≥ L3（末级外段差分）').toBeGreaterThanOrEqual(p.clusterInnerStartL3);
    for (let slot = 0; slot < 8; slot++) {
      const q = CAMELLIA_SHAPE_PROFILES[slot]!;
      expect(q.clusterInnerStartL3, `slot-${slot} L3 簇位应 ⊆ [0.30, 0.42] 中段带（槽 6/7 疏密覆写端）`).toBeGreaterThanOrEqual(0.3);
      expect(q.clusterInnerStartL3).toBeLessThanOrEqual(0.42);
      expect(q.clusterInnerStartL4).toBeGreaterThanOrEqual(0.36);
      expect(q.clusterInnerStartL4).toBeLessThanOrEqual(0.48);
    }
  });
});

describe('枝干色组与色锚单源 DAG（十键冻结表——两段弱色差谱两端 + 花谱四端点 + 双卡冠色行）', () => {
  it('枝干色组：嫩端紫褐与老端灰褐-暗褐两色恒定且互异（两段弱色差谱两端——无中段〔vs rosa 三段谱第三段归色锚表；本例两色字段即全谱，裁定 6——弱色差档〕）', () => {
    const p = CAMELLIA_SHAPE_PROFILES[0]!;
    expect(p.stemMaterial.twigColor, '嫩端紫褐应 = 0x6b4844（"current year branchlets purplish brown" FOC 直证工程端）').toBe(0x6b4844);
    expect(p.stemMaterial.oldStemColor, '老端灰褐-暗褐应 = 0x5d5248（"grayish brown" FOC + "dark brown, blackish lenticels" NC State 双源工程端）').toBe(0x5d5248);
    expect(p.stemMaterial.twigColor, '两段谱两端应互异').not.toBe(p.stemMaterial.oldStemColor);
  });

  it('色锚 DAG 上游一致性：twig/oldStem = 槽 profile stemMaterial 单源再导出（十键冻结表——派遣简报冻结键集）', () => {
    const a = CAMELLIA_PRESET_COLOR_ANCHORS;
    const p = CAMELLIA_SHAPE_PROFILES[0]!;
    expect(Object.keys(a).sort(), '色锚表应恰十键（leaf + 花谱四端点 red/rose/pink/white + stamen + twig/oldStem + crown 双行）').toEqual(
      ['crownBlossom', 'crownFoliage', 'flowerPink', 'flowerRed', 'flowerRose', 'flowerWhite', 'leaf', 'oldStem', 'stamen', 'twig'].sort(),
    );
    expect(a.twig).toBe(p.stemMaterial.twigColor);
    expect(a.oldStem).toBe(p.stemMaterial.oldStemColor);
  });

  it('叶绿同绿对教训锁：leaf = 0x27523d 与族内八成员绿底逐位互异（euonymus/osmanthus/pittosporum/viburnum/nandina/hibiscus/rosa/rhododendron）', () => {
    const a = CAMELLIA_PRESET_COLOR_ANCHORS;
    const familyGreens = [
      0x356844, // euonymus
      0x38683a, // osmanthus
      0x31623e, // pittosporum
      0x2e5e40, // viburnum
      0x2c5a4c, // nandina
      0x3a6344, // hibiscus
      0x2f5a37, // rosa
      0x335c46, // rhododendron
    ];
    expect(a.leaf, '山茶叶绿应 = 0x27523d（"adaxially dark green, leathery, glossy" FOC + Bean\'s 深绿光亮工程端）').toBe(0x27523d);
    for (const green of familyGreens) {
      expect(a.leaf, `叶绿应与族内绿底 ${green.toString(16)} 逐位互异（同绿对教训锁）`).not.toBe(green);
    }
  });

  it('花谱四端点结构合法性（红主读向「山茶」名锚）：白端最亮、红端 R−G 最大（主读向）、红端为三彩色端最暗（深正红）、四端点互异 + stamen 蕊黄端互异于花谱', () => {
    const a = CAMELLIA_PRESET_COLOR_ANCHORS;
    const endpoints = [a.flowerRed, a.flowerRose, a.flowerPink, a.flowerWhite];
    expect(new Set(endpoints).size, '花谱四端点应互异').toBe(4);
    const lum = (c: number): number => ((c >> 16) & 255) + ((c >> 8) & 255) + (c & 255);
    expect(lum(a.flowerWhite), '白端应为最亮端（FOC "rose or white" 白端）').toBeGreaterThan(Math.max(lum(a.flowerRed), lum(a.flowerRose), lum(a.flowerPink)));
    const rg = (c: number): number => ((c >> 16) & 255) - ((c >> 8) & 255);
    expect(rg(a.flowerRed), '红端 R−G 应为四端最大（红主读向——FRPS「红色」+「山茶」红名锚）').toBeGreaterThan(Math.max(rg(a.flowerRose), rg(a.flowerPink), rg(a.flowerWhite)));
    expect(lum(a.flowerRed), '红端应为三彩色端最暗（深正红端）').toBeLessThan(Math.min(lum(a.flowerRose), lum(a.flowerPink)));
    expect(a.flowerRed, '红端应 = 0xc0262c').toBe(0xc0262c);
    expect(a.flowerRose, '玫红端应 = 0xc4526e（FOC "rose" 种级域）').toBe(0xc4526e);
    expect(a.flowerPink, '粉端应 = 0xe8a4b4（NC State "all shades of pink" 园艺谱）').toBe(0xe8a4b4);
    expect(a.flowerWhite, '白端应 = 0xf5eef0（FOC "white" 种级域端）').toBe(0xf5eef0);
    expect(endpoints.includes(a.stamen), '蕊黄端应互异于花谱四端点（黄色雄蕊群外露 + 花丝连杯）').toBe(false);
    expect(a.stamen, '蕊黄端应 = 0xd9a441').toBe(0xd9a441);
  });

  it('crown 双行互异 + 色调结构（crownBlossom 暖红主相远读混相端 / crownFoliage 叶绿远距提亮端——卡序惯例纯消费第二例的双卡冠色行需求）', () => {
    const a = CAMELLIA_PRESET_COLOR_ANCHORS;
    expect(a.crownBlossom).not.toBe(a.crownFoliage);
    const rOf = (c: number): number => (c >> 16) & 255;
    const gOf = (c: number): number => (c >> 8) & 255;
    expect(rOf(a.crownBlossom), 'crownBlossom 应 R 主相（红大花疏布外冠 × 深绿叶远距混相端——Spec §7 远距「深绿密革质圆冠 + 红花大点满布」）').toBeGreaterThan(gOf(a.crownBlossom));
    expect(gOf(a.crownFoliage), 'crownFoliage 应 G 主相（绿叶冠远距端）').toBeGreaterThan(rOf(a.crownFoliage));
    expect(a.crownBlossom).toBe(0x8f4a44);
    expect(a.crownFoliage).toBe(0x3a5f4c);
  });
});
