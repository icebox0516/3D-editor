/**
 * tests/runtime/procedural/tree/lagerstroemiaLod.test.ts —— 紫薇 LOD 三档几何不变量
 * 测试（T013.7 Step 3a，对称 micromalusLod 组织——方法复制；快照数为紫薇自己的
 * Step 3a 探针回调收口实测锚；**双卡分源 × 三档 = 6 组合横扫 + Low 壳卡随卡归账
 * （default 恒绿叶壳 / blossom 逐簇混布壳）+ Low 壳卡 v 域随卡语言延续（冻结接口
 * ③ 镜像位——紫薇无 aPetalRadial，档间一致面 = uv 域与逐卡相位）= 紫薇独有口径**）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildLagerstroemiaGeometry 三档 × 双卡，与资产
 * 入口契约互补——本文件锁「档间不变量怎么成立」）：
 * - High 逐位不动：缺省调用（profile + level + preset 三缺省）= 显式 'high'+'default'
 *   逐位相等；slot-0 皮面 22402 / rng 消费 77138 快照延续（快照口径 = 槽内跨档跨卡
 *   恒等；跨槽/跨 seed 消费数随保留簇数变化——通透 roll 计数机制，家族同款）；
 * - rng 三档 × 双卡恒等：同 seed 六组合（3 档 × 2 卡）rng 消费次数全等 77138（「发射
 *   省略不省略消费」+「preset 只进消费后映射」双纪律——Low 不烘焙簇内卡但候选/
 *   角色决策照常；twist/混生叶序/序卡方位轴零 rng 不破恒等）；
 * - 档间同源账目：mid/low 的 stats.clusters / clustersCulled / channels /
 *   cardCandidates 与 high 逐位全等（Low 壳卡 = High 簇位表驱动的前提）；**双卡
 *   骨架同源**：同档 default/blossom 的 clusters / channels / cardCandidates 全等
 *   （双卡 rng 恒等的账目面）；
 * - Mid ⊂ High：Mid 存活卡是 High 存活卡的逐位子集（XZ 位置块精确匹配 + 匹配卡 Y 差
 *   恒为单一贴地平移常量；j % 2 < 1 掩码只作用于烘焙阶段——10 选 5）；Mid 逐簇烘焙
 *   卡量 ≤ High 同簇；卡数比 ≈ 0.5 统计口径复核；slot-0/6/7 × 双卡取证；
 * - Low 壳卡账目：卡数 = 保留簇 × 2、卡组三角 = 保留簇 × 4（8 槽 × 双卡全扫；
 *   **归账随卡语言**：default = 恒绿叶壳〔零花卡的满冠身份跨档延续——leafCards =
 *   簇 × 2、零花卡〕/ blossom = 逐簇混布壳〔簇内存活候选多数角色——花壳归 flowerCards
 *   / 叶壳归 leafCards，混布身份在 Low 延续〕）；**Low 壳卡 v 域随卡语言走**（冻结
 *   接口镜像位：花壳 v ∈ [0, 5.95] 花域 / 叶壳 v ∈ [6.0, 6.97] 叶域——档间颜色语义
 *   与 High 卡组同卡同域）+ 壳卡 u = 逐卡相位（簇心散列身份——aLeafRand 同值）；
 * - 预算锁定（D19.8，家族行沿用）：8 槽 × 3 档 × 双卡总面落锁定预算 High ≤ 40000
 *   （实测 26670–29674）/ Mid 6000–10000（实测 6990–8480）/ Low 1500–3000（实测
 *   1746–2022）；**8 槽 × 双卡 High w/h 全带 ⊂ 工程档 [0.85, 1.05]**（实测
 *   0.854–1.044；Mid/Low 弦近似/壳卡路径的水平跨收缩读向实测 0.831–1.047 越下沿
 *   ——涌现越带记档归主代理裁定，带以 High 档锁——模板惯例）；
 * - 恰 2 组（皮 0 / 卡 1，D15——圆锥序卡入卡组）；档间 bbox 一致：Mid XZ 跨差 ≤ 0.5m、
 *   Low XZ 跨差 ≤ 0.6m（壳卡半幅 = 簇半径 + 0.10 吞并常态伸出域——vs micromalus
 *   0.12 大卡档小一档）、Mid/Low 总高差 ≤ 1.0m、minY 三档全 0；
 * - Mid/Low 确定性：同 seed 同档同卡两次构建 position/aBend/aLeafRand 逐位复现、
 *   stats 全等（**无 aPetalRadial——冻结接口④：三档一致零新顶点属性**）；
 * - 法线健康：三档法线属性存在且逐分量有限无 NaN（花序卡/叶卡/壳卡 flat 法线同样
 *   覆盖）。
 * 边界：构建产物 afterEach 统一 dispose；8 槽 × 3 档 × 双卡横扫集中在单测试内复用
 *      48 次构建。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildLagerstroemiaGeometry } from '../../../../src/runtime/procedural/tree/lagerstroemia/lagerstroemiaGeometry';
import type { LagerstroemiaGeometryResult } from '../../../../src/runtime/procedural/tree/lagerstroemia/lagerstroemiaGeometry';
import { LAGERSTROEMIA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/lagerstroemia/lagerstroemiaShapeProfile';
import type { LagerstroemiaPresetId } from '../../../../src/runtime/procedural/tree/lagerstroemia/lagerstroemiaShapeProfile';
import { createGeometryTracker, leafCardXZ, spanOf } from '../../../support/procedural-tree/geometryHarness';

const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
const PRESETS: LagerstroemiaPresetId[] = ['default', 'blossom'];
const ASSET_ID = 'asset_tree_lagerstroemia';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** rng 消费快照（slot-0 三档 × 双卡恒等——任何条件跳过消费都违约；槽内快照，跨槽/
 *  跨 seed 随保留簇数变化（通透 roll 计数机制——家族同款）；卡角色映射零 rng */
