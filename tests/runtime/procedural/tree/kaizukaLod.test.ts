/**
 * tests/runtime/procedural/tree/kaizukaLod.test.ts —— 龙柏 LOD 三档不变量
 * 测试（T012.6 Step 3a，组织对称族先例 juniperusGeometry.test LOD 段 /
 * bungeanaLod.test；零 mock——真实几何生成）。数值锚 = 龙柏 2026-09-30 Step 3a
 * 探针实测（kaizukaGeometry / asset_tree_kaizuka 模块头预算锁定账目）。
 *
 * 覆盖（**零族级断言复制**——tri 带族预算行 / rng 三档恒等语义 / 帧域族规范 /
 * presets 的族级一致性归 coniferFamilyHarness，消费面在 coniferFamily.test.ts
 * kaizuka 用例；本文件锁龙柏自己的档位派生语义与预算实测带）：
 * - High 逐位不动：双缺省（profile + level）= 显式 high；
 * - rng 三档恒等 57666（Mid/Low 发射省略不省略消费——螺旋方位律确定性常数三档
 *   同值、浆果零 rng、簇位/候选决策照常）；
 * - 档间同源账目：mid/low 的簇位表 / 簇剔除 / 通道 / 卡候选 / 浆果候选池与 high
 *   逐位全等；mid 浆果账目与 high 全等（身份信号全量保留——双熟度并存，圆柏同
 *   判）、low 清零（远距亚像素省略记档）+ 皮面降段阶梯（Mid 2838 / Low 750）；
 * - Mid ⊂ High（%5 站点掩码——整簇保留交叉双卡，只在烘焙阶段生效）：Mid 存活卡
 *   XZ 位置块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）、卡数比 ∈ [0.22, 0.31]
 *   （slot-0/2/7 实测 0.26–0.30——存活簇位抽 4/5 × 每簇双卡俱全）；
 * - Mid/Low 确定性（同 seed 同档逐位复现）；
 * - 8 槽 × 3 档横扫（预算锁定）：总面落 conifer 已锁预算行（High ≤ 40000 实测
 *   27050–36398 / Mid 6000–10000 实测 6888–8536 / Low 1500–3000 实测 1830–2740
 *   ——**slot-0 Low 2344 vs 族参考带 [2418, 2734] 低 3.1% 为 Step 1 已记档超带
 *   项的实测确认**：预算行内合法，90m 剪影证据按 012.5 #11 口径归 Step 4）；
 *   恰 2 组；组账守恒；Low 壳卡 = ⌈簇/5⌉ + 绳卡帧 + aBend 沿用 + 浆果省略；
 *   同槽档间跨度差（Mid XZ ≤ 0.5 / Low XZ ≤ 1.0 / 总高 ≤ 1.0）；minY 全 0；
 *   法线健康。
 * 边界：构建产物统一 tracker dispose；8 槽 × 3 档横扫集中在单测试内复用 24 次构建。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildKaizukaGeometry } from '../../../../src/runtime/procedural/tree/kaizuka/kaizukaGeometry';
import type { KaizukaGeometryResult } from '../../../../src/runtime/procedural/tree/kaizuka/kaizukaGeometry';
import { KAIZUKA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/kaizuka/kaizukaShapeProfile';
import { createGeometryTracker, leafCardXZ, spanOf } from '../../../support/procedural-tree/geometryHarness';

const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
const SEED0 = morphSeedOf('asset_tree_kaizuka', 0);
/** slot-0 rng 消费快照（三档恒等锁——kaizukaGeometry.test 同值双锁：本文件锁档间
 *  恒等面） */
const RNG_CALLS_LOCK = 57666;
/** Mid/Low slot-0 皮面（径向/站点降段阶梯 + L4/L5 末级细管不发射——发射计划见
 *  kaizukaGeometry lodPlanFor） */
const BARK_TRIS_MID = 2838;
const BARK_TRIS_LOW = 750;
/** 档间 bbox 容差（家族口径：Mid XZ 0.5 / Low XZ 1.0 / 总高 1.0——Low 壳卡
 *  + LOW_SHELL_MARGIN 0.20 的结构性伸出） */
const SPAN_TOLERANCE_MID = 0.5;
const SPAN_TOLERANCE_LOW_XZ = 1.0;
const SPAN_TOLERANCE_Y = 1.0;

const { track, disposeAll } = createGeometryTracker<KaizukaGeometryResult>();

afterEach(() => {
  disposeAll();
});

