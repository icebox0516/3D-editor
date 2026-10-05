/**
 * tests/runtime/procedural/tree/euonymusShapeSlots.test.ts —— 冬青卫矛 8 槽形态
 * 向量表参数面自检测试（T014.1 Step 2——分件组织对称 yedoensisShapeSlots 先例；
 * **本文件 = 参数面自检**：模块头算术摘要 vs 数据行一致性 + 拓扑展开（皮面数等）
 * + heightDomain 灌木域带 + 双形包络字段可寻址性——tree workflow §Step 2 纪律，
 * 拦截笔误类缺陷〔012.1 childPlan 笔误实证〕。几何构建类断言〔皮面实测 / 确定性
 * 双建 / 资产路由一致 / 槽间真实差异 / 包络切换 rng 恒等涌现面〕归 Step 3a 的
 * Structure / Lod 分件——几何尚不存在，本文件零几何依赖）。
 *
 * 覆盖（零 mock——纯配置断言，EUONYMUS_SHAPE_PROFILES 八槽 + EUONYMUS_ENVELOPE_
 * PRESETS 双包络切换表 = config 雏形的参数面锁）：
 * - 拓扑展开一致性：childPlan×basalStemCount 展开枝级 [7,14,28,56,112]、簇位
 *   504、卡候选 6048（双包络共用 K=12）、皮面 3710（基盖 per 干 + 管面公式复算）
 *   ——与模块头算术摘要逐项一致；High 总面结构性上限 15806 ≤ 灌木候选带 20000
 *   （100% 存活最坏情形——双包络共享同一结构性保证，不依赖实测）；
 * - 结构计数跨槽恒等（伪差异禁止——配置侧锁）：basalStemCount、stems/levels
 *   radial/segs、childPlan、簇位数、每簇卡候选 K、stemRank 数组长度与叶身份类
 *   （叶卡尺寸/长宽比域、stemMaterial）逐位同 slot-0；canopyDensity ≤ 1；
 *   childPlan 不变式（ts 升序 + 末位 1.0 延伸枝 + phaseStep > 0）；
 * - heightDomain 灌木域带：8 槽域 ⊆ [0.6, 2.2]m；slot-0 域中值 = 锚 1.1（照片
 *   双读 1–1.2 中位承重）；体量轴槽分离（slot-4 域上界 < slot-0 域下界 <
 *   slot-5 域下界——小体量 / 锚点 / 大体量涌现域互不重叠）；
 * - 双形包络字段可寻址（natural/clipped 两包络位在 config 中可寻址——preset 维
 *   槽外恒定）：切换表恰 default/clipped 两态；clipped 剪切面三参数正域
 *   （球径比 0.50 = 照片双读球径档映射 + 球心比 + 微参差）；natural 零占位
 *   （专路不实现）；**schema 封闭**（切换表无任何结构计数/候选数字段——双包络
 *   rng 消费恒等的结构性保证）；槽 profile 不含双形位（preset 维不在槽展开）；
 * - 叶卡域 Spec 对账：卡宽域 = 真叶宽核心带 2–3cm（FRPS 生产锚）× ≈2 单叶映射
 *   逐位一致；长宽比域落配对推断带 [1.5, 2.2]；K = 对生对偶数（6 对生对——
 *   FOC 属级对生叶序科征）；
 * - 密度轴槽差量：密生带 0.80–0.96 内（slot-6 < slot-0 < slot-7——无族级带
 *   起步记档的槽内展开）+ 账目存活率 ∈ (0,1]。
 */
import { describe, expect, it } from 'vitest';
import {
  EUONYMUS_ENVELOPE_PRESETS,
  EUONYMUS_SHAPE_PROFILES,
} from '../../../../src/runtime/procedural/tree/euonymus/euonymusShapeProfile';
import type { ShrubShapeProfile } from '../../../../src/runtime/procedural/tree/shrub/shrubShapeProfile';

const SLOT_NAMES = ['标准', '卵圆窄端', '宽扁开展', '偏丛', '小体量', '大体量', '疏松', '丰满'] as const;

