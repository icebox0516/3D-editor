/**
 * runtime/procedural/tree/shared/barkRelief —— 阔叶树皮近景微起伏的谐波预算共享层
 * （T032 阶段二 Step A：21 份物种 Geometry 文件逐字节复制收敛，DECISIONS D49 第
 * 1/4 条）。
 *
 * 清册结论：barkReliefPhaseSeed / emitReliefVertex 在全部 21 个含起伏文件逐字节
 * 相同；buildReliefHarmonics / computeReliefRing 在 20 文件逐字节相同（lagerstroemia
 * 为斑块补层真变体——平滑基 + 剥落斑块双组谐波，保留本地实现，仅消费本模块的类型
 * /相位种子/顶点发射/权重常量）；ReliefRing / ReliefPhaseScratch 接口 21 文件同构、
 * ReliefHarmonic 字段集 20 文件同构（lagerstroemia 本地扩展 amp 字段——超集，结构
 * 兼容）。BARK_RELIEF_* 五常量 21 文件同值上移；**BARK_RELIEF_MIN_EFFECTIVE
 * （亚视觉地板阈值）为逐物种调参——保留在物种文件、经 emitReliefTube 调用点传入**
 * （bischofia/fraxinus/ligustrum/salix/sophora 有专属抬档值，其余 15 文件通用值）。
 *
 * 行为保持：函数体与收敛前逐字节等价（camphor 代表文本直移）；确定性纯函数，零 rng
 * ——同 seed 同管同起伏逐位重现。
 */
import * as THREE from 'three';
import type { BroadleafBarkRelief } from '../broadleaf/broadleafShapeProfile';
import { fract01 } from './treeGeometryMath';
import type { BarkSink } from './barkEmit';

/**
 * 管起点相位种子：起点坐标 + 基径的确定性散列（跨 seed 因起径/站位差异自然去克隆
 * ——主干起点虽恒原点，r0 随 seed 变化）
 */
export function barkReliefPhaseSeed(px: number, py: number, pz: number, r0: number): number {
  return fract01(Math.sin(px * 12.9898 + py * 78.233 + pz * 37.719 + r0 * 53.71) * 43758.5453);
}

/** 单谐波沿轴缓变函数的常量系数（由管起点散列派生；phi(s)/w(s) 见 computeReliefRing） */
export interface ReliefHarmonic {
  /** 环向谐波数（整数——θ 周期性的来源） */
  k: number;
  /** 相位原点 */
  psi: number;
  /** 轴向游走率（±drift 域内确定性取值——速率值 = profile.barkRelief.drift；
   *  物种谱系示例：香樟 drift 3.2 纵脊轴向连续 + 局部游走断块、夏栎 0.85 纵脊缓
   *  游走、朴树 16 短斑快断裂） */
  driftRate: number;
  /** 游走正弦相位 */
  chi: number;
  /** 呼吸正弦相位 */
  omega: number;
  /** 权重基线（归一） */
  baseW: number;
}

/** 单环起伏预算：径向各 θ 位的位移与解析导数（顶点位置/法线共用；cos/sin 一并预算） */
export interface ReliefRing {
  d: Float64Array;
  dTheta: Float64Array;
  dS: Float64Array;
  cos: Float64Array;
  sin: Float64Array;
}

/** 逐站点谐波沿轴相位/权重状态（emitTube 单管私有 scratch，避免逐环分配） */
export interface ReliefPhaseScratch {
  phi: Float64Array;
  dPhi: Float64Array;
  w: Float64Array;
  dW: Float64Array;
}

/** 谐波权重基线（循环取用后归一——三谐波 0.42/0.33/0.25 的主次分级） */
export const BARK_RELIEF_WEIGHT_BASE = [0.42, 0.33, 0.25];
/** 游走正弦频率（1/m 弧长） */
export const BARK_RELIEF_WANDER_FREQ = 1.6;
/** 游走幅度（rad） */
export const BARK_RELIEF_WANDER_AMP = 0.5;
/** 呼吸正弦频率（1/m 弧长——脊深沿轴缓变） */
export const BARK_RELIEF_BREATHE_FREQ = 2.4;
/** 呼吸幅度（权重相对摆动） */
export const BARK_RELIEF_BREATHE_AMP = 0.3;

/** 管谐波状态：harmonics 序 → 权重基线（循环取 BARK_RELIEF_WEIGHT_BASE 后归一）+
 *  相位/游走/呼吸系数（管起点散列派生的确定性纯函数，零 rng） */
export function buildReliefHarmonics(origin: THREE.Vector3, r0: number, relief: BroadleafBarkRelief): ReliefHarmonic[] {
  const seed = barkReliefPhaseSeed(origin.x, origin.y, origin.z, r0);
  const raw = relief.harmonics.map((_, m) => BARK_RELIEF_WEIGHT_BASE[m % BARK_RELIEF_WEIGHT_BASE.length]!);
  const wSum = raw.reduce((sum, w) => sum + w, 0);
  return relief.harmonics.map((k, m) => ({
    k,
    psi: Math.PI * 2 * fract01(seed * (7.31 + 2.93 * m)),
    driftRate: relief.drift * (2 * fract01(seed * (3.77 + 1.71 * m)) - 1),
    chi: Math.PI * 2 * fract01(seed * (5.13 + 2.37 * m)),
    omega: Math.PI * 2 * fract01(seed * (9.29 + 3.17 * m)),
    baseW: raw[m]! / wSum,
  }));
}

