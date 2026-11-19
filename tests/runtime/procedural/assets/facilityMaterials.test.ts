/**
 * tests/runtime/procedural/assets/facilityMaterials.test.ts —— 设施资产包材质阶段测试（T002.4 阶段二）。
 *
 * 覆盖（table-driven，五资产同口径；真实 THREE 对象，零 mock——onBeforeCompile 用
 * 含 three 注入点标记的桩源组装，静态字符串断言，无需 WebGL）：
 * - 注入存在性：升级槽位挂自有 onBeforeCompile + defines.USE_UV（无贴图材质的
 *   vUv 通路）+ facility 前缀 program 缓存键；未升级槽位（路灯发光板/垃圾桶底座环
 *   与投口内衬）保持纯参数化（无自有 onBeforeCompile、无 USE_UV）；
 * - 合批与变体通路：全部材质仍是 MeshStandardMaterial（InstancedMesh + instanceColor
 *   前提）；同配方跨资产共享 program 键（9 个注入 program 收敛）、异配方键互异；
 * - 无共享：两次 build 材质实例互不相同（缓存会 dispose 所持资源）；
 * - 零纹理资源：纯注入路线不挂任何 map——材质 dispose 无遗留可释放物
 *   （three 材质 dispose 不自动释放纹理，故以零纹理从根上免除联动释放义务）；
 * - shader 源完整性：组装后含配方标记与噪声函数（facHash21/fac 配方变量）、
 *   roughness/metalness delta 回收语句；原生 chunk 原句保留（map/roughness/
 *   metalness/color_fragment 各恰一次）、注入代码零 vColor 介入（instanceColor
 *   乘算链不被触碰）；旋压配方顶点含 vFacNormal 物体法线 varying，非旋压配方无；
 * - 缓存冒烟：真实 ProceduralSourceCache load 五资产各成功一次并 dispose
 *   （注入材质走完整缓存生命周期不炸）；
 * - T025.1 Step 2 增补（rubber-mold 橡胶模压面——挡车器黑体/减速带黄黑段，六资产文件归
 *   Step 1 并行交付故以工厂直出用例覆盖）：注入存在性（工厂直出挂注入 + USE_UV +
 *   facility:rubber-mold 键 + 零纹理）、program 收敛（同配方跨底色共享键 + 与既有九配方
 *   键互异）、真实 ShaderLib 源组装（配方变量 + 跨底色注入源逐字一致 + 展开配平同五资产口径）。
 * - T027.1 Step 2 增补（rock-grain / rock-moss 石材质语言首证——自然小物域首消费，资产
 *   build 行同 Step 交付故工厂直出覆盖）：注入存在性与零纹理、两新键互异 + 与既有十配方键
 *   互异 + rock-grain 跨底色共享键（default/ochre 同键）、源组装（石面公共段变量 + 苔被带
 *   混合 + 上部还原本色通道比常量 + 跨底色源逐字一致 + 展开配平同口径）。
 * - T027.2 Step 2 增补（stump-face / stump-bark / stump-bark-decayed 树皮/断面木质语言——
 *   自然小物域木本衍生残体首消费，资产 build 行同 Step 交付）：注入存在性与零纹理、三新键
 *   互异 + 与既有配方键互异 + 断面不复用 wood-slats（消费语义不同）+ face 跨底色共享键、
 *   源组装（年轮/心材/放射纤维 + 纵裂/剥落/苔被带变量 + 苔绿还原通道比常量 + 皮面公共段
 *   内嵌 + 跨底色源逐字一致 + 展开配平同口径）。
 * - T027.3 Step 2 增补（pebble-smooth / pebble-moss 河磨卵石光滑面——野石散布语境
 *   首消费，磨圆谱位分基面〔rock-grain 竖向侵蚀槽与水磨浑圆读向矛盾 ⇒ 圆/次圆槽独立
 *   基面〕，资产 build 行同 Step 交付）：注入存在性与零纹理、两新键互异 + 与既有配方键
 *   互异 + pebble-smooth 跨底色共享键（野石干石两卡）、源组装（水磨面公共段变量 + 上部
 *   苔被带 + 通道比常量 + 零侵蚀槽〔不含 rock 公共段——独立主体〕+ 跨底色源逐字一致 +
 *   展开配平同口径）。
 * - T027.4 Step 2 增补（deadwood-bark-decayed 倒木腐朽皮——自然物域「直复用 + 新键」
 *   首例：stump-bark / stump-face 由资产侧直复用〔本文件 stump 用例已覆盖〕，新键只承接
 *   苔覆语境反转面）：注入存在性与零纹理、与 stump-bark-decayed 互异（苔覆带 u 周向
 *   重力梯度 vs v 高度位置带——覆位语境链第三数据点）+ 与既有配方键互异、源组装
 *   （剥落谱承接 + u 域梯度方向标记〔abs(vUv.x - 0.5)〕+ 不含 stump v 位置带 +
 *   苔绿通道比常量 + 皮面公共段内嵌 + 展开配平同口径）。
 * - T027.5 Step 2 增补（stepping-grain / stepping-moss 汀步石面——自然小物域功能踏面
 *   首消费：rock-grain 直复用**否决**〔竖向侵蚀槽在极坐标顶面帧读作放射纹 + fan 极点
 *   星爆 ⇒ 分基面新键，027.3 pebble 先例同构〕，资产 build 行同 Step 交付）：注入存在性
 *   与零纹理、两新键互异 + 与既有配方键互异 + stepping-grain 跨底色共享键（default/
 *   ochre 干石两卡）、源组装（v 域二分区分支标记〔顶/侧处理分离〕+ 平面参照极转笛卡尔
 *   变量〔放射纹失真修复的源级证据〕+ 湿度暗带 + 踩踏排除带覆率剖面 + 通道比常量 +
 *   跨底色源逐字一致 + 展开配平同口径）。
 * - T027.6 Step 2 增补（rockery-grain / rockery-moss 假山黄石面——叠山多石复合结构
 *   首消费：rock-grain 直复用**否决**〔竖向侵蚀槽 u×34 的 u 是空间环绕坐标，本资产
 *   u = 缝场语义场 ⇒ 读作等缝距轮廓环——帧域第三次检验 ⇒ 分基面新键〕；苔覆 =
 *   缝场主导复合富集带——覆位语境链第五数据点，资产 build 行同 Step 交付）：注入
 *   存在性与零纹理、两新键互异 + 与既有配方键互异（含 rock-grain/rock-moss——直
 *   复用否决的键级证据）+ rockery-grain 跨底色共享键（default 土黄/weathered 灰褐
 *   两卡）、源组装（缝带勾缝深色 + 山脚埋土过渡 + 缝场苔覆覆率剖面三因子〔顶部
 *   排除 > 缝富集 > 下部湿带〕+ 暖色通道比常量〔#7b8760→#b08a4f——假山 default〕
 *   + 不含 rock 公共段〔独立主体〕+ 跨底色源逐字一致 + 展开配平同口径）。
 * - T028.1 Step 2 增补（timber-planed 防腐木刨面——建筑件域材质面首消费：
 *   wood-slats 直复用**否决**〔盒式六面帧木纹读向随构件轴向混向——柱 v 轴/梁凳
 *   u 轴/格栅双轴互斥 ⇒ 物体法线面族分闸新键，帧域检验链第四次〕，资产 build 行
 *   同 Step 交付）：注入存在性与零纹理、与 wood-slats 及既有配方键互异（直复用
 *   否决的键级证据）+ timber-planed 跨底色共享键（default 红棕/carbonized 碳化棕
 *   两卡）+ pergola build 接线（0 组新键 / 1 组 metal-brush-pole 谱系直复用）、
 *   源组装（面族分闸方向标记〔abs(vFacNormal.y)〕+ 生长带/沿轴纤维/逐面底色变量
 *   + 顶点 vFacNormal〔objectNormal 通路第二个消费者〕+ 不含 facWood 变量〔独立
 *   主体〕+ 跨底色源逐字一致 + 展开配平同口径）。
 * - T028.2 Step 2 增补（岗亭——建筑件域第二成员**零新键**：paint-matte-fade ×2 槽
 *   / metal-brush-pole / cast-iron 三既有键谱系直复用 + 玻璃半透 plain 无注入〔域内
 *   首例透明混合新位，质感承重面全在 uniform——最小集纪律不建键〕，资产 build 行
 *   同 Step 1 交付）：guard_booth build 接线（0/1 组 paint-matte-fade 跨卡共享键〔裙板/
 *   上楣同配方异底材〕+ 2/4 组 metal-brush-pole/cast-iron 直复用 + 与既有消费者同键的
 *   直复用证据 + 3 组玻璃 plain 半透断言 + 零新键键级证据〔岗亭全部注入键 ⊆ 既有九键集〕）。
 * - T028.3 Step 2 增补（配电柜——建筑件域第三成员**零新键**：paint-matte-fade /
 *   grain-fine ×2 槽 / metal-brush-pole 三既有键谱系直复用 + 警示黄/牌面白 plain
 *   无注入〔GB 2894 安全色块纯色读向——最小集纪律不建键〕，资产 build 行同 Step 1
 *   交付）：power_cabinet build 接线（0 组 paint-matte-fade 跨卡共享键〔板面喷塑——
 *   板变框不变 D44 #1 建筑件第三例〕+ 1/3 组 grain-fine 同配方异底材共享键〔深色
 *   构件/混凝土基座〕+ 2 组 metal-brush-pole 直复用 + 与既有消费者同键的直复用证据
 *   + 4/5 组安全色块 plain 断言 + 零新键键级证据〔配电柜全部注入键 ⊆ 既有九键集〕）。
 * - T028.4 Step 2 增补（亭——建筑件域第四成员**一新增两复用**：瓦面新键
 *   tile-course〔grain-fine 全各向同性零方向槽不能承载瓦垄 u 向构造周期条纹
 *   + rock-grain 噪声破碎侵蚀槽不可数 ⇒ 分基面新键——帧域检验链第五案例〕+
 *   木构 timber-planed 直复用 + 宝顶 grain-fine 直复用，瓦面 build 行 Step 2
 *   重接线）：注入存在性与零纹理、与既有配方键互异（含 grain-fine〔Step 1 基线
 *   否决〕/rock-grain〔方向同型的语义否决〕/wood-slats——三级否决的键级证据）+
 *   tile-course 跨底色共享键（青灰 default/树脂深灰黑代表值）、pavilion build
 *   接线（0 组新键跨卡共享 + 1 组 timber-planed 直复用〔瓦变木不变——D44 #1
 *   建筑件第四例〕+ 2 组 grain-fine 与配电柜同键异底材跨资产共享 +
 *   DoubleSide 檐下仰视接线面）、源组装（u×26 构造周期条纹频率 + 搭接缝行 +
 *   垂脊暗带变量 + 零侵蚀槽〔不含 rock 公共段〕+ 不含 grain-fine 变量〔独立
 *   主体〕+ 跨底色源逐字一致 + 展开配平同口径）。
 * - T028.5 Step 2 增补（花架连廊——建筑件域第五成员**零新键**：木面 timber-planed
 *   廊架键直复用 + 金属 metal-brush-pole 廊架同值直复用，资产 build 行同 Step 1
 *   交付）：pergola_corridor build 接线（0 组 timber-planed 与廊架/亭木构同键
 *   跨资产共享〔建筑件域最强同构复用的键级证据〕+ 底材逐位同值 + 1 组
 *   metal-brush-pole 与廊架螺栓/路灯杆同键 + 跨卡共享 program〔木变栓不变——
 *   D44 #1 建筑件第五例〕+ 未知卡回退默认卡 + 零新键键级证据〔连廊注入键 ⊆
 *   既有消费者键并集 11 键零扩张〕）。
 * - T028.6 Step 2 增补（景观桥——建筑件域第六成员**一新增一直复用**：桥身
 *   新键 stone-course〔rock-grain 风化立石语言 + 世界尺度帧双失真〔桥身
 *   Extrude WorldUVGenerator 世界米域 vs ROCK 段归一帧——u×34 = 34 周期/m
 *   密集竖纹 + facRockSoil 基部暗带画在拱脚贴水位〕/ tile-course 构造周期族内
 *   方向互异 / grain-fine 零方向槽三级否决 ⇒ 分基面新键——帧域检验链第六案例〕+
 *   石栏杆 grain-fine 直复用〔细料石机切微颗粒——做法域中性键第五消费者〕，
 *   资产 build 行 Step 2 重接线）：注入存在性与零纹理、与既有配方键互异
 *   （三级否决的键级证据）+ stone-course 跨底色共享键（青灰 default/汉白玉
 *   marble-white 整桥换石材两卡）、garden_bridge build 接线（0 组新键跨卡
 *   共享 + 1 组 grain-fine 与配电柜/亭宝顶同键异底材跨资产共享 + 双组随卡
 *   同变〔全石资产退化态〕+ roughness 0.85/0.8 Step 1 冻结微差 + 未知卡回退
 *   默认卡）、源组装（bed joint 构造周期频率 + per-course 错缝相位 + 矿物斑/
 *   拱脚湿带变量 + 零侵蚀槽〔不含 rock 公共段〕+ 跨底色源逐字一致 + 展开配平
 *   同口径）。
 * - T028.7 Step 2 增补（景墙——建筑件域第七成员**零新键**：墙面/横带两组
 *   grain-fine 同键异底材直复用〔白粉墙粉刷抹面细腻矿物基面 + 混凝土勒脚/
 *   压顶带——028.3 细骨料做法域同构；stone-course 抹灰盖缝/密缝干挂双卡皆无
 *   外露砌缝语义 + 混合帧层理行落在漏窗构件语义错误 / 砖缝新键砖域卡未建 +
 *   砖缝被抹灰覆盖无消费面 / rock-grain 风化立石语言 + 世界米帧失真 / plain
 *   抹面微起伏非安全色纯色位特例——四级否决〕，资产 build 行 Step 2 重接线）：
 *   garden_wall build 接线（0/1 组同键异底材共享 program + 0 组跨卡共享键
 *   〔墙变带不变——D44 #1 建筑件第七例〕+ 1 组跨卡键与色恒定 + 与配电柜/
 *   亭宝顶/桥栏杆同键跨资产共享〔消费者序第六资产〕+ Step 1 冻结底材值
 *   0.9/0.85 + 未知卡回退默认卡 + 零新键键级证据〔景墙注入键 ⊆ 既有消费者
 *   键并集 12 键零扩张〕）。
 * - T028.8 Step 2 增补（入口门架——建筑件域第八成员**零新键**：涂装组
 *   换键 paint-matte-fade 直复用〔氟碳喷涂铝单板 Spec §5 现代主调与喷涂
 *   漆/静电粉末喷涂做法域同构——028.2/028.3 先例链第四消费者：标识牌→
 *   岗亭→配电柜→门架；grain-fine 占位否决 = 各向同性无褪色层，大面日晒
 *   褪色为喷涂漆谱系键第一身份层〕+ 深色结构组 grain-fine 直复用保持
 *   〔深色哑光涂装微颗粒 028.3 百叶暗背板/黑边衬底做法域同构——消费者序
 *   第七资产〕+ 牌位组 plain 不注入〔028.3 牌面白同则——标识面纯色读向，
 *   文字/LOGO 承载位色带纯色辨识承重，最小集纪律不占 program 槽〕，资产
 *   build 行 Step 2 重接线）：entrance_gate build 接线（0 组 paint-matte-
 *   fade 跨卡共享键〔柱楣变硷边不变——D44 #1 建筑件第八例〕+ 1 组
 *   grain-fine 与配电柜/亭宝顶/桥栏杆/景墙同键跨资产共享 + 2 组牌位
 *   plain 断言〔无注入/无 USE_UV/零纹理/色值承重〕+ Step 1 冻结底材值
 *   + 未知卡回退默认卡 + 零新键键级证据〔门架注入键 ⊆ 既有消费者键并集
 *   12 键零扩张〕）。
 * 边界：测试内 build 出的 geometry/material 登记后由 afterEach 统一 dispose 兜底，
 *      不跨测试泄漏 GPU 资源；同槽共享材质实例 Set 去重后只 dispose 一次。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import type { ProceduralBuild } from '../../../../src/runtime/procedural/types';
import { ProceduralSourceCache } from '../../../../src/runtime/procedural/ProceduralSourceCache';
import {
  createFacilityDeadwoodBarkDecayedMaterial,
  createFacilityPebbleMossMaterial,
  createFacilityPebbleSmoothMaterial,
  createFacilityPlanedTimberMaterial,
  createFacilityRockMaterial,
  createFacilityRockMossMaterial,
  createFacilityRockeryMossMaterial,
  createFacilityRockeryStoneMaterial,
  createFacilityRubberMoldMaterial,
  createFacilitySteppingMossMaterial,
  createFacilitySteppingStoneMaterial,
  createFacilityStoneCourseMaterial,
  createFacilityStumpBarkDecayedMaterial,
  createFacilityStumpBarkMaterial,
  createFacilityStumpFaceMaterial,
  createFacilityTileCourseMaterial,
} from '../../../../src/runtime/procedural/materials/facilityMaterials';
import { build as buildEntranceGate } from '../../../../src/runtime/procedural/assets/asset_entrance_gate.asset';
import { build as buildGardenBridge } from '../../../../src/runtime/procedural/assets/asset_garden_bridge.asset';
import { build as buildGardenWall } from '../../../../src/runtime/procedural/assets/asset_garden_wall.asset';
import { build as buildGuardBooth } from '../../../../src/runtime/procedural/assets/asset_guard_booth.asset';
import { build as buildPavilion } from '../../../../src/runtime/procedural/assets/asset_garden_pavilion.asset';
import { build as buildPergola } from '../../../../src/runtime/procedural/assets/asset_pergola.asset';
import { build as buildPergolaCorridor } from '../../../../src/runtime/procedural/assets/asset_pergola_corridor.asset';
import { build as buildPowerCabinet } from '../../../../src/runtime/procedural/assets/asset_power_cabinet.asset';
import { build as buildStreetlamp, meta as streetlampMeta } from '../../../../src/runtime/procedural/assets/streetlamp.asset';
import { build as buildParkbench, meta as parkbenchMeta } from '../../../../src/runtime/procedural/assets/parkbench.asset';
import { build as buildTrashbin, meta as trashbinMeta } from '../../../../src/runtime/procedural/assets/trashbin.asset';
import { build as buildHydrant, meta as hydrantMeta } from '../../../../src/runtime/procedural/assets/hydrant.asset';
import { build as buildSignpost, meta as signpostMeta } from '../../../../src/runtime/procedural/assets/signpost.asset';

interface MaterialCase {
  label: string;
  metaId: string;
  build: ProceduralBuild;
  /** 材质数组各项是否应挂程序化注入（阶段二升级范围）。路灯/标识牌未做组段压缩
   *  （数组 = 逐部件槽位）；长椅/垃圾桶/消防栓经 mergePartsByMaterial 去重（数组 =
   *  去重材质表，按部件顺序首次出现序——C-2 draw call 压缩新契约） */
  injected: boolean[];
}

/** 5 资产注入范围（与资产头部分层表一一对应）：路灯 0–4 升级、5 发光板不动；垃圾桶
 *  底座环/投口内衬不动；其余全升级 */
const cases: MaterialCase[] = [
  { label: '路灯', metaId: streetlampMeta.id, build: buildStreetlamp, injected: [true, true, true, true, true, false] },
  {
    label: '公园长椅',
    metaId: parkbenchMeta.id,
    build: buildParkbench,
    injected: [true, true], // 木 + 金属全升级（17 部件 → 去重 2 材质）
  },
  {
    label: '垃圾桶',
    metaId: trashbinMeta.id,
    build: buildTrashbin,
    injected: [true, false, true, false, true], // 去重序 [桶身漆, 底座环, 盖金属, 内衬, 翻盖板]——底座环/内衬不动（16 部件 → 5 材质）
  },
  { label: '消防栓', metaId: hydrantMeta.id, build: buildHydrant, injected: [true, true] }, // 底座 + 红漆全升级（8 部件 → 2 材质）
  { label: '标识牌', metaId: signpostMeta.id, build: buildSignpost, injected: [true, true, true, true] },
];

