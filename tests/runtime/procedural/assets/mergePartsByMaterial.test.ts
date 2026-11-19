/**
 * tests/runtime/procedural/assets/mergePartsByMaterial.test.ts —— 部件合并公共工具
 * 定向测试（C-2 根因修复：设施/道具类资产逐部件一组 → 材质实例去重 + 相邻同材质
 * 组段合并，单资产 draw call 从「部件数」降到「同材质连续段数」）。
 *
 * 覆盖（零 mock——真实 THREE 对象，与 facilityAssets.test.ts 同口径）：
 * - 组段压缩行为规格：压缩后组段的材质序列 = 部件材质表的游程编码（run-length），
 *   每组段 count = 对应游程的原始组 count 之和；
 * - 索引区间完整性：组段自 0 起严格首尾相接无缝隙、Σ count = index.count（合并
 *   只改 draw call 划分，不漏画/重画任何三角形——渲染等价性）；
 * - 材质实例去重：返回 material 数组按首次出现序去重，与 groups.materialIndex
 *   对齐（facilityAssets「material 形态与 groups 对齐」契约的 helper 侧依据）；
 * - 非相邻同材质保持分段（渲染顺序不变——顶点数据零重排的保守语义）；
 * - 部件/材质槽位错位 throw；
 * - 真实资产消费冒烟：改造资产 build() 的组段数落预期值（parkbench 2 /
 *   road_barrier 3 / cctv 5——含装饰球分割分段语义）。
 * 边界：构建产物由 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mergePartsByMaterial } from '../../../../src/runtime/procedural/assets/mergePartsByMaterial';
import { build as buildParkbench } from '../../../../src/runtime/procedural/assets/parkbench.asset';
import { build as buildTrashbin } from '../../../../src/runtime/procedural/assets/trashbin.asset';
import { build as buildPlanter } from '../../../../src/runtime/procedural/assets/asset_planter.asset';
import { build as buildLeisureTable } from '../../../../src/runtime/procedural/assets/asset_leisure_table.asset';
import { build as buildParasol } from '../../../../src/runtime/procedural/assets/asset_parasol.asset';
import { build as buildBikeRack } from '../../../../src/runtime/procedural/assets/asset_bike_rack.asset';
import { build as buildHydrant } from '../../../../src/runtime/procedural/assets/hydrant.asset';
import { build as buildCctvCamera } from '../../../../src/runtime/procedural/assets/asset_cctv_camera.asset';
import { build as buildEvCharger } from '../../../../src/runtime/procedural/assets/asset_ev_charger.asset';
import { build as buildRoadBarrier } from '../../../../src/runtime/procedural/assets/asset_road_barrier.asset';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';

const disposables: { geometries: THREE.BufferGeometry[]; materials: THREE.Material[] } = {
  geometries: [],
  materials: [],
};

afterEach(() => {
  for (const geometry of disposables.geometries.splice(0)) geometry.dispose();
  for (const material of new Set(disposables.materials.splice(0))) material.dispose(); // 同实例只释放一次
});

/** 生成 n 个互异位置的 Box 部件（属性集一致，merge 兼容） */
function makeParts(n: number): THREE.BufferGeometry[] {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < n; i++) {
    const box = new THREE.BoxGeometry(1, 1, 1);
    box.translate(i, 0, 0);
    disposables.geometries.push(box);
    parts.push(box);
  }
  return parts;
}

function makeMaterial(tag: string): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({ color: 0x808080 });
  (material as unknown as { tag: string }).tag = tag;
  disposables.materials.push(material);
  return material;
}

/** 压缩组段 → 材质实例序列（经返回 material 数组映射——materialIndex 由 addGroup
 *  恒传非负索引，类型上为可选属性故断言非空） */
function segmentMaterials(merged: ReturnType<typeof mergePartsByMaterial>): THREE.Material[] {
  return merged.geometry.groups.map((g) => merged.material[g.materialIndex!]);
}

/** 部件材质表的游程编码（行为规格的期望值） */
function runLengthEncode<T>(items: readonly T[]): { value: T; run: number }[] {
  const runs: { value: T; run: number }[] = [];
  for (const item of items) {
    const last = runs[runs.length - 1];
    if (last && last.value === item) last.run++;
    else runs.push({ value: item, run: 1 });
  }
  return runs;
}

