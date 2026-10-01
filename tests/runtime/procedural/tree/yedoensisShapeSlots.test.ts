/**
 * tests/runtime/procedural/tree/yedoensisShapeSlots.test.ts —— 东京樱花 8 槽形态向量表
 * 参数面自检测试（T013.1 Step 2——分件组织对称 koelreuteriaShapeSlots 先例；**本文件
 * = 参数面自检**：模块头算术摘要 vs 数据行一致性 + 拓扑展开（皮面数等）+ 双卡人口
 * 参数完整性——tree workflow §Step 2 纪律，拦截笔误类缺陷〔012.1 childPlan 笔误
 * 实证〕。几何构建类断言〔皮面实测 / 确定性双建 / 资产路由一致 / 槽间真实差异 /
 * 物种锚点 / 通透与预算带〕归 Step 3a 的 Structure / Lod 分件——几何尚不存在，
 * 本文件零几何依赖）。
 *
 * 覆盖（零 mock——纯配置断言，YEDOENSIS_SHAPE_PROFILES 八槽 + 双卡人口表 = config
 * 雏形的参数面锁）：
 * - 拓扑展开一致性：childPlan×scaffoldCount 展开五级枝数 [6,18,54,162,324]、簇位
 *   810、卡候选 8100（双卡共用 K=10）、皮面 20782（管面 radial×segs×2 + 干基盖
 *   radial 公式复算）——与模块头算术摘要逐项一致；High 总面结构性上限 36982 ≤
 *   家族行 40000（100% 存活最坏情形——default 卡花壳满布档的预算结构性保证）；
 * - 结构计数跨槽恒等（伪差异禁止——配置侧锁）：trunk/levels radial/segs、childPlan、
 *   簇位数、每簇卡候选 K、voidCount、scaffoldCount 与叶卡尺寸/长宽比域（叶身份）
 *   逐位同 slot-0；barkRelief 槽间恒等；canopyDensity ≤ 1；childPlan 不变式
 *   （ts 升序 + 末位 1.0 延伸枝 + phaseStep > 0）；树皮谐波奈奎斯特边际
 *   （max(harmonics) ≤ trunk.radial/2 − 1）；
 * - 双卡人口参数完整性：人口表恰两态（default/foliage）；**schema 封闭**（无任何
 *   结构计数/候选数字段——双卡 rng 消费恒等的结构性保证，见 shapeProfile 模块头
 *   设计 ②③）；冠面配比三分量和恒 1；default 三比例落 Spec 照片双问承重带
 *   （花 0.80–0.90 / 叶 0–0.05 / 裸枝 0.10–0.15）；foliage 无花卡（flower=0、地板
 *   0=不抬升）；M25 白覆盖目标带 = [0.75, 0.90]（工程校准锚——花壳密度无族级基线
 *   带记档）；
 * - 花簇卡语言 Spec 对账：朵数域 3–6（FRPS 主锚 3–4 + NC/Bean's 域宽）、花径域
 *   0.030–0.035 m、花梗域 0.020–0.025 m（FRPS 量测原句 Verified）、卡宽域正域 +
 *   宽/长比冻结 0.85（材质-几何冻结接口）；
 * - 叶卡域 Spec 对账：卡宽域 = 真叶宽域 2.5–7 cm × ≈2 单叶映射（夏栎第一实例口径）
 *   逐位一致；长宽比域落配对推断带 [1.5, 2.5]。
 */
import { describe, expect, it } from 'vitest';
import {
  YEDOENSIS_CARD_POPULATIONS,
  YEDOENSIS_FLOWER_CLUSTER_CARD,
  YEDOENSIS_M25_WHITE_COVERAGE_BAND,
  YEDOENSIS_SHAPE_PROFILES,
} from '../../../../src/runtime/procedural/tree/yedoensis/yedoensisShapeProfile';
import type { BroadleafShapeProfile } from '../../../../src/runtime/procedural/tree/broadleaf/broadleafShapeProfile';

