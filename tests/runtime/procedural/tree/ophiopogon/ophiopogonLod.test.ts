/**
 * tests/runtime/procedural/tree/ophiopogon/ophiopogonLod.test.ts —— 麦冬
 * LOD 三档几何不变量测试（T015.3 Step 3a——分件组织对称 iris/hemerocallis
 * Lod 先例；**族级断言走 herbFamilyHarness（T015.1h）**〔D49 #4：预算带 /
 * 档间比率带 / 结构均匀性 / 组合健康 / meta 声明面由 harness 承载（期望值
 * 唯一源 = herb-engineering-baseline.json ophiopogon 行——本 Step 实测
 * 回填），本件保留麦冬档间资产语义面〕）。本地快照 = Step 3a 探针实测
 * 2026-10-24；规范种子 morphSeedOf。**入口 meta 不 import 对账**（材质
 * 模块 3b 并行交付——metaTriangleCount 以 Step 3a 实测常量消费，入口对账
 * 归入口测试件）。
 *
 * **LOD 发射计划（ophiopogonGeometry 模块头——档位只改「发射」，骨架/fan/
 * 葶系统决策与 rng 消费序全档同源；麦冬差分④）**：High = 全结构（缺省档
 * 400）；Mid = **非果卡奇偶位掩码 + 果卡 40 全量**（观果资产判例——iris/hem
 * 「花卡不掩码」的果侧同构：蓝果点层 = 观果身份 Mid 延续）+ **管拓扑不降**
 * （iris Mid 同判「降管省面 ≪ 观感损失」——5 管 × 24 = 120 非主导）；
 * Mid default = 300 **结构性越 Mid 下界 400**——细卡构型〔小体量 + 极窄叶 +
 * 最简管拓扑〕真实面数需求低的结构性结果（bandPolicy 按卡分 measured-only
 * 记档——Step 1 预授权沿 foliage 先例）；Low = **per fan 交叉双竖壳卡 2 枚
 * × 8 = 16 + 管系统全站点发射**（**vs iris/hem Low 隔站抽稀的麦冬差分记档**
 * ：5 短管 × 24 tri 的隔站抽稀仅省 40 tri〔4 站 → 3 站〕却破最简拓扑剪影
 * 连续——族先例省面 64-400+ tri 的量级比不成立）+ **果面壳不烘焙**（判定
 * 制：果点 7.5mm @ Low 视距亚像素——nandina 5-8mm 统计档同构零承诺；观果
 * 远读身份归 3c crownBlossom 冠色行承载）——default Low = 120 + 32 =
 * **152 ⊆ [130, 300] 带内**、与 foliage Low 32 互异（管组人口差）；
 * foliage 三档 = 葶系统全链关闭（160/80/32——越下界结构性记档
 * measured-only 第三例）。
 *
 * **档间轮廓连续实测带（Step 3a 探针 2026-10-24——16 组合相对带，成员行
 * 回填）**：Mid/High span 比 xz ⊆ [0.837, 0.952] / y ⊆ [0.977, 1.0001]
 * （fan 40/80 掩码削极值卡；Mid 不涨出 High）；Low/High 高比 ⊆ [1.052,
 * 1.104]（壳卡半幅吞并叶长——近直立丛包络半径 ≈ 叶长）；宽比 ⊆ [1.105,
 * 1.216]（**hx 基壳宽幅**：fan 真实水平外沿 × 1.15-1.4 + 正交位径向外沿
 * 吞并——麦冬差分：固定比例壳在窄丛槽涨出 2.19 的探针修正）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildOphiopogonGeometry 三档 × 双卡）：
 * - High 逐位不动：三缺省调用 = 显式 'high' + 'default' 逐位相等；slot-0
 *   三档 × 双卡分项快照（400/160/300/80/152/32 + 卡分项账）；
 * - 档间同源账目：mid/low 的 fans/scapes/clusters/totalHeight 与 high 逐位
 *   全等（fan 场/葶场不读档位）；管拓扑派生账 120 → 120 → 120（**三档恒
 *   等零降档**——族内最简管拓扑的麦冬差分）；
 * - Mid ⊂ High：Mid 卡 XZ 块逐位 ∈ High + Mid/High 卡数比 90/140 ≈ 0.64
 *   （default）/ 40/80 = 0.5（foliage）；**Mid 果 = High 果全量恒等 40**
 *   （果卡不掩码——观果资产判例）；
 * - Low 壳卡账目：fan 叶壳 = 8 fan × 2 = 16 + **果面壳不烘焙**（果点亚像
 *   素判定制——Low fruitCards 恒 0）+ 管面 120（全站点）；**Low 双卡几何
 *   互异**（管组人口差——default 葶管 120 vs foliage 0）+ foliage 恒零果卡
 *   + 壳卡 uv 契约（叶壳 = fan 叶域 + u 横向空间坐标）+ 壳卡绕向 +1；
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
import { buildOphiopogonGeometry } from '../../../../../src/runtime/procedural/tree/ophiopogon/ophiopogonGeometry';
import type { OphiopogonGeometryResult } from '../../../../../src/runtime/procedural/tree/ophiopogon/ophiopogonGeometry';
import { OPHIOPOGON_SHAPE_PROFILES } from '../../../../../src/runtime/procedural/tree/ophiopogon/ophiopogonShapeProfile';
import type { OphiopogonCardPresetId } from '../../../../../src/runtime/procedural/tree/ophiopogon/ophiopogonShapeProfile';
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
const ASSET_ID = 'asset_herb_ophiopogon';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** 资产入口 meta.triangleCount 记档值（Step 3a 实测誊写 = slot-0 High default
 *  ——入口文件对账归入口测试件〔材质 3b 并行交付，本件不 import 入口〕） */
