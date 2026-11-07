/**
 * tests/runtime/procedural/assets/asset_pergola_corridor.test.ts —— 花架连廊
 * 资产测试（T028.5 建筑件第五成员：廊架构件语言直线复用 + 契约第五消费者
 * ——构件间关系约束域〔长向多开间连续语义〕+ taxonomy/presets 契约 + 几何
 * 计数 + 确定性 + 色卡消费的资产侧验证）。
 *
 * 覆盖（D40 五者准入 = 新资产新结构/参数语义面；组织沿 asset_pergola.test.ts
 * 先例、内容按本资产语义——建筑件 Workflow §Step 1 构件关系断言义务）：
 * - 构件关系域断言（人体工程学尺度锚承重面，Spec @1.0 §2 ★锚——长向连续
 *   通行/多开间模数是连廊身份承重面）：通行净高 ∈ 大尺度长廊档 [3.0, 3.5]
 *   （≥2.2 官方下限前提）/ 柱距 ∈ [3.0, 6.0]（连廊语境主锚）/ 廊宽 ∈
 *   [2.4, 3.0]（双排柱廊主锚）/ 格栅中心距 ∈ [0.2, 0.45]（漏光带）/ 开间数
 *   ≥ 3 + 总长 ≥ 9（多开间连续分界语义——vs 廊架双开间单体的形制差分锁，
 *   任务书差分判据①）/ 廊道净通行带 ∈ [1.2, 1.5]（跨组一致性：廊宽 − 柱深
 *   − 2×坐宽）/ 搁置搭接（梁高 ≥ 柱宽）/ 柱细长比护栏带（大尺度档放宽上沿
 *   记档）/ 檩层真分支（hasPurlinLayer = true——条件位首例真分支 + 双层
 *   高度链前提 + 纵梁谱位三道均布与量级档截面）；
 * - 构件语言同源复用断言（任务书差分判据③的结构侧锁）：柱/主梁/格栅截面
 *   与廊架同档带内（#8/#9/#10 沿承交叉锚）+ 坐憩带尺度锚（#14/#15）；
 * - 高度链一致性（**双层链四段**——vs 廊架单层三段的连廊差异面）：几何
 *   maxY = 净高 + 梁高 + 纵梁高 + 格栅高；
 * - 就位语义与几何计数：柱脚贴地 minY = 0 + 包围盒实测落 proceduralProfile
 *   声明带（ε=0.01）+ 面数 1444 = meta.triangleCount + 两段合并分层恒等
 *   （0 木面组 804 / 1 金属组 640——Step 2 材质键接线依赖面）；
 * - 确定性（D19 语义）：静态直构无 rng——两次 build 逐位全等 + seed 参数
 *   不消费（任意 seed = 无参路径逐位一致）；
 * - 色卡消费（D44 建筑件同则——「木变栓不变」028.1 双卡沿承）：跨卡几何
 *   逐位同构（presetSplitsGeometry 不声明——跨卡共享几何）+ 木面组随卡变 /
 *   金属组跨卡恒定 + 未知卡防御回退默认卡 + swatch 与底色同源（消费面验证）；
 * - taxonomy/presets 契约（资产侧锁）：architecture/structure 第五消费者
 *   （既有值零新增）+ presets 双卡沿承（含 default）+ shapeFamily {size:1}
 *   声明闸门（presets 伴随义务，批 A 教训）+ scaleJitter 0 显式（长向连续
 *   净高/柱距/开间模数身份承重）。
 * 边界：族级共享断言零复制（EXPECTED_TAXONOMY/EXPECTED_PRESETS 锁表、注册
 *      计数接线归 Step 3 主代理机械面——本文件已含值域最小编译强制配对行）；
 *      sourceKey 分桶/缓存共享归 T024 体系测试。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { build, meta, PERGOLA_CORRIDOR_PROFILE } from '../../../../src/runtime/procedural/assets/asset_pergola_corridor.asset';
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

describe('asset_pergola_corridor（花架连廊——建筑件第五成员）', () => {
  it('构件关系域断言（长向连续身份承重面）：净高/柱距/廊宽/格栅距/开间分界/净通行带 + 搁置搭接 + 柱比护栏 + 檩层真分支', () => {
    // 通行净高：≥2.2 官方下限（天津导则 A.5.3 沿承）+ 大尺度长廊档 3.0–3.5（Spec §2 #6 三载体
    // ——连廊跨数多、长向连续，现实谱位偏大尺度档〔消费摘要 #4〕）
    expect(PERGOLA_CORRIDOR_PROFILE.clearHeight).toBeGreaterThanOrEqual(2.2);
    expect(PERGOLA_CORRIDOR_PROFILE.clearHeight).toBeGreaterThanOrEqual(3.0);
    expect(PERGOLA_CORRIDOR_PROFILE.clearHeight).toBeLessThanOrEqual(3.5);
    // 柱距：连廊语境主锚 ≥3.0 双源 + 上界 6.0（Spec §2 #3——长向连续语境 4–6 档现实成立）
    expect(PERGOLA_CORRIDOR_PROFILE.columnSpacing).toBeGreaterThanOrEqual(3.0);
    expect(PERGOLA_CORRIDOR_PROFILE.columnSpacing).toBeLessThanOrEqual(6.0);
    // 廊宽：双排柱廊主锚 2.4–3.0（Spec §2 #1——走廊式窄而长谱位）
    expect(PERGOLA_CORRIDOR_PROFILE.frameDepth).toBeGreaterThanOrEqual(2.4);
    expect(PERGOLA_CORRIDOR_PROFILE.frameDepth).toBeLessThanOrEqual(3.0);
    // 格栅中心距：漏光带 0.2–0.45（Spec §2 #17 沿承主锚）
    expect(PERGOLA_CORRIDOR_PROFILE.slatSpacing).toBeGreaterThanOrEqual(0.2);
    expect(PERGOLA_CORRIDOR_PROFILE.slatSpacing).toBeLessThanOrEqual(0.45);
    // 多开间连续分界语义（Spec §2 #7 / §1 差分判据 1：≥3 开间 + 长向 9m+ vs 廊架双开间单体）
    expect(PERGOLA_CORRIDOR_PROFILE.bays).toBeGreaterThanOrEqual(3);
    expect(PERGOLA_CORRIDOR_PROFILE.bays * PERGOLA_CORRIDOR_PROFILE.columnSpacing).toBeGreaterThanOrEqual(9);
    // 廊道净通行带（Spec §2 #2——跨组一致性闭合链：廊宽 − 柱深 − 双侧坐宽；双坐憩带读向）
    const clearPassage =
      PERGOLA_CORRIDOR_PROFILE.frameDepth -
      PERGOLA_CORRIDOR_PROFILE.columnDepth -
      2 * PERGOLA_CORRIDOR_PROFILE.benchWidth;
    expect(clearPassage).toBeGreaterThanOrEqual(1.2);
    expect(clearPassage).toBeLessThanOrEqual(1.5);
    // 搁置搭接语义（Spec §4 层级 2 沿承——梁高 ≥ 柱宽）
    expect(PERGOLA_CORRIDOR_PROFILE.beamHeight).toBeGreaterThanOrEqual(PERGOLA_CORRIDOR_PROFILE.columnWidth);
    // 柱高:柱径宽护栏带（大尺度档净高 3.2 + 150 带沿柱 → 21.3:1；比读锚 Inferred 级——
    // 护栏带较廊架 [12, 20] 上沿放宽至 24 记档，防几何演化后静默失真）
    const slenderness = PERGOLA_CORRIDOR_PROFILE.clearHeight / PERGOLA_CORRIDOR_PROFILE.columnWidth;
    expect(slenderness).toBeGreaterThanOrEqual(12);
    expect(slenderness).toBeLessThanOrEqual(24);
    // 檩层真分支（连廊双层链前提——契约条件消费位首例真分支，hasPurlinLayer=true）
    expect(PERGOLA_CORRIDOR_PROFILE.hasPurlinLayer).toBe(true);
    // 纵向连系梁谱位（Spec #18 [PA] 边缘 + 中央三道读向）：均布道数 ≥ 3 + 15×15cm 量级档截面
    const stringerCount = Math.floor(PERGOLA_CORRIDOR_PROFILE.frameDepth / PERGOLA_CORRIDOR_PROFILE.purlinSpacing) + 1;
    expect(stringerCount).toBeGreaterThanOrEqual(3);
    expect(PERGOLA_CORRIDOR_PROFILE.purlinWidth).toBeGreaterThanOrEqual(0.1);
    expect(PERGOLA_CORRIDOR_PROFILE.purlinWidth).toBeLessThanOrEqual(0.2);
    expect(PERGOLA_CORRIDOR_PROFILE.purlinHeight).toBeGreaterThanOrEqual(0.1);
    expect(PERGOLA_CORRIDOR_PROFILE.purlinHeight).toBeLessThanOrEqual(0.2);
  });

  it('构件语言同源复用断言（差分判据③结构侧锁——与廊架截面谱同源带内定档）', () => {
    // 柱截面：95²–150² 带内（Spec §2 #8 沿承交叉——与廊架 150² 同档跨成员同源复用）
    expect(PERGOLA_CORRIDOR_PROFILE.columnWidth).toBeGreaterThanOrEqual(0.095);
    expect(PERGOLA_CORRIDOR_PROFILE.columnWidth).toBeLessThanOrEqual(0.15);
    // 主梁截面：#9 双源 Verified 两档 + 单源新增档三选一（45×95 / 45×145 / 70×195）
    const beamSection = `${PERGOLA_CORRIDOR_PROFILE.beamWidth}×${PERGOLA_CORRIDOR_PROFILE.beamHeight}`;
    expect(['0.045×0.095', '0.045×0.145', '0.07×0.195']).toContain(beamSection);
    // 格栅条截面：28×95–50×150 带内（Spec §2 #10 沿承交叉——廊架同档 50×100 立放）
    expect(PERGOLA_CORRIDOR_PROFILE.slatWidth).toBeGreaterThanOrEqual(0.028);
    expect(PERGOLA_CORRIDOR_PROFILE.slatWidth).toBeLessThanOrEqual(0.05);
    expect(PERGOLA_CORRIDOR_PROFILE.slatHeight).toBeGreaterThanOrEqual(0.095);
    expect(PERGOLA_CORRIDOR_PROFILE.slatHeight).toBeLessThanOrEqual(0.15);
    // 坐憩带尺度锚（Spec §2 #14 凳面高 40–45 Verified + 坐宽约 40 直陈；#15 进深 35–45 Inferred）
    expect(PERGOLA_CORRIDOR_PROFILE.benchSeatHeight).toBeGreaterThanOrEqual(0.4);
    expect(PERGOLA_CORRIDOR_PROFILE.benchSeatHeight).toBeLessThanOrEqual(0.45);
    expect(PERGOLA_CORRIDOR_PROFILE.benchWidth).toBeGreaterThanOrEqual(0.35);
    expect(PERGOLA_CORRIDOR_PROFILE.benchWidth).toBeLessThanOrEqual(0.45);
  });

  it('高度链一致性（双层链四段——连廊差异面）：几何 maxY = 净高 + 梁高 + 纵梁高 + 格栅高（float32 顶点精度 6 位小数）', () => {
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    const boundingBox = source.geometry.boundingBox!;
    const chainTop =
      PERGOLA_CORRIDOR_PROFILE.clearHeight +
      PERGOLA_CORRIDOR_PROFILE.beamHeight +
      PERGOLA_CORRIDOR_PROFILE.purlinHeight +
      PERGOLA_CORRIDOR_PROFILE.slatHeight;
    expect(boundingBox.max.y).toBeCloseTo(chainTop, 6);
  });

  it('就位语义：柱脚贴地 minY = 0（建筑件接地承重面，不悬浮；float32 顶点精度 6 位容差——柱半高 1.6 非二进精确表示，f32 舍入与 translate 双精度相加残差实测 −2.4e-8，亭 pavilion 同型先例容差）', () => {
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    expect(source.geometry.boundingBox!.min.y).toBeCloseTo(0, 6);
  });

  it('几何计数与分层恒等：1444 tri = meta.triangleCount；两段合并 2 groups（木面 804 / 金属 640）', () => {
    const source = buildTracked();
    expect(trianglesOf(source)).toBe(1444);
    expect(meta.triangleCount).toBe(1444);
    // 两段合并：同面部件预合并 → 材质面再组（分层表语义：0 木面 / 1 金属）
    const groups = source.geometry.groups;
    expect(groups).toHaveLength(2);
    expect(groups[0].materialIndex).toBe(0);
    expect(groups[1].materialIndex).toBe(1);
    expect(groups[0].count / 3).toBe(804); // 木面组：67 Box × 12 tri（柱 10 + 横梁 5 + 纵梁 3 + 格栅 41 + 凳段 8）
    expect(groups[1].count / 3).toBe(640); // 金属组：20 螺栓 CylinderGeometry(8 seg) × 32 tri
  });

  it('包围盒实测落 proceduralProfile 声明带（assetTaxonomy ε=0.01 同口径）', () => {
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    const box = source.geometry.boundingBox!;
    const height = box.max.y - box.min.y;
    const widthX = box.max.x - box.min.x;
    const depthZ = box.max.z - box.min.z;
    const width = Math.max(widthX, depthZ); // 宽 = 水平展幅 max(X, Z) 口径
    expect(Math.abs(height - meta.proceduralProfile!.heightRange!.max)).toBeLessThanOrEqual(0.01);
    expect(Math.abs(width - meta.proceduralProfile!.widthRange!.max)).toBeLessThanOrEqual(0.01);
    // 展幅方向账目：X = 柱端主导（柱列中线 ±8.0 + 半柱宽 = 16.15——多开间连续体量身份面）/
    // Z = 横梁与格栅含出挑（廊宽 + 出挑 = 2.70）
    expect(widthX).toBeCloseTo(16.15, 5); // 16 量级 float32 顶点半 ulp ≈ 9.5e-7——精度 5 位（廊架 6.5 可精确表示故用 6 位）
    expect(depthZ).toBeCloseTo(2.7, 6);
  });

  it('确定性（D19）：两次 build 逐位全等；seed 参数不消费（静态直构零 rng）', () => {
    const first = buildTracked();
    const second = buildTracked();
    expect(geometriesIdentical(first.geometry, second.geometry)).toBe(true);
    const seeded = buildTracked({ seed: 987654321 });
    expect(geometriesIdentical(first.geometry, seeded.geometry)).toBe(true);
  });

  it('色卡消费（木变栓不变——028.1 双卡沿承）：跨卡几何恒等 + 木面随卡变 + 金属跨卡恒定 + 未知卡防御 + swatch 同源', () => {
    const defaultSource = buildTracked();
    const defaultWood = materialsOf(defaultSource)[0];
    const defaultSteel = materialsOf(defaultSource)[1];

    // 跨卡几何逐位同构（presetSplitsGeometry 不声明——跨卡共享几何结构性成立）
    const carbonizedSource = buildTracked({ preset: 'carbonized' });
    expect(geometriesIdentical(defaultSource.geometry, carbonizedSource.geometry)).toBe(true);
    // 木面组（0）随卡变 / 金属组（1）跨卡恒定——D44 #1「冠变干不变」建筑件同则
    const carbonizedWood = materialsOf(carbonizedSource)[0];
    expect(carbonizedWood.color.getHexString()).not.toBe(defaultWood.color.getHexString());
    expect(carbonizedWood.color.getHexString()).toBe('5e3a28'); // 028.1 深红棕沿承（Spec §5）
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
    expect(defaultWood.color.getHexString()).toBe('8a5a3a'); // 028.1 上油红棕沿承（Spec §5 主域）
  });

  it('taxonomy/presets 契约（资产侧锁）：architecture/structure 第五消费者（既有值零新增）+ 双卡沿承 + shapeFamily 闸门 + scaleJitter 0', () => {
    // 建筑件域第五消费者（既有值零新增——值域落型锁；EXPECTED_TAXONOMY 登表归 Step 3 接线）
    expect(meta.taxonomy.category).toBe('architecture');
    expect(meta.taxonomy.family).toBe('structure');
    expect(ASSET_TAXONOMY_CATEGORIES).toContain('architecture');
    expect(ASSET_TAXONOMY_FAMILIES).toContain('structure');
    // presets 双卡沿承：default 首位 + 卡 id 唯一（028.1 双卡——无新卡 Verified 证据不建卡）
    expect(meta.presets.map((preset) => preset.id)).toEqual([DEFAULT_COLOR_PRESET_ID, 'carbonized']);
    expect(new Set(meta.presets.map((preset) => preset.id)).size).toBe(meta.presets.length);
    // shapeFamily {size:1} 声明闸门：presets 声明必须伴随（批 A 教训——缺声明色卡静默失效）
    expect(meta.shapeFamily).toEqual({ size: 1 });
    // scaleJitter 0 显式声明：长向连续净高/柱距/开间模数是身份承重面不做缩放抖动（廊架同型先例）
    expect(meta.variants!.scaleJitter).toBe(0);
  });
});
