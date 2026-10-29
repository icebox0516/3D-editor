/**
 * tests/runtime/procedural/assets/asset_sedan.test.ts —— 轿车资产测试（T026.1，车辆域首例）。
 *
 * 覆盖（D40 五者准入 = 新任务新契约：车辆域首例 = 车身契约草案首消费者 + size:1
 * 色卡链首证〔「一资产多卡同几何」〕+ taxonomy automobile family 首例）：
 * - bbox 尺寸域落带【比例身份承重锁】：实测长/宽/高落 Spec @1.0 §2.1 B 级承重带
 *   （长 4.88–5.01 / 宽 1.83–1.87 / 高 1.44–1.49）——错比例即「玩具车」读感；
 *   minY = 0 贴地（轮胎接地语义——接地面严格贴地，18 边内接外补偿）；
 * - 面数线：≤6000 三角面（主代理定档）+ meta.triangleCount 同源；
 * - 契约字段存在性：SEDAN_PROFILE 全叶子字段有限正数 + 三段比和为 1 + 关键锚
 *   在 Spec 带内（轴距/车长 0.56–0.58、轮径含胎 0.63–0.68）；
 * - 分层对齐：material 数组形态与 groups 逐一对齐（8 组分层表）；
 * - 车变轮不变（D44 #1 车辆移植）：build 消费 params.preset——缺省路径逐位一致、
 *   跨卡 geometry 逐位同构、唯一差异 = 车漆组底材（color + 素色/金属漆两相
 *   metalness/roughness）、其余七组跨卡逐位相同；
 * - 卡色锚：六卡 hex 落 Spec §4.2/§4.3 实测簇区间（测试侧独立硬编码锚值，
 *   与资产模块 PAINT_PRESETS 同源对账）；
 * - 未知卡 id 防御归默认卡（读侧归一在 resolveDeclaredPreset；build 防御面
 *   只认本资产六卡）；
 * - swatch 与卡值同源：meta.presets swatch hex 与对应卡构建出的车漆底色相等；
 * - size:1 闸门声明：presets 声明伴随 shapeFamily 单槽（池键卡段 + build
 *   preset 透传前提——锥/伞先例，facilityAssets 通用不变量锁同口径；本资产
 *   不进 facilityAssets 表，闸门锁在本文件）。
 * 边界：本文件只锁本资产消费面；sourceKey 分桶/缓存共享/resolvePoolKey 收口
 *      归 Step 3 主代理（ginkgoPresetPipeline 通用能力已覆盖，不复制）；
 *      两次调用 new 实例（无模块级共享）沿 facilityAssets 同口径在本地锁。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { build, meta, SEDAN_PROFILE } from '../../../../src/runtime/procedural/assets/asset_sedan.asset';
import { DEFAULT_COLOR_PRESET_ID } from '../../../../src/domain/assets';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';

/** 六卡车漆锚（Spec §4.3 区间内取值；与资产 PAINT_PRESETS 对账——漂移即红） */
const PAINT_ANCHORS: Record<string, string> = {
  [DEFAULT_COLOR_PRESET_ID]: 'f6f7f9',
  black: '101318',
  gray: '83898f',
  silver: 'b8c0c4',
  red: '93151f',
  blue: '27437c',
};

const built: InstanceSource[] = [];

/** 跟踪式构建：产物登记进 built，afterEach 统一 dispose 兜底 */
function buildTracked(preset?: string): InstanceSource {
  const source = build(preset === undefined ? undefined : { preset });
  built.push(source);
  return source;
}

/** 材质统一为数组形态 */
function materialsOf(source: InstanceSource): THREE.MeshStandardMaterial[] {
  return (Array.isArray(source.material) ? source.material : [source.material]) as THREE.MeshStandardMaterial[];
}

afterEach(() => {
  for (const source of built.splice(0)) {
    source.geometry.dispose();
    for (const material of new Set(materialsOf(source))) material.dispose();
  }
});

