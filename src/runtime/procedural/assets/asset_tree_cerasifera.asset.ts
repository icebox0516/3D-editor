/**
 * runtime/procedural/assets/asset_tree_cerasifera.asset —— 程序化植物资产：紫叶李
 * （*Prunus cerasifera* Ehrhart f. *atropurpurea* (Jacq.) Rehd.〔FRPS 38:38 口径——
 * 樱桃李之变型；'Atropurpurea'/'Pissardii' 园艺系名，红叶李 = 同物异名 Inferred〕，
 * 蔷薇科李属落叶小乔木，T013.2 阔叶家族**第十五实例**——**花木族第二成员·彩叶
 * identity 首例 + 花卡语言首个复制消费者**：紫叶长季主视觉 + 早春花叶同放 = 双卡
 * 分源几何〔default 紫叶满冠 / blossom 花叶同放混布——任务书待裁决位 1 裁定，
 * **yedoensis 双卡镜像语义**（default/foliage → default/blossom）——花叶同放类
 * 首例〕；方法复制自东京樱花 asset_tree_yedoensis（双卡分源/花卡语言/确定性账目法
 * 先例）+ triadica/koe 圆头开展档骨架姿态（无拱起漂移——拱起为 yedoensis 伞形专属
 * 语言），公园单干中龄个体 ≈6m〔树高生产锚 4–8 m 域中值——Spec §3 Verified〕）。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32(params.seed)
 * 驱动全部分枝/簇位/卡候选随机量（**rng 消费顺序即契约**：同 seed 逐位同结果；
 * **双卡 rng 恒等**：default/blossom 同槽同 seed 消费次数逐位恒等 76514——骨架/干/
 * 簇位生成不读 preset，preset 只进「消费后映射」〔卡角色散列配比 + 尺寸域键控 +
 * default 壳带存活地板阈值〕，cerasiferaGeometry 模块头设计①②③），几何生成全部在
 * ./tree/cerasifera/cerasiferaGeometry（五级递归分枝 + 锥度枝干 + 末级枝**双卡分源
 * 卡组** + 冠内通透三规则 + 树皮近景微起伏——家族方法整体复制）；紫叶李算法细节：
 * **双卡分源**（default = 紫叶卡满冠〔叶域 v∈[6,7)〕+ 裸枝 5% + 壳带地板 0.98 +
 * **零花卡**；blossom = 花卡 0.55 + 幼叶卡 0.40 + 裸枝 5%、**无壳带地板**〔中档
 * 花叶混布相——配比阈值承载〕——卡人口表 CERASIFERA_CARD_POPULATIONS 键控、骨架/
 * 干/密度场共享）、**花卡语言首个复制消费者**（1 卡 = 1 朵单生花〔稀 2 朵并生——
 * FRPS「花1朵，稀2朵」Verified，vs yedoensis 伞形总状 3–4 朵真簇生：密度结构低一
 * 档，视觉簇由相邻卡成群〕：竖直四边形 2 tri、宽 0.10–0.16 × **长/宽 = 1/0.85 冻结
 * 比例**、法线水平〔方案 A 平移不变 SDF 前提〕、朵/瓣/蕾渐变/瓣缘波状归
 * cerasiferaMaterials SDF 层）、**圆头-卵圆冠**（横展先上举后平展微收 48–64° +
 * upturn 低正→微负链 + 干向长度分级 ×1.08→×0.76 + 角度梯度 +10…12°→−5…−7°——
 * koe/triadica 开展圆头档，**无拱起漂移**）、**低位分枝**（挂高段 0.42–0.64 × 干长
 * 份额 0.52–0.58——FRPS「多分枝」读向）、**第 18 皮语言同系变体几何侧**（光滑基底
 * 最浅档 0.012/{3,6}/drift 10——基色红褐-暗灰偏移/光泽降档由 3b 材质消费）、**果
 * 不建模**（三判据全否零果字段——Constraints 记档 profile 模块头）——全部数值依据
 * docs/research/cerasifera-reference.md Spec 1.0（主代理采样终审零修正 2026-10-02），
 * 逐字段注释见 ./tree/cerasifera/cerasiferaShapeProfile。
 * 形态参数类型 = 阔叶家族契约 ./tree/broadleaf/broadleafShapeProfile 第十五实例；
 * build 内做 morphSeed → slot → profile 路由（profileForSeed O(8) 纯查表，非槽种子
 * 回落 slot-0——公共签名不变，不扩 ProceduralBuild）。params.seed 缺省回落 slot-0
 * 锚点 morphSeed（morphSeedOf('asset_tree_cerasifera', 0)——与 ProceduralSourceCache
 * 传入值逐位一致：无参路径 = 缓存路径 = 同一棵锚点树）。
 * 尺度参照真实乔木：公园单干中龄个体锚 ≈6m 高（树高生产锚 4–8 m 域中值——比
 * yedoensis ≈9m 矮一档）；8 槽带 5.27–6.92m 高 / 4.55–6.20m 宽（proceduralProfile
 * 全槽实测带，2026-10-02 Step 3a 终测 + 参数面回调轮收口复测——见下「涌现回调收口
 * 记档」）；原点 = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/cerasifera/
 * cerasiferaMaterials——park-shader-agent **并行交付中**，冻结接口先行接线（合并
 * 对账点：命名/签名/uv 域/preset 键——见 cerasiferaGeometry 模块头「材质接线」））：
 * createCerasiferaBarkMaterial / createCerasiferaCanopyMaterial(level, preset) /
 * createCerasiferaCanopyDepthMaterial：
 *      0 树皮（主干+五级枝+底盖——纯拓扑 20782 恒等口径）—— createCerasifera
 *        BarkMaterial(level)：红褐-暗灰/暗褐基 + 横向皮孔纹带 + 光泽不强调（第 18
 *        皮语言同系变体——NC State "red-brown to dark gray and smooth with many
 *        horizontal lenticels" Verified [3]；基色偏移/光泽降档主体在材质层，geometry
 *        只管光滑基底微起伏）+ 细枝暗红/小枝两档（FRPS「小枝暗红色」Verified [1]
 *        ——fraxinus 先例语法，近景身份点）；uv = 环向 θ/2π × 弧长 ×0.5（≤≈1.76
 *        ——组 0 私有域）
 *      1 冠卡（花卡 + 叶卡——花卡入卡组：v 域自 v=0 起与皮管弧长域不可同材质共存，
 *        yedoensis 同款组归属）—— createCerasiferaCanopyMaterial(level, preset)：
 *        **按 uv v 域分流**——花域 v∈[0.0, 5.95] 花 SDF（1 朵单生稀 2 并生 + 花梗
 *        1–2.2cm + 花径 2–2.5cm 单瓣 5 枚平开 + 蕾深粉→开白淡粉渐变 + 瓣缘波状
 *        ——横向坐标 dot(position, cross(UP, normal)) 方案 A 重建，vTreePos/
 *        vCardNrm 同名同值接线）/ 叶域 v∈[6.0, 6.97] 叶 SDF（椭圆/卵/倒卵 + **圆钝
 *        锯齿单频低频缓幅载波**——vs yedoensis 尖锐重锯齿两级，近缘分征）+ **叶色
 *        端 preset 键控**（default = 成叶 claret 紫红带〔上面深紫红/下面淡紫灰两面
 *        色差 + 背光透射红紫光晕——彩叶 identity〕/ blossom = 嫩叶宝石红端〔花季
 *        幼叶同框〕）+ 品种域宽（铜红–深紫近黑）材质内 aLeafRand 键控微变幅；u =
 *        逐卡相位（卡内 6 顶点同值——变奏通道，**不得当横向空间坐标用**）+
 *        aLeafRand 逐卡变奏 + 风动（aSeed 整树缓摆 + aBend 快颤两档——花卡与叶卡
 *        同 aBend 契约〔卡组语义〕；树高锚 = 1/实测树高 sophora 同步轮先例——3b
 *        消费）
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（皮 0 / 卡 1，D15 免组膨胀）；
 *      卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial（T009.5 立契）：
 *      build 返回 createCerasiferaCanopyDepthMaterial(level)（档位匹配，分档语义在
 *      工厂内；SDF alpha 与表面材质共享同一 GLSL 字符串——shadow-visual-sop §1.4；
 *      不随卡分叉——v 域双分支恒在，Runtime 跨卡共享一份深度材质）。
 * 卡顶点属性（几何固有，冻结契约沿用）：aLeafRand（逐卡随机 ∈ [0,1)，同卡 6 顶点
 *      同值；皮组恒 0）、aBend（风动摆幅权重，卡内根→尖非降；两角色同契约；皮组
 *      恒 0）；aSeed = 实例级个体相位（InstancedMesh 实例属性——Runtime/D20.4 注入，
 *      几何零提供）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：preset 进
 *      sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类池键原生支持）；**两卡
 *      geometry 不同**（default 紫叶满冠卡人口 vs blossom 花叶混布卡人口——双卡分源
 *      几何），T013.1 3c 修复机制直接复用：ProceduralSourceCache 读 presetSplitsGeometry
 *      令共享键含卡段（跨卡零共享）——本字段为该机制第二消费者；Renderer resolvePoolKey
 *      池键本含卡段无需消费。散布路径 provideSource 不携 preset → 散布实例恒 default
 *      卡（yedoensis 同款记档——非阻塞：default = 紫叶长季主视觉正是散布背景主用例）。
 * 边界：每次调用 new 全部 geometry/material/深度材质（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产不表达）：
 *      花瓣/瓣形/蕾渐变/萼筒钟状/雄蕊蕊盘（归材质 SDF）、圆钝锯齿载波/叶两面色差/
 *      侧脉/背光透射（归材质 SDF）、小枝暗红两档（归材质）、树皮基色偏移/光泽降档
 *      （归材质主体 3b）、紫红小核果（零果字段——三判据）、紫叶品种域宽（材质内
 *      aLeafRand 键控微变幅）、秋叶橙红（品种级单源——季相归材质/风格层）、紫叶
 *      矮樱杂种/× blireana 重瓣转绿/垂枝红叶黑叶花叶变型（口径排除域外）——详见
 *      cerasiferaShapeProfile 模块头。
 * LOD（T013.2 三档交付，家族方法逐位复制）：build 透传 params.level（缺省 'high'——
 *      旧无参路径逐位不变）到几何与皮/卡材质工厂；三档同 rng 流同骨架/簇位/卡角色
 *      决策（档间不变量、Mid ⊂ High 掩码口径与发射计划见 cerasiferaGeometry 模块头；
 *      Mid 卡掩码 10 选 6、Low 壳卡〔default 紫叶壳 / blossom 逐簇混布壳〕），材质档位
 *      变体与 customProgramCacheKey 档位唯一在 cerasiferaMaterials；levels 声明三档
 *      （D27 首版最小化 [{id}]——调度阈值归 Runtime 常量不进 Profile）。
 * LOD 预算锁定账目（预算制 D19.8——cerasiferaGeometry 模块头引用此处）：锁定预算
 *      （三角形，皮 + 卡 = 总面）High ≤ 40000 / Mid 6000–10000 / Low 1500–3000——
 *      **家族行沿用**（docs/procedural-assets/lod-spec.md §5.2 阔叶乔木行，T009.6
 *      锁定不重开；本任务不回写家族表）。8 槽 × 3 档 × 双卡实测带（2026-10-02 Step 3a
 *      终测 + **参数面回调轮收口复测**——profile 逐槽 crownWidthRatio/角带回调记档见
 *      cerasiferaShapeProfile 模块头「涌现回调记档」；slot-0 锚点零动）：High 总面
 *      **24874–27842**（default 25700–27842 / blossom 24874–27700；default 卡 = 紫叶卡
 *      2459–3530 + 裸枝 113–193 不发射；blossom 卡 = 花卡 1203–2019 + 幼叶卡
 *      843–1440；皮恒 20782——结构性上限 36982〔皮 + 8100 候选 × 2，100% 存活最坏
 *      情形〕≤ 家族行 40000 的结构性保证见 profile 模块头算术摘要）；Mid 总面
 *      **6338–8110**（卡掩码 10 选 6 + 皮 3882）；Low 总面 **1618–1934**（壳卡 =
 *      保留簇 322–401 × 2 × 2 + 皮 330——归账随卡：default 全紫叶壳 / blossom 逐簇
 *      混布壳〔花壳簇占比 0.506–0.601，多数角色法〕）；rng 消费 slot-0 三档 × 双卡
 *      恒等 **76514**（快照锁——slot-0 回调零动 → 回调前后不变）、跨槽 76114–76904
 *      （随保留簇数浮动——通透 roll 计数机制，家族同款）；minY 三档全 0。
 * 涌现回调收口记档（2026-10-02 合并对账后参数面回调轮——yedoensis 两轮回调同款
 *      回路，主代理派遣授权；全档记档见 cerasiferaShapeProfile 模块头「涌现回调
 *      记档」）：**回调前** 8 槽 × 双卡涌现 w/h 0.498–1.031——5 槽低于生产锚
 *      [0.8, 1.1] 下带（s1 0.565 / s5 0.505 / s7 0.623 / s2 0.704 / s4 0.741）；
 *      成因 = profile Step 2 推算模型沿 yedoensis 校准带拟合、含 SCAFFOLD_ARCH 拱起
 *      外倾项（伞形语言，本资产圆头姿态无此项）→ 窄角槽外泄塌缩 + 宽角低挂槽偏置
 *      不物化；宽度涌现实测近严格 ∝ crownWidthRatio（角度带贡献弱）→ **cwr 为主
 *      杠杆回调**（s1 0.41→0.60 + 角 38–52→44–58 / s2 0.42→0.61 / s4 0.43→0.57 /
 *      s5 0.43→0.72 + 角 40–54→44–58 / s6 0.44→0.47 / s7 0.43→0.57；**s0/s3 零动**
 *      ——1.031/1.011 与 0.920/0.906 初版即带内）。**回调后终值（8 槽 × 双卡）**：
 *      s0 1.031/1.011 / s1 0.822/0.820（窄端贴下沿设计位）/ s2 1.039/1.013（宽端
 *      上带内）/ s3 0.920/0.906 / s4 1.004/0.998 / s5 0.811/0.804（最窄冠保持——
 *      高冠清干身份由挂高段/upturn/领导枝承载）/ s6 0.877/0.846 / s7 0.835/0.821
 *      ——**全带 [0.804, 1.039] ⊂ [0.8, 1.1] 收口**；涌现树高带 5.27–6.92 ⊂ 4–8 m
 *      （s0 6.01/6.06 贴 ≈6 m 目标锚——**材质树高锚 6.0 偏差 <1%，材质侧零动**）；
 *      crownWidthRatio 记档为外泄补偿刻度非槽身份排序轴（ShapeSlots 差量轴锚点已
 *      同步改写——s1 窄端锚 = 冠高比全槽最高）。连带：全档面数带/跨槽 rng 带微移
 *      （见上预算锁定账目）；**slot-0 零动 → triangleCount 26522 / rng 快照 76514
 *      回调前后不变**。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildCerasiferaGeometry } from '../tree/cerasifera/cerasiferaGeometry';
import { CERASIFERA_SHAPE_PROFILES } from '../tree/cerasifera/cerasiferaShapeProfile';
import type { CerasiferaPresetId } from '../tree/cerasifera/cerasiferaShapeProfile';
import {
  createCerasiferaBarkMaterial,
  createCerasiferaCanopyDepthMaterial,
  createCerasiferaCanopyMaterial,
  CERASIFERA_FLOWER_CARD_COLOR,
  CERASIFERA_LEAF_CARD_COLOR,
} from '../tree/cerasifera/cerasiferaMaterials';

/** 色值 → CSS swatch 串（浏览器色点 UI 数据色——metadata-taxonomy 口径；mume 先例） */
const toSwatchHex = (c: number): string => `#${c.toString(16).padStart(6, '0')}`;

