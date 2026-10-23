/**
 * tests/runtime/procedural/tree/iris/irisLod.test.ts —— 鸢尾 LOD 三档几何不变量
 * 测试（T015.1 Step 3a 补缺轮——分件组织对称 nerium/syringa Lod 先例；**族级
 * 断言走 herbFamilyHarness（T015.1h）**〔D49 #4：预算带 / 档间比率带 / 结构
 * 均匀性 / 组合健康 / meta 声明面由 harness 承载（期望值唯一源 =
 * herb-engineering-baseline.json），本件保留 iris 档间资产语义面〕）。本地
 * 快照 = Step 3a 探针实测 2026-10-22；规范种子 morphSeedOf。
 *
 * **LOD 发射计划（irisGeometry 模块头——档位只改「发射」，骨架/fan/葶系统
 * 决策与 rng 消费序全档同源）**：High = 全结构（缺省档）；Mid = **非花卡奇偶
 * 位掩码 + 花卡 18 全量**（观花资产判例——「花卡不掩码」花身份 Mid 全量延续
 * ：fan 叶 j%2<1 → 20/35 + 茎生叶/苞片偶位 → 3/6 + 6/12）+ **管拓扑 Mid 不降**
 * （葶管 40 tri/管 = 5.5mm 径近景圆度下限档——降管省面 ≪ 卡掩码省面且破近距
 * 圆度）；Low = **per fan 交叉双竖壳卡 2 枚 + default 花面壳卡（每苞首位花
 * 4/葶 × 3 = 12——High 花卡同派生函数零 rng ⇒ Low 双卡 rng 消费仍恒等）+
 * 管系统隔站抽稀（radial 4 + stationStep 2 → 16 tri/管 × 9 = 144——葶竖线
 * 身份轴的低档剪影保留）**；foliage 三档 = 葶系统全链关闭（70/40/20——越下界
 * 结构性记档）。
 *
 * **预算带实测记档（lod-spec §5.3 草本候选带首数据点——实测 = 结构性上限 =
 * 实测值：全结构位无存活过滤，8 槽 48 组合逐组合同值〔结构计数跨槽恒等〕；
 * 越带报主代理不自行调带）**：**High default 502 < 推算带下界 ~3300 结构性
 * 越下界**（少大卡构型——nandina 同型：草本大卡真比例构型卡少面少属结构性，
 * vs 灌木 3888 小卡候选）；Mid default 454 ⊆ [400, 1700] 带内；Low default
 * 188 ⊆ [130, 530] 带内；**foliage 侧 High 70 / Mid 40 / Low 20 全越下界**
 * （葶系统全链关闭的结构性结果——非密度缺陷）。回写 §5.2 草本行归主代理
 * 锁定轮。
 *
 * **档间轮廓连续实测带（Step 3a 探针 2026-10-22——8 槽 × 双卡 16 组合相对
 * 带）**：Mid/High span 比 h ⊆ [0.98, 1.000] / w ⊆ [0.82, 1.000]（实测 min
 * 0.8194——偶位掩码可能削去极值卡；Mid 不涨出 High）；Low/High span 比 h ⊆
 * [1.03, 1.10]（壳卡半幅 = fan 包络 × 1.05——吞并叶长 + 外弓代表域） / w ⊆
 * [0.99, 1.53]（正交位体量壳的宽侧——窄丛槽〔slot-6 foliage 1.52〕相对比
 * 大；绝对 ΔW ≤ ~0.14m ⊂ M3 草本 3m 机位帧的档间容差）。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildIrisGeometry 三档 × 双卡，与资产
 * 入口契约分件互补——本文件锁「档间不变量怎么成立」）：
 * - High 逐位不动：三缺省调用 = 显式 'high' + 'default' 逐位相等；slot-0
 *   三档 × 双卡分项快照（502/70/454/40/188/20 + 卡分项账）；
 * - 档间同源账目：mid/low 的 fans/scapes/clusters/totalHeight 与 high 逐位
 *   全等（fan 场/葶场不读档位——发射省略不省略生成）；管拓扑派生账 360 →
 *   360 → 144；
 * - Mid ⊂ High：Mid 卡 XZ 块逐位 ∈ High + Mid/High 卡数比 47/71 ≈ 0.662
 *   （default）/ 20/35 ≈ 0.571（foliage）；**Mid 花 = High 花全量恒等**（花卡
 *   不掩码——观花资产花身份 Mid 全量延续的草本版）；
 * - Low 壳卡账目：fan 叶壳 = 5 fan × 2 = 10（交叉双竖壳——扇形竖剪影 + 体量
 *   位）+ **default 花面壳卡 12 = 每苞首位花（ordinal%10 = 0——4/葶 × 3，
 *   High 花卡同派生位姿零 rng）** + 管面 144（radial 4 × 隔站 2）；**Low 双卡
 *   几何互异**（花面壳卡人口差——观花资产花面壳草本首例）+ foliage 恒零花卡
 *   + 壳卡 uv 契约（叶壳 = fan 叶域 + u 横向空间坐标 / 花面壳 = 花域 + u =
 *   卡心横向锚 s_c = aLeafRand 同值——与 High 花卡双契约一致）+ 壳卡绕向 +1；
 * - Mid/Low 确定性（同 seed 同档同卡源两次构建逐位复现）；
 * - 48 组合横扫：全组合同值断言（结构计数跨槽恒等的最强形式）+ 预算带对账
 *   （越下界记档——断言实值不断言带）+ 组合结构健康（恰 2 组 + 组账守恒 +
 *   minY 贴地 + 法线有限）+ 档间轮廓连续相对带 + meta.triangleCount = slot-0
 *   High default 502 声明面自洽。
 * 边界：构建产物 afterEach 统一 dispose；构建集中在横扫单测内复用。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildIrisGeometry } from '../../../../../src/runtime/procedural/tree/iris/irisGeometry';
import type { IrisGeometryResult } from '../../../../../src/runtime/procedural/tree/iris/irisGeometry';
import { IRIS_SHAPE_PROFILES } from '../../../../../src/runtime/procedural/tree/iris/irisShapeProfile';
import type { IrisCardPresetId } from '../../../../../src/runtime/procedural/tree/iris/irisShapeProfile';
import { createGeometryTracker, leafCardXZ, spanOf } from '../../../../support/procedural-tree/geometryHarness';
import {
  assertBuildDeterminism,
  assertSpanRatioBandAgainstBaseline,
  assertStructuralUniformityAgainstBaseline,
  assertSweepComboHealth,
  assertTriSweepAgainstBaseline,
} from '../../../../support/procedural-tree/herbFamilyHarness';
import type { HerbTotalsMap } from '../../../../support/procedural-tree/herbFamilyHarness';
import { meta } from '../../../../../src/runtime/procedural/assets/asset_herb_iris.asset';

const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
const ASSET_ID = 'asset_herb_iris';
const SEED0 = morphSeedOf(ASSET_ID, 0);
/** slot-0 三档 × 双卡分项快照（Step 3a 探针实测 2026-10-22——结构计数类跨槽
 *  恒等 ⇒ 48 组合同值） */
