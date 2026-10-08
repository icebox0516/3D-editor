/**
 * tests/runtime/procedural/tree/viburnumStructure.test.ts —— 珊瑚树多干丛生骨架
 * 结构真实性测试（T014.3 Step 3a；**T032 阶段二 Step B 迁移：族级断言走
 * shrubFamilyHarness**——rng 六组合恒等 / 皮面三档 / 确定性 / 双卡互异守恒期望值
 * 唯一源 = docs/procedural-assets/baselines/shrub-engineering-baseline.json；数值锚为
 * 珊瑚树自己的 Step 3a 探针实测〔2026-10-06〕；**灌木族第三成员 +
 * 定稿后首个纯消费成员 + 对生叶对列卡同语言第二成员 + 三域卡组第三数据点 + 圆锥
 * 序卡跨族第二消费者**的断言面）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildViburnumGeometry 消费扩展 stats；资产
 * 入口契约〔asset_shrub_viburnum.asset〕归 3c 合并后——本文件锁「结构怎么长」）：
 * - 确定性：同 seed + 同 profile + 同 preset 两次构建 → 全属性逐位相等、stats 全等
 *   （default/blossom 双卡各锁）；profile 缺省 = slot-0 显式传入逐位一致；
 * - **双卡 rng 消费恒等（profile 模块头设计①②③的测试锁）**：slot-0 三档 × 双卡
 *   六组合 rng 消费次数全等 **28439**（骨架/干/枝/簇位生成不读 preset；preset 只进
 *   「消费后映射」〔default 全对列叶卡 ∥ blossom L4 末级满门圆锥序 + 裸枝内浓外稀〕
 *   ；档位只改发射、省略不省略消费）；
 * - **多干丛生骨架（euonymus 同法复制——4 干基盘丛发射）**：干数 = basalStemCount
 *   4、originR ≤ basalOriginRadius×域上界树高、方位全圆覆盖、rank 长度势差首干 >
 *   末干；干倾角 ⊂ [5°, 20°] 且散布混合（Dense/Erect 挺直谱）；**首过渡近地面分枝**
 *   （childPlan[0].ts 0.16——挂点 Y ≤ 0.21×干长、max < 0.25×涌现树高）；枝级展开
 *   [4,8,16,32,64] + 各级平均起径严格递减（基干/L1 ≥ 2、基干/L4 ≥ 8）；末两级
 *   **整枝均匀**簇位实挂（L3 128 全保 / L4 122/256——簇抑制 0.14 下 L4 内段簇位与
 *   L3 外段共位让位记档）+ 簇账守恒（保留 250 + 剔除 134 = 簇位 384）；簇中心 =
 *   挂点位（贴枝）；簇间间隙 ≥ clusterMinSeparation 下界；r̂ 均值 ≥ 0.7（实测
 *   0.789）；
 * - **双卡骨架一致性与分源（D19.2 presetSplitsGeometry——骨架共享 rng 恒等）**：
 *   皮组 X/Z 逐位相等 + Y 恒差单一贴地平移常量 + 簇位/通道/候选/通透账全等（**皮
 *   2296 跨卡恒等——bark 不读 preset 的结构性保证**）；卡组分源生效（default 1546
 *   全对列叶卡 ≠ blossom 786+747；**对账不变量：default.leafCards = blossom.
 *   leafCards + blossom.flowerCards + blossom.bareDropped〔= 786+747+13〕**）；
 *   VIBURNUM_CARD_PRESETS schema 封闭 + 两卡源包络恒 natural（014.3 待裁决位 5
 *   无 clipped）；
 * - 组序恰 2（D15：皮 0 / 卡 1）+ 皮拓扑三档快照 2296/840/328 + 组账守恒；**零果
 *   字段**（果不建模裁定 3——NC State「Non-showy」权威 + @M25 亚像素；果卡线第四
 *   数据点不支持开线记档归族门）+ 花账分项存在；
 * - **uv 三域契约**（族规范第二→第三数据点——域阈值 3.0 / 6.0）：卡组按 v 分流——
 *   对列叶卡块 v ⊂ [0.0, 2.97] 且 u = 横向空间坐标 {0,1} 布局（**014.1 修复轮族
 *   契约——禁相位式**）；圆锥序卡块 v ⊂ [3.0, 5.95] 且 u = 逐卡相位（6 顶点同值 =
 *   aLeafRand——花木族花卡契约，横向空间坐标由 3b 方案 A 位置投影重建）；卡内 v
 *   根→尖单调；域间隙 (2.97,3.0)/(5.95,6.0) 零几何；皮组 v ⊂ [6.0, 6.97]（逐管
 *   归一弧长——**枝龄 v 域门控**消费面 + 底盖带中位）；顶点属性 aLeafRand/aBend
 *   契约 + aSeed 零提供 + 属性集恰五；
 * - **对生叶对列卡组织（euonymus 同语言——decussate 对生对）**：等 r̂ 相邻对 =
 *   对生对口径（631 对）+ 对内反向率 ≥ 95%（实测 100%——对生对正对 180°）+ 对间
 *   |dot| 均值 ≤ 0.5（decussate 交互 90° 方位谱非随机——实测 0.427）+ 卡根位自簇
 *   心径向组织 ⊂ [0.3, 1.8]×簇半径（实测 [0.42, 1.15]）；
 * - **blossom 花位结构（末级枝端挂点位门——「圆锥花序通常生于具两对叶的幼枝顶」
 *   FRPS 直句）**：花卡全挂 L4 簇位（flowerCardClusters → cluster.level 全 = 3；
 *   L3 簇全叶域块）；花卡数 ≤ 保留 L4 簇 × K；**花配比带 0.46–0.56**（实测 8 槽
 *   0.483–0.545——先验 0.60–0.70 的 L4 位结构性折损对账记档：满门上限 = L4 位份额
 *   ≈ 0.49–0.55〔簇抑制 L4 保留 122/256 vs L3 128/128 全保〕，配比回调杠杆 =
 *   profile 簇位布局/簇抑制域归主代理，3c 像素量化对账后裁定）；裸枝 > 0 且内浓
 *   外稀机制常量在带；
 * - 贴地与体量：minY 六组合全 0；8 槽 High 双卡 h ⊂ [3.45, 5.95] / w ⊂ [3.15,
 *   5.35]（NC State 典型带 3–6m 的涌现读数——slot-4 ≈3.5 小体量 / slot-5 ≈5.6
 *   大体量；w/h ⊂ [0.74, 1.22] 族工程带**全槽收敛**——slot-1 直立窄端 3a 涌现
 *   0.67 越下界经 **3c 裁定 A 物理轴回调**〔stemLean 3–14°→5–17° + curve 0.24
 *   →0.28——最小幅度，直立身份保持；pittosporum slot-2「回调旋钮不调带」同型
 *   先例〕收敛至 0.755，slot-2 宽扁端 1.17 带内宽端）；slot-0 锚涌现 4.63 ⊂ 锚
 *   4.5 ±10%；外密内疏（内核/外壳保留率比 ≤ 0.75——实测 0.654，密生地板 0.58 抬升
 *   内核〔vs euonymus 0.55——密丛遮蔽读向〕）；槽间真实差异（slot-2 ≠ slot-0、
 *   皮恒 2296）；canopyDensity 压低 → 叶卡数显著下降（密度场真实消费）。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildViburnumGeometry } from '../../../../src/runtime/procedural/tree/viburnum/viburnumGeometry';
import type { ViburnumGeometryResult } from '../../../../src/runtime/procedural/tree/viburnum/viburnumGeometry';
import { FLOWER_CARD_W_MID } from '../../../../src/runtime/procedural/tree/viburnum/viburnumGeometry';
import {
  VIBURNUM_CARD_PRESETS,
  VIBURNUM_SHAPE_PROFILES,
  VIBURNUM_SLOT0_PROFILE,
} from '../../../../src/runtime/procedural/tree/viburnum/viburnumShapeProfile';
import type { ViburnumCardPresetId } from '../../../../src/runtime/procedural/tree/viburnum/viburnumShapeProfile';
import {
  assertBarkTopologyAgainstBaseline,
  assertBuildDeterminism,
  assertDualCardAgainstBaseline,
  assertRngLedgerAgainstBaseline,
  loadShrubBaseline,
} from '../../../support/procedural-tree/shrubFamilyHarness';

const ASSET_ID = 'asset_shrub_viburnum';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** 族级断言期望值唯一源 = 工程基线（T032 阶段二 Step B 迁移——rng 六组合恒等 /
 *  皮面三档经 shrubFamilyHarness 消费，本文件族级数值零硬编码） */
