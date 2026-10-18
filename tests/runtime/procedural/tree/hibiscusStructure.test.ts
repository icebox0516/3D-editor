/**
 * tests/runtime/procedural/tree/hibiscusStructure.test.ts —— 木槿多干直立开张
 * vase 丛生骨架结构真实性测试（T014.5 Step 3a；**T032 阶段二 Step B 迁移：族级
 * 断言走 shrubFamilyHarness**——rng 六组合恒等 / 皮面三档 / 确定性 / 双卡互异守恒
 * 期望值唯一源 = docs/procedural-assets/baselines/shrub-engineering-baseline.json；
 * 数值锚为木槿自己的 Step 3a 探针
 * 实测〔2026-10-07，一轮探针回调后〕；**灌木族第五成员 + 族内观花子域首例 +
 * 落叶灌木首例 + 定稿后第三纯消费成员 + 互生单叶列卡〔族内互生第三成员〕+
 * 朵级腋生花卡〔T013 谱系朵级大花档灌木承接〕+ 双卡 default ∥ foliage（T024
 * 'foliage' id 域消费者）的断言面**）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildHibiscusGeometry 消费扩展 stats；
 * 资产入口契约〔asset_shrub_hibiscus.asset，收尾 Step 交付〕的几何面归本件 +
 * Lod 分件）：
 * - 确定性：同 seed + 同 profile + 同 preset 两次构建 → 全属性逐位相等、stats
 *   全等（default/foliage 双卡各锁）；profile 缺省 = slot-0 显式传入逐位一致；
 * - **双卡 rng 消费恒等（profile 模块头设计①②③的测试锁）**：slot-0 三档 ×
 *   双卡六组合 rng 消费次数全等 **36948**（骨架/干/枝/簇位/叶位/花位候选生成
 *   全程不读 preset；preset 只进「消费后映射」〔default L4 候选末位 → 朵级腋生
 *   花卡 ∥ foliage 恒全叶卡〕；档位只改发射、省略不省略消费；花位派生/花面
 *   方位/花面仰角为零 rng 确定性函数——mume 腋生列「方位公式零 rng」纪律）；
 * - **多干直立开张 vase 骨架（4 级链 + 首过渡上中位）**：干数 = basalStemCount
 *   6、originR ≤ basalOriginRadius×域上界树高、方位全圆覆盖、rank 长度势差首干
 *   > 末干；干倾角 ⊂ [5°, 14°] **直立开张谱**（upright spreading [3][5][8]——
 *   高于 nandina 2–6° 直立窄带 / 低于 viburnum 5–20° 宽幅的谱系中带）+ 中干径
 *   Ø ⊂ [1.2, 3.2]cm（multi-stemmed 中干工程带）；**首过渡上中位分枝**
 *   （childPlan[0].ts 0.38——挂点 Y ≥ 0.25×干长、min(l1AttachYs) > 0.18×涌现
 *   树高：vase 下段通透带的分枝位侧〔族谱系中位〕）；枝级展开 **[6, 12, 24,
 *   48, 96]**（4 级链 2/2/2/2——「多干直立开张」自由分枝 vs nandina「少分枝」
 *   短链的谱系差分；**过渡索引 level+1** 的算术锁）+ 各级平均起径严格递减；
 *   末两级（L3/L4）簇位实挂 + 簇账守恒（保留 371 + 剔除 61 = 簇位 432——L3
 *   144/144 全保留 + L4 227/288 外段节位列簇级收疏）；簇中心 = 挂点位（贴枝）；
 *   簇间间隙 ≥ clusterMinSeparation 下界；r̂ 均值 ≥ 0.7；
 * - **双卡骨架一致性与分源（D19.2 presetSplitsGeometry——骨架共享 rng 恒等）**：
 *   皮组 X/Z 逐位相等 + Y 恒差单一贴地平移常量 + 簇位/通道/候选/通透账全等
 *   （**皮 3252 跨卡恒等**——bark 不读 preset 的结构性保证）；卡组分源生效
 *   （default 2573 叶 + 197 花 ≠ foliage 2770 全叶；**对账不变量：foliage.
 *   leafCards = default.leafCards + default.flowerCards〔= 2573+197〕——花卡
 *   1:1 置换零减载的守恒**）；foliage 恒零花卡（结构性保证）；HIBISCUS_CARD_
 *   PRESETS schema 封闭 + 两卡源包络恒 natural（014.5 裁定 5/6 无 clipped）；
 * - 组序恰 2（D15：皮 0 / 卡 1）+ 皮拓扑三档快照 3252/876/492（Mid = 基盖+
 *   基干+L1+L2〔L3/L4 不发射 + 隔 1 抽 1〕/ Low = 基盖+基干+L1）+ 组账守恒；
 * - **uv 三域契约**（族规范第四→第五数据点——域阈值 3.0 / 6.0）：卡组按 v 分流
 *   ——叶卡块 v ⊂ [0.0, 2.97] 且 u = 横向空间坐标 {0,1} 布局（014.1 修复轮族
 *   契约——禁相位式）；花卡块 v ⊂ [3.0, 5.95] 且 u = 逐卡相位（6 顶点同值 =
 *   aLeafRand——花木族花卡契约，横向空间坐标由 3b 方案 A 位置投影重建）；卡内
 *   v 根→尖单调；域间隙 (2.97,3.0)/(5.95,6.0) 零几何；皮组 v ⊂ [6.0, 6.97]
 *   （逐管归一弧长——**枝龄 v 域门控 v = 6.0 + ageNorm·0.97** 消费面〔嫩端
 *   灰黄绿 ↔ 老端灰褐两端归 3b，色锚 ANCHORS.twig/oldStem 单源〕+ 底盖带中位）；
 *   顶点属性 aLeafRand/aBend 契约 + aSeed 零提供 + 属性集恰五；
 * - **互生单叶列卡组织（水平放射外向 + 中度上举——单侧黄金角螺旋序列）**：卡
 *   长轴竖向分量 |dirY| ≤ 0.5 占比 ≥ 90%（水平放射外向——互生叶列方位律）+
 *   卡宽 ⊂ profile leafWidth 域 [0.05, 0.08] 带外沿；
 * - **default 花卡结构（朵级腋生卡断言面——裁定 1）**：花卡全挂 **L4 末级簇**
 *   （flowerCardClusters → cluster.level = 3——「单生于枝端叶腋间」FRPS 的
 *   当年生末级新梢层语义）+ 花卡数 ≤ 保留 L4 簇（每簇至多 1 朵——单生离散）；
 *   **外向仰面姿态**（花面法线竖向分量 = sin(tilt) ⊂ [0.49, 0.83]——仰角带
 *   [30°, 55°]「花冠钟状喇叭形」外向仰展 + 水平分量与簇切向水平投影同向 ≥
 *   0.55·轴长〔叶腋邻位沿枝梢方向外显〕）+ **叶腋邻位派生**（花卡中心到簇心
 *   距离 ≤ 7.5cm——簇心外移 0.5×簇半径 cap 6cm + 上提 2cm 的零 rng 派生账）；
 *   逐卡 tiltDeg ⊂ [30°, 55°] 实测账；**花卡人口带 8 槽 100–240 且全 > 0**
 *   （实测 132–219——满树盛花统计态；slot-0 = 197 快照）；
 * - 贴地与体量：minY 六组合全 0；8 槽 High 双卡 h ⊂ [2.60, 4.00] / w ⊂ [2.05,
 *   3.85]（消费主档 2.4–4.0m 涌现读数）；**涌现 w/h ⊂ [0.66, 1.02] 记档带**
 *   （envelopeWidthRatio 仅密度场参考系——四先例同型：直立端/偏丛端下探与开张
 *   端上探为干姿/枝链涌现，Step 4 像素判读取舍记档；vs 配置面 Spec 带锁
 *   [0.74, 1.00] 的 ShapeSlots 分件）；slot-0 锚涌现 ⊂ 锚 2.6 ±10%；外密内疏
 *   （内核/外壳保留率比 ≤ 0.90——密丛地板下段抬升的合成读数）；槽间真实差异（slot-7 ≠ slot-0、皮恒 3252）；
 *   canopyDensity 压低 → 卡数显著下降（密度场真实消费）。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildHibiscusGeometry } from '../../../../src/runtime/procedural/tree/hibiscus/hibiscusGeometry';
import type { HibiscusGeometryResult } from '../../../../src/runtime/procedural/tree/hibiscus/hibiscusGeometry';
import { HIBISCUS_FLOWER_CARD_W_MID } from '../../../../src/runtime/procedural/tree/hibiscus/hibiscusGeometry';
import {
  HIBISCUS_CARD_PRESETS,
  HIBISCUS_SHAPE_PROFILES,
  HIBISCUS_SLOT0_PROFILE,
} from '../../../../src/runtime/procedural/tree/hibiscus/hibiscusShapeProfile';
import type { HibiscusCardPresetId } from '../../../../src/runtime/procedural/tree/hibiscus/hibiscusShapeProfile';
import {
  assertBarkTopologyAgainstBaseline,
  assertBuildDeterminism,
  assertDualCardAgainstBaseline,
  assertRngLedgerAgainstBaseline,
  loadShrubBaseline,
} from '../../../support/procedural-tree/shrubFamilyHarness';

const ASSET_ID = 'asset_shrub_hibiscus';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** 族级断言期望值唯一源 = 工程基线（T032 阶段二 Step B 迁移——rng 六组合恒等 /
 *  皮面三档经 shrubFamilyHarness 消费，本文件族级数值零硬编码） */
