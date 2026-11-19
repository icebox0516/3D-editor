/**
 * runtime/procedural/assets/asset_deadwood.asset —— 程序化自然资产：枯倒木
 * （T027.4 自然小物第四例——躺卧残体轴，与树桩共材质语言承接；natural-prop family
 * 第四消费者零扩）。
 *
 * 身份（Spec docs/research/deadwood-reference.md @1.0 §1）：枯倒木 = 死亡后以
 * **长轴躺卧**姿态留存林地的木本残体——DB44/T 2347-2021：倒木 = 大头直径 ≥5cm、
 * 长 ≥1m、**偏离垂直 >45°** 的死木质残体。中距三要素 = 长轴躺卧（第一身份面）+
 * 树干形连续体（长圆柱干 + 皮/剥落谱 + **断口/皮沿长轴周向展开**）+ 自然置放
 * （长轴接触 + 苔覆上面带——苔覆位归 Step 2 材质侧）。
 *
 * ── 与 tree_stump 域界记档（任务书裁决位 7，族门横向预埋）──────────────
 * 竖桩（027.2）：径级体量域 D 0.20–0.60 × 高 0.20–1.00 + **顶部断面第一身份面**
 *   + 倾斜 ≤45°  ↔  躺倒（本资产）：**长轴体量域** L 1.3–4.0 × D 0.13–0.36 +
 *   断口/皮沿长轴周向展开 + **>45° 长轴贴地**。DB44 45° 倾斜界 = 权威域界断言
 *   ——本资产以 +X 长轴构造 + 水平主导包围盒保证（测试锁 X 展幅 ≥1.4×Y 展幅）；
 *   树桩侧 ≤45° 断言归其资产测试，横向并置帧归族门。
 *
 * ── 躺卧接触语义（第四种 minY 语义——本资产结构先例位，Spec §5）────────
 * **长轴接触**：minY 沿全长 ≈0（构造 = 底母线 y = −sink(t) 沿全长恒贴）+ 微陷带
 * 5–15cm（整体沉降/端沉——sinkRaw 带 [0.05,0.13] + sinkBias 大头端加深 + 比例
 * 钳制 ≤0.75R0 按大头径一次钳：小径级槽物理钳制〔陷深 ≤3/4 半径——P1 大头端
 * 半陷带内〕优先于绝对下界记档；细梢同沉入腐殖层〔P1/P3 梢端 dive〕）。四先例
 * 并置：置石 ≥10cm 座埋 ∥ 野石 1/5–1/3 球嵌 ∥ 树桩根盘接地 ∥ **倒木长轴接触**
 * （非单点座埋、非整体下陷——测试锁沿长站位底缘连续贴地带）。风倒型根盘抬起端
 * （槽 1）= 长轴微斜但整体躺卧（P2：根盘端抬 + 冠端着地——测试锁冠段接触 + 根端
 * 站位抬起）。
 *
 * ── 逐槽差异轴记档（形态类 × 径级 × 长径比，Spec §3/§8）──────────────
 *  槽  型（Spec §3）          D 大头径     长径比 L/D    端面            tri
 *  0  折倒整倒木·中径          0.16–0.24   7–11          撕裂×2          600
 *     （无参锚点槽——P1/P3 撕裂断端长倒木；散布主力位）
 *  1  风倒整倒木·带根盘·大径   0.26–0.36   8.5–11        根盘+撕裂       788
 *     （P2 门式翻起——根盘直径 4–8×D #11 + 立面高 1.2–2.2×D〔定性带〕）
 *  2  腐朽纵裂两半·中大径      0.20–0.30   6.5–10        破碎×2+弦面    470
 *     （P1 纵裂两半并列——D 形半壳弦面朝上；断口中段 1–3m 消费带 #5）
 *  3  伐倒截段·大径            0.24–0.34   2.2–3.0       锯切×2          520
 *     （#14 段长 ≈2–3 倍径 + P8 锯切面平整）
 *  4  伐倒截段·中径            0.13–0.19   2.0–2.8       锯切×2          520
 *  5  腐朽碎段                 0.18–0.28   2.0–3.0       破碎×2          324
 *     （§3 解体型碎段短径比 2–3:1 + P1 前景碎块 Ⅳ–Ⅴ 级）
 * 体量域记档：全槽 D ⊂ 城市带 0.10–0.40（#6）；长木类覆盖断口中段 1–3m 消费带
 * （#5）；整倒木 3–12m 带上段（>4m）需 >12:1 细长比（超照片带 #12 [6,12]）或
 * >0.40 径级（超城市带 #6）——带锚交集外**不建，记档归族门横向评估**。枯枝簇
 * 不进槽谱（终审裁决位 1：DB44 大枯枝独立类 + 消费异轴——记档归后续）。腐解度
 * Ⅰ–Ⅴ 连续谱 = 双卡轴非槽轴（§8 护栏：腐解度跨相变体即卡变体）。
 *
 * ── 变体机制（两级确定性，D19）────────────────────────
 * shapeFamily { size: 6 }：对象 seed → shapeSlotOf(seed, 6) 选槽（架构自动路由）
 * → build 收 morphSeedOf(assetId, slot) → mulberry32 派生形变参数。**rng 消费
 * 顺序即契约**：全部 rng 消费集中在 deriveDeadwoodMorph（固定序 draw——干身
 * 公共 29 + 纵裂偏距 1〔split 槽〕+ 端面 5×2〔按端类，槽内恒定〕+ 根盘 8〔槽 1〕
 * ，结构计数槽内恒定——轮廓波 3/沿轴起伏波 2），几何生成本体零 rng——同
 * morphSeed 逐位一致。params.seed 缺省回落 morphSeedOf(id, 0)（slot-0 锚点，
 * 027.1–027.3 先例同构）；非槽种子回落 slot-0 谱位消费该种子。
 *
 * ── 形态护栏（参数域钳制带互不相交——027.1/027.3 先例）──────────────
 * ① 长径比带互不相交：长木类（0/1/2 ⊂ #12 [6,12]，min 6.5）> 短段类（3/4/5 ⊂
 *   #14+§3 碎段 [2,3]，max 3.0）——整木 ↔ 段木不可同槽跳变；
 * ② 断口读向带互不相交（027.2 水平↔撕裂同则移植）：锯切端总变幅（微倾
 *   tan(sawTilt)×R + 起伏 sawVar ≤0.04×D）< 撕裂/破碎坡降下界（≥0.25×D）
 *   ——平整锯切 ↔ 撕裂阶梯不可同槽跳变；
 * ③ 根盘直径比钳制 #11 [4,8]（槽 1 全采样）+ 谐律钳制 plateW ≤ 0.75L（工程
 *   谐律非 Spec 锚——槽 1 ratio ≥8.5 ⇒ #11 带上界可达性保持）；
 * ④ 同 seed 族不跨形态类端点（§8）：槽即形态类——形态类槽隔离恒真。
 *
 * ── 材质分层表（materialIndex → 部件 → 材质；Step 2 落位，park-shader-agent
 *    2026-11-01——stump 三配方承接裁定：皮/断面直复用 + 苔覆新键，见下「Step 2
 *    承接裁定记档」）──────────────────────────────────────────────
 *      0 皮（干身壳 + 根盘体〔帽/缘带/根脊位移〕）——preset 消费面（唯一基调面）：
 *        default 新鲜皮 灰褐 #6e6357 / roughness 0.92 + **stump-bark 直复用**
 *                  （027.2 键——camphor 纵裂语言同域直承接：u 周向 × v 沿轴沟槽
 *                  方向在躺卧干身语义不变〔皮沟沿干轴恒真〕；基部暗带 v=0 = 大头端
 *                  ↔ Spec §5 端部沉陷「大头端半陷腐殖土」恰对位——直复用裁定成立）
 *        decayed 腐朽皮 暗灰褐 #57524b / roughness 0.97 + **deadwood-bark-decayed
 *                  新键**（T027.4 增补——剥落谱/灰白风化语言承接 + **苔覆 u 域周向
 *                  重力梯度带新表达**：Spec §6 上面 70–90% → 侧面 20–50% 递减 →
 *                  底面 0–5%，覆位语境链第三数据点〔树桩侧面带 ∥ 野石均匀带 ∥
 *                  倒木上面梯度带〕——027.3 覆位语境反转先例判据：语境不同即新键，
 *                  stump-bark-decayed 的 v 位置带直复用记档否决；苔绿通道比与
 *                  stump 同源 #57524b→#7b8760）
 *      1 断面/裂面（锯切/撕裂/破碎端面 + 纵裂弦面）——**恒色不入卡**（027.2
 *        「皮变断面不变」同则）：浅黄白 #c8b892 / roughness 0.85 + **stump-face
 *        直复用**（两卡共享键——端面 v=ρ 极坐标环带直消费帧〔锯切年轮面 P8〕；
 *        纵裂弦面经 uv 折叠消费同一帧，见下 uv 策略）
 * 双卡色值语言与卡语义对齐 027.2 tree_stump 两卡（default Ⅰ–Ⅱ 新鲜 / decayed
 * Ⅲ–Ⅴ 腐朽——Spec §8 + §4 五级判据链）；分区组数恒 2（全槽全卡——分区数不随
 * 卡变，027.2 先例）。根盘体并入组 0（皮/根同语言——盘面独立相未表达：盘面土/
 * 根脊土色相、断面/端面苔覆〔Spec §6 端面 20–30%〕与 027.2 观察位同未表达，
 * 记档回传）。**default 卡无苔覆 = 设计取舍记档**（非缺口）：DB44 判据链苔藓
 * Ⅲ 级起始（Ⅲ「树皮上出现苔藓」→ Ⅳ「被苔藓覆盖」）——default = Ⅰ–Ⅱ 皮上
 * 无苔生物学成立，苔覆差异全由 decayed 卡梯度带承载（stump-bark 无苔键位直
 * 复用零改动即得）。
 *
 * ── Step 2 承接裁定记档（任务书裁决位 3——简报核心裁决位）────────────────
 * stump-bark：**直复用**（皮语言域相同——同木本衍生残体 + 同 camphor 引用先例 +
 * 沟槽方向语义躺卧不变；「引用非复制」参数面〔沟距固定 u 频率〕沿 027.2 先例）。
 * stump-bark-decayed：**新键 deadwood-bark-decayed**（剥落/灰白/腐朽语言逐段承接
 * STUMP_BARK_SURFACE_GLSL 与剥落谱零改动；苔覆带 v 位置带 → u 周向梯度带语境反转
 * ⇒ 独立键；零新配方不成立——新配方最小集 1 键）。
 * stump-face：**直复用**（端面极坐标帧直消费；例外位 = 纵裂弦面——原 v=弦位线性
 * 帧下心材暗带会落单侧缘，**弦面 uv 折叠 v = 2|弦位−0.5|** 处置：弦中〔近髓〕v=0
 * 心材暗带沿弦中、两缘 v=1 rim 暗化对称——劈裂面环带沿长轴 + 关于髓线镜像 = 现实
 * 几何正确〔劈裂面过近髓平面，环迹两侧对称〕；折叠属本资产 build 内弦面 uv 赋值
 * 微调，几何生成本体/结构计数/rng 序零改动）。
 * 跨资产 program 收敛记档：default 卡与 asset_tree_stump default 共享 facility:
 * stump-bark program、断面两资产共键——设计内去重（027.2「复用优先」谱系纪律）。
 *
 * ── uv 策略（Step 2 配方依赖）+ 苔覆帧朝向记档────────────────────
 * 干身 u = 0.5 + ψ/τ（ψ = **自重力上面**的方位角——u=0.5 恒为重力上面，seed
 * 形变不移帧；缝 u=0/1 落底母线〔接地侧〕）。v = 沿长轴 t（0 大头端 → 1 梢端）。
 * **苔覆上面带 = 重力上面函数**（Spec §6：上面 70–90% → 侧面 20–50% 递减 →
 * 底面 0–5%）——材质侧以固定 u 带（周向覆率剖面）表达逐实例正确的周向梯度，
 * 帧对齐由测试锁（站点切片顶点 u≈0.5）。端面 u 同 ψ 约定、v = ρ 径向
 * （stump-face 环带直消费帧）；**纵裂弦面 u = 沿长轴 t / v = 2|弦位−0.5| 折叠**
 * （Step 2 处置：弦中〔近髓〕v=0 / 两劈缘 v=1——stump-face 心材暗带沿弦中、
 * rim 暗化两缘对称、环带沿长轴〔劈裂面环迹现实沿轴且关于髓线镜像〕；原线性
 * 弦位帧下心材带会落单侧缘——读向不成立处置记档见「Step 2 承接裁定记档」）；
 * 根盘 u = 0.5 + ψ/τ（同重力约定——盘缘上侧恒 u=0.5，decayed 卡苔覆梯度带在
 * 直立盘面上读作上缘苔带，P2 新鲜/后期苔覆读向兼容）、v = 径向 ρ。弧壳/端面
 * 在底母线处 u 环绕缝（0↔1）——配方需容忍环缝（野石先例同则；缝位覆率近零
 * 双避让）。uv 满 [0,1]²。
 *
 * ── 面数账（工程记录；单槽 ≤1500 线——任务书多分区资产上界档）────────
 * 结构计数槽内恒定：槽 0 = 壳 20×10×2=400 + 端面 2×(扇 20+带 2×40)=200 → 600；
 * 槽 1 = 壳 400 + 梢端面 100 + 根盘（帽 2×120 + 缘带 48）= 288 → 788；槽 2 =
 * 弧壳 14×10×2=280 + 弦面 5×10×2=100 + 端面 2×45=90 → 470；槽 3/4 = 壳
 * 20×8×2=320 + 锯切面 2×100=200 → 520；槽 5 = 壳 18×6×2=216 + 端面 2×54=108
 * → 324。meta.triangleCount = 788（多槽上界实数 = 槽 1）。canonical 槽实测
 * （探针）见 meta.proceduralProfile 注释。
 *
 * ── 散布消费位记档（T003 联动语义输入，Spec §7——记档非机制）──────────
 * 林下/林缘散置（单株长轴随机朝向——rotationJitter 180 承载）+ 溪畔/草地野趣
 * 点缀（截段或整段）；与野石同轴互补（石 = 无机聚簇级配 / 木 = 有机单株随机
 * 朝向）——散布机制冻结待排期。
 *
 * 边界：单档缺省（不声明 levels/representations；params.level 忽略——恒 high，
 * 请求他档回落本档为防御面）；每次调用 new 全部 geometry/material（所有权随调用
 * 移交调用方，缓存会 dispose，禁止模块级共享对象）；变体 jitter 不进 build
 * （meta.variants 声明放置侧 scale/rotation——全向朝向自由 + 比例散布；hueJitter
 * 不用——皮/断面色域由分层与色卡表达，hue 漂移会跨皮语言色相）；presetSplits
 * Geometry 不声明（色不进几何——两卡 geometry 逐位同构）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mulberry32 } from '../../../core/random';
import { DEFAULT_COLOR_PRESET_ID, morphSeedOf, type ProceduralAssetMeta } from '../../../domain/assets';
import {
  createFacilityDeadwoodBarkDecayedMaterial,
  createFacilityStumpBarkMaterial,
  createFacilityStumpFaceMaterial,
} from '../materials/facilityMaterials';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';

/** 槽差异轴规格（全部数值依据 = Spec @1.0 §2/§3/§5/§8——模块头「逐槽差异轴记档」表） */
export interface DeadwoodSlotSpec {
  /** 形态类（Spec §3 四型；伐倒遗留型 = logged 截段、解体型 = split/chunk——槽即形态类，seed 不跨槽） */
  form: 'snap' | 'windthrow' | 'split' | 'logged' | 'chunk';
  /** 大头径带 D（米）——Spec #6 城市带 10–40cm；全槽并集 ⊂ 带 */
  diameter: [number, number];
  /** 长径比带 L/D——护栏轴①：长木类 ⊂ #12 [6,12] / 短段类 ⊂ #14+§3 [2,3]，两类互不相交 */
  ratio: [number, number];
  /** 梢径/大头径带（干形锥度——整木收梢 / 段木近柱） */
  taper: [number, number];
  /** 微陷带（米，draw 值——Spec §5 5–15cm 判读级；构造钳 ≤0.75R0——长轴接触微陷，实现 = Math.min(sinkRaw, 0.75*R0)） */
  sink: [number, number];
  /** 端沉偏置上界（0..1——大头端加深比例；P1 端部沉陷变体） */
  sinkBias: number;
  /** 竖向挠曲带（×L——构造恒 ≥0（拱起）：minY 不超微陷带下探） */
  bowY: [number, number];
  /** 侧向挠曲带（×L——干形自然侧弯，不影响接触语义） */
  bowZ: [number, number];
  /** 断面椭圆度带（忌正圆机加工感） */
  ellipse: [number, number];
  /** 侧缘轮廓波幅度带（×R——低频瓣状；皮纹理细节归材质 Step 2） */
  lobAmp: [number, number];
  /** Y 向压扁带（失圆——腐解槽低带：外壳软化变形 P4/P5） */
  squashY: [number, number];
  /** 沿轴起伏带（×R——腐解槽高带：径向软化波) */
  bumpAmp: [number, number];
  /** 大头端面：'torn' 撕裂斜断 | 'saw' 锯切平整 | 'plate' 根盘（无端面） | 'broken' 破碎 */
  buttEnd: 'torn' | 'saw' | 'plate' | 'broken';
  /** 梢端面（根盘端不用于梢端） */
  farEnd: 'torn' | 'saw' | 'broken';
  /** 撕裂/破碎坡降带（×D——护栏轴②成员：下界 ≥0.25，与锯切总变幅互不相交） */
  tornDrop: [number, number];
  /** 端缘不齐带（×R——撕裂/破碎缘噪声；锯切槽取微带） */
  rimVar: [number, number];
  /** 锯切面微倾带（度——护栏轴②对偶端成员之一） */
  sawTilt: [number, number];
  /** 锯切面起伏带（×D——护栏轴②对偶端成员之二；总变幅 tan(tilt)×R+wobble < 0.25×D） */
  sawVar: [number, number];
  /** 根盘直径比带（×D——#11 三源夹逼 [4,8] 钳制 + 谐律 ≤0.75L；槽 1 唯一非零语义） */
  rootRatio: [number, number];
  /** 根盘立面高比带（×D——P2 照片定性带〔终审保守记档：不进硬约束轴〕） */
  plateHeight: [number, number];
  /** 根盘门式后倾带（度——「门式翻起」定性位，不进角度硬约束） */
  plateLean: [number, number];
  /** 周向分段（结构计数——全圆槽；split 槽用 arcCols） */
  radialSegs: number;
  /** 沿长轴分段（结构计数） */
  lengthSegs: number;
  /** 端面径向环数（结构计数） */
  endRings: number;
  /** 纵裂弧壳列数（结构计数——split 槽） */
  arcCols: number;
  /** 纵裂弦面列数（结构计数——split 槽） */
  chordCols: number;
  /** 根盘周向分段（结构计数——槽 1） */
  plateSegs: number;
  /** 根盘径向环数（结构计数——槽 1） */
  plateRings: number;
}

