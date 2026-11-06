/**
 * tests/runtime/procedural/assets/asset_guard_booth.test.ts —— 岗亭资产测试
 * （T028.2 建筑件域第二成员：structure family 第二消费者——构件间关系约束域
 * + 有人值守人机工程锚首证 + taxonomy/presets 契约 + 几何计数 + 确定性 +
 * 色卡消费的资产侧验证）。
 *
 * 覆盖（D40 五者准入 = 新资产新结构/参数语义面；组织沿 asset_pergola.test.ts
 * 先例、内容按本资产语义——architecture Workflow §Step 1 构件关系断言义务；
 * 族级共享断言零复制：architectureFamilyHarness 未就位〔Phase H 归主代理〕
 * ——本文件只锁本资产新增语义面，028.1 族级断言不在此重建）：
 * - 构件关系域断言（人体工程学尺度锚承重面，Spec @1.0 §2 ★锚——阵列密度
 *   与值守语义是建筑件身份承重面）：内空净高 ∈ [2.2, 2.4] 且 ≥2.1 站姿下限 /
 *   总高 ∈ [2.8, 3.3]（运输带）/ 门宽 ∈ [0.8, 0.9] × 门高 2.0 / 窗台 ∈
 *   [0.9, 1.0]（门卫档）/ 窗带高 ∈ [1.0, 1.1] / 窗顶与门顶齐平跨组一致性
 *   （墙裙 + 窗带 = 门高）/ 檐口出挑 ∈ [0.15, 0.30] / 角柱截面 ∈ 方管主档
 *   带 / 平面双人档近方比 / 顶部设备空间段 ∈ [0.15, 0.20]；
 * - 有人值守视域对位（§6 首证承重面）：站姿眼高带（GB 10000 P50 女 1.454–
 *   男 1.568）整带落窗洞带 [窗台, 窗台+窗带] 内——窗带-视域对位断言；
 *   玻璃面占立面比 ∈ [0.35, 0.6]（P1 判读 40–60% 带宽护栏）；
 * - 高度链一致性（几何 maxY = 底架 + 内空净高 + 设备空间段 + 檐顶组合——
 *   clearHeight 真消费点）+ 就位语义 minY = 0（底架贴地不悬浮）+ 包围盒
 *   实测落 proceduralProfile 声明带（assetTaxonomy ε=0.01 同口径）；
 * - 几何计数与分层恒等：372 tri = meta.triangleCount + 五段合并 5 groups
 *   （裙板 60 / 楣顶 72 / 框架 156 / 玻璃 72 / 底架 12——Step 2 材质键接线
 *   依赖面）；
 * - 确定性（D19 语义）：静态直构无 rng——两次 build 逐位全等 + seed 参数
 *   不消费（任意 seed = 无参路径逐位一致）；
 * - 色卡消费（D44 建筑件第二例——「板变框玻不变」）：跨卡几何逐位同构
 *   （presetSplitsGeometry 不声明——跨卡共享几何）+ 裙板/上楣两组随卡变
 *   （警务卡上白下蓝双段）+ 框架/玻璃/底架跨卡恒定 + 未知卡防御回退默认卡
 *   + swatch 与裙板底色同源（消费面验证）；
 * - taxonomy/presets 契约（资产侧锁）：architecture/structure 第二消费者
 *   （值域既有零新增）+ presets 双卡（含 default）+ shapeFamily {size:1}
 *   声明闸门（presets 伴随义务，批 A 教训）+ scaleJitter 0 显式（人机工程
 *   锚身份承重）。
 * 边界：EXPECTED_TAXONOMY/EXPECTED_PRESETS 锁表、phase1 计数与幂等清单接线
 *      归 Step 3 主代理机械面（本文件已含 ASSET_TAXONOMY 值域最小配对断言）；
 *      sourceKey 分桶/缓存共享归 T024 体系测试。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { build, meta, GUARD_BOOTH_PROFILE } from '../../../../src/runtime/procedural/assets/asset_guard_booth.asset';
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
  expect(Array.isArray(source.material), '材质分层（数组形态，0 裙板 / 1 楣顶 / 2 框架 / 3 玻璃 / 4 底架）').toBe(true);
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

describe('asset_guard_booth（岗亭——建筑件域第二成员 · 契约草案第二消费者）', () => {
  it('构件关系域断言（人体工程学尺度锚承重面）：净高/总高/门窗带/出挑/设备空间六域 + 齐平跨组一致性 + 角柱主档', () => {
    const p = GUARD_BOOTH_PROFILE;
    // 内空净高：2.2–2.4 厂家带（§2 #5）+ ≥2.1 站姿作业下限（§2 #6）
    expect(p.clearHeight).toBeGreaterThanOrEqual(2.1);
    expect(p.clearHeight).toBeGreaterThanOrEqual(2.2);
    expect(p.clearHeight).toBeLessThanOrEqual(2.4);
    // 总高：2.8–3.3 运输带（§2 #7）——高度链 = 底架 + 净高 + 设备空间段 + 檐顶组合
    const totalHeight = p.baseHeight + p.clearHeight + p.roofSpaceHeight + p.capHeight;
    expect(totalHeight).toBeGreaterThanOrEqual(2.8);
    expect(totalHeight).toBeLessThanOrEqual(3.3);
    // 门：宽 0.8–0.9 × 高 2.0（§2 #9）
    expect(p.doorWidth).toBeGreaterThanOrEqual(0.8);
    expect(p.doorWidth).toBeLessThanOrEqual(0.9);
    expect(p.doorHeight).toBeCloseTo(2.0, 9);
    // 窗带三锚：窗台 0.9–1.0（门卫档 §2 #11）× 窗高 1.0–1.1（§2 #10）
    expect(p.sillHeight).toBeGreaterThanOrEqual(0.9);
    expect(p.sillHeight).toBeLessThanOrEqual(1.0);
    expect(p.bandHeight).toBeGreaterThanOrEqual(1.0);
    expect(p.bandHeight).toBeLessThanOrEqual(1.1);
    // 窗顶与门顶齐平（§2 #10「窗户的顶部要跟门的顶部齐平，高度不要超过门的高度」——跨组一致性）
    expect(p.sillHeight + p.bandHeight).toBeCloseTo(p.doorHeight, 9);
    expect(p.sillHeight + p.bandHeight).toBeLessThanOrEqual(p.doorHeight + 1e-9);
    // 檐口四周出挑：0.15–0.30 照片聚簇带（§2 #21，Inferred 补位承重）
    expect(p.eaveOverhang).toBeGreaterThanOrEqual(0.15);
    expect(p.eaveOverhang).toBeLessThanOrEqual(0.3);
    // 角柱截面：方管主档 100×100×3 至不锈钢轻档 40×40×1.5 带内（§2 #15/#16）
    expect(p.columnWidth).toBeGreaterThanOrEqual(0.04);
    expect(p.columnWidth).toBeLessThanOrEqual(0.1);
    expect(p.columnDepth).toBeGreaterThanOrEqual(0.04);
    expect(p.columnDepth).toBeLessThanOrEqual(0.1);
    // 顶部设备空间段：15–20cm 预留（§2 #20）
    expect(p.roofSpaceHeight).toBeGreaterThanOrEqual(0.15);
    expect(p.roofSpaceHeight).toBeLessThanOrEqual(0.2);
    // 平面档：双人值守 1.5×2.0 档（§2 #2）——面积落小型 2–8㎡ 带（§2 #1）+ 近方比 1–2（§9 方↔长变体轴带内）
    const footprintArea = p.bays * p.columnSpacing * p.frameDepth;
    expect(footprintArea).toBeGreaterThanOrEqual(2);
    expect(footprintArea).toBeLessThanOrEqual(8);
    const aspect = (p.bays * p.columnSpacing) / p.frameDepth;
    expect(aspect).toBeGreaterThanOrEqual(1);
    expect(aspect).toBeLessThanOrEqual(2);
    // 单跨箱体（角柱间单开间——柱列延展位退化）
    expect(p.bays).toBe(1);
  });

  it('有人值守视域对位（§6 首证承重面）：站姿眼高带整带穿窗 + 玻璃面占立面比护栏带', () => {
    const p = GUARD_BOOTH_PROFILE;
    // 站姿眼高 P50 女 1.454 / 男 1.568（GB 10000-1988，§2 #23）——窗洞带 [窗台, 窗顶]
    // 整带覆盖站姿平视带（坐姿眼高 0.739–0.793 在窗台下方：坐姿平视穿窗下沿
    // 上方仰视读向 §6——语义记档不作断言）
    expect(p.sillHeight).toBeLessThanOrEqual(1.454);
    expect(p.sillHeight + p.bandHeight).toBeGreaterThanOrEqual(1.568);
    // 玻璃面占立面比：窗带高 / 内坪以上立面高（P1 判读 40–60% 带的宽护栏——
    // 含门玻璃的通长窗带口径，身份面「下实上玻」双段读向）
    const totalHeight = p.baseHeight + p.clearHeight + p.roofSpaceHeight + p.capHeight;
    const glazingRatio = p.bandHeight / (totalHeight - p.baseHeight);
    expect(glazingRatio).toBeGreaterThanOrEqual(0.35);
    expect(glazingRatio).toBeLessThanOrEqual(0.6);
  });

  it('高度链一致性：几何 maxY = 底架 + 净高 + 设备空间段 + 檐顶（clearHeight 真消费点；float32 顶点精度 6 位小数）', () => {
    const p = GUARD_BOOTH_PROFILE;
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    const chainTop = p.baseHeight + p.clearHeight + p.roofSpaceHeight + p.capHeight;
    expect(source.geometry.boundingBox!.max.y).toBeCloseTo(chainTop, 6);
    // 设备空间段链：maxY 反推 = 净高 + 设备段 + 檐顶（15–20cm 锚在几何端点可验）
    const roofSpaceFromBox = source.geometry.boundingBox!.max.y - (p.baseHeight + p.clearHeight + p.capHeight);
    expect(roofSpaceFromBox).toBeGreaterThanOrEqual(0.15);
    expect(roofSpaceFromBox).toBeLessThanOrEqual(0.2);
  });

  it('就位语义：底架贴地 minY = 0（建筑件接地承重面，不悬浮——Spec §2 #22 就位语义锚）', () => {
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    // 6 位小数 = 1µm 容差（实测残差 −1.8e-9 = float32 合并舍入非真实下沉；
    // 028.1 廊架 minY 恰为精确 0 用 9 位——本资产经平移链底架中点，量级记档）
    expect(source.geometry.boundingBox!.min.y).toBeCloseTo(0, 6);
  });

  it('几何计数与分层恒等：372 tri = meta.triangleCount；五段合并 5 groups（裙板 60 / 楣顶 72 / 框架 156 / 玻璃 72 / 底架 12）', () => {
    const source = buildTracked();
    expect(trianglesOf(source)).toBe(372);
    expect(meta.triangleCount).toBe(372);
    // 五段合并：同面部件预合并 → 材质面再组（分层表语义：0 裙板 / 1 楣顶 / 2 框架 / 3 玻璃 / 4 底架）
    const groups = source.geometry.groups;
    expect(groups).toHaveLength(5);
    const expectedCounts = [60, 72, 156, 72, 12]; // 31 Box × 12：裙板 5 + 楣顶 6 + 框架 13 + 玻璃 6 + 底架 1
    for (let i = 0; i < groups.length; i++) {
      expect(groups[i].materialIndex).toBe(i);
      expect(groups[i].count / 3).toBe(expectedCounts[i]);
    }
    // 材质数组与 groups 对齐（分层表一致性）
    expect(materialsOf(source)).toHaveLength(5);
  });

  it('包围盒实测落 proceduralProfile 声明带（assetTaxonomy ε=0.01 同口径）+ 展幅方向账目', () => {
    const p = GUARD_BOOTH_PROFILE;
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    const box = source.geometry.boundingBox!;
    const height = box.max.y - box.min.y;
    const widthX = box.max.x - box.min.x;
    const depthZ = box.max.z - box.min.z;
    const width = Math.max(widthX, depthZ); // 宽 = 水平展幅 max(X, Z) 口径
    expect(Math.abs(height - meta.proceduralProfile!.heightRange!.max)).toBeLessThanOrEqual(0.01);
    expect(Math.abs(width - meta.proceduralProfile!.widthRange!.max)).toBeLessThanOrEqual(0.01);
    // 展幅方向账目：X = 亭体长边 + 檐口出挑 ×2（檐顶含出挑主导）/ Z = 进深 + 出挑 ×2
    expect(widthX).toBeCloseTo(p.bays * p.columnSpacing + 2 * p.eaveOverhang, 6);
    expect(depthZ).toBeCloseTo(p.frameDepth + 2 * p.eaveOverhang, 6);
  });

  it('确定性（D19）：两次 build 逐位全等；seed 参数不消费（静态直构零 rng）', () => {
    const first = buildTracked();
    const second = buildTracked();
    expect(geometriesIdentical(first.geometry, second.geometry)).toBe(true);
    const seeded = buildTracked({ seed: 987654321 });
    expect(geometriesIdentical(first.geometry, seeded.geometry)).toBe(true);
  });

  it('色卡消费（板变框玻不变）：跨卡几何恒等 + 裙板/上楣随卡变（警务上白下蓝）+ 框玻底跨卡恒定 + 未知卡防御 + swatch 同源', () => {
    const defaultSource = buildTracked();
    const [defaultSkirt, defaultHeader, defaultFrame, defaultGlass, defaultBase] = materialsOf(defaultSource);

    // 跨卡几何逐位同构（presetSplitsGeometry 不声明——跨卡共享几何结构性成立）
    const policeSource = buildTracked({ preset: 'police' });
    expect(geometriesIdentical(defaultSource.geometry, policeSource.geometry)).toBe(true);
    // 围护两组随卡变：警务卡下段警察蓝 + 上段白（上白下蓝双段卡值，Spec §5）
    const [policeSkirt, policeHeader] = materialsOf(policeSource);
    expect(policeSkirt.color.getHexString()).not.toBe(defaultSkirt.color.getHexString());
    expect(policeSkirt.color.getHexString()).toBe('2b4a75'); // 警察蓝（[10 快照][16][P4 快筛] 三载体）
    expect(policeHeader.color.getHexString()).toBe('e8eaec'); // 警务白（上白下蓝 P4 快筛）
    expect(policeHeader.color.getHexString()).not.toBe(policeSkirt.color.getHexString());
    // 框架/玻璃/底架跨卡恒定——D44 #1「冠变干不变」建筑件第二例
    const [, , policeFrame, policeGlass, policeBase] = materialsOf(policeSource);
    expect(policeFrame.color.getHexString()).toBe(defaultFrame.color.getHexString());
    expect(policeGlass.color.getHexString()).toBe(defaultGlass.color.getHexString());
    expect(policeBase.color.getHexString()).toBe(defaultBase.color.getHexString());
    // 玻璃半透低配表达（有人值守内部可视性——待裁决位 3 Step 1 裁量）
    expect(defaultGlass.transparent).toBe(true);
    expect(defaultGlass.opacity).toBeGreaterThan(0);
    expect(defaultGlass.opacity).toBeLessThan(1);

    // swatch 与裙板底色同源（消费面验证：meta.presets 卡 ↔ build 裙板底色逐一对应）
    for (const preset of meta.presets) {
      const cardSource = buildTracked({ preset: preset.id });
      expect(materialsOf(cardSource)[0].color.getHexString()).toBe(preset.swatch.replace('#', ''));
    }

    // 未知卡防御回退默认卡（读侧 resolveDeclaredPreset 之外的第二层防御）
    const unknownSource = buildTracked({ preset: 'nonexistent-card' });
    expect(materialsOf(unknownSource)[0].color.getHexString()).toBe(defaultSkirt.color.getHexString());
    // 缺省路径 = 默认卡（默认卡零变化红线，D44 #8）
    expect(defaultSkirt.color.getHexString()).toBe('c9ced4'); // 不锈钢沙光板银白（Spec §5 门卫卡）
    expect(defaultHeader.color.getHexString()).toBe('c9ced4'); // 门卫卡双段同色
  });

  it('taxonomy/presets 契约（资产侧锁）：architecture/structure 第二消费者 + 双卡 + shapeFamily 闸门 + scaleJitter 0', () => {
    // 建筑件域第二成员双值（structure family 第二消费者——值域既有零新增，
    // taxonomy=廊架同值：全围护箱式构筑物 ∈ 构筑物聚簇，任务书待裁决位 5）；
    // EXPECTED_TAXONOMY 登表归 Step 3 接线（沿 028.1 先例）
    expect(meta.taxonomy.category).toBe('architecture');
    expect(meta.taxonomy.family).toBe('structure');
    expect(ASSET_TAXONOMY_CATEGORIES).toContain('architecture');
    expect(ASSET_TAXONOMY_FAMILIES).toContain('structure');
    // presets 双卡：default 首位 + 卡 id 唯一（Spec §5 Verified 双卡——Inferred
    // 候选〔深灰交警/棕白/白+檐带字〕不建卡，D44 #7）
    expect(meta.presets.map((preset) => preset.id)).toEqual([DEFAULT_COLOR_PRESET_ID, 'police']);
    expect(new Set(meta.presets.map((preset) => preset.id)).size).toBe(meta.presets.length);
    // shapeFamily {size:1} 声明闸门：presets 声明必须伴随（批 A 教训——缺声明色卡静默失效）
    expect(meta.shapeFamily).toEqual({ size: 1 });
    // scaleJitter 0 显式声明：净高/门高/窗台人机工程锚身份承重不做缩放抖动（028.1 同型先例）
    expect(meta.variants!.scaleJitter).toBe(0);
  });
});
