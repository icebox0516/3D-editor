/**
 * tests/runtime/procedural/tree/rosaLod.test.ts —— 月季 LOD 三档几何不变量
 * 测试（T014.6 Step 2 + 3a〔中断恢复重验后补写〕，对称 euonymus/pittosporum/
 * viburnum/nandina/hibiscus Lod 组织——方法复制；快照数为月季自己的实测锚
 * 〔2026-10-07，一轮探针回调后；中断恢复重验复测同值〕，规范种子 morphSeedOf；
 * 48 组合全表锁；**Mid 卡掩码 j%2<1 = 7 选 4（K7 奇数的族掩码语义取整档——花位
 * 末 n 位 ⊇ j = K−1 = 6 ⊂ 偶数集恒入选 = 集生簇每簇 ≥1 朵 Mid 存活的花身份 Mid
 * 延续〔n ∈ {2,3,4} 跨奇偶序 ⇒ Mid 花卡为 High 的偶序子集而非全量——实测 slot-0
 * 103/189、8 槽 66–107〕）+ Low 隔簇叶壳（stride 2）+ default 花面壳卡（每个
 * 入选 L4 顶位簇 1 朵——花身份 Low 保留判例第二例：观花资产远读花色冠混相无
 * 叶色承载位 ⇒ 花域壳卡为唯一承载位 ⇒ **Low 双卡几何互异**〔hibiscus 判例
 * 承接——观花资产 Low 双卡几何互异判例第二例〕）= 本资产口径**）。
 *
 * **预算对账（密丛带——High/Low 全落带 + Mid 越下界记档）**：High 4984–5976 ≤
 * 20000 / Mid 2066–2632（≤ 5000 带内；**部分槽〔0/2/4/6〕低于族带 Mid 下界
 * 2500 = 越下界记档**——朵级小卡〔0.04–0.05〕+ 复叶小卡〔0.04–0.07〕构型的
 * 结构性低位，**预算带第六数据点归族门记档**〔nandina Mid 598 越下界先例同型
 * ——主代理记档口径：不作族带下限硬断言〕）/ Low default 970–1078 ∥ foliage
 * 938–1006 ⊆ [800, 1600] 全落带（48 组合全表锁 + 带断言）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildRosaGeometry 三档 × 双卡，与资产
 * 入口契约〔收尾 Step 交付〕互补——本文件锁「档间不变量怎么成立」）：
 * - High 逐位不动：缺省调用（profile + level + preset 三缺省）= 显式 'high' +
 *   'default' 逐位相等；slot-0 皮面 2650 / 总面 5680 快照延续（**rng 消费 24198
 *   六组合锁在 rosaStructure 分件**——本件不重复计数循环，档间恒等的账目面
 *   在此锁）；
 * - 档间同源账目（发射省略不省略消费）：mid/low 的 stems / levelBranches /
 *   levelMeanStartRadius / l1AttachYs / clusters / clustersCulled / channels /
 *   cardCandidates / q 分桶 / 通透账与 high 逐位全等（骨架/簇位/卡候选决策档间
 *   同源——站点全分辨率计算后按发射计划抽稀，决策序不变）；**皮拓扑派生账
 *   2650→730→410**（Mid = 基盖 30 + 基干 180 + L1 200 + L2 320〔L3/L4 不发射 +
 *   隔 1 抽 1〕；Low = 30 + 180 + 200〔基干 + L1 极简管〕——几何模块头发射计划
 *   逐项对账）；双卡骨架同源（同档 default/foliage 的 clusters/channels/
 *   cardCandidates/stems 全等——皮组逐位相等锁在 Structure 分件）；
 * - **Mid ⊂ High（7 选 4 掩码）**：双卡分别断言 Mid 存活卡 XZ 块逐位 ∈ High
 *   （Y 差 = 单一贴地平移常量）+ Mid 卡数/High 卡数 ⊂ [0.55, 0.60]（4/7 掩码
 *   带——簇内奇数存活下的逐簇取整）+ **default Mid 花卡 > 0 且 ≤ High 花卡**
 *   （花位末 n 位 ⊇ j=6 ⊂ 掩码偶数集——集生簇每簇 ≥1 朵 Mid 存活的花身份
 *   Mid 延续；n 跨奇偶序 ⇒ 偶序子集非全量）+ 对账不变量 Mid 档内守恒；
 * - Low 壳卡账目：leafCards = 入选簇 × 2（隔 stride 2 簇 × 交叉双竖卡）+
 *   **default flowerCards = 入选 L4 顶位簇数**（花面壳卡人口 ≈ High 花卡簇基
 *   1/2——花身份 Low 保留判例第二例）+ 组 1 三角 = (复叶 + 花) × 2 + 逐簇账
 *   （入选簇 2 / 入选 L4 顶位簇 default 3）+ 皮 410 + **Low 双卡几何互异**
 *   （花域壳卡人口差——断言两卡 position 数组互异 + foliage 恒零花卡 + 双卡
 *   叶壳人口同值〔互异全来自花面壳卡〕）+ 壳卡 uv 双域契约（叶壳 = 叶域 +
 *   u 横向空间坐标 / 花壳 = 花域 + u 逐卡相位）+ aLeafRand 同卡同值 + aBend
 *   根→尖非降；
 * - 面数全表锁（8 槽 × 3 档 × 双卡 48 组合）+ 预算对账（High ≤ 20000 / Mid
 *   ≤ 5000 上限〔下限越带记档不硬断〕/ Low ⊆ [800, 1600]——**预算带第六数据
 *   点**：朵级小卡 + 复叶卡构型，Mid 实测 2066–2632 部分槽越下界 2500 归族门
 *   重估记档）；
 * - 恰 2 组（皮 0 / 卡 1，D15）+ 组账守恒；minY 三档全 0；档间 bbox 轮廓连续
 *   （Mid |Δ| ≤ 0.05 / Low |Δh| ≤ 0.05、|Δw| ≤ 0.25——隔簇壳化容差：**Low 恒
 *   不涨出**〔竖向居中锚定壳卡〕）；High w/h ⊂ [0.83, 1.28]（涌现记档带
 *   ——Structure 分件同款）；法线三档有限无 NaN。
 * 边界：构建产物 afterEach 统一 dispose；48 次构建集中在横扫单测内复用。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildRosaGeometry } from '../../../../src/runtime/procedural/tree/rosa/rosaGeometry';
import type { RosaGeometryResult } from '../../../../src/runtime/procedural/tree/rosa/rosaGeometry';
import { ROSA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/rosa/rosaShapeProfile';
import type { RosaCardPresetId } from '../../../../src/runtime/procedural/tree/rosa/rosaShapeProfile';
import { createGeometryTracker, leafCardXZ, spanOf } from '../../../support/procedural-tree/geometryHarness';

const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
const ASSET_ID = 'asset_shrub_rosa';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** High slot-0 皮面 / 总面快照（皮拓扑恒等不动——rosaStructure 同款锁；rng
 *  消费 24198 六组合恒等锁在该分件，本件不重复计数循环） */
