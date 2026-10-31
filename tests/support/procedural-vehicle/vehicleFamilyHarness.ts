/**
 * tests/support/procedural-vehicle/vehicleFamilyHarness.ts —— vehicle（机动车聚簇，
 * taxonomy family `automobile`）共享测试 Harness（T026.3 Phase H）：**族级一致性
 * 断言的共享消费面**（决策锚 DECISIONS D49 #2/#4——vehicle 族级 Harness 批二立项前
 * 就位〔026.3 立项前置门解除〕+ 族级 Harness 存在时禁逐成员复制族级断言；同族新
 * 成员测试直接消费本断言集、只写本资产新增语义测试）。
 *
 * 与 herb/shrub FamilyHarness（基线 JSON 驱动的数值矩阵锁）的差异：车辆族**无
 * baseline 产物**——族形态 = 无 rng 消费〔静态车体确定性直构，单槽即恒等〕、无
 * 形态槽随机路由〔变体 = preset 车身色卡，D50 size:1 单槽闸门〕、缺省单档〔无
 * 档位派生流水线〕，不存在「8 槽 × 双卡 × 三档」式数值矩阵可锁；族级断言面因此
 * 是**语义不变量 + 机制面**（接地 / 分层对齐 / 车变轮不变 / 闸门声明 / 契约冗余
 * 守护），数值带（Spec 尺寸承重带 / 面数预算线 / 卡色锚）以**显式入参**注入——
 * 期望值唯一来源仍是各资产 Spec（资产测试本地声明带常量，防双源漂移原则不变：
 * harness 数值零硬编码）。架构参照 = shrub/herb FamilyHarness（断言函数显式数据
 * 入参、失败即 throw、不 import vitest——消费方测试文件自行 it/expect 包装）。
 *
 * 断言面（vehicle 族级一致性；期望值来源见各函数 JSDoc）：
 * ① assertSingleSlotCardGate —— 「有卡无形态族」闸门（D50）：presets 非空 +
 *    default 居首 + shapeFamily {size:1} 单槽声明 + presetSplitsGeometry 未声明
 *    （跨卡几何共享 D44 #3 的结构性前提——车辆变体 = 色卡而非形态槽，声明
 *    presetSplitsGeometry 即违背族语义）
 * ② assertVariantDiscipline —— 变体纪律：scaleJitter === 0（比例是身份承重面
 *    ——车高/轮径、轴距/车长承重带，同车型不缩放抖动）+ rotationJitter 全向
 *    （停放朝向随机）
 * ③ assertGrounding —— 轮组接地语义：minY = 0（接地面严格贴地，不悬浮不切入）
 * ④ assertBboxInBand —— bbox 落 Spec 承重带机制面（带值显式入参——错比例即
 *    「玩具车」读感的测试面）
 * ⑤ assertTriangleLedger —— 面数账：≤ 预算线（入参）+ meta.triangleCount 同源
 * ⑥ assertLayersAligned —— 分层对齐：material 数组形态与 groups materialIndex
 *    逐一对齐（部件→materialIndex 材质分层表）
 * ⑦ assertOwnershipFreshness —— 所有权语义：两次调用 geometry 与 material 均
 *    新实例（无模块级共享对象——缓存 dispose 语义前提）
 * ⑧ assertProfileContract —— VehicleShapeProfile 契约纪律：全叶子有限正数 +
 *    期望字段数（转正后契约结构锁）+ 悬置互恰（前悬+轴距+后悬 = 车长）+ 三段比
 *    和为 1（双描述冗余参数的构建期守护测试面）
 * ⑨ assertPaintCardChain —— 车变轮不变色卡链（D44 #1 车辆移植 + D50 消费面）：
 *    缺省路径 = 显式 default 卡逐位一致 + 逐卡色锚对账 + 跨卡 geometry 逐位同构
 *    （position 逐元素相等 / 同面数 / 同分组）+ 材质面唯一差异 = 车漆基调组
 *    （其余组跨卡 color/roughness/metalness 逐位相同）+ 未知卡防御归默认 +
 *    swatch 与构建车漆色同源 + presets id 序 = 卡锚键序
 * ＋ createVehicleBuildTracker —— 构建产物登记与统一 dispose 的粘合工具
 *    （纯函数式：调用方在 afterEach 调 disposeAll——vitest 生命周期归消费方）
 *
 * 判别力锁：tests/runtime/procedural/assets/vehicleFamily.mutation.test.ts 四类
 * 必红（数值带变异 / 恒等性破坏 / 规则违背 / 结构缺失·schema 破坏）。
 *
 * ── 新成员消费指引（批二 SUV/接驳车/货车 026.3 起 + 自行车 026.4——最小代价消费，
 *    D49 #4）──────────────────────────────────────────────────────────────────
 * 1) 本资产测试文件 import 本 harness：createVehicleBuildTracker 包裹资产 build
 *    （afterEach → tracker.disposeAll()）；
 * 2) 族级断言全部走本 harness 喂参：④ 带 = 本资产 Spec 承重带（本地声明常量——
 *    数值唯一来源 Spec，不抄任务书）、⑤ 预算线 = 任务书定档、⑥ 期望组数 =
 *    资产分层表、⑧ 期望字段数 = 契约当期结构（转正批 27 或增档后值）、⑨ 卡锚 =
 *    本资产卡表（default 键居首）；
 * 3) 只写本资产新增语义测试（本资产身份/结构/材质语义——如 SUV 高离地姿态、
 *    厢货两段车身、接驳车单厢大窗带），族级一致性断言不为该成员复制
 *    （「同构复制」式测试脚手架停增，D49 #4）；
 * 4) 阈值面从代码实测提取（勿凭任务书转抄——防双源漂移）。
 * 真实消费先例 = asset_sedan.test.ts（T026.3 Phase H 迁移收口——既有成员锁定
 * 族级断言，D49 #2 语言）。
 */

