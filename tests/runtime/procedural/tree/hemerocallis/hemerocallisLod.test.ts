/**
 * tests/runtime/procedural/tree/hemerocallis/hemerocallisLod.test.ts —— 萱草
 * LOD 三档几何不变量测试（T015.2 Step 3a——分件组织对称 iris Lod 先例；**族级
 * 断言走 herbFamilyHarness（T015.1h）**〔D49 #4：预算带 / 档间比率带 / 结构
 * 均匀性 / 组合健康 / meta 声明面由 harness 承载（期望值唯一源 =
 * herb-engineering-baseline.json hemerocallis 行——本 Step 实测回填），本件
 * 保留萱草档间资产语义面〕）。本地快照 = Step 3a 探针实测 2026-10-23；规范
 * 种子 morphSeedOf。**入口 meta 不 import 对账**（材质模块 3b 并行交付——
 * metaTriangleCount 以 Step 3a 实测常量消费，入口对账归 3c 入口测试）。
 *
 * **LOD 发射计划（hemerocallisGeometry 模块头——档位只改「发射」，骨架/fan/
 * 葶系统决策与 rng 消费序全档同源；萱草差分④）**：High = 全结构（缺省档
 * 1470）；Mid = **非花卡奇偶位掩码 + 花卡 42 全量**（观花资产判例「花卡不
 * 掩码」——fan 叶 j%2<1 → 35/63 + 苞片偶位 → 18/30）+ **管降档 radial 4 +
 * 隔站 3 → 16 tri/管 × 24 = 384**（vs iris「Mid 管不降」的萱草差分记档：24
 * 管体 × 50 = 1200 管面主导——草本 Mid 带 [400, 600] 预算现实下降管为必选项）；
 * Low = **per fan 交叉双竖壳卡 2 枚 × 7 = 14 + default 花面壳全量 42**（vs
 * iris 每苞首位 12/18 的萱草差分：密蕾串身份 + 顶位花位保 lowH 档间轮廓连续）
 * + **管系统葶管 only**（6 × radial 4 × 隔站 2 → 24 tri/管 × 6 = 144——侧枝
 * 管 18 支 Low 不发射：0.11-0.13m 短枝 Low 视距亚像素 + 预算现实；rng 恒等
 * 不受影响）；foliage 三档 = 葶系统全链关闭（126/70/28——越下界结构性记档
 * measured-only）。
 *
 * **预算带实测记档（lod-spec §5.2 草本行——实测 = 结构性上限 = 实测值：全
 * 结构位无存活过滤，8 槽 48 组合逐组合同值〔结构计数跨槽恒等〕；越带报主代
 * 理不自行调带）**：**High default 1470 ⊂ 草本带 ≤ 2000 带内**（卡面 135 ×
 * 2 + 管面 24 × 50 = 1200 管面主导——萱草 24 管体的拓扑位；vs iris 502 少
 * 大卡端）；**Mid default 574 ⊂ [400, 600] 带内**；**Low default 256 ⊂
 * [130, 300] 带内**；foliage 126/70/28 全越 Mid/Low 下界（葶系统全链关闭的
 * 结构性结果——非密度缺陷，bandPolicy measured-only 记档）。
 *
 * **档间轮廓连续实测带（Step 3a 探针 2026-10-23——16 组合相对带，成员行回
 * 填）**：Mid/High span 比 xz ⊆ [0.985, 1.000] / y ⊆ [0.949, 1.000]（偶位
 * 掩码削极值卡；Mid 不涨出 High）；Low/High 高比 ⊆ [1.016, 1.116]（壳卡吞并
 * 叶长 + 外弓代表域 + 全量花面壳的顶位保全）；宽比 ⊆ [1.034, 1.565]（正交位
 * 体量壳的宽侧——窄丛槽相对比大）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildHemerocallisGeometry 三档 × 双卡）：
 * - High 逐位不动：三缺省调用 = 显式 'high' + 'default' 逐位相等；slot-0
 *   三档 × 双卡分项快照（1470/126/574/70/256/28 + 卡分项账 + 开相 6）；
 * - 档间同源账目：mid/low 的 fans/scapes/clusters/totalHeight 与 high 逐位
 *   全等（fan 场/葶场不读档位）；管拓扑派生账 1200 → 384 → 144（Low 葶管
 *   only）；
 * - Mid ⊂ High：Mid 卡 XZ 块逐位 ∈ High + Mid/High 卡数比 95/135 ≈ 0.70
 *   （default）/ 35/63 ≈ 0.56（foliage）；**Mid 花 = High 花全量恒等 42**
 *   （花卡不掩码——观花资产花身份 Mid 全量延续）；Mid 开相 6 恒等；
 * - Low 壳卡账目：fan 叶壳 = 7 fan × 2 = 14 + **default 花面壳全量 42**（
 *   High 花卡同派生位姿零 rng ⇒ 档间花位逐位一致）+ 管面 144（radial 4 ×
 *   隔站 2 × 葶管 only）；**Low 双卡几何互异**（花面壳卡人口差）+ foliage
 *   恒零花卡 + 壳卡 uv 契约（叶壳 = fan 叶域 + u 横向空间坐标 / 花面壳 =
 *   花域 + u = 卡心横向锚 s_c 同值）+ 壳卡绕向 +1；
 * - Mid/Low 确定性（同 seed 同档同卡源两次构建逐位复现）；
 * - 48 组合横扫：全组合同值断言 + 预算带对账（herbFamilyHarness：
 *   assertTriSweepAgainstBaseline 全表锁 + assertSweepComboHealth +
 *   assertSpanRatioBandAgainstBaseline + assertStructuralUniformity
 *   .AgainstBaseline + meta = slot-0 High default 常量对账）。
 * 边界：构建产物 afterEach 统一 dispose；构建集中在横扫单测内复用。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildHemerocallisGeometry } from '../../../../../src/runtime/procedural/tree/hemerocallis/hemerocallisGeometry';
import type { HemerocallisGeometryResult } from '../../../../../src/runtime/procedural/tree/hemerocallis/hemerocallisGeometry';
import { HEMEROCALLIS_SHAPE_PROFILES } from '../../../../../src/runtime/procedural/tree/hemerocallis/hemerocallisShapeProfile';
import type { HemerocallisCardPresetId } from '../../../../../src/runtime/procedural/tree/hemerocallis/hemerocallisShapeProfile';
import { createGeometryTracker, leafCardXZ, spanOf } from '../../../../support/procedural-tree/geometryHarness';
import {
  assertBuildDeterminism,
  assertSpanRatioBandAgainstBaseline,
  assertStructuralUniformityAgainstBaseline,
  assertSweepComboHealth,
  assertTriSweepAgainstBaseline,
} from '../../../../support/procedural-tree/herbFamilyHarness';
import type { HerbTotalsMap } from '../../../../support/procedural-tree/herbFamilyHarness';

const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
const ASSET_ID = 'asset_herb_hemerocallis';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** 资产入口 meta.triangleCount 记档值（Step 3a 实测誊写 = slot-0 High default
 *  ——入口文件对账归 3c 入口测试〔材质 3b 并行交付，本件不 import 入口〕） */
