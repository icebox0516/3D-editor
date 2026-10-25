/**
 * tests/runtime/procedural/tree/zephyranthes/zephyranthesLod.test.ts —— 葱兰
 * LOD 三档几何不变量测试（T015.5 Step 3a——分件组织对称 ophiopogon/hosta Lod
 * 先例；**族级断言走 herbFamilyHarness（T015.1h）**〔D49 #4：预算带 / 档间
 * 比率带 / 结构均匀性 / 组合健康 / meta 声明面由 harness 承载（期望值唯一源
 * = herb-engineering-baseline.json zephyranthes 行——本 Step 实测回填），本件
 * 保留葱兰档间资产语义面〕）。本地快照 = Step 3a 探针实测 2026-10-26；规范
 * 种子 morphSeedOf。**入口 meta 不 import 对账**（材质模块 3b 并行交付——
 * metaTriangleCount 以 Step 3a 实测常量消费，入口对账归入口测试件）。
 *
 * **LOD 发射计划（zephyranthesGeometry 模块头——档位只改「发射」，骨架/fan/
 * 葶系统决策与 rng 消费序全档同源；葱兰差分④）**：High = 全结构（缺省档
 * 218——单花端最简器官账目：卡面 37×2 = 74〔fan 25 + 总苞 6 + 花 6〕+
 * 管面 6×24 = 144）；Mid = **非花卡奇偶位掩码 + 花卡 6 全量**（观花资产
 * 判例——iris/hem/hosta「花卡不掩码」第三例同构：白花葶点阵 = 观花身份
 * Mid 延续）+ **管拓扑不降**（iris 同判——Mid 198 已结构性越 Mid 下界 400
 * ⇒ 降管无预算对价仅损近景圆度〔radial 4 = 圆度下限〕）；Mid default =
 * 198 **结构性越 Mid 下界 400**——细卡构型〔小体量 + 细线叶 + 最简管拓扑
 * + 单花端最简器官账目〕（bandPolicy 按卡分 measured-only 记档——Step 1
 * 裁定 7 预授权第三型：oph 第一 / hosta 第二后）；Low = **per fan 交叉双竖
 * 壳卡 2 枚 × 5 = 10 + 花面壳全量 6**（白花远读承载 iris/hem/hosta 观花
 * 判例——单花端 6 花 ×2 面预算记档；褐红总苞不烘焙〔蕾鞘绿件归葶区近读
 * ——hem/hosta 大苞同判〕）+ **管系统 full 站点发射**（**vs hosta Low 降档
 * 〔radial 4×隔站 2 = 96〕的葱兰差分记档——band 地板判定制：隔站抽稀 Low
 * default = 20 + 12 + 96 = 128 < 族带下界 130（band 违约——省面 48 tri
 * 买不回带越界）+ 6 细管 × 24 最简拓扑剪影连续〔近等高白花葶竖线 = 远读
 * 身份轴；oph 全站点同判第二例〕⇒ full 站点 144〕——default Low =
 * 20 + 12 + 144 = **176 ⊆ [130, 300] 带内**、与 foliage Low 20 互异
 * （管组人口差 + 花面壳）；foliage 三档 = 葶系统全链关闭（50/30/20——
 * 越下界结构性记档 measured-only 第五例）。
 *
 * **档间轮廓连续实测带（Step 3a 探针 2026-10-26——16 组合相对带，成员行
 * 回填）**：Mid/High span 比 xz ∥ y ⊆ [0.942, 1.001]（管三档恒 + 花卡
 * 全量 + 掩码仅削 fan 极值卡——Mid 不涨出 High）；Low/High 高比 ⊆ [1.038,
 * 1.091]（壳卡半幅吞并叶长——近直立丛包络半径 ≈ 叶长 + 花面壳全量顶位）；
 * 宽比 ⊆ [1.000, 1.255]（**hx 基壳宽幅**：fan 真实水平外沿 × 1.4 + 正交位
 * 径向外沿吞并——oph 差分④同判的窄丛真宽度）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildZephyranthesGeometry 三档 × 双卡）：
 * - High 逐位不动：三缺省调用 = 显式 'high' + 'default' 逐位相等；slot-0
 *   三档 × 双卡分项快照（218/50/198/30/176/20 + 卡分项账）；
 * - 档间同源账目：mid/low 的 fans/scapes/clusters/totalHeight 与 high 逐位
 *   全等（fan 场/葶场不读档位）；**管拓扑派生账 144 → 144 → 144（三档恒
 *   等零降档——Mid 不降 + Low full 站点的 band 地板判定制记档）**；
 * - Mid ⊂ High：Mid 卡 XZ 块逐位 ∈ High + Mid/High 卡数比 27/37 ≈ 0.73
 *   （default）/ 15/25 = 0.60（foliage）；**Mid 花 = High 花全量恒等 6**
 *   （花卡不掩码——观花资产判例）；Mid 总苞 6 全量（ordinal 恒偶位）；
 * - Low 壳卡账目：fan 叶壳 = 5 fan × 2 = 10 + **花面壳全量 6**（白花身份
 *   Low 保留——单花端 6 花 ×2 面预算）+ **褐红总苞不烘焙**（Low
 *   involucrumCards 恒 0）+ 管面 144（full 站点）；**Low 双卡几何互异**
 *   （管组人口差 + 花面壳——default 葶管 144 + 花面壳 vs foliage 叶壳
 *   only）+ foliage 恒零花卡 + 壳卡 uv 契约（叶壳 = fan 叶域 + 花面壳 =
 *   花卡域）+ 壳卡绕向 +1；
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
import { buildZephyranthesGeometry } from '../../../../../src/runtime/procedural/tree/zephyranthes/zephyranthesGeometry';
import type { ZephyranthesGeometryResult } from '../../../../../src/runtime/procedural/tree/zephyranthes/zephyranthesGeometry';
import { ZEPHYRANTHES_SHAPE_PROFILES } from '../../../../../src/runtime/procedural/tree/zephyranthes/zephyranthesShapeProfile';
import type { ZephyranthesCardPresetId } from '../../../../../src/runtime/procedural/tree/zephyranthes/zephyranthesShapeProfile';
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
const ASSET_ID = 'asset_herb_zephyranthes';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** 资产入口 meta.triangleCount 记档值（Step 3a 实测誊写 = slot-0 High default
 *  ——入口文件对账归入口测试件〔材质 3b 并行交付，本件不 import 入口〕） */
