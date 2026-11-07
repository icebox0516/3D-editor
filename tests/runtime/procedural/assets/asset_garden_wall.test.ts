/**
 * tests/runtime/procedural/assets/asset_garden_wall.test.ts —— 景墙
 * 资产测试（T028.7 建筑件第七成员：竖向界面语义首证 + 镂空语言首证 + 契约
 * 第七消费者——构件间关系约束域〔围合感/视线遮挡/虚实比/下框视平位〕+
 * 漏窗贯通洞身份探针 + taxonomy/presets 契约 + 几何计数 + 确定性 + 色卡消费的
 * 资产侧验证）。
 *
 * 覆盖（D40 五者准入 = 新资产新结构/参数语义面；组织沿 asset_garden_bridge.
 * test.ts 先例、内容按本资产语义——建筑件 Workflow §Step 1 构件关系断言义务）：
 * - 构件关系域断言（人体工程学尺度锚承重面，Spec @1.0 §2 ★锚——墙高/墙厚/
 *   洞径/下框视平位/虚实比是景墙身份承重面）：墙总高 ∈ [2.0, 2.5]（#1 主带 +
 *   #3 上限含压顶）/ 墙厚 ∈ 120/240/300 系列（#6——240 = 一砖标准砌法定档）/
 *   墙长 ∈ [2.5, 5.0]（#7 单片带）/ 压顶高 0.15（#9 实例直陈）/ 洞口边长 ∈
 *   [0.7, 1.2]（#10 洞径主带）/ 下框离地 ∈ [1.2, 1.5]（#11 ≈1.3 人眼视平位
 *   Inferred 带宽容）/ 虚实比 < 0.5 且 > 0.02（#13「实主空次，切忌虚实各半」
 *   ——有空漏非实墙 + 空漏为次的立面面积比）/ 棂条阵列身份（条中距 > 条宽的
 *   透景空隙 + 洞内条数 ≥3 成阵列）/ 跨组一致链（洞顶不入侵压顶 + 洞底在
 *   基座上方 + 高度链三段闭合 = wallHeight）；
 * - 漏窗语言身份探针（镂空语言首证承重面——任务书 Goal ②「几何挖洞非贴图」
 *   的直接几何证）：+z 向射线穿越计数——棂间贯通区（x=±0.08/±0.24，y=1.7
 *   人眼视平位）零命中 = 洞口真实贯通（贴图假洞墙面必命中）；对照实墙区
 *   （x=1.0）单命中（FrontSide 前面）+ 棂条位（x=0/±0.16/±0.32）单命中 =
 *   直棂阵列真实存在 + 洞上外框/压顶区命中（框构件在位）；
 * - 就位语义与几何计数：基座底贴地 minY ≈ 0（float32 残差 6 位容差——028.5
 *   连廊同型）+ 包围盒落 proceduralProfile 声明带（X 4.12 压顶出挑全长 /
 *   Z 0.36 外框与压顶共界全厚 / 高 2.40 高度链顶）+ 面数 164 =
 *   meta.triangleCount ≤1500 单体线 + 两段合并分层恒等（0 墙面组 140 /
 *   1 横带组 24——Step 2 材质接线依赖面）；
 * - 确定性（D19 语义）：静态直构无 rng——两次 build 逐位全等 + seed 参数
 *   不消费（任意 seed = 无参路径逐位一致）；
 * - 色卡消费（D44 #1「冠变干不变」建筑件第七例——墙变带不变：028.3 板变框
 *   不变/028.4 瓦变木不变/028.5 木变栓不变/028.6 全石退化态后回归恒定横带
 *   结构色态）：跨卡几何逐位同构（presetSplitsGeometry 不声明——跨卡共享
 *   几何）+ 0 组墙面随卡变 / 1 组横带跨卡恒定（P2 压顶深色横带/勒脚灰黑横带
 *   三段结构色判读）+ 未知卡防御回退默认卡 + swatch 与底色同源；
 * - taxonomy/presets 契约（资产侧锁）：architecture/structure 第七消费者
 *   （既有值零新增）+ presets 双卡（Spec #29/#30 域 Verified / 色值 Inferred
 *   工程定档 D44 #7）+ shapeFamily {size:1} 声明闸门（presets 伴随义务，
 *   批 A 教训）+ scaleJitter 0 显式（墙高/墙厚/漏窗模数/下框视平位身份承重）。
 * 边界：族级共享断言零复制（EXPECTED_TAXONOMY/EXPECTED_PRESETS 锁表、注册
 *      计数接线归 Step 3 主代理机械面——本文件已含值域最小编译强制配对行）；
 *      sourceKey 分桶/缓存共享归 T024 体系测试。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { build, GARDEN_WALL_PROFILE, meta } from '../../../../src/runtime/procedural/assets/asset_garden_wall.asset';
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
  expect(Array.isArray(source.material), '材质分层（数组形态，0 墙面 / 1 横带）').toBe(true);
  return source.material as THREE.MeshStandardMaterial[];
}

/** 三角面计数（非索引 merge：index 空时 = position.count/3） */
function trianglesOf(source: InstanceSource): number {
  const index = source.geometry.getIndex();
  return index ? index.count / 3 : source.geometry.getAttribute('position').count / 3;
}