const BARK_TRIS_LOCK = 2650;
const TOTAL_HIGH_DEFAULT = 5680;
/** Mid/Low slot-0 皮面（发射计划派生账：Mid = 基盖 30 + 基干 180 + L1 200 +
 *  L2 320〔L3/L4 不发射〕；Low = 30 + 180 + 200〔基干 + L1〕——lodPlanFor 模块头
 *  对账） */
const BARK_TRIS_MID = 730;
const BARK_TRIS_LOW = 410;
/** 档间 bbox 容差（隔簇壳化容差：Mid 4/7 掩码可失极值卡 / Low 隔簇壳 + 花面壳
 *  ——实测 Mid |Δh| ≤ 0.011、|Δw| ≤ 0.021 / Low |Δh| ≤ 0.015、|Δw| ≤ 0.185
 *  〔收缩向〕；Low 恒不涨出另设显式单向断言） */
const SPAN_TOL_MID = 0.05;
const SPAN_TOL_LOW_H = 0.05;
const SPAN_TOL_LOW_W = 0.25;
/** High w/h 涌现记档带（探针实测 8 槽 × 双卡 0.835–1.274——Structure 分件同款；
 *  slot-2 1.274 微越族工程带上界 1.22 槽级记档归族门） */
const WH_MIN = 0.83;
const WH_MAX = 1.28;

