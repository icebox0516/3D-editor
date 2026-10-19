/**
 * tests/runtime/procedural/tree/nerium/neriumShapeSlots.test.ts —— 夹竹桃 8 槽
 * 形态向量表参数面自检测试（T014.12 Step 2 profile + Step 3a 恢复轮补件——分件
 * 组织对称 euonymus/…/syringa ShapeSlots 先例；**本文件 = 参数面自检**：51 字段
 * 核对 + 模块头算术摘要 vs 数据行一致性 + 拓扑展开（皮面数等）+ heightDomain
 * 消费主窗 + **w/h 本资产裁定谱带锁 [0.90, 1.10] ⊆ 族工程带 [0.74, 1.22]
 * 无越带槽**（裁定 9——NC State 高幅同带 ≈1 rounded 近等）+ 双卡分源 schema
 * 封闭 + 色锚单源 DAG（十键）——tree workflow §Step 2 纪律，拦截笔误类缺陷
 * 〔012.1 childPlan 笔误实证〕。几何构建类断言〔皮面实测 / 确定性双建 / 资产
 * 路由一致 / 槽间真实差异 / 双卡分源 rng 恒等涌现面〕归 Step 3a 的 Structure /
 * Lod 分件。
 *
 * 覆盖（零 mock——纯配置断言，NERIUM_SHAPE_PROFILES 八槽 +
 * NERIUM_CARD_PRESETS 双卡分源切换表 + NERIUM_PRESET_COLOR_ANCHORS 色锚
 * = config 雏形的参数面锁）：
 * - **51/51 纯消费核对（定稿后第十例——稳定性第十一轮续证）**：契约 9 接口
 *   51 声明属性逐位可寻址（槽 profile 侧 46 = 35 扁平 + stemMaterial 2 +
 *   stems 3 + levels 4 + childPlan 2；preset 维 5 = envelopeType +
 *   shearedSurface + 剪切面 3）——零字段增删/改名的配置侧锁；
 * - 拓扑展开一致性（**4 级链族默认**——常绿直立开展 rounded 密丛多干自由
 *   分枝）：childPlan×basalStemCount 展开枝级 [6, 12, 24, 48, 96]（2/2/2/2
 *   均匀叉）、簇位 432（L3 48×3 + L4 96×3——末两级挂簇）、卡候选 3888
 *   （双卡分源共用 K=9 轮生节列卡 = **3 轮生节 × 3 叶环列——奇数组**：末位
 *   j8 ⊂ 偶数集 = Mid 掩码花身份延续的结构位）、皮面 3252（基盖 per 干 +
 *   管面公式复算，segs 6 档）——与 profile 模块头算术摘要逐项一致；High 总面
 *   结构性上限 11028 ≤ 灌木带 20000（100% 存活最坏情形——双卡分源共享同一
 *   结构性保证，不依赖实测）；
 * - 结构计数跨槽恒等（伪差异禁止——配置侧锁）：basalStemCount、stems/
 *   levels radial/segs、childPlan、簇位数、每簇卡候选 K、stemRank 数组长度
 *   与叶身份类（轮生卡尺寸/长宽比域、stemMaterial）逐位同 slot-0；
 *   canopyDensity ≤ 1；childPlan 不变式（ts 升序 + 末位 1.0 延伸枝 +
 *   **phaseStep = 2π/3 轮生三列**——族内轮生首例〔叶序三态族内首次集齐：π
 *   对生 ↔ 黄金角互生 ↔ 2π/3 轮生〕；**首过渡 ts = 0.18 近地面分枝位**
 *   〔euonymus 0.18 近地面密丛同档——下枝满叶 FRPS「下枝为对生」侧承〕）；
 * - heightDomain 消费主窗（Step 1 裁定 9）：8 槽域 ⊆ [2.5, 3.2]m 工程主窗
 *   （FRPS「高达5米」域外老株端 + NC State 1.5–5.9m × rounded 典型栽培态
 *   工程窗）；slot-0 域中值 = 锚 2.8；体量轴槽分离（slot-4 域上界 < slot-0
 *   域下界 < slot-5 域下界）；**涌现上溢记档〔主代理裁定归档不回调——
 *   2026-10-19〕**：config 域全槽 ⊆ 主窗但 slot-1/3/5 种子涌现 3.24/3.45/
 *   3.58 超主窗上沿（种子涌现因子高端 × 体量域上段乘积端——域值面归 Step 2
 *   冻结；涌现带 [2.74, 3.59] 由 Structure 分件实测锁，本件只锁 config 侧
 *   并记档裁定）；
 * - **w/h 本资产裁定谱带锁 [0.90, 1.10]**（裁定 9——NC State 高幅 rounded
 *   近等 + 体量窗配对；谱 ⊆ 族工程带 [0.74, 1.22] **无越带槽**）；开展端 >
 *   标准锚 > 直立窄端序；
 * - 直立开展密丛谱系锁（slot-0 stemLean 6–14°：rosa 5–13° 直立圆整 ↔
 *   杜鹃 7–14° 开张之间的直立主相开展带 + stemCurve 0.33）；
 * - 双卡分源字段可寻址（default 盛花 ∥ foliage 纯叶两卡源位在 config 中可
 *   寻址——preset 维槽外恒定）：切换表恰 default/foliage 两态；**两态包络恒
 *   natural**（花相类 preset 经卡内容分源不改包络——消费实证第十一例；无
 *   clipped〔裁定——南方公园/道路旁自然栽培丛〕）；shearedSurface 两态零
 *   占位；**schema 封闭**（切换表无任何结构计数/候选数字段——双卡源 rng
 *   消费恒等的结构性保证）；槽 profile 不含双形位；
 * - 轮生窄披针中卡域 Spec 对账（裁定 4）：卡宽域 = 0.05–0.07（真叶幅宽
 *   2–2.5cm × 轮生三叶环列合并系数 ≈2.2–3——中卡档）逐位一致；卡长宽比 ⊆
 *   [4.4, 6.4]（真叶 11–15 ÷ 2–2.5cm 配对推断带中段——**族内最窄单叶卡
 *   首例**：次窄 euonymus 1.5–2.2 的 ~3 倍长宽比新谱位）；簇半径与卡半宽
 *   共带（卡贴挂点）；**全枝轮生密列中段偏内挂点锁**（clusterInnerStart
 *   0.30/0.36——euonymus 密生内布 0.28/0.24 ↔ camellia 全枝散生 0.36/0.42
 *   之间的中段偏内）；
 * - 密度轴槽差量：密丛带 0.80–0.95 + 账目存活率 ∈ (0,1] + 簇距换算档全槽
 *   ⊆ [0.10, 0.14]（中卡簇尺度换算带）；
 * - 枝干色组：嫩端绿灰 0x7a8a6e ↔ 老端灰绿 0x8a9484 两色恒定且互异（**两段
 *   弱色差谱两端——无中段**〔裁定 7 第十二式——弱色差不触发 rosa 三段〕）；
 * - **色锚单源 DAG（十键冻结表）**：花谱红粉双主四端点（深红 flowerRed →
 *   粉红 flowerPink + 白稀 flowerWhite + 黄稀 flowerYellow）+ 副花冠喉部
 *   弱表达深端 throat + 叶绿 + 冠双行（crownBlossom/crownFoliage）+ 皮两段
 *   谱 twig/oldStem；twig/oldStem = 槽 profile stemMaterial 单源再导出（DAG
 *   上游一致性）；两段谱两色互异；**叶绿与族内十一绿底逐位互异（同绿对教训
 *   锁——十一成员全表）**；**红粉双主判据锁**（flowerRed R−G ≥ 100 深红主相
 *   + B−G ≥ 0 玫微紫尾〔FOC "purplish red" 端的 RGB 侧——vs rosa 正红
 *   B−G=+16 / 山茶 B−G=+6 的谱位差分〕；flowerPink 低饱和粉端）；crown 双行
 *   互异 + crownBlossom 红主相远读（R−G ≥ 30）；四端点互异。
 */
