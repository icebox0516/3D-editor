/**
 * tests/runtime/procedural/tree/rhododendronStructure.test.ts —— 杜鹃多干开张
 * 近球形密丛骨架结构真实性测试（T014.7 Step 2 + 3a；**族级断言走
 * shrubFamilyHarness**——rng 六组合恒等 / 皮面三档 / 确定性 / 双卡互异守恒
 * 期望值唯一源 = docs/procedural-assets/baselines/shrub-engineering-baseline.json
 * 的 rhododendron 成员行〔本资产 Step 3a 探针实测 2026-10-12 回填——数值零
 * 发明〕；**灌木族第七成员 + 族内观花子域第三例 + 杜鹃花科灌木首例 + 春花轴
 * 首例 + 漏斗花冠构型族内首例 + 定稿后第五纯消费成员 + 互生单叶小卡〔hibiscus
 * 单叶同型第五消费〕+ 顶生簇朵级花卡〔rosa 集生簇方法的顶位化改写——「花
 * 2–3(–6) 朵簇生枝顶」〕+ 双卡 default 盛花 ∥ foliage 无花（**卡序反转惯例
 * 第三例——两例即惯例后首个纯消费验证**）的断言面**）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildRhododendronGeometry 消费扩展
 * stats；资产入口契约〔asset_shrub_rhododendron.asset，收尾 Step 交付〕的
 * 几何面归本件 + Lod 分件）：
 * - 确定性：同 seed + 同 profile + 同 preset 两次构建 → 全属性逐位相等、stats
 *   全等（default/foliage 双卡各锁）；profile 缺省 = slot-0 显式传入逐位一致；
 * - **双卡 rng 消费恒等（profile 模块头设计①②③的测试锁）**：slot-0 三档 ×
 *   双卡六组合 rng 消费次数全等 **36684**（基线单源——骨架/干/枝/簇位/叶位/
 *   花位候选生成全程不读 preset——**卡序反转惯例第三例**：preset 只进「消费后
 *   映射」〔default L4 顶位簇候选末 n 位 → 顶生簇朵级花卡 ∥ foliage 恒全单叶
 *   卡〕；档位只改发射、省略不省略消费；**顶生簇派生零 rng**（簇人口 n =
 *   2 + ⌊h³×5⌋ ∈ {2..6} / 朵位环方位 / 微仰谱全为 posHash 确定性散列）；
 * - **多干开张近球形密丛骨架（4 级链 + 首过渡中低位）**：干数 =
 *   basalStemCount 6、originR ≤ basalOriginRadius×域上界树高、方位全圆覆盖、
 *   rank 长度势差首干 > 末干；干倾角 ⊂ [7°, 14°] **开张谱**（「开张近球形冠」
 *   hab2 双问——rosa 5–13° 直立圆整谱之上微开一档〔探针回调终值：初值
 *   8–18° 涌现 w/h 1.34 越族带上界 → 收档〕）+ 中干径 Ø ⊂ [0.7, 1.9]cm
 *   （「branches many and fine」细干带的工程干径档）；**首过渡中低位分枝**
 *   （childPlan[0].ts 0.22——挂点 Y ≥ 0.15×干长、min(l1AttachYs) ⊂ (0.08,
 *   0.28)×涌现树高：多干纤细密丛下段带〔族谱系：euonymus 0.14–0.18 近地面 ↔
 *   rosa 0.30 中下位〕）；枝级展开 **[6, 12, 24, 48, 96]**（4 级链 2/2/2/2
 *   ——「branches many and fine」自由分枝；**过渡索引 level+1** 的算术锁）+
 *   各级平均起径严格递减；末两级（L3/L4）簇位实挂 + 簇账守恒（保留 343〔L3
 *   144 + L4 199——顶位簇 L3 48 / L4 79〕+ 剔除 89 = 簇位 432）；簇中心 =
 *   挂点位（贴枝）；簇间间隙 ≥ clusterMinSeparation 下界；r̂ 均值 ≥ 0.7；
 *   **枝端簇生读向**（L3/L4 簇位全落 t ≥ clusterInnerStart 外段带）；
 * - **双卡骨架一致性与分源（D19.2 presetSplitsGeometry——骨架共享 rng 恒等）**：
 *   皮组 X/Z 逐位相等 + Y 恒差单一贴地平移常量 + 簇位/通道/候选/通透账全等
 *   （**皮 3180 跨卡恒等**——bark 不读 preset 的结构性保证）；卡组分源生效
 *   （default 2072 单叶 + 212 花 ≠ foliage 2284 全单叶〔校准轮后——q≥0.72 外冠壳路由〕；**对账不变量：foliage.
 *   leafCards = default.leafCards + default.flowerCards〔= 2072+212〕——花卡
 *   1:1 置换零减载的守恒**）；foliage 恒零花卡（结构性保证）；
 *   RHODODENDRON_CARD_PRESETS schema 封闭 + 两卡源包络恒 natural（014.7
 *   裁定 6/9/7 无 clipped）；
 * - 组序恰 2（D15：皮 0 / 卡 1）+ 皮拓扑三档快照 3180/876/492（Mid = 基盖+
 *   基干+L1+L2〔L3/L4 不发射 + 隔 1 抽 1〕/ Low = 基盖+基干+L1）+ 组账守恒；
 * - **uv 三域契约（冻结接口 2）**（族规范第六→第七数据点——域阈值 3.0 / 6.0）：
 *   卡组按 v 分流——单叶卡块 v ⊂ [0.0, 2.97] 且 u = 横向空间坐标 {0,1} 布局
 *   （014.1 修复轮族契约——禁相位式）；花卡块 v ⊂ [3.0, 5.95] 且 u = 逐卡相位
 *   （6 顶点同值 = aLeafRand——花木族花卡契约，横向空间坐标由 3b 方案 A 位置
 *   投影重建）；卡内 v 根→尖单调；域间隙 (2.97,3.0)/(5.95,6.0) 零几何；皮组
 *   v ⊂ [6.0, 6.97]（逐管归一弧长——**枝龄 v 域门控两段谱第七式**：嫩端棕褐 ↔
 *   老端灰黄，色锚 ANCHORS.stemYoung/stemOld 单源、段点阈值归 3b + 底盖带
 *   中位）；顶点属性 aLeafRand/aBend 契约 + aSeed 零提供 + 属性集恰五；
 * - **互生单叶卡组织（水平放射外向 + 上举——黄金角单侧螺旋序列 + 单叶全幅
 *   滚转 [0,π)）**：卡长轴竖向分量 |dirY| ≤ 0.5 占比 ≥ 95%（水平放射外向
 *   ——互生单叶列方位律）+ 卡宽 ⊂ profile leafWidth 域 [0.03, 0.05] 带外沿 +
 *   **单叶全幅滚转锁**（hibiscus 单叶自由扭转语言：叶卡面法线 |n·UP| 均值
 *   ⊆ [0.45, 0.78] 且 |n·UP| < 0.5 占比 ≥ 15%——自由扭转读向；vs rosa 复叶
 *   收敛带 ±0.35 的 |n·UP| ≥ 0.93 近同面锁——单叶/复叶卡语言的差分位）；
 * - **default 花卡结构（顶生簇朵级卡断言面——裁定 1 + 校准回调 2026-10-12）**：
 *   花卡全挂 **L4 冠壳外带簇**（flowerCardClusters → cluster.level = 3 && q ≥
 *   RHODODENDRON_FLOWER_SHELL_Q——「花 2–3(–6) 朵簇生枝顶」FRPS＝FOC
 *   "terminal"＝Bean's 的顶芽层语义 + 3c 像素量化缺口的外冠化路由门：顶位
 *   语义 = 末级枝顶的冠壳外带子集〔冠内深位簇〔含深位顶位簇〕恒叶——包络
 *   cap 内推不达面的纯隐面三角剔除〕）；**每簇花卡数 ⊆ [0,
 *   6]**（顶生簇人口 n = 2 + ⌊h³×5⌋ ∈ {2..6} 的结构性上限——实现计数可因
 *   通透过滤低于 n，恒不超 6；{2,3} ≈ 74% 主档 + {4,5,6} ≈ 26% 稀端——「2–3
 *   (–6)」的工程分布）；**外向仰面姿态**（仰角 ⊂ [+30°, +55°] 设计带——
 *   hibiscus 外向仰面带同档；几何锁：花面法线竖向分量 =
 *   +sin(tiltDeg) 逐卡吻合〔仰法线——vs rosa 微俯 −sin(nod) 的朝向差分〕）+
 *   **花位短梗派生账**（花卡中心恒低于簇心 0.2–1.8cm——短梗微垂读向；到簇心
 *   距离 ≤ 17cm——实际叶幕包络投影〔cap 15cm〕+ 环散布 2cm + 短梗下移的零
 *   rng 派生账）；**花卡人口带 8 槽 93–293 且全 > 0**（盛花满丛被覆统计态
 *   ——hab2 花覆外冠六至七成 + hab4 花海群相；slot-0 = 212 快照）；
 * - 贴地与体量：minY 六组合全 0；8 槽 High 双卡 h ⊂ [1.10, 2.05] / w ⊂ [1.15,
 *   2.25]（体量主档 1.0–2.5m 涌现读数）；**涌现 w/h ⊂ [0.85, 1.20] ⊆ 族工程
 *   带 [0.74, 1.22]**（基线单源——无越带槽〔vs 配置面裁定谱带锁 [0.86,
 *   1.20] 的 ShapeSlots 分件〕；校准回调：外冠化包络投影花位使宽扁槽带微
 *   增——default 实测 0.912–1.197〔原 0.858–1.120〕/ foliage 0.858–1.120
 *   不变，族带不动）；slot-0 锚涌现 ⊂ 锚
 *   1.5 ±10%；外密内疏
 *   （内核/外壳保留率比 ≤ 0.90——密丛地板下段抬升的合成读数）；槽间真实差异
 *   （slot-7 ≠ slot-0、皮恒 3180）；canopyDensity 压低 → 卡数显著下降（密度场
 *   真实消费）。
 * 边界：构建产物 afterEach 统一 dispose。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildRhododendronGeometry } from '../../../../src/runtime/procedural/tree/rhododendron/rhododendronGeometry';
import type { RhododendronGeometryResult } from '../../../../src/runtime/procedural/tree/rhododendron/rhododendronGeometry';
import { RHODODENDRON_FLOWER_CARD_W_MID, RHODODENDRON_FLOWER_SHELL_Q } from '../../../../src/runtime/procedural/tree/rhododendron/rhododendronGeometry';
import {
  RHODODENDRON_CARD_PRESETS,
  RHODODENDRON_SHAPE_PROFILES,
  RHODODENDRON_SLOT0_PROFILE,
} from '../../../../src/runtime/procedural/tree/rhododendron/rhododendronShapeProfile';
import type { RhododendronCardPresetId } from '../../../../src/runtime/procedural/tree/rhododendron/rhododendronShapeProfile';
import {
  assertBarkTopologyAgainstBaseline,
  assertBuildDeterminism,
  assertDualCardAgainstBaseline,
  assertRngLedgerAgainstBaseline,
  loadShrubBaseline,
} from '../../../support/procedural-tree/shrubFamilyHarness';

const ASSET_ID = 'asset_shrub_rhododendron';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** 族级断言期望值唯一源 = 工程基线（本资产 Step 3a 探针实测回填成员行——rng
 *  六组合恒等 / 皮面三档经 shrubFamilyHarness 消费，本文件族级数值零硬编码） */