const META_TRIANGLE_COUNT = 400;
/** slot-0 三档 × 双卡分项快照（Step 3a 探针实测 2026-10-24——结构计数类跨槽
 *  恒等 ⇒ 48 组合同值） */
const HIGH_TUBE = 120; // 5 管 × radial 4 × segs 3 × 2（族内最简管拓扑）
const HIGH_FAN = 80;
const HIGH_BRACT = 20;
const HIGH_FRUIT = 40;
const TOTAL_HIGH_DEFAULT = 400;
const TOTAL_HIGH_FOLIAGE = 160;
const MID_TUBE = 120; // 管拓扑不降（iris Mid 同判——5 管非主导，降管省面 40 ≪ 观感损失）
const MID_FAN = 40; // j%2<1 → 5/10 per fan
const MID_BRACT = 10; // 偶位 → 2/4 per 葶
const TOTAL_MID_DEFAULT = 300; // fan 40 + 苞 10 + 果 40 全量 ×2 + 管 120——结构性越 Mid 下界（measured-only）
const TOTAL_MID_FOLIAGE = 80;
const LOW_TUBE = 120; // 全站点发射（vs iris/hem 隔站抽稀的麦冬差分——省面 40 不成量级比）
const LOW_FAN_SHELLS = 16; // 8 fan × 交叉双竖壳 2
const TOTAL_LOW_DEFAULT = 152; // ⊆ [130, 300] 带内
const TOTAL_LOW_FOLIAGE = 32;

const { track, disposeAll } = createGeometryTracker<OphiopogonGeometryResult>();