/** 6 槽差异轴表（见模块头「逐槽差异轴记档」——四型 × 径级三档 × 长径比两类互不相交） */
export const DEADWOOD_SLOTS: readonly DeadwoodSlotSpec[] = [
  { // 槽 0 折倒整倒木·中径（无参锚点槽——P1/P3 撕裂断端长倒木；散布主力位）
    form: 'snap', diameter: [0.16, 0.24], ratio: [7, 11], taper: [0.62, 0.75],
    sink: [0.05, 0.12], sinkBias: 0.35, bowY: [0.003, 0.01], bowZ: [0.005, 0.016],
    ellipse: [0.02, 0.08], lobAmp: [0.012, 0.03], squashY: [0.94, 1.0], bumpAmp: [0.008, 0.02],
    buttEnd: 'torn', farEnd: 'torn', tornDrop: [0.25, 0.5], rimVar: [0.04, 0.09],
    sawTilt: [0, 0], sawVar: [0, 0], rootRatio: [0, 0], plateHeight: [0, 0], plateLean: [0, 0],
    radialSegs: 20, lengthSegs: 10, endRings: 3, arcCols: 0, chordCols: 0, plateSegs: 0, plateRings: 0,
  },
  { // 槽 1 风倒整倒木·带根盘·大径（P2 门式翻起——根盘 4–8×D #11 + 立面高 1.2–2.2×D 定性带）
    form: 'windthrow', diameter: [0.26, 0.36], ratio: [8.5, 11], taper: [0.45, 0.68],
    sink: [0.05, 0.13], sinkBias: 0.3, bowY: [0.003, 0.01], bowZ: [0.005, 0.016],
    ellipse: [0.02, 0.08], lobAmp: [0.012, 0.03], squashY: [0.94, 1.0], bumpAmp: [0.008, 0.02],
    buttEnd: 'plate', farEnd: 'torn', tornDrop: [0.25, 0.5], rimVar: [0.04, 0.09],
    sawTilt: [0, 0], sawVar: [0, 0], rootRatio: [4, 8], plateHeight: [1.2, 2.2], plateLean: [2, 16],
    radialSegs: 20, lengthSegs: 10, endRings: 3, arcCols: 0, chordCols: 0, plateSegs: 24, plateRings: 3,
  },
  { // 槽 2 腐朽纵裂两半·中大径（P1 纵裂两半并列——D 形半壳弦面朝上；断口中段 1–3m 消费带）
    form: 'split', diameter: [0.2, 0.3], ratio: [6.5, 10], taper: [0.8, 0.95],
    sink: [0.05, 0.12], sinkBias: 0.35, bowY: [0.003, 0.01], bowZ: [0.005, 0.016],
    ellipse: [0.03, 0.09], lobAmp: [0.02, 0.045], squashY: [0.8, 0.92], bumpAmp: [0.03, 0.07],
    buttEnd: 'broken', farEnd: 'broken', tornDrop: [0.3, 0.6], rimVar: [0.06, 0.13],
    sawTilt: [0, 0], sawVar: [0, 0], rootRatio: [0, 0], plateHeight: [0, 0], plateLean: [0, 0],
    radialSegs: 0, lengthSegs: 10, endRings: 2, arcCols: 14, chordCols: 5, plateSegs: 0, plateRings: 0,
  },
  { // 槽 3 伐倒截段·大径（#14 段长 ≈2–3 倍径 + P8 锯切面平整年轮可见）
    form: 'logged', diameter: [0.24, 0.34], ratio: [2.2, 3.0], taper: [0.9, 0.98],
    sink: [0.05, 0.12], sinkBias: 0.3, bowY: [0.003, 0.01], bowZ: [0.005, 0.016],
    ellipse: [0.02, 0.08], lobAmp: [0.012, 0.03], squashY: [0.94, 1.0], bumpAmp: [0.008, 0.02],
    buttEnd: 'saw', farEnd: 'saw', tornDrop: [0, 0], rimVar: [0.008, 0.02],
    sawTilt: [0.8, 2.5], sawVar: [0.006, 0.018], rootRatio: [0, 0], plateHeight: [0, 0], plateLean: [0, 0],
    radialSegs: 20, lengthSegs: 8, endRings: 3, arcCols: 0, chordCols: 0, plateSegs: 0, plateRings: 0,
  },
  { // 槽 4 伐倒截段·中径（同 3 谱位径级下探——驳岸/旱溪床点缀位）
    form: 'logged', diameter: [0.13, 0.19], ratio: [2.0, 2.8], taper: [0.9, 0.98],
    sink: [0.05, 0.12], sinkBias: 0.3, bowY: [0.003, 0.01], bowZ: [0.005, 0.016],
    ellipse: [0.02, 0.08], lobAmp: [0.012, 0.03], squashY: [0.94, 1.0], bumpAmp: [0.008, 0.02],
    buttEnd: 'saw', farEnd: 'saw', tornDrop: [0, 0], rimVar: [0.008, 0.02],
    sawTilt: [0.8, 2.5], sawVar: [0.006, 0.018], rootRatio: [0, 0], plateHeight: [0, 0], plateLean: [0, 0],
    radialSegs: 20, lengthSegs: 8, endRings: 3, arcCols: 0, chordCols: 0, plateSegs: 0, plateRings: 0,
  },
  { // 槽 5 腐朽碎段（§3 解体型碎段短径比 2–3:1 + P1 前景碎块 Ⅳ–Ⅴ 级——破碎端/强失圆）
    form: 'chunk', diameter: [0.18, 0.28], ratio: [2.0, 3.0], taper: [0.8, 0.94],
    sink: [0.05, 0.12], sinkBias: 0.35, bowY: [0.003, 0.01], bowZ: [0.005, 0.016],
    ellipse: [0.03, 0.09], lobAmp: [0.02, 0.045], squashY: [0.78, 0.92], bumpAmp: [0.03, 0.07],
    buttEnd: 'broken', farEnd: 'broken', tornDrop: [0.3, 0.6], rimVar: [0.06, 0.13],
    sawTilt: [0, 0], sawVar: [0, 0], rootRatio: [0, 0], plateHeight: [0, 0], plateLean: [0, 0],
    radialSegs: 18, lengthSegs: 6, endRings: 2, arcCols: 0, chordCols: 0, plateSegs: 0, plateRings: 0,
  },
];