// ═══════════════════════════════════════════════════════════════════
// 本地结构类型（鸭子类型消费面——零 src import，沿 shrub/herb harness 同则）
// ═══════════════════════════════════════════════════════════════════

/** 程序化资产 meta 的本 harness 消费面（结构子集） */
export interface VehicleMetaLike {
  id: string;
  presets: readonly { id: string; swatch: string }[];
  shapeFamily?: { size: number };
  presetSplitsGeometry?: boolean;
  variants?: { scaleJitter?: number; rotationJitter?: number };
  triangleCount?: number;
}

/** build 产物（InstanceSource 结构子集——鸭子类型消费面，零 src/three import） */
export interface VehicleSourceLike {
  geometry: {
    computeBoundingBox(): void;
    boundingBox: { min: { x: number; y: number; z: number }; max: { x: number; y: number; z: number } } | null;
    getIndex(): { count: number } | null;
    groups: { materialIndex?: number }[];
    getAttribute(name: 'position'): { count: number; array: ArrayLike<number> } | undefined;
  };
  material: unknown;
}

/** 资产 build 函数签名（params.preset 消费面） */
export type VehicleBuildFn = (params?: { preset?: string }) => VehicleSourceLike;

/** Spec 承重带（米；ε 为前端件/后视镜微出容差，由资产侧定档） */
export interface VehicleBboxBand {
  length: [number, number];
  width: [number, number];
  height: [number, number];
  epsilon?: number;
}

/** 材质统一为数组形态 */
function materialsOf(source: VehicleSourceLike): { color: { getHexString(): string }; roughness: number; metalness: number }[] {
  return (Array.isArray(source.material) ? source.material : [source.material]) as {
    color: { getHexString(): string };
    roughness: number;
    metalness: number;
  }[];
}

// ═══════════════════════════════════════════════════════════════════
// 粘合工具（构建产物登记与统一 dispose——vitest 生命周期归消费方）
// ═══════════════════════════════════════════════════════════════════

export interface VehicleBuildTracker {
  /** 登记式构建：产物入册后返回（disposeAll 统一清理） */
  build(preset?: string): VehicleSourceLike;
  /** 已登记产物（消费方断言用） */
  readonly sources: readonly VehicleSourceLike[];
  /** 统一 dispose（afterEach 调用；清册） */
  disposeAll(): void;
}

