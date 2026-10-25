/**
 * tests/runtime/procedural/tree/hosta/hostaLod.test.ts —— 玉簪 LOD 三档
 * 几何不变量测试（T015.4 Step 3a——分件组织对称 iris/hemerocallis/ophiopogon
 * Lod 先例；**族级断言走 herbFamilyHarness（T015.1h）**〔D49 #4：预算带 /
 * 档间比率带 / 结构均匀性 / 组合健康 / meta 声明面由 harness 承载（期望值
 * 唯一源 = herb-engineering-baseline.json hosta 行——本 Step 实测回填），
 * 本件保留玉簪档间资产语义面〕）。本地快照 = Step 3a 探针实测 2026-10-25；
 * 规范种子 morphSeedOf。**入口 meta 不 import 对账**（metaTriangleCount 以
 * Step 3a 实测常量消费，入口对账归入口测试件）。
 *
 * **LOD 发射计划（hostaGeometry 模块头——档位只改「发射」，骨架/fan/葶系统
 * 决策与 rng 消费序全档同源；玉簪差分④）**：High = 全结构（缺省档 462）；
 * Mid = **非花卡奇偶位掩码 + 花卡 40 全量**（观花资产判例——iris/hem「花卡
 * 不掩码」第三例：白花层 = 夜开盛花身份 Mid 延续）+ **管拓扑不降**
 * （iris/oph 同判——5 管 × 250 非主导且 Mid 396 贴 400 下界，降管省面 ≪
 * 高葶近景圆度保持）；Mid default = 396 **结构性越 Mid 下界 400**——少叶
 * 构型真实面数需求低的结构性结果（bandPolicy 按卡分 measured-only 记档
 * 〔Step 1 裁定 7 预授权——oph default Mid 300 同判第二型第二例〕）；
 * Low = **per fan 交叉双竖壳卡 2 枚 × 4 = 8 + 花面壳全量 40 + 管降档
 * radial 4 × 隔站 2 → 24/管 × 5 = 120**（**vs oph Low 管全站点的玉簪差分
 * 记档**：5 高葶 250 管面占 High 462 的 54% 主导——Low 降管省 130 tri 成
 * 量级比〔oph 5 短管抽稀仅省 40 的反对位〕且 radial 4 圆度下限保高葶竖线
 * 剪影）+ **大型绿苞不烘焙**（绿件归葶区近读——hem 同判；白花层远读 =
 * 花面壳全量承载）——default Low = 16 + 80 + 120 = **216 ⊆ [130, 300]
 * 带内**、与 foliage Low 16 互异（管组人口差——观花资产 Low 双卡几何互异
 * 草本第四例）；foliage 三档 = 葶系统全链关闭（32/16/16——越下界结构性
 * 记档 measured-only 第四例）。
 *
 * **档间轮廓连续实测带（Step 3a 探针 2026-10-25——16 组合相对带，成员行
 * 回填）**：Mid/High span 比 xz ⊆ [0.677, 1.000] / y ⊆ [0.835, 1.000]
 * （16 叶少叶丛 Mid 掩码削极值卡——j=0/2 存活位代表域保位的分位窄带结果；
 * 成员行 [0.66, 1.001] 外沿留余量锁 + familyEnvelope mid 下界机械扩展
 * 0.80 → 0.66 记档）；Low/High 高比 ⊆ [0.960, 1.170]（壳卡吞并 + 花面壳
 * 全量顶位保全）；宽比 ⊆ [1.011, 1.506]（螺旋莲座 hx 基双位壳宽幅吞并）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildHostaGeometry 三档 × 双卡）：
 * - High 逐位不动：三缺省调用 = 显式 'high' + 'default' 逐位相等；slot-0
 *   三档 × 双卡分项快照（462/32/396/16/216/16 + 卡分项账）；
 * - 档间同源账目：mid/low 的 fans/scapes/clusters/totalHeight 与 high 逐位
 *   全等（fan 场/葶场不读档位）；管拓扑派生账 250 → 250 → 120（Mid 不降 +
 *   Low 降档 radial 4 × 隔站 2 的玉簪差分）；
 * - Mid ⊂ High：Mid 卡 XZ 块逐位 ∈ High + Mid/High 卡数比 73/106 ≈ 0.69
 *   （default）/ 8/16 = 0.5（foliage）；**Mid 花 = High 花全量恒等 40**
 *   （花卡不掩码——观花资产判例）；
 * - Low 壳卡账目：fan 叶壳 = 4 fan × 2 = 8 + **花面壳全量 40**（白花层
 *   远读承载）+ **大苞零卡** + 管面 120（radial 4 × 隔站 2）；**Low 双卡
 *   几何互异**（管组人口差——default 葶管 120 vs foliage 0）+ foliage
 *   恒零花卡 + 壳卡 uv 契约（叶壳 = fan 叶域 + u 横向空间坐标；花面壳 =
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
import { buildHostaGeometry } from '../../../../../src/runtime/procedural/tree/hosta/hostaGeometry';
import type { HostaGeometryResult } from '../../../../../src/runtime/procedural/tree/hosta/hostaGeometry';
import { HOSTA_SHAPE_PROFILES } from '../../../../../src/runtime/procedural/tree/hosta/hostaShapeProfile';
import type { HostaCardPresetId } from '../../../../../src/runtime/procedural/tree/hosta/hostaShapeProfile';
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
const ASSET_ID = 'asset_herb_hosta';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** 资产入口 meta.triangleCount 记档值（Step 3a 实测誊写 = slot-0 High default
 *  ——入口文件对账归入口测试件） */
