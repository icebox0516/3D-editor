/**
 * tests/runtime/procedural/tree/pittosporumStructure.test.ts —— 海桐多干丛生骨架
 * 结构真实性测试（T014.2 Step 3a；**T032 阶段二 Step B 迁移：族级断言走
 * shrubFamilyHarness**——rng 六组合恒等 / 皮面三档 / 确定性 / 双卡互异守恒期望值
 * 唯一源 = docs/procedural-assets/baselines/shrub-engineering-baseline.json；数值锚为
 * 海桐自己的 Step 3a 探针实测〔2026-10-05，STEM_RISE_BOOST 0.74 探针校准后快照〕；
 * **灌木族第二成员 + 族内首例三域卡组断言面**：轮盘簇卡组织〔2 代 × 8 放射方位 /
 * 代带 r̂ 分离 / 外倾放射〕/ blossom 花位结构〔顶位外代置换 + 花梗抬离 + 伴生减载
 * 对账不变量〕/ 双卡 rng 恒等六组合 / uv 三域反向分配〔叶轮盘 [0.0,2.97] ∥ 花簇
 * [3.0,5.95] ∥ 皮 [6.0,6.97]——域阈值 3.0/6.0 族规范第二数据点〕+ **叶轮盘卡
 * u = 卡内横向 0–1 空间坐标 ∥ 花簇卡 u = 逐卡相位**〔两卡种 u 语义分域——014.1
 * 修复轮三教训①嵌入〕）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildPittosporumGeometry 消费扩展 stats；资产
 * 入口契约〔asset_shrub_pittosporum.asset〕归 Step 3c——本文件锁「结构怎么长」）：
 * - 确定性：同 seed + 同 profile + 同 preset 两次构建 → 全属性逐位相等、stats 全等
 *   （default/blossom 双卡各锁）；profile 缺省 = slot-0 显式传入逐位一致；
 * - **双卡 rng 消费恒等（profile 模块头设计①②③的测试锁）**：slot-0 三档 × 双卡
 *   六组合 rng 消费次数全等 **42425**（= 骨架基础 39033 + 通透 roll 3392〔保留簇
 *   212 × 16〕；骨架/干/枝/簇位生成不读 preset；preset 只进「消费后映射」〔default
 *   全轮盘 ∥ blossom 花位置换 + 伴生减载〕；档位只改发射、省略不省略消费）；
 * - **多干丛生骨架（euonymus 同法复制——6 干基盘丛发射）**：干数 = basalStemCount
 *   6、originR ≤ basalOriginRadius×域上界树高、方位全圆覆盖、rank 长度势差首干 >
 *   末干；干倾角 ⊂ [7°, 22°] 且散布混合（stiff habit 直立-斜出谱）；**首过渡近地面
 *   分枝**（childPlan[0].ts 0.14——挂点 Y ≤ 0.19×干长、max < 0.25×涌现树高）；
 *   枝级展开 [6,12,24,48,96] + 各级平均起径严格递减（基干/L1 ≥ 2、基干/L4 ≥ 8）；
 *   末两级聚顶两位实挂（L3 96 全保 / L4 116/192——簇抑制 0.16 消费记档）+ 簇账
 *   守恒（保留 212 + 剔除 76 = 簇位 288）；簇中心 = 挂点位（贴枝）；簇间间隙 ≥
 *   clusterMinSeparation 下界；r̂ 均值 ≥ 0.7（代带平摊 0.803）；
 * - **双卡骨架一致性与分源（D19.2 presetSplitsGeometry——骨架共享 rng 恒等）**：
 *   皮组 X/Z 逐位相等 + Y 恒差单一贴地平移常量 + 簇位/通道/候选/通透账全等（**皮
 *   3180 跨卡恒等——bark 不读 preset 的结构性保证**）；卡组分源生效（default 2227
 *   全轮盘 ≠ blossom 1361+585；**对账不变量：default.leafCards = blossom.leafCards
 *   + blossom.flowerCards + companionDropped〔= 1361+585+281〕**）；PITTOPORUM_CARD_
 *   PRESETS schema 封闭（无任何结构计数/候选数字段——K 不进卡分源表 = 双卡 rng 恒等
 *   的结构性保证）+ 两卡源包络恒 natural + shearedSurface 零占位（花相类 preset 经
 *   卡内容分源不改包络——shrub 契约 doc 泛化句 014.2 消费实证）；
 * - 组序恰 2（D15：皮 0 / 卡 1）+ 皮拓扑三档快照 3180/1188/420 + 组账守恒（组 1
 *   三角 = (轮盘 + 花簇) × 2）；**零果字段**（果不建模裁定 5——非观果被叶遮 [5] +
 *   栽培结实率低 [1]；果卡线候选第三数据点记档归族门）+ 花账分项存在（两卡种分项
 *   ——stats.flowerCards/flowerTriangles/companionDropped）；
 * - **uv 三域契约**：卡组按 v 分流——叶轮盘块 v ⊂ [0.0, 2.97] 且 u = 横向空间坐标
 *   {0,1} 布局（r0/t0 左缘 0、r1/t1 右缘 1）；花簇块 v ⊂ [3.0, 5.95] 且 u = 逐卡
 *   相位（6 顶点同值 = aLeafRand——花木族花卡契约）；卡内 v 根→尖单调；域间隙
 *   (2.97, 3.0) 与 (5.95, 6.0) 零几何；皮组 v ⊂ [6.0, 6.97]（逐管归一弧长 + 底盖
 *   带中位）；顶点属性 aLeafRand/aBend 契约（同卡 6 顶点同值 / 根→尖非降 / 皮组
 *   恒 0）+ aSeed 零提供 + 属性集恰五；
 * - **轮盘组织（改写面身份——挂点律差分的簇内侧）**：卡根位自簇心径向组织（距离
 *   /簇半径 ∈ [0.3, 1.8]）；卡尖外倾放射（卡尖方向 × 根位自簇心方向点积 > 0——
 *   「叶自簇心向外放射」读向）；**两代组织**（cardRhat 全 ⊂ [0.55, 1.0] + 密簇双
 *   代并挂〔min ≤ 内带上界 / max ≥ 外带下界〕）；clusterLeafMax ≤ K16；
 * - **blossom 花位结构**：花簇卡仅挂顶位簇（亚顶位簇全叶轮盘域块）；花梗抬离（花
 *   卡中点沿簇切向分量 ⊂ [0.005, 0.035]——「花梗长1-2厘米」[1][2] 中位 1.5cm 的
 *   轮盘托花读向）；伴生减载 > 0（顶位内代奇方位）；
 * - 贴地与体量：minY 六组合全 0；8 槽 High 双卡 h/w ⊂ 海桐实测带（w/h 0.79–1.17
 *   ⊂ 族工程带 [0.74, 1.22]——slot-2 宽扁端 2026-10-05 物理轴回调后 1.17 带内
 *   宽端仍全槽最宽，首版 1.35 越带已收口）；slot-0 锚涌现 1.488 ⊂ 锚 1.5 ±10%；
 *   外密内疏（q 分桶内核/外壳保留率比 ≤ 0.55——实测 0.329）；槽间真实差异
 *   （slot-2 ≠ slot-0、皮恒 3180）；canopyDensity 压低 → 叶卡数显著下降（密度场
 *   真实消费）。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildPittosporumGeometry } from '../../../../src/runtime/procedural/tree/pittosporum/pittosporumGeometry';
import type { PittosporumGeometryResult } from '../../../../src/runtime/procedural/tree/pittosporum/pittosporumGeometry';
import {
  PITTOPORUM_CARD_PRESETS,
  PITTOPORUM_SHAPE_PROFILES,
  PITTOPORUM_SLOT0_PROFILE,
} from '../../../../src/runtime/procedural/tree/pittosporum/pittosporumShapeProfile';
import type { PittosporumCardPresetId } from '../../../../src/runtime/procedural/tree/pittosporum/pittosporumShapeProfile';
import {
  assertBarkTopologyAgainstBaseline,
  assertBuildDeterminism,
  assertDualCardAgainstBaseline,
  assertRngLedgerAgainstBaseline,
  loadShrubBaseline,
} from '../../../support/procedural-tree/shrubFamilyHarness';

const ASSET_ID = 'asset_shrub_pittosporum';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** 族级断言期望值唯一源 = 工程基线（T032 阶段二 Step B 迁移——rng 六组合恒等 /
 *  皮面三档经 shrubFamilyHarness 消费，本文件族级数值零硬编码） */
