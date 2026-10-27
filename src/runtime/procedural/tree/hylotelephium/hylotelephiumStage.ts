/**
 * runtime/procedural/tree/hylotelephium/hylotelephiumStage —— window.__hylotelephium
 * DEV 出图面（T015.6 Step 3c；zephyranthesStage 同构复制——**地被/草本族第六成员
 * + 八宝属首例〔八宝 *Hylotelephium erythrostictum* (Miq.) H. Ohba，景天科
 * Crassulaceae **项目内新科**——FRPS 印刷卷广义景天属 / FOC Ohba 独立属分置
 * 四源闭合（萱草/麦冬/玉簪/葱兰分置先例同构第五例）〕+ 轻轨常轨第四例
 * （D46——Baseline + herbFamilyHarness 就位消费）+ HerbShapeProfile 转正定稿
 * 后纯消费第四例（23 字段纯消费零结构改动 + fanCount 零值谱位 D31.2 文档级
 * 补记第三例）+ **茎生体构型族内首例**〔fan 基生扇丛缺位 + 葶广义化承体
 * ——体量主体 = 茎 + 茎生叶的反转：4 茎基盘确定性发射〔零 rng 茎位〕+
 * caulineLeafCount 12/茎大值首例对生十字 + 1 序/茎顶生平顶聚伞 × 40 花点
 * sunflower 位阵统计卡·花点版首例（花型第十五式——朵级真比例不适用：
 * 花径 1cm ≪ 链下界 3.5cm）〕+ **冷粉花色轴族内首例第六位**（iris 蓝紫 ∥
 * hem 橙红 ∥ hosta/zeph 白 ∥ oph 无花后粉端——蕾微紫晕深 → 盛放冷粉近白
 * 双色梯度 + 紫药点层）+ 长圆肉质叶 SDF 谱位第五位（aspect 1.3-3.5——
 * hosta 宽卵 1.2-2.0 近邻互证）+ 蓝绿蜡被第六绿（族内首个 B 通道抬升叶绿
 * 端）+ **花序层关闭型双卡·scapeClosesAtAlt 例外行族首例**（茎管保留——
 * 管即骨架非花器不可关：管面两卡恒 200；vs iris—zeph「葶系统全链关闭」
 * 的管面恒 0）+ 落叶宿根第六点（foliage 卡非全年有效））的出图语义**：
 * 方法零新面（先例同构复制），数值面换八宝实数 + **herb family 第六例
 * Stage（registry 单源表第 44 行的 DEV 载体——表驱动装配零新增装配代码）+
 * M3 机位档消费不新开**（0.372m 锚点主体 ×~8 ≈ 3m；主体带读向定档——
 * 全典型带 0.30-0.70 中值 0.5 ×~7 ≈ 3.5m 邻 M3〔3m 差 0.5m〕远 M8〔8m
 * 差 4.5m〕+ iris 0.4m→M3 序列近邻插值位；**M3 草本档第五消费成员**
 * 〔iris 首定义 → oph 第二 → hosta 第三 → zeph 第四——vs 萱草体量大一档
 * 落 M8 的谱系对位〕；近帧 **1m**〔花点 1cm @1m ≈30px 弱可辨序级主读向
 * ——zeph 花径回摆协议同判；1.5m ≈20px 更弱不取〕）。
 *
 * 职责：slot-0 锚点丛的构建+挂载+转台+取景句柄工厂——build({ preset })（缺省
 * morphSeed 即锚点；**preset 双卡透传**——几何路由两卡源（default 卡内容 =
 * **茎管 4 × 50 = 200 恒在 + 茎生叶真比例肉质长圆卡 48 + 冷粉花点统计卡
 * 160**〔盛花身份卡——1 序/茎顶生 × 40 花点 × 4 序的平顶密簇点阵 + 蕾-开
 * posHash 色层门〕；foliage = **花序层关闭 + 茎管/茎生叶保留**〔成熟营养
 * 相同高茎叶丛——**scapeClosesAtAlt 例外行**：茎管 = 茎生体骨架非花器，
 * 管面恒 200 ≠ 先例 foliage 空管组；花点卡候选零 rng 本位生成后不进
 * buffer〕）、材质双卡尾参〔default 三域全配方 + '+fat' 花点 A2C 补偿
 * 〔**无 '+warm' 键**——白短波修不适用：非白花卡冷粉 albedo 染色结构性
 * 免疫〕/ foliage 茎生叶域 only 键控兜底——茎叶体两卡同源〕）→ Mesh 挂
 * **独立 Group 直挂渲染 scene**（contentGroup 兄弟——天然不参与拾取/大纲/
 * 撤销栈，沿 T003.2 散布 root 的 D5 先例）；连续渲染模式下转台 = 自有
 * rAF 每帧转 group；view() 定距/方位/仰角取景（写主相机 + controls.
 * target——球坐标口径与家族 Stage 同款 = docs/procedural-assets/
 * shadow-visual-sop.md §3：主方位 az35 / 逆光 az215–275 / 侧方位 az110–125，
 * 缺省 **3m/35°/8° = M3 机位档消费**（0.5m 级茎生体主体；slot-0 default
 * 涌现 0.372m @3m ≈ 8×）。**mountCards 双卡并排位**（Step 4 双卡验收载体
 * ——同 seed 同骨架对照：default ∥ foliage）：同槽同 seed 两卡沿 X 一字
 * 排开（A x=−0.5s default 左〔盛花冷粉序冠身份卡——秋花轴 8-10 月盛花
 * 单帧态：蓝绿灰绿蜡被密叶茎生丛 + 4 茎顶冷粉平顶密簇序冠点阵 + 蕾微紫
 * 晕层〕→ B x=+0.5s foliage 右〔纯茎叶蓝绿密叶茎生丛——成熟营养相；**
 * 落叶宿根非全年有效**〕——n=2 居中序 (i−(n−1)/2)·s，排中心 = 组位恒真
 * ）：同 seed 同骨架（双卡 rng 消费恒等 **334** 48 组合真流实测——骨架
 * 全程不读 preset + 茎位零 rng + 花点位/蕾-开门 posHash 零派生 + 花点卡
 * 候选足额生成后不进 buffer 的结构性保证，hylotelephiumShapeProfile 模块
 * 头设计①②③④）；**总面互异型双卡**：default 卡面 208×2 = 416 + 管面
 * 200 = **616** ∥ foliage 卡面 48×2 = 96 + 管面 200 = **296**（花序层
 * 关闭型第五例结构差分——对账不变量 default.卡面 208 = foliage.卡面 48
 * + 花序层卡面 160；**管面两卡恒 200 例外对账项**〔茎管保留——冠变管
 * 不变的两卡差分位 = 花点卡层，管组两卡同渲〕）；viewCards 排中心机位
 * （目标 = 组位，视心高同 VIEW_TARGET_Y）。mountWindDemo(count) 风动验收
 * 载体——build() 一次锚点源（default 卡）→ InstancedMesh ×N 间距 0.5m
 * 一排，桶几何挂 aSeed InstancedBufferAttribute（值各异 → 同槽丛不同相位
 * 摆动，D19.7）+ customDepthMaterial（build 产物自带 source.customDepth
 * Material 同源消费 = SOP §1.4「DEV 同源」；fake build 注入不带字段时才
 * 回退自建 createHylotelephiumCanopyDepthMaterial，见边界段）+ castShadow；
 * freezeTime/unfreezeTime 转调注入的 time deps（锚点取证冻结风相位）。
 * mountSlots 8 槽批量出图面（preset 可选缺省 default——散布背景主用例
 * 同相）4×2 行主序网格（间距缺省 0.7m——展开槽冠幅最大 ≈0.489m 防交叠
 * 余量 ≈0.21m〔proceduralProfile 实测带 w 0.192-0.489 双卡合读〕）；
 * mountLevels 档位强制出图面（preset 可选同缺省）——三档沿 X 一字排开
 * （high 左 / mid 中 / low 右）；**Mid 茎生叶奇偶位掩码 24 + 花点 160
 * 全量**（观花资产判例——iris/hem/hosta/zeph「花卡不掩码」同构第五例：
 * 冷粉序冠 = 观花身份 Mid 延续）+ **管拓扑不降 × 双卡三档六组合恒 200**
 * （band 地板判定制——茎管 = 茎生体骨架〔粗茎 cm 级近景可见 + 4 竖线
 * 剪影 = 远读身份轴〕，省面 104 tri 损骨架连续不成立，zeph full 站点
 * 同判第三例）；Mid default 568 ⊂ [400, 600] 带内（Step 1 裁定 7 掩码
 * 带内档兑现）；**Low = per 茎交叉双竖茎叶柱壳 8 + 花点壳化 k%5<1 =
 * 32 + 管 full 站点**（花点壳化 = 真实花点位姿子集〔非平顶序面壳卡——
 * 单壳卡水平面侧视归零的差分否决〕——序级色块远读承载观花判例的花点
 * 壳化档）——default Low 280 ∥ foliage Low 216 互异（花点壳差——观花
 * 资产 Low 双卡几何互异草本第六例）；转台旋转目标 = 当前挂载的主组
 * （单丛 / cards / slots / levels；风动排不转——平排观察语义不变）。
 * deps.build 注入位 = 测试 seam（缺省 hylotelephium asset build，产品
 * 路径不变）。边界：DEV 专用（组合根 bootstrap import.meta.env.DEV
 * 守卫挂 window.__hylotelephium〔T032 表驱动装配——speciesRegistry 行
 * stage 工厂派生〕，生产零痕迹）；资源所有权归本句柄——unmount/
 * dispose 摘自己的 group 并 dispose source 资源（geometry/material
 * 〔scape+canopy 双件〕/customDepthMaterial）与自建回退深度材质 /
 * InstancedMesh 实例缓冲（build 契约每次调用 new 全部资源，绝无缓存
 * 共享误拆——双卡两份 source 逐一释放；深度材质两路对账：源带的归
 * disposeSource、fake build 不带字段时回退自建的进自持数组释放）；
 * rAF 成对取消、unmount/dispose 幂等；time deps 未注入时 freeze/
 * unfreeze 为 no-op。
 * 丛高参考（机位 target y 基准——**3c Stage 探针实测快照〔2026-10-26，
 * 经 asset 入口 build 全链〕**）：八宝 slot-0 锚 ≈**0.3715m 高**（default
 * High X 0.2238 / Z 0.2423〔w/h 0.652〕；foliage 0.3595 同段——**茎顶即
 * 整株包络顶**：茎高 0.92-1.00×h 无 fan 对照的族内最直接体量锚〔hem 高出
 * 型同型的无对照极端端〕+ default 侧序冠浅穹微凸〔domeLift 0.15 × R +
 * 花点微散布〕⇒ default−foliage 差 0.012 = 序冠盖层厚度读向；对 profile
 * slot-0 heightDomain [0.30, 0.40] 域涌现 ⊂ 志书茎高带 30-70cm 主窗），
 * 冠幅 Z ≈0.242 段（8 槽带 h 0.317-0.686 双卡合读 / w 0.192-0.489，w/h
 * 0.605-0.748——**竖向主导主锚读向**：全槽 ⊂ 族带 [0.53,1.235] 带内
 * 不越界无需例外记档——slot-1 小体量端 0.605 低沿 / slot-5 疏朗上端
 * 0.748 高沿；探针回调记档：初档涌现低沿 0.49 越族带下界 ⇒ 茎基 rank
 * 梯度保底 + 叶俯仰带下移 8-40° 双物理轴回调后全槽回带——设计位
 * clumpWidthRatio 0.75 不动）；**茎生体整丛剪影**（体量主体 = 茎生叶
 * 密叶柱带全高段 + 茎顶序冠盖层——茎顶即包络顶的连续竖柱读向）→
 * 视心取 **0.20**（**整株包络中点口径**：slot-0 default 涌现 0.3715
 * 中点 0.1858——0.05 步进中点值近取 **0.20**〔iris 0.4458→0.2229→0.20
 * / hem 1.153→0.5766→0.60 / oph 0.2769→0.1385→0.15 / hosta 0.5872→
 * 0.2936→0.30 / zeph 0.2244→0.1122→0.10 同档步进中点值近取法——与
 * iris 同值并列档的体量中端第一点〕；**任务书候选 ≈0.25 域中值未采纳
 * ——预估是候选非约束，实测步进中点值近取记档**〔zeph「任务书预估
 * ≈0.15 实测 0.10」同型对位——按族内口径实测产出记档〕）；**材质树高
 * 锚 0.50m 本地单源直读**（HYL_WIND 十常数——profile slot-0
 * heightDomain [0.30, 0.40] 域中值直读〔0.30 + 0.40/2 = 0.50——茎高即
 * 整株高的直读端〕；涌现 0.3715 偏差 **−25.7% 越出 2% 带——锚同步轮
 * 记档上报**〔域中值锚〔0.50〕对 slot-0 涌现〔0.3715〕的域内下沿张力：
 * 域中值 = 8 槽全典型带代表锚非 slot-0 个体锚——族内 iris/hem/oph/
 * hosta/zeph 五先例域 span ≤0.15 锚贴合 ⊂2%，本例域 span 0.40 全带最
 * 宽 ⇒ 域中值与单槽涌现差放大；**不改代码不回调**——3b 模块头既档
 * 「3c 实测后偏差 >2% 归校准轮同步回调」的裁定权在主代理，本文件零
 * 触碰 3b 交付；回调位 = HYL_WIND position.y 行 + HYL_CANOPY_SHADE 丛冠
 * 基行——记档归 Step 4 判读输入〕〕）；stats 锚点实数 = slot-0 High
 * default 组合：管 4×50 = 200 / 茎生叶卡 48×2 = 96 / 花点卡 160×2 =
 * 320（triangleCount **616**——meta 锁定账目同值）；foliage 卡组 =
 * 茎生叶 48×2 = 96 + 管 200（总面 **296**）；Mid default 568（管 200
 * 不降 + 茎生叶掩码 24×2 = 48 + 花点 160×2 = 320）∥ foliage 248；
 * Low default **280**（管 full 站点 200 + 茎叶柱壳 4×2×2 = 16 + 花点
 * 壳化 32×2 = 64）∥ foliage **216**（管 200 + 叶柱壳 16——Low 双卡
 * 互异草本第六例：花点壳差）。
 * 排距/机位档（随冠幅取距——防交叠档）：CARDS 0.5（slot-0 冠幅 ≈0.23
 * 防交叠余量 ≈0.27m）/ viewCards 0.8（双卡横向总跨 = 0.5×1 + 0.23 ≈
 * 0.73m，0.8m 上取留边，「distance ≈ 实宽上取留边」口径——对照帧适配
 * 档，单丛基线恒 M3）/ SLOTS 0.7（展开槽冠幅最大 ≈0.489 防交叠余量
 * ≈0.21m）/ viewSlots 3（4×2×0.7m 网格含冠幅实宽 ≈3×0.7+0.49 ≈
 * 2.59m——3m 留边全入画可辨）/ LEVELS 0.7 / viewLevels 2（三丛跨 =
 * 2×0.7+0.49 ≈ 1.89m——2m 上取留边）/ WIND_DEMO 0.5。
 * 取证机位能力缺口评估（3c 记档，归 Step 4 判读输入）：**序级统计卡
 * 判读位**——冷粉花点统计卡（花径 1cm 真比例统计档 + billboard 余量
 * 0.012 方卡〔3a HYLOTELEPHIUM_FLOWER_POINT_CARD_W_MID 单源〕，cos5θ
 * 五瓣星形 z⁵ 链 + 谷底深谷 + 宽披针瓣形 + 蕾-开乘性 tint + 紫药点层）
 * @M3 3m 单点 ≈ **5px 亚像素**〔朵级承诺零——序级主读向：冷粉平顶密簇
 * 序冠色块远读身份位；远读经 crownBlossom 冠色行承载〕；**1m 近帧 =
 * 花点细读位**（近帧协议 **1m**〔zeph 花径回摆同判：<1m 不拍（近剪面
 * 伪影协议执规）〕：花点 1cm @1m ≈ **30px 弱可辨**〔序级主读向的近读
 * 承载位——五瓣星形弱档读向 + 蕾微紫晕深/盛放冷粉双色 + 紫药花心暗点
 * 对比；1.5m ≈20px 更弱不取〕）；**长圆肉质叶 SDF 判读**——真比例
 * 茎生叶卡 0.06-0.16m @M3 ≈ 60-160px 中卡可辨档（长圆-卵状长圆轮廓 +
 * 基部渐狭弓升 + 钝圆端近等宽高原 + 急尖-钝两可域 + 蓝绿蜡被第六绿
 * ——vs hosta 宽卵心形基内凹 ∥ zeph 细线 terete 的姿差读向：水平放射
 * + 俯仰 8-40° 上伸的密叶柱带）；**茎生体株型剪影判读**——4 茎竖线
 * + 密叶柱 + 茎顶序冠盖层的连续竖柱 @M3 可辨（族内首例茎生体的身份位
 * ——vs 五先例基生 fan 丛 + 葶阵的二段剪影）；**粗茎近读判读**——
 * cm 级粗壮肉质绿茎（Ø 6-14mm 管径 + 光滑微泽）@1m ≈ 6-14px 可辨弱档
 * 〔族内首个近读可见茎管——先例 mm 级葶管亚像素的对位〕；**净粉轴
 * 信号窗判读位**——冷粉花点 R−G +13 ∧ B−G +8 双高弱信号（flowerPink
 * 0xe9dce4 (233,220,228)——族内第五种信号窗型：vs iris B 主导/hem R
 * 主导/oph 果 B 主导/hosta 白亮饱双阈；信号弱是冷粉近白的物理现实
 * ——工具按弱阈窗设计 + skyRef 空帧护栏〔day 天空偏冷蓝会入窗〕+
 * default−foliage 双帧差分主读数，coverage-hylotelephium.mjs 承载）；
 * 远景 canopy 帧（表示过渡带外 + distribution 探针佐证——012.3 教训：
 * 机位按包围球体量校验勿 cull；八宝簇场 = 茎场簇表〔簇位人口 =
 * scapeCount 4——茎生体全柱包络〕含序冠带〔茎顶即包络顶〕——canopy
 * 远读 = 密叶竖柱簇 + 干柱线，冷粉序冠层远读亚像素归并冠色混相
 * 〔nandina/hem 二段剪影同型结构性记档，形态比带覆写行见
 * broadleafCanopyProxy.test 行内注释〕）。
 */