/** 单条轮廓/起伏波（确定性正弦分量——结构计数槽内恒定：轮廓波 3 / 沿轴起伏波 2） */
export interface DeadwoodWave {
  freq: number;
  phase: number;
  weight: number;
}

/** 撕裂/破碎端面形态（027.2 撕裂斜断机理承接——坡降沿方位量化 3 级台阶 + 端缘不齐） */
export interface DeadwoodTornEnd {
  kind: 'torn' | 'broken';
  /** 坡降（米——断口斜面高侧→低侧总降差；护栏轴②成员 ≥0.25×D） */
  drop: number;
  /** 坡降方位（rad） */
  az: number;
  /** 端缘不齐幅度（米——×R 带 draw） */
  rimAmp: number;
  rimPhase1: number;
  rimPhase2: number;
}

/** 锯切端面形态（伐倒遗留——P8 平整年轮面：微倾 + 微起伏，总变幅护栏 ≤0.04×D） */
export interface DeadwoodSawEnd {
  kind: 'saw';
  /** 微倾（rad） */
  tilt: number;
  tiltAz: number;
  /** 起伏幅度（米） */
  wobble: number;
  wobPhase1: number;
  wobPhase2: number;
}

export type DeadwoodEnd = DeadwoodTornEnd | DeadwoodSawEnd | null;