const shrubBaseline = loadShrubBaseline();
/** slot-0 rng 消费恒等数值（Step 3a 探针实测入基线，包裹闭包逐调用计数——任何条件
 *  跳过消费都违约；**三档 × 双卡六组合恒等**：档位只改发射、preset 只进消费后
 *  映射——模块头设计①②③；跨槽/跨 seed 随保留簇数变化（通透 roll 计数 = 候选数——
 *  家族机制） */
const RNG_CALLS_LOCK = shrubBaseline.rngLedger.members.viburnum!.rngConstantAcrossSixCombos;
/** 皮拓扑面数三档快照（槽间/卡源间恒等——结构性保证；High = 基盖 24 + 基干 288 +
 *  L1 320 + L2 384 + L3 512 + L4 768；Mid = 24+144+160+256+256〔L4 不发射 + 隔 1
 *  抽 1〕；Low = 24+144+160〔L2–L4 不发射〕） */
const BARK_TRIS_HIGH = shrubBaseline.barkTopology.members.viburnum!.high;
const BARK_TRIS_MID = shrubBaseline.barkTopology.members.viburnum!.mid;
const BARK_TRIS_LOW = shrubBaseline.barkTopology.members.viburnum!.low;
/** slot-0 双卡分项快照（探针实测——密度场〔恒 natural〕存活映射 + blossom 内容路由） */
const LEAF_DEFAULT = 1546;
const LEAF_BLOSSOM = 786;
const FLOWER_BLOSSOM = 747;
const BARE_DROPPED = 13;
/** slot-0 簇位快照（簇级距离抑制 0.14——L3 128/128 全保 / L4 122/256〔内段簇位与
 *  L3 外段共位让位——花配比先验折损的结构成因记档〕；随 seed 浮动属家族机制） */
const CLUSTERS_KEPT = 250;
const CLUSTERS_CULLED = 134;
const KEPT_L3 = 128;
const KEPT_L4 = 122;
/** 簇位拓扑总数（L3 32×4 + L4 64×4——末两级整枝均匀 4 位） */
const CLUSTER_SITES = 384;
/** slot-0 卡候选账（= 保留簇 250 × K8——簇位 rng 足额消费后丢弃的账目面） */
const CARD_CANDIDATES = 2000;
/** slot-0 通透账快照（双卡共读——骨架/通透不读 preset） */
const CHANNEL_REJECTS = 62;
const GRADIENT_REJECTS = 392;
/** 簇内 K（结构计数类：槽间/卡源间恒等——4 对生对） */
const K_PER_CLUSTER = 8;
/** blossom 花配比带（探针实测 8 槽 0.483–0.545——先验 0.60–0.70 的 L4 位结构性
 *  折损对账记档见模块头；3c 像素量化对账后回调归主代理） */
const FLOWER_SHARE_MIN = 0.46;
const FLOWER_SHARE_MAX = 0.56;

