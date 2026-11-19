/**
 * runtime/procedural/tree/shared/barkEmit —— 树皮/管段发射器共享层（T032 阶段二
 * Step A：32 份物种 Geometry 文件复制收敛，DECISIONS D49 第 1/4 条）。
 *
 * 清册结论——emitTube 三族真变体分立导出（**禁止跨族合并**：三族 v 域映射与 wrap 位
 * 浮点路径不同，跨族统一会改变输出位模式、破坏既有数值锚）：
 *   - emitTube（针叶族 5 文件逐字节同）：v = 累计弧长 × vScale，顶点角位用环向索引
 *     jj 派生（wrap 位 (j+1)%radial → θ≡0 浮点级一致）；
 *   - emitReliefTube（阔叶族 20 文件——15 文件逐字节同 + 5 文件仅阈值常量名/注释
 *     异，参数化收敛）：+ 树皮起伏预算流（barkRelief 四件套）；亚视觉地板阈值
 *     minEffectiveAmplitude 为逐物种调参、经调用点传入（物种文件保留本地常量）；
 *   - emitBarkDomainTube（灌木族 6 文件逐字节同）：v = 逐管归一弧长映射进皮域
 *     [6.0, 6.97]（灌木族 v 域身份标记冻结接口——v<6 ⇔ 卡 / 6≤v<7 ⇔ 皮）。
 *
 * emitBaseCapTri 两变体参数化/分立：通用版（25 文件：21 文件 uv 半径 0.5 + 针叶 4
 * 文件 0.4——uvSpan 参数，缺省 0.5 保持 21 文件调用点零改动）+ 灌木皮域版
 * emitBarkDomainBaseCap（6 文件：底盖 v = 皮域带中位 6.485、绕序翻转、法线 −Y 贴地
 * ——真逻辑差异，独立导出）。BARK_UV_V_* 三常量 6 文件同值上移（收敛前仅被本层两
 * 函数消费）。行为保持：各族函数体与收敛前逐字节等价（参数化点为零行为差改写）。
 */
import * as THREE from 'three';
import type { BroadleafBarkRelief } from '../broadleaf/broadleafShapeProfile';
import { UP } from './treeGeometryMath';
import { buildReliefHarmonics, computeReliefRing, emitReliefVertex } from './barkRelief';
import type { ReliefPhaseScratch, ReliefRing } from './barkRelief';

/** 枝干发射槽：非索引三角形流（pos/normal/uv 三数组同步追加） */
export interface BarkSink {
  pos: number[];
  nrm: number[];
  uv: number[];
}

/**
 * 锥度管发射（针叶族——无树皮起伏）：沿站点序列（points/radii 等长）平行传输标架，
 * 逐段发射外向绕制四边形（三角形 (a0,b1,b0)/(a0,a1,b1)——右手系 (N,B,T) 下外向），
 * uv = 环向 θ/2π × 累计弧长 × vScale；顶点角位由环向索引 jj 派生（wrap 位 (j+1)%
 * radial 取 j=0 的 θ≡0——浮点级环向无缝）。
 */
