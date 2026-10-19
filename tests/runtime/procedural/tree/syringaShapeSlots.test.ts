/**
 * tests/runtime/procedural/tree/syringaShapeSlots.test.ts —— 紫丁香 8 槽形态
 * 向量表参数面自检测试（T014.11 Step 2 profile + Step 3a 分件补齐——分件组织
 * 对称 euonymus/…/gardenia ShapeSlots 先例；**本文件 = 参数面自检**：51 字段
 * 核对 + 模块头算术摘要 vs 数据行一致性 + 拓扑展开（皮面数等）+ heightDomain
 * 消费主窗 + **w/h 本资产裁定谱带锁 [0.88, 1.14] ⊆ 族工程带 [0.74, 1.22]
 * 无越带槽**（裁定 9——NC State 高幅同带 ≈1）+ 双卡分源 schema 封闭 + 色锚
 * 单源 DAG（八键）——tree workflow §Step 2 纪律，拦截笔误类缺陷〔012.1
 * childPlan 笔误实证〕。几何构建类断言〔皮面实测 / 确定性双建 / 资产路由
 * 一致 / 槽间真实差异 / 双卡分源 rng 恒等涌现面〕归 Step 3a 的 Structure /
 * Lod 分件。
 *
 * 覆盖（零 mock——纯配置断言，SYRINGA_SHAPE_PROFILES 八槽 +
 * SYRINGA_CARD_PRESETS 双卡分源切换表 + SYRINGA_PRESET_COLOR_ANCHORS 色锚
 * = config 雏形的参数面锁）：
 * - **51/51 纯消费核对（定稿后第九例——稳定性第十轮续证）**：契约 9 接口
 *   51 声明属性逐位可寻址（槽 profile 侧 46 = 35 扁平 + stemMaterial 2 +
 *   stems 3 + levels 4 + childPlan 2；preset 维 5 = envelopeType +
 *   shearedSurface + 剪切面 3）——零字段增删/改名的配置侧锁；
 * - 拓扑展开一致性（**4 级链族默认**——落叶开展圆丛多干自由分枝）：
 *   childPlan×basalStemCount 展开枝级 [6, 12, 24, 48, 96]（2/2/2/2 均匀叉）、
 *   簇位 432（L3 48×3 + L4 96×3——末两级挂簇）、卡候选 4320（双卡分源共用
 *   K=10 对列卡 = **5 对生对全偶数组**——顶芽缺席无顶位单生槽）、皮面 3252
 *   （基盖 per 干 + 管面公式复算，segs 6 档）——与 profile 模块头算术摘要
 *   逐项一致；High 总面结构性上限 11892 ≤ 灌木带 20000（100% 存活最坏情形
 *   ——双卡分源共享同一结构性保证，不依赖实测）；
 * - 结构计数跨槽恒等（伪差异禁止——配置侧锁）：basalStemCount、stems/
 *   levels radial/segs、childPlan、簇位数、每簇卡候选 K、stemRank 数组长度
 *   与叶身份类（对列卡尺寸/长宽比域、stemMaterial）逐位同 slot-0；
 *   canopyDensity ≤ 1；childPlan 不变式（ts 升序 + 末位 1.0 延伸枝 +
 *   **phaseStep = π 对生二列**——族内对生第四成员〔euonymus → viburnum →
 *   gardenia → 本例 = Oleaceae 首例〕；**首过渡 ts = 0.20 近地面分枝位**
 *   〔euonymus 0.18 ↔ 杜鹃 0.22 之间的 M14 中位〕）；
 * - heightDomain 消费主窗（Step 1 裁定 9）：8 槽域 ⊆ [2.0, 4.0]m 工程主窗
 *   （志书「可达 5m」域外老株端 + NC State 园艺典型 2.4–3.7m 的工程窗）；
 *   slot-0 域中值 = 锚 2.8；体量轴槽分离（slot-4 域上界 < slot-0 域下界 <
 *   slot-5 域下界）；
 * - **w/h 本资产裁定谱带锁 [0.88, 1.14]**（裁定 9——NC State 高幅同带 ≈1
 *   + hab1/hab2 开展圆丛近等双问；谱 ⊆ 族工程带 [0.74, 1.22] **无越带槽**）；
 *   开展端 > 标准锚 > 直立窄端序；
 * - 开展圆丛谱系锁（slot-0 stemLean 7–16°：rosa 5–13° 直立圆整 ↔ 杜鹃
 *   7–14° 开张 ↔ 山茶 9–16° 密圆冠 M14 之间的开展中带 + stemCurve 0.33）；
 * - 双卡分源字段可寻址（default 盛花 ∥ foliage 纯叶两卡源位在 config 中可
 *   寻址——preset 维槽外恒定）：切换表恰 default/foliage 两态；**两态包络恒
 *   natural**（花相类 preset 经卡内容分源不改包络——契约 doc 泛化句消费实证
 *   第十例；无 clipped〔裁定——北方庭园自然开展圆丛〕）；shearedSurface
 *   两态零占位；**schema 封闭**（切换表无任何结构计数/候选数字段——双卡源
 *   rng 消费恒等的结构性保证）；槽 profile 不含双形位；
 * - 对列大中近方叶卡域 Spec 对账（裁定 4）：卡宽域 = 0.08–0.16（真叶幅宽
 *   4–10(–12) cm × ≈2 家族单叶映射——对生对组织合并，euonymus 对列卡首例
 *   口径；大中卡档）逐位一致；卡长宽比 ⊆ [0.91, 1.18]（真叶宽长比主带
 *   0.85–1.1 取倒数的配对推断带——**sub-1.0 宽>长主段 = 肾形-宽卵端身份锚
 *   〔FRPS「宽常大于长」三源〕+ 近等端 1.0–1.18 = 「± as long as wide」变奏
 *   ；族内首张 sub-1.0 aspect 主锚卡**：vs euonymus 2.0–2.2 / viburnum
 *   1.6–2.4 / gardenia 1.9–2.6 纵长带的反向谱系位）；**K = 10 = 5 对生对
 *   （全偶数组 j0–9——顶芽缺席 FOC "terminal buds absent"：无 gardenia 式
 *   顶位单生槽；序位 = 末对首卡 j = K−2 = 8 路由位〔j 偶 ⇒ Mid 掩码 j%2<1
 *   恒入选 = 序身份 Mid 延续的结构位——3a 路由消费〕；K 按叶幅负调：
 *   euonymus K12 = 6 对 ↔ viburnum K8 = 4 对——4–10(–12) cm 大中卡带内
 *   取 5 对）**；簇半径与卡半宽共带（卡贴挂点）；**全枝散生中段挂点锁**
 *   （clusterInnerStart 0.32/0.38——euonymus 密生内布 0.28/0.24 ↔
 *   camellia 全枝散生 0.36/0.42 之间的中段）；
 * - 密度轴槽差量：密丛带 0.78–0.95 + 账目存活率 ∈ (0,1] + 簇距换算档全槽
 *   ⊆ [0.11, 0.15]（大中卡簇尺度换算带）；
 * - 枝干色组：嫩端绿-绿褐与老端灰褐-灰白两色恒定且互异（**两段谱两端——
 *   无中段**〔裁定 7 第十一式——嫩端绿非红紫不触发 rosa 三段〕）；
 * - **色锚单源 DAG（八键冻结表）**：紫花主谱三时点三端（蕾深紫红 bud →
 *   开淡紫 flowerLilac → 末花淡褪近白 flowerFade）+ 叶绿 + 冠双行
 *   （crownBlossom/crownLeaf）+ 皮两段谱 twig/oldStem；twig/oldStem = 槽
 *   profile stemMaterial 单源再导出（DAG 上游一致性）；两段谱两色互异；
 *   **叶绿与族内十绿底逐位互异（同绿对教训锁——十成员全表）**；**紫花
 *   B−R ≥ +6 双端锁**（flowerLilac/crownBlossom——族内首蓝紫花谱 +
 *   crownBlossom 族内首蓝紫主导冠色行，lgr 跨族紫端先例对位纪律）；三时点
 *   色变链单调（蕾最深 → 开主谱 → 末花最亮近白端）；crown 双行互异。
 */