/** 槽位构建（seed + 槽 profile + 档位——与资产路径 profileForSeed 同路由口径） */
function buildSlot(slot: number, level: ProceduralLevel = 'high'): KaizukaGeometryResult {
  return track(
    buildKaizukaGeometry(
      mulberry32(morphSeedOf('asset_tree_kaizuka', slot)),
      KAIZUKA_SHAPE_PROFILES[Math.min(slot, KAIZUKA_SHAPE_PROFILES.length - 1)]!,
      level,
    ),
  );
}

describe('LOD：High 逐位不动 + rng 三档恒等', () => {
  it('缺省调用（profile + level 双缺省）= 显式 high：position/aBend 数组与 stats 逐位全等', () => {
    const a = track(buildKaizukaGeometry(mulberry32(SEED0)));
    const b = buildSlot(0, 'high');
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
    expect(a.stats).toEqual(b.stats);
  }, 60000);

  it(`同 seed 三档 rng 消费均 ${RNG_CALLS_LOCK}（Mid/Low 发射省略不省略消费——螺旋方位律零 rng 三档同值、浆果零 rng、簇位/候选决策照常）`, () => {
    for (const level of LEVELS) {
      const stream = mulberry32(SEED0);
      let calls = 0;
      track(
        buildKaizukaGeometry(
          () => {
            calls++;
            return stream();
          },
          KAIZUKA_SHAPE_PROFILES[0]!,
          level,
        ),
      );
      expect(calls, `slot-0 ${level} 档 rng 消费应与 High 恒等`).toBe(RNG_CALLS_LOCK);
    }
  }, 60000);

  it('螺旋方位律三档同值（确定性常数不随档变化——identity 档间一致）：三档 twistStrength / tierSpiralOffsets 逐位全等', () => {
    const high = buildSlot(0);
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      const r = buildSlot(0, level);
      expect(r.stats.twistStrength, `${level} 拧转强度应与 High 同值`).toBe(high.stats.twistStrength);
      expect(r.stats.tierSpiralOffsets, `${level} 逐层拧转偏移应与 High 逐位全等`).toEqual(high.stats.tierSpiralOffsets);
    }
  }, 60000);
});

describe('LOD：档间同源账目（簇位表 / 通道 / 候选 / 浆果池不随档变化）', () => {
  it('mid/low 的 clusters / clustersCulled / channels / needleCandidates / 浆果候选池与 high 逐位全等；mid 浆果账目与 high 全等（身份信号全量保留）、low 清零（省略记档）+ 皮面降段阶梯', () => {
    const high = buildSlot(0);
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      const r = buildSlot(0, level);
      expect(r.stats.clusters, `${level} 簇位表应与 High 同源`).toEqual(high.stats.clusters);
      expect(r.stats.clustersCulled, `${level} 簇剔除账目应与 High 同源`).toBe(high.stats.clustersCulled);
      expect(r.stats.channels, `${level} 通道线段表应与 High 同源`).toEqual(high.stats.channels);
      expect(r.stats.needleCandidates, `${level} 卡候选数应与 High 同源`).toBe(high.stats.needleCandidates);
      expect(r.stats.berryCandidatePool, `${level} 浆果候选池应与 High 同源`).toBe(high.stats.berryCandidatePool);
      if (level === 'mid') {
        expect(r.stats.berriesMature, 'Mid 浆果应与 High 同源（全量保留——双熟度并存身份信号，圆柏同判）').toBe(high.stats.berriesMature);
        expect(r.stats.berriesYoung).toBe(high.stats.berriesYoung);
        expect(r.stats.berryTriangles).toBe(high.stats.berryTriangles);
        expect(r.stats.barkTriangles, 'Mid 皮面降段阶梯（L4/L5 末级细管不发射）').toBe(BARK_TRIS_MID);
      } else {
        expect(r.stats.berriesMature, 'Low 浆果应清零（远距亚像素 6–8mm——省略记档）').toBe(0);
        expect(r.stats.berriesYoung).toBe(0);
        expect(r.stats.berryTriangles).toBe(0);
        expect(r.stats.barkTriangles, 'Low 皮面极简管').toBe(BARK_TRIS_LOW);
      }
    }
  }, 60000);
});

