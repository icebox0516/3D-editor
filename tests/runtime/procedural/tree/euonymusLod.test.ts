/**
 * tests/runtime/procedural/tree/euonymusLod.test.ts —— 冬青卫矛 LOD 三档几何不变量
 * 测试（T014.1 Step 3a，对称 osmanthusLod/yedoensisLod 组织——方法复制；快照数为
 * 冬青卫矛自己的实测锚〔**2026-10-05 3a 修复轮复测**——uv 契约改写 + 密度修复（簇
 * 抑制/通道/keep 三旋钮）后全表重锚，规范种子 morphSeedOf；48 组合全表面数表承接进
 * 本文件〕；**双包络 × 三档 = 6 组合横扫 + Mid 卡掩码 j%2<1（12 选 6——密度修复轮
 * 回归族内乔木 Mid 子集语义）+ Low 隔 2 簇壳卡（504 位量级的灌木预算适配）+ clipped
 * 贴面语义跨档延续 = 本资产口径**）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildEuonymusGeometry 三档 × 双包络，与资产入口
 * 契约互补——本文件锁「档间不变量怎么成立」）：
 * - High 逐位不动：缺省调用（profile + level + preset 三缺省）= 显式 'high'+'default'
 *   逐位相等；slot-0 皮面 3710 / 总面 10370 快照延续（**rng 消费 56554 六组合锁在
 *   euonymusStructure 分件**——本件不重复计数循环，档间恒等的账目面在此锁）；
 * - 档间同源账目（发射省略不省略消费）：mid/low 的 stems / levelBranches /
 *   levelMeanStartRadius / l1AttachYs / clusters / clustersCulled / channels /
 *   cardCandidates / q 分桶 / 通透账与 high 逐位全等（骨架/簇位/卡候选决策档间同源
 *   ——站点全分辨率计算后按发射计划抽稀，决策序不变）；**皮拓扑派生账 3710→1386→490**
 *   （Mid = 基盖 42 + 基干 168 + L1 280 + L2 448 + L3 448〔径向原段 + 站点隔 1 抽 1
 *   + L4 末梢不发射〕；Low = 基盖 42 + 基干 168 + L1 280〔L2–L4 不发射〕——几何模块
 *   头发射计划逐项对账）；双包络骨架同源（同档 clusters/channels/cardCandidates/
 *   stems 全等——皮组逐位相等锁在 Structure 分件）；
 * - **Mid ⊂ High（j%2 < 1 掩码 12 选 6——密度修复轮回归族内乔木 Mid 子集语义**：
 *   首版「不掩码」系稀疏态〔存活 1122〕被 Mid 带下限 2500 倒逼的产物，存活上修
 *   ~3 倍后不掩码即撞带上限〔1386 + 3330×2 ≈ 8000 > 5000〕**）：Mid 存活卡 XZ 块
 *   逐位 ∈ High（Y 差 = 单一贴地平移常量）+ 逐簇烘焙卡量 ≤ High 同簇 + 卡数比
 *   ≈ 0.5；
 * - Low 壳卡账目：leafCards = ⌈保留簇/2⌉×2（隔 2 簇抽取 × 交叉双竖卡）+ 组 1 三角
 *   = 入选簇 × 4 + 逐簇账（入选簇恒 2）+ 皮 490；壳卡 v 域随卡语言走（叶域
 *   [0, 5.95]——档间颜色语义与 High 卡组同卡同域）+ u = 卡内横向空间坐标 {0,1}
 *   （r0/t0 左缘 0、r1/t1 右缘 1——与 High 烘焙卡同契约，修复轮冻结改写；簇心散列
 *   身份 = aLeafRand 相位宿主）+ aBend 根→尖非降；**clipped 贴面语义跨档延续**（壳卡
 *   簇心先投影到几何球面——全壳卡心贴球带 Rs×[1−fuzz, 1+fuzz]，零 rng）；
 * - 面数带锁（8 槽 × 3 档 × 双包络 48 组合——修复轮全表逐位锁定）+ 预算带对账（灌木
 *   候选带 High ≤ 20000〔修复轮实测 7304–10760〕/ Mid 2500–5000〔实测 3188–4906〕/
 *   Low 800–1600〔实测 1166–1434〕——全落带，§5.2 灌木行回写归任务收口）；
 * - 恰 2 组（皮 0 / 卡 1，D15）+ 组账守恒；minY 三档全 0；档间 bbox 轮廓连续（Mid
 *   |Δ| ≤ 0.05〔实测两位小数逐位同值〕/ Low |Δh| ≤ 0.10〔实测 ≤ 0.03〕、|Δw| ≤ 0.20
 *   〔实测 ≤ 0.16——壳卡半幅吞并簇半径 + 常态伸出域〕）；High w/h ⊂ 实测带
 *   [0.74, 1.22]（**灌木族工程带首定义 = 本带**〔2026-10-05 主代理裁定——slot-3 偏丛压窄
 *   0.75 / slot-2 宽扁压宽 1.21 = 槽设计位谱带两端，profile 杠杆回调候选）；法线
 *   三档有限无 NaN；
 * - build 入口契约：缺省 = 显式 high+default 逐位；level 透传（mid/low 皮面 1386/
 *   490）；preset 尾参路由（clipped → 卡组 3045×2；aurea → default 包络几何逐位共享
 *   ——材质级变体四卡同 rng 流）；meta 声明面：levels 三档 + representations
 *   ['high', 'mid', 'canopy']（灌木首例入链）+ triangleCount 10370 = slot-0 High
 *   default 实测（声明面 ↔ 实测对账）。
 * 边界：构建产物（几何 + build 入口三件套材质）afterEach 统一 dispose；48 次构建集中
 *      在横扫单测内复用。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildEuonymusGeometry } from '../../../../src/runtime/procedural/tree/euonymus/euonymusGeometry';
import type { EuonymusGeometryResult } from '../../../../src/runtime/procedural/tree/euonymus/euonymusGeometry';
import { EUONYMUS_SHAPE_PROFILES, EUONYMUS_ENVELOPE_PRESETS } from '../../../../src/runtime/procedural/tree/euonymus/euonymusShapeProfile';
import { build as buildAsset, meta as assetMeta } from '../../../../src/runtime/procedural/assets/asset_shrub_euonymus.asset';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import { createGeometryTracker, leafCardXZ, spanOf } from '../../../support/procedural-tree/geometryHarness';

const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
const ASSET_ID = 'asset_shrub_euonymus';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** High slot-0 皮面 / 总面快照（皮拓扑恒等不动——euonymusStructure 同款锁；rng 六组合
 *  恒等 53902 锁在该分件，本件不重复计数循环） */
