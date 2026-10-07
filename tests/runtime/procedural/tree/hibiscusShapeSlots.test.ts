/**
 * tests/runtime/procedural/tree/hibiscusShapeSlots.test.ts —— 木槿 8 槽形态
 * 向量表参数面自检测试（T014.5 Step 2——分件组织对称 euonymus/pittosporum/
 * viburnum/nandina ShapeSlots 先例；**本文件 = 参数面自检**：51 字段核对 + 模块头
 * 算术摘要 vs 数据行一致性 + 拓扑展开（皮面数等）+ heightDomain 消费主档 + **w/h
 * Spec 带锁 [0.74, 1.00]**（裁定 7——w/h 首例带内全落成员）+ 双卡分源 schema
 * 封闭 + 色锚单源 DAG——tree workflow §Step 2 纪律，拦截笔误类缺陷〔012.1
 * childPlan 笔误实证〕。几何构建类断言〔皮面实测 / 确定性双建 / 资产路由一致 /
 * 槽间真实差异 / 双卡分源 rng 恒等涌现面〕归 Step 3a 的 Structure / Lod 分件。
 *
 * 覆盖（零 mock——纯配置断言，HIBISCUS_SHAPE_PROFILES 八槽 + HIBISCUS_CARD_
 * PRESETS 双卡分源切换表 + HIBISCUS_PRESET_COLOR_ANCHORS 色锚 = config 雏形的
 * 参数面锁）：
 * - **51/51 纯消费核对（第四轮续证——定稿稳定性）**：契约 9 接口 51 声明属性
 *   逐位可寻址（槽 profile 侧 46 = 35 扁平 + stemMaterial 2 + stems 3 +
 *   levels 4 + childPlan 4；preset 维 5 = envelopeType + shearedSurface +
 *   剪切面 3）——零字段增删/改名的配置侧锁；
 * - 拓扑展开一致性（**4 级链族默认**——「多干直立开张」自由分枝 vs nandina
 *   「少分枝」2 级短链的谱系差分）：childPlan×basalStemCount 展开枝级
 *   [6, 12, 24, 48, 96]（2/2/2/2 均匀叉）、簇位 432（L3 48×3 + L4 96×3——
 *   末两级挂簇）、卡候选 3888（双卡分源共用 K=9 互生单叶列）、皮面 3252
 *   （基盖 per 干 + 管面公式复算）——与模块头算术摘要逐项一致；High 总面结构
 *   性上限 11028 ≤ 灌木带 20000（100% 存活最坏情形——双卡分源共享同一结构性
 *   保证，不依赖实测）；
 * - 结构计数跨槽恒等（伪差异禁止——配置侧锁）：basalStemCount、stems/levels
 *   radial/segs、childPlan、簇位数、每簇卡候选 K、stemRank 数组长度与叶身份类
 *   （单叶卡尺寸/长宽比域、stemMaterial）逐位同 slot-0；canopyDensity ≤ 1；
 *   childPlan 不变式（ts 升序 + 末位 1.0 延伸枝 + phaseStep = 黄金角互生螺旋
 *   ——互生第三成员；**首过渡 ts ≥ 0.30 上中位**〔vase 下段通透带——族谱系
 *   中位：euonymus 0.14–0.18 ↔ nandina 0.42〕）；
 * - heightDomain 消费主档（Step 1 裁定 7）：8 槽域 ⊆ [2.4, 4.0]m 消费主档
 *   （高 2.4–4m 五源 Verified）；slot-0 域中值 = 锚 2.6；体量轴槽分离
 *   （slot-4 域上界 < slot-0 域下界 < slot-5 域下界）；
 * - **w/h Spec 带锁 [0.74, 1.00]**（裁定 7——首例带内全落成员：8 槽冠幅比 ⊆
 *   Spec [0.75, 1.0]（6–10ft ÷ 8–12ft Verified）且 ⊂ 族工程带 [0.74, 1.22]；
 *   直立窄端 > 开展端序；vs nandina 越带证伪例的带内对位）；
 * - 双卡分源字段可寻址（default 盛花绿叶同放 ∥ foliage 无花绿叶两卡源位在
 *   config 中可寻址——preset 维槽外恒定）：切换表恰 default/foliage 两态；
 *   **两态包络恒 natural**（花相类 preset 经卡内容分源不改包络——契约 doc
 *   泛化句消费实证第四例；无 clipped〔裁定 5/6〕）；shearedSurface 两态零占位；
 *   **schema 封闭**（切换表无任何结构计数/候选数字段——双卡源 rng 消费恒等的
 *   结构性保证）；槽 profile 不含双形位；
 * - 互生单叶列卡域 Spec 对账（裁定 3）：卡宽域 = 0.05–0.08（真叶宽 2–4cm × ≈2
 *   家族单叶映射）逐位一致；卡长宽比 ⊆ [1.4, 2.1]（真叶 3–10 × 2–4cm 配对
 *   推断带中段——菱形至三角状卵形）；**K = 9 奇数**（Mid 掩码 j%2<1 下花位序
 *   j = K−1 = 8 恒入选 = 花身份 Mid 延续的结构位——nandina K3 果卡同判例）；
 *   簇半径与卡半宽共带（卡贴挂点）；
 * - 密度轴槽差量：密丛带 0.82–0.96（消费态密植树相——vs nandina 疏朗带）+
 *   账目存活率 ∈ (0,1] + 簇距换算档全槽 ⊆ [0.10, 0.18]（中卡簇尺度换算带）；
 * - 枝干色组：嫩端灰黄绿与老端灰褐两色恒定且互异（两段谱系——嫩枝黄星毛
 *   FRPS ↔ 老枝 Unknown 工程端记档）；
 * - **色锚单源 DAG**（本资产色锚单源在 profile——3b/3c/注册面 import 消费）：
 *   八键冻结（leaf + 花谱四端点白/淡粉/淡紫/紫红 + 瓣基洋红 flowerEye + twig/
 *   oldStem）；twig/oldStem = 槽 profile stemMaterial 单源再导出（DAG 上游一致
 *   性）；叶绿与族内五常绿成员绿底逐位互异（同绿对教训锁 + nandina）；花谱
 *   端点结构合法性（白端最亮、紫红端 R−G 最大〔最饱和红〕、淡紫端 B−R 最大
 *   〔紫调主相〕、四端点互异）；瓣基洋红双色位对比度（flowerEye 比 flowerRose
 *   更深更红——f. amplissimus 瓣内面基部双色锚）。
 */
