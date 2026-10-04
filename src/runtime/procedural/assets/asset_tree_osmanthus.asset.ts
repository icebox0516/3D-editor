/**
 * runtime/procedural/assets/asset_tree_osmanthus.asset —— 程序化植物资产：桂花
 * （*Osmanthus fragrans* (Thunb.) Lour.〔FRPS 61:107 条目 21「木犀（郭橐驼种树书）
 * 桂花（通称）」；FOC Vol.15 Oleaceae 条目 19；**木犀科木犀属常绿乔木或灌木——族内
 * 首个木犀科成员〔蔷薇科六 + 千屈菜科一 + 木犀科一〕**；公园单干口径 = 任务书准入
 * 裁定〔中龄公园典型单干观花小乔木〕，灌木多干态为栽培修剪语境记档域外〕，T013.8
 * 阔叶家族**第二十一实例**——**花木族第八成员·§3 原批末位：木犀科首例〔族内第三
 * 科〕+ 秋花轴首例〔花期 9–10 月六源 vs 春花五成员 + 夏花紫薇——花期轴族内第三点
 * 集齐春秋夏〕+ 常绿花木首例〔前七成员全落叶——常绿 + 秋花 ⇒ 花期满冠成叶必然，
 * 双卡语义新输入〕+ 花冠 4 裂第三值〔5/6 后〕+ 腋生簇布局语言第四式〔挂点侧——
 * 叶腋位簇〕+ 花极小亚像素档〔花冠 3–4mm 族内最小端——朵级统计承载〕+ 香花身份
 * 视觉代理〔香味 = 非视觉介质，代理上移簇级/冠级记档〕+ 谱系链第九点淡黄-金黄系
 * 〔族内首黄端——白/粉/紫三带外新带〕+ 皮第 19 语言同系变体跨属第三例 + 对生叶序
 * 全档科征〔Oleaceae——fraxinus/ligustrum 同科同档〕**；方法复制自紫薇
 * asset_tree_lagerstroemia（**主参照——最近同类先例**：双卡分源 + heightDomain
 * 逐槽机制 + presetSplitsGeometry + rng 恒等设计 + 同拓扑 22402 皮面〕+ 梅花
 * asset_tree_mume（腋生节位列拓扑首例——簇位 1134 直接复用源 + heightDomain 机制
 * 首例）+ 女贞 asset_tree_ligustrum（同科 Oleaceae 对生叶序挂点先例——decussate
 * 对生成对 + 对内共享节位机制）+ 紫叶李 asset_tree_cerasifera（花叶同放卡位语义
 * 先例），公园单干中龄个体 ≈5.0m〔树高生产锚 3–5(–10)m 四源承重——FRPS「高3-5米」
 * 上界 = 公园中龄单干典型带中值；**材质树高锚 5.0 预定（×0.2 写死）对账锚——首版
 * 涌现 4.818 偏低 −3.6% 越锚带 → **校准轮 1（主代理授权）域上抬对锚收口 5.027
 * ⊂ ±2%**——mume 首版 −3.1% 域上抬 0.2 对锚先例同款路径〕）。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32(params.seed)
 * 驱动全部分枝/簇位/卡候选随机量（**rng 消费顺序即契约**：同 seed 逐位同结果；
 * **双卡 rng 恒等**：default/blossom 同槽同 seed 消费次数逐位恒等〔真流
 * 实测 slot-0 = **66966** 三档 × 双卡六组合恒等（校准轮 1 后——首版 66852，差
 * +114 = cwr 回调改枝长 → 保留簇 559→578 的 +19 簇 × 6 rolls，族机制）——通透
 * roll 存活计数随流值浮动，
 * Structure 测试快照锁〕——骨架/干/簇位生成不读 preset，preset 只进「消费后映射」
 * 〔卡角色散列配比 + 尺寸域键控〕，osmanthusGeometry 模块头设计①②③），几何生成
 * 全部在 ./tree/osmanthus/osmanthusGeometry（五级递归分枝 + 锥度枝干 + **腋生节位
 * 列卡簇**〔L5 沿途外段两节 + 枝端一节 + L4 一节 = 簇位 1134——mume 拓扑直接复用；
 * 「每叶腋一簇 + 伴成叶」的候选分角色承载〕+ **decussate 对生对簇内方位**〔K=6
 * = 3 对生对 + 对内共享节位 r̂——ligustrum 同科机制复制 + 冻结接口④消费-丢弃变体〕
 * + 冠内通透三规则 + 树皮近景微起伏〔第 19 语言同系变体灰褐平滑带——平滑缓变浅
 * 浮雕基**无补层**〕+ **无 twist 无 zigzag**〔Spec 无「扭曲/折角」证据——圆头浓密
 * 家族参数域承载〕——家族方法整体复制）；桂花算法细节：**双卡分源**（default =
 * 常绿深绿满冠〔叶卡 only 无地板——**常绿身份卡**：秋冬亦绿冠，族内前七成员
 * default 均落叶长季相的本资产新面〕；blossom = 秋季花叶同放混布〔**腋生花簇卡
 * 0.45 + 成叶卡 0.50 + 裸枝 0.05**、无地板——**腋位满冠布点无分层键控**：vs
 * lagerstroemia 花外缘层径向分层〔顶生序语义〕，腋生簇沿 L4/L5 节位满冠连续分布，
 * 名义配比即全域配比〔实测 q 均值花 0.746 ≈ 叶 0.749——无分层键控的方向证据〕；
 * **成叶卡 = 成叶同域零键控**〔常绿 + 秋花 ⇒ 花期满冠成叶必然 + 腋生簇挂成叶叶腋
 * ——无幼叶相无裸枝开花态，lagerstroemia 先例直接对位〕——卡人口表
 * OSMANTHUS_CARD_POPULATIONS 键控、骨架/干/密度场共享）、**腋生花簇卡**（团簇卡
 * 第四消费者〔参数面承载不立新卡型〕：1 卡 = 1 个叶腋聚伞簇〔每簇 3–8 朵——朵级
 * 统计承载〕+ **小卡档 0.05–0.09**〔真簇展幅 ≈1.2–2.4cm × ≈2 家族卡映射 + billboard
 * 余量——cerasifera 朵径比先例同法推导，族内先例卡宽带下小一档〕+ **冻结 0.85**
 * 宽/长比〔近径向对称簇——梗 4–10mm 与花冠 3–4mm 同量级的簇内紧凑读向〕+ 腋生朝外
 * 竖卡〔法线 = 候选位自簇心外向水平——mume 机制复制〕；朵级 4 裂 cos4θ / 裂至近基
 * 短管 / 蕊藏管内全归 osmanthusMaterials SDF 层〔3b 并行交付——**无新顶点属性**〕）、
 * **体量档差异轴**（heightDomain 逐槽第五例——slot-4 ≈4.0〔FRPS 3–5m 带下段〕/
 * slot-5 ≈6.1〔NC State 20ft 上沿〕——3–5(–10)m 生产锚域宽的槽内展开）、**果不
 * 建模第八例**（三判据全否 + **跨年果窗族内首例**〔秋花 9–10 月 → 跨冬 → 翌年
 * 3 月熟——果期与身份季错位年跨度记档归 flowering.md 果账目行〕；零果字段）——
 * 全部数值依据 docs/research/osmanthus-reference.md Spec 1.0（主代理 D38 采样终审
 * 通过 2026-10-04 零修正），逐字段注释见 ./tree/osmanthus/osmanthusShapeProfile。
 * 形态参数类型 = 阔叶家族契约 ./tree/broadleaf/broadleafShapeProfile 第二十一实例
 * （+ 资产侧 OsmanthusShapeProfile 扩展：heightDomain 逐槽体量域——mume/
 * spectabilis/micromalus/lagerstroemia 机制链第五例）；build 内做 morphSeed →
 * slot → profile 路由（profileForSeed O(8) 纯查表，非槽种子回落 slot-0——公共签名
 * 不变，不扩 ProceduralBuild）。params.seed 缺省回落 slot-0 锚点 morphSeed
 * （morphSeedOf('asset_tree_osmanthus', 0)——与 ProceduralSourceCache 传入值逐位
 * 一致：无参路径 = 缓存路径 = 同一棵锚点树）。
 * 尺度参照真实乔木：公园单干中龄个体锚 ≈5.0m 高（树高生产锚 3–5(–10)m 四源承重
 * ——**材质树高锚 5.0 预定对账：slot-0 校准轮 1 收口涌现 5.027/5.027（default/
 * blossom 同骨架同高）+0.5% ⊂ 5.0 ±2% 锚带**〔首版 4.818 = −3.6% 越带 →
 * heightDomain 域上抬对锚，涌现系数 0.965——mume 域上抬先例同款路径；**3b 测试
 * 的「域中值 = 5.0」同步断言语义过期〔域中值 ≠ 锚、涌现才是锚读数〕归主代理
 * 对账**〕）；8 槽带 3.998–6.231m 高 / 4.011–5.752m 宽（proceduralProfile 全槽
 * 实测带，双卡合读，2026-10-04 Step 3a 探针 + 校准轮 1 收口：slot-4 ≈4.07 最矮 /
 * slot-5 ≈6.23 ⊂ 6.1 ±10% 目标带〔首版 7.343 超标 → cwr 0.85 + 域深降联动，
 * 涌现系数 1.34〕；w/h 全带 0.902–1.035 ⊂ 工程档 [0.9, 1.1]〔首版 0.863–1.175
 * 两端越带 → cwr 四槽回调，persica 收冠 ∥ lagerstroemia 两轮回调先例同款路径〕）；
 * 原点 = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/osmanthus/
 * osmanthusMaterials——**3b 并行交付中**〔冻结接口⑤：单入口三件套 buildOsmanthus
 * Materials(level, preset) → { bark; canopy; canopyDepth }——(level, preset) 路由序
 * 沿家族先例 createXxx(level, preset) 形态收拢；返回件名 bark / canopy /
 * canopyDepth 为 3a 侧声明的冻结消费面，合并对账主代理验证〕；按 uv v 域分流花簇
 * 卡域 v∈[0.0,6.0) / 叶卡域 v∈[6.0,7.0)〔冻结接口②——沿 lagerstroemia 帧域形态
 * 零偏离，域阈值 6.0；uv.u = 逐卡相位、uv.v = 卡内纵向相位〕）：
 *      0 树皮（主干+五级枝+底盖——纯拓扑 22402 恒等口径）—— bark 件：**第 19
 *        语言同系变体灰褐平滑带跨属第三例（不立第 20 新号）**（基色 #8d8a85 灰褐
 *        〔**OSMANTHUS_PRESET_COLOR_ANCHORS.bark——profile 单源 import，冻结接口①〕
 *        + 平滑主态零皮孔零纹带 + 小枝黄褐色〔FRPS 单源〕门控——色主体在 3b；
 *        uv = 环向 θ/2π × 弧长 ×0.5〔组 0 私有域，实测 v ≤ 1.272〕）
 *      1 冠卡（腋生花簇卡 + 成叶卡——花簇卡入卡组：v 域自 v=0 起与皮管弧长域不可同
 *        材质共存，族先例同款组归属）—— canopy 件：按 uv v 域分流——花簇卡域
 *        v∈[0.0,6.0) 腋生聚伞簇 SDF（**朵级 cos4θ 4 裂场〔瓣数第三值〕+ 裂至近基
 *        短管 0.5–1mm + 每簇 3–8 朵簇内朵列密布点**〔梗 4–10mm 与花冠同量级的紧凑
 *        簇读向——朵位散列确定性分布〕+ 朵色黄白-金黄统计变幅带〔花锚 #e6e1b4 ↔
 *        金黄端 #e1b464——银桂-金桂主带〕+ 横向重建方案 A s = dot(风前 position,
 *        卡水平轴)/卡宽域中值 0.07〔0.05–0.09 域中值〕；vTreePos/vCardNrm 同名同值
 *        接线；**无新顶点属性**〔冻结接口③④〕〕/ 叶卡域 v∈[6.0,7.0) 叶 SDF
 *        （**椭圆-椭圆状披针 2.3–3.2:1 + 上半部细锯齿弱载波**〔「全缘或通常上半部
 *        具细锯齿」三源并载——主档全缘观感 + 弱齿〕+ 侧脉 6–8(–10) 对〔对数锚
 *        第二例〕+ 上面深绿光亮革质〔三源直锚——leaf #38683a〕+ 叶背灰绿端 + 背光
 *        透射——全归 3b）+ **preset 双路由**（blossom 全域〔花簇 + 成叶〕/ default
 *        叶域 only〔花域分支不编译——program 更瘦〕）+ 风动（aSeed 整树缓摆 +
 *        aBend 两档 uv.y 域路由——**花簇卡快颤档**〔cerasifera 花卡先例：mm 级微管
 *        花短梗快颤〕/ 叶卡常档——冻结接口③：花簇卡与叶卡 aBend 顶点值同契约，分档
 *        在材质侧；树高锚 5.0 ×0.2 与本表实测锚对账——首版 −3.6% 越带记档，回调后
 *        复核）
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（皮 0 / 卡 1，D15 免组膨胀）；
 *      卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial（T009.5 立契）：
 *      build 返回 canopyDepth 件（档位匹配；**不随卡分叉**——v 域双分支恒在，Runtime
 *      跨卡共享一份深度材质，族先例同款；SDF alpha 与表面材质共享同一 GLSL 字符串
 *      ——shadow-visual-sop §1.4）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡随机
 *      ∈ [0,1)，同卡 6 顶点同值；皮组恒 0）、aBend（风动摆幅权重，卡内根→尖非降；
 *      皮组恒 0）；aSeed = 实例级个体相位（InstancedMesh 实例属性——Runtime/D20.4
 *      注入，几何零提供）；aCrownQ = 远景 canopy 代理卡属性（共享
 *      BroadleafCanopyProxy——3c 域，本树几何不涉及——族先例同构记档）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true，第八消费者）**：
 *      preset 进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类池键原生
 *      支持）；**两卡 geometry 不同**（default 常绿满冠卡人口 vs blossom 腋生花簇卡
 *      + 成叶卡混布——双卡分源几何），T013.1 3c 修复机制直接复用：ProceduralSourceCache
 *      读 presetSplitsGeometry 令共享键含卡段（跨卡零共享）；Renderer resolvePoolKey
 *      池键本含卡段无需消费。散布路径 provideSource 不携 preset → 散布实例恒 default
 *      卡（族先例同款记档——非阻塞：default = 常绿满冠正是散布背景主用例）。
 * **色锚六值三处同源（冻结接口①——派遣简报冻结六值 + 命名；单源在 profile
 *      osmanthusShapeProfile.OSMANTHUS_PRESET_COLOR_ANCHORS——micromalus/lagerstroemia
 *      DAG 直接复制：纯数据 profile 单源，无循环 import 风险）↔ osmanthusMaterials
 *      配方（3b 自 profile import 消费——测试锁双源恒等）↔ 3c BROADLEAF_CANOPY_
 *      CROWN_PRESETS 双行（crownLeaf 深绿 #496b4b / crownBlossom 绿冠白点混相
 *      #889975——经本导出锚定，冠变干不变）；冠变干不变：两卡干/骨架/皮相同渲（第
 *      19 语言灰褐变体 #8d8a85），远景 canopy 冠色随卡（**常绿深绿冠 = 香花视觉代理
 *      的绿基底〔裁定 10 验收位②〕**；**谱系链第九点淡黄-金黄系首例——族内首黄端
 *      R≥G≥B 双轴亮支**）。**注册面零手写十六进制**：本表 swatch 自色锚导出派生
 *      （hexOf 工具——六值色锚不双写）。
 * 边界：每次调用 new 全部 geometry/material/深度材质（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产不表达）：
 *      朵级 4 裂/短管/裂片长/蕊藏管/苞片/花萼/每簇朵数统计（归材质 SDF）、细锯齿弱
 *      载波/侧脉/革质光亮/叶背/腺点（归材质 3b）、小枝黄褐（归 3b 门控）、皮色光泽
 *      （归 3b）、芳香（非视觉介质——香花视觉代理记档见 profile 裁定 10）、果（核果
 *      歪斜椭圆 1–1.5cm 紫黑翌年 3 月——三判据不建模第八例 + **跨年果窗族内首例
 *      记档**）、品种群四分变面/var. aurantiacus 橙红端/× fortunei 杂交/属内近缘
 *      25 种/灌木多干修剪态/帚状花序少数态/四季桂翻季长尾/18m 极值体量（口径排除
 *      域外或记档）——详见 osmanthusShapeProfile 模块头。
 * LOD（T013.8 三档交付，家族方法逐位复制）：build 透传 params.level（缺省 'high'——
 *      旧无参路径逐位不变）到几何与皮/卡材质工厂；三档同 rng 流同骨架/簇位/卡角色
 *      决策（档间不变量、Mid ⊂ High 掩码口径与发射计划见 osmanthusGeometry 模块头；
 *      **花簇卡保真策略**：Mid 保留〔与叶卡同掩码〕/ Low 简化〔朵级 mm 级簇入壳卡
 *      剪影——逐簇混布壳〕记档），材质档位变体与 customProgramCacheKey 档位唯一在
 *      osmanthusMaterials（3b）；levels 声明三档（D27 首版最小化 [{id}]——调度阈值
 *      归 Runtime 常量不进 Profile）。
 * LOD 预算锁定账目（预算制 D19.8——osmanthusGeometry 模块头引用此处）：锁定预算
 *      （三角形，皮 + 卡 = 总面）High ≤ 40000 / Mid 6000–10000 / Low 1500–3000——
 *      **家族行沿用**（docs/procedural-assets/lod-spec.md §5.2 阔叶乔木行，T009.6
 *      锁定不重开；本任务不回写家族表）。8 槽 × 3 档 × 双卡实测带（2026-10-04
 *      Step 3a 探针 + 校准轮 1 收口）：High 总面 **26262–28846**（slot-0 default
 *      皮 22402 + 叶卡 2899×2 = **28200** / blossom 皮 22402 + 花簇卡 1281×2 +
 *      成叶卡 1459×2 = **27882**〔bare 159 不发射〕；皮恒 22402——结构性上限
 *      36010〔皮 + 6804 候选 × 2，100% 存活最坏情形〕≤ 家族行 40000 的结构性保证
 *      见 profile 模块头算术摘要）；Mid 总面 **6782–8078**（slot-0 皮 4854 + 6 选
 *      3 掩码卡）；Low 总面 **2162–2838**（slot-0 皮 330 + 壳卡 2312 = 578 簇 × 4
 *      ——归账随卡：default 恒绿叶壳 / blossom 逐簇混布壳）；rng 消费 slot-0 三档
 *      × 双卡真流恒等 **66966**（快照锁——Structure 测试；通透 roll 计数随流值
 *      浮动，跨槽带 66246–67260〔家族机制——校准轮 1 cwr 回调改枝长 → 保留簇
 *      559→578，+19 簇 × 6 rolls = +114 vs 首版 66852〕）；minY 三档全 0。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildOsmanthusGeometry } from '../tree/osmanthus/osmanthusGeometry';
import { OSMANTHUS_SHAPE_PROFILES, OSMANTHUS_PRESET_COLOR_ANCHORS } from '../tree/osmanthus/osmanthusShapeProfile';
import type { OsmanthusPresetId } from '../tree/osmanthus/osmanthusShapeProfile';
// 3b 并行交付（park-shader-agent）——冻结接口⑤：单入口三件套 buildOsmanthusMaterials
// (level, preset) → { bark; canopy; canopyDepth }。若该 import 在本 Step 收口时仍红
// （osmanthusMaterials.ts 未落盘）= 预期红：合并对账时主代理验证签名与返回件名。
import { buildOsmanthusMaterials } from '../tree/osmanthus/osmanthusMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面零手写十六进制——冻结接口①的单源纪律：
 *  本表 swatch / 3b 配方 / 3c CROWN_PRESETS 全部经 OSMANTHUS_PRESET_COLOR_ANCHORS
 *  消费，六值不双写——micromalus/lagerstroemia DAG 直接复制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

export const meta: ProceduralAssetMeta = {
  id: 'asset_tree_osmanthus',
  name: '桂花',
  category: 'plant',
  tags: ['植物', '树', '桂花', '木犀', '观花', '秋花', '常绿', '木犀科', '腋生花簇', '香花', '对生叶', 'broadleaf'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T013.8 八槽形态向量全量交付——体量档差异轴含逐槽 heightDomain）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内二十先例量级（D13 无新增依赖）
  triangleCount: 28200, // 实数 = slot-0 锚点 High 档 default 卡结构计数（皮 22402 恒定 + 叶卡 2899×2 = 28200——2026-10-04 Step 3a 探针 + 校准轮 1 收口终测；多档起声明面取细模档；见模块头预算锁定账目）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：乔木 canopy 链 High → Mid → Canopy
  // → Culled；canopy 源由 CanopySourceCache 经 broadleafCanopyProxy 工厂提供（021.6，恒
  // 487 面）——**常绿深绿冠 + 绿冠白点混相双行**（BROADLEAF_CANOPY_CROWN_PRESETS 加行
  // + CANOPY_SPECIES 物种表行 + drift-lock 随 Step 3c 接线，归 3c 域——族先例同款
  // 时序；crownLeaf #496b4b / crownBlossom #889975 经 OSMANTHUS_PRESET_COLOR_ANCHORS
  // 锚定——冻结接口①；远景快颤两档取叶档〔镜像转录第六例——default 零花卡〕归 3c）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'broadleaf' }, // 阔叶家族契约第二十一实例（tree/broadleaf/，T010.1；木犀科木犀属常绿小乔木按家族形态域归 broadleaf——观花/腋生簇卡/秋花轴/常绿为语言轴非形态域分类轴（013.1 裁定同构：圆头浓密冠 ⊂ 阔叶参数域 + 腋生簇卡/heightDomain = 资产侧语言位，零契约级结构需求——族内首个木犀科成员同判不另立形态域行）
  // 色卡（T013.8 双卡——花叶同放型 cerasifera 型第五例：卡 = 形态语义卡（几何分源）非纯
  // 色卡）：default = 长季·常绿满冠（#38683a 常绿深绿 = OSMANTHUS_PRESET_COLOR_
  // ANCHORS.leaf 单源派生【三源直锚——NC State lustrous dark green + RHS glossy dark
  // green + Bean's glossy evergreen：族内成叶色罕见有直句锚；全仓冠色零碰撞核验】；
  // **常绿身份卡**——秋冬亦绿冠〔族内前七成员 default 均落叶长季相的本资产新面〕；
  // blossom 成叶与 default 共用域——常绿 + 秋花无幼叶相零键控）/ blossom = 花季·
  // 花叶同放（#889975 绿冠白点混相端 = OSMANTHUS_PRESET_COLOR_ANCHORS.crownBlossom
  // 单源派生——**谱系链第九点淡黄-金黄系首例：族内首黄端 R≥G≥B 双轴亮支**〔深绿冠
  // 0.6 × 腋生黄白点簇层 0.4 混相——对齐 M25 覆盖带 [0.30,0.55] 中值〕；秋季满冠腋生
  // 白-淡黄点簇层 on 深绿冠〔香花视觉代理主读向——裁定 10〕+ 成叶冠内透现读向；近景
  // 朵色两端锚花 #e6e1b4 / 金黄 #e1b464 归 3b SDF 域）。冠变干不变：两卡干/骨架/皮
  // 相同渲（第 19 语言灰褐变体 #8d8a85），远景 canopy 冠色随卡（深绿冠 / 混相冠
  // #889975）；物种表行〔风动/变奏/干柱色转录〕随 3c 回填（metasequoia「3a 先锁色、
  // 物种表行落地回填」先例）
  presets: [
    { id: 'default', label: '长季·常绿满冠', swatch: hexOf(OSMANTHUS_PRESET_COLOR_ANCHORS.leaf) },
    { id: 'blossom', label: '花季·花叶同放', swatch: hexOf(OSMANTHUS_PRESET_COLOR_ANCHORS.crownBlossom) },
  ],
  // 双卡分源几何激活位（T013.1 3c 缓存共享层机制直接复用，本资产第八消费者，仅此
  // 一处）：两卡 geometry 不同（default 常绿满冠 vs blossom 腋生花簇卡 + 成叶混布）——
  // ProceduralSourceCache 读本字段令共享键含卡段（跨卡零共享）；Renderer
  // resolvePoolKey 池键本含卡段无需消费
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（T013.8 Step 3a 探针 2026-10-04 + 校准轮 1 收口：h
    // 3.998–6.231 / w 4.011–5.752——双卡合读）。物种锚 slot-0 **5.027m 高**（树高
    // 生产锚 3–5(–10)m 四源承重——slot-0 目标锚 5.0〔FRPS 3–5m 上界 = 公园中龄单干
    // 典型带中值〕；**+0.5% ⊂ 5.0 ±2% 材质锚带一次收口**〔校准轮 1：首版 4.818 =
    // −3.6% 越带 → heightDomain 域上抬对锚，涌现系数 0.965——mume 先例同款路径〕）；
    // 体量差异轴 slot-4 ≈4.07 / slot-5 ≈6.23（**⊂ 6.1 ±10% 目标带**〔校准轮 1：
    // 首版 7.343 超标 → cwr 0.85 宽度补偿 + 域深降联动，涌现系数 1.34；FOC (-10)m
    // 硬域内〕；体量序涌现面成立〔slot-4 全槽最矮 / slot-5 全槽最高〕）；w/h 涌现带
    // 0.902–1.035 **⊂ 工程档 [0.9, 1.1]**（校准轮 1 cwr 四槽回调收口——首版
    // 0.863–1.175 两端越带，persica 收冠先例同款路径）
    heightRange: { min: 3.9, max: 6.3 },
    widthRange: { min: 4.0, max: 5.8 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T013.8 八槽形态向量）：枚举 8 槽 morphSeedOf 逐位比对
 * 还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）与未填槽一并
 * 回落 slot-0 标准组合（二十先例前后行为兼容同构）。**不扩展 ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return OSMANTHUS_SHAPE_PROFILES[Math.min(slot, OSMANTHUS_SHAPE_PROFILES.length - 1)]!;
  }
  return OSMANTHUS_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 双卡卡位 id（T013.8 双卡分源——花叶同放型 cerasifera 型第五例）：
  // **进几何路由**（default = 常绿满冠卡人口 / blossom = 秋季腋生花簇卡 + 成叶卡混布
  // 卡人口——geometry 随卡分源，D19.2 结构级变体语义）+ 冠卡材质次参（冻结接口⑤
  // (level, preset) 路由序；default 花域分支不编译）；未知卡 id 回退 default（值域校验
  // 归 Renderer resolvePoolKey 单一 choke point——工厂不做第二套校验，校验双写会漂移）
  const preset: OsmanthusPresetId = params?.preset === 'blossom' ? 'blossom' : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildOsmanthusGeometry(rng, profileForSeed(seed), level, preset);
  const materials = buildOsmanthusMaterials(level, preset); // 冻结接口⑤：{ bark; canopy; canopyDepth }
  return {
    geometry,
    material: [materials.bark, materials.canopy], // 契约序 [皮, 冠卡]（mergeGeometries 层序；花簇卡入卡组〔uv v 域身份标记〕，材质接口记档见几何模块头）
    customDepthMaterial: materials.canopyDepth, // 影 pass 卡影裁切走 InstanceSource 契约通道——档位随 level 匹配、归源所有（缓存 dispose）；**不随卡分叉**（v 域双分支恒在——Runtime 跨卡共享一份，族先例同款）
  };
}