const HIGH_TUBE = 360;
const HIGH_FAN = 35;
const HIGH_CAULINE = 6;
const HIGH_BRACT = 12;
const HIGH_FLOWER = 18;
const TOTAL_HIGH_DEFAULT = 502;
const TOTAL_HIGH_FOLIAGE = 70;
const MID_FAN = 20;
const MID_CAULINE = 3;
const MID_BRACT = 6;
const TOTAL_MID_DEFAULT = 454;
const TOTAL_MID_FOLIAGE = 40;
const LOW_TUBE = 144; // radial 4 × stationStep 2（隔站抽稀恒保末站：5 站 → 3 站 → 2 段 × 4 × 2 = 16 tri/管 × 9）
const LOW_FAN_SHELLS = 10; // 5 fan × 交叉双竖壳 2
const LOW_FLOWER_SHELLS = 12; // 每苞首位花（ordinal%10 = 0——4/葶 × 3）
const TOTAL_LOW_DEFAULT = 188;
const TOTAL_LOW_FOLIAGE = 20;
/** 档间轮廓连续相对带 = herbFamilyHarness spanRatio 消费（T015.1h 迁移——期望值
 *  唯一源 = herb-engineering-baseline.json spanRatio.members.iris：mid/high 比
 *  [0.80, 1.001] / low/high 高比 [1.0, 1.11] / 宽比 [0.98, 1.55]，Step 3a 探针
 *  实测带外沿留余量锁——实测 mid h ⊆ [0.98, 1.000] / w ⊆ [0.819, 1.000] /
 *  low h ⊆ [1.031, 1.096] / w ⊆ [0.995, 1.523]） */

const { track, disposeAll } = createGeometryTracker<IrisGeometryResult>();