function buildSlot(
  slot: number,
  level: ProceduralLevel = 'high',
  preset: OphiopogonCardPresetId = 'default',
): OphiopogonGeometryResult {
  return track(
    buildOphiopogonGeometry(
      mulberry32(morphSeedOf(ASSET_ID, slot)),
      OPHIOPOGON_SHAPE_PROFILES[Math.min(slot, OPHIOPOGON_SHAPE_PROFILES.length - 1)]!,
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
    const a = track(buildOphiopogonGeometry(mulberry32(SEED0)));
    const b = buildSlot(0, 'high', 'default');
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
    expect(a.geometry.getAttribute('aLeafRand').array).toEqual(b.geometry.getAttribute('aLeafRand').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`slot-0 三档 × 双卡分项快照：High default = 管 ${HIGH_TUBE} + fan ${HIGH_FAN}/苞片 ${HIGH_BRACT}/果 ${HIGH_FRUIT}（总面 ${TOTAL_HIGH_DEFAULT}）∥ foliage ${TOTAL_HIGH_FOLIAGE}（**总面互异型**——葶系统全链路由关闭）；Mid default ${TOTAL_MID_DEFAULT}（管 ${MID_TUBE} 不降 + fan ${MID_FAN}/苞片 ${MID_BRACT} 掩码 + 果 ${HIGH_FRUIT} 全量——**结构性越 Mid 下界 400 measured-only 记档**）∥ foliage ${TOTAL_MID_FOLIAGE}；Low default ${TOTAL_LOW_DEFAULT}（管 ${LOW_TUBE} 全站点 + 叶壳 ${LOW_FAN_SHELLS} + **果面壳不烘焙——亚像素判定制**）∥ foliage ${TOTAL_LOW_FOLIAGE}`, () => {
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
    expect(hd.stats.fruitCards).toBe(HIGH_FRUIT);
    expect(hd.stats.tubeTriangles + (HIGH_FAN + HIGH_BRACT + HIGH_FRUIT) * 2, 'High default 总面 = 400 ⊂ 草本带 ≤ 2000（细卡构型——密丛 80 卡双面 160 主导 + 最简管面 120）').toBe(TOTAL_HIGH_DEFAULT);
    expect(hf.stats.tubeTriangles + hf.stats.fanLeafCards * 2, 'High foliage 总面 = 160（fan 叶 80 恒全——双卡总面互异型）').toBe(TOTAL_HIGH_FOLIAGE);
    expect(md.stats.tubeTriangles, 'Mid 管拓扑不降 = 120（iris 同判——5 管 × 24 非主导，降管省面 40 ≪ 观感损失）').toBe(MID_TUBE);
    expect(md.stats.fanLeafCards, 'Mid fan 叶 = 奇偶位掩码 40/80（j%2<1 → 5/10 per fan）').toBe(MID_FAN);
    expect(md.stats.bractCards, 'Mid 苞片 = 偶位 10/20（2/4 per 葶）').toBe(MID_BRACT);
    expect(md.stats.fruitCards, 'Mid 果卡 = High 果卡全量恒等（果卡不掩码——观果资产判例：蓝果点层 Mid 延续）').toBe(HIGH_FRUIT);
    expect(md.stats.tubeTriangles + (MID_FAN + MID_BRACT + HIGH_FRUIT) * 2, 'Mid default 总面 = 300（结构性越 Mid 下界 400——bandPolicy measured-only 记档〔Step 1 预授权沿 foliage 先例〕）').toBe(TOTAL_MID_DEFAULT);
    expect(mf.stats.tubeTriangles + mf.stats.fanLeafCards * 2, 'Mid foliage 总面 = 80（越下界结构性记档——葶系统全链关闭）').toBe(TOTAL_MID_FOLIAGE);
    expect(ld.stats.tubeTriangles, 'Low 管面 = 120 全站点（vs iris/hem 隔站抽稀的麦冬差分：5 短管抽稀仅省 40 tri 却破最简拓扑剪影连续）').toBe(LOW_TUBE);
    expect(ld.stats.fanLeafCards, 'Low fan 叶壳 = 8 fan × 交叉双竖壳 2 = 16').toBe(LOW_FAN_SHELLS);
    expect(ld.stats.fruitCards, 'Low 果面壳不烘焙 = 恒 0（果点 7.5mm @ Low 视距亚像素判定制——观果远读身份归 3c crownBlossom 冠色行）').toBe(0);
    expect(ld.stats.tubeTriangles + ld.stats.fanLeafCards * 2, 'Low default 总面 = 152 ⊂ 草本带 [130, 300] 带内').toBe(TOTAL_LOW_DEFAULT);
    expect(lf.stats.tubeTriangles + lf.stats.fanLeafCards * 2, 'Low foliage 总面 = 32（壳卡 only——越下界结构性记档）').toBe(TOTAL_LOW_FOLIAGE);
    expect(lf.stats.fruitCards, 'Low foliage 恒零果卡').toBe(0);
  }, 60000);
});

describe('档间同源账目（发射省略不省略生成——fan 场/葶场/簇表决策档间同源）', () => {
  it('mid/low 的 fans / scapes / clusters / totalHeight 与 high 逐位全等（fan 场生成不读档位——canopy 收割面跨档一致性；rng 六组合恒等 581 锁在 Structure 分件不重复计数循环）；管拓扑派生账 120 → 120 → 120（**三档恒等零降档**——族内最简管拓扑的麦冬差分记档）', () => {
    const high = buildSlot(0);
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      const r = buildSlot(0, level);
      expect(r.stats.fans, `${level} fan 场应与 High 同源`).toEqual(high.stats.fans);
      expect(r.stats.scapes, `${level} 葶场应与 High 同源（候选生成不读档位）`).toEqual(high.stats.scapes);
      expect(r.stats.clusters, `${level} 簇表应与 High 同源（Low 叶壳 = fan 场驱动的前提）`).toEqual(high.stats.clusters);
      expect(r.stats.totalHeight, `${level} 整株高应与 High 同源`).toBeCloseTo(high.stats.totalHeight, 12);
      expect(r.stats.tubeTriangles, `${level} 管面应 = 发射计划派生值（三档恒 120——Mid 不降 + Low 全站点）`).toBe(HIGH_TUBE);
    }
  }, 30000);

  it('Mid ⊂ High（两卡种同掩码 j%2<1 奇偶位 + 果卡全量）：Mid 存活卡 XZ 块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）；Mid/High 卡数比 default 90/140 ≈ 0.64 / foliage 40/80 = 0.50；Mid 果 = High 果全量（果卡不掩码）', () => {
    for (const preset of ['default', 'foliage'] as const) {
      const high = buildSlot(0, 'high', preset);
      const mid = buildSlot(0, 'mid', preset);
      const highCards = high.stats.fanLeafCards + high.stats.caulineLeafCards + high.stats.bractCards + high.stats.fruitCards;
      const midCards = mid.stats.fanLeafCards + mid.stats.caulineLeafCards + mid.stats.bractCards + mid.stats.fruitCards;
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
        expect(ratio, `default Mid/High 卡数比应 ⊂ [0.60, 0.68]（90/140 奇偶位掩码带 + 果卡全量 40——实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.6);
        expect(ratio).toBeLessThanOrEqual(0.68);
        expect(mid.stats.fruitCards, 'default Mid 果卡应 = High 全量 40（果卡不掩码——观果资产判例）').toBe(high.stats.fruitCards);
      } else {
        expect(ratio, `foliage Mid/High 卡数比应 = 0.50（40/80 掩码带——实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.49);
        expect(ratio).toBeLessThanOrEqual(0.51);
      }
    }
  }, 30000);
});

