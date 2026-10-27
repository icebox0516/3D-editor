/**
 * runtime/procedural/assets/asset_herb_hylotelephium —— 程序化植物资产：八宝
 * （园艺语境混称「八宝景天」*Hylotelephium erythrostictum* (Miq.) H. Ohba
 * 〔景天科 Crassulaceae 四源一致——**项目内新科**；八宝属首例——FRPS 印刷卷
 * 广义景天属 / FOC Ohba 独立属分置四源闭合〔萱草/麦冬/玉簪/葱兰分置先例同构
 * 第五例〕；属内「雄蕊不伸出 + 白粉花 + 疏锯齿窄长叶」端〔FOC 检索表 11 组〕
 * ——近缘长药八宝 *H. spectabile*（紫红花 + 雄蕊伸出 6-8mm 四判据域外）与
 * *H. telephium*（欧洲高型紫红端）域外记档；「八宝景天/景天」商品混称域防
 * 混入〕），T015.6 地被/草本族**第六成员——轻轨常轨第四例（D46：Baseline +
 * herbFamilyHarness 就位消费）+ HerbShapeProfile 转正定稿后纯消费第四例**
 * （23 字段纯消费零结构改动 + 一项主代理预授权 D31.2 文档级补记〔fanCount
 * 零值谱位——fan 构件缺位茎生体首例〕——六谱位承重：**茎生体构型族内首例**
 * 〔fan 基生扇丛缺位 + 葶广义化承体——体量主体 = 茎 + 茎生叶的反转〕+ 肉质
 * 长圆叶谱位第二点〔aspect 1.3-3.5——hosta 宽卵 1.2-2.0 近邻互证〕+ **对生-
 * 轮生叶序族内第六型**（十字 ±90° 交替零 rng 确定性方位）+ **冷粉花色轴族
 * 内首例第六位**（粉端——iris 蓝紫 ∥ hem 橙红 ∥ hosta/zeph 白 ∥ oph 无花后）
 * + **平顶聚伞密簇着生谱第六型**（zeph 单花端对极——1 序/茎顶生 × 40 花点
 * 统计卡·花点版首例）+ 秋花窗第三点〔8-10 与玉簪/葱兰同窗〕+ 体量中端
 * 〔30-70cm〕）+ 花型第十五式「平顶聚伞密簇序统计卡」（朵级真比例不适用
 * ——花径 1cm ≪ 链下界 3.5cm 约 3.5 倍 → 序级统计卡〔oph 果统计卡 + cercis
 * 束卡 + viburnum 圆锥序统计档谱系——花点版首例〕）+ 卡序 default 盛花 ∥
 * foliage 纯茎叶（**花序层关闭型双卡·scapeClosesAtAlt 例外行族首例**——
 * 茎管保留：管即骨架非花器不可关）+ 落叶宿根第六点（foliage 卡非全年有效
 * + 冬枯 Constraints 记档）。入口契约组织方法复制自 asset_herb_zephyranthes
 * / asset_herb_hosta（同构：morphSeed → slot → profile 路由 + preset 尾参
 * 路由 + presetSplitsGeometry 卡内容分源 + LOD 三档透传 + customDepthMaterial
 * 通道 + 资产模块头账目口径），几何/结构语言见 ./tree/hylotelephium/
 * hylotelephiumGeometry 模块头（Step 3a 交付——草本第五参考系茎生体变体的
 * 几何落地）。消费造型档干旱花境中龄密茎盛花个体 ≈0.37m 涌现〔config 域
 * 全典型带 [0.30, 0.70]m——志书茎高双源 Verified 直读；**族内体量中端**：
 * 落 iris 0.30-0.45 与 hosta 0.40-0.80 带间中段第六点；M3/M8 边界机位档
 * 0.5m ×~7 ≈ 3.5m 归 3c 实测定档 + 近帧 1-1.5m（花点 @1m ≈30px 弱可辨序级
 * 主读向——zeph 花径回摆协议同判）〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32
 * (params.seed) 驱动全部茎位〔零 rng 确定性规则〕/茎管环位/茎生叶位/花点
 * 候选随机量（**rng 消费顺序即契约**：同 seed 逐位同结果；**双卡 × 三档六
 * 组合 rng 消费恒等 334**〔slot-0 真流闭包实测——骨架全程不读 preset + 档位
 * 只改发射 + 茎位零 rng + 花点位/蕾-开门 posHash 零派生〔本资产新增消费位
 * ——蕾-开门为色层路由非几何二态，bloomOpenCount 门类的统计卡零位〕，
 * hylotelephiumShapeProfile 模块头设计①②③④〕，结构计数类跨槽恒等 ⇒
 * 8 槽 × 双卡 × 三档 48 组合逐位恒等 334——Slots 分件锁），几何生成全部
 * 在 ./tree/hylotelephium/hylotelephiumGeometry（短根茎侧芽丛 4 茎基盘
 * 确定性发射〔rank 均布方位 + rank 梯度半径 + clumpAsymmetry posHash 散布〕
 * + cm 级粗茎管〔radial 5 × segs 5——hosta 同拓扑〕+ 对生十字茎生叶 12/
 * 茎〔水平放射 + 俯仰 8-40° 上伸——体量主体层〕+ 茎顶平顶浅穹序面〔1 序/
 * 茎 × 40 花点 sunflower 位阵 posHash 零 rng + 蕾-开门色层门〕+ 三域卡组 +
 * LOD 发射计划 + minY 精确贴地）；全部数值依据 docs/research/
 * hylotelephium-reference.md Spec **@1.0**（2026-10-26 落盘——主代理 D38
 * 终审 PASS 零修正；开工校验一致），逐字段注释见 ./tree/hylotelephium/
 * hylotelephiumShapeProfile（Step 2 交付——**该文件只读**）。形态参数类型
 * = 草本家族契约 ./tree/herb/herbShapeProfile（HerbShapeProfile 转正定稿
 * ——本资产 = 第六真实消费者：两扁平组 + scape 嵌套组全字段消费零增删）。
 * build 内做 morphSeed → slot → profile 路由（profileForSeed O(8) 纯查表
 * ，非槽种子回落 slot-0——公共签名不变，不扩 ProceduralBuild）。
 * params.seed 缺省回落 slot-0 锚点 morphSeed（morphSeedOf
 * ('asset_herb_hylotelephium', 0)——与 ProceduralSourceCache 传入值逐位
 * 一致：无参路径 = 缓存路径 = 同一棵锚点株）。尺度参照真实草本：**消费
 * 主窗 0.30-0.70m 涌现高 × 竖向主导等径-偏窄丛**（config 域全槽 ⊆ 志书茎
 * 带 30-70cm 双源主锚——茎高即整株高〔茎顶即包络顶 0.92-1.00×h〕）；8 槽
 * 实测涌现带〔双卡合读，High 档，Step 3a 探针 2026-10-26〕高 **0.317-
 * 0.686m** / 宽 **0.192-0.489m** / **w/h 0.605-0.748**（**竖向主导主锚
 * 读向**：全槽 ⊂ 族带 [0.53, 1.235] 不越界无需例外记档——slot-1 小体量端
 * 0.605 低沿 / slot-5 疏朗上端 0.748 高沿；**探针回调记档**：初档〔纯
 * posHash 茎基散布 + 叶俯仰 18-52°〕涌现低沿 0.49 越族带下界 0.53 ⇒ 茎基
 * rank 梯度保底 + 俯仰带下移 8-40° 双物理轴回调后全槽回带——设计位
 * clumpWidthRatio 不动，见几何模块头常量记档）；原点 = 底部中心 minY
 * 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/hylotelephium/
 * hylotelephiumMaterials——3b 并行交付 buildHylotelephiumMaterials(level,
 * preset) 单入口三件套 { scape; canopy; canopyDepth }〔冻结签名——iris/
 * hemerocallis/ophiopogon/hosta/zephyranthes buildXxxMaterials 同构；**3a/3b
 * 合并对账归主代理收口——冻结接口①② v 域/花点卡宽 3b 侧已 re-export 对账
 * 〔模块头记档 ✓〕**〕+ 色锚单源 HYLOTELEPHIUM_PRESET_COLOR_ANCHORS **在
 * profile**〔Step 2 冻结 **7 键**：leaf/stem/flowerPink 三器官色 + budTint/
 * antherPurple 两色层 + crownBlossom/crownFoliage 冠双行——观花冷粉系资产
 * 增层位；3b/注册面/3c CROWN_PRESETS import 消费，本表 swatch 自该导出零
 * 手写十六进制〕）；按 uv v 域三域分流〔阈值 3.0/6.0/7.0 族先例同构——
 * **首域 [0, 3) fan 域空置**〔fan 缺位〕；单源 hylotelephiumGeometry
 * HYLOTELEPHIUM_CARD_V_DOMAINS（3b 侧 import 消费 re-export——测试锁两侧
 * 逐位相等）〕：
 *      0 茎管（茎 4——branchCount 0 无侧枝管；**两卡恒在**〔花序层关闭型
 *        例外行：茎管 = 骨架非花器，组 0 count > 0 ≠ 先例 foliage 空管组〕
 *        ）——scape 件：茎粗壮肉质绿单色（stem 锚——**族内首个 foliage 恒
 *        消费葶管色键**：管面两卡恒 200 ⇒ scape 件两卡同渲）
 *      1 冠卡（茎生叶真比例肉质长圆卡 48 + **冷粉花点统计卡 160**〔default
 *        〕）——canopy 件：叶 SDF（**肉质长圆-卵状长圆形 aspect 1.3-3.5
 *        谱位第五位** + 基部渐狭 + 先端急尖-钝 + 蓝绿-灰绿蜡被第六绿〔族内
 *        首个 B 通道抬升叶绿端〕+ 背光透射低透档 + 缘疏锯齿弱档/absence）+
 *        花点卡 SDF（**cos5θ 五瓣星形第十五式**：冷粉统计卡 + 蕾微紫晕色层
 *        〔budFraction posHash 门——aLeafRand 宿主同值双消费〕+ 紫药点层 +
 *        平顶序面浅穹位）+ 风动（草本三档——肉质厚叶高刚度 + 粗壮直立茎低
 *        柔度的整丛缓摆档候选；树高锚 heightDomain 涌现值同源——3b）——
 *        全归 3b SDF 域。
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（管 0 / 卡 1，D15
 *      免组膨胀）；卡影裁切深度材质走 InstanceSource 契约通道
 *      customDepthMaterial（T009.5 立契）：build 返回三件套的 canopyDepth
 *      件（档位匹配；不随卡分叉——两卡共享深度链，SDF alpha 与表面材质
 *      共享同一 GLSL 字符串——shadow-visual-sop §1.4；GLSL 同源字符串归
 *      3b——几何/入口侧只透传引用）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡
 *      随机茎生叶 ∈ [0,1) 同卡 6 顶点同值〔第 6 rng draw 双职能——微尺度
 *      同值派生〕；**花点卡 = 蕾-开门 posHash ∈ [0,1) 同值双消费**〔gate <
 *      budFraction 0.30 ⇒ 蕾相色层——3b 色层路由；统计卡位点阵语义零 s_c
 *      锚，014.10R〕；管组恒 0）、aBend（风动摆幅权重，卡内根→尖非降；
 *      管组恒 0）；aSeed = 实例级个体相位（Runtime/D20.4 注入，几何零提供）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：
 *      preset 进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类
 *      池键原生支持）；**default/foliage 两卡 geometry 不同**（default =
 *      花序层全链保留〔茎管 200 + 茎生叶 48 + 花点 160 → 冷粉平顶序冠〕vs
 *      foliage = **花序层关闭 + 茎管/茎生叶保留**〔管 200 恒在 + 茎生叶 48
 *      ——成熟营养相同高茎叶丛；**scapeClosesAtAlt 例外行族首例**：茎管 =
 *      茎生体骨架非花器不可关〔vs iris—zeph 五成员「葶系统全链关闭」的管面
 *      恒 0〕；花点卡候选零 rng 本位生成后不进 buffer——rng 消费恒等不破；
 *      花器官层 alt=0 断言资产测试侧自锁——基线 dualCard 成员行 scape
 *      ClosesAtAlt: false + notes 记档〕——卡内容分源；**总面互异型**：
 *      对账不变量 default.卡面 208 = foliage.卡面 48 + 花序层卡面 160——
 *      default 616 vs foliage 296 的结构性差分〔iris 502/70 ∥ hem 1470/126
 *      ∥ oph 400/160 ∥ hosta 462/32 ∥ zeph 218/50 同型第六例——**管面两卡
 *      恒 200 例外对账项**〕），ProceduralSourceCache 读 presetSplits
 *      Geometry 令共享键含卡段（跨卡零共享）；Renderer resolvePoolKey 池键
 *      本含卡段无需消费。散布路径 provideSource 不携 preset → 散布实例恒
 *      default 卡（族先例同款记档——非阻塞：default = 盛花冷粉序冠正是观花
 *      地被散布背景主用例〔散布链恒 default〕）。
 *      **Low 侧亦互异**：default = 茎管 200 + 茎叶柱壳 8 + 花点壳化 32（**
 *      花点壳化** = k%5<1 真实花点位姿子集——冷粉序冠远读承载观花判例的花
 *      点壳化档；单壳卡水平面侧视归零的差分否决记档〕vs foliage = 茎管
 *      200 + 叶柱壳 only 8——花点壳的 Low 侧身份轴（观花资产 Low 双卡几何
 *      互异草本第六例）。
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行
 *      均 import profile 侧 HYLOTELEPHIUM_PRESET_COLOR_ANCHORS 消费〔单源
 *      在 profile〕，色值零双写零手写十六进制）**：default = 盛花·冷粉平顶
 *      密簇序冠（**#a3b6ab** = crownBlossom 冷粉序冠 × 灰绿茎叶体远距混相
 *      (163,182,171)——flowerPink ×0.34 + leaf ×0.66 派生：4 序 × Ø 7-11cm
 *      大序级 on 30-70cm 茎生体的顶视序冠盖度 ~1/5-1/3 读向；**冷粉冠色键
 *      herb 观花消费第五例 + 粉谱位 herb 首例**——键级计数对账归 3c 实数
 *      回填） / foliage = 纯茎叶·蓝绿密叶茎生丛（**#8eb79e** =
 *      crownFoliage 叶蓝绿灰绿锚远距提亮派生端 (142,183,158)——**族内灰绿
 *      蜡被端**（同绿对教训锁逐位核验）；**落叶宿根——foliage 卡非全年
 *      有效**〔Deciduous 参照 + 冬枯 Constraints 记档，hem/hosta 同判第三例
 *      〕；无 autumn/winter 键〔落叶 + 花身份资产键控无先例 ⇒ preset
 *      SplitsGeometry 季相人口不触发〕；**冠变管不变**：两卡茎管/茎生叶
 *      相同渲〔管面恒 200 的例外行入口侧语义〕）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存
 *      会 dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本
 *      资产不表达）：果（三判据否决第二十二例——蓇葖 5 毫米级亚像素 + 观花
 *      资产冷粉主语境 + 无观果权威句〔干序冬趣弱档记档〕）、胡萝卜状块根与
 *      短根茎（地下不可见双判定——族内地下器官第四型记档线：根状茎/块根/
 *      鳞茎三型集齐后块根型的直根储水亚型差分，不新开第四型；地上不可见 ⇒
 *      丛簇扩展机制以 scapeCount + fanBaseRadius 茎基散布消费承载）、花序
 *      梗/花梗（mm 级亚像素）、雄蕊细丝/花柱/蜜腺鳞片/萼片（内藏亚毫米——
 *      紫药点层归 3b 色层 antherPurple 键非独立几何件）、芳香（无声弱证）、
 *      叶面白粉霜 bloom（弱档入 leaf 锚统计谱）、缘疏锯齿（远中距亚像素
 *      ——3b 近景弱档或 absence）、冬季枯相（落叶宿根——Constraints 记档
 *      无键）、3 叶轮生偶现（「少有」端不入主档——hash 人口候选记档不实现
 *      ）、'Autumn Joy'/'Herbstfreude' 等两系 17 品种谱与近缘种（spectabile
 *      紫红伸出端 / telephium 高型紫红冬茎端域外记档归族门变体线——iris
 *      f. alba 判例链第七例，「八宝景天/景天」商品混称域防混入）——详见
 *      hylotelephiumShapeProfile 模块头。
 * LOD（T015.6 三档交付，家族方法复制 + 八宝差分④）：build 透传
 *      params.level（缺省 'high'——旧无参路径逐位不变）到几何与三件套
 *      材质工厂；三档同 rng 流同骨架/茎位/叶位/花点候选决策（档间不变量
 *      、发射计划见 hylotelephiumGeometry 模块头；**Mid 茎生叶奇偶位掩码
 *      24 + 花点 160 全量**〔观花资产判例——iris/hem/hosta/zeph「花卡不
 *      掩码」第四例同构〕+ **管拓扑不降 × 双卡三档六组合恒 200**〔Mid
 *      568 ⊂ [400, 600] 带内降管无对价 + Low full 站点——band 地板判定制
 *      ：降档 96 省 104 tri 但茎管骨架剪影省面不成立，zeph 同判第三例〕；
 *      **Low = per 茎交叉双竖茎叶柱壳 + 花点壳化 k%5<1 = 32 + 管 full
 *      站点**——观花资产 Low 双卡几何互异草本第六例〔花点壳差〕）；levels
 *      声明三档（D27 首版最小化 [{id}]——调度阈值归 Runtime 常量不进
 *      Profile）。
 * LOD 预算实测记档（预算制 D19.8——lod-spec §5.2 草本行消费，Step 3a
 *      探针 2026-10-26 实测，8 槽 × 3 档 × 双卡 48 组合逐组合同值〔结构
 *      计数类跨槽恒等〕）：**High default 616 ⊂ ≤ 2000 带内**（卡面 208×2
 *      = 416〔茎生叶 48 + 花点 160〕+ 管面 4×50 = 200——**族内结构性上限
 *      谱新高**：218〔zeph〕< 462〔hosta〕< 616〔hylotelephium〕——茎生体
 *      体量主体层 + 密簇序双大账目；vs Step 1 预估 550-670 带内〕；
 *      **Mid default 568 ⊆ [400, 600] 带内**（茎生叶掩码 24 + 花点 160 全
 *      量 ×2 + 管 200 不降——Step 1 裁定 7「Mid 掩码后 400-550 带内或贴线
 *      」的带内档兑现）；**Low default 280 ⊆ [130, 300] 带内**（管 full
 *      站点 200 + 茎叶柱壳 4×2×2 = 16 + 花点壳化 32×2 = 64）；**foliage
 *      296/248 越下界 measured-only**（管面保留型 foliage 族内首例——296
 *      族内 foliage 面新高仍越 Mid 下界）+ **foliage Low 216 ⊆ [130, 300]
 *      带内——bandPolicy.foliage.low = band 族内首例**（基线 bandPolicy
 *      按卡分行回填）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildHylotelephiumGeometry } from '../tree/hylotelephium/hylotelephiumGeometry';
import { HYLOTELEPHIUM_PRESET_COLOR_ANCHORS, HYLOTELEPHIUM_SHAPE_PROFILES } from '../tree/hylotelephium/hylotelephiumShapeProfile';
import type { HylotelephiumCardPresetId } from '../tree/hylotelephium/hylotelephiumShapeProfile';
// 3b 交付（park-shader-agent Step 3b——并行已落盘）：buildHylotelephium
// Materials(level, preset) → { scape; canopy; canopyDepth } 单入口三件套
// （iris/hemerocallis/ophiopogon/hosta/zephyranthes buildXxxMaterials 同构
// 冻结签名）+ 色锚单源 HYLOTELEPHIUM_PRESET_COLOR_ANCHORS 在 profile
// （Step 2 冻结 7 键——本文件 swatch 同源消费）+ 三域 v 域常量
// HYLOTELEPHIUM_CARD_V_DOMAINS 与花点卡宽 HYLOTELEPHIUM_FLOWER_POINT_CARD_W
// _MID 0.012（**冻结接口 1/2：3a hylotelephiumGeometry 侧单源导出 → 3b
// import/re-export 消费 → 测试锁两侧逐位相等**——合并对账位①②，单源方向
// = 3a 几何侧；3b 模块头对账记档 ✓）
import { buildHylotelephiumMaterials } from '../tree/hylotelephium/hylotelephiumMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crownBlossom 盛花冷粉序冠混相身份卡 / foliage = ANCHORS.crownFoliage
 *  纯茎叶蓝绿密叶丛〔CROWN_PRESETS foliage 行同源——3c 接线经同一导出〕） */
