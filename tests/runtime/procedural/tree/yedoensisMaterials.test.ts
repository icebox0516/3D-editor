/**
 * tests/runtime/procedural/tree/yedoensisMaterials.test.ts —— 东京樱花冠卡（花簇 +
 * 叶双域）/ 皮 / 冠卡影深度材质测试（T013.1 Step 3b，对称 koelreuteriaMaterials.test.ts
 * 范式：真实 THREE.ShaderLib 源组装，静态字符串断言 + SDF 数值锚 JS 镜像，零 WebGL；
 * build()/资产入口归并行几何 agent 的资产测试，此处不覆盖）。
 *
 * 覆盖：
 * - uTime 接线（TimeUniformService 消费协议）：canopy/bark 材质挂材质级 uniforms.uTime
 *   （own property）；onBeforeCompile 后 shader.uniforms.uTime 与材质级同对象引用；
 *   GLSL 声明 uniform float uTime；材质挂场景被服务逐帧驱动（frame 写值闭环）；
 * - 风动契约（D19.7）：aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...))
 *   类（aSeed=0 缺省属性路径退化为常数相位，全源零除 aSeed）；整树缓摆 canopy/bark
 *   同公式（同串出现）；**卡级快颤两档（uv.y 域路由——花簇卡高频低幅颤档 17–27
 *   rad/s × ≤4.5mm vs 叶卡 12–18 × ≤7mm——花壳轻质读向与叶档差异化记档）**；
 *   树高锚 9.2584m（×0.1080 实测锚定——3c Stage 同步回调记档）；风动三档
 *   两卡同源（顶点 GLSL 全文一致——档间/卡间风相位一致 = 身份一致）；
 * - instanceColor 乘算链安全：注入后 <color_fragment> 原句恰一次、注入代码零 vColor 介入；
 * - 冠卡 SDF 与深度：canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；
 *   深度材质双分支（花簇 SIMPLE alpha + 叶 SDF + 干皮实心守卫 rand≡0）+
 *   RGBADepthPacking + USE_UV；花簇 strand/花簇 SIMPLE alpha 与表面单一来源（函数
 *   全文相等）；透光项 NUM_DIR_LIGHTS 守卫 + v 域双分支透射；风动不进 depth pass；
 * - **v 域路由（冻结契约）**：花簇域 v∈[0,6) / 叶域 v∈[6,7)——表面 body 分支
 *   `if (vUv.y >= 6.0)` + 深度 `if (yedUv.y >= 6.0)` + 叶域归一 (v−6.0)/0.97 +
 *   花簇域原始坐标平移不变消费；
 * - 物种配方锚定（Spec docs/research/yedoensis-reference.md 1.0 消费摘要 + §5 色锚）：
 *   **花簇 SDF 首证核心（斜枝列梳 + 伞形团链 + 朵级五瓣场——koe 修复轮语言改写）**：
 *   横向重建 yedFSpread（dot(风前位置, 卡水平轴)/0.20——卡宽域中值单源消费冻结接口；
 *   表面/深度同名同值 vTreePos/vCardNrm）+ 冻结比派生数（/0.20 = cardWidthMin +
 *   span/2；ASP 1.17647 = 1/cardWidthLengthRatio 0.85）+ 枝列梳（间距 0.34–0.40 +
 *   倾角 ±0.22 + 基底全域散布 + 长度 3.0–5.2 参差收边）+ 团链（团距 0.25–0.31 /
 *   团径 0.18–0.24 伞形展幅锚 / 95% 存在率断口）+ 细带连枝（0.012–0.017——花梗暗红
 *   细位）+ 朵级五瓣场（免 atan 复数幂 z⁵ → cos5θ + 瓣端下凹缺口弱表达 −0.055 +
 *   朵径 0.072–0.086 = 花径 3–3.5cm 直读 + 蕊盘黄 + 蕾淡粉子域 + 冠面白-粉晕带
 *   budFrac 0.16–0.29）+ JS 镜像锚（卡窗填充率 0.48–0.66 满壳档 / 每团朵数中位 3
 *   〔伞形总状 3–4 朵主锚统计实现〕/ 团心实体满 / 缺席团位探针全裁穿 / 最长横向
 *   实心连段均值 <0.5 非板 / 顶底行参差 <0.70 / 相位通道有效）；
 *   **花色域对账（Spec §5.1——白主调–淡粉端不入纯粉/深粉）**：基色 #f0e8ec 白粉晕
 *   （hue 315–345° / 亮度 ≥225）+ 蕾端复合 ≤淡粉（R−G ≤45）+ 逐朵谱位端 ≤17 +
 *   蕊盘黄复合（G−B ≥80）+ 花梗暗红复合（R 主导且暗）；
 *   **叶 SDF（尖锐重锯齿两级载波——zelkova 单频法扩展）**：包络卵形↔倒卵形逐叶
 *   变奏（峰 v 0.44–0.57）+ 主齿 9/侧 + 副齿 21/侧骑主齿缘（两级载波字面量）+
 *   JS 锚（齿峰/齿谷缘交替 + 齿谷裁穿）+ 两面区分（背面 ×(1.13,1.15,1.05) 淡绿
 *   无粉感——三先例背面乘子不串种）+ 透光 0.33 家族值域链内（国槐 0.325 < 东京
 *   樱花 ≤ 乌桕 0.33 < 银杏 0.34）+ 基色 #6fa24a 亮绿（亮度链 银杏 > 东京樱花 >
 *   国槐）+ 脉型侧脉 8.5 对（「侧脉 7–10 对」读向——中距档弱表达）；
 *   **皮第 18 语言**：灰–灰褐基 #88867f（亮度链 榉 < 东京樱花 < 栾）+ 横向皮孔
 *   纹带（18×64 格 u 向拉长——vs 栾点状皮孔不串种）+ **光泽档 roughness 0.60**
 *   （< 家族光滑族 0.87）+ 干侧显纹门控 + 小枝两档（淡紫褐/嫩枝绿）；
 * - 双卡 preset 双路由（结构分叉——非 T024 色相变体同键红线）：default 全域配方
 *   （花簇 + 叶）vs foliage 叶域 only（花域分支不编译——fragment 零花簇函数）；
 *   叶域 GLSL 两卡逐字同源（叶身份跨卡恒定）；键维度 = level × preset（canopy 6 键）
 *   + bark 3 + depth 3（depth 不随卡分叉——Runtime 跨卡共享一份，koe 先例）；
 * - 深度材质零噪声库注入（梳/朵级全 ALU → 零 facVnoise 引用 → 影 pass 不吃噪声）；
 * - 分档实装（level 参数，缺省 'high'）：canopy/bark/depth 缺省 ≡ 显式 'high'；
 *   12 键互异；叶 Mid = High 全形（重锯齿保留——辨识差）/ Low 换 SDF_LOW（去载波）；
 *   花域 Mid/Low = SIMPLE（朵级格随档去）；皮 Mid 去干基暗化 / Low 均值化；
 *   uTime 桥接三档不缺位；
 * - CROWN_PRESETS 增行对账（三处同源之二已锁）：default 行 = YEDOENSIS_FLOWER_
 *   CARD_COLOR / foliage 行 = YEDOENSIS_LEAF_CARD_COLOR（第三处 meta swatch 归 3a
 *   合并对账）；
 * - program 键纪律与工厂所有权（D17）；成本记账（facVnoise 调用数 / 零循环零纹理
 *   零 atan）；注入点缺失即抛；结构完整性（花括号配平）；TimeUniformService.freeze。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../src/runtime/services/TimeUniformService';
import {
  createYedoensisBarkMaterial,
  createYedoensisCanopyDepthMaterial,
  createYedoensisCanopyMaterial,
  YEDOENSIS_FLOWER_CARD_COLOR,
  YEDOENSIS_LEAF_CARD_COLOR,
} from '../../../../src/runtime/procedural/tree/yedoensis/yedoensisMaterials';
import { YEDOENSIS_FLOWER_CLUSTER_CARD } from '../../../../src/runtime/procedural/tree/yedoensis/yedoensisShapeProfile';
import { BROADLEAF_CANOPY_CROWN_PRESETS } from '../../../../src/runtime/procedural/tree/broadleafCanopyMaterials';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 yedLeafAlpha 函数全文（叶 SDF 单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float yedLeafAlpha(vec2 yedLUv, float yedLRand)');

/** 提取注入后的 yedFStrand 函数全文（花簇结构核心单一来源比对用） */
const strandOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'vec4 yedFStrand(float yedFS, float yedFT, float yedFPh)');