const BARK_TRIS_LOCK = 3710;
const TOTAL_HIGH_DEFAULT = 10370;
/** Mid/Low slot-0 皮面（发射计划派生账：Mid = 基盖 42 + 基干 168 + L1 280 + L2 448 +
 *  L3 448〔L4 不发射〕；Low = 基盖 42 + 基干 168 + L1 280——lodPlanFor 模块头对账） */
const BARK_TRIS_MID = 1386;
const BARK_TRIS_LOW = 490;
/** 档间 bbox 容差（探针实测带 + 余量：Mid 与 High 两位小数逐位同值〔卡组逐位相同 +
 *  皮极值站点档间同保〕；Low |Δh| 实测 ≤ 0.03 / |Δw| 实测 ≤ 0.16——壳卡半幅吞并簇
 *  半径 + 常态伸出域的收缩读向） */
const SPAN_TOL_MID = 0.05;
const SPAN_TOL_LOW_H = 0.1;
const SPAN_TOL_LOW_W = 0.2;
/** High w/h 实测带（8 槽 × 双包络 0.75–1.21——**灌木族工程带首定义 = 本带**〔2026-10-05
 *  主代理裁定〕：两端为 slot-3 偏丛 / slot-2 宽扁槽设计位——乔木圆丘带 [0.85, 1.15] 不
 *  约束灌木冠形差异轴〔013.7 乔木 Mid/Low w/h 微越维持先例同向〕；后续成员默认 ⊂ 本带，
 *  冠形轴设计位超出须槽级记档） */
