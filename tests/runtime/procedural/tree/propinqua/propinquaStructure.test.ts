/**
 * tests/runtime/procedural/tree/propinqua/propinquaStructure.test.ts —— 早园竹
 * 丛单元结构真实性测试（T030.4 Step 3a——分件组织对称 nigra/multiplex Structure
 * 先例〔T030.1h 迁移后形态〕；**族级断言一律经 bambooFamilyHarness 消费**〔D49 #4
 * ——A2 跨槽恒等 / A5 节间归一不变量 / rank 配对 / 枝盘涌现带 / 确定性 / 组装
 * 健康 / 8 槽包围盒带七面；期望值唯一源 = bamboo-engineering-baseline.json
 * ——**propinqua 行回填前 harness 自动走新成员轻档路径**（预算带恒检 + 恒等
 * 语义必测；成员行数值锁随本 Step 生成回填后升档——Step 1 位 7「回填路径 =
 * 生成回填」第二例消费，familyEnvelope 随 propinqua 成员带机械包络重算〕〕；
 * 本件保留资产语义面 + 参数面自检 A1/A6 + 冻结接口 F2/F3）。本地快照 =
 * propinquaShapeProfile 模块头算术摘要（Step 2 冻结设计值）+ Step 3a 探针实测
 * 2026-11-12（docs/acceptance/t030/030.4/_step3a-tools/probe.mjs）；规范种子
 * morphSeedOf。**不 import 入口/材质模块**（propinquaMaterials 3b 并行交付——
 * 入口对账归入口测试件；rng 档间恒等 32 组合锁在 Lod 分件）。
 *
 * 断言面（竹族第四成员——独秆分节 + 环状枝盘 + 丛单元组装场参考系第三例
 * 散生式〔中密端差异面——11 秆 × clumpRadius 1.1 中密散生丛 2.9 株/m²，
 * moso 疏散 0.33 ↔ 本种中密 ↔ nigra 密集 5.5 ↔ multiplex 抱团 17.3；「密集 ≠
 * 丛生」辨析链第三例承证位，Step 1 位 1 ②〕；**每节二分枝一粗一细刚竹属
 * 族锚回归**〔multiplex 簇生例外型不适用——位 1 ①〕）：
 * - **A1 算术摘要一致性**（模块头摘要数字 vs profile 数据行逐位——笔误拦截）：
 *   culmCount 11 / nodeCount 34 / branchesPerNode 2 / clusterCardT.length 2 /
 *   radial 5 / segs 12 / 卡候选 1496 = 11×34×2×2 / rng 4565 = 11×(7+408)；
 * - **A6 中部节间绝对值校准（本资产改型断言——偏差记档型，profile 模块头
 *   A6）**：锚秆高 slot-0 域中值 7.0m ÷ nodeCount 34 × internodeMidRatio
 *   1.75 = naive 36.0cm ∈ **工程值带 [34, 37]cm 防漂移**——vs Spec §2 中部
 *   节间 20cm（FRPS=FOC 双源 Verified）偏差 ≈1.8× 为 **Step 2 已记档的最重
 *   偏差位**（20cm 反推自然节数 52–61 撞族预算带不可行——flattening 不可行
 *   论证见 profile 模块头预算节；偏差归族门复核）**不设 ⊂ 20cm 带的通过性
 *   断言（不伪造现实锚）**；
 * - 几何结构：丛单元 11 秆 posHash 散布 ⊂ clumpRadius 1.1 圆域 + 秆位互异
 *   （中密散生丛）/ 秆高-胸径 rank 配对（harness ⑥）/ 枝盘涌现带 17–20
 *   （harness ③——工程推导值，基线行无 specAnchor：Spec §2 Unknown〔钩梢
 *   留枝 10–12 档为管理保留下限口径 Single-source 不承重——位 7〕）/ 弯垂
 *   曲线单调性 / 龄相 ageT ⊂ 中龄锚 ± 谱宽半幅带（弱龄相谱）；
 * - 冻结接口 F2：双域 v 域常量（秆管 [0, 0.97] ∥ 叶簇卡 [2, 2.97]——与
 *   moso/nigra/multiplex 同值 = 族内卡语言域统一）+ 阈值 1.5 + 域间隙零几何；
 *   F3：卡组 aLeafRand 同卡 6 顶点同值 ∈ [0,1) / 秆组 aLeafRand = per-culm
 *   ageT 常值（3b 弱龄相谱两端 lerp + powder 卡重映射单源通道）/ aBend 两域
 *   语义 / 绕向 +1；
 * - 确定性（harness 确定性面）+ profile 缺省 = slot-0 逐位一致；就位 minY +
 *   恰 2 组 + 组账守恒（harness 组合健康面）+ 8 槽包围盒带对账（harness ⑨
 *   ——回填前结构检，回填后与入口 proceduralProfile 声明带同数）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import {
  buildPropinquaGeometry,
  PROPINQUA_CARD_V_DOMAINS,
  PROPINQUA_UV_DOMAIN_THRESHOLD,
} from '../../../../../src/runtime/procedural/tree/propinqua/propinquaGeometry';
import type { PropinquaGeometryResult } from '../../../../../src/runtime/procedural/tree/propinqua/propinquaGeometry';
import {
  PROPINQUA_SHAPE_PROFILES,
  PROPINQUA_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/propinqua/propinquaShapeProfile';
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

const ASSET_ID = 'asset_bamboo_propinqua';
const SEED0 = morphSeedOf(ASSET_ID, 0);
const MEMBER = 'propinqua';

// ── A1 模块头摘要数字（propinquaShapeProfile 模块头算术摘要——测试唯一期望源）──
const EXPECTED_CULM_COUNT = 11;
const EXPECTED_NODE_COUNT = 34;
const EXPECTED_BRANCHES_PER_NODE = 2;
const EXPECTED_CLUSTER_CARD_T_LEN = 2;
const EXPECTED_RADIAL = 5;
const EXPECTED_SEGS = 12;
const EXPECTED_CARD_CANDIDATES = 1496; // 11 秆 × 34 节 × 2 枝 × 2 卡位
const EXPECTED_RNG_DRAWS = 4565; // 11 × (7 draw/秆 + 136 候选 × 3 draw)

const built: PropinquaGeometryResult[] = [];

function buildTracked(seed: number, profile: BambooShapeProfile): PropinquaGeometryResult {
  const result = buildPropinquaGeometry(mulberry32(seed), profile, 'high');
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

describe('A1 参数面自检：模块头算术摘要 vs 数据行逐位一致（笔误拦截）', () => {
  it('结构计数类：culmCount/nodeCount/branchesPerNode/clusterCardT/radial/segs 与模块头摘要逐位相等（中密散生丛 11 秆 / 节数 34 预算工程定档 / radial 5——Low 档带约束锁定）', () => {
    expect(PROPINQUA_SLOT0_PROFILE.culmCount).toBe(EXPECTED_CULM_COUNT);
    expect(PROPINQUA_SLOT0_PROFILE.nodeCount).toBe(EXPECTED_NODE_COUNT);
    expect(PROPINQUA_SLOT0_PROFILE.branchesPerNode).toBe(EXPECTED_BRANCHES_PER_NODE);
    expect(PROPINQUA_SLOT0_PROFILE.clusterCardT.length).toBe(EXPECTED_CLUSTER_CARD_T_LEN);
    expect(PROPINQUA_SLOT0_PROFILE.culmTopology.radial).toBe(EXPECTED_RADIAL);
    expect(PROPINQUA_SLOT0_PROFILE.culmTopology.segs).toBe(EXPECTED_SEGS);
  });

  it('拓扑展开：卡候选 1496 = 11×34×2×2（几何实测回显）+ rng 账 4565 = 11×(7+408)（公式面——真流闭包实测锁在 Lod 分件 A3 / harness rngLedger）', () => {
    expect(EXPECTED_CULM_COUNT * EXPECTED_NODE_COUNT * EXPECTED_BRANCHES_PER_NODE * EXPECTED_CLUSTER_CARD_T_LEN).toBe(EXPECTED_CARD_CANDIDATES);
    const r = buildTracked(SEED0, PROPINQUA_SLOT0_PROFILE);
    expect(r.stats.cardCandidates).toBe(EXPECTED_CARD_CANDIDATES);
    const drawsPerCulm = 7 + EXPECTED_NODE_COUNT * EXPECTED_BRANCHES_PER_NODE * EXPECTED_CLUSTER_CARD_T_LEN * 3;
    expect(EXPECTED_CULM_COUNT * drawsPerCulm).toBe(EXPECTED_RNG_DRAWS);
  });

  it('A6 中部节间绝对值校准（本资产改型——偏差记档断言）：slot-0 域中值 7.0m ÷ 34 × midRatio 1.75 = naive 36.0cm ∈ 工程值带 [34, 37]cm 防漂移（vs Spec 20cm Verified 偏差 ≈1.8× = Step 2 最重偏差位归族门复核——不设 ⊂ 20cm 通过性断言不伪造现实锚；profile 模块头 A6）', () => {
    const [min, span] = PROPINQUA_SLOT0_PROFILE.heightDomain;
    const anchorHeight = min! + span! / 2; // 域中值 = 7.0（锚秆高）
    const midInternode = (anchorHeight / PROPINQUA_SLOT0_PROFILE.nodeCount) * PROPINQUA_SLOT0_PROFILE.internode.internodeMidRatio;
    expect(anchorHeight).toBe(7.0);
    expect(midInternode, 'A6 改型：锚秆高峰值节间 naive 应 ∈ 工程值带 [0.34, 0.37]m（36.0cm——偏差记档非通过性断言）').toBeGreaterThanOrEqual(0.34);
    expect(midInternode).toBeLessThanOrEqual(0.37);
  });
});

describe('A2 计数/身份类跨槽恒等 + 槽差异 ⊆ 连续形态白名单（bambooFamilyHarness ④）', () => {
  it('8 槽：结构计数类与身份类字段跨槽逐位全等（含 branchStart 域——散生疏枝主位全槽恒等，密植绿屏相归 Step 4 布置面，Step 1 位 1 ③）+ 槽差异 ⊆ 家族连续白名单（基线 familyContinuousKeys）+ 非全等复制槽', () => {
    assertProfileSlotUniformity(MEMBER, PROPINQUA_SHAPE_PROFILES);
  });
});

describe('A5 internode 归一不变量（曲线缩放恒等 + 三段序身份——bambooFamilyHarness ⑤）', () => {
  it('8 槽全秆：Σ(节间长) = 涌现秆高（归一缩放恒等）+ 节间数 = nodeCount 34 + 峰位窗 + 三段序 base < mid > tip 严格增至峰位再递减', () => {
    const culms = [];
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), PROPINQUA_SHAPE_PROFILES[slot]!);
      culms.push(...r.stats.culms);
    }
    assertInternodeInvariants(MEMBER, culms, PROPINQUA_SLOT0_PROFILE.nodeCount, PROPINQUA_SLOT0_PROFILE.internode.internodePeakPos);
  });
});

describe('丛单元结构（11 秆 posHash 散布中密散生丛 + rank 配对 + 枝盘涌现 + 弯垂单调）', () => {
  it('秆位散布：11 秆互异 ⊂ clumpRadius 1.1 圆域（posHash 零 rng——散生谱系中密端 2.9 株/m²：moso 疏散 0.33 ↔ 本种中密 ↔ nigra 密集 5.5 ↔ multiplex 抱团 17.3，散布读向非抱团 Step 1 位 1 ②）', () => {
    const r = buildTracked(SEED0, PROPINQUA_SLOT0_PROFILE);
    expect(r.stats.culms.length).toBe(EXPECTED_CULM_COUNT);
    const seen = new Set<string>();
    for (const culm of r.stats.culms) {
      const d = Math.hypot(culm.baseX, culm.baseZ);
      expect(d, `秆 ${culm.index} 散布半径 ${d} 越 clumpRadius`).toBeLessThanOrEqual(PROPINQUA_SLOT0_PROFILE.clumpRadius + 1e-9);
      expect(d).toBeGreaterThan(0);
      seen.add(`${culm.baseX.toFixed(4)},${culm.baseZ.toFixed(4)}`);
    }
    expect(seen.size).toBe(EXPECTED_CULM_COUNT);
  });

  it('秆高-胸径 rank 配对：高秆配粗径（同林粗细秆共存 [14] Inferred 的消费侧工程位——bambooFamilyHarness ⑥）', () => {
    const r = buildTracked(SEED0, PROPINQUA_SLOT0_PROFILE);
    assertHeightDiameterRankPair(MEMBER, r.stats.culms);
  });

  it('枝盘涌现：逐秆 ⊆ propinqua 涌现带 17–20（工程推导值——枝下高比 0.40–0.50 × 34 节结构性包络〔首盘 = ceil(ratio×34) ∈ [14,17] ⇒ 盘 = 34−首盘〕；基线行无 specAnchor：Spec §2 Unknown〔钩梢留枝 10–12 档为管理口径不承重——涌现带 17–20 ≥ 管理下限方向一致记档〕；8 槽，bambooFamilyHarness ③）', () => {
    const whorlCounts: number[] = [];
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), PROPINQUA_SHAPE_PROFILES[slot]!);
      for (const culm of r.stats.culms) whorlCounts.push(culm.whorlCount);
    }
    assertWhorlBandAgainstBaseline(MEMBER, whorlCounts);
  });

  it('弯垂曲线单调性：轴水平偏移自秆基沿弧长非降（静止弯垂两段姿态——通直段 + 梢段悬臂平方弯垂偏柔中段 0.44–0.62 位 6：秆径 2–4cm 刚度低于 moso 大径秆）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), PROPINQUA_SHAPE_PROFILES[slot]!);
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

  it('per-culm 龄相：ageT ∈ (0,1) ⊂ 中龄锚 ± culmAgeMix/2 谱带（posHash 零 rng——弱龄相谱：幼白粉绿 → 成绿 → 老浅绿黄绿三调混置，3b 弱谱两端 lerp + powder 卡重映射单源）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const profile = PROPINQUA_SHAPE_PROFILES[slot]!;
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), profile);
      for (const culm of r.stats.culms) {
        expect(culm.ageT).toBeGreaterThan(0);
        expect(culm.ageT).toBeLessThan(1);
        expect(Math.abs(culm.ageT - 0.5)).toBeLessThanOrEqual(profile.culmAgeMix / 2 + 1e-9);
      }
    }
  });
});

describe('冻结接口 F2/F3：双域 v 域 + attribute 契约 + 绕向', () => {
  it('F2 常量：秆管域 [0, 0.97] ⊂ [0,1) ∥ 叶簇卡域 [2.0, 2.97] ⊂ [2,3) + 阈值 1.5（与 moso/nigra/multiplex 同值 = 族内卡语言域统一）', () => {
    expect(PROPINQUA_CARD_V_DOMAINS.culm.vBase).toBe(0.0);
    expect(PROPINQUA_CARD_V_DOMAINS.culm.vTip).toBe(0.97);
    expect(PROPINQUA_CARD_V_DOMAINS.cluster.vBase).toBe(2.0);
    expect(PROPINQUA_CARD_V_DOMAINS.cluster.vTip).toBe(2.97);
    expect(PROPINQUA_UV_DOMAIN_THRESHOLD).toBe(1.5);
  });

  it('几何实测：秆组 v ⊂ [0, 0.97] / 卡组 v ⊂ [2.0, 2.97]——域间隙零几何（材质按阈值 1.5 分流单源）', () => {
    const r = buildTracked(SEED0, PROPINQUA_SLOT0_PROFILE);
    const uv = r.geometry.getAttribute('uv');
    const groups = r.geometry.groups;
    expect(groups.length).toBe(2);
    // 容差 1e-6：uv 属性经 Float32Array 表示（0.97 → 0.9700000286 类舍入噪声——
    // miscanthus/moso/nigra 先例同款 ±1e-6 容差位），域语义按双精度常量判定
    const vIn = (start: number, count: number, lo: number, hi: number): void => {
      for (let i = start; i < start + count; i++) {
        const v = uv.array[i * 2 + 1]! as number;
        expect(v, `顶点 ${i} v=${v} 应 ⊂ [${lo}, ${hi}]`).toBeGreaterThanOrEqual(lo - 1e-6);
        expect(v).toBeLessThanOrEqual(hi + 1e-6);
      }
    };
    vIn(groups[0]!.start, groups[0]!.count, PROPINQUA_CARD_V_DOMAINS.culm.vBase, PROPINQUA_CARD_V_DOMAINS.culm.vTip);
    vIn(groups[1]!.start, groups[1]!.count, PROPINQUA_CARD_V_DOMAINS.cluster.vBase, PROPINQUA_CARD_V_DOMAINS.cluster.vTip);
  });

  it('F3 卡组：u = 横向空间坐标 {0,1} + aLeafRand 同卡 6 顶点同值 ∈ [0,1)（卡色统计 jitter posHash）+ aBend 根→尖非降（hw = 节位高度权重）+ 绕向 +1', () => {
    const r = buildTracked(SEED0, PROPINQUA_SLOT0_PROFILE);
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

  it('F3 秆组：aLeafRand = per-culm ageT 常值 ∈ (0,1)（3b 弱龄相谱两端 lerp + powder 卡重映射单源通道）+ aBend = 弧长² 悬臂 ∈ [0,1]', () => {
    const r = buildTracked(SEED0, PROPINQUA_SLOT0_PROFILE);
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
    const a = buildTracked(SEED0, PROPINQUA_SLOT0_PROFILE);
    const b = buildPropinquaGeometry(mulberry32(SEED0), PROPINQUA_SLOT0_PROFILE, 'high');
    built.push(b);
    const attrsOf = (r: PropinquaGeometryResult): Record<string, ArrayLike<number>> => {
      const out: Record<string, ArrayLike<number>> = {};
      for (const name of ['position', 'normal', 'uv', 'aLeafRand', 'aBend'] as const) {
        out[name] = r.geometry.getAttribute(name).array as ArrayLike<number>;
      }
      return out;
    };
    assertBuildDeterminism(MEMBER, { attrArrays: attrsOf(a), stats: a.stats }, { attrArrays: attrsOf(b), stats: b.stats });
  });

  it('profile 缺省 = slot-0 显式：逐位一致（单测直调便捷路径）', () => {
    const a = buildPropinquaGeometry(mulberry32(SEED0));
    built.push(a);
    const b = buildTracked(SEED0, PROPINQUA_SLOT0_PROFILE);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  });

  it('minY 精确 0（丛单元贴地语义）+ 恰 2 组 + 组账守恒（bambooFamilyHarness 组合健康面）', () => {
    const r = buildTracked(SEED0, PROPINQUA_SLOT0_PROFILE);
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

  it('8 槽包围盒实测带（h 6.0753–9.7139 / w 3.6083–4.9156——Step 3a 探针 2026-11-12 实测；harness ⑨——propinqua 行回填后与入口 proceduralProfile 声明带同数对账）', () => {
    const bboxBySlot: Record<string, { h: number; w: number }> = {};
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), PROPINQUA_SHAPE_PROFILES[slot]!);
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      bboxBySlot[String(slot)] = { h: b.max.y - b.min.y, w: Math.max(b.max.x - b.min.x, b.max.z - b.min.z) };
    }
    assertBboxBandAgainstBaseline(MEMBER, bboxBySlot);
  });
});