const SLOT_NAMES = ['标准', '挺拔', '展开', '偏冠', '低冠', '高冠', '疏松', '丰满'] as const;

/** 五级枝数展开：L1 = scaffoldCount + 1 领导枝；逐级 × childPlan 挂点数 */
function levelBranches(p: BroadleafShapeProfile): number[] {
  const counts: number[] = [p.scaffoldCount + 1];
  for (const plan of p.childPlan) {
    counts.push(counts[counts.length - 1]! * plan.ts.length);
  }
  return counts;
}

/** 皮面数 = 干基盖（trunk.radial）+ 干管面（radial×segs×2）+ 逐级枝管面（枝数×radial×segs×2）
 *  ——族内拓扑展开口径（koelreuteria 同拓扑同数 20782 的公式复算） */
function skinFaces(p: BroadleafShapeProfile, branches: number[]): number {
  let total = p.trunk.radial + p.trunk.radial * p.trunk.segs * 2;
  p.levels.forEach((level, i) => {
    total += branches[i]! * level.radial * level.segs * 2;
  });
  return total;
}

/** 簇位数 = L4 枝数×clustersL4 + L5 枝数×clustersL5 */
function clusterSites(p: BroadleafShapeProfile, branches: number[]): number {
  return branches[3]! * p.clustersL4 + branches[4]! * p.clustersL5;
}

