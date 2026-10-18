/**
 * runtime/procedural/tree/shared/cardEmit —— 叶/花卡发射器与卡角色判定共享层
 * （T032 阶段二 Step A：32 份物种 Geometry 文件复制收敛，DECISIONS D49 第 1/4 条）。
 *
 * 清册结论——emitCard/emitShellCard 变体群按 **uv 契约与锚定语义** 分立导出（真逻辑
 * 差异禁肉眼合并；跨变体统一会改变 uv 位模式、破坏材质域路由与既有数值锚）：
 *   - emitCard（花木族 7 文件同构）：u = 逐卡相位 phase（六顶点同值——族内花/叶卡
 *     「逐卡相位」契约），rand 宿主 = 同一 phase 值；
 *   - emitCardSpatial（灌木族 6 文件：5 文件同构 + euonymus 以 uPhase=false 消费）：
 *     u = 卡内横向空间坐标（U_SPATIAL_LAYOUT [0,1,1,0,1,0]——osmanthus 修复轮冻结
 *     契约）或逐卡相位（uPhase=true 的花卡；观花五资产 T014.10R Step 2→3b-2 起换为
 *     卡心横向锚 s_c——见 emitCardSpatial 文档注释），rand 宿主 = cardRand；
 *   - emitShellCard（内联顶点族 14 文件）：bend = hw 家族公式（根 0.12·hw / 尖
 *     0.52+0.44·hw）；ratio/v 域参数化吸收 6 个宽度比常量变体与 cedrus 双帧域
 *     [2,3]（7 文件 ratio=1、v∈[0,1] 原样）；
 *   - emitShellCardBend（针叶族 4 文件）：bend 由调用方传入（bendTip = bendRoot+
 *     0.28 末级跨度公式）——与 hw 公式族真差异，独立导出；
 *   - emitPhaseShellCard（花木族 7 文件逐字节同）：ratio/v 域参数化，委托 emitCard；
 *   - emitShellCardCentered（hibiscus/nandina/rosa 3 文件逐字节同 + v 域参数化）：
 *     簇心竖向居中锚定（壳卡吞并簇半径的竖向平衡位），委托 emitCardSpatial。
 *
 * 未收敛记档（见最终报告）：conifer 结构卡 emitCard 四变体（FoliageCard/NeedleCard/
 * 三帧域/FeatherCard——卡结构与双帧/三帧 uv 域各异）、micromalus petal 卡、
 * euonymus/pittosporum 非居中委托壳卡、viburnum uPhase 透传壳卡（≤2 文件/变体，
 * 委托目标各异——按「先有真实消费者再提炼」纪律留物种文件）。
 * roleOf：花木族 6 文件逐字节同（三段角色判定）；lagerstroemia/osmanthus 为真变体
 * （q 分层/双段判定）保留本地——CardRole/ROLE_SALT 上移供其复用。
 * 行为保持：各函数体与收敛前逐字节等价（参数化点均为零行为差改写）。
 */
import * as THREE from 'three';
import { UP, posHash } from './treeGeometryMath';

/** 卡角色（花木族双形卡的三态判定——posHash 确定性分派，零 rng） */
export type CardRole = 'flower' | 'leaf' | 'bare';

/** roleOf 判定盐（posHash 分通道） */
export const ROLE_SALT = 31.7;

/** 位置确定性卡角色判定（flower/leaf/bare 三段——posHash 分通道，零 rng） */
export function roleOf(center: THREE.Vector3, flowerFraction: number, leafFraction: number): CardRole {
  const h = posHash(center.x, center.y, center.z, ROLE_SALT);
  if (h < flowerFraction) return 'flower';
  if (h < flowerFraction + leafFraction) return 'leaf';
  return 'bare';
}

/**
 * 单卡发射（花木族相位卡，6 顶点 2 tri 四边形；根边 → 尖边）。uv 契约：u = 逐卡相位
 * phase（六顶点同值——花/叶卡的相位域消费面）、v = 沿卡长轴根 → 尖（vBase → vTip，
 * 调用方传域常量）；aLeafRand = 同一 phase 值；aBend 根→尖非降（根 0.12·hw / 尖
 * 0.52+0.44·hw——树顶卡 > 树底卡，家族公式）。
 */
export function emitCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  rand: number[],
  bend: number[],
  r0: THREE.Vector3,
  r1: THREE.Vector3,
  t0: THREE.Vector3,
  t1: THREE.Vector3,
  normal: THREE.Vector3,
  phase: number,
  vBase: number,
  vTip: number,
  hw: number,
): void {
  const bendRoot = 0.12 * hw; // 根边（挂枝端语义）≈ 0
  const bendTip = 0.52 + 0.44 * hw; // 尖边大；树顶卡 > 树底卡（家族公式）
  const verts: [THREE.Vector3, number, number, number][] = [
    [r0, phase, vBase, bendRoot],
    [r1, phase, vBase, bendRoot],
    [t1, phase, vTip, bendTip],
    [r0, phase, vBase, bendRoot],
    [t1, phase, vTip, bendTip],
    [t0, phase, vTip, bendTip],
  ];
  for (const [v, u, vv, b] of verts) {
    pos.push(v.x, v.y, v.z);
    nrm.push(normal.x, normal.y, normal.z);
    uv.push(u, vv);
    rand.push(phase);
    bend.push(b);
  }
}

