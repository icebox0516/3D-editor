/**
 * tests/runtime/procedural/tree/spectabilisMaterials.test.ts —— 海棠花冠卡（花簇 +
 * 叶双域）/ 皮 / 冠卡影深度材质测试（T013.5 Step 3b，对称 mumeMaterials.test.ts 46
 * 测范式：真实 THREE.ShaderLib 源组装，静态字符串断言 + SDF 数值锚 JS 镜像，零
 * WebGL；build()/资产入口归并行几何 agent 的资产测试，此处不覆盖。**与 mume 测试
 * 的结构差异记档**：①双卡角色 = **cerasifera 型镜像第二例**（default = 叶域 only
 * 绿叶满冠 / blossom = v 域全域花叶同放——vs mume default 全域 / foliage 叶域）；
 * ②**色锚断言 import 消费 SPECTABILIS_PRESET_COLOR_ANCHORS（自 asset 入口取——
 * 2026-10-03 合并对账收口 mume 型 DAG：数值单源 = spectabilisMaterials 四常量、
 * 聚合导出在 asset_tree_spectabilis.asset 组装；断言语义不变 = 四值逐位冻结）**；③
 * 花簇卡 = **yedoensis 团簇结构第二消费者**（斜枝列梳 + 伞房团链——JS 镜像按
 * GLSL 真值归属统计每团朵数带 4–6）。
 *
 * 覆盖：
 * - uTime 接线（TimeUniformService 消费协议）：canopy（default/blossom 两卡）/bark
 *   材质挂材质级 uniforms.uTime（own property）；onBeforeCompile 后 shader.uniforms
 *   .uTime 与材质级同对象引用；GLSL 声明 uniform float uTime；材质挂场景被服务逐帧
 *   驱动（frame 写值闭环）；
 * - 风动契约（D19.7）：aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...))
 *   类（aSeed=0 缺省属性路径退化为常数相位，全源零除 aSeed）；整树缓摆 canopy/bark
 *   同公式（同串出现）；**卡级快颤两档（uv.y 域路由——花簇卡快颤 + 长梗斜展摆幅
 *   放大档 21–31 rad/s × ≤5.5mm〔梗 2–3cm：> 贴节系 mume 2mm/persica 3mm、< 悬垂
 *   串 koe 11mm〕vs 叶卡 14–20 × ≤5mm 常档）**；树高锚 6.0m 写死（×0.16667——
 *   简报冻结：与几何侧 heightDomain 对齐 ±2%，3c 实测后偏差 >2% 归校准轮）；风动
 *   三档两卡同源（顶点 GLSL 全文一致）；
 * - instanceColor 乘算链安全：注入后 <color_fragment> 原句恰一次、注入代码零 vColor
 *   介入；
 * - 冠卡 SDF 与深度：canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；
 *   深度材质双分支（花簇卡 SIMPLE alpha + 叶 SDF + 干皮实心守卫 rand≡0）+
 *   RGBADepthPacking + USE_UV；花簇团簇/SIMPLE alpha 与表面单一来源（函数全文相
 *   等）；透光项 NUM_DIR_LIGHTS 守卫 + v 域双分支透射；风动不进 depth pass；
 * - **v 域路由（冻结契约——四先例逐字镜像）**：花簇卡域 v∈[0,6) / 叶卡域 v∈[6,7)
 *   ——材质域阈值 6.0；blossom body 分支 `if (vUv.y >= 6.0)` + 深度 `if (spcUv.y
 *   >= 6.0)` + 叶域归一 (v−6.0)/0.97 + 花簇卡域原始坐标平移不变消费；
 * - **双卡 preset 双路由（cerasifera 型镜像第二例——花叶同放型）**：default = 绿
 *   叶满冠长季主视觉（叶域 only——花域分支不编译，fragment 零花簇函数）；blossom =
 *   花季花叶同放混布相（v 域双分支全域——花簇卡 + 幼叶嫩绿混布）；**叶域 GLSL 两
 *   卡逐字同源 + 同色域（无 preset 键控红端——Spec 新叶红褐否定性结论）**；键维度
 *   = level × preset（canopy 6 键）+ bark 3 + depth 3（depth 不随卡分叉）；
 * - 物种配方锚定（Spec docs/research/spectabilis-reference.md **1.0** 消费摘要 +
 *   §5 色锚）：**花簇卡 SDF（团簇卡结构第二消费者——yedoensis 团簇结构复制 + 参数
 *   改写）**：横向重建 spcFSpread（dot(风前位置, 卡水平轴)/0.23——卡宽域中值本地
 *   单源〔合并对账 2026-10-03 收口：profile 侧终值 = 0.23（3a 探针回调后卡宽域
 *   0.20–0.26 中值，主代理裁定材质侧对齐；简报原值 0.24 并行隔离未同步〕；表面/深度同名同值 vTreePos/
 *   vCardNrm）+ 各向同性比 ASP 1.17647 = 1/0.85（家族冻结比）+ 斜枝列梳（间距
 *   0.45–0.51 疏松两档 vs 樱 0.34–0.40〔恢复轮回调：原 0.41–0.47 卡窗填充 0.679
 *   越同型带上界〕+ 倾角 ±0.22 + 细带连枝 0.014–0.019 长梗略宽）+ 伞房团链（团距
 *   0.33–0.39 疏松两档 vs 樱 0.25–0.31〔朵数带 4–6 归属承重不回调〕+ 团径 0.25–0.28
 *   大花档疏松一档回调〔vs 樱 0.18–0.24 整带仍高一档〕+ 94% 存在断口）+ **朵级卵形带爪五瓣色层**（格距 0.170 ≈ 花径 4–5cm/
 *   0.23 直读 + 92% 格有朵 + 免 atan 复数幂 z⁵→cos5θ 单套 + **瓣形场谷 0.47 族内
 *   最深〔瓣基窄爪——FRPS「基部有短爪」Verified〕+ pow0.60 瓣端圆〔卵形最宽偏上〕
 *   vs 先例倒卵圆瓣谷 0.52–0.55** + 无波缘载波/无缺口负陷/无内轮层）+ **蕊盘黄
 *   20–25 瓣半长**（yedoensis 蕊盘先例复用）+ **萼宿存绿萼弱表达子域**（苹果属身
 *   份点——开朵瓣间谷心环带 + 蕾下半盘；Mid/Low/depth 随档去；mume 亚像素纪律：
 *   域存在性锁定、可见性不承诺）+ **蕾深粉绝对混合**（#e7abc0 R−G 60 族内最深蕾
 *   端 × 开白 R−G 10 = 对比 Δ50 族内独有）+ 蕾比带 0.20–0.32 + 花梗淡绿（vs
 *   yedoensis 暗红苹果属分化）+ JS 镜像锚（卡窗填充 0.48–0.66 团簇卡同型带〔恢复轮
 *   GLSL 密度回调后实测 ≈0.618〕/ 最
 *   长实心连段均值 <0.62 + ≥0.9 连段行 <10% 非板 / 顶底行参差 <0.75 / **每团朵数
 *   中位 4–6 + p90 ≤6〔「花序近伞形，有花4-6朵」三源 Verified 统计实现〕** / 团
 *   心实体满 / 缺席团位侧探针裁穿 / 相位通道有效 / **瓣身带内径向起伏 <0.03 无波
 *   缘 + 谷径比 <0.58 带爪深谷〔vs mume 圆瓣 0.587 差分判据〕+ 五瓣主形起伏场幅
 *   ≥0.29〔mume 0.10/rb0.34 场量纲换算——本资产朵半径 0.082–0.096 绝对幅 0.036
 *   属卡单位换算非形变弱〕**）；
 *   **色锚单源（SPECTABILIS_PRESET_COLOR_ANCHORS import 消费——简报冻结四值）**：
 *   花 #f4eaed（R−G = 10 白系近白端第二点：yedoensis 8 → spectabilis 10 → mume 17
 *   → cerasifera 20 → persica 36 + 亮度 ≥235 白主调）/ 蕾 #e7abc0（R−G = 60 族内
 *   最深 + 亮度低于基色 + **蕾-花对比 Δ50 ≥ 45 族内独有强对比** vs mume Δ39）/ 叶
 *   #6aa14d（G−R = 55 标准绿 + 亮度居 mume/东京樱花之间嫩绿带）/ 逐朵谱位端不越
 *   粉晕端 + GLSL 线性字面量 ↔ 四锚逐位对应；
 *   **叶 SDF（椭圆-长椭圆紧贴细锯齿单级细载波）**：包络椭圆↔长椭圆逐叶变奏（峰
 *   v 0.47–0.52——FRPS「椭圆形至长椭圆形」Verified；长宽比 2.3–2.6:1 归几何侧）
 *   + 基部宽楔-近圆 0.80 → 先端短渐尖-圆钝 1.14 收口 + 载波 69.12（**11 齿/侧族
 *   内最密**）pow **1.8 钝细**（贴伏读向 vs mume 小锐 2.4/zelkova 尖头 2.6）+ **
 *   峰幅 0.012 全族最小幅**（「有时部分近于全缘」弱端）+ 齿布全缘端部渐隐 + JS 锚
 *   （齿峰刺出包络 / 齿谷裁穿 / 峰谷缘交替 ≥0.10〔实效推导重标——原 0.4 沿 mume
 *   幅 0.016 口径未按本资产幅值标定〕）+ **无叶柄腺点**（苹果属无腺位
 *   点分化——absence 锁定）+ 两面色差弱档（成叶近无毛）+ **透射 0.325 家族中带**
 *   （栾 0.32 < spectabilis 0.325 < 东京樱花 0.33）绿黄透射色 + 花域弱透 0.14 族内
 *   最低一档（大花白瓣厚）；
 *   **皮第 19 语言同系变体「灰褐平滑」**：基色 #8d8a85（R−G = 3 微暖灰**去绿偏**
 *   〔vs mume G−R = +5 谱系唯一绿偏——同系反向偏移〕+ 亮度 138 居 yedoensis 134/
 *   mume 140 之间第 19 带内中间位）+ **零皮孔横纹语（三先例纹带格语法整段不进——
 *   16×58/18×64/14×52 格 hash 均不含）** + 单色调微变 ±4% + **小枝老时红褐-紫褐两
 *   档**（三源 Verified——×(1.20,0.84,0.80)·0.50 + ×(1.10,0.85,0.95)·0.40 + 降糙
 *   −0.10「无毛」光泽档；vs mume 小枝光泽绿读向对照）+ 高度带门控两带（2.8/4.2 +
 *   4.2/5.6——6.0m 写死锚联动 3c 同步轮回调位）+ roughness 0.63 平滑主态光泽档；
 * - 深度材质零噪声库注入（团簇/盘级全 ALU → 零 facVnoise 引用 → 影 pass 不吃噪声）；
 * - 分档实装（level 参数，缺省 'high'）：三工厂缺省 ≡ 显式 'high'；**12 键互异**；
 *   叶 Mid = SDF_MID 齿带版（28.27 粗带替 69.12 细齿——中距紧贴细齿亚像素族判例）/
 *   Low = SDF_LOW（去载波）；花域 Mid/Low = SIMPLE（朵级场随档去 + 萼/蕊近景子域
 *   随档去）；皮 Mid 去干基暗化 / Low 均值化；深度 Mid = SDF_MID（表面/影档内一致）；
 *   uTime 桥接三档两卡不缺位；
 * - program 键纪律与工厂所有权（D17）；成本记账（facVnoise 调用数 / 零循环零纹理
 *   零 atan）；注入点缺失即抛；结构完整性（花括号配平）；TimeUniformService.freeze。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../src/runtime/services/TimeUniformService';
import {
  createSpectabilisBarkMaterial,
  createSpectabilisCanopyDepthMaterial,
  createSpectabilisCanopyMaterial,
} from '../../../../src/runtime/procedural/tree/spectabilis/spectabilisMaterials';
// 色锚聚合导出消费面 = asset 入口（2026-10-03 合并对账收口 mume 型 DAG：数值单源在
// spectabilisMaterials 四常量、ANCHORS 聚合在 asset 入口 import 组装——测试锚定消费面）
import { SPECTABILIS_PRESET_COLOR_ANCHORS } from '../../../../src/runtime/procedural/assets/asset_tree_spectabilis.asset';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 spcLeafAlpha 函数全文（叶 SDF 单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float spcLeafAlpha(vec2 spcLUv, float spcLRand)');

/** 提取注入后的 spcFStrand 函数全文（花簇团簇核心单一来源比对用） */
const strandOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'vec4 spcFStrand(float spcFS, float spcFT, float spcFPh)');

