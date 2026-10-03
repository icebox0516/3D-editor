/**
 * tests/runtime/procedural/tree/micromalusMaterials.test.ts —— 西府海棠冠卡（花簇 +
 * 叶双域）/ 皮 / 冠卡影深度材质测试（T013.6 Step 3b，对称 spectabilisMaterials
 * .test.ts 46 测范式：真实 THREE.ShaderLib 源组装，静态字符串断言 + SDF 数值锚 JS
 * 镜像，零 WebGL；build()/资产入口归并行几何 agent 的资产测试，此处不覆盖）。
 *
 * **与 spectabilis 测试的结构差异记档**：①双卡角色 = **cerasifera 型镜像第三例**
 * （default = 叶域 only 绿叶满冠 / blossom = v 域全域花叶同放混布）；②**色锚断言
 * 消费 micromalusMaterials 六常量（冻结值先行副本——单源 = 3a profile 的
 * MICROMALUS_PRESET_COLOR_ANCHORS〔冻结接口①〕，3a 并行未落地 → 合并前对账：profile
 * 落地后材质侧改 import，测试锚定六值逐位冻结双源不一致即红）**；③花簇卡 =
 * **spectabilis 团簇结构直接复制第三消费者**（结构参数零改写 + 朵格 0.160/94%
 * 存在率上探——JS 镜像按 GLSL 真值归属统计每团朵数带 4–7）；④**朵级近圆短爪五瓣
 * 场 + 瓣内径向渐变层（族内首个开瓣自身双色——rdl 第六色通道 0→1 冻结接口③消费）**；
 * ⑤叶齿载波 = **尖锐锯齿微调档**（65.97/pow2.1/幅0.014——vs spectabilis 紧贴细锯
 * 齿 69.12/1.8/0.012）；⑥皮 = **第 19 语言 spectabilis 变体直接复制**（基色/
 * 粗糙度恒等断言 vs spectabilis 基准值 import 消费 + 小枝紫红-暗褐色谱位差微调 +
 * 门控带 3.8m 树高锚等比重算）。
 *
 * 覆盖：
 * - uTime 接线（TimeUniformService 消费协议）：canopy（default/blossom 两卡）/bark
 *   材质挂材质级 uniforms.uTime（own property）；onBeforeCompile 后 shader.uniforms
 *   .uTime 与材质级同对象引用；GLSL 声明 uniform float uTime；材质挂场景被服务逐帧
 *   驱动（frame 写值闭环）；
 * - 风动契约（D19.7）：aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...))
 *   类（aSeed=0 缺省属性路径退化为常数相位，全源零除 aSeed）；整树缓摆 canopy/bark
 *   同公式（同串出现）；**卡级快颤两档（uv.y 域路由——花簇卡快颤 + 长梗斜展摆幅
 *   放大档 21–31 rad/s × ≤5.5mm〔梗 2–3cm 同 spectabilis 承接：> 贴节系 mume 2mm/
 *   persica 3mm、< 悬垂串 koe 11mm〕vs 叶卡 14–20 × ≤5mm 常档）**；**树高锚
 *   3.8m 写死（×0.26316——简报冻结 slot-0 ≈3.8m 预定〔2.5–5m 三源公园典型中值
 *   偏上——族内最矮端〕，3c 实测后偏差 >2% 归校准轮）**；风动三档两卡同源（顶点
 *   GLSL 全文一致）；
 * - instanceColor 乘算链安全：注入后 <color_fragment> 原句恰一次、注入代码零 vColor
 *   介入；
 * - 冠卡 SDF 与深度：canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；
 *   深度材质双分支（花簇卡 SIMPLE alpha + 叶 SDF + 干皮实心守卫 rand≡0）+
 *   RGBADepthPacking + USE_UV；花簇团簇/SIMPLE alpha 与表面单一来源（函数全文相
 *   等）；透光项 NUM_DIR_LIGHTS 守卫 + v 域双分支透射；风动不进 depth pass；
 * - **v 域路由（冻结契约——spectabilis 逐字镜像）**：花簇卡域 v∈[0,6) / 叶卡域
 *   v∈[6,7)——材质域阈值 6.0；blossom body 分支 `if (vUv.y >= 6.0)` + 深度
 *   `if (mcmUv.y >= 6.0)` + 叶域归一 (v−6.0)/0.97 + 花簇卡域原始坐标平移不变消费；
 * - **双卡 preset 双路由（cerasifera 型镜像第三例——花叶同放型）**：default = 绿
 *   叶满冠长季主视觉（叶域 only——花域分支不编译，fragment 零花簇函数）；blossom =
 *   花季花叶同放混布相（v 域双分支全域——花簇卡 + 幼叶嫩绿混布）；**叶域 GLSL 两
 *   卡逐字同源 + 同色域（无 preset 键控红端——Spec 新叶微红褐 Inferred 弱倾向不承
 *   重）**；键维度 = level × preset（canopy 6 键）+ bark 3 + depth 3（depth 不随卡
 *   分叉——冻结接口⑥皮面跨卡恒等）；
 * - 物种配方锚定（Spec docs/research/micromalus-reference.md **1.0** 消费摘要 +
 *   §5 色锚）：**花簇卡 SDF（spectabilis 团簇结构直接复制第三消费者——结构参数
 *   零改写 + 朵级改写）**：横向重建 mcmFSpread（dot(风前位置, 卡水平轴)/0.23——
 *   卡宽域中值本地单源〔聚簇径 4–6cm FOC 直证同带推定，3a 卡宽域落地后合并对账〕；
 *   表面/深度同名同值 vTreePos/vCardNrm）+ 各向同性比 ASP 1.17647 = 1/0.85（家族
 *   冻结比）+ 斜枝列梳（间距 0.45–0.51 + 倾角 ±0.22 + 细带连枝 0.014–0.019——
 *   spectabilis 结构复制）+ 伞房团链（团距 0.33–0.39 + 团径 0.25–0.28 + 94% 存在
 *   断口——同带复制）+ **朵格 0.160（花径 ca.4cm 三源裁定/0.23 直读——vs
 *   spectabilis 0.170 微收）+ 94% 格有朵（step 0.06 上探一档——朵数带 4–7 承载）**
 *   + **朵级近圆短爪五瓣色层**（免 atan 复数幂 z⁵→cos5θ 单套 + **瓣形场谷 0.52
 *   浅于 spectabilis 0.47〔短爪——FRPS「基部有短爪」三源爪深浅一档〕+ pow0.58 瓣
 *   端圆〔FOC「apex rounded」+ 照片双问主形近圆——窄椭圆并载变幅不入主形〕+ 谷径
 *   比 0.598 族内最浅谷〔spectabilis 0.540 带爪深谷 < mume 圆瓣 0.587 < micromalus
 *   近圆短爪〕** + 无波缘载波/无缺口负陷/无内轮层）+ **瓣内径向渐变层**（rdl =
 *   mcmFD/mcmFRad 径向 0→1——冻结接口③：0 = 朵心/瓣心 → 1 = 瓣缘；开瓣基色
 *   mix(#faf8f6, #eecdda, pow(rdl,1.15))——族内首个开瓣自身双色）+ **蕊盘黄约 20
 *   瓣稍短**（盘外缘 0.050 ≈ 0.68 瓣峰径 vs spectabilis 瓣半长 0.038——FRPS「比花
 *   瓣稍短」读向上探一档）+ **萼片弱表达绿萼子域**（花期常态在花——宿存性修正不
 *   进花卡；环带 5–8mm 工程档〔vs spectabilis 2–4mm 放大一档〕；Mid/Low/depth 随
 *   档去；mume 亚像素纪律：域存在性锁定、可见性不承诺）+ **蕾 carmine 绝对混合**
 *   （#e6a0b9 R−G 70 Spec 蕾端 50–70 带内 × 开瓣主读 33 = 对比 Δ37）+ 蕾比带
 *   0.20–0.32 + 花梗淡绿（沿 spectabilis 复制——红调照片双问弱承重缺口候选记档）+
 *   JS 镜像锚（卡窗填充 0.48–0.66 团簇卡同型带〔实测 ≈0.618〕/ 最长实心连段均值
 *   <0.62 + ≥0.9 连段行 <10% 非板 / 顶底行参差 <0.75 / **每团朵数中位 5–7 + p90
 *   ≤7〔「伞形总状花序，有花4-7朵」三源 Verified 统计实现——vs spectabilis 4–6
 *   上延 1 朵〕** / 团心实体满 / 缺席团位侧探针裁穿 / 相位通道有效）；
 *   **色锚六值单源（冻结接口①——材质侧冻结值先行副本，合并前对账）**：瓣缘粉
 *   #eecdda（R−G = 33 谱系链第七点：cerasifera 20 与 persica 36 带间 + 亮度 ≥230
 *   粉主调）/ 蕾 #e6a0b9（R−G = 70 Spec 蕾端带内 + 亮度低于瓣缘 + 蕾-开对比 Δ37）/
 *   **瓣心 #faf8f6（R−G = 2——开瓣自身双色内浅端，族内首个瓣内径向渐变消费；双
 *   色差 Δ31）**、叶 #6aa14d（G−R = 55 标准绿与 spectabilis 同值同档）/ 皮 #8d8a85
 *   / 冠 #e1d2d2（R−G = 15 远距混相偏粉端——3c 消费面）+ GLSL 线性字面量 ↔ 六锚
 *   逐位对应；
 *   **叶 SDF（椭圆-长椭圆尖锐锯齿单级细载波——谱位沿用 + 载波微调档）**：包络
 *   椭圆↔长椭圆逐叶变奏（峰 v 0.47–0.52——FRPS「长椭圆形或椭圆形」长椭圆列序首
 *   Verified；**尺度域 5–10×2.5–5cm 大一档归几何侧卡长/宽参数〔材质侧消费 = 齿载
 *   波频率标定依据——测试记档〕**）+ 基部楔形稀近圆 0.80 → 先端短渐尖-圆钝 1.14
 *   收口 + **载波 65.97（10.5 齿/侧——频率微调一档 vs spectabilis 11 齿最密；物理
 *   齿距 0.71 vs 0.59cm 粗一档非细）pow 2.1 锐**（「尖锐锯齿」直读——锐于
 *   spectabilis 1.8 钝细贴伏、钝于 mume 2.4 小锐）+ **峰幅 0.014**（幅值微调——vs
 *   spectabilis 0.012 全族最小上探、< mume 0.016）+ 齿布全缘端部渐隐 + JS 锚（齿
 *   峰刺出包络 / 齿谷裁穿 / 峰谷缘交替 ≥0.20 + **> spectabilis 同法镜像 0.23 差分
 *   ——「稍锐」可辨档**）+ **无叶柄腺点**（托叶腺齿为托叶位记档——absence 锁定）
 *   + 两面色差弱档（成叶近无毛）+ **透射 0.325 家族中带沿 spectabilis** 绿黄透射色
 *   + 花域弱透 0.14 族内最低一档（4cm 粉瓣厚）；
 *   **皮第 19 语言 spectabilis 变体直接复制**：**基色 #8d8a85 复制恒等（vs
 *   spectabilis 基准值 import 消费断言）**+ roughness 0.63 同型同值 + **零皮孔横
 *   纹语（三先例纹带格语法整段不进——16×58/18×64/14×52 格 hash 均不含）+ 小枝稀
 *   疏皮孔记档不进 shader（absence 锁定）** + 单色调微变 ±4% + **小枝紫红-暗褐两
 *   档色谱位差微调**（紫红 ×(1.16,0.80,0.94)·0.50〔B 通道抬升——vs spectabilis
 *   红褐 (1.20,0.84,0.80)〕+ 暗褐 ×(0.94,0.80,0.72)·0.40〔暗读向——vs 紫褐
 *   (1.10,0.85,0.95)〕+ 降糙 −0.10「老时脱落」光泽档）+ **高度带门控两带
 *   1.77/2.66 + 2.66/3.55（3.8m 树高锚等比重算——spectabilis 2.8/4.2 + 4.2/5.6 ×
 *   3.8/6.0；3c 同步轮回调位）**；
 * - 深度材质零噪声库注入（团簇/盘级全 ALU → 零 facVnoise 引用 → 影 pass 不吃噪声）；
 * - 分档实装（level 参数，缺省 'high'）：三工厂缺省 ≡ 显式 'high'；**12 键互异**；
 *   叶 Mid = SDF_MID 齿带版（28.27 粗带替 65.97 细齿——pow2.2/幅0.020 锐一档）/
 *   Low = SDF_LOW（去载波）；花域 Mid/Low = SIMPLE（朵级场 + **径向渐变层** + 萼/
 *   蕊近景子域随档去——rdl 恒 0.5 中点均值色）；皮 Mid 去干基暗化 / Low 均值化；
 *   深度 Mid = SDF_MID（表面/影档内一致）；uTime 桥接三档两卡不缺位；
 * - program 键纪律与工厂所有权（D17）；成本记账（facVnoise 调用数 / 零循环零纹理
 *   零 atan）；注入点缺失即抛；结构完整性（花括号配平）；TimeUniformService.freeze。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../src/runtime/services/TimeUniformService';
import {
  createMicromalusBarkMaterial,
  createMicromalusCanopyDepthMaterial,
  createMicromalusCanopyMaterial,
  MICROMALUS_BARK_COLOR,
  MICROMALUS_CROWN_BLOSSOM_COLOR,
  MICROMALUS_FLOWER_BUD_COLOR,
  MICROMALUS_FLOWER_EDGE_COLOR,
  MICROMALUS_LEAF_CARD_COLOR,
  MICROMALUS_PETAL_CORE_COLOR,
} from '../../../../src/runtime/procedural/tree/micromalus/micromalusMaterials';
// 皮 19 复制恒等断言基准值（vs spectabilis——只读 import，不触碰其文件）
import { SPECTABILIS_BARK_COLOR } from '../../../../src/runtime/procedural/tree/spectabilis/spectabilisMaterials';
// 冻结接口①③对账镜像（3a 会话内落地——色锚六值/卡宽域/冻结比从 profile 单源 import 派生：
// 测试锁定 materials↔profile 契约而非易漂移字面值；冻结六锚与冻结比 0.85 仍按字面断言）
import {
  MICROMALUS_FLOWER_CLUSTER_CARD,
  MICROMALUS_PRESET_COLOR_ANCHORS,
} from '../../../../src/runtime/procedural/tree/micromalus/micromalusShapeProfile';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 mcmLeafAlpha 函数全文（叶 SDF 单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float mcmLeafAlpha(vec2 mcmLUv, float mcmLRand)');

/** 提取注入后的 mcmFStrand 函数全文（花簇团簇核心单一来源比对用） */
const strandOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'vec4 mcmFStrand(float mcmFS, float mcmFT, float mcmFPh)');

