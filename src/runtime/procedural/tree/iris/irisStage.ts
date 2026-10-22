/**
 * runtime/procedural/tree/iris/irisStage —— window.__iris
 * DEV 出图面（T015.1 Step 3c；neriumStage 同构复制——**地被/草本族首成员 + 鸢尾属
 * 首例 + Iridaceae 族内首例〔第十三科——项目级新科〕+ 草本株型首证（第四参考系：
 * 根状茎丛簇 fan + 直立花葶）+ 花建账跨族第九例·草本首例（18 朵/丛簇 × 花径 10cm
 * 真比例近 1:1 花卡——T013 花卡链跨域承接首证）+ 卡序 default 盛花 ∥ foliage 纯叶
 * 惯例跨族第七例〔**葶系统全链路由关闭型**——vs 灌木置换守恒型的草本差分：fan 叶
 * 非伴生叶、无 1:1 置换语义 ⇒ 双卡总面互异型〕+ 果不建模第十八例**的出图语义：
 * 方法零新面，数值面换鸢尾实数 + **herb family 首例 Stage〔taxonomy 12→13 第十三
 * 消费者的 DEV 载体〕+ 机位档 M3 草本档首定义**（0.4m 主体 ×~7 ≈ 3m 基线）。
 *
 * 职责：slot-0 锚点丛的构建+挂载+转台+取景句柄工厂——build({ preset })（缺省
 * morphSeed 即锚点；**preset 双卡透传**——几何路由两卡源（default 卡内容 = **fan
 * 剑叶卡**〔fanCount 5 × fanLeafCount 7 = 35 恒全〕+ **葶系统全链**〔茎生叶 6 +
 * 苞片 12 + 朵级三层花被大花卡 18——1 卡 = 1 朵真比例 10cm〕；foliage = **葶系统
 * 全链路由关闭**〔fan 叶卡 35 恒全——常绿宿存叶扇持存结构〕）、材质双卡尾参〔default
 * 四域全配方 / foliage fan 叶域 only 键控兜底——叶色两卡同源〕）→ Mesh 挂**独立
 * Group 直挂渲染 scene**（contentGroup 兄弟——天然不参与拾取/大纲/撤销栈，沿 T003.2
 * 散布 root 的 D5 先例）；连续渲染模式下转台 = 自有 rAF 每帧转 group；view()
 * 定距/方位/仰角取景（写主相机 + controls.target——球坐标口径与家族 Stage 同款 =
 * docs/procedural-assets/shadow-visual-sop.md §3：主方位 az35 / 逆光 az215–275 /
 * 侧方位 az110–125，缺省 **3m/35°/8° = M3 草本机位档**〔**首定义**：0.4m 主体
 * ×~7 ≈ 3m——slot-0 default 涌现 0.446m @3m ≈ 6.7×；包围球 ≈0.36m 核验通过
 * 〔012.3 culled 教训：M3 近距无 cull 风险〕〕。**mountCards 双卡并排位**（Step 4
 * 双卡验收载体——同 seed 同骨架对照：default ∥ foliage）：同槽同 seed 两卡沿 X 一字
 * 排开（A x=−0.5s default 左〔盛花蓝紫花簇身份卡——春花 4–5 月身份季统计态：黄绿
 * 叶扇 + 葶顶蓝紫朵级花簇〕→ B x=+0.5s foliage 右〔纯叶黄绿丛——无葶系统常绿态〕
 * ——n=2 居中序 (i−(n−1)/2)·s，排中心 = 组位恒真）：同 seed 同骨架（双卡 rng 消费
 * 恒等 **393** 六组合真流实测——fan 位/叶位/葶位/侧枝位/茎生叶位/苞片位/花位候选
 * 生成全程不读 preset + preset 只进消费后映射的结构性保证）；**总面互异型双卡**：
 * default 卡面 71×2 = 142 + 管面 360 = 502 ∥ foliage 卡面 35×2 = 70（**葶系统全链
 * 路由关闭型**——对账不变量 default.卡面 = foliage.卡面 + 葶系统卡面 36×2〔茎生叶
 * 6 + 苞片 12 + 花 18〕；vs 灌木置换守恒型总面同值的差分记档——草本 fan 叶非伴生叶
 * 、无 1:1 置换语义）；**冠变管不变**的两卡差分位 = 管组（default 360 ∥ foliage 0
 * ——组空 count 0 D15 免组膨胀）+ 葶系统/花卡（几何互异位）。viewCards 排中心机位
 * （目标 = 组位，视心高同 VIEW_TARGET_Y）。mountWindDemo(count) 风动验收载体——
 * build() 一次锚点源（default 卡）→ InstancedMesh ×N 间距 1m 一排，桶几何挂 aSeed
 * InstancedBufferAttribute（值各异 → 同槽丛不同相位摆动，D19.7）+ customDepthMaterial
 * （build 产物自带 source.customDepthMaterial 同源消费 = SOP §1.4「DEV 同源」；
 * fake build 注入不带字段时才回退自建 createIrisCanopyDepthMaterial，见边界段）+
 * castShadow；freezeTime/unfreezeTime 转调注入的 time deps（锚点取证冻结风相位）。
 * mountSlots 8 槽批量出图面（preset 可选缺省 default——散布背景主用例同相）4×2
 * 行主序网格（间距缺省 1m——展开槽冠幅最大 ≈0.526m 防交叠余量 ≈0.47m〔
 * proceduralProfile 实测带 w 0.261–0.525 双卡合读，slot-7 丰满端 0.5255〕）；
 * mountLevels 档位强制出图面（preset 可选同缺省）——三档沿 X 一字排开（high 左 /
 * mid 中 / low 右；**Low 双卡几何互异**——default 花面壳卡 12 人口〔每苞首位花
 * 4/葶 × 3——观花资产花域壳卡唯一远读承载，hibiscus/rosa 链后判例草本首例〕；
 * **Mid 花卡 18 全量**——观花资产花身份 Mid 全量延续〔hibiscus K9「花卡不掩码」
 * 同构〕）；转台旋转目标 = 当前挂载的主组（单丛 / cards / slots / levels；风动排
 * 不转——平排观察语义不变）。deps.build 注入位 = 测试 seam（缺省 iris asset build
 * ，产品路径不变）。边界：DEV 专用（组合根 bootstrap import.meta.env.DEV 守卫挂
 * window.__iris〔T032 表驱动装配——speciesRegistry 行 stage 工厂派生〕，生产零痕迹
 * ）；资源所有权归本句柄——unmount/dispose 摘自己的 group 并 dispose source 资源
 * （geometry/material〔scape+canopy 双件〕/customDepthMaterial）与自建回退深度材质
 * /InstancedMesh 实例缓冲（build 契约每次调用 new 全部资源，绝无缓存共享误拆——
 * 双卡两份 source 逐一释放；深度材质两路对账：源带的归 disposeSource、fake build
 * 不带字段时回退自建的进自持数组释放）；rAF 成对取消、unmount/dispose 幂等；time
 * deps 未注入时 freeze/unfreeze 为 no-op。
 * 丛高参考（机位 target y 基准——**3c Stage 探针实测快照〔2026-10-22，经 asset
 * 入口 build 全链〕**）：鸢尾 slot-0 锚 ≈**0.446m 高**（default——葶顶 + 花位上移
 * 的整株上沿；foliage 0.403〔葶系统关闭降高〕；对 profile slot-0 heightDomain
 * [0.35,0.08] 域涌现 0.409 ⊂ 园艺整株带 [0.30,0.45] 上段），冠幅 X ≈0.386 /
 * Z ≈0.470 段（8 槽带 h 0.319–0.465 / w 0.261–0.526，w/h 0.757–1.234 ⊆ herb
 * 族带 [0.756,1.235] **首定义**——等径主锚 ± 疏密轴，不套灌木带 [0.74,1.22] 记档
 * ；slot-7 default w/h 1.234 = 丰满端）；**草本近地面丛簇整丛剪影**（体量中心在
 * 基部——fan 叶扇为体量主体 + 花葶近等高竖线穿插）→ 视心取 **0.20**（**丛簇
 * 中点口径**：slot-0 default 高 0.4458 中点 0.2229——0.05 步进中点值近取 **0.20**
 * 〔gardenia 0.663→0.65 同档步进取整法；0.2m 级小物 0.05 步进粒度即视心带内〕）
 * ；**材质树高锚 0.39m 本地单源直读**（irisMaterials 模块头 IRI_WIND 十常数——
 * profile slot-0 heightDomain [0.35,0.08] 域中值直读；涌现 0.4458 偏差 +14.3% 为
 * 葶顶上探包络〔体量主体 fan ≈0.35–0.4 域〕——锚归「域中值涌现带」口径记档，
 * 物种表 heightScale 2.5641 = 1/0.39 锚口径同源直录）；stats 锚点实数 = slot-0
 * High default 组合：管 9×40 = 360 / fan 叶卡 35×2 = 70 / 葶系统卡 18×2 = 36
 * （茎生叶 6 + 苞片 12）/ 花卡 18×2 = 36（triangleCount **502**——meta 锁定账目
 * 同值）；foliage 卡组 = fan 叶 35×2 = 70（总面 **70**）；Mid default 454（管
 * 360 + fan 叶 20×2 + 葶系统卡 9×2 + 花卡 18×2——**Mid 花卡全量**）∥ foliage
 * 40；Low default **188**（管 144〔radial 4 + stationStep 2 抽稀〕+ fan 壳卡
 * 10×2 + 花面壳卡 12×2——**Low 双卡互异**）∥ foliage **20**（壳卡 only）。
 * 排距/机位档（随冠幅取距——M3 草本档同式防交叠档）：CARDS 1m（slot-0 冠幅
 * ≈0.47 防交叠余量 ≈0.53m）/ viewCards 1.6（双卡横向总跨 = 1×1 + 0.47 ≈ 1.47m
 * ，「distance ≈ 实宽上取留边」口径——对照帧适配档，单丛基线恒 M3）/ SLOTS 1m
 * （展开槽冠幅最大 ≈0.5255）/ viewSlots 4（4×2×1m 网格含冠幅实宽 ≈3×1+0.526
 * ≈ 3.53m——4m 留边全入画可辨）/ LEVELS 1m / viewLevels 3（三丛跨 = 2×1+0.526
 * ≈ 2.53m——3m 上取留边〔M3 档同距值〕）/ WIND_DEMO 1m。
 * 取证机位能力缺口评估（3c 记档，归 Step 4 判读输入）：**朵级真比例判读位**——
 * 朵级三层花被大花卡（花径 10cm 真比例近 1:1 卡宽 0.12）@M3 3m 单朵 ≈ 65–70px
 * 〔垂瓣/旗瓣双层异姿态在 M3 基线帧即中距可辨——vs nerium M14 朵级亚像素的体量
 * 档差分〕；**1.5m 近帧 = 朵级细读位**（≥1.5m 超近帧协议：> near(1m) + 丛半径
 * 0.25m——垂瓣反折下垂/旗瓣平展/白鸡冠冠饰/花柱淡蓝第三层 @1.5m ≈ 130px 朵级
 * 可辨；**<1.5m 帧不拍**〔近剪面伪影协议〕）；**fan 剑叶 SDF 判读**——真比例
 * 剑叶卡 0.25–0.43m 长 @M3 ≈ 160–280px 长卡可辨档（剑形轮廓 + 中部略宽纺锤 +
 * 平行纵脉亚像素弱档 + 黄绿主调）；远读花身份 **crownBlossom 蓝紫混相键承载**
 * （观花资产远读身份位——蓝紫花点 × 黄绿叶扇远距混相 0x798579 (121,133,121)
 * ——RGB 近衡的蓝紫-黄绿混相远读）；远景 canopy 帧（表示过渡带外 + distribution
 * 探针佐证——012.3 教训：M3 小物 canopy 帧机位按包围球 ≈0.36m 体量校验勿 cull）。
 */
