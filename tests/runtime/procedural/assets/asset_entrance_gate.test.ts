/**
 * tests/runtime/procedural/assets/asset_entrance_gate.test.ts —— 入口门架
 * 资产测试（T028.8 建筑件第八成员：入口锚点语义首证 + 契约第八消费者纯交集
 * 零新组——构件间关系约束域〔门洞净宽/净高人车通行强条/楣段比例〕+ 门洞
 * 通行负空间身份探针 + taxonomy/presets 契约 + 几何计数 + 确定性 + 色卡消费的
 * 资产侧验证）。
 *
 * 覆盖（D40 五者准入 = 新资产新结构/参数语义面；组织沿 asset_garden_wall.
 * test.ts 先例、内容按本资产语义——建筑件 Workflow §Step 1 构件关系断言义务）：
 * - 构件关系域断言（人体工程学/通行强条尺度锚承重面，Spec @1.0 §2 ★锚——
 *   门洞净宽/净高/柱截面/楣段比例是门架身份承重面）：净宽 ∈ [6,10] 车行工程
 *   主带（#9）且 ≥4.0 消防下限（#4）/ 净高 ≥4.0（#4 消防净空强条 + #5 施工
 *   钢门 4m 下限双锚同值闭合）/ 柱截面 ∈ [0.6,1.2] 独立柱档（#14 + [P3] 比读）/
 *   柱高:柱宽 ∈ [7,9]（#18）/ 楣底/总高 ∈ [75%,80%]（#17 门楣底面谱位带）/
 *   楣端出挑 ∈ [0.5,1] 倍柱宽（#17）/ 总高 ∈ [4,8] 加强档（消费摘要 5 三档
 *   谱位）/ 跨组闭合链（净宽 = columnSpacing − columnWidth + 总高 =
 *   clearHeight + beamHeight + capHeight + 楣端越柱外缘出挑可读）/ 标识位
 *   落楣段上半带（[P1]「位于门楣上部最高段附近」）+ 牌板不出楣端；
 * - 门洞语言身份探针（通行功能负空间定档承载——任务书 Goal ②「其间通过」
 *   的直接几何证）：+z 向射线穿越计数——门洞通行区（净宽开放带内五点，含
 *   净宽边缘 ±3.9 与车行带高程）零命中 = 穿越口两侧开放贯通（通行负空间为
 *   构造开放非贴图非挖洞；与景墙漏窗贯通洞探针同型互证——门洞负空间三分立：
 *   通行功能〔门架〕↔ 结构承重〔028.6 拱洞〕↔ 装饰观眺〔028.7 漏窗〕）；
 *   对照柱位（±4.35 柱中线）单命中 = 双柱真实存在 + 净空上界探针（y=3.95
 *   零命中 ↔ y=4.05 楣下无柱区单命中 = 门楣在净高顶闭合）+ 牌板区双层命中
 *   （牌板凸出楣面前后的直接几何证——028.7 外框双层命中同型）；
 * - 就位语义与几何计数：柱础底贴地 minY ≈ 0（float32 残差 6 位容差——
 *   028.5/028.7 同型）+ 包围盒落 proceduralProfile 声明带（X 9.76 收边全长 /
 *   Z 0.76 / 高 5.0 高度链顶）+ 面数 84 = meta.triangleCount ≤1500 单体线 +
 *   三组分层恒等（0 涂装 36 / 1 深色结构 36 / 2 牌位 12——Step 2 材质接线
 *   依赖面）；
 * - 确定性（D19 语义）：静态直构无 rng——两次 build 逐位全等 + seed 参数
 *   不消费（任意 seed = 无参路径逐位一致）；
 * - 色卡消费（D44 #1「冠变干不变」建筑件第八例——柱楣变础边不变）：跨卡
 *   几何逐位同构（presetSplitsGeometry 不声明——跨卡共享几何）+ 0 组涂装随
 *   卡变 / 1、2 组跨卡恒定（深色收边 + 牌位 = 结构/标识点缀色非基调面）+
 *   未知卡防御回退默认卡 + swatch 与底色同源；
 * - taxonomy/presets 契约（资产侧锁）：architecture/structure 第八消费者
 *   （既有值零新增）+ presets 双卡（Spec #21 色名谱 Verified / 色值 Inferred
 *   工程定档 D44 #7）+ shapeFamily {size:1} 声明闸门（presets 伴随义务，
 *   批 A 教训）+ scaleJitter 0 显式（门洞模数/净高强条/总高身份承重）。
 * 边界：族级共享断言零复制（EXPECTED_TAXONOMY/EXPECTED_PRESETS 锁表、注册
 *      计数接线归 Step 3 主代理机械面——本文件已含值域最小编译强制配对行）；
 *      sourceKey 分桶/缓存共享归 T024 体系测试。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { build, ENTRANCE_GATE_PROFILE, meta } from '../../../../src/runtime/procedural/assets/asset_entrance_gate.asset';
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
  expect(Array.isArray(source.material), '材质分层（数组形态，0 涂装 / 1 深色结构 / 2 牌位）').toBe(true);
  return source.material as THREE.MeshStandardMaterial[];
}

/** 三角面计数（索引 merge：index 非空 = index.count/3；非索引 = position.count/3） */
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

