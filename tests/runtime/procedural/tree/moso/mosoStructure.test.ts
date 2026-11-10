/**
 * tests/runtime/procedural/tree/moso/mosoStructure.test.ts —— 毛竹丛单元结构
 * 真实性测试（T030.1 Step 3a——分件组织对称 miscanthus/cedrus Structure 先例；
 * **竹族首例无族级 Harness**〔D20.3 首例不强制预建——bambooFamilyHarness 归
 * 第二例 030.2 立项前 D49 #2〕，本件承载资产语义 + 参数面自检 A1/A2/A5）。
 * 本地快照 = Step 3a 探针实测 2026-11-09；规范种子 morphSeedOf。**不 import
 * 入口/材质模块**（mosoMaterials 3b 并行交付——入口对账归入口测试件；rng 档
 * 间恒等 32 组合锁在 Lod 分件）。
 *
 * 断言面（竹族首成员——独秆分节 + 环状枝盘 + 丛单元组装场参考系首证）：
 * - **A1 算术摘要一致性**（模块头摘要数字 vs profile 数据行逐位——笔误拦截，
 *   012.1 childPlan 笔误实证先例）：culmCount 5 / nodeCount 60 /
 *   branchesPerNode 2 / clusterCardT.length 2 / radial 6 / segs 12 / 卡候选
 *   1200 = 5×60×2×2 / rng 3635 = 5×(7+720)；
 * - **A2 计数/身份类跨槽恒等**：8 槽 diff——结构计数类（culmCount/nodeCount/
 *   branchesPerNode/clusterCardT/culmTopology）与身份类（culmTaper/internode
 *   全组/culumMaterial 全组/卡宽与长宽比域）逐位全等；槽差异 ⊆ 连续形态
 *   白名单（heightDomain/直径域/倾角域/branchStart 域/tipDroop 域/
 *   branchReach 域/culumAgeMix/clumpRadius/whorlKeepRatio）；
 * - **A5 internode 归一不变量**：Σ(节间长) = 涌现秆高（曲线缩放恒等）+ 三段
 *   序 base < mid > tip（基密-中长-梢短身份序：严格增至峰位再递减）；
 * - 几何结构：丛单元 5 秆 posHash 散布 ⊂ clumpRadius 2.2 圆域 + 秆位互异 /
 *   秆高-胸径 rank 配对（正相关消费侧）/ 枝盘涌现 32–38 ⊂ 21–43 Spec 锚带 /
 *   弯垂曲线单调性（轴水平偏移沿弧长非降——静止弯垂两段姿态）/ 龄相 ageT ⊂
 *   中龄锚 ± 谱宽半幅带；
 * - 冻结接口 F2：双域 v 域常量（秆管 [0, 0.97] ⊂ [0,1) ∥ 叶簇卡 [2, 2.97]
 *   ⊂ [2,3)）+ 阈值 1.5 + 域间隙 (0.97, 2.0) 零几何 + 卡 u = 横向空间坐标
 *   {0,1}；F3：卡组 aLeafRand 同卡 6 顶点同值 ∈ [0,1)（posHash 卡色统计
 *   jitter）/ 秆组 aLeafRand = per-culm ageT 常值 ∈ (0,1)（3b 秆色 lerp 单源
 *   通道）/ aBend 两域语义（秆组 = 弧长² 悬臂 ∈ [0,1] / 卡组根→尖非降）；
 *   绕向 winding·normal = +1；
 * - 确定性：同 seed 两次构建全属性逐位相等 + stats 全等；profile 缺省 =
 *   slot-0 显式逐位一致；
 * - 就位 minY（丛单元语义——地面秆基贴地）+ 恰 2 组 + 组账守恒 + 8 槽包围盒
 *   实测带对账（heightRange/widthRange 声明带）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import {
  buildMosoGeometry,
  MOSO_CARD_V_DOMAINS,
  MOSO_UV_DOMAIN_THRESHOLD,
} from '../../../../../src/runtime/procedural/tree/moso/mosoGeometry';
import type { MosoGeometryResult } from '../../../../../src/runtime/procedural/tree/moso/mosoGeometry';
import {
  MOSO_SHAPE_PROFILES,
  MOSO_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/moso/mosoShapeProfile';
import type { BambooShapeProfile } from '../../../../../src/runtime/procedural/tree/bamboo/bambooShapeProfile';

const ASSET_ID = 'asset_bamboo_moso';
const SEED0 = morphSeedOf(ASSET_ID, 0);

// ── A1 模块头摘要数字（mosoShapeProfile 模块头算术摘要——测试唯一期望源）──
const EXPECTED_CULM_COUNT = 5;
const EXPECTED_NODE_COUNT = 60;
const EXPECTED_BRANCHES_PER_NODE = 2;
const EXPECTED_CLUSTER_CARD_T_LEN = 2;
const EXPECTED_RADIAL = 6;
const EXPECTED_SEGS = 12;
const EXPECTED_CARD_CANDIDATES = 1200; // 5 秆 × 60 节 × 2 枝 × 2 卡位
const EXPECTED_RNG_DRAWS = 3635; // 5 × (7 draw/秆 + 240 候选 × 3 draw)

/** A2 连续形态白名单（槽差异合法面——profile A2 断言清单） */
const CONTINUOUS_KEYS = new Set([
  'heightDomain',
  'culmDiameterMin',
  'culmDiameterSpan',
  'culmLeanMin',
  'culmLeanSpan',
  'branchStartMin',
  'branchStartSpan',
  'tipDroopMin',
  'tipDroopSpan',
  'branchReachMin',
  'branchReachSpan',
  'culmAgeMix',
  'clumpRadius',
  'whorlKeepRatio',
  'nodeRidgeScale',
]);