const META_TRIANGLE_COUNT = 218;
/** slot-0 三档 × 双卡分项快照（Step 3a 探针实测 2026-10-26——结构计数类跨槽
 *  恒等 ⇒ 48 组合同值） */
const HIGH_TUBE = 144; // 6 管 × radial 4 × segs 3 × 2（族内最简管拓扑）
const HIGH_FAN = 25;
const HIGH_INVOLUCRUM = 6;
const HIGH_FLOWER = 6;
const TOTAL_HIGH_DEFAULT = 218;
const TOTAL_HIGH_FOLIAGE = 50;
const MID_TUBE = 144; // 管拓扑不降（iris 同判——Mid 198 已越下界，降管无预算对价仅损圆度）
const MID_FAN = 15; // j%2<1 → 3/5 per fan
const MID_INVOLUCRUM = 6; // ordinal = 葶序×10 恒偶位 → 全量
const TOTAL_MID_DEFAULT = 198; // fan 15 + 总苞 6 + 花 6 全量 ×2 + 管 144——结构性越 Mid 下界（measured-only）
const TOTAL_MID_FOLIAGE = 30;
const LOW_TUBE = 144; // full 站点发射（band 地板判定制——隔站抽稀 128 < 族带下界 130 + 剪影连续双否决）
const LOW_FAN_SHELLS = 10; // 5 fan × 交叉双竖壳 2
const LOW_FLOWER_SHELLS = 6; // 花面壳全量（白花远读承载——单花端 6 花 ×2 面预算）
const TOTAL_LOW_DEFAULT = 176; // ⊆ [130, 300] 带内
const TOTAL_LOW_FOLIAGE = 20;

const { track, disposeAll } = createGeometryTracker<ZephyranthesGeometryResult>();

