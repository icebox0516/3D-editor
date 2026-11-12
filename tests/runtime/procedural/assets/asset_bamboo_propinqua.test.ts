/**
 * tests/runtime/procedural/assets/asset_bamboo_propinqua.test.ts —— 早园竹资产
 * 入口 meta 声明面 + build 路由烟测（T030.4 Step 3a——分件组织对称
 * asset_bamboo_nigra / asset_bamboo_multiplex 入口先例〔T030.1h 迁移后形态〕；
 * **族级断言一律经 bambooFamilyHarness 消费**〔D49 #4——presets 面 /
 * meta.triangleCount 锁 / 双卡几何恒等 / low 档总面四面；期望值唯一源 =
 * bamboo-engineering-baseline.json——**propinqua 行回填前 harness 自动走新成员
 * 轻档路径**（结构保证恒检；成员行数值锁随本 Step 生成回填后升档——Step 1
 * 位 7「回填路径 = 生成回填」第二例消费〕〕；本件保留入口资产语义面）。
 * 本地快照 = Step 3a 探针实测 2026-11-12（docs/acceptance/t030/030.4/
 * _step3a-tools/probe.mjs）；规范种子 morphSeedOf。
 *
 * **接线面断言不在本件**：EXPECTED_TAXONOMY / EXPECTED_PRESETS 登表行 +
 * phase1/bootstrap 幂等清单插行归 3c 接线轮（028.x 先例——接线前该面预期红；
 * 本件 taxonomy 断言 = meta 声明值深等 {plant, bamboo}〔既有值第四消费者〕，
 * 非注册表断言）。
 *
 * 覆盖（零 mock——真实 build；材质三件套消费 3b 交付的
 * createPropinquaMaterials〔冻结签名 (profile, level, preset) → { culm;
 * canopy; canopyDepth }——moso/nigra 同构；本件不触材质文件，仅锁入口返回契约〕）：
 * - meta 声明面：id/name/category/taxonomy（family `bamboo` 既有值——竹族
 *   第四成员，零新增）/shapeFamily 8 槽（体量 × 姿态〔弯垂〕 × 龄相混置三差异
 *   轴，moso/nigra 同构）/levels 三构建档（D27 首版最小化 [{id}]）/
 *   **representations ['high','mid','canopy']**（族先例链 High → Mid → Canopy
 *   → Culled——'low' 构建能力声明于 levels 不进运行链〔cedrus/miscanthus/
 *   moso/nigra 同构〕；canopy 表示源 = buildPropinquaCanopyGeometry 独立工厂
 *   〔秆线管 + 整丛叶幕壳 396 恒值——independentCanopy 通道第四例〕，
 *   speciesRegistry 接线归 3c/合并轮）/triangleCount = slot-0 High 探针实数
 *   7485（11 秆 × [管 340 + 顶帽 5 + 节环 10×盘 + 卡 8×盘]，Σ盘 205 涌现）
 *   ——harness meta 面对账（回填后基线行锁同值）/variants 族先例量级；
 * - **presetSplitsGeometry 不声明**（双卡 geometry 逐位恒等 ⇒ 缺省 = 色不进
 *   几何：ProceduralSourceCache 跨卡共享 geometry/customDepthMaterial 单份、
 *   主 material 按条目私有〔D44 #3〕——观秆色卡 = 色层路由非几何二态〔powder =
 *   3b ageT 分布重映射〕，vs miscanthus 总面互异型 true 的对照；断言归双卡
 *   harness 面）；
 * - presets 双卡（裁定 2——幼相双特征组合〔渐变厚白粉 + 基部暗紫带绿〕族内
 *   唯一，D44 #7 证据成立建卡：两态证据 Spec §5 Verified）：恰 default +
 *   powder、default 居首（+ 与基线声明一致——harness presets 面）、label
 *   非空、swatch 合法 hex 且与 profile 色锚单源（F1——
 *   PROPINQUA_PRESET_COLOR_ANCHORS.crown/crownPowder，零手写十六进制；3c
 *   CROWN_PRESETS 双行同源对账归 3c）；无 autumn/winter（常绿竹四季常青
 *   [6]——键控无先例不触发）；卡方向记档：**powder 幼相特化 = moso powder
 *   同型第二例** ∥ nigra mature 成熟相特化（物种观秆价值位差异非结构差异）；
 * - proceduralProfile 实测带（Step 3a 探针 2026-11-12：h 6.0753–9.7139 /
 *   w 3.6083–4.9156——8 槽 High 横扫；弯垂读向的弧长-垂直高差内含
 *   〔heightDomain 全槽 ⊆ [5.0, 10.0] ⊂ 生产典型域 5–10m 三源 Verified〕；
 *   外沿取整对账：min 向下 / max 向上——6.0753→6.07 / 9.7139→9.72 /
 *   3.6083→3.6 / 4.9156→4.92）；
 * - build 路由烟测：无参缺省 = slot-0 锚点形态（与显式 seed/level/preset
 *   逐位一致——无参路径 = 缓存路径 = 同一棵锚点丛）；**双卡几何恒等 FNV
 *   同构**（default ∥ powder 四属性 position/uv/aLeafRand/aBend FNV-1a 指纹
 *   逐位同值——F5 几何零 preset 参的结构性行为面；harness dualCard 面结构
 *   保证恒检，回填后对账基线）；level 透传（low 总面走 harness 单档锁——与
 *   几何直调同源）；slot 路由（slot-1 ≠ slot-0 涌现——profileForSeed 八槽
 *   查表）；返回 InstanceSource 契约（geometry 恰 2 组 + material 双件
 *   [culm, canopy] 契约序 + customDepthMaterial 通道——T009.5 立契，depth 不随
 *   卡分叉）。
 * 边界：构建产物 afterEach 统一 dispose（material 一并 dispose——D17 所有权
 *      随调用移交）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import { build, meta } from '../../../../src/runtime/procedural/assets/asset_bamboo_propinqua.asset';
import { PROPINQUA_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/propinqua/propinquaShapeProfile';
import {
  assertDualCardAgainstBaseline,
  assertMetaTriangleCountAgainstBaseline,
  assertPresetsAgainstBaseline,
  assertTierTotalAgainstBaseline,
} from '../../../support/procedural-tree/bambooFamilyHarness';

const MEMBER = 'propinqua';
const HEX_COLOR = /^#[0-9a-f]{6}$/i;
const tracked: InstanceSource[] = [];

function buildTracked(params?: Parameters<typeof build>[0]): InstanceSource {
  const source = build(params);
  tracked.push(source);
  return source;
}

afterEach(() => {
  for (const s of tracked.splice(0)) {
    s.geometry.dispose();
    const materials = Array.isArray(s.material) ? s.material : [s.material];
    for (const m of materials) m.dispose();
    s.customDepthMaterial?.dispose();
  }
});

/** FNV-1a 32 位指纹（TypedArray 字节序同源——双卡几何同构的紧凑对账面） */
function fnv1a(views: ArrayLike<number>[]): string {
  let h = 0x811c9dc5;
  const bytes = new Uint8Array(4);
  const view = new DataView(bytes.buffer);
  for (const arr of views) {
    view.setUint32(0, arr.length, true);
    for (let i = 0; i < 4; i++) h = Math.imul(h ^ bytes[i]!, 0x01000193) >>> 0;
    for (let i = 0; i < arr.length; i++) {
      view.setFloat32(0, arr[i]!, true);
      for (let b = 0; b < 4; b++) h = Math.imul(h ^ bytes[b]!, 0x01000193) >>> 0;
    }
  }
  return h.toString(16).padStart(8, '0');
}

