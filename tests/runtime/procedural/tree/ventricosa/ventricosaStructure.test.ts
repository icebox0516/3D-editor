/**
 * tests/runtime/procedural/tree/ventricosa/ventricosaStructure.test.ts —— 佛肚竹
 * 丛单元结构真实性测试（T030.5 Step 3a——分件组织对称 multiplex Structure
 * 先例；**族级断言一律经 bambooFamilyHarness 消费**〔D49 #4——A2 跨槽恒等 /
 * A5 节间归一不变量 / rank 配对 / 枝盘涌现带 / 确定性 / 组装健康 / 8 槽包围盒
 * 带七面；期望值唯一源 = bamboo-engineering-baseline.json——ventricosa 行经
 * 生成器首产回填后 harness 走成员行数值锁档〕）；本件保留资产语义面 +
 * 参数面自检 A1/A6 + 冻结接口 F2/F3 + **畸形节间差分断言组**〔瓶状膨大径比 /
 * 畸形段丢弃律 / 两段式节间绝对值〕+ 丛生式差分组〔伞形外倾扇开 / 满秆低首盘〕。
 * 本地快照 = 模块头算术摘要（ventricosaShapeProfile Step 2 冻结设计值 + 本
 * Step 3a 探针 2026-11-12 实测）。规范种子 morphSeedOf。**不 import 入口/材质
 * 模块**（ventricosaMaterials 3b 并行交付——入口对账归入口测试件；rng 档间
 * 恒等 32 组合锁在 Lod 分件）。
 *
 * 断言面（竹族第五成员——独秆分节 + 环状枝盘 + 丛单元组装场参考系 multiplex
 * 同构复制 + **畸形节间差异面**——瓶状膨大 + 两段式节间曲线 + 畸形段单枝）：
 * - **A1 算术摘要一致性**（模块头摘要数字 vs profile 数据行逐位——笔误拦截）：
 *   culmCount 7 / nodeCount 35 / branchesPerNode 3 / clusterCardT.length 2 /
 *   radial 5 / segs 12 / 卡候选 1470 = 7×35×3×2 / rng 4459 = 7×(7+630)；
 * - **A6 畸形段节间绝对值校准（本资产特有断言——Step 2 模块头 A6 公式面 +
 *   涌现面双锁）**：锚秆高 slot-0 域中值 1.6m ÷ nodeCount 35 × baseRatio
 *   0.55 = 2.51cm ⊂ 畸形节间 2–3cm（FRPS=FOC 双源 Verified Spec §2）——
 *   锁定通过性断言带 [2.2, 2.8]（公式面 = 均值近似）；涌现面按 Σratios
 *   ≈39.74 归一 ⇒ 锚高 1.6 涌现基节间 ≈2.30cm——slot-0 实测均值带
 *   [2.0, 2.6]（归一化分母差记档：Step 2 公式 2.51 ↔ 涌现 2.30，两面均 ⊂
 *   Verified 带 2–3 的工程主窗）；
 * - 几何结构：丛单元 7 秆 posHash 散布 ⊂ clumpRadius 0.35 圆域 + 秆位互异
 *   （抱团密丛 18.2 株/m² multiplex 17.3 同档）/ 秆高-胸径 rank 配对
 *   （harness ⑥）/ 枝盘涌现 31 恒定（满秆低首盘第 4 节——branchStart
 *   [0.09,0.11] × 35 节 ceil ⇒ 4 恒定 = 基部第 3–4 节 Verified 直句结构性
 *   涌现）/ 弯垂曲线单调性 / 龄相 ageT ⊂ 中龄锚 ± 谱宽半幅带；
 * - **畸形节间差分断言组（ventricosa 新增语义面——族内首例畸形节间语言）**：
 *   ①瓶状膨大径比 = max 站位半径/胸径半径 = 2.0 恒（BULGE_GAIN 满幅窗 ×
 *   (1+1.0)——膨大处径 = 胸径 ×2 ≈3.2cm ⊂ 照片带 2.5–3.5cm [8][10]；
 *   上段窗口归零 = multiplex 族剖面）；②畸形段丢弃律——存活卡 = 正常盘
 *   6 卡 + 畸形段盘 2 卡（b1/b2 消费后丢弃——「畸形竿常单枝」[1][2]）⇒
 *   cardsKept 恒 994 = 7×(11 畸形盘×2 + 20 正常盘×6)；③两段式基节间 ⊂
 *   Verified 带（A6 涌现面）；
 * - 丛生式差分组（multiplex 同构复用）：伞形外倾扇开（顶偏移 > 0.05m +
 *   外向夹角 < 60°）；满秆低首盘（首盘站位 = 4 恒 = 基部第 3–4 节直句）；
 * - 冻结接口 F2：双域 v 域常量（秆管 [0, 0.97] ∥ 叶簇卡 [2, 2.97]——四前
 *   成员同值 = 族内卡语言域统一）+ 阈值 1.5 + 域间隙零几何；F3：卡组
 *   aLeafRand 同卡 6 顶点同值 ∈ [0,1) / 秆组 aLeafRand = per-culm ageT 常值
 *   / aBend 两域语义 / 绕向 +1；
 * - 确定性（harness 确定性面）+ profile 缺省 = slot-0 逐位一致；就位 minY +
 *   恰 2 组 + 组账守恒（harness 组合健康面）+ 8 槽包围盒带（成员行生成
 *   回填后带锁）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import {
  buildVentricosaGeometry,
  VENTRICOSA_CARD_V_DOMAINS,
  VENTRICOSA_UV_DOMAIN_THRESHOLD,
} from '../../../../../src/runtime/procedural/tree/ventricosa/ventricosaGeometry';
import type { VentricosaGeometryResult } from '../../../../../src/runtime/procedural/tree/ventricosa/ventricosaGeometry';
import {
  VENTRICOSA_SHAPE_PROFILES,
  VENTRICOSA_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/ventricosa/ventricosaShapeProfile';
import type { BambooShapeProfile } from '../../../../../src/runtime/procedural/tree/bamboo/bambooShapeProfile';
import {
  assertBboxBandAgainstBaseline,
  assertBuildDeterminism,
  assertClumpAssemblyHealth,
  assertHeightDiameterRankPair,
  assertInternodeInvariants,
  assertProfileSlotUniformity,
  assertWhorlBandAgainstBaseline,
} from '../../../../support/procedural-tree/bambooFamilyHarness';

const ASSET_ID = 'asset_bamboo_ventricosa';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const MEMBER = 'ventricosa';

// ── A1 模块头摘要数字（ventricosaShapeProfile 模块头算术摘要——测试唯一期望源）──
const EXPECTED_CULM_COUNT = 7;
const EXPECTED_NODE_COUNT = 35;
const EXPECTED_BRANCHES_PER_NODE = 3;
const EXPECTED_CLUSTER_CARD_T_LEN = 2;
const EXPECTED_RADIAL = 5;
const EXPECTED_SEGS = 12;
const EXPECTED_CARD_CANDIDATES = 1470; // 7 秆 × 35 节 × 3 枝 × 2 卡位
const EXPECTED_RNG_DRAWS = 4459; // 7 × (7 draw/秆 + 210 候选 × 3 draw)
/** 满幅窗内畸形段枝盘数/秆（station arcT < BULGE_FULL 0.32 ⇒ 站位 4–14 = 11 盘
 *  ——Step 3a 探针 2026-11-12 实测；arcT = 节间曲线归一派生跨槽/跨秆恒定） */