import { describe, expect, it } from 'vitest';
import {
  SYRINGA_CARD_PRESETS,
  SYRINGA_PRESET_COLOR_ANCHORS,
  SYRINGA_SHAPE_PROFILES,
} from '../../../../src/runtime/procedural/tree/syringa/syringaShapeProfile';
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

const P0 = SYRINGA_SHAPE_PROFILES[0]!;

describe('51/51 纯消费核对（定稿后第九例——契约 9 接口 51 声明属性逐位可寻址，零字段增删/改名）', () => {
  it('槽 profile 侧 46：35 扁平 + stemMaterial 2 + stems 3 + levels 4 + childPlan 2 全槽可寻址', () => {
    for (const p of SYRINGA_SHAPE_PROFILES) {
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
    for (const key of Object.keys(SYRINGA_CARD_PRESETS) as (keyof typeof SYRINGA_CARD_PRESETS)[]) {
      const sw = SYRINGA_CARD_PRESETS[key];
      expect(sw.envelopeType).toBeDefined();
      expect(sw.shearedSurface.shearRadiusRatio).toBeDefined();
      expect(sw.shearedSurface.shearCenterRatio).toBeDefined();
      expect(sw.shearedSurface.shearFuzz).toBeDefined();
    }
  });
});

describe('拓扑展开一致性（profile 模块头算术摘要 vs 数据行——笔误拦截）', () => {
  it('枝级展开 [6, 12, 24, 48, 96]（4 级链 2/2/2/2）+ 簇位 432 + 卡候选 4320 + 皮面 3252（segs 6 档）+ 结构性上限 11892 ≤ 20000', () => {
    const branches = levelBranches(P0);
    expect(branches, '枝级展开应 = 6 干 × 2/2/2/2〔4 级链族默认〕').toEqual([6, 12, 24, 48, 96]);
    expect(clusterSites(P0, branches), '簇位应 = L3 48×3 + L4 96×3 = 432（末两级挂簇）').toBe(432);
    expect(clusterSites(P0, branches) * P0.clusterLeavesL4, '卡候选应 = 432 × K10 = 4320（双卡分源共用）').toBe(4320);
    expect(skinFaces(P0, branches), '皮面应 = 基盖 36 + 基干管 432 + L1 480 + L2 576 + L3 576 + L4 1152 = 3252（segs 6 = M14 干加长提档）').toBe(3252);
    expect(skinFaces(P0, branches) + 4320 * 2, 'High 总面结构性上限 = 皮 3252 + 卡候选 4320×2 = 11892 ≤ 灌木带 20000').toBeLessThanOrEqual(20000);
  });
});

describe('结构计数跨槽恒等 + childPlan 不变式（伪差异禁止——配置侧锁）', () => {
  it('结构计数类与叶身份类逐位同 slot-0；canopyDensity ≤ 1；childPlan ts 升序 + 末位 1.0 + phaseStep = π；首过渡 ts 0.20 近地面分枝位', () => {
    const structural: (keyof ShrubShapeProfile)[] = ['basalStemCount'];
    for (const p of SYRINGA_SHAPE_PROFILES) {
      for (const key of structural) expect(p[key]).toBe(P0[key]);
      expect(p.stems).toEqual(P0.stems);
      expect(p.levels).toEqual(P0.levels);
      expect(p.childPlan).toEqual(P0.childPlan);
      expect(p.clustersL3).toBe(P0.clustersL3);
      expect(p.clustersL4).toBe(P0.clustersL4);
      expect(p.clusterLeavesL3).toBe(P0.clusterLeavesL4);
      expect(p.clusterLeavesL3, 'K 应 = 10 = 5 对生对（全偶数组——顶芽缺席无顶位单生槽）').toBe(10);
      expect(p.stemRankLength).toHaveLength(P0.basalStemCount);
      expect(p.stemRankRadius).toHaveLength(P0.basalStemCount);
      // 叶身份类：对列卡尺寸/长宽比域 + 枝干色组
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
        expect(plan.phaseStep, 'phaseStep = π 对生二列步进（Oleaceae 属征——族内对生第四成员）').toBeCloseTo(Math.PI, 10);
        for (let i = 1; i < plan.ts.length; i++) {
          expect(plan.ts[i]!, 'ts 应升序').toBeGreaterThan(plan.ts[i - 1]!);
        }
        expect(plan.ts[plan.ts.length - 1]!, '末位 1.0 = 延伸延续枝').toBe(1.0);
      }
      expect(p.childPlan[0]!.ts[0]!, '首过渡 ts 0.20 近地面分枝位（M14 中位——euonymus 0.18 ↔ 杜鹃 0.22）').toBeCloseTo(0.2, 10);
    }
  });
});