import { describe, expect, it } from 'vitest';
import {
  HIBISCUS_CARD_PRESETS,
  HIBISCUS_PRESET_COLOR_ANCHORS,
  HIBISCUS_SHAPE_PROFILES,
} from '../../../../src/runtime/procedural/tree/hibiscus/hibiscusShapeProfile';
import type { ShrubShapeProfile } from '../../../../src/runtime/procedural/tree/shrub/shrubShapeProfile';

const SLOT_NAMES = ['标准', '直立窄端', '开展宽端', '偏丛', '小体量', '大体量', '疏朗', '丰满'] as const;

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

describe('51/51 纯消费核对（契约定稿第四轮续证——9 接口 51 声明属性逐位可寻址，零字段增删）', () => {
  it('槽 profile 侧 46：35 扁平字段恰集 + stemMaterial 2 + stems 3 + levels 逐项 4 + childPlan 逐项 2（4 级链）', () => {
    const anchor = HIBISCUS_SHAPE_PROFILES[0]!;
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
      const sw = HIBISCUS_CARD_PRESETS[id];
      expect(Object.keys(sw).sort(), `${id} 切换表应恰 2 键`).toEqual(['envelopeType', 'shearedSurface']);
      expect(Object.keys(sw.shearedSurface).sort(), `${id} 剪切面组应恰 3 键`).toEqual(
        ['shearCenterRatio', 'shearFuzz', 'shearRadiusRatio'],
      );
    }
    expect(46 + 5, '契约 9 接口 51 声明属性全消费').toBe(51);
  });
});

