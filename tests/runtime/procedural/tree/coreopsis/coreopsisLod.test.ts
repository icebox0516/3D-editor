/**
 * tests/runtime/procedural/tree/coreopsis/coreopsisLod.test.ts —— 金鸡菊
 * LOD 三档几何不变量测试（T015.8 Step 3a——分件组织对称 miscanthus/hosta Lod
 * 先例；**族级断言走 herbFamilyHarness（T015.1h）**〔D49 #4：预算带 / 档间
 * 比率带 / 结构均匀性 / 组合健康 / meta 声明面由 harness 承载（期望值唯一源
 * = herb-engineering-baseline.json coreopsis 行——本 Step 实测回填），本件
 * 保留金鸡菊档间资产语义面〕）。本地快照 = Step 3a 探针实测 2026-10-28；
 * 规范种子 morphSeedOf。**入口 meta 不 import 对账**（材质模块 3b 并行交付
 * ——metaTriangleCount 以 Step 3a 实测常量消费，入口对账归入口测试件）。
 *
 * **LOD 发射计划（coreopsisGeometry 模块头——档位只改「发射」，骨架/fan/
 * 叶位/葶位/头状花卡候选决策与 rng 消费序全档同源；金鸡菊差分④）**：High =
 * 全结构（缺省档 **440** = fan 30×2 60 + 茎生叶 20×2 40 + 花卡 10×2 20 +
 * 葶管 10×32 320——**Step 1 预估 360-440 带内上段逐位对齐**；管面主导构型
 * 320）；Mid = **fan 掩码 ordinal%6<5 保 25/30 + 花卡 20 全量**（观花资产
 * 花卡不掩码判例——hosta/hyl/misc 沿承）+ 茎生叶 40 全量 + **管拓扑不降**
 * ⇒ **Mid default 430 ⊂ [400, 600] 带内**（**掩码带内判定记档**：全量 440
 * 亦 ⊂ 带内下段〔Step 2「下段直配」候选〕，取 25/30 温和掩码 = 族 Mid 几何
 * 降质惯例〔存活卡 ⊂ High——七先例 Mid 全掩码端〕+ 带中段稳健余量〔floor
 * 400 上 30〕；Step 2「掩码 24-28 卡 → 424-432」带内兑现 25 卡 430）；Low =
 * **管降档 band 上界地板驱动**（full 管 320 + 壳 40 = 360 **越 Low 上界
 * 300 band 违约 ⇒ 降档必选**——misc band 上界驱动先例同型第二例〔vs zeph/
 * oph/hyl band 下界地板 full 保位的反向判定制〕；radial 4 = profile 原值
 * 已 = 族圆度下限〔无径向降档空间〕⇒ **隔站 2 为唯一降档杠杆**（segs 4 →
 * 5 站 → 3 站 = 2 段 = 16 面/管 × 10 = **160**）+ per fan 交叉双竖壳卡
 * 5×2×2 = 20（族 Low 语言 hx 基壳惯例）+ **金黄花面壳全量 10×2 = 20**
 * （金黄花面壳远读承载——观花资产判例；真实头状花卡位姿零重派生）⇒
 * **Low default 200 ⊂ [130, 300] 带内**、与 foliage Low 20 互异（金黄花
 * 面壳——观花资产 Low 双卡几何互异草本第八例）；foliage 三档 = fan only
 * （60/50/20——标准型管面恒 0，越带 measured-only 第八例）。
 *
 * **档间轮廓连续实测带（Step 3a 探针 2026-10-28——16 组合双卡分置带，成员行
 * 回填）**：Mid/High span 比 xz ∥ y ⊆ [0.845, 1.000]（default [0.877,
 * 1.000] + foliage 掩码带低沿 0.845——fan 掩码 25/30 + 花卡全量 + 管三档
 * 同高 ⇒ Mid 不涨出 High）；Low/High 高比 ⊆ [1.012, 1.501]（default
 * [1.012, 1.021] 管降档保末站同高 + 金黄花面壳全量顶位 / **foliage [1.044,
 * 1.501] 开展叶丛 fan 3D 半径壳顶上探叶弦区**——familyEnvelope lowH 机械
 * 外扩至 1.51 的根据〔misc/hosta 先例同款〕）；宽比 ⊆ [1.037, 1.384]
 * （fan 壳 hx×1.4 宽幅 + 正交位径向外沿吞并——族 hx 基壳惯例；foliage 纯
 * 叶丛壳宽侧 [1.037, 1.384]）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildCoreopsisGeometry 三档 × 双卡）：
 * - High 逐位不动：三缺省调用 = 显式 'high' + 'default' 逐位相等；slot-0
 *   三档 × 双卡分项快照（440/60/430/50/200/20 + 卡分项账 + 蕾态人口）；
 * - 档间同源账目：mid/low 的 fans/scapes/clusters/totalHeight 与 high 逐位
 *   全等（场生成不读档位）；**管拓扑派生账 320 → 320 → 160（default）∥
 *   0 恒（foliage）——assertTubeTopologyAgainstBaseline 数值锁**；
 * - Mid ⊂ High：Mid 卡 XZ 块逐位 ∈ High + Mid/High 卡数比 55/60 ≈ 0.917
 *   （default）/ 25/30 ≈ 0.833（foliage）；**Mid 花卡 = High 花卡全量恒等
 *   10**（花卡不掩码——观花资产判例）+ Mid fan 25（ordinal%6<5 掩码）+
 *   Mid 茎生叶 20 全量；
 * - Low 壳卡账目：fan 壳 = 5 fan × 2 = 10（fan 叶域 v——档间 SDF 同消费）
 *   + **金黄花面壳全量 10**（真实头状花卡位姿零重派生）+ 管面 160（band
 *   上界地板驱动降档）；**Low 双卡几何互异**（金黄花面壳——default 200 vs
 *   foliage 20）+ foliage 恒零花面壳 + 壳卡 uv 契约 + 壳卡绕向 +1 + 壳卡
 *   恒 ⊂ High bbox（档间轮廓连续）；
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
import { buildCoreopsisGeometry } from '../../../../../src/runtime/procedural/tree/coreopsis/coreopsisGeometry';
import type { CoreopsisGeometryResult } from '../../../../../src/runtime/procedural/tree/coreopsis/coreopsisGeometry';
import { COREOPSIS_SHAPE_PROFILES } from '../../../../../src/runtime/procedural/tree/coreopsis/coreopsisShapeProfile';
import type { CoreopsisCardPresetId } from '../../../../../src/runtime/procedural/tree/coreopsis/coreopsisShapeProfile';
import { createGeometryTracker, leafCardXZ, spanOf } from '../../../../support/procedural-tree/geometryHarness';
import {
  assertBuildDeterminism,
  assertSpanRatioBandAgainstBaseline,
  assertStructuralUniformityAgainstBaseline,
  assertSweepComboHealth,
  assertTriSweepAgainstBaseline,
  assertTubeTopologyAgainstBaseline,
} from '../../../../support/procedural-tree/herbFamilyHarness';
import type { HerbTotalsMap } from '../../../../support/procedural-tree/herbFamilyHarness';

const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
const ASSET_ID = 'asset_herb_coreopsis';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** 资产入口 meta.triangleCount 记档值（Step 3a 实测誊写 = slot-0 High default
 *  ——入口文件对账归入口测试件〔材质 3b 并行交付，本件不 import 入口〕） */
