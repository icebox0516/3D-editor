/**
 * tests/runtime/procedural/assets/asset_garden_pavilion.test.ts —— 亭·四角攒尖资产
 * 测试（T028.4 建筑件域第四成员：园林建筑标志形制 + 屋顶语言首证 + 构件契约
 * 第四消费者〔组交集 + 字段级部分消费〕——构件间关系约束域 + 屋顶曲线身份 +
 * taxonomy/presets 契约 + 几何计数 + 确定性 + 色卡消费的资产侧验证）。
 *
 * 覆盖（D40 五者准入 = 新资产新结构/参数语义面；组织沿 asset_pergola/
 * asset_power_cabinet.test.ts 先例、内容按本资产语义——architecture Workflow
 * §Step 1 构件关系断言义务；GAP-H 承接窗维持资产侧自有断言重轨〔任务书待裁决
 * 位 1 三选一归主代理开工前裁定——architectureFamilyHarness 未交付，D46/D49
 * #2 第四例轻轨前提不成立〕）：
 * - 构件关系域断言（人体工程学尺度锚承重面，Spec @1.0 §2 ★锚——错比例即
 *   失真）：面阔主带 + 比例三锚（柱高 = 面阔×8/10 / 柱径 = 柱高×1/10——传统
 *   形制核心）/ 净高双下限（≥2.2 + 设计带 2.4–3.0）/ 点式正方柱网（bays=1 +
 *   frameDepth=columnSpacing——vs 廊线式差分）/ 出檐带（柱中线口径 20–33% 柱高）/
 *   翼角冲翘带（翘高 ≈ 出挑 20–35% + 角梁投影 = 出檐 1.5–2×）/ 渐变段 1/4–1/3 /
 *   宝顶占比双带（高 8–12% 柱高 / 宽 6–10% 面阔）/ 坐凳座高带 / 额枋截面带 +
 *   **开敞谱位负断言**（不消费围护四组 + 设备三组 + 檩/格栅/螺栓三组——九组
 *   不消费对账：实体屋面 vs 通透格栅 = 域界定差分判据①的结构承证）；
 * - **屋顶语言身份必答**（任务书 Acceptance——连续曲线面裁定的几何实证）：
 *   檐口段弦坡角 ∈ 25–30° 带内 + 五段弦坡角严格递增（檐缓顶陡凹曲——屋面
 *   曲线为第一身份面）+ 翼角起翘（角端檐口 = 正身檐口 + cornerLift）+ 四面
 *   对称账目（432 = 4×108——四垂脊 = 四面交线汇于共点顶行）；
 * - 高度链一致性（檐口链私有段 + 举高 + 宝顶 = 总高 4.60）+ 就位语义（柱脚
 *   贴地 minY=0——无台基形制）；
 * - 几何计数与分层恒等：1436 tri = meta.triangleCount + 三层 groups 逐层计数
 *   （432/896/108——Step 2 材质接线依赖面）+ 包围盒实测落 proceduralProfile
 *   声明带；
 * - 确定性（D19 语义）：静态直构无 rng——两次 build 逐位全等 + seed 参数不消费；
 * - 色卡消费（D44——瓦变木不变，单卡首例）：瓦面组随卡消费路径 + 未知卡防御
 *   回退默认卡（几何逐位同构）+ swatch 与底色同源 + 木构/宝顶跨卡恒定；
 * - taxonomy/presets 契约（资产侧锁）：architecture/structure 第四消费者
 *   （既有值）+ presets 单卡（D44 #7 Verified 才建卡——琉璃色值 Inferred 不建）
 *   + shapeFamily {size:1} 声明闸门 + scaleJitter 0 显式（形制定型谱身份承重）。
 * 边界：族级共享断言零复制（EXPECTED_TAXONOMY/EXPECTED_PRESETS 锁表、注册
 *      计数接线归 Step 3 主代理机械面——本文件已含值域最小配对断言）；
 *      sourceKey 分桶/缓存共享归 T024 体系测试。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { build, meta, PAVILION_PROFILE as P } from '../../../../src/runtime/procedural/assets/asset_garden_pavilion.asset';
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
  expect(Array.isArray(source.material), '材质分层（数组形态，0 瓦面 / 1 木构 / 2 宝顶）').toBe(true);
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

/** 瓦面组（groups[0]）顶点按索引收集（探测用——屋顶语言身份断言的取数面） */
interface RoofPoint {
  x: number;
  y: number;
  z: number;
}

