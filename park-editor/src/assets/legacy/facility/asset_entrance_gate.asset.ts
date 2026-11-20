/**
 * runtime/procedural/assets/asset_entrance_gate.asset —— 程序化建筑件资产：
 * 入口门架（T028.8，建筑件域第八成员——入口锚点语义首证 + 契约第八消费者）。
 *
 * 职责：门架式〔现代横楣门架〕主形制（Spec @1.0 §3 形制谱定档建议采纳——
 *      现代园区/厂区大门工程主流照片与效果图聚簇 [P1][4][17] + 契约消费面
 *      清晰；门楼式/牌坊式/垂花式/屋宇式古典谱 + 无横楣组合式 [P3] = 变体
 *      读向记档不建）的纯代码几何与参数化底材——双门柱（柱础基座段 + 方柱
 *      柱身）+ 大跨横楣门头（平直横板 + 楣顶深色收边出台）+ 楣上名称标识牌
 *      位（凸出牌板 = 标识承载体）；原点 = 柱础底面中心（y=0 是贴地面；
 *      穿越口通行方向 Z、门洞宽 X——车从 −Z↔+Z 穿过；GLB 放置 MODEL_BASE_
 *      HEIGHT 贴地语义对齐）。
 * 入口锚点语义（任务书 Goal ①——域内首例入口标识构筑物）：边界宣告 + 导向
 *      锚点 + 形象标识复合语义；通行谱位「**其间通过**」（人车从两柱之间、
 *      门楣之下穿越 [P1][P2][P3] 三照片一致）——与廊架/连廊「其下通过」/
 *      景墙「其侧通过」三分立；域界分立（Spec §1 近缘差分照片实证 [P2]）：
 *      标识门架（静态、标识线在前）≠ 道闸（T025 冻结域启闭阻拦设备、管控线
 *      在后）≠ 岗亭（028.2 旁侧值守容器）≠ 景墙（028.7 纯围合不可穿界面）。
 * 门洞语言（任务书 Goal ②——门洞 = 通行功能负空间定档承载）：门洞 = 两柱
 *      之间 + 门楣之下的开放通行空间（**几何开放非挖洞**——与 028.6 拱洞
 *      〔结构承重负空间〕/028.7 漏窗〔装饰观眺负空间〕三分立：门洞为通行
 *      功能负空间，测试射线探针锁）；大门标识语言 = 门楣横楣承重面——牌匾
 *      位以**构件形制承证**（牌板 = 名称标识承载体，「大门上应标有企业标识」
 *      [4]），文字/LOGO 贴图不建模（文字渲染未立项——任务书 Scope）。
 * 尺寸定档（Spec @1.0 §2 承重锚带内取值，逐值推导——数值依据全在本资产
 *      config，契约层零数值；消费语境 = 园区主入口/车行入口档——车行含消防
 *      通行强条锚，人行档 1.8–2.4 谱位记档不取）：
 *      门洞净宽 8.0（#9 车行工程主带 6–10m 中位——[8] 厂区 7–8 + [P3] 比读
 *      8–10 + [14] 10m 海报；#1 公园单人行出入口 ≥1.8 与 #13 人行门宽谱为
 *      人行档锚不采；#4 消防 4.0 下限之上充裕）；门楣净高（clearHeight）4.0
 *      （**#4 消防车道净空高度 ≥4.0m 强条 + #5 施工现场钢制大门高度不宜低于
 *      4m 双锚同值闭合**——施工现场→园区大门语义迁移记档〔Spec §2 #5〕）；
 *      柱截面 0.7×0.7（#14 柱宽谱 0.6–1.2 独立柱档带内 + [P3] 白方柱 0.6–0.7
 *      比读上沿；柱高:柱宽 5.0/0.7 ≈ 7.1:1 落 #18 7–9:1 带内；柱宽:开口
 *      ≈1:11 略宽于 #18 大档 1:8–1:10——加强档量级读向记档不锁）；柱中线距
 *      （columnSpacing）8.7 = 净宽 + 柱宽（跨组闭合：净宽 = columnSpacing −
 *      columnWidth，测试锁）；楣板高（beamHeight）0.94 + 楣顶收边段（capHeight
 *      0.06）= 楣段 1.0（楣底/总高 = 4.0/5.0 = 80% 精确落 #17 门楣底面 ≈
 *      柱总高 75–80% 带上沿；楣段/总高 20% 较 #17 大档比读 12–14% 偏厚——
 *      加强档标识位面量工程定档记档）；楣端出挑（beamCantilever）0.5 =
 *      0.71 倍柱宽（#17 出挑 0.5–1 倍柱宽带内下段——楣端越柱外缘 0.15 出挑
 *      可读）；楣厚（beamWidth）0.7 = 柱深平接（方柱同深横楣工程定档）；柱
 *      础基座段（baseHeight）0.25（接地构造层——柱础出露段；#15 地下基础
 *      800×800×1000 不可见不建）；楣顶收边出台（eaveOverhang）0.03 + 段高
 *      0.06（[P1] 顶面深色收边线判读——工程定档）；标识牌位：牌宽
 *      （signageWidth）4.0 = 净宽半量级（[P1] 立体校名横排 + #19 字高 0.5–0.6
 *      语境）+ 中心离地（signageCenterHeight）4.7（楣段上部带——[P1]「位于
 *      门楣上部最高段附近」；**语义位移：基座顶起算 ↔ 离地起算**，门架无箱体
 *      底，契约注释记档）；总高 5.0（消费摘要 5 加强档 4–8m 带内中下段——
 *      #5/#6 加强档语境；8–20m 形象档上界记档不取）；高度链跨组闭合：
 *      clearHeight 4.0 + beamHeight 0.94 + capHeight 0.06 = 总高 5.0（测试锁）。
 *      裁量记档：①主形制 = 门架式（Spec §3 定档建议采纳；古典四式 + 无横楣
 *      组合式 [P3] = 变体读向记档不建）；②楣线形 = 平直横楣（弧形/拱形楣
 *      [P1][Q1][Q2] = 变体轴记档不建）；③柱头灯饰位记档不建模（灯具位 =
 *      夜景照明联动位未立项 + [P3] 球形灯饰语境为无横楣独立柱档——门架式
 *      柱头被楣板整合、柱楣同顶 [P1]）；④门扇/伸缩门门体/道闸启闭机构记档
 *      不建模（T025 冻结域 + T005 动画联动位——穿越口无启闭构件，通行负
 *      空间即身份；门体高 1.6 参照谱 #10 记档不建）；⑤门卫室记档不建模
 *      （028.2 岗亭域内——同场语境记档，[P1][P3] 贴邻/独立两做法）；⑥楣面
 *      水平分缝线条/铝板分缝归材质面（Step 2 裁定）不建几何；⑦门洞两侧短
 *      墙段/围墙栅栏联动读向记档不建模（[P3] 黑铁栅栏围墙连续语境——连续
 *      竖向界面归 028.7 景墙域多实例并置消费）；⑧文字/LOGO 贴图不建模（牌
 *      板以构件形制承证牌匾位）；⑨柱础地下基础（#15）不可见不建；⑩双柱组
 *      /门卫房代柱变体（[P1][P3]）不建；⑪牌板高 0.45/凸出楣面 0.02/柱础
 *      出台 0.05 = 资产私有结构常量（非契约位——工程定档档）。
 * 材质分层表（materialIndex → 部件分区 → 材质面语义；分层划分与 groups
 *      结构 = Step 1 冻结面；底材值为 Step 1 冻结值；配方 = Step 2 裁定
 *      〔任务书待裁决位 8——**零新键：一换键一直复用一 plain**，2026-11-08：
 *      0 组涂装 paint-matte-fade 直复用〔氟碳喷涂铝单板 Spec §5 现代主调与
 *      喷涂漆/静电粉末喷涂做法域同构——028.2 围护板/028.3 板面先例链第四
 *      消费者：标识牌→岗亭→配电柜→门架；橘皮颗粒 + 轻日晒褪色承载氟碳
 *      三涂面；盒式六面帧 v=高度轴成立位——柱身四侧面 v=Y 竖直褪色成立 +
 *      门楣 ±Z 大面（第一身份面）v=Y 成立 + 楣 ±Y 顶底面 v=Z 沿进深向
 *      ±0.035 于 4.0m+ 高带消费距不可辨（028.2 檐顶/028.3 檐板同取舍记档）；
 *      metal-brush-pole 否决——拉丝沿 v 长轴，柱身成立而门楣横板 ±Z 大面
 *      读作竖向拉丝与横楣轴向 X 相反 + 氟碳喷涂非拉丝饰面做法域；grain-fine
 *      占位否决——各向同性无褪色层，大面日晒褪色为喷涂漆谱系键第一身份层
 *      （028.3 板面同构位直陈）〕+ 1 组深色结构 grain-fine 直复用保持〔深色
 *      哑光涂装微颗粒 = 028.3 百叶暗背板/黑边衬底做法域同构——柱础 0.25m
 *      矮带 + 收边 0.06m 薄板小件面各向同性帧安全；消费者序第七资产：灯壳
 *      →翻盖板→配电柜百叶/基座→亭宝顶→桥石栏杆→景墙墙面/横带→门架深色
 *      结构〕+ 2 组牌位 plain 不注入〔028.3 牌面白同则：标识面纯色读向——
 *      牌板为文字/LOGO 承载位（文字不建模、构件形制承证），中距牌位色带
 *      纯色辨识承重，注入颗粒伤害标识辨识 + 最小集纪律 12 tri 小面不占
 *      program 槽〕，见 facilityMaterials 模块头 T028.8 记档段）：
 *      0 金属涂装组（柱身 ×2 + 门楣横板 —— 3 部件预合并单组）
 *                    —— 氟碳铝单板/涂装金属主调（Spec §5 现代主调 [17][P1]）
 *                    ——paint-matte-fade / <色卡>/0.2/0.6（半哑金属涂装——
 *                    028.3 金属基调 metalness 0.2 同档 + #21 高光/哑光谱哑光端）
 *                    ——**preset 消费面（唯一随卡变层）：只改涂装组底材
 *                    color，分层划分与几何不变（跨卡几何恒等，跨卡共享
 *                    program）**
 *      1 深色结构组（柱础 ×2 + 楣顶收边板 —— 3 部件预合并单组）
 *                    —— 深灰结构色：grain-fine #3a3d41/0.2/0.65
 *                    （[P1] 顶面深色收边线 + 柱脚基座深色带判读——工程定档；
 *                    **跨卡恒定** = 结构收边色，柱楣变硷边不变）
 *      2 标识牌位组（牌板 ×1）
 *                    —— 深色牌面：plain 不注入 #34383b/0/0.6（「大门上
 *                    应标有企业标识」[4] 承载位——文字不建模，中距牌位色带
 *                    读向；**跨卡恒定** = 标识点缀位非基调面）
 *      三组分层记档：6 部件按材质面预合并 3 groups（同面合并档——028.7 两段
 *      合并同则，大体量件 draw call 纪律）；牌位独立于深色结构组 = plain 纯色
 *      位的分层接线面（Step 2 裁定落位——独立分层保留裁定面的兑现）。
 * 色卡消费（Spec §5 色卡证据节 + #21 色名谱承重锚——色名谱 Verified（银白/
 *      银灰/白/灰/黑氟碳涂装域双源）/ 色值无标定源：按 D44 #7 建卡〔028.4 瓦
 *      色/028.6 桥石/028.7 墙石三先例——域 Verified 建卡 + 色值工程侧定档
 *      记档〕；任务书待裁决位 9）：build 消费 params.preset，未知卡 id 宽容
 *      回退 default（读侧归一 resolveDeclaredPreset 已兜底一层，build 防御面
 *      只认本资产两卡，缺省路径逐位一致）；只改 0 组涂装底材 color（柱楣变
 *      础边不变——D44 #1「冠变干不变」建筑件第八例：028.3 板变框不变/028.4
 *      瓦变木不变/028.5 木变栓不变/028.7 墙变带不变——门架基调面 = 柱身 +
 *      门楣金属涂装面），1/2 组跨卡恒定。卡值私有域（Spec #21 + [P1] 照片
 *      判读）：
 *      default    银白 #c9cdd1 —— 氟碳铝单板银白/闪银域（#21 色名谱双源 +
 *                   [P1] 白柱白楣主调判读；#21 域 Verified / 色值 Inferred
 *                   工程定档）
 *      dark-grey  深灰 #3f4347 —— 灰/黑涂装域（#21 色名谱 + [P1] 深色收边
 *                   现代深色门架档；#21 域 Verified / 色值 Inferred 工程定档）
 *      红色/金色标识字 = 点缀位不建卡（Spec §10「标识字牌红/金色为点缀位」
 *      ——字色随文字建模归后续，牌板深色承载）。
 * LOD 记档（architecture.md §3 + 任务书待裁决位 10）：缺省单档（不声明
 *      levels/representations = 单档 'high'）；无格栅类阵列——未来多档需求
 *      出现时降档策略 = 合并档语义记档（楣面分缝/收边线细节归材质面已无
 *      几何细节可降，轮廓体〔柱/楣/牌位〕各档保留）；多档派生需求出现 =
 *      复查路由信号（首版不实装）。
 * 面数账目（实测口径，工程记录——任务书待裁决位 10 单件 ≤1500 tri 单体线）：
 *      **84 三角面** / 顶点 132（索引 merge——全 Box 部件；两卡同几何——
 *      preset 不换面数）＝ 金属涂装组 **36**（柱身 2 Box + 门楣 1 Box）+ 深色
 *      结构组 **36**（柱础 2 Box + 楣顶收边 1 Box）+ 标识牌位组 **12**（牌板
 *      1 Box）；包围盒 X 9.76（收边全长 = 柱中线距 8.7 + 2×出挑 0.5 + 2×出台
 *      0.03）/ Z 0.80（**柱础全深主导** = 柱 0.7 + 2×出台 0.05；收边 0.76 与
 *      牌板 0.74 共界内）/ 高 5.0（高度链 = 净高 4.0 + 楣段 1.0）；minY ≈ 0
 *      （柱础底面贴地全底
 *      就位——float32 残差〔柱础中心 0.125 非二进精确，028.5/028.7 同型〕，
 *      测试 6 位容差锁）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象）；合并后部件中间体即弃；变体（jitter）不
 *      进 build；scaleJitter 0 显式声明 = **门洞模数/净高强条/总高/楣段比例是
 *      身份承重面不做缩放抖动**（工程产品簇形制统一语义，廊架/连廊/桥/墙同型
 *      先例）——seed 变体护栏钳制带记档（Spec §7 五轴，首版静态直构无 seed
 *      形变）：门洞净宽钳制（车行 ≥4.0 消防 / 人行 ≥1.8 公园值）｜门楣净高
 *      ≥4.0 强条｜总高三档谱位（2.8–4 常规 ↔ 4–8 加强 ↔ 8–20 形象）｜不跨
 *      平直 ↔ 弧形楣端点、不跨钢构 ↔ 传统石作主材质端点；单槽形态族（无形态
 *      变体，变体 = 色卡）——seed/preset 参数化构建路径声明闸门与批 A 锥同
 *      语义（shapeFamily 缺声明 → 池键无卡段同桶 + build 收不到 preset，色卡
 *      静默失效）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DEFAULT_COLOR_PRESET_ID, type ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import { createFacilityFineGrainMaterial, createFacilityMattePaintMaterial } from '../materials/facilityMaterials';
import type { ProceduralBuildParams } from '../types';
import type {
  ArchitectureBeamProfile,
  ArchitectureColumnProfile,
  ArchitectureEnclosureProfile,
  ArchitectureFrameProfile,
  ArchitectureRooflineProfile,
  ArchitectureSignageProfile,
} from '../architecture/pergolaShapeProfile';

/** 金属涂装基调色卡（preset 私有域——build 只改 0 组涂装底材〔柱楣变础边不变〕；
 *  swatch 与此同源；Spec #21 色名谱 Verified / 色值 Inferred 工程定档 D44 #7） */
