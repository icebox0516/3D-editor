/**
 * runtime/procedural/tree/moso/mosoStage —— window.__moso DEV 出图面
 * （T030.1 Step 3c；miscanthusStage 同构复制——**竹族首成员 + 竹形态轴首证**
 * 〔独秆中空有节 + 节间定长曲线 + 梢部二分枝枝盘 + 披针叶簇 + 丛单元组装场
 * 五轴；毛竹 *Phyllostachys edulis*，禾本科竹亚科刚竹属大型常绿散生竹〕的
 * 出图语义：方法零新面〔先例同构复制〕，数值面换毛竹实数 + **bamboo family
 * 首例 Stage**〔registry 单源表第 48 行的 DEV 载体——T032 表驱动装配零新增
 * 装配代码〕）。**canopy 表示 = 独立工厂通道首例**（buildMosoCanopyGeometry
 * 秆线管 + 整丛叶幕壳 180 恒值——竹族丛内合并预算关键位，非 BroadleafCanopy
 * 通道；Runtime 接线 = speciesRegistry 行 independentCanopy + CanopySourceCache
 * 分流，见两文件）——本 Stage 不触表示链（DEV 出图面只挂构建档）。
 *
 * 职责：slot-0 锚点丛的构建+挂载+转台+取景句柄工厂——build({ preset })（缺省
 * morphSeed 即锚点；**preset 双卡透传**——几何恒等色层路由〔F5：default 常态
 * 混龄竹林相 ∥ powder 新竹白粉观秆变体——零几何差分，对照帧即色层判读〕）
 * → Mesh 挂独立 Group 直挂渲染 scene（contentGroup 兄弟——天然不参与拾取/
 * 大纲/撤销栈，沿 T003.2 散布 root 的 D5 先例）；连续渲染模式下转台 = 自有
 * rAF 每帧转 group；view() 定距/方位/仰角取景（球坐标口径 = shadow-visual-
 * sop §3：主方位 az35 / 逆光 az215–275 / 侧方位 az110–125，缺省 **25m/35°/8°
 * = M25 机位档消费**——13.8m 级大型丛主体〔树级体量档：slot-0 锚 ≈13.8m 涌现
 * ×~1.8 ≈ M25；N12 近距档 @12m < 丛高不适主体帧，竹秆细读归近帧协议〕）。
 * **mountCards 双卡并排位**（Step 4 双卡验收载体——同 seed 同骨架对照：
 * default ∥ powder）：同槽同 seed 两卡沿 X 一字排开（A x=−0.5s default 左
 * 〔常态混龄竹林丛——青绿秆基调 + per-culm 龄相色抖动绿→绿黄〕→ B x=+0.5s
 * powder 右〔新竹白粉观秆丛——幼端集中白粉灰调提亮端〕）；**双卡几何恒等**
 * （F5——几何函数零 preset 参；3635 rng draw 恒等 8 槽 × 四档双卡真流实测）
 * ⇒ 对照帧差分 = 纯色层信号（coverage 双帧差分口径的天然载体）。
 * mountWindDemo(count) 风动验收载体——build() 一次锚点源（default 卡）→
 * InstancedMesh ×N 间距 8m 一排，桶几何挂 aSeed InstancedBufferAttribute
 * （值各异 → 同槽丛不同相位摆动，D19.7；**两尺度二分**：秆级低频大挠度
 * 悬臂 0.085m×0.31Hz 梢段集中 + 叶簇高频细颤 ≤5mm×19-25rad/s——裁定 9 的
 * 活体观察位）+ customDepthMaterial（源带 source.customDepthMaterial 同源
 * 消费 = SOP §1.4「DEV 同源」；fake build 不带字段时回退自建
 * createMosoCardDepthMaterial）+ castShadow；freezeTime/unfreezeTime 转调
 * 注入的 time deps（锚点取证冻结风相位）。
 * mountSlots 8 槽批量出图面（preset 可选缺省 default——散布背景主用例同相）
 * 4×2 行主序网格（间距缺省 8m——展开槽冠幅最大 ≈6.76m〔proceduralProfile
 * 实测带 w 6.048–6.757〕防交叠余量 ≈1.2m）；mountLevels 档位强制出图面
 * （preset 可选同缺省）——三构建档沿 X 一字排开（high 左 / mid 中 / low 右
 * ；**canopy 独立工厂档不进 mountLevels**——表示链非构建档，Runtime 通道
 * 归 CanopySourceCache，DEV 出图归后续表示取证）；转台旋转目标 = 当前挂载
 * 的主组（单丛 / cards / slots / levels；风动排不转——平排观察语义）。
 * deps.build 注入位 = 测试 seam（缺省 moso asset build，产品路径不变）。
 * 边界：DEV 专用（组合根 bootstrap import.meta.env.DEV 守卫挂
 * window.__moso〔T032 表驱动装配——speciesRegistry 行 stage 工厂派生〕，
 * 生产零痕迹）；资源所有权归本句柄——unmount/dispose 摘自己的 group 并
 * dispose source 资源（geometry/material〔culm+canopy 双件〕/
 * customDepthMaterial）与自建回退深度材质 / InstancedMesh 实例缓冲（build
 * 契约每次调用 new 全部资源，绝无缓存共享误拆——双卡两份 source 逐一释放；
 * 深度材质两路对账：源带的归 disposeSource、fake build 不带字段时回退自建
 * 的进自持数组释放）；rAF 成对取消、unmount/dispose 幂等；time deps 未注入
 * 时 freeze/unfreeze 为 no-op。
 * 丛高参考（机位 target y 基准——**3a 探针实测带〔2026-11-09，经 asset 入口
 * build 全链——asset 模块头账目〕+ 3c 实测复核〔Step 3c 探针：slot-0 包络
 * maxY 13.6701 / 主秆弧高 13.8023——弧长-垂直高差 0.13m 弯垂读向内含〕）**：
 * 毛竹 slot-0 锚 ≈ **13.67m 包络高**（5 秆最高者顶点——8 槽实测带 h 11.247–
 * 15.333，对 profile slot-0 heightDomain [11, 14] 域涌现）/ 冠幅 ≈6.0–6.8m
 * （clumpRadius 2.2 散布圆域 + branchReach 冠沿 + 卡外伸共构——
 * proceduralProfile 实测带 w 6.048–6.757）；**竹丛剪影**（体量 = 下段裸秆带
 * 0.36–0.46×h 竖线列 + 上段枝盘叶簇冠带 ~0.54–0.64×h 披垂层——二段式连续
 * 竖读向）→ 视心取 **6.85**（**整丛包络中点口径**：slot-0 实测包络 13.6701
 * 中点 6.835 → 0.05 步进近取——herb 族步进中点值近取法同档〔iris 0.4458→
 * 0.20 / hem 1.153→0.60 / misc 1.573→0.80 的体量同构放大档〕；**任务书候选
 * ≈6m〔12.5m 锚中点〕未采纳——预估是候选非约束，按实测涌现包络修正记档**
 * 〔miscanthus「任务书候选 ≈0.55 实测 0.80」同型对位——锚 12.5 为 profile
 * 域中值、实测 13.67 为 slot-0 涌现，中点据后者取〕；**材质树高锚 12.5m 单源
 * 对账**（MOSO_TREE_HEIGHT = MOSO_SLOT0_PROFILE.heightDomain 域中值直读——
 * 3b 模块头同源红线；实测包络 13.67 偏差 +9.4%〔主秆弧高 13.80 +10.4%〕越出
 * 2% 带——锚同步轮记档上报〔miscanthus +4.9% 谱系续点；域中值锚语义 = 8 槽
 * 全典型带代表锚非单槽锚；不改代码不回调——裁定权在主代理，回调位 =
 * MOSO_WIND_H_SCALE 派生行 + MOSO_LEAF_SHADE 冠带门行，记档归 Step 4 判读
 * 输入〕〕）。
 * stats 锚点实数 = slot-0 High default 组合：总面 7070（秆组 = 5×[管 720 +
 * 顶帽 6 + 节环 12×盘]，盘 [38,32,32,35,35] 涌现 + 卡组 = 5×8×盘/2×2
 * ——meta triangleCount 同源）；Mid ≈3721–3769 / Low 恒 800（连续管 144
 * ×5 + 梢团 16×5）；canopy 独立档恒 180（不进本 Stage 构建档账目）。
 * 排距/机位档（随冠幅取距——防交叠档）：CARDS 8（slot-0 冠幅 ≈6.3 防交叠
 * 余量 ≈1.7m）/ viewCards 16（双卡横向总跨 = 8+6.3 ≈ 14.3m，16m 上取留边
 * ——「distance ≈ 实宽上取留边」口径，单丛基线恒 M25）/ SLOTS 8（展开槽
 * 冠幅最大 ≈6.76 防交叠余量 ≈1.2m）/ viewSlots 32（4×2×8m 网格含冠幅实宽
 * ≈3×8+6.8 ≈ 30.8m——32m 留边全入画可辨）/ LEVELS 8 / viewLevels 24
 * （三丛跨 = 2×8+6.3 ≈ 22.3m——24m 上取留边）/ WIND_DEMO 8。
 * 取证机位能力缺口评估（3c 记档，归 Step 4 判读输入）：**节间分段感判读位**
 * ——真节几何（High 分节秆 + 节环 collar）@M25 中距 = 秆身竖线 + 节律暗带
 * （材质环带 1px 暗线）弱可辨档；节间分段 / 节环两道环 / 白粉统计的细读归
 * N12 近帧（12m @13.8m 丛 = 仰视秆身带拍——竹径「观秆」语境机位）；
 * **披针叶簇卡判读位**——0.30–0.40m 卡 @M25 ≈ 42–56px 中卡可辨（簇状披垂
 * 面团块读向）；单叶 1.4–1.8cm 细线 @M25 亚像素（亚像素退化门中距收敛
 * ——「簇状披垂面非单叶解析」机制位，3b ⑦）；单叶细读归近帧；**裸秆带
 * 竖线读向**——枝下高段 0.36–0.46×h〔4.9–6.4m〕裸秆列 @M25 竖线剪影身份
 * 承载（5 秆散布列 + 秆色龄相混置的远读混相）；**冠带绿覆盖量化位**——
 * 冠带〔枝盘叶簇主带〕绿像素覆盖 + 行带剖面（冠带 ⊂ 植株上段 ~0.4×h 以上
 * 行带，下段裸秆带绿覆盖趋零——二段式株型的行带验证；coverage-moso.mjs
 * 承载——miscanthus 工具结构件派生）；**双卡色层差分位**——default ∥
 * powder 双帧差分 = 白粉提亮层净信号（幼端集中 pow 1.8 × amp 0.58——双卡
 * 几何恒等的结构性保证）；**竹径/竹林语境横照位**——列植间距 4–6m 起步锚
 * 的多丛横照归 Step 4（身份判定含竹林背景/竹径语境横照——本 Stage 单丛/槽
 * 阵出图供逐丛判读）。
 */
