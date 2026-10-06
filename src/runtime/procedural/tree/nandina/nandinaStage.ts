/**
 * runtime/procedural/tree/nandina/nandinaStage —— window.__nandina
 * DEV 出图面（T014.4 Step 3c；viburnumStage 同构复制——**灌木族第四成员 Stage 实例**
 * 〔cane 型疏朗丛 + 双卡（default 常绿深绿疏朗丛 ∥ autumn 秋冬红叶+红果同窗
 * 〔presetSplitsGeometry 结构级分源——果卡线开线首例〕）的出图语义**：方法零新面，
 * 数值面换南天竹实数 + **shrub family 第四例 Stage〔taxonomy 3→4 第四消费者的 DEV
 * 载体〕+ 机位档 **M8 回归第四例**（1–2m 体量 @8m ≈ euonymus 同档——任务书裁定 8；
 * 014.3 viburnum 体量分化 M25 后族内 M8/M25 双档的 M8 端第四数据点）**）。
 *
 * 职责：slot-0 锚点丛的构建+挂载+转台+取景句柄工厂——build({ preset })（缺省
 * morphSeed 即锚点；**preset 双卡透传**——几何路由两卡源（autumn 结构级分源：
 * 末级顶位簇候选末位 → 顶生拱垂果序卡；default 归一全复叶卡）、冠卡材质双卡尾参
 * 〔autumn 双域全配方 + 绿→红紫键控场〕）→ Mesh 挂**独立 Group 直挂渲染
 * scene**（contentGroup 兄弟——天然不参与拾取/大纲/撤销栈，沿 T003.2 散布 root
 * 的 D5 先例）；连续渲染模式下转台 = 自有 rAF 每帧转 group；view() 定距/方位/仰角
 * 取景（写主相机 + controls.target——球坐标口径与家族 Stage 同款 = docs/
 * procedural-assets/shadow-visual-sop.md §3：主方位 az35 / 逆光 az215–275 / 侧方
 * 位 az110–125，缺省 **8m/35°/8° = M8 机位**〔1.335m 主体 @8m 与 1.127m 冬青卫矛
 * @8m 的体量视角比同档（8/1.335 ≈ 6.0 vs 8/1.127 ≈ 7.1——族内 M8 档〔近消费位
 * 石景配植/庭院造型/色带〕第四数据点；vs 族内 M25 档 viburnum 25/4.627 ≈ 5.4〕；
 * 包围球 ≈0.95m 核验通过（012.3 culled 教训——M8 近机位无 cull 风险，远景 canopy
 * 帧机位按屏高比另核）。**mountCards 双卡并排位**（Step 4 双卡验收载体——同 seed
 * 同骨架对照：default ∥ autumn）：同槽同 seed 两卡沿 X 一字排开（A x=−0.5s
 * default 左〔常绿深绿疏朗丛身份卡〕→ B x=+0.5s autumn 右〔秋冬红叶红果同窗卡〕
 * ——n=2 居中序 (i−(n−1)/2)·s，排中心 = 组位恒真）：同 seed 同骨架（双卡 rng 恒等
 * 4356——骨架/簇位生成不读 preset + 卡内容分源只进消费后映射的结构性保证；
 * default 全复叶卡人口 vs autumn 复叶 + 顶生果序卡混布人口独源——卡间骨架一致性
 * 判读的对照前提；**冠变干不变**：两卡干/皮相同渲）；viewCards 排中心机位（目标
 * = 组位，视心高同 VIEW_TARGET_Y）。mountWindDemo(count) 风动验收载体——build()
 * 一次锚点源（default 卡）→ InstancedMesh ×N 间距 3m 一排，桶几何挂 aSeed
 * InstancedBufferAttribute（值各异 → 同槽丛不同相位摆动，D19.7）+
 * customDepthMaterial（build 产物自带 source.customDepthMaterial 同源消费 =
 * SOP §1.4「DEV 同源」；fake build 注入不带字段时才回退自建
 * createNandinaCanopyDepthMaterial，见边界段）+ castShadow；
 * freezeTime/unfreezeTime 转调注入的 time deps（锚点取证冻结风相位）。
 * mountSlots 8 槽批量出图面（preset 可选缺省 default——散布背景主用例同相）
 * 4×2 行主序网格（间距缺省 3m——展开槽冠幅最大 ≈1.65m 防交叠〔proceduralProfile
 * 实测带 w 1.22–1.65 双卡合读，**3c 裁定 A 两轮校准后**〕）；mountLevels
 * 档位强制出图面（preset 可选同缺省）——三档沿 X 一字排开（high 左 / mid 中 /
 * low 右；**Low 双卡几何逐位恒等**——壳卡两卡同 default + autumn 远读红冠身份由
 * 3b 叶色键控承载〔pittosporum blossom 同款先例记档〕）；转台旋转目标 = 当前挂载
 * 的主组（单丛 / cards / slots / levels；风动排不转——平排观察语义不变）。
 * deps.build 注入位 = 测试 seam（缺省 nandina asset build，产品路径不变）。
 * 边界：DEV 专用（组合根 bootstrap import.meta.env.DEV 守卫挂 window.__nandina，
 *      生产零痕迹）；资源所有权归本句柄——unmount/dispose 摘自己的 group 并 dispose
 *      source 资源（geometry/material/customDepthMaterial）与自建回退深度材质/
 *      InstancedMesh 实例缓冲（build 契约每次 new 全部资源，绝无缓存共享误拆——
 *      双卡两份 source 逐一释放；深度材质两路对账：源带的归 disposeSource、fake
 *      build 不带字段时回退自建的进自持数组释放）；rAF 成对取消、unmount/dispose
 *      幂等；time deps 未注入时 freeze/unfreeze 为 no-op。
 * 丛高参考（机位 target y 基准——**3c 裁定 A 两轮校准后探针实测 2026-10-06**）：
 *      南天竹 slot-0 锚 ≈**1.335m** 高（default/autumn 同值——骨架 rng 恒等同源；
 *      对 profile slot-0 heightDomain [1.32, 0.16] 域中值锚 1.4 偏差 −4.3% ⊂ ±10%
 *      宽带），冠幅 XZ ≈1.307（双卡同值读数——果序 1:1 置换守恒；8 槽带 h
 *      1.14–2.13 / w 1.22–1.65，**w/h 0.76–1.11 两轮校准终值带**〔原 0.92–1.34
 *      ——3c 裁定 A：卡上倾内收 + 大卡外伸 cap 0.11 + 干姿收紧；slot-0 锚 0.98
 *      仍越 ≤0.85 目标的差距记档归 Step 4，见 nandinaGeometry 模块头涌现宽物理轴
 *      记档〕）——**上部叶冠 + 下部裸茎二段剪影**（首过渡 ts 0.42 高位 + L1 挂点
 *      Y 0.39–0.54 + 密生地板 0.18 低端——cane 下部裸茎带 ≈ 干下 40%+）→ 视心
 *      取 **0.85**（**上部叶冠带口径**：簇心 Y 域 [0.48, 1.29] 均值 0.83 / 复叶卡
 *      Y 均值 0.82 → 0.05 步进上取整——vs 丛心中点 clumpCenterHeight 0.56 ×
 *      1.335 ≈ 0.75：二段剪影的视觉重心在叶冠带不在几何中点，取叶冠带口径记档；
 *      vs euonymus 0.55 / pittosporum 0.75 / viburnum 2.15——M8 小体量 +
 *      裸茎二段剪影端）；**材质树高锚 1.40 预定直读无独立锚值**（nandinaMaterials
 *      锚同步轮口径 = profile slot-0 heightDomain [1.32, 0.16] 域中值直读；3c
 *      探针实测 1.335 偏差 −4.6% ⊂ ±10% 宽带〔euonymus/pittosporum/viburnum
 *      灌木涌现带同款记档〕，**越带报回主代理不自行调带**）；stats 锚点实数 =
 *      slot-0 High default 组 0 皮 1116 / 复叶卡 79×2 = 158（triangleCount 1274
 *      = 1116 + 158——皮恒等拓扑跨槽跨卡源）；autumn 卡组 = 复叶 75×2 + 果序卡
 *      4×2 = 158（对账不变量：79 = 75 + 4——果序置换复叶 1:1 零减载守恒）。
 * 排距/机位档（随冠幅取距——族内同式防交叠档）：CARDS 3m（冠幅 ≈1.31 防交叠
 *      余量 ≈1.69m）/ viewCards 5（双卡横向总跨 = 1×3 + 1.31 ≈ 4.3m，「distance ≈
 *      实宽上取留边」口径——双卡对照帧适配档〔单丛基线恒 M8〕）/ SLOTS 3m（展开槽
 *      冠幅最大 ≈1.65）/ viewSlots 11（4×2×3m 网格含冠幅实宽 ≈3×3+1.65 ≈
 *      10.65m）/ LEVELS 3m / viewLevels 8（三丛跨 = 2×3+1.65 ≈ 7.65m 上取留边）/
 *      WIND_DEMO 3m。
 * 取证机位能力缺口评估（3c 记档，归族门）：**cane 皮可见度**——下部裸茎带
 *      （L1 挂点 0.39–0.54m 以下纯干区）+ 枝龄 v 域门控两段谱系（幼枝红 ↔ 老干灰
 *      ）在近帧 2m 档可读（裁定 7 前提反转：疏朗丛皮面可见度高——本例 2m 近帧
 *      = cane 皮判读主位）；**复叶结构判读**——三回羽轴分区分档 SDF（三级窗列级
 *      联）在 4m 档中距可辨（族内最大卡 0.30–0.45m 的近消费位读向；2m 档小叶列
 *      scallop 可数）；**autumn 果序红点层**——序级红点簇层（果粒格色层 0.062 s
 *      格距）在 4m 档序级可辨（果级 5–8mm @M8 亚像素零承诺——osmanthus 白点层
 *      纪律对位）；M8 主方位中距丛形/密度/二段剪影读向 + 远景 canopy 帧（表示
 *      过渡带外 + distribution 探针佐证——012.3 教训：机位按包围球体量校验，
 *      0.95m 包围球对 midToCanopy 屏高比换算勿 cull）。
 */
