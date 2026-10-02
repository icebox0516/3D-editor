/**
 * tests/runtime/procedural/tree/persicaLod.test.ts —— 碧桃 LOD 三档几何不变量测试
 * （T013.3 Step 3a，对称 yedoensisLod/cerasiferaLod 组织——方法复制；快照数为碧桃
 * 自己的 Step 3a 实测锚；**双卡分源 × 三档 = 6 组合横扫〔双卡六组合 rng 恒等锁——
 * rng 恒等设计第三例〕+ Low 壳卡贴枝主轴延续 = 碧桃独有口径**）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildPersicaGeometry 三档 × 双卡，与资产入口
 * 契约互补——本文件锁「档间不变量怎么成立」；零依赖资产入口〔材质 3b 并行交付中〕）：
 * - High 逐位不动：缺省调用（profile + level + preset 三缺省）= 显式 'high'+'default'
 *   逐位相等；slot-0 皮面 20782 / rng 消费 76564 快照延续（快照口径 = 槽内跨档跨卡
 *   恒等；跨槽/跨 seed 消费数随保留簇数变化——通透 roll 计数机制，家族同款）；
 * - **rng 三档 × 双卡恒等（六组合锁）**：同 seed 六组合（3 档 × 2 卡）rng 消费次数
 *   全等 76564（「发射省略不省略消费」+「preset 只进消费后映射」双纪律——**卡角色
 *   映射零 rng + 贴枝朝向派生零 rng**，Low 不烘焙簇内卡但候选/角色决策照常）；
 * - 档间同源账目：mid/low 的 stats.clusters / clustersCulled / channels / cardCandidates
 *   与 high 逐位全等（Low 壳卡 = High 簇位表驱动的前提）；**双卡骨架同源**：同档
 *   default/foliage 的 clusters / channels / cardCandidates 全等（双卡 rng 恒等的账目面）；
 * - Mid ⊂ High：Mid 存活卡是 High 存活卡的逐位子集（XZ 位置块精确匹配 + 匹配卡 Y 差
 *   恒为单一贴地平移常量；j % 5 < 3 掩码只作用于烘焙阶段——10 选 6）；Mid 逐簇烘焙
 *   卡量 ≤ High 同簇；卡数比 ≈ 0.6 统计口径复核；slot-0/6/7 × 双卡取证；
 * - Low 壳卡账目：卡数 = 保留簇 × 2、卡组三角 = 保留簇 × 4（8 槽 × 双卡全扫；
 *   归账随卡：default = 淡红花壳〔flowerCards = 簇 × 2〕/ foliage = 叶壳〔leafCards
 *   = 簇 × 2〕——Low 壳卡 v 域与比例随卡语言延续；**壳卡宽轴主卡 = 簇切向水平投影
 *   ——贴枝朝向在 Low 主轴延续〔与 High 重瓣花卡宽轴同源，档间姿态连续〕**）；
 * - 预算锁定（D19.8，家族行沿用）：8 槽 × 3 档 × 双卡总面落锁定预算 High ≤ 40000
 *   （实测 25324–27798）/ Mid 6000–10000（实测 6596–8102）/ Low 1500–3000（实测
 *   1682–2078）——校准护栏一轮收冠（slot-2/3 cwr 收窄）后复测带；
 * - 恰 2 组（皮 0 / 卡 1，D15——重瓣花卡入卡组）；档间 bbox 一致：Mid XZ 跨差 ≤ 0.5m、
 *   Low XZ 跨差 ≤ 0.6m（小卡尺度优势：壳卡半幅 = 簇半径 + 0.10 吞并常态伸出域）、
 *   Mid/Low 总高差 ≤ 1.0m、minY 三档全 0；
 * - Mid/Low 确定性：同 seed 同档同卡两次构建 position/aBend 逐位复现、stats 全等；
 * - 法线健康：三档法线属性存在且逐分量有限无 NaN（重瓣花卡/叶卡/壳卡 flat 法线同样
 *   覆盖）。
 * 边界：构建产物 afterEach 统一 dispose；8 槽 × 3 档 × 双卡横扫集中在单测试内复用
 *      48 次构建。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildPersicaGeometry } from '../../../../src/runtime/procedural/tree/persica/persicaGeometry';
import type { PersicaGeometryResult } from '../../../../src/runtime/procedural/tree/persica/persicaGeometry';
import { PERSICA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/persica/persicaShapeProfile';
import type { PersicaPresetId } from '../../../../src/runtime/procedural/tree/persica/persicaShapeProfile';
import { createGeometryTracker, leafCardXZ, spanOf } from '../../../support/procedural-tree/geometryHarness';

const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
const PRESETS: PersicaPresetId[] = ['default', 'foliage'];
const ASSET_ID = 'asset_tree_persica';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** rng 消费快照（slot-0 三档 × 双卡恒等——任何条件跳过消费都违约；槽内快照，跨槽/
 *  跨 seed 随保留簇数变化（通透 roll 计数机制——家族同款）；实测跨槽带 76274–77264
 *  （校准护栏一轮收冠后全槽复测——slot-6/7 为带端）；卡角色映射零 rng + 贴枝朝向
 *  派生零 rng（簇切向投影 + 确定性回退散列） */