const shrubBaseline = loadShrubBaseline();
/** slot-0 rng 消费恒等数值（Step 3a 探针实测入基线 2026-10-12，包裹闭包逐调用
 *  计数——任何条件跳过消费都违约；**三档 × 双卡六组合恒等**：档位只改发射、
 *  preset 只进消费后映射——模块头设计①②③；跨槽/跨 seed 随保留簇数变化（通透
 *  roll 计数 = 候选数——家族机制） */
const RNG_CALLS_LOCK = shrubBaseline.rngLedger.members.rhododendron!.rngConstantAcrossSixCombos;
/** 皮拓扑面数三档快照（槽间/卡源间恒等——结构性保证；High = 基盖 36 + 基干 360
 *  + L1 480 + L2 576 + L3 576 + L4 1152；Mid = 36 + 216 + 240 + 384〔L3/L4 不
 *  发射 + 隔 1 抽 1〕；Low = 36 + 216 + 240〔基干 + L1 极简管〕） */
const BARK_TRIS_HIGH = shrubBaseline.barkTopology.members.rhododendron!.high;
const BARK_TRIS_MID = shrubBaseline.barkTopology.members.rhododendron!.mid;
const BARK_TRIS_LOW = shrubBaseline.barkTopology.members.rhododendron!.low;
/** slot-0 双卡分项快照（探针实测——密度场〔恒 natural〕存活映射 + default L4
 *  冠壳外带簇候选末 n 位路由〔校准回调 2026-10-12〕；对账不变量：foliage
 *  2284 = default 2072 + 212——花卡 1:1 置换零减载守恒） */
const LEAF_DEFAULT = 2072;
const FLOWER_DEFAULT = 212;
const LEAF_FOLIAGE = 2284;
/** slot-0 簇位快照（簇级距离抑制 0.12——L3 144/144 全保留 + L4 199/288 外段
 *  节位列收疏；其中顶位簇 L3 48 / L4 79；随 seed 浮动属家族机制） */
const CLUSTERS_KEPT = 343;
const CLUSTERS_CULLED = 89;
const KEPT_L3 = 144;
const KEPT_L4 = 199;
const TIP_L3 = 48;
const TIP_L4 = 79;
/** 簇位拓扑总数（L3 48×3 + L4 96×3——4 级链下末两级 = L3/L4） */
const CLUSTER_SITES = 432;
/** slot-0 卡候选账（= 保留簇 343 × K9——簇位 rng 足额消费后丢弃的账目面） */
const CARD_CANDIDATES = 3087;
/** slot-0 通透账快照（双卡共读——骨架/通透不读 preset；通道剔 0 = 首过渡 0.22
 *  中低位 + 通道保护段的密度场前置） */
