/**
 * tests/runtime/procedural/tree/pittosporumShapeSlots.test.ts —— 海桐 8 槽形态
 * 向量表参数面自检测试（T014.2 Step 2——分件组织对称 euonymusShapeSlots 先例；
 * **本文件 = 参数面自检**：模块头算术摘要 vs 数据行一致性 + 拓扑展开（皮面数等）
 * + heightDomain 偏高段带 + 双卡分源字段可寻址——tree workflow §Step 2 纪律，
 * 拦截笔误类缺陷〔012.1 childPlan 笔误实证〕。几何构建类断言〔皮面实测 / 确定性
 * 双建 / 资产路由一致 / 槽间真实差异 / 双卡分源 rng 恒等涌现面〕归 Step 3a 的
 * Structure / Lod 分件——几何尚不存在，本文件零几何依赖）。
 *
 * 覆盖（零 mock——纯配置断言，PITTOPORUM_SHAPE_PROFILES 八槽 + PITTOPORUM_CARD_
 * PRESETS 双卡分源切换表 = config 雏形的参数面锁）：
 * - 拓扑展开一致性：childPlan×basalStemCount 展开枝级 [6,12,24,48,96]、簇位 288、
 *   卡候选 4608（双卡分源共用 K=16）、皮面 3180（基盖 per 干 + 管面公式复算）
 *   ——与模块头算术摘要逐项一致；High 总面结构性上限 12396 ≤ 灌木候选带 20000
 *   （100% 存活最坏情形——双卡分源共享同一结构性保证，不依赖实测）；
 * - 结构计数跨槽恒等（伪差异禁止——配置侧锁）：basalStemCount、stems/levels
 *   radial/segs、childPlan、簇位数、每簇卡候选 K、stemRank 数组长度与叶身份类
 *   （轮盘卡尺寸/长宽比域、stemMaterial）逐位同 slot-0；canopyDensity ≤ 1；
 *   childPlan 不变式（ts 升序 + 末位 1.0 延伸枝 + phaseStep > 0 + 互生螺旋
 *   黄金角）；
 * - heightDomain 偏高段带（Step 1 裁定 2）：8 槽域 ⊆ [0.9, 2.2]m ⊂ 灌木域
 *   [0.6, 2.2]；slot-0 域中值 = 锚 1.5（P1 灌丛帧中位承重）；体量轴槽分离
 *   （slot-4 域上界 < slot-0 域下界 < slot-5 域下界——小体量/锚点/大体量涌现域
 *   互不重叠）；
 * - **聚顶挂点律**（挂点律差分承重——Step 1 裁定 3 的参数面锁）：8 槽
 *   clusterInnerStartL3/L4 全 ≥ 0.45 高位（「crowded to twig apex」四源读向——
 *   vs euonymus 0.28/0.24 内布点档的差分）+ slot-0 ≥ 0.5；
 * - 双卡分源字段可寻址（default 叶态 ∥ blossom 花相两卡源位在 config 中可寻址
 *   ——preset 维槽外恒定）：切换表恰 default/blossom 两态；**两态包络恒 natural**
 *   （花相 preset 经卡内容分源不改包络——契约 ShrubEnvelopeSwitch doc 泛化句
 *   014.2 消费实证）；shearedSurface 两态零占位（专路不实现）；**schema 封闭**
 *   （切换表无任何结构计数/候选数字段——双卡源 rng 消费恒等的结构性保证）；
 *   槽 profile 不含双形位（preset 维不在槽展开）；
 * - 轮盘卡域 Spec 对账：卡宽域 = 轮盘径 0.08–0.12（真叶核心带 4–9cm 双志书锚
 *   的放射对径映射——大叶种上探档）逐位一致；卡长宽比 ⊆ 近圆带 [1.0, 1.15]
 *   （放射组织——单叶倒卵谱 1.8–2.7 归 SDF 内部）；K = 2 代 × 8 放射位（偶数
 *   ——放射轮序组织，3a 零 rng 方位语言）；
 * - 密度轴槽差量：密生带 0.84–0.97 内（Dense/Mounding 三源高位起步——第二
 *   成员族带数据点）+ 账目存活率 ∈ (0,1] + **簇距换算档**（slot-0 0.16 > 014.1
 *   终值 0.12——轮盘簇半径 3–4× 换算上调，precedents/shrub.md 纪律；全槽 ⊆
 *   (0.1, 0.26) 不回乔木常态带）；
 * - 冠形差量带：8 槽冠幅比 ⊆ 族工程带 [0.74, 1.22]（precedents/shrub.md——
 *   海桐宽冠读向宽端为主：slot-0 ≥ 1.0）；宽扁 > 宽冠 > 直立窄端；
 * - 枝干色组：小枝褐端与老干灰褐端两色恒定且互异（枝龄梯度两端——嫩枝褐毛
 *   双志书 + 老干 Unknown 谱系弱证据承接）。
 */