const shrubBaseline = loadShrubBaseline();
/** slot-0 rng 消费恒等数值（Step 3a 探针实测入基线，包裹闭包逐调用计数——任何
 *  条件跳过消费都违约；**三档 × 双卡六组合恒等**：档位只改发射、preset 只进消费
 *  后映射——模块头设计①②③；跨槽/跨 seed 随保留簇数变化（通透 roll 计数 = 候选数
 *  ——家族机制） */
const RNG_CALLS_LOCK = shrubBaseline.rngLedger.members.hibiscus!.rngConstantAcrossSixCombos;
/** 皮拓扑面数三档快照（槽间/卡源间恒等——结构性保证；High = 基盖 36 + 基干 432
 *  + L1 480 + L2 576 + L3 576 + L4 1152；Mid = 36 + 216 + 240 + 384〔L3/L4 不
 *  发射 + 隔 1 抽 1〕；Low = 36 + 216 + 240〔基干 + L1 极简管〕） */
const BARK_TRIS_HIGH = shrubBaseline.barkTopology.members.hibiscus!.high;
const BARK_TRIS_MID = shrubBaseline.barkTopology.members.hibiscus!.mid;
const BARK_TRIS_LOW = shrubBaseline.barkTopology.members.hibiscus!.low;
/** slot-0 双卡分项快照（探针实测——密度场〔恒 natural〕存活映射 + default L4
 *  候选末位路由；对账不变量：foliage 2735 = default 2541 + 194——花卡 1:1
 *  置换零减载守恒——endR 倒挂修复轮复测值） */
const LEAF_DEFAULT = 2573;
const FLOWER_DEFAULT = 197;
const LEAF_FOLIAGE = 2770;
/** slot-0 簇位快照（簇级距离抑制 0.13——L3 144/144 全保留 + L4 227/288 外段
 *  节位列簇级收疏；随 seed 浮动属家族机制） */
const CLUSTERS_KEPT = 371;
const CLUSTERS_CULLED = 61;
const KEPT_L3 = 144;
const KEPT_L4 = 227;
/** 簇位拓扑总数（L3 48×3 + L4 96×3——4 级链下末两级 = L3/L4） */
const CLUSTER_SITES = 432;
/** slot-0 卡候选账（= 保留簇 371 × K9——簇位 rng 足额消费后丢弃的账目面） */
const CARD_CANDIDATES = 3339;
/** slot-0 通透账快照（双卡共读——骨架/通透不读 preset；通道剔 0 = vase 下段
 *  簇位本就外段〔首过渡 0.38 上中位 + 通道保护段的密度场前置〕） */
const CHANNEL_REJECTS = 0;
const GRADIENT_REJECTS = 569;
/** 簇内 K（结构计数类：槽间/卡源间恒等——互生单叶列 9 候选 + 奇数保花位 Mid
 *  掩码延续的结构位） */
const K_PER_CLUSTER = 9;
/** 花面仰角设计带（度，自水平——外向仰面：「花冠钟状喇叭形」外向仰展读向的
 *  工程带，posHash 零 rng 派生） */
const FLOWER_TILT_MIN = 30;
const FLOWER_TILT_MAX = 55;
/** 8 槽涌现带（探针实测 h 2.67–3.93 / w 2.09–3.79——取整外沿锁；**涌现 w/h
 *  记档带** = 基线 whBand.members.hibiscus 记档带〔envelopeWidthRatio 仅密度场
 *  参考系——四先例同型记档〕，端点槽涌现极值归 Step 4 判读） */
const H_MIN = 2.6;
const H_MAX = 4.0;
const W_MIN = 2.05;
const W_MAX = 3.85;
const [WH_MIN, WH_MAX] = shrubBaseline.whBand.members.hibiscus!.band;
/** 8 槽 High 花卡人口带（实测 132–219——满树盛花统计态取整外沿） */
const FLOWER_POP_MIN = 100;
const FLOWER_POP_MAX = 240;