/** 风倒型根盘（P2 门式翻起——定性位：后倾角/立面高比不进硬约束轴） */
export interface DeadwoodPlate {
  /** 直径比（×D——#11 [4,8] 钳制 + 谐律 ≤0.75L） */
  rootRatio: number;
  /** 立面高比（×D——P2 定性带 1.2–2.2） */
  heightRatio: number;
  leanDeg: number;
  thickness: number;
  sink: number;
  ridgeAmp: number;
  bulge: number;
  ridgeAz: number;
}

/** 一根枯倒木的形态参数全集（deriveDeadwoodMorph 产物——纯数据，测试护栏消费面） */
export interface DeadwoodMorph {
  slot: number;
  /** 大头径 D（米——R0 = D/2） */
  diameter: number;
  /** 长径比（realized L/D ∈ 槽带——护栏轴①） */
  ratio: number;
  /** 干长 L（米 = D×ratio） */
  length: number;
  /** 梢径比（R1 = R0×taperR） */
  taperR: number;
  /** 微陷 draw 值（米——构造钳 ≤0.75R0；Spec §5 5–15cm 判读级） */
  sinkRaw: number;
  /** 端沉偏置（0..sinkBias 上界——大头端加深） */
  sinkBias: number;
  bowYAmp: number;
  bowYPhase: number;
  bowZAmp: number;
  bowZPhase: number;
  ellipse: number;
  ellipseAz: number;
  lobAmp: number;
  /** 侧缘轮廓波（3 固定波——结构计数槽内恒定） */
  lobes: DeadwoodWave[];
  squashY: number;
  bumpAmp: number;
  /** 沿轴起伏波（2 固定波——结构计数槽内恒定） */
  bumps: DeadwoodWave[];
  /** 纵裂弦偏距角（rad——split 槽唯一非 0：弧张 = π+2×excess；余槽 0） */
  splitExcess: number;
  butt: DeadwoodEnd;
  far: DeadwoodEnd;
  plate: DeadwoodPlate | null;
}

