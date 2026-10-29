/**
 * runtime/procedural/assets/asset_people_standing.asset —— 程序化人物资产：
 * 便装行人·站立静止帧（T026.2，人物域首例）。
 *
 * 职责：园区中距人群语义填充的静态低模人形——便装行人站立帧（男 P50 身高锚
 *      1.678m，GB 10000-88 立姿协议姿态）；分件几何与姿态求解共享 people/
 *      生成器（peopleBodyGeometry + peopleSkeleton + peopleConfigs——本入口
 *      只做身份定档与 preset 路由）；原点 = 足底触地中心（y=0 = 支撑足底，
 *      人物面朝 +Z）。面部留白（写实低模风格档真值——不做个体人像/人脸识别
 *      语义，Spec §5 伦理边界）。
 * 尺寸定档（Spec @1.0 §2/§3，推导链全在 people/peopleConfigs.ts 模块头）：
 *      男 P50 身高 1.678（承重带 P5–P95 1.58–1.78 的中位锚；分布带不进 build
 *      ——变体 jitter 不进 build 纪律，比例身份承重 = scaleJitter 0 显式声明）；
 *      头身比 7.5（身份带 7–8）；肩宽比 25.69%（男）+ 髋宽比 18.24%（男）——
 *      bbox 宽 = 最大肩宽 0.431m（剪影肩宽锚，Spec §2.3 承重）。
 * 材质分层表（materialIndex → 部件 → 材质；分层表与全部共享推理见
 *      people/peopleBodyGeometry.ts 模块头；纯参数化底材零新配方）：
 *      0 上装（躯干 + 上臂×2 + 前臂×2）—— **preset 消费面（唯一随卡变层）**
 *      1 下装（大腿×2 + 小腿×2）—— 中性深固定
 *      2 肤（头 + 颈 + 掌×2）  3 发  4 鞋（足×2）
 * 色卡消费（便装六卡 = standing / walking 两入口共享 CASUAL_UPPER_PRESETS，
 *      peopleConfigs 单源）：build 消费 params.preset——非本资产六卡一律默认卡
 *      （读侧归一 resolveDeclaredPreset 已兜底一层，build 防御面只认六卡，缺省
 *      路径逐位一致）；只改上装基调底色（衣变体不变——分层划分与几何不随卡变，
 *      D44 #1/#3）。default = 深藏青（街景快筛主导簇 Spec §4.2，中性主导证据）。
 * 面数账目（实测，T026.2 探针——主代理定档线 ≤2500，工程记录口径）：
 *      976 三角面 / 1050 顶点（躯干 loft 224 + 头/发球 336 + 颈 32 + 四肢管
 *      320 + 掌 24 + 足 24 + loft 端盖含内；六卡同几何——preset 不换面数）；
 *      包围盒高 1.678（发顶 = 身高锚；minY = 0 支撑足底）/ 宽 0.431（= 最大
 *      肩宽 0.2569×1.678 剪影锚精确命中——上臂端全径 + 多边形顶点相位补偿）/
 *      纵深 0.334。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方）；变体
 *      （jitter）不进 build（scaleJitter 0 = 比例身份承重〔身高/头身比/肩髋比
 *      锚，同轿车逻辑〕；rotationJitter 180 = 朝向随机；hueJitter 3 = 布面色差
 *      微漂）；单槽形态族（变体 = 服装色卡而非形态槽）——seed/preset 参数化构建
 *      路径声明闸门（shapeFamily 缺声明 → 池键无卡段同桶 + build 收不到
 *      preset，色卡静默失效——锥/伞/轿车先例）；build 忽略 seed/level（单槽
 *      单档确定性直构，缺省单档 = lod-spec §2.2 最小化）。
 */
import { DEFAULT_COLOR_PRESET_ID, type ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { CASUAL_UPPER_PRESETS, MALE_PROFILE, STANDING_POSE } from '../people/peopleConfigs';
import { buildPeopleFigureGeometry } from '../people/peopleBodyGeometry';
import { createPeopleMaterials } from '../people/peopleMaterials';

export const meta: ProceduralAssetMeta = {
  id: 'asset_people_standing',
  name: '行人·站立',
  category: 'character',
  tags: ['人物', '行人', '站立', 'people'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  variants: { scaleJitter: 0, rotationJitter: 180, hueJitter: 3 }, // 比例身份承重 = 不缩放抖动（同轿车 scaleJitter 0 逻辑）；朝向随机 + 布面色差微漂
  taxonomy: { category: 'character', family: 'people' }, // 人物族（T026.2 人物域首例；与人物契约层 people/peopleShapeProfile 草案同界）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: '深藏青', swatch: '#2a3548' }, // 街景快筛主导簇（Spec §4.2）——swatch 与 CASUAL_UPPER_PRESETS 同源
    { id: 'black', label: '黑', swatch: '#1c1f24' },
    { id: 'white', label: '白', swatch: '#e8eaec' },
    { id: 'gray', label: '中灰', swatch: '#8c939b' },
    { id: 'khaki', label: '卡其米', swatch: '#b5a48a' },
    { id: 'blue', label: '低饱和蓝', swatch: '#4a5e78' },
  ],
  // 单槽形态族（变体 = 服装色卡而非形态槽）——seed/preset 参数化构建路径的声明
  // 闸门：resolvePoolKey / ProceduralSourceCache 均以 shapeFamily 为 seed/preset
  // 声明面（无此声明 → 池键无卡段同桶 + build 无参收不到 preset，色卡静默失效）。
  shapeFamily: { size: 1 },
  proceduralProfile: { heightRange: { min: 1.68, max: 1.68 }, widthRange: { min: 0.43, max: 0.43 } }, // 细模包围盒实测（T026.2 探针：h 1.6777 / w 0.4311 = 最大肩宽锚精确命中——max(X,Z) 口径取 X）
  triangleCount: 976, // 实测（≤2500 线；六卡同几何——preset 不换面数）
};

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.preset = 服装卡 id：未知卡一律默认卡（缺省路径逐位一致——衣变体不变，
  // 只改 0 组上装底色）
  const card = params?.preset ?? DEFAULT_COLOR_PRESET_ID;
  const upperColor = CASUAL_UPPER_PRESETS[card] ?? CASUAL_UPPER_PRESETS[DEFAULT_COLOR_PRESET_ID];
  return {
    geometry: buildPeopleFigureGeometry(MALE_PROFILE, STANDING_POSE, 'casual'),
    material: createPeopleMaterials(upperColor, 'casual'),
  };
}