describe('拓扑展开与算术摘要一致性（模块头账目 vs 数据行——笔误拦截；4 级链族默认）', () => {
  it('枝级 [6,12,24,48,96]、簇位 432、卡候选 3888、皮面 3252、High 结构性上限 11028 ≤ 灌木带 20000', () => {
    const anchor = HIBISCUS_SHAPE_PROFILES[0]!;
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
    expect(faces, '皮面数应与模块头摘要一致（基盖 per 干 6×6 + 管面和——segs 6 体量档）').toBe(3252);
    const worstCaseHigh = faces + candidates * 2;
    expect(worstCaseHigh, 'High 总面结构性上限（皮 + 候选×2，100% 存活最坏情形）应与模块头摘要一致').toBe(11028);
    expect(worstCaseHigh, '结构性上限应 ≤ 灌木 LOD 带 High 20000（§5.2 灌木行——实测锁定归 3a/3c）').toBeLessThanOrEqual(20000);
  });

  it('4 级链锁（「多干直立开张」自由分枝——vs nandina 2 级短链的谱系差分）：全槽 levels = childPlan = 4 级', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = HIBISCUS_SHAPE_PROFILES[slot]!;
      expect(p.levels.length, `slot-${slot} levels 应 = 4（4 级链族默认）`).toBe(4);
      expect(p.childPlan.length, `slot-${slot} childPlan 应 = levels 级数（4）`).toBe(p.levels.length);
    }
  });

  it('childPlan 不变式：ts 升序 + 末位 1.0（延伸延续枝）+ phaseStep = 黄金角互生螺旋（非对生 π）；首过渡 ts ≥ 0.30（vase 上中位分枝）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = HIBISCUS_SHAPE_PROFILES[slot]!;
      for (const plan of p.childPlan) {
        const sorted = [...plan.ts].sort((a, b) => a - b);
        expect(plan.ts, `slot-${slot} ts 应升序`).toEqual(sorted);
        expect(plan.ts[plan.ts.length - 1]!, `slot-${slot} ts 末位应 = 1.0（延伸延续枝）`).toBe(1);
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 > 0`).toBeGreaterThan(0);
        // 互生螺旋方位律：黄金角 ≈ 137.5° 步进（「叶互生」FRPS——互生第三成员
        // vs euonymus/viburnum π 对生二列——族内叶序谱）
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 = 黄金角 π(3−√5)（互生叶序级内方位律）`).toBeCloseTo(GOLDEN_ANGLE, 10);
        expect(Math.abs(plan.phaseStep - Math.PI), `slot-${slot} phaseStep 应非 π（互生 vs 对生差分）`).toBeGreaterThan(0.5);
      }
      // 首过渡上中位 = 干→L1 vase 下段通透带（族谱系中位：euonymus 0.14–0.18 近地面
      // ↔ nandina 0.42 上部裸茎——直立开张株型中下段分枝）
      expect(p.childPlan[0]!.ts[0]!, '首过渡 ts 首值应为上中位（≥ 0.30——vase 下段通透带读向）').toBeGreaterThanOrEqual(0.3);
      expect(p.childPlan[0]!.ts[0]!, '首过渡 ts 首值应为中下段分枝（< 0.40——vs nandina 0.42 上部裸茎的谱系差分）').toBeLessThan(0.4);
    }
  });
});