const TAU = Math.PI * 2;
const DEG = Math.PI / 180;
const lerp = (band: readonly [number, number], t: number): number => band[0] + t * (band[1] - band[0]);
const wrapPi = (x: number): number => {
  let d = x % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return d;
};

/** 端面 draw（5 固定序——撕裂/破碎：坡降/方位/缘幅/缘相×2；锯切：倾角/倾方位/起伏/相×2；槽内端类恒定 ⇒ 消费次数恒等） */
function deriveEnd(
  kind: DeadwoodSlotSpec['buttEnd'] | DeadwoodSlotSpec['farEnd'],
  spec: DeadwoodSlotSpec,
  D: number,
  R0: number,
  rng: () => number,
): DeadwoodEnd {
  if (kind === 'plate') return null; // 根盘端无断口端面（盘体另绘）
  if (kind === 'saw') {
    return {
      kind: 'saw',
      tilt: lerp(spec.sawTilt, rng()) * DEG,
      tiltAz: rng() * TAU,
      wobble: lerp(spec.sawVar, rng()) * D,
      wobPhase1: rng() * TAU,
      wobPhase2: rng() * TAU,
    };
  }
  return {
    kind,
    drop: lerp(spec.tornDrop, rng()) * D,
    az: rng() * TAU,
    rimAmp: lerp(spec.rimVar, rng()) * R0,
    rimPhase1: rng() * TAU,
    rimPhase2: rng() * TAU,
  };
}

/**
 * (slot, seed) → 形态参数（纯函数；**rng 消费顺序即契约**）：固定序 draw（干身公共
 * D/长径比/锥度/微陷/端沉偏置/挠曲×4/椭圆×2/轮廓幅/轮廓波×3×3/压扁/起伏幅/
 * 起伏波×2×3/[纵裂偏距]/端面×2 组/根盘组），槽内结构计数恒定 ⇒ 消费次数槽内
 * 恒等，同 seed 同结果逐位一致。全部形变参数经槽规格带 lerp 派生 = **参数域钳制**
 * （形态护栏非事后过滤）。
 */
export function deriveDeadwoodMorph(slot: number, seed: number): DeadwoodMorph {
  const idx = Math.min(Math.max(slot, 0), DEADWOOD_SLOTS.length - 1);
  const spec = DEADWOOD_SLOTS[idx]!;
  const rng = mulberry32(seed);
  const diameter = lerp(spec.diameter, rng());
  const ratio = lerp(spec.ratio, rng());
  const length = diameter * ratio;
  const taperR = lerp(spec.taper, rng());
  const sinkRaw = lerp(spec.sink, rng());
  const sinkBias = rng() * spec.sinkBias;
  const bowYAmp = lerp(spec.bowY, rng()) * length;
  const bowYPhase = (rng() * 0.6 - 0.3) * Math.PI;
  const bowZAmp = lerp(spec.bowZ, rng()) * length;
  const bowZPhase = rng() * TAU;
  const ellipse = lerp(spec.ellipse, rng());
  const ellipseAz = rng() * TAU;
  const lobAmp = lerp(spec.lobAmp, rng());
  const lobes: DeadwoodWave[] = [];
  for (let k = 0; k < 3; k++) {
    lobes.push({ freq: 2 + Math.floor(rng() * 4), phase: rng() * TAU, weight: 0.4 + rng() * 0.6 }); // 整数频率（θ 缝连续）
  }
  const squashY = lerp(spec.squashY, rng());
  const bumpAmp = lerp(spec.bumpAmp, rng());
  const bumps: DeadwoodWave[] = [];
  for (let k = 0; k < 2; k++) {
    bumps.push({ freq: 0.8 + rng() * 2.4, phase: rng() * TAU, weight: 0.5 + rng() * 0.7 });
  }
  const splitExcess = spec.form === 'split' ? lerp([0.03, 0.24], rng()) : 0;
  const R0 = diameter / 2;
  const butt = deriveEnd(spec.buttEnd, spec, diameter, R0, rng);
  const far = deriveEnd(spec.farEnd, spec, diameter, R0, rng);
  let plate: DeadwoodPlate | null = null;
  if (spec.form === 'windthrow') {
    plate = {
      // 谐律钳制：盘径 ≤0.75L（工程谐律非 Spec 锚——#11 带可达性保持，见模块头护栏③）
      rootRatio: Math.min(lerp(spec.rootRatio, rng()), 0.75 * ratio),
      heightRatio: lerp(spec.plateHeight, rng()),
      leanDeg: lerp(spec.plateLean, rng()),
      thickness: lerp([0.18, 0.28], rng()) * diameter,
      sink: lerp([0.03, 0.08], rng()),
      ridgeAmp: lerp([0.05, 0.11], rng()) * diameter,
      bulge: lerp([0.08, 0.16], rng()) * diameter,
      ridgeAz: rng() * TAU,
    };
  }
  return {
    slot: idx,
    diameter, ratio, length, taperR, sinkRaw, sinkBias,
    bowYAmp, bowYPhase, bowZAmp, bowZPhase,
    ellipse, ellipseAz, lobAmp, lobes, squashY, bumpAmp, bumps,
    splitExcess, butt, far, plate,
  };
}

/** 几何顶点载荷（position + uv 双通道） */
interface Pt {
  x: number;
  y: number;
  z: number;
  u: number;
  v: number;
}

/** 顶点数组 → BufferGeometry（position/uv/index） */
function toGeometry(verts: Pt[], idx: number[]): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(verts.length * 3);
  const uv = new Float32Array(verts.length * 2);
  for (let i = 0; i < verts.length; i++) {
    pos[i * 3] = verts[i]!.x;
    pos[i * 3 + 1] = verts[i]!.y;
    pos[i * 3 + 2] = verts[i]!.z;
    uv[i * 2] = verts[i]!.u;
    uv[i * 2 + 1] = verts[i]!.v;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex(idx);
  return geo;
}

/**
 * 闭合断面环 → 端面网格（中心扇 + 缩放环带——任意断面形状通用：全圆 = 极坐标环
 * 〔v=ρ 环带读向，stump-face 直消费帧〕/ D 形段 = 弦闭合多边形环）。绕向自适应：
 * 首扇法线与朝向点积定翻转——确定性零 rng。
 */