import * as THREE from 'three';
import { build, meta } from '../../assets/asset_herb_iris.asset';
import { morphSeedOf } from '../../../../domain/assets';
import type { ProceduralLevel } from '../../../../domain/assets';
import type { ProceduralBuild } from '../../types';
import { createIrisCanopyDepthMaterial } from './irisMaterials';
import type { IrisMaterialPresetId } from './irisMaterials';
import { IRIS_CARD_V_DOMAINS } from './irisGeometry';
import type { InstanceSource } from '../../../instancing/InstancedAssetPool';

/** 取景依赖：主相机 + 轨道控制目标（结构类型——bootstrap 注入 renderer 实件，测试可注桩） */
export interface IrisStageDeps {
  /** 挂载目标（渲染 scene；scene 兄弟组不参与拾取——D5） */
  scene: THREE.Object3D;
  camera?: { position: THREE.Vector3 };
  controls?: { target: THREE.Vector3; update(): void };
  /** uTime 时钟控制（结构类型——bootstrap 注入 Renderer.uTime；锚点取证冻结风相位） */
  time?: { freeze(): void; unfreeze(): void };
  /** 构建函数注入位（缺省 = iris asset build；测试注桩 fake build——preset/
   *  level 透传断言不依赖真实路由落地时序；产品路径 bootstrap 不传，行为不变） */
  build?: ProceduralBuild;
}