import { describe, expect, it } from 'vitest';
import {
  PITTOPORUM_CARD_PRESETS,
  PITTOPORUM_SHAPE_PROFILES,
} from '../../../../src/runtime/procedural/tree/pittosporum/pittosporumShapeProfile';
import type { ShrubShapeProfile } from '../../../../src/runtime/procedural/tree/shrub/shrubShapeProfile';

const SLOT_NAMES = ['标准', '直立窄端', '宽扁开展', '偏丛', '小体量', '大体量', '疏松', '丰满'] as const;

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
  it('枝级 [6,12,24,48,96]、簇位 288、卡候选 4608、皮面 3180、High 结构性上限 12396 ≤ 灌木候选带 20000', () => {
    const anchor = PITTOPORUM_SHAPE_PROFILES[0]!;
    const branches = levelBranches(anchor);
    expect(branches, 'childPlan×basalStemCount 展开应与模块头摘要一致（6 干 × 2/2/2/2 叉）').toEqual([
      6, 12, 24, 48, 96,
    ]);
    const sites = clusterSites(anchor, branches);
    expect(sites, '簇位数应与模块头摘要一致（L3 48×2 + L4 96×2——聚顶两位）').toBe(288);
    // K = 双卡分源共用候选数：L3/L4 每簇卡候选必须相等（「同槽同消费次数」的卡源间恒等面）
    expect(anchor.clusterLeavesL3, 'K 应 L3/L4 相等（双卡分源共用候选流）').toBe(anchor.clusterLeavesL4);
    const candidates = sites * anchor.clusterLeavesL3;
    expect(candidates, '卡候选总数应与模块头摘要一致（288×K=16——双卡分源共用）').toBe(4608);
    const faces = skinFaces(anchor, branches);
    expect(faces, '皮面数应与模块头摘要一致（基盖 per 干 6×6 + 管面和）').toBe(3180);
    const worstCaseHigh = faces + candidates * 2;
    expect(worstCaseHigh, 'High 总面结构性上限（皮 + 候选×2，100% 存活最坏情形）应与模块头摘要一致').toBe(12396);
    expect(worstCaseHigh, '结构性上限应 ≤ 灌木 LOD 候选带 High 20000（§5.3 候选——实测锁定归 3a/3c）').toBeLessThanOrEqual(20000);
  });

  it('childPlan 不变式：首过渡 = 干→L1（近地面分枝位）；ts 升序 + 末位 1.0（延伸延续枝）+ phaseStep = 互生螺旋黄金角；长度 = levels', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = PITTOPORUM_SHAPE_PROFILES[slot]!;
      expect(p.childPlan.length, `slot-${slot} 过渡级数应 = levels 级数`).toBe(p.levels.length);
      for (const plan of p.childPlan) {
        const sorted = [...plan.ts].sort((a, b) => a - b);
        expect(plan.ts, `slot-${slot} ts 应升序`).toEqual(sorted);
        expect(plan.ts[plan.ts.length - 1]!, `slot-${slot} ts 末位应 = 1.0（延伸延续枝）`).toBe(1);
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 > 0`).toBeGreaterThan(0);
        // 互生螺旋方位律：黄金角 π(3−√5) ≈ 2.39996 rad ≈ 137.5°（vs euonymus π 对生二列——叶序差分）
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 = 黄金角（互生叶序 [1][3][5] 级内方位律）`).toBeCloseTo(
          Math.PI * (3 - Math.sqrt(5)),
          10,
        );
      }
      // 首过渡低 ts 起点 = 近地面分枝（灌木身份轴工程位——P1 枝叶近地面比 euonymus 再低一档）
      expect(p.childPlan[0]!.ts[0]!, '首过渡 ts 首值应为低位（近地面分枝）').toBeLessThan(0.3);
    }
  });
});