/** 8 槽 × 双卡总面锁定表（Step 3a 探针实测全表 2026-10-07〔中断恢复重验复测
 *  同值〕；**High/Mid 双卡同值**——花卡 1:1 置换守恒 ⇒ 总面与 preset 无关的
 *  结构性保证；**Low 双卡互异**——default 花面壳卡人口（花身份 Low 保留判例
 *  第二例）⇒ Low total_default > total_foliage 的 presetSplitsGeometry Low 侧
 *  语义；确定性下同 seed 同面数，快照逐位锁） */
const TOTAL_LOCK: Record<`${number}/${'default' | 'foliage'}`, [number, number, number]> = {
  '0/default': [5680, 2462, 1042],
  '0/foliage': [5680, 2462, 970],
  '1/default': [5824, 2552, 1056],
  '1/foliage': [5824, 2552, 982],
  '2/default': [5430, 2304, 1046],
  '2/foliage': [5430, 2304, 970],
  '3/default': [5904, 2600, 1070],
  '3/foliage': [5904, 2600, 990],
  '4/default': [5466, 2356, 1000],
  '4/foliage': [5466, 2356, 946],
  '5/default': [5774, 2510, 1076],
  '5/foliage': [5774, 2510, 1006],
  '6/default': [4984, 2066, 992],
  '6/foliage': [4984, 2066, 938],
  '7/default': [5976, 2632, 1078],
  '7/foliage': [5976, 2632, 1002],
};

const { track, disposeAll } = createGeometryTracker<RosaGeometryResult>();

/** 槽位构建（seed + 槽 profile + 档位 + 卡源——与资产路径 profileForSeed 同路由口径） */
function buildSlot(
  slot: number,
  level: ProceduralLevel = 'high',
  preset: RosaCardPresetId = 'default',
): RosaGeometryResult {
  return track(
    buildRosaGeometry(
      mulberry32(morphSeedOf(ASSET_ID, slot)),
      ROSA_SHAPE_PROFILES[Math.min(slot, ROSA_SHAPE_PROFILES.length - 1)]!,
      level,
      preset,
    ),
  );
}

afterEach(() => {
  disposeAll();
});

describe('High 逐位不动（缺省档回归锁）', () => {
  it('缺省调用（profile + level + preset 三缺省）= 显式 high + default：position/aBend/aLeafRand 数组与 stats 逐位全等（无新顶点属性——冻结接口三档零新顶点属性）', () => {
    const a = track(buildRosaGeometry(mulberry32(SEED0)));
    const b = buildSlot(0, 'high', 'default');
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
    expect(a.geometry.getAttribute('aLeafRand').array).toEqual(b.geometry.getAttribute('aLeafRand').array);
    expect(a.stats).toEqual(b.stats);
  }, 60000);

  it(`slot-0 皮面 ${BARK_TRIS_LOCK} / 总面 ${TOTAL_HIGH_DEFAULT} 快照延续（High 快照口径；rng 消费 24198 六组合恒等锁在 rosaStructure 分件——档间恒等的 rng 面不在此重复）；High/Mid 双卡总面同值（花卡 1:1 置换守恒）`, () => {
    const d = buildSlot(0);
    const f = buildSlot(0, 'high', 'foliage');
    expect(d.stats.barkTriangles).toBe(BARK_TRIS_LOCK);
    expect(d.stats.barkTriangles + d.stats.leafTriangles + d.stats.flowerTriangles).toBe(TOTAL_HIGH_DEFAULT);
    expect(f.stats.barkTriangles + f.stats.leafTriangles, 'foliage 总面应与 default 同值（置换守恒）').toBe(TOTAL_HIGH_DEFAULT);
  }, 60000);
});