/** 组 1 卡三卡种分项（fan 剑叶卡 / 葶系统卡〔茎生叶+苞片共域〕/ 朵级花卡——v 域
 *  分治：v ∈ [0.0,2.97] fan 叶域 / v ∈ [3.0,5.95] 葶系统卡域 / v ∈ [7.0,9.95]
 *  花卡域〔u = 花卡卡心横向锚 s_c——014.10R〕；default = fan 叶 + 葶系统全链
 *  〔茎生叶 6 + 苞片 12 + 花 18——**总面互异型**：default.卡面 = foliage.卡面 +
 *  葶系统卡面〕/ foliage 恒全 fan 叶卡〔葶系统全链路由关闭——分项恒 0 的结构性
 *  保证〕；Low 壳卡归账同口径〔default Low = per fan 交叉双竖壳卡 + 花面壳卡
 *  12——**Low 双卡几何互异**（花面壳卡人口——观花资产花域壳卡唯一远读承载草本
 *  首例〕；2 tri/卡守恒；cardTriangles/cardCount = 组 1 合计口径） */
export interface IrisCardSplit {
  /** fan 剑叶卡三角（组 1 fan 叶域分项——常绿宿存叶扇 35 恒全〔两卡同〕） */
  fanLeafTriangles: number;
  /** 葶系统卡三角（组 1 [3.0,5.95] 域分项——茎生叶 + 苞片共域〔3a 冻结〕；foliage 恒 0） */
  scapeCardTriangles: number;
  /** 花卡三角（组 1 花卡域分项——1 卡 = 1 朵三层花被大花真比例 10cm；Low = 花面壳卡人口） */
  flowerTriangles: number;
  /** fan 叶卡数（= fanLeafTriangles / 2） */
  fanLeafCards: number;
  /** 葶系统卡数（= scapeCardTriangles / 2） */
  scapeCards: number;
  /** 花卡数（= flowerTriangles / 2） */
  flowerCards: number;
  /** 组 1 合计三角（= fan + 葶系统 + 花分项之和） */
  cardTriangles: number;
  /** 组 1 合计卡数（= fanLeafCards + scapeCards + flowerCards） */
  cardCount: number;
}

