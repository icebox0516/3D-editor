/**
 * tests/runtime/procedural/tree/cosmos/cosmosLod.test.ts —— 波斯菊 LOD 三档
 * 几何不变量测试（T015.9 Step 3a 恢复轮——分件组织对称 coreopsis Lod 先例；
 * **族级断言走 herbFamilyHarness（T015.1h）**〔D49 #4：预算带 / 档间比率带 /
 * 结构均匀性 / 组合健康 / meta 声明面由 harness 承载（期望值唯一源 =
 * herb-engineering-baseline.json cosmos 行——本 Step 实测回填），本件保留
 * 波斯菊档间资产语义面〕）。本地快照 = Step 3a 冻结账目（cosmosGeometry
 * 模块头拓扑预算——2026-10-29 探针对账）；规范种子 morphSeedOf。**入口 meta
 * 不 import 对账**（材质模块 3b 并行交付——metaTriangleCount 以冻结账目常量
 * 消费，入口对账归入口测试件）。
 *
 * **LOD 发射计划（cosmosGeometry 模块头——档位只改「发射」，骨架/茎位/分枝/
 * 叶位/头状花卡候选决策与 rng 消费序全档同源；秋英差分⑤）**：High = 全结构
 * （缺省档 **336** = 茎生叶 48×2 96 + 花卡 8×2 16 + 主茎管 160 + 分枝管
 * 64——**Step 2 预估 336 逐位对齐**；管面主导构型 224/336 ≈ 67%——多茎
 * 分枝竖线群）；Mid = **茎生叶温和掩码 ordinal%4<3 保 36/48** + 花卡 16
 * 全量〔观花资产花卡不掩码判例〕+ 管不降 ⇒ **Mid default 312 越 Mid 下界
 * 400 → measured-only 记档**（Step 1 裁定 6 预授权越下界端——细裂掩码构型
 * 带：掩码只减不增 ⇒ 任何掩码档恒 < 400 全量 336，**measured-only 唯一解**
 * 〔coreopsis「双可行取掩码型」判例的对偶端——oph 300/hosta 396/zeph 198
 * 先例第四型〕；仍取温和掩码 = 族 Mid 几何降质惯例〔存活卡 ⊂ High〕）；
 * Low = **主茎 full 站点 160**（band 地板判定制——隔站 96 + 壳 32 = 128 <
 * 130 族带下界违约否决 + 4 主茎竖线骨架剪影连续双否决〔zeph/oph/hyl full
 * 站点保位同判第四例〕）+ **分枝管不发射**（hem 侧枝管 Low 不发射先例——
 * 短枝 Low 视距亚像素）+ per 茎交叉双竖茎叶柱壳 4×2×2 = 16 + **粉白花面壳
 * 全量 8×2 = 16**（粉白花层远读身份轴全量不可掩码——观花资产判例；真实
 * 头状花卡位姿零重派生）⇒ **Low default 192 ⊂ [130, 300] 带内**；**foliage
 * （scapeClosesAtAlt 例外行第二例——花序层关闭型 + 主茎管保留）= 主茎管
 * 160 恒 + 茎生叶 only：High 256 / Mid 掩码 36×2 = 72 + 160 = 232 越 Mid
 * 下界 measured-only / **Low 160 + 茎叶柱壳 16 = 176 ⊂ [130, 300] 带内
 * ——foliage Low band 第二例**（hyl 216 首例后管面保留型 foliage 的结构性
 * 落带；bandPolicy.foliage.low = band 第二例）**；管面两卡主茎恒 160
 * （例外行第二例——vs hyl 恒 200 族内第二例；分枝管 default 64 → Low 0 /
 * foliage 恒 0 的双层管差分）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildCosmosGeometry 三档 × 双卡）：
 * - High 逐位不动：三缺省调用 = 显式 'high' + 'default' 逐位相等；slot-0
 *   三档 × 双卡分项快照（336/256/312/232/192/176 + 卡分项账 + 蕾态人口）；
 * - 档间同源账目：mid/low 的 scapes/clusters/totalHeight 与 high 逐位全等
 *   （场生成不读档位）；**管拓扑派生账 default 224 → 224 → 160（主茎
 *   160 恒 + Low 分枝不发射）∥ foliage 恒 160（例外行）——
 *   assertTubeTopologyAgainstBaseline 数值锁**；
 * - Mid ⊂ High：Mid 卡 XZ 块逐位 ∈ High + Mid/High 卡数比 44/56 ≈ 0.786
 *   （default）/ 36/48 = 0.75（foliage）；**Mid 花卡 = High 花卡全量恒等
 *   8**（花卡不掩码——观花资产判例）+ Mid 茎生叶 36（ordinal%4<3 掩码）
 *   + Mid measured-only 记档断言（312 < 400 结构性）；
 * - Low 壳卡账目：茎叶柱壳 = 4 茎 × 交叉双竖壳 2 = 8（茎生叶域 v——档间
 *   SDF 同消费）+ **粉白花面壳全量 8**（真实头状花卡位姿零重派生）+ 管面
 *   160（band 地板判定制主茎 full 站点）+ 分枝管不发射；**Low 双卡几何
 *   互异**（粉白花面壳——default 192 vs foliage 176）+ foliage 恒零花面壳
 *   + 壳卡 uv 契约 + 壳卡绕向 +1 + 壳卡恒 ⊂ High bbox（档间轮廓连续）；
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
import { buildCosmosGeometry } from '../../../../../src/runtime/procedural/tree/cosmos/cosmosGeometry';
import type { CosmosGeometryResult } from '../../../../../src/runtime/procedural/tree/cosmos/cosmosGeometry';
import { COSMOS_SHAPE_PROFILES } from '../../../../../src/runtime/procedural/tree/cosmos/cosmosShapeProfile';
import type { CosmosCardPresetId } from '../../../../../src/runtime/procedural/tree/cosmos/cosmosShapeProfile';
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
const ASSET_ID = 'asset_herb_cosmos';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** 资产入口 meta.triangleCount 记档值（冻结账目 = slot-0 High default
 *  ——入口文件对账归入口测试件〔材质 3b 并行交付，本件不 import 入口〕） */