/**
 * 填充单环起伏预算：d(θ,s) = A·Σₘ wₘ(s)·cos(kₘθ + φₘ(s))，A = amplitudeRatio × 环基准
 * 半径；d_θ/d_s 为解析导数（法线修正源）。φₘ(s) = ψₘ + driftₘ·s + wander 正弦项、
 * wₘ(s) = baseWₘ·(1 + breathe 正弦项)（脊深呼吸）——均弧长 s 的缓变函数。
 * amplitudeRatio ≤ 0（亚视觉地板跳过路径）时三数组清零——环 cos/sin 仍预算（发射共享）。
 */
export function computeReliefRing(
  out: ReliefRing,
  scratch: ReliefPhaseScratch,
  radial: number,
  s: number,
  rBase: number,
  harmonics: ReliefHarmonic[],
  amplitudeRatio: number,
): void {
  for (let j = 0; j < radial; j++) {
    const th = (j / radial) * Math.PI * 2;
    out.cos[j] = Math.cos(th);
    out.sin[j] = Math.sin(th);
  }
  if (amplitudeRatio <= 0) {
    out.d.fill(0);
    out.dTheta.fill(0);
    out.dS.fill(0);
    return;
  }
  const M = harmonics.length;
  for (let m = 0; m < M; m++) {
    const h = harmonics[m]!;
    const wanderArg = BARK_RELIEF_WANDER_FREQ * s + h.chi;
    const breatheArg = BARK_RELIEF_BREATHE_FREQ * s + h.omega;
    scratch.phi[m] = h.psi + h.driftRate * s + BARK_RELIEF_WANDER_AMP * Math.sin(wanderArg);
    scratch.dPhi[m] = h.driftRate + BARK_RELIEF_WANDER_AMP * BARK_RELIEF_WANDER_FREQ * Math.cos(wanderArg);
    scratch.w[m] = h.baseW * (1 + BARK_RELIEF_BREATHE_AMP * Math.sin(breatheArg));
    scratch.dW[m] = h.baseW * BARK_RELIEF_BREATHE_AMP * BARK_RELIEF_BREATHE_FREQ * Math.cos(breatheArg);
  }
  const A = amplitudeRatio * rBase;
  for (let j = 0; j < radial; j++) {
    const th = (j / radial) * Math.PI * 2;
    let d = 0;
    let dTheta = 0;
    let dS = 0;
    for (let m = 0; m < M; m++) {
      const h = harmonics[m]!;
      const arg = h.k * th + scratch.phi[m]!;
      const ca = Math.cos(arg);
      const sa = Math.sin(arg);
      const w = scratch.w[m]!;
      d += w * ca;
      dTheta -= w * h.k * sa;
      dS += scratch.dW[m]! * ca - w * scratch.dPhi[m]! * sa;
    }
    out.d[j] = A * d;
    out.dTheta[j] = A * dTheta;
    out.dS[j] = A * dS;
  }
}

/**
 * 发射单个起伏管顶点：位置 = p + R·(cosθ·N + sinθ·B)（R = r + d——位移沿环向外向）；
 * 法线 = 参数面 X(θ,s) = C(s) + R·e(θ) 导数的解析修正：n ∝ e − (d_θ/R)·ē − d_s·T
 * （ē = −sinθ·N + cosθ·B；量纲：θ 的米制弧长 = R·dθ → 环向坡度 = d_θ/R，s 已是米 →
 * 轴向坡度 = d_s 直接使用不除 R；锥度项沿现状约定忽略——起伏坡度倾斜进法线、平滑
 * 外向、禁平面着色化）；uv 透传不变。
 */
export function emitReliefVertex(
  sink: BarkSink,
  ring: ReliefRing,
  j: number,
  p: THREE.Vector3,
  n: THREE.Vector3,
  b: THREE.Vector3,
  t: THREE.Vector3,
  rBase: number,
  u: number,
  vT: number,
): void {
  const c = ring.cos[j]!;
  const s = ring.sin[j]!;
  const R = rBase + ring.d[j]!;
  const g = ring.dTheta[j]! / R; // 环向坡度（θ 米制弧长 = R·dθ → 除 R）
  const h = ring.dS[j]!; // 轴向坡度（s 已是米——不除 R）
  const nx = c + g * s;
  const ny = s - g * c;
  const nz = -h;
  const inv = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);
  sink.pos.push(p.x + (n.x * c + b.x * s) * R, p.y + (n.y * c + b.y * s) * R, p.z + (n.z * c + b.z * s) * R);
  sink.nrm.push(
    (nx * n.x + ny * b.x + nz * t.x) * inv,
    (nx * n.y + ny * b.y + nz * t.y) * inv,
    (nx * n.z + ny * b.z + nz * t.z) * inv,
  );
  sink.uv.push(u, vT);
}