const shrubBaseline = loadShrubBaseline();
/** slot-0 rng 消费恒等数值（Step 3a 探针实测入基线，包裹闭包逐调用计数——任何条件
 *  跳过消费都违约；**三档 × 双卡六组合恒等**：档位只改发射、preset 只进消费后
 *  映射——模块头设计①②③；跨槽/跨 seed 随保留簇数变化（通透 roll 计数 = 候选数——
 *  家族机制） */
const RNG_CALLS_LOCK = shrubBaseline.rngLedger.members.pittosporum!.rngConstantAcrossSixCombos;
/** 皮拓扑面数三档快照（槽间/卡源间恒等——结构性保证；High = 基盖 36 + 基干 288 +
 *  L1 360 + L2 576 + L3 768 + L4 1152；Mid = 36+144+240+384+384〔L4 不发射 + 隔 1
 *  抽 1〕；Low = 36+144+240〔L2–L4 不发射〕） */
const BARK_TRIS_HIGH = shrubBaseline.barkTopology.members.pittosporum!.high;
const BARK_TRIS_MID = shrubBaseline.barkTopology.members.pittosporum!.mid;
const BARK_TRIS_LOW = shrubBaseline.barkTopology.members.pittosporum!.low;
/** slot-0 双卡分项快照（探针实测——密度场〔恒 natural〕存活映射 + blossom 内容路由） */
const LEAF_DEFAULT = 2227;
const LEAF_BLOSSOM = 1361;
const FLOWER_BLOSSOM = 585;
const COMPANION_DROPPED = 281;
/** slot-0 簇位快照（簇级距离抑制 0.16——L4 枝梢密集共位重剔除记档；随 seed 浮动
 *  属家族机制，快照锁 slot-0） */
const CLUSTERS_KEPT = 212;
const CLUSTERS_CULLED = 76;
/** 簇位拓扑总数（L3 48×2 + L4 96×2——末两级聚顶两位） */
const CLUSTER_SITES = 288;
/** slot-0 卡候选账（= 保留簇 212 × K16——簇位 rng 足额消费后丢弃的账目面） */
const CARD_CANDIDATES = 3392;
/** slot-0 通透账快照（双卡共读——骨架/通透不读 preset） */
const CHANNEL_REJECTS = 889;
const GRADIENT_REJECTS = 276;
/** 簇内 K（结构计数类：槽间/卡源间恒等） */
const K_PER_CLUSTER = 16;

const built: PittosporumGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile = PITTOPORUM_SLOT0_PROFILE,
  preset: PittosporumCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): PittosporumGeometryResult {
  const result = buildPittosporumGeometry(mulberry32(seed), profile, level, preset);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

/** 组 1 卡根中点（顶点 0,1 均值 = 烘焙卡根位——簇心径向/花梗抬离判定口径） */
function cardRootMidpoints(result: PittosporumGeometryResult): { x: number; y: number; z: number }[] {
  const card = result.geometry.groups[1]!;
  const pos = result.geometry.getAttribute('position');
  const roots: { x: number; y: number; z: number }[] = [];
  for (let base = card.start; base < card.start + card.count; base += 6) {
    roots.push({
      x: (pos.array[base * 3]! + pos.array[(base + 1) * 3]!) / 2,
      y: (pos.array[base * 3 + 1]! + pos.array[(base + 1) * 3 + 1]!) / 2,
      z: (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]!) / 2,
    });
  }
  return roots;
}

/** 贴地平移自标定（stats 簇心 = 平移前坐标 / 几何卡根 = 平移后——平移真值不可从暴露
 *  面直读；卡根位 = 簇心 + r̂×R 放射〔放射方位全圆对称〕→ 全卡 (rootY − cy) 均值
 *  ≈ 平移量 + 小残差，全树千卡级平均后残差 mm 级——euonymus 对生对自标定同款口径） */
function calibrateShift(result: PittosporumGeometryResult): number {
  const roots = cardRootMidpoints(result);
  const clusters = result.stats.clusters;
  if (roots.length === 0 || clusters.length === 0) return 0;
  // 烘焙序按簇分组对齐（clusterLeaves 逐簇计数）
  let idx = 0;
  let sum = 0;
  let n = 0;
  for (let ci = 0; ci < clusters.length; ci++) {
    for (let k = 0; k < result.stats.clusterLeaves[ci]!; k++) {
      sum += roots[idx]!.y - clusters[ci]!.cy;
      n++;
      idx++;
    }
  }
  return n > 0 ? sum / n : 0;
}