const META_TRIANGLE_COUNT = 336;
/** slot-0 三档 × 双卡分项快照（冻结账目——结构计数类跨槽恒等 ⇒ 48 组合
 *  同值） */
const HIGH_TUBE = 224; // 主茎 160 + 分枝 64（管面主导构型 67%）
const HIGH_MAIN_TUBE = 160; // 4 × radial 4 × segs 5 × 2（两卡恒在——例外行）
const HIGH_CAULINE = 48;
const HIGH_HEAD = 8;
const TOTAL_HIGH_DEFAULT = 336; // 96 + 16 + 224
const TOTAL_HIGH_FOLIAGE = 256; // 96 + 160（主茎管保留例外行）
const MID_TUBE = 224; // 管拓扑不降（Mid 312 越 400 下界 measured-only——降管无预算对价）
const MID_CAULINE = 36; // ordinal%4<3 → 36/48 保 3/4（每茎 9——对位侧节位去 3 叶十字代表保位）
const TOTAL_MID_DEFAULT = 312; // 36×2 + 16 + 224 越 [400, 600] 下界 measured-only（结构性）
const TOTAL_MID_FOLIAGE = 232; // 36×2 + 160 越 Mid 下界 measured-only
const LOW_TUBE = 160; // 主茎 full 站点（band 地板判定制——隔站 96 + 壳 32 = 128 < 130 违约否决）+ 分枝不发射
const LOW_CAULINE_SHELLS = 8; // 4 茎 × 交叉双竖壳 2（茎生叶域 v——档间 SDF 同消费）
const LOW_HEAD_SHELLS = 8; // 粉白花面壳全量（真实头状花卡位姿零重派生——粉白花层远读身份轴）
const TOTAL_LOW_DEFAULT = 192; // ⊆ [130, 300] 带内
const TOTAL_LOW_FOLIAGE = 176; // 主茎 160 + 茎叶柱壳 16 ⊆ [130, 300] 带内——foliage Low band 第二例

const { track, disposeAll } = createGeometryTracker<CosmosGeometryResult>();