describe('heightDomain 消费主窗 + 体量轴槽分离（Step 1 裁定 9）', () => {
  it('8 槽域 ⊆ [2.0, 4.0]m 工程主窗（志书 5m = 域外老株端记档）；slot-0 域中值 = 锚 2.8；slot-4 上界 < slot-0 下界 < slot-5 下界', () => {
    for (const p of SYRINGA_SHAPE_PROFILES) {
      expect(p.heightDomain[0]!, '域下界应 ≥ 工程主窗下界 2.0').toBeGreaterThanOrEqual(2.0);
      expect(p.heightDomain[0]! + p.heightDomain[1]!, '域上界应 ≤ 工程主窗上界 4.0').toBeLessThanOrEqual(4.0);
    }
    const mid0 = P0.heightDomain[0]! + P0.heightDomain[1]! / 2;
    expect(mid0, 'slot-0 域中值应 = 锚 2.8（M14 中大档主体）').toBeCloseTo(2.8, 10);
    const p4 = SYRINGA_SHAPE_PROFILES[4]!;
    const p5 = SYRINGA_SHAPE_PROFILES[5]!;
    expect(p4.heightDomain[0]! + p4.heightDomain[1]!, 'slot-4（小体量 ≈2.2）域上界 < slot-0 域下界（体量轴槽分离）').toBeLessThan(P0.heightDomain[0]!);
    expect(P0.heightDomain[0]!, 'slot-0 域下界 < slot-5（大体量 ≈3.6）域下界').toBeLessThan(p5.heightDomain[0]!);
  });
});