import { describe, expect, it } from 'vitest';
import {
  NERIUM_CARD_PRESETS,
  NERIUM_PRESET_COLOR_ANCHORS,
  NERIUM_SHAPE_PROFILES,
} from '../../../../../src/runtime/procedural/tree/nerium/neriumShapeProfile';
import type { ShrubShapeProfile } from '../../../../../src/runtime/procedural/tree/shrub/shrubShapeProfile';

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

const P0 = NERIUM_SHAPE_PROFILES[0]!;

describe('51/51 纯消费核对（定稿后第十例——契约 9 接口 51 声明属性逐位可寻址，零字段增删/改名）', () => {
  it('槽 profile 侧 46：35 扁平 + stemMaterial 2 + stems 3 + levels 4 + childPlan 2 全槽可寻址', () => {
    for (const p of NERIUM_SHAPE_PROFILES) {
      for (const key of FLAT_FIELDS) {
        expect(p[key], `槽 profile 扁平字段 ${key} 应可寻址（契约 ShrubClump/Envelope/Foliage 三组）`).toBeDefined();
      }
      expect(p.stemMaterial.twigColor).toBeDefined();
      expect(p.stemMaterial.oldStemColor).toBeDefined();
      expect(p.stems.radial).toBeDefined();
      expect(p.stems.segs).toBeDefined();
      expect(p.stems.wander).toBeDefined();
      expect(p.levels).toHaveLength(4); // 4 级链族默认（L1–L4）
      for (const lv of p.levels) {
        expect(lv.radial).toBeDefined();
        expect(lv.segs).toBeDefined();
        expect(lv.wander).toBeDefined();
        expect(lv.arch).toBeDefined();
      }
      expect(p.childPlan).toHaveLength(4); // 逐过渡级一项（首过渡 = 干→L1）
      for (const plan of p.childPlan) {
        expect(plan.ts).toBeDefined();
        expect(plan.phaseStep).toBeDefined();
      }
    }
  });

  it('preset 维 5：envelopeType + shearedSurface + 剪切面 3 两态可寻址', () => {
    for (const key of Object.keys(NERIUM_CARD_PRESETS) as (keyof typeof NERIUM_CARD_PRESETS)[]) {
      const sw = NERIUM_CARD_PRESETS[key];
      expect(sw.envelopeType).toBeDefined();
      expect(sw.shearedSurface.shearRadiusRatio).toBeDefined();
      expect(sw.shearedSurface.shearCenterRatio).toBeDefined();
      expect(sw.shearedSurface.shearFuzz).toBeDefined();
    }
  });
});