describe('结构计数跨槽恒等（伪差异禁止——配置侧锁）', () => {
  it('8 槽结构计数类字段 / 叶身份类 / stemRank 数组长度逐位同 slot-0；canopyDensity ≤ 1', () => {
    const anchor = PITTOPORUM_SHAPE_PROFILES[0]!;
    expect(PITTOPORUM_SHAPE_PROFILES).toHaveLength(8);
    for (let slot = 1; slot < 8; slot++) {
      const p = PITTOPORUM_SHAPE_PROFILES[slot]!;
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
      // 叶身份（轮盘卡尺寸/长宽比域槽间不动）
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

  it('拓扑展开逐槽复算：8 槽皮面全部 3180、枝级 [6,12,24,48,96]（恒等的公式面验证）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = PITTOPORUM_SHAPE_PROFILES[slot]!;
      expect(levelBranches(p), `slot-${slot} ${SLOT_NAMES[slot]} 枝级应恒等`).toEqual([6, 12, 24, 48, 96]);
      expect(skinFaces(p, levelBranches(p)), `slot-${slot} ${SLOT_NAMES[slot]} 皮面数应恒等`).toBe(3180);
    }
  });

  it('聚顶挂点律（Step 1 裁定 3 挂点律差分的参数面锁）：8 槽 clusterInnerStart 全 ≥ 0.45 高位、slot-0 ≥ 0.5', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = PITTOPORUM_SHAPE_PROFILES[slot]!;
      expect(p.clusterInnerStartL3, `slot-${slot} clusterInnerStartL3 应 ≥ 0.45（聚顶高位——vs euonymus 内布点档）`).toBeGreaterThanOrEqual(0.45);
      expect(p.clusterInnerStartL4, `slot-${slot} clusterInnerStartL4 应 ≥ 0.45（「crowded to twig apex」四源）`).toBeGreaterThanOrEqual(0.45);
    }
    const anchor = PITTOPORUM_SHAPE_PROFILES[0]!;
    expect(anchor.clusterInnerStartL3, 'slot-0 聚顶下限 L3 应 ≥ 0.5').toBeGreaterThanOrEqual(0.5);
    expect(anchor.clusterInnerStartL4, 'slot-0 聚顶下限 L4 应 ≥ 0.5').toBeGreaterThanOrEqual(0.5);
  });
});