const META_TRIANGLE_COUNT = 462;
/** slot-0 三档 × 双卡分项快照（Step 3a 探针实测 2026-10-25——结构计数类跨槽
 *  恒等 ⇒ 48 组合同值） */
const HIGH_TUBE = 250; // 5 管 × radial 5 × segs 5 × 2（高葶近景圆度档）
const HIGH_FAN = 16;
const HIGH_CAULINE = 10;
const HIGH_BRACT = 40;
const HIGH_FLOWER = 40;
const TOTAL_HIGH_DEFAULT = 462;
const TOTAL_HIGH_FOLIAGE = 32;
const MID_TUBE = 250; // 管拓扑不降（iris/oph 同判——Mid 396 贴 400 下界近景圆度保持优先）
const MID_FAN = 8; // j%2<1 → 2/4 per fan
const MID_CAULINE = 5; // 偶位 → 1/2 per 葶
const MID_BRACT = 20; // 偶位 → 4/8 per 葶
const TOTAL_MID_DEFAULT = 396; // fan 8 + 茎生叶 5 + 苞 20 掩码 + 花 40 全量 ×2 + 管 250——结构性越 Mid 下界（measured-only）
const TOTAL_MID_FOLIAGE = 16;
const LOW_TUBE = 120; // radial 4 × 隔站 2 → 24/管 × 5（vs oph 全站点的体量差分——250 管面占 High 54% 主导）
const LOW_FAN_SHELLS = 8; // 4 fan × 交叉双竖壳 2
const LOW_FLOWER_SHELLS = 40; // 花面壳全量（白花层远读承载——观花资产判例）
const TOTAL_LOW_DEFAULT = 216; // ⊆ [130, 300] 带内
const TOTAL_LOW_FOLIAGE = 16;

const { track, disposeAll } = createGeometryTracker<HostaGeometryResult>();