/** 提取注入后的 mcmFlowerAlpha 函数全文（花簇覆盖率单一来源比对用） */
const flowerOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float mcmFlowerAlpha(vec2 mcmFUv, float mcmFS, float mcmFBudFrac');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧同式 profile 单源 import 派生——3a 落地后对账收口：测试与材质
 *  各自从 MICROMALUS_FLOWER_CLUSTER_CARD 派生，双源不一致即红〔材质↔profile 契约锁〕） */
const CARD_W_MID = MICROMALUS_FLOWER_CLUSTER_CARD.cardWidthMin + MICROMALUS_FLOWER_CLUSTER_CARD.cardWidthSpan / 2; // 花簇卡宽域中值（3a 卡宽域中值——聚簇径 4–6cm FOC 直证同带，微收档）
const CARD_ASP = 1 / MICROMALUS_FLOWER_CLUSTER_CARD.cardWidthLengthRatio; // 卡长/卡宽 = 1/冻结比（0.85——材质-几何冻结接口，家族六先例一致）

/** GLSL 线性字面量复算（与材质侧同式——THREE.Color sRGB→linear + 五位截断） */
const fmtT = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};
const v3T = (hex: number): string => {
  const c = new THREE.Color(hex);
  return `vec3(${fmtT(c.r)}, ${fmtT(c.g)}, ${fmtT(c.b)})`;
};

/** 团簇 strand JS 镜像（与 MCM_FLOWER_STRAND 逐式对应——spectabilis 结构复制第三消费者：结构参数逐字同值） */
function mcmStrandJS(s: number, t: number, ph: number): Record<string, number> {
  const sig = 0.45 + 0.06 * fract(ph * 9.1 + 0.27); // 枝列间距（spectabilis 复制——vs 樱 0.34–0.40 两档上探）
  const lean = (fract(ph * 4.3 + 0.19) - 0.5) * 0.44; // 逐卡相干倾角
  const u = s - ph * 0.57 - lean * t;
  const tc = u / sig;
  const k = Math.floor(tc + 0.5);
  const l = (tc - k) * sig;
  const h = fract(Math.sin(k * 297.3 + 19.7 + ph * 9.1) * 43758.5453);
  const len = 3.0 + 2.2 * fract(h * 5.17);
  const v0 = fract(h * 3.13) * (6.0 - len);
  const tv = t - v0;
  const act = smoothstepJS(0, 0.05, tv) * smoothstepJS(0, 0.05, len - tv);
  const bandW = 0.014 + 0.005 * fract(h * 7.17);
  const rb = mix(-1, bandW - Math.abs(l), act);
  const bsp = 0.33 + 0.06 * fract(h * 9.07); // 团距（spectabilis 复制）
  const bt = tv / bsp;
  const kb = Math.floor(bt + 0.5);
  const lv = (bt - kb) * bsp;
  const hb = fract(Math.sin((k * 7.0 + kb) * 297.3 + 19.7 + ph * 9.1) * 43758.5453);
  const rt = 0.25 + 0.03 * fract(hb * 5.17); // 团径（大花档——聚簇径 4–6cm 同 spectabilis 带）
  const present = fract(hb * 7.1) >= 0.06 ? 1 : 0; // 94% 团位有团
  const blob = mix(-1, rt - Math.hypot(l, lv * CARD_ASP), act * present);
  return { edge: Math.max(rb, blob), l, lv, act, h, hb, rt, present, k, kb, len, v0, bsp, bandW, tc: v0 + kb * bsp, sig, lean };
}

/** 花簇覆盖率 JS 镜像（与 MCM_FLOWER_ALPHA alpha 路径逐式对应——团级 alpha；色层不影响 alpha） */
function mcmFlowerAlphaJS(ph: number, t: number, s: number): number {
  const st = mcmStrandJS(s, t, ph);
  return clamp(st.edge / 0.03 + 0.5, 0, 1);
}

/** 叶 SDF JS 镜像（与 MCM_LEAF_SDF 逐式对应——椭圆-长椭圆尖锐锯齿单级：65.97/pow2.1/幅0.014） */
function mcmLeafAlphaJS(u: number, v: number, rand: number): number {
  const px = u - 0.5;
  const py = v;
  const pw = mix(0.92, 1.06, fract(rand * 3.617 + 0.35));
  const envSin = Math.sin(Math.PI * Math.pow(clamp(py, 0.001, 0.999), pw));
  const env = 0.5 * Math.pow(envSin, mix(0.80, 1.14, smoothstepJS(0.3, 0.94, py)));
  const tooth = Math.pow(0.5 + 0.5 * Math.cos(py * 65.97 - rand * 6.28), 2.1);
  const gate = smoothstepJS(0.02, 0.1, py) * (1 - smoothstepJS(0.88, 0.96, py));
  const serr = (tooth - 0.5) * 0.028 * gate;
  const edge = env + serr - Math.abs(px);
  return clamp(edge / 0.04 + 0.5, 0, 1);
}

