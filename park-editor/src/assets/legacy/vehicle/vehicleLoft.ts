/**
 * runtime/procedural/vehicle/vehicleLoft —— 车辆域共享几何工具模块（确定性纯函数件）。
 *
 * 决策锚 D49 #4（代码复制收敛）：本模块自 asset_sedan.asset.ts 抽出车辆域**通用纯函数**
 * 工具（T026.1 首例内联 → T026.3 批二起共享）——批二起 4 资产（sedan/suv/shuttle/
 * truck）禁逐文件复制同型几何工具，一律 import 本模块；**闭包各资产形态常量的函数**
 * （sedan 的 halfWidthAt/archAt 类——依赖 P/HALF_L/AXLE_* 等资产私有派生常量）不入
 * 本模块、留资产本地。
 *
 * 消费清单（新车辆资产在此登记）：
 * - asset_sedan.asset.ts（首轮消费者——T026.3 抽离迁移为纯机械搬移，行为零变化，
 *   sedan 既有 8 测试全绿为证）
 * - asset_suv.asset.ts / asset_shuttle.asset.ts / asset_truck.asset.ts（T026.3 批二）
 * - asset_bicycle.asset.ts（T026.4——消费 loftGeometry〔挡泥板 U 形弯板〕；tubeBetween 本地
 *   实现不入共享〔单消费者不升格，D49 #4 后续轮记档〕）
 *
 * 纪律：本模块只放「换一辆车还成立」的几何工具（organization.md §1 判定口诀）——
 * 零资产数值、零资产语义进本模块；全部为纯函数（每次调用新建 BufferGeometry，
 * 所有权随调用方移交——与 *.asset.ts build 的每次 new 纪律一致）。
 */
import * as THREE from 'three';

/** 分段线性键控插值（keys x 升序；越界取端值） */
export function profileAt(keys: readonly (readonly [number, number])[], x: number): number {
  if (x <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (x <= keys[i][0]) {
      const [x0, y0] = keys[i - 1];
      const [x1, y1] = keys[i];
      return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
    }
  }
  return keys[keys.length - 1][1];
}

/** 平滑阶跃（[0,1] 截断 + 3-2t 多项式） */
export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1);
  return t * t * (3 - 2 * t);
}

/**
 * 环带 loft：rings[站][环点]（站序 = 前→后，环序 = 底心 → +z 侧 → 顶心 → −z 侧），
 * 两端平盖扇形（盖环顶点独立复制保锐边）。自建 uv：u 环向 / v 纵向。
 */
export function loftGeometry(rings: THREE.Vector3[][]): THREE.BufferGeometry {
  const n = rings.length;
  const k = rings[0].length;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  for (let s = 0; s < n; s++) {
    for (let i = 0; i < k; i++) {
      positions.push(rings[s][i].x, rings[s][i].y, rings[s][i].z);
      uvs.push(i / k, s / (n - 1));
    }
  }
  for (let s = 0; s < n - 1; s++) {
    for (let i = 0; i < k; i++) {
      const j = (i + 1) % k;
      const a = s * k + i, b = s * k + j, c = (s + 1) * k + j, d = (s + 1) * k + i;
      indices.push(a, b, c, a, c, d);
    }
  }
  // 两端平盖（独立顶点 + 中心扇形；前盖绕序反转保 -X→+X 外法线）
  for (const [s, flip] of [[0, true], [n - 1, false]] as const) {
    const centerIndex = positions.length / 3;
    const cy = rings[s].reduce((sum, p) => sum + p.y, 0) / k;
    positions.push(rings[s][0].x, cy, 0);
    uvs.push(0.5, 0.5);
    const ringBase = positions.length / 3;
    for (let i = 0; i < k; i++) {
      positions.push(rings[s][i].x, rings[s][i].y, rings[s][i].z);
      uvs.push(i / k, 0.75);
    }
    for (let i = 0; i < k; i++) {
      const j = (i + 1) % k;
      const a = ringBase + i, b = ringBase + j;
      if (flip) indices.push(centerIndex, b, a);
      else indices.push(centerIndex, a, b);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/** 网格面片（rows×cols 点阵，行序底→顶、列序前→后；flip 反绕供 −z 侧镜像） */
export function gridGeometry(grid: THREE.Vector3[][], flip: boolean): THREE.BufferGeometry {
  const rows = grid.length, cols = grid[0].length;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      positions.push(grid[r][c].x, grid[r][c].y, grid[r][c].z);
      uvs.push(c / (cols - 1), r / (rows - 1));
    }
  }
  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols - 1; c++) {
      const a = r * cols + c, b = (r + 1) * cols + c, cc = (r + 1) * cols + c + 1, d = r * cols + c + 1;
      if (flip) indices.push(a, cc, b, a, d, cc);
      else indices.push(a, b, cc, a, cc, d);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/** 平移盒件（尺寸 + 中心位——端部灯组/饰条/骨架柱/底盘裙部等基元件） */
export function box(sx: number, sy: number, sz: number, x: number, y: number, z: number): THREE.BoxGeometry {
  const g = new THREE.BoxGeometry(sx, sy, sz);
  g.translate(x, y, z);
  return g;
}