/** 构建跟踪器：登记 + 兜底清理（产物 geometry/material 带 dispose 则调用——鸭子类型可选面） */
export function createVehicleBuildTracker(build: VehicleBuildFn): VehicleBuildTracker {
  const sources: VehicleSourceLike[] = [];
  return {
    build(preset?: string) {
      const source = build(preset === undefined ? undefined : { preset });
      sources.push(source);
      return source;
    },
    get sources() {
      return sources;
    },
    disposeAll() {
      for (const source of sources.splice(0)) {
        (source.geometry as { dispose?(): void }).dispose?.();
        for (const material of new Set(materialsOf(source) as unknown[])) {
          (material as { dispose?(): void }).dispose?.();
        }
      }
    },
  };
}

// ═══════════════════════════════════════════════════════════════════
// ①② 声明面断言（meta 语义——「有卡无形态族」闸门 + 变体纪律）
// ═══════════════════════════════════════════════════════════════════

/**
 * 「有卡无形态族」闸门（D50）：presets 声明必须伴随 shapeFamily 单槽声明——
 * resolvePoolKey / ProceduralSourceCache 均以 shapeFamily 为 seed/preset 声明面
 * （缺此声明 → 池键无卡段同桶 + build 收不到 preset，色卡静默失效——锥/伞/轿车/
 * 行人先例链）；车辆族变体 = 色卡而非形态槽（presetSplitsGeometry 声明即违背
 * 族语义——D44 #3 跨卡几何共享为车辆结构性前提）。
 */
export function assertSingleSlotCardGate(meta: VehicleMetaLike, label = meta.id): void {
  if (meta.presets.length === 0) throw new Error(`${label}: presets 为空——车辆族卡链必填（车身色卡为族身份面）`);
  if (meta.presets[0]!.id !== 'default') throw new Error(`${label}: presets 首卡须为 default（权重主卡居首——卡序纪律）`);
  if (meta.shapeFamily === undefined) {
    throw new Error(`${label}: presets 声明未伴随 shapeFamily（缺声明 → 池键无卡段同桶 + build 收不到 preset，色卡静默失效——D50 size:1 闸门）`);
  }
  if (meta.shapeFamily.size !== 1) {
    throw new Error(`${label}: shapeFamily.size = ${meta.shapeFamily.size}，车辆族须单槽 {size:1}（变体 = 色卡而非形态槽）`);
  }
  if (meta.presetSplitsGeometry !== undefined) {
    throw new Error(`${label}: presetSplitsGeometry 已声明——车辆族色不进几何（D44 #3 跨卡共享结构性前提，声明即族语义破坏）`);
  }
}

/** 变体纪律：scaleJitter === 0（比例身份承重——同车型不缩放抖动）+ rotationJitter 全向（停放朝向随机） */
export function assertVariantDiscipline(meta: VehicleMetaLike, label = meta.id): void {
  if (meta.variants?.scaleJitter !== 0) {
    throw new Error(`${label}: variants.scaleJitter = ${meta.variants?.scaleJitter}，车辆族须显式 0（比例是身份承重面——车高/轮径、轴距/车长承重带）`);
  }
  if (meta.variants?.rotationJitter !== 180) {
    throw new Error(`${label}: variants.rotationJitter = ${meta.variants?.rotationJitter}，停放朝向须全向随机（180）`);
  }
}

// ═══════════════════════════════════════════════════════════════════
// ③④⑤ 几何面断言（接地 / Spec 承重带 / 面数账）
// ═══════════════════════════════════════════════════════════════════

/** 轮组接地语义：minY = 0（接地面严格贴地——车轮不悬浮不切入地，vehicle Workflow §Step 1 硬边界） */
export function assertGrounding(source: VehicleSourceLike, label = 'asset'): void {
  source.geometry.computeBoundingBox();
  const bb = source.geometry.boundingBox;
  if (!bb) throw new Error(`${label}: computeBoundingBox 未产出包围盒`);
  if (Math.abs(bb.min.y) > 1e-4) throw new Error(`${label}: minY = ${bb.min.y.toFixed(6)} ≠ 0（轮胎接地语义——不悬浮不切入）`);
  if (bb.max.y <= 0) throw new Error(`${label}: maxY ≤ 0（空几何或倒置）`);
}