describe('LOD：Mid ⊂ High（%5 站点掩码——整簇保留交叉双卡，只在烘焙阶段生效）', () => {
  it('Mid 存活卡 XZ 位置块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）、卡数比 ∈ [0.22, 0.31]（实测 0.26–0.30——存活簇位抽 4/5 × 每簇双卡俱全〔%5 掩码〕；slot-0/2/7）', () => {
    for (const slot of [0, 2, 7]) {
      const high = buildSlot(slot);
      const mid = buildSlot(slot, 'mid');
      expect(mid.stats.needleCards, `slot-${slot} Mid 应有存活卡`).toBeGreaterThan(0);
      const ratio = mid.stats.needleCards / high.stats.needleCards;
      expect(ratio, `slot-${slot} Mid/High 卡数比应 ∈ [0.22, 0.31]（实测 ${ratio.toFixed(4)}）`).toBeGreaterThan(0.22);
      expect(ratio).toBeLessThan(0.31);
      // 逐位子集（XZ 口径）：Mid 每张卡 6 顶点 XZ 块在 High 卡集中逐位存在；匹配对
      // Y 差恒为同一常量（= 档间 minY 贴地平移差；1e-4 容差 = Float32 在 6–10m
      // 量级的顶点量化噪声）
      const midCards = leafCardXZ(mid);
      expect(midCards.keys).toHaveLength(mid.stats.needleCards);
      const highCards = leafCardXZ(high);
      const highYByKey = new Map(highCards.keys.map((k, i) => [k, highCards.y0[i]!]));
      const missing = midCards.keys.filter((k) => !highYByKey.has(k));
      expect(missing, `slot-${slot} Mid 卡 XZ 应逐位 ⊂ High（失配 ${missing.length} 张）`).toHaveLength(0);
      const offset = midCards.y0[0]! - highYByKey.get(midCards.keys[0]!)!;
      for (let i = 0; i < midCards.keys.length; i++) {
        const dy = midCards.y0[i]! - highYByKey.get(midCards.keys[i]!)!;
        if (Math.abs(dy - offset) > 1e-4) {
          expect(dy, `slot-${slot} Mid/High 匹配卡 Y 差应恒为单一贴地平移常量 ${offset}`).toBe(offset);
        }
      }
    }
  }, 90000);
});

describe('LOD：Mid/Low 确定性（同 seed 同档逐位复现）', () => {
  it('mid/low 两次构建 position/aBend 逐位相等、stats 全等', () => {
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      const a = buildSlot(0, level);
      const b = buildSlot(0, level);
      expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
      expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
      expect(a.stats).toEqual(b.stats);
    }
  }, 60000);
});