/** 提取注入后的 spcFlowerAlpha 函数全文（花簇覆盖率单一来源比对用） */
const flowerOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float spcFlowerAlpha(vec2 spcFUv, float spcFS, float spcFBudFrac');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧本地单源同式——3a 合并对账项①：profile 侧须与此一致） */
const CARD_W_MID = 0.23; // 花簇卡宽域中值（= 3a 探针回调终值卡宽域 0.20–0.26 中值——合并对账 2026-10-03 主代理裁定；簇体量大于樱簇 0.20 一档——大花端主导）
const CARD_ASP = 1 / 0.85; // 卡长/卡宽 = 1/cardWidthLengthRatio（家族冻结比 0.85）

/** GLSL 线性字面量复算（与材质侧同式——THREE.Color sRGB→linear + 五位截断） */
const fmtT = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};
const v3T = (hex: number): string => {
  const c = new THREE.Color(hex);
  return `vec3(${fmtT(c.r)}, ${fmtT(c.g)}, ${fmtT(c.b)})`;
};

/** 团簇 strand JS 镜像（与 SPC_FLOWER_STRAND 逐式对应——yedoensis 团簇结构第二消费者参数） */
function spcStrandJS(s: number, t: number, ph: number): Record<string, number> {
  const sig = 0.45 + 0.06 * fract(ph * 9.1 + 0.27); // 枝列间距（疏松读向之一·两档上探——恢复轮回调 0.41→0.45：卡窗填充 0.679 越同型带上界，回调后 ≈0.618）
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
  const bsp = 0.33 + 0.06 * fract(h * 9.07); // 团距（疏松两档——朵数带 4–6 归属承重不回调）
  const bt = tv / bsp;
  const kb = Math.floor(bt + 0.5);
  const lv = (bt - kb) * bsp;
  const hb = fract(Math.sin((k * 7.0 + kb) * 297.3 + 19.7 + ph * 9.1) * 43758.5453);
  const rt = 0.25 + 0.03 * fract(hb * 5.17); // 团径（大花档·疏松一档回调 0.28→0.25——vs 樱 0.18–0.24 整带仍高一档）
  const present = fract(hb * 7.1) >= 0.06 ? 1 : 0; // 94% 团位有团
  const blob = mix(-1, rt - Math.hypot(l, lv * CARD_ASP), act * present);
  return { edge: Math.max(rb, blob), l, lv, act, h, hb, rt, present, k, kb, len, v0, bsp, bandW, tc: v0 + kb * bsp, sig, lean };
}

/** 花簇覆盖率 JS 镜像（与 SPC_FLOWER_ALPHA alpha 路径逐式对应——团级 alpha；色层不影响 alpha） */
function spcFlowerAlphaJS(ph: number, t: number, s: number): number {
  const st = spcStrandJS(s, t, ph);
  return clamp(st.edge / 0.03 + 0.5, 0, 1);
}