describe('轿车尺寸域与身份承重（Spec @1.0 B 级带）', () => {
  it('bbox 落 B 级承重带：长 4.88–5.01 / 宽 1.83–1.87 / 高 1.44–1.49（ε 0.01 容前端件/后视镜微出）', () => {
    const { geometry } = buildTracked();
    geometry.computeBoundingBox();
    const bb = geometry.boundingBox!;
    const length = bb.max.x - bb.min.x;
    const width = bb.max.z - bb.min.z;
    const height = bb.max.y - bb.min.y;
    expect(length, `实测长 ${length.toFixed(4)}`).toBeGreaterThanOrEqual(4.88 - 0.01);
    expect(length).toBeLessThanOrEqual(5.01 + 0.01);
    expect(width, `实测宽 ${width.toFixed(4)}`).toBeGreaterThanOrEqual(1.83 - 0.01);
    expect(width).toBeLessThanOrEqual(1.87 + 0.01);
    expect(height, `实测高 ${height.toFixed(4)}`).toBeGreaterThanOrEqual(1.44 - 0.01);
    expect(height).toBeLessThanOrEqual(1.49 + 0.01);
  });

  it('轮胎接地语义：minY = 0（接地面严格贴地——18 边内接外补偿，不悬浮不切入）', () => {
    const { geometry } = buildTracked();
    geometry.computeBoundingBox();
    expect(geometry.boundingBox!.min.y).toBeCloseTo(0, 4);
    expect(geometry.boundingBox!.max.y).toBeGreaterThan(0);
  });

  it('面数线 ≤6000 + meta.triangleCount 同源', () => {
    const { geometry } = buildTracked();
    const triangles = geometry.getIndex()!.count / 3;
    expect(triangles, `实测 ${triangles} 三角面`).toBeLessThanOrEqual(6000);
    expect(meta.triangleCount).toBe(triangles);
  });
});

describe('车身契约草案消费（VehicleShapeProfile 草案第一实例）', () => {
  /** 收集对象全部叶子数值 */
  function leafNumbers(value: unknown, path = ''): [string, number][] {
    if (typeof value === 'number') return [[path, value]];
    if (typeof value === 'object' && value !== null) {
      return Object.entries(value).flatMap(([k, v]) => leafNumbers(v, path ? `${path}.${k}` : k));
    }
    throw new Error(`契约叶子非数值: ${path}`);
  }

  it('契约字段存在性：全 27 叶子字段有限正数（四组扁平合并，零缺位零多余）', () => {
    const leaves = leafNumbers(SEDAN_PROFILE);
    expect(leaves.length).toBe(27); // 轮组 6 + 底盘 7 + 车壳 10 + 灯组 4
    for (const [path, value] of leaves) {
      expect(Number.isFinite(value) && value > 0, `${path} 应为有限正数`).toBe(true);
    }
  });

  it('关键身份锚在 Spec 承重带内：轴距/车长 0.56–0.58、轮径含胎 0.63–0.68、三段比和为 1', () => {
    expect(SEDAN_PROFILE.wheelbase / SEDAN_PROFILE.length).toBeGreaterThanOrEqual(0.56);
    expect(SEDAN_PROFILE.wheelbase / SEDAN_PROFILE.length).toBeLessThanOrEqual(0.58);
    expect(SEDAN_PROFILE.wheelDiameter).toBeGreaterThanOrEqual(0.63);
    expect(SEDAN_PROFILE.wheelDiameter).toBeLessThanOrEqual(0.68);
    expect(SEDAN_PROFILE.hoodRatio + SEDAN_PROFILE.cabinRatio + SEDAN_PROFILE.trunkRatio).toBeCloseTo(1, 6);
  });
});

describe('build 语义与分层对齐', () => {
  it('两次调用 geometry 与 material 均为新实例（无模块级共享）', () => {
    const a = buildTracked();
    const b = buildTracked();
    expect(b.geometry).not.toBe(a.geometry);
    const matsA = new Set(materialsOf(a));
    for (const material of materialsOf(b)) expect(matsA.has(material)).toBe(false);
  });

  it('material 数组形态与 groups 逐一对齐（8 组分层：车漆/玻璃/头灯/尾灯/塑件/镀铬/轮胎/轮毂）', () => {
    const source = buildTracked();
    const groups = source.geometry.groups;
    expect(Array.isArray(source.material)).toBe(true);
    expect(groups.length).toBeGreaterThan(0);
    const uniqueIndices = new Set(groups.map((g) => g.materialIndex));
    expect(materialsOf(source).length).toBe(uniqueIndices.size);
    expect(materialsOf(source).length).toBe(8);
  });
});