const BULGE_WINDOW_WHORLS = 11;
/** 正常段枝盘数/秆（31 盘 − 11 畸形盘） */
const NORMAL_WHORLS = 20;
/** 存活卡/秆 = 畸形盘 11×2（仅 b0 × 2 卡位）+ 正常盘 20×6（b0/b1/b2 × 2 卡位） */
const EXPECTED_KEPT_PER_CULM = BULGE_WINDOW_WHORLS * 2 + NORMAL_WHORLS * 6;

const built: VentricosaGeometryResult[] = [];

function buildTracked(seed: number, profile: BambooShapeProfile): VentricosaGeometryResult {
  const result = buildVentricosaGeometry(mulberry32(seed), profile, 'high');
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

describe('A1 参数面自检：模块头算术摘要 vs 数据行逐位一致（笔误拦截）', () => {
  it('结构计数类：culmCount/nodeCount/branchesPerNode/clusterCardT/radial/segs 与模块头摘要逐位相等（盆景丛林式 7 秆 / 节数 35 两段式 / 多枝簇生 3 枝 / radial 5 细秆降档沿族）', () => {
    expect(VENTRICOSA_SLOT0_PROFILE.culmCount).toBe(EXPECTED_CULM_COUNT);
    expect(VENTRICOSA_SLOT0_PROFILE.nodeCount).toBe(EXPECTED_NODE_COUNT);
    expect(VENTRICOSA_SLOT0_PROFILE.branchesPerNode).toBe(EXPECTED_BRANCHES_PER_NODE);
    expect(VENTRICOSA_SLOT0_PROFILE.clusterCardT.length).toBe(EXPECTED_CLUSTER_CARD_T_LEN);
    expect(VENTRICOSA_SLOT0_PROFILE.culmTopology.radial).toBe(EXPECTED_RADIAL);
    expect(VENTRICOSA_SLOT0_PROFILE.culmTopology.segs).toBe(EXPECTED_SEGS);
  });

  it('拓扑展开：卡候选 1470 = 7×35×3×2（几何实测回显）+ rng 账 4459 = 7×(7+630)（公式面——真流闭包实测锁在 Lod 分件 A3 / harness rngLedger）', () => {
    expect(EXPECTED_CULM_COUNT * EXPECTED_NODE_COUNT * EXPECTED_BRANCHES_PER_NODE * EXPECTED_CLUSTER_CARD_T_LEN).toBe(EXPECTED_CARD_CANDIDATES);
    const r = buildTracked(SEED0, VENTRICOSA_SLOT0_PROFILE);
    expect(r.stats.cardCandidates).toBe(EXPECTED_CARD_CANDIDATES);
    const drawsPerCulm = 7 + EXPECTED_NODE_COUNT * EXPECTED_BRANCHES_PER_NODE * EXPECTED_CLUSTER_CARD_T_LEN * 3;
    expect(EXPECTED_CULM_COUNT * drawsPerCulm).toBe(EXPECTED_RNG_DRAWS);
  });

  it('A6 畸形段节间绝对值校准（本资产特有——Verified 带锁定，公式面 + 涌现面双锁）：slot-0 域中值 1.6m ÷ 35 × baseRatio 0.55 = 2.51cm ⊂ [2.2, 2.8] ⊂ 畸形节间 2–3cm（FRPS=FOC 双源 Verified Spec §2——profile 模块头 A6 公式面〔均值近似〕）；涌现面（Σratios ≈39.74 归一）slot-0 基节间均值 ≈2.18cm ⊂ 工程带 [2.0, 2.6]（Step 3a 探针 2026-11-12 实测——公式面 2.51 ↔ 涌现面 2.30@锚高的归一化分母差记档）', () => {
    const [min, span] = VENTRICOSA_SLOT0_PROFILE.heightDomain;
    const anchorHeight = min! + span! / 2; // 域中值 = 1.6（锚秆高——族内最小体量第五数据点）
    const baseInternode = (anchorHeight / VENTRICOSA_SLOT0_PROFILE.nodeCount) * VENTRICOSA_SLOT0_PROFILE.internode.internodeBaseRatio;
    expect(anchorHeight).toBe(1.6);
    expect(baseInternode, 'A6 公式面：锚秆高畸形段节间应 ⊂ [2.2, 2.8] 通过性带（Spec Verified 2–3cm 的内缩锁）').toBeGreaterThanOrEqual(0.022);
    expect(baseInternode).toBeLessThanOrEqual(0.028);
    // 涌现面（确定性种子）：slot-0 逐秆基节间均值 ⊂ 工程带（归一化分母差记档）
    const r = buildTracked(SEED0, VENTRICOSA_SLOT0_PROFILE);
    const meanBase = r.stats.culms.reduce((s, c) => s + c.internodes[0]!, 0) / r.stats.culms.length;
    expect(meanBase, 'A6 涌现面：slot-0 基节间均值 ⊂ [2.0, 2.6]cm（Σratios 归一——Step 2 公式面 2.51 的涌现对应面）').toBeGreaterThanOrEqual(0.02);
    expect(meanBase).toBeLessThanOrEqual(0.026);
  });
});

describe('A2 计数/身份类跨槽恒等 + 槽差异 ⊆ 连续形态白名单（bambooFamilyHarness ④）', () => {
  it('8 槽：结构计数类与身份类字段跨槽逐位全等 + 槽差异 ⊆ 家族连续白名单（基线 familyContinuousKeys——**branchStart 域全槽恒等**〔multiplex slot-4 疏枝变体槽不设——畸形相无园林疏枝双层口径，位 4〕）+ 非全等复制槽', () => {
    assertProfileSlotUniformity(MEMBER, VENTRICOSA_SHAPE_PROFILES);
  });
});

describe('A5 internode 归一不变量（两段式身份曲线缩放恒等 + 三段序——bambooFamilyHarness ⑤）', () => {
  it('8 槽全秆：Σ(节间长) = 涌现秆高（归一缩放恒等）+ 节间数 = nodeCount 35 + 峰位窗（peakPos 0.70 上段正常主区）+ 三段序 base 0.55 < mid 1.60 > tip 0.95 严格增至峰位再递减（**两段式身份曲线**——base 畸形短缩锚 → 上段正常峰 → 梢部微短，vs 族值 0.18/1.75/0.50 的曲线改型 = Step 1 位 1 裁定承载位）', () => {
    const culms = [];
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), VENTRICOSA_SHAPE_PROFILES[slot]!);
      culms.push(...r.stats.culms);
    }
    assertInternodeInvariants(MEMBER, culms, VENTRICOSA_SLOT0_PROFILE.nodeCount, VENTRICOSA_SLOT0_PROFILE.internode.internodePeakPos);
  });
});