describe('结构计数跨槽恒等（伪差异禁止——配置侧锁）', () => {
  it('8 槽结构计数类字段 / 叶身份类 / stemRank 数组长度逐位同 slot-0；canopyDensity ≤ 1', () => {
    const anchor = HIBISCUS_SHAPE_PROFILES[0]!;
    expect(HIBISCUS_SHAPE_PROFILES).toHaveLength(8);
    for (let slot = 1; slot < 8; slot++) {
      const p = HIBISCUS_SHAPE_PROFILES[slot]!;
      // 结构计数类（改值即改皮面数 / rng 消费次数——槽间禁改）
      expect(p.basalStemCount, `slot-${slot} basalStemCount`).toBe(anchor.basalStemCount);
      expect(p.stems.radial, `slot-${slot} stems.radial`).toBe(anchor.stems.radial);
      expect(p.stems.segs, `slot-${slot} stems.segs`).toBe(anchor.stems.segs);
      expect(p.clustersL3, `slot-${slot} clustersL3`).toBe(anchor.clustersL3);
      expect(p.clustersL4, `slot-${slot} clustersL4`).toBe(anchor.clustersL4);
      expect(p.clusterLeavesL3, `slot-${slot} clusterLeavesL3（K——槽间卡源间双恒等）`).toBe(anchor.clusterLeavesL3);
      expect(p.clusterLeavesL4, `slot-${slot} clusterLeavesL4`).toBe(anchor.clusterLeavesL4);
      expect(
        p.levels.map((l) => `${l.radial}/${l.segs}`),
        `slot-${slot} levels radial/segs`,
      ).toEqual(anchor.levels.map((l) => `${l.radial}/${l.segs}`));
      expect(p.childPlan, `slot-${slot} childPlan`).toEqual(anchor.childPlan);
      // stemRank 数组长度恒等（值 = 连续可差量——偏丛槽 3 覆写）
      expect(p.stemRankLength.length, `slot-${slot} stemRankLength 长度`).toBe(anchor.basalStemCount);
      expect(p.stemRankRadius.length, `slot-${slot} stemRankRadius 长度`).toBe(anchor.basalStemCount);
      // 叶身份（单叶卡尺寸/长宽比域槽间不动——1 卡 = 叶量质量单元）
      expect(p.leafWidthMin, `slot-${slot} leafWidthMin`).toBe(anchor.leafWidthMin);
      expect(p.leafWidthSpan, `slot-${slot} leafWidthSpan`).toBe(anchor.leafWidthSpan);
      expect(p.leafAspectMin, `slot-${slot} leafAspectMin`).toBe(anchor.leafAspectMin);
      expect(p.leafAspectSpan, `slot-${slot} leafAspectSpan`).toBe(anchor.leafAspectSpan);
      // 枝干色组槽间恒等（身份）
      expect(p.stemMaterial, `slot-${slot} stemMaterial 应 spread 继承 slot-0`).toEqual(anchor.stemMaterial);
      // 消费端 Math.min(1,·) 截断——>1 为无效值禁出现
      expect(p.canopyDensity, `slot-${slot} canopyDensity 应 ≤ 1`).toBeLessThanOrEqual(1);
    }
  });

  it('拓扑展开逐槽复算：8 槽皮面全部 3252、枝级 [6,12,24,48,96]（恒等的公式面验证）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = HIBISCUS_SHAPE_PROFILES[slot]!;
      expect(levelBranches(p), `slot-${slot} ${SLOT_NAMES[slot]} 枝级应恒等`).toEqual([6, 12, 24, 48, 96]);
      expect(skinFaces(p, levelBranches(p)), `slot-${slot} ${SLOT_NAMES[slot]} 皮面数应恒等`).toBe(3252);
    }
  });

  it('直立开张谱锁（upright spreading / vase-shaped [3][5][8]）：slot-0 stemLean 5–14°（高于 nandina 2–6° 直立窄带 / 低于 viburnum 5–20° 宽幅的谱系中带）+ stemCurve 0.26 开张中拱', () => {
    const p = HIBISCUS_SHAPE_PROFILES[0]!;
    expect(p.stemLeanMin, 'slot-0 干倾角下限应 = 5°（直立开张谱工程定档）').toBeCloseTo(5, 10);
    expect(p.stemLeanMin + p.stemLeanSpan, 'slot-0 干倾角域上界应 = 14°（谱系中带——散布混合）').toBeCloseTo(14, 10);
    expect(p.stemCurve, 'slot-0 干外拱应 = 0.26（vase 上段开张的中拱档）').toBeCloseTo(0.26, 10);
    // 谱系对位：直立端收 / 开张端放（干姿物理轴跨槽展开）
    const s1 = HIBISCUS_SHAPE_PROFILES[1]!;
    expect(s1.stemLeanMin + s1.stemLeanSpan, 'slot-1 直立窄端域上界应 < slot-0').toBeLessThan(14);
    const s2 = HIBISCUS_SHAPE_PROFILES[2]!;
    expect(s2.stemLeanMin, 'slot-2 开展端域下限应 > slot-0').toBeGreaterThan(5);
  });
});

describe('heightDomain 消费主档断言（Step 1 裁定 7——体量差异轴）', () => {
  it('8 槽域 ⊆ 消费主档 [2.4, 4.0]m（高 2.4–4m = 8–12ft 五源一致 [3][5] + 中文源 [1][2]）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const [min, span] = HIBISCUS_SHAPE_PROFILES[slot]!.heightDomain;
      expect(span, `slot-${slot} span 应 > 0`).toBeGreaterThan(0);
      expect(min, `slot-${slot} 域下限应 ≥ 消费主档 2.4（2.4m = 五源带下界）`).toBeGreaterThanOrEqual(2.4);
      expect(min + span, `slot-${slot} 域上限应 ≤ 消费主档 4.0（4m 上端老株语境带界）`).toBeLessThanOrEqual(4.0);
    }
  });

  it('slot-0 域中值 = 锚 2.6m（消费主档中位段——中大灌木段中位，裁定 7）', () => {
    const [min, span] = HIBISCUS_SHAPE_PROFILES[0]!.heightDomain;
    expect(min + span / 2, 'slot-0 锚应 = 2.6').toBeCloseTo(2.6, 10);
  });

  it('体量轴槽分离：slot-4（小体量）域上界 < slot-0 域下界 < slot-5（大体量）域下界——涌现域互不重叠', () => {
    const s4 = HIBISCUS_SHAPE_PROFILES[4]!.heightDomain;
    const s0 = HIBISCUS_SHAPE_PROFILES[0]!.heightDomain;
    const s5 = HIBISCUS_SHAPE_PROFILES[5]!.heightDomain;
    expect(s4[0] + s4[1], 'slot-4 域上界应 < slot-0 域下界').toBeLessThan(s0[0]);
    expect(s0[0], 'slot-0 域下界应 < slot-5 域下界').toBeLessThan(s5[0]);
  });
});