const RNG_CALLS_LOCK = 76564;
/** High slot-0 皮面快照（皮拓扑恒等不动——persicaStructure 同款锁；= 两先例同拓扑
 *  同数；profile 反推口径 20782 逐位对账一致） */
const BARK_TRIS_LOCK = 20782;
/** Mid/Low slot-0 皮面（径向/站点降段阶梯 + L5/L2–L5 不发射——发射计划见
 *  persicaGeometry lodPlanFor；两先例同款发射计划同数） */
const BARK_TRIS_MID = 3882;
const BARK_TRIS_LOW = 330;
/** 档间 bbox 容差：Mid XZ 0.5m（家族口径）；Low XZ 0.6m（小卡尺度——壳卡半幅吞并
 *  常态伸出域）；Mid/Low 总高 1.0m（弦近似 + 卡组小幅的余量带） */
const SPAN_TOLERANCE_MID = 0.5;
const SPAN_TOLERANCE_LOW_XZ = 0.6;
const SPAN_TOLERANCE_Y = 1.0;

const { track, disposeAll } = createGeometryTracker<PersicaGeometryResult>();

/** 槽位构建（seed + 槽 profile + 档位 + 卡——与资产路径 profileForSeed 同路由口径） */
function buildSlot(slot: number, level: ProceduralLevel = 'high', preset: PersicaPresetId = 'default'): PersicaGeometryResult {
  return track(
    buildPersicaGeometry(
      mulberry32(morphSeedOf(ASSET_ID, slot)),
      PERSICA_SHAPE_PROFILES[Math.min(slot, PERSICA_SHAPE_PROFILES.length - 1)]!,
      level,
      preset,
    ),
  );
}

afterEach(() => {
  disposeAll();
});

describe('High 逐位不动（缺省档回归锁）', () => {
  it('缺省调用（profile + level + preset 三缺省）= 显式 high + default：position/aBend 数组与 stats 逐位全等', () => {
    const a = track(buildPersicaGeometry(mulberry32(SEED0)));
    const b = buildSlot(0, 'high', 'default');
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
    expect(a.stats).toEqual(b.stats);
  }, 120000); // 沿先例：套件并行负载下 30s 余量不足，超时上限 120s——断言语义零变化

  it(`slot-0 皮面 ${BARK_TRIS_LOCK} / rng 消费 ${RNG_CALLS_LOCK} 快照延续（High 快照口径）`, () => {
    const stream = mulberry32(SEED0);
    let calls = 0;
    const { stats } = track(
      buildPersicaGeometry(
        () => {
          calls++;
          return stream();
        },
        PERSICA_SHAPE_PROFILES[0]!,
        'high',
        'default',
      ),
    );
    expect(stats.barkTriangles).toBe(BARK_TRIS_LOCK);
    expect(calls).toBe(RNG_CALLS_LOCK);
  }, 120000);
});