const WH_MIN = 0.74;
const WH_MAX = 1.22;

/** 8 槽 × 双包络总面锁定表（**2026-10-05 3a 修复轮复测**（uv 契约改写 + 密度修复）
 *  全表实测——[high, mid, low]；确定性下同 seed 同面数，快照逐位锁；Low 双包络同值
 *  = 皮/簇位与 default 恒等〔簇位表不读 preset〕+ 壳卡数随簇表的结构性保证） */
const TOTAL_LOCK: Record<`${number}/${'default' | 'clipped'}`, [number, number, number]> = {
  '0/default': [10370, 4718, 1374],
  '0/clipped': [9800, 4414, 1374],
  '1/default': [10680, 4844, 1362],
  '1/clipped': [10242, 4642, 1362],
  '2/default': [9220, 4116, 1374],
  '2/clipped': [8160, 3586, 1374],
  '3/default': [10104, 4592, 1374],
  '3/clipped': [8446, 3768, 1374],
  '4/default': [9916, 4484, 1434],
  '4/clipped': [8380, 3720, 1434],
  '5/default': [10320, 4688, 1330],
  '5/clipped': [10340, 4680, 1330],
  '6/default': [7304, 3188, 1166],
  '6/clipped': [8324, 3698, 1166],
  '7/default': [10760, 4906, 1430],
  '7/clipped': [10120, 4604, 1430],
};

const { track, disposeAll } = createGeometryTracker<EuonymusGeometryResult>();
const builtSources: { geometry: InstanceSource['geometry']; materials: import('three').Material[] }[] = [];

/** 槽位构建（seed + 槽 profile + 档位 + 包络——与资产路径 profileForSeed 同路由口径） */
function buildSlot(
  slot: number,
  level: ProceduralLevel = 'high',
  preset: 'default' | 'clipped' = 'default',
): EuonymusGeometryResult {
  return track(
    buildEuonymusGeometry(
      mulberry32(morphSeedOf(ASSET_ID, slot)),
      EUONYMUS_SHAPE_PROFILES[Math.min(slot, EUONYMUS_SHAPE_PROFILES.length - 1)]!,
      level,
      preset,
    ),
  );
}

/** build 入口三件套登记（几何 + 材质数组 + 深度材质——afterEach 统一 dispose） */
function trackSource(source: InstanceSource): InstanceSource {
  const materials = Array.isArray(source.material) ? source.material : [source.material];
  if (source.customDepthMaterial) materials.push(source.customDepthMaterial);
  builtSources.push({ geometry: source.geometry, materials });
  return source;
}

afterEach(() => {
  disposeAll();
  for (const { geometry, materials } of builtSources.splice(0)) {
    geometry.dispose();
    for (const material of materials) material.dispose();
  }
});

/** 组 1 卡根中点（6 顶点/卡——顶点 0,1 均值 = 壳卡/烘焙卡中心） */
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

/** clipped 球面带拟合：扫描球心 Y（stats 锚 + 平移域 [−5mm, +40mm]）找零违例球心——
 *  贴地平移真值不可从暴露面复原（组 0 存储 minY ≠ 平移量——bark 内埋顶点可越 0；
 *  Structure 分件同款口径） */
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