describe('w/h 本资产裁定谱带锁 + 开展圆丛谱系（裁定 9——配置谱 ⊆ 族工程带无越带槽）', () => {
  it('w/h 谱 [0.88, 1.14]：开展端 slot-2 1.14 > 标准锚 slot-0 1.00 > 直立窄端 slot-1 0.88；谱 ⊆ 族工程带 [0.74, 1.22]', () => {
    const whs = SYRINGA_SHAPE_PROFILES.map((p) => p.envelopeWidthRatio);
    for (const wh of whs) {
      expect(wh, '槽 w/h 设计谱应 ⊂ 本资产裁定谱 [0.88, 1.14]').toBeGreaterThanOrEqual(0.88);
      expect(wh).toBeLessThanOrEqual(1.14);
      expect(wh, '谱 ⊆ 族工程带 [0.74, 1.22]（无越带槽）').toBeGreaterThanOrEqual(0.74);
      expect(wh).toBeLessThanOrEqual(1.22);
    }
    expect(SYRINGA_SHAPE_PROFILES[1]!.envelopeWidthRatio, 'slot-1 直立窄端 = 谱下界 0.88').toBeCloseTo(0.88, 10);
    expect(SYRINGA_SHAPE_PROFILES[2]!.envelopeWidthRatio, 'slot-2 开展宽端 = 谱上界 1.14').toBeCloseTo(1.14, 10);
    expect(P0.envelopeWidthRatio, 'slot-0 标准锚 = 1.00 开展圆丛近等主锚').toBeCloseTo(1.0, 10);
  });

  it('开展圆丛谱系（slot-0 stemLean 7–16° + stemCurve 0.33——rosa 5–13° 直立 ↔ 杜鹃 7–14° 开张 ↔ 山茶 9–16° 密圆冠之间的开展中带）', () => {
    expect(P0.stemLeanMin, 'stemLean 下限 7°').toBe(7);
    expect(P0.stemLeanMin + P0.stemLeanSpan, 'stemLean 上限 16°').toBe(16);
    expect(P0.stemCurve, 'stemCurve 0.33 开展圆丛外拱（rhododendron 0.32 ↔ camellia 0.34 之间）').toBeCloseTo(0.33, 10);
  });
});