/** 枝级展开：branches[0] = 基干数；逐级 × childPlan[i].ts.length（首过渡 = 干→L1） */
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

/** 簇位数 = L3 枝数×clustersL3 + L4 枝数×clustersL4（末两级挂簇） */
function clusterSites(p: ShrubShapeProfile, branches: number[]): number {
  return branches[3]! * p.clustersL3 + branches[4]! * p.clustersL4;
}

describe('拓扑展开与算术摘要一致性（模块头账目 vs 数据行——笔误拦截）', () => {
  it('枝级 [7,14,28,56,112]、簇位 504、卡候选 6048、皮面 3710、High 结构性上限 15806 ≤ 灌木候选带 20000', () => {
    const anchor = EUONYMUS_SHAPE_PROFILES[0]!;
    const branches = levelBranches(anchor);
    expect(branches, 'childPlan×basalStemCount 展开应与模块头摘要一致（7 干 × 2/2/2/2 叉）').toEqual([
      7, 14, 28, 56, 112,
    ]);
    const sites = clusterSites(anchor, branches);
    expect(sites, '簇位数应与模块头摘要一致（L3 56×3 + L4 112×3）').toBe(504);
    // K = 双包络共用候选数：L3/L4 每簇卡候选必须相等（「同槽同消费次数」的包络间恒等面）
    expect(anchor.clusterLeavesL3, 'K 应 L3/L4 相等（双包络共用候选流）').toBe(anchor.clusterLeavesL4);
    const candidates = sites * anchor.clusterLeavesL3;
    expect(candidates, '卡候选总数应与模块头摘要一致（504×K=12——双包络共用）').toBe(6048);
    const faces = skinFaces(anchor, branches);
    expect(faces, '皮面数应与模块头摘要一致（基盖 per 干 7×6 + 管面和）').toBe(3710);
    const worstCaseHigh = faces + candidates * 2;
    expect(worstCaseHigh, 'High 总面结构性上限（皮 + 候选×2，100% 存活最坏情形）应与模块头摘要一致').toBe(15806);
    expect(worstCaseHigh, '结构性上限应 ≤ 灌木 LOD 候选带 High 20000（§5.3 候选——实测锁定归 3a/3c）').toBeLessThanOrEqual(20000);
  });

  it('childPlan 不变式：首过渡 = 干→L1（近地面分枝位）；ts 升序 + 末位 1.0（延伸延续枝）+ phaseStep > 0；长度 = levels', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = EUONYMUS_SHAPE_PROFILES[slot]!;
      expect(p.childPlan.length, `slot-${slot} 过渡级数应 = levels 级数`).toBe(p.levels.length);
      for (const plan of p.childPlan) {
        const sorted = [...plan.ts].sort((a, b) => a - b);
        expect(plan.ts, `slot-${slot} ts 应升序`).toEqual(sorted);
        expect(plan.ts[plan.ts.length - 1]!, `slot-${slot} ts 末位应 = 1.0（延伸延续枝）`).toBe(1);
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 > 0`).toBeGreaterThan(0);
      }
      // 首过渡低 ts 起点 = 近地面分枝（灌木身份轴工程位——vs 乔木挂高段）
      expect(p.childPlan[0]!.ts[0]!, '首过渡 ts 首值应为低位（近地面分枝）').toBeLessThan(0.3);
    }
  });
});

describe('结构计数跨槽恒等（伪差异禁止——配置侧锁）', () => {
  it('8 槽结构计数类字段 / 叶身份类 / stemRank 数组长度逐位同 slot-0；canopyDensity ≤ 1', () => {
    const anchor = EUONYMUS_SHAPE_PROFILES[0]!;
    expect(EUONYMUS_SHAPE_PROFILES).toHaveLength(8);
    for (let slot = 1; slot < 8; slot++) {
      const p = EUONYMUS_SHAPE_PROFILES[slot]!;
      // 结构计数类（改值即改皮面数 / rng 消费次数——槽间禁改）
      expect(p.basalStemCount, `slot-${slot} basalStemCount`).toBe(anchor.basalStemCount);
      expect(p.stems.radial, `slot-${slot} stems.radial`).toBe(anchor.stems.radial);
      expect(p.stems.segs, `slot-${slot} stems.segs`).toBe(anchor.stems.segs);
      expect(p.clustersL3, `slot-${slot} clustersL3`).toBe(anchor.clustersL3);
      expect(p.clustersL4, `slot-${slot} clustersL4`).toBe(anchor.clustersL4);
      expect(p.clusterLeavesL3, `slot-${slot} clusterLeavesL3（K——槽间包络间双恒等）`).toBe(anchor.clusterLeavesL3);
      expect(p.clusterLeavesL4, `slot-${slot} clusterLeavesL4`).toBe(anchor.clusterLeavesL4);
      expect(
        p.levels.map((l) => `${l.radial}/${l.segs}`),
        `slot-${slot} levels radial/segs`,
      ).toEqual(anchor.levels.map((l) => `${l.radial}/${l.segs}`));
      expect(p.childPlan, `slot-${slot} childPlan`).toEqual(anchor.childPlan);
      // stemRank 数组长度恒等（值 = 连续可差量——偏丛槽 3 覆写）
      expect(p.stemRankLength.length, `slot-${slot} stemRankLength 长度`).toBe(anchor.basalStemCount);
      expect(p.stemRankRadius.length, `slot-${slot} stemRankRadius 长度`).toBe(anchor.basalStemCount);
      // 叶身份（卡尺寸/长宽比域槽间不动）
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

  it('拓扑展开逐槽复算：8 槽皮面全部 3710、枝级 [7,14,28,56,112]（恒等的公式面验证）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = EUONYMUS_SHAPE_PROFILES[slot]!;
      expect(levelBranches(p), `slot-${slot} ${SLOT_NAMES[slot]} 枝级应恒等`).toEqual([7, 14, 28, 56, 112]);
      expect(skinFaces(p, levelBranches(p)), `slot-${slot} ${SLOT_NAMES[slot]} 皮面数应恒等`).toBe(3710);
    }
  });
});

describe('heightDomain 灌木域带断言（体量差异轴——消费态 + 自然态合域）', () => {
  it('8 槽域 ⊆ 灌木域 [0.6, 2.2]m（下端 = 中篱下段/矮化端开口，上端 = 高篱上段/自然态种锚下段）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const [min, span] = EUONYMUS_SHAPE_PROFILES[slot]!.heightDomain;
      expect(span, `slot-${slot} span 应 > 0`).toBeGreaterThan(0);
      expect(min, `slot-${slot} 域下限应 ≥ 灌木域 0.6`).toBeGreaterThanOrEqual(0.6);
      expect(min + span, `slot-${slot} 域上限应 ≤ 灌木域 2.2（3m+ 放任态域外记档）`).toBeLessThanOrEqual(2.2);
    }
  });

  it('slot-0 域中值 = 锚 1.1m（照片双读圆丛/球 1–1.2m 中位承重 [P1/P3]）', () => {
    const [min, span] = EUONYMUS_SHAPE_PROFILES[0]!.heightDomain;
    expect(min + span / 2, 'slot-0 锚应 = 1.1').toBeCloseTo(1.1, 10);
  });

  it('体量轴槽分离：slot-4（小体量）域上界 < slot-0 域下界 < slot-5（大体量）域下界——涌现域互不重叠', () => {
    const s4 = EUONYMUS_SHAPE_PROFILES[4]!.heightDomain;
    const s0 = EUONYMUS_SHAPE_PROFILES[0]!.heightDomain;
    const s5 = EUONYMUS_SHAPE_PROFILES[5]!.heightDomain;
    expect(s4[0] + s4[1], 'slot-4 域上界应 < slot-0 域下界').toBeLessThan(s0[0]);
    expect(s0[0], 'slot-0 域下界应 < slot-5 域下界').toBeLessThan(s5[0]);
  });
});

describe('双形包络字段断言（natural/clipped 两包络位在 config 中可寻址——preset 维槽外恒定）', () => {
  /** 切换表 schema 封闭清单——任何结构计数/候选数字段进表即红（双包络 rng 消费恒等的结构性保证） */
  const SWITCH_SCHEMA = ['envelopeType', 'shearedSurface'] as const;
  const SHEAR_SCHEMA = ['shearCenterRatio', 'shearFuzz', 'shearRadiusRatio'] as const;

  it('切换表恰两态 default/clipped，且 schema 封闭（无结构计数/候选数字段）', () => {
    expect(Object.keys(EUONYMUS_ENVELOPE_PRESETS).sort()).toEqual(['clipped', 'default']);
    for (const id of ['default', 'clipped'] as const) {
      const sw = EUONYMUS_ENVELOPE_PRESETS[id];
      expect(Object.keys(sw).sort(), `${id} 包络开关键应为封闭 schema（无结构计数字段）`).toEqual(
        [...SWITCH_SCHEMA].sort(),
      );
      expect(Object.keys(sw.shearedSurface).sort(), `${id} 剪切面组应为封闭 schema`).toEqual(
        [...SHEAR_SCHEMA].sort(),
      );
    }
  });

  it('default = natural 自然圆丛态（剪切面零占位——专路不实现）；clipped = 修剪几何球（三参数正域）', () => {
    const def = EUONYMUS_ENVELOPE_PRESETS.default;
    expect(def.envelopeType, 'default 包络类型应 = natural（种级自然默认态）').toBe('natural');
    expect(def.shearedSurface.shearRadiusRatio, 'natural 剪切面应零占位').toBe(0);
    expect(def.shearedSurface.shearCenterRatio).toBe(0);
    expect(def.shearedSurface.shearFuzz).toBe(0);

    const clip = EUONYMUS_ENVELOPE_PRESETS.clipped;
    expect(clip.envelopeType, 'clipped 包络类型应 = clipped（五源绿篱消费语义）').toBe('clipped');
    expect(clip.shearedSurface.shearRadiusRatio, '剪切球径比应 = 0.50（球径 = 树高——照片双读 1–1.2m 档映射）').toBeCloseTo(0.5, 10);
    expect(clip.shearedSurface.shearCenterRatio, '剪切球心比应 ∈ (0, 0.6)（近半高贴地球）').toBeGreaterThan(0);
    expect(clip.shearedSurface.shearCenterRatio).toBeLessThan(0.6);
    expect(clip.shearedSurface.shearFuzz, '剪切面微参差应 ∈ (0, 0.2)（硬轮廓软化幅度）').toBeGreaterThan(0);
    expect(clip.shearedSurface.shearFuzz).toBeLessThan(0.2);
  });

  it('双形位不在槽 profile（preset 维槽外恒定——骨架/簇位生成不读 preset 的参数面锁）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = EUONYMUS_SHAPE_PROFILES[slot]!;
      expect('envelopeType' in p, `slot-${slot} 槽 profile 不应含 envelopeType（preset 维）`).toBe(false);
      expect('shearedSurface' in p, `slot-${slot} 槽 profile 不应含 shearedSurface（preset 维）`).toBe(false);
    }
  });
});

describe('叶卡域与密度轴 Spec 对账（契约 leafWidth/leafAspect——双包络共用叶身份）', () => {
  it('卡宽域 = 真叶宽核心带 2–3cm（FRPS 生产锚）× ≈2 单叶映射（夏栎第一实例口径）逐位一致；长宽比域落配对推断带', () => {
    const p = EUONYMUS_SHAPE_PROFILES[0]!;
    expect(p.leafWidthMin, '卡宽下限应 = 2 × 真叶宽下界 2cm（FRPS「宽2-3厘米」）').toBeCloseTo(2 * 0.02, 10);
    expect(p.leafWidthMin + p.leafWidthSpan, '卡宽上限应 = 2 × 真叶宽上界 3cm').toBeCloseTo(2 * 0.03, 10);
    expect(p.leafAspectMin, '长宽比下限应在配对推断带内（≥ 1.5）').toBeGreaterThanOrEqual(1.5);
    expect(p.leafAspectMin + p.leafAspectSpan, '长宽比上限应在配对推断带内（≤ 2.2——倒卵-椭圆钝圆先端主形带）').toBeLessThanOrEqual(2.2);
    expect(p.leafAspectSpan, '单叶卡长宽比非冻结（span > 0——区别于恒比例卡）').toBeGreaterThan(0);
  });

  it('K = 12 为对生对偶数（6 decussate 对生对——FOC 属级对生叶序科征 [3]）', () => {
    const p = EUONYMUS_SHAPE_PROFILES[0]!;
    expect(p.clusterLeavesL3, 'K 应为偶数（对生对组织——3a 零 rng 方位语言）').toBe(12);
    expect(p.clusterLeavesL3 % 2, 'K 应整除 2（对生成对）').toBe(0);
  });

  it('密度轴槽差量：密生带 0.80–0.96（无族级带起步记档——六源定性 + 照片 dense 读向）；slot-6 < slot-0 < slot-7', () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = EUONYMUS_SHAPE_PROFILES[slot]!.canopyDensity;
      expect(d, `slot-${slot} canopyDensity 应落密生带 [0.80, 0.96]`).toBeGreaterThanOrEqual(0.8);
      expect(d).toBeLessThanOrEqual(0.96);
      const keep = EUONYMUS_SHAPE_PROFILES[slot]!.cardKeepRatio;
      expect(keep, `slot-${slot} 账目存活率应 ∈ (0, 1]`).toBeGreaterThan(0);
      expect(keep).toBeLessThanOrEqual(1);
    }
    expect(EUONYMUS_SHAPE_PROFILES[6]!.canopyDensity, 'slot-6 疏端应 < slot-0').toBeLessThan(
      EUONYMUS_SHAPE_PROFILES[0]!.canopyDensity,
    );
    expect(EUONYMUS_SHAPE_PROFILES[0]!.canopyDensity, 'slot-0 应 < slot-7 密端').toBeLessThan(
      EUONYMUS_SHAPE_PROFILES[7]!.canopyDensity,
    );
  });

  it('冠形差量带：8 槽冠幅比 ⊆ 圆丘近等带 [0.85, 1.15]；宽扁 > 圆丘 > 卵圆', () => {
    for (let slot = 0; slot < 8; slot++) {
      const w = EUONYMUS_SHAPE_PROFILES[slot]!.envelopeWidthRatio;
      expect(w, `slot-${slot} 冠幅比应落圆丘近等带 [0.85, 1.15]`).toBeGreaterThanOrEqual(0.85);
      expect(w).toBeLessThanOrEqual(1.15);
    }
    expect(EUONYMUS_SHAPE_PROFILES[2]!.envelopeWidthRatio, 'slot-2 宽扁端应 > slot-0').toBeGreaterThan(
      EUONYMUS_SHAPE_PROFILES[0]!.envelopeWidthRatio,
    );
    expect(EUONYMUS_SHAPE_PROFILES[0]!.envelopeWidthRatio, 'slot-0 应 > slot-1 卵圆窄端').toBeGreaterThan(
      EUONYMUS_SHAPE_PROFILES[1]!.envelopeWidthRatio,
    );
  });

  it('枝干色组：小枝绿与老干灰绿褐两色恒定且互异（枝龄梯度两端）', () => {
    const m = EUONYMUS_SHAPE_PROFILES[0]!.stemMaterial;
    expect(m.twigColor, '小枝色应 > 0（sRGB hex）').toBeGreaterThan(0);
    expect(m.oldStemColor, '老干色应 > 0（sRGB hex）').toBeGreaterThan(0);
    expect(m.twigColor, '小枝绿端与老干灰褐端应互异（枝龄梯度）').not.toBe(m.oldStemColor);
  });
});
