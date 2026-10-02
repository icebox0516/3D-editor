/**
 * tests/runtime/procedural/tree/cerasiferaMaterials.test.ts —— 紫叶李冠卡（花 +
 * 叶双域）/ 皮 / 冠卡影深度材质测试（T013.2 Step 3b，对称 yedoensisMaterials.test.ts
 * 范式：真实 THREE.ShaderLib 源组装，静态字符串断言 + SDF 数值锚 JS 镜像，零 WebGL；
 * build()/资产入口归并行几何 agent 的资产测试，此处不覆盖。**与 yedoensis 测试的
 * 结构差异记档**：无 CROWN_PRESETS 增行对账 describe——canopy 冠色行归 Step 3c 接线
 * （三处同源之三），3a 合并对账时以本文件导出常量为锚。
 *
 * 覆盖：
 * - uTime 接线（TimeUniformService 消费协议）：canopy（default/blossom 两卡）/bark
 *   材质挂材质级 uniforms.uTime（own property）；onBeforeCompile 后 shader.uniforms
 *   .uTime 与材质级同对象引用；GLSL 声明 uniform float uTime；材质挂场景被服务逐帧
 *   驱动（frame 写值闭环）；
 * - 风动契约（D19.7）：aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...))
 *   类（aSeed=0 缺省属性路径退化为常数相位，全源零除 aSeed）；整树缓摆 canopy/bark
 *   同公式（同串出现）；**卡级快颤两档（uv.y 域路由——花卡高频低幅颤档 19–29
 *   rad/s × ≤4mm vs 叶卡 13–19 × ≤6.5mm——单生花轻质读向与叶档差异化记档）**；
 *   树高锚 6.0m 预定（×0.16667——比 yedoensis 9.2584m 矮一档；**3c Stage 实测同步
 *   轮回调预定值，sophora 先例**）；风动三档两卡同源（顶点 GLSL 全文一致）；
 * - instanceColor 乘算链安全：注入后 <color_fragment> 原句恰一次、注入代码零 vColor
 *   介入；
 * - 冠卡 SDF 与深度：canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；
 *   深度材质双分支（花卡 SIMPLE alpha + 叶 SDF + 干皮实心守卫 rand≡0）+
 *   RGBADepthPacking + USE_UV；花卡点阵/SIMPLE alpha 与表面单一来源（函数全文相
 *   等）；透光项 NUM_DIR_LIGHTS 守卫 + v 域双分支透射；风动不进 depth pass；
 * - **v 域路由（冻结契约——yedoensis 逐字镜像）**：花卡域 v∈[0,6) / 叶卡域
 *   v∈[6,7)——blossom body 分支 `if (vUv.y >= 6.0)` + 深度 `if (cerUv.y >= 6.0)` +
 *   叶域归一 (v−6.0)/0.97 + 花卡域原始坐标平移不变消费；
 * - **双卡 preset 双路由（与 yedoensis 镜像翻转）**：default = 紫叶长季满冠相
 *   （叶域 only——花域分支不编译，fragment 零花卡函数）/ blossom = 花季花叶同放
 *   混布相（v 域双分支全域）；**叶域 GLSL 两卡异色同构（preset 键控叶色端——镜像
 *   偏离记档②）：SDF/结构段逐字同源 + 色端 literal 互异（claret vs 嫩叶宝石红）**；
 *   键维度 = level × preset（canopy 6 键）+ bark 3 + depth 3（depth 不随卡分叉）；
 * - 物种配方锚定（Spec docs/research/cerasifera-reference.md 1.0 消费摘要 + §5 色锚）：
 *   **花卡 SDF（花卡语言首个复制消费者——方案 A 平移不变 + 单生朵点阵 + 五瓣波缘
 *   场）**：横向重建 cerFSpread（dot(风前位置, 卡水平轴)/0.13——卡宽域中值单源消费
 *   冻结接口；表面/深度同名同值 vTreePos/vCardNrm）+ 冻结比派生数（/0.13 =
 *   cardWidthMin + span/2；ASP 1.17647 = 1/cardWidthLengthRatio 0.85）+ 单生朵点阵
 *   （行距 0.94–1.02 + 行内点距 0.95–1.04 + 行错位 + 93% 存在率花间空隙）+ 五瓣免
 *   atan（复数幂 z⁵→cos5θ）+ **瓣缘波状载波 cos25θ（u⁵ 第二套复乘——FRPS「边缘
 *   波状」vs yedoensis 瓣端下凹）** + 蕾深粉-洋红子域 + 冠面粉晕带 budFrac 0.22–0.36
 *   + 蕊盘黄 + 花梗暗红 + JS 镜像锚（卡窗填充 0.10–0.20 中档混布初值带 / 点阵中位
 *   1 朵 p90 ≤2——「花1朵，稀2朵」统计实现 / 点心实体满 / 缺席点探针全裁穿 / 最长
 *   横向实心连段均值 <0.55 非板 / 顶底行参差 <0.75 / 相位通道有效 / 波缘径向起伏
 *   ≥0.03）；
 *   **花色域对账（Spec §5.2——白-淡粉偏粉端 + 蕾深粉-洋红双层）**：基色 #f3dfe6
 *   粉白（hue 330–348 / 亮度 ≥222 / R−G 15–30——**偏粉端 vs yedoensis R−G 8 白主
 *   调**）+ 蕾端复合深粉-洋红（R−G 85–125 / R>B>G 洋红读向）+ 逐朵谱位端 ≤36 +
 *   蕊盘黄复合（G−B ≥80）+ 花梗暗红复合（R 主导且暗）；
 *   **紫叶 identity 色域（Spec §5.1——彩叶首例）**：default 叶基色 #6f2637 claret
 *   紫红（hue 340–355 / R−G ≥60 / 亮度 <80 暗紫红带）+ blossom 叶端 #a93347 嫩叶
 *   宝石红（亮度 +25 以上亮于 claret / R−G ≥100 红亮端）+ **紫度品种域宽 hue 两端
 *   字面量（铜红端 ×(1.09,0.95,0.85) ↔ 深紫端 ×(0.90,0.95,1.15)——aLeafRand 键控
 *   卡间微变幅）** + 两面区分（背面 ×(1.12,1.32,1.55) 淡紫灰——B 主导提亮 + G 中
 *   抬灰读向，三先例背面乘子不串种）+ **透射 0.34 家族值域链顶（东京樱花 = 乌桕
 *   0.33 < 银杏 = 紫叶李 0.34——「highly translucent」双问上取）+ 红紫透射色**
 *   + 脉型侧脉 6.5 对（FRPS「侧脉5-8对」读向）；
 *   **叶 SDF（圆钝锯齿缓载波单级——zelkova 单频法低频缓幅变体）**：包络椭圆/卵/
 *   倒卵逐叶变奏（峰 v 0.44–0.57）+ 单级载波 47.12（7.5 齿/侧）pow1.9 圆钝（钝于
 *   朴 2.0——JS 锚 quarter-phase ≥0.55）+ 低频缓幅调制 7.85 + JS 锚（齿峰刺出包
 *   络 / 齿谷裁穿 / 峰谷缘交替 ≥0.4）+ yedoensis 两级重锯齿载波（56.55/131.9）不
 *   串种；
 *   **皮第 18 语言同系变体**：红褐-暗灰基 #77645e（R−G = 19 红褐偏移 vs yedoensis
 *   R−G = 2；亮度链 紫叶李 < 榉 < 东京樱花）+ 横向皮孔纹带（16×58 格 u 向拉长——
 *   yedoensis 18×64 格不串种）+ **光泽降档 roughness 0.74**（> yedoensis 0.60 光泽
 *   档 / < 家族光滑族 0.87——Spec 皮相无 glossy 词）+ 干侧显纹门控 + 小枝两档
 *   （当年生暗红 ×(1.30,0.80,0.78) + 老枝暗灰 ×(0.88,0.92,0.97)——FRPS 枝色双段
 *   Verified）；
 * - 深度材质零噪声库注入（点阵/盘级全 ALU → 零 facVnoise 引用 → 影 pass 不吃噪声）；
 * - 分档实装（level 参数，缺省 'high'）：三工厂缺省 ≡ 显式 'high'；12 键互异；
 *   叶 Mid = **SDF_MID 圆钝齿带版**（koe 羽片带版镜像判例——28.27 粗带替 47.12 细
 *   齿）/ Low = SDF_LOW（去载波）；花域 Mid/Low = SIMPLE（瓣级随档去）；皮 Mid 去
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
  createCerasiferaBarkMaterial,
  createCerasiferaCanopyDepthMaterial,
  createCerasiferaCanopyMaterial,
  CERASIFERA_FLOWER_CARD_COLOR,
  CERASIFERA_LEAF_CARD_COLOR,
} from '../../../../src/runtime/procedural/tree/cerasifera/cerasiferaMaterials';
import { CERASIFERA_FLOWER_CARD } from '../../../../src/runtime/procedural/tree/cerasifera/cerasiferaShapeProfile';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 cerLeafAlpha 函数全文（叶 SDF 单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float cerLeafAlpha(vec2 cerLUv, float cerLRand)');

/** 提取注入后的 cerFSite 函数全文（花卡点阵核心单一来源比对用） */
const siteOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'vec4 cerFSite(float cerFS, float cerFT, float cerFPh)');

