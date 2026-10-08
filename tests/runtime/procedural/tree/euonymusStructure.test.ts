/**
 * tests/runtime/procedural/tree/euonymusStructure.test.ts —— 冬青卫矛多干丛生骨架
 * 结构真实性测试（T014.1 Step 3a；**T032 阶段二 Step B 迁移：族级断言走
 * shrubFamilyHarness**——rng 六组合恒等 / 皮面三档 / 确定性 / 双卡互异守恒的期望值
 * 唯一源 = docs/procedural-assets/baselines/shrub-engineering-baseline.json；数值锚为
 * 冬青卫矛自己的 Step 3a 探针实测〔**2026-10-05 3a 修复轮复测**——uv 契约改写 +
 * 密度修复（簇抑制 0.30→0.12 / 通道 0.10→0.055 / keep 0.72→0.95）后全量重锚；探针
 * 文件已按 yedoensis 校准探针删除先例移除——承重快照全部移入本文件与
 * euonymusLod 分件〕；**灌木族首成员独有断言面**：多干基盘丛发射骨架 / 近地面
 * 首分枝 / 双包络 rng 恒等六组合 / uv 域反向分配〔叶卡 [0,6) / 皮 [6,7)——族内
 * 花簇域让渡叶卡独占〕+ **叶卡 u = 卡内横向 0–1 空间坐标**〔修复轮冻结改写——
 * osmanthus 叶卡同契约，逐卡相位宿主 = aLeafRand〕/ 零花卡
 * 零果卡 / clipped 几何球面带语义 / decussate 对生对 K12）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildEuonymusGeometry 消费扩展 stats，与资产
 * 入口契约（asset_shrub_euonymus.asset——本文件经 build 入口断言 profileForSeed
 * 回落与 proceduralProfile 声明带对账）互补——本文件锁「结构怎么长」）：
 * - 确定性：同 seed + 同 profile + 同 preset 两次构建 → 全属性逐位相等、stats 全等；
 *   profile 缺省 = slot-0 显式传入逐位一致；
 * - **双包络 rng 消费恒等（profile 模块头设计①②③的测试锁——灌木首证）**：slot-0
 *   三档 × 双包络六组合 rng 消费次数全等 56554（修复轮随保留簇 221→442 更新 = 基础 51250 + 候选 5304；骨架/干/枝/簇位生成不读 preset；
 *   preset 只进「消费后映射」〔natural 丛发射椭球密度场 + 近地面密生地板 ∥ clipped
 *   几何球面约束〕；档位只改发射、省略不省略消费；跨槽/跨 seed 随保留簇数浮动——
 *   通透 roll 计数 = 候选数，家族机制）；
 * - **多干丛生骨架（灌木身份轴首证——vs 乔木单干 leader 链的三处正交）**：7 干自
 *   basalOriginRadius 基盘圆域发射（originR ≤ 0.05×域上界树高、方位全圆覆盖、rank
 *   长度势差首干 > 末干）；干倾角 ⊂ [6°, 22°] 域且散布混合（erect at first 直立-
 *   斜出谱——实测 10.4–21.1）；**首过渡近地面分枝**（childPlan[0].ts 0.18——挂点
 *   Y ≤ 0.23×干长、max < 0.25×涌现树高，vs 乔木挂高段语义）；枝级展开
 *   [7,14,28,56,112] + 各级平均起径严格递减（基干/L1 ≥ 2〔实测 2.47〕、基干/L4 ≥ 8
 *   〔实测 10.4〕——osmanthus 层级对比判据同款）；末两级（L3/L4）挂簇两级实挂（修复轮
 *   实测 L3 168 全保 / L4 274/336——抑制收窄后剔除 = 真共位）+ 簇账守恒（保留 442 + 剔除
 *   62 = 簇位 504——簇级抑制〔跨枝共位〕族机制）；
 *   **簇中心 = 挂点位（贴枝语义——vs osmanthus 前移位，shrub 契约无
 *   clusterForwardOffset）**；簇间间隙 ≥ clusterMinSeparation 下界；r̂ 壳偏置平摊
 *   ≥ 0.7（CLUSTER_SHELL_BIAS 0.44/γ 0.9 对生散布——理论均值 ≈ 0.79）；
 * - **双包络骨架一致性与分源（D19.2 presetSplitsGeometry——yedoensis 双卡先例同法）**：
 *   皮组 normal/uv 逐位相等 + position X/Z 逐位相等、Y 恒差单一贴地平移常量（clipped
 *   贴面球底越地 → 全树平移抬升〔实测 +17.5mm〕、default 卡域不越地平移 0——骨架
 *   同源的可断言口径，osmanthusLod Mid⊂High 匹配器同款；模块头「皮组 position 逐位
 *   相等」按此口径读〔平移交互记档回报主代理〕）+ 簇位/通道/候选账全等（**皮 3710
 *   跨包络恒等——bark 不读 preset 的结构性保证**）；卡组分源生效（default 3330 ≠
 *   clipped 3045——总面 10370/9800 = 皮 3710 + 卡×2）；**clipped 球面带语义（按
 *   geometry 暴露面断言，不测内部私有函数）**：内膛剔除实际命中（bandInteriorCut
 *   854）+ 贴面投影无条件作用于全部烘焙卡（projectedCards 3045 = 烘焙卡数、全卡心
 *   共球——球心按「stats 锚 + 贴地平移域」扫描拟合、半径带 Rs×[1−fuzz, 1+fuzz]——
 *   平移真值不可从暴露面复原〔组 0 存储 minY ≠ 平移量，bark 内埋顶点可越 0〕）+
 *   朝向改写（卡尖球面外向 + 上举）；default envelope 零占位（natural 专路不实现）；
 *   EUONYMUS_ENVELOPE_PRESETS **schema 封闭**（无任何结构计数/候选数字段——K 不进
 *   包络表 = 双包络 rng 恒等的结构性保证）；
 * - 组序恰 2（D15 免组膨胀：皮 0 / 卡 1，materialIndex 契约序）+ 皮拓扑三档快照
 *   3710/1386/490（发射计划派生账——细节账对账归 euonymusLod 分件）+ 组账守恒；
 *   **零花卡零果卡**（花 5–7mm Insignificant / 果 mm 级亚像素——Step 1 裁定：stats
 *   无任何 flower/fruit 账字段 + 卡组 v < 6 全叶域）；
 * - **uv 域契约（本资产冻结接口①修复轮口径——域分配与乔木族反向：叶卡域 v ∈ [0.0,
 *   5.95] / 皮域 v ∈ [6.0, 6.97]，域阈值 6.0；叶卡独占 v < 6——族内花簇域让渡）**：
 *   **叶卡 u = 卡内横向空间坐标 [0,1]**（r0/t0 左缘 0、r1/t1 右缘 1，根边与尖边同
 *   映射——osmanthus 叶卡同契约，修复轮冻结改写；逐卡相位宿主 = aLeafRand ∈ [0,1)
 *   同卡 6 顶点同值）、卡内 v 根→尖单调（卡根 = 叶基 0.0 → 卡尖 = 叶尖 5.95）；
 *   皮组逐管归一弧长域含底盖带中位；
 * - 顶点属性：aLeafRand ∈ [0,1) 同卡 6 顶点同值 / 皮组恒 0；aBend 卡内根→尖非降
 *   （根 0.12·hw ≤ 尖 0.52+0.44·hw——**叶卡入卡组两档快颤的顶点契约实值**）/ 皮组
 *   恒 0；**aSeed 几何零提供**（实例级个体相位归 Runtime/D20.4）+ 无 aCrownQ（远景
 *   canopy 代理属性——3c 域）+ 属性集恰五属性（merge 一致性）；
 * - **decussate 对生对（Celastraceae 对生科征——fraxinus/ligustrum/osmanthus 跨科
 *   同表达先例链第四例；3D 方向 + 贴地平移自标定口径——XZ 投影在低矮丛近竖直簇面
 *   失真〔XZ 实测反向率 93.2% vs 3D 100%〕〕**：对内共享节位 r̂（对首卡落值、对次卡
 *   无条件消费后复用——簇内等 r̂ 相邻对即对生对〔修复轮存活 3330 卡下实测 1408 对〕）
 *   + 对内反向率 ≥ 95%（对生对正对 180°
 *   ——3D 实测 100.0%）+ 对间 |dot| 均值 ≤ 0.5（decussate 方位谱非随机——理论混合
 *   基线 ≈ 0.38 + 噪声 vs 3D 随机基线 0.5，实测 0.478；clipped 朝向改写让位修剪面
 *   ——断言域限定 default 记档）；
 * - 贴地与体量：minY 六组合（三档 × 双包络）全 0（底部中心原点）；8 槽 High 双包络
 *   h/w ⊂ meta.proceduralProfile 声明带（修复轮实测 h 0.64–1.85 / w 0.77–1.88 双包络合读）+ slot-0 锚 default 涌现
 *   1.130 ⊂ 锚 1.1 ±10% 宽带（clipped 1.063 贴面球压低——下半球贴地上举修复后回归，双包络分源可辨）；外密内疏（q 分桶
 *   内核/外壳保留率比 ≤ 0.55——修复轮实测内核 0.24 vs 外壳 0.89，丛发射椭球密度场读向）；
 * - 资产路由与参数面驱动：非槽种子经 build 入口回落 slot-0（profileForSeed 行为——
 *   O(8) 纯查表）；槽间真实差异（slot-2 ≠ slot-0、皮恒 3710）；canopyDensity 压低 →
 *   叶卡数显著下降（密度场真实消费）。
 * 边界：构建产物（几何 + build 入口三件套材质）afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildEuonymusGeometry } from '../../../../src/runtime/procedural/tree/euonymus/euonymusGeometry';
import type { EuonymusGeometryResult } from '../../../../src/runtime/procedural/tree/euonymus/euonymusGeometry';
import {
  EUONYMUS_ENVELOPE_PRESETS,
  EUONYMUS_SHAPE_PROFILES,
  EUONYMUS_SLOT0_PROFILE,
} from '../../../../src/runtime/procedural/tree/euonymus/euonymusShapeProfile';
import { build as buildAsset, meta as assetMeta } from '../../../../src/runtime/procedural/assets/asset_shrub_euonymus.asset';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import {
  assertBarkTopologyAgainstBaseline,
  assertBuildDeterminism,
  assertDualCardAgainstBaseline,
  assertRngLedgerAgainstBaseline,
  loadShrubBaseline,
} from '../../../support/procedural-tree/shrubFamilyHarness';

const ASSET_ID = 'asset_shrub_euonymus';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** 族级断言期望值唯一源 = 工程基线（T032 阶段二 Step B 迁移——rng 六组合恒等 /
 *  皮面三档经 shrubFamilyHarness 消费，本文件族级数值零硬编码） */