function buildSlot(
  slot: number,
  level: ProceduralLevel = 'high',
  preset: IrisCardPresetId = 'default',
): IrisGeometryResult {
  return track(
    buildIrisGeometry(
      mulberry32(morphSeedOf(ASSET_ID, slot)),
      IRIS_SHAPE_PROFILES[Math.min(slot, IRIS_SHAPE_PROFILES.length - 1)]!,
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
    const a = track(buildIrisGeometry(mulberry32(SEED0)));
    const b = buildSlot(0, 'high', 'default');
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    expect(a.geometry.getAttribute('aBend').array).toEqual(b.geometry.getAttribute('aBend').array);
    expect(a.geometry.getAttribute('aLeafRand').array).toEqual(b.geometry.getAttribute('aLeafRand').array);
    expect(a.stats).toEqual(b.stats);
  }, 30000);

  it(`slot-0 三档 × 双卡分项快照：High default = 管 ${HIGH_TUBE} + fan ${HIGH_FAN}/茎生叶 ${HIGH_CAULINE}/苞片 ${HIGH_BRACT}/花 ${HIGH_FLOWER}（总面 ${TOTAL_HIGH_DEFAULT}）∥ foliage ${TOTAL_HIGH_FOLIAGE}（**总面互异型**——葶系统全链路由关闭 vs 灌木置换守恒型同值的差分）；Mid default ${TOTAL_MID_DEFAULT}（fan ${MID_FAN}/茎生叶 ${MID_CAULINE}/苞片 ${MID_BRACT}/花 ${HIGH_FLOWER} 全量）∥ foliage ${TOTAL_MID_FOLIAGE}；Low default ${TOTAL_LOW_DEFAULT}（管 ${LOW_TUBE} + 叶壳 ${LOW_FAN_SHELLS} + 花面壳 ${LOW_FLOWER_SHELLS}）∥ foliage ${TOTAL_LOW_FOLIAGE}`, () => {
    const hd = buildSlot(0, 'high', 'default');
    const hf = buildSlot(0, 'high', 'foliage');
    const md = buildSlot(0, 'mid', 'default');
    const mf = buildSlot(0, 'mid', 'foliage');
    const ld = buildSlot(0, 'low', 'default');
    const lf = buildSlot(0, 'low', 'foliage');
    expect(hd.stats.tubeTriangles).toBe(HIGH_TUBE);
    expect(hd.stats.fanLeafCards).toBe(HIGH_FAN);
    expect(hd.stats.caulineLeafCards).toBe(HIGH_CAULINE);
    expect(hd.stats.bractCards).toBe(HIGH_BRACT);
    expect(hd.stats.flowerCards).toBe(HIGH_FLOWER);
    expect(hd.stats.tubeTriangles + (HIGH_FAN + HIGH_CAULINE + HIGH_BRACT + HIGH_FLOWER) * 2, 'High default 总面 = 502').toBe(TOTAL_HIGH_DEFAULT);
    expect(hf.stats.tubeTriangles + hf.stats.fanLeafCards * 2, 'High foliage 总面 = 70（fan 叶 35 恒全——双卡总面互异型）').toBe(TOTAL_HIGH_FOLIAGE);
    expect(md.stats.tubeTriangles, 'Mid 管拓扑不降（近景圆度下限档——降管省面 ≪ 卡掩码省面且破近距圆度）').toBe(HIGH_TUBE);
    expect(md.stats.fanLeafCards, 'Mid fan 叶 = 奇偶位掩码 20/35（j%2<1）').toBe(MID_FAN);
    expect(md.stats.caulineLeafCards, 'Mid 茎生叶 = 偶位 3/6').toBe(MID_CAULINE);
    expect(md.stats.bractCards, 'Mid 苞片 = 偶位 6/12').toBe(MID_BRACT);
    expect(md.stats.flowerCards, 'Mid 花卡 = High 花卡全量恒等（花卡不掩码——观花资产花身份 Mid 全量延续）').toBe(HIGH_FLOWER);
    expect(md.stats.tubeTriangles + (MID_FAN + MID_CAULINE + MID_BRACT + HIGH_FLOWER) * 2, 'Mid default 总面 = 454 ⊆ 候选带 [400, 1700]').toBe(TOTAL_MID_DEFAULT);
    expect(mf.stats.tubeTriangles + mf.stats.fanLeafCards * 2, 'Mid foliage 总面 = 40（越下界结构性记档——葶系统全链关闭）').toBe(TOTAL_MID_FOLIAGE);
    expect(ld.stats.tubeTriangles, 'Low 管面 = 144（radial 4 + 隔站抽稀——葶竖线身份轴低档剪影保留）').toBe(LOW_TUBE);
    expect(ld.stats.fanLeafCards, 'Low fan 叶壳 = 5 fan × 交叉双竖壳 2 = 10').toBe(LOW_FAN_SHELLS);
    expect(ld.stats.flowerCards, 'Low 花面壳 = 每苞首位花 12（ordinal%10 = 0——High 花卡同派生位姿零 rng）').toBe(LOW_FLOWER_SHELLS);
    expect(ld.stats.tubeTriangles + ld.stats.fanLeafCards * 2 + ld.stats.flowerCards * 2, 'Low default 总面 = 188 ⊆ 候选带 [130, 530]').toBe(TOTAL_LOW_DEFAULT);
    expect(lf.stats.tubeTriangles + lf.stats.fanLeafCards * 2, 'Low foliage 总面 = 20（壳卡 only——越下界结构性记档）').toBe(TOTAL_LOW_FOLIAGE);
    expect(lf.stats.flowerCards, 'Low foliage 恒零花卡').toBe(0);
  }, 60000);
});