describe('车漆色卡消费（T026.1 车辆域首例——车变轮不变）', () => {
  it('缺省路径逐位一致：build() 与显式 default 卡的车漆同为白 #f6f7f9', () => {
    expect(materialsOf(buildTracked())[0].color.getHexString()).toBe(PAINT_ANCHORS[DEFAULT_COLOR_PRESET_ID]);
    expect(materialsOf(buildTracked(DEFAULT_COLOR_PRESET_ID))[0].color.getHexString()).toBe(PAINT_ANCHORS[DEFAULT_COLOR_PRESET_ID]);
  });

  it('六卡车漆色锚逐卡对账（Spec §4.2/§4.3 实测簇区间内取值）', () => {
    for (const [card, hex] of Object.entries(PAINT_ANCHORS)) {
      expect(materialsOf(buildTracked(card))[0].color.getHexString(), `卡 ${card}`).toBe(hex);
    }
  });

  it('车变轮不变·几何面：跨卡 geometry 逐位同构（position 逐元素相等 / 同面数 / 同分组结构）', () => {
    const def = buildTracked();
    const blu = buildTracked('blue');
    expect(blu.geometry.getIndex()!.count).toBe(def.geometry.getIndex()!.count);
    expect(blu.geometry.groups.length).toBe(def.geometry.groups.length);
    const pa = def.geometry.getAttribute('position');
    const pb = blu.geometry.getAttribute('position');
    expect(pb.count).toBe(pa.count);
    let mismatches = 0;
    for (let i = 0; i < pa.count * 3; i++) {
      if (pa.array[i] !== pb.array[i]) mismatches++;
    }
    expect(mismatches, 'preset 不得改几何（position 跨卡逐元素相等）').toBe(0);
  });

  it('车变轮不变·材质面：唯一差异 = 0 组车漆；玻璃/灯组/塑件/镀铬/轮胎/轮毂跨卡逐位相同', () => {
    const def = buildTracked();
    const red = buildTracked('red');
    const a = materialsOf(def);
    const b = materialsOf(red);
    expect(a[0]!.color.getHexString()).not.toBe(b[0]!.color.getHexString()); // 车漆随卡变
    for (let i = 1; i < a.length; i++) {
      expect(b[i]!.color.getHexString(), `第 ${i} 组跨卡应恒定`).toBe(a[i]!.color.getHexString());
      expect(b[i]!.roughness).toBe(a[i]!.roughness);
      expect(b[i]!.metalness).toBe(a[i]!.metalness);
    }
  });

  it('未知卡 id 防御归默认卡（读侧归一在 resolveDeclaredPreset；build 防御面只认本资产六卡）', () => {
    expect(materialsOf(buildTracked('nonexistent-card'))[0].color.getHexString()).toBe(PAINT_ANCHORS[DEFAULT_COLOR_PRESET_ID]);
  });

  it('meta 声明与消费同源：presets id 序 [default, black, gray, silver, red, blue]，swatch hex 与车漆卡色值相等', () => {
    expect(meta.presets.map((p) => p.id)).toEqual(Object.keys(PAINT_ANCHORS));
    for (const preset of meta.presets) {
      const source = buildTracked(preset.id);
      expect(preset.swatch, `卡 ${preset.id}`).toBe(`#${materialsOf(source)[0].color.getHexString()}`);
    }
  });

  it('presets 声明伴随 shapeFamily 单槽声明（seed/preset 参数化构建路径闸门）', () => {
    // resolvePoolKey / ProceduralSourceCache 均以 shapeFamily 为 seed/preset 声明面：
    // 无此声明 → 池键无卡段（同桶）+ build 无参收不到 params.preset，色卡静默失效
    //（锥/伞先例；本资产不进 facilityAssets 表，通用不变量锁在本地防复发）。
    expect(meta.shapeFamily).toBeDefined();
    expect(meta.shapeFamily!.size).toBe(1); // 单槽（变体 = 色卡而非形态槽）——跨卡同几何语义的声明面
  });

  it('变体纪律：scaleJitter 显式 0（比例是身份承重面——同车型不缩放抖动）+ 朝向全向', () => {
    expect(meta.variants?.scaleJitter).toBe(0);
    expect(meta.variants?.rotationJitter).toBe(180);
  });
});