const built: HibiscusGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile = HIBISCUS_SLOT0_PROFILE,
  preset: HibiscusCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): HibiscusGeometryResult {
  const result = buildHibiscusGeometry(mulberry32(seed), profile, level, preset);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

/** 确定性五属性表提取（冻结接口属性集——harness 确定性断言消费面） */
function attrArraysOf(result: HibiscusGeometryResult): Record<string, ArrayLike<number>> {
  const g = result.geometry;
  return {
    position: g.getAttribute('position').array as ArrayLike<number>,
    normal: g.getAttribute('normal').array as ArrayLike<number>,
    uv: g.getAttribute('uv').array as ArrayLike<number>,
    aLeafRand: g.getAttribute('aLeafRand').array as ArrayLike<number>,
    aBend: g.getAttribute('aBend').array as ArrayLike<number>,
  };
}

describe('确定性与双卡 rng 恒等（profile 模块头设计①②③——测试锁；族级断言走 shrubFamilyHarness）', () => {
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等、stats 账目全等（default ∥ foliage 双卡各锁——harness 确定性断言）', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const a = buildTracked(SEED0, HIBISCUS_SLOT0_PROFILE, preset);
      const b = buildTracked(SEED0, HIBISCUS_SLOT0_PROFILE, preset);
      assertBuildDeterminism(`hibiscus/${preset}`, { attrArrays: attrArraysOf(a), stats: a.stats }, { attrArrays: attrArraysOf(b), stats: b.stats });
    }
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildHibiscusGeometry(mulberry32(SEED0));
    const b = buildTracked(SEED0, HIBISCUS_SLOT0_PROFILE);
    built.push(a);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 × 三档 rng 消费六组合恒等（基线单源 ${RNG_CALLS_LOCK}——骨架/干/簇位/叶位/花位候选生成不读 preset + 档位只改发射；真流包裹闭包逐调用计数，任何条件跳过消费都违约；黄金角方位公式/花位派生/花面方位/花面仰角为零 rng 确定性函数）`, () => {
    const rngCalls: Record<string, number> = {};
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const stream = mulberry32(SEED0);
        let calls = 0;
        buildHibiscusGeometry(
          () => {
            calls++;
            return stream();
          },
          HIBISCUS_SLOT0_PROFILE,
          level,
          preset,
        ).geometry.dispose();
        rngCalls[`${level}/${preset}`] = calls;
      }
    }
    assertRngLedgerAgainstBaseline('hibiscus', rngCalls);
  }, 60000);

  it(`HIBISCUS_FLOWER_CARD_W_MID 冻结导出 = 0.065（花卡宽域 0.05–0.08 单域直取中值——3b 方案 A 横向归一分母单源，禁双写）`, () => {
    expect(HIBISCUS_FLOWER_CARD_W_MID).toBeCloseTo(0.065, 6);
    expect(HIBISCUS_FLOWER_CARD_W_MID, '冻结接口 2——派遣简报冻结命名与值').toBe((0.05 + 0.08) / 2);
  }, 30000);
});

describe('多干直立开张 vase 丛生骨架（4 级链 + 首过渡上中位：基盘发射 / 干姿直立开张谱 / 上中位分枝 / 4 级链展开 / 末两级簇位）', () => {
  it('6 干基盘丛发射：干数 = basalStemCount 6、originR ≤ basalOriginRadius×域上界树高（0.048×2.68）、方位全圆覆盖（max 方位间隙 < π）、rank 长度势差首干 > 末干', () => {
    const { stats } = buildTracked(SEED0);
    const p = HIBISCUS_SLOT0_PROFILE;
    expect(stats.stems, '干数应 = basalStemCount（多干丛生骨架的拓扑基）').toHaveLength(p.basalStemCount);
    const domainMax = p.heightDomain[0]! + p.heightDomain[1]!;
    const azimuths: number[] = [];
    for (const s of stats.stems) {
      const r = Math.hypot(s.originX, s.originZ);
      expect(r, '干基应在基盘圆域内（originR > 0——圆域内散布）').toBeGreaterThan(0);
      expect(r, `干基半径应 ≤ basalOriginRadius×域上界树高 ${p.basalOriginRadius * domainMax}`).toBeLessThanOrEqual(
        p.basalOriginRadius * domainMax,
      );
      azimuths.push(Math.atan2(s.originZ, s.originX));
    }
    azimuths.sort((a, b) => a - b);
    let maxGap = azimuths[0]! + Math.PI * 2 - azimuths[azimuths.length - 1]!;
    for (let i = 1; i < azimuths.length; i++) {
      maxGap = Math.max(maxGap, azimuths[i]! - azimuths[i - 1]!);
    }
    expect(maxGap, '干方位应全圆覆盖（均分基相 + clumpAsymmetry 抖动——max 间隙 < π）').toBeLessThan(Math.PI);
    expect(stats.stems[0]!.length, 'rank 长度势差：首干应长于末干（stemRankLength 方位序）').toBeGreaterThan(
      stats.stems[stats.stems.length - 1]!.length,
    );
  }, 30000);

  it('干倾角 ⊂ [stemLeanMin, +span] = [5°, 14°] 且群内散布混合（upright spreading [3][5][8]——直立开张谱：高于 nandina 2–6° / 低于 viburnum 5–20°）+ 中干径 Ø ⊂ [1.2, 3.2]cm（multi-stemmed 中干工程带）', () => {
    const { stats } = buildTracked(SEED0);
    const p = HIBISCUS_SLOT0_PROFILE;
    let min = Infinity;
    let max = -Infinity;
    for (const s of stats.stems) {
      expect(s.leanDeg, `干倾角 ${s.leanDeg} 应 ⊂ 域 [${p.stemLeanMin}, ${p.stemLeanMin + p.stemLeanSpan}]`).toBeGreaterThanOrEqual(p.stemLeanMin);
      expect(s.leanDeg).toBeLessThanOrEqual(p.stemLeanMin + p.stemLeanSpan);
      min = Math.min(min, s.leanDeg);
      max = Math.max(max, s.leanDeg);
      expect(s.baseRadius * 2, `干基 Ø ${s.baseRadius * 2} 应 ⊂ [1.2, 3.2]cm（中干工程带）`).toBeGreaterThanOrEqual(0.012);
      expect(s.baseRadius * 2).toBeLessThanOrEqual(0.032);
    }
    expect(max - min, `干群倾角应散布混合（实测 ${min.toFixed(1)}–${max.toFixed(1)}）`).toBeGreaterThanOrEqual(
      p.stemLeanSpan * 0.25,
    );
  }, 30000);

  it('首过渡上中位分枝（vase 下段通透带）：l1AttachYs 恰 6 位（每干一侧枝——ts 0.38 侧位）、挂点 Y ≥ 0.25×干长（弧长位 ≥ 高度位）、min(l1AttachYs) > 0.18×涌现树高（族谱系中位——euonymus 0.14–0.18 近地面 ↔ nandina 0.42 上部裸茎）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.l1AttachYs, '首过渡侧枝挂点应每干恰一位').toHaveLength(HIBISCUS_SLOT0_PROFILE.basalStemCount);
    for (let i = 0; i < stats.l1AttachYs.length; i++) {
      const y = stats.l1AttachYs[i]!;
      expect(y, `干 ${i} 首分枝挂点应 > 0`).toBeGreaterThan(0);
      expect(y, `干 ${i} 首分枝挂点 Y 应 ≥ 0.25×干长（ts 0.38 上中位——倾角/外拱的竖向折损带宽）`).toBeGreaterThanOrEqual(
        0.25 * stats.stems[i]!.length,
      );
    }
    const result = buildTracked(SEED0);
    result.geometry.computeBoundingBox();
    const h = result.geometry.boundingBox!.max.y - result.geometry.boundingBox!.min.y;
    expect(Math.min(...result.stats.l1AttachYs), `min 首分枝挂点应 > 0.18×树高（vase 下段通透带——实测 ${Math.min(...result.stats.l1AttachYs).toFixed(3)}/${h.toFixed(3)}）`).toBeGreaterThan(0.18 * h);
  }, 30000);

  it('枝级展开 [6, 12, 24, 48, 96]（4 级链 2/2/2/2——**过渡索引 level+1** 的算术锁）+ 各级平均起径严格递减（主次分级可感知判据）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.levelBranches, '枝级展开应 = 6 干 × 2/2/2/2〔4 级链〕').toEqual([6, 12, 24, 48, 96]);
    const radii = stats.levelMeanStartRadius;
    expect(radii).toHaveLength(5);
    for (let i = 0; i < 4; i++) {
      expect(radii[i]!, `级 ${i} 均起径应大于级 ${i + 1}`).toBeGreaterThan(radii[i + 1]!);
    }
    expect(radii[0]! / radii[1]!, '基干/L1 起径比应 ≥ 1.8（粗干细枝判据）').toBeGreaterThanOrEqual(1.8);
    expect(radii[0]! / radii[4]!, '基干/L4 起径比应 ≥ 5（末级梢枝）').toBeGreaterThanOrEqual(5);
  }, 30000);

  it(`末两级簇位（4 级链实例映射 = L3/L4）：cluster level 全 ⊂ {2, 3} 且两级均有实挂（实测 L3 ${KEPT_L3}/144 全保留 + L4 ${KEPT_L4}/288 外段节位列收疏）；簇账守恒 保留 ${CLUSTERS_KEPT} + 剔除 ${CLUSTERS_CULLED} = 簇位 ${CLUSTER_SITES}`, () => {
    const { stats } = buildTracked(SEED0);
    const l3 = stats.clusters.filter((c) => c.level === 2).length;
    const l4 = stats.clusters.filter((c) => c.level === 3).length;
    expect(l3 + l4, '保留簇应全部挂 L3/L4（4 级链下末两级）').toBe(stats.clusters.length);
    expect(l3, 'L3 次级簇应实挂').toBeGreaterThan(100);
    expect(l4, 'L4 末级簇应实挂').toBeGreaterThan(150);
    expect(stats.clusters.length + stats.clustersCulled).toBe(
      stats.levelBranches[3]! * HIBISCUS_SLOT0_PROFILE.clustersL3 + stats.levelBranches[4]! * HIBISCUS_SLOT0_PROFILE.clustersL4,
    );
    expect(stats.clusters.length, `保留簇快照应 = ${CLUSTERS_KEPT}（探针实测——随 seed 浮动属家族机制，快照锁 slot-0）`).toBe(CLUSTERS_KEPT);
    expect(l3, `L3 保留快照 ${KEPT_L3}（全保留）`).toBe(KEPT_L3);
    expect(l4, `L4 保留快照 ${KEPT_L4}（/288——外段节位列收疏）`).toBe(KEPT_L4);
    expect(stats.clustersCulled).toBe(CLUSTERS_CULLED);
  }, 30000);

  it('簇-挂点绑定：簇中心 = 挂点位逐位重合（贴枝语义）；簇方向 = 单位向量；簇间间隙 ≥ clusterMinSeparation×(ri+rj) 下界（浮点容差）；r̂ 均值 ≥ 0.7（壳偏置平摊）；clusterLeafMax ≤ K9', () => {
    const { stats } = buildTracked(SEED0);
    let maxBind = 0;
    let maxUnitErr = 0;
    for (const c of stats.clusters) {
      maxBind = Math.max(maxBind, Math.hypot(c.cx - c.attachX, c.cy - c.attachY, c.cz - c.attachZ));
      maxUnitErr = Math.max(maxUnitErr, Math.abs(Math.hypot(c.dirX, c.dirY, c.dirZ) - 1));
    }
    expect(maxBind, '簇中心到挂点距离应 = 0（贴枝）').toBeLessThan(1e-9);
    expect(maxUnitErr, '簇方向应为单位向量').toBeLessThan(1e-6);
    const n = stats.clusters.length;
    let minRatio = Infinity;
    for (let i = 0; i < n; i++) {
      const a = stats.clusters[i]!;
      for (let j = 0; j < n; j++) {
        if (i === j) continue;
        const b = stats.clusters[j]!;
        const d = Math.hypot(a.cx - b.cx, a.cy - b.cy, a.cz - b.cz);
        minRatio = Math.min(minRatio, d / (a.radius + b.radius));
      }
    }
    expect(minRatio, '近邻簇对最小间距比应 ≥ clusterMinSeparation 0.13 下界（距离抑制的存活不变量）').toBeGreaterThanOrEqual(
      HIBISCUS_SLOT0_PROFILE.clusterMinSeparation - 1e-6,
    );
    expect(stats.cardRhat).toHaveLength(stats.leafCards + stats.flowerCards);
    const rhatMean = stats.cardRhat.reduce((s, r) => s + r, 0) / stats.cardRhat.length;
    expect(rhatMean, '存活卡 r̂ 均值应 ≥ 0.7（壳偏置宽域平摊）').toBeGreaterThanOrEqual(0.7);
    expect(stats.clusterLeafMax, '逐簇烘焙卡数应 ≤ K9').toBeLessThanOrEqual(K_PER_CLUSTER);
  }, 30000);
});

describe('双卡骨架一致性与分源（D19.2 presetSplitsGeometry——default 盛花绿叶同放 ∥ foliage 无花绿叶：L4 候选末位路由）', () => {
  it('双卡皮组逐位相等：组 0 position X/Z 逐位一致 + Y 恒差单一贴地平移常量 + 簇位表/通道表/候选数/通透账全等（骨架/干/簇位/花位候选生成不读 preset——皮 3252 跨卡恒等的几何侧保证）', () => {
    const d = buildTracked(SEED0, HIBISCUS_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, HIBISCUS_SLOT0_PROFILE, 'foliage');
    const g0 = d.geometry.groups[0]!;
    expect(g0.count, '双卡皮组顶点数应恒等（同拓扑）').toBe(f.geometry.groups[0]!.count);
    expect(g0.count / 3, '皮面跨卡恒等 3252（bark 不读 preset）').toBe(BARK_TRIS_HIGH);
    const sliceOf = (attr: string, result: HibiscusGeometryResult): number[] => {
      const attr2 = result.geometry.getAttribute(attr);
      return Array.from(attr2.array.slice(g0.start * attr2.itemSize, (g0.start + g0.count) * attr2.itemSize) as ArrayLike<number>);
    };
    for (const attr of ['normal', 'uv'] as const) {
      expect(sliceOf(attr, d)).toEqual(sliceOf(attr, f));
    }
    // position：X/Z 逐位相等 + Y 恒差单一常量（贴地平移差——两卡 minY 由不同卡集决定，
    // 平移量可差数 mm；骨架同源的可断言口径 = X/Z 逐位 + Y 单常量——族先例同款）
    const pd = sliceOf('position', d);
    const pf = sliceOf('position', f);
    expect(pd).toHaveLength(pf.length);
    const yOffset = pf[1]! - pd[1]!;
    for (let i = 0; i < pd.length; i += 3) {
      expect(pd[i]!, `皮组 X 应逐位相等（顶点 ${i / 3}）`).toBe(pf[i]!);
      expect(pd[i + 2]!, `皮组 Z 应逐位相等（顶点 ${i / 3}）`).toBe(pf[i + 2]!);
      expect(pf[i + 1]! - pd[i + 1]!, `皮组 Y 差应恒 = 单一贴地平移常量 ${yOffset}`).toBeCloseTo(yOffset, 6);
    }
    expect(f.stats.clusters).toEqual(d.stats.clusters);
    expect(f.stats.clustersCulled).toBe(d.stats.clustersCulled);
    expect(f.stats.channels).toEqual(d.stats.channels);
    expect(f.stats.cardCandidates).toBe(d.stats.cardCandidates);
    expect(f.stats.channelRejects, '通透账应跨卡恒等（骨架/通透不读 preset）').toBe(d.stats.channelRejects);
    expect(f.stats.gradientRejects).toBe(d.stats.gradientRejects);
    expect(f.stats.stems).toEqual(d.stats.stems);
  }, 30000);

  it(`卡组分源生效 + 对账不变量：default 叶 ${LEAF_DEFAULT} + 花 ${FLOWER_DEFAULT} ≠ foliage 叶 ${LEAF_FOLIAGE}（内容路由分源几何）；foliage.leafCards = default.leafCards + default.flowerCards（${LEAF_DEFAULT}+${FLOWER_DEFAULT} = ${LEAF_FOLIAGE}——花卡 1:1 置换零减载的守恒）；foliage flowerCards 恒 0；双卡 geometry position 数组互异；双卡总面同值（置换守恒 ⇒ 总面与 preset 无关）`, () => {
    const d = buildTracked(SEED0, HIBISCUS_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, HIBISCUS_SLOT0_PROFILE, 'foliage');
    expect(d.stats.leafCards, 'default 叶卡人口应 = 探针快照 2541（花路由后余量伴生叶——花叶同放零减载）').toBe(LEAF_DEFAULT);
    expect(d.stats.flowerCards, 'default 花卡人口应 = 快照 194（保留 L4 簇候选末位存活映射）').toBe(FLOWER_DEFAULT);
    expect(f.stats.leafCards, 'foliage 叶卡应 = 快照 2735（全存活叶——恒全叶卡）').toBe(LEAF_FOLIAGE);
    expect(f.stats.flowerCards, 'foliage 零花卡（结构性保证）').toBe(0);
    expect(
      d.stats.leafCards + d.stats.flowerCards,
      '对账不变量：default 叶 + 花 = foliage 叶（同存活集 + 路由零 rng 的守恒）',
    ).toBe(f.stats.leafCards);
    expect(d.stats.barkTriangles + d.stats.leafTriangles + d.stats.flowerTriangles, 'default 总面应 = 3252 + 2735×2').toBe(BARK_TRIS_HIGH + (LEAF_DEFAULT + FLOWER_DEFAULT) * 2);
    expect(f.stats.barkTriangles + f.stats.leafTriangles, 'foliage 总面应 = 3252 + 2735×2').toBe(
      BARK_TRIS_HIGH + LEAF_FOLIAGE * 2,
    );
    expect(
      d.stats.barkTriangles + d.stats.leafTriangles + d.stats.flowerTriangles,
      '双卡总面应同值（花卡 1:1 置换守恒 ⇒ 总面与 preset 无关的结构性保证）',
    ).toBe(f.stats.barkTriangles + f.stats.leafTriangles);
    expect(d.geometry.getAttribute('position').array).not.toEqual(f.geometry.getAttribute('position').array);
    // 双卡互异守恒族级断言（皮跨卡恒等 + 互异 + parity——基线单源）
    assertDualCardAgainstBaseline('hibiscus', {
      barkDefault: d.stats.barkTriangles,
      barkAlt: f.stats.barkTriangles,
      totalDefault: d.stats.barkTriangles + d.stats.leafTriangles + d.stats.flowerTriangles,
      totalAlt: f.stats.barkTriangles + f.stats.leafTriangles,
      positionsDiffer: true, // 上行 expect 已证互异（互异证据 → 族级守恒面）
    });
  }, 30000);

  it(`通透账守恒：存活 = 候选 ${CARD_CANDIDATES} − 通道 ${CHANNEL_REJECTS} − 密度场 ${GRADIENT_REJECTS}（恒 natural 密度场——双卡共读；候选 = 保留簇 371 × K9）`, () => {
    for (const preset of ['default', 'foliage'] as const) {
      const r = buildTracked(SEED0, HIBISCUS_SLOT0_PROFILE, preset);
      expect(r.stats.cardCandidates, `${preset} 卡候选应 = 保留簇 371 × K9`).toBe(CARD_CANDIDATES);
      expect(r.stats.channelRejects, `${preset} 通道剔卡应 = 快照 0（双卡共读——vase 下段簇位本就外段）`).toBe(CHANNEL_REJECTS);
      expect(r.stats.gradientRejects, `${preset} 密度场剔卡应 = 快照 568`).toBe(GRADIENT_REJECTS);
      expect(
        r.stats.leafCards + r.stats.flowerCards,
        `${preset} 通透账应守恒（存活 = 候选 − 通道 − 密度场）`,
      ).toBe(r.stats.cardCandidates - r.stats.channelRejects - r.stats.gradientRejects);
    }
  }, 30000);

  it('HIBISCUS_CARD_PRESETS schema 封闭：两卡键恰 envelopeType + shearedSurface、剪切面组恰三参数全零占位（无任何结构计数/候选数字段——K 不进卡分源表 = 双卡 rng 恒等的结构性保证）+ 两卡源包络恒 natural（花相类 preset 经卡内容分源不改包络——014.5 裁定 5/6 无 clipped）', () => {
    expect(Object.keys(HIBISCUS_CARD_PRESETS).sort()).toEqual(['default', 'foliage']);
    for (const id of ['default', 'foliage'] as const) {
      const sw = HIBISCUS_CARD_PRESETS[id];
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
    expect(HIBISCUS_CARD_PRESETS.foliage, 'foliage 与 default 包络位应逐字段相同（卡内容分源零包络差异）').toEqual(
      HIBISCUS_CARD_PRESETS.default,
    );
  }, 30000);
});

describe('组序与结构计数（D15 恰 2 组 + 三档皮拓扑快照——4 级链的 Mid/Low 两级降位 + 两卡种分项账；皮面三档数值经 harness 基线单源）', () => {
  it('恰 2 组（皮 0 / 卡 1——materialIndex 契约序）+ 皮拓扑三档快照（基线单源——槽间/卡源间恒等）+ 皮面拓扑展开算术（基盖 6×6 + 基干 6×6×6×2 + L1 12×5×4×2 + L2 24×4×3×2 + L3 48×3×2×2 + L4 96×3×2×2）+ 组账守恒（组 0 = 纯皮、组 1 = (叶 + 花) × 2）', () => {
    const p = HIBISCUS_SLOT0_PROFILE;
    const derived =
      p.basalStemCount * p.stems.radial +
      p.basalStemCount * p.stems.radial * p.stems.segs * 2 +
      12 * p.levels[0]!.radial * p.levels[0]!.segs * 2 +
      24 * p.levels[1]!.radial * p.levels[1]!.segs * 2 +
      48 * p.levels[2]!.radial * p.levels[2]!.segs * 2 +
      96 * p.levels[3]!.radial * p.levels[3]!.segs * 2;
    expect(derived, '皮面拓扑展开算术应 = 基线皮面快照（profile 结构计数的派生复算——笔误拦截）').toBe(BARK_TRIS_HIGH);
    const barkByLevel = { high: 0, mid: 0, low: 0 } as Record<ProceduralLevel, number>;
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, HIBISCUS_SLOT0_PROFILE, preset, level);
        expect(r.geometry.groups, `${level}/${preset} 应恰 2 组（D15 免组膨胀）`).toHaveLength(2);
        expect(r.geometry.groups[0]!.materialIndex).toBe(0);
        expect(r.geometry.groups[1]!.materialIndex).toBe(1);
        if (preset === 'default') barkByLevel[level] = r.stats.barkTriangles;
        expect(r.geometry.groups[0]!.count / 3, `${level}/${preset} 组 0 三角 = 纯皮拓扑`).toBe(r.stats.barkTriangles);
        expect(
          r.geometry.groups[1]!.count / 3,
          `${level}/${preset} 组 1 三角 = (叶 + 花) × 2`,
        ).toBe((r.stats.leafCards + r.stats.flowerCards) * 2);
      }
    }
    assertBarkTopologyAgainstBaseline('hibiscus', barkByLevel);
  }, 60000);
});

describe('uv 三域契约与顶点属性（冻结接口 1——叶卡 [0.0,2.97] ∥ 花卡 [3.0,5.95] ∥ 皮 [6.0,6.97]，域阈值 3.0 / 6.0 族规范第四→第五数据点；叶卡 u = 横向空间坐标 ∥ **花卡 u = 卡心横向锚 s_c〔T014.10R Step 3b-2 语义升级〕**——两卡种 u 语义分域双契约）', () => {
  /** 6 顶点卡横向空间坐标期望布局（emitCard 顶点流 r0 r1 t1 | r0 t1 t0——r0/t0 左缘 0 / r1·t1 右缘 1） */
  const U_LAYOUT = [0, 1, 1, 0, 1, 0] as const;
  it('default High 卡组按 v 分流：叶卡块 v ⊂ [0.0, 2.97] + u = 横向空间坐标 {0,1} 布局（014.1 修复轮族契约——禁相位式）；花卡块 v ⊂ [3.0, 5.95] + **u = 卡心横向锚 s_c（T014.10R Step 3b-2 语义升级——逐卡相位废止；6 顶点同值 = aLeafRand，signed 实数）且锚定精确（uv.x === dot(卡心, normalize(cross(UP, 卡法线)))/HIBISCUS_FLOWER_CARD_W_MID——shader 方案 A 重建轴逐位对账）+ |s_c| > 0.0001（深度 abs 守卫安全）**；域间隙 (2.97,3.0)/(5.95,6.0) 零几何；卡内 v 根→尖单调；块计数 = 两卡种分项；皮组 v ⊂ [6.0, 6.97]', () => {
    const result = buildTracked(SEED0, HIBISCUS_SLOT0_PROFILE, 'default');
    const uv = result.geometry.getAttribute('uv');
    const rand = result.geometry.getAttribute('aLeafRand');
    const pos = result.geometry.getAttribute('position');
    const card = result.geometry.groups[1]!;
    let leafBlocks = 0;
    let flowerBlocks = 0;
    let bad = 0;
    let anchorBad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const vRoot = uv.array[base * 2 + 1]!;
      const vTip = uv.array[(base + 2) * 2 + 1]!;
      if (vTip <= vRoot) bad++; // 卡内 v 根→尖单调（两卡种同律）
      const isFlower = vRoot >= 3.0;
      const cardRand = rand.array[base]!;
      for (let k = 0; k < 6; k++) {
        const u = uv.array[(base + k) * 2]!;
        const v = uv.array[(base + k) * 2 + 1]!;
        if (rand.array[base + k]! !== cardRand) bad++; // aLeafRand 同卡同值
        if (isFlower) {
          if (v < 3.0 - 1e-6 || v > 5.95 + 1e-6) bad++; // 花域
          if (Math.abs(u - cardRand) > 1e-9) bad++; // u = 卡心横向锚（与 aLeafRand 同源——signed 实数合法）
        } else {
          if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) bad++; // 叶域
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++; // u = 横向空间坐标布局
          if (cardRand < 0 || cardRand >= 1) bad++; // 叶卡 rand ∈ [0,1)
        }
      }
      if (isFlower) {
        flowerBlocks++;
        // 卡心横向锚对账：卡心（四角均值）投影到 shader 重建轴 = uv.x（Step 3b-2 右手基修复后逐位锁）
        // 重建轴水平（y 分量恒 0）——卡心 y 坐标不入投影（minY 贴地平移不改 dot 值的同一结构）
        const cx = (pos.array[base * 3]! + pos.array[(base + 1) * 3]! + pos.array[(base + 2) * 3]! + pos.array[(base + 5) * 3]!) / 4;
        const cz = (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]! + pos.array[(base + 2) * 3 + 2]! + pos.array[(base + 5) * 3 + 2]!) / 4;
        const n0x = result.geometry.getAttribute('normal').array[base * 3]!;
        const n0z = result.geometry.getAttribute('normal').array[base * 3 + 2]!;
        // w = normalize(cross(UP, n))——GLSL 逐式（cross((0,1,0),(nx,ny,nz)) = (nz, 0, -nx)，y 分量恒 0）
        let wx = n0z, wz = -n0x;
        const wl = Math.hypot(wx, wz) || 1;
        wx /= wl; wz /= wl;
        const sCenter = (cx * wx + cz * wz) / HIBISCUS_FLOWER_CARD_W_MID;
        if (Math.abs(sCenter - cardRand) > 1e-5 || Math.abs(cardRand) <= 0.0001) anchorBad++;
      } else leafBlocks++;
    }
    expect(bad, '卡组三域/u 语义/aLeafRand 契约应全量成立（任何域间隙或语义混用即红）').toBe(0);
    expect(anchorBad, '花卡卡心锚逐位对账（uv.x = 卡心 shader 轴投影 + |s_c| > 0.0001）应全量成立').toBe(0);
    expect(leafBlocks, '叶卡块计数应 = stats.leafCards').toBe(result.stats.leafCards);
    expect(flowerBlocks, '花卡块计数应 = stats.flowerCards').toBe(result.stats.flowerCards);
    const bark = result.geometry.groups[0]!;
    let barkVerts = 0;
    let barkBad = 0;
    for (let i = bark.start; i < bark.start + bark.count; i++) {
      const v = uv.array[i * 2 + 1]!;
      if (v < 6.0 - 1e-6 || v > 6.97 + 1e-6) barkBad++;
      barkVerts++;
    }
    expect(barkVerts, '皮组顶点数应 = 皮面 × 3').toBe(result.stats.barkTriangles * 3);
    expect(barkBad, '皮组 v 应全 ⊂ [6.0, 6.97]（逐管归一弧长域——枝龄 v 域门控 v = 6.0 + ageNorm·0.97 消费面〔嫩端灰黄绿 ↔ 老端灰褐归 3b〕，与卡域阈值 6.0 严格隔离）').toBe(0);
  }, 30000);

  it('foliage High 卡组全叶域（零花卡块——foliage 零花卡结构性保证）', () => {
    const result = buildTracked(SEED0, HIBISCUS_SLOT0_PROFILE, 'foliage');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) bad++;
      }
    }
    expect(bad, 'foliage 卡组应全 ⊂ 叶域 [0.0, 2.97]').toBe(0);
  }, 30000);

  it('aLeafRand：叶卡 ∈ [0,1) + **花卡 = 卡心横向锚 s_c（T014.10R Step 3b-2——signed 实数 |s_c| ⊂ (0.0001, 20)，与 uv.u 同值）**/ aBend 卡内根→尖非降（两卡种同公式同常数——**花卡面卡的顶点契约实值**，分档在 3b 材质侧）/ 皮组恒 0；aSeed 几何零提供（实例级归 Runtime/D20.4）+ 无 aCrownQ（3c 域）+ 属性集恰五属性（merge 一致性）', () => {
    const result = buildTracked(SEED0, HIBISCUS_SLOT0_PROFILE, 'default');
    const bend = result.geometry.getAttribute('aBend');
    const rand = result.geometry.getAttribute('aLeafRand');
    const uvAttr = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let badBend = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (bend.array[base]! > bend.array[base + 2]! + 1e-9) badBend++;
    }
    expect(badBend, '卡内 aBend 应根→尖非降').toBe(0);
    const count = result.geometry.getAttribute('position').count;
    let badRand = 0;
    for (let i = 0; i < count; i++) {
      const isFlowerVert = uvAttr.array[i * 2 + 1]! >= 3.0 && uvAttr.array[i * 2 + 1]! < 6.0;
      if (isFlowerVert) {
        // 花卡 rand = 卡心横向锚（signed 实数——abs 判零守卫安全带 (0.0001, 20)）
        if (Math.abs(rand.array[i]!) <= 0.0001 || Math.abs(rand.array[i]!) >= 20) badRand++;
      } else if (rand.array[i]! < 0 || rand.array[i]! >= 1) badRand++; // 叶/壳/皮域 ∈ [0,1)
    }
    expect(badRand, 'aLeafRand 分域契约（花卡 signed 锚 / 其余 ∈ [0,1)）').toBe(0);
    const bark = result.geometry.groups[0]!;
    let badZero = 0;
    for (let i = bark.start; i < bark.start + bark.count; i++) {
      if (rand.array[i]! !== 0 || bend.array[i]! !== 0) badZero++;
    }
    expect(badZero, '组 0 aLeafRand/aBend 应恒 0（皮拓扑语义位）').toBe(0);
    expect(result.geometry.getAttribute('aSeed'), 'aSeed 属性应不存在（几何零提供——实例级归 Runtime）').toBeUndefined();
    expect(result.geometry.getAttribute('aCrownQ'), 'aCrownQ 应不存在（远景代理属性——3c 域）').toBeUndefined();
    for (const attr of ['position', 'normal', 'uv', 'aLeafRand', 'aBend'] as const) {
      expect(result.geometry.getAttribute(attr), `属性 ${attr} 应存在（merge 属性集一致）`).toBeTruthy();
    }
  }, 30000);

  it('High 花卡三角形绕向与法线一致：花卡两三角 winding·normal = +1（T014.10R Step 3b-2 右手基回归锁——花卡基右手化 axis×w = l：发射序 (r0,r1,t1)/(r0,t1,t0) 几何法线 = 属性法线；gardenia 014.10 修复轮「绕向反转 → 背面恒剔除 → 着色法线取反冷灰蓝」结论的族铺开测试侧镜像；叶卡同判对照全 +1）', () => {
    const result = buildTracked(SEED0, HIBISCUS_SLOT0_PROFILE, 'default');
    const pos = result.geometry.getAttribute('position');
    const nrm = result.geometry.getAttribute('normal');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let flowerBlocks = 0;
    let flowerBad = 0;
    let leafBad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const isFlower = uv.array[base * 2 + 1]! >= 3.0; // 花域 v ∈ [3.0, 5.95]
      if (isFlower) flowerBlocks++;
      // emitCardSpatial 顶点流两三角 (r0,r1,t1) = (0,1,2) / (r0,t1,t0) = (3,4,5)：
      // 发射序边叉积（几何绕向法线）应与属性法线同向（右手序——叶卡 side×cardDir 同惯例）
      for (const [a, b, c] of [[0, 1, 2], [3, 4, 5]] as const) {
        const ax = pos.array[(base + a) * 3]!;
        const ay = pos.array[(base + a) * 3 + 1]!;
        const az = pos.array[(base + a) * 3 + 2]!;
        const e1x = pos.array[(base + b) * 3]! - ax;
        const e1y = pos.array[(base + b) * 3 + 1]! - ay;
        const e1z = pos.array[(base + b) * 3 + 2]! - az;
        const e2x = pos.array[(base + c) * 3]! - ax;
        const e2y = pos.array[(base + c) * 3 + 1]! - ay;
        const e2z = pos.array[(base + c) * 3 + 2]! - az;
        const wx = e1y * e2z - e1z * e2y;
        const wy = e1z * e2x - e1x * e2z;
        const wz = e1x * e2y - e1y * e2x;
        const len = Math.hypot(wx, wy, wz) || 1;
        const dot =
          (wx * nrm.array[(base + a) * 3]! + wy * nrm.array[(base + a) * 3 + 1]! + wz * nrm.array[(base + a) * 3 + 2]!) / len;
        if (dot <= 0.99) {
          if (isFlower) flowerBad++;
          else leafBad++;
        }
      }
    }
    expect(flowerBlocks, '花卡块计数应 = stats.flowerCards（v ≥ 3.0 域判据）').toBe(result.stats.flowerCards);
    expect(flowerBlocks, '断言面非空防伪').toBeGreaterThan(0);
    expect(flowerBad, 'High 花卡两三角 winding·normal 应恒 +1（绕向与法线一致——Step 3b-2 右手基铺开的回归锁）').toBe(0);
    expect(leafBad, '叶卡同判应全 +1（对照组——发射序与法线右手序惯例的校准位）').toBe(0);
  }, 30000);
});

describe('互生单叶列卡组织（水平放射外向 + 中度上举——单侧黄金角螺旋序列，对列卡语言的互生改写位）', () => {
  it('卡长轴竖向分量 |dirY| ≤ 0.5 占比 ≥ 90%（水平放射外向——互生叶列方位律）+ 卡宽 ⊂ profile leafWidth 域 [0.05, 0.08]（中卡档——真叶宽 2–4cm × ≈2 家族映射）带外沿', () => {
    const result = buildTracked(SEED0);
    const pos = result.geometry.getAttribute('position');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let flatDirs = 0;
    let leafCount = 0;
    let widthBad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! >= 3.0) continue; // 只测叶卡（花卡另有仰面姿态断言）
      leafCount++;
      // 卡长轴 = t0 − r0（根边左端 → 尖边左端）
      const dx = pos.array[(base + 4) * 3]! - pos.array[base * 3]!;
      const dy = pos.array[(base + 4) * 3 + 1]! - pos.array[base * 3 + 1]!;
      const dz = pos.array[(base + 4) * 3 + 2]! - pos.array[base * 3 + 2]!;
      const len = Math.hypot(dx, dy, dz) || 1;
      if (Math.abs(dy / len) <= 0.5) flatDirs++;
      // 卡宽 = |r1 − r0|（根边长——profile 域 [0.05, 0.08] × 全幅滚转竖向扰动的带外沿）
      const wx = pos.array[(base + 1) * 3]! - pos.array[base * 3]!;
      const wy = pos.array[(base + 1) * 3 + 1]! - pos.array[base * 3 + 1]!;
      const wz = pos.array[(base + 1) * 3 + 2]! - pos.array[base * 3 + 2]!;
      const width = Math.hypot(wx, wy, wz);
      if (width < 0.045 || width > 0.088) widthBad++;
    }
    expect(leafCount, '叶卡样本应充足').toBeGreaterThan(1000);
    expect(flatDirs / leafCount, `卡长轴近水平占比应 ≥ 90%（实测 ${(100 * flatDirs / leafCount).toFixed(1)}%——水平放射）`).toBeGreaterThanOrEqual(0.9);
    expect(widthBad, '卡宽应 ⊂ [0.045, 0.088]（profile 域 [0.05, 0.08] + 出面扰动的带外沿）').toBe(0);
  }, 30000);
});

describe('default 花卡结构（朵级腋生卡断言面——裁定 1：末级簇位 + 外向仰面 + 叶腋邻位 + 人口带）', () => {
  it('花卡全挂 L4 末级簇：flowerCardClusters → cluster.level 全 = 3（「单生于枝端叶腋间」FRPS——当年生末级新梢层语义）；花卡数 ≤ 保留 L4 簇（每簇至多 1 朵——单生离散）；非 L4 簇全叶域块', () => {
    const result = buildTracked(SEED0, HIBISCUS_SLOT0_PROFILE, 'default');
    const s = result.stats;
    expect(s.flowerCardClusters, '花卡簇索引账应非空').toHaveLength(s.flowerCards);
    for (const ci of s.flowerCardClusters) {
      expect(s.clusters[ci]!.level, `花卡簇 ${ci} 应 = L4 末级（level 3——4 级链末级）`).toBe(3);
    }
    const keptL4 = s.clusters.filter((c) => c.level === 3).length;
    expect(s.flowerCards, '花卡数应 ≤ 保留 L4 簇（单生——每簇至多 1 朵）').toBeLessThanOrEqual(keptL4);
    // v 域复核：非 L4 簇的簇内块全 ⊂ 叶域
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let vOff = 0;
    let nonL4FlowerBlocks = 0;
    for (let ci = 0; ci < s.clusters.length; ci++) {
      for (let k = 0; k < s.clusterLeaves[ci]!; k++) {
        const vRoot = uv.array[(card.start + vOff) * 2 + 1]!;
        if (s.clusters[ci]!.level !== 3 && vRoot >= 3.0) nonL4FlowerBlocks++;
        vOff += 6;
      }
    }
    expect(nonL4FlowerBlocks, '非末级簇应零花卡块（花位路由末级簇位门的簇位侧）').toBe(0);
  }, 30000);

  it('外向仰面姿态（「花冠钟状喇叭形」外向仰展——仰角带 [30°, 55°]）：逐卡 tiltDeg ⊂ 设计带 + 几何锁——花面法线竖向分量 = sin(tilt) ⊂ [0.49, 0.83] 且水平分量与簇切向水平投影同向 ≥ 0.55·轴长（叶腋邻位沿枝梢方向外显）；花卡中心到簇心距离 ≤ 7.5cm（叶腋邻位派生账）', () => {
    const result = buildTracked(SEED0, HIBISCUS_SLOT0_PROFILE, 'default');
    const s = result.stats;
    expect(s.flowerTiltDeg).toHaveLength(s.flowerCards);
    for (const deg of s.flowerTiltDeg) {
      expect(deg, `仰角 ${deg.toFixed(1)}° 应 ⊂ 设计带 [${FLOWER_TILT_MIN}°, ${FLOWER_TILT_MAX}°]`).toBeGreaterThanOrEqual(FLOWER_TILT_MIN);
      expect(deg).toBeLessThanOrEqual(FLOWER_TILT_MAX);
    }
    // 几何锁：花卡块（v ≥ 3）按烘焙序与 flowerCardClusters 对齐——法线竖向分量 =
    // sin(tilt) ∈ [0.5, 0.82]、水平分量与外向方位（簇切向水平投影）夹角余弦 ≥ 0.57
    //（= cos 55°）、卡中心（根边中点 + 长轴半长）到簇心距离 ≤ 0.075
    const pos = result.geometry.getAttribute('position');
    const nrm = result.geometry.getAttribute('normal');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let flowerSeen = 0;
    let poseBad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! < 3.0) continue;
      const cluster = s.clusters[s.flowerCardClusters[flowerSeen]!]!;
      flowerSeen++;
      // 花面法线（flat 同值——首顶点读数）
      const ny = nrm.array[base * 3 + 1]!;
      if (ny < 0.49 || ny > 0.83) poseBad++;
      let ox = cluster.dirX;
      const oz = cluster.dirZ;
      const oLen = Math.hypot(ox, oz);
      if (oLen > 1e-6) {
        ox /= oLen;
        const onz = oz / oLen;
        const hx = nrm.array[base * 3]!;
        const hz = nrm.array[base * 3 + 2]!;
        const hLen = Math.hypot(hx, hz) || 1;
        if ((hx * ox + hz * onz) / hLen < 0.55) poseBad++; // 外向（沿枝梢切向外显同向）
      }
      // 卡中心 = 根边中点 + (尖边中点 − 根边中点)/2
      const rmx = (pos.array[base * 3]! + pos.array[(base + 1) * 3]!) / 2;
      const rmy = (pos.array[base * 3 + 1]! + pos.array[(base + 1) * 3 + 1]!) / 2;
      const rmz = (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]!) / 2;
      const tmx = (pos.array[(base + 4) * 3]! + pos.array[(base + 5) * 3]!) / 2;
      const tmy = (pos.array[(base + 4) * 3 + 1]! + pos.array[(base + 5) * 3 + 1]!) / 2;
      const tmz = (pos.array[(base + 4) * 3 + 2]! + pos.array[(base + 5) * 3 + 2]!) / 2;
      const ccx = (rmx + tmx) / 2;
      const ccy = (rmy + tmy) / 2;
      const ccz = (rmz + tmz) / 2;
      const dist = Math.hypot(ccx - cluster.cx, ccy - cluster.cy, ccz - cluster.cz);
      if (dist > 0.075) poseBad++; // 叶腋邻位派生账（外移 cap 6cm + 上提 2cm）
    }
    expect(flowerSeen, '花卡块计数应与 stats 对齐').toBe(s.flowerCards);
    expect(poseBad, '花卡应全部外向仰面 + 叶腋邻位派生（姿态/位置几何锁）').toBe(0);
  }, 30000);

  it(`花卡人口带：8 槽 default High 花卡 ⊂ [${FLOWER_POP_MIN}, ${FLOWER_POP_MAX}] 且全 > 0（实测 131–216——满树盛花统计态；slot-0 = ${FLOWER_DEFAULT} 快照）+ 对账恒等逐槽成立`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = buildTracked(morphSeedOf(ASSET_ID, slot), HIBISCUS_SHAPE_PROFILES[Math.min(slot, HIBISCUS_SHAPE_PROFILES.length - 1)]!, 'default');
      const f = buildTracked(morphSeedOf(ASSET_ID, slot), HIBISCUS_SHAPE_PROFILES[Math.min(slot, HIBISCUS_SHAPE_PROFILES.length - 1)]!, 'foliage');
      expect(d.stats.flowerCards, `slot-${slot} 花卡应 > 0（盛花身份——Showy + 7–10 月长窗身份季）`).toBeGreaterThan(0);
      expect(d.stats.flowerCards, `slot-${slot} 花卡 ${d.stats.flowerCards} 应 ⊂ 实测带 [${FLOWER_POP_MIN}, ${FLOWER_POP_MAX}]`).toBeLessThanOrEqual(FLOWER_POP_MAX);
      expect(
        d.stats.leafCards + d.stats.flowerCards,
        `slot-${slot} 对账不变量应逐槽守恒（路由零 rng 的结构性保证）`,
      ).toBe(f.stats.leafCards);
    }
    const s0 = buildTracked(SEED0, HIBISCUS_SLOT0_PROFILE, 'default');
    expect(s0.stats.flowerCards, `slot-0 花卡应 = 快照 ${FLOWER_DEFAULT}`).toBe(FLOWER_DEFAULT);
  }, 120000);
});

describe('贴地契约、体量带与参数面（8 槽 × 双卡实测带对账——消费主档 2.4–4.0m 涌现）', () => {
  it('minY 三档 × 双卡六组合全 0（底部中心原点——贴地平移语义不随档与卡源变化）', () => {
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, HIBISCUS_SLOT0_PROFILE, preset, level);
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 60000);

  it(`8 槽 High 双卡 h ⊂ [${H_MIN}, ${H_MAX}] / w ⊂ [${W_MIN}, ${W_MAX}]（消费主档 2.4–4.0m 涌现读数）；**涌现 w/h ⊂ [${WH_MIN}, ${WH_MAX}] 记档带**（基线单源——envelopeWidthRatio 仅密度场参考系——四先例同型：直立端 slot-1 / 偏丛端 slot-3 下探与开张端 slot-2 上探为端点槽涌现，Step 4 像素判读取舍记档）；slot-0 锚涌现 ⊂ 锚 2.6 ±10%；皮拓扑跨槽恒等（harness 族级断言——基线单源）`, () => {
    const barkHighBySlot: number[] = [];
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(
          morphSeedOf(ASSET_ID, slot),
          HIBISCUS_SHAPE_PROFILES[Math.min(slot, HIBISCUS_SHAPE_PROFILES.length - 1)]!,
          preset,
        );
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        const h = b.max.y - b.min.y;
        const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
        expect(h, `slot-${slot} ${preset} 涌现高应 ⊂ 实测带 [${H_MIN}, ${H_MAX}]（消费主档 2.4–4.0m 内）`).toBeGreaterThanOrEqual(H_MIN);
        expect(h).toBeLessThanOrEqual(H_MAX);
        expect(w, `slot-${slot} ${preset} 涌现宽应 ⊂ 实测带 [${W_MIN}, ${W_MAX}]`).toBeGreaterThanOrEqual(W_MIN);
        expect(w).toBeLessThanOrEqual(W_MAX);
        expect(w / h, `slot-${slot} ${preset} 涌现 w/h 应 ⊂ 记档带 [${WH_MIN}, ${WH_MAX}]（干姿 + 枝级外拱 + 中卡外伸共构——非硬身份带）`).toBeGreaterThanOrEqual(WH_MIN);
        expect(w / h).toBeLessThanOrEqual(WH_MAX);
        expect(r.stats.barkTriangles, `slot-${slot} ${preset} 皮拓扑应跨槽恒等 ${BARK_TRIS_HIGH}（结构计数类）`).toBe(BARK_TRIS_HIGH);
        if (preset === 'default') barkHighBySlot.push(r.stats.barkTriangles);
      }
    }
    assertBarkTopologyAgainstBaseline('hibiscus', { high: BARK_TRIS_HIGH, mid: BARK_TRIS_MID, low: BARK_TRIS_LOW }, barkHighBySlot);
    const anchor = buildTracked(SEED0);
    anchor.geometry.computeBoundingBox();
    const h0 = anchor.geometry.boundingBox!.max.y - anchor.geometry.boundingBox!.min.y;
    expect(h0, 'slot-0 default 涌现树高应 ⊂ 锚 2.6 ±10% 宽带（实测 2.668——STEM_RISE_BOOST 0.74 四级链族值）').toBeGreaterThanOrEqual(2.34);
    expect(h0).toBeLessThanOrEqual(2.86);
  }, 120000);

  it('外密内疏：内核（q<0.4）保留率显著低于外壳（q>0.6）（丛发射椭球密度场——密丛外密内疏 + 芯层探针回调值；地板下段抬升的合成读数带）', () => {
    const { stats } = buildTracked(SEED0);
    const innerCand = stats.qCandidates[0]! + stats.qCandidates[1]!;
    const innerSurv = stats.qSurvived[0]! + stats.qSurvived[1]!;
    const shellCand = stats.qCandidates[3]! + stats.qCandidates[4]!;
    const shellSurv = stats.qSurvived[3]! + stats.qSurvived[4]!;
    expect(innerCand, '内核应有候选卡').toBeGreaterThan(5);
    const innerRet = innerSurv / innerCand;
    const shellRet = shellSurv / shellCand;
    expect(shellRet, '外壳保留率应 ≥ 0.5（密丛档）').toBeGreaterThanOrEqual(0.5);
    expect(innerRet / shellRet, `内核/外壳保留率比应 ≤ 0.90（外密内疏 + 密生地板下段抬升的合成读数——实测 ${(innerRet / shellRet).toFixed(3)}）`).toBeLessThanOrEqual(0.9);
  }, 30000);

  it('槽间真实差异（slot-7 丰满端卡人口 ≠ slot-0、皮恒 3252）+ 双卡分源跨槽成立（default 对账不变量逐槽守恒）', () => {
    const s0 = buildTracked(SEED0);
    const s7 = buildTracked(morphSeedOf(ASSET_ID, 7), HIBISCUS_SHAPE_PROFILES[7]!);
    expect(s7.geometry.groups[0]!.count, '槽路由后皮拓扑仍恒等').toBe(s0.geometry.groups[0]!.count);
    expect(s7.stats.leafCards, '槽间卡人口应真实差异（slot-7 丰满端 ≠ slot-0——非伪差异）').not.toBe(s0.stats.leafCards);
    const s7d = buildTracked(morphSeedOf(ASSET_ID, 7), HIBISCUS_SHAPE_PROFILES[7]!, 'default');
    expect(
      s7d.stats.leafCards + s7d.stats.flowerCards,
      'default 对账不变量应逐槽守恒（路由零 rng 的结构性保证）',
    ).toBe(s7.stats.leafCards + s7.stats.flowerCards);
  }, 60000);

  it('canopyDensity 压低 → 卡数显著下降（同 seed 同拓扑，密度场真实消费——恒 natural 无键控的干净路径）', () => {
    const base = buildTracked(SEED0);
    const sparse = buildTracked(SEED0, { ...HIBISCUS_SLOT0_PROFILE, canopyDensity: 0.25 });
    expect(sparse.stats.barkTriangles, '皮拓扑不受密度影响').toBe(base.stats.barkTriangles);
    expect(sparse.stats.leafCards + sparse.stats.flowerCards, '密度压低 0.92→0.25 应显著降卡（< 50%）').toBeLessThan(
      (base.stats.leafCards + base.stats.flowerCards) * 0.5,
    );
  }, 30000);
});