const META_TRIANGLE_COUNT = 440;
/** slot-0 三档 × 双卡分项快照（Step 3a 探针实测 2026-10-28——结构计数类跨槽
 *  恒等 ⇒ 48 组合同值） */
const HIGH_TUBE = 320; // 10 管 × radial 4 × segs 4 × 2（细葶圆度档 = 族圆度下限）
const HIGH_FAN = 30;
const HIGH_CAULINE = 20;
const HIGH_HEAD = 10;
const BUD_POP_HIGH = 4; // 蕾-开 posHash 门人口（High default——同 seed 确定性）
const TOTAL_HIGH_DEFAULT = 440;
const TOTAL_HIGH_FOLIAGE = 60;
const MID_TUBE = 320; // 管拓扑不降（Mid 430 带内——降管无预算对价）
const MID_FAN = 25; // ordinal%6<5 → 25/30 保 5/6（每 fan 恰去 1 叶、去位逐 fan 错开）
const TOTAL_MID_DEFAULT = 430; // 25×2 + 茎生叶 40 + 花卡 20 + 管 320 ⊂ [400, 600] 带内
const TOTAL_MID_FOLIAGE = 50;
const LOW_TUBE = 160; // radial 4 原值（族圆度下限）× 隔站 2 = 16 面/管 × 10（band 上界地板驱动降档同型第二例）
const LOW_FAN_SHELLS = 10; // 5 fan × 交叉双竖壳 2
const LOW_HEAD_SHELLS = 10; // 金黄花面壳全量（真实头状花卡位姿零重派生——金黄花层远读）
const BUD_POP_LOW = 4; // 蕾-开门人口（壳全量 ⇒ 同 High）
const TOTAL_LOW_DEFAULT = 200; // ⊆ [130, 300] 带内
const TOTAL_LOW_FOLIAGE = 20;