import * as THREE from 'three';
import { build, meta } from '../../assets/asset_bamboo_moso.asset';
import { morphSeedOf } from '../../../../domain/assets';
import type { ProceduralLevel } from '../../../../domain/assets';
import type { ProceduralBuild } from '../../types';
import { createMosoCardDepthMaterial } from './mosoMaterials';
import type { MosoCardPresetId } from './mosoShapeProfile';
import type { InstanceSource } from '../../../instancing/InstancedAssetPool';

/** 取景依赖：主相机 + 轨道控制目标（结构类型——bootstrap 注入 renderer 实件，测试可注桩） */
export interface MosoStageDeps {
  /** 挂载目标（渲染 scene；scene 兄弟组不参与拾取——D5） */
  scene: THREE.Object3D;
  camera?: { position: THREE.Vector3 };
  controls?: { target: THREE.Vector3; update(): void };
  /** uTime 时钟控制（结构类型——bootstrap 注入 Renderer.uTime；锚点取证冻结风相位） */
  time?: { freeze(): void; unfreeze(): void };
  /** 构建函数注入位（缺省 = moso asset build；测试注桩 fake build——preset/level 透传断言
   *  不依赖真实路由落地时序；产品路径 bootstrap 不传，行为不变） */
  build?: ProceduralBuild;
}