describe('档间 × 卡源间同源账目（发射省略不省略消费——骨架/簇位/卡候选决策档间同源）', () => {
  it('mid/low 的 stems / levelBranches / levelMeanStartRadius / l1AttachYs / clusters / clustersCulled / channels / cardCandidates / q 分桶 / 通透账与 high 逐位全等；皮拓扑派生账 2650→730→410（Mid = 基盖 30+基干 180+L1 200+L2 320〔L3/L4 不发射 + 隔 1 抽 1〕/ Low = 30+180+200〔基干 + L1 极简管〕——模块头发射计划对账）', () => {
    const high = buildSlot(0);
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      const r = buildSlot(0, level);
      expect(r.stats.stems, `${level} 干记录应与 High 同源（发射省略不改骨架决策）`).toEqual(high.stats.stems);
      expect(r.stats.levelBranches, `${level} 枝级展开应与 High 同源`).toEqual(high.stats.levelBranches);
      expect(r.stats.levelMeanStartRadius, `${level} 逐级起径应与 High 同源`).toEqual(high.stats.levelMeanStartRadius);
      expect(r.stats.l1AttachYs, `${level} 首分枝挂点应与 High 同源`).toEqual(high.stats.l1AttachYs);
      expect(r.stats.clusters, `${level} 簇位表应与 High 同源（Low 壳卡 = High 簇位表驱动的前提）`).toEqual(high.stats.clusters);
      expect(r.stats.clustersCulled, `${level} 簇剔除账目应与 High 同源`).toBe(high.stats.clustersCulled);
      expect(r.stats.channels, `${level} 通道线段表应与 High 同源`).toEqual(high.stats.channels);
      expect(r.stats.cardCandidates, `${level} 卡候选数应与 High 同源`).toBe(high.stats.cardCandidates);
      expect(r.stats.qCandidates, `${level} q 候选分桶应与 High 同源`).toEqual(high.stats.qCandidates);
      expect(r.stats.qSurvived, `${level} q 存活分桶应与 High 同源`).toEqual(high.stats.qSurvived);
      expect(r.stats.channelRejects, `${level} 通透账应与 High 同源`).toBe(high.stats.channelRejects);
      expect(r.stats.gradientRejects).toBe(high.stats.gradientRejects);
      expect(r.stats.barkTriangles, `${level} 皮面应 = 发射计划派生值`).toBe(level === 'mid' ? BARK_TRIS_MID : BARK_TRIS_LOW);
    }
  }, 60000);

  it('双卡骨架同源（同档 default/foliage 的 stems/clusters/channels/cardCandidates/通透账全等——rng 恒等的账目面；皮组逐位相等锁在 rosaStructure 分件）+ **Low 双卡几何互异**（花面壳卡人口差——花身份 Low 保留判例第二例：default/foliage 叶冠同绿，花色冠混相无叶色承载位 ⇒ 花域壳卡为唯一承载位；壳卡零 rng ⇒ Low 双卡 rng 消费仍逐位恒等〔24198 锁在 Structure 分件〕）', () => {
    const high = buildSlot(0);
    const highFoliage = buildSlot(0, 'high', 'foliage');
    expect(highFoliage.stats.stems, '双卡干记录应同源（同 rng 流）').toEqual(high.stats.stems);
    expect(highFoliage.stats.clusters, '双卡簇位表应同源（簇位表不读 preset）').toEqual(high.stats.clusters);
    expect(highFoliage.stats.channels, '双卡通道表应同源').toEqual(high.stats.channels);
    expect(highFoliage.stats.cardCandidates, '双卡候选数应同源').toBe(high.stats.cardCandidates);
    expect(highFoliage.stats.channelRejects).toBe(high.stats.channelRejects);
    const low = buildSlot(0, 'low');
    const lowFoliage = buildSlot(0, 'low', 'foliage');
    expect(lowFoliage.stats.clusters, 'Low 双卡簇位表应同源（壳卡数随簇表）').toEqual(low.stats.clusters);
    expect(lowFoliage.geometry.getAttribute('position').array, 'Low 双卡 position 应互异（default 花面壳卡人口——花身份 Low 保留的 presetSplitsGeometry 语义，观花资产判例第二例）').not.toEqual(low.geometry.getAttribute('position').array);
    expect(low.stats.flowerCards, 'Low default 花面壳卡应 > 0（花身份 Low 保留判据）').toBeGreaterThan(0);
    expect(lowFoliage.stats.flowerCards, 'Low foliage 应恒零花卡').toBe(0);
    // 壳卡零 rng 派生的账目面：Low 双卡叶壳人口同值（互异全来自花面壳卡）
    expect(lowFoliage.stats.leafCards, 'Low 双卡叶壳人口应同值（互异全来自花面壳卡）').toBe(low.stats.leafCards);
  }, 60000);
});