const built: InstanceSource[] = [];

/** 工厂直出材质登记（rubber-mold 用例无 InstanceSource 外壳，afterEach 统一 dispose 兜底） */
const crafted: THREE.MeshStandardMaterial[] = [];

/** 纯注入路线的零纹理判据槽位（五资产用例与 rubber-mold 工厂直出用例同口径） */
const TEXTURE_SLOTS = ['map', 'roughnessMap', 'metalnessMap', 'normalMap', 'aoMap', 'emissiveMap', 'alphaMap'] as const;

/** 跟踪式构建：产物登记进 built，afterEach 统一 dispose 兜底 */
function buildTracked(build: ProceduralBuild): InstanceSource {
  const source = build();
  built.push(source);
  return source;
}

/** material 统一为数组形态 */
function materialsOf(source: InstanceSource): THREE.MeshStandardMaterial[] {
  return (Array.isArray(source.material) ? source.material : [source.material]) as THREE.MeshStandardMaterial[];
}

/** 是否挂了注入（自有 onBeforeCompile；原生材质只有原型上的 no-op 方法） */
function isInjected(material: THREE.Material): boolean {
  return Object.prototype.hasOwnProperty.call(material, 'onBeforeCompile');
}

afterEach(() => {
  for (const material of crafted.splice(0)) material.dispose();
  for (const source of built.splice(0)) {
    source.geometry.dispose();
    for (const material of new Set(materialsOf(source))) material.dispose(); // 同槽共享实例只释放一次
  }
});

describe('设施材质阶段（T002.4 阶段二）：注入存在性', () => {
  it.each(cases)('$label：升级槽位挂 onBeforeCompile + USE_UV + facility 缓存键，未升级槽位保持纯参数化', ({ build, injected }) => {
    const materials = materialsOf(buildTracked(build));
    expect(materials.length).toBe(injected.length);
    materials.forEach((material, index) => {
      if (injected[index]) {
        expect(isInjected(material), `槽位 ${index} 应挂注入`).toBe(true);
        expect(material.defines?.USE_UV, `槽位 ${index} 应打开 vUv 通路`).toBe('');
        expect(material.customProgramCacheKey().startsWith('facility:'), `槽位 ${index} 应有 facility program 键`).toBe(true);
      } else {
        expect(isInjected(material), `槽位 ${index} 不应挂注入`).toBe(false);
        expect(material.defines?.USE_UV, `槽位 ${index} 不应有 USE_UV`).toBeUndefined();
      }
    });
  });

  it('rubber-mold 工厂直出（T025.1）：挂 onBeforeCompile + USE_UV + facility:rubber-mold 缓存键，仍为 MeshStandardMaterial 且零纹理', () => {
    // 底材参数为测试代表值（实配归资产侧 Step 1）；六资产文件未落地前以工厂直出覆盖新配方注入面
    const material = createFacilityRubberMoldMaterial({ color: 0x17171a, metalness: 0, roughness: 0.9 });
    crafted.push(material);
    expect(isInjected(material)).toBe(true);
    expect(material.defines?.USE_UV).toBe('');
    expect(material.customProgramCacheKey()).toBe('facility:rubber-mold');
    expect(material).toBeInstanceOf(THREE.MeshStandardMaterial); // InstancedMesh/instanceColor 前提
    for (const slot of TEXTURE_SLOTS) expect(material[slot], `${slot} 应为空`).toBeNull(); // 纯注入零纹理
  });

  it('rock-grain / rock-moss 工厂直出（T027.1）：挂 onBeforeCompile + USE_UV + 各自 facility 缓存键，仍为 MeshStandardMaterial 且零纹理', () => {
    // 底材参数 = 景观石三卡代表值（default 灰青 / moss 苔绿——实配在 asset_garden_rock build 行）
    const rock = createFacilityRockMaterial({ color: 0x67707a, metalness: 0, roughness: 0.9 });
    const moss = createFacilityRockMossMaterial({ color: 0x7b8760, metalness: 0, roughness: 0.95 });
    crafted.push(rock, moss);
    expect(isInjected(rock)).toBe(true);
    expect(isInjected(moss)).toBe(true);
    expect(rock.defines?.USE_UV).toBe('');
    expect(moss.defines?.USE_UV).toBe('');
    expect(rock.customProgramCacheKey()).toBe('facility:rock-grain');
    expect(moss.customProgramCacheKey()).toBe('facility:rock-moss');
    for (const material of [rock, moss]) {
      expect(material).toBeInstanceOf(THREE.MeshStandardMaterial); // InstancedMesh/instanceColor 前提
      for (const slot of TEXTURE_SLOTS) expect(material[slot], `${slot} 应为空`).toBeNull(); // 纯注入零纹理
    }
  });

  it('stump-face / stump-bark / stump-bark-decayed 工厂直出（T027.2）：挂 onBeforeCompile + USE_UV + 各自 facility 缓存键，仍为 MeshStandardMaterial 且零纹理', () => {
    // 底材参数 = 树桩三面代表值（default 皮 / decayed 皮 / 恒色断面——实配在 asset_tree_stump build 行）
    const bark = createFacilityStumpBarkMaterial({ color: 0x6e6357, metalness: 0, roughness: 0.92 });
    const decayed = createFacilityStumpBarkDecayedMaterial({ color: 0x57524b, metalness: 0, roughness: 0.97 });
    const face = createFacilityStumpFaceMaterial({ color: 0xc8b892, metalness: 0, roughness: 0.85 });
    crafted.push(bark, decayed, face);
    expect(isInjected(bark)).toBe(true);
    expect(isInjected(decayed)).toBe(true);
    expect(isInjected(face)).toBe(true);
    expect(bark.defines?.USE_UV).toBe('');
    expect(decayed.defines?.USE_UV).toBe('');
    expect(face.defines?.USE_UV).toBe('');
    expect(bark.customProgramCacheKey()).toBe('facility:stump-bark');
    expect(decayed.customProgramCacheKey()).toBe('facility:stump-bark-decayed');
    expect(face.customProgramCacheKey()).toBe('facility:stump-face');
    for (const material of [bark, decayed, face]) {
      expect(material).toBeInstanceOf(THREE.MeshStandardMaterial); // InstancedMesh/instanceColor 前提
      for (const slot of TEXTURE_SLOTS) expect(material[slot], `${slot} 应为空`).toBeNull(); // 纯注入零纹理
    }
  });

  it('pebble-smooth / pebble-moss 工厂直出（T027.3）：挂 onBeforeCompile + USE_UV + 各自 facility 缓存键，仍为 MeshStandardMaterial 且零纹理', () => {
    // 底材参数 = 野石卡代表值（default 灰青·圆/次圆槽 / moss 苔绿——实配在 asset_field_rock build 行）
    const smooth = createFacilityPebbleSmoothMaterial({ color: 0x727d85, metalness: 0, roughness: 0.9 });
    const moss = createFacilityPebbleMossMaterial({ color: 0x7b8760, metalness: 0, roughness: 0.95 });
    crafted.push(smooth, moss);
    expect(isInjected(smooth)).toBe(true);
    expect(isInjected(moss)).toBe(true);
    expect(smooth.defines?.USE_UV).toBe('');
    expect(moss.defines?.USE_UV).toBe('');
    expect(smooth.customProgramCacheKey()).toBe('facility:pebble-smooth');
    expect(moss.customProgramCacheKey()).toBe('facility:pebble-moss');
    for (const material of [smooth, moss]) {
      expect(material).toBeInstanceOf(THREE.MeshStandardMaterial); // InstancedMesh/instanceColor 前提
      for (const slot of TEXTURE_SLOTS) expect(material[slot], `${slot} 应为空`).toBeNull(); // 纯注入零纹理
    }
  });

  it('deadwood-bark-decayed 工厂直出（T027.4）：挂 onBeforeCompile + USE_UV + facility:deadwood-bark-decayed 缓存键，仍为 MeshStandardMaterial 且零纹理', () => {
    // 底材参数 = 倒木 decayed 卡皮底值（实配在 asset_deadwood build 行；default 卡直复用
    // createFacilityStumpBarkMaterial——stump 用例已覆盖不复制）
    const decayed = createFacilityDeadwoodBarkDecayedMaterial({ color: 0x57524b, metalness: 0, roughness: 0.97 });
    crafted.push(decayed);
    expect(isInjected(decayed)).toBe(true);
    expect(decayed.defines?.USE_UV).toBe('');
    expect(decayed.customProgramCacheKey()).toBe('facility:deadwood-bark-decayed');
    expect(decayed).toBeInstanceOf(THREE.MeshStandardMaterial); // InstancedMesh/instanceColor 前提
    for (const slot of TEXTURE_SLOTS) expect(decayed[slot], `${slot} 应为空`).toBeNull(); // 纯注入零纹理
  });

  it('stepping-grain / stepping-moss 工厂直出（T027.5）：挂 onBeforeCompile + USE_UV + 各自 facility 缓存键，仍为 MeshStandardMaterial 且零纹理', () => {
    // 底材参数 = 汀步三卡代表值（default 灰青 / moss 苔绿——实配在 asset_stepping_stone build 行）
    const stone = createFacilitySteppingStoneMaterial({ color: 0x67707a, metalness: 0, roughness: 0.9 });
    const moss = createFacilitySteppingMossMaterial({ color: 0x7b8760, metalness: 0, roughness: 0.95 });
    crafted.push(stone, moss);
    expect(isInjected(stone)).toBe(true);
    expect(isInjected(moss)).toBe(true);
    expect(stone.defines?.USE_UV).toBe('');
    expect(moss.defines?.USE_UV).toBe('');
    expect(stone.customProgramCacheKey()).toBe('facility:stepping-grain');
    expect(moss.customProgramCacheKey()).toBe('facility:stepping-moss');
    for (const material of [stone, moss]) {
      expect(material).toBeInstanceOf(THREE.MeshStandardMaterial); // InstancedMesh/instanceColor 前提
      for (const slot of TEXTURE_SLOTS) expect(material[slot], `${slot} 应为空`).toBeNull(); // 纯注入零纹理
    }
  });

  it('rockery-grain / rockery-moss 工厂直出（T027.6）：挂 onBeforeCompile + USE_UV + 各自 facility 缓存键，仍为 MeshStandardMaterial 且零纹理', () => {
    // 底材参数 = 假山三卡代表值（default 土黄 #b08a4f / moss 苔绿——实配在 asset_rockery build 行）
    const stone = createFacilityRockeryStoneMaterial({ color: 0xb08a4f, metalness: 0, roughness: 0.88 });
    const moss = createFacilityRockeryMossMaterial({ color: 0x7b8760, metalness: 0, roughness: 0.95 });
    crafted.push(stone, moss);
    expect(isInjected(stone)).toBe(true);
    expect(isInjected(moss)).toBe(true);
    expect(stone.defines?.USE_UV).toBe('');
    expect(moss.defines?.USE_UV).toBe('');
    expect(stone.customProgramCacheKey()).toBe('facility:rockery-grain');
    expect(moss.customProgramCacheKey()).toBe('facility:rockery-moss');
    for (const material of [stone, moss]) {
      expect(material).toBeInstanceOf(THREE.MeshStandardMaterial); // InstancedMesh/instanceColor 前提
      for (const slot of TEXTURE_SLOTS) expect(material[slot], `${slot} 应为空`).toBeNull(); // 纯注入零纹理
    }
  });

  it('timber-planed 工厂直出（T028.1）：挂 onBeforeCompile + USE_UV + facility:timber-planed 缓存键，仍为 MeshStandardMaterial 且零纹理', () => {
    // 底材参数 = 廊架木面两卡代表值（default 红棕 #8a5a3a / carbonized 碳化棕 #5e3a28
    // ——实配在 asset_pergola build 行；木油缎面 roughness 0.55（首轮实测校准））
    const timber = createFacilityPlanedTimberMaterial({ color: 0x8a5a3a, metalness: 0, roughness: 0.55 });
    crafted.push(timber);
    expect(isInjected(timber)).toBe(true);
    expect(timber.defines?.USE_UV).toBe('');
    expect(timber.customProgramCacheKey()).toBe('facility:timber-planed');
    expect(timber).toBeInstanceOf(THREE.MeshStandardMaterial); // InstancedMesh/instanceColor 前提
    for (const slot of TEXTURE_SLOTS) expect(timber[slot], `${slot} 应为空`).toBeNull(); // 纯注入零纹理
  });

  it('tile-course 工厂直出（T028.4）：挂 onBeforeCompile + USE_UV + facility:tile-course 缓存键，仍为 MeshStandardMaterial 且零纹理', () => {
    // 底材参数 = 亭瓦面卡代表值（default 青灰 #667079——实配在 asset_garden_pavilion build 行；
    // 无釉哑光 roughness 0.85 = Spec #25 灰青无釉哑光陶土质感域）
    const tile = createFacilityTileCourseMaterial({ color: 0x667079, metalness: 0, roughness: 0.85 });
    crafted.push(tile);
    expect(isInjected(tile)).toBe(true);
    expect(tile.defines?.USE_UV).toBe('');
    expect(tile.customProgramCacheKey()).toBe('facility:tile-course');
    expect(tile).toBeInstanceOf(THREE.MeshStandardMaterial); // InstancedMesh/instanceColor 前提
    for (const slot of TEXTURE_SLOTS) expect(tile[slot], `${slot} 应为空`).toBeNull(); // 纯注入零纹理
  });

  it('stone-course 工厂直出（T028.6）：挂 onBeforeCompile + USE_UV + facility:stone-course 缓存键，仍为 MeshStandardMaterial 且零纹理', () => {
    // 底材参数 = 桥身石面卡代表值（default 青灰 #8d908b——实配在 asset_garden_bridge build 行；
    // 哑光 roughness 0.85 = Step 1 冻结值〔块石砌筑粗面〕）
    const stone = createFacilityStoneCourseMaterial({ color: 0x8d908b, metalness: 0, roughness: 0.85 });
    crafted.push(stone);
    expect(isInjected(stone)).toBe(true);
    expect(stone.defines?.USE_UV).toBe('');
    expect(stone.customProgramCacheKey()).toBe('facility:stone-course');
    expect(stone).toBeInstanceOf(THREE.MeshStandardMaterial); // InstancedMesh/instanceColor 前提
    for (const slot of TEXTURE_SLOTS) expect(stone[slot], `${slot} 应为空`).toBeNull(); // 纯注入零纹理
  });
});