describe('w/h Spec 带锁 [0.74, 1.00]（Step 1 裁定 7——首例带内全落成员）', () => {
  it('8 槽冠幅比 ⊆ [0.74, 1.00]（Spec 带 [0.75, 1.0]——6–10ft ÷ 8–12ft 跨度比 Verified；⊂ 族工程带 [0.74, 1.22] 不越带——vs nandina 越带证伪例）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const w = HIBISCUS_SHAPE_PROFILES[slot]!.envelopeWidthRatio;
      expect(w, `slot-${slot} 冠幅比应 ≥ 0.74（族工程带下界 = Spec 带下界段）`).toBeGreaterThanOrEqual(0.74);
      expect(w, `slot-${slot} 冠幅比应 ≤ 1.00（Spec 带上界——不越带）`).toBeLessThanOrEqual(1.0);
    }
  });

  it('直立开张主锚：slot-0 = 0.84；开展端 > 标准锚 > 直立窄端序（vase 冠形轴槽内展开）', () => {
    expect(HIBISCUS_SHAPE_PROFILES[0]!.envelopeWidthRatio, 'slot-0 主锚应 = 0.84（Spec 带中位）').toBeCloseTo(0.84, 10);
    expect(HIBISCUS_SHAPE_PROFILES[2]!.envelopeWidthRatio, 'slot-2 开展端应 > slot-0').toBeGreaterThan(
      HIBISCUS_SHAPE_PROFILES[0]!.envelopeWidthRatio,
    );
    expect(HIBISCUS_SHAPE_PROFILES[0]!.envelopeWidthRatio, 'slot-0 应 > slot-1 直立窄端').toBeGreaterThan(
      HIBISCUS_SHAPE_PROFILES[1]!.envelopeWidthRatio,
    );
  });
});

describe('双卡分源字段断言（default 盛花绿叶同放 ∥ foliage 无花绿叶两卡源位在 config 中可寻址——preset 维槽外恒定）', () => {
  /** 切换表 schema 封闭清单——任何结构计数/候选数字段进表即红（双卡源 rng 消费恒等的结构性保证） */
  const SWITCH_SCHEMA = ['envelopeType', 'shearedSurface'] as const;
  const SHEAR_SCHEMA = ['shearCenterRatio', 'shearFuzz', 'shearRadiusRatio'] as const;

  it('切换表恰两态 default/foliage，且 schema 封闭（无结构计数/候选数字段）', () => {
    expect(Object.keys(HIBISCUS_CARD_PRESETS).sort()).toEqual(['default', 'foliage']);
    for (const id of ['default', 'foliage'] as const) {
      const sw = HIBISCUS_CARD_PRESETS[id];
      expect(Object.keys(sw).sort(), `${id} 卡分源开关键应为封闭 schema（无结构计数字段）`).toEqual(
        [...SWITCH_SCHEMA].sort(),
      );
      expect(Object.keys(sw.shearedSurface).sort(), `${id} 剪切面组应为封闭 schema`).toEqual(
        [...SHEAR_SCHEMA].sort(),
      );
    }
  });

  it('两卡源包络恒 natural（花相类 preset 经卡内容分源不改包络——014.5 无 clipped〔裁定 5/6〕）；剪切面两态零占位', () => {
    const def = HIBISCUS_CARD_PRESETS.default;
    expect(def.envelopeType, 'default 包络类型应 = natural（盛花绿叶同放身份卡）').toBe('natural');
    const fol = HIBISCUS_CARD_PRESETS.foliage;
    expect(fol.envelopeType, 'foliage 包络类型应恒 = natural（无花卡内容分源——envelopeType 开关不消费）').toBe('natural');
    for (const id of ['default', 'foliage'] as const) {
      const sw = HIBISCUS_CARD_PRESETS[id];
      expect(sw.shearedSurface.shearRadiusRatio, `${id} 剪切面应零占位（专路不实现——shearedSurface 零占位同 natural 语义）`).toBe(0);
      expect(sw.shearedSurface.shearCenterRatio, `${id} 剪切球心比应零占位`).toBe(0);
      expect(sw.shearedSurface.shearFuzz, `${id} 剪切面微参差应零占位`).toBe(0);
    }
    // 包络逐字段相同 = 卡分源零包络差异的显式锁（default ∥ foliage 唯一差异 = 卡内容源〔3a/3b〕）
    expect(HIBISCUS_CARD_PRESETS.foliage, 'foliage 与 default 包络位应逐字段相同（卡内容分源）').toEqual(
      HIBISCUS_CARD_PRESETS.default,
    );
  });

  it('双形位不在槽 profile（preset 维槽外恒定——骨架/簇位/花位候选生成不读 preset 的参数面锁）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = HIBISCUS_SHAPE_PROFILES[slot]!;
      expect('envelopeType' in p, `slot-${slot} 槽 profile 不应含 envelopeType（preset 维）`).toBe(false);
      expect('shearedSurface' in p, `slot-${slot} 槽 profile 不应含 shearedSurface（preset 维）`).toBe(false);
    }
  });
});