/**
 * bbox 落 Spec 承重带（机制面——带值显式入参，唯一来源 = 资产 Spec；ε 容前端
 * 灯组/后视镜微出，由资产侧定档）。错比例即「玩具车」读感——尺寸域承重锁。
 */
export function assertBboxInBand(source: VehicleSourceLike, band: VehicleBboxBand, label = 'asset'): void {
  source.geometry.computeBoundingBox();
  const bb = source.geometry.boundingBox;
  if (!bb) throw new Error(`${label}: computeBoundingBox 未产出包围盒`);
  const eps = band.epsilon ?? 0;
  const length = bb.max.x - bb.min.x;
  const width = bb.max.z - bb.min.z;
  const height = bb.max.y - bb.min.y;
  const dims: [string, number, [number, number]][] = [
    ['长', length, band.length],
    ['宽', width, band.width],
    ['高', height, band.height],
  ];
  for (const [name, actual, [min, max]] of dims) {
    if (actual < min - eps || actual > max + eps) {
      throw new Error(`${label}: 实测${name} ${actual.toFixed(4)} 越出承重带 [${min}, ${max}]（±ε ${eps}）——比例身份失真`);
    }
  }
}

/** 面数账：≤ 预算线（任务书定档）+ meta.triangleCount 与实测同源（跨卡同面数——preset 不换面数） */
export function assertTriangleLedger(
  source: VehicleSourceLike,
  meta: VehicleMetaLike,
  budgetMax: number,
  label = meta.id,
): number {
  const index = source.geometry.getIndex();
  if (!index) throw new Error(`${label}: 几何无 index（非三角化网格）`);
  const triangles = index.count / 3;
  if (triangles > budgetMax) throw new Error(`${label}: 实测 ${triangles} 三角面 > 预算线 ${budgetMax}`);
  if (meta.triangleCount !== triangles) {
    throw new Error(`${label}: meta.triangleCount = ${meta.triangleCount} ≠ 实测 ${triangles}（账目不同源）`);
  }
  return triangles;
}

// ═══════════════════════════════════════════════════════════════════
// ⑥⑦ 结构面断言（分层对齐 / 所有权）
// ═══════════════════════════════════════════════════════════════════

/** 分层对齐：material 数组形态 + groups materialIndex 去重数与材质数逐一对齐（部件→materialIndex 分层表） */
export function assertLayersAligned(source: VehicleSourceLike, expectedGroupCount: number, label = 'asset'): void {
  if (!Array.isArray(source.material)) throw new Error(`${label}: material 非数组形态（车辆族 = 多材质分层合并）`);
  if (source.geometry.groups.length === 0) throw new Error(`${label}: geometry.groups 为空（分层合并结构缺失）`);
  const uniqueIndices = new Set(source.geometry.groups.map((g) => g.materialIndex));
  const materials = materialsOf(source);
  if (materials.length !== uniqueIndices.size) {
    throw new Error(`${label}: 材质数 ${materials.length} ≠ groups materialIndex 去重数 ${uniqueIndices.size}（分层表失配）`);
  }
  if (materials.length !== expectedGroupCount) {
    throw new Error(`${label}: 分层组数 ${materials.length} ≠ 期望 ${expectedGroupCount}（分层表与模块头注释失配）`);
  }
}

/** 所有权语义：两次调用 geometry 与 material 均为新实例（无模块级共享——缓存 dispose 语义前提） */
export function assertOwnershipFreshness(a: VehicleSourceLike, b: VehicleSourceLike, label = 'asset'): void {
  if (b.geometry === a.geometry) throw new Error(`${label}: 两次调用返回同一 geometry（模块级共享——缓存 dispose 会双杀）`);
  const matsA = new Set(materialsOf(a) as unknown[]);
  for (const material of materialsOf(b)) {
    if (matsA.has(material)) throw new Error(`${label}: 两次调用共享 material 实例（模块级共享）`);
  }
}