describe('rng 消费三档 × 双卡恒等（发射省略不省略消费 + preset 只进消费后映射——双纪律锁，六组合横扫）', () => {
  it(`同 seed 六组合（3 档 × 2 卡）rng 消费均 ${RNG_CALLS_LOCK}（Low 不烘焙簇内卡但候选/角色决策照常；卡角色映射零 rng + 贴枝朝向派生零 rng 档间卡间同源）`, () => {
    for (const level of LEVELS) {
      for (const preset of PRESETS) {
        const stream = mulberry32(SEED0);
        let calls = 0;
        track(
          buildPersicaGeometry(
            () => {
              calls++;
              return stream();
            },
            PERSICA_SHAPE_PROFILES[0]!,
            level,
            preset,
          ),
        );
        expect(calls, `slot-0 ${level}/${preset} rng 消费应与 High 恒等`).toBe(RNG_CALLS_LOCK);
      }
    }
  }, 120000);
});

describe('档间 × 卡间同源账目（簇位表 / 通道 / 候选不随档与卡变化）', () => {
  it('mid/low 的 clusters / clustersCulled / channels / cardCandidates 与 high 逐位全等；同档双卡骨架账目全等（双卡 rng 恒等的账目面）', () => {
    const high = buildSlot(0);
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      const r = buildSlot(0, level);
      expect(r.stats.clusters, `${level} 簇位表应与 High 同源`).toEqual(high.stats.clusters);
      expect(r.stats.clustersCulled, `${level} 簇剔除账目应与 High 同源`).toBe(high.stats.clustersCulled);
      expect(r.stats.channels, `${level} 通道线段表应与 High 同源`).toEqual(high.stats.channels);
      expect(r.stats.cardCandidates, `${level} 卡候选数应与 High 同源`).toBe(high.stats.cardCandidates);
      if (level === 'mid') {
        expect(r.stats.barkTriangles, 'Mid 皮面降段阶梯').toBe(BARK_TRIS_MID);
      } else {
        expect(r.stats.barkTriangles, 'Low 皮面极简管').toBe(BARK_TRIS_LOW);
      }
    }
    // 双卡骨架账目（同档 default/foliage——骨架/干/簇位不读 preset）
    const highFoliage = buildSlot(0, 'high', 'foliage');
    expect(highFoliage.stats.clusters, '双卡簇位表应同源（同 rng 流）').toEqual(high.stats.clusters);
    expect(highFoliage.stats.channels, '双卡通道表应同源').toEqual(high.stats.channels);
    expect(highFoliage.stats.cardCandidates, '双卡候选数应同源').toBe(high.stats.cardCandidates);
  }, 60000);
});