/** 枝盘涌现带（profile：枝下高比 0.36–0.46 × 节数 60 结构性涌现 32–38） */
const WHORL_BAND: [number, number] = [32, 38];
/** Spec 终审修正锚带（冠部枝盘 21–43 盘——§3 差值域） */
const WHORL_SPEC_ANCHOR: [number, number] = [21, 43];
/** 8 槽 High 包围盒实测带（Step 3a 探针 2026-11-09——与入口 proceduralProfile
 *  声明带同数：h 11.247–15.333 / w 6.048–6.757） */
const BBOX_H_BAND: [number, number] = [11.24, 15.34];
const BBOX_W_BAND: [number, number] = [6.04, 6.76];

const built: MosoGeometryResult[] = [];

function buildTracked(seed: number, profile: BambooShapeProfile): MosoGeometryResult {
  const result = buildMosoGeometry(mulberry32(seed), profile, 'high');
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
});

describe('A1 参数面自检：模块头算术摘要 vs 数据行逐位一致（笔误拦截）', () => {
  it('结构计数类：culmCount/nodeCount/branchesPerNode/clusterCardT/radial/segs 与模块头摘要逐位相等', () => {
    expect(MOSO_SLOT0_PROFILE.culmCount).toBe(EXPECTED_CULM_COUNT);
    expect(MOSO_SLOT0_PROFILE.nodeCount).toBe(EXPECTED_NODE_COUNT);
    expect(MOSO_SLOT0_PROFILE.branchesPerNode).toBe(EXPECTED_BRANCHES_PER_NODE);
    expect(MOSO_SLOT0_PROFILE.clusterCardT.length).toBe(EXPECTED_CLUSTER_CARD_T_LEN);
    expect(MOSO_SLOT0_PROFILE.culmTopology.radial).toBe(EXPECTED_RADIAL);
    expect(MOSO_SLOT0_PROFILE.culmTopology.segs).toBe(EXPECTED_SEGS);
  });

  it('拓扑展开：卡候选 1200 = 5×60×2×2（几何实测回显）+ rng 账 3635 = 5×(7+720)（公式面——真流闭包实测锁在 Lod 分件 A3）', () => {
    expect(EXPECTED_CULM_COUNT * EXPECTED_NODE_COUNT * EXPECTED_BRANCHES_PER_NODE * EXPECTED_CLUSTER_CARD_T_LEN).toBe(EXPECTED_CARD_CANDIDATES);
    const r = buildTracked(SEED0, MOSO_SLOT0_PROFILE);
    expect(r.stats.cardCandidates).toBe(EXPECTED_CARD_CANDIDATES);
    const drawsPerCulm = 7 + EXPECTED_NODE_COUNT * EXPECTED_BRANCHES_PER_NODE * EXPECTED_CLUSTER_CARD_T_LEN * 3;
    expect(EXPECTED_CULM_COUNT * drawsPerCulm).toBe(EXPECTED_RNG_DRAWS);
  });
});

