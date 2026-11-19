/**
 * tests/runtime/procedural/assets/asset_bamboo_ventricosa.test.ts —— 佛肚竹
 * 资产入口 meta 声明面 + build 路由烟测（T030.5 Step 3a——分件组织对称
 * asset_bamboo_multiplex 入口先例；**族级断言一律经 bambooFamilyHarness 消费**
 * 〔D49 #4——presets 面 / meta.triangleCount 锁 / dualCard 声明位 / low 档总面
 * 四面；期望值唯一源 = bamboo-engineering-baseline.json——ventricosa 行经
 * 生成器首产回填〔第三例消费〕后 harness 走成员行数值锁档〕）；本件保留入口
 * 资产语义面）。本地快照 = Step 3a 探针实测 2026-11-12；规范种子 morphSeedOf。
 *
 * **接线面断言不在本件**：EXPECTED_TAXONOMY / EXPECTED_PRESETS 登表行 +
 * phase1/bootstrap 幂等清单插行归 3c 接线轮（028.x 先例——接线前该面预期红；
 * 本件 taxonomy 断言 = meta 声明值深等 {plant, bamboo}〔既有值第五消费者〕，
 * 非注册表断言）。
 *
 * 覆盖（零 mock——真实 build；材质三件套消费 3b 交付的
 * createVentricosaMaterials〔冻结签名 (profile, level, preset) → { culm;
 * canopy; canopyDepth }——四前成员同构；**Step 3a 占位实现**——3b 全量替换，
 * 本件不触材质文件仅锁入口返回契约〕）：
 * - meta 声明面：id/name/category/taxonomy（family `bamboo` 既有值——竹族
 *   第五成员零新增）/shapeFamily 8 槽（体量 × 姿态 × 龄相混置差异轴，四前
 *   成员同构——branchStart 域全槽恒等无疏枝槽）/levels 三构建档（D27 首版
 *   最小化 [{id}]）/**representations ['high','mid','canopy']**（族先例链
 *   ——'low' 构建能力声明于 levels 不进运行链；canopy 表示源 =
 *   buildVentricosaCanopyGeometry 独立工厂〔**丛剪影合并**：外缘 7 代表管 +
 *   伞形整丛叶幕壳 296 恒值——independentCanopy 通道第五例 + 丛生式合并
 *   第二例〕，speciesRegistry 接线归 3c/合并轮）/triangleCount = slot-0
 *   High 探针实数 6643（恒值——盘数 31 跨槽恒定）——harness meta 面对账
 *   基线 /variants 族先例量级；
 * - **单卡 presets（族内首例——Step 1 位 3 裁定）**：恰 ['default'] 单行、
 *   default 居首（+ 与基线声明一致——harness presets 面）、label 非空、
 *   swatch 合法 hex 且与 profile 色锚单源（F1——VENTRICOSA_PRESET_COLOR_
 *   ANCHORS.crown，零手写十六进制；3c CROWN_PRESETS 单行同源对账归 3c）；
 *   无第二卡（两态差几何级结构性排除）、无 autumn/winter（常绿竹——五成员
 *   同判）；presetSplitsGeometry 不声明（harness dualCard 声明位——单卡
 *   altPreset = null schema 适配档）；
 * - proceduralProfile 实测带（Step 3a 探针 2026-11-12：h 1.3752–1.9635 /
 *   w 2.4719–2.7883——8 槽 High 横扫；外沿取整对账：min 向下 / max 向上）；
 * - build 路由烟测：无参缺省 = slot-0 锚点形态（与显式 seed/level/preset
 *   逐位一致——无参路径 = 缓存路径 = 同一棵锚点丛；**单卡 preset 未知值
 *   回退 default**）；level 透传（low 总面走 harness 单档锁——与几何直调
 *   同源）；slot 路由（slot-1 ≠ slot-0 涌现——profileForSeed 八槽查表）；
 *   返回 InstanceSource 契约（geometry 恰 2 组 + material 双件 [culm,
 *   canopy] 契约序 + customDepthMaterial 通道——T009.5 立契）。
 * 边界：构建产物 afterEach 统一 dispose（material 一并 dispose——D17 所有权
 *      随调用移交）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import { build, meta } from '../../../../src/runtime/procedural/assets/asset_bamboo_ventricosa.asset';
import { VENTRICOSA_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/ventricosa/ventricosaShapeProfile';
import {
  assertDualCardAgainstBaseline,
  assertMetaTriangleCountAgainstBaseline,
  assertPresetsAgainstBaseline,
  assertTierTotalAgainstBaseline,
} from '../../../support/procedural-tree/bambooFamilyHarness';

const MEMBER = 'ventricosa';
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

describe('meta 声明面（D19/D27/D44——入口收口锁）', () => {
  it('id/name/category/taxonomy（family bamboo 既有值——竹族第五成员零新增；禾本科竹亚科系标签在 tags 承载）/shapeFamily 8 槽/levels 三构建档/representations canopy 链/variants 族先例量级', () => {
    expect(meta.id).toBe('asset_bamboo_ventricosa');
    expect(meta.name).toBe('佛肚竹');
    expect(meta.category).toBe('plant');
    expect(meta.taxonomy, 'taxonomy.family = bamboo（竹族第五成员——既有值第五消费者；EXPECTED_TAXONOMY 登表行归 3c 接线轮，本断言非注册表面）').toEqual({ category: 'plant', family: 'bamboo' });
    expect(meta.shapeFamily, 'D19：8 形态槽（体量 × 姿态 × 龄相混置差异轴——四前成员同构；branchStart 域全槽恒等〔multiplex slot-4 疏枝变体槽不设——畸形相无园林疏枝双层口径，位 4〕；结构计数/身份类跨槽恒等不进槽）').toEqual({ size: 8 });
    expect(meta.levels, 'LOD 三构建档（D27 首版最小化 [{id}]——阈值归 Runtime 常量）').toEqual([{ id: 'high' }, { id: 'mid' }, { id: 'low' }]);
    expect(meta.representations, 'Runtime 表示能力（族先例链 High → Mid → Canopy → Culled——low 构建能力不进运行链；canopy 源 = buildVentricosaCanopyGeometry 独立工厂〔丛剪影合并 296 恒值——independentCanopy 通道第五例 + 丛生式合并第二例〕，speciesRegistry 接线归 3c/合并轮）').toEqual(['high', 'mid', 'canopy']);
    expect(meta.variants, 'variants 族先例量级（D13 无新增依赖——四前成员同值）').toEqual({ scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 });
    expect(meta.tags, 'tags 应含禾本科标签').toContain('禾本科');
    expect(meta.tags, 'tags 应含竹亚科标签').toContain('竹亚科');
    expect(meta.tags, 'tags 应含竹族 family 标签').toContain('bamboo');
    expect(meta.tags, 'tags 应含丛生竹生活型标签（丛生式第二例——multiplex 同属属内第二成员）').toContain('丛生竹');
    expect(meta.tags, 'tags 应含簕竹属标签（属级差分——多枝簇生枝盘语言回归）').toContain('簕竹属');
    expect(meta.tags, 'tags 应含畸形节间标签（族内首例畸形节间语言——几何差分主位）').toContain('畸形节间');
    expect(meta.tags, 'tags 应含盆景消费场景标签（点缀特写/盆景承证主位）').toContain('盆景');
  });

  it('triangleCount = slot-0 High 探针实数（7 秆 × [管 350 + 顶帽 5 + 节环 10×盘 31 + 卡 284]，Σ盘 217 = 7×31 恒定；恒值 6643 ⊆ ≤8000 带内 83% 位；多档起声明面取细模档——bambooFamilyHarness meta 面对账基线）', () => {
    expect(meta.triangleCount).toBe(6643);
    assertMetaTriangleCountAgainstBaseline(MEMBER, meta.triangleCount);
  });

  it('presets 单卡（**族内首例——Step 1 位 3 裁定**：default = 盆栽全株两段式佛肚畸形相身份卡〔散布链恒 default〕；第二卡不建——两态差几何级被 F5 零 preset 参 + dualCard 恒等断言结构性排除、龄相/品种级色层证据均不成立〔幼秆无粉 = 缺失位非特化相 / 老秆色分歧撤承重 / cv. Nana 并入 / 金丝商品名域外〕——multiplex「不建单卡亦不阻塞」先例承位）：恰 [default] 单行 + 与基线声明一致（bambooFamilyHarness presets 面）+ label 非空、swatch 合法 hex 且与 profile 色锚单源（F1——零手写十六进制）；无 autumn/winter（常绿竹四季常青）', () => {
    assertPresetsAgainstBaseline(MEMBER, meta.presets.map((p) => p.id));
    const defaultSwatch = `#${VENTRICOSA_PRESET_COLOR_ANCHORS.crown.toString(16).padStart(6, '0')}`;
    for (const preset of meta.presets) {
      expect(typeof preset.label === 'string' && preset.label !== '', `${preset.id} label 非空`).toBe(true);
      expect(preset.swatch, `${preset.id} swatch 合法 hex`).toMatch(HEX_COLOR);
    }
    expect(meta.presets, '恰单卡 [default]').toHaveLength(1);
    expect(meta.presets[0]!.id).toBe('default');
    expect(meta.presets[0]!.swatch, 'default swatch = ANCHORS.crown 单源（#4a7a4c 混龄远读冠色——翠绿叶幕主导 + 深绿秆线 + 畸形段橄榄调；3c CROWN_PRESETS 单行同源——族内首例无双卡冠色行）').toBe(defaultSwatch);
    expect(meta.presets.some((p) => p.id === 'autumn' || p.id === 'winter'), '无 autumn/winter（常绿竹——键控无先例不触发）').toBe(false);
  });

  it('dualCard 声明位（单卡成员——基线行 altPreset = null schema 适配档）：presetSplitsGeometry 不声明（缺省 = 色不进几何：跨卡共享 geometry/深度链 D44 #3；harness dualCard 面）', () => {
    assertDualCardAgainstBaseline(MEMBER, {
      positionsIdentical: true, // 单卡结构性承担（几何函数零 preset 参）——无第二卡构建对比面
      metaPresetSplitsGeometry: meta.presetSplitsGeometry,
    });
    expect(meta.presetSplitsGeometry, 'presetSplitsGeometry 应不声明（单卡几何恒等的结构性保证）').toBeUndefined();
  });

  it('proceduralProfile 实测带（Step 3a 探针 2026-11-12：h 1.3752–1.9635 / w 2.4719–2.7883——8 槽 High 横扫；heightDomain 全槽 ⊆ [1.0, 2.0] 生产定域〔族内最小体量第五数据点〕+ 弯垂弧长-垂直高差内含；外沿取整对账：min 向下 / max 向上）', () => {
    const p = meta.proceduralProfile!;
    expect(p, 'proceduralProfile 应声明（实测带）').toBeDefined();
    const h = p.heightRange!;
    const w = p.widthRange!;
    expect(h.min, 'heightRange.min = 实测下沿外沿取整（1.3752 → 1.37 向下）').toBeLessThanOrEqual(1.3752 + 1e-9);
    expect(h.min).toBeGreaterThanOrEqual(1.3);
    expect(h.max, 'heightRange.max = 实测上沿外沿取整（1.9635 → 1.97 向上）').toBeGreaterThanOrEqual(1.9635 - 1e-9);
    expect(h.max).toBeLessThanOrEqual(2.0);
    expect(w.min, 'widthRange.min = 实测下沿外沿取整（2.4719 → 2.47 向下）').toBeLessThanOrEqual(2.4719 + 1e-9);
    expect(w.min).toBeGreaterThanOrEqual(2.4);
    expect(w.max, 'widthRange.max = 实测上沿外沿取整（2.7883 → 2.79 向上）').toBeGreaterThanOrEqual(2.7883 - 1e-9);
    expect(w.max).toBeLessThanOrEqual(2.8);
  });
});

describe('build 路由烟测（InstanceSource 契约——T009.5 customDepthMaterial 通道；材质三件套 { culm; canopy; canopyDepth } 的入口消费行为面）', () => {
  it('无参缺省 = slot-0 锚点形态：与显式 seed/level/preset 逐位一致（无参路径 = 缓存路径 = 同一棵锚点丛）', () => {
    const a = buildTracked();
    const b = buildTracked({ seed: morphSeedOf(meta.id, 0), level: 'high', preset: 'default' });
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
  }, 60000);

  it('单卡 preset 回退：未知卡 id 一律回退 default（VentricosaCardPresetId 单值卡位——几何零差分）', () => {
    const a = buildTracked({ preset: 'default' });
    const b = buildTracked({ preset: 'unknown-preset' } as Parameters<typeof build>[0]);
    expect(b.geometry.getAttribute('position').array).toEqual(a.geometry.getAttribute('position').array);
  }, 60000);

  it('InstanceSource 契约：geometry 恰 2 组（秆 0 / 卡 1——D15）+ material 双件（[culm, canopy] 契约序——3b 三件套前两位）+ customDepthMaterial 通道（canopyDepth 第三件）', () => {
    const d = buildTracked();
    expect(d.geometry.groups, '恰 2 组').toHaveLength(2);
    expect(d.geometry.groups[0]!.materialIndex).toBe(0);
    expect(d.geometry.groups[1]!.materialIndex).toBe(1);
    const mats = Array.isArray(d.material) ? d.material : [d.material];
    expect(mats, 'material 双件（[culm, canopy]——契约序，竹族无皮件）').toHaveLength(2);
    expect(mats[0]).toBeDefined();
    expect(mats[1]).toBeDefined();
    expect(d.customDepthMaterial, 'customDepthMaterial 通道（T009.5 立契——档位随 level 匹配）').toBeDefined();
  }, 60000);

  it('level 透传（low 档秆组 = 7×120 连续管 + 卡组 = 7×16 梢团卡——与几何直调同源；总面走 harness 单档锁对账基线）+ slot 路由（slot-1 ≠ slot-0 涌现——profileForSeed 八槽查表）', () => {
    const low = buildTracked({ level: 'low' });
    expect(low.geometry.groups[0]!.count / 3, 'low 档秆组 = 7×120（连续管 segs 12 × radial 5）').toBe(840);
    expect(low.geometry.groups[1]!.count / 3, 'low 档卡组 = 7×16（梢团卡 8×2/秆）').toBe(112);
    assertTierTotalAgainstBaseline(MEMBER, 'low', low.geometry.groups[0]!.count / 3 + low.geometry.groups[1]!.count / 3);
    const s0 = buildTracked({ seed: morphSeedOf(meta.id, 0) });
    const s1 = buildTracked({ seed: morphSeedOf(meta.id, 1) });
    s0.geometry.computeBoundingBox();
    s1.geometry.computeBoundingBox();
    expect(
      Math.abs(s0.geometry.boundingBox!.max.y - s1.geometry.boundingBox!.max.y) > 0.005,
      'slot-0（锚——涌现 ~1.88）应 ≠ slot-1（小体量端域 [1.0, 1.4]——涌现 ~1.38）：八槽查表路由生效（绝对差 > 5mm 防浮点噪声）',
    ).toBe(true);
  }, 120000);
});
