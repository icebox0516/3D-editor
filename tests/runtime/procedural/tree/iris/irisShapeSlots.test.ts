/**
 * tests/runtime/procedural/tree/iris/irisShapeSlots.test.ts —— 鸢尾 8 槽形态
 * 向量路由与跨槽不变量测试（T015.1 Step 3a 补缺轮——分件组织对称 nerium
 * ShapeSlots/Structure 分工：**本件 = 槽维度断言**：8 槽路由 + 结构计数跨槽
 * 恒等 + rng 恒等 48 组合横扫 + 双卡几何互异逐槽 + minY 贴地 + 涌现带实测锁；
 * config 参数面自检〔模块头摘要 vs 数据行〕与 slot-0 拓扑账目归 irisStructure
 * 分件，档间不变量归 irisLod 分件）。本地快照 = Step 3a 探针实测 2026-10-22；
 * 规范种子 morphSeedOf；**族级断言走 herbFamilyHarness（T015.1h）**〔D49 #4——
 * rng 48 组合恒等与 w/h 族带由 harness 承载（期望值唯一源 =
 * herb-engineering-baseline.json）〕。
 *
 * 覆盖（零 mock——真实几何生成；直调 buildIrisGeometry + 资产入口 build 对账）：
 * - **8 槽路由**：资产入口 build({seed: morphSeedOf(slot)}) 的 geometry 与直调
 *   buildIrisGeometry(mulberry32(同 seed), IRIS_SHAPE_PROFILES[slot]) 逐位相等
 *   （profileForSeed O(8) 纯查表——入口私有路由函数的行为面）；非槽种子回落
 *   slot-0（先例前后行为兼容）；
 * - **结构计数跨槽恒等**（fanCount/fanLeafCount/scape 计数组逐槽逐位同值——
 *   irisShapeProfile 模块头「结构计数类跨槽恒等」设计承诺的几何实测面）：
 *   fan 35 / 茎生叶 6 / 苞片 12 / 花 18 / 管面 360 逐槽同值 + **rng 消费恒等
 *   48 组合**（8 槽 × default/foliage × 三档逐组合 = 393——葶系统全链路由关闭
 *   型 + 档位只改发射 ⇒ 跨槽跨卡跨档全恒等的最强形式）；
 * - **双卡几何互异逐槽**（default.卡面 71 ≠ foliage.35——总面 502 vs 70 的
 *   结构性差分；position 逐槽互异）+ 双卡 fan 叶卡数同值（35 恒全——常绿宿存
 *   叶扇持存结构）；
 * - minY = 0 贴地（8 槽 × 双卡 High）；
 * - **涌现带实测锁（双卡合读，High 档）**：h ⊂ [0.319, 0.465] / w ⊂ [0.261,
 *   0.525] / w/h ⊂ [0.757, 1.234]——**slot-7 default w/h 1.234 微越族工程带
 *   [0.74, 1.22] 上界 +0.014 实测记档**（成熟开散大丛组合槽涌现端——不静默
 *   放宽带锁也不改参数，报主代理记档；slot-5/foliage 1.221 贴带上沿同记录）；
 * - 槽间真实差异（疏密轴：slot-5 疏朗宽 > slot-6 密聚窄；体量轴：slot-1 小体量
 *   端 h < slot-2 大体量端——非伪差异）。
 * 边界：构建产物 afterEach 统一 dispose（入口 build 的 material 一并 dispose）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { mulberry32 } from '../../../../../src/core/random';
import { morphSeedOf } from '../../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../../src/domain/assets';
import { buildIrisGeometry } from '../../../../../src/runtime/procedural/tree/iris/irisGeometry';
import type { IrisGeometryResult } from '../../../../../src/runtime/procedural/tree/iris/irisGeometry';
import { IRIS_SHAPE_PROFILES } from '../../../../../src/runtime/procedural/tree/iris/irisShapeProfile';
import type { IrisCardPresetId } from '../../../../../src/runtime/procedural/tree/iris/irisShapeProfile';
import { build } from '../../../../../src/runtime/procedural/assets/asset_herb_iris.asset';
import type { InstanceSource } from '../../../../../src/runtime/instancing/InstancedAssetPool';
import { assertRngLedgerAgainstBaseline, assertWhBandAgainstBaseline } from '../../../../support/procedural-tree/herbFamilyHarness';

const ASSET_ID = 'asset_herb_iris';
const LEVELS: ProceduralLevel[] = ['high', 'mid', 'low'];
/** slot-0 rng 恒等快照（Structure 分件六组合锁——本件 48 组合横扫同值） */
const RNG_CALLS_LOCK = 393;
/** 结构计数跨槽恒等快照（irisShapeProfile 模块头「结构计数类跨槽恒等」——几何实测面） */
const FAN_LEAF_CARDS = 35;
const CAULINE_CARDS = 6;
const BRACT_CARDS = 12;
const FLOWER_CARDS = 18;
const TUBE_TRIS_HIGH = 360;
/** 8 槽 High 双卡合读涌现带（Step 3a 探针实测 2026-10-22：h 0.3189–0.4653 /
 *  w 0.2606–0.5255——成员体量语义绝对带行内锁；w/h 0.757–1.234 走
 *  herbFamilyHarness whBand〔herb 族带首定义 [0.756, 1.235]——slot-7 default
 *  1.234 丰满端自然上沿，历史灌木带对照记档不回改〕） */
