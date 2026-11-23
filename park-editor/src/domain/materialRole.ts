/**
 * 材质角色词汇表（2026-11-20 裁定「MATERIAL_ROLES 单源」的物理载体）：
 *
 * 裁定把单源锚在 `domain/generation.ts`（由其 re-export 作为全链路消费入口）；
 * 常量本体放在本零依赖叶子模块，是因为查看器导出 ZIP 会把
 * `src/assets/materialRegistry.ts` 源码原样打入独立查看器工程（其闭包禁止
 * 携带设计源 `domain/project.ts`，而 `domain/generation.ts` 的请求类型
 * import 它）——描述符要「编译期消费单源」就必须有一个 ZIP 闭包可携带的
 * 定义点。两个入口、一份定义：新增 Role 只改这里，生成/缓存/序列化/加载/
 * 渲染链路随即由编译期强制一致（未消费新 Role 的链路要么类型不匹配、要么
 * 校验器拒绝）。
 *
 * 现有角色：soil/border/paving/curb/plant（阶段 1）；Task 4 扩展
 * grass/water/waterShore；Task 7 扩展 wall（实体围墙/铁艺围栏共用角色，
 * preset 随行驱动材质视觉）；Task 8 扩展 hedge（连续修剪绿篱体——内膛＋
 * 叶卡两材质组，卡视觉复用冬青卫矛 clipped 材质）；Task 11 扩展
 * parkingMark（停车标线白漆——薄漆条几何，seed 噪声随行）。
 */
export const MATERIAL_ROLES = {
  soil: 'soil',
  border: 'border',
  paving: 'paving',
  curb: 'curb',
  plant: 'plant',
  grass: 'grass',
  water: 'water',
  waterShore: 'waterShore',
  wall: 'wall',
  hedge: 'hedge',
  parkingMark: 'parkingMark',
} as const;

export type MaterialRole = keyof typeof MATERIAL_ROLES;

/** 成员清单（自单源派生）：校验器与测试消费，不另立第二份清单。 */
export const MATERIAL_ROLE_NAMES: readonly MaterialRole[] =
  Object.keys(MATERIAL_ROLES) as MaterialRole[];