describe('互生单叶列卡域与密度轴 Spec 对账（契约 leafWidth/leafAspect——双卡分源共用叶身份；裁定 3 互生第二例〔灌木〕）', () => {
  it('卡宽域 = 0.05–0.08（真叶宽 2–4cm × ≈2 家族单叶映射——中卡档）逐位一致；卡长宽比 ⊆ [1.4, 2.1]（真叶 3–10 × 2–4cm 配对推断带中段——菱形至三角状卵形）', () => {
    const p = HIBISCUS_SHAPE_PROFILES[0]!;
    expect(p.leafWidthMin, '卡宽下限应 = 0.05（真叶宽 2cm × ≈2 家族映射收口）').toBeCloseTo(0.05, 10);
    expect(p.leafWidthMin + p.leafWidthSpan, '卡宽上限应 = 0.08（真叶宽 4cm × ≈2——euonymus 0.04–0.06 与 viburnum 0.09–0.16 之间的中卡档）').toBeCloseTo(0.08, 10);
    // 菱形至三角状卵形轮廓（菱形轮廓 / 中上部两缺刻三裂 / 不整齐齿缺缘 / 先端钝归 3b SDF）
    expect(p.leafAspectMin, '卡长宽比下限应 ≥ 1.4（配对推断带中段）').toBeGreaterThanOrEqual(1.4);
    expect(p.leafAspectMin + p.leafAspectSpan, '卡长宽比上限应 ≤ 2.1（菱形中长带）').toBeLessThanOrEqual(2.1);
    expect(p.leafAspectSpan, '单叶卡长宽比非冻结（span > 0）').toBeGreaterThan(0);
    // 簇半径与卡尺度共带（卡贴挂点纪律：簇半径 ≈ 卡半宽 0.025–0.04 + 展开余量）
    expect(p.clusterRadiusMin, '簇半径下限应 ≥ 卡半宽下限（0.05/2——卡贴挂点）').toBeGreaterThanOrEqual(p.leafWidthMin / 2);
    expect(p.clusterRadiusMin + p.clusterRadiusSpan, '簇半径上限应 ≈ 卡半宽带外沿（0.09——中卡簇档）').toBeLessThanOrEqual(0.1);
  });

  it('K = 9 奇数（互生单叶列 + **花位 Mid 延续结构位**：Mid 掩码 j%2<1 下花位序 j = K−1 = 8 恒入选——nandina K3 果卡同判例；vs euonymus K12 对列 / pittosporum K16 轮盘 / viburnum K8 对列 / nandina K3 复叶）', () => {
    const p = HIBISCUS_SHAPE_PROFILES[0]!;
    expect(p.clusterLeavesL3, 'K 应 = 9（中卡中位 + 奇数花位延续结构位）').toBe(9);
    expect(p.clusterLeavesL3 % 2, 'K 应为奇数（掩码 j%2<1 保持末位 j = K−1——花身份 Mid 延续）').toBe(1);
  });

  it('密度轴槽差量：密丛带 0.82–0.96（消费态密植树相 vs nandina 疏朗带 0.76–0.92）；slot-6 < slot-0 < slot-7', () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = HIBISCUS_SHAPE_PROFILES[slot]!.canopyDensity;
      expect(d, `slot-${slot} canopyDensity 应落密丛带 [0.82, 0.96]（密植树相差分）`).toBeGreaterThanOrEqual(0.82);
      expect(d).toBeLessThanOrEqual(0.96);
      const keep = HIBISCUS_SHAPE_PROFILES[slot]!.cardKeepRatio;
      expect(keep, `slot-${slot} 账目存活率应 ∈ (0, 1]`).toBeGreaterThan(0);
      expect(keep).toBeLessThanOrEqual(1);
    }
    expect(HIBISCUS_SHAPE_PROFILES[6]!.canopyDensity, 'slot-6 疏端应 < slot-0').toBeLessThan(
      HIBISCUS_SHAPE_PROFILES[0]!.canopyDensity,
    );
    expect(HIBISCUS_SHAPE_PROFILES[0]!.canopyDensity, 'slot-0 应 < slot-7 密端').toBeLessThan(
      HIBISCUS_SHAPE_PROFILES[7]!.canopyDensity,
    );
  });

  it('簇距换算档（簇尺度换算纪律——precedents/shrub.md）：slot-0 = 0.13 中卡换算定档；全槽 ⊆ [0.10, 0.18]；疏密相对覆写', () => {
    expect(HIBISCUS_SHAPE_PROFILES[0]!.clusterMinSeparation, 'slot-0 簇距应 = 0.13（簇 nominal 半径 0.05–0.09 ≈ euonymus 有效档 2–3× 的换算下调）').toBeCloseTo(0.13, 10);
    for (let slot = 0; slot < 8; slot++) {
      const sep = HIBISCUS_SHAPE_PROFILES[slot]!.clusterMinSeparation;
      expect(sep, `slot-${slot} 簇距应 ≥ 0.10（密端收口下限）`).toBeGreaterThanOrEqual(0.1);
      expect(sep, `slot-${slot} 簇距应 ≤ 0.18（疏端覆写上限）`).toBeLessThanOrEqual(0.18);
    }
    expect(HIBISCUS_SHAPE_PROFILES[6]!.clusterMinSeparation, 'slot-6 疏端簇距应 > slot-0').toBeGreaterThan(
      HIBISCUS_SHAPE_PROFILES[0]!.clusterMinSeparation,
    );
    expect(HIBISCUS_SHAPE_PROFILES[7]!.clusterMinSeparation, 'slot-7 密端簇距应 < slot-0').toBeLessThan(
      HIBISCUS_SHAPE_PROFILES[0]!.clusterMinSeparation,
    );
  });

  it('枝干色组：嫩端灰黄绿与老端灰褐两色恒定且互异（两段谱系——嫩枝黄色星状毛 FRPS ↔ 老枝 Unknown 工程端记档）', () => {
    const m = HIBISCUS_SHAPE_PROFILES[0]!.stemMaterial;
    expect(m.twigColor, '嫩枝色应 > 0（sRGB hex）').toBeGreaterThan(0);
    expect(m.oldStemColor, '老干色应 > 0（sRGB hex）').toBeGreaterThan(0);
    expect(m.twigColor, '嫩端灰黄绿与老端灰褐应互异（枝龄梯度）').not.toBe(m.oldStemColor);
  });
});