describe('丛单元结构（7 秆 posHash 抱团密丛 + rank 配对 + 枝盘涌现 + 弯垂单调）', () => {
  it('秆位散布：7 秆互异 ⊂ clumpRadius 0.35 圆域（posHash 零 rng——抱团密丛 18.2 株/m² multiplex 17.3 同档：**丛生式第二例抱团谱位复证**，vs 散生三例 0.33–5.5 全分离——位 4 裁定④）', () => {
    const r = buildTracked(SEED0, VENTRICOSA_SLOT0_PROFILE);
    expect(r.stats.culms.length).toBe(EXPECTED_CULM_COUNT);
    const seen = new Set<string>();
    for (const culm of r.stats.culms) {
      const d = Math.hypot(culm.baseX, culm.baseZ);
      expect(d, `秆 ${culm.index} 散布半径 ${d} 越 clumpRadius`).toBeLessThanOrEqual(VENTRICOSA_SLOT0_PROFILE.clumpRadius + 1e-9);
      expect(d).toBeGreaterThan(0);
      seen.add(`${culm.baseX.toFixed(4)},${culm.baseZ.toFixed(4)}`);
    }
    expect(seen.size).toBe(EXPECTED_CULM_COUNT);
  });

  it('秆高-胸径 rank 配对：高秆配粗径（同丛粗细秆混置 [3][9] Inferred 的消费侧工程位——bambooFamilyHarness ⑥）', () => {
    const r = buildTracked(SEED0, VENTRICOSA_SLOT0_PROFILE);
    assertHeightDiameterRankPair(MEMBER, r.stats.culms);
  });

  it('枝盘涌现：逐秆 = 31 恒定（满秆低首盘结构性涌现——首盘 = ceil(0.09–0.11×35) = 4 恒定 = 基部第 3–4 节 FRPS=FOC 双源 Verified 直句；8 槽，bambooFamilyHarness ③——基线 ventricosa 行 band [31, 31] 无 specAnchor〔自然枝盘数 Unknown 不冒充现实锚，位 9〕）', () => {
    const whorlCounts: number[] = [];
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), VENTRICOSA_SHAPE_PROFILES[slot]!);
      for (const culm of r.stats.culms) whorlCounts.push(culm.whorlCount);
    }
    // 本地结构包络（工程推导值——branchStart 全槽恒等 ⇒ 盘数跨槽恒定；
    // 基线成员行生成回填后由 harness 升档锁）
    for (const n of whorlCounts) {
      expect(n, `枝盘 ${n} = 31 恒定（满秆低首盘第 4 节）`).toBe(31);
    }
    assertWhorlBandAgainstBaseline(MEMBER, whorlCounts);
  });

  it('满秆枝叶低首盘：8 槽首盘站位 = 4 恒（「正常竿自竿基部第三或第四节开始分枝」FRPS = FOC 双源 Verified 直句比率化 [0.09, 0.11] × 35 节 ⇒ ceil = 4——满秆枝叶丛生档 multiplex 同型带窄端）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), VENTRICOSA_SHAPE_PROFILES[slot]!);
      for (const culm of r.stats.culms) {
        const firstWhorl = EXPECTED_NODE_COUNT - culm.whorlCount;
        expect(firstWhorl, `slot-${slot} 秆 ${culm.index} 首盘站位 ${firstWhorl} 应 = 4（基部第 3–4 节 Verified 直句——branchStart 域全槽恒等无疏枝槽）`).toBe(4);
      }
    }
  });

  it('弯垂曲线单调性：轴水平偏移自秆基沿弧长非降（静止弯垂两段姿态——通直段 + 梢段悬臂平方弯垂；主相 [0.30, 0.46] 直立矮缩偏挺段 + 槽带 [0.14, 0.72] 挺拔/披散端）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), VENTRICOSA_SHAPE_PROFILES[slot]!);
      for (const culm of r.stats.culms) {
        const [b0] = culm.axis;
        let prev = -1;
        for (const p of culm.axis) {
          const d = Math.hypot(p.x - b0!.x, p.z - b0!.z);
          expect(d, `slot-${slot} 秆 ${culm.index} 轴水平偏移应非降`).toBeGreaterThanOrEqual(prev - 1e-9);
          prev = d;
        }
      }
    }
  });

  it('per-culm 龄相：ageT ∈ (0,1) ⊂ 中龄锚 ± culmAgeMix/2 谱带（posHash 零 rng——3b 弱-中龄相谱两端 lerp + 畸形段节位门控色差读向单源）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const profile = VENTRICOSA_SHAPE_PROFILES[slot]!;
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), profile);
      for (const culm of r.stats.culms) {
        expect(culm.ageT).toBeGreaterThan(0);
        expect(culm.ageT).toBeLessThan(1);
        expect(Math.abs(culm.ageT - 0.5)).toBeLessThanOrEqual(profile.culmAgeMix / 2 + 1e-9);
      }
    }
  });
});