export function emitTube(
  sink: BarkSink,
  points: THREE.Vector3[],
  radii: number[],
  radial: number,
  vScale: number,
): void {
  const stations = points.length;
  const tangents: THREE.Vector3[] = [];
  for (let i = 0; i < stations; i++) {
    const prev = points[Math.max(0, i - 1)]!;
    const next = points[Math.min(stations - 1, i + 1)]!;
    tangents.push(next.clone().sub(prev).normalize());
  }
  // 平行传输法向：首站取与世界 up 最不共线基，后续投影去切向分量
  const normals: THREE.Vector3[] = [];
  const t0 = tangents[0]!;
  let seed = Math.abs(t0.y) < 0.9 ? UP : new THREE.Vector3(1, 0, 0);
  normals.push(seed.clone().sub(t0.clone().multiplyScalar(t0.dot(seed))).normalize());
  for (let i = 1; i < stations; i++) {
    const t = tangents[i]!;
    const n = normals[i - 1]!.clone().sub(t.clone().multiplyScalar(t.dot(normals[i - 1]!)));
    if (n.lengthSq() < 1e-8) n.copy(seed).sub(t.clone().multiplyScalar(t.dot(seed)));
    normals.push(n.normalize());
  }
  const arcs: number[] = [0];
  for (let i = 1; i < stations; i++) arcs.push(arcs[i - 1]! + points[i]!.distanceTo(points[i - 1]!));

  for (let i = 0; i < stations - 1; i++) {
    const tA = tangents[i]!;
    const nA = normals[i]!;
    const bA = tA.clone().cross(nA); // B = T×N（(N,B,T) 右手系）
    const tB = tangents[i + 1]!;
    const nB = normals[i + 1]!;
    const bB = tB.clone().cross(nB);
    const pA = points[i]!;
    const pB = points[i + 1]!;
    const rA = radii[i]!;
    const rB = radii[i + 1]!;
    const vA = arcs[i]! * vScale;
    const vB = arcs[i + 1]! * vScale;
    for (let j = 0; j < radial; j++) {
      const j1 = (j + 1) % radial;
      const u0 = j / radial;
      const u1 = (j + 1) / radial;
      // 顶点流：a0 a1 b1 | a0 b1 b0（外向绕制）
      const push = (p: THREE.Vector3, n: THREE.Vector3, b: THREE.Vector3, jj: number, r: number, u: number, v: number): void => {
        const c = Math.cos((jj / radial) * Math.PI * 2);
        const s = Math.sin((jj / radial) * Math.PI * 2);
        sink.pos.push(p.x + (n.x * c + b.x * s) * r, p.y + (n.y * c + b.y * s) * r, p.z + (n.z * c + b.z * s) * r);
        sink.nrm.push(n.x * c + b.x * s, n.y * c + b.y * s, n.z * c + b.z * s);
        sink.uv.push(u, v);
      };
      push(pA, nA, bA, j, rA, u0, vA);
      push(pA, nA, bA, j1, rA, u1, vA);
      push(pB, nB, bB, j1, rB, u1, vB);
      push(pA, nA, bA, j, rA, u0, vA);
      push(pB, nB, bB, j1, rB, u1, vB);
      push(pB, nB, bB, j, rB, u0, vB);
    }
  }
}

/**
 * 锥度管发射（阔叶族——含树皮近景微起伏）：沿站点序列（points/radii 等长）平行传输
 * 标架，逐段发射外向绕制四边形（三角形 (a0,b1,b0)/(a0,a1,b1)——右手系 (N,B,T) 下
 * 外向），uv = 环向 θ/2π × 累计弧长 × vScale。起伏预算流：逐管谐波状态（起点散列
 * 派生）+ 双环 ping-pong（环 A 沿段间传递复用）；同一环顶点跨相邻四边形复用同一
 * 预算值，wrap 位（j=radial−1 的 th1）直接取 j=0 的预算值——环向浮点级无缝（顶点
 * 位置差恰为 0）；拓扑/绕序/uv 与无起伏路径完全一致。
 *
 * minEffectiveAmplitude = 亚视觉地板阈值（起径 × 幅度比低于此值的管整体按 0 起伏发射
 * ——近景不可辨的亚毫米层不值得算，主干强末梢弱读向不变）：**逐物种调参**，调用点
 * 传物种本地常量（通用 0.0015 / 抬档 0.003–0.0035）。
 */
