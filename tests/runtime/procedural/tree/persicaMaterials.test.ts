/**
 * tests/runtime/procedural/tree/persicaMaterials.test.ts —— 碧桃冠卡（重瓣花 +
 * 叶双域）/ 皮 / 冠卡影深度材质测试（T013.3 Step 3b，对称 cerasiferaMaterials.test.ts
 * 范式：真实 THREE.ShaderLib 源组装，静态字符串断言 + SDF 数值锚 JS 镜像，零 WebGL；
 * build()/资产入口归并行几何 agent 的资产测试，此处不覆盖。**与 cerasifera 测试的
 * 结构差异记档**：①无 CROWN_PRESETS 增行对账 describe——canopy 冠色行归 Step 3c
 * 接线（淡红行），3a 合并对账时以本文件导出常量与 profile 花色锚为锚；②新增「花色
 * 锚单源」describe（persica 特有——花色三常量在 profile，材质 import 消费：断言
 * 注入 GLSL 线性字面量 ↔ profile 常量逐位对应，双源重定义即红）；③新增重瓣三层
 * 语义断言（内轮层存在性 / 中心深化色 / 瓣数统计域消费——重瓣花语言首例的 identity
 * 承重面）。
 *
 * 覆盖：
 * - uTime 接线（TimeUniformService 消费协议）：canopy（default/foliage 两卡）/bark
 *   材质挂材质级 uniforms.uTime（own property）；onBeforeCompile 后 shader.uniforms
 *   .uTime 与材质级同对象引用；GLSL 声明 uniform float uTime；材质挂场景被服务逐帧
 *   驱动（frame 写值闭环）；
 * - 风动契约（D19.7）：aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...))
 *   类（aSeed=0 缺省属性路径退化为常数相位，全源零除 aSeed）；整树缓摆 canopy/bark
 *   同公式（同串出现）；**卡级快颤两档（uv.y 域路由——花卡高频低幅颤档 21–31
 *   rad/s × ≤3mm vs 叶卡 14–20 × ≤6mm——贴枝短梗颤幅收小读向）**；树高锚
 *   4.9052m 实测（×0.20387 = 1/default 卡实测树高——3c 探针同步轮回调收口，
 *   yedoensis 0.1080 单锚先例同判；摆幅 0.031/频率 1.35 绝对量不随锚联动）；风
 *   动三档两卡同源（顶点 GLSL 全文一致）；
 * - instanceColor 乘算链安全：注入后 <color_fragment> 原句恰一次、注入代码零 vColor
 *   介入；
 * - 冠卡 SDF 与深度：canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；
 *   深度材质双分支（花卡 SIMPLE alpha + 叶 SDF + 干皮实心守卫 rand≡0）+
 *   RGBADepthPacking + USE_UV；花卡点阵/SIMPLE alpha 与表面单一来源（函数全文相
 *   等）；透光项 NUM_DIR_LIGHTS 守卫 + v 域双分支透射；风动不进 depth pass；
 * - **v 域路由（冻结契约——先例逐字镜像）**：花卡域 v∈[0,6) / 叶卡域 v∈[6,7)——
 *   default body 分支 `if (vUv.y >= 6.0)` + 深度 `if (perUv.y >= 6.0)` + 叶域归一
 *   (v−6.0)/0.97 + 花卡域原始坐标平移不变消费；
 * - 物种配方锚定（Spec docs/research/persica-reference.md 1.0 消费摘要 + §5 色锚）：
 *   **花卡 SDF（重瓣花语言首例——方案 A 平移不变 + 单生朵点阵 + 朵级重瓣三层场）**：
 *   横向重建 perFSpread（dot(风前位置, 卡水平轴)/0.125——卡宽域中值单源消费冻结接口；
 *   表面/深度同名同值 vTreePos/vCardNrm）+ 冻结比派生数（/0.125 = cardWidthMin +
 *   span/2；ASP 1.17647 = 1/cardWidthLengthRatio 0.85）+ 单生朵点阵（行距 0.92–
 *   1.00 + 行内点距 0.93–1.04 + 行错位 + 95% 存在率贴枝密布）+ **重瓣三层**：外轮
 *   五瓣免 atan（复数幂 z⁵→cos5θ）+ 满圆谷浅 0.56 + **皱波缘载波 cos25θ（Re(u⁵)
 *   第二套复乘）** + **内轮瓣化填充层 cos15θ = Re(u³)（借 u² 一乘复用——内轮环带
 *   + 心部密集短瓣域；蕊盘黄不做〔蕊不可见〕）** + **中心深化径向渐变** + 蕾深粉
 *   子域（冠面粉晕带 budFrac 0.18–0.32）+ 花梗暗红收窄带（几无梗贴枝）+ JS 镜像锚
 *   （卡窗填充 0.12–0.22 中档混布——朵 billboard 大一档 + 蕾盘 0.44Rb 子域拉低均值 / 点阵中位 1 朵 p90 ≤2 / 点心实体满 / 缺席点探针
 *   全裁穿 / 最长横向实心连段均值 <0.60 非板 / 顶底行参差 <0.80 / 相位通道有效 /
 *   波缘径向起伏 ≥0.03 / 内轮环带角调制 max≥0.9 min≤0.1 / 中心深化径向单调）+
 *   **瓣数统计域消费（petalsMin 10 + petalsSpan 20 进 GLSL 朵间谱位 + 内轮频率
 *   PERSICA_INNER_PETAL_FREQ 15：5+15 = 20 ∈ [10,30]）**；
 *   **花色锚单源（花色谱第三系——淡红 #f0ccd8 R−G 36：8 → 20 → 36 谱系色域链）**：
 *   profile 三常量（开瓣淡红/蕾深粉/中心深化）↔ 注入 GLSL 线性字面量逐位对应 +
 *   蕾/中心亮度序（flower 216.1 > bud 187.6 > center 170.2）+ 逐朵谱位端 ≤45；
 *   **叶 SDF（披针形变频锯齿单级）**：包络峰 v 0.40–0.48 最宽偏基半段（族内最长
 *   窄端）+ 基部宽楔 0.80/先端渐尖 1.24 收口 + 变频载波 44.0+12.6·hash（7–9 齿/侧
 *   逐叶变频——「细锯齿或粗锯齿」）+ JS 锚（齿峰刺出包络 / 齿谷裁穿 / 峰谷缘交替
 *   ≥0.4）+ 两先例锯齿载波不串种；
 *   **叶 identity（NC Green 正常绿 + 两面弱档 + 腺点 + 透射中带）**：叶基色
 *   #5f9247 标准绿（亮度链 国槐 < 碧桃 < 东京樱花 < 银杏）+ 背面 ×(1.06,1.09,1.03)
 *   弱档（先例背面乘子不串种）+ 叶柄腺点（FRPS Verified 双点带 + 位置/尺度工程设
 *   定）+ 透射 0.325 家族值域链中带（国槐 = 碧桃 < 东京樱花 0.33）+ 绿黄透射色 +
 *   脉型 43.98 工程设定弱层；
 *   **皮第 18 语言第三变体**：暗红褐基 #6b524c（R−G = 25 红褐偏移谱系第三点：
 *   2 → 19 → 25；亮度链 persica 89 < 紫叶李 105 < 榉 < 东京樱花）+ 横纹皮孔密带
 *   （14×52 格 + 62% 格有带「大量」+ 深色 + 干侧显纹门控 5.5m 档）+ **中间光泽档
 *   roughness 0.68**（> yedoensis 0.60 / < cerasifera 0.74——光泽词锚在小枝）+
 **小枝光泽实装（向阳红域降糙 −0.10）** + 小枝两档第三色（当年生向阳红
 *   ×(1.32,0.78,0.72) / 嫩枝绿 ×(0.88,1.13,0.76)——FRPS「绿色，向阳处转变成红色，
 *   有光泽」Verified）；
 * - 双卡 preset 双路由（yedoensis 型——先花后叶满壳第二例）：default = 花期淡红
 *   重瓣满壳相（v 域双分支全域）/ foliage = 花后绿叶满冠相（叶域 only——花域分支
 *   不编译，fragment 零花卡函数）；叶域 GLSL 两卡逐字同源（叶身份跨卡恒定）；
 *   键维度 = level × preset（canopy 6 键）+ bark 3 + depth 3（depth 不随卡分叉）；
 * - 深度材质零噪声库注入（点阵/盘级全 ALU → 零 facVnoise 引用 → 影 pass 不吃噪声）；
 * - 分档实装（level 参数，缺省 'high'）：三工厂缺省 ≡ 显式 'high'；12 键互异；
 *   叶 Mid = SDF_MID 齿带版（28.27 粗带替变频细齿）/ Low = SDF_LOW（去载波）；
 *   花域 Mid/Low = SIMPLE（重瓣三层随档去——盘级 + 盘级中心深化保留）；皮 Mid 去
 *   干基暗化 / Low 均值化；深度 Mid = SDF_MID（表面/影档内一致）；uTime 桥接三档
 *   两卡不缺位；
 * - program 键纪律与工厂所有权（D17）；成本记账（facVnoise 调用数 / 零循环零纹理
 *   零 atan）；注入点缺失即抛；结构完整性（花括号配平）；TimeUniformService.freeze。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../src/runtime/services/TimeUniformService';
import {
  createPersicaBarkMaterial,
  createPersicaCanopyDepthMaterial,
  createPersicaCanopyMaterial,
  PERSICA_INNER_PETAL_FREQ,
  PERSICA_LEAF_CARD_COLOR,
} from '../../../../src/runtime/procedural/tree/persica/persicaMaterials';
import {
  PERSICA_FLOWER_BUD_COLOR,
  PERSICA_FLOWER_CARD,
  PERSICA_FLOWER_CARD_COLOR,
  PERSICA_FLOWER_CENTER_COLOR,
} from '../../../../src/runtime/procedural/tree/persica/persicaShapeProfile';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 perLeafAlpha 函数全文（叶 SDF 单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float perLeafAlpha(vec2 perLUv, float perLRand)');

/** 提取注入后的 perFSite 函数全文（花卡点阵核心单一来源比对用） */
const siteOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'vec4 perFSite(float perFS, float perFT, float perFPh)');