/** 提取注入后的 yedFlowerAlpha 函数全文（花簇覆盖率单一来源比对用） */
const flowerOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float yedFlowerAlpha(vec2 yedFUv, float yedFS, float yedFBudFrac');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧同式——cardWidthMin + span/2 与 1/ratio） */
const CARD_W_MID = YEDOENSIS_FLOWER_CLUSTER_CARD.cardWidthMin + YEDOENSIS_FLOWER_CLUSTER_CARD.cardWidthSpan / 2;
const CARD_ASP = 1 / YEDOENSIS_FLOWER_CLUSTER_CARD.cardWidthLengthRatio;

/** 花簇结构核心 JS 镜像（与 YED_FLOWER_STRAND 逐式对应——梳 + 团链） */
function yedStrandJS(s: number, t: number, ph: number): Record<string, number> {
  const sig = 0.34 + 0.06 * fract(ph * 9.7 + 0.31);
  const lean = (fract(ph * 4.7 + 0.13) - 0.5) * 0.44;
  const u = s - ph * 0.61 - lean * t;
  const tc = u / sig;
  const k = Math.floor(tc + 0.5);
  const l = (tc - k) * sig;
  const H = fract(Math.sin(k * 311.7 + 17.31 + ph * 9.7) * 43758.5453);
  const len = 3.0 + 2.2 * fract(H * 5.31);
  const v0 = fract(H * 3.17) * (6.0 - len);
  const tv = t - v0;
  const act = smoothstepJS(0, 0.05, tv) * smoothstepJS(0, 0.05, len - tv);
  const rb = mix(-1, 0.012 + 0.005 * fract(H * 7.31) - Math.abs(l), act);
  const bsp = 0.25 + 0.06 * fract(H * 9.13);
  const bt = tv / bsp;
  const kb = Math.floor(bt + 0.5);
  const lv = (bt - kb) * bsp;
  const Hb = fract(Math.sin((k * 7.0 + kb) * 311.7 + 17.31 + ph * 9.7) * 43758.5453);
  const Rt = 0.18 + 0.06 * fract(Hb * 5.31);
  const present = fract(Hb * 7.3) >= 0.05 ? 1 : 0;
  const blob = mix(-1, Rt - Math.hypot(l, lv * CARD_ASP), act * present);
  return { edge: Math.max(rb, blob), sig, k, kb, l, lv, H, Hb, Rt, present, act, bsp, v0, len };
}

/** 花簇覆盖率 JS 镜像（alpha 档 = 梳 + 团——与 GLSL 同式；色层另算） */
const yedFlowerAlphaJS = (ph: number, t: number, s: number): number =>
  clamp(yedStrandJS(s, t, ph).edge / 0.03 + 0.5, 0, 1);

/** 叶 SDF JS 镜像（与 YED_LEAF_SDF 逐式对应——重锯齿两级载波） */
function yedLeafAlphaJS(u: number, v: number, rand: number): number {
  const px = u - 0.5;
  const py = v;
  const pow = mix(0.88, 1.22, fract(rand * 3.713 + 0.44));
  const envSin = Math.sin(Math.PI * Math.pow(clamp(py, 0.001, 0.999), pow));
  const env = 0.5 * Math.pow(envSin, mix(0.78, 1.3, smoothstepJS(0.3, 0.94, py)));
  const M = Math.pow(0.5 + 0.5 * Math.cos(py * 56.55 - rand * 6.28), 2.3);
  const S = Math.pow(0.5 + 0.5 * Math.cos(py * 131.9 - rand * 9.42 + 1.7), 2.6);
  const gate = smoothstepJS(0.02, 0.1, py) * (1 - smoothstepJS(0.88, 0.96, py));
  const serr = (M * 0.024 + M * S * 0.013 - 0.0185) * gate;
  const edge = env + serr - Math.abs(px);
  return clamp(edge / 0.04 + 0.5, 0, 1);
}

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy/bark 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    for (const material of [track(createYedoensisCanopyMaterial()), track(createYedoensisBarkMaterial())]) {
      expect(Object.prototype.hasOwnProperty.call(material, 'uniforms'), '材质级 uniforms（服务扫描面）').toBe(true);
      const materialUTime = materialUniformsOf(material).uTime;
      expect(materialUTime).toBeDefined();
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime); // 同对象引用
      expect(shader.vertexShader).toContain('uniform float uTime;');
    }
  });

  it('材质挂场景被逐帧驱动（材质级 → 程序 uniform 闭环）', () => {
    const canopy = track(createYedoensisCanopyMaterial());
    const bark = track(createYedoensisBarkMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；卡级快颤两档——花簇卡高频低幅颤档 vs 叶卡中频中幅）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const canopy = assemble(track(createYedoensisCanopyMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(canopy.vertexShader).toContain(decl);
    }
    expect(canopy.vertexShader).toContain('fract(sin(aSeed * 101.317'); // 整树缓摆相位 = hash(aSeed)——常数换先例去相关
    expect(canopy.vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 75.431'); // 快颤相位 = hash(aSeed+卡身份)
    expect(canopy.vertexShader + canopy.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('卡级快颤两档（uv.y 域路由）：花簇卡 17–27 rad/s × ≤4.5mm（花壳轻质高频低幅）/ 叶卡 12–18 × ≤7mm；树高锚 9.2584m（×0.1080 实测锚定）', () => {
    const canopy = assemble(track(createYedoensisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('float yedCardTier = step(6.0, uv.y);'); // 域开关（冻结 v 契约消费）
    expect(canopy.vertexShader).toContain('mix(0.0045, 0.007, yedCardTier)'); // 花卡 4.5mm < 叶卡 7mm（高频低幅 vs 中频中幅——差异化记档）
    expect(canopy.vertexShader).toContain('mix(17.0 + 10.0 * yedFlutterPhase, 12.0 + 6.0 * yedFlutterPhase, yedCardTier)'); // 花 17–27 > 叶 12–18 下限
    expect(canopy.vertexShader).toContain('position.y * 0.1080'); // /9.2584m 实测锚 = 1/slot-0 default 卡实测树高（3c Stage 实测同步回调）
    expect(0.0045).toBeLessThan(0.007); // 花卡幅度 < 叶卡（轻质读向）
    expect(17.0).toBeGreaterThan(12.0); // 花卡频率下限 > 叶卡下限
  });

  it('整树缓摆 canopy/bark 同公式（同串出现）——皮不动叶动会撕裂穿帮', () => {
    const canopy = assemble(track(createYedoensisCanopyMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createYedoensisBarkMaterial()), THREE.ShaderLib.physical);
    const swayCore = 'yedWindH * yedWindH * 0.042 * sin(uTime * 1.15';
    expect(canopy.vertexShader).toContain(swayCore);
    expect(bark.vertexShader).toContain(swayCore);
  });

  it('风动三档同源（同卡内）：canopy 两卡 + bark 各自三档顶点 GLSL 与 High 逐字一致；两卡共享风核（档间/卡间风相位一致 = 身份一致）', () => {
    const canopyHigh = assemble(track(createYedoensisCanopyMaterial()), THREE.ShaderLib.physical);
    const foliageHigh = assemble(track(createYedoensisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    const barkHigh = assemble(track(createYedoensisBarkMaterial()), THREE.ShaderLib.physical);
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createYedoensisCanopyMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(canopyHigh.vertexShader);
      expect(assemble(track(createYedoensisCanopyMaterial(level, 'foliage')), THREE.ShaderLib.physical).vertexShader).toBe(foliageHigh.vertexShader);
      expect(assemble(track(createYedoensisBarkMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(barkHigh.vertexShader);
    }
    // 两卡风核逐字同源（foliage 仅少 vCardNrm 声明行——花域 varying 不进 foliage 程序为设计内）
    const windOf = (src: string): string => src.slice(src.indexOf('// yedoensis wind'), src.indexOf('#include <morphtarget_vertex>')).trim();
    expect(windOf(foliageHigh.vertexShader)).toBe(windOf(canopyHigh.vertexShader));
    expect(windOf(barkHigh.vertexShader)).toBe(windOf(canopyHigh.vertexShader));
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    for (const material of [track(createYedoensisCanopyMaterial()), track(createYedoensisBarkMaterial())]) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

describe('冠卡 SDF 与深度材质（冻结 v 契约 + 深度同源）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；皮 FrontSide 闭合实体', () => {
    const canopy = track(createYedoensisCanopyMaterial());
    expect(canopy.alphaTest).toBe(0.5);
    expect(canopy.alphaToCoverage).toBe(true);
    expect(canopy.side).toBe(THREE.DoubleSide);
    expect(canopy.defines?.USE_UV).toBe('');
    const bark = track(createYedoensisBarkMaterial());
    expect(bark.side).toBe(THREE.FrontSide); // 皮管闭合实体（无卡类裁切需求）
  });

  it('v 域路由（冻结契约）：表面 body 分支 vUv.y >= 6.0（叶域）+ 深度 yedUv.y >= 6.0 + 叶域归一 (v−6.0)/0.97 + 花簇域原始坐标（平移不变）', () => {
    const canopy = assemble(track(createYedoensisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.fragmentShader).toContain('if (vUv.y >= 6.0) {'); // 表面双域路由
    expect(canopy.fragmentShader).toContain('clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999)'); // 叶域归一（顶边 0.03 安全边）
    const depth = assemble(track(createYedoensisCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (yedUv.y >= 6.0) {'); // 深度双域路由
    expect(depth.fragmentShader).toContain('yedFlowerAlpha(vec2(yedUv.x, yedUv.y)'); // 花簇域原始坐标直通（平移不变场）
  });

  it('深度材质：RGBADepthPacking + alphaTest + USE_UV + 实心守卫（rand≡0）+ vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库', () => {
    const material = track(createYedoensisCanopyDepthMaterial());
    expect(material).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(material.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(material.alphaTest).toBeGreaterThan(0);
    expect(material.defines?.USE_UV).toBe('');
    const shader = assemble(material, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('yedDepthAlpha(vUv, vLeafRand)'); // 双分支域路由
    expect(shader.fragmentShader).toContain('step(0.0001, yedRand)'); // 干皮实心守卫（皮组 aLeafRand 恒 0——platanus 先例）
    expect(shader.fragmentShader).toContain('varying vec3 vTreePos;'); // 横向坐标重建接线（= position——depth 无风动）
    expect(shader.fragmentShader).toContain('varying vec3 vCardNrm;'); // 原始 normal（与表面同名同值——单一来源前提）
    expect(shader.vertexShader).toContain('vTreePos = position;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).toContain('attribute float aLeafRand;');
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
  });

  it('单一来源：花簇结构核心 yedFStrand 与叶 SDF yedLeafAlpha 表面/深度函数全文逐字相等；花簇 SIMPLE（Mid 表面 === 深度）', () => {
    const canopyHigh = assemble(track(createYedoensisCanopyMaterial()), THREE.ShaderLib.physical);
    const canopyMid = assemble(track(createYedoensisCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createYedoensisCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(strandOf(canopyHigh.fragmentShader)).toBe(strandOf(depthHigh.fragmentShader)); // 梳 + 团链核心同源
    expect(leafSdfOf(canopyHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // 叶 SDF 同源
    expect(flowerOf(canopyMid.fragmentShader)).toBe(flowerOf(depthHigh.fragmentShader)); // Mid 表面 SIMPLE === 深度（同字符串）
    expect(flowerOf(canopyHigh.fragmentShader)).not.toBe(flowerOf(depthHigh.fragmentShader)); // High 表面 = 朵级全形（深度 = SIMPLE——影 pass 不吃朵级账）
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；v 域双分支透射（叶 0.33 / 花 0.18）', () => {
    for (const preset of [undefined, 'foliage'] as const) {
      const canopy = assemble(track(createYedoensisCanopyMaterial('high', preset)), THREE.ShaderLib.physical);
      expect(canopy.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
      expect(canopy.fragmentShader).toContain('directionalLights[0]');
      expect(canopy.fragmentShader).toContain('outgoingLight +='); // 透射进完整色调映射管线
    }
    const canopy = assemble(track(createYedoensisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.fragmentShader).toContain('yedCardAlpha * 0.33'); // 叶域透射峰值
    expect(canopy.fragmentShader).toContain('yedCardAlpha * 0.18'); // 花域弱透射（花瓣薄透）
  });
});

describe('花簇 SDF 首证（Spec §4 花器官 identity 承重 + §5.1 花色锚——斜枝列梳 + 伞形团链 + 朵级五瓣场，koe 修复轮语言改写）', () => {
  it('横向坐标重建（方案 A 平移不变）：yedFSpread 同名于表面/深度 + 冻结比派生数（/0.20 = cardWidth 域中值；ASP = 1/0.85）+ uv.u 仅作相位（不得当横向空间坐标用）', () => {
    const canopy = assemble(track(createYedoensisCanopyMaterial()), THREE.ShaderLib.physical);
    const depth = assemble(track(createYedoensisCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(canopy.fragmentShader).toContain(`normalize(cross(vec3(0.0, 1.0, 0.0), yedFWNrm))) / ${CARD_W_MID.toFixed(5).replace(/0+$/, '')}`); // /0.20 冻结接口单源消费
    expect(canopy.fragmentShader).toContain('float yedFPh = yedFUv.x;'); // u = 逐卡相位（011.6 教训——非空间坐标）
    expect(canopy.fragmentShader).toContain(`yedFLv * ${CARD_ASP.toFixed(5)}`); // 各向同性比 1.17647 = 1/cardWidthLengthRatio
    expect(depth.fragmentShader).toContain('yedFSpread(vTreePos, vCardNrm)'); // 深度同式横向重建
    expect(CARD_W_MID).toBeCloseTo(0.2, 10); // 派生数自检（cardWidthMin 0.16 + span/2）
    expect(CARD_ASP).toBeCloseTo(1.17647, 4);
  });

  it('结构字面量：枝列梳（间距 0.34–0.40 + 倾角 ±0.22 + 基底全域散布 + 长度 3.0–5.2 参差收边）+ 团链（团距 0.25–0.31 / 团径 0.18–0.24 / 95% 存在断口）+ 细带连枝（花梗暗红细位）', () => {
    const { fragmentShader } = assemble(track(createYedoensisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('0.34 + 0.06 * fract(yedFPh * 9.7 + 0.31)'); // 枝列间距
    expect(fragmentShader).toContain('(fract(yedFPh * 4.7 + 0.13) - 0.5) * 0.44'); // 逐卡相干倾角
    expect(fragmentShader).toContain('fract(yedFH * 3.17) * (6.0 - yedFLen)'); // 基底全域散布（任意卡窗统计等价）
    expect(fragmentShader).toContain('3.0 + 2.2 * fract(yedFH * 5.31)'); // 枝列长度（参差收边源）
    expect(fragmentShader).toContain('0.25 + 0.06 * fract(yedFH * 9.13)'); // 团距
    expect(fragmentShader).toContain('0.18 + 0.06 * fract(yedFHb * 5.31)'); // 团径（伞形展幅锚）
    expect(fragmentShader).toContain('step(0.05, fract(yedFHb * 7.3))'); // 95% 团位有团（断口——枝间团间真实裁穿）
    expect(fragmentShader).toContain('0.012 + 0.005 * fract(yedFH * 7.31)'); // 细带连枝半宽
    expect(fragmentShader).toContain('clamp(yedFCh.x / 0.03 + 0.5'); // 坡宽 0.03（团缘级）
  });

  it('朵级五瓣场（色层——不影响 alpha）：免 atan 复数幂 cos5θ + 瓣端下凹缺口弱表达 + 朵径 = 花径直读 + 蕊盘黄 + 蕾淡粉子域 + 冠面白-粉晕带', () => {
    const { fragmentShader } = assemble(track(createYedoensisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float yedFRe5 = yedFZ4.x * yedFZ.x - yedFZ4.y * yedFZ.y;'); // Re(z⁵)
    expect(fragmentShader).toContain('yedFRe5 / (yedFR2 * yedFR2 * sqrt(yedFR2))'); // cos5θ（五瓣角载波——免 atan）
    expect(fragmentShader).toContain('0.072 + 0.014 * fract(yedFBh * 7.13)'); // 朵半径 0.072–0.086 = 花径 3–3.5cm/0.20 直读
    expect(fragmentShader).toContain('- 0.055 * pow(max(yedFC5, 0.0), 9.0)'); // 瓣端下凹缺口（弱表达——FRPS「先端下凹」）
    expect(fragmentShader).toContain('0.52 + 0.40 * pow(yedFPet, 0.55)'); // 五瓣波瓣缘半径场
    expect(fragmentShader).toContain('step(fract(yedFBh * 5.31), yedFBudFrac)'); // 蕾子域（SDF 子域非 v 分域）
    expect(fragmentShader).toContain('0.16 + 0.13 * (0.5 + 0.5 * sin(vTreePos.x * 0.9'); // 冠面白-粉晕带场（ALU 低频）
    expect(fragmentShader).toContain('vec3(1.00, 0.87, 0.44)'); // 蕊盘黄
    expect(fragmentShader).toContain('vec3(0.24, 0.12, 0.115)'); // 花梗/花轴暗红（细带连枝域）
    expect(fragmentShader).not.toContain('atan('); // 免反三角（成本纪律）
  });

  it('JS 镜像锚（数值实验收口值）：卡窗填充率 0.48–0.66（满壳档）/ 最长实心连段均值 <0.5 + ≥0.9 连段行 <6%（非板）/ 顶底行参差 <0.70 / 团心实体满 / 缺席团位裁穿 / 每团朵数中位 3（伞形 3–4 朵主锚统计）/ 相位通道有效', () => {
    const phases = [0.11, 0.37, 0.62, 0.88];
    const s0s = [0.31, 2.7, 4.9];
    const t0s = [0.5, 2.9, 4.4];
    // ① 卡窗填充率（1.0 s 单位 × 0.95 t 单位窗——平移不变场任意窗）
    let fill = 0;
    let tot = 0;
    for (const ph of phases) for (const s0 of s0s) for (const t0 of t0s) {
      for (let i = 0; i < 100; i++) for (let j = 0; j < 100; j++) {
        tot++;
        if (yedFlowerAlphaJS(ph, t0 + (j / 99) * 0.95, s0 + (i + 0.5) / 100) >= 0.5) fill++;
      }
    }
    expect(fill / tot).toBeGreaterThan(0.48); // 满壳档（vs koe 花卡 0.305 点缀档——M25 白覆盖卡内贡献面）
    expect(fill / tot).toBeLessThan(0.66); // 且非均质板（枝间团间真实裁穿）
    // ② 最长横向实心连段（非板读向：偶发满行允许、系统性满行不允许）
    let runRows = 0;
    let allRows = 0;
    let runSum = 0;
    for (const ph of phases) for (const s0 of s0s) for (const t0 of t0s) {
      for (let i = 0; i < 60; i++) {
        const t = t0 + (i / 59) * 0.95;
        allRows++;
        let run = 0;
        let best = 0;
        for (let j = 0; j < 120; j++) {
          if (yedFlowerAlphaJS(ph, t, s0 + j / 119) >= 0.5) {
            run++;
            best = Math.max(best, run);
          } else run = 0;
        }
        runSum += best / 120;
        if (best / 120 >= 0.9) runRows++;
      }
    }
    expect(runSum / allRows).toBeLessThan(0.5); // 均值连段短（结构化剪影——非矩形板）
    expect(runRows / allRows).toBeLessThan(0.06); // 偶发近满行 <6%（密质带允许）
    // ③ 顶/底行参差（卡缘非实边）
    let top = 0;
    let bot = 0;
    let n = 0;
    for (const ph of phases) for (const s0 of s0s) for (const t0 of t0s) {
      n++;
      let c = 0;
      let d = 0;
      for (let j = 0; j < 100; j++) {
        if (yedFlowerAlphaJS(ph, t0 + 0.94, s0 + j / 99) >= 0.5) c++;
        if (yedFlowerAlphaJS(ph, t0 + 0.01, s0 + j / 99) >= 0.5) d++;
      }
      top += c / 100;
      bot += d / 100;
    }
    expect(top / n).toBeLessThan(0.7); // 顶行参差（非平直顶边）
    expect(bot / n).toBeLessThan(0.7);
    // ④ 团心实体满 + 缺席团位探针全裁穿（枝间团间真实裁穿——轴侧偏 0.03 > 细带半宽）
    // 列派生量按列索引 k 直算（梳帧折算逆推：轴 s = k·sig + ph·0.61 + lean·t）
    const colOf = (k: number, ph: number): Record<string, number> => {
      const sig = 0.34 + 0.06 * fract(ph * 9.7 + 0.31);
      const H = fract(Math.sin(k * 311.7 + 17.31 + ph * 9.7) * 43758.5453);
      const len = 3.0 + 2.2 * fract(H * 5.31);
      const v0 = fract(H * 3.17) * (6.0 - len);
      const bsp = 0.25 + 0.06 * fract(H * 9.13);
      const lean = (fract(ph * 4.7 + 0.13) - 0.5) * 0.44;
      return { sig, H, len, v0, bsp, lean };
    };
    let tuftMin = 1;
    let gapCut = 0;
    let gapTot = 0;
    for (const ph of phases) {
      for (let k = -8; k <= 8; k++) {
        const { sig, len, v0, bsp, lean } = colOf(k, ph);
        for (let kb = 1; kb * bsp < len - 0.15; kb++) {
          const Hb = fract(Math.sin((k * 7.0 + kb) * 311.7 + 17.31 + ph * 9.7) * 43758.5453);
          const tC = v0 + kb * bsp;
          const sC = k * sig + ph * 0.61 + lean * tC;
          if (tC < 0.15 || tC > 5.85) continue;
          if (fract(Hb * 7.3) >= 0.05) {
            tuftMin = Math.min(tuftMin, yedFlowerAlphaJS(ph, tC, sC)); // 团心 alpha 满
          } else {
            gapTot++;
            if (yedFlowerAlphaJS(ph, tC, sC + 0.03) < 0.5) gapCut++; // 缺席团位轴侧裁穿
          }
        }
      }
    }
    expect(tuftMin).toBeGreaterThanOrEqual(0.999); // 团实体（团心满——中距簇粒度可辨）
    expect(gapCut).toBe(gapTot); // 缺席团位全裁穿（断口真实）
    // ⑤ 每团朵数（朵格 0.168 中心在团盘内 + 存在门控 85%——伞形 3–4 朵主锚统计实现）
    const bs = 0.168;
    const countsArr: number[] = [];
    for (const ph of [0.11, 0.37, 0.62]) {
      for (let k = -6; k <= 6; k++) {
        const { sig, len, v0, bsp, lean } = colOf(k, ph);
        for (let kb = 1; kb * bsp < len - 0.15; kb++) {
          const Hb = fract(Math.sin((k * 7.0 + kb) * 311.7 + 17.31 + ph * 9.7) * 43758.5453);
          if (fract(Hb * 7.3) < 0.05) continue;
          const Rt = 0.18 + 0.06 * fract(Hb * 5.31);
          const tC = v0 + kb * bsp;
          const sC = k * sig + ph * 0.61 + lean * tC;
          if (tC < 0.15 || tC > 5.85) continue;
          let cnt = 0;
          for (let gx = -3; gx <= 3; gx++) for (let gy = -3; gy <= 3; gy++) {
            const cx = (Math.floor(sC / bs + 0.5) + gx) * bs;
            const cy = (Math.floor(tC / bs + 0.5) + gy) * bs;
            if (Math.hypot(cx - sC, (cy - tC) * CARD_ASP) > Rt) continue; // 团盘内
            if (yedStrandJS(cx, cy, ph).edge <= 0) continue; // 格中心链场门控
            const hh = fract(Math.sin((cx * 127.1 + cy * 311.7) + ph * 9.7) * 43758.5453);
            if (fract(hh * 3.17) >= 0.15) cnt++; // 85% 格有朵
          }
          countsArr.push(cnt);
        }
      }
    }
    countsArr.sort((a, b) => a - b);
    const median = countsArr[Math.floor(countsArr.length / 2)];
    const p90 = countsArr[Math.floor(countsArr.length * 0.9)];
    expect(median).toBeGreaterThanOrEqual(2); // 伞形总状 3–4 朵主锚〔域 3–6〕统计实现
    expect(median).toBeLessThanOrEqual(4);
    expect(p90).toBeLessThanOrEqual(6); // 域上限 6（NC State 5–6 上限合读）
    // ⑥ 相位通道有效（每卡花簇排布差异——u 相位变奏）
    expect(Math.abs(yedFlowerAlphaJS(0.11, 0.5, 0.05) - yedFlowerAlphaJS(0.37, 0.5, 0.05))
      + Math.abs(yedFlowerAlphaJS(0.62, 0.3, -0.08) - yedFlowerAlphaJS(0.95, 0.3, -0.08))).toBeGreaterThan(0.5);
    // ⑦ 蕾比带值域（budFrac ∈ [0.16, 0.29]——白-粉晕带调制不越粉端）
    expect(0.16).toBeLessThan(0.29);
    expect(0.29).toBeLessThan(0.35); // 蕾比上限 <35%（白主调——不入纯粉域的结构保证）
  });
});

describe('花色域对账（Spec §5.1——白主调–淡粉端，不入纯粉/深粉）', () => {
  it('基色 #f0e8ec 白粉晕（hue 315–345° / 亮度 ≥225 / R−G 5–16）；谱位复合端不越粉（蕾端 R−G ≤45、逐朵谱位端 ≤17）；蕊盘黄复合 G−B ≥80；花梗暗红复合 R 主导且暗', () => {
    const canopy = track(createYedoensisCanopyMaterial());
    expect(canopy.color.getHex()).toBe(YEDOENSIS_FLOWER_CARD_COLOR); // 0xf0e8ec
    expect(YEDOENSIS_FLOWER_CARD_COLOR).toBe(0xf0e8ec);
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const [r, g, b] = rgb(YEDOENSIS_FLOWER_CARD_COLOR);
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const hue = ((60 * (g - b)) / (max - min) + 360) % 360; // R 最大粉域分支（g<b → 负角 +360 归一）
    expect(hue).toBeGreaterThan(315); // 粉域（R 最大、B 次之）
    expect(hue).toBeLessThan(345); // 不入品红深端
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    expect(luma).toBeGreaterThanOrEqual(225); // 白主调（亮度）
    expect(r - g).toBeGreaterThanOrEqual(5); // 有粉晕（非纯白）
    expect(r - g).toBeLessThanOrEqual(16); // 淡粉端（非粉卡）
    // GLSL 乘子复合（sRGB 通道近似——方向性对账）：蕾端 / 谱位端 / 蕊盘 / 花梗
    const mul = (hex: number, m: readonly [number, number, number]): [number, number, number] => {
      const [rr, gg, bb] = rgb(hex);
      return [rr * m[0], gg * m[1], bb * m[2]];
    };
    const bud = mul(YEDOENSIS_FLOWER_CARD_COLOR, [0.97, 0.85, 0.885]); // 蕾淡粉复合
    expect(bud[0] - bud[1]).toBeLessThanOrEqual(45); // ≤ 淡粉端（不入纯粉）
    expect(bud[0]).toBeGreaterThan(bud[2]); // 粉向（R > B）
    expect(bud[2]).toBeGreaterThan(bud[1]); // 冷粉（B > G）
    const varEnd = mul(YEDOENSIS_FLOWER_CARD_COLOR, [1.0, 0.962, 0.972]); // 逐朵谱位淡粉端
    expect(varEnd[0] - varEnd[1]).toBeLessThanOrEqual(17); // 谱位端更淡
    const stamen = mul(YEDOENSIS_FLOWER_CARD_COLOR, [1.0, 0.87, 0.44]); // 蕊盘黄复合
    expect(stamen[1] - stamen[2]).toBeGreaterThanOrEqual(80); // 黄蕊读向
    const pedicel = mul(YEDOENSIS_FLOWER_CARD_COLOR, [0.24, 0.12, 0.115]); // 花梗暗红复合
    expect(pedicel[0]).toBeGreaterThan(pedicel[1] * 1.8); // R 主导（暗红）
    expect(pedicel[0]).toBeLessThan(80); // 暗位（近景弱表达档）
  });

  it('GLSL 花色乘子字面量在位 + 叶基色 #6fa24a 亮绿（亮度链 银杏 > 东京樱花 > 国槐）', () => {
    const canopy = assemble(track(createYedoensisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.fragmentShader).toContain('vec3(0.97, 0.85, 0.885)'); // 蕾淡粉
    expect(canopy.fragmentShader).toContain('mix(vec3(1.0), vec3(1.0, 0.962, 0.972), yedFVar)'); // 逐朵白-淡粉谱位
    const foliage = track(createYedoensisCanopyMaterial('high', 'foliage'));
    expect(foliage.color.getHex()).toBe(YEDOENSIS_LEAF_CARD_COLOR); // 0x6fa24a
    expect(YEDOENSIS_LEAF_CARD_COLOR).toBe(0x6fa24a);
    const luma = (hex: number): number => {
      const r = (hex >> 16) & 0xff;
      const g = (hex >> 8) & 0xff;
      const b = hex & 0xff;
      return 0.299 * r + 0.587 * g + 0.114 * b;
    };
    expect(luma(YEDOENSIS_LEAF_CARD_COLOR)).toBeGreaterThan(luma(0x568a3e)); // 亮于国槐（中绿-亮绿）
    expect(luma(YEDOENSIS_LEAF_CARD_COLOR)).toBeLessThan(luma(0x8ab45d)); // 暗于银杏（亮绿非最亮端）
  });
});

describe('叶 SDF（尖锐重锯齿两级载波——zelkova 单频法扩展 + 椭圆卵形/倒卵形包络）', () => {
  it('包络逐叶变奏（峰 v 0.44–0.57——「椭圆卵形或倒卵形」Verified）+ 基部圆/先端骤尾尖收口 + 两级载波字面量（主齿 56.55 / 副齿 131.9 骑主齿缘）+ 齿布全缘端部渐隐', () => {
    const { fragmentShader } = assemble(track(createYedoensisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('mix(0.88, 1.22, fract(yedLRand * 3.713 + 0.44))'); // 卵形↔倒卵形逐叶变奏
    expect(fragmentShader).toContain('mix(0.78, 1.30, smoothstep(0.30, 0.94, yedLP.y))'); // 基部圆 0.78 → 骤尾尖 1.30（强于榉 1.22）
    expect(fragmentShader).toContain('yedLP.y * 56.55'); // 主齿载波 2π·9（9 齿/侧）
    expect(fragmentShader).toContain('yedLP.y * 131.9'); // 副齿载波 2π·21（骑主齿缘——「重」锯齿）
    expect(fragmentShader).toContain('yedLM * 0.024 + yedLM * yedLS * 0.013 - 0.0185'); // 两级合成（主齿峰被副齿再切）
    expect(fragmentShader).toContain('131.9 - yedLRand * 9.42 + 1.7'); // 副齿相位错开（齿不对齐）
    expect(fragmentShader).toContain('smoothstep(0.02, 0.10, yedLP.y) * (1.0 - smoothstep(0.88, 0.96, yedLP.y))'); // 齿布全缘端部渐隐
    expect(fragmentShader).toContain('clamp(yedLEdge / 0.04 + 0.5'); // 坡宽 0.04（单叶卡家族口径）
    // JS 镜像：包络峰位随 rand 摆动 ∈ (0.44, 0.57)
    for (const rand of [0.13, 0.51, 0.77]) {
      const pow = mix(0.88, 1.22, fract(rand * 3.713 + 0.44));
      const peak = Math.pow(0.5, 1 / pow); // sin(π·v^pow) 峰位
      expect(peak).toBeGreaterThan(0.44);
      expect(peak).toBeLessThan(0.57);
    }
  });

  it('JS 镜像：齿峰/齿谷缘交替（重锯齿读向——齿谷裁穿 + 主副齿联合峰刺出包络）', () => {
    const rand = 0.37;
    const envOf = (v: number): number => {
      const pow = mix(0.88, 1.22, fract(rand * 3.713 + 0.44));
      const envSin = Math.sin(Math.PI * Math.pow(clamp(v, 0.001, 0.999), pow));
      return 0.5 * Math.pow(envSin, mix(0.78, 1.3, smoothstepJS(0.3, 0.94, v)));
    };
    // 主齿峰相位带（y·56.55 − rand·6.28 ≡ 0 mod 2π）内扫描主+副齿联合峰（副齿相位错开——联合峰在带内偏移）
    const yPeakCenter = (2 * Math.PI * 4 + rand * 6.28) / 56.55;
    const yValley = (2 * Math.PI * 4 + Math.PI + rand * 6.28) / 56.55;
    expect(yValley).toBeGreaterThan(0.1);
    expect(yValley).toBeLessThan(0.85);
    const xProbe = envOf(yPeakCenter) + 0.008; // 包络外探针
    let aPeakMax = 0;
    for (let i = 0; i <= 40; i++) {
      const y = yPeakCenter + (i / 40 - 0.5) * 0.06; // 主齿峰半带宽内扫描
      aPeakMax = Math.max(aPeakMax, yedLeafAlphaJS(0.5 + xProbe, y, rand)); // px = xProbe（包络外）
    }
    const aValley = yedLeafAlphaJS(0.5 + xProbe, yValley, rand);
    expect(aValley).toBeLessThan(0.5); // 齿谷裁穿（包络外无载波补偿）
    expect(aPeakMax).toBeGreaterThanOrEqual(0.5); // 主+副齿联合峰刺出包络（锯齿外伸）
    expect(aPeakMax - aValley).toBeGreaterThanOrEqual(0.4); // 峰谷缘交替（重锯齿可辨）
  });

  it('两面区分（背面淡绿 ×(1.13,1.15,1.05)——R/G 主导 B 微抬无粉感）+ 两面糙度差 +0.07 + 透光 0.33 家族值域链内 + 亮黄绿透射色 + 脉型 8.5 对弱表达', () => {
    const canopy = assemble(track(createYedoensisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.fragmentShader).toContain('mix(vec3(1.13, 1.15, 1.05), vec3(1.0), float(gl_FrontFacing))'); // 背面淡绿（黄向无粉感）
    expect(canopy.fragmentShader).not.toContain('vec3(1.06, 1.05, 1.16)'); // 樟 glaucous 粉感背面不串种
    expect(canopy.fragmentShader).not.toContain('vec3(1.09, 1.10, 1.13)'); // 栾灰绿背面不串种
    expect(canopy.fragmentShader).not.toContain('vec3(1.10, 1.12, 1.04)'); // 榉浅绿背面不串种
    expect(canopy.fragmentShader).toContain('(1.0 - float(gl_FrontFacing)) * 0.07'); // 两面糙度差（下面沿脉疏柔毛）
    expect(canopy.fragmentShader).toContain('* 0.33;'); // 透光峰值 0.33（家族链内：国槐 0.325 < 东京樱花 ≤ 乌桕 0.33 < 银杏 0.34）
    expect(0.33).toBeGreaterThan(0.325);
    expect(0.33).toBeLessThanOrEqual(0.34);
    expect(canopy.fragmentShader).toContain('vec3(0.62, 0.94, 0.36)'); // 亮黄绿透射色
    expect(canopy.fragmentShader).toContain('yedLVP.y * 53.41'); // 侧脉载波 2π·8.5（「侧脉 7–10 对」读向）
    expect(canopy.fragmentShader).toContain('yedLVeinMid * 0.45 + yedLVeinLat * 0.30'); // 中脉 0.45 + 侧脉 0.30 弱表达
  });
});

describe('皮第 18 语言（灰–灰褐基 + 横向皮孔纹带 + 光泽——vs 栾第 7 点状皮孔差分）', () => {
  it('基色 #88867f 灰–灰褐（亮度链 榉 < 东京樱花 < 栾）+ 光泽档 roughness 0.60（< 家族光滑族 0.87——NC "Glossy bark" Verified）', () => {
    const bark = track(createYedoensisBarkMaterial());
    const hex = bark.color.getHex();
    expect(hex).toBe(0x88867f);
    const luma = (h: number): number => 0.299 * ((h >> 16) & 0xff) + 0.587 * ((h >> 8) & 0xff) + 0.114 * (h & 0xff);
    expect(luma(hex)).toBeGreaterThan(luma(0x787c72)); // 亮于榉灰绿
    expect(luma(hex)).toBeLessThan(luma(0x90928a)); // 暗于栾灰白（灰–灰褐中位）
    expect(bark.roughness).toBe(0.6); // 光泽档
    expect(bark.roughness).toBeLessThan(0.87); // < 家族光滑族（栾 0.87 / 榉 0.88）——第 18 语言镜面读向
    expect(bark.metalness).toBe(0);
  });

  it('横向皮孔纹带（18×64 格 u 向拉长 + 微斜错落 + 58% 格有带 + 深色）+ 干侧显纹门控 + 栾点状皮孔格不串种', () => {
    const { fragmentShader } = assemble(track(createYedoensisBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('vec2(vUv.x * 18.0, vUv.y * 64.0)'); // 纹带格（u 疏 v 密——横纹带密度）
    expect(fragmentShader).toContain('vec2(yedBF.x * 0.60, yedBF.y * 2.55 + yedBF.x * 0.30)'); // u 向拉长 ×4.2 + 微斜（横纹带形态）
    expect(fragmentShader).toContain('step(0.42, yedBR)'); // 58% 格有带
    expect(fragmentShader).toContain('vec3(0.76, 0.75, 0.73)'); // 深色纹带（prominence）
    expect(fragmentShader).toContain('1.0 - 0.62 * smoothstep(3.0, 4.8, vTreePos.y)'); // 干侧显纹（横纹显于干——上部弱表达）
    expect(fragmentShader).not.toContain('vec2(vUv.x * 52.0, vUv.y * 78.0)'); // 栾点状皮孔格不串种
    expect(fragmentShader).not.toContain('mix(1.0, 0.62, koeLDash)'); // 栾 v 向短条不串种
    expect(fragmentShader).toContain('roughnessFactor = clamp(0.60'); // 光泽底参进糙度链（纹带微糙）
  });

  it('小枝两档（fraxinus 先例口径）：淡紫褐 ×(1.05,0.99,1.03) / 嫩枝绿 ×(0.90,1.09,0.78)——高位 × 低弧长双门', () => {
    const { fragmentShader } = assemble(track(createYedoensisBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('smoothstep(3.8, 5.6, vTreePos.y) * (1.0 - smoothstep(0.45, 0.95, vUv.y))'); // 淡紫褐域（9.2584m 实测核对定档——3c 建议三段值保持）
    expect(fragmentShader).toContain('smoothstep(5.6, 7.4, vTreePos.y) * (1.0 - smoothstep(0.40, 0.90, vUv.y))'); // 嫩枝绿域
    expect(fragmentShader).toContain('vec3(1.05, 0.99, 1.03)'); // 小枝淡紫褐（FRPS Verified）
    expect(fragmentShader).toContain('vec3(0.90, 1.09, 0.78)'); // 嫩枝绿（FRPS Verified）
    expect(fragmentShader).not.toContain('Moss'); // 苔藓不做（不做不编造）
  });
});

describe('双卡 preset 双路由（结构分叉——非 T024 色相变体；几何侧按卡分源）', () => {
  it('foliage 卡：花域分支不编译（fragment 零花簇函数/零花色乘子）+ 叶域 GLSL 与 default 逐字同源（叶身份跨卡恒定）', () => {
    const def = assemble(track(createYedoensisCanopyMaterial()), THREE.ShaderLib.physical);
    const foliage = assemble(track(createYedoensisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    for (const gone of ['yedFlowerAlpha', 'yedFStrand', 'yedFSpread', 'yedFBudFrac', 'vec3(0.24, 0.12, 0.115)', 'vec3(0.97, 0.85, 0.885)']) {
      expect(foliage.fragmentShader, `foliage 不应含 ${gone}`).not.toContain(gone);
    }
    expect(foliage.fragmentShader).not.toContain('if (vUv.y >= 6.0) {'); // 叶域 only——无域分支
    expect(leafSdfOf(foliage.fragmentShader)).toBe(leafSdfOf(def.fragmentShader)); // 叶 SDF 两卡同源
    for (const kept of ['yedLHue', 'yedLShade', 'yedLVeinMid', 'vec3(1.13, 1.15, 1.05)']) {
      expect(foliage.fragmentShader, `foliage 应含 ${kept}`).toContain(kept); // 叶域配方段完整
    }
  });

  it('CROWN_PRESETS 增行对账（三处同源之二已锁）：default 行 = 花卡基色 / foliage 行 = 叶卡基色（第三处 meta swatch 归 3a 合并对账）', () => {
    const row = BROADLEAF_CANOPY_CROWN_PRESETS['asset_tree_yedoensis'];
    expect(row?.['default']?.crownColor).toBe(YEDOENSIS_FLOWER_CARD_COLOR); // 白粉晕花冠色
    expect(row?.['foliage']?.crownColor).toBe(YEDOENSIS_LEAF_CARD_COLOR); // 亮绿冠色
    expect(row?.['foliage']?.crownColor).not.toBe(row?.['default']?.crownColor); // 双卡语义链（花相/叶相）
  });

  it('未知卡 id 回退 default（值域校验归 Renderer resolvePoolKey 单一 choke point——工厂不做第二套校验）', () => {
    const variants = [
      track(createYedoensisCanopyMaterial()),
      track(createYedoensisCanopyMaterial('high')),
      track(createYedoensisCanopyMaterial('high', 'default')),
      track(createYedoensisCanopyMaterial('high', 'no-such-preset')),
    ];
    for (const material of variants) {
      expect(material.color.getHex()).toBe(YEDOENSIS_FLOWER_CARD_COLOR);
      expect(material.customProgramCacheKey()).toBe('yedoensis:canopy+dither');
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader); // GLSL 全文与现行一致
      expect(shader.fragmentShader).toBe(base.fragmentShader);
    }
  });

  it('bark 无 preset 参（干变不随卡——两卡同渲干皮）；depth 不随卡分叉（v 域双分支恒在——Runtime 跨卡共享一份）', () => {
    const depthHigh = assemble(track(createYedoensisCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depthHigh.fragmentShader).toContain('yedFlowerAlpha'); // 深度花簇分支恒在（default 卡几何消费）
    expect(depthHigh.fragmentShader).toContain('yedLeafAlpha'); // 叶分支恒在（foliage 卡几何消费）
    // bark 工厂签名无 preset（TS 签名层保证——调用面仅 level）
    const barkA = track(createYedoensisBarkMaterial());
    const barkB = track(createYedoensisBarkMaterial('high'));
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createYedoensisCanopyMaterial()), track(createYedoensisCanopyMaterial('high')), THREE.ShaderLib.physical],
      [track(createYedoensisCanopyMaterial('high', 'foliage')), track(createYedoensisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical],
      [track(createYedoensisBarkMaterial()), track(createYedoensisBarkMaterial('high')), THREE.ShaderLib.physical],
      [track(createYedoensisCanopyDepthMaterial()), track(createYedoensisCanopyDepthMaterial('high')), THREE.ShaderLib.depth],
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
    expectKey(track(createYedoensisCanopyMaterial()), 'yedoensis:canopy+dither');
    expectKey(track(createYedoensisCanopyMaterial('mid')), 'yedoensis:canopy:mid+dither');
    expectKey(track(createYedoensisCanopyMaterial('low')), 'yedoensis:canopy:low+dither');
    expectKey(track(createYedoensisCanopyMaterial('high', 'foliage')), 'yedoensis:canopy:foliage+dither');
    expectKey(track(createYedoensisCanopyMaterial('mid', 'foliage')), 'yedoensis:canopy:mid:foliage+dither');
    expectKey(track(createYedoensisCanopyMaterial('low', 'foliage')), 'yedoensis:canopy:low:foliage+dither');
    expectKey(track(createYedoensisBarkMaterial()), 'yedoensis:bark+dither');
    expectKey(track(createYedoensisBarkMaterial('mid')), 'yedoensis:bark:mid+dither');
    expectKey(track(createYedoensisBarkMaterial('low')), 'yedoensis:bark:low+dither');
    expectKey(track(createYedoensisCanopyDepthMaterial()), 'yedoensis:canopy-depth');
    expectKey(track(createYedoensisCanopyDepthMaterial('mid')), 'yedoensis:canopy-depth:mid');
    expectKey(track(createYedoensisCanopyDepthMaterial('low')), 'yedoensis:canopy-depth:low');
    expect(keys.size).toBe(12);
  });

  it('canopy Mid：花域 SIMPLE（朵级格随档去）+ 叶域全形（重锯齿保留——辨识差）+ 去叶脉/叶团/花透射；Low：叶 SDF_LOW（去载波）+ 去透射 + 片元零噪声', () => {
    const high = assemble(track(createYedoensisCanopyMaterial()), THREE.ShaderLib.physical);
    const mid = assemble(track(createYedoensisCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createYedoensisCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(flowerOf(mid.fragmentShader)).not.toBe(flowerOf(high.fragmentShader)); // Mid 花域 = SIMPLE（换字符串）
    for (const gone of ['yedFBp', 'yedFRe5', 'yedFC5', 'yedFRot', 'yedFBudR']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}（朵级格随档去）`).not.toContain(gone);
    }
    for (const gone of ['yedLVeinMid', 'yedLVeinLat', 'yedClumpR = facVnoise']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('yedCardAlpha * 0.18'); // 花域弱透射 Mid 保留（逆光花冠中距读向——与叶透射同 High/Mid 档）
    expect(mid.fragmentShader).toContain('yedLP.y * 56.55'); // 叶域重锯齿保留（Mid = High 全形）
    expect(leafSdfOf(mid.fragmentShader)).toBe(leafSdfOf(high.fragmentShader));
    // Low
    expect(leafSdfOf(low.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Low = SDF_LOW
    expect(leafSdfOf(low.fragmentShader)).not.toContain('56.55'); // 去载波（锯齿细化）
    expect(leafSdfOf(low.fragmentShader)).toContain('mix(0.88, 1.22'); // 包络逐字同源
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // 去透光
    expect(count(mid.fragmentShader, 'facVnoise(')).toBe(3); // Mid 片元零噪声（库 3 死码）
    expect(count(low.fragmentShader, 'facVnoise(')).toBe(3);
  });

  it('皮 Mid：去干基暗化（低调项）；纹带/小枝两档保留（中距身份）。皮 Low：色调均值化 + 嫩枝绿档保留（远距剪影项）', () => {
    const mid = assemble(track(createYedoensisBarkMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('yedBand'); // 纹带保留
    expect(mid.fragmentShader).toContain('vec3(1.05, 0.99, 1.03)'); // 小枝两档保留
    expect(mid.fragmentShader).not.toContain('smoothstep(0.4, 2.0, vTreePos.y)'); // 干基暗化随档去
    const low = assemble(track(createYedoensisBarkMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('yedBand'); // 纹带远距亚像素去
    expect(low.fragmentShader).toContain('vec3(0.90, 1.09, 0.78)'); // 嫩枝绿档保留（结构剪影项三档保留）
    expect(low.fragmentShader).toContain('vec3(1.0);'); // 色调均值化常量
  });

  it('深度分档：Mid = High SDF 全形 / Low = SDF_LOW（表面/影档内一致）；三档零噪声库 + 花簇 SIMPLE 三档同体', () => {
    const high = assemble(track(createYedoensisCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const mid = assemble(track(createYedoensisCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    const low = assemble(track(createYedoensisCanopyDepthMaterial('low')), THREE.ShaderLib.depth);
    expect(leafSdfOf(mid.fragmentShader)).toBe(leafSdfOf(high.fragmentShader)); // Mid = High 全形（含重锯齿）
    expect(leafSdfOf(low.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Low = SDF_LOW
    for (const shader of [high, mid, low]) {
      expect(shader.fragmentShader).toContain('yedFlowerAlpha'); // 花簇 SIMPLE 三档在位
      expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 三档深度零噪声库
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const surface = assemble(track(createYedoensisCanopyMaterial(level)), THREE.ShaderLib.physical);
      const depthShader = assemble(track(createYedoensisCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depthShader.fragmentShader)); // 表面/影档内叶形一致
    }
  });

  it('uTime 桥接三档两卡不缺位', () => {
    for (const make of [createYedoensisCanopyMaterial, createYedoensisBarkMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    const foliage = track(createYedoensisCanopyMaterial('mid', 'foliage'));
    expect(materialUniformsOf(foliage).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createYedoensisCanopyMaterial());
    const b = track(createYedoensisCanopyMaterial());
    const barkA = track(createYedoensisBarkMaterial());
    const barkB = track(createYedoensisBarkMaterial());
    expect(a).not.toBe(b);
    expect(barkA).not.toBe(barkB);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
    expect(new Set([a.customProgramCacheKey(), barkA.customProgramCacheKey(), track(createYedoensisCanopyDepthMaterial()).customProgramCacheKey()]).size).toBe(3);
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // uTime 桥接对象实例独立（dispose 安全）
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图；roughness 域覆写（叶 0.66 底参 / 花 0.74）', () => {
    const canopy = track(createYedoensisCanopyMaterial());
    expect(canopy.metalness).toBe(0);
    expect(canopy.roughness).toBe(0.66); // 叶域底参
    expect(canopy.map).toBeNull(); // 零贴图（D13）
    const shader = assemble(canopy, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('roughnessFactor = 0.74;'); // 花瓣微泽（域覆写）
  });
});

describe('成本记账（10 万实例每像素预算：canopy High 最重路径 ≈9× / bark High ≈4× / 深度 ≈5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High/Mid/Low（两卡）1/0/0 处；bark High/Mid 1 处 / Low 0 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    expect(count(assemble(track(createYedoensisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1
    expect(count(assemble(track(createYedoensisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createYedoensisCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    expect(count(assemble(track(createYedoensisCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    expect(count(assemble(track(createYedoensisBarkMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 色调微变 1
    expect(count(assemble(track(createYedoensisBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const make of [createYedoensisCanopyMaterial, createYedoensisBarkMaterial]) {
      expect(count(assemble(track(make()), THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
  });

  it('全源零循环/零纹理采样/零三角函数反函数调用（梳/团/五瓣场全 ALU——成本纪律）', () => {
    const shaders = [
      assemble(track(createYedoensisCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createYedoensisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical),
      assemble(track(createYedoensisBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createYedoensisCanopyDepthMaterial()), THREE.ShaderLib.depth),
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
    for (const make of [createYedoensisCanopyMaterial, createYedoensisBarkMaterial, createYedoensisCanopyDepthMaterial]) {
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
    const canopy = track(createYedoensisCanopyMaterial());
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
    const depth = track(createYedoensisCanopyDepthMaterial());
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
    const canopy = track(createYedoensisCanopyMaterial());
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
    const bark = track(createYedoensisBarkMaterial());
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
    for (const material of [track(createYedoensisCanopyMaterial()), track(createYedoensisCanopyMaterial('high', 'foliage')), track(createYedoensisBarkMaterial())]) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(braceDelta(expandIncludes(shader.fragmentShader))).toBe(pristinePhysicalFragment);
      expect(braceDelta(shader.vertexShader)).toBe(pristinePhysicalVertex);
    }
    const depth = assemble(track(createYedoensisCanopyDepthMaterial()), THREE.ShaderLib.depth);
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
    const material = track(createYedoensisCanopyMaterial());
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
    clock.apply(scene);
    expect(materialUniformsOf(material).uTime!.value).toBeCloseTo(0.5, 10); // 静止在冻结帧
  });
});