export function emitReliefTube(
  sink: BarkSink,
  points: THREE.Vector3[],
  radii: number[],
  radial: number,
  vScale: number,
  relief: BroadleafBarkRelief,
  minEffectiveAmplitude: number,
): void {
  const stations = points.length;
  const tangents: THREE.Vector3[] = [];
  for (let i = 0; i < stations; i++) {
    const prev = points[Math.max(0, i - 1)]!;
    const next = points[Math.min(stations - 1, i + 1)]!;
    tangents.push(next.clone().sub(prev).normalize());
  }
  // 平行传输法向：首站取与世界 up 最不共线基，后续投影去切向分量
  const normals: THREE.Vector3[] = [];
  const t0 = tangents[0]!;
  let seed = Math.abs(t0.y) < 0.9 ? UP : new THREE.Vector3(1, 0, 0);
  normals.push(seed.clone().sub(t0.clone().multiplyScalar(t0.dot(seed))).normalize());
  for (let i = 1; i < stations; i++) {
    const t = tangents[i]!;
    const n = normals[i - 1]!.clone().sub(t.clone().multiplyScalar(t.dot(normals[i - 1]!)));
    if (n.lengthSq() < 1e-8) n.copy(seed).sub(t.clone().multiplyScalar(t.dot(seed)));
    normals.push(n.normalize());
  }
  const arcs: number[] = [0];
  for (let i = 1; i < stations; i++) arcs.push(arcs[i - 1]! + points[i]!.distanceTo(points[i - 1]!));

  // 起伏预算流：逐管谐波状态（起点散列派生）+ 双环 ping-pong（环 A 沿段间传递复用）。
  // 亚视觉地板：起径 × 幅度比 < minEffectiveAmplitude 的管整体按 0 起伏发射
  const effectiveAmplitude =
    relief.amplitudeRatio * radii[0]! >= minEffectiveAmplitude ? relief.amplitudeRatio : 0;
  const harmonics = buildReliefHarmonics(points[0]!, radii[0]!, relief);
  const scratch: ReliefPhaseScratch = {
    phi: new Float64Array(harmonics.length),
    dPhi: new Float64Array(harmonics.length),
    w: new Float64Array(harmonics.length),
    dW: new Float64Array(harmonics.length),
  };
  const makeRing = (): ReliefRing => ({
    d: new Float64Array(radial),
    dTheta: new Float64Array(radial),
    dS: new Float64Array(radial),
    cos: new Float64Array(radial),
    sin: new Float64Array(radial),
  });
  let ringA = makeRing();
  let ringB = makeRing();
  computeReliefRing(ringA, scratch, radial, arcs[0]!, radii[0]!, harmonics, effectiveAmplitude);

  for (let i = 0; i < stations - 1; i++) {
    const tA = tangents[i]!;
    const nA = normals[i]!;
    const bA = tA.clone().cross(nA); // B = T×N（(N,B,T) 右手系）
    const tB = tangents[i + 1]!;
    const nB = normals[i + 1]!;
    const bB = tB.clone().cross(nB);
    const pA = points[i]!;
    const pB = points[i + 1]!;
    const rA = radii[i]!;
    const rB = radii[i + 1]!;
    const vA = arcs[i]! * vScale;
    const vB = arcs[i + 1]! * vScale;
    computeReliefRing(ringB, scratch, radial, arcs[i + 1]!, rB, harmonics, effectiveAmplitude);
    for (let j = 0; j < radial; j++) {
      const j1 = (j + 1) % radial; // wrap 位取 j=0 预算值——θ=2π ≡ 0 浮点级一致
      const u0 = j / radial;
      const u1 = (j + 1) / radial;
      // 顶点流：a0 a1 b1 | a0 b1 b0（外向绕制——绕序与起伏无关，保持不变）
      emitReliefVertex(sink, ringA, j, pA, nA, bA, tA, rA, u0, vA);
      emitReliefVertex(sink, ringA, j1, pA, nA, bA, tA, rA, u1, vA);
      emitReliefVertex(sink, ringB, j1, pB, nB, bB, tB, rB, u1, vB);
      emitReliefVertex(sink, ringA, j, pA, nA, bA, tA, rA, u0, vA);
      emitReliefVertex(sink, ringB, j1, pB, nB, bB, tB, rB, u1, vB);
      emitReliefVertex(sink, ringB, j, pB, nB, bB, tB, rB, u0, vB);
    }
    const swap = ringA;
    ringA = ringB;
    ringB = swap;
  }
}

/**
 * 主干底盖（通用版——阔叶/雪松）：封住从上方斜看进空心干身的可见洞；扇面
 * (c, V_j, V_{j+1})，法线 +Y。保持无起伏（近地视角不可见——树基 minY=0 贴地，盖
 * 沿与管壁首环的环形错位由地面遮挡；封洞功能不受影响）。uvSpan = 盖面 uv 半径（
 * 缺省 0.5 = 单位域满幅；针叶族 4 物种传 0.4——收窄盖面纹理采样域）。
 */