/** 确定性五属性表提取（冻结接口属性集——harness 确定性断言消费面） */
function attrArraysOf(result: PittosporumGeometryResult): Record<string, ArrayLike<number>> {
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
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等、stats 账目全等（default ∥ blossom 双卡各锁——harness 确定性断言）', () => {
    for (const preset of ['default', 'blossom'] as const) {
      const a = buildTracked(SEED0, PITTOPORUM_SLOT0_PROFILE, preset);
      const b = buildTracked(SEED0, PITTOPORUM_SLOT0_PROFILE, preset);
      assertBuildDeterminism(`pittosporum/${preset}`, { attrArrays: attrArraysOf(a), stats: a.stats }, { attrArrays: attrArraysOf(b), stats: b.stats });
    }
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildPittosporumGeometry(mulberry32(SEED0));
    const b = buildTracked(SEED0, PITTOPORUM_SLOT0_PROFILE);
    built.push(a);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 × 三档 rng 消费六组合恒等（基线单源 ${RNG_CALLS_LOCK}——骨架/干/簇位生成不读 preset + 档位只改发射；真流包裹闭包逐调用计数，任何条件跳过消费都违约；轮盘方位公式/花位派生/伴生减载/壳卡身份为零 rng 确定性函数）`, () => {
    const rngCalls: Record<string, number> = {};
    for (const level of LEVELS) {
      for (const preset of ['default', 'blossom'] as const) {
        const stream = mulberry32(SEED0);
        let calls = 0;
        buildPittosporumGeometry(
          () => {
            calls++;
            return stream();
          },
          PITTOPORUM_SLOT0_PROFILE,
          level,
          preset,
        ).geometry.dispose();
        rngCalls[`${level}/${preset}`] = calls;
      }
    }
    assertRngLedgerAgainstBaseline('pittosporum', rngCalls);
  }, 60000);
});

describe('多干丛生骨架（euonymus 同法复制——基盘发射 / 干姿域 / 近地面首分枝 / 四级分级 / 末两级聚顶簇位）', () => {
  it('6 干基盘丛发射：干数 = basalStemCount 6、originR ≤ basalOriginRadius×域上界树高（0.06×1.58）、方位全圆覆盖（max 方位间隙 < π）、rank 长度势差首干 > 末干', () => {
    const { stats } = buildTracked(SEED0);
    const p = PITTOPORUM_SLOT0_PROFILE;
    expect(stats.stems, '干数应 = basalStemCount（多干丛生骨架的拓扑基）').toHaveLength(p.basalStemCount);
    const domainMax = p.heightDomain[0] + p.heightDomain[1]!;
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

  it('干倾角 ⊂ [stemLeanMin, +span] = [7°, 22°] 且群内散布混合（stiff habit 直立-斜出谱——散布 ≥ 域宽 1/4）', () => {
    const { stats } = buildTracked(SEED0);
    const p = PITTOPORUM_SLOT0_PROFILE;
    let min = Infinity;
    let max = -Infinity;
    for (const s of stats.stems) {
      expect(s.leanDeg, `干倾角 ${s.leanDeg} 应 ⊂ 域 [${p.stemLeanMin}, ${p.stemLeanMin + p.stemLeanSpan}]`).toBeGreaterThanOrEqual(p.stemLeanMin);
      expect(s.leanDeg).toBeLessThanOrEqual(p.stemLeanMin + p.stemLeanSpan);
      min = Math.min(min, s.leanDeg);
      max = Math.max(max, s.leanDeg);
    }
    expect(max - min, `干群倾角应散布混合（实测 ${min.toFixed(1)}–${max.toFixed(1)}）`).toBeGreaterThanOrEqual(
      p.stemLeanSpan * 0.25,
    );
  }, 30000);

  it('首过渡近地面分枝：l1AttachYs 恰 6 位（每干一侧枝——ts 0.14 侧位）、挂点 Y ≤ (0.14+0.05)×干长、max(l1AttachYs) < 0.25×涌现树高（vs 乔木挂高段语义）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.l1AttachYs, '首过渡侧枝挂点应每干恰一位').toHaveLength(PITTOPORUM_SLOT0_PROFILE.basalStemCount);
    const tMax = PITTOPORUM_SLOT0_PROFILE.childPlan[0]!.ts[0]! + 0.05; // ts + jitter(±0.05)
    for (let i = 0; i < stats.l1AttachYs.length; i++) {
      const y = stats.l1AttachYs[i]!;
      expect(y, `干 ${i} 首分枝挂点应 > 0`).toBeGreaterThan(0);
      expect(y, `干 ${i} 首分枝挂点 Y 应 ≤ t 上界 ${tMax}×干长（弧长位 ≥ 高度位）`).toBeLessThanOrEqual(
        tMax * stats.stems[i]!.length + 1e-9,
      );
    }
    const result = buildTracked(SEED0);
    result.geometry.computeBoundingBox();
    const h = result.geometry.boundingBox!.max.y - result.geometry.boundingBox!.min.y;
    expect(Math.max(...result.stats.l1AttachYs), `max 首分枝挂点应 < 0.25×树高（近地面分枝——实测 ${Math.max(...result.stats.l1AttachYs).toFixed(3)}/${h.toFixed(3)}）`).toBeLessThan(0.25 * h);
  }, 30000);

  it('枝级展开 [6,12,24,48,96]（childPlan 2/2/2/2 叉）+ 各级平均起径严格递减；基干/L1 ≥ 2、基干/L4 ≥ 8——主次分级可感知判据（osmanthus/euonymus 同款）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.levelBranches, '枝级展开应 = 6 干 × 2/2/2/2 叉').toEqual([6, 12, 24, 48, 96]);
    const radii = stats.levelMeanStartRadius;
    expect(radii).toHaveLength(5);
    for (let i = 0; i < 4; i++) {
      expect(radii[i]!, `级 ${i} 均起径应大于级 ${i + 1}`).toBeGreaterThan(radii[i + 1]!);
    }
    expect(radii[0]! / radii[1]!, '基干/L1 起径比应 ≥ 2（粗干细枝）').toBeGreaterThanOrEqual(2);
    expect(radii[0]! / radii[4]!, '基干/L4 起径比应 ≥ 8').toBeGreaterThanOrEqual(8);
  }, 30000);

  it(`末两级聚顶簇位：cluster level 全 ⊂ {L3, L4} 且两级均有实挂（实测 L3 96 全保 / L4 116——簇抑制 0.16 下 L4 枝梢密集共位重剔除记档）；簇账守恒 保留 ${CLUSTERS_KEPT} + 剔除 ${CLUSTERS_CULLED} = 簇位 ${CLUSTER_SITES}`, () => {
    const { stats } = buildTracked(SEED0);
    const l4 = stats.clusters.filter((c) => c.level === 3).length;
    const l3 = stats.clusters.filter((c) => c.level === 2).length;
    expect(l3 + l4, '保留簇应全部挂末两级（L3 次级 / L4 末级）').toBe(stats.clusters.length);
    expect(l3, 'L3 次级簇应实挂').toBeGreaterThan(30);
    expect(l4, 'L4 末级簇应实挂').toBeGreaterThan(30);
    expect(stats.clusters.length + stats.clustersCulled).toBe(
      stats.levelBranches[3]! * PITTOPORUM_SLOT0_PROFILE.clustersL3 + stats.levelBranches[4]! * PITTOPORUM_SLOT0_PROFILE.clustersL4,
    );
    expect(stats.clusters.length + stats.clustersCulled, '簇位总数应 = 288（L3 48×2 + L4 96×2 聚顶两位）').toBe(CLUSTER_SITES);
    expect(stats.clusters.length, `保留簇快照应 = ${CLUSTERS_KEPT}（探针实测——随 seed 浮动属家族机制，快照锁 slot-0）`).toBe(CLUSTERS_KEPT);
    expect(stats.clustersCulled).toBe(CLUSTERS_CULLED);
  }, 30000);

  it('簇-挂点绑定：簇中心 = 挂点位逐位重合（贴枝语义）；簇方向 = 单位向量；簇间间隙 ≥ clusterMinSeparation×(ri+rj) 下界（浮点容差）；r̂ 均值 ≥ 0.7（代带平摊——实测 0.803）；clusterLeafMax ≤ K16', () => {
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
    expect(minRatio, '近邻簇对最小间距比应 ≥ clusterMinSeparation 0.16 下界（距离抑制的存活不变量）').toBeGreaterThanOrEqual(
      PITTOPORUM_SLOT0_PROFILE.clusterMinSeparation - 1e-6,
    );
    expect(stats.cardRhat).toHaveLength(stats.leafCards + stats.flowerCards);
    const rhatMean = stats.cardRhat.reduce((s, r) => s + r, 0) / stats.cardRhat.length;
    expect(rhatMean, '存活卡 r̂ 均值应 ≥ 0.7（代带映射平摊）').toBeGreaterThanOrEqual(0.7);
    expect(stats.clusterLeafMax, '逐簇烘焙卡数应 ≤ K16').toBeLessThanOrEqual(K_PER_CLUSTER);
  }, 30000);
});

describe('双卡骨架一致性与分源（D19.2 presetSplitsGeometry——default 叶轮盘 ∥ blossom 花相：花位置换 + 伴生减载）', () => {
  it('双卡皮组逐位相等：组 0 position X/Z 逐位一致 + Y 恒差单一贴地平移常量 + 簇位表/通道表/候选数/通透账全等（骨架/干/簇位生成不读 preset——皮 3180 跨卡恒等的几何侧保证）', () => {
    const d = buildTracked(SEED0, PITTOPORUM_SLOT0_PROFILE, 'default');
    const b = buildTracked(SEED0, PITTOPORUM_SLOT0_PROFILE, 'blossom');
    const g0 = d.geometry.groups[0]!;
    expect(g0.count, '双卡皮组顶点数应恒等（同拓扑）').toBe(b.geometry.groups[0]!.count);
    expect(g0.count / 3, '皮面跨卡恒等 3180（bark 不读 preset）').toBe(BARK_TRIS_HIGH);
    const sliceOf = (attr: string, result: PittosporumGeometryResult): number[] => {
      const a = result.geometry.getAttribute(attr);
      return Array.from(a.array.slice(g0.start * a.itemSize, (g0.start + g0.count) * a.itemSize) as ArrayLike<number>);
    };
    for (const attr of ['normal', 'uv'] as const) {
      expect(sliceOf(attr, d)).toEqual(sliceOf(attr, b));
    }
    // position：X/Z 逐位相等 + Y 恒差单一常量（贴地平移差——两卡 minY 由不同卡集决定，
    // 平移量可差数 mm；骨架同源的可断言口径 = X/Z 逐位 + Y 单常量——euonymus 同款）
    const pd = sliceOf('position', d);
    const pb = sliceOf('position', b);
    expect(pd).toHaveLength(pb.length);
    const yOffset = pb[1]! - pd[1]!;
    for (let i = 0; i < pd.length; i += 3) {
      expect(pd[i]!, `皮组 X 应逐位相等（顶点 ${i / 3}）`).toBe(pb[i]!);
      expect(pd[i + 2]!, `皮组 Z 应逐位相等（顶点 ${i / 3}）`).toBe(pb[i + 2]!);
      expect(pb[i + 1]! - pd[i + 1]!, `皮组 Y 差应恒 = 单一贴地平移常量 ${yOffset}`).toBeCloseTo(yOffset, 6);
    }
    expect(Math.abs(yOffset), '双卡贴地平移差应 ≤ 30mm（卡集差异的 minY 读数量级域）').toBeLessThanOrEqual(0.03);
    expect(b.stats.clusters).toEqual(d.stats.clusters);
    expect(b.stats.clustersCulled).toBe(d.stats.clustersCulled);
    expect(b.stats.channels).toEqual(d.stats.channels);
    expect(b.stats.cardCandidates).toBe(d.stats.cardCandidates);
    expect(b.stats.channelRejects, '通透账应跨卡恒等（骨架/通透不读 preset）').toBe(d.stats.channelRejects);
    expect(b.stats.gradientRejects).toBe(d.stats.gradientRejects);
    expect(b.stats.stems).toEqual(d.stats.stems);
  }, 30000);

  it(`卡组分源生效 + 对账不变量：default 轮盘 ${LEAF_DEFAULT} ≠ blossom 伴生叶 ${LEAF_BLOSSOM} + 花簇 ${FLOWER_BLOSSOM}（内容路由分源几何）；default.leafCards = blossom.leafCards + flowerCards + companionDropped（${LEAF_BLOSSOM}+${FLOWER_BLOSSOM}+${COMPANION_DROPPED} = ${LEAF_DEFAULT}——伴生减载对账不变量）；default flowerCards/companionDropped 恒 0；双卡 geometry position 数组互异`, () => {
    const d = buildTracked(SEED0, PITTOPORUM_SLOT0_PROFILE, 'default');
    const b = buildTracked(SEED0, PITTOPORUM_SLOT0_PROFILE, 'blossom');
    expect(d.stats.leafCards, 'default 卡人口应 = 探针快照 2227（全轮盘）').toBe(LEAF_DEFAULT);
    expect(d.stats.flowerCards, 'default 零花簇卡（常绿叶态身份卡）').toBe(0);
    expect(d.stats.companionDropped, 'default 零减载').toBe(0);
    expect(b.stats.leafCards, 'blossom 伴生叶应 = 快照 1361').toBe(LEAF_BLOSSOM);
    expect(b.stats.flowerCards, 'blossom 花簇卡应 = 快照 585（顶位外代置换）').toBe(FLOWER_BLOSSOM);
    expect(b.stats.companionDropped, 'blossom 伴生减载应 = 快照 281（顶位内代奇方位）').toBe(COMPANION_DROPPED);
    expect(
      b.stats.leafCards + b.stats.flowerCards + b.stats.companionDropped,
      '对账不变量：default 轮盘 = blossom 伴生 + 花簇 + 减载（同存活集 + 同掩码 + 路由零 rng 的守恒）',
    ).toBe(d.stats.leafCards);
    expect(d.stats.barkTriangles + d.stats.leafTriangles, 'default 总面应 = 3180 + 2227×2').toBe(BARK_TRIS_HIGH + LEAF_DEFAULT * 2);
    expect(b.stats.barkTriangles + b.stats.leafTriangles + b.stats.flowerTriangles, 'blossom 总面应 = 3180 + (1361+585)×2').toBe(
      BARK_TRIS_HIGH + (LEAF_BLOSSOM + FLOWER_BLOSSOM) * 2,
    );
    expect(d.geometry.getAttribute('position').array).not.toEqual(b.geometry.getAttribute('position').array);
    // 双卡互异守恒族级断言（皮跨卡恒等 + 互异 + parity——基线单源）
    assertDualCardAgainstBaseline('pittosporum', {
      barkDefault: d.stats.barkTriangles,
      barkAlt: b.stats.barkTriangles,
      totalDefault: d.stats.barkTriangles + d.stats.leafTriangles,
      totalAlt: b.stats.barkTriangles + b.stats.leafTriangles + b.stats.flowerTriangles,
      positionsDiffer: true, // 上行 expect 已证互异（互异证据 → 族级守恒面）
    });
  }, 30000);

  it(`通透账守恒：存活 = 候选 ${CARD_CANDIDATES} − 通道 ${CHANNEL_REJECTS} − 密度场 ${GRADIENT_REJECTS}（恒 natural 密度场——双卡共读；候选 = 保留簇 212 × K16）`, () => {
    for (const preset of ['default', 'blossom'] as const) {
      const r = buildTracked(SEED0, PITTOPORUM_SLOT0_PROFILE, preset);
      expect(r.stats.cardCandidates, `${preset} 卡候选应 = 保留簇 212 × K16`).toBe(CARD_CANDIDATES);
      expect(r.stats.channelRejects, `${preset} 通道剔卡应 = 快照 889（双卡共读——骨架同源）`).toBe(CHANNEL_REJECTS);
      expect(r.stats.gradientRejects, `${preset} 密度场剔卡应 = 快照 276`).toBe(GRADIENT_REJECTS);
      expect(
        r.stats.leafCards + r.stats.flowerCards + r.stats.companionDropped,
        `${preset} 通透账应守恒（存活+减载 = 候选 − 通道 − 密度场）`,
      ).toBe(r.stats.cardCandidates - r.stats.channelRejects - r.stats.gradientRejects);
    }
  }, 30000);

  it('PITTOPORUM_CARD_PRESETS schema 封闭：两卡键恰 envelopeType + shearedSurface、剪切面组恰三参数全零 ⊂ [0, 1)（无任何结构计数/候选数字段——K 不进卡分源表 = 双卡 rng 恒等的结构性保证）+ 两卡源包络恒 natural（花相类 preset 经卡内容分源不改包络——shrub 契约 doc 泛化句 014.2 消费实证）', () => {
    expect(Object.keys(PITTOPORUM_CARD_PRESETS).sort()).toEqual(['blossom', 'default']);
    for (const id of ['default', 'blossom'] as const) {
      const sw = PITTOPORUM_CARD_PRESETS[id];
      expect(Object.keys(sw).sort(), `${id} 卡分源开关键应封闭`).toEqual(['envelopeType', 'shearedSurface']);
      expect(sw.envelopeType, `${id} 包络应恒 natural（卡内容分源不改包络）`).toBe('natural');
      expect(Object.keys(sw.shearedSurface).sort(), `${id} 剪切面组键应封闭`).toEqual([
        'shearCenterRatio',
        'shearFuzz',
        'shearRadiusRatio',
      ]);
      for (const v of Object.values(sw.shearedSurface)) {
        expect(v, `${id} 剪切面数值应为零占位 ⊂ [0, 1)——任何 ≥1 整数计数（K/簇位/干数）进表即红`).toBeGreaterThanOrEqual(0);
        expect(v).toBeLessThan(1);
        expect(v, `${id} 零占位（clipped 专路不实现）`).toBe(0);
      }
    }
  }, 30000);
});

describe('组序与结构计数（D15 恰 2 组 + 三档皮拓扑快照 + 零果字段 + 两卡种分项账；皮面三档数值经 harness 基线单源）', () => {
  it('恰 2 组（皮 0 / 卡 1——materialIndex 契约序）+ 皮拓扑三档快照（基线单源——槽间/卡源间恒等）+ 组账守恒（组 0 = 纯皮、组 1 = (轮盘+花簇) × 2）', () => {
    const barkByLevel = { high: 0, mid: 0, low: 0 } as Record<ProceduralLevel, number>;
    for (const level of LEVELS) {
      for (const preset of ['default', 'blossom'] as const) {
        const r = buildTracked(SEED0, PITTOPORUM_SLOT0_PROFILE, preset, level);
        expect(r.geometry.groups, `${level}/${preset} 应恰 2 组（D15 免组膨胀）`).toHaveLength(2);
        expect(r.geometry.groups[0]!.materialIndex).toBe(0);
        expect(r.geometry.groups[1]!.materialIndex).toBe(1);
        if (preset === 'default') barkByLevel[level] = r.stats.barkTriangles;
        expect(r.geometry.groups[0]!.count / 3, `${level}/${preset} 组 0 三角 = 纯皮拓扑`).toBe(r.stats.barkTriangles);
        expect(
          r.geometry.groups[1]!.count / 3,
          `${level}/${preset} 组 1 三角 = (轮盘 + 花簇) × 2`,
        ).toBe((r.stats.leafCards + r.stats.flowerCards) * 2);
      }
    }
    assertBarkTopologyAgainstBaseline('pittosporum', barkByLevel);
  }, 60000);

  it('零果字段（果不建模裁定 5——非观果被叶遮 [5] + 栽培结实率低 [1]：果卡线候选第三数据点记档归族门）+ 花账两卡种分项存在（flowerCards/flowerTriangles/companionDropped）', () => {
    const { stats } = buildTracked(SEED0);
    expect(
      Object.keys(stats).filter((k) => k.toLowerCase().includes('fruit')),
      '果账字段应不存在（果不建模）',
    ).toHaveLength(0);
    for (const key of ['flowerCards', 'flowerTriangles', 'companionDropped'] as const) {
      expect(stats[key], `花账分项 ${key} 应存在（两卡种分项——冻结接口 8）`).toBeDefined();
    }
    expect(stats.leafCards, '轮盘叶卡应存在（卡组主体）').toBeGreaterThan(0);
  }, 30000);
});

describe('uv 三域契约与顶点属性（冻结接口 1/2/3/4——叶轮盘 [0.0,2.97] ∥ 花簇 [3.0,5.95] ∥ 皮 [6.0,6.97]，域阈值 3.0/6.0；轮盘卡 u = 横向空间坐标 ∥ 花簇卡 u = 逐卡相位）', () => {
  /** 6 顶点卡横向空间坐标期望布局（emitCard 顶点流 r0 r1 t1 | r0 t1 t0——r0 左缘 0 / r1·t1 右缘 1 / t0 左缘 0） */
  const U_LAYOUT = [0, 1, 1, 0, 1, 0] as const;
  it('blossom High 卡组按 v 分流：叶轮盘块 v ⊂ [0.0, 2.97] + u = 横向空间坐标 {0,1} 布局；花簇块 v ⊂ [3.0, 5.95] + u = 逐卡相位（6 顶点同值 = aLeafRand）；域间隙 (2.97,3.0)/(5.95,6.0) 零几何；卡内 v 根→尖单调；块计数 = 两卡种分项；皮组 v ⊂ [6.0, 6.97]', () => {
    const result = buildTracked(SEED0, PITTOPORUM_SLOT0_PROFILE, 'blossom');
    const uv = result.geometry.getAttribute('uv');
    const rand = result.geometry.getAttribute('aLeafRand');
    const card = result.geometry.groups[1]!;
    let leafBlocks = 0;
    let flowerBlocks = 0;
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const vRoot = uv.array[base * 2 + 1]!;
      const vTip = uv.array[(base + 2) * 2 + 1]!;
      if (vTip <= vRoot) bad++; // 卡内 v 根→尖单调（两卡种同律）
      const isFlower = vRoot >= 3.0;
      const cardRand = rand.array[base]!;
      for (let k = 0; k < 6; k++) {
        const u = uv.array[(base + k) * 2]!;
        const v = uv.array[(base + k) * 2 + 1]!;
        if (rand.array[base + k]! !== cardRand || cardRand < 0 || cardRand >= 1) bad++; // aLeafRand 同卡同值 ∈ [0,1)
        if (isFlower) {
          if (v < 3.0 - 1e-6 || v > 5.95 + 1e-6) bad++; // 花簇域
          if (Math.abs(u - cardRand) > 1e-9) bad++; // u = 逐卡相位（与 aLeafRand 同源）
        } else {
          if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) bad++; // 叶轮盘域
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++; // u = 横向空间坐标布局
        }
      }
      if (isFlower) flowerBlocks++;
      else leafBlocks++;
    }
    expect(bad, '卡组三域/u 语义/aLeafRand 契约应全量成立（任何域间隙或语义混用即红）').toBe(0);
    expect(leafBlocks, '叶轮盘块计数应 = stats.leafCards').toBe(result.stats.leafCards);
    expect(flowerBlocks, '花簇块计数应 = stats.flowerCards').toBe(result.stats.flowerCards);
    const bark = result.geometry.groups[0]!;
    let barkVerts = 0;
    let barkBad = 0;
    for (let i = bark.start; i < bark.start + bark.count; i++) {
      const v = uv.array[i * 2 + 1]!;
      if (v < 6.0 - 1e-6 || v > 6.97 + 1e-6) barkBad++;
      barkVerts++;
    }
    expect(barkVerts, '皮组顶点数应 = 皮面 × 3').toBe(result.stats.barkTriangles * 3);
    expect(barkBad, '皮组 v 应全 ⊂ [6.0, 6.97]（逐管归一弧长域——与卡域阈值 6.0 严格隔离）').toBe(0);
  }, 30000);

  it('default High 卡组全叶轮盘域（零花簇块——default 零花卡）', () => {
    const result = buildTracked(SEED0, PITTOPORUM_SLOT0_PROFILE, 'default');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) bad++;
      }
    }
    expect(bad, 'default 卡组应全 ⊂ 叶轮盘域 [0.0, 2.97]').toBe(0);
  }, 30000);

  it('aLeafRand ∈ [0,1) / aBend 卡内根→尖非降（两卡种同公式同常数——卡组风动顶点契约）/ 皮组恒 0；aSeed 几何零提供（实例级归 Runtime/D20.4）+ 无 aCrownQ（3c 域）+ 属性集恰五属性（merge 一致性）', () => {
    const result = buildTracked(SEED0, PITTOPORUM_SLOT0_PROFILE, 'blossom');
    const bend = result.geometry.getAttribute('aBend');
    const rand = result.geometry.getAttribute('aLeafRand');
    const card = result.geometry.groups[1]!;
    let badBend = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (bend.array[base]! > bend.array[base + 2]! + 1e-9) badBend++;
    }
    expect(badBend, '卡内 aBend 应根→尖非降').toBe(0);
    const count = result.geometry.getAttribute('position').count;
    let badRand = 0;
    for (let i = 0; i < count; i++) {
      if (rand.array[i]! < 0 || rand.array[i]! >= 1) badRand++;
    }
    expect(badRand, 'aLeafRand 应 ∈ [0,1)').toBe(0);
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
});

describe('轮盘簇组织（挂点律差分的簇内侧——2 代 × 8 放射方位 / 代带 r̂ 分离 / 外倾放射；贴地平移自标定口径——stats 簇心平移前 / 几何卡平移后）', () => {
  /** default/blossom High 全烘焙卡按簇分组（烘焙序 = 候选序 = 簇序——clusterLeaves 逐簇计数对齐） */
  function clusterCards(result: PittosporumGeometryResult) {
    const card = result.geometry.groups[1]!;
    const pos = result.geometry.getAttribute('position');
    const mids: { x: number; y: number; z: number; tipX: number; tipY: number; tipZ: number }[] = [];
    for (let base = card.start; base < card.start + card.count; base += 6) {
      mids.push({
        x: (pos.array[base * 3]! + pos.array[(base + 1) * 3]!) / 2,
        y: (pos.array[base * 3 + 1]! + pos.array[(base + 1) * 3 + 1]!) / 2,
        z: (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]!) / 2,
        tipX: pos.array[(base + 5) * 3]!,
        tipY: pos.array[(base + 5) * 3 + 1]!,
        tipZ: pos.array[(base + 5) * 3 + 2]!,
      });
    }
    const groups: { ci: number; cards: typeof mids; rhats: number[] }[] = [];
    let idx = 0;
    for (let ci = 0; ci < result.stats.clusterLeaves.length; ci++) {
      const n = result.stats.clusterLeaves[ci]!;
      groups.push({ ci, cards: mids.slice(idx, idx + n), rhats: result.stats.cardRhat.slice(idx, idx + n) });
      idx += n;
    }
    return groups;
  }

  it('卡根位自簇心径向组织：全卡（卡根 − 簇心）距离 / 簇半径 ⊂ [0.3, 1.8]（r̂ ∈ [0.588,1.0] × 放射展开 + 自标定平移补偿——轮盘放射读向：既不坐簇心也不超簇壳）', () => {
    const result = buildTracked(SEED0);
    const shift = calibrateShift(result);
    const groups = clusterCards(result);
    let bad = 0;
    let checked = 0;
    for (const g of groups) {
      const c = result.stats.clusters[g.ci]!;
      for (const card of g.cards) {
        const d = Math.hypot(card.x - c.cx, card.y - c.cy - shift, card.z - c.cz);
        const ratio = d / c.radius;
        if (ratio < 0.3 || ratio > 1.8) bad++;
        checked++;
      }
    }
    expect(checked, '全烘焙卡应参与径向组织断言').toBe(result.stats.leafCards + result.stats.flowerCards);
    expect(bad, '卡根位应 ⊂ 簇心径向带 [0.3, 1.8]×簇半径（放射轮序组织）').toBe(0);
  }, 30000);

  it('外倾放射：卡尖方向 × (卡根 − 簇心) 点积 > 0 的卡占比 ≥ 95%（卡尖恒指簇外——「叶自簇心向外放射生长」读向，wobble 容差）', () => {
    const result = buildTracked(SEED0);
    const shift = calibrateShift(result);
    const groups = clusterCards(result);
    let outward = 0;
    let total = 0;
    for (const g of groups) {
      const c = result.stats.clusters[g.ci]!;
      for (const card of g.cards) {
        const rx = card.x - c.cx;
        const ry = card.y - c.cy - shift;
        const rz = card.z - c.cz;
        const tx = card.tipX - card.x;
        const ty = card.tipY - card.y;
        const tz = card.tipZ - card.z;
        if (rx * tx + ry * ty + rz * tz > 0) outward++;
        total++;
      }
    }
    expect(outward / total, `外倾放射占比应 ≥ 95%（实测 ${(100 * outward / total).toFixed(1)}%——放射轮序身份信号）`).toBeGreaterThanOrEqual(0.95);
  }, 30000);

  it('两代组织：cardRhat 全 ⊂ [0.55, 1.0]（内代带 [0.588,0.72] / 外代带 [0.886,1.0] 的映射域）；密簇（≥10 卡）双代并挂（min ≤ 0.72 且 max ≥ 0.85——二年生两代叶轮盘 [1][2] 的存活面）', () => {
    const result = buildTracked(SEED0);
    const groups = clusterCards(result);
    let bad = 0;
    let denseChecked = 0;
    for (const r of result.stats.cardRhat) {
      if (r < 0.55 || r > 1.0) bad++;
    }
    for (const g of groups) {
      if (g.rhats.length < 10) continue;
      denseChecked++;
      expect(Math.min(...g.rhats), `簇 ${g.ci} 内代应并挂（min r̂ ≤ 内带上界 0.72）`).toBeLessThanOrEqual(0.72);
      expect(Math.max(...g.rhats), `簇 ${g.ci} 外代应并挂（max r̂ ≥ 外带下界 0.85）`).toBeGreaterThanOrEqual(0.85);
    }
    expect(bad, 'r̂ 应全 ⊂ 代带映射域 [0.55, 1.0]').toBe(0);
    expect(denseChecked, '密簇样本应充足（≥10 卡簇）').toBeGreaterThanOrEqual(20);
  }, 30000);
});

describe('blossom 花位结构（顶位子集 + 花梗抬离 + 伴生减载——「terminal umbels」[4][5] + 轮盘托花 Spec §4）', () => {
  it('花簇卡仅挂顶位簇：亚顶位簇全叶轮盘域块（v<3）、顶位簇承载花簇块；花簇卡数 ≤ 顶位簇 × 每代方位数（K/2 = 8）', () => {
    const result = buildTracked(SEED0, PITTOPORUM_SLOT0_PROFILE, 'blossom');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    const clusters = result.stats.clusters;
    let vOff = 0; // 组内顶点偏移（每卡 6 顶点——块序 → 顶点序）
    let tipClustersWithFlower = 0;
    for (let ci = 0; ci < clusters.length; ci++) {
      let flowerBlocks = 0;
      for (let k = 0; k < result.stats.clusterLeaves[ci]!; k++) {
        const vRoot = uv.array[(card.start + vOff) * 2 + 1]!;
        if (vRoot >= 3.0) flowerBlocks++;
        vOff += 6;
      }
      if (!clusters[ci]!.tip) {
        expect(flowerBlocks, `亚顶位簇 ${ci} 应零花簇块（花位 = 顶位子集——terminal umbels）`).toBe(0);
      } else if (flowerBlocks > 0) {
        tipClustersWithFlower++;
      }
    }
    expect(result.stats.flowerCards, '花簇卡应 > 0（blossom 相）').toBeGreaterThan(0);
    expect(tipClustersWithFlower, '有花簇卡的簇应为顶位簇').toBeGreaterThan(0);
    const tipCount = clusters.filter((c) => c.tip).length;
    expect(result.stats.flowerCards, '花簇卡数应 ≤ 顶位簇 × 8（外代置换上限）').toBeLessThanOrEqual(tipCount * 8);
  }, 30000);

  it('花梗抬离：花簇卡根中点沿簇切向分量 ⊂ [0.005, 0.035]（花梗 1–2cm [1][2] 中位 1.5cm 的抬离读向——轮盘托花 + 跨面共位 z-fighting 消除；自标定平移补偿）', () => {
    const result = buildTracked(SEED0, PITTOPORUM_SLOT0_PROFILE, 'blossom');
    const shift = calibrateShift(result);
    const card = result.geometry.groups[1]!;
    const pos = result.geometry.getAttribute('position');
    const uv = result.geometry.getAttribute('uv');
    const clusters = result.stats.clusters;
    let vOff = 0; // 组内顶点偏移（每卡 6 顶点）
    let bad = 0;
    let checked = 0;
    for (let ci = 0; ci < clusters.length; ci++) {
      const c = clusters[ci]!;
      for (let k = 0; k < result.stats.clusterLeaves[ci]!; k++) {
        const base = card.start + vOff;
        vOff += 6;
        const vRoot = uv.array[base * 2 + 1]!;
        if (vRoot >= 3.0) {
          const mx = (pos.array[base * 3]! + pos.array[(base + 1) * 3]!) / 2 - c.cx;
          const my = (pos.array[base * 3 + 1]! + pos.array[(base + 1) * 3 + 1]!) / 2 - c.cy - shift;
          const mz = (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]!) / 2 - c.cz;
          const along = mx * c.dirX + my * c.dirY + mz * c.dirZ;
          if (along < 0.005 || along > 0.035) bad++;
          checked++;
        }
      }
    }
    expect(checked, '花簇卡样本应 = stats.flowerCards').toBe(result.stats.flowerCards);
    expect(bad, '花卡沿簇切向抬离应 ⊂ [5mm, 35mm]（花梗 1.5cm 中位带）').toBe(0);
  }, 30000);
});

describe('贴地契约、体量带与参数面（8 槽 × 双卡实测带对账）', () => {
  it('minY 三档 × 双卡六组合全 0（底部中心原点——贴地平移语义不随档与卡源变化）', () => {
    for (const level of LEVELS) {
      for (const preset of ['default', 'blossom'] as const) {
        const r = buildTracked(SEED0, PITTOPORUM_SLOT0_PROFILE, preset, level);
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 60000);

  it('8 槽 High 双卡 h ⊂ [1.0, 2.35] / w ⊂ [0.85, 2.20]（海桐实测带——体量偏高段 8 槽设计域的涌现读数：slot-4 ≈1.08 小体量端 / slot-3 2.29 偏丛主导干涌现位；声明面归 3c）；w/h ⊂ 族工程带（回调轮 2026-10-05 后实测 0.79–1.17——slot-2 宽扁端物理轴回调〔stemLean 10–26°/stemCurve 0.36〕后 1.17 带内宽端仍全槽最宽，首版 1.35 越带已收口）；slot-0 锚 default 涌现 1.488 ⊂ 锚 1.5 ±10%；皮拓扑跨槽恒等（harness 族级断言——基线单源）', () => {
    const [whMin, whMax] = shrubBaseline.whBand.familyBand;
    const barkHighBySlot: number[] = [];
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'blossom'] as const) {
        const r = buildTracked(
          morphSeedOf(ASSET_ID, slot),
          PITTOPORUM_SHAPE_PROFILES[Math.min(slot, PITTOPORUM_SHAPE_PROFILES.length - 1)]!,
          preset,
        );
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        const h = b.max.y - b.min.y;
        const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
        expect(h, `slot-${slot} ${preset} 涌现高应 ⊂ 海桐实测带 [1.0, 2.35]`).toBeGreaterThanOrEqual(1.0);
        expect(h).toBeLessThanOrEqual(2.35);
        expect(w, `slot-${slot} ${preset} 涌现宽应 ⊂ 海桐实测带 [0.85, 2.20]`).toBeGreaterThanOrEqual(0.85);
        expect(w).toBeLessThanOrEqual(2.2);
        expect(w / h, `slot-${slot} ${preset} w/h 应 ⊂ 族工程带 [${whMin}, ${whMax}]（slot-2 回调后 1.17 带内宽端）`).toBeGreaterThanOrEqual(whMin);
        expect(w / h).toBeLessThanOrEqual(whMax);
        expect(r.stats.barkTriangles, `slot-${slot} ${preset} 皮拓扑应跨槽恒等 ${BARK_TRIS_HIGH}（结构计数类）`).toBe(BARK_TRIS_HIGH);
        if (preset === 'default') barkHighBySlot.push(r.stats.barkTriangles);
      }
    }
    assertBarkTopologyAgainstBaseline('pittosporum', { high: BARK_TRIS_HIGH, mid: BARK_TRIS_MID, low: BARK_TRIS_LOW }, barkHighBySlot);
    const anchor = buildTracked(SEED0);
    anchor.geometry.computeBoundingBox();
    const h0 = anchor.geometry.boundingBox!.max.y - anchor.geometry.boundingBox!.min.y;
    expect(h0, 'slot-0 default 涌现树高应 ⊂ 锚 1.5 ±10% 宽带（实测 1.488——STEM_RISE_BOOST 0.74 探针校准对锚）').toBeGreaterThanOrEqual(1.35);
    expect(h0).toBeLessThanOrEqual(1.65);
  }, 60000);

  it('外密内疏：内核（q<0.4）保留率显著低于外壳（q>0.6）（丛发射椭球密度场——实测内核 0.30 vs 外壳 0.91）', () => {
    const { stats } = buildTracked(SEED0);
    const innerCand = stats.qCandidates[0]! + stats.qCandidates[1]!;
    const innerSurv = stats.qSurvived[0]! + stats.qSurvived[1]!;
    const shellCand = stats.qCandidates[3]! + stats.qCandidates[4]!;
    const shellSurv = stats.qSurvived[3]! + stats.qSurvived[4]!;
    expect(innerCand, '内核应有候选卡').toBeGreaterThan(20);
    const innerRet = innerSurv / innerCand;
    const shellRet = shellSurv / shellCand;
    expect(shellRet, '外壳保留率应 ≥ 0.5（密生档）').toBeGreaterThanOrEqual(0.5);
    expect(innerRet / shellRet, `内核/外壳保留率比应 ≤ 0.55（实测 ${(innerRet / shellRet).toFixed(3)}——外密内疏）`).toBeLessThanOrEqual(0.55);
  }, 30000);

  it('槽间真实差异（slot-2 卡人口 ≠ slot-0、皮恒 3180）+ 双卡分源跨槽成立（blossom 对账不变量逐槽守恒）', () => {
    const s0 = buildTracked(SEED0);
    const s2 = buildTracked(morphSeedOf(ASSET_ID, 2), PITTOPORUM_SHAPE_PROFILES[2]!);
    expect(s2.geometry.groups[0]!.count, '槽路由后皮拓扑仍恒等').toBe(s0.geometry.groups[0]!.count);
    expect(s2.stats.leafCards, '槽间卡人口应真实差异（slot-2 宽扁开展端 ≠ slot-0——非伪差异）').not.toBe(s0.stats.leafCards);
    const s2b = buildTracked(morphSeedOf(ASSET_ID, 2), PITTOPORUM_SHAPE_PROFILES[2]!, 'blossom');
    expect(
      s2b.stats.leafCards + s2b.stats.flowerCards + s2b.stats.companionDropped,
      'blossom 对账不变量应逐槽守恒（路由零 rng 的结构性保证）',
    ).toBe(s2.stats.leafCards);
  }, 60000);

  it('canopyDensity 压低 → 叶卡数显著下降（同 seed 同拓扑，密度场真实消费——恒 natural 无键控的干净路径）', () => {
    const base = buildTracked(SEED0);
    const sparse = buildTracked(SEED0, { ...PITTOPORUM_SLOT0_PROFILE, canopyDensity: 0.25 });
    expect(sparse.stats.barkTriangles, '皮拓扑不受密度影响').toBe(base.stats.barkTriangles);
    expect(sparse.stats.leafCards, '密度压低 0.94→0.25 应显著降轮盘卡（< 50%）').toBeLessThan(base.stats.leafCards * 0.5);
  }, 30000);
});