const COATING_PRESETS: Record<string, number> = {
  [DEFAULT_COLOR_PRESET_ID]: 0xc9cdd1, // 银白（默认卡）：氟碳铝单板银白/闪银域（#21 色名谱 + [P1] 白柱白楣主调）
  'dark-grey': 0x3f4347, // 深灰：灰/黑涂装域（#21 色名谱 + [P1] 深色收边现代深色门架档）
};

/** 深色结构组底色（跨卡恒定层——[P1] 顶面深色收边线 + 柱脚基座深色带判读，工程定档） */
const STRUCTURE_DARK_COLOR = 0x3a3d41;
/** 标识牌位底色（跨卡恒定层——名称标识承载位深色牌面，「大门上应标有企业标识」[4]） */
const SIGNAGE_PLATE_COLOR = 0x34383b;

/** 门架资产私有结构常量（非契约位——构造细节量级为工程定档档） */
const PLINTH_SETOUT = 0.05; // 柱础基座四周出台（接地构造层出台观感——工程定档，028.7 勒脚出台同构位）
const PLATE_PROTRUSION = 0.02; // 标识牌板凸出楣面前后量（构件形制承证的凸厚——工程定档）
const PLATE_HEIGHT = 0.45; // 牌板高（#19 字高 0.5–0.6 量级近似档——牌板含字高余量，工程定档）