import * as THREE from 'three';
import { build, meta } from '../../assets/asset_herb_hylotelephium.asset';
import { morphSeedOf } from '../../../../domain/assets';
import type { ProceduralLevel } from '../../../../domain/assets';
import type { ProceduralBuild } from '../../types';
import { createHylotelephiumCanopyDepthMaterial } from './hylotelephiumMaterials';
import type { HylotelephiumMaterialPresetId } from './hylotelephiumMaterials';
import { HYLOTELEPHIUM_CARD_V_DOMAINS } from './hylotelephiumGeometry';
import type { InstanceSource } from '../../../instancing/InstancedAssetPool';

/** 取景依赖：主相机 + 轨道控制目标（结构类型——bootstrap 注入 renderer 实件，测试可注桩） */
export interface HylotelephiumStageDeps {
  /** 挂载目标（渲染 scene；scene 兄弟组不参与拾取——D5） */
  scene: THREE.Object3D;
  camera?: { position: THREE.Vector3 };
  controls?: { target: THREE.Vector3; update(): void };
  /** uTime 时钟控制（结构类型——bootstrap 注入 Renderer.uTime；锚点取证冻结风相位） */
  time?: { freeze(): void; unfreeze(): void };
  /** 构建函数注入位（缺省 = hylotelephium asset build；测试注桩 fake build——preset/
   *  level 透传断言不依赖真实路由落地时序；产品路径 bootstrap 不传，行为不变） */
  build?: ProceduralBuild;
}