const shrubBaseline = loadShrubBaseline();
/** slot-0 rng 消费恒等数值（Step 3a 探针实测入基线，包裹闭包逐调用计数——任何条件
 *  跳过消费都违约；**三档 × 双包络六组合恒等**：档位只改发射、preset 只进消费后
 *  映射——模块头设计①②③；跨槽/跨 seed 随保留簇数变化（通透 roll 计数 = 候选数——
 *  家族机制） */
const RNG_CALLS_LOCK = shrubBaseline.rngLedger.members.euonymus!.rngConstantAcrossSixCombos;
/** 皮拓扑面数三档快照（槽间/包络间恒等——结构性保证；High = 基盖 42 + 基干 336 +
 *  L1 420 + L2 672 + L3 896 + L4 1344；Mid/Low 派生账见 euonymusLod 分件） */
const BARK_TRIS_HIGH = shrubBaseline.barkTopology.members.euonymus!.high;
const BARK_TRIS_MID = shrubBaseline.barkTopology.members.euonymus!.mid;
const BARK_TRIS_LOW = shrubBaseline.barkTopology.members.euonymus!.low;
/** slot-0 双包络叶卡快照（修复轮 2026-10-05 复测——密度场/球面带两包络的存活映射分源读数） */
const LEAF_DEFAULT = 3330;
const LEAF_CLIPPED = 3045;
/** slot-0 簇位快照（修复轮复测——簇级距离抑制〔跨枝共位，0.12 收窄后〕的保留读数；
 *  随 seed 浮动属家族机制，快照锁 slot-0） */
const CLUSTERS_KEPT = 442;
const CLUSTERS_CULLED = 62;
/** 簇位拓扑总数（L3 56×3 + L4 112×3——末两级挂簇） */
const CLUSTER_SITES = 504;
/** slot-0 卡候选账（= 保留簇 442 × K12——簇位 rng 足额消费后丢弃的账目面） */
const CARD_CANDIDATES = 5304;
/** slot-0 通透账快照（修复轮复测：通道 1339 双包络共读〔channelRadius 0.055〕；
 *  密度场剔除 default 635 / clipped 920〔含内膛净空 854——随候选基数上修〕） */
const CHANNEL_REJECTS = 1339;
const GRADIENT_DEFAULT = 635;
const GRADIENT_CLIPPED = 920;
const BAND_INTERIOR_CUT = 854;

const built: EuonymusGeometryResult[] = [];
const builtSources: { geometry: InstanceSource['geometry']; materials: import('three').Material[] }[] = [];

function buildTracked(
  seed: number,
  profile = EUONYMUS_SLOT0_PROFILE,
  preset: 'default' | 'clipped' = 'default',
  level: ProceduralLevel = 'high',
): EuonymusGeometryResult {
  const result = buildEuonymusGeometry(mulberry32(seed), profile, level, preset);
  built.push(result);
  return result;
}

/** build 入口三件套登记（几何 + 材质数组 + 深度材质——afterEach 统一 dispose） */
function trackSource(source: InstanceSource): InstanceSource {
  const materials = Array.isArray(source.material) ? source.material : [source.material];
  if (source.customDepthMaterial) materials.push(source.customDepthMaterial);
  builtSources.push({ geometry: source.geometry, materials });
  return source;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
  for (const { geometry, materials } of builtSources.splice(0)) {
    geometry.dispose();
    for (const material of materials) material.dispose();
  }
});