const META_TRIANGLE_COUNT = 1470;
/** slot-0 三档 × 双卡分项快照（Step 3a 探针实测 2026-10-23——结构计数类跨槽
 *  恒等 ⇒ 48 组合同值） */
const HIGH_TUBE = 1200; // 24 管 × radial 5 × segs 5 × 2
const HIGH_FAN = 63;
const HIGH_BRACT = 30;
const HIGH_FLOWER = 42;
const BLOOM_OPEN = 6;
const TOTAL_HIGH_DEFAULT = 1470;
const TOTAL_HIGH_FOLIAGE = 126;
const MID_TUBE = 384; // 24 管 × radial 4 × 隔站 3（3 站 → 2 段）× 2 = 16/管
const MID_FAN = 35; // j%2<1 → 5/9 per fan
const MID_BRACT = 18; // 偶位 → 3/5 per 葶
const TOTAL_MID_DEFAULT = 574;
const TOTAL_MID_FOLIAGE = 70;
const LOW_TUBE = 144; // 葶管 only：6 × radial 4 × 隔站 2（4 站 → 3 段）× 2 = 24/管
const LOW_FAN_SHELLS = 14; // 7 fan × 交叉双竖壳 2
const LOW_FLOWER_SHELLS = 42; // 花面壳全量（开 6 全幅 + 蕾 36 缩幅——档间花位一致）
const TOTAL_LOW_DEFAULT = 256;
const TOTAL_LOW_FOLIAGE = 28;

const { track, disposeAll } = createGeometryTracker<HemerocallisGeometryResult>();