describe('High 逐位不动（缺省档回归锁）', () => {
  it('缺省调用（profile + level + preset 三缺省）= 显式 high + default：position/aBend/aLeafRand 数组与 stats 逐位全等（无新顶点属性——冻结接口三档零新顶点属性）', () => {
    const a = track(buildEuonymusGeometry(mulberry32(SEED0)));
    const b = buildSlot(0, 'high', 'default');
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
    expect(a.geometry.getAttribute('aLeafRand').array).toEqual(b.geometry.getAttribute('aLeafRand').array);
    expect(a.stats).toEqual(b.stats);
  }, 60000);

  it(`slot-0 皮面 ${BARK_TRIS_LOCK} / 总面 ${TOTAL_HIGH_DEFAULT} 快照延续（High 快照口径；rng 消费 53902 六组合恒等锁在 euonymusStructure 分件——档间恒等的 rng 面不在此重复）`, () => {
    const { stats } = buildSlot(0);
    expect(stats.barkTriangles).toBe(BARK_TRIS_LOCK);
    expect(stats.leafTriangles).toBe((TOTAL_HIGH_DEFAULT - BARK_TRIS_LOCK) / 2 * 2);
    expect(stats.barkTriangles + stats.leafTriangles).toBe(TOTAL_HIGH_DEFAULT);
  }, 60000);
});