function buildSlot(
  slot: number,
  level: ProceduralLevel = 'high',
  preset: ZephyranthesCardPresetId = 'default',
): ZephyranthesGeometryResult {
  return track(
    buildZephyranthesGeometry(
      mulberry32(morphSeedOf(ASSET_ID, slot)),
      ZEPHYRANTHES_SHAPE_PROFILES[Math.min(slot, ZEPHYRANTHES_SHAPE_PROFILES.length - 1)]!,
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
    const a = track(buildZephyranthesGeometry(mulberry32(SEED0)));
    const b = buildSlot(0, 'high', 'default');
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
    expect(a.geometry.getAttribute('aLeafRand').array).toEqual(b.geometry.getAttribute('aLeafRand').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`slot-0 三档 × 双卡分项快照：High default = 管 ${HIGH_TUBE} + fan ${HIGH_FAN}/总苞 ${HIGH_INVOLUCRUM}/花 ${HIGH_FLOWER}（总面 ${TOTAL_HIGH_DEFAULT}）∥ foliage ${TOTAL_HIGH_FOLIAGE}（**总面互异型**——葶系统全链路由关闭）；Mid default ${TOTAL_MID_DEFAULT}（管 ${MID_TUBE} 不降 + fan ${MID_FAN}/总苞 ${MID_INVOLUCRUM} 掩码面 + 花 ${HIGH_FLOWER} 全量——**结构性越 Mid 下界 400 measured-only 记档**）∥ foliage ${TOTAL_MID_FOLIAGE}；Low default ${TOTAL_LOW_DEFAULT}（管 ${LOW_TUBE} full 站点 + 叶壳 ${LOW_FAN_SHELLS} + **花面壳 ${LOW_FLOWER_SHELLS} 全量 + 褐红总苞不烘焙**）∥ foliage ${TOTAL_LOW_FOLIAGE}`, () => {
    const hd = buildSlot(0, 'high', 'default');
    const hf = buildSlot(0, 'high', 'foliage');
    const md = buildSlot(0, 'mid', 'default');
    const mf = buildSlot(0, 'mid', 'foliage');
    const ld = buildSlot(0, 'low', 'default');
    const lf = buildSlot(0, 'low', 'foliage');
    expect(hd.stats.tubeTriangles).toBe(HIGH_TUBE);
    expect(hd.stats.fanLeafCards).toBe(HIGH_FAN);
    expect(hd.stats.caulineLeafCards, '裸葶——茎生叶卡恒 0（跨档）').toBe(0);
    expect(hd.stats.involucrumCards).toBe(HIGH_INVOLUCRUM);
    expect(hd.stats.flowerCards).toBe(HIGH_FLOWER);
    expect(hd.stats.tubeTriangles + (HIGH_FAN + HIGH_INVOLUCRUM + HIGH_FLOWER) * 2, 'High default 总面 = 218 ⊂ 草本带 ≤ 2000（单花端最简器官账目——vs Step 1 预估 300-500 下沿下探）').toBe(TOTAL_HIGH_DEFAULT);
    expect(hf.stats.tubeTriangles + hf.stats.fanLeafCards * 2, 'High foliage 总面 = 50（fan 叶 25 恒全——双卡总面互异型）').toBe(TOTAL_HIGH_FOLIAGE);
    expect(md.stats.tubeTriangles, 'Mid 管拓扑不降 = 144（iris 同判——Mid 198 已越下界，降管无预算对价仅损近景圆度）').toBe(MID_TUBE);
    expect(md.stats.fanLeafCards, 'Mid fan 叶 = 奇偶位掩码 15/25（j%2<1 → 3/5 per fan）').toBe(MID_FAN);
    expect(md.stats.involucrumCards, 'Mid 总苞 = 6 全量（ordinal = 葶序×10 恒偶位——蕾鞘细窄件无掩码收益）').toBe(MID_INVOLUCRUM);
    expect(md.stats.flowerCards, 'Mid 花卡 = High 花卡全量恒等（花卡不掩码——观花资产判例：白花葶点阵 Mid 延续）').toBe(HIGH_FLOWER);
    expect(md.stats.tubeTriangles + (MID_FAN + MID_INVOLUCRUM + HIGH_FLOWER) * 2, 'Mid default 总面 = 198（结构性越 Mid 下界 400——bandPolicy measured-only 记档〔Step 1 裁定 7 预授权第三型〕）').toBe(TOTAL_MID_DEFAULT);
    expect(mf.stats.tubeTriangles + mf.stats.fanLeafCards * 2, 'Mid foliage 总面 = 30（越下界结构性记档——葶系统全链关闭）').toBe(TOTAL_MID_FOLIAGE);
    expect(ld.stats.tubeTriangles, 'Low 管面 = 144 full 站点（band 地板判定制：隔站抽稀 96 ⇒ Low 128 < 族带下界 130 band 违约 + 最简拓扑剪影连续双否决——oph 同判第二例）').toBe(LOW_TUBE);
    expect(ld.stats.fanLeafCards, 'Low fan 叶壳 = 5 fan × 交叉双竖壳 2 = 10').toBe(LOW_FAN_SHELLS);
    expect(ld.stats.flowerCards, 'Low 花面壳 = 6 全量（白花远读承载 iris/hem/hosta 观花判例——单花端 6 花 ×2 面预算记档）').toBe(LOW_FLOWER_SHELLS);
    expect(ld.stats.involucrumCards, 'Low 褐红总苞不烘焙 = 恒 0（蕾鞘绿件归葶区近读——hem/hosta 大苞同判）').toBe(0);
    expect(ld.stats.tubeTriangles + ld.stats.fanLeafCards * 2 + ld.stats.flowerCards * 2, 'Low default 总面 = 176 ⊂ 草本带 [130, 300] 带内').toBe(TOTAL_LOW_DEFAULT);
    expect(lf.stats.tubeTriangles + lf.stats.fanLeafCards * 2, 'Low foliage 总面 = 20（壳卡 only——越下界结构性记档）').toBe(TOTAL_LOW_FOLIAGE);
    expect(lf.stats.flowerCards, 'Low foliage 恒零花卡').toBe(0);
  }, 60000);
});

describe('档间同源账目（发射省略不省略生成——fan 场/葶场/簇表决策档间同源）', () => {
  it(`mid/low 的 fans / scapes / clusters / totalHeight 与 high 逐位全等（fan 场生成不读档位——canopy 收割面跨档一致性；rng 六组合恒等 214 锁在 Structure 分件不重复计数循环）；管拓扑派生账 144 → 144 → 144（**三档恒等零降档**——Mid 不降 + Low full 站点的 band 地板判定制记档）`, () => {
    const high = buildSlot(0);
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      const r = buildSlot(0, level);
      expect(r.stats.fans, `${level} fan 场应与 High 同源`).toEqual(high.stats.fans);
      expect(r.stats.scapes, `${level} 葶场应与 High 同源（候选生成不读档位）`).toEqual(high.stats.scapes);
      expect(r.stats.clusters, `${level} 簇表应与 High 同源（Low 叶壳 = fan 场驱动的前提）`).toEqual(high.stats.clusters);
      expect(r.stats.totalHeight, `${level} 整株高应与 High 同源`).toBeCloseTo(high.stats.totalHeight, 12);
      expect(r.stats.tubeTriangles, `${level} 管面应 = 发射计划派生值（三档恒 144——Mid 不降 + Low full 站点）`).toBe(HIGH_TUBE);
    }
  }, 30000);

  it('Mid ⊂ High（非花卡奇偶位掩码 + 花卡/总苞全量）：Mid 存活卡 XZ 块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）；Mid/High 卡数比 default 27/37 ≈ 0.73 / foliage 15/25 = 0.60；Mid 花 = High 花全量（花卡不掩码）+ Mid 总苞 = High 总苞全量（ordinal 恒偶位）', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const high = buildSlot(0, 'high', preset);
      const mid = buildSlot(0, 'mid', preset);
      const highCards = high.stats.fanLeafCards + high.stats.caulineLeafCards + high.stats.involucrumCards + high.stats.flowerCards;
      const midCards = mid.stats.fanLeafCards + mid.stats.caulineLeafCards + mid.stats.involucrumCards + mid.stats.flowerCards;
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
        expect(ratio, `default Mid/High 卡数比应 ⊂ [0.70, 0.76]（27/37 奇偶位掩码带 + 花卡 6 全量 + 总苞 6 全量——实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.7);
        expect(ratio).toBeLessThanOrEqual(0.76);
        expect(mid.stats.flowerCards, 'default Mid 花卡应 = High 全量 6（花卡不掩码——观花资产判例）').toBe(high.stats.flowerCards);
        expect(mid.stats.involucrumCards, 'default Mid 总苞应 = High 全量 6（ordinal 恒偶位）').toBe(high.stats.involucrumCards);
      } else {
        expect(ratio, `foliage Mid/High 卡数比应 = 0.60（15/25 掩码带——实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.59);
        expect(ratio).toBeLessThanOrEqual(0.61);
      }
    }
  }, 30000);
});