import * as THREE from 'three';
import { build, meta } from '../../assets/asset_shrub_nandina.asset';
import { morphSeedOf } from '../../../../domain/assets';
import type { ProceduralLevel } from '../../../../domain/assets';
import type { ProceduralBuild } from '../../types';
import { createNandinaCanopyDepthMaterial } from './nandinaMaterials';
import type { NandinaMaterialPresetId } from './nandinaMaterials';
import type { InstanceSource } from '../../../instancing/InstancedAssetPool';

/** 取景依赖：主相机 + 轨道控制目标（结构类型——bootstrap 注入 renderer 实件，测试可注桩） */
export interface NandinaStageDeps {
  /** 挂载目标（渲染 scene；scene 兄弟组不参与拾取——D5） */
  scene: THREE.Object3D;
  camera?: { position: THREE.Vector3 };
  controls?: { target: THREE.Vector3; update(): void };
  /** uTime 时钟控制（结构类型——bootstrap 注入 Renderer.uTime；锚点取证冻结风相位） */
  time?: { freeze(): void; unfreeze(): void };
  /** 构建函数注入位（缺省 = nandina asset build；测试注桩 fake build——preset/
   *  level 透传断言不依赖真实路由落地时序；产品路径 bootstrap 不传，行为不变） */
  build?: ProceduralBuild;
}