function pushCap(verts: Pt[], idx: number[], outline: readonly Pt[], rings: number, fx: number, fy: number, fz: number): void {
  const n = outline.length;
  const base = verts.length;
  const cx = outline.reduce((s, p) => s + p.x, 0) / n;
  const cy = outline.reduce((s, p) => s + p.y, 0) / n;
  const cz = outline.reduce((s, p) => s + p.z, 0) / n;
  verts.push({ x: cx, y: cy, z: cz, u: 0.5, v: 0 }); // 中心（v=0 髓心）
  for (let k = 1; k <= rings; k++) {
    const s = k / rings;
    for (const p of outline) {
      verts.push({ x: cx + (p.x - cx) * s, y: cy + (p.y - cy) * s, z: cz + (p.z - cz) * s, u: p.u, v: s });
    }
  }
  const ringIdx = (k: number, j: number): number => base + 1 + (k - 1) * n + (j % n);
  // 绕向探针：首扇 (中心, o0, o1) 法线 · 朝向
  const e1 = { x: outline[0]!.x - cx, y: outline[0]!.y - cy, z: outline[0]!.z - cz };
  const e2 = { x: outline[1]!.x - cx, y: outline[1]!.y - cy, z: outline[1]!.z - cz };
  const nx = e1.y * e2.z - e1.z * e2.y;
  const ny = e1.z * e2.x - e1.x * e2.z;
  const nz = e1.x * e2.y - e1.y * e2.x;
  const flip = nx * fx + ny * fy + nz * fz < 0;
  const tri = (a: number, b: number, c: number): void => {
    if (flip) idx.push(a, c, b);
    else idx.push(a, b, c);
  };
  for (let j = 0; j < n; j++) tri(base, ringIdx(1, j), ringIdx(1, j + 1)); // 中心扇
  for (let k = 1; k < rings; k++) {
    for (let j = 0; j < n; j++) {
      const a = ringIdx(k, j);
      const b = ringIdx(k, j + 1);
      const c = ringIdx(k + 1, j + 1);
      const d = ringIdx(k + 1, j);
      tri(a, d, b); // 带状环与扇面同侧（θ 升序 × 径向 → 探针同向）
      tri(b, d, c);
    }
  }
}

/**
 * 枯倒木几何生成（零 rng——morph 参数纯消费；两组序 = 材质分层表）：
 * 干身壳（θ×长轴网格——锥度/椭圆/瓣波/沿轴起伏/端缘不齐/端偏移按端衰减域并入；
 * 中心线 = 微陷沉底 + 端沉偏置 + 非负竖拱 + 侧弯）→ 组 0 皮；端面（撕裂阶梯
 * 量化 / 锯切微倾平面 / 破碎）+ 纵裂弦面 → 组 1 断面；根盘体（双帽 + 缘带 +
 * 根脊位移 + 门式后倾）→ 组 0。部件间不焊接（断口缘/锯切缘硬折线——027.2 先例）。
 * uv：干身/端面/根盘 u = 0.5+ψ/τ（ψ 自重力上面——苔覆帧对齐），v = 沿轴 t / ρ；
 * 弦面 u = t / v = 2|弦位−0.5| 折叠（见模块头）。
 */