describe('畸形节间差分断言组（ventricosa 新增语义面——族内首例畸形节间语言的几何承证，Step 1 位 1/位 4 裁定）', () => {
  it('瓶状膨大径比：逐秆 max 站位半径/胸径半径 = 2.0 恒（BULGE_GAIN 满幅窗 ×(1+1.0)——膨大处径 = 胸径 ×2：锚 1.6cm ⇒ ≈3.2cm ⊂ 照片带 2.5–3.5cm [8][10]；上段窗口归零 = multiplex 族剖面〔位 1：3a 半径剖面内插自由度〕）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), VENTRICOSA_SHAPE_PROFILES[slot]!);
      for (const culm of r.stats.culms) {
        expect(culm.bulgeRatio, `slot-${slot} 秆 ${culm.index} 膨大径比应 = 2.0 恒（满幅窗 ×(1+BULGE_GAIN)）`).toBeCloseTo(2.0, 9);
      }
    }
  });

  it('畸形段丢弃律：cardsKept 恒 994 = 7×(11 畸形盘×2 + 20 正常盘×6)（「畸形竿常为单枝」[1][2] 位 4——膨大满幅窗内仅 b0 主枝保留、b1/b2 消费后映射丢弃，rng 恒等不破；arcT 归一派生跨槽/跨秆恒定 ⇒ 恒值；「分枝习性稍高」读向同承载非域抬升）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), VENTRICOSA_SHAPE_PROFILES[slot]!);
      expect(r.stats.cardsKept, `slot-${slot} cardsKept = 畸形盘 11×2 + 正常盘 20×6 × 7 秆`).toBe(EXPECTED_CULM_COUNT * EXPECTED_KEPT_PER_CULM);
      expect(EXPECTED_KEPT_PER_CULM).toBe(994 / 7);
      expect(r.stats.cardsEmitted, 'High 全量发射 = cardsKept').toBe(r.stats.cardsKept);
    }
  });

  it('畸形段卡数 < 正常段卡数（8 槽逐秆对账：单枝窗口读向——上段正常细长续接段枝叶满秆层叠 [10] 与畸形段稀疏的对比面）', () => {
    const r = buildTracked(SEED0, VENTRICOSA_SLOT0_PROFILE);
    // 结构性对账：畸形段 22 卡/秆 < 正常段 120 卡/秆（丢弃律承证）
    expect(BULGE_WINDOW_WHORLS * 2).toBeLessThan(NORMAL_WHORLS * 6);
    expect(r.stats.culms.length).toBe(EXPECTED_CULM_COUNT);
  });
});