/** 卡内横向空间坐标布局（u = 0/1 的六顶点位形——左缘 0 / 右缘 1、根边与尖边同映射；
 *  osmanthus 修复轮冻结的族内叶卡契约） */
export const U_SPATIAL_LAYOUT = [0, 1, 1, 0, 1, 0] as const;

/**
 * 单卡发射（灌木族空间卡，6 顶点 2 tri 四边形；根边 → 尖边）。uv 契约：uPhase=false
 * （叶卡）→ u = 卡内横向空间坐标（U_SPATIAL_LAYOUT——材质 SDF 横向包络 |u−0.5|
 * 直接消费零重建）；uPhase=true（花卡）→ u = cardRand；v = vBase → vTip
 * （调用方传域常量）；aLeafRand = cardRand（逐卡相位/变奏宿主）；aBend 同家族公式。
 *
 * **uPhase=true 的 cardRand 语义演化记档（T014.10R Step 2 gardenia 首例 →
 * Step 3b-2 观花族铺开完成：rosa/rhododendron/hibiscus/camellia 四资产同判换源）**：
 * cardRand 原为 [0,1) 逐卡随机相位（花木族花卡契约）；观花五资产（gardenia/rosa/
 * rhododendron/hibiscus/camellia）花卡换源为**卡心横向锚 s_c = dot(placement.pos,
 * placement.w) / 花卡宽域中值**（signed 实数——SDF 朵位锚定卡 uv 中心，与材质
 * fSpread 重建轴逐位同向〔Step 3b-2 右手基〕）。
 * aLeafRand 与 uv.u 仍同值双消费（变奏 hash 源 + 风颤相位宿主均 hash 式安全）；
 * 深度材质花卡域 rand 守卫取 abs 判零（皮组 ≡0 双守卫语义保持）。emitCard 本体
 * 与本函数零改动——语义升级只在调用侧传参。
 */
export function emitCardSpatial(
  pos: number[],
  nrm: number[],
  uv: number[],
  rand: number[],
  bend: number[],
  r0: THREE.Vector3,
  r1: THREE.Vector3,
  t0: THREE.Vector3,
  t1: THREE.Vector3,
  normal: THREE.Vector3,
  cardRand: number,
  uPhase: boolean,
  vBase: number,
  vTip: number,
  hw: number,
): void {
  const bendRoot = 0.12 * hw; // 根边（簇内节位端语义）≈ 0
  const bendTip = 0.52 + 0.44 * hw; // 尖边大；丛顶卡 > 丛底卡（家族公式）
  const verts: [THREE.Vector3, number, number, number][] = [
    [r0, uPhase ? cardRand : U_SPATIAL_LAYOUT[0], vBase, bendRoot],
    [r1, uPhase ? cardRand : U_SPATIAL_LAYOUT[1], vBase, bendRoot],
    [t1, uPhase ? cardRand : U_SPATIAL_LAYOUT[2], vTip, bendTip],
    [r0, uPhase ? cardRand : U_SPATIAL_LAYOUT[3], vBase, bendRoot],
    [t1, uPhase ? cardRand : U_SPATIAL_LAYOUT[4], vTip, bendTip],
    [t0, uPhase ? cardRand : U_SPATIAL_LAYOUT[5], vTip, bendTip],
  ];
  for (const [v, u, vv, bb] of verts) {
    pos.push(v.x, v.y, v.z);
    nrm.push(normal.x, normal.y, normal.z);
    uv.push(u, vv);
    rand.push(cardRand);
    bend.push(bb);
  }
}

/**
 * Low 壳卡发射（内联顶点族——hw 家族 bend 公式）：簇心交叉竖卡——宽轴 w × 宽半幅 =
 * half × ratio（卡语言比例，调用方传物种常量；1 = 半幅即宽）、高轴 UP × 半幅；六顶点
 * 卡 / u ∈ {0,1}（根边与尖边同映射）/ v = vBase → vTip（调用方传域常量）/ aLeafRand
 * = cardRand；aBend 与 High 烘焙卡同公式（同常数）；卡面法线 = w × UP（水平——竖卡
 * 双面读向）。
 */
export function emitShellCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  rand: number[],
  bend: number[],
  center: THREE.Vector3,
  w: THREE.Vector3,
  half: number,
  ratio: number,
  vBase: number,
  vTip: number,
  cardRand: number,
  hw: number,
): void {
  const bendRoot = 0.12 * hw; // 根边（簇挂枝端语义）≈ 0
  const bendTip = 0.52 + 0.44 * hw; // 尖边大；树顶簇 > 树底簇（同 High 公式）
  const halfW = half * ratio; // 卡语言比例延续（宽轴）
  const r0 = center.clone().addScaledVector(w, -halfW);
  const r1 = center.clone().addScaledVector(w, halfW);
  const t0 = r0.clone().addScaledVector(UP, half);
  const t1 = r1.clone().addScaledVector(UP, half);
  const n = w.clone().cross(UP).normalize();
  const verts: [THREE.Vector3, number, number, number][] = [
    [r0, 0, vBase, bendRoot],
    [r1, 1, vBase, bendRoot],
    [t1, 1, vTip, bendTip],
    [r0, 0, vBase, bendRoot],
    [t1, 1, vTip, bendTip],
    [t0, 0, vTip, bendTip],
  ];
  for (const [v, u, vv, b] of verts) {
    pos.push(v.x, v.y, v.z);
    nrm.push(n.x, n.y, n.z);
    uv.push(u, vv);
    rand.push(cardRand);
    bend.push(b);
  }
}