describe('A2 计数/身份类跨槽恒等 + 槽差异 ⊆ 连续形态白名单', () => {
  it('8 槽：结构计数类与身份类字段逐位全等（culmTaper/internode 全组/culumMaterial 全组/卡尺寸域/culmTopology）', () => {
    for (let slot = 1; slot < 8; slot++) {
      const p = MOSO_SHAPE_PROFILES[slot]!;
      expect(p.culmCount).toBe(MOSO_SLOT0_PROFILE.culmCount);
      expect(p.nodeCount).toBe(MOSO_SLOT0_PROFILE.nodeCount);
      expect(p.branchesPerNode).toBe(MOSO_SLOT0_PROFILE.branchesPerNode);
      expect(p.clusterCardT).toEqual(MOSO_SLOT0_PROFILE.clusterCardT);
      expect(p.culmTopology).toEqual(MOSO_SLOT0_PROFILE.culmTopology);
      expect(p.culmTaper).toBe(MOSO_SLOT0_PROFILE.culmTaper);
      expect(p.internode).toEqual(MOSO_SLOT0_PROFILE.internode);
      expect(p.culmMaterial).toEqual(MOSO_SLOT0_PROFILE.culmMaterial);
      expect(p.leafCardWidthMin).toBe(MOSO_SLOT0_PROFILE.leafCardWidthMin);
      expect(p.leafCardWidthSpan).toBe(MOSO_SLOT0_PROFILE.leafCardWidthSpan);
      expect(p.leafCardAspectMin).toBe(MOSO_SLOT0_PROFILE.leafCardAspectMin);
      expect(p.leafCardAspectSpan).toBe(MOSO_SLOT0_PROFILE.leafCardAspectSpan);
    }
  });

  it('槽差异键 ⊆ 连续形态白名单（伪差异禁止——差异全部落连续参数）', () => {
    const keysOf = (p: BambooShapeProfile): string[] => {
      const keys: string[] = [];
      for (const key of Object.keys(p) as (keyof BambooShapeProfile)[]) {
        if (key === 'internode' || key === 'culmMaterial' || key === 'culmTopology') {
          if (JSON.stringify(p[key]) !== JSON.stringify(MOSO_SLOT0_PROFILE[key])) keys.push(key);
        } else if (p[key] !== MOSO_SLOT0_PROFILE[key]) {
          keys.push(key as string);
        }
      }
      return keys;
    };
    for (let slot = 1; slot < 8; slot++) {
      const diffs = keysOf(MOSO_SHAPE_PROFILES[slot]!);
      for (const key of diffs) {
        expect(CONTINUOUS_KEYS.has(key), `slot-${slot} 差异键 ${key} 不在连续形态白名单`).toBe(true);
      }
      expect(diffs.length, `slot-${slot} 应有真实差异（非全等复制槽）`).toBeGreaterThan(0);
    }
  });
});

describe('A5 internode 归一不变量（曲线缩放恒等 + 三段序身份）', () => {
  it('Σ(节间长) = 涌现秆高（逐秆逐槽——归一缩放恒等）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), MOSO_SHAPE_PROFILES[slot]!);
      for (const culm of r.stats.culms) {
        const sum = culm.internodes.reduce((a, b) => a + b, 0);
        expect(Math.abs(sum - culm.height), `slot-${slot} 秆 ${culm.index} Σ节间 ${sum} ≠ 秆高 ${culm.height}`).toBeLessThan(1e-9);
        expect(culm.internodes.length).toBe(EXPECTED_NODE_COUNT);
      }
    }
  });

  it('三段序 base < mid > tip：严格增至峰位（≈ 0.55 工程位）再递减——基密-中长-梢短身份序', () => {
    const r = buildTracked(SEED0, MOSO_SLOT0_PROFILE);
    for (const culm of r.stats.culms) {
      const ins = culm.internodes;
      let argmax = 0;
      for (let i = 1; i < ins.length; i++) if (ins[i]! > ins[argmax]!) argmax = i;
      // 峰位 0.55 × 60 − 0.5 = 32.5 ⇒ argmax ∈ {32, 33}
      expect(argmax).toBeGreaterThanOrEqual(32);
      expect(argmax).toBeLessThanOrEqual(33);
      for (let i = 1; i <= argmax; i++) {
        expect(ins[i]!, `秆 ${culm.index} 基段应严格增长（i=${i}）`).toBeGreaterThan(ins[i - 1]!);
      }
      for (let i = argmax + 1; i < ins.length; i++) {
        expect(ins[i]!, `秆 ${culm.index} 梢段应递减（i=${i}）`).toBeLessThan(ins[i - 1]!);
      }
      // 三段身份：基段均长 < 中段均长 > 梢段均长
      const segMean = (a: number, b: number): number => ins.slice(a, b).reduce((x, y) => x + y, 0) / (b - a);
      const baseMean = segMean(0, 6);
      const midMean = segMean(27, 40);
      const tipMean = segMean(54, 60);
      expect(baseMean).toBeLessThan(midMean);
      expect(tipMean).toBeLessThan(midMean);
    }
  });
});