/** mountSlots 模式逐槽账目（slot 序号 + 秆组/卡组三角——结构计数类跨槽恒等的读数面） */
export interface MosoSlotStats {
  slot: number;
  /** 秆组三角（组 0——管 + 节环 + 顶帽） */
  culmTriangles: number;
  /** 卡组三角（组 1——叶簇聚合卡 / Low 梢团卡） */
  cardTriangles: number;
}

/** mountLevels 模式逐档账目（LOD 档位 + 秆组/卡组三角——档间可比的取证面） */
export interface MosoLevelStats {
  level: ProceduralLevel;
  culmTriangles: number;
  cardTriangles: number;
}

/** mountCards 模式逐卡账目（卡位 + 秆组/卡组三角——双卡几何恒等的读数面） */
export interface MosoCardModeStats {
  preset: string;
  culmTriangles: number;
  cardTriangles: number;
}

/** window.__moso 句柄（类型在 runtime，bootstrap 经表驱动 Record 槽挂载） */
export interface MosoHandle {
  /** 构建锚点丛并挂载（已挂则先摘再建——同位重建）；x/z 为落点（缺省原点）；preset =
   *  双卡卡位（缺省 'default' 常态混龄竹林相身份卡〔散布链恒 default〕；'powder'
   *  新竹白粉观秆变体〔色层路由——几何与 default 逐位恒等，F5〕） */
  mount(opts?: { x?: number; z?: number; preset?: MosoCardPresetId }): void;
  /** 双卡并排挂载（Step 4 双卡验收载体）：同槽同 seed 双卡沿 X 一字排开（i−0.5×
   *  spacing——A 左 default / B 右 powder）；spacing 缺省 8m（slot-0 冠幅 ≈6.3m
   *  防交叠）；presets 可选覆写卡序（缺省双卡序）；与 mount/mountWindDemo/
   *  mountSlots 互斥（先 unmount 再建）；每 Mesh castShadow + customDepthMaterial
   *  （与 mount 单丛同待遇） */
  mountCards(opts?: { spacing?: number; presets?: readonly MosoCardPresetId[] }): void;
  /** 风动演示：build() 一次锚点源（default 卡）→ InstancedMesh ×N（缺省 3）间距 8m
   *  一排挂 scene 兄弟组；桶几何挂 aSeed 各异（≥2 棵同槽丛不同相位摆动的验收载体
   *  ——**两尺度二分**：秆级低频大挠度悬臂 0.085m 顶 × 0.31Hz 梢段集中门控 +
   *  叶簇高频细颤 ≤5mm × 19-25rad/s per-card hash 变奏〔裁定 9 的活体观察位〕）；
   *  已挂先摘再建 */
  mountWindDemo(count?: number): void;
  /** 8 槽批量挂载（批量出图面）：slot i ∈ 0..7 各 build({seed: morphSeedOf(id,i), preset})
   *  独立 Mesh（跨槽几何各异——InstancedMesh 不适用）挂一个 'moso-dev-slots' 组直挂
   *  scene 兄弟层；4×2 行主序网格（slot 0–3 前排 z=0、slot 4–7 后排 z=+spacing；
   *  x=(i%4−1.5)×spacing）；spacing 缺省 8m（展开槽冠幅最大 ≈6.76m 防交叠）；
   *  preset 缺省 'default'（散布背景主用例同相——竹林/竹径散布恒 default）；
   *  与 mount/mountCards/mountWindDemo 互斥（先 unmount 再建） */
  mountSlots(opts?: { spacing?: number; preset?: MosoCardPresetId }): void;
  /** 档位强制挂载（档间取证面）：指定槽（缺省 0；越界 warn + no-op）三构建档沿 X
   *  一字排开——high 左（−spacing）/ mid 中（0）/ low 右（+spacing），spacing 缺省 8m；
   *  每档 build({seed: morphSeedOf(id, slot), level, preset}) 独立 Mesh（castShadow）+
   *  逐档深度材质同源消费 source.customDepthMaterial（level 已档位匹配；fake build
   *  不带字段回退自建 createMosoCardDepthMaterial(level)）；preset 缺省 'default'；
   *  canopy 独立工厂档不进本面（表示链非构建档）；与 mount/mountCards/mountWindDemo/
   *  mountSlots 互斥（先 unmount 再建） */
  mountLevels(opts?: { slot?: number; spacing?: number; preset?: MosoCardPresetId }): void;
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
  /** 固定机位取景：distance 米（缺省 25 = **M25 机位档消费**——13.8m 级大型丛主体
   *  〔树级体量档：slot-0 锚 13.8m ×~1.8〕；M25 = 统一基线帧参数 25m/35°/8° 的
   *  Step 3c 像素量化主位）/ azimuthDeg 方位（缺省 35）/ elevationDeg 仰角（缺省 8，水平为 0） */
  view(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 双卡排中心机位：目标 = 组位（双卡 −0.5s/+0.5s 的几何中心即组位）视心高 6.85；
   *  缺省 distance 16 / azimuth 35 / elevation 8——双卡横向总跨 = 8+6.3 ≈ 14.3m
   *  （「distance ≈ 实宽上取留边」口径——对照帧适配档，单丛基线恒 M25） */
  viewCards(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 8 槽全景固定机位：目标 = 网格中心（组位 + (0, 0, spacing/2)）；缺省 distance
   *  32 / azimuth 35 / elevation 16——4×2×8m 网格含冠幅实宽 ≈30.8m，32m 留边全入画可辨 */
  viewSlots(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单槽特写机位：球坐标绕该槽丛位（复用 view 公式，目标 = 该槽 x/z、视心高 6.85）；
   *  缺省 distance 25 / azimuth 35 / elevation 8（同 view = M25 档）；slot 越界（<0
   *  或 >7）warn + no-op */
  viewSlot(slot: number, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 三丛全景固定机位：目标 = 排中心（组位，三丛 −s/0/+s 几何中心即组位）视心高 6.85；
   *  缺省 distance 24 / azimuth 35 / elevation 16——三丛一字排横向总跨 = 2×8+6.3 ≈
   *  22.3m，24m 上取留边 */
  viewLevels(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单档特写机位（viewSlot 的档位版）：球坐标绕该档丛位（复用 view 公式，目标 = 该档
   *  x/z、视心高 6.85）；缺省 distance 25 / azimuth 35 / elevation 8（M25 档）；
   *  level 非 high|mid|low 时 warn + no-op */
  viewLevel(level: ProceduralLevel, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 账目：挂载态 + 面数（秆组 0 + 卡组 1——moso 恰 2 组口径；顶层恒「总量」语义，
   *  cards 模式 = 双卡合计、slots 模式 = 8 丛合计、levels 模式 = 三档合计；
   *  **双卡几何恒等**（F5）⇒ cards 模式两行逐位同值即双卡对账读数） */
  stats(): {
    mounted: boolean;
    culmTriangles: number;
    cardTriangles: number;
    /** mountCards 模式逐卡账目（2 项序 A/B；其余模式 = undefined） */
    cards?: MosoCardModeStats[];
    /** mountSlots 模式逐槽账目（8 项；其余模式 = undefined） */
    slots?: MosoSlotStats[];
    /** mountLevels 模式逐档账目（3 项序 high/mid/low；其余模式 = undefined——不锁真实
     *  档位面数，档间数值由 LOD 测试覆盖） */
    levels?: MosoLevelStats[];
  };
  /** 终结：unmount + 停转台（幂等；window 槽摘除由组合根负责） */
  dispose(): void;
}

/** 风动演示 aSeed 值（前 3 实例固定各异；超出走黄金角序列续接，任意 count 互异） */
const WIND_DEMO_SEEDS = [0.13, 0.41, 0.87];
/** 风动演示实例间距（米）——同槽丛一排摆动差异的观察距离（slot-0 冠幅 ≈6.3m 防交叠余量 ≈1.7m） */
const WIND_DEMO_SPACING = 8;
/** 形态族槽位数（meta.shapeFamily.size = 8——常量镜像，避免仅取整数为 import 整个 meta 类型面） */
const SLOT_COUNT = 8;
/** slots 网格列数（4×2 行主序：slot 0–3 前排、slot 4–7 后排） */
const SLOT_COLUMNS = 4;
/** slots 缺省间距（米）——展开槽冠幅最大 ≈6.76m（8 槽实测带 w 6.048–6.757——Step 3a
 *  探针 2026-11-09），8m 留 ≈1.2m 防交叠（体量最大端随冠幅取距；网格机位与网格几何绑定） */
const SLOTS_DEFAULT_SPACING = 8;
/** LOD 三构建档排布与账目序（mountLevels：high 左 / mid 中 / low 右；canopy 独立工厂档不进） */
const LEVEL_ORDER: ProceduralLevel[] = ['high', 'mid', 'low'];
/** levels 缺省间距（米）——沿用 SLOTS_DEFAULT_SPACING 防交叠依据（展开槽冠幅最大 ≈6.76m） */
const LEVELS_DEFAULT_SPACING = SLOTS_DEFAULT_SPACING;
/** viewLevels 缺省距离（米）——三丛横向总跨 = 2×8 + 6.3 ≈ 22.3m，35° 斜视横向投影 ≈18.3m
 *  「distance ≈ 实宽投影」口径上取 24m 留边 */
const LEVELS_VIEW_DISTANCE = 24;
/** 双卡排缺省间距（米）——双卡并排对照：slot-0 冠幅 ≈6.3（双卡同骨架共享——F5 几何
 *  恒等），8m 留 ≈1.7m 防交叠（双卡同骨架不同色层，对照判读清晰间隔——随冠幅取距） */
const CARDS_DEFAULT_SPACING = 8;
/** viewCards 缺省距离（米）——双卡横向总跨 = 8 + 6.3 ≈ 14.3m，16m 上取留边（对照帧
 *  适配档「distance ≈ 实宽上取」口径——单丛基线恒 M25 不复用） */
const CARDS_VIEW_DISTANCE = 16;
/** viewSlots 缺省距离（米）——4×2×8m 网格含冠幅实宽 = 3×8 + 6.8 ≈ 30.8m，32m 留边
 *  全入画可辨（随冠幅取距档） */
const SLOTS_VIEW_DISTANCE = 32;
/** 取景视心高（米）——**整丛包络中点口径**（竹丛二段式剪影：下段裸秆竖线列 + 上段
 *  枝盘披垂冠带的连续竖读向）：slot-0 实测包络 13.6701m〔3c 探针——minY 恒 0〕
 *  中点 6.835 → 0.05 步进近取 **6.85**（herb 族步进中点值近取法的体量同构放大档）；
 *  **任务书候选 ≈6〔12.5m 锚中点〕未采纳——预估是候选非约束，按实测涌现包络修正
 *  记档**（12.5 锚中点 6.25 vs 实测包络中点 6.84，取实测端），见模块头「丛高参考」 */
const VIEW_TARGET_Y = 6.85;
/** view 缺省距离（米）——**M25 机位档消费**（13.8m 级大型丛主体·树级体量档）：
 *  M25 = 统一基线帧参数（25m/35°/8°——shadow-visual-sop §3）的像素量化主位
 *  （slot-0 锚 13.8 @25m ≈ 1.8×；竹秆/节间细读归 N12 近帧〔12m 仰视秆身带〕） */
const VIEW_DISTANCE = 25;

/** 组账扫描（恰 2 组：秆 0 / 卡 1——D15；双卡几何恒等 F5 ⇒ cards 两行同值即对账） */
const splitGroups = (geometry: THREE.BufferGeometry): { culm: number; card: number } => ({
  culm: (geometry.groups[0]?.count ?? 0) / 3,
  card: (geometry.groups[1]?.count ?? 0) / 3,
});

/** 句柄工厂：资源全封闭于闭包，句柄间零共享 */
export function createMosoHandle(deps: MosoStageDeps): MosoHandle {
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
  /** 构建函数（deps.build 注入位——测试 seam；缺省 moso asset build 行为不变） */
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
      const depth = createMosoCardDepthMaterial(level);
      depths.push(depth);
      mesh.customDepthMaterial = depth;
    }
    return mesh;
  };

  return {
    mount(opts = {}) {
      this.unmount();
      source = buildAsset({ preset: opts.preset ?? 'default' }); // 缺省 = slot-0 锚点 morphSeed + default 常态混龄竹林相身份卡（散布链恒 default）
      group = new THREE.Group();
      group.name = 'moso-dev-stage';
      group.position.set(opts.x ?? 0, 0, opts.z ?? 0);
      group.add(makeClumpMesh(source, mountDepths));
      deps.scene.add(group);
    },
    mountCards(opts = {}) {
      this.unmount();
      cardsSpacing = opts.spacing ?? CARDS_DEFAULT_SPACING;
      cardsGroup = new THREE.Group();
      cardsGroup.name = 'moso-dev-cards';
      // 双卡同 seed 同骨架（F5 几何恒等——3635 rng draw 恒等的结构性保证）：只差色层
      // 路由（culm 龄相 lerp 端 + 白粉统计幅度——3b preset 维纯材质路由）；A default
      // 常态混龄（青绿秆基调 + per-culm 龄相绿→绿黄） / B powder 新竹白粉（幼端集中
      // 提亮 culmPowder #aebfaa——观秆变体端）；对照帧差分 = 纯色层净信号
      const presets: MosoCardPresetId[] = opts.presets ? [...opts.presets] : ['default', 'powder'];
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
      mesh.computeBoundingSphere(); // 覆盖全实例（几何球不含实例位移，不补则整排误剔除——大型丛排尤须）
      geometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1)); // 逐实例风相位（InstancedAssetPool 同款绑定方式）
      mesh.castShadow = true;
      // 卡影 SDF 裁切（同源单一真相）：源带消费之（归 disposeSource），fake build 不带
      // 字段才回退自建（进 windCardDepth 自持释放）
      const windSourceDepth = windSource.customDepthMaterial;
      if (windSourceDepth) {
        mesh.customDepthMaterial = windSourceDepth;
      } else {
        windCardDepth = createMosoCardDepthMaterial();
        mesh.customDepthMaterial = windCardDepth;
      }
      windGroup = new THREE.Group();
      windGroup.name = 'moso-dev-wind';
      windGroup.add(mesh);
      deps.scene.add(windGroup);
    },
    mountSlots(opts = {}) {
      this.unmount();
      slotsSpacing = opts.spacing ?? SLOTS_DEFAULT_SPACING;
      slotsGroup = new THREE.Group();
      slotsGroup.name = 'moso-dev-slots';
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
        console.warn(`[mosoStage] mountLevels: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
        return;
      }
      this.unmount();
      levelsSpacing = opts.spacing ?? LEVELS_DEFAULT_SPACING;
      levelsGroup = new THREE.Group();
      levelsGroup.name = 'moso-dev-levels';
      const preset = opts.preset ?? 'default';
      for (let index = 0; index < LEVEL_ORDER.length; index++) {
        const level = LEVEL_ORDER[index]!;
        // 同槽同 seed 三档：档位是唯一变量（档间色/形连续可比的取证前提——四档同 rng 流
        // 3635 恒等、轮廓体量连续〔lod-spec〕：High 真节全结构 7070 / Mid 真节简化
        // 3721–3769 / Low 连续秆+梢团 800；canopy 独立工厂档不进本面）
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
      // 目标高 = 整丛包络中点视心档（slot-0 实测包络 13.6701 中点 6.835 → 6.85——任务书候选 6 按实测修正，见模块头「丛高参考」；丛未挂时回退原点）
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
        console.warn(`[mosoStage] viewSlot: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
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
        console.warn(`[mosoStage] viewLevel: 未知档位 ${String(level)}（high|mid|low）——no-op`);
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
        const levels: MosoLevelStats[] = levelsSources.map((clump, index) => {
          const split = splitGroups(clump.geometry);
          return { level: LEVEL_ORDER[index]!, culmTriangles: split.culm, cardTriangles: split.card };
        });
        // 顶层保持「总量」语义（三档合计）；不锁真实档位面数（LOD 数值归资产侧测试）
        const total = sum(levels);
        return { mounted: levelsGroup !== null, culmTriangles: total.culm, cardTriangles: total.card, levels };
      }
      if (slotsSources.length > 0) {
        const slots: MosoSlotStats[] = slotsSources.map((clump, slot) => {
          const split = splitGroups(clump.geometry);
          return { slot, culmTriangles: split.culm, cardTriangles: split.card };
        });
        // 顶层保持「总量」语义（8 丛合计）
        const total = sum(slots);
        return { mounted: slotsGroup !== null, culmTriangles: total.culm, cardTriangles: total.card, slots };
      }
      if (cardsSources.length > 0) {
        const cards: MosoCardModeStats[] = cardsSources.map((clump, i) => {
          const split = splitGroups(clump.geometry);
          return { preset: cardsPresets[i] ?? String(i), culmTriangles: split.culm, cardTriangles: split.card };
        });
        // 顶层保持「总量」语义（双卡合计）；preset 位 = 挂载序 A/B 的真实卡 id（default/powder）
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