/** mountSlots 模式逐槽账目（slot 序号 + 该槽组 0 葶管/三卡种分项——管拓扑跨槽恒等） */
export interface IrisSlotStats extends IrisCardSplit {
  slot: number;
  tubeTriangles: number;
}

/** mountLevels 模式逐档账目（LOD 档位 + 该档组 0 葶管/三卡种分项——档间可比的取证面） */
export interface IrisLevelStats extends IrisCardSplit {
  level: ProceduralLevel;
  tubeTriangles: number;
}

/** mountCards 模式逐卡账目（卡位 + 该卡组 0 葶管/三卡种分项——双卡人口对照的取证面） */
export interface IrisCardModeStats extends IrisCardSplit {
  preset: string;
  tubeTriangles: number;
}

/** window.__iris 句柄（类型在 runtime，bootstrap 经 import type 声明 window 槽） */
export interface IrisHandle {
  /** 构建锚点丛并挂载（已挂则先摘再建——同位重建）；x/z 为落点（缺省原点）；preset =
   *  双卡卡位（缺省 'default' 盛花蓝紫花簇身份卡——观花资产 default 即身份卡〔春花
   *  4–5 月身份季统计态：黄绿叶扇 + 葶顶蓝紫朵级花簇〕；'foliage' 纯叶黄绿丛〔几何
   *  随卡分源——葶系统全链路由关闭〕） */
  mount(opts?: { x?: number; z?: number; preset?: IrisMaterialPresetId }): void;
  /** 双卡并排挂载（Step 4 双卡验收载体）：同槽同 seed 双卡沿 X 一字排开（i−0.5×
   *  spacing——A 左 default / B 右 foliage）；spacing 缺省 1m（slot-0 冠幅 ≈0.47m
   *  防交叠）；presets 可选覆写卡序（缺省双卡序）；与 mount/mountWindDemo/
   *  mountSlots 互斥（先 unmount 再建）；每 Mesh castShadow +
   *  customDepthMaterial（与 mount 单丛同待遇） */
  mountCards(opts?: { spacing?: number; presets?: readonly IrisMaterialPresetId[] }): void;
  /** 风动演示：build() 一次锚点源（default 卡）→ InstancedMesh ×N（缺省 3）间距 1m
   *  一排挂 scene 兄弟组；桶几何挂 aSeed 各异（≥2 棵同槽丛不同相位摆动的验收载体）
   *  ；已挂先摘再建 */
  mountWindDemo(count?: number): void;
  /** 8 槽批量挂载（批量出图面）：slot i ∈ 0..7 各 build({seed: morphSeedOf(id,i), preset})
   *  独立 Mesh（跨槽几何各异——InstancedMesh 不适用）挂一个 'iris-dev-slots'
   *  组直挂 scene 兄弟层；4×2 行主序网格（slot 0–3 前排 z=0、slot 4–7 后排 z=+spacing
   *  ；x=(i%4−1.5)×spacing）；spacing 缺省 1m（展开槽冠幅最大 ≈0.526m 防交叠——
   *  slot-7 丰满端 0.5255）；preset 缺省 'default'（散布背景主用例同相）；
   *  与 mount/mountCards/mountWindDemo 互斥（先 unmount 再建） */
  mountSlots(opts?: { spacing?: number; preset?: IrisMaterialPresetId }): void;
  /** 档位强制挂载（档间取证面）：指定槽（缺省 0；越界 warn + no-op）三档实例沿 X
   *  一字排开——high 左（−spacing）/ mid 中（0）/ low 右（+spacing），spacing 缺省 1m；
   *  每档 build({seed: morphSeedOf(id, slot), level, preset}) 独立 Mesh（castShadow）+
   *  逐档深度材质同源消费 source.customDepthMaterial（level 已档位匹配；fake build
   *  不带字段回退自建 createIrisCanopyDepthMaterial(level)）；preset 缺省
   *  'default'；与 mount/mountCards/mountWindDemo/mountSlots 互斥（先 unmount 再建） */
  mountLevels(opts?: { slot?: number; spacing?: number; preset?: IrisMaterialPresetId }): void;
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
  /** 固定机位取景：distance 米（缺省 3 = **M3 草本档首定义**——0.4m 主体 ×~7 ≈ 3m；
   *  slot-0 default 涌现 0.446m @3m ≈ 6.7×；包围球 ≈0.36m 核验通过）/ azimuthDeg 方位（缺省 35）/ elevationDeg 仰角（缺省 8，水平为 0） */
  view(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 双卡排中心机位：目标 = 组位（双卡 −0.5s/+0.5s 的几何中心即组位）视心高 ≈0.20；
   *  缺省 distance 1.6 / azimuth 35 / elevation 8——双卡横向总跨 = 1×1 + 0.47 ≈
   *  1.47m（「distance ≈ 实宽上取留边」族内定档法——对照帧适配档，单丛基线恒
   *  M3 同距比不复用） */
  viewCards(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 8 槽全景固定机位：目标 = 网格中心（组位 + (0, 0, spacing/2)）；缺省 distance
   *  4 / azimuth 35 / elevation 16——4×2×1m 网格含冠幅实宽 ≈3.53m，4m 距离
   *  35° 斜视 16° 俯角下 8 丛全入画可辨留边 */
  viewSlots(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单槽特写机位：球坐标绕该槽丛位（复用 view 公式，目标 = 该槽 x/z、视心高 ≈0.20）；
   *  缺省 distance 3 / azimuth 35 / elevation 8（同 view = M3 档）；slot 越界（<0
   *  或 >7）warn + no-op */
  viewSlot(slot: number, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 三丛全景固定机位：目标 = 排中心（组位，三丛 −s/0/+s 几何中心即组位）视心高
   *  ≈0.20；缺省 distance 3 / azimuth 35 / elevation 16——三丛一字排横向总跨 =
   *  2×1 + 0.526 ≈ 2.53m，3m 上取留边（M3 档同距值） */
  viewLevels(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单档特写机位（viewSlot 的档位版）：球坐标绕该档丛位（复用 view 公式，目标 = 该档
   *  x/z、视心高 ≈0.20）；缺省 distance 3 / azimuth 35 / elevation 8（M3 档）；
   *  level 非 high|mid|low 时 warn + no-op */
  viewLevel(level: ProceduralLevel, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 账目：挂载态 + 面数（组 0 葶管 + 组 1 卡**三卡种分项**——v 域分治扫描：fan 叶
   *  / 葶系统卡 / 花卡〔IRIS_CARD_V_DOMAINS 冻结阈值单源消费〕；顶层恒「总量」
   *  语义，cards 模式 = 双卡合计、slots 模式 = 8 丛合计、levels 模式 = 三档合计；
   *  管 = 葶管 + 侧枝管拓扑跨槽跨卡源恒等 360〔High default 侧；foliage 组空
   *  count 0——D15 免组膨胀〕，卡 = 三卡种分源人口〔default fan 35 + 葶系统 18
   *  + 花 18 / foliage 全 fan 35——**总面互异型**双卡（default 502 vs foliage
   *  70）；Low default = fan 壳卡 10 + 花面壳卡 12〕；
   *  cardTriangles/cardCount = 组 1 合计口径〔分项之和〕） */
  stats(): {
    mounted: boolean;
    tubeTriangles: number;
    fanLeafTriangles: number;
    scapeCardTriangles: number;
    flowerTriangles: number;
    fanLeafCards: number;
    scapeCards: number;
    flowerCards: number;
    /** 组 1 合计（= fan + 葶系统 + 花分项之和） */
    cardTriangles: number;
    /** 组 1 合计卡数（= fanLeafCards + scapeCards + flowerCards） */
    cardCount: number;
    /** mountCards 模式逐卡账目（2 项序 A/B；其余模式 = undefined） */
    cards?: IrisCardModeStats[];
    /** mountSlots 模式逐槽账目（8 项；其余模式 = undefined） */
    slots?: IrisSlotStats[];
    /** mountLevels 模式逐档账目（3 项序 high/mid/low；其余模式 = undefined——不锁真实
     *  档位面数，档间数值由 LOD 代理侧测试覆盖） */
    levels?: IrisLevelStats[];
  };
  /** 终结：unmount + 停转台（幂等；window 槽摘除由组合根负责） */
  dispose(): void;
}

/** 风动演示 aSeed 值（前 3 实例固定各异；超出走黄金角序列续接，任意 count 互异） */
const WIND_DEMO_SEEDS = [0.13, 0.41, 0.87];
/** 风动演示实例间距（米）——同槽丛一排摆动差异的观察距离（slot-0 冠幅 ≈0.47m 防交叠余量 ≈0.53m） */
const WIND_DEMO_SPACING = 1;
/** 形态族槽位数（meta.shapeFamily.size = 8——常量镜像，避免仅取整数为 import 整个 meta 类型面） */
const SLOT_COUNT = 8;
/** slots 网格列数（4×2 行主序：slot 0–3 前排、slot 4–7 后排） */
const SLOT_COLUMNS = 4;
/** slots 缺省间距（米）——展开槽冠幅最大 ≈0.5255m（8 槽实测带 w 0.261–0.526 双卡
 *  合读，slot-7 丰满端 0.5255——Step 3a 探针 2026-10-22 + 3c 复核），1m 留 ≈0.47m
 *  防交叠（M3 草本小物档随冠幅取距；网格机位与网格几何绑定） */
const SLOTS_DEFAULT_SPACING = 1;
/** LOD 三档排布与账目序（mountLevels：high 左 / mid 中 / low 右） */
const LEVEL_ORDER: ProceduralLevel[] = ['high', 'mid', 'low'];
/** levels 缺省间距（米）——沿用 SLOTS_DEFAULT_SPACING 防交叠依据（展开槽冠幅最大 ≈0.5255m） */
const LEVELS_DEFAULT_SPACING = SLOTS_DEFAULT_SPACING;
/** viewLevels 缺省距离（米）——三丛横向总跨 = 2×1 + 0.526 ≈ 2.53m，35° 斜视横向
 *  投影 ≈2.1m「distance ≈ 实宽投影」口径上取留边（M3 档同距值——草本档位帧全景位） */
const LEVELS_VIEW_DISTANCE = 3;
/** 双卡排缺省间距（米）——双卡并排对照：slot-0 冠幅 ≈0.47（High 实测 X/Z 段——双卡
 *  同骨架共享 + fan 场跨卡恒等），1m 留 ≈0.53m 防交叠（双卡同骨架不同人口/
 *  材质，对照判读清晰间隔——M3 草本档随冠幅取距） */
const CARDS_DEFAULT_SPACING = 1;
/** viewCards 缺省距离（米）——双卡横向总跨 = 1×1 + 0.47 ≈ 1.47m，1.6m 上取留边（对照
 *  帧适配档「distance ≈ 实宽」族内定档法——单丛基线恒 M3 不复用） */
const CARDS_VIEW_DISTANCE = 1.6;
/** viewSlots 缺省距离（米）——4×2×1m 网格含冠幅实宽 = 3×1+0.526 ≈ 3.53m，4m
 *  留边全入画可辨（随冠幅取距档） */
const SLOTS_VIEW_DISTANCE = 4;
/** 取景视心高（米）——**丛簇中点口径**（草本近地面丛簇整丛剪影——体量中心在基部
 *  〔fan 叶扇体量主体 + 花葶近等高竖线穿插〕：slot-0 default 涌现 0.4458 中点
 *  0.2229——0.05 步进中点值近取 **0.20**〔gardenia 0.663→0.65 同档步进取整法；
 *  0.2m 级小物 0.05 步进粒度即视心带内〕；vs 灌木族丛心中点带 0.65–1.40 档——
 *  草本档首点，见模块头「丛高参考」） */
const VIEW_TARGET_Y = 0.2;
/** view 缺省距离（米）——**M3 草本机位档首定义**（herb 族第一例）：0.4m 主体
 *  ×~7 ≈ 3m 基线——slot-0 default 涌现 0.446m @3m ≈ 6.7×（任务书 Step 1 裁定
 *  7：0.30–0.45m 等径丛簇 ×~7）；包围球 ≈0.36m 核验通过（012.3 culled 教训——
 *  M3 近距无 cull 风险；远景 canopy 帧另按体量校验） */
const VIEW_DISTANCE = 3;

/** 组 1 三卡种分项（v 域分治扫描：三角形首顶点 v ∈ [7.0, 9.95] → 朵级花卡 /
 *  v ∈ [3.0, 5.95] → 葶系统卡〔茎生叶+苞片共域〕/ 其余 → fan 剑叶卡——冻结 uv
 *  契约②的消费面读数；卡 6 顶点同 v 域，首顶点判别即整卡判别；阈值单源 =
 *  IRIS_CARD_V_DOMAINS（irisGeometry 冻结导出——禁双写） */
const splitCards = (geometry: THREE.BufferGeometry): IrisCardSplit => {
  const group = geometry.groups[1];
  const uv = geometry.getAttribute('uv') as THREE.BufferAttribute | undefined;
  if (!group || !uv) return { fanLeafTriangles: 0, scapeCardTriangles: 0, flowerTriangles: 0, fanLeafCards: 0, scapeCards: 0, flowerCards: 0, cardTriangles: 0, cardCount: 0 };
  const scapeBase = IRIS_CARD_V_DOMAINS.scapeCard.vBase; // 3.0（fan 叶域上界读法：v < 3.0 ⇔ fan）
  const flowerBase = IRIS_CARD_V_DOMAINS.flower.vBase; // 7.0
  let fan = 0;
  let scape = 0;
  let flower = 0;
  for (let i = group.start; i < group.start + group.count; i += 3) {
    const v = uv.getY(i);
    if (v >= flowerBase) flower++;
    else if (v >= scapeBase) scape++;
    else fan++;
  }
  return { fanLeafTriangles: fan, scapeCardTriangles: scape, flowerTriangles: flower, fanLeafCards: fan / 2, scapeCards: scape / 2, flowerCards: flower / 2, cardTriangles: fan + scape + flower, cardCount: (fan + scape + flower) / 2 };
};

/** 句柄工厂：资源全封闭于闭包，句柄间零共享 */
export function createIrisHandle(deps: IrisStageDeps): IrisHandle {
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
  /** 构建函数（deps.build 注入位——测试 seam；缺省 iris asset build 行为不变） */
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
      const depth = createIrisCanopyDepthMaterial(level);
      depths.push(depth);
      mesh.customDepthMaterial = depth;
    }
    return mesh;
  };

  return {
    mount(opts = {}) {
      this.unmount();
      source = buildAsset({ preset: opts.preset ?? 'default' }); // 缺省 = slot-0 锚点 morphSeed + default 盛花蓝紫花簇身份卡（观花身份资产 default 即身份卡——视觉定调基准）
      group = new THREE.Group();
      group.name = 'iris-dev-stage';
      group.position.set(opts.x ?? 0, 0, opts.z ?? 0);
      group.add(makeClumpMesh(source, mountDepths));
      deps.scene.add(group);
    },
    mountCards(opts = {}) {
      this.unmount();
      cardsSpacing = opts.spacing ?? CARDS_DEFAULT_SPACING;
      cardsGroup = new THREE.Group();
      cardsGroup.name = 'iris-dev-cards';
      // 双卡同 seed 同骨架（卡间骨架一致性判读前提——双卡 rng 恒等 393 六组合真流实测）：
      // 只差卡人口与材质（foliage 几何分源：葶系统全链路由关闭）；A default / B foliage
      // （双卡并排位——结构级变体同框对照：盛花蓝紫花簇 ∥ 纯叶黄绿丛〔冠变管不变——两卡
      // fan 叶/骨架相同渲〕；**总面互异型**：default 502 ∥ foliage 70〔葶系统全链路由
      // 关闭的结构性差分——default.卡面 142 = foliage.卡面 70 + 葶系统卡面 72，vs 灌木
      // 置换守恒型总面同值的草本差分记档〕）
      const presets: IrisMaterialPresetId[] = opts.presets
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
        windCardDepth = createIrisCanopyDepthMaterial();
        mesh.customDepthMaterial = windCardDepth;
      }
      windGroup = new THREE.Group();
      windGroup.name = 'iris-dev-wind';
      windGroup.add(mesh);
      deps.scene.add(windGroup);
    },
    mountSlots(opts = {}) {
      this.unmount();
      slotsSpacing = opts.spacing ?? SLOTS_DEFAULT_SPACING;
      slotsGroup = new THREE.Group();
      slotsGroup.name = 'iris-dev-slots';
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
        console.warn(`[irisStage] mountLevels: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
        return;
      }
      this.unmount();
      levelsSpacing = opts.spacing ?? LEVELS_DEFAULT_SPACING;
      levelsGroup = new THREE.Group();
      levelsGroup.name = 'iris-dev-levels';
      const preset = opts.preset ?? 'default';
      for (let index = 0; index < LEVEL_ORDER.length; index++) {
        const level = LEVEL_ORDER[index]!;
        // 同槽同 seed 三档：档位是唯一变量（档间色/形连续可比的取证前提；default
        // Low = per fan 交叉双竖壳卡 + 花面壳卡〔每苞首位花 4/葶 × 3 = 12——**Low
        // 双卡几何互异**（花面壳卡人口——观花资产花域壳卡唯一远读承载草本首例〕；
        // **Mid 花卡 18 全量**——观花资产花身份 Mid 全量延续〔hibiscus K9 同构〕；
        // seed 口径同 mountSlots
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
      // 目标高 ≈ 丛簇中点视心档（slot-0 default 0.4458 中点 0.2229 → 0.05 步进中点值近取 0.20，见模块头「丛高参考」；丛未挂时回退原点）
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
        console.warn(`[irisStage] viewSlot: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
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
        console.warn(`[irisStage] viewLevel: 未知档位 ${String(level)}（high|mid|low）——no-op`);
        return;
      }
      const gx = levelsGroup?.position.x ?? 0;
      const gz = levelsGroup?.position.z ?? 0;
      placeCamera(gx + levelOffsetX(index), gz, VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    stats() {
      const sumSplit = (list: (IrisCardSplit & { tubeTriangles: number })[]): IrisCardSplit & { tube: number } => {
        let tube = 0;
        let fan = 0;
        let scape = 0;
        let flower = 0;
        for (const item of list) {
          tube += item.tubeTriangles;
          fan += item.fanLeafTriangles;
          scape += item.scapeCardTriangles;
          flower += item.flowerTriangles;
        }
        return { tube, fanLeafTriangles: fan, scapeCardTriangles: scape, flowerTriangles: flower, fanLeafCards: fan / 2, scapeCards: scape / 2, flowerCards: flower / 2, cardTriangles: fan + scape + flower, cardCount: (fan + scape + flower) / 2 };
      };
      if (levelsSources.length > 0) {
        const levels: IrisLevelStats[] = levelsSources.map((clump, index) => {
          const levelTube = clump.geometry.groups[0]?.count ?? 0;
          const split = splitCards(clump.geometry);
          return { level: LEVEL_ORDER[index]!, tubeTriangles: levelTube / 3, ...split };
        });
        // 顶层保持「总量」语义（三档合计）；不锁真实档位面数（LOD 数值归资产侧测试）
        const total = sumSplit(levels);
        return {
          mounted: levelsGroup !== null,
          tubeTriangles: total.tube,
          fanLeafTriangles: total.fanLeafTriangles,
          scapeCardTriangles: total.scapeCardTriangles,
          flowerTriangles: total.flowerTriangles,
          fanLeafCards: total.fanLeafCards,
          scapeCards: total.scapeCards,
          flowerCards: total.flowerCards,
          cardTriangles: total.fanLeafTriangles + total.scapeCardTriangles + total.flowerTriangles,
          cardCount: total.fanLeafCards + total.scapeCards + total.flowerCards,
          levels,
        };
      }
      if (slotsSources.length > 0) {
        const slots: IrisSlotStats[] = slotsSources.map((clump, slot) => {
          const slotTube = clump.geometry.groups[0]?.count ?? 0;
          const split = splitCards(clump.geometry);
          return { slot, tubeTriangles: slotTube / 3, ...split };
        });
        // 顶层保持「总量」语义（8 丛合计）
        const total = sumSplit(slots);
        return {
          mounted: slotsGroup !== null,
          tubeTriangles: total.tube,
          fanLeafTriangles: total.fanLeafTriangles,
          scapeCardTriangles: total.scapeCardTriangles,
          flowerTriangles: total.flowerTriangles,
          fanLeafCards: total.fanLeafCards,
          scapeCards: total.scapeCards,
          flowerCards: total.flowerCards,
          cardTriangles: total.fanLeafTriangles + total.scapeCardTriangles + total.flowerTriangles,
          cardCount: total.fanLeafCards + total.scapeCards + total.flowerCards,
          slots,
        };
      }
      if (cardsSources.length > 0) {
        const cardStats: IrisCardModeStats[] = cardsSources.map((clump, i) => {
          const cardTube = clump.geometry.groups[0]?.count ?? 0;
          const split = splitCards(clump.geometry);
          return { preset: cardsPresets[i] ?? String(i), tubeTriangles: cardTube / 3, ...split };
        });
        // 顶层保持「总量」语义（双卡合计）；preset 位 = 挂载序 A/B 的真实卡 id（default/foliage）
        const total = sumSplit(cardStats);
        return {
          mounted: cardsGroup !== null,
          tubeTriangles: total.tube,
          fanLeafTriangles: total.fanLeafTriangles,
          scapeCardTriangles: total.scapeCardTriangles,
          flowerTriangles: total.flowerTriangles,
          fanLeafCards: total.fanLeafCards,
          scapeCards: total.scapeCards,
          flowerCards: total.flowerCards,
          cardTriangles: total.fanLeafTriangles + total.scapeCardTriangles + total.flowerTriangles,
          cardCount: total.fanLeafCards + total.scapeCards + total.flowerCards,
          cards: cardStats,
        };
      }
      const geometry = source?.geometry ?? windSource?.geometry;
      const tube = (geometry?.groups[0]?.count ?? 0) / 3;
      const split = geometry ? splitCards(geometry) : { fanLeafTriangles: 0, scapeCardTriangles: 0, flowerTriangles: 0, fanLeafCards: 0, scapeCards: 0, flowerCards: 0 };
      return {
        mounted: (group ?? windGroup) !== null,
        tubeTriangles: tube,
        fanLeafTriangles: split.fanLeafTriangles,
        scapeCardTriangles: split.scapeCardTriangles,
        flowerTriangles: split.flowerTriangles,
        fanLeafCards: split.fanLeafCards,
        scapeCards: split.scapeCards,
        flowerCards: split.flowerCards,
        cardTriangles: split.fanLeafTriangles + split.scapeCardTriangles + split.flowerTriangles,
        cardCount: split.fanLeafCards + split.scapeCards + split.flowerCards,
      };
    },
    dispose() {
      this.unmount();
    },
  };
}