/** +z 向射线穿越计数（FrontSide 默认面剔除——实体面单命中、开放区零命中） */
function rayHitCount(geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number): number {
  const mesh = new THREE.Mesh(geometry, material);
  const raycaster = new THREE.Raycaster(new THREE.Vector3(x, y, 5), new THREE.Vector3(0, 0, -1));
  return raycaster.intersectObject(mesh).length;
}

describe('asset_entrance_gate（入口门架——建筑件第八成员）', () => {
  it('构件关系域断言（通行强条身份承重面）：净宽车行带/净高消防强条/柱截面档/柱高宽比/楣底谱位/出挑带/跨组闭合链/标识位上半带', () => {
    const p = ENTRANCE_GATE_PROFILE;
    // 跨组闭合：净宽 = 柱中线距 − 柱宽（门洞开口模数语义位移的闭合链）
    const clearWidth = p.columnSpacing - p.columnWidth;
    // 净宽：#9 车行工程主带 6–10m（[8] 厂区 7–8 + [P3] 比读 8–10 + [14] 10m）
    expect(clearWidth).toBeGreaterThanOrEqual(6.0);
    expect(clearWidth).toBeLessThanOrEqual(10.0);
    expect(clearWidth).toBeCloseTo(8.0, 6); // 主带中位定档
    // 净宽 ≥ 消防 4.0m 下限（#4——车行门洞下限强条）
    expect(clearWidth).toBeGreaterThanOrEqual(4.0);
    // 净高：#4 消防净空高度 ≥4.0m 强条 + #5 施工钢门 4m 下限（双锚同值闭合）
    expect(p.clearHeight).toBeGreaterThanOrEqual(4.0);
    expect(p.clearHeight).toBeCloseTo(4.0, 6);
    // 单跨门洞（bays=1 柱列延展退化档——岗亭/亭同型）
    expect(p.bays).toBe(1);
    // 柱截面：#14 柱宽谱 0.6–1.2 独立柱档（+ [P3] 白方柱 0.6–0.7 比读带）
    expect(p.columnWidth).toBeGreaterThanOrEqual(0.6);
    expect(p.columnWidth).toBeLessThanOrEqual(1.2);
    expect(p.columnDepth).toBeCloseTo(p.columnWidth, 6); // 方柱等宽主流档
    // 柱高:柱宽 ∈ [7,9]（#18 大档比例带——总高 5.0/柱宽 0.7 ≈ 7.1:1）
    const totalHeight = p.clearHeight + p.beamHeight + p.capHeight;
    const postSlenderness = totalHeight / p.columnWidth;
    expect(postSlenderness).toBeGreaterThanOrEqual(7);
    expect(postSlenderness).toBeLessThanOrEqual(9);
    // 楣底/总高 ∈ [75%,80%]（#17 门楣底面 ≈ 柱总高 75–80% 谱位带——4.0/5.0 = 80% 上沿，
    // 浮点商 0.8000…2 加 1e-9 容差）
    expect(p.clearHeight / totalHeight).toBeGreaterThanOrEqual(0.75);
    expect(p.clearHeight / totalHeight).toBeLessThanOrEqual(0.8 + 1e-9);
    // 总高 ∈ [4,8] 加强档（消费摘要 5 三档谱位——常规 2.8–4/加强 4–8/形象 8–20）
    expect(totalHeight).toBeGreaterThanOrEqual(4.0);
    expect(totalHeight).toBeLessThanOrEqual(8.0);
    // 楣端出挑 ∈ [0.5,1] 倍柱宽（#17——0.5/0.7 ≈ 0.71 倍）
    expect(p.beamCantilever).toBeGreaterThanOrEqual(0.5 * p.columnWidth);
    expect(p.beamCantilever).toBeLessThanOrEqual(1.0 * p.columnWidth);
    // 楣端越柱外缘出挑可读（楣全长端点 > 柱外缘——出挑净露 > 0）
    const lintelHalfSpan = p.columnSpacing / 2 + p.beamCantilever;
    const columnOuterEdge = p.columnSpacing / 2 + p.columnWidth / 2;
    expect(lintelHalfSpan - columnOuterEdge).toBeGreaterThan(0);
    // 楣段存在量（楣板段 ≥0.5——楣段/总高 20% 加强档标识面量，偏厚于大档 12–14% 记档不锁）
    expect(p.beamHeight).toBeGreaterThanOrEqual(0.5);
    expect(p.capHeight).toBeGreaterThan(0); // 收边段存在（[P1] 顶面深色收边线）
    expect(p.eaveOverhang).toBeGreaterThan(0); // 收边出台存在
    // 柱础接地构造层存在（baseHeight > 0——柱础基座段）
    expect(p.baseHeight).toBeGreaterThan(0);
    expect(p.baseHeight).toBeLessThan(p.clearHeight); // 基座段在净空区内不入侵楣位
    // 标识位：楣段上半带（[P1]「位于门楣上部最高段附近」——中心高于楣段中位）
    expect(p.hasSignage).toBe(true);
    expect(p.signageCenterHeight).toBeGreaterThan(p.clearHeight);
    expect(p.signageCenterHeight).toBeLessThan(totalHeight);
    expect(p.signageCenterHeight).toBeGreaterThan(p.clearHeight + (totalHeight - p.clearHeight) / 2);
    // 牌板不出楣端（signageWidth < 楣全长——中央位横排读向）
    expect(p.signageWidth).toBeLessThan(p.columnSpacing + 2 * p.beamCantilever);
    expect(p.signageWidth).toBeGreaterThan(0);
  });

  it('门洞语言身份探针（通行功能负空间——构造开放直接几何证）：门洞通行区射线零命中 + 柱位对照单命中 + 净空上界闭合 + 牌板双层命中', () => {
    const source = buildTracked();
    const mats = materialsOf(source);
    const p = ENTRANCE_GATE_PROFILE;
    const halfClear = p.columnSpacing / 2 - p.columnWidth / 2; // 净宽半宽（4.0）
    // 门洞通行区（|x| < 净宽半宽 ∧ y < 楣底）：+z 射线零命中 = 穿越口两侧开放
    // 贯通——「其间通过」几何证（车行带高程 y=1.0/2.0 + 人行视平 1.6 + 净宽
    // 边缘 ±3.9 内缩 0.1：通行负空间横向全带宽开放，与廊架「其下通过」窄柱
    // 列谱位分立）
    for (const [x, y] of [
      [0, 1.0],
      [0, 2.0],
      [0, 3.9],
      [3.0, 1.6],
      [-3.9, 2.5],
    ] as const) {
      expect(Math.abs(x), `探针点在净宽带内 x=${x}`).toBeLessThan(halfClear);
      expect(rayHitCount(source.geometry, mats[0], x, y), `门洞通行区 x=${x} y=${y}`).toBe(0);
    }
    // 柱位对照（±4.35 柱中线，车行带高程）：单命中（FrontSide 前面）= 双柱真实存在
    expect(rayHitCount(source.geometry, mats[0], p.columnSpacing / 2, 2.0)).toBe(1);
    expect(rayHitCount(source.geometry, mats[0], -p.columnSpacing / 2, 1.5)).toBe(1);
    // 净空上界（净高 4.0 顶）：y=3.95（楣底 5cm 下）零命中 ↔ y=4.05（楣底上方、
    // 牌板带外 x=±3.0 楣下无柱区）单命中 = 门楣恰在净高顶闭合（净空上界几何证）
    expect(rayHitCount(source.geometry, mats[0], 0, 3.95)).toBe(0);
    expect(rayHitCount(source.geometry, mats[0], 3.0, 4.05)).toBe(1);
    expect(rayHitCount(source.geometry, mats[0], -3.0, 4.05)).toBe(1);
    // 牌板区（x=0 y=4.7 牌位中心）：双层命中 = 牌板前面（z≈0.37 凸出）+ 楣板
    // 前面（z=0.35）——牌板凸出楣面的直接几何证（标识位构件形制承证；028.7
    // 外框双层命中同型）
    expect(rayHitCount(source.geometry, mats[0], 0, p.signageCenterHeight)).toBe(2);
    // 楣顶收边区（y=4.97 收边带）：单命中（深色结构组材质面在位）
    expect(rayHitCount(source.geometry, mats[0], 0, 4.97)).toBe(1);
  });

  it('就位语义与包围盒：柱础底贴地 minY ≈ 0（float32 残差 6 位容差）+ X 9.76/Z 0.76/高 5.0 落 proceduralProfile 声明带', () => {
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    const box = source.geometry.boundingBox!;
    // 柱础底面贴地（全底贴地就位——建筑件接地承重面；float32 残差 028.5/028.7 同型容差）
    expect(box.min.y).toBeCloseTo(0, 6);
    // 包围盒三轴：X = 收边全长（柱中线距 8.7 + 2×出挑 0.5 + 2×出台 0.03）/
    // Z = 柱础全深主导（柱 0.7 + 2×出台 0.05；收边 0.76/牌板 0.74 共界内）/
    // Y = 高度链顶 5.0
    expect(box.max.x - box.min.x).toBeCloseTo(9.76, 5);
    expect(box.max.z - box.min.z).toBeCloseTo(0.8, 5);
    expect(box.max.y).toBeCloseTo(5.0, 6);
    // proceduralProfile 声明带对照（assetTaxonomy ε=0.01 同口径；宽 = 水平展幅 max(X, Z)）
    const height = box.max.y - box.min.y;
    const width = Math.max(box.max.x - box.min.x, box.max.z - box.min.z);
    expect(Math.abs(height - meta.proceduralProfile!.heightRange!.max)).toBeLessThanOrEqual(0.01);
    expect(Math.abs(width - meta.proceduralProfile!.widthRange!.max)).toBeLessThanOrEqual(0.01);
  });

  it('高度链一致性（净高 + 楣板段 + 收边段 = 总高）：几何 maxY = 5.0 精确闭合', () => {
    const p = ENTRANCE_GATE_PROFILE;
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    const chainTop = p.clearHeight + p.beamHeight + p.capHeight;
    expect(chainTop).toBeCloseTo(5.0, 6); // 三段链恒等闭合
    expect(source.geometry.boundingBox!.max.y).toBeCloseTo(chainTop, 6); // 几何顶 = 链顶（收边顶）
    // 净宽闭合链（门洞开口模数语义位移的跨组恒等）
    expect(p.columnSpacing - p.columnWidth).toBeCloseTo(8.0, 6);
  });

  it('几何计数与分层恒等：84 tri = meta.triangleCount ≤ 1500 单体线；三组分层（涂装 36 / 深色结构 36 / 牌位 12）', () => {
    const source = buildTracked();
    expect(trianglesOf(source)).toBe(84);
    expect(meta.triangleCount).toBe(84);
    expect(trianglesOf(source)).toBeLessThanOrEqual(1500); // 任务书待裁决位 10 单体线
    // 三组分层：同面部件预合并 → 材质面再组（分层表语义：0 涂装 / 1 深色结构 / 2 牌位）
    const groups = source.geometry.groups;
    expect(groups).toHaveLength(3);
    expect(groups[0].materialIndex).toBe(0);
    expect(groups[1].materialIndex).toBe(1);
    expect(groups[2].materialIndex).toBe(2);
    expect(groups[0].count / 3).toBe(36); // 涂装组：柱身 2 Box + 门楣 1 Box
    expect(groups[1].count / 3).toBe(36); // 深色结构组：柱础 2 Box + 楣顶收边 1 Box
    expect(groups[2].count / 3).toBe(12); // 牌位组：牌板 1 Box
  });

  it('确定性（D19）：两次 build 逐位全等；seed 参数不消费（静态直构零 rng）', () => {
    const first = buildTracked();
    const second = buildTracked();
    expect(geometriesIdentical(first.geometry, second.geometry)).toBe(true);
    const seeded = buildTracked({ seed: 987654321 });
    expect(geometriesIdentical(first.geometry, seeded.geometry)).toBe(true);
  });

  it('色卡消费（柱楣变硷边不变——D44 #1 建筑件第八例）：跨卡几何恒等 + 0 组随卡变/1、2 组跨卡恒定 + 未知卡防御 + swatch 同源', () => {
    const defaultSource = buildTracked();
    const defaultCoating = materialsOf(defaultSource)[0];
    const defaultStructure = materialsOf(defaultSource)[1];
    const defaultSignage = materialsOf(defaultSource)[2];
    // 深色结构/牌位 ≠ 涂装基调（三层分立——结构收边色/标识牌面色 vs 基调面）
    expect(defaultStructure.color.getHexString()).not.toBe(defaultCoating.color.getHexString());
    expect(defaultSignage.color.getHexString()).not.toBe(defaultCoating.color.getHexString());

    // 跨卡几何逐位同构（presetSplitsGeometry 不声明——跨卡共享几何结构性成立）
    const greySource = buildTracked({ preset: 'dark-grey' });
    expect(geometriesIdentical(defaultSource.geometry, greySource.geometry)).toBe(true);
    // 0 组涂装随卡变 + 1、2 组跨卡恒定（柱楣变硷边不变——[P1] 深色收边结构色判读）
    const greyCoating = materialsOf(greySource)[0];
    const greyStructure = materialsOf(greySource)[1];
    const greySignage = materialsOf(greySource)[2];
    expect(greyCoating.color.getHexString()).not.toBe(defaultCoating.color.getHexString());
    expect(greyCoating.color.getHexString()).toBe('3f4347'); // 深灰涂装域（Spec #21 色名谱 + [P1] 深色收边现代档）
    expect(greyStructure.color.getHexString()).toBe(defaultStructure.color.getHexString()); // 深色结构恒定
    expect(greySignage.color.getHexString()).toBe(defaultSignage.color.getHexString()); // 牌位恒定

    // swatch 与底色同源（消费面验证：meta.presets 卡 ↔ build 0 组涂装底色逐一对应）
    for (const preset of meta.presets) {
      const cardSource = buildTracked({ preset: preset.id });
      expect(materialsOf(cardSource)[0].color.getHexString()).toBe(preset.swatch.replace('#', ''));
    }

    // 未知卡防御回退默认卡（读侧 resolveDeclaredPreset 之外的第二层防御）
    const unknownSource = buildTracked({ preset: 'nonexistent-card' });
    expect(materialsOf(unknownSource)[0].color.getHexString()).toBe(defaultCoating.color.getHexString());
    expect(materialsOf(unknownSource)[1].color.getHexString()).toBe(defaultStructure.color.getHexString());
    expect(materialsOf(unknownSource)[2].color.getHexString()).toBe(defaultSignage.color.getHexString());
    // 缺省路径 = 默认卡（默认卡零变化红线，D44 #8）
    expect(defaultCoating.color.getHexString()).toBe('c9cdd1'); // 银白（氟碳铝单板银白域，Spec #21）
  });

  it('taxonomy/presets 契约（资产侧锁）：architecture/structure 第八消费者（既有值零新增）+ 双卡 + shapeFamily 闸门 + scaleJitter 0', () => {
    // 建筑件域第八消费者（既有值零新增——值域落型锁；EXPECTED_TAXONOMY 登表归 Step 3 接线）
    expect(meta.taxonomy.category).toBe('architecture');
    expect(meta.taxonomy.family).toBe('structure');
    expect(ASSET_TAXONOMY_CATEGORIES).toContain('architecture');
    expect(ASSET_TAXONOMY_FAMILIES).toContain('structure');
    // presets 双卡（Spec #21 色名谱 Verified / 色值 Inferred 工程定档 D44 #7）：
    // default 首位 + 卡 id 唯一
    expect(meta.presets.map((preset) => preset.id)).toEqual([DEFAULT_COLOR_PRESET_ID, 'dark-grey']);
    expect(new Set(meta.presets.map((preset) => preset.id)).size).toBe(meta.presets.length);
    // shapeFamily {size:1} 声明闸门：presets 声明必须伴随（批 A 教训——缺声明色卡静默失效）
    expect(meta.shapeFamily).toEqual({ size: 1 });
    // scaleJitter 0 显式声明：门洞模数/净高强条/总高是身份承重面不做缩放抖动（廊架/连廊/桥/墙同型先例）
    expect(meta.variants!.scaleJitter).toBe(0);
  });
});
