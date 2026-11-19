/**
 * tests/runtime/procedural/tree/broadleafCanopyMaterials.test.ts —— BroadleafCanopyProxy
 * 材质面不变量测试（T021.6）。
 *
 * 覆盖（零 GPU——假 shader 注入提取 onBeforeCompile 产物 GLSL 逐数对账，无需真实编译）：
 * - 两材质成套：工厂按 assetId 交付 [干柱, 冠卡] + 深度三材质（恰 2 组契约对齐）；
 *   干柱 FrontSide / 冠卡 DoubleSide（水平法线双面读向）；未知 assetId 即抛；32 树种全覆盖（T014.6 灌木族第六例 rosa〔快颤两档 uv.y 域卡种路由取多数档互生复叶列卡 mix 第一参数——复叶中卡惯量档 0.0052/11+5·phase；变奏 = 逐叶 SDF 节点 hash——hue 中心阻尼式 / luma 单边式直录独立 it 对账（hibiscus 混合形态第二例）〕；T014.5 灌木族第五例 hibiscus〔快颤两档 uv.y 域卡种路由取多数档互生单叶列卡 mix 第一参数——菱形薄叶硬枝档 0.0046/12+5·phase；变奏 = 逐叶 SDF 节点 hash——hue 中心阻尼式 / luma 单边式直录独立 it 对账〕；T014.4 灌木族第四例 nandina〔快颤两档 uv.y 域卡种路由取多数档复叶大卡 mix 第一参数——大平展惯量档 0.0075/9+5·phase；变奏 = 逐小叶 SDF 节点 hash 中心阻尼式独立 it 对账〕；T014.3 灌木族第三例 viburnum〔快颤两档 uv.y 域卡种路由取多数档对列叶卡 mix 第一参数；变奏 = 逐对 SDF 节点 hash 中心阻尼式独立 it 对账〕；T014.2 灌木族第二例 pittosporum〔快颤两档 uv.y 域卡种路由取多数档叶轮盘 mix 第一参数；变奏 = 逐叶 SDF 节点 hash 中心阻尼式独立 it 对账〕；T014.1 灌木族首例 euonymus——快颤两档**逐卡相位 hash 分档**取多数档转录 / 变奏逐对 hash 中心阻尼式独立 it 对账）（T013.1 花木族首例 yedoensis——快颤两档取花档转录 / T013.2 第二例 cerasifera——快颤两档取**叶档**（default = 紫叶满冠，yedoensis 镜像）/ T013.3 第三例 persica——快颤两档取**花档**（default = 淡红重瓣满壳，yedoensis 型第二例）/ T013.4 第四例 mume——快颤两档取**花档**（default = 白-淡粉单瓣满壳，yedoensis 型第三例）/ T013.5 第五例 spectabilis——快颤两档取**叶档**（default = 绿叶满冠，cerasifera 镜像第二例）/ T013.6 第六例 micromalus——快颤两档取**叶档**（default = 绿叶满冠零花卡，cerasifera 镜像第三例）/ T013.7 第七例 lagerstroemia——快颤两档取**叶档**（default = 绿叶满冠零花卡，任务书裁定 1「远景 canopy 快颤两档取叶档」，cerasifera 镜像第四例）/ T013.8 第八例 osmanthus——快颤两档取**叶档**（default = 常绿深绿满冠零花卡，cerasifera 镜像第五例；**物种表冠色 = 远距定档 crownLeaf 远近分层首例**），见 windOf FLUTTER_TIER 取档）
 *   （T012.1 起 conifer 首例 cedrus——三成分风动的 sway 槽 = 成分① tier 退化映射，见
 *   物种行注释；T012.2 起 conifer 转正例 metasequoia / T012.3 第三例 juniperus / T012.4
 *   第四例 bungeana / T012.6 第五例 kaizuka——两成分直录两槽，无退化映射）；
 *   T015.1 草本族首例 iris——快颤**三档嵌套 mix**〔uv.y 域 3.0/7.0 卡种域路由三档
 *   首例：mix(mix(fan 0.026/7+4, 葶系统 0.010/6+3, iriIsScapeCard), 花卡 0.0045/
 *   13+6, iriIsFlower)——取多数档 = fan 叶卡〕；变奏 = 逐卡 SDF 节点 hash iriLh 域
 *   〔hue 中心阻尼式 / luma 单边式直录——混合形态第九例，独立 it 对账〕；透射
 *   三域三值首例〔canopy 单式取 fan 叶域 0.30〕；冠色 = crownBlossom 混相分层
 *   〔近景记账位 flowerViolet——观花资产花相混色第九例〕；
 * - 受光模型非 unlit（T018 envMap 域联动断言）：MeshStandardMaterial 族（自动吃
 *   scene.environment / environmentIntensity）+ envMap / envMapIntensity 零 override
 *   （共享 T018 域不被材质私有化）+ emissive 恒黑（无假发光 unlit 形态）；
 * - 风动消费：注入 GLSL 含 uTime / aSeed / (aSeed + aLeafRand) 快颤相位 / aBend 权重；
 *   成套三材质共享同一 uTime 对象（TimeUniformService 扫主材质 → 影 pass 同帧）；
 * - **风相位一致 drift-lock（§6.3「与高中档同相位」的断言面）**：canopy 参数表逐数对账
 *   各树种叶材质真实注入 GLSL——风动 10 常数 / hue·luma·transVar 散列常数 / 透射色与峰值
 *   全等；树种侧调参未同步 canopy 时本测试红（0=0 同相 = 常数逐位一致的推论，另以
 *   aSeed=0 相位数值直接复核）；冠色 / 皮色对账树种材质构造色；
 * - 深度材质轮廓-only（§七末段）：alphaTest 0 / 无 SDF / 无噪声采样 / 无 discard；
 *   aBend 风摆进深度顶点且与主渲染同常数（objectNormal 微扑不进——深度链无该变量）；
 * - customProgramCacheKey 32 树种 × 3 角色两两互异。
 * - 色卡 preset + uTime 注入（T024.1，D44 #1/#3——「冠变干不变」推广到远景表示）：
 *   ginkgo autumn 冠色覆写生效（与 ginkgoMaterials 秋卡基调同源同值 #d4b737；干柱色不
 *   随卡；键与注入 GLSL 零变化——program 不增）；**T024.2 批一新增 platanus/koelreuteria/
 *   sophora/triadica 四行 + 批二新增 fraxinus/salix 两行 + 024.3 批二回补 tree3a/celtis/
 *   zelkova/bischofia 四行**（各与该树 *Materials.ts 叶卡 autumn 基调同源同值——远近
 *   基调一致 drift-lock；fraxinus/salix/bischofia 经 Step R 补证 Spec 1.1 增量后建卡）；
 *   未命中（缺省/
 *   显式 default/未知 id/无行树种）回物种表且键不随卡分叉；uTime 注入三材质同引用
 *  （干柱/冠卡/深度程序）、缺省自建套内同源跨套独立。
 * T032 阶段三锁表迁移（D49 #5——判别力裁决）：SPECIES_LEAF / SPECIES_BARK / FLUTTER_TIER
 *      三张手维镜像表收敛为 speciesRegistry 派生（row.materials / row.flutterTier——工厂
 *      引用与行级记档随行在 registry）；drift-lock 核心判别力不变：canopy 表数值 ↔ species
 *      工厂真实注入 GLSL 逐数对账的锁面零变化（工厂错引即 GLSL 数值漂移红）。SPECIES_LEAF_
 *      AUTUMN 保留手维（species 工厂 autumn 档调用能力非注册面数据）+ 循环面改覆写表
 *      autumn 键派生并加双向全等断言——判别力 ⊇ HEAD（HEAD 循环面 = 手维表自身，覆写表
 *      新增 autumn 行而工厂表漏登记不红；迁移后双向漏登皆红，nandina〔T014.4 族内首例
 *      autumn 冠色行〕漏登记即被首跑抓出补登——远近混相分层语义另设分支锚 ANCHORS.
 *      crownAutumn）。数值锚与色锚 its 全部原样保留——行为锚零变化。
 */