export function emitBaseCapTri(
  sink: BarkSink,
  center: THREE.Vector3,
  radius: number,
  radial: number,
  uvSpan = 0.5,
): void {
  const tangent = new THREE.Vector3(0, 1, 0); // 主干首站切向恒近 +Y（lean 幅度小）
  const seed = Math.abs(tangent.y) < 0.9 ? UP : new THREE.Vector3(1, 0, 0);
  const n = seed.clone().sub(tangent.clone().multiplyScalar(tangent.dot(seed))).normalize();
  const b = tangent.clone().cross(n);
  for (let j = 0; j < radial; j++) {
    const th0 = (j / radial) * Math.PI * 2;
    const th1 = ((j + 1) / radial) * Math.PI * 2;
    const v0 = center.clone().addScaledVector(n, radius * Math.cos(th0)).addScaledVector(b, radius * Math.sin(th0));
    const v1 = center.clone().addScaledVector(n, radius * Math.cos(th1)).addScaledVector(b, radius * Math.sin(th1));
    for (const [vtx, u, vv] of [
      [center, 0.5, 0.5],
      [v0, 0.5 + uvSpan * Math.cos(th0), 0.5 + uvSpan * Math.sin(th0)],
      [v1, 0.5 + uvSpan * Math.cos(th1), 0.5 + uvSpan * Math.sin(th1)],
    ] as const) {
      sink.pos.push(vtx.x, vtx.y, vtx.z);
      sink.nrm.push(tangent.x, tangent.y, tangent.z);
      sink.uv.push(u, vv);
    }
  }
}

// ── 灌木族皮域 v 域冻结接口（v 域身份标记单调可分：v<6 ⇔ 卡 / 6≤v<7 ⇔ 皮）──

/** 皮域 uv 常量（灌木族冻结接口：皮域 v ∈ [6.0, 7.0)）：逐管归一弧长 6.0 → 6.97
 *  （<7 守卫；底盖 = 带中位 6.485）——材质按归一弧长做枝龄梯度与环向纹带 */
export const BARK_UV_V_BASE = 6.0;
export const BARK_UV_V_TIP = 6.97;
export const BARK_UV_V_CAP = 6.485;

/**
 * 锥度管发射（灌木族——无树皮微起伏，皮域 v 归一映射）：沿站点序列逐段发射外向绕制
 * 四边形（三角形 (a0,b1,b0)/(a0,a1,b1)——右手系 (N,B,T) 下外向）；uv = 环向 θ/2π ×
 * **逐管归一弧长 v ∈ [6.0, 6.97]**（每管 6.0 起 6.97 止——全网格 v 域身份标记单调
 * 可分，皮材质按归一弧长做枝龄梯度/环向纹带的消费面）。
 */
