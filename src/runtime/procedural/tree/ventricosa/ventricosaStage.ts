/**
 * runtime/procedural/tree/ventricosa/ventricosaStage —— window.__ventricosa DEV 出图面
 * （T030.5 Step 3c；multiplexStage/propinquaStage 同构复制——**竹族第五成员 + 丛生式
 * 第二例 + 畸形节间秆几何差分主位 + 点缀特写/盆景消费语境承证位**〔佛肚竹
 * *Bambusa ventricosa*，禾本科竹亚科簕竹属常绿丛生竹 ·盆栽全株两段式佛肚畸形相
 * ——7 秆抱团小丛 clumpRadius 0.35 ≈18.2 株/m² multiplex 抱团端同档；族内最小
 * 体量第五数据点 ≈1.6m 级〕的出图语义：方法零新面〔先例同构复制〕，数值面换
 * 佛肚竹实数 + **independentCanopy 通道第五例消费**〔speciesRegistry ventricosa
 * 行 independentCanopy 声明 buildVentricosaCanopyGeometry 工厂——**丛剪影合并
 * 主位（multiplex 同构——丛生式第二例）**：外缘 7 代表管〔min(8,7)〕× radial 4 ×
 * 4 段 = 224 + 伞形整丛叶幕壳 2 带 × 9 方位 × 交叉双竖壳卡 = 72 → **296 恒值**
 * ⊆ ≤600 竹族行；CanopySourceCache 按 registry 单源分流，零每物种 Runtime 算法；
 * 本 Stage 不触表示链（DEV 出图面只挂构建档，canopy 档归表示取证）〕）。
 *
 * 职责：slot-0 锚点丛的构建+挂载+转台+取景句柄工厂——build({ preset })（缺省
 * morphSeed 即锚点；**单卡成员——preset 恒 'default'**〔族内首例单卡，Step 1 位 3：
 * 第二卡不建——两态差几何级被结构性排除（F5 几何函数零 preset 参）+ 龄相/品种级
 * 色层证据均不成立；multiplex「不建单卡亦不阻塞」先例承位；**mountCards 单卡
 * 排保留四件式结构**——单行对照面（色层路由缺位的身份基线帧载体）〕）→ Mesh 挂
 * 独立 Group 直挂渲染 scene（contentGroup 兄弟——天然不参与拾取/大纲/撤销栈，
 * 沿 T003.2 散布 root 的 D5 先例）；连续渲染模式下转台 = 自有 rAF 每帧转 group；
 * view() 定距/方位/仰角取景（球坐标口径 = shadow-visual-sop §3：主方位 az35 /
 * 逆光 az215–275 / 侧方位 az110–125，缺省 **4m/35°/8° = 特写机位档消费**——
 * 1.88m 级盆栽小丛主体〔点缀特写/盆景近景主消费档 Spec §7/§8 直读；族机位
 * 体量同构缩放带外档：moso 13.67m @25m ≈ ×1.83 / nigra 6.78 @12 ≈ ×1.77 /
 * multiplex 6.35 @12 ≈ ×1.89 / propinqua 7.93 @12 ≈ ×1.51——本种 1.88m @4m
 * ≈ ×2.13 特写放大档〔族内最小体量的近景主消费档读向；012.3 教训「机位按
 * 包围球体量校验」——近景佛肚膨大节间细读 @4m 即半身视角丛身带，畸形节间
 * 身份判读双承〕〕）。
 * mountCards 单卡排位（族四件式结构保留——单行 default）：同槽同 seed 单卡
 * 落位 x=0（presets 可选覆写仍支持——单卡 id 域 'default' 唯一）；**单卡几何
 * 恒等 F5 的结构性保证** ⇒ 对照帧差分 = 纯时变/相位信号（无跨卡色层对照位——
 * 位 3 记档：色卡链差分帧消费面缺位非阻塞）。
 * mountWindDemo(count) 风动验收载体——build() 一次锚点源（default 卡）→
 * InstancedMesh ×N 间距 4m 一排，桶几何挂 aSeed InstancedBufferAttribute
 * （值各异 → 同槽丛不同相位摆动，D19.7；**两尺度二分**〔位 8——沿承 moso 裁定 9
 * + 抱团密丛适配：悬臂摆幅 0.085m 语义值不外推 × 满秆门控 multiplex 同型 +
 * **抱团空间波波长 ~3.5m**〔x 1.82 / z 1.21——clumpRadius 0.35 丛径 0.7m 适配，
 * multiplex 3.3m 先例对丛径 0.9m 的比例外推〕+ 沿秆滞后 1.09375 rad/m
 * （= 0.14×12.5/1.6 归一秆高——全秆滞后恒量 1.75 rad〕+ 叶簇高频细颤 ≤5mm ×
 * 19–25 rad/s per-card hash 变奏 + customDepthMaterial（源带 source.
 * customDepthMaterial 同源消费 = SOP §1.4「DEV 同源」；fake build 不带字段时
 * 回退自建 createVentricosaCardDepthMaterial）+ castShadow；
 * freezeTime/unfreezeTime 转调注入的 time deps（锚点取证冻结风相位）。
 * mountSlots 8 槽批量出图面（preset 参数保留单卡签名）4×2 行主序网格（间距
 * 缺省 4m——展开槽冠幅最大 ≈2.79m〔proceduralProfile 实测带 w 2.47–2.79〕防
 * 交叠余量 ≈1.2m；随冠幅取距档——族前例 6m 档对 3.9–4.9m 冠幅，本种同比例
 * 下调）；mountLevels 档位强制出图面——三构建档沿 X 一字排开（high 左 / mid
 * 中 / low 右；**canopy 独立工厂档不进 mountLevels**——表示链非构建档，Runtime
 * 通道归 CanopySourceCache，DEV 出图归后续表示取证）；转台旋转目标 = 当前挂载
 * 的主组（单丛 / cards / slots / levels；风动排不转——平排观察语义）。
 * deps.build 注入位 = 测试 seam（缺省 ventricosa asset build，产品路径不变）。
 * 边界：DEV 专用（组合根 bootstrap import.meta.env.DEV 守卫挂 window.__ventricosa
 * 〔T032 表驱动装配——speciesRegistry 行 stage 工厂派生〕，生产零痕迹）；资源
 * 所有权归本句柄——unmount/dispose 摘自己的 group 并 dispose source 资源
 * （geometry/material〔culm+canopy 双件〕/customDepthMaterial）与自建回退深度
 * 材质 / InstancedMesh 实例缓冲（build 契约每次调用 new 全部资源，绝无缓存共享
 * 误拆——cards 排 source 逐一释放；深度材质两路对账：源带的归 disposeSource、
 * fake build 不带字段时回退自建的进自持数组释放）；rAF 成对取消、unmount/
 * dispose 幂等；time deps 未注入时 freeze/unfreeze 为 no-op。
 * 丛高参考（机位 target y 基准——**3c 探针实测〔2026-11-12，经 asset 入口
 * build 全链，slot0-probe.mjs 落 _step3c/〕**）：佛肚竹 slot-0 锚 ≈ **1.8828m
 * 包络高**（7 秆最高者顶点——8 槽实测带 h 1.3752–1.9635，对 profile 全槽
 * config 域 ⊆ [1.0, 2.0] 生产定域 1.2–2.0m 涌现〔slot-0 heightDomain [1.2, 0.8]
 * 域 + 弯垂弧长差——探针 maxY 1.8828，秆组 maxY 同 1.8828〕）/ 冠幅 ≈2.5–2.7m
 * （clumpRadius 0.35 抱团散布圆域 + branchReach 0.32–0.68 伞形冠沿双侧 + 卡
 * 外伸共构——proceduralProfile 实测带 w 2.47–2.79；**族内最大相对冠档——矮丛
 * 伞形冠/株高比大 ⇒ 展幅/体量比 ≈1.4 族内最大**）；**矮丛伞形剪影**（体量 =
 * 基部佛肚瓶状肿大段 0–0.4×h 特写读向带 + 满秆枝叶伞形披垂冠带 multiplex
 * 同构二段式——丛生式满秆枝叶读向）→ 视心取 **0.95**（**整丛包络中点口径**：
 * slot-0 实测包络 1.8828 中点 0.9414 → 0.05 步进近取——herb 族步进中点值近取
 * 法同档〔nigra 6.7762→3.40 / multiplex 6.3528→3.20 / propinqua 7.9258→3.95
 * 的体量同构法〕）；**材质树高锚 1.6m 单源对账**（VENTRICOSA_TREE_HEIGHT =
 * slot-0 heightDomain [1.2, 0.8] 域中值直读——3b 模块头同源红线；实测包络
 * 1.8828 偏差 +17.7%〔主秆弧高同 1.8828 +17.7%——秆组顶点即包络顶点，卡
 * 外伸未越秆〕越出 2% 带——**锚同步轮记档上报**〔moso +9.4%/+10.4% / nigra
 * +12.9%/+14.8% / multiplex +15.5% / propinqua +13.2%/+14.2% 谱系续点第五例
 * 且偏差最大端——弯垂弧长-垂直高差读向的族内系统性偏差在矮化定域〔体量压缩
 * × 冠幅比放大〕下进一步放大；域中值锚语义 = 8 槽全典型带代表锚非单槽锚；
 * 不改代码不回调——裁定权在主代理，回调位 = VENTRICOSA_WIND_H_SCALE 派生行
 * + VENTRICOSA_BRANCH_MID 冠带门行，记档归 Step 4 判读输入〕——slot-0 单槽锚
 * 偏差属带内正常读向；8 槽带 h 上沿 1.9635 比域中值 1.6 偏差更宽属涌现带）。
 * stats 锚点实数 = slot-0 High default 组合：总面 6643（秆组 4655 = 7 秆 ×
 * [管 350 + 顶帽 5 + 节环 10×盘 31]，盘 31 跨槽恒等 + 卡组 1988 = 7 秆 × 284
 * ——meta triangleCount 同源）；Mid 恒 2996（秆 1988 + 卡 1008）；Low 恒 952
 * （连续管 120 ×7 + 梢团卡 16×7 = 840 + 112——culmCount 7 下移族 11 秆位 5
 * 记档）；canopy 独立档恒 296（代表管 224 + 壳卡 72——与基线 ventricosa 行
 * 逐位；不进本 Stage 构建档账目）。
 * 排距/机位档（随冠幅取距——防交叠档，族前例 6m 对 3.9–4.9m 冠幅同比例下调）：
 * CARDS 4（slot-0 冠幅 ≈2.6 防交叠余量 ≈1.4m）/ viewCards 7（单卡排跨 ≈2.6m
 * 「distance ≈ 实宽上取留边」口径；单丛基线恒 4m 特写档）/ SLOTS 4（展开槽
 * 冠幅最大 ≈2.79 防交叠余量 ≈1.2m）/ viewSlots 15（4×2×4m 网格含冠幅实宽
 * ≈3×4+2.8 ≈ 14.8m——15m 留边全入画可辨）/ LEVELS 4 / viewLevels 11（三丛跨
 * = 2×4+2.8 ≈ 10.8m——11m 上取留边）/ WIND_DEMO 4。
 * 取证机位能力缺口评估（3c 记档，归 Step 4 判读输入）：**佛肚畸形节间判读位**
 * ——畸形段身份承重（族内首例畸形节间语言）：基部瓶状膨大节间 2–3cm 短缩
 * 膨大段 @4m 特写 = 节间可辨档（膨大径 ≈3.2cm @4m ≈ 亚厘米-毫米档近帧细读
 * 位，节环深褐 + 绢毛白环色差读向 3b 承载）；**两段式续接判读位**——下段
 * 膨大畸形 ↔ 上段正常细长续接（照片双问 Verified [10]）@4m 中距段位转换可辨
 * ⇒ 身份判定主位；**抱团小丛判读位**——7 秆 clumpRadius 0.35 抱团散布 multiplex
 * 同构读向（vs 散生三例散布秆列差分谱位）；**线状披针垂挂卡判读位**——aspect
 * 1.5–2.0 族内叶长域上限档（multiplex 同属带）@特写中卡可辨；**盆景丛林式
 * 语境横照位**——丛林式 5/7/9 株合栽 + 竹石图配置 + 点缀孤丛（Spec §7/§8
 * 近景主消费档——布置参数归 Step 4 横照布置面，位 7 不进 config）+ 北方盆栽
 * 室内语境记档，归 Step 4（身份判定含语境横照——本 Stage 单丛/槽阵出图供逐丛
 * 判读）；**双卡色层差分位缺位记档**——单卡成员无跨卡对照帧（位 3：色层
 * 路由缺位非阻塞，色卡链判读归齿相/节位门控帧与 coverage 单帧口径）。
 */
