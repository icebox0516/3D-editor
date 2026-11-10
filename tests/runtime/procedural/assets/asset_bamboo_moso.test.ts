/**
 * tests/runtime/procedural/assets/asset_bamboo_moso.test.ts —— 毛竹资产
 * 入口 meta 声明面 + build 路由烟测（T030.1 Step 3a——分件组织对称
 * asset_herb_miscanthus / asset_tree_cedrus 入口先例；**族级断言已迁移
 * bambooFamilyHarness 消费〔T030.1h 2026-11-10——D49 #4 族级 Harness 存在时
 * 禁逐成员复制〕**：presets 面 / meta.triangleCount 锁 / 双卡几何恒等 /
 * low 档总面四面改走 bambooFamilyHarness〔期望值唯一源 =
 * bamboo-engineering-baseline.json schema 1.0-bamboo——数值面纯搬家〕；本件
 * 保留入口资产语义面）。本地快照 = Step 3a 探针实测 2026-11-09（本会话复测
 * 逐位复核）；规范种子 morphSeedOf。
 *
 * 覆盖（零 mock——真实 build；材质三件套消费 3b 交付的
 * createMosoMaterials〔冻结签名 (profile, level, preset) → { culm;
 * canopy; canopyDepth }——miscanthus { scape; canopy; canopyDepth } 同构；
 * 并行命名交叉记档归入口文件模块头；本件不触材质文件，仅锁入口返回契约〕）：
 * - meta 声明面：id/name/category/taxonomy（**family `bamboo` 首例值**
 *   ——竹族首成员·taxonomy 值域枚举 + FAMILY_MAJOR 最小配对行已由本 Step
 *   入口面加〔编译期强制同步〕；EXPECTED_TAXONOMY 登表行归合并/接线轮，
 *   沿 iris/natural-prop 先例）/shapeFamily 8 槽（体量 × 姿态〔弯垂〕 ×
 *   龄相混置三差异轴）/levels 三构建档（D27 首版最小化 [{id}]）/
 * **representations ['high','mid','canopy']**（族先例链 High → Mid →
 *   Canopy → Culled——'low' 构建能力声明于 levels 不进运行链
 *   〔cedrus/miscanthus 同构〕；canopy 表示源 = buildMosoCanopyGeometry
 *   独立工厂〔秆线管 + 整丛叶幕壳 180 恒值〕，Runtime 通道接线归 3c/
 *   合并轮）/triangleCount = slot-0 High 探针实数 7070（5 秆 × [管 720 +
 *   顶帽 6 + 节环 12×盘 + 卡 8×盘]，盘 [38,32,32,35,35] 涌现）——harness
 *   meta 面对账基线 /variants 族先例量级；
 * - **presetSplitsGeometry 不声明**（双卡 geometry 逐位恒等 ⇒ 缺省 = 色
 *   不进几何：ProceduralSourceCache 跨卡共享 geometry/customDepthMaterial
 *   单份、主 material 按条目私有〔D44 #3〕——观秆色卡 = 色层路由非几何
 *   二态，vs miscanthus 总面互异型 true 的对照；断言归双卡 harness 面）；
 * - presets 双卡（D44 裁定 7）：恰 default + powder、default 居首（+
 *   与基线声明一致——harness presets 面）、label 非空、swatch 合法 hex 且
 *   与 profile 色锚单源（F1——MOSO_PRESET_COLOR_ANCHORS.crown/crownPowder，
 *   零手写十六进制；3c CROWN_PRESETS 双行同源对账归 3c）；无 autumn/winter
 *   （常绿竹四季常青 Spec §5——键控无先例不触发）；
 * - proceduralProfile 实测带（Step 3a 探针 2026-11-09：h 11.247–15.333 /
 *   w 6.048–6.757——8 槽 High 横扫；弯垂读向的弧长-垂直高差内含；外沿
 *   取整对账：min 向下 / max 向上）；
 * - build 路由烟测：无参缺省 = slot-0 锚点形态（与显式 seed/level/preset
 *   逐位一致——无参路径 = 缓存路径 = 同一棵锚点丛）；**双卡几何恒等
 *   FNV 同构**（default ∥ powder 四属性 position/uv/aLeafRand/aBend
 *   FNV-1a 指纹逐位同值——F5 几何零 preset 参的结构性行为面；harness
 *   dualCard 面对账基线）；level 透传（low 总面走 harness 单档锁——
 *   与几何直调同源）；slot 路由（slot-1 ≠ slot-0 涌现——profileForSeed
 *   八槽查表）；返回 InstanceSource 契约（geometry 恰 2 组 + material
 *   双件 [culm, leafCard] 契约序 + customDepthMaterial 通道——T009.5
 *   立契，depth 不随卡分叉）。
 * 边界：构建产物 afterEach 统一 dispose（material 一并 dispose——D17 所有权
 *      随调用移交）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import { build, meta } from '../../../../src/runtime/procedural/assets/asset_bamboo_moso.asset';
import { MOSO_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/moso/mosoShapeProfile';
import {
  assertDualCardAgainstBaseline,
  assertMetaTriangleCountAgainstBaseline,
  assertPresetsAgainstBaseline,
  assertTierTotalAgainstBaseline,
} from '../../../support/procedural-tree/bambooFamilyHarness';

const MEMBER = 'moso';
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
  it('id/name/category/taxonomy（family bamboo 首例值——竹族首成员；禾本科竹亚科 Poaceae 系标签在 tags 承载）/shapeFamily 8 槽/levels 三构建档/representations canopy 链/variants 族先例量级', () => {
    expect(meta.id).toBe('asset_bamboo_moso');
    expect(meta.name).toBe('毛竹');
    expect(meta.category).toBe('plant');
    expect(meta.taxonomy, 'taxonomy.family = bamboo（竹族首成员——值域枚举 + FAMILY_MAJOR 最小配对行已入；EXPECTED_TAXONOMY 登表行归合并/接线轮）').toEqual({ category: 'plant', family: 'bamboo' });
    expect(meta.shapeFamily, 'D19：8 形态槽（体量 × 姿态〔弯垂〕 × 龄相混置三差异轴——结构计数/身份类跨槽恒等不进槽）').toEqual({ size: 8 });
    expect(meta.levels, 'LOD 三构建档（D27 首版最小化 [{id}]——阈值归 Runtime 常量）').toEqual([{ id: 'high' }, { id: 'mid' }, { id: 'low' }]);
    expect(meta.representations, 'Runtime 表示能力（族先例链 High → Mid → Canopy → Culled——low 构建能力不进运行链〔cedrus/miscanthus 同构〕；canopy 源 = buildMosoCanopyGeometry 独立工厂，通道接线归 3c/合并轮）').toEqual(['high', 'mid', 'canopy']);
    expect(meta.variants, 'variants 族先例量级（D13 无新增依赖）').toEqual({ scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 });
    expect(meta.tags, 'tags 应含禾本科标签').toContain('禾本科');
    expect(meta.tags, 'tags 应含竹亚科标签').toContain('竹亚科');
    expect(meta.tags, 'tags 应含竹族 family 标签').toContain('bamboo');
    expect(meta.tags, 'tags 应含散生竹生活型标签').toContain('散生竹');
    expect(meta.tags, 'tags 应含俗名楠竹（南竹）标签').toContain('楠竹');
  });

  it('triangleCount = slot-0 High 探针实数（5 秆 × [管 720 + 顶帽 6 + 节环 12×盘 + 卡 8×盘]，盘 [38,32,32,35,35] 涌现；账目带 7070–7290 ⊂ ≤8000；多档起声明面取细模档——bambooFamilyHarness meta 面对账基线；presetSplitsGeometry 不声明归双卡 harness 面）', () => {
    assertMetaTriangleCountAgainstBaseline(MEMBER, meta.triangleCount);
  });

  it('presets 双卡（D44 裁定 7）：恰 default + powder、default 居首 + 与基线声明一致（bambooFamilyHarness presets 面）+ label 非空、swatch 合法 hex 且与 profile 色锚单源（F1——零手写十六进制）；无 autumn/winter（常绿竹四季常青 Spec §5）', () => {
    assertPresetsAgainstBaseline(MEMBER, meta.presets.map((p) => p.id));
    const defaultSwatch = `#${MOSO_PRESET_COLOR_ANCHORS.crown.toString(16).padStart(6, '0')}`;
    const powderSwatch = `#${MOSO_PRESET_COLOR_ANCHORS.crownPowder.toString(16).padStart(6, '0')}`;
    for (const preset of meta.presets) {
      expect(typeof preset.label === 'string' && preset.label !== '', `${preset.id} label 非空`).toBe(true);
      expect(preset.swatch, `${preset.id} swatch 合法 hex`).toMatch(HEX_COLOR);
    }
    expect(meta.presets[0]!.swatch, 'default swatch = ANCHORS.crown 单源（#5f7f56 混龄远读冠色——青绿秆基调 × 深浅叶两面 × 龄相绿→绿黄混置；3c CROWN_PRESETS default 行同源）').toBe(defaultSwatch);
    expect(meta.presets[1]!.swatch, 'powder swatch = ANCHORS.crownPowder 单源（#9db398 新竹白粉远读端——culmPowder 主导亮灰绿；3c CROWN_PRESETS powder 行同源）').toBe(powderSwatch);
    expect(meta.presets.some((p) => p.id === 'autumn' || p.id === 'winter'), '无 autumn/winter（常绿竹——键控无先例不触发）').toBe(false);
  });

  it('proceduralProfile 实测带（Step 3a 探针 2026-11-09：h 11.247–15.333 / w 6.048–6.757——8 槽 High 横扫；弯垂读向的弧长-垂直高差内含〔主秆弧高带 10.0–15.6〕；外沿取整对账：min 向下 / max 向上）', () => {
    const p = meta.proceduralProfile!;
    expect(p, 'proceduralProfile 应声明（实测带）').toBeDefined();
    const h = p.heightRange!;
    const w = p.widthRange!;
    expect(h.min, 'heightRange.min = 实测下沿外沿取整（11.247 → 11.24 向下）').toBeLessThanOrEqual(11.247 + 1e-9);
    expect(h.min).toBeGreaterThanOrEqual(11.2);
    expect(h.max, 'heightRange.max = 实测上沿外沿取整（15.333 → 15.34 向上）').toBeGreaterThanOrEqual(15.333 - 1e-9);
    expect(h.max).toBeLessThanOrEqual(15.4);
    expect(w.min, 'widthRange.min = 实测下沿外沿取整（6.048 → 6.04 向下）').toBeLessThanOrEqual(6.048 + 1e-9);
    expect(w.min).toBeGreaterThanOrEqual(6.0);
    expect(w.max, 'widthRange.max = 实测上沿外沿取整（6.757 → 6.76 向上）').toBeGreaterThanOrEqual(6.757 - 1e-9);
    expect(w.max).toBeLessThanOrEqual(6.8);
  });
});

describe('build 路由烟测（InstanceSource 契约——T009.5 customDepthMaterial 通道；材质三件套 { culm; canopy; canopyDepth } 的入口消费行为面）', () => {
  it('无参缺省 = slot-0 锚点形态：与显式 seed/level/preset 逐位一致（无参路径 = 缓存路径 = 同一棵锚点丛）', () => {
    const a = buildTracked();
    const b = buildTracked({ seed: morphSeedOf(meta.id, 0), level: 'high', preset: 'default' });
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
  }, 60000);

  it('双卡几何恒等 FNV 同构（F5——几何函数零 preset 参 = 结构性保证）：default ∥ powder 四属性 position/uv/aLeafRand/aBend FNV-1a 指纹逐位同值 + stats 同构 + presetSplitsGeometry 不声明（观秆色卡 = 色层路由零几何差分——bambooFamilyHarness dualCard 面对账基线）', () => {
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

  it('level 透传（low 档秆组 = 5×144 连续管 + 卡组 = 5×16 梢团卡——与几何直调同源；总面走 harness 单档锁对账基线）+ slot 路由（slot-1 ≠ slot-0 涌现——profileForSeed 八槽查表）', () => {
    const low = buildTracked({ level: 'low' });
    expect(low.geometry.groups[0]!.count / 3, 'low 档秆组 = 5×144（连续管 segs 12 × radial 6）').toBe(720);
    expect(low.geometry.groups[1]!.count / 3, 'low 档卡组 = 5×16（梢团卡 8×2/秆）').toBe(80);
    assertTierTotalAgainstBaseline(MEMBER, 'low', low.geometry.groups[0]!.count / 3 + low.geometry.groups[1]!.count / 3);
    const s0 = buildTracked({ seed: morphSeedOf(meta.id, 0) });
    const s1 = buildTracked({ seed: morphSeedOf(meta.id, 1) });
    s0.geometry.computeBoundingBox();
    s1.geometry.computeBoundingBox();
    expect(
      Math.abs(s1.geometry.boundingBox!.max.y - s0.geometry.boundingBox!.max.y) > 0.005,
      'slot-1（小体量端域 [10.0, 11.6]——涌现 ~11.4）应 ≠ slot-0（锚——涌现 ~13.8）：八槽查表路由生效（绝对差 > 5mm 防浮点噪声）',
    ).toBe(true);
  }, 120000);
});