describe('设施材质阶段（T002.4 阶段二）：合批与变体通路', () => {
  it.each(cases)('$label：全部材质仍是 MeshStandardMaterial（InstancedMesh/instanceColor 前提）', ({ build }) => {
    for (const material of materialsOf(buildTracked(build))) {
      expect(material).toBeInstanceOf(THREE.MeshStandardMaterial);
    }
  });

  it('五资产共收敛 9 个注入 program；同配方跨资产共享键、异配方互异', () => {
    const lamp = materialsOf(buildTracked(buildStreetlamp));
    const bench = materialsOf(buildTracked(buildParkbench));
    const bin = materialsOf(buildTracked(buildTrashbin));
    const hydrant = materialsOf(buildTracked(buildHydrant));
    const sign = materialsOf(buildTracked(buildSignpost));
    const keys = new Set(
      [...lamp, ...bench, ...bin, ...hydrant, ...sign].filter(isInjected).map((m) => m.customProgramCacheKey()),
    );
    // wood / pole-metal / worn-frame / bin-shell / lathe / fine-grain / edge-worn / cast-iron / matte-fade
    expect(keys.size).toBe(9);
    expect(lamp[0]!.customProgramCacheKey()).toBe(sign[1]!.customProgramCacheKey()); // 杆件拉丝：路灯 ↔ 标识牌立柱
    expect(sign[2]!.customProgramCacheKey()).toBe(sign[3]!.customProgramCacheKey()); // 哑光漆：牌面 ↔ 指路带
    expect(bin[4]!.customProgramCacheKey()).toBe(lamp[4]!.customProgramCacheKey()); // 细颗粒：翻盖板 ↔ 灯壳（去重序 [桶身漆, 底座环, 盖金属, 内衬, 翻盖板]）
    expect(bench[0]!.customProgramCacheKey()).not.toBe(bench[1]!.customProgramCacheKey()); // 木纹 ≠ 金属（去重 2 材质）
  });

  it('rubber-mold（T025.1）：同配方跨底色共享键（挡车器黑体/减速带黄段/黑段），与既有九配方键互异', () => {
    // 消费语义：挡车器黑体与减速带黄黑段同配方不同底色（metal-brush-pole 跨 streetlamp/signpost 共享同则）
    const wheelstopBlack = createFacilityRubberMoldMaterial({ color: 0x17171a, metalness: 0, roughness: 0.9 });
    const bumpYellow = createFacilityRubberMoldMaterial({ color: 0xd7a20a, metalness: 0, roughness: 0.85 });
    const bumpBlack = createFacilityRubberMoldMaterial({ color: 0x141416, metalness: 0, roughness: 0.88 });
    crafted.push(wheelstopBlack, bumpYellow, bumpBlack);
    expect(wheelstopBlack.customProgramCacheKey()).toBe('facility:rubber-mold');
    expect(bumpYellow.customProgramCacheKey()).toBe(wheelstopBlack.customProgramCacheKey()); // 底色差异走材质 uniform，不占 program
    expect(bumpBlack.customProgramCacheKey()).toBe(wheelstopBlack.customProgramCacheKey());
    // 与既有九配方互异：五资产全部注入键零扰动（仍收敛 9 个），新键不在其中——防配方键撞车串 program
    const existingKeys = new Set(
      cases.flatMap(({ build }) => materialsOf(buildTracked(build))).filter(isInjected).map((m) => m.customProgramCacheKey()),
    );
    expect(existingKeys.size).toBe(9);
    expect(existingKeys.has('facility:rubber-mold')).toBe(false);
  });

  it('rock-grain / rock-moss（T027.1）：两新键互异、与既有十配方键互异；rock-grain 跨底色共享键（default/ochre 干石两卡）', () => {
    // 消费语义：干石两卡（灰青/黄褐）同配方不同底色；苔被带烘进 GLSL 常量 ⇒ moss 卡独立配方键
    const grey = createFacilityRockMaterial({ color: 0x67707a, metalness: 0, roughness: 0.9 });
    const ochre = createFacilityRockMaterial({ color: 0xb08a4f, metalness: 0, roughness: 0.78 });
    const moss = createFacilityRockMossMaterial({ color: 0x7b8760, metalness: 0, roughness: 0.95 });
    crafted.push(grey, ochre, moss);
    expect(grey.customProgramCacheKey()).toBe('facility:rock-grain');
    expect(ochre.customProgramCacheKey()).toBe(grey.customProgramCacheKey()); // 底色差异走材质 uniform，不占 program
    expect(moss.customProgramCacheKey()).toBe('facility:rock-moss');
    expect(moss.customProgramCacheKey()).not.toBe(grey.customProgramCacheKey()); // 苔被带混合 = 独立配方
    // 与既有配方互异：五资产全部注入键零扰动（仍收敛 9 个），rock 两键与 rubber-mold 均不在其中
    const existingKeys = new Set(
      cases.flatMap(({ build }) => materialsOf(buildTracked(build))).filter(isInjected).map((m) => m.customProgramCacheKey()),
    );
    expect(existingKeys.size).toBe(9);
    expect(existingKeys.has('facility:rock-grain')).toBe(false);
    expect(existingKeys.has('facility:rock-moss')).toBe(false);
    expect(existingKeys.has('facility:rubber-mold')).toBe(false);
  });

  it('stump 三键（T027.2）：互异、与既有配方键互异；断面不复用 wood-slats、苔覆剥落烘 GLSL ⇒ 与新鲜卡异键；face 跨底色共享键', () => {
    // 消费语义：皮两卡 = 不同 GLSL（剥落/苔覆烘进常量 ⇒ 独立键，rock-grain/rock-moss 同则）；
    // 断面两卡 = 同配方同底色共享键（恒色不入卡——待裁决位 5 键级证据）；断面心材带/极坐标环
    // 消费语义 ≠ 板条配方（wood-slats）⇒ 不共享键
    const bark = createFacilityStumpBarkMaterial({ color: 0x6e6357, metalness: 0, roughness: 0.92 });
    const decayed = createFacilityStumpBarkDecayedMaterial({ color: 0x57524b, metalness: 0, roughness: 0.97 });
    const face = createFacilityStumpFaceMaterial({ color: 0xc8b892, metalness: 0, roughness: 0.85 });
    const faceAlt = createFacilityStumpFaceMaterial({ color: 0xbfae85, metalness: 0, roughness: 0.8 });
    crafted.push(bark, decayed, face, faceAlt);
    expect(bark.customProgramCacheKey()).not.toBe(decayed.customProgramCacheKey()); // 苔覆/剥落烘进 GLSL = 独立配方
    expect(face.customProgramCacheKey()).not.toBe(bark.customProgramCacheKey());
    expect(face.customProgramCacheKey()).not.toBe('facility:wood-slats'); // 断面不复用板条年轮配方（消费语义不同）
    expect(faceAlt.customProgramCacheKey()).toBe(face.customProgramCacheKey()); // 底色差异走材质 uniform，不占 program
    // 与既有配方互异：五资产全部注入键零扰动（仍收敛 9 个），stump 三键与 rock/rubber 均不在其中
    const existingKeys = new Set(
      cases.flatMap(({ build }) => materialsOf(buildTracked(build))).filter(isInjected).map((m) => m.customProgramCacheKey()),
    );
    expect(existingKeys.size).toBe(9);
    for (const key of [
      'facility:stump-face',
      'facility:stump-bark',
      'facility:stump-bark-decayed',
      'facility:rock-grain',
      'facility:rock-moss',
      'facility:rubber-mold',
    ]) {
      expect(existingKeys.has(key)).toBe(false);
    }
  });

  it('pebble-smooth / pebble-moss（T027.3）：两新键互异、与既有配方键互异；pebble-smooth 跨底色共享键（野石干石 default/ochre 两卡·圆/次圆槽）', () => {
    // 消费语义：野石干石两卡同配方不同底色（rock-grain 跨 garden_rock 两卡同则）；野外
    // 阴湿语境上部+侧面苔被带烘进 GLSL 常量 ⇒ moss 卡独立配方键（rock-moss 苔带同则）
    const grey = createFacilityPebbleSmoothMaterial({ color: 0x727d85, metalness: 0, roughness: 0.9 });
    const ochre = createFacilityPebbleSmoothMaterial({ color: 0xb08a4f, metalness: 0, roughness: 0.84 });
    const moss = createFacilityPebbleMossMaterial({ color: 0x7b8760, metalness: 0, roughness: 0.95 });
    crafted.push(grey, ochre, moss);
    expect(grey.customProgramCacheKey()).toBe('facility:pebble-smooth');
    expect(ochre.customProgramCacheKey()).toBe(grey.customProgramCacheKey()); // 底色差异走材质 uniform，不占 program
    expect(moss.customProgramCacheKey()).toBe('facility:pebble-moss');
    expect(moss.customProgramCacheKey()).not.toBe(grey.customProgramCacheKey()); // 上部苔被带 = 独立配方
    // 与既有配方互异：五资产全部注入键零扰动（仍收敛 9 个），两新键与 rock/rubber/stump 均不在其中
    const existingKeys = new Set(
      cases.flatMap(({ build }) => materialsOf(buildTracked(build))).filter(isInjected).map((m) => m.customProgramCacheKey()),
    );
    expect(existingKeys.size).toBe(9);
    for (const key of [
      'facility:pebble-smooth',
      'facility:pebble-moss',
      'facility:rock-grain',
      'facility:rock-moss',
      'facility:rubber-mold',
      'facility:stump-bark',
      'facility:stump-bark-decayed',
      'facility:stump-face',
    ]) {
      expect(existingKeys.has(key)).toBe(false);
    }
  });

  it('deadwood-bark-decayed（T027.4）：与 stump-bark-decayed 互异（苔覆带 u 周向重力梯度 vs v 高度位置带——覆位语境链第三数据点：树桩侧面带 ∥ 野石均匀带 ∥ 倒木上面梯度带）+ 与既有配方键互异', () => {
    // 消费语义：剥落/腐朽语言承接（同 GLSL 公共段）但苔覆覆位语境反转 ⇒ 独立配方键
    // （027.3 覆位语境反转先例判据：pebble-moss 与 rock-moss 镜像带同则）；stump-bark /
    // stump-face 由 asset_deadwood build 直复用（键级接线断言在 asset_deadwood.test.ts）
    const dw = createFacilityDeadwoodBarkDecayedMaterial({ color: 0x57524b, metalness: 0, roughness: 0.97 });
    const stumpDecayed = createFacilityStumpBarkDecayedMaterial({ color: 0x57524b, metalness: 0, roughness: 0.97 });
    crafted.push(dw, stumpDecayed);
    expect(dw.customProgramCacheKey()).toBe('facility:deadwood-bark-decayed');
    expect(dw.customProgramCacheKey()).not.toBe(stumpDecayed.customProgramCacheKey()); // 苔覆带烘进 GLSL = 独立配方
    expect(dw.customProgramCacheKey()).not.toBe('facility:stump-bark'); // 与直复用的 default 卡键分置
    // 与既有配方互异：五资产全部注入键零扰动（仍收敛 9 个），新键与全部自然域键均不在其中
    const existingKeys = new Set(
      cases.flatMap(({ build }) => materialsOf(buildTracked(build))).filter(isInjected).map((m) => m.customProgramCacheKey()),
    );
    expect(existingKeys.size).toBe(9);
    for (const key of [
      'facility:deadwood-bark-decayed',
      'facility:pebble-smooth',
      'facility:pebble-moss',
      'facility:rock-grain',
      'facility:rock-moss',
      'facility:rubber-mold',
      'facility:stump-bark',
      'facility:stump-bark-decayed',
      'facility:stump-face',
    ]) {
      expect(existingKeys.has(key)).toBe(false);
    }
  });

  it('stepping-grain / stepping-moss（T027.5）：两新键互异、与既有配方键互异（含 rock-grain——直复用否决的键级证据）；stepping-grain 跨底色共享键（汀步干石 default/ochre 两卡）', () => {
    // 消费语义：干石两卡（灰青/黄褐）同配方不同底色（rock-grain 跨 garden_rock 两卡
    // 同则——但本资产不走 rock-grain：极坐标顶面帧放射纹失真 ⇒ 分基面新键）；踩踏
    // 排除带苔覆烘进 GLSL 常量 ⇒ moss 卡独立配方键（rock-moss/pebble-moss 苔带同则
    // ——覆位语境链第四数据点：rock-moss 下部带/pebble-moss 上部带在汀步 uv 帧下
    // 覆位语义皆错 ⇒ 新键）
    const grey = createFacilitySteppingStoneMaterial({ color: 0x67707a, metalness: 0, roughness: 0.9 });
    const ochre = createFacilitySteppingStoneMaterial({ color: 0xb08a4f, metalness: 0, roughness: 0.85 });
    const moss = createFacilitySteppingMossMaterial({ color: 0x7b8760, metalness: 0, roughness: 0.95 });
    crafted.push(grey, ochre, moss);
    expect(grey.customProgramCacheKey()).toBe('facility:stepping-grain');
    expect(ochre.customProgramCacheKey()).toBe(grey.customProgramCacheKey()); // 底色差异走材质 uniform，不占 program
    expect(moss.customProgramCacheKey()).toBe('facility:stepping-moss');
    expect(moss.customProgramCacheKey()).not.toBe(grey.customProgramCacheKey()); // 踩踏排除带苔覆 = 独立配方
    expect(grey.customProgramCacheKey()).not.toBe('facility:rock-grain'); // rock-grain 直复用否决（分基面新键——027.3 pebble 先例同构）
    // 与既有配方互异：五资产全部注入键零扰动（仍收敛 9 个），两新键与全部自然域键均不在其中
    const existingKeys = new Set(
      cases.flatMap(({ build }) => materialsOf(buildTracked(build))).filter(isInjected).map((m) => m.customProgramCacheKey()),
    );
    expect(existingKeys.size).toBe(9);
    for (const key of [
      'facility:stepping-grain',
      'facility:stepping-moss',
      'facility:deadwood-bark-decayed',
      'facility:pebble-smooth',
      'facility:pebble-moss',
      'facility:rock-grain',
      'facility:rock-moss',
      'facility:rubber-mold',
      'facility:stump-bark',
      'facility:stump-bark-decayed',
      'facility:stump-face',
    ]) {
      expect(existingKeys.has(key)).toBe(false);
    }
  });

  it('rockery-grain / rockery-moss（T027.6）：两新键互异、与既有配方键互异（含 rock-grain/rock-moss——直复用否决的键级证据）；rockery-grain 跨底色共享键（假山干石 default 土黄/weathered 灰褐两卡）', () => {
    // 消费语义：干石两卡（土黄/灰褐）同配方不同底色（rock-grain 跨 garden_rock 两卡
    // 同则——但本资产不走 rock-grain：缝场帧 u×34 读作等缝距轮廓环 ⇒ 分基面新键）；
    // 缝场主导复合富集苔覆烘进 GLSL 常量 ⇒ moss 卡独立配方键（rock-moss/pebble-moss
    // 苔带同则——覆位语境链第五数据点：四既有苔键无一以缝场为主导因子）
    const ochre = createFacilityRockeryStoneMaterial({ color: 0xb08a4f, metalness: 0, roughness: 0.88 });
    const weathered = createFacilityRockeryStoneMaterial({ color: 0x8a7a66, metalness: 0, roughness: 0.92 });
    const moss = createFacilityRockeryMossMaterial({ color: 0x7b8760, metalness: 0, roughness: 0.95 });
    crafted.push(ochre, weathered, moss);
    expect(ochre.customProgramCacheKey()).toBe('facility:rockery-grain');
    expect(weathered.customProgramCacheKey()).toBe(ochre.customProgramCacheKey()); // 底色差异走材质 uniform，不占 program
    expect(moss.customProgramCacheKey()).toBe('facility:rockery-moss');
    expect(moss.customProgramCacheKey()).not.toBe(ochre.customProgramCacheKey()); // 缝场苔覆带 = 独立配方
    // rock-grain / rock-moss 直复用否决的键级证据（027.5 先例同位断言）
    expect(ochre.customProgramCacheKey()).not.toBe('facility:rock-grain');
    expect(moss.customProgramCacheKey()).not.toBe('facility:rock-moss');
    // 与既有配方互异：五资产全部注入键零扰动（仍收敛 9 个），两新键与全部自然域键均不在其中
    const existingKeys = new Set(
      cases.flatMap(({ build }) => materialsOf(buildTracked(build))).filter(isInjected).map((m) => m.customProgramCacheKey()),
    );
    expect(existingKeys.size).toBe(9);
    for (const key of [
      'facility:rockery-grain',
      'facility:rockery-moss',
      'facility:stepping-grain',
      'facility:stepping-moss',
      'facility:deadwood-bark-decayed',
      'facility:pebble-smooth',
      'facility:pebble-moss',
      'facility:rock-grain',
      'facility:rock-moss',
      'facility:rubber-mold',
      'facility:stump-bark',
      'facility:stump-bark-decayed',
      'facility:stump-face',
    ]) {
      expect(existingKeys.has(key)).toBe(false);
    }
  });

  it('timber-planed（T028.1）：与既有配方键互异（含 wood-slats——直复用否决的键级证据）；跨底色共享键（廊架木面 default 红棕/carbonized 碳化棕两卡）；pergola build 接线 0 组新键 / 1 组 metal-brush-pole 直复用', () => {
    // 消费语义：廊架木面两卡（红棕/碳化棕）同配方不同底色（rock-grain 跨卡同则）——
    // 但本资产不走 wood-slats：盒式六面帧上木纹读向随构件轴向混向（柱 v 轴/梁凳
    // u 轴/格栅双轴互斥）⇒ 物体法线面族分闸新键（027.5/027.6 帧域检验链第四次）
    const red = createFacilityPlanedTimberMaterial({ color: 0x8a5a3a, metalness: 0, roughness: 0.55 });
    const carbonized = createFacilityPlanedTimberMaterial({ color: 0x5e3a28, metalness: 0, roughness: 0.55 });
    crafted.push(red, carbonized);
    expect(red.customProgramCacheKey()).toBe('facility:timber-planed');
    expect(carbonized.customProgramCacheKey()).toBe(red.customProgramCacheKey()); // 底色差异走材质 uniform，不占 program
    expect(red.customProgramCacheKey()).not.toBe('facility:wood-slats'); // wood-slats 直复用否决（盒式六面帧轴向混向——分基面新键）
    // pergola build 接线（资产侧键级证据）：0 木面组 = timber-planed 新键（跨卡同键）/
    // 1 金属组 = metal-brush-pole 直复用（与 streetlamp 杆件共享 program）；木变栓不变
    const defaultSource = buildTracked(buildPergola);
    const [defaultWood, defaultSteel] = materialsOf(defaultSource);
    const carbonizedSource = buildTracked(() => buildPergola({ preset: 'carbonized' }));
    const [carbonizedWood, carbonizedSteel] = materialsOf(carbonizedSource);
    expect(defaultWood!.customProgramCacheKey()).toBe('facility:timber-planed');
    expect(carbonizedWood!.customProgramCacheKey()).toBe('facility:timber-planed'); // 跨卡共享 program
    expect(defaultSteel!.customProgramCacheKey()).toBe('facility:metal-brush-pole'); // 金属面谱系直复用
    expect(carbonizedSteel!.customProgramCacheKey()).toBe(defaultSteel!.customProgramCacheKey()); // 栓不变
    // 与既有配方互异：五资产全部注入键零扰动（仍收敛 9 个），新键与全部自然域键均不在其中
    const existingKeys = new Set(
      cases.flatMap(({ build }) => materialsOf(buildTracked(build))).filter(isInjected).map((m) => m.customProgramCacheKey()),
    );
    expect(existingKeys.size).toBe(9);
    for (const key of [
      'facility:timber-planed',
      'facility:rockery-grain',
      'facility:rockery-moss',
      'facility:stepping-grain',
      'facility:stepping-moss',
      'facility:deadwood-bark-decayed',
      'facility:pebble-smooth',
      'facility:pebble-moss',
      'facility:rock-grain',
      'facility:rock-moss',
      'facility:rubber-mold',
      'facility:stump-bark',
      'facility:stump-bark-decayed',
      'facility:stump-face',
    ]) {
      expect(existingKeys.has(key)).toBe(false);
    }
  });

  it('guard_booth 接线（T028.2）：0/1 组 paint-matte-fade 跨卡共享键（裙板/上楣同配方异底材）+ 2/4 组 metal-brush-pole/cast-iron 谱系直复用（零新键——与既有消费者同键）+ 3 组玻璃 plain 无注入（域内首例半透，质感承重面全在 uniform）', () => {
    // 消费语义（Step 2 三裁定，零新键零注入）：围护板喷漆两槽直复用牌面喷涂漆键
    // （镀锌板氟碳/烤漆做法域与标识牌喷涂同构——橘皮颗粒 + 轻日晒褪色，竖直面帧
    // v=高度轴成立；檐顶 ±Y 面褪色沿进深向幅度 ±0.035 消费距不可辨记档）；
    // 框架直复用杆件拉丝键（沙光/镀锌型材读向——角柱/窗棂/门梃 9/13 部件 v=长轴
    // 竖纹成立，3 窗台压条 + 1 门横杆横长窄条拉丝沿短轴 = 5cm 带高内非显性错向
    // 已知取舍，身份面零伤害）；底架直复用铸铁键（接地构造层深色金属，浇铸斑
    // 语义偏移在 0.09m 贴地带不可读）；玻璃半透域内首例 = plain 无注入（透明混合
    // 新位——opacity/roughness/tint 全在 uniform，最小集纪律不建配方键）
    const [skirt, header, frame, glass, base] = materialsOf(buildTracked(buildGuardBooth));
    expect(skirt.customProgramCacheKey()).toBe('facility:paint-matte-fade'); // 0 裙板 = 喷涂漆直复用
    expect(header.customProgramCacheKey()).toBe(skirt.customProgramCacheKey()); // 1 上楣/檐顶 = 同配方异底材（共享 program）
    expect(frame.customProgramCacheKey()).toBe('facility:metal-brush-pole'); // 2 框架 = 杆件拉丝直复用
    expect(base.customProgramCacheKey()).toBe('facility:cast-iron'); // 4 底架 = 铸铁直复用
    // 直复用 = 与既有消费者同键（跨资产共享 program 的键级证据：牌面漆 ↔ 标识牌、拉丝 ↔ 路灯杆）
    const sign = materialsOf(buildTracked(buildSignpost));
    const lamp = materialsOf(buildTracked(buildStreetlamp));
    expect(skirt.customProgramCacheKey()).toBe(sign[2]!.customProgramCacheKey()); // paint-matte-fade ↔ 标识牌牌面
    expect(frame.customProgramCacheKey()).toBe(lamp[0]!.customProgramCacheKey()); // metal-brush-pole ↔ 路灯杆
    // 3 玻璃 = plain 半透（域内首例透明混合新位）：无注入、无 USE_UV、零纹理、半透参数 uniform 承载
    expect(isInjected(glass)).toBe(false);
    expect(glass.defines?.USE_UV).toBeUndefined();
    expect(glass).toBeInstanceOf(THREE.MeshStandardMaterial); // InstancedMesh/instanceColor 前提
    expect(glass.transparent).toBe(true);
    expect(glass.opacity).toBe(0.35);
    for (const slot of TEXTURE_SLOTS) expect(glass[slot], `${slot} 应为空`).toBeNull(); // 纯参数化零纹理
    // 警务卡：0/1 组键不变（跨卡共享 program——底色差异走材质 uniform）+ 上白下蓝双段卡值 + 框玻底跨卡恒定
    const [policeSkirt, policeHeader, policeFrame, , policeBase] = materialsOf(buildTracked(() => buildGuardBooth({ preset: 'police' })));
    expect(policeSkirt.customProgramCacheKey()).toBe(skirt.customProgramCacheKey()); // 跨卡共享 program
    expect(policeHeader.customProgramCacheKey()).toBe(header.customProgramCacheKey());
    expect(policeSkirt.color.getHexString()).not.toBe(skirt.color.getHexString()); // 下段警察蓝
    expect(policeHeader.color.getHexString()).not.toBe(header.color.getHexString()); // 上段警务白
    expect(policeFrame.customProgramCacheKey()).toBe(frame.customProgramCacheKey()); // 板变框玻不变（D44 #1 建筑件第二例）
    expect(policeBase.customProgramCacheKey()).toBe(base.customProgramCacheKey());
    // 零新键键级证据：岗亭全部注入键 ⊆ 既有九键集（本资产零配方键新增——五资产键集仍收敛 9 个）
    const existingKeys = new Set(
      cases.flatMap(({ build }) => materialsOf(buildTracked(build))).filter(isInjected).map((m) => m.customProgramCacheKey()),
    );
    expect(existingKeys.size).toBe(9);
    for (const key of [skirt, header, frame, base].map((m) => m.customProgramCacheKey())) {
      expect(existingKeys.has(key), `${key} 应为既有键（零新键）`).toBe(true);
    }
  });

  it('power_cabinet 接线（T028.3）：0 组 paint-matte-fade 跨卡共享键（板面喷塑——板变框不变）+ 1/3 组 grain-fine 同配方异底材（深色构件/混凝土基座）+ 2 组 metal-brush-pole 谱系直复用（零新键——与既有消费者同键）+ 4/5 组警示黄/牌面白 plain 无注入（GB 2894 安全色块）', () => {
    // 消费语义（Step 2 四裁定，零新键零注入）：板面喷塑直复用喷涂漆键（静电粉末
    // 喷涂桔纹 Spec §5 与标识牌/岗亭围护板做法域同构——消费者序 标识牌→岗亭→
    // 配电柜；柜体/门扇竖直面帧 v=高度轴日晒褪色成立，檐板 ±Y 面沿进深向 ±0.035
    // 于 1.90m+ 高带消费距不可辨——028.2 檐顶同取舍记档）；深色构件与基座直复用
    // 细颗粒键两槽共享 program（百叶暗背板/叶片/黑边衬底哑光涂装 + C25 混凝土细
    // 骨料——底色/糙度差异走材质 uniform；rock-grain 直复用否决：竖向侵蚀槽为
    // 风化立石语言，0.25m 贴地窄带读作密集竖纹且无混凝土语境）；五金直复用杆件
    // 拉丝键（竖把手 0.32m Y 长轴四侧面 v=Y 竖纹成立，锁芯块 3–5cm 小件方向
    // 非显性——028.1 螺栓 O-1 消费距极限同则）；警示黄/牌面白 plain 不注入
    //（GB 2894 安全色块纯色读向——注入颗粒伤害标准安全色辨识，028.2 玻璃 plain 同则）
    const [panel, dark, hardware, plinth, yellow, plate] = materialsOf(buildTracked(buildPowerCabinet));
    expect(panel.customProgramCacheKey()).toBe('facility:paint-matte-fade'); // 0 板面 = 喷涂漆直复用
    expect(dark.customProgramCacheKey()).toBe('facility:grain-fine'); // 1 深色构件 = 细颗粒直复用
    expect(plinth.customProgramCacheKey()).toBe(dark.customProgramCacheKey()); // 3 基座 = 同配方异底材（共享 program）
    expect(plinth.color.getHexString()).not.toBe(dark.color.getHexString()); // 异底材证据（#9a958c 混凝土灰 vs #1f2326 深色构件）
    expect(hardware.customProgramCacheKey()).toBe('facility:metal-brush-pole'); // 2 五金 = 杆件拉丝直复用
    // 直复用 = 与既有消费者同键（跨资产共享 program 的键级证据：喷塑漆 ↔ 标识牌牌面、细颗粒 ↔ 垃圾桶翻盖板、拉丝 ↔ 路灯杆）
    const sign = materialsOf(buildTracked(buildSignpost));
    const bin = materialsOf(buildTracked(buildTrashbin));
    const lamp = materialsOf(buildTracked(buildStreetlamp));
    expect(panel.customProgramCacheKey()).toBe(sign[2]!.customProgramCacheKey()); // paint-matte-fade ↔ 标识牌牌面
    expect(dark.customProgramCacheKey()).toBe(bin[4]!.customProgramCacheKey()); // grain-fine ↔ 翻盖板（去重序末位）
    expect(hardware.customProgramCacheKey()).toBe(lamp[0]!.customProgramCacheKey()); // metal-brush-pole ↔ 路灯杆
    // 4 警示黄 / 5 牌面白 = plain 安全色块（无注入、无 USE_UV、零纹理、色值承重）
    for (const [material, hex] of [[yellow, 'f2c00e'], [plate, 'f4f3ee']] as const) {
      expect(isInjected(material)).toBe(false);
      expect(material.defines?.USE_UV).toBeUndefined();
      expect(material).toBeInstanceOf(THREE.MeshStandardMaterial); // InstancedMesh/instanceColor 前提
      expect(material.color.getHexString()).toBe(hex);
      for (const slot of TEXTURE_SLOTS) expect(material[slot], `${slot} 应为空`).toBeNull(); // 纯参数化零纹理
    }
    // 青绿卡：0 组键不变（跨卡共享 program——底色差异走材质 uniform）+ 其余五层跨卡键与色恒定（板变框不变——D44 #1 建筑件第三例：廊架 028.1 → 岗亭 028.2 → 配电柜）
    const [greenPanel, greenDark, greenHardware, greenPlinth, greenYellow, greenPlate] = materialsOf(
      buildTracked(() => buildPowerCabinet({ preset: 'teal-green' })),
    );
    expect(greenPanel.customProgramCacheKey()).toBe(panel.customProgramCacheKey()); // 跨卡共享 program
    expect(greenPanel.color.getHexString()).not.toBe(panel.color.getHexString()); // 电气灰 ↔ 青绿
    expect(greenPanel.color.getHexString()).toBe('2dbea5');
    for (const [green, base] of [
      [greenDark, dark],
      [greenHardware, hardware],
      [greenPlinth, plinth],
      [greenYellow, yellow],
      [greenPlate, plate],
    ] as const) {
      expect(green.customProgramCacheKey()).toBe(base.customProgramCacheKey()); // 板变框不变
      expect(green.color.getHexString()).toBe(base.color.getHexString());
    }
    // 零新键键级证据：配电柜全部注入键 ⊆ 既有九键集（本资产零配方键新增——五资产键集仍收敛 9 个）
    const existingKeys = new Set(
      cases.flatMap(({ build }) => materialsOf(buildTracked(build))).filter(isInjected).map((m) => m.customProgramCacheKey()),
    );
    expect(existingKeys.size).toBe(9);
    for (const material of [panel, dark, hardware, plinth]) {
      expect(existingKeys.has(material.customProgramCacheKey()), `${material.customProgramCacheKey()} 应为既有键（零新键）`).toBe(true);
    }
  });

  it('tile-course（T028.4）：与既有配方键互异（含 grain-fine〔Step 1 基线否决〕/rock-grain〔方向同型的语义否决〕/wood-slats——三级否决的键级证据）；跨底色共享键；pavilion build 接线 0 组新键 + 1 组 timber-planed 直复用（瓦变木不变）+ 2 组 grain-fine 与配电柜同键异底材', () => {
    // 消费语义（Step 2 三裁定，一新增两复用）：瓦面 = 构造等距可数瓦垄条纹
    // （Spec §1 #9 / §4 层级 6 第一身份面读向）——grain-fine 全各向同性零方向槽
    //（028.3 消费注释定位「条数节奏由几何横条承载」，而本资产瓦垄几何已裁归
    // 材质面〔Step 1 模块头〕⇒ 零承载）/ rock-grain 竖向侵蚀槽方向恰同型但噪声
    // 破碎不可数 + facRockSoil 埋土暗带画在檐口语义错误 / wood-slats 年轮环带
    // 横向条纹垂直于垄向 ⇒ 分基面新键（帧域检验链第五案例）；木构 = 028.1 廊架键
    // 直复用（碳化木 Spec §5 木主域，盒式六面帧面族分闸承接）；宝顶 = grain-fine
    // 陶质微颗粒直复用（0.28m 小件各向同性安全——Step 1「与瓦面同配方」设计随
    // 瓦面换键解体，独持 grain-fine）
    const tile = createFacilityTileCourseMaterial({ color: 0x667079, metalness: 0, roughness: 0.85 });
    const resin = createFacilityTileCourseMaterial({ color: 0x2f3236, metalness: 0, roughness: 0.88 }); // 树脂深灰黑候选域代表值（[Q4] 快筛不建卡——仅 program 共享证据）
    crafted.push(tile, resin);
    expect(tile.customProgramCacheKey()).toBe('facility:tile-course');
    expect(resin.customProgramCacheKey()).toBe(tile.customProgramCacheKey()); // 底色差异走材质 uniform，不占 program
    // 三级直复用否决的键级证据
    expect(tile.customProgramCacheKey()).not.toBe('facility:grain-fine'); // grain-fine（Step 1 基线）否决：零方向槽不能承载瓦垄条纹
    expect(tile.customProgramCacheKey()).not.toBe('facility:rock-grain'); // rock-grain 否决：噪声破碎侵蚀槽不可数（方向同型的语义否决）
    expect(tile.customProgramCacheKey()).not.toBe('facility:wood-slats'); // wood-slats 否决：年轮环带横向条纹垂直于垄向
    // pavilion build 接线（资产侧键级证据）：0 瓦面组 = tile-course 新键（跨卡共享
    // program）/ 1 木构组 = timber-planed 直复用 / 2 宝顶组 = grain-fine 直复用
    const [tileMat, woodMat, finialMat] = materialsOf(buildTracked(buildPavilion));
    expect(tileMat.customProgramCacheKey()).toBe('facility:tile-course');
    expect(woodMat.customProgramCacheKey()).toBe('facility:timber-planed');
    expect(finialMat.customProgramCacheKey()).toBe('facility:grain-fine');
    expect(tileMat.side).toBe(THREE.DoubleSide); // 檐下仰视望板底面（parasol 伞面同型接线面）
    // 直复用 = 与既有消费者同键（跨资产共享 program 的键级证据：timber ↔ 廊架木面、grain-fine ↔ 配电柜深色构件/基座）
    const [pergolaWood] = materialsOf(buildTracked(buildPergola));
    const [, cabinetDark, , cabinetPlinth] = materialsOf(buildTracked(buildPowerCabinet));
    expect(woodMat.customProgramCacheKey()).toBe(pergolaWood.customProgramCacheKey()); // timber-planed ↔ 廊架
    expect(finialMat.customProgramCacheKey()).toBe(cabinetDark.customProgramCacheKey()); // grain-fine ↔ 配电柜
    expect(finialMat.customProgramCacheKey()).toBe(cabinetPlinth.customProgramCacheKey()); // 同配方异底材 ×2 槽共享 program
    expect(finialMat.color.getHexString()).not.toBe(cabinetDark.color.getHexString()); // 异底材证据（#4a4f55 深陶灰 vs #1f2326 深色构件）
    // 未知卡回退默认卡：三层键与色不变（瓦变木/宝不变——D44 #1 建筑件第四例；单卡资产以回退路径验证跨卡共享 program）
    const [unknownTile, unknownWood, unknownFinial] = materialsOf(buildTracked(() => buildPavilion({ preset: 'nonexistent-card' })));
    expect(unknownTile.customProgramCacheKey()).toBe(tileMat.customProgramCacheKey()); // 跨卡共享 program
    expect(unknownTile.color.getHexString()).toBe(tileMat.color.getHexString()); // 回退默认卡（读侧之外第二层防御）
    for (const [mat, base] of [
      [unknownWood, woodMat],
      [unknownFinial, finialMat],
    ] as const) {
      expect(mat.customProgramCacheKey()).toBe(base.customProgramCacheKey());
      expect(mat.color.getHexString()).toBe(base.color.getHexString());
    }
    // 与既有配方互异：五资产全部注入键零扰动（仍收敛 9 个），新键不在其中——防配方键撞车串 program
    const existingKeys = new Set(
      cases.flatMap(({ build }) => materialsOf(buildTracked(build))).filter(isInjected).map((m) => m.customProgramCacheKey()),
    );
    expect(existingKeys.size).toBe(9);
    expect(existingKeys.has('facility:tile-course')).toBe(false);
  });

  it('pergola_corridor 接线（T028.5）：0 组 timber-planed 与廊架同键跨资产共享（建筑件域最强同构复用的键级证据）+ 跨卡共享 program（木变栓不变）+ 1 组 metal-brush-pole 廊架同值直复用 + 未知卡回退默认卡 + 零新键', () => {
    // 消费语义（Step 2 两裁定，零新键零注入）：木面组 67 部件 timber-planed 直复用
    //（028.1 廊架键——Spec §5 防腐木主调沿承 Verified + 任务书身份①「廊架构件
    // 语言直线复用」的材质侧承证；盒式六面帧面族分闸成立位与廊架同构：柱列竖纹
    //〔10 柱 Y 长轴四侧面 along=v=Y〕+ 纵梁顶/坐凳坐面 ±Y 面沿长轴 along=u=X；
    // 取舍位同型：格栅各面横纹细理 / 梁凳侧面 0.1–0.45m 低高度带竖纹细理 / 端面
    // 端理；梁位谱位差新失真位记档——连廊横梁（每柱线横向跨廊宽）长轴 Z 落 v
    // ⇒ ±Y 顶/底面木纹横过梁宽 0.07m 窄带（纵梁叠盖 + 格栅上方遮挡 + 消费距
    // ≥3m 物理视觉极限——028.1 螺栓 O-1 同则，不为小件面建新键）；金属组
    // metal-brush-pole 廊架同值直复用（#9aa0a6/0.85/0.4 逐位一致——螺栓轴向
    // X vs 廊架 Z = 沿轴拉丝语义同构位移位，Φ12mm 小件方向非显性 O-1 同则）
    const [corridorWood, corridorSteel] = materialsOf(buildTracked(buildPergolaCorridor));
    expect(corridorWood.customProgramCacheKey()).toBe('facility:timber-planed'); // 0 木面组 = 廊架键直复用
    expect(corridorSteel.customProgramCacheKey()).toBe('facility:metal-brush-pole'); // 1 金属组 = 杆件拉丝直复用
    // 直复用 = 与既有消费者同键（跨资产共享 program 的键级证据：timber ↔ 廊架木面〔建筑件域最强同构对——
    // 同语言不同形制共享 program〕+ 亭木构〔第三消费者〕、拉丝 ↔ 廊架螺栓 + 路灯杆）
    const [pergolaWood, pergolaSteel] = materialsOf(buildTracked(buildPergola));
    const [, pavilionWood] = materialsOf(buildTracked(buildPavilion)); // 亭分层序 = [瓦面, 木构, 宝顶]——木构在组 1
    const lamp = materialsOf(buildTracked(buildStreetlamp));
    expect(corridorWood.customProgramCacheKey()).toBe(pergolaWood.customProgramCacheKey()); // timber-planed ↔ 廊架
    expect(corridorWood.customProgramCacheKey()).toBe(pavilionWood.customProgramCacheKey()); // timber-planed ↔ 亭木构
    expect(corridorSteel.customProgramCacheKey()).toBe(pergolaSteel.customProgramCacheKey()); // metal-brush-pole ↔ 廊架螺栓
    expect(corridorSteel.customProgramCacheKey()).toBe(lamp[0]!.customProgramCacheKey()); // metal-brush-pole ↔ 路灯杆
    // 廊架同值直复用的底材逐位证据（非仅键同——连廊接线值 = 廊架 build 行原值）
    expect(corridorWood.roughness).toBe(pergolaWood.roughness); // 木油缎面 0.55（028.1 首轮实测校准值沿承）
    expect(corridorWood.metalness).toBe(pergolaWood.metalness);
    expect(corridorSteel.color.getHexString()).toBe(pergolaSteel.color.getHexString()); // 不锈钢 #9aa0a6
    expect(corridorSteel.metalness).toBe(pergolaSteel.metalness); // 0.85
    expect(corridorSteel.roughness).toBe(pergolaSteel.roughness); // 0.4
    // 碳化卡：木变栓不变（D44 #1「冠变干不变」建筑件第五例：廊架→岗亭→配电柜→亭→连廊）
    const [carbonizedWood, carbonizedSteel] = materialsOf(buildTracked(() => buildPergolaCorridor({ preset: 'carbonized' })));
    expect(carbonizedWood.customProgramCacheKey()).toBe(corridorWood.customProgramCacheKey()); // 跨卡共享 program（底色走 uniform）
    expect(carbonizedWood.color.getHexString()).not.toBe(corridorWood.color.getHexString()); // 红棕 ↔ 碳化棕
    expect(carbonizedWood.color.getHexString()).toBe('5e3a28'); // 028.1 双卡沿承值（Spec §5 色卡节——无新卡证据不建卡）
    expect(carbonizedSteel.customProgramCacheKey()).toBe(corridorSteel.customProgramCacheKey()); // 栓不变
    expect(carbonizedSteel.color.getHexString()).toBe(corridorSteel.color.getHexString());
    // 未知卡回退默认卡：两卡防御面（build 只认本资产两卡，缺省路径逐位一致——回退路径验证跨卡共享 program）
    const [unknownWood, unknownSteel] = materialsOf(buildTracked(() => buildPergolaCorridor({ preset: 'nonexistent-card' })));
    expect(unknownWood.customProgramCacheKey()).toBe(corridorWood.customProgramCacheKey());
    expect(unknownWood.color.getHexString()).toBe(corridorWood.color.getHexString()); // 回退默认卡（读侧之外第二层防御）
    expect(unknownSteel.customProgramCacheKey()).toBe(corridorSteel.customProgramCacheKey());
    expect(unknownSteel.color.getHexString()).toBe(corridorSteel.color.getHexString());
    // 零新键键级证据：连廊全部注入键 ⊆ 既有消费者键并集（五资产 9 键 + 廊架
    // timber-planed + 亭 tile-course = 11——连廊零贡献零扩张 = 本资产零配方键新增）
    const existingKeys = new Set(
      cases.flatMap(({ build }) => materialsOf(buildTracked(build))).filter(isInjected).map((m) => m.customProgramCacheKey()),
    );
    for (const material of [...materialsOf(buildTracked(buildPergola)), ...materialsOf(buildTracked(buildPavilion))]) {
      if (isInjected(material)) existingKeys.add(material.customProgramCacheKey());
    }
    expect(existingKeys.size).toBe(11);
    for (const material of [corridorWood, corridorSteel]) {
      expect(existingKeys.has(material.customProgramCacheKey()), `${material.customProgramCacheKey()} 应为既有键（零新键）`).toBe(true);
    }
  });

  it('stone-course（T028.6）：与既有配方键互异（含 rock-grain〔世界尺度帧 + 风化语义双否决〕/tile-course〔构造周期族内方向互异〕/grain-fine〔组 0 零方向槽〕——三级否决的键级证据）；跨底色共享键（整桥换石材两卡）；garden_bridge build 接线 0 组新键 + 1 组 grain-fine 直复用（双组随卡同变——全石资产退化态）', () => {
    // 消费语义（Step 2 两裁定，一新增一直复用）：桥身 = 条石砌筑层理（Spec §5
    // 石桥主调「拱券块石 + 侧墙条石」Verified——bed joint 水平行 + per-course
    // 错缝竖缝构造排布律）——rock-grain 竖向侵蚀槽为风化立石语言（028.3/028.5/
    // 028.6 假山三连否决先例）且设计帧为「u 环绕/v 全高归一」归一域，桥身
    // Extrude WorldUVGenerator 为世界米尺度帧（盖面 u=x/v=y、侧带 v=1−z）：
    // u×34 在世界域 = 34 周期/m 密集竖纹 + facRockSoil 基部暗带画在拱脚贴水位
    //（P1）语义错误 ⇒ 分基面新键（帧域检验链第六案例：世界尺度帧）；tile-course
    // 构造周期条纹沿 u（檐口向）+ 陶瓦搭接/垂脊构造层，条石层理 = v 向水平行
    // 方向相反族内互异；grain-fine 零方向槽不能承载层理第一读向（028.4 同型）。
    // 石栏杆 = 细料石机切微颗粒（grain-fine 做法域中性键第五消费者——栏杆件
    // 中小件各向同性安全，宝顶 0.28m 小件先例同则）
    const grey = createFacilityStoneCourseMaterial({ color: 0x8d908b, metalness: 0, roughness: 0.85 });
    const marble = createFacilityStoneCourseMaterial({ color: 0xdcd6c8, metalness: 0, roughness: 0.85 }); // 汉白玉暖白副卡（Spec #24 双卡域）
    crafted.push(grey, marble);
    expect(grey.customProgramCacheKey()).toBe('facility:stone-course');
    expect(marble.customProgramCacheKey()).toBe(grey.customProgramCacheKey()); // 整桥换石材：底色差异走材质 uniform，不占 program
    // 三级直复用否决的键级证据
    expect(grey.customProgramCacheKey()).not.toBe('facility:rock-grain'); // rock-grain 否决：风化立石语言 + 世界尺度帧双失真（帧域检验链第六案例）
    expect(grey.customProgramCacheKey()).not.toBe('facility:tile-course'); // tile-course 否决：构造周期族内方向互异（u 向垄 ↔ v 向行）
    expect(grey.customProgramCacheKey()).not.toBe('facility:grain-fine'); // grain-fine 否决〔组 0〕：零方向槽不能承载侧墙条石层理
    // garden_bridge build 接线（资产侧键级证据）：0 桥身石面组 = stone-course 新键
    //（跨卡共享 program）/ 1 石栏杆组 = grain-fine 直复用
    const [bridgeMain, bridgeRail] = materialsOf(buildTracked(buildGardenBridge));
    expect(bridgeMain.customProgramCacheKey()).toBe('facility:stone-course');
    expect(bridgeRail.customProgramCacheKey()).toBe('facility:grain-fine');
    // 直复用 = 与既有消费者同键（跨资产共享 program 的键级证据：grain-fine ↔ 配电柜深色构件/基座 + 亭宝顶——异底材 ×3 槽跨资产共享）
    const [, cabinetDark, , cabinetPlinth] = materialsOf(buildTracked(buildPowerCabinet));
    const [, , pavilionFinial] = materialsOf(buildTracked(buildPavilion)); // 亭分层序 = [瓦面, 木构, 宝顶]
    expect(bridgeRail.customProgramCacheKey()).toBe(cabinetDark.customProgramCacheKey());
    expect(bridgeRail.customProgramCacheKey()).toBe(cabinetPlinth.customProgramCacheKey());
    expect(bridgeRail.customProgramCacheKey()).toBe(pavilionFinial.customProgramCacheKey());
    expect(bridgeRail.color.getHexString()).not.toBe(cabinetDark.color.getHexString()); // 异底材证据（#8d908b 青灰石 vs #1f2326 深色构件）
    // Step 1 冻结底材微差：主体粗面 0.85 / 栏杆细料石微光 0.8（分组立注入位证据）
    expect(bridgeMain.roughness).toBe(0.85);
    expect(bridgeRail.roughness).toBe(0.8);
    // 汉白玉卡：双组随卡同变（全石资产退化态——无跨卡恒定材质组，整桥换石材）+
    // 两组键不变（跨卡共享 program——底色走 uniform）
    const [marbleMain, marbleRail] = materialsOf(buildTracked(() => buildGardenBridge({ preset: 'marble-white' })));
    expect(marbleMain.customProgramCacheKey()).toBe(bridgeMain.customProgramCacheKey());
    expect(marbleRail.customProgramCacheKey()).toBe(bridgeRail.customProgramCacheKey());
    expect(marbleMain.color.getHexString()).not.toBe(bridgeMain.color.getHexString()); // 青灰 ↔ 汉白玉
    expect(marbleMain.color.getHexString()).toBe('dcd6c8'); // Spec #24 白/暖白域工程定档（D44 #7）
    expect(marbleRail.color.getHexString()).toBe(marbleMain.color.getHexString()); // 双组同值同变
    expect(bridgeMain.color.getHexString()).toBe('8d908b'); // default 卡青灰锚（芝麻灰花岗岩/青石域，Spec #24）
    // 未知卡回退默认卡：双组键与色不变（回退路径验证跨卡共享 program）
    const [unknownMain, unknownRail] = materialsOf(buildTracked(() => buildGardenBridge({ preset: 'nonexistent-card' })));
    expect(unknownMain.customProgramCacheKey()).toBe(bridgeMain.customProgramCacheKey());
    expect(unknownMain.color.getHexString()).toBe(bridgeMain.color.getHexString());
    expect(unknownRail.customProgramCacheKey()).toBe(bridgeRail.customProgramCacheKey());
    expect(unknownRail.color.getHexString()).toBe(bridgeRail.color.getHexString());
    // 新键键级证据：stone-course ∉ 既有消费者键并集（11 键——本资产贡献第 12 键）；
    // grain-fine ∈ 并集（直复用零扩张）
    const existingKeys = new Set(
      cases.flatMap(({ build }) => materialsOf(buildTracked(build))).filter(isInjected).map((m) => m.customProgramCacheKey()),
    );
    for (const material of [...materialsOf(buildTracked(buildPergola)), ...materialsOf(buildTracked(buildPavilion))]) {
      if (isInjected(material)) existingKeys.add(material.customProgramCacheKey());
    }
    expect(existingKeys.size).toBe(11);
    expect(existingKeys.has('facility:stone-course')).toBe(false); // 新键不在既有并集——防配方键撞车串 program
    expect(existingKeys.has(bridgeRail.customProgramCacheKey())).toBe(true); // grain-fine 直复用 ⊆ 既有键集
  });

  it('garden_wall 接线（T028.7）：0/1 组 grain-fine 同键异底材共享 program（四级否决零新键）+ 与配电柜/亭宝顶/桥栏杆同键跨资产共享（消费者序第六资产）+ 墙变带不变（D44 #1 建筑件第七例）+ Step 1 冻结底材值 + 未知卡回退默认卡', () => {
    // 消费语义（Step 2 两裁定，零新键零注入）：墙面组 = 白粉墙粉刷抹面
    //（石灰/纸筋灰细腻矿物基面——grain-fine 各向同性橘皮微起伏 + 白噪微点
    // 与抹面细麻点同构，做法域同构位 = 028.3 配电柜 C25 混凝土细骨料基座）；
    // 横带组 = 混凝土勒脚/压顶带（细骨料面 028.3 基座做法域先例）。四级否决：
    // stone-course——白粉墙抹灰盖缝（#26「双面抹灰」砌缝被面层覆盖）+ 芝麻灰
    // 大板密缝干挂（[22]「密缝」缝不显）两卡皆无外露砌筑条纹语义，且同组混合
    // 帧上 bed joint 行落在 Box 0–1 副域漏窗构件（P1 堆塑白）语义错误；
    // 砖缝新键——砖域卡未建（#31 第三色读向）+ 砖缝被抹灰覆盖无消费面；
    // rock-grain——风化立石语言（三连否决先例）+ 世界米帧 u×34 = 34 周期/m
    // 失真；plain——粉刷抹面微起伏是近距现实语义（非 028.3 警示黄安全色
    // 纯色位特例）。grain-fine 各向同性零方向槽 = 世界米帧 + Box 0–1 帧混合
    // 域均帧安全（028.3 百叶/基座帧安全先例——帧域检验链无失真位）
    const [face, band] = materialsOf(buildTracked(buildGardenWall));
    expect(face.customProgramCacheKey()).toBe('facility:grain-fine'); // 0 墙面组 = 细颗粒直复用
    expect(band.customProgramCacheKey()).toBe(face.customProgramCacheKey()); // 1 横带 = 同配方异底材（共享 program）
    expect(band.color.getHexString()).toBe('4d5052'); // 深色横带（P2 双问三段结构色判读）
    expect(band.color.getHexString()).not.toBe(face.color.getHexString()); // 异底材证据（白粉墙 vs 深色横带）
    expect(face.metalness).toBe(0); // 两组非金属基面
    expect(band.metalness).toBe(0);
    // Step 1 冻结底材值（分组立注入位证据——粉刷哑光 0.9 vs 横带 0.85，
    // 028.6 桥 0.85/0.8 冻结微差同型）
    expect(face.roughness).toBe(0.9);
    expect(band.roughness).toBe(0.85);
    // 直复用 = 与既有消费者同键（跨资产共享 program 的键级证据：grain-fine ↔
    // 配电柜深色构件/基座 + 亭宝顶 + 桥石栏杆——做法域中性键消费者序第六资产：
    // 灯壳→翻盖板→配电柜百叶/基座→亭宝顶→桥石栏杆→景墙）
    const [, cabinetDark, , cabinetPlinth] = materialsOf(buildTracked(buildPowerCabinet));
    const [, , pavilionFinial] = materialsOf(buildTracked(buildPavilion)); // 亭分层序 = [瓦面, 木构, 宝顶]
    const [, bridgeRail] = materialsOf(buildTracked(buildGardenBridge));
    expect(face.customProgramCacheKey()).toBe(cabinetDark.customProgramCacheKey());
    expect(face.customProgramCacheKey()).toBe(cabinetPlinth.customProgramCacheKey());
    expect(face.customProgramCacheKey()).toBe(pavilionFinial.customProgramCacheKey());
    expect(face.customProgramCacheKey()).toBe(bridgeRail.customProgramCacheKey());
    expect(face.color.getHexString()).not.toBe(cabinetDark.color.getHexString()); // 异底材证据（#e8e6de 白粉墙 vs #1f2326 深色构件）
    // 芝麻灰卡：墙变带不变（D44 #1 建筑件第七例——028.3 板变框不变/028.4 瓦变
    // 木不变/028.5 木变栓不变/028.6 全石退化态后回归恒定横带结构色态）：
    // 0 组键不变（跨卡共享 program——底色走 uniform）+ 1 组键与色恒定
    const [greyFace, greyBand] = materialsOf(buildTracked(() => buildGardenWall({ preset: 'sesame-grey' })));
    expect(greyFace.customProgramCacheKey()).toBe(face.customProgramCacheKey()); // 跨卡共享 program
    expect(greyFace.color.getHexString()).not.toBe(face.color.getHexString()); // 白粉墙 ↔ 芝麻灰
    expect(greyFace.color.getHexString()).toBe('8d908b'); // 芝麻灰贴面现代档（Spec #30 + [B28] 桥同域互证）
    expect(greyFace.roughness).toBe(face.roughness); // 底材微差跨卡恒定
    expect(greyBand.customProgramCacheKey()).toBe(band.customProgramCacheKey()); // 带不变
    expect(greyBand.color.getHexString()).toBe(band.color.getHexString());
    // 未知卡回退默认卡：两组键与色不变（回退路径验证跨卡共享 program）
    const [unknownFace, unknownBand] = materialsOf(buildTracked(() => buildGardenWall({ preset: 'nonexistent-card' })));
    expect(unknownFace.customProgramCacheKey()).toBe(face.customProgramCacheKey());
    expect(unknownFace.color.getHexString()).toBe(face.color.getHexString());
    expect(unknownFace.color.getHexString()).toBe('e8e6de'); // default 白粉墙卡锚（Spec #29 域 Verified / 色值 Inferred 工程定档）
    expect(unknownBand.customProgramCacheKey()).toBe(band.customProgramCacheKey());
    expect(unknownBand.color.getHexString()).toBe(band.color.getHexString());
    // 零新键键级证据：景墙全部注入键 ⊆ 既有消费者键并集（12 键——五资产 9 +
    // timber-planed + tile-course + stone-course，本资产零贡献零扩张）
    const existingKeys = new Set(
      cases.flatMap(({ build }) => materialsOf(buildTracked(build))).filter(isInjected).map((m) => m.customProgramCacheKey()),
    );
    for (const material of [
      ...materialsOf(buildTracked(buildPergola)),
      ...materialsOf(buildTracked(buildPavilion)),
      ...materialsOf(buildTracked(buildGardenBridge)),
    ]) {
      if (isInjected(material)) existingKeys.add(material.customProgramCacheKey());
    }
    expect(existingKeys.size).toBe(12);
    for (const material of [face, band]) {
      expect(existingKeys.has(material.customProgramCacheKey()), `${material.customProgramCacheKey()} 应为既有键（零新键）`).toBe(true);
    }
  });

  it('entrance_gate 接线（T028.8）：0 组 paint-matte-fade 跨卡共享键（柱楣变硷边不变——D44 #1 建筑件第八例）+ 1 组 grain-fine 同键跨资产共享（消费者序第七资产）+ 2 组牌位 plain 不注入（028.3 牌面白同则）+ Step 1 冻结底材值 + 未知卡回退默认卡 + 零新键', () => {
    // 消费语义（Step 2 三裁定，零新键）：金属涂装组 = 氟碳喷涂铝单板
    //（Spec §5 现代主调 [17][P1]）——paint-matte-fade 直复用（氟碳喷涂与
    // 喷涂漆/静电粉末喷涂做法域同构，消费者序 标识牌→岗亭→配电柜→门架；
    // 橘皮颗粒 + 轻日晒褪色承载氟碳三涂面；盒式六面帧 v=高度轴成立位：
    // 柱身四侧面/门楣 ±Z 大面（第一身份面）竖直褪色成立，楣 ±Y 顶底面沿
    // 进深向 ±0.035 于 4.0m+ 高带消费距不可辨——028.2 檐顶/028.3 檐板同
    // 取舍记档；grain-fine 占位否决——各向同性无褪色层，大面日晒褪色为
    // 喷涂漆谱系键第一身份层）；深色结构组 = grain-fine 直复用保持（深色
    // 哑光涂装微颗粒——028.3 百叶暗背板/黑边衬底做法域同构，柱础 0.25m
    // 矮带 + 收边 0.06m 薄板小件面各向同性帧安全）；牌位组 = plain 不注入
    //（028.3 牌面白同则——标识面纯色读向，文字/LOGO 承载位〔文字不建模〕
    // 色带纯色辨识承重，最小集纪律 12 tri 小面不占 program 槽）
    const [coating, structure, signage] = materialsOf(buildTracked(buildEntranceGate));
    expect(coating.customProgramCacheKey()).toBe('facility:paint-matte-fade'); // 0 涂装组 = 喷涂漆直复用（Step 1 grain-fine 占位换键）
    expect(structure.customProgramCacheKey()).toBe('facility:grain-fine'); // 1 深色结构 = 细颗粒直复用保持（Step 1 冻结底材）
    expect(structure.customProgramCacheKey()).not.toBe(coating.customProgramCacheKey()); // 两注入键分置（大面褪色涂装层 ≠ 中性微颗粒层——028.3 板面/深色构件同构分置）
    // 直复用 = 与既有消费者同键（跨资产共享 program 的键级证据：paint-matte-fade ↔
    // 标识牌牌面/岗亭裙板/配电柜板面〔先例链第四消费者〕、grain-fine ↔ 配电柜
    // 深色构件/基座 + 亭宝顶 + 桥石栏杆 + 景墙横带——消费者序第七资产：灯壳→
    // 翻盖板→配电柜百叶/基座→亭宝顶→桥石栏杆→景墙墙面/横带→门架深色结构）
    const sign = materialsOf(buildTracked(buildSignpost));
    const [boothSkirt] = materialsOf(buildTracked(buildGuardBooth));
    const [cabinetPanel, cabinetDark, , cabinetPlinth] = materialsOf(buildTracked(buildPowerCabinet));
    const [, , pavilionFinial] = materialsOf(buildTracked(buildPavilion)); // 亭分层序 = [瓦面, 木构, 宝顶]
    const [, bridgeRail] = materialsOf(buildTracked(buildGardenBridge));
    const [, wallBand] = materialsOf(buildTracked(buildGardenWall)); // 景墙分层序 = [墙面, 横带]
    expect(coating.customProgramCacheKey()).toBe(sign[2]!.customProgramCacheKey()); // paint-matte-fade ↔ 标识牌牌面
    expect(coating.customProgramCacheKey()).toBe(boothSkirt.customProgramCacheKey()); // ↔ 岗亭围护板
    expect(coating.customProgramCacheKey()).toBe(cabinetPanel.customProgramCacheKey()); // ↔ 配电柜板面
    expect(structure.customProgramCacheKey()).toBe(cabinetDark.customProgramCacheKey()); // grain-fine ↔ 配电柜深色构件
    expect(structure.customProgramCacheKey()).toBe(cabinetPlinth.customProgramCacheKey()); // ↔ 配电柜基座（异底材共享）
    expect(structure.customProgramCacheKey()).toBe(pavilionFinial.customProgramCacheKey()); // ↔ 亭宝顶
    expect(structure.customProgramCacheKey()).toBe(bridgeRail.customProgramCacheKey()); // ↔ 桥石栏杆
    expect(structure.customProgramCacheKey()).toBe(wallBand.customProgramCacheKey()); // ↔ 景墙横带
    expect(structure.color.getHexString()).not.toBe(cabinetDark.color.getHexString()); // 异底材证据（#3a3d41 深灰结构 vs #1f2326 深色构件）
    // 2 牌位 = plain 纯色位（无注入、无 USE_UV、零纹理、色值承重——028.3 牌面白同则）
    expect(isInjected(signage)).toBe(false);
    expect(signage.defines?.USE_UV).toBeUndefined();
    expect(signage).toBeInstanceOf(THREE.MeshStandardMaterial); // InstancedMesh/instanceColor 前提
    expect(signage.color.getHexString()).toBe('34383b'); // 深色牌面（[4] 标识承载位工程定档）
    for (const slot of TEXTURE_SLOTS) expect(signage[slot], `${slot} 应为空`).toBeNull(); // 纯参数化零纹理
    // Step 1 冻结底材值（分组立注入位证据——半哑金属涂装 0.2/0.6 + 深色结构
    // 0.2/0.65 + 牌面 0/0.6；换键时底材冻结不动的兑现）
    expect(coating.metalness).toBe(0.2);
    expect(coating.roughness).toBe(0.6);
    expect(structure.metalness).toBe(0.2);
    expect(structure.roughness).toBe(0.65);
    expect(signage.metalness).toBe(0);
    expect(signage.roughness).toBe(0.6);
    // 深灰卡：柱楣变硷边不变（D44 #1 建筑件第八例——028.3 板变框不变/028.4 瓦变
    // 木不变/028.5 木变栓不变/028.7 墙变带不变后：门架基调面 = 柱身 + 门楣金属
    // 涂装面）：0 组键不变（跨卡共享 program——底色走 uniform）+ 1/2 组键与色恒定
    const [greyCoating, greyStructure, greySignage] = materialsOf(buildTracked(() => buildEntranceGate({ preset: 'dark-grey' })));
    expect(greyCoating.customProgramCacheKey()).toBe(coating.customProgramCacheKey()); // 跨卡共享 program
    expect(greyCoating.color.getHexString()).not.toBe(coating.color.getHexString()); // 银白 ↔ 深灰
    expect(greyCoating.color.getHexString()).toBe('3f4347'); // 深灰卡（Spec #21 灰/黑涂装域工程定档）
    expect(coating.color.getHexString()).toBe('c9cdd1'); // default 银白卡锚（Spec #21 银白/闪银域）
    expect(greyStructure.customProgramCacheKey()).toBe(structure.customProgramCacheKey()); // 硷边不变
    expect(greyStructure.color.getHexString()).toBe(structure.color.getHexString());
    expect(greySignage.customProgramCacheKey()).toBe(signage.customProgramCacheKey()); // 牌位不变
    expect(greySignage.color.getHexString()).toBe(signage.color.getHexString());
    // 未知卡回退默认卡：三层键与色不变（回退路径验证跨卡共享 program）
    const [unknownCoating, unknownStructure, unknownSignage] = materialsOf(buildTracked(() => buildEntranceGate({ preset: 'nonexistent-card' })));
    expect(unknownCoating.customProgramCacheKey()).toBe(coating.customProgramCacheKey());
    expect(unknownCoating.color.getHexString()).toBe(coating.color.getHexString());
    expect(unknownStructure.customProgramCacheKey()).toBe(structure.customProgramCacheKey());
    expect(unknownStructure.color.getHexString()).toBe(structure.color.getHexString());
    expect(unknownSignage.customProgramCacheKey()).toBe(signage.customProgramCacheKey());
    expect(unknownSignage.color.getHexString()).toBe(signage.color.getHexString());
    // 零新键键级证据：门架全部注入键 ⊆ 既有消费者键并集（12 键——五资产 9 +
    // timber-planed + tile-course + stone-course，本资产零贡献零扩张）
    const existingKeys = new Set(
      cases.flatMap(({ build }) => materialsOf(buildTracked(build))).filter(isInjected).map((m) => m.customProgramCacheKey()),
    );
    for (const material of [
      ...materialsOf(buildTracked(buildPergola)),
      ...materialsOf(buildTracked(buildPavilion)),
      ...materialsOf(buildTracked(buildGardenBridge)),
    ]) {
      if (isInjected(material)) existingKeys.add(material.customProgramCacheKey());
    }
    expect(existingKeys.size).toBe(12);
    for (const material of [coating, structure]) {
      expect(existingKeys.has(material.customProgramCacheKey()), `${material.customProgramCacheKey()} 应为既有键（零新键）`).toBe(true);
    }
  });
});