export function emitBarkDomainTube(
  sink: BarkSink,
  points: THREE.Vector3[],
  radii: number[],
  radial: number,
): void {
  const stations = points.length;
  const tangents: THREE.Vector3[] = [];
  for (let i = 0; i < stations; i++) {
    const prev = points[Math.max(0, i - 1)]!;
    const next = points[Math.min(stations - 1, i + 1)]!;
    tangents.push(next.clone().sub(prev).normalize());
  }
  // 平行传输法向：首站取与世界 up 最不共线基，后续投影去切向分量
  const normals: THREE.Vector3[] = [];
  const t0 = tangents[0]!;
  let seed = Math.abs(t0.y) < 0.9 ? UP : new THREE.Vector3(1, 0, 0);
  normals.push(seed.clone().sub(t0.clone().multiplyScalar(t0.dot(seed))).normalize());
  for (let i = 1; i < stations; i++) {
    const t = tangents[i]!;
    const n = normals[i - 1]!.clone().sub(t.clone().multiplyScalar(t.dot(normals[i - 1]!)));
    if (n.lengthSq() < 1e-8) n.copy(seed).sub(t.clone().multiplyScalar(t.dot(seed)));
    normals.push(n.normalize());
  }
  const arcs: number[] = [0];
  for (let i = 1; i < stations; i++) arcs.push(arcs[i - 1]! + points[i]!.distanceTo(points[i - 1]!));
  const totalArc = Math.max(1e-6, arcs[stations - 1]!);
  const vOf = (i: number): number => BARK_UV_V_BASE + (arcs[i]! / totalArc) * (BARK_UV_V_TIP - BARK_UV_V_BASE);

  for (let i = 0; i < stations - 1; i++) {
    const tA = tangents[i]!;
    const nA = normals[i]!;
    const bA = tA.clone().cross(nA); // B = T×N（(N,B,T) 右手系）
    const tB = tangents[i + 1]!;
    const nB = normals[i + 1]!;
    const bB = tB.clone().cross(nB);
    const pA = points[i]!;
    const pB = points[i + 1]!;
    const rA = radii[i]!;
    const rB = radii[i + 1]!;
    const vA = vOf(i);
    const vB = vOf(i + 1);
    for (let j = 0; j < radial; j++) {
      const u0 = j / radial;
      const u1 = (j + 1) / radial;
      /** 单顶点发射（θ 分数 u → 环向基展开；法线 = 环向外向 e(θ)） */
      const emit = (p: THREE.Vector3, n: THREE.Vector3, b: THREE.Vector3, r: number, u: number, v: number): void => {
        const theta = u * Math.PI * 2;
        const ct = Math.cos(theta);
        const st = Math.sin(theta);
        sink.pos.push(p.x + (n.x * ct + b.x * st) * r, p.y + (n.y * ct + b.y * st) * r, p.z + (n.z * ct + b.z * st) * r);
        sink.nrm.push(n.x * ct + b.x * st, n.y * ct + b.y * st, n.z * ct + b.z * st);
        sink.uv.push(u, v);
      };
      // 顶点流：a0 a1 b1 | a0 b1 b0（外向绕制——wrap 位 j1 取 j=0 的 θ=2π ≡ 0）
      emit(pA, nA, bA, rA, u0, vA);
      emit(pA, nA, bA, rA, u1, vA);
      emit(pB, nB, bB, rB, u1, vB);
      emit(pA, nA, bA, rA, u0, vA);
      emit(pB, nB, bB, rB, u1, vB);
      emit(pB, nB, bB, rB, u0, vB);
    }
  }
}

/**
 * 基干底盖（灌木族皮域版，per 干）：封住从上方斜看进空心干身的可见洞；扇面
 * (c, V_j, V_{j+1})，法线 −Y（贴地朝下——近地视角不可见，封洞功能位）；v = 皮域
 * 带中位。
 */
export function emitBarkDomainBaseCap(sink: BarkSink, center: THREE.Vector3, radius: number, radial: number): void {
  const tangent = new THREE.Vector3(0, 1, 0);
  const seed = Math.abs(tangent.y) < 0.9 ? UP : new THREE.Vector3(1, 0, 0);
  const n = seed.clone().sub(tangent.clone().multiplyScalar(tangent.dot(seed))).normalize();
  const b = tangent.clone().cross(n);
  for (let j = 0; j < radial; j++) {
    const th0 = (j / radial) * Math.PI * 2;
    const th1 = ((j + 1) / radial) * Math.PI * 2;
    const v0 = center.clone().addScaledVector(n, radius * Math.cos(th0)).addScaledVector(b, radius * Math.sin(th0));
    const v1 = center.clone().addScaledVector(n, radius * Math.cos(th1)).addScaledVector(b, radius * Math.sin(th1));
    for (const [vtx, u, vv] of [
      [center, 0.5, BARK_UV_V_CAP],
      [v1, 0.5 + 0.5 * Math.cos(th1), BARK_UV_V_CAP],
      [v0, 0.5 + 0.5 * Math.cos(th0), BARK_UV_V_CAP],
    ] as const) {
      sink.pos.push(vtx.x, vtx.y, vtx.z);
      sink.nrm.push(-tangent.x, -tangent.y, -tangent.z);
      sink.uv.push(u, vv);
    }
  }
}