const RNG_CALLS_LOCK = 77138;
/** High slot-0 皮面快照（皮拓扑恒等不动——lagerstroemiaStructure 同款锁；L4 5×5 /
 *  L5 4×3——micromalus 同拓扑；profile 反推口径 22402 逐位对账一致） */
const BARK_TRIS_LOCK = 22402;
/** Mid/Low slot-0 皮面（径向/站点降段阶梯 + L5〔Mid〕/ L2–L5〔Low〕不发射——发射
 *  计划见 lagerstroemiaGeometry lodPlanFor） */
const BARK_TRIS_MID = 4854;
const BARK_TRIS_LOW = 330;
/** 档间 bbox 容差：Mid XZ 0.5m（家族口径）；Low XZ 0.6m（壳卡吞并常态伸出域——
 *  半幅余量 0.10 vs micromalus 0.12 小一档）；Mid/Low 总高 1.0m（弦近似 + 卡组
 *  小幅的余量带） */
const SPAN_TOLERANCE_MID = 0.5;
const SPAN_TOLERANCE_LOW_XZ = 0.6;
const SPAN_TOLERANCE_Y = 1.0;

const { track, disposeAll } = createGeometryTracker<LagerstroemiaGeometryResult>();

/** 槽位构建（seed + 槽 profile + 档位 + 卡——与资产路径 profileForSeed 同路由口径） */
function buildSlot(slot: number, level: ProceduralLevel = 'high', preset: LagerstroemiaPresetId = 'default'): LagerstroemiaGeometryResult {
  return track(
    buildLagerstroemiaGeometry(
      mulberry32(morphSeedOf(ASSET_ID, slot)),
      LAGERSTROEMIA_SHAPE_PROFILES[Math.min(slot, LAGERSTROEMIA_SHAPE_PROFILES.length - 1)]!,
      level,
      preset,
    ),
  );
}

afterEach(() => {
  disposeAll();
});

describe('High 逐位不动（缺省档回归锁）', () => {
  it('缺省调用（profile + level + preset 三缺省）= 显式 high + default：position/aBend/aLeafRand 数组与 stats 逐位全等（无 aPetalRadial——冻结接口④三档零新顶点属性）', () => {
    const a = track(buildLagerstroemiaGeometry(mulberry32(SEED0)));
    const b = buildSlot(0, 'high', 'default');
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
    expect(a.geometry.getAttribute('aLeafRand').array).toEqual(b.geometry.getAttribute('aLeafRand').array);
    expect(a.stats).toEqual(b.stats);
  }, 120000); // 沿先例：套件并行负载下 30s 余量不足，超时上限 120s——断言语义零变化

  it(`slot-0 皮面 ${BARK_TRIS_LOCK} / rng 消费 ${RNG_CALLS_LOCK} 快照延续（High 快照口径）`, () => {
    const stream = mulberry32(SEED0);
    let calls = 0;
    const { stats } = track(
      buildLagerstroemiaGeometry(
        () => {
          calls++;
          return stream();
        },
        LAGERSTROEMIA_SHAPE_PROFILES[0]!,
        'high',
        'default',
      ),
    );
    expect(stats.barkTriangles).toBe(BARK_TRIS_LOCK);
    expect(calls).toBe(RNG_CALLS_LOCK);
  }, 120000);
});