function buildSlot(
  slot: number,
  level: ProceduralLevel = 'high',
  preset: CosmosCardPresetId = 'default',
): CosmosGeometryResult {
  return track(
    buildCosmosGeometry(
      mulberry32(morphSeedOf(ASSET_ID, slot)),
      COSMOS_SHAPE_PROFILES[Math.min(slot, COSMOS_SHAPE_PROFILES.length - 1)]!,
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
    const a = track(buildCosmosGeometry(mulberry32(SEED0)));
    const b = buildSlot(0, 'high', 'default');
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
    expect(a.geometry.getAttribute('aLeafRand').array).toEqual(b.geometry.getAttribute('aLeafRand').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`slot-0 三档 × 双卡分项快照：High default = 管 ${HIGH_TUBE}（主茎 ${HIGH_MAIN_TUBE} + 分枝 64）+ 茎生叶 ${HIGH_CAULINE}/花卡 ${HIGH_HEAD}（总面 ${TOTAL_HIGH_DEFAULT}——Step 2 预估 336 逐位对齐）∥ foliage ${TOTAL_HIGH_FOLIAGE}（茎生叶 48 恒全 + 主茎管 160 恒——例外行总面互异）；Mid default ${TOTAL_MID_DEFAULT}（管 ${MID_TUBE} 不降 + 茎生叶 ${MID_CAULINE} 掩码 + 花卡全量——**越 [400, 600] 下界 measured-only**：细裂掩码构型带〔掩码只减不增 ⇒ 任何掩码档恒 < 400 全量 336，measured-only 唯一解——oph 300/hosta 396/zeph 198 先例第四型〕）∥ foliage ${TOTAL_MID_FOLIAGE}（越下界 measured-only）；Low default ${TOTAL_LOW_DEFAULT}（**主茎 full 站点 ${LOW_TUBE}——band 地板判定制**〔隔站 96 + 壳 32 = 128 < 130 违约 + 4 主茎竖线骨架剪影连续双否决——zeph/oph/hyl full 保位同判第四例〕+ 分枝管不发射〔hem 侧枝管先例〕+ 茎叶柱壳 ${LOW_CAULINE_SHELLS} + 粉白花面壳全量 ${LOW_HEAD_SHELLS}）∥ foliage ${TOTAL_LOW_FOLIAGE}（主茎 160 + 茎叶柱壳 only——**foliage Low band 第二例**〔hyl 216 首例后〕）`, () => {
    const hd = buildSlot(0, 'high', 'default');
    const hf = buildSlot(0, 'high', 'foliage');
    const md = buildSlot(0, 'mid', 'default');
    const mf = buildSlot(0, 'mid', 'foliage');
    const ld = buildSlot(0, 'low', 'default');
    const lf = buildSlot(0, 'low', 'foliage');
    expect(hd.stats.tubeTriangles, 'High 管面 = 主茎 160 + 分枝 64 = 224').toBe(HIGH_TUBE);
    expect(hd.stats.branchTubeTriangles, 'High 分枝管面 = 4 × 16（branchRadial 4 × branchSegs 2 × 2）').toBe(64);
    expect(hd.stats.fanLeafCards, 'fan 叶卡恒 0（零值谱位第二例）').toBe(0);
    expect(hd.stats.caulineLeafCards, 'High 茎生叶 = 48（对生 6 对 × 4 茎）').toBe(HIGH_CAULINE);
    expect(hd.stats.headCards, 'High 花卡 = 8（头数公式 4×(1+1)）').toBe(HIGH_HEAD);
    expect(hd.stats.tubeTriangles + (HIGH_CAULINE + HIGH_HEAD) * 2, 'High default 总面 = 336 ⊂ 草本带 ≤ 2000（Step 2 预估 336 逐位对齐——管面主导 224 + 两域卡面 112）').toBe(TOTAL_HIGH_DEFAULT);
    expect(hf.stats.tubeTriangles + hf.stats.caulineLeafCards * 2, 'High foliage 总面 = 256（例外行：主茎管 160 恒 + 茎生叶 96）').toBe(TOTAL_HIGH_FOLIAGE);
    expect(hf.stats.tubeTriangles, 'foliage 管面 = 主茎 160 恒（例外行第二例——分枝管随花序层关）').toBe(HIGH_MAIN_TUBE);
    expect(hf.stats.branchTubeTriangles, 'foliage 分枝管恒 0（双层管语义：生殖分枝归花序层）').toBe(0);
    expect(md.stats.tubeTriangles, 'Mid 管拓扑不降 = 224（Mid 312 越下界 measured-only——降管无预算对价仅损中细茎圆度）').toBe(MID_TUBE);
    expect(md.stats.branchTubeTriangles, 'Mid 分枝管仍全量 64（管不降跨主茎/分枝）').toBe(64);
    expect(md.stats.caulineLeafCards, 'Mid 茎生叶 = ordinal%4<3 保 3/4 = 36/48（每茎去 3 叶——对位侧节位、十字代表保位）').toBe(MID_CAULINE);
    expect(md.stats.headCards, 'Mid 花卡 = High 花卡全量恒等 8（花卡不掩码——观花资产判例：粉白花层 Mid 延续）').toBe(HIGH_HEAD);
    expect(md.stats.budCards + md.stats.tonePurple + md.stats.tonePink + md.stats.toneWhite, 'Mid 人口账 = 花卡全量 8（蕾-开 + 三调门与档位无关——候选生成同源）').toBe(HIGH_HEAD);
    expect(md.stats.tubeTriangles + (MID_CAULINE + HIGH_HEAD) * 2, 'Mid default 总面 = 312 越 [400, 600] 下界（结构性 measured-only——非密度缺陷）').toBe(TOTAL_MID_DEFAULT);
    expect(TOTAL_MID_DEFAULT, 'Mid measured-only 记档断言：312 < 400 结构性越下界（细裂掩码构型带——measured-only 唯一解，bandPolicy.default.mid = measured-only 基线行同源）').toBeLessThan(400);
    expect(mf.stats.tubeTriangles + mf.stats.caulineLeafCards * 2, 'Mid foliage 总面 = 232（越下界 measured-only——主茎管保留型 foliage）').toBe(TOTAL_MID_FOLIAGE);
    expect(mf.stats.headCards, 'Mid foliage 恒零花卡（花序层关闭跨档）').toBe(0);
    expect(ld.stats.tubeTriangles, 'Low 管面 = 主茎 full 站点 160（band 地板判定制——4 主茎竖线骨架剪影身份轴 + 隔站 128 < 130 违约双否决）').toBe(LOW_TUBE);
    expect(ld.stats.branchTubeTriangles, 'Low 分枝管不发射 = 0（hem 侧枝管 Low 不发射先例——短枝 Low 视距亚像素）').toBe(0);
    expect(ld.stats.caulineLeafCards, 'Low 茎叶柱壳 = 4 茎 × 交叉双竖壳 2 = 8').toBe(LOW_CAULINE_SHELLS);
    expect(ld.stats.headCards, 'Low 粉白花面壳 = 全量 8（真实头状花卡位姿零重派生——粉白花层远读承载；观花资产判例）').toBe(LOW_HEAD_SHELLS);
    expect(ld.stats.budCards + ld.stats.tonePurple + ld.stats.tonePink + ld.stats.toneWhite, 'Low 人口账 = 花面壳全量 8（同 High 同源）').toBe(HIGH_HEAD);
    expect(ld.stats.tubeTriangles + ld.stats.caulineLeafCards * 2 + ld.stats.headCards * 2, 'Low default 总面 = 192 ⊂ 草本带 [130, 300] 带内').toBe(TOTAL_LOW_DEFAULT);
    expect(lf.stats.tubeTriangles, 'Low foliage 主茎管 = 160 恒（例外行跨档）').toBe(LOW_TUBE);
    expect(lf.stats.headCards, 'Low foliage 恒零粉白花面壳（花序层关闭跨档）').toBe(0);
    expect(lf.stats.tubeTriangles + lf.stats.caulineLeafCards * 2, 'Low foliage 总面 = 176 ⊂ [130, 300] 带内——foliage Low band 第二例（hyl 216 首例后管面保留型结构性落带）').toBe(TOTAL_LOW_FOLIAGE);
  }, 60000);
});

describe('档间同源账目（发射省略不省略生成——场/簇表决策档间同源；管拓扑 default 224 → 224 → 160 ∥ foliage 恒 160 例外行）', () => {
  it(`mid/low 的 scapes / clusters / totalHeight 与 high 逐位全等（场生成不读档位——canopy 收割面跨档一致性；rng 六组合恒等 426 锁在 Structure 分件不重复计数循环）；管拓扑派生账 default 224 → 224 → 160（**Mid 不降 + Low 主茎 full 站点 + 分枝不发射**）+ foliage 恒 160（**例外行第二例——主茎管两卡三档同值 ≠ 0，vs 先例标准型恒 0**）——assertTubeTopologyAgainstBaseline 数值锁`, () => {
    const high = buildSlot(0);
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      const r = buildSlot(0, level);
      expect(r.stats.fans, `${level} fan 场应与 High 同源（空表）`).toEqual(high.stats.fans);
      expect(r.stats.scapes, `${level} 茎场应与 High 同源（候选生成不读档位）`).toEqual(high.stats.scapes);
      expect(r.stats.clusters, `${level} 簇表应与 High 同源（Low 壳卡 = 茎场驱动的前提）`).toEqual(high.stats.clusters);
      expect(r.stats.totalHeight, `${level} 整株高应与 High 同源`).toBeCloseTo(high.stats.totalHeight, 12);
    }
    // 管拓扑 per-preset 三档 + default High 跨槽（herbFamilyHarness 数值锁——
    // 管读 preset：foliage 160 恒属例外行数值锁）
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
    assertTubeTopologyAgainstBaseline('cosmos', tubeTrisByPreset, tubeHighBySlot);
    expect(tubeTrisByPreset.default, 'default 管拓扑派生账 = 224 → 224 → 160（Mid 不降 + Low 主茎 full 站点 + 分枝不发射）').toEqual({ high: 224, mid: 224, low: 160 });
    expect(tubeTrisByPreset.foliage, 'foliage 管面应三档恒 160（例外行第二例——主茎管保留，vs 标准型恒 0）').toEqual({ high: 160, mid: 160, low: 160 });
  }, 120000);

  it('Mid ⊂ High（茎生叶 ordinal%4<3 掩码 + 花卡全量）：Mid 存活卡 XZ 块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）；Mid/High 卡数比 default 44/56 ≈ 0.786 / foliage 36/48 = 0.75；Mid 花卡 = High 花卡全量（花卡不掩码）+ Mid 茎生叶 36（ordinal%4<3）', () => {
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
        expect(ratio, `default Mid/High 卡数比应 ⊂ [0.77, 0.80]（44/56——茎生叶 36 + 花卡 8 全量，实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.77);
        expect(ratio).toBeLessThanOrEqual(0.8);
        expect(mid.stats.headCards, 'default Mid 花卡应 = High 全量 8（花卡不掩码——观花资产判例）').toBe(high.stats.headCards);
        expect(mid.stats.caulineLeafCards, 'default Mid 茎生叶应 = 36（ordinal%4<3 温和掩码）').toBe(MID_CAULINE);
      } else {
        expect(ratio, `foliage Mid/High 卡数比应 = 0.75（36/48 掩码带——实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.74);
        expect(ratio).toBeLessThanOrEqual(0.76);
      }
    }
  }, 60000);
});