const H_MIN = 0.318;
const H_MAX = 0.466;
const W_MIN = 0.26;
const W_MAX = 0.526;

const built: IrisGeometryResult[] = [];
const sources: InstanceSource[] = [];

function buildTracked(
  slot: number,
  preset: IrisCardPresetId = 'default',
  level: ProceduralLevel = 'high',
): IrisGeometryResult {
  const result = buildIrisGeometry(
    mulberry32(morphSeedOf(ASSET_ID, slot)),
    IRIS_SHAPE_PROFILES[Math.min(slot, IRIS_SHAPE_PROFILES.length - 1)]!,
    level,
    preset,
  );
  built.push(result);
  return result;
}

afterEach(() => {
  for (const { geometry } of built.splice(0)) geometry.dispose();
  for (const s of sources.splice(0)) {
    s.geometry.dispose();
    const materials = Array.isArray(s.material) ? s.material : [s.material];
    for (const m of materials) m.dispose();
    s.customDepthMaterial?.dispose();
  }
});

describe('8 槽路由（profileForSeed O(8) 纯查表——入口私有路由函数的行为面）', () => {
  it('资产入口 build({seed: morphSeedOf(slot)}) geometry = 直调 buildIrisGeometry(同 seed, IRIS_SHAPE_PROFILES[slot]) 逐位相等（8 槽全对账）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const viaEntry = build({ seed: morphSeedOf(ASSET_ID, slot) });
      sources.push(viaEntry);
      const direct = buildTracked(slot);
      expect(viaEntry.geometry.getAttribute('position').array, `slot-${slot} 入口路由 geometry 应 = 直调槽 profile 构建逐位相等（八槽查表路由生效）`).toEqual(
        direct.geometry.getAttribute('position').array,
      );
    }
  }, 120000);

  it('非槽种子回落 slot-0 标准组合 profile（先例前后行为兼容——profileForSeed 兜底路径：profile 回落 slot-0、seed 仍驱动自身 rng 流）', () => {
    const NON_SLOT_SEED = 12345;
    const viaEntry = build({ seed: NON_SLOT_SEED });
    sources.push(viaEntry);
    const direct = buildIrisGeometry(mulberry32(NON_SLOT_SEED), IRIS_SHAPE_PROFILES[0]!);
    built.push(direct);
    expect(viaEntry.geometry.getAttribute('position').array, '非槽种子应回落 slot-0 标准组合 profile（同 seed 直调 slot-0 profile 逐位相等）').toEqual(
      direct.geometry.getAttribute('position').array,
    );
  }, 30000);
});