describe('Mid ⊂ High（7 选 4 掩码——K7 奇数的族掩码语义取整档；花位末 n 位 ⊇ j=6 ⊂ 偶数集恒入选 = 集生簇每簇 ≥1 朵 Mid 存活的花身份 Mid 延续〔偶序子集非全量——n ∈ {2,3,4} 跨奇偶序〕）', () => {
  it('slot-0/6/7 × 双卡：Mid 存活卡 XZ 位置块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）、Mid/High 卡数比 ⊂ [0.55, 0.60]（4/7 掩码带）、default Mid 花卡 > 0 且 ≤ High 花卡（花身份 Mid 延续）+ 档内对账守恒；Mid 皮 730', () => {
    for (const slot of [0, 6, 7]) {
      for (const preset of ['default', 'foliage'] as const) {
        const high = buildSlot(slot, 'high', preset);
        const mid = buildSlot(slot, 'mid', preset);
        const highCards = high.stats.leafCards + high.stats.flowerCards;
        const midCards = mid.stats.leafCards + mid.stats.flowerCards;
        expect(midCards, `slot-${slot} ${preset} Mid 应有存活卡`).toBeGreaterThan(0);
        const ratio = midCards / highCards;
        expect(ratio, `slot-${slot} ${preset} Mid/High 卡数比应 ⊂ [0.55, 0.60]（4/7 掩码带——实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.55);
        expect(ratio).toBeLessThanOrEqual(0.6);
        // 逐位子集（XZ 口径）：Mid 每张卡 6 顶点 XZ 块在 High 卡集中逐位存在；匹配对
        // Y 差恒为同一常量（= 档间 minY 贴地平移差——皮发射抽稀不改卡几何，只平移整树）
        const midCardsXZ = leafCardXZ(mid);
        expect(midCardsXZ.keys).toHaveLength(midCards);
        const highCardsXZ = leafCardXZ(high);
        const highYByKey = new Map(highCardsXZ.keys.map((k, i) => [k, highCardsXZ.y0[i]!]));
        const missing = midCardsXZ.keys.filter((k) => !highYByKey.has(k));
        expect(missing, `slot-${slot} ${preset} Mid 卡 XZ 应逐位 ⊂ High（失配 ${missing.length} 张）`).toHaveLength(0);
        const offset = midCardsXZ.y0[0]! - highYByKey.get(midCardsXZ.keys[0]!)!;
        for (let i = 0; i < midCardsXZ.keys.length; i++) {
          const dy = midCardsXZ.y0[i]! - highYByKey.get(midCardsXZ.keys[i]!)!;
          if (Math.abs(dy - offset) > 1e-6) {
            expect(dy, `slot-${slot} ${preset} Mid/High 匹配卡 Y 差应恒为单一贴地平移常量 ${offset}`).toBe(offset);
          }
        }
        expect(Math.abs(offset), `slot-${slot} ${preset} 档间贴地平移差应 ≤ 20mm`).toBeLessThanOrEqual(0.02);
        if (preset === 'default') {
          expect(mid.stats.flowerCards, `slot-${slot} default Mid 花卡应 > 0（花位末 n 位 ⊇ j=6 ⊂ 掩码偶数集——集生簇每簇 ≥1 朵 Mid 存活的花身份 Mid 延续）`).toBeGreaterThan(0);
          expect(mid.stats.flowerCards, `slot-${slot} default Mid 花卡应 ≤ High 花卡（偶序子集——n ∈ {2,3,4} 跨奇偶序，vs hibiscus 单花位 j=K−1 的 Mid 全量延续）`).toBeLessThanOrEqual(high.stats.flowerCards);
        }
        expect(mid.stats.barkTriangles, `slot-${slot} ${preset} Mid 皮拓扑应降至 730`).toBe(BARK_TRIS_MID);
      }
    }
  }, 120000);
});

describe('Low 壳卡（隔簇叶壳 stride 2 + default 花面壳卡——花身份 Low 保留判例第二例；竖向居中锚定不涨出 High bbox）', () => {
  it('Low 账目：leafCards = 入选簇 × 2（隔 2 簇交叉双卡）+ default flowerCards = 入选 L4 顶位簇数（花面壳卡人口 ≈ High 花卡簇基 1/2）+ 组 1 三角 = (复叶 + 花) × 2 + 逐簇账（入选簇 2 / 入选 L4 顶位簇 default 3）+ 皮 410；foliage 恒零花卡', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const r = buildSlot(0, 'low', preset);
      // 隔 stride 2 入选簇数（簇表隔 2 取 1）
      const visited = Math.ceil(r.stats.clusters.length / 2);
      expect(r.stats.leafCards, `slot-0 ${preset} Low 叶壳总数应 = 入选簇 × 2（隔簇交叉双卡）`).toBe(visited * 2);
      // default 花面壳卡 = 入选簇中的 L4 顶位簇数（每个入选 L4 顶位簇 1 朵）
      const visitedL4Tips = r.stats.clusters.filter(
        (_, i) => i % 2 === 0 && r.stats.clusters[i]!.level === 3 && r.stats.clusters[i]!.tip,
      ).length;
      expect(r.stats.flowerCards, `${preset} Low 花面壳卡应 = 入选 L4 顶位簇数（default）/ 0（foliage）`).toBe(
        preset === 'default' ? visitedL4Tips : 0,
      );
      expect(r.geometry.groups[1]!.count / 3, `${preset} Low 组 1 三角应 = (复叶 + 花) × 2`).toBe(
        (r.stats.leafCards + r.stats.flowerCards) * 2,
      );
      expect(r.geometry.groups[0]!.count / 3, `${preset} Low 皮面应 = 410`).toBe(BARK_TRIS_LOW);
      expect(r.stats.clusterLeaves.reduce((s, n) => s + n, 0), `${preset} Low 逐簇账总和应 = 壳卡数`).toBe(
        r.stats.leafCards + r.stats.flowerCards,
      );
      for (let ci = 0; ci < r.stats.clusterLeaves.length; ci++) {
        const isVisited = ci % 2 === 0;
        const isFlowerShell = r.stats.clusters[ci]!.level === 3 && r.stats.clusters[ci]!.tip && preset === 'default' && isVisited;
        expect(r.stats.clusterLeaves[ci], `${preset} Low 逐簇账（簇 ${ci}）应为 ${isVisited ? (isFlowerShell ? 3 : 2) : 0}`).toBe(
          isVisited ? (isFlowerShell ? 3 : 2) : 0,
        );
      }
      if (preset === 'default') {
        expect(r.stats.flowerCards, 'Low default 花面壳卡应 > 0 且 ≤ High 花卡（花身份保留 + 壳化收疏）').toBeGreaterThan(0);
        const high = buildSlot(0, 'high', 'default');
        expect(r.stats.flowerCards, 'Low 花面壳卡应 ≤ High 花卡全量').toBeLessThanOrEqual(high.stats.flowerCards);
      }
    }
  }, 60000);

  it('Low 壳卡 uv 双域契约：叶壳 v ⊂ [0.0, 2.97] + u = 卡内横向空间坐标 {0,1}（与 High 复叶烘焙卡同契约——档间 SDF 同消费）；花壳 v ⊂ [3.0, 5.95] + u = 逐卡相位（与 High 花卡同契约——花色谱 SDF 档间同消费）+ aLeafRand 同卡 6 顶点同值 ∈ [0,1) + aBend 根→尖非降 + 皮组 rand/bend 恒 0', () => {
    const r = buildSlot(0, 'low', 'default');
    const uv = r.geometry.getAttribute('uv');
    const rand = r.geometry.getAttribute('aLeafRand');
    const bend = r.geometry.getAttribute('aBend');
    const card = r.geometry.groups[1]!;
    const uLayout = [0, 1, 1, 0, 1, 0] as const; // emitCard 顶点流 r0 r1 t1 | r0 t1 t0 的横向坐标布局
    let domainBad = 0;
    let uBad = 0;
    let bendBad = 0;
    let flowerShells = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const isFlowerShell = uv.array[base * 2 + 1]! >= 3.0;
      if (isFlowerShell) flowerShells++;
      const cardRand = rand.array[base]!;
      if (cardRand < 0 || cardRand >= 1) uBad++;
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        const u = uv.array[(base + k) * 2]!;
        if (isFlowerShell) {
          if (v < 3.0 - 1e-6 || v > 5.95 + 1e-6) domainBad++; // 花壳 = 花域（花身份 Low 承载位）
          if (Math.abs(u - cardRand) > 1e-9) uBad++; // 花壳 u = 逐卡相位（花卡契约）
        } else {
          if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) domainBad++; // 叶壳 = 叶域
          if (Math.abs(u - uLayout[k]) > 1e-9) uBad++; // 叶壳 u = 横向空间坐标
        }
        if (rand.array[base + k]! !== cardRand) uBad++;
      }
      if (bend.array[base]! > bend.array[base + 2]! + 1e-9) bendBad++;
    }
    expect(domainBad, 'Low 壳卡 v 域应双域各归（叶壳叶域 / 花壳花域——无域间隙混用）').toBe(0);
    expect(uBad, 'Low 壳卡 u 语义应按域分契（叶 = 横向空间坐标 / 花 = 逐卡相位）+ aLeafRand 同卡同值').toBe(0);
    expect(bendBad, 'Low 壳卡 aBend 应根→尖非降（同公式同常数——档间/卡源间一致面）').toBe(0);
    expect(flowerShells, 'Low default 花壳块计数应 = stats.flowerCards').toBe(r.stats.flowerCards);
    const bark = r.geometry.groups[0]!;
    let badZero = 0;
    for (let i = bark.start; i < bark.start + bark.count; i++) {
      if (rand.array[i]! !== 0 || bend.array[i]! !== 0) badZero++;
    }
    expect(badZero, 'default Low 皮组 aLeafRand/aBend 应恒 0').toBe(0);
  }, 60000);
});

describe('Mid/Low 确定性（同 seed 同档同卡源逐位复现）', () => {
  it('mid/low × 双卡两次构建 position/aBend/aLeafRand 逐位相等、stats 全等（无新顶点属性——冻结接口）', () => {
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      for (const preset of ['default', 'foliage'] as const) {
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

describe('8 槽 × 3 档 × 双卡横扫（48 组合面数全表锁 + 预算对账 / 恰 2 组 / minY / 档间轮廓连续 / High w/h 记档带 / 法线健康）', () => {
  it('总面逐位 = 探针全表锁定；预算对账（High ≤ 20000〔实测 4984–5976 全落带〕/ Mid ≤ 5000 上限〔实测 2066–2632——**部分槽〔0/2/4/6〕低于族带 Mid 下界 2500 越下界记档**：朵级小卡 + 复叶卡构型的结构性低位，**预算带第六数据点归族门**重估记档〔nandina Mid 598 越下界先例同型——不作下限硬断言〕〕/ Low ⊆ [800, 1600]〔实测 default 970–1078 ∥ foliage 938–1006 全落带〕）；恰 2 组 + 组账守恒；minY 全 0；档间 bbox 连续（Mid |Δ| ≤ 0.05 / Low |Δh| ≤ 0.05、|Δw| ≤ 0.25 + **Low 恒不涨出**——竖向居中锚定壳卡）；High w/h ⊂ [0.83, 1.28]（涌现记档带）；法线有限', () => {
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage'] as const) {
        const lock = TOTAL_LOCK[`${slot}/${preset}`];
        const spans = {} as Record<ProceduralLevel, { xz: number; y: number; minY: number }>;
        for (let li = 0; li < LEVELS.length; li++) {
          const level = LEVELS[li]!;
          const r = buildSlot(slot, level, preset);
          const total = r.stats.barkTriangles + r.stats.leafTriangles + r.stats.flowerTriangles;
          // 面数全表锁（探针快照——确定性下同 seed 同面数）
          expect(total, `slot-${slot} ${preset} ${level} 总面应 = 全表锁定值 ${lock[li]}`).toBe(lock[li]);
          // 预算对账（High/Low 密丛带全落带；Mid 上限硬断 + 下限越带记档不硬断——预算带第六数据点）
          if (level === 'high') {
            expect(total, `slot-${slot} ${preset} High 总面应 ≤ 20000（灌木族带上限）`).toBeLessThanOrEqual(20000);
          } else if (level === 'mid') {
            expect(total, `slot-${slot} ${preset} Mid 总面应 ≤ 5000（密丛带 Mid 上限——实测 2066–2632 带内）`).toBeLessThanOrEqual(5000);
          } else {
            expect(total, `slot-${slot} ${preset} Low 总面应 ⊆ [800, 1600]（密丛带 Low 档）`).toBeGreaterThanOrEqual(800);
            expect(total).toBeLessThanOrEqual(1600);
          }
          // 恰 2 组 + 组账守恒
          expect(r.geometry.groups, `slot-${slot} ${level}/${preset} 应恰 2 组`).toHaveLength(2);
          expect(r.geometry.groups[0]!.materialIndex).toBe(0);
          expect(r.geometry.groups[1]!.materialIndex).toBe(1);
          expect(r.geometry.groups[0]!.count / 3, `slot-${slot} ${level}/${preset} 组 0 三角 = 纯皮拓扑`).toBe(r.stats.barkTriangles);
          expect(r.geometry.groups[1]!.count / 3, `slot-${slot} ${level}/${preset} 组 1 三角 = (复叶+花) × 2`).toBe(
            (r.stats.leafCards + r.stats.flowerCards) * 2,
          );
          // 法线健康（皮/卡/壳卡 flat 法线全覆盖）
          const nrm = r.geometry.getAttribute('normal');
          let bad = 0;
          for (let i = 0; i < nrm.array.length; i++) if (!Number.isFinite(nrm.array[i])) bad++;
          expect(bad, `slot-${slot} ${level}/${preset} 法线应有限无 NaN`).toBe(0);
          // bbox：minY 贴地 + High w/h 涌现记档带
          const s = spanOf(r);
          expect(Math.abs(s.minY), `slot-${slot} ${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
          if (level === 'high') {
            expect(s.xz / s.y, `slot-${slot} ${preset} High w/h 应 ⊂ 记档带 [${WH_MIN}, ${WH_MAX}]（干姿 + 枝级外拱 + 小卡外伸共构）`).toBeGreaterThanOrEqual(WH_MIN);
            expect(s.xz / s.y).toBeLessThanOrEqual(WH_MAX);
          }
          spans[level] = s;
        }
        // 档间轮廓连续（档间身份一致——「同一棵树远近都是那棵树」）
        expect(Math.abs(spans.mid.xz - spans.high.xz), `slot-${slot} ${preset} Mid XZ 跨与 High 差应 ≤ ${SPAN_TOL_MID}`).toBeLessThanOrEqual(SPAN_TOL_MID);
        expect(Math.abs(spans.mid.y - spans.high.y), `slot-${slot} ${preset} Mid 总高与 High 差应 ≤ ${SPAN_TOL_MID}`).toBeLessThanOrEqual(SPAN_TOL_MID);
        expect(Math.abs(spans.low.xz - spans.high.xz), `slot-${slot} ${preset} Low XZ 跨与 High 差应 ≤ ${SPAN_TOL_LOW_W}（隔簇壳化容差）`).toBeLessThanOrEqual(SPAN_TOL_LOW_W);
        expect(Math.abs(spans.low.y - spans.high.y), `slot-${slot} ${preset} Low 总高与 High 差应 ≤ ${SPAN_TOL_LOW_H}`).toBeLessThanOrEqual(SPAN_TOL_LOW_H);
        // Low 恒不涨出（竖向居中锚定壳卡——Low bbox ⊆ High bbox + 容差）
        expect(spans.low.xz, `slot-${slot} ${preset} Low XZ 跨应不涨出 High（竖向居中锚定壳卡）`).toBeLessThanOrEqual(spans.high.xz + 0.02);
        expect(spans.low.y, `slot-${slot} ${preset} Low 总高应不涨出 High`).toBeLessThanOrEqual(spans.high.y + 0.02);
      }
    }
  }, 300000);
});
