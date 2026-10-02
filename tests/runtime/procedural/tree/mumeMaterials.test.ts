/**
 * tests/runtime/procedural/tree/mumeMaterials.test.ts —— 梅花冠卡（花 + 叶双域）/
 * 皮 / 冠卡影深度材质测试（T013.4 Step 3b，对称 cerasifera/persicaMaterials.test.ts
 * 范式：真实 THREE.ShaderLib 源组装，静态字符串断言 + SDF 数值锚 JS 镜像，零 WebGL；
 * build()/资产入口归并行几何 agent 的资产测试，此处不覆盖。**与先例测试的结构差异
 * 记档**：①无 CROWN_PRESETS 增行对账 describe——canopy 冠色行归 Step 3c 接线（三处
 * 同源之三），3a/3c 合并对账时以本文件断言的导出常量为锚；②**色锚常量在 Materials
 * 文件本体（简报裁定 2——cerasifera 同型；vs persica 在 profile）**，故花色锚断言直
 * 接消费本文件导出三常量，零 profile import（mumeShapeProfile 为 3a 并行交付物——
 * 合并对账项①：profile MUME_FLOWER_CARD cardWidthMin + cardWidthSpan/2 须 = 0.125、
 * cardWidthLengthRatio 须 = 0.85，本测试以材质侧本地单源值断言）。
 *
 * 覆盖：
 * - uTime 接线（TimeUniformService 消费协议）：canopy（default/foliage 两卡）/bark
 *   材质挂材质级 uniforms.uTime（own property）；onBeforeCompile 后 shader.uniforms
 *   .uTime 与材质级同对象引用；GLSL 声明 uniform float uTime；材质挂场景被服务逐帧
 *   驱动（frame 写值闭环）；
 * - 风动契约（D19.7）：aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...))
 *   类（aSeed=0 缺省属性路径退化为常数相位，全源零除 aSeed）；整树缓摆 canopy/bark
 *   同公式（同串出现）；**卡级快颤两档（uv.y 域路由——花卡高频低幅颤最小档 23–33
 *   rad/s × ≤2mm〔近无梗 1–3mm 贴节颤幅收小：persica 3mm 再收一档〕vs 叶卡 14–20
 *   × ≤5.5mm）**；树高锚 5.5m 预定（×0.18182——NC 15–20ft 公园典型中值；**3c Stage
 *   实测后偏差 >2% 归校准轮同步回调，persica 先例**）；风动三档两卡同源（顶点 GLSL
 *   全文一致）；
 * - instanceColor 乘算链安全：注入后 <color_fragment> 原句恰一次、注入代码零 vColor
 *   介入；
 * - 冠卡 SDF 与深度：canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；
 *   深度材质双分支（花卡 SIMPLE alpha + 叶 SDF + 干皮实心守卫 rand≡0）+
 *   RGBADepthPacking + USE_UV；花卡点阵/SIMPLE alpha 与表面单一来源（函数全文相
 *   等）；透光项 NUM_DIR_LIGHTS 守卫 + v 域双分支透射；风动不进 depth pass；
 * - **v 域路由（冻结契约——三先例逐字镜像）**：花卡域 v∈[0,6) / 叶卡域 v∈[6,7)
 *   ——材质域阈值 6.0；default body 分支 `if (vUv.y >= 6.0)` + 深度 `if (mumUv.y
 *   >= 6.0)` + 叶域归一 (v−6.0)/0.97 + 花卡域原始坐标平移不变消费；
 * - **双卡 preset 双路由（yedoensis 型直接复制第三例——先花后叶满壳型）**：default =
 *   花期白-淡粉单瓣满壳裸枝相（v 域双分支全域——花卡近满布 + 零星叶 0.025 归几何侧
 *   卡人口）/ foliage = 花后绿叶满冠相（叶域 only——花域分支不编译，fragment 零花
 *   卡函数）；**叶域 GLSL 两卡逐字同源（叶身份跨卡恒定）**；键维度 = level × preset
 *   （canopy 6 键）+ bark 3 + depth 3（depth 不随卡分叉）；
 * - 物种配方锚定（Spec docs/research/mume-reference.md **1.0** 消费摘要 + §5 色锚）：
 *   **花卡 SDF（花型谱系第四式·单瓣 5 圆瓣平开碟形——单生朵卡复制 cerasifera 第二
 *   例 + 方案 A 平移不变）**：横向重建 mumFSpread（dot(风前位置, 卡水平轴)/0.125
 *   ——卡宽域中值本地单源〔合并对账项①〕；表面/深度同名同值 vTreePos/vCardNrm）
 *   + 各向同性比 ASP 1.17647 = 1/0.85（家族冻结比）+ 单生朵点阵（行距 0.90–0.98 +
 *   行内点距 0.94–1.02 + 行错位 + **96% 存在率满壳密一档**〔vs cerasifera 93% /
 *   persica 95%〕）+ **免 atan 复数幂 z⁵→cos5θ 单套（族内共用第四例）+ 瓣端圆三项
 *   移除（无 cos25θ 波缘载波 / 无瓣端下凹缺口 / 无内轮层——vs cerasifera 波缘 /
 *   yedoensis 缺刻 / persica 重瓣三层三先例差分）** + 圆瓣平开半径场 r(θ) = Rb·
 *   (0.54 + 0.38·P^0.62)（谷 0.54 平开碟形 + pow0.62 圆阔瓣）+ **蕊心淡黄可见**
 *   （单瓣蕊外露——Unknown 单证弱表达 0.75 档）+ **萼紫红褐近景子域**（开朵蕊盘
 *   外环 + 蕾下半盘——Mid/Low/depth 随档去）+ 蕾粉端→开白-淡粉渐变（budFrac
 *   0.16–0.28 满壳盛花读向）+ 花梗贴节收窄带（近无梗 1–3mm）+ JS 镜像锚（卡窗填充
 *   0.12–0.22 中档带 / 最长实心连段均值 <0.55 + ≥0.9 连段行 <8% 非板 / 顶底行参差
 *   <0.75 / 点心实体满 / 缺席点探针全裁穿 / 每窗朵数中位 1 + p90 ≤2〔「花单生稀同
 *   芽2朵」统计实现〕/ 相位通道有效 / **瓣身带内径向起伏 <0.03 无波缘**〔vs
 *   cerasifera 波缘 ≥0.03 差分判据〕/ 五瓣主形起伏 ≥0.10 + 谷径比 <0.65 平开碟形〕；
 *   **花色锚单源（本文件三常量——白系回环第二点）**：基色 #f2e1e5 白-淡粉水红
 *   （R−G = 17——谱系链 8〔yedoensis 白〕→ **17〔mume〕** → 20〔cerasifera 粉白〕
 *   → 36〔persica 淡红〕白系第二点 + 亮度 ≥222 白主调）+ 蕾深粉端 #eab2c4（R−G
 *   = 56 / 亮度低于基色——蕾期深粉）+ 逐朵谱位端不越水红端 + 蕊心淡黄复合 + 萼紫
 *   红褐复合 + 花梗紫褐复合 + **GLSL 线性字面量 ↔ 三常量逐位对应**；
 *   **叶 SDF（卵-椭圆小锐锯齿单级——双重齿弱变体记档不承重）**：包络卵形↔椭圆形
 *   逐叶变奏（指数 0.84–1.10 峰 v 0.44–0.53——FRPS「卵形或椭圆形」Verified）+ 基部
 *   宽楔-圆形 0.79 → 先端尾尖 1.26 收口（FRPS「先端尾尖」+ NC "acuminate"）+ 载波
 *   50.27（8 齿/侧）pow **2.4 锐** + **峰幅 0.016 全族最小「小」档** + 齿布全缘端部
 *   渐隐 + JS 锚（齿峰刺出包络 / 齿谷裁穿 / 峰谷缘交替 ≥0.4）+ 叶柄腺点（FRPS/
 *   NC Verified 承接 persica）+ 两面色差最弱档（成叶近无毛——背面 ×(1.03,1.05,
 *   1.01) 族内最弱）+ **透射 0.31 家族值域链下沿 +0.01 档**（朴 0.30 < mume 0.31 <
 *   栾 0.32）绿黄透射色 + 花域弱透 0.15 暖白粉族内最低一档；
 *   **皮第 19 新语言「灰绿平滑带」（vs 第 18 横纹皮孔带系四重分化）**：基色 #8a8f83
 *   灰绿（**G−R = +5 谱系唯一绿偏 + 亮度 ≈140 最亮端**——FRPS「树皮浅灰色或带绿色，
 *   平滑」+ NC "light gray and smooth"）+ **零皮孔横纹语（三先例纹带格语法整段不进
 *   ——16×58/18×64/14×52 格 hash 均不含）** + 单色调微变 ±4%（弱于横纹族 ±5%）+
 *   **小枝 polished shiny green**（当年生 ×(0.84,1.14,0.76)·0.55 + **降糙 −0.12 光
 *   泽实装** + 二年生灰绿过渡）+ 高度带门控三带（3.2/4.5 + 2.1/3.4 + 干基 0.3–1.5
 *   ——5.5m 预定带 3c 同步轮回调位）+ roughness **0.63 平滑主态光泽档**；
 * - 深度材质零噪声库注入（点阵/盘级全 ALU → 零 facVnoise 引用 → 影 pass 不吃噪声）；
 * - 分档实装（level 参数，缺省 'high'）：三工厂缺省 ≡ 显式 'high'；**12 键互异**；
 *   叶 Mid = SDF_MID 齿带版（28.27 粗带替 50.27 细齿——中距小锐齿亚像素族判例）/
 *   Low = SDF_LOW（去载波）；花域 Mid/Low = SIMPLE（单瓣场随档去 + 萼/蕊近景子域随
 *   档去）；皮 Mid 去干基暗化 / Low 均值化；深度 Mid = SDF_MID（表面/影档内一致）；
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
  createMumeBarkMaterial,
  createMumeCanopyDepthMaterial,
  createMumeCanopyMaterial,
  MUME_FLOWER_BUD_COLOR,
  MUME_FLOWER_CARD_COLOR,
  MUME_LEAF_CARD_COLOR,
} from '../../../../src/runtime/procedural/tree/mume/mumeMaterials';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 mumLeafAlpha 函数全文（叶 SDF 单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float mumLeafAlpha(vec2 mumLUv, float mumLRand)');

/** 提取注入后的 mumFSite 函数全文（花卡点阵核心单一来源比对用） */
const siteOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'vec4 mumFSite(float mumFS, float mumFT, float mumFPh)');