import * as THREE from 'three';
import { build, meta } from '../../assets/asset_bamboo_ventricosa.asset';
import { morphSeedOf } from '../../../../domain/assets';
import type { ProceduralLevel } from '../../../../domain/assets';
import type { ProceduralBuild } from '../../types';
import { createVentricosaCardDepthMaterial } from './ventricosaMaterials';
import type { VentricosaCardPresetId } from './ventricosaShapeProfile';
import type { InstanceSource } from '../../../instancing/InstancedAssetPool';

/** 取景依赖：主相机 + 轨道控制目标（结构类型——bootstrap 注入 renderer 实件，测试可注桩） */
export interface VentricosaStageDeps {
  /** 挂载目标（渲染 scene；scene 兄弟组不参与拾取——D5） */
  scene: THREE.Object3D;
  camera?: { position: THREE.Vector3 };
  controls?: { target: THREE.Vector3; update(): void };
  /** uTime 时钟控制（结构类型——bootstrap 注入 Renderer.uTime；锚点取证冻结风相位） */
  time?: { freeze(): void; unfreeze(): void };
  /** 构建函数注入位（缺省 = ventricosa asset build；测试注桩 fake build——preset/level 透传断言
   *  不依赖真实路由落地时序；产品路径 bootstrap 不传，行为不变） */
  build?: ProceduralBuild;
}