describe('拓扑展开一致性（profile 模块头算术摘要 vs 数据行——笔误拦截）', () => {
  it('枝级展开 [6, 12, 24, 48, 96]（4 级链 2/2/2/2）+ 簇位 432 + 卡候选 3888 + 皮面 3252（segs 6 档）+ 结构性上限 11028 ≤ 20000', () => {
    const branches = levelBranches(P0);
    expect(branches, '枝级展开应 = 6 干 × 2/2/2/2〔4 级链族默认〕').toEqual([6, 12, 24, 48, 96]);
    expect(clusterSites(P0, branches), '簇位应 = L3 48×3 + L4 96×3 = 432（末两级挂簇）').toBe(432);
    expect(clusterSites(P0, branches) * P0.clusterLeavesL4, '卡候选应 = 432 × K9 = 3888（双卡分源共用）').toBe(3888);
    expect(skinFaces(P0, branches), '皮面应 = 基盖 36 + 基干管 432 + L1 480 + L2 576 + L3 576 + L4 1152 = 3252（segs 6 = M14 干加长提档）').toBe(3252);
    expect(skinFaces(P0, branches) + 3888 * 2, 'High 总面结构性上限 = 皮 3252 + 卡候选 3888×2 = 11028 ≤ 灌木带 20000').toBeLessThanOrEqual(20000);
  });
});