// ═══════════════════════════════════════════════════════════════════
// ⑧ 契约纪律断言（VehicleShapeProfile——结构 + 冗余守护）
// ═══════════════════════════════════════════════════════════════════

/** 收集对象全部叶子数值（结构遍历——契约叶子零非数值面） */
export function leafNumbers(value: unknown, path = ''): [string, number][] {
  if (typeof value === 'number') return [[path, value]];
  if (typeof value === 'object' && value !== null) {
    return Object.entries(value).flatMap(([k, v]) => leafNumbers(v, path ? `${path}.${k}` : k));
  }
  throw new Error(`契约叶子非数值: ${path}`);
}

/**
 * VehicleShapeProfile 契约纪律：全叶子有限正数 + 期望字段数（转正期契约结构锁——
 * 字段增删即红）+ 悬置互恰（frontOverhang + wheelbase + rearOverhang = length）
 * + 三段比和为 1（hoodRatio + cabinRatio + trunkRatio）——双描述冗余参数的
 * 构建期守护在资产侧 throw，本面为其测试镜像（mutation 判别力覆盖）。
 */
export function assertProfileContract(profile: object, expectedLeafCount: number, label = 'profile'): void {
  const flat = profile as Record<string, number>; // 全叶子数值断言后收窄（leafNumbers 先行遍历）
  const leaves = leafNumbers(profile);
  if (leaves.length !== expectedLeafCount) {
    throw new Error(`${label}: 契约叶子数 ${leaves.length} ≠ 期望 ${expectedLeafCount}（契约结构变更须同步本断言期望值——结构锁）`);
  }
  for (const [path, value] of leaves) {
    if (!Number.isFinite(value) || value <= 0) throw new Error(`${label}.${path} = ${value}（应为有限正数）`);
  }
  if (Math.abs(flat.frontOverhang! + flat.wheelbase! + flat.rearOverhang! - flat.length!) > 1e-6) {
    throw new Error(`${label}: 前悬 + 轴距 + 后悬 ≠ 车长（悬置冗余失配——比例身份失真）`);
  }
  if (Math.abs(flat.hoodRatio! + flat.cabinRatio! + flat.trunkRatio! - 1) > 1e-6) {
    throw new Error(`${label}: 三段比之和 ≠ 1（三厢/单厢分段失配）`);
  }
}

// ═══════════════════════════════════════════════════════════════════
// ⑨ 色卡链断言（车变轮不变——D44 #1 车辆移植 + D50 消费面全套）
// ═══════════════════════════════════════════════════════════════════

/** 跨卡 geometry 逐位同构（position 逐元素相等 / 同面数 / 同分组结构——preset 不得改几何） */
export function assertGeometriesBitwiseIdentical(a: VehicleSourceLike, b: VehicleSourceLike, label = 'asset'): void {
  const ia = a.geometry.getIndex();
  const ib = b.geometry.getIndex();
  if (!ia || !ib) throw new Error(`${label}: 几何无 index`);
  if (ib.count !== ia.count) throw new Error(`${label}: 跨卡 index.count ${ib.count} ≠ ${ia.count}（preset 改面数）`);
  if (b.geometry.groups.length !== a.geometry.groups.length) throw new Error(`${label}: 跨卡 groups 数不一致（preset 改分组）`);
  const pa = a.geometry.getAttribute('position');
  const pb = b.geometry.getAttribute('position');
  if (!pa || !pb) throw new Error(`${label}: position 属性缺失`);
  if (pb.count !== pa.count) throw new Error(`${label}: 跨卡顶点数不一致`);
  for (let i = 0; i < pa.count * 3; i++) {
    if (pa.array[i] !== pb.array[i]) {
      throw new Error(`${label}: 跨卡 position 第 ${i} 元素不等（preset 不得改几何——position 跨卡逐元素相等）`);
    }
  }
}