const CHANNEL_REJECTS = 0;
const GRADIENT_REJECTS = 803;
/** 簇内 K（结构计数类：槽间/卡源间恒等——互生单叶列 9 候选 + 奇数保花位 Mid
 *  掩码延续的结构位） */
const K_PER_CLUSTER = 9;
/** 花面仰角设计带（度，自水平向上——**外向仰面**：hibiscus 外向仰面带同档
 *  [+30°, +55°]——3c 校准回调〔微仰 5–30° 侧视投影近线读向的修正位〕，
 *  posHash 零 rng 派生） */
const FLOWER_TILT_MIN = 30;
const FLOWER_TILT_MAX = 55;
/** 8 槽涌现带（探针实测 h 1.130–1.999 / w 1.203–2.184——取整外沿锁；
 *  **涌现 w/h ⊆ 族工程带 [0.74, 1.22]**（基线 familyBand 起步——校准回调
 *  实测 default 0.912–1.197〔外冠化包络投影花位的宽扁槽带微增〕/ foliage
 *  0.858–1.120〔不变〕无越带槽，族带不动；envelopeWidthRatio 仅密度场参考
 *  系〔六先例同型〕，端点槽涌现极值归 Step 4 判读） */
const H_MIN = 1.1;
const H_MAX = 2.05;
const W_MIN = 1.15;
const W_MAX = 2.25;
const WH_MIN = 0.85;
const WH_MAX = 1.2;
/** 8 槽 High 花卡人口带（校准回调实测 93–293——盛花满丛被覆统计态取整外沿） */
const FLOWER_POP_MIN = 93;
const FLOWER_POP_MAX = 293;

const built: RhododendronGeometryResult[] = [];

function buildTracked(
  seed: number,
  profile = RHODODENDRON_SLOT0_PROFILE,
  preset: RhododendronCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): RhododendronGeometryResult {
  const result = buildRhododendronGeometry(mulberry32(seed), profile, level, preset);
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

/** 确定性五属性表提取（冻结接口属性集——harness 确定性断言消费面） */
function attrArraysOf(result: RhododendronGeometryResult): Record<string, ArrayLike<number>> {
  const g = result.geometry;
  return {
    position: g.getAttribute('position').array as ArrayLike<number>,
    normal: g.getAttribute('normal').array as ArrayLike<number>,
    uv: g.getAttribute('uv').array as ArrayLike<number>,
    aLeafRand: g.getAttribute('aLeafRand').array as ArrayLike<number>,
    aBend: g.getAttribute('aBend').array as ArrayLike<number>,
  };
}

describe('确定性与双卡 rng 恒等（profile 模块头设计①②③——测试锁；卡序反转惯例第三例；族级断言走 shrubFamilyHarness）', () => {
  it('同 seed + 同 profile + 同 preset 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等、stats 账目全等（default ∥ foliage 双卡各锁——harness 确定性断言）', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const a = buildTracked(SEED0, RHODODENDRON_SLOT0_PROFILE, preset);
      const b = buildTracked(SEED0, RHODODENDRON_SLOT0_PROFILE, preset);
      assertBuildDeterminism(`rhododendron/${preset}`, { attrArrays: attrArraysOf(a), stats: a.stats }, { attrArrays: attrArraysOf(b), stats: b.stats });
    }
  }, 30000);

  it('profile 缺省 = slot-0 标准组合显式传入（锚点回落路径逐位一致）', () => {
    const a = buildRhododendronGeometry(mulberry32(SEED0));
    const b = buildTracked(SEED0, RHODODENDRON_SLOT0_PROFILE);
    built.push(a);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`双卡 × 三档 rng 消费六组合恒等（基线单源 ${RNG_CALLS_LOCK}——骨架/干/簇位/叶位/花位候选生成不读 preset + 档位只改发射；真流包裹闭包逐调用计数，任何条件跳过消费都违约；黄金角方位公式/顶生簇人口/朵位环方位/微仰谱为零 rng 确定性函数——卡序反转惯例第三例的 rng 侧锁）`, () => {
    const rngCalls: Record<string, number> = {};
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const stream = mulberry32(SEED0);
        let calls = 0;
        buildRhododendronGeometry(
          () => {
            calls++;
            return stream();
          },
          RHODODENDRON_SLOT0_PROFILE,
          level,
          preset,
        ).geometry.dispose();
        rngCalls[`${level}/${preset}`] = calls;
      }
    }
    assertRngLedgerAgainstBaseline('rhododendron', rngCalls);
  }, 60000);

  it(`RHODODENDRON_FLOWER_CARD_W_MID 冻结导出 = 0.0475（花卡宽域 0.035–0.06 单域直取中值——3b 方案 A 横向归一分母单源，禁双写）`, () => {
    expect(RHODODENDRON_FLOWER_CARD_W_MID).toBeCloseTo(0.0475, 6);
    expect(RHODODENDRON_FLOWER_CARD_W_MID, '冻结接口 2——派遣简报冻结命名与值').toBe((0.035 + 0.06) / 2);
  }, 30000);
});