describe('Low 壳卡（双卡分源壳模式——per fan 交叉双竖壳 ∥ 花面壳全量 ∥ 管组人口差；褐红总苞不烘焙）', () => {
  it('Low 壳卡 uv 契约：叶壳 v ⊂ fan 叶域 [0.0, 2.97]（10 块——u = 横向空间坐标 {0,1}，与 High fan 叶烘焙卡同契约——档间 SDF 同消费）+ 花面壳 v ⊂ 花卡域 [7.0, 9.95]（6 块——u = 卡心锚 s_c signed 同值）+ **零总苞卡块**（蕾鞘绿件归葶区近读不烘焙）；aLeafRand 同卡 6 顶点同值 + aBend 根→尖非降 + 管组恒 0 + 绕向 +1', () => {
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
    let flowerShells = 0;
    let invShells = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      shells++;
      const vRoot = uv.array[base * 2 + 1]!;
      if (vRoot >= 7.0) {
        flowerShells++;
      } else if (vRoot >= 3.0 && vRoot < 6.0) {
        invShells++;
      } else {
        leafShells++;
      }
      const cardRand = rand.array[base]!;
      const isFlower = vRoot >= 7.0;
      if (!isFlower && (cardRand < 0 || cardRand >= 1)) uBad++; // 壳卡 posHash ∈ [0,1)
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        const u = uv.array[(base + k) * 2]!;
        if (isFlower) {
          if (v < 7.0 - 1e-6 || v > 9.95 + 1e-6) domainBad++; // 花面壳 = 花卡域
          if (u !== cardRand) uBad++; // u = s_c 同值双消费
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
    expect(shells, 'Low 壳卡块计数应 = 叶壳 10 + 花面壳 6 = 16').toBe(LOW_FAN_SHELLS + LOW_FLOWER_SHELLS);
    expect(leafShells, 'Low 叶壳应 = 5 fan × 2').toBe(LOW_FAN_SHELLS);
    expect(flowerShells, 'Low 花面壳应 = 6 全量（白花远读承载）').toBe(LOW_FLOWER_SHELLS);
    expect(invShells, 'Low 应零总苞卡块（蕾鞘绿件归葶区近读不烘焙）').toBe(0);
    expect(domainBad, 'Low 壳卡 v 域应二分 ⊂ fan 叶域 ∥ 花卡域（零总苞域块）').toBe(0);
    expect(uBad, 'Low 壳卡 u 语义应按卡种分域 + aLeafRand 同卡同值').toBe(0);
    expect(bendBad, 'Low 壳卡 aBend 应根→尖非降').toBe(0);
    expect(windingBad, 'Low 壳卡两三角 winding·normal 应恒 +1（014.10 绕向回归锁）').toBe(0);
    const tube = r.geometry.groups[0]!;
    let badZero = 0;
    for (let i = tube.start; i < tube.start + tube.count; i++) {
      if (rand.array[i]! !== 0 || bend.array[i]! !== 0) badZero++;
    }
    expect(badZero, 'Low 管组 aLeafRand/aBend 应恒 0').toBe(0);
  }, 30000);

  it('Low 双卡几何互异 = 管组人口差 + 花面壳（观花资产 Low 互异草本第五例——default 葶管 144 + 花面壳 6 vs foliage 叶壳 only）：两卡叶壳同簇同量（fan 场不读 preset）+ position 互异 + default 组 0 count > 0 / foliage 组 0 count = 0（空组仍在 D15）', () => {
    const low = buildSlot(0, 'low', 'default');
    const lowFoliage = buildSlot(0, 'low', 'foliage');
    expect(low.geometry.groups[0]!.count / 3, 'Low default 管面 = 144（full 站点——Low 身份轴：近等高白花葶竖线剪影）').toBe(LOW_TUBE);
    expect(lowFoliage.geometry.groups[0]!.count, 'Low foliage 管组应 count 0（空组仍在——D15）').toBe(0);
    expect(low.geometry.groups, 'Low foliage 应仍恰 2 组').toHaveLength(2);
    expect(lowFoliage.geometry.groups, 'Low foliage 应仍恰 2 组（空组保留）').toHaveLength(2);
    expect(low.stats.fanLeafCards, 'Low 双卡叶壳应同簇同量（fan 场不读 preset）').toBe(lowFoliage.stats.fanLeafCards);
    expect(
      low.geometry.getAttribute('position').array.length !== (lowFoliage.geometry.getAttribute('position').array as ArrayLike<number>).length ||
        !arraysEqual(
          low.geometry.getAttribute('position').array as ArrayLike<number>,
          lowFoliage.geometry.getAttribute('position').array as ArrayLike<number>,
        ),
      'Low 双卡 position 应互异（管组人口差 + 花面壳——presetSplitsGeometry 的 Low 侧语义，观花资产草本第五例）',
    ).toBe(true);
    expect(low.stats.flowerCards, 'Low default 花面壳 6 vs foliage 恒 0（花面壳的卡差位）').toBe(LOW_FLOWER_SHELLS);
    expect(lowFoliage.stats.flowerCards, 'Low foliage 恒零花卡').toBe(0);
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
        assertBuildDeterminism('zephyranthes', {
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
  it(`总面全表基线对账（16 键实测 vs herb-engineering-baseline——期望值唯一源；zephyranthes default 全键 [${TOTAL_HIGH_DEFAULT}, ${TOTAL_MID_DEFAULT}, ${TOTAL_LOW_DEFAULT}] ∥ foliage [${TOTAL_HIGH_FOLIAGE}, ${TOTAL_MID_FOLIAGE}, ${TOTAL_LOW_FOLIAGE}]；High default 218 ⊂ 草本带 ≤ 2000 带内〔细卡构型——单花端最简器官账目〕，Mid default 198 结构性越下界 measured-only 记档〔预授权第三型〕/ Low default 176 ⊆ [130, 300] 带内；foliage 50/30/20 measured-only 越下界记档〔第五例〕）+ 每组合每档 assertSweepComboHealth（恰 2 组 + 组账守恒 + minY 贴地 + 法线有限）+ 档间比率带（assertSpanRatioBandAgainstBaseline）+ 结构均匀性（assertStructuralUniformityAgainstBaseline）；meta.triangleCount = ${META_TRIANGLE_COUNT}（Step 3a 实测常量——入口对账归入口测试件）`, () => {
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
            cardCount: r.stats.fanLeafCards + r.stats.caulineLeafCards + r.stats.involucrumCards + r.stats.flowerCards,
            minY: spans[level]!.minY,
            nonFiniteNormals: nonFinite,
          });
        }
        measuredTotals[key] = row;
        combos.push(key);
        // 档间轮廓连续（比率带——档间身份一致「同一丛远近都是那丛」；hx 基壳宽幅
        // 吞并 fan 真实水平外沿 + 花面壳全量顶位——窄丛剪影真宽度 + 白花葶阵 lowH）
        assertSpanRatioBandAgainstBaseline('zephyranthes', { high: spans.high!, mid: spans.mid!, low: spans.low! }, key);
      }
    }
    expect(combos, '横扫断言面非空（8 槽 × 双卡 16 组合每组合均已断言）').toHaveLength(16);
    assertStructuralUniformityAgainstBaseline('zephyranthes', measuredTotals);
    assertTriSweepAgainstBaseline('zephyranthes', measuredTotals, META_TRIANGLE_COUNT);
  }, 300000);
});