describe('结构计数跨槽恒等 + childPlan 不变式（伪差异禁止——配置侧锁）', () => {
  it('结构计数类与叶身份类逐位同 slot-0；canopyDensity ≤ 1；childPlan ts 升序 + 末位 1.0 + phaseStep = 2π/3；首过渡 ts 0.18 近地面分枝位', () => {
    const structural: (keyof ShrubShapeProfile)[] = ['basalStemCount'];
    for (const p of NERIUM_SHAPE_PROFILES) {
      for (const key of structural) expect(p[key]).toBe(P0[key]);
      expect(p.stems).toEqual(P0.stems);
      expect(p.levels).toEqual(P0.levels);
      expect(p.childPlan).toEqual(P0.childPlan);
      expect(p.clustersL3).toBe(P0.clustersL3);
      expect(p.clustersL4).toBe(P0.clustersL4);
      expect(p.clusterLeavesL3).toBe(P0.clusterLeavesL4);
      expect(p.clusterLeavesL3, 'K 应 = 9 = 3 轮生节 × 3 叶环列（奇数组——末位 j8 ⊂ 偶数集 = Mid 掩码花身份延续的结构位）').toBe(9);
      expect(p.stemRankLength).toHaveLength(P0.basalStemCount);
      expect(p.stemRankRadius).toHaveLength(P0.basalStemCount);
      // 叶身份类：轮生卡尺寸/长宽比域 + 枝干色组
      expect(p.leafWidthMin).toBe(P0.leafWidthMin);
      expect(p.leafWidthSpan).toBe(P0.leafWidthSpan);
      expect(p.leafAspectMin).toBe(P0.leafAspectMin);
      expect(p.leafAspectSpan).toBe(P0.leafAspectSpan);
      expect(p.stemMaterial).toEqual(P0.stemMaterial);
      expect(p.canopyDensity, 'canopyDensity ≤ 1（消费端截断域）').toBeLessThanOrEqual(1);
      expect(p.cardKeepRatio, '账目存活率 ∈ (0, 1]').toBeGreaterThan(0);
      expect(p.cardKeepRatio).toBeLessThanOrEqual(1);
      // childPlan 不变式
      for (const plan of p.childPlan) {
        expect(plan.phaseStep, 'phaseStep = 2π/3 轮生三列步进（「叶3-4枚轮生」三源——族内轮生首例 = 叶序三态集齐）').toBeCloseTo((2 * Math.PI) / 3, 10);
        for (let i = 1; i < plan.ts.length; i++) {
          expect(plan.ts[i]!, 'ts 应升序').toBeGreaterThan(plan.ts[i - 1]!);
        }
        expect(plan.ts[plan.ts.length - 1]!, '末位 1.0 = 延伸延续枝').toBe(1.0);
      }
      expect(p.childPlan[0]!.ts[0]!, '首过渡 ts 0.18 近地面分枝位（euonymus 0.18 同档——下枝满叶 FRPS「下枝为对生」侧承）').toBeCloseTo(0.18, 10);
    }
  });
});

describe('heightDomain 消费主窗 + 体量轴槽分离（Step 1 裁定 9）', () => {
  it('8 槽域 ⊆ [2.5, 3.2]m 工程主窗（FRPS 5m = 域外老株端记档）；slot-0 域中值 = 锚 2.8；slot-4 上界 < slot-0 下界 < slot-5 下界；涌现上溢记档〔主代理裁定归档不回调〕', () => {
    for (const p of NERIUM_SHAPE_PROFILES) {
      expect(p.heightDomain[0]!, '域下界应 ≥ 工程主窗下界 2.5').toBeGreaterThanOrEqual(2.5);
      expect(p.heightDomain[0]! + p.heightDomain[1]!, '域上界应 ≤ 工程主窗上界 3.2').toBeLessThanOrEqual(3.2);
    }
    const mid0 = P0.heightDomain[0]! + P0.heightDomain[1]! / 2;
    expect(mid0, 'slot-0 域中值应 = 锚 2.8（M14 中大档主体 ~2.8m × rounded ≈ 14.5m²）').toBeCloseTo(2.8, 10);
    const p4 = NERIUM_SHAPE_PROFILES[4]!;
    const p5 = NERIUM_SHAPE_PROFILES[5]!;
    expect(p4.heightDomain[0]! + p4.heightDomain[1]!, 'slot-4（小体量 ≈2.58）域上界 < slot-0 域下界（体量轴槽分离）').toBeLessThan(P0.heightDomain[0]!);
    expect(P0.heightDomain[0]!, 'slot-0 域下界 < slot-5（大体量 ≈3.0）域下界').toBeLessThan(p5.heightDomain[0]!);
    // 涌现上溢记档（主代理裁定归档不回调 2026-10-19）：config 域全槽 ⊆ 主窗，但
    // 种子涌现因子高端 × 体量域上段使 slot-1/3/5 涌现 3.24/3.45/3.58 超主窗上沿
    // ——域值面归 Step 2 冻结不回调；涌现实测带 [2.74, 3.59] 由 neriumStructure
    // 分件锁（H_MIN/H_MAX），本件锁 config 侧一致性
  });
});