function buildDeadwoodParts(morph: DeadwoodMorph, spec: DeadwoodSlotSpec): {
  bark: THREE.BufferGeometry;
  face: THREE.BufferGeometry;
} {
  const D = morph.diameter;
  const R0 = D / 2;
  const R1 = R0 * morph.taperR;
  const L = morph.length;
  const sq = morph.squashY;
  const isSplit = spec.form === 'split';

  const lobSum = morph.lobes.reduce((s, w) => s + w.weight, 0);
  const lobesAt = (th: number): number =>
    (morph.lobes.reduce((s, w) => s + w.weight * Math.sin(w.freq * th + w.phase), 0) / lobSum) * morph.lobAmp;
  const bumpSum = morph.bumps.reduce((s, w) => s + w.weight, 0);
  const Rof = (t: number): number => R0 + (R1 - R0) * t;
  const bumpAt = (t: number): number =>
    (morph.bumps.reduce((s, w) => s + w.weight * Math.sin(w.freq * Math.PI * t + w.phase), 0) / bumpSum) * morph.bumpAmp * Rof(t);
  const rimOf = (end: DeadwoodEnd, th: number): number =>
    end && end.kind !== 'saw' ? (end.rimAmp * (Math.sin(2 * th + end.rimPhase1) + Math.sin(3 * th + end.rimPhase2))) / 2 : 0;
  const buttFade = (t: number): number => Math.max(0, 1 - t * 5); // 端效应局部化（首 2 带内衰减）
  const farFade = (t: number): number => Math.max(0, 1 - (1 - t) * 5);
  const endX = (end: DeadwoodEnd, th: number, rad: number): number => {
    if (!end) return 0;
    if (end.kind === 'saw') {
      return (
        Math.tan(end.tilt) * Math.cos(wrapPi(th - end.tiltAz)) * rad +
        (end.wobble * (Math.sin(2 * th + end.wobPhase1) + Math.sin(3 * th + end.wobPhase2))) / 2
      );
    }
    const steps = 3; // 撕裂台阶级数（结构计数恒定——027.2 撕裂斜断先例）
    const step = end.drop / steps;
    return Math.floor(((0.5 + 0.5 * Math.cos(wrapPi(th - end.az))) * end.drop) / step) * step;
  };
  const sinkAt = (t: number): number => Math.min(morph.sinkRaw, 0.75 * R0) * (1 - morph.sinkBias * t); // 长轴接触微陷（比例钳制按大头径一次钳——细梢同沉入腐殖层，P1/P3 梢端 dive 语义）
  const bowY = (t: number): number => morph.bowYAmp * (0.5 + 0.5 * Math.sin(Math.PI * t + morph.bowYPhase)); // 恒 ≥0 拱起
  const bowZ = (t: number): number => morph.bowZAmp * Math.sin(Math.PI * t + morph.bowZPhase);

  const plate = morph.plate;
  const plateH = plate ? plate.heightRatio * D : 0;
  const plateCy = plate ? plateH / 2 - plate.sink : 0;
  const xStart = plate ? -0.24 * D : 0; // 干身大头埋入根盘体内（根盘端无端面）
  const yButt = plate ? plateCy : Rof(0) * sq - sinkAt(0);
  const yTip = Rof(1) * sq - sinkAt(1);
  const ycAt = (t: number): number => (1 - t) * yButt + t * yTip + bowY(t);
  const zcOf = (t: number): number => bowZ(t); // 侧向挠曲（不影响接触语义）
  const xAt = (t: number): number => xStart + t * (L - xStart);

  const shellPt = (th: number, t: number): Pt => {
    const rad0 = Rof(t) + bumpAt(t);
    const rim = rimOf(morph.butt, th) * buttFade(t) + rimOf(morph.far, th) * farFade(t);
    const r = rad0 * (1 + morph.ellipse * Math.cos(2 * wrapPi(th - morph.ellipseAz)) + lobesAt(th)) + rim;
    const x = xAt(t) + endX(morph.butt, th, rad0) * buttFade(t) + endX(morph.far, th, rad0) * farFade(t);
    return {
      x,
      y: ycAt(t) + r * Math.cos(th) * sq,
      z: zcOf(t) + r * Math.sin(th),
      u: 0.5 + wrapPi(th) / TAU,
      v: t,
    };
  };

  const cols = isSplit ? spec.arcCols : spec.radialSegs;
  const ls = spec.lengthSegs;
  const thOf = (j: number): number =>
    isSplit
      ? Math.PI / 2 - morph.splitExcess + (j / cols) * (Math.PI + 2 * morph.splitExcess) // 下弧：经底母线 π（弧张 π+2e——P1 纵裂两半大半壳）
      : -Math.PI + (j / cols) * TAU;

  // ── 干身壳（组 0）：θ×长轴网格 ────────────────────────────────────────
  const shellVerts: Pt[] = [];
  const shellIdx: number[] = [];
  for (let i = 0; i <= ls; i++) {
    const t = i / ls;
    for (let j = 0; j <= cols; j++) shellVerts.push(shellPt(thOf(j), t));
  }
  for (let i = 0; i < ls; i++) {
    for (let j = 0; j < cols; j++) {
      const a = i * (cols + 1) + j;
      const b = a + 1;
      const c = a + cols + 2;
      const d = a + cols + 1;
      shellIdx.push(a, b, c, a, c, d); // 外向法线（θ=0 顶点 +Y 验证序）
    }
  }

  const barkParts: THREE.BufferGeometry[] = [];
  const faceParts: THREE.BufferGeometry[] = [];
  barkParts.push(toGeometry(shellVerts, shellIdx));

  // ── 端面（组 1）：闭合断面环 → 中心扇 + 缩放环带 ──────────────────────
  const pushEndCap = (t: number, facing: number): void => {
    const outline: Pt[] = [];
    const n = isSplit ? cols + 1 : cols; // 全圆去缝环 / D 形弦闭合环
    for (let j = 0; j < n; j++) outline.push(shellPt(thOf(j), t));
    const verts: Pt[] = [];
    const idx: number[] = [];
    pushCap(verts, idx, outline, spec.endRings, facing, 0, 0);
    faceParts.push(toGeometry(verts, idx));
  };
  if (spec.buttEnd !== 'plate') pushEndCap(0, -1); // 根盘端无端面（干身埋入盘体）
  pushEndCap(1, 1); // 梢端恒有端面（farEnd 类型域无 'plate'）

  // ── 纵裂弦面（组 1，split 槽）：两弧端连线带（平裂面朝上——木纹沿长轴帧）──
  if (isSplit) {
    const verts: Pt[] = [];
    const idx: number[] = [];
    const cc = spec.chordCols;
    for (let i = 0; i <= ls; i++) {
      const t = i / ls;
      const A = shellPt(thOf(0), t);
      const B = shellPt(thOf(cols), t);
      for (let c = 0; c <= cc; c++) {
        const s = c / cc;
        verts.push({
          x: A.x + (B.x - A.x) * s,
          y: A.y + (B.y - A.y) * s,
          z: A.z + (B.z - A.z) * s,
          u: t,
          v: Math.abs(s - 0.5) * 2, // 弦面 uv 折叠（Step 2 处置）：弦中〔近髓〕v=0 / 两劈缘 v=1——stump-face 心材暗带沿弦中、rim 对称（见模块头 uv 策略）
        });
      }
    }
    // 绕向探针（首四边形法线 · +Y——弦面朝上）
    const p0 = verts[0]!;
    const p1 = verts[1]!;
    const p2 = verts[cc + 1]!;
    const e1 = { x: p1.x - p0.x, y: p1.y - p0.y, z: p1.z - p0.z };
    const e2 = { x: p2.x - p0.x, y: p2.y - p0.y, z: p2.z - p0.z };
    const ny = e1.z * e2.x - e1.x * e2.z;
    const flip = ny < 0;
    for (let i = 0; i < ls; i++) {
      for (let c = 0; c < cc; c++) {
        const a = i * (cc + 1) + c;
        const b = a + 1;
        const d = a + cc + 1;
        const e = d + 1;
        if (flip) idx.push(a, d, b, a, e, d);
        else idx.push(a, b, d, a, d, e);
      }
    }
    faceParts.push(toGeometry(verts, idx));
  }

  // ── 根盘体（组 0，槽 1）：椭圆盘双帽 + 缘带 + 根脊位移 + 门式后倾 ────────
  if (plate) {
    const a = (plate.rootRatio * D) / 2; // Z 半宽（#11 直径比 + 谐律钳制）
    const b = plateH / 2; // Y 半高（立面高比定性带）
    const seg = spec.plateSegs;
    const rings = spec.plateRings;
    const K = 7; // 根脊条数（结构计数恒定）
    const ridgeShape = (eta: number): number => {
      let s = 0;
      for (let k = 0; k < K; k++) {
        s += Math.max(0, Math.cos(wrapPi(eta - (plate.ridgeAz + (k / K) * TAU)))) ** 2;
      }
      return s / K;
    };
    const disp = (eta: number, s: number): number => plate.ridgeAmp * ridgeShape(eta) * s ** 1.2 + plate.bulge * (1 - s) ** 2;
    const lean = plate.leanDeg * DEG;
    const cosL = Math.cos(lean);
    const sinL = Math.sin(lean);
    const pcx = -0.16 * D; // 盘心（干身大头埋入位）
    const local = (x: number, y: number, z: number): Pt => ({
      x: x * cosL - y * sinL + pcx,
      y: x * sinL + y * cosL + plateCy,
      z,
      u: 0,
      v: 0,
    });
    const etaOf = (j: number): number => -Math.PI + (j / seg) * TAU;

    const front: Pt[][] = [];
    const back: Pt[][] = [];
    for (let k = 0; k <= rings; k++) {
      const s = k / rings;
      const frow: Pt[] = [];
      const brow: Pt[] = [];
      for (let j = 0; j <= seg; j++) {
        const eta = etaOf(j);
        const u = 0.5 + wrapPi(eta) / TAU;
        const yy = b * Math.cos(eta) * s;
        const zz = a * Math.sin(eta) * s;
        const dp = disp(eta, s);
        frow.push({ ...local(plate.thickness / 2 + dp, yy, zz), u, v: s });
        brow.push({ ...local(-plate.thickness / 2 - dp, yy, zz), u, v: s });
      }
      front.push(frow);
      back.push(brow);
    }
    // 帽（中心扇 + 环带——缩放环同心；盘心 = 干身着生位；外环去缝位重复点）
    const capOf = (rows: Pt[][], facing: { x: number; y: number; z: number }): THREE.BufferGeometry => {
      const outline = rows[rings]!.slice(0, seg);
      const verts: Pt[] = [];
      const idx: number[] = [];
      pushCap(verts, idx, outline, rings, facing.x, facing.y, facing.z);
      return toGeometry(verts, idx);
    };
    const frontNormal = local(1, 0, 0); // 后倾旋转后的盘法向
    barkParts.push(capOf(front, frontNormal));
    barkParts.push(capOf(back, { x: -frontNormal.x, y: -frontNormal.y, z: -frontNormal.z }));
    // 缘带（外环连接带——v ∈ [0.9,1]）
    {
      const verts: Pt[] = [];
      const idx: number[] = [];
      for (let j = 0; j <= seg; j++) {
        const f = front[rings]![j]!;
        const bk = back[rings]![j]!;
        verts.push({ ...bk, v: 0.9 });
        verts.push({ ...f, v: 1 });
      }
      // 绕向探针：首四边形外法线 vs 径向（η=−π → −Y）
      const p0 = verts[0]!;
      const p1 = verts[2]!;
      const p2 = verts[1]!;
      const e1 = { x: p1.x - p0.x, y: p1.y - p0.y, z: p1.z - p0.z };
      const e2 = { x: p2.x - p0.x, y: p2.y - p0.y, z: p2.z - p0.z };
      const cx = e1.y * e2.z - e1.z * e2.y;
      const cyv = e1.z * e2.x - e1.x * e2.z;
      const cz = e1.x * e2.y - e1.y * e2.x;
      const eta0 = etaOf(0);
      const flip = cx * 0 + cyv * Math.cos(eta0) + cz * Math.sin(eta0) < 0;
      for (let j = 0; j < seg; j++) {
        const b0 = j * 2;
        const f0 = j * 2 + 1;
        const b1 = b0 + 2;
        const f1 = f0 + 2;
        if (flip) idx.push(b0, f0, b1, b1, f0, f1);
        else idx.push(b0, b1, f0, b1, f1, f0); // 与探针三角形 (back_j, back_{j+1}, front_j) 同序
      }
      barkParts.push(toGeometry(verts, idx));
    }
  }

  // ── 组装：部件合并 → 两组（组序 = 材质分层表 0 皮 / 1 断面裂面）─────────
  const mergeOrThrow = (parts: THREE.BufferGeometry[], label: string): THREE.BufferGeometry => {
    const merged = parts.length === 1 ? parts[0]! : mergeGeometries(parts, false);
    if (parts.length > 1) for (const p of parts) p.dispose(); // 合并拷贝数据，中间体即弃
    if (!merged) throw new Error(`程序化资产 asset_deadwood ${label}合并不兼容`);
    merged.computeVertexNormals(); // 平滑皮面/断面（端缘硬折线由组间分离承担）
    return merged;
  };
  return { bark: mergeOrThrow(barkParts, '皮侧面'), face: mergeOrThrow(faceParts, '断面') };
}