describe('Mid ⊂ High（j % 5 < 3 掩码只在烘焙阶段生效——10 选 6）', () => {
  it('Mid 存活卡 XZ 位置块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）、逐簇烘焙卡量 ≤ High 同簇、卡数比 ≈ 0.6（slot-0/6/7 × 双卡）', () => {
    for (const slot of [0, 6, 7]) {
      for (const preset of PRESETS) {
        const high = buildSlot(slot, 'high', preset);
        const mid = buildSlot(slot, 'mid', preset);
        // 掩码统计口径：Mid 卡数 ≈ High 卡数 × 0.6（10 选 6——±15% 带内复核）
        expect(mid.stats.flowerCards + mid.stats.leafCards, `slot-${slot} ${preset} Mid 应有存活卡`).toBeGreaterThan(0);
        const ratio = (mid.stats.flowerCards + mid.stats.leafCards) / (high.stats.flowerCards + high.stats.leafCards);
        expect(ratio, `slot-${slot} ${preset} Mid/High 卡数比应 ∈ [0.45, 0.75]（实测 ${ratio.toFixed(4)}）`).toBeGreaterThan(0.45);
        expect(ratio).toBeLessThan(0.75);
        // 逐位子集（XZ 口径）：Mid 每张卡 6 顶点 XZ 块在 High 卡集中逐位存在；匹配对
        // Y 差恒为同一常量（= 档间 minY 贴地平移差——掩码过滤不改卡几何，只平移整树）
        const midCards = leafCardXZ(mid);
        expect(midCards.keys).toHaveLength(mid.stats.flowerCards + mid.stats.leafCards);
        const highCards = leafCardXZ(high);
        const highYByKey = new Map(highCards.keys.map((k, i) => [k, highCards.y0[i]!]));
        const missing = midCards.keys.filter((k) => !highYByKey.has(k));
        expect(missing, `slot-${slot} ${preset} Mid 卡 XZ 应逐位 ⊂ High（失配 ${missing.length} 张）`).toHaveLength(0);
        const offset = midCards.y0[0]! - highYByKey.get(midCards.keys[0]!)!;
        for (let i = 0; i < midCards.keys.length; i++) {
          const dy = midCards.y0[i]! - highYByKey.get(midCards.keys[i]!)!;
          if (Math.abs(dy - offset) > 1e-6) {
            expect(dy, `slot-${slot} ${preset} Mid/High 匹配卡 Y 差应恒为单一贴地平移常量 ${offset}`).toBe(offset);
          }
        }
        // 逐簇账目对齐：Mid 掩码子集 → 每簇烘焙卡量 ≤ High 同簇
        expect(mid.stats.clusterLeaves).toHaveLength(high.stats.clusterLeaves.length);
        for (let i = 0; i < high.stats.clusterLeaves.length; i++) {
          expect(mid.stats.clusterLeaves[i]!).toBeLessThanOrEqual(high.stats.clusterLeaves[i]!);
        }
      }
    }
  }, 120000);
});

describe('Mid/Low 确定性（同 seed 同档同卡逐位复现）', () => {
  it('mid/low × 双卡两次构建 position/aBend 逐位相等、stats 全等', () => {
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      for (const preset of PRESETS) {
        const a = buildSlot(0, level, preset);
        const b = buildSlot(0, level, preset);
        expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
        expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
        expect(a.stats).toEqual(b.stats);
      }
    }
  }, 120000);
});