const { track, disposeAll } = createGeometryTracker<CoreopsisGeometryResult>();

function buildSlot(
  slot: number,
  level: ProceduralLevel = 'high',
  preset: CoreopsisCardPresetId = 'default',
): CoreopsisGeometryResult {
  return track(
    buildCoreopsisGeometry(
      mulberry32(morphSeedOf(ASSET_ID, slot)),
      COREOPSIS_SHAPE_PROFILES[Math.min(slot, COREOPSIS_SHAPE_PROFILES.length - 1)]!,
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
    const a = track(buildCoreopsisGeometry(mulberry32(SEED0)));
    const b = buildSlot(0, 'high', 'default');
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
    expect(a.geometry.getAttribute('aLeafRand').array).toEqual(b.geometry.getAttribute('aLeafRand').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`slot-0 三档 × 双卡分项快照：High default = 管 ${HIGH_TUBE} + fan ${HIGH_FAN}/茎生叶 ${HIGH_CAULINE}/花卡 ${HIGH_HEAD}（蕾态 ${BUD_POP_HIGH}）（总面 ${TOTAL_HIGH_DEFAULT}——Step 1 预估 360-440 带内上段逐位对齐）∥ foliage ${TOTAL_HIGH_FOLIAGE}（fan 30 恒全 + 管恒 0——标准型总面互异）；Mid default ${TOTAL_MID_DEFAULT}（管 ${MID_TUBE} 不降 + fan ${MID_FAN} 掩码 + 茎生叶/花卡全量——**⊂ [400, 600] 带内**：掩码带内判定记档 + Step 2「掩码 24-28 → 424-432」带内兑现）∥ foliage ${TOTAL_MID_FOLIAGE}（越下界 measured-only 第八例）；Low default ${TOTAL_LOW_DEFAULT}（**管降档 ${LOW_TUBE}——band 上界地板驱动同型第二例**〔full 320 + 壳 40 = 360 越上界 300；隔站为唯一降档杠杆——radial 4 原值已族下限〕+ fan 壳 ${LOW_FAN_SHELLS} + 金黄花面壳全量 ${LOW_HEAD_SHELLS}）∥ foliage ${TOTAL_LOW_FOLIAGE}`, () => {
    const hd = buildSlot(0, 'high', 'default');
    const hf = buildSlot(0, 'high', 'foliage');
    const md = buildSlot(0, 'mid', 'default');
    const mf = buildSlot(0, 'mid', 'foliage');
    const ld = buildSlot(0, 'low', 'default');
    const lf = buildSlot(0, 'low', 'foliage');
    expect(hd.stats.tubeTriangles).toBe(HIGH_TUBE);
    expect(hd.stats.fanLeafCards).toBe(HIGH_FAN);
    expect(hd.stats.caulineLeafCards).toBe(HIGH_CAULINE);
    expect(hd.stats.headCards).toBe(HIGH_HEAD);
    expect(hd.stats.budCards, '蕾态人口 = High 全量 4（posHash 门与档位无关——候选生成同源）').toBe(BUD_POP_HIGH);
    expect(hd.stats.tubeTriangles + (HIGH_FAN + HIGH_CAULINE + HIGH_HEAD) * 2, 'High default 总面 = 440 ⊂ 草本带 ≤ 2000（Step 1 预估 360-440 带内上段逐位对齐——管面主导构型 320 + 三域卡面 120）').toBe(TOTAL_HIGH_DEFAULT);
    expect(hf.stats.tubeTriangles + hf.stats.fanLeafCards * 2, 'High foliage 总面 = 60（标准型管面恒 0——fan 卡面 only）').toBe(TOTAL_HIGH_FOLIAGE);
    expect(md.stats.tubeTriangles, 'Mid 管拓扑不降 = 320（Mid 430 带内——降管无预算对价仅损细葶圆度）').toBe(MID_TUBE);
    expect(md.stats.fanLeafCards, 'Mid fan = ordinal%6<5 保 5/6 = 25/30（每 fan 恰去 1 叶、去位逐 fan 错开——(100i+j)%6 周期错位；全量 440 亦带内的掩码带内判定记档取温和掩码 = 族 Mid 几何降质惯例）').toBe(MID_FAN);
    expect(md.stats.caulineLeafCards, 'Mid 茎生叶 = 全量 20（低着位近葶细卡不掩码）').toBe(HIGH_CAULINE);
    expect(md.stats.headCards, 'Mid 花卡 = High 花卡全量恒等 10（花卡不掩码——观花资产判例：金黄花层 Mid 延续）').toBe(HIGH_HEAD);
    expect(md.stats.budCards, 'Mid 蕾态人口 = 4（花卡全量 ⇒ 门人口同 High）').toBe(BUD_POP_HIGH);
    expect(md.stats.tubeTriangles + (MID_FAN + HIGH_CAULINE + HIGH_HEAD) * 2, 'Mid default 总面 = 430 ⊂ [400, 600] 带内（掩码带内收口——Step 2「掩码 24-28 → 424-432」带内兑现 25 卡）').toBe(TOTAL_MID_DEFAULT);
    expect(mf.stats.tubeTriangles + mf.stats.fanLeafCards * 2, 'Mid foliage 总面 = 50（越下界结构性记档——标准型管面恒 0 第八例）').toBe(TOTAL_MID_FOLIAGE);
    expect(mf.stats.headCards, 'Mid foliage 恒零花卡（葶系统全链关闭跨档）').toBe(0);
    expect(ld.stats.tubeTriangles, 'Low 管面 = 160（**band 上界地板驱动降档同型第二例**：full 320 + 壳 40 = 360 越上界 300 band 违约 ⇒ 降档必选——radial 4 原值已族圆度下限 ⇒ 隔站 2 为唯一降档杠杆〔segs 4 → 3 站 = 2 段 = 16 面/管 × 10〕；vs zeph/oph/hyl 下界地板 full 保位的反向判定制）').toBe(LOW_TUBE);
    expect(ld.stats.fanLeafCards, 'Low fan 壳 = 5 fan × 交叉双竖壳 2 = 10').toBe(LOW_FAN_SHELLS);
    expect(ld.stats.headCards, 'Low 金黄花面壳 = 全量 10（真实头状花卡位姿零重派生——金黄花层远读承载；观花资产判例）').toBe(LOW_HEAD_SHELLS);
    expect(ld.stats.budCards, 'Low 蕾态人口 = 4（花面壳全量 ⇒ 同 High）').toBe(BUD_POP_LOW);
    expect(ld.stats.tubeTriangles + ld.stats.fanLeafCards * 2 + ld.stats.headCards * 2, 'Low default 总面 = 200 ⊂ 草本带 [130, 300] 带内').toBe(TOTAL_LOW_DEFAULT);
    expect(lf.stats.tubeTriangles + lf.stats.fanLeafCards * 2, 'Low foliage 总面 = 20（越下界 measured-only——标准型第八例）').toBe(TOTAL_LOW_FOLIAGE);
    expect(lf.stats.headCards, 'Low foliage 恒零金黄花面壳（葶系统全链关闭跨档）').toBe(0);
  }, 60000);
});

describe('档间同源账目（发射省略不省略生成——场/簇表决策档间同源；管拓扑 default 320 → 320 → 160 ∥ foliage 恒 0）', () => {
  it(`mid/low 的 fans / scapes / clusters / totalHeight 与 high 逐位全等（场生成不读档位——canopy 收割面跨档一致性；rng 六组合恒等 397 锁在 Structure 分件不重复计数循环）；管拓扑派生账 default 320 → 320 → 160（**Mid 不降 + Low band 上界地板驱动降档**）+ foliage 恒 0（标准型——assertTubeTopologyAgainstBaseline 数值锁）`, () => {
    const high = buildSlot(0);
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      const r = buildSlot(0, level);
      expect(r.stats.fans, `${level} fan 场应与 High 同源`).toEqual(high.stats.fans);
      expect(r.stats.scapes, `${level} 葶场应与 High 同源（候选生成不读档位）`).toEqual(high.stats.scapes);
      expect(r.stats.clusters, `${level} 簇表应与 High 同源（Low fan 壳 = fan 场驱动的前提）`).toEqual(high.stats.clusters);
      expect(r.stats.totalHeight, `${level} 整株高应与 High 同源`).toBeCloseTo(high.stats.totalHeight, 12);
    }
    // 管拓扑 per-preset 三档 + default High 跨槽（herbFamilyHarness 数值锁——
    // 管读 preset：foliage 恒 0 属数值锁）
    const tubeTrisByPreset = {
      default: { high: 0, mid: 0, low: 0 },
      foliage: { high: 0, mid: 0, low: 0 },
    } as Record<string, { high: number; mid: number; low: number }>;
    const tubeHighBySlot: number[] = [];
    for (const preset of ['default', 'foliage'] as const) {
      for (const level of LEVELS) {
        tubeTrisByPreset[preset]![level] = buildSlot(0, level, preset).stats.tubeTriangles;
      }
    }
    for (let slot = 0; slot < 8; slot++) tubeHighBySlot.push(buildSlot(slot, 'high', 'default').stats.tubeTriangles);
    assertTubeTopologyAgainstBaseline('coreopsis', tubeTrisByPreset, tubeHighBySlot);
    expect(tubeTrisByPreset.default, 'default 管拓扑派生账 = 320 → 320 → 160（Mid 不降 + Low 降档〔隔站唯一杠杆〕）').toEqual({ high: 320, mid: 320, low: 160 });
    expect(tubeTrisByPreset.foliage, 'foliage 管面应三档恒 0（标准型管随葶系统关）').toEqual({ high: 0, mid: 0, low: 0 });
  }, 120000);

  it('Mid ⊂ High（fan ordinal%6<5 掩码 + 茎生叶/花卡全量）：Mid 存活卡 XZ 块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）；Mid/High 卡数比 default 55/60 ≈ 0.917 / foliage 25/30 ≈ 0.833；Mid 花卡 = High 花卡全量（花卡不掩码）+ Mid fan 25（ordinal%6<5）+ Mid 茎生叶 20 全量', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const high = buildSlot(0, 'high', preset);
      const mid = buildSlot(0, 'mid', preset);
      const highCards = high.stats.fanLeafCards + high.stats.caulineLeafCards + high.stats.headCards;
      const midCards = mid.stats.fanLeafCards + mid.stats.caulineLeafCards + mid.stats.headCards;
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
        expect(ratio, `default Mid/High 卡数比应 ⊂ [0.90, 0.93]（55/60——fan 25 + 茎生叶 20 + 花卡 10 全量，实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.9);
        expect(ratio).toBeLessThanOrEqual(0.93);
        expect(mid.stats.headCards, 'default Mid 花卡应 = High 全量 10（花卡不掩码——观花资产判例）').toBe(high.stats.headCards);
        expect(mid.stats.caulineLeafCards, 'default Mid 茎生叶应 = High 全量 20（近葶细卡不掩码）').toBe(high.stats.caulineLeafCards);
      } else {
        expect(ratio, `foliage Mid/High 卡数比应 ≈ 0.833（25/30 掩码带——实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.82);
        expect(ratio).toBeLessThanOrEqual(0.85);
      }
    }
  }, 60000);
});

