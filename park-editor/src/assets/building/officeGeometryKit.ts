/**
 * officeGeometryKit —— 写字楼 4 资产（新区原创批）共享几何工具。
 *
 * 设计依据（全批共用，各构建器文件头只记资产私有定档）：体量学参考
 * threejs.org/examples/#webgpu_generator_city（低多边形体量盒 + shader 立面
 * 承担细节——幕墙分格/框料/点亮格全部在 officeMaterials.ts 的片元 shader
 * 内程序化绘制，几何只承载体量块与女儿墙/机房/翼板等实体构件），材质配方
 * 基准 = 桌面 15_glass_curtain_wall.glsl（蓝调时刻玻璃幕墙，转译记录见
 * officeMaterials.ts 文件头）。
 *
 * 部件纪律（asset_garden_wall 先例同型）：长方体部件统一 BoxGeometry →
 * toNonIndexed（组内属性集与位置/法线/UV 三属性齐备）→ 同材质面预合并单组
 * （mergeGeometries(useGroups=false)）→ 按材质面整体合并（useGroups=true，
 * groups 顺序 = 输入顺序 = materialIndex 0..n-1，对位材质数组序）；合并拷贝
 * 数据后中间体即弃。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/** 长方体部件（本批唯一部件基元）：尺寸（米）+ 中心点就位，底面贴地由调用方保证。 */
export function boxPart(
  width: number,
  height: number,
  depth: number,
  centerX: number,
  centerY: number,
  centerZ: number,
): THREE.BufferGeometry {
  const box = new THREE.BoxGeometry(width, height, depth).toNonIndexed();
  box.translate(centerX, centerY, centerZ);
  return box;
}

/**
 * 圆柱部件（三轮 B5 桅杆档——radialSegments 棱柱桅杆）：与 boxPart 同纪律，
 * toNonIndexed 后属性集（position/normal/uv）与 Box 部件一致再并入 solid 组
 * （mergePartsByMaterial 不兼容会显式报错——合并按报错修到成功为止）。
 */
export function cylinderPart(
  radiusTop: number,
  radiusBottom: number,
  height: number,
  radialSegments: number,
  centerX: number,
  centerY: number,
  centerZ: number,
): THREE.BufferGeometry {
  const cylinder = new THREE.CylinderGeometry(radiusTop, radiusBottom, height, radialSegments).toNonIndexed();
  cylinder.translate(centerX, centerY, centerZ);
  return cylinder;
}

/**
 * 环形墙圈（女儿墙/压顶/冠部圈）：以 (width × depth) 为基面 footprint 的
 * 四条长方体圈——X 向两条贯通含转角、Z 向两条扣入两 X 条之间；厚 thickness、
 * 底 y0 起、高 height。可选出挑 overhang：圈外皮外扩 overhang（压顶盖帽
 * 出檐读向——基面仍是墙身/塔身 footprint）。
 */
export function ringParts(
  width: number,
  depth: number,
  thickness: number,
  y0: number,
  height: number,
  overhang = 0,
): THREE.BufferGeometry[] {
  const outerW = width + 2 * overhang;
  const outerD = depth + 2 * overhang;
  const cy = y0 + height / 2;
  return [
    boxPart(outerW, height, thickness, 0, cy, (outerD - thickness) / 2),
    boxPart(outerW, height, thickness, 0, cy, -(outerD - thickness) / 2),
    boxPart(thickness, height, outerD - 2 * thickness, (outerW - thickness) / 2, cy, 0),
    boxPart(thickness, height, outerD - 2 * thickness, -(outerW - thickness) / 2, cy, 0),
  ];
}

/** 分组合并（见文件头纪律）：materialIndex = 输入组序；失败显式报错。 */
export function mergePartsByMaterial(groups: readonly THREE.BufferGeometry[][]): THREE.BufferGeometry {
  const mergedGroups: THREE.BufferGeometry[] = [];
  for (const parts of groups) {
    if (parts.length === 0) throw new Error('office 资产出现空材质组（分组纪律破坏）');
    const merged = mergeGeometries([...parts], false);
    if (!merged) throw new Error('office 资产部件合并不兼容（Box 非索引属性集应一致）');
    mergedGroups.push(merged);
  }
  const merged = mergeGeometries(mergedGroups, true);
  for (const part of mergedGroups) part.dispose();
  if (!merged) throw new Error('office 资产材质面合并不兼容');
  return merged;
}