/**
 * 门架形态定档（ArchitectureShapeProfile 契约第八消费者——**组交集 +
 * 字段级交集·纯交集零新组**：Frame 字段级〔bays/columnSpacing 门洞开口模数
 * 位移 + clearHeight 车行门洞净高第八谱位；frameDepth 不消费〕+ Column 全双
 * 〔门柱方柱〕+ Beam 全三〔门楣横梁语义位移 + cantilever 楣端出挑〕+ Signage
 * 全三〔hasSignage=true 真分支第二例——警示组合 ↔ 名称标识位语义位移〕+
 * Enclosure 字段级〔baseHeight 接地构造层第五数据点〕+ Roofline 字段级
 * 〔eaveOverhang 楣顶收边出台第五数据点 + capHeight 收边段高〕；契约只定
 * 参数位，全部数值依据与本注释为资产私有——推导链见模块头「尺寸定档」段，
 * Spec @1.0 §2 承重锚 → 字段映射逐值引注；对账记档见契约文件头第八消费者节）。
 */
export const ENTRANCE_GATE_PROFILE: Pick<ArchitectureFrameProfile, 'bays' | 'columnSpacing' | 'clearHeight'> &
  ArchitectureColumnProfile &
  ArchitectureBeamProfile &
  Pick<ArchitectureEnclosureProfile, 'baseHeight'> &
  Pick<ArchitectureRooflineProfile, 'eaveOverhang' | 'capHeight'> &
  ArchitectureSignageProfile = {
  // ── 框架布局（Frame 组字段级——单跨门洞退化档；frameDepth 不消费：单排双柱
  //    门架无双排柱列距，谱位分化记档见契约头注）──
  bays: 1, // 单跨门洞（岗亭/亭同型柱列延展退化档——门架无多开间延展）
  columnSpacing: 8.7, // 柱中线距（门洞开口模数语义位移：净宽 8.0 + 柱宽 0.7 跨组闭合，测试锁）
  clearHeight: 4.0, // 门楣净高（#4 消防净空 ≥4.0 强条 + #5 施工钢门 4m 下限双锚同值闭合——车行门洞净高第八谱位）
  // ── 立柱（Column 组全双——门柱方柱）──
  columnWidth: 0.7, // 柱截面宽（#14 柱宽谱 0.6–1.2 独立柱档 + [P3] 0.6–0.7 比读上沿；柱高:宽 7.1:1 落 #18）
  columnDepth: 0.7, // 柱截面深（方柱等宽——[P1] 白方柱主流档）
  // ── 门楣横梁（Beam 组全三——主梁对架 ↔ 钢构横楣跨接语义位移）──
  beamWidth: 0.7, // 楣 Z 向厚（垂直梁轴水平尺寸 = 与柱同深平接——工程定档）
  beamHeight: 0.94, // 楣板段高（不含收边；楣段/总高 20% 加强档标识面量工程定档——#17 大档 12–14% 偏厚记档）
  beamCantilever: 0.5, // 楣端越柱中线出挑（#17 出挑 0.5–1 倍柱宽带内下段 = 0.71 倍柱宽——楣端越柱外缘 0.15 可读）
  // ── 围护分段（Enclosure 组单字段——接地构造层第五数据点；panelThickness
  //    不消费：门架非围护界面「零围护」端点）──
  baseHeight: 0.25, // 柱础基座段高（接地构造层出露段——#15 地下基础不可见不建；工程定档量级档）
  // ── 檐顶线（Roofline 组字段级——楣顶收边出台第五数据点；roofSpaceHeight
  //    不消费：无吊顶构造段，高度链跨组闭合归测试）──
  eaveOverhang: 0.03, // 收边四周出台（[P1] 顶面深色收边线判读——工程定档）
  capHeight: 0.06, // 收边段高（楣结构顶至收边顶——工程定档）
  // ── 名称标识位（Signage 组全三——hasSignage=true 真分支第二例：警示组合
  //    ↔ 大门名称标识位语义位移，「大门上应标有企业标识」[4]）──
  hasSignage: true, // 牌位开关（false = 无牌楣面变体档；牌板 = 名称标识承载体，文字不建模）
  signageWidth: 4.0, // 牌板宽（净宽半量级——[P1] 立体校名横排 + #19 字高语境；工程定档）
  signageCenterHeight: 4.7, // 牌位中心离地（楣段上部带——[P1]「位于门楣上部最高段附近」；语义位移 = 离地起算）
};