/**
 * 车变轮不变色卡链全套（消费面断言——逐卡构建对账）：
 * - 缺省路径 = 显式 default 卡逐位一致（build() 无参与 {preset:'default'} 同产物语义）；
 * - 逐卡色锚对账（anchors = 卡锚表，default 键居首——与 meta.presets id 序一致）；
 * - 跨卡 geometry 逐位同构（assertGeometriesBitwiseIdentical）；
 * - 材质面唯一差异 = paintIndex 组车漆（其余组跨卡 color/roughness/metalness 逐位相同）；
 * - 未知卡防御归默认卡（build 防御面只认本资产卡集）；
 * - swatch 与构建车漆色同源（#hex 相等）+ presets id 序 = anchors 键序。
 */
export function assertPaintCardChain(
  tracker: VehicleBuildTracker,
  meta: VehicleMetaLike,
  anchors: Record<string, string>,
  paintIndex = 0,
  label = meta.id,
): void {
  const ids = Object.keys(anchors);
  if (ids[0] !== 'default') throw new Error(`${label}: 卡锚表首键须为 default（权重主卡居首）`);
  // 缺省路径 = 显式 default（车漆组色逐位一致）
  const implicit = materialsOf(tracker.build());
  const explicit = materialsOf(tracker.build('default'));
  if (implicit[paintIndex]!.color.getHexString() !== anchors.default) {
    throw new Error(`${label}: 缺省路径车漆 ${implicit[paintIndex]!.color.getHexString()} ≠ default 锚 ${anchors.default}`);
  }
  if (explicit[paintIndex]!.color.getHexString() !== anchors.default) {
    throw new Error(`${label}: 显式 default 车漆 ${explicit[paintIndex]!.color.getHexString()} ≠ 锚 ${anchors.default}`);
  }
  // 逐卡色锚 + 跨卡同构 + 唯一差异面
  const base = tracker.build('default');
  for (const [card, hex] of Object.entries(anchors)) {
    const source = tracker.build(card);
    const materials = materialsOf(source);
    if (materials[paintIndex]!.color.getHexString() !== hex) {
      throw new Error(`${label}: 卡 ${card} 车漆 ${materials[paintIndex]!.color.getHexString()} ≠ 锚 ${hex}`);
    }
    assertGeometriesBitwiseIdentical(base, source, `${label}[${card}]`);
    const baseMaterials = materialsOf(base);
    for (let i = 0; i < baseMaterials.length; i++) {
      if (i === paintIndex) continue;
      if (materials[i]!.color.getHexString() !== baseMaterials[i]!.color.getHexString()) {
        throw new Error(`${label}: 卡 ${card} 第 ${i} 组 color 跨卡漂移（车变轮不变——唯一差异面 = 第 ${paintIndex} 组车漆）`);
      }
      if (materials[i]!.roughness !== baseMaterials[i]!.roughness || materials[i]!.metalness !== baseMaterials[i]!.metalness) {
        throw new Error(`${label}: 卡 ${card} 第 ${i} 组 roughness/metalness 跨卡漂移`);
      }
    }
    // swatch 同源（#hex）
    const preset = meta.presets.find((p) => p.id === card);
    if (preset === undefined) throw new Error(`${label}: meta.presets 缺卡 ${card}`);
    if (preset.swatch !== `#${hex}`) throw new Error(`${label}: 卡 ${card} swatch ${preset.swatch} ≠ 构建车漆 #${hex}（swatch 与卡值同源）`);
  }
  // 未知卡防御归默认
  const unknown = materialsOf(tracker.build('nonexistent-card'));
  if (unknown[paintIndex]!.color.getHexString() !== anchors.default) {
    throw new Error(`${label}: 未知卡未归默认卡（build 防御面只认本资产卡集）`);
  }
  // presets id 序 = 卡锚键序
  const metaIds = meta.presets.map((p) => p.id);
  if (metaIds.join(',') !== ids.join(',')) {
    throw new Error(`${label}: meta.presets id 序 [${metaIds.join(',')}] ≠ 卡锚键序 [${ids.join(',')}]`);
  }
}