function roofPoints(source: InstanceSource): RoofPoint[] {
  const geometry = source.geometry;
  const group = geometry.groups[0];
  const index = geometry.getIndex()!;
  const position = geometry.getAttribute('position') as THREE.BufferAttribute;
  const points: RoofPoint[] = [];
  for (let k = group.start; k < group.start + group.count; k++) {
    const v = index.getX(k);
    points.push({ x: position.getX(v), y: position.getY(v), z: position.getZ(v) });
  }
  return points;
}

describe('asset_garden_pavilion（亭·四角攒尖——建筑件域第四成员/契约第四消费者）', () => {
  it('构件关系域断言（尺度锚承重面）：面阔带/比例三锚/净高双下限/点式柱网/出檐带/翼角冲翘/渐变段/宝顶占比 + 开敞谱位负断言', () => {
    const face = P.bays * P.columnSpacing; // 面阔
    // 面阔：四角亭主带 2.5–4m（Spec §2 #6——3m 见方为产品最常见档）
    expect(face).toBeGreaterThanOrEqual(2.5);
    expect(face).toBeLessThanOrEqual(4.0);
    // 比例三锚（传统形制核心，错比例即失真）：柱高 = 面阔 ×8/10（#3）/ 柱径 =
    // 柱高 ×1/10（#4——首例比例锚定档消费）/ 柱径 ∈ 产品带 0.15–0.3（#28）
    expect(P.clearHeight / face).toBeCloseTo(0.8, 6);
    expect(P.columnWidth / P.clearHeight).toBeCloseTo(0.1, 6);
    expect(P.columnWidth).toBeGreaterThanOrEqual(0.15);
    expect(P.columnWidth).toBeLessThanOrEqual(0.3);
    // 亭下净高：构筑物口径 ≥2.2（#2）+ 设计带 2.4–3.0（摘要 #2——通行净高语义
    // 回归廊架位：四例谱位链第四数据点，对账记档见契约头注）
    expect(P.clearHeight).toBeGreaterThanOrEqual(2.2);
    expect(P.clearHeight).toBeGreaterThanOrEqual(2.4);
    expect(P.clearHeight).toBeLessThanOrEqual(3.0);
    // 点式正方柱网：单跨 + 进深 = 面阔（vs 廊线式延展差分判据②）
    expect(P.bays).toBe(1);
    expect(P.frameDepth).toBe(P.columnSpacing);
    // 出檐带：柱中线口径 = eaveOverhang + 半柱径 ≈ 柱高 20–33%（#18 双照片）
    const overhangFromAxis = P.eaveOverhang + P.columnWidth / 2;
    const overhangRatio = overhangFromAxis / P.clearHeight;
    expect(overhangRatio).toBeGreaterThanOrEqual(0.2);
    expect(overhangRatio).toBeLessThanOrEqual(0.33);
    // 翼角「冲三翘四」：翘高 ≈ 出挑 20–35%（[P4]）+ 角梁投影 = 出檐 1.5–2×（[P4]）
    const cornerAxis = face / 2 + P.columnWidth / 2 + P.eaveOverhang + P.cornerSpread / Math.SQRT2;
    const hipProjection = Math.SQRT2 * (cornerAxis - face / 2);
    expect(P.cornerLift / hipProjection).toBeGreaterThanOrEqual(0.2);
    expect(P.cornerLift / hipProjection).toBeLessThanOrEqual(0.35);
    expect(hipProjection / overhangFromAxis).toBeGreaterThanOrEqual(1.5);
    expect(hipProjection / overhangFromAxis).toBeLessThanOrEqual(2.0);
    // 翼角渐变段：摔网放射区 ≈ 整边檐口长 1/4–1/3（#15）
    expect(P.eaveTransitionRatio).toBeGreaterThanOrEqual(0.25);
    expect(P.eaveTransitionRatio).toBeLessThanOrEqual(1 / 3);
    // 宝顶占比：高 ≈ 柱高 8–12% / 宽 ≈ 面阔 6–10%（#17）
    expect(P.finialHeight / P.clearHeight).toBeGreaterThanOrEqual(0.08);
    expect(P.finialHeight / P.clearHeight).toBeLessThanOrEqual(0.12);
    expect(P.finialWidth / face).toBeGreaterThanOrEqual(0.06);
    expect(P.finialWidth / face).toBeLessThanOrEqual(0.1);
    // 坐憩联动件：座面高 40–50（#19 双照片 + GB 座椅语义）/ 坐宽同域锚
    expect(P.benchSeatHeight).toBeGreaterThanOrEqual(0.4);
    expect(P.benchSeatHeight).toBeLessThanOrEqual(0.5);
    expect(P.benchWidth).toBeGreaterThanOrEqual(0.4);
    expect(P.benchWidth).toBeLessThanOrEqual(0.5);
    expect(P.hasBench).toBe(true);
    // 额枋截面高 ≈ 柱径 0.8–1.3×（Spec §4 层级 2 [P1]）；环箍连续无出挑端
    expect(P.beamHeight / P.columnWidth).toBeGreaterThanOrEqual(0.8);
    expect(P.beamHeight / P.columnWidth).toBeLessThanOrEqual(1.3);
    expect(P.beamCantilever).toBe(0);
    // 开敞谱位负断言（九组不消费——对账记档见契约头注第四消费者节）：围护四组
    // 不消费（开敞柱列四面临空——围护谱位四分化：岗亭全组 ↔ 配电柜字段级 ↔
    // 廊架/亭零组）+ 设备三组不消费（非设备壳体）+ 檩/格栅/螺栓不消费（檩环箍
    // 单道 vs 均布次梁阵列语义正交；实体攒尖屋面 vs 通透格栅顶 = 域界差分判据①
    // 的结构承证；榫卯语境无螺栓节点）
    expect('baseHeight' in P).toBe(false); // Enclosure
    expect('sillHeight' in P).toBe(false); // Enclosure 字段级延伸
    expect('mullionWidth' in P).toBe(false); // Glazing
    expect('hasDoor' in P).toBe(false); // Door
    expect('bodyWidth' in P).toBe(false); // Body
    expect('louverBandBottom' in P).toBe(false); // LouverBand
    expect('hasSignage' in P).toBe(false); // Signage
    expect('hasPurlinLayer' in P).toBe(false); // Purlin
    expect('slatWidth' in P).toBe(false); // Louver
    expect('hasBolts' in P).toBe(false); // Fastener
  });

  it('屋顶语言身份必答（连续曲线面裁定）：檐口弦坡角 25–30° 带内 + 五段坡角严格递增（檐缓顶陡凹曲）+ 翼角起翘 + 四面共点收顶', () => {
    const source = buildTracked();
    const points = roofPoints(source);

    // 正身中线列（+Z 面参数中线，x≈0）：取去重 (y,z) 对、按 z 降序 → 五段弦坡角
    //（z 过滤下界取 −1e-3：含坡向上段与顶点行 z=0；其余面片中线 x ≠ 0 天然排除，
    //  顶点四面共点经 y:z 键去重合并）
    const column = new Map<string, { y: number; z: number }>();
    for (const point of points) {
      if (Math.abs(point.x) < 1e-3 && point.z > -1e-3) {
        column.set(`${point.y.toFixed(4)}:${point.z.toFixed(4)}`, { y: point.y, z: point.z });
      }
    }
    const samples = [...column.values()].sort((a, b) => b.z - a.z);
    expect(samples.length).toBe(6); // 坡向 5 段 = 6 采样行（网格拓扑）
    const angles: number[] = [];
    for (let k = 0; k < samples.length - 1; k++) {
      // 弦坡角 = 升坡量 / 水平内移量（z 降序：向顶点内移 z 减、y 增）
      const slope = (samples[k + 1].y - samples[k].y) / (samples[k].z - samples[k + 1].z);
      angles.push((Math.atan(slope) * 180) / Math.PI);
    }
    // 檐口段弦坡角 ∈ 25–30°（Spec §2 #10 瓦顶坡度主档带——凹曲面下取檐口段读向）
    expect(angles[0]).toBeGreaterThanOrEqual(25);
    expect(angles[0]).toBeLessThanOrEqual(30);
    // 檐缓顶陡：五段弦坡角严格递增（下凹曲面身份——「不是直坡」双槽双问一致，
    // 曲线缺失即身份失真；实测带 28.8° → 40.9° ≈ 清式檐五举 → 脊八五举工程近似）
    for (let k = 0; k < angles.length - 1; k++) {
      expect(angles[k + 1], `坡角带 ${k}→${k + 1} 应递增（檐缓顶陡）`).toBeGreaterThan(angles[k]);
    }

    // 翼角起翘：角端檐口（水平半径 > 3.2 的瓦面顶点最高者）= 正身檐口最低点 +
    // cornerLift（翘高——檐口连续凹弧渐变，角端为檐口最高点 [P4]）
    const eaveBaseY = Math.min(...points.map((point) => point.y)); // 正身檐口标高 2.75
    const cornerY = Math.max(
      ...points.filter((point) => Math.hypot(point.x, point.z) > 3.2).map((point) => point.y),
    );
    expect(cornerY - eaveBaseY).toBeCloseTo(P.cornerLift, 4);
    expect(cornerY).toBeGreaterThan(eaveBaseY);

    // 攒尖收顶：瓦面最高点 = 正身檐口 + 举高（顶点）；四面顶行共点收顶（四垂脊
    // 交于一点 #23 的拓扑账目——≥4 个独立索引顶点同位于顶点）
    const roofTopY = Math.max(...points.map((point) => point.y));
    expect(roofTopY).toBeCloseTo(eaveBaseY + P.roofRiseHeight, 4);
    const apexCount = points.filter(
      (point) => Math.hypot(point.x, point.z) < 1e-3 && Math.abs(point.y - roofTopY) < 1e-3,
    ).length;
    expect(apexCount).toBeGreaterThanOrEqual(4);
  });

  it('高度链一致性：maxY = 檐口链 + 举高 + 宝顶（float32 顶点精度）；四坡对称账目 432 = 4×108', () => {
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    const boundingBox = source.geometry.boundingBox!;
    // 檐口链私有段：柱顶 2.40 + 下枋 0.20 + 上枋 0.24 + 檩径 0.18 − 檐口落差 0.18
    // = 正身檐口 2.75（模块头高度链逐位对应）；+ 举高 1.57 + 宝顶 0.28 = 4.60
    const eaveBaseY = 2.75;
    const chainTop = eaveBaseY + P.roofRiseHeight + P.finialHeight;
    expect(boundingBox.max.y).toBeCloseTo(chainTop, 5);
    // 四坡四面同构：瓦面组 432 tri = 4 × 108（每面 12 檐段 × 5 坡带——垂脊 =
    // 四面交线非独立构件的结构账目承证）
    const roofGroup = source.geometry.groups[0];
    expect(roofGroup.count / 3).toBe(432);
    expect((roofGroup.count / 3) % 4).toBe(0);
  });

  it('就位语义：柱脚贴地 minY = 0（无台基形制——建筑件接地承重面，不悬浮）', () => {
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    // 精度 6 位（float32：柱高 2.4 半值 1.2 非二进精确，实测残差 ~4.8e-8 < 5e-7）
    expect(source.geometry.boundingBox!.min.y).toBeCloseTo(0, 6);
  });

  it('几何计数与分层恒等：1436 tri = meta.triangleCount；三层 groups 逐层计数（432/896/108）', () => {
    const source = buildTracked();
    expect(trianglesOf(source)).toBe(1436);
    expect(meta.triangleCount).toBe(1436);
    // 三段合并：同面部件预合并 → 材质面再组 = 3 groups（分层表语义：0 瓦面 /
    // 1 木构〔柱 48 + 下枋 48 + 上枋 48 + 檐檩 128 + 角梁 48 + 坐凳 96 + 椽头 480〕/
    // 2 宝顶〔座 12 + 锥 32 + 珠 64〕）
    const groups = source.geometry.groups;
    expect(groups).toHaveLength(3);
    const expectedLayerCounts = [432, 896, 108];
    for (let i = 0; i < groups.length; i++) {
      expect(groups[i].materialIndex).toBe(i);
      expect(groups[i].count / 3).toBe(expectedLayerCounts[i]);
    }
    expect(materialsOf(source)).toHaveLength(3);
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
    // 展幅方向账目：正方配对称——X = Z 逐位相等 = 4.832（角梁端头断面出头主导：
    // 屋面角端 4.78 + 出头 ≈0.026/侧；角梁高度轴竖直正交基 → 四角同步的对称承证）
    expect(widthX).toBeCloseTo(4.832, 3);
    expect(depthZ).toBeCloseTo(4.832, 3);
    expect(widthX).toBeCloseTo(depthZ, 6);
  });

  it('确定性（D19）：两次 build 逐位全等；seed 参数不消费（静态直构零 rng）', () => {
    const first = buildTracked();
    const second = buildTracked();
    expect(geometriesIdentical(first.geometry, second.geometry)).toBe(true);
    const seeded = buildTracked({ seed: 987654321 });
    expect(geometriesIdentical(first.geometry, seeded.geometry)).toBe(true);
  });

  it('色卡消费（瓦变木不变——单卡首例）：瓦面随卡消费路径 + 未知卡防御回退 + swatch 同源 + 木构/宝顶恒定', () => {
    const defaultSource = buildTracked();
    const defaultTile = materialsOf(defaultSource)[0];
    const defaultRest = materialsOf(defaultSource)
      .slice(1)
      .map((material) => material.color.getHexString());

    // 缺省路径 = 默认卡（默认卡零变化红线，D44 #8）：青灰 #667079（Spec #25
    // 灰青无釉哑光域 Verified——RGB 工程定档；单卡 = D44 #7 琉璃色值 Inferred 不建）
    expect(defaultTile.color.getHexString()).toBe('667079');
    // swatch 与底色同源（消费面验证：meta.presets 卡 ↔ build 底色逐一对应）
    for (const preset of meta.presets) {
      const cardSource = buildTracked({ preset: preset.id });
      expect(materialsOf(cardSource)[0].color.getHexString()).toBe(preset.swatch.replace('#', ''));
    }
    // 未知卡防御回退默认卡（读侧 resolveDeclaredPreset 之外的第二层防御）+
    // 几何逐位同构（presetSplitsGeometry 不声明——跨卡共享几何结构性成立）
    const unknownSource = buildTracked({ preset: 'nonexistent-card' });
    expect(geometriesIdentical(defaultSource.geometry, unknownSource.geometry)).toBe(true);
    expect(materialsOf(unknownSource)[0].color.getHexString()).toBe(defaultTile.color.getHexString());
    // 木构/宝顶跨卡恒定——D44 #1「冠变干不变」建筑件第四例（瓦变木不变）
    expect(
      materialsOf(unknownSource)
        .slice(1)
        .map((material) => material.color.getHexString()),
    ).toEqual(defaultRest);
  });

  it('taxonomy/presets 契约（资产侧锁）：architecture/structure 第四消费者（既有值）+ 单卡 + shapeFamily 闸门 + scaleJitter 0', () => {
    // 建筑件域第四消费者（任务书待裁决位 7 倾向既有值——亭语义新值无消费者
    // 证据；EXPECTED_TAXONOMY 登表归 Step 3 接线）
    expect(meta.taxonomy.category).toBe('architecture');
    expect(meta.taxonomy.family).toBe('structure');
    expect(ASSET_TAXONOMY_CATEGORIES).toContain('architecture');
    expect(ASSET_TAXONOMY_FAMILIES).toContain('structure');
    // presets 单卡：default 首位 + 卡 id 唯一（瓦色 Verified 单相——琉璃/树脂/
    // 绿灰色值 Inferred/快筛不建卡，D44 #7）
    expect(meta.presets.map((preset) => preset.id)).toEqual([DEFAULT_COLOR_PRESET_ID]);
    expect(new Set(meta.presets.map((preset) => preset.id)).size).toBe(meta.presets.length);
    // shapeFamily {size:1} 声明闸门：presets 声明必须伴随（批 A 教训——缺声明色卡静默失效）
    expect(meta.shapeFamily).toEqual({ size: 1 });
    // scaleJitter 0 显式声明：攒尖对称/比例三锚/净高是形制定型谱身份承重面
    // 不做缩放抖动（域内 sedan/pergola/booth/cabinet 同型先例）
    expect(meta.variants!.scaleJitter).toBe(0);
  });
});