/** 确定性比较：index 与全部 attributes 逐位相等（静态直构零 rng 验证） */
function geometriesIdentical(a: THREE.BufferGeometry, b: THREE.BufferGeometry): boolean {
  const countA = a.getIndex() ? a.getIndex()!.count : a.getAttribute('position').count;
  const countB = b.getIndex() ? b.getIndex()!.count : b.getAttribute('position').count;
  if (countA !== countB) return false;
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

/** +z 向射线穿越计数（FrontSide 默认面剔除——实体面单命中、贯通区零命中） */
function rayHitCount(geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number): number {
  const mesh = new THREE.Mesh(geometry, material);
  const raycaster = new THREE.Raycaster(new THREE.Vector3(x, y, 5), new THREE.Vector3(0, 0, -1));
  return raycaster.intersectObject(mesh).length;
}

describe('asset_garden_wall（景墙——建筑件第七成员）', () => {
  it('构件关系域断言（竖向界面身份承重面）：墙高主带/墙厚砌法谱/墙长/压顶/洞径/下框视平位/虚实比/棂条阵列/跨组一致链', () => {
    const p = GARDEN_WALL_PROFILE;
    // 墙总高：#1 主带 2.0–2.5m（CAD 实例 2100 带内）+ #3 上限 2.5（含压顶）
    expect(p.wallHeight).toBeGreaterThanOrEqual(2.0);
    expect(p.wallHeight).toBeLessThanOrEqual(2.5);
    // 墙厚：#6 谱系列 120/240/300——240 = 一砖标准「24 砌筑法」定档
    expect([0.12, 0.24, 0.3]).toContain(p.panelThickness);
    expect(p.panelThickness).toBeCloseTo(0.24, 6);
    // 墙长：#7 单片 2.5–5m 带（独立式单片障景档；连续式 = 多实例并置消费）
    expect(p.wallLength).toBeGreaterThanOrEqual(2.5);
    expect(p.wallLength).toBeLessThanOrEqual(5.0);
    // 压顶高：#9「含压顶 150mm」实例直陈
    expect(p.capHeight).toBeCloseTo(0.15, 6);
    // 压顶出挑存在（P2 出檐观感——三段上段收头）
    expect(p.eaveOverhang).toBeGreaterThan(0);
    // 漏窗洞口：#10 洞径主带 0.7–1.2m（P2 比读 0.8–1.2 见方）
    expect(p.windowSize).toBeGreaterThanOrEqual(0.7);
    expect(p.windowSize).toBeLessThanOrEqual(1.2);
    // 下框离地：#11「约在 1.3 米左右」人眼视平位（Inferred 带宽容 [1.2, 1.5]）
    expect(p.windowSillHeight).toBeGreaterThanOrEqual(1.2);
    expect(p.windowSillHeight).toBeLessThanOrEqual(1.5);
    // 外框凸出墙面存在（#12 外框/内框/窗芯构成位的外框截面维）
    expect(p.frameProtrusion).toBeGreaterThan(0);
    // 虚实比（#13「墙面以实墙为主、空漏为次，切忌虚实各半」）：立面面积比
    //（洞口占墙身段立面）——有空漏非实墙（>2%）且空漏为次（<50%）
    const voidRatio = (p.windowSize * p.windowSize) / (p.wallLength * (p.wallHeight - p.baseHeight - p.capHeight));
    expect(voidRatio).toBeGreaterThan(0.02);
    expect(voidRatio).toBeLessThan(0.5);
    // 棂条阵列身份：条中距 > 条宽（透景空隙）+ 洞内条数 ≥3（直棂阵列成列）
    expect(p.slatSpacing).toBeGreaterThan(p.slatWidth);
    expect(Math.round(p.windowSize / p.slatSpacing)).toBeGreaterThanOrEqual(3);
    // 跨组一致链：洞顶不入侵压顶段 + 洞底在基座上方 + 高度链三段闭合 = 墙总高
    expect(p.windowSillHeight + p.windowSize).toBeLessThanOrEqual(p.wallHeight - p.capHeight);
    expect(p.windowSillHeight).toBeGreaterThanOrEqual(p.baseHeight);
    expect(p.baseHeight).toBeGreaterThan(0);
    expect(p.wallHeight - p.capHeight).toBeGreaterThan(p.baseHeight);
  });

  it('漏窗语言身份探针（几何挖洞非贴图——贯通洞直接几何证）：棂间贯通区射线零命中 + 实墙对照单命中 + 棂条位单命中', () => {
    const source = buildTracked();
    const mats = materialsOf(source);
    // 棂间贯通区（x = ±0.08/±0.24 = 均布棂位间中点，y = 1.7 人眼视平位）：
    // +z 射线零命中 = 洞口真实贯通（贴图假洞的墙面必命中前面）
    for (const x of [-0.24, -0.08, 0.08, 0.24]) {
      expect(rayHitCount(source.geometry, mats[0], x, 1.7), `棂间贯通区 x=${x}`).toBe(0);
    }
    // 棂条位（x = 0/±0.16/±0.32 均布棂位）：单命中 = 直棂阵列真实存在
    for (const x of [-0.32, -0.16, 0, 0.16, 0.32]) {
      expect(rayHitCount(source.geometry, mats[0], x, 1.7), `棂条位 x=${x}`).toBe(1);
    }
    // 对照实墙区（x=1.0 洞外墙面 / x=0 y=1.0 洞下墙身）：单命中（FrontSide 前面）
    expect(rayHitCount(source.geometry, mats[0], 1.0, 1.7)).toBe(1);
    expect(rayHitCount(source.geometry, mats[0], 0, 1.0)).toBe(1);
    // 洞上外框/压顶区：y=2.14（上框带）双层命中 = 外框前面（z=0.18）+ 洞顶
    // 上方墙身前面（z=0.12）——外框凸出墙面（frameProtrusion）的直接几何证；
    // y=2.35（压顶带）命中 = 压顶在位（横带组材质）
    expect(rayHitCount(source.geometry, mats[0], 0, 2.14)).toBe(2);
    expect(rayHitCount(source.geometry, mats[1], 0, 2.35)).toBe(1);
  });

  it('就位语义与包围盒：基座底贴地 minY ≈ 0（float32 残差 6 位容差）+ X 4.12/Z 0.36/高 2.40 落 proceduralProfile 声明带', () => {
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    const box = source.geometry.boundingBox!;
    // 基座底面贴地（全底贴地就位——建筑件接地承重面；float32 残差 028.5 连廊同型容差）
    expect(box.min.y).toBeCloseTo(0, 6);
    // 包围盒三轴：X = 压顶出挑全长（墙长 4.0 + 2×出挑 0.06）/ Z = 压顶与外框共界全厚
    //（墙厚 0.24 + 2×0.06）/ Y = 高度链顶 2.40
    expect(box.max.x - box.min.x).toBeCloseTo(4.12, 5);
    expect(box.max.z - box.min.z).toBeCloseTo(0.36, 5);
    expect(box.max.y).toBeCloseTo(2.4, 6);
    // proceduralProfile 声明带对照（assetTaxonomy ε=0.01 同口径；宽 = 水平展幅 max(X, Z)）
    const height = box.max.y - box.min.y;
    const width = Math.max(box.max.x - box.min.x, box.max.z - box.min.z);
    expect(Math.abs(height - meta.proceduralProfile!.heightRange!.max)).toBeLessThanOrEqual(0.01);
    expect(Math.abs(width - meta.proceduralProfile!.widthRange!.max)).toBeLessThanOrEqual(0.01);
  });

  it('高度链一致性（三段链：基座 + 墙身净高 + 压顶 = 墙总高）：几何 maxY = 2.40 精确闭合', () => {
    const p = GARDEN_WALL_PROFILE;
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    const chainTop = p.baseHeight + (p.wallHeight - p.baseHeight - p.capHeight) + p.capHeight;
    expect(chainTop).toBeCloseTo(p.wallHeight, 6); // 三段链恒等闭合
    expect(source.geometry.boundingBox!.max.y).toBeCloseTo(chainTop, 6); // 几何顶 = 链顶（压顶顶）
    expect(chainTop).toBeCloseTo(2.4, 6);
  });

  it('几何计数与分层恒等：164 tri = meta.triangleCount ≤ 1500 单体线；两段合并 2 groups（墙面组 140 / 横带组 24）', () => {
    const source = buildTracked();
    expect(trianglesOf(source)).toBe(164);
    expect(meta.triangleCount).toBe(164);
    expect(trianglesOf(source)).toBeLessThanOrEqual(1500); // 任务书待裁决位 10 单体线
    // 两段合并：同面部件预合并 → 材质面再组（分层表语义：0 墙面 / 1 横带）
    const groups = source.geometry.groups;
    expect(groups).toHaveLength(2);
    expect(groups[0].materialIndex).toBe(0);
    expect(groups[1].materialIndex).toBe(1);
    expect(groups[0].count / 3).toBe(140); // 墙面组：墙身 Extrude 32 + 外框 4 Box ×12 + 直棂 5 Box ×12
    expect(groups[1].count / 3).toBe(24); // 横带组：基座 Box 12 + 压顶 Box 12
  });

  it('确定性（D19）：两次 build 逐位全等；seed 参数不消费（静态直构零 rng）', () => {
    const first = buildTracked();
    const second = buildTracked();
    expect(geometriesIdentical(first.geometry, second.geometry)).toBe(true);
    const seeded = buildTracked({ seed: 123456789 });
    expect(geometriesIdentical(first.geometry, seeded.geometry)).toBe(true);
  });

  it('色卡消费（墙变带不变——D44 #1 建筑件第七例）：跨卡几何恒等 + 0 组随卡变/1 组跨卡恒定 + 未知卡防御 + swatch 同源', () => {
    const defaultSource = buildTracked();
    const defaultFace = materialsOf(defaultSource)[0];
    const defaultBand = materialsOf(defaultSource)[1];
    // 横带 ≠ 墙面（两层分立——三段结构色 vs 基调面）
    expect(defaultBand.color.getHexString()).not.toBe(defaultFace.color.getHexString());

    // 跨卡几何逐位同构（presetSplitsGeometry 不声明——跨卡共享几何结构性成立）
    const greySource = buildTracked({ preset: 'sesame-grey' });
    expect(geometriesIdentical(defaultSource.geometry, greySource.geometry)).toBe(true);
    // 0 组墙面随卡变 + 1 组横带跨卡恒定（墙变带不变——P2 深色横带三段结构色判读）
    const greyFace = materialsOf(greySource)[0];
    const greyBand = materialsOf(greySource)[1];
    expect(greyFace.color.getHexString()).not.toBe(defaultFace.color.getHexString());
    expect(greyFace.color.getHexString()).toBe('8d908b'); // 芝麻灰贴面现代档（Spec #30 + [B28] 互证）
    expect(greyBand.color.getHexString()).toBe(defaultBand.color.getHexString()); // 横带恒定

    // swatch 与底色同源（消费面验证：meta.presets 卡 ↔ build 0 组墙面底色逐一对应）
    for (const preset of meta.presets) {
      const cardSource = buildTracked({ preset: preset.id });
      expect(materialsOf(cardSource)[0].color.getHexString()).toBe(preset.swatch.replace('#', ''));
    }

    // 未知卡防御回退默认卡（读侧 resolveDeclaredPreset 之外的第二层防御）
    const unknownSource = buildTracked({ preset: 'nonexistent-card' });
    expect(materialsOf(unknownSource)[0].color.getHexString()).toBe(defaultFace.color.getHexString());
    expect(materialsOf(unknownSource)[1].color.getHexString()).toBe(defaultBand.color.getHexString());
    // 缺省路径 = 默认卡（默认卡零变化红线，D44 #8）
    expect(defaultFace.color.getHexString()).toBe('e8e6de'); // 白粉墙（江南主调白/浅灰白粉刷域，Spec #29）
  });

  it('taxonomy/presets 契约（资产侧锁）：architecture/structure 第七消费者（既有值零新增）+ 双卡 + shapeFamily 闸门 + scaleJitter 0', () => {
    // 建筑件域第七消费者（既有值零新增——值域落型锁；EXPECTED_TAXONOMY 登表归 Step 3 接线）
    expect(meta.taxonomy.category).toBe('architecture');
    expect(meta.taxonomy.family).toBe('structure');
    expect(ASSET_TAXONOMY_CATEGORIES).toContain('architecture');
    expect(ASSET_TAXONOMY_FAMILIES).toContain('structure');
    // presets 双卡（Spec #29/#30 域 Verified / 色值 Inferred 工程定档 D44 #7）：
    // default 首位 + 卡 id 唯一
    expect(meta.presets.map((preset) => preset.id)).toEqual([DEFAULT_COLOR_PRESET_ID, 'sesame-grey']);
    expect(new Set(meta.presets.map((preset) => preset.id)).size).toBe(meta.presets.length);
    // shapeFamily {size:1} 声明闸门：presets 声明必须伴随（批 A 教训——缺声明色卡静默失效）
    expect(meta.shapeFamily).toEqual({ size: 1 });
    // scaleJitter 0 显式声明：墙高/墙厚/漏窗模数/下框视平位是身份承重面不做缩放抖动（廊架/连廊/桥同型先例）
    expect(meta.variants!.scaleJitter).toBe(0);
  });
});