/** 组 1 两卡种分项（茎生叶真比例肉质长圆卡 / 冷粉花点统计卡——v 域分治：
 *  v ∈ [3.0,5.95] 茎生叶域〔首域 [0,3) fan 缺位零卡死区零几何〕/ v ∈
 *  [7.0,9.95] 花点域〔统计卡位点阵语义零 s_c 锚——014.10R；茎管域 [6.0,
 *  6.97] 归组 0 管组非卡组〕；default = 茎生叶 + 花点全链〔**总面互异型**：
 *  default.卡面 208 = foliage.卡面 48 + 花序层卡面 160〕/ foliage 恒全
 *  茎生叶卡 48〔花序层关闭——花点分项恒 0 的结构性保证〕；Low 壳卡归账
 *  同口径〔default Low = 茎叶柱壳 8 + 花点壳化 32——k%5<1 真实花点位姿
 *  子集〕；2 tri/卡守恒；cardTriangles/cardCount = 组 1 合计口径 */
export interface HylotelephiumCardSplit {
  /** 茎生叶真比例肉质长圆卡三角（组 1 [3.0,5.95] 域分项——对生十字 12/茎
   *  × 4 茎 = 48 两卡同保留〔花序层关闭型双卡的茎生叶恒在项〕；Mid 掩码
   *  24；Low = 茎叶柱壳 8 归账本域） */
  caulineLeafTriangles: number;
  /** 冷粉花点统计卡三角（组 1 花点域 [7.0,9.95] 分项——1 卡 = 1 花点统计位
   *  〔40 点/序 × 4 序 = 160——sunflower 位阵零 rng；蕾-开 posHash 门为色层
   *  路由非几何二态〕；foliage 恒 0；Low = 花点壳化 32 人口） */
  flowerTriangles: number;
  /** 茎生叶卡数（= caulineLeafTriangles / 2） */
  caulineLeafCards: number;
  /** 花点卡数（= flowerTriangles / 2） */
  flowerCards: number;
  /** 组 1 合计三角（= 茎生叶 + 花点分项之和；首域 [0,3) 死区零几何——合计
   *  ⊂ 组 1 总量，死区非零即几何契约违约的读数信号） */
  cardTriangles: number;
  /** 组 1 合计卡数（= caulineLeafCards + flowerCards） */
  cardCount: number;
}

/** mountSlots 模式逐槽账目（slot 序号 + 该槽组 0 茎管/两卡种分项——管拓扑跨槽恒等） */
export interface HylotelephiumSlotStats extends HylotelephiumCardSplit {
  slot: number;
  tubeTriangles: number;
}

/** mountLevels 模式逐档账目（LOD 档位 + 该档组 0 茎管/两卡种分项——档间可比的取证面） */
export interface HylotelephiumLevelStats extends HylotelephiumCardSplit {
  level: ProceduralLevel;
  tubeTriangles: number;
}

