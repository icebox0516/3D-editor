/**
 * runtime/procedural/tree/shared/treeGeometryMath —— 树/灌木几何的确定性数学与
 * rng 派生原语共享层（T032 阶段二 Step A：32 份物种 Geometry 文件逐字节复制收敛为
 * 单一实现，DECISIONS D49 第 1/4 条——「跨物种共享的几何工具函数抽公共模块单一
 * 实现，禁逐物种文件复制」）。
 *
 * 收敛来源与分层依据（全量清册：32 文件全部顶层函数/const 的名称×内容 hash 分组）：
 *   - 逐字节普适层（全域同 hash）单一直接上移：UP / jitter / randUnit /
 *     distToSegmentSq / fract01 / segOf（32/32 同 hash）；arcOf（针叶 4/4）、
 *     sagAxis（针叶 3/3）。
 *   - 参数名分歧统一：posHash 两版仅形参名（x,y,z ↔ px,py,pz）不同、算式逐字
 *     相同——统一为 px/py/pz 版（23 文件消费；其余 9 文件无此函数）。
 *   - 参数化收敛：shellCardRandOf 针叶版无 derive 参数（恒返 base）——统一为实现
 *     完整版 + derive 缺省 0（32 文件消费；针叶 3 参调用零改动）。
 *   - thinStations 分叉收敛（D49 第 1 条点名的「丢末站」潜伏缺陷）：30 文件 =
 *     值相等去重版（`out[out.length-1] !== last`——末站与前采样值相等时误丢末站，
 *     014.5 hibiscus 发现、记档 docs/acceptance/t014/014.5/README.md:41）；本模块
 *     以 hibiscus/rosa 的索引判修正版为唯一实现（恒保末站）。既有 30 文件迁移消费；
 *     014.5 已验证 euonymus/pittosporum/viburnum/nandina 副本缺陷未触发（行为
 *     不变），其余由全量测试回归兜底。
 *
 * 行为保持纪律：本层所有函数体与收敛前逐字节等价（posHash 形参名/shellCardRandOf
 * 缺省参/thinStations 索引判修正除外——前三者为零行为差统一，末者为 D49 明令收敛）；
 * 相同输入 → 相同输出，不引入任何 rng 或可变模块状态（UP 为只读复用向量，全部消费
 * 方均 .clone() 后使用——32 文件现状已验证零原地改写）。
 */
import * as THREE from 'three';

/** 世界向上基向量（只读复用——消费方一律 clone 后使用，禁原地改写） */
export const UP = new THREE.Vector3(0, 1, 0);

/** rng → [0,1) 均匀；对称抖动 ±span */
export function jitter(rng: () => number, span: number): number {
  return (rng() - 0.5) * 2 * span;
}

/** rng → 单位球面随机方向（两次 rng 消费：z 平均分布 + 方位角均匀） */
export function randUnit(rng: () => number): THREE.Vector3 {
  const z = rng() * 2 - 1;
  const az = rng() * Math.PI * 2;
  const r = Math.sqrt(Math.max(0, 1 - z * z));
  return new THREE.Vector3(r * Math.cos(az), z, r * Math.sin(az));
}

/** 点到线段距离平方（通道判定；p 在 [a,b] 参数域外取端点距离） */
export function distToSegmentSq(
  px: number,
  py: number,
  pz: number,
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
): number {
  const abx = bx - ax;
  const aby = by - ay;
  const abz = bz - az;
  const apx = px - ax;
  const apy = py - ay;
  const apz = pz - az;
  const lenSq = abx * abx + aby * aby + abz * abz;
  const t = lenSq > 1e-12 ? Math.max(0, Math.min(1, (apx * abx + apy * aby + apz * abz) / lenSq)) : 0;
  const dx = apx - abx * t;
  const dy = apy - aby * t;
  const dz = apz - abz * t;
  return dx * dx + dy * dy + dz * dz;
}

/** x → [0,1)（确定性散列分量） */
export function fract01(x: number): number {
  return x - Math.floor(x);
}

/** 位置确定性散列（salt 分通道——球面微参差/朝向抖动/壳卡身份共用，零 rng） */
export function posHash(px: number, py: number, pz: number, salt: number): number {
  return fract01(Math.sin(px * 12.9898 + py * 78.233 + pz * 37.719 + salt * 53.71) * 43758.5453);
}

/** 枝干通道线段（点到线段距离 < r 即硬抑制——冠内通透规则的判定单元） */
export interface ChannelSeg {
  ax: number;
  ay: number;
  az: number;
  bx: number;
  by: number;
  bz: number;
  r2: number; // 半径平方（判定预热）
}

/** 通道线段构造（半径平方预热） */
export function segOf(a: THREE.Vector3, b: THREE.Vector3, radius: number): ChannelSeg {
  return { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z, r2: radius * radius };
}

/**
 * 轴向站点抽取（step ≤ 1 原数组透传——High 逐位不变；step > 1 每 step 站取一 + 恒保
 * 末站）。**索引判版**（D49 收敛唯一实现）：末站是否补发由采样游标索引判定，不由值
 * 相等判定——值判版在「末站恰与前一采样值相等」时误丢末站（对象引用相等性使然），
 * 索引判恒保几何末站（hibiscus 修正版原样）。
 */
export function thinStations<T>(list: T[], step: number): T[] {
  if (step <= 1) return list;
  const out: T[] = [];
  let lastIdx = -1;
  for (let i = 0; i < list.length; i += step) {
    out.push(list[i]!);
    lastIdx = i;
  }
  if (lastIdx !== list.length - 1) out.push(list[list.length - 1]!);
  return out;
}

/**
 * Low 壳卡逐卡身份（aLeafRand 契约值 ∈ [0,1)）：簇心 sin 散列 + 第二卡派生错相（零
 * rng——簇位表跨档同源，壳卡身份随簇确定；同簇双卡色相微错开避免同色块读向）。
 * derive 缺省 0 = 基础散列（针叶族 3 参调用零改动；derive 1 = 第二卡错相）。
 */
export function shellCardRandOf(cx: number, cy: number, cz: number, derive = 0): number {
  const base = fract01(Math.sin(cx * 12.9898 + cy * 78.233 + cz * 37.719) * 43758.5453);
  return derive === 0 ? base : fract01(base * 7.31 + 0.37);
}

/** 站点序列累计弧长（下限 1e-6 防零除——管 uv vScale 派生的公共底座） */
export function arcOf(points: THREE.Vector3[]): number {
  let arc = 0;
  for (let i = 1; i < points.length; i++) arc += points[i]!.distanceTo(points[i - 1]!);
  return Math.max(arc, 1e-6);
}

/** 果/球器官下垂轴：竖直向下 + 方位 az 外倾 sagAmount×sagGain 后归一 */
export function sagAxis(az: number, sagAmount: number, sagGain: number): THREE.Vector3 {
  const out = new THREE.Vector3(Math.cos(az), 0, Math.sin(az)).multiplyScalar(sagAmount * sagGain);
  return new THREE.Vector3(0, -1, 0).add(out).normalize();
}
