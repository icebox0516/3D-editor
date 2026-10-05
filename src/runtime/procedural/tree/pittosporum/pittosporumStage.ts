/**
 * runtime/procedural/tree/pittosporum/pittosporumStage —— window.__pittosporum
 * DEV 出图面（T014.2；euonymusStage 同构复制——**灌木族第二成员 Stage 实例**
 * 〔多干丛生 + 双卡三卡组（default 常绿深绿满丛 / blossom 花位置换 + 伴生减载
 * 〔presetSplitsGeometry 结构级分源〕/ variegata 银边〔材质级，几何与 default
 * 共享〕）的出图语义**：方法零新面，数值面换海桐实数 + **shrub family 第二例
 * Stage〔taxonomy 1→2 第二消费者的 DEV 载体〕+ 机位档 M8 灌木族级口径第二例确认
 * 〔1.5m 主体 @8m 视角比 5.3 ≈ 乔木 M25 5.0——比 014.1 的 7.1 更贴乔木档，随
 * 本资产定档记档〕**）。
 *
 * 职责：slot-0 锚点丛的构建+挂载+转台+取景句柄工厂——build({ preset })（缺省
 * morphSeed 即锚点；**preset 三卡透传**——几何路由只分两卡源〔blossom 结构级
 * 分源；default/variegata 归一 'default' 全轮盘〕、冠卡材质全三卡尾参〔yedoensis
 * 先例〕）→ Mesh 挂**独立 Group 直挂渲染 scene**（contentGroup 兄弟——天然不参与
 * 拾取/大纲/撤销栈，沿 T003.2 散布 root 的 D5 先例）；连续渲染模式下转台 = 自有
 * rAF 每帧转 group；view() 定距/方位/仰角取景（写主相机 + controls.target——球坐标
 * 口径与家族 Stage 同款 = docs/procedural-assets/shadow-visual-sop.md §3：主方位
 * az35 / 逆光 az215–275 / 侧方位 az110–125，缺省 **8m/35°/8° = M8 机位**〔vs 族内
 * M25——1.488m 主体 @8m 与 5.03m 树 @25m 的体量视角比：8/1.488 ≈ 5.4 vs 25/5.03
 * ≈ 5.0——灌木近消费位微调距比，**族级口径第二例确认不调档**〔014.1 M8 档候选的
 * 消费确认——体量差 1.1m → 1.5m 适配带内〕〕）。**mountCards 三卡并排位**（Step 4
 * 三卡验收载体——族内首个三卡 Stage）：同槽同 seed 三卡沿 X 一字排开（A x=−s /
 * B x=0 / C x=+s 三卡居中序〔vs euonymus 四卡 −1.5s..+1.5s——同式 (i−(n−1)/2)·s
 * 的 n=3 收窄；排中心 = 组位恒真——viewCards 目标语义与先例一致〕，缺省序
 * default 左〔常绿深绿满丛身份卡〕→ blossom〔花位置换花相——顶位外代花簇 +
 * 伴生减载的卡人口分源〕→ variegata〔银边——材质级变体，几何与 default 共享〕）
 * ：同 seed 同骨架（三卡 rng 恒等 42425——骨架/簇位生成不读 preset + 卡内容分源
 * 只进消费后映射的结构性保证；default/variegata 两卡卡人口逐位同值、blossom =
 * 伴生叶 + 花簇置换人口独源——卡间骨架一致性判读的对照前提）；viewCards 排中心
 * 机位（目标 = 组位，视心高同 VIEW_TARGET_Y）。mountWindDemo(count) 风动验收
 * 载体——build() 一次锚点源（default 卡）→ InstancedMesh ×N 间距 2.5m 一排，
 * 桶几何挂 aSeed InstancedBufferAttribute（值各异 → 同槽丛不同相位摆动，
 * D19.7）+ customDepthMaterial（build 产物自带 source.customDepthMaterial 同源
 * 消费 = SOP §1.4「DEV 同源」；fake build 注入不带字段时才回退自建
 * createPittosporumCanopyDepthMaterial，见边界段）+ castShadow；
 * freezeTime/unfreezeTime 转调注入的 time deps（锚点取证冻结风相位）。
 * mountSlots 8 槽批量出图面（preset 可选缺省 default——散布背景主用例同相）
 * 4×2 行主序网格（间距缺省 3m——展开槽冠幅最大 ≈2.13m 防交叠〔proceduralProfile
 * 实测带 w 0.90–2.13 双卡合读，Step 3a 探针〕）；mountLevels 档位强制出图面
 * （preset 可选同缺省）——三档沿 X 一字排开（high 左 / mid 中 / low 右；**blossom
 * Low 与 default 逐位恒等**——花簇域卡 @Low 观距亚像素，Low 壳卡 = 叶轮盘域簇心
 * 代表卡的档间连续语义记档 pittosporumGeometry 模块头）；转台旋转目标 = 当前挂载
 * 的主组（单丛 / cards / slots / levels；风动排不转——平排观察语义不变）。
 * deps.build 注入位 = 测试 seam（缺省 pittosporum asset build，产品路径不变）。
 * 边界：DEV 专用（组合根 bootstrap import.meta.env.DEV 守卫挂 window.__pittosporum，
 *      生产零痕迹）；资源所有权归本句柄——unmount/dispose 摘自己的 group 并 dispose
 *      source 资源（geometry/material/customDepthMaterial）与自建回退深度材质/
 *      InstancedMesh 实例缓冲（build 契约每次 new 全部资源，绝无缓存共享误拆——
 *      三卡三份 source 逐一释放；深度材质两路对账：源带的归 disposeSource、fake
 *      build 不带字段时回退自建的进自持数组释放）；rAF 成对取消、unmount/dispose
 *      幂等；time deps 未注入时 freeze/unfreeze 为 no-op。
 * 丛高参考（机位 target y 基准——3a 回调轮探针实测 2026-10-05）：海桐 slot-0 锚
 *      ≈**1.488m** 高（default）/ 1.436（blossom——顶位外代花位置换 + 伴生减载的
 *      微压低读向；双卡 rng 恒等同骨架，卡内容分源的涌现高差 −3.5%〔花卡 5–7.6cm
 *      < 叶轮盘 8–12cm 的卡外伸差〕；P1 灌丛帧 1.2–1.5m 高位中位承重 [P1]），冠幅
 *      XZ ≈1.514（default）/ 1.490（blossom）——**全冠贴地密生**（近地面密生地板
 *      0.35 带 + minY 三档全 0：无乔木清干段）→ 视心取 **0.75**（丛心中点口径 =
 *      clumpCenterHeight 0.48 × 1.488 ≈ 0.71 → 0.05 步进上取整；vs 乔木族「视心 ≈
 *      树高锚 × 0.67」惯例——灌木密生贴地冠无清干段，丛心即整丛视觉重心，0.67 式
 *      不适用记档；vs osmanthus 3.4 / euonymus 0.55——1.5m 级灌木中体量端）；**
 *      材质树高锚 1.50 预定直读无独立锚值**（pittosporumMaterials 锚同步轮口径 =
 *      profile slot-0 heightDomain [1.42, 0.16] 域中值直读；3a 探针实测 1.488/1.436
 *      偏差 −0.8%/−4.3%——default ⊂ ±2% 一次锚准带、双卡合读 ⊂ ±10% 宽带〔euonymus
 *      灌木小体量涌现带同款记档〕，**越带报回主代理不自行调带**）；stats 锚点实数
 *      = slot-0 High default 组 0 皮 3180 / 轮盘叶卡 2227×2 = 4454（triangleCount
 *      7634 = 3180 + 4454——皮恒等拓扑跨槽跨卡源）；blossom 卡组 = 伴生叶 1361×2
 *      + 花簇卡 585×2 = 3892（对账不变量：2227 = 1361 + 585 + 减载丢弃 281——
 *      pittosporumGeometry 模块头）；variegata 与 default 逐位同值（几何共享 + rng
 *      归一——材质级变体零几何差）。
 * 排距/机位档（随冠幅取距——族内同式防交叠档）：CARDS 2.5m（冠幅 ≈1.51 防交叠
 *      余量 ≈0.99m）/ viewCards 8（三卡横向总跨 = 2×2.5 + 1.51 ≈ 6.5m，「distance ≈
 *      实宽上取留边」口径 = **M8 档复用**——三卡对照帧与基线帧同距比）/ SLOTS 3m
 *      （展开槽冠幅最大 ≈2.13——persica 9m/6.63m 的同式随冠幅取距缩档）/ viewSlots
 *      12（4×2×3m 网格含冠幅实宽 ≈3×3+2.13 ≈ 11.1m）/ LEVELS 3m / viewLevels 9
 *      （三丛跨 = 2×3+2.13 ≈ 8.1m 上取留边）/ WIND_DEMO 2.5m。
 * 取证机位能力缺口评估（3c 记档，归族门）：皮语言不立号第二例维持（多干灌木叶幕
 *      密生皮面近距可见度低 + 老干谱系 Unknown）——无「干侧显纹需低机位」能力缺口；
 *      小枝褐门控带 v∈[6.5,7.0)（枝龄编码）在近帧 M2 可读；**轮盘簇卡 / 花簇卡**
 *      （双域三域卡组族内首例——微凹先端 + 全缘 vs 花簇五瓣双色场）近消费位 2m 档
 *      主读向（灌木近距叶卡 = 消费语义——中篱/丛植近观）；M8 主方位中距丛形/密度
 *      读向 + 远景 canopy 帧（表示过渡带外 + distribution 探针佐证——012.3 教训：
 *      机位按包围球体量校验，1.5m 体量小勿 cull——CanopySourceCache 按屏高比换档，
 *      远机位距离须 > canopyToCulled 线对 1.5m 体量的换算）；**blossom 花相取证位
 *      = 顶位簇外层**（花簇卡挂点 = 顶位外代方位位——M8 中距白簇远读 + 2m 近距
 *      朵级双色场分层取证）。
 */