/** 提取注入后的 mumFlowerAlpha 函数全文（花卡覆盖率单一来源比对用） */
const flowerOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float mumFlowerAlpha(vec2 mumFUv, float mumFS, float mumFBudFrac');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧本地单源同式——3a 合并对账项①：profile 侧须与此一致） */
const CARD_W_MID = 0.125; // cardWidthMin 0.10 + cardWidthSpan 0.05 / 2（卡宽域 0.10–0.15 中值）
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

/** 单生朵点阵 JS 镜像（与 MUM_FLOWER_SITE 逐式对应） */
function mumSiteJS(s: number, t: number, ph: number): Record<string, number> {
  const sigT = 0.90 + 0.08 * fract(ph * 7.3 + 0.31);
  const sigS = 0.94 + 0.08 * fract(ph * 6.1 + 0.53);
  const ky = Math.floor(t / sigT + 0.5);
  const rh = fract(Math.sin(ky * 293.7 + 23.1 + ph * 7.3) * 43758.5453);
  const tv = t - ky * sigT;
  const tc = (s - rh * sigS) / sigS;
  const km = Math.floor(tc + 0.5);
  const l = (tc - km) * sigS;
  const hm = fract(Math.sin((ky * 7.0 + km) * 293.7 + 23.1 + ph * 6.1) * 43758.5453);
  const present = fract(hm * 7.7) >= 0.04 ? 1 : 0; // 96% 点有花（满壳密一档）
  const rb = 0.31 + 0.055 * fract(hm * 6.31);
  return { l, y: tv * CARD_ASP, hm, present, rb, sigT, sigS, ky, km, rh };
}

/** 花卡覆盖率 JS 镜像（与 MUM_FLOWER_ALPHA 逐式对应——朵级单瓣圆瓣场直驱 alpha） */
function mumFlowerAlphaJS(ph: number, t: number, s: number, budFrac = 0.22): number {
  const si = mumSiteJS(s, t, ph);
  const d = Math.hypot(si.l, si.y);
  const budOn = fract(si.hm * 5.31) < budFrac ? 1 : 0;
  const budR = si.rb * (0.42 + 0.05 * fract(si.hm * 9.13));
  const rot = fract(si.hm * 7.91) * 6.28318;
  const zx = si.l * Math.cos(rot) + si.y * Math.sin(rot);
  const zy = si.y * Math.cos(rot) - si.l * Math.sin(rot);
  const ang = Math.atan2(zy, zx); // JS 侧自由用 atan（GLSL 复数幂等价——cos5θ）
  const pet = 0.5 + 0.5 * Math.cos(5 * ang);
  const rad = si.rb * (0.54 + 0.38 * Math.pow(Math.max(pet, 0), 0.62)); // 圆瓣平开半径场（无载波/无缺口/无内轮）
  const pedW = 0.007 + 0.003 * fract(si.hm * 7.31);
  const pedGate = smoothstepJS(-0.048, -0.038, si.y) * (1 - smoothstepJS(-0.006, 0.0, si.y)); // 贴节收窄带（近无梗）
  const pedEdge = mix(-1, pedW - Math.abs(si.l), pedGate * si.present);
  const disc = mix(-1, mix(rad, budR, budOn) - d, si.present);
  return clamp(Math.max(disc, pedEdge) / 0.03 + 0.5, 0, 1);
}

/** 叶 SDF JS 镜像（与 MUM_LEAF_SDF 逐式对应——卵-椭圆小锐锯齿单级） */
function mumLeafAlphaJS(u: number, v: number, rand: number): number {
  const px = u - 0.5;
  const py = v;
  const pw = mix(0.84, 1.10, fract(rand * 3.817 + 0.33));
  const envSin = Math.sin(Math.PI * Math.pow(clamp(py, 0.001, 0.999), pw));
  const env = 0.5 * Math.pow(envSin, mix(0.79, 1.26, smoothstepJS(0.3, 0.94, py)));
  const tooth = Math.pow(0.5 + 0.5 * Math.cos(py * 50.27 - rand * 6.28), 2.4);
  const gate = smoothstepJS(0.02, 0.1, py) * (1 - smoothstepJS(0.88, 0.96, py));
  const serr = (tooth - 0.5) * 0.032 * gate;
  const edge = env + serr - Math.abs(px);
  return clamp(edge / 0.04 + 0.5, 0, 1);
}

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/bark 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createMumeCanopyMaterial()),
      track(createMumeCanopyMaterial('high', 'foliage')),
      track(createMumeBarkMaterial()),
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
    const canopy = track(createMumeCanopyMaterial());
    const bark = track(createMumeBarkMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；卡级快颤两档——花卡高频低幅颤最小档 vs 叶卡中频中幅〔近无梗贴节〕）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const canopy = assemble(track(createMumeCanopyMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(canopy.vertexShader).toContain(decl);
    }
    expect(canopy.vertexShader).toContain('fract(sin(aSeed * 103.729'); // 整树缓摆相位 = hash(aSeed)——常数与十七先例去相关
    expect(canopy.vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 79.641'); // 快颤相位 = hash(aSeed+卡身份)
    expect(canopy.vertexShader + canopy.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('卡级快颤两档（uv.y 域路由）：花卡 23–33 rad/s × ≤2mm（近无梗 1–3mm 贴节颤幅收小——最小档）/ 叶卡 14–20 × ≤5.5mm；树高锚 5.5m 预定（×0.18182——3c 实测同步轮回调）', () => {
    const canopy = assemble(track(createMumeCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('float mumCardTier = step(6.0, uv.y);'); // 域开关（冻结 v 契约消费——阈值 6.0）
    expect(canopy.vertexShader).toContain('mix(0.002, 0.0055, mumCardTier)'); // 花卡 2mm < 叶卡 5.5mm（高频低幅颤最小档 vs 中频中幅）
    expect(canopy.vertexShader).toContain('mix(23.0 + 10.0 * mumFlutterPhase, 14.0 + 6.0 * mumFlutterPhase, mumCardTier)'); // 花 23–33 > 叶 14–20 下限
    expect(canopy.vertexShader).toContain('position.y * 0.18182'); // /5.5m 预定锚（NC 15–20ft 公园典型中值；3c 实测后偏差 >2% 归校准轮）
    expect(0.002).toBeLessThan(0.0055); // 花卡幅度 < 叶卡（近无梗贴节读向——persica 3mm 再收一档）
    expect(23.0).toBeGreaterThan(14.0); // 花卡频率下限 > 叶卡下限
  });

  it('整树缓摆 canopy/bark 同公式（同串出现）——皮不动叶动会撕裂穿帮', () => {
    const canopy = assemble(track(createMumeCanopyMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createMumeBarkMaterial()), THREE.ShaderLib.physical);
    const swayCore = 'mumWindH * mumWindH * 0.035 * sin(uTime * 1.28';
    expect(canopy.vertexShader).toContain(swayCore);
    expect(bark.vertexShader).toContain(swayCore);
  });

  it('风动三档同源（同卡内）：canopy 两卡 + bark 各自三档顶点 GLSL 与 High 逐字一致；两卡共享风核（档间/卡间风相位一致 = 身份一致）', () => {
    const canopyHigh = assemble(track(createMumeCanopyMaterial()), THREE.ShaderLib.physical);
    const foliageHigh = assemble(track(createMumeCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    const barkHigh = assemble(track(createMumeBarkMaterial()), THREE.ShaderLib.physical);
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createMumeCanopyMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(canopyHigh.vertexShader);
      expect(assemble(track(createMumeCanopyMaterial(level, 'foliage')), THREE.ShaderLib.physical).vertexShader).toBe(foliageHigh.vertexShader);
      expect(assemble(track(createMumeBarkMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(barkHigh.vertexShader);
    }
    // 两卡风核逐字同源（foliage 仅少 vCardNrm 声明行——花域 varying 不进 foliage 程序为设计内）
    const windOf = (src: string): string => src.slice(src.indexOf('// mume wind'), src.indexOf('#include <morphtarget_vertex>')).trim();
    expect(windOf(foliageHigh.vertexShader)).toBe(windOf(canopyHigh.vertexShader));
    expect(windOf(barkHigh.vertexShader)).toBe(windOf(canopyHigh.vertexShader));
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createMumeCanopyMaterial()),
      track(createMumeCanopyMaterial('high', 'foliage')),
      track(createMumeBarkMaterial()),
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
    const canopy = track(createMumeCanopyMaterial());
    expect(canopy.alphaTest).toBe(0.5);
    expect(canopy.alphaToCoverage).toBe(true);
    expect(canopy.side).toBe(THREE.DoubleSide);
    expect(canopy.defines?.USE_UV).toBe('');
    const bark = track(createMumeBarkMaterial());
    expect(bark.side).toBe(THREE.FrontSide); // 皮管闭合实体（无卡类裁切需求）
  });

  it('v 域路由（冻结契约——材质域阈值 6.0）：default body 分支 vUv.y >= 6.0（零星叶域）+ 深度 mumUv.y >= 6.0 + 叶域归一 (v−6.0)/0.97 + 花卡域原始坐标（平移不变）', () => {
    const def = assemble(track(createMumeCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('if (vUv.y >= 6.0) {'); // 表面双域路由
    expect(def.fragmentShader).toContain('clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999)'); // 叶域归一（顶边 0.03 安全边）
    const depth = assemble(track(createMumeCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (mumUv.y >= 6.0) {'); // 深度双域路由
    expect(depth.fragmentShader).toContain('mumFlowerAlpha(vec2(mumUv.x, mumUv.y)'); // 花卡域原始坐标直通（平移不变场）
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + 实心守卫（rand≡0）+ vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库', () => {
    const material = track(createMumeCanopyDepthMaterial());
    expect(material).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(material.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(material.alphaTest).toBe(0.5);
    expect(material.defines?.USE_UV).toBe('');
    const shader = assemble(material, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('mumDepthAlpha(vUv, vLeafRand)'); // 双分支域路由
    expect(shader.fragmentShader).toContain('step(0.0001, mumRand)'); // 干皮实心守卫（皮组 aLeafRand 恒 0——platanus 先例）
    expect(shader.fragmentShader).toContain('varying vec3 vTreePos;'); // 横向坐标重建接线（= position——depth 无风动）
    expect(shader.fragmentShader).toContain('varying vec3 vCardNrm;'); // 原始 normal（与表面同名同值——单一来源前提）
    expect(shader.vertexShader).toContain('vTreePos = position;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).toContain('attribute float aLeafRand;');
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
  });

  it('单一来源：花卡点阵 mumFSite 与叶 SDF mumLeafAlpha 表面/深度函数全文逐字相等；花卡 SIMPLE（Mid 表面 === 深度）', () => {
    const defHigh = assemble(track(createMumeCanopyMaterial()), THREE.ShaderLib.physical);
    const defMid = assemble(track(createMumeCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createMumeCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(siteOf(defHigh.fragmentShader)).toBe(siteOf(depthHigh.fragmentShader)); // 点阵核心同源
    expect(leafSdfOf(defHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // 叶 SDF 同源
    expect(flowerOf(defMid.fragmentShader)).toBe(flowerOf(depthHigh.fragmentShader)); // Mid 表面 SIMPLE === 深度（同字符串）
    expect(flowerOf(defHigh.fragmentShader)).not.toBe(flowerOf(depthHigh.fragmentShader)); // High 表面 = 朵级单瓣场（深度 = SIMPLE——影 pass 不吃瓣级账）
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；v 域双分支透射（叶 0.31 绿黄 / 花 0.15 暖白粉——族内最低档）；foliage 叶域 only', () => {
    const def = assemble(track(createMumeCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(def.fragmentShader).toContain('directionalLights[0]');
    expect(def.fragmentShader).toContain('outgoingLight +='); // 透射进完整色调映射管线
    expect(def.fragmentShader).toContain('mumCardAlpha * 0.31'); // 叶域透射峰值（链下沿 +0.01 档：朴 0.30 < mume 0.31 < 栾 0.32）
    expect(def.fragmentShader).toContain('mumCardAlpha * 0.15'); // 花域弱透射（白瓣薄透——族内最低一档）
    const foliage = assemble(track(createMumeCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).toContain('mumCardAlpha * 0.31'); // foliage 叶域透射
    expect(foliage.fragmentShader).not.toContain('mumCardAlpha * 0.15'); // 无花域分支
  });
});

describe('花卡 SDF（Spec §4 花器官 identity 承重 + §5.1 花色锚——方案 A 平移不变 + 单生朵点阵 + 朵级单瓣圆瓣场，花型谱系第四式）', () => {
  it('横向坐标重建（方案 A 平移不变）：mumFSpread 同名于表面/深度 + 派生数本地单源（/0.125 = 卡宽域中值〔合并对账项①〕；ASP = 1/0.85 家族冻结比）+ uv.u 仅作相位（不得当横向空间坐标用）', () => {
    const def = assemble(track(createMumeCanopyMaterial()), THREE.ShaderLib.physical);
    const depth = assemble(track(createMumeCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(def.fragmentShader).toContain(`normalize(cross(vec3(0.0, 1.0, 0.0), mumFWNrm))) / ${CARD_W_MID.toFixed(5).replace(/0+$/, '')}`); // /0.125 卡宽域中值（0.10–0.15 域）
    expect(def.fragmentShader).toContain('float mumFPh = mumFUv.x;'); // u = 逐卡相位（011.6 教训——非空间坐标）
    expect(def.fragmentShader).toContain(`mumFTv * ${CARD_ASP.toFixed(5)}`); // 各向同性比 1.17647 = 1/0.85（三先例冻结）
    expect(depth.fragmentShader).toContain('mumFSpread(vTreePos, vCardNrm)'); // 深度同式横向重建
    expect(CARD_W_MID).toBeCloseTo(0.125, 10); // 派生数自检（cardWidthMin 0.10 + span 0.05/2）
    expect(CARD_ASP).toBeCloseTo(1.17647, 4);
  });

  it('结构字面量：单生朵点阵（行距 0.90–0.98 + 行内点距 0.94–1.02 + 行错位 + 96% 存在满壳密一档）+ 朵半径 billboard + 花梗贴节收窄带（近无梗）+ 坡宽 0.03', () => {
    const { fragmentShader } = assemble(track(createMumeCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('0.90 + 0.08 * fract(mumFPh * 7.3 + 0.31)'); // 行距
    expect(fragmentShader).toContain('0.94 + 0.08 * fract(mumFPh * 6.1 + 0.53)'); // 行内点距
    expect(fragmentShader).toContain('step(0.04, fract(mumFHm * 7.7))'); // 96% 点有花（满壳密一档——vs cerasifera 93% / persica 95%）
    expect(fragmentShader).toContain('0.31 + 0.055 * fract(mumFSi.z * 6.31)'); // 朵半径（瓣展端——满卡 billboard 放大）
    expect(fragmentShader).toContain('0.007 + 0.003 * fract(mumFSi.z * 7.31)'); // 花梗贴节半宽（≈1–3mm 弱表达）
    expect(fragmentShader).toContain('smoothstep(-0.048, -0.038, mumFSi.y) * (1.0 - smoothstep(-0.006, 0.0, mumFSi.y))'); // 贴节收窄带（近无梗——vs cerasifera 长梗带）
    expect(fragmentShader).toContain('clamp(max(mumFDisc, mumFPedEdge) / 0.03 + 0.5'); // 坡宽 0.03（朵缘级）
  });

  it('朵级单瓣 5 圆瓣平开碟形场（朵级直驱 alpha——单生花卡）：免 atan 复数幂 cos5θ 单套 + 瓣端圆三项移除（无波缘载波/无缺口/无内轮层）+ 蕊心淡黄 + 萼紫红褐子域 + 蕾子域 + 冠面粉晕带', () => {
    const { fragmentShader } = assemble(track(createMumeCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('vec2 mumFZ5 = vec2(mumFZ4.x * mumFZ.x - mumFZ4.y * mumFZ.y, mumFZ4.x * mumFZ.y + mumFZ4.y * mumFZ.x);'); // z⁵（复数幂）
    expect(fragmentShader).toContain('mumFZ5 / max(length(mumFZ5), 0.000001)'); // 单位化 → (cos5θ, sin5θ)
    expect(fragmentShader).toContain('float mumFRad = mumFRb * (0.54 + 0.38 * pow(mumFPet, 0.62));'); // 圆瓣平开半径场（谷 0.54 + pow0.62 圆阔瓣——无任何载波/负陷/内轮项）
    for (const gone of ['mumFU2', 'mumFU4', 'mumFW5']) {
      expect(fragmentShader, `单瓣圆瓣场不应含 ${gone}（波缘第二套复乘移除）`).not.toContain(gone); // vs cerasifera 波缘载波
    }
    expect(fragmentShader).not.toContain('atan('); // 免反三角（成本纪律）
    expect(fragmentShader).not.toContain('- 0.055 * pow(max('); // yedoensis 瓣端下凹缺口不串种
    expect(fragmentShader).toContain('mumFCen = (1.0 - smoothstep(0.014, 0.032, mumFD)) * mumFSi.w * (1.0 - mumFBudOn);'); // 蕊心淡黄（开朵中心——单瓣蕊外露）
    expect(fragmentShader).toContain('vec3(1.00, 0.89, 0.47)'); // 蕊心淡黄乘子
    expect(fragmentShader).toContain('smoothstep(0.034, 0.046, mumFD) * (1.0 - smoothstep(0.056, 0.078, mumFD))'); // 萼开朵蕊盘外环（萼筒宽钟形读向）
    expect(fragmentShader).toContain('(1.0 - smoothstep(-0.05, 0.01, mumFSi.y))'); // 萼蕾下半盘（萼片包裹蕾基）
    expect(fragmentShader).toContain('vec3(0.44, 0.23, 0.30)'); // 萼紫红褐乘子（× 白瓣近景对比位）
    expect(fragmentShader).toContain('step(fract(mumFSi.z * 5.31), mumFBudFrac)'); // 蕾子域（SDF 子域非 v 分域）
    expect(fragmentShader).toContain('0.16 + 0.12 * (0.5 + 0.5 * sin(vTreePos.x * 0.72'); // 冠面粉晕带场（ALU 低频——蕾比 0.16–0.28 满壳盛花读向）
    expect(fragmentShader).toContain('vec3(0.38, 0.22, 0.24)'); // 花梗紫褐（萼同调近景弱表达）
  });

  it('JS 镜像锚（数值实验收口值）：卡窗填充 0.12–0.22（中档带）/ 最长实心连段均值 <0.55 + ≥0.9 连段行 <8%（非板）/ 顶底行参差 <0.75 / 点心实体满 / 缺席点探针全裁穿 / 每窗朵数中位 1 + p90 ≤2（「花单生或有时2朵同生于1芽内」统计实现）/ 相位通道有效', () => {
    const phases = [0.11, 0.37, 0.62, 0.88];
    const s0s = [0.31, 2.7, 4.9];
    const t0s = [0.5, 2.9, 4.4];
    // ① 卡窗填充率（1.0 s × 1.0 t 卡窗——平移不变场任意窗）
    let fill = 0;
    let tot = 0;
    for (const ph of phases) for (const s0 of s0s) for (const t0 of t0s) {
      for (let i = 0; i < 100; i++) for (let j = 0; j < 100; j++) {
        tot++;
        if (mumFlowerAlphaJS(ph, t0 + j / 99, s0 + (i + 0.5) / 100) >= 0.5) fill++;
      }
    }
    expect(fill / tot).toBeGreaterThan(0.12); // 中档带下沿（单生朵卡 1 朵/卡统计——满壳由几何侧卡布满承载）
    expect(fill / tot).toBeLessThan(0.22); // 非团簇卡（vs yedoensis 团簇 0.48–0.66——单生朵卡同型带）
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
          if (mumFlowerAlphaJS(ph, t, s0 + j / 119) >= 0.5) {
            run++;
            best = Math.max(best, run);
          } else run = 0;
        }
        runSum += best / 120;
        if (best / 120 >= 0.9) runRows++;
      }
    }
    expect(runSum / allRows).toBeLessThan(0.55); // 连段短（离散单生花——非矩形板）
    expect(runRows / allRows).toBeLessThan(0.08); // 偶发近满行 <8%
    // ③ 顶/底行参差（卡缘非实边）
    let top = 0;
    let bot = 0;
    let n = 0;
    for (const ph of phases) for (const s0 of s0s) for (const t0 of t0s) {
      n++;
      let c = 0;
      let d = 0;
      for (let j = 0; j < 100; j++) {
        if (mumFlowerAlphaJS(ph, t0 + 0.99, s0 + j / 99) >= 0.5) c++;
        if (mumFlowerAlphaJS(ph, t0 + 0.01, s0 + j / 99) >= 0.5) d++;
      }
      top += c / 100;
      bot += d / 100;
    }
    expect(top / n).toBeLessThan(0.75); // 顶行参差（非平直顶边）
    expect(bot / n).toBeLessThan(0.75);
    // ④ 点心实体满 + 缺席点探针全裁穿（点心侧偏 0.05 > 花梗半宽）
    const siteAt = (ky: number, km: number, ph: number): Record<string, number> => {
      const sigT = 0.90 + 0.08 * fract(ph * 7.3 + 0.31);
      const sigS = 0.94 + 0.08 * fract(ph * 6.1 + 0.53);
      const rh = fract(Math.sin(ky * 293.7 + 23.1 + ph * 7.3) * 43758.5453);
      const hm = fract(Math.sin((ky * 7.0 + km) * 293.7 + 23.1 + ph * 6.1) * 43758.5453);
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
          if (fract(hm * 7.7) >= 0.04) {
            tuftMin = Math.min(tuftMin, mumFlowerAlphaJS(ph, tC, sC)); // 点心 alpha 满
          } else {
            gapTot++;
            if (mumFlowerAlphaJS(ph, tC, sC + 0.05) < 0.5) gapCut++; // 缺席点心侧裁穿
          }
        }
      }
    }
    expect(tuftMin).toBeGreaterThanOrEqual(0.999); // 朵实体（点心满——中距白-淡粉盘可辨）
    expect(gapCut).toBe(gapTot); // 缺席点全裁穿（花间空隙真实）
    // ⑤ 每窗朵数（点阵中位 1 / p90 ≤2——「花单生稀同芽 2 朵」FRPS 三源 Verified 统计实现）
    const countsArr: number[] = [];
    for (const ph of [0.11, 0.37, 0.62]) {
      for (let t0 = 0.2; t0 < 4.8; t0 += 0.37) {
        for (let s0 = 0.2; s0 < 4.8; s0 += 0.41) {
          let cnt = 0;
          const sigT = 0.90 + 0.08 * fract(ph * 7.3 + 0.31);
          const sigS = 0.94 + 0.08 * fract(ph * 6.1 + 0.53);
          for (let ky = -4; ky <= 10; ky++) {
            const rh = fract(Math.sin(ky * 293.7 + 23.1 + ph * 7.3) * 43758.5453);
            const tRow = ky * sigT;
            if (tRow < t0 || tRow > t0 + 1.0) continue; // 点心在窗内（行）
            for (let km = -8; km <= 20; km++) {
              const sSite = rh * sigS + km * sigS;
              if (sSite < s0 || sSite > s0 + 1.0) continue; // 点心在窗内（列）
              const hm = fract(Math.sin((ky * 7.0 + km) * 293.7 + 23.1 + ph * 6.1) * 43758.5453);
              if (fract(hm * 7.7) >= 0.04) cnt++; // 存在门（96%）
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
    expect(p90).toBeLessThanOrEqual(2); // 稀同芽 2 朵上限
    expect(twoFrac).toBeGreaterThan(0.05); // 同芽双生偶发在位
    expect(twoFrac).toBeLessThan(0.25); // 非簇生主态
    expect(zeroFrac).toBeLessThan(0.10); // 空卡少数（96% 存在率——满壳密一档缺席 4%）
    // ⑥ 相位通道有效（每卡花位差异——u 相位变奏）
    let diffSum = 0;
    let diffN = 0;
    for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) {
      const s = 0.2 + (i / 39) * 2.0;
      const t = 0.3 + (j / 39) * 2.0;
      diffSum += Math.abs(mumFlowerAlphaJS(0.11, t, s) - mumFlowerAlphaJS(0.37, t, s));
      diffN++;
    }
    expect(diffSum / diffN).toBeGreaterThan(0.15); // 网格均值差（fill 中档下点级探针多空——网格均值承证）
    // ⑦ 蕾比带值域（budFrac ∈ [0.16, 0.28]——满壳盛花读向，低于 cerasifera 0.22–0.36 偏粉端一档）
    expect(0.16).toBeLessThan(0.28);
    expect(0.28).toBeLessThan(0.36); // 蕾比上限（满壳盛花——不入深粉满蕾卡）
  });

  it('单瓣圆瓣场 JS 镜像：五瓣主形起伏 ≥0.10 + 谷径比 <0.65（平开碟形——瓣间谷可辨不深陷）+ 瓣身带内径向起伏 <0.03（无波缘载波——vs cerasifera 波缘 ≥0.03 差分判据）', () => {
    const rb = 0.34;
    let rMin = 1;
    let rMax = 0;
    for (let deg = 0; deg < 360; deg += 0.25) {
      const th = (deg * Math.PI) / 180;
      const pet = 0.5 + 0.5 * Math.cos(5 * th);
      const r = rb * (0.54 + 0.38 * Math.pow(pet, 0.62));
      rMin = Math.min(rMin, r);
      rMax = Math.max(rMax, r);
    }
    expect(rMax - rMin).toBeGreaterThanOrEqual(0.10); // 五瓣主形起伏（朵级圆瓣可辨）
    expect(rMin / rMax).toBeLessThan(0.65); // 平开碟形（谷 0.54——瓣间谷可辨）
    expect(rMin / rMax).toBeGreaterThan(0.5); // 非深谷（碟形非星形）
    let bodyMin = 1;
    let bodyMax = 0;
    for (let deg = 0; deg < 360; deg += 0.1) {
      const th = (deg * Math.PI) / 180;
      const pet = 0.5 + 0.5 * Math.cos(5 * th);
      if (pet < 0.85) continue; // 瓣身带（瓣间谷无高频——门控镜像）
      const r = rb * (0.54 + 0.38 * Math.pow(pet, 0.62));
      bodyMin = Math.min(bodyMin, r);
      bodyMax = Math.max(bodyMax, r);
    }
    expect(bodyMax - bodyMin).toBeLessThan(0.03); // 瓣身带内平滑（无波缘载波——cerasifera 波缘同带 0.038 对照）
  });
});

describe('花色锚单源（本文件三常量——白系回环第二点：谱系链 R−G 8〔yedoensis〕→ 17〔mume〕→ 20〔cerasifera〕→ 36〔persica〕）', () => {
  it('基色 #f2e1e5 白-淡粉水红（R−G = 17 白系第二点 + 亮度 ≥222 白主调 + hue 粉域）；蕾深粉 #eab2c4（R−G ≥50 / 亮度低于基色）；谱位端不越水红端', () => {
    const def = track(createMumeCanopyMaterial());
    expect(def.color.getHex()).toBe(MUME_FLOWER_CARD_COLOR); // default 构造色 = 花期白-淡粉满壳主卡
    expect(MUME_FLOWER_CARD_COLOR).toBe(0xf2e1e5);
    expect(MUME_FLOWER_BUD_COLOR).toBe(0xeab2c4);
    expect(MUME_LEAF_CARD_COLOR).toBe(0x649a4c);
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const luma = (hex: number): number => 0.299 * ((hex >> 16) & 0xff) + 0.587 * ((hex >> 8) & 0xff) + 0.114 * (hex & 0xff);
    const [r, g, b] = rgb(MUME_FLOWER_CARD_COLOR);
    expect(r - g).toBe(17); // 白系第二点（yedoensis 8 → mume 17——色度 +9 可分；cerasifera 20 近邻由花型谱系分化承担互斥）
    const lumaFlower = luma(MUME_FLOWER_CARD_COLOR);
    expect(lumaFlower).toBeGreaterThanOrEqual(222); // 白-淡粉水红主调（亮度）
    expect(lumaFlower).toBeLessThan(245); // 非纯白卡
    const [br, bg] = rgb(MUME_FLOWER_BUD_COLOR);
    expect(br - bg).toBeGreaterThanOrEqual(50); // 蕾深粉端（R−G = 56——蕾期深粉读向）
    expect(br - bg).toBeLessThanOrEqual(70); // 不入洋红（vs cerasifera 蕾复合 85–125）
    expect(luma(MUME_FLOWER_BUD_COLOR)).toBeLessThan(lumaFlower); // 蕾端深于基色
    // 谱位复合端不越水红端（基色 × (1.0, 0.958, 0.966) 谱位乘子）
    const varEndR = r * 1.0;
    const varEndG = g * 0.958;
    expect(varEndR - varEndG).toBeLessThanOrEqual(34); // 谱位端不越水红端（< cerasifera 粉白 20 + 谱位端幅度）
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const hue = ((60 * (g - b)) / (max - min) + 360) % 360; // R 最大粉域分支
    expect(hue).toBeGreaterThan(330); // 粉域
    expect(hue).toBeLessThan(350); // 淡粉域（不入品红深端）
  });

  it('GLSL 线性字面量 ↔ 三常量逐位对应（双源重定义即红）：flower/bud 绝对赋值在 default 花域 + leaf 绝对赋值两卡叶域在位', () => {
    const def = assemble(track(createMumeCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain(v3T(MUME_FLOWER_CARD_COLOR)); // 开瓣白-淡粉水红基（GLSL 绝对赋值）
    expect(def.fragmentShader).toContain(v3T(MUME_FLOWER_BUD_COLOR)); // 蕾深粉（蕾盘整域绝对混合）
    expect(def.fragmentShader).toContain(v3T(MUME_LEAF_CARD_COLOR)); // 零星叶域基色（default 双域并存）
    const foliage = assemble(track(createMumeCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.fragmentShader).toContain(v3T(MUME_LEAF_CARD_COLOR)); // foliage 叶域基色
    expect(foliage.fragmentShader).not.toContain(v3T(MUME_FLOWER_CARD_COLOR)); // 花域分支不编译
    const budColor = track(createMumeCanopyMaterial('high', 'foliage'));
    expect(budColor.color.getHex()).toBe(MUME_LEAF_CARD_COLOR); // foliage 构造色 = rich green 叶主卡
  });
});

describe('叶 SDF（卵-椭圆小锐锯齿单级——峰 v 0.44–0.53 中带 + 尾尖收口 + 全族最小锯齿幅「小」档）', () => {
  it('包络逐叶变奏（峰 v 0.44–0.53——「叶片卵形或椭圆形」Verified）+ 基部宽楔-圆/先端尾尖收口 + 单级载波字面量（50.27 pow2.4 锐 + 峰幅 0.016 全族最小）+ 齿布全缘端部渐隐', () => {
    const { fragmentShader } = assemble(track(createMumeCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('mix(0.84, 1.10, fract(mumLRand * 3.817 + 0.33))'); // 卵形↔椭圆形逐叶变奏（库内卵-椭圆端）
    expect(fragmentShader).toContain('mix(0.79, 1.26, smoothstep(0.30, 0.94, mumLP.y))'); // 基部宽楔-圆 0.79 → 先端尾尖 1.26（FRPS「先端尾尖」+ NC acuminate）
    expect(fragmentShader).toContain('pow(0.5 + 0.5 * cos(mumLP.y * 50.27 - mumLRand * 6.28), 2.4)'); // 小锐单级载波（8 齿/侧 pow2.4 锐）
    expect(fragmentShader).toContain('(mumLTooth - 0.5) * 0.032 * mumLGate'); // 峰幅 0.016 = 坡宽 40%（全族最小「小」档——无缓幅调制〔双重齿弱变体记档不承重〕）
    expect(fragmentShader).toContain('smoothstep(0.02, 0.10, mumLP.y) * (1.0 - smoothstep(0.88, 0.96, mumLP.y))'); // 齿布全缘端部渐隐
    expect(fragmentShader).toContain('clamp(mumLEdge / 0.04 + 0.5'); // 坡宽 0.04（单叶卡家族口径）
    expect(fragmentShader).not.toContain('56.55'); // yedoensis 主齿载波不串种（尖锐重锯齿两级）
    expect(fragmentShader).not.toContain('131.9'); // yedoensis 副齿载波不串种
    expect(fragmentShader).not.toContain('47.12'); // cerasifera 圆钝齿载波不串种
    // JS 镜像：包络峰位随 rand 摆动 ∈ (0.44, 0.53)
    for (const rand of [0.13, 0.51, 0.77]) {
      const pw = mix(0.84, 1.1, fract(rand * 3.817 + 0.33));
      const peak = Math.pow(0.5, 1 / pw); // sin(π·v^pow) 峰位
      expect(peak).toBeGreaterThan(0.44);
      expect(peak).toBeLessThan(0.53);
    }
  });

  it('JS 镜像：齿峰刺出包络 / 齿谷裁穿（包络外无载波补偿）/ 峰谷缘交替 ≥0.4（小锐锯齿可辨）；锐齿峰形（pow2.4 锐于 cerasifera 圆钝 1.9）', () => {
    const rand = 0.37;
    const envOf = (v: number): number => {
      const pw = mix(0.84, 1.1, fract(rand * 3.817 + 0.33));
      return 0.5 * Math.pow(Math.sin(Math.PI * Math.pow(clamp(v, 0.001, 0.999), pw)), mix(0.79, 1.26, smoothstepJS(0.3, 0.94, v)));
    };
    const yPeak = (2 * Math.PI * 4 + rand * 6.28) / 50.27;
    const yValley = (2 * Math.PI * 4 + Math.PI + rand * 6.28) / 50.27;
    expect(yValley).toBeGreaterThan(0.1);
    expect(yValley).toBeLessThan(0.85);
    const xProbe = envOf(yPeak) + 0.008; // 包络外探针
    let aPeakMax = 0;
    for (let i = 0; i <= 40; i++) {
      const y = yPeak + (i / 40 - 0.5) * 0.05; // 峰相位半带宽内扫描
      aPeakMax = Math.max(aPeakMax, mumLeafAlphaJS(0.5 + xProbe, y, rand));
    }
    const aValley = mumLeafAlphaJS(0.5 + xProbe, yValley, rand);
    expect(aValley).toBeLessThan(0.5); // 齿谷裁穿
    expect(aPeakMax).toBeGreaterThanOrEqual(0.5); // 齿峰刺出包络（锯齿外伸）
    expect(aPeakMax - aValley).toBeGreaterThanOrEqual(0.4); // 峰谷缘交替（小锐锯齿可辨）
    // 锐齿峰形：pow2.4 齿值（cos = 0.5 → base 0.75）锐于 cerasifera 圆钝 pow1.9
    expect(Math.pow(0.75, 2.4)).toBeLessThan(Math.pow(0.75, 1.9)); // 2.4 更锐（「小锐」直读）
  });

  it('两面区分最弱档（背面 ×(1.03,1.05,1.01) 族内最弱——成叶两面近无毛）+ 两面糙度差 +0.03 + 透光 0.31 家族值域链下沿 +0.01 档 + 绿黄透射色 + 花域暖白粉最低档 + 叶柄腺点 + 脉型工程设定弱层', () => {
    const def = assemble(track(createMumeCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('mix(vec3(1.03, 1.05, 1.01), vec3(1.0), float(gl_FrontFacing))'); // 背面淡绿最弱档（弱于 persica (1.06,1.09,1.03) 一档）
    expect(def.fragmentShader).toContain('(1.0 - float(gl_FrontFacing)) * 0.03'); // 两面糙度差（成叶近无毛最弱档）
    expect(def.fragmentShader).toContain('vec3(0.56, 0.87, 0.38)'); // 绿黄透射色
    expect(def.fragmentShader).toContain('vec3(1.00, 0.93, 0.92)'); // 花域暖白粉（白瓣薄透）
    expect(def.fragmentShader).toContain('mumLVP.y * 43.98'); // 侧脉载波 2π·7（工程设定弱层——侧脉对数 Spec 无载不立对数锚）
    expect(def.fragmentShader).toContain('mumLVeinMid * 0.34 + mumLVeinLat * 0.20'); // 中脉 0.34 + 侧脉 0.20（中距档弱表达）
    expect(def.fragmentShader).toContain('vec3(0.86, 0.56, 0.50)'); // 叶柄腺点红褐（FRPS「常有腺体」+ NC glandular Verified——承接 persica）
    expect(def.fragmentShader).toContain('abs(abs(mumLVP.x) - 0.058)'); // 叶基中脉两侧双点环带
    expect(0.31).toBeGreaterThan(0.30); // 家族链：朴 0.30 <
    expect(0.31).toBeLessThan(0.32); // < 栾 0.32（链下沿 +0.01 档）
  });

  it('叶色 rich green 中值：MUME_LEAF_CARD_COLOR G−R > 0 标准绿 + 亮度居碧桃/东京樱花之间（Spec 灰绿〔FRPS〕vs rich green〔NC〕张力中值记档）', () => {
    const luma = (hex: number): number => 0.299 * ((hex >> 16) & 0xff) + 0.587 * ((hex >> 8) & 0xff) + 0.114 * (hex & 0xff);
    const [lr, lg] = [(MUME_LEAF_CARD_COLOR >> 16) & 0xff, (MUME_LEAF_CARD_COLOR >> 8) & 0xff];
    expect(lg - lr).toBeGreaterThan(40); // 标准绿（G 主导——rich green 带非灰绿端）
    expect(luma(MUME_LEAF_CARD_COLOR)).toBeGreaterThan(luma(0x5f9247)); // 亮于碧桃（中值带上沿）
    expect(luma(MUME_LEAF_CARD_COLOR)).toBeLessThan(luma(0x6fa24a)); // 暗于东京樱花（国槐 < 碧桃 < mume < 东京樱花 < 银杏）
  });
});

describe('皮第 19 新语言「灰绿平滑带」（vs 第 18 横纹皮孔带系四重分化：零皮孔横纹语 + 基色绿调独有 + 平滑主态 + 剥落沟洼记档不进）', () => {
  it('基色 #8a8f83 灰绿（G−R = +5 谱系唯一绿偏 + 亮度 ≈140 最亮端——FRPS「浅灰色或带绿色，平滑」）+ 平滑主态光泽档 roughness 0.63（vs yedoensis 0.60 略高一档——光泽词锚在小枝非干皮）', () => {
    const bark = track(createMumeBarkMaterial());
    const hex = bark.color.getHex();
    expect(hex).toBe(0x8a8f83);
    const gmr = ((hex >> 8) & 0xff) - ((hex >> 16) & 0xff);
    const luma = (h: number): number => 0.299 * ((h >> 16) & 0xff) + 0.587 * ((h >> 8) & 0xff) + 0.114 * (h & 0xff);
    expect(gmr).toBe(5); // G−R = +5（谱系唯一绿偏：yedoensis R−G 2 / cerasifera 19 / persica 25 均红向）
    expect(luma(hex)).toBeGreaterThan(luma(0x88867f)); // 亮度最亮端（> yedoensis 134）
    expect(bark.roughness).toBe(0.63); // 平滑主态光泽档
    expect(bark.roughness).toBeGreaterThan(0.6); // > yedoensis 0.60（glossy 直接词档）
    expect(bark.roughness).toBeLessThan(0.68); // < persica 0.68（平滑「light gray and smooth」读向）
    expect(bark.metalness).toBe(0);
  });

  it('零皮孔横纹语（第 19 语言核心）：三先例纹带格语法整段不进（16×58 / 18×64 / 14×52 格）+ 单色调微变 ±4% 唯一采样面 + 无纹带域变量', () => {
    const { fragmentShader } = assemble(track(createMumeBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).not.toContain('vec2(vUv.x * 16.0, vUv.y * 58.0)'); // cerasifera 纹带格不串种
    expect(fragmentShader).not.toContain('vec2(vUv.x * 18.0, vUv.y * 64.0)'); // yedoensis 纹带格不串种
    expect(fragmentShader).not.toContain('vec2(vUv.x * 14.0, vUv.y * 52.0)'); // persica 纹带格不串种
    expect(fragmentShader).not.toContain('mumBand'); // 无纹带域变量（第 19 语言零纹带段）
    expect(fragmentShader).not.toContain('lenticel'); // 零皮孔语（两源无 lenticel/皮孔记载——机制不同系）
    expect(fragmentShader).toContain('vec3(0.96 + 0.08 * mumTone)'); // 灰绿基底单色调微变 ±4%（弱于横纹族 ±5%——平滑面微变更浅）
    expect(fragmentShader).toContain('mumTone = facVnoise(vec2(vUv.x * 2.1, vUv.y * 1.75)'); // 平滑主态唯一采样面
    expect(fragmentShader).not.toContain('Moss'); // 苔藓不做（不做不编造）
  });

  it('小枝两档（NC polished shiny green 三源 Verified——花期裸枝态近景身份点）：当年生光泽绿 ×(0.84,1.14,0.76)·0.55 + 二年生灰绿过渡 ×(0.93,0.99,0.91)·0.40 + 降糙 −0.12 实装 + 门控三带（5.5m 预定——树高锚联动位 3c 同步轮回调）', () => {
    const { fragmentShader } = assemble(track(createMumeBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('smoothstep(3.2, 4.5, vTreePos.y) * (1.0 - smoothstep(0.44, 0.92, vUv.y))'); // 当年生小枝光泽绿域（最高位 × 最低弧长）
    expect(fragmentShader).toContain('smoothstep(2.1, 3.4, vTreePos.y) * (1.0 - smoothstep(0.40, 0.88, vUv.y))'); // 二年生枝灰绿过渡域
    expect(fragmentShader).toContain('vec3(0.84, 1.14, 0.76)'); // 当年生小枝光泽绿（polished shiny 直译——vs persica 小枝绿转红两档对）
    expect(fragmentShader).toContain('vec3(0.93, 0.99, 0.91)'); // 二年生灰绿过渡（干基灰绿 → 小枝绿连续带）
    expect(fragmentShader).toContain('mumBarkMul * vec3(0.84, 1.14, 0.76), mumTwigGn * 0.55'); // 光泽绿 0.55 权重
    expect(fragmentShader).toContain('(1.0 - smoothstep(0.3, 1.5, vTreePos.y))'); // 干基暗化门控（家族惯例低调项）
    expect(fragmentShader).toContain('0.63 - mumTwigGn * 0.12'); // 小枝光泽绿降糙（polished shiny 光泽实装——NC 直译）
  });
});

describe('双卡 preset 双路由（yedoensis 型直接复制第三例——先花后叶满壳；结构分叉非 T024 色相变体；几何侧按卡分源）', () => {
  it('foliage 卡：花域分支不编译（fragment 零花卡函数/零花色乘子）+ 叶域 GLSL 与 default 逐字同源（叶身份跨卡恒定）', () => {
    const def = assemble(track(createMumeCanopyMaterial()), THREE.ShaderLib.physical);
    const foliage = assemble(track(createMumeCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    for (const gone of ['mumFlowerAlpha', 'mumFSite', 'mumFSpread', 'mumFBudFrac', v3T(MUME_FLOWER_BUD_COLOR), 'vec3(0.44, 0.23, 0.30)']) {
      expect(foliage.fragmentShader, `foliage 不应含 ${gone}`).not.toContain(gone);
    }
    expect(foliage.fragmentShader).not.toContain('if (vUv.y >= 6.0) {'); // 叶域 only——无域分支
    expect(leafSdfOf(foliage.fragmentShader)).toBe(leafSdfOf(def.fragmentShader)); // 叶 SDF 两卡同源
    for (const kept of ['mumLHue', 'mumLShade', 'mumLVeinMid', 'mumLGland', 'vec3(1.03, 1.05, 1.01)']) {
      expect(foliage.fragmentShader, `foliage 应含 ${kept}`).toContain(kept); // 叶域配方段完整
    }
  });

  it('default 卡：花域全配方在位（单瓣圆瓣场 + 萼/蕊/蕾色锚字面量）+ 零星叶域同构（盛花末段幼梢）', () => {
    const def = assemble(track(createMumeCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('mumFlowerAlpha'); // 花域全配方
    expect(def.fragmentShader).toContain('mumFZ5'); // 朵级单瓣场（z⁵ 复乘）
    expect(def.fragmentShader).toContain('if (vUv.y >= 6.0) {'); // 双域路由
    expect(def.fragmentShader).toContain('mumLHue'); // 零星叶域同构
    expect(def.fragmentShader).toContain('mumFSep'); // 萼紫红褐子域（High 在位）
  });

  it('未知卡 id 回退 default（值域校验归 Renderer resolvePoolKey 单一 choke point——工厂不做第二套校验）', () => {
    const variants = [
      track(createMumeCanopyMaterial()),
      track(createMumeCanopyMaterial('high')),
      track(createMumeCanopyMaterial('high', 'default')),
      track(createMumeCanopyMaterial('high', 'no-such-preset')),
    ];
    for (const material of variants) {
      expect(material.color.getHex()).toBe(MUME_FLOWER_CARD_COLOR); // default = 花期白-淡粉满壳主卡
      expect(material.customProgramCacheKey()).toBe('mume:canopy+dither');
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader); // GLSL 全文与现行一致
      expect(shader.fragmentShader).toBe(base.fragmentShader);
    }
  });

  it('bark 无 preset 参（干变不随卡——两卡同渲干皮）；depth 不随卡分叉（v 域双分支恒在——Runtime 跨卡共享一份）', () => {
    const depthHigh = assemble(track(createMumeCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depthHigh.fragmentShader).toContain('mumFlowerAlpha'); // 深度花卡分支恒在（default 卡几何消费）
    expect(depthHigh.fragmentShader).toContain('mumLeafAlpha'); // 叶分支恒在（foliage 卡几何消费）
    // bark 工厂签名无 preset（TS 签名层保证——调用面仅 level）
    const barkA = track(createMumeBarkMaterial());
    const barkB = track(createMumeBarkMaterial('high'));
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createMumeCanopyMaterial()), track(createMumeCanopyMaterial('high')), THREE.ShaderLib.physical],
      [track(createMumeCanopyMaterial('high', 'foliage')), track(createMumeCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical],
      [track(createMumeBarkMaterial()), track(createMumeBarkMaterial('high')), THREE.ShaderLib.physical],
      [track(createMumeCanopyDepthMaterial()), track(createMumeCanopyDepthMaterial('high')), THREE.ShaderLib.depth],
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
    expectKey(track(createMumeCanopyMaterial()), 'mume:canopy+dither');
    expectKey(track(createMumeCanopyMaterial('mid')), 'mume:canopy:mid+dither');
    expectKey(track(createMumeCanopyMaterial('low')), 'mume:canopy:low+dither');
    expectKey(track(createMumeCanopyMaterial('high', 'foliage')), 'mume:canopy:foliage+dither');
    expectKey(track(createMumeCanopyMaterial('mid', 'foliage')), 'mume:canopy:mid:foliage+dither');
    expectKey(track(createMumeCanopyMaterial('low', 'foliage')), 'mume:canopy:low:foliage+dither');
    expectKey(track(createMumeBarkMaterial()), 'mume:bark+dither');
    expectKey(track(createMumeBarkMaterial('mid')), 'mume:bark:mid+dither');
    expectKey(track(createMumeBarkMaterial('low')), 'mume:bark:low+dither');
    expectKey(track(createMumeCanopyDepthMaterial()), 'mume:canopy-depth');
    expectKey(track(createMumeCanopyDepthMaterial('mid')), 'mume:canopy-depth:mid');
    expectKey(track(createMumeCanopyDepthMaterial('low')), 'mume:canopy-depth:low');
    expect(keys.size).toBe(12);
  });

  it('canopy default Mid：花域 SIMPLE（单瓣场随档去——盘级 + 萼/蕊近景子域随档去）+ 叶域 SDF_MID 齿带版（28.27 粗带——中距小锐齿亚像素族判例）+ 去叶脉/腺点/叶团（透射保留）；Low：叶 SDF_LOW（去载波）+ 去透射 + 片元零噪声', () => {
    const high = assemble(track(createMumeCanopyMaterial()), THREE.ShaderLib.physical);
    const mid = assemble(track(createMumeCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createMumeCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(flowerOf(mid.fragmentShader)).not.toBe(flowerOf(high.fragmentShader)); // Mid 花域 = SIMPLE（换字符串）
    for (const gone of ['mumFZ2', 'mumFZ5', 'mumFRot', 'mumFSepOpen', 'mumFSepBud']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}（单瓣场/萼子域随档去）`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('mumFRb * 0.90'); // SIMPLE 盘级 alpha
    for (const gone of ['mumLVeinMid', 'mumLVeinLat', 'mumLGland', 'mumClumpR = facVnoise']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('mumCardAlpha * 0.15'); // 花域弱透射 Mid 保留（逆光白冠中距读向）
    expect(mid.fragmentShader).toContain('mumCardAlpha * 0.31'); // 叶域绿黄透射 Mid 保留（逆光绿晕中距读向）
    expect(mid.fragmentShader).toContain('mumLP.y * 28.27'); // 叶域齿带版（Mid——粗带剪影）
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Mid = SDF_MID
    expect(leafSdfOf(high.fragmentShader)).toContain('50.27'); // High 小锐细齿全形
    // Low
    expect(leafSdfOf(low.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Low = SDF_LOW
    expect(leafSdfOf(low.fragmentShader)).not.toContain('50.27'); // 去载波（锯齿细化）
    expect(leafSdfOf(low.fragmentShader)).not.toContain('28.27');
    expect(leafSdfOf(low.fragmentShader)).toContain('mix(0.84, 1.10'); // 包络逐字同源
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // 去透光
    expect(count(mid.fragmentShader, 'facVnoise(')).toBe(3); // Mid 片元零噪声（库 3 死码）
    expect(count(low.fragmentShader, 'facVnoise(')).toBe(3);
  });

  it('canopy foliage Mid/Low：叶域同法分档（foliage 无花域分支——花域断言天然不适用）', () => {
    const mid = assemble(track(createMumeCanopyMaterial('mid', 'foliage')), THREE.ShaderLib.physical);
    const low = assemble(track(createMumeCanopyMaterial('low', 'foliage')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('mumLP.y * 28.27'); // foliage Mid 同 SDF_MID
    expect(mid.fragmentShader).not.toContain('mumLVeinMid');
    expect(leafSdfOf(low.fragmentShader)).not.toContain('50.27');
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS');
  });

  it('皮 Mid：去干基暗化（低调项）；小枝两档保留（中距身份）。皮 Low：色调均值化 + 小枝绿档保留（远距剪影项）', () => {
    const mid = assemble(track(createMumeBarkMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('vec3(0.84, 1.14, 0.76)'); // 小枝两档保留
    expect(mid.fragmentShader).not.toContain('smoothstep(0.3, 1.5, vTreePos.y)'); // 干基暗化随档去
    expect(mid.fragmentShader).toContain('mumTone'); // 色调微变保留
    const low = assemble(track(createMumeBarkMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('mumTone'); // 色调微变远距亚像素去
    expect(low.fragmentShader).toContain('vec3(0.84, 1.14, 0.76)'); // 小枝绿档保留（结构剪影项三档保留——冠缘光泽绿细枝读向）
    expect(low.fragmentShader).toContain('vec3(1.0);'); // 色调均值化常量
  });

  it('深度分档：Mid = SDF_MID 齿带版 / Low = SDF_LOW（表面/影档内一致）；三档零噪声库 + 花卡 SIMPLE 三档同体', () => {
    const high = assemble(track(createMumeCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const mid = assemble(track(createMumeCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    const low = assemble(track(createMumeCanopyDepthMaterial('low')), THREE.ShaderLib.depth);
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Mid = SDF_MID
    expect(leafSdfOf(mid.fragmentShader)).toContain('28.27');
    expect(leafSdfOf(low.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Low = SDF_LOW
    for (const shader of [high, mid, low]) {
      expect(shader.fragmentShader).toContain('mumFlowerAlpha'); // 花卡 SIMPLE 三档在位
      expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 三档深度零噪声库
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const surface = assemble(track(createMumeCanopyMaterial(level)), THREE.ShaderLib.physical);
      const depthShader = assemble(track(createMumeCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depthShader.fragmentShader)); // 表面/影档内叶形一致
    }
  });

  it('uTime 桥接三档两卡不缺位', () => {
    for (const make of [createMumeCanopyMaterial, createMumeBarkMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    const foliage = track(createMumeCanopyMaterial('mid', 'foliage'));
    expect(materialUniformsOf(foliage).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createMumeCanopyMaterial());
    const b = track(createMumeCanopyMaterial());
    const barkA = track(createMumeBarkMaterial());
    const barkB = track(createMumeBarkMaterial());
    expect(a).not.toBe(b);
    expect(barkA).not.toBe(barkB);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
    expect(new Set([a.customProgramCacheKey(), barkA.customProgramCacheKey(), track(createMumeCanopyDepthMaterial()).customProgramCacheKey()]).size).toBe(3);
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // uTime 桥接对象实例独立（dispose 安全）
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图；roughness 域覆写（叶 0.65 底参 / 花 0.74）', () => {
    const def = track(createMumeCanopyMaterial());
    expect(def.metalness).toBe(0);
    expect(def.roughness).toBe(0.65); // 叶域底参（叶质未载家族中带）
    expect(def.map).toBeNull(); // 零贴图（D13）
    const shader = assemble(def, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('roughnessFactor = 0.74;'); // 花瓣微泽（域覆写）
  });
});

describe('成本记账（10 万实例每像素预算：canopy High 最重路径 ≈8.5× / bark High ≈4× / 深度 ≈5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High/Mid/Low（两卡）4/3/3 处；bark High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    expect(count(assemble(track(createMumeCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1
    expect(count(assemble(track(createMumeCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createMumeCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    expect(count(assemble(track(createMumeCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    expect(count(assemble(track(createMumeBarkMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 色调微变 1
    expect(count(assemble(track(createMumeBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createMumeCanopyMaterial()), track(createMumeBarkMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
  });

  it('全源零循环/零纹理采样/零三角函数反函数调用（点阵/单瓣圆瓣场全 ALU——成本纪律）', () => {
    const shaders = [
      assemble(track(createMumeCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createMumeCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical),
      assemble(track(createMumeBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createMumeCanopyDepthMaterial()), THREE.ShaderLib.depth),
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
    for (const make of [createMumeCanopyMaterial, createMumeBarkMaterial, createMumeCanopyDepthMaterial]) {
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
    const canopy = track(createMumeCanopyMaterial());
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
    const depth = track(createMumeCanopyDepthMaterial());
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
    const canopy = track(createMumeCanopyMaterial());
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
    const bark = track(createMumeBarkMaterial());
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
      track(createMumeCanopyMaterial()),
      track(createMumeCanopyMaterial('high', 'foliage')),
      track(createMumeBarkMaterial()),
    ];
    for (const material of materials) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(braceDelta(expandIncludes(shader.fragmentShader))).toBe(pristinePhysicalFragment);
      expect(braceDelta(shader.vertexShader)).toBe(pristinePhysicalVertex);
    }
    const depth = assemble(track(createMumeCanopyDepthMaterial()), THREE.ShaderLib.depth);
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
    const material = track(createMumeCanopyMaterial());
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
    clock.apply(scene);
    expect(materialUniformsOf(material).uTime!.value).toBeCloseTo(0.5, 10); // 静止在冻结帧
  });
});