describe('设施材质阶段（T002.4 阶段二）：无共享与零纹理资源', () => {
  it.each(cases)('$label：两次调用材质均为新实例（无模块级共享）', ({ build }) => {
    const matsA = new Set(materialsOf(buildTracked(build)));
    for (const material of materialsOf(buildTracked(build))) expect(matsA.has(material)).toBe(false);
  });

  it('纯注入路线零纹理资源：五资产全部材质不挂任何 map（dispose 无遗留可释放物）', () => {
    for (const { build } of cases) {
      for (const material of materialsOf(buildTracked(build))) {
        for (const slot of TEXTURE_SLOTS) expect(material[slot], `${slot} 应为空`).toBeNull();
      }
    }
  });
});

describe('设施材质阶段（T002.4 阶段二）：shader 源完整性（对 three 真实源组装）', () => {
  /** 用真实 THREE.ShaderLib.physical 源组装（onBeforeCompile 在 include 解析前运行于该源——真实环境形态，
   *  比stub更能暴露注入点漂移） */
  function assemble(material: THREE.Material): { vertexShader: string; fragmentShader: string } {
    const shader = {
      vertexShader: THREE.ShaderLib.physical.vertexShader,
      fragmentShader: THREE.ShaderLib.physical.fragmentShader,
    };
    material.onBeforeCompile(
      shader as unknown as WebGLProgramParametersWithUniforms,
      {} as unknown as THREE.WebGLRenderer,
    );
    return shader;
  }

  /** 递归展开 #include（模拟 WebGLProgram 的 resolveIncludes），供花括号配平与最终源检查 */
  function expandIncludes(source: string): string {
    let out = source;
    for (let guard = 0; out.includes('#include <') && guard < 10; guard++) {
      out = out.replace(/#include <([\w\d_]+)>/g, (_match, name: string) => {
        const chunk = (THREE.ShaderChunk as unknown as Record<string, string>)[name];
        if (chunk === undefined) throw new Error(`未知 chunk: ${name}`);
        return chunk;
      });
    }
    return out;
  }

  const countOccurrences = (source: string, target: string): number => source.split(target).length - 1;

  it.each(cases)('$label：升级材质组装后含噪声库/配方标记与 delta 回收，原生 chunk 原句保留', ({ build, injected }) => {
    const materials = materialsOf(buildTracked(build));
    materials.forEach((material, index) => {
      if (!injected[index]) return;
      const { fragmentShader } = assemble(material);
      expect(fragmentShader).toContain('facHash21'); // 公共噪声库注入
      expect(fragmentShader).toContain('float facVnoise'); // 库完整性（非仅标记）
      expect(fragmentShader).toContain('vec3 facColorMul'); // 配方调制量声明
      expect(fragmentShader).toContain('roughnessFactor = clamp(roughnessFactor + facRoughDelta'); // 糙度回收
      expect(fragmentShader).toContain('metalnessFactor = clamp(metalnessFactor + facMetalDelta'); // 金属度回收
      // 原生 chunk 原句保留（各恰一次——替换式注入未删改原句）
      expect(countOccurrences(fragmentShader, '#include <map_fragment>')).toBe(1);
      expect(countOccurrences(fragmentShader, '#include <color_fragment>')).toBe(1);
      expect(countOccurrences(fragmentShader, '#include <roughnessmap_fragment>')).toBe(1);
      expect(countOccurrences(fragmentShader, '#include <metalnessmap_fragment>')).toBe(1);
      // instanceColor 乘算链不被触碰：注入代码零 vColor 介入（桩源未展开 chunk，vColor 只可能来自注入）
      expect(fragmentShader).not.toContain('vColor');
    });
  });

  it('长椅木纹：组装后含年轮/纤维/板差配方变量与配方标记', () => {
    const wood = materialsOf(buildTracked(buildParkbench))[0]!;
    const { fragmentShader } = assemble(wood);
    expect(fragmentShader).toContain('// facility-pattern:wood-slats');
    expect(fragmentShader).toContain('facWoodRing');
    expect(fragmentShader).toContain('facWoodFiber');
    expect(fragmentShader).toContain('facWoodTint');
    expect(fragmentShader).toContain('vUv'); // 程序化纹理域为部件 uv
  });

  it('橡胶模压面（T025.1）：组装后含模压色斑/细颗粒配方变量与噪声库；跨底色注入源逐字一致；顶点无 vFacNormal', () => {
    const black = createFacilityRubberMoldMaterial({ color: 0x17171a, metalness: 0, roughness: 0.9 });
    const yellow = createFacilityRubberMoldMaterial({ color: 0xd7a20a, metalness: 0, roughness: 0.85 });
    crafted.push(black, yellow);
    const assembled = assemble(black);
    expect(assembled.fragmentShader).toContain('// facility-pattern:rubber-mold');
    expect(assembled.fragmentShader).toContain('facRubberMottle'); // 中低频模压色斑
    expect(assembled.fragmentShader).toContain('facRubberGrain'); // 细颗粒哑光起伏
    expect(assembled.fragmentShader).toContain('facHash21'); // 公共噪声库注入
    expect(assembled.fragmentShader).toContain('float facVnoise'); // 库完整性（非仅标记）
    expect(assembled.fragmentShader).toContain('vUv'); // 程序化纹理域为部件 uv（Box 型 0–1）
    // 底色差异只走材质 uniform——同配方注入后的 shader 源逐字一致（program 收敛的源级证据）
    expect(assemble(yellow).fragmentShader).toBe(assembled.fragmentShader);
    expect(assemble(yellow).vertexShader).toBe(assembled.vertexShader);
    expect(assembled.vertexShader).not.toContain('vFacNormal'); // 非旋压类配方，顶点保持原样
  });

  it('橡胶模压面（T025.1）：完整片元源 include 全展开、配平差值不变、原生 chunk 原句保留、零 vColor 介入', () => {
    const material = createFacilityRubberMoldMaterial({ color: 0x17171a, metalness: 0, roughness: 0.9 });
    crafted.push(material);
    // 与五资产 it.each 同口径：配平断言为注入前后差值不变（隔离本注入的结构完整性）
    const braceDelta = (source: string): number => countOccurrences(source, '{') - countOccurrences(source, '}');
    const pristineFragment = braceDelta(expandIncludes(THREE.ShaderLib.physical.fragmentShader));
    const pristineVertex = braceDelta(THREE.ShaderLib.physical.vertexShader);
    const assembled = assemble(material);
    const expanded = expandIncludes(assembled.fragmentShader);
    expect(expanded).not.toContain('#include <'); // 展开完备（无未知/残留 chunk）
    expect(braceDelta(expanded)).toBe(pristineFragment); // 片元结构配平差值不变
    expect(braceDelta(assembled.vertexShader)).toBe(pristineVertex); // 顶点同口径
    expect(expanded).toContain('facColorMul'); // 配方代码在最终源内
    // 原生 chunk 原句保留（各恰一次——替换式注入未删改原句）+ delta 回收语句
    expect(countOccurrences(assembled.fragmentShader, '#include <map_fragment>')).toBe(1);
    expect(countOccurrences(assembled.fragmentShader, '#include <color_fragment>')).toBe(1);
    expect(countOccurrences(assembled.fragmentShader, '#include <roughnessmap_fragment>')).toBe(1);
    expect(countOccurrences(assembled.fragmentShader, '#include <metalnessmap_fragment>')).toBe(1);
    expect(assembled.fragmentShader).toContain('roughnessFactor = clamp(roughnessFactor + facRoughDelta');
    expect(assembled.fragmentShader).toContain('metalnessFactor = clamp(metalnessFactor + facMetalDelta');
    expect(assembled.fragmentShader).not.toContain('vColor'); // instanceColor 乘算链不被触碰
  });

  it('石面粗面/苔面石配方（T027.1）：组装后含矿物色斑/侵蚀槽/粗颗粒与苔被带变量；跨底色注入源逐字一致；顶点无 vFacNormal', () => {
    const grey = createFacilityRockMaterial({ color: 0x67707a, metalness: 0, roughness: 0.9 });
    const ochre = createFacilityRockMaterial({ color: 0xb08a4f, metalness: 0, roughness: 0.78 });
    crafted.push(grey, ochre);
    const assembled = assemble(grey);
    expect(assembled.fragmentShader).toContain('// facility-pattern:rock-grain');
    expect(assembled.fragmentShader).toContain('facRockMottle'); // 中低频矿物色斑
    expect(assembled.fragmentShader).toContain('facRockStreak'); // 竖向侵蚀槽（u 高频/v 低频各向异性）
    expect(assembled.fragmentShader).toContain('facRockGrain'); // 粗颗粒哑光起伏
    expect(assembled.fragmentShader).toContain('facHash21'); // 公共噪声库注入
    expect(assembled.fragmentShader).toContain('float facVnoise'); // 库完整性（非仅标记）
    expect(assembled.fragmentShader).toContain('vUv'); // 程序化纹理域 = 石体 uv（u 环绕/v 全高归一）
    // 底色差异只走材质 uniform——同配方注入后的 shader 源逐字一致（program 收敛的源级证据）
    expect(assemble(ochre).fragmentShader).toBe(assembled.fragmentShader);
    expect(assemble(ochre).vertexShader).toBe(assembled.vertexShader);
    expect(assembled.vertexShader).not.toContain('vFacNormal'); // 非旋压类配方，顶点保持原样

    const moss = createFacilityRockMossMaterial({ color: 0x7b8760, metalness: 0, roughness: 0.95 });
    crafted.push(moss);
    const mossAssembled = assemble(moss);
    expect(mossAssembled.fragmentShader).toContain('// facility-pattern:rock-moss');
    expect(mossAssembled.fragmentShader).toContain('facMossBand'); // v 域破碎边缘苔被带（下部苔被混合）
    expect(mossAssembled.fragmentShader).toContain('vec3(0.685, 0.669, 1.664)'); // 上部还原本色通道比（线性工作色域 #7b8760→#67707a 烘进常量）
    expect(mossAssembled.fragmentShader).toContain('facRockMottle'); // 石面粗面公共段内嵌（苔面石同享石面质感——单源无复制）
    expect(mossAssembled.fragmentShader).toContain('float facVnoise');
  });

  it('树桩三配方（T027.2）：组装后含年轮/心材/放射纤维与纵裂/剥落/苔被带变量；苔绿通道比常量烘入；跨底色注入源逐字一致；顶点无 vFacNormal', () => {
    const bark = createFacilityStumpBarkMaterial({ color: 0x6e6357, metalness: 0, roughness: 0.92 });
    const barkAlt = createFacilityStumpBarkMaterial({ color: 0x5a5147, metalness: 0, roughness: 0.95 });
    const decayed = createFacilityStumpBarkDecayedMaterial({ color: 0x57524b, metalness: 0, roughness: 0.97 });
    const face = createFacilityStumpFaceMaterial({ color: 0xc8b892, metalness: 0, roughness: 0.85 });
    const faceAlt = createFacilityStumpFaceMaterial({ color: 0xbfae85, metalness: 0, roughness: 0.8 });
    crafted.push(bark, barkAlt, decayed, face, faceAlt);

    const barkAssembled = assemble(bark);
    expect(barkAssembled.fragmentShader).toContain('// facility-pattern:stump-bark');
    expect(barkAssembled.fragmentShader).toContain('facBarkGroove'); // camphor 纵裂竖沟（u 高频/v 低频各向异性）
    expect(barkAssembled.fragmentShader).toContain('facBarkMottle'); // 低频皮色明度斑
    expect(barkAssembled.fragmentShader).toContain('facBarkSoil'); // 基部土接壤暗带（埋土端）
    expect(barkAssembled.fragmentShader).toContain('facHash21'); // 公共噪声库注入
    expect(barkAssembled.fragmentShader).toContain('float facVnoise'); // 库完整性（非仅标记）
    // 底色差异只走材质 uniform——同配方注入后的 shader 源逐字一致（program 收敛的源级证据）
    expect(assemble(barkAlt).fragmentShader).toBe(barkAssembled.fragmentShader);

    const decayedAssembled = assemble(decayed);
    expect(decayedAssembled.fragmentShader).toContain('// facility-pattern:stump-bark-decayed');
    expect(decayedAssembled.fragmentShader).toContain('facPeel'); // 剥落谱（斑内去沟露灰白风化木）
    expect(decayedAssembled.fragmentShader).toContain('facMossBand'); // v 域破碎边缘苔被带（下部苔覆混合）
    expect(decayedAssembled.fragmentShader).toContain('vec3(2.078, 2.873, 1.664)'); // 苔绿还原通道比（线性工作色域 #57524b→#7b8760 烘进常量）
    expect(decayedAssembled.fragmentShader).toContain('facBarkGroove'); // 皮面公共段内嵌（腐朽卡同享纵裂——单源无复制）

    const faceAssembled = assemble(face);
    expect(faceAssembled.fragmentShader).toContain('// facility-pattern:stump-face');
    expect(faceAssembled.fragmentShader).toContain('facFaceRing'); // 同心年轮环带（v=ρ fract × fbm 扭曲）
    expect(faceAssembled.fragmentShader).toContain('facFaceHeart'); // 心材中心暗带（髓区并入）
    expect(faceAssembled.fragmentShader).toContain('facFaceFiber'); // 放射纤维（向心衰减）
    expect(assemble(faceAlt).fragmentShader).toBe(faceAssembled.fragmentShader);
    expect(assemble(faceAlt).vertexShader).toBe(faceAssembled.vertexShader);
    for (const assembled of [barkAssembled, decayedAssembled, faceAssembled]) {
      expect(assembled.vertexShader).not.toContain('vFacNormal'); // 非旋压类配方，顶点保持原样
      expect(assembled.fragmentShader).toContain('vUv'); // 程序化纹理域 = 部件 uv（断面极坐标 v=ρ / 侧壁 v 全高归一）
    }
  });

  it('卵石水磨面/野石苔面配方（T027.3）：组装后含矿物斑/细颗粒/基部暗带与上部苔被带变量；零侵蚀槽（不含 rock 公共段——独立主体）；通道比常量烘入；跨底色注入源逐字一致；顶点无 vFacNormal', () => {
    const grey = createFacilityPebbleSmoothMaterial({ color: 0x727d85, metalness: 0, roughness: 0.9 });
    const ochre = createFacilityPebbleSmoothMaterial({ color: 0xb08a4f, metalness: 0, roughness: 0.84 });
    crafted.push(grey, ochre);
    const assembled = assemble(grey);
    expect(assembled.fragmentShader).toContain('// facility-pattern:pebble-smooth');
    expect(assembled.fragmentShader).toContain('facPebMottle'); // 中低频矿物色斑（各向同性——同床随机混色读向）
    expect(assembled.fragmentShader).toContain('facPebGrain'); // 细颗粒缎面微起伏
    expect(assembled.fragmentShader).toContain('facPebSoil'); // 基部土接壤微暗带（埋深语义材质侧呼应）
    expect(assembled.fragmentShader).not.toContain('facRockStreak'); // 零方向侵蚀槽（独立主体——不含 rock 公共段）
    expect(assembled.fragmentShader).not.toContain('facRockMottle');
    expect(assembled.fragmentShader).toContain('facHash21'); // 公共噪声库注入
    expect(assembled.fragmentShader).toContain('float facVnoise'); // 库完整性（非仅标记）
    expect(assembled.fragmentShader).toContain('vUv'); // 程序化纹理域 = 石体 uv（u 环绕/v 全高归一）
    // 底色差异只走材质 uniform——同配方注入后的 shader 源逐字一致（program 收敛的源级证据）
    expect(assemble(ochre).fragmentShader).toBe(assembled.fragmentShader);
    expect(assemble(ochre).vertexShader).toBe(assembled.vertexShader);
    expect(assembled.vertexShader).not.toContain('vFacNormal'); // 非旋压类配方，顶点保持原样

    const moss = createFacilityPebbleMossMaterial({ color: 0x7b8760, metalness: 0, roughness: 0.95 });
    crafted.push(moss);
    const mossAssembled = assemble(moss);
    expect(mossAssembled.fragmentShader).toContain('// facility-pattern:pebble-moss');
    expect(mossAssembled.fragmentShader).toContain('facMossBand'); // v 域破碎边缘苔被带（上部+侧面覆位混合）
    expect(mossAssembled.fragmentShader).toContain('smoothstep(0.42, 0.60'); // 上部带位（与 rock-moss 观赏语境下部带 [0.34,0.58] 镜像）
    expect(mossAssembled.fragmentShader).toContain('vec3(0.850, 0.846, 2.005)'); // 下部还原本色通道比（线性工作色域 #7b8760→#727d85 烘进常量）
    expect(mossAssembled.fragmentShader).toContain('facPebMottle'); // 水磨面公共段内嵌（苔面同享水磨质感——单源无复制）
    expect(mossAssembled.fragmentShader).not.toContain('facRockStreak');
    expect(mossAssembled.fragmentShader).toContain('float facVnoise');
  });

  it('倒木腐朽皮配方（T027.4）：苔覆带 = u 域周向重力梯度（非 stump 的 v 位置带）+ 剥落谱承接 + 苔绿通道比常量烘入 + 皮面公共段内嵌；顶点无 vFacNormal', () => {
    const dw = createFacilityDeadwoodBarkDecayedMaterial({ color: 0x57524b, metalness: 0, roughness: 0.97 });
    crafted.push(dw);
    const assembled = assemble(dw);
    expect(assembled.fragmentShader).toContain('// facility-pattern:deadwood-bark-decayed');
    expect(assembled.fragmentShader).toContain('facDwPeel'); // 剥落谱（stump-bark-decayed 同语言承接——斑内去沟露灰白风化木）
    expect(assembled.fragmentShader).toContain('facDwMossCov'); // 周向覆率剖面（顶 70–90% → 侧 20–50% → 底 0–5%）
    expect(assembled.fragmentShader).toContain('abs(vUv.x - 0.5)'); // u 域梯度方向（u=0.5 重力上面 → 缝 u=0/1 底母线——苔覆梯度带方向证据）
    expect(assembled.fragmentShader).not.toContain('smoothstep(0.30, 0.62, vUv.y'); // 不含 stump-bark-decayed 的 v 高度位置带（覆位语境反转——直复用否决的源级证据）
    expect(assembled.fragmentShader).toContain('vec3(2.078, 2.873, 1.664)'); // 苔绿还原通道比（线性工作色域 #57524b→#7b8760——与 stump 同源同值）
    expect(assembled.fragmentShader).toContain('facBarkGroove'); // 皮面公共段内嵌（camphor 纵裂单源无复制）
    expect(assembled.fragmentShader).toContain('facHash21'); // 公共噪声库注入
    expect(assembled.fragmentShader).toContain('float facVnoise'); // 库完整性（非仅标记）
    expect(assembled.fragmentShader).toContain('vUv'); // 程序化纹理域 = 干身 uv（u=ψ 周向 / v=沿轴）
    expect(assembled.vertexShader).not.toContain('vFacNormal'); // 非旋压类配方，顶点保持原样
  });

  it('汀步石面/苔面石配方（T027.5）：组装后含 v 二分区分支（顶/侧处理分离）+ 平面参照极转笛卡尔（放射纹失真修复源级证据）+ 湿度暗带与踩踏排除带变量；通道比常量烘入；跨底色注入源逐字一致；顶点无 vFacNormal', () => {
    const grey = createFacilitySteppingStoneMaterial({ color: 0x67707a, metalness: 0, roughness: 0.9 });
    const ochre = createFacilitySteppingStoneMaterial({ color: 0xb08a4f, metalness: 0, roughness: 0.85 });
    crafted.push(grey, ochre);
    const assembled = assemble(grey);
    expect(assembled.fragmentShader).toContain('// facility-pattern:stepping-grain');
    expect(assembled.fragmentShader).toContain('if (vUv.y >= 0.5)'); // v 域二分区分支（顶面踏面/侧面处理分离——Spec §5 同板两面异处理）
    expect(assembled.fragmentShader).toContain('facStepPlane'); // 平面参照极转笛卡尔采样（消灭放射纹 + fan 极点星爆——rock-grain 直复用否决的修复证据）
    expect(assembled.fragmentShader).toContain('facStepWetBand'); // 下部湿度暗带（水线/浸水/座埋三语义合一）
    expect(assembled.fragmentShader).toContain('facStepParting'); // 侧面弱竖纹（机切/劈裂平整面）
    expect(assembled.fragmentShader).not.toContain('facRockStreak'); // 零竖向侵蚀槽（不含 rock 公共段——分基面独立主体）
    expect(assembled.fragmentShader).not.toContain('facRockMottle');
    expect(assembled.fragmentShader).toContain('facHash21'); // 公共噪声库注入
    expect(assembled.fragmentShader).toContain('float facVnoise'); // 库完整性（非仅标记）
    expect(assembled.fragmentShader).toContain('vUv'); // 程序化纹理域 = 冻结 uv 帧（顶面极坐标 v=0.5+0.5ρ / 侧底线性 y 场）
    // 底色差异只走材质 uniform——同配方注入后的 shader 源逐字一致（program 收敛的源级证据）
    expect(assemble(ochre).fragmentShader).toBe(assembled.fragmentShader);
    expect(assemble(ochre).vertexShader).toBe(assembled.vertexShader);
    expect(assembled.vertexShader).not.toContain('vFacNormal'); // 非旋压类配方，顶点保持原样

    const moss = createFacilitySteppingMossMaterial({ color: 0x7b8760, metalness: 0, roughness: 0.95 });
    crafted.push(moss);
    const mossAssembled = assemble(moss);
    expect(mossAssembled.fragmentShader).toContain('// facility-pattern:stepping-moss');
    expect(mossAssembled.fragmentShader).toContain('facStepCovTread'); // 踩踏排除带覆率剖面（踏面中央排除 → 边缘富集——覆位语境链第四数据点）
    expect(mossAssembled.fragmentShader).toContain('facStepCovSide'); // 侧面湿度梯度苔藻带（水线藻苔 → 出露上缘弱覆）
    expect(mossAssembled.fragmentShader).toContain('smoothstep(0.62, 0.90'); // 排除带位（踏面中央 v≥0.5 低覆 → 边缘 v→1 富集）
    expect(mossAssembled.fragmentShader).toContain('vec3(0.685, 0.669, 1.664)'); // 排除带还原本色通道比（线性工作色域 #7b8760→#67707a——与 rock-moss 同源同值，汀步 default 卡同色值）
    expect(mossAssembled.fragmentShader).toContain('facStepPlane'); // 踏面基面公共段内嵌（苔面同享基面质感——单源无复制）
    expect(mossAssembled.fragmentShader).toContain('float facVnoise');
  });

  it('假山黄石面/苔面配方（T027.6）：组装后含缝带勾缝深色/山脚埋土过渡与缝场苔覆覆率剖面三因子（顶部排除 > 缝富集 > 下部湿带——合成次序冻结声明）；暖色通道比常量烘入；零侵蚀槽（不含 rock 公共段——独立主体）；跨底色注入源逐字一致；顶点无 vFacNormal（阴面因子裁定不表达）', () => {
    const ochre = createFacilityRockeryStoneMaterial({ color: 0xb08a4f, metalness: 0, roughness: 0.88 });
    const weathered = createFacilityRockeryStoneMaterial({ color: 0x8a7a66, metalness: 0, roughness: 0.92 });
    crafted.push(ochre, weathered);
    const assembled = assemble(ochre);
    expect(assembled.fragmentShader).toContain('// facility-pattern:rockery-grain');
    expect(assembled.fragmentShader).toContain('facRkMottle'); // 各向同性矿物色斑（缝场帧安全低频）
    expect(assembled.fragmentShader).toContain('facRkSeam'); // 缝带勾缝深色（u 高带——缝壁/叠压面：缝色深暗 + 掺色仿缝）
    expect(assembled.fragmentShader).toContain('facRkSoil'); // 山脚埋土过渡（v 低带——地平线 v ∈ [0.049,0.081])
    expect(assembled.fragmentShader).not.toContain('facRockStreak'); // 零竖向侵蚀槽（不含 rock 公共段——缝场帧等缝距轮廓环失真 ⇒ 分基面独立主体）
    expect(assembled.fragmentShader).not.toContain('facRockMottle');
    expect(assembled.fragmentShader).toContain('facHash21'); // 公共噪声库注入
    expect(assembled.fragmentShader).toContain('float facVnoise'); // 库完整性（非仅标记）
    expect(assembled.fragmentShader).toContain('vUv'); // 程序化纹理域 = 冻结 uv 帧（u 缝场 σ / v 全局高度归一）
    // 底色差异只走材质 uniform——同配方注入后的 shader 源逐字一致（program 收敛的源级证据）
    expect(assemble(weathered).fragmentShader).toBe(assembled.fragmentShader);
    expect(assemble(weathered).vertexShader).toBe(assembled.vertexShader);
    expect(assembled.vertexShader).not.toContain('vFacNormal'); // 阴面因子裁定不表达——顶点保持原样

    const moss = createFacilityRockeryMossMaterial({ color: 0x7b8760, metalness: 0, roughness: 0.95 });
    crafted.push(moss);
    const mossAssembled = assemble(moss);
    expect(mossAssembled.fragmentShader).toContain('// facility-pattern:rockery-moss');
    expect(mossAssembled.fragmentShader).toContain('facRkCovSeam'); // 缝场富集覆率剖面（缝壁/叠压面 ~0.88 主导——覆位语境链第五数据点）
    expect(mossAssembled.fragmentShader).toContain('facRkCovMoist'); // 下部/近水湿带（「下密上疏」）
    expect(mossAssembled.fragmentShader).toContain('facRkCovTop'); // 收顶受光排除（「向阳突山无」——乘法压制 = 合成次序最高优先）
    expect(mossAssembled.fragmentShader).toContain('smoothstep(0.90, 0.985, vUv.x'); // 缝带顶档 ramp 位（u 顶端带骑 rim 线——缝场主导因子的方向与带位证据；带位 = σ 实测分布校准：contactσ d=0 饱和 0.90 之下不涂）
    expect(mossAssembled.fragmentShader).toContain('smoothstep(0.55, 0.88, vUv.x'); // 缝壁中档带（姐妹缝壁/悬挑凹面——两档缝带防「绿边环绕亮缝」反转）
    expect(mossAssembled.fragmentShader).toContain('vec3(2.192, 1.049, 0.668)'); // 露石位还原本色通道比（线性工作色域 #7b8760→#b08a4f——假山 default 暖石色，与 rock-moss 冷灰青比互异）
    expect(mossAssembled.fragmentShader).toContain('facRkMottle'); // 叠山块面公共段内嵌（苔面同享基面质感——单源无复制）
    expect(mossAssembled.fragmentShader).not.toContain('facRockStreak');
    expect(mossAssembled.fragmentShader).toContain('float facVnoise');
  });

  it('防腐木刨面配方（T028.1）：组装后含物体法线面族分闸（盒式六面帧轴向混向的帧域修复证据）+ 生长带/沿轴纤维/逐面底色变量；跨底色注入源逐字一致；顶点含 vFacNormal（非旋压域首例消费）；不含 wood-slats 配方变量', () => {
    const red = createFacilityPlanedTimberMaterial({ color: 0x8a5a3a, metalness: 0, roughness: 0.55 });
    const carbonized = createFacilityPlanedTimberMaterial({ color: 0x5e3a28, metalness: 0, roughness: 0.55 });
    crafted.push(red, carbonized);
    const assembled = assemble(red);
    expect(assembled.fragmentShader).toContain('// facility-pattern:timber-planed');
    expect(assembled.fragmentShader).toContain('abs(vFacNormal.y)'); // 面族分闸方向证据（±Y 面 u 纹 / 侧面 v 纹——柱竖纹/坐面长轴纹成立位）
    expect(assembled.fragmentShader).toContain('facTimberArc'); // fbm 扭曲生长带（平坦锯纹弧带读向）
    expect(assembled.fragmentShader).toContain('facTimberFiber'); // 沿构件轴向纤维细条
    expect(assembled.fragmentShader).toContain('facTimberTone'); // 逐面底色微变（平锯/四锯面差近似）
    expect(assembled.fragmentShader).not.toContain('facWood'); // wood-slats 直复用否决的源级证据（独立主体，零共享段）
    expect(assembled.fragmentShader).toContain('facHash21'); // 公共噪声库注入
    expect(assembled.fragmentShader).toContain('float facVnoise'); // 库完整性（非仅标记）
    expect(assembled.fragmentShader).toContain('vUv'); // 程序化纹理域 = Box 每面 0–1（Step 1 冻结帧）
    // 底色差异只走材质 uniform——同配方注入后的 shader 源逐字一致（program 收敛的源级证据）
    expect(assemble(carbonized).fragmentShader).toBe(assembled.fragmentShader);
    expect(assemble(carbonized).vertexShader).toBe(assembled.vertexShader);
    // 物体法线面族分闸 = objectNormal 通路消费（金属旋压盖件 lathe 先例后第二个消费者）
    expect(assembled.vertexShader).toContain('varying vec3 vFacNormal;');
    expect(assembled.vertexShader).toContain('vFacNormal = objectNormal;');
    expect(assembled.fragmentShader).toContain('vFacNormal');
  });

  it('防腐木刨面配方（T028.1）：完整片元源 include 全展开、配平差值不变、原生 chunk 原句保留、零 vColor 介入', () => {
    // 与五资产 it.each 同口径：配平断言为注入前后差值不变（隔离本注入的结构完整性）
    const braceDelta = (source: string): number => countOccurrences(source, '{') - countOccurrences(source, '}');
    const pristineFragment = braceDelta(expandIncludes(THREE.ShaderLib.physical.fragmentShader));
    const pristineVertex = braceDelta(THREE.ShaderLib.physical.vertexShader);
    const timber = createFacilityPlanedTimberMaterial({ color: 0x8a5a3a, metalness: 0, roughness: 0.55 });
    crafted.push(timber);
    const assembled = assemble(timber);
    const expanded = expandIncludes(assembled.fragmentShader);
    expect(expanded).not.toContain('#include <'); // 展开完备（无未知/残留 chunk）
    expect(braceDelta(expanded)).toBe(pristineFragment); // 片元结构配平差值不变
    expect(braceDelta(assembled.vertexShader)).toBe(pristineVertex); // 顶点同口径（vFacNormal 注入配平）
    expect(expanded).toContain('facColorMul'); // 配方代码在最终源内
    // 原生 chunk 原句保留（各恰一次——替换式注入未删改原句）+ delta 回收语句
    expect(countOccurrences(assembled.fragmentShader, '#include <map_fragment>')).toBe(1);
    expect(countOccurrences(assembled.fragmentShader, '#include <color_fragment>')).toBe(1);
    expect(countOccurrences(assembled.fragmentShader, '#include <roughnessmap_fragment>')).toBe(1);
    expect(countOccurrences(assembled.fragmentShader, '#include <metalnessmap_fragment>')).toBe(1);
    expect(assembled.fragmentShader).toContain('roughnessFactor = clamp(roughnessFactor + facRoughDelta');
    expect(assembled.fragmentShader).toContain('metalnessFactor = clamp(metalnessFactor + facMetalDelta');
    expect(assembled.fragmentShader).not.toContain('vColor'); // instanceColor 乘算链不被触碰
  });

  it('亭瓦瓦垄配方（T028.4）：组装后含构造周期条纹（u×26 频率证据）+ 轻铺设不齐 + 搭接缝行 + 垂脊暗带变量；零侵蚀槽（不含 rock 公共段）+ 不含 grain-fine 变量（独立主体）；跨底色源逐字一致；顶点无 vFacNormal', () => {
    const tile = createFacilityTileCourseMaterial({ color: 0x667079, metalness: 0, roughness: 0.85 });
    const resin = createFacilityTileCourseMaterial({ color: 0x2f3236, metalness: 0, roughness: 0.88 });
    crafted.push(tile, resin);
    const assembled = assemble(tile);
    expect(assembled.fragmentShader).toContain('// facility-pattern:tile-course');
    expect(assembled.fragmentShader).toContain('facTileCourse'); // 垄/沟构造周期条纹（fract 三角波平方——垄亮沟暗圆润陶弧）
    expect(assembled.fragmentShader).toContain('facTileWarp'); // 轻微铺设不齐（可数性保持——vs rock-grain 风化破碎）
    expect(assembled.fragmentShader).toContain('facTileLapSeam'); // 横向搭接缝行（小青瓦上下搭接露长档近距细节）
    expect(assembled.fragmentShader).toContain('facTileHip'); // 垂脊暗带（u 两端窄带——4 垂脊深色线汇于宝顶 #23 材质侧呼应）
    expect(assembled.fragmentShader).toContain('vUv.x * 26.0'); // 瓦垄频率证据（26 周期/坡 × 檐口 4.78m ≈ 0.18m 垄距工程定档）
    expect(assembled.fragmentShader).not.toContain('facRockStreak'); // 零噪声侵蚀槽（rock-grain 直复用否决的源级证据——独立主体不含 rock 公共段）
    expect(assembled.fragmentShader).not.toContain('facPeel'); // 不含 grain-fine 橘皮变量（Step 1 基线否决的源级证据）
    expect(assembled.fragmentShader).toContain('facHash21'); // 公共噪声库注入
    expect(assembled.fragmentShader).toContain('float facVnoise'); // 库完整性（非仅标记）
    expect(assembled.fragmentShader).toContain('vUv'); // 程序化纹理域 = Step 1 冻结 uv 帧（u 沿檐 / v 檐口→顶点）
    // 底色差异只走材质 uniform——同配方注入后的 shader 源逐字一致（program 收敛的源级证据）
    expect(assemble(resin).fragmentShader).toBe(assembled.fragmentShader);
    expect(assemble(resin).vertexShader).toBe(assembled.vertexShader);
    expect(assembled.vertexShader).not.toContain('vFacNormal'); // 非面族分闸类配方，顶点保持原样
  });

  it('亭瓦瓦垄配方（T028.4）：完整片元源 include 全展开、配平差值不变、原生 chunk 原句保留、零 vColor 介入', () => {
    // 与五资产 it.each 同口径：配平断言为注入前后差值不变（隔离本注入的结构完整性）
    const braceDelta = (source: string): number => countOccurrences(source, '{') - countOccurrences(source, '}');
    const pristineFragment = braceDelta(expandIncludes(THREE.ShaderLib.physical.fragmentShader));
    const pristineVertex = braceDelta(THREE.ShaderLib.physical.vertexShader);
    const tile = createFacilityTileCourseMaterial({ color: 0x667079, metalness: 0, roughness: 0.85 });
    crafted.push(tile);
    const assembled = assemble(tile);
    const expanded = expandIncludes(assembled.fragmentShader);
    expect(expanded).not.toContain('#include <'); // 展开完备（无未知/残留 chunk）
    expect(braceDelta(expanded)).toBe(pristineFragment); // 片元结构配平差值不变
    expect(braceDelta(assembled.vertexShader)).toBe(pristineVertex); // 顶点同口径
    expect(expanded).toContain('facColorMul'); // 配方代码在最终源内
    // 原生 chunk 原句保留（各恰一次——替换式注入未删改原句）+ delta 回收语句
    expect(countOccurrences(assembled.fragmentShader, '#include <map_fragment>')).toBe(1);
    expect(countOccurrences(assembled.fragmentShader, '#include <color_fragment>')).toBe(1);
    expect(countOccurrences(assembled.fragmentShader, '#include <roughnessmap_fragment>')).toBe(1);
    expect(countOccurrences(assembled.fragmentShader, '#include <metalnessmap_fragment>')).toBe(1);
    expect(assembled.fragmentShader).toContain('roughnessFactor = clamp(roughnessFactor + facRoughDelta');
    expect(assembled.fragmentShader).toContain('metalnessFactor = clamp(metalnessFactor + facMetalDelta');
    expect(assembled.fragmentShader).not.toContain('vColor'); // instanceColor 乘算链不被触碰
  });

  it('石桥条石砌筑配方（T028.6）：组装后含 bed joint 构造周期（v/0.32 频率证据）+ per-course 错缝相位 + 矿物斑/拱脚湿带变量；零侵蚀槽（不含 rock 公共段——独立主体）；跨底色源逐字一致；顶点无 vFacNormal', () => {
    const grey = createFacilityStoneCourseMaterial({ color: 0x8d908b, metalness: 0, roughness: 0.85 });
    const marble = createFacilityStoneCourseMaterial({ color: 0xdcd6c8, metalness: 0, roughness: 0.85 });
    crafted.push(grey, marble);
    const assembled = assemble(grey);
    expect(assembled.fragmentShader).toContain('// facility-pattern:stone-course');
    expect(assembled.fragmentShader).toContain('facStoneBed'); // bed joint 水平层理行（构造周期律——Spec §5 侧墙条石第一读向）
    expect(assembled.fragmentShader).toContain('vUv.y / 0.32'); // 层高频率证据（0.32m 层高工程定档 × 世界米尺度帧——桥高 2.75 ≈ 8.6 层）
    expect(assembled.fragmentShader).toContain('facStonePhase'); // per-course 错缝相位（running bond——层内竖缝错位）
    expect(assembled.fragmentShader).toContain('facStoneHead'); // 错缝竖缝（head joint 次缝 −9% 弱于 bed joint −14%）
    expect(assembled.fragmentShader).toContain('facStoneWarp'); // 行位扰动（手工砌筑行线微错位——可数性保持 vs rock-grain 风化破碎）
    expect(assembled.fragmentShader).toContain('facStoneTone'); // 块间色差/矿物斑（世界域 ~1.2m 斑 + Box 域每拱圈块色调——双域同参数）
    expect(assembled.fragmentShader).toContain('facStoneWet'); // 拱脚湿暗带（拱脚贴水 P1/水线渍痕——世界域 v=y 成立）
    expect(assembled.fragmentShader).not.toContain('facRockStreak'); // 零竖向侵蚀槽（rock-grain 直复用否决的源级证据——独立主体不含 rock 公共段）
    expect(assembled.fragmentShader).not.toContain('facRockMottle');
    expect(assembled.fragmentShader).not.toContain('facRockSoil'); // 零基部埋土暗带（归一域语义画在拱脚贴水位 = 帧域失真否决位）
    expect(assembled.fragmentShader).toContain('facHash21'); // 公共噪声库注入
    expect(assembled.fragmentShader).toContain('float facVnoise'); // 库完整性（非仅标记）
    expect(assembled.fragmentShader).toContain('vUv'); // 程序化纹理域 = Step 1 冻结 uv 帧（Extrude 世界米域 + Box 0–1 副域混合尺度帧）
    // 底色差异只走材质 uniform——同配方注入后的 shader 源逐字一致（program 收敛的源级证据）
    expect(assemble(marble).fragmentShader).toBe(assembled.fragmentShader);
    expect(assemble(marble).vertexShader).toBe(assembled.vertexShader);
    expect(assembled.vertexShader).not.toContain('vFacNormal'); // 非面族分闸类配方，顶点保持原样
  });

  it('石桥条石砌筑配方（T028.6）：完整片元源 include 全展开、配平差值不变、原生 chunk 原句保留、零 vColor 介入', () => {
    // 与五资产 it.each 同口径：配平断言为注入前后差值不变（隔离本注入的结构完整性）
    const braceDelta = (source: string): number => countOccurrences(source, '{') - countOccurrences(source, '}');
    const pristineFragment = braceDelta(expandIncludes(THREE.ShaderLib.physical.fragmentShader));
    const pristineVertex = braceDelta(THREE.ShaderLib.physical.vertexShader);
    const stone = createFacilityStoneCourseMaterial({ color: 0x8d908b, metalness: 0, roughness: 0.85 });
    crafted.push(stone);
    const assembled = assemble(stone);
    const expanded = expandIncludes(assembled.fragmentShader);
    expect(expanded).not.toContain('#include <'); // 展开完备（无未知/残留 chunk）
    expect(braceDelta(expanded)).toBe(pristineFragment); // 片元结构配平差值不变
    expect(braceDelta(assembled.vertexShader)).toBe(pristineVertex); // 顶点同口径
    expect(expanded).toContain('facColorMul'); // 配方代码在最终源内
    // 原生 chunk 原句保留（各恰一次——替换式注入未删改原句）+ delta 回收语句
    expect(countOccurrences(assembled.fragmentShader, '#include <map_fragment>')).toBe(1);
    expect(countOccurrences(assembled.fragmentShader, '#include <color_fragment>')).toBe(1);
    expect(countOccurrences(assembled.fragmentShader, '#include <roughnessmap_fragment>')).toBe(1);
    expect(countOccurrences(assembled.fragmentShader, '#include <metalnessmap_fragment>')).toBe(1);
    expect(assembled.fragmentShader).toContain('roughnessFactor = clamp(roughnessFactor + facRoughDelta');
    expect(assembled.fragmentShader).toContain('metalnessFactor = clamp(metalnessFactor + facMetalDelta');
    expect(assembled.fragmentShader).not.toContain('vColor'); // instanceColor 乘算链不被触碰
  });

  it('树桩三配方（T027.2）：完整片元源 include 全展开、配平差值不变、原生 chunk 原句保留、零 vColor 介入', () => {
    // 与五资产 it.each 同口径：配平断言为注入前后差值不变（隔离本注入的结构完整性）
    const braceDelta = (source: string): number => countOccurrences(source, '{') - countOccurrences(source, '}');
    const pristineFragment = braceDelta(expandIncludes(THREE.ShaderLib.physical.fragmentShader));
    const pristineVertex = braceDelta(THREE.ShaderLib.physical.vertexShader);
    const bark = createFacilityStumpBarkMaterial({ color: 0x6e6357, metalness: 0, roughness: 0.92 });
    const decayed = createFacilityStumpBarkDecayedMaterial({ color: 0x57524b, metalness: 0, roughness: 0.97 });
    const face = createFacilityStumpFaceMaterial({ color: 0xc8b892, metalness: 0, roughness: 0.85 });
    crafted.push(bark, decayed, face);
    for (const material of [bark, decayed, face]) {
      const assembled = assemble(material);
      const expanded = expandIncludes(assembled.fragmentShader);
      expect(expanded).not.toContain('#include <'); // 展开完备（无未知/残留 chunk）
      expect(braceDelta(expanded)).toBe(pristineFragment); // 片元结构配平差值不变
      expect(braceDelta(assembled.vertexShader)).toBe(pristineVertex); // 顶点同口径
      expect(expanded).toContain('facColorMul'); // 配方代码在最终源内
      // 原生 chunk 原句保留（各恰一次——替换式注入未删改原句）+ delta 回收语句
      expect(countOccurrences(assembled.fragmentShader, '#include <map_fragment>')).toBe(1);
      expect(countOccurrences(assembled.fragmentShader, '#include <color_fragment>')).toBe(1);
      expect(countOccurrences(assembled.fragmentShader, '#include <roughnessmap_fragment>')).toBe(1);
      expect(countOccurrences(assembled.fragmentShader, '#include <metalnessmap_fragment>')).toBe(1);
      expect(assembled.fragmentShader).toContain('roughnessFactor = clamp(roughnessFactor + facRoughDelta');
      expect(assembled.fragmentShader).toContain('metalnessFactor = clamp(metalnessFactor + facMetalDelta');
      expect(assembled.fragmentShader).not.toContain('vColor'); // instanceColor 乘算链不被触碰
    }
  });

  it('石面粗面/苔面石配方（T027.1）：完整片元源 include 全展开、配平差值不变、原生 chunk 原句保留、零 vColor 介入', () => {
    // 与五资产 it.each 同口径：配平断言为注入前后差值不变（隔离本注入的结构完整性）
    const braceDelta = (source: string): number => countOccurrences(source, '{') - countOccurrences(source, '}');
    const pristineFragment = braceDelta(expandIncludes(THREE.ShaderLib.physical.fragmentShader));
    const pristineVertex = braceDelta(THREE.ShaderLib.physical.vertexShader);
    const rock = createFacilityRockMaterial({ color: 0x67707a, metalness: 0, roughness: 0.9 });
    const moss = createFacilityRockMossMaterial({ color: 0x7b8760, metalness: 0, roughness: 0.95 });
    crafted.push(rock, moss);
    for (const material of [rock, moss]) {
      const assembled = assemble(material);
      const expanded = expandIncludes(assembled.fragmentShader);
      expect(expanded).not.toContain('#include <'); // 展开完备（无未知/残留 chunk）
      expect(braceDelta(expanded)).toBe(pristineFragment); // 片元结构配平差值不变
      expect(braceDelta(assembled.vertexShader)).toBe(pristineVertex); // 顶点同口径
      expect(expanded).toContain('facColorMul'); // 配方代码在最终源内
      // 原生 chunk 原句保留（各恰一次——替换式注入未删改原句）+ delta 回收语句
      expect(countOccurrences(assembled.fragmentShader, '#include <map_fragment>')).toBe(1);
      expect(countOccurrences(assembled.fragmentShader, '#include <color_fragment>')).toBe(1);
      expect(countOccurrences(assembled.fragmentShader, '#include <roughnessmap_fragment>')).toBe(1);
      expect(countOccurrences(assembled.fragmentShader, '#include <metalnessmap_fragment>')).toBe(1);
      expect(assembled.fragmentShader).toContain('roughnessFactor = clamp(roughnessFactor + facRoughDelta');
      expect(assembled.fragmentShader).toContain('metalnessFactor = clamp(metalnessFactor + facMetalDelta');
      expect(assembled.fragmentShader).not.toContain('vColor'); // instanceColor 乘算链不被触碰
    }
  });

  it('卵石水磨面/野石苔面配方（T027.3）：完整片元源 include 全展开、配平差值不变、原生 chunk 原句保留、零 vColor 介入', () => {
    // 与五资产 it.each 同口径：配平断言为注入前后差值不变（隔离本注入的结构完整性）
    const braceDelta = (source: string): number => countOccurrences(source, '{') - countOccurrences(source, '}');
    const pristineFragment = braceDelta(expandIncludes(THREE.ShaderLib.physical.fragmentShader));
    const pristineVertex = braceDelta(THREE.ShaderLib.physical.vertexShader);
    const smooth = createFacilityPebbleSmoothMaterial({ color: 0x727d85, metalness: 0, roughness: 0.9 });
    const moss = createFacilityPebbleMossMaterial({ color: 0x7b8760, metalness: 0, roughness: 0.95 });
    crafted.push(smooth, moss);
    for (const material of [smooth, moss]) {
      const assembled = assemble(material);
      const expanded = expandIncludes(assembled.fragmentShader);
      expect(expanded).not.toContain('#include <'); // 展开完备（无未知/残留 chunk）
      expect(braceDelta(expanded)).toBe(pristineFragment); // 片元结构配平差值不变
      expect(braceDelta(assembled.vertexShader)).toBe(pristineVertex); // 顶点同口径
      expect(expanded).toContain('facColorMul'); // 配方代码在最终源内
      // 原生 chunk 原句保留（各恰一次——替换式注入未删改原句）+ delta 回收语句
      expect(countOccurrences(assembled.fragmentShader, '#include <map_fragment>')).toBe(1);
      expect(countOccurrences(assembled.fragmentShader, '#include <color_fragment>')).toBe(1);
      expect(countOccurrences(assembled.fragmentShader, '#include <roughnessmap_fragment>')).toBe(1);
      expect(countOccurrences(assembled.fragmentShader, '#include <metalnessmap_fragment>')).toBe(1);
      expect(assembled.fragmentShader).toContain('roughnessFactor = clamp(roughnessFactor + facRoughDelta');
      expect(assembled.fragmentShader).toContain('metalnessFactor = clamp(metalnessFactor + facMetalDelta');
      expect(assembled.fragmentShader).not.toContain('vColor'); // instanceColor 乘算链不被触碰
    }
  });

  it('倒木腐朽皮配方（T027.4）：完整片元源 include 全展开、配平差值不变、原生 chunk 原句保留、零 vColor 介入', () => {
    // 与五资产 it.each 同口径：配平断言为注入前后差值不变（隔离本注入的结构完整性）
    const braceDelta = (source: string): number => countOccurrences(source, '{') - countOccurrences(source, '}');
    const pristineFragment = braceDelta(expandIncludes(THREE.ShaderLib.physical.fragmentShader));
    const pristineVertex = braceDelta(THREE.ShaderLib.physical.vertexShader);
    const dw = createFacilityDeadwoodBarkDecayedMaterial({ color: 0x57524b, metalness: 0, roughness: 0.97 });
    crafted.push(dw);
    const assembled = assemble(dw);
    const expanded = expandIncludes(assembled.fragmentShader);
    expect(expanded).not.toContain('#include <'); // 展开完备（无未知/残留 chunk）
    expect(braceDelta(expanded)).toBe(pristineFragment); // 片元结构配平差值不变
    expect(braceDelta(assembled.vertexShader)).toBe(pristineVertex); // 顶点同口径
    expect(expanded).toContain('facColorMul'); // 配方代码在最终源内
    // 原生 chunk 原句保留（各恰一次——替换式注入未删改原句）+ delta 回收语句
    expect(countOccurrences(assembled.fragmentShader, '#include <map_fragment>')).toBe(1);
    expect(countOccurrences(assembled.fragmentShader, '#include <color_fragment>')).toBe(1);
    expect(countOccurrences(assembled.fragmentShader, '#include <roughnessmap_fragment>')).toBe(1);
    expect(countOccurrences(assembled.fragmentShader, '#include <metalnessmap_fragment>')).toBe(1);
    expect(assembled.fragmentShader).toContain('roughnessFactor = clamp(roughnessFactor + facRoughDelta');
    expect(assembled.fragmentShader).toContain('metalnessFactor = clamp(metalnessFactor + facMetalDelta');
    expect(assembled.fragmentShader).not.toContain('vColor'); // instanceColor 乘算链不被触碰
  });

  it('汀步石面/苔面石配方（T027.5）：完整片元源 include 全展开、配平差值不变（v 二分区分支两侧花括号配平）、原生 chunk 原句保留、零 vColor 介入', () => {
    // 与五资产 it.each 同口径：配平断言为注入前后差值不变（隔离本注入的结构完整性）
    const braceDelta = (source: string): number => countOccurrences(source, '{') - countOccurrences(source, '}');
    const pristineFragment = braceDelta(expandIncludes(THREE.ShaderLib.physical.fragmentShader));
    const pristineVertex = braceDelta(THREE.ShaderLib.physical.vertexShader);
    const stone = createFacilitySteppingStoneMaterial({ color: 0x67707a, metalness: 0, roughness: 0.9 });
    const moss = createFacilitySteppingMossMaterial({ color: 0x7b8760, metalness: 0, roughness: 0.95 });
    crafted.push(stone, moss);
    for (const material of [stone, moss]) {
      const assembled = assemble(material);
      const expanded = expandIncludes(assembled.fragmentShader);
      expect(expanded).not.toContain('#include <'); // 展开完备（无未知/残留 chunk）
      expect(braceDelta(expanded)).toBe(pristineFragment); // 片元结构配平差值不变
      expect(braceDelta(assembled.vertexShader)).toBe(pristineVertex); // 顶点同口径
      expect(expanded).toContain('facColorMul'); // 配方代码在最终源内
      // 原生 chunk 原句保留（各恰一次——替换式注入未删改原句）+ delta 回收语句
      expect(countOccurrences(assembled.fragmentShader, '#include <map_fragment>')).toBe(1);
      expect(countOccurrences(assembled.fragmentShader, '#include <color_fragment>')).toBe(1);
      expect(countOccurrences(assembled.fragmentShader, '#include <roughnessmap_fragment>')).toBe(1);
      expect(countOccurrences(assembled.fragmentShader, '#include <metalnessmap_fragment>')).toBe(1);
      expect(assembled.fragmentShader).toContain('roughnessFactor = clamp(roughnessFactor + facRoughDelta');
      expect(assembled.fragmentShader).toContain('metalnessFactor = clamp(metalnessFactor + facMetalDelta');
      expect(assembled.fragmentShader).not.toContain('vColor'); // instanceColor 乘算链不被触碰
    }
  });

  it('假山黄石面/苔面石配方（T027.6）：完整片元源 include 全展开、配平差值不变、原生 chunk 原句保留、零 vColor 介入', () => {
    // 与五资产 it.each 同口径：配平断言为注入前后差值不变（隔离本注入的结构完整性）
    const braceDelta = (source: string): number => countOccurrences(source, '{') - countOccurrences(source, '}');
    const pristineFragment = braceDelta(expandIncludes(THREE.ShaderLib.physical.fragmentShader));
    const pristineVertex = braceDelta(THREE.ShaderLib.physical.vertexShader);
    const stone = createFacilityRockeryStoneMaterial({ color: 0xb08a4f, metalness: 0, roughness: 0.88 });
    const moss = createFacilityRockeryMossMaterial({ color: 0x7b8760, metalness: 0, roughness: 0.95 });
    crafted.push(stone, moss);
    for (const material of [stone, moss]) {
      const assembled = assemble(material);
      const expanded = expandIncludes(assembled.fragmentShader);
      expect(expanded).not.toContain('#include <'); // 展开完备（无未知/残留 chunk）
      expect(braceDelta(expanded)).toBe(pristineFragment); // 片元结构配平差值不变
      expect(braceDelta(assembled.vertexShader)).toBe(pristineVertex); // 顶点同口径
      expect(expanded).toContain('facColorMul'); // 配方代码在最终源内
      // 原生 chunk 原句保留（各恰一次——替换式注入未删改原句）+ delta 回收语句
      expect(countOccurrences(assembled.fragmentShader, '#include <map_fragment>')).toBe(1);
      expect(countOccurrences(assembled.fragmentShader, '#include <color_fragment>')).toBe(1);
      expect(countOccurrences(assembled.fragmentShader, '#include <roughnessmap_fragment>')).toBe(1);
      expect(countOccurrences(assembled.fragmentShader, '#include <metalnessmap_fragment>')).toBe(1);
      expect(assembled.fragmentShader).toContain('roughnessFactor = clamp(roughnessFactor + facRoughDelta');
      expect(assembled.fragmentShader).toContain('metalnessFactor = clamp(metalnessFactor + facMetalDelta');
      expect(assembled.fragmentShader).not.toContain('vColor'); // instanceColor 乘算链不被触碰
    }
  });

  it('长椅板条 uv 错域：相邻坐板/坐板与靠背的 uv 域互异（板间差异来源）', () => {
    const { geometry } = buildTracked(buildParkbench);
    // C-2 组段压缩后 groups = 2（wood 0–6 / metal 7–16）——部件边界不再可从组读出，
    // 但顶点数据零重排（仍按部件构造序拼接），各板条 BoxGeometry（1 段）恒 24 顶点，
    // 部件 i 首顶点 = attribute 索引 i×24（与压缩前「各组首索引顶点」同一构造序口径）
    const groups = geometry.groups;
    expect(groups.length).toBe(2);
    const uv = geometry.getAttribute('uv') as THREE.BufferAttribute;
    const uvAtPartStart = (partIndex: number): [number, number] => [uv.getX(partIndex * 24), uv.getY(partIndex * 24)];
    const seatFirst = uvAtPartStart(0);
    const seatSecond = uvAtPartStart(1);
    const backFirst = uvAtPartStart(4); // 靠背首条（部件 4–6 为木质）
    expect(seatFirst).not.toEqual(seatSecond);
    expect(seatFirst).not.toEqual(backFirst);
    expect(seatSecond).not.toEqual(backFirst);
  });

  it('垃圾桶盖旋压件：顶点注入物体法线 varying；非旋压配方顶点保持原样', () => {
    const bin = materialsOf(buildTracked(buildTrashbin));
    const lid = assemble(bin[2]!); // 去重序 [桶身漆, 底座环, 盖金属, 内衬, 翻盖板]——盖金属在位 2
    expect(lid.vertexShader).toContain('varying vec3 vFacNormal;');
    expect(lid.vertexShader).toContain('vFacNormal = objectNormal;');
    expect(lid.fragmentShader).toContain('vFacNormal');

    const benchWood = assemble(materialsOf(buildTracked(buildParkbench))[0]!);
    expect(benchWood.vertexShader).not.toContain('vFacNormal');
  });

  it('未升级槽位组装为 no-op（真实源不变）', () => {
    const lamp = materialsOf(buildTracked(buildStreetlamp));
    const assembled = assemble(lamp[5]!); // 发光板
    expect(assembled.vertexShader).toBe(THREE.ShaderLib.physical.vertexShader);
    expect(assembled.fragmentShader).toBe(THREE.ShaderLib.physical.fragmentShader);
  });

  it.each(cases)('$label：升级材质注入后的完整片元源 include 全展开、结构配平差值为零', ({ build, injected }) => {
    // three 自身 chunk 存在注释/宏内的孤立花括号（如 lights_physical_pars_fragment 计 24/23），
    // 裸配平不成立——改为断言注入前后配平差值不变（只隔离本注入的结构完整性）
    const braceDelta = (source: string): number => countOccurrences(source, '{') - countOccurrences(source, '}');
    const pristineFragment = braceDelta(expandIncludes(THREE.ShaderLib.physical.fragmentShader));
    const pristineVertex = braceDelta(THREE.ShaderLib.physical.vertexShader);
    materialsOf(buildTracked(build)).forEach((material, index) => {
      if (!injected[index]) return;
      const assembled = assemble(material);
      const expanded = expandIncludes(assembled.fragmentShader);
      expect(expanded).not.toContain('#include <'); // 展开完备（无未知/残留 chunk）
      expect(braceDelta(expanded)).toBe(pristineFragment); // 片元结构配平差值不变
      expect(braceDelta(assembled.vertexShader)).toBe(pristineVertex); // 顶点同口径
      expect(expanded).toContain('facColorMul'); // 配方代码在最终源内
    });
  });
});

describe('设施材质阶段（T002.4 阶段二）：缓存兼容冒烟（真实 ProceduralSourceCache）', () => {
  it('五资产各 load 成功一次并 dispose（注入材质走完整缓存生命周期）', async () => {
    const cache = new ProceduralSourceCache();
    try {
      for (const { metaId } of cases) {
        const source = await cache.load(metaId);
        expect(source.geometry.getAttribute('uv')).toBeTruthy();
        expect(materialsOf(source).length).toBeGreaterThan(0);
      }
      expect(cache.size).toBe(cases.length);
    } finally {
      cache.dispose(); // 内部对全部注入材质执行 dispose——注入闭包/无纹理下不炸
    }
    expect(cache.size).toBe(0);
  });
});