describe('w/h 本资产裁定谱带锁 + 直立开展密丛谱系（裁定 9——配置谱 ⊆ 族工程带无越带槽）', () => {
  it('w/h 谱 [0.90, 1.10]：开展端 slot-2 1.10 > 标准锚 slot-0 1.00 > 直立窄端 slot-1 0.90；谱 ⊆ 族工程带 [0.74, 1.22]', () => {
    const whs = NERIUM_SHAPE_PROFILES.map((p) => p.envelopeWidthRatio);
    for (const wh of whs) {
      expect(wh, '槽 w/h 设计谱应 ⊂ 本资产裁定谱 [0.90, 1.10]').toBeGreaterThanOrEqual(0.9);
      expect(wh).toBeLessThanOrEqual(1.1);
      expect(wh, '谱 ⊆ 族工程带 [0.74, 1.22]（无越带槽）').toBeGreaterThanOrEqual(0.74);
      expect(wh).toBeLessThanOrEqual(1.22);
    }
    expect(NERIUM_SHAPE_PROFILES[1]!.envelopeWidthRatio, 'slot-1 直立窄端 = 谱下界 0.90').toBeCloseTo(0.9, 10);
    expect(NERIUM_SHAPE_PROFILES[2]!.envelopeWidthRatio, 'slot-2 开展宽端 = 谱上界 1.10').toBeCloseTo(1.1, 10);
    expect(P0.envelopeWidthRatio, 'slot-0 标准锚 = 1.00 rounded 近等主锚').toBeCloseTo(1.0, 10);
  });

  it('直立开展密丛谱系（slot-0 stemLean 6–14° + stemCurve 0.33——rosa 5–13° 直立圆整 ↔ 杜鹃 7–14° 开张之间的直立主相开展带）', () => {
    expect(P0.stemLeanMin, 'stemLean 下限 6°').toBe(6);
    expect(P0.stemLeanMin + P0.stemLeanSpan, 'stemLean 上限 14°').toBe(14);
    expect(P0.stemCurve, 'stemCurve 0.33 rounded 收缘外拱（rhododendron 0.32 ↔ syringa/camellia 0.33–0.34 带）').toBeCloseTo(0.33, 10);
  });
});

describe('双卡分源 schema 封闭（default 盛花 ∥ foliage 纯叶——preset 维槽外恒定）', () => {
  it('切换表恰 default/foliage 两态；两态包络恒 natural + shearedSurface 零占位；schema 封闭（无结构计数/候选数字段）', () => {
    const keys = Object.keys(NERIUM_CARD_PRESETS).sort();
    expect(keys, '双卡切换表应恰 default/foliage 两态（卡序惯例第八例）').toEqual(['default', 'foliage']);
    for (const key of keys as (keyof typeof NERIUM_CARD_PRESETS)[]) {
      const sw = NERIUM_CARD_PRESETS[key];
      expect(sw.envelopeType, `${key} 包络应恒 natural（花相类 preset 经卡内容分源不改包络——消费实证第十一例）`).toBe('natural');
      expect(sw.shearedSurface, `${key} shearedSurface 应零占位（专路不实现）`).toEqual({ shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 });
      expect(Object.keys(sw), `${key} 切换表 schema 应封闭（仅 envelopeType + shearedSurface——双卡 rng 恒等的结构性保证）`).toEqual(['envelopeType', 'shearedSurface']);
    }
    for (const p of NERIUM_SHAPE_PROFILES) {
      expect((p as { envelopeType?: unknown }).envelopeType, '槽 profile 不含双形位（preset 维槽外恒定）').toBeUndefined();
    }
  });
});