export const meta: ProceduralAssetMeta = {
  id: 'asset_tree_cerasifera',
  name: '紫叶李',
  category: 'plant',
  tags: ['植物', '树', '紫叶李', '红叶李', '彩叶', '观花', 'broadleaf'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T013.2 八槽形态向量全量交付）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内十四先例量级（D13 无新增依赖）
  triangleCount: 26522, // 实数 = slot-0 锚点 High 档 default 卡结构计数（皮 20782 恒定 + 紫叶卡 2870×2——2026-10-02 Step 3a 终测；多档起声明面取细模档；见模块头预算锁定账目）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：乔木 canopy 链 High → Mid → Canopy →
  // Culled；canopy 源由 CanopySourceCache 经 broadleafCanopyProxy 工厂提供（021.6，恒
  // 487 面）——**紫红冠色行 = canopy 第三色相首例**（BROADLEAF_CANOPY_CROWN_PRESETS
  // 加行 + CANOPY_SPECIES 物种表行 + drift-lock 随 Step 3c 接线，归 3c 域）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'broadleaf' }, // 阔叶家族契约第十五实例（tree/broadleaf/，T010.1；蔷薇科李属落叶小乔木按家族形态域归 broadleaf——观花/彩叶为语言轴非形态域分类轴（013.1 裁定同构：圆头-卵圆冠 ⊂ 阔叶参数域 + 花卡 = 资产侧语言位，零契约级结构需求——不新增形态域行）
  // 色卡（T013.2 双卡——**yedoensis 镜像语义**：卡 = 形态语义卡（几何分源）非纯色
  // 卡）：default = 长季·紫叶满冠（claret 紫红主锚 #6f2637——Spec §5.1 Bean's 叶色
  // 序列中段 claret + 照片双问紫红-青铜带〔上面深紫红〕）/ blossom = 花季·花叶同放
  // （粉白花 #f3dfe6——Spec §5.2 开瓣白-淡粉晕偏粉端〔atropurpurea 系〕）。
  // **swatch 三处同源（已对账 2026-10-02——3b 并行交付落盘后对齐；**import 锚定回填
  // 2026-11-17——质量审计 B2-F3**：swatch 经 toSwatchHex 消费常量禁手写字面量，
  // mume 先例对齐，漂移结构性免疫）**：本表 ↔
  // cerasiferaMaterials CERASIFERA_LEAF_CARD_COLOR 0x6f2637 / CERASIFERA_FLOWER_
  // CARD_COLOR 0xf3dfe6 ↔ BROADLEAF_CANOPY_CROWN_PRESETS 紫红冠色行（3c 接线）；
  // 冠变干不变：两卡干/骨架/皮相同渲（第 18 皮语言同系变体），远景 canopy 冠色随卡
  // （紫红叶相冠 / 粉白花相冠）
  presets: [
    { id: 'default', label: '长季·紫叶满冠', swatch: toSwatchHex(CERASIFERA_LEAF_CARD_COLOR) },
    { id: 'blossom', label: '花季·花叶同放', swatch: toSwatchHex(CERASIFERA_FLOWER_CARD_COLOR) },
  ],
  // 双卡分源几何激活位（T013.1 3c 机制直接复用，本资产第二消费者，仅此一处）：两卡
  // geometry 不同（default 紫叶满冠 vs blossom 花叶混布）——ProceduralSourceCache 读
  // 本字段令共享键含卡段（跨卡零共享）；Renderer resolvePoolKey 池键本含卡段无需消费
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（T013.2 Step 3a 终测 2026-10-02 + 参数面回调轮收口
    // 复测：h 5.27–6.92 / w 4.55–6.20——双卡合读）。物种锚 slot-0 ≈6.0m 高 /
    // 6.1–6.2m 冠幅（树高生产锚 4–8 m 域中值——Spec §3 Verified；比 yedoensis ≈9.3m
    // 矮一档，与夏栎 ≈8/朴树 ≈8.5 以下的小乔木量级）；**w/h 涌现带 0.804–1.039
    // 全带 ⊂ 生产锚 [0.8, 1.1]（回调轮收口——逐槽回调前后对照表与杠杆记档见模块头
    // 「涌现回调收口记档」；s1/s5 贴下沿设计位〔谱带两端〕）**
    heightRange: { min: 5.2, max: 7.0 },
    widthRange: { min: 4.5, max: 6.3 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T013.2 八槽形态向量）：枚举 8 槽 morphSeedOf 逐位比对
 * 还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）与未填槽一并
 * 回落 slot-0 标准组合（十四先例前后行为兼容同构）。**不扩展 ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return CERASIFERA_SHAPE_PROFILES[Math.min(slot, CERASIFERA_SHAPE_PROFILES.length - 1)]!;
  }
  return CERASIFERA_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 双卡卡位 id（T013.2 双卡分源——yedoensis 镜像语义）：**进几何路由**
  // （default = 紫叶满冠卡人口 / blossom = 花叶同放混布卡人口——geometry 随卡分源，
  // D19.2 结构级变体语义）+ 冠卡材质尾参（preset 键控叶色端：default claret 紫红 /
  // blossom 嫩叶宝石红——koe T024.2 先例语法）；未知卡 id 回退 default（值域校验归
  // Renderer resolvePoolKey 单一 choke point——工厂不做第二套校验，校验双写会漂移）
  const preset: CerasiferaPresetId = params?.preset === 'blossom' ? 'blossom' : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildCerasiferaGeometry(rng, profileForSeed(seed), level, preset);
  const bark = createCerasiferaBarkMaterial(level); // 组 0（契约序 [皮, 冠卡]——mergeGeometries 层序；花卡入卡组〔uv v 域身份标记〕，材质接口记档见几何模块头）
  const card = createCerasiferaCanopyMaterial(level, preset); // 组 1（花域 v∈[0,6) + 叶域 v∈[6,7) 按域分流；叶色端 preset 键控——3b 交付配方）
  // 影 pass 卡影裁切走 InstanceSource 契约通道——工厂每次 new（build 契约「每次调用 new
  // 全部资源」天然满足），档位随 level 匹配；归源所有（缓存 dispose）；**不随卡分叉**
  // （v 域双分支恒在——Runtime 跨卡共享一份深度材质，koe/yedoensis「深度色无关」先例同款）
  return {
    geometry,
    material: [bark, card],
    customDepthMaterial: createCerasiferaCanopyDepthMaterial(level),
  };
}