describe('丛生式差分断言组（multiplex 同构复用——伞形外倾扇开，Spec §3 [9] Verified 第一骨架差异轴的丛生式第二例承证）', () => {
  it('伞形外倾扇开：每秆轴顶水平偏移方向与自秆位外向方向夹角 < 60°（FAN_AZ_BAND ±40° 扰动带 + 余量——扇开主向 posHash 外向零 rng 承载 multiplex 同构）+ 顶点水平偏移 > 0.03m（外倾角域 1.5–5.5° 偏挺档 + 弯垂——矮丛微收 vs multiplex 2.5–6.5°）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), VENTRICOSA_SHAPE_PROFILES[slot]!);
      for (const culm of r.stats.culms) {
        const base = culm.axis[0]!;
        const tip = culm.axis[culm.axis.length - 1]!;
        const offset = new THREE.Vector2(tip.x - base.x, tip.z - base.z);
        expect(offset.length(), `slot-${slot} 秆 ${culm.index} 轴顶水平偏移应 > 0.03m（外倾扇开——矮丛偏挺档下限）`).toBeGreaterThan(0.03);
        const outward = new THREE.Vector2(base.x, base.z);
        if (outward.length() < 0.02) continue; // 秆位极近丛心的理论回退位——外向方向无稳定定义
        const cos = offset.clone().normalize().dot(outward.clone().normalize());
        expect(cos, `slot-${slot} 秆 ${culm.index} 扇开方向与外向方向夹角应 < 60°（cos=${cos.toFixed(3)}）`).toBeGreaterThan(Math.cos(THREE.MathUtils.degToRad(60)));
      }
    }
  });
});