/**
 * Low 壳卡发射（针叶族——调用方传入 bendRoot）：bendTip = bendRoot + 0.28（末级跨度
 * lf 1.0——与 High L5 尖边跨度同常数）；宽半幅 = half（ratio 恒 1 族内无变体）；u ∈
 * {0,1}；v = vBase → vTip（调用方传卡域常量——绳/羽叶/莲座帧域各异）；aLeafRand =
 * cardRand；卡面法线 = w × UP。
 */
export function emitShellCardBend(
  pos: number[],
  nrm: number[],
  uv: number[],
  rand: number[],
  bend: number[],
  center: THREE.Vector3,
  w: THREE.Vector3,
  half: number,
  vBase: number,
  vTip: number,
  cardRand: number,
  bendRoot: number,
): void {
  const bendTip = bendRoot + 0.28; // 末级跨度（lf 1.0——与 High L5 尖边跨度同常数）
  const r0 = center.clone().addScaledVector(w, -half);
  const r1 = center.clone().addScaledVector(w, half);
  const t0 = r0.clone().addScaledVector(UP, half);
  const t1 = r1.clone().addScaledVector(UP, half);
  const n = w.clone().cross(UP).normalize();
  const verts: [THREE.Vector3, number, number, number][] = [
    [r0, 0, vBase, bendRoot],
    [r1, 1, vBase, bendRoot],
    [t1, 1, vTip, bendTip],
    [r0, 0, vBase, bendRoot],
    [t1, 1, vTip, bendTip],
    [t0, 0, vTip, bendTip],
  ];
  for (const [v, u, vv, b] of verts) {
    pos.push(v.x, v.y, v.z);
    nrm.push(n.x, n.y, n.z);
    uv.push(u, vv);
    rand.push(cardRand);
    bend.push(b);
  }
}

/**
 * Low 壳卡发射（花木族——委托 emitCard 相位卡）：宽半幅 = half × ratio、高轴 UP ×
 * 半幅、簇心锚定；u = cardRand 相位、v = vBase → vTip（调用方传域常量——花/叶壳随
 * 卡语言走）；aBend 同家族公式（hw 冠内高度权重）；卡面法线 = w × UP。
 */
export function emitPhaseShellCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  rand: number[],
  bend: number[],
  center: THREE.Vector3,
  w: THREE.Vector3,
  half: number,
  ratio: number,
  cardRand: number,
  hw: number,
  vBase: number,
  vTip: number,
): void {
  const halfW = half * ratio; // 卡语言比例延续（宽轴）
  const r0 = center.clone().addScaledVector(w, -halfW);
  const r1 = center.clone().addScaledVector(w, halfW);
  const t0 = r0.clone().addScaledVector(UP, half);
  const t1 = r1.clone().addScaledVector(UP, half);
  const n = w.clone().cross(UP).normalize();
  emitCard(pos, nrm, uv, rand, bend, r0, r1, t0, t1, n, cardRand, vBase, vTip, hw);
}

/**
 * Low 壳卡发射（灌木居中族——簇心竖向居中锚定后委托 emitCardSpatial 空间卡）：基座
 * = 簇心 − UP×half×0.5（竖向居中——壳卡半幅吞并簇半径的竖向平衡位）；宽半幅 =
 * half × ratio；uPhase 恒 false（叶卡横向空间坐标）；v = vBase → vTip（调用方传
 * 物种 LEAF 域常量）；aBend 同家族公式；卡面法线 = w × UP。
 */
export function emitShellCardCentered(
  pos: number[],
  nrm: number[],
  uv: number[],
  rand: number[],
  bend: number[],
  center: THREE.Vector3,
  w: THREE.Vector3,
  half: number,
  ratio: number,
  cardRand: number,
  vBase: number,
  vTip: number,
  hw: number,
): void {
  const halfW = half * ratio; // 卡语言比例延续（宽轴）
  const base = center.clone().addScaledVector(UP, -half * 0.5); // 竖向居中锚定
  const r0 = base.clone().addScaledVector(w, -halfW);
  const r1 = base.clone().addScaledVector(w, halfW);
  const t0 = r0.clone().addScaledVector(UP, half);
  const t1 = r1.clone().addScaledVector(UP, half);
  const n = w.clone().cross(UP).normalize();
  emitCardSpatial(pos, nrm, uv, rand, bend, r0, r1, t0, t1, n, cardRand, false, vBase, vTip, hw);
}