describe('多干开张近球形密丛骨架（4 级链 + 首过渡中低位：基盘发射 / 干姿开张谱 / 中低位分枝 / 4 级链展开 / 末两级簇位 + 枝端簇生读向）', () => {
  it('6 干基盘丛发射：干数 = basalStemCount 6、originR ≤ basalOriginRadius×域上界树高（0.05×1.56）、方位全圆覆盖（max 方位间隙 < π）、rank 长度势差首干 > 末干', () => {
    const { stats } = buildTracked(SEED0);
    const p = RHODODENDRON_SLOT0_PROFILE;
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

  it('干倾角 ⊂ [stemLeanMin, +span] = [7°, 14°] 且群内散布混合（「开张近球形冠」hab2 双问——rosa 5–13° 直立圆整谱之上微开一档〔探针回调终值〕）+ 中干径 Ø ⊂ [0.7, 1.9]cm（「branches many and fine」细干带工程干径档）', () => {
    const { stats } = buildTracked(SEED0);
    const p = RHODODENDRON_SLOT0_PROFILE;
    let min = Infinity;
    let max = -Infinity;
    for (const s of stats.stems) {
      expect(s.leanDeg, `干倾角 ${s.leanDeg} 应 ⊂ 域 [${p.stemLeanMin}, ${p.stemLeanMin + p.stemLeanSpan}]`).toBeGreaterThanOrEqual(p.stemLeanMin);
      expect(s.leanDeg).toBeLessThanOrEqual(p.stemLeanMin + p.stemLeanSpan);
      min = Math.min(min, s.leanDeg);
      max = Math.max(max, s.leanDeg);
      expect(s.baseRadius * 2, `干基 Ø ${s.baseRadius * 2} 应 ⊂ [0.7, 1.9]cm（细干工程带——多而纤细干径谱）`).toBeGreaterThanOrEqual(0.007);
      expect(s.baseRadius * 2).toBeLessThanOrEqual(0.0195);
    }
    expect(max - min, `干群倾角应散布混合（实测 ${min.toFixed(1)}–${max.toFixed(1)}）`).toBeGreaterThanOrEqual(
      p.stemLeanSpan * 0.25,
    );
  }, 30000);

  it('首过渡中低位分枝（多干纤细密丛下段带）：l1AttachYs 恰 6 位（每干一侧枝——ts 0.22 侧位）、挂点 Y ≥ 0.15×干长（弧长位 ≥ 高度位带宽）、min(l1AttachYs) ⊂ (0.08, 0.28)×涌现树高（族谱系：euonymus 0.14–0.18 近地面 ↔ rosa 0.30 中下位——本例 0.22 中低位）', () => {
    const { stats } = buildTracked(SEED0);
    expect(stats.l1AttachYs, '首过渡侧枝挂点应每干恰一位').toHaveLength(RHODODENDRON_SLOT0_PROFILE.basalStemCount);
    for (let i = 0; i < stats.l1AttachYs.length; i++) {
      const y = stats.l1AttachYs[i]!;
      expect(y, `干 ${i} 首分枝挂点应 > 0`).toBeGreaterThan(0);
      expect(y, `干 ${i} 首分枝挂点 Y 应 ≥ 0.15×干长（ts 0.22 中低位——倾角/外拱的竖向折损带宽）`).toBeGreaterThanOrEqual(
        0.15 * stats.stems[i]!.length,
      );
    }
    const result = buildTracked(SEED0);
    result.geometry.computeBoundingBox();
    const h = result.geometry.boundingBox!.max.y - result.geometry.boundingBox!.min.y;
    const minAttach = Math.min(...result.stats.l1AttachYs);
    expect(minAttach, `min 首分枝挂点应 > 0.08×树高（密丛下段带——实测 ${minAttach.toFixed(3)}/${h.toFixed(3)}）`).toBeGreaterThan(0.08 * h);
    expect(Math.max(...result.stats.l1AttachYs), 'max 首分枝挂点应 < 0.28×树高（中低位——低于 rosa 0.30 中下位的谱系差分）').toBeLessThan(0.28 * h);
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

  it(`末两级簇位（4 级链实例映射 = L3/L4）：cluster level 全 ⊂ {2, 3} 且两级均有实挂（实测 L3 ${KEPT_L3}/144 全保留 + L4 ${KEPT_L4}/288 外段收疏；顶位簇 L3 ${TIP_L3} / L4 ${TIP_L4}——顶生簇路由面）；簇账守恒 保留 ${CLUSTERS_KEPT} + 剔除 ${CLUSTERS_CULLED} = 簇位 ${CLUSTER_SITES}`, () => {
    const { stats } = buildTracked(SEED0);
    const l3 = stats.clusters.filter((c) => c.level === 2).length;
    const l4 = stats.clusters.filter((c) => c.level === 3).length;
    expect(l3 + l4, '保留簇应全部挂 L3/L4（4 级链下末两级）').toBe(stats.clusters.length);
    expect(l3, 'L3 次级簇应实挂').toBeGreaterThan(100);
    expect(l4, 'L4 末级簇应实挂').toBeGreaterThan(150);
    expect(stats.clusters.length + stats.clustersCulled).toBe(
      stats.levelBranches[3]! * RHODODENDRON_SLOT0_PROFILE.clustersL3 + stats.levelBranches[4]! * RHODODENDRON_SLOT0_PROFILE.clustersL4,
    );
    expect(stats.clusters.length, `保留簇快照应 = ${CLUSTERS_KEPT}（探针实测——随 seed 浮动属家族机制，快照锁 slot-0）`).toBe(CLUSTERS_KEPT);
    expect(l3, `L3 保留快照 ${KEPT_L3}（全保留）`).toBe(KEPT_L3);
    expect(l4, `L4 保留快照 ${KEPT_L4}（/288——外段节位列收疏）`).toBe(KEPT_L4);
    expect(stats.clusters.filter((c) => c.level === 2 && c.tip).length, 'L3 顶位簇快照（枝端位）').toBe(TIP_L3);
    expect(stats.clusters.filter((c) => c.level === 3 && c.tip).length, 'L4 顶位簇快照（顶生簇路由面）').toBe(TIP_L4);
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
    expect(minRatio, '近邻簇对最小间距比应 ≥ clusterMinSeparation 0.12 下界（距离抑制的存活不变量）').toBeGreaterThanOrEqual(
      RHODODENDRON_SLOT0_PROFILE.clusterMinSeparation - 1e-6,
    );
    expect(stats.cardRhat).toHaveLength(stats.leafCards + stats.flowerCards);
    const rhatMean = stats.cardRhat.reduce((s, r) => s + r, 0) / stats.cardRhat.length;
    expect(rhatMean, '存活卡 r̂ 均值应 ≥ 0.7（壳偏置宽域平摊）').toBeGreaterThanOrEqual(0.7);
    expect(stats.clusterLeafMax, '逐簇烘焙卡数应 ≤ K9（单叶 + 花合并记账）').toBeLessThanOrEqual(K_PER_CLUSTER);
  }, 30000);
});

describe('双卡骨架一致性与分源（D19.2 presetSplitsGeometry——default 盛花满丛花被覆 ∥ foliage 无花：L4 顶位簇候选末 n 位路由；卡序反转惯例第三例）', () => {
  it('双卡皮组逐位相等：组 0 position X/Z 逐位一致 + Y 恒差单一贴地平移常量 + 簇位表/通道表/候选数/通透账全等（骨架/干/簇位/叶位/花位候选生成不读 preset——皮 3180 跨卡恒等的几何侧保证）', () => {
    const d = buildTracked(SEED0, RHODODENDRON_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, RHODODENDRON_SLOT0_PROFILE, 'foliage');
    const g0 = d.geometry.groups[0]!;
    expect(g0.count, '双卡皮组顶点数应恒等（同拓扑）').toBe(f.geometry.groups[0]!.count);
    expect(g0.count / 3, '皮面跨卡恒等 3180（bark 不读 preset）').toBe(BARK_TRIS_HIGH);
    const sliceOf = (attr: string, result: RhododendronGeometryResult): number[] => {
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

  it(`卡组分源生效 + 对账不变量：default 单叶 ${LEAF_DEFAULT} + 花 ${FLOWER_DEFAULT} ≠ foliage 单叶 ${LEAF_FOLIAGE}（内容路由分源几何）；foliage.leafCards = default.leafCards + default.flowerCards（${LEAF_DEFAULT}+${FLOWER_DEFAULT} = ${LEAF_FOLIAGE}——花卡 1:1 置换零减载的守恒）；foliage flowerCards 恒 0；双卡 geometry position 数组互异；双卡总面同值（置换守恒 ⇒ 总面与 preset 无关）`, () => {
    const d = buildTracked(SEED0, RHODODENDRON_SLOT0_PROFILE, 'default');
    const f = buildTracked(SEED0, RHODODENDRON_SLOT0_PROFILE, 'foliage');
    expect(d.stats.leafCards, `default 单叶卡人口应 = 探针快照 ${LEAF_DEFAULT}（花路由后余量伴生叶——盛花叶共存零减载）`).toBe(LEAF_DEFAULT);
    expect(d.stats.flowerCards, `default 花卡人口应 = 快照 ${FLOWER_DEFAULT}（L4 冠壳外带簇候选末 n 位存活映射——校准回调 2026-10-12）`).toBe(FLOWER_DEFAULT);
    expect(f.stats.leafCards, 'foliage 单叶卡应 = 快照 2284（全存活单叶——恒全单叶卡）').toBe(LEAF_FOLIAGE);
    expect(f.stats.flowerCards, 'foliage 零花卡（结构性保证——花路由结构性关闭）').toBe(0);
    expect(
      d.stats.leafCards + d.stats.flowerCards,
      '对账不变量：default 单叶 + 花 = foliage 单叶（同存活集 + 路由零 rng 的守恒）',
    ).toBe(f.stats.leafCards);
    expect(d.stats.barkTriangles + d.stats.leafTriangles + d.stats.flowerTriangles, 'default 总面应 = 3180 + 2284×2').toBe(BARK_TRIS_HIGH + (LEAF_DEFAULT + FLOWER_DEFAULT) * 2);
    expect(f.stats.barkTriangles + f.stats.leafTriangles, 'foliage 总面应 = 3180 + 2284×2').toBe(
      BARK_TRIS_HIGH + LEAF_FOLIAGE * 2,
    );
    expect(
      d.stats.barkTriangles + d.stats.leafTriangles + d.stats.flowerTriangles,
      '双卡总面应同值（花卡 1:1 置换守恒 ⇒ 总面与 preset 无关的结构性保证）',
    ).toBe(f.stats.barkTriangles + f.stats.leafTriangles);
    expect(d.geometry.getAttribute('position').array).not.toEqual(f.geometry.getAttribute('position').array);
    // 双卡互异守恒族级断言（皮跨卡恒等 + 互异 + parity——基线单源）
    assertDualCardAgainstBaseline('rhododendron', {
      barkDefault: d.stats.barkTriangles,
      barkAlt: f.stats.barkTriangles,
      totalDefault: d.stats.barkTriangles + d.stats.leafTriangles + d.stats.flowerTriangles,
      totalAlt: f.stats.barkTriangles + f.stats.leafTriangles,
      positionsDiffer: true, // 上行 expect 已证互异（互异证据 → 族级守恒面）
    });
  }, 30000);

  it(`通透账守恒：存活 = 候选 ${CARD_CANDIDATES} − 通道 ${CHANNEL_REJECTS} − 密度场 ${GRADIENT_REJECTS}（恒 natural 密度场——双卡共读；候选 = 保留簇 343 × K9）`, () => {
    for (const preset of ['default', 'foliage'] as const) {
      const r = buildTracked(SEED0, RHODODENDRON_SLOT0_PROFILE, preset);
      expect(r.stats.cardCandidates, `${preset} 卡候选应 = 保留簇 343 × K9`).toBe(CARD_CANDIDATES);
      expect(r.stats.channelRejects, `${preset} 通道剔卡应 = 快照 0（双卡共读——首过渡 0.22 中低位 + 通道保护段的密度场前置）`).toBe(CHANNEL_REJECTS);
      expect(r.stats.gradientRejects, `${preset} 密度场剔卡应 = 快照 803`).toBe(GRADIENT_REJECTS);
      expect(
        r.stats.leafCards + r.stats.flowerCards,
        `${preset} 通透账应守恒（存活 = 候选 − 通道 − 密度场）`,
      ).toBe(r.stats.cardCandidates - r.stats.channelRejects - r.stats.gradientRejects);
    }
  }, 30000);

  it('RHODODENDRON_CARD_PRESETS schema 封闭：两卡键恰 envelopeType + shearedSurface、剪切面组恰三参数全零占位（无任何结构计数/候选数字段——K 不进卡分源表 = 双卡 rng 消费恒等的结构性保证）+ 两卡源包络恒 natural（花相类 preset 经卡内容分源不改包络——消费实证第六例；014.7 裁定 6/9/7 无 clipped）', () => {
    expect(Object.keys(RHODODENDRON_CARD_PRESETS).sort()).toEqual(['default', 'foliage']);
    for (const id of ['default', 'foliage'] as const) {
      const sw = RHODODENDRON_CARD_PRESETS[id];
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
    expect(RHODODENDRON_CARD_PRESETS.foliage, 'foliage 与 default 包络位应逐字段相同（卡内容分源零包络差异）').toEqual(
      RHODODENDRON_CARD_PRESETS.default,
    );
  }, 30000);
});

describe('组序与结构计数（D15 恰 2 组 + 三档皮拓扑快照——4 级链的 Mid/Low 两级降位 + 两卡种分项账；皮面三档数值经 harness 基线单源）', () => {
  it('恰 2 组（皮 0 / 卡 1——materialIndex 契约序）+ 皮拓扑三档快照（基线单源——槽间/卡源间恒等）+ 皮面拓扑展开算术（基盖 6×6 + 基干 6×6×5×2 + L1 12×5×4×2 + L2 24×4×3×2 + L3 48×3×2×2 + L4 96×3×2×2）+ 组账守恒（组 0 = 纯皮、组 1 = (单叶 + 花) × 2）', () => {
    const p = RHODODENDRON_SLOT0_PROFILE;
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
        const r = buildTracked(SEED0, RHODODENDRON_SLOT0_PROFILE, preset, level);
        expect(r.geometry.groups, `${level}/${preset} 应恰 2 组（D15 免组膨胀）`).toHaveLength(2);
        expect(r.geometry.groups[0]!.materialIndex).toBe(0);
        expect(r.geometry.groups[1]!.materialIndex).toBe(1);
        if (preset === 'default') barkByLevel[level] = r.stats.barkTriangles;
        expect(r.geometry.groups[0]!.count / 3, `${level}/${preset} 组 0 三角 = 纯皮拓扑`).toBe(r.stats.barkTriangles);
        expect(
          r.geometry.groups[1]!.count / 3,
          `${level}/${preset} 组 1 三角 = (单叶 + 花) × 2`,
        ).toBe((r.stats.leafCards + r.stats.flowerCards) * 2);
      }
    }
    assertBarkTopologyAgainstBaseline('rhododendron', barkByLevel);
  }, 60000);
});

describe('uv 三域契约与顶点属性（冻结接口 2——单叶卡 [0.0,2.97] ∥ 花卡 [3.0,5.95] ∥ 皮 [6.0,6.97]，域阈值 3.0 / 6.0 族规范第六→第七数据点；单叶卡 u = 横向空间坐标 ∥ **花卡 u = 卡心横向锚 s_c〔T014.10R Step 3b-2 语义升级〕**——两卡种 u 语义分域双契约）', () => {
  /** 6 顶点卡横向空间坐标期望布局（emitCardSpatial 顶点流 r0 r1 t1 | r0 t1 t0——r0/t0 左缘 0 / r1·t1 右缘 1） */
  const U_LAYOUT = [0, 1, 1, 0, 1, 0] as const;
  it('default High 卡组按 v 分流：单叶卡块 v ⊂ [0.0, 2.97] + u = 横向空间坐标 {0,1} 布局（014.1 修复轮族契约——禁相位式）；花卡块 v ⊂ [3.0, 5.95] + **u = 卡心横向锚 s_c（T014.10R Step 3b-2 语义升级——逐卡相位废止；6 顶点同值 = aLeafRand，signed 实数）且锚定精确（uv.x === dot(卡心, normalize(cross(UP, 卡法线)))/RHODODENDRON_FLOWER_CARD_W_MID——shader 方案 A 重建轴逐位对账）+ |s_c| > 0.0001（深度 abs 守卫安全）**；域间隙 (2.97,3.0)/(5.95,6.0) 零几何；卡内 v 根→尖单调；块计数 = 两卡种分项；皮组 v ⊂ [6.0, 6.97]', () => {
    const result = buildTracked(SEED0, RHODODENDRON_SLOT0_PROFILE, 'default');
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
          if (cardRand < 0 || cardRand >= 1) bad++; // 单叶卡 rand ∈ [0,1)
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
        const sCenter = (cx * wx + cz * wz) / RHODODENDRON_FLOWER_CARD_W_MID;
        if (Math.abs(sCenter - cardRand) > 1e-5 || Math.abs(cardRand) <= 0.0001) anchorBad++;
      } else leafBlocks++;
    }
    expect(bad, '卡组三域/u 语义/aLeafRand 契约应全量成立（任何域间隙或语义混用即红）').toBe(0);
    expect(anchorBad, '花卡卡心锚逐位对账（uv.x = 卡心 shader 轴投影 + |s_c| > 0.0001）应全量成立').toBe(0);
    expect(leafBlocks, '单叶卡块计数应 = stats.leafCards').toBe(result.stats.leafCards);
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
    expect(barkBad, '皮组 v 应全 ⊂ [6.0, 6.97]（逐管归一弧长域——枝龄 v 域门控两段谱第七式 v = 6.0 + ageNorm·0.97 消费面〔嫩棕褐 ↔ 老灰黄归 3b，段点阈值归 3b〕，与卡域阈值 6.0 严格隔离）').toBe(0);
  }, 30000);

  it('foliage High 卡组全叶域（零花卡块——foliage 零花卡结构性保证）', () => {
    const result = buildTracked(SEED0, RHODODENDRON_SLOT0_PROFILE, 'foliage');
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

  it('aLeafRand：单叶卡 ∈ [0,1) + **花卡 = 卡心横向锚 s_c（T014.10R Step 3b-2——signed 实数 |s_c| ⊂ (0.0001, 20)，与 uv.u 同值）**/ aBend 卡内根→尖非降（两卡种同公式同常数——**花卡面卡的顶点契约实值**，分档在 3b 材质侧消费）/ 皮组恒 0；aSeed 几何零提供（实例级归 Runtime/D20.4）+ 无 aCrownQ（3c 域）+ 属性集恰五属性（merge 一致性）', () => {
    const result = buildTracked(SEED0, RHODODENDRON_SLOT0_PROFILE, 'default');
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

  it('High 花卡三角形绕向与法线一致：花卡两三角 winding·normal = +1（T014.10R Step 3b-2 右手基回归锁——flowerFascicleOf 基右手化 axis×w = l：发射序 (r0,r1,t1)/(r0,t1,t0) 几何法线 = 属性法线；gardenia 014.10 修复轮「绕向反转 → 背面恒剔除 → 着色法线取反冷灰蓝」结论的族铺开测试侧镜像；单叶卡同判对照全 +1）', () => {
    const result = buildTracked(SEED0, RHODODENDRON_SLOT0_PROFILE, 'default');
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
    expect(leafBad, '单叶卡同判应全 +1（对照组——发射序与法线右手序惯例的校准位）').toBe(0);
  }, 30000);
});

describe('互生单叶卡组织（水平放射外向 + 上举——黄金角单侧螺旋序列 + 单叶全幅滚转 [0,π) 自由扭转）', () => {
  it('卡长轴竖向分量 |dirY| ≤ 0.5 占比 ≥ 95%（水平放射外向——互生单叶列方位律）+ 卡宽 ⊂ profile leafWidth 域 [0.03, 0.05] 带外沿 + **单叶全幅滚转锁**：叶卡面法线 |n·UP| 均值 ⊆ [0.45, 0.78] 且 |n·UP| < 0.5 占比 ≥ 15%（hibiscus 单叶自由扭转语言——vs rosa 复叶收敛带 ±0.35 的 |n·UP| ≥ 0.93 近同面锁：单叶/复叶卡语言的差分位）', () => {
    const result = buildTracked(SEED0);
    const pos = result.geometry.getAttribute('position');
    const nrm = result.geometry.getAttribute('normal');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let flatDirs = 0;
    let leafCount = 0;
    let widthBad = 0;
    let nUpSum = 0;
    let nUpLowFrac = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! >= 3.0) continue; // 只测单叶卡（花卡另有微仰姿态断言）
      leafCount++;
      // 卡长轴 = t0 − r0（根边左端 → 尖边左端）
      const dx = pos.array[(base + 4) * 3]! - pos.array[base * 3]!;
      const dy = pos.array[(base + 4) * 3 + 1]! - pos.array[base * 3 + 1]!;
      const dz = pos.array[(base + 4) * 3 + 2]! - pos.array[base * 3 + 2]!;
      const len = Math.hypot(dx, dy, dz) || 1;
      if (Math.abs(dy / len) <= 0.5) flatDirs++;
      // 卡宽 = |r1 − r0|（根边长——profile 域 [0.03, 0.05] × 全幅滚转竖向扰动的带外沿）
      const wx = pos.array[(base + 1) * 3]! - pos.array[base * 3]!;
      const wy = pos.array[(base + 1) * 3 + 1]! - pos.array[base * 3 + 1]!;
      const wz = pos.array[(base + 1) * 3 + 2]! - pos.array[base * 3 + 2]!;
      const width = Math.hypot(wx, wy, wz);
      if (width < 0.026 || width > 0.054) widthBad++;
      // 单叶全幅滚转：法线绕卡轴自由扭转——|n·UP| 宽域分布（非收敛带近同面）
      const nu = Math.abs(nrm.array[base * 3 + 1]!);
      nUpSum += nu;
      if (nu < 0.5) nUpLowFrac++;
    }
    expect(leafCount, '单叶卡样本应充足').toBeGreaterThan(1500);
    expect(flatDirs / leafCount, `卡长轴近水平占比应 ≥ 95%（实测 ${(100 * flatDirs / leafCount).toFixed(1)}%——水平放射）`).toBeGreaterThanOrEqual(0.95);
    expect(widthBad, '卡宽应 ⊂ [0.026, 0.054]（profile 域 [0.03, 0.05] + 全幅滚转扰动的带外沿）').toBe(0);
    const mean = nUpSum / leafCount;
    expect(mean, `复叶侧锁的差分：单叶卡面法线 |n·UP| 均值应 ⊆ [0.45, 0.78]（实测 ${mean.toFixed(3)}——全幅滚转宽域分布）`).toBeGreaterThanOrEqual(0.45);
    expect(mean).toBeLessThanOrEqual(0.78);
    expect(nUpLowFrac / leafCount, `|n·UP| < 0.5 占比应 ≥ 15%（实测 ${(100 * nUpLowFrac / leafCount).toFixed(1)}%——自由扭转读向 vs 收敛带近同面锁）`).toBeGreaterThanOrEqual(0.15);
  }, 30000);
});

describe('default 花卡结构（顶生簇朵级卡断言面——裁定 1：L4 顶位簇 + 顶生人口上限 + 外向微仰 + 短梗派生 + 人口带）', () => {
  it('花卡全挂 L4 冠壳外带簇：flowerCardClusters → cluster.level = 3 && q ≥ RHODODENDRON_FLOWER_SHELL_Q（「花 2–3(–6) 朵簇生枝顶」FRPS＝FOC "terminal"＝Bean\'s——subg. Tsutsusi 顶芽层语义 + 3c 校准回调的外冠化路由门〔冠内深位簇〔含深位顶位簇〕恒叶〕）；每簇花卡数 ⊆ [0, 6]（顶生簇人口 n = 2 + ⌊h³×5⌋ ∈ {2..6} 的结构性上限——posHash 零 rng 派生，实现计数可因通透过滤低于 n 恒不超 6）；门外簇全叶域块', () => {
    const result = buildTracked(SEED0, RHODODENDRON_SLOT0_PROFILE, 'default');
    const s = result.stats;
    expect(s.flowerCardClusters, '花卡簇索引账应非空').toHaveLength(s.flowerCards);
    /** 冠内归一化径向深度（与实现 qOf 同式——stats 冠参考系复算） */
    const qOfCluster = (c: { cx: number; cy: number; cz: number }): number => {
      const dy = (c.cy - s.crownCenterY) / s.crownHalfHeight;
      const rShell = Math.max(Math.sqrt(Math.max(0, 1 - dy * dy)), 0.3) * s.crownRadius;
      return Math.hypot(c.cx, c.cz) / rShell;
    };
    const perCluster = new Map<number, number>();
    for (const ci of s.flowerCardClusters) {
      expect(s.clusters[ci]!.level, `花卡簇 ${ci} 应 = L4 末级（level 3——4 级链末级）`).toBe(3);
      expect(qOfCluster(s.clusters[ci]!), `花卡簇 ${ci} 应 ⊂ 冠壳外带（q ≥ RHODODENDRON_FLOWER_SHELL_Q——外冠化路由门）`).toBeGreaterThanOrEqual(RHODODENDRON_FLOWER_SHELL_Q);
      perCluster.set(ci, (perCluster.get(ci) ?? 0) + 1);
    }
    for (const count of perCluster.values()) {
      expect(count, '每簇花卡数应 ≤ 6（顶生簇人口 n ∈ {2..6} 的结构性上限）').toBeLessThanOrEqual(6);
    }
    const gatedL4 = s.clusters.filter((c) => c.level === 3 && qOfCluster(c) >= RHODODENDRON_FLOWER_SHELL_Q).length;
    expect(s.flowerCards, '花卡数应 ≤ 冠壳外带 L4 簇 × 6（顶生上限）').toBeLessThanOrEqual(gatedL4 * 6);
    // v 域复核：门外簇（L3 全部 + L4 门内深位）的簇内块全 ⊂ 叶域
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let vOff = 0;
    let nonGateFlowerBlocks = 0;
    for (let ci = 0; ci < s.clusters.length; ci++) {
      for (let k = 0; k < s.clusterLeaves[ci]!; k++) {
        const vRoot = uv.array[(card.start + vOff) * 2 + 1]!;
        if (!(s.clusters[ci]!.level === 3 && qOfCluster(s.clusters[ci]!) >= RHODODENDRON_FLOWER_SHELL_Q) && vRoot >= 3.0) nonGateFlowerBlocks++;
        vOff += 6;
      }
    }
    expect(nonGateFlowerBlocks, '门外簇应零花卡块（花位路由末级冠壳外带门的簇位侧）').toBe(0);
  }, 30000);

  it(`外向仰面姿态（花梗短 ca. 0.8cm 密被毛 FOC——仰角带 [+30°, +55°]）：逐卡 tiltDeg ⊂ 设计带（stats.flowerTiltDeg）+ 几何锁——花面法线竖向分量 = +sin(tiltDeg) 逐卡吻合（仰法线——vs rosa 微俯 −sin(nod) 的朝向差分）；花卡中心恒低于簇心 0.2–1.8cm（短梗微垂读向——顶生簇派生账）；花卡中心到簇心距离 ≤ 17cm（实际叶幕包络投影〔cap 15cm〕+ 环散布 2cm + 短梗下移的零 rng 派生账——3c 校准回调）`, () => {
    const result = buildTracked(SEED0, RHODODENDRON_SLOT0_PROFILE, 'default');
    const s = result.stats;
    expect(s.flowerTiltDeg).toHaveLength(s.flowerCards);
    for (const deg of s.flowerTiltDeg) {
      expect(deg, `仰角 ${deg.toFixed(1)}° 应 ⊂ 设计带 [${FLOWER_TILT_MIN}°, ${FLOWER_TILT_MAX}°]（外向微仰谱——vs rosa 外向微俯 / hibiscus 外向仰面 +30°–+55° 的朝向差分位）`).toBeGreaterThanOrEqual(FLOWER_TILT_MIN);
      expect(deg).toBeLessThanOrEqual(FLOWER_TILT_MAX);
    }
    // 几何锁：花卡块（v ≥ 3）按烘焙序与 flowerCardClusters / flowerTiltDeg 对齐
    const pos = result.geometry.getAttribute('position');
    const nrm = result.geometry.getAttribute('normal');
    const uv = result.geometry.getAttribute('uv');
    const card = result.geometry.groups[1]!;
    let flowerSeen = 0;
    let poseBad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      if (uv.array[base * 2 + 1]! < 3.0) continue;
      const cluster = s.clusters[s.flowerCardClusters[flowerSeen]!]!;
      const tiltDeg = s.flowerTiltDeg[flowerSeen]!;
      flowerSeen++;
      // 花面法线竖向分量 = +sin(tilt)（仰法线——确定性派生的逐卡几何锁）
      const ny = nrm.array[base * 3 + 1]!;
      if (Math.abs(ny - Math.sin((tiltDeg * Math.PI) / 180)) > 1e-6) poseBad++;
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
      if (dist > 0.17) poseBad++; // 顶生簇派生账（包络投影 cap 15cm + 环散布 + 短梗下移）
      const dy = ccy - cluster.cy;
      if (dy > -0.002 || dy < -0.018) poseBad++; // 花位短梗派生（恒低于簇心 0.2–1.8cm）
    }
    expect(flowerSeen, '花卡块计数应与 stats 对齐').toBe(s.flowerCards);
    expect(poseBad, '花卡应全部外向微仰 + 顶生短梗派生（姿态/位置几何锁）').toBe(0);
  }, 30000);

  it(`花卡人口带：8 槽 default High 花卡 ⊂ [${FLOWER_POP_MIN}, ${FLOWER_POP_MAX}] 且全 > 0（实测 132–228——盛花满丛被覆统计态〔hab2 花覆外冠六至七成 + hab4 花海群相〕；slot-0 = ${FLOWER_DEFAULT} 快照）+ 对账恒等逐槽成立`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = buildTracked(morphSeedOf(ASSET_ID, slot), RHODODENDRON_SHAPE_PROFILES[Math.min(slot, RHODODENDRON_SHAPE_PROFILES.length - 1)]!, 'default');
      const f = buildTracked(morphSeedOf(ASSET_ID, slot), RHODODENDRON_SHAPE_PROFILES[Math.min(slot, RHODODENDRON_SHAPE_PROFILES.length - 1)]!, 'foliage');
      expect(d.stats.flowerCards, `slot-${slot} 花卡应 > 0（盛花身份——观花子域第三例）`).toBeGreaterThan(0);
      expect(d.stats.flowerCards, `slot-${slot} 花卡 ${d.stats.flowerCards} 应 ⊂ 实测带 [${FLOWER_POP_MIN}, ${FLOWER_POP_MAX}]`).toBeLessThanOrEqual(FLOWER_POP_MAX);
      expect(
        d.stats.leafCards + d.stats.flowerCards,
        `slot-${slot} 对账不变量应逐槽守恒（路由零 rng 的结构性保证）`,
      ).toBe(f.stats.leafCards);
    }
    const s0 = buildTracked(SEED0, RHODODENDRON_SLOT0_PROFILE, 'default');
    expect(s0.stats.flowerCards, `slot-0 花卡应 = 快照 ${FLOWER_DEFAULT}`).toBe(FLOWER_DEFAULT);
  }, 120000);
});

describe('贴地契约、体量带与参数面（8 槽 × 双卡实测带对账——体量主档 1.0–2.5m 涌现）', () => {
  it('minY 三档 × 双卡六组合全 0（底部中心原点——贴地平移语义不随档与卡源变化）', () => {
    for (const level of LEVELS) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(SEED0, RHODODENDRON_SLOT0_PROFILE, preset, level);
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 60000);

  it(`8 槽 High 双卡 h ⊂ [${H_MIN}, ${H_MAX}] / w ⊂ [${W_MIN}, ${W_MAX}]（体量主档 1.0–2.5m 涌现读数）；**涌现 w/h ⊂ [${WH_MIN}, ${WH_MAX}] ⊆ 族工程带 [0.74, 1.22]**（无越带槽——基线单源；envelopeWidthRatio 仅密度场参考系，六先例同型：干姿 + 枝级外拱 + 小卡外伸共构；vs 配置面裁定谱带锁 [0.86, 1.20] 的 ShapeSlots 分件）；slot-0 锚涌现 ⊂ 锚 1.5 ±10%；皮拓扑跨槽恒等（harness 族级断言——基线单源）`, () => {
    const barkHighBySlot: number[] = [];
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(
          morphSeedOf(ASSET_ID, slot),
          RHODODENDRON_SHAPE_PROFILES[Math.min(slot, RHODODENDRON_SHAPE_PROFILES.length - 1)]!,
          preset,
        );
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        const h = b.max.y - b.min.y;
        const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
        expect(h, `slot-${slot} ${preset} 涌现高应 ⊂ 实测带 [${H_MIN}, ${H_MAX}]（体量主档 1.0–2.5m 内）`).toBeGreaterThanOrEqual(H_MIN);
        expect(h).toBeLessThanOrEqual(H_MAX);
        expect(w, `slot-${slot} ${preset} 涌现宽应 ⊂ 实测带 [${W_MIN}, ${W_MAX}]`).toBeGreaterThanOrEqual(W_MIN);
        expect(w).toBeLessThanOrEqual(W_MAX);
        expect(w / h, `slot-${slot} ${preset} 涌现 w/h 应 ⊂ [${WH_MIN}, ${WH_MAX}]（干姿 + 枝级外拱 + 小卡外伸共构——非硬身份带）`).toBeGreaterThanOrEqual(WH_MIN);
        expect(w / h).toBeLessThanOrEqual(WH_MAX);
        expect(r.stats.barkTriangles, `slot-${slot} ${preset} 皮拓扑应跨槽恒等 ${BARK_TRIS_HIGH}（结构计数类）`).toBe(BARK_TRIS_HIGH);
        if (preset === 'default') barkHighBySlot.push(r.stats.barkTriangles);
      }
    }
    assertBarkTopologyAgainstBaseline('rhododendron', { high: BARK_TRIS_HIGH, mid: BARK_TRIS_MID, low: BARK_TRIS_LOW }, barkHighBySlot);
    const anchor = buildTracked(SEED0);
    anchor.geometry.computeBoundingBox();
    const h0 = anchor.geometry.boundingBox!.max.y - anchor.geometry.boundingBox!.min.y;
    expect(h0, 'slot-0 default 涌现树高应 ⊂ 锚 1.5 ±10% 宽带（实测 1.488——STEM_RISE_BOOST 0.70 四级链本例定档）').toBeGreaterThanOrEqual(1.35);
    expect(h0).toBeLessThanOrEqual(1.65);
  }, 120000);

  it('外密内疏：内核（q<0.4）保留率显著低于外壳（q>0.6）（丛发射椭球密度场——密丛外密内疏 + 芯层值；地板下段抬升的合成读数带）', () => {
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

  it('槽间真实差异（slot-7 丰满端卡人口 ≠ slot-0、皮恒 3180）+ 双卡分源跨槽成立（default 对账不变量逐槽守恒）', () => {
    const s0 = buildTracked(SEED0);
    const s7 = buildTracked(morphSeedOf(ASSET_ID, 7), RHODODENDRON_SHAPE_PROFILES[7]!);
    expect(s7.geometry.groups[0]!.count, '槽路由后皮拓扑仍恒等').toBe(s0.geometry.groups[0]!.count);
    expect(s7.stats.leafCards, '槽间卡人口应真实差异（slot-7 丰满端 ≠ slot-0——非伪差异）').not.toBe(s0.stats.leafCards);
    const s7d = buildTracked(morphSeedOf(ASSET_ID, 7), RHODODENDRON_SHAPE_PROFILES[7]!, 'default');
    expect(
      s7d.stats.leafCards + s7d.stats.flowerCards,
      'default 对账不变量应逐槽守恒（路由零 rng 的结构性保证）',
    ).toBe(s7.stats.leafCards + s7.stats.flowerCards);
  }, 60000);

  it('canopyDensity 压低 → 卡数显著下降（同 seed 同拓扑，密度场真实消费——恒 natural 无键控的干净路径；密度为连续参数不改 rng 消费次数）', () => {
    const base = buildTracked(SEED0);
    const sparse = buildTracked(SEED0, { ...RHODODENDRON_SLOT0_PROFILE, canopyDensity: 0.25 });
    expect(sparse.stats.barkTriangles, '皮拓扑不受密度影响').toBe(base.stats.barkTriangles);
    expect(sparse.stats.leafCards + sparse.stats.flowerCards, '密度压低 0.92→0.25 应显著降卡（< 50%）').toBeLessThan(
      (base.stats.leafCards + base.stats.flowerCards) * 0.5,
    );
  }, 30000);
});