describe('meta 声明面（D19/D27/D44——入口收口锁）', () => {
  it('id/name/category/taxonomy（family bamboo 既有值——竹族第四成员零新增；禾本科竹亚科系标签在 tags 承载）/shapeFamily 8 槽/levels 三构建档/representations canopy 链/variants 族先例量级', () => {
    expect(meta.id).toBe('asset_bamboo_propinqua');
    expect(meta.name).toBe('早园竹');
    expect(meta.category).toBe('plant');
    expect(meta.taxonomy, 'taxonomy.family = bamboo（竹族第四成员——既有值第四消费者；EXPECTED_TAXONOMY 登表行归 3c 接线轮，本断言非注册表面）').toEqual({ category: 'plant', family: 'bamboo' });
    expect(meta.shapeFamily, 'D19：8 形态槽（体量 × 姿态〔弯垂〕 × 龄相混置三差异轴——moso/nigra 同构；结构计数/身份类跨槽恒等不进槽）').toEqual({ size: 8 });
    expect(meta.levels, 'LOD 三构建档（D27 首版最小化 [{id}]——阈值归 Runtime 常量）').toEqual([{ id: 'high' }, { id: 'mid' }, { id: 'low' }]);
    expect(meta.representations, 'Runtime 表示能力（族先例链 High → Mid → Canopy → Culled——low 构建能力不进运行链〔cedrus/miscanthus/moso/nigra 同构〕；canopy 源 = buildPropinquaCanopyGeometry 独立工厂〔independentCanopy 通道第四例〕，speciesRegistry 接线归 3c/合并轮）').toEqual(['high', 'mid', 'canopy']);
    expect(meta.variants, 'variants 族先例量级（D13 无新增依赖——moso/nigra 同值）').toEqual({ scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 });
    expect(meta.tags, 'tags 应含禾本科标签').toContain('禾本科');
    expect(meta.tags, 'tags 应含竹亚科标签').toContain('竹亚科');
    expect(meta.tags, 'tags 应含竹族 family 标签').toContain('bamboo');
    expect(meta.tags, 'tags 应含散生竹生活型标签').toContain('散生竹');
    expect(meta.tags, 'tags 应含俗名沙竹标签').toContain('沙竹');
    expect(meta.tags, 'tags 应含消费语境标签（园区背景/竹径——epic #4 双主位）').toContain('竹径竹');
  });

  it('triangleCount = slot-0 High 探针实数（11 秆 × [管 340 + 顶帽 5 + 节环 10×盘 + 卡 8×盘]，Σ盘 205 涌现；账目带 7305–7485 ⊆ ≤8000；多档起声明面取细模档——bambooFamilyHarness meta 面〔回填后基线行锁同值〕；presetSplitsGeometry 不声明归双卡 harness 面）', () => {
    assertMetaTriangleCountAgainstBaseline(MEMBER, meta.triangleCount);
  });

  it('presets 双卡（裁定 2——幼相双特征组合族内唯一建卡，powder 幼相特化 moso 同型第二例）：恰 default + powder、default 居首 + 与基线声明一致（bambooFamilyHarness presets 面）+ label 非空、swatch 合法 hex 且与 profile 色锚单源（F1——零手写十六进制）；无 autumn/winter（常绿竹四季常青 [6]）；与 nigra 卡方向差异记档：powder 幼相特化 ∥ nigra mature 成熟相特化', () => {
    assertPresetsAgainstBaseline(MEMBER, meta.presets.map((p) => p.id));
    const defaultSwatch = `#${PROPINQUA_PRESET_COLOR_ANCHORS.crown.toString(16).padStart(6, '0')}`;
    const powderSwatch = `#${PROPINQUA_PRESET_COLOR_ANCHORS.crownPowder.toString(16).padStart(6, '0')}`;
    for (const preset of meta.presets) {
      expect(typeof preset.label === 'string' && preset.label !== '', `${preset.id} label 非空`).toBe(true);
      expect(preset.swatch, `${preset.id} swatch 合法 hex`).toMatch(HEX_COLOR);
    }
    expect(meta.presets[0]!.swatch, 'default swatch = ANCHORS.crown 单源（#557d4e 混龄远读冠色——翠绿叶幕主导 × 三调秆线混置；3c CROWN_PRESETS default 行同源）').toBe(defaultSwatch);
    expect(meta.presets[1]!.swatch, 'powder swatch = ANCHORS.crownPowder 单源（#96ab8d 幼相白粉远读端——白粉幼秆主导粉绿调 + 叶绿顶盖混合；3c CROWN_PRESETS powder 行同源）').toBe(powderSwatch);
    expect(meta.presets.some((p) => p.id === 'autumn' || p.id === 'winter'), '无 autumn/winter（常绿竹——键控无先例不触发）').toBe(false);
  });

  it('proceduralProfile 实测带（Step 3a 探针 2026-11-12：h 6.0753–9.7139 / w 3.6083–4.9156——8 槽 High 横扫；弯垂读向的弧长-垂直高差内含〔heightDomain 全槽 ⊆ [5.0, 10.0] ⊂ 生产典型域 5–10m 三源 Verified——北方体量达带上限无 nigra 式缩小相 Spec §6〕；外沿取整对账：min 向下 / max 向上）', () => {
    const p = meta.proceduralProfile!;
    expect(p, 'proceduralProfile 应声明（实测带）').toBeDefined();
    const h = p.heightRange!;
    const w = p.widthRange!;
    expect(h.min, 'heightRange.min = 实测下沿外沿取整（6.0753 → 6.07 向下）').toBeLessThanOrEqual(6.0753 + 1e-9);
    expect(h.min).toBeGreaterThanOrEqual(6.0);
    expect(h.max, 'heightRange.max = 实测上沿外沿取整（9.7139 → 9.72 向上）').toBeGreaterThanOrEqual(9.7139 - 1e-9);
    expect(h.max).toBeLessThanOrEqual(9.8);
    expect(w.min, 'widthRange.min = 实测下沿外沿取整（3.6083 → 3.6 向下）').toBeLessThanOrEqual(3.6083 + 1e-9);
    expect(w.min).toBeGreaterThanOrEqual(3.5);
    expect(w.max, 'widthRange.max = 实测上沿外沿取整（4.9156 → 4.92 向上）').toBeGreaterThanOrEqual(4.9156 - 1e-9);
    expect(w.max).toBeLessThanOrEqual(5.0);
  });
});