describe('mergePartsByMaterial：组段压缩（C-2 draw call 根因修复）', () => {
  it('相邻同材质组段合并——材质序列 = 部件材质表游程编码，count = 游程原始组 count 之和', () => {
    const parts = makeParts(6);
    const a = makeMaterial('a');
    const b = makeMaterial('b');
    const slots = [a, a, b, a, b, b];
    const merged = mergePartsByMaterial('test-asset', parts, slots);
    disposables.geometries.push(merged.geometry);

    const runs = runLengthEncode(slots);
    expect(segmentMaterials(merged)).toEqual(runs.map((r) => r.value));

    // 每组段 count = 游程长度 × 单部件索引数（基准 = 逐部件分组的原始组 count，同构部件）
    const raw = mergeGeometries(makeParts(slots.length), true);
    expect(raw).not.toBeNull();
    disposables.geometries.push(raw!);
    const perPart = raw!.groups[0].count;
    expect(merged.geometry.groups.map((g) => g.count)).toEqual(runs.map((r) => r.run * perPart));
  });

  it('全同材质 → 单组段单材质（N 部件 1 draw call）', () => {
    const parts = makeParts(8);
    const a = makeMaterial('a');
    const merged = mergePartsByMaterial('test-asset', parts, [a, a, a, a, a, a, a, a]);
    disposables.geometries.push(merged.geometry);
    expect(merged.geometry.groups.length).toBe(1);
    expect(merged.material.length).toBe(1);
    expect(merged.material[0]).toBe(a);
  });

  it('非相邻同材质保持分段（顶点数据零重排——渲染顺序保守语义）', () => {
    const parts = makeParts(3);
    const a = makeMaterial('a');
    const b = makeMaterial('b');
    const merged = mergePartsByMaterial('test-asset', parts, [a, b, a]);
    disposables.geometries.push(merged.geometry);
    expect(segmentMaterials(merged)).toEqual([a, b, a]); // 两段 a 不合并
    expect(merged.material.length).toBe(2); // 但材质数组仍去重
    expect(merged.material).toEqual([a, b]);
  });

  it('索引区间完整性——组段自 0 起严格首尾相接、Σ count = index.count（渲染等价）', () => {
    const parts = [
      new THREE.CylinderGeometry(0.5, 0.5, 1, 8),
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.SphereGeometry(0.5, 8, 6),
    ];
    for (const part of parts) disposables.geometries.push(part);
    const a = makeMaterial('a');
    const b = makeMaterial('b');
    const merged = mergePartsByMaterial('test-asset', parts, [a, a, b, a]);
    disposables.geometries.push(merged.geometry);

    const groups = merged.geometry.groups;
    const indexCount = merged.geometry.getIndex()!.count;
    let cursor = 0;
    for (const group of groups) {
      expect(group.start).toBe(cursor); // 无缝隙无重叠
      expect(group.count).toBeGreaterThan(0);
      expect(group.materialIndex).toBeGreaterThanOrEqual(0);
      expect(group.materialIndex).toBeLessThan(merged.material.length);
      cursor += group.count;
    }
    expect(cursor).toBe(indexCount); // 覆盖完整（不漏画/重画）

    // 与逐部件分组基准的覆盖等价：Σ 原始组 count 同为 index.count
    const raw = mergeGeometries(parts.map((p) => p.clone()), true);
    expect(raw).not.toBeNull();
    disposables.geometries.push(raw!);
    expect(raw!.groups.reduce((sum, g) => sum + g.count, 0)).toBe(indexCount);
  });

  it('部件/材质槽位错位 throw', () => {
    const parts = makeParts(3);
    const a = makeMaterial('a');
    expect(() => mergePartsByMaterial('test-asset', parts, [a, a])).toThrow(/部件\/材质槽位错位/);
  });

  it('部件中间体在合并内 dispose（合并不是引用收纳）', () => {
    const parts = makeParts(2);
    const a = makeMaterial('a');
    const disposed: string[] = [];
    for (const part of parts) part.addEventListener('dispose', () => disposed.push('x'));
    const merged = mergePartsByMaterial('test-asset', parts, [a, a]);
    disposables.geometries.push(merged.geometry);
    expect(disposed.length).toBe(2);
  });
});

describe('mergePartsByMaterial：改造资产消费冒烟（组段数 = 预期 draw call）', () => {
  // C-2 修复效果量化锁：组段数（= draw call，含 shadow pass 同口径）从改造前的部件数
  // 17/16/14/18/14/15/8/22/16/82 压缩到下表值；expectedMaterials = 材质实例去重数。
  // 监控摄像头/交流充电桩的杆件（castIron/poleMetal）被独立层部件分割保持分段——
  // 顶点数据零重排的保守语义（合并需重排渲染顺序，1 DC 不抵风险）。
  const cases: { label: string; build: () => InstanceSource; expectedGroups: number; expectedMaterials: number }[] = [
    { label: '公园长椅', build: buildParkbench, expectedGroups: 2, expectedMaterials: 2 },
    { label: '垃圾桶', build: buildTrashbin, expectedGroups: 5, expectedMaterials: 5 },
    { label: '花箱', build: buildPlanter, expectedGroups: 3, expectedMaterials: 3 },
    { label: '休闲桌', build: buildLeisureTable, expectedGroups: 2, expectedMaterials: 2 },
    { label: '遮阳伞', build: buildParasol, expectedGroups: 4, expectedMaterials: 4 },
    { label: '自行车架', build: buildBikeRack, expectedGroups: 2, expectedMaterials: 2 },
    { label: '消防栓', build: buildHydrant, expectedGroups: 2, expectedMaterials: 2 },
    { label: '监控摄像头', build: buildCctvCamera, expectedGroups: 5, expectedMaterials: 4 }, // 杆件被装饰球分割
    { label: '交流充电桩', build: buildEvCharger, expectedGroups: 8, expectedMaterials: 7 }, // 踢脚与枪座 castIron 分割
    { label: '道路隔离栏', build: buildRoadBarrier, expectedGroups: 3, expectedMaterials: 3 },
  ];

  it.each(cases)('$label：组段数/材质数落预期（draw call 从部件数压缩）', ({ build, expectedGroups, expectedMaterials }) => {
    const source = build();
    disposables.geometries.push(source.geometry);
    const materials = Array.isArray(source.material) ? source.material : [source.material];
    for (const material of materials) disposables.materials.push(material);

    expect(source.geometry.groups.length).toBe(expectedGroups);
    expect(materials.length).toBe(expectedMaterials);
    // 契约：材质数组长度 = groups materialIndex 去重数（facilityAssets 断言的 helper 侧同款）
    expect(new Set(source.geometry.groups.map((g) => g.materialIndex)).size).toBe(materials.length);
  });
});