function buildSlot(
  slot: number,
  level: ProceduralLevel = 'high',
  preset: HostaCardPresetId = 'default',
): HostaGeometryResult {
  return track(
    buildHostaGeometry(
      mulberry32(morphSeedOf(ASSET_ID, slot)),
      HOSTA_SHAPE_PROFILES[Math.min(slot, HOSTA_SHAPE_PROFILES.length - 1)]!,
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
    const a = track(buildHostaGeometry(mulberry32(SEED0)));
    const b = buildSlot(0, 'high', 'default');
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
    expect(a.geometry.getAttribute('aLeafRand').array).toEqual(b.geometry.getAttribute('aLeafRand').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`slot-0 三档 × 双卡分项快照：High default = 管 ${HIGH_TUBE} + fan ${HIGH_FAN}/茎生叶 ${HIGH_CAULINE}/外苞 ${HIGH_BRACT}/花 ${HIGH_FLOWER}（总面 ${TOTAL_HIGH_DEFAULT}）∥ foliage ${TOTAL_HIGH_FOLIAGE}（**总面互异型**——葶系统全链路由关闭）；Mid default ${TOTAL_MID_DEFAULT}（管 ${MID_TUBE} 不降 + fan ${MID_FAN}/茎生叶 ${MID_CAULINE}/外苞 ${MID_BRACT} 掩码 + 花 ${HIGH_FLOWER} 全量——**结构性越 Mid 下界 400 measured-only 记档**）∥ foliage ${TOTAL_MID_FOLIAGE}；Low default ${TOTAL_LOW_DEFAULT}（管 ${LOW_TUBE} 降档 + 叶壳 ${LOW_FAN_SHELLS} + 花面壳 ${LOW_FLOWER_SHELLS} 全量 + **大苞不烘焙**）∥ foliage ${TOTAL_LOW_FOLIAGE}`, () => {
    const hd = buildSlot(0, 'high', 'default');
    const hf = buildSlot(0, 'high', 'foliage');
    const md = buildSlot(0, 'mid', 'default');
    const mf = buildSlot(0, 'mid', 'foliage');
    const ld = buildSlot(0, 'low', 'default');
    const lf = buildSlot(0, 'low', 'foliage');
    expect(hd.stats.tubeTriangles).toBe(HIGH_TUBE);
    expect(hd.stats.fanLeafCards).toBe(HIGH_FAN);
    expect(hd.stats.caulineLeafCards, '茎生叶回归——跨档账目位').toBe(HIGH_CAULINE);
    expect(hd.stats.bractCards).toBe(HIGH_BRACT);
    expect(hd.stats.flowerCards).toBe(HIGH_FLOWER);
    expect(hd.stats.tubeTriangles + (HIGH_FAN + HIGH_CAULINE + HIGH_BRACT + HIGH_FLOWER) * 2, 'High default 总面 = 462 ⊂ 草本带 ≤ 2000（少叶大卡构型——16 大卡双面 32 + 高葶管面 250 主导）').toBe(TOTAL_HIGH_DEFAULT);
    expect(hf.stats.tubeTriangles + hf.stats.fanLeafCards * 2, 'High foliage 总面 = 32（fan 叶 16 恒全——双卡总面互异型）').toBe(TOTAL_HIGH_FOLIAGE);
    expect(md.stats.tubeTriangles, 'Mid 管拓扑不降 = 250（iris/oph 同判——5 管非主导且 Mid 396 贴 400 下界）').toBe(MID_TUBE);
    expect(md.stats.fanLeafCards, 'Mid fan 叶 = 奇偶位掩码 8/16（j%2<1 → 2/4 per fan）').toBe(MID_FAN);
    expect(md.stats.caulineLeafCards, 'Mid 茎生叶 = 偶位 5/10（1/2 per 葶）').toBe(MID_CAULINE);
    expect(md.stats.bractCards, 'Mid 外苞 = 偶位 20/40（4/8 per 葶）').toBe(MID_BRACT);
    expect(md.stats.flowerCards, 'Mid 花卡 = High 花卡全量恒等（花卡不掩码——观花资产判例：白花层 Mid 延续）').toBe(HIGH_FLOWER);
    expect(md.stats.bloomOpenCards, 'Mid 开相 20 恒值（人口门在卡内容路由层——掩码不动花卡）').toBe(20);
    expect(md.stats.tubeTriangles + (MID_FAN + MID_CAULINE + MID_BRACT + HIGH_FLOWER) * 2, 'Mid default 总面 = 396（结构性越 Mid 下界 400——bandPolicy measured-only 记档〔Step 1 裁定 7 预授权〕）').toBe(TOTAL_MID_DEFAULT);
    expect(mf.stats.tubeTriangles + mf.stats.fanLeafCards * 2, 'Mid foliage 总面 = 16（越下界结构性记档——葶系统全链关闭）').toBe(TOTAL_MID_FOLIAGE);
    expect(ld.stats.tubeTriangles, 'Low 管面 = 120（radial 4 × 隔站 2 → 24/管 × 5——vs oph 全站点的体量差分：5 高葶 250 管面占 High 54% 主导）').toBe(LOW_TUBE);
    expect(ld.stats.fanLeafCards, 'Low fan 叶壳 = 4 fan × 交叉双竖壳 2 = 8').toBe(LOW_FAN_SHELLS);
    expect(ld.stats.flowerCards, 'Low 花面壳 = 全量 40（白花层远读承载——观花资产判例；密蕾串 + 顶位花位保 lowH 档间轮廓连续）').toBe(LOW_FLOWER_SHELLS);
    expect(ld.stats.bloomOpenCards, 'Low 开相 20 恒值（花面壳同派生位姿——人口门路由不随档变）').toBe(20);
    expect(ld.stats.caulineLeafCards, 'Low 茎生叶不烘焙（壳卡模式簇内卡不烘焙）').toBe(0);
    expect(ld.stats.bractCards, 'Low 大苞不烘焙（绿件归葶区近读——hem 同判；白花层远读 = 花面壳承载）').toBe(0);
    expect(ld.stats.tubeTriangles + ld.stats.fanLeafCards * 2 + ld.stats.flowerCards * 2, 'Low default 总面 = 216 ⊂ 草本带 [130, 300] 带内').toBe(TOTAL_LOW_DEFAULT);
    expect(lf.stats.tubeTriangles + lf.stats.fanLeafCards * 2, 'Low foliage 总面 = 16（壳卡 only——越下界结构性记档）').toBe(TOTAL_LOW_FOLIAGE);
    expect(lf.stats.flowerCards, 'Low foliage 恒零花卡').toBe(0);
  }, 60000);
});

describe('档间同源账目（发射省略不省略生成——fan 场/葶场/簇表决策档间同源）', () => {
  it('mid/low 的 fans / scapes / clusters / totalHeight 与 high 逐位全等（fan 场生成不读档位——canopy 收割面跨档一致性；rng 六组合恒等 449 锁在 Structure 分件不重复计数循环）；管拓扑派生账 250 → 250 → 120（Mid 不降〔iris/oph 同判〕+ Low 降档 radial 4 × 隔站 2〔玉簪差分④〕）', () => {
    const high = buildSlot(0);
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      const r = buildSlot(0, level);
      expect(r.stats.fans, `${level} fan 场应与 High 同源`).toEqual(high.stats.fans);
      expect(r.stats.scapes, `${level} 葶场应与 High 同源（候选生成不读档位）`).toEqual(high.stats.scapes);
      expect(r.stats.clusters, `${level} 簇表应与 High 同源（Low 叶壳 = fan 场驱动的前提）`).toEqual(high.stats.clusters);
      expect(r.stats.totalHeight, `${level} 整株高应与 High 同源`).toBeCloseTo(high.stats.totalHeight, 12);
    }
    expect(buildSlot(0, 'mid').stats.tubeTriangles, 'Mid 管面应 = 发射计划派生值 250（不降）').toBe(HIGH_TUBE);
    expect(buildSlot(0, 'low').stats.tubeTriangles, 'Low 管面应 = 24/管 × 5 = 120（radial 4 × 隔站 2 恒保末站——thinStations 索引判）').toBe(LOW_TUBE);
  }, 30000);

  it('Mid ⊂ High（两卡种同掩码 j%2<1 奇偶位 + 花卡全量）：Mid 存活卡 XZ 块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）；Mid/High 卡数比 default 73/106 ≈ 0.69 / foliage 8/16 = 0.50；Mid 花 = High 花全量（花卡不掩码）', () => {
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
        expect(ratio, `default Mid/High 卡数比应 ⊂ [0.66, 0.72]（73/106 奇偶位掩码带 + 花卡全量 40——实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.66);
        expect(ratio).toBeLessThanOrEqual(0.72);
        expect(mid.stats.flowerCards, 'default Mid 花卡应 = High 全量 40（花卡不掩码——观花资产判例）').toBe(high.stats.flowerCards);
      } else {
        expect(ratio, `foliage Mid/High 卡数比应 = 0.50（8/16 掩码带——实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.49);
        expect(ratio).toBeLessThanOrEqual(0.51);
      }
    }
  }, 30000);
});