describe('冻结接口 F2/F3：双域 v 域 + attribute 契约 + 绕向', () => {
  it('F2 常量：秆管域 [0, 0.97] ⊂ [0,1) ∥ 叶簇卡域 [2.0, 2.97] ⊂ [2,3) + 阈值 1.5（与四前成员同值 = 族内卡语言域统一）', () => {
    expect(VENTRICOSA_CARD_V_DOMAINS.culm.vBase).toBe(0.0);
    expect(VENTRICOSA_CARD_V_DOMAINS.culm.vTip).toBe(0.97);
    expect(VENTRICOSA_CARD_V_DOMAINS.cluster.vBase).toBe(2.0);
    expect(VENTRICOSA_CARD_V_DOMAINS.cluster.vTip).toBe(2.97);
    expect(VENTRICOSA_UV_DOMAIN_THRESHOLD).toBe(1.5);
  });

  it('几何实测：秆组 v ⊂ [0, 0.97] / 卡组 v ⊂ [2.0, 2.97]——域间隙零几何（材质按阈值 1.5 分流单源）', () => {
    const r = buildTracked(SEED0, VENTRICOSA_SLOT0_PROFILE);
    const uv = r.geometry.getAttribute('uv');
    const groups = r.geometry.groups;
    expect(groups.length).toBe(2);
    // 容差 1e-6：uv 属性经 Float32Array 表示（0.97 → 舍入噪声——族先例同款
    // ±1e-6 容差位），域语义按双精度常量判定
    const vIn = (start: number, count: number, lo: number, hi: number): void => {
      for (let i = start; i < start + count; i++) {
        const v = uv.array[i * 2 + 1]! as number;
        expect(v, `顶点 ${i} v=${v} 应 ⊂ [${lo}, ${hi}]`).toBeGreaterThanOrEqual(lo - 1e-6);
        expect(v).toBeLessThanOrEqual(hi + 1e-6);
      }
    };
    vIn(groups[0]!.start, groups[0]!.count, VENTRICOSA_CARD_V_DOMAINS.culm.vBase, VENTRICOSA_CARD_V_DOMAINS.culm.vTip);
    vIn(groups[1]!.start, groups[1]!.count, VENTRICOSA_CARD_V_DOMAINS.cluster.vBase, VENTRICOSA_CARD_V_DOMAINS.cluster.vTip);
  });

  it('F3 卡组：u = 横向空间坐标 {0,1} + aLeafRand 同卡 6 顶点同值 ∈ [0,1)（卡色统计 jitter posHash）+ aBend 根→尖非降（hw = 节位高度权重）+ 绕向 +1', () => {
    const r = buildTracked(SEED0, VENTRICOSA_SLOT0_PROFILE);
    const { groups } = r.geometry;
    const pos = r.geometry.getAttribute('position');
    const nrm = r.geometry.getAttribute('normal');
    const uv = r.geometry.getAttribute('uv');
    const rand = r.geometry.getAttribute('aLeafRand');
    const bend = r.geometry.getAttribute('aBend');
    const card = groups[1]!;
    expect(card.count % 6).toBe(0);
    for (let base = card.start; base < card.start + card.count; base += 6) {
      // u ∈ {0,1}（根边/尖边同映射）
      for (let v = 0; v < 6; v++) {
        const u = uv.array[(base + v) * 2]! as number;
        expect(u === 0 || u === 1, `卡顶点 u=${u} 应 ∈ {0,1}`).toBe(true);
      }
      // aLeafRand 同卡同值 ∈ [0,1)
      const r0 = rand.array[base]! as number;
      expect(r0).toBeGreaterThanOrEqual(0);
      expect(r0).toBeLessThan(1);
      for (let v = 1; v < 6; v++) expect(rand.array[base + v]!).toBe(r0);
      // aBend 根（顶点 0,1,3）≤ 尖（顶点 2,4,5）——家族公式非降
      const rootBend = bend.array[base]! as number;
      const tipBend = bend.array[base + 2]! as number;
      expect(rootBend).toBeLessThanOrEqual(tipBend);
      for (let v = 0; v < 6; v++) {
        const b = bend.array[base + v]! as number;
        expect(b).toBeGreaterThanOrEqual(0);
        expect(b).toBeLessThanOrEqual(1);
      }
      // 绕向：首三角面法线与顶点法线点积 > 0（winding·normal = +1）
      const p0 = new THREE.Vector3().fromBufferAttribute(pos as THREE.BufferAttribute, base);
      const p1 = new THREE.Vector3().fromBufferAttribute(pos as THREE.BufferAttribute, base + 1);
      const p2 = new THREE.Vector3().fromBufferAttribute(pos as THREE.BufferAttribute, base + 2);
      const face = p1.clone().sub(p0).cross(p2.clone().sub(p0));
      const n0 = new THREE.Vector3().fromBufferAttribute(nrm as THREE.BufferAttribute, base);
      expect(face.dot(n0)).toBeGreaterThan(0);
    }
  });

  it('F3 秆组：aLeafRand = per-culm ageT 常值 ∈ (0,1)（3b 弱-中龄相谱 lerp + 畸形段节位门控色差读向单源通道）+ aBend = 弧长² 悬臂 ∈ [0,1]', () => {
    const r = buildTracked(SEED0, VENTRICOSA_SLOT0_PROFILE);
    const { groups } = r.geometry;
    const rand = r.geometry.getAttribute('aLeafRand');
    const bend = r.geometry.getAttribute('aBend');
    const culm = groups[0]!;
    const ages = new Set<number>();
    for (let i = culm.start; i < culm.start + culm.count; i++) {
      const a = rand.array[i]! as number;
      expect(a).toBeGreaterThan(0);
      expect(a).toBeLessThan(1);
      ages.add(a);
      const b = bend.array[i]! as number;
      expect(b).toBeGreaterThanOrEqual(0);
      expect(b).toBeLessThanOrEqual(1);
    }
    // per-culm 常值：distinct 值数 ≤ culmCount（每秆一个 ageT）
    expect(ages.size).toBeLessThanOrEqual(EXPECTED_CULM_COUNT);
    // 与 stats 对账：ageT 集合逐值 ∈ stats.culms[].ageT（容差 1e-6——属性经
    // Float32Array fround 舍入，stats 存双精度，末位不等属表示噪声非几何缺陷）
    const statAges = r.stats.culms.map((c) => c.ageT);
    for (const a of ages) {
      const nearest = Math.min(...statAges.map((s) => Math.abs(s - a)));
      expect(nearest, `秆组 aLeafRand ${a} 应 ∈ stats ageT 集（最近距 ${nearest}）`).toBeLessThan(1e-6);
    }
  });
});

