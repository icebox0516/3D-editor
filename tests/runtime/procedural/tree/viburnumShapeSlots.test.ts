/**
 * tests/runtime/procedural/tree/viburnumShapeSlots.test.ts —— 珊瑚树 8 槽形态
 * 向量表参数面自检测试（T014.3 Step 2——分件组织对称 euonymus/pittosporum
 * ShapeSlots 先例；**本文件 = 参数面自检**：模块头算术摘要 vs 数据行一致性 +
 * 拓扑展开（皮面数等）+ heightDomain 典型带 + 双卡分源字段可寻址 + 色锚单源
 * DAG——tree workflow §Step 2 纪律，拦截笔误类缺陷〔012.1 childPlan 笔误实证〕。
 * 几何构建类断言〔皮面实测 / 确定性双建 / 资产路由一致 / 槽间真实差异 / 双卡
 * 分源 rng 恒等涌现面〕归 Step 3a 的 Structure / Lod 分件——几何尚不存在，本
 * 文件零几何依赖）。
 *
 * 覆盖（零 mock——纯配置断言，VIBURNUM_SHAPE_PROFILES 八槽 + VIBURNUM_CARD_
 * PRESETS 双卡分源切换表 + VIBURNUM_PRESET_COLOR_ANCHORS 色锚 = config 雏形的
 * 参数面锁）：
 * - 拓扑展开一致性：childPlan×basalStemCount 展开枝级 [4,8,16,32,64]、簇位 384、
 *   卡候选 3072（双卡分源共用 K=8）、皮面 2296（基盖 per 干 + 管面公式复算）
 *   ——与模块头算术摘要逐项一致；High 总面结构性上限 8440 ≤ 灌木候选带 20000
 *   （100% 存活最坏情形——双卡分源共享同一结构性保证，不依赖实测）；
 * - 结构计数跨槽恒等（伪差异禁止——配置侧锁）：basalStemCount、stems/levels
 *   radial/segs、childPlan、簇位数、每簇卡候选 K、stemRank 数组长度与叶身份类
 *   （对列卡尺寸/长宽比域、stemMaterial）逐位同 slot-0；canopyDensity ≤ 1；
 *   childPlan 不变式（ts 升序 + 末位 1.0 延伸枝 + phaseStep > 0 + π 对生二列
 *   ——euonymus 同语言第二成员）；
 * - heightDomain 典型带（Step 1 裁定 4）：8 槽域 ⊆ [3.0, 6.0]m 自然态典型带
 *   （10(–15)m 老株与绿篱消费带 1.2–2.5m 均域外）；slot-0 域中值 = 锚 4.5
 *   （NC State 典型带中位——族内最高 slot-0 锚）；体量轴槽分离（slot-4 域上界
 *   < slot-0 域下界 < slot-5 域下界——小体量/锚点/大体量涌现域互不重叠）；
 * - **整枝均匀挂点律**（挂点律同语言——Step 1 裁定 1 的参数面锁）：8 槽
 *   clusterInnerStartL3/L4 全 ≤ 0.34/0.30 内布点档（FOC「not clustered at
 *   apices」整枝均匀 [2]——vs pittosporum ≥ 0.45 聚顶档的差分）+ slot-0 L3
 *   ≤ 0.28 / L4 ≤ 0.24（euonymus 0.28/0.24 同档）；
 * - 双卡分源字段可寻址（default 常绿叶态 ∥ blossom 花季混布两卡源位在 config
 *   中可寻址——preset 维槽外恒定）：切换表恰 default/blossom 两态；**两态包络
 *   恒 natural**（花相 preset 经卡内容分源不改包络——契约 ShrubEnvelopeSwitch
 *   doc 泛化句 014.2 消费实证第二例 + 014.3 待裁决位 5 无 clipped）；sheared
 *   Surface 两态零占位（专路不实现）；**schema 封闭**（切换表无任何结构计数/
 *   候选数字段——双卡源 rng 消费恒等的结构性保证）；槽 profile 不含双形位
 *   （preset 维不在槽展开）；
 * - 对列卡域 Spec 对账：卡宽域 = 0.09–0.16（真叶宽 4–9cm〔awabuki 生产锚 [2]〕
 *   × ≈2 家族单叶映射——**族内最大卡**，大叶端密生卡叠工程收敛）逐位一致；
 *   卡长宽比 ⊆ 矩圆带 [1.5, 2.5]（椭圆-矩圆主形配对推断——单叶先端/叶缘谱归
 *   3b SDF 内部）；K = 8 = 4 对生对（偶数——对生成对组织，3a 零 rng 方位语言
 *   ；euonymus K12 大叶负调档）；
 * - 密度轴槽差量：密生带 0.83–0.96 内（Dense/枝繁叶茂遮蔽 [6][7] 高位起步
 *   0.93——第三成员族带数据点）+ 账目存活率 ∈ (0,1] + **簇距换算档**（slot-0
 *   0.14 > 014.1 终值 0.12——大叶簇 nominal 半径 0.09–0.14 的换算上调，
 *   precedents/shrub.md 纪律；全槽 ⊆ (0.1, 0.26) 不回乔木常态带）；
 * - 冠形差量带：8 槽冠幅比 ⊆ 族工程带 [0.74, 1.22]（precedents/shrub.md——
 *   **宽幅首例**：slot-0 ≥ 1.0 族内首例 slot-0 破 1〔NC State 宽 ≥ 高 [6]〕；
 *   全槽唯一 <1 槽 = slot-1 直立窄端记档）；宽扁 > 宽幅 > 直立窄端；
 * - 枝干色组：小枝绿红端与老干灰褐端两色恒定且互异（三段谱系两端——FOC 当
 *   年生枝 green or reddish [2] ↔ Bark gray-brownish [2]）；
 * - **色锚单源 DAG**（本资产色锚单源在 profile——3b/3c/注册面 import 消费）：
 *   六键冻结；twig/oldStem = 槽 profile stemMaterial 单源再导出（DAG 上游一致
 *   性）；叶深绿与族内三常绿成员绿底逐位互异（同绿对教训锁：euonymus
 *   0x356844 / osmanthus 0x38683a / pittosporum 0x31623e）；花白/黄白两端
 *   互异；crownBlossom 每通道严格介于 leaf 与 flowerWhite 之间（混相派生锚
 *   结构合法性——70:30 覆冠派生）。
 */
