/**
 * runtime/procedural/assets/asset_people_worker.asset —— 程序化人物资产：
 * 工作人员·站立（T026.2，人物域首例组）。
 *
 * 职责：园区运营语义工作人员（物业/安保/保洁/环卫类）的静态低模人形——男 P50
 *      身高锚 1.678m 站立帧（姿态与 standing 共享 STANDING_POSE——人员与行人
 *      姿态不承重身份，Spec §1）；身份差异 = 制服/背心主色 preset 卡组 + 反光条
 *      环带几何件（worker 变体 'worker' = casual 5 层 + 反光条第 5 层）；原点
 *      = 足底触地中心（y=0 严格）；人物面朝 +Z；面部留白（Spec §5 伦理边界）。
 * 材质分层表（worker 6 层——共享分层表 + worker 增量，people/
 *      peopleBodyGeometry.ts 模块头）：
 *      0 制服/背心主面（躯干 + 上臂×2 + 前臂×2）—— **preset 消费面（唯一随卡
 *        变层）**；1 下装（中性深工裤固定）；2 肤；3 发；4 鞋；
 *      5 反光条（躯干胸部银灰高光环带，外扩 5% proud——GB 20653 反光材料语义，
 *      metalness/roughness 参数承载零新配方）。
 *      裁量记档：荧光背心读向以「制服主面荧光色 + 反光条」整身承载（低模中距
 *      简化——荧光块 + 银灰条为工作人员第一辨识信号 Spec §1，背心/分体差异
 *      非中距身份面）；下装中性深固定不随卡变（简报定档——深色工裤为四卡公共
 *      读向，Spec §4.1 保洁/保安行佐证）。
 * 色卡消费（worker 专属制服四卡，Spec §4.1 色域证据——hex 全落实测 pixel 带
 *      或色名锚）：build 消费 params.preset——非本资产四卡一律默认卡；只改 0
 *      组制服主面底色（反光条/下装/肤发鞋跨卡恒定——衣变体不变 D44 #1/#3）。
 *      default 荧光黄绿 #a8d848 —— GB 20653 高可视语义 + pixel 主簇（§4.1）
 *      sanitation  环卫橘红 #f04800 —— pixel 带 #F04800–#F06000 下缘（§4.1）
 *      security   保安深蓝 #181830 —— 深蓝作训 pixel 深带（§4.1；工程维护
 *                  「深蓝工装 + 反光条」组合直证反光条共常性）
 *      cleaner    保洁灰  #8c939b —— §4.1 保洁行灰锚（专业形象语料）
 * 面数账目（实测，T026.2 探针——主代理定档线 ≤2500，工程记录口径）：
 *      1040 三角面 / 1116 顶点（= standing 同构 976 + 反光条环带 64——身份件
 *      增量；四卡同几何）；包围盒高 1.678 / 宽 0.431（与 standing 全同——同
 *      Profile 同姿态）/ minY = 0（支撑足底）。
 * 边界：同 asset_people_standing（new 全部资源 / jitter 不进 build / 单槽闸门 /
 *      忽略 seed·level）；几何与 standing 差异仅反光条环带（身份件，跨卡恒定）。
 */
import { DEFAULT_COLOR_PRESET_ID, type ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { MALE_PROFILE, STANDING_POSE } from '../people/peopleConfigs';
import { buildPeopleFigureGeometry } from '../people/peopleBodyGeometry';
import { createPeopleMaterials } from '../people/peopleMaterials';

/** worker 制服卡（preset 私有域——build 只改 0 组制服主面；swatch 与此同源） */
const WORKER_UNIFORM_PRESETS: Record<string, number> = {
  [DEFAULT_COLOR_PRESET_ID]: 0xa8d848, // 荧光黄绿（默认卡）：GB 20653 高可视语义 + pixel 主簇（Spec §4.1）
  sanitation: 0xf04800, // 环卫橘红：pixel 带 #F04800–#F06000 下缘（Spec §4.1）
  security: 0x181830, // 保安深蓝：深蓝作训 pixel 深带（Spec §4.1）
  cleaner: 0x8c939b, // 保洁灰：专业形象灰锚（Spec §4.1）
};

/** worker 制服卡浏览标签 */
const WORKER_UNIFORM_PRESET_LABELS: Record<string, string> = {
  [DEFAULT_COLOR_PRESET_ID]: '荧光黄绿',
  sanitation: '环卫橘红',
  security: '保安深蓝',
  cleaner: '保洁灰',
};

export const meta: ProceduralAssetMeta = {
  id: 'asset_people_worker',
  name: '工作人员',
  category: 'character',
  tags: ['人物', '工作人员', '制服', '反光背心'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  variants: { scaleJitter: 0, rotationJitter: 180, hueJitter: 3 }, // 比例身份承重 = 不缩放抖动；朝向随机 + 制服色差微漂
  taxonomy: { category: 'character', family: 'people' }, // 人物族（T026.2 人物域首例组）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: WORKER_UNIFORM_PRESET_LABELS[DEFAULT_COLOR_PRESET_ID], swatch: '#a8d848' }, // swatch 与 WORKER_UNIFORM_PRESETS 同源
    { id: 'sanitation', label: WORKER_UNIFORM_PRESET_LABELS.sanitation, swatch: '#f04800' },
    { id: 'security', label: WORKER_UNIFORM_PRESET_LABELS.security, swatch: '#181830' },
    { id: 'cleaner', label: WORKER_UNIFORM_PRESET_LABELS.cleaner, swatch: '#8c939b' },
  ],
  // 单槽形态族（变体 = 制服色卡）——seed/preset 参数化构建路径声明闸门（轿车先例
  // 同语义；presets 声明必须伴随本声明——锥/伞先例教训）。
  shapeFamily: { size: 1 },
  proceduralProfile: { heightRange: { min: 1.68, max: 1.68 }, widthRange: { min: 0.43, max: 0.43 } }, // 细模包围盒实测（T026.2 探针：h 1.6777 / w 0.4311——与 standing 全同）
  triangleCount: 1040, // 实测（≤2500 线；四卡同几何——preset 不换面数）
};

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.preset = 制服卡 id：未知卡一律默认卡（缺省路径逐位一致——衣变体不变，
  // 只改 0 组制服主面底色）
  const card = params?.preset ?? DEFAULT_COLOR_PRESET_ID;
  const upperColor = WORKER_UNIFORM_PRESETS[card] ?? WORKER_UNIFORM_PRESETS[DEFAULT_COLOR_PRESET_ID];
  return {
    geometry: buildPeopleFigureGeometry(MALE_PROFILE, STANDING_POSE, 'worker'),
    material: createPeopleMaterials(upperColor, 'worker'),
  };
}