/** mountSlots 模式逐槽账目（slot 序号 + 秆组/卡组三角——结构计数类跨槽恒等的读数面） */
export interface VentricosaSlotStats {
  slot: number;
  /** 秆组三角（组 0——管 + 节环 + 顶帽） */
  culmTriangles: number;
  /** 卡组三角（组 1——叶簇聚合卡 / Low 梢团卡） */
  cardTriangles: number;
}

/** mountLevels 模式逐档账目（LOD 档位 + 秆组/卡组三角——档间可比的取证面） */
export interface VentricosaLevelStats {
  level: ProceduralLevel;
  culmTriangles: number;
  cardTriangles: number;
}

/** mountCards 模式逐卡账目（卡位 + 秆组/卡组三角——单卡排的读数面） */
export interface VentricosaCardModeStats {
  preset: string;
  culmTriangles: number;
  cardTriangles: number;
}

/** window.__ventricosa 句柄（类型在 runtime，bootstrap 经表驱动 Record 槽挂载） */
export interface VentricosaHandle {
  /** 构建锚点丛并挂载（已挂则先摘再建——同位重建）；x/z 为落点（缺省原点）；preset =
   *  卡位（单卡成员——'default' 唯一恒值，位 3；参数保留族四件式签名） */
  mount(opts?: { x?: number; z?: number; preset?: VentricosaCardPresetId }): void;
  /** 单卡排挂载（族四件式结构保留——单卡成员单行：presets 缺省 ['default'] 单行落
   *  x=0；spacing 可选不生效于单行布局）；与 mount/mountWindDemo/mountSlots 互斥
   *  （先 unmount 再建）；每 Mesh castShadow + customDepthMaterial（与 mount 单丛
   *  同待遇） */
  mountCards(opts?: { spacing?: number; presets?: readonly VentricosaCardPresetId[] }): void;
  /** 风动演示：build() 一次锚点源（default 卡）→ InstancedMesh ×N（缺省 3）间距 4m
   *  一排挂 scene 兄弟组；桶几何挂 aSeed 各异（≥2 棵同槽丛不同相位摆动的验收载体
   *  ——**两尺度二分**〔位 8〕：秆级低频大挠度悬臂 0.085m 顶 × 0.31Hz 满秆门控
   *  multiplex 同型 + 沿秆滞后 1.09375 rad/m 悬臂弹性波 + 抱团空间波波长 ~3.5m
   *  秆间相位互异 ∥ 叶簇高频细颤 ≤5mm × 19–25 rad/s per-card hash 变奏）；已挂
   *  先摘再建 */
  mountWindDemo(count?: number): void;
  /** 8 槽批量挂载（批量出图面）：slot i ∈ 0..7 各 build({seed: morphSeedOf(id,i), preset})
   *  独立 Mesh（跨槽几何各异——InstancedMesh 不适用）挂一个 'ventricosa-dev-slots' 组直挂
   *  scene 兄弟层；4×2 行主序网格（slot 0–3 前排 z=0、slot 4–7 后排 z=+spacing；
   *  x=(i%4−1.5)×spacing）；spacing 缺省 4m（展开槽冠幅最大 ≈2.79m 防交叠）；
   *  preset 缺省 'default'（单卡唯一）；与 mount/mountCards/mountWindDemo 互斥
   *  （先 unmount 再建） */
  mountSlots(opts?: { spacing?: number; preset?: VentricosaCardPresetId }): void;
  /** 档位强制挂载（档间取证面）：指定槽（缺省 0；越界 warn + no-op）三构建档沿 X
   *  一字排开——high 左（−spacing）/ mid 中（0）/ low 右（+spacing），spacing 缺省 4m；
   *  每档 build({seed: morphSeedOf(id, slot), level, preset}) 独立 Mesh（castShadow）+
   *  逐档深度材质同源消费 source.customDepthMaterial（level 已档位匹配；fake build
   *  不带字段回退自建 createVentricosaCardDepthMaterial(level)）；preset 缺省 'default'；
   *  canopy 独立工厂档不进本面（表示链非构建档）；与 mount/mountCards/mountWindDemo/
   *  mountSlots 互斥（先 unmount 再建） */
  mountLevels(opts?: { slot?: number; spacing?: number; preset?: VentricosaCardPresetId }): void;
  /** 摘除并释放本句柄自建的全部资源（单丛 + 单卡排 + 风动演示 + 8 槽批量 + 档位三连
   *  ——source 资源含其 customDepthMaterial 随 disposeSource 释放、自建回退深度材质
   *  随自持数组释放；幂等） */
  unmount(): void;
  /** 冻结 uTime 时钟（deps.time 未注入 no-op）——锚点取证固定风相位（slots/cards 模式同生效） */
  freezeTime(): void;
  /** 解冻 uTime 时钟（deps.time 未注入 no-op） */
  unfreezeTime(): void;
  /** 转台：speed rad/s（缺省 0.3；0 或负 = 停）；自有 rAF 每帧转当前挂载的主组（单丛 / cards / slots / levels） */
  turntable(speed?: number): void;
  /** 固定机位取景：distance 米（缺省 4 = **特写机位档消费**——1.88m 级盆栽小丛主体
   *  〔点缀特写/盆景近景主消费档 Spec §7/§8；族体量同构缩放带外特写档：1.88m @4m
   *  ≈ ×2.13——族内最小体量的近景主消费读向；012.3 教训「机位按包围球体量校验」；
   *  特写档 = 统一基线帧参数 4m/35°/8° 的 Step 3c 像素量化主位〕）/ azimuthDeg 方位
   *  （缺省 35）/ elevationDeg 仰角（缺省 8，水平为 0） */
  view(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单卡排中心机位：目标 = 组位（单卡排 x=0 即组位）视心高 0.95；缺省 distance 7 /
   *  azimuth 35 / elevation 8——单卡排跨 ≈2.6m「distance ≈ 实宽上取留边」口径
   *  （单丛基线恒 4m 特写档） */
  viewCards(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 8 槽全景固定机位：目标 = 网格中心（组位 + (0, 0, spacing/2)）；缺省 distance
   *  15 / azimuth 35 / elevation 16——4×2×4m 网格含冠幅实宽 ≈14.8m，15m 留边
   *  全入画可辨 */
  viewSlots(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单槽特写机位：球坐标绕该槽丛位（复用 view 公式，目标 = 该槽 x/z、视心高 0.95）；
   *  缺省 distance 4 / azimuth 35 / elevation 8（同 view = 特写档）；slot 越界（<0
   *  或 >7）warn + no-op */
  viewSlot(slot: number, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 三丛全景固定机位：目标 = 排中心（组位，三丛 −s/0/+s 几何中心即组位）视心高 0.95；
   *  缺省 distance 11 / azimuth 35 / elevation 16——三丛一字排横向总跨 = 2×4+2.8 ≈
   *  10.8m，11m 上取留边 */
  viewLevels(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单档特写机位（viewSlot 的档位版）：球坐标绕该档丛位（复用 view 公式，目标 = 该档
   *  x/z、视心高 0.95）；缺省 distance 4 / azimuth 35 / elevation 8（特写档）；
   *  level 非 high|mid|low 时 warn + no-op */
  viewLevel(level: ProceduralLevel, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 账目：挂载态 + 面数（秆组 0 + 卡组 1——ventricosa 恰 2 组口径；顶层恒「总量」语义，
   *  cards 模式 = 排合计（单卡一行）、slots 模式 = 8 丛合计、levels 模式 = 三档合计；
   *  **单卡几何恒等**（F5）⇒ cards 模式单行读数即卡位对账面） */
  stats(): {
    mounted: boolean;
    culmTriangles: number;
    cardTriangles: number;
    /** mountCards 模式逐卡账目（单卡 1 项；其余模式 = undefined） */
    cards?: VentricosaCardModeStats[];
    /** mountSlots 模式逐槽账目（8 项；其余模式 = undefined） */
    slots?: VentricosaSlotStats[];
    /** mountLevels 模式逐档账目（3 项序 high/mid/low；其余模式 = undefined——不锁真实
     *  档位面数，档间数值由 LOD 测试覆盖） */
    levels?: VentricosaLevelStats[];
  };
  /** 终结：unmount + 停转台（幂等；window 槽摘除由组合根负责） */
  dispose(): void;
}

/** 风动演示 aSeed 值（前 3 实例固定各异；超出走黄金角序列续接，任意 count 互异） */
const WIND_DEMO_SEEDS = [0.13, 0.41, 0.87];
/** 风动演示实例间距（米）——同槽丛一排摆动差异的观察距离（slot-0 冠幅 ≈2.6m 防交叠余量 ≈1.4m） */
const WIND_DEMO_SPACING = 4;
/** 形态族槽位数（meta.shapeFamily.size = 8——常量镜像，避免仅取整数为 import 整个 meta 类型面） */
const SLOT_COUNT = 8;
/** slots 网格列数（4×2 行主序：slot 0–3 前排、slot 4–7 后排） */
const SLOT_COLUMNS = 4;
/** slots 缺省间距（米）——展开槽冠幅最大 ≈2.79m（8 槽实测带 w 2.47–2.79——Step 3a
 *  探针 2026-11-12），4m 留 ≈1.2m 防交叠（族前例 6m 对 3.9–4.9m 冠幅同比例下调档；网格机位与网格几何绑定） */
const SLOTS_DEFAULT_SPACING = 4;
/** LOD 三构建档排布与账目序（mountLevels：high 左 / mid 中 / low 右；canopy 独立工厂档不进） */
const LEVEL_ORDER: ProceduralLevel[] = ['high', 'mid', 'low'];
/** levels 缺省间距（米）——沿用 SLOTS_DEFAULT_SPACING 防交叠依据（展开槽冠幅最大 ≈2.79m） */
const LEVELS_DEFAULT_SPACING = SLOTS_DEFAULT_SPACING;
/** viewLevels 缺省距离（米）——三丛横向总跨 = 2×4 + 2.8 ≈ 10.8m「distance ≈ 实宽上取留边」口径上取 11m 留边 */
const LEVELS_VIEW_DISTANCE = 11;
/** 单卡排缺省间距（米）——族四件式结构保留（单卡单行布局下间距不生效于落位，仅 viewCards 机位复算记账） */
const CARDS_DEFAULT_SPACING = 4;
/** viewCards 缺省距离（米）——单卡排跨 ≈2.6m（单卡 x=0 居中），7m 上取留边（「distance ≈ 实宽上取留边」口径——单丛基线恒 4m 特写档不复用） */
const CARDS_VIEW_DISTANCE = 7;
/** viewSlots 缺省距离（米）——4×2×4m 网格含冠幅实宽 = 3×4 + 2.8 ≈ 14.8m，15m 留边
 *  全入画可辨（随冠幅取距档） */
const SLOTS_VIEW_DISTANCE = 15;
/** 取景视心高（米）——**整丛包络中点口径**（矮丛伞形剪影：基部佛肚肿大段 + 满秆枝叶
 *  伞形披垂冠带的连续竖读向）：slot-0 实测包络 1.8828m〔3c 探针 2026-11-12——
 *  minY 恒 0〕中点 0.9414 → 0.05 步进近取 **0.95**（herb 族步进中点值近取法的
 *  体量同构档——nigra 6.7762→3.40 / multiplex 6.3528→3.20 / propinqua
 *  7.9258→3.95 同型），见模块头「丛高参考」 */
const VIEW_TARGET_Y = 0.95;
/** view 缺省距离（米）——**特写机位档消费**（1.88m 级盆栽小丛主体·Spec §7/§8 近景
 *  主消费档直读）：1.88m 丛 @4m ≈ ×2.13（moso 13.67 @25m ≈ ×1.83 / nigra
 *  6.78 @12m ≈ ×1.77 / multiplex 6.35 @12m ≈ ×1.89 / propinqua 7.93 @12m
 *  ≈ ×1.51 的体量同构缩放带外特写放大档——族内最小体量的近景主消费读向；
 *  012.3 教训「canopy 远景取证机位须按包围球体量校验」——1.9m 级矮丛取特写档；
 *  佛肚膨大节间/两段式续接细读 @4m 即半身视角丛身带〔畸形节间身份判读双承〕） */
const VIEW_DISTANCE = 4;

/** 组账扫描（恰 2 组：秆 0 / 卡 1——D15；单卡几何恒等 F5 ⇒ cards 单行读数即对账） */
const splitGroups = (geometry: THREE.BufferGeometry): { culm: number; card: number } => ({
  culm: (geometry.groups[0]?.count ?? 0) / 3,
  card: (geometry.groups[1]?.count ?? 0) / 3,
});

/** 句柄工厂：资源全封闭于闭包，句柄间零共享 */
export function createVentricosaHandle(deps: VentricosaStageDeps): VentricosaHandle {
  let group: THREE.Group | null = null;
  let source: InstanceSource | null = null;
  /** mount() 单丛的回退深度材质（fake build 不带字段时自建；unmount dispose） */
  let mountDepths: THREE.MeshDepthMaterial[] = [];
  /** 单卡排组与资源（mountCards 自建；unmount 逐一 dispose——source + 深度材质） */
  let cardsGroup: THREE.Group | null = null;
  let cardsSources: InstanceSource[] = [];
  let cardsPresets: string[] = [];
  let cardsDepths: THREE.MeshDepthMaterial[] = [];
  /** 当前单卡排间距（viewCards 机位复算用；unmount 归位缺省） */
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
  /** 构建函数（deps.build 注入位——测试 seam；缺省 ventricosa asset build 行为不变） */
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
      const depth = createVentricosaCardDepthMaterial(level);
      depths.push(depth);
      mesh.customDepthMaterial = depth;
    }
    return mesh;
  };

  return {
    mount(opts = {}) {
      this.unmount();
      source = buildAsset({ preset: opts.preset ?? 'default' }); // 缺省 = slot-0 锚点 morphSeed + default 单卡（散布链恒 default——位 3 单卡唯一）
      group = new THREE.Group();
      group.name = 'ventricosa-dev-stage';
      group.position.set(opts.x ?? 0, 0, opts.z ?? 0);
      group.add(makeClumpMesh(source, mountDepths));
      deps.scene.add(group);
    },
    mountCards(opts = {}) {
      this.unmount();
      cardsSpacing = opts.spacing ?? CARDS_DEFAULT_SPACING;
      cardsGroup = new THREE.Group();
      cardsGroup.name = 'ventricosa-dev-cards';
      // 单卡成员（位 3——族内首例）：presets 缺省 ['default'] 单行；单卡几何恒等 F5
      // （几何函数零 preset 参）⇒ 排内无跨卡色层对照位（记档非阻塞——色卡链差分
      // 帧消费面缺位，对照帧差分 = 纯时变/相位信号）
      const presets: VentricosaCardPresetId[] = opts.presets ? [...opts.presets] : ['default'];
      cardsPresets = presets;
      for (let i = 0; i < presets.length; i++) {
        const clump = buildAsset({ preset: presets[i]! });
        cardsSources.push(clump);
        const mesh = makeClumpMesh(clump, cardsDepths);
        mesh.position.x = (i - (presets.length - 1) / 2) * cardsSpacing; // 单卡 i=0 → x=0（居中排位——组位即丛位）
        cardsGroup.add(mesh);
      }
      deps.scene.add(cardsGroup);
    },
    mountWindDemo(count = 3) {
      this.unmount();
      windSource = buildAsset({ preset: 'default' }); // 一次锚点源（default 单卡）——同槽丛，形态逐位相同（相位差只在 aSeed）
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
      mesh.computeBoundingSphere(); // 覆盖全实例（几何球不含实例位移，不补则整排误剔除——散生排同款护栏）
      geometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1)); // 逐实例风相位（InstancedAssetPool 同款绑定方式）
      mesh.castShadow = true;
      // 卡影 SDF 裁切（同源单一真相）：源带消费之（归 disposeSource），fake build 不带
      // 字段才回退自建（进 windCardDepth 自持释放）
      const windSourceDepth = windSource.customDepthMaterial;
      if (windSourceDepth) {
        mesh.customDepthMaterial = windSourceDepth;
      } else {
        windCardDepth = createVentricosaCardDepthMaterial();
        mesh.customDepthMaterial = windCardDepth;
      }
      windGroup = new THREE.Group();
      windGroup.name = 'ventricosa-dev-wind';
      windGroup.add(mesh);
      deps.scene.add(windGroup);
    },
    mountSlots(opts = {}) {
      this.unmount();
      slotsSpacing = opts.spacing ?? SLOTS_DEFAULT_SPACING;
      slotsGroup = new THREE.Group();
      slotsGroup.name = 'ventricosa-dev-slots';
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
        console.warn(`[ventricosaStage] mountLevels: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
        return;
      }
      this.unmount();
      levelsSpacing = opts.spacing ?? LEVELS_DEFAULT_SPACING;
      levelsGroup = new THREE.Group();
      levelsGroup.name = 'ventricosa-dev-levels';
      const preset = opts.preset ?? 'default';
      for (let index = 0; index < LEVEL_ORDER.length; index++) {
        const level = LEVEL_ORDER[index]!;
        // 同槽同 seed 三档：档位是唯一变量（档间色/形连续可比的取证前提——四档同 rng 流
        // 4459 恒等、轮廓体量连续〔lod-spec〕：High 真节全结构恒 6643 / Mid 真节
        // 简化恒 2996 / Low 连续秆+梢团恒 952；canopy 独立工厂档恒 296 不进本面）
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
      for (const clump of cardsSources) disposeSource(clump); // 排内 source（几何+双材质）逐一释放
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
      // 目标高 = 整丛包络中点视心档（slot-0 实测包络 1.8828 中点 0.9414 → 0.95——见模块头「丛高参考」；丛未挂时回退原点）
      placeCamera(group?.position.x ?? 0, group?.position.z ?? 0, VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    viewCards(opts = {}) {
      // 目标 = 排中心：单卡 x=0 居中即组位（未挂时按原点回退）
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
        console.warn(`[ventricosaStage] viewSlot: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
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
        console.warn(`[ventricosaStage] viewLevel: 未知档位 ${String(level)}（high|mid|low）——no-op`);
        return;
      }
      const gx = levelsGroup?.position.x ?? 0;
      const gz = levelsGroup?.position.z ?? 0;
      placeCamera(gx + levelOffsetX(index), gz, VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    stats() {
      const sum = (list: { culmTriangles: number; cardTriangles: number }[]) => {
        let culm = 0;
        let card = 0;
        for (const item of list) {
          culm += item.culmTriangles;
          card += item.cardTriangles;
        }
        return { culm, card };
      };
      if (levelsSources.length > 0) {
        const levels: VentricosaLevelStats[] = levelsSources.map((clump, index) => {
          const split = splitGroups(clump.geometry);
          return { level: LEVEL_ORDER[index]!, culmTriangles: split.culm, cardTriangles: split.card };
        });
        // 顶层保持「总量」语义（三档合计）；不锁真实档位面数（LOD 数值归资产侧测试）
        const total = sum(levels);
        return { mounted: levelsGroup !== null, culmTriangles: total.culm, cardTriangles: total.card, levels };
      }
      if (slotsSources.length > 0) {
        const slots: VentricosaSlotStats[] = slotsSources.map((clump, slot) => {
          const split = splitGroups(clump.geometry);
          return { slot, culmTriangles: split.culm, cardTriangles: split.card };
        });
        // 顶层保持「总量」语义（8 丛合计）
        const total = sum(slots);
        return { mounted: slotsGroup !== null, culmTriangles: total.culm, cardTriangles: total.card, slots };
      }
      if (cardsSources.length > 0) {
        const cards: VentricosaCardModeStats[] = cardsSources.map((clump, i) => {
          const split = splitGroups(clump.geometry);
          return { preset: cardsPresets[i] ?? String(i), culmTriangles: split.culm, cardTriangles: split.card };
        });
        // 顶层保持「总量」语义（排合计）；preset 位 = 挂载序真实卡 id（单卡 'default'）
        const total = sum(cards);
        return { mounted: cardsGroup !== null, culmTriangles: total.culm, cardTriangles: total.card, cards };
      }
      const geometry = source?.geometry ?? windSource?.geometry;
      const split = geometry ? splitGroups(geometry) : { culm: 0, card: 0 };
      return {
        mounted: (group ?? windGroup) !== null,
        culmTriangles: split.culm,
        cardTriangles: split.card,
      };
    },
    dispose() {
      this.unmount();
    },
  };
}