/** 皮色卡（preset 私有域——build 只改皮侧面基调底材；swatch 与此同源；断面恒色不入卡） */
const BARK_PRESETS = {
  [DEFAULT_COLOR_PRESET_ID]: { color: 0x6e6357, roughness: 0.92 }, // 新鲜皮（Ⅰ–Ⅱ——色值语言对齐 tree_stump default 卡）
  decayed: { color: 0x57524b, roughness: 0.97 }, // 腐朽皮（Ⅲ–Ⅴ——剥落谱/苔覆归 Step 2 评估）
} as const;

/** 断面/裂面恒色（两卡同值——浅黄白新茬锚，对齐 tree_stump FACE_WOOD；stump-face 承接位） */
const FACE_WOOD = { color: 0xc8b892, roughness: 0.85 } as const;

/** 卡防御面：非 'decayed' 一律默认卡（读侧归一在 resolveDeclaredPreset；build 只认本资产两卡） */
function barkCardOf(preset: string | undefined): { color: number; roughness: number } {
  if (preset === 'decayed') return BARK_PRESETS.decayed;
  return BARK_PRESETS[DEFAULT_COLOR_PRESET_ID];
}

/** seed → 槽序号（morphSeedOf 逐位比对还原；非槽种子回落 slot-0 谱位——先例同构） */
function slotIndexOfSeed(seed: number): number {
  for (let slot = 0; slot < DEADWOOD_SLOTS.length; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return slot;
  }
  return 0;
}

export const meta: ProceduralAssetMeta = {
  id: 'asset_deadwood',
  name: '枯倒木',
  category: 'nature',
  tags: ['自然', '枯倒木', '倒木', '腐倒木', 'deadwood'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  // 放置侧变体：比例散布 + 全向朝向（林下散置单株随机朝向——T003 语义输入）；hueJitter
  // 不用——皮/断面色域由分层与色卡表达，hue 漂移会跨皮语言色相（模块头「边界」）
  variants: { scaleJitter: 0.12, rotationJitter: 180 },
  shapeFamily: { size: 6 }, // D19：6 形态槽（形态类 × 径级 × 长径比——模块头逐槽差异轴记档）
  taxonomy: { category: 'nature', family: 'natural-prop' }, // 自然小物域第四消费者（零扩——枚举与配对表已有值）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: '新鲜', swatch: '#6e6357' }, // Ⅰ–Ⅱ 新鲜倒木（swatch 与 BARK_PRESETS default 皮底色同源）
    { id: 'decayed', label: '腐朽', swatch: '#57524b' }, // Ⅲ–Ⅴ 腐朽倒木（苔覆上面梯度带归 Step 2 评估）
  ],
  // 全高（maxY−minY 含微陷段——027.1 口径统一）跨 6 槽 canonical 实测带（探针 2026-11-01）：
  // H = 0.244/0.531/0.111/0.271/0.159/0.244、展幅 = 2.007/2.492/1.961/0.661/0.435/0.693
  //（槽 1 展幅含根盘 Z 1.109、槽 2 半壳 H 含弦面顶）；minY 带见模块头躺卧接触语义
  proceduralProfile: { heightRange: { min: 0.111, max: 0.531 }, widthRange: { min: 0.435, max: 2.492 } },
  triangleCount: 788, // 多槽上界实数 = 槽 1（壳 400 + 根盘 288 + 梢端面 100；模块头面数账，探针复核）
};

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.preset = 色卡 id（皮变断面不变——只改组 0 皮底材；非本资产两卡一律默认卡）
  const card = barkCardOf(params?.preset);
  // params.level 忽略：单档 high（不声明 levels/representations；请求他档回落本档为防御面）
  const slot = slotIndexOfSeed(seed);
  const spec = DEADWOOD_SLOTS[slot]!;
  const morph = deriveDeadwoodMorph(slot, seed);
  const parts = buildDeadwoodParts(morph, spec);
  const groups: THREE.BufferGeometry[] = [parts.bark, parts.face];
  const geometry = mergeGeometries(groups, true); // 组序 = 材质分层表（0 皮 / 1 断面裂面——组数恒 2）
  for (const g of groups) g.dispose(); // 合并拷贝数据，部件中间体即弃
  if (!geometry) {
    throw new Error(`程序化资产 ${meta.id} 部件合并不兼容（属性集应一致：position/normal/uv）`);
  }
  // 材质（Step 2 落位——模块头「材质分层表」与「Step 2 承接裁定记档」）：
  // default 卡 stump-bark 直复用 / decayed 卡 deadwood-bark-decayed 新键（苔覆
  // u 域梯度带）/ 断面两卡共享 stump-face（恒色不入卡）；皮随卡选配方、底色/糙度
  // 走材质 uniform（跨资产同键共享 program——与 asset_tree_stump 收敛）
  const barkMat =
    params?.preset === 'decayed'
      ? createFacilityDeadwoodBarkDecayedMaterial({ color: card.color, metalness: 0, roughness: card.roughness })
      : createFacilityStumpBarkMaterial({ color: card.color, metalness: 0, roughness: card.roughness });
  const faceMat = createFacilityStumpFaceMaterial({ color: FACE_WOOD.color, metalness: 0, roughness: FACE_WOOD.roughness });
  return { geometry, material: [barkMat, faceMat] }; // 数组形态（组序 0 皮 / 1 断面裂面——分层表）
}