describe('heightDomain 偏高段带断言（Step 1 裁定 2——体量差异轴）', () => {
  it('8 槽域 ⊆ 偏高段 [0.9, 2.2]m ⊂ 灌木域 [0.6, 2.2]（下端 = 消费绿篱/球带上段，上端 = 灌丛典型带下段上探；6m 老株域外）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const [min, span] = PITTOPORUM_SHAPE_PROFILES[slot]!.heightDomain;
      expect(span, `slot-${slot} span 应 > 0`).toBeGreaterThan(0);
      expect(min, `slot-${slot} 域下限应 ≥ 偏高段 0.9`).toBeGreaterThanOrEqual(0.9);
      expect(min + span, `slot-${slot} 域上限应 ≤ 偏高段 2.2 = 契约灌木域硬界（6m 小乔木化域外记档）`).toBeLessThanOrEqual(2.2);
    }
  });

  it('slot-0 域中值 = 锚 1.5m（P1 灌丛帧 1.2–1.5×1.5–2m 中位承重 [P1]）', () => {
    const [min, span] = PITTOPORUM_SHAPE_PROFILES[0]!.heightDomain;
    expect(min + span / 2, 'slot-0 锚应 = 1.5').toBeCloseTo(1.5, 10);
  });

  it('体量轴槽分离：slot-4（小体量）域上界 < slot-0 域下界 < slot-5（大体量）域下界——涌现域互不重叠', () => {
    const s4 = PITTOPORUM_SHAPE_PROFILES[4]!.heightDomain;
    const s0 = PITTOPORUM_SHAPE_PROFILES[0]!.heightDomain;
    const s5 = PITTOPORUM_SHAPE_PROFILES[5]!.heightDomain;
    expect(s4[0] + s4[1], 'slot-4 域上界应 < slot-0 域下界').toBeLessThan(s0[0]);
    expect(s0[0], 'slot-0 域下界应 < slot-5 域下界').toBeLessThan(s5[0]);
  });
});

describe('双卡分源字段断言（default 叶态 ∥ blossom 花相两卡源位在 config 中可寻址——preset 维槽外恒定）', () => {
  /** 切换表 schema 封闭清单——任何结构计数/候选数字段进表即红（双卡源 rng 消费恒等的结构性保证） */
  const SWITCH_SCHEMA = ['envelopeType', 'shearedSurface'] as const;
  const SHEAR_SCHEMA = ['shearCenterRatio', 'shearFuzz', 'shearRadiusRatio'] as const;

  it('切换表恰两态 default/blossom，且 schema 封闭（无结构计数/候选数字段）', () => {
    expect(Object.keys(PITTOPORUM_CARD_PRESETS).sort()).toEqual(['blossom', 'default']);
    for (const id of ['default', 'blossom'] as const) {
      const sw = PITTOPORUM_CARD_PRESETS[id];
      expect(Object.keys(sw).sort(), `${id} 卡分源开关键应为封闭 schema（无结构计数字段）`).toEqual(
        [...SWITCH_SCHEMA].sort(),
      );
      expect(Object.keys(sw.shearedSurface).sort(), `${id} 剪切面组应为封闭 schema`).toEqual(
        [...SHEAR_SCHEMA].sort(),
      );
    }
  });

  it('两卡源包络恒 natural（花相 preset 经卡内容分源不改包络——契约 doc 泛化句 014.2 消费实证）；剪切面两态零占位', () => {
    const def = PITTOPORUM_CARD_PRESETS.default;
    expect(def.envelopeType, 'default 包络类型应 = natural（常绿深绿叶态身份卡）').toBe('natural');
    const blo = PITTOPORUM_CARD_PRESETS.blossom;
    expect(blo.envelopeType, 'blossom 包络类型应恒 = natural（花相卡内容分源——envelopeType 开关不消费）').toBe('natural');
    for (const id of ['default', 'blossom'] as const) {
      const sw = PITTOPORUM_CARD_PRESETS[id];
      expect(sw.shearedSurface.shearRadiusRatio, `${id} 剪切面应零占位（专路不实现——shearedSurface 零占位同 natural 语义）`).toBe(0);
      expect(sw.shearedSurface.shearCenterRatio, `${id} 剪切球心比应零占位`).toBe(0);
      expect(sw.shearedSurface.shearFuzz, `${id} 剪切面微参差应零占位`).toBe(0);
    }
    // 包络逐字段相同 = 卡分源零包络差异的显式锁（default ∥ blossom 唯一差异 = 卡内容源〔3a/3b〕）
    expect(PITTOPORUM_CARD_PRESETS.blossom, 'blossom 与 default 包络位应逐字段相同（卡内容分源）').toEqual(
      PITTOPORUM_CARD_PRESETS.default,
    );
  });

  it('双形位不在槽 profile（preset 维槽外恒定——骨架/簇位生成不读 preset 的参数面锁）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = PITTOPORUM_SHAPE_PROFILES[slot]!;
      expect('envelopeType' in p, `slot-${slot} 槽 profile 不应含 envelopeType（preset 维）`).toBe(false);
      expect('shearedSurface' in p, `slot-${slot} 槽 profile 不应含 shearedSurface（preset 维）`).toBe(false);
    }
  });
});