describe('Low 壳卡（双卡分源壳模式——per fan 交叉双竖壳 ∥ 金黄花面壳全量 ∥ 管降档 160；金黄花面壳真实位姿零重派生）', () => {
  it('Low 壳卡 uv 契约：fan 壳 v ⊂ fan 叶域 [0.0, 2.97]（10 块——u = 横向空间坐标 {0,1}，与 High fan 烘焙卡同契约——档间 SDF 同消费）+ 金黄花面壳 v ⊂ 头状花卡域 [7.0, 9.95]（10 块——u = 横向空间坐标，整头器官大卡位点阵语义）+ aLeafRand 同卡 6 顶点同值 ∈ [0,1) + aBend 根→尖非降 + 管组恒 0 + 绕向 +1', () => {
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
    let shells = 0;
    let fanShells = 0;
    let headShells = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      shells++;
      const vRoot = uv.array[base * 2 + 1]!;
      const isHead = vRoot >= 7.0;
      if (isHead) {
        headShells++;
      } else {
        fanShells++;
      }
      const cardRand = rand.array[base]!;
      if (cardRand < 0 || cardRand >= 1) uBad++; // 壳卡 posHash ∈ [0,1)
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        const u = uv.array[(base + k) * 2]!;
        if (isHead) {
          if (v < 7.0 - 1e-6 || v > 9.95 + 1e-6) domainBad++; // 金黄花面壳 = 头状花卡域
        } else {
          if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) domainBad++; // fan 壳 = fan 叶域
        }
        if (Math.abs(u - uLayout[k]) > 1e-9) uBad++; // u = 横向空间坐标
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
    expect(shells, 'Low 壳卡块计数应 = fan 壳 10 + 金黄花面壳 10 = 20').toBe(LOW_FAN_SHELLS + LOW_HEAD_SHELLS);
    expect(fanShells, 'Low fan 壳应 = 5 fan × 2').toBe(LOW_FAN_SHELLS);
    expect(headShells, 'Low 金黄花面壳应 = 10（全量——金黄花层远读承载）').toBe(LOW_HEAD_SHELLS);
    expect(domainBad, 'Low 壳卡 v 域应二分 ⊂ fan 叶域 ∥ 头状花卡域').toBe(0);
    expect(uBad, 'Low 壳卡 u 语义应 = 横向空间坐标 + aLeafRand 同卡同值').toBe(0);
    expect(bendBad, 'Low 壳卡 aBend 应根→尖非降').toBe(0);
    expect(windingBad, 'Low 壳卡两三角 winding·normal 应恒 +1（014.10 绕向回归锁）').toBe(0);
    const tube = r.geometry.groups[0]!;
    let badZero = 0;
    for (let i = tube.start; i < tube.start + tube.count; i++) {
      if (rand.array[i]! !== 0 || bend.array[i]! !== 0) badZero++;
    }
    expect(badZero, 'Low 管组 aLeafRand/aBend 应恒 0').toBe(0);
  }, 30000);

  it('Low 金黄花面壳位姿零重派生（档间位姿一致）：Low 花面壳 XZ 块逐位 ∈ High 花卡集（真实头状花卡位姿全量——非壳卡重造；Y 差 = 单一贴地平移常量）+ 蕾-开门人口同 High 全量', () => {
    const high = buildSlot(0, 'high', 'default');
    const low = buildSlot(0, 'low', 'default');
    const headXZ = (r: CoreopsisGeometryResult): { keys: string[]; y0: number[] } => {
      const card = r.geometry.groups[1]!;
      const pos = r.geometry.getAttribute('position');
      const uv = r.geometry.getAttribute('uv');
      const keys: string[] = [];
      const y0: number[] = [];
      for (let base = card.start; base < card.start + card.count; base += 6) {
        if (uv.array[base * 2 + 1]! < 7.0) continue;
        const nums: number[] = [];
        for (let v = 0; v < 6; v++) nums.push(pos.array[(base + v) * 3]!, pos.array[(base + v) * 3 + 2]!);
        keys.push(nums.join(','));
        y0.push(pos.array[base * 3 + 1]!);
      }
      return { keys, y0 };
    };
    const hi = headXZ(high);
    const lo = headXZ(low);
    expect(hi.keys, 'High 花卡块应 = 10').toHaveLength(HIGH_HEAD);
    expect(lo.keys, 'Low 金黄花面壳块应 = 10（全量）').toHaveLength(LOW_HEAD_SHELLS);
    const hiSet = new Set(hi.keys);
    expect(lo.keys.filter((k) => !hiSet.has(k)), 'Low 金黄花面壳 XZ 应逐位 ⊂ High 花卡集（真实位姿零重派生——整头大卡端全量）').toHaveLength(0);
    expect(low.stats.budCards, 'Low 蕾-开门人口 = High 全量（花面壳全量 ⇒ 门人口同源）').toBe(high.stats.budCards);
  }, 60000);

  it('Low 双卡几何互异 = 金黄花面壳差（观花资产 Low 互异草本第八例——default 管降档 160 + fan 壳 10 + 金黄花面壳 10 vs foliage fan 壳 only 10）：两卡 fan 壳同簇同量（fan 场不读 preset）+ 管组人口差（default 160 / foliage 0——标准型）+ position 互异', () => {
    const low = buildSlot(0, 'low', 'default');
    const lowFoliage = buildSlot(0, 'low', 'foliage');
    expect(low.stats.tubeTriangles, 'Low default 管面 = 160（band 上界地板驱动降档）').toBe(LOW_TUBE);
    expect(lowFoliage.stats.tubeTriangles, 'Low foliage 管面应恒 0（标准型——管组空 count 0 组仍在）').toBe(0);
    expect(low.geometry.groups, 'Low default 应恰 2 组').toHaveLength(2);
    expect(lowFoliage.geometry.groups, 'Low foliage 应恰 2 组').toHaveLength(2);
    expect(low.stats.fanLeafCards, 'Low 双卡 fan 壳应同簇同量（fan 场不读 preset）').toBe(lowFoliage.stats.fanLeafCards);
    expect(
      low.geometry.getAttribute('position').array.length !== (lowFoliage.geometry.getAttribute('position').array as ArrayLike<number>).length ||
        !arraysEqual(
          low.geometry.getAttribute('position').array as ArrayLike<number>,
          lowFoliage.geometry.getAttribute('position').array as ArrayLike<number>,
        ),
      'Low 双卡 position 应互异（金黄花面壳 10 + 管面 160 的卡差位——presetSplitsGeometry 的 Low 侧语义，观花资产草本第八例）',
    ).toBe(true);
    expect(low.stats.headCards, 'Low default 金黄花面壳 10 vs foliage 恒 0（花面壳的卡差位）').toBe(LOW_HEAD_SHELLS);
    expect(lowFoliage.stats.headCards, 'Low foliage 恒零金黄花面壳').toBe(0);
  }, 60000);

  it('Low 壳卡恒 ⊂ High bbox（档间轮廓连续——管降档保末站同高 + 金黄花面壳全量顶位：Y 方向不涨出 High 顶）', () => {
    const high = buildSlot(0, 'high', 'default');
    const low = buildSlot(0, 'low', 'default');
    const hs = spanOf(high);
    const ls = spanOf(low);
    expect(ls.y, `Low 总高 ${ls.y.toFixed(4)} 应 ≤ High 总高 ${hs.y.toFixed(4)} × 1.05（管降档保末站 + 花面壳顶位——Y 轮廓连续）`).toBeLessThanOrEqual(hs.y * 1.05);
    expect(ls.y, 'Low 总高应 ≥ High 总高 × 0.95（不塌陷）').toBeGreaterThanOrEqual(hs.y * 0.95);
  }, 60000);
});