import * as THREE from 'three';
import { build, meta } from '../../assets/asset_shrub_pittosporum.asset';
import { morphSeedOf } from '../../../../domain/assets';
import type { ProceduralLevel } from '../../../../domain/assets';
import type { ProceduralBuild } from '../../types';
import { createPittosporumCanopyDepthMaterial } from './pittosporumMaterials';
import type { PittosporumMaterialPresetId } from './pittosporumMaterials';
import type { InstanceSource } from '../../../instancing/InstancedAssetPool';

/** 取景依赖：主相机 + 轨道控制目标（结构类型——bootstrap 注入 renderer 实件，测试可注桩） */
export interface PittosporumStageDeps {
  /** 挂载目标（渲染 scene；scene 兄弟组不参与拾取——D5） */
  scene: THREE.Object3D;
  camera?: { position: THREE.Vector3 };
  controls?: { target: THREE.Vector3; update(): void };
  /** uTime 时钟控制（结构类型——bootstrap 注入 Renderer.uTime；锚点取证冻结风相位） */
  time?: { freeze(): void; unfreeze(): void };
  /** 构建函数注入位（缺省 = pittosporum asset build；测试注桩 fake build——preset/
   *  level 透传断言不依赖真实路由落地时序；产品路径 bootstrap 不传，行为不变） */
  build?: ProceduralBuild;
}