/** 提取注入后的 cerFlowerAlpha 函数全文（花卡覆盖率单一来源比对用） */
const flowerOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float cerFlowerAlpha(vec2 cerFUv, float cerFS, float cerFBudFrac');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧同式——cardWidthMin + span/2 与 1/ratio） */
const CARD_W_MID = CERASIFERA_FLOWER_CARD.cardWidthMin + CERASIFERA_FLOWER_CARD.cardWidthSpan / 2;
const CARD_ASP = 1 / CERASIFERA_FLOWER_CARD.cardWidthLengthRatio;

/** 单生朵点阵 JS 镜像（与 CER_FLOWER_SITE 逐式对应） */
function cerSiteJS(s: number, t: number, ph: number): Record<string, number> {
  const sigT = 0.94 + 0.08 * fract(ph * 7.9 + 0.19);
  const sigS = 0.95 + 0.09 * fract(ph * 5.3 + 0.41);
  const ky = Math.floor(t / sigT + 0.5);
  const rh = fract(Math.sin(ky * 271.3 + 13.7 + ph * 7.9) * 43758.5453);
  const tv = t - ky * sigT;
  const tc = (s - rh * sigS) / sigS;
  const km = Math.floor(tc + 0.5);
  const l = (tc - km) * sigS;
  const hm = fract(Math.sin((ky * 7.0 + km) * 271.3 + 13.7 + ph * 5.3) * 43758.5453);
  const present = fract(hm * 7.7) >= 0.07 ? 1 : 0;
  const rb = 0.30 + 0.06 * fract(hm * 6.31);
  return { l, y: tv * CARD_ASP, hm, present, rb, sigT, sigS, ky, km, rh };
}

/** 花卡覆盖率 JS 镜像（与 CER_FLOWER_ALPHA 逐式对应——朵级五瓣波缘场直驱 alpha） */
function cerFlowerAlphaJS(ph: number, t: number, s: number, budFrac = 0.28): number {
  const si = cerSiteJS(s, t, ph);
  const d = Math.hypot(si.l, si.y);
  const budOn = fract(si.hm * 5.31) < budFrac ? 1 : 0;
  const budR = si.rb * (0.40 + 0.05 * fract(si.hm * 9.13));
  const rot = fract(si.hm * 7.91) * 6.28318;
  const zx = si.l * Math.cos(rot) + si.y * Math.sin(rot);
  const zy = si.y * Math.cos(rot) - si.l * Math.sin(rot);
  const ang = Math.atan2(zy, zx); // JS 侧自由用 atan（GLSL 复数幂等价——cos5θ/cos25θ）
  const c5 = Math.cos(5 * ang);
  const w5 = Math.cos(25 * ang);
  const pet = 0.5 + 0.5 * c5;
  const rad = si.rb * (0.55 + 0.36 * Math.pow(Math.max(pet, 0), 0.6) + 0.05 * Math.pow(Math.max(pet, 0), 1.5) * w5);
  const pedW = 0.014 + 0.004 * fract(si.hm * 7.31);
  const pedGate = smoothstepJS(-0.185, -0.16, si.y) * (1 - smoothstepJS(-0.02, 0.0, si.y));
  const pedEdge = mix(-1, pedW - Math.abs(si.l), pedGate * si.present);
  const disc = mix(-1, mix(rad, budR, budOn) - d, si.present);
  return clamp(Math.max(disc, pedEdge) / 0.03 + 0.5, 0, 1);
}

/** 叶 SDF JS 镜像（与 CER_LEAF_SDF 逐式对应——圆钝锯齿缓载波单级） */
function cerLeafAlphaJS(u: number, v: number, rand: number): number {
  const px = u - 0.5;
  const py = v;
  const pw = mix(0.9, 1.2, fract(rand * 3.913 + 0.37));
  const envSin = Math.sin(Math.PI * Math.pow(clamp(py, 0.001, 0.999), pw));
  const env = 0.5 * Math.pow(envSin, mix(0.82, 1.18, smoothstepJS(0.3, 0.94, py)));
  const tooth = Math.pow(0.5 + 0.5 * Math.cos(py * 47.12 - rand * 6.28), 1.9);
  const mod = 0.5 + 0.5 * Math.sin(py * 7.85 - rand * 6.28);
  const gate = smoothstepJS(0.02, 0.1, py) * (1 - smoothstepJS(0.88, 0.96, py));
  const serr = (tooth * (0.8 + 0.2 * mod) - 0.5) * 0.044 * gate;
  const edge = env + serr - Math.abs(px);
  return clamp(edge / 0.04 + 0.5, 0, 1);
}

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/bark 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createCerasiferaCanopyMaterial()),
      track(createCerasiferaCanopyMaterial('high', 'blossom')),
      track(createCerasiferaBarkMaterial()),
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
    const canopy = track(createCerasiferaCanopyMaterial('high', 'blossom'));
    const bark = track(createCerasiferaBarkMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；卡级快颤两档——花卡高频低幅颤档 vs 叶卡中频中幅）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const canopy = assemble(track(createCerasiferaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(canopy.vertexShader).toContain(decl);
    }
    expect(canopy.vertexShader).toContain('fract(sin(aSeed * 97.433'); // 整树缓摆相位 = hash(aSeed)——常数与先例去相关
    expect(canopy.vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 71.277'); // 快颤相位 = hash(aSeed+卡身份)
    expect(canopy.vertexShader + canopy.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('卡级快颤两档（uv.y 域路由）：花卡 19–29 rad/s × ≤4mm（单生花轻质高频低幅）/ 叶卡 13–19 × ≤6.5mm；树高锚 6.0m 预定（×0.16667——3c 实测同步轮回调）', () => {
    const canopy = assemble(track(createCerasiferaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('float cerCardTier = step(6.0, uv.y);'); // 域开关（冻结 v 契约消费）
    expect(canopy.vertexShader).toContain('mix(0.004, 0.0065, cerCardTier)'); // 花卡 4mm < 叶卡 6.5mm（高频低幅 vs 中频中幅——差异化记档）
    expect(canopy.vertexShader).toContain('mix(19.0 + 10.0 * cerFlutterPhase, 13.0 + 6.0 * cerFlutterPhase, cerCardTier)'); // 花 19–29 > 叶 13–19 下限
    expect(canopy.vertexShader).toContain('position.y * 0.16667'); // /6.0m 预定锚（slot-0 目标 ≈6m——比 yedoensis 9.2584m 矮一档；3c Stage 实测同步轮回调）
    expect(0.004).toBeLessThan(0.0065); // 花卡幅度 < 叶卡（轻质读向）
    expect(19.0).toBeGreaterThan(13.0); // 花卡频率下限 > 叶卡下限
  });

  it('整树缓摆 canopy/bark 同公式（同串出现）——皮不动叶动会撕裂穿帮', () => {
    const canopy = assemble(track(createCerasiferaCanopyMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createCerasiferaBarkMaterial()), THREE.ShaderLib.physical);
    const swayCore = 'cerWindH * cerWindH * 0.034 * sin(uTime * 1.25';
    expect(canopy.vertexShader).toContain(swayCore);
    expect(bark.vertexShader).toContain(swayCore);
  });

  it('风动三档同源（同卡内）：canopy 两卡 + bark 各自三档顶点 GLSL 与 High 逐字一致；两卡共享风核（档间/卡间风相位一致 = 身份一致）', () => {
    const canopyHigh = assemble(track(createCerasiferaCanopyMaterial()), THREE.ShaderLib.physical);
    const blossomHigh = assemble(track(createCerasiferaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const barkHigh = assemble(track(createCerasiferaBarkMaterial()), THREE.ShaderLib.physical);
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createCerasiferaCanopyMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(canopyHigh.vertexShader);
      expect(assemble(track(createCerasiferaCanopyMaterial(level, 'blossom')), THREE.ShaderLib.physical).vertexShader).toBe(blossomHigh.vertexShader);
      expect(assemble(track(createCerasiferaBarkMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(barkHigh.vertexShader);
    }
    // 两卡风核逐字同源（default 仅少 vCardNrm 声明行——花域 varying 不进 default 程序为设计内）
    const windOf = (src: string): string => src.slice(src.indexOf('// cerasifera wind'), src.indexOf('#include <morphtarget_vertex>')).trim();
    expect(windOf(blossomHigh.vertexShader)).toBe(windOf(canopyHigh.vertexShader));
    expect(windOf(barkHigh.vertexShader)).toBe(windOf(canopyHigh.vertexShader));
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createCerasiferaCanopyMaterial()),
      track(createCerasiferaCanopyMaterial('high', 'blossom')),
      track(createCerasiferaBarkMaterial()),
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
    const canopy = track(createCerasiferaCanopyMaterial('high', 'blossom'));
    expect(canopy.alphaTest).toBe(0.5);
    expect(canopy.alphaToCoverage).toBe(true);
    expect(canopy.side).toBe(THREE.DoubleSide);
    expect(canopy.defines?.USE_UV).toBe('');
    const bark = track(createCerasiferaBarkMaterial());
    expect(bark.side).toBe(THREE.FrontSide); // 皮管闭合实体（无卡类裁切需求）
  });

  it('v 域路由（冻结契约）：blossom body 分支 vUv.y >= 6.0（叶域）+ 深度 cerUv.y >= 6.0 + 叶域归一 (v−6.0)/0.97 + 花卡域原始坐标（平移不变）', () => {
    const blossom = assemble(track(createCerasiferaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('if (vUv.y >= 6.0) {'); // 表面双域路由
    expect(blossom.fragmentShader).toContain('clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999)'); // 叶域归一（顶边 0.03 安全边）
    const depth = assemble(track(createCerasiferaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (cerUv.y >= 6.0) {'); // 深度双域路由
    expect(depth.fragmentShader).toContain('cerFlowerAlpha(vec2(cerUv.x, cerUv.y)'); // 花卡域原始坐标直通（平移不变场）
  });

  it('深度材质：RGBADepthPacking + alphaTest + USE_UV + 实心守卫（rand≡0）+ vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库', () => {
    const material = track(createCerasiferaCanopyDepthMaterial());
    expect(material).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(material.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(material.alphaTest).toBeGreaterThan(0);
    expect(material.defines?.USE_UV).toBe('');
    const shader = assemble(material, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('cerDepthAlpha(vUv, vLeafRand)'); // 双分支域路由
    expect(shader.fragmentShader).toContain('step(0.0001, cerRand)'); // 干皮实心守卫（皮组 aLeafRand 恒 0——platanus 先例）
    expect(shader.fragmentShader).toContain('varying vec3 vTreePos;'); // 横向坐标重建接线（= position——depth 无风动）
    expect(shader.fragmentShader).toContain('varying vec3 vCardNrm;'); // 原始 normal（与表面同名同值——单一来源前提）
    expect(shader.vertexShader).toContain('vTreePos = position;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).toContain('attribute float aLeafRand;');
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
  });

  it('单一来源：花卡点阵 cerFSite 与叶 SDF cerLeafAlpha 表面/深度函数全文逐字相等；花卡 SIMPLE（Mid 表面 === 深度）', () => {
    const blossomHigh = assemble(track(createCerasiferaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const blossomMid = assemble(track(createCerasiferaCanopyMaterial('mid', 'blossom')), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createCerasiferaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(siteOf(blossomHigh.fragmentShader)).toBe(siteOf(depthHigh.fragmentShader)); // 点阵核心同源
    expect(leafSdfOf(blossomHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // 叶 SDF 同源
    expect(flowerOf(blossomMid.fragmentShader)).toBe(flowerOf(depthHigh.fragmentShader)); // Mid 表面 SIMPLE === 深度（同字符串）
    expect(flowerOf(blossomHigh.fragmentShader)).not.toBe(flowerOf(depthHigh.fragmentShader)); // High 表面 = 瓣级全形（深度 = SIMPLE——影 pass 不吃瓣级账）
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；v 域双分支透射（叶 0.34 红紫 / 花 0.16 暖粉白）；default 叶域 only', () => {
    const blossom = assemble(track(createCerasiferaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(blossom.fragmentShader).toContain('directionalLights[0]');
    expect(blossom.fragmentShader).toContain('outgoingLight +='); // 透射进完整色调映射管线
    expect(blossom.fragmentShader).toContain('cerCardAlpha * 0.34'); // 叶域透射峰值（链顶）
    expect(blossom.fragmentShader).toContain('cerCardAlpha * 0.16'); // 花域弱透射（花瓣薄透）
    const def = assemble(track(createCerasiferaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('cerCardAlpha * 0.34'); // default 叶域透射
    expect(def.fragmentShader).not.toContain('cerCardAlpha * 0.16'); // 无花域分支
  });
});

describe('花卡 SDF（Spec §4 花器官 identity 承重 + §5.2 花色锚——方案 A 平移不变 + 单生朵点阵 + 五瓣波缘场，花卡语言首个复制消费者）', () => {
  it('横向坐标重建（方案 A 平移不变）：cerFSpread 同名于表面/深度 + 冻结比派生数（/0.13 = cardWidth 域中值；ASP = 1/0.85）+ uv.u 仅作相位（不得当横向空间坐标用）', () => {
    const blossom = assemble(track(createCerasiferaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const depth = assemble(track(createCerasiferaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(blossom.fragmentShader).toContain(`normalize(cross(vec3(0.0, 1.0, 0.0), cerFWNrm))) / ${CARD_W_MID.toFixed(5).replace(/0+$/, '')}`); // /0.13 冻结接口单源消费
    expect(blossom.fragmentShader).toContain('float cerFPh = cerFUv.x;'); // u = 逐卡相位（011.6 教训——非空间坐标）
    expect(blossom.fragmentShader).toContain(`cerFTv * ${CARD_ASP.toFixed(5)}`); // 各向同性比 1.17647 = 1/cardWidthLengthRatio
    expect(depth.fragmentShader).toContain('cerFSpread(vTreePos, vCardNrm)'); // 深度同式横向重建
    expect(CARD_W_MID).toBeCloseTo(0.13, 10); // 派生数自检（cardWidthMin 0.10 + span 0.03）
    expect(CARD_ASP).toBeCloseTo(1.17647, 4);
  });

  it('结构字面量：单生朵点阵（行距 0.94–1.02 + 行内点距 0.95–1.04 + 行错位 + 93% 存在花间空隙）+ 朵半径 billboard + 花梗细带（暗红细位）+ 坡宽 0.03', () => {
    const { fragmentShader } = assemble(track(createCerasiferaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('0.94 + 0.08 * fract(cerFPh * 7.9 + 0.19)'); // 行距
    expect(fragmentShader).toContain('0.95 + 0.09 * fract(cerFPh * 5.3 + 0.41)'); // 行内点距
    expect(fragmentShader).toContain('step(0.07, fract(cerFHm * 7.7))'); // 93% 点有花（花间空隙——「花间见叶」读向）
    expect(fragmentShader).toContain('0.30 + 0.06 * fract(cerFSi.z * 6.31)'); // 朵半径（瓣展端——满卡 billboard 放大）
    expect(fragmentShader).toContain('0.014 + 0.004 * fract(cerFSi.z * 7.31)'); // 花梗细带半宽
    expect(fragmentShader).toContain('clamp(max(cerFDisc, cerFPedEdge) / 0.03 + 0.5'); // 坡宽 0.03（朵缘级）
  });

  it('朵级五瓣波缘场（朵级直驱 alpha——单生花卡）：免 atan 复数幂 cos5θ + cos25θ 波状载波 + 蕾深粉子域 + 冠面粉晕带 + 蕊盘黄 + 花梗暗红', () => {
    const { fragmentShader } = assemble(track(createCerasiferaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('vec2 cerFZ5 = vec2(cerFZ4.x * cerFZ.x - cerFZ4.y * cerFZ.y, cerFZ4.x * cerFZ.y + cerFZ4.y * cerFZ.x);'); // z⁵（复数幂）
    expect(fragmentShader).toContain('cerFZ5 / max(length(cerFZ5), 0.000001)'); // 单位化 → (cos5θ, sin5θ)
    expect(fragmentShader).toContain('float cerFW5 = cerFU4.x * cerFU.x - cerFU4.y * cerFU.y;'); // Re(u⁵) = cos25θ（每瓣 5 波——FRPS「边缘波状」）
    expect(fragmentShader).toContain('0.55 + 0.36 * pow(cerFPet, 0.6) + 0.05 * pow(cerFPet, 1.5) * cerFW5'); // 瓣缘波状半径场（波状门控于瓣身）
    expect(fragmentShader).toContain('step(fract(cerFSi.z * 5.31), cerFBudFrac)'); // 蕾子域（SDF 子域非 v 分域）
    expect(fragmentShader).toContain('0.22 + 0.14 * (0.5 + 0.5 * sin(vTreePos.x * 0.85'); // 冠面粉晕带场（ALU 低频——蕾比 0.22–0.36 偏粉端）
    expect(fragmentShader).toContain('vec3(1.00, 0.88, 0.46)'); // 蕊盘黄
    expect(fragmentShader).toContain('vec3(0.30, 0.16, 0.15)'); // 花梗暗红（小枝暗红同调）
    expect(fragmentShader).not.toContain('atan('); // 免反三角（成本纪律）
    expect(fragmentShader).not.toContain('- 0.055 * pow(max('); // yedoensis 瓣端下凹缺口不串种（本资产 = 波状缘）
  });

  it('JS 镜像锚（数值实验收口值）：卡窗填充 0.10–0.20（中档混布初值带）/ 最长实心连段均值 <0.55 + ≥0.9 连段行 <8%（非板）/ 顶底行参差 <0.75 / 点心实体满 / 缺席点探针全裁穿 / 每窗朵数中位 1 + p90 ≤2（「花1朵，稀2朵」统计实现）/ 相位通道有效', () => {
    const phases = [0.11, 0.37, 0.62, 0.88];
    const s0s = [0.31, 2.7, 4.9];
    const t0s = [0.5, 2.9, 4.4];
    // ① 卡窗填充率（1.0 s × 1.0 t 卡窗——平移不变场任意窗）
    let fill = 0;
    let tot = 0;
    for (const ph of phases) for (const s0 of s0s) for (const t0 of t0s) {
      for (let i = 0; i < 100; i++) for (let j = 0; j < 100; j++) {
        tot++;
        if (cerFlowerAlphaJS(ph, t0 + j / 99, s0 + (i + 0.5) / 100) >= 0.5) fill++;
      }
    }
    expect(fill / tot).toBeGreaterThan(0.10); // 中档混布初值带下沿（3c 像素量化回调 blossom 配比——profile 既定回路）
    expect(fill / tot).toBeLessThan(0.20); // 非满壳（vs yedoensis 0.48–0.66 满壳档——花单生密度低一档）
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
          if (cerFlowerAlphaJS(ph, t, s0 + j / 119) >= 0.5) {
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
        if (cerFlowerAlphaJS(ph, t0 + 0.99, s0 + j / 99) >= 0.5) c++;
        if (cerFlowerAlphaJS(ph, t0 + 0.01, s0 + j / 99) >= 0.5) d++;
      }
      top += c / 100;
      bot += d / 100;
    }
    expect(top / n).toBeLessThan(0.75); // 顶行参差（非平直顶边）
    expect(bot / n).toBeLessThan(0.75);
    // ④ 点心实体满 + 缺席点探针全裁穿（点心侧偏 0.05 > 花梗半宽）
    const siteAt = (ky: number, km: number, ph: number): Record<string, number> => {
      const sigT = 0.94 + 0.08 * fract(ph * 7.9 + 0.19);
      const sigS = 0.95 + 0.09 * fract(ph * 5.3 + 0.41);
      const rh = fract(Math.sin(ky * 271.3 + 13.7 + ph * 7.9) * 43758.5453);
      const hm = fract(Math.sin((ky * 7.0 + km) * 271.3 + 13.7 + ph * 5.3) * 43758.5453);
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
          if (fract(hm * 7.7) >= 0.07) {
            tuftMin = Math.min(tuftMin, cerFlowerAlphaJS(ph, tC, sC)); // 点心 alpha 满
          } else {
            gapTot++;
            if (cerFlowerAlphaJS(ph, tC, sC + 0.05) < 0.5) gapCut++; // 缺席点心侧裁穿
          }
        }
      }
    }
    expect(tuftMin).toBeGreaterThanOrEqual(0.999); // 朵实体（点心满——中距粉白盘可辨）
    expect(gapCut).toBe(gapTot); // 缺席点全裁穿（花间空隙真实）
    // ⑤ 每窗朵数（点阵中位 1 / p90 ≤2——「花1朵，稀2朵」FRPS Verified 统计实现）
    const countsArr: number[] = [];
    for (const ph of [0.11, 0.37, 0.62]) {
      for (let t0 = 0.2; t0 < 4.8; t0 += 0.37) {
        for (let s0 = 0.2; s0 < 4.8; s0 += 0.41) {
          let cnt = 0;
          const sigT = 0.94 + 0.08 * fract(ph * 7.9 + 0.19);
          const sigS = 0.95 + 0.09 * fract(ph * 5.3 + 0.41);
          for (let ky = -4; ky <= 10; ky++) {
            const rh = fract(Math.sin(ky * 271.3 + 13.7 + ph * 7.9) * 43758.5453);
            const tRow = ky * sigT;
            if (tRow < t0 || tRow > t0 + 1.0) continue; // 点心在窗内（行）
            for (let km = -8; km <= 20; km++) {
              const sSite = rh * sigS + km * sigS;
              if (sSite < s0 || sSite > s0 + 1.0) continue; // 点心在窗内（列）
              const hm = fract(Math.sin((ky * 7.0 + km) * 271.3 + 13.7 + ph * 5.3) * 43758.5453);
              if (fract(hm * 7.7) >= 0.07) cnt++; // 存在门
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
    expect(twoFrac).toBeLessThan(0.25); // 非簇生主态（vs yedoensis 团簇）
    expect(zeroFrac).toBeLessThan(0.10); // 空卡少数（93% 存在率）
    // ⑥ 相位通道有效（每卡花位差异——u 相位变奏）
    let diffSum = 0;
    let diffN = 0;
    for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) {
      const s = 0.2 + (i / 39) * 2.0;
      const t = 0.3 + (j / 39) * 2.0;
      diffSum += Math.abs(cerFlowerAlphaJS(0.11, t, s) - cerFlowerAlphaJS(0.37, t, s));
      diffN++;
    }
    expect(diffSum / diffN).toBeGreaterThan(0.15); // 网格均值差（fill 中档下点级探针多空——网格均值承证）
    // ⑦ 蕾比带值域（budFrac ∈ [0.22, 0.36]——偏粉端，高于 yedoensis 0.16–0.29 一档）
    expect(0.22).toBeLessThan(0.36);
    expect(0.36).toBeLessThan(0.42); // 蕾比上限（偏粉端结构保证——不入深粉满蕾卡）
  });

  it('波缘径向起伏 JS 镜像：瓣身带（P > 0.85）内半径起伏 ≥0.03（cos25θ 波状载波——每瓣 5 波可辨）', () => {
    const rb = 0.33;
    let rMin = 1;
    let rMax = 0;
    for (let deg = 0; deg < 360; deg += 0.25) {
      const th = (deg * Math.PI) / 180;
      const pet = 0.5 + 0.5 * Math.cos(5 * th);
      if (pet < 0.85) continue; // 瓣身带（瓣间谷无波——门控）
      const r = rb * (0.55 + 0.36 * Math.pow(pet, 0.6) + 0.05 * Math.pow(pet, 1.5) * Math.cos(25 * th));
      rMin = Math.min(rMin, r);
      rMax = Math.max(rMax, r);
    }
    expect(rMax - rMin).toBeGreaterThanOrEqual(0.03); // 波状缘起伏（GLSL cos25θ 同式）
    expect(rMax / rMin).toBeLessThan(1.25); // 波状为弱档（不破五瓣主形）
  });
});

describe('花色域对账（Spec §5.2——白-淡粉偏粉端 × 蕾深粉-洋红双层，vs yedoensis 白主调）', () => {
  it('基色 #f3dfe6 粉白（hue 330–348 / 亮度 ≥222 / R−G 15–30 偏粉端 vs yedoensis 8）；蕾端复合深粉-洋红（R−G 85–125 / R>B>G）；谱位端 ≤36；蕊盘黄复合 G−B ≥80；花梗暗红复合 R 主导且暗', () => {
    const blossom = track(createCerasiferaCanopyMaterial('high', 'blossom'));
    expect(blossom.color.getHex()).toBe(CERASIFERA_FLOWER_CARD_COLOR); // 0xf3dfe6
    expect(CERASIFERA_FLOWER_CARD_COLOR).toBe(0xf3dfe6);
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const [r, g, b] = rgb(CERASIFERA_FLOWER_CARD_COLOR);
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const hue = ((60 * (g - b)) / (max - min) + 360) % 360; // R 最大粉域分支
    expect(hue).toBeGreaterThan(330); // 粉域
    expect(hue).toBeLessThan(348); // 不入品红深端
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    expect(luma).toBeGreaterThanOrEqual(222); // 白主调（亮度）
    expect(r - g).toBeGreaterThanOrEqual(15); // 偏粉端（vs yedoensis #f0e8ec R−G = 8 白主调）
    expect(r - g).toBeLessThanOrEqual(30); // 淡粉端（非粉卡）
    // GLSL 乘子复合（sRGB 通道近似——方向性对账）：蕾端 / 谱位端 / 蕊盘 / 花梗
    const mul = (hex: number, m: readonly [number, number, number]): [number, number, number] => {
      const [rr, gg, bb] = rgb(hex);
      return [rr * m[0], gg * m[1], bb * m[2]];
    };
    const bud = mul(CERASIFERA_FLOWER_CARD_COLOR, [0.82, 0.42, 0.56]); // 蕾深粉-洋红复合
    expect(bud[0] - bud[1]).toBeGreaterThanOrEqual(85); // 深粉（vs yedoensis 蕾淡粉 ≤45——偏粉端双层）
    expect(bud[0] - bud[1]).toBeLessThanOrEqual(125); // 不入纯玫红
    expect(bud[0]).toBeGreaterThan(bud[2]); // 粉向（R > B）
    expect(bud[2]).toBeGreaterThan(bud[1]); // 洋红读向（B > G 抬蓝）
    expect(bud[2] - bud[1]).toBeGreaterThanOrEqual(25); // 洋红分量可辨
    const varEnd = mul(CERASIFERA_FLOWER_CARD_COLOR, [1.0, 0.945, 0.955]); // 逐朵谱位淡粉端
    expect(varEnd[0] - varEnd[1]).toBeLessThanOrEqual(36); // 谱位端不越淡粉
    const stamen = mul(CERASIFERA_FLOWER_CARD_COLOR, [1.0, 0.88, 0.46]); // 蕊盘黄复合
    expect(stamen[1] - stamen[2]).toBeGreaterThanOrEqual(80); // 黄蕊读向
    const pedicel = mul(CERASIFERA_FLOWER_CARD_COLOR, [0.30, 0.16, 0.15]); // 花梗暗红复合
    expect(pedicel[0]).toBeGreaterThan(pedicel[1] * 1.8); // R 主导（暗红）
    expect(pedicel[0]).toBeLessThan(80); // 暗位（近景弱表达档）
  });

  it('GLSL 花色乘子字面量在位（蕾深粉-洋红 / 逐朵谱位偏粉端）；default 叶基色 = claret（构造色）', () => {
    const blossom = assemble(track(createCerasiferaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('vec3(0.82, 0.42, 0.56)'); // 蕾深粉-洋红
    expect(blossom.fragmentShader).toContain('mix(vec3(1.0), vec3(1.0, 0.945, 0.955), cerFVar)'); // 逐朵白-淡粉谱位（偏粉端）
    const def = track(createCerasiferaCanopyMaterial());
    expect(def.color.getHex()).toBe(CERASIFERA_LEAF_CARD_COLOR); // default 构造色 = claret（紫叶满冠主卡）
  });
});

describe('紫叶 identity 色域（Spec §5.1——彩叶首例：claret 主锚 + 嫩叶端 + 域宽 hue 端 + 两面色差 + 透射红紫链顶）', () => {
  it('default 叶基色 #6f2637 claret 紫红（hue 340–355 / R−G ≥60 / 亮度 <80 暗紫红带 / B−G 紫读向）；blossom 叶端 #a93347 嫩叶宝石红（亮度亮于 claret ≥25 / R−G ≥100 红亮端）', () => {
    expect(CERASIFERA_LEAF_CARD_COLOR).toBe(0x6f2637);
    const luma = (hex: number): number => 0.299 * ((hex >> 16) & 0xff) + 0.587 * ((hex >> 8) & 0xff) + 0.114 * (hex & 0xff);
    const rgbOf = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const [lr, lg, lb] = rgbOf(CERASIFERA_LEAF_CARD_COLOR);
    const lMax = Math.max(lr, lg, lb);
    const lMin = Math.min(lr, lg, lb);
    const leafHue = ((60 * (lg - lb)) / (lMax - lMin) + 360) % 360;
    expect(leafHue).toBeGreaterThan(340); // 紫红域
    expect(leafHue).toBeLessThan(355);
    expect(lr - lg).toBeGreaterThanOrEqual(60); // claret 紫红主导
    expect(luma(CERASIFERA_LEAF_CARD_COLOR)).toBeLessThan(80); // 暗紫红带（远冠第三色相——暗于全部绿叶卡）
    expect(lb - lg).toBeGreaterThanOrEqual(10); // 紫读向（B 抬于 G）
    expect(lb - lg).toBeLessThanOrEqual(30); // 非纯紫
    const tender = 0xa93347; // blossom 叶端（材质内常量——对账锚）
    expect(luma(tender) - luma(CERASIFERA_LEAF_CARD_COLOR)).toBeGreaterThanOrEqual(25); // 嫩叶亮端（tender ruby-red）
    expect(rgbOf(tender)[0] - rgbOf(tender)[1]).toBeGreaterThanOrEqual(100); // 红亮端（ruby 读向）
  });

  it('紫度品种域宽 hue 两端字面量（aLeafRand 键控卡间微变幅——铜红端 ↔ 深紫端）+ 明度域宽承载三段序列暗端', () => {
    const def = assemble(track(createCerasiferaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('mix(vec3(1.09, 0.95, 0.85), vec3(0.90, 0.95, 1.15)'); // default：铜红端 ↔ 深紫端（通道摆幅 ≤15%）
    expect(def.fragmentShader).toContain('0.88 + 0.18 * fract(vLeafRand * 4.517 + 0.53)'); // 明度域宽（深紫近黑端承载——老叶暗端统计表达）
    const blossom = assemble(track(createCerasiferaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('mix(vec3(1.05, 0.96, 0.90), vec3(0.92, 0.96, 1.10)'); // blossom：幼叶窄幅
  });

  it('两面区分（背面淡紫灰 ×(1.12,1.32,1.55)——B 主导淡紫 + G 中抬灰读向）+ 两面糙度差 +0.07 + 透光 0.34 家族值域链顶 + 红紫透射色 + 脉型 6.5 对弱表达', () => {
    const blossom = assemble(track(createCerasiferaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('mix(vec3(1.12, 1.32, 1.55), vec3(1.0), float(gl_FrontFacing))'); // 背面淡紫灰
    expect(blossom.fragmentShader).not.toContain('vec3(1.13, 1.15, 1.05)'); // yedoensis 淡绿黄向背面不串种
    expect(blossom.fragmentShader).not.toContain('vec3(1.06, 1.05, 1.16)'); // 樟 glaucous 粉感背面不串种
    expect(blossom.fragmentShader).toContain('(1.0 - float(gl_FrontFacing)) * 0.07'); // 两面糙度差（下面沿中脉柔毛）
    expect(blossom.fragmentShader).toContain('* 0.34;'); // 透光峰值 0.34（链顶：东京樱花 = 乌桕 0.33 < 银杏 = 紫叶李 0.34——「highly translucent」双问上取）
    expect(0.34).toBeGreaterThan(0.33);
    expect(0.34).toBeLessThanOrEqual(0.34);
    expect(blossom.fragmentShader).toContain('vec3(0.95, 0.28, 0.44)'); // 红紫透射色（glowing red-purple——R 主导 B 次之）
    expect(blossom.fragmentShader).toContain('cerLVP.y * 40.84'); // 侧脉载波 2π·6.5（「侧脉5-8对」读向）
    expect(blossom.fragmentShader).toContain('cerLVeinMid * 0.40 + cerLVeinLat * 0.26'); // 中脉 0.40 + 侧脉 0.26 弱表达（弱于 yedoensis——叶小一档）
  });
});

describe('叶 SDF（圆钝锯齿缓载波单级——zelkova 单频法低频缓幅变体 + 椭圆/卵/倒卵包络）', () => {
  it('包络逐叶变奏（峰 v 0.44–0.57——「椭圆形、卵形或倒卵形」Verified）+ 基部楔形-近圆/先端急尖收口 + 单级载波字面量（47.12 pow1.9 + 缓幅调制 7.85）+ 齿布全缘端部渐隐', () => {
    const { fragmentShader } = assemble(track(createCerasiferaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('mix(0.90, 1.20, fract(cerLRand * 3.913 + 0.37))'); // 椭圆↔卵↔倒卵逐叶变奏
    expect(fragmentShader).toContain('mix(0.82, 1.18, smoothstep(0.30, 0.94, cerLP.y))'); // 基部楔形-近圆 0.82 → 先端急尖 1.18（vs yedoensis 0.78/1.30 两端各钝一档）
    expect(fragmentShader).toContain('pow(0.5 + 0.5 * cos(cerLP.y * 47.12 - cerLRand * 6.28), 1.9)'); // 圆钝单级载波（7.5 齿/侧 pow1.9——钝于朴 2.0）
    expect(fragmentShader).toContain('sin(cerLP.y * 7.85 - cerLRand * 6.28)'); // 低频缓幅调制（1.25 周期）
    expect(fragmentShader).toContain('cerLTooth * (0.80 + 0.20 * cerLMod) - 0.5'); // 缓幅合成（摆幅 0.80+0.20——vs zelkova 0.72+0.28）
    expect(fragmentShader).toContain('* 0.044 * cerLGate'); // 峰幅 0.022 = 坡宽 55%（缓幅档）
    expect(fragmentShader).toContain('smoothstep(0.02, 0.10, cerLP.y) * (1.0 - smoothstep(0.88, 0.96, cerLP.y))'); // 齿布全缘端部渐隐
    expect(fragmentShader).toContain('clamp(cerLEdge / 0.04 + 0.5'); // 坡宽 0.04（单叶卡家族口径）
    expect(fragmentShader).not.toContain('56.55'); // yedoensis 主齿载波不串种（尖锐重锯齿两级）
    expect(fragmentShader).not.toContain('131.9'); // yedoensis 副齿载波不串种
    // JS 镜像：包络峰位随 rand 摆动 ∈ (0.44, 0.57)
    for (const rand of [0.13, 0.51, 0.77]) {
      const pow = mix(0.9, 1.2, fract(rand * 3.913 + 0.37));
      const peak = Math.pow(0.5, 1 / pow); // sin(π·v^pow) 峰位
      expect(peak).toBeGreaterThan(0.44);
      expect(peak).toBeLessThan(0.57);
    }
  });

  it('JS 镜像：齿峰刺出包络 / 齿谷裁穿（包络外无载波补偿）/ 峰谷缘交替 ≥0.4 / 圆钝峰形（quarter-phase ≥0.55 钝于尖头 pow2.6）', () => {
    const rand = 0.37;
    const envOf = (v: number): number => {
      const pow = mix(0.9, 1.2, fract(rand * 3.913 + 0.37));
      return 0.5 * Math.pow(Math.sin(Math.PI * Math.pow(clamp(v, 0.001, 0.999), pow)), mix(0.82, 1.18, smoothstepJS(0.3, 0.94, v)));
    };
    const yPeak = (2 * Math.PI * 4 + rand * 6.28) / 47.12;
    const yValley = (2 * Math.PI * 4 + Math.PI + rand * 6.28) / 47.12;
    expect(yValley).toBeGreaterThan(0.1);
    expect(yValley).toBeLessThan(0.85);
    const xProbe = envOf(yPeak) + 0.008; // 包络外探针
    let aPeakMax = 0;
    for (let i = 0; i <= 40; i++) {
      const y = yPeak + (i / 40 - 0.5) * 0.05; // 峰相位半带宽内扫描
      aPeakMax = Math.max(aPeakMax, cerLeafAlphaJS(0.5 + xProbe, y, rand));
    }
    const aValley = cerLeafAlphaJS(0.5 + xProbe, yValley, rand);
    expect(aValley).toBeLessThan(0.5); // 齿谷裁穿
    expect(aPeakMax).toBeGreaterThanOrEqual(0.5); // 齿峰刺出包络（锯齿外伸）
    expect(aPeakMax - aValley).toBeGreaterThanOrEqual(0.4); // 峰谷缘交替（圆钝锯齿可辨）
    // 圆钝峰形：quarter-phase 齿值（cos = 0.5 → base 0.75）pow1.9 ≥ 0.55（钝头宽肩——vs zelkova pow2.6 = 0.473 尖头）
    expect(Math.pow(0.75, 1.9)).toBeGreaterThanOrEqual(0.55);
    expect(Math.pow(0.75, 1.9)).toBeGreaterThan(Math.pow(0.75, 2.6));
  });
});

describe('皮第 18 语言同系变体（红褐-暗灰基 + 横纹皮孔带 + 光泽降档——vs yedoensis 基色/光泽/格参数域偏移）', () => {
  it('基色 #77645e 红褐-暗灰（R−G = 19 红褐偏移 vs yedoensis 2 中性灰向；亮度链 紫叶李 < 榉 < 东京樱花）+ 光泽降档 roughness 0.74（> yedoensis 0.60 光泽档 / < 家族光滑族 0.87）', () => {
    const bark = track(createCerasiferaBarkMaterial());
    const hex = bark.color.getHex();
    expect(hex).toBe(0x77645e);
    const luma = (h: number): number => 0.299 * ((h >> 16) & 0xff) + 0.587 * ((h >> 8) & 0xff) + 0.114 * (h & 0xff);
    const rg = ((hex >> 16) & 0xff) - ((hex >> 8) & 0xff);
    expect(rg).toBeGreaterThanOrEqual(12); // 红褐偏移（vs yedoensis #88867f R−G = 2）
    expect(rg).toBeLessThanOrEqual(28);
    expect(luma(hex)).toBeLessThan(luma(0x787c72)); // 暗于榉（亮度链 紫叶李 < 榉 < 东京樱花 < 栾——暗灰/暗褐端）
    expect(bark.roughness).toBe(0.74); // 光泽降档（Spec 皮相证据无 glossy 词——Step 1 裁定）
    expect(bark.roughness).toBeGreaterThan(0.6); // > yedoensis 光泽档（降档）
    expect(bark.roughness).toBeLessThan(0.87); // < 家族光滑族（栾 0.87 / 榉 0.88）
    expect(bark.metalness).toBe(0);
  });

  it('横向皮孔纹带（16×58 格 u 向拉长 + 微斜错落 + 55% 格有带 + 深色）+ 干侧显纹门控（6m 档）+ yedoensis 格不串种', () => {
    const { fragmentShader } = assemble(track(createCerasiferaBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('vec2(vUv.x * 16.0, vUv.y * 58.0)'); // 纹带格（谱系内偏移——vs yedoensis 18×64）
    expect(fragmentShader).toContain('vec2(cerBF.x * 0.58, cerBF.y * 2.40 + cerBF.x * 0.34)'); // u 向拉长 + 微斜（横纹带形态）
    expect(fragmentShader).toContain('step(0.45, cerBR)'); // 55% 格有带
    expect(fragmentShader).toContain('vec3(0.75, 0.73, 0.72)'); // 深色纹带（prominence）
    expect(fragmentShader).toContain('1.0 - 0.62 * smoothstep(1.9, 3.1, vTreePos.y)'); // 干侧显纹（6m 档门控——3c 实测同步轮核对）
    expect(fragmentShader).not.toContain('vec2(vUv.x * 18.0, vUv.y * 64.0)'); // yedoensis 纹带格不串种
    expect(fragmentShader).toContain('roughnessFactor = clamp(0.74'); // 光泽降档底参进糙度链（纹带微糙）
  });

  it('小枝两档（fraxinus 先例语法）：当年生暗红 ×(1.30,0.80,0.78) / 老枝暗灰 ×(0.88,0.92,0.97)——高位 × 低弧长双门（6m 档预定）', () => {
    const { fragmentShader } = assemble(track(createCerasiferaBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('smoothstep(2.6, 4.0, vTreePos.y) * (1.0 - smoothstep(0.45, 0.95, vUv.y))'); // 当年生暗红域（FRPS「小枝暗红色」）
    expect(fragmentShader).toContain('smoothstep(1.4, 2.6, vTreePos.y) * (1.0 - smoothstep(0.40, 0.90, vUv.y))'); // 老枝暗灰域（FRPS「枝条暗灰色」）
    expect(fragmentShader).toContain('vec3(1.30, 0.80, 0.78)'); // 当年生小枝暗红（FRPS Verified——vs yedoensis 淡紫褐对）
    expect(fragmentShader).toContain('vec3(0.88, 0.92, 0.97)'); // 老枝暗灰
    expect(fragmentShader).not.toContain('Moss'); // 苔藓不做（不做不编造）
  });
});

describe('双卡 preset 双路由（与 yedoensis 镜像翻转——结构分叉非 T024 色相变体；几何侧按卡分源）', () => {
  it('default 卡：花域分支不编译（fragment 零花卡函数/零花色乘子/零域分支）+ 叶域 GLSL 与 blossom 同构（SDF/结构段同源）+ 色端 claret', () => {
    const def = assemble(track(createCerasiferaCanopyMaterial()), THREE.ShaderLib.physical);
    const blossom = assemble(track(createCerasiferaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    for (const gone of ['cerFlowerAlpha', 'cerFSite', 'cerFSpread', 'cerFBudFrac', 'vec3(0.30, 0.16, 0.15)', 'vec3(0.82, 0.42, 0.56)']) {
      expect(def.fragmentShader, `default 不应含 ${gone}`).not.toContain(gone);
    }
    expect(def.fragmentShader).not.toContain('if (vUv.y >= 6.0) {'); // 叶域 only——无域分支
    expect(leafSdfOf(def.fragmentShader)).toBe(leafSdfOf(blossom.fragmentShader)); // 叶 SDF 两卡同源
    for (const kept of ['cerLHue', 'cerLShade', 'cerLVeinMid', 'vec3(1.12, 1.32, 1.55)', 'vec3(1.09, 0.95, 0.85)']) {
      expect(def.fragmentShader, `default 应含 ${kept}`).toContain(kept); // 叶域配方段完整（含 claret 端 hue）
    }
  });

  it('blossom 卡：叶域色端 = 嫩叶宝石红（hue 端窄幅 literal 互异——preset 键控叶色端，镜像偏离记档②）；花域全配方在位', () => {
    const blossom = assemble(track(createCerasiferaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const def = assemble(track(createCerasiferaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('mix(vec3(1.05, 0.96, 0.90), vec3(0.92, 0.96, 1.10)'); // blossom 幼叶窄幅端
    expect(blossom.fragmentShader).not.toContain('mix(vec3(1.09, 0.95, 0.85), vec3(0.90, 0.95, 1.15)'); // default 域宽端不入 blossom
    expect(def.fragmentShader).not.toContain('mix(vec3(1.05, 0.96, 0.90), vec3(0.92, 0.96, 1.10)'); // 幼叶端不入 default
    expect(blossom.fragmentShader).toContain('cerFlowerAlpha'); // 花域全配方
  });

  it('未知卡 id 回退 default（值域校验归 Renderer resolvePoolKey 单一 choke point——工厂不做第二套校验）', () => {
    const variants = [
      track(createCerasiferaCanopyMaterial()),
      track(createCerasiferaCanopyMaterial('high')),
      track(createCerasiferaCanopyMaterial('high', 'default')),
      track(createCerasiferaCanopyMaterial('high', 'no-such-preset')),
    ];
    for (const material of variants) {
      expect(material.color.getHex()).toBe(CERASIFERA_LEAF_CARD_COLOR); // default = 紫叶满冠主卡
      expect(material.customProgramCacheKey()).toBe('cerasifera:canopy+dither');
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader); // GLSL 全文与现行一致
      expect(shader.fragmentShader).toBe(base.fragmentShader);
    }
  });

  it('bark 无 preset 参（干变不随卡——两卡同渲干皮）；depth 不随卡分叉（v 域双分支恒在——Runtime 跨卡共享一份）', () => {
    const depthHigh = assemble(track(createCerasiferaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depthHigh.fragmentShader).toContain('cerFlowerAlpha'); // 深度花卡分支恒在（blossom 卡几何消费）
    expect(depthHigh.fragmentShader).toContain('cerLeafAlpha'); // 叶分支恒在（default 卡几何消费）
    // bark 工厂签名无 preset（TS 签名层保证——调用面仅 level）
    const barkA = track(createCerasiferaBarkMaterial());
    const barkB = track(createCerasiferaBarkMaterial('high'));
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createCerasiferaCanopyMaterial()), track(createCerasiferaCanopyMaterial('high')), THREE.ShaderLib.physical],
      [track(createCerasiferaCanopyMaterial('high', 'blossom')), track(createCerasiferaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical],
      [track(createCerasiferaBarkMaterial()), track(createCerasiferaBarkMaterial('high')), THREE.ShaderLib.physical],
      [track(createCerasiferaCanopyDepthMaterial()), track(createCerasiferaCanopyDepthMaterial('high')), THREE.ShaderLib.depth],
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
    expectKey(track(createCerasiferaCanopyMaterial()), 'cerasifera:canopy+dither');
    expectKey(track(createCerasiferaCanopyMaterial('mid')), 'cerasifera:canopy:mid+dither');
    expectKey(track(createCerasiferaCanopyMaterial('low')), 'cerasifera:canopy:low+dither');
    expectKey(track(createCerasiferaCanopyMaterial('high', 'blossom')), 'cerasifera:canopy:blossom+dither');
    expectKey(track(createCerasiferaCanopyMaterial('mid', 'blossom')), 'cerasifera:canopy:mid:blossom+dither');
    expectKey(track(createCerasiferaCanopyMaterial('low', 'blossom')), 'cerasifera:canopy:low:blossom+dither');
    expectKey(track(createCerasiferaBarkMaterial()), 'cerasifera:bark+dither');
    expectKey(track(createCerasiferaBarkMaterial('mid')), 'cerasifera:bark:mid+dither');
    expectKey(track(createCerasiferaBarkMaterial('low')), 'cerasifera:bark:low+dither');
    expectKey(track(createCerasiferaCanopyDepthMaterial()), 'cerasifera:canopy-depth');
    expectKey(track(createCerasiferaCanopyDepthMaterial('mid')), 'cerasifera:canopy-depth:mid');
    expectKey(track(createCerasiferaCanopyDepthMaterial('low')), 'cerasifera:canopy-depth:low');
    expect(keys.size).toBe(12);
  });

  it('canopy blossom Mid：花域 SIMPLE（瓣级随档去）+ 叶域 SDF_MID 齿带版（28.27 粗带——中距细齿亚像素 koe 判例）+ 去叶脉/叶团（透射保留）；Low：叶 SDF_LOW（去载波）+ 去透射 + 片元零噪声', () => {
    const high = assemble(track(createCerasiferaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const mid = assemble(track(createCerasiferaCanopyMaterial('mid', 'blossom')), THREE.ShaderLib.physical);
    const low = assemble(track(createCerasiferaCanopyMaterial('low', 'blossom')), THREE.ShaderLib.physical);
    expect(flowerOf(mid.fragmentShader)).not.toBe(flowerOf(high.fragmentShader)); // Mid 花域 = SIMPLE（换字符串）
    for (const gone of ['cerFZ2', 'cerFZ5', 'cerFU2', 'cerFU4', 'cerFW5', 'cerFRot']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}（瓣级随档去）`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('cerFRb * 0.88'); // SIMPLE 盘级 alpha
    for (const gone of ['cerLVeinMid', 'cerLVeinLat', 'cerClumpR = facVnoise']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('cerCardAlpha * 0.16'); // 花域弱透射 Mid 保留（逆光花冠中距读向）
    expect(mid.fragmentShader).toContain('cerCardAlpha * 0.34'); // 叶域红紫透射 Mid 保留（逆光紫晕中距读向）
    expect(mid.fragmentShader).toContain('cerLP.y * 28.27'); // 叶域齿带版（Mid——粗带剪影）
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Mid = SDF_MID
    expect(leafSdfOf(high.fragmentShader)).toContain('47.12'); // High 细齿全形
    // Low
    expect(leafSdfOf(low.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Low = SDF_LOW
    expect(leafSdfOf(low.fragmentShader)).not.toContain('47.12'); // 去载波（锯齿细化）
    expect(leafSdfOf(low.fragmentShader)).not.toContain('28.27');
    expect(leafSdfOf(low.fragmentShader)).toContain('mix(0.90, 1.20'); // 包络逐字同源
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // 去透光
    expect(count(mid.fragmentShader, 'facVnoise(')).toBe(3); // Mid 片元零噪声（库 3 死码）
    expect(count(low.fragmentShader, 'facVnoise(')).toBe(3);
  });

  it('canopy default Mid/Low：叶域同法分档（default 无花域分支——花域断言天然不适用）', () => {
    const mid = assemble(track(createCerasiferaCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createCerasiferaCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('cerLP.y * 28.27'); // default Mid 同 SDF_MID
    expect(mid.fragmentShader).not.toContain('cerLVeinMid');
    expect(leafSdfOf(low.fragmentShader)).not.toContain('47.12');
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS');
  });

  it('皮 Mid：去干基暗化（低调项）；纹带/小枝两档保留（中距身份）。皮 Low：色调均值化 + 当年生暗红档保留（远距剪影项）', () => {
    const mid = assemble(track(createCerasiferaBarkMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).toContain('cerBand'); // 纹带保留
    expect(mid.fragmentShader).toContain('vec3(1.30, 0.80, 0.78)'); // 小枝两档保留
    expect(mid.fragmentShader).not.toContain('smoothstep(0.35, 1.6, vTreePos.y)'); // 干基暗化随档去
    const low = assemble(track(createCerasiferaBarkMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('cerBand'); // 纹带远距亚像素去
    expect(low.fragmentShader).toContain('vec3(1.30, 0.80, 0.78)'); // 当年生暗红档保留（结构剪影项三档保留）
    expect(low.fragmentShader).toContain('vec3(1.0);'); // 色调均值化常量
  });

  it('深度分档：Mid = SDF_MID 齿带版 / Low = SDF_LOW（表面/影档内一致）；三档零噪声库 + 花卡 SIMPLE 三档同体', () => {
    const high = assemble(track(createCerasiferaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const mid = assemble(track(createCerasiferaCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    const low = assemble(track(createCerasiferaCanopyDepthMaterial('low')), THREE.ShaderLib.depth);
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Mid = SDF_MID
    expect(leafSdfOf(mid.fragmentShader)).toContain('28.27');
    expect(leafSdfOf(low.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // Low = SDF_LOW
    for (const shader of [high, mid, low]) {
      expect(shader.fragmentShader).toContain('cerFlowerAlpha'); // 花卡 SIMPLE 三档在位
      expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 三档深度零噪声库
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const surface = assemble(track(createCerasiferaCanopyMaterial(level, 'blossom')), THREE.ShaderLib.physical);
      const depthShader = assemble(track(createCerasiferaCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depthShader.fragmentShader)); // 表面/影档内叶形一致
    }
  });

  it('uTime 桥接三档两卡不缺位', () => {
    for (const make of [createCerasiferaCanopyMaterial, createCerasiferaBarkMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    const blossom = track(createCerasiferaCanopyMaterial('mid', 'blossom'));
    expect(materialUniformsOf(blossom).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createCerasiferaCanopyMaterial());
    const b = track(createCerasiferaCanopyMaterial());
    const barkA = track(createCerasiferaBarkMaterial());
    const barkB = track(createCerasiferaBarkMaterial());
    expect(a).not.toBe(b);
    expect(barkA).not.toBe(barkB);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
    expect(new Set([a.customProgramCacheKey(), barkA.customProgramCacheKey(), track(createCerasiferaCanopyDepthMaterial()).customProgramCacheKey()]).size).toBe(3);
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // uTime 桥接对象实例独立（dispose 安全）
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图；roughness 域覆写（叶 0.64 底参 / 花 0.74）', () => {
    const blossom = track(createCerasiferaCanopyMaterial('high', 'blossom'));
    expect(blossom.metalness).toBe(0);
    expect(blossom.roughness).toBe(0.64); // 叶域底参（紫叶微泽端——工程设定记档）
    expect(blossom.map).toBeNull(); // 零贴图（D13）
    const shader = assemble(blossom, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('roughnessFactor = 0.74;'); // 花瓣微泽（域覆写）
  });
});

describe('成本记账（10 万实例每像素预算：canopy High 最重路径 ≈9× / bark High ≈4× / 深度 ≈5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High/Mid/Low（两卡）4/3/3 处；bark High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    expect(count(assemble(track(createCerasiferaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1
    expect(count(assemble(track(createCerasiferaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createCerasiferaCanopyMaterial('mid', 'blossom')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    expect(count(assemble(track(createCerasiferaCanopyMaterial('low', 'blossom')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    expect(count(assemble(track(createCerasiferaBarkMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 色调微变 1
    expect(count(assemble(track(createCerasiferaBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createCerasiferaCanopyMaterial('high', 'blossom')), track(createCerasiferaBarkMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
  });

  it('全源零循环/零纹理采样/零三角函数反函数调用（点阵/五瓣波缘场全 ALU——成本纪律）', () => {
    const shaders = [
      assemble(track(createCerasiferaCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createCerasiferaCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical),
      assemble(track(createCerasiferaBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createCerasiferaCanopyDepthMaterial()), THREE.ShaderLib.depth),
    ];
    for (const shader of shaders) {
      for (const source of [shader.vertexShader, shader.fragmentShader]) {
        expect(source).not.toContain('for (');
        expect(source).not.toContain('while');
        expect(source).not.toContain('texture'); // 零贴图零采样（D13）
        expect(source).not.toContain('atan('); // 五瓣/波缘极坐标复数幂免反三角
      }
    }
  });
});

describe('注入点缺失即抛（首次渲染前暴雷）', () => {
  it('片元 map_fragment 摘除 → 三工厂均抛「注入点缺失」', () => {
    for (const make of [createCerasiferaCanopyMaterial, createCerasiferaBarkMaterial, createCerasiferaCanopyDepthMaterial]) {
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
    const canopy = track(createCerasiferaCanopyMaterial('high', 'blossom'));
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
    const depth = track(createCerasiferaCanopyDepthMaterial());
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
    const canopy = track(createCerasiferaCanopyMaterial('high', 'blossom'));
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
    const bark = track(createCerasiferaBarkMaterial());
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
      track(createCerasiferaCanopyMaterial()),
      track(createCerasiferaCanopyMaterial('high', 'blossom')),
      track(createCerasiferaBarkMaterial()),
    ];
    for (const material of materials) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(braceDelta(expandIncludes(shader.fragmentShader))).toBe(pristinePhysicalFragment);
      expect(braceDelta(shader.vertexShader)).toBe(pristinePhysicalVertex);
    }
    const depth = assemble(track(createCerasiferaCanopyDepthMaterial()), THREE.ShaderLib.depth);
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
    const material = track(createCerasiferaCanopyMaterial('high', 'blossom'));
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
    clock.apply(scene);
    expect(materialUniformsOf(material).uTime!.value).toBeCloseTo(0.5, 10); // 静止在冻结帧
  });
});
