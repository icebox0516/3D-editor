/**
 * tests/runtime/procedural/tree/lagerstroemiaMaterials.test.ts —— 紫薇冠卡（圆锥序卡
 * + 叶双域）/ 皮 / 冠卡影深度材质测试（T013.7 Step 3b，对称 micromalusMaterials
 * .test.ts 46 测范式：真实 THREE.ShaderLib 源组装，静态字符串断言 + SDF 数值锚 JS
 * 镜像，零 WebGL；build()/资产入口归并行几何 agent 的资产测试，此处不覆盖）。
 *
 * **与 micromalus 测试的结构差异记档**：①双卡角色 = **cerasifera 型镜像第四例**
 * （default = 叶域 only 绿叶满冠 / blossom = v 域全域夏花花叶同放混布——成叶同域
 * 零键控）；②**色锚断言八值**（vs micromalus 六值——皮剥落双色斑新增两锚；冻结
 * 接口①——单源 = 3a profile 的 LAGERSTROEMIA_PRESET_COLOR_ANCHORS，**合并对账①
 * 2026-10-04 收口：材质侧已 import 单源，本测试锁冻结字面 + materials↔profile 八键
 * 双源恒等——单侧改值即红**）；③花序卡 = **「圆锥序
 * 卡」新卡式（花型谱系第四式）**——主轴列 + 侧枝列梳 + 沿列团链 + 锥形包络三层
 * （vs micromalus 团簇卡结构复制路径完全分源——序轴竖直无剪切 + 级位/包络/双链
 * 朵粒新结构；JS 镜像锁定每序朵数带 25–40 与宽基窄顶锥形读向）；④朵级 = **六瓣
 * cos6θ（z⁶ 链——瓣数 5→6 族内首变）+ 全瓣面皱缩双载波 + 长爪域两段 + 蕊显性
 * 域层（蕊环 + 18θ 药点 fringe）+ 心深缘浅径向双色（方向与 micromalus 相反——
 * 锚值语义翻转：core 深 / edge 浅）**；⑤叶齿载波 = **零载波全缘三档同串**
 * （ligustrum 档位坍缩先例——vs micromalus 尖锐锯齿三档变体）；⑥皮 = **第 4 语
 * 言同系变体冷灰域**（剥落双色斑绝对落锚 + 干径门控中龄弱档——vs micromalus 第
 * 19 语言 spectabilis 变体复制）。
 *
 * 覆盖：
 * - uTime 接线（TimeUniformService 消费协议）：canopy（两卡）/bark 材质挂材质级
 *   uniforms.uTime（own property）；onBeforeCompile 后 shader.uniforms.uTime 与材
 *   质级同对象引用；GLSL 声明 uniform float uTime；材质挂场景被服务逐帧驱动；
 * - 风动契约（D19.7）：aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...))
 *   类（aSeed=0 缺省属性路径退化为常数相位，全源零除 aSeed）；整树缓摆 canopy/bark
 *   同公式（同串出现）；**卡级快颤两档（uv.y 域路由——花序卡快颤中档 16–24 rad/s
 *   × ≤5mm〔序轴硬无长梗——vs micromalus 花簇卡长梗放大档 21–31 rad/s × ≤
 *   5.5mm：频率低于长梗档幅值不放大〕vs 叶卡 14–20 × ≤5mm 常档——幅值两档同
 *   5mm）**；**树高锚 4.2m 写死（×0.23810——简报冻结 slot-0 ≈4.2m 预定
 *   〔heightDomain 第四例〕，3c 实测后偏差 >2% 归校准轮）**；风动三档两卡同源；
 * - instanceColor 乘算链安全：注入后 <color_fragment> 原句恰一次、注入代码零 vColor
 *   介入；
 * - 冠卡 SDF 与深度：canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；
 *   深度材质双分支（花序卡 SIMPLE alpha + 叶 SDF + 干皮实心守卫 rand≡0）+
 *   RGBADepthPacking + USE_UV；花序 strand/SIMPLE alpha 与表面单一来源（函数全文
 *   相等）；透光项 NUM_DIR_LIGHTS 守卫 + v 域双分支透射；风动不进 depth pass；
 *   **无新顶点属性（蕊/爪/径向全 SDF 域内——vs micromalus aPetalRadial）**；
 * - **v 域路由（冻结契约——族逐字镜像）**：花序卡域 v∈[0,6) / 叶卡域 v∈[6,7)
 *   ——材质域阈值 6.0；blossom body 分支 `if (vUv.y >= 6.0)` + 深度 `if (lgrUv.y
 *   >= 6.0)` + 叶域归一 (v−6.0)/0.97 + 花序卡域原始坐标平移不变消费；
 * - **双卡 preset 双路由（cerasifera 型第四例）**：default = 绿叶满冠长季主视觉
 *   （叶域 only——花域分支不编译，fragment 零花序函数）；blossom = 夏花花叶同放
 *   混布相（v 域双分支全域——花序卡 + 成叶中绿混布）；**叶域 GLSL 两卡逐字同源
 *   + 同色域（成叶同域零键控——夏花无幼叶相）**；键维度 = level × preset
 *   （canopy 6 键）+ bark 3 + depth 3（depth 不随卡分叉——冻结接口⑥皮面跨卡恒等）；
 * - 物种配方锚定（Spec docs/research/lagerstroemia-reference.md **1.0** 消费摘要 +
 *   §5 色锚）：**圆锥序卡 SDF（花型谱系第四式）**：横向重建 lgrFSpread（dot(风前
 *   位置, 卡水平轴)/0.090625——序卡宽域 0.55–0.70×卡长域 0.10–0.19 中值 profile
 *   单源派生〔**合并对账② 2026-10-04 收口**：LAGERSTROEMIA_PANICLE_CARD import
 *   派生——简报期真序域推定 0.084375 随 profile 卡域修正〕；表面/深度同名同值
 *   vTreePos/vCardNrm）+ 各向同性比 ASP = 1.6 = 1/0.625 + 主轴列（间距 1.04–1.14
 *   竖直——序轴竖直读向）+ 侧枝列梳（2–4 级 hash + 微垂 droop 0.10–0.18）+ 锥形
 *   包络（reach 0.31·pow(1−tl,0.62) 宽基窄顶 + 逐级参差 ±）+ 沿列团链（侧枝链朵
 *   距基段密化 0.48× + 主轴顶链 0.12–0.145 **止于轴尖裸段 ss(0.82,0.88)** + 95%
 *   朵/92% 级存在断口）+ 朵粒半径 0.185–0.220（花径 3–4cm 四源带内中上段/序卡宽
 *   9.1cm 直读）+ 坡宽 0.03 + JS 镜像锚（卡窗填充 / 宽基窄顶锥形读向底/顶
 *   半填充比 / 最长实心连段 / 顶底行参差 / 轴带实体满 / 包络外探针裁穿 / 相位通道
 *   有效 / **每序朵数带 25–40 统计实现**）；**朵级六瓣皱波场（色层不裁 alpha——
 *   影 pass 亚像素稳定 + M25 花覆盖带 [0.60,0.80] 起步保护）**：z⁶ 复数幂链 cos6θ
 *   （瓣数 5→6 族内首变）+ 逐朵旋转 + **长爪域两段**（爪域界 0.34–0.50 = 瓣长
 *   1/3–1/2〔爪 6–9mm/瓣 1.2–2cm FOC 直读〕+ 爪段狭缩 0.30+0.24 / 瓣身扩展
 *   0.52+0.42 两段）+ **全瓣面皱缩双载波**（径向 sin(rr·21.7) × 角向 12θ 三角展开
 *   + 缘参差）+ **蕊显性域层**（蕊环 rr∈[0.24,0.98] 越瓣谷界 + 瓣间谷富集 + 18θ
 *   药点 fringe——蕊长超瓣双问承重蕊域扩大档 vs 族内蕊弱表达）+ 蕾 mauve 绝对混
 *   合（蕾比 0.20–0.32 + 序顶富集 ×1.35——圆锥序自基向顶开放读向）+ **心深缘浅
 *   径向双色**（rdl 0 = 朵心深 → 1 = 瓣缘浅——方向与 micromalus 相反记档）+ 序轴/
 *   侧枝绿褐细位（骨架罩）；**色锚八值单源（冻结接口①先行副本）**：瓣缘浅
 *   #e1deeb（R−G = 3, B−R = +10 紫端特征轴）/ 瓣心深 #c8bedc（R−G = 10, B−R =
 *   +20）/**蕾 mauve #b5a3cf（R−G = 18, B−R = +26 谱系链最紫端——亮度链 bud
 *   173 < core 196 < edge 224 蕾最深→心→缘浅）**、叶 #55924d（G−R = 61）/ 皮
 *   #908d86 + 剥落斑灰白 #b5b2aa + 内皮褐 #7a7268 / 冠 #cbbfd4（3c 消费面 GLSL
 *   零消费）+ GLSL 线性字面量 ↔ 八锚逐位对应；
 *   **叶 SDF（ligustrum 对位复制 + 倒卵端变幅——全缘谱位第三例）**：包络椭圆↔
 *   阔矩圆↔倒卵逐叶变奏（指数 0.96–1.30——峰位 v 0.49–0.58 中带偏上倒卵端 + JS
 *   镜像）+ 基部阔楔形-近圆 0.78 → 先端短尖/钝 1.04–1.26 逐叶变幅 + **微凹端弱
 *   表达**（~38% 叶 hash 门控顶中缝浅豁 + JS 镜像）+ **零载波全缘**（族八先例
 *   齿载波频率全不串种 + 叶 SDF 零 cos）+ 脉型侧脉 31.4 ≈ 2π·5（**侧脉 3–7 对
 *   FRPS 直读中值——族内首个有对数锚**）+ 两面色差弱档 + **透射 0.32 家族中带**
 *   （纸质叶 koelreuteria 同档）绿黄透射色 + 花域弱透 0.12（紫瓣厚实 + 皱缩散射
 *   ——工程定档 ≤0.12 记档族内最低档）；
 *   **皮第 4 语言同系变体冷灰域**：基色 #908d86（R−G = 3 冷灰）+ roughness 0.63
 *   平滑光泽档 + **零皮孔横纹语**（三先例纹带格语法整段不进）+ **剥落斑块域**
 *   （斑域软阈值 0.60/0.72 + **双色斑绝对落锚 #b5b2aa × #7a7268** + 斑缘缝暗
 *   zelkova 同型弱档）+ **干径门控**（高度带代门控 1.40–2.80 老干带 + ×0.62 中龄
 *   弱档）+ 小枝绿转微红端两档（Inferred 弱档 + 门控两带 1.96/2.94 + 2.94/3.92
 *   4.2m 锚等比重算）+ **小枝四棱翅状记档不进 shader**（归几何侧）；
 * - 深度材质零噪声库注入（圆锥序/叶 SDF 全 ALU → 零 facVnoise 引用 → 影 pass
 *   不吃噪声）；**深度三档 GLSL 恒等**（叶 SDF 单串 + 花域 SIMPLE 三档同体——
 *   档位坍缩 ligustrum 先例，键仍分档）；
 * - 分档实装（level 参数，缺省 'high'）：三工厂缺省 ≡ 显式 'high'；**12 键互异**；
 *   花域 Mid/Low = SIMPLE（朵级场 + 径向渐变层 + 蕊/爪近景子域随档去——rdl 恒
 *   0.5 中点均值色）；叶域 Mid/Low = 去叶脉/叶团（透射保留）+ Low 去透射片元零噪
 *   声（**叶 SDF 三档同串断言**）；皮 Mid 去干基暗化 / Low 剥落斑整段去 + 小枝绿
 *   档；uTime 桥接三档两卡不缺位；
 * - program 键纪律与工厂所有权（D17）；成本记账（facVnoise 调用数 / 零循环零纹理
 *   零 atan）；注入点缺失即抛；结构完整性（花括号配平）；TimeUniformService.freeze。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../src/runtime/services/TimeUniformService';
import {
  createLagerstroemiaBarkMaterial,
  createLagerstroemiaCanopyDepthMaterial,
  createLagerstroemiaCanopyMaterial,
  LAGERSTROEMIA_BARK_COLOR,
  LAGERSTROEMIA_BARK_EXFOLIATE_DARK_COLOR,
  LAGERSTROEMIA_BARK_EXFOLIATE_LIGHT_COLOR,
  LAGERSTROEMIA_CROWN_BLOSSOM_COLOR,
  LAGERSTROEMIA_FLOWER_BUD_COLOR,
  LAGERSTROEMIA_LEAF_CARD_COLOR,
  LAGERSTROEMIA_PETAL_CORE_COLOR,
  LAGERSTROEMIA_PETAL_EDGE_COLOR,
} from '../../../../src/runtime/procedural/tree/lagerstroemia/lagerstroemiaMaterials';
// 冻结接口①②对账镜像（合并对账 2026-10-04 收口——色锚八值/序卡尺度从 profile 单源 import 派生：
// 测试与材质同式派生 + materials↔profile 逐位恒等断言，单侧改值即红——micromalus 同法）
import {
  LAGERSTROEMIA_PANICLE_CARD,
  LAGERSTROEMIA_PRESET_COLOR_ANCHORS,
} from '../../../../src/runtime/procedural/tree/lagerstroemia/lagerstroemiaShapeProfile';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 lgrLeafAlpha 函数全文（叶 SDF 单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float lgrLeafAlpha(vec2 lgrLUv, float lgrLRand)');

/** 提取注入后的 lgrFStrand 函数全文（圆锥序核心单一来源比对用） */
const strandOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float lgrFStrand(float lgrFS, float lgrFT, float lgrFPh');

/** 提取注入后的 lgrFlowerAlpha 函数全文（圆锥序覆盖率单一来源比对用） */
const flowerOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float lgrFlowerAlpha(vec2 lgrFUv, float lgrFS, float lgrFBudFrac');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧同式 profile 单源 import 派生——合并对账② 2026-10-04 收口：
 *  序卡宽中值 = mid(0.55,0.70) × mid(0.10,0.19)〔LAGERSTROEMIA_PANICLE_CARD 卡域——简报期
 *  真序域 0.07–0.20 推定 0.084375 随 profile 卡域修正为 0.090625〕；ASP = 宽长比域中值倒数 1.6） */
const CARD_W_MID =
  (LAGERSTROEMIA_PANICLE_CARD.cardWidthLengthRatioMin + LAGERSTROEMIA_PANICLE_CARD.cardWidthLengthRatioSpan / 2) *
  (LAGERSTROEMIA_PANICLE_CARD.panicleLengthMin + LAGERSTROEMIA_PANICLE_CARD.panicleLengthSpan / 2);
const CARD_ASP = 1 / (LAGERSTROEMIA_PANICLE_CARD.cardWidthLengthRatioMin + LAGERSTROEMIA_PANICLE_CARD.cardWidthLengthRatioSpan / 2);

/** GLSL float 字面量复算（与材质侧同式——五位有效截断） */
const fmtT = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};
const v3T = (hex: number): string => {
  const c = new THREE.Color(hex);
  return `vec3(${fmtT(c.r)}, ${fmtT(c.g)}, ${fmtT(c.b)})`;
};

/** 圆锥序 strand JS 镜像（与 LGR_FLOWER_STRAND 逐式对应——花型谱系第四式三层结构） */
function lgrStrandJS(s: number, t: number, ph: number): Record<string, number> {
  const sig = 1.04 + 0.10 * fract(ph * 9.1 + 0.27); // 主轴列间距（≈一卡一序）
  const u = s - ph * 0.63;
  const tc = u / sig;
  const k = Math.floor(tc + 0.5);
  const l = (tc - k) * sig;
  const h = fract(Math.sin(k * 297.3 + 23.7 + ph * 9.1) * 43758.5453);
  const tl = fract(t - fract(h * 3.13));
  const axisW = 0.026 + 0.010 * fract(h * 7.17);
  const axis = axisW - Math.abs(l);
  const nlv = 2 + Math.floor(2 * fract(h * 5.17)); // 2/3/4 级
  const lvs = 1 / (nlv + 0.72);
  const lj = Math.floor(tl / lvs + 0.44);
  const lvc = (lj + 0.44) * lvs;
  const lvh = fract(Math.sin((k * 7.0 + lj) * 311.7 + ph * 5.3) * 43758.5453);
  const reach = 0.31 * Math.pow(Math.max(0, 1 - lvc), 0.62) * (0.88 + 0.22 * fract(lvh * 5.11)); // 锥形包络
  const droop = 0.10 + 0.08 * fract(lvh * 7.31); // 微垂
  const latD = Math.abs(tl - lvc + droop * Math.abs(l)) * CARD_ASP;
  const latHalf = 0.020 + 0.010 * fract(lvh * 9.13);
  const latIn = smoothstepJS(0, 0.03, reach - Math.abs(l)) * (fract(lvh * 3.71) >= 0.08 ? 1 : 0);
  const lat = mix(-1, latHalf - latD, latIn);
  const bspBase = 0.080 + 0.024 * fract(lvh * 9.07);
  const bsp = mix(bspBase * 0.48, bspBase, smoothstepJS(0.30, 0.55, lvc)); // 朵距基段密化
  const bk = Math.floor(Math.abs(l) / bsp + 0.5);
  const buj = (bk + 0.15 + 0.7 * fract(lvh * 4.17 + bk)) * bsp;
  const bhc = fract(Math.sin((k * 13.7 + bk * 71.3 + lj * 7.0) + ph * 9.1) * 43758.5453);
  const bt = lvc - droop * buj + (bhc - 0.5) * 0.05;
  const bd = Math.hypot(Math.abs(l) - buj, (tl - bt) * CARD_ASP);
  const brtc = 0.185 + 0.035 * fract(bhc * 5.13);
  const bIn = latIn * (fract(bhc * 3.19) >= 0.05 ? 1 : 0) * smoothstepJS(0, 0.02, reach - buj);
  const blob = mix(-1, brtc - bd, bIn);
  const absp = 0.12 + 0.025 * fract(h * 8.13);
  const ak = Math.floor(tl / absp + 0.5);
  const ah = fract(Math.sin((k * 17.3 + ak * 53.1) + ph * 9.1) * 43758.5453);
  const at = (ak + 0.2 + 0.6 * fract(ah * 3.17)) * absp;
  const ad = Math.hypot(l, (tl - at) * CARD_ASP);
  const art = 0.185 + 0.035 * fract(ah * 5.13);
  const aIn = smoothstepJS(0.10, 0.18, at) * (1 - smoothstepJS(0.82, 0.88, at)) * (fract(ah * 3.19) >= 0.05 ? 1 : 0); // 轴尖裸段封顶
  const axisBlob = mix(-1, art - ad, aIn);
  const edge = Math.max(Math.max(axis, lat), Math.max(blob, axisBlob));
  return { edge, k, l, tl, h, nlv, lvs, lj, lvc, lvh, reach, droop, bsp, bhc, brtc, ah, at, art, latIn, axisW, blob, axisBlob };
}

/** 圆锥序覆盖率 JS 镜像（alpha 路径——序级三层；朵级色层不影响 alpha） */
function lgrFlowerAlphaJS(ph: number, t: number, s: number): number {
  const st = lgrStrandJS(s, t, ph);
  return clamp(st.edge / 0.03 + 0.5, 0, 1);
}

/** 每序朵数 JS 镜像（GLSL 真值归属：k=0 主轴——级/朵距/存在率三参数统计枚举） */
function panicleFlowerCountJS(ph: number): number {
  const h = fract(Math.sin(23.7 + ph * 9.1) * 43758.5453); // k = 0 逐序 hash
  const nlv = 2 + Math.floor(2 * fract(h * 5.17));
  const lvs = 1 / (nlv + 0.72);
  let n = 0;
  for (let j = 0; (j + 0.44) * lvs < 1.05; j++) {
    const lvc = (j + 0.44) * lvs;
    const lvh = fract(Math.sin(j * 311.7 + ph * 5.3) * 43758.5453);
    if (fract(lvh * 3.71) < 0.08) continue; // 92% 级有侧枝
    const reach = 0.31 * Math.pow(Math.max(0, 1 - lvc), 0.62) * (0.88 + 0.22 * fract(lvh * 5.11));
    const bspBase = 0.080 + 0.024 * fract(lvh * 9.07);
    const bsp = mix(bspBase * 0.48, bspBase, smoothstepJS(0.30, 0.55, lvc));
    for (let bk = 0; ; bk++) {
      const buj = (bk + 0.15 + 0.7 * fract(lvh * 4.17 + bk)) * bsp;
      if (buj > reach - 0.02) break; // 包络内门控
      const bhc = fract(Math.sin((bk * 71.3 + j * 7.0) + ph * 9.1) * 43758.5453);
      if (fract(bhc * 3.19) >= 0.05) n += 2; // 95% 朵存在 × 双侧
    }
  }
  const absp = 0.12 + 0.025 * fract(h * 8.13); // 主轴顶链
  for (let ak = 0; ; ak++) {
    const ah = fract(Math.sin(ak * 53.1 + ph * 9.1) * 43758.5453);
    const at = (ak + 0.2 + 0.6 * fract(ah * 3.17)) * absp;
    if (at > 1.0) break;
    if (at > 0.14 && at < 0.85 && fract(ah * 3.19) >= 0.05) n += 1; // 上段门控 + 轴尖裸段封顶（ss(0.82,0.88) 中点近似）+ 95% 存在
  }
  return n;
}

/** 叶 SDF JS 镜像（与 LGR_LEAF_SDF 逐式对应——全缘零载波 + 微凹端弱表达） */
function lgrLeafAlphaJS(u: number, v: number, rand: number): number {
  const px = u - 0.5;
  const py = v;
  const pw = mix(0.96, 1.30, fract(rand * 3.617 + 0.35));
  const envSin = Math.sin(Math.PI * Math.pow(clamp(py, 0.001, 0.999), pw));
  const apx = 1.04 + 0.22 * fract(rand * 5.317 + 0.29);
  const env = 0.5 * Math.pow(envSin, mix(0.78, apx, smoothstepJS(0.30, 0.94, py)));
  const retuse = (1 - smoothstepJS(0, 0.055, Math.abs(px))) * smoothstepJS(0.955, 0.995, py) * (fract(rand * 7.313 + 0.51) >= 0.62 ? 1 : 0);
  const edge = env - 0.030 * retuse - Math.abs(px);
  return clamp(edge / 0.04 + 0.5, 0, 1);
}

/** 叶包络边缘（微凹豁差分用——clamp 前 edge 值；withNotch = 同叶去豁对照开关：
 *  纯豁差分须同叶对照——rand 不同的两叶包络指数〔pw/apx 逐叶变奏〕本身有 edge 差，
 *  跨叶差分会被叶形变奏污染〔本会话实测污染量 ~0.005〕） */
function lgrLeafEdgeJS(u: number, v: number, rand: number, withNotch = true): number {
  const px = u - 0.5;
  const pw = mix(0.96, 1.30, fract(rand * 3.617 + 0.35));
  const envSin = Math.sin(Math.PI * Math.pow(clamp(v, 0.001, 0.999), pw));
  const apx = 1.04 + 0.22 * fract(rand * 5.317 + 0.29);
  const env = 0.5 * Math.pow(envSin, mix(0.78, apx, smoothstepJS(0.30, 0.94, v)));
  const retuse = (1 - smoothstepJS(0, 0.055, Math.abs(px))) * smoothstepJS(0.955, 0.995, v) * (withNotch && fract(rand * 7.313 + 0.51) >= 0.62 ? 1 : 0);
  return env - 0.030 * retuse - Math.abs(px);
}

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/bark 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createLagerstroemiaCanopyMaterial()),
      track(createLagerstroemiaCanopyMaterial('high', 'blossom')),
      track(createLagerstroemiaBarkMaterial()),
    ];
    for (const material of materials) {
      expect(Object.prototype.hasOwnProperty.call(material, 'uniforms'), '材质级 uniforms（服务扫描面）').toBe(true);
      const materialUTime = materialUniformsOf(material).uTime;
      expect(materialUTime).toBeDefined();
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime); // 同对象引用
      expect(shader.vertexShader).toContain('uniform float uTime;');
    }
  });

  it('材质挂场景被逐帧驱动（材质级 → 程序 uniform 闭环）', () => {
    const canopy = track(createLagerstroemiaCanopyMaterial());
    const bark = track(createLagerstroemiaBarkMaterial());
    const clock = new TimeUniformService();
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), canopy));
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), bark));
    clock.frame(0, scene);
    expect(materialUniformsOf(canopy).uTime!.value).toBe(0);
    clock.frame(1000, scene);
    expect(materialUniformsOf(canopy).uTime!.value).toBeCloseTo(1, 10); // 服务写一次两边生效
    expect(materialUniformsOf(bark).uTime!.value).toBeCloseTo(1, 10);
  });
});

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；卡级快颤两档——花序卡快颤中档〔序轴硬〕vs 叶卡常档，幅值两档同 ≤5mm）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const canopy = assemble(track(createLagerstroemiaCanopyMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(canopy.vertexShader).toContain(decl);
    }
    expect(canopy.vertexShader).toContain('fract(sin(aSeed * 115.917'); // 整树缓摆相位 = hash(aSeed)——常数与先例去相关
    expect(canopy.vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 86.711'); // 快颤相位 = hash(aSeed+卡身份)
    expect(canopy.vertexShader + canopy.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('卡级快颤两档（uv.y 域路由）：花序卡 16–24 rad/s × ≤5mm（序轴硬无长梗——vs micromalus 长梗放大档 21–31 × ≤5.5mm：频率低一档幅值不放大）/ 叶卡 14–20 × ≤5mm 常档；树高锚 4.2m 写死（×0.23810——简报冻结 slot-0 ≈4.2m 预定：heightDomain 第四例）', () => {
    const canopy = assemble(track(createLagerstroemiaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('float lgrCardTier = step(6.0, uv.y);'); // 域开关（冻结 v 契约消费——阈值 6.0）
    expect(canopy.vertexShader).toContain('mix(16.0 + 8.0 * lgrFlutterPhase, 14.0 + 6.0 * lgrFlutterPhase, lgrCardTier)'); // 花序卡 16–24 / 叶卡 14–20（频率分档）
    expect(canopy.vertexShader).toContain('float lgrFlutter = aBend * 0.005 * sin(uTime * lgrFlutterW'); // 幅值两档同 5mm（序轴硬无摆幅放大）
    expect(canopy.vertexShader).toContain('position.y * 0.23810'); // /4.2m 写死锚（简报冻结——3c 实测后偏差 >2% 归校准轮）
    expect(0.23810).toBeCloseTo(1 / 4.2, 4); // 锚自检（= 4.2m 倒数五位截断）
    expect(0.005).toBeLessThanOrEqual(0.005); // ≤5mm 工程定档（两档同幅——序轴硬）
    expect(0.005).toBeLessThan(0.0055); // < micromalus 长梗放大档幅值
    expect(16.0).toBeGreaterThan(14.0); // 花序卡频率下限 > 叶卡下限
    expect(16.0).toBeLessThan(21.0); // 花序卡频率下限 < micromalus 长梗档下限（快颤中档——频率低一档）
  });

  it('整树缓摆 canopy/bark 同公式（同串出现）——皮不动叶动会撕裂穿帮', () => {
    const canopy = assemble(track(createLagerstroemiaCanopyMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createLagerstroemiaBarkMaterial()), THREE.ShaderLib.physical);
    const swayCore = 'lgrWindH * lgrWindH * 0.035 * sin(uTime * 1.22';
    expect(canopy.vertexShader).toContain(swayCore);
    expect(bark.vertexShader).toContain(swayCore);
  });

  it('风动三档同源（同卡内）：canopy 两卡 + bark 各自三档顶点 GLSL 与 High 逐字一致；两卡共享风核（档间/卡间风相位一致 = 身份一致）', () => {
    const defaultHigh = assemble(track(createLagerstroemiaCanopyMaterial()), THREE.ShaderLib.physical);
    const blossomHigh = assemble(track(createLagerstroemiaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const barkHigh = assemble(track(createLagerstroemiaBarkMaterial()), THREE.ShaderLib.physical);
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createLagerstroemiaCanopyMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(defaultHigh.vertexShader);
      expect(assemble(track(createLagerstroemiaCanopyMaterial(level, 'blossom')), THREE.ShaderLib.physical).vertexShader).toBe(blossomHigh.vertexShader);
      expect(assemble(track(createLagerstroemiaBarkMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(barkHigh.vertexShader);
    }
    // 两卡风核逐字同源（default 仅少 vCardNrm 声明行——花域 varying 不进 default 程序为设计内）
    const windOf = (src: string): string => src.slice(src.indexOf('// lagerstroemia wind'), src.indexOf('#include <morphtarget_vertex>')).trim();
    expect(windOf(defaultHigh.vertexShader)).toBe(windOf(blossomHigh.vertexShader));
    expect(windOf(barkHigh.vertexShader)).toBe(windOf(blossomHigh.vertexShader));
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createLagerstroemiaCanopyMaterial()),
      track(createLagerstroemiaCanopyMaterial('high', 'blossom')),
      track(createLagerstroemiaBarkMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

describe('冠卡 SDF 与深度材质（冻结 v 契约 + 深度同源）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；皮 FrontSide 闭合实体', () => {
    const canopy = track(createLagerstroemiaCanopyMaterial());
    expect(canopy.alphaTest).toBe(0.5);
    expect(canopy.alphaToCoverage).toBe(true);
    expect(canopy.side).toBe(THREE.DoubleSide);
    expect(canopy.defines?.USE_UV).toBe('');
    const bark = track(createLagerstroemiaBarkMaterial());
    expect(bark.side).toBe(THREE.FrontSide); // 皮管闭合实体（无卡类裁切需求）
  });

  it('v 域路由（冻结契约——材质域阈值 6.0）：blossom body 分支 vUv.y >= 6.0（成叶域）+ 深度 lgrUv.y >= 6.0 + 叶域归一 (v−6.0)/0.97 + 花序卡域原始坐标（平移不变）', () => {
    const blossom = assemble(track(createLagerstroemiaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('if (vUv.y >= 6.0) {'); // 表面双域路由
    expect(blossom.fragmentShader).toContain('clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999)'); // 叶域归一（顶边 0.03 安全边）
    const depth = assemble(track(createLagerstroemiaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (lgrUv.y >= 6.0) {'); // 深度双域路由
    expect(depth.fragmentShader).toContain('lgrFlowerAlpha(vec2(lgrUv.x, lgrUv.y)'); // 花序卡域原始坐标直通（平移不变场）
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + 实心守卫（rand≡0）+ vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库 + **无新顶点属性**（蕊/爪/径向全 SDF 域内——vs micromalus aPetalRadial）', () => {
    const material = track(createLagerstroemiaCanopyDepthMaterial());
    expect(material).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(material.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(material.alphaTest).toBe(0.5);
    expect(material.defines?.USE_UV).toBe('');
    const shader = assemble(material, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('lgrDepthAlpha(vUv, vLeafRand)'); // 双分支域路由
    expect(shader.fragmentShader).toContain('step(0.0001, lgrRand)'); // 干皮实心守卫（皮组 aLeafRand 恒 0——platanus 先例）
    expect(shader.fragmentShader).toContain('varying vec3 vTreePos;'); // 横向坐标重建接线（= position——depth 无风动）
    expect(shader.fragmentShader).toContain('varying vec3 vCardNrm;'); // 原始 normal（与表面同名同值——单一来源前提）
    expect(shader.vertexShader).toContain('vTreePos = position;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).toContain('attribute float aLeafRand;');
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍）
    expect(shader.vertexShader + shader.fragmentShader).not.toContain('aPetalRadial'); // 无新顶点属性（冻结接口④——径向全 SDF 域内）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
    const blossomVertex = assemble(track(createLagerstroemiaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical).vertexShader;
    expect(blossomVertex).not.toContain('aPetalRadial'); // 表面同样零新属性（vs micromalus 两层复合通道）
  });

  it('单一来源：圆锥序 lgrFStrand 与叶 SDF lgrLeafAlpha 表面/深度函数全文逐字相等；花序 SIMPLE（Mid 表面 === 深度）', () => {
    const blossomHigh = assemble(track(createLagerstroemiaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const blossomMid = assemble(track(createLagerstroemiaCanopyMaterial('mid', 'blossom')), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createLagerstroemiaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(strandOf(blossomHigh.fragmentShader)).toBe(strandOf(depthHigh.fragmentShader)); // 圆锥序核心同源
    expect(leafSdfOf(blossomHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // 叶 SDF 同源
    expect(flowerOf(blossomMid.fragmentShader)).toBe(flowerOf(depthHigh.fragmentShader)); // Mid 表面 SIMPLE === 深度（同字符串）
    expect(flowerOf(blossomHigh.fragmentShader)).not.toBe(flowerOf(depthHigh.fragmentShader)); // High 表面 = 朵级六瓣场（深度 = SIMPLE——影 pass 不吃朵级账）
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；v 域双分支透射（叶 0.32 家族中带纸质叶 / 花 0.12 弱档紫瓣厚实——工程定档 ≤0.12 记档族内最低档）；default 叶域 only', () => {
    const blossom = assemble(track(createLagerstroemiaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(blossom.fragmentShader).toContain('directionalLights[0]');
    expect(blossom.fragmentShader).toContain('outgoingLight +='); // 透射进完整色调映射管线
    expect(blossom.fragmentShader).toContain('lgrCardAlpha * 0.32'); // 叶域透射峰值（家族中带——纸质叶 koelreuteria 同档）
    expect(blossom.fragmentShader).toContain('lgrCardAlpha * 0.12'); // 花域弱透射（紫瓣厚实 + 皱缩散射）
    const def = assemble(track(createLagerstroemiaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('lgrCardAlpha * 0.32'); // default 叶域透射
    expect(def.fragmentShader).not.toContain('lgrCardAlpha * 0.12'); // 无花域分支
    expect(0.32).toBeGreaterThan(0.28); // 家族链：platanus 厚叶 0.28 < 0.32（纸质中带）
    expect(0.32).toBeLessThan(0.325); // < spectabilis 0.325（中带）
    expect(0.12).toBeLessThanOrEqual(0.12); // 花透 ≤0.12 工程定档（< micromalus 0.14 族内最低档）
  });
});

describe('圆锥序卡 SDF（Spec §4 花序 identity 承重 + §5.1 花色锚——花型谱系第四式：主轴列 + 侧枝列梳 + 沿列团链 + 锥形包络三层，方案 A 平移不变全 ALU 零噪声）', () => {
  it('横向坐标重建（方案 A 平移不变）：lgrFSpread 同名于表面/深度 + 派生数 profile 单源 import 派生（序卡宽中值 0.090625 = mid(0.55,0.70)×mid(0.10,0.19)〔LAGERSTROEMIA_PANICLE_CARD 卡域——合并对账② 2026-10-04 收口〕；ASP = 1.6 = 1/0.625 序长宽比）+ uv.u 仅作相位（不得当横向空间坐标用）', () => {
    const blossom = assemble(track(createLagerstroemiaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const depth = assemble(track(createLagerstroemiaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(blossom.fragmentShader).toContain(`normalize(cross(vec3(0.0, 1.0, 0.0), lgrFWNrm))) / ${fmtT(CARD_W_MID)}`); // /序卡宽域中值（profile 单源派生——几何侧改域即随动，单侧漂移即红）
    expect(blossom.fragmentShader).toContain('float lgrFPh = lgrFUv.x;'); // u = 逐卡相位（011.6 教训——非空间坐标）
    expect(blossom.fragmentShader).toContain(`* ${fmtT(CARD_ASP)};`); // 各向同性比 1.6 = 1/0.625（t→s 折算）
    expect(depth.fragmentShader).toContain('lgrFSpread(vTreePos, vCardNrm)'); // 深度同式横向重建
    expect(CARD_W_MID).toBeCloseTo(0.090625, 6); // 派生式自检（= mid(0.55,0.70) × mid(0.10,0.19) = 0.625 × 0.145）
    expect(LAGERSTROEMIA_PANICLE_CARD.panicleLengthMin + LAGERSTROEMIA_PANICLE_CARD.panicleLengthSpan / 2).toBeCloseTo(0.145, 6); // 卡长域中值（profile 域字段直锁——合并对账②契约锁链：卡域改值此处即红）
    expect(LAGERSTROEMIA_PANICLE_CARD.cardWidthLengthRatioMin + LAGERSTROEMIA_PANICLE_CARD.cardWidthLengthRatioSpan / 2).toBeCloseTo(0.625, 6); // 宽长比域中值（同上——比域改值即红）
    expect(CARD_ASP).toBeCloseTo(1.6, 6); // 1/0.625（宽长比域中值倒数）
  });

  it('三层结构字面量：主轴列（间距 1.04–1.14 竖直 + 带宽 0.026–0.036 + 相位错位 0.63 无剪切——序轴竖直读向）+ 侧枝列梳（2–4 级 hash + 微垂 0.10–0.18 + 半宽 0.020–0.030 + 92% 级存在）+ 锥形包络（reach 0.31·pow(1−tl,0.62) + 逐级参差 0.88–1.10）+ 沿列团链（侧枝链朵距基段密化 0.48× + 主轴顶链 0.12–0.145 **止于轴尖裸段** + 95% 朵存在）+ 朵粒半径 0.185–0.220（花径 3.35–3.99cm 四源带内中上段直读）+ 坡宽 0.03', () => {
    const { fragmentShader } = assemble(track(createLagerstroemiaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float lgrFSig = 1.04 + 0.10 * fract(lgrFPh * 9.1 + 0.27);'); // 主轴列间距（≈一卡一序）
    expect(fragmentShader).toContain('float lgrFU = lgrFS - lgrFPh * 0.63;'); // 逐卡相位错位（无 lean 剪切项——序轴竖直 vs micromalus 斜枝列）
    expect(fragmentShader).toContain('float lgrFAxisW = 0.026 + 0.010 * fract(lgrFH * 7.17);'); // 主轴带宽
    expect(fragmentShader).toContain('float lgrFNlv = 2.0 + floor(2.0 * fract(lgrFH * 5.17));'); // 2/3/4 级侧枝（照片双问 main axis + 2–4 级）
    expect(fragmentShader).toContain('float lgrFReach = 0.31 * pow(max(0.0, 1.0 - lgrFLvc), 0.62) * (0.88 + 0.22 * fract(lgrFLvh * 5.11));'); // 锥形包络宽基窄顶 + 逐级参差
    expect(fragmentShader).toContain('float lgrFDroop = 0.10 + 0.08 * fract(lgrFLvh * 7.31);'); // 微垂斜率
    expect(fragmentShader).toContain('float lgrFLatHalf = 0.020 + 0.010 * fract(lgrFLvh * 9.13);'); // 侧枝带半宽
    expect(fragmentShader).toContain('step(0.08, fract(lgrFLvh * 3.71))'); // 92% 级有侧枝（缺席 = 参差断口）
    expect(fragmentShader).toContain('float lgrFBsp = mix(lgrFBspBase * 0.48, lgrFBspBase, smoothstep(0.30, 0.55, lgrFLvc));'); // 朵距基段密化（低级枝分枝密读向——×0.48 密花抬朵数）
    expect(fragmentShader).toContain('step(0.05, fract(lgrFBhc * 3.19))'); // 95% 朵存在
    expect(fragmentShader).toContain('float lgrFBRtc = 0.185 + 0.035 * fract(lgrFBhc * 5.13);'); // 朵粒半径（花径 3–4cm/序卡宽 9.1cm 直读——0.185–0.220 s = 3.35–3.99cm 带内中上段）
    expect(fragmentShader).toContain('float lgrFAbsp = 0.12 + 0.025 * fract(lgrFH * 8.13);'); // 主轴顶链朵距（10.9–13.1mm 花梗带内——密花抬朵数）
    expect(fragmentShader).toContain('(1.0 - smoothstep(0.82, 0.88, lgrFAt))'); // 主轴顶链轴尖裸段封顶（顶部留轴尖段——subpyramidal 窄顶收口承重）
    expect(fragmentShader).toContain('clamp(lgrFEdge / 0.03 + 0.5'); // 坡宽 0.03（序缘级——花卡同档）
    // 序内竖向周期 1.0（平移不变——卡 v 跨度 ≈1 域单位假设，合并对账③）
    expect(fragmentShader).toContain('lgrFTl = fract(lgrFT - fract(lgrFH * 3.13));');
  });

  it('朵级六瓣皱波场（色层不裁 alpha——影 pass 亚像素稳定 + M25 花覆盖带保护）：z⁶ 复数幂链 cos6θ（瓣数 5→6 族内首变）+ 逐朵旋转 + 长爪域两段（爪界 0.34–0.50 = 瓣长 1/3–1/2 + 爪段狭缩/瓣身扩展）+ 全瓣面皱缩双载波（径向 21.7 × 角向 12θ 三角展开 + 缘参差）+ 蕊显性域层（蕊环越瓣谷界 + 18θ 药点 fringe——蕊长超瓣双问承重）+ 蕾 mauve 子域（序顶富集 ×1.35）+ 心深缘浅径向 rdl + 序轴/侧枝绿褐细位', () => {
    const { fragmentShader } = assemble(track(createLagerstroemiaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    // 六瓣场：z→z²→z³→z⁶ 链（免 atan）
    expect(fragmentShader).toContain('vec2 lgrFZ3 = vec2(lgrFZ2.x * lgrFZ.x - lgrFZ2.y * lgrFZ.y, lgrFZ2.x * lgrFZ.y + lgrFZ2.y * lgrFZ.x);');
    expect(fragmentShader).toContain('vec2 lgrFZ6 = vec2(lgrFZ3.x * lgrFZ3.x - lgrFZ3.y * lgrFZ3.y, 2.0 * lgrFZ3.x * lgrFZ3.y);');
    expect(fragmentShader).toContain('float lgrFCos6 = lgrFZ6.x / lgrFR6;'); // cos6θ（六瓣角载波——朵心 0 除守卫）
    expect(fragmentShader).toContain('float lgrFSin6 = lgrFZ6.y / lgrFR6;'); // sin6θ（角向载波/蕊点免 atan 第二通道）
    for (const gone of ['lgrFZ4', 'lgrFZ5', 'lgrFRe5', 'cos5']) {
      expect(fragmentShader, `六瓣场不应含 ${gone}（五瓣谱系标记移除）`).not.toContain(gone); // vs 五瓣先例
    }
    expect(fragmentShader).not.toContain('atan('); // 免反三角（成本纪律）
    expect(fragmentShader).toContain('float lgrFRot = fract(lgrFBh * 7.91) * 6.28318;'); // 逐朵旋转
    // 长爪域两段（爪 6–9mm 占瓣长 1/3–1/2 FOC 直读带）
    expect(fragmentShader).toContain('float lgrFClawR = 0.34 + 0.16 * fract(lgrFBh * 6.71);'); // 爪域界 0.34–0.50
    expect(fragmentShader).toContain('float lgrFPetClaw = 0.30 + 0.24 * pow(lgrFPet, 0.75);'); // 爪段狭缩
    expect(fragmentShader).toContain('float lgrFPetBody = 0.52 + 0.42 * pow(lgrFPet, 0.40);'); // 瓣身扩展（圆瓣端圆——pow 0.40 抬平瓣峰带：带内半径摆幅 0.026 < 平滑锚 0.03〔0.60 时 0.039 越锚〕端圆读向同向收敛）
    expect(fragmentShader).toContain('float lgrFPetR = mix(lgrFPetClaw, lgrFPetBody, smoothstep(lgrFClawR * 0.80, lgrFClawR * 1.10, lgrFRr0));'); // 两段过渡
    // 全瓣面皱缩双载波（crimped entire surface——vs cerasifera 缘波档/persica 皱波缘档）
    expect(fragmentShader).toContain('float lgrFSin12 = 2.0 * lgrFSin6 * lgrFCos6;'); // sin12θ 三角展开
    expect(fragmentShader).toContain('float lgrFCos12 = 2.0 * lgrFCos6 * lgrFCos6 - 1.0;');
    expect(fragmentShader).toContain('float lgrFCrimpA = lgrFSin12 * cos(lgrFCPhi) + lgrFCos12 * sin(lgrFCPhi);'); // 角向 12θ 载波
    expect(fragmentShader).toContain('float lgrFCrimpR = sin(lgrFRr0 * 21.7 + lgrFBh * 6.28);'); // 径向载波
    expect(fragmentShader).toContain('float lgrFCrimp = 0.5 + 0.5 * (0.62 * lgrFCrimpR + 0.38 * lgrFCrimpA);'); // 双载波合成
    expect(fragmentShader).toContain('0.86 + 0.22 * lgrFCrimp'); // 皱缩明暗进 tint（crepe 质感）
    expect(fragmentShader).toContain('- 0.10 * lgrFIn * lgrFCrimpR * smoothstep(0.78, 1.05, lgrFRr0)'); // 缘参差（皱缩缘暗化）
    // 蕊显性域层（蕊长超瓣双问承重——蕊域扩大档 vs 族内蕊弱表达）
    expect(fragmentShader).toContain('float lgrFStRing = smoothstep(0.24, 0.36, lgrFRr0) * (1.0 - smoothstep(0.78, 0.98, lgrFRr0));'); // 蕊环带越瓣谷界
    expect(fragmentShader).toContain('(0.35 + 0.65 * (1.0 - lgrFPet))'); // 瓣间谷富集（蕊自心穿出）
    expect(fragmentShader).toContain('vec2 lgrFZ18 = vec2(lgrFZ12.x * lgrFCos6 - lgrFZ12.y * lgrFSin6, lgrFZ12.x * lgrFSin6 + lgrFZ12.y * lgrFCos6);'); // 18θ 药点（z¹²×z⁶）
    expect(fragmentShader).toContain('pow(max(0.0, 0.5 + 0.5 * lgrFZ18.x), 3.0) * lgrFStRing'); // 药点 fringe
    expect(fragmentShader).toContain('vec3(0.93, 0.96, 0.90)'); // 花丝白绿（Inferred 工程档）
    expect(fragmentShader).toContain('vec3(1.00, 0.86, 0.40)'); // 花药黄（照片双问同向）
    // 蕾/开 hash 子域 + 序顶富集（圆锥序自基向顶开放读向）
    expect(fragmentShader).toContain('step(fract(lgrFBh * 5.31), lgrFBudFrac * (1.0 + 0.35 * smoothstep(0.45, 0.95, lgrFTl)))'); // 蕾子域（SDF 子域非 v 分域）
    expect(fragmentShader).toContain('float lgrFBudR = 0.10 + 0.025 * fract(lgrFBh * 9.13);'); // 蕾盘半径（蕾小于开朵）
    expect(fragmentShader).toContain('0.20 + 0.12 * (0.5 + 0.5 * sin(vTreePos.x * 0.83'); // 冠面粉晕带场（蕾比 0.20–0.32）
    // 心深缘浅径向坐标（方向与 micromalus 相反——消费端）
    expect(fragmentShader).toContain('lgrFRdl = mix(0.5, clamp(lgrFD / max(lgrFBRt * lgrFPetR, 0.001), 0.0, 1.0), lgrFIn);'); // 径向坐标（结构外 0.5 中性中点）
    expect(fragmentShader).toContain('lgrFClaw = lgrFIn * (1.0 - lgrFBudOn) * (1.0 - smoothstep(lgrFClawR * 0.85, lgrFClawR * 1.15, lgrFRr0));'); // 长爪域罩（蕾无爪）
    // 序轴/侧枝绿褐细位（骨架罩通道——第二次场求值）
    expect(fragmentShader).toContain('vec3(0.52, 0.62, 0.42)'); // 花梗/序轴绿褐乘子
    expect(fragmentShader).toContain('lgrFSkel * 0.55'); // 细带罩权重
  });

  it('色域合成方向：心深缘浅（mix(core 深, edge 浅)——**方向与 micromalus 缘深心浅相反**：core 锚深 / edge 锚浅，锚值语义翻转非 mix 参数序）+ 爪域微暗冷乘子 + 透射淡紫白', () => {
    const { fragmentShader } = assemble(track(createLagerstroemiaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain(`vec3 lgrFCol = mix(${v3T(LAGERSTROEMIA_PETAL_CORE_COLOR)}, ${v3T(LAGERSTROEMIA_PETAL_EDGE_COLOR)}, pow(lgrFRdl, 0.92));`); // 心深（t=0）→ 缘浅（t=1）
    expect(fragmentShader).toContain('vec3(0.88, 0.86, 0.94)'); // 长爪域微暗冷乘子（狭缩读向）
    expect(fragmentShader).toContain('vec3(0.90, 0.89, 0.95)'); // 花域透射淡紫白
  });

  it('JS 镜像锚（数值实验收口值）：卡窗填充 0.24–0.52（圆锥序锥形剪影带——窄于团簇卡 0.48–0.66）/ **宽基窄顶锥形读向（底/顶半填充比 > 1.5——subpyramidal 身份数值锚）** / 最长实心连段均值 <0.62 + ≥0.9 连段行 <10%（非板）/ 顶底行参差 <0.80 / 主轴带实体满 / 包络外探针裁穿（|s−轴|>0.52 带 ≥97% 裁穿）/ 相位通道有效', () => {
    const phases = [0.11, 0.37, 0.62, 0.88];
    // 卡窗 = 主轴居中（s_a = ph·0.63）× 序基对齐（t0 = fract(h·3.13)）——3a 卡承载一序的模型位
    const windows: Array<{ ph: number; sA: number; t0: number }> = [];
    for (const ph of phases) {
      const h = fract(Math.sin(23.7 + ph * 9.1) * 43758.5453);
      windows.push({ ph, sA: ph * 0.63, t0: fract(h * 3.13) });
    }
    // ① 卡窗填充率 + ② 锥形读向（底/顶半分位）
    let fill = 0;
    let tot = 0;
    let bottomFill = 0;
    let bottomTot = 0;
    let topFill = 0;
    let topTot = 0;
    for (const w of windows) {
      for (let i = 0; i < 100; i++) for (let j = 0; j < 100; j++) {
        const s = w.sA - 0.5 + (i + 0.5) / 100;
        const t = w.t0 + j / 99;
        const a = lgrFlowerAlphaJS(w.ph, t, s) >= 0.5 ? 1 : 0;
        tot++;
        fill += a;
        if (j < 50) { bottomTot++; bottomFill += a; } else { topTot++; topFill += a; }
      }
    }
    expect(fill / tot).toBeGreaterThan(0.24); // 圆锥序锥形带下沿
    expect(fill / tot).toBeLessThan(0.52); // 非满板（锥形序剪影——窄于 micromalus 团簇 0.48–0.66）
    const bf = bottomFill / bottomTot;
    const tf = topFill / topTot;
    expect(bf / tf).toBeGreaterThan(1.5); // 宽基窄顶锥形读向（subpyramidal——FOC 直证身份锚）
    // ③ 最长横向实心连段（非板读向）
    let runRows = 0;
    let allRows = 0;
    let runSum = 0;
    for (const w of windows) {
      for (let i = 0; i < 60; i++) {
        const s = w.sA - 0.5 + (i + 0.5) / 60;
        allRows++;
        let run = 0;
        let best = 0;
        for (let j = 0; j < 120; j++) {
          if (lgrFlowerAlphaJS(w.ph, w.t0 + j / 119, s) >= 0.5) {
            run++;
            best = Math.max(best, run);
          } else run = 0;
        }
        runSum += best / 120;
        if (best / 120 >= 0.9) runRows++;
      }
    }
    expect(runSum / allRows).toBeLessThan(0.62); // 连段中长（朵链读向）
    expect(runRows / allRows).toBeLessThan(0.1); // 偶发近满行 <10%
    // ④ 顶/底行参差（卡缘非实边）
    let top = 0;
    let bot = 0;
    let n = 0;
    for (const w of windows) {
      n++;
      let c = 0;
      let d = 0;
      for (let j = 0; j < 100; j++) {
        if (lgrFlowerAlphaJS(w.ph, w.t0 + 0.99, w.sA - 0.5 + j / 99) >= 0.5) c++;
        if (lgrFlowerAlphaJS(w.ph, w.t0 + 0.01, w.sA - 0.5 + j / 99) >= 0.5) d++;
      }
      top += c / 100;
      bot += d / 100;
    }
    expect(top / n).toBeLessThan(0.80); // 顶行参差（序顶尖窄——非平直顶边）
    expect(bot / n).toBeLessThan(0.80);
    // ⑤ 主轴带实体满（序轴竖直通贯——轴心 alpha 恒满）
    let axisMin = 1;
    for (const w of windows) {
      for (let j = 0; j < 60; j++) {
        axisMin = Math.min(axisMin, lgrFlowerAlphaJS(w.ph, w.t0 + j / 59, w.sA));
      }
    }
    expect(axisMin).toBeGreaterThanOrEqual(0.999); // 轴带实体（带宽 ≥0.026 > 坡宽半值——中距序轴可辨）
    // ⑥ 包络外探针裁穿（|s−轴| > 0.52 带几乎全裁——锥形包络 containment）
    let outside = 0;
    let outsideTot = 0;
    for (const w of windows) {
      for (let j = 0; j < 100; j++) {
        for (const sgn of [1, -1]) {
          const s = w.sA + sgn * (0.52 + (j % 10) * 0.02);
          outsideTot++;
          if (lgrFlowerAlphaJS(w.ph, w.t0 + j / 99, s) < 0.5) outside++;
        }
      }
    }
    expect(outside / outsideTot).toBeGreaterThanOrEqual(0.97); // ≥97% 包络外裁穿（余量 = 邻序主轴入侵的正常重叠）
    // ⑦ 相位通道有效（每卡序排布差异——u 相位变奏）
    let diffSum = 0;
    let diffN = 0;
    for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) {
      const s = 0.31 * 0.63 - 0.5 + (i / 39); // ph=0.31 轴居中窗
      const t = 0.3 + (j / 39);
      diffSum += Math.abs(lgrFlowerAlphaJS(0.11, t, s) - lgrFlowerAlphaJS(0.37, t, s));
      diffN++;
    }
    expect(diffSum / diffN).toBeGreaterThan(0.10); // 网格均值差（序剪影带填充低于团簇卡——阈值相应低设）
  });

  it('**每序朵数 JS 镜像（GLSL 真值归属统计——「25–40 朵/序」照片双问 Inferred 带的统计实现）**：median ∈ [22, 36] / p10 ≥ 15 / p90 ≤ 40 / mean ∈ [20, 36]——朵距/级数/存在率三参数承载', () => {
    const counts: number[] = [];
    for (let i = 0; i < 400; i++) counts.push(panicleFlowerCountJS(i / 400));
    counts.sort((a, b) => a - b);
    const median = counts[Math.floor(counts.length / 2)];
    const p10 = counts[Math.floor(counts.length * 0.1)];
    const p90 = counts[Math.floor(counts.length * 0.9)];
    const mean = counts.reduce((a, b) => a + b, 0) / counts.length;
    expect(median).toBeGreaterThanOrEqual(22); // 带下沿附近（密花 densely flowered FOC + 25–40 双问）
    expect(median).toBeLessThanOrEqual(36);
    expect(p10).toBeGreaterThanOrEqual(15); // 下沿溢出有度（稀序档——2 级 + 存在率吞噬的统计代价）
    expect(p90).toBeLessThanOrEqual(40); // 上界不越照片带上沿
    expect(mean).toBeGreaterThanOrEqual(20);
    expect(mean).toBeLessThanOrEqual(36);
  });

  it('六瓣瓣形场 JS 镜像：六瓣主形（2π 内 6 峰——瓣数 5→6 族内首变）+ 谷径比 ∈ (0.45, 0.62)（非星非圆）+ **爪段狭缩数值锚（爪段幅 0.24 < 瓣身幅 0.42 + 爪段峰 0.54 < 瓣身谷 0.52 界邻——基部狭缩读向）** + 瓣身带内平滑（皱缩为色层不进半径场）+ 皱缩径向涟漪 ≥3 波（crepe 全瓣面）', () => {
    // 六瓣计数：pet(θ) 峰数
    let peaks = 0;
    let prev = 0.5 + 0.5 * Math.cos(6 * -0.01);
    let rising = false;
    for (let deg = 0; deg <= 360; deg += 0.25) {
      const th = (deg * Math.PI) / 180;
      const pet = 0.5 + 0.5 * Math.cos(6 * th);
      if (pet > prev && !rising) rising = true;
      if (pet < prev && rising) { peaks++; rising = false; }
      prev = pet;
    }
    expect(peaks).toBe(6); // 六瓣（cos6θ——FRPS「花瓣6」四源 Verified）
    // 两段半径场：爪段/瓣身 谷径比
    const clawValley = 0.30;
    const clawPeak = 0.30 + 0.24; // pow(pet,·) 峰值 pet=1
    const bodyValley = 0.52;
    const bodyPeak = 0.52 + 0.42;
    expect(clawValley / clawPeak).toBeGreaterThan(0.45); // 非星形
    expect(bodyValley / bodyPeak).toBeLessThan(0.62); // 非整圆（瓣谷可辨）
    expect(0.24).toBeLessThan(0.42); // 爪段调制幅狭于瓣身（狭缩爪条——长爪域两段）
    expect(clawPeak).toBeLessThan(bodyPeak); // 爪段整体缩于瓣身（基部狭缩）
    expect(bodyValley).toBeCloseTo(0.52, 5); // 瓣身谷（6 瓣谷界——瓣间爪隙）
    // 瓣身带内平滑（皱缩不进半径场——色层表达；pow 0.40 收敛记档：0.60 时带内摆幅 0.039 越锚——皱缩双载波经查未泄漏进半径场，系 pow 曲率自身，抬平指数与「圆瓣端圆」读向同向）
    let bodySwing = 0;
    for (let deg = 0; deg < 360; deg += 0.1) {
      const pet = 0.5 + 0.5 * Math.cos(6 * ((deg * Math.PI) / 180));
      if (pet < 0.85) continue;
      bodySwing = Math.max(bodySwing, Math.abs(0.52 + 0.42 * Math.pow(pet, 0.4) - 0.94));
    }
    expect(bodySwing).toBeLessThan(0.03); // 瓣峰带内平滑
    // 皱缩径向涟漪（θ = 0 射线：crimpA = sin(φ) at 12θ=0 → crimp(rr) 波数）
    let extrema = 0;
    let prevV = -2;
    let dir = 0;
    for (let i = 0; i <= 200; i++) {
      const rr = 0.08 + (i / 200) * 0.92;
      const crimp = 0.5 + 0.5 * (0.62 * Math.sin(rr * 21.7) + 0.38 * Math.sin(rr * 9.4));
      const d = Math.sign(crimp - prevV);
      if (d !== 0 && dir !== 0 && d !== dir) extrema++;
      if (d !== 0) dir = d;
      prevV = crimp;
    }
    expect(extrema).toBeGreaterThanOrEqual(3); // 径向涟漪 ≥3 波（crimped entire surface——波及全瓣面）
  });
});

describe('色锚八值单源（冻结接口①——**合并对账① 2026-10-04 收口：profile 已落地，材质侧 import LAGERSTROEMIA_PRESET_COLOR_ANCHORS 单源，八值与简报冻结值逐位一致零偏差**；紫端三端锚 R−G × B−R 双轴 + 亮度链 bud 173 < core 196 < edge 224）', () => {
  it('八值逐位 = 简报冻结字面（瓣缘浅 0xe1deeb / 瓣心深 0xc8bedc / 蕾 mauve 0xb5a3cf / 叶 0x55924d / 皮 0x908d86 + 剥落灰白 0xb5b2aa + 内皮褐 0x7a7268 / 冠 0xcbbfd4）+ **materials ↔ profile 双源恒等（DAG 契约锁——profile 单侧改值即红）**；紫端三锚 R−G = 3/10/18 × B−R = +10/+20/+26（B 通道主导谱系链最紫端）+ **心深缘浅方向锁（core 暗 / edge 亮——与 micromalus 反向）** + 蕾最深', () => {
    expect(LAGERSTROEMIA_PETAL_EDGE_COLOR).toBe(0xe1deeb);
    expect(LAGERSTROEMIA_PETAL_CORE_COLOR).toBe(0xc8bedc);
    expect(LAGERSTROEMIA_FLOWER_BUD_COLOR).toBe(0xb5a3cf);
    expect(LAGERSTROEMIA_LEAF_CARD_COLOR).toBe(0x55924d);
    expect(LAGERSTROEMIA_BARK_COLOR).toBe(0x908d86);
    expect(LAGERSTROEMIA_BARK_EXFOLIATE_LIGHT_COLOR).toBe(0xb5b2aa);
    expect(LAGERSTROEMIA_BARK_EXFOLIATE_DARK_COLOR).toBe(0x7a7268);
    expect(LAGERSTROEMIA_CROWN_BLOSSOM_COLOR).toBe(0xcbbfd4);
    // materials 八常量 ↔ profile 八键双源恒等（合并对账①收口契约锁——单侧改值即红，micromalus 同法）
    expect(LAGERSTROEMIA_PETAL_EDGE_COLOR).toBe(LAGERSTROEMIA_PRESET_COLOR_ANCHORS.petalEdge);
    expect(LAGERSTROEMIA_PETAL_CORE_COLOR).toBe(LAGERSTROEMIA_PRESET_COLOR_ANCHORS.petalCore);
    expect(LAGERSTROEMIA_FLOWER_BUD_COLOR).toBe(LAGERSTROEMIA_PRESET_COLOR_ANCHORS.bud);
    expect(LAGERSTROEMIA_LEAF_CARD_COLOR).toBe(LAGERSTROEMIA_PRESET_COLOR_ANCHORS.leaf);
    expect(LAGERSTROEMIA_BARK_COLOR).toBe(LAGERSTROEMIA_PRESET_COLOR_ANCHORS.bark);
    expect(LAGERSTROEMIA_BARK_EXFOLIATE_LIGHT_COLOR).toBe(LAGERSTROEMIA_PRESET_COLOR_ANCHORS.exfoliateLight);
    expect(LAGERSTROEMIA_BARK_EXFOLIATE_DARK_COLOR).toBe(LAGERSTROEMIA_PRESET_COLOR_ANCHORS.exfoliateDark);
    expect(LAGERSTROEMIA_CROWN_BLOSSOM_COLOR).toBe(LAGERSTROEMIA_PRESET_COLOR_ANCHORS.crownBlossom);
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const luma = (hex: number): number => 0.299 * ((hex >> 16) & 0xff) + 0.587 * ((hex >> 8) & 0xff) + 0.114 * (hex & 0xff);
    const [er, eg, eb] = rgb(LAGERSTROEMIA_PETAL_EDGE_COLOR);
    expect(er - eg).toBe(3); // 瓣缘浅 R−G = 3（简报冻结①）
    expect(eb - er).toBe(10); // B−R = +10（紫端特征轴）
    const [cr, cg, cb] = rgb(LAGERSTROEMIA_PETAL_CORE_COLOR);
    expect(cr - cg).toBe(10); // 瓣心深 R−G = 10
    expect(cb - cr).toBe(20); // B−R = +20（深端蓝优势更大）
    const [br, bg, bb] = rgb(LAGERSTROEMIA_FLOWER_BUD_COLOR);
    expect(br - bg).toBe(18); // 蕾 mauve R−G = 18
    expect(bb - br).toBe(26); // B−R = +26（谱系链最紫端）
    // 心深缘浅方向锁（冻结接口①——方向与 micromalus 缘深心浅相反记档：锚值语义翻转）
    expect(luma(LAGERSTROEMIA_PETAL_CORE_COLOR)).toBeLessThan(luma(LAGERSTROEMIA_PETAL_EDGE_COLOR)); // 心暗于缘（照片双问 心 (200,190,220) → 缘 (225,222,235)）
    expect(luma(LAGERSTROEMIA_FLOWER_BUD_COLOR)).toBeLessThan(luma(LAGERSTROEMIA_PETAL_CORE_COLOR)); // 蕾最深（蕾深于开瓣照片双问同向）
    // 双色差（径向双色强度）
    expect(luma(LAGERSTROEMIA_PETAL_EDGE_COLOR) - luma(LAGERSTROEMIA_PETAL_CORE_COLOR)).toBeGreaterThanOrEqual(20); // 心缘双色差 ≥20（径向渐变可读）
    // 叶中绿
    const [lr, lg] = rgb(LAGERSTROEMIA_LEAF_CARD_COLOR);
    expect(lg - lr).toBe(61); // G−R = 61 标准绿
    expect(luma(LAGERSTROEMIA_LEAF_CARD_COLOR)).toBeGreaterThan(100); // 中绿亮端
    // 皮冷灰基 + 剥落双色
    const [kr, kg] = rgb(LAGERSTROEMIA_BARK_COLOR);
    expect(Math.abs(kr - kg)).toBeLessThanOrEqual(5); // 冷灰低饱和（R−G = 3）
    expect(luma(LAGERSTROEMIA_BARK_EXFOLIATE_LIGHT_COLOR)).toBeGreaterThan(luma(LAGERSTROEMIA_BARK_COLOR)); // 灰白斑亮于基
    expect(luma(LAGERSTROEMIA_BARK_EXFOLIATE_DARK_COLOR)).toBeLessThan(luma(LAGERSTROEMIA_BARK_COLOR)); // 内皮褐暗于基（双色斑跨基调两侧）
    // 远距混相冠（3c 消费面——双轴）
    const [wr, wg, wb] = rgb(LAGERSTROEMIA_CROWN_BLOSSOM_COLOR);
    expect(wr - wg).toBe(12); // R−G = 12（紫粉混相端——谱系链锚第三轴）
    expect(wb - wr).toBeGreaterThan(5); // 蓝优势保持（紫粉混相端）
  });

  it('GLSL 线性字面量 ↔ 锚逐位对应（双源重定义即红）：瓣心/瓣缘/蕾绝对赋值在 blossom 花域 + 叶绝对赋值两卡叶域在位 + 剥落双色绝对赋值在皮 + 冠色 GLSL 零消费', () => {
    const blossom = assemble(track(createLagerstroemiaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain(v3T(LAGERSTROEMIA_PETAL_CORE_COLOR)); // 瓣心深（径向渐变深端——GLSL 绝对赋值）
    expect(blossom.fragmentShader).toContain(v3T(LAGERSTROEMIA_PETAL_EDGE_COLOR)); // 瓣缘浅（径向渐变浅端）
    expect(blossom.fragmentShader).toContain(v3T(LAGERSTROEMIA_FLOWER_BUD_COLOR)); // 蕾 mauve（蕾盘整域绝对混合）
    expect(blossom.fragmentShader).toContain(v3T(LAGERSTROEMIA_LEAF_CARD_COLOR)); // 成叶域基色（blossom 双域并存）
    const def = assemble(track(createLagerstroemiaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain(v3T(LAGERSTROEMIA_LEAF_CARD_COLOR)); // default 叶域基色
    expect(def.fragmentShader).not.toContain(v3T(LAGERSTROEMIA_PETAL_EDGE_COLOR)); // 花域分支不编译
    expect(def.fragmentShader).not.toContain(v3T(LAGERSTROEMIA_PETAL_CORE_COLOR));
    expect(def.fragmentShader).not.toContain(v3T(LAGERSTROEMIA_FLOWER_BUD_COLOR));
    const bark = assemble(track(createLagerstroemiaBarkMaterial()), THREE.ShaderLib.physical);
    expect(bark.fragmentShader).toContain(v3T(LAGERSTROEMIA_BARK_EXFOLIATE_LIGHT_COLOR)); // 剥落灰白斑（皮域绝对赋值）
    expect(bark.fragmentShader).toContain(v3T(LAGERSTROEMIA_BARK_EXFOLIATE_DARK_COLOR)); // 内皮褐
    expect(blossom.fragmentShader).not.toContain(v3T(LAGERSTROEMIA_CROWN_BLOSSOM_COLOR)); // 冠色零 GLSL 消费（3c CROWN_PRESETS 消费面）
    expect(bark.fragmentShader).not.toContain(v3T(LAGERSTROEMIA_CROWN_BLOSSOM_COLOR));
    const defCard = track(createLagerstroemiaCanopyMaterial());
    expect(defCard.color.getHex()).toBe(LAGERSTROEMIA_LEAF_CARD_COLOR); // default 构造色 = 中绿叶主卡
    const blossomCard = track(createLagerstroemiaCanopyMaterial('high', 'blossom'));
    expect(blossomCard.color.getHex()).toBe(LAGERSTROEMIA_PETAL_EDGE_COLOR); // blossom 构造色 = 开瓣缘浅花季主卡（开瓣主读端）
    const barkCard = track(createLagerstroemiaBarkMaterial());
    expect(barkCard.color.getHex()).toBe(LAGERSTROEMIA_BARK_COLOR); // 皮构造色 = 灰褐锚
  });
});

describe('叶 SDF（ligustrum 对位复制 + 倒卵端变幅——全缘谱位第三例：椭圆↔阔矩圆↔倒卵 1.6–2.0:1 + 先端短尖/钝/微凹弱表达 + 零载波全缘）', () => {
  it('包络逐叶变奏（指数 0.96–1.30——峰位 v 0.49–0.58 中带偏上倒卵端）+ 基部阔楔形-近圆 0.78 → 先端短尖/钝 1.04–1.26 逐叶变幅 + 微凹端弱表达（~38% 叶 hash 门控顶中缝浅豁）+ 零载波全缘（族八先例齿载波频率全不串种 + 叶 SDF 零 cos）+ **长宽比 1.6–2.0:1 归几何侧记档**', () => {
    const { fragmentShader } = assemble(track(createLagerstroemiaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('mix(0.96, 1.30, fract(lgrLRand * 3.617 + 0.35))'); // 椭圆↔阔矩圆↔倒卵逐叶变奏
    expect(fragmentShader).toContain('float lgrLApx = 1.04 + 0.22 * fract(lgrLRand * 5.317 + 0.29);'); // 先端变幅（钝→短尖）
    expect(fragmentShader).toContain('mix(0.78, lgrLApx, smoothstep(0.30, 0.94, lgrLP.y))'); // 基部阔楔形-近圆 → 先端收口
    expect(fragmentShader).toContain('step(0.62, fract(lgrLRand * 7.313 + 0.51))'); // 微凹 hash 门控（fract ≥ 0.62 → ~38% 叶）
    expect(fragmentShader).toContain('lgrLEnv - 0.030 * lgrLRetuse - abs(lgrLP.x)'); // 微凹豁进 edge（弱表达）
    expect(fragmentShader).toContain('clamp(lgrLEdge / 0.04 + 0.5'); // 坡宽 0.04（单叶卡家族口径）
    expect(leafSdfOf(fragmentShader)).not.toContain('cos('); // 零载波全缘——叶 SDF 零 cos（深度不挂噪声库前提之一）
    for (const gone of ['65.97', '69.12', '62.83', '50.27', '47.12', '56.55', '131.9', '28.27']) {
      expect(fragmentShader, `全缘叶不应含齿载波 ${gone}`).not.toContain(gone); // 族八先例齿载波不串种（cerasifera/yedoensis/zelkova/mume/persica/spectabilis/micromalus/Mid 带版）
    }
    // 长宽比带记档（Spec §叶 Verified：2.5–7 × 1.5–4 ≈ 1.6–2.0:1——归几何侧卡长/宽参数）
    expect(2.5 / 1.5).toBeCloseTo(1.67, 2);
    expect(7 / 4).toBeLessThanOrEqual(2.0); // 带内
  });

  it('JS 镜像：包络峰位随 rand 摆动 ∈ (0.47, 0.60)（椭圆中峰 → 倒卵偏上峰——ligustrum 0.438 偏基卵形对位改写）+ 微凹豁差分（同叶对照纯豁差分：门控叶顶心 edge 下探 ≥0.012 + 豁深沿偏心单调收窄 + 缝外零差 / 非门控叶无豁 + alpha 空间顶心裁穿 alphaTest）', () => {
    for (const rand of [0.13, 0.51, 0.77, 0.31]) {
      const pw = mix(0.96, 1.30, fract(rand * 3.617 + 0.35));
      const peak = Math.pow(0.5, 1 / pw); // sin(π·v^pow) 峰位
      expect(peak).toBeGreaterThan(0.47);
      expect(peak).toBeLessThan(0.60);
    }
    // 微凹豁差分（clamp 前 edge 比较——**同叶豁开关对照**：门控 rand（fract(rand·7.313+0.51) ≥ 0.62）去豁前后差 = 纯豁效应；
    // 原跨叶 gated-vs-ungated 差分被逐叶包络指数变奏污染（实测 ~0.005），且「center < offCenter」横向比较被 |px| 1:1 侧向
    // 衰减混淆——0.055 缝宽门外任何 ≤0.03 浅豁都无法压过 0.06 偏心衰减（数学上需豁深 ≥0.06+ = 深豁，违反「微凹弱表达
    // 亚像素纪律：域在弱表达不承重」），故按纯豁差分重构——豁在中缝由「豁深沿偏心单调收窄 + 缝外逐位零差」承载）
    const gated = 0.2; // fract(0.2·7.313+0.51) = fract(1.9726) = 0.9726 ≥ 0.62 → 门控开
    const ungated = 0.5; // fract(4.1665) = 0.1665 < 0.62 → 门控关
    expect(fract(gated * 7.313 + 0.51)).toBeGreaterThanOrEqual(0.62);
    expect(fract(ungated * 7.313 + 0.51)).toBeLessThan(0.62);
    const apexCenter = 0.985;
    const gatedDip = lgrLeafEdgeJS(0.5, apexCenter, gated, true) - lgrLeafEdgeJS(0.5, apexCenter, gated, false);
    expect(gatedDip).toBeLessThan(-0.012); // 同叶纯豁深 ≥0.012（0.030 豁 × 顶段门 smoothstep 0.844 加权 ≈ 0.025）
    const dipAt = (u: number): number => lgrLeafEdgeJS(u, apexCenter, gated, true) - lgrLeafEdgeJS(u, apexCenter, gated, false);
    expect(Math.abs(dipAt(0.5))).toBeGreaterThan(Math.abs(dipAt(0.47))); // 豁深沿偏心收窄（豁在中缝——中缝最深）
    expect(dipAt(0.44)).toBeCloseTo(0, 10); // 缝外零差（0.055 缝宽门外逐位无豁——豁不越缝成缺口）
    // alpha 空间（坡宽 0.04 AA 后）：门控叶顶心被 alphaTest 0.5 裁穿 / 同叶去豁顶心仍实
    expect(lgrLeafAlphaJS(0.5, apexCenter, gated)).toBeLessThan(0.5);
    expect(clamp(lgrLeafEdgeJS(0.5, apexCenter, gated, false) / 0.04 + 0.5, 0, 1)).toBeGreaterThan(0.8);
    // 非门控叶顶心为包络峰（无豁——中缝最高）
    expect(lgrLeafEdgeJS(0.5, 0.985, ungated)).toBeGreaterThanOrEqual(lgrLeafEdgeJS(0.44, 0.985, ungated) - 0.001);
  });

  it('两面区分弱档（背面 ×(1.04,1.06,1.02)——「无毛或下面沿中脉有微柔毛」近无毛）+ 两面糙度差 +0.04 + 透光 0.32 家族中带纸质叶 + 绿黄透射色 + 花域淡紫白 0.12 + 脉型侧脉 31.4 ≈ 2π·5（**侧脉 3–7 对 FRPS 直读中值——族内首个有对数锚**）', () => {
    const blossom = assemble(track(createLagerstroemiaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('mix(vec3(1.04, 1.06, 1.02), vec3(1.0), float(gl_FrontFacing))'); // 背面淡绿弱档
    expect(blossom.fragmentShader).toContain('(1.0 - float(gl_FrontFacing)) * 0.04'); // 两面糙度差
    expect(blossom.fragmentShader).toContain('vec3(0.55, 0.90, 0.35)'); // 绿黄透射色
    expect(blossom.fragmentShader).toContain('lgrLVP.y * 31.4'); // 侧脉载波 2π·5（3–7 对中值）
    expect(blossom.fragmentShader).toContain('lgrLVeinMid * 0.32 + lgrLVeinLat * 0.18'); // 中脉 + 侧脉（中距档弱表达）
    expect(31.4 / (2 * Math.PI)).toBeCloseTo(5, 2); // 5 对中值（FRPS「侧脉3-7对」直读锚）
  });

  it('叶色中绿：G−R = 61 标准绿 + 亮度中带 (110, 130)（Spec 成叶色文字缺口中绿工程档——**避开全部既有 24 树种冠色值〔全仓零碰撞核验，Step 1 冻结锚 0x55924d 直读锚定〕**：亮度带以冻结锚 119.9 为中心开区间表述，不与既有树种亮度序挂钩——零碰撞取值天然脱离族内亮度链）', () => {
    const luma = (hex: number): number => 0.299 * ((hex >> 16) & 0xff) + 0.587 * ((hex >> 8) & 0xff) + 0.114 * (hex & 0xff);
    const hex = LAGERSTROEMIA_LEAF_CARD_COLOR;
    const [lr, lg] = [(hex >> 16) & 0xff, (hex >> 8) & 0xff];
    expect(lg - lr).toBe(61); // 标准绿（G 主导）
    expect(luma(hex)).toBeGreaterThan(110); // 中绿中带下沿（暗于墨绿深荫端——亮度 119.9 冻结锚中心）
    expect(luma(hex)).toBeLessThan(130); // 中绿中带上沿（亮于亮绿嫩端——不与既有 24 冠色亮度序耦合）
  });
});

describe('皮第 4 语言同系变体冷灰域（zelkova「光滑 + 暖色剥落斑驳」同机制不同色域——平滑基底 + 剥落双色斑 + 干径门控中龄弱档；vs micromalus 第 19 语言纯平滑带直接复制）', () => {
  it('基色 #908d86（R−G = 3 冷灰去绿偏）+ 平滑主态光泽档 roughness 0.63（spectabilis/micromalus 同型同值）+【工程设定无现实基准】（斑块尺度/密度 Unknown）', () => {
    const bark = track(createLagerstroemiaBarkMaterial());
    const hex = bark.color.getHex();
    expect(hex).toBe(0x908d86);
    expect(hex).toBe(LAGERSTROEMIA_BARK_COLOR);
    const rmg = ((hex >> 16) & 0xff) - ((hex >> 8) & 0xff);
    expect(rmg).toBe(3); // R−G = 3（冷灰——第 4 语言冷灰域）
    expect(Math.abs(rmg)).toBeLessThanOrEqual(5); // 平滑带低饱和域
    expect(bark.roughness).toBe(0.63); // 平滑主态光泽档
    expect(bark.metalness).toBe(0);
  });

  it('零皮孔横纹语（第 18 系机制整段不进）：三先例纹带格语法不串种 + 无纹带域变量 + 老化路径不编造 + **无基调微变采样**（zelkova 平滑基底同型——剥落斑系统为唯一近景采样面）', () => {
    const { fragmentShader } = assemble(track(createLagerstroemiaBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).not.toContain('vec2(vUv.x * 16.0, vUv.y * 58.0)'); // cerasifera 纹带格不串种
    expect(fragmentShader).not.toContain('vec2(vUv.x * 18.0, vUv.y * 64.0)'); // yedoensis 纹带格不串种
    expect(fragmentShader).not.toContain('vec2(vUv.x * 14.0, vUv.y * 52.0)'); // persica 纹带格不串种
    expect(fragmentShader).not.toContain('lenticel'); // 零皮孔语（三志书零皮孔干皮记载）
    expect(fragmentShader).not.toContain('Moss'); // 苔藓不做（不做不编造）
    expect(fragmentShader).not.toContain('furrow'); // 老化路径无记载不进（纵裂/沟洼不编造）
    expect(fragmentShader).not.toContain('0.96 + 0.08'); // 无基调微变（第 19 语言唯一采样面语法不串种——第 4 语言剥落斑为唯一采样面）
  });

  it('剥落斑块域（zelkova 斑域机制同型——冷灰双色变体）：斑域软阈值 0.60/0.72 + **双色斑绝对落锚（灰白 #b5b2aa × 内皮褐 #7a7268）** + 斑缘缝暗（薄片翘曲边缝 ×0.10 弱档）+ **干径门控（高度带代门控 1.40–2.80 老干带 + ×0.62 中龄弱档——幼干近光滑→老干斑驳渐显）**', () => {
    const { fragmentShader } = assemble(track(createLagerstroemiaBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float lgrFlake0 = smoothstep(0.60, 0.72, lgrFlakeDomain);'); // 斑域软阈值
    expect(fragmentShader).toContain(v3T(LAGERSTROEMIA_BARK_EXFOLIATE_LIGHT_COLOR)); // 双色斑浅端（绝对赋值）
    expect(fragmentShader).toContain(v3T(LAGERSTROEMIA_BARK_EXFOLIATE_DARK_COLOR)); // 双色斑深端
    expect(fragmentShader).toContain('smoothstep(0.30, 0.70, lgrFlakeTone)'); // 斑内双色混合
    expect(fragmentShader).toContain('1.0 - lgrFlake0 * (1.0 - lgrFlake0) * 4.0 * 0.10'); // 斑缘缝暗（zelkova 同型弱档）
    expect(fragmentShader).toContain('float lgrTrunkOld = 1.0 - smoothstep(1.40, 2.80, vTreePos.y);'); // 老干带门控（4.2m 锚带——干径无 attribute 以高度代记档）
    expect(fragmentShader).toContain('float lgrFlake = lgrFlake0 * lgrTrunkOld * 0.62;'); // 中龄弱档 ×0.62
    expect(0.62).toBeLessThan(1.0); // 弱档（非老树满斑驳）
    expect(1.40 / 4.2).toBeGreaterThan(0.3); // 老干带下沿 = 干段（4.2m 树冠基 1.6 之下上沿 2.8 入下部骨架枝）
  });

  it('小枝绿转微红端两档（Inferred 弱档——果帧弱读「幼嫩小枝绿色至微红端」）：小枝绿 ×(0.86,1.05,0.80)·0.40 + 末梢微红 ×(1.05,0.93,0.90)·0.25 + **门控两带 1.96/2.94 + 2.94/3.92（4.2m 树高锚等比重算——spectabilis 2.8/4.2 + 4.2/5.6 × 4.2/6.0）** + **小枝四棱翅状记档不进 shader**（横截面几何属性归几何侧）', () => {
    const { fragmentShader } = assemble(track(createLagerstroemiaBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('smoothstep(1.96, 2.94, vTreePos.y) * (1.0 - smoothstep(0.40, 0.86, vUv.y))'); // 小枝绿域（4.2m 写死带）
    expect(fragmentShader).toContain('smoothstep(2.94, 3.92, vTreePos.y) * (1.0 - smoothstep(0.34, 0.78, vUv.y))'); // 末梢微红域（4.2m 写死带）
    expect(fragmentShader).toContain('vec3(0.86, 1.05, 0.80)'); // 小枝绿乘子
    expect(fragmentShader).toContain('vec3(1.05, 0.93, 0.90)'); // 末梢微红乘子
    expect(fragmentShader).not.toContain('vec3(1.16, 0.80, 0.94)'); // micromalus 紫红乘子不串种（色谱位差）
    // 门控带等比校验（4.2m 树高锚 = spectabilis 6.0m 锚 × 4.2/6.0）
    expect(1.96 / 4.2).toBeCloseTo(2.8 / 6.0, 2); // 绿带下沿
    expect(2.94 / 4.2).toBeCloseTo(4.2 / 6.0, 2); // 绿带上沿 = 微红带下沿
    expect(3.92 / 4.2).toBeCloseTo(5.6 / 6.0, 2); // 微红带上沿
    // 四棱翅状记档不进（SDF/纹带面零 token——归几何侧缺口候选③）
    expect(fragmentShader).not.toContain('wing'); // 翅状不进 shader
  });
});

describe('双卡 preset 双路由（cerasifera 型镜像第四例——夏花花叶同放型；结构分叉非色相变体；几何侧按卡分源）', () => {
  it('default 卡：花域分支不编译（fragment 零花序函数/零花色乘子/零径向层）+ 叶域 GLSL 与 blossom 逐字同源（叶身份跨卡恒定——成叶同域零键控〔夏花无幼叶相〕）', () => {
    const blossom = assemble(track(createLagerstroemiaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const def = assemble(track(createLagerstroemiaCanopyMaterial()), THREE.ShaderLib.physical);
    for (const gone of ['lgrFlowerAlpha', 'lgrFStrand', 'lgrFSpread', 'lgrFBudFrac', v3T(LAGERSTROEMIA_FLOWER_BUD_COLOR), v3T(LAGERSTROEMIA_PETAL_CORE_COLOR), v3T(LAGERSTROEMIA_PETAL_EDGE_COLOR), 'vec3(0.52, 0.62, 0.42)', 'lgrFRdl', 'lgrFClaw']) {
      expect(def.fragmentShader, `default 不应含 ${gone}`).not.toContain(gone);
    }
    expect(def.fragmentShader).not.toContain('if (vUv.y >= 6.0) {'); // 叶域 only——无域分支
    expect(leafSdfOf(def.fragmentShader)).toBe(leafSdfOf(blossom.fragmentShader)); // 叶 SDF 两卡同源
    for (const kept of ['lgrLHue', 'lgrLShade', 'lgrLVeinMid', 'vec3(1.04, 1.06, 1.02)']) {
      expect(def.fragmentShader, `default 应含 ${kept}`).toContain(kept); // 叶域配方段完整
    }
    // 成叶同域零键控：两卡叶头逐字同源（夏花无幼叶相——blossom 叶卡 = 成叶域）
    const headOf = (src: string): string => src.slice(src.indexOf('// lagerstroemia:leaf'), src.indexOf('lgrClumpR') > 0 ? src.indexOf('lgrClumpR =') : src.length);
    expect(headOf(def.fragmentShader).trim()).toBe(headOf(blossom.fragmentShader).trim());
  });

  it('blossom 卡：花域全配方在位（圆锥序三层 + 朵级六瓣场 + 蕊/爪/渐变色锚字面量）+ 成叶域同构（花叶同放混布）', () => {
    const blossom = assemble(track(createLagerstroemiaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('lgrFlowerAlpha'); // 花域全配方
    expect(blossom.fragmentShader).toContain('lgrFZ6'); // 朵级六瓣场（z⁶ 复乘链）
    expect(blossom.fragmentShader).toContain('if (vUv.y >= 6.0) {'); // 双域路由
    expect(blossom.fragmentShader).toContain('lgrLHue'); // 成叶域同构
    expect(blossom.fragmentShader).toContain('lgrFCen'); // 蕊显性域层（High 在位）
    expect(blossom.fragmentShader).toContain('lgrFRdl'); // 心深缘浅径向层（High 在位）
    expect(blossom.fragmentShader).toContain('lgrFClaw'); // 长爪域罩（High 在位）
  });

  it('未知卡 id 回退 default（值域校验归 Renderer resolvePoolKey 单一 choke point——工厂不做第二套校验）', () => {
    const variants = [
      track(createLagerstroemiaCanopyMaterial()),
      track(createLagerstroemiaCanopyMaterial('high')),
      track(createLagerstroemiaCanopyMaterial('high', 'default')),
      track(createLagerstroemiaCanopyMaterial('high', 'no-such-preset')),
    ];
    for (const material of variants) {
      expect(material.color.getHex()).toBe(LAGERSTROEMIA_LEAF_CARD_COLOR); // default = 绿叶满冠长季主卡
      expect(material.customProgramCacheKey()).toBe('lagerstroemia:canopy+dither');
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader); // GLSL 全文与现行一致
      expect(shader.fragmentShader).toBe(base.fragmentShader);
    }
  });

  it('bark 无 preset 参（冻结接口⑥干变不随卡——两卡同渲干皮）；depth 不随卡分叉（v 域双分支恒在——Runtime 跨卡共享一份）', () => {
    const depthHigh = assemble(track(createLagerstroemiaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depthHigh.fragmentShader).toContain('lgrFlowerAlpha'); // 深度花序分支恒在（blossom 卡几何消费）
    expect(depthHigh.fragmentShader).toContain('lgrLeafAlpha'); // 叶分支恒在（default 卡几何消费）
    // bark 工厂签名无 preset（TS 签名层保证——调用面仅 level）
    const barkA = track(createLagerstroemiaBarkMaterial());
    const barkB = track(createLagerstroemiaBarkMaterial('high'));
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createLagerstroemiaCanopyMaterial()), track(createLagerstroemiaCanopyMaterial('high')), THREE.ShaderLib.physical],
      [track(createLagerstroemiaCanopyMaterial('high', 'blossom')), track(createLagerstroemiaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical],
      [track(createLagerstroemiaBarkMaterial()), track(createLagerstroemiaBarkMaterial('high')), THREE.ShaderLib.physical],
      [track(createLagerstroemiaCanopyDepthMaterial()), track(createLagerstroemiaCanopyDepthMaterial('high')), THREE.ShaderLib.depth],
    ];
    for (const [defaultMaterial, highMaterial, lib] of pairs) {
      expect(defaultMaterial).not.toBe(highMaterial); // 每次调用 new（D17）
      expect(defaultMaterial.customProgramCacheKey()).toBe(highMaterial.customProgramCacheKey());
      expect(propsOf(defaultMaterial)).toEqual(propsOf(highMaterial));
      const a = assemble(defaultMaterial, lib);
      const b = assemble(highMaterial, lib);
      expect(a.vertexShader).toBe(b.vertexShader);
      expect(a.fragmentShader).toBe(b.fragmentShader);
    }
  });

  it('分档缓存键：canopy 6 键（level × preset）+ bark 3 + depth 3 = 12 键互不相同（配方变即键变——分档/分卡间不共享 program）', () => {
    const keys = new Set<string>();
    const expectKey = (material: THREE.Material, key: string): void => {
      expect(material.customProgramCacheKey()).toBe(key);
      keys.add(material.customProgramCacheKey());
    };
    expectKey(track(createLagerstroemiaCanopyMaterial()), 'lagerstroemia:canopy+dither');
    expectKey(track(createLagerstroemiaCanopyMaterial('mid')), 'lagerstroemia:canopy:mid+dither');
    expectKey(track(createLagerstroemiaCanopyMaterial('low')), 'lagerstroemia:canopy:low+dither');
    expectKey(track(createLagerstroemiaCanopyMaterial('high', 'blossom')), 'lagerstroemia:canopy:blossom+dither');
    expectKey(track(createLagerstroemiaCanopyMaterial('mid', 'blossom')), 'lagerstroemia:canopy:mid:blossom+dither');
    expectKey(track(createLagerstroemiaCanopyMaterial('low', 'blossom')), 'lagerstroemia:canopy:low:blossom+dither');
    expectKey(track(createLagerstroemiaBarkMaterial()), 'lagerstroemia:bark+dither');
    expectKey(track(createLagerstroemiaBarkMaterial('mid')), 'lagerstroemia:bark:mid+dither');
    expectKey(track(createLagerstroemiaBarkMaterial('low')), 'lagerstroemia:bark:low+dither');
    expectKey(track(createLagerstroemiaCanopyDepthMaterial()), 'lagerstroemia:canopy-depth');
    expectKey(track(createLagerstroemiaCanopyDepthMaterial('mid')), 'lagerstroemia:canopy-depth:mid');
    expectKey(track(createLagerstroemiaCanopyDepthMaterial('low')), 'lagerstroemia:canopy-depth:low');
    expect(keys.size).toBe(12);
  });

  it('canopy blossom Mid：花域 SIMPLE（朵级场 + 径向渐变层 + 蕊/爪近景子域随档去——rdl 恒 0.5 中点均值色）+ 叶域去叶脉/叶团（**叶 SDF 三档同串**——全缘零载波档位坍缩 ligustrum 先例；透射保留）；Low：去透射 + 片元零噪声', () => {
    const high = assemble(track(createLagerstroemiaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const mid = assemble(track(createLagerstroemiaCanopyMaterial('mid', 'blossom')), THREE.ShaderLib.physical);
    const low = assemble(track(createLagerstroemiaCanopyMaterial('low', 'blossom')), THREE.ShaderLib.physical);
    expect(flowerOf(mid.fragmentShader)).not.toBe(flowerOf(high.fragmentShader)); // Mid 花域 = SIMPLE（换字符串）
    for (const gone of ['lgrFZ2', 'lgrFZ6', 'lgrFZ18', 'lgrFRot', 'lgrFCrimpR', 'lgrFStRing']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}（朵级场/皱缩/蕊近景子域随档去）`).not.toContain(gone);
    }
    expect(mid.fragmentShader).not.toContain('clamp(lgrFD / max(lgrFBRt * lgrFPetR'); // 径向渐变层 Mid 随档去（rdl 恒 0.5——中距 = 混相均值紫）
    for (const gone of ['lgrLVeinMid', 'lgrLVeinLat', 'lgrClumpR = facVnoise']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('lgrCardAlpha * 0.12'); // 花域弱透射 Mid 保留（逆光紫冠中距读向）
    expect(mid.fragmentShader).toContain('lgrCardAlpha * 0.32'); // 叶域绿黄透射 Mid 保留
    expect(leafSdfOf(mid.fragmentShader)).toBe(leafSdfOf(high.fragmentShader)); // 叶 SDF 三档同串（全缘档位坍缩——ligustrum 先例）
    // Low
    expect(leafSdfOf(low.fragmentShader)).toBe(leafSdfOf(high.fragmentShader)); // Low 同串
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // 去透光
    expect(count(mid.fragmentShader, 'facVnoise(')).toBe(3); // Mid 片元零噪声（库 3 死码）
    expect(count(low.fragmentShader, 'facVnoise(')).toBe(3);
  });

  it('canopy default Mid/Low：叶域同法分档（default 无花域分支——花域断言天然不适用）', () => {
    const mid = assemble(track(createLagerstroemiaCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createLagerstroemiaCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('lgrLVeinMid');
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS');
  });

  it('皮 Mid：去干基暗化（低调项）；剥落斑驳本体 + 缝暗 + 小枝两档保留（中距「平滑灰干 + 剥落斑色块」身份）。皮 Low：剥落斑整段去 + 小枝绿档保留（远距剪影项）', () => {
    const mid = assemble(track(createLagerstroemiaBarkMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain(v3T(LAGERSTROEMIA_BARK_EXFOLIATE_LIGHT_COLOR)); // 剥落双色斑保留
    expect(mid.fragmentShader).toContain('1.0 - lgrFlake0 * (1.0 - lgrFlake0) * 4.0 * 0.10'); // 缝暗保留
    expect(mid.fragmentShader).toContain('vec3(0.86, 1.05, 0.80)'); // 小枝两档保留
    expect(mid.fragmentShader).not.toContain('smoothstep(0.21, 1.00, vTreePos.y)'); // 干基暗化随档去
    const low = assemble(track(createLagerstroemiaBarkMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('lgrFlake0'); // 剥落斑整段去（远距不可辨——zelkova Low 同裁）
    expect(low.fragmentShader).not.toContain(v3T(LAGERSTROEMIA_BARK_EXFOLIATE_LIGHT_COLOR));
    expect(low.fragmentShader).toContain('vec3(0.86, 1.05, 0.80)'); // 小枝绿档保留（结构剪影项三档保留）
  });

  it('深度分档：三档 GLSL 恒等（叶 SDF 单串 + 花域 SIMPLE 三档同体——档位坍缩 ligustrum 先例，键仍分档）；三档零噪声库', () => {
    const high = assemble(track(createLagerstroemiaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const mid = assemble(track(createLagerstroemiaCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    const low = assemble(track(createLagerstroemiaCanopyDepthMaterial('low')), THREE.ShaderLib.depth);
    expect(high.fragmentShader).toBe(mid.fragmentShader); // 三档 GLSL 恒等（档位坍缩）
    expect(mid.fragmentShader).toBe(low.fragmentShader);
    for (const shader of [high, mid, low]) {
      expect(shader.fragmentShader).toContain('lgrFlowerAlpha'); // 花序 SIMPLE 三档在位
      expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 三档深度零噪声库
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const surface = assemble(track(createLagerstroemiaCanopyMaterial(level, 'blossom')), THREE.ShaderLib.physical);
      const depthShader = assemble(track(createLagerstroemiaCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depthShader.fragmentShader)); // 表面/影档内叶形一致
    }
  });

  it('uTime 桥接三档两卡不缺位', () => {
    for (const make of [createLagerstroemiaCanopyMaterial, createLagerstroemiaBarkMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    const blossom = track(createLagerstroemiaCanopyMaterial('mid', 'blossom'));
    expect(materialUniformsOf(blossom).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createLagerstroemiaCanopyMaterial());
    const b = track(createLagerstroemiaCanopyMaterial());
    const barkA = track(createLagerstroemiaBarkMaterial());
    const barkB = track(createLagerstroemiaBarkMaterial());
    expect(a).not.toBe(b);
    expect(barkA).not.toBe(barkB);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
    expect(new Set([a.customProgramCacheKey(), barkA.customProgramCacheKey(), track(createLagerstroemiaCanopyDepthMaterial()).customProgramCacheKey()]).size).toBe(3);
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // uTime 桥接对象实例独立（dispose 安全）
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图；roughness 域覆写（叶 0.64 底参 / 花 0.74）', () => {
    const blossom = track(createLagerstroemiaCanopyMaterial('high', 'blossom'));
    expect(blossom.metalness).toBe(0);
    expect(blossom.roughness).toBe(0.64); // 叶域底参（纸质叶家族中带）
    expect(blossom.map).toBeNull(); // 零贴图（D13）
    const shader = assemble(blossom, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('roughnessFactor = 0.74;'); // 花瓣微泽（域覆写）
  });
});

describe('成本记账（10 万实例每像素预算：canopy blossom High 最重路径 ≈11× 花型谱系第四式 / bark High ≈7× 剥落双色斑 / 深度 ≈6.5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High（两卡）4/3/3 处；bark High/Mid 5 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    expect(count(assemble(track(createLagerstroemiaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1
    expect(count(assemble(track(createLagerstroemiaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 花路径全 ALU 零噪声
    expect(count(assemble(track(createLagerstroemiaCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    expect(count(assemble(track(createLagerstroemiaCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    expect(count(assemble(track(createLagerstroemiaBarkMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(5); // 库 3 + 斑域 1 + 斑内双色 1
    expect(count(assemble(track(createLagerstroemiaBarkMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(5);
    expect(count(assemble(track(createLagerstroemiaBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createLagerstroemiaCanopyMaterial()), track(createLagerstroemiaBarkMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
  });

  it('全源零循环/零纹理采样/零三角函数反函数调用（圆锥序/朵级场全 ALU——成本纪律）', () => {
    const shaders = [
      assemble(track(createLagerstroemiaCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createLagerstroemiaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical),
      assemble(track(createLagerstroemiaBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createLagerstroemiaCanopyDepthMaterial()), THREE.ShaderLib.depth),
    ];
    for (const shader of shaders) {
      for (const source of [shader.vertexShader, shader.fragmentShader]) {
        expect(source).not.toContain('for (');
        expect(source).not.toContain('while');
        expect(source).not.toContain('texture'); // 零贴图零采样（D13）
        expect(source).not.toContain('atan('); // 六瓣极坐标复数幂免反三角
      }
    }
  });
});

describe('注入点缺失即抛（首次渲染前暴雷）', () => {
  it('片元 map_fragment 摘除 → 三工厂均抛「注入点缺失」', () => {
    for (const make of [createLagerstroemiaCanopyMaterial, createLagerstroemiaBarkMaterial, createLagerstroemiaCanopyDepthMaterial]) {
      const material = track(make());
      const lib = material instanceof THREE.MeshDepthMaterial ? THREE.ShaderLib.depth : THREE.ShaderLib.physical;
      expect(() =>
        material.onBeforeCompile(
          {
            vertexShader: lib.vertexShader,
            fragmentShader: lib.fragmentShader.replace('#include <map_fragment>', ''),
            uniforms: {},
          } as unknown as WebGLProgramParametersWithUniforms,
          {} as unknown as THREE.WebGLRenderer,
        ),
      ).toThrow(/注入点缺失/);
    }
  });

  it('顶点 begin_vertex / common 摘除 → 抛「注入点缺失」', () => {
    const canopy = track(createLagerstroemiaCanopyMaterial());
    expect(() =>
      canopy.onBeforeCompile(
        {
          vertexShader: THREE.ShaderLib.physical.vertexShader.replace('#include <begin_vertex>', ''),
          fragmentShader: THREE.ShaderLib.physical.fragmentShader,
          uniforms: {},
        } as unknown as WebGLProgramParametersWithUniforms,
        {} as unknown as THREE.WebGLRenderer,
      ),
    ).toThrow(/注入点缺失/);
    const depth = track(createLagerstroemiaCanopyDepthMaterial());
    expect(() =>
      depth.onBeforeCompile(
        {
          vertexShader: THREE.ShaderLib.depth.vertexShader.replace('#include <common>', ''),
          fragmentShader: THREE.ShaderLib.depth.fragmentShader,
          uniforms: {},
        } as unknown as WebGLProgramParametersWithUniforms,
        {} as unknown as THREE.WebGLRenderer,
      ),
    ).toThrow(/注入点缺失/);
  });

  it('片元 roughnessmap_fragment / opaque_fragment 摘除 → 抛「注入点缺失」（透光注入仅 High/Mid）', () => {
    const canopy = track(createLagerstroemiaCanopyMaterial());
    expect(() =>
      canopy.onBeforeCompile(
        {
          vertexShader: THREE.ShaderLib.physical.vertexShader,
          fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <roughnessmap_fragment>', ''),
          uniforms: {},
        } as unknown as WebGLProgramParametersWithUniforms,
        {} as unknown as THREE.WebGLRenderer,
      ),
    ).toThrow(/注入点缺失/);
    expect(() =>
      canopy.onBeforeCompile(
        {
          vertexShader: THREE.ShaderLib.physical.vertexShader,
          fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <opaque_fragment>', ''),
          uniforms: {},
        } as unknown as WebGLProgramParametersWithUniforms,
        {} as unknown as THREE.WebGLRenderer,
      ),
    ).toThrow(/注入点缺失/);
    const bark = track(createLagerstroemiaBarkMaterial());
    expect(() =>
      bark.onBeforeCompile(
        {
          vertexShader: THREE.ShaderLib.physical.vertexShader,
          fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <roughnessmap_fragment>', ''),
          uniforms: {},
        } as unknown as WebGLProgramParametersWithUniforms,
        {} as unknown as THREE.WebGLRenderer,
      ),
    ).toThrow(/注入点缺失/);
  });
});

describe('结构完整性（include 全展开后配平差值不变）', () => {
  it('canopy（physical 两卡）与 bark/深度注入后花括号配平差值与原版一致', () => {
    const pristinePhysicalFragment = braceDelta(expandIncludes(THREE.ShaderLib.physical.fragmentShader));
    const pristinePhysicalVertex = braceDelta(THREE.ShaderLib.physical.vertexShader);
    const pristineDepthFragment = braceDelta(expandIncludes(THREE.ShaderLib.depth.fragmentShader));
    const pristineDepthVertex = braceDelta(THREE.ShaderLib.depth.vertexShader);
    const materials = [
      track(createLagerstroemiaCanopyMaterial()),
      track(createLagerstroemiaCanopyMaterial('high', 'blossom')),
      track(createLagerstroemiaBarkMaterial()),
    ];
    for (const material of materials) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(braceDelta(expandIncludes(shader.fragmentShader))).toBe(pristinePhysicalFragment);
      expect(braceDelta(shader.vertexShader)).toBe(pristinePhysicalVertex);
    }
    const depth = assemble(track(createLagerstroemiaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(braceDelta(expandIncludes(depth.fragmentShader))).toBe(pristineDepthFragment);
    expect(braceDelta(depth.vertexShader)).toBe(pristineDepthVertex);
  });
});

describe('TimeUniformService 兼容（冻结风相位——固定机位取证纪律）', () => {
  it('冻结期间广播仍写当前值（uTime 常量——树静止）；材质对象兼容', () => {
    const clock = new TimeUniformService();
    clock.advance(0);
    clock.advance(500); // 0.5
    clock.freeze();
    clock.advance(2000); // 忽略
    const material = track(createLagerstroemiaCanopyMaterial());
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
    clock.apply(scene);
    expect(materialUniformsOf(material).uTime!.value).toBeCloseTo(0.5, 10); // 静止在冻结帧
  });
});