/** 组 1 卡账目的双卡种分项（轮盘叶卡 / 花簇卡——v 域分治：v∈[0,2.97] 叶轮盘 /
 *  v∈[3.0,5.95] 花簇；default/variegata 花分项恒 0，blossom Low 花分项恒 0〔壳卡
 *  = 叶轮盘域——档间连续语义〕；2 tri/卡守恒；cardTriangles/cardCount = 组 1 合计
 *  口径〔euonymusStage 同名口径的兼容位 = 分项之和〕） */
export interface PittosporumCardSplit {
  /** 轮盘叶卡三角（组 1 叶轮盘域分项） */
  leafTriangles: number;
  /** 花簇卡三角（组 1 花簇域分项——blossom 结构级分源的独有人口） */
  flowerTriangles: number;
  /** 轮盘叶卡数（= leafTriangles / 2） */
  leafCards: number;
  /** 花簇卡数（= flowerTriangles / 2） */
  flowerCards: number;
  /** 组 1 合计三角（= leaf + flower 分项之和——euonymusStage cardTriangles 同名口径） */
  cardTriangles: number;
  /** 组 1 合计卡数（= leafCards + flowerCards——euonymusStage cardCount 同名口径） */
  cardCount: number;
}

/** mountSlots 模式逐槽账目（slot 序号 + 该槽组 0 皮/双卡种分项——皮含跨槽恒等拓扑） */
export interface PittosporumSlotStats extends PittosporumCardSplit {
  slot: number;
  barkTriangles: number;
}

/** mountLevels 模式逐档账目（LOD 档位 + 该档组 0 皮/双卡种分项——档间可比的取证面） */
export interface PittosporumLevelStats extends PittosporumCardSplit {
  level: ProceduralLevel;
  barkTriangles: number;
}

/** mountCards 模式逐卡账目（卡位 + 该卡组 0 皮/双卡种分项——三卡人口对照的取证面） */
export interface PittosporumCardModeStats extends PittosporumCardSplit {
  preset: string;
  barkTriangles: number;
}