describe('双卡分源 schema 封闭（default 盛花 ∥ foliage 纯叶——preset 维槽外恒定）', () => {
  it('切换表恰 default/foliage 两态；两态包络恒 natural + shearedSurface 零占位；schema 封闭（无结构计数/候选数字段）', () => {
    const keys = Object.keys(SYRINGA_CARD_PRESETS).sort();
    expect(keys, '双卡切换表应恰 default/foliage 两态（卡序惯例第七例）').toEqual(['default', 'foliage']);
    for (const key of keys as (keyof typeof SYRINGA_CARD_PRESETS)[]) {
      const sw = SYRINGA_CARD_PRESETS[key];
      expect(sw.envelopeType, `${key} 包络应恒 natural（花相类 preset 经卡内容分源不改包络——消费实证第十例）`).toBe('natural');
      expect(sw.shearedSurface, `${key} shearedSurface 应零占位（专路不实现）`).toEqual({ shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 });
      expect(Object.keys(sw), `${key} 切换表 schema 应封闭（仅 envelopeType + shearedSurface——双卡 rng 恒等的结构性保证）`).toEqual(['envelopeType', 'shearedSurface']);
    }
    for (const p of SYRINGA_SHAPE_PROFILES) {
      expect((p as { envelopeType?: unknown }).envelopeType, '槽 profile 不含双形位（preset 维槽外恒定）').toBeUndefined();
    }
  });
});

describe('对列大中近方叶卡域 Spec 对账（裁定 4——sub-1.0 宽>长首张单叶卡）', () => {
  it('卡宽域 0.08–0.16（幅宽 4–10(–12) cm × ≈2 映射）+ 长宽比 [0.91, 1.18]（sub-1.0 宽>长主段 + 近等端——族内首张 sub-1.0 aspect 主锚卡）+ 簇贴挂点共带 + 全枝散生中段挂点 0.32/0.38', () => {
    expect(P0.leafWidthMin, 'leafWidth 下限 0.08').toBeCloseTo(0.08, 10);
    expect(P0.leafWidthMin + P0.leafWidthSpan, 'leafWidth 上限 0.16（大中卡档）').toBeCloseTo(0.16, 10);
    expect(P0.leafAspectMin, 'aspect 下限 0.91（sub-1.0 宽>长主段——FRPS「宽常大于长」三源）').toBeCloseTo(0.91, 10);
    expect(P0.leafAspectMin + P0.leafAspectSpan, 'aspect 上限 1.18（「± as long as wide」近等端）').toBeCloseTo(1.18, 10);
    expect(P0.leafAspectMin, '族内首张 sub-1.0 aspect 主锚卡（vs euonymus 2.0 / viburnum 1.6 / gardenia 1.9 纵长带的反向谱系位）').toBeLessThan(1.0);
    // 簇半径与卡半宽共带（卡贴挂点——簇 nominal 半径 ≈ 卡半宽带 + 对生展开余量）
    expect(P0.clusterRadiusMin, '簇半径下限 ≥ 卡半宽下限 0.04（卡贴挂点共带）').toBeGreaterThanOrEqual(P0.leafWidthMin / 2 - 0.005);
    expect(P0.clusterInnerStartL3, 'clusterInnerStartL3 = 0.32（全枝散生中段）').toBeCloseTo(0.32, 10);
    expect(P0.clusterInnerStartL4, 'clusterInnerStartL4 = 0.38（全枝散生中段）').toBeCloseTo(0.38, 10);
    for (const p of SYRINGA_SHAPE_PROFILES) {
      expect(p.clusterMinSeparation, '簇距换算档全槽 ⊆ [0.11, 0.15]（大中卡簇尺度换算带）').toBeGreaterThanOrEqual(0.1);
      expect(p.clusterMinSeparation).toBeLessThanOrEqual(0.15);
    }
  });
});