describe('build 路由烟测（InstanceSource 契约——T009.5 customDepthMaterial 通道；材质三件套 { culm; canopy; canopyDepth } 的入口消费行为面）', () => {
  it('无参缺省 = slot-0 锚点形态：与显式 seed/level/preset 逐位一致（无参路径 = 缓存路径 = 同一棵锚点丛）', () => {
    const a = buildTracked();
    const b = buildTracked({ seed: morphSeedOf(meta.id, 0), level: 'high', preset: 'default' });
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
  }, 60000);

  it('双卡几何恒等 FNV 同构（F5——几何函数零 preset 参 = 结构性保证；powder = 3b ageT 分布重映射色层路由零几何差分）：default ∥ powder 四属性 position/uv/aLeafRand/aBend FNV-1a 指纹逐位同值 + presetSplitsGeometry 不声明（bambooFamilyHarness dualCard 面——回填后对账基线）', () => {
    const d = buildTracked({ preset: 'default' });
    const p = buildTracked({ preset: 'powder' });
    const attrs = ['position', 'uv', 'aLeafRand', 'aBend'] as const;
    const fingerprint = (s: InstanceSource): string =>
      fnv1a(attrs.map((name) => s.geometry.getAttribute(name).array as ArrayLike<number>));
    const fpD = fingerprint(d);
    const fpP = fingerprint(p);
    const posD = d.geometry.getAttribute('position').array as ArrayLike<number>;
    const posP = p.geometry.getAttribute('position').array as ArrayLike<number>;
    const positionsIdentical = posD.length === posP.length && (() => {
      for (let i = 0; i < posD.length; i++) if (posD[i] !== posP[i]) return false;
      return true;
    })();
    assertDualCardAgainstBaseline(MEMBER, {
      positionsIdentical,
      fingerprintsIdentical: fpD === fpP,
      metaPresetSplitsGeometry: meta.presetSplitsGeometry,
    });
    expect(fpD, '双卡几何四属性 FNV-1a 指纹应同构（观秆色卡 = 色层路由零几何差分）').toBe(fpP);
    expect(posD).toEqual(posP);
  }, 60000);

  it('InstanceSource 契约：geometry 恰 2 组（秆 0 / 卡 1——D15）+ material 双件（[culm, canopy] 契约序——3b 三件套前两位）+ customDepthMaterial 通道（canopyDepth 第三件——不随卡分叉，双卡共享深度链）', () => {
    const d = buildTracked();
    expect(d.geometry.groups, '恰 2 组').toHaveLength(2);
    expect(d.geometry.groups[0]!.materialIndex).toBe(0);
    expect(d.geometry.groups[1]!.materialIndex).toBe(1);
    const mats = Array.isArray(d.material) ? d.material : [d.material];
    expect(mats, 'material 双件（[culm, canopy]——契约序，竹族无皮件）').toHaveLength(2);
    expect(mats[0]).toBeDefined();
    expect(mats[1]).toBeDefined();
    expect(d.customDepthMaterial, 'customDepthMaterial 通道（T009.5 立契——档位随 level 匹配）').toBeDefined();
    const p = buildTracked({ preset: 'powder' });
    expect(p.customDepthMaterial, 'canopyDepth 不随卡分叉（两卡共享深度链——色不进深度）').toBeDefined();
  }, 60000);

  it('level 透传（low 档秆组 = 11×120 连续管 + 卡组 = 11×16 梢团卡——与几何直调同源；总面走 harness 单档锁——回填后基线行对账）+ slot 路由（slot-1 ≠ slot-0 涌现——profileForSeed 八槽查表）', () => {
    const low = buildTracked({ level: 'low' });
    expect(low.geometry.groups[0]!.count / 3, 'low 档秆组 = 11×120（连续管 segs 12 × radial 5）').toBe(1320);
    expect(low.geometry.groups[1]!.count / 3, 'low 档卡组 = 11×16（梢团卡 8×2/秆）').toBe(176);
    assertTierTotalAgainstBaseline(MEMBER, 'low', low.geometry.groups[0]!.count / 3 + low.geometry.groups[1]!.count / 3);
    const s0 = buildTracked({ seed: morphSeedOf(meta.id, 0) });
    const s1 = buildTracked({ seed: morphSeedOf(meta.id, 1) });
    s0.geometry.computeBoundingBox();
    s1.geometry.computeBoundingBox();
    expect(
      Math.abs(s0.geometry.boundingBox!.max.y - s1.geometry.boundingBox!.max.y) > 0.005,
      'slot-0（锚——域 [6.0, 8.0] 涌现 ~7.6）应 ≠ slot-1（小体量端域 [5.0, 6.2]——涌现 ~6.1）：八槽查表路由生效（绝对差 > 5mm 防浮点噪声）',
    ).toBe(true);
  }, 120000);
});