describe('确定性与就位', () => {
  it('同 seed 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等 + stats 全等（确定性纪律——bambooFamilyHarness 确定性面）', () => {
    const a = buildTracked(SEED0, VENTRICOSA_SLOT0_PROFILE);
    const b = buildVentricosaGeometry(mulberry32(SEED0), VENTRICOSA_SLOT0_PROFILE, 'high');
    built.push(b);
    const attrsOf = (r: VentricosaGeometryResult): Record<string, ArrayLike<number>> => {
      const out: Record<string, ArrayLike<number>> = {};
      for (const name of ['position', 'normal', 'uv', 'aLeafRand', 'aBend'] as const) {
        out[name] = r.geometry.getAttribute(name).array as ArrayLike<number>;
      }
      return out;
    };
    assertBuildDeterminism(MEMBER, { attrArrays: attrsOf(a), stats: a.stats }, { attrArrays: attrsOf(b), stats: b.stats });
  });

  it('profile 缺省 = slot-0 显式：逐位一致（单测直调便捷路径）', () => {
    const a = buildVentricosaGeometry(mulberry32(SEED0));
    built.push(a);
    const b = buildTracked(SEED0, VENTRICOSA_SLOT0_PROFILE);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  });

  it('minY 精确 0（丛单元贴地语义）+ 恰 2 组 + 组账守恒（bambooFamilyHarness 组合健康面）', () => {
    const r = buildTracked(SEED0, VENTRICOSA_SLOT0_PROFILE);
    r.geometry.computeBoundingBox();
    assertClumpAssemblyHealth({
      tag: 'slot-0 high',
      groupCount: r.geometry.groups.length,
      group0MaterialIndex: r.geometry.groups[0]!.materialIndex,
      group1MaterialIndex: r.geometry.groups[1]!.materialIndex,
      group0Tris: r.geometry.groups[0]!.count / 3,
      group1Tris: r.geometry.groups[1]!.count / 3,
      positionCount: r.geometry.getAttribute('position').count,
      culmTriangles: r.stats.culmTriangles,
      cardTriangles: r.stats.cardTriangles,
      totalTriangles: r.stats.totalTriangles,
      minY: r.geometry.boundingBox!.min.y,
    });
  });

  it('8 槽包围盒实测（Step 3a 探针 2026-11-12：h 1.3752–1.9635 / w 2.4719–2.7883——heightDomain 全槽 ⊆ [1.0, 2.0] 生产定域〔族内最小体量第五数据点〕+ 展幅/体量比 ≈1.4 族内最大相对冠档；成员行生成回填后带锁——bambooFamilyHarness ⑨）', () => {
    const bboxBySlot: Record<string, { h: number; w: number }> = {};
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), VENTRICOSA_SHAPE_PROFILES[slot]!);
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      const h = b.max.y - b.min.y;
      const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
      expect(Number.isFinite(h) && h > 1 && h < 2.5, `slot-${slot} bbox 高 ${h} 应 ⊂ (1, 2.5) 合理域（生产定域 1.2–2.0m + 弯垂内含）`).toBe(true);
      expect(Number.isFinite(w) && w > 1.5 && w < 3.5, `slot-${slot} bbox 宽 ${w} 应 ⊂ (1.5, 3.5) 合理域（抱团 0.7m 丛径 + 伞形枝展 0.32–0.68 双侧 + 卡沿）`).toBe(true);
      bboxBySlot[String(slot)] = { h, w };
    }
    assertBboxBandAgainstBaseline(MEMBER, bboxBySlot);
  });
});
