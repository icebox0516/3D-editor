/**
 * runtime/procedural/assets/asset_tree_micromalus.asset —— 程序化植物资产：西府海棠
 * （*Malus × micromalus* Makino〔FRPS 36:386 条目 11——蔷薇科苹果属落叶小乔木·杂交种
 * （Rehder 推断 *M. baccata* × *M. spectabilis* 三源同）；果树/观赏双身份〕，T013.6
 * 阔叶家族**第十九实例**——**花木族第六成员：苹果属第二例〔spectabilis 同构参数面
 * 首消费〕+ 团簇卡方法复制第三消费者〔伞形聚簇 4–7 朵 + 长梗 2–3cm 斜展疏松〕+ 花叶
 * 同放混布双卡（cerasifera 型）第三例 + heightDomain 逐槽体量域机制复制第三例〔mume
 * 首例/spectabilis 第二例链〕+ 粉系主花色族内首例〔蕾 carmine→开浅粉·族内首个瓣内
 * 径向双色〕+ 皮第 19 语言 spectabilis 变体直接复制〔灰褐平滑〕**；方法复制自海棠花
 * asset_tree_spectabilis（**同构参数面直接模板**——苹果属第二例 + 双卡人口 + 团簇卡
 * + heightDomain 机制整体复制，窄冠直立骨架 + 小体量端改写）+ 梅花 asset_tree_mume
 * （heightDomain 逐槽机制首例）+ 东京樱花 asset_tree_yedoensis（团簇卡结构）+ 紫叶李
 * asset_tree_cerasifera（卡位语义），公园单干中龄个体 ≈3.8m〔树高生产锚 2.5–5 m
 * FRPS 独立树高句三源承重——**族内最矮端**（mume 5.5/spectabilis 6.0/persica 4.9/
 * micromalus 3.8 对照）；**材质树高锚 3.8 预定（×1/3.8 写死）对账锚**〕）。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32(params.seed)
 * 驱动全部分枝/簇位/卡候选随机量（**rng 消费顺序即契约**：同 seed 逐位同结果；
 * **双卡 rng 恒等**：default/blossom 同槽同 seed 消费次数逐位恒等 76718——骨架/干/
 * 簇位生成不读 preset，preset 只进「消费后映射」〔卡角色散列配比 + 尺寸域键控〕，
 * micromalusGeometry 模块头设计①②③），几何生成全部在 ./tree/micromalus/
 * micromalusGeometry（五级递归分枝 + 锥度枝干 + **顶生聚簇卡簇**〔L5 枝端一簇倒序
 * 优先 + 外段近端候选让位 + L4 近端一位——「集生于小枝顶端」FRPS 直句语义〕+ 冠内
 * 通透三规则 + 树皮近景微起伏〔第 19 语言 spectabilis 变体平滑缓变浅浮雕〕——家族
 * 方法整体复制）；西府海棠算法细节：**双卡分源**（default = 长季绿叶满冠〔叶卡 only
 * 无地板——族 foliage 同型〕；blossom = 花季花叶同放混布〔花簇卡 0.62 + 幼叶卡
 * 0.33 + 裸枝 0.05、无壳带地板——混布相配比阈值承载，**花量密集双源上修** 0.60→
 * 0.62〕——卡人口表 MICROMALUS_CARD_POPULATIONS 键控、骨架/干/密度场共享）、**团簇
 * 卡复制第三消费者 + 参数改写**（1 卡 = 1 个顶生伞形聚簇〔伞形总状 **4–7 朵**——FRPS/
 * FOC/Bean's 三源同构，vs spectabilis 4–6 上延 1 朵；竖直四边形 2 tri、宽 0.18–0.21
 * 微收档 × **长/宽 = 1/0.85 冻结比例**〔材质-几何冻结接口〕、法线水平〔散列方位轴
 * ——团簇卡结构复制位〕+ **aPetalRadial 径向 0→1 通道**〔冻结接口③——族内首个
 * 瓣内径向双色的坐标通道，3b SDF 渐变消费〕；**长梗斜展疏松聚簇**〔梗 2–3cm 等长
 * 基点辐射球冠面、簇内孔隙大；「下垂」不成立：halliana 专属反证——朵位布点/近圆瓣/
 * 蕾 carmine→开粉瓣内径向双色/蕊盘黄约 20/萼位归 micromalusMaterials SDF 层〕）、
 * **窄冠直立骨架**（**直立椭圆-卵形冠 w/h [0.7, 0.9] 族内最窄端** + 枝姿直立四证
 * ——大枝角域上收 30–46°〔vs spectabilis 斜伸开张 44–60°，连续参数域承载〕+
 * upturn 全正链 + 干向长度分级 ×1.10→×0.74 + 角度梯度 +6…8°→−6…−8°——无拱起
 * 漂移）、**体量档差异轴**（heightDomain 逐槽——slot-4 ≈3.24 / slot-5 ≈4.44–4.53
 * 〔2.5–5m 域宽的槽内展开〕）、**第 19 皮语言 spectabilis 变体直接复制几何侧**（灰褐
 * 平滑带：0.011/{3,5}/drift 3 低谐波低游走缓变浅浮雕——spectabilis 同款机制值直承；
 * 基色灰褐 0x8d8a85〔**MICROMALUS_PRESET_COLOR_ANCHORS.bark——冻结接口①，profile
 * 单源**〕/ 小枝紫红-暗褐〔三源 Verified〕归 3b 材质）、**果不建模**（三判据不建模
 * 第六例零果字段——果卡线族门候选首位记档 Constraints）——全部数值依据
 * docs/research/micromalus-reference.md Spec 1.0（主代理采样终审通过 2026-10-03，
 * 记档措辞修正 2 处零参数面修正），逐字段注释见 ./tree/micromalus/micromalusShapeProfile。
 * 形态参数类型 = 阔叶家族契约 ./tree/broadleaf/broadleafShapeProfile 第十九实例
 * （+ 资产侧 MicromalusShapeProfile 扩展：heightDomain 逐槽体量域——mume/spectabilis
 * 机制链第三例）；build 内做 morphSeed → slot → profile 路由（profileForSeed O(8)
 * 纯查表，非槽种子回落 slot-0——公共签名不变，不扩 ProceduralBuild）。
 * params.seed 缺省回落 slot-0 锚点 morphSeed（morphSeedOf('asset_tree_micromalus',
 * 0)——与 ProceduralSourceCache 传入值逐位一致：无参路径 = 缓存路径 = 同一棵锚点树）。
 * 尺度参照真实乔木：公园单干中龄个体锚 ≈3.8m 高（树高生产锚 2.5–5 m 三源承重——
 * **材质树高锚 3.8 预定对账：slot-0 实测涌现 3.727/3.860（default/blossom）偏差
 * −1.9%/+1.6% ⊂ ±2% 一次锚准，零校准轮**；两卡差 = 花簇卡 0.21–0.25 卡长 > 叶卡
 * 竖向分量的卡尖上伸带——锚带对两卡各自成立；**双卡锚带窗 0.152m 硬约束回调记档**：
 * 首版花簇卡宽 0.19–0.24 卡尖差 0.164m 越窗 → 收档 0.18–0.21〔spectabilis 同款
 * 回调先例〕）；8 槽带 3.24–4.53m 高 / 2.64–3.46m 宽（proceduralProfile 全槽实测
 * 带，2026-10-03 Step 3a 探针回调收口）；原点 = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/micromalus/
 * micromalusMaterials——**3b 并行交付中（park-shader-agent），冻结接口对账归主代理
 * 合并时**；冻结签名〔冻结接口⑤——spectabilis 同构 (level, preset) 序〕：
 * createMicromalusCanopyMaterial(level, preset) / createMicromalusBarkMaterial(level) /
 * createMicromalusCanopyDepthMaterial(level)）：
 *      0 树皮（主干+五级枝+底盖——纯拓扑 22402 恒等口径）—— createMicromalus
 *        BarkMaterial(level)：**第 19 语言 spectabilis 变体直接复制（灰褐平滑——
 *        不立新号不立新变体号）**（基色 #8d8a85 灰褐〔**MICROMALUS_PRESET_COLOR_
 *        ANCHORS.bark——profile 单源 import，冻结接口①**〕+ 平滑主态 + 小枝紫红-
 *        暗褐三源 Verified〔近景身份点——vs spectabilis 红褐-紫褐色谱位差微调，
 *        门控带随 3.8m 树高锚等比重算〕+ 干基暗化——三志书零树皮句文字缺口 +
 *        照片弱读不承重：弱证据不立第 20 语言号；**零皮孔横纹语**——vs 第 18 系
 *        横纹带场整段不进；小枝「稀疏皮孔」FRPS 句 = 点状弱表达记档不进干侧语言；
 *        geometry 只管平滑缓变浅浮雕；uv = 环向 θ/2π × 弧长 ×0.5（≤≈1.1——组 0
 *        私有域））
 *      1 冠卡（花簇卡 + 叶卡——花簇卡入卡组：v 域自 v=0 起与皮管弧长域不可同材质
 *        共存，五花木先例同款组归属）—— createMicromalusCanopyMaterial(level,
 *        preset)：**按 uv v 域分流**——花簇域 v∈[0.0, 5.95] 花簇 SDF（**顶生伞形
 *        聚簇 4–7 朵 + 长梗 2–3cm 等长基点辐射球冠面斜展疏松〔朵位布点语义——
 *        「下垂」不成立记档〕+ 花径 ca.4cm 三源档 + 朵级**近圆瓣短爪**〔照片双问
 *        主形——vs spectabilis 卵形带爪瓣形场改写〕+ **蕾 carmine→开浅粉外深内浅
 *        瓣内径向双色**〔蕾端 R−G 70 → 开瓣瓣缘粉 R−G 33 / 瓣心近白 R−G 2——族内
 *        首个开瓣自身双色：hash 蕾/开子域 + **瓣内径向渐变层**〔**aPetalRadial
 *        通道 + SDF 朵内径向复合——冻结接口③**〕；色锚 MICROMALUS_PRESET_COLOR_
 *        ANCHORS {flower #eecdda / bud #e6a0b9 / petalCore #faf8f6}——profile 单源
 *        import，冻结接口①〕+ 蕊盘黄约 20 瓣半长 + 萼位弱表达〔花期常态在花——
 *        宿存性修正不进花卡〕——横向坐标 dot(position, cross(UP, normal)) 方案 A
 *        重建 /0.21〔卡宽中值〕归一，vTreePos/vCardNrm 同名同值接线）/ 叶域 v∈
 *        [6.0, 6.97] 叶 SDF（椭圆-长椭圆 2.0–2.7:1 逐叶变奏〔尺度域放大一档——
 *        真叶 5–10 × 2.5–5 cm〕+ **尖锐锯齿**载波微调档〔vs spectabilis 紧贴细
 *        锯齿〕+ 新叶纯绿〔微红褐 Inferred 弱倾向不承重——无键控红端〕——长宽比
 *        谱位由本表 proceduralProfile 侧几何 leafAspect 域承载）+ **preset 双路由**
 *        （blossom 全域〔花簇 + 幼叶〕/ default 叶域 only〔花域分支不编译〕）+
 *        风动（aSeed 整树缓摆 + aBend 快颤两档——**blossom 花簇卡长梗斜展摆幅放大
 *        档**〔梗 2–3cm 摆幅放大语义——spectabilis 同款承接〕/ default 叶卡常档；
 *        树高锚 3.8 ×1/3.8 与本表实测锚对账）
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（皮 0 / 卡 1，D15 免组膨胀）；
 *      卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial（T009.5 立契）：
 *      build 返回 createMicromalusCanopyDepthMaterial(level)（档位匹配，分档语义在
 *      工厂内；SDF alpha 与表面材质共享同一 GLSL 字符串——shadow-visual-sop §1.4；
 *      不随卡分叉——v 域双分支恒在，Runtime 跨卡共享一份深度材质）。
 * 卡顶点属性（几何固有，冻结契约沿用 + 本资产扩展）：aLeafRand（逐卡随机 ∈ [0,1)，
 *      同卡 6 顶点同值；皮组恒 0）、aBend（风动摆幅权重，卡内根→尖非降；两角色同
 *      契约；皮组恒 0）、**aPetalRadial（瓣内径向渐变子域坐标通道——冻结接口③，
 *      本资产新增**：花簇卡/花壳卡根边 0 = 朵心域 → 尖边 1 = 瓣缘域，叶卡/叶壳卡/
 *      皮组恒 0；域值语义定义与消费语义见 micromalusGeometry 模块头 uv 契约节）；
 *      aSeed = 实例级个体相位（InstancedMesh 实例属性——Runtime/D20.4 注入，几何
 *      零提供）；aCrownQ = 远景 canopy 代理卡属性（共享 BroadleafCanopyProxy——3c
 *      域，本树几何不涉及——spectabilis 同构记档）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：preset 进
 *      sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类池键原生支持）；**两卡
 *      geometry 不同**（default 绿叶满冠卡人口 vs blossom 花叶混布卡人口——双卡分源
 *      几何），T013.1 3c 修复机制直接复用（第六消费者）：ProceduralSourceCache 读
 *      presetSplitsGeometry 令共享键含卡段（跨卡零共享）；Renderer resolvePoolKey
 *      池键本含卡段无需消费。散布路径 provideSource 不携 preset → 散布实例恒 default
 *      卡（五先例同款记档——非阻塞：default = 长季绿叶满冠正是散布背景主用例）。
 * **色锚三处同源（冻结接口①——派遣简报冻结六值 + 命名；**单源在 profile**
 *      micromalusShapeProfile.MICROMALUS_PRESET_COLOR_ANCHORS**——与 spectabilis
 *      〔入口组装〕/mume〔材质侧定义〕反向的第三种 DAG：纯数据 profile 单源，无循环
 *      import 风险**）↔ micromalusMaterials 配方（3b 自 profile import 消费——GLSL
 *      字面量与本导出对账，不得自定义色锚）↔ 3c BROADLEAF_CANOPY_CROWN_PRESETS
 *      粉系花相冠行（3c 接线，归 3c 域——crownBlossom #e1d2d2 经本导出锚定）；冠变
 *      干不变：两卡干/骨架/皮相同渲（第 19 spectabilis 变体），远景 canopy 冠色随卡
 *      （default 绿冠 / blossom 粉花相冠——粉系首例）。**注册面零手写十六进制**：
 *      本表 swatch 自色锚导出派生（hexOf 工具——六值色锚不双写）。
 * 边界：每次调用 new 全部 geometry/material/深度材质（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产不表达）：
 *      蕾-开瓣内径向双色/近圆瓣短爪/蕊盘黄约 20/萼位/长梗斜展朵位（归材质 SDF）、
 *      尖锐锯齿/椭圆-长椭圆变奏/两面色差/透射/新叶微红褐弱倾向（归材质 SDF）、小枝
 *      紫红-暗褐/稀疏皮孔/干基暗化/光泽档（归材质 3b）、果（红 1–1.5cm 顶凹基洼
 *      8–9 月——三判据不建模第六例，果卡线族门候选首位记档）、芳香（无源）、叶柄
 *      细长挂点弱表达（记档不承重）、栽培品种群七名、无重瓣变体记载、垂丝
 *      halliana、近缘杂交类 *M. robusta* 、北美品种群、iNat 命名处理差异（口径排除
 *      域外或记档）——详见
 *      micromalusShapeProfile 模块头。
 * LOD（T013.6 三档交付，家族方法逐位复制）：build 透传 params.level（缺省 'high'——
 *      旧无参路径逐位不变）到几何与皮/卡材质工厂；三档同 rng 流同骨架/簇位/卡角色
 *      决策（档间不变量、Mid ⊂ High 掩码口径〔j%2<1——10 选 5〕与发射计划见
 *      micromalusGeometry 模块头；Low 壳卡〔default 恒绿叶壳 0.43 / blossom 逐簇混布
 *      壳——簇内多数角色花 0.85 / 叶 0.43，cerasifera/spectabilis 同法；**花壳卡
 *      aPetalRadial 根 0→尖 1 跨档一致——冻结接口③**〕），材质档位变体与
 *      customProgramCacheKey 档位唯一在 micromalusMaterials（3b）；levels 声明三档
 *      （D27 首版最小化 [{id}]——调度阈值归 Runtime 常量不进 Profile）。
 * LOD 预算锁定账目（预算制 D19.8——micromalusGeometry 模块头引用此处）：锁定预算
 *      （三角形，皮 + 卡 = 总面）High ≤ 40000 / Mid 6000–10000 / Low 1500–3000——
 *      **家族行沿用**（docs/procedural-assets/lod-spec.md §5.2 阔叶乔木行，T009.6
 *      锁定不重开；本任务不回写家族表）。8 槽 × 3 档 × 双卡实测带（2026-10-03
 *      Step 3a 探针回调收口——逐槽 heightDomain/cwr/花簇卡宽/偏冠 rank 谱回调记档
 *      见 micromalusShapeProfile 各槽注释）：High 总面 **25904–28190**（default
 *      26078–28190 / blossom 25904–27918；blossom 卡 = 花簇卡 1330–1492 + 幼叶卡
 *      730–792 + 裸枝 110–124 不发射；皮恒 22402——结构性上限 38602〔皮 + 8100
 *      候选 × 2，100% 存活最坏情形〕≤ 家族行 40000 的结构性保证见 profile 模块头
 *      算术摘要）；Mid 总面 **6586–7646**（卡掩码 10 选 5 + 皮 4854）；Low 总面
 *      **1646–1798**（壳卡 = 保留簇 330–367 × 2 × 2 + 皮 330——归账随卡：default
 *      恒绿叶壳 / blossom 逐簇混布壳）；rng 消费 slot-0 三档 × 双卡恒等 **76718**
 *      （快照锁）、跨槽随保留簇数浮动（通透 roll 计数机制，家族同款）；minY 三档
 *      全 0。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildMicromalusGeometry } from '../tree/micromalus/micromalusGeometry';
import { MICROMALUS_SHAPE_PROFILES } from '../tree/micromalus/micromalusShapeProfile';
import { MICROMALUS_PRESET_COLOR_ANCHORS } from '../tree/micromalus/micromalusShapeProfile';
import type { MicromalusPresetId } from '../tree/micromalus/micromalusShapeProfile';
// 3b 并行交付中（micromalusMaterials——park-shader-agent）：冻结接口⑤签名 import 锚定
// （派遣简报冻结声明）；typecheck 由主代理 3a∥3b 合并对账时统跑——**色锚不从材质侧
// import**（冻结接口①：单源在 profile，本表与 3b 都自 profile 消费）
import {
  createMicromalusBarkMaterial,
  createMicromalusCanopyDepthMaterial,
  createMicromalusCanopyMaterial,
} from '../tree/micromalus/micromalusMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面零手写十六进制——冻结接口①的单源纪律：
 *  本表 swatch / 3b 配方 / 3c CROWN_PRESETS 全部经 MICROMALUS_PRESET_COLOR_ANCHORS
 *  消费，六值不双写） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

export const meta: ProceduralAssetMeta = {
  id: 'asset_tree_micromalus',
  name: '西府海棠',
  category: 'plant',
  tags: ['植物', '树', '西府海棠', '海棠', '观花', '花叶同放', '粉花', '苹果属', '果树', 'broadleaf'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T013.6 八槽形态向量全量交付——体量档差异轴含逐槽 heightDomain）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内十八先例量级（D13 无新增依赖）
  triangleCount: 27214, // 实数 = slot-0 锚点 High 档 default 卡结构计数（皮 22402 恒定 + 叶卡 2406×2 = 27214——2026-10-03 Step 3a 探针回调收口终测；多档起声明面取细模档；见模块头预算锁定账目）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：乔木 canopy 链 High → Mid → Canopy
  // → Culled；canopy 源由 CanopySourceCache 经 broadleafCanopyProxy 工厂提供（021.6，恒
  // 487 面）——**粉系花相冠行**（BROADLEAF_CANOPY_CROWN_PRESETS 加行 + CANOPY_SPECIES
  // 物种表行 + drift-lock 随 Step 3c 接线，归 3c 域——五先例同款时序；crownBlossom
  // #e1d2d2 经 MICROMALUS_PRESET_COLOR_ANCHORS 锚定——冻结接口①）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'broadleaf' }, // 阔叶家族契约第十九实例（tree/broadleaf/，T010.1；蔷薇科苹果属落叶小乔木按家族形态域归 broadleaf——观花/粉系为语言轴非形态域分类轴（013.1 裁定同构：直立椭圆窄冠 ⊂ 阔叶参数域 + 花簇卡/heightDomain = 资产侧语言位，零契约级结构需求——不新增形态域行）
  // 色卡（T013.6 双卡——花叶同放型 cerasifera 型第三例：卡 = 形态语义卡（几何分源）非纯
  // 色卡）：default = 长季·绿叶满冠（#6aa14d 嫩绿 rich green 带 = MICROMALUS_PRESET_
  // COLOR_ANCHORS.leaf 单源派生——blossom 幼叶与 default 成叶共用域）/ blossom = 花季·
  // 花叶同放（#eecdda 开瓣瓣缘粉主锚 = MICROMALUS_PRESET_COLOR_ANCHORS.flower 单源派生
  // ——蕾 carmine→开粉·族内首个瓣内径向双色读向；粉系主花色首例）。冠变干不变：两卡
  // 干/骨架/皮相同渲（第 19 spectabilis 变体灰褐），远景 canopy 冠色随卡（绿冠 / 粉花
  // 相冠 #e1d2d2）；物种表行〔风动/变奏/干柱色转录〕随 3c 回填（metasequoia「3a 先锁
  // 色、物种表行落地回填」先例）
  presets: [
    { id: 'default', label: '长季·绿叶满冠', swatch: hexOf(MICROMALUS_PRESET_COLOR_ANCHORS.leaf) },
    { id: 'blossom', label: '花季·花叶同放', swatch: hexOf(MICROMALUS_PRESET_COLOR_ANCHORS.flower) },
  ],
  // 双卡分源几何激活位（T013.1 3c 缓存共享层机制直接复用，本资产第六消费者，仅此
  // 一处）：两卡 geometry 不同（default 绿叶满冠 vs blossom 花叶混布）——
  // ProceduralSourceCache 读本字段令共享键含卡段（跨卡零共享）；Renderer
  // resolvePoolKey 池键本含卡段无需消费
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（T013.6 Step 3a 探针回调收口 2026-10-03：
    // h 3.242–4.532 / w 2.636–3.462——双卡合读）。物种锚 slot-0 **3.727/3.860m 高**
    // （树高生产锚 2.5–5 m FRPS 独立树高句三源承重，族内最矮端——公园典型中值偏上
    // 3.8 预定锚——**偏差 −1.9%/+1.6% ⊂ ±2% 材质锚带一次锚准，零校准轮**；两卡差 =
    // 花簇卡 0.21–0.25 卡长 > 叶卡竖向分量的卡尖上伸带——锚带对两卡各自成立；比
    // persica ≈4.9 矮一档、比 mume ≈5.5 / spectabilis ≈6.0 矮两档〔族内最矮端〕）；
    // 体量差异轴 slot-4 ≈3.24 / slot-5 ≈4.44–4.53（2.5–5m 域宽的槽内展开）；
    // **w/h 涌现带 0.710–0.893：8 槽 × 双卡全带 ⊂ 生产锚 [0.7, 0.9]（窄冠直立——
    // 直立椭圆弱读 Inferred + 直立枝姿四证推导，族内最窄端；探针回调收口记档见
    // micromalusShapeProfile 各槽注释）**
    heightRange: { min: 3.2, max: 4.6 },
    widthRange: { min: 2.6, max: 3.5 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T013.6 八槽形态向量）：枚举 8 槽 morphSeedOf 逐位比对
 * 还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）与未填槽一并
 * 回落 slot-0 标准组合（十八先例前后行为兼容同构）。**不扩展 ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return MICROMALUS_SHAPE_PROFILES[Math.min(slot, MICROMALUS_SHAPE_PROFILES.length - 1)]!;
  }
  return MICROMALUS_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 双卡卡位 id（T013.6 双卡分源——花叶同放型 cerasifera 型第三例）：
  // **进几何路由**（default = 绿叶满冠卡人口 / blossom = 花叶同放混布卡人口——geometry
  // 随卡分源，D19.2 结构级变体语义）+ 冠卡材质次参（冻结签名 (level, preset)——族内
  // 一致序；default 花域分支不编译）；未知卡 id 回退 default（值域校验归 Renderer
  // resolvePoolKey 单一 choke point——工厂不做第二套校验，校验双写会漂移）
  const preset: MicromalusPresetId = params?.preset === 'blossom' ? 'blossom' : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildMicromalusGeometry(rng, profileForSeed(seed), level, preset);
  // 3b 并行交付中（micromalusMaterials——park-shader-agent）：冻结接口⑤签名 import 锚定
  // （派遣简报冻结声明）；typecheck 由主代理 3a∥3b 合并对账时统跑
  const bark = createMicromalusBarkMaterial(level); // 组 0（契约序 [皮, 冠卡]——mergeGeometries 层序；花簇卡入卡组〔uv v 域身份标记〕，材质接口记档见几何模块头）
  const card = createMicromalusCanopyMaterial(level, preset); // 组 1（花簇域 v∈[0,6) + 叶域 v∈[6,7) 按域分流；default 卡花域分支不编译——3b 交付配方）
  // 影 pass 卡影裁切走 InstanceSource 契约通道——工厂每次 new（build 契约「每次调用 new
  // 全部资源」天然满足），档位随 level 匹配；归源所有（缓存 dispose）；**不随卡分叉**
  // （v 域双分支恒在——Runtime 跨卡共享一份深度材质，族内先例同款）
  return {
    geometry,
    material: [bark, card],
    customDepthMaterial: createMicromalusCanopyDepthMaterial(level),
  };
}