function buildSlot(
  slot: number,
  level: ProceduralLevel = 'high',
  preset: HemerocallisCardPresetId = 'default',
): HemerocallisGeometryResult {
  return track(
    buildHemerocallisGeometry(
      mulberry32(morphSeedOf(ASSET_ID, slot)),
      HEMEROCALLIS_SHAPE_PROFILES[Math.min(slot, HEMEROCALLIS_SHAPE_PROFILES.length - 1)]!,
      level,
      preset,
    ),
  );
}

afterEach(() => {
  disposeAll();
});

describe('High 逐位不动（缺省档回归锁）', () => {
  it('三缺省调用（profile + level + preset）= 显式 high + default：position/aBend/aLeafRand 与 stats 逐位全等（冻结接口三档零新顶点属性）', () => {
    const a = track(buildHemerocallisGeometry(mulberry32(SEED0)));
    const b = buildSlot(0, 'high', 'default');
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
    expect(a.geometry.getAttribute('aLeafRand').array).toEqual(b.geometry.getAttribute('aLeafRand').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`slot-0 三档 × 双卡分项快照：High default = 管 ${HIGH_TUBE} + fan ${HIGH_FAN}/苞片 ${HIGH_BRACT}/花 ${HIGH_FLOWER}（开 ${BLOOM_OPEN}——总面 ${TOTAL_HIGH_DEFAULT}）∥ foliage ${TOTAL_HIGH_FOLIAGE}（**总面互异型**——葶系统全链路由关闭）；Mid default ${TOTAL_MID_DEFAULT}（管 ${MID_TUBE} 降档 + fan ${MID_FAN}/苞片 ${MID_BRACT}/花 ${HIGH_FLOWER} 全量 + 开 ${BLOOM_OPEN}）∥ foliage ${TOTAL_MID_FOLIAGE}；Low default ${TOTAL_LOW_DEFAULT}（管 ${LOW_TUBE} 葶管 only + 叶壳 ${LOW_FAN_SHELLS} + 花面壳 ${LOW_FLOWER_SHELLS} 全量）∥ foliage ${TOTAL_LOW_FOLIAGE}`, () => {
    const hd = buildSlot(0, 'high', 'default');
    const hf = buildSlot(0, 'high', 'foliage');
    const md = buildSlot(0, 'mid', 'default');
    const mf = buildSlot(0, 'mid', 'foliage');
    const ld = buildSlot(0, 'low', 'default');
    const lf = buildSlot(0, 'low', 'foliage');
    expect(hd.stats.tubeTriangles).toBe(HIGH_TUBE);
    expect(hd.stats.fanLeafCards).toBe(HIGH_FAN);
    expect(hd.stats.caulineLeafCards, '裸葶——茎生叶卡恒 0（跨档）').toBe(0);
    expect(hd.stats.bractCards).toBe(HIGH_BRACT);
    expect(hd.stats.flowerCards).toBe(HIGH_FLOWER);
    expect(hd.stats.bloomOpenCards).toBe(BLOOM_OPEN);
    expect(hd.stats.tubeTriangles + (HIGH_FAN + HIGH_BRACT + HIGH_FLOWER) * 2, 'High default 总面 = 1470 ⊂ 草本带 ≤ 2000（管面 1200 主导——24 管体拓扑位）').toBe(TOTAL_HIGH_DEFAULT);
    expect(hf.stats.tubeTriangles + hf.stats.fanLeafCards * 2, 'High foliage 总面 = 126（fan 叶 63 恒全——双卡总面互异型）').toBe(TOTAL_HIGH_FOLIAGE);
    expect(md.stats.tubeTriangles, 'Mid 管降档 = 384（radial 4 + 隔站 3——vs iris Mid 不降的萱草差分：24 管体 × 50 = 1200 主导下草本 Mid 带预算现实）').toBe(MID_TUBE);
    expect(md.stats.fanLeafCards, 'Mid fan 叶 = 奇偶位掩码 35/63（j%2<1 → 5/9 per fan）').toBe(MID_FAN);
    expect(md.stats.bractCards, 'Mid 苞片 = 偶位 18/30（3/5 per 葶——侧枝序 0,1,2 保 2 + 主苞序 0,1 保 1）').toBe(MID_BRACT);
    expect(md.stats.flowerCards, 'Mid 花卡 = High 花卡全量恒等（花卡不掩码——观花资产花身份 Mid 全量延续）').toBe(HIGH_FLOWER);
    expect(md.stats.bloomOpenCards, 'Mid 开相人口恒 6（人口门跨档同源——posHash 零 rng）').toBe(BLOOM_OPEN);
    expect(md.stats.tubeTriangles + (MID_FAN + MID_BRACT + HIGH_FLOWER) * 2, 'Mid default 总面 = 574 ⊂ 草本带 [400, 600]').toBe(TOTAL_MID_DEFAULT);
    expect(mf.stats.tubeTriangles + mf.stats.fanLeafCards * 2, 'Mid foliage 总面 = 70（越下界结构性记档——葶系统全链关闭）').toBe(TOTAL_MID_FOLIAGE);
    expect(ld.stats.tubeTriangles, 'Low 管面 = 144（radial 4 + 隔站 2 × 葶管 only——侧枝管 18 支不发射：短枝 Low 视距亚像素 + 预算现实）').toBe(LOW_TUBE);
    expect(ld.stats.fanLeafCards, 'Low fan 叶壳 = 7 fan × 交叉双竖壳 2 = 14').toBe(LOW_FAN_SHELLS);
    expect(ld.stats.flowerCards, 'Low 花面壳 = 全量 42（开 6 全幅 + 蕾 36 缩幅——密蕾串身份 + 顶位花位保 lowH 轮廓连续）').toBe(LOW_FLOWER_SHELLS);
    expect(ld.stats.bloomOpenCards, 'Low 开相壳恒 6').toBe(BLOOM_OPEN);
    expect(ld.stats.tubeTriangles + ld.stats.fanLeafCards * 2 + ld.stats.flowerCards * 2, 'Low default 总面 = 256 ⊂ 草本带 [130, 300]').toBe(TOTAL_LOW_DEFAULT);
    expect(lf.stats.tubeTriangles + lf.stats.fanLeafCards * 2, 'Low foliage 总面 = 28（壳卡 only——越下界结构性记档）').toBe(TOTAL_LOW_FOLIAGE);
    expect(lf.stats.flowerCards, 'Low foliage 恒零花卡').toBe(0);
  }, 60000);
});

describe('档间同源账目（发射省略不省略生成——fan 场/葶场/簇表决策档间同源）', () => {
  it('mid/low 的 fans / scapes / clusters / totalHeight 与 high 逐位全等（fan 场生成不读档位——canopy 收割面跨档一致性；rng 六组合恒等 818 锁在 Structure 分件不重复计数循环）；管拓扑派生账 1200 → 384 → 144（Mid 降档〔萱草差分〕/ Low 葶管 only）', () => {
    const high = buildSlot(0);
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      const r = buildSlot(0, level);
      expect(r.stats.fans, `${level} fan 场应与 High 同源`).toEqual(high.stats.fans);
      expect(r.stats.scapes, `${level} 葶场应与 High 同源（候选生成不读档位——Low 侧枝管不发射但 branches 记录恒在）`).toEqual(high.stats.scapes);
      expect(r.stats.clusters, `${level} 簇表应与 High 同源（Low 叶壳 = fan 场驱动的前提）`).toEqual(high.stats.clusters);
      expect(r.stats.totalHeight, `${level} 整株高应与 High 同源`).toBeCloseTo(high.stats.totalHeight, 12);
      expect(r.stats.tubeTriangles, `${level} 管面应 = 发射计划派生值`).toBe(level === 'mid' ? MID_TUBE : LOW_TUBE);
    }
  }, 30000);

  it('Mid ⊂ High（两卡种同掩码 j%2<1 奇偶位 + 花卡全量）：Mid 存活卡 XZ 块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）；Mid/High 卡数比 default 95/135 ≈ 0.70 / foliage 35/63 ≈ 0.56（奇偶位掩码带 + 花卡 42/135 高占比）；Mid 花 = High 花全量（花卡不掩码）', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const high = buildSlot(0, 'high', preset);
      const mid = buildSlot(0, 'mid', preset);
      const highCards = high.stats.fanLeafCards + high.stats.caulineLeafCards + high.stats.bractCards + high.stats.flowerCards;
      const midCards = mid.stats.fanLeafCards + mid.stats.caulineLeafCards + mid.stats.bractCards + mid.stats.flowerCards;
      expect(midCards, `${preset} Mid 应有存活卡`).toBeGreaterThan(0);
      const midXZ = leafCardXZ(mid);
      expect(midXZ.keys).toHaveLength(midCards);
      const highYByKey = new Map(leafCardXZ(high).keys.map((k, i) => [k, leafCardXZ(high).y0[i]!]));
      const missing = midXZ.keys.filter((k) => !highYByKey.has(k));
      expect(missing, `${preset} Mid 卡 XZ 应逐位 ⊂ High（失配 ${missing.length} 张——掩码子集语义）`).toHaveLength(0);
      const offset = midXZ.y0[0]! - highYByKey.get(midXZ.keys[0]!)!;
      for (let i = 0; i < midXZ.keys.length; i++) {
        const dy = midXZ.y0[i]! - highYByKey.get(midXZ.keys[i]!)!;
        if (Math.abs(dy - offset) > 1e-6) {
          expect(dy, `${preset} Mid/High 匹配卡 Y 差应恒为单一贴地平移常量 ${offset}`).toBe(offset);
        }
      }
      const ratio = midCards / highCards;
      if (preset === 'default') {
        expect(ratio, `default Mid/High 卡数比应 ⊂ [0.65, 0.75]（95/135 奇偶位掩码带 + 花卡全量 42——实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.65);
        expect(ratio).toBeLessThanOrEqual(0.75);
        expect(mid.stats.flowerCards, 'default Mid 花卡应 = High 全量 42（花卡不掩码——观花资产花身份 Mid 全量延续）').toBe(high.stats.flowerCards);
        expect(mid.stats.bloomOpenCards, 'default Mid 开相人口应 = High 同值 6').toBe(high.stats.bloomOpenCards);
      } else {
        expect(ratio, `foliage Mid/High 卡数比应 ⊂ [0.50, 0.65]（35/63 掩码带——实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.5);
        expect(ratio).toBeLessThanOrEqual(0.65);
      }
    }
  }, 30000);
});