export const meta: ProceduralAssetMeta = {
  id: 'asset_entrance_gate',
  name: '入口门架',
  category: 'building', // UI 分栏（现行分组键 D23.4）：进既有 building 栏（廊架/岗亭/配电柜/亭/连廊/桥/墙同栏）
  tags: ['建筑', '入口门架', '大门', '园区大门', 'entrance gate'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  // 全向摆放（门洞朝向由 rotationJitter 全向 + 场景摆位定）；scaleJitter 0 显式声明 =
  // 门洞模数/净高强条/总高/楣段比例是身份承重面不做缩放抖动（廊架/连廊/桥/墙同型先例）；
  // 金属涂装色相不漂（双卡域固定）省略 hueJitter
  variants: { scaleJitter: 0, rotationJitter: 180 },
  taxonomy: { category: 'architecture', family: 'structure' }, // 建筑件域第八消费者（T028.8——既有值零新增：廊架/岗亭/配电柜/亭/连廊/桥/墙同值）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: '银白', swatch: '#c9cdd1' }, // swatch 与涂装默认卡底色同源（COATING_PRESETS default 行）
    { id: 'dark-grey', label: '深灰', swatch: '#3f4347' }, // 灰/黑涂装副卡（Spec #21 色名谱 + [P1] 深色收边现代档）
  ],
  // 单槽形态族（无形态变体，变体 = 色卡）——seed/preset 参数化构建路径的声明
  // 闸门：resolvePoolKey / ProceduralSourceCache 均以 shapeFamily 为 seed/preset
  // 声明面（无此声明 → 池键无卡段同桶 + build 无参收不到 preset，色卡静默
  // 失效；批 A 交通锥教训）。presets 声明必须伴随本声明。
  shapeFamily: { size: 1 },
  proceduralProfile: { heightRange: { min: 5.0, max: 5.0 }, widthRange: { min: 9.76, max: 9.76 } }, // 细模包围盒实测（高 5.0 高度链顶 / 宽 = X 9.76 收边全长）
  triangleCount: 84, // 实数 = 单档结构计数（涂装组 36 + 深色结构组 36 + 牌位组 12，见模块头面数账目）
};

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.preset = 色卡 id：未知卡一律默认卡（缺省路径逐位一致——只改 0 组
  // 涂装底材 color 柱楣变础边不变；params.seed 不消费——静态构筑物确定性直构）
  const card = params?.preset ?? DEFAULT_COLOR_PRESET_ID;
  const coatingColor = COATING_PRESETS[card] ?? COATING_PRESETS[DEFAULT_COLOR_PRESET_ID];
  const p = ENTRANCE_GATE_PROFILE;

  // ── 派生几何参数（跨组闭合链：净宽 = columnSpacing − columnWidth；总高 =
  //    clearHeight + beamHeight + capHeight；楣全长 = columnSpacing + 2×
  //    beamCantilever——三者均测试锁）──
  const axisX = p.columnSpacing / 2; // 柱中线位 ±4.35
  const lintelBottom = p.clearHeight; // 楣底 = 净高顶（4.0——车行门洞净空上界）
  const lintelTop = p.clearHeight + p.beamHeight; // 楣板顶（4.94）
  const totalHeight = p.clearHeight + p.beamHeight + p.capHeight; // 总高（5.0——收边顶）
  const lintelLength = p.columnSpacing + 2 * p.beamCantilever; // 楣全长（9.7——含两端出挑）

  const coatingParts: THREE.BufferGeometry[] = []; // 金属涂装组（柱身 + 门楣——preset 消费面）
  const structureParts: THREE.BufferGeometry[] = []; // 深色结构组（柱础 + 楣顶收边——跨卡恒定层）
  const signageParts: THREE.BufferGeometry[] = []; // 标识牌位组（牌板——跨卡恒定层）

  // ── 柱础基座 ×2（接地构造层——四周出台，底面贴地 y=0 就位语义）──
  for (const side of [-1, 1]) {
    const plinth = new THREE.BoxGeometry(
      p.columnWidth + 2 * PLINTH_SETOUT,
      p.baseHeight,
      p.columnDepth + 2 * PLINTH_SETOUT,
    );
    plinth.translate(side * axisX, p.baseHeight / 2, 0);
    structureParts.push(plinth);
  }

  // ── 柱身 ×2（方柱——柱础顶至楣顶：柱楣同顶 [P1]，柱身贯穿楣板段正交满叠）──
  for (const side of [-1, 1]) {
    const post = new THREE.BoxGeometry(p.columnWidth, totalHeight - p.baseHeight, p.columnDepth);
    post.translate(side * axisX, p.baseHeight + (totalHeight - p.baseHeight) / 2, 0);
    coatingParts.push(post);
  }

  // ── 门楣横板（大跨平直横板——跨接双柱 + 两端出挑；楣段与柱身重叠段正交满叠）──
  const lintel = new THREE.BoxGeometry(lintelLength, p.beamHeight, p.beamWidth);
  lintel.translate(0, lintelBottom + p.beamHeight / 2, 0);
  coatingParts.push(lintel);

  // ── 楣顶收边板（[P1] 顶面深色收边线——四周出台深色盖板，顶 = 总高高度链顶）──
  const capTrim = new THREE.BoxGeometry(
    lintelLength + 2 * p.eaveOverhang,
    p.capHeight,
    p.beamWidth + 2 * p.eaveOverhang,
  );
  capTrim.translate(0, lintelTop + p.capHeight / 2, 0);
  structureParts.push(capTrim);

  // ── 名称标识牌板（hasSignage 开关位真实消费点：false = 无牌楣面变体档——
  //    楣段上部带凸出前后，牌板 = 名称标识承载体〔文字不建模〕）──
  if (p.hasSignage) {
    const plate = new THREE.BoxGeometry(p.signageWidth, PLATE_HEIGHT, p.beamWidth + 2 * PLATE_PROTRUSION);
    plate.translate(0, p.signageCenterHeight, 0);
    signageParts.push(plate);
  }

  // ── 三组合并（同面部件预合并 → 材质面再组 = 3 groups 静态合批档）──
  //    全 Box 索引几何（组内属性集一致——与 028.7 非索引对齐路径不同，索引
  //    merge 面数计数走 index.count/3）
  const coatingGroup = mergeGeometries(coatingParts, false);
  const structureGroup = mergeGeometries(structureParts, false);
  const signageGroup = mergeGeometries(signageParts, false);
  for (const part of coatingParts) part.dispose(); // 合并拷贝数据，部件中间体即弃
  for (const part of structureParts) part.dispose();
  for (const part of signageParts) part.dispose();
  if (!coatingGroup || !structureGroup || !signageGroup) throw new Error(`程序化资产 ${meta.id} 部件合并不兼容（Box 索引属性集应一致）`);
  const merged = mergeGeometries([coatingGroup, structureGroup, signageGroup], true); // groups 顺序 = 输入顺序（0 涂装 / 1 深色结构 / 2 牌位）
  coatingGroup.dispose();
  structureGroup.dispose();
  signageGroup.dispose();
  if (!merged) throw new Error(`程序化资产 ${meta.id} 材质面合并不兼容`);

  // 材质底材（Step 1 冻结值 × Step 2 裁定注入——零新键：涂装 paint-matte-fade
  // 直复用〔氟碳喷涂做法域 028.2/028.3 先例链第四消费者〕/ 深色结构 grain-fine
  // 直复用保持〔深色哑光涂装微颗粒 028.3 同构〕/ 牌位 plain 不注入〔028.3 牌面白
  // 同则——标识面纯色读向〕，见模块头材质分层表注记）
  const coating = createFacilityMattePaintMaterial({ color: coatingColor, metalness: 0.2, roughness: 0.6 }); // 柱身 + 门楣（preset 消费面——氟碳喷涂橘纹 + 轻日晒褪色）
  const structure = createFacilityFineGrainMaterial({ color: STRUCTURE_DARK_COLOR, metalness: 0.2, roughness: 0.65 }); // 深色结构（跨卡恒定——收边 + 柱础；深色哑光涂装微颗粒）
  const signage = new THREE.MeshStandardMaterial({ color: SIGNAGE_PLATE_COLOR, metalness: 0, roughness: 0.6 }); // 牌位深色牌面（跨卡恒定——标识面纯色读向不注入）
  return {
    geometry: merged,
    material: [coating, structure, signage], // 0 涂装组 / 1 深色结构组 / 2 牌位组
  };
}