/** 组 1 双卡种分项（复叶卡 / 果序卡——v 域分治：v∈[0.0,2.97] 复叶卡 /
 *  v∈[3.0,5.95] 果序卡；default 果分项恒 0〔结构性保证〕；Low 壳卡全叶域
 *  〔果序 @Low 亚像素——两卡同 default〕；2 tri/卡守恒；
 *  cardTriangles/cardCount = 组 1 合计口径〔euonymusStage 同名口径的兼容位 =
 *  分项之和〕） */
export interface NandinaCardSplit {
  /** 复叶卡三角（组 1 叶域分项——default 全人口 / autumn 伴生红叶键控卡） */
  leafTriangles: number;
  /** 果序卡三角（组 1 果序域分项——autumn 结构级分源的独有人口〔果卡线开线首例〕） */
  fruitTriangles: number;
  /** 复叶卡数（= leafTriangles / 2） */
  leafCards: number;
  /** 果序卡数（= fruitTriangles / 2） */
  fruitCards: number;
  /** 组 1 合计三角（= leaf + fruit 分项之和——euonymusStage cardTriangles 同名口径） */
  cardTriangles: number;
  /** 组 1 合计卡数（= leafCards + fruitCards——euonymusStage cardCount 同名口径） */
  cardCount: number;
}

/** mountSlots 模式逐槽账目（slot 序号 + 该槽组 0 皮/双卡种分项——皮含跨槽恒等拓扑） */
export interface NandinaSlotStats extends NandinaCardSplit {
  slot: number;
  barkTriangles: number;
}

/** mountLevels 模式逐档账目（LOD 档位 + 该档组 0 皮/双卡种分项——档间可比的取证面） */
export interface NandinaLevelStats extends NandinaCardSplit {
  level: ProceduralLevel;
  barkTriangles: number;
}

/** mountCards 模式逐卡账目（卡位 + 该卡组 0 皮/双卡种分项——双卡人口对照的取证面） */
export interface NandinaCardModeStats extends NandinaCardSplit {
  preset: string;
  barkTriangles: number;
}