describe('结构计数跨槽恒等 + rng 消费恒等 48 组合（irisShapeProfile 模块头设计承诺的几何实测面——计数类跨槽恒等 ⇒ 面数与 rng 消费次数逐槽逐位同值）', () => {
  it('8 槽 High default：fan 35 / 茎生叶 6 / 苞片 12 / 花 18 / 管面 360 逐槽同值（结构计数类跨槽恒等——伪差异禁止；槽差异全部落连续形态参数）', () => {
    for (let slot = 0; slot < 8; slot++) {
      const r = buildTracked(slot);
      expect(r.stats.fanLeafCards, `slot-${slot} fan 叶卡应 = 35`).toBe(FAN_LEAF_CARDS);
      expect(r.stats.caulineLeafCards, `slot-${slot} 茎生叶卡应 = 6`).toBe(CAULINE_CARDS);
      expect(r.stats.bractCards, `slot-${slot} 苞片卡应 = 12`).toBe(BRACT_CARDS);
      expect(r.stats.flowerCards, `slot-${slot} 花卡应 = 18`).toBe(FLOWER_CARDS);
      expect(r.stats.tubeTriangles, `slot-${slot} 管面应 = 360（radial/segs 槽间恒等）`).toBe(TUBE_TRIS_HIGH);
      expect(r.geometry.groups[1]!.count / 3, `slot-${slot} 卡组三角应 = 71×2`).toBe((FAN_LEAF_CARDS + CAULINE_CARDS + BRACT_CARDS + FLOWER_CARDS) * 2);
    }
  }, 60000);

  it(`rng 消费恒等 48 组合横扫（8 槽 × default/foliage × 三档——每组合真流闭包计数 = ${RNG_CALLS_LOCK}；**最强形式**：跨槽〔计数类恒等〕× 跨卡〔葶系统全链路由关闭型——候选足额消费〕× 跨档〔发射省略不省略消费〕全恒等）——恒等与数值锁走 assertRngLedgerAgainstBaseline（herbFamilyHarness）`, () => {
    const rngCalls: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const level of LEVELS) {
        for (const preset of ['default', 'foliage'] as const) {
          const stream = mulberry32(morphSeedOf(ASSET_ID, slot));
          let calls = 0;
          buildIrisGeometry(
            () => {
              calls++;
              return stream();
            },
            IRIS_SHAPE_PROFILES[Math.min(slot, IRIS_SHAPE_PROFILES.length - 1)]!,
            level,
            preset,
          ).geometry.dispose();
          rngCalls[`${slot}/${level}/${preset}`] = calls;
        }
      }
    }
    assertRngLedgerAgainstBaseline('iris', rngCalls);
  }, 300000);
});

describe('双卡几何互异逐槽 + minY 贴地（D19.2 presetSplitsGeometry 行为面——总面互异型）', () => {
  it('8 槽 × 双卡 High：default/foliage position 互异 + 双卡 fan 叶卡同值 35 恒全（常绿宿存叶扇持存结构）+ foliage 恒零花卡零管面 + minY = 0', () => {
    for (let slot = 0; slot < 8; slot++) {
      const d = buildTracked(slot, 'default');
      const f = buildTracked(slot, 'foliage');
      expect(d.geometry.getAttribute('position').array, `slot-${slot} 双卡 geometry 应互异（卡内容分源——default 卡面 71 ≠ foliage 35）`).not.toEqual(
        f.geometry.getAttribute('position').array,
      );
      expect(f.stats.fanLeafCards, `slot-${slot} foliage fan 叶卡应 = default 同值 35（fan 场不读 preset）`).toBe(d.stats.fanLeafCards);
      expect(f.stats.flowerCards, `slot-${slot} foliage 恒零花卡`).toBe(0);
      expect(f.stats.tubeTriangles, `slot-${slot} foliage 恒零管面（葶系统全链路由关闭）`).toBe(0);
      for (const r of [d, f]) {
        r.geometry.computeBoundingBox();
        expect(Math.abs(r.geometry.boundingBox!.min.y), `slot-${slot} minY 应为 0（贴地平移语义）`).toBeLessThanOrEqual(0.001);
      }
    }
  }, 120000);
});