/** mountCards 模式逐卡账目（卡位 + 该卡组 0 茎管/两卡种分项——双卡人口对照的取证面） */
export interface HylotelephiumCardModeStats extends HylotelephiumCardSplit {
  preset: string;
  tubeTriangles: number;
}

/** window.__hylotelephium 句柄（类型在 runtime，bootstrap 经表驱动 Record 槽挂载） */
export interface HylotelephiumHandle {
  /** 构建锚点丛并挂载（已挂则先摘再建——同位重建）；x/z 为落点（缺省原点）；preset =
   *  双卡卡位（缺省 'default' 盛花冷粉序冠身份卡——观花资产 default 即身份卡
   *  〔散布链恒 default 即盛花——秋花轴 8-10 月盛花单帧态：蓝绿灰绿蜡被密叶
   *  茎生丛 + 4 茎顶冷粉平顶密簇序冠点阵 + 蕾微紫晕层〕；'foliage' 纯茎叶
   *  蓝绿密叶茎生丛〔几何随卡分源——花序层关闭 + 茎管/茎生叶保留〔例外行：
   *  管即骨架〕，成熟营养相同高茎叶丛；**落叶宿根非全年有效**——冬枯
   *  Constraints 记档〕） */
  mount(opts?: { x?: number; z?: number; preset?: HylotelephiumMaterialPresetId }): void;
  /** 双卡并排挂载（Step 4 双卡验收载体）：同槽同 seed 双卡沿 X 一字排开（i−0.5×
   *  spacing——A 左 default / B 右 foliage）；spacing 缺省 0.5m（slot-0 冠幅 ≈0.23m
   *  防交叠）；presets 可选覆写卡序（缺省双卡序）；与 mount/mountWindDemo/
   *  mountSlots 互斥（先 unmount 再建）；每 Mesh castShadow +
   *  customDepthMaterial（与 mount 单丛同待遇） */
  mountCards(opts?: { spacing?: number; presets?: readonly HylotelephiumMaterialPresetId[] }): void;
  /** 风动演示：build() 一次锚点源（default 卡）→ InstancedMesh ×N（缺省 3）间距 0.5m
   *  一排挂 scene 兄弟组；桶几何挂 aSeed 各异（≥2 棵同槽丛不同相位摆动的验收载体
   *  ——整丛缓摆 0.022/1.7Hz + 茎生叶快颤 ≤6mm/7-11 rad/s 双刚度最低相对摆幅端档）；
   *  已挂先摘再建 */
  mountWindDemo(count?: number): void;
  /** 8 槽批量挂载（批量出图面）：slot i ∈ 0..7 各 build({seed: morphSeedOf(id,i), preset})
   *  独立 Mesh（跨槽几何各异——InstancedMesh 不适用）挂一个 'hylotelephium-dev-slots'
   *  组直挂 scene 兄弟层；4×2 行主序网格（slot 0–3 前排 z=0、slot 4–7 后排 z=+spacing
   *  ；x=(i%4−1.5)×spacing）；spacing 缺省 0.7m（展开槽冠幅最大 ≈0.489m 防交叠）；
   *  preset 缺省 'default'（散布背景主用例同相——观花地被散布恒 default）；
   *  与 mount/mountCards/mountWindDemo 互斥（先 unmount 再建） */
  mountSlots(opts?: { spacing?: number; preset?: HylotelephiumMaterialPresetId }): void;
  /** 档位强制挂载（档间取证面）：指定槽（缺省 0；越界 warn + no-op）三档实例沿 X
   *  一字排开——high 左（−spacing）/ mid 中（0）/ low 右（+spacing），spacing 缺省 0.7m；
   *  每档 build({seed: morphSeedOf(id, slot), level, preset}) 独立 Mesh（castShadow）+
   *  逐档深度材质同源消费 source.customDepthMaterial（level 已档位匹配；fake build
   *  不带字段回退自建 createHylotelephiumCanopyDepthMaterial(level)）；preset 缺省
   *  'default'；与 mount/mountCards/mountWindDemo/mountSlots 互斥（先 unmount 再建） */
  mountLevels(opts?: { slot?: number; spacing?: number; preset?: HylotelephiumMaterialPresetId }): void;
  /** 摘除并释放本句柄自建的全部资源（单丛 + 双卡 + 风动演示 + 8 槽批量 + 档位三连
   *  ——source 资源含其 customDepthMaterial 随 disposeSource 释放、自建回退深度材质
   *  随自持数组释放；幂等） */
  unmount(): void;
  /** 冻结 uTime 时钟（deps.time 未注入 no-op）——锚点取证固定风相位（slots/cards 模式同生效） */
  freezeTime(): void;
  /** 解冻 uTime 时钟（deps.time 未注入 no-op） */
  unfreezeTime(): void;
  /** 转台：speed rad/s（缺省 0.3；0 或负 = 停）；自有 rAF 每帧转当前挂载的主组（单丛 / cards / slots / levels） */
  turntable(speed?: number): void;
  /** 固定机位取景：distance 米（缺省 3 = **M3 机位档消费**——0.37m 级茎生体主体
   *  第五消费成员；主体带读向定档：全典型带中值 0.5 ×~7 ≈ 3.5m 邻 M3 远 M8 +
   *  slot-0 锚 0.372 @3m ≈ 8×）/ azimuthDeg 方位（缺省 35）/ elevationDeg
   *  仰角（缺省 8，水平为 0） */
  view(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 双卡排中心机位：目标 = 组位（双卡 −0.5s/+0.5s 的几何中心即组位）视心高 ≈0.20；
   *  缺省 distance 0.8 / azimuth 35 / elevation 8——双卡横向总跨 = 0.5×1 + 0.23 ≈
   *  0.73m（「distance ≈ 实宽上取留边」族内定档法——对照帧适配档，单丛基线恒
   *  M3 同距比不复用） */
  viewCards(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 8 槽全景固定机位：目标 = 网格中心（组位 + (0, 0, spacing/2)）；缺省 distance
   *  3 / azimuth 35 / elevation 16——4×2×0.7m 网格含冠幅实宽 ≈2.59m，3m 级
   *  距离 35° 斜视 16° 俯角下 8 丛全入画可辨留边 */
  viewSlots(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单槽特写机位：球坐标绕该槽丛位（复用 view 公式，目标 = 该槽 x/z、视心高 ≈0.20）；
   *  缺省 distance 3 / azimuth 35 / elevation 8（同 view = M3 档）；slot 越界（<0
   *  或 >7）warn + no-op */
  viewSlot(slot: number, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 三丛全景固定机位：目标 = 排中心（组位，三丛 −s/0/+s 几何中心即组位）视心高
   *  ≈0.20；缺省 distance 2 / azimuth 35 / elevation 16——三丛一字排横向总跨 =
   *  2×0.7 + 0.49 ≈ 1.89m，2m 上取留边 */
  viewLevels(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单档特写机位（viewSlot 的档位版）：球坐标绕该档丛位（复用 view 公式，目标 = 该档
   *  x/z、视心高 ≈0.20）；缺省 distance 3 / azimuth 35 / elevation 8（M3 档）；
   *  level 非 high|mid|low 时 warn + no-op */
  viewLevel(level: ProceduralLevel, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 账目：挂载态 + 面数（组 0 茎管 + 组 1 卡**两卡种分项**——v 域分治扫描：茎生叶
   *  卡〔HYLOTELEPHIUM_CARD_V_DOMAINS 冻结阈值单源消费〕/ 花点卡；顶层恒
   *  「总量」语义，cards 模式 = 双卡合计、slots 模式 = 8 丛合计、levels 模式 =
   *  三档合计；管 = 茎管拓扑跨槽跨卡源恒等 200〔High/Mid/Low × default/foliage
   *  六组合恒——band 地板判定制 full 站点 + scapeClosesAtAlt 例外行：管即骨架〕，
   *  卡 = 两卡种分源人口〔default 茎生叶 48 + 花点 160 / foliage 全茎生叶 48
   *  ——**总面互异型**双卡（default 616 vs foliage 296——管面两卡恒 200 例外
   *  对账项）〕；cardTriangles/cardCount = 组 1 合计口径〔分项之和〕） */
  stats(): {
    mounted: boolean;
    tubeTriangles: number;
    caulineLeafTriangles: number;
    flowerTriangles: number;
    caulineLeafCards: number;
    flowerCards: number;
    /** 组 1 合计（= 茎生叶 + 花点分项之和） */
    cardTriangles: number;
    /** 组 1 合计卡数（= caulineLeafCards + flowerCards） */
    cardCount: number;
    /** mountCards 模式逐卡账目（2 项序 A/B；其余模式 = undefined） */
    cards?: HylotelephiumCardModeStats[];
    /** mountSlots 模式逐槽账目（8 项；其余模式 = undefined） */
    slots?: HylotelephiumSlotStats[];
    /** mountLevels 模式逐档账目（3 项序 high/mid/low；其余模式 = undefined——不锁真实
     *  档位面数，档间数值由 LOD 代理侧测试覆盖） */
    levels?: HylotelephiumLevelStats[];
  };
  /** 终结：unmount + 停转台（幂等；window 槽摘除由组合根负责） */
  dispose(): void;
}

/** 风动演示 aSeed 值（前 3 实例固定各异；超出走黄金角序列续接，任意 count 互异） */
const WIND_DEMO_SEEDS = [0.13, 0.41, 0.87];
/** 风动演示实例间距（米）——同槽丛一排摆动差异的观察距离（slot-0 冠幅 ≈0.23m 防交叠余量 ≈0.27m） */
const WIND_DEMO_SPACING = 0.5;
/** 形态族槽位数（meta.shapeFamily.size = 8——常量镜像，避免仅取整数为 import 整个 meta 类型面） */
const SLOT_COUNT = 8;
/** slots 网格列数（4×2 行主序：slot 0–3 前排、slot 4–7 后排） */
const SLOT_COLUMNS = 4;
/** slots 缺省间距（米）——展开槽冠幅最大 ≈0.489m（8 槽实测带 w 0.192-0.489 双卡
 *  合读——Step 3a 探针 2026-10-26 + 3c 复核 2026-10-26），0.7m 留 ≈0.21m 防交叠
 *  （茎生体中丛档随冠幅取距；网格机位与网格几何绑定） */
const SLOTS_DEFAULT_SPACING = 0.7;
/** LOD 三档排布与账目序（mountLevels：high 左 / mid 中 / low 右） */
const LEVEL_ORDER: ProceduralLevel[] = ['high', 'mid', 'low'];
/** levels 缺省间距（米）——沿用 SLOTS_DEFAULT_SPACING 防交叠依据（展开槽冠幅最大 ≈0.489m） */
const LEVELS_DEFAULT_SPACING = SLOTS_DEFAULT_SPACING;
/** viewLevels 缺省距离（米）——三丛横向总跨 = 2×0.7 + 0.49 ≈ 1.89m，35° 斜视横向
 *  投影 ≈1.55m「distance ≈ 实宽投影」口径上取 2m 留边 */
const LEVELS_VIEW_DISTANCE = 2;
/** 双卡排缺省间距（米）——双卡并排对照：slot-0 冠幅 ≈0.23（High 实测 X/Z 段——双卡
   *  同骨架共享 + 茎场跨卡恒等），0.5m 留 ≈0.27m 防交叠（双卡同骨架不同人口/
   *  材质，对照判读清晰间隔——茎生体中丛档随冠幅取距） */
const CARDS_DEFAULT_SPACING = 0.5;
/** viewCards 缺省距离（米）——双卡横向总跨 = 0.5×1 + 0.23 ≈ 0.73m，0.8m 上取留边（对照
 *  帧适配档「distance ≈ 实宽」族内定档法——单丛基线恒 M3 不复用） */
const CARDS_VIEW_DISTANCE = 0.8;
/** viewSlots 缺省距离（米）——4×2×0.7m 网格含冠幅实宽 = 3×0.7+0.49 ≈ 2.59m，3m
 *  留边全入画可辨（随冠幅取距档） */
const SLOTS_VIEW_DISTANCE = 3;
/** 取景视心高（米）——**整株包络中点口径**（茎生体整丛剪影——体量主体 = 茎生叶
 *  密叶柱带全高段 + 茎顶序冠盖层〔茎顶即整株包络顶 0.92-1.00×h 无 fan 对照〕：
 *  slot-0 default 涌现 0.3715 中点 0.1858——0.05 步进中点值近取 **0.20**（iris
 *  0.4458→0.2229→0.20 / hem 1.153→0.5766→0.60 / oph 0.2769→0.1385→0.15 /
 *  hosta 0.5872→0.2936→0.30 / zeph 0.2244→0.1122→0.10 同档步进中点值近取法
 *  ——与 iris 同值并列档的体量中端第一点〕；任务书候选 ≈0.25 域中值未采纳，
 *  实测步进中点值近取 0.20 记档，见模块头「丛高参考」） */
const VIEW_TARGET_Y = 0.2;
/** view 缺省距离（米）——**M3 机位档消费**（herb 族第五消费成员·茎生体中丛档）：
 *  主体带读向定档（任务书 Step 1 裁定 7 候选 0.5m ×~7 ≈ 3.5m 的 M3/M8 边界
 *  3c 实测收口）：全典型带 [0.30,0.70] 中值 0.5 ×~7 ≈ 3.5m **邻 M3**〔3m
 *  差 0.5m〕远 M8〔8m 差 4.5m〕+ slot-0 锚 0.372 @3m ≈ 8× + iris 0.4m→M3
 *  序列近邻插值位——M3 消费不新开（花点 1cm @M3 ≈5px 亚像素序级主读向，
 *  朵级细读归 1m 近帧协议〔花点 @1m ≈30px 弱可辨——zeph 花径回摆同判〕） */
const VIEW_DISTANCE = 3;

/** 组 1 两卡种分项（v 域分治扫描：三角形首顶点 v ∈ [7.0, 9.95] → 冷粉花点统计卡 /
 *  v ∈ [3.0, 5.95] → 茎生叶卡〔首域 [0,3) fan 缺位零卡死区——非零即几何契约
 *  违约，不归账任一卡种（合计 < 组 1 总量即违约读数信号〕；卡 6 顶点同 v 域，
 *  首顶点判别即整卡判别；阈值单源 = HYLOTELEPHIUM_CARD_V_DOMAINS
 *  （hylotelephiumGeometry 冻结导出——禁双写；茎管域 [6.0,6.97] 归组 0 管组
 *  非本扫描域〕 */
const splitCards = (geometry: THREE.BufferGeometry): HylotelephiumCardSplit => {
  const group = geometry.groups[1];
  const uv = geometry.getAttribute('uv') as THREE.BufferAttribute | undefined;
  if (!group || !uv) return { caulineLeafTriangles: 0, flowerTriangles: 0, caulineLeafCards: 0, flowerCards: 0, cardTriangles: 0, cardCount: 0 };
  const caulineBase = HYLOTELEPHIUM_CARD_V_DOMAINS.caulineLeaf.vBase; // 3.0（首域 [0,3) fan 缺位死区上界读法）
  const flowerBase = HYLOTELEPHIUM_CARD_V_DOMAINS.flower.vBase; // 7.0
  let cauline = 0;
  let flower = 0;
  for (let i = group.start; i < group.start + group.count; i += 3) {
    const v = uv.getY(i);
    if (v >= flowerBase) flower++;
    else if (v >= caulineBase) cauline++;
    // else：v < 3.0 fan 缺位死区——零几何契约位，不归账（非零由合计 < 组 1 总量暴露）
  }
  return { caulineLeafTriangles: cauline, flowerTriangles: flower, caulineLeafCards: cauline / 2, flowerCards: flower / 2, cardTriangles: cauline + flower, cardCount: (cauline + flower) / 2 };
};

/** 句柄工厂：资源全封闭于闭包，句柄间零共享 */
export function createHylotelephiumHandle(deps: HylotelephiumStageDeps): HylotelephiumHandle {
  let group: THREE.Group | null = null;
  let source: InstanceSource | null = null;
  /** mount() 单丛的回退深度材质（fake build 不带字段时自建；unmount dispose） */
  let mountDepths: THREE.MeshDepthMaterial[] = [];
  /** 双卡并排组与两份资源（mountCards 自建；unmount 逐一 dispose——2 份 source + 2 份深度材质） */
  let cardsGroup: THREE.Group | null = null;
  let cardsSources: InstanceSource[] = [];
  let cardsPresets: string[] = [];
  let cardsDepths: THREE.MeshDepthMaterial[] = [];
  /** 当前双卡排间距（viewCards 机位复算用；unmount 归位缺省） */
  let cardsSpacing = CARDS_DEFAULT_SPACING;
  /** 风动演示组与源（mountWindDemo 自建；unmount dispose 含 aSeed 桶几何与实例缓冲） */
  let windGroup: THREE.Group | null = null;
  let windSource: InstanceSource | null = null;
  let windCardDepth: THREE.MeshDepthMaterial | null = null;
  /** 8 槽批量组与逐槽资源（mountSlots 自建；unmount 逐一 dispose——8 份 source + 8 份深度材质） */
  let slotsGroup: THREE.Group | null = null;
  let slotsSources: InstanceSource[] = [];
  let slotsDepths: THREE.MeshDepthMaterial[] = [];
  /** 当前 slots 网格间距（viewSlots/viewSlot 机位复算用；unmount 归位缺省） */
  let slotsSpacing = SLOTS_DEFAULT_SPACING;
  /** 档位三连组与逐档资源（mountLevels 自建；unmount 逐一 dispose——3 份 source + 3 份深度材质） */
  let levelsGroup: THREE.Group | null = null;
  let levelsSources: InstanceSource[] = [];
  let levelsDepths: THREE.MeshDepthMaterial[] = [];
  /** 当前 levels 排布间距（viewLevels/viewLevel 机位复算用；unmount 归位缺省） */
  let levelsSpacing = LEVELS_DEFAULT_SPACING;
  /** 构建函数（deps.build 注入位——测试 seam；缺省 hylotelephium asset build 行为不变） */
  const buildAsset = deps.build ?? build;
  let rafId = 0;
  let speed = 0;
  let lastT = 0;

  const stopTurntable = (): void => {
    if (rafId !== 0 && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId);
    rafId = 0;
    lastT = 0;
  };

  const spin = (t: number): void => {
    // 转台旋转目标 = 当前挂载的主组（单丛 / cards / slots / levels 互斥至多其一；风动排不转——平排观察语义）
    const target = group ?? cardsGroup ?? slotsGroup ?? levelsGroup;
    if (speed <= 0 || !target) {
      rafId = 0;
      return;
    }
    if (lastT !== 0) target.rotation.y += speed * ((t - lastT) / 1000);
    lastT = t;
    rafId = requestAnimationFrame(spin);
  };

  /** InstanceSource 资源释放（build 契约 new 全部——本句柄自建，无共享误拆；
   *  含 source.customDepthMaterial——源带深度材质的释放归此处） */
  const disposeSource = (target: InstanceSource | null): void => {
    if (!target) return;
    target.geometry.dispose();
    const material = target.material;
    if (Array.isArray(material)) for (const m of material) m.dispose();
    else material.dispose();
    target.customDepthMaterial?.dispose();
  };

  /** 槽 i 网格落点（行主序 4×2：col=i%4 定 x 等距、row=floor(i/4) 定 z——前排 0 / 后排 +spacing） */
  const slotOffsetX = (slot: number): number => ((slot % SLOT_COLUMNS) - (SLOT_COLUMNS - 1) / 2) * slotsSpacing;
  const slotOffsetZ = (slot: number): number => Math.floor(slot / SLOT_COLUMNS) * slotsSpacing;
  /** 档位 i（LEVEL_ORDER 下标）X 向落点——high(0) −s / mid(1) 0 / low(2) +s 一字排开 */
  const levelOffsetX = (index: number): number => (index - (LEVEL_ORDER.length - 1) / 2) * levelsSpacing;

  /** 球坐标取景落位（view/viewCards/viewSlots/viewSlot/viewLevels/viewLevel 共用语义，与家族
   *  Stage 度→弧度换算同款）：绕 (tx, targetY, tz) 以方位/仰角定距放相机 */
  const placeCamera = (
    tx: number,
    tz: number,
    targetY: number,
    distance: number,
    azimuthDeg: number,
    elevationDeg: number,
  ): void => {
    const az = (azimuthDeg * Math.PI) / 180;
    const el = (elevationDeg * Math.PI) / 180;
    const cosEl = Math.cos(el);
    if (deps.camera) {
      deps.camera.position.set(
        tx + distance * cosEl * Math.cos(az),
        targetY + distance * Math.sin(el),
        tz + distance * cosEl * Math.sin(az),
      );
    }
    if (deps.controls) {
      deps.controls.target.set(tx, targetY, tz);
      deps.controls.update();
    }
  };

  /** 单丛 Mesh 装配（mount/mountCards 共用待遇）：castShadow + 卡影 SDF 裁切（同源单一
   *  真相，SOP §1.4「DEV 同源」）——源带深度材质直接消费（归 disposeSource 释放）；
   *  仅 fake build 注入不带字段时回退自建（depths 自持数组释放，level 随档） */
  const makeClumpMesh = (
    clump: InstanceSource,
    depths: THREE.MeshDepthMaterial[],
    level: ProceduralLevel = 'high',
  ): THREE.Mesh => {
    const mesh = new THREE.Mesh(clump.geometry, clump.material);
    mesh.castShadow = true; // 锚点取证含丛影（地面 receiveShadow 已开）
    const sourceDepth = clump.customDepthMaterial;
    if (sourceDepth) {
      mesh.customDepthMaterial = sourceDepth;
    } else {
      const depth = createHylotelephiumCanopyDepthMaterial(level);
      depths.push(depth);
      mesh.customDepthMaterial = depth;
    }
    return mesh;
  };

  return {
    mount(opts = {}) {
      this.unmount();
      source = buildAsset({ preset: opts.preset ?? 'default' }); // 缺省 = slot-0 锚点 morphSeed + default 盛花冷粉序冠身份卡（观花身份资产 default 即身份卡——散布链恒 default 即盛花，视觉定调基准）
      group = new THREE.Group();
      group.name = 'hylotelephium-dev-stage';
      group.position.set(opts.x ?? 0, 0, opts.z ?? 0);
      group.add(makeClumpMesh(source, mountDepths));
      deps.scene.add(group);
    },
    mountCards(opts = {}) {
      this.unmount();
      cardsSpacing = opts.spacing ?? CARDS_DEFAULT_SPACING;
      cardsGroup = new THREE.Group();
      cardsGroup.name = 'hylotelephium-dev-cards';
      // 双卡同 seed 同骨架（卡间骨架一致性判读前提——双卡 rng 恒等 334 48 组合真流实测）：
      // 只差卡人口与材质（foliage 几何分源：花序层关闭 + 茎管/茎生叶保留）；A default /
      // B foliage（双卡并排位——结构级变体同框对照：盛花冷粉序冠 ∥ 纯茎叶蓝绿密叶茎生丛
      // 〔**冠变管不变**：两卡茎管/茎生叶相同渲——管面恒 200 例外行；**总面互异型**：
      // default 616 ∥ foliage 296〔花序层关闭的结构性差分——default.卡面 208 =
      // foliage.卡面 48 + 花序层卡面 160（花点 4 × 40）的草本差分记档〕）
      const presets: HylotelephiumMaterialPresetId[] = opts.presets
        ? [...opts.presets]
        : ['default', 'foliage'];
      cardsPresets = presets;
      for (let i = 0; i < presets.length; i++) {
        const clump = buildAsset({ preset: presets[i]! });
        cardsSources.push(clump);
        const mesh = makeClumpMesh(clump, cardsDepths);
        mesh.position.x = (i - (presets.length - 1) / 2) * cardsSpacing; // A −0.5s / B +0.5s（居中双卡序——排中心 = 组位）
        cardsGroup.add(mesh);
      }
      deps.scene.add(cardsGroup);
    },
    mountWindDemo(count = 3) {
      this.unmount();
      windSource = buildAsset({ preset: 'default' }); // 一次锚点源（default 卡）——同槽丛，形态逐位相同（相位差只在 aSeed）
      const geometry = windSource.geometry;
      const total = Math.max(1, Math.floor(count));
      const mesh = new THREE.InstancedMesh(geometry, windSource.material, total);
      const seeds = new Float32Array(total);
      const matrix = new THREE.Matrix4();
      for (let i = 0; i < total; i++) {
        matrix.makeTranslation((i - (total - 1) / 2) * WIND_DEMO_SPACING, 0, 0); // 一排等距
        mesh.setMatrixAt(i, matrix);
        // 前 3 固定种子（验收口径）；超出黄金角序列续接（任意 count 互异）
        seeds[i] = i < WIND_DEMO_SEEDS.length ? WIND_DEMO_SEEDS[i]! : (0.13 + i * 0.6180339887) % 1;
      }
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere(); // 覆盖全实例（几何球不含实例位移，不补则整排误剔除——丛体量排尤须）
      geometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1)); // 逐实例风相位（InstancedAssetPool 同款绑定方式）
      mesh.castShadow = true;
      // 卡影 SDF 裁切（同源单一真相）：源带消费之（归 disposeSource），fake build 不带
      // 字段才回退自建（进 windCardDepth 自持释放）
      const windSourceDepth = windSource.customDepthMaterial;
      if (windSourceDepth) {
        mesh.customDepthMaterial = windSourceDepth;
      } else {
        windCardDepth = createHylotelephiumCanopyDepthMaterial();
        mesh.customDepthMaterial = windCardDepth;
      }
      windGroup = new THREE.Group();
      windGroup.name = 'hylotelephium-dev-wind';
      windGroup.add(mesh);
      deps.scene.add(windGroup);
    },
    mountSlots(opts = {}) {
      this.unmount();
      slotsSpacing = opts.spacing ?? SLOTS_DEFAULT_SPACING;
      slotsGroup = new THREE.Group();
      slotsGroup.name = 'hylotelephium-dev-slots';
      const preset = opts.preset ?? 'default';
      for (let slot = 0; slot < SLOT_COUNT; slot++) {
        // 槽形态路由全在 build 内（morphSeed → slot → profile）；本模块不感知槽内容
        const clump = buildAsset({ seed: morphSeedOf(meta.id, slot), preset });
        slotsSources.push(clump);
        const mesh = makeClumpMesh(clump, slotsDepths); // 跨槽几何各异——独立 Mesh
        mesh.position.set(slotOffsetX(slot), 0, slotOffsetZ(slot));
        slotsGroup.add(mesh);
      }
      deps.scene.add(slotsGroup);
    },
    mountLevels(opts = {}) {
      const slot = opts.slot ?? 0;
      if (slot < 0 || slot >= SLOT_COUNT) {
        // 越界 no-op 不动既有挂载（同 viewSlot 语义——坏输入不拆好现场）
        console.warn(`[hylotelephiumStage] mountLevels: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
        return;
      }
      this.unmount();
      levelsSpacing = opts.spacing ?? LEVELS_DEFAULT_SPACING;
      levelsGroup = new THREE.Group();
      levelsGroup.name = 'hylotelephium-dev-levels';
      const preset = opts.preset ?? 'default';
      for (let index = 0; index < LEVEL_ORDER.length; index++) {
        const level = LEVEL_ORDER[index]!;
        // 同槽同 seed 三档：档位是唯一变量（档间色/形连续可比的取证前提；**Mid 茎生叶
        // 奇偶位掩码 24 + 花点 160 全量**——观花资产判例〔iris/hem/hosta/zeph「花卡
        // 不掩码」同构第五例：冷粉序冠 = 观花身份 Mid 延续〕+ **管拓扑不降 × 双卡三档
        // 六组合恒 200**〔band 地板判定制：降档 96 省 104 tri 但茎管 = 茎生体骨架
        // 〔粗茎 cm 级近景可见 + 4 竖线剪影 = 远读身份轴〕省面不成立，zeph 同判第
        // 三例〕；**Low = per 茎交叉双竖茎叶柱壳 8 + 花点壳化 k%5<1 = 32 + 管 full
        // 站点**（花点壳化 = 真实花点位姿子集〔非平顶序面壳卡——单壳卡水平面侧视
        // 归零的差分否决〕——序级色块远读承载观花判例）——default Low 280 ∥
        // foliage 216 双卡互异草本第六例〔花点壳差〕；seed 口径同 mountSlots
        const clump = buildAsset({ seed: morphSeedOf(meta.id, slot), level, preset });
        levelsSources.push(clump);
        const mesh = makeClumpMesh(clump, levelsDepths, level); // 档间几何各异——独立 Mesh；深度材质随档匹配
        mesh.position.set(levelOffsetX(index), 0, 0);
        levelsGroup.add(mesh);
      }
      deps.scene.add(levelsGroup);
    },
    unmount() {
      stopTurntable();
      speed = 0;
      if (group) deps.scene.remove(group);
      group = null;
      disposeSource(source);
      source = null;
      for (const depth of mountDepths) depth.dispose();
      mountDepths = [];
      if (cardsGroup) deps.scene.remove(cardsGroup);
      cardsGroup = null;
      for (const clump of cardsSources) disposeSource(clump); // 2 份 source（几何+双材质）逐一释放
      cardsSources = [];
      cardsPresets = [];
      for (const depth of cardsDepths) depth.dispose();
      cardsDepths = [];
      cardsSpacing = CARDS_DEFAULT_SPACING;
      if (windGroup) deps.scene.remove(windGroup);
      windGroup = null;
      disposeSource(windSource); // 含桶几何上的 aSeed 实例缓冲（随几何释放）
      windSource = null;
      if (windCardDepth) windCardDepth.dispose();
      windCardDepth = null;
      if (slotsGroup) deps.scene.remove(slotsGroup);
      slotsGroup = null;
      for (const clump of slotsSources) disposeSource(clump); // 8 份 source（几何+双材质）逐一释放
      slotsSources = [];
      for (const depth of slotsDepths) depth.dispose();
      slotsDepths = [];
      slotsSpacing = SLOTS_DEFAULT_SPACING;
      if (levelsGroup) deps.scene.remove(levelsGroup);
      levelsGroup = null;
      for (const clump of levelsSources) disposeSource(clump); // 3 份 source（几何+双材质）逐一释放
      levelsSources = [];
      for (const depth of levelsDepths) depth.dispose();
      levelsDepths = [];
      levelsSpacing = LEVELS_DEFAULT_SPACING;
    },
    freezeTime() {
      deps.time?.freeze();
    },
    unfreezeTime() {
      deps.time?.unfreeze();
    },
    turntable(fast = 0.3) {
      speed = fast;
      if (speed <= 0) {
        stopTurntable();
        return;
      }
      if (rafId === 0 && typeof requestAnimationFrame === 'function') rafId = requestAnimationFrame(spin);
    },
    view(opts = {}) {
      // 目标高 ≈ 整株包络中点视心档（slot-0 default 涌现 0.372 中点 0.186 → 0.05 步进近取 0.20，见模块头「丛高参考」；丛未挂时回退原点）
      placeCamera(group?.position.x ?? 0, group?.position.z ?? 0, VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    viewCards(opts = {}) {
      // 目标 = 排中心：双卡 −0.5s/+0.5s 的几何中心即组位（未挂时按原点回退）
      const gx = cardsGroup?.position.x ?? 0;
      const gz = cardsGroup?.position.z ?? 0;
      placeCamera(gx, gz, VIEW_TARGET_Y, opts.distance ?? CARDS_VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    viewSlots(opts = {}) {
      // 目标 = 网格中心：组位 + 后排偏移一半（4×2 网格 z 向重心在 spacing/2；未挂时按缺省间距落位）
      const gx = slotsGroup?.position.x ?? 0;
      const gz = slotsGroup?.position.z ?? 0;
      placeCamera(gx, gz + slotsSpacing / 2, VIEW_TARGET_Y, opts.distance ?? SLOTS_VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 16);
    },
    viewSlot(slot, opts = {}) {
      if (slot < 0 || slot >= SLOT_COUNT) {
        console.warn(`[hylotelephiumStage] viewSlot: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
        return;
      }
      const gx = slotsGroup?.position.x ?? 0;
      const gz = slotsGroup?.position.z ?? 0;
      placeCamera(gx + slotOffsetX(slot), gz + slotOffsetZ(slot), VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    viewLevels(opts = {}) {
      // 目标 = 排中心：三丛 −s/0/+s 的几何中心即组位（未挂时按原点回退）
      const gx = levelsGroup?.position.x ?? 0;
      const gz = levelsGroup?.position.z ?? 0;
      placeCamera(gx, gz, VIEW_TARGET_Y, opts.distance ?? LEVELS_VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 16);
    },
    viewLevel(level, opts = {}) {
      const index = LEVEL_ORDER.indexOf(level);
      if (index < 0) {
        console.warn(`[hylotelephiumStage] viewLevel: 未知档位 ${String(level)}（high|mid|low）——no-op`);
        return;
      }
      const gx = levelsGroup?.position.x ?? 0;
      const gz = levelsGroup?.position.z ?? 0;
      placeCamera(gx + levelOffsetX(index), gz, VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    stats() {
      const sumSplit = (list: (HylotelephiumCardSplit & { tubeTriangles: number })[]): HylotelephiumCardSplit & { tube: number } => {
        let tube = 0;
        let cauline = 0;
        let flower = 0;
        for (const item of list) {
          tube += item.tubeTriangles;
          cauline += item.caulineLeafTriangles;
          flower += item.flowerTriangles;
        }
        return { tube, caulineLeafTriangles: cauline, flowerTriangles: flower, caulineLeafCards: cauline / 2, flowerCards: flower / 2, cardTriangles: cauline + flower, cardCount: (cauline + flower) / 2 };
      };
      if (levelsSources.length > 0) {
        const levels: HylotelephiumLevelStats[] = levelsSources.map((clump, index) => {
          const levelTube = clump.geometry.groups[0]?.count ?? 0;
          const split = splitCards(clump.geometry);
          return { level: LEVEL_ORDER[index]!, tubeTriangles: levelTube / 3, ...split };
        });
        // 顶层保持「总量」语义（三档合计）；不锁真实档位面数（LOD 数值归资产侧测试）
        const total = sumSplit(levels);
        return {
          mounted: levelsGroup !== null,
          tubeTriangles: total.tube,
          caulineLeafTriangles: total.caulineLeafTriangles,
          flowerTriangles: total.flowerTriangles,
          caulineLeafCards: total.caulineLeafCards,
          flowerCards: total.flowerCards,
          cardTriangles: total.caulineLeafTriangles + total.flowerTriangles,
          cardCount: total.caulineLeafCards + total.flowerCards,
          levels,
        };
      }
      if (slotsSources.length > 0) {
        const slots: HylotelephiumSlotStats[] = slotsSources.map((clump, slot) => {
          const slotTube = clump.geometry.groups[0]?.count ?? 0;
          const split = splitCards(clump.geometry);
          return { slot, tubeTriangles: slotTube / 3, ...split };
        });
        // 顶层保持「总量」语义（8 丛合计）
        const total = sumSplit(slots);
        return {
          mounted: slotsGroup !== null,
          tubeTriangles: total.tube,
          caulineLeafTriangles: total.caulineLeafTriangles,
          flowerTriangles: total.flowerTriangles,
          caulineLeafCards: total.caulineLeafCards,
          flowerCards: total.flowerCards,
          cardTriangles: total.caulineLeafTriangles + total.flowerTriangles,
          cardCount: total.caulineLeafCards + total.flowerCards,
          slots,
        };
      }
      if (cardsSources.length > 0) {
        const cardStats: HylotelephiumCardModeStats[] = cardsSources.map((clump, i) => {
          const cardTube = clump.geometry.groups[0]?.count ?? 0;
          const split = splitCards(clump.geometry);
          return { preset: cardsPresets[i] ?? String(i), tubeTriangles: cardTube / 3, ...split };
        });
        // 顶层保持「总量」语义（双卡合计）；preset 位 = 挂载序 A/B 的真实卡 id（default/foliage）
        const total = sumSplit(cardStats);
        return {
          mounted: cardsGroup !== null,
          tubeTriangles: total.tube,
          caulineLeafTriangles: total.caulineLeafTriangles,
          flowerTriangles: total.flowerTriangles,
          caulineLeafCards: total.caulineLeafCards,
          flowerCards: total.flowerCards,
          cardTriangles: total.caulineLeafTriangles + total.flowerTriangles,
          cardCount: total.caulineLeafCards + total.flowerCards,
          cards: cardStats,
        };
      }
      const geometry = source?.geometry ?? windSource?.geometry;
      const tube = (geometry?.groups[0]?.count ?? 0) / 3;
      const split = geometry ? splitCards(geometry) : { caulineLeafTriangles: 0, flowerTriangles: 0, caulineLeafCards: 0, flowerCards: 0 };
      return {
        mounted: (group ?? windGroup) !== null,
        tubeTriangles: tube,
        caulineLeafTriangles: split.caulineLeafTriangles,
        flowerTriangles: split.flowerTriangles,
        caulineLeafCards: split.caulineLeafCards,
        flowerCards: split.flowerCards,
        cardTriangles: split.caulineLeafTriangles + split.flowerTriangles,
        cardCount: split.caulineLeafCards + split.flowerCards,
      };
    },
    dispose() {
      this.unmount();
    },
  };
}