describe('Low 壳卡（双卡分源壳模式——per 茎交叉双竖壳 ∥ 粉白花面壳全量 ∥ 主茎 full 站点 160 + 分枝不发射；粉白花面壳真实位姿零重派生）', () => {
  it('Low 壳卡 uv 契约：茎叶柱壳 v ⊂ 茎生叶域 [3.0, 5.95]（8 块——u = 横向空间坐标 {0,1}，与 High 茎生叶烘焙卡同契约——档间 SDF 同消费）+ 粉白花面壳 v ⊂ 头状花卡域 [7.0, 9.95]（8 块——u = 横向空间坐标，整头器官大卡位点阵语义）+ aLeafRand 同卡 6 顶点同值 ∈ [0,1) + aBend 根→尖非降 + 管组恒 0 + 绕向 +1', () => {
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
    let leafShells = 0;
    let headShells = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      shells++;
      const vRoot = uv.array[base * 2 + 1]!;
      const isHead = vRoot >= 7.0;
      if (isHead) {
        headShells++;
      } else {
        leafShells++;
      }
      const cardRand = rand.array[base]!;
      if (cardRand < 0 || cardRand >= 1) uBad++; // 壳卡 posHash ∈ [0,1)
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        const u = uv.array[(base + k) * 2]!;
        if (isHead) {
          if (v < 7.0 - 1e-6 || v > 9.95 + 1e-6) domainBad++; // 粉白花面壳 = 头状花卡域
        } else {
          if (v < 3.0 - 1e-6 || v > 5.95 + 1e-6) domainBad++; // 茎叶柱壳 = 茎生叶域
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
    expect(shells, 'Low 壳卡块计数应 = 茎叶柱壳 8 + 粉白花面壳 8 = 16').toBe(LOW_CAULINE_SHELLS + LOW_HEAD_SHELLS);
    expect(leafShells, 'Low 茎叶柱壳应 = 4 茎 × 2').toBe(LOW_CAULINE_SHELLS);
    expect(headShells, 'Low 粉白花面壳应 = 8（全量——粉白花层远读承载）').toBe(LOW_HEAD_SHELLS);
    expect(domainBad, 'Low 壳卡 v 域应二分 ⊂ 茎生叶域 ∥ 头状花卡域').toBe(0);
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

  it('Low 粉白花面壳位姿零重派生（档间位姿一致）：Low 花面壳 XZ 块逐位 ∈ High 花卡集（真实头状花卡位姿全量——非壳卡重造；Y 差 = 单一贴地平移常量）+ 蕾-开人口账同 High 全量', () => {
    const high = buildSlot(0, 'high', 'default');
    const low = buildSlot(0, 'low', 'default');
    const headXZ = (r: CosmosGeometryResult): { keys: string[]; y0: number[] } => {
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
    expect(hi.keys, 'High 花卡块应 = 8').toHaveLength(HIGH_HEAD);
    expect(lo.keys, 'Low 粉白花面壳块应 = 8（全量）').toHaveLength(LOW_HEAD_SHELLS);
    const hiSet = new Set(hi.keys);
    expect(lo.keys.filter((k) => !hiSet.has(k)), 'Low 粉白花面壳 XZ 应逐位 ⊂ High 花卡集（真实位姿零重派生——整头大卡端全量）').toHaveLength(0);
    expect(low.stats.budCards + low.stats.tonePurple + low.stats.tonePink + low.stats.toneWhite, 'Low 蕾-开/三调人口账 = High 全量（花面壳全量 ⇒ 门人口同源）').toBe(
      high.stats.budCards + high.stats.tonePurple + high.stats.tonePink + high.stats.toneWhite,
    );
  }, 60000);

  it('Low 双卡几何互异 = 粉白花面壳差（观花资产 Low 互异草本第九例——default 主茎 160 + 茎叶柱壳 16 + 粉白花面壳 16 vs foliage 主茎 160 + 茎叶柱壳 only 16）：两卡茎叶柱壳同簇同量（茎场不读 preset）+ 分枝管人口差（default Low 0 = foliage 0——Low 双卡的差位全在花面壳）+ position 互异 + 总面互异 192 vs 176', () => {
    const low = buildSlot(0, 'low', 'default');
    const lowFoliage = buildSlot(0, 'low', 'foliage');
    expect(low.stats.tubeTriangles, 'Low default 管面 = 160（主茎 full 站点——分枝不发射）').toBe(LOW_TUBE);
    expect(lowFoliage.stats.tubeTriangles, 'Low foliage 管面 = 160 恒（例外行——主茎管保留）').toBe(LOW_TUBE);
    expect(low.geometry.groups, 'Low default 应恰 2 组').toHaveLength(2);
    expect(lowFoliage.geometry.groups, 'Low foliage 应恰 2 组').toHaveLength(2);
    expect(low.stats.caulineLeafCards, 'Low 双卡茎叶柱壳应同簇同量（茎场不读 preset）').toBe(lowFoliage.stats.caulineLeafCards);
    expect(
      low.geometry.getAttribute('position').array.length !== (lowFoliage.geometry.getAttribute('position').array as ArrayLike<number>).length ||
        !arraysEqual(
          low.geometry.getAttribute('position').array as ArrayLike<number>,
          lowFoliage.geometry.getAttribute('position').array as ArrayLike<number>,
        ),
      'Low 双卡 position 应互异（粉白花面壳 16 的卡差位——presetSplitsGeometry 的 Low 侧语义，观花资产草本第九例）',
    ).toBe(true);
    expect(low.stats.headCards, 'Low default 粉白花面壳 8 vs foliage 恒 0（花面壳的卡差位）').toBe(LOW_HEAD_SHELLS);
    expect(lowFoliage.stats.headCards, 'Low foliage 恒零粉白花面壳').toBe(0);
    expect(
      low.stats.tubeTriangles + (low.stats.caulineLeafCards + low.stats.headCards) * 2,
      'Low default 总面 = 192',
    ).toBe(TOTAL_LOW_DEFAULT);
    expect(
      lowFoliage.stats.tubeTriangles + lowFoliage.stats.caulineLeafCards * 2,
      'Low foliage 总面 = 176（粉白花面壳差的结构性互异）',
    ).toBe(TOTAL_LOW_FOLIAGE);
  }, 60000);

  it('Low 壳卡恒 ⊂ High bbox（档间轮廓连续——主茎 full 站点同高 + 粉白花面壳全量顶位：Y 方向不涨出 High 顶）', () => {
    const high = buildSlot(0, 'high', 'default');
    const low = buildSlot(0, 'low', 'default');
    const hs = spanOf(high);
    const ls = spanOf(low);
    expect(ls.y, `Low 总高 ${ls.y.toFixed(4)} 应 ≤ High 总高 ${hs.y.toFixed(4)} × 1.05（主茎 full 站点保末站 + 花面壳全量顶位——Y 轮廓连续）`).toBeLessThanOrEqual(hs.y * 1.05);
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
        assertBuildDeterminism('cosmos', {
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

describe('8 槽 × 3 档 × 双卡横扫（48 组合——结构计数跨槽恒等 ⇒ 全组合同值；herbFamilyHarness 承载：预算带对账〔bandPolicy 按卡分——default mid measured-only ∥ foliage mid measured-only ∥ low 双卡 band〕/ 组合结构健康 / 档间轮廓连续比率带 / 结构均匀性 / meta 声明面自洽）', () => {
  it(`总面全表基线对账（16 键实测 vs herb-engineering-baseline——期望值唯一源；cosmos default 全键 [${TOTAL_HIGH_DEFAULT}, ${TOTAL_MID_DEFAULT}, ${TOTAL_LOW_DEFAULT}] ∥ foliage [${TOTAL_HIGH_FOLIAGE}, ${TOTAL_MID_FOLIAGE}, ${TOTAL_LOW_FOLIAGE}]；High default 336 ⊂ 草本带 ≤ 2000（Step 2 预估 336 逐位对齐），Mid default 312 越下界 measured-only（细裂掩码构型带）/ Low default 192 ⊆ [130, 300] 带内（主茎 full 站点 band 地板判定制 + 分枝不发射）；foliage 256/232 越下界 measured-only + **Low 176 ⊆ [130, 300] 带内——foliage Low band 第二例**）+ 每组合每档 assertSweepComboHealth（恰 2 组 + 组账守恒 + minY 贴地 + 法线有限）+ 档间比率带（assertSpanRatioBandAgainstBaseline）+ 结构均匀性（assertStructuralUniformityAgainstBaseline）；meta.triangleCount = ${META_TRIANGLE_COUNT}（冻结账目常量——入口对账归入口测试件）`, () => {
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
        // 档间轮廓连续（比率带——档间身份一致「同一丛远近都是那丛」；主茎 full
        // 站点保末站 + 粉白花面壳全量顶位 + hx 基壳宽幅吞并茎生叶柱外沿）
        assertSpanRatioBandAgainstBaseline('cosmos', { high: spans.high!, mid: spans.mid!, low: spans.low! }, key);
      }
    }
    expect(combos, '横扫断言面非空（8 槽 × 双卡 16 组合每组合均已断言）').toHaveLength(16);
    assertStructuralUniformityAgainstBaseline('cosmos', measuredTotals);
    assertTriSweepAgainstBaseline('cosmos', measuredTotals, META_TRIANGLE_COUNT);
  }, 300000);
});
