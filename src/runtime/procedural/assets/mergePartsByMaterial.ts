/**
 * runtime/procedural/assets/mergePartsByMaterial —— 程序化资产部件合并公共工具（C-2 根因修复）。
 *
 * 职责：设施/道具类资产「一部件一材质槽位」分层表的标准合并出口。three 的
 *      mergeGeometries(parts, true) 逐部件一组且不自动合并相邻同材质组段——组数
 *      即 draw call 数（含 shadow pass），单资产 DC 被逐部件分组放大（T002.4 起
 *      分层表模式沿用到 T025 批 B/C 未做组段压缩）。本工具在合并后压缩组段：
 *      材质实例去重 + 相邻同材质组段合并，把单资产 draw call 从「部件数」降到
 *      「同材质连续段数」（road_barrier 82→3、parkbench 17→2、cctv 22→5）。
 *      顶点/索引数据与组段顺序零改动（渲染顺序不变——透明穿插语义与逐部件分组
 *      完全一致，视觉零变化）；非相邻的同材质部件（如监控摄像头杆件被装饰球
 *      分割）保持分段——合并它们需重排顶点数据，1 draw call 收益不抵渲染顺序
 *      变更风险。
 * 契约：
 *      - parts[i] 的材质 = partMaterials[i]（分层表逐部件一项，两数组长度必须相等）；
 *      - 合并后 geometry.groups 的 materialIndex 与返回 material 数组下标对齐，
 *        且每个材质至少归属一个组（facilityAssets「material 形态与 groups 对齐」
 *        断言天然成立：material.length === groups materialIndex 去重数）；
 *      - 部件中间体在本函数内 dispose（合并即拷贝数据）；返回的 geometry 与
 *        material 实例所有权随调用方移交（缓存会 dispose，禁止模块级共享对象）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/** mergePartsByMaterial 产物：压缩组段后的几何 + 去重材质数组（与 materialIndex 对齐） */
export interface MergedPartsByMaterial {
  geometry: THREE.BufferGeometry;
  /** 按部件顺序首次出现序去重的材质数组（组段 materialIndex = 此数组下标） */
  material: THREE.Material[];
}

/**
 * 按材质合并部件：mergeGeometries 逐部件分组 → 材质实例去重 + 相邻同材质组段合并。
 * three mergeGeometries 的 group 区间按部件顺序严格首尾相接（r0.186 BufferGeometryUtils
 * offset += count），相邻段合并 = start 取首段 / count 累加，覆盖索引区间逐位不变。
 */
export function mergePartsByMaterial(
  assetId: string,
  parts: readonly THREE.BufferGeometry[],
  partMaterials: readonly THREE.Material[],
): MergedPartsByMaterial {
  if (parts.length !== partMaterials.length) {
    throw new Error(
      `程序化资产 ${assetId} 部件/材质槽位错位（${parts.length} 部件 ≠ ${partMaterials.length} 材质槽）`,
    );
  }
  const merged = mergeGeometries([...parts], true); // groups 顺序 = 输入顺序（部件 i ↔ 组 i；浅拷贝满足 three 可变数组签名）
  for (const part of parts) part.dispose(); // 合并拷贝数据，部件中间体即弃
  if (!merged) throw new Error(`程序化资产 ${assetId} 部件合并不兼容（基元属性集应一致）`);

  // 组段压缩：材质实例去重（同实例重复槽位共享一个 materialIndex）+ 相邻同材质
  // 组段合并。clearGroups 重新赋值新数组，rawGroups 旧引用不受影响。
  const rawGroups = merged.groups;
  merged.clearGroups();
  const indexOf = new Map<THREE.Material, number>();
  const material: THREE.Material[] = [];
  let currentIndex = -1;
  let currentStart = 0;
  let currentCount = 0;
  for (let i = 0; i < rawGroups.length; i++) {
    const slot = partMaterials[i];
    let index = indexOf.get(slot);
    if (index === undefined) {
      index = material.length;
      indexOf.set(slot, index);
      material.push(slot);
    }
    const group = rawGroups[i];
    if (index === currentIndex) {
      currentCount += group.count;
    } else {
      if (currentIndex >= 0) merged.addGroup(currentStart, currentCount, currentIndex);
      currentIndex = index;
      currentStart = group.start;
      currentCount = group.count;
    }
  }
  if (currentIndex >= 0) merged.addGroup(currentStart, currentCount, currentIndex);
  return { geometry: merged, material };
}