import { describe, expect, it } from 'vitest';
import {
  VIBURNUM_CARD_PRESETS,
  VIBURNUM_PRESET_COLOR_ANCHORS,
  VIBURNUM_SHAPE_PROFILES,
} from '../../../../src/runtime/procedural/tree/viburnum/viburnumShapeProfile';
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
  it('枝级 [4,8,16,32,64]、簇位 384、卡候选 3072、皮面 2296、High 结构性上限 8440 ≤ 灌木候选带 20000', () => {
    const anchor = VIBURNUM_SHAPE_PROFILES[0]!;
    const branches = levelBranches(anchor);
    expect(branches, 'childPlan×basalStemCount 展开应与模块头摘要一致（4 干 × 2/2/2/2 叉）').toEqual([
      4, 8, 16, 32, 64,
    ]);
    const sites = clusterSites(anchor, branches);
    expect(sites, '簇位数应与模块头摘要一致（L3 32×4 + L4 64×4——整枝均匀 4 位）').toBe(384);
    // K = 双卡分源共用候选数：L3/L4 每簇卡候选必须相等（「同槽同消费次数」的卡源间恒等面）
    expect(anchor.clusterLeavesL3, 'K 应 L3/L4 相等（双卡分源共用候选流）').toBe(anchor.clusterLeavesL4);
    const candidates = sites * anchor.clusterLeavesL3;
    expect(candidates, '卡候选总数应与模块头摘要一致（384×K=8——双卡分源共用）').toBe(3072);
    const faces = skinFaces(anchor, branches);
    expect(faces, '皮面数应与模块头摘要一致（基盖 per 干 4×6 + 管面和——segs 6 大体量提档）').toBe(2296);
    const worstCaseHigh = faces + candidates * 2;
    expect(worstCaseHigh, 'High 总面结构性上限（皮 + 候选×2，100% 存活最坏情形）应与模块头摘要一致').toBe(8440);
    expect(worstCaseHigh, '结构性上限应 ≤ 灌木 LOD 候选带 High 20000（§5.2 灌木行——实测锁定归 3a/3c）').toBeLessThanOrEqual(20000);
  });

  it('childPlan 不变式：首过渡 = 干→L1（近地面分枝位）；ts 升序 + 末位 1.0（延伸延续枝）+ phaseStep = π 对生二列；长度 = levels', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = VIBURNUM_SHAPE_PROFILES[slot]!;
      expect(p.childPlan.length, `slot-${slot} 过渡级数应 = levels 级数`).toBe(p.levels.length);
      for (const plan of p.childPlan) {
        const sorted = [...plan.ts].sort((a, b) => a - b);
        expect(plan.ts, `slot-${slot} ts 应升序`).toEqual(sorted);
        expect(plan.ts[plan.ts.length - 1]!, `slot-${slot} ts 末位应 = 1.0（延伸延续枝）`).toBe(1);
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 > 0`).toBeGreaterThan(0);
        // 对生二列方位律：π 步进（FOC「Leaves always opposite」种级强句——euonymus 同语言第二成员
        // vs pittosporum 黄金角互生螺旋——族内叶序三式）
        expect(plan.phaseStep, `slot-${slot} phaseStep 应 = π（对生叶序 [2] 级内方位律）`).toBeCloseTo(Math.PI, 10);
      }
      // 首过渡低 ts 起点 = 近地面分枝（灌木身份轴工程位——密丛遮蔽读向 [6][7]）
      expect(p.childPlan[0]!.ts[0]!, '首过渡 ts 首值应为低位（近地面分枝）').toBeLessThan(0.3);
    }
  });
});

describe('结构计数跨槽恒等（伪差异禁止——配置侧锁）', () => {
  it('8 槽结构计数类字段 / 叶身份类 / stemRank 数组长度逐位同 slot-0；canopyDensity ≤ 1', () => {
    const anchor = VIBURNUM_SHAPE_PROFILES[0]!;
    expect(VIBURNUM_SHAPE_PROFILES).toHaveLength(8);
    for (let slot = 1; slot < 8; slot++) {
      const p = VIBURNUM_SHAPE_PROFILES[slot]!;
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
      // 叶身份（对列卡尺寸/长宽比域槽间不动）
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

  it('拓扑展开逐槽复算：8 槽皮面全部 2296、枝级 [4,8,16,32,64]（恒等的公式面验证）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = VIBURNUM_SHAPE_PROFILES[slot]!;
      expect(levelBranches(p), `slot-${slot} ${SLOT_NAMES[slot]} 枝级应恒等`).toEqual([4, 8, 16, 32, 64]);
      expect(skinFaces(p, levelBranches(p)), `slot-${slot} ${SLOT_NAMES[slot]} 皮面数应恒等`).toBe(2296);
    }
  });

  it('整枝均匀挂点律（Step 1 裁定 1 挂点律同语言的参数面锁）：8 槽 clusterInnerStart 全 ≤ 0.34/0.30 内布点档、slot-0 ≤ 0.28/0.24', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = VIBURNUM_SHAPE_PROFILES[slot]!;
      expect(p.clusterInnerStartL3, `slot-${slot} clusterInnerStartL3 应 ≤ 0.34（整枝均匀内布点——vs pittosporum ≥0.45 聚顶档）`).toBeLessThanOrEqual(0.34);
      expect(p.clusterInnerStartL4, `slot-${slot} clusterInnerStartL4 应 ≤ 0.30（FOC「not clustered at apices」[2]）`).toBeLessThanOrEqual(0.3);
    }
    const anchor = VIBURNUM_SHAPE_PROFILES[0]!;
    expect(anchor.clusterInnerStartL3, 'slot-0 整枝均匀下限 L3 应 ≤ 0.28（euonymus 0.28 同档）').toBeLessThanOrEqual(0.28);
    expect(anchor.clusterInnerStartL4, 'slot-0 整枝均匀下限 L4 应 ≤ 0.24（euonymus 0.24 同档）').toBeLessThanOrEqual(0.24);
  });
});

describe('heightDomain 典型带断言（Step 1 裁定 4——体量差异轴）', () => {
  it('8 槽域 ⊆ 自然态典型带 [3.0, 6.0]m（10(–15)m 老株与绿篱消费带 1.2–2.5m 均域外记档）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const [min, span] = VIBURNUM_SHAPE_PROFILES[slot]!.heightDomain;
      expect(span, `slot-${slot} span 应 > 0`).toBeGreaterThan(0);
      expect(min, `slot-${slot} 域下限应 ≥ 典型带 3.0（绿篱消费带 1.2–2.5m 修剪语境域外）`).toBeGreaterThanOrEqual(3.0);
      expect(min + span, `slot-${slot} 域上限应 ≤ 典型带 6.0（10(–15)m 小乔木化老株域外记档——FRPS/FOC 双志书）`).toBeLessThanOrEqual(6.0);
    }
  });

  it('slot-0 域中值 = 锚 4.5m（NC State Dimensions 3–6m 典型带中位 [6]——族内最高 slot-0 锚）', () => {
    const [min, span] = VIBURNUM_SHAPE_PROFILES[0]!.heightDomain;
    expect(min + span / 2, 'slot-0 锚应 = 4.5').toBeCloseTo(4.5, 10);
  });

  it('体量轴槽分离：slot-4（小体量）域上界 < slot-0 域下界 < slot-5（大体量）域下界——涌现域互不重叠', () => {
    const s4 = VIBURNUM_SHAPE_PROFILES[4]!.heightDomain;
    const s0 = VIBURNUM_SHAPE_PROFILES[0]!.heightDomain;
    const s5 = VIBURNUM_SHAPE_PROFILES[5]!.heightDomain;
    expect(s4[0] + s4[1], 'slot-4 域上界应 < slot-0 域下界').toBeLessThan(s0[0]);
    expect(s0[0], 'slot-0 域下界应 < slot-5 域下界').toBeLessThan(s5[0]);
  });
});

describe('双卡分源字段断言（default 常绿叶态 ∥ blossom 花季混布两卡源位在 config 中可寻址——preset 维槽外恒定）', () => {
  /** 切换表 schema 封闭清单——任何结构计数/候选数字段进表即红（双卡源 rng 消费恒等的结构性保证） */
  const SWITCH_SCHEMA = ['envelopeType', 'shearedSurface'] as const;
  const SHEAR_SCHEMA = ['shearCenterRatio', 'shearFuzz', 'shearRadiusRatio'] as const;

  it('切换表恰两态 default/blossom，且 schema 封闭（无结构计数/候选数字段）', () => {
    expect(Object.keys(VIBURNUM_CARD_PRESETS).sort()).toEqual(['blossom', 'default']);
    for (const id of ['default', 'blossom'] as const) {
      const sw = VIBURNUM_CARD_PRESETS[id];
      expect(Object.keys(sw).sort(), `${id} 卡分源开关键应为封闭 schema（无结构计数字段）`).toEqual(
        [...SWITCH_SCHEMA].sort(),
      );
      expect(Object.keys(sw.shearedSurface).sort(), `${id} 剪切面组应为封闭 schema`).toEqual(
        [...SHEAR_SCHEMA].sort(),
      );
    }
  });

  it('两卡源包络恒 natural（花相 preset 经卡内容分源不改包络——014.3 待裁决位 5 无 clipped）；剪切面两态零占位', () => {
    const def = VIBURNUM_CARD_PRESETS.default;
    expect(def.envelopeType, 'default 包络类型应 = natural（常绿深绿宽幅密丛身份卡）').toBe('natural');
    const blo = VIBURNUM_CARD_PRESETS.blossom;
    expect(blo.envelopeType, 'blossom 包络类型应恒 = natural（花相卡内容分源——envelopeType 开关不消费）').toBe('natural');
    for (const id of ['default', 'blossom'] as const) {
      const sw = VIBURNUM_CARD_PRESETS[id];
      expect(sw.shearedSurface.shearRadiusRatio, `${id} 剪切面应零占位（专路不实现——shearedSurface 零占位同 natural 语义）`).toBe(0);
      expect(sw.shearedSurface.shearCenterRatio, `${id} 剪切球心比应零占位`).toBe(0);
      expect(sw.shearedSurface.shearFuzz, `${id} 剪切面微参差应零占位`).toBe(0);
    }
    // 包络逐字段相同 = 卡分源零包络差异的显式锁（default ∥ blossom 唯一差异 = 卡内容源〔3a/3b〕）
    expect(VIBURNUM_CARD_PRESETS.blossom, 'blossom 与 default 包络位应逐字段相同（卡内容分源）').toEqual(
      VIBURNUM_CARD_PRESETS.default,
    );
  });

  it('双形位不在槽 profile（preset 维槽外恒定——骨架/簇位生成不读 preset 的参数面锁）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const p = VIBURNUM_SHAPE_PROFILES[slot]!;
      expect('envelopeType' in p, `slot-${slot} 槽 profile 不应含 envelopeType（preset 维）`).toBe(false);
      expect('shearedSurface' in p, `slot-${slot} 槽 profile 不应含 shearedSurface（preset 维）`).toBe(false);
    }
  });
});

describe('对列卡域与密度轴 Spec 对账（契约 leafWidth/leafAspect——双卡分源共用叶身份）', () => {
  it('卡宽域 = 0.09–0.16（真叶宽 4–9cm awabuki 生产锚 [2] × ≈2 家族单叶映射——族内最大卡）逐位一致；卡长宽比 ⊆ 矩圆带', () => {
    const p = VIBURNUM_SHAPE_PROFILES[0]!;
    expect(p.leafWidthMin, '卡宽下限应 = 0.09（真叶宽 4–9cm × ≈2 映射下端）').toBeCloseTo(0.09, 10);
    expect(p.leafWidthMin + p.leafWidthSpan, '卡宽上限应 = 0.16（9cm 大叶端 ×2 = 0.18 的密生卡叠工程收敛 −2cm）').toBeCloseTo(0.16, 10);
    // 椭圆-矩圆主形配对推断带（单叶先端钝头渐尖/上部浅波状弱齿谱归 3b SDF 内部不进卡域）
    expect(p.leafAspectMin, '卡长宽比下限应在矩圆带内（≥ 1.5）').toBeGreaterThanOrEqual(1.5);
    expect(p.leafAspectMin + p.leafAspectSpan, '卡长宽比上限应在矩圆带内（≤ 2.5——矩圆形 oblong 读向）').toBeLessThanOrEqual(2.5);
    expect(p.leafAspectSpan, '对列卡长宽比非冻结（span > 0）').toBeGreaterThan(0);
    // 簇半径与卡尺度共带（卡贴挂点纪律：簇半径 ≈ 2–2.9× 卡半径——euonymus 对列卡同型比例带）
    expect(p.clusterRadiusMin, '簇半径下限应 ≥ 卡半径下限（0.09/2——卡贴挂点）').toBeGreaterThanOrEqual(p.leafWidthMin / 2);
  });

  it('K = 8 = 4 对生对（偶数——对生成对组织，3a 零 rng 方位语言；euonymus K12 大叶负调档）', () => {
    const p = VIBURNUM_SHAPE_PROFILES[0]!;
    expect(p.clusterLeavesL3, 'K 应 = 8（4 对生对——大叶负调）').toBe(8);
    expect(p.clusterLeavesL3 % 2, 'K 应整除 2（对生对组织）').toBe(0);
  });

  it('密度轴槽差量：密生带 0.83–0.96（Dense/枝繁叶茂遮蔽 [6][7] 高位起步 0.93）；slot-6 < slot-0 < slot-7', () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = VIBURNUM_SHAPE_PROFILES[slot]!.canopyDensity;
      expect(d, `slot-${slot} canopyDensity 应落密生带 [0.83, 0.96]`).toBeGreaterThanOrEqual(0.83);
      expect(d).toBeLessThanOrEqual(0.96);
      const keep = VIBURNUM_SHAPE_PROFILES[slot]!.cardKeepRatio;
      expect(keep, `slot-${slot} 账目存活率应 ∈ (0, 1]`).toBeGreaterThan(0);
      expect(keep).toBeLessThanOrEqual(1);
    }
    expect(VIBURNUM_SHAPE_PROFILES[6]!.canopyDensity, 'slot-6 疏端应 < slot-0').toBeLessThan(
      VIBURNUM_SHAPE_PROFILES[0]!.canopyDensity,
    );
    expect(VIBURNUM_SHAPE_PROFILES[0]!.canopyDensity, 'slot-0 应 < slot-7 密端').toBeLessThan(
      VIBURNUM_SHAPE_PROFILES[7]!.canopyDensity,
    );
  });

  it('簇距换算档（簇尺度换算纪律——precedents/shrub.md）：slot-0 > 014.1 终值 0.12；全槽 ⊆ (0.1, 0.26) 不回乔木常态带；疏密相对覆写', () => {
    expect(VIBURNUM_SHAPE_PROFILES[0]!.clusterMinSeparation, 'slot-0 簇距应 > 0.12（大叶簇 nominal 半径 0.09–0.14 的换算上调）').toBeGreaterThan(0.12);
    for (let slot = 0; slot < 8; slot++) {
      const sep = VIBURNUM_SHAPE_PROFILES[slot]!.clusterMinSeparation;
      expect(sep, `slot-${slot} 簇距应 > 0.1（不低于 014.1 修复终值带下段——共位语义）`).toBeGreaterThan(0.1);
      expect(sep, `slot-${slot} 簇距应 < 0.26（不回乔木常态带——014.1 的 0.30 误杀教训）`).toBeLessThan(0.26);
    }
    expect(VIBURNUM_SHAPE_PROFILES[6]!.clusterMinSeparation, 'slot-6 疏端簇距应 > slot-0').toBeGreaterThan(
      VIBURNUM_SHAPE_PROFILES[0]!.clusterMinSeparation,
    );
    expect(VIBURNUM_SHAPE_PROFILES[7]!.clusterMinSeparation, 'slot-7 密端簇距应 < slot-0').toBeLessThan(
      VIBURNUM_SHAPE_PROFILES[0]!.clusterMinSeparation,
    );
  });

  it('冠形差量带：8 槽冠幅比 ⊆ 族工程带 [0.74, 1.22]（precedents/shrub.md）；宽幅首例 slot-0 ≥ 1.0（族内首例 slot-0 破 1——NC State 宽 ≥ 高 [6]）；宽扁 > 宽幅 > 直立窄端', () => {
    for (let slot = 0; slot < 8; slot++) {
      const w = VIBURNUM_SHAPE_PROFILES[slot]!.envelopeWidthRatio;
      expect(w, `slot-${slot} 冠幅比应落族工程带 [0.74, 1.22]`).toBeGreaterThanOrEqual(0.74);
      expect(w).toBeLessThanOrEqual(1.22);
    }
    expect(VIBURNUM_SHAPE_PROFILES[0]!.envelopeWidthRatio, 'slot-0 宽幅主锚应 ≥ 1.0（NC State 宽 ≥ 高——族内首例宽幅成员）').toBeGreaterThanOrEqual(1.0);
    expect(VIBURNUM_SHAPE_PROFILES[2]!.envelopeWidthRatio, 'slot-2 宽扁端应 > slot-0').toBeGreaterThan(
      VIBURNUM_SHAPE_PROFILES[0]!.envelopeWidthRatio,
    );
    expect(VIBURNUM_SHAPE_PROFILES[0]!.envelopeWidthRatio, 'slot-0 应 > slot-1 直立窄端（全槽唯一 <1 槽记档）').toBeGreaterThan(
      VIBURNUM_SHAPE_PROFILES[1]!.envelopeWidthRatio,
    );
  });

  it('枝干色组：小枝绿红端与老干灰褐端两色恒定且互异（三段谱系两端——FOC green or reddish [2] ↔ gray-brownish [2]）', () => {
    const m = VIBURNUM_SHAPE_PROFILES[0]!.stemMaterial;
    expect(m.twigColor, '小枝色应 > 0（sRGB hex）').toBeGreaterThan(0);
    expect(m.oldStemColor, '老干色应 > 0（sRGB hex）').toBeGreaterThan(0);
    expect(m.twigColor, '小枝绿红端与老干灰褐端应互异（枝龄梯度）').not.toBe(m.oldStemColor);
  });
});

describe('色锚单源 DAG（VIBURNUM_PRESET_COLOR_ANCHORS——3b/3c/注册面 import 单源，禁手写十六进制散布）', () => {
  it('六键冻结表：恰 leaf/flowerWhite/flowerCream/crownBlossom/twig/oldStem', () => {
    expect(Object.keys(VIBURNUM_PRESET_COLOR_ANCHORS).sort()).toEqual(
      ['crownBlossom', 'flowerCream', 'flowerWhite', 'leaf', 'oldStem', 'twig'],
    );
    for (const v of Object.values(VIBURNUM_PRESET_COLOR_ANCHORS)) {
      expect(v, '色锚值应 > 0（sRGB hex）').toBeGreaterThan(0);
    }
  });

  it('twig/oldStem = 槽 profile stemMaterial 单源再导出（DAG 上游一致性）', () => {
    const m = VIBURNUM_SHAPE_PROFILES[0]!.stemMaterial;
    expect(VIBURNUM_PRESET_COLOR_ANCHORS.twig, 'twig 锚应 = profile stemMaterial.twigColor（单源无双写）').toBe(m.twigColor);
    expect(VIBURNUM_PRESET_COLOR_ANCHORS.oldStem, 'oldStem 锚应 = profile stemMaterial.oldStemColor（单源无双写）').toBe(m.oldStemColor);
  });

  it('叶深绿与族内三常绿成员绿底逐位互异（同绿对教训锁——euonymus 0x356844 / osmanthus 0x38683a / pittosporum 0x31623e）', () => {
    const leaf = VIBURNUM_PRESET_COLOR_ANCHORS.leaf;
    expect(leaf, '≠ euonymus 0x356844（逐位）').not.toBe(0x356844);
    expect(leaf, '≠ osmanthus 0x38683a（逐位）').not.toBe(0x38683a);
    expect(leaf, '≠ pittosporum 0x31623e（逐位）').not.toBe(0x31623e);
  });

  it('花白/黄白两端互异且白端更亮（白→黄白转色谱 [1][2]）；crownBlossom 每通道严格介于 leaf 与 flowerWhite（70:30 混相派生锚结构合法性）', () => {
    const a = VIBURNUM_PRESET_COLOR_ANCHORS;
    expect(a.flowerWhite, '花白端与黄白端应互异（转色谱两端）').not.toBe(a.flowerCream);
    const lum = (c: number) => ((c >> 16) & 0xff) + ((c >> 8) & 0xff) + (c & 0xff);
    expect(lum(a.flowerWhite), '白端应比黄白端更亮').toBeGreaterThan(lum(a.flowerCream));
    const ch = (c: number, i: number) => (c >> (16 - i * 8)) & 0xff;
    for (let i = 0; i < 3; i++) {
      expect(ch(a.crownBlossom, i), `crownBlossom 通道 ${i} 应 > leaf（混相偏白端）`).toBeGreaterThan(ch(a.leaf, i));
      expect(ch(a.crownBlossom, i), `crownBlossom 通道 ${i} 应 < flowerWhite（混相非纯白）`).toBeLessThan(ch(a.flowerWhite, i));
    }
  });
});