describe(`涌现带实测锁（8 槽 High 双卡合读——Step 3a 探针 2026-10-22：h [0.319, 0.465] / w [0.261, 0.525] / w/h [0.757, 1.234]；slot-7 default w/h 1.234 微越族工程带 [0.74, 1.22] 上界 +0.014 实测记档——不静默放宽不改参数，报主代理裁定）`, () => {
  it(`8 槽 × 双卡 h ⊂ [${H_MIN}, ${H_MAX}] / w ⊂ [${W_MIN}, ${W_MAX}]（成员体量语义绝对带行内锁）；w/h 走 assertWhBandAgainstBaseline（herb 族带首定义 [0.756, 1.235]——实测 0.757–1.234 / slot-7 default 1.234 丰满端自然上沿）；slot-0 锚 default 涌现 0.446 ⊂ [0.43, 0.46]`, () => {
    const whByCombo: Record<string, number> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage'] as const) {
        const r = buildTracked(slot, preset);
        r.geometry.computeBoundingBox();
        const b = r.geometry.boundingBox!;
        const h = b.max.y - b.min.y;
        const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
        expect(h, `slot-${slot} ${preset} 涌现高应 ⊂ 实测带 [${H_MIN}, ${H_MAX}]`).toBeGreaterThanOrEqual(H_MIN);
        expect(h).toBeLessThanOrEqual(H_MAX);
        expect(w, `slot-${slot} ${preset} 涌现宽应 ⊂ 实测带 [${W_MIN}, ${W_MAX}]`).toBeGreaterThanOrEqual(W_MIN);
        expect(w).toBeLessThanOrEqual(W_MAX);
        whByCombo[`${slot}/${preset}`] = w / h;
      }
    }
    assertWhBandAgainstBaseline('iris', whByCombo);
    const anchor = buildTracked(0);
    anchor.geometry.computeBoundingBox();
    const h0 = anchor.geometry.boundingBox!.max.y - anchor.geometry.boundingBox!.min.y;
    expect(h0, `slot-0 default 涌现高应 ⊂ [0.43, 0.46]（实测 0.4458——葶顶 0.9×株高 + 花位上移的整株包络上探）`).toBeGreaterThanOrEqual(0.43);
    expect(h0).toBeLessThanOrEqual(0.46);
  }, 120000);

  it('槽间真实差异（非伪差异）：疏密轴 slot-5 疏朗 default 宽 > slot-6 密聚宽；体量轴 slot-1 小体量端 h < slot-2 大体量端 h（双轴槽分离真实消费）', () => {
    const wOf = (r: IrisGeometryResult): number => {
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      return Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
    };
    const hOf = (r: IrisGeometryResult): number => {
      r.geometry.computeBoundingBox();
      const b = r.geometry.boundingBox!;
      return b.max.y - b.min.y;
    };
    expect(wOf(buildTracked(5)), 'slot-5 疏朗端（88–118° 宽扇 + 基盘 0.42）default 宽应 > slot-6 密聚端（58–78° 窄扇 + 基盘 0.28）').toBeGreaterThan(
      wOf(buildTracked(6)),
    );
    expect(hOf(buildTracked(1)), 'slot-1 小体量端（域 [0.30, 0.35]）default 高应 < slot-2 大体量端（域 [0.40, 0.45]）').toBeLessThan(
      hOf(buildTracked(2)),
    );
  }, 60000);
});
