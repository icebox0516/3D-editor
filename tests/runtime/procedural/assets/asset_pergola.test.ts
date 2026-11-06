/**
 * tests/runtime/procedural/assets/asset_pergola.test.ts —— 廊架资产测试
 * （T028.1 建筑件域首例：architecture 大类 + structure family 双值首消费者
 * ——构件间关系约束域 + taxonomy/presets 契约 + 几何计数 + 确定性 + 色卡
 * 消费的资产侧验证）。
 *
 * 覆盖（D40 五者准入 = 新资产新结构/参数语义面；组织沿 asset_stepping_stone/
 * asset_sedan.test.ts 先例、内容按本资产语义——建筑件 Workflow §Step 1 构件
 * 关系断言义务）：
 * - 构件关系域断言（人体工程学尺度锚承重面，Spec @1.0 §2 ★锚——阵列密度
 *   与通行语义是建筑件身份承重面）：通行净高 ∈ [2.2, 2.8]（官方下限 2.2 +
 *   常用带）/ 柱距 ∈ [3.0, 4.0]（工程主档）/ 架深 ∈ [2.4, 3.5]（300 模数带）/
 *   格栅中心距 ∈ [0.2, 0.45]（漏光带）；搁置搭接语义（梁高 ≥ 柱宽）；柱高:
 *   柱径宽护栏带（Inferred 比读锚宽松护栏）；高度链一致性（几何 maxY =
 *   净高 + 梁高 + 格栅高——首例单层无檩项）；
 * - 就位语义与几何计数：柱脚贴地 minY = 0（建筑件接地承重面）+ 包围盒
 *   实测落 proceduralProfile 声明带（assetTaxonomy ε=0.01 同口径）+ 面数
 *   756 = meta.triangleCount + 两段合并分层恒等（0 木面组 372 / 1 金属组
 *   384——Step 2 材质键接线依赖面）；
 * - 确定性（D19 语义）：静态直构无 rng——两次 build 逐位全等 + seed 参数
 *   不消费（任意 seed = 无参路径逐位一致）；
 * - 色卡消费（D44 建筑件移植——「木变栓不变」）：跨卡几何逐位同构
 *   （presetSplitsGeometry 不声明——跨卡共享几何）+ 木面组随卡变 / 金属组
 *   跨卡恒定 + 未知卡防御回退默认卡 + swatch 与底色同源（消费面验证）；
 * - taxonomy/presets 契约（资产侧锁）：architecture/structure 双值首例 +
 *   presets 双卡（含 default）+ shapeFamily {size:1} 声明闸门（presets 伴随
 *   义务，批 A 教训）+ scaleJitter 0 显式（净高/柱距模数身份承重）。
 * 边界：族级共享断言零复制（EXPECTED_TAXONOMY/EXPECTED_PRESETS 锁表、注册
 *      计数接线归 Step 3 主代理机械面——本文件已含 FAMILY_MAJOR 最小编译
 *      强制配对行）；sourceKey 分桶/缓存共享归 T024 体系测试。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { build, meta, PERGOLA_PROFILE } from '../../../../src/runtime/procedural/assets/asset_pergola.asset';
import {
  ASSET_TAXONOMY_CATEGORIES,
  ASSET_TAXONOMY_FAMILIES,
  DEFAULT_COLOR_PRESET_ID,
} from '../../../../src/domain/assets';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';

const built: InstanceSource[] = [];

/** 跟踪式构建：产物登记进 built，afterEach 统一 dispose 兜底 */
function buildTracked(params?: { seed?: number; preset?: string }): InstanceSource {
  const source = build(params);
  built.push(source);
  return source;
}

function dispose(source: InstanceSource): void {
  source.geometry.dispose();
  for (const material of Array.isArray(source.material) ? source.material : [source.material]) material.dispose();
}

afterEach(() => {
  for (const source of built.splice(0)) dispose(source);
});

function materialsOf(source: InstanceSource): THREE.MeshStandardMaterial[] {
  expect(Array.isArray(source.material), '材质分层（数组形态，0 木面 / 1 金属）').toBe(true);
  return source.material as THREE.MeshStandardMaterial[];
}

function trianglesOf(source: InstanceSource): number {
  return source.geometry.getIndex()!.count / 3;
}