describe('拓扑展开与算术摘要一致性（模块头账目 vs 数据行——笔误拦截）', () => {
  it('五级枝数 [6,18,54,162,324]、簇位 810、卡候选 8100、皮面 20782、High 结构性上限 36982 ≤ 40000', () => {
    const anchor = YEDOENSIS_SHAPE_PROFILES[0]!;
    const branches = levelBranches(anchor);
    expect(branches, 'childPlan×scaffoldCount 展开应与模块头摘要一致').toEqual([6, 18, 54, 162, 324]);
    const sites = clusterSites(anchor, branches);
    expect(sites, '簇位数应与模块头摘要一致（L4 162×1 + L5 324×2）').toBe(810);
    // K = 双卡共用候选数：L4/L5 每簇卡候选必须相等（「同槽同消费次数」的卡间恒等面）
    expect(anchor.clusterLeavesL5, 'K 应 L4/L5 相等（双卡共用候选流）').toBe(anchor.clusterLeavesL4);
    const candidates = sites * anchor.clusterLeavesL5;
    expect(candidates, '卡候选总数应与模块头摘要一致（810×K=10——双卡共用）').toBe(8100);
    const faces = skinFaces(anchor, branches);
    expect(faces, '皮面数应与模块头摘要一致（干基盖 14 + 管面和）').toBe(20782);
    const worstCaseHigh = faces + candidates * 2;
    expect(worstCaseHigh, 'High 总面结构性上限（皮 + 候选×2，100% 存活最坏情形）应 ≤ 家族行 40000').toBe(36982);
    expect(worstCaseHigh).toBeLessThanOrEqual(40000);
  });

  it('childPlan 不变式：ts 升序 + 末位 1.0（延伸延续枝）+ phaseStep > 0', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = YEDOENSIS_SHAPE_PROFILES[slot]!;
      expect(p.childPlan.length, `slot-${slot} 过渡级数`).toBe(4);
      for (const plan of p.childPlan) {
        const sorted = [...plan.ts].sort((a, b) => a - b);
        expect(plan.ts, `slot-${slot} ts 应升序`).toEqual(sorted);
        expect(plan.ts[plan.ts.length - 1]!, `slot-${slot} ts 末位应 = 1.0（延伸延续枝）`).toBe(1);
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 > 0`).toBeGreaterThan(0);
      }
    }
  });
});

describe('结构计数跨槽恒等（伪差异禁止——配置侧锁）', () => {
  it('8 槽结构计数类字段 / 叶卡尺寸域 / barkRelief 逐位同 slot-0；canopyDensity ≤ 1', () => {
    const anchor = YEDOENSIS_SHAPE_PROFILES[0]!;
    expect(YEDOENSIS_SHAPE_PROFILES).toHaveLength(8);
    for (let slot = 1; slot < 8; slot++) {
      const p = YEDOENSIS_SHAPE_PROFILES[slot]!;
      // 结构计数类（改值即改皮面数 / rng 消费次数——槽间禁改）
      expect(p.trunk.radial, `slot-${slot} trunk.radial`).toBe(anchor.trunk.radial);
      expect(p.trunk.segs, `slot-${slot} trunk.segs`).toBe(anchor.trunk.segs);
      expect(p.scaffoldCount, `slot-${slot} scaffoldCount`).toBe(anchor.scaffoldCount);
      expect(p.voidCount, `slot-${slot} voidCount`).toBe(anchor.voidCount);
      expect(p.clustersL5, `slot-${slot} clustersL5`).toBe(anchor.clustersL5);
      expect(p.clustersL4, `slot-${slot} clustersL4`).toBe(anchor.clustersL4);
      expect(p.clusterLeavesL5, `slot-${slot} clusterLeavesL5（K——槽间卡间双恒等）`).toBe(anchor.clusterLeavesL5);
      expect(p.clusterLeavesL4, `slot-${slot} clusterLeavesL4`).toBe(anchor.clusterLeavesL4);
      expect(
        p.levels.map((l) => `${l.radial}/${l.segs}`),
        `slot-${slot} levels radial/segs`,
      ).toEqual(anchor.levels.map((l) => `${l.radial}/${l.segs}`));
      expect(p.childPlan, `slot-${slot} childPlan`).toEqual(anchor.childPlan);
      // 叶身份（卡尺寸/长宽比域槽间不动——foliage 主卡 + default 零星叶共用）
      expect(p.leafWidthMin, `slot-${slot} leafWidthMin`).toBe(anchor.leafWidthMin);
      expect(p.leafWidthSpan, `slot-${slot} leafWidthSpan`).toBe(anchor.leafWidthSpan);
      expect(p.leafAspectMin, `slot-${slot} leafAspectMin`).toBe(anchor.leafAspectMin);
      expect(p.leafAspectSpan, `slot-${slot} leafAspectSpan`).toBe(anchor.leafAspectSpan);
      // 树皮微起伏槽间恒等（非形态差异维度——slot-0 定义 spread 继承）
      expect(p.barkRelief, `slot-${slot} barkRelief 应 spread 继承 slot-0`).toEqual(anchor.barkRelief);
      // 消费端 Math.min(1,·) 截断——>1 为无效值禁出现
      expect(p.canopyDensity, `slot-${slot} canopyDensity 应 ≤ 1`).toBeLessThanOrEqual(1);
    }
  });

  it('拓扑展开逐槽复算：8 槽皮面全部 20782、五级枝数 [6,18,54,162,324]（恒等的公式面验证）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = YEDOENSIS_SHAPE_PROFILES[slot]!;
      expect(levelBranches(p), `slot-${slot} ${SLOT_NAMES[slot]} 五级枝数应恒等`).toEqual([6, 18, 54, 162, 324]);
      expect(skinFaces(p, levelBranches(p)), `slot-${slot} ${SLOT_NAMES[slot]} 皮面数应恒等`).toBe(20782);
    }
  });

  it('树皮谐波奈奎斯特边际：max(harmonics) ≤ trunk.radial/2 − 1（家族边际纪律）', () => {
    const p = YEDOENSIS_SHAPE_PROFILES[0]!;
    const maxHarmonic = Math.max(...p.barkRelief.harmonics);
    expect(maxHarmonic).toBeLessThanOrEqual(p.trunk.radial / 2 - 1);
  });
});

describe('双卡人口参数完整性（default / foliage 两态——花卡语言首证的参数面锁）', () => {
  /** 人口表 schema 封闭清单——任何结构计数/候选数字段进表即红（双卡 rng 消费恒等的结构性保证） */
  const POPULATION_SCHEMA = ['flowerFraction', 'leafFraction', 'bareFraction', 'shellSurvivalFloor'] as const;

  it('人口表恰两态 default/foliage，且 schema 封闭（无结构计数/候选数字段）', () => {
    expect(Object.keys(YEDOENSIS_CARD_POPULATIONS).sort()).toEqual(['default', 'foliage']);
    for (const id of ['default', 'foliage'] as const) {
      const pop = YEDOENSIS_CARD_POPULATIONS[id];
      expect(Object.keys(pop).sort(), `${id} 人口字段应为封闭 schema（无每卡计数字段）`).toEqual(
        [...POPULATION_SCHEMA].sort(),
      );
    }
  });

  it('冠面配比三分量和恒 1（两态）；default 三比例落 Spec 照片双问承重带', () => {
    for (const id of ['default', 'foliage'] as const) {
      const pop = YEDOENSIS_CARD_POPULATIONS[id];
      const sum = pop.flowerFraction + pop.leafFraction + pop.bareFraction;
      expect(sum, `${id} 冠面配比三分量和应恒 1`).toBeCloseTo(1, 10);
      for (const value of [pop.flowerFraction, pop.leafFraction, pop.bareFraction]) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1);
      }
    }
    // default = 花期满树繁花相（Spec 全树槽照片双问承重读数带的中值化初值）
    const def = YEDOENSIS_CARD_POPULATIONS.default;
    expect(def.flowerFraction, 'default 花覆盖配比应落 Spec 带 0.80–0.90（照片双问承重）').toBeGreaterThanOrEqual(0.8);
    expect(def.flowerFraction).toBeLessThanOrEqual(0.9);
    expect(def.leafFraction, 'default 零星叶配比应落 Spec 带 0–0.05').toBeGreaterThanOrEqual(0);
    expect(def.leafFraction).toBeLessThanOrEqual(0.05);
    expect(def.bareFraction, 'default 裸枝配比应落 Spec 带 0.10–0.15').toBeGreaterThanOrEqual(0.1);
    expect(def.bareFraction).toBeLessThanOrEqual(0.15);
    expect(def.shellSurvivalFloor, 'default 壳带存活地板应 ∈ (0,1]（花壳近满布键控）').toBeGreaterThan(0);
    expect(def.shellSurvivalFloor).toBeLessThanOrEqual(1);
    // foliage = 花后绿叶相：无花卡（结构性零消费）+ 密度场原值直行（0 = 不抬升）
    const fol = YEDOENSIS_CARD_POPULATIONS.foliage;
    expect(fol.flowerFraction, 'foliage 应无花卡（flowerFraction = 0）').toBe(0);
    expect(fol.leafFraction, 'foliage 应绿叶满冠（leafFraction > 0）').toBeGreaterThan(0);
    expect(fol.shellSurvivalFloor, 'foliage 壳带地板应为 0（不抬升——家族密度场原值）').toBe(0);
  });

  it('M25 白覆盖像素目标带 = [0.75, 0.90]（工程校准锚——Spec 覆盖读数 0.80–0.90 推导 + ≤10–25% 视觉损失容差并入）', () => {
    expect(YEDOENSIS_M25_WHITE_COVERAGE_BAND[0]).toBeCloseTo(0.75, 10);
    expect(YEDOENSIS_M25_WHITE_COVERAGE_BAND[1]).toBeCloseTo(0.9, 10);
    expect(YEDOENSIS_M25_WHITE_COVERAGE_BAND[0]).toBeLessThan(YEDOENSIS_M25_WHITE_COVERAGE_BAND[1]);
    // 与视觉损失带的自洽：覆盖带 ⊆ [1−0.25, 1−0.10]（簇间缝隙 + 参差缘 ≤10–25% 损失）
    expect(YEDOENSIS_M25_WHITE_COVERAGE_BAND[0]).toBeGreaterThanOrEqual(0.75);
    expect(YEDOENSIS_M25_WHITE_COVERAGE_BAND[1]).toBeLessThanOrEqual(0.9);
  });
});

describe('花簇卡语言 Spec 对账（YEDOENSIS_FLOWER_CLUSTER_CARD——identity 承重①）', () => {
  it('朵数域 3–6（FRPS 主锚 3–4 + NC State 5–6/Bean\'s 4+ 域宽）、花径 0.030–0.035 m、花梗 0.020–0.025 m', () => {
    const card = YEDOENSIS_FLOWER_CLUSTER_CARD;
    expect(card.blossomsMin, '朵数域下限应 = FRPS 主锚下界 3').toBe(3);
    expect(card.blossomsMin + card.blossomsSpan, '朵数域上限应 = 6（NC/Bean\'s 域宽合读）').toBe(6);
    expect(card.blossomsMin, '主锚上界 4 应 ⊆ 域').toBeLessThanOrEqual(4);
    expect(card.blossomDiameterMin, '花径域下限应 = 3 cm（FRPS 量测原句）').toBeCloseTo(0.03, 10);
    expect(card.blossomDiameterMin + card.blossomDiameterSpan, '花径域上限应 = 3.5 cm').toBeCloseTo(0.035, 10);
    expect(card.pedicelLengthMin, '花梗域下限应 = 2 cm（FRPS）').toBeCloseTo(0.02, 10);
    expect(card.pedicelLengthMin + card.pedicelLengthSpan, '花梗域上限应 = 2.5 cm').toBeCloseTo(0.025, 10);
  });

  it('卡宽域 0.16–0.24 m 正域 + 宽/长比冻结 0.85（材质-几何冻结接口——koe 0.65/sophora 0.34 冻结先例语法）', () => {
    const card = YEDOENSIS_FLOWER_CLUSTER_CARD;
    expect(card.cardWidthMin).toBeGreaterThan(0);
    expect(card.cardWidthMin + card.cardWidthSpan).toBeCloseTo(0.24, 10);
    expect(card.cardWidthMin).toBeCloseTo(0.16, 10);
    expect(card.cardWidthLengthRatio, '宽/长比冻结值应 = 0.85').toBeCloseTo(0.85, 10);
    expect(card.cardWidthLengthRatio).toBeGreaterThan(0);
    expect(card.cardWidthLengthRatio).toBeLessThanOrEqual(1);
  });
});

describe('叶卡域 Spec 对账（契约 leafWidth/leafAspect——foliage 主卡 + default 零星叶共用）', () => {
  it('卡宽域 = 真叶宽域 2.5–7 cm × ≈2 单叶映射（夏栎第一实例口径）逐位一致；长宽比域落配对推断带', () => {
    const p = YEDOENSIS_SHAPE_PROFILES[0]!;
    expect(p.leafWidthMin, '卡宽下限应 = 2 × 真叶宽下界 2.5 cm').toBeCloseTo(2 * 0.025, 10);
    expect(p.leafWidthMin + p.leafWidthSpan, '卡宽上限应 = 2 × 真叶宽上界 7 cm').toBeCloseTo(2 * 0.07, 10);
    expect(p.leafAspectMin, '长宽比下限应在配对推断带内（≥ 1.5）').toBeGreaterThanOrEqual(1.5);
    expect(p.leafAspectMin + p.leafAspectSpan, '长宽比上限应在配对推断带内（≤ 2.5）').toBeLessThanOrEqual(2.5);
    expect(p.leafAspectSpan, '单叶卡长宽比非冻结（span > 0——区别于复叶恒比例卡）').toBeGreaterThan(0);
  });
});
