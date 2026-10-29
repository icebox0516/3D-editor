/**
 * runtime/procedural/assets/asset_people_walking.asset —— 程序化人物资产：
 * 便装行人·行走瞬间静止帧（T026.2，人物域首例组）。
 *
 * 职责：园区中距人群语义填充的静态低模人形——便装行人行走帧（女 P50 身高锚
 *      1.570m；与男锚 1.678 的入口间覆盖 = 女/男身高比 0.936 ∈ 0.93–0.94
 *      承重带 Spec §2.1）；分件几何与姿态求解共享 people/ 生成器；原点 =
 *      支撑足底触地（y=0 严格——左〔前〕腿支撑平足贴地，右〔后〕腿蹬离可离地
 *      ——行走帧摆动足离地为姿态真值非悬浮缺陷）；人物面朝 +Z（行进向）。
 * 姿态定档（Spec §3.2/§3.3 走姿关节角带，逐角引注在 WALKING_POSE 行内，
 *      peopleConfigs 单源）：左腿前迈支撑（髋屈 30° / 膝屈 12° 近伸直 / 平足）
 *      + 右腿后蹬离地（髋后伸 15° / 膝屈 32° / 趾离地）+ 对侧臂腿协调（右臂
 *      前摆 30° / 左臂后摆 12°）+ 肘自然屈 28–38° + 躯干微前倾 3°；步长解
 *      ≈0.44H ∈ 0.30–0.45H 带（tests 以求解器实测锁）。行走帧 bbox 高 ≈
 *      0.96H（步态降高——支撑链前倾的几何事实，非失真；tests 落带锁）。
 * 男女比例差承载：FEMALE_PROFILE 肩宽比 25.29% / 髋宽比 20.19%（女髋比高于
 *      男——剪影性别差异主承载，Spec §2.3）；bbox 宽 = 最大肩宽 0.397m。
 * 材质分层表：与 asset_people_standing 全同（casual 5 层——共享生成器分层表，
 *      people/peopleBodyGeometry.ts 模块头）。
 * 色卡消费：便装六卡与 standing 共享（CASUAL_UPPER_PRESETS 单源）——衣变体
 *      不变（0 组上装唯一随卡变层）；default = 深藏青。
 * 面数账目（实测，T026.2 探针——主代理定档线 ≤2500，工程记录口径）：
 *      976 三角面 / 1050 顶点（与 standing 同构——姿态只改关节位不改分件拓
 *      扑；六卡同几何）；包围盒高 1.494（= 0.952H 行走帧步态降高——前支撑
 *      链前倾的几何事实，非失真）/ 宽 0.397（= 女最大肩宽 0.2529×1.570 精确
 *      命中）/ 纵深 0.966（步幅纵深主导——max(X,Z) 口径取 Z）/ minY = 0
 *      （前支撑足底——后蹬离足趾尖离地 ~1.5cm、足心 ~3.5cm）。
 * 边界：同 asset_people_standing（new 全部资源 / jitter 不进 build / 单槽
 *      闸门 / 忽略 seed·level）；T005 行走动画联动位保留——姿态表为静态帧
 *      参数位，动画 Runtime 在其上叠加时变（people Workflow §2 分裂反查同则，
 *      声明不丢失）。
 */
import { DEFAULT_COLOR_PRESET_ID, type ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { CASUAL_UPPER_PRESETS, FEMALE_PROFILE, WALKING_POSE } from '../people/peopleConfigs';
import { buildPeopleFigureGeometry } from '../people/peopleBodyGeometry';
import { createPeopleMaterials } from '../people/peopleMaterials';

export const meta: ProceduralAssetMeta = {
  id: 'asset_people_walking',
  name: '行人·行走',
  category: 'character',
  tags: ['人物', '行人', '行走', '步行'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  variants: { scaleJitter: 0, rotationJitter: 180, hueJitter: 3 }, // 比例身份承重 = 不缩放抖动；朝向随机 + 布面色差微漂
  taxonomy: { category: 'character', family: 'people' }, // 人物族（T026.2 人物域首例组）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: '深藏青', swatch: '#2a3548' }, // 便装六卡与 standing 共享（peopleConfigs 单源）
    { id: 'black', label: '黑', swatch: '#1c1f24' },
    { id: 'white', label: '白', swatch: '#e8eaec' },
    { id: 'gray', label: '中灰', swatch: '#8c939b' },
    { id: 'khaki', label: '卡其米', swatch: '#b5a48a' },
    { id: 'blue', label: '低饱和蓝', swatch: '#4a5e78' },
  ],
  // 单槽形态族（变体 = 服装色卡而非姿态槽——姿态/身份 = 多资产 id 双轴分离，
  // people Workflow §Step 1）：seed/preset 参数化构建路径声明闸门（轿车先例同语义）。
  shapeFamily: { size: 1 },
  proceduralProfile: { heightRange: { min: 1.49, max: 1.49 }, widthRange: { min: 0.97, max: 0.97 } }, // 细模包围盒实测（T026.2 探针：h 1.4944〔0.952H 步态降高〕/ w 0.9656〔步幅纵深主导——max(X,Z) 口径取 Z〕）
  triangleCount: 976, // 实测（≤2500 线；六卡同几何）
};

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.preset = 服装卡 id：未知卡一律默认卡（缺省路径逐位一致——衣变体不变）
  const card = params?.preset ?? DEFAULT_COLOR_PRESET_ID;
  const upperColor = CASUAL_UPPER_PRESETS[card] ?? CASUAL_UPPER_PRESETS[DEFAULT_COLOR_PRESET_ID];
  return {
    geometry: buildPeopleFigureGeometry(FEMALE_PROFILE, WALKING_POSE, 'casual'),
    material: createPeopleMaterials(upperColor, 'casual'),
  };
}