import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import {
  BROADLEAF_CANOPY_CROWN_PRESETS,
  BROADLEAF_CANOPY_MATERIAL_ASSET_IDS,
  BROADLEAF_CANOPY_MATERIAL_SPECIES,
  createBroadleafCanopyMaterials,
} from '../../../../src/runtime/procedural/tree/broadleafCanopyMaterials';
import { BROADLEAF_CANOPY_ASSET_IDS } from '../../../../src/runtime/procedural/tree/broadleafCanopyProxy';
// T032 阶段三（D49 #5）：材质参照工厂 / 取档锁位单源化——SPECIES_LEAF / SPECIES_BARK /
// FLUTTER_TIER 三表自 speciesRegistry 派生（row.materials / row.flutterTier），原手维镜像
// 表收敛；species 工厂真实注入 GLSL ↔ canopy 表逐数对账的 drift-lock 锁面零变化
import { SPECIES_REGISTRY } from '../../../../src/runtime/procedural/tree/speciesRegistry';
import type { SpeciesRow } from '../../../../src/runtime/procedural/tree/speciesRegistry';
import { createTree3aLeafMaterial } from '../../../../src/runtime/procedural/tree/tree3a/tree3aMaterials';
import { createCeltisLeafMaterial } from '../../../../src/runtime/procedural/tree/celtis/celtisMaterials';
import { createZelkovaLeafMaterial } from '../../../../src/runtime/procedural/tree/zelkova/zelkovaMaterials';
import { createGinkgoLeafMaterial } from '../../../../src/runtime/procedural/tree/ginkgo/ginkgoMaterials';
import { createBischofiaLeafMaterial } from '../../../../src/runtime/procedural/tree/bischofia/bischofiaMaterials';
import { createFraxinusLeafMaterial } from '../../../../src/runtime/procedural/tree/fraxinus/fraxinusMaterials';
import { createKoelreuteriaLeafMaterial } from '../../../../src/runtime/procedural/tree/koelreuteria/koelreuteriaMaterials';
import { createPlatanusLeafMaterial } from '../../../../src/runtime/procedural/tree/platanus/platanusMaterials';
import { createSalixLeafMaterial } from '../../../../src/runtime/procedural/tree/salix/salixMaterials';
import { createSophoraLeafMaterial } from '../../../../src/runtime/procedural/tree/sophora/sophoraMaterials';
import { createTriadicaLeafMaterial } from '../../../../src/runtime/procedural/tree/triadica/triadicaMaterials';
import { createMetasequoiaNeedleMaterial } from '../../../../src/runtime/procedural/tree/metasequoia/metasequoiaMaterials';
import { createYedoensisCanopyMaterial } from '../../../../src/runtime/procedural/tree/yedoensis/yedoensisMaterials';
import { createCerasiferaCanopyMaterial } from '../../../../src/runtime/procedural/tree/cerasifera/cerasiferaMaterials';
import { createPersicaCanopyMaterial } from '../../../../src/runtime/procedural/tree/persica/persicaMaterials';
import { createMumeCanopyMaterial } from '../../../../src/runtime/procedural/tree/mume/mumeMaterials';
import { createSpectabilisCanopyMaterial } from '../../../../src/runtime/procedural/tree/spectabilis/spectabilisMaterials';
// T013.4 梅花色锚（花木族第四例——白系回环第二点）：三处同源锁的资产侧导出消费源
//（CROWN_PRESETS 双卡两行 import 消费——色值零内嵌红线）
import { MUME_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/assets/asset_tree_mume.asset';
// T013.5 海棠花色锚（花木族第五例——苹果属首例 + 蕾粉开白双色）：三处同源锁的资产侧导出消费源
//（CROWN_PRESETS 双卡两行 + 物种表冠/皮色 import 消费——色值零内嵌红线）
import { SPECTABILIS_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/assets/asset_tree_spectabilis.asset';
// T013.6 西府海棠色锚（花木族第六例——苹果属第二例 + 粉系主花色首例）：三处同源锁的
// profile 侧导出消费源（CROWN_PRESETS 双卡两行 + 物种表冠/皮色 import 消费——色值零内嵌
// 红线；**单源在 profile〔纯数据文件〕——第三种 DAG**，与 spectabilis〔入口〕/ mume
// 〔材质侧〕路径不同、同源纪律同款）
import { MICROMALUS_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/micromalus/micromalusShapeProfile';
// T013.7 紫薇色锚（花木族第七例——千屈菜科首例 + 夏花轴首例 + 紫端花色首例〔族内首个
// 蓝通道主导花色 B−R ≥ +6〕）：三处同源锁的 profile 侧导出消费源（CROWN_PRESETS
// 双卡两行 + 物种表冠/皮色 import 消费——色值零内嵌红线；**单源在 profile——第三种
// DAG 直接复制**）
import { LAGERSTROEMIA_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/lagerstroemia/lagerstroemiaShapeProfile';
// T013.8 桂花色锚（花木族第八例·§3 原批末位——木犀科首例 + 秋花轴首例 + 常绿花木首例
// + 腋生簇布局第四式 + 香花视觉代理 + 谱系链第九点淡黄-金黄系首例〔族内首黄端〕）：
// 三处同源锁的 profile 侧导出消费源（CROWN_PRESETS 双卡两行 + 物种表冠/皮色 import
// 消费——色值零内嵌红线；**单源在 profile——第三种 DAG 直接复制**；**远近分层首例：
// 物种表冠色 = crownLeaf 远距定档 ≠ 近景叶卡记账位 leaf**——冠色对账 it 的 osmanthus
// 分支消费源）
import { OSMANTHUS_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/osmanthus/osmanthusShapeProfile';
// T014.1 冬青卫矛色锚（灌木族首成员——shrub family 首例 + 几何态卡入冠色表首例）：
// 三处同源锁的材质侧导出消费源（CROWN_PRESETS default/clipped 两行 + 物种表冠/皮色
// import 消费——色值零内嵌红线；**单源在材质侧〔mume 同型 DAG〕；3c 合并对账裁定：
// 3b 锚 #356844 胜出**——本测试色锚 it 的消费源）
import { EUONYMUS_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/euonymus/euonymusMaterials';
// T014.2 海桐色锚（灌木族第二成员——shrub 第二例 + 灌木族首例观花常绿灌木）：三处同源锁的
// 材质侧导出消费源（CROWN_PRESETS default 行 + 物种表冠/皮色 import 消费）+ blossom 远读混相
// 派生锚（asset 入口锚表算术单源导出——CROWN_PRESETS blossom 行消费源，色值零内嵌红线）
import { PITTOPORUM_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/pittosporum/pittosporumMaterials';
import { PITTOPORUM_CROWN_BLOSSOM_COLOR } from '../../../../src/runtime/procedural/assets/asset_shrub_pittosporum.asset';
import { createNandinaCanopyMaterial } from '../../../../src/runtime/procedural/tree/nandina/nandinaMaterials';
// T014.5 木槿材质工厂（灌木族第五成员——shrub family 第五例 + 族内观花子域首例：快颤
// 两档经 **uv.y 3.0 域卡种路由**〔spectabilis 域开关语法第五消费者〕，FLUTTER_TIER 取多数
// 档〔互生单叶列卡位——mix 第一参数〕；变奏 = 逐叶 SDF 节点 hash〔hue 中心阻尼式 / luma
// 单边式直录〕——hue·luma 对账走独立 it 分支）
import { createHibiscusCanopyMaterial } from '../../../../src/runtime/procedural/tree/hibiscus/hibiscusMaterials';
import { HIBISCUS_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/hibiscus/hibiscusShapeProfile';
// T014.6 月季色锚（灌木族第六成员——shrub 第六例 + 观花子域第二例 + 卡序反转第二例）：
// 三处同源锁的 profile 冻结表导出消费源（CROWN_PRESETS default/foliage 双卡两行——
// **foliage 行 = crownFoliage 本资产新增键**——+ 物种表冠/皮色 import 消费；profile
// 单源 DAG 第四例——hibiscus 同型直接复制）——冠色对账 it 的 rosa 分支消费源
import { ROSA_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/rosa/rosaShapeProfile';
// 单源 DAG 第五例——rosa 同型直接复制）——冠色对账 it 的 rhododendron 分支消费源
import { RHODODENDRON_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/rhododendron/rhododendronShapeProfile';
// T014.8 山茶色锚（灌木族第八成员——shrub 第八例 + 观花子域第四例 + 山茶科灌木首例 +
// 冬春花轴首例 + 常绿朵级大花首例·族内最大花档）：三处同源锁的 profile 冻结表导出
// 消费源（**色锚冻结表第四例**——CROWN_PRESETS default/foliage 两行 + 物种表冠/皮色
// import 消费；冠色对账 it 的 camellia 分支消费源）
import { CAMELLIA_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/camellia/camelliaShapeProfile';
// T014.9 紫荆色锚（灌木族第九成员——shrub 第九例 + 观花子域第五例 + 豆科灌木首例 +
// 早春花轴首例 + 干生花挂点首例 + 先花后叶减载型双卡）：三处同源锁的 profile 冻结表
// 导出消费源（**色锚冻结表第五例**——CROWN_PRESETS default/foliage 两行 + 物种表冠/皮色
// import 消费；冠色对账 it 的 cercis 分支消费源）
import { CERCIS_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/cercis/cercisShapeProfile';
// T014.10 栀子色锚（灌木族第十成员——shrub 第十例 + 观花子域第六例 + 茜草科灌木首例 +
// 观花白花首例 + 初夏花轴首例 + 白→乳黄转色首例 + 枝顶单生挂点首例）：三处同源锁的
// profile 冻结表导出消费源（**色锚冻结表第五例续例**——CROWN_PRESETS default/foliage
// 两行 + 物种表冠/皮色 import 消费；冠色对账 it 的 gardenia 分支消费源）
import { GARDENIA_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/gardenia/gardeniaShapeProfile';
import { SYRINGA_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/syringa/syringaShapeProfile';
// T014.12 夹竹桃色锚（灌木族第十二成员——shrub 第十二例 + 夹竹桃科族内首例〔第十二科〕+
// 观花红粉双主混相冠色行）：三处同源锁的 profile 冻结表导出消费源（CROWN_PRESETS
// default/foliage 两行 + 物种表冠/皮色 import 消费；冠色对账 it 的 nerium 分支消费源）
import { NERIUM_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/nerium/neriumShapeProfile';
// T015.1 鸢尾色锚（**地被/草本族首成员——herb family 首例**·草本株型首证 + 花卡跨域
// 承接首证）：三处同源锁的 profile 冻结表导出消费源（CROWN_PRESETS default/foliage
// 两行 + 物种表冠/皮色 import 消费；冠色对账 it 的 iris 混相分层分支消费源——
// 近景记账位 flowerViolet 蓝紫主调端）
import { IRIS_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/iris/irisShapeProfile';
// T015.2 萱草色锚（**地被/草本族第二成员——herb family 第二例**·HerbShapeProfile 转正
// 定稿承重例 + 漏斗花被管花型第十二式 + 橙红花冠色行首键）：三处同源锁的 profile 冻结表
// 导出消费源（CROWN_PRESETS default/foliage 两行 + 物种表冠/皮色 import 消费——冠色
// 对账 it 的 hemerocallis 混相分层分支消费源——近景记账位 flowerOrange 橙红主调端）
import { HEMEROCALLIS_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/hemerocallis/hemerocallisShapeProfile';
// T015.3 麦冬色锚（**地被/草本族第三成员——herb family 第三例·轻轨首例消费者 D46** +
// 观果资产花不建模 + herb 族果卡线首例）：三处同源锁的 profile 冻结表导出消费源
//（CROWN_PRESETS default/foliage 两行 + 物种表冠/皮色 import 消费——冠色对账 it 的
// ophiopogon 混相分层分支消费源——近景记账位 fruit 钴蓝真蓝主导端）
import { OPHIOPOGON_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/ophiopogon/ophiopogonShapeProfile';
import { HOSTA_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/hosta/hostaShapeProfile';
import { ZEPHYRANTHES_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/zephyranthes/zephyranthesShapeProfile';
import { HYLOTELEPHIUM_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/hylotelephium/hylotelephiumShapeProfile';
import { MISCANTHUS_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/miscanthus/miscanthusShapeProfile';
import { COREOPSIS_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/coreopsis/coreopsisShapeProfile';
// T015.9 波斯菊色锚（**地被/草本族第九成员——herb family 第九例·轻轨常轨第七例（D46）+
// 菊科同科第二成员〔coreopsis 开科后第二位〕+ 粉白 population 色轴第九位**）：三处同源锁的
// profile 冻结表导出消费源（CROWN_PRESETS default/foliage 两行 + 物种表冠/皮色 import 消费
// ——色值零内嵌红线；**9 键组织：舌轮三调 population 色扩展三键**——misc 双色门两键的三档
// 扩展位）——冠色对账 it 的 cosmos 混相分层分支消费源（近景记账位 rayPink 玫红主档）
import { COSMOS_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/cosmos/cosmosShapeProfile';
// T014.3 珊瑚树色锚（灌木族第三成员——shrub 第三例 + 荚蒾属首例 + 大体量宽幅常绿丛）：三处
// 同源锁的 profile 冻结表导出消费源（CROWN_PRESETS default/blossom 两行 + 物种表冠/皮色 import
// 消费；**灌木族首例的 profile 单源 DAG**——014.3 Step 2 起 preset 色锚冻结表落 profile，
// blossom 远读混相锚 crownBlossom 冻结表直供无需 asset 派生导出）
import { VIBURNUM_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/viburnum/viburnumShapeProfile';
import { NANDINA_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/tree/nandina/nandinaShapeProfile';
// T012.6 龙柏色锚（conifer 第五例——3a 先锁色）：三处同源锁的 profile 针色组源
//（物种表 kaizuka 行与材质工厂已随 3c 合并阶段接线并入上两组——本 import 为色锚中点重算源）
import { KAIZUKA_SLOT0_PROFILE } from '../../../../src/runtime/procedural/tree/kaizuka/kaizukaShapeProfile';

// ── 假 shader 注入（onBeforeCompile 只做字符串替换与 uniforms 挂接——锚点全集喂入即可提取产物）──

interface InjectedShader {
  uniforms: Record<string, { value: number }>;
  vertexShader: string;
  fragmentShader: string;
}

/** 注入提取：全锚点假 shader 过 onBeforeCompile（species 与 canopy 同一提取面，零 GPU） */
function inject(material: THREE.Material): InjectedShader {
  const shader = {
    uniforms: {} as Record<string, { value: number }>,
    vertexShader: '#include <common>\n#include <begin_vertex>\n',
    fragmentShader:
      '#include <common>\n#include <map_fragment>\n#include <alphatest_fragment>\n#include <roughnessmap_fragment>\n#include <lights_fragment_end>\n#include <opaque_fragment>\n', // alphatest 锚点：card/trunk 的 T021.3 fade dither 注入位（同步记档——注入后测试假 shader 需含该锚点）；lights_fragment_end 锚点：gardenia T014.10R Step 3b-1 白瓣短波吸收注入位（同款同步记档）
  };
  const hook = (material as { onBeforeCompile?: (s: unknown, r: unknown) => void }).onBeforeCompile;
  if (!hook) throw new Error('材质无 onBeforeCompile（应已注入）');
  hook(shader, undefined);
  return shader as unknown as InjectedShader;
}

// ── species 材质工厂表（drift-lock 对账参照——High 缺省档；T032 阶段三单源化：自
//    speciesRegistry row.materials.leaf 派生，原手维 32 行 + 逐物种 import 收敛——工厂引用与
//    行级快颤/变奏/冠色记档随行在 registry；drift-lock 判别力不变：canopy 表数值 ↔ species
//    工厂真实注入 GLSL 逐数对账的锁面零变化，工厂错引即 GLSL 数值漂移红）──

const SPECIES_LEAF: Record<string, () => THREE.MeshStandardMaterial> = Object.fromEntries(
  (Object.values(SPECIES_REGISTRY) as readonly SpeciesRow[]).map((row) => [row.assetId, row.materials.leaf] as [string, () => THREE.MeshStandardMaterial]),
);

// T032 阶段三单源化：皮色参照工厂自 speciesRegistry row.materials.bark 派生（原手维 32 行
// 收敛——皮色对账 it 的「= species 皮材质构造色」锁面零变化，行级皮语言记档随行在 registry）
const SPECIES_BARK: Record<string, () => THREE.MeshStandardMaterial> = Object.fromEntries(
  (Object.values(SPECIES_REGISTRY) as readonly SpeciesRow[]).map((row) => [row.assetId, row.materials.bark] as [string, () => THREE.MeshStandardMaterial]),
);

// ── 注入 GLSL 数值提取器（species 与 canopy 同式——逐数对账的解析面）──

/** 单捕获组数值提取（缺失即抛——label 记档定位） */
function num1(pattern: RegExp, source: string, label: string): number {
  const m = pattern.exec(source);
  if (!m) throw new Error(`注入 GLSL 缺少 ${label}`);
  return Number(m[1]!);
}

/** 逗号分隔数字串解析（vec3 字面量组） */
function parseNums(raw: string): number[] {
  return raw.split(',').map((t) => Number(t.trim()));
}

/** 风动 10 常数（species / canopy 同构提取；T012.1 conifer 分支泛化——cedrus 风动为
 *  三成分：sway 槽对账成分① tier〔命名 cedTier，(?:Sway|Tier) 分支〕；快颤为常频率
 *  无 span 项〔\(? 可选括 + 缺失 = 0〕；成分③ leader 近景身份不入 canopy 槽，见物种行注释；
 *  T013.1/T013.2 花木族两档 mix 形态按 FLUTTER_TIER 取档透传） */
function windOf(glsl: string, tier: 0 | 1 = 0): Record<string, number> {
  return {
    phaseK: num1(/WindPhase = fract\(sin\(aSeed \* ([\d.]+) \+ [\d.]+\)/, glsl, 'windPhase K'),
    phaseC: num1(/WindPhase = fract\(sin\(aSeed \* [\d.]+ \+ ([\d.]+)\)/, glsl, 'windPhase C'),
    heightScale: num1(/WindH = clamp\(position\.y \* ([\d.]+)/, glsl, 'windH'),
    swayAmp: num1(/(?:Sway|Tier) = \w+WindH \* \w+WindH \* ([\d.]+)/, glsl, 'sway 幅度'),
    swayFreq: num1(/(?:Sway|Tier) = \w+WindH \* \w+WindH \* [\d.]+ \* sin\(uTime \* ([\d.]+)/, glsl, 'sway 频率'),
    flutterK: num1(/FlutterPhase = fract\(sin\(\(aSeed \+ aLeafRand\) \* ([\d.]+)/, glsl, 'flutterPhase K'),
    flutterC: num1(/FlutterPhase = fract\(sin\(\(aSeed \+ aLeafRand\) \* [\d.]+ \+ ([\d.]+)\)/, glsl, 'flutterPhase C'),
    flutterAmp: flutterAmpOf(glsl, tier),
    flutterF0: flutterFreqOf(glsl, tier).base,
    flutterFSpan: flutterFreqOf(glsl, tier).span,
  };
}

/** 快颤两档取档位（canopy 单式转录位 = **default 卡相**——花木族卡相语义）：yedoensis
 *  default = 花期花壳 → **花档**（mix 第一参数，T013.1）/ cerasifera default = 长季
 *  紫叶满冠 → **叶档**（mix 第二参数，T013.2——双卡镜像语义的取档镜像）/ persica
 *  default = 花期淡红重瓣满壳 → **花档**（mix 第一参数，T013.3——yedoensis 型第二例）/
 *  mume default = 花期白-淡粉单瓣满壳 → **花档**（mix 第一参数，T013.4——yedoensis
 *  型第三例）/ spectabilis default = 长季绿叶满冠 → **叶档**（mix 第二参数，T013.5——
 *  cerasifera 镜像第二例：花叶同放型 default=绿叶语义）；物种行注释记档：另一档差
 *  ≤3.5mm / ≤9 rad/s 在 canopy 观距不可辨的取舍；其余树种字面量形态无两档（tier 不参与） */
const FLUTTER_TIER: Record<string, 0 | 1> = Object.fromEntries(
  (Object.values(SPECIES_REGISTRY) as readonly SpeciesRow[])
    .filter((row) => row.flutterTier !== undefined)
    .map((row) => [row.assetId, row.flutterTier!] as [string, 0 | 1]),
); // T032 阶段三单源化：取档锁位自 speciesRegistry row.flutterTier 派生（原手维 14 行收敛；缺省 0 = windOf tier 参数缺省语义同——行内取档记档随行在 registry）

/** 快颤幅度提取（T013.1 yedoensis 分支泛化 + T013.2 cerasifera 叶档分支——沿 cedrus
 *  conifer 分支先例 + T014.1 euonymus 逐卡相位分档分支〔\w+Tier 泛化——euoTier 命中〕
 *  + T015.1 iris 草本三档嵌套 mix 分支〔mix(mix(fan, 葶系统, 域开关), 花卡, 域开关)
 *  ——uv.y 3.0/7.0 卡种域路由三档首例；tier 0 = fan 叶卡多数档：registry canopyMaterial
 *  取档裁定——herb canopy 语义读丛簇绿，花点远读经 crownBlossom 色行承载非风动档〕）：
 *  字面量形态（aBend · 数字）直取；两档 mix 形态（aBend · 变量）按 FLUTTER_TIER 取档
 *  （tier 0 = mix 第一参数 / tier 1 = 第二参数） */
function flutterAmpOf(glsl: string, tier: 0 | 1 = 0): number {
  const lit = /Flutter = aBend \* ([\d.]+)/.exec(glsl);
  if (lit) return Number(lit[1]!);
  // T015.1 iris 三档嵌套：内 mix(fan 叶卡, 葶系统卡, iriIsScapeCard) + 外 mix(·, 花卡, iriIsFlower)
  const three = /FlutterAmp = mix\(mix\(([\d.]+), ([\d.]+), \w+\), ([\d.]+), \w+\)/.exec(glsl);
  if (three) return Number(three[1 + tier]!);
  const two = /FlutterAmp = mix\(([\d.]+), ([\d.]+), \w+\)/.exec(glsl); // 泛化 \w+（T014.2 pittosporum pitIsFlower 域开关变量命中——euonymus euoTier 同匹）
  if (two) return Number(two[1 + tier]!);
  throw new Error('注入 GLSL 缺少 flutter 幅度（含两档 mix 分支）');
}

/** 快颤频率基值/跨度提取（T013.1 yedoensis 分支泛化 + T013.2 cerasifera 叶档分支
 *  + T014.1 euonymus 逐卡相位分档分支〔\w+Tier 泛化〕+ T015.1 iris 三档嵌套分支）：
 *  字面量形态直取（span 缺失 = 0 常频率）；两档 mix 形态按 FLUTTER_TIER 取档
 *  （每档 = base + span·phase）；三档嵌套 tier 0 = fan 档（iris 7+4） */
function flutterFreqOf(glsl: string, tier: 0 | 1 = 0): { base: number; span: number } {
  const lit = /Flutter = aBend \* [\d.]+ \* sin\(uTime \* \(?([\d.]+)/.exec(glsl);
  if (lit) return { base: Number(lit[1]!), span: spanOf(glsl) };
  // T015.1 iris 三档嵌套：fan(7+4) ∥ 葶系统(6+3) ∥ 花卡(13+6)——三档各 base + span·phase
  const three = /FlutterW = mix\(mix\(([\d.]+) \+ ([\d.]+) \* \w+FlutterPhase, ([\d.]+) \+ ([\d.]+) \* \w+FlutterPhase, \w+\), ([\d.]+) \+ ([\d.]+) \* \w+FlutterPhase, \w+\)/.exec(glsl);
  if (three) return tier === 0
    ? { base: Number(three[1]!), span: Number(three[2]!) }
    : { base: Number(three[3]!), span: Number(three[4]!) };
  const two = /FlutterW = mix\(([\d.]+) \+ ([\d.]+) \* \w+FlutterPhase, ([\d.]+) \+ ([\d.]+) \* \w+FlutterPhase, \w+\)/.exec(glsl); // 泛化 \w+（T014.2 pittosporum 分支同上）
  if (two) return tier === 0
    ? { base: Number(two[1]!), span: Number(two[2]!) }
    : { base: Number(two[3]!), span: Number(two[4]!) };
  throw new Error('注入 GLSL 缺少 flutter 频率（含两档 mix 分支）');
}

/** 快颤频率跨度：span 项（相位调频系数）缺失 = 常频率形态（cedrus——canopy 表 span 0 对账） */
function spanOf(glsl: string): number {
  const m = /Flutter = aBend \* [\d.]+ \* sin\(uTime \* \(?[\d.]+ \+ ([\d.]+)/.exec(glsl);
  return m ? Number(m[1]!) : 0;
}

/** hue / luma / transVar 散列常数（4 元组：base span k c） */
function hash4Of(linePattern: RegExp, source: string, label: string): [number, number, number, number] {
  const m = linePattern.exec(source);
  if (!m) throw new Error(`注入 GLSL 缺少 ${label}`);
  return [Number(m[1]!), Number(m[2]!), Number(m[3]!), Number(m[4]!)];
}

/** hue 行解析：两端点 vec3 + 散列 k/c（canopy 表对账消费面） */
function hueOf(source: string, label: string): { cold: number[]; warm: number[]; k: number; c: number } {
  const m = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)\)/.exec(source);
  if (!m) throw new Error(`注入 GLSL 缺少 ${label}`);
  return {
    cold: parseNums(m[1]!),
    warm: parseNums(m[2]!),
    k: Number(m[3]!),
    c: Number(m[4]!),
  };
}

// ── 两材质成套（几何恰 2 组契约对齐）──

describe('两材质成套', () => {
  it('工厂按 assetId 交付干柱 + 冠卡 + 深度；干柱 FrontSide / 冠卡 DoubleSide；materials 元组与组序对齐；未知 assetId 即抛', () => {
    expect(BROADLEAF_CANOPY_MATERIAL_ASSET_IDS).toHaveLength(47); // T015.9 波斯菊 47 例（46→47——**herb family 第九例·轻轨常轨第七例（D46）·秋英属首例〔菊科 Asteraceae 同科第二成员——coreopsis 开科后第二位，科清单零新增；种界判据链防「波斯菊/格桑花」混称域混入〕**：**头状双域卡第十七式第二消费者**〔coreopsis 单卡三域整卡承接 + 三调 population / 端部平截钝齿 / 盘心黄亮三差分——整数瓣场 cos8θ 第二例消费 + 朵级真比例第十二例〕+ **茎生体第二成员**〔fanCount 0 零值谱位第二例 + **scapeClosesAtAlt false 例外行第二例**——主茎骨架管 160 恒 ∥ 分枝生殖管随花序层关的双层管语义〕+ **多茎分枝株型**〔分枝管第二消费——头数公式 4×(1+1)=8〕+ **二回羽裂梳齿透空叶族内裂叶首例**〔整叶轮廓真比例 1:1 卡 + 羽裂透空 alpha 梳齿条带——aspect 语义重构首例〕+ **粉白 population 色轴第九位**〔三调 posHash 人口门〕+ 一年生冬枯宿存轴第九点新谱位〔快颤两档 uv.y 7.0 卡种域路由——**草本两档第四例〔茎生体第二例——cosIsHead 域开关：茎生叶梳齿卡大羽裂叶铰接摆档 0.012/6+5〔≤12mm——hyl ≤6mm 大叶上探端 + 丝裂轻质高响应〕∥ 花头高茎大花头档 0.013/7+5〔≤13mm 1m 长茎弹性上探档——misc ≤6 / coreopsis ≤9 后**；**canopy 单式取 default 卡位花头 0.013 主导档——快颤取档裁定 = 花头档第二例（花木族花档后草本首例：herb canopy 语义读丛簇花海——粉白花层高出 = 体量主体 + 色归 crownBlossom 色行 + 另档差亚像素不可辨）→ flutterTier 1**〕；变奏 = 逐卡 SDF 节点 hash cosLh 域——hue 中心阻尼式 / luma 单边式直录（混合形态第十七例，独立 it 对账；**中绿丝裂灰绿混相域钳绿轴禁黄绿外推**——暖端 (1.01,1.00,0.98) R−B 上探 ≤ +3%：misc/coreopsis 同值钳；族内最黄尾已归 hosta/iris）；透射域分档 v 路由第八例——canopy 单式取茎生叶域 0.32 丝裂高透〔值域链 … < coreopsis 0.26 < **本例 0.32 = hosta 0.32 同值大薄叶带** < misc 穗面 0.36 族内高位——透空蕾丝逆光发亮：misc 穗面 0.36 同量级带下段〔briefing 0.30+ 候选带〕；花卡域 0.22 舌片薄平中透〔白粉透光色 (1.00,0.93,0.95) + 盘心/蕾态实心 0.10 双调制〕+ 茎管 0.12 归 scape 材质独立注入〔透射三域管域第四例〕〕〕）；T015.8 金鸡菊 46 例（45→46——**herb family 第八例·轻轨常轨第六例（D46）·金鸡菊属首例〔菊科 Asteraceae 项目新科第八位〕**：**头状花序形态语言族内首例**〔朵级真比例头状复合花卡——花型第十七式「头状双域卡」：舌轮 cos8θ 八瓣场 + 盘心点阵 48 + 总苞环 8 齿背衬 + 蕾-开 posHash 门 0.25〕+ **细葶多头高出株型**〔fan 中端 30 卡叶丛层 + 10 细葶单头高出层——高出比 ~2×〕+ **黄花色轴 herb 首例第八位**〔crownBlossom 金黄花冠键 herb 首例登账 + 黄谱位 herb 首例〕〔快颤三档 uv.y 3.0/7.0 卡种域路由——**草本三档第五例 + 四路由第二例〔fan 叶 ∥ 茎生叶 ∥ 花头三卡种 + 葶管域 aBend ≡ 0 恒静——misc 三路由后茎生叶补位版〕**：fan 披针长柄叶中端档 0.026/6+4〔≤26mm 中端带——iris ≤26 同值不同叶形记档；频率带 6-10〕∥ 茎生叶贴葶微摆档 0.005/5+3〔hosta 葶系统卡档沿承补位记档〕∥ 花头细葶大花头档 0.009/8+5〔≤9mm misc 穗头 ≤6mm 的更柔端——细茎大花头观赏动感核心读向〕；变奏 = 逐卡 SDF 节点 hash corLh 域——hue 中心阻尼式 / luma 单边式直录（混合形态第十六例，独立 it 对账；**中绿均衡域钳绿轴禁黄绿外推**——暖端 (1.01,1.00,0.98) R−B 上探 ≤ +3%：misc 同值钳；族内最黄尾已归 hosta/iris）；透射域分档 v 路由第七例——canopy 单式取叶域 0.26 草叶中透〔值域链 … < nandina 0.24 < **本例 0.26 = zeph 0.26 同值薄草叶带** < oph 0.28 < misc 0.29 < iris 0.30 = hem 0.30 < hosta 0.32；花卡域 0.23 舌片薄平中透〔盘心/蕾态实心 0.10 双调制〕+ 茎管 0.12 归 scape 材质独立注入〔透射三域管域第三例——hyl 0.20 / misc 0.12 后同值续例〕〕〕）；T015.7 芒草 45 例（44→45——**herb family 第七例·轻轨常轨第五例（D46）·芒属首例〔禾本科 Poaceae 项目新科第七位〕**：**穗轴形态语言族内首例**〔序级真比例穗面卡——花型第十六式「圆锥穗系羽穗卡」：1 序/秆顶生 × 6 秆整序大卡 + 穗双色 posHash 门〕+ **禾草双层株型族内首次显式**〔fan 密丛 96 卡叶丛层 + 秆穗高出层〕+ 体量族内最大端新高〔1.2-1.8m〕+ **银白穗色轴族内首例第七位**〔crownBlossom 银白穗冠键 herb 观花第六例 + 银白谱位 herb 首例〕〔快颤两档 uv.y 7.0 卡种域路由——**草本两档第三例 + 三路由首例〔fan 叶 ∥ 穗面卡两档 + 秆管域 aBend ≡ 0 恒静〕**：fan 长带状禾草柔叶摆幅族内最高端 0.070/5+3〔≤70mm 禾草高摆幅端 + 频带 5-8 长叶慢摆下移〕∥ 穗面卡穗头摇曳档 0.006/9+5〔秆顶随动微幅高频〕；变奏 = 逐卡 SDF 节点 hash misLh 域——hue 中心阻尼式 / luma 单边式直录（混合形态第十五例，独立 it 对账；**中绿-灰绿带粉霜域钳绿轴禁黄绿外推**——暖端 R−B 上探 ≤ +3%：族内最黄尾已归 hosta/iris）；透射域分档 v 路由三域三值第六例——canopy 单式取 fan 叶域 0.29 禾草叶中透〔值域链 … < zeph 0.26 < oph 0.28 < **本例 0.29 草质薄叶** < iris 0.30 = hem 0.30 < hosta 0.32 < 穗面 0.36 族内新高〕〕）；T015.6 八宝 44 例（43→44——**herb family 第六例·轻轨常轨第四例（D46）·八宝属首例〔景天科项目内新科〕**：**茎生体构型族内首例**〔fan 缺位 fanCount 0 + 葶广义化承体——体量主体 = 茎 + 茎生叶的反转〕+ 长圆肉质叶 SDF 谱位第五位〔aspect 1.3-3.5〕+ **冷粉花色轴族内首例第六位**〔crownBlossom 冷粉花键 herb 第五例 + 粉谱位 herb 首例〕+ 平顶聚伞密簇着生谱第六型〔1 序/茎 × 40 花点统计卡——花型第十五式·花点版首例〕〔快颤两档 uv.y 7.0 卡种域路由——**草本两档第二例〔fan 缺位无第三卡种〕**：茎生叶肉质厚叶卡摆幅下探档 0.006/7+4〔≤6mm zeph ≤8mm 的厚叶再下探——景天科 succulent 科级多肉刚度；频率带 7-11 厚叶质量增大频带下移〕∥ 花点统计卡微摆 0.004/6+3；变奏 = 逐卡 SDF 节点 hash hyLh 域——hue 中心阻尼式 / luma 单边式直录（混合形态第十四例，独立 it 对账；**灰绿蜡被域钳绿轴禁黄绿外推**——暖端 R−B 上探 ≤+2% 最严档：基色 R−B = −14 族内首个 B 通道抬升叶绿端，族内最黄尾已归 hosta/iris）；透射域分档 v 路由三域三值第五例——canopy 单式取茎生叶域 0.22 景天科多肉厚壁散射〔值域链 camellia 0.18 < … < nandina 0.24 < **本例 0.22** < zeph 0.26 < oph 0.28——多肉厚壁散射的科级档；茎管 0.20 归 scape 材质独立注入·茎生体变体首例透射含管〕〕）；T015.5 葱兰 43 例（42→43——**herb family 第五例·轻轨常轨第三例（D46）**：细线叶 terete 近圆柱截面第二数据点〔aspect 60-100 偏宽端〕+ **单葶单花着生谱族内新端**〔solitary 1 花/葶〕+ **白花第二例**〔014.10R 白短波吸收修第二强制消费 + crownBlossom 白花键第三例〕〔快颤三档 uv.y 3.0/7.0 卡种域路由——fan 肉质细线叶卡摆幅下探档 0.008/9+4 **族内最低端**〔≤8mm vs oph ≤12mm——肉质 fleshy 厚叶刚度记档；频率带 9-13〕∥ 总苞卡微摆 0.003/6+3 ∥ 花卡微摆 0.004/7+4；变奏 = 逐卡 SDF 节点 hash zepLh 域——hue 中心阻尼式 / luma 单边式直录（混合形态第十三例，独立 it 对账；**亮绿域钳绿轴禁黄绿外推**——暖端 R−B 上探 ≤+4%：基色 G−R 102 族内绿通道主导最强，族内最黄尾已归 hosta）；透射域分档 v 路由三域三值第四例——canopy 单式取 fan 叶域 0.26 肉质厚叶透〔值域链 camellia 0.18 < … < nandina 0.24 < 本例 0.26 < oph 0.28——厚壁组织散射的厚叶微降档〕〕）；T015.4 玉簪 42 例（41→42——**herb family 第四例·轻轨常轨第二例（D46）**：宽卵心形叶形谱第四端〔柄叶二段 + spiral 叶序〕+ 高出型葶高域第二数据点 + **白花夜开盛花 herb 首例**〔014.10R 白短波吸收修首个强制消费 + crownBlossom 白花键第二例〕〔快颤三档 uv.y 3.0/7.0 卡种域路由——fan 宽卵大卡大摆幅 0.048/5+5 面积主导位〔上限高于 hem 0.042——族内最大叶面候选；频率带低于 hem 6+4 大宽叶惯量端〕∥ 葶系统卡 0.005/5+3 ∥ 花卡 0.006/8+5；变奏 = 逐卡 SDF 节点 hash hosLh 域——hue 中心阻尼式 / luma 单边式直录（混合形态第十二例，独立 it 对账；**莱姆绿域限幅**——基色 R−B 77 族内最黄尾禁再外推）；透射域分档 v 路由三域三值第三例——canopy 单式取 fan 叶域 0.32 大而薄心形叶最高透端〔值域链族内最高〕〕）；T015.3 麦冬 41 例（40→41——**herb family 第三例·轻轨首例消费者 D46**：HerbShapeProfile 转正定稿纯消费第一例〔低出型葶高域/裸葶/纯总状三谱位 + 体量最小端〕+ 观果资产花不建模 + herb 族果卡线首例〔钴蓝果点统计卡〕+ 真钴蓝冠色行首键〔**族内蓝键登账——真钴蓝 B 主导**〕；快颤两卡种档〔uv.y 阈值 3.0 卡种域路由——fan 细线叶卡大摆幅多数位 0.012/9+5 体量最小端最高敏感档〔频率带 9-14 高于 iris 7-11〕∥ 苞片·果卡归并微摆 0.003/6+3〕；变奏 = 逐卡 SDF 节点 hash ophLh 域——hue 中心阻尼式 / luma 单边式直录（混合形态第十一例，独立 it 对账；**深绿域收窄摆幅**）；透射域分档 v 路由——canopy 单式取 fan 叶域 0.28 草质薄叶透·深绿荫生端微收〔iris/hem 0.30 同判微降档〕）；T015.2 萱草 40 例（39→40——**herb family 第二例**·地被/草本族第二成员：HerbShapeProfile 转正定稿承重例〔高出型葶高域/裸葶/强下弯三谱位〕+ 漏斗花被管花型第十二式 + 橙红花冠色行首键〔**族内橙红键登账**〕；快颤三档嵌套 mix 第二例〔uv.y 域 3.0/7.0 卡种域路由——fan 叶卡大摆幅多数位 0.042/6+4 大体量草本档 ∥ 苞片卡 0.005/5+3 ∥ 花卡 0.007/11+5〕；变奏 = 逐卡 SDF 节点 hash hemLh 域——hue 中心阻尼式 / luma 单边式直录（混合形态第十例，独立 it 对账）；透射三域三值第二例——canopy 单式取 fan 叶域 0.30 草质薄叶高透端〔iris 同判〕）；T015.1 鸢尾 39 例（38→39——**herb family 首例**·地被/草本族首成员：草本株型首证〔叶扇丛+花葶——扇形放射叶序第四态〕+ 花卡跨域承接首证〔朵级 10cm 真比例花卡·垂瓣/旗瓣双层异姿态〕；快颤三档嵌套 mix〔uv.y 域 3.0/7.0 卡种域路由三档——fan 叶卡大摆幅多数位 0.026/7+4 草本档 ∥ 葶系统卡 0.010/6+3 ∥ 花卡 0.0045/13+6，**草本三档首例**〕；变奏 = 逐卡 SDF 节点 hash iriLh 域——hue 中心阻尼式 / luma 单边式直录（混合形态第九例，独立 it 对账）；透射三域三值首例——canopy 单式取 fan 叶域 0.30 草质薄叶高透端）
    for (const id of BROADLEAF_CANOPY_MATERIAL_ASSET_IDS) {
      const set = createBroadleafCanopyMaterials(id);
      expect(set.materials, `${id} 应两材质成套`).toHaveLength(2);
      expect(set.materials[0]).toBe(set.trunkMaterial);
      expect(set.materials[1]).toBe(set.cardMaterial);
      expect(set.trunkMaterial.side, `${id} 干柱应 FrontSide`).toBe(THREE.FrontSide);
      expect(set.cardMaterial.side, `${id} 冠卡应 DoubleSide（水平法线双面读向）`).toBe(THREE.DoubleSide);
    }
    expect(() => createBroadleafCanopyMaterials('asset_unknown')).toThrow(/无此树种接入/);
  });

  it('材质表与几何面接入表同 47 树种同序（assetId 粒度派生对齐——T015.1 iris / T015.2 hemerocallis / T015.3 ophiopogon / T015.4 hosta / T015.5 zephyranthes / T015.6 hylotelephium / T015.7 miscanthus / T015.8 coreopsis / T015.9 cosmos 表尾〔coreopsis 同科第二成员后 herb 九键〕）', () => {
    expect([...BROADLEAF_CANOPY_MATERIAL_ASSET_IDS]).toEqual([...BROADLEAF_CANOPY_ASSET_IDS]);
  });

  it('customProgramCacheKey 44 树种 × 3 角色两两互异', () => {
    const keys = new Set<string>();
    for (const id of BROADLEAF_CANOPY_MATERIAL_ASSET_IDS) {
      const set = createBroadleafCanopyMaterials(id);
      for (const m of [set.trunkMaterial, set.cardMaterial, set.depthMaterial]) {
        const key = m.customProgramCacheKey!();
        expect(keys.has(key), `键应互异: ${key}`).toBe(false);
        keys.add(key);
      }
    }
    expect(keys.size).toBe(141); // 47 树种 × 3 角色（T014.1 冬青卫矛 27 例 78→81；T014.2 海桐 28 例 81→84；T014.3 珊瑚树 29 例 84→87；T014.4 南天竹 30 例 87→90；T014.5 木槿 31 例 90→93；T014.6 月季 32 例 93→96；T014.7 杜鹃 33 例 96→99；T014.8 山茶 34 例 99→102；T014.9 紫荆 35 例 102→105；T014.10 栀子 36 例 105→108；T014.11 紫丁香 37 例 108→111；T014.12 夹竹桃 38 例 111→114；T015.1 鸢尾 39 例 114→117——herb family 首例；T015.2 萱草 40 例 117→120——herb family 第二例；T015.3 麦冬 41 例 120→123——herb family 第三例·轻轨首例消费者〔观果资产 + 真钴蓝冠色行〕；T015.4 玉簪 42 例 123→126——herb family 第四例·轻轨常轨第二例〔白花夜开盛花 + crownBlossom 白花键第二例〕；T015.5 葱兰 43 例 126→129——herb family 第五例·轻轨常轨第三例〔白花第二例 + crownBlossom 白花键第三例 + 单葶单花端〕；T015.6 八宝 44 例 129→132——herb family 第六例·轻轨常轨第四例·八宝属首例〔景天科项目新科 + 茎生体构型族内首例 + 冷粉花色轴族内首例第六位 + 花型第十五式花点版统计卡 + scapeClosesAtAlt 例外行族首例〕；T015.7 芒草 45 例 132→135——herb family 第七例·轻轨常轨第五例·芒属首例〔禾本科项目新科第七位 + 穗轴形态语言族内首例·花型第十六式 + 禾草双层株型首次显式 + 银白穗色轴族内首例第七位 + scapeClosesAtAlt 标准型回归〕；T015.8 金鸡菊 46 例 135→138——herb family 第八例·轻轨常轨第六例·金鸡菊属首例〔菊科 Asteraceae 项目新科第八位 + 头状花序形态语言族内首例·花型第十七式「头状双域卡」 + 细葶多头高出株型 + 黄花色轴 herb 首例第八位 + crownBlossom 金黄花冠键 herb 首例登账 + scapeClosesAtAlt 标准型连续第二例〕；T015.9 波斯菊 47 例 138→141——herb family 第九例·轻轨常轨第七例·秋英属首例〔菊科同科第二成员 + 头状双域卡第二消费者 + 茎生体第二成员〔scapeClosesAtAlt false 例外行第二例·双层管语义〕+ 二回羽裂叶族内裂叶首例 + 粉白 population 色轴第九位〕〕）
  });
});

// ── 受光模型非 unlit（§6.4：MeshStandardMaterial 族 + T018 envMap / intensity 共享域）──

describe('受光模型（非 unlit / T018 域联动）', () => {
  it('冠卡与干柱均 MeshStandardMaterial 族；envMap / envMapIntensity 零 override（scene 级共享域）；emissive 恒黑；metalness 0', () => {
    for (const id of BROADLEAF_CANOPY_MATERIAL_ASSET_IDS) {
      const set = createBroadleafCanopyMaterials(id);
      for (const m of [set.trunkMaterial, set.cardMaterial]) {
        expect(m instanceof THREE.MeshStandardMaterial, `${id} 应 MeshStandardMaterial 族（lambert + IBL 受光）`).toBe(true);
        expect(m.envMap, `${id} 不应私有 envMap（共享 scene.environment T018 域）`).toBeNull();
        expect(m.envMapIntensity, `${id} 不应 override envMapIntensity（scene.environmentIntensity 共享域）`).toBe(1);
        expect(m.emissive!.getHex(), `${id} emissive 应恒黑（无假发光 unlit 形态）`).toBe(0x000000);
        expect(m.metalness, `${id} 介电质`).toBe(0);
      }
    }
  });
});

// ── 风动消费（uTime / aSeed / aBend / aLeafRand + 共享 uTime 对象）──

describe('风动消费', () => {
  it('注入 GLSL 消费 uTime·aSeed·aBend（快颤相位 = hash(aSeed + aLeafRand)）；成套三材质共享同一 uTime 对象（影 pass 同帧）', () => {
    const id = 'asset_tree_3a';
    const set = createBroadleafCanopyMaterials(id);
    const card = inject(set.cardMaterial);
    const trunk = inject(set.trunkMaterial);
    const depth = inject(set.depthMaterial);
    for (const [name, s] of [['card', card], ['trunk', trunk], ['depth', depth]] as const) {
      expect(s.vertexShader, `${name} 应消费 uTime`).toContain('uTime *');
      expect(s.vertexShader, `${name} 应消费 aSeed`).toMatch(/aSeed \* [\d.]+/);
      expect(s.vertexShader, `${name} 应消费 aBend`).toMatch(/aBend \* [\d.]+/);
      expect(s.vertexShader, `${name} 快颤相位应 = hash(aSeed + aLeafRand)`).toContain('(aSeed + aLeafRand)');
      expect(s.uniforms.uTime, `${name} shader.uniforms.uTime 应存在`).toBeDefined();
    }
    // 材质级 uniforms（TimeUniformService 扫描面）
    const cardU = (set.cardMaterial as unknown as { uniforms?: Record<string, { value: number }> }).uniforms;
    const trunkU = (set.trunkMaterial as unknown as { uniforms?: Record<string, { value: number }> }).uniforms;
    expect(cardU?.uTime, '冠卡应挂材质级 uniforms.uTime（服务扫描面）').toBeDefined();
    expect(trunkU?.uTime, '干柱应挂材质级 uniforms.uTime（服务扫描面）').toBeDefined();
    expect(cardU!.uTime).toBe(trunkU!.uTime);
    expect(cardU!.uTime).toBe(card.uniforms.uTime);
    expect(cardU!.uTime).toBe(depth.uniforms.uTime); // 深度程序绑同一对象——服务写主材质即影 pass 同帧
  });
});

// ── 风相位一致 drift-lock（§6.3 断言面：canopy 参数表 ↔ species 材质真实注入 GLSL 逐数对账）──

describe('风相位一致 drift-lock（与高中低档同公式同常数）', () => {
  it('43 树种风动 10 常数逐数对账 species 叶材质注入 GLSL；aSeed=0 相位数值直接复核（0=0 同相；cedrus sway 槽 = 成分① tier——三成分退化映射，成分③ leader 近景身份不入槽记档于物种行注释；metasequoia/juniperus/bungeana/kaizuka 两成分直录两槽——无顶梢成分无需退化映射；yedoensis/persica/cerasifera/mume/spectabilis/micromalus/lagerstroemia/osmanthus 花木族两档 mix 形态按 FLUTTER_TIER 取档；euonymus 逐卡相位 hash 分档取多数档〔\w+Tier 泛化分支〕；pittosporum/viburnum/nandina/hibiscus/rosa/rhododendron/camellia/cercis/gardenia/syringa/nerium uv.y 域卡种路由取多数档〔\w+ 泛化分支——pitIsFlower/vibIsFlower/nanIsFruit/hibIsFlower/rosIsFlower/rhoIsFlower/camIsFlower/cerIsFlower/gardIsFlower/syrIsFlower/nerIsFlower 命中，T014.2–T014.12〕；**iris uv.y 域卡种路由三档嵌套 mix 取多数档〔T015.1 草本三档首例——iriIsFlower/iriIsScapeCard 双域开关 mix(mix(fan, 葶系统, ·), 花卡, ·)：tier 0 = fan 叶卡 0.026/7+4 多数位〔registry 取档裁定——herb canopy 读丛簇绿、花点远读归 crownBlossom 色行非风动档〕∥ 葶系统卡 0.010/6+3 ∥ 花卡 0.0045/13+6；另两档差 ≤21.5mm/≤6 rad/s @canopy 观距亚像素不可辨——nerium 同款取舍记档〕；**ophiopogon uv.y 阈值 3.0 两卡种档 mix 取多数档〔T015.3 草本两卡种档首例——ophIsAboveLeaf 域开关：tier 0 = fan 细线叶卡 0.012/9+5 多数位〔频率带 9-14 高于 iris 7-11——细长比 100-300 最高敏感候选〕∥ 苞片·果卡归并微摆档 0.003/6+3〔裁定 9 两卡种归并——iris/hem 三档的 herb 最简端〕；另档差 ≤9mm/≤3 rad/s @canopy 观距亚像素不可辨——nerium/iris 同款取舍记档〕；**hosta uv.y 域卡种路由三档嵌套 mix 取多数档〔T015.4 草本三档第三例——hosIsFlower/hosIsScapeCard 双域开关：tier 0 = fan 宽卵大卡大摆幅 0.048/5+5 面积主导位〔**面积主载续例**——fan 叶卡 16 ⊂ 卡面 106 ≈ 15% 卡数非多数，但 16 真比例大卡 0.33-0.65m 面积 ≫ 40 小苞 + 40 花——herb 前三例卡数多数位的面积等效读向第二例；registry 取档裁定同判——herb canopy 读丛簇绿、白花层远读归 crownBlossom 色行非风动档〕∥ 葶系统卡 0.005/5+3 ∥ 花卡 0.006/8+5；另两档差 ≤42mm/≤5 rad/s @canopy 观距亚像素不可辨——nerium/iris 同款取舍记档〕；**zephyranthes uv.y 域卡种路由三档嵌套 mix 取多数档〔T015.5 草本三档第四例——zepIsFlower/zepIsScapeCard 双域开关：tier 0 = fan 肉质细线叶卡摆幅下探档 0.008/9+4 多数位〔25 卡 ⊂ 37 卡数多数位——**肉质 fleshy 厚叶刚度下探：幅值 ≤8mm vs oph ≤12mm 族内最低端**；registry 取档裁定同判第五例——herb canopy 读丛簇绿、白花层远读归 crownBlossom 色行非风动档〕∥ 总苞卡 0.003/6+3 ∥ 花卡 0.004/7+4；另两档差 ≤5mm/≤3 rad/s @canopy 观距亚像素不可辨——nerium/iris 同款取舍记档〕；**hylotelephium uv.y 阈值 7.0 两卡种档 mix 取多数档〔T015.6 草本两档第二例——fan 缺位无第三卡种的单阈值两档：hyIsFlower 域开关：tier 0 = 茎生叶肉质厚叶卡摆幅下探档 0.006/7+4 多数位〔48 卡 ⊂ 卡面 208 卡数多数——**景天科 succulent 科级多肉刚度下探：幅值 ≤6mm vs zeph ≤8mm 的厚叶再下探** + 频率带 7-11 厚叶质量增大频带下移〔iris 剑叶档同带〕；registry 取档裁定同判第六例——herb canopy 读密叶柱绿灰、冷粉序冠层远读归 crownBlossom 色行非风动档〕∥ 花点统计卡微摆 0.004/6+3〔序面小件随动——oph 苞·果归并档同带〕；另档差 ≤2mm/≤4 rad/s @canopy 观距亚像素不可辨——nerium/iris 同款取舍记档〕）', () => {
    for (const id of BROADLEAF_CANOPY_MATERIAL_ASSET_IDS) {
      const tier = FLUTTER_TIER[id] ?? 0; // 两档 mix 形态取档（花木族 default 卡相——yedoensis/persica 花档 / cerasifera 叶档）
      const speciesWind = windOf(inject(SPECIES_LEAF[id]!()).vertexShader, tier);
      const canopyWind = windOf(inject(createBroadleafCanopyMaterials(id).cardMaterial).vertexShader, tier);
      const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.wind;
      expect(canopyWind.phaseK, `${id} 相位 K`).toBe(table.swayPhaseK);
      expect(canopyWind.phaseC, `${id} 相位 C`).toBe(table.swayPhaseC);
      expect(canopyWind.heightScale, `${id} 高度尺度`).toBe(table.heightScale);
      expect(canopyWind.swayAmp, `${id} 缓摆幅度`).toBe(table.swayAmplitude);
      expect(canopyWind.swayFreq, `${id} 缓摆频率`).toBe(table.swayFrequency);
      expect(canopyWind.flutterK, `${id} 快颤相位 K`).toBe(table.flutterPhaseK);
      expect(canopyWind.flutterC, `${id} 快颤相位 C`).toBe(table.flutterPhaseC);
      expect(canopyWind.flutterAmp, `${id} 快颤幅度`).toBe(table.flutterAmplitude);
      expect(canopyWind.flutterF0, `${id} 快颤频率基值`).toBe(table.flutterFrequencyBase);
      expect(canopyWind.flutterFSpan, `${id} 快颤频率跨度`).toBe(table.flutterFrequencySpan);
      // 对账 species
      expect(canopyWind.phaseK, `${id} 相位 K 应与 species 一致`).toBe(speciesWind.phaseK);
      expect(canopyWind.phaseC, `${id} 相位 C 应与 species 一致`).toBe(speciesWind.phaseC);
      expect(canopyWind.heightScale, `${id} 高度尺度应与 species 一致`).toBe(speciesWind.heightScale);
      expect(canopyWind.swayAmp, `${id} 缓摆幅度应与 species 一致`).toBe(speciesWind.swayAmp);
      expect(canopyWind.swayFreq, `${id} 缓摆频率应与 species 一致`).toBe(speciesWind.swayFreq);
      expect(canopyWind.flutterK, `${id} 快颤相位 K 应与 species 一致`).toBe(speciesWind.flutterK);
      expect(canopyWind.flutterC, `${id} 快颤相位 C 应与 species 一致`).toBe(speciesWind.flutterC);
      expect(canopyWind.flutterAmp, `${id} 快颤幅度应与 species 一致`).toBe(speciesWind.flutterAmp);
      expect(canopyWind.flutterF0, `${id} 快颤频率基值应与 species 一致`).toBe(speciesWind.flutterF0);
      expect(canopyWind.flutterFSpan, `${id} 快颤频率跨度应与 species 一致`).toBe(speciesWind.flutterFSpan);
      // 0=0 同相数值复核：aSeed 缺省 0 时相位 = fract(sin(C)·43758.5453)，两边常数相等即逐位相等
      const phase0 = (c: number): number => {
        const v = Math.sin(c) * 43758.5453;
        return v - Math.floor(v);
      };
      expect(phase0(canopyWind.phaseC), `${id} aSeed=0 相位应与 species 逐位相等`).toBe(phase0(speciesWind.phaseC));
    }
  });

  it('hue·luma·transVar 散列常数与透射色 / 峰值逐数对账 species 叶材质（共享簇逐位同 tint / 透光变奏）', () => {
    for (const id of BROADLEAF_CANOPY_MATERIAL_ASSET_IDS) {
      if (id === 'asset_shrub_euonymus' || id === 'asset_shrub_pittosporum' || id === 'asset_shrub_viburnum' || id === 'asset_shrub_nandina' || id === 'asset_shrub_hibiscus' || id === 'asset_shrub_rosa' || id === 'asset_shrub_rhododendron' || id === 'asset_shrub_camellia' || id === 'asset_shrub_cercis' || id === 'asset_shrub_gardenia' || id === 'asset_shrub_syringa' || id === 'asset_shrub_nerium' || id === 'asset_herb_iris' || id === 'asset_herb_hemerocallis' || id === 'asset_herb_ophiopogon' || id === 'asset_herb_hosta' || id === 'asset_herb_zephyranthes' || id === 'asset_herb_hylotelephium' || id === 'asset_herb_miscanthus' || id === 'asset_herb_coreopsis' || id === 'asset_herb_cosmos') continue; // T014.1–T014.12 灌木族十二例 + T015.1 iris / T015.2 hemerocallis / T015.3 ophiopogon / T015.4 hosta / T015.5 zephyranthes / T015.6 hylotelephium / T015.7 miscanthus / T015.8 coreopsis / T015.9 cosmos 草本九例：变奏 = 逐对/逐叶/逐节/逐小叶/逐卡 SDF 节点 hash（euoLh/pitLh/vibLh/nanLh/hibLh/rosLh/rhoLh/camLh/cerLh/gardLh/syrLh/nerLh/iriLh/hemLh/ophLh/hosLh/zepLh/hyLh/misLh/corLh/cosLh 域）——generic hueOf/luma 形态不匹配，独立 it 对账（见下二十一 it）
      const species = inject(SPECIES_LEAF[id]!());
      const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
      const sHue = hueOf(species.fragmentShader, `${id} species hue`);
      const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
      expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(sHue.k);
      expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(sHue.c);
      expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(sHue.cold);
      expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(sHue.warm);
      const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
      expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
      expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
      const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
      expect(hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`), `${id} luma 应与 species 一致`).toEqual(hash4Of(luma, species.fragmentShader, `${id} species luma`));
      const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
      expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
      const trans = /outgoingLight \+= vec3\(([^)]*)\) \* directionalLights\[0\]\.color[\s\S]*?\* ([\d.]+);/;
      const sT = trans.exec(species.fragmentShader);
      const cT = trans.exec(canopy.fragmentShader);
      expect(sT, `${id} species 应有透射项`).toBeTruthy();
      expect(cT, `${id} canopy 应有透射项`).toBeTruthy();
      expect(parseNums(cT![1]!), `${id} 透射色应与 species 一致`).toEqual(parseNums(sT![1]!));
      expect(Number(cT![2]), `${id} 透射峰值应与 species 一致`).toBe(Number(sT![2]));
    }
  });

  it('T014.1 灌木族首例变奏分支：euonymus species 叶变奏 = 逐对 SDF 节点 hash 中心阻尼式（euoLh 域）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同 conifer sway 耦合系数 1.2→1.4 位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 与 luma 中心阻尼式 → 单边式分布恒等换算（base = center − span/2）逐数对账；transVar/trans 本就是 vLeafRand 单边式直对', () => {
    const id = 'asset_shrub_euonymus';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), euoHueT)——euoHueT = 0.5 + (fract(euoLh·K + C) − 0.5)·1.0
    //（default 卡 varK = 1.0 → 中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), euoHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(euoLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\) \* 1\.0/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（euoHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.98 + (fract(euoLh·K + C) − 0.5)·0.10·1.0（中心 0.98）→
    // canopy 单边式 base + span·fract ∈ [base, base+span) 分布恒等换算 base = 0.98 − 0.05 = 0.93
    const sLuma = /Luma = ([\d.]+) \+ \(fract\(euoLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\) \* ([\d.]+)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（中心阻尼式）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应 = center − span/2（分布恒等换算）`).toBeCloseTo(Number(sLuma![1]!) - Number(sLuma![4]!) / 2, 10);
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（EUO_TRANSLUCENCY）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值（EUO_TRANSLUCENCY 四卡同体）
    const trans = /outgoingLight \+= vec3\(([^)]*)\) \* directionalLights\[0\]\.color[\s\S]*?\* ([\d.]+);/;
    const sT = trans.exec(species.fragmentShader);
    const cT = trans.exec(canopy.fragmentShader);
    expect(sT, `${id} species 应有透射项`).toBeTruthy();
    expect(cT, `${id} canopy 应有透射项`).toBeTruthy();
    expect(parseNums(cT![1]!), `${id} 透射色应与 species 一致`).toEqual(parseNums(sT![1]!));
    expect(Number(cT![2]), `${id} 透射峰值应与 species 一致`).toBe(Number(sT![2]));
    expect(parseNums(cT![1]!), `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(Number(cT![2]), `${id} 表透射峰值一致`).toBe(table.transPeak);
  });
  it('T014.4 灌木族第四例变奏分支：nandina species 叶变奏 = 逐小叶 SDF 节点 hash 中心阻尼式（nanLh 域——euonymus/pittosporum/viburnum 同型第四例）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同前三例/conifer sway 耦合系数位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 与 luma 中心阻尼式 → 单边式分布恒等换算（base = center − span/2）逐数对账；transVar/trans 本就是 vLeafRand 单边式直对', () => {
    const id = 'asset_shrub_nandina';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), nanHueT)——nanHueT = 0.5 + (fract(nanLh·K + C) − 0.5)
    //（中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等；冷端 (0.95,1.00,1.07)
    // 蓝绿向 = NC State bluish-green 张力端的弱混相消费〔Spec Unknown ⑨分置〕）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), nanHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(nanLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\)/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（nanHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.98 + (fract(nanLh·K + C) − 0.5)·0.10（中心 0.98）→
    // canopy 单边式 base + span·fract ∈ [base, base+span) 分布恒等换算 base = 0.98 − 0.05 = 0.93
    const sLuma = /Luma = ([\d.]+) \+ \(fract\(nanLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\) \* ([\d.]+)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（中心阻尼式）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应 = center − span/2（分布恒等换算）`).toBeCloseTo(Number(sLuma![1]!) - Number(sLuma![4]!) / 2, 10);
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（NAN_TRANSLUCENCY_LEAF）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值（NAN_TRANSLUCENCY_LEAF 0.24 薄革质独立值——值域链 euonymus 0.205 < viburnum 0.208 < ligustrum = pittosporum 0.21 < osmanthus 0.215 < nandina 0.24：「薄革质/weakly leathery」介于革质厚叶带与纸质间）
    const trans = /outgoingLight \+= vec3\(([^)]*)\) \* directionalLights\[0\]\.color[\s\S]*?\* ([\d.]+);/;
    const sT = trans.exec(species.fragmentShader);
    const cT = trans.exec(canopy.fragmentShader);
    expect(sT, `${id} species 应有透射项`).toBeTruthy();
    expect(cT, `${id} canopy 应有透射项`).toBeTruthy();
    expect(parseNums(cT![1]!), `${id} 透射色应与 species 一致`).toEqual(parseNums(sT![1]!));
    expect(Number(cT![2]), `${id} 透射峰值应与 species 一致`).toBe(Number(sT![2]));
    expect(parseNums(cT![1]!), `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(Number(cT![2]), `${id} 表透射峰值一致`).toBe(table.transPeak);
  });

  it('T014.5 灌木族第五例变奏分支：hibiscus species 叶变奏 = 逐叶 SDF 节点 hash（hibLh 域——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态**，vs 前四例全中心阻尼式：species 侧 hibLuma 本就是 0.92 + 0.14·fract 单边式，无分布恒等换算）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同前四例/conifer sway 耦合系数位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 中心阻尼式对账 + luma 单边式四元组直对；transVar/trans vLeafRand 单边式直对（**透射项取叶域分支**——花域 0.19 纸质瓣透差分不进 canopy 单式，双分支中按叶透光色 (0.52, 0.87, 0.36) 择支）', () => {
    const id = 'asset_shrub_hibiscus';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), hibHueT)——hibHueT = 0.5 + (fract(hibLh·K + C) − 0.5)
    //（中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等；暖端 (1.06,1.04,0.90)
    // 黄绿向——盛夏浓绿一致性弱摆幅 ≤10% 的暖端上探 vs 前四例 (1.05,1.03,0.92)）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), hibHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(hibLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\)/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（hibHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.92 + 0.14·fract(hibLh·K + C)（**单边式直录**——canopy 同式
    // 换 vLeafRand 随机源，四元组直对无换算；vs 前四例 0.98 中心阻尼式的分布恒等换算）
    const sLuma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(hibLh \* ([\d.]+) \+ ([\d.]+)\)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（hibLh 单边式）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应与 species 同式同值（单边式直录——无换算）`).toBe(Number(sLuma![1]!));
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（HIB_TRANSLUCENCY 叶域分支）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值：species 透射**双分支**（花域 0.19 纸质瓣透暖白紫 (0.97, 0.90, 0.95) ∥
    // 叶域 0.33 纸质叶带上沿绿黄 (0.52, 0.87, 0.36)）——canopy 单式 = 叶域多数档，
    // 按叶透光色择支对账（花域差分不进 canopy 单式——记档取舍同快颤多数档）
    const transAll = /outgoingLight \+= vec3\(([^)]*)\) \* directionalLights\[0\]\.color[\s\S]*?\* ([\d.]+);/g;
    const speciesTrans = [...species.fragmentShader.matchAll(transAll)];
    const canopyTrans = [...canopy.fragmentShader.matchAll(transAll)];
    expect(speciesTrans.length, `${id} species 应有透射双分支（花/叶 v 域）`).toBe(2);
    expect(canopyTrans.length, `${id} canopy 应有透射单项（叶域多数档）`).toBe(1);
    const leafColor = table.transColor.join(', ');
    const sLeaf = speciesTrans.find((m) => m[1] === leafColor);
    expect(sLeaf, `${id} species 叶域透射分支应存在（透光色 ${leafColor}）`).toBeTruthy();
    expect(parseNums(canopyTrans[0]![1]!), `${id} 透射色应与 species 叶域分支一致`).toEqual(parseNums(sLeaf![1]!));
    expect(Number(canopyTrans[0]![2]), `${id} 透射峰值应与 species 叶域分支一致`).toBe(Number(sLeaf![2]!));
    expect(parseNums(canopyTrans[0]![1]!), `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(Number(canopyTrans[0]![2]), `${id} 表透射峰值一致`).toBe(table.transPeak);
  });

  it('T015.4 草本族第四例变奏分支：hosta species 叶变奏 = 逐卡 SDF 节点 hash（hosLh 域——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态第十二例**，iris/hemerocallis/ophiopogon 链沿承：species 侧 hosLuma 本就是 0.94 + 0.12·fract 单边式，无分布恒等换算——0.94–1.06 带为**亮绿-莱姆绿域稳态亮带**〔oph 0.92–1.02 深绿收窄带的亮端对位〕）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同前十五例/conifer sway 耦合系数位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 中心阻尼式对账 + luma 单边式四元组直对；transVar/trans vLeafRand 单边式直对（**透射项域分档 v 路由第四例**——HOS_TRANSLUCENCY 花域 0.16 蜡质薄瓣微透〔暖白透光色——gardenia 同款〕∥ 葶系统卡 0.24 草质 ∥ fan 叶域 0.32 大而薄心形叶最高透〔值域链 syringa 0.192 < nandina 0.24 < oph 0.28 < iris 0.30 = hem 0.30 < 本例 0.32——族内最大叶面积的薄叶高透端；**莱姆绿透光色 (0.72, 0.92, 0.24)**〕；canopy 单式取 fan 叶域值 = 面积主导位〔fan 叶卡 16 ⊂ 卡面 106 ≈ 15% 卡数非多数——16 真比例宽卵大卡 0.33-0.65m 面积 ≫ 40 小苞 + 40 花的**面积主载续例**，iris/hem/oph 卡数多数位的面积等效读向〕，三行择支第三行直对）', () => {
    const id = 'asset_herb_hosta';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), hosHueT)——hosHueT = 0.5 + (fract(hosLh·K + C) − 0.5)
    //（中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等；冷端
    // (0.96,1.00,1.04)/暖端 (1.03,1.01,0.97)——两端钳绿轴·**莱姆绿域限幅**〔暖端
    // R−B 上探 ≤ +6%——基色 R−B = 77 族内最黄尾，变奏禁再外推黄端的 lime-green
    // 直读域内限幅；vs iris 暖端 +14% / hem +6% 的限幅档〕）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), hosHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(hosLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\)/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（hosHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.94 + 0.12·fract(hosLh·K + C)（**单边式直录第十二例——canopy 同式
    // 换 vLeafRand 随机源，四元组直对无换算**；0.94–1.06 带 = 亮绿-莱姆绿域稳态亮带）
    const sLuma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(hosLh \* ([\d.]+) \+ ([\d.]+)\)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（hosLh 单边式）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应与 species 同式同值（单边式直录——无换算）`).toBe(Number(sLuma![1]!));
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（HOS_TRANSLUCENCY 共用变奏源）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值：species 透射域分档 v 路由第四例（花域 0.16 蜡质薄瓣微透 → 葶系统卡
    // 0.24 草质 → fan 叶域 0.32 大而薄心形叶最高透——三行域分立），canopy 单式取 fan 叶域值
    //（面积主导位——16 真比例宽卵大卡的面积主载续例）= 第三行择支
    const transAll = /outgoingLight \+= vec3\(([^)]*)\) \* directionalLights\[0\]\.color[\s\S]*?\* ([\d.]+);/g;
    const speciesTrans = [...species.fragmentShader.matchAll(transAll)];
    const canopyTrans = [...canopy.fragmentShader.matchAll(transAll)];
    expect(speciesTrans.length, `${id} species 应有透射三项（域分档 v 路由第四例）`).toBe(3);
    expect(canopyTrans.length, `${id} canopy 应有透射单项（fan 叶域面积主导位）`).toBe(1);
    expect(parseNums(canopyTrans[0]![1]!), `${id} 透射色应与 species fan 叶域一致`).toEqual(parseNums(speciesTrans[2]![1]!));
    expect(Number(canopyTrans[0]![2]), `${id} 透射峰值应与 species fan 叶域一致`).toBe(Number(speciesTrans[2]![2]!));
    expect(parseNums(canopyTrans[0]![1]!), `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(Number(canopyTrans[0]![2]), `${id} 表透射峰值一致`).toBe(table.transPeak);
  });
  it('T015.5 草本族第五例变奏分支：zephyranthes species 叶变奏 = 逐卡 SDF 节点 hash（zepLh 域——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态第十三例**，iris/hemerocallis/ophiopogon/hosta 链沿承：species 侧 zepLuma 本就是 0.94 + 0.10·fract 单边式，无分布恒等换算——0.94–1.04 带为**亮绿域稳态亮带**〔hosta 0.94–1.06 莱姆亮带的微收对位——肉质厚叶高饱和绿的变奏域收窄〕）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同前十六例/conifer sway 耦合系数位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 中心阻尼式对账 + luma 单边式四元组直对；transVar/trans vLeafRand 单边式直对（**透射项域分档 v 路由第五例**——ZEPH_TRANSLUCENCY 花域 0.18 白瓣微透〔中性偏暖白透光色——「Silvery white」无蜡质直句的中位档〕∥ 总苞卡 0.24 膜质草透〔族同值〕∥ fan 叶域 0.26 肉质厚叶透〔值域链 camellia 0.18 < nerium 0.185 < syringa 0.192 < nandina 0.24 < 本例 0.26 < oph 0.28 < iris 0.30 = hem 0.30 < hosta 0.32——**fleshy 厚壁组织散射的厚叶微降档**：厚于草质薄叶、薄于革质；**亮绿透光色 (0.56, 0.88, 0.30)**〕；canopy 单式取 fan 叶域值 = 多数位〔fan 叶卡 25 ⊂ 卡面 37 卡数多数——iris/hem/oph 卡数多数位的面积等效读向，hosta 面积主载端的反对位回归〕，三行择支第三行直对）', () => {
    const id = 'asset_herb_zephyranthes';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), zepHueT)——zepHueT = 0.5 + (fract(zepLh·K + C) − 0.5)
    //（中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等；冷端
    // (0.96,1.00,1.04)/暖端 (1.02,1.01,0.98)——两端钳绿轴·**亮绿域禁黄绿外推限幅**〔暖端
    // R−B 上探 ≤ +4%——基色 G−R = 102 族内绿通道主导最强，族内最黄尾已归 hosta，变奏
    // 禁再外推黄端的亮绿域内限幅；vs iris 暖端 +14% / hem +6% / hosta +6% 的限幅档〕）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), zepHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(zepLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\)/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（zepHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.94 + 0.10·fract(zepLh·K + C)（**单边式直录第十三例——canopy 同式
    // 换 vLeafRand 随机源，四元组直对无换算**；0.94–1.04 带 = 亮绿域稳态亮带微收档）
    const sLuma = /zepLuma = ([\d.]+) \+ ([\d.]+) \* fract\(zepLh \* ([\d.]+) \+ ([\d.]+)\)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（zepLh 单边式——锚定 zepLuma 全名：总苞域 zepILuma 同式行不匹配）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应与 species 同式同值（单边式直录——无换算）`).toBe(Number(sLuma![1]!));
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（ZEPH_TRANSLUCENCY 共用变奏源）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值：species 透射域分档 v 路由第五例（花域 0.18 白瓣微透 → 总苞卡
    // 0.24 膜质草透 → fan 叶域 0.26 肉质厚叶透——三行域分立），canopy 单式取 fan 叶域值
    //（多数位——25 真比例细线叶卡的卡数多数）= 第三行择支
    const transAll = /outgoingLight \+= vec3\(([^)]*)\) \* directionalLights\[0\]\.color[\s\S]*?\* ([\d.]+);/g;
    const speciesTrans = [...species.fragmentShader.matchAll(transAll)];
    const canopyTrans = [...canopy.fragmentShader.matchAll(transAll)];
    expect(speciesTrans.length, `${id} species 应有透射三项（域分档 v 路由第五例）`).toBe(3);
    expect(canopyTrans.length, `${id} canopy 应有透射单项（fan 叶域多数位）`).toBe(1);
    expect(parseNums(canopyTrans[0]![1]!), `${id} 透射色应与 species fan 叶域一致`).toEqual(parseNums(speciesTrans[2]![1]!));
    expect(Number(canopyTrans[0]![2]), `${id} 透射峰值应与 species fan 叶域一致`).toBe(Number(speciesTrans[2]![2]!));
    expect(parseNums(canopyTrans[0]![1]!), `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(Number(canopyTrans[0]![2]), `${id} 表透射峰值一致`).toBe(table.transPeak);
  });
  it('T015.6 草本族第六例变奏分支：hylotelephium species 叶变奏 = 逐卡 SDF 节点 hash（hyLh 域——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态第十四例**，iris/hemerocallis/ophiopogon/hosta/zephyranthes 链沿承：species 侧 hyLuma 本就是 0.94 + 0.10·fract 单边式，无分布恒等换算——0.94–1.04 带为**灰绿蜡被域稳态亮带**〔zeph 同值带宽——肉质厚叶高饱和绿的变奏域收窄沿承〕）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同前十七例/conifer sway 耦合系数位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 中心阻尼式对账 + luma 单边式四元组直对；transVar/trans vLeafRand 单边式直对（**透射项域分档 v 路由第六例**——HYL_TRANSLUCENCY_DEFAULT 花点域 0.16 花瓣薄组织微透〔冷粉透光色 (1.00, 0.92, 0.96)——瓣 5-6mm 薄组织非蜡质冷粉的「微透」瓣缘微亮弱档〕∥ 茎生叶域 0.22 景天科多肉厚壁散射〔值域链 camellia 0.18 < nerium 0.185 < syringa 0.192 < **本例 0.22 多肉厚壁散射** < nandina 0.24 < zeph 0.26 < oph 0.28 < iris 0.30 = hem 0.30 < hosta 0.32——厚于草质薄叶、薄于革质的科级多肉档〕；**茎管 0.20 归 scape 材质独立注入**〔茎生体变体首例透射含管——canopy 材质零管域行〕；canopy 单式取茎生叶域值 = 多数位〔茎生叶卡 48 ⊂ 卡面 208 卡数多数——iris/hem/oph/zeph 卡数多数位沿承〕，双分支中按叶透峰值 0.22 择支）', () => {
    const id = 'asset_herb_hylotelephium';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), hyHueT)——hyHueT = 0.5 + (fract(hyLh·K + C) − 0.5)
    //（中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等；冷端
    // (0.97,1.00,1.05)/暖端 (1.01,1.01,0.99)——两端钳绿轴·**灰绿蜡被域禁黄绿外推最严
    // 限幅档**〔暖端 R−B 上探 ≤ +2%——基色 R−B = −14 族内首个 B 通道抬升叶绿端（蓝绿
    // 蜡被第六绿），变奏禁再外推黄端的灰绿域内限幅；vs zeph 暖端 +4% / hem +6% /
    // iris +14% 的收窄谱〕）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), hyHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(hyLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\)/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（hyHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.94 + 0.10·fract(hyLh·K + C)（**单边式直录第十四例——canopy 同式
    // 换 vLeafRand 随机源，四元组直对无换算**；0.94–1.04 带 = 灰绿中亮域稳态亮带）
    const sLuma = /hyLuma = ([\d.]+) \+ ([\d.]+) \* fract\(hyLh \* ([\d.]+) \+ ([\d.]+)\)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（hyLh 单边式——锚定 hyLuma 全名防误配）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应与 species 同式同值（单边式直录——无换算）`).toBe(Number(sLuma![1]!));
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（HYL_TRANSLUCENCY 共用变奏源）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值：species 透射域分档 v 路由第六例（花点域 0.16 花瓣薄组织微透 →
    // 茎生叶域 0.22 多肉厚壁散射——双分支域分立；茎管 0.20 归 scape 材质不在此），
    // canopy 单式取茎生叶域值（多数位——48 真比例长圆叶卡的卡数多数）= 按叶透峰值 0.22 择支
    const transAll = /outgoingLight \+= vec3\(([^)]*)\) \* directionalLights\[0\]\.color[\s\S]*?\* ([\d.]+);/g;
    const speciesTrans = [...species.fragmentShader.matchAll(transAll)];
    const canopyTrans = [...canopy.fragmentShader.matchAll(transAll)];
    expect(speciesTrans.length, `${id} species 应有透射双分支（花点/茎生叶 v 域——茎管 0.20 归 scape 材质）`).toBe(2);
    expect(canopyTrans.length, `${id} canopy 应有透射单项（茎生叶域多数位）`).toBe(1);
    const sLeaf = speciesTrans.find((m) => Number(m[2]) === table.transPeak);
    expect(sLeaf, `${id} species 茎生叶域透射分支应存在（透射峰值 ${table.transPeak}）`).toBeTruthy();
    expect(parseNums(canopyTrans[0]![1]!), `${id} 透射色应与 species 茎生叶域一致`).toEqual(parseNums(sLeaf![1]!));
    expect(Number(canopyTrans[0]![2]), `${id} 透射峰值应与 species 茎生叶域一致`).toBe(Number(sLeaf![2]!));
    expect(parseNums(canopyTrans[0]![1]!), `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(Number(canopyTrans[0]![2]), `${id} 表透射峰值一致`).toBe(table.transPeak);
  });
  it('T015.7 草本族第七例变奏分支：miscanthus species 叶变奏 = 逐卡 SDF 节点 hash（misLh 域——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态第十五例**，iris—hylotelephium 链沿承：species 侧 misLuma 本就是 0.95 + 0.10·fract 单边式，无分布恒等换算——0.95–1.05 带为**中绿-灰绿带粉霜域稳态亮带**）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同前十八例/conifer sway 耦合系数位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 中心阻尼式对账 + luma 单边式四元组直对；transVar/trans vLeafRand 单边式直对（**透射项域分档 v 路由第七例**——MISC_TRANSLUCENCY_DEFAULT 穗面卡域 0.36 丝毛高透〔**族内新高**——基盘丝状毛半透明穗面观感·银白暖透光色 (1.00, 0.95, 0.87)——hosta 0.32 大薄叶后上探的 0.34-0.40 候选带中值〕∥ fan 叶域 0.29 禾草叶中透〔值域链 … < zeph 0.26 < oph 0.28 < **本例 0.29 草质薄叶** < iris 0.30 = hem 0.30 < hosta 0.32 < 穗面 0.36——细长薄叶草质带 + 灰绿透光色 (0.60, 0.88, 0.34)〕；**秆管 0.12 低透归 scape 材质独立注入**〔透射三域管域第二例——hyl 0.20 首例后；厚壁实心粗秆 FOC solid 直证的长光程端〕；canopy 单式取 fan 叶域值 = 多数位〔fan 叶卡 96 ⊂ 卡面 102 卡数多数——iris—hyl 沿承第七例〕，双分支中按叶透峰值 0.29 择支）', () => {
    const id = 'asset_herb_miscanthus';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), misHueT)——misHueT = 0.5 + (fract(misLh·K + C) − 0.5)
    //（中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等；冷端
    // (0.98,1.00,1.04)/暖端 (1.01,1.00,0.98)——两端钳绿轴·**中绿-灰绿带粉霜域禁黄绿外推**
    // 〔暖端 R−B 上探 ≤ +3%——基色 R−B = +18 第八绿灰绿端，变奏禁再外推黄端的域内
    // 限幅；族内最黄尾已归 hosta/iris〕；**穗面卡色域双端钳**〔粉紫端禁漂红紫饱和 +
    // 银白端禁漂冷灰——穗面色变奏纯 luma ±7% 单边式零 hue 载波，3b MISC_PLUME_COLOR 记档〕）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), misHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(misLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\)/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（misHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.95 + 0.10·fract(misLh·K + C)（**单边式直录第十五例——canopy 同式
    // 换 vLeafRand 随机源，四元组直对无换算**；0.95–1.05 带 = 中绿-灰绿中亮域稳态亮带）
    const sLuma = /misLuma = ([\d.]+) \+ ([\d.]+) \* fract\(misLh \* ([\d.]+) \+ ([\d.]+)\)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（misLh 单边式——锚定 misLuma 全名防误配）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应与 species 同式同值（单边式直录——无换算）`).toBe(Number(sLuma![1]!));
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（MISC_TRANSLUCENCY 共用变奏源）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值：species 透射域分档 v 路由第七例（穗面卡域 0.36 丝毛高透族内新高 →
    // fan 叶域 0.29 禾草中透——双分支域分立；秆管 0.12 归 scape 材质不在此），
    // canopy 单式取 fan 叶域值（多数位——96 真比例长带状禾草叶卡的卡数多数）= 按叶透峰值 0.29 择支
    const transAll = /outgoingLight \+= vec3\(([^)]*)\) \* directionalLights\[0\]\.color[\s\S]*?\* ([\d.]+);/g;
    const speciesTrans = [...species.fragmentShader.matchAll(transAll)];
    const canopyTrans = [...canopy.fragmentShader.matchAll(transAll)];
    expect(speciesTrans.length, `${id} species 应有透射双分支（穗面卡/fan 叶 v 域——秆管 0.12 归 scape 材质）`).toBe(2);
    expect(canopyTrans.length, `${id} canopy 应有透射单项（fan 叶域多数位）`).toBe(1);
    const sLeaf = speciesTrans.find((m) => Number(m[2]) === table.transPeak);
    expect(sLeaf, `${id} species fan 叶域透射分支应存在（透射峰值 ${table.transPeak}）`).toBeTruthy();
    expect(parseNums(canopyTrans[0]![1]!), `${id} 透射色应与 species fan 叶域一致`).toEqual(parseNums(sLeaf![1]!));
    expect(Number(canopyTrans[0]![2]), `${id} 透射峰值应与 species fan 叶域一致`).toBe(Number(sLeaf![2]!));
    expect(parseNums(canopyTrans[0]![1]!), `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(Number(canopyTrans[0]![2]), `${id} 表透射峰值一致`).toBe(table.transPeak);
  });
  it('T015.8 草本族第八例变奏分支：coreopsis species 叶变奏 = 逐卡 SDF 节点 hash（corLh 域——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态第十六例**，iris—miscanthus 链沿承：species 侧 corLuma 本就是 0.95 + 0.10·fract 单边式，无分布恒等换算——0.95–1.05 带为**中绿中亮域稳态亮带**〔第九绿 luma ≈128 中中亮端〕）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同前十九例/conifer sway 耦合系数位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 中心阻尼式对账 + luma 单边式四元组直对；transVar/trans vLeafRand 单边式直对（**透射项域分档 v 路由第七例**——COR_TRANSLUCENCY_DEFAULT 花卡域 0.23 舌片薄平中透〔薄平展舌片逆光暖金透 (1.00, 0.90, 0.44)——hyl 花瓣 0.16 与 zeph 叶 0.26 之间的舌片薄组织带 + 盘心/蕾态实心 0.10 双调制〕∥ 叶域〔fan + 茎生同叶组织〕0.26 草叶中透〔中绿透光色 (0.62, 0.88, 0.30)——**zeph 0.26 同值薄草叶带**〕；**茎管 0.12 低透归 scape 材质独立注入**〔透射三域管域第三例——hyl 0.20 / misc 0.12 后同值续例；细葶实心长光程端〕；canopy 单式取叶域值 = 面积/卡数主导位〔fan 叶卡 30 ⊂ 卡面 60 对半——iris—misc 沿承第八例〕，双分支中按叶透峰值 0.26 择支）', () => {
    const id = 'asset_herb_coreopsis';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), corHueT)——corHueT = 0.5 + (fract(corLh·K + C) − 0.5)
    //（中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等；冷端
    // (0.98,1.00,1.04)/暖端 (1.01,1.00,0.98)——两端钳绿轴·**中绿均衡域禁黄绿外推**
    // 〔暖端 R 抬升 ≤ +3%——基色 R−B = +24 微暖尾，misc 同值钳；变奏禁再外推黄端
    // 的域内限幅；族内最黄尾已归 hosta/iris〕）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), corHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(corLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\)/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（corHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.95 + 0.10·fract(corLh·K + C)（**单边式直录第十六例——canopy 同式
    // 换 vLeafRand 随机源，四元组直对无换算**；0.95–1.05 带 = 中绿中亮域稳态亮带）
    const sLuma = /corLuma = ([\d.]+) \+ ([\d.]+) \* fract\(corLh \* ([\d.]+) \+ ([\d.]+)\)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（corLh 单边式——锚定 corLuma 全名防误配）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应与 species 同式同值（单边式直录——无换算）`).toBe(Number(sLuma![1]!));
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（COR_TRANSLUCENCY 共用变奏源）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值：species 透射域分档 v 路由第七例（花卡域 0.23 舌片薄平中透 →
    // 叶域 0.26 草叶中透——双分支域分立；茎管 0.12 归 scape 材质不在此），
    // canopy 单式取叶域值（面积/卡数主导位——30 真比例披针-匙形长柄叶卡对半 + 叶域含茎生叶）= 按叶透峰值 0.26 择支。
    // **coreopsis 花卡分支尾 = mix(mix(0.23, 0.10, 盘域), 0.10, 蕾-开) 调制表达式**（非
    // misc/rose 族 `* 数字;` 字面尾——盘心实心/蕾态绿苞双低透调制的差分形态）⇒ 按
    // `outgoingLight += …;` 语句切分提取（首 vec3 = 透光色 / 字面尾 `* <num>` = 峰值，
    // 调制尾无字面峰值），分支计数 = 语句数
    const transStatement = /outgoingLight \+= (vec3\([^)]*\)[^;]+);/g;
    const parseTrans = (m: RegExpMatchArray) => ({
      color: parseNums(m[1]!.match(/vec3\(([^)]*)\)/)![1]!),
      peak: m[1]!.match(/\* ([\d.]+)\s*$/) ? Number(m[1]!.match(/\* ([\d.]+)\s*$/)![1]) : null,
    });
    const speciesStatements = [...species.fragmentShader.matchAll(transStatement)];
    const canopyStatements = [...canopy.fragmentShader.matchAll(transStatement)];
    expect(speciesStatements.length, `${id} species 应有透射双分支（花卡/叶 v 域——茎管 0.12 归 scape 材质）`).toBe(2);
    expect(canopyStatements.length, `${id} canopy 应有透射单项（叶域主导位）`).toBe(1);
    const speciesTrans = speciesStatements.map(parseTrans);
    const canopyTrans = canopyStatements.map(parseTrans);
    const sLeaf = speciesTrans.find((t) => t.peak === table.transPeak);
    expect(sLeaf, `${id} species 叶域透射分支应存在（透射峰值 ${table.transPeak}）`).toBeTruthy();
    expect(canopyTrans[0]!.color, `${id} 透射色应与 species 叶域一致`).toEqual(sLeaf!.color);
    expect(canopyTrans[0]!.peak, `${id} 透射峰值应与 species 叶域一致`).toBe(sLeaf!.peak);
    expect(canopyTrans[0]!.color, `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(canopyTrans[0]!.peak, `${id} 表透射峰值一致`).toBe(table.transPeak);
  });
  it('T015.9 草本族第九例变奏分支：cosmos species 叶变奏 = 逐卡 SDF 节点 hash（cosLh 域——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态第十七例**，iris—coreopsis 链沿承：species 侧 cosLuma 本就是 0.95 + 0.10·fract 单边式，无分布恒等换算——0.95–1.05 带为**中亮中低饱和丝裂灰绿域稳态亮带**〔第十绿 luma ≈133 中亮端——透空蕾丝与背景混色的灰化读向端〕）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同前二十例/conifer sway 耦合系数位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 中心阻尼式对账 + luma 单边式四元组直对；transVar/trans vLeafRand 单边式直对（**透射项域分档 v 路由第八例**——COS_TRANSLUCENCY_DEFAULT 花卡域 0.22 舌片薄平中透〔薄平展舌片逆光白粉透 (1.00, 0.93, 0.95)——coreopsis 0.23 暖金透的粉白端对位 + 盘心/蕾态实心 0.10 双调制〕∥ 茎生羽裂叶域 0.32 丝裂高透〔中绿透光色 (0.62, 0.88, 0.30)——**透空蕾丝逆光发亮读向**：misc 穗面 0.36 族内高位同量级带下段 + hosta 0.32 同值大薄叶带〔briefing 0.30+ 候选带——透空 alpha + 逆光蕾丝发亮〕〕；**茎管 0.12 低透归 scape 材质独立注入**〔透射三域管域第四例——hyl 0.20 / misc 0.12 / coreopsis 0.12 后同值续例；实心细茎长光程端〕；canopy 单式取茎生叶域值 = 面积/卡数主导位〔茎生叶卡 48 ⊂ 卡面 56 绝对多数——iris—coreopsis 沿承第九例〕，双分支中按叶透峰值 0.32 择支）', () => {
    const id = 'asset_herb_cosmos';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), cosHueT)——cosHueT = 0.5 + (fract(cosLh·K + C) − 0.5)
    //（中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等；冷端
    // (0.98,1.00,1.04)/暖端 (1.01,1.00,0.98)——两端钳绿轴·**中绿丝裂灰绿混相域禁黄绿外推**
    // 〔暖端 R 抬升 ≤ +3%——基色 R−B = +14 微暖尾，misc/coreopsis 同值钳；变奏禁再外推
    // 黄端的域内限幅；族内最黄尾已归 hosta/iris〕）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), cosHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(cosLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\)/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（cosHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.95 + 0.10·fract(cosLh·K + C)（**单边式直录第十七例——canopy 同式
    // 换 vLeafRand 随机源，四元组直对无换算**；0.95–1.05 带 = 丝裂灰绿域稳态亮带）
    const sLuma = /cosLuma = ([\d.]+) \+ ([\d.]+) \* fract\(cosLh \* ([\d.]+) \+ ([\d.]+)\)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（cosLh 单边式——锚定 cosLuma 全名防误配）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应与 species 同式同值（单边式直录——无换算）`).toBe(Number(sLuma![1]!));
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（COS_TRANSLUCENCY 共用变奏源）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值：species 透射域分档 v 路由第八例（花卡域 0.22 舌片薄平中透 →
    // 茎生叶域 0.32 丝裂高透——双分支域分立；茎管 0.12 归 scape 材质不在此），
    // canopy 单式取茎生叶域值（面积/卡数主导位——48 真比例整叶轮廓羽裂茎生叶卡绝对多数）
    // = 按叶透峰值 0.32 择支。
    // **cosmos 花卡分支尾 = mix(mix(0.22, 0.10, 盘域), 0.10, 蕾-开) 调制表达式**（coreopsis
    // 同款差分形态——盘心实心/蕾态绿苞双低透调制的 mix 调制尾非字面峰值）⇒ 按
    // `outgoingLight += …;` 语句切分提取（首 vec3 = 透光色 / 字面尾 `* <num>` = 峰值，
    // 调制尾无字面峰值），分支计数 = 语句数
    const transStatement = /outgoingLight \+= (vec3\([^)]*\)[^;]+);/g;
    const parseTrans = (m: RegExpMatchArray) => ({
      color: parseNums(m[1]!.match(/vec3\(([^)]*)\)/)![1]!),
      peak: m[1]!.match(/\* ([\d.]+)\s*$/) ? Number(m[1]!.match(/\* ([\d.]+)\s*$/)![1]) : null,
    });
    const speciesStatements = [...species.fragmentShader.matchAll(transStatement)];
    const canopyStatements = [...canopy.fragmentShader.matchAll(transStatement)];
    expect(speciesStatements.length, `${id} species 应有透射双分支（花卡/叶 v 域——茎管 0.12 归 scape 材质）`).toBe(2);
    expect(canopyStatements.length, `${id} canopy 应有透射单项（叶域主导位）`).toBe(1);
    const speciesTrans = speciesStatements.map(parseTrans);
    const canopyTrans = canopyStatements.map(parseTrans);
    const sLeaf = speciesTrans.find((t) => t.peak === table.transPeak);
    expect(sLeaf, `${id} species 叶域透射分支应存在（透射峰值 ${table.transPeak}）`).toBeTruthy();
    expect(canopyTrans[0]!.color, `${id} 透射色应与 species 叶域一致`).toEqual(sLeaf!.color);
    expect(canopyTrans[0]!.peak, `${id} 透射峰值应与 species 叶域一致`).toBe(sLeaf!.peak);
    expect(canopyTrans[0]!.color, `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(canopyTrans[0]!.peak, `${id} 表透射峰值一致`).toBe(table.transPeak);
  });
  it('T014.6 灌木族第六例变奏分支：rosa species 叶变奏 = 逐叶 SDF 节点 hash（rosLh 域——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态第二例**，hibiscus 同型：species 侧 rosLuma 本就是 0.93 + 0.13·fract 单边式，无分布恒等换算）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同前五例/conifer sway 耦合系数位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 中心阻尼式对账 + luma 单边式四元组直对；transVar/trans vLeafRand 单边式直对（**透射项取叶域分支**——花域 0.19 纸质瓣透差分不进 canopy 单式，双分支中按叶透峰值 0.27 择支）', () => {
    const id = 'asset_shrub_rosa';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), rosHueT)——rosHueT = 0.5 + (fract(rosLh·K + C) − 0.5)
    //（中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等；暖端 (1.06,1.04,0.91)
    // 黄绿向——hibiscus (1.06,1.04,0.90) 的 0.91 端微差分独立取值）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), rosHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(rosLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\)/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（rosHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.93 + 0.13·fract(rosLh·K + C)（**单边式直录——canopy 同式
    // 换 vLeafRand 随机源，四元组直对无换算；hibiscus 单边式第二例）
    const sLuma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(rosLh \* ([\d.]+) \+ ([\d.]+)\)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（rosLh 单边式）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应与 species 同式同值（单边式直录——无换算）`).toBe(Number(sLuma![1]!));
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（ROS_TRANSLUCENCY 叶域分支）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值：species 透射**双分支**（花域 0.19 纸质瓣透暖白粉 (0.97, 0.89, 0.91) ∥
    // 叶域 0.27 草本半光泽绿黄 (0.50, 0.86, 0.34)）——canopy 单式 = 叶域多数档，
    // 按叶透峰值 0.27 择支对账（花域差分不进 canopy 单式——记档取舍同快颤多数档）
    const transAll = /outgoingLight \+= vec3\(([^)]*)\) \* directionalLights\[0\]\.color[\s\S]*?\* ([\d.]+);/g;
    const speciesTrans = [...species.fragmentShader.matchAll(transAll)];
    const canopyTrans = [...canopy.fragmentShader.matchAll(transAll)];
    expect(speciesTrans.length, `${id} species 应有透射双分支（花/叶 v 域）`).toBe(2);
    expect(canopyTrans.length, `${id} canopy 应有透射单项（叶域多数档）`).toBe(1);
    const sLeaf = speciesTrans.find((m) => Number(m[2]) === table.transPeak);
    expect(sLeaf, `${id} species 叶域透射分支应存在（透射峰值 ${table.transPeak}）`).toBeTruthy();
    expect(parseNums(canopyTrans[0]![1]!), `${id} 透射色应与 species 叶域分支一致`).toEqual(parseNums(sLeaf![1]!));
    expect(Number(canopyTrans[0]![2]), `${id} 透射峰值应与 species 叶域分支一致`).toBe(Number(sLeaf![2]!));
    expect(parseNums(canopyTrans[0]![1]!), `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(Number(canopyTrans[0]![2]), `${id} 表透射峰值一致`).toBe(table.transPeak);
  });

  it('T014.7 灌木族第七例变奏分支：rhododendron species 叶变奏 = 逐叶 SDF 节点 hash（rhoLh 域——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态第三例**，hibiscus/rosa 同型：species 侧 rhoLuma 本就是 0.93 + 0.13·fract 单边式，无分布恒等换算）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同前六例/conifer sway 耦合系数位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 中心阻尼式对账 + luma 单边式四元组直对；transVar/trans vLeafRand 单边式直对（**透射项取叶域分支**——花域 0.20 纸质漏斗瓣透暖红白差分不进 canopy 单式，双分支中按叶透峰值 0.24 糙伏毛哑光端择支）', () => {
    const id = 'asset_shrub_rhododendron';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), rhoHueT)——rhoHueT = 0.5 + (fract(rhoLh·K + C) − 0.5)
    //（中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等；暖端 (1.06,1.04,0.91)
    // 黄绿向与 rosa 同值——hibiscus (…,0.90) 三端各自分立）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), rhoHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(rhoLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\)/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（rhoHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.93 + 0.13·fract(rhoLh·K + C)（**单边式直录第三例——canopy 同式
    // 换 vLeafRand 随机源，四元组直对无换算）
    const sLuma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(rhoLh \* ([\d.]+) \+ ([\d.]+)\)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（rhoLh 单边式）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应与 species 同式同值（单边式直录——无换算）`).toBe(Number(sLuma![1]!));
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（RHO_TRANSLUCENCY 叶域分支）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值：species 透射**双分支**（花域 0.20 纸质漏斗瓣透暖红白 (1.00, 0.85, 0.82) ∥
    // 叶域 0.24 糙伏毛哑光绿黄 (0.50, 0.85, 0.35)）——canopy 单式 = 叶域多数档，
    // 按叶透峰值 0.24 择支对账（花域差分不进 canopy 单式——记档取舍同快颤多数档）
    const transAll = /outgoingLight \+= vec3\(([^)]*)\) \* directionalLights\[0\]\.color[\s\S]*?\* ([\d.]+);/g;
    const speciesTrans = [...species.fragmentShader.matchAll(transAll)];
    const canopyTrans = [...canopy.fragmentShader.matchAll(transAll)];
    expect(speciesTrans.length, `${id} species 应有透射双分支（花/叶 v 域）`).toBe(2);
    expect(canopyTrans.length, `${id} canopy 应有透射单项（叶域多数档）`).toBe(1);
    const sLeaf = speciesTrans.find((m) => Number(m[2]) === table.transPeak);
    expect(sLeaf, `${id} species 叶域透射分支应存在（透射峰值 ${table.transPeak}）`).toBeTruthy();
    expect(parseNums(canopyTrans[0]![1]!), `${id} 透射色应与 species 叶域分支一致`).toEqual(parseNums(sLeaf![1]!));
    expect(Number(canopyTrans[0]![2]), `${id} 透射峰值应与 species 叶域分支一致`).toBe(Number(sLeaf![2]!));
    expect(parseNums(canopyTrans[0]![1]!), `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(Number(canopyTrans[0]![2]), `${id} 表透射峰值一致`).toBe(table.transPeak);
  });

  it('T014.8 灌木族第八例变奏分支：camellia species 叶变奏 = 逐叶 SDF 节点 hash（camLh 域——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态第四例**，hibiscus/rosa/rhododendron 同型：species 侧 camLuma 本就是 0.93 + 0.13·fract 单边式，无分布恒等换算）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同前七例/conifer sway 耦合系数位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 中心阻尼式对账 + luma 单边式四元组直对；transVar/trans vLeafRand 单边式直对（**透射项取叶域分支**——花域 0.22 厚瓣透暖红白差分不进 canopy 单式，双分支中按叶透峰值 0.18 厚革质最低透端择支）', () => {
    const id = 'asset_shrub_camellia';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), camHueT)——camHueT = 0.5 + (fract(camLh·K + C) − 0.5)
    //（中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等；暖端 (1.06,1.04,0.91)
    // 黄绿向与 rosa/rhododendron 同值——hibiscus (…,0.90) 三端各自分立）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), camHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(camLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\)/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（camHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.93 + 0.13·fract(camLh·K + C)（**单边式直录第四例——canopy 同式
    // 换 vLeafRand 随机源，四元组直对无换算**）
    const sLuma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(camLh \* ([\d.]+) \+ ([\d.]+)\)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（camLh 单边式）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应与 species 同式同值（单边式直录——无换算）`).toBe(Number(sLuma![1]!));
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（CAM_TRANSLUCENCY 叶域分支）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值：species 透射**双分支**（花域 0.22 厚瓣透暖红白 (1.00, 0.84, 0.82) ∥
    // 叶域 0.18 厚革质最低透端绿黄 (0.48, 0.82, 0.33)）——canopy 单式 = 叶域多数档，
    // 按叶透峰值 0.18 择支对账（花域差分不进 canopy 单式——记档取舍同快颤多数档）
    const transAll = /outgoingLight \+= vec3\(([^)]*)\) \* directionalLights\[0\]\.color[\s\S]*?\* ([\d.]+);/g;
    const speciesTrans = [...species.fragmentShader.matchAll(transAll)];
    const canopyTrans = [...canopy.fragmentShader.matchAll(transAll)];
    expect(speciesTrans.length, `${id} species 应有透射双分支（花/叶 v 域）`).toBe(2);
    expect(canopyTrans.length, `${id} canopy 应有透射单项（叶域多数档）`).toBe(1);
    const sLeaf = speciesTrans.find((m) => Number(m[2]) === table.transPeak);
    expect(sLeaf, `${id} species 叶域透射分支应存在（透射峰值 ${table.transPeak}）`).toBeTruthy();
    expect(parseNums(canopyTrans[0]![1]!), `${id} 透射色应与 species 叶域分支一致`).toEqual(parseNums(sLeaf![1]!));
    expect(Number(canopyTrans[0]![2]), `${id} 透射峰值应与 species 叶域分支一致`).toBe(Number(sLeaf![2]!));
    expect(parseNums(canopyTrans[0]![1]!), `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(Number(canopyTrans[0]![2]), `${id} 表透射峰值一致`).toBe(table.transPeak);
  });

  it('T014.9 灌木族第九例变奏分支：cercis species 叶变奏 = 逐叶 SDF 节点 hash（cerLh 域——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态第五例**，camellia 链沿承：species 侧 cerLuma 本就是 0.93 + 0.13·fract 单边式，无分布恒等换算）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同前八例/conifer sway 耦合系数位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 中心阻尼式对账 + luma 单边式四元组直对；transVar/trans vLeafRand 单边式直对（**透射项取叶域分支**——花束域 0.20 纸质瓣透紫红暖差分不进 canopy 单式，双分支中按叶透峰值 0.26 纸质高透端择支）', () => {
    const id = 'asset_shrub_cercis';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), cerHueT)——cerHueT = 0.5 + (fract(cerLh·K + C) − 0.5)
    //（中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等；暖端 (1.06,1.04,0.91)
    // 黄绿向与 rosa/rhododendron/camellia 同值链——hibiscus (…,0.90) 三端各自分立）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), cerHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(cerLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\)/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（cerHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.93 + 0.13·fract(cerLh·K + C)（**单边式直录第五例——canopy 同式
    // 换 vLeafRand 随机源，四元组直对无换算**）
    const sLuma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(cerLh \* ([\d.]+) \+ ([\d.]+)\)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（cerLh 单边式）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应与 species 同式同值（单边式直录——无换算）`).toBe(Number(sLuma![1]!));
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（CER_TRANSLUCENCY 叶域分支）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值：species 透射**双分支**（花束域 0.20 纸质瓣透紫红暖 (0.96, 0.62, 0.72) ∥
    // 叶域 0.26 纸质高透端绿黄 (0.48, 0.82, 0.33)）——canopy 单式 = 叶域，
    // 按叶透峰值 0.26 择支对账（花束域差分不进 canopy 单式——记档取舍同快颤多数档）
    const transAll = /outgoingLight \+= vec3\(([^)]*)\) \* directionalLights\[0\]\.color[\s\S]*?\* ([\d.]+);/g;
    const speciesTrans = [...species.fragmentShader.matchAll(transAll)];
    const canopyTrans = [...canopy.fragmentShader.matchAll(transAll)];
    expect(speciesTrans.length, `${id} species 应有透射双分支（花束/叶 v 域）`).toBe(2);
    expect(canopyTrans.length, `${id} canopy 应有透射单项（叶域）`).toBe(1);
    const cerLeafTrans = speciesTrans.find((m) => Number(m[2]) === table.transPeak);
    expect(cerLeafTrans, `${id} species 叶域透射分支应存在（透射峰值 ${table.transPeak}）`).toBeTruthy();
    expect(parseNums(canopyTrans[0]![1]!), `${id} 透射色应与 species 叶域分支一致`).toEqual(parseNums(cerLeafTrans![1]!));
    expect(Number(canopyTrans[0]![2]), `${id} 透射峰值应与 species 叶域分支一致`).toBe(Number(cerLeafTrans![2]!));
    expect(parseNums(canopyTrans[0]![1]!), `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(Number(canopyTrans[0]![2]), `${id} 表透射峰值一致`).toBe(table.transPeak);
  });

  it('T014.10 灌木族第十例变奏分支：gardenia species 叶变奏 = 逐对 SDF 节点 hash（gardLh 域——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态第六例**，camellia/cercis 链沿承：species 侧 gardLuma 本就是 0.93 + 0.13·fract 单边式，无分布恒等换算）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同前九例/conifer sway 耦合系数位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 中心阻尼式对账 + luma 单边式四元组直对；transVar/trans vLeafRand 单边式直对（**透射项取叶域分支**——花域 0.20 蜡质白瓣透暖白差分不进 canopy 单式，双分支中按叶透峰值 0.19 革质低透端择支）', () => {
    const id = 'asset_shrub_gardenia';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), gardHueT)——gardHueT = 0.5 + (fract(gardLh·K + C) − 0.5)
    //（中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等；暖端 (1.06,1.04,0.91)
    // 黄绿向与 rosa/rhododendron/camellia/cercis 同值链——hibiscus (…,0.90) 三端各自分立）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), gardHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(gardLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\)/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（gardHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.93 + 0.13·fract(gardLh·K + C)（**单边式直录第六例——canopy 同式
    // 换 vLeafRand 随机源，四元组直对无换算**）
    const sLuma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(gardLh \* ([\d.]+) \+ ([\d.]+)\)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（gardLh 单边式）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应与 species 同式同值（单边式直录——无换算）`).toBe(Number(sLuma![1]!));
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（GARD_TRANSLUCENCY 叶域分支）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值：species 透射**双分支**（花域 0.20 蜡质白瓣透暖白 (1.00, 0.96, 0.88) ∥
    // 叶域 0.19 革质低透端绿黄 (0.48, 0.82, 0.33)）——canopy 单式 = 叶域，
    // 按叶透峰值 0.19 择支对账（花域差分不进 canopy 单式——记档取舍同快颤多数档）
    const transAll = /outgoingLight \+= vec3\(([^)]*)\) \* directionalLights\[0\]\.color[\s\S]*?\* ([\d.]+);/g;
    const speciesTrans = [...species.fragmentShader.matchAll(transAll)];
    const canopyTrans = [...canopy.fragmentShader.matchAll(transAll)];
    expect(speciesTrans.length, `${id} species 应有透射双分支（花/叶 v 域）`).toBe(2);
    expect(canopyTrans.length, `${id} canopy 应有透射单项（叶域）`).toBe(1);
    const gardLeafTrans = speciesTrans.find((m) => Number(m[2]) === table.transPeak);
    expect(gardLeafTrans, `${id} species 叶域透射分支应存在（透射峰值 ${table.transPeak}）`).toBeTruthy();
    expect(parseNums(canopyTrans[0]![1]!), `${id} 透射色应与 species 叶域分支一致`).toEqual(parseNums(gardLeafTrans![1]!));
    expect(Number(canopyTrans[0]![2]), `${id} 透射峰值应与 species 叶域分支一致`).toBe(Number(gardLeafTrans![2]!));
    expect(parseNums(canopyTrans[0]![1]!), `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(Number(canopyTrans[0]![2]), `${id} 表透射峰值一致`).toBe(table.transPeak);
  });

  it('T014.11 灌木族第十一例变奏分支：syringa species 叶变奏 = 逐对 SDF 节点 hash（syrLh 域——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态第七例**，camellia/cercis/gardenia 链沿承：species 侧 syrLuma 本就是 0.94 + 0.16·fract 单边式，无分布恒等换算——嫩绿新叶亮端上带 0.94–1.10）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同前十例/conifer sway 耦合系数位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 中心阻尼式对账 + luma 单边式四元组直对；transVar/trans vLeafRand 单边式直对（**透射项单分支**——SYR_TRANSLUCENCY 叶域 0.192 革质-厚纸质低透端〔值域链 gardenia 0.19 < 本例 0.192 < euonymus 0.205〕；花域零透射〔淡紫瓣中高反射——viburnum 花域同判〕⇒ 域门控 if (vUv.y < 3.0) 内单项，canopy 单式同值直对无择支）', () => {
    const id = 'asset_shrub_syringa';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), syrHueT)——syrHueT = 0.5 + (fract(syrLh·K + C) − 0.5)
    //（中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等；暖端
    // (1.07,1.05,0.90) 亮端黄绿偏置〔hab1「新叶嫩绿同展」——嫩叶读向〕）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), syrHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(syrLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\)/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（syrHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.94 + 0.16·fract(syrLh·K + C)（**单边式直录第七例——canopy 同式
    // 换 vLeafRand 随机源，四元组直对无换算**；0.94–1.10 上带 = 嫩绿新叶同展统计亮端）
    const sLuma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(syrLh \* ([\d.]+) \+ ([\d.]+)\)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（syrLh 单边式）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应与 species 同式同值（单边式直录——无换算）`).toBe(Number(sLuma![1]!));
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（SYR_TRANSLUCENCY 叶域）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值：species 透射**单分支**（叶域 0.192——花域零透射 = 域门控外无第二
    // 项，vs gardenia 双分支择支的差分）；canopy 单式同值直对
    const transAll = /outgoingLight \+= vec3\(([^)]*)\) \* directionalLights\[0\]\.color[\s\S]*?\* ([\d.]+);/g;
    const speciesTrans = [...species.fragmentShader.matchAll(transAll)];
    const canopyTrans = [...canopy.fragmentShader.matchAll(transAll)];
    expect(speciesTrans.length, `${id} species 应有透射单项（叶域门控内）`).toBe(1);
    expect(canopyTrans.length, `${id} canopy 应有透射单项（叶域）`).toBe(1);
    expect(parseNums(canopyTrans[0]![1]!), `${id} 透射色应与 species 一致`).toEqual(parseNums(speciesTrans[0]![1]!));
    expect(Number(canopyTrans[0]![2]), `${id} 透射峰值应与 species 一致`).toBe(Number(speciesTrans[0]![2]!));
    expect(parseNums(canopyTrans[0]![1]!), `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(Number(canopyTrans[0]![2]), `${id} 表透射峰值一致`).toBe(table.transPeak);
  });

  it('T014.12 灌木族第十二例变奏分支：nerium species 叶变奏 = 逐节 SDF 节点 hash（nerLh 域——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态第八例**，camellia/cercis/gardenia/syringa 链沿承：species 侧 nerLuma 本就是 0.93 + 0.14·fract 单边式，无分布恒等换算——0.93–1.07 带为常绿叶幕稳态亮带）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同前十一例/conifer sway 耦合系数位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 中心阻尼式对账 + luma 单边式四元组直对；transVar/trans vLeafRand 单边式直对（**透射项单分支**——NER_TRANSLUCENCY 叶域 0.185 革质低透端〔值域链 camellia 0.18 < 本例 0.185 < syringa 0.192——「革质」FOC/NC State 低透带独立值〕；花卡域零透射〔红粉瓣致密——vUv.y < 3.0 域门控〕⇒ 域门控 if (vUv.y < 3.0) 内单项，canopy 单式同值直对无择支）', () => {
    const id = 'asset_shrub_nerium';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), nerHueT)——nerHueT = 0.5 + (fract(nerLh·K + C) − 0.5)
    //（中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等；暖端
    // (1.06,1.04,0.91) 黄绿偏置——常绿叶幕稳态域）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), nerHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(nerLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\)/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（nerHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.93 + 0.14·fract(nerLh·K + C)（**单边式直录第八例——canopy 同式
    // 换 vLeafRand 随机源，四元组直对无换算**；0.93–1.07 带 = 常绿叶幕稳态亮带）
    const sLuma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(nerLh \* ([\d.]+) \+ ([\d.]+)\)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（nerLh 单边式）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应与 species 同式同值（单边式直录——无换算）`).toBe(Number(sLuma![1]!));
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（NER_TRANSLUCENCY 叶域）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值：species 透射**单分支**（叶域 0.185——花卡域零透射 = 域门控外无第二
    // 项，vs gardenia 双分支择支的差分）；canopy 单式同值直对
    const transAll = /outgoingLight \+= vec3\(([^)]*)\) \* directionalLights\[0\]\.color[\s\S]*?\* ([\d.]+);/g;
    const speciesTrans = [...species.fragmentShader.matchAll(transAll)];
    const canopyTrans = [...canopy.fragmentShader.matchAll(transAll)];
    expect(speciesTrans.length, `${id} species 应有透射单项（叶域门控内）`).toBe(1);
    expect(canopyTrans.length, `${id} canopy 应有透射单项（叶域）`).toBe(1);
    expect(parseNums(canopyTrans[0]![1]!), `${id} 透射色应与 species 一致`).toEqual(parseNums(speciesTrans[0]![1]!));
    expect(Number(canopyTrans[0]![2]), `${id} 透射峰值应与 species 一致`).toBe(Number(speciesTrans[0]![2]!));
    expect(parseNums(canopyTrans[0]![1]!), `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(Number(canopyTrans[0]![2]), `${id} 表透射峰值一致`).toBe(table.transPeak);
  });

  it('T015.1 草本族首例变奏分支：iris species 叶变奏 = 逐卡 SDF 节点 hash（iriLh 域——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态第九例**，camellia/cercis/gardenia/syringa/nerium 链沿承：species 侧 iriLuma 本就是 0.94 + 0.12·fract 单边式，无分布恒等换算——0.94–1.06 带为黄绿叶扇稳态亮带）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同前十二例/conifer sway 耦合系数位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 中心阻尼式对账 + luma 单边式四元组直对；transVar/trans vLeafRand 单边式直对（**透射项三域三值首例**——IRI_TRANSLUCENCY 花域 0.12 蓝紫薄瓣微透 ∥ 葶系统卡 0.26 草质 ∥ fan 叶域 0.30 草质薄叶高透端〔值域链首破 0.2 档——「草质薄叶」FOC/NC State 高透带草本首值〕；canopy 单式取 fan 叶域值 = 多数位〔fan 叶卡面 70 ⊂ 卡面 142 ≈ 49%——体量主体〕，三行择支第三行直对）', () => {
    const id = 'asset_herb_iris';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), iriHueT)——iriHueT = 0.5 + (fract(iriLh·K + C) − 0.5)
    //（中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等；冷端
    // (0.96,1.00,1.04)/暖端 (1.06,1.03,0.92)——黄绿叶扇稳态域）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), iriHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(iriLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\)/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（iriHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.94 + 0.12·fract(iriLh·K + C)（**单边式直录第九例——canopy 同式
    // 换 vLeafRand 随机源，四元组直对无换算**；0.94–1.06 带 = 黄绿叶扇稳态亮带）
    const sLuma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(iriLh \* ([\d.]+) \+ ([\d.]+)\)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（iriLh 单边式）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应与 species 同式同值（单边式直录——无换算）`).toBe(Number(sLuma![1]!));
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（IRI_TRANSLUCENCY 共用变奏源）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值：species 透射**三域三值首例**（花域 0.12 蓝紫微透 → 葶系统卡 0.26 草质
    // → fan 叶域 0.30 高透——三行域分立），canopy 单式取 fan 叶域值（多数位）= 第三行择支
    const transAll = /outgoingLight \+= vec3\(([^)]*)\) \* directionalLights\[0\]\.color[\s\S]*?\* ([\d.]+);/g;
    const speciesTrans = [...species.fragmentShader.matchAll(transAll)];
    const canopyTrans = [...canopy.fragmentShader.matchAll(transAll)];
    expect(speciesTrans.length, `${id} species 应有透射三项（三域三值首例）`).toBe(3);
    expect(canopyTrans.length, `${id} canopy 应有透射单项（fan 叶域多数位）`).toBe(1);
    expect(parseNums(canopyTrans[0]![1]!), `${id} 透射色应与 species fan 叶域一致`).toEqual(parseNums(speciesTrans[2]![1]!));
    expect(Number(canopyTrans[0]![2]), `${id} 透射峰值应与 species fan 叶域一致`).toBe(Number(speciesTrans[2]![2]!));
    expect(parseNums(canopyTrans[0]![1]!), `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(Number(canopyTrans[0]![2]), `${id} 表透射峰值一致`).toBe(table.transPeak);
  });

  it('T015.2 草本族第二例变奏分支：hemerocallis species 叶变奏 = 逐卡 SDF 节点 hash（hemLh 域——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态第十例**，iris iriLh 链沿承：species 侧 hemLuma 本就是 0.94 + 0.12·fract 单边式，无分布恒等换算——0.94–1.06 带为亮绿叶扇稳态亮带）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同前十三例/conifer sway 耦合系数位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 中心阻尼式对账 + luma 单边式四元组直对；transVar/trans vLeafRand 单边式直对（**透射项三域三值第二例**——HEM_TRANSLUCENCY 花域 0.12 橙红薄瓣微透 ∥ 苞片卡 0.24 草质 ∥ fan 叶域 0.30 草质薄叶高透端〔iris 同判同值带——「草质薄叶」高透带草本第二例〕；canopy 单式取 fan 叶域值 = 多数位〔fan 叶卡面 63 ⊂ 卡面 135 ≈ 47%——体量主体，iris 同判第二例〕，三行择支第三行直对）', () => {
    const id = 'asset_herb_hemerocallis';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), hemHueT)——hemHueT = 0.5 + (fract(hemLh·K + C) − 0.5)
    //（中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等；冷端
    // (0.95,1.00,1.05)/暖端 (1.03,1.02,0.97)——两端钳绿轴的亮绿叶扇稳态域〔vs iris 暖端
    // 黄绿上探 +14%——bright-green 双源直读的更绿端锁定〕）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), hemHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(hemLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\)/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（hemHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.94 + 0.12·fract(hemLh·K + C)（**单边式直录第十例——canopy 同式
    // 换 vLeafRand 随机源，四元组直对无换算**；0.94–1.06 带 = 亮绿叶扇稳态亮带）
    const sLuma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(hemLh \* ([\d.]+) \+ ([\d.]+)\)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（hemLh 单边式）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应与 species 同式同值（单边式直录——无换算）`).toBe(Number(sLuma![1]!));
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（HEM_TRANSLUCENCY 共用变奏源）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值：species 透射三域三值第二例（花域 0.12 橙红微透 → 苞片卡 0.24 草质
    // → fan 叶域 0.30 高透——三行域分立），canopy 单式取 fan 叶域值（多数位）= 第三行择支
    const transAll = /outgoingLight \+= vec3\(([^)]*)\) \* directionalLights\[0\]\.color[\s\S]*?\* ([\d.]+);/g;
    const speciesTrans = [...species.fragmentShader.matchAll(transAll)];
    const canopyTrans = [...canopy.fragmentShader.matchAll(transAll)];
    expect(speciesTrans.length, `${id} species 应有透射三项（三域三值第二例）`).toBe(3);
    expect(canopyTrans.length, `${id} canopy 应有透射单项（fan 叶域多数位）`).toBe(1);
    expect(parseNums(canopyTrans[0]![1]!), `${id} 透射色应与 species fan 叶域一致`).toEqual(parseNums(speciesTrans[2]![1]!));
    expect(Number(canopyTrans[0]![2]), `${id} 透射峰值应与 species fan 叶域一致`).toBe(Number(speciesTrans[2]![2]!));
    expect(parseNums(canopyTrans[0]![1]!), `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(Number(canopyTrans[0]![2]), `${id} 表透射峰值一致`).toBe(table.transPeak);
  });

  it('T015.3 草本族第三例变奏分支：ophiopogon species 叶变奏 = 逐卡 SDF 节点 hash（ophLh 域——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态第十一例**，iris/hemerocallis 链沿承：species 侧 ophLuma 本就是 0.92 + 0.10·fract 单边式，无分布恒等换算——0.92–1.02 带为**深绿荫生域收窄稳态带**〔vs iris/hem 0.94–1.06 亮绿带——深绿域变奏幅度记档裁量：暗端下探 +2% 荫生层次读向〕）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同前十四例/conifer sway 耦合系数位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 中心阻尼式对账 + luma 单边式四元组直对；transVar/trans vLeafRand 单边式直对（**透射项域分档 v 路由第三例——两卡种归并档语义〔裁定 9〕**——OPH_TRANSLUCENCY 果域 0.10 浆果汁液微透〔钴蓝透光色〕∥ 葶系统卡 0.24 草质 ∥ fan 叶域 0.28 草质薄叶透·深绿荫生端微收〔iris/hem 0.30 同判微降——密丛毯读向：深绿叶色素更浓〕；canopy 单式取 fan 叶域值 = 多数位〔fan 叶卡面 80 ⊂ 卡面 140 ≈ 57%——体量主体，iris/hem 同判第三例〕，三行择支第三行直对）', () => {
    const id = 'asset_herb_ophiopogon';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), ophHueT)——ophHueT = 0.5 + (fract(ophLh·K + C) − 0.5)
    //（中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等；冷端
    // (0.96,1.00,1.04)/暖端 (1.02,1.02,0.98)——两端钳绿轴·深绿荫生域收窄摆幅〔暖端
    // R−B 上探 ≤ +4% 禁黄绿——vs hem 暖端 +6% 的收窄档；iris 黄绿端整类 absence〕）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), ophHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(ophLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\)/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（ophHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.92 + 0.10·fract(ophLh·K + C)（**单边式直录第十一例——canopy 同式
    // 换 vLeafRand 随机源，四元组直对无换算**；0.92–1.02 带 = 深绿荫生域收窄稳态带）
    const sLuma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(ophLh \* ([\d.]+) \+ ([\d.]+)\)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（ophLh 单边式）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应与 species 同式同值（单边式直录——无换算）`).toBe(Number(sLuma![1]!));
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（OPH_TRANSLUCENCY 共用变奏源）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值：species 透射域分档 v 路由第三例（果域 0.10 浆果微透 → 葶系统卡
    // 0.24 草质 → fan 叶域 0.28 薄叶透——三行域分立），canopy 单式取 fan 叶域值
    //（多数位）= 第三行择支
    const transAll = /outgoingLight \+= vec3\(([^)]*)\) \* directionalLights\[0\]\.color[\s\S]*?\* ([\d.]+);/g;
    const speciesTrans = [...species.fragmentShader.matchAll(transAll)];
    const canopyTrans = [...canopy.fragmentShader.matchAll(transAll)];
    expect(speciesTrans.length, `${id} species 应有透射三项（域分档 v 路由第三例）`).toBe(3);
    expect(canopyTrans.length, `${id} canopy 应有透射单项（fan 叶域多数位）`).toBe(1);
    expect(parseNums(canopyTrans[0]![1]!), `${id} 透射色应与 species fan 叶域一致`).toEqual(parseNums(speciesTrans[2]![1]!));
    expect(Number(canopyTrans[0]![2]), `${id} 透射峰值应与 species fan 叶域一致`).toBe(Number(speciesTrans[2]![2]!));
    expect(parseNums(canopyTrans[0]![1]!), `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(Number(canopyTrans[0]![2]), `${id} 表透射峰值一致`).toBe(table.transPeak);
  });

  it('T014.2 灌木族第二例变奏分支：pittosporum species 叶变奏 = 逐叶 SDF 节点 hash 中心阻尼式（pitLh 域——euonymus euoLh 同型第二例）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同 euonymus/conifer sway 耦合系数位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 与 luma 中心阻尼式 → 单边式分布恒等换算（base = center − span/2）逐数对账；transVar/trans 本就是 vLeafRand 单边式直对', () => {
    const id = 'asset_shrub_pittosporum';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), pitHueT)——pitHueT = 0.5 + (fract(pitLh·K + C) − 0.5)
    //（中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等；euonymus 的
    // varK 乘子位在本资产无常量直书，形态等价）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), pitHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(pitLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\)/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（pitHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.98 + (fract(pitLh·K + C) − 0.5)·0.10（中心 0.98）→
    // canopy 单边式 base + span·fract ∈ [base, base+span) 分布恒等换算 base = 0.98 − 0.05 = 0.93
    const sLuma = /Luma = ([\d.]+) \+ \(fract\(pitLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\) \* ([\d.]+)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（中心阻尼式）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应 = center − span/2（分布恒等换算）`).toBeCloseTo(Number(sLuma![1]!) - Number(sLuma![4]!) / 2, 10);
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（PIT_TRANSLUCENCY_LEAF）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值（PIT_TRANSLUCENCY_LEAF 0.21 革质叶弱端——值域链 euonymus 0.205 < pittosporum = ligustrum 0.21 < osmanthus 0.215）
    const trans = /outgoingLight \+= vec3\(([^)]*)\) \* directionalLights\[0\]\.color[\s\S]*?\* ([\d.]+);/;
    const sT = trans.exec(species.fragmentShader);
    const cT = trans.exec(canopy.fragmentShader);
    expect(sT, `${id} species 应有透射项`).toBeTruthy();
    expect(cT, `${id} canopy 应有透射项`).toBeTruthy();
    expect(parseNums(cT![1]!), `${id} 透射色应与 species 一致`).toEqual(parseNums(sT![1]!));
    expect(Number(cT![2]), `${id} 透射峰值应与 species 一致`).toBe(Number(sT![2]));
    expect(parseNums(cT![1]!), `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(Number(cT![2]), `${id} 表透射峰值一致`).toBe(table.transPeak);
  });

  it('T014.3 灌木族第三例变奏分支：viburnum species 叶变奏 = 逐对 SDF 节点 hash 中心阻尼式（vibLh 域——euonymus/pittosporum 同型第三例）——canopy 随机源换 vLeafRand 逐卡（结构性简化记档〔同 euonymus/pittosporum/conifer sway 耦合系数位——canopy 卡无 SDF 节点域〕）；hue 两端点 + 散列 K/C 与 luma 中心阻尼式 → 单边式分布恒等换算（base = center − span/2）逐数对账；transVar/trans 本就是 vLeafRand 单边式直对', () => {
    const id = 'asset_shrub_viburnum';
    const species = inject(SPECIES_LEAF[id]!());
    const canopy = inject(createBroadleafCanopyMaterials(id).cardMaterial);
    const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.variation;
    // hue：species = mix(vec3(cold), vec3(warm), vibHueT)——vibHueT = 0.5 + (fract(vibLh·K + C) − 0.5)
    //（中心阻尼式 ≡ fract 直取——分布族与 canopy fract(vLeafRand·K + C) 恒等；pittosporum 形态等价）
    const sHue = /Hue = mix\(vec3\(([^)]*)\), vec3\(([^)]*)\), vibHueT\)/.exec(species.fragmentShader);
    const sHueHash = /HueT = 0\.5 \+ \(fract\(vibLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\)/.exec(species.fragmentShader);
    expect(sHue, 'species hue 端点应存在（vibHue 变量形态）').toBeTruthy();
    expect(sHueHash, 'species hue 散列应存在（中心阻尼式）').toBeTruthy();
    const cHue = hueOf(canopy.fragmentShader, `${id} canopy hue`);
    expect(cHue.cold, `${id} hue 冷端应与 species 一致`).toEqual(parseNums(sHue![1]!));
    expect(cHue.warm, `${id} hue 暖端应与 species 一致`).toEqual(parseNums(sHue![2]!));
    expect(cHue.k, `${id} hue K 应与 species 一致`).toBe(Number(sHueHash![1]!));
    expect(cHue.c, `${id} hue C 应与 species 一致`).toBe(Number(sHueHash![2]!));
    expect(cHue.cold, `${id} 表 hue 冷端一致`).toEqual([...table.hueCold]);
    expect(cHue.warm, `${id} 表 hue 暖端一致`).toEqual([...table.hueWarm]);
    expect(cHue.k, `${id} 表 hue K 一致`).toBe(table.hueK);
    expect(cHue.c, `${id} 表 hue C 一致`).toBe(table.hueC);
    // luma：species = 0.98 + (fract(vibLh·K + C) − 0.5)·0.10（中心 0.98）→
    // canopy 单边式 base + span·fract ∈ [base, base+span) 分布恒等换算 base = 0.98 − 0.05 = 0.93
    const sLuma = /Luma = ([\d.]+) \+ \(fract\(vibLh \* ([\d.]+) \+ ([\d.]+)\) - 0\.5\) \* ([\d.]+)/.exec(species.fragmentShader);
    expect(sLuma, 'species luma 应存在（中心阻尼式）').toBeTruthy();
    const luma = /Luma = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    const cLuma = hash4Of(luma, canopy.fragmentShader, `${id} canopy luma`);
    expect(cLuma[0], `${id} luma base 应 = center − span/2（分布恒等换算）`).toBeCloseTo(Number(sLuma![1]!) - Number(sLuma![4]!) / 2, 10);
    expect(cLuma[1], `${id} luma span 应与 species 一致`).toBe(Number(sLuma![4]!));
    expect(cLuma[2], `${id} luma K 应与 species 一致`).toBe(Number(sLuma![2]!));
    expect(cLuma[3], `${id} luma C 应与 species 一致`).toBe(Number(sLuma![3]!));
    expect([cLuma[0], cLuma[1], cLuma[2], cLuma[3]], `${id} 表 luma 四元组一致`).toEqual([table.lumaBase, table.lumaSpan, table.lumaK, table.lumaC]);
    // transVar：species 本就是 vLeafRand 单边式（VIB_TRANSLUCENCY_LEAF）——generic 形态直对
    const transVar = /TransVar = ([\d.]+) \+ ([\d.]+) \* fract\(vLeafRand \* ([\d.]+) \+ ([\d.]+)\)/;
    expect(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`), `${id} transVar 应与 species 一致`).toEqual(hash4Of(transVar, species.fragmentShader, `${id} species transVar`));
    expect([table.transBase, table.transSpan, table.transK, table.transC], `${id} 表 transVar 四元组一致`).toEqual(hash4Of(transVar, canopy.fragmentShader, `${id} canopy transVar`));
    // 透射色 / 峰值（VIB_TRANSLUCENCY_LEAF 0.208 厚革质弱端——值域链 euonymus 0.205 < viburnum 0.208 < ligustrum = pittosporum 0.21 < osmanthus 0.215：awabuki thickly leathery 独立值）
    const trans = /outgoingLight \+= vec3\(([^)]*)\) \* directionalLights\[0\]\.color[\s\S]*?\* ([\d.]+);/;
    const sT = trans.exec(species.fragmentShader);
    const cT = trans.exec(canopy.fragmentShader);
    expect(sT, `${id} species 应有透射项`).toBeTruthy();
    expect(cT, `${id} canopy 应有透射项`).toBeTruthy();
    expect(parseNums(cT![1]!), `${id} 透射色应与 species 一致`).toEqual(parseNums(sT![1]!));
    expect(Number(cT![2]), `${id} 透射峰值应与 species 一致`).toBe(Number(sT![2]));
    expect(parseNums(cT![1]!), `${id} 表透射色一致`).toEqual([...table.transColor]);
    expect(Number(cT![2]), `${id} 表透射峰值一致`).toBe(table.transPeak);
  });

  it('40 树种冠色 / 皮色对账 species 材质构造色（树种级冠色按 assetId 取各树种叶色；viburnum = default 常绿深绿宽幅密丛构造色 leaf 0x2e5e40〔G−R 48 族内最深绿端——近远共用无分层，euonymus/pittosporum 同判〕，灌木族第三例；euonymus = default 常绿深绿圆丛构造色 leaf 0x356844〔3c 合并对账裁定值——近远共用无分层，osmanthus 远近分层首例的反向〕，灌木族首例——**T013.8 osmanthus 远近分层首例**：物种表冠色 = 远距定档 crownLeaf ≠ 近景叶卡记账位 leaf，循环内分支；cedrus = 针叶构造色中点 0x6b8273——conifer 首例；metasequoia = 羽卡构造色 default 行 0x8ab65a——阳端锚定；juniperus = 绳卡构造色严格中点 0x4a5d47——conifer 第三例常绿中点式；bungeana = 束卡构造色严格中点 0x606d47——conifer 第四例常绿中点式第三例；kaizuka = 绳卡构造色严格中点 0x406d46——conifer 第五例常绿中点式第四例；cerasifera = default 紫叶卡构造色 0x6f2637——花木族卡相语义镜像〔default = 紫叶满冠非花相〕+ canopy 第三色相首例；persica = default 花卡构造色 0xf0ccd8——花木族卡相语义第二例〔default = 淡红重瓣满壳即花相，yedoensis 同型〕；mume = default 花卡构造色 0xf2e1e5——花木族卡相语义第三例〔default = 白-淡粉单瓣满壳即花相，白系回环第二点〕；spectabilis = default 绿叶卡构造色 0x6aa14d——花木族卡相语义第四例镜像〔default = 长季绿叶满冠即绿叶相，cerasifera 镜像第二例——花木族 default=绿叶语义的第二个成员〕；micromalus = default 绿叶卡构造色 0x6aa14d——花木族卡相语义第五例镜像〔default = 长季绿叶满冠即绿叶相，cerasifera 镜像第三例——花木族 default=绿叶语义的第三个成员；**与 spectabilis 同值 = 苹果属同绿对，冠色互异断言的记档例外（见尾段）**〕；lagerstroemia = default 绿叶卡构造色 0x55924d——花木族卡相语义第六例镜像〔default = 长季绿叶满冠即绿叶相，cerasifera 镜像第四例——花木族 default=绿叶语义的第四个成员；成叶中绿工程档**全仓冠色零碰撞**〕；hibiscus = default 盛花远距混相 crownBlossom 0xc9bdd1——**观花资产花相混色〔yedoensis「物种表 = default 花卡构造色」同型第五例的混相分层变体：物种表 = 淡紫粉花 × 浓绿叶远距统计混相 ≠ 近景材质记账位 flowerLilac 0xc9b7dd（朵级谱淡紫端——GLSL 域内四端点谱绝对赋值）——nandina autumn 混相分层同法的 default 位首例，循环内分支〕**；rosa = default 盛花远距混相 crownBlossom 0xa05855——**观花资产花相混色混相分层第二例〔hibiscus 同型第六例：红主读向「月月红」花 × 暗绿叶远距统计混相 ≠ 近景 default 材质记账位 flowerRed 0xc03040（GLSL 域内四端点谱绝对赋值），循环内分支；foliage 行 = crownFoliage 0x40704a 本资产新增键（覆写表 it 锁）〕**）', () => {
    for (const id of BROADLEAF_CANOPY_MATERIAL_ASSET_IDS) {
      const table = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!;
      const set = createBroadleafCanopyMaterials(id);
      if (id === 'asset_tree_osmanthus') {
        // T013.8 远近分层首例：canopy 物种表冠色 = 远距定档 crownLeaf 0x496b4b（leaf
        // 直锚 0x38683a 的 +10% 天光混相——远冠观距分层）≠ 近景叶卡记账位 leaf（GLSL
        // 绝对赋值的构造色记账位——近景实际渲色走 SDF 域）；其余 25 树种近远景共用
        // 同一构造色无分层（族内惯例——本资产首个远距独立定档）
        expect(set.cardMaterial.color.getHex(), `${id} 冠色应 = 远距定档 crownLeaf`).toBe(OSMANTHUS_PRESET_COLOR_ANCHORS.crownLeaf);
        expect(SPECIES_LEAF[id]!().color.getHex(), `${id} 近景叶卡记账位 = leaf 直锚`).toBe(OSMANTHUS_PRESET_COLOR_ANCHORS.leaf);
        expect(set.cardMaterial.color.getHex(), `${id} 远近分层自证`).not.toBe(SPECIES_LEAF[id]!().color.getHex());
      } else if (id === 'asset_shrub_hibiscus') {
        // T014.5 观花资产花相混色（混相分层 default 位首例——osmanthus 亮混分层 /
        // nandina autumn 键控分层后的第三种分层形态）：canopy 物种表冠色 = 远距统计
        // 混相 crownBlossom 0xc9bdd1（淡紫粉花 × 浓绿叶的远读混相端——花卡 @canopy
        // 观距亚像素 ⇒ 花色冠混相经冠色行承载）≠ 近景 default 材质记账位 flowerLilac
        // 0xc9b7dd（朵级谱淡紫端——GLSL 域内四端点谱绝对赋值的记账位，近景实际渲色
        // 走 SDF 域四端点统计谱）；远读混相基调 vs 近景朵级谱端的三端锚分工
        expect(set.cardMaterial.color.getHex(), `${id} 冠色应 = 远距混相 crownBlossom`).toBe(HIBISCUS_PRESET_COLOR_ANCHORS.crownBlossom);
        expect(SPECIES_LEAF[id]!().color.getHex(), `${id} 近景材质记账位 = flowerLilac 谱淡紫端`).toBe(HIBISCUS_PRESET_COLOR_ANCHORS.flowerLilac);
        expect(set.cardMaterial.color.getHex(), `${id} 远近分层自证`).not.toBe(SPECIES_LEAF[id]!().color.getHex());
      } else if (id === 'asset_shrub_rosa') {
        // T014.6 观花资产花相混色混相分层第二例（hibiscus 同型第六例——红主读向变体）：
        // canopy 物种表冠色 = 远距统计混相 crownBlossom 0xa05855（红主读向花 × 暗绿叶的
        // 远读混相端——「月月红」名锚红主读向；花卡 @canopy 观距亚像素 ⇒ 花色冠混相经
        // 冠色行承载）≠ 近景 default 材质记账位 flowerRed 0xc03040（谱红端——GLSL 域内
        // 四端点谱绝对赋值的记账位，近景实际渲色走 SDF 域四端点统计谱）；远读混相基调
        // vs 近景朵级谱端的三端锚分工；foliage 覆写行 = crownFoliage 0x40704a（本资产
        // 新增键——观花资产无花态冠色 = 远距读向端非近景 leaf 记账位，覆写表 it 锁）
        expect(set.cardMaterial.color.getHex(), `${id} 冠色应 = 远距混相 crownBlossom`).toBe(ROSA_PRESET_COLOR_ANCHORS.crownBlossom);
        expect(SPECIES_LEAF[id]!().color.getHex(), `${id} 近景材质记账位 = flowerRed 谱红端`).toBe(ROSA_PRESET_COLOR_ANCHORS.flowerRed);
        expect(set.cardMaterial.color.getHex(), `${id} 远近分层自证`).not.toBe(SPECIES_LEAF[id]!().color.getHex());
      } else if (id === 'asset_shrub_rhododendron') {
        // T014.7 观花资产花相混色混相分层第三例（hibiscus/rosa 同型第七例——鲜红主读向变体）：
        // canopy 物种表冠色 = 远距统计混相 crownBlossom 0xa45748（「映山红」鲜红花被覆 × 暗绿叶
        // 的远读混相端——hab2 花覆外冠六至七成的花海语义承载位；朵级真比例花卡 @canopy 观距
        // 亚像素 ⇒ 花色冠混相经冠色行承载）≠ 近景 default 材质记账位 flowerRed 0xd0342a（谱鲜红
        // 端——GLSL 域内四端点谱绝对赋值的记账位，近景实际渲色走 SDF 域四端点统计谱）；远读
        // 混相基调 vs 近景朵级谱端的三端锚分工；foliage 覆写行 = crownFoliage 0x417050（本资产
        // 新增键——观花资产无花态冠色 = 远距读向端非近景 leaf 记账位，覆写表 it 锁）
        expect(set.cardMaterial.color.getHex(), `${id} 冠色应 = 远距混相 crownBlossom`).toBe(RHODODENDRON_PRESET_COLOR_ANCHORS.crownBlossom);
        expect(SPECIES_LEAF[id]!().color.getHex(), `${id} 近景材质记账位 = flowerRed 谱鲜红端`).toBe(RHODODENDRON_PRESET_COLOR_ANCHORS.flowerRed);
        expect(set.cardMaterial.color.getHex(), `${id} 远近分层自证`).not.toBe(SPECIES_LEAF[id]!().color.getHex());
      } else if (id === 'asset_shrub_camellia') {
        // T014.8 观花资产花相混色混相分层第四例（hibiscus/rosa/rhododendron 同型第八例——
        // 红主「山茶」名锚变体）：canopy 物种表冠色 = 远距统计混相 crownBlossom 0x8f4a44
        //（红大花疏布外冠 × 深绿叶的远读混相端——「山茶」红名锚 FRPS「红色」+ iPlant「大多
        // 数为红色或淡红色」主读向的四端点统计谱红主 45% 混相主位；贴枝朵级大花卡 @canopy
        // 观距亚像素 ⇒ 花色冠混相经冠色行承载）≠ 近景 default 材质记账位 flowerRed
        // 0xc0262c（谱红端——GLSL 域内四端点谱绝对赋值的记账位，近景实际渲色走 SDF 域
        // 四端点统计谱）；远读混相基调 vs 近景朵级谱端的三端锚分工；foliage 覆写行 =
        // crownFoliage 0x3a5f4c（观花资产无花态冠色 = 远距读向端非近景 leaf 记账位，
        // 覆写表 it 锁）
        expect(set.cardMaterial.color.getHex(), `${id} 冠色应 = 远距混相 crownBlossom`).toBe(CAMELLIA_PRESET_COLOR_ANCHORS.crownBlossom);
        expect(SPECIES_LEAF[id]!().color.getHex(), `${id} 近景材质记账位 = flowerRed 谱红端`).toBe(CAMELLIA_PRESET_COLOR_ANCHORS.flowerRed);
        expect(set.cardMaterial.color.getHex(), `${id} 远近分层自证`).not.toBe(SPECIES_LEAF[id]!().color.getHex());
      } else if (id === 'asset_shrub_cercis') {
        // T014.9 观花资产花相混色混相分层第五例（hibiscus/rosa/rhododendron/camellia 同型
        // 第九例——**紫红主相 + 先花后叶裸枝相变体**）：canopy 物种表冠色 = 远距统计混相
        // crownBlossom 0x9c5a72（紫红花雾 × 灰白裸枝的远读混相端——FRPS「紫红色」主锚 +
        // 三端点统计谱紫红 0.45/玫紫 0.37/粉 0.18 无白端主导的远读混相主位；花被覆枝干面
        // 30–50% hab1 读向——**减载型双卡的冠色语义**：default 远读 = 花雾 × 灰白皮混相
        // 〔vs 盛花×绿叶混相的族先例谱〕；干生束卡 @canopy 观距亚像素 ⇒ 花色冠混相经
        // 冠色行承载）≠ 近景 default 材质记账位 flowerPurpleRed 0xb03a63（谱紫红端——
        // GLSL 域内三端点谱绝对赋值的记账位，近景实际渲色走 SDF 域三端点统计谱）；远读
        // 混相基调 vs 近景朵级谱端的三端锚分工；foliage 覆写行 = crownFoliage 0x517548
        // （观花资产无花态冠色 = 远距读向端非近景 leaf 记账位，覆写表 it 锁）
        expect(set.cardMaterial.color.getHex(), `${id} 冠色应 = 远距混相 crownBlossom`).toBe(CERCIS_PRESET_COLOR_ANCHORS.crownBlossom);
        expect(SPECIES_LEAF[id]!().color.getHex(), `${id} 近景材质记账位 = flowerPurpleRed 谱紫红端`).toBe(CERCIS_PRESET_COLOR_ANCHORS.flowerPurpleRed);
        expect(set.cardMaterial.color.getHex(), `${id} 远近分层自证`).not.toBe(SPECIES_LEAF[id]!().color.getHex());
      } else if (id === 'asset_shrub_gardenia') {
        // T014.10 观花资产花相混色混相分层第六例（hibiscus/rosa/rhododendron/camellia/
        // cercis 同型第十例——**白花主相首例**）：canopy 物种表冠色 = 远距统计混相
        // crownBlossom 0x74925e（白花疏布 × 亮绿叶幕的远读混相端 (116,146,94)——G
        // 主相高明度绿端〔白点提亮——疏布低密度下混相仍绿主相、明度高于 foliage 行
        // ；FRPS「花冠白色或乳黄色」白端主锚 + 白主谱 ≈70% 限幅 + 乳黄转色端 ≈30%
        // 少数的人口层时序场远读统计混相主位〕；枝顶单生朵级花卡 @canopy 观距亚像素
        // ⇒ 花色冠混相经冠色行承载〔**白花键首例登账**——观花子域白花首例的冠色行
        // 人口〕）≠ 近景 default 材质记账位 flowerWhite 0xf6f3ea（白主锚——GLSL 域
        // 内白主谱/乳黄转色场绝对赋值的记账位，近景实际渲色走 SDF 域转色时序场）；
        // 远读混相基调 vs 近景朵级谱端的三端锚分工；foliage 覆写行 = crownFoliage
        // 0x5c7f4b（观花资产无花态冠色 = 远距读向端非近景 leaf 记账位，覆写表 it 锁）
        expect(set.cardMaterial.color.getHex(), `${id} 冠色应 = 远距混相 crownBlossom`).toBe(GARDENIA_PRESET_COLOR_ANCHORS.crownBlossom);
        expect(SPECIES_LEAF[id]!().color.getHex(), `${id} 近景材质记账位 = flowerWhite 白主锚`).toBe(GARDENIA_PRESET_COLOR_ANCHORS.flowerWhite);
        expect(set.cardMaterial.color.getHex(), `${id} 远近分层自证`).not.toBe(SPECIES_LEAF[id]!().color.getHex());
      } else if (id === 'asset_shrub_syringa') {
        // T014.11 观花资产花相混色混相分层第七例（hibiscus/rosa/rhododendron/camellia/
        // cercis/gardenia 同型第十一例——**紫花主相首例·族内首蓝紫主导冠色行**）：
        // canopy 物种表冠色 = 远距统计混相 crownBlossom 0x6d7a7f（紫花序群 × 深绿叶幕
        // 的远读混相端 (109,122,127)——**B 通道主导 B−R = +18 ≥ +6**〔lgr 跨族紫端
        // 先例对位——紫花雾远读；FRPS「花冠紫色」+ FOC "lilac" + NC State "lilac-
        // purple" + Bean's "pale lilac" 四源紫主锚 55:45 派生端——枝上段 15–30 大序
        // 密布的混相中高位〕；圆锥序统计卡 @canopy 观距亚像素 ⇒ 花色冠混相经冠色行
        // 承载〔**紫花键首例登账**——观花子域紫花色谱位首例的冠色行人口〕）≠ 近景
        // default 材质记账位 flowerLilac 0xb9a3c4（朵级谱开瓣淡紫主锚——GLSL 域内
        // 三时点统计谱绝对赋值的记账位，近景实际渲色走 SDF 域蕾/开/末三时点链）；
        // 远读混相基调 vs 近景朵级谱端的三端锚分工；foliage 覆写行 = crownLeaf
        // 0x3c765f（观花资产无花态冠色 = 远距读向端非近景 leaf 记账位——rosa/杜鹃/
        // 山茶/紫荆/栀子 crownFoliage 同构链第六例后又一例；键名沿 camellia
        // crownLeaf 键名系，覆写表 it 锁）
        expect(set.cardMaterial.color.getHex(), `${id} 冠色应 = 远距混相 crownBlossom`).toBe(SYRINGA_PRESET_COLOR_ANCHORS.crownBlossom);
        expect(SPECIES_LEAF[id]!().color.getHex(), `${id} 近景材质记账位 = flowerLilac 谱开瓣淡紫主锚`).toBe(SYRINGA_PRESET_COLOR_ANCHORS.flowerLilac);
        expect(set.cardMaterial.color.getHex(), `${id} 远近分层自证`).not.toBe(SPECIES_LEAF[id]!().color.getHex());
      } else if (id === 'asset_shrub_nerium') {
        // T014.12 观花资产花相混色混相分层第八例（hibiscus/rosa/rhododendron/camellia/
        // cercis/gardenia/syringa 同型第十二例——**红粉双主混相冠色行**）：canopy
        // 物种表冠色 = 远距统计混相 crownBlossom 0x966a6f（红粉花簇群 × 深绿叶幕
        // 的远读混相端 (150,106,111)——**R−G = 44 红主相远读 + B−G = +5 玫微尾**
        // 〔rosa #a05855 红单主对位、双主混相谱位差分——FRPS「深红色或粉红色」
        // ＝63:149「花红色」主读向 + FOC "purplish red, pink" 端点谱的远读统计
        // 混相主位：flowerRed ×0.30 + flowerPink ×0.35 + leaf ×0.35 派生锚——
        // 连续盛花满冠被覆「花期几乎全年，夏秋为最盛」的花盖度高位〕；朵级集生
        // 花卡 3–3.8cm @canopy 观距亚像素 ⇒ 花色冠混相经冠色行承载〕≠ 近景
        // default 材质记账位 flowerRed 0xb23255（深红主锚——GLSL 域内红粉双主/
        // 白稀/黄稀四端点统计谱绝对赋值的记账位，近景实际渲色走 SDF 域四端点谱）；
        // 远读混相基调 vs 近景朵级谱端的三端锚分工；foliage 覆写行 = crownFoliage
        // 0x377b4d（观花资产无花态冠色 = 远距读向端非近景 leaf 记账位——rosa/
        // 杜鹃/山茶/栀子同构链；键名沿 rosa crownFoliage 系，覆写表 it 锁）
        expect(set.cardMaterial.color.getHex(), `${id} 冠色应 = 远距混相 crownBlossom`).toBe(NERIUM_PRESET_COLOR_ANCHORS.crownBlossom);
        expect(SPECIES_LEAF[id]!().color.getHex(), `${id} 近景材质记账位 = flowerRed 深红主锚`).toBe(NERIUM_PRESET_COLOR_ANCHORS.flowerRed);
        expect(set.cardMaterial.color.getHex(), `${id} 远近分层自证`).not.toBe(SPECIES_LEAF[id]!().color.getHex());
      } else if (id === 'asset_herb_iris') {
        // T015.1 观花资产花相混色混相分层第九例（草本族首例——**蓝紫花冠色行首人口**）：
        // canopy 物种表冠色 = 远距统计混相 crownBlossom 0x798579（蓝紫花点 × 黄绿叶扇的
        // 远读混相端 (121,133,121)——**RGB 近衡的蓝紫-黄绿混相远读**〔flowerViolet ×0.32
        // + flowerDeep ×0.13 + leaf ×0.55 派生锚：FRPS「花蓝紫色」主读向 + 同花深浅双谱
        // 的远读统计混相主位——18 朵 × 10cm on 0.39m 丛簇的花盖度高位读向〕；朵级三层
        // 花被大花卡 @canopy 观距亚像素 ⇒ 花色冠混相经冠色行承载〔vs syringa 紫花
        // #6d7a7f 蓝灰雾端 / lagerstroemia #cbbfd4 粉端的蓝紫谱位差分〕）≠ 近景 default
        // 材质记账位 flowerViolet 0x8679c4（蓝紫主调——GLSL 域内垂瓣/旗瓣双层谱绝对赋值
        // 的记账位，近景实际渲色走 SDF 域三层花被谱）；远读混相基调 vs 近景朵级谱端的
        // 三端锚分工；foliage 覆写行 = crownFoliage 0x8baf54（**族内冠色绿全列最亮黄绿端**
        // ——观花资产无花态冠色 = 远距读向端非近景 leaf 记账位，rosa crownFoliage 系第三
        // 消费者，覆写表 it 锁）
        expect(set.cardMaterial.color.getHex(), `${id} 冠色应 = 远距混相 crownBlossom`).toBe(IRIS_PRESET_COLOR_ANCHORS.crownBlossom);
        expect(SPECIES_LEAF[id]!().color.getHex(), `${id} 近景材质记账位 = flowerViolet 蓝紫主调`).toBe(IRIS_PRESET_COLOR_ANCHORS.flowerViolet);
        expect(set.cardMaterial.color.getHex(), `${id} 远近分层自证`).not.toBe(SPECIES_LEAF[id]!().color.getHex());
      } else if (id === 'asset_herb_hemerocallis') {
        // T015.2 观花资产花相混色混相分层第十例（草本族第二例——**族内橙红花冠色行首人口**）：canopy 物种表冠色 = 远距统计混相 crownBlossom 0x8c9340（橙红花点 × 亮绿叶丛远读混相端 (140,147,64)〔flowerOrange ×0.32 + throatGold ×0.05 + eyePatch ×0.03 + leaf ×0.60 派生锚：42 花位 6 开 + 蕾串 on ~1.08m 高葶阵盛花统计态；朵级漏斗花卡 @canopy 观距亚像素 ⇒ 花色冠混相经冠色行承载——vs rosa 红单主 #a05855 / nerium 红粉双主 #966a6f 的橙谱位差分：R−G 7 橙主相 + G−B 83 黄绿尾〕）≠ 近景 default 材质记账位 flowerOrange 0xe07b2d（GLSL 域内开/蕾二态谱绝对赋值的记账位，近景实际渲色走 SDF 域外轮/内轮/眼斑/管喉链）；远读混相基调 vs 近景朵级谱端的三端锚分工；foliage 覆写行 = crownFoliage 0x65ba57（**族内冠色绿全列最亮绿端**——观花资产无花态冠色 = 远距读向端非近景 leaf 记账位，rosa crownFoliage 系第四消费者，覆写表 it 锁）
        expect(set.cardMaterial.color.getHex(), `${id} 冠色应 = 远距混相 crownBlossom`).toBe(HEMEROCALLIS_PRESET_COLOR_ANCHORS.crownBlossom);
        expect(SPECIES_LEAF[id]!().color.getHex(), `${id} 近景材质记账位 = flowerOrange 橙红主调`).toBe(HEMEROCALLIS_PRESET_COLOR_ANCHORS.flowerOrange);
        expect(set.cardMaterial.color.getHex(), `${id} 远近分层自证`).not.toBe(SPECIES_LEAF[id]!().color.getHex());
      } else if (id === 'asset_herb_ophiopogon') {
        // T015.3 观果资产果相混色混相分层第十一例（草本族第三例——**观花→观果反转首例
        // + 族内真钴蓝冠色行首人口**）：canopy 物种表冠色 = 远距统计混相 crownBlossom
        // 0x2e5342（钴蓝果点 × 深绿密丛远读混相端 (46,83,66)——G−R 37 深绿主相的**暗
        // 钴蓝调混相读**：40 果位 × 7.5mm 藏叶下低垂 on ~0.23m 密丛的果盖度低位端
        // ~5-10%〔果藏叶下不高于叶面——低出型葶藏叶下的果层远读混相〕；果盘统计卡
        // @canopy 观距亚像素 ⇒ 果色冠混相经冠色行承载〔**真钴蓝 B 主导谱位**——vs
        // iris #798579 蓝紫混相 / lagerstroemia #cbbfd4 紫粉：源锚 fruit 0x3d63cd
        // B−R 144 高饱和真蓝域的远距统计混相〕）≠ 近景 default 材质记账位 fruit
        // 0x3d63cd（钴蓝-金属蓝主锚——GLSL 域内双谱统计绝对赋值的记账位，近景实际渲色
        // 走 SDF 域果盘统计卡）；远读混相基调 vs 近景果级谱端的三端锚分工；foliage
        // 覆写行 = crownFoliage 0x428046（深绿毯——**族内既有冠色绿全列最暗绿深端**：
        // 观果资产无果态冠色 = 远距读向端非近景 leaf 记账位，rosa crownFoliage 系第五
        // 消费者，覆写表 it 锁）
        expect(set.cardMaterial.color.getHex(), `${id} 冠色应 = 远距混相 crownBlossom`).toBe(OPHIOPOGON_PRESET_COLOR_ANCHORS.crownBlossom);
        expect(SPECIES_LEAF[id]!().color.getHex(), `${id} 近景材质记账位 = fruit 钴蓝主锚`).toBe(OPHIOPOGON_PRESET_COLOR_ANCHORS.fruit);
        expect(set.cardMaterial.color.getHex(), `${id} 远近分层自证`).not.toBe(SPECIES_LEAF[id]!().color.getHex());
      } else if (id === 'asset_herb_hosta') {
        // T015.4 观花资产花相混色混相分层第十二例（草本族第四例——**crownBlossom 白花键
        // 第二例·herb 族白花首例**）：canopy 物种表冠色 = 远距统计混相 crownBlossom
        // 0xbdd28a（白花高出层 × 亮绿宽叶丛远读混相端 (189,210,138)——灰绿白混相读：
        // flowerWhite ×0.36 + leaf ×0.64 派生锚〔40 花位 20 开白花 on 高出葶阵〔葶
        // 0.85-1.00×h 高出层独占包络上半〕+ 亮绿宽叶基座的花盖度高位读向——暗背景
        // 林下白花高出层 = 远中距最强识别特征，Spec §7；夜开盛花窗 8-10 月族内最晚
        // 统计态〕；朵级长管骤扩钟花卡 @canopy 观距亚像素 ⇒ 花色冠混相经冠色行承载
        // ——gardenia 014.10 白花键首例后的首个消费者）≠ 近景 default 材质记账位
        // flowerWhite 0xf7f6f2（纯白微暖——GLSL 域内开/蕾二态谱绝对赋值的记账位，
        // 近景实际渲色走 SDF 域长管骤扩钟双段场）；远读混相基调 vs 近景朵级谱端的
        // 三端锚分工；foliage 覆写行 = crownFoliage 0xadd158（**族内既有冠色绿全列
        // 最亮最黄双端**——观花资产无花态冠色 = 远距读向端非近景 leaf 记账位，rosa
        // crownFoliage 系第六消费者，覆写表 it 锁；**落叶宿根非全年有效**）
        expect(set.cardMaterial.color.getHex(), `${id} 冠色应 = 远距混相 crownBlossom`).toBe(HOSTA_PRESET_COLOR_ANCHORS.crownBlossom);
        expect(SPECIES_LEAF[id]!().color.getHex(), `${id} 近景材质记账位 = flowerWhite 纯白主锚`).toBe(HOSTA_PRESET_COLOR_ANCHORS.flowerWhite);
        expect(set.cardMaterial.color.getHex(), `${id} 远近分层自证`).not.toBe(SPECIES_LEAF[id]!().color.getHex());
      } else if (id === 'asset_herb_zephyranthes') {
        // T015.5 观花资产花相混色混相分层第十三例（草本族第五例——**crownBlossom 白花键
        // 第三例·herb 白花第二例**）：canopy 物种表冠色 = 远距统计混相 crownBlossom
        // 0x79c187（白花点阵 × 亮绿丝丛远读混相端 (121,193,135)——微负鲜绿白混相读：
        // flowerWhite ×0.30 + leaf ×0.70 派生锚〔6 花位 × 开幅 4.5cm on ~0.22m 等径丛
        // 的顶视盖度 ~20-25%——白花点阵 = 远读身份主锚 Spec §7「路缘白点绿带」；盛花
        // 窗 8-10 月秋花轴第二点统计态〕；朵级星状碟形花卡 @canopy 观距亚像素 ⇒ 花色
        // 冠混相经冠色行承载——gardenia → hosta 后第二个消费者）≠ 近景 default 材质记账位
        // flowerWhite 0xf3f5f6（纯白微冷基色——GLSL 域内白短波吸收修〔014.10R 第二强制
        // 消费〕后的记账位，近景实际渲色走 SDF 域离生六瓣星状碟形 + 蕾外粉晕 + 橙药点环）；
        // 远读混相基调 vs 近景朵级谱端的三端锚分工；foliage 覆写行 = crownFoliage
        // 0x63c47c（**族内既有冠色绿全列绿通道主导最强端** (99,196,124)：G−R 97 绿主相
        // + R−B −25 微负鲜绿——观花资产无花态冠色 = 远距读向端非近景 leaf 记账位，rosa
        // crownFoliage 系第七消费者，覆写表 it 锁；**半常绿——foliage 行全年有效**）
        expect(set.cardMaterial.color.getHex(), `${id} 冠色应 = 远距混相 crownBlossom`).toBe(ZEPHYRANTHES_PRESET_COLOR_ANCHORS.crownBlossom);
        expect(SPECIES_LEAF[id]!().color.getHex(), `${id} 近景材质记账位 = flowerWhite 纯白主锚`).toBe(ZEPHYRANTHES_PRESET_COLOR_ANCHORS.flowerWhite);
        expect(set.cardMaterial.color.getHex(), `${id} 远近分层自证`).not.toBe(SPECIES_LEAF[id]!().color.getHex());
      } else if (id === 'asset_herb_hylotelephium') {
        // T015.6 观花资产花相混色混相分层第十四例（草本族第六例——**crownBlossom 冷粉
        // 花键 herb 第五例 + 粉谱位 herb 首例·冷粉花色轴族内首例第六位**）：canopy 物种表
        // 冠色 = 远距统计混相 crownBlossom 0xa3b6ab（冷粉序冠 × 灰绿茎叶体远读混相端
        // (163,182,171)——flowerPink 0xe9dce4 ×0.34 + leaf 0x7fa38d ×0.66 派生锚〔4 序
        // × Ø 7-11cm 大序级 on 30-70cm 茎生体的顶视序冠盖度 ~1/5-1/3 读向；盛花窗
        // 8-10 月秋花轴第三点统计态〕；花点统计卡〔花径 1cm 朵级真比例不适用——花型
        // 第十五式序级统计卡〕@canopy 观距亚像素 ⇒ 花色冠混相经冠色行承载——
        // gardenia → hosta → zeph 白系后首个非白花色冠键消费者）≠ 近景 default 材质
        // 记账位 flowerPink 0xe9dce4（冷粉近白主锚——GLSL 域内蕾-开双色梯度 + 紫药
        // 点层绝对赋值的记账位，近景实际渲色走 SDF 域 cos5θ 五瓣星形统计卡）；远读
        // 混相基调 vs 近景朵级谱端的三端锚分工；foliage 覆写行 = crownFoliage
        // 0x8eb79e（**族内首个 B 通道抬升冠色绿端** (142,183,158)：R−B −16 灰绿相 +
        // G−R 41 低饱和——观花资产无花态冠色 = 远距读向端非近景 leaf 记账位，rosa
        // crownFoliage 系第八消费者，覆写表 it 锁；**落叶宿根非全年有效**——冬枯
        // Constraints 记档 hem/hosta 同判第三例）
        expect(set.cardMaterial.color.getHex(), `${id} 冠色应 = 远距混相 crownBlossom`).toBe(HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.crownBlossom);
        expect(SPECIES_LEAF[id]!().color.getHex(), `${id} 近景材质记账位 = flowerPink 冷粉主锚`).toBe(HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.flowerPink);
        expect(set.cardMaterial.color.getHex(), `${id} 远近分层自证`).not.toBe(SPECIES_LEAF[id]!().color.getHex());
      } else if (id === 'asset_herb_miscanthus') {
        // T015.7 观花资产花相混色混相分层第十五例（草本族第七例——**crownBlossom 银白
        // 穗冠键 herb 观花第六例 + 银白谱位 herb 首例·银白穗色轴族内首例第七位**）：canopy
        // 物种表冠色 = 远距统计混相 crownBlossom 0xabbb9b（银白穗冠 × 灰绿叶丛远读混相端
        // (171,187,155)——spikeSilvery 0xd8d5cc ×0.42 + leaf 0x8aa878 ×0.58 派生锚〔6 序
        // × 15-40cm 大型穗面 on 1.2-1.8m 大丛的顶视穗冠盖度 ~0.4 读向——高出秆穗层 =
        // 独立冠层·双层株型的冠色侧；盛穗窗 8-10 月秋穗轴第四点统计态（转色中期混生谱
        // 银白 0.65/粉紫 0.35 posHash 人口的远读归并）〕；序级穗面大卡梳齿/点阵 @canopy
        // 观距亚像素 ⇒ 银白穗冠远读身份位经冠色行承载——iris 蓝紫 ∥ hem 橙红 ∥ oph 果
        // 钴蓝 ∥ hyl 冷粉后**银白端第七位色轴首例**消费者）≠ 近景 default 材质记账位
        // spikeSilvery 0xd8d5cc（银白成熟端主锚 0.65 人口——GLSL 域内穗双色 posHash 门
        // + 梳齿/点阵/丝毛/芒丝四层绝对赋值的记账位，近景实际渲色走 SDF 域羽穗扇形
        // 统计卡）；远读混相基调 vs 近景穗级谱端的三端锚分工；foliage 覆写行 =
        // crownFoliage 0x9fbe8c（**族内中绿-灰绿低饱和带粉霜端** (159,190,140)——观花
        // 资产无花态冠色 = 远距读向端非近景记账位，rosa crownFoliage 系第九消费者，
        // 覆写表 it 锁；**落叶宿根非全年有效**——冬态保留 Constraints 记档 hem/hosta/
        // hyl 同判后第四例）
        expect(set.cardMaterial.color.getHex(), `${id} 冠色应 = 远距混相 crownBlossom`).toBe(MISCANTHUS_PRESET_COLOR_ANCHORS.crownBlossom);
        expect(SPECIES_LEAF[id]!().color.getHex(), `${id} 近景材质记账位 = spikeSilvery 银白主锚`).toBe(MISCANTHUS_PRESET_COLOR_ANCHORS.spikeSilvery);
        expect(set.cardMaterial.color.getHex(), `${id} 远近分层自证`).not.toBe(SPECIES_LEAF[id]!().color.getHex());
      } else if (id === 'asset_herb_coreopsis') {
        // T015.8 观花资产花相混色混相分层第十六例（草本族第八例——**crownBlossom 金黄
        // 花冠键 herb 首例登账 + 黄花谱位 herb 首例·黄花色轴族内首例第八位**）：canopy
        // 物种表冠色 = 远距统计混相 crownBlossom 0xb8b425（金黄花层 × 中绿叶丛远读混相端
        // (184,180,37)——flowerGold 0xf5c211 ×0.60 + leaf 0x5c9e44 ×0.40 派生锚〔10 头
        // × Ø4-6cm on 0.40-0.70m 丛的高出花层顶置受光——高出比 ~2× ⇒ 远读金黄盖度主导
        // 端 0.60 权重：S1/S3「盛花金黄满丛」读向的感知主导端；盛花窗 5-7 月夏花轴第八位
        // 统计态——蕾-开 posHash 人口〔0.25 绿苞球 / 0.75 金黄舌轮〕的远读归并〕；头状
        // 复合花卡 @canopy 观距瓣形/点阵亚像素 ⇒ 金黄花冠远读身份位经冠色行承载——iris
        // 蓝紫 ∥ hem 橙红 ∥ oph 果钴蓝 ∥ hyl 冷粉 ∥ misc 银白穗后**黄端首人口第八位色轴**
        // 消费者）≠ 近景 default 材质记账位 flowerGold 0xf5c211（金黄主锚 (245,194,17)
        // ——r−g 51 ∧ g−b 177 黄窗双正高饱和端——GLSL 域内头状双域卡三域色绝对赋值的
        // 记账位，近景实际渲色走 SDF 域舌轮/盘心/总苞三域）；远读混相基调 vs 近景花级
        // 谱端的三端锚分工；foliage 覆写行 = crownFoliage 0x74bb4e（观花资产无花态冠色
        // = 远距读向端非近景 leaf 记账位，rosa crownFoliage 系第十消费者，覆写表 it 锁
        // ；**落叶宿根非全年有效**——冬枯相 Constraints 记档 hem/hosta/hyl/misc 同判
        // 第五例）
        expect(set.cardMaterial.color.getHex(), `${id} 冠色应 = 远距混相 crownBlossom`).toBe(COREOPSIS_PRESET_COLOR_ANCHORS.crownBlossom);
        expect(SPECIES_LEAF[id]!().color.getHex(), `${id} 近景材质记账位 = flowerGold 金黄主锚`).toBe(COREOPSIS_PRESET_COLOR_ANCHORS.flowerGold);
        expect(set.cardMaterial.color.getHex(), `${id} 远近分层自证`).not.toBe(SPECIES_LEAF[id]!().color.getHex());
      } else if (id === 'asset_herb_cosmos') {
        // T015.9 观花资产花相混色混相分层第十七例（草本族第九例——**crownBlossom 粉谱位
        // herb 第二例 + 粉白 population 色轴第九位**）：canopy 物种表冠色 = 远距统计混相
        // crownBlossom 0xaa7e82（粉紫白 population 花层 × 灰绿丝裂茎叶远读混相端
        // (170,126,130)——三调加权花色〔rayPurple 0x8e3568 ×0.30 + rayPink 0xdc5f8a ×
        // 0.50 + rayWhite 0xf3ecef ×0.20 = (201,111,148)〕× 0.65 + leaf 0x709a62 ×0.35
        // 派生锚〔8 头 × Ø4-5.5cm on 0.70-1.05m 多茎的花层高出细裸茎上方受光——S4
        // 远读「粉色浮层」直证的高出花层主导远读端 0.65 权重；蕾-开 + 三调 posHash
        // 人口〔0.25 绿苞球 / 0.75 开态三调混生谱〕的远读归并〕；头状花卡 @canopy 观距
        // 瓣形/点阵亚像素 ⇒ 粉白花冠远读身份位经冠色行承载——hyl 冷粉 0xa3b6ab R−G −19
        // 绿主导后的**饱和玫红端符号翻转差分**〔R−G +44 ∧ R−B +40 粉主导〕；iris 蓝紫
        // ∥ hem 橙红 ∥ oph 果钴蓝 ∥ hyl 冷粉 ∥ misc 银白穗 ∥ coreopsis 金黄后第九人口
        // 色轴）≠ 近景 default 材质记账位 rayPink 0xdc5f8a（**玫红主档——三调 population
        // 的主档端**：luma ≈146 R−G +125 饱和谱主读端，GLSL 域内头状双域卡三域三调
        // 色层绝对赋值的记账位〔material 构造色——近景实际渲色走 SDF 域三调门〕；vs
        // coreopsis 单色 flowerGold 金黄主锚的 population 三调差分）；远读混相基调 vs
        // 近景花级谱端的三端锚分工；foliage 覆写行 = crownFoliage 0x8fb985（观花资产
        // 无花态冠色 = 远距读向端非近景 leaf 记账位，rosa crownFoliage 系第十一消费者，
        // 覆写表 it 锁；**一年生——foliage 行非全年有效**：Annual 霜杀 + 冬季空档
        // Constraints 记档——落叶宿根带外新谱位第九点，hem/hosta/hyl/misc/coreopsis
        // 同判第六例〕）
        expect(set.cardMaterial.color.getHex(), `${id} 冠色应 = 远距混相 crownBlossom`).toBe(COSMOS_PRESET_COLOR_ANCHORS.crownBlossom);
        expect(SPECIES_LEAF[id]!().color.getHex(), `${id} 近景材质记账位 = rayPink 玫红主档`).toBe(COSMOS_PRESET_COLOR_ANCHORS.rayPink);
        expect(set.cardMaterial.color.getHex(), `${id} 远近分层自证`).not.toBe(SPECIES_LEAF[id]!().color.getHex());
      } else {
        expect(set.cardMaterial.color.getHex(), `${id} 冠色应 = species 叶色`).toBe(SPECIES_LEAF[id]!().color.getHex());
      }
      expect(set.trunkMaterial.color.getHex(), `${id} 皮色应 = species 皮色`).toBe(SPECIES_BARK[id]!().color.getHex());
      expect(set.cardMaterial.color.getHex(), `${id} 表冠色一致`).toBe(table.crownColor);
      expect(set.trunkMaterial.color.getHex(), `${id} 表皮色一致`).toBe(table.trunkColor);
    }
    const crowns = BROADLEAF_CANOPY_MATERIAL_ASSET_IDS.map((id) => BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.crownColor);
    // 30 树种冠色互异——**唯一记档例外：spectabilis ↔ micromalus 同值 0x6aa14d**（苹果属
    // 第二例绿叶工程沿用同值——Step 1 裁定「blossom 幼叶与 default 成叶共用 spectabilis
    // 同域」+ 冻结接口①色锚单源的必然后果，非转录漂移〔drift-lock 两侧各自对账〕；同属
    // 同绿对的中距横向可辨让位 canopy 形态比两两互异〔proxy 测试另锁〕——**归主代理
    // 裁定记档**：其余 27 树种仍严格互异，后续成员再撞即红；T014.1 euonymus #356844
    // 全仓零碰撞入表——最近邻 osmanthus crownLeaf 0x496b4b 三轴分立）
    expect(new Set(crowns).size, '46 树种冠色两两互异（唯一例外：苹果属 spectabilis↔micromalus 同绿 0x6aa14d——见上行记档；T014.3 viburnum 0x2e5e40 / T014.4 nandina 0x2c5a4c / T014.5 hibiscus crownBlossom 0xc9bdd1〔最近邻 lagerstroemia 0xcbbfd4 三轴分立〕/ T014.6 rosa crownBlossom 0xa05855〔最近邻 nandina crownAutumn 0x7b3a41 三轴 37/30/20 分位分立〕/ T014.7 rhododendron crownBlossom 0xa45748〔最近邻 rosa 0xa05855 三轴 4/1/13 分立——观花混相同谱段邻位非零碰撞〕/ T014.8 camellia crownBlossom 0x8f4a44〔最近邻 rosa 0xa05855 三轴 17/14/17 分立 + rhododendron 0xa45748 三轴 21/13/4 分立——观花红系混相三邻位三轴分立〕/ T014.9 cercis crownBlossom 0x9c5a72〔最近邻 rosa 0xa05855 三轴 4/2/29 分立 + rhododendron 0xa45748 三轴 8/3/42 分立——观花紫系混相首例，红系三邻位三轴分立〕/ T014.10 gardenia crownBlossom 0x74925e〔最近邻 cedrus 0x6b8273 三轴 9/16/21 分立 + 苹果属同绿对 0x6aa14d 三轴 10/15/17 分立——观花白系混相首例（绿主相端），绿系邻位三轴分立〕/ T014.11 syringa crownBlossom 0x6d7a7f〔最近邻 cedrus 0x6b8273 三轴 2/8/12 分立 + gardenia 0x74925e 三轴 7/24/33 分立——**观花紫系混相首例蓝紫主导端**，灰绿系邻位三轴分立〕/ T014.12 nerium crownBlossom 0x966a6f〔最近邻 rosa 0xa05855 三轴 10/18/26 分立 + rhododendron 0xa45748 三轴 6/13/31 分立——**观花红粉双主混相**，红系三邻位三轴分立〕/ T015.1 iris crownBlossom 0x798579〔最近邻 syringa 0x6d7a7f 三轴 12/11/6 分立 + cedrus 0x6b8273 三轴 14/3/6 分立——**蓝紫花点 × 黄绿叶扇 RGB 近衡混相·族内蓝紫花冠色行首人口**，近衡灰绿系邻位三轴分立〕/ T015.2 hemerocallis crownBlossom 0x8c9340〔最近邻 iris 0x798579 三轴 19/14/57 分立——**橙红花点 × 亮绿叶丛混相·族内橙红花冠色行首人口**，橙谱位 vs rosa 红单主/nerium 红粉双主三轴分立〕/ T015.3 ophiopogon crownBlossom 0x2e5342〔最近邻 nandina leaf 0x2c5a4c 三轴 2/7/10 分立 + euonymus 0x356844 三轴 7/21/2 分立——**钴蓝果点 × 深绿密丛混相·族内真钴蓝冠色行首人口（观花→观果反转首例）**，暗钴蓝深绿系邻位三轴分立〕/ T015.4 hosta crownBlossom 0xbdd28a〔最近邻 gardenia 0x74925e 三轴 73/64/44 分立 + syringa 0x6d7a7f 三轴 80/88/11 分立——**白花高出层 × 亮绿宽叶丛混相·crownBlossom 白花键第二例（herb 族白花首例）**，亮灰绿系邻位三轴分立〕/ T015.5 zephyranthes crownBlossom 0x79c187〔最近邻 iris 0x798579 三轴 0/60/14 分立 + hosta 0xbdd28a 三轴 68/17/3 分立——**白花点阵 × 亮绿丝丛混相·crownBlossom 白花键第三例（herb 白花第二例）**，鲜绿系邻位三轴分立〕/ T015.6 hylotelephium crownBlossom 0xa3b6ab〔最近邻 hosta 0xbdd28a 三轴 26/28/33 分立 + zephyranthes 0x79c187 三轴 42/11/36 分立——**冷粉序点 × 蓝绿茎叶混相·crownBlossom 冷粉键首例（herb 粉花首例）**，灰绿系邻位三轴分立〕零碰撞入表；T015.7 miscanthus crownBlossom 0xabbb9b〔最近邻 hylotelephium 0xa3b6ab 三轴 8/5/16 分立 + hosta 0xbdd28a 三轴 18/25/39 分立——**银白穗冠 × 灰绿叶丛混相·crownBlossom 银白穗冠键 herb 观花第六例 + 银白谱位 herb 首例**，灰绿混相系邻位三轴分立〕零碰撞入表；T015.9 cosmos crownBlossom 0xaa7e82〔最近邻 nerium 0x966a6f 三轴 20/20/19 分立 + iris 0x798579 三轴 49/7/9 分立——**粉紫白 population 花层 × 灰绿丝裂茎叶混相·crownBlossom 粉谱位 herb 第二例**（R−G +44 ∧ R−B +40 粉主导符号——hyl 冷粉 R−G −19 绿主导的符号翻转差分；三调加权 population 混相的远读归并端），粉谱系 herb 第二人口零碰撞入表〕；T015.8 coreopsis crownBlossom 0xb8b425〔最近邻 hemerocallis 0x8c9340 三轴 44/33/27 分立 + hosta 0xbdd28a 三轴 31/30/51 分立——**金黄花层 × 中绿叶丛混相·crownBlossom 金黄花冠键 herb 首例登账 + 黄谱位 herb 首例**（R−G 4 金黄主相 + G−B 143 黄绿尾——黄端 R>G>B 阶梯混相的族内首例），黄谱系族内首人口零碰撞入表）').toBe(46);
    const sharedGreen = SPECTABILIS_PRESET_COLOR_ANCHORS.leaf;
    expect(crowns.filter((c) => c === sharedGreen), '同值对恰为 spectabilis/micromalus 两行（无第三成员、无其他撞值）').toEqual([sharedGreen, sharedGreen]);
  });
});

// ── aCrownQ 梯度与 aLeafRand 变奏采样路径（§6.4 材质消费面）──

describe('aCrownQ / aLeafRand 消费', () => {
  it('冠卡片元消费 vCrownQ（内外明暗梯度 + 透光壳层加权）与 vLeafRand（hue / luma / transVar）；干柱不消费 aCrownQ', () => {
    const set = createBroadleafCanopyMaterials('asset_tree_camphor');
    const card = inject(set.cardMaterial);
    expect(card.vertexShader).toContain('vCrownQ = aCrownQ;');
    expect(card.fragmentShader).toMatch(/cnShade = [\d.]+ \+ [\d.]+ \* vCrownQ/);
    expect(card.fragmentShader).toMatch(/vLeafRand \* [\d.]+ \+ [\d.]+\)/);
    expect(card.fragmentShader).toContain('vCrownQ'); // 透光壳层加权 cnShell 同源消费
    expect(card.fragmentShader).toMatch(/cnShell = [\d.]+ \+ [\d.]+ \* vCrownQ/);
    const trunk = inject(set.trunkMaterial);
    expect(trunk.vertexShader).not.toContain('aCrownQ'); // 干柱恒 0 通道不声明不消费
    expect(trunk.fragmentShader).not.toContain('vCrownQ');
  });
});

// ── Canopy Depth Material（§七末段：轮廓-only 无 SDF）──

describe('Canopy Depth Material（轮廓-only）', () => {
  it('alphaTest 0；注入产物无 SDF / 无噪声采样 / 无 discard；风摆进深度顶点与主渲染同常数；objectNormal 微扑不进深度链', () => {
    for (const id of BROADLEAF_CANOPY_MATERIAL_ASSET_IDS) {
      const set = createBroadleafCanopyMaterials(id);
      const depth = set.depthMaterial;
      expect(depth instanceof THREE.MeshDepthMaterial, `${id} 深度应 MeshDepthMaterial`).toBe(true);
      expect(depth.depthPacking, `${id} RGBADepthPacking`).toBe(THREE.RGBADepthPacking);
      expect(depth.alphaTest, `${id} 深度应无 alphaTest（轮廓-only，卡即壳）`).toBe(0);
      const injected = inject(depth);
      expect(injected.fragmentShader, `${id} 深度片元应零注入（无 SDF 路径；fade dither 亦不进深度——阴影走中点切换）`).toBe(
        '#include <common>\n#include <map_fragment>\n#include <alphatest_fragment>\n#include <roughnessmap_fragment>\n#include <lights_fragment_end>\n#include <opaque_fragment>\n',
      );
      expect(injected.vertexShader, `${id} 深度应含 aBend 风摆`).toMatch(/aBend \* [\d.]+/);
      expect(injected.vertexShader, `${id} 深度链不应引用 objectNormal（未定义变量）`).not.toContain('objectNormal');
      // 深度风摆与主渲染同常数（同相）
      const windDepth = windOf(injected.vertexShader);
      const windCard = windOf(inject(set.cardMaterial).vertexShader);
      expect(windDepth).toEqual(windCard);
      // 全产物无 SDF / 噪声采样面
      expect(injected.vertexShader).not.toMatch(/facVnoise|SDF|Alpha\(/i);
      expect(injected.fragmentShader).not.toMatch(/facVnoise|discard|Alpha\(/i);
    }
  });
});

// ── 色卡 preset（冠色覆写表）+ uTime 注入（T024.1，D44 #1/#3——冠变干不变推广到远景表示）──

/** 覆写表有行树种的 autumn 叶材质工厂（远近基调同源同值 drift-lock 参照——T024.2 批一扩至 5 树 + 批二扩至 7 树 + 024.3 批二回补扩至 11 树 + T012.2 扩至 12 树〔metasequoia 双卡先行——3a 侧建行〕） */
const SPECIES_LEAF_AUTUMN: Record<string, () => THREE.MeshStandardMaterial> = {
  asset_tree_ginkgo: () => createGinkgoLeafMaterial('high', 'autumn'),
  asset_tree_platanus: () => createPlatanusLeafMaterial('high', 'autumn'),
  asset_tree_koelreuteria: () => createKoelreuteriaLeafMaterial('high', 'autumn'),
  asset_tree_sophora: () => createSophoraLeafMaterial('high', 'autumn'),
  asset_tree_triadica: () => createTriadicaLeafMaterial('high', 'autumn'),
  asset_tree_fraxinus: () => createFraxinusLeafMaterial('high', 'autumn'),
  asset_tree_salix: () => createSalixLeafMaterial('high', 'autumn'),
  asset_tree_3a: () => createTree3aLeafMaterial('high', 'autumn'),
  asset_tree_celtis: () => createCeltisLeafMaterial('high', 'autumn'),
  asset_tree_zelkova: () => createZelkovaLeafMaterial('high', 'autumn'),
  asset_tree_bischofia: () => createBischofiaLeafMaterial('high', 'autumn'),
  asset_tree_metasequoia: () => createMetasequoiaNeedleMaterial('high', 'autumn'), // T012.2 针叶族首个 preset 双卡（落叶证据建卡 D44 #1）
  asset_shrub_nandina: () => createNandinaCanopyMaterial('high', 'autumn'), // T014.4 灌木族首例 autumn id 冠色行（观叶季相覆写——crownAutumn 0x7b3a41 红叶红果同窗混相）；**T032 阶段三双向对账补登**：HEAD 手维表漏登记（循环面 = 手维表自身——该覆写行从未进本 it 覆盖面；迁移后双向全等断言首跑即红抓出）
};

describe('色卡 preset（冠色覆写表）+ uTime 注入（T024.1；T024.2 批一扩 4 树 + 批二扩 2 树；024.3 批二回补扩 4 树）', () => {
  it('autumn 有行树种（ginkgo + 024.2 批一 platanus/koelreuteria/sophora/triadica + 024.2 批二 fraxinus/salix + 024.3 批二 tree3a/celtis/zelkova/bischofia〔Step R 补证 Spec @1.1〕+ T012.2 metasequoia〔落叶证据建卡 D44 #1〕）：冠卡色覆写生效（= 该树种材质秋卡基调同源同值）≠ 物种表；干柱色不随卡；键与注入 GLSL 零变化（program 不增）', () => {
    // T032 阶段三判别力裁决：循环面改自覆写表派生的 autumn 有行清单 + 手维参照工厂表
    // 双向全等断言（HEAD 循环面 = 手维表自身——覆写表新加 autumn 行而工厂表漏登记不红；
    // 迁移后双向漏登皆红，判别力 ⊇；参照工厂表保留手维 = species 材质工厂的 autumn 档
    // 调用能力〔('high','autumn') 实参〕，非注册面数据，不入 registry）
    const autumnIds = Object.entries(BROADLEAF_CANOPY_CROWN_PRESETS)
      .filter(([, cards]) => cards !== undefined && 'autumn' in cards)
      .map(([id]) => id);
    expect([...autumnIds].sort(), 'autumn 有行清单 ↔ 参照工厂表应双向全等').toEqual(Object.keys(SPECIES_LEAF_AUTUMN).sort());
    for (const id of autumnIds) {
      const def = createBroadleafCanopyMaterials(id);
      const autumn = createBroadleafCanopyMaterials(id, 'autumn');
      const species = BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!;
      expect(autumn.cardMaterial.color.getHex(), `${id} 覆写应生效 ≠ 物种表值`).not.toBe(species.crownColor);
      if (id === 'asset_shrub_nandina') {
        // T014.4 混相分层（族内首例 autumn id 冠色行——T032 阶段三双向对账补登后首覆盖）：
        // 覆写 = 远距混相端 crownAutumn（红叶×绿叶×红果 65:25:10 同窗混相）≠ 近景叶秋卡
        // 基调（纯红叶端——远近分层设计，hibiscus/rosa 混相分层同型）；「远近基调一致」
        // 断言不适用本行，锚定 profile 冻结表 ANCHORS.crownAutumn（三处同源）
        expect(autumn.cardMaterial.color.getHex(), `${id} 覆写 = 远距混相 crownAutumn（远近分层）`).toBe(NANDINA_PRESET_COLOR_ANCHORS.crownAutumn);
      } else {
        expect(autumn.cardMaterial.color.getHex(), `${id} 应与叶材质秋卡同源同值（远近基调一致——远景不随卡会破所见即所得）`).toBe(SPECIES_LEAF_AUTUMN[id]!().color.getHex());
      }
      expect(autumn.trunkMaterial.color.getHex(), `${id} 干柱色不随卡（冠变干不变）`).toBe(species.trunkColor);
      expect(autumn.trunkMaterial.color.getHex(), `${id} 干柱色与 default 套一致`).toBe(def.trunkMaterial.color.getHex());
      // program 不增 + GLSL 零变化：同键、注入产物逐位相等（crownColor 走构造色 uniform 通道）
      expect(autumn.cardMaterial.customProgramCacheKey!(), `${id} card 键不随卡分叉`).toBe(def.cardMaterial.customProgramCacheKey!());
      expect(autumn.depthMaterial.customProgramCacheKey!(), `${id} depth 键不随卡分叉`).toBe(def.depthMaterial.customProgramCacheKey!());
      expect(inject(autumn.cardMaterial).vertexShader, `${id} 风动/相位零随卡`).toBe(inject(def.cardMaterial).vertexShader);
      expect(inject(autumn.cardMaterial).fragmentShader, `${id} 变奏域/透射零随卡（透射预留位无填充）`).toBe(inject(def.cardMaterial).fragmentShader);
    }
  });

  it('未命中回物种表：缺省 / 显式 default / 未知 id = 现行行为；无行树种（如 camphor）autumn 亦回物种表；键不随卡分叉', () => {
    const species = BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_ginkgo']!;
    for (const preset of [undefined, 'default', 'no-such-card'] as (string | undefined)[]) {
      const set = createBroadleafCanopyMaterials('asset_tree_ginkgo', preset);
      expect(set.cardMaterial.color.getHex()).toBe(species.crownColor); // 未命中 = 物种表行为逐位一致
    }
    for (const id of BROADLEAF_CANOPY_MATERIAL_ASSET_IDS) {
      const def = createBroadleafCanopyMaterials(id);
      const autumn = createBroadleafCanopyMaterials(id, 'autumn'); // 12 树有行（ginkgo + 024.2 批一 4 树 + 024.2 批二 2 树 + 024.3 批二 4 树 + T012.2 metasequoia），其余回物种表
      // T014.4 nandina 远近分层第二例（vs osmanthus 亮混分层——**混相分层**）：autumn 行 =
      // crownAutumn 0x7b3a41（65:25:10 红叶×绿叶×红果远读混相——profile 冻结表设位）≠
      // 近景 autumn 卡构造色 0x8e3040（键控场红紫端——GLSL 域内 mix 端非基调）——远读
      // 混相与近景键控端的三端锚分工（meta swatch 同 crownAutumn 三处同源）
      const expected = id === 'asset_shrub_nandina'
        ? NANDINA_PRESET_COLOR_ANCHORS.crownAutumn
        : SPECIES_LEAF_AUTUMN[id] !== undefined
          ? SPECIES_LEAF_AUTUMN[id]!().color.getHex()
          : BROADLEAF_CANOPY_MATERIAL_SPECIES[id]!.crownColor;
      expect(autumn.cardMaterial.color.getHex(), `${id} autumn 冠色（有行 = 覆写值 / 无行 = 物种表）`).toBe(expected);
      expect(autumn.cardMaterial.customProgramCacheKey!()).toBe(def.cardMaterial.customProgramCacheKey!()); // 键不随卡分叉（program 不增）
      expect(autumn.trunkMaterial.color.getHex()).toBe(def.trunkMaterial.color.getHex()); // 干柱色恒不随卡
    }
  });

  it('conifer 首例色锚（T012.1 Step 3a 锁色、Step 3c 物种表行回填收口）：BROADLEAF_CANOPY_CROWN_PRESETS.asset_tree_cedrus.default = 0x6b8273（灰绿-蓝绿中调——三处同源之一：canopy 覆写行 ↔ meta presets swatch #6b8273 ↔ cedrusMaterials 针叶构造色 sun/shade 严格中点；覆写值 = 物种表 crownColor 同值，default 命中与未命中行为逐位一致——本 describe 其余 it 经 ASSET_IDS 循环已覆盖 cedrus 完整 drift-lock）', () => {
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_cedrus']?.['default']?.crownColor).toBe(0x6b8273);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_cedrus']?.['default']?.crownColor).toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_cedrus']!.crownColor);
  });

  it('conifer 第二例色锚（T012.2 Step 3a 先锁色 + Step 3c 物种表行回填收口——双卡 default+autumn 两行；drift-lock 循环经 ASSET_IDS 已覆盖 metasequoia 完整对账）：default = 0x8ab65a（主语境 9 月末亮黄绿——s04 Observed + FoC "yellowish green"；三处同源之一：canopy 覆写行 ↔ meta presets swatch #8ab65a ↔ metasequoiaMaterials 羽卡构造色 default 行；覆写值 = 物种表 crownColor 同值，default 命中与未命中行为逐位一致——同 cedrus 先例）/ autumn = 0xa55d2c（锈橙-红褐四源中值偏红褐 + s10 Observed——与 metasequoiaMaterials autumn 卡基调同源同值）', () => {
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_metasequoia']?.['default']?.crownColor).toBe(0x8ab65a);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_metasequoia']?.['autumn']?.crownColor).toBe(0xa55d2c);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_metasequoia']?.['default']?.crownColor).toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_metasequoia']!.crownColor);
  });

  it('conifer 第三例色锚（T012.3 Step 3a 先锁色 + Step 3c 物种表行回填收口——default 单卡〔常绿无季相证据不建卡，待裁决位 4〕；drift-lock 循环经 ASSET_IDS 已覆盖 juniperus 完整对账）：default = 0x4a5d47（深绿-暗绿带灰蓝霜调——Spec §5.1 Verified+Observed「密实无层冠体 + 深绿-蓝绿灰色调」远景第一读向；三处同源之一：canopy 覆写行 ↔ meta presets swatch #4a5d47 ↔ juniperusMaterials 绳卡构造色 needleColorSun 0x64785e / needleColorShade 0x2f4230 严格中点〔cedrus 常绿构造中点式〕；覆写值 = 物种表 crownColor 同值，default 命中与未命中行为逐位一致——同两先例）', () => {
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_juniperus']?.['default']?.crownColor).toBe(0x4a5d47);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_juniperus']?.['default']?.crownColor).toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_juniperus']!.crownColor);
    // 常绿单卡终态：无 autumn 行（三源无秋色语句阴性 + deep green 全年稳定——D44 #1/#7 不投机建卡）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_juniperus']?.['autumn']).toBeUndefined();
  });

  it('conifer 第四例色锚（T012.4 Step 3a 先锁色 + Step 3c 物种表行回填收口——default 单卡〔常绿无季相证据不建卡，待裁决位 4〕；drift-lock 循环经 ASSET_IDS 已覆盖 bungeana 完整对账）：default = 0x606d47（深绿-中绿带黄绿调——Spec §5.2「疏散半透光冠体 + 黄绿-灰绿域」远景第一读向；三处同源之一：canopy 覆写行 ↔ meta presets swatch #606d47 ↔ bungeanaMaterials 束卡构造色 needleColorSun 0x77864f / needleColorShade 0x49543e 严格中点〔cedrus/juniperus 常绿构造中点式第三例，3b 已同值交付对账一致〕；覆写值 = 物种表 crownColor 同值，default 命中与未命中行为逐位一致——同三先例）', () => {
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_bungeana']?.['default']?.crownColor).toBe(0x606d47);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_bungeana']?.['default']?.crownColor).toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_bungeana']!.crownColor);
    // 常绿单卡终态：无 autumn 行（三源无秋色语句阴性 + 深绿-中绿全年稳定——D44 #1/#7 不投机建卡）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_bungeana']?.['autumn']).toBeUndefined();
  });

  it('conifer 第五例色锚（T012.6 Step 3a 先锁色——龙柏轻轨首例；Step 3c 物种表行已落地回填，SPECIES 对账句收口——沿四先例「3a 锁色 + 3c 收口」节奏）：default = 0x406d46（鲜绿/翠绿域——Spec §5.1 四源同向〔FRPS「后呈翠绿色」+ Bean\'s vivid green + NC vivid bluish-green + 广西大「颜色翠绿」〕远景第一读向，vs 圆柏深绿蓝灰霜调 0x4a5d47——族内第 5 色相数据点；三处同源之一：canopy 覆写行 ↔ meta presets swatch #406d46 ↔ kaizukaMaterials 绳卡构造色 needleColorSun 0x548a58 / needleColorShade 0x2b5034 严格中点〔cedrus/juniperus/bungeana 常绿构造中点式第四例，3b 已同值交付〕——本 it 以 profile 针色组重算中点锁同源〔色值零内嵌红线〕；覆写值 = 物种表 crownColor 同值，default 命中与未命中行为逐位一致——同四先例）', () => {
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_kaizuka']?.['default']?.crownColor).toBe(0x406d46);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_kaizuka']?.['default']?.crownColor).toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_kaizuka']!.crownColor);
    // 三处同源锁（profile 针色组严格中点重算——入口 constructDefaultSwatch 同式）
    const sun = KAIZUKA_SLOT0_PROFILE.needleMaterial.needleColorSun;
    const shade = KAIZUKA_SLOT0_PROFILE.needleMaterial.needleColorShade;
    const midpoint =
      (Math.round((((sun >> 16) & 0xff) + ((shade >> 16) & 0xff)) / 2) << 16) |
      (Math.round((((sun >> 8) & 0xff) + ((shade >> 8) & 0xff)) / 2) << 8) |
      Math.round(((sun & 0xff) + (shade & 0xff)) / 2);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_kaizuka']?.['default']?.crownColor, '覆写行 = profile 针色组严格中点（常绿构造中点式第四例）').toBe(midpoint);
    // 常绿单卡终态：无 autumn 行（四源无秋色语句阴性 +「四季常青」Verified——D44 #1/#7 不投机建卡）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_kaizuka']?.['autumn']).toBeUndefined();
  });

  it('花木族首例色锚（T013.1 Step 3b 先锁冠色行 + Step 3c 物种表行回填收口——**双卡 default+foliage 两行，卡 = 季相语义非色相变体**）：default = 0xf0e8ec（花期满树繁花白粉晕——Spec §5.1 三源 Verified + 照片双问；三处同源之一：canopy 覆写行 ↔ meta presets swatch #f0e8ec ↔ yedoensisMaterials YEDOENSIS_FLOWER_CARD_COLOR〔3b 已同值交付〕；覆写值 = 物种表 crownColor 同值——**本资产物种表值 = default 花卡构造色**〔花先叶开放，default 即花期相——vs 族内「= 叶材质构造色」惯例的记档偏离；undefined-preset（散布恒 default 卡）兜底位 = 花相白〕，default 命中与未命中行为逐位一致——沿五先例）/ foliage = 0x6fa24a（花后亮绿——Spec §5.3 NC "Bright green" + 嫩枝绿；与 YEDOENSIS_LEAF_CARD_COLOR 同源同值 = createYedoensisCanopyMaterial〈high, foliage〉构造色——远景所见即所得 drift-lock）；无 autumn 行（黑核果 0.7–1cm 信号弱不建模——花果账目三判据，归 Constraints）', () => {
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_yedoensis']?.['default']?.crownColor).toBe(0xf0e8ec);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_yedoensis']?.['default']?.crownColor).toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_yedoensis']!.crownColor); // 物种表 = default 花卡构造色（undefined-preset 兜底 = 花相白）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_yedoensis']?.['foliage']?.crownColor).toBe(0x6fa24a);
    // foliage 远近基调同源 drift-lock（叶卡构造色 ↔ canopy 覆写行——同 metasequoia autumn 双卡先例）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_yedoensis']?.['foliage']?.crownColor).toBe(createYedoensisCanopyMaterial('high', 'foliage').color.getHex());
    expect(createBroadleafCanopyMaterials('asset_tree_yedoensis', 'foliage').cardMaterial.color.getHex(), 'foliage 覆写生效').toBe(0x6fa24a);
    expect(createBroadleafCanopyMaterials('asset_tree_yedoensis', 'foliage').trunkMaterial.color.getHex(), '干柱色不随卡（冠变干不变——两卡干/骨架/皮同渲）').toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_yedoensis']!.trunkColor);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_yedoensis']?.['autumn']).toBeUndefined(); // 无秋色卡（果不建模 Constraints——非季相卡位）
  });

  it('花木族第二例色锚（T013.2 Step 3b 先锁冠色行 + Step 3c 物种表行回填收口——**双卡 default+blossom 两行，yedoensis 镜像语义**：default = 长季紫叶满冠 / blossom = 花季花叶同放）：default = 0x6f2637（claret 紫红——Spec §5.1 Bean 叶色三段序列〔Beans〕成叶主锚 + 照片双问紫红-青铜带；**canopy 第三色相首例**：白粉花相 yedoensis-default / 亮绿叶相 yedoensis-foliage 后库内首个紫红叶相冠色块；三处同源之一：canopy 覆写行 ↔ meta presets swatch #6f2637 ↔ cerasiferaMaterials CERASIFERA_LEAF_CARD_COLOR〔3b 已同值交付〕；覆写值 = 物种表 crownColor 同值——**本资产物种表值 = default 紫叶卡构造色**〔散布 undefined-preset 兜底 = 紫叶相——yedoensis 花相白兜底的镜像记档〕，default 命中与未命中行为逐位一致——沿 yedoensis 先例）/ blossom = 0xf3dfe6（花季粉白偏粉端——R−G = 20 vs yedoensis #f0e8ec R−G = 8 分征；与 CERASIFERA_FLOWER_CARD_COLOR 同源同值 = createCerasiferaCanopyMaterial〈high, "blossom"〉构造色——远景所见即所得 drift-lock）；无 autumn 行（紫红小核果三判据全否不建模——Constraints，非季相卡位）', () => {
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_cerasifera']?.['default']?.crownColor).toBe(0x6f2637);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_cerasifera']?.['default']?.crownColor).toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_cerasifera']!.crownColor); // 物种表 = default 紫叶卡构造色（undefined-preset 兜底 = 紫叶相）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_cerasifera']?.['blossom']?.crownColor).toBe(0xf3dfe6);
    // blossom 远近基调同源 drift-lock（花卡构造色 ↔ canopy 覆写行——同 yedoensis foliage 双卡先例）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_cerasifera']?.['blossom']?.crownColor).toBe(createCerasiferaCanopyMaterial('high', 'blossom').color.getHex());
    expect(createBroadleafCanopyMaterials('asset_tree_cerasifera', 'blossom').cardMaterial.color.getHex(), 'blossom 覆写生效').toBe(0xf3dfe6);
    expect(createBroadleafCanopyMaterials('asset_tree_cerasifera', 'blossom').trunkMaterial.color.getHex(), '干柱色不随卡（冠变干不变——两卡干/骨架/皮同渲）').toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_cerasifera']!.trunkColor);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_cerasifera']?.['autumn']).toBeUndefined(); // 无秋色卡（果不建模 Constraints——非季相卡位）
  });

  it('花木族第三例色锚（T013.3 Step 3b 先锁冠色行 + Step 3c 物种表行回填收口——**双卡 default+foliage 两行，yedoensis 型直接复制第二例**：default = 花期淡红重瓣满壳 / foliage = 花后绿叶）：default = 0xf0ccd8（淡红——FRPS f. duplex「花重瓣，淡红色」主锚 + 双问淡粉-玫瑰粉带中值；**花色谱第三系身份锚**：R−G = 36，谱系色域链 yedoensis 白主调 8 → cerasifera 粉白 20 → persica 淡红 36——白粉/粉红花相后库内首个淡红主调花相冠色块；三处同源之一：canopy 覆写行 ↔ profile 色锚 PERSICA_FLOWER_CARD_COLOR〔3b import 消费单源〕↔ meta presets swatch〔3a〕；覆写值 = 物种表 crownColor 同值——**本资产物种表值 = default 花卡构造色**〔先花后叶，default 即花期相——yedoensis 同型第二例；undefined-preset（散布恒 default 卡）兜底位 = 淡红花相〕，default 命中与未命中行为逐位一致——沿两先例）/ foliage = 0x5f9247（花后标准绿——NC "Green" 词集无 bright 限定；与 persicaMaterials PERSICA_LEAF_CARD_COLOR 同源同值 = createPersicaCanopyMaterial〈high, "foliage"〉构造色——远景所见即所得 drift-lock；meta swatch 3a 工程起步值「#6fa24a」已于 2026-10-02 校准护栏一轮换值「#5f9247」对齐收口、2026-11-17 import 锚定回填清账——差异归档闭环）；无 autumn 行（果三判据全否不建模——Constraints，非季相卡位）', () => {
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_persica']?.['default']?.crownColor).toBe(0xf0ccd8);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_persica']?.['default']?.crownColor).toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_persica']!.crownColor); // 物种表 = default 花卡构造色（undefined-preset 兜底 = 淡红花相）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_persica']?.['foliage']?.crownColor).toBe(0x5f9247);
    // foliage 远近基调同源 drift-lock（叶卡构造色 ↔ canopy 覆写行——yedoensis/cerasifera 双卡先例同法）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_persica']?.['foliage']?.crownColor).toBe(createPersicaCanopyMaterial('high', 'foliage').color.getHex());
    expect(createBroadleafCanopyMaterials('asset_tree_persica', 'foliage').cardMaterial.color.getHex(), 'foliage 覆写生效').toBe(0x5f9247);
    expect(createBroadleafCanopyMaterials('asset_tree_persica', 'foliage').trunkMaterial.color.getHex(), '干柱色不随卡（冠变干不变——两卡干/骨架/皮同渲）').toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_persica']!.trunkColor);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_persica']?.['autumn']).toBeUndefined(); // 无秋色卡（果不建模 Constraints——非季相卡位）
  });

  it('花木族第四例色锚（T013.4 Step 3b 先锁冠色行 + Step 3c 物种表行回填收口——**双卡 default+foliage 两行，yedoensis 型直接复制第三例**：default = 花期白-淡粉单瓣满壳裸枝 / foliage = 花后绿叶满冠；**色值经 MUME_PRESET_COLOR_ANCHORS import 消费——三处同源之三，禁手写字面量**）：default = MUME_PRESET_COLOR_ANCHORS.flower 0xf2e1e5（白-淡粉水红——**白系回环第二点**：R−G = 17 谱系链 yedoensis 白主调 8 → mume 17 → cerasifera 粉白 20 → persica 淡红 36 的淡粉端扩展档——同色域花型谱系分化〔团簇缺刻 vs 单生圆瓣平开〕承担互斥；三处同源之一：mumeMaterials MUME_FLOWER_CARD_COLOR ↔ 本行〔经资产侧 MUME_PRESET_COLOR_ANCHORS import〕↔ meta presets swatch〔3a import 同源〕；覆写值 = 物种表 crownColor 同值——**本资产物种表值 = default 花卡构造色**〔先花后叶，default 即花期相——yedoensis 同型第三例；undefined-preset（散布恒 default 卡）兜底位 = 花相白-淡粉〕，default 命中与未命中行为逐位一致——沿三先例）/ foliage = MUME_PRESET_COLOR_ANCHORS.leaf 0x649a4c（花后 rich green 中值——Spec「灰绿色」〔FRPS〕vs "rich green above"〔NC〕张力取中值记档；与 mumeMaterials MUME_LEAF_CARD_COLOR 同源同值 = createMumeCanopyMaterial〈high, "foliage"〉构造色——远景所见即所得 drift-lock）；无 autumn 行（梅果三判据全否不建模——Constraints，非季相卡位）', () => {
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_mume']?.['default']?.crownColor).toBe(MUME_PRESET_COLOR_ANCHORS.flower);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_mume']?.['default']?.crownColor).toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_mume']!.crownColor); // 物种表 = default 花卡构造色（undefined-preset 兜底 = 花相白-淡粉）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_mume']?.['foliage']?.crownColor).toBe(MUME_PRESET_COLOR_ANCHORS.leaf);
    // foliage 远近基调同源 drift-lock（叶卡构造色 ↔ canopy 覆写行——三先例双卡同法）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_mume']?.['foliage']?.crownColor).toBe(createMumeCanopyMaterial('high', 'foliage').color.getHex());
    expect(createBroadleafCanopyMaterials('asset_tree_mume', 'foliage').cardMaterial.color.getHex(), 'foliage 覆写生效').toBe(MUME_PRESET_COLOR_ANCHORS.leaf);
    expect(createBroadleafCanopyMaterials('asset_tree_mume', 'foliage').trunkMaterial.color.getHex(), '干柱色不随卡（冠变干不变——两卡干/骨架/皮同渲）').toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_mume']!.trunkColor);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_mume']?.['autumn']).toBeUndefined(); // 无秋色卡（果不建模 Constraints——非季相卡位）
  });

  it('花木族第五例色锚（T013.5 Step 3b 先锁冠色行 + Step 3c 物种表行回填收口——**双卡 default+blossom 两行，cerasifera 镜像语义第二例**：default = 长季绿叶满冠 / blossom = 花季花叶同放混布；**色值经 SPECTABILIS_PRESET_COLOR_ANCHORS import 消费——三处同源之三，禁手写字面量**）：default = SPECTABILIS_PRESET_COLOR_ANCHORS.leaf 0x6aa14d（嫩绿 rich green 带——Spec 成叶色文字缺口中绿工程档 + 照片 bright green 读向；新叶红褐否定性直承——blossom 幼叶与 default 成叶共用色域无键控；亮度链 mume #649a4c < spectabilis < 东京樱花 #6fa24a；三处同源之一：spectabilisMaterials SPECTABILIS_LEAF_CARD_COLOR ↔ 本行〔经资产侧 SPECTABILIS_PRESET_COLOR_ANCHORS import〕↔ meta presets swatch〔3a import 同源〕；覆写值 = 物种表 crownColor 同值——**本资产物种表值 = default 绿叶卡构造色**〔花叶同放型 default=绿叶语义，cerasifera 紫叶兜底的镜像第二例；undefined-preset（散布恒 default 卡）兜底位 = 绿叶相〕，default 命中与未命中行为逐位一致——沿四先例）/ blossom = SPECTABILIS_PRESET_COLOR_ANCHORS.flower 0xf4eaed（开白主锚——**白系近白端第二点**：R−G = 10 谱系链 yedoensis 白 8 → spectabilis 10 → mume 17 → cerasifera 粉白 20 → persica 淡红 36；蕾深粉 0xe7abc0 → 开白双色时相族内独有，远景冠色块取花相主调；与 spectabilisMaterials SPECTABILIS_FLOWER_CARD_COLOR 同源同值 = createSpectabilisCanopyMaterial〈high, "blossom"〉构造色——远景所见即所得 drift-lock）；无 autumn 行（海棠果三判据全否不建模——Bean 原句 "far less ornamental in fruit" 承重 + 季节诚实性，Constraints，非季相卡位）', () => {
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_spectabilis']?.['default']?.crownColor).toBe(SPECTABILIS_PRESET_COLOR_ANCHORS.leaf);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_spectabilis']?.['default']?.crownColor).toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_spectabilis']!.crownColor); // 物种表 = default 绿叶卡构造色（undefined-preset 兜底 = 绿叶相——cerasifera 镜像第二例）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_spectabilis']?.['blossom']?.crownColor).toBe(SPECTABILIS_PRESET_COLOR_ANCHORS.flower);
    // blossom 远近基调同源 drift-lock（花卡构造色 ↔ canopy 覆写行——四先例双卡同法）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_spectabilis']?.['blossom']?.crownColor).toBe(createSpectabilisCanopyMaterial('high', 'blossom').color.getHex());
    expect(createBroadleafCanopyMaterials('asset_tree_spectabilis', 'blossom').cardMaterial.color.getHex(), 'blossom 覆写生效').toBe(SPECTABILIS_PRESET_COLOR_ANCHORS.flower);
    expect(createBroadleafCanopyMaterials('asset_tree_spectabilis', 'blossom').trunkMaterial.color.getHex(), '干柱色不随卡（冠变干不变——两卡干/骨架/皮同渲）').toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_spectabilis']!.trunkColor);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_spectabilis']?.['autumn']).toBeUndefined(); // 无秋色卡（果不建模 Constraints——非季相卡位）
  });

  it('花木族第六例色锚（T013.6 Step 3b 先锁冠色行 + Step 3c 物种表行回填收口——**双卡 default+blossom 两行，cerasifera 镜像语义第三例**：default = 长季绿叶满冠 / blossom = 花季花叶同放混布；**色值经 MICROMALUS_PRESET_COLOR_ANCHORS import 消费——三处同源之三，禁手写字面量；单源在 profile〔纯数据文件〕第三种 DAG**）：default = MICROMALUS_PRESET_COLOR_ANCHORS.leaf 0x6aa14d（嫩绿 rich green 带——spectabilis 工程沿用同值〔苹果属同绿对——冠色互异 it 记档例外〕，blossom 幼叶与 default 成叶共用色域无键控；三处同源之一：micromalusMaterials MICROMALUS_LEAF_CARD_COLOR ↔ 本行〔经 profile 侧 ANCHORS import〕↔ meta presets swatch〔asset 表 hexOf 派生〕；覆写值 = 物种表 crownColor 同值——**本资产物种表值 = default 绿叶卡构造色**〔花叶同放型 default=绿叶语义，cerasifera 紫叶兜底的镜像第三例；undefined-preset（散布恒 default 卡）兜底位 = 绿叶相〕，default 命中与未命中行为逐位一致——沿五先例）/ blossom = MICROMALUS_PRESET_COLOR_ANCHORS.crownBlossom 0xe1d2d2（**远距混相偏粉端工程定档——粉系主花色首例：R−G = 15，远距混相 10–15 带偏粉端〔照片远距 (215,205,205)–(225,210,210) 读向〕；Step 1 裁定 3 三端锚纪律——**远景冠色块取远距混相主调，非近景开瓣锚 flower #eecdda（R−G 33）/ 瓣心 petalCore #faf8f6**：谱系链 yedoensis 白 8 → spectabilis 10 → mume 17 → micromalus 混相粉 15 → cerasifera 粉白 20 → persica 淡红 36；crownBlossom 锚即为本行设〔冻结接口①「CROWN_PRESETS blossom 行用」位〕——vs spectabilis blossom 行取 flower 主锚的差异 = 远距端与近色端的三端锚分工记档）；无 autumn 行（果不建模第六例——红果 1–1.5cm 顶凹基洼三判据全否〔果卡线族门候选首位记档〕，Constraints，非季相卡位）', () => {
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_micromalus']?.['default']?.crownColor).toBe(MICROMALUS_PRESET_COLOR_ANCHORS.leaf);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_micromalus']?.['default']?.crownColor).toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_micromalus']!.crownColor); // 物种表 = default 绿叶卡构造色（undefined-preset 兜底 = 绿叶相——cerasifera 镜像第三例）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_micromalus']?.['blossom']?.crownColor).toBe(MICROMALUS_PRESET_COLOR_ANCHORS.crownBlossom);
    // blossom 三端锚分工锁：覆写行 = 远距混相端 crownBlossom，刻意 ≠ 近景开瓣锚 flower /
    // 瓣心 petalCore（朵级近色归 micromalusMaterials SDF 域——远冠混相 vs 近景朵级双端各表）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_micromalus']?.['blossom']?.crownColor).not.toBe(MICROMALUS_PRESET_COLOR_ANCHORS.flower);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_micromalus']?.['blossom']?.crownColor).not.toBe(MICROMALUS_PRESET_COLOR_ANCHORS.petalCore);
    // blossom 覆写生效（远景所见即所得——远冠粉花相）+ 干柱色不随卡（冠变干不变：两卡
    // 干/骨架/皮同渲——第 19 语言 spectabilis 变体直接复制灰褐）
    expect(createBroadleafCanopyMaterials('asset_tree_micromalus', 'blossom').cardMaterial.color.getHex(), 'blossom 覆写生效').toBe(MICROMALUS_PRESET_COLOR_ANCHORS.crownBlossom);
    expect(createBroadleafCanopyMaterials('asset_tree_micromalus', 'blossom').trunkMaterial.color.getHex(), '干柱色不随卡（冠变干不变——两卡干/骨架/皮同渲）').toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_micromalus']!.trunkColor);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_micromalus']?.['autumn']).toBeUndefined(); // 无秋色卡（果不建模第六例——果卡线族门候选首位记档，非季相卡位）
  });

  it('花木族第七例色锚（T013.7 Step 3c——**双卡 default+blossom 两行，cerasifera 镜像语义第四例**：default = 长季绿叶满冠 / blossom = 夏季花叶同放混布〔圆锥序卡 0.55 花外缘层 + 成叶 0.40 + 裸枝 0.05〕；**色值经 LAGERSTROEMIA_PRESET_COLOR_ANCHORS import 消费——三处同源之三，禁手写字面量；单源在 profile〔纯数据文件〕第三种 DAG 直接复制**）：default = LAGERSTROEMIA_PRESET_COLOR_ANCHORS.leaf 0x55924d（成叶中绿工程档【三志书成叶色文字缺口 Spec §5.2 Unknown 定档——**避开既有 24 树种冠色值全仓零碰撞**，G−R = 61 标准绿 vs spectabilis/micromalus 0x6aa14d 独立取值〕；blossom 成叶与 default 成叶共用域——夏花无幼叶相零键控；三处同源之一：lagerstroemiaMaterials LAGERSTROEMIA_LEAF_CARD_COLOR ↔ 本行〔经 profile 侧 ANCHORS import〕↔ meta presets swatch〔asset 表 hexOf 派生〕；覆写值 = 物种表 crownColor 同值——**本资产物种表值 = default 绿叶卡构造色**〔花叶同放型 default=绿叶语义，cerasifera 紫叶兜底的镜像第四例；undefined-preset（散布恒 default 卡）兜底位 = 绿叶相〕，default 命中与未命中行为逐位一致——沿六先例）/ blossom = LAGERSTROEMIA_PRESET_COLOR_ANCHORS.crownBlossom 0xcbbfd4（**远距混相紫粉端——谱系链第八点紫端首例：族内首个蓝通道主导花色 B−R = +9**〔任务书裁定 4 紫端三端锚：开瓣缘浅 #e1deeb B−R +10 / 心深 #c8bedc B−R +20 / 蕾 mauve #b5a3cf B−R +26——远景冠色块取远距混相主调非朵级近色，三端锚分工记档；crownBlossom 锚即为本行设〔冻结接口①「CROWN_PRESETS blossom 行用」位〕——远景所见即所得 drift-lock）；无 autumn 行（果不建模第七例——蒴果 1–1.3cm 亚像素三判据全否 + 花果同窗张力记档归任务书，非季相卡位）', () => {
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_lagerstroemia']?.['default']?.crownColor).toBe(LAGERSTROEMIA_PRESET_COLOR_ANCHORS.leaf);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_lagerstroemia']?.['default']?.crownColor).toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_lagerstroemia']!.crownColor); // 物种表 = default 绿叶卡构造色（undefined-preset 兜底 = 绿叶相——cerasifera 镜像第四例）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_lagerstroemia']?.['blossom']?.crownColor).toBe(LAGERSTROEMIA_PRESET_COLOR_ANCHORS.crownBlossom);
    // 紫端三端锚近景端（朵级近色归 lagerstroemiaMaterials SDF 域——远冠混相 vs 近景朵级双端各表）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_lagerstroemia']?.['blossom']?.crownColor).not.toBe(LAGERSTROEMIA_PRESET_COLOR_ANCHORS.petalEdge);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_lagerstroemia']?.['blossom']?.crownColor).not.toBe(LAGERSTROEMIA_PRESET_COLOR_ANCHORS.petalCore);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_lagerstroemia']?.['blossom']?.crownColor).not.toBe(LAGERSTROEMIA_PRESET_COLOR_ANCHORS.bud);
    expect(createBroadleafCanopyMaterials('asset_tree_lagerstroemia', 'blossom').cardMaterial.color.getHex(), 'blossom 覆写生效').toBe(LAGERSTROEMIA_PRESET_COLOR_ANCHORS.crownBlossom);
    expect(createBroadleafCanopyMaterials('asset_tree_lagerstroemia', 'blossom').trunkMaterial.color.getHex(), '干柱色不随卡（冠变干不变——两卡干/骨架/皮同渲第 4 语言冷灰变体）').toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_lagerstroemia']!.trunkColor);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_lagerstroemia']?.['autumn']).toBeUndefined(); // 无秋色卡（果不建模第七例 + 花果同窗张力记档归任务书，非季相卡位）
  });

  it('花木族第八例色锚（T013.8 Step 3c——**双卡 default+blossom 两行，cerasifera 镜像语义第五例**：default = 长季常绿深绿满冠 / blossom = 秋季花叶同放混布〔腋生花簇卡 0.45 + 成叶卡 0.50 + 裸枝 0.05——腋位满冠布点无分层键控〕；**色值经 OSMANTHUS_PRESET_COLOR_ANCHORS import 消费——三处同源之三，禁手写字面量；单源在 profile〔纯数据文件〕第三种 DAG 直接复制**）：default = OSMANTHUS_PRESET_COLOR_ANCHORS.crownLeaf 0x496b4b（**远距冠层深绿——远近分层首例**：leaf 直锚 0x38683a〔三源直锚 lustrous/glossy dark green——族内成叶色罕见有直句锚〕的距离混亮工程定档 ≈ +10% 天光混相；**常绿身份 = 秋冬亦绿冠——香花视觉代理的绿基底〔裁定 10 验收位②〕**；三处同源之一：osmanthusMaterials OSMANTHUS_CROWN_LEAF_COLOR ↔ 本行〔经 profile 侧 ANCHORS import〕↔ meta presets swatch〔asset 表 hexOf 派生〕；覆写值 = 物种表 crownColor 同值——**本资产物种表值 = 远距定档 crownLeaf 非 near-view 记账位 leaf**〔花叶同放型 default=绿叶语义第五例，cerasifera 紫叶兜底的镜像第五例；undefined-preset（散布恒 default 卡）兜底位 = 常绿深绿相〕，default 命中与未命中行为逐位一致——沿七先例）/ blossom = OSMANTHUS_PRESET_COLOR_ANCHORS.crownBlossom 0x889975（**绿冠白点混相端——谱系链第九点淡黄-金黄系首例：族内首黄端〔白/粉/紫三带外新带，R≥G≥B 双轴亮支〕**〔深绿冠 crownLeaf × 腋生黄白点簇层 flower ≈ 60:40 混相工程定档——对齐 M25 覆盖带 [0.30,0.55] 中值 0.42；**非近景朵色两端锚 flower #e6e1b4 / flowerGold #e1b464——远景冠色块取远距混相主调非朵级近色，三端锚分工**；crownBlossom 锚即为本行设〔冻结接口①「CROWN_PRESETS blossom 行用」位〕——远景所见即所得 drift-lock——远冠黄白点层混相 = 香花视觉代理主读向，裁定 10〕）；无 autumn 行（果不建模第八例——核果 1–1.5cm 亚像素三判据全否 + **跨年果窗族内首例**〔秋花 → 跨冬 → 翌年 3 月熟——与身份季错位年跨度〕记档归任务书，非季相卡位）', () => {
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_osmanthus']?.['default']?.crownColor).toBe(OSMANTHUS_PRESET_COLOR_ANCHORS.crownLeaf);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_osmanthus']?.['default']?.crownColor).toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_osmanthus']!.crownColor); // 物种表 = 远距定档 crownLeaf（undefined-preset 兜底 = 常绿深绿相——cerasifera 镜像第五例；远近分层首例）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_osmanthus']?.['default']?.crownColor).not.toBe(OSMANTHUS_PRESET_COLOR_ANCHORS.leaf); // 远近分层自证：远冠 crownLeaf ≠ 近景叶卡记账位 leaf
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_osmanthus']?.['blossom']?.crownColor).toBe(OSMANTHUS_PRESET_COLOR_ANCHORS.crownBlossom);
    // 朵级两端锚近景端（朵级近色归 osmanthusMaterials SDF 域——远冠混相 vs 近景朵级双端各表）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_osmanthus']?.['blossom']?.crownColor).not.toBe(OSMANTHUS_PRESET_COLOR_ANCHORS.flower);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_osmanthus']?.['blossom']?.crownColor).not.toBe(OSMANTHUS_PRESET_COLOR_ANCHORS.flowerGold);
    expect(createBroadleafCanopyMaterials('asset_tree_osmanthus', 'blossom').cardMaterial.color.getHex(), 'blossom 覆写生效').toBe(OSMANTHUS_PRESET_COLOR_ANCHORS.crownBlossom);
    expect(createBroadleafCanopyMaterials('asset_tree_osmanthus', 'blossom').trunkMaterial.color.getHex(), '干柱色不随卡（冠变干不变——两卡干/骨架/皮同渲第 19 语言灰褐平滑变体）').toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_tree_osmanthus']!.trunkColor);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_osmanthus']?.['autumn']).toBeUndefined(); // 无秋色卡（常绿 + 果不建模第八例——跨年果窗记档归任务书，非季相卡位）
  });

  it('灌木族首例色锚（T014.1 Step 3a 先锁色 + 3c 合并对账收口——**双包络 default+clipped 两行〔几何态卡入冠色表首例〕+ 材质级变体不建行**；**色值经 EUONYMUS_PRESET_COLOR_ANCHORS import 消费——三处同源之三，禁手写字面量；单源在材质侧〔mume 同型 DAG——profile 未含 preset 色锚位记档〕；**合并对账裁定 2026-10-04：3a 先锁色 #3d6b45 与 3b 锚 leaf #356844 分叉——3b 锚胜出**〔kaizuka/metasequoia「3a 先锁色、构造色落地后对账」先例；#356844 全仓零碰撞——vs 物种表既有 26 行冠色 + 本表覆写行全部色值三轴分立记档〕**）：default = EUONYMUS_PRESET_COLOR_ANCHORS.leaf **0x356844 深绿蜡亮**（Spec §5.1 四源——FRPS「叶革质，有光泽」/ Bean\'s "dark polished green" / NC State "Waxy, lustrous, dark green"：常绿深绿圆丘/绿篱剪影 = 远距第一读向；**近远共用 leaf 直锚无分层——vs osmanthus 远近分层首例的反向记档：任务书裁定冠色 = 锚表 leaf**）/ clipped = ANCHORS.clippedLeaf（= leaf 同值——**修剪不改叶色**，结构级变体卡冠色不变的覆写自证；覆写值 = 物种表 crownColor 同值，default/clipped 命中与未命中行为逐位一致——沿族先例）；aurea/albo 不建行（**材质级变体 500 面级 canopy 观距变体边带不可辨——未命中行 = 物种表 default 兜底**，覆写表语义自证）；无 autumn 行（常绿 + 果不建模〔灌木族果卡线候选首位归族门〕——非季相卡位）', () => {
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_euonymus']?.['default']?.crownColor).toBe(EUONYMUS_PRESET_COLOR_ANCHORS.leaf);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_euonymus']?.['clipped']?.crownColor).toBe(EUONYMUS_PRESET_COLOR_ANCHORS.clippedLeaf);
    expect(EUONYMUS_PRESET_COLOR_ANCHORS.clippedLeaf, 'clippedLeaf = leaf 同值（剪切注记非色差——结构级变体冠色不变）').toBe(EUONYMUS_PRESET_COLOR_ANCHORS.leaf);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_euonymus']?.['default']?.crownColor).toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_shrub_euonymus']!.crownColor); // 物种表 = leaf 直锚（undefined-preset 兜底 = 常绿深绿圆丘相——散布链恒 default 卡）
    // 材质级变体不建行：aurea/albo 未命中回物种表 default 兜底（覆写表缺行 = 兜底行为自证）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_euonymus']?.['aurea']).toBeUndefined();
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_euonymus']?.['albo']).toBeUndefined();
    expect(createBroadleafCanopyMaterials('asset_shrub_euonymus', 'clipped').cardMaterial.color.getHex(), 'clipped 覆写生效').toBe(EUONYMUS_PRESET_COLOR_ANCHORS.clippedLeaf);
    expect(createBroadleafCanopyMaterials('asset_shrub_euonymus', 'aurea').cardMaterial.color.getHex(), 'aurea 未建行回物种表 default 兜底').toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_shrub_euonymus']!.crownColor);
    expect(createBroadleafCanopyMaterials('asset_shrub_euonymus', 'clipped').trunkMaterial.color.getHex(), '干柱色不随卡（冠变干不变——四卡干/骨架/皮同渲枝龄梯度）').toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_shrub_euonymus']!.trunkColor);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_euonymus']?.['autumn']).toBeUndefined(); // 无秋色卡（常绿——阴性证据不建卡）
  });

  it('灌木族第二例色锚（T014.2 Step 3c——**双卡 default+blossom 两行〔灌木族首例花相覆写行〕+ 材质级变体不建行**；**色值经 PITTOPORUM_PRESET_COLOR_ANCHORS / PITTOPORUM_CROWN_BLOSSOM_COLOR import 消费——三处同源之三，禁手写字面量；单源在材质侧〔euonymus 同型 DAG〕+ blossom 远读混相派生锚〔asset 入口锚表算术单源导出——osmanthus crownBlossom「锚即为本行设」同型的派生位〕**）：default = ANCHORS.leaf **0x31623e 深绿光亮**（Spec §5 四源「上面深绿色，发亮」——常绿深绿圆丘/绿篱剪影 = 远距第一读向；**近远共用 leaf 直锚无分层——euonymus 同判**〔vs osmanthus 远近分层首例的反向〕；**全仓冠色零碰撞**：最近邻 euonymus leaf 0x356844 (53,104,68) Δ(4,6,6) / osmanthus crownLeaf 0x496b4b (73,107,75) Δ(24,20,13)——三轴均分立无同值行）/ blossom = PITTOPORUM_CROWN_BLOSSOM_COLOR **0x537a57 绿冠泛白花雾（灌木族首例花相远读混相——谱系白系带灌木首点）**：深绿冠 leaf × 顶生白簇点层（白 #f5f2e8 ↔ 乳黄 #e8dcae 同簇转色两端中点 ≈ #efe7cb 为簇色端）按 **82:18** 混相——花簇卡面积占比 ≈16–20%（slot-0 High 花卡 585/全卡 1946 的卡宽域面积折算）远读定档；**三端锚分工锁**：≠ 近景朵色两端锚 flowerWhite/flowerCream（朵级近色归 3b SDF 域——远冠混相 vs 近景朵级双端各表）；variegata 不建行（**材质级变体 500 面级 canopy 观距变体边带不可辨——未命中行 = 物种表 default 兜底**，euonymus aurea/albo 同判）；无 autumn 行（常绿 + 果不建模〔灌木族果卡线候选第三数据点归族门〕）', () => {
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_pittosporum']?.['default']?.crownColor).toBe(PITTOPORUM_PRESET_COLOR_ANCHORS.leaf);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_pittosporum']?.['default']?.crownColor).toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_shrub_pittosporum']!.crownColor); // 物种表 = leaf 直锚（undefined-preset 兜底 = 常绿深绿圆丘相——散布链恒 default 卡）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_pittosporum']?.['blossom']?.crownColor).toBe(PITTOPORUM_CROWN_BLOSSOM_COLOR);
    // 三端锚分工锁：覆写行 = 远读混相端，刻意 ≠ 近景朵色两端锚（朵级近色归 pittosporumMaterials SDF 域）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_pittosporum']?.['blossom']?.crownColor).not.toBe(PITTOPORUM_PRESET_COLOR_ANCHORS.flowerWhite);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_pittosporum']?.['blossom']?.crownColor).not.toBe(PITTOPORUM_PRESET_COLOR_ANCHORS.flowerCream);
    // blossom 覆写生效（远景所见即所得——远冠白花雾相）+ 干柱色不随卡（冠变干不变：三卡干/骨架/皮同渲枝龄梯度）
    expect(createBroadleafCanopyMaterials('asset_shrub_pittosporum', 'blossom').cardMaterial.color.getHex(), 'blossom 覆写生效').toBe(PITTOPORUM_CROWN_BLOSSOM_COLOR);
    expect(createBroadleafCanopyMaterials('asset_shrub_pittosporum', 'blossom').trunkMaterial.color.getHex(), '干柱色不随卡（冠变干不变——三卡干/骨架/皮同渲枝龄梯度）').toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_shrub_pittosporum']!.trunkColor);
    // 材质级变体不建行：variegata 未命中回物种表 default 兜底（覆写表缺行 = 兜底行为自证）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_pittosporum']?.['variegata']).toBeUndefined();
    expect(createBroadleafCanopyMaterials('asset_shrub_pittosporum', 'variegata').cardMaterial.color.getHex(), 'variegata 未建行回物种表 default 兜底').toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_shrub_pittosporum']!.crownColor);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_pittosporum']?.['autumn']).toBeUndefined(); // 无秋色卡（常绿——阴性证据不建卡）
  });

  it('灌木族第三例色锚（T014.3 Step 3c——**双卡 default+blossom 两行〔灌木族第二例花相覆写行——pittosporum 先例第二例〕**；**色值经 VIBURNUM_PRESET_COLOR_ANCHORS import 消费——三处同源之三，禁手写字面量；单源在 profile〔纯数据文件——micromalus/lagerstroemia/osmanthus 第三种 DAG 直接复制，**灌木族首例的 profile 单源位**：014.3 Step 2 起 preset 色锚冻结表落 profile；blossom 远读混相锚 crownBlossom 冻结表直供——无需 asset 入口派生导出〔vs pittosporum PITTOPORUM_CROWN_BLOSSOM_COLOR 的 asset 派生位——冻结表前移的 DAG 演进记档〕〕**）：default = ANCHORS.leaf **0x2e5e40 深绿光泽**（Spec §5.1 四源「上面深绿色有光泽」——(46,94,64) G−R = 48 族内最深绿端；常绿深绿宽幅密丛/绿墙绿屏剪影 = 远距第一读向；**近远共用 leaf 直锚无分层——euonymus/pittosporum 同判**〔vs osmanthus 远近分层首例的反向〕；**全仓冠色零碰撞**：最近邻 ligustrum 0x31592c (49,89,44) / pittosporum leaf 0x31623e (49,98,62) / euonymus leaf 0x356844 (53,104,68)——三轴均分立无同值行）/ blossom = ANCHORS.crownBlossom **0x6a8b74 覆冠白花远读混相**（**「completely covering the plant」覆冠直句 [6] 的高花盖度端**：深绿冠 leaf × 覆冠白花层 flowerWhite ≈ **70:30** 派生锚——vs pittosporum 82:18 照片远距 18.3% 覆盖实测带的更稀端；**非近景朵色两端锚** flowerWhite #f6f4ec / flowerCream #efe7c6〔朵级白→黄白同簇转色归 3b SDF 域——远冠混相 vs 近景朵级双端各表，三端锚分工，osmanthus/pittosporum 同法〕；crownBlossom 锚即为本行设〔profile Step 2 冻结表设位——**3c 像素量化对账输入：M25 白覆盖实测越带回调归主代理对账**〕）；无 clipped 行（裁定 5 不建——盒形包络新契约位记档归族门）/ 无变体行（\'Variegatum\' 查证不成立）/ 无 autumn 行（常绿 + 果不建模〔果卡线第四数据点不支持开线归族门〕——非季相卡位）', () => {
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_viburnum']?.['default']?.crownColor).toBe(VIBURNUM_PRESET_COLOR_ANCHORS.leaf);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_viburnum']?.['default']?.crownColor).toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_shrub_viburnum']!.crownColor); // 物种表 = leaf 直锚（undefined-preset 兜底 = 常绿深绿宽幅密丛相——散布链恒 default 卡）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_viburnum']?.['blossom']?.crownColor).toBe(VIBURNUM_PRESET_COLOR_ANCHORS.crownBlossom);

    // 三端锚分工锁：覆写行 = 远读混相端，刻意 ≠ 近景朵色两端锚（朵级近色归 viburnumMaterials SDF 域）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_viburnum']?.['blossom']?.crownColor).not.toBe(VIBURNUM_PRESET_COLOR_ANCHORS.flowerWhite);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_viburnum']?.['blossom']?.crownColor).not.toBe(VIBURNUM_PRESET_COLOR_ANCHORS.flowerCream);
    // blossom 覆写生效（远景所见即所得——远冠覆冠白花相）+ 干柱色不随卡（冠变干不变：两卡干/骨架/皮同渲枝龄梯度）
    expect(createBroadleafCanopyMaterials('asset_shrub_viburnum', 'blossom').cardMaterial.color.getHex(), 'blossom 覆写生效').toBe(VIBURNUM_PRESET_COLOR_ANCHORS.crownBlossom);
    expect(createBroadleafCanopyMaterials('asset_shrub_viburnum', 'blossom').trunkMaterial.color.getHex(), '干柱色不随卡（冠变干不变——两卡干/骨架/皮同渲枝龄梯度）').toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_shrub_viburnum']!.trunkColor);
    // 无 clipped / 无变体 / 无秋色卡（裁定 5 + 'Variegatum' 不成立 + 常绿果不建模）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_viburnum']?.['clipped']).toBeUndefined();
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_viburnum']?.['variegata']).toBeUndefined();
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_viburnum']?.['autumn']).toBeUndefined();
  });

  it('uTime 注入：提供时三材质（干柱/冠卡/深度程序）同引用；缺省自建——套内三材质同源、两套之间互相独立', () => {
    const injected = { value: 7.5 };
    const set = createBroadleafCanopyMaterials('asset_tree_3a', undefined, injected);
    const cardU = (set.cardMaterial as unknown as { uniforms?: Record<string, { value: number }> }).uniforms;
    const trunkU = (set.trunkMaterial as unknown as { uniforms?: Record<string, { value: number }> }).uniforms;
    expect(cardU!.uTime).toBe(injected); // 注入对象直达（冠卡材质级）
    expect(trunkU!.uTime).toBe(injected); // 干柱材质级同对象
    expect(inject(set.depthMaterial).uniforms.uTime).toBe(injected); // 深度程序绑同一对象（TimeUniformService 广播语义不变——写任一主材质即同值到深度）
    // 缺省自建：套内三材质同源、跨套独立（dispose 安全）
    const setA = createBroadleafCanopyMaterials('asset_tree_3a');
    const setB = createBroadleafCanopyMaterials('asset_tree_3a');
    const aCard = (setA.cardMaterial as unknown as { uniforms?: Record<string, { value: number }> }).uniforms;
    const bCard = (setB.cardMaterial as unknown as { uniforms?: Record<string, { value: number }> }).uniforms;
    expect(aCard!.uTime).not.toBe(bCard!.uTime); // 跨套独立
    expect(aCard!.uTime).toBe((setA.trunkMaterial as unknown as { uniforms?: Record<string, { value: number }> }).uniforms!.uTime); // 套内同源
    expect(aCard!.uTime).toBe(inject(setA.depthMaterial).uniforms.uTime);
    expect(aCard!.uTime).not.toBe(injected); // 自建对象 ≠ 注入对象
  });
});

  it('T014.4 灌木族第四例色锚（Step 3c——**双卡 default+autumn 两行〔族内首例 autumn id 冠色行——观叶季相覆写 T024 域承接 + 果卡线开线首例的冠色面〕；色值经 NANDINA_PRESET_COLOR_ANCHORS import 消费——三处同源之三，禁手写字面量；单源在 profile〔viburnum 灌木首例 DAG 第二例〕**）：default = ANCHORS.leaf 0x2c5a4c（「上面深绿色」FRPS 主锚——(44,90,76) G−R = 46 深绿 + B−R = 32 蓝绿 undertone 保守内置；近远共用 leaf 直锚无分层——euonymus/pittosporum/viburnum 同判；全仓冠色零碰撞：最近邻 viburnum 0x2e5e40 (46,94,64)〔G/B 双轴分立〕/ euonymus 0x356844 (53,104,68) / pittosporum 0x31623e (49,98,62)）/ autumn = ANCHORS.crownAutumn 0x7b3a41（**红叶红果同窗远读混相——65:25:10 = autumn×0.65 + leaf×0.25 + fruit×0.10 派生锚**：P3「约半树红橙铜调叶冠 + 红果同窗」的远读混相〔红叶主导 + 绿叶保留 + 红果点彩〕；**远近分层第二例（混相分层——vs osmanthus 亮混分层）**：≠ 近景 autumn 卡构造色 0x8e3040〔键控场红紫端〕——远读混相基调 vs 近景键控端的 三端锚分工，meta swatch 同 crownAutumn 三处同源；**冠变干不变**：两卡干/骨架/皮相同渲〔presetSplitsGeometry 只分卡内容〕）；无 clipped 行（裁定 6——本种消费形制无修剪几何语义）/ 无变体行（『Nana』/『Fire Power』 不育矮型组与原种身份反向——记档归族门变体线）', () => {
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_nandina']?.['default']?.crownColor).toBe(NANDINA_PRESET_COLOR_ANCHORS.leaf);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_nandina']?.['default']?.crownColor).toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_shrub_nandina']!.crownColor); // default 行 = 物种表同值（undefined-preset 兜底 = 常绿深绿相）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_nandina']?.['autumn']?.crownColor).toBe(NANDINA_PRESET_COLOR_ANCHORS.crownAutumn);
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_nandina']?.['autumn']?.crownColor).not.toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_shrub_nandina']!.crownColor); // autumn 覆写生效 ≠ 物种表
    expect(Object.keys(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_nandina'] ?? {}).sort()).toEqual(['autumn', 'default']); // 两行冻结（卡 id 与 EXPECTED_PRESETS 一致）
  });

  it('T014.5 灌木族第五例色锚（Step 3c——**双卡 default+foliage 两行〔foliage id 域灌木首例语义位——yedoensis/persica/mume 乔木三例后第四消费者〕；色值经 HIBISCUS_PRESET_COLOR_ANCHORS import 消费——三处同源之三，禁手写字面量；单源在 profile〔nandina DAG 直接复制第三例〕**）：default = ANCHORS.crownBlossom **0xc9bdd1 淡紫粉花 × 浓绿叶远距混相**（(201,189,209) B−R = +8 紫端——花色谱淡紫/淡紫粉紫主位的远读统计混相；**观花资产远读身份位**：朵级腋生花卡 @canopy 观距亚像素 ⇒ 花色冠混相经本行承载；**混相分层 default 位首例**：≠ 近景 default 材质记账位 flowerLilac 0xc9b7dd（朵级谱淡紫端——GLSL 域内四端点谱绝对赋值）——远读混相基调 vs 近景朵级谱端的三端锚分工，meta swatch 同 crownBlossom 三处同源〔nandina autumn 混相分层同法；default 命中 = 物种表 crownColor 同值——yedoensis 花相兜底同型第五例〕）/ foliage = ANCHORS.leaf 0x3a6344 盛夏浓绿（无花绿叶态——花后/非盛花读向的绿叶冠；叶色两卡同源〔材质叶域 GLSL 逐字同源——远近所见即所得〕）；**冠变干不变**：两卡干/骨架/皮相同渲〔presetSplitsGeometry 只分卡内容〕）；无 autumn 行（落叶灌木——裸枝冬态与黄叶秋相均非身份级色征，任务书裁定 6 记档归族门季相线）/ 无 clipped 行（消费形制 = 「主供园林观赏用」自然丛——绿篱修剪态归散布线）/ 无变体行（8 变型园艺谱归族门变体线——裁定 5）', () => {
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_hibiscus']?.['default']?.crownColor).toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_shrub_hibiscus']!.crownColor); // default 行 = 物种表同值（undefined-preset 兜底 = 盛花淡紫粉紫混相相——观花资产散布恒 default）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_hibiscus']?.['foliage']?.crownColor).toBe(HIBISCUS_PRESET_COLOR_ANCHORS.leaf);
    // foliage 远近基调同源 drift-lock（叶卡构造色 ↔ canopy 覆写行——花木族双卡先例同法：
    // createHibiscusCanopyMaterial〈high, 'foliage'〉基色 = ANCHORS.leaf 记账位，远冠混相行同值）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_hibiscus']?.['foliage']?.crownColor).toBe(createHibiscusCanopyMaterial('high', 'foliage').color.getHex());
    expect(createBroadleafCanopyMaterials('asset_shrub_hibiscus', 'foliage').cardMaterial.color.getHex(), 'foliage 覆写生效').toBe(HIBISCUS_PRESET_COLOR_ANCHORS.leaf);
    expect(createBroadleafCanopyMaterials('asset_shrub_hibiscus', 'foliage').trunkMaterial.color.getHex(), '干柱色不随卡（冠变干不变——两卡干/骨架/皮同渲）').toBe(BROADLEAF_CANOPY_MATERIAL_SPECIES['asset_shrub_hibiscus']!.trunkColor);
    expect(Object.keys(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_hibiscus'] ?? {}).sort()).toEqual(['default', 'foliage']); // 两行冻结（卡 id 与 EXPECTED_PRESETS 一致）
    expect(BROADLEAF_CANOPY_CROWN_PRESETS['asset_shrub_hibiscus']?.['autumn']).toBeUndefined(); // 无秋色卡（落叶灌木——季相卡位归族门记档）
  });
