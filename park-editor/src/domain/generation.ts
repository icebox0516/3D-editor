import type { AssetInstance, ParkPath, Region } from './project';
import { PROCEDURAL_LEVEL_ORDER, type ProceduralLevel } from '../assets/types';
import type { MaterialRole } from './materialRole';

/**
 * 材质角色单源（2026-11-20 裁定）：`GeneratedArtifact.role`、materialRegistry
 * 描述符、manifest v2 与全部生成器只消费本入口；生成器禁止自定义材质角色
 * 字面量（新增 Role 只扩 `domain/materialRole.ts`，链条编译期强制一致）。
 */
export { MATERIAL_ROLES, MATERIAL_ROLE_NAMES } from './materialRole';
export type { MaterialRole } from './materialRole';

export type OwnerRef = { kind: 'region' | 'path-network' | 'asset'; id: string };
export type TypedArrayData = Float32Array | Uint16Array | Uint32Array;
export interface GeometryData {
  attributes: Record<string, { array: TypedArrayData; itemSize: number }>;
  index?: Uint32Array;
  groups: Array<{ start: number; count: number; materialIndex: number }>;
  bounds: { min: [number, number, number]; max: [number, number, number] };
}
/**
 * 多档 LOD＝同一设计对象的不同表现（2026-11-20 裁定）：单 Artifact、单缓存
 * 条目、单实例源——档位几何表 `lods` 按 ProceduralLevel 寻址，仅资产实例类
 * artifact 携带；表面/构造类维持单 `geometry`（两者互斥）。多档 artifact 不设
 * 语义不明的单一 `level` 标量（`level` 标量仅保留于材质描述符与资产目录声明
 * 面）；`lods` 只记录实际包含的档位，缺失不冒充（无「待补齐」承诺语义）。
 */
export interface GeneratedArtifact {
  id: string;
  role: MaterialRole;
  /** 表面/构造类 artifact 的单一几何（与 lods 互斥）。 */
  geometry?: GeometryData;
  /** 多档实例类 artifact 的按档几何表（按 ProceduralLevel 寻址）。 */
  lods?: Partial<Record<ProceduralLevel, GeometryData>>;
  /** 与 AssetInstance.assetId 同型：开放字符串（资产 id 域真相源在 src/assets）。 */
  assetId?: string;
  preset?: string;
  /**
   * 实例类 artifact 的形态 seed（与 AssetInstance.seed 同型，Task 12）：脱离
   * 枚举据此为独立资产保留同一形态身份（assetId/preset/seed ⇒ 同几何）。
   */
  seed?: number;
  instances?: Float32Array;
  /**
   * 散布产物标记（Task 3 Step 4 分块接线）：花坛等成片散布的实例表 artifact
   * 置 true——generationController 据此组块、sceneReconciler 经 InstancedPool
   * 建 InstancedMesh（块级裁剪与 LOD 切档）；独立资产 artifact 不置（逐个
   * Mesh，位置由主线程设计源投影）。快照 v2（Task 3 Step 7）按此标记携带分块。
   */
  scatter?: boolean;
}

/** 单几何 artifact（表面/构造类，或单档直建消费面）：几何必有、无 lods 表。 */
export type SingleGeometryArtifact = GeneratedArtifact & { geometry: GeometryData };
interface RequestBase {
  taskId: string;
  owner: OwnerRef;
  sourceRevision: number;
}
export type GenerateRequest = RequestBase & (
  /**
   * 区域生成（Task 4 注册表派发）：取代阶段 1 花坛专用操作——类别到 builder
   * 的路由由 `generation/regionCatalog` 注册表决定，Worker 端按注册表构建；
   * 未注册类别在主线程守卫处已被拦截（中性轮廓，不提交 Worker）。
   */
  | { operation: 'region'; region: Region }
  | { operation: 'road-network'; paths: ParkPath[] }
  /**
   * 围墙生成（Task 7）：wall 类别路径逐条独立 owner（`path-network:wall:<id>`），
   * 不参与路网——道路网络请求只携带 road 类别路径；Worker 端按预设构建
   * 实体围墙（基础＋连续墙身＋压顶）或铁艺围栏（按柱距立柱＋重复栏板模块）。
   */
  | { operation: 'wall-path'; path: ParkPath }
  /**
   * 绿篱生成（Task 8）：hedge 类别路径逐条独立 owner
   * （`path-network:hedge:<id>`），不参与路网——道路网络请求只携带 road
   * 类别路径；Worker 端按预设构建连续修剪绿篱体（内膛＋叶卡两材质组）或
   * 有机绿篱带实例表（冬青卫矛双行错位散布，scatter 分块消费）。
   */
  | { operation: 'hedge-path'; path: ParkPath }
  | {
    operation: 'asset';
    asset: AssetInstance;
    /** 请求构建的 LOD 档位（Task 3 LOD 契约）：缺省＝全三档；按资产声明档回退去重。 */
    levels?: ProceduralLevel[];
  }
);
export interface GenerateSuccess extends RequestBase {
  type: 'result';
  artifacts: GeneratedArtifact[];
  elapsedMs: number;
}
export interface GenerateFailure extends RequestBase {
  type: 'error';
  message: string;
}

/** 就近向较高质量档回退（2026-11-20 裁定）：取 lods 实含档中质量最高的一档，缺档不报错。 */
export function highestAvailableLevel(
  lods: Partial<Record<ProceduralLevel, GeometryData>>,
): ProceduralLevel | undefined {
  for (const level of PROCEDURAL_LEVEL_ORDER) {
    if (lods[level]) return level;
  }
  return undefined;
}

/**
 * 取多档 artifact 的渲染几何与对应档位：lods 取最高实含档（就近向较高质量档
 * 回退），单几何 artifact 原样返回；两者皆空返回 undefined（消费方显式报错）。
 */
export function renderGeometryOf(artifact: GeneratedArtifact): {
  geometry: GeometryData;
  level: ProceduralLevel | undefined;
} | undefined {
  if (artifact.lods) {
    const level = highestAvailableLevel(artifact.lods);
    return level !== undefined ? { geometry: artifact.lods[level]!, level } : undefined;
  }
  return artifact.geometry !== undefined ? { geometry: artifact.geometry, level: undefined } : undefined;
}