/** 叶 SDF JS 镜像（spectabilis 参数对照——69.12/pow1.8/幅0.012 紧贴细锯齿；差分判据用） */
function spcLeafAlphaJS(u: number, v: number, rand: number): number {
  const px = u - 0.5;
  const py = v;
  const pw = mix(0.92, 1.06, fract(rand * 3.617 + 0.35));
  const envSin = Math.sin(Math.PI * Math.pow(clamp(py, 0.001, 0.999), pw));
  const env = 0.5 * Math.pow(envSin, mix(0.80, 1.14, smoothstepJS(0.3, 0.94, py)));
  const tooth = Math.pow(0.5 + 0.5 * Math.cos(py * 69.12 - rand * 6.28), 1.8);
  const gate = smoothstepJS(0.02, 0.1, py) * (1 - smoothstepJS(0.88, 0.96, py));
  const serr = (tooth - 0.5) * 0.024 * gate;
  const edge = env + serr - Math.abs(px);
  return clamp(edge / 0.04 + 0.5, 0, 1);
}

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/bark 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createMicromalusCanopyMaterial()),
      track(createMicromalusCanopyMaterial('high', 'blossom')),
      track(createMicromalusBarkMaterial()),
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
    const canopy = track(createMicromalusCanopyMaterial());
    const bark = track(createMicromalusBarkMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；卡级快颤两档——花簇卡快颤 + 长梗斜展摆幅放大档 vs 叶卡中频中幅常档）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const canopy = assemble(track(createMicromalusCanopyMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(canopy.vertexShader).toContain(decl);
    }
    expect(canopy.vertexShader).toContain('fract(sin(aSeed * 109.417'); // 整树缓摆相位 = hash(aSeed)——常数与十九先例去相关
    expect(canopy.vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 88.271'); // 快颤相位 = hash(aSeed+卡身份)
    expect(canopy.vertexShader + canopy.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('卡级快颤两档（uv.y 域路由）：花簇卡 21–31 rad/s × ≤5.5mm（长梗 2–3cm 摆幅放大档——spectabilis 承接）/ 叶卡 14–20 × ≤5mm 常档；树高锚 3.8m 写死（×0.26316——简报冻结 slot-0 ≈3.8m 预定：族内最矮端 mume 5.5/spectabilis 6.0/persica 4.9 对照）', () => {
    const canopy = assemble(track(createMicromalusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('float mcmCardTier = step(6.0, uv.y);'); // 域开关（冻结 v 契约消费——阈值 6.0）
    expect(canopy.vertexShader).toContain('mix(0.0055, 0.005, mcmCardTier)'); // 花簇 5.5mm > 叶 5mm（长梗斜展摆幅放大档承接）
    expect(canopy.vertexShader).toContain('mix(21.0 + 10.0 * mcmFlutterPhase, 14.0 + 6.0 * mcmFlutterPhase, mcmCardTier)'); // 花簇 21–31 > 叶 14–20 下限
    expect(canopy.vertexShader).toContain('position.y * 0.26316'); // /3.8m 写死锚（简报冻结——3c 实测后偏差 >2% 归校准轮）
    expect(0.26316).toBeCloseTo(1 / 3.8, 4); // 锚自检（= 3.8m 倒数五位截断）
    expect(0.0055).toBeGreaterThan(0.005); // 花簇摆幅放大（长梗读向——族内花卡幅值高于叶卡）
    expect(0.0055).toBeLessThan(0.011); // < 悬垂串档 koe 11mm
    expect(0.0055).toBeGreaterThan(0.003); // > 贴节系 persica 3mm
    expect(21.0).toBeGreaterThan(14.0); // 花簇频率下限 > 叶卡下限
  });

  it('整树缓摆 canopy/bark 同公式（同串出现）——皮不动叶动会撕裂穿帮', () => {
    const canopy = assemble(track(createMicromalusCanopyMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createMicromalusBarkMaterial()), THREE.ShaderLib.physical);
    const swayCore = 'mcmWindH * mcmWindH * 0.035 * sin(uTime * 1.22';
    expect(canopy.vertexShader).toContain(swayCore);
    expect(bark.vertexShader).toContain(swayCore);
  });

  it('风动三档同源（同卡内）：canopy 两卡 + bark 各自三档顶点 GLSL 与 High 逐字一致；两卡共享风核（档间/卡间风相位一致 = 身份一致）', () => {
    const defaultHigh = assemble(track(createMicromalusCanopyMaterial()), THREE.ShaderLib.physical);
    const blossomHigh = assemble(track(createMicromalusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const barkHigh = assemble(track(createMicromalusBarkMaterial()), THREE.ShaderLib.physical);
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createMicromalusCanopyMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(defaultHigh.vertexShader);
      expect(assemble(track(createMicromalusCanopyMaterial(level, 'blossom')), THREE.ShaderLib.physical).vertexShader).toBe(blossomHigh.vertexShader);
      expect(assemble(track(createMicromalusBarkMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(barkHigh.vertexShader);
    }
    // 两卡风核逐字同源（default 仅少 vCardNrm 声明行——花域 varying 不进 default 程序为设计内）
    const windOf = (src: string): string => src.slice(src.indexOf('// micromalus wind'), src.indexOf('#include <morphtarget_vertex>')).trim();
    expect(windOf(defaultHigh.vertexShader)).toBe(windOf(blossomHigh.vertexShader));
    expect(windOf(barkHigh.vertexShader)).toBe(windOf(blossomHigh.vertexShader));
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createMicromalusCanopyMaterial()),
      track(createMicromalusCanopyMaterial('high', 'blossom')),
      track(createMicromalusBarkMaterial()),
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
    const canopy = track(createMicromalusCanopyMaterial());
    expect(canopy.alphaTest).toBe(0.5);
    expect(canopy.alphaToCoverage).toBe(true);
    expect(canopy.side).toBe(THREE.DoubleSide);
    expect(canopy.defines?.USE_UV).toBe('');
    const bark = track(createMicromalusBarkMaterial());
    expect(bark.side).toBe(THREE.FrontSide); // 皮管闭合实体（无卡类裁切需求）
  });

  it('v 域路由（冻结契约——材质域阈值 6.0）：blossom body 分支 vUv.y >= 6.0（幼叶域）+ 深度 mcmUv.y >= 6.0 + 叶域归一 (v−6.0)/0.97 + 花簇卡域原始坐标（平移不变）', () => {
    const blossom = assemble(track(createMicromalusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('if (vUv.y >= 6.0) {'); // 表面双域路由
    expect(blossom.fragmentShader).toContain('clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999)'); // 叶域归一（顶边 0.03 安全边）
    const depth = assemble(track(createMicromalusCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (mcmUv.y >= 6.0) {'); // 深度双域路由
    expect(depth.fragmentShader).toContain('mcmFlowerAlpha(vec2(mcmUv.x, mcmUv.y)'); // 花簇卡域原始坐标直通（平移不变场）
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + 实心守卫（rand≡0）+ vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库', () => {
    const material = track(createMicromalusCanopyDepthMaterial());
    expect(material).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(material.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(material.alphaTest).toBe(0.5);
    expect(material.defines?.USE_UV).toBe('');
    const shader = assemble(material, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('mcmDepthAlpha(vUv, vLeafRand)'); // 双分支域路由
    expect(shader.fragmentShader).toContain('step(0.0001, mcmRand)'); // 干皮实心守卫（皮组 aLeafRand 恒 0——platanus 先例）
    expect(shader.fragmentShader).toContain('varying vec3 vTreePos;'); // 横向坐标重建接线（= position——depth 无风动）
    expect(shader.fragmentShader).toContain('varying vec3 vCardNrm;'); // 原始 normal（与表面同名同值——单一来源前提）
    expect(shader.vertexShader).toContain('vTreePos = position;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).toContain('attribute float aLeafRand;');
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍）
    expect(shader.vertexShader + shader.fragmentShader).not.toContain('aPetalRadial'); // 径向通道 = 纯色通道（冻结接口③两层复合只进表面色——影 pass 不吃径向账）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
  });

  it('单一来源：花簇团簇 mcmFStrand 与叶 SDF mcmLeafAlpha 表面/深度函数全文逐字相等；花簇 SIMPLE（Mid 表面 === 深度）', () => {
    const blossomHigh = assemble(track(createMicromalusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const blossomMid = assemble(track(createMicromalusCanopyMaterial('mid', 'blossom')), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createMicromalusCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(strandOf(blossomHigh.fragmentShader)).toBe(strandOf(depthHigh.fragmentShader)); // 团簇核心同源
    expect(leafSdfOf(blossomHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // 叶 SDF 同源
    expect(flowerOf(blossomMid.fragmentShader)).toBe(flowerOf(depthHigh.fragmentShader)); // Mid 表面 SIMPLE === 深度（同字符串）
    expect(flowerOf(blossomHigh.fragmentShader)).not.toBe(flowerOf(depthHigh.fragmentShader)); // High 表面 = 朵级近圆短爪场（深度 = SIMPLE——影 pass 不吃朵级账）
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；v 域双分支透射（叶 0.325 绿黄家族中带沿 spectabilis / 花 0.14 暖白族内最低档——4cm 粉瓣厚）；default 叶域 only', () => {
    const blossom = assemble(track(createMicromalusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(blossom.fragmentShader).toContain('directionalLights[0]');
    expect(blossom.fragmentShader).toContain('outgoingLight +='); // 透射进完整色调映射管线
    expect(blossom.fragmentShader).toContain('mcmCardAlpha * 0.325'); // 叶域透射峰值（家族中带沿 spectabilis）
    expect(blossom.fragmentShader).toContain('mcmCardAlpha * 0.14'); // 花域弱透射（4cm 粉瓣厚——族内最低档）
    const def = assemble(track(createMicromalusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('mcmCardAlpha * 0.325'); // default 叶域透射
    expect(def.fragmentShader).not.toContain('mcmCardAlpha * 0.14'); // 无花域分支
  });
});

describe('花簇卡 SDF（Spec §4 花序 identity 承重 + §5.1 花色锚——spectabilis 团簇结构直接复制第三消费者：方案 A 平移不变 + 斜枝列梳 + 伞房团链 + 朵级近圆短爪五瓣色层 + 瓣内径向渐变层）', () => {
  it('横向坐标重建（方案 A 平移不变）：mcmFSpread 同名于表面/深度 + 派生数 profile 单源 import 派生（卡宽中值 = MICROMALUS_FLOWER_CLUSTER_CARD 域中值——合并对账②收口；ASP = 1/冻结比 0.85——材质-几何冻结接口）+ uv.u 仅作相位（不得当横向空间坐标用）', () => {
    const blossom = assemble(track(createMicromalusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const depth = assemble(track(createMicromalusCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(blossom.fragmentShader).toContain(`normalize(cross(vec3(0.0, 1.0, 0.0), mcmFWNrm))) / ${CARD_W_MID.toFixed(5).replace(/0+$/, '')}`); // /卡宽域中值（profile 派生——随 3a 域改自动对齐）
    expect(blossom.fragmentShader).toContain('float mcmFPh = mcmFUv.x;'); // u = 逐卡相位（011.6 教训——非空间坐标）
    expect(blossom.fragmentShader).toContain(`mcmFLv * ${CARD_ASP.toFixed(5)}`); // 各向同性比 1.17647 = 1/0.85（家族冻结）
    expect(depth.fragmentShader).toContain('mcmFSpread(vTreePos, vCardNrm)'); // 深度同式横向重建
    expect(MICROMALUS_FLOWER_CLUSTER_CARD.cardWidthLengthRatio).toBe(0.85); // 冻结比字面锁定（材质-几何冻结接口）
    expect(CARD_W_MID).toBe(MICROMALUS_FLOWER_CLUSTER_CARD.cardWidthMin + MICROMALUS_FLOWER_CLUSTER_CARD.cardWidthSpan / 2); // 派生式与材质同式（对账镜像）
    expect(CARD_ASP).toBeCloseTo(1.17647, 4);
  });

  it('结构字面量：斜枝列梳（间距 0.45–0.51 结构复制 + 细带连枝 0.014–0.019 长梗同 spectabilis）+ 伞房团链（团距 0.33–0.39 + 团径 0.25–0.28 大花档 + 94% 存在断口）+ **朵格 0.160（花径 ca.4cm 档微收 vs spectabilis 0.170）+ 94% 格有朵（上探一档——朵数带 4–7）** + 朵半径 0.078–0.090 + 坡宽 0.03', () => {
    const { fragmentShader } = assemble(track(createMicromalusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('0.45 + 0.06 * fract(mcmFPh * 9.1 + 0.27)'); // 枝列间距（spectabilis 结构复制）
    expect(fragmentShader).toContain('0.014 + 0.005 * fract(mcmFH * 7.17)'); // 细带连枝（花梗网络——梗 2–3cm 双源同 spectabilis）
    expect(fragmentShader).toContain('0.33 + 0.06 * fract(mcmFH * 9.07)'); // 团距（spectabilis 复制）
    expect(fragmentShader).toContain('0.25 + 0.03 * fract(mcmFHb * 5.17)'); // 团径（大花档——聚簇径 4–6cm 同带）
    expect(fragmentShader).toContain('step(0.06, fract(mcmFHb * 7.1))'); // 94% 团位有团（缺席 = 团链断口）
    expect(fragmentShader).toContain('float mcmFBs = 0.160;'); // 朵格 = 花径 ca.4cm 三源裁定/0.23 直读（vs spectabilis 0.170 微收）
    expect(fragmentShader).toContain('step(0.06, fract(mcmFBh * 3.19))'); // 94% 格有朵（上探一档 vs spectabilis 92% step 0.08——朵数带 4–7 承载）
    expect(fragmentShader).toContain('0.078 + 0.012 * fract(mcmFBh * 7.13)'); // 朵半径 0.078–0.090（花径 ca.4cm 直读）
    expect(fragmentShader).toContain('clamp(mcmFCh.x / 0.03 + 0.5'); // 坡宽 0.03（团缘级）
  });

  it('朵级近圆短爪五瓣场（色层不裁 alpha——团级 alpha 保护影 pass 与 M25 花覆盖）：免 atan 复数幂 cos5θ 单套 + 瓣形谷 0.52 短爪（浅于 spectabilis 0.47）+ pow0.58 瓣端圆（apex rounded）+ 瓣内径向渐变层 rdl（冻结接口③——族内首个开瓣自身双色）+ 蕊盘黄约 20 瓣稍短（盘外缘上探）+ 萼片绿子域（花期常态在花）+ 蕾 carmine 子域 + 冠面粉晕带 + 花梗淡绿', () => {
    const { fragmentShader } = assemble(track(createMicromalusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float mcmFRe5 = mcmFZ4.x * mcmFZ.x - mcmFZ4.y * mcmFZ.y;'); // Re(z⁵)
    expect(fragmentShader).toContain('mcmFRe5 / (mcmFR2 * mcmFR2 * sqrt(mcmFR2))'); // cos5θ（五瓣角载波——朵心 0 除守卫）
    expect(fragmentShader).toContain('float mcmFRad = mcmFRb * (0.52 + 0.35 * pow(mcmFPet, 0.58));'); // 近圆短爪半径场（谷 0.52 浅爪 + pow0.58 瓣端圆——照片双问主形近圆）
    for (const gone of ['mcmFU2', 'mcmFU4', 'mcmFW5']) {
      expect(fragmentShader, `近圆短爪场不应含 ${gone}（波缘第二套复乘移除）`).not.toContain(gone); // vs cerasifera/persica 波缘载波
    }
    expect(fragmentShader).not.toContain('atan('); // 免反三角（成本纪律）
    expect(fragmentShader).not.toContain('- 0.055 * pow(max('); // yedoensis 瓣端下凹缺口不串种
    // 瓣内径向渐变层（冻结接口③——SDF 朵内真径向 0 = 朵心/瓣心 → 1 = 瓣缘，瓣形半径场归一；族内首个开瓣自身双色）
    expect(fragmentShader).toContain('mcmFRdl = mix(0.5, clamp(mcmFD / mcmFRad, 0.0, 1.0), mcmFIn);'); // 径向坐标（结构外 0.5 中性中点）
    expect(fragmentShader).toContain('float mcmRdlEff = mcmFRdl * mix(0.84, 1.0, vPetalRadial);'); // 两层复合之一：SDF 朵内径向 × aPetalRadial 聚簇径向基（3a 模块头消费语义——簇基端压缩向瓣心近白端 ×0.84、外围满幅至瓣缘粉端）
    expect(fragmentShader).toContain('pow(mcmRdlEff, 1.15)'); // 渐变混合（外深内浅偏缘端读向）
    expect(fragmentShader).toContain('mcmFBudFracBase * (1.0 + 0.30 * (1.0 - vPetalRadial))'); // 两层复合之二：蕾 carmine 聚簇基点富集（通道根端 ×1.30——伞形聚簇向心开花读向）
    expect(fragmentShader).toContain(v3T(MICROMALUS_PETAL_CORE_COLOR)); // 瓣心近白端（渐变内浅端）
    expect(fragmentShader).toContain(v3T(MICROMALUS_FLOWER_EDGE_COLOR)); // 瓣缘粉端（渐变外深端）
    const blossomVertex = assemble(track(createMicromalusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical).vertexShader;
    expect(blossomVertex).toContain('attribute float aPetalRadial;'); // 3a 顶点属性接线（花簇卡根 0 → 尖 1）
    expect(blossomVertex).toContain('vPetalRadial = aPetalRadial;'); // varying 桥接
    // 蕊盘黄（雄蕊约 20 比花瓣稍短——盘外缘 0.050 ≈ 0.68 瓣峰径 vs spectabilis 瓣半长 0.038）
    expect(fragmentShader).toContain('(1.0 - smoothstep(0.018, 0.050, mcmFD)) * mcmFIn * (1.0 - mcmFBudOn)'); // 蕊盘域（稍短读向上探一档）
    expect(fragmentShader).toContain('vec3(1.00, 0.88, 0.46)'); // 蕊盘黄乘子
    // 萼片弱表达域（花期常态在花——「多数脱落少数宿存」果期性状不进花卡；5–8mm 工程档环带 vs spectabilis 2–4mm 放大一档）
    expect(fragmentShader).toContain('smoothstep(0.044, 0.060, mcmFD) * (1.0 - smoothstep(0.095, 0.130, mcmFD))'); // 萼开朵瓣间谷心环带
    expect(fragmentShader).toContain('(1.0 - smoothstep(-0.05, 0.01, mcmFBp.y))'); // 萼蕾下半盘（萼片包裹蕾基）
    expect(fragmentShader).toContain('vec3(0.55, 0.82, 0.52)'); // 绿萼乘子（萼色 Unknown 绿萼工程档）
    expect(fragmentShader).toContain('step(fract(mcmFBh * 5.31), mcmFBudFrac)'); // 蕾子域（SDF 子域非 v 分域——蕾/开两态沿 spectabilis）
    expect(fragmentShader).toContain('0.20 + 0.12 * (0.5 + 0.5 * sin(vTreePos.x * 0.83'); // 冠面粉晕带场（蕾比 0.20–0.32——沿 spectabilis 常档）
    expect(fragmentShader).toContain('vec3(0.44, 0.58, 0.40)'); // 花梗淡绿（沿 spectabilis 复制——红调照片双问弱承重缺口候选记档）
    expect(fragmentShader).toContain('0.032 + 0.012 * fract(mcmFBh * 9.13)'); // 蕾盘半径
  });

  it('JS 镜像锚（数值实验收口值）：卡窗填充 0.48–0.66（团簇卡同型带）/ 最长实心连段均值 <0.62 + ≥0.9 连段行 <10%（非板）/ 顶底行参差 <0.75 / 团心实体满 / 缺席团位侧探针裁穿 / 相位通道有效 / **每团朵数中位 5–7 + p90 ≤7（「伞形总状花序，有花4-7朵」三源 Verified 统计实现——vs spectabilis 4–6 上延 1 朵）**', () => {
    const phases = [0.11, 0.37, 0.62, 0.88];
    const s0s = [0.31, 2.7, 4.9];
    const t0s = [0.5, 2.9, 4.4];
    // ① 卡窗填充率（1.0 s × 1.0 t 卡窗——平移不变场任意窗）
    let fill = 0;
    let tot = 0;
    for (const ph of phases) for (const s0 of s0s) for (const t0 of t0s) {
      for (let i = 0; i < 100; i++) for (let j = 0; j < 100; j++) {
        tot++;
        if (mcmFlowerAlphaJS(ph, t0 + j / 99, s0 + (i + 0.5) / 100) >= 0.5) fill++;
      }
    }
    expect(fill / tot).toBeGreaterThan(0.48); // 团簇卡同型带下沿
    expect(fill / tot).toBeLessThan(0.66); // 非满板（团簇读向）
    // ② 最长横向实心连段（非板读向）
    let runRows = 0;
    let allRows = 0;
    let runSum = 0;
    for (const ph of phases) for (const s0 of s0s) for (const t0 of t0s) {
      for (let i = 0; i < 60; i++) {
        const t = t0 + i / 59;
        allRows++;
        let run = 0;
        let best = 0;
        for (let j = 0; j < 120; j++) {
          if (mcmFlowerAlphaJS(ph, t, s0 + j / 119) >= 0.5) {
            run++;
            best = Math.max(best, run);
          } else run = 0;
        }
        runSum += best / 120;
        if (best / 120 >= 0.9) runRows++;
      }
    }
    expect(runSum / allRows).toBeLessThan(0.62); // 连段中长（团簇链读向）
    expect(runRows / allRows).toBeLessThan(0.1); // 偶发近满行 <10%
    // ③ 顶/底行参差（卡缘非实边）
    let top = 0;
    let bot = 0;
    let n = 0;
    for (const ph of phases) for (const s0 of s0s) for (const t0 of t0s) {
      n++;
      let c = 0;
      let d = 0;
      for (let j = 0; j < 100; j++) {
        if (mcmFlowerAlphaJS(ph, t0 + 0.99, s0 + j / 99) >= 0.5) c++;
        if (mcmFlowerAlphaJS(ph, t0 + 0.01, s0 + j / 99) >= 0.5) d++;
      }
      top += c / 100;
      bot += d / 100;
    }
    expect(top / n).toBeLessThan(0.75); // 顶行参差（非平直顶边）
    expect(bot / n).toBeLessThan(0.75);
    // ④ 团心实体满 + 缺席团位侧探针裁穿（团心侧偏 0.09 > 细带半宽 0.019）
    let tuftMin = 1;
    let gapCut = 0;
    let gapTot = 0;
    let clusterTot = 0;
    for (const ph of phases) {
      for (let k = -3; k <= 6; k++) {
        for (let kb = -2; kb <= 22; kb++) {
          const h = fract(Math.sin(k * 297.3 + 19.7 + ph * 9.1) * 43758.5453);
          const len = 3.0 + 2.2 * fract(h * 5.17);
          const v0 = fract(h * 3.13) * (6.0 - len);
          const bsp = 0.33 + 0.06 * fract(h * 9.07);
          const hb = fract(Math.sin((k * 7.0 + kb) * 297.3 + 19.7 + ph * 9.1) * 43758.5453);
          const present = fract(hb * 7.1) >= 0.06;
          const lean = (fract(ph * 4.3 + 0.19) - 0.5) * 0.44;
          const tc = v0 + kb * bsp;
          if (tc < 0.3 || tc > 5.5) continue;
          const tv = tc - v0;
          if (tv < 0.05 || tv > len - 0.05) continue; // 活动段过滤（逐字对应 GLSL mcmFAct 门控——kb 扫描越界到枝列活动段外的团位非真团）
          const sig = 0.45 + 0.06 * fract(ph * 9.1 + 0.27);
          const sc = k * sig + ph * 0.57 + lean * tc; // 团心绝对坐标（逆剪切）
          if (present) {
            clusterTot++;
            tuftMin = Math.min(tuftMin, mcmFlowerAlphaJS(ph, tc, sc)); // 团心 alpha 满（blob Rt ≥ 0.25 远超坡宽 0.03）
          } else {
            gapTot++;
            if (mcmFlowerAlphaJS(ph, tc, sc + 0.09) < 0.5) gapCut++; // 缺席团位侧探针（团链断口真实）
          }
        }
      }
    }
    expect(clusterTot).toBeGreaterThan(40); // 统计样本充分
    expect(tuftMin).toBeGreaterThanOrEqual(0.999); // 团实体（团心满——中距粉团可辨）
    expect(gapTot).toBeGreaterThan(5); // 缺席团位样本在位（6% 断口）
    expect(gapCut).toBeGreaterThanOrEqual(Math.floor(gapTot * 0.9)); // ≥90% 侧探针裁穿（余量 = 邻团 blob 覆盖的正常重叠）
    // ⑤ 每团朵数（GLSL 真值归属：格心 strand edge ≥ 0 + 朵存在 hash → 归属 (k,kb)）——「4-7朵」三源 Verified 统计实现
    const PITCH = 0.160; // 朵格（花径 ca.4cm 档微收）
    const EXIST_TH = 0.06; // 94% 格有朵（上探一档 vs spectabilis 92%——朵数带 4–7 承载）
    const EXIST_SEED = 3.19;
    const allCounts: number[] = [];
    for (const ph of phases) {
      const hist = new Map<string, number>();
      const meta = new Map<string, { act: number; present: boolean; tc: number }>();
      for (let i = 0; i * PITCH < 5.2; i++) {
        for (let j = 0; j * PITCH < 5.8; j++) {
          const s = (j + 0.5) * PITCH;
          const t = (i + 0.5) * PITCH;
          const st = mcmStrandJS(s, t, ph);
          const key = `${st.k}|${st.kb}`;
          if (!meta.has(key)) meta.set(key, { act: st.act, present: st.present === 1, tc: st.tc });
          if (st.edge < 0) continue;
          const bh = fract(Math.sin(Math.floor(s / PITCH + 0.5) * PITCH * 127.1 + Math.floor(t / PITCH + 0.5) * PITCH * 311.7 + ph * 9.1) * 43758.5453);
          if (fract(bh * EXIST_SEED) < EXIST_TH) continue;
          hist.set(key, (hist.get(key) || 0) + 1);
        }
      }
      for (const [key, m] of meta) {
        if (!m.present || m.act < 0.9) continue;
        if (m.tc < 0.25 || m.tc > 5.6) continue;
        allCounts.push(hist.get(key) || 0);
      }
    }
    allCounts.sort((a, b) => a - b);
    const median = allCounts[Math.floor(allCounts.length / 2)];
    const p10 = allCounts[Math.floor(allCounts.length * 0.1)];
    const p90 = allCounts[Math.floor(allCounts.length * 0.9)];
    const zeroFrac = allCounts.filter((c) => c === 0).length / allCounts.length;
    expect(allCounts.length).toBeGreaterThan(100); // 统计样本充分
    expect(median).toBeGreaterThanOrEqual(5); // 朵数带 4–7 主带中位 5–6（三源 Verified——实测 6）
    expect(median).toBeLessThanOrEqual(7);
    expect(p90).toBeLessThanOrEqual(7); // p90 不越 7（统计实现上界——vs spectabilis p90 6 上延 1 朵）
    expect(p10).toBeGreaterThanOrEqual(3); // 下沿溢出 ≤1（归属吞噬的统计代价）
    expect(zeroFrac).toBeLessThan(0.06); // 空朵团少数（团位存在而朵全缺席的极端并合）
    // ⑥ 相位通道有效（每卡花簇排布差异——u 相位变奏）
    let diffSum = 0;
    let diffN = 0;
    for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) {
      const s = 0.2 + (i / 39) * 2.0;
      const t = 0.3 + (j / 39) * 2.0;
      diffSum += Math.abs(mcmFlowerAlphaJS(0.11, t, s) - mcmFlowerAlphaJS(0.37, t, s));
      diffN++;
    }
    expect(diffSum / diffN).toBeGreaterThan(0.15); // 网格均值差（团簇读向下点级探针多空——网格均值承证）
    // ⑦ 蕾比带值域（budFrac ∈ [0.20, 0.32]——蕾 carmine→开粉双色时相带，沿 spectabilis 常档）
    expect(0.2).toBeLessThan(0.32);
    expect(0.32).toBeLessThan(0.36); // 蕾比上限（不入深粉满蕾卡）
  });

  it('近圆短爪瓣形场 JS 镜像：五瓣主形起伏场幅 ≥0.29 + 谷径比 ∈ (0.587, 0.62)（族内最浅谷——**> mume 圆瓣 0.587 差分判据 + > spectabilis 带爪 0.540 爪浅一档 + < 0.62 短爪在非整圆**）+ 非星形（>0.45）+ 瓣身带内径向起伏 <0.03（无波缘载波）', () => {
    const rb = 0.084;
    let rMin = 1;
    let rMax = 0;
    for (let deg = 0; deg < 360; deg += 0.25) {
      const th = (deg * Math.PI) / 180;
      const pet = 0.5 + 0.5 * Math.cos(5 * th);
      const r = rb * (0.52 + 0.35 * Math.pow(pet, 0.58));
      rMin = Math.min(rMin, r);
      rMax = Math.max(rMax, r);
    }
    expect((rMax - rMin) / rb).toBeGreaterThanOrEqual(0.29); // 五瓣主形起伏（场幅量纲——朵级可辨）
    const valleyRatio = rMin / rMax;
    const spectabilisRatio = 0.47 / 0.87; // spectabilis 卵形带爪谷径比 0.540（对照端）
    const mumeRatio = 0.54 / 0.92; // mume 圆瓣谷径比 0.587（对照端）
    expect(valleyRatio).toBeGreaterThan(spectabilisRatio); // 爪浅一档（短爪 vs 卵形深爪——瓣形 SDF 改写点数值锚）
    expect(valleyRatio).toBeGreaterThan(mumeRatio); // 近圆最浅谷（族内——照片双问主形近圆/圆卵）
    expect(valleyRatio).toBeLessThan(0.62); // 短爪在（非整圆——FRPS「基部有短爪」三源）
    expect(valleyRatio).toBeGreaterThan(0.45); // 非星形（浅谷有度）
    let bodyMin = 1;
    let bodyMax = 0;
    for (let deg = 0; deg < 360; deg += 0.1) {
      const th = (deg * Math.PI) / 180;
      const pet = 0.5 + 0.5 * Math.cos(5 * th);
      if (pet < 0.85) continue; // 瓣身带（瓣间谷无高频——门控镜像）
      const r = rb * (0.52 + 0.35 * Math.pow(pet, 0.58));
      bodyMin = Math.min(bodyMin, r);
      bodyMax = Math.max(bodyMax, r);
    }
    expect(bodyMax - bodyMin).toBeLessThan(0.03); // 瓣身带内平滑（无波缘载波）
  });
});

describe('花色锚六值单源（冻结接口①——**合并对账 2026-10-03 收口：3a 会话内落地，材质侧 import profile 单源，六值与简报冻结值逐位一致零偏差**；谱系链 R−G：yedoensis 8 → spectabilis 开白 10 → mume 17 → cerasifera 20 → **micromalus 开瓣主读 33**〔cerasifera 20 与 persica 36 带间——粉系主花色族内首例〕→ persica 36；蕾端 spectabilis 60 / **micromalus 70**）', () => {
  it('六值逐位 = 简报冻结字面 + **materials ↔ profile 双源恒等（DAG 契约锁——profile 漂移即红）**（瓣缘粉 0xeecdda / 蕾 0xe6a0b9 / 瓣心 0xfaf8f6 / 叶 0x6aa14d / 皮 0x8d8a85 / 冠 0xe1d2d2）；瓣缘 R−G = 33 Spec 近观主读带（30–35）+ 蕾 R−G = 70 Spec 蕾端带（50–70）+ 瓣心 R−G = 2 Spec 心端带（0–5）——**开瓣自身双色差 Δ31 族内首个**；蕾-开对比 Δ37；远距混相冠 R−G = 15', () => {
    expect(MICROMALUS_FLOWER_EDGE_COLOR).toBe(0xeecdda);
    expect(MICROMALUS_FLOWER_BUD_COLOR).toBe(0xe6a0b9);
    expect(MICROMALUS_PETAL_CORE_COLOR).toBe(0xfaf8f6);
    expect(MICROMALUS_LEAF_CARD_COLOR).toBe(0x6aa14d);
    expect(MICROMALUS_BARK_COLOR).toBe(0x8d8a85);
    expect(MICROMALUS_CROWN_BLOSSOM_COLOR).toBe(0xe1d2d2);
    // materials 六常量 ↔ profile MICROMALUS_PRESET_COLOR_ANCHORS 双源恒等（合并对账①收口契约锁）
    expect(MICROMALUS_FLOWER_EDGE_COLOR).toBe(MICROMALUS_PRESET_COLOR_ANCHORS.flower);
    expect(MICROMALUS_FLOWER_BUD_COLOR).toBe(MICROMALUS_PRESET_COLOR_ANCHORS.bud);
    expect(MICROMALUS_PETAL_CORE_COLOR).toBe(MICROMALUS_PRESET_COLOR_ANCHORS.petalCore);
    expect(MICROMALUS_LEAF_CARD_COLOR).toBe(MICROMALUS_PRESET_COLOR_ANCHORS.leaf);
    expect(MICROMALUS_BARK_COLOR).toBe(MICROMALUS_PRESET_COLOR_ANCHORS.bark);
    expect(MICROMALUS_CROWN_BLOSSOM_COLOR).toBe(MICROMALUS_PRESET_COLOR_ANCHORS.crownBlossom);
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const luma = (hex: number): number => 0.299 * ((hex >> 16) & 0xff) + 0.587 * ((hex >> 8) & 0xff) + 0.114 * (hex & 0xff);
    const [er, eg, eb] = rgb(MICROMALUS_FLOWER_EDGE_COLOR);
    expect(er - eg).toBe(33); // 瓣缘粉（Spec 近观主读 R−G 30–35 带内——cerasifera 20 与 persica 36 带间）
    expect(luma(MICROMALUS_FLOWER_EDGE_COLOR)).toBeGreaterThanOrEqual(210); // 粉主调亮端（照片 (238,205,218)）
    const [br, bg] = rgb(MICROMALUS_FLOWER_BUD_COLOR);
    expect(br - bg).toBeGreaterThanOrEqual(50); // 蕾 carmine 端（Spec 蕾端 50–70 带内）
    expect(br - bg).toBeLessThanOrEqual(70);
    expect(luma(MICROMALUS_FLOWER_BUD_COLOR)).toBeLessThan(luma(MICROMALUS_FLOWER_EDGE_COLOR)); // 蕾端深于开瓣
    const [cr, cg] = rgb(MICROMALUS_PETAL_CORE_COLOR);
    expect(cr - cg).toBeGreaterThanOrEqual(0); // 瓣心近白端（Spec 心端 R−G 0–5）
    expect(cr - cg).toBeLessThanOrEqual(5);
    expect((er - eg) - (cr - cg)).toBeGreaterThanOrEqual(28); // 开瓣自身双色差 Δ31（族内首个瓣内径向双色——照片双问 缘 33/心 2）
    expect((br - bg) - (er - eg)).toBeGreaterThanOrEqual(30); // 蕾-开对比 Δ37（蕾 carmine 70 × 开瓣主读 33）
    const [kr, kg] = rgb(MICROMALUS_CROWN_BLOSSOM_COLOR);
    expect(kr - kg).toBeGreaterThanOrEqual(10); // 远距混相冠色（Spec 远距冠层混相 R−G 10–15 偏粉端——3c CROWN_PRESETS 消费面）
    expect(kr - kg).toBeLessThanOrEqual(15);
    // 粉域色相（R 最大分支）
    const max = Math.max(er, eg, eb);
    const min = Math.min(er, eg, eb);
    const hue = ((60 * (eg - eb)) / (max - min) + 360) % 360;
    expect(hue).toBeGreaterThan(330); // 粉域
    expect(hue).toBeLessThan(350); // 淡粉域（不入品红深端）
  });

  it('GLSL 线性字面量 ↔ 六锚逐位对应（双源重定义即红）：瓣缘/瓣心/蕾绝对赋值在 blossom 花域 + 叶绝对赋值两卡叶域在位 + bark 构造色 = 锚', () => {
    const blossom = assemble(track(createMicromalusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain(v3T(MICROMALUS_FLOWER_EDGE_COLOR)); // 瓣缘粉（径向渐变外深端——GLSL 绝对赋值）
    expect(blossom.fragmentShader).toContain(v3T(MICROMALUS_PETAL_CORE_COLOR)); // 瓣心近白（径向渐变内浅端）
    expect(blossom.fragmentShader).toContain(v3T(MICROMALUS_FLOWER_BUD_COLOR)); // 蕾 carmine（蕾盘整域绝对混合）
    expect(blossom.fragmentShader).toContain(v3T(MICROMALUS_LEAF_CARD_COLOR)); // 幼叶域基色（blossom 双域并存）
    const def = assemble(track(createMicromalusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain(v3T(MICROMALUS_LEAF_CARD_COLOR)); // default 叶域基色
    expect(def.fragmentShader).not.toContain(v3T(MICROMALUS_FLOWER_EDGE_COLOR)); // 花域分支不编译
    expect(def.fragmentShader).not.toContain(v3T(MICROMALUS_PETAL_CORE_COLOR));
    expect(def.fragmentShader).not.toContain(v3T(MICROMALUS_FLOWER_BUD_COLOR));
    const defCard = track(createMicromalusCanopyMaterial());
    expect(defCard.color.getHex()).toBe(MICROMALUS_LEAF_CARD_COLOR); // default 构造色 = 嫩绿叶主卡
    const blossomCard = track(createMicromalusCanopyMaterial('high', 'blossom'));
    expect(blossomCard.color.getHex()).toBe(MICROMALUS_FLOWER_EDGE_COLOR); // blossom 构造色 = 瓣缘粉花季主卡（开瓣主读端）
    const bark = track(createMicromalusBarkMaterial());
    expect(bark.color.getHex()).toBe(MICROMALUS_BARK_COLOR); // 皮构造色 = 灰褐锚
  });
});

describe('叶 SDF（椭圆-长椭圆尖锐锯齿单级细载波——谱位沿用 spectabilis 域 + 峰 v 0.47–0.52 中带 + 楔形稀近圆/短渐尖-圆钝收口 + 10.5 齿/侧 pow2.1 锐 + 峰幅 0.014）', () => {
  it('包络逐叶变奏谱位沿用（峰 v 0.47–0.52——「长椭圆形或椭圆形」长椭圆列序首 Verified）+ 基部楔形稀近圆/先端短渐尖-圆钝收口 + 单级载波字面量（65.97 pow2.1 锐 + 峰幅 0.014 幅值微调）+ 齿布全缘端部渐隐 + **叶尺度带记档（5–10×2.5–5 大一档 vs spectabilis 5–8×2–3——参数面真相源 = 3a profile 卡长/宽域，材质侧消费 = 齿载波频率标定依据）**', () => {
    const { fragmentShader } = assemble(track(createMicromalusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('mix(0.92, 1.06, fract(mcmLRand * 3.617 + 0.35))'); // 椭圆↔长椭圆逐叶变奏（谱位沿用 spectabilis 域）
    expect(fragmentShader).toContain('mix(0.80, 1.14, smoothstep(0.30, 0.94, mcmLP.y))'); // 基部楔形稀近圆 0.80 → 先端短渐尖-圆钝 1.14（急尖 1.18 端 = 缺口候选记档）
    expect(fragmentShader).toContain('pow(0.5 + 0.5 * cos(mcmLP.y * 65.97 - mcmLRand * 6.28), 2.1)'); // 尖锐锯齿单级细载波（10.5 齿/侧 pow2.1 锐）
    expect(fragmentShader).toContain('(mcmLTooth - 0.5) * 0.028 * mcmLGate'); // 峰幅 0.014 = 坡宽 35%（幅值微调一档 vs spectabilis 0.012 全族最小）
    expect(fragmentShader).toContain('smoothstep(0.02, 0.10, mcmLP.y) * (1.0 - smoothstep(0.88, 0.96, mcmLP.y))'); // 齿布全缘端部渐隐
    expect(fragmentShader).toContain('clamp(mcmLEdge / 0.04 + 0.5'); // 坡宽 0.04（单叶卡家族口径）
    expect(fragmentShader).not.toContain('69.12'); // spectabilis 紧贴细齿载波不串种（差分判据）
    expect(fragmentShader).not.toContain('62.83'); // zelkova 尖头单锯齿载波不串种
    expect(fragmentShader).not.toContain('56.55'); // yedoensis 主齿载波不串种（尖锐重锯齿两级）
    expect(fragmentShader).not.toContain('131.9'); // yedoensis 副齿载波不串种
    expect(fragmentShader).not.toContain('50.27'); // mume 小锐齿载波不串种
    expect(fragmentShader).not.toContain('47.12'); // cerasifera 圆钝齿载波不串种
    // 叶尺度带记档（Spec §叶 Verified：5–10 × 2.5–5——vs spectabilis 5–8 × 2–3 大一档；归几何侧卡长/宽参数）
    const MCM_LEAF_LEN_CM: [number, number] = [5, 10];
    const SPEC_LEAF_LEN_CM: [number, number] = [5, 8];
    const mcmMid = (MCM_LEAF_LEN_CM[0] + MCM_LEAF_LEN_CM[1]) / 2; // 7.5
    const spcMid = (SPEC_LEAF_LEN_CM[0] + SPEC_LEAF_LEN_CM[1]) / 2; // 6.5
    expect(mcmMid).toBeGreaterThan(spcMid); // 尺度域放大一档（5–10 vs 5–8）
    expect(MCM_LEAF_LEN_CM[1]).toBe(10);
    expect(65.97 / (2 * Math.PI)).toBeCloseTo(10.5, 2); // 载波 = 10.5 齿/侧（频率微调一档 vs spectabilis 11——65.97 = 2π×10.5 五位截断，族惯例同 69.12 = 2π×11）
    expect(mcmMid / 10.5).toBeGreaterThan(spcMid / 11); // 物理齿距 0.71 vs 0.59cm（粗一档非细——「锯齿稍锐」= 更利非更密）
    // JS 镜像：包络峰位随 rand 摆动 ∈ (0.46, 0.53)
    for (const rand of [0.13, 0.51, 0.77]) {
      const pw = mix(0.92, 1.06, fract(rand * 3.617 + 0.35));
      const peak = Math.pow(0.5, 1 / pw); // sin(π·v^pow) 峰位
      expect(peak).toBeGreaterThan(0.46);
      expect(peak).toBeLessThan(0.53);
    }
  });

  it('JS 镜像：齿峰刺出包络 / 齿谷裁穿（包络外无载波补偿）/ 峰谷缘交替 ≥0.20（实测 ≈0.39——锐齿可辨档）+ **> spectabilis 同法镜像（0.23——「锯齿稍锐」差分数值锚）**；锐齿峰形（pow2.1 锐于 spectabilis 1.8 钝细 / 钝于 mume 2.4 小锐一档）', () => {
    const rand = 0.37;
    const envOf = (v: number): number => {
      const pw = mix(0.92, 1.06, fract(rand * 3.617 + 0.35));
      return 0.5 * Math.pow(Math.sin(Math.PI * Math.pow(clamp(v, 0.001, 0.999), pw)), mix(0.80, 1.14, smoothstepJS(0.3, 0.94, v)));
    };
    const swingOf = (carrier: number, alphaJS: (u: number, v: number, r: number) => number, probe: number): { peakMax: number; valley: number } => {
      const yPeak = (2 * Math.PI * 4 + rand * 6.28) / carrier;
      const yValley = (2 * Math.PI * 4 + Math.PI + rand * 6.28) / carrier;
      expect(yValley).toBeGreaterThan(0.1);
      expect(yValley).toBeLessThan(0.85);
      const xProbe = envOf(yPeak) + probe; // 包络外探针（幅 0.014——探针半幅内）
      let peakMax = 0;
      for (let i = 0; i <= 40; i++) {
        const y = yPeak + (i / 40 - 0.5) * 0.03; // 峰相位窄带宽内扫描
        peakMax = Math.max(peakMax, alphaJS(0.5 + xProbe, y, rand));
      }
      return { peakMax, valley: alphaJS(0.5 + xProbe, yValley, rand) };
    };
    const mcm = swingOf(65.97, mcmLeafAlphaJS, 0.007);
    const spc = swingOf(69.12, spcLeafAlphaJS, 0.007);
    expect(mcm.valley).toBeLessThan(0.5); // 齿谷裁穿
    expect(mcm.peakMax).toBeGreaterThanOrEqual(0.5); // 齿峰刺出包络（锯齿外伸）
    expect(mcm.peakMax - mcm.valley).toBeGreaterThanOrEqual(0.20); // 峰谷缘交替（实测 ≈0.39——幅 0.014 + pow2.1 锐形）
    expect(mcm.peakMax - mcm.valley).toBeGreaterThan(spc.peakMax - spc.valley); // 「锯齿稍锐」差分数值锚（vs spectabilis 同法镜像 0.23——FRPS 差分句「锯齿稍锐」直读）
    // 锐齿峰形：pow 2.1 齿值（cos = 0.5 → base 0.75）锐于 spectabilis 1.8 钝细、钝于 mume 2.4 小锐
    expect(Math.pow(0.75, 2.1)).toBeLessThan(Math.pow(0.75, 1.8)); // 2.1 更锐（中值更低 = 峰更利——「尖锐」直读）
    expect(Math.pow(0.75, 2.1)).toBeGreaterThan(Math.pow(0.75, 2.4)); // 钝于 mume 小锐一档
  });

  it('两面区分弱档（背面 ×(1.04,1.06,1.02)——成叶近无毛沿 spectabilis）+ 两面糙度差 +0.04 + 透光 0.325 家族中带沿 spectabilis + 绿黄透射色 + 花域暖白 0.14 族内最低档（4cm 粉瓣厚）+ 无叶柄腺点（托叶腺齿为托叶位记档——absence 锁定）+ 脉型工程设定弱层', () => {
    const blossom = assemble(track(createMicromalusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('mix(vec3(1.04, 1.06, 1.02), vec3(1.0), float(gl_FrontFacing))'); // 背面淡绿弱档
    expect(blossom.fragmentShader).toContain('(1.0 - float(gl_FrontFacing)) * 0.04'); // 两面糙度差（残毛最弱档）
    expect(blossom.fragmentShader).toContain('vec3(0.58, 0.89, 0.38)'); // 绿黄透射色
    expect(blossom.fragmentShader).toContain('vec3(1.00, 0.94, 0.93)'); // 花域暖白（4cm 粉瓣厚透）
    expect(blossom.fragmentShader).toContain('mcmLVP.y * 43.98'); // 侧脉载波 2π·7（工程设定弱层——侧脉对数 Spec 无载不立对数锚）
    expect(blossom.fragmentShader).toContain('mcmLVeinMid * 0.36 + mcmLVeinLat * 0.22'); // 中脉 0.36 + 侧脉 0.22（中距档弱表达）
    expect(blossom.fragmentShader).not.toContain('Gland'); // 无叶柄腺点（托叶腺齿 FRPS 句为托叶位记档非叶柄腺点——层整段不进）
    expect(blossom.fragmentShader).not.toContain('abs(abs('); // 腺点双点环带语法不串种
    expect(0.325).toBeGreaterThan(0.32); // 家族链：栾 0.32 <（沿 spectabilis 同值中带）
    expect(0.325).toBeLessThan(0.33); // < 东京樱花 0.33（中带）
  });

  it('叶色嫩绿带：MICROMALUS_LEAF_CARD_COLOR G−R > 40 标准绿 + 亮度居 mume/东京樱花之间（Spec 成叶色文字缺口中绿工程档——与 spectabilis 同值同档：苹果属近缘叶色域连续 + 新叶微红褐 Inferred 不承重不键控）', () => {
    const luma = (hex: number): number => 0.299 * ((hex >> 16) & 0xff) + 0.587 * ((hex >> 8) & 0xff) + 0.114 * (hex & 0xff);
    const hex = MICROMALUS_LEAF_CARD_COLOR;
    const [lr, lg] = [(hex >> 16) & 0xff, (hex >> 8) & 0xff];
    expect(lg - lr).toBeGreaterThan(40); // 标准绿（G 主导）
    expect(lg - lr).toBe(55); // 嫩绿带定档（= spectabilis 同值——复制恒等）
    expect(luma(hex)).toBeGreaterThan(luma(0x649a4c)); // 亮于 mume rich green（亮度链 mume < micromalus = spectabilis）
    expect(luma(hex)).toBeLessThan(luma(0x6fa24a)); // 暗于东京樱花亮绿
  });
});

describe('皮第 19 语言 spectabilis 变体直接复制（vs mume 第 19 灰绿平滑——同机制 + 基色恒等；零皮孔横纹 + 小枝紫红-暗褐两档色谱位差微调 + 3.8m 锚等比门控带）', () => {
  it('基色 #8d8a85 **复制恒等（vs spectabilis 基准值 import 消费断言）**（R−G = 3 微暖灰去绿偏 + 亮度 138 居 yedoensis 134/mume 140 之间）+ 平滑主态光泽档 roughness 0.63（spectabilis 同型同值）+【工程设定无现实基准】', () => {
    const bark = track(createMicromalusBarkMaterial());
    const hex = bark.color.getHex();
    expect(hex).toBe(0x8d8a85);
    expect(hex).toBe(MICROMALUS_BARK_COLOR);
    expect(hex).toBe(SPECTABILIS_BARK_COLOR); // 皮 19 复制恒等断言（vs spectabilis 基准值——Step 1 裁定 7 直接复制）
    const rmg = ((hex >> 16) & 0xff) - ((hex >> 8) & 0xff);
    const luma = (h: number): number => 0.299 * ((h >> 16) & 0xff) + 0.587 * ((h >> 8) & 0xff) + 0.114 * (h & 0xff);
    expect(rmg).toBe(3); // R−G = 3（微暖灰——去绿偏：mume G−R = +5 反向）
    expect(Math.abs(rmg)).toBeLessThanOrEqual(5); // 第 19 平滑带低饱和域（非红褐偏端）
    expect(luma(hex)).toBeGreaterThan(luma(0x88867f)); // 亮度居带内（> yedoensis 134）
    expect(luma(hex)).toBeLessThan(luma(0x8a8f83)); // < mume 140（第 19 带内中间位 = spectabilis 同位）
    expect(bark.roughness).toBe(0.63); // 平滑主态光泽档（spectabilis 同型同值——复制恒等）
    expect(bark.metalness).toBe(0);
  });

  it('零皮孔横纹语（第 19 机制核心）：三先例纹带格语法整段不进（16×58 / 18×64 / 14×52 格）+ 单色调微变 ±4% 唯一采样面 + 无纹带域变量 + 老化路径不编造 + **小枝稀疏皮孔记档不进 shader（FRPS 句——absence 锁定）**', () => {
    const { fragmentShader } = assemble(track(createMicromalusBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).not.toContain('vec2(vUv.x * 16.0, vUv.y * 58.0)'); // cerasifera 纹带格不串种
    expect(fragmentShader).not.toContain('vec2(vUv.x * 18.0, vUv.y * 64.0)'); // yedoensis 纹带格不串种
    expect(fragmentShader).not.toContain('vec2(vUv.x * 14.0, vUv.y * 52.0)'); // persica 纹带格不串种
    expect(fragmentShader).not.toContain('mcmBand'); // 无纹带域变量（第 19 语言零纹带段）
    expect(fragmentShader).not.toContain('lenticel'); // 零皮孔语（三志书零皮孔干皮记载 + 小枝稀疏皮孔记档不进——缺口候选⑧）
    expect(fragmentShader).toContain('vec3(0.96 + 0.08 * mcmTone)'); // 灰褐基底单色调微变 ±4%（spectabilis 同型同值）
    expect(fragmentShader).toContain('mcmTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7)'); // 平滑主态唯一采样面
    expect(fragmentShader).not.toContain('Moss'); // 苔藓不做（不做不编造）
    expect(fragmentShader).not.toContain('furrow'); // 老化路径无记载不进（三志书零老化句）
  });

  it('小枝紫红-暗褐两档（FRPS「紫红色或暗褐色」三源 Verified——色谱位差微调 vs spectabilis 红褐-紫褐）：紫红 ×(1.16,0.80,0.94)·0.50（B 通道抬升）+ 末梢暗褐 ×(0.94,0.80,0.72)·0.40（暗读向）+ 降糙 −0.10「老时脱落」光泽档 + **门控两带 1.77/2.66 + 2.66/3.55（3.8m 树高锚等比重算——spectabilis 2.8/4.2 + 4.2/5.6 × 3.8/6.0）**', () => {
    const { fragmentShader } = assemble(track(createMicromalusBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('smoothstep(1.77, 2.66, vTreePos.y) * (1.0 - smoothstep(0.44, 0.92, vUv.y))'); // 小枝紫红域（3.8m 写死带）
    expect(fragmentShader).toContain('smoothstep(2.66, 3.55, vTreePos.y) * (1.0 - smoothstep(0.40, 0.88, vUv.y))'); // 末梢暗褐域（3.8m 写死带）
    expect(fragmentShader).toContain('vec3(1.16, 0.80, 0.94)'); // 小枝紫红乘子（「紫红色」主锚——B 通道抬升红调略收）
    expect(fragmentShader).toContain('vec3(0.94, 0.80, 0.72)'); // 末梢暗褐乘子（「暗褐色」端——亮度略压暗读向）
    expect(fragmentShader).not.toContain('vec3(1.20, 0.84, 0.80)'); // spectabilis 红褐乘子不串种（色谱位差微调差分判据）
    expect(fragmentShader).not.toContain('vec3(1.10, 0.85, 0.95)'); // spectabilis 紫褐乘子不串种
    expect(fragmentShader).toContain('mcmBarkMul * vec3(1.16, 0.80, 0.94), mcmTwigRb * 0.50'); // 紫红 0.50 权重
    expect(fragmentShader).toContain('(1.0 - smoothstep(0.19, 0.95, vTreePos.y))'); // 干基暗化门控（家族惯例低调项——3.8m 档等比）
    expect(fragmentShader).toContain('0.63 - max(mcmTwigRb, mcmTwigPu) * 0.10'); // 小枝降糙（「嫩时被长柔毛老时脱落」光滑直译——光泽档）
    // 门控带等比校验（3.8m 树高锚 = spectabilis 6.0m 锚 × 3.8/6.0）
    expect(1.77 / 3.8).toBeCloseTo(2.8 / 6.0, 2); // 紫红带下沿
    expect(2.66 / 3.8).toBeCloseTo(4.2 / 6.0, 2); // 紫红带上沿 = 暗褐带下沿
    expect(3.55 / 3.8).toBeCloseTo(5.6 / 6.0, 2); // 暗褐带上沿
  });
});

describe('双卡 preset 双路由（cerasifera 型镜像第三例——花叶同放型；结构分叉非 T024 色相变体；几何侧按卡分源）', () => {
  it('default 卡：花域分支不编译（fragment 零花簇函数/零花色乘子/零径向渐变层）+ 叶域 GLSL 与 blossom 逐字同源（叶身份跨卡恒定——无 preset 键控红端）', () => {
    const blossom = assemble(track(createMicromalusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const def = assemble(track(createMicromalusCanopyMaterial()), THREE.ShaderLib.physical);
    for (const gone of ['mcmFlowerAlpha', 'mcmFStrand', 'mcmFSpread', 'mcmFBudFrac', v3T(MICROMALUS_FLOWER_BUD_COLOR), v3T(MICROMALUS_PETAL_CORE_COLOR), v3T(MICROMALUS_FLOWER_EDGE_COLOR), 'vec3(0.55, 0.82, 0.52)', 'vPetalRadial', 'aPetalRadial']) {
      expect(def.fragmentShader, `default 不应含 ${gone}`).not.toContain(gone);
    }
    expect(def.fragmentShader).not.toContain('if (vUv.y >= 6.0) {'); // 叶域 only——无域分支
    expect(leafSdfOf(def.fragmentShader)).toBe(leafSdfOf(blossom.fragmentShader)); // 叶 SDF 两卡同源
    for (const kept of ['mcmLHue', 'mcmLShade', 'mcmLVeinMid', 'vec3(1.04, 1.06, 1.02)']) {
      expect(def.fragmentShader, `default 应含 ${kept}`).toContain(kept); // 叶域配方段完整
    }
    // 无 preset 键控红端：两卡叶头逐字同源（cerasifera 键控先例不引入——Spec 新叶微红褐 Inferred 弱倾向不承重）
    const headOf = (src: string): string => src.slice(src.indexOf('// micromalus:leaf'), src.indexOf('float mcmClumpR') > 0 ? src.indexOf('mcmClumpR =') : src.length);
    expect(headOf(def.fragmentShader).trim()).toBe(headOf(blossom.fragmentShader).trim());
  });

  it('blossom 卡：花域全配方在位（朵级近圆短爪场 + 径向渐变层 + 萼/蕊/蕾色锚字面量）+ 幼叶域同构（花叶同放混布）', () => {
    const blossom = assemble(track(createMicromalusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('mcmFlowerAlpha'); // 花域全配方
    expect(blossom.fragmentShader).toContain('mcmFZ4'); // 朵级五瓣场（z⁵ 复乘）
    expect(blossom.fragmentShader).toContain('if (vUv.y >= 6.0) {'); // 双域路由
    expect(blossom.fragmentShader).toContain('mcmLHue'); // 幼叶域同构
    expect(blossom.fragmentShader).toContain('mcmFSep'); // 萼片绿子域（High 在位）
    expect(blossom.fragmentShader).toContain('mcmFRdl'); // 瓣内径向渐变层（High 在位——冻结接口③）
  });

  it('未知卡 id 回退 default（值域校验归 Renderer resolvePoolKey 单一 choke point——工厂不做第二套校验）', () => {
    const variants = [
      track(createMicromalusCanopyMaterial()),
      track(createMicromalusCanopyMaterial('high')),
      track(createMicromalusCanopyMaterial('high', 'default')),
      track(createMicromalusCanopyMaterial('high', 'no-such-preset')),
    ];
    for (const material of variants) {
      expect(material.color.getHex()).toBe(MICROMALUS_LEAF_CARD_COLOR); // default = 绿叶满冠长季主卡
      expect(material.customProgramCacheKey()).toBe('micromalus:canopy+dither');
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader); // GLSL 全文与现行一致
      expect(shader.fragmentShader).toBe(base.fragmentShader);
    }
  });

  it('bark 无 preset 参（冻结接口⑥干变不随卡——两卡同渲干皮）；depth 不随卡分叉（v 域双分支恒在——Runtime 跨卡共享一份）', () => {
    const depthHigh = assemble(track(createMicromalusCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depthHigh.fragmentShader).toContain('mcmFlowerAlpha'); // 深度花簇分支恒在（blossom 卡几何消费）
    expect(depthHigh.fragmentShader).toContain('mcmLeafAlpha'); // 叶分支恒在（default 卡几何消费）
    // bark 工厂签名无 preset（TS 签名层保证——调用面仅 level）
    const barkA = track(createMicromalusBarkMaterial());
    const barkB = track(createMicromalusBarkMaterial('high'));
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createMicromalusCanopyMaterial()), track(createMicromalusCanopyMaterial('high')), THREE.ShaderLib.physical],
      [track(createMicromalusCanopyMaterial('high', 'blossom')), track(createMicromalusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical],
      [track(createMicromalusBarkMaterial()), track(createMicromalusBarkMaterial('high')), THREE.ShaderLib.physical],
      [track(createMicromalusCanopyDepthMaterial()), track(createMicromalusCanopyDepthMaterial('high')), THREE.ShaderLib.depth],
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
    expectKey(track(createMicromalusCanopyMaterial()), 'micromalus:canopy+dither');
    expectKey(track(createMicromalusCanopyMaterial('mid')), 'micromalus:canopy:mid+dither');
    expectKey(track(createMicromalusCanopyMaterial('low')), 'micromalus:canopy:low+dither');
    expectKey(track(createMicromalusCanopyMaterial('high', 'blossom')), 'micromalus:canopy:blossom+dither');
    expectKey(track(createMicromalusCanopyMaterial('mid', 'blossom')), 'micromalus:canopy:mid:blossom+dither');
    expectKey(track(createMicromalusCanopyMaterial('low', 'blossom')), 'micromalus:canopy:low:blossom+dither');
    expectKey(track(createMicromalusBarkMaterial()), 'micromalus:bark+dither');
    expectKey(track(createMicromalusBarkMaterial('mid')), 'micromalus:bark:mid+dither');
    expectKey(track(createMicromalusBarkMaterial('low')), 'micromalus:bark:low+dither');
    expectKey(track(createMicromalusCanopyDepthMaterial()), 'micromalus:canopy-depth');
    expectKey(track(createMicromalusCanopyDepthMaterial('mid')), 'micromalus:canopy-depth:mid');
    expectKey(track(createMicromalusCanopyDepthMaterial('low')), 'micromalus:canopy-depth:low');
    expect(keys.size).toBe(12);
  });

  it('canopy blossom Mid：花域 SIMPLE（朵级场 + 径向渐变层随档去——rdl 恒 0.5 中点均值色 + 萼/蕊近景子域随档去）+ 叶域 SDF_MID 齿带版（28.27 粗带——中距尖锐细齿亚像素族判例）+ 去叶脉/叶团（透射保留）；Low：叶 SDF_LOW（去载波）+ 去透射 + 片元零噪声', () => {
    const high = assemble(track(createMicromalusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const mid = assemble(track(createMicromalusCanopyMaterial('mid', 'blossom')), THREE.ShaderLib.physical);
    const low = assemble(track(createMicromalusCanopyMaterial('low', 'blossom')), THREE.ShaderLib.physical);
    expect(flowerOf(mid.fragmentShader)).not.toBe(flowerOf(high.fragmentShader)); // Mid 花域 = SIMPLE（换字符串）
    for (const gone of ['mcmFZ2', 'mcmFZ4', 'mcmFRot', 'mcmFSepOpen', 'mcmFSepBud']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}（朵级场/萼子域随档去）`).not.toContain(gone);
    }
    expect(mid.fragmentShader).not.toContain('clamp(mcmFD / mcmFRad'); // 径向渐变层 Mid 随档去（rdl 恒 0.5——中距 = 混相均值粉）
    for (const gone of ['mcmLVeinMid', 'mcmLVeinLat', 'mcmClumpR = facVnoise']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('mcmCardAlpha * 0.14'); // 花域弱透射 Mid 保留（逆光粉冠中距读向）
    expect(mid.fragmentShader).toContain('mcmCardAlpha * 0.325'); // 叶域绿黄透射 Mid 保留（逆光绿晕中距读向）
    expect(mid.fragmentShader).toContain('mcmLP.y * 28.27'); // 叶域齿带版（Mid——粗带剪影）
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Mid = SDF_MID
    expect(leafSdfOf(high.fragmentShader)).toContain('65.97'); // High 尖锐锯齿全形
    // Low
    expect(leafSdfOf(low.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Low = SDF_LOW
    expect(leafSdfOf(low.fragmentShader)).not.toContain('65.97'); // 去载波（锯齿细化）
    expect(leafSdfOf(low.fragmentShader)).not.toContain('28.27');
    expect(leafSdfOf(low.fragmentShader)).toContain('mix(0.92, 1.06'); // 包络逐字同源
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // 去透光
    expect(count(mid.fragmentShader, 'facVnoise(')).toBe(3); // Mid 片元零噪声（库 3 死码）
    expect(count(low.fragmentShader, 'facVnoise(')).toBe(3);
  });

  it('canopy default Mid/Low：叶域同法分档（default 无花域分支——花域断言天然不适用）', () => {
    const mid = assemble(track(createMicromalusCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createMicromalusCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('mcmLP.y * 28.27'); // default Mid 同 SDF_MID
    expect(mid.fragmentShader).not.toContain('mcmLVeinMid');
    expect(leafSdfOf(low.fragmentShader)).not.toContain('65.97');
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS');
  });

  it('皮 Mid：去干基暗化（低调项）；小枝两档保留（中距身份）。皮 Low：色调均值化 + 小枝紫红档保留（远距剪影项）', () => {
    const mid = assemble(track(createMicromalusBarkMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('vec3(1.16, 0.80, 0.94)'); // 小枝两档保留
    expect(mid.fragmentShader).not.toContain('smoothstep(0.19, 0.95, vTreePos.y)'); // 干基暗化随档去
    expect(mid.fragmentShader).toContain('mcmTone'); // 色调微变保留
    const low = assemble(track(createMicromalusBarkMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('mcmTone'); // 色调微变远距亚像素去
    expect(low.fragmentShader).toContain('vec3(1.16, 0.80, 0.94)'); // 小枝紫红档保留（结构剪影项三档保留）
    expect(low.fragmentShader).toContain('vec3(1.0);'); // 色调均值化常量
  });

  it('深度分档：Mid = SDF_MID 齿带版 / Low = SDF_LOW（表面/影档内一致）；三档零噪声库 + 花簇 SIMPLE 三档同体', () => {
    const high = assemble(track(createMicromalusCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const mid = assemble(track(createMicromalusCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    const low = assemble(track(createMicromalusCanopyDepthMaterial('low')), THREE.ShaderLib.depth);
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Mid = SDF_MID
    expect(leafSdfOf(mid.fragmentShader)).toContain('28.27');
    expect(leafSdfOf(low.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Low = SDF_LOW
    for (const shader of [high, mid, low]) {
      expect(shader.fragmentShader).toContain('mcmFlowerAlpha'); // 花簇 SIMPLE 三档在位
      expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 三档深度零噪声库
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const surface = assemble(track(createMicromalusCanopyMaterial(level, 'blossom')), THREE.ShaderLib.physical);
      const depthShader = assemble(track(createMicromalusCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depthShader.fragmentShader)); // 表面/影档内叶形一致
    }
  });

  it('uTime 桥接三档两卡不缺位', () => {
    for (const make of [createMicromalusCanopyMaterial, createMicromalusBarkMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    const blossom = track(createMicromalusCanopyMaterial('mid', 'blossom'));
    expect(materialUniformsOf(blossom).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createMicromalusCanopyMaterial());
    const b = track(createMicromalusCanopyMaterial());
    const barkA = track(createMicromalusBarkMaterial());
    const barkB = track(createMicromalusBarkMaterial());
    expect(a).not.toBe(b);
    expect(barkA).not.toBe(barkB);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
    expect(new Set([a.customProgramCacheKey(), barkA.customProgramCacheKey(), track(createMicromalusCanopyDepthMaterial()).customProgramCacheKey()]).size).toBe(3);
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // uTime 桥接对象实例独立（dispose 安全）
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图；roughness 域覆写（叶 0.64 底参 / 花 0.74）', () => {
    const blossom = track(createMicromalusCanopyMaterial('high', 'blossom'));
    expect(blossom.metalness).toBe(0);
    expect(blossom.roughness).toBe(0.64); // 叶域底参（叶质未载家族中带——沿 spectabilis）
    expect(blossom.map).toBeNull(); // 零贴图（D13）
    const shader = assemble(blossom, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('roughnessFactor = 0.74;'); // 花瓣微泽（域覆写）
  });
});

describe('成本记账（10 万实例每像素预算：canopy High 最重路径 ≈8.5× / bark High ≈4× / 深度 ≈5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High/Mid/Low（两卡）4/3/3 处；bark High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    expect(count(assemble(track(createMicromalusCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1
    expect(count(assemble(track(createMicromalusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createMicromalusCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    expect(count(assemble(track(createMicromalusCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    expect(count(assemble(track(createMicromalusBarkMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 色调微变 1
    expect(count(assemble(track(createMicromalusBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createMicromalusCanopyMaterial()), track(createMicromalusBarkMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
  });

  it('全源零循环/零纹理采样/零三角函数反函数调用（团簇/朵级场全 ALU——成本纪律）', () => {
    const shaders = [
      assemble(track(createMicromalusCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createMicromalusCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical),
      assemble(track(createMicromalusBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createMicromalusCanopyDepthMaterial()), THREE.ShaderLib.depth),
    ];
    for (const shader of shaders) {
      for (const source of [shader.vertexShader, shader.fragmentShader]) {
        expect(source).not.toContain('for (');
        expect(source).not.toContain('while');
        expect(source).not.toContain('texture'); // 零贴图零采样（D13）
        expect(source).not.toContain('atan('); // 五瓣极坐标复数幂免反三角
      }
    }
  });
});

describe('注入点缺失即抛（首次渲染前暴雷）', () => {
  it('片元 map_fragment 摘除 → 三工厂均抛「注入点缺失」', () => {
    for (const make of [createMicromalusCanopyMaterial, createMicromalusBarkMaterial, createMicromalusCanopyDepthMaterial]) {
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
    const canopy = track(createMicromalusCanopyMaterial());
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
    const depth = track(createMicromalusCanopyDepthMaterial());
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
    const canopy = track(createMicromalusCanopyMaterial());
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
    const bark = track(createMicromalusBarkMaterial());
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
      track(createMicromalusCanopyMaterial()),
      track(createMicromalusCanopyMaterial('high', 'blossom')),
      track(createMicromalusBarkMaterial()),
    ];
    for (const material of materials) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(braceDelta(expandIncludes(shader.fragmentShader))).toBe(pristinePhysicalFragment);
      expect(braceDelta(shader.vertexShader)).toBe(pristinePhysicalVertex);
    }
    const depth = assemble(track(createMicromalusCanopyDepthMaterial()), THREE.ShaderLib.depth);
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
    const material = track(createMicromalusCanopyMaterial());
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
    clock.apply(scene);
    expect(materialUniformsOf(material).uTime!.value).toBeCloseTo(0.5, 10); // 静止在冻结帧
  });
});