describe('档间同源账目（发射省略不省略生成——fan 场/葶场/簇表决策档间同源）', () => {
  it('mid/low 的 fans / scapes / clusters / totalHeight 与 high 逐位全等（fan 场生成不读档位——canopy 收割面跨档一致性；rng 六组合恒等 393 锁在 irisStructure 分件不重复计数循环）；管拓扑派生账 360 → 360 → 144', () => {
    const high = buildSlot(0);
    for (const level of ['mid', 'low'] as ProceduralLevel[]) {
      const r = buildSlot(0, level);
      expect(r.stats.fans, `${level} fan 场应与 High 同源`).toEqual(high.stats.fans);
      expect(r.stats.scapes, `${level} 葶场应与 High 同源（候选生成不读档位）`).toEqual(high.stats.scapes);
      expect(r.stats.clusters, `${level} 簇表应与 High 同源（Low 叶壳 = fan 场驱动的前提）`).toEqual(high.stats.clusters);
      expect(r.stats.totalHeight, `${level} 整株高应与 High 同源`).toBeCloseTo(high.stats.totalHeight, 12);
      expect(r.stats.tubeTriangles, `${level} 管面应 = 发射计划派生值`).toBe(level === 'mid' ? HIGH_TUBE : LOW_TUBE);
    }
  }, 30000);

  it('Mid ⊂ High（两卡种同掩码 j%2<1 奇偶位 + 花卡全量）：Mid 存活卡 XZ 块逐位 ∈ High 卡集（Y 差 = 单一贴地平移常量）；Mid/High 卡数比 default 47/71 ≈ 0.66 / foliage 20/35 ≈ 0.57（奇偶位掩码带）；Mid 花 = High 花全量（花卡不掩码）', () => {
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
        expect(ratio, `default Mid/High 卡数比应 ⊂ [0.60, 0.70]（47/71 奇偶位掩码带 + 花卡全量——实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.6);
        expect(ratio).toBeLessThanOrEqual(0.7);
        expect(mid.stats.flowerCards, 'default Mid 花卡应 = High 全量 18（花卡不掩码——观花资产花身份 Mid 全量延续，vs 灌木末 n 位段减载的差分）').toBe(high.stats.flowerCards);
      } else {
        expect(ratio, `foliage Mid/High 卡数比应 ⊂ [0.50, 0.65]（20/35 掩码带——实测 ${ratio.toFixed(3)}）`).toBeGreaterThanOrEqual(0.5);
        expect(ratio).toBeLessThanOrEqual(0.65);
      }
    }
  }, 30000);
});

describe('Low 壳卡（双卡分源壳模式——per fan 交叉双竖壳 ∥ default 花面壳卡；观花资产花面壳草本首例）', () => {
  it('Low 壳卡 uv 契约：叶壳 v ⊂ fan 叶域 [0.0, 2.97] + u = 横向空间坐标 {0,1}（与 High fan 叶烘焙卡同契约——档间 SDF 同消费）；花面壳 v ⊂ 花域 [7.0, 9.95] + u = 卡心横向锚 s_c = aLeafRand 同值（014.10R——High 花卡同派生源同锚定，signed 实数）；aLeafRand 同卡 6 顶点同值（叶壳 ∈ [0,1)）+ aBend 根→尖非降 + 管组恒 0 + 绕向 +1', () => {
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
          if (v < 7.0 - 1e-6 || v > 9.95 + 1e-6) domainBad++; // 花面壳 = 花域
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
    expect(leafShells, 'Low 叶壳块计数应 = 5 fan × 2 = 10').toBe(LOW_FAN_SHELLS);
    expect(flowerShells, 'Low 花面壳块计数应 = stats.flowerCards = 12').toBe(r.stats.flowerCards);
    expect(flowerShells, '断言面非空防伪（slot-0 Low 花面壳实测 12）').toBe(LOW_FLOWER_SHELLS);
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

  it('Low 花面壳 = 每苞首位花（High 花位同派生源——档间花位一致）：Low default 花面壳 XZ 块逐位 ∈ High 花卡集（零 rng 派生 ⇒ 档间花位逐位一致——壳卡化只换卡幅不换花位）+ **Low 双卡几何互异**（花面壳卡人口差——两卡叶壳同簇同量、花壳 default-only ⇒ position 互异 + foliage 恒零花卡）', () => {
    const low = buildSlot(0, 'low', 'default');
    const lowFoliage = buildSlot(0, 'low', 'foliage');
    const high = buildSlot(0, 'high', 'default');
    // 花域卡 XZ 键提取（v ≥ 7.0）
    const flowerXZ = (result: IrisGeometryResult): Set<string> => {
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
    expect(lowFlowers.size, 'Low 花面壳 12 应 ⊂ High 花卡 18（每苞首位花 k=0——ordinal%10 = 0 判别位）').toBe(LOW_FLOWER_SHELLS);
    expect(highFlowers.size, 'High 花卡应为 18（1 卡 = 1 朵）').toBe(HIGH_FLOWER);
    for (const key of lowFlowers) {
      expect(highFlowers.has(key), 'Low 花面壳 XZ 应逐位 ∈ High 花卡集（同派生源零 rng——档间花位一致）').toBe(true);
    }
    expect(low.geometry.getAttribute('position').array, 'Low 双卡 position 应互异（花面壳卡人口差——presetSplitsGeometry 的 Low 侧语义，观花资产花面壳草本首例）').not.toEqual(
      lowFoliage.geometry.getAttribute('position').array,
    );
    expect(low.stats.flowerCards, 'Low default 花面壳卡应 > 0（蓝紫花远读承载）').toBeGreaterThan(0);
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
        assertBuildDeterminism('iris', {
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
  it(`总面全表基线对账（16 键实测 vs herb-engineering-baseline——期望值唯一源；iris default 全键 [${TOTAL_HIGH_DEFAULT}, ${TOTAL_MID_DEFAULT}, ${TOTAL_LOW_DEFAULT}] ∥ foliage [${TOTAL_HIGH_FOLIAGE}, ${TOTAL_MID_FOLIAGE}, ${TOTAL_LOW_FOLIAGE}]；**High default 502 结构性远低于 2000 上限**〔少大卡构型——nandina 同型〕，Mid 454 ⊆ [400, 600] / Low 188 ⊆ [130, 300] 带内；foliage 70/40/20 measured-only 越下界记档）+ 每组合每档 assertSweepComboHealth（恰 2 组 + 组账守恒 + minY 贴地 + 法线有限）+ 档间比率带（assertSpanRatioBandAgainstBaseline）+ 结构均匀性（assertStructuralUniformityAgainstBaseline）；meta.triangleCount = slot-0 High default`, () => {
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
        // 代表域的 ±外探属设计带，绝对 Δ ≤ cm 级 ⊂ M3 草本 3m 机位帧容差）
        assertSpanRatioBandAgainstBaseline('iris', { high: spans.high!, mid: spans.mid!, low: spans.low! }, key);
      }
    }
    expect(combos, '横扫断言面非空（8 槽 × 双卡 16 组合每组合均已断言）').toHaveLength(16);
    assertStructuralUniformityAgainstBaseline('iris', measuredTotals);
    assertTriSweepAgainstBaseline('iris', measuredTotals, meta.triangleCount);
    expect(meta.triangleCount, 'meta.triangleCount 应 = slot-0 High default 实数 502（细档声明面——资产入口 meta 对账）').toBe(TOTAL_HIGH_DEFAULT);
  }, 300000);
});
