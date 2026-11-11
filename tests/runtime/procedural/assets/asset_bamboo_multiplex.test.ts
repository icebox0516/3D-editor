/**
 * tests/runtime/procedural/assets/asset_bamboo_multiplex.test.ts —— 孝顺竹
 * 资产入口 meta 声明面 + build 路由烟测（T030.3 Step 3a——分件组织对称
 * asset_bamboo_nigra/moso 入口先例〔T030.1h 迁移后形态〕；**族级断言一律经
 * bambooFamilyHarness 消费**〔D49 #4——presets 面 / meta.triangleCount 锁 /
 * 双卡几何恒等 / low 档总面四面；期望值唯一源 = bamboo-engineering-
 * baseline.json——**multiplex 行回填前 harness 自动走新成员轻档路径**
 * （回填后升档数值锁——待裁决位⑧生成回填路径）〕；本件保留入口资产
 * 语义面）。本地快照 = Step 3a 探针实测 2026-11-11；规范种子 morphSeedOf。
 *
 * **接线面断言不在本件**：EXPECTED_TAXONOMY / EXPECTED_PRESETS 登表行 +
 * phase1/bootstrap 幂等清单插行归 3c 接线轮（028.x 先例——接线前该面预期红；
 * 本件 taxonomy 断言 = meta 声明值深等 {plant, bamboo}〔既有值第三消费者〕，
 * 非注册表断言）。
 *
 * 覆盖（零 mock——真实 build；材质三件套消费 3b 交付的
 * createMultiplexMaterials〔冻结签名 (profile, level, preset) → { culm;
 * canopy; canopyDepth }——moso/nigra 同构；本件不触材质文件，仅锁入口返回
 * 契约〕）：
 * - meta 声明面：id/name/category/taxonomy（family `bamboo` 既有值——竹族
 *   第三成员零新增）/shapeFamily 8 槽（体量 × 姿态〔弯垂 + 园林疏枝〕 ×
 *   龄相混置差异轴，moso/nigra 同构）/levels 三构建档（D27 首版最小化
 *   [{id}]）/**representations ['high','mid','canopy']**（族先例链 High →
 *   Mid → Canopy → Culled——'low' 构建能力声明于 levels 不进运行链；canopy
 *   表示源 = buildMultiplexCanopyGeometry 独立工厂〔**丛剪影合并**：外缘 8
 *   代表管 + 伞形整丛叶幕壳 328 恒值——independentCanopy 通道第三例 + 丛生
 *   式合并首例〕，speciesRegistry 接线归 3c/合并轮）/triangleCount = slot-0
 *   High 探针实数 6919（11 秆 × [管 220 + 顶帽 5 + 节环 10×盘 + 卡 12×盘]，
 *   Σ盘 202 涌现）——harness meta 面对账基线 /variants 族先例量级；
 * - **presetSplitsGeometry 不声明**（双卡 geometry 逐位恒等 ⇒ 缺省 = 色不进
 *   几何：ProceduralSourceCache 跨卡共享 geometry/customDepthMaterial 单份、
 *   主 material 按条目私有〔D44 #3〕——观秆色卡 = 色层路由非几何二态
 *   〔alphonse = 3b 轴向条纹图案〕；断言归双卡 harness 面）；
 * - presets 双卡（裁定 2——D44 #7 证据链完整 Verified Spec §5 建卡，**跨
 *   基因型品种卡谱位**：三卡谱位记档 moso powder 幼相特化 ∥ nigra mature
 *   成熟相特化 ∥ multiplex alphonse 品种相）：恰 default + alphonse、
 *   default 居首（+ 与基线声明一致——harness presets 面）、label 非空、
 *   swatch 合法 hex 且与 profile 色锚单源（F1——MULTIPLEX_PRESET_COLOR_
 *   ANCHORS.crown/crownAlphonse，零手写十六进制；3c CROWN_PRESETS 双行
 *   同源对账归 3c）；无 autumn/winter（常绿竹四季常青 Spec §5——键控无
 *   先例不触发，三成员同判）；
 * - proceduralProfile 实测带（Step 3a 探针 2026-11-11：h 4.8806–6.8872 /
 *   w 2.8697–3.9407——8 槽 High 横扫；弯垂读向的弧长-垂直高差内含
 *   〔heightDomain 全槽 ⊆ [4.0, 7.0] ⊂ 物种带 4–7m〕；外沿取整对账：min
 *   向下 / max 向上）；
 * - build 路由烟测：无参缺省 = slot-0 锚点形态（与显式 seed/level/preset
 *   逐位一致——无参路径 = 缓存路径 = 同一棵锚点丛）；**双卡几何恒等 FNV
 *   同构**（default ∥ alphonse 四属性 position/uv/aLeafRand/aBend FNV-1a
 *   指纹逐位同值——F5 几何零 preset 参的结构性行为面；harness dualCard 面
 *   对账基线）；level 透传（low 总面走 harness 单档锁——与几何直调同源）；
 *   slot 路由（slot-1 ≠ slot-0 涌现——profileForSeed 八槽查表）；返回
 *   InstanceSource 契约（geometry 恰 2 组 + material 双件 [culm, canopy]
 *   契约序 + customDepthMaterial 通道——T009.5 立契，depth 不随卡分叉）。
 * 边界：构建产物 afterEach 统一 dispose（material 一并 dispose——D17 所有权
 *      随调用移交）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import { build, meta } from '../../../../src/runtime/procedural/assets/asset_bamboo_multiplex.asset';
import { MULTIPLEX_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/multiplex/multiplexShapeProfile';
import {
  assertDualCardAgainstBaseline,
  assertMetaTriangleCountAgainstBaseline,
  assertPresetsAgainstBaseline,
  assertTierTotalAgainstBaseline,
} from '../../../support/procedural-tree/bambooFamilyHarness';

const MEMBER = 'multiplex';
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
  it('id/name/category/taxonomy（family bamboo 既有值——竹族第三成员零新增；禾本科竹亚科系标签在 tags 承载）/shapeFamily 8 槽/levels 三构建档/representations canopy 链/variants 族先例量级', () => {
    expect(meta.id).toBe('asset_bamboo_multiplex');
    expect(meta.name).toBe('孝顺竹');
    expect(meta.category).toBe('plant');
    expect(meta.taxonomy, 'taxonomy.family = bamboo（竹族第三成员——既有值第三消费者；EXPECTED_TAXONOMY 登表行归 3c 接线轮，本断言非注册表面）').toEqual({ category: 'plant', family: 'bamboo' });
    expect(meta.shapeFamily, 'D19：8 形态槽（体量 × 姿态〔弯垂 + 园林疏枝〕 × 龄相混置差异轴——moso/nigra 同构；branchStart 域首次入槽差异〔满秆常态 ↔ slot-4 园林疏枝双层口径 Spec §3〕；结构计数/身份类跨槽恒等不进槽）').toEqual({ size: 8 });
    expect(meta.levels, 'LOD 三构建档（D27 首版最小化 [{id}]——阈值归 Runtime 常量）').toEqual([{ id: 'high' }, { id: 'mid' }, { id: 'low' }]);
    expect(meta.representations, 'Runtime 表示能力（族先例链 High → Mid → Canopy → Culled——low 构建能力不进运行链；canopy 源 = buildMultiplexCanopyGeometry 独立工厂〔丛剪影合并 328 恒值——independentCanopy 通道第三例 + 丛生式合并首例〕，speciesRegistry 接线归 3c/合并轮）').toEqual(['high', 'mid', 'canopy']);
    expect(meta.variants, 'variants 族先例量级（D13 无新增依赖——moso/nigra 同值）').toEqual({ scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 });
    expect(meta.tags, 'tags 应含禾本科标签').toContain('禾本科');
    expect(meta.tags, 'tags 应含竹亚科标签').toContain('竹亚科');
    expect(meta.tags, 'tags 应含竹族 family 标签').toContain('bamboo');
    expect(meta.tags, 'tags 应含丛生竹生活型标签（丛生式首证——vs moso/nigra 散生竹）').toContain('丛生竹');
    expect(meta.tags, 'tags 应含簕竹属标签（属级差分——多枝簇生枝盘语言）').toContain('簕竹属');
    expect(meta.tags, 'tags 应含俗名慈孝竹标签').toContain('慈孝竹');
    expect(meta.tags, 'tags 应含竹篱消费场景标签（竹篱承证主位）').toContain('竹篱');
  });

  it('triangleCount = slot-0 High 探针实数（11 秆 × [管 220 + 顶帽 5 + 节环 10×盘 + 卡 12×盘]，Σ盘 202 涌现；账目带 5863–7051 ⊂ ≤8000；多档起声明面取细模档——bambooFamilyHarness meta 面对账基线；presetSplitsGeometry 不声明归双卡 harness 面）', () => {
    assertMetaTriangleCountAgainstBaseline(MEMBER, meta.triangleCount);
  });

  it('presets 双卡（裁定 2——D44 #7 证据链完整 Verified Spec §5 建卡，**跨基因型品种卡谱位**：三卡谱位记档 moso powder 幼相特化 ∥ nigra mature 成熟相特化 ∥ multiplex alphonse 品种相）：恰 default + alphonse、default 居首 + 与基线声明一致（bambooFamilyHarness presets 面）+ label 非空、swatch 合法 hex 且与 profile 色锚单源（F1——零手写十六进制）；无 autumn/winter（常绿竹四季常青 Spec §5）', () => {
    assertPresetsAgainstBaseline(MEMBER, meta.presets.map((p) => p.id));
    const defaultSwatch = `#${MULTIPLEX_PRESET_COLOR_ANCHORS.crown.toString(16).padStart(6, '0')}`;
    const alphonseSwatch = `#${MULTIPLEX_PRESET_COLOR_ANCHORS.crownAlphonse.toString(16).padStart(6, '0')}`;
    for (const preset of meta.presets) {
      expect(typeof preset.label === 'string' && preset.label !== '', `${preset.id} label 非空`).toBe(true);
      expect(preset.swatch, `${preset.id} swatch 合法 hex`).toMatch(HEX_COLOR);
    }
    expect(meta.presets[0]!.swatch, 'default swatch = ANCHORS.crown 单源（#4d7a4d 混龄远读冠色——密叶幕绿主导 × 绿秆线 + 深浅龄相微差；3c CROWN_PRESETS default 行同源）').toBe(defaultSwatch);
    expect(meta.presets[1]!.swatch, 'alphonse swatch = ANCHORS.crownAlphonse 单源（#8a9a5e 花秆黄绿远读端——黄底秆线 + 绿叶幕混合；3c CROWN_PRESETS alphonse 行同源）').toBe(alphonseSwatch);
    expect(meta.presets.some((p) => p.id === 'autumn' || p.id === 'winter'), '无 autumn/winter（常绿竹——键控无先例不触发）').toBe(false);
  });

  it('proceduralProfile 实测带（Step 3a 探针 2026-11-11：h 4.8806–6.8872 / w 2.8697–3.9407——8 槽 High 横扫；弯垂读向的弧长-垂直高差内含〔heightDomain 全槽 ⊆ [4.0, 7.0] ⊂ 物种带 4–7m 原变种段——FOC 种级 1–7m 含矮变型全域不取〕；外沿取整对账：min 向下 / max 向上）', () => {
    const p = meta.proceduralProfile!;
    expect(p, 'proceduralProfile 应声明（实测带）').toBeDefined();
    const h = p.heightRange!;
    const w = p.widthRange!;
    expect(h.min, 'heightRange.min = 实测下沿外沿取整（4.8806 → 4.88 向下）').toBeLessThanOrEqual(4.8806 + 1e-9);
    expect(h.min).toBeGreaterThanOrEqual(4.8);
    expect(h.max, 'heightRange.max = 实测上沿外沿取整（6.8872 → 6.89 向上）').toBeGreaterThanOrEqual(6.8872 - 1e-9);
    expect(h.max).toBeLessThanOrEqual(6.9);
    expect(w.min, 'widthRange.min = 实测下沿外沿取整（2.8697 → 2.86 向下）').toBeLessThanOrEqual(2.8697 + 1e-9);
    expect(w.min).toBeGreaterThanOrEqual(2.8);
    expect(w.max, 'widthRange.max = 实测上沿外沿取整（3.9407 → 3.95 向上）').toBeGreaterThanOrEqual(3.9407 - 1e-9);
    expect(w.max).toBeLessThanOrEqual(4.0);
  });
});

describe('build 路由烟测（InstanceSource 契约——T009.5 customDepthMaterial 通道；材质三件套 { culm; canopy; canopyDepth } 的入口消费行为面）', () => {
  it('无参缺省 = slot-0 锚点形态：与显式 seed/level/preset 逐位一致（无参路径 = 缓存路径 = 同一棵锚点丛）', () => {
    const a = buildTracked();
    const b = buildTracked({ seed: morphSeedOf(meta.id, 0), level: 'high', preset: 'default' });
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
  }, 60000);

  it('双卡几何恒等 FNV 同构（F5——几何函数零 preset 参 = 结构性保证；alphonse = 3b 轴向条纹图案色层路由零几何差分）：default ∥ alphonse 四属性 position/uv/aLeafRand/aBend FNV-1a 指纹逐位同值 + presetSplitsGeometry 不声明（bambooFamilyHarness dualCard 面对账基线）', () => {
    const d = buildTracked({ preset: 'default' });
    const m = buildTracked({ preset: 'alphonse' });
    const attrs = ['position', 'uv', 'aLeafRand', 'aBend'] as const;
    const fingerprint = (s: InstanceSource): string =>
      fnv1a(attrs.map((name) => s.geometry.getAttribute(name).array as ArrayLike<number>));
    const fpD = fingerprint(d);
    const fpM = fingerprint(m);
    const posD = d.geometry.getAttribute('position').array as ArrayLike<number>;
    const posM = m.geometry.getAttribute('position').array as ArrayLike<number>;
    const positionsIdentical = posD.length === posM.length && (() => {
      for (let i = 0; i < posD.length; i++) if (posD[i] !== posM[i]) return false;
      return true;
    })();
    assertDualCardAgainstBaseline(MEMBER, {
      positionsIdentical,
      fingerprintsIdentical: fpD === fpM,
      metaPresetSplitsGeometry: meta.presetSplitsGeometry,
    });
    expect(fpD, '双卡几何四属性 FNV-1a 指纹应同构（观秆色卡 = 色层路由零几何差分）').toBe(fpM);
    expect(posD).toEqual(posM);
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
    const m = buildTracked({ preset: 'alphonse' });
    expect(m.customDepthMaterial, 'canopyDepth 不随卡分叉（两卡共享深度链——色不进深度）').toBeDefined();
  }, 60000);

  it('level 透传（low 档秆组 = 11×120 连续管 + 卡组 = 11×16 梢团卡——与几何直调同源；总面走 harness 单档锁对账基线）+ slot 路由（slot-1 ≠ slot-0 涌现——profileForSeed 八槽查表）', () => {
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
      'slot-0（锚——涌现 ~6.35）应 ≠ slot-1（小体量端域 [4.0, 5.0]——涌现 ~4.88）：八槽查表路由生效（绝对差 > 5mm 防浮点噪声）',
    ).toBe(true);
  }, 120000);
});