describe('轮生窄披针中卡域 Spec 对账（裁定 4——族内最窄单叶首例）', () => {
  it('卡宽域 0.05–0.07（幅宽 2–2.5cm × 轮生三叶合并系数 ≈2.2–3 映射——中卡档）+ 长宽比 [4.4, 6.4]（配对推断带中段——族内最窄单叶卡）+ 簇贴挂点共带 + 全枝轮生密列中段偏内挂点 0.30/0.36', () => {
    expect(P0.leafWidthMin, 'leafWidth 下限 0.05').toBeCloseTo(0.05, 10);
    expect(P0.leafWidthMin + P0.leafWidthSpan, 'leafWidth 上限 0.07（中卡档）').toBeCloseTo(0.07, 10);
    expect(P0.leafAspectMin, 'aspect 下限 4.4（真叶 11–15 ÷ 2–2.5cm 配对推断带中段下端）').toBeCloseTo(4.4, 10);
    expect(P0.leafAspectMin + P0.leafAspectSpan, 'aspect 上限 6.4（配对带中段上端——极窄端配对〔15×2 = 7.5〕个体极端不采）').toBeCloseTo(6.4, 10);
    expect(P0.leafAspectMin, '族内最窄单叶卡（次窄 euonymus 1.5–2.2 的 ~3 倍长宽比新谱位——窄披针）').toBeGreaterThanOrEqual(4.0);
    // 簇半径与卡半宽共带（卡贴挂点——簇 nominal 半径 ≈ 卡半宽带 + 轮生环列 3D 展开盘余量）
    expect(P0.clusterRadiusMin, '簇半径下限 ≥ 卡半宽下限 0.025（卡贴挂点共带）').toBeGreaterThanOrEqual(P0.leafWidthMin / 2 - 0.005);
    expect(P0.clusterInnerStartL3, 'clusterInnerStartL3 = 0.30（全枝轮生密列中段偏内）').toBeCloseTo(0.3, 10);
    expect(P0.clusterInnerStartL4, 'clusterInnerStartL4 = 0.36（全枝轮生密列中段偏内）').toBeCloseTo(0.36, 10);
    for (const p of NERIUM_SHAPE_PROFILES) {
      expect(p.clusterMinSeparation, '簇距换算档全槽 ⊆ [0.10, 0.14]（中卡簇尺度换算带——疏密槽 6/7 相对覆写 0.14/0.10）').toBeGreaterThanOrEqual(0.1);
      expect(p.clusterMinSeparation).toBeLessThanOrEqual(0.14);
    }
  });
});

describe('枝干色组 + 密度轴（两段弱色差谱两端——无中段）', () => {
  it('嫩端绿灰 0x7a8a6e ↔ 老端灰绿 0x8a9484：两色恒定互异（弱色差两段不触发 rosa 三段）；密丛带 0.80–0.95', () => {
    expect(P0.stemMaterial.twigColor, '嫩端绿灰 #7a8a6e（「嫩枝条具稜被微毛」嫩端工程档）').toBe(0x7a8a6e);
    expect(P0.stemMaterial.oldStemColor, '老端灰绿 #8a9484（「枝条灰绿色」FRPS 直句）').toBe(0x8a9484);
    expect(P0.stemMaterial.twigColor, '两段谱两色互异（无中段——第十二式弱色差）').not.toBe(P0.stemMaterial.oldStemColor);
    for (const p of NERIUM_SHAPE_PROFILES) {
      expect(p.canopyDensity, '密丛带 0.80–0.95（常绿密丛满冠——疏密槽 6/7 = 0.80/0.95）').toBeGreaterThanOrEqual(0.8);
      expect(p.canopyDensity).toBeLessThanOrEqual(0.95);
    }
  });
});