/** 确定性比较：index 与全部 attributes 逐位相等（静态直构零 rng 验证） */
function geometriesIdentical(a: THREE.BufferGeometry, b: THREE.BufferGeometry): boolean {
  const indexA = a.getIndex()!;
  const indexB = b.getIndex()!;
  if (indexA.count !== indexB.count) return false;
  for (let i = 0; i < indexA.count; i++) if (indexA.getX(i) !== indexB.getX(i)) return false;
  for (const name of Object.keys(a.attributes)) {
    const attrA = a.getAttribute(name) as THREE.BufferAttribute;
    const attrB = b.getAttribute(name) as THREE.BufferAttribute | undefined;
    if (!attrB || attrA.count !== attrB.count) return false;
    for (let i = 0; i < attrA.count; i++) if (attrA.getX(i) !== attrB.getX(i)) return false;
    if (attrA.itemSize > 1) {
      for (let i = 0; i < attrA.count; i++) if (attrA.getY(i) !== attrB.getY(i)) return false;
    }
    if (attrA.itemSize > 2) {
      for (let i = 0; i < attrA.count; i++) if (attrA.getZ(i) !== attrB.getZ(i)) return false;
    }
  }
  return true;
}

describe('asset_pergola（廊架——建筑件域首例）', () => {
  it('构件关系域断言（人体工程学尺度锚承重面）：净高/柱距/架深/格栅中心距四域 + 搁置搭接 + 柱比护栏', () => {
    // 通行净高：≥2.2 官方下限（天津导则 A.5.3）+ 常用带 2.3–2.8（Spec §2 #1/#2）
    expect(PERGOLA_PROFILE.clearHeight).toBeGreaterThanOrEqual(2.2);
    expect(PERGOLA_PROFILE.clearHeight).toBeLessThanOrEqual(2.8);
    // 柱距：工程主档 3–4m（Spec §2 #5——太大构件显笨拙）
    expect(PERGOLA_PROFILE.columnSpacing).toBeGreaterThanOrEqual(3.0);
    expect(PERGOLA_PROFILE.columnSpacing).toBeLessThanOrEqual(4.0);
    // 架深：双柱 300 模数带 2.4–3.5（Spec §2 #7）
    expect(PERGOLA_PROFILE.frameDepth).toBeGreaterThanOrEqual(2.4);
    expect(PERGOLA_PROFILE.frameDepth).toBeLessThanOrEqual(3.5);
    // 格栅中心距：漏光带 0.2–0.45（Spec §2 #11 光影语义主锚——太小不利透光/太大枝叶掉落）
    expect(PERGOLA_PROFILE.slatSpacing).toBeGreaterThanOrEqual(0.2);
    expect(PERGOLA_PROFILE.slatSpacing).toBeLessThanOrEqual(0.45);
    // 搁置搭接语义：主梁高 ≥ 柱截面宽（Spec §4 层级 2——P3 比读梁高 ≥ 柱宽）
    expect(PERGOLA_PROFILE.beamHeight).toBeGreaterThanOrEqual(PERGOLA_PROFILE.columnWidth);
    // 柱高:柱径宽护栏带（Spec §2 #14 比读 13–15:1 为 Inferred 级——规格谱
    // Verified 优先定档 150 柱 → 实际 16.7:1 偏差记档；护栏带取宽松 [12, 20]
    // 防几何演化后静默失真）
    const slenderness = PERGOLA_PROFILE.clearHeight / PERGOLA_PROFILE.columnWidth;
    expect(slenderness).toBeGreaterThanOrEqual(12);
    expect(slenderness).toBeLessThanOrEqual(20);
    // 首例单层形制（P3 单层单向主锚）：高度链不含檩项；檩层候选开关位关闭
    expect(PERGOLA_PROFILE.hasPurlinLayer).toBe(false);
  });

  it('高度链一致性：几何 maxY = 净高 + 梁高 + 格栅高（单层链；float32 顶点精度 6 位小数）', () => {
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    const boundingBox = source.geometry.boundingBox!;
    const chainTop = PERGOLA_PROFILE.clearHeight + PERGOLA_PROFILE.beamHeight + PERGOLA_PROFILE.slatHeight;
    expect(boundingBox.max.y).toBeCloseTo(chainTop, 6);
  });

  it('就位语义：柱脚贴地 minY = 0（建筑件接地承重面，不悬浮）', () => {
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    expect(source.geometry.boundingBox!.min.y).toBeCloseTo(0, 9);
  });

  it('几何计数与分层恒等：756 tri = meta.triangleCount；两段合并 2 groups（木面 372 / 金属 384）', () => {
    const source = buildTracked();
    expect(trianglesOf(source)).toBe(756);
    expect(meta.triangleCount).toBe(756);
    // 两段合并：同面部件预合并 → 材质面再组（分层表语义：0 木面 / 1 金属）
    const groups = source.geometry.groups;
    expect(groups).toHaveLength(2);
    expect(groups[0].materialIndex).toBe(0);
    expect(groups[1].materialIndex).toBe(1);
    expect(groups[0].count / 3).toBe(372); // 木面组：31 Box × 12 tri（柱 6 + 梁 2 + 格栅 19 + 凳段 4）
    expect(groups[1].count / 3).toBe(384); // 金属组：12 螺栓 CylinderGeometry(8 seg) × 32 tri
  });

  it('包围盒实测落 proceduralProfile 声明带（assetTaxonomy ε=0.01 同口径）', () => {
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    const { boundingBox } = source.geometry;
    const box = boundingBox!;
    const height = box.max.y - box.min.y;
    const widthX = box.max.x - box.min.x;
    const depthZ = box.max.z - box.min.z;
    const width = Math.max(widthX, depthZ); // 宽 = 水平展幅 max(X, Z) 口径
    expect(Math.abs(height - meta.proceduralProfile!.heightRange!.max)).toBeLessThanOrEqual(0.01);
    expect(Math.abs(width - meta.proceduralProfile!.widthRange!.max)).toBeLessThanOrEqual(0.01);
    // 展幅方向账目：X = 主梁全长（含出挑）6.50 主导 / Z = 格栅条长（架深 + 出挑）
    expect(widthX).toBeCloseTo(6.5, 6);
    expect(depthZ).toBeCloseTo(3.4, 6);
  });

  it('确定性（D19）：两次 build 逐位全等；seed 参数不消费（静态直构零 rng）', () => {
    const first = buildTracked();
    const second = buildTracked();
    expect(geometriesIdentical(first.geometry, second.geometry)).toBe(true);
    const seeded = buildTracked({ seed: 987654321 });
    expect(geometriesIdentical(first.geometry, seeded.geometry)).toBe(true);
  });

  it('色卡消费（木变栓不变）：跨卡几何恒等 + 木面随卡变 + 金属跨卡恒定 + 未知卡防御 + swatch 同源', () => {
    const defaultSource = buildTracked();
    const defaultWood = materialsOf(defaultSource)[0];
    const defaultSteel = materialsOf(defaultSource)[1];

    // 跨卡几何逐位同构（presetSplitsGeometry 不声明——跨卡共享几何结构性成立）
    const carbonizedSource = buildTracked({ preset: 'carbonized' });
    expect(geometriesIdentical(defaultSource.geometry, carbonizedSource.geometry)).toBe(true);
    // 木面组（0）随卡变 / 金属组（1）跨卡恒定——D44 #1「冠变干不变」建筑件移植
    const carbonizedWood = materialsOf(carbonizedSource)[0];
    expect(carbonizedWood.color.getHexString()).not.toBe(defaultWood.color.getHexString());
    expect(carbonizedWood.color.getHexString()).toBe('5e3a28'); // P3 深红棕（Spec §9）
    expect(materialsOf(carbonizedSource)[1].color.getHexString()).toBe(defaultSteel.color.getHexString());

    // swatch 与底色同源（消费面验证：meta.presets 卡 ↔ build 底色逐一对应）
    for (const preset of meta.presets) {
      const cardSource = buildTracked({ preset: preset.id });
      expect(materialsOf(cardSource)[0].color.getHexString()).toBe(preset.swatch.replace('#', ''));
    }

    // 未知卡防御回退默认卡（读侧 resolveDeclaredPreset 之外的第二层防御）
    const unknownSource = buildTracked({ preset: 'nonexistent-card' });
    expect(materialsOf(unknownSource)[0].color.getHexString()).toBe(defaultWood.color.getHexString());
    // 缺省路径 = 默认卡（默认卡零变化红线，D44 #8）
    expect(defaultWood.color.getHexString()).toBe('8a5a3a'); // P1 上油红棕（Spec §9 主域）
  });

  it('taxonomy/presets 契约（资产侧锁）：architecture/structure 双值首例 + 双卡 + shapeFamily 闸门 + scaleJitter 0', () => {
    // 建筑件域首例双值（值域落型锁；EXPECTED_TAXONOMY 登表归 Step 3 接线）
    expect(meta.taxonomy.category).toBe('architecture');
    expect(meta.taxonomy.family).toBe('structure');
    expect(ASSET_TAXONOMY_CATEGORIES).toContain('architecture');
    expect(ASSET_TAXONOMY_FAMILIES).toContain('structure');
    // presets 双卡：default 首位 + 卡 id 唯一（木色卡双相——金属灰卡不进首版）
    expect(meta.presets.map((preset) => preset.id)).toEqual([DEFAULT_COLOR_PRESET_ID, 'carbonized']);
    expect(new Set(meta.presets.map((preset) => preset.id)).size).toBe(meta.presets.length);
    // shapeFamily {size:1} 声明闸门：presets 声明必须伴随（批 A 教训——缺声明色卡静默失效）
    expect(meta.shapeFamily).toEqual({ size: 1 });
    // scaleJitter 0 显式声明：净高/柱距模数是身份承重面不做缩放抖动（sedan 同型先例）
    expect(meta.variants!.scaleJitter).toBe(0);
  });
});