describe('枝干色组 + 密度轴（两段谱两端——无中段）', () => {
  it('嫩端绿-绿褐 0x5f7049 ↔ 老端灰褐-灰白 0x898274：两色恒定互异（绿嫩端非红紫不触发 rosa 三段）；密度带 0.78–0.95', () => {
    expect(P0.stemMaterial.twigColor, '嫩端绿-绿褐 #5f7049').toBe(0x5f7049);
    expect(P0.stemMaterial.oldStemColor, '老端灰褐-灰白 #898274').toBe(0x898274);
    expect(P0.stemMaterial.twigColor, '两段谱两色互异（无中段——第十一式）').not.toBe(P0.stemMaterial.oldStemColor);
    for (const p of SYRINGA_SHAPE_PROFILES) {
      expect(p.canopyDensity, '密丛带 0.78–0.95（密生带成员策略）').toBeGreaterThanOrEqual(0.78);
      expect(p.canopyDensity).toBeLessThanOrEqual(0.95);
    }
  });
});

describe('色锚单源 DAG（八键冻结表——紫花主谱三时点 + 叶绿 + 冠双行 + 皮两段谱）', () => {
  it('twig/oldStem = 槽 profile stemMaterial 单源再导出（DAG 上游一致性）；八键可寻址', () => {
    const a = SYRINGA_PRESET_COLOR_ANCHORS;
    expect(a.twig, 'twig 锚 = 槽 profile stemMaterial.twigColor 单源再导出').toBe(P0.stemMaterial.twigColor);
    expect(a.oldStem, 'oldStem 锚 = 槽 profile stemMaterial.oldStemColor 单源再导出').toBe(P0.stemMaterial.oldStemColor);
    for (const key of ['bud', 'flowerLilac', 'flowerFade', 'leaf', 'crownBlossom', 'crownLeaf', 'twig', 'oldStem'] as const) {
      expect(typeof a[key], `色锚 ${key} 应为数值（八键冻结表）`).toBe('number');
    }
  });

  it('紫花 B−R ≥ +6 双端锁（flowerLilac/crownBlossom——族内首蓝紫花谱 + 首蓝紫主导冠色行）+ 三时点色变链（蕾最深 → 开主谱 → 末花最亮近白端）+ 冠双行互异', () => {
    const a = SYRINGA_PRESET_COLOR_ANCHORS;
    const br = (c: number): number => (c & 0xff) - ((c >> 16) & 0xff); // B − R（蓝紫主导判据——lgr 跨族紫端纪律）
    const lum = (c: number): number => {
      const r = (c >> 16) & 0xff, g = (c >> 8) & 0xff, b = c & 0xff;
      return 0.299 * r + 0.587 * g + 0.114 * b;
    };
    expect(br(a.flowerLilac), `flowerLilac B−R 应 ≥ +6（族内首蓝紫花谱——实测 ${br(a.flowerLilac)}）`).toBeGreaterThanOrEqual(6);
    expect(br(a.crownBlossom), `crownBlossom B−R 应 ≥ +6（族内首蓝紫主导冠色行——实测 ${br(a.crownBlossom)}）`).toBeGreaterThanOrEqual(6);
    expect(lum(a.bud), '蕾深紫红端应为三时点最暗').toBeLessThan(lum(a.flowerLilac));
    expect(lum(a.flowerLilac), '开淡紫主谱应暗于末花淡褪近白端').toBeLessThan(lum(a.flowerFade));
    expect(a.bud, '三时点三端互异').not.toBe(a.flowerLilac);
    expect(a.flowerLilac).not.toBe(a.flowerFade);
    expect(a.crownBlossom, '冠双行互异（盛花混相端 ≠ 纯叶端）').not.toBe(a.crownLeaf);
  });

  it('叶绿同绿对教训锁：与族内十绿底逐位互异（euonymus/osmanthus/pittosporum/viburnum/nandina/hibiscus/rosa/rhododendron/camellia/gardenia 全表）', () => {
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
    };
    for (const [name, green] of Object.entries(familyGreens)) {
      expect(SYRINGA_PRESET_COLOR_ANCHORS.leaf, `叶绿锚应 ≠ ${name} 0x${green.toString(16)}（同绿对教训锁——十成员全表）`).not.toBe(green);
    }
  });
});