describe('8 槽 × 3 档 × 双卡横扫（预算锁定 / 恰 2 组 / Low 壳卡归账 / 档间 bbox 一致 / 法线健康）', () => {
  it('总面落锁定预算（High ≤ 40K / Mid 6–10K / Low 1.5–3K，D19.8——实测 25324–27798 / 6596–8102 / 1682–2078，校准护栏一轮收冠后复测带）；恰 2 组；组账守恒（组 0 = 纯皮拓扑、组 1 = 卡 × 2）；同槽档间跨度差（Mid XZ ≤0.5 / Low XZ ≤0.6 / 总高 ≤1.0）、minY 全 0；Low 壳卡 = 簇 × 2 归账随卡；法线有限', () => {
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of PRESETS) {
        const spans = {} as Record<ProceduralLevel, { xz: number; y: number; minY: number }>;
        const cardsByLevel = {} as Record<ProceduralLevel, number>;
        for (const level of LEVELS) {
          const r = buildSlot(slot, level, preset);
          const total = r.stats.barkTriangles + r.stats.flowerTriangles + r.stats.leafTriangles;
          // 恰 2 组（皮 0 / 卡 1，D15 免组膨胀——重瓣花卡入卡组）
          expect(r.geometry.groups, `slot-${slot} ${level}/${preset} 应恰 2 组`).toHaveLength(2);
          expect(r.geometry.groups[0]!.materialIndex).toBe(0);
          expect(r.geometry.groups[1]!.materialIndex).toBe(1);
          // 组账守恒：组 0 = 纯皮拓扑（20782/3882/330）、组 1 = 卡 × 2（重瓣花卡 + 叶卡同组）
          expect(r.geometry.groups[0]!.count / 3, `slot-${slot} ${level}/${preset} 组 0 三角 = 纯皮拓扑`).toBe(
            r.stats.barkTriangles,
          );
          expect(r.geometry.groups[1]!.count / 3, `slot-${slot} ${level}/${preset} 组 1 三角 = 卡 × 2`).toBe(
            (r.stats.flowerCards + r.stats.leafCards) * 2,
          );
          // 预算锁定（锁定账目与依据见 asset_tree_persica.asset 模块头——家族行沿用）
          if (level === 'high') {
            expect(total, `slot-${slot} ${preset} High 总面应 ≤ 40000（上限预算；结构性上限 36982 + 实测带 25324–27798）`).toBeLessThanOrEqual(40000);
          } else if (level === 'mid') {
            expect(total, `slot-${slot} ${preset} Mid 总面应落 6000–10000（实测 6596–8102）`).toBeGreaterThanOrEqual(6000);
            expect(total).toBeLessThanOrEqual(10000);
            expect(r.stats.flowerCards + r.stats.leafCards, `slot-${slot} ${preset} Mid 卡数应 ≤ High（掩码子集）`).toBeLessThanOrEqual(cardsByLevel.high!);
          } else {
            expect(total, `slot-${slot} ${preset} Low 总面应落 1500–3000（实测 1682–2078）`).toBeGreaterThanOrEqual(1500);
            expect(total).toBeLessThanOrEqual(3000);
            // Low 壳卡归账：每保留簇交叉双竖卡（2 卡 × 2 三角）——归账随 preset（default
            // = 淡红花壳 / foliage = 叶壳——Low 壳卡 v 域与比例随卡语言延续；壳卡宽轴
            // 主卡 = 簇切向水平投影，贴枝朝向在 Low 主轴延续）
            const shellCards = r.stats.clusters.length * 2;
            expect(r.stats.flowerCards + r.stats.leafCards, `slot-${slot} ${preset} Low 壳卡数应 = 保留簇 × 2`).toBe(shellCards);
            if (preset === 'default') {
              expect(r.stats.flowerCards, 'Low default 壳卡应归淡红花壳账（满树淡红远观）').toBe(shellCards);
              expect(r.stats.leafCards).toBe(0);
            } else {
              expect(r.stats.leafCards, 'Low foliage 壳卡应归叶壳账（绿冠远观）').toBe(shellCards);
              expect(r.stats.flowerCards).toBe(0);
            }
          }
          cardsByLevel[level] = r.stats.flowerCards + r.stats.leafCards;
          // 法线健康：属性存在且逐分量有限无 NaN（含重瓣花卡/叶卡/壳卡 flat 法线）
          const nrm = r.geometry.getAttribute('normal');
          expect(nrm, `slot-${slot} ${level}/${preset} 法线属性应存在`).toBeTruthy();
          let bad = 0;
          for (let i = 0; i < nrm.array.length; i++) if (!Number.isFinite(nrm.array[i])) bad++;
          expect(bad, `slot-${slot} ${level}/${preset} 法线应有限无 NaN`).toBe(0);
          // bbox：minY 贴地（贴地平移语义不随档变化）
          const s = spanOf(r);
          expect(Math.abs(s.minY), `slot-${slot} ${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
          spans[level] = s;
        }
        // 档间 bbox 一致（Mid XZ ≤0.5m；Low XZ ≤0.6m（小卡尺度——壳卡半幅吞并常态
        // 伸出域）；总高 ≤1.0m（余量带））
        for (const level of ['mid', 'low'] as ProceduralLevel[]) {
          const xzTol = level === 'mid' ? SPAN_TOLERANCE_MID : SPAN_TOLERANCE_LOW_XZ;
          expect(Math.abs(spans[level].xz - spans.high.xz), `slot-${slot} ${preset} ${level} XZ 跨与 High 差应 ≤ ${xzTol}m`).toBeLessThanOrEqual(xzTol);
          expect(Math.abs(spans[level].y - spans.high.y), `slot-${slot} ${preset} ${level} 总高与 High 差应 ≤ 1.0m`).toBeLessThanOrEqual(SPAN_TOLERANCE_Y);
        }
      }
    }
  }, 600000);
});