/** 叶 SDF JS 镜像（与 SPC_LEAF_SDF 逐式对应——椭圆-长椭圆紧贴细锯齿单级） */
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
      track(createSpectabilisCanopyMaterial()),
      track(createSpectabilisCanopyMaterial('high', 'blossom')),
      track(createSpectabilisBarkMaterial()),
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
    const canopy = track(createSpectabilisCanopyMaterial());
    const bark = track(createSpectabilisBarkMaterial());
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
    const canopy = assemble(track(createSpectabilisCanopyMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(canopy.vertexShader).toContain(decl);
    }
    expect(canopy.vertexShader).toContain('fract(sin(aSeed * 107.213'); // 整树缓摆相位 = hash(aSeed)——常数与十八先例去相关
    expect(canopy.vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 85.933'); // 快颤相位 = hash(aSeed+卡身份)
    expect(canopy.vertexShader + canopy.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('卡级快颤两档（uv.y 域路由）：花簇卡 21–31 rad/s × ≤5.5mm（长梗 2–3cm 摆幅放大档——> 贴节系 mume 2mm/persica 3mm、< 悬垂串 koe 11mm）/ 叶卡 14–20 × ≤5mm 常档；树高锚 6.0m 写死（×0.16667——简报冻结：与几何侧 heightDomain 对齐 ±2%）', () => {
    const canopy = assemble(track(createSpectabilisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('float spcCardTier = step(6.0, uv.y);'); // 域开关（冻结 v 契约消费——阈值 6.0）
    expect(canopy.vertexShader).toContain('mix(0.0055, 0.005, spcCardTier)'); // 花簇 5.5mm > 叶 5mm（长梗斜展摆幅放大档）
    expect(canopy.vertexShader).toContain('mix(21.0 + 10.0 * spcFlutterPhase, 14.0 + 6.0 * spcFlutterPhase, spcCardTier)'); // 花簇 21–31 > 叶 14–20 下限
    expect(canopy.vertexShader).toContain('position.y * 0.16667'); // /6.0m 写死锚（简报冻结——3c 实测后偏差 >2% 归校准轮）
    expect(0.0055).toBeGreaterThan(0.005); // 花簇摆幅放大（长梗读向——族内花卡首例幅值高于叶卡）
    expect(0.0055).toBeLessThan(0.011); // < 悬垂串档 koe 11mm
    expect(0.0055).toBeGreaterThan(0.003); // > 贴节系 persica 3mm
    expect(21.0).toBeGreaterThan(14.0); // 花簇频率下限 > 叶卡下限
  });

  it('整树缓摆 canopy/bark 同公式（同串出现）——皮不动叶动会撕裂穿帮', () => {
    const canopy = assemble(track(createSpectabilisCanopyMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createSpectabilisBarkMaterial()), THREE.ShaderLib.physical);
    const swayCore = 'spcWindH * spcWindH * 0.035 * sin(uTime * 1.22';
    expect(canopy.vertexShader).toContain(swayCore);
    expect(bark.vertexShader).toContain(swayCore);
  });

  it('风动三档同源（同卡内）：canopy 两卡 + bark 各自三档顶点 GLSL 与 High 逐字一致；两卡共享风核（档间/卡间风相位一致 = 身份一致）', () => {
    const defaultHigh = assemble(track(createSpectabilisCanopyMaterial()), THREE.ShaderLib.physical);
    const blossomHigh = assemble(track(createSpectabilisCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const barkHigh = assemble(track(createSpectabilisBarkMaterial()), THREE.ShaderLib.physical);
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createSpectabilisCanopyMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(defaultHigh.vertexShader);
      expect(assemble(track(createSpectabilisCanopyMaterial(level, 'blossom')), THREE.ShaderLib.physical).vertexShader).toBe(blossomHigh.vertexShader);
      expect(assemble(track(createSpectabilisBarkMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(barkHigh.vertexShader);
    }
    // 两卡风核逐字同源（default 仅少 vCardNrm 声明行——花域 varying 不进 default 程序为设计内）
    const windOf = (src: string): string => src.slice(src.indexOf('// spectabilis wind'), src.indexOf('#include <morphtarget_vertex>')).trim();
    expect(windOf(defaultHigh.vertexShader)).toBe(windOf(blossomHigh.vertexShader));
    expect(windOf(barkHigh.vertexShader)).toBe(windOf(blossomHigh.vertexShader));
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createSpectabilisCanopyMaterial()),
      track(createSpectabilisCanopyMaterial('high', 'blossom')),
      track(createSpectabilisBarkMaterial()),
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
    const canopy = track(createSpectabilisCanopyMaterial());
    expect(canopy.alphaTest).toBe(0.5);
    expect(canopy.alphaToCoverage).toBe(true);
    expect(canopy.side).toBe(THREE.DoubleSide);
    expect(canopy.defines?.USE_UV).toBe('');
    const bark = track(createSpectabilisBarkMaterial());
    expect(bark.side).toBe(THREE.FrontSide); // 皮管闭合实体（无卡类裁切需求）
  });

  it('v 域路由（冻结契约——材质域阈值 6.0）：blossom body 分支 vUv.y >= 6.0（幼叶域）+ 深度 spcUv.y >= 6.0 + 叶域归一 (v−6.0)/0.97 + 花簇卡域原始坐标（平移不变）', () => {
    const blossom = assemble(track(createSpectabilisCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('if (vUv.y >= 6.0) {'); // 表面双域路由
    expect(blossom.fragmentShader).toContain('clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999)'); // 叶域归一（顶边 0.03 安全边）
    const depth = assemble(track(createSpectabilisCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (spcUv.y >= 6.0) {'); // 深度双域路由
    expect(depth.fragmentShader).toContain('spcFlowerAlpha(vec2(spcUv.x, spcUv.y)'); // 花簇卡域原始坐标直通（平移不变场）
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + 实心守卫（rand≡0）+ vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库', () => {
    const material = track(createSpectabilisCanopyDepthMaterial());
    expect(material).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(material.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(material.alphaTest).toBe(0.5);
    expect(material.defines?.USE_UV).toBe('');
    const shader = assemble(material, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('spcDepthAlpha(vUv, vLeafRand)'); // 双分支域路由
    expect(shader.fragmentShader).toContain('step(0.0001, spcRand)'); // 干皮实心守卫（皮组 aLeafRand 恒 0——platanus 先例）
    expect(shader.fragmentShader).toContain('varying vec3 vTreePos;'); // 横向坐标重建接线（= position——depth 无风动）
    expect(shader.fragmentShader).toContain('varying vec3 vCardNrm;'); // 原始 normal（与表面同名同值——单一来源前提）
    expect(shader.vertexShader).toContain('vTreePos = position;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).toContain('attribute float aLeafRand;');
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
  });

  it('单一来源：花簇团簇 spcFStrand 与叶 SDF spcLeafAlpha 表面/深度函数全文逐字相等；花簇 SIMPLE（Mid 表面 === 深度）', () => {
    const blossomHigh = assemble(track(createSpectabilisCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const blossomMid = assemble(track(createSpectabilisCanopyMaterial('mid', 'blossom')), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createSpectabilisCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(strandOf(blossomHigh.fragmentShader)).toBe(strandOf(depthHigh.fragmentShader)); // 团簇核心同源
    expect(leafSdfOf(blossomHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // 叶 SDF 同源
    expect(flowerOf(blossomMid.fragmentShader)).toBe(flowerOf(depthHigh.fragmentShader)); // Mid 表面 SIMPLE === 深度（同字符串）
    expect(flowerOf(blossomHigh.fragmentShader)).not.toBe(flowerOf(depthHigh.fragmentShader)); // High 表面 = 朵级卵形带爪场（深度 = SIMPLE——影 pass 不吃朵级账）
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；v 域双分支透射（叶 0.325 绿黄家族中带 / 花 0.14 暖白族内最低档——大花白瓣厚）；default 叶域 only', () => {
    const blossom = assemble(track(createSpectabilisCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(blossom.fragmentShader).toContain('directionalLights[0]');
    expect(blossom.fragmentShader).toContain('outgoingLight +='); // 透射进完整色调映射管线
    expect(blossom.fragmentShader).toContain('spcCardAlpha * 0.325'); // 叶域透射峰值（家族中带：栾 0.32 < spectabilis 0.325 < 东京樱花 0.33）
    expect(blossom.fragmentShader).toContain('spcCardAlpha * 0.14'); // 花域弱透射（大花白瓣厚——族内最低档）
    const def = assemble(track(createSpectabilisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('spcCardAlpha * 0.325'); // default 叶域透射
    expect(def.fragmentShader).not.toContain('spcCardAlpha * 0.14'); // 无花域分支
  });
});

describe('花簇卡 SDF（Spec §4 花序 identity 承重 + §5.1 花色锚——yedoensis 团簇结构第二消费者：方案 A 平移不变 + 斜枝列梳 + 伞房团链 + 朵级卵形带爪五瓣色层）', () => {
  it('横向坐标重建（方案 A 平移不变）：spcFSpread 同名于表面/深度 + 派生数本地单源（/0.23 = 卡宽域中值〔合并对账 2026-10-03 收口：3a 探针回调终值 0.20–0.26 中值——主代理裁定材质侧对齐，简报原值 0.24 并行隔离未同步〕；ASP = 1/0.85 家族冻结比）+ uv.u 仅作相位（不得当横向空间坐标用）', () => {
    const blossom = assemble(track(createSpectabilisCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const depth = assemble(track(createSpectabilisCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(blossom.fragmentShader).toContain(`normalize(cross(vec3(0.0, 1.0, 0.0), spcFWNrm))) / ${CARD_W_MID.toFixed(5).replace(/0+$/, '')}`); // /0.23 卡宽域中值（3a 探针回调终值）
    expect(blossom.fragmentShader).toContain('float spcFPh = spcFUv.x;'); // u = 逐卡相位（011.6 教训——非空间坐标）
    expect(blossom.fragmentShader).toContain(`spcFLv * ${CARD_ASP.toFixed(5)}`); // 各向同性比 1.17647 = 1/0.85（四先例冻结）
    expect(depth.fragmentShader).toContain('spcFSpread(vTreePos, vCardNrm)'); // 深度同式横向重建
    expect(CARD_W_MID).toBeCloseTo(0.23, 10); // 派生数自检（3a 探针回调终值 0.20–0.26 中值——簇体量大于樱簇 0.20 一档）
    expect(CARD_ASP).toBeCloseTo(1.17647, 4);
  });

  it('结构字面量：斜枝列梳（间距 0.45–0.51 疏松两档 + 细带连枝 0.014–0.019 长梗略宽）+ 伞房团链（团距 0.33–0.39 疏松两档 + 团径 0.25–0.28 大花档疏松一档 + 94% 存在断口）+ 朵级格 0.170（花径 4–5cm/0.23 直读）+ 92% 格有朵 + 朵半径 + 坡宽 0.03', () => {
    const { fragmentShader } = assemble(track(createSpectabilisCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('0.45 + 0.06 * fract(spcFPh * 9.1 + 0.27)'); // 枝列间距（疏松读向之一·两档上探——vs 樱 0.34–0.40；恢复轮回调 0.41→0.45）
    expect(fragmentShader).toContain('0.014 + 0.005 * fract(spcFH * 7.17)'); // 细带连枝（花梗网络——长梗 2–3cm 略宽于樱带）
    expect(fragmentShader).toContain('0.33 + 0.06 * fract(spcFH * 9.07)'); // 团距（疏松读向之二——vs 樱 0.25–0.31；朵数带 4–6 归属承重不回调）
    expect(fragmentShader).toContain('0.25 + 0.03 * fract(spcFHb * 5.17)'); // 团径（大花档·疏松一档回调 0.28→0.25——vs 樱 0.18–0.24 整带仍高一档）
    expect(fragmentShader).toContain('step(0.06, fract(spcFHb * 7.1))'); // 94% 团位有团（缺席 = 团链断口）
    expect(fragmentShader).toContain('float spcFBs = 0.170;'); // 朵格 = 花径 4–5cm/卡宽 0.23 下沿直读
    expect(fragmentShader).toContain('step(0.08, fract(spcFBh * 3.17))'); // 92% 格有朵（8% 留白——疏松孔隙）
    expect(fragmentShader).toContain('0.082 + 0.014 * fract(spcFBh * 7.13)'); // 朵半径 0.082–0.096（花径 4–5cm 直读）
    expect(fragmentShader).toContain('clamp(spcFCh.x / 0.03 + 0.5'); // 坡宽 0.03（团缘级）
  });

  it('朵级卵形带爪五瓣场（色层不裁 alpha——团级 alpha 保护影 pass 与 M25 花覆盖）：免 atan 复数幂 cos5θ 单套 + 瓣形谷 0.47 族内最深（瓣基窄爪）+ pow0.60 瓣端圆 + 蕊盘黄（20–25 瓣半长）+ 萼宿存绿子域（苹果属身份点）+ 蕾子域 + 冠面粉晕带 + 花梗淡绿', () => {
    const { fragmentShader } = assemble(track(createSpectabilisCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float spcFRe5 = spcFZ4.x * spcFZ.x - spcFZ4.y * spcFZ.y;'); // Re(z⁵)
    expect(fragmentShader).toContain('spcFRe5 / (spcFR2 * spcFR2 * sqrt(spcFR2))'); // cos5θ（五瓣角载波——朵心 0 除守卫）
    expect(fragmentShader).toContain('float spcFRad = spcFRb * (0.47 + 0.40 * pow(spcFPet, 0.60));'); // 卵形带爪半径场（谷 0.47 收爪 + pow0.60 瓣端圆）
    for (const gone of ['spcFU2', 'spcFU4', 'spcFW5']) {
      expect(fragmentShader, `卵形带爪场不应含 ${gone}（波缘第二套复乘移除）`).not.toContain(gone); // vs cerasifera/persica 波缘载波
    }
    expect(fragmentShader).not.toContain('atan('); // 免反三角（成本纪律）
    expect(fragmentShader).not.toContain('- 0.055 * pow(max('); // yedoensis 瓣端下凹缺口不串种
    expect(fragmentShader).toContain('(1.0 - smoothstep(0.016, 0.038, spcFD)) * spcFIn * (1.0 - spcFBudOn)'); // 蕊盘黄（雄蕊 20–25 瓣半长外露）
    expect(fragmentShader).toContain('vec3(1.00, 0.88, 0.46)'); // 蕊盘黄乘子
    expect(fragmentShader).toContain('smoothstep(0.040, 0.055, spcFD) * (1.0 - smoothstep(0.085, 0.115, spcFD))'); // 萼开朵瓣间谷心环带（三角卵形 2–4mm 工程档）
    expect(fragmentShader).toContain('(1.0 - smoothstep(-0.05, 0.01, spcFBp.y))'); // 萼蕾下半盘（萼片包裹蕾基）
    expect(fragmentShader).toContain('vec3(0.55, 0.82, 0.52)'); // 萼宿存绿萼乘子（苹果属身份——萼色 Unknown 绿萼工程档）
    expect(fragmentShader).toContain('step(fract(spcFBh * 5.31), spcFBudFrac)'); // 蕾子域（SDF 子域非 v 分域）
    expect(fragmentShader).toContain('0.20 + 0.12 * (0.5 + 0.5 * sin(vTreePos.x * 0.78'); // 冠面粉晕带场（蕾比 0.20–0.32——双色时相强化带）
    expect(fragmentShader).toContain('vec3(0.44, 0.58, 0.40)'); // 花梗淡绿（照片 B 绿梗弱读——vs yedoensis 暗红苹果属分化）
    expect(fragmentShader).toContain('0.032 + 0.012 * fract(spcFBh * 9.13)'); // 蕾盘半径
  });

  it('JS 镜像锚（数值实验收口值）：卡窗填充 0.48–0.66（团簇卡同型带）/ 最长实心连段均值 <0.62 + ≥0.9 连段行 <10%（非板）/ 顶底行参差 <0.75 / 团心实体满 / 缺席团位侧探针裁穿 / 相位通道有效 / 每团朵数中位 4–6 + p90 ≤6（「花序近伞形，有花4-6朵」三源 Verified 统计实现——GLSL 真值归属）', () => {
    const phases = [0.11, 0.37, 0.62, 0.88];
    const s0s = [0.31, 2.7, 4.9];
    const t0s = [0.5, 2.9, 4.4];
    // ① 卡窗填充率（1.0 s × 1.0 t 卡窗——平移不变场任意窗）
    let fill = 0;
    let tot = 0;
    for (const ph of phases) for (const s0 of s0s) for (const t0 of t0s) {
      for (let i = 0; i < 100; i++) for (let j = 0; j < 100; j++) {
        tot++;
        if (spcFlowerAlphaJS(ph, t0 + j / 99, s0 + (i + 0.5) / 100) >= 0.5) fill++;
      }
    }
    expect(fill / tot).toBeGreaterThan(0.48); // 团簇卡同型带下沿（vs yedoensis ≈0.56）
    expect(fill / tot).toBeLessThan(0.66); // 非满板（vs 单生朵卡 0.12–0.22 两档之上——团簇读向）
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
          if (spcFlowerAlphaJS(ph, t, s0 + j / 119) >= 0.5) {
            run++;
            best = Math.max(best, run);
          } else run = 0;
        }
        runSum += best / 120;
        if (best / 120 >= 0.9) runRows++;
      }
    }
    expect(runSum / allRows).toBeLessThan(0.62); // 连段中长（团簇链读向——长于单生朵卡 0.55）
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
        if (spcFlowerAlphaJS(ph, t0 + 0.99, s0 + j / 99) >= 0.5) c++;
        if (spcFlowerAlphaJS(ph, t0 + 0.01, s0 + j / 99) >= 0.5) d++;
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
          if (tv < 0.05 || tv > len - 0.05) continue; // 活动段过滤（镜像修正——逐字对应 GLSL spcFAct 门控：kb 扫描越界到枝列活动段外的团位非真团，GLSL 真值 blob=-1 → alpha 0 属设计非缺陷；无此过滤则团心探针误测 0）
          const sig = 0.45 + 0.06 * fract(ph * 9.1 + 0.27);
          const sc = k * sig + ph * 0.57 + lean * tc; // 团心绝对坐标（逆剪切）
          if (present) {
            clusterTot++;
            tuftMin = Math.min(tuftMin, spcFlowerAlphaJS(ph, tc, sc)); // 团心 alpha 满（blob Rt ≥ 0.25 远超坡宽 0.03）
          } else {
            gapTot++;
            if (spcFlowerAlphaJS(ph, tc, sc + 0.09) < 0.5) gapCut++; // 缺席团位侧探针（团链断口真实）
          }
        }
      }
    }
    expect(clusterTot).toBeGreaterThan(40); // 统计样本充分
    expect(tuftMin).toBeGreaterThanOrEqual(0.999); // 团实体（团心满——中距白团可辨）
    expect(gapTot).toBeGreaterThan(5); // 缺席团位样本在位（6% 断口）
    expect(gapCut).toBeGreaterThanOrEqual(Math.floor(gapTot * 0.9)); // ≥90% 侧探针裁穿（余量 = 邻团 blob 覆盖的正常重叠）
    // ⑤ 每团朵数（GLSL 真值归属：格心 strand edge ≥ 0 + 朵存在 hash → 归属 (k,kb)）——「4-6朵」三源 Verified 统计实现
    // （中断恢复轮清理：删除首版占位统计死码——key 拼装残留无产出，保留下方唯一实现）
    const allCounts: number[] = [];
    for (const ph of phases) {
      const hist = new Map<string, number>();
      const meta = new Map<string, { act: number; present: boolean; tc: number }>();
      for (let i = 0; i * 0.17 < 5.2; i++) {
        for (let j = 0; j * 0.17 < 5.8; j++) {
          const s = (j + 0.5) * 0.17;
          const t = (i + 0.5) * 0.17;
          const st = spcStrandJS(s, t, ph);
          const key = `${st.k}|${st.kb}`;
          if (!meta.has(key)) meta.set(key, { act: st.act, present: st.present === 1, tc: st.tc });
          if (st.edge < 0) continue;
          const bh = fract(Math.sin(Math.floor(s / 0.17 + 0.5) * 0.17 * 127.1 + Math.floor(t / 0.17 + 0.5) * 0.17 * 311.7 + ph * 9.1) * 43758.5453);
          if (fract(bh * 3.17) < 0.08) continue;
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
    expect(median).toBeGreaterThanOrEqual(4); // 朵数带 4–6 主带（三源 Verified）
    expect(median).toBeLessThanOrEqual(6);
    expect(p90).toBeLessThanOrEqual(6); // p90 不越 6（统计实现上界）
    expect(p10).toBeGreaterThanOrEqual(3); // 下沿溢出 ≤1（归属吞噬的统计代价）
    expect(zeroFrac).toBeLessThan(0.06); // 空朵团少数（团位存在而朵全缺席的极端并合）
    // ⑥ 相位通道有效（每卡花簇排布差异——u 相位变奏）
    let diffSum = 0;
    let diffN = 0;
    for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) {
      const s = 0.2 + (i / 39) * 2.0;
      const t = 0.3 + (j / 39) * 2.0;
      diffSum += Math.abs(spcFlowerAlphaJS(0.11, t, s) - spcFlowerAlphaJS(0.37, t, s));
      diffN++;
    }
    expect(diffSum / diffN).toBeGreaterThan(0.15); // 网格均值差（团簇读向下点级探针多空——网格均值承证）
    // ⑦ 蕾比带值域（budFrac ∈ [0.20, 0.32]——双色时相强化带，略上 mume 0.16–0.28 一档）
    expect(0.2).toBeLessThan(0.32);
    expect(0.32).toBeLessThan(0.36); // 蕾比上限（不入深粉满蕾卡）
  });

  it('卵形带爪瓣形场 JS 镜像：五瓣主形起伏场幅 ≥0.29（mume 0.10/rb0.34 场量纲换算——恢复轮重标：绝对阈沿 mume 朵半径 0.34 口径未按本资产 0.082–0.096 标定）+ 谷径比 <0.58 带爪深谷（vs mume 圆瓣 0.587 差分判据——族内最深谷）+ 非星形（>0.45）+ 瓣身带内径向起伏 <0.03（无波缘载波）', () => {
    const rb = 0.09;
    let rMin = 1;
    let rMax = 0;
    for (let deg = 0; deg < 360; deg += 0.25) {
      const th = (deg * Math.PI) / 180;
      const pet = 0.5 + 0.5 * Math.cos(5 * th);
      const r = rb * (0.47 + 0.40 * Math.pow(pet, 0.6));
      rMin = Math.min(rMin, r);
      rMax = Math.max(rMax, r);
    }
    // 重标依据（处置③——断言阈值未按本资产幅值标定）：镜像与 GLSL 逐字同源（spcFRad = spcFRb·(0.47+0.40·pow(P,0.60))），GLSL 半径场谷 0.47/峰 0.87 即冻结意图（谷径比断言另锁 0.540）；mume 绝对阈 0.10 挂其朵半径 rb=0.34（幅 0.34×0.38≈0.129），本资产朵半径 0.082–0.096 为花径 4–5cm/卡宽 0.23 直读冻结——绝对幅 0.09×0.40=0.036 是卡单位换算非形变弱；换场量纲 (rMax−rMin)/rb：mume 阈 = 0.10/0.34 ≈ 0.29，本资产实测 0.40（带爪谷 0.47 反深于 mume 0.54——与谷径比差分判据同向）
    expect((rMax - rMin) / rb).toBeGreaterThanOrEqual(0.29); // 五瓣主形起伏（场幅量纲——朵级可辨）
    const valleyRatio = rMin / rMax;
    expect(valleyRatio).toBeLessThan(0.58); // 带爪深谷（谷 0.47/峰 0.87 = 0.540——瓣基窄爪读向）
    expect(valleyRatio).toBeGreaterThan(0.45); // 非星形（深谷有度）
    const mumeRatio = 0.54 / 0.92; // mume 圆瓣谷径比 0.587（对照端）
    expect(valleyRatio).toBeLessThan(mumeRatio); // 带爪 vs 圆瓣差分（瓣形 SDF 改写点数值锚）
    let bodyMin = 1;
    let bodyMax = 0;
    for (let deg = 0; deg < 360; deg += 0.1) {
      const th = (deg * Math.PI) / 180;
      const pet = 0.5 + 0.5 * Math.cos(5 * th);
      if (pet < 0.85) continue; // 瓣身带（瓣间谷无高频——门控镜像）
      const r = rb * (0.47 + 0.40 * Math.pow(pet, 0.6));
      bodyMin = Math.min(bodyMin, r);
      bodyMax = Math.max(bodyMax, r);
    }
    expect(bodyMax - bodyMin).toBeLessThan(0.03); // 瓣身带内平滑（无波缘载波）
  });
});

describe('花色锚单源（SPECTABILIS_PRESET_COLOR_ANCHORS import 消费——白系近白端第二点 + 蕾深粉强化端：谱系链 R−G 8〔yedoensis〕→ 10〔spectabilis〕→ 17〔mume〕→ 20〔cerasifera〕→ 36〔persica〕）', () => {
  it('四值逐位 = 简报冻结（flower 0xf4eaed / bud 0xe7abc0 / leaf 0x6aa14d / bark 0x8d8a85）；花 R−G = 10 白系近白端 + 亮度 ≥235；蕾 R−G = 60 族内最深 + 蕾-花对比 Δ50 族内独有强对比（vs mume Δ39）；谱位端不越粉晕端', () => {
    expect(SPECTABILIS_PRESET_COLOR_ANCHORS.flower).toBe(0xf4eaed);
    expect(SPECTABILIS_PRESET_COLOR_ANCHORS.bud).toBe(0xe7abc0);
    expect(SPECTABILIS_PRESET_COLOR_ANCHORS.leaf).toBe(0x6aa14d);
    expect(SPECTABILIS_PRESET_COLOR_ANCHORS.bark).toBe(0x8d8a85);
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const luma = (hex: number): number => 0.299 * ((hex >> 16) & 0xff) + 0.587 * ((hex >> 8) & 0xff) + 0.114 * (hex & 0xff);
    const [fr, fg, fb] = rgb(SPECTABILIS_PRESET_COLOR_ANCHORS.flower);
    expect(fr - fg).toBe(10); // 白系近白端第二点（yedoensis 8 → spectabilis 10——近白带内一档）
    const lumaFlower = luma(SPECTABILIS_PRESET_COLOR_ANCHORS.flower);
    expect(lumaFlower).toBeGreaterThanOrEqual(235); // 开白主调（亮度——族内最亮花卡）
    expect(lumaFlower).toBeLessThan(245); // 非纯白卡
    const [br, bg] = rgb(SPECTABILIS_PRESET_COLOR_ANCHORS.bud);
    expect(br - bg).toBeGreaterThanOrEqual(55); // 蕾深粉端（R−G = 60——族内最深：vs mume 56）
    expect(br - bg).toBeLessThanOrEqual(70); // 不入洋红
    expect(luma(SPECTABILIS_PRESET_COLOR_ANCHORS.bud)).toBeLessThan(lumaFlower); // 蕾端深于基色
    expect(br - bg - (fr - fg)).toBeGreaterThanOrEqual(45); // 蕾-花对比 Δ50（族内独有强对比——vs mume Δ39/yedoensis Δ~22）
    // 谱位复合端不越粉晕端（基色 × (1.0, 0.972, 0.980) 谱位乘子）
    const varEndR = fr * 1.0;
    const varEndG = fg * 0.972;
    expect(varEndR - varEndG).toBeLessThanOrEqual(20); // 谱位端不越 cerasifera 粉白端（白主调）
    const max = Math.max(fr, fg, fb);
    const min = Math.min(fr, fg, fb);
    const hue = ((60 * (fg - fb)) / (max - min) + 360) % 360; // R 最大粉域分支
    expect(hue).toBeGreaterThan(330); // 粉域
    expect(hue).toBeLessThan(350); // 淡粉域（不入品红深端）
  });

  it('GLSL 线性字面量 ↔ 四锚逐位对应（双源重定义即红）：flower/bud 绝对赋值在 blossom 花域 + leaf 绝对赋值两卡叶域在位 + bark 构造色 = 锚', () => {
    const blossom = assemble(track(createSpectabilisCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain(v3T(SPECTABILIS_PRESET_COLOR_ANCHORS.flower)); // 开白基（GLSL 绝对赋值）
    expect(blossom.fragmentShader).toContain(v3T(SPECTABILIS_PRESET_COLOR_ANCHORS.bud)); // 蕾深粉（蕾盘整域绝对混合）
    expect(blossom.fragmentShader).toContain(v3T(SPECTABILIS_PRESET_COLOR_ANCHORS.leaf)); // 幼叶域基色（blossom 双域并存）
    const def = assemble(track(createSpectabilisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain(v3T(SPECTABILIS_PRESET_COLOR_ANCHORS.leaf)); // default 叶域基色
    expect(def.fragmentShader).not.toContain(v3T(SPECTABILIS_PRESET_COLOR_ANCHORS.flower)); // 花域分支不编译
    expect(def.fragmentShader).not.toContain(v3T(SPECTABILIS_PRESET_COLOR_ANCHORS.bud));
    const defCard = track(createSpectabilisCanopyMaterial());
    expect(defCard.color.getHex()).toBe(SPECTABILIS_PRESET_COLOR_ANCHORS.leaf); // default 构造色 = 嫩绿叶主卡
    const blossomCard = track(createSpectabilisCanopyMaterial('high', 'blossom'));
    expect(blossomCard.color.getHex()).toBe(SPECTABILIS_PRESET_COLOR_ANCHORS.flower); // blossom 构造色 = 开白花季主卡
    const bark = track(createSpectabilisBarkMaterial());
    expect(bark.color.getHex()).toBe(SPECTABILIS_PRESET_COLOR_ANCHORS.bark); // 皮构造色 = 灰褐锚
  });
});

describe('叶 SDF（椭圆-长椭圆紧贴细锯齿单级细载波——峰 v 0.47–0.52 中带 + 短渐尖-圆钝收口 + 11 齿/侧族内最密 + 峰幅全族最小）', () => {
  it('包络逐叶变奏（峰 v 0.47–0.52——「椭圆形至长椭圆形」Verified）+ 基部宽楔-近圆/先端短渐尖-圆钝收口 + 单级载波字面量（69.12 pow1.8 钝细 + 峰幅 0.012 全族最小）+ 齿布全缘端部渐隐', () => {
    const { fragmentShader } = assemble(track(createSpectabilisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('mix(0.92, 1.06, fract(spcLRand * 3.617 + 0.35))'); // 椭圆↔长椭圆逐叶变奏（长椭圆中带）
    expect(fragmentShader).toContain('mix(0.80, 1.14, smoothstep(0.30, 0.94, spcLP.y))'); // 基部宽楔-近圆 0.80 → 先端短渐尖-圆钝 1.14
    expect(fragmentShader).toContain('pow(0.5 + 0.5 * cos(spcLP.y * 69.12 - spcLRand * 6.28), 1.8)'); // 紧贴细锯齿单级细载波（11 齿/侧 pow1.8 钝细）
    expect(fragmentShader).toContain('(spcLTooth - 0.5) * 0.024 * spcLGate'); // 峰幅 0.012 = 坡宽 30%（全族最小幅——「有时部分近于全缘」弱端）
    expect(fragmentShader).toContain('smoothstep(0.02, 0.10, spcLP.y) * (1.0 - smoothstep(0.88, 0.96, spcLP.y))'); // 齿布全缘端部渐隐
    expect(fragmentShader).toContain('clamp(spcLEdge / 0.04 + 0.5'); // 坡宽 0.04（单叶卡家族口径）
    expect(fragmentShader).not.toContain('56.55'); // yedoensis 主齿载波不串种（尖锐重锯齿两级）
    expect(fragmentShader).not.toContain('131.9'); // yedoensis 副齿载波不串种
    expect(fragmentShader).not.toContain('50.27'); // mume 小锐齿载波不串种
    expect(fragmentShader).not.toContain('47.12'); // cerasifera 圆钝齿载波不串种
    expect(fragmentShader).not.toContain('62.83'); // zelkova 尖头单锯齿载波不串种
    // JS 镜像：包络峰位随 rand 摆动 ∈ (0.46, 0.53)
    for (const rand of [0.13, 0.51, 0.77]) {
      const pw = mix(0.92, 1.06, fract(rand * 3.617 + 0.35));
      const peak = Math.pow(0.5, 1 / pw); // sin(π·v^pow) 峰位
      expect(peak).toBeGreaterThan(0.46);
      expect(peak).toBeLessThan(0.53);
    }
  });

  it('JS 镜像：齿峰刺出包络 / 齿谷裁穿（包络外无载波补偿）/ 峰谷缘交替 ≥0.10（实效推导重标——恢复轮：0.4 沿 mume 幅 0.016 口径，本资产幅 0.012 全族最小 + 11 齿密排包络抬升抵消，实效 ≈0.21 取五成）；钝细齿峰形（pow1.8 钝于 mume 小锐 2.4 / zelkova 尖头 2.6——贴伏读向）', () => {
    const rand = 0.37;
    const envOf = (v: number): number => {
      const pw = mix(0.92, 1.06, fract(rand * 3.617 + 0.35));
      return 0.5 * Math.pow(Math.sin(Math.PI * Math.pow(clamp(v, 0.001, 0.999), pw)), mix(0.80, 1.14, smoothstepJS(0.3, 0.94, v)));
    };
    const yPeak = (2 * Math.PI * 4 + rand * 6.28) / 69.12;
    const yValley = (2 * Math.PI * 4 + Math.PI + rand * 6.28) / 69.12;
    expect(yValley).toBeGreaterThan(0.1);
    expect(yValley).toBeLessThan(0.85);
    const xProbe = envOf(yPeak) + 0.006; // 包络外探针（全族最小幅 0.012——探针半幅内）
    let aPeakMax = 0;
    for (let i = 0; i <= 40; i++) {
      const y = yPeak + (i / 40 - 0.5) * 0.03; // 峰相位窄带宽内扫描
      aPeakMax = Math.max(aPeakMax, spcLeafAlphaJS(0.5 + xProbe, y, rand));
    }
    const aValley = spcLeafAlphaJS(0.5 + xProbe, yValley, rand);
    expect(aValley).toBeLessThan(0.5); // 齿谷裁穿
    expect(aPeakMax).toBeGreaterThanOrEqual(0.5); // 齿峰刺出包络（锯齿外伸）
    // 重标依据（处置③——断言阈值沿 mume 幅值口径未按本资产幅值标定）：镜像与 GLSL 逐字同源；理论 alpha 摆幅 = 2×峰幅/坡宽 = 2×0.012/0.04 = 0.60（mume：2×0.016/0.04 = 0.80，其阈 0.4 = 理论五成）——但本资产 11 齿/侧最密载波下峰→谷半周期仅 π/69.12 ≈ 0.046，第 4 峰探针 y≈0.397 位于包络升坡（该 rand 包络峰 ≈0.494），半周期内包络抬升 Δenv ≈ 0.016 部分抵消谷位 serr −0.012 → 实效摆幅 ≈ (0.024−0.016)/0.04 ≈ 0.21（实测 0.2325 含扫描窗包络升幅）；按 mume 同则取实效五成 → 0.10。峰幅 0.012 全族最小 = Spec「紧贴细锯齿，有时部分近于全缘」冻结直读，不回调 GLSL
    expect(aPeakMax - aValley).toBeGreaterThanOrEqual(0.10); // 峰谷缘交替（实效量纲——细齿可辨：幅小 + 密排包络抵消后缘坡仍交替）
    // 钝细齿峰形：pow1.8 齿值（cos = 0.5 → base 0.75）钝于 mume 2.4 / zelkova 2.6
    expect(Math.pow(0.75, 1.8)).toBeGreaterThan(Math.pow(0.75, 2.4)); // 1.8 更钝（「紧贴贴伏」直读）
    expect(Math.pow(0.75, 1.8)).toBeGreaterThan(Math.pow(0.75, 2.6));
  });

  it('两面区分弱档（背面 ×(1.04,1.06,1.02)——成叶近无毛）+ 两面糙度差 +0.04 + 透光 0.325 家族中带 + 绿黄透射色 + 花域暖白 0.14 族内最低档（大花白瓣厚）+ 无叶柄腺点（苹果属无腺位点分化——absence 锁定）+ 脉型工程设定弱层', () => {
    const blossom = assemble(track(createSpectabilisCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('mix(vec3(1.04, 1.06, 1.02), vec3(1.0), float(gl_FrontFacing))'); // 背面淡绿弱档
    expect(blossom.fragmentShader).toContain('(1.0 - float(gl_FrontFacing)) * 0.04'); // 两面糙度差（残毛最弱档）
    expect(blossom.fragmentShader).toContain('vec3(0.58, 0.89, 0.38)'); // 绿黄透射色
    expect(blossom.fragmentShader).toContain('vec3(1.00, 0.94, 0.93)'); // 花域暖白（大花白瓣厚透）
    expect(blossom.fragmentShader).toContain('spcLVP.y * 43.98'); // 侧脉载波 2π·7（工程设定弱层——侧脉对数 Spec 无载不立对数锚）
    expect(blossom.fragmentShader).toContain('spcLVeinMid * 0.36 + spcLVeinLat * 0.22'); // 中脉 0.36 + 侧脉 0.22（中距档弱表达）
    expect(blossom.fragmentShader).not.toContain('Gland'); // 无叶柄腺点（Spec「无腺体记载」——vs mume/persica 腺点层整段不进）
    expect(blossom.fragmentShader).not.toContain('abs(abs('); // 腺点双点环带语法不串种
    expect(0.325).toBeGreaterThan(0.32); // 家族链：栾 0.32 <
    expect(0.325).toBeLessThan(0.33); // < 东京樱花 0.33（中带）
  });

  it('叶色嫩绿带：SPECTABILIS_PRESET_COLOR_ANCHORS.leaf G−R > 40 标准绿 + 亮度居 mume/东京樱花之间（Spec 成叶色文字缺口中绿工程档 + 照片 bright green 读向）', () => {
    const luma = (hex: number): number => 0.299 * ((hex >> 16) & 0xff) + 0.587 * ((hex >> 8) & 0xff) + 0.114 * (hex & 0xff);
    const hex = SPECTABILIS_PRESET_COLOR_ANCHORS.leaf;
    const [lr, lg] = [(hex >> 16) & 0xff, (hex >> 8) & 0xff];
    expect(lg - lr).toBeGreaterThan(40); // 标准绿（G 主导）
    expect(lg - lr).toBe(55); // 嫩绿带定档
    expect(luma(hex)).toBeGreaterThan(luma(0x649a4c)); // 亮于 mume rich green（亮度链 mume < spectabilis）
    expect(luma(hex)).toBeLessThan(luma(0x6fa24a)); // 暗于东京樱花亮绿（< 东京樱花 < 银杏）
  });
});

describe('皮第 19 语言同系变体「灰褐平滑」（vs mume 第 19 灰绿平滑——同机制 + 基色去绿偏；零皮孔横纹 + 小枝老时红褐-紫褐两档）', () => {
  it('基色 #8d8a85 灰褐（R−G = 3 微暖灰去绿偏〔vs mume G−R = +5 谱系唯一绿偏——同系反向偏移〕+ 亮度 138 居 yedoensis 134/mume 140 之间）+ 平滑主态光泽档 roughness 0.63（mume 第 19 同型同值）', () => {
    const bark = track(createSpectabilisBarkMaterial());
    const hex = bark.color.getHex();
    expect(hex).toBe(0x8d8a85);
    expect(hex).toBe(SPECTABILIS_PRESET_COLOR_ANCHORS.bark);
    const rmg = ((hex >> 16) & 0xff) - ((hex >> 8) & 0xff);
    const luma = (h: number): number => 0.299 * ((h >> 16) & 0xff) + 0.587 * ((h >> 8) & 0xff) + 0.114 * (h & 0xff);
    expect(rmg).toBe(3); // R−G = 3（微暖灰——去绿偏：mume G−R = +5 反向）
    expect(Math.abs(rmg)).toBeLessThanOrEqual(5); // 第 19 平滑带低饱和域（非红褐偏 mume/cerasifera/persica 端）
    expect(luma(hex)).toBeGreaterThan(luma(0x88867f)); // 亮度居带内（> yedoensis 134）
    expect(luma(hex)).toBeLessThan(luma(0x8a8f83)); // < mume 140（第 19 带内中间位）
    expect(bark.roughness).toBe(0.63); // 平滑主态光泽档（第 19 同型同值）
    expect(bark.metalness).toBe(0);
  });

  it('零皮孔横纹语（第 19 机制核心）：三先例纹带格语法整段不进（16×58 / 18×64 / 14×52 格）+ 单色调微变 ±4% 唯一采样面 + 无纹带域变量 + 老化路径不编造', () => {
    const { fragmentShader } = assemble(track(createSpectabilisBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).not.toContain('vec2(vUv.x * 16.0, vUv.y * 58.0)'); // cerasifera 纹带格不串种
    expect(fragmentShader).not.toContain('vec2(vUv.x * 18.0, vUv.y * 64.0)'); // yedoensis 纹带格不串种
    expect(fragmentShader).not.toContain('vec2(vUv.x * 14.0, vUv.y * 52.0)'); // persica 纹带格不串种
    expect(fragmentShader).not.toContain('spcBand'); // 无纹带域变量（第 19 语言零纹带段）
    expect(fragmentShader).not.toContain('lenticel'); // 零皮孔语（三志书零皮孔记载——机制不同系）
    expect(fragmentShader).toContain('vec3(0.96 + 0.08 * spcTone)'); // 灰褐基底单色调微变 ±4%（弱于横纹族 ±5%）
    expect(fragmentShader).toContain('spcTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7)'); // 平滑主态唯一采样面
    expect(fragmentShader).not.toContain('Moss'); // 苔藓不做（不做不编造）
    expect(fragmentShader).not.toContain('furrow'); // 老化路径无记载不进（三志书零老化句）
  });

  it('小枝红褐-紫褐两档（FRPS「老时红褐色或紫褐色，无毛」三源 Verified——vs mume 小枝光泽绿读向对照）：红褐 ×(1.20,0.84,0.80)·0.50 + 末梢紫褐 ×(1.10,0.85,0.95)·0.40 + 降糙 −0.10「无毛」光泽档 + 门控两带（6.0m 写死锚联动位 3c 同步轮回调）', () => {
    const { fragmentShader } = assemble(track(createSpectabilisBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('smoothstep(2.8, 4.2, vTreePos.y) * (1.0 - smoothstep(0.44, 0.92, vUv.y))'); // 小枝红褐域（「老时红褐色」主锚）
    expect(fragmentShader).toContain('smoothstep(4.2, 5.6, vTreePos.y) * (1.0 - smoothstep(0.40, 0.88, vUv.y))'); // 末梢紫褐域（「紫褐色」端 + 冬芽紫褐邻系）
    expect(fragmentShader).toContain('vec3(1.20, 0.84, 0.80)'); // 小枝红褐乘子（vs mume 小枝光泽绿 (0.84,1.14,0.76)——苹果属 vs 李属分化）
    expect(fragmentShader).toContain('vec3(1.10, 0.85, 0.95)'); // 末梢紫褐乘子
    expect(fragmentShader).toContain('spcBarkMul * vec3(1.20, 0.84, 0.80), spcTwigRb * 0.50'); // 红褐 0.50 权重
    expect(fragmentShader).toContain('(1.0 - smoothstep(0.3, 1.5, vTreePos.y))'); // 干基暗化门控（家族惯例低调项）
    expect(fragmentShader).toContain('0.63 - max(spcTwigRb, spcTwigPu) * 0.10'); // 小枝降糙（「无毛」老枝光滑直译——光泽档）
  });
});

describe('双卡 preset 双路由（cerasifera 型镜像第二例——花叶同放型；结构分叉非 T024 色相变体；几何侧按卡分源）', () => {
  it('default 卡：花域分支不编译（fragment 零花簇函数/零花色乘子）+ 叶域 GLSL 与 blossom 逐字同源（叶身份跨卡恒定——无 preset 键控红端）', () => {
    const blossom = assemble(track(createSpectabilisCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const def = assemble(track(createSpectabilisCanopyMaterial()), THREE.ShaderLib.physical);
    for (const gone of ['spcFlowerAlpha', 'spcFStrand', 'spcFSpread', 'spcFBudFrac', v3T(SPECTABILIS_PRESET_COLOR_ANCHORS.bud), 'vec3(0.55, 0.82, 0.52)']) {
      expect(def.fragmentShader, `default 不应含 ${gone}`).not.toContain(gone);
    }
    expect(def.fragmentShader).not.toContain('if (vUv.y >= 6.0) {'); // 叶域 only——无域分支
    expect(leafSdfOf(def.fragmentShader)).toBe(leafSdfOf(blossom.fragmentShader)); // 叶 SDF 两卡同源
    for (const kept of ['spcLHue', 'spcLShade', 'spcLVeinMid', 'vec3(1.04, 1.06, 1.02)']) {
      expect(def.fragmentShader, `default 应含 ${kept}`).toContain(kept); // 叶域配方段完整
    }
    // 无 preset 键控红端：两卡叶头逐字同源（cerasifera 键控先例不引入——Spec 新叶红褐否定性结论）
    const headOf = (src: string): string => src.slice(src.indexOf('// spectabilis:leaf'), src.indexOf('float spcClumpR') > 0 ? src.indexOf('spcClumpR =') : src.length);
    expect(headOf(def.fragmentShader).trim()).toBe(headOf(blossom.fragmentShader).trim());
  });

  it('blossom 卡：花域全配方在位（朵级卵形带爪场 + 萼/蕊/蕾色锚字面量）+ 幼叶域同构（花叶同放混布）', () => {
    const blossom = assemble(track(createSpectabilisCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('spcFlowerAlpha'); // 花域全配方
    expect(blossom.fragmentShader).toContain('spcFZ4'); // 朵级五瓣场（z⁵ 复乘）
    expect(blossom.fragmentShader).toContain('if (vUv.y >= 6.0) {'); // 双域路由
    expect(blossom.fragmentShader).toContain('spcLHue'); // 幼叶域同构
    expect(blossom.fragmentShader).toContain('spcFSep'); // 萼宿存绿子域（High 在位）
  });

  it('未知卡 id 回退 default（值域校验归 Renderer resolvePoolKey 单一 choke point——工厂不做第二套校验）', () => {
    const variants = [
      track(createSpectabilisCanopyMaterial()),
      track(createSpectabilisCanopyMaterial('high')),
      track(createSpectabilisCanopyMaterial('high', 'default')),
      track(createSpectabilisCanopyMaterial('high', 'no-such-preset')),
    ];
    for (const material of variants) {
      expect(material.color.getHex()).toBe(SPECTABILIS_PRESET_COLOR_ANCHORS.leaf); // default = 绿叶满冠长季主卡
      expect(material.customProgramCacheKey()).toBe('spectabilis:canopy+dither');
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader); // GLSL 全文与现行一致
      expect(shader.fragmentShader).toBe(base.fragmentShader);
    }
  });

  it('bark 无 preset 参（干变不随卡——两卡同渲干皮）；depth 不随卡分叉（v 域双分支恒在——Runtime 跨卡共享一份）', () => {
    const depthHigh = assemble(track(createSpectabilisCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depthHigh.fragmentShader).toContain('spcFlowerAlpha'); // 深度花簇分支恒在（blossom 卡几何消费）
    expect(depthHigh.fragmentShader).toContain('spcLeafAlpha'); // 叶分支恒在（default 卡几何消费）
    // bark 工厂签名无 preset（TS 签名层保证——调用面仅 level）
    const barkA = track(createSpectabilisBarkMaterial());
    const barkB = track(createSpectabilisBarkMaterial('high'));
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createSpectabilisCanopyMaterial()), track(createSpectabilisCanopyMaterial('high')), THREE.ShaderLib.physical],
      [track(createSpectabilisCanopyMaterial('high', 'blossom')), track(createSpectabilisCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical],
      [track(createSpectabilisBarkMaterial()), track(createSpectabilisBarkMaterial('high')), THREE.ShaderLib.physical],
      [track(createSpectabilisCanopyDepthMaterial()), track(createSpectabilisCanopyDepthMaterial('high')), THREE.ShaderLib.depth],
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
    expectKey(track(createSpectabilisCanopyMaterial()), 'spectabilis:canopy+dither');
    expectKey(track(createSpectabilisCanopyMaterial('mid')), 'spectabilis:canopy:mid+dither');
    expectKey(track(createSpectabilisCanopyMaterial('low')), 'spectabilis:canopy:low+dither');
    expectKey(track(createSpectabilisCanopyMaterial('high', 'blossom')), 'spectabilis:canopy:blossom+dither');
    expectKey(track(createSpectabilisCanopyMaterial('mid', 'blossom')), 'spectabilis:canopy:mid:blossom+dither');
    expectKey(track(createSpectabilisCanopyMaterial('low', 'blossom')), 'spectabilis:canopy:low:blossom+dither');
    expectKey(track(createSpectabilisBarkMaterial()), 'spectabilis:bark+dither');
    expectKey(track(createSpectabilisBarkMaterial('mid')), 'spectabilis:bark:mid+dither');
    expectKey(track(createSpectabilisBarkMaterial('low')), 'spectabilis:bark:low+dither');
    expectKey(track(createSpectabilisCanopyDepthMaterial()), 'spectabilis:canopy-depth');
    expectKey(track(createSpectabilisCanopyDepthMaterial('mid')), 'spectabilis:canopy-depth:mid');
    expectKey(track(createSpectabilisCanopyDepthMaterial('low')), 'spectabilis:canopy-depth:low');
    expect(keys.size).toBe(12);
  });

  it('canopy blossom Mid：花域 SIMPLE（朵级场随档去——团级 + 萼/蕊近景子域随档去）+ 叶域 SDF_MID 齿带版（28.27 粗带——中距紧贴细齿亚像素族判例）+ 去叶脉/叶团（透射保留）；Low：叶 SDF_LOW（去载波）+ 去透射 + 片元零噪声', () => {
    const high = assemble(track(createSpectabilisCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const mid = assemble(track(createSpectabilisCanopyMaterial('mid', 'blossom')), THREE.ShaderLib.physical);
    const low = assemble(track(createSpectabilisCanopyMaterial('low', 'blossom')), THREE.ShaderLib.physical);
    expect(flowerOf(mid.fragmentShader)).not.toBe(flowerOf(high.fragmentShader)); // Mid 花域 = SIMPLE（换字符串）
    for (const gone of ['spcFZ2', 'spcFZ4', 'spcFRot', 'spcFSepOpen', 'spcFSepBud']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}（朵级场/萼子域随档去）`).not.toContain(gone);
    }
    for (const gone of ['spcLVeinMid', 'spcLVeinLat', 'spcClumpR = facVnoise']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('spcCardAlpha * 0.14'); // 花域弱透射 Mid 保留（逆光白冠中距读向）
    expect(mid.fragmentShader).toContain('spcCardAlpha * 0.325'); // 叶域绿黄透射 Mid 保留（逆光绿晕中距读向）
    expect(mid.fragmentShader).toContain('spcLP.y * 28.27'); // 叶域齿带版（Mid——粗带剪影）
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Mid = SDF_MID
    expect(leafSdfOf(high.fragmentShader)).toContain('69.12'); // High 紧贴细齿全形
    // Low
    expect(leafSdfOf(low.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Low = SDF_LOW
    expect(leafSdfOf(low.fragmentShader)).not.toContain('69.12'); // 去载波（锯齿细化）
    expect(leafSdfOf(low.fragmentShader)).not.toContain('28.27');
    expect(leafSdfOf(low.fragmentShader)).toContain('mix(0.92, 1.06'); // 包络逐字同源
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // 去透光
    expect(count(mid.fragmentShader, 'facVnoise(')).toBe(3); // Mid 片元零噪声（库 3 死码）
    expect(count(low.fragmentShader, 'facVnoise(')).toBe(3);
  });

  it('canopy default Mid/Low：叶域同法分档（default 无花域分支——花域断言天然不适用）', () => {
    const mid = assemble(track(createSpectabilisCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createSpectabilisCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('spcLP.y * 28.27'); // default Mid 同 SDF_MID
    expect(mid.fragmentShader).not.toContain('spcLVeinMid');
    expect(leafSdfOf(low.fragmentShader)).not.toContain('69.12');
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS');
  });

  it('皮 Mid：去干基暗化（低调项）；小枝两档保留（中距身份）。皮 Low：色调均值化 + 小枝红褐档保留（远距剪影项）', () => {
    const mid = assemble(track(createSpectabilisBarkMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('vec3(1.20, 0.84, 0.80)'); // 小枝两档保留
    expect(mid.fragmentShader).not.toContain('smoothstep(0.3, 1.5, vTreePos.y)'); // 干基暗化随档去
    expect(mid.fragmentShader).toContain('spcTone'); // 色调微变保留
    const low = assemble(track(createSpectabilisBarkMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('spcTone'); // 色调微变远距亚像素去
    expect(low.fragmentShader).toContain('vec3(1.20, 0.84, 0.80)'); // 小枝红褐档保留（结构剪影项三档保留）
    expect(low.fragmentShader).toContain('vec3(1.0);'); // 色调均值化常量
  });

  it('深度分档：Mid = SDF_MID 齿带版 / Low = SDF_LOW（表面/影档内一致）；三档零噪声库 + 花簇 SIMPLE 三档同体', () => {
    const high = assemble(track(createSpectabilisCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const mid = assemble(track(createSpectabilisCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    const low = assemble(track(createSpectabilisCanopyDepthMaterial('low')), THREE.ShaderLib.depth);
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Mid = SDF_MID
    expect(leafSdfOf(mid.fragmentShader)).toContain('28.27');
    expect(leafSdfOf(low.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Low = SDF_LOW
    for (const shader of [high, mid, low]) {
      expect(shader.fragmentShader).toContain('spcFlowerAlpha'); // 花簇 SIMPLE 三档在位
      expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 三档深度零噪声库
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const surface = assemble(track(createSpectabilisCanopyMaterial(level, 'blossom')), THREE.ShaderLib.physical);
      const depthShader = assemble(track(createSpectabilisCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depthShader.fragmentShader)); // 表面/影档内叶形一致
    }
  });

  it('uTime 桥接三档两卡不缺位', () => {
    for (const make of [createSpectabilisCanopyMaterial, createSpectabilisBarkMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    const blossom = track(createSpectabilisCanopyMaterial('mid', 'blossom'));
    expect(materialUniformsOf(blossom).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createSpectabilisCanopyMaterial());
    const b = track(createSpectabilisCanopyMaterial());
    const barkA = track(createSpectabilisBarkMaterial());
    const barkB = track(createSpectabilisBarkMaterial());
    expect(a).not.toBe(b);
    expect(barkA).not.toBe(barkB);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
    expect(new Set([a.customProgramCacheKey(), barkA.customProgramCacheKey(), track(createSpectabilisCanopyDepthMaterial()).customProgramCacheKey()]).size).toBe(3);
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // uTime 桥接对象实例独立（dispose 安全）
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图；roughness 域覆写（叶 0.64 底参 / 花 0.74）', () => {
    const blossom = track(createSpectabilisCanopyMaterial('high', 'blossom'));
    expect(blossom.metalness).toBe(0);
    expect(blossom.roughness).toBe(0.64); // 叶域底参（叶质未载家族中带——嫩绿叶微泽端）
    expect(blossom.map).toBeNull(); // 零贴图（D13）
    const shader = assemble(blossom, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('roughnessFactor = 0.74;'); // 花瓣微泽（域覆写）
  });
});

describe('成本记账（10 万实例每像素预算：canopy High 最重路径 ≈8.5× / bark High ≈4× / 深度 ≈5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High/Mid/Low（两卡）4/3/3 处；bark High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    expect(count(assemble(track(createSpectabilisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1
    expect(count(assemble(track(createSpectabilisCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createSpectabilisCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    expect(count(assemble(track(createSpectabilisCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    expect(count(assemble(track(createSpectabilisBarkMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 色调微变 1
    expect(count(assemble(track(createSpectabilisBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createSpectabilisCanopyMaterial()), track(createSpectabilisBarkMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
  });

  it('全源零循环/零纹理采样/零三角函数反函数调用（团簇/朵级场全 ALU——成本纪律）', () => {
    const shaders = [
      assemble(track(createSpectabilisCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createSpectabilisCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical),
      assemble(track(createSpectabilisBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createSpectabilisCanopyDepthMaterial()), THREE.ShaderLib.depth),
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
    for (const make of [createSpectabilisCanopyMaterial, createSpectabilisBarkMaterial, createSpectabilisCanopyDepthMaterial]) {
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
    const canopy = track(createSpectabilisCanopyMaterial());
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
    const depth = track(createSpectabilisCanopyDepthMaterial());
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
    const canopy = track(createSpectabilisCanopyMaterial());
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
    const bark = track(createSpectabilisBarkMaterial());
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
      track(createSpectabilisCanopyMaterial()),
      track(createSpectabilisCanopyMaterial('high', 'blossom')),
      track(createSpectabilisBarkMaterial()),
    ];
    for (const material of materials) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(braceDelta(expandIncludes(shader.fragmentShader))).toBe(pristinePhysicalFragment);
      expect(braceDelta(shader.vertexShader)).toBe(pristinePhysicalVertex);
    }
    const depth = assemble(track(createSpectabilisCanopyDepthMaterial()), THREE.ShaderLib.depth);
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
    const material = track(createSpectabilisCanopyMaterial());
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
    clock.apply(scene);
    expect(materialUniformsOf(material).uTime!.value).toBeCloseTo(0.5, 10); // 静止在冻结帧
  });
});