describe('色锚单源 DAG（HIBISCUS_PRESET_COLOR_ANCHORS——3b/3c/注册面 import 单源，禁手写十六进制散布）', () => {
  it('十键冻结表（合并对账项② 增 column/crownBlossom 两键）：恰 leaf/flowerWhite/flowerPink/flowerLilac/flowerRose/flowerEye/column/crownBlossom/twig/oldStem', () => {
    expect(Object.keys(HIBISCUS_PRESET_COLOR_ANCHORS).sort()).toEqual(
      ['column', 'crownBlossom', 'flowerEye', 'flowerLilac', 'flowerPink', 'flowerRose', 'flowerWhite', 'leaf', 'oldStem', 'twig'],
    );
    for (const v of Object.values(HIBISCUS_PRESET_COLOR_ANCHORS)) {
      expect(v, '色锚值应 > 0（sRGB hex）').toBeGreaterThan(0);
    }
  });

  it('twig/oldStem = 槽 profile stemMaterial 单源再导出（DAG 上游一致性）', () => {
    const m = HIBISCUS_SHAPE_PROFILES[0]!.stemMaterial;
    expect(HIBISCUS_PRESET_COLOR_ANCHORS.twig, 'twig 锚应 = profile stemMaterial.twigColor（单源无双写）').toBe(m.twigColor);
    expect(HIBISCUS_PRESET_COLOR_ANCHORS.oldStem, 'oldStem 锚应 = profile stemMaterial.oldStemColor（单源无双写）').toBe(m.oldStemColor);
  });

  it('叶盛夏浓绿与族内五常绿成员绿底逐位互异（同绿对教训锁——euonymus 0x356844 / osmanthus 0x38683a / pittosporum 0x31623e / viburnum 0x2e5e40 / nandina 0x2c5a4c）', () => {
    const leaf = HIBISCUS_PRESET_COLOR_ANCHORS.leaf;
    expect(leaf, '≠ euonymus 0x356844（逐位）').not.toBe(0x356844);
    expect(leaf, '≠ osmanthus 0x38683a（逐位）').not.toBe(0x38683a);
    expect(leaf, '≠ pittosporum 0x31623e（逐位）').not.toBe(0x31623e);
    expect(leaf, '≠ viburnum 0x2e5e40（逐位）').not.toBe(0x2e5e40);
    expect(leaf, '≠ nandina 0x2c5a4c（逐位）').not.toBe(0x2c5a4c);
  });

  it('花谱四端点结构合法性（白/淡粉红/淡紫/紫红 FRPS [1][2]）：白端全谱最亮、紫红端 R−G 最大（最饱和红）、淡紫端 B−R 最大（紫调主相）、四端点互异', () => {
    const a = HIBISCUS_PRESET_COLOR_ANCHORS;
    const ch = (c: number, i: number) => (c >> (16 - i * 8)) & 0xff;
    const lum = (c: number) => ch(c, 0) + ch(c, 1) + ch(c, 2);
    const four = [a.flowerWhite, a.flowerPink, a.flowerLilac, a.flowerRose] as const;
    // 四端点互异
    expect(new Set(four).size, '花谱四端点应互异').toBe(4);
    // 白端最亮（near-white 暖调）
    for (const c of [a.flowerPink, a.flowerLilac, a.flowerRose]) {
      expect(lum(a.flowerWhite), 'flowerWhite 应为全谱最亮端').toBeGreaterThan(lum(c));
    }
    // 紫红端 R−G 最大（高饱和紫红）
    for (const c of [a.flowerWhite, a.flowerPink, a.flowerLilac]) {
      expect(ch(a.flowerRose, 0) - ch(a.flowerRose, 1), 'flowerRose R−G 应为四端最大（紫红饱和端）').toBeGreaterThan(
        ch(c, 0) - ch(c, 1),
      );
    }
    // 淡紫端 B−R 最大（紫调主相——default 谱中心端）
    for (const c of [a.flowerWhite, a.flowerPink, a.flowerRose]) {
      expect(ch(a.flowerLilac, 2) - ch(a.flowerLilac, 0), 'flowerLilac B−R 应为四端最大（紫调主相）').toBeGreaterThan(
        ch(c, 2) - ch(c, 0),
      );
    }
  });

  it('瓣基洋红双色位对比度（f. amplissimus「瓣内面基部洋红」[2] 锚）：flowerEye 比 flowerRose 更深更红（R−G 更大 + 亮度更低）', () => {
    const a = HIBISCUS_PRESET_COLOR_ANCHORS;
    const ch = (c: number, i: number) => (c >> (16 - i * 8)) & 0xff;
    const lum = (c: number) => ch(c, 0) + ch(c, 1) + ch(c, 2);
    expect(a.flowerEye, 'flowerEye 应与 flowerRose 互异（双色位两端）').not.toBe(a.flowerRose);
    expect(ch(a.flowerEye, 0) - ch(a.flowerEye, 1), 'flowerEye R−G 应 > flowerRose（瓣基深洋红端）').toBeGreaterThan(
      ch(a.flowerRose, 0) - ch(a.flowerRose, 1),
    );
    expect(lum(a.flowerEye), 'flowerEye 亮度应 < flowerRose（瓣基深色端）').toBeLessThan(lum(a.flowerRose));
  });
});