const built: ViburnumGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile = VIBURNUM_SLOT0_PROFILE,
  preset: ViburnumCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): ViburnumGeometryResult {
  const result = buildViburnumGeometry(mulberry32(seed), profile, level, preset);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

/** 确定性五属性表提取（冻结接口属性集——harness 确定性断言消费面） */
function attrArraysOf(result: ViburnumGeometryResult): Record<string, ArrayLike<number>> {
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
      const a = buildTracked(SEED0, VIBURNUM_SLOT0_PROFILE, preset);
      const b = buildTracked(SEED0, VIBURNUM_SLOT0_PROFILE, preset);
      assertBuildDeterminism(`viburnum/${preset}`, { attrArrays: attrArraysOf(a), stats: a.stats }, { attrArrays: attrArraysOf(b), stats: b.stats });
    }
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildViburnumGeometry(mulberry32(SEED0));
    const b = buildTracked(SEED0, VIBURNUM_SLOT0_PROFILE);
    built.push(a);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 × 三档 rng 消费六组合恒等（基线单源 ${RNG_CALLS_LOCK}——骨架/干/簇位生成不读 preset + 档位只改发射；真流包裹闭包逐调用计数，任何条件跳过消费都违约；对生方位公式/角色映射/裸枝路由/序卡方位轴为零 rng 确定性函数）`, () => {
    const rngCalls: Record<string, number> = {};
    for (const level of LEVELS) {
      for (const preset of ['default', 'blossom'] as const) {
        const stream = mulberry32(SEED0);
        let calls = 0;
        buildViburnumGeometry(
          () => {
            calls++;
            return stream();
          },
          VIBURNUM_SLOT0_PROFILE,
          level,
          preset,
        ).geometry.dispose();
        rngCalls[`${level}/${preset}`] = calls;
      }
    }
    assertRngLedgerAgainstBaseline('viburnum', rngCalls);
  }, 60000);

  it('FLOWER_CARD_W_MID 冻结导出 = 0.0966（序长 0.09–0.15 × 锥形轮廓比 0.68–0.88 的域界算术派生——3b 方案 A 横向归一分母单源，禁双写）', () => {
    expect(FLOWER_CARD_W_MID).toBeCloseTo(0.0966, 6);
    expect(FLOWER_CARD_W_MID, '冻结接口 1——派遣简报冻结命名与值').toBe((0.09 * 0.68 + 0.15 * 0.88) / 2);
  }, 30000);
});

describe('多干丛生骨架（euonymus 同法复制——基盘发射 / 干姿域 / 近地面首分枝 / 四级分级 / 末两级整枝均匀簇位）', () => {
  it('4 干基盘丛发射：干数 = basalStemCount 4、originR ≤ basalOriginRadius×域上界树高（0.06×4.75）、方位全圆覆盖（max 方位间隙 < π）、rank 长度势差首干 > 末干', () => {
    const { stats } = buildTracked(SEED0);
    const p = VIBURNUM_SLOT0_PROFILE;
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

  it('干倾角 ⊂ [stemLeanMin, +span] = [5°, 20°] 且群内散布混合（Dense/Erect「枝干挺直」直立-斜出谱——散布 ≥ 域宽 1/4）+ 干径正调（Ø ⊂ [3, 7.5]cm × 树高比例域）', () => {
    const { stats } = buildTracked(SEED0);
    const p = VIBURNUM_SLOT0_PROFILE;
    let min = Infinity;
    let max = -Infinity;
    for (const s of stats.stems) {
      expect(s.leanDeg, `干倾角 ${s.leanDeg} 应 ⊂ 域 [${p.stemLeanMin}, ${p.stemLeanMin + p.stemLeanSpan}]`).toBeGreaterThanOrEqual(p.stemLeanMin);
      expect(s.leanDeg).toBeLessThanOrEqual(p.stemLeanMin + p.stemLeanSpan);
      min = Math.min(min, s.leanDeg);
      max = Math.max(max, s.leanDeg);
      expect(s.baseRadius * 2, `干基 Ø ${s.baseRadius * 2} 应 ⊂ [3, 7.5]cm（裁定 4 干径正调工程带）`).toBeGreaterThanOrEqual(0.03);
      expect(s.baseRadius * 2).toBeLessThanOrEqual(0.075);
    }
    expect(max - min, `干群倾角应散布混合（实测 ${min.toFixed(1)}–${max.toFixed(1)}）`).toBeGreaterThanOrEqual(
      p.stemLeanSpan * 0.25,
    );
  }, 30000);

  it('首过渡近地面分枝：l1AttachYs 恰 4 位（每干一侧枝——ts 0.16 侧位）、挂点 Y ≤ (0.16+0.05)×干长、max(l1AttachYs) < 0.25×涌现树高（vs 乔木挂高段语义）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.l1AttachYs, '首过渡侧枝挂点应每干恰一位').toHaveLength(VIBURNUM_SLOT0_PROFILE.basalStemCount);
    const tMax = VIBURNUM_SLOT0_PROFILE.childPlan[0]!.ts[0]! + 0.05; // ts + jitter(±0.05)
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

  it('枝级展开 [4,8,16,32,64]（childPlan 2/2/2/2 叉）+ 各级平均起径严格递减；基干/L1 ≥ 2、基干/L4 ≥ 8——主次分级可感知判据（osmanthus/euonymus/pittosporum 同款）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.levelBranches, '枝级展开应 = 4 干 × 2/2/2/2 叉').toEqual([4, 8, 16, 32, 64]);
    const radii = stats.levelMeanStartRadius;
    expect(radii).toHaveLength(5);
    for (let i = 0; i < 4; i++) {
      expect(radii[i]!, `级 ${i} 均起径应大于级 ${i + 1}`).toBeGreaterThan(radii[i + 1]!);
    }
    expect(radii[0]! / radii[1]!, '基干/L1 起径比应 ≥ 2（粗干细枝）').toBeGreaterThanOrEqual(2);
    expect(radii[0]! / radii[4]!, '基干/L4 起径比应 ≥ 8').toBeGreaterThanOrEqual(8);
  }, 30000);

  it(`末两级整枝均匀簇位：cluster level 全 ⊂ {L3, L4} 且两级均有实挂（实测 L3 ${KEPT_L3} 全保 / L4 ${KEPT_L4}——簇抑制 0.14 下 L4 内段簇位与 L3 外段共位让位记档）；簇账守恒 保留 ${CLUSTERS_KEPT} + 剔除 ${CLUSTERS_CULLED} = 簇位 ${CLUSTER_SITES}`, () => {
    const { stats } = buildTracked(SEED0);
    const l4 = stats.clusters.filter((c) => c.level === 3).length;
    const l3 = stats.clusters.filter((c) => c.level === 2).length;
    expect(l3 + l4, '保留簇应全部挂末两级（L3 次级 / L4 末级）').toBe(stats.clusters.length);
    expect(l3, 'L3 次级簇应实挂').toBeGreaterThan(30);
    expect(l4, 'L4 末级簇应实挂').toBeGreaterThan(30);
    expect(stats.clusters.length + stats.clustersCulled).toBe(
      stats.levelBranches[3]! * VIBURNUM_SLOT0_PROFILE.clustersL3 + stats.levelBranches[4]! * VIBURNUM_SLOT0_PROFILE.clustersL4,
    );
    expect(stats.clusters.length + stats.clustersCulled, '簇位总数应 = 384（L3 32×4 + L4 64×4 整枝均匀 4 位）').toBe(CLUSTER_SITES);
    expect(stats.clusters.length, `保留簇快照应 = ${CLUSTERS_KEPT}（探针实测——随 seed 浮动属家族机制，快照锁 slot-0）`).toBe(CLUSTERS_KEPT);
    expect(l3, `L3 保留快照 ${KEPT_L3}（全保）`).toBe(KEPT_L3);
    expect(l4, `L4 保留快照 ${KEPT_L4}（/256——内段让位）`).toBe(KEPT_L4);
    expect(stats.clustersCulled).toBe(CLUSTERS_CULLED);
  }, 30000);

  it('簇-挂点绑定：簇中心 = 挂点位逐位重合（贴枝语义）；簇方向 = 单位向量；簇间间隙 ≥ clusterMinSeparation×(ri+rj) 下界（浮点容差）；r̂ 均值 ≥ 0.7（壳偏置平摊——实测 0.789）；clusterLeafMax ≤ K8', () => {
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
    expect(minRatio, '近邻簇对最小间距比应 ≥ clusterMinSeparation 0.14 下界（距离抑制的存活不变量）').toBeGreaterThanOrEqual(
      VIBURNUM_SLOT0_PROFILE.clusterMinSeparation - 1e-6,
    );
    expect(stats.cardRhat).toHaveLength(stats.leafCards + stats.flowerCards);
    const rhatMean = stats.cardRhat.reduce((s, r) => s + r, 0) / stats.cardRhat.length;
    expect(rhatMean, '存活卡 r̂ 均值应 ≥ 0.7（壳偏置宽域平摊）').toBeGreaterThanOrEqual(0.7);
    expect(stats.clusterLeafMax, '逐簇烘焙卡数应 ≤ K8').toBeLessThanOrEqual(K_PER_CLUSTER);
  }, 30000);
});

describe('双卡骨架一致性与分源（D19.2 presetSplitsGeometry——default 对列叶卡满冠 ∥ blossom 花季混布：L4 末级满门圆锥序 + 裸枝内浓外稀 + L3 成叶）', () => {
  it('双卡皮组逐位相等：组 0 position X/Z 逐位一致 + Y 恒差单一贴地平移常量 + 簇位表/通道表/候选数/通透账全等（骨架/干/簇位生成不读 preset——皮 2296 跨卡恒等的几何侧保证）', () => {
    const d = buildTracked(SEED0, VIBURNUM_SLOT0_PROFILE, 'default');
    const b = buildTracked(SEED0, VIBURNUM_SLOT0_PROFILE, 'blossom');
    const g0 = d.geometry.groups[0]!;
    expect(g0.count, '双卡皮组顶点数应恒等（同拓扑）').toBe(b.geometry.groups[0]!.count);
    expect(g0.count / 3, '皮面跨卡恒等 2296（bark 不读 preset）').toBe(BARK_TRIS_HIGH);
    const sliceOf = (attr: string, result: ViburnumGeometryResult): number[] => {
      const a = result.geometry.getAttribute(attr);
      return Array.from(a.array.slice(g0.start * a.itemSize, (g0.start + g0.count) * a.itemSize) as ArrayLike<number>);
    };
    for (const attr of ['normal', 'uv'] as const) {
      expect(sliceOf(attr, d)).toEqual(sliceOf(attr, b));
    }
    // position：X/Z 逐位相等 + Y 恒差单一常量（贴地平移差——两卡 minY 由不同卡集决定，
    // 平移量可差数 mm；骨架同源的可断言口径 = X/Z 逐位 + Y 单常量——euonymus/pittosporum 同款）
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

  it(`卡组分源生效 + 对账不变量：default 对列叶卡 ${LEAF_DEFAULT} ≠ blossom 成叶 ${LEAF_BLOSSOM} + 花序卡 ${FLOWER_BLOSSOM}（内容路由分源几何）；default.leafCards = blossom.leafCards + flowerCards + bareDropped（${LEAF_BLOSSOM}+${FLOWER_BLOSSOM}+${BARE_DROPPED} = ${LEAF_DEFAULT}——裸枝丢弃对账不变量）；default flowerCards/bareDropped 恒 0；双卡 geometry position 数组互异`, () => {
    const d = buildTracked(SEED0, VIBURNUM_SLOT0_PROFILE, 'default');
    const b = buildTracked(SEED0, VIBURNUM_SLOT0_PROFILE, 'blossom');
    expect(d.stats.leafCards, 'default 卡人口应 = 探针快照 1546（全对列叶卡）').toBe(LEAF_DEFAULT);
    expect(d.stats.flowerCards, 'default 零花序卡（常绿深绿长季身份卡）').toBe(0);
    expect(d.stats.bareDropped, 'default 零裸枝丢弃').toBe(0);
    expect(b.stats.leafCards, 'blossom 成叶应 = 快照 786（L3 全位 + L4 裸枝存活位——成叶同域零键控）').toBe(LEAF_BLOSSOM);
    expect(b.stats.flowerCards, 'blossom 花序卡应 = 快照 747（L4 末级满门）').toBe(FLOWER_BLOSSOM);
    expect(b.stats.bareDropped, 'blossom 裸枝丢弃应 = 快照 13（内浓外稀小档）').toBe(BARE_DROPPED);
    expect(
      b.stats.leafCards + b.stats.flowerCards + b.stats.bareDropped,
      '对账不变量：default 叶卡 = blossom 成叶 + 花序 + 裸枝丢弃（同存活集 + 路由零 rng 的守恒）',
    ).toBe(d.stats.leafCards);
    expect(d.stats.barkTriangles + d.stats.leafTriangles, 'default 总面应 = 2296 + 1546×2').toBe(BARK_TRIS_HIGH + LEAF_DEFAULT * 2);
    expect(b.stats.barkTriangles + b.stats.leafTriangles + b.stats.flowerTriangles, 'blossom 总面应 = 2296 + (786+747)×2').toBe(
      BARK_TRIS_HIGH + (LEAF_BLOSSOM + FLOWER_BLOSSOM) * 2,
    );
    expect(d.geometry.getAttribute('position').array).not.toEqual(b.geometry.getAttribute('position').array);
    // 双卡互异守恒族级断言（皮跨卡恒等 + 互异 + parity——基线单源）
    assertDualCardAgainstBaseline('viburnum', {
      barkDefault: d.stats.barkTriangles,
      barkAlt: b.stats.barkTriangles,
      totalDefault: d.stats.barkTriangles + d.stats.leafTriangles,
      totalAlt: b.stats.barkTriangles + b.stats.leafTriangles + b.stats.flowerTriangles,
      positionsDiffer: true, // 上行 expect 已证互异（互异证据 → 族级守恒面）
    });
  }, 30000);

  it(`通透账守恒：存活 = 候选 ${CARD_CANDIDATES} − 通道 ${CHANNEL_REJECTS} − 密度场 ${GRADIENT_REJECTS}（恒 natural 密度场——双卡共读；候选 = 保留簇 250 × K8）`, () => {
    for (const preset of ['default', 'blossom'] as const) {
      const r = buildTracked(SEED0, VIBURNUM_SLOT0_PROFILE, preset);
      expect(r.stats.cardCandidates, `${preset} 卡候选应 = 保留簇 250 × K8`).toBe(CARD_CANDIDATES);
      expect(r.stats.channelRejects, `${preset} 通道剔卡应 = 快照 62（双卡共读——骨架同源）`).toBe(CHANNEL_REJECTS);
      expect(r.stats.gradientRejects, `${preset} 密度场剔卡应 = 快照 392`).toBe(GRADIENT_REJECTS);
      expect(
        r.stats.leafCards + r.stats.flowerCards + r.stats.bareDropped,
        `${preset} 通透账应守恒（存活 + 裸枝丢弃 = 候选 − 通道 − 密度场）`,
      ).toBe(r.stats.cardCandidates - r.stats.channelRejects - r.stats.gradientRejects);
    }
  }, 30000);

  it('VIBURNUM_CARD_PRESETS schema 封闭：两卡键恰 envelopeType + shearedSurface、剪切面组恰三参数全零占位（无任何结构计数/候选数字段——K 不进卡分源表 = 双卡 rng 恒等的结构性保证）+ 两卡源包络恒 natural（花相类 preset 经卡内容分源不改包络——014.3 无 clipped 裁定 5）', () => {
    expect(Object.keys(VIBURNUM_CARD_PRESETS).sort()).toEqual(['blossom', 'default']);
    for (const id of ['default', 'blossom'] as const) {
      const sw = VIBURNUM_CARD_PRESETS[id];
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
    expect(VIBURNUM_CARD_PRESETS.blossom, 'blossom 与 default 包络位应逐字段相同（卡内容分源零包络差异）').toEqual(
      VIBURNUM_CARD_PRESETS.default,
    );
  }, 30000);
});

describe('组序与结构计数（D15 恰 2 组 + 三档皮拓扑快照 + 零果字段 + 两卡种分项账；皮面三档数值经 harness 基线单源）', () => {
  it('恰 2 组（皮 0 / 卡 1——materialIndex 契约序）+ 皮拓扑三档快照（基线单源——槽间/卡源间恒等）+ 组账守恒（组 0 = 纯皮、组 1 = (对列 + 圆锥序) × 2）', () => {
    const barkByLevel = { high: 0, mid: 0, low: 0 } as Record<ProceduralLevel, number>;
    for (const level of LEVELS) {
      for (const preset of ['default', 'blossom'] as const) {
        const r = buildTracked(SEED0, VIBURNUM_SLOT0_PROFILE, preset, level);
        expect(r.geometry.groups, `${level}/${preset} 应恰 2 组（D15 免组膨胀）`).toHaveLength(2);
        expect(r.geometry.groups[0]!.materialIndex).toBe(0);
        expect(r.geometry.groups[1]!.materialIndex).toBe(1);
        if (preset === 'default') barkByLevel[level] = r.stats.barkTriangles;
        expect(r.geometry.groups[0]!.count / 3, `${level}/${preset} 组 0 三角 = 纯皮拓扑`).toBe(r.stats.barkTriangles);
        expect(
          r.geometry.groups[1]!.count / 3,
          `${level}/${preset} 组 1 三角 = (对列 + 圆锥序) × 2`,
        ).toBe((r.stats.leafCards + r.stats.flowerCards) * 2);
      }
    }
    assertBarkTopologyAgainstBaseline('viburnum', barkByLevel);
  }, 60000);

  it('零果字段（果不建模裁定 3——NC State「Non-showy」权威 + @M25 亚像素 + 果期 9–10 月 vs 身份季时窗：果卡线第四数据点不支持开线记档归族门）+ 花账两卡种分项存在（flowerCards/flowerTriangles/bareDropped）', () => {
    const { stats } = buildTracked(SEED0);
    expect(
      Object.keys(stats).filter((k) => k.toLowerCase().includes('fruit')),
      '果账字段应不存在（果不建模）',
    ).toHaveLength(0);
    for (const key of ['flowerCards', 'flowerTriangles', 'bareDropped'] as const) {
      expect(stats[key], `花账分项 ${key} 应存在（两卡种分项）`).toBeDefined();
    }
    expect(stats.leafCards, '对列叶卡应存在（卡组主体）').toBeGreaterThan(0);
  }, 30000);
});

describe('uv 三域契约与顶点属性（冻结接口——对列叶卡 [0.0,2.97] ∥ 圆锥序卡 [3.0,5.95] ∥ 皮 [6.0,6.97]，域阈值 3.0/6.0 族规范第二→第三数据点；叶卡 u = 横向空间坐标 ∥ 花序卡 u = 逐卡相位——两卡种 u 语义分域双契约）', () => {
  /** 6 顶点卡横向空间坐标期望布局（emitCard 顶点流 r0 r1 t1 | r0 t1 t0——r0/t0 左缘 0 / r1·t1 右缘 1） */
  const U_LAYOUT = [0, 1, 1, 0, 1, 0] as const;
  it('blossom High 卡组按 v 分流：对列叶卡块 v ⊂ [0.0, 2.97] + u = 横向空间坐标 {0,1} 布局（014.1 修复轮族契约——禁相位式）；圆锥序卡块 v ⊂ [3.0, 5.95] + u = 逐卡相位（6 顶点同值 = aLeafRand——横向空间坐标由 3b 方案 A 位置投影重建）；域间隙 (2.97,3.0)/(5.95,6.0) 零几何；卡内 v 根→尖单调；块计数 = 两卡种分项；皮组 v ⊂ [6.0, 6.97]', () => {
    const result = buildTracked(SEED0, VIBURNUM_SLOT0_PROFILE, 'blossom');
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
          if (v < 3.0 - 1e-6 || v > 5.95 + 1e-6) bad++; // 花序域
          if (Math.abs(u - cardRand) > 1e-9) bad++; // u = 逐卡相位（与 aLeafRand 同源）
        } else {
          if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) bad++; // 叶域
          if (Math.abs(u - U_LAYOUT[k]) > 1e-9) bad++; // u = 横向空间坐标布局
        }
      }
      if (isFlower) flowerBlocks++;
      else leafBlocks++;
    }
    expect(bad, '卡组三域/u 语义/aLeafRand 契约应全量成立（任何域间隙或语义混用即红）').toBe(0);
    expect(leafBlocks, '对列叶卡块计数应 = stats.leafCards').toBe(result.stats.leafCards);
    expect(flowerBlocks, '圆锥序卡块计数应 = stats.flowerCards').toBe(result.stats.flowerCards);
    const bark = result.geometry.groups[0]!;
    let barkVerts = 0;
    let barkBad = 0;
    for (let i = bark.start; i < bark.start + bark.count; i++) {
      const v = uv.array[i * 2 + 1]!;
      if (v < 6.0 - 1e-6 || v > 6.97 + 1e-6) barkBad++;
      barkVerts++;
    }
    expect(barkVerts, '皮组顶点数应 = 皮面 × 3').toBe(result.stats.barkTriangles * 3);
    expect(barkBad, '皮组 v 应全 ⊂ [6.0, 6.97]（逐管归一弧长域——枝龄 v 域门控消费面，与卡域阈值 6.0 严格隔离）').toBe(0);
  }, 30000);

  it('default High 卡组全叶域（零花序块——default 零花卡）', () => {
    const result = buildTracked(SEED0, VIBURNUM_SLOT0_PROFILE, 'default');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let bad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) bad++;
      }
    }
    expect(bad, 'default 卡组应全 ⊂ 叶域 [0.0, 2.97]').toBe(0);
  }, 30000);

  it('aLeafRand ∈ [0,1) / aBend 卡内根→尖非降（两卡种同公式同常数——**blossom 花序卡快颤档的顶点契约实值**，分档在 3b 材质侧）/ 皮组恒 0；aSeed 几何零提供（实例级归 Runtime/D20.4）+ 无 aCrownQ（3c 域）+ 属性集恰五属性（merge 一致性）', () => {
    const result = buildTracked(SEED0, VIBURNUM_SLOT0_PROFILE, 'blossom');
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

describe('对生叶对列卡组织（euonymus 同语言第二成员——decussate 对生对；等 r̂ 相邻对 = 对生对口径 + 贴地平移自标定——euonymus 测试同法）', () => {
  /** default High 全烘焙卡按簇分组（簇内烘焙序 = 候选 j 序） */
  function clusterCards(result: ViburnumGeometryResult) {
    const card = result.geometry.groups[1]!;
    const pos = result.geometry.getAttribute('position');
    const mids: { x: number; y: number; z: number }[] = [];
    for (let base = card.start; base < card.start + card.count; base += 6) {
      mids.push({
        x: (pos.array[base * 3]! + pos.array[(base + 1) * 3]!) / 2,
        y: (pos.array[base * 3 + 1]! + pos.array[(base + 1) * 3 + 1]!) / 2,
        z: (pos.array[base * 3 + 2]! + pos.array[(base + 1) * 3 + 2]!) / 2,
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

  /** 对生对检测（簇内等 r̂ 相邻对——k++ 全邻扫描）+ 贴地平移自标定（对生对中点 ≈ 簇心 Y 均值差 = 平移量） */
  function detectPairs(result: ViburnumGeometryResult) {
    const groups = clusterCards(result);
    const pairs: { a: { x: number; y: number; z: number }; b: { x: number; y: number; z: number }; ci: number }[] = [];
    for (const g of groups) {
      for (let k = 0; k + 1 < g.cards.length; k++) {
        if (g.rhats[k] !== g.rhats[k + 1]) continue; // 非对生对（不同节位）
        pairs.push({ a: g.cards[k]!, b: g.cards[k + 1]!, ci: g.ci });
      }
    }
    const shift =
      pairs.length > 0
        ? pairs.reduce((s, p) => s + (p.a.y + p.b.y) / 2 - result.stats.clusters[p.ci]!.cy, 0) / pairs.length
        : 0;
    return { groups, pairs, shift };
  }

  it('对内共享节位 r̂：簇内相邻卡等 r̂ 的对生对大量存在（对首卡落值、对次卡无条件消费后丢弃复用——osmanthus 冻结接口④消费-丢弃变体）+ 对内反向率 ≥ 95%（3D——对生对正对 180°，jitter ±0.20 rad + wobble 0.15 自然不齐容差；实测 100%）', () => {
    const result = buildTracked(SEED0);
    const { pairs, shift } = detectPairs(result);
    expect(pairs.length, '对生对样本应充足（等 r̂ 相邻对——实测 631 对）').toBeGreaterThan(80);
    expect(shift, '自标定平移量应 ⊂ [−1mm, 20mm]（贴地平移抬升域）').toBeGreaterThanOrEqual(-0.001);
    expect(shift).toBeLessThanOrEqual(0.02);
    let oppBad = 0;
    for (const p of pairs) {
      const c = result.stats.clusters[p.ci]!;
      const dax = p.a.x - c.cx;
      const day = p.a.y - c.cy - shift;
      const daz = p.a.z - c.cz;
      const dbx = p.b.x - c.cx;
      const dby = p.b.y - c.cy - shift;
      const dbz = p.b.z - c.cz;
      if (dax * dbx + day * dby + daz * dbz >= 0) oppBad++;
    }
    expect(oppBad / pairs.length, `对内反向率应 ≥ 95%（3D 实测 ${(100 * (1 - oppBad / pairs.length)).toFixed(1)}%——对生对正对语义）`).toBeLessThanOrEqual(0.05);
  }, 30000);

  it('对间 |dot| 均值 ≤ 0.5（decussate 交互 90° 正交带——φ_j = ⌊j/2⌋×90° 同簇对间方位谱的 3D 混合读数；实测 0.427）', () => {
    const result = buildTracked(SEED0);
    const { pairs, shift } = detectPairs(result);
    const byCluster: [number, number, number][][] = result.stats.clusters.map(() => []);
    for (const p of pairs) {
      const c = result.stats.clusters[p.ci]!;
      const dx = p.a.x - c.cx;
      const dy = p.a.y - c.cy - shift;
      const dz = p.a.z - c.cz;
      const n = Math.hypot(dx, dy, dz) || 1;
      byCluster[p.ci]!.push([dx / n, dy / n, dz / n]);
    }
    let absDotSum = 0;
    let checked = 0;
    for (const dirs of byCluster) {
      for (let a = 0; a < dirs.length; a++) {
        for (let b = a + 1; b < dirs.length; b++) {
          absDotSum += Math.abs(dirs[a]![0]! * dirs[b]![0]! + dirs[a]![1]! * dirs[b]![1]! + dirs[a]![2]! * dirs[b]![2]!);
          checked++;
        }
      }
    }
    expect(checked, '同簇多对样本应充足（≥2 对生对的簇）').toBeGreaterThanOrEqual(20);
    expect(absDotSum / checked, `对间 |dot| 均值应 ≤ 0.5（3D 随机基线 0.5——同簇对方位谱非随机）`).toBeLessThanOrEqual(0.5);
  }, 30000);

  it('卡根位自簇心径向组织：全卡（卡根 − 簇心）距离 / 簇半径 ⊂ [0.3, 1.8]（r̂ ∈ [0.56,1.0] × 对列展开 + 自标定平移补偿——对列节位读向：既不坐簇心也不超簇壳）', () => {
    const result = buildTracked(SEED0);
    const { groups, pairs, shift } = { ...detectPairs(result), groups: clusterCards(result) };
    void pairs;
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
    expect(bad, '卡根位应 ⊂ 簇心径向带 [0.3, 1.8]×簇半径（对生对列节位组织——实测 [0.42, 1.15]）').toBe(0);
  }, 30000);
});

describe('blossom 花位结构（L4 末级满门挂点位——「圆锥花序通常生于具两对叶的幼枝顶」FRPS 直句 + 裸枝内浓外稀）', () => {
  it('花序卡全挂 L4 末级簇位：flowerCardClusters → cluster.level 全 = 3（L3 次级簇位恒成叶——「成叶透现」内层侧）；花卡数 ≤ 保留 L4 簇 × K；亚顶位簇全叶域块', () => {
    const result = buildTracked(SEED0, VIBURNUM_SLOT0_PROFILE, 'blossom');
    const s = result.stats;
    expect(s.flowerCardClusters, '花序卡簇索引账应非空').toHaveLength(s.flowerCards);
    for (const ci of s.flowerCardClusters) {
      expect(s.clusters[ci]!.level, `花序卡簇 ${ci} 应 = L4 末级（level 3——幼枝顶挂点位门）`).toBe(3);
    }
    const keptL4 = s.clusters.filter((c) => c.level === 3).length;
    expect(s.flowerCards, '花序卡数应 ≤ 保留 L4 簇 × K（满门上限）').toBeLessThanOrEqual(keptL4 * K_PER_CLUSTER);
    // v 域复核：L3 簇的簇内块全 ⊂ 叶域
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let vOff = 0;
    let l3FlowerBlocks = 0;
    for (let ci = 0; ci < s.clusters.length; ci++) {
      for (let k = 0; k < s.clusterLeaves[ci]!; k++) {
        const vRoot = uv.array[(card.start + vOff) * 2 + 1]!;
        if (s.clusters[ci]!.level !== 3 && vRoot >= 3.0) l3FlowerBlocks++;
        vOff += 6;
      }
    }
    expect(l3FlowerBlocks, 'L3 次级簇应零花序块（成叶透现——内层恒绿）').toBe(0);
  }, 30000);

  it(`花配比带：8 槽 blossom High 花序卡份额 ⊂ [${FLOWER_SHARE_MIN}, ${FLOWER_SHARE_MAX}]（实测 0.483–0.545——**先验 0.60–0.70 的 L4 位结构性折损对账记档**：满门上限 = L4 位份额〔簇抑制 L4 保留 122/256 vs L3 全保 → ≈0.49–0.55〕，配比回调杠杆 = profile 簇位布局/簇抑制域归主代理——3c 像素量化对账后裁定）+ 裸枝低配比（< 3%）+ 对账恒等逐槽成立`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = buildTracked(morphSeedOf(ASSET_ID, slot), VIBURNUM_SHAPE_PROFILES[Math.min(slot, VIBURNUM_SHAPE_PROFILES.length - 1)]!, 'default');
      const b = buildTracked(morphSeedOf(ASSET_ID, slot), VIBURNUM_SHAPE_PROFILES[Math.min(slot, VIBURNUM_SHAPE_PROFILES.length - 1)]!, 'blossom');
      const total = b.stats.leafCards + b.stats.flowerCards + b.stats.bareDropped;
      const share = b.stats.flowerCards / total;
      expect(share, `slot-${slot} 花序卡份额 ${share.toFixed(3)} 应 ⊂ 实测带 [${FLOWER_SHARE_MIN}, ${FLOWER_SHARE_MAX}]`).toBeGreaterThanOrEqual(FLOWER_SHARE_MIN);
      expect(share).toBeLessThanOrEqual(FLOWER_SHARE_MAX);
      expect(b.stats.bareDropped / total, `slot-${slot} 裸枝份额应 < 3%（低配比档）`).toBeLessThan(0.03);
      expect(
        b.stats.leafCards + b.stats.flowerCards + b.stats.bareDropped,
        `slot-${slot} 对账不变量应逐槽守恒（路由零 rng 的结构性保证）`,
      ).toBe(d.stats.leafCards);
    }
    // slot-0 裸枝存在性
    const s0 = buildTracked(SEED0, VIBURNUM_SLOT0_PROFILE, 'blossom');
    expect(s0.stats.bareDropped, 'slot-0 裸枝丢弃应 > 0（花季内膛枝透现小档）').toBeGreaterThan(0);
  }, 120000);
});

describe('贴地契约、体量带与参数面（8 槽 × 双卡实测带对账——NC State 典型带 3–6m 涌现）', () => {
  it('minY 三档 × 双卡六组合全 0（底部中心原点——贴地平移语义不随档与卡源变化）', () => {
    for (const level of LEVELS) {
      for (const preset of ['default', 'blossom'] as const) {
        const r = buildTracked(SEED0, VIBURNUM_SLOT0_PROFILE, preset, level);
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 60000);

  it('8 槽 High 双卡 h ⊂ [3.45, 5.95] / w ⊂ [3.15, 5.35]（珊瑚树实测带——NC State 典型带 3–6m 的涌现读数：slot-4 ≈3.5 小体量端 / slot-5 ≈5.6 大体量端逼近 6.0 硬界；10–15m 老株域外记档）；w/h ⊂ 族工程带（**3c 裁定 A 物理轴回调后收紧全槽收敛**：slot-1 直立窄端 3a 涌现 0.67 越下界，经 stemLean 3–14°→5–17° + curve 0.24→0.28 最小幅度回调收敛至 0.755〔pittosporum slot-2「回调旋钮不调带」同型先例〕；slot-2 宽扁端 1.17 带内宽端 = 全槽最宽）；slot-0 锚 default 涌现 4.63 ⊂ 锚 4.5 ±10%；皮拓扑跨槽恒等（harness 族级断言——基线单源）', () => {
    const [whMin, whMax] = shrubBaseline.whBand.familyBand;
    const barkHighBySlot: number[] = [];
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'blossom'] as const) {
        const r = buildTracked(
          morphSeedOf(ASSET_ID, slot),
          VIBURNUM_SHAPE_PROFILES[Math.min(slot, VIBURNUM_SHAPE_PROFILES.length - 1)]!,
          preset,
        );
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        const h = b.max.y - b.min.y;
        const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
        expect(h, `slot-${slot} ${preset} 涌现高应 ⊂ 实测带 [3.45, 5.95]（典型带 3–6m 内）`).toBeGreaterThanOrEqual(3.45);
        expect(h).toBeLessThanOrEqual(5.95);
        expect(w, `slot-${slot} ${preset} 涌现宽应 ⊂ 实测带 [3.15, 5.35]`).toBeGreaterThanOrEqual(3.15);
        expect(w).toBeLessThanOrEqual(5.35);
        expect(w / h, `slot-${slot} ${preset} w/h 应 ⊂ 族工程带 [${whMin}, ${whMax}]（3c 裁定 A 回调后全槽收敛锁）`).toBeGreaterThanOrEqual(whMin);
        expect(w / h).toBeLessThanOrEqual(whMax);
        expect(r.stats.barkTriangles, `slot-${slot} ${preset} 皮拓扑应跨槽恒等 ${BARK_TRIS_HIGH}（结构计数类）`).toBe(BARK_TRIS_HIGH);
        if (preset === 'default') barkHighBySlot.push(r.stats.barkTriangles);
      }
    }
    assertBarkTopologyAgainstBaseline('viburnum', { high: BARK_TRIS_HIGH, mid: BARK_TRIS_MID, low: BARK_TRIS_LOW }, barkHighBySlot);
    const anchor = buildTracked(SEED0);
    anchor.geometry.computeBoundingBox();
    const h0 = anchor.geometry.boundingBox!.max.y - anchor.geometry.boundingBox!.min.y;
    expect(h0, 'slot-0 default 涌现树高应 ⊂ 锚 4.5 ±10% 宽带（实测 4.63——STEM_RISE_BOOST 0.74 直承 pittosporum 校准终值对锚）').toBeGreaterThanOrEqual(4.05);
    expect(h0).toBeLessThanOrEqual(4.95);
  }, 120000);

  it('外密内疏：内核（q<0.4）保留率显著低于外壳（q>0.6）（丛发射椭球密度场——实测内核 0.58 vs 外壳 0.89〔密生地板 0.58 抬升内核——vs euonymus 0.55 档：密丛遮蔽读向〕）', () => {
    const { stats } = buildTracked(SEED0);
    const innerCand = stats.qCandidates[0]! + stats.qCandidates[1]!;
    const innerSurv = stats.qSurvived[0]! + stats.qSurvived[1]!;
    const shellCand = stats.qCandidates[3]! + stats.qCandidates[4]!;
    const shellSurv = stats.qSurvived[3]! + stats.qSurvived[4]!;
    expect(innerCand, '内核应有候选卡').toBeGreaterThan(20);
    const innerRet = innerSurv / innerCand;
    const shellRet = shellSurv / shellCand;
    expect(shellRet, '外壳保留率应 ≥ 0.5（密生档）').toBeGreaterThanOrEqual(0.5);
    expect(innerRet / shellRet, `内核/外壳保留率比应 ≤ 0.75（实测 ${(innerRet / shellRet).toFixed(3)}——外密内疏 + 密生地板抬升）`).toBeLessThanOrEqual(0.75);
  }, 30000);

  it('槽间真实差异（slot-2 卡人口 ≠ slot-0、皮恒 2296）+ 双卡分源跨槽成立（blossom 对账不变量逐槽守恒）', () => {
    const s0 = buildTracked(SEED0);
    const s2 = buildTracked(morphSeedOf(ASSET_ID, 2), VIBURNUM_SHAPE_PROFILES[2]!);
    expect(s2.geometry.groups[0]!.count, '槽路由后皮拓扑仍恒等').toBe(s0.geometry.groups[0]!.count);
    expect(s2.stats.leafCards, '槽间卡人口应真实差异（slot-2 宽扁开展端 ≠ slot-0——非伪差异）').not.toBe(s0.stats.leafCards);
    const s2b = buildTracked(morphSeedOf(ASSET_ID, 2), VIBURNUM_SHAPE_PROFILES[2]!, 'blossom');
    expect(
      s2b.stats.leafCards + s2b.stats.flowerCards + s2b.stats.bareDropped,
      'blossom 对账不变量应逐槽守恒（路由零 rng 的结构性保证）',
    ).toBe(s2.stats.leafCards);
  }, 60000);

  it('canopyDensity 压低 → 叶卡数显著下降（同 seed 同拓扑，密度场真实消费——恒 natural 无键控的干净路径）', () => {
    const base = buildTracked(SEED0);
    const sparse = buildTracked(SEED0, { ...VIBURNUM_SLOT0_PROFILE, canopyDensity: 0.25 });
    expect(sparse.stats.barkTriangles, '皮拓扑不受密度影响').toBe(base.stats.barkTriangles);
    expect(sparse.stats.leafCards, '密度压低 0.93→0.25 应显著降叶卡（< 50%）').toBeLessThan(base.stats.leafCards * 0.5);
  }, 30000);
});