describe('轮盘卡域与密度轴 Spec 对账（契约 leafWidth/leafAspect——双卡分源共用叶身份）', () => {
  it('卡宽域 = 轮盘径 0.08–0.12（真叶核心带 4–9cm 双志书锚的放射对径映射——大叶种上探档）逐位一致；卡长宽比 ⊆ 近圆带', () => {
    const p = PITTOPORUM_SHAPE_PROFILES[0]!;
    expect(p.leafWidthMin, '卡宽下限应 = 0.08（轮盘径带下端——叶长核心带 4–9cm [1][2] 放射映射）').toBeCloseTo(0.08, 10);
    expect(p.leafWidthMin + p.leafWidthSpan, '卡宽上限应 = 0.12（大叶种上探端收敛——栽培宽带 10.2cm 域外）').toBeCloseTo(0.12, 10);
    // 轮盘卡近圆带（放射组织——单叶倒卵谱 1.8–2.7 归 3b SDF 内部不进卡域）
    expect(p.leafAspectMin, '卡长宽比下限应在近圆带内（≥ 1.0）').toBeGreaterThanOrEqual(1.0);
    expect(p.leafAspectMin + p.leafAspectSpan, '卡长宽比上限应在近圆带内（≤ 1.15——放射轮盘近各向同性）').toBeLessThanOrEqual(1.15);
    expect(p.leafAspectSpan, '轮盘卡长宽比非冻结（span > 0）').toBeGreaterThan(0);
    // 簇半径与卡尺度共带（卡贴挂点纪律：簇半径 ≈ 1.4–1.6× 卡半径）
    expect(p.clusterRadiusMin, '簇半径下限应 ≥ 卡半径下限（0.08/2——卡贴挂点）').toBeGreaterThanOrEqual(p.leafWidthMin / 2);
  });

  it('K = 16 = 2 代 × 8 放射位（偶数——放射轮序组织，3a 零 rng 方位语言；二年生两代叶轮盘 [1][2]）', () => {
    const p = PITTOPORUM_SHAPE_PROFILES[0]!;
    expect(p.clusterLeavesL3, 'K 应 = 16（2 代 × 8 放射位）').toBe(16);
    expect(p.clusterLeavesL3 % 2, 'K 应整除 2（两代放射环组织）').toBe(0);
  });

  it('密度轴槽差量：密生带 0.84–0.97（Dense/Mounding 三源高位起步 0.94）；slot-6 < slot-0 < slot-7', () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = PITTOPORUM_SHAPE_PROFILES[slot]!.canopyDensity;
      expect(d, `slot-${slot} canopyDensity 应落密生带 [0.84, 0.97]`).toBeGreaterThanOrEqual(0.84);
      expect(d).toBeLessThanOrEqual(0.97);
      const keep = PITTOPORUM_SHAPE_PROFILES[slot]!.cardKeepRatio;
      expect(keep, `slot-${slot} 账目存活率应 ∈ (0, 1]`).toBeGreaterThan(0);
      expect(keep).toBeLessThanOrEqual(1);
    }
    expect(PITTOPORUM_SHAPE_PROFILES[6]!.canopyDensity, 'slot-6 疏端应 < slot-0').toBeLessThan(
      PITTOPORUM_SHAPE_PROFILES[0]!.canopyDensity,
    );
    expect(PITTOPORUM_SHAPE_PROFILES[0]!.canopyDensity, 'slot-0 应 < slot-7 密端').toBeLessThan(
      PITTOPORUM_SHAPE_PROFILES[7]!.canopyDensity,
    );
  });

  it('簇距换算档（簇尺度换算纪律——precedents/shrub.md）：slot-0 > 014.1 终值 0.12；全槽 ⊆ (0.1, 0.26) 不回乔木常态带；疏密相对覆写', () => {
    expect(PITTOPORUM_SHAPE_PROFILES[0]!.clusterMinSeparation, 'slot-0 簇距应 > 0.12（轮盘簇半径 3–4× euonymus 的换算上调）').toBeGreaterThan(0.12);
    for (let slot = 0; slot < 8; slot++) {
      const sep = PITTOPORUM_SHAPE_PROFILES[slot]!.clusterMinSeparation;
      expect(sep, `slot-${slot} 簇距应 > 0.1（不低于 014.1 修复终值带下段——共位语义）`).toBeGreaterThan(0.1);
      expect(sep, `slot-${slot} 簇距应 < 0.26（不回乔木常态带——014.1 的 0.30 误杀教训）`).toBeLessThan(0.26);
    }
    expect(PITTOPORUM_SHAPE_PROFILES[6]!.clusterMinSeparation, 'slot-6 疏端簇距应 > slot-0').toBeGreaterThan(
      PITTOPORUM_SHAPE_PROFILES[0]!.clusterMinSeparation,
    );
    expect(PITTOPORUM_SHAPE_PROFILES[7]!.clusterMinSeparation, 'slot-7 密端簇距应 < slot-0').toBeLessThan(
      PITTOPORUM_SHAPE_PROFILES[0]!.clusterMinSeparation,
    );
  });

  it('冠形差量带：8 槽冠幅比 ⊆ 族工程带 [0.74, 1.22]（precedents/shrub.md）；海桐宽冠读向 slot-0 ≥ 1.0 宽端；宽扁 > 宽冠 > 直立窄端', () => {
    for (let slot = 0; slot < 8; slot++) {
      const w = PITTOPORUM_SHAPE_PROFILES[slot]!.envelopeWidthRatio;
      expect(w, `slot-${slot} 冠幅比应落族工程带 [0.74, 1.22]`).toBeGreaterThanOrEqual(0.74);
      expect(w).toBeLessThanOrEqual(1.22);
    }
    expect(PITTOPORUM_SHAPE_PROFILES[0]!.envelopeWidthRatio, 'slot-0 宽冠主锚应 ≥ 1.0（P1 宽略大于高读向）').toBeGreaterThanOrEqual(1.0);
    expect(PITTOPORUM_SHAPE_PROFILES[2]!.envelopeWidthRatio, 'slot-2 宽扁端应 > slot-0').toBeGreaterThan(
      PITTOPORUM_SHAPE_PROFILES[0]!.envelopeWidthRatio,
    );
    expect(PITTOPORUM_SHAPE_PROFILES[0]!.envelopeWidthRatio, 'slot-0 应 > slot-1 直立窄端').toBeGreaterThan(
      PITTOPORUM_SHAPE_PROFILES[1]!.envelopeWidthRatio,
    );
  });

  it('枝干色组：小枝褐端与老干灰褐端两色恒定且互异（枝龄梯度两端——嫩枝褐毛双志书 + 老干 Unknown 谱系弱证据承接）', () => {
    const m = PITTOPORUM_SHAPE_PROFILES[0]!.stemMaterial;
    expect(m.twigColor, '小枝色应 > 0（sRGB hex）').toBeGreaterThan(0);
    expect(m.oldStemColor, '老干色应 > 0（sRGB hex）').toBeGreaterThan(0);
    expect(m.twigColor, '小枝褐端与老干灰褐端应互异（枝龄梯度）').not.toBe(m.oldStemColor);
  });
});