/** window.__nandina 句柄（类型在 runtime，bootstrap 经 import type 声明 window 槽） */
export interface NandinaHandle {
  /** 构建锚点丛并挂载（已挂则先摘再建——同位重建）；x/z 为落点（缺省原点）；preset =
   *  双卡卡位（缺省 'default' 常绿深绿疏朗丛身份卡；'autumn' 秋冬红叶+红果同窗
   *  〔几何随卡分源——末级顶位簇果序卡新增人口〕） */
  mount(opts?: { x?: number; z?: number; preset?: NandinaMaterialPresetId }): void;
  /** 双卡并排挂载（Step 4 双卡验收载体）：同槽同 seed 双卡沿 X 一字排开（i−0.5×
   *  spacing——A 左 default / B 右 autumn）；spacing 缺省 3m（冠幅 ≈1.31m 防交叠）
   *  ；presets 可选覆写卡序（缺省双卡序）；与 mount/mountWindDemo/mountSlots/
   *  mountLevels 互斥（先 unmount 再建）；每 Mesh castShadow + customDepthMaterial
   *  （与 mount 单丛同待遇） */
  mountCards(opts?: { spacing?: number; presets?: readonly NandinaMaterialPresetId[] }): void;
  /** 风动演示：build() 一次锚点源（default 卡）→ InstancedMesh ×N（缺省 3）间距 3m
   *  一排挂 scene 兄弟组；桶几何挂 aSeed 各异（≥2 棵同槽丛不同相位摆动的验收载体）
   *  ；已挂先摘再建 */
  mountWindDemo(count?: number): void;
  /** 8 槽批量挂载（批量出图面）：slot i ∈ 0..7 各 build({seed: morphSeedOf(id,i), preset})
   *  独立 Mesh（跨槽几何各异——InstancedMesh 不适用）挂一个 'nandina-dev-slots'
   *  组直挂 scene 兄弟层；4×2 行主序网格（slot 0–3 前排 z=0、slot 4–7 后排 z=+spacing
   *  ；x=(i%4−1.5)×spacing）；spacing 缺省 3m（展开槽冠幅最大 ≈1.65m 防交叠）；
   *  preset 缺省 'default'（散布背景主用例同相）；与 mount/mountCards/mountWindDemo
   *  互斥（先 unmount 再建） */
  mountSlots(opts?: { spacing?: number; preset?: NandinaMaterialPresetId }): void;
  /** 档位强制挂载（档间取证面）：指定槽（缺省 0；越界 warn + no-op）三档实例沿 X
   *  一字排开——high 左（−spacing）/ mid 中（0）/ low 右（+spacing），spacing 缺省 3m；
   *  每档 build({seed: morphSeedOf(id, slot), level, preset}) 独立 Mesh（castShadow）+
   *  逐档深度材质同源消费 source.customDepthMaterial（level 已档位匹配；fake build
   *  不带字段回退自建 createNandinaCanopyDepthMaterial(level)）；preset 缺省
   *  'default'；与 mount/mountCards/mountWindDemo/mountSlots 互斥（先 unmount 再建） */
  mountLevels(opts?: { slot?: number; spacing?: number; preset?: NandinaMaterialPresetId }): void;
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
  /** 固定机位取景：distance 米（缺省 8 = **M8 档**——1.335m 主体 @8m ≈ euonymus
   *  同档体量视角比，裁定 8 回归第四例；包围球 ≈0.95m 核验通过）/ azimuthDeg
   *  方位（缺省 35）/ elevationDeg 仰角（缺省 8，水平为 0） */
  view(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 双卡排中心机位：目标 = 组位（双卡 −0.5s/+0.5s 的几何中心即组位）视心高 ≈0.85；
   *  缺省 distance 5 / azimuth 35 / elevation 8——双卡横向总跨 = 1×3 + 1.31 ≈
   *  4.3m（「distance ≈ 实宽上取留边」族内定档法——对照帧适配档，单丛基线恒
   *  M8 同距比不复用） */
  viewCards(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 8 槽全景固定机位：目标 = 网格中心（组位 + (0, 0.85, spacing/2)）；缺省 distance
   *  11 / azimuth 35 / elevation 16——4×2×3m 网格含冠幅实宽 ≈3×3+1.65 ≈ 10.65m、
   *  纵深 ≈3m，11m 距离 35° 斜视 16° 俯角下 8 丛可辨且留边（persica 36m/9m 网格
   *  的同式适配版——间距与机位随冠幅取距同调） */
  viewSlots(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单槽特写机位：球坐标绕该槽丛位（复用 view 公式，目标 = 该槽 x/z、视心高 ≈0.85）；
   *  缺省 distance 8 / azimuth 35 / elevation 8（同 view = M8 档）；slot 越界（<0
   *  或 >7）warn + no-op */
  viewSlot(slot: number, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 三丛全景固定机位：目标 = 排中心（组位，三丛 −s/0/+s 几何中心即组位）视心高
   *  ≈0.85；缺省 distance 8 / azimuth 35 / elevation 16——三丛一字排横向总跨 =
   *  2×3 + 1.65 ≈ 7.65m，8m 距离 35° 斜视 16° 俯角下三丛全入画可辨且留边
   *  （osmanthus 22/19.75 同位定档法的随冠幅取距版） */
  viewLevels(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单档特写机位（viewSlot 的档位版）：球坐标绕该档丛位（复用 view 公式，目标 = 该档
   *  x/z、视心高 ≈0.85）；缺省 distance 8 / azimuth 35 / elevation 8（M8 档）；
   *  level 非 high|mid|low 时 warn + no-op */
  viewLevel(level: ProceduralLevel, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 账目：挂载态 + 面数（组 0 皮 + 组 1 卡**双卡种分项**——复叶/果序 v 域分治扫描；
   *  顶层恒「总量」语义，cards 模式 = 双卡合计、slots 模式 = 8 丛合计、levels 模式 =
   *  三档合计；皮 = 骨架/干拓扑跨槽跨卡源恒等 1116〔High〕，卡 = 双卡种分源人口
   *  〔default 全复叶 79 卡 / autumn 复叶 75 + 果序 4——Low 壳卡全叶域〕；
   *  cardTriangles/cardCount = 组 1 合计口径〔分项之和〕） */
  stats(): {
    mounted: boolean;
    barkTriangles: number;
    leafTriangles: number;
    fruitTriangles: number;
    leafCards: number;
    fruitCards: number;
    /** 组 1 合计（= leaf + fruit 分项之和——euonymusStage 同名口径的兼容位） */
    cardTriangles: number;
    /** 组 1 合计卡数（= leafCards + fruitCards） */
    cardCount: number;
    /** mountCards 模式逐卡账目（2 项序 A/B；其余模式 = undefined） */
    cards?: NandinaCardModeStats[];
    /** mountSlots 模式逐槽账目（8 项；其余模式 = undefined） */
    slots?: NandinaSlotStats[];
    /** mountLevels 模式逐档账目（3 项序 high/mid/low；其余模式 = undefined——不锁真实
     *  档位面数，档间数值由 LOD 代理侧测试覆盖） */
    levels?: NandinaLevelStats[];
  };
  /** 终结：unmount + 停转台（幂等；window 槽摘除由组合根负责） */
  dispose(): void;
}

/** 风动演示 aSeed 值（前 3 实例固定各异；超出走黄金角序列续接，任意 count 互异） */
const WIND_DEMO_SEEDS = [0.13, 0.41, 0.87];
/** 风动演示实例间距（米）——同槽丛一排摆动差异的观察距离（slot-0 冠幅 ≈1.31m 防交叠余量） */
const WIND_DEMO_SPACING = 3;
/** 形态族槽位数（meta.shapeFamily.size = 8——常量镜像，避免仅取整数为 import 整个 meta 类型面） */
const SLOT_COUNT = 8;
/** slots 网格列数（4×2 行主序：slot 0–3 前排、slot 4–7 后排） */
const SLOT_COLUMNS = 4;
/** slots 缺省间距（米）——展开槽冠幅最大 ≈1.65m（proceduralProfile 实测带 w 1.22–1.65
 *  双卡合读，**3c 裁定 A 两轮校准后** 2026-10-06），3m 留 ≈1.35m 防交叠（体量
 *  档轴端 slot-5 ≈1.95m 高/1.65m 宽展开——persica 9m/6.63m 的同式防交叠档随冠幅取距；
 *  网格机位与网格几何绑定） */
const SLOTS_DEFAULT_SPACING = 3;
/** LOD 三档排布与账目序（mountLevels：high 左 / mid 中 / low 右） */
const LEVEL_ORDER: ProceduralLevel[] = ['high', 'mid', 'low'];
/** levels 缺省间距（米）——沿用 SLOTS_DEFAULT_SPACING 防交叠依据（展开槽冠幅 XZ 最大 ≈1.65m） */
const LEVELS_DEFAULT_SPACING = SLOTS_DEFAULT_SPACING;
/** viewLevels 缺省距离（米）——三丛横向总跨 = 2×3 + 1.65 ≈ 7.65m，「distance ≈ 实宽」
 * 口径上取留边（osmanthus 22/19.75、spectabilis 24/22.9 同式随冠幅取距档） */
const LEVELS_VIEW_DISTANCE = 8;
/** 双卡排缺省间距（米）——双卡并排对照：同槽冠幅 ≈1.31（slot-0 探针实测——双卡同
 *  骨架共享 + 两卡源共域〔果序 1:1 置换守恒〕），3m 留 ≈1.69m 防交叠（双卡同骨架
 *  不同人口/材质，对照判读清晰间隔——osmanthus 6m/5.10、lagerstroemia 5m/3.97
 *  同式随冠幅取距档） */
const CARDS_DEFAULT_SPACING = 3;
/** viewCards 缺省距离（米）——双卡横向总跨 = 1×3 + 1.31 ≈ 4.3m，5m 上取留边（对照
 *  帧适配档「distance ≈ 实宽」族内定档法——单丛基线恒 M8 不复用；osmanthus 12/
 *  11.1、persica 14/12.6 的同式随冠幅取距档） */
const CARDS_VIEW_DISTANCE = 5;
/** 取景视心高（米）——**上部叶冠带口径**（3c 探针实测：簇心 Y 域 [0.48, 1.29] 均值
 *  0.83 / 复叶卡 Y 均值 0.82 → 0.05 步进上取整 **0.85**；**上部叶冠 + 下部裸茎
 *  二段剪影**〔首过渡 0.42 高位 + L1 挂点 0.39–0.54〕→ 视觉重心在叶冠带不在
 *  几何中点〔丛心中点 clumpCenterHeight 0.56 × 1.335 ≈ 0.75 弃用记档〕；
 *  vs euonymus 0.55 / pittosporum 0.75 / viburnum 2.15——M8 小体量 + 裸茎二段
 *  剪影端〔3c 探针实测定档〕，见模块头「丛高参考」） */
const VIEW_TARGET_Y = 0.85;
/** view 缺省距离（米）——**M8 档**（裁定 8 回归第四例）：1.335m 主体 @8m 与
 *  1.127m 冬青卫矛 @8m 的体量视角比同档（8/1.335 ≈ 6.0 vs 8/1.127 ≈ 7.1——
 *  1–2m 体量的石景配植/庭院造型近消费位距比；vs 族内 M25 档 viburnum 25/4.627
 *  ≈ 5.4）；包围球 ≈0.95m 核验通过（012.3 culled 教训） */
const VIEW_DISTANCE = 8;

/** 组 1 双卡种分项（v 域分治扫描：三角形首顶点 v ∈ [3.0, 6.0) → 果序卡，其余 →
 *  复叶卡——冻结 uv 契约②的消费面读数；卡 6 顶点同 v 域，首顶点判别即整卡判别） */
const splitCards = (geometry: THREE.BufferGeometry): NandinaCardSplit => {
  const group = geometry.groups[1];
  const uv = geometry.getAttribute('uv') as THREE.BufferAttribute | undefined;
  if (!group || !uv) return { leafTriangles: 0, fruitTriangles: 0, leafCards: 0, fruitCards: 0, cardTriangles: 0, cardCount: 0 };
  let leaf = 0;
  let fruit = 0;
  for (let i = group.start; i < group.start + group.count; i += 3) {
    const v = uv.getY(i);
    if (v >= 3.0 && v < 6.0) fruit++;
    else leaf++;
  }
  return { leafTriangles: leaf, fruitTriangles: fruit, leafCards: leaf / 2, fruitCards: fruit / 2, cardTriangles: leaf + fruit, cardCount: (leaf + fruit) / 2 };
};

/** 句柄工厂：资源全封闭于闭包，句柄间零共享 */
export function createNandinaHandle(deps: NandinaStageDeps): NandinaHandle {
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
  /** 构建函数（deps.build 注入位——测试 seam；缺省 nandina asset build 行为不变） */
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
  const makeTreeMesh = (
    tree: InstanceSource,
    depths: THREE.MeshDepthMaterial[],
    level: ProceduralLevel = 'high',
  ): THREE.Mesh => {
    const mesh = new THREE.Mesh(tree.geometry, tree.material);
    mesh.castShadow = true; // 锚点取证含丛影（地面 receiveShadow 已开）
    const sourceDepth = tree.customDepthMaterial;
    if (sourceDepth) {
      mesh.customDepthMaterial = sourceDepth;
    } else {
      const depth = createNandinaCanopyDepthMaterial(level);
      depths.push(depth);
      mesh.customDepthMaterial = depth;
    }
    return mesh;
  };

  return {
    mount(opts = {}) {
      this.unmount();
      source = buildAsset({ preset: opts.preset ?? 'default' }); // 缺省 = slot-0 锚点 morphSeed + default 常绿深绿疏朗丛卡（视觉定调基准——常绿身份卡）
      group = new THREE.Group();
      group.name = 'nandina-dev-stage';
      group.position.set(opts.x ?? 0, 0, opts.z ?? 0);
      group.add(makeTreeMesh(source, mountDepths));
      deps.scene.add(group);
    },
    mountCards(opts = {}) {
      this.unmount();
      cardsSpacing = opts.spacing ?? CARDS_DEFAULT_SPACING;
      cardsGroup = new THREE.Group();
      cardsGroup.name = 'nandina-dev-cards';
      // 双卡同 seed 同骨架（卡间骨架一致性判读前提——双卡 rng 恒等 4356）：只差卡人口
      // 与材质（autumn 几何分源：末级顶位簇果序卡新增人口）；A default / B autumn
      // （双卡并排位——结构级变体同框对照：同骨架疏朗丛 ∥ 红叶红果同窗〔冠变干不变〕）
      const presets: NandinaMaterialPresetId[] = opts.presets
        ? [...opts.presets]
        : ['default', 'autumn'];
      cardsPresets = presets;
      for (let i = 0; i < presets.length; i++) {
        const tree = buildAsset({ preset: presets[i]! });
        cardsSources.push(tree);
        const mesh = makeTreeMesh(tree, cardsDepths);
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
      mesh.computeBoundingSphere(); // 覆盖全实例（几何球不含实例位移，不补则整排误剔除——小体量丛尤须）
      geometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1)); // 逐实例风相位（InstancedAssetPool 同款绑定方式）
      mesh.castShadow = true;
      // 卡影 SDF 裁切（同源单一真相）：源带消费之（归 disposeSource），fake build 不带
      // 字段才回退自建（进 windCardDepth 自持释放）
      const windSourceDepth = windSource.customDepthMaterial;
      if (windSourceDepth) {
        mesh.customDepthMaterial = windSourceDepth;
      } else {
        windCardDepth = createNandinaCanopyDepthMaterial();
        mesh.customDepthMaterial = windCardDepth;
      }
      windGroup = new THREE.Group();
      windGroup.name = 'nandina-dev-wind';
      windGroup.add(mesh);
      deps.scene.add(windGroup);
    },
    mountSlots(opts = {}) {
      this.unmount();
      slotsSpacing = opts.spacing ?? SLOTS_DEFAULT_SPACING;
      slotsGroup = new THREE.Group();
      slotsGroup.name = 'nandina-dev-slots';
      const preset = opts.preset ?? 'default';
      for (let slot = 0; slot < SLOT_COUNT; slot++) {
        // 槽形态路由全在 build 内（morphSeed → slot → profile）；本模块不感知槽内容
        const tree = buildAsset({ seed: morphSeedOf(meta.id, slot), preset });
        slotsSources.push(tree);
        const mesh = makeTreeMesh(tree, slotsDepths); // 跨槽几何各异——独立 Mesh
        mesh.position.set(slotOffsetX(slot), 0, slotOffsetZ(slot));
        slotsGroup.add(mesh);
      }
      deps.scene.add(slotsGroup);
    },
    mountLevels(opts = {}) {
      const slot = opts.slot ?? 0;
      if (slot < 0 || slot >= SLOT_COUNT) {
        // 越界 no-op 不动既有挂载（同 viewSlot 语义——坏输入不拆好现场）
        console.warn(`[nandinaStage] mountLevels: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
        return;
      }
      this.unmount();
      levelsSpacing = opts.spacing ?? LEVELS_DEFAULT_SPACING;
      levelsGroup = new THREE.Group();
      levelsGroup.name = 'nandina-dev-levels';
      const preset = opts.preset ?? 'default';
      for (let index = 0; index < LEVEL_ORDER.length; index++) {
        const level = LEVEL_ORDER[index]!;
        // 同槽同 seed 三档：档位是唯一变量（档间色/形连续可比的取证前提；autumn Low
        // = 壳卡两卡同 default——远读红冠身份由 3b 叶色键控承载）；seed 口径同 mountSlots
        const tree = buildAsset({ seed: morphSeedOf(meta.id, slot), level, preset });
        levelsSources.push(tree);
        const mesh = makeTreeMesh(tree, levelsDepths, level); // 档间几何各异——独立 Mesh；深度材质随档匹配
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
      for (const tree of cardsSources) disposeSource(tree); // 2 份 source（几何+双材质）逐一释放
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
      for (const tree of slotsSources) disposeSource(tree); // 8 份 source（几何+双材质）逐一释放
      slotsSources = [];
      for (const depth of slotsDepths) depth.dispose();
      slotsDepths = [];
      slotsSpacing = SLOTS_DEFAULT_SPACING;
      if (levelsGroup) deps.scene.remove(levelsGroup);
      levelsGroup = null;
      for (const tree of levelsSources) disposeSource(tree); // 3 份 source（几何+双材质）逐一释放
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
      // 目标高 ≈ 上部叶冠带视心档（1.335m 锚点丛的叶冠带均值 0.83 → 0.85，见模块头「丛高参考」；丛未挂时回退原点）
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
      placeCamera(gx, gz + slotsSpacing / 2, VIEW_TARGET_Y, opts.distance ?? 11, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 16);
    },
    viewSlot(slot, opts = {}) {
      if (slot < 0 || slot >= SLOT_COUNT) {
        console.warn(`[nandinaStage] viewSlot: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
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
        console.warn(`[nandinaStage] viewLevel: 未知档位 ${String(level)}（high|mid|low）——no-op`);
        return;
      }
      const gx = levelsGroup?.position.x ?? 0;
      const gz = levelsGroup?.position.z ?? 0;
      placeCamera(gx + levelOffsetX(index), gz, VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    stats() {
      const sumSplit = (list: (NandinaCardSplit & { barkTriangles: number })[]): NandinaCardSplit & { bark: number } => {
        let bark = 0;
        let leaf = 0;
        let fruit = 0;
        for (const item of list) {
          bark += item.barkTriangles;
          leaf += item.leafTriangles;
          fruit += item.fruitTriangles;
        }
        return { bark, leafTriangles: leaf, fruitTriangles: fruit, leafCards: leaf / 2, fruitCards: fruit / 2, cardTriangles: leaf + fruit, cardCount: (leaf + fruit) / 2 };
      };
      if (levelsSources.length > 0) {
        const levels: NandinaLevelStats[] = levelsSources.map((tree, index) => {
          const levelBark = tree.geometry.groups[0]?.count ?? 0;
          const split = splitCards(tree.geometry);
          return { level: LEVEL_ORDER[index]!, barkTriangles: levelBark / 3, ...split };
        });
        // 顶层保持「总量」语义（三档合计）；不锁真实档位面数（LOD 数值归资产侧测试）
        const total = sumSplit(levels);
        return {
          mounted: levelsGroup !== null,
          barkTriangles: total.bark,
          leafTriangles: total.leafTriangles,
          fruitTriangles: total.fruitTriangles,
          leafCards: total.leafCards,
          fruitCards: total.fruitCards,
          cardTriangles: total.leafTriangles + total.fruitTriangles,
          cardCount: total.leafCards + total.fruitCards,
          levels,
        };
      }
      if (slotsSources.length > 0) {
        const slots: NandinaSlotStats[] = slotsSources.map((tree, slot) => {
          const slotBark = tree.geometry.groups[0]?.count ?? 0;
          const split = splitCards(tree.geometry);
          return { slot, barkTriangles: slotBark / 3, ...split };
        });
        // 顶层保持「总量」语义（8 丛合计）
        const total = sumSplit(slots);
        return {
          mounted: slotsGroup !== null,
          barkTriangles: total.bark,
          leafTriangles: total.leafTriangles,
          fruitTriangles: total.fruitTriangles,
          leafCards: total.leafCards,
          fruitCards: total.fruitCards,
          cardTriangles: total.leafTriangles + total.fruitTriangles,
          cardCount: total.leafCards + total.fruitCards,
          slots,
        };
      }
      if (cardsSources.length > 0) {
        const cardStats: NandinaCardModeStats[] = cardsSources.map((tree, i) => {
          const cardBark = tree.geometry.groups[0]?.count ?? 0;
          const split = splitCards(tree.geometry);
          return { preset: cardsPresets[i] ?? String(i), barkTriangles: cardBark / 3, ...split };
        });
        // 顶层保持「总量」语义（双卡合计）；preset 位 = 挂载序 A/B 的真实卡 id（default/autumn）
        const total = sumSplit(cardStats);
        return {
          mounted: cardsGroup !== null,
          barkTriangles: total.bark,
          leafTriangles: total.leafTriangles,
          fruitTriangles: total.fruitTriangles,
          leafCards: total.leafCards,
          fruitCards: total.fruitCards,
          cardTriangles: total.leafTriangles + total.fruitTriangles,
          cardCount: total.leafCards + total.fruitCards,
          cards: cardStats,
        };
      }
      const geometry = source?.geometry ?? windSource?.geometry;
      const bark = (geometry?.groups[0]?.count ?? 0) / 3;
      const split = geometry ? splitCards(geometry) : { leafTriangles: 0, fruitTriangles: 0, leafCards: 0, fruitCards: 0 };
      return {
        mounted: (group ?? windGroup) !== null,
        barkTriangles: bark,
        leafTriangles: split.leafTriangles,
        fruitTriangles: split.fruitTriangles,
        leafCards: split.leafCards,
        fruitCards: split.fruitCards,
        cardTriangles: split.leafTriangles + split.fruitTriangles,
        cardCount: split.leafCards + split.fruitCards,
      };
    },
    dispose() {
      this.unmount();
    },
  };
}