const HYLOTELEPHIUM_PRESET_SWATCH = {
  /** default 盛花·冷粉平顶密簇序冠（= 锚 crownBlossom #a3b6ab——冷粉序冠 ×
   *  灰绿茎叶体远距混相身份端；profile 单源；观花资产 default 即身份卡〔散
   *  布链恒 default〕；**冷粉冠色键 herb 观花第五例 + 粉谱位 herb 首例**
   *  ——3c 键级计数对账实数回填承载位） */
  default: HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.crownBlossom,
  /** foliage 纯茎叶·蓝绿密叶茎生丛（= 锚 crownFoliage #8eb79e——叶蓝绿灰绿
   *  锚远距提亮派生端；profile 单源；茎叶体两卡同源——营养株/花后态读向
   *  〔**落叶宿根——foliage 卡非全年有效**：Deciduous 参照 + 冬枯
   *  Constraints 记档，hem/hosta 同判第三例；花序层关闭型例外行——茎管
   *  保留〕；CROWN_PRESETS foliage 行同源） */
  foliage: HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.crownFoliage,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_herb_hylotelephium',
  name: '八宝',
  category: 'plant',
  tags: ['植物', '草本', '八宝', '八宝景天', '景天', '八宝属', '景天科', 'Crassulaceae', '观花', '冷粉', '秋花', '落叶宿根', '地被', '干旱花境', '密茎丛', '肉质叶', '茎生体', 'herb', 'hylotelephium', 'sedum 谱系域外记档', '粉花轴'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T015.6 八槽形态向量——体量 × 叶:序层比例 × 丛簇密度三差异轴，茎生体谱系）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 616, // 实数 = slot-0 锚点 High 档 default 结构计数（卡面 208×2 = 416 + 管面 4×50 = 200——Step 3a 探针 2026-10-26 实测；多档起声明面取细模档；族内结构性上限谱新高）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（iris—zephyranthes 同构通道——canopy 链 High → Mid →
  // Canopy → Culled；0.5m 主体 ×~7 ≈ 3.5m M3/M8 边界 3c 实测定档〔Step 1 裁
  // 定 7 候选非约束〕）；canopy 源由 CanopySourceCache 经 broadleafCanopyProxy
  // 工厂提供（茎场簇表 = buildHylotelephiumGeometry stats.clusters〔
  // BroadleafClusterStatsRecord 同构——跨档/跨卡恒等〕；物种表/CROWN_PRESETS
  // 增行归 3c 注册面——本文件不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'herb' }, // herb family 第六消费者（地被/草本族第六成员——轻轨常轨第四例；注册面计数对账归 3c）
  // 色卡（T015.6 两卡——Step 1 裁定 7：default 身份卡〔盛花冷粉平顶密簇序冠
  // ——观花资产散布恒 default 即盛花〕+ foliage 纯茎叶蓝绿密叶茎生丛〔T024
  // 'foliage' id 域消费者语义位；**落叶宿根——foliage 卡非全年有效**——
  // 冬枯 Constraints 记档，vs 鸢尾/麦冬常绿〕；无 autumn/winter〔落叶 + 花身
  // 份资产键控无先例 ⇒ 季相新增人口不触发〕、无变体卡〔'Autumn Joy'/
  // 'Herbstfreude' 等两系 17 品种谱 + 近缘紫红端域外记档归族门变体线——iris
  // f. alba 判例链第七例〕；swatch 两处同源：default = ANCHORS.crown
  // Blossom / foliage = ANCHORS.crownFoliage——零手写十六进制；**冠变管不
  // 变**：两卡茎管/茎生叶相同渲〔管面恒 200 例外行〕）
  presets: [
    { id: 'default', label: '盛花·冷粉平顶密簇序冠', swatch: hexOf(HYLOTELEPHIUM_PRESET_SWATCH.default) },
    { id: 'foliage', label: '纯茎叶·蓝绿密叶茎生丛', swatch: hexOf(HYLOTELEPHIUM_PRESET_SWATCH.foliage) },
  ],
  // 双卡分源几何激活位（D19.2/D44 结构级变体——**花序层关闭型·scape
  // ClosesAtAlt 例外行族首例**〔iris—zephyranthes 五成员「葶系统全链关闭
  // 型」的茎生体变体〕，仅此一处）：default/foliage 两卡 geometry 不同
  // （default 花序层全链保留 vs foliage 花序层关闭 + 茎管/茎生叶保留——
  // 卡内容分源；**总面互异型**：default 616 vs foliage 296 的结构性差分
  // 〔管面两卡恒 200 例外对账项〕；**Low 侧亦互异**：default 茎管 200 +
  // 茎叶柱壳 + 花点壳化 32 vs foliage 茎管 200 + 叶柱壳 only——花点壳的
  // Low 侧身份轴）——ProceduralSourceCache 读本字段令共享键含卡段（跨卡
  // 零共享）；Renderer resolvePoolKey 池键本含卡段无需消费。散布路径
  // provideSource 不携 preset → 散布实例恒 default 卡（族先例同款记档
  // ——非阻塞）
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（**Step 3a 探针实测 2026-10-26：h 0.317-0.686
    // / w 0.192-0.489**——双卡合读〔茎顶即包络顶：茎高 0.92-1.00×h + 序冠
    // 微凸——茎高即整株高的族内最直接体量锚〕；外沿取整对账：min 向下 /
    // max 向上——0.3166→0.31 / 0.6857→0.69 / 0.1916→0.19 / 0.4886→0.49。
    // 物种锚 slot-0 default **0.372m 高**涌现（全典型带 [0.30, 0.70] 域内
    // 种子涌现的锚点株——干旱花境中龄密茎盛花个体）；**w/h 0.605-0.748**
    // （竖向主导主锚读向：全槽 ⊂ 族带 [0.53, 1.235] 不越界无需例外记档
    // ——slot-1 小体量端 0.605 / slot-5 疏朗上端 0.748；**探针回调记档**：
    // 初档涌现低沿 0.49 越族带下界 ⇒ 茎基 rank 梯度保底 + 叶俯仰带下移双
    // 物理轴回调后全槽回带——clumpWidthRatio 设计位不动）；竖向主导由
    // 茎高即整株高承载，物理冠幅 = 茎基散布 fanBaseRadius + 茎生叶外展
    // （水平放射 + 俯仰 8-40°）+ 序径共构）
    heightRange: { min: 0.31, max: 0.69 },
    widthRange: { min: 0.19, max: 0.49 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T015.6 八槽形态向量——iris—zephyranthes
 * profileForSeed 同构）：枚举 8 槽 morphSeedOf 逐位比对还原 slot 索引（O(8)
 * 纯查表，确定性）；非槽种子（如测试直传任意 seed）与未填槽一并回落 slot-0
 * 标准组合（先例前后行为兼容同构）。**不扩展 ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return HYLOTELEPHIUM_SHAPE_PROFILES[Math.min(slot, HYLOTELEPHIUM_SHAPE_PROFILES.length - 1)]!;
  }
  return HYLOTELEPHIUM_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（Step 1 裁定 7——观花资产卡序：default = 盛花
  // 冷粉平顶密簇序冠身份卡〔散布链恒 default 即盛花〕）：几何路由 default/
  // foliage 两卡源（foliage = 花序层关闭 + 茎管/茎生叶保留〔结构级·例外行〕
  // ；HylotelephiumCardPresetId 双值卡位——未知卡 id 回退 default）
  const preset: HylotelephiumCardPresetId = params?.preset === 'foliage' ? 'foliage' : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildHylotelephiumGeometry(rng, profileForSeed(seed), level, preset);
  // 三件套（契约序 [茎管, 冠卡]——mergeGeometries 层序）：scape 不随卡（**两
  // 卡茎管恒在——例外行：管面 200 两卡同渲语义**）/ canopy 随两卡色域路由
  // （default = 三域全配方〔茎生叶肉质长圆 SDF + 冷粉花点统计卡三色层〕/
  // foliage = 茎生叶域 only 键控兜底——茎叶体两卡同源）/ canopyDepth 不随卡
  // 分叉（两卡共享深度链——档位随 level 匹配）；
  // customDepthMaterial 通道接线（T009.5 契约通道——合并对账归 3c）
  const { scape, canopy, canopyDepth } = buildHylotelephiumMaterials(level, preset);
  return {
    geometry,
    material: [scape, canopy],
    customDepthMaterial: canopyDepth,
  };
}