describe('Low 壳卡（双卡分源壳模式——per fan 交叉双竖壳 ∥ default 花面壳全量；观花资产花面壳草本第二例）', () => {
  it('Low 壳卡 uv 契约：叶壳 v ⊂ fan 叶域 [0.0, 2.97] + u = 横向空间坐标 {0,1}（与 High fan 叶烘焙卡同契约——档间 SDF 同消费）；花面壳 v ⊂ 花域 [7.0, 9.95] + u = 卡心横向锚 s_c = aLeafRand 同值（014.10R——High 花卡同派生源同锚定，signed 实数；开/蕾同域）；aLeafRand 同卡 6 顶点同值（叶壳 ∈ [0,1)）+ aBend 根→尖非降 + 管组恒 0 + 绕向 +1', () => {
    const r = buildSlot(0, 'low', 'default');
    const uv = r.geometry.getAttribute('uv');
    const rand = r.geometry.getAttribute('aLeafRand');
    const bend = r.geometry.getAttribute('aBend');
    const pos = r.geometry.getAttribute('position');
    const nrm = r.geometry.getAttribute('normal');
    const card = r.geometry.groups[1]!;
    const uLayout = [0, 1, 1, 0, 1, 0] as const;
    let domainBad = 0;
    let uBad = 0;
    let bendBad = 0;
    let windingBad = 0;
    let flowerShells = 0;
    let leafShells = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const isFlowerShell = uv.array[base * 2 + 1]! >= 7.0;
      if (isFlowerShell) flowerShells++;
      else leafShells++;
      const cardRand = rand.array[base]!;
      if (!isFlowerShell && (cardRand < 0 || cardRand >= 1)) uBad++;
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        const u = uv.array[(base + k) * 2]!;
        if (isFlowerShell) {
          if (v < 7.0 - 1e-6 || v > 9.95 + 1e-6) domainBad++; // 花面壳 = 花域（开/蕾共用）
          if (Math.abs(u - cardRand) > 1e-9) uBad++; // u = 卡心横向锚 s_c（与 aLeafRand 同值）
        } else {
          if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) domainBad++; // 叶壳 = fan 叶域
          if (Math.abs(u - uLayout[k]) > 1e-9) uBad++; // u = 横向空间坐标
        }
        if (rand.array[base + k]! !== cardRand) uBad++;
      }
      if (bend.array[base]! > bend.array[base + 2]! + 1e-9) bendBad++;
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
        if (dot <= 0.99) windingBad++;
      }
    }
    expect(leafShells, 'Low 叶壳块计数应 = 7 fan × 2 = 14').toBe(LOW_FAN_SHELLS);
    expect(flowerShells, 'Low 花面壳块计数应 = stats.flowerCards = 42').toBe(r.stats.flowerCards);
    expect(flowerShells, '断言面非空防伪（slot-0 Low 花面壳实测 42 全量）').toBe(LOW_FLOWER_SHELLS);
    expect(domainBad, 'Low 壳卡 v 域应双域各归（叶壳 fan 叶域 / 花面壳花域——无域间隙混用）').toBe(0);
    expect(uBad, 'Low 壳卡 u 语义应按域分契（叶 = 横向空间坐标 / 花面壳 = 卡心横向锚）+ aLeafRand 同卡同值').toBe(0);
    expect(bendBad, 'Low 壳卡 aBend 应根→尖非降').toBe(0);
    expect(windingBad, 'Low 壳卡两三角 winding·normal 应恒 +1（014.10 绕向回归锁）').toBe(0);
    const tube = r.geometry.groups[0]!;
    let badZero = 0;
    for (let i = tube.start; i < tube.start + tube.count; i++) {
      if (rand.array[i]! !== 0 || bend.array[i]! !== 0) badZero++;
    }
    expect(badZero, 'Low 管组 aLeafRand/aBend 应恒 0').toBe(0);
  }, 30000);

  it('Low 花面壳 = High 花位同派生源（档间花位一致——零 rng）：Low default 花面壳 XZ 块逐位 ∈ High 花卡集（全量 42/42；壳卡化只换卡幅不换花位——开/蕾缩幅跨档同源）+ **Low 双卡几何互异**（花面壳卡人口差——两卡叶壳同簇同量、花壳 default-only ⇒ position 互异 + foliage 恒零花卡）', () => {
    const low = buildSlot(0, 'low', 'default');
    const lowFoliage = buildSlot(0, 'low', 'foliage');
    const high = buildSlot(0, 'high', 'default');
    // 花域卡 XZ 键提取（v ≥ 7.0）
    const flowerXZ = (result: HemerocallisGeometryResult): Set<string> => {
      const pos = result.geometry.getAttribute('position');
      const uv = result.geometry.getAttribute('uv');
      const card = result.geometry.groups[1]!;
      const keys = new Set<string>();
      for (let base = card.start; base < card.start + card.count; base += 6) {
        if (uv.array[base * 2 + 1]! < 7.0) continue;
        const nums: number[] = [];
        for (let v = 0; v < 6; v++) nums.push(pos.array[(base + v) * 3]!, pos.array[(base + v) * 3 + 2]!);
        keys.add(nums.join(','));
      }
      return keys;
    };
    const lowFlowers = flowerXZ(low);
    const highFlowers = flowerXZ(high);
    expect(lowFlowers.size, 'Low 花面壳 42 应 = High 花卡 42（全量同派生——萱草差分：密蕾串 + 顶位 lowH 保全）').toBe(LOW_FLOWER_SHELLS);
    expect(highFlowers.size, 'High 花卡应为 42（1 卡 = 1 花位）').toBe(HIGH_FLOWER);
    for (const key of lowFlowers) {
      expect(highFlowers.has(key), 'Low 花面壳 XZ 应逐位 ∈ High 花卡集（同派生源零 rng——档间花位一致）').toBe(true);
    }
    expect(low.geometry.getAttribute('position').array, 'Low 双卡 position 应互异（花面壳卡人口差——presetSplitsGeometry 的 Low 侧语义，观花资产花面壳草本第二例）').not.toEqual(
      lowFoliage.geometry.getAttribute('position').array,
    );
    expect(low.stats.flowerCards, 'Low default 花面壳卡应 > 0（橙红花点 + 密蕾串远读承载）').toBeGreaterThan(0);
    expect(lowFoliage.stats.flowerCards, 'Low foliage 恒零花卡').toBe(0);
    expect(low.stats.fanLeafCards, 'Low 双卡叶壳应同簇同量（fan 场不读 preset）').toBe(lowFoliage.stats.fanLeafCards);
  }, 60000);
});