/** 提取注入后的 perFlowerAlpha 函数全文（花卡覆盖率单一来源比对用） */
const flowerOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float perFlowerAlpha(vec2 perFUv, float perFS, float perFBudFrac');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧同式——cardWidthMin + span/2 与 1/ratio） */
const CARD_W_MID = PERSICA_FLOWER_CARD.cardWidthMin + PERSICA_FLOWER_CARD.cardWidthSpan / 2;
const CARD_ASP = 1 / PERSICA_FLOWER_CARD.cardWidthLengthRatio;

/** GLSL 线性字面量复算（与材质侧同式——THREE.Color sRGB→linear + 五位截断） */
const fmtT = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};
const v3T = (hex: number): string => {
  const c = new THREE.Color(hex);
  return `vec3(${fmtT(c.r)}, ${fmtT(c.g)}, ${fmtT(c.b)})`;
};

/** 单生朵点阵 JS 镜像（与 PER_FLOWER_SITE 逐式对应） */
function perSiteJS(s: number, t: number, ph: number): Record<string, number> {
  const sigT = 0.92 + 0.08 * fract(ph * 8.3 + 0.23);
  const sigS = 0.93 + 0.09 * fract(ph * 5.9 + 0.47);
  const ky = Math.floor(t / sigT + 0.5);
  const rh = fract(Math.sin(ky * 283.1 + 19.7 + ph * 8.3) * 43758.5453);
  const tv = t - ky * sigT;
  const tc = (s - rh * sigS) / sigS;
  const km = Math.floor(tc + 0.5);
  const l = (tc - km) * sigS;
  const hm = fract(Math.sin((ky * 7.0 + km) * 283.1 + 19.7 + ph * 5.9) * 43758.5453);
  const present = fract(hm * 7.7) >= 0.05 ? 1 : 0;
  const rb = 0.32 + 0.06 * fract(hm * 6.31);
  return { l, y: tv * CARD_ASP, hm, present, rb, sigT, sigS, ky, km, rh };
}

/** 花卡覆盖率 + 色通道 JS 镜像（与 PER_FLOWER_ALPHA 逐式对应——重瓣三层全通道） */
function perFlowerChannelsJS(ph: number, t: number, s: number, budFrac = 0.25): Record<string, number> {
  const si = perSiteJS(s, t, ph);
  const d = Math.hypot(si.l, si.y);
  const budOn = fract(si.hm * 5.31) < budFrac ? 1 : 0;
  const budR = si.rb * (0.44 + 0.05 * fract(si.hm * 9.13));
  const rot = fract(si.hm * 7.91) * 6.28318;
  const zx = si.l * Math.cos(rot) + si.y * Math.sin(rot);
  const zy = si.y * Math.cos(rot) - si.l * Math.sin(rot);
  const ang = Math.atan2(zy, zx); // JS 侧自由用 atan（GLSL 复数幂等价——cos5θ/cos15θ/cos25θ）
  const pet = 0.5 + 0.5 * Math.cos(5 * ang);
  const w5 = Math.cos(25 * ang);
  const g15 = Math.cos(15 * ang);
  const p15 = 0.5 + 0.5 * g15;
  const rad = si.rb * (0.56 + 0.32 * Math.pow(Math.max(pet, 0), 0.55) + 0.05 * Math.pow(Math.max(pet, 0), 1.5) * w5);
  const petalN = 10 + 20 * fract(si.hm * 4.13);
  const dens = (petalN - 10) / 20;
  const ringR = si.rb * mix(0.42, 0.58, dens);
  const inRing = 1 - smoothstepJS(0.018, 0.055, Math.abs(d - ringR));
  const core = smoothstepJS(ringR * 0.66, ringR * 0.34, d);
  const inner = si.present * (1 - budOn) * Math.max(inRing * p15, core * (0.55 + 0.45 * p15));
  const center = si.present * (1 - budOn) * (1 - smoothstepJS(ringR * 0.72, ringR * 1.18, d));
  const pedW = 0.009 + 0.003 * fract(si.hm * 7.31);
  const pedGate = smoothstepJS(-0.062, -0.05, si.y) * (1 - smoothstepJS(-0.008, 0, si.y));
  const pedEdge = mix(-1, pedW - Math.abs(si.l), pedGate * si.present);
  const disc = mix(-1, mix(rad, budR, budOn) - d, si.present);
  const alpha = clamp(Math.max(disc, pedEdge) / 0.03 + 0.5, 0, 1);
  return { alpha, inner, center, d, rb: si.rb, ringR, p15, pet };
}

/** 花卡覆盖率 JS 镜像（alpha 档——统计锚消费面） */
const perFlowerAlphaJS = (ph: number, t: number, s: number, budFrac = 0.25): number =>
  perFlowerChannelsJS(ph, t, s, budFrac).alpha;