describe('LOD：8 槽 × 3 档横扫（预算锁定 / 恰 2 组 / Low 壳卡账目 / 档间 bbox 一致 / 法线健康）', () => {
  it('总面落 conifer 已锁预算带（High ≤ 40K——实测 27050–36398 / Mid 6–10K——6888–8536 / Low 1.5–3K——1830–2740〔slot-0 Low 2344 = Step 1 超带项实测确认，预算行内合法〕）；恰 2 组；组账守恒；同槽档间跨度差（Mid XZ ≤0.5 / Low XZ ≤1.0 / 总高 ≤1.0）、minY 全 0；Low 壳卡 = ⌈簇/5⌉ + 绳卡帧 + aBend 沿用 + 浆果省略；法线有限', () => {
    for (let slot = 0; slot < 8; slot++) {
      const spans = {} as Record<ProceduralLevel, { xz: number; y: number; minY: number }>;
      const leafCardsByLevel = {} as Record<ProceduralLevel, number>;
      for (const level of LEVELS) {
        const r = buildSlot(slot, level);
        const total = r.stats.barkTriangles + r.stats.needleTriangles + r.stats.berryTriangles;
        // 恰 2 组（皮 0 / 叶卡 1，D15 免组膨胀——浆果卡入皮组）
        expect(r.geometry.groups, `slot-${slot} ${level} 应恰 2 组`).toHaveLength(2);
        expect(r.geometry.groups[0]!.materialIndex).toBe(0);
        expect(r.geometry.groups[1]!.materialIndex).toBe(1);
        // 组账守恒：组 0 = 皮拓扑 + 浆果（器官卡入皮组——材质接口约定）、组 1 = 卡 × 2
        expect(r.geometry.groups[0]!.count / 3, `slot-${slot} ${level} 组 0 三角 = 皮 + 浆果`).toBe(
          r.stats.barkTriangles + r.stats.berryTriangles,
        );
        expect(r.geometry.groups[1]!.count / 3, `slot-${slot} ${level} 组 1 三角 = 卡 × 2`).toBe(
          r.stats.needleCards * 2,
        );
        // 预算锁定（锁定账目与依据见 asset_tree_kaizuka.asset 模块头）
        if (level === 'high') {
          expect(total, `slot-${slot} High 总面应 ≤ 40000（已锁 conifer 行上限）`).toBeLessThanOrEqual(40000);
          expect(total, `slot-${slot} High 总面应 ≥ 26000（实测带下沿 27050 −3.8%）`).toBeGreaterThanOrEqual(26000);
        } else if (level === 'mid') {
          expect(total, `slot-${slot} Mid 总面应落 6000–10000`).toBeGreaterThanOrEqual(6000);
          expect(total).toBeLessThanOrEqual(10000);
          expect(r.stats.needleCards, `slot-${slot} Mid 卡数应 ≤ High（站点掩码子集）`).toBeLessThanOrEqual(leafCardsByLevel.high!);
        } else {
          expect(total, `slot-${slot} Low 总面应落 1500–3000`).toBeGreaterThanOrEqual(1500);
          expect(total).toBeLessThanOrEqual(3000);
          // Low 壳卡账目：隔簇抽取（stride 5）的单切向竖卡 + 浆果省略
          expect(r.stats.needleCards, `slot-${slot} Low 壳卡数应 = ⌈保留簇/5⌉`).toBe(Math.ceil(r.stats.clusters.length / 5));
          expect(r.stats.needleTriangles, `slot-${slot} Low 叶卡三角应 = 壳卡 × 2`).toBe(r.stats.needleCards * 2);
          expect(r.stats.berryTriangles, `slot-${slot} Low 浆果应省略`).toBe(0);
          // 壳卡走绳卡帧 v∈[0, 0.99]（整簇抽象 → 材质 Low 档 8 元素绳 SDF 同帧——
          // 「Low 单卡」冻结接口）+ aBend 沿用（沿枝弧长语义 Low 不失——非恒零）
          const lowUv = r.geometry.getAttribute('uv');
          const lowBend = r.geometry.getAttribute('aBend');
          const lowLeaf = r.geometry.groups[1]!;
          let badFrame = 0;
          let maxBend = 0;
          for (let i = lowLeaf.start; i < lowLeaf.start + lowLeaf.count; i++) {
            const v = lowUv.array[i * 2 + 1]!;
            if (v < 0 || v > 0.99 + 1e-6) badFrame++;
            maxBend = Math.max(maxBend, lowBend.array[i]!);
          }
          expect(badFrame, `slot-${slot} Low 壳卡 v 应 ⊂ [0, 0.99] 绳卡帧`).toBe(0);
          expect(maxBend, `slot-${slot} Low 壳卡 aBend 应非恒零（簇位弧长权重沿用）`).toBeGreaterThan(0.1);
        }
        leafCardsByLevel[level] = r.stats.needleCards;
        // 法线健康：属性存在且逐分量有限无 NaN（含浆果卡 flat 法线）
        const nrm = r.geometry.getAttribute('normal');
        expect(nrm, `slot-${slot} ${level} 法线属性应存在`).toBeTruthy();
        let bad = 0;
        for (let i = 0; i < nrm.array.length; i++) if (!Number.isFinite(nrm.array[i])) bad++;
        expect(bad, `slot-${slot} ${level} 法线应有限无 NaN`).toBe(0);
        // bbox：minY 贴地（贴地平移语义不随档变化）
        const s = spanOf(r);
        expect(Math.abs(s.minY), `slot-${slot} ${level} minY 应为 0`).toBeLessThanOrEqual(0.001);
        spans[level] = s;
      }
      // 档间 bbox 一致（Mid XZ ≤0.5m；Low XZ ≤1.0m〔竖向壳卡 + 0.20 余量的结构性
      // 伸出〕/ 总高 ≤1.0m）
      for (const level of ['mid', 'low'] as ProceduralLevel[]) {
        const xzTol = level === 'mid' ? SPAN_TOLERANCE_MID : SPAN_TOLERANCE_LOW_XZ;
        expect(Math.abs(spans[level].xz - spans.high.xz), `slot-${slot} ${level} XZ 跨与 High 差应 ≤ ${xzTol}m`).toBeLessThanOrEqual(xzTol);
        expect(Math.abs(spans[level].y - spans.high.y), `slot-${slot} ${level} 总高与 High 差应 ≤ 1.0m`).toBeLessThanOrEqual(SPAN_TOLERANCE_Y);
      }
    }
  }, 300000);
});