describe('Mid/Low 确定性（同 seed 同档同卡源逐位复现）', () => {
  it('mid/low × 双卡两次构建 position/aBend/aLeafRand 逐位相等、stats 全等（assertBuildDeterminism 承载）', () => {
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      for (const preset of ['default', 'foliage'] as const) {
        const a = buildSlot(0, level, preset);
        const b = buildSlot(0, level, preset);
        assertBuildDeterminism('hemerocallis', {
          attrArrays: {
            position: a.geometry.getAttribute('position').array as ArrayLike<number>,
            aBend: a.geometry.getAttribute('aBend').array as ArrayLike<number>,
            aLeafRand: a.geometry.getAttribute('aLeafRand').array as ArrayLike<number>,
          },
          stats: a.stats,
        }, {
          attrArrays: {
            position: b.geometry.getAttribute('position').array as ArrayLike<number>,
            aBend: b.geometry.getAttribute('aBend').array as ArrayLike<number>,
            aLeafRand: b.geometry.getAttribute('aLeafRand').array as ArrayLike<number>,
          },
          stats: b.stats,
        });
      }
    }
  }, 60000);
});

describe('8 槽 × 3 档 × 双卡横扫（48 组合——结构计数跨槽恒等 ⇒ 全组合同值；herbFamilyHarness 承载：预算带对账〔bandPolicy 按卡分〕/ 组合结构健康 / 档间轮廓连续比率带 / 结构均匀性 / meta 声明面自洽）', () => {
  it(`总面全表基线对账（16 键实测 vs herb-engineering-baseline——期望值唯一源；hemerocallis default 全键 [${TOTAL_HIGH_DEFAULT}, ${TOTAL_MID_DEFAULT}, ${TOTAL_LOW_DEFAULT}] ∥ foliage [${TOTAL_HIGH_FOLIAGE}, ${TOTAL_MID_FOLIAGE}, ${TOTAL_LOW_FOLIAGE}]；High default 1470 ⊂ 草本带 ≤ 2000 带内〔管面 1200 主导〕，Mid 574 ⊆ [400, 600] / Low 256 ⊆ [130, 300] 带内；foliage 126/70/28 measured-only 越下界记档）+ 每组合每档 assertSweepComboHealth（恰 2 组 + 组账守恒 + minY 贴地 + 法线有限）+ 档间比率带（assertSpanRatioBandAgainstBaseline）+ 结构均匀性（assertStructuralUniformityAgainstBaseline）；meta.triangleCount = ${META_TRIANGLE_COUNT}（Step 3a 实测常量——入口对账归 3c）`, () => {
    const combos: string[] = [];
    const measuredTotals: HerbTotalsMap = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage'] as const) {
        const key = `${slot}/${preset}`;
        const row: [number, number, number] = [0, 0, 0];
        const spans = {} as Record<ProceduralLevel, { xz: number; y: number; minY: number }>;
        for (const level of LEVELS) {
          const r = buildSlot(slot, level, preset);
          const cardTris = r.geometry.groups[1]!.count / 3;
          row[LEVELS.indexOf(level)] = r.stats.tubeTriangles + cardTris;
          const nrm = r.geometry.getAttribute('normal');
          let nonFinite = 0;
          for (let i = 0; i < nrm.array.length; i++) if (!Number.isFinite(nrm.array[i])) nonFinite++;
          spans[level] = spanOf(r);
          assertSweepComboHealth({
            tag: `${key} ${level}/${preset}`,
            groupCount: r.geometry.groups.length,
            group0MaterialIndex: r.geometry.groups[0]!.materialIndex,
            group1MaterialIndex: r.geometry.groups[1]!.materialIndex,
            group0Tris: r.geometry.groups[0]!.count / 3,
            tubeTris: r.stats.tubeTriangles,
            group1Tris: cardTris,
            cardCount: r.stats.fanLeafCards + r.stats.caulineLeafCards + r.stats.bractCards + r.stats.flowerCards,
            minY: spans[level]!.minY,
            nonFiniteNormals: nonFinite,
          });
        }
        measuredTotals[key] = row;
        combos.push(key);
        // 档间轮廓连续（比率带——档间身份一致「同一丛远近都是那丛」；Low 壳卡吞并
        // 代表域 + 全量花面壳的 ±外探属设计带）
        assertSpanRatioBandAgainstBaseline('hemerocallis', { high: spans.high!, mid: spans.mid!, low: spans.low! }, key);
      }
    }
    expect(combos, '横扫断言面非空（8 槽 × 双卡 16 组合每组合均已断言）').toHaveLength(16);
    assertStructuralUniformityAgainstBaseline('hemerocallis', measuredTotals);
    assertTriSweepAgainstBaseline('hemerocallis', measuredTotals, META_TRIANGLE_COUNT);
  }, 300000);
});