/** window.__pittosporum 句柄（类型在 runtime，bootstrap 经 import type 声明 window 槽） */
export interface PittosporumHandle {
  /** 构建锚点丛并挂载（已挂则先摘再建——同位重建）；x/z 为落点（缺省原点）；preset =
   *  三卡卡位（缺省 'default' 常绿深绿满丛身份卡；'blossom' 花相〔几何随卡分源〕；
   *  'variegata' 银边〔材质级变体——几何与 default 共享〕） */
  mount(opts?: { x?: number; z?: number; preset?: PittosporumMaterialPresetId }): void;
  /** 三卡并排挂载（Step 4 三卡验收载体——族内首个三卡 Stage）：同槽同 seed 三卡沿
   *  X 一字排开（i−1×spacing——A 左 default / B 中 blossom / C 右 variegata）；
   *  spacing 缺省 2.5m（冠幅 ≈1.51m 防交叠）；presets 可选覆写卡序（缺省三卡序）；
   *  与 mount/mountWindDemo/mountSlots/mountLevels 互斥（先 unmount 再建）；每 Mesh
   *  castShadow + customDepthMaterial（与 mount 单丛同待遇） */
  mountCards(opts?: { spacing?: number; presets?: readonly PittosporumMaterialPresetId[] }): void;
  /** 风动演示：build() 一次锚点源（default 卡）→ InstancedMesh ×N（缺省 3）间距
   *  2.5m 一排挂 scene 兄弟组；桶几何挂 aSeed 各异（≥2 棵同槽丛不同相位摆动的验收
   *  载体）；已挂先摘再建 */
  mountWindDemo(count?: number): void;
  /** 8 槽批量挂载（批量出图面）：slot i ∈ 0..7 各 build({seed: morphSeedOf(id,i), preset})
   *  独立 Mesh（跨槽几何各异——InstancedMesh 不适用）挂一个 'pittosporum-dev-slots'
   *  组直挂 scene 兄弟层；4×2 行主序网格（slot 0–3 前排 z=0、slot 4–7 后排 z=+spacing；
   *  x=(i%4−1.5)×spacing）；spacing 缺省 3m（展开槽冠幅最大 ≈2.13m 防交叠——persica
   *  9m/6.63m 的同式随冠幅取距缩档）；preset 缺省 'default'（散布背景主用例同相）；
   *  与 mount/mountCards/mountWindDemo 互斥（先 unmount 再建） */
  mountSlots(opts?: { spacing?: number; preset?: PittosporumMaterialPresetId }): void;
  /** 档位强制挂载（档间取证面）：指定槽（缺省 0；越界 warn + no-op）三档实例沿 X
   *  一字排开——high 左（−spacing）/ mid 中（0）/ low 右（+spacing），spacing 缺省 3m；
   *  每档 build({seed: morphSeedOf(id, slot), level, preset}) 独立 Mesh（castShadow）+
   *  逐档深度材质同源消费 source.customDepthMaterial（level 已档位匹配；fake build
   *  不带字段回退自建 createPittosporumCanopyDepthMaterial(level)）；preset 缺省
   *  'default'；与 mount/mountCards/mountWindDemo/mountSlots 互斥（先 unmount 再建） */
  mountLevels(opts?: { slot?: number; spacing?: number; preset?: PittosporumMaterialPresetId }): void;
  /** 摘除并释放本句柄自建的全部资源（单丛 + 三卡 + 风动演示 + 8 槽批量 + 档位三连
   *  ——source 资源含其 customDepthMaterial 随 disposeSource 释放、自建回退深度材质
   *  随自持数组释放；幂等） */
  unmount(): void;
  /** 冻结 uTime 时钟（deps.time 未注入 no-op）——锚点取证固定风相位（slots/cards 模式同生效） */
  freezeTime(): void;
  /** 解冻 uTime 时钟（deps.time 未注入 no-op） */
  unfreezeTime(): void;
  /** 转台：speed rad/s（缺省 0.3；0 或负 = 停）；自有 rAF 每帧转当前挂载的主组（单丛 / cards / slots / levels） */
  turntable(speed?: number): void;
  /** 固定机位取景：distance 米（缺省 8 = **M8 灌木档**——1.5m 主体 @8m ≈ tree M25
   *  体量视角比，族级口径第二例确认）/ azimuthDeg 方位（缺省 35）/ elevationDeg 仰角（缺省 8，水平为 0） */
  view(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 三卡排中心机位：目标 = 组位（三卡 −s/0/+s 的几何中心即组位）视心高 ≈0.75；缺省
   *  distance 8 / azimuth 35 / elevation 8——三卡横向总跨 = 2×2.5 + 1.51 ≈ 6.5m（M8
   *  口径的排宽适配版：「distance ≈ 实宽上取留边」族内定档法——单丛机位同档，三卡
   *  对照帧与基线帧同距比） */
  viewCards(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 8 槽全景固定机位：目标 = 网格中心（组位 + (0, 0.75, spacing/2)）；缺省 distance
   *  12 / azimuth 35 / elevation 16——4×2×3m 网格含冠幅实宽 ≈3×3+2.13 ≈ 11.1m、
   *  纵深 ≈3m，12m 距离 35° 斜视 16° 俯角下 8 丛可辨且留边（persica 36m/9m 网格的
   *  同式适配版——间距与机位随冠幅取距同调） */
  viewSlots(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单槽特写机位：球坐标绕该槽丛位（复用 view 公式，目标 = 该槽 x/z、视心高 ≈0.75）；
   *  缺省 distance 8 / azimuth 35 / elevation 8（同 view）；slot 越界（<0 或 >7）warn + no-op */
  viewSlot(slot: number, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 三丛全景固定机位：目标 = 排中心（组位，三丛 −s/0/+s 几何中心即组位）视心高 ≈0.75；
   *  缺省 distance 9 / azimuth 35 / elevation 16——三丛一字排横向总跨 = 2×3 + 2.13 ≈
   *  8.1m，9m 距离 35° 斜视 16° 俯角下三丛全入画可辨且留边（osmanthus 22/19.75
   *  同位定档法的随冠幅取距版） */
  viewLevels(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单档特写机位（viewSlot 的档位版）：球坐标绕该档丛位（复用 view 公式，目标 = 该档
   *  x/z、视心高 ≈0.75）；缺省 distance 8 / azimuth 35 / elevation 8；level 非
   *  high|mid|low 时 warn + no-op */
  viewLevel(level: ProceduralLevel, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 账目：挂载态 + 面数（组 0 皮 + 组 1 卡**双卡种分项**——轮盘叶/花簇 v 域分治扫描；
   *  顶层恒「总量」语义，cards 模式 = 三卡合计、slots 模式 = 8 丛合计、levels 模式 =
   *  三档合计；皮 = 骨架/干拓扑跨槽跨卡源恒等 3180〔High〕，卡 = 双卡种分源人口
   *  〔default/variegata 全轮盘 2227 卡 / blossom 伴生叶 1361 + 花簇 585——variegata
   *  与 default 逐位同值〕；cardTriangles/cardCount = 组 1 合计口径〔分项之和〕） */
  stats(): {
    mounted: boolean;
    barkTriangles: number;
    leafTriangles: number;
    flowerTriangles: number;
    leafCards: number;
    flowerCards: number;
    /** 组 1 合计（= leaf + flower 分项之和——euonymusStage 同名口径的兼容位） */
    cardTriangles: number;
    /** 组 1 合计卡数（= leafCards + flowerCards） */
    cardCount: number;
    /** mountCards 模式逐卡账目（3 项序 A/B/C；其余模式 = undefined） */
    cards?: PittosporumCardModeStats[];
    /** mountSlots 模式逐槽账目（8 项；其余模式 = undefined） */
    slots?: PittosporumSlotStats[];
    /** mountLevels 模式逐档账目（3 项序 high/mid/low；其余模式 = undefined——不锁真实
     *  档位面数，档间数值由 LOD 代理侧测试覆盖） */
    levels?: PittosporumLevelStats[];
  };
  /** 终结：unmount + 停转台（幂等；window 槽摘除由组合根负责） */
  dispose(): void;
}

/** 风动演示 aSeed 值（前 3 实例固定各异；超出走黄金角序列续接，任意 count 互异） */
const WIND_DEMO_SEEDS = [0.13, 0.41, 0.87];
/** 风动演示实例间距（米）——同槽丛一排摆动差异的观察距离（slot-0 冠幅 ≈1.51m 防交叠余量） */
const WIND_DEMO_SPACING = 2.5;
/** 形态族槽位数（meta.shapeFamily.size = 8——常量镜像，避免仅取整数为 import 整个 meta 类型面） */
const SLOT_COUNT = 8;
/** slots 网格列数（4×2 行主序：slot 0–3 前排、slot 4–7 后排） */
const SLOT_COLUMNS = 4;
/** slots 缺省间距（米）——展开槽冠幅最大 ≈2.13m（proceduralProfile 实测带 w 0.90–2.13
 *  双卡合读，2026-10-05 Step 3a 回调轮探针），3m 留 ≈0.87m 防交叠（体量档轴端
 *  slot-3/slot-5 ≈2.1–2.3m 高/宽展开——persica 9m/6.63m 的同式防交叠档随冠幅取距；
 *  网格机位与网格几何绑定） */
const SLOTS_DEFAULT_SPACING = 3;
/** LOD 三档排布与账目序（mountLevels：high 左 / mid 中 / low 右） */
const LEVEL_ORDER: ProceduralLevel[] = ['high', 'mid', 'low'];
/** levels 缺省间距（米）——沿用 SLOTS_DEFAULT_SPACING 防交叠依据（展开槽冠幅 XZ 最大 ≈2.13m） */
const LEVELS_DEFAULT_SPACING = SLOTS_DEFAULT_SPACING;
/** viewLevels 缺省距离（米）——三丛横向总跨 = 2×3 + 2.13 ≈ 8.1m，「distance ≈ 实宽」
 * 口径上取留边（osmanthus 22/19.75、spectabilis 24/22.9 同式随冠幅取距档） */
const LEVELS_VIEW_DISTANCE = 9;
/** 三卡排缺省间距（米）——三卡并排对照：同槽冠幅 ≈1.51（slot-0 探针实测——三卡同
 *  骨架共享 + 双卡源共域），2.5m 留 ≈0.99m 防交叠（三卡同骨架不同人口/材质，对照判
 *  读取清晰间隔——osmanthus 6m/5.10、lagerstroemia 5m/3.97 同式随冠幅取距档缩档） */
const CARDS_DEFAULT_SPACING = 2.5;
/** viewCards 缺省距离（米）——三卡横向总跨 = 2×2.5 + 1.51 ≈ 6.5m，8m 上取留边（**M8 档
 *  复用**——单丛机位同档：三卡对照帧与基线帧同距比，族内 viewCards「distance ≈ 实宽」
 *  口径；osmanthus 12/11.1、persica 14/12.6 的同式随冠幅取距档） */
const CARDS_VIEW_DISTANCE = 8;
/** 取景视心高（米）——丛心中点口径（clumpCenterHeight 0.48 × 实测丛高 1.488 ≈ 0.71
 * → 0.05 步进上取整 **0.75**；**全冠贴地密生**〔近地面密生地板 0.35 + minY ≡ 0
 * ——无乔木清干段〕→ 丛心即整丛视觉重心，乔木族「视心 ≈ 树高锚 × 0.67」式不适用
 * 记档；vs osmanthus 3.4 / euonymus 0.55——1.5m 级灌木中体量端〔3c 派遣简报终值〕
 * ，见模块头「丛高参考」〔3a 探针实测定档〕） */
const VIEW_TARGET_Y = 0.75;
/** view 缺省距离（米）——**M8 灌木档**（族级口径第二例确认）：1.488m 主体 @8m 与
 * 5.03m 桂花 @25m 的体量视角比同档（8/1.488 ≈ 5.4 vs 25/5.03 ≈ 5.0——灌木近消费位
 * 〔中篱/丛植〕微调距比；vs 族内 M25 档——第二例消费确认不调档记档〔014.1 M8 候选
 * 的体量差适配：1.1m → 1.5m ∈ 带内〕） */
const VIEW_DISTANCE = 8;

/** 组 1 双卡种分项（v 域分治扫描：三角形首顶点 v ∈ [3.0, 6.0) → 花簇卡，其余 → 轮盘
 *  叶卡——冻结 uv 契约②的消费面读数；卡 6 顶点同 v 域，首顶点判别即整卡判别） */
const splitCards = (geometry: THREE.BufferGeometry): PittosporumCardSplit => {
  const group = geometry.groups[1];
  const uv = geometry.getAttribute('uv') as THREE.BufferAttribute | undefined;
  if (!group || !uv) return { leafTriangles: 0, flowerTriangles: 0, leafCards: 0, flowerCards: 0, cardTriangles: 0, cardCount: 0 };
  let leaf = 0;
  let flower = 0;
  for (let i = group.start; i < group.start + group.count; i += 3) {
    const v = uv.getY(i);
    if (v >= 3.0 && v < 6.0) flower++;
    else leaf++;
  }
  return { leafTriangles: leaf, flowerTriangles: flower, leafCards: leaf / 2, flowerCards: flower / 2, cardTriangles: leaf + flower, cardCount: (leaf + flower) / 2 };
};

/** 句柄工厂：资源全封闭于闭包，句柄间零共享 */
export function createPittosporumHandle(deps: PittosporumStageDeps): PittosporumHandle {
  let group: THREE.Group | null = null;
  let source: InstanceSource | null = null;
  /** mount() 单丛的回退深度材质（fake build 不带字段时自建；unmount dispose） */
  let mountDepths: THREE.MeshDepthMaterial[] = [];
  /** 三卡并排组与三份资源（mountCards 自建；unmount 逐一 dispose——3 份 source + 3 份深度材质） */
  let cardsGroup: THREE.Group | null = null;
  let cardsSources: InstanceSource[] = [];
  let cardsPresets: string[] = [];
  let cardsDepths: THREE.MeshDepthMaterial[] = [];
  /** 当前三卡排间距（viewCards 机位复算用；unmount 归位缺省） */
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
  /** 构建函数（deps.build 注入位——测试 seam；缺省 pittosporum asset build 行为不变） */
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
      const depth = createPittosporumCanopyDepthMaterial(level);
      depths.push(depth);
      mesh.customDepthMaterial = depth;
    }
    return mesh;
  };

  return {
    mount(opts = {}) {
      this.unmount();
      source = buildAsset({ preset: opts.preset ?? 'default' }); // 缺省 = slot-0 锚点 morphSeed + default 常绿深绿满丛卡（视觉定调基准——常绿身份卡）
      group = new THREE.Group();
      group.name = 'pittosporum-dev-stage';
      group.position.set(opts.x ?? 0, 0, opts.z ?? 0);
      group.add(makeTreeMesh(source, mountDepths));
      deps.scene.add(group);
    },
    mountCards(opts = {}) {
      this.unmount();
      cardsSpacing = opts.spacing ?? CARDS_DEFAULT_SPACING;
      cardsGroup = new THREE.Group();
      cardsGroup.name = 'pittosporum-dev-cards';
      // 三卡同 seed 同骨架（卡间骨架一致性判读前提——三卡 rng 恒等 42425）：只差卡人口
      // 与材质（blossom 几何分源；variegata 材质级变体几何归一）；A default / B blossom
      // / C variegata（族内首个三卡并排位——结构级 + 材质级变体同框对照）
      const presets: PittosporumMaterialPresetId[] = opts.presets
        ? [...opts.presets]
        : ['default', 'blossom', 'variegata'];
      cardsPresets = presets;
      for (let i = 0; i < presets.length; i++) {
        const tree = buildAsset({ preset: presets[i]! });
        cardsSources.push(tree);
        const mesh = makeTreeMesh(tree, cardsDepths);
        mesh.position.x = (i - (presets.length - 1) / 2) * cardsSpacing; // A −s / B 0 / C +s（居中三卡序——排中心 = 组位）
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
      mesh.computeBoundingSphere(); // 覆盖全实例（几何球不含实例位移，不补则整排误剔除——1.5m 体量尤须）
      geometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1)); // 逐实例风相位（InstancedAssetPool 同款绑定方式）
      mesh.castShadow = true;
      // 卡影 SDF 裁切（同源单一真相）：源带消费之（归 disposeSource），fake build 不带
      // 字段才回退自建（进 windCardDepth 自持释放）
      const windSourceDepth = windSource.customDepthMaterial;
      if (windSourceDepth) {
        mesh.customDepthMaterial = windSourceDepth;
      } else {
        windCardDepth = createPittosporumCanopyDepthMaterial();
        mesh.customDepthMaterial = windCardDepth;
      }
      windGroup = new THREE.Group();
      windGroup.name = 'pittosporum-dev-wind';
      windGroup.add(mesh);
      deps.scene.add(windGroup);
    },
    mountSlots(opts = {}) {
      this.unmount();
      slotsSpacing = opts.spacing ?? SLOTS_DEFAULT_SPACING;
      slotsGroup = new THREE.Group();
      slotsGroup.name = 'pittosporum-dev-slots';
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
        console.warn(`[pittosporumStage] mountLevels: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
        return;
      }
      this.unmount();
      levelsSpacing = opts.spacing ?? LEVELS_DEFAULT_SPACING;
      levelsGroup = new THREE.Group();
      levelsGroup.name = 'pittosporum-dev-levels';
      const preset = opts.preset ?? 'default';
      for (let index = 0; index < LEVEL_ORDER.length; index++) {
        const level = LEVEL_ORDER[index]!;
        // 同槽同 seed 三档：档位是唯一变量（档间色/形连续可比的取证前提；blossom Low
        // 与 default 逐位恒等——花簇域卡 @Low 观距亚像素的档间连续语义）；seed 口径同 mountSlots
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
      for (const tree of cardsSources) disposeSource(tree); // 3 份 source（几何+双材质）逐一释放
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
      // 目标高 ≈ 丛心视心档（1.488m 锚点丛 × clumpCenter 0.48 ≈ 0.71 → 0.75，见模块头「丛高参考」；丛未挂时回退原点）
      placeCamera(group?.position.x ?? 0, group?.position.z ?? 0, VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    viewCards(opts = {}) {
      // 目标 = 排中心：三卡 −s/0/+s 的几何中心即组位（未挂时按原点回退）
      const gx = cardsGroup?.position.x ?? 0;
      const gz = cardsGroup?.position.z ?? 0;
      placeCamera(gx, gz, VIEW_TARGET_Y, opts.distance ?? CARDS_VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    viewSlots(opts = {}) {
      // 目标 = 网格中心：组位 + 后排偏移一半（4×2 网格 z 向重心在 spacing/2；未挂时按缺省间距落位）
      const gx = slotsGroup?.position.x ?? 0;
      const gz = slotsGroup?.position.z ?? 0;
      placeCamera(gx, gz + slotsSpacing / 2, VIEW_TARGET_Y, opts.distance ?? 12, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 16);
    },
    viewSlot(slot, opts = {}) {
      if (slot < 0 || slot >= SLOT_COUNT) {
        console.warn(`[pittosporumStage] viewSlot: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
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
        console.warn(`[pittosporumStage] viewLevel: 未知档位 ${String(level)}（high|mid|low）——no-op`);
        return;
      }
      const gx = levelsGroup?.position.x ?? 0;
      const gz = levelsGroup?.position.z ?? 0;
      placeCamera(gx + levelOffsetX(index), gz, VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    stats() {
      const sumSplit = (list: (PittosporumCardSplit & { barkTriangles: number })[]): PittosporumCardSplit & { bark: number } => {
        let bark = 0;
        let leaf = 0;
        let flower = 0;
        for (const item of list) {
          bark += item.barkTriangles;
          leaf += item.leafTriangles;
          flower += item.flowerTriangles;
        }
        return { bark, leafTriangles: leaf, flowerTriangles: flower, leafCards: leaf / 2, flowerCards: flower / 2, cardTriangles: leaf + flower, cardCount: (leaf + flower) / 2 };
      };
      if (levelsSources.length > 0) {
        const levels: PittosporumLevelStats[] = levelsSources.map((tree, index) => {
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
          flowerTriangles: total.flowerTriangles,
          leafCards: total.leafCards,
          flowerCards: total.flowerCards,
          cardTriangles: total.leafTriangles + total.flowerTriangles,
          cardCount: total.leafCards + total.flowerCards,
          levels,
        };
      }
      if (slotsSources.length > 0) {
        const slots: PittosporumSlotStats[] = slotsSources.map((tree, slot) => {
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
          flowerTriangles: total.flowerTriangles,
          leafCards: total.leafCards,
          flowerCards: total.flowerCards,
          cardTriangles: total.leafTriangles + total.flowerTriangles,
          cardCount: total.leafCards + total.flowerCards,
          slots,
        };
      }
      if (cardsSources.length > 0) {
        const cardStats: PittosporumCardModeStats[] = cardsSources.map((tree, i) => {
          const cardBark = tree.geometry.groups[0]?.count ?? 0;
          const split = splitCards(tree.geometry);
          return { preset: cardsPresets[i] ?? String(i), barkTriangles: cardBark / 3, ...split };
        });
        // 顶层保持「总量」语义（三卡合计）；preset 位 = 挂载序 A/B/C 的真实卡 id（default/blossom/variegata）
        const total = sumSplit(cardStats);
        return {
          mounted: cardsGroup !== null,
          barkTriangles: total.bark,
          leafTriangles: total.leafTriangles,
          flowerTriangles: total.flowerTriangles,
          leafCards: total.leafCards,
          flowerCards: total.flowerCards,
          cardTriangles: total.leafTriangles + total.flowerTriangles,
          cardCount: total.leafCards + total.flowerCards,
          cards: cardStats,
        };
      }
      const geometry = source?.geometry ?? windSource?.geometry;
      const bark = (geometry?.groups[0]?.count ?? 0) / 3;
      const split = geometry ? splitCards(geometry) : { leafTriangles: 0, flowerTriangles: 0, leafCards: 0, flowerCards: 0 };
      return {
        mounted: (group ?? windGroup) !== null,
        barkTriangles: bark,
        leafTriangles: split.leafTriangles,
        flowerTriangles: split.flowerTriangles,
        leafCards: split.leafCards,
        flowerCards: split.flowerCards,
        cardTriangles: split.leafTriangles + split.flowerTriangles,
        cardCount: split.leafCards + split.flowerCards,
      };
    },
    dispose() {
      this.unmount();
    },
  };
}