describe('档间 × 包络间同源账目（发射省略不省略消费——骨架/簇位/卡候选决策档间同源）', () => {
  it('mid/low 的 stems / levelBranches / levelMeanStartRadius / l1AttachYs / clusters / clustersCulled / channels / cardCandidates / q 分桶 / 通透账与 high 逐位全等；皮拓扑派生账 3710→1386→490（Mid = 基盖 42+基干 168+L1 280+L2 448+L3 448〔L4 不发射〕/ Low = 基盖 42+基干 168+L1 280——模块头发射计划对账）', () => {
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

  it('双包络骨架同源（同档 default/clipped 的 stems/clusters/channels/cardCandidates 全等——rng 恒等的账目面；皮组逐位相等锁在 euonymusStructure 分件）', () => {
    const high = buildSlot(0);
    const highClipped = buildSlot(0, 'high', 'clipped');
    expect(highClipped.stats.stems, '双包络干记录应同源（同 rng 流）').toEqual(high.stats.stems);
    expect(highClipped.stats.clusters, '双包络簇位表应同源（簇位表不读 preset）').toEqual(high.stats.clusters);
    expect(highClipped.stats.channels, '双包络通道表应同源').toEqual(high.stats.channels);
    expect(highClipped.stats.cardCandidates, '双包络候选数应同源').toBe(high.stats.cardCandidates);
    const low = buildSlot(0, 'low');
    const lowClipped = buildSlot(0, 'low', 'clipped');
    expect(lowClipped.stats.clusters, 'Low 双包络簇位表应同源（壳卡数随簇表——Low 总面双包络同值的结构性保证）').toEqual(low.stats.clusters);
  }, 60000);
});

describe('Mid ⊂ High（j % 2 < 1 掩码只在烘焙阶段生效——12 选 6，密度修复轮回归族内乔木 Mid 子集语义）', () => {
  it('slot-0/6/7 × 双包络：Mid 存活卡 XZ 位置块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）、逐簇烘焙卡量 ≤ High 同簇、卡数比 ≈ 0.5；Mid 皮 1386', () => {
    for (const slot of [0, 6, 7]) {
      for (const preset of ['default', 'clipped'] as const) {
        const high = buildSlot(slot, 'high', preset);
        const mid = buildSlot(slot, 'mid', preset);
        // 掩码统计口径：Mid 卡数 ≈ High 卡数 × 0.5（12 选 6——±10% 带内复核）
        expect(mid.stats.leafCards, `slot-${slot} ${preset} Mid 应有存活卡`).toBeGreaterThan(0);
        const ratio = mid.stats.leafCards / high.stats.leafCards;
        expect(ratio, `slot-${slot} ${preset} Mid/High 卡数比应 ∈ [0.40, 0.60]（实测 ${ratio.toFixed(4)}）`).toBeGreaterThan(0.4);
        expect(ratio).toBeLessThan(0.6);
        expect(mid.stats.barkTriangles, `slot-${slot} ${preset} Mid 皮拓扑应降至 1386`).toBe(BARK_TRIS_MID);
        // 逐位子集（XZ 口径）：Mid 每张卡 6 顶点 XZ 块在 High 卡集中逐位存在；匹配对
        // Y 差恒为同一常量（= 档间 minY 贴地平移差——掩码过滤不改卡几何，只平移整树）
        const midCards = leafCardXZ(mid);
        expect(midCards.keys).toHaveLength(mid.stats.leafCards);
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
        expect(Math.abs(offset), `slot-${slot} ${preset} 档间贴地平移差应 ≤ 20mm`).toBeLessThanOrEqual(0.02);
        // 逐簇账目对齐：Mid 掩码子集 → 每簇烘焙卡量 ≤ High 同簇
        expect(mid.stats.clusterLeaves).toHaveLength(high.stats.clusterLeaves.length);
        for (let i = 0; i < high.stats.clusterLeaves.length; i++) {
          expect(mid.stats.clusterLeaves[i]!).toBeLessThanOrEqual(high.stats.clusterLeaves[i]!);
        }
        // Mid 卡组 aBend 与 High 公共卡一致面：Y 域取全存活集（掩码不进 aBend 权重域）
        // ——两档公共卡的 aBend 逐位相等（Mid⊂High 子集语义，osmanthusLod 同款）
      }
    }
  }, 120000);
});

describe('Low 壳卡（隔 2 簇抽取 × 交叉双竖卡——504 位量级的灌木预算适配）', () => {
  it('Low 账目：leafCards = ⌈保留簇/2⌉×2（slot-0 default/clipped 各 222 = ⌈221/2⌉×2）+ 组 1 三角 = 入选簇 × 4 + 逐簇账（入选簇恒 2、未入选 0）+ 皮 490', () => {
    for (const preset of ['default', 'clipped'] as const) {
      const r = buildSlot(0, 'low', preset);
      const expected = Math.ceil(r.stats.clusters.length / 2) * 2;
      expect(r.stats.leafCards, `slot-0 ${preset} Low 壳卡数应 = ⌈保留簇/2⌉×2（隔 2 簇 × 双卡）`).toBe(expected);
      expect(r.geometry.groups[1]!.count / 3, `${preset} Low 组 1 三角应 = 入选簇 × 4（2 卡 × 2 tri）`).toBe(expected * 2);
      expect(r.geometry.groups[0]!.count / 3, `${preset} Low 皮面应 = 490`).toBe(BARK_TRIS_LOW);
      expect(r.stats.clusterLeaves.reduce((s, n) => s + n, 0), `${preset} Low 逐簇账总和应 = 壳卡数`).toBe(expected);
      for (const n of r.stats.clusterLeaves) {
        expect(n === 0 || n === 2, `${preset} Low 逐簇账应 ∈ {0, 2}（入选簇交叉双卡）`).toBe(true);
      }
    }
  }, 60000);

  it('Low 壳卡 v 域随卡语言走（叶域 [0, 5.95]——档间颜色语义与 High 卡组同卡同域）+ u = 卡内横向空间坐标 {0,1}（r0/t0 左缘 0、r1/t1 右缘 1——与 High 烘焙卡同契约，修复轮冻结改写）+ aLeafRand = 壳卡簇心散列身份（逐卡相位宿主 ∈ [0,1) 同卡 6 顶点同值）+ aBend 根→尖非降 + 皮组 rand/bend 恒 0', () => {
    const r = buildSlot(0, 'low');
    const uv = r.geometry.getAttribute('uv');
    const rand = r.geometry.getAttribute('aLeafRand');
    const bend = r.geometry.getAttribute('aBend');
    const card = r.geometry.groups[1]!;
    const uLayout = [0, 1, 1, 0, 1, 0] as const; // emitCard 顶点流 r0 r1 t1 | r0 t1 t0 的横向坐标布局
    let domainBad = 0;
    let uBad = 0;
    let bendBad = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const cardRand = rand.array[base]!;
      if (cardRand < 0 || cardRand >= 1) uBad++;
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        if (v < 0 - 1e-6 || v > 5.95 + 1e-6) domainBad++;
        if (Math.abs(uv.array[(base + k) * 2]! - uLayout[k]) > 1e-9) uBad++;
        if (rand.array[base + k]! !== cardRand) uBad++;
      }
      if (bend.array[base]! > bend.array[base + 2]! + 1e-9) bendBad++;
    }
    expect(domainBad, 'Low 壳卡 v 域应全 ⊂ 叶域 [0, 5.95]（无皮域混入）').toBe(0);
    expect(uBad, 'Low 壳卡 u 应 = 横向空间坐标布局 {0,1} + aLeafRand 同卡同值（相位宿主）').toBe(0);
    expect(bendBad, 'Low 壳卡 aBend 应根→尖非降（同公式同常数——档间/包络间一致面）').toBe(0);
    const bark = r.geometry.groups[0]!;
    let badZero = 0;
    for (let i = bark.start; i < bark.start + bark.count; i++) {
      if (rand.array[i]! !== 0 || bend.array[i]! !== 0) badZero++;
    }
    expect(badZero, 'Low 皮组 aLeafRand/aBend 应恒 0').toBe(0);
  }, 60000);

  it('clipped Low 贴面语义跨档延续：壳卡簇心先投影到几何球面（全壳卡心共球——球心按「stats 锚 + 贴地平移域」扫描拟合、半径带 Rs×[1−fuzz, 1+fuzz]，零 rng；stats.envelope.projectedCards 恒 0 = shell 模式账目位，贴面读数走几何断言）', () => {
    const r = buildSlot(0, 'low', 'clipped');
    const fuzz = EUONYMUS_ENVELOPE_PRESETS.clipped.shearedSurface.shearFuzz;
    const rs = r.stats.envelope.sphereRadius;
    expect(rs, 'clipped Low 球径账应 > 0').toBeGreaterThan(0);
    expect(r.stats.envelope.projectedCards, 'Low shell 模式 projectedCards 账目位应恒 0（模块头口径——贴面读数走几何）').toBe(0);
    const centers = cardRootMidpoints(r);
    expect(centers).toHaveLength(r.stats.leafCards);
    const fit = sphereBandFit(centers, r.stats.envelope.sphereCenterY, rs, fuzz);
    expect(fit.out, '应存在零违例球心（Low clipped 全壳卡心共球——簇心投影贴面语义跨档延续；default Low 簇心原位不投影）').toBe(0);
    expect(fit.shift, '拟合平移量应 ⊂ [0, 40mm] 抬升域（贴面球底越地的量级域）').toBeGreaterThanOrEqual(0);
    expect(fit.shift).toBeLessThanOrEqual(0.04);
  }, 60000);
});