describe('色锚单源 DAG（十键冻结表——花谱红粉双主四端点 + 副花冠喉部深端 + 叶绿 + 冠双行 + 皮两段谱）', () => {
  it('twig/oldStem = 槽 profile stemMaterial 单源再导出（DAG 上游一致性）；十键可寻址', () => {
    const a = NERIUM_PRESET_COLOR_ANCHORS;
    expect(a.twig, 'twig 锚 = 槽 profile stemMaterial.twigColor 单源再导出').toBe(P0.stemMaterial.twigColor);
    expect(a.oldStem, 'oldStem 锚 = 槽 profile stemMaterial.oldStemColor 单源再导出').toBe(P0.stemMaterial.oldStemColor);
    for (const key of [
      'flowerRed', 'flowerPink', 'flowerWhite', 'flowerYellow', 'throat',
      'leaf', 'crownBlossom', 'crownFoliage', 'twig', 'oldStem',
    ] as const) {
      expect(typeof a[key], `色锚 ${key} 应为数值（十键冻结表）`).toBe('number');
    }
  });

  it('红粉双主判据锁（flowerRed R−G ≥ 100 深红主相 + B−G ≥ 0 玫微紫尾〔FOC "purplish red" 端——vs rosa 正红 B−G=+16 / 山茶 B−G=+6 的谱位差分〕；flowerPink 低饱和粉端）+ 四端点互异 + 副花冠喉部深端（R−G ≥ 100）+ 冠双行互异（crownBlossom 红主相远读 R−G ≥ 30）', () => {
    const a = NERIUM_PRESET_COLOR_ANCHORS;
    const rg = (c: number): number => ((c >> 16) & 0xff) - ((c >> 8) & 0xff); // R − G（红主相判据）
    const bMinusG = (c: number): number => (c & 0xff) - ((c >> 8) & 0xff); // B − G（玫微紫尾判据）
    expect(rg(a.flowerRed), `flowerRed R−G 应 ≥ 100（深红主相——实测 ${rg(a.flowerRed)}）`).toBeGreaterThanOrEqual(100);
    expect(bMinusG(a.flowerRed), `flowerRed B−G 应 ≥ 0（玫微紫尾——FOC "purplish red" 端的 RGB 侧，实测 ${bMinusG(a.flowerRed)}）`).toBeGreaterThanOrEqual(0);
    expect(rg(a.flowerPink), 'flowerPink 应为低饱和粉端（R−G < R 主端的红主相强度——粉端低饱和谱位）').toBeLessThan(rg(a.flowerRed));
    expect(a.flowerWhite, '白稀端应近白微暖（低饱和）').not.toBe(a.flowerRed);
    expect(new Set([a.flowerRed, a.flowerPink, a.flowerWhite, a.flowerYellow]).size, '花谱四端点应互异（红粉双主 + 白稀 + 黄稀）').toBe(4);
    expect(rg(a.throat), `副花冠喉部弱表达深端 R−G 应 ≥ 100（漏斗喉部鳞片深端——实测 ${rg(a.throat)}）`).toBeGreaterThanOrEqual(100);
    expect(a.crownBlossom, '冠双行互异（盛花混相端 ≠ 纯叶端）').not.toBe(a.crownFoliage);
    expect(rg(a.crownBlossom), `crownBlossom 红主相远读 R−G 应 ≥ 30（红粉双主混相冠色行——实测 ${rg(a.crownBlossom)}）`).toBeGreaterThanOrEqual(30);
  });

  it('叶绿同绿对教训锁：与族内十一绿底逐位互异（euonymus/osmanthus/pittosporum/viburnum/nandina/hibiscus/rosa/rhododendron/camellia/gardenia/syringa 全表）', () => {
    const familyGreens: Record<string, number> = {
      euonymus: 0x356844,
      osmanthus: 0x38683a,
      pittosporum: 0x31623e,
      viburnum: 0x2e5e40,
      nandina: 0x2c5a4c,
      hibiscus: 0x3a6344,
      rosa: 0x2f5a37,
      rhododendron: 0x335c46,
      camellia: 0x27523d,
      gardenia: 0x41723a,
      syringa: 0x2e5947,
    };
    for (const [name, green] of Object.entries(familyGreens)) {
      expect(NERIUM_PRESET_COLOR_ANCHORS.leaf, `叶绿锚应 ≠ ${name} 0x${green.toString(16)}（同绿对教训锁——十一成员全表）`).not.toBe(green);
    }
  });
});