describe('rng 消费三档 × 双卡恒等（发射省略不省略消费 + preset 只进消费后映射——双纪律锁）', () => {
  it(`同 seed 六组合（3 档 × 2 卡）rng 消费均 ${RNG_CALLS_LOCK}（Low 不烘焙簇内卡但候选/角色决策照常；twist/混生叶序/序卡方位轴零 rng）`, () => {
    for (const level of LEVELS) {
      for (const preset of PRESETS) {
        const stream = mulberry32(SEED0);
        let calls = 0;
        track(
          buildLagerstroemiaGeometry(
            () => {
              calls++;
              return stream();
            },
            LAGERSTROEMIA_SHAPE_PROFILES[0]!,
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
    // 双卡骨架账目（同档 default/blossom——骨架/干/簇位不读 preset）
    const highBlossom = buildSlot(0, 'high', 'blossom');
    expect(highBlossom.stats.clusters, '双卡簇位表应同源（同 rng 流）').toEqual(high.stats.clusters);
    expect(highBlossom.stats.channels, '双卡通道表应同源').toEqual(high.stats.channels);
    expect(highBlossom.stats.cardCandidates, '双卡候选数应同源').toBe(high.stats.cardCandidates);
  }, 60000);
});

describe('Mid ⊂ High（j % 2 < 1 掩码只在烘焙阶段生效——10 选 5）', () => {
  it('Mid 存活卡 XZ 位置块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）、逐簇烘焙卡量 ≤ High 同簇、卡数比 ≈ 0.5（slot-0/6/7 × 双卡）', () => {
    for (const slot of [0, 6, 7]) {
      for (const preset of PRESETS) {
        const high = buildSlot(slot, 'high', preset);
        const mid = buildSlot(slot, 'mid', preset);
        // 掩码统计口径：Mid 卡数 ≈ High 卡数 × 0.5（10 选 5——±10% 带内复核）
        expect(mid.stats.flowerCards + mid.stats.leafCards, `slot-${slot} ${preset} Mid 应有存活卡`).toBeGreaterThan(0);
        const ratio = (mid.stats.flowerCards + mid.stats.leafCards) / (high.stats.flowerCards + high.stats.leafCards);
        expect(ratio, `slot-${slot} ${preset} Mid/High 卡数比应 ∈ [0.40, 0.60]（实测 ${ratio.toFixed(4)}）`).toBeGreaterThan(0.4);
        expect(ratio).toBeLessThan(0.6);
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
  it('mid/low × 双卡两次构建 position/aBend/aLeafRand 逐位相等、stats 全等（无 aPetalRadial——冻结接口④）', () => {
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      for (const preset of PRESETS) {
        const a = buildSlot(0, level, preset);
        const b = buildSlot(0, level, preset);
        expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
        expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
        expect(a.geometry.getAttribute('aLeafRand').array).toEqual(b.geometry.getAttribute('aLeafRand').array);
        expect(a.stats).toEqual(b.stats);
      }
    }
  }, 120000);
});

describe('8 槽 × 3 档 × 双卡横扫（预算锁定 / 恰 2 组 / Low 壳卡归账 + v 域随卡语言延续 / 档间 bbox 一致 / w/h 工程档 / 法线健康）', () => {
  it('总面落锁定预算（High ≤ 40K〔目标带 26.5–30K〕/ Mid 6–10K / Low 1.5–3K，D19.8）；恰 2 组；组账守恒；Low 壳卡 = 簇 × 2 归账随卡（default 恒绿叶壳 / blossom 逐簇混布壳）+ 壳卡 v 域随卡语言走（花壳 [0,5.95] / 叶壳 [6,6.97]——冻结接口镜像位）+ 壳卡 u = 逐卡相位；同槽档间跨度差 ≤ 容差、minY 全 0；High w/h ⊂ [0.85, 1.05]；法线有限', () => {
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of PRESETS) {
        const spans = {} as Record<ProceduralLevel, { xz: number; y: number; minY: number }>;
        const cardsByLevel = {} as Record<ProceduralLevel, number>;
        for (const level of LEVELS) {
          const r = buildSlot(slot, level, preset);
          const total = r.stats.barkTriangles + r.stats.flowerTriangles + r.stats.leafTriangles;
          // 恰 2 组（皮 0 / 卡 1，D15 免组膨胀——圆锥序卡入卡组）
          expect(r.geometry.groups, `slot-${slot} ${level}/${preset} 应恰 2 组`).toHaveLength(2);
          expect(r.geometry.groups[0]!.materialIndex).toBe(0);
          expect(r.geometry.groups[1]!.materialIndex).toBe(1);
          // 组账守恒：组 0 = 纯皮拓扑（22402/4854/330）、组 1 = 卡 × 2（花序卡 + 叶卡同组）
          expect(r.geometry.groups[0]!.count / 3, `slot-${slot} ${level}/${preset} 组 0 三角 = 纯皮拓扑`).toBe(
            r.stats.barkTriangles,
          );
          expect(r.geometry.groups[1]!.count / 3, `slot-${slot} ${level}/${preset} 组 1 三角 = 卡 × 2`).toBe(
            (r.stats.flowerCards + r.stats.leafCards) * 2,
          );
          // 预算锁定（锁定账目与依据见 asset_tree_lagerstroemia.asset 模块头——家族行沿用）
          if (level === 'high') {
            expect(total, `slot-${slot} ${preset} High 总面应 ≤ 40000（上限预算；结构性上限 38602 + 实测带 26670–29674）`).toBeLessThanOrEqual(40000);
            expect(total, `slot-${slot} ${preset} High 总面应落目标带 26.5–30K（实测带 26670–29674——4.2m 档小体量端的预算内取档）`).toBeGreaterThanOrEqual(26500);
            expect(total).toBeLessThanOrEqual(30000);
          } else if (level === 'mid') {
            expect(total, `slot-${slot} ${preset} Mid 总面应落 6000–10000（实测 6990–8480）`).toBeGreaterThanOrEqual(6000);
            expect(total).toBeLessThanOrEqual(10000);
            expect(r.stats.flowerCards + r.stats.leafCards, `slot-${slot} ${preset} Mid 卡数应 ≤ High（掩码子集）`).toBeLessThanOrEqual(cardsByLevel.high!);
          } else {
            expect(total, `slot-${slot} ${preset} Low 总面应落 1500–3000（实测 1746–2022）`).toBeGreaterThanOrEqual(1500);
            expect(total).toBeLessThanOrEqual(3000);
            // Low 壳卡归账：每保留簇交叉双竖卡（2 卡 × 2 三角）——归账随卡语言
            // （default = 恒绿叶壳〔零花卡满冠身份跨档延续〕/ blossom = 逐簇混布壳
            // 〔簇内多数角色——花/叶壳混布，档间剪影/颜色语义按卡延续〕）
            const shellCards = r.stats.clusters.length * 2;
            expect(r.stats.flowerCards + r.stats.leafCards, `slot-${slot} ${preset} Low 壳卡数应 = 保留簇 × 2`).toBe(shellCards);
            expect(r.stats.clusterLeaves.reduce((s, n) => s + n, 0), `slot-${slot} ${preset} Low 逐簇账 = 簇 × 2（clusterLeaves 填充 2）`).toBe(shellCards);
            if (preset === 'default') {
              expect(r.stats.flowerCards, 'Low default 壳卡应恒归绿叶壳账（长季满冠身份跨档延续）').toBe(0);
              expect(r.stats.leafCards, 'Low default 壳卡应全归叶壳').toBe(shellCards);
            } else {
              // blossom 逐簇混布壳：花壳簇 + 叶壳簇 = 保留簇（混布身份在 Low 延续——
              // 归账守恒即可，花/叶壳比例随簇内多数角色逐簇确定性决定）
              expect(r.stats.flowerCards, 'Low blossom 应有花壳簇（花序卡 0.55 配比的簇内多数）').toBeGreaterThan(0);
              expect(r.stats.leafCards, 'Low blossom 应有叶壳簇（成叶卡 0.40 配比的簇内少数侧）').toBeGreaterThan(0);
            }
            // Low 壳卡 v 域随卡语言走（冻结接口镜像位——紫薇无 aPetalRadial，档间
            // 一致面 = uv 域与逐卡相位）：花壳 v ∈ [0, 5.95] 花域 / 叶壳 v ∈ [6.0, 6.97]
            // 叶域——与 High 卡组同卡同域；壳卡 u = 逐卡相位（簇心散列身份 = aLeafRand）
            const card = r.geometry.groups[1]!;
            const uv = r.geometry.getAttribute('uv');
            const rand = r.geometry.getAttribute('aLeafRand');
            let flowerVerts = 0;
            let leafVerts = 0;
            let domainBad = 0;
            let uBad = 0;
            for (let base = card.start; base < card.start + card.count; base += 6) {
              const isFlower = uv.array[base * 2 + 1]! < 6;
              if (isFlower) flowerVerts++;
              else leafVerts++;
              const u0 = uv.array[base * 2]!;
              for (let k = 1; k < 6; k++) {
                const v = uv.array[(base + k) * 2 + 1]!;
                if (uv.array[(base + k) * 2]! !== u0) uBad++;
                if (isFlower && (v < 0 || v > 5.95 + 1e-6)) domainBad++;
                if (!isFlower && (v < 6 - 1e-6 || v > 6.97 + 1e-6)) domainBad++;
              }
            }
            expect(flowerVerts, `slot-${slot} ${preset} Low 花壳卡数应 = stats.flowerCards`).toBe(r.stats.flowerCards);
            expect(leafVerts, `slot-${slot} ${preset} Low 叶壳卡数应 = stats.leafCards`).toBe(r.stats.leafCards);
            expect(domainBad, `slot-${slot} ${preset} Low 壳卡 v 域应随卡语言走（花壳 [0,5.95] / 叶壳 [6,6.97]）`).toBe(0);
            expect(uBad, `slot-${slot} ${preset} Low 壳卡 u 应 = 逐卡相位（6 顶点同值）`).toBe(0);
            let randBad = 0;
            for (let base = card.start; base < card.start + card.count; base += 6) {
              const u0 = uv.array[base * 2]!;
              if (Math.abs(u0 - rand.array[base]!) > 1e-9) randBad++;
              if (u0 < 0 || u0 >= 1) randBad++;
            }
            expect(randBad, `slot-${slot} ${preset} Low 壳卡相位应 = aLeafRand ∈ [0,1)`).toBe(0);
          }
          cardsByLevel[level] = r.stats.flowerCards + r.stats.leafCards;
          // 法线健康：属性存在且逐分量有限无 NaN（含花序卡/叶卡/壳卡 flat 法线）
          const nrm = r.geometry.getAttribute('normal');
          expect(nrm, `slot-${slot} ${level}/${preset} 法线属性应存在`).toBeTruthy();
          let bad = 0;
          for (let i = 0; i < nrm.array.length; i++) if (!Number.isFinite(nrm.array[i])) bad++;
          expect(bad, `slot-${slot} ${level}/${preset} 法线应有限无 NaN`).toBe(0);
          // bbox：minY 贴地（贴地平移语义不随档变化）+ High 档 w/h 工程档
          const s = spanOf(r);
          expect(Math.abs(s.minY), `slot-${slot} ${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
          if (level === 'high') {
            expect(s.xz / s.y, `slot-${slot} ${preset} High w/h 应 ⊂ [0.85, 1.05]（卵圆-圆头工程档——实测全带 0.854–1.044；Mid/Low 弦近似/壳卡收缩读向实测 0.831–1.047 越下沿为涌现越带记档归主代理裁定）`).toBeGreaterThanOrEqual(0.85);
            expect(s.xz / s.y).toBeLessThanOrEqual(1.05);
          }
          spans[level] = s;
        }
        // 档间 bbox 一致（Mid XZ ≤0.5m；Low XZ ≤0.6m（壳卡半幅余量 0.10 小一档）；总高 ≤1.0m）
        for (const level of ['mid', 'low'] as ProceduralLevel[]) {
          const xzTol = level === 'mid' ? SPAN_TOLERANCE_MID : SPAN_TOLERANCE_LOW_XZ;
          expect(Math.abs(spans[level].xz - spans.high.xz), `slot-${slot} ${preset} ${level} XZ 跨与 High 差应 ≤ ${xzTol}m`).toBeLessThanOrEqual(xzTol);
          expect(Math.abs(spans[level].y - spans.high.y), `slot-${slot} ${preset} ${level} 总高与 High 差应 ≤ 1.0m`).toBeLessThanOrEqual(SPAN_TOLERANCE_Y);
        }
      }
    }
  }, 600000);
});