describe('Mid/Low 确定性（同 seed 同档同包络逐位复现）', () => {
  it('mid/low × 双包络两次构建 position/aBend/aLeafRand 逐位相等、stats 全等（无新顶点属性——冻结接口）', () => {
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      for (const preset of ['default', 'clipped'] as const) {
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

describe('8 槽 × 3 档 × 双包络横扫（48 组合面数全表锁 + 预算带 / 恰 2 组 / minY / 档间轮廓连续 / High w/h 带 / 法线健康）', () => {
  it('总面逐位 = 修复轮全表锁定；预算带对账（灌木候选带 High ≤ 20000〔修复轮实测 7304–10760〕/ Mid 2500–5000〔实测 3188–4906〕/ Low 800–1600〔实测 1166–1434〕——全落带）；恰 2 组 + 组账守恒；minY 全 0；档间 bbox 连续（Mid |Δ| ≤ 0.05 / Low |Δh| ≤ 0.10、|Δw| ≤ 0.20）；High w/h ⊂ 实测带 [0.74, 1.22]（灌木族工程带首定义 2026-10-05 主代理裁定——乔木圆丘带不约束灌木冠形差异轴）；法线有限', () => {
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'clipped'] as const) {
        const lock = TOTAL_LOCK[`${slot}/${preset}`];
        const spans = {} as Record<ProceduralLevel, { xz: number; y: number; minY: number }>;
        for (let li = 0; li < LEVELS.length; li++) {
          const level = LEVELS[li]!;
          const r = buildSlot(slot, level, preset);
          const total = r.stats.barkTriangles + r.stats.leafTriangles;
          // 面数全表锁（探针 2026-10-04 快照——确定性下同 seed 同面数）
          expect(total, `slot-${slot} ${preset} ${level} 总面应 = 修复轮全表锁定值 ${lock[li]}`).toBe(lock[li]);
          // 预算带对账（T014 立项候选带——§5.2 灌木行回写归任务收口）
          if (level === 'high') {
            expect(total, `slot-${slot} ${preset} High 总面应 ≤ 20000（灌木候选带上限）`).toBeLessThanOrEqual(20000);
          } else if (level === 'mid') {
            expect(total, `slot-${slot} ${preset} Mid 总面应落 2500–5000`).toBeGreaterThanOrEqual(2500);
            expect(total).toBeLessThanOrEqual(5000);
          } else {
            expect(total, `slot-${slot} ${preset} Low 总面应落 800–1600`).toBeGreaterThanOrEqual(800);
            expect(total).toBeLessThanOrEqual(1600);
          }
          // 恰 2 组 + 组账守恒
          expect(r.geometry.groups, `slot-${slot} ${level}/${preset} 应恰 2 组`).toHaveLength(2);
          expect(r.geometry.groups[0]!.materialIndex).toBe(0);
          expect(r.geometry.groups[1]!.materialIndex).toBe(1);
          expect(r.geometry.groups[0]!.count / 3, `slot-${slot} ${level}/${preset} 组 0 三角 = 纯皮拓扑`).toBe(r.stats.barkTriangles);
          expect(r.geometry.groups[1]!.count / 3, `slot-${slot} ${level}/${preset} 组 1 三角 = 叶卡 × 2`).toBe(r.stats.leafCards * 2);
          // 法线健康（皮/卡/壳卡 flat 法线全覆盖）
          const nrm = r.geometry.getAttribute('normal');
          let bad = 0;
          for (let i = 0; i < nrm.array.length; i++) if (!Number.isFinite(nrm.array[i])) bad++;
          expect(bad, `slot-${slot} ${level}/${preset} 法线应有限无 NaN`).toBe(0);
          // bbox：minY 贴地 + High w/h 实测带
          const s = spanOf(r);
          expect(Math.abs(s.minY), `slot-${slot} ${level}/${preset} minY 应为 0`).toBeLessThanOrEqual(0.001);
          if (level === 'high') {
            expect(s.xz / s.y, `slot-${slot} ${preset} High w/h 应 ⊂ 实测带 [${WH_MIN}, ${WH_MAX}]（灌木族工程带首定义——slot-3 偏丛 / slot-2 宽扁谱带两端设计位）`).toBeGreaterThanOrEqual(WH_MIN);
            expect(s.xz / s.y).toBeLessThanOrEqual(WH_MAX);
          }
          spans[level] = s;
        }
        // 档间轮廓连续（档间身份一致——「同一棵树远近都是那棵树」）
        expect(Math.abs(spans.mid.xz - spans.high.xz), `slot-${slot} ${preset} Mid XZ 跨与 High 差应 ≤ ${SPAN_TOL_MID}（实测两位小数同值）`).toBeLessThanOrEqual(SPAN_TOL_MID);
        expect(Math.abs(spans.mid.y - spans.high.y), `slot-${slot} ${preset} Mid 总高与 High 差应 ≤ ${SPAN_TOL_MID}`).toBeLessThanOrEqual(SPAN_TOL_MID);
        expect(Math.abs(spans.low.xz - spans.high.xz), `slot-${slot} ${preset} Low XZ 跨与 High 差应 ≤ ${SPAN_TOL_LOW_W}（实测 ≤ 0.16——壳卡吞并常态伸出域）`).toBeLessThanOrEqual(SPAN_TOL_LOW_W);
        expect(Math.abs(spans.low.y - spans.high.y), `slot-${slot} ${preset} Low 总高与 High 差应 ≤ ${SPAN_TOL_LOW_H}（实测 ≤ 0.03）`).toBeLessThanOrEqual(SPAN_TOL_LOW_H);
      }
    }
  }, 300000);
});

describe('build 入口契约（level 透传 / preset 尾参路由 / meta 声明面）', () => {
  it('build() 缺省 = 显式 {seed: slot-0, level: high, preset: default} 逐位；level 透传（mid 皮 1386 / low 皮 490）；preset 路由（clipped 卡组 3045×2；aurea 与 default 几何逐位共享——材质级变体四卡同 rng 流）', () => {
    const a = trackSource(buildAsset());
    const b = trackSource(buildAsset({ seed: SEED0, level: 'high', preset: 'default' }));
    expect(a.geometry.getAttribute('position').array, 'build 缺省调用应 = 显式 slot-0/high/default（无参路径 = 缓存路径 = 锚点株）').toEqual(b.geometry.getAttribute('position').array);
    const mid = trackSource(buildAsset({ level: 'mid' }));
    expect(mid.geometry.groups[0]!.count / 3, 'build level=mid 应透传几何（皮 1386）').toBe(BARK_TRIS_MID);
    const low = trackSource(buildAsset({ level: 'low' }));
    expect(low.geometry.groups[0]!.count / 3, 'build level=low 应透传几何（皮 490）').toBe(BARK_TRIS_LOW);
    const clipped = trackSource(buildAsset({ preset: 'clipped' }));
    expect(clipped.geometry.groups[1]!.count / 3, 'build preset=clipped 应走修剪几何球包络（卡 3045×2）').toBe(3045 * 2);
    const aurea = trackSource(buildAsset({ preset: 'aurea' }));
    expect(aurea.geometry.getAttribute('position').array, 'build preset=aurea 应与 default 几何逐位共享（材质级变体——几何与 default 同 rng 流）').toEqual(a.geometry.getAttribute('position').array);
    const albo = trackSource(buildAsset({ preset: 'albo' }));
    expect(albo.geometry.getAttribute('position').array, 'build preset=albo 同理共享 default 几何').toEqual(a.geometry.getAttribute('position').array);
  }, 120000);

  it("meta 声明面：levels 三档 [{high},{mid},{low}] + representations ['high', 'mid', 'canopy']（灌木首例入链——低矮常绿圆丘/绿篱剪影 = 远距第一读向）+ triangleCount 10370 = slot-0 High default 实测（声明面 ↔ 实测对账）", () => {
    expect(assetMeta.levels?.map((l) => l.id), 'levels 应声明三构建档（D27 首版最小化 [{id}]）').toEqual(['high', 'mid', 'low']);
    expect(assetMeta.representations, 'representations 应 = high/mid/canopy（canopy 非构建档——远景代理声明）').toEqual(['high', 'mid', 'canopy']);
    const r = buildSlot(0, 'high', 'default');
    expect(assetMeta.triangleCount, 'meta.triangleCount 应 = slot-0 High default 实数（多档起声明面取细模档——修复轮 10370）').toBe(r.stats.barkTriangles + r.stats.leafTriangles);
  }, 60000);
});