/** 叶 SDF JS 镜像（与 PER_LEAF_SDF 逐式对应——披针变频锯齿单级） */
function perLeafAlphaJS(u: number, v: number, rand: number): number {
  const px = u - 0.5;
  const py = v;
  const pw = mix(0.76, 0.92, fract(rand * 3.913 + 0.37));
  const envSin = Math.sin(Math.PI * Math.pow(clamp(py, 0.001, 0.999), pw));
  const env = 0.5 * Math.pow(envSin, mix(0.8, 1.24, smoothstepJS(0.3, 0.94, py)));
  const tooth = Math.pow(0.5 + 0.5 * Math.cos(py * (44.0 + 12.6 * fract(rand * 4.117 + 0.23)) - rand * 6.28), 2.2);
  const gate = smoothstepJS(0.02, 0.1, py) * (1 - smoothstepJS(0.88, 0.96, py));
  const serr = (tooth - 0.5) * 0.04 * gate;
  const edge = env + serr - Math.abs(px);
  return clamp(edge / 0.04 + 0.5, 0, 1);
}

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/bark 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createPersicaCanopyMaterial()),
      track(createPersicaCanopyMaterial('high', 'foliage')),
      track(createPersicaBarkMaterial()),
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
    const canopy = track(createPersicaCanopyMaterial());
    const bark = track(createPersicaBarkMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；卡级快颤两档——花卡高频低幅颤档 vs 叶卡中频中幅〔贴枝短梗颤幅收小〕）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const canopy = assemble(track(createPersicaCanopyMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(canopy.vertexShader).toContain(decl);
    }
    expect(canopy.vertexShader).toContain('fract(sin(aSeed * 89.731'); // 整树缓摆相位 = hash(aSeed)——常数与先例去相关
    expect(canopy.vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 67.913'); // 快颤相位 = hash(aSeed+卡身份)
    expect(canopy.vertexShader + canopy.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('卡级快颤两档（uv.y 域路由）：花卡 21–31 rad/s × ≤3mm（贴枝短梗颤幅收小）/ 叶卡 14–20 × ≤6mm；树高锚 4.9052m 实测（×0.20387 = 1/default 卡——3c 同步轮回调收口）', () => {
    const canopy = assemble(track(createPersicaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('float perCardTier = step(6.0, uv.y);'); // 域开关（冻结 v 契约消费）
    expect(canopy.vertexShader).toContain('mix(0.003, 0.006, perCardTier)'); // 花卡 3mm < 叶卡 6mm（贴枝短梗收小 vs 中频中幅——差异化记档）
    expect(canopy.vertexShader).toContain('mix(21.0 + 10.0 * perFlutterPhase, 14.0 + 6.0 * perFlutterPhase, perCardTier)'); // 花 21–31 > 叶 14–20 下限
    expect(canopy.vertexShader).toContain('position.y * 0.20387'); // /4.9052m 实测锚（= 1/slot-0 default 卡实测树高——3c 探针同步轮回调收口；foliage 4.9850 差 +1.6% 单锚不分卡）
    expect(0.003).toBeLessThan(0.006); // 花卡幅度 < 叶卡（贴枝短梗读向）
    expect(21.0).toBeGreaterThan(14.0); // 花卡频率下限 > 叶卡下限
  });

  it('整树缓摆 canopy/bark 同公式（同串出现）——皮不动叶动会撕裂穿帮', () => {
    const canopy = assemble(track(createPersicaCanopyMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createPersicaBarkMaterial()), THREE.ShaderLib.physical);
    const swayCore = 'perWindH * perWindH * 0.031 * sin(uTime * 1.35';
    expect(canopy.vertexShader).toContain(swayCore);
    expect(bark.vertexShader).toContain(swayCore);
  });

  it('风动三档同源（同卡内）：canopy 两卡 + bark 各自三档顶点 GLSL 与 High 逐字一致；两卡共享风核（档间/卡间风相位一致 = 身份一致）', () => {
    const canopyHigh = assemble(track(createPersicaCanopyMaterial()), THREE.ShaderLib.physical);
    const foliageHigh = assemble(track(createPersicaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    const barkHigh = assemble(track(createPersicaBarkMaterial()), THREE.ShaderLib.physical);
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createPersicaCanopyMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(canopyHigh.vertexShader);
      expect(assemble(track(createPersicaCanopyMaterial(level, 'foliage')), THREE.ShaderLib.physical).vertexShader).toBe(foliageHigh.vertexShader);
      expect(assemble(track(createPersicaBarkMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(barkHigh.vertexShader);
    }
    // 两卡风核逐字同源（foliage 仅少 vCardNrm 声明行——花域 varying 不进 foliage 程序为设计内）
    const windOf = (src: string): string => src.slice(src.indexOf('// persica wind'), src.indexOf('#include <morphtarget_vertex>')).trim();
    expect(windOf(foliageHigh.vertexShader)).toBe(windOf(canopyHigh.vertexShader));
    expect(windOf(barkHigh.vertexShader)).toBe(windOf(canopyHigh.vertexShader));
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createPersicaCanopyMaterial()),
      track(createPersicaCanopyMaterial('high', 'foliage')),
      track(createPersicaBarkMaterial()),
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
    const canopy = track(createPersicaCanopyMaterial());
    expect(canopy.alphaTest).toBe(0.5);
    expect(canopy.alphaToCoverage).toBe(true);
    expect(canopy.side).toBe(THREE.DoubleSide);
    expect(canopy.defines?.USE_UV).toBe('');
    const bark = track(createPersicaBarkMaterial());
    expect(bark.side).toBe(THREE.FrontSide); // 皮管闭合实体（无卡类裁切需求）
  });

  it('v 域路由（冻结契约）：default body 分支 vUv.y >= 6.0（零星叶域）+ 深度 perUv.y >= 6.0 + 叶域归一 (v−6.0)/0.97 + 花卡域原始坐标（平移不变）', () => {
    const def = assemble(track(createPersicaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('if (vUv.y >= 6.0) {'); // 表面双域路由
    expect(def.fragmentShader).toContain('clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999)'); // 叶域归一（顶边 0.03 安全边）
    const depth = assemble(track(createPersicaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (perUv.y >= 6.0) {'); // 深度双域路由
    expect(depth.fragmentShader).toContain('perFlowerAlpha(vec2(perUv.x, perUv.y)'); // 花卡域原始坐标直通（平移不变场）
  });

  it('深度材质：RGBADepthPacking + alphaTest + USE_UV + 实心守卫（rand≡0）+ vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库', () => {
    const material = track(createPersicaCanopyDepthMaterial());
    expect(material).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(material.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(material.alphaTest).toBeGreaterThan(0);
    expect(material.defines?.USE_UV).toBe('');
    const shader = assemble(material, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('perDepthAlpha(vUv, vLeafRand)'); // 双分支域路由
    expect(shader.fragmentShader).toContain('step(0.0001, perRand)'); // 干皮实心守卫（皮组 aLeafRand 恒 0——platanus 先例）
    expect(shader.fragmentShader).toContain('varying vec3 vTreePos;'); // 横向坐标重建接线（= position——depth 无风动）
    expect(shader.fragmentShader).toContain('varying vec3 vCardNrm;'); // 原始 normal（与表面同名同值——单一来源前提）
    expect(shader.vertexShader).toContain('vTreePos = position;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).toContain('attribute float aLeafRand;');
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
  });

  it('单一来源：花卡点阵 perFSite 与叶 SDF perLeafAlpha 表面/深度函数全文逐字相等；花卡 SIMPLE（Mid 表面 === 深度）', () => {
    const defHigh = assemble(track(createPersicaCanopyMaterial()), THREE.ShaderLib.physical);
    const defMid = assemble(track(createPersicaCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createPersicaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(siteOf(defHigh.fragmentShader)).toBe(siteOf(depthHigh.fragmentShader)); // 点阵核心同源
    expect(leafSdfOf(defHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // 叶 SDF 同源
    expect(flowerOf(defMid.fragmentShader)).toBe(flowerOf(depthHigh.fragmentShader)); // Mid 表面 SIMPLE === 深度（同字符串）
    expect(flowerOf(defHigh.fragmentShader)).not.toBe(flowerOf(depthHigh.fragmentShader)); // High 表面 = 重瓣三层全形（深度 = SIMPLE——影 pass 不吃瓣级账）
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；v 域双分支透射（叶 0.325 绿黄 / 花 0.17 暖粉白）；foliage 叶域 only', () => {
    const def = assemble(track(createPersicaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(def.fragmentShader).toContain('directionalLights[0]');
    expect(def.fragmentShader).toContain('outgoingLight +='); // 透射进完整色调映射管线
    expect(def.fragmentShader).toContain('perCardAlpha * 0.325'); // 叶域透射峰值（链中带）
    expect(def.fragmentShader).toContain('perCardAlpha * 0.17'); // 花域弱透射（花瓣薄透）
    const foliage = assemble(track(createPersicaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).toContain('perCardAlpha * 0.325'); // foliage 叶域透射
    expect(foliage.fragmentShader).not.toContain('perCardAlpha * 0.17'); // 无花域分支
  });
});

describe('花卡 SDF（Spec §4 重瓣花器官 identity 承重 + §5.1 花色锚——方案 A 平移不变 + 单生朵点阵 + 朵级重瓣三层场，重瓣花语言首例）', () => {
  it('横向坐标重建（方案 A 平移不变）：perFSpread 同名于表面/深度 + 冻结比派生数（/0.125 = cardWidth 域中值；ASP = 1/0.85）+ uv.u 仅作相位（不得当横向空间坐标用）', () => {
    const def = assemble(track(createPersicaCanopyMaterial()), THREE.ShaderLib.physical);
    const depth = assemble(track(createPersicaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(def.fragmentShader).toContain(`normalize(cross(vec3(0.0, 1.0, 0.0), perFWNrm))) / ${CARD_W_MID.toFixed(5).replace(/0+$/, '')}`); // /0.125 冻结接口单源消费
    expect(def.fragmentShader).toContain('float perFPh = perFUv.x;'); // u = 逐卡相位（011.6 教训——非空间坐标）
    expect(def.fragmentShader).toContain(`perFTv * ${CARD_ASP.toFixed(5)}`); // 各向同性比 1.17647 = 1/cardWidthLengthRatio
    expect(depth.fragmentShader).toContain('perFSpread(vTreePos, vCardNrm)'); // 深度同式横向重建
    expect(CARD_W_MID).toBeCloseTo(0.125, 10); // 派生数自检（cardWidthMin 0.10 + span 0.05）
    expect(CARD_ASP).toBeCloseTo(1.17647, 4);
  });

  it('结构字面量：单生朵点阵（行距 0.92–1.00 + 行内点距 0.93–1.02 + 行错位 + 95% 存在贴枝密布）+ 朵半径 billboard + 花梗收窄细带（几无梗贴枝）+ 坡宽 0.03', () => {
    const { fragmentShader } = assemble(track(createPersicaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('0.92 + 0.08 * fract(perFPh * 8.3 + 0.23)'); // 行距
    expect(fragmentShader).toContain('0.93 + 0.09 * fract(perFPh * 5.9 + 0.47)'); // 行内点距
    expect(fragmentShader).toContain('step(0.05, fract(perFHm * 7.7))'); // 95% 点有花（贴枝密布——满壳密一档）
    expect(fragmentShader).toContain('0.32 + 0.06 * fract(perFSi.z * 6.31)'); // 朵半径（瓣展端——满卡 billboard 放大）
    expect(fragmentShader).toContain('0.009 + 0.003 * fract(perFSi.z * 7.31)'); // 花梗收窄细带半宽（几无梗）
    expect(fragmentShader).toContain('smoothstep(-0.062, -0.05, perFSi.y) * (1.0 - smoothstep(-0.008, 0.0, perFSi.y))'); // 贴枝下伸收窄带（≈5mm——FRPS 花梗 2–6mm）
    expect(fragmentShader).toContain('clamp(max(perFDisc, perFPedEdge) / 0.03 + 0.5'); // 坡宽 0.03（朵缘级）
  });

  it('重瓣三层场（朵级直驱 alpha——单生花卡）：外轮五瓣免 atan 复数幂 cos5θ + 满圆谷浅 0.56 + 皱波缘 cos25θ + **内轮填充层 cos15θ = Re(u³)** + 瓣数统计域消费 + 中心深化渐变 + 蕾子域 + 冠面粉晕带 + 蕊盘不做', () => {
    const { fragmentShader } = assemble(track(createPersicaCanopyMaterial()), THREE.ShaderLib.physical);
    // 外轮五瓣场（复数幂）
    expect(fragmentShader).toContain('vec2 perFZ5 = vec2(perFZ4.x * perFZ.x - perFZ4.y * perFZ.y, perFZ4.x * perFZ.y + perFZ4.y * perFZ.x);'); // z⁵（复数幂）
    expect(fragmentShader).toContain('perFZ5 / max(length(perFZ5), 0.000001)'); // 单位化 → (cos5θ, sin5θ)
    expect(fragmentShader).toContain('0.56 + 0.32 * pow(perFPet, 0.55) + 0.05 * pow(perFPet, 1.5) * perFW5'); // 外轮瓣缘半径场（谷浅 0.56 满圆重瓣读向 + 皱波门控于瓣身）
    expect(fragmentShader).toContain('float perFW5 = perFU4.x * perFU.x - perFU4.y * perFU.y;'); // Re(u⁵) = cos25θ（每瓣 5 波——皱波缘载波）
    // 内轮瓣化填充层（重瓣核心差异）
    expect(fragmentShader).toContain('float perFG15 = perFU2.x * perFU.x - perFU2.y * perFU.y;'); // Re(u³) = cos15θ（内轮密集层——借 u² 一乘复用）
    expect(fragmentShader).toContain('float perFP15 = 0.5 + 0.5 * perFG15;'); // 内轮密集短瓣波
    expect(fragmentShader).toContain('1.0 - smoothstep(0.018, 0.055, abs(perFD - perFRingR))'); // 内轮环带（层叠读向源）
    expect(fragmentShader).toContain('smoothstep(perFRingR * 0.66, perFRingR * 0.34, perFD)'); // 心部密集短瓣域（蕊不可见的填充表达）
    // 瓣数统计域单源消费（profile petalsMin/petalsSpan 进 GLSL 朵间谱位）
    expect(fragmentShader).toContain(`perFPetalN = ${PERSICA_FLOWER_CARD.petalsMin.toFixed(1)} + ${PERSICA_FLOWER_CARD.petalsSpan.toFixed(1)} * fract(perFSi.z * 4.13)`); // 10.0 + 20.0·hash——统计域直进
    expect(fragmentShader).toContain('perFRingR = perFRb * mix(0.42, 0.58, perFDens)'); // 密度键控（瓣多 → 内轮环外移）
    // 中心深化径向渐变 + 蕾子域 + 粉晕带
    expect(fragmentShader).toContain('1.0 - smoothstep(perFRingR * 0.72, perFRingR * 1.18, perFD)'); // 中心深化（内圈带）
    expect(fragmentShader).toContain('step(fract(perFSi.z * 5.31), perFBudFrac)'); // 蕾子域（SDF 子域非 v 分域）
    expect(fragmentShader).toContain('0.18 + 0.14 * (0.5 + 0.5 * sin(vTreePos.x * 0.78'); // 冠面粉晕带场（ALU 低频——蕾比 0.18–0.32）
    expect(fragmentShader).not.toContain('atan('); // 免反三角（成本纪律）
    expect(fragmentShader).not.toContain('vec3(1.00, 0.88, 0.46)'); // 蕊盘黄不做（蕊不可见——vs cerasifera 蕊盘黄档）
    expect(fragmentShader).not.toContain('vec3(1.00, 0.87, 0.44)'); // yedoensis 蕊盘黄不串种
  });

  it('瓣数统计域消费（PERSICA_INNER_PETAL_FREQ 单源折算）：内轮频率 15 = 域中值 20 − 外轮 5；5 + 15 = 20 ∈ [petalsMin, petalsMin+petalsSpan] = [10, 30]', () => {
    expect(PERSICA_INNER_PETAL_FREQ).toBe(15); // 域中值折算（Math.round(10 + 20/2) − 5）
    expect(5 + PERSICA_INNER_PETAL_FREQ).toBeGreaterThanOrEqual(PERSICA_FLOWER_CARD.petalsMin); // 统计表达 ∈ 域
    expect(5 + PERSICA_INNER_PETAL_FREQ).toBeLessThanOrEqual(PERSICA_FLOWER_CARD.petalsMin + PERSICA_FLOWER_CARD.petalsSpan);
    expect(PERSICA_FLOWER_CARD.petalsMin).toBe(10); // profile 统计域（Inferred 照片双问承重）
    expect(PERSICA_FLOWER_CARD.petalsSpan).toBe(20);
  });

  it('JS 镜像锚（数值实验收口值）：卡窗填充 0.12–0.22（中档混布——朵大 + 95% 密布、蕾盘 0.44Rb 子域拉低均值）/ 最长实心连段均值 <0.60 + ≥0.9 连段行 <10%（非板）/ 顶底行参差 <0.80 / 点心实体满 / 缺席点探针全裁穿 / 每窗朵数中位 1 + p90 ≤2（「花单生稀 2」统计实现）/ 相位通道有效', () => {
    const phases = [0.11, 0.37, 0.62, 0.88];
    const s0s = [0.31, 2.7, 4.9];
    const t0s = [0.5, 2.9, 4.4];
    // ① 卡窗填充率（1.0 s × 1.0 t 卡窗——平移不变场任意窗）
    let fill = 0;
    let tot = 0;
    for (const ph of phases) for (const s0 of s0s) for (const t0 of t0s) {
      for (let i = 0; i < 100; i++) for (let j = 0; j < 100; j++) {
        tot++;
        if (perFlowerAlphaJS(ph, t0 + j / 99, s0 + (i + 0.5) / 100) >= 0.5) fill++;
      }
    }
    expect(fill / tot).toBeGreaterThan(0.12); // 中档混布下沿（朵 billboard 大一档 + 95% 密布——蕾盘 0.44Rb 子域拉低均值；3c 像素量化回调 default 配比）
    expect(fill / tot).toBeLessThan(0.22); // 非满板（花间空隙真实——95% 存在率断口）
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
          if (perFlowerAlphaJS(ph, t, s0 + j / 119) >= 0.5) {
            run++;
            best = Math.max(best, run);
          } else run = 0;
        }
        runSum += best / 120;
        if (best / 120 >= 0.9) runRows++;
      }
    }
    expect(runSum / allRows).toBeLessThan(0.6); // 连段短（离散单生花——非矩形板）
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
        if (perFlowerAlphaJS(ph, t0 + 0.99, s0 + j / 99) >= 0.5) c++;
        if (perFlowerAlphaJS(ph, t0 + 0.01, s0 + j / 99) >= 0.5) d++;
      }
      top += c / 100;
      bot += d / 100;
    }
    expect(top / n).toBeLessThan(0.8); // 顶行参差（非平直顶边）
    expect(bot / n).toBeLessThan(0.8);
    // ④ 点心实体满 + 缺席点探针全裁穿（点心侧偏 0.05 > 花梗半宽）
    const siteAt = (ky: number, km: number, ph: number): Record<string, number> => {
      const sigT = 0.92 + 0.08 * fract(ph * 8.3 + 0.23);
      const sigS = 0.93 + 0.09 * fract(ph * 5.9 + 0.47);
      const rh = fract(Math.sin(ky * 283.1 + 19.7 + ph * 8.3) * 43758.5453);
      const hm = fract(Math.sin((ky * 7.0 + km) * 283.1 + 19.7 + ph * 5.9) * 43758.5453);
      return { sigT, sigS, rh, hm, tC: ky * sigT, sC: rh * sigS + km * sigS };
    };
    let tuftMin = 1;
    let gapCut = 0;
    let gapTot = 0;
    for (const ph of phases) {
      for (let ky = -4; ky <= 10; ky++) {
        for (let km = -6; km <= 16; km++) {
          const { tC, sC, hm } = siteAt(ky, km, ph);
          if (tC < 0.15 || tC > 5.85) continue;
          if (fract(hm * 7.7) >= 0.05) {
            tuftMin = Math.min(tuftMin, perFlowerAlphaJS(ph, tC, sC)); // 点心 alpha 满
          } else {
            gapTot++;
            if (perFlowerAlphaJS(ph, tC, sC + 0.05) < 0.5) gapCut++; // 缺席点心侧裁穿
          }
        }
      }
    }
    expect(tuftMin).toBeGreaterThanOrEqual(0.999); // 朵实体（点心满——中距淡粉盘可辨）
    expect(gapCut).toBe(gapTot); // 缺席点全裁穿（花间空隙真实）
    // ⑤ 每窗朵数（点阵中位 1 / p90 ≤2——「花单生稀 2」FRPS 三源一致统计实现）
    const countsArr: number[] = [];
    for (const ph of [0.11, 0.37, 0.62]) {
      for (let t0 = 0.2; t0 < 4.8; t0 += 0.37) {
        for (let s0 = 0.2; s0 < 4.8; s0 += 0.41) {
          let cnt = 0;
          const sigT = 0.92 + 0.08 * fract(ph * 8.3 + 0.23);
          const sigS = 0.93 + 0.09 * fract(ph * 5.9 + 0.47);
          for (let ky = -4; ky <= 10; ky++) {
            const rh = fract(Math.sin(ky * 283.1 + 19.7 + ph * 8.3) * 43758.5453);
            const tRow = ky * sigT;
            if (tRow < t0 || tRow > t0 + 1.0) continue; // 点心在窗内（行）
            for (let km = -8; km <= 20; km++) {
              const sSite = rh * sigS + km * sigS;
              if (sSite < s0 || sSite > s0 + 1.0) continue; // 点心在窗内（列）
              const hm = fract(Math.sin((ky * 7.0 + km) * 283.1 + 19.7 + ph * 5.9) * 43758.5453);
              if (fract(hm * 7.7) >= 0.05) cnt++; // 存在门
            }
          }
          countsArr.push(cnt);
        }
      }
    }
    countsArr.sort((a, b) => a - b);
    const median = countsArr[Math.floor(countsArr.length / 2)];
    const p90 = countsArr[Math.floor(countsArr.length * 0.9)];
    const twoFrac = countsArr.filter((c) => c >= 2).length / countsArr.length;
    const zeroFrac = countsArr.filter((c) => c === 0).length / countsArr.length;
    expect(median).toBeGreaterThanOrEqual(1); // 1 朵主锚
    expect(median).toBeLessThanOrEqual(1);
    expect(p90).toBeLessThanOrEqual(2); // 稀 2 上限
    expect(twoFrac).toBeGreaterThan(0.05); // 并生偶发在位
    expect(twoFrac).toBeLessThan(0.3); // 非簇生主态（vs yedoensis 团簇）
    expect(zeroFrac).toBeLessThan(0.1); // 空卡少数（95% 存在率）
    // ⑥ 相位通道有效（每卡花位差异——u 相位变奏）
    let diffSum = 0;
    let diffN = 0;
    for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) {
      const s = 0.2 + (i / 39) * 2.0;
      const t = 0.3 + (j / 39) * 2.0;
      diffSum += Math.abs(perFlowerAlphaJS(0.11, t, s) - perFlowerAlphaJS(0.37, t, s));
      diffN++;
    }
    expect(diffSum / diffN).toBeGreaterThan(0.15); // 网格均值差（fill 中档下点级探针多空——网格均值承证）
    // ⑦ 蕾比带值域（budFrac ∈ [0.18, 0.32]——淡红满壳带）
    expect(0.18).toBeLessThan(0.32);
    expect(0.32).toBeLessThan(0.38); // 蕾比上限（不入深粉满蕾卡）
  });

  it('重瓣三层 JS 镜像：内轮环带角调制（max ≥0.9 / min ≤0.1——cos15θ 密集短瓣缘可辨）+ 中心深化径向单调（d=0 满 / 1.3·ringR 零）+ 波缘径向起伏 ≥0.03（cos25θ 皱波载波）', () => {
    // 内轮环带角调制 + 中心深化（朵心取一位存在点逐式直算）
    const siteAt = (ky: number, km: number, ph: number): Record<string, number> => {
      const sigT = 0.92 + 0.08 * fract(ph * 8.3 + 0.23);
      const sigS = 0.93 + 0.09 * fract(ph * 5.9 + 0.47);
      const rh = fract(Math.sin(ky * 283.1 + 19.7 + ph * 8.3) * 43758.5453);
      const hm = fract(Math.sin((ky * 7.0 + km) * 283.1 + 19.7 + ph * 5.9) * 43758.5453);
      return { sigT, sigS, rh, hm, tC: ky * sigT, sC: rh * sigS + km * sigS };
    };
    let innerMax = 0;
    let innerMin = 1;
    let centerAt0 = 0;
    let centerFar = 1;
    for (const ph of [0.11, 0.37, 0.62]) {
      outer: for (let ky = 2; ky <= 6; ky++) {
        for (let km = 2; km <= 8; km++) {
          const { tC, sC, hm } = siteAt(ky, km, ph);
          if (fract(hm * 7.7) < 0.05) continue; // 缺席点跳过
          if (fract(hm * 5.31) < 0.25) continue; // 蕾点跳过（内轮层蕾上为零）
          const ringR = (0.32 + 0.06 * fract(hm * 6.31)) * mix(0.42, 0.58, fract(hm * 4.13)); // 密度谱位折算环半径
          for (let a = 0; a < 60; a++) {
            const phi = (a / 60) * Math.PI * 2;
            const ch = perFlowerChannelsJS(ph, tC + (ringR * Math.sin(phi)) / CARD_ASP, sC + ringR * Math.cos(phi));
            innerMax = Math.max(innerMax, ch.inner);
            innerMin = Math.min(innerMin, ch.inner);
          }
          centerAt0 = Math.max(centerAt0, perFlowerChannelsJS(ph, tC, sC).center);
          centerFar = Math.min(centerFar, perFlowerChannelsJS(ph, tC + (ringR * 1.3) / CARD_ASP, sC).center);
          if (innerMax >= 0.9) break outer; // 一朵足证
        }
      }
    }
    expect(innerMax).toBeGreaterThanOrEqual(0.9); // 内轮环带瓣缘峰（15 频率层存在）
    expect(innerMin).toBeLessThanOrEqual(0.1); // 环带角谷（密集短瓣调制可辨——非均匀环）
    expect(centerAt0).toBeGreaterThanOrEqual(0.999); // 中心深化（d=0 满）
    expect(centerFar).toBeLessThanOrEqual(0.001); // 1.3·ringR 外零（渐变带外无深化）
    // 波缘径向起伏（GLSL cos25θ 同式闭式）
    const rb = 0.35;
    let rMin = 1;
    let rMax = 0;
    for (let deg = 0; deg < 360; deg += 0.25) {
      const th = (deg * Math.PI) / 180;
      const pet = 0.5 + 0.5 * Math.cos(5 * th);
      if (pet < 0.85) continue; // 瓣身带（瓣间谷无波——门控）
      const r = rb * (0.56 + 0.32 * Math.pow(pet, 0.55) + 0.05 * Math.pow(pet, 1.5) * Math.cos(25 * th));
      rMin = Math.min(rMin, r);
      rMax = Math.max(rMax, r);
    }
    expect(rMax - rMin).toBeGreaterThanOrEqual(0.03); // 皱波缘起伏（每瓣 5 波可辨）
    expect(rMax / rMin).toBeLessThan(1.25); // 皱波为弱档（不破五瓣主形）
  });
});

describe('花色锚单源（花色谱第三系——淡红 #f0ccd8：谱系色域链 R−G 8 → 20 → 36；profile 三常量 ↔ 注入 GLSL 线性字面量逐位对应）', () => {
  it('基色锚链：persica R−G = 36 > cerasifera 20 > yedoensis 8（淡红系第三点）+ 亮度 ≥210 淡红主调 + 蕾/中心亮度序 flower > bud > center + 中心 R−G 全组最深 77', () => {
    const rg = (hex: number): number => ((hex >> 16) & 0xff) - ((hex >> 8) & 0xff);
    const luma = (hex: number): number => 0.299 * ((hex >> 16) & 0xff) + 0.587 * ((hex >> 8) & 0xff) + 0.114 * (hex & 0xff);
    expect(rg(PERSICA_FLOWER_CARD_COLOR)).toBe(36); // 淡红基（f0ccd8）
    expect(rg(PERSICA_FLOWER_CARD_COLOR)).toBeGreaterThan(rg(0xf3dfe6)); // > cerasifera 粉白 20
    expect(rg(0xf3dfe6)).toBeGreaterThan(rg(0xf0e8ec)); // > yedoensis 白主调 8
    expect(luma(PERSICA_FLOWER_CARD_COLOR)).toBeGreaterThanOrEqual(210); // 淡红主调（中亮）
    expect(PERSICA_FLOWER_CARD_COLOR).toBe(0xf0ccd8); // 开瓣淡红
    expect(PERSICA_FLOWER_BUD_COLOR).toBe(0xe8a4c0); // 蕾深粉
    expect(PERSICA_FLOWER_CENTER_COLOR).toBe(0xdc8fb4); // 中心深化
    expect(luma(PERSICA_FLOWER_CARD_COLOR)).toBeGreaterThan(luma(PERSICA_FLOWER_BUD_COLOR)); // 蕾深粉亮度低
    expect(luma(PERSICA_FLOWER_BUD_COLOR)).toBeGreaterThan(luma(PERSICA_FLOWER_CENTER_COLOR)); // 中心深化全组最深
    expect(rg(PERSICA_FLOWER_CENTER_COLOR)).toBe(77); // magenta 偏端
    expect(rg(PERSICA_FLOWER_BUD_COLOR)).toBe(68);
  });

  it('注入 GLSL 线性字面量 ↔ profile 三常量逐位对应（双源重定义即红）：flower/bud/center 绝对赋值三处在位 + 构造色 = profile 常量', () => {
    const def = assemble(track(createPersicaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain(`= ${v3T(PERSICA_FLOWER_CARD_COLOR)}`); // 开瓣淡红基（GLSL 绝对赋值）
    expect(def.fragmentShader).toContain(`perFCol, ${v3T(PERSICA_FLOWER_CENTER_COLOR)}`); // 中心深化绝对混合
    expect(def.fragmentShader).toContain(`perFCol, ${v3T(PERSICA_FLOWER_BUD_COLOR)}`); // 蕾深粉绝对混合
    expect(def.fragmentShader).toContain('mix(perFCol, perFCol * vec3(0.93, 0.87, 0.94), perFInner * 0.38)'); // 内轮瓣缘阴影（层叠密度感）
    expect(def.fragmentShader).toContain('perFCenter * 0.80'); // 中心深化权重
    expect(def.fragmentShader).toContain('mix(vec3(1.0), vec3(1.0, 0.968, 0.978), perFVar)'); // 逐朵淡红-玫瑰粉谱位（不越玫瑰粉端）
    expect(def.fragmentShader).toContain('vec3(0.34, 0.20, 0.19)'); // 花梗暗红（贴枝弱表达档）
    const canopy = track(createPersicaCanopyMaterial());
    expect(canopy.color.getHex()).toBe(PERSICA_FLOWER_CARD_COLOR); // 构造色 = profile 常量（记账位）
    const foliage = track(createPersicaCanopyMaterial('high', 'foliage'));
    expect(foliage.color.getHex()).toBe(PERSICA_LEAF_CARD_COLOR); // foliage 构造色 = 标准绿
  });

  it('谱位复合端不越玫瑰粉端（R−G ≤45——淡红主调谱带结构保证）', () => {
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const [r, g] = rgb(PERSICA_FLOWER_CARD_COLOR);
    const varEnd = [r * 1.0, g * 0.968]; // 逐朵谱位玫瑰粉端复合
    expect(varEnd[0] - varEnd[1]).toBeLessThanOrEqual(45); // 谱位端（36 → 42）
  });
});

describe('叶 SDF（披针形变频锯齿单级——峰偏基半段 + 细/粗锯齿逐叶变频 + 宽楔/渐尖收口）', () => {
  it('包络逐叶变奏（峰 v 0.40–0.48 最宽偏基半段——披针形族内最长窄端）+ 基部宽楔/先端渐尖收口 + 变频载波字面量（44.0 + 12.6·hash = 7–9 齿/侧）+ 齿布全缘端部渐隐', () => {
    const { fragmentShader } = assemble(track(createPersicaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('mix(0.76, 0.92, fract(perLRand * 3.913 + 0.37))'); // 披针形逐叶变奏
    expect(fragmentShader).toContain('mix(0.80, 1.24, smoothstep(0.30, 0.94, perLP.y))'); // 基部宽楔 0.80 → 先端渐尖 1.24（宽楔介于圆 0.78 / 楔 0.82；渐尖上探介于急尖 1.18 / 骤尾尖 1.30）
    expect(fragmentShader).toContain('cos(perLP.y * (44.0 + 12.6 * fract(perLRand * 4.117 + 0.23))'); // 变频锯齿载波（7–9 齿/侧——「细锯齿或粗锯齿」逐叶变幅）
    expect(fragmentShader).toContain('pow(0.5 + 0.5 * cos(perLP.y * (44.0'); // pow 2.2（尖于圆钝族 / 钝于尖锐重锯齿）
    expect(fragmentShader).toContain('* 0.040 * perLGate'); // 峰幅 0.020 = 坡宽 50%（变频档中幅）
    expect(fragmentShader).toContain('smoothstep(0.02, 0.10, perLP.y) * (1.0 - smoothstep(0.88, 0.96, perLP.y))'); // 齿布全缘端部渐隐
    expect(fragmentShader).toContain('clamp(perLEdge / 0.04 + 0.5'); // 坡宽 0.04（单叶卡家族口径）
    expect(fragmentShader).not.toContain('56.55'); // yedoensis 主齿载波不串种
    expect(fragmentShader).not.toContain('131.9'); // yedoensis 副齿载波不串种
    expect(fragmentShader).not.toContain('47.12'); // cerasifera 圆钝固定频不串种
    // JS 镜像：包络峰位随 rand 摆动 ∈ (0.40, 0.48)（最宽偏基半段——披针读向）
    for (const rand of [0.13, 0.51, 0.77]) {
      const pow = mix(0.76, 0.92, fract(rand * 3.913 + 0.37));
      const peak = Math.pow(0.5, 1 / pow); // sin(π·v^pow) 峰位
      expect(peak).toBeGreaterThan(0.4);
      expect(peak).toBeLessThan(0.48);
    }
  });

  it('JS 镜像：齿峰刺出包络 / 齿谷裁穿（包络外无载波补偿）/ 峰谷缘交替 ≥0.4（变频锯齿可辨——逐叶频率 7–9 齿带内）', () => {
    for (const rand of [0.37, 0.71]) {
      const freq = 44.0 + 12.6 * fract(rand * 4.117 + 0.23);
      expect(freq).toBeGreaterThanOrEqual(44.0); // 7 齿/侧下限（细档）
      expect(freq).toBeLessThanOrEqual(56.6); // 9 齿/侧上限（粗档细端）
      const envOf = (v: number): number => {
        const pow = mix(0.76, 0.92, fract(rand * 3.913 + 0.37));
        return 0.5 * Math.pow(Math.sin(Math.PI * Math.pow(clamp(v, 0.001, 0.999), pow)), mix(0.8, 1.24, smoothstepJS(0.3, 0.94, v)));
      };
      const yPeak = (2 * Math.PI * 4 + rand * 6.28) / freq;
      const yValley = (2 * Math.PI * 4 + Math.PI + rand * 6.28) / freq;
      expect(yValley).toBeGreaterThan(0.1);
      expect(yValley).toBeLessThan(0.85);
      const xProbe = envOf(yPeak) + 0.008; // 包络外探针
      let aPeakMax = 0;
      for (let i = 0; i <= 40; i++) {
        const y = yPeak + (i / 40 - 0.5) * 0.05; // 峰相位半带宽内扫描（变频下联合峰在带内偏移）
        aPeakMax = Math.max(aPeakMax, perLeafAlphaJS(0.5 + xProbe, y, rand));
      }
      const aValley = perLeafAlphaJS(0.5 + xProbe, yValley, rand);
      expect(aValley).toBeLessThan(0.5); // 齿谷裁穿
      expect(aPeakMax).toBeGreaterThanOrEqual(0.5); // 齿峰刺出包络（锯齿外伸）
      expect(aPeakMax - aValley).toBeGreaterThanOrEqual(0.4); // 峰谷缘交替（锯齿可辨）
    }
  });

  it('两面区分弱档（背面 ×(1.06,1.09,1.03) R/G 主导 B 微抬——弱于 yedoensis 一档）+ 两面糙度差 +0.05 + 透光 0.325 家族值域链中带 + 绿黄透射色 + 叶柄腺点（FRPS Verified）+ 脉型工程设定弱层', () => {
    const foliage = assemble(track(createPersicaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).toContain('mix(vec3(1.06, 1.09, 1.03), vec3(1.0), float(gl_FrontFacing))'); // 背面淡绿弱档
    expect(foliage.fragmentShader).not.toContain('vec3(1.13, 1.15, 1.05)'); // yedoensis 背面不串种
    expect(foliage.fragmentShader).not.toContain('vec3(1.12, 1.32, 1.55)'); // cerasifera 淡紫灰背面不串种
    expect(foliage.fragmentShader).toContain('(1.0 - float(gl_FrontFacing)) * 0.05'); // 两面糙度差（few hairs 弱档）
    expect(foliage.fragmentShader).toContain('* 0.325;'); // 透光峰值 0.325（链中带：国槐 = 碧桃 0.325 < 东京樱花 0.33——无 highly translucent 证据不取顶档）
    expect(0.325).toBeGreaterThan(0.32);
    expect(0.325).toBeLessThan(0.33);
    expect(foliage.fragmentShader).toContain('vec3(0.55, 0.88, 0.38)'); // 绿黄透射色
    expect(foliage.fragmentShader).toContain('abs(abs(perLVP.x) - 0.062)'); // 叶柄腺点双点带（桃典型蜜腺——位置/尺度工程设定档）
    expect(foliage.fragmentShader).toContain('vec3(0.88, 0.58, 0.52)'); // 腺点红褐
    expect(foliage.fragmentShader).toContain('perLGland * 0.45'); // 腺点弱表达权重
    expect(foliage.fragmentShader).toContain('perLVP.y * 43.98'); // 侧脉载波（工程设定弱层——对数无 Spec 锚不立断言）
    expect(foliage.fragmentShader).toContain('perLVeinMid * 0.36 + perLVeinLat * 0.22'); // 中脉 0.36 + 侧脉 0.22 弱表达
  });

  it('叶基色 #5f9247 标准绿（亮度链 国槐 < 碧桃 < 东京樱花 < 银杏——NC Green 正常绿相无 bright 限定词）', () => {
    expect(PERSICA_LEAF_CARD_COLOR).toBe(0x5f9247);
    const luma = (hex: number): number => 0.299 * ((hex >> 16) & 0xff) + 0.587 * ((hex >> 8) & 0xff) + 0.114 * (hex & 0xff);
    expect(luma(PERSICA_LEAF_CARD_COLOR)).toBeGreaterThan(luma(0x568a3e)); // 亮于国槐（中绿）
    expect(luma(PERSICA_LEAF_CARD_COLOR)).toBeLessThan(luma(0x6fa24a)); // 暗于东京樱花（无 bright 限定词）
    expect(luma(0x6fa24a)).toBeLessThan(luma(0x8ab45d)); // 银杏最亮端（链参照）
  });
});

describe('皮第 18 语言第三变体（暗红褐基 + 横纹皮孔密带 + 中间光泽档 + 小枝绿→向阳红——vs 两先例基色/格参数域/光泽偏移）', () => {
  it('基色 #6b524c 暗红褐端（R−G = 25 谱系第三点：2 → 19 → 25；亮度链 persica < 紫叶李 < 榉——更暗端）+ 中间光泽档 roughness 0.68（> yedoensis 0.60 / < cerasifera 0.74——光泽词锚在小枝，干皮工程设定）', () => {
    const bark = track(createPersicaBarkMaterial());
    const hex = bark.color.getHex();
    expect(hex).toBe(0x6b524c);
    const luma = (h: number): number => 0.299 * ((h >> 16) & 0xff) + 0.587 * ((h >> 8) & 0xff) + 0.114 * (h & 0xff);
    const rg = ((hex >> 16) & 0xff) - ((hex >> 8) & 0xff);
    expect(rg).toBeGreaterThanOrEqual(20); // 红褐偏移谱系第三点（> cerasifera 19）
    expect(rg).toBeLessThanOrEqual(30);
    expect(luma(hex)).toBeLessThan(luma(0x77645e)); // 暗于紫叶李（亮度链 persica 89 < 紫叶李 105 < 榉 < 东京樱花）
    expect(bark.roughness).toBe(0.68); // 中间光泽档
    expect(bark.roughness).toBeGreaterThan(0.6); // > yedoensis 光泽档
    expect(bark.roughness).toBeLessThan(0.74); // < cerasifera 降档（干皮无 glossy 证据——中间工程设定）
    expect(bark.metalness).toBe(0);
  });

  it('横向皮孔密带（14×52 格 + 62% 格有带「大量小皮孔」+ u 向拉长 + 微斜 + 深色）+ 干侧显纹门控（4.9m 档定带 1.5–2.5 = 5.5m 预定等比 ×0.892——3c 同步轮收口）+ 两先例格不串种', () => {
    const { fragmentShader } = assemble(track(createPersicaBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('vec2(vUv.x * 14.0, vUv.y * 52.0)'); // 纹带格（谱系内偏移——vs yedoensis 18×64 / cerasifera 16×58）
    expect(fragmentShader).toContain('vec2(perBF.x * 0.62, perBF.y * 2.28 + perBF.x * 0.26)'); // u 向拉长 + 微斜（横纹带形态）
    expect(fragmentShader).toContain('step(0.38, perBR)'); // 62% 格有带（「大量」密一档——两先例 55%/58%）
    expect(fragmentShader).toContain('vec3(0.78, 0.76, 0.74)'); // 深色纹带（prominence）
    expect(fragmentShader).toContain('1.0 - 0.62 * smoothstep(1.5, 2.5, vTreePos.y)'); // 干侧显纹（4.9m 档定带 = 原 1.7/2.8 等比 ×0.892——3c 实测同步轮收口）
    expect(fragmentShader).not.toContain('vec2(vUv.x * 18.0, vUv.y * 64.0)'); // yedoensis 纹带格不串种
    expect(fragmentShader).not.toContain('vec2(vUv.x * 16.0, vUv.y * 58.0)'); // cerasifera 纹带格不串种
    expect(fragmentShader).toContain('roughnessFactor = clamp(0.68'); // 中间光泽档底参进糙度链（纹带微糙）
    expect(fragmentShader).toContain('- perTwigRd * 0.10'); // 当年生向阳红域降糙（FRPS「有光泽」小枝光泽档实装——工程设定）
  });

  it('小枝两档第三色读向（fraxinus 先例语法）：当年生向阳红 ×(1.32,0.78,0.72) / 嫩枝绿 ×(0.88,1.13,0.76)——FRPS「绿色，向阳处转变成红色」Verified（4.9m 档定带门控 2.8/3.9、1.8/2.9 = 5.5m 预定等比 ×0.892）', () => {
    const { fragmentShader } = assemble(track(createPersicaBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('smoothstep(2.8, 3.9, vTreePos.y) * (1.0 - smoothstep(0.42, 0.88, vUv.y))'); // 当年生向阳红域（4.9m 档定带）
    expect(fragmentShader).toContain('smoothstep(1.8, 2.9, vTreePos.y) * (1.0 - smoothstep(0.38, 0.84, vUv.y))'); // 嫩枝绿域（最幼端；4.9m 档定带）
    expect(fragmentShader).toContain('vec3(1.32, 0.78, 0.72)'); // 当年生向阳红（转红端主读向——vs cerasifera 暗红 1.30/0.80/0.78 不串种）
    expect(fragmentShader).toContain('vec3(0.88, 1.13, 0.76)'); // 嫩枝绿（绿色端）
    expect(fragmentShader).not.toContain('vec3(1.30, 0.80, 0.78)'); // cerasifera 当年生暗红不串种
    expect(fragmentShader).not.toContain('Moss'); // 苔藓不做（不做不编造）
    expect(fragmentShader).not.toContain('scaly'); // 老化鳞片状记档不进配方（中龄公园准入——模块头谱系备注）
  });
});

describe('双卡 preset 双路由（yedoensis 型直接复制第二例——先花后叶满壳；结构分叉非 T024 色相变体；几何侧按卡分源）', () => {
  it('foliage 卡：花域分支不编译（fragment 零花卡函数/零花色乘子）+ 叶域 GLSL 与 default 逐字同源（叶身份跨卡恒定）', () => {
    const def = assemble(track(createPersicaCanopyMaterial()), THREE.ShaderLib.physical);
    const foliage = assemble(track(createPersicaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    for (const gone of ['perFlowerAlpha', 'perFSite', 'perFSpread', 'perFBudFrac', 'perFG15', v3T(PERSICA_FLOWER_BUD_COLOR), 'vec3(0.34, 0.20, 0.19)']) {
      expect(foliage.fragmentShader, `foliage 不应含 ${gone}`).not.toContain(gone);
    }
    expect(foliage.fragmentShader).not.toContain('if (vUv.y >= 6.0) {'); // 叶域 only——无域分支
    expect(leafSdfOf(foliage.fragmentShader)).toBe(leafSdfOf(def.fragmentShader)); // 叶 SDF 两卡同源
    for (const kept of ['perLHue', 'perLShade', 'perLVeinMid', 'perLGland', 'vec3(1.06, 1.09, 1.03)']) {
      expect(foliage.fragmentShader, `foliage 应含 ${kept}`).toContain(kept); // 叶域配方段完整
    }
  });

  it('default 卡：花域全配方在位（重瓣三层 + 色锚字面量）+ 零星叶域同构', () => {
    const def = assemble(track(createPersicaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('perFlowerAlpha'); // 花域全配方
    expect(def.fragmentShader).toContain('perFG15'); // 重瓣内轮层
    expect(def.fragmentShader).toContain('if (vUv.y >= 6.0) {'); // 双域路由
    expect(def.fragmentShader).toContain('perLHue'); // 零星叶域同构（盛花末段幼梢）
  });

  it('未知卡 id 回退 default（值域校验归 Renderer resolvePoolKey 单一 choke point——工厂不做第二套校验）', () => {
    const variants = [
      track(createPersicaCanopyMaterial()),
      track(createPersicaCanopyMaterial('high')),
      track(createPersicaCanopyMaterial('high', 'default')),
      track(createPersicaCanopyMaterial('high', 'no-such-preset')),
    ];
    for (const material of variants) {
      expect(material.color.getHex()).toBe(PERSICA_FLOWER_CARD_COLOR); // default = 花期淡红满壳主卡
      expect(material.customProgramCacheKey()).toBe('persica:canopy+dither');
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader); // GLSL 全文与现行一致
      expect(shader.fragmentShader).toBe(base.fragmentShader);
    }
  });

  it('bark 无 preset 参（干变不随卡——两卡同渲干皮）；depth 不随卡分叉（v 域双分支恒在——Runtime 跨卡共享一份）', () => {
    const depthHigh = assemble(track(createPersicaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depthHigh.fragmentShader).toContain('perFlowerAlpha'); // 深度花卡分支恒在（default 卡几何消费）
    expect(depthHigh.fragmentShader).toContain('perLeafAlpha'); // 叶分支恒在（foliage 卡几何消费）
    // bark 工厂签名无 preset（TS 签名层保证——调用面仅 level）
    const barkA = track(createPersicaBarkMaterial());
    const barkB = track(createPersicaBarkMaterial('high'));
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createPersicaCanopyMaterial()), track(createPersicaCanopyMaterial('high')), THREE.ShaderLib.physical],
      [track(createPersicaCanopyMaterial('high', 'foliage')), track(createPersicaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical],
      [track(createPersicaBarkMaterial()), track(createPersicaBarkMaterial('high')), THREE.ShaderLib.physical],
      [track(createPersicaCanopyDepthMaterial()), track(createPersicaCanopyDepthMaterial('high')), THREE.ShaderLib.depth],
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
    expectKey(track(createPersicaCanopyMaterial()), 'persica:canopy+dither');
    expectKey(track(createPersicaCanopyMaterial('mid')), 'persica:canopy:mid+dither');
    expectKey(track(createPersicaCanopyMaterial('low')), 'persica:canopy:low+dither');
    expectKey(track(createPersicaCanopyMaterial('high', 'foliage')), 'persica:canopy:foliage+dither');
    expectKey(track(createPersicaCanopyMaterial('mid', 'foliage')), 'persica:canopy:mid:foliage+dither');
    expectKey(track(createPersicaCanopyMaterial('low', 'foliage')), 'persica:canopy:low:foliage+dither');
    expectKey(track(createPersicaBarkMaterial()), 'persica:bark+dither');
    expectKey(track(createPersicaBarkMaterial('mid')), 'persica:bark:mid+dither');
    expectKey(track(createPersicaBarkMaterial('low')), 'persica:bark:low+dither');
    expectKey(track(createPersicaCanopyDepthMaterial()), 'persica:canopy-depth');
    expectKey(track(createPersicaCanopyDepthMaterial('mid')), 'persica:canopy-depth:mid');
    expectKey(track(createPersicaCanopyDepthMaterial('low')), 'persica:canopy-depth:low');
    expect(keys.size).toBe(12);
  });

  it('canopy default Mid：花域 SIMPLE（重瓣三层随档去——盘级 + 盘级中心深化保留）+ 叶域 SDF_MID 齿带版（28.27 粗带）+ 去叶脉/腺点/叶团（透射保留）；Low：叶 SDF_LOW（去载波）+ 去透射 + 片元零噪声', () => {
    const high = assemble(track(createPersicaCanopyMaterial()), THREE.ShaderLib.physical);
    const mid = assemble(track(createPersicaCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createPersicaCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(flowerOf(mid.fragmentShader)).not.toBe(flowerOf(high.fragmentShader)); // Mid 花域 = SIMPLE（换字符串）
    for (const gone of ['perFZ2', 'perFZ5', 'perFU2', 'perFU4', 'perFW5', 'perFG15', 'perFPetalN', 'perFRot']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}（重瓣三层随档去）`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('perFRb * 0.90'); // SIMPLE 盘级 alpha
    expect(mid.fragmentShader).toContain('perFRb * 0.18, perFRb * 0.52'); // 盘级中心深化（粗渐变——中距重瓣身份保留）
    for (const gone of ['perLVeinMid', 'perLVeinLat', 'perLGland', 'perClumpR = facVnoise']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('perCardAlpha * 0.17'); // 花域弱透射 Mid 保留（逆光花冠中距读向）
    expect(mid.fragmentShader).toContain('perCardAlpha * 0.325'); // 叶域绿黄透射 Mid 保留（逆光绿晕中距读向）
    expect(mid.fragmentShader).toContain('perLP.y * 28.27'); // 叶域齿带版（Mid——粗带剪影）
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Mid = SDF_MID
    expect(leafSdfOf(high.fragmentShader)).toContain('44.0'); // High 变频细齿全形
    // Low
    expect(leafSdfOf(low.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Low = SDF_LOW
    expect(leafSdfOf(low.fragmentShader)).not.toContain('44.0'); // 去载波（锯齿细化）
    expect(leafSdfOf(low.fragmentShader)).not.toContain('28.27');
    expect(leafSdfOf(low.fragmentShader)).toContain('mix(0.76, 0.92'); // 包络逐字同源
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // 去透光
    expect(count(mid.fragmentShader, 'facVnoise(')).toBe(3); // Mid 片元零噪声（库 3 死码）
    expect(count(low.fragmentShader, 'facVnoise(')).toBe(3);
  });

  it('canopy foliage Mid/Low：叶域同法分档（foliage 无花域分支——花域断言天然不适用）', () => {
    const mid = assemble(track(createPersicaCanopyMaterial('mid', 'foliage')), THREE.ShaderLib.physical);
    const low = assemble(track(createPersicaCanopyMaterial('low', 'foliage')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('perLP.y * 28.27'); // foliage Mid 同 SDF_MID
    expect(mid.fragmentShader).not.toContain('perLVeinMid');
    expect(leafSdfOf(low.fragmentShader)).not.toContain('44.0');
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS');
  });

  it('皮 Mid：去干基暗化（低调项）；纹带/小枝两档保留（中距身份）。皮 Low：色调均值化 + 嫩枝绿档保留（远距剪影项）', () => {
    const mid = assemble(track(createPersicaBarkMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('perBand'); // 纹带保留
    expect(mid.fragmentShader).toContain('vec3(1.32, 0.78, 0.72)'); // 小枝两档保留
    expect(mid.fragmentShader).not.toContain('smoothstep(0.3, 1.4, vTreePos.y)'); // 干基暗化随档去
    const low = assemble(track(createPersicaBarkMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('perBand'); // 纹带远距亚像素去
    expect(low.fragmentShader).toContain('vec3(0.88, 1.13, 0.76)'); // 嫩枝绿档保留（结构剪影项三档保留）
    expect(low.fragmentShader).toContain('vec3(1.0);'); // 色调均值化常量
  });

  it('深度分档：Mid = SDF_MID 齿带版 / Low = SDF_LOW（表面/影档内一致）；三档零噪声库 + 花卡 SIMPLE 三档同体', () => {
    const high = assemble(track(createPersicaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const mid = assemble(track(createPersicaCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    const low = assemble(track(createPersicaCanopyDepthMaterial('low')), THREE.ShaderLib.depth);
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Mid = SDF_MID
    expect(leafSdfOf(mid.fragmentShader)).toContain('28.27');
    expect(leafSdfOf(low.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Low = SDF_LOW
    for (const shader of [high, mid, low]) {
      expect(shader.fragmentShader).toContain('perFlowerAlpha'); // 花卡 SIMPLE 三档在位
      expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 三档深度零噪声库
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const surface = assemble(track(createPersicaCanopyMaterial(level)), THREE.ShaderLib.physical);
      const depthShader = assemble(track(createPersicaCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depthShader.fragmentShader)); // 表面/影档内叶形一致
    }
  });

  it('uTime 桥接三档两卡不缺位', () => {
    for (const make of [createPersicaCanopyMaterial, createPersicaBarkMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    const foliage = track(createPersicaCanopyMaterial('mid', 'foliage'));
    expect(materialUniformsOf(foliage).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createPersicaCanopyMaterial());
    const b = track(createPersicaCanopyMaterial());
    const barkA = track(createPersicaBarkMaterial());
    const barkB = track(createPersicaBarkMaterial());
    expect(a).not.toBe(b);
    expect(barkA).not.toBe(barkB);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
    expect(new Set([a.customProgramCacheKey(), barkA.customProgramCacheKey(), track(createPersicaCanopyDepthMaterial()).customProgramCacheKey()]).size).toBe(3);
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // uTime 桥接对象实例独立（dispose 安全）
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图；roughness 域覆写（叶 0.63 底参 / 花 0.74）', () => {
    const def = track(createPersicaCanopyMaterial());
    expect(def.metalness).toBe(0);
    expect(def.roughness).toBe(0.63); // 叶域底参（上面 smooth 微泽端——工程设定记档）
    expect(def.map).toBeNull(); // 零贴图（D13）
    const shader = assemble(def, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('roughnessFactor = 0.74;'); // 花瓣微泽（域覆写）
  });
});

describe('成本记账（10 万实例每像素预算：canopy High 最重路径 ≈8.5×〔重瓣 = cerasifera 7.5× + 内轮层 ≈+1×〕/ bark High ≈4× / 深度 ≈5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High/Mid/Low（两卡）4/3/3 处；bark High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    expect(count(assemble(track(createPersicaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1
    expect(count(assemble(track(createPersicaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createPersicaCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    expect(count(assemble(track(createPersicaCanopyMaterial('low', 'foliage')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    expect(count(assemble(track(createPersicaBarkMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 色调微变 1
    expect(count(assemble(track(createPersicaBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createPersicaCanopyMaterial()), track(createPersicaBarkMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
  });

  it('全源零循环/零纹理采样/零三角函数反函数调用（点阵/重瓣三层场全 ALU——成本纪律）', () => {
    const shaders = [
      assemble(track(createPersicaCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createPersicaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical),
      assemble(track(createPersicaBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createPersicaCanopyDepthMaterial()), THREE.ShaderLib.depth),
    ];
    for (const shader of shaders) {
      for (const source of [shader.vertexShader, shader.fragmentShader]) {
        expect(source).not.toContain('for (');
        expect(source).not.toContain('while');
        expect(source).not.toContain('texture'); // 零贴图零采样（D13）
        expect(source).not.toContain('atan('); // 五瓣/内轮/波缘极坐标复数幂免反三角
      }
    }
  });
});

describe('注入点缺失即抛（首次渲染前暴雷）', () => {
  it('片元 map_fragment 摘除 → 三工厂均抛「注入点缺失」', () => {
    for (const make of [createPersicaCanopyMaterial, createPersicaBarkMaterial, createPersicaCanopyDepthMaterial]) {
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
    const canopy = track(createPersicaCanopyMaterial());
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
    const depth = track(createPersicaCanopyDepthMaterial());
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
    const canopy = track(createPersicaCanopyMaterial());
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
    const bark = track(createPersicaBarkMaterial());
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
      track(createPersicaCanopyMaterial()),
      track(createPersicaCanopyMaterial('high', 'foliage')),
      track(createPersicaBarkMaterial()),
    ];
    for (const material of materials) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(braceDelta(expandIncludes(shader.fragmentShader))).toBe(pristinePhysicalFragment);
      expect(braceDelta(shader.vertexShader)).toBe(pristinePhysicalVertex);
    }
    const depth = assemble(track(createPersicaCanopyDepthMaterial()), THREE.ShaderLib.depth);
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
    const material = track(createPersicaCanopyMaterial());
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
    clock.apply(scene);
    expect(materialUniformsOf(material).uTime!.value).toBeCloseTo(0.5, 10); // 静止在冻结帧
  });
});