describe('Low 壳卡（双卡分源壳模式——per fan 交叉双竖壳 ∥ 管组人口差；果面壳不烘焙判定制）', () => {
  it('Low 壳卡 uv 契约：叶壳 v ⊂ fan 叶域 [0.0, 2.97] + u = 横向空间坐标 {0,1}（与 High fan 叶烘焙卡同契约——档间 SDF 同消费）；**零果卡块**（果面壳不烘焙——亚像素判定制；观果远读身份归冠色行）；aLeafRand 同卡 6 顶点同值 ∈ [0,1) + aBend 根→尖非降 + 管组恒 0 + 绕向 +1', () => {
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
    let fruitShells = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      shells++;
      if (uv.array[base * 2 + 1]! >= 7.0) fruitShells++;
      const cardRand = rand.array[base]!;
      if (cardRand < 0 || cardRand >= 1) uBad++;
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        const u = uv.array[(base + k) * 2]!;
        if (v < 0.0 - 1e-6 || v > 2.97 + 1e-6) domainBad++; // 叶壳 = fan 叶域（全卡组仅叶壳）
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
    expect(shells, 'Low 壳卡块计数应 = 8 fan × 2 = 16').toBe(LOW_FAN_SHELLS);
    expect(fruitShells, 'Low 应零果卡块（果面壳不烘焙——7.5mm @ Low 视距亚像素判定制）').toBe(0);
    expect(domainBad, 'Low 壳卡 v 域应全 ⊂ fan 叶域（叶壳 only——果面壳不烘焙）').toBe(0);
    expect(uBad, 'Low 壳卡 u 语义应 = 横向空间坐标 + aLeafRand 同卡同值 ∈ [0,1)').toBe(0);
    expect(bendBad, 'Low 壳卡 aBend 应根→尖非降').toBe(0);
    expect(windingBad, 'Low 壳卡两三角 winding·normal 应恒 +1（014.10 绕向回归锁）').toBe(0);
    const tube = r.geometry.groups[0]!;
    let badZero = 0;
    for (let i = tube.start; i < tube.start + tube.count; i++) {
      if (rand.array[i]! !== 0 || bend.array[i]! !== 0) badZero++;
    }
    expect(badZero, 'Low 管组 aLeafRand/aBend 应恒 0').toBe(0);
  }, 30000);

  it('Low 双卡几何互异 = 管组人口差（观果资产 Low 互异草本第三例——default 葶管 120 vs foliage 管组空）：两卡叶壳同簇同量（fan 场不读 preset）+ position 互异 + default 组 0 count > 0 / foliage 组 0 count = 0（空组仍在 D15）', () => {
    const low = buildSlot(0, 'low', 'default');
    const lowFoliage = buildSlot(0, 'low', 'foliage');
    expect(low.geometry.groups[0]!.count / 3, 'Low default 管面 = 120（全站点——Low 身份轴：葶竖线剪影）').toBe(LOW_TUBE);
    expect(lowFoliage.geometry.groups[0]!.count, 'Low foliage 管组应 count 0（空组仍在——D15）').toBe(0);
    expect(low.geometry.groups, 'Low foliage 应仍恰 2 组').toHaveLength(2);
    expect(low.stats.fanLeafCards, 'Low 双卡叶壳应同簇同量（fan 场不读 preset）').toBe(lowFoliage.stats.fanLeafCards);
    expect(
      low.geometry.getAttribute('position').array.length !== (lowFoliage.geometry.getAttribute('position').array as ArrayLike<number>).length ||
        !arraysEqual(
          low.geometry.getAttribute('position').array as ArrayLike<number>,
          lowFoliage.geometry.getAttribute('position').array as ArrayLike<number>,
        ),
      'Low 双卡 position 应互异（管组人口差——presetSplitsGeometry 的 Low 侧语义，观果资产草本第三例）',
    ).toBe(true);
    expect(low.stats.fruitCards, 'Low default 果卡 = 0（果面壳不烘焙——判定制非卡差）').toBe(lowFoliage.stats.fruitCards);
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
        assertBuildDeterminism('ophiopogon', {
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
  it(`总面全表基线对账（16 键实测 vs herb-engineering-baseline——期望值唯一源；ophiopogon default 全键 [${TOTAL_HIGH_DEFAULT}, ${TOTAL_MID_DEFAULT}, ${TOTAL_LOW_DEFAULT}] ∥ foliage [${TOTAL_HIGH_FOLIAGE}, ${TOTAL_MID_FOLIAGE}, ${TOTAL_LOW_FOLIAGE}]；High default 400 ⊂ 草本带 ≤ 2000 带内〔细卡构型〕，Mid default 300 结构性越下界 measured-only 记档 / Low default 152 ⊆ [130, 300] 带内；foliage 160/80/32 measured-only 越下界记档）+ 每组合每档 assertSweepComboHealth（恰 2 组 + 组账守恒 + minY 贴地 + 法线有限）+ 档间比率带（assertSpanRatioBandAgainstBaseline）+ 结构均匀性（assertStructuralUniformityAgainstBaseline）；meta.triangleCount = ${META_TRIANGLE_COUNT}（Step 3a 实测常量——入口对账归入口测试件）`, () => {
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
            cardCount: r.stats.fanLeafCards + r.stats.caulineLeafCards + r.stats.bractCards + r.stats.fruitCards,
            minY: spans[level]!.minY,
            nonFiniteNormals: nonFinite,
          });
        }
        measuredTotals[key] = row;
        combos.push(key);
        // 档间轮廓连续（比率带——档间身份一致「同一丛远近都是那丛」；hx 基壳
        // 宽幅吞并 fan 真实水平外沿——窄丛剪影真宽度）
        assertSpanRatioBandAgainstBaseline('ophiopogon', { high: spans.high!, mid: spans.mid!, low: spans.low! }, key);
      }
    }
    expect(combos, '横扫断言面非空（8 槽 × 双卡 16 组合每组合均已断言）').toHaveLength(16);
    assertStructuralUniformityAgainstBaseline('ophiopogon', measuredTotals);
    assertTriSweepAgainstBaseline('ophiopogon', measuredTotals, META_TRIANGLE_COUNT);
  }, 300000);
});
