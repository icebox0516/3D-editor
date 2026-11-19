/**
 * tests/runtime/procedural/tree/fortunei/fortuneiStructure.test.ts —— 菲白竹
 * 丛单元结构真实性测试（T030.6 Step 3a——分件组织对称 multiplex/ventricosa
 * Structure 先例〔T030.1h 迁移后形态〕；**族级断言一律经 bambooFamilyHarness
 * 消费**〔D49 #4——A2 跨槽恒等 / A5 节间归一不变量 / rank 配对 / 枝盘涌现带 /
 * 确定性 / 组装健康 / 8 槽包围盒带七面；期望值唯一源 =
 * bamboo-engineering-baseline.json——**fortunei 行回填前 harness 自动走新成员
 * 轻档路径**（预算带恒检 + 恒等语义必测；成员行数值锁随本 Step 生成回填后
 * 升档——待裁决位 9「回填路径 = 生成回填」第四例消费〕〕；本件保留资产
 * 语义面 + 参数面自检 A1/A6 + 冻结接口 F2/F3 + **地被矮竹域界差分断言组**
 * 〔密集圆丘散布 / 复轴水平扩展方位律 / 圆丘平展 reach 剖面〔vs multiplex
 * 伞形上宽下窄的反向对照〕/ 满秆枝叶低首盘 2–3 节 / 退化单枝〕〕。本地快照 =
 * 模块头算术摘要（fortuneiShapeProfile Step 2 冻结设计值——本账 python 复算
 * 逐位对账记档于该模块头）；规范种子 morphSeedOf。
 * **不 import 入口/材质模块**（fortuneiMaterials 3b 并行交付——入口对账归
 * 入口测试件；rng 档间恒等 32 组合锁在 Lod 分件）。
 *
 * 断言面（竹族第六成员——独秆分节 + 环状枝盘 + 丛单元组装场参考系第六例：
 * **地被矮竹域界差异面**——草本尺度档体量 + 复轴混生密集圆丘 + 退化单枝 +
 * 圆丘平展 reach，vs multiplex/ventricosa 丛生两例的伞形外倾对照 Spec §3）：
 * - **A1 算术摘要一致性**（模块头摘要数字 vs profile 数据行逐位——笔误拦截）：
 *   culmCount 11 / nodeCount 22 / **branchesPerNode 1 族内第三种计数型** /
 *   clusterCardT.length 2 / radial 5 / segs 12 / 卡候选 484 = 11×22×1×2 /
 *   rng 1529 = 11×(7+132)；
 * - **A6 中部节间工程值带（propinqua 偏差记档型同型——节间数值 Unknown 不设
 *   现实锚通过性断言）**：锚秆高 slot-0 域中值 0.40m ÷ nodeCount 22 ×
 *   internodeMidRatio 1.75 = 3.18cm——锁工程值带 [3.0, 3.4]cm 防漂移（「节间
 *   细而短小」§2 定性的草本档工程落位，不冒充现实锚）；
 * - 几何结构：丛单元 11 秆 posHash 散布 ⊂ clumpRadius 0.35 圆域 + 秆位互异
 *   （**密集圆丘** 28.6 株/m² 族内谱系新最高端——复轴近基簇生 + 水平扩展
 *   §3，谱系第六数据点归族门 030.7 复核记档）/ 秆高-胸径 rank 配对（harness
 *   ⑥）/ 枝盘涌现带 19–20（满秆枝叶低首盘结构性涌现——首盘第 2–3 节 ⇒
 *   19–20 盘；specAnchor null 位 9 自然枝盘数 Unknown 不冒充现实锚）/ 弯垂
 *   曲线单调性 / 龄相 ageT ⊂ 中龄锚 ± 谱宽半幅带；
 * - **地被矮竹差分断言组（fortunei 新增语义面）**：①复轴水平扩展方位律——
 *   每秆轴顶水平偏移方向与自秆位外向方向夹角 < 60°（FAN_AZ_BAND ±40° 扰动
 *   带 + 余量——水平扩展主向 posHash 外向零 rng 承载，multiplex 外倾扇开
 *   同构）；②圆丘平展 reach 剖面——同秆冠内上位卡挂点半径 / 下位比 < 1.3
 *   （FLAT_REACH_BASE 1.0 恒幅——vs multiplex 伞形 FAN_REACH_BASE 0.65 上/
 *   下比 ≈1.5 的反向对照：地被矮丛无外倾伞形轮廓〔近缘差分④〕）；③满秆
 *   枝叶低首盘——首盘站位 ∈ [2, 3]（branchStart [0.08, 0.12] × 22 节 ceil
 *   「叶幕完全遮蔽秆」§3 照片双问的工程定档）；④退化单枝——每盘存活卡 =
 *   2 恒（clusterCardT.length × branchesPerNode 1——「竿不分枝或每节仅分
 *   1 枝」FRPS=FOC Verified 的计数面）；
 * - 冻结接口 F2：双域 v 域常量（秆管 [0, 0.97] ∥ 叶簇卡 [2, 2.97]——与
 *   五前成员同值 = 族内卡语言域统一）+ 阈值 1.5 + 域间隙零几何；F3：卡组
 *   aLeafRand 同卡 6 顶点同值 ∈ [0,1) / 秆组 aLeafRand = per-culm ageT 常值
 *   （3b 弱谱秆色 lerp + 叶位条纹龄相梯度单源通道）/ aBend 两域语义 /
 *   绕向 +1；
 * - 确定性（harness 确定性面）+ profile 缺省 = slot-0 逐位一致；就位 minY +
 *   恰 2 组 + 组账守恒（harness 组合健康面）+ 8 槽包围盒有限性（成员行回填
 *   后升档带锁——待裁决位 9 生成回填路径）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import {
  buildFortuneiGeometry,
  FORTUNEI_CARD_V_DOMAINS,
  FORTUNEI_UV_DOMAIN_THRESHOLD,
} from '../../../../../src/runtime/procedural/tree/fortunei/fortuneiGeometry';
import type { FortuneiGeometryResult } from '../../../../../src/runtime/procedural/tree/fortunei/fortuneiGeometry';
import {
  FORTUNEI_SHAPE_PROFILES,
  FORTUNEI_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/fortunei/fortuneiShapeProfile';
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

const ASSET_ID = 'asset_bamboo_fortunei';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const MEMBER = 'fortunei';

// ── A1 模块头摘要数字（fortuneiShapeProfile 模块头算术摘要——测试唯一期望源）──
const EXPECTED_CULM_COUNT = 11;
const EXPECTED_NODE_COUNT = 22;
const EXPECTED_BRANCHES_PER_NODE = 1;
const EXPECTED_CLUSTER_CARD_T_LEN = 2;
const EXPECTED_RADIAL = 5;
const EXPECTED_SEGS = 12;
const EXPECTED_CARD_CANDIDATES = 484; // 11 秆 × 22 节 × 1 枝 × 2 卡位——退化单枝（profile 模块头原「968」算术笔误已修订——主代理裁定轮 2026-11-13；真值 44/秆 × 11 = 484 与 rng 账 1529 自洽）
const EXPECTED_RNG_DRAWS = 1529; // 11 × (7 draw/秆 + 44 候选 × 3 draw)

const built: FortuneiGeometryResult[] = [];

function buildTracked(seed: number, profile: BambooShapeProfile): FortuneiGeometryResult {
  const result = buildFortuneiGeometry(mulberry32(seed), profile, 'high');
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

describe('A1 参数面自检：模块头算术摘要 vs 数据行逐位一致（笔误拦截）', () => {
  it('结构计数类：culmCount/nodeCount/branchesPerNode/clusterCardT/radial/segs 与模块头摘要逐位相等（密集圆丘 11 秆 / 节数 22 / **退化单枝 1 族内第三种计数型** / radial 5 沿 nigra 起四成员多数档）', () => {
    expect(FORTUNEI_SLOT0_PROFILE.culmCount).toBe(EXPECTED_CULM_COUNT);
    expect(FORTUNEI_SLOT0_PROFILE.nodeCount).toBe(EXPECTED_NODE_COUNT);
    expect(FORTUNEI_SLOT0_PROFILE.branchesPerNode).toBe(EXPECTED_BRANCHES_PER_NODE);
    expect(FORTUNEI_SLOT0_PROFILE.clusterCardT.length).toBe(EXPECTED_CLUSTER_CARD_T_LEN);
    expect(FORTUNEI_SLOT0_PROFILE.culmTopology.radial).toBe(EXPECTED_RADIAL);
    expect(FORTUNEI_SLOT0_PROFILE.culmTopology.segs).toBe(EXPECTED_SEGS);
  });

  it('拓扑展开：卡候选 484 = 11×22×1×2（几何实测回显）+ rng 账 1529 = 11×(7+132)（公式面——真流闭包实测锁在 Lod 分件 A3 / harness rngLedger；**profile 模块头原「968 卡候选/丛」算术笔误已修订**〔主代理裁定轮 2026-11-13〕：44 候选/秆 × 11 = 484——与其自身 rng 账 1529 = 11×(7+44×3) 逐位自洽）', () => {
    expect(EXPECTED_CULM_COUNT * EXPECTED_NODE_COUNT * EXPECTED_BRANCHES_PER_NODE * EXPECTED_CLUSTER_CARD_T_LEN).toBe(EXPECTED_CARD_CANDIDATES);
    const r = buildTracked(SEED0, FORTUNEI_SLOT0_PROFILE);
    expect(r.stats.cardCandidates).toBe(EXPECTED_CARD_CANDIDATES);
    const drawsPerCulm = 7 + EXPECTED_NODE_COUNT * EXPECTED_BRANCHES_PER_NODE * EXPECTED_CLUSTER_CARD_T_LEN * 3;
    expect(EXPECTED_CULM_COUNT * drawsPerCulm).toBe(EXPECTED_RNG_DRAWS);
  });

  it('A6 中部节间工程值带（本资产特有——节间数值 Unknown 不设现实锚断言，propinqua 偏差记档型同型）：slot-0 域中值 0.40m ÷ 22 × midRatio 1.75 = 3.18cm——锁工程值带 [3.0, 3.4]cm 防漂移（「节间细而短小」§2 定性的草本档工程落位）', () => {
    const [min, span] = FORTUNEI_SLOT0_PROFILE.heightDomain;
    const anchorHeight = min! + span! / 2; // 域中值 = 0.40（锚秆高）
    const midInternode = (anchorHeight / FORTUNEI_SLOT0_PROFILE.nodeCount) * FORTUNEI_SLOT0_PROFILE.internode.internodeMidRatio;
    expect(anchorHeight).toBeCloseTo(0.4, 10);
    expect(midInternode, 'A6：涌现中部节间应 ⊂ 工程值带 [3.0, 3.4]cm').toBeGreaterThanOrEqual(0.03);
    expect(midInternode).toBeLessThanOrEqual(0.034);
  });
});

describe('A2 计数/身份类跨槽恒等 + 槽差异 ⊆ 连续形态白名单（bambooFamilyHarness ④）', () => {
  it('8 槽：结构计数类与身份类字段跨槽逐位全等 + 槽差异 ⊆ 家族连续白名单（基线 familyContinuousKeys——**branchStart 域全槽恒等**〔multiplex slot-4 疏枝变体槽不设：地被相无园林疏枝双层口径，位 4〕）+ 非全等复制槽', () => {
    assertProfileSlotUniformity(MEMBER, FORTUNEI_SHAPE_PROFILES);
  });
});

describe('A5 internode 归一不变量（曲线缩放恒等 + 三段序身份——bambooFamilyHarness ⑤）', () => {
  it('8 槽全秆：Σ(节间长) = 涌现秆高（归一缩放恒等）+ 节间数 = nodeCount 22 + 峰位窗 + 三段序 base < mid > tip 严格增至峰位再递减（**族值通性曲线零改型**——节间数值 Unknown 无改型证据，比率组与五前成员零偏离）', () => {
    const culms = [];
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), FORTUNEI_SHAPE_PROFILES[slot]!);
      culms.push(...r.stats.culms);
    }
    assertInternodeInvariants(MEMBER, culms, FORTUNEI_SLOT0_PROFILE.nodeCount, FORTUNEI_SLOT0_PROFILE.internode.internodePeakPos);
  });
});

describe('丛单元结构（11 秆 posHash 密集圆丘 + rank 配对 + 枝盘涌现 + 弯垂单调）', () => {
  it('秆位散布：11 秆互异 ⊂ clumpRadius 0.35 圆域（posHash 零 rng——**复轴混生密集圆丘** 28.6 株/m² 族内谱系新最高端 vs multiplex 抱团端 17.3 / ventricosa 18.2：三式集齐的混生端值域——位 4 裁定，谱系第六数据点归族门 030.7 复核记档）', () => {
    const r = buildTracked(SEED0, FORTUNEI_SLOT0_PROFILE);
    expect(r.stats.culms.length).toBe(EXPECTED_CULM_COUNT);
    const seen = new Set<string>();
    for (const culm of r.stats.culms) {
      const d = Math.hypot(culm.baseX, culm.baseZ);
      expect(d, `秆 ${culm.index} 散布半径 ${d} 越 clumpRadius`).toBeLessThanOrEqual(FORTUNEI_SLOT0_PROFILE.clumpRadius + 1e-9);
      expect(d).toBeGreaterThan(0);
      seen.add(`${culm.baseX.toFixed(4)},${culm.baseZ.toFixed(4)}`);
    }
    expect(seen.size).toBe(EXPECTED_CULM_COUNT);
  });

  it('秆高-胸径 rank 配对：高秆配粗径（同丛粗细秆混置消费侧工程位——bambooFamilyHarness ⑥）', () => {
    const r = buildTracked(SEED0, FORTUNEI_SLOT0_PROFILE);
    assertHeightDiameterRankPair(MEMBER, r.stats.culms);
  });

  it('枝盘涌现：逐秆 ⊆ fortunei 工程推导带 19–20（满秆枝叶低首盘结构性涌现——首盘 = ceil(0.08–0.12×22) ∈ [2,3] ⇒ 盘 19–20；**specAnchor null**——自然枝盘数 Unknown 不冒充现实锚〔位 9〕；8 槽，bambooFamilyHarness ③）', () => {
    const whorlCounts: number[] = [];
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), FORTUNEI_SHAPE_PROFILES[slot]!);
      for (const culm of r.stats.culms) whorlCounts.push(culm.whorlCount);
    }
    // 本地结构包络（工程推导值——模块头位 5 记档；基线成员行回填后由 harness 升档锁）
    for (const n of whorlCounts) {
      expect(n, `枝盘 ${n} ⊃ 工程推导带 [19, 20]`).toBeGreaterThanOrEqual(19);
      expect(n).toBeLessThanOrEqual(20);
    }
    assertWhorlBandAgainstBaseline(MEMBER, whorlCounts);
  });

  it('满秆枝叶低首盘：首盘站位 ∈ [2, 3]（「竿不分枝或每节仅分 1 枝」+「叶幕完全遮蔽秆圆丘覆盖」§3 照片双问的工程定档 [0.08, 0.12] × 22 节 ⇒ ceil ∈ [2, 3]——基部第 2–3 节满秆叶幕带）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), FORTUNEI_SHAPE_PROFILES[slot]!);
      for (const culm of r.stats.culms) {
        const firstWhorl = EXPECTED_NODE_COUNT - culm.whorlCount;
        expect(firstWhorl, `slot-${slot} 秆 ${culm.index} 首盘站位 ${firstWhorl} 应 ∈ [2, 3]（满秆叶幕低段）`).toBeGreaterThanOrEqual(2);
        expect(firstWhorl).toBeLessThanOrEqual(3);
      }
    }
  });

  it('退化单枝计数面：存活卡数 = 2×Σ盘 恒（branchesPerNode 1 × clusterCardT 2——「竿不分枝或每节仅分 1 枝」FRPS=FOC Verified〔族内第三种计数型〕的计数直读；whorlKeepRatio 1.0 全保留）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), FORTUNEI_SHAPE_PROFILES[slot]!);
      const kept = r.stats.cardsKept;
      const sumWhorl = r.stats.culms.reduce((s, c) => s + c.whorlCount, 0);
      expect(kept, `slot-${slot} 存活卡 = 2×Σ盘（每盘 1 枝 × 2 卡位）`).toBe(2 * sumWhorl);
    }
  });

  it('弯垂曲线单调性：轴水平偏移自秆基沿弧长非降（静止弯垂两段姿态——通直段 + 梢段悬臂平方弯垂；槽带 [0.16, 0.72] 细软中档主相 §8 照片双问）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), FORTUNEI_SHAPE_PROFILES[slot]!);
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

  it('per-culm 龄相：ageT ∈ (0,1) ⊂ 中龄锚 ± culmAgeMix/2 谱带（posHash 零 rng——3b 弱谱秆色 lerp + 叶位条纹龄相梯度〔新强老弱重映射基〕单源）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const profile = FORTUNEI_SHAPE_PROFILES[slot]!;
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), profile);
      for (const culm of r.stats.culms) {
        expect(culm.ageT).toBeGreaterThan(0);
        expect(culm.ageT).toBeLessThan(1);
        expect(Math.abs(culm.ageT - 0.5)).toBeLessThanOrEqual(profile.culmAgeMix / 2 + 1e-9);
      }
    }
  });
});

describe('地被矮竹差分断言组（fortunei 新增语义面——复轴水平扩展方位律 + 圆丘平展 reach + 退化单枝，Spec §3/§8 承证的几何差分）', () => {
  it('复轴水平扩展方位律：每秆轴顶水平偏移方向与自秆位外向方向夹角 < 60°（FAN_AZ_BAND ±40° 扰动带 + 余量——水平扩展主向 posHash 外向零 rng 承载，multiplex 外倾扇开同构改写）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), FORTUNEI_SHAPE_PROFILES[slot]!);
      for (const culm of r.stats.culms) {
        const base = culm.axis[0]!;
        const tip = culm.axis[culm.axis.length - 1]!;
        const offset = new THREE.Vector2(tip.x - base.x, tip.z - base.z);
        const outward = new THREE.Vector2(base.x, base.z);
        if (outward.length() < 0.02) continue; // 秆位极近丛心的理论回退位（posHash 实测不触发）——外向方向无稳定定义
        if (offset.length() < 0.02) continue; // 挺拔端近直梢（droop 0.16 槽）偏移微小——方向断言不适用
        const cos = offset.clone().normalize().dot(outward.clone().normalize());
        expect(cos, `slot-${slot} 秆 ${culm.index} 水平扩展方向与外向方向夹角应 < 60°（cos=${cos.toFixed(3)}）`).toBeGreaterThan(Math.cos(THREE.MathUtils.degToRad(60)));
      }
    }
  });

  it('圆丘平展 reach 剖面：同秆冠内上位卡挂点半径 / 下位比 < 1.3（FLAT_REACH_BASE 1.0 恒幅——**vs multiplex 伞形上宽下窄上/下比 ≈1.5 的反向对照**：地被矮丛无外倾伞形轮廓〔近缘差分④〕+ 水平扩展成片 §3 ⇒ 圆丘全覆盖；挂点 = 卡根边顶点〔uv v = vBase 2.0 过滤〕——残余梯度来自轴倾/弯垂非 reach 剖面）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), FORTUNEI_SHAPE_PROFILES[slot]!);
      const geo = r.geometry.getAttribute('position');
      const uv = r.geometry.getAttribute('uv');
      for (let ci = 0; ci < r.stats.culms.length; ci++) {
        const culm = r.stats.culms[ci]!;
        const base = culm.axis[0]!;
        const card = r.geometry.groups[1]!;
        const yLo = base.y + 0.02; // 满秆低段：自基部 2 节起即有挂点
        const yTop = culm.axis[culm.axis.length - 1]!.y;
        const quarter = (yTop - yLo) / 4;
        let lowerMax = 0;
        let upperMax = 0;
        for (let v = card.start; v < card.start + card.count; v++) {
          // 卡根边顶点（v = vBase 2.0——挂点侧；卡尖边 v = 2.97 剔除）
          const vv = uv.array[v * 2 + 1]! as number;
          if (vv > 2.5) continue;
          const px = geo.array[v * 3]! as number;
          const py = geo.array[v * 3 + 1]! as number;
          const pz = geo.array[v * 3 + 2]! as number;
          const dist = Math.hypot(px - base.x, pz - base.z);
          if (py < yLo + quarter) lowerMax = Math.max(lowerMax, dist);
          else if (py > yTop - quarter) upperMax = Math.max(upperMax, dist);
        }
        expect(upperMax, `slot-${slot} 秆 ${ci} 上位挂点半径 ${upperMax.toFixed(3)} 应 ⊂ 下位 ${lowerMax.toFixed(3)} × 1.3（圆丘平展——非 multiplex 伞形强上宽）`).toBeLessThan(lowerMax * 1.3 + 1e-9);
      }
    }
  });
});

describe('冻结接口 F2/F3：双域 v 域 + attribute 契约 + 绕向', () => {
  it('F2 常量：秆管域 [0, 0.97] ⊂ [0,1) ∥ 叶簇卡域 [2.0, 2.97] ⊂ [2,3) + 阈值 1.5（与五前成员同值 = 族内卡语言域统一）', () => {
    expect(FORTUNEI_CARD_V_DOMAINS.culm.vBase).toBe(0.0);
    expect(FORTUNEI_CARD_V_DOMAINS.culm.vTip).toBe(0.97);
    expect(FORTUNEI_CARD_V_DOMAINS.cluster.vBase).toBe(2.0);
    expect(FORTUNEI_CARD_V_DOMAINS.cluster.vTip).toBe(2.97);
    expect(FORTUNEI_UV_DOMAIN_THRESHOLD).toBe(1.5);
  });

  it('几何实测：秆组 v ⊂ [0, 0.97] / 卡组 v ⊂ [2.0, 2.97]——域间隙零几何（材质按阈值 1.5 分流单源）', () => {
    const r = buildTracked(SEED0, FORTUNEI_SLOT0_PROFILE);
    const uv = r.geometry.getAttribute('uv');
    const groups = r.geometry.groups;
    expect(groups.length).toBe(2);
    // 容差 1e-6：uv 属性经 Float32Array 表示（0.97 → 0.9700000286 类舍入噪声——
    // 五前成员先例同款 ±1e-6 容差位），域语义按双精度常量判定
    const vIn = (start: number, count: number, lo: number, hi: number): void => {
      for (let i = start; i < start + count; i++) {
        const v = uv.array[i * 2 + 1]! as number;
        expect(v, `顶点 ${i} v=${v} 应 ⊂ [${lo}, ${hi}]`).toBeGreaterThanOrEqual(lo - 1e-6);
        expect(v).toBeLessThanOrEqual(hi + 1e-6);
      }
    };
    vIn(groups[0]!.start, groups[0]!.count, FORTUNEI_CARD_V_DOMAINS.culm.vBase, FORTUNEI_CARD_V_DOMAINS.culm.vTip);
    vIn(groups[1]!.start, groups[1]!.count, FORTUNEI_CARD_V_DOMAINS.cluster.vBase, FORTUNEI_CARD_V_DOMAINS.cluster.vTip);
  });

  it('F3 卡组：u = 横向空间坐标 {0,1} + aLeafRand 同卡 6 顶点同值 ∈ [0,1)（卡色统计 jitter posHash）+ aBend 根→尖非降（hw = 节位高度权重）+ 绕向 +1', () => {
    const r = buildTracked(SEED0, FORTUNEI_SLOT0_PROFILE);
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

  it('F3 秆组：aLeafRand = per-culm ageT 常值 ∈ (0,1)（3b 弱谱秆色 lerp + 叶位条纹龄相梯度单源通道）+ aBend = 弧长² 悬臂 ∈ [0,1]', () => {
    const r = buildTracked(SEED0, FORTUNEI_SLOT0_PROFILE);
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
    const a = buildTracked(SEED0, FORTUNEI_SLOT0_PROFILE);
    const b = buildFortuneiGeometry(mulberry32(SEED0), FORTUNEI_SLOT0_PROFILE, 'high');
    built.push(b);
    const attrsOf = (r: FortuneiGeometryResult): Record<string, ArrayLike<number>> => {
      const out: Record<string, ArrayLike<number>> = {};
      for (const name of ['position', 'normal', 'uv', 'aLeafRand', 'aBend'] as const) {
        out[name] = r.geometry.getAttribute(name).array as ArrayLike<number>;
      }
      return out;
    };
    assertBuildDeterminism(MEMBER, { attrArrays: attrsOf(a), stats: a.stats }, { attrArrays: attrsOf(b), stats: b.stats });
  });

  it('profile 缺省 = slot-0 显式：逐位一致（单测直调便捷路径）', () => {
    const a = buildFortuneiGeometry(mulberry32(SEED0));
    built.push(a);
    const b = buildTracked(SEED0, FORTUNEI_SLOT0_PROFILE);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  });

  it('minY 精确 0（丛单元贴地语义）+ 恰 2 组 + 组账守恒（bambooFamilyHarness 组合健康面）', () => {
    const r = buildTracked(SEED0, FORTUNEI_SLOT0_PROFILE);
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

  it('8 槽包围盒实测（成员行回填前只检有限性 + 体量合理域——草本尺度档 0.25–0.60 生产定域 ⊂ 绝对米制成员带〔族内最小体量第六数据点——地被竹域界首证，与 T015 草本域量级重叠互引导航记档〕，bbox 带锁随基线 fortunei 行生成回填升档——待裁决位 9；bambooFamilyHarness ⑨）', () => {
    const bboxBySlot: Record<string, { h: number; w: number }> = {};
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), FORTUNEI_SHAPE_PROFILES[slot]!);
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      const h = b.max.y - b.min.y;
      const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
      expect(Number.isFinite(h) && h > 0.3 && h < 0.8, `slot-${slot} bbox 高 ${h} 应 ⊂ (0.3, 0.8) 合理域（草本档生产定域 0.25–0.60 + 弯垂/卡沿内含）`).toBe(true);
      expect(Number.isFinite(w) && w > 1.5 && w < 2.6, `slot-${slot} bbox 宽 ${w} 应 ⊂ (1.5, 2.6) 合理域（0.7m 丛径 + 圆丘平展枝展 + 卡沿——族内最大相对冠档）`).toBe(true);
      bboxBySlot[String(slot)] = { h, w };
    }
    assertBboxBandAgainstBaseline(MEMBER, bboxBySlot);
  });
});