describe('丛单元结构（5 秆 posHash 散布 + rank 配对 + 枝盘涌现 + 弯垂单调）', () => {
  it('秆位散布：5 秆互异 ⊂ clumpRadius 2.2 圆域（posHash 零 rng——散生松散大半径端）', () => {
    const r = buildTracked(SEED0, MOSO_SLOT0_PROFILE);
    expect(r.stats.culms.length).toBe(EXPECTED_CULM_COUNT);
    const seen = new Set<string>();
    for (const culm of r.stats.culms) {
      const d = Math.hypot(culm.baseX, culm.baseZ);
      expect(d, `秆 ${culm.index} 散布半径 ${d} 越 clumpRadius`).toBeLessThanOrEqual(MOSO_SLOT0_PROFILE.clumpRadius + 1e-9);
      expect(d).toBeGreaterThan(0);
      seen.add(`${culm.baseX.toFixed(4)},${culm.baseZ.toFixed(4)}`);
    }
    expect(seen.size).toBe(EXPECTED_CULM_COUNT);
  });

  it('秆高-胸径 rank 配对：高秆配粗径（正相关读向 [4][5] Inferred 的消费侧工程位）', () => {
    const r = buildTracked(SEED0, MOSO_SLOT0_PROFILE);
    const culms = r.stats.culms;
    for (let i = 0; i < culms.length; i++) {
      for (let j = i + 1; j < culms.length; j++) {
        const a = culms[i]!;
        const b = culms[j]!;
        if (a.height < b.height) expect(a.diameter, `秆高序与胸径序应正相关（${a.height} < ${b.height}）`).toBeLessThanOrEqual(b.diameter);
        else if (a.height > b.height) expect(a.diameter).toBeGreaterThanOrEqual(b.diameter);
      }
    }
  });

  it(`枝盘涌现：逐秆 32–38 盘 ⊂ Spec 终审锚带 21–43（枝下高比 × 节数结构性涌现——8 槽）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), MOSO_SHAPE_PROFILES[slot]!);
      for (const culm of r.stats.culms) {
        expect(culm.whorlCount, `slot-${slot} 秆 ${culm.index} 枝盘 ${culm.whorlCount} 越涌现带`).toBeGreaterThanOrEqual(WHORL_BAND[0]);
        expect(culm.whorlCount).toBeLessThanOrEqual(WHORL_BAND[1]);
        expect(culm.whorlCount).toBeGreaterThanOrEqual(WHORL_SPEC_ANCHOR[0]);
        expect(culm.whorlCount).toBeLessThanOrEqual(WHORL_SPEC_ANCHOR[1]);
      }
    }
  });

  it('弯垂曲线单调性：轴水平偏移自秆基沿弧长非降（静止弯垂两段姿态——通直段 + 梢段悬臂平方弯垂）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), MOSO_SHAPE_PROFILES[slot]!);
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

  it('per-culm 龄相：ageT ∈ (0,1) ⊂ 中龄锚 ± culmAgeMix/2 谱带（posHash 零 rng）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const profile = MOSO_SHAPE_PROFILES[slot]!;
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
  it('F2 常量：秆管域 [0, 0.97] ⊂ [0,1) ∥ 叶簇卡域 [2.0, 2.97] ⊂ [2,3) + 阈值 1.5', () => {
    expect(MOSO_CARD_V_DOMAINS.culm.vBase).toBe(0.0);
    expect(MOSO_CARD_V_DOMAINS.culm.vTip).toBe(0.97);
    expect(MOSO_CARD_V_DOMAINS.cluster.vBase).toBe(2.0);
    expect(MOSO_CARD_V_DOMAINS.cluster.vTip).toBe(2.97);
    expect(MOSO_UV_DOMAIN_THRESHOLD).toBe(1.5);
  });

  it('几何实测：秆组 v ⊂ [0, 0.97] / 卡组 v ⊂ [2.0, 2.97]——域间隙零几何（材质按阈值 1.5 分流单源）', () => {
    const r = buildTracked(SEED0, MOSO_SLOT0_PROFILE);
    const uv = r.geometry.getAttribute('uv');
    const groups = r.geometry.groups;
    expect(groups.length).toBe(2);
    // 容差 1e-6：uv 属性经 Float32Array 表示（0.97 → 0.9700000286 类舍入噪声——
    // miscanthusLod 先例同款 ±1e-6 容差位），域语义按双精度常量判定
    const vIn = (start: number, count: number, lo: number, hi: number): void => {
      for (let i = start; i < start + count; i++) {
        const v = uv.array[i * 2 + 1]! as number;
        expect(v, `顶点 ${i} v=${v} 应 ⊂ [${lo}, ${hi}]`).toBeGreaterThanOrEqual(lo - 1e-6);
        expect(v).toBeLessThanOrEqual(hi + 1e-6);
      }
    };
    vIn(groups[0]!.start, groups[0]!.count, MOSO_CARD_V_DOMAINS.culm.vBase, MOSO_CARD_V_DOMAINS.culm.vTip);
    vIn(groups[1]!.start, groups[1]!.count, MOSO_CARD_V_DOMAINS.cluster.vBase, MOSO_CARD_V_DOMAINS.cluster.vTip);
  });

  it('F3 卡组：u = 横向空间坐标 {0,1} + aLeafRand 同卡 6 顶点同值 ∈ [0,1)（卡色统计 jitter posHash）+ aBend 根→尖非降（hw = 节位高度权重）+ 绕向 +1', () => {
    const r = buildTracked(SEED0, MOSO_SLOT0_PROFILE);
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

  it('F3 秆组：aLeafRand = per-culm ageT 常值 ∈ (0,1)（3b 秆色 lerp 单源通道）+ aBend = 弧长² 悬臂 ∈ [0,1]', () => {
    const r = buildTracked(SEED0, MOSO_SLOT0_PROFILE);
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
  it('同 seed 两次构建：position/normal/uv/aLeafRand/aBend 逐位相等 + stats 全等（确定性纪律）', () => {
    const a = buildTracked(SEED0, MOSO_SLOT0_PROFILE);
    const b = buildMosoGeometry(mulberry32(SEED0), MOSO_SLOT0_PROFILE, 'high');
    built.push(b);
    for (const name of ['position', 'normal', 'uv', 'aLeafRand', 'aBend'] as const) {
      expect(a.geometry.getAttribute(name).array, `属性 ${name} 应逐位相等`).toEqual(b.geometry.getAttribute(name).array);
    }
    expect(a.stats).toEqual(b.stats);
  });

  it('profile 缺省 = slot-0 显式：逐位一致（单测直调便捷路径）', () => {
    const a = buildMosoGeometry(mulberry32(SEED0));
    built.push(a);
    const b = buildTracked(SEED0, MOSO_SLOT0_PROFILE);
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.stats).toEqual(b.stats);
  });

  it('minY 精确 0（丛单元贴地语义——地面秆基贴地）+ 恰 2 组 + 组账守恒', () => {
    const r = buildTracked(SEED0, MOSO_SLOT0_PROFILE);
    r.geometry.computeBoundingBox();
    expect(r.geometry.boundingBox!.min.y).toBe(0);
    expect(r.geometry.groups.length).toBe(2);
    const posCount = r.geometry.getAttribute('position').count;
    expect(r.geometry.groups[0]!.count + r.geometry.groups[1]!.count).toBe(posCount);
    expect(r.stats.culmTriangles).toBe(r.geometry.groups[0]!.count / 3);
    expect(r.stats.cardTriangles).toBe(r.geometry.groups[1]!.count / 3);
    expect(r.stats.totalTriangles).toBe(posCount / 3);
  });

  it(`8 槽包围盒实测带 ⊂ 声明带（h ⊂ [${BBOX_H_BAND}] / w ⊂ [${BBOX_W_BAND}]——入口 proceduralProfile 对账同数）`, () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(morphSeedOf(ASSET_ID, slot), MOSO_SHAPE_PROFILES[slot]!);
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      const h = b.max.y - b.min.y;
      const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
      expect(h, `slot-${slot} bbox 高 ${h} 越声明带`).toBeGreaterThanOrEqual(BBOX_H_BAND[0] - 0.005);
      expect(h).toBeLessThanOrEqual(BBOX_H_BAND[1] + 0.005);
      expect(w, `slot-${slot} bbox 宽 ${w} 越声明带`).toBeGreaterThanOrEqual(BBOX_W_BAND[0] - 0.005);
      expect(w).toBeLessThanOrEqual(BBOX_W_BAND[1] + 0.005);
    }
  });
});