describe('Low 壳卡（双卡分源壳模式——per fan 交叉双竖壳 + 花面壳全量 ∥ 管组人口差；大苞不烘焙判定制）', () => {
  it('Low 壳卡 uv 契约：叶壳 v ⊂ fan 叶域 [0.0, 2.97] + u = 横向空间坐标 {0,1}（与 High fan 叶烘焙卡同契约——档间 SDF 同消费）；**花面壳 v ⊂ 花卡域 [7.0, 9.95] 全量 40**（白花层远读承载——卡心锚同值双消费保持）；aLeafRand 同卡 6 顶点同值 + aBend 根→尖非降 + 管组恒 0 + 绕向 +1', () => {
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
    let leafShells = 0;
    let flowerShells = 0;
    for (let base = card.start; base < card.start + card.count; base += 6) {
      const isFlowerShell = uv.array[base * 2 + 1]! >= 7.0;
      if (isFlowerShell) flowerShells++;
      else leafShells++;
      const cardRand = rand.array[base]!;
      for (let k = 0; k < 6; k++) {
        const v = uv.array[(base + k) * 2 + 1]!;
        const u = uv.array[(base + k) * 2]!;
        if (isFlowerShell) {
          if (v < 7.0 - 1e-6 || v > 9.95 + 1e-6) domainBad++; // 花面壳 = 花卡域
          if (u !== cardRand) uBad++; // 卡心锚 s_c 同值双消费（014.10R）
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
    expect(leafShells, 'Low 叶壳块计数应 = 4 fan × 2 = 8').toBe(LOW_FAN_SHELLS);
    expect(flowerShells, 'Low 花面壳块计数应 = 全量 40（白花层远读承载——观花资产判例）').toBe(LOW_FLOWER_SHELLS);
    expect(domainBad, 'Low 壳卡 v 域应分流叶壳 ⊂ fan 叶域 + 花面壳 ⊂ 花卡域（零其它域块）').toBe(0);
    expect(uBad, 'Low 壳卡 u 语义应按卡种分域（叶壳横向坐标 / 花面壳卡心锚）+ aLeafRand 同卡同值').toBe(0);
    expect(bendBad, 'Low 壳卡 aBend 应根→尖非降').toBe(0);
    expect(windingBad, 'Low 壳卡两三角 winding·normal 应恒 +1（014.10 绕向回归锁）').toBe(0);
    const tube = r.geometry.groups[0]!;
    let badZero = 0;
    for (let i = tube.start; i < tube.start + tube.count; i++) {
      if (rand.array[i]! !== 0 || bend.array[i]! !== 0) badZero++;
    }
    expect(badZero, 'Low 管组 aLeafRand/aBend 应恒 0').toBe(0);
  }, 30000);

  it('Low 双卡几何互异 = 管组人口差（观花资产 Low 互异草本第四例——default 葶管 120 + 花面壳 vs foliage 管组空）：两卡叶壳同簇同量（fan 场不读 preset）+ position 互异 + default 组 0 count > 0 / foliage 组 0 count = 0（空组仍在 D15）', () => {
    const low = buildSlot(0, 'low', 'default');
    const lowFoliage = buildSlot(0, 'low', 'foliage');
    expect(low.geometry.groups[0]!.count / 3, 'Low default 管面 = 120（降档发射——Low 身份轴：高葶竖线剪影）').toBe(LOW_TUBE);
    expect(lowFoliage.geometry.groups[0]!.count, 'Low foliage 管组应 count 0（空组仍在——D15）').toBe(0);
    expect(low.geometry.groups, 'Low foliage 应仍恰 2 组').toHaveLength(2);
    expect(low.stats.fanLeafCards, 'Low 双卡叶壳应同簇同量（fan 场不读 preset）').toBe(lowFoliage.stats.fanLeafCards);
    expect(
      low.geometry.getAttribute('position').array.length !== (lowFoliage.geometry.getAttribute('position').array as ArrayLike<number>).length ||
        !arraysEqual(
          low.geometry.getAttribute('position').array as ArrayLike<number>,
          lowFoliage.geometry.getAttribute('position').array as ArrayLike<number>,
        ),
      'Low 双卡 position 应互异（管组人口差 + 花面壳人口差——presetSplitsGeometry 的 Low 侧语义，观花资产草本第四例）',
    ).toBe(true);
    expect(lowFoliage.stats.flowerCards, 'Low foliage 恒零花卡（葶系统全链关闭的 Low 侧）').toBe(0);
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
        assertBuildDeterminism('hosta', {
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
  it(`总面全表基线对账（16 键实测 vs herb-engineering-baseline——期望值唯一源；hosta default 全键 [${TOTAL_HIGH_DEFAULT}, ${TOTAL_MID_DEFAULT}, ${TOTAL_LOW_DEFAULT}] ∥ foliage [${TOTAL_HIGH_FOLIAGE}, ${TOTAL_MID_FOLIAGE}, ${TOTAL_LOW_FOLIAGE}]；High default 462 ⊂ 草本带 ≤ 2000 带内〔少叶大卡构型〕，Mid default 396 结构性越下界 measured-only 记档 / Low default 216 ⊆ [130, 300] 带内；foliage 32/16/16 measured-only 越下界记档）+ 每组合每档 assertSweepComboHealth（恰 2 组 + 组账守恒 + minY 贴地 + 法线有限）+ 档间比率带（assertSpanRatioBandAgainstBaseline）+ 结构均匀性（assertStructuralUniformityAgainstBaseline）；meta.triangleCount = ${META_TRIANGLE_COUNT}（Step 3a 实测常量——入口对账归入口测试件）`, () => {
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
        // 档间轮廓连续（比率带——档间身份一致「同一丛远近都是那丛」；螺旋莲座
        // hx 基双位壳宽幅吞并真实水平外沿）
        assertSpanRatioBandAgainstBaseline('hosta', { high: spans.high!, mid: spans.mid!, low: spans.low! }, key);
      }
    }
    expect(combos, '横扫断言面非空（8 槽 × 双卡 16 组合每组合均已断言）').toHaveLength(16);
    assertStructuralUniformityAgainstBaseline('hosta', measuredTotals);
    assertTriSweepAgainstBaseline('hosta', measuredTotals, META_TRIANGLE_COUNT);
  }, 300000);
});