/** 数组逐位相等工具（双卡互异判定的互补面） */
function arraysEqual(a: ArrayLike<number>, b: ArrayLike<number>): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}

describe('Mid/Low 确定性（同 seed 同档同卡源逐位复现）', () => {
  it('mid/low × 双卡两次构建 position/aBend/aLeafRand 逐位相等、stats 全等（assertBuildDeterminism 承载）', () => {
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      for (const preset of ['default', 'foliage'] as const) {
        const a = buildSlot(0, level, preset);
        const b = buildSlot(0, level, preset);
        assertBuildDeterminism('coreopsis', {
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

describe('8 槽 × 3 档 × 双卡横扫（48 组合——结构计数跨槽恒等 ⇒ 全组合同值；herbFamilyHarness 承载：预算带对账〔bandPolicy 按卡分——default band ∥ foliage measured-only〕/ 组合结构健康 / 档间轮廓连续比率带 / 结构均匀性 / meta 声明面自洽）', () => {
  it(`总面全表基线对账（16 键实测 vs herb-engineering-baseline——期望值唯一源；coreopsis default 全键 [${TOTAL_HIGH_DEFAULT}, ${TOTAL_MID_DEFAULT}, ${TOTAL_LOW_DEFAULT}] ∥ foliage [${TOTAL_HIGH_FOLIAGE}, ${TOTAL_MID_FOLIAGE}, ${TOTAL_LOW_FOLIAGE}]；High default 440 ⊂ 草本带 ≤ 2000（Step 1 预估 360-440 带内上段逐位对齐），Mid default 430 ⊆ [400, 600] 带内（掩码带内收口）/ Low default 200 ⊆ [130, 300] 带内（管降档 band 上界地板驱动同型第二例）；foliage 60/50/20 越带 measured-only 第八例）+ 每组合每档 assertSweepComboHealth（恰 2 组 + 组账守恒 + minY 贴地 + 法线有限）+ 档间比率带（assertSpanRatioBandAgainstBaseline）+ 结构均匀性（assertStructuralUniformityAgainstBaseline）；meta.triangleCount = ${META_TRIANGLE_COUNT}（Step 3a 实测常量——入口对账归入口测试件）`, () => {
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
            cardCount: r.stats.fanLeafCards + r.stats.caulineLeafCards + r.stats.headCards,
            minY: spans[level]!.minY,
            nonFiniteNormals: nonFinite,
          });
        }
        measuredTotals[key] = row;
        combos.push(key);
        // 档间轮廓连续（比率带——档间身份一致「同一丛远近都是那丛」；管降档保
        // 末站 + 金黄花面壳全量顶位 + hx 基壳宽幅吞并 fan 真实水平外沿）
        assertSpanRatioBandAgainstBaseline('coreopsis', { high: spans.high!, mid: spans.mid!, low: spans.low! }, key);
      }
    }
    expect(combos, '横扫断言面非空（8 槽 × 双卡 16 组合每组合均已断言）').toHaveLength(16);
    assertStructuralUniformityAgainstBaseline('coreopsis', measuredTotals);
    assertTriSweepAgainstBaseline('coreopsis', measuredTotals, META_TRIANGLE_COUNT);
  }, 300000);
});