/** 组 1 卡根中点（顶点 0,1 均值 = 烘焙卡中心——过滤/投影判定口径） */
function cardRootMidpoints(result: EuonymusGeometryResult): { x: number; y: number; z: number }[] {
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

/** 组 0（皮）最低 Y——贴地平移量的下界读数（bark 内埋回退顶点可低于 0 → 组 0 存储
 *  minY = 原始 bark 最低点 + 平移量，平移真值 = −全树原始 minY 不可从暴露面复原；
 *  球带断言按「stats 锚 + 平移域」扫描拟合球心，见 sphereBandFit） */
/** clipped 球面带拟合：扫描球心 Y（stats 锚 + 平移域 [−5mm, +40mm]——平移 ≥ 0 抬升、
 *  上界 = 球底越地 ~2cm + 卡伸出 ~2cm 的量级域）找零违例球心——全卡心共球（贴面
 *  投影）的平移不变断言（平移真值不可从暴露面复原，扫描口径替代硬编码补偿） */
function sphereBandFit(
  centers: { x: number; y: number; z: number }[],
  statsCy: number,
  rs: number,
  fuzz: number,
): { cy: number; out: number; shift: number } {
  let best = { cy: statsCy, out: Infinity, shift: 0 };
  for (let k = -50; k <= 400; k++) {
    const cy = statsCy + k * 1e-4;
    let out = 0;
    for (const c of centers) {
      const d = Math.hypot(c.x, c.y - cy, c.z);
      if (d < rs * (1 - fuzz) - 1e-4 || d > rs * (1 + fuzz) + 1e-4) out++;
    }
    if (out < best.out) best = { cy, out, shift: cy - statsCy };
    if (best.out === 0) break;
  }
  return best;
}

/** 确定性五属性表提取（冻结接口属性集——harness 确定性断言消费面） */
function attrArraysOf(result: EuonymusGeometryResult): Record<string, ArrayLike<number>> {
  const g = result.geometry;
  return {
    position: g.getAttribute('position').array as ArrayLike<number>,
    normal: g.getAttribute('normal').array as ArrayLike<number>,
    uv: g.getAttribute('uv').array as ArrayLike<number>,
    aLeafRand: g.getAttribute('aLeafRand').array as ArrayLike<number>,
    aBend: g.getAttribute('aBend').array as ArrayLike<number>,
  };
}

describe('确定性与双包络 rng 恒等（profile 模块头设计①②③——灌木首证测试锁；族级断言走 shrubFamilyHarness）', () => {
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等、stats 账目全等（harness 确定性断言）', () => {
    const a = buildTracked(SEED0);
    const b = buildTracked(SEED0);
    assertBuildDeterminism('euonymus', { attrArrays: attrArraysOf(a), stats: a.stats }, { attrArrays: attrArraysOf(b), stats: b.stats });
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildEuonymusGeometry(mulberry32(SEED0));
    const b = buildTracked(SEED0, EUONYMUS_SLOT0_PROFILE);
    built.push(a);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双包络 × 三档 rng 消费六组合恒等（基线单源 ${RNG_CALLS_LOCK}——骨架/干/簇位生成不读 preset + 档位只改发射；真流包裹闭包逐调用计数，任何条件跳过消费都违约；对生方位公式/包络切换/球面贴面改写为零 rng 确定性函数）`, () => {
    const rngCalls: Record<string, number> = {};
    for (const level of LEVELS) {
      for (const preset of ['default', 'clipped'] as const) {
        const stream = mulberry32(SEED0);
        let calls = 0;
        buildEuonymusGeometry(
          () => {
            calls++;
            return stream();
          },
          EUONYMUS_SLOT0_PROFILE,
          level,
          preset,
        ).geometry.dispose();
        rngCalls[`${level}/${preset}`] = calls;
      }
    }
    assertRngLedgerAgainstBaseline('euonymus', rngCalls);
  }, 60000);
});

describe('多干丛生骨架（灌木身份轴首证——基盘发射 / 干姿域 / 近地面首分枝 / 四级分级 / 末两级簇位）', () => {
  it('7 干基盘丛发射：干数 = basalStemCount 7、originR ≤ basalOriginRadius×域上界树高（0.05×1.16——实测最大 0.051）、方位全圆覆盖（max 方位间隙 < π——均分 + 抖动）、rank 长度势差首干 > 末干（实测 0.86 vs 0.65）', () => {
    const { stats } = buildTracked(SEED0);
    const p = EUONYMUS_SLOT0_PROFILE;
    expect(stats.stems, '干数应 = basalStemCount（多干丛生骨架的拓扑基）').toHaveLength(p.basalStemCount);
    const domainMax = p.heightDomain[0] + p.heightDomain[1]!;
    let maxOriginR = 0;
    const azimuths: number[] = [];
    for (const s of stats.stems) {
      const r = Math.hypot(s.originX, s.originZ);
      expect(r, '干基应在基盘圆域内（originR > 0——圆域内散布）').toBeGreaterThan(0);
      expect(r, `干基半径应 ≤ basalOriginRadius×域上界树高 ${p.basalOriginRadius * domainMax}`).toBeLessThanOrEqual(
        p.basalOriginRadius * domainMax,
      );
      maxOriginR = Math.max(maxOriginR, r);
      azimuths.push(Math.atan2(s.originZ, s.originX));
    }
    expect(maxOriginR, '基盘收聚读向（实测最大 0.051——7 干自紧凑基盘发射）').toBeLessThanOrEqual(0.058);
    azimuths.sort((a, b) => a - b);
    let maxGap = azimuths[0]! + Math.PI * 2 - azimuths[azimuths.length - 1]!;
    for (let i = 1; i < azimuths.length; i++) {
      maxGap = Math.max(maxGap, azimuths[i]! - azimuths[i - 1]!);
    }
    expect(maxGap, '干方位应全圆覆盖（均分基相 + clumpAsymmetry 抖动——max 间隙 < π）').toBeLessThan(Math.PI);
    expect(stats.stems[0]!.length, 'rank 长度势差：首干应长于末干（stemRankLength 方位序——实测 0.86 vs 0.65）').toBeGreaterThan(
      stats.stems[stats.stems.length - 1]!.length,
    );
  }, 30000);

  it('干倾角 ⊂ [stemLeanMin, +span] = [6°, 22°] 且群内散布混合（erect at first 直立-斜出谱——实测 10.4–21.1，散布 ≥ 域宽 1/4）', () => {
    const { stats } = buildTracked(SEED0);
    const p = EUONYMUS_SLOT0_PROFILE;
    let min = Infinity;
    let max = -Infinity;
    for (const s of stats.stems) {
      expect(s.leanDeg, `干倾角 ${s.leanDeg} 应 ⊂ 域 [${p.stemLeanMin}, ${p.stemLeanMin + p.stemLeanSpan}]`).toBeGreaterThanOrEqual(p.stemLeanMin);
      expect(s.leanDeg).toBeLessThanOrEqual(p.stemLeanMin + p.stemLeanSpan);
      min = Math.min(min, s.leanDeg);
      max = Math.max(max, s.leanDeg);
    }
    expect(max - min, `干群倾角应散布混合（直立-斜出混合分枝谱——实测 ${min.toFixed(1)}–${max.toFixed(1)}）`).toBeGreaterThanOrEqual(
      p.stemLeanSpan * 0.25,
    );
  }, 30000);

  it('首过渡近地面分枝：l1AttachYs 恰 7 位（每干一侧枝——ts 0.18 侧位；干顶延伸枝属延伸语义不入账）、挂点 Y ≤ (0.18+0.05)×干长、max(l1AttachYs) < 0.25×涌现树高（实测 0.161/1.127 = 14.3%——vs 乔木挂高段语义）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.l1AttachYs, '首过渡侧枝挂点应每干恰一位').toHaveLength(EUONYMUS_SLOT0_PROFILE.basalStemCount);
    const tMax = EUONYMUS_SLOT0_PROFILE.childPlan[0]!.ts[0]! + 0.05; // ts + jitter(±0.05)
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

  it('枝级展开 [7,14,28,56,112]（childPlan 2/2/2/2 叉——首过渡干→L1 + 逐级）+ 各级平均起径严格递减；基干/L1 ≥ 2（实测 2.47）、基干/L4 ≥ 8（实测 10.4）——主次分级可感知判据（osmanthus 同款）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.levelBranches, '枝级展开应 = 7 干 × 2/2/2/2 叉').toEqual([7, 14, 28, 56, 112]);
    const radii = stats.levelMeanStartRadius;
    expect(radii).toHaveLength(5);
    for (let i = 0; i < 4; i++) {
      expect(radii[i]!, `级 ${i} 均起径应大于级 ${i + 1}`).toBeGreaterThan(radii[i + 1]!);
    }
    expect(radii[0]! / radii[1]!, '基干/L1 起径比应 ≥ 2（粗干细枝——实测 0.0146/0.0059）').toBeGreaterThanOrEqual(2);
    expect(radii[0]! / radii[4]!, '基干/L4 起径比应 ≥ 8（实测 0.0146/0.0014）').toBeGreaterThanOrEqual(8);
  }, 30000);

  it(`末两级簇位：cluster level 全 ⊂ {L3, L4} 且两级均有实挂（实测 L3 141 / L4 80——L4 位点多〔336 vs 168〕但枝梢密集区簇级抑制更强，保留侧 L3 反超 = 丛生密布读向）；簇账守恒 保留 ${CLUSTERS_KEPT} + 剔除 ${CLUSTERS_CULLED} = 簇位 ${CLUSTER_SITES}（簇级抑制跨枝共位——修复轮 0.12 收窄后保留率 87.7%，剔除 = 真共位）`, () => {
    const { stats } = buildTracked(SEED0);
    const l4 = stats.clusters.filter((c) => c.level === 3).length;
    const l3 = stats.clusters.filter((c) => c.level === 2).length;
    expect(l3 + l4, '保留簇应全部挂末两级（L3 次级 / L4 末级——家族语义）').toBe(stats.clusters.length);
    expect(l3, 'L3 次级簇应实挂（修复轮实测 168 全保）').toBeGreaterThan(30);
    expect(l4, 'L4 末级簇应实挂（修复轮实测 274/336——抑制收窄后仅真共位剔除）').toBeGreaterThan(30);
    expect(stats.clusters.length + stats.clustersCulled).toBe(
      stats.levelBranches[3]! * EUONYMUS_SLOT0_PROFILE.clustersL3 + stats.levelBranches[4]! * EUONYMUS_SLOT0_PROFILE.clustersL4,
    );
    expect(stats.clusters.length + stats.clustersCulled, '簇位总数应 = 504（L3 56×3 + L4 112×3）').toBe(CLUSTER_SITES);
    expect(stats.clusters.length, `保留簇快照应 = ${CLUSTERS_KEPT}（探针实测——随 seed 浮动属家族机制，快照锁 slot-0）`).toBe(CLUSTERS_KEPT);
    expect(stats.clustersCulled).toBe(CLUSTERS_CULLED);
  }, 30000);

  it('簇-挂点绑定：簇中心 = 挂点位逐位重合（贴枝语义——shrub 契约无 clusterForwardOffset 前移位，vs osmanthus 前移读向）；簇方向 = 单位向量；簇间间隙 ≥ clusterMinSeparation×(ri+rj) 下界（0.3——浮点容差）；r̂ 壳偏置平摊均值 ≥ 0.7（对生散布宽域平摊——理论 ≈ 0.79）', () => {
    const { stats } = buildTracked(SEED0);
    let maxBind = 0;
    let maxUnitErr = 0;
    for (const c of stats.clusters) {
      maxBind = Math.max(maxBind, Math.hypot(c.cx - c.attachX, c.cy - c.attachY, c.cz - c.attachZ));
      maxUnitErr = Math.max(maxUnitErr, Math.abs(Math.hypot(c.dirX, c.dirY, c.dirZ) - 1));
    }
    expect(maxBind, '簇中心到挂点距离应 = 0（贴枝——叶柄 ~1cm 簇紧凑近贴枝）').toBeLessThan(1e-9);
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
    expect(minRatio, '近邻簇对最小间距比应 ≥ clusterMinSeparation 0.3 下界（距离抑制的存活不变量）').toBeGreaterThanOrEqual(
      EUONYMUS_SLOT0_PROFILE.clusterMinSeparation - 1e-6,
    );
    expect(stats.cardRhat).toHaveLength(stats.leafCards);
    const rhatMean = stats.cardRhat.reduce((s, r) => s + r, 0) / stats.cardRhat.length;
    expect(rhatMean, '存活卡 r̂ 均值应 ≥ 0.7（壳偏置 0.44/γ 0.9 平摊）').toBeGreaterThanOrEqual(0.7);
  }, 30000);
});

describe('双包络骨架一致性与分源（D19.2 presetSplitsGeometry——default 自然圆丛 ∥ clipped 修剪几何球）', () => {
  it('双包络皮组逐位相等：组 0 position/normal/uv 逐位一致 + 簇位表/通道表/候选数/簇剔除账全等（骨架/干/簇位生成不读 preset——皮 3710 跨包络恒等的几何侧保证）', () => {
    const d = buildTracked(SEED0, EUONYMUS_SLOT0_PROFILE, 'default');
    const c = buildTracked(SEED0, EUONYMUS_SLOT0_PROFILE, 'clipped');
    const g0 = d.geometry.groups[0]!;
    expect(g0.count, '双包络皮组顶点数应恒等（同拓扑）').toBe(c.geometry.groups[0]!.count);
    expect(g0.count / 3, '皮面跨包络恒等 3710（bark 不读 preset）').toBe(BARK_TRIS_HIGH);
    const sliceOf = (attr: string, result: EuonymusGeometryResult): number[] => {
      const a = result.geometry.getAttribute(attr);
      return Array.from(a.array.slice(g0.start * a.itemSize, (g0.start + g0.count) * a.itemSize) as ArrayLike<number>);
    };
    // normal/uv 逐位相等（平移不变量）
    for (const attr of ['normal', 'uv'] as const) {
      expect(sliceOf(attr, d)).toEqual(sliceOf(attr, c));
    }
    // position：X/Z 逐位相等 + Y 恒差单一常量（贴地平移差——clipped 贴面球底越地 →
    // 全树平移抬升〔实测 +17.5mm〕、default 卡域不越地平移 0〔实测组 0 minY = 0〕；
    // 骨架同源的可断言口径 = X/Z 逐位 + Y 单常量——osmanthusLod Mid⊂High 匹配器同款，
    // 模块头「皮组 position 逐位相等」按此口径读〔平移交互记档回报主代理〕）
    const pd = sliceOf('position', d);
    const pc = sliceOf('position', c);
    expect(pd).toHaveLength(pc.length);
    const yOffset = pc[1]! - pd[1]!;
    for (let i = 0; i < pd.length; i += 3) {
      expect(pd[i]!, `皮组 X 应逐位相等（顶点 ${i / 3}）`).toBe(pc[i]!);
      expect(pd[i + 2]!, `皮组 Z 应逐位相等（顶点 ${i / 3}）`).toBe(pc[i + 2]!);
      expect(pc[i + 1]! - pd[i + 1]!, `皮组 Y 差应恒 = 单一贴地平移常量 ${yOffset}`).toBeCloseTo(yOffset, 6);
    }
    expect(Math.abs(yOffset), '双包络贴地平移差应 ⊂ [0, 40mm]（clipped 球底越地抬升量级域）').toBeLessThanOrEqual(0.04);
    expect(c.stats.clusters).toEqual(d.stats.clusters);
    expect(c.stats.clustersCulled).toBe(d.stats.clustersCulled);
    expect(c.stats.channels).toEqual(d.stats.channels);
    expect(c.stats.cardCandidates).toBe(d.stats.cardCandidates);
    expect(c.stats.stems).toEqual(d.stats.stems);
  }, 30000);

  it(`卡组分源生效：default 叶卡 ${LEAF_DEFAULT} ≠ clipped ${LEAF_CLIPPED}（自然椭球密度场 vs 球面带存活——分源几何）；总面 ${BARK_TRIS_HIGH + LEAF_DEFAULT * 2}/${BARK_TRIS_HIGH + LEAF_CLIPPED * 2} = 皮 3710 + 卡×2（探针快照）；双包络 geometry position 数组互异`, () => {
    const d = buildTracked(SEED0, EUONYMUS_SLOT0_PROFILE, 'default');
    const c = buildTracked(SEED0, EUONYMUS_SLOT0_PROFILE, 'clipped');
    expect(d.stats.leafCards, 'default 卡人口应 = 修复轮复测快照 3330').toBe(LEAF_DEFAULT);
    expect(c.stats.leafCards, 'clipped 卡人口应 = 修复轮复测快照 3045（球面带存活 ≠ 椭球密度场）').toBe(LEAF_CLIPPED);
    expect(d.stats.barkTriangles + d.stats.leafTriangles, 'default 总面应 = 10370').toBe(BARK_TRIS_HIGH + LEAF_DEFAULT * 2);
    expect(c.stats.barkTriangles + c.stats.leafTriangles, 'clipped 总面应 = 9800').toBe(BARK_TRIS_HIGH + LEAF_CLIPPED * 2);
    expect(d.geometry.getAttribute('position').array).not.toEqual(c.geometry.getAttribute('position').array);
    // 双卡互异守恒族级断言（皮跨卡恒等 + 互异 + parity——基线单源）
    assertDualCardAgainstBaseline('euonymus', {
      barkDefault: d.stats.barkTriangles,
      barkAlt: c.stats.barkTriangles,
      totalDefault: d.stats.barkTriangles + d.stats.leafTriangles,
      totalAlt: c.stats.barkTriangles + c.stats.leafTriangles,
      positionsDiffer: true, // 上行 expect 已证互异（互异证据 → 族级守恒面）
    });
  }, 30000);

  it(`clipped 球面带语义（按暴露面断言）：内膛剔除实际命中 bandInteriorCut ${BAND_INTERIOR_CUT} + 贴面投影无条件（projectedCards = 烘焙卡数 ${LEAF_CLIPPED}、全卡心距球心 ∈ Rs×[1−fuzz, 1+fuzz]）+ 朝向改写（卡尖球面外向 dot > 0 + 上举 Δy > 0）；default envelope 零占位（natural 专路不实现）`, () => {
    const c = buildTracked(SEED0, EUONYMUS_SLOT0_PROFILE, 'clipped');
    const d = buildTracked(SEED0, EUONYMUS_SLOT0_PROFILE, 'default');
    // 账目位（stats.envelope——暴露面）
    expect(c.stats.envelope.type).toBe('clipped');
    expect(c.stats.envelope.bandInteriorCut, 'clipped 内膛剔卡应实际命中（修剪球内膛净空——修复轮复测 854）').toBe(BAND_INTERIOR_CUT);
    expect(c.stats.envelope.projectedCards, '贴面投影应无条件作用于全部烘焙卡（= 烘焙卡数 3045）').toBe(c.stats.leafCards);
    expect(c.stats.envelope.sphereRadius, 'clipped 球径应 > 0（shearRadiusRatio 0.50×topY）').toBeGreaterThan(0);
    expect(d.stats.envelope.type, 'default 应 = natural（种级自然默认态）').toBe('natural');
    expect(d.stats.envelope.projectedCards, 'natural 贴面投影账应恒 0（专路零消费）').toBe(0);
    expect(d.stats.envelope.bandInteriorCut).toBe(0);
    // 几何位：全卡心贴球带（投影 newR = Rs×(1 + fuzz×(2h−1)) ∈ Rs×[1−fuzz, 1+fuzz]）
    // ——球心 Y 按「stats 锚 + 贴地平移域」扫描拟合（clipped 贴面球底越地 → 全树平移
    // 抬升，平移真值不可从暴露面复原——组 0 存储 minY ≠ 平移量〔bark 内埋顶点可越 0〕；
    // 拟合球心应存在且平移量 ⊂ [0, 40mm] 抬升域）
    const fuzz = EUONYMUS_ENVELOPE_PRESETS.clipped.shearedSurface.shearFuzz;
    const rs = c.stats.envelope.sphereRadius;
    const centers = cardRootMidpoints(c);
    expect(centers).toHaveLength(c.stats.leafCards);
    const fit = sphereBandFit(centers, c.stats.envelope.sphereCenterY, rs, fuzz);
    expect(fit.out, '应存在零违例球心（全卡心共球——贴面投影无条件作用于全部烘焙卡；实测拟合平移 +17.5mm）').toBe(0);
    expect(fit.shift, '拟合平移量应 ⊂ [0, 40mm] 抬升域（贴面球底越地 ~2cm + 卡伸出的量级域）').toBeGreaterThanOrEqual(0);
    expect(fit.shift).toBeLessThanOrEqual(0.04);
    const cy = fit.cy;
    let bandBad = 0;
    let outwardBad = 0;
    let liftBad = 0;
    const pos = c.geometry.getAttribute('position');
    const card = c.geometry.groups[1]!;
    for (let k = 0; k < centers.length; k++) {
      const cc = centers[k]!;
      const dist = Math.hypot(cc.x, cc.y - cy, cc.z);
      if (dist < rs * (1 - fuzz) - 1e-4 || dist > rs * (1 + fuzz) + 1e-4) bandBad++;
      // 卡尖方向（顶点 5 − 顶点 0 = 卡长方向×卡长）：**上半球 + 赤道带 = 球面外向**
      // （修剪面叶片外向读向）；**下半球贴地上举带**（outward.y ≤ −0.35 的深处
      // ——修复轮衍生修复：密度上修后球底卡外向下扎越地致全树平移悬空，底部枝叶
      // 上贴 = 贴地球底读向）断言 dir.y > 0（卡尖上举）
      const base = card.start + k * 6;
      const dx = pos.array[(base + 5) * 3]! - pos.array[base * 3]!;
      const dy = pos.array[(base + 5) * 3 + 1]! - pos.array[base * 3 + 1]!;
      const dz = pos.array[(base + 5) * 3 + 2]! - pos.array[base * 3 + 2]!;
      const outx = cc.x / (dist || 1);
      const outy = (cc.y - cy) / (dist || 1);
      const outz = cc.z / (dist || 1);
      if (outy > -0.35) {
        if (dx * outx + dy * outy + dz * outz <= 0) outwardBad++;
      } else {
        const len = Math.hypot(dx, dy, dz) || 1;
        if (dy / len <= 0) outwardBad++; // 贴地上举带：卡尖应上举（dir.y > 0）
      }
      // 上举 = 相对球面外向恒上倾（dir = normalize(outward + 下探增强 lift·UP)——
      // 全域 dir.y > outward.y，非绝对向上）
      const len = Math.hypot(dx, dy, dz) || 1;
      if (dy / len <= outy + 1e-9) liftBad++;
    }
    expect(bandBad, '全部烘焙卡心应贴球带 Rs×[1−fuzz, 1+fuzz]（贴面投影 + 内膛剔除的几何证据——内膛存活卡会落带外）').toBe(0);
    expect(outwardBad, 'clipped 卡尖应球面外向（上半球/赤道带）或上举（下半球贴地带——修复轮衍生修复的朝向语义）').toBe(0);
    expect(liftBad, 'clipped 卡尖应相对外向恒上倾（朝向改写 = 外向 + 上举〔下半球增强〕）').toBe(0);
  }, 30000);

  it('EUONYMUS_ENVELOPE_PRESETS schema 封闭：两态开关键恰 envelopeType + shearedSurface、剪切面组恰三参数、全数值叶 ⊂ [0, 1)（无任何结构计数/候选数字段——K 不进包络表 = 双包络 rng 恒等的结构性保证；深锁见 euonymusShapeSlots 分件）', () => {
    expect(Object.keys(EUONYMUS_ENVELOPE_PRESETS).sort()).toEqual(['clipped', 'default']);
    for (const id of ['default', 'clipped'] as const) {
      const sw = EUONYMUS_ENVELOPE_PRESETS[id];
      expect(Object.keys(sw).sort(), `${id} 包络开关键应封闭`).toEqual(['envelopeType', 'shearedSurface']);
      expect(Object.keys(sw.shearedSurface).sort(), `${id} 剪切面组键应封闭`).toEqual([
        'shearCenterRatio',
        'shearFuzz',
        'shearRadiusRatio',
      ]);
      for (const v of Object.values(sw.shearedSurface)) {
        expect(v, `${id} 剪切面数值应为比值域 [0, 1)——任何 ≥1 整数计数（K/簇位/干数）进表即红`).toBeGreaterThanOrEqual(0);
        expect(v).toBeLessThan(1);
      }
    }
  }, 30000);

  it(`双包络 bbox：default h 1.127 / clipped 1.060（clipped 贴面球压低冠顶——分源可辨）+ w 1.124/1.108；通透账守恒：survivors = 候选 ${CARD_CANDIDATES} − 通道 ${CHANNEL_REJECTS} − 密度场（default ${GRADIENT_DEFAULT} / clipped ${GRADIENT_CLIPPED}〔含内膛 ${BAND_INTERIOR_CUT}〕）`, () => {
    for (const [preset, h, w] of [
      ['default', 1.13, 1.16],
      ['clipped', 1.063, 1.108],
    ] as const) {
      const r = buildTracked(SEED0, EUONYMUS_SLOT0_PROFILE, preset);
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      expect(b.max.y - b.min.y, `${preset} slot-0 涌现树高应 = 修复轮复测快照`).toBeCloseTo(h, 2);
      expect(Math.max(b.max.x - b.min.x, b.max.z - b.min.z), `${preset} slot-0 涌现冠幅应 = 修复轮复测快照`).toBeCloseTo(w, 2);
      expect(r.stats.channelRejects, `${preset} 通道剔卡应 = 修复轮快照 1339（双包络共读——骨架同源）`).toBe(CHANNEL_REJECTS);
      expect(r.stats.gradientRejects, `${preset} 密度场剔卡应 = 修复轮快照`).toBe(preset === 'default' ? GRADIENT_DEFAULT : GRADIENT_CLIPPED);
      expect(
        r.stats.leafCards,
        `${preset} 通透账应守恒（存活 = 候选 − 通道 − 密度场）`,
      ).toBe(r.stats.cardCandidates - r.stats.channelRejects - r.stats.gradientRejects);
      expect(r.stats.cardCandidates, '卡候选账应 = 保留簇 442 × K 12').toBe(CARD_CANDIDATES);
    }
  }, 30000);
});

describe('组序与结构计数（D15 恰 2 组 + 三档皮拓扑快照 + 零花卡零果卡；皮面三档数值经 harness 基线单源）', () => {
  it('恰 2 组（皮 0 / 卡 1——materialIndex 契约序）+ 皮拓扑三档快照（基线单源——槽间/包络间恒等的结构性保证）+ 组账守恒（组 0 = 纯皮、组 1 = 叶卡 × 2）', () => {
    const barkByLevel = { high: 0, mid: 0, low: 0 } as Record<ProceduralLevel, number>;
    for (const level of LEVELS) {
      const r = buildTracked(SEED0, EUONYMUS_SLOT0_PROFILE, 'default', level);
      expect(r.geometry.groups, `${level} 应恰 2 组（D15 免组膨胀）`).toHaveLength(2);
      expect(r.geometry.groups[0]!.materialIndex).toBe(0);
      expect(r.geometry.groups[1]!.materialIndex).toBe(1);
      barkByLevel[level] = r.stats.barkTriangles;
      expect(r.geometry.groups[0]!.count / 3, `${level} 组 0 三角 = 纯皮拓扑`).toBe(r.stats.barkTriangles);
      expect(r.geometry.groups[1]!.count / 3, `${level} 组 1 三角 = 叶卡 × 2`).toBe(r.stats.leafCards * 2);
    }
    assertBarkTopologyAgainstBaseline('euonymus', barkByLevel);
  }, 60000);

  it('零花卡零果卡（花 5–7mm 白绿 Insignificant / 果 mm 级亚像素——Step 1 裁定双不建模）：stats 无任何 flower/fruit 账字段（灌木族果卡线候选首位记档归族门）', () => {
    const { stats } = buildTracked(SEED0);
    expect(
      Object.keys(stats).filter((k) => k.toLowerCase().includes('flower')),
      '花账字段应不存在（Insignificant 不建模）',
    ).toHaveLength(0);
    expect(
      Object.keys(stats).filter((k) => k.toLowerCase().includes('fruit')),
      '果账字段应不存在（亚像素不建模——果卡线候选归族门）',
    ).toHaveLength(0);
    expect(stats.leafCards, '叶卡应存在（叶卡独占卡组）').toBeGreaterThan(0);
  }, 30000);
});

describe('uv 域契约与顶点属性（冻结接口①修复轮——域分配反向：叶卡 [0.0, 5.95] / 皮 [6.0, 6.97]，域阈值 6.0；叶卡 u = 卡内横向 0–1 空间坐标）', () => {
  /** 6 顶点卡横向坐标期望布局（emitCard 顶点流 r0 r1 t1 | r0 t1 t0——r0 左缘 0 / r1·t1 右缘 1 / t0 左缘 0） */
  const U_LAYOUT = [0, 1, 1, 0, 1, 0] as const;
  it('卡组 v 全 ⊂ [0.0, 5.95]（叶卡独占 v < 6——族内花簇域让渡，零花卡）+ u = 卡内横向空间坐标 {0,1}（r0/t0 左缘 0、r1/t1 右缘 1——osmanthus 叶卡同契约，修复轮冻结改写）+ aLeafRand 同卡 6 顶点同值 ∈ [0,1)（逐卡相位唯一宿主）+ 卡内 v 根（叶基 0.0）→ 尖（叶尖 5.95）单调；皮组 v 全 ⊂ [6.0, 6.97]（逐管归一弧长 + 底盖带中位 6.485 ∈ 域内）', () => {
    const result = buildTracked(SEED0, EUONYMUS_SLOT0_PROFILE, 'clipped');
    const uv = result.geometry.getAttribute('uv');
    const rand = result.geometry.getAttribute('aLeafRand');
    const card = result.geometry.groups[1]!;
    let leafVerts = 0;
    let uBad = 0;
    let vMonoBad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const cardRand = rand.array[base]!;
      if (cardRand < 0 || cardRand >= 1) uBad++; // 相位宿主值域（逐卡 ∈ [0,1)）
      for (let k = 0; k < 6; k++) {
        const u = uv.array[(base + k) * 2]!;
        const v = uv.array[(base + k) * 2 + 1]!;
        if (v < 0 - 1e-6 || v > 5.95 + 1e-6) uBad++; // 卡域越界即红（含误入皮域 ≥ 6）
        if (Math.abs(u - U_LAYOUT[k]) > 1e-9) uBad++; // 横向空间坐标布局（左缘 0 / 右缘 1）
        if (rand.array[base + k]! !== cardRand) uBad++; // aLeafRand 同卡 6 顶点同值
        leafVerts++;
      }
      const vRoot = uv.array[base * 2 + 1]!;
      const vTip = uv.array[(base + 2) * 2 + 1]!;
      if (vTip <= vRoot) vMonoBad++;
    }
    expect(leafVerts, '卡组顶点数应 = 叶卡 × 6').toBe(result.stats.leafCards * 6);
    expect(uBad, '卡组 v 应全 ⊂ [0.0, 5.95] 且 u = 横向空间坐标布局 + aLeafRand 同卡同值').toBe(0);
    expect(vMonoBad, '卡内 v 应根→尖单调（叶基 → 叶尖）').toBe(0);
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

  it('aLeafRand ∈ [0,1) 同卡 6 顶点同值 / 皮组恒 0；aBend 卡内根→尖非降（根 0.12·hw ≤ 尖 0.52+0.44·hw——叶卡两档快颤顶点契约实值，分档在 3b 材质侧）/ 皮组恒 0', () => {
    const result = buildTracked(SEED0);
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
  }, 30000);

  it('aSeed 几何零提供（实例级个体相位归 Runtime/D20.4——InstancedMesh 实例属性）+ 无 aCrownQ（远景 canopy 代理属性——3c 域）+ 属性集恰五属性（merge 一致性）', () => {
    const result = buildTracked(SEED0, EUONYMUS_SLOT0_PROFILE, 'clipped');
    expect(result.geometry.getAttribute('aSeed'), 'aSeed 属性应不存在（几何零提供——实例级归 Runtime）').toBeUndefined();
    expect(result.geometry.getAttribute('aCrownQ'), 'aCrownQ 应不存在（远景代理属性——3c 域）').toBeUndefined();
    for (const attr of ['position', 'normal', 'uv', 'aLeafRand', 'aBend'] as const) {
      expect(result.geometry.getAttribute(attr), `属性 ${attr} 应存在（merge 属性集一致）`).toBeTruthy();
    }
  }, 30000);
});

describe('decussate 对生对（Celastraceae 对生科征——跨科同表达先例链第四例；修复轮存活 3330 卡下对生对大样本，等 r̂ 相邻对 = 对生对口径；**3D 方向 + 贴地平移自标定口径**——stats 簇心为平移前坐标、几何卡为平移后，平移真值不可从暴露面直读〔组 0 存储 minY = 原始 bark 最低点 + 平移量〕，用对生对中点 Y 均值自标定；clipped 朝向改写让位修剪面——断言域限定 default）', () => {
  /** default High 全烘焙卡按簇分组（簇内烘焙序 = 候选 j 序——对生对 (j 偶, j+1) 相邻） */
  function clusterCards(result: EuonymusGeometryResult) {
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
    const groups: { ci: number; cards: { x: number; y: number; z: number }[]; rhats: number[] }[] = [];
    let idx = 0;
    for (let ci = 0; ci < result.stats.clusterLeaves.length; ci++) {
      const n = result.stats.clusterLeaves[ci]!;
      groups.push({
        ci,
        cards: mids.slice(idx, idx + n),
        rhats: result.stats.cardRhat.slice(idx, idx + n),
      });
      idx += n;
    }
    return groups;
  }

  /** 对生对检测（簇内等 r̂ 相邻对）+ 贴地平移自标定（对生对中点 ≈ 簇心——Y 均值差 =
   *  平移量：对生对结构对自身簇心对齐的最小二乘读数，无硬编码补偿） */
  function detectPairs(result: EuonymusGeometryResult) {
    const groups = clusterCards(result);
    const pairs: {
      a: { x: number; y: number; z: number };
      b: { x: number; y: number; z: number };
      ci: number;
      cx: number;
      cy: number;
      cz: number;
    }[] = [];
    for (const g of groups) {
      const cl = result.stats.clusters[g.ci]!;
      for (let k = 0; k + 1 < g.cards.length; k++) {
        if (g.rhats[k] !== g.rhats[k + 1]) continue; // 非对生对（不同节位）
        pairs.push({ a: g.cards[k]!, b: g.cards[k + 1]!, ci: g.ci, cx: cl.cx, cy: cl.cy, cz: cl.cz });
      }
    }
    const shift =
      pairs.length > 0
        ? pairs.reduce((s, p) => s + (p.a.y + p.b.y) / 2 - p.cy, 0) / pairs.length
        : 0;
    return { groups, pairs, shift };
  }

  it('对内共享节位 r̂：簇内相邻卡等 r̂ 的对生对大量存在（对首卡落值、对次卡无条件消费后复用——osmanthus 冻结接口④消费-丢弃变体）+ 对内反向率 ≥ 95%（3D——对生对正对 180°，jitter ±0.20 rad + wobble 0.15 自然不齐容差）', () => {
    const result = buildTracked(SEED0);
    const { pairs, shift } = detectPairs(result);
    expect(pairs.length, '对生对样本应充足（等 r̂ 相邻对——修复轮存活 3330 卡的对内双存活对）').toBeGreaterThan(80);
    expect(shift, '自标定平移量应 ⊂ [−1mm, 20mm]（贴地平移抬升域——default 实测 +7.5mm〔骨架 bark 内埋顶点 −6.4mm 钉住平移，卡域不越地〕）').toBeGreaterThanOrEqual(-0.001);
    expect(shift).toBeLessThanOrEqual(0.02);
    let oppBad = 0;
    for (const p of pairs) {
      // 对生对正对：两卡自簇心（Y 经平移补偿）方向的点积 < 0（符号与归一无关）
      const dax = p.a.x - p.cx;
      const day = p.a.y - p.cy - shift;
      const daz = p.a.z - p.cz;
      const dbx = p.b.x - p.cx;
      const dby = p.b.y - p.cy - shift;
      const dbz = p.b.z - p.cz;
      if (dax * dbx + day * dby + daz * dbz >= 0) oppBad++;
    }
    expect(oppBad / pairs.length, `对内反向率应 ≥ 95%（3D 实测 ${(100 * (1 - oppBad / pairs.length)).toFixed(1)}%——对生对正对语义；修复轮 1408 对全反向）`).toBeLessThanOrEqual(0.05);
  }, 30000);

  it('对间 |dot| 均值 ≤ 0.5（decussate 交互 90° 正交带——φ_j = ⌊j/2⌋×90° 同簇对间方位谱的 3D 混合读数；clipped 朝向改写为球面外向、对生方位语言让位修剪面——断言域限定 default 记档）', () => {
    const result = buildTracked(SEED0);
    const { pairs, shift } = detectPairs(result);
    // 对方向 = 对首卡自簇心方位（节位轴——正反对称 |dot| 不变号；Y 经平移补偿），
    // 按簇聚合 → 同簇对间组合 |dot|
    const byCluster: [number, number, number][][] = result.stats.clusters.map(() => []);
    for (const p of pairs) {
      const dx = p.a.x - p.cx;
      const dy = p.a.y - p.cy - shift;
      const dz = p.a.z - p.cz;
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
    expect(absDotSum / checked, `对间 |dot| 均值应 ≤ 0.5（3D 随机基线 0.5——同簇对方位谱非随机；修复轮实测 0.477 = decussate 理论混合基线 + wobble/tilt 噪声）`).toBeLessThanOrEqual(0.5);
  }, 30000);
});

describe('贴地契约、体量带与参数面（8 槽 × 双包络 ↔ proceduralProfile 声明带对账）', () => {
  it('minY 三档 × 双包络六组合全 0（底部中心原点——贴地平移语义不随档与包络变化）', () => {
    for (const level of LEVELS) {
      for (const preset of ['default', 'clipped'] as const) {
        const r = buildTracked(SEED0, EUONYMUS_SLOT0_PROFILE, preset, level);
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 60000);

  it('8 槽 High 双包络 h/w ⊂ meta.proceduralProfile 声明带（heightRange [0.65, 1.9] / widthRange [0.78, 1.9]——实测带 h 0.66–1.85 / w 0.80–1.86 的声明面收拢）；slot-0 锚 default 涌现 1.127 ⊂ 锚 1.1 ±10% 宽带（clipped 1.060——贴面球压低）；皮拓扑跨槽恒等（harness 族级断言——基线单源）', () => {
    const range = assetMeta.proceduralProfile!;
    const heightRange = range.heightRange!;
    const widthRange = range.widthRange!;
    const barkHighBySlot: number[] = [];
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'clipped'] as const) {
        const r = buildTracked(
          morphSeedOf(ASSET_ID, slot),
          EUONYMUS_SHAPE_PROFILES[Math.min(slot, EUONYMUS_SHAPE_PROFILES.length - 1)]!,
          preset,
        );
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        const h = b.max.y - b.min.y;
        const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
        expect(h, `slot-${slot} ${preset} 涌现高应 ⊂ 声明带 [${heightRange.min}, ${heightRange.max}]`).toBeGreaterThanOrEqual(heightRange.min);
        expect(h).toBeLessThanOrEqual(heightRange.max);
        expect(w, `slot-${slot} ${preset} 涌现宽应 ⊂ 声明带 [${widthRange.min}, ${widthRange.max}]`).toBeGreaterThanOrEqual(widthRange.min);
        expect(w).toBeLessThanOrEqual(widthRange.max);
        expect(r.stats.barkTriangles, `slot-${slot} ${preset} 皮拓扑应跨槽恒等 ${BARK_TRIS_HIGH}（结构计数类）`).toBe(BARK_TRIS_HIGH);
        if (preset === 'default') barkHighBySlot.push(r.stats.barkTriangles);
      }
    }
    assertBarkTopologyAgainstBaseline('euonymus', { high: BARK_TRIS_HIGH, mid: BARK_TRIS_MID, low: BARK_TRIS_LOW }, barkHighBySlot);
    const anchor = buildTracked(SEED0);
    anchor.geometry.computeBoundingBox();
    const h0 = anchor.geometry.boundingBox!.max.y - anchor.geometry.boundingBox!.min.y;
    expect(h0, 'slot-0 default 涌现树高应 ⊂ 锚 1.1 ±10% 宽带（修复轮实测 1.130——+2.7%）').toBeGreaterThanOrEqual(0.99);
    expect(h0).toBeLessThanOrEqual(1.21);
  }, 60000);

  it('外密内疏：内核（q<0.4）保留率显著低于外壳（q>0.6）（丛发射椭球密度场——壳芯梯度；实测内核 0.10 vs 外壳 0.68）', () => {
    const { stats } = buildTracked(SEED0);
    const innerCand = stats.qCandidates[0]! + stats.qCandidates[1]!;
    const innerSurv = stats.qSurvived[0]! + stats.qSurvived[1]!;
    const shellCand = stats.qCandidates[3]! + stats.qCandidates[4]!;
    const shellSurv = stats.qSurvived[3]! + stats.qSurvived[4]!;
    expect(innerCand, '内核应有候选卡').toBeGreaterThan(20);
    const innerRet = innerSurv / innerCand;
    const shellRet = shellSurv / shellCand;
    expect(shellRet, '外壳保留率应 ≥ 0.5（修复轮 keep 0.95 后壳带保留 0.89——密生档）').toBeGreaterThanOrEqual(0.5);
    expect(innerRet / shellRet, `内核/外壳保留率比应 ≤ 0.55（修复轮实测 ${(innerRet / shellRet).toFixed(3)}——外密内疏）`).toBeLessThanOrEqual(0.55);
  }, 30000);

  it('资产路由（build 入口）：非槽种子回落 slot-0（profileForSeed O(8) 纯查表——与几何直调 slot-0 同 rng 逐位一致）；槽间真实差异（slot-2 卡人口 ≠ slot-0、皮恒 3710）', () => {
    const foreign = trackSource(buildAsset({ seed: 12345 }));
    const direct = buildTracked(12345, EUONYMUS_SLOT0_PROFILE);
    expect(
      foreign.geometry.getAttribute('position').array,
      '非槽种子经 build 入口应回落 slot-0 profile（与几何直调 slot-0 同 rng 逐位同果）',
    ).toEqual(direct.geometry.getAttribute('position').array);
    const s2 = trackSource(buildAsset({ seed: morphSeedOf(ASSET_ID, 2) }));
    const s0 = trackSource(buildAsset());
    expect(s2.geometry.groups[0]!.count, '槽路由后皮拓扑仍恒等（结构计数跨槽恒等）').toBe(s0.geometry.groups[0]!.count);
    expect(s2.geometry.groups[1]!.count, '槽间卡人口应真实差异（slot-2 宽扁开展端 ≠ slot-0 标准组合——非伪差异）').not.toBe(
      s0.geometry.groups[1]!.count,
    );
  }, 60000);

  it('canopyDensity 压低 → 叶卡数显著下降（同 seed 同拓扑，密度场真实消费——default 无键控的干净路径）', () => {
    const base = buildTracked(SEED0);
    const sparse = buildTracked(SEED0, { ...EUONYMUS_SLOT0_PROFILE, canopyDensity: 0.25 });
    expect(sparse.stats.barkTriangles, '皮拓扑不受密度影响').toBe(base.stats.barkTriangles);
    expect(sparse.stats.leafCards, '密度压低 0.92→0.25 应显著降叶卡（< 50%）').toBeLessThan(base.stats.leafCards * 0.5);
  }, 30000);
});
