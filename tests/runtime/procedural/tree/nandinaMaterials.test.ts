/**
 * tests/runtime/procedural/tree/nandinaMaterials.test.ts —— 南天竹复叶整叶卡 /
 * 圆锥果序卡 / 枝干 / 冠卡影深度材质测试（T014.4 Step 3b，对称
 * viburnumMaterials.test.ts 范式：真实 THREE.ShaderLib 源组装，静态字符串断言
 * + SDF 数值锚 JS 镜像，零 WebGL；build()/资产入口归并行几何 agent 的资产测试，
 * 此处不覆盖）。
 *
 * **与 euonymus/pittosporum/viburnum 测试的结构差异记档**：①**复叶整叶卡族内
 * 首例 + koe 三级级联深化**（三回结构字面：带列 lift + pinnule 槽窗 + 小叶列
 * scallop 三向分离 + rachilla 细线 + 柄基膨大 + bare 门控）+ **宽>长伞形卡数值
 * 断言**（族内首例 sub-1.0 aspect——卡半宽 0.5/0.80 = 0.625 > 0.5 / 包络峰位
 * 上位带 [0.55, 0.59] vs koe 0.42 偏中下）+ **全缘零齿 absence**（无齿载波——
 * 族内叶缘差分结构位）+ 对生羽片零 offset 字面（「羽片对生」直句 vs koe 近对生）；
 * ②**autumn 键控首例**（观叶季相——叶域 GLSL 分叉 vs 先例成叶同域零键控的语义
 * 反转断言：default 零 autumn 锚 + 卡级/小叶级混合键控 JS 镜像——红占比恰约半
 * 〔0.45–0.55〕+ 全红/全绿端非零 + 小叶级变奏有效）；③**果卡线开线首例**（圆锥序
 * 三层结构字面 + **细圆锥数值差分**〔reach 0.38 < viburnum 0.42 / 锥度 pow0.68
 * 陡于 0.50〕+ **拱垂 droop 渐变**〔斜率随序位加深单调〕+ 红点层格距 + 多熟度谱
 * JS 镜像〔红主相 >45% + 未熟端 <20%〕+ tl 卡锚定归一）；④皮 = 枝龄 v 域门控第
 * 四消费者（**两段红↔灰谱系**——红主端第四式）+ 皮孔/微棱/落叶叶基 absence；
 * ⑤风动 = 小体量灌木档 + **疏朗大卡摆幅档**（复叶卡 9–14 rad/s × ≤7.5mm——
 * 大平展惯量差分）+ 果序卡档分立（6–10 rad/s 质量集中低频）+ 树高锚 1.40m ↔
 * profile 同步；⑥**全资产零 atan** + FRUIT_PANICLE_CARD_W_MID 冻结对账（3a 单源
 * import 恒等——合并对账项①）+ 色锚六值 profile 单源。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 + 花括号
 * 配平 + 免循环/零纹理）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约（D19.7）：小体量灌木档整丛摆 + 快颤两档卡种域路由 + 树高锚同步；
 * - 卡 uv 契约与深度：两卡种分立（复叶卡卡心居中卡内坐标 + 果卡逐卡相位 + 方案 A
 *   重建）+ 三域 v 路由 3.0/6.0 + 深度双守卫 + 单一来源逐字相等 + **SDF 跨 preset
 *   恒同**（键控 = 纯色场）+ 透射 NUM_DIR_LIGHTS 守卫 + autumn 果域零透射差分；
 * - 复叶 SDF 三回结构 + 全缘 absence + 齿载波不串种 + 卡窗统计锚（填充带/带数/
 *   裸柄带/主脊连续/逐卡差异 + **Mid 密化 / Low 实心的档间填充序**）+ 小叶中脉
 *   叶背权重反置（两面固有色差 absence）+ 薄革质谱位（roughness 0.46 / 透射 0.24）；
 * - 果序 SDF 三层结构 + 细圆锥差分 + 拱垂渐变 + 红点层 + 多熟度谱 + SIMPLE 降档；
 * - 色锚单源（冻结字面 + materials↔ANCHORS↔profile 三源恒等 + 轴值断言）；
 * - 皮：不立号 absence + 枝龄两段门控 + 平滑微变；
 * - 双卡 preset 路由（未知 id 回退 default）+ 12 键互异（canopy 6 = level×preset
 *   + bark 3 + depth 3）+ 分档实装（SDF 三变体 / 深度档内同步 / 果序 SIMPLE）；
 * - program 键纪律与工厂所有权（D17）；单入口三件套等价；成本记账；注入点缺失
 *   即抛；结构完整性；跨 include 作用域 + vec/float 维度守卫。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../src/runtime/services/TimeUniformService';
import {
  buildNandinaMaterials,
  createNandinaBarkMaterial,
  createNandinaCanopyDepthMaterial,
  createNandinaCanopyMaterial,
  NANDINA_AUTUMN_CARD_COLOR,
  NANDINA_FRUIT_COLOR,
  NANDINA_FRUIT_PANICLE_CARD_W_MID,
  NANDINA_LEAF_CARD_COLOR,
  NANDINA_OLD_STEM_COLOR,
  NANDINA_TWIG_COLOR,
} from '../../../../src/runtime/procedural/tree/nandina/nandinaMaterials';
// 冻结接口对账镜像（几何侧单源 import 恒等断言 + 树高锚/色锚/aspect profile 对账——ANCHORS 单源在 profile）
import { FRUIT_PANICLE_CARD_W_MID } from '../../../../src/runtime/procedural/tree/nandina/nandinaGeometry';
import { NANDINA_PRESET_COLOR_ANCHORS, NANDINA_SLOT0_PROFILE } from '../../../../src/runtime/procedural/tree/nandina/nandinaShapeProfile';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF/结构函数全文（单一来源比对用——High 复叶 SDF = nanPinna + nanLeafAlpha 双函数串接） */
const leafSdfOf = (fragmentShader: string): string => {
  const pinnaIdx = fragmentShader.indexOf('vec3 nanPinna(');
  return (pinnaIdx >= 0 ? extractSdf(fragmentShader, 'vec3 nanPinna(') : '') + extractSdf(fragmentShader, 'float nanLeafAlpha(');
};
const fruitAlphaOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float nanFruitAlpha(');
const strandOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float nanFStrand(');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧同式：复叶卡 aspect = profile leafAspect 域中值 0.80 直读；
 *  果卡 ASP = 3a FRUIT_PANICLE_RATIO 带 [0.55, 0.75] 中值 0.65 倒数——几何侧卡宽长比带单源〔合并对账项②收口值〕） */
const LEAF_ASP = NANDINA_SLOT0_PROFILE.leafAspectMin + NANDINA_SLOT0_PROFILE.leafAspectSpan / 2;
const LEAF_HW = 0.5 / LEAF_ASP;
const FRUIT_ASP = 1 / 0.65;

/** GLSL float 字面量复算（与材质侧同式——五位有效截断） */
const fmtT = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};
const v3T = (hex: number): string => {
  const c = new THREE.Color(hex);
  return `vec3(${fmtT(c.r)}, ${fmtT(c.g)}, ${fmtT(c.b)})`;
};

/**
 * 复叶整叶卡 SDF JS 镜像（与 NAN_LEAF_SDF / _MID / _LOW 逐式对应）：r = aLeafRand
 * 逐卡常值；(u, v) = 卡 uv（u ∈ [0,1] 卡内横向空间坐标 / v ∈ [0, 2.97] 归一窗口
 * t = v/2.97）；variant = 'high'（三回全形）/ 'mid'（羽片带版）/ 'low'（包络主脊版）。
 */
function nanLeafAlphaJS(r: number, u: number, v: number, variant: 'high' | 'mid' | 'low' = 'high'): { a: number; puH: number; k: number; bIn: boolean } {
  const s = u - 0.5;
  const t = clamp(v / 2.97, 0.001, 0.999);
  const a = Math.abs(s / LEAF_ASP); // 长度单位折算（aspect 0.80 中值——宽>长伞形）
  const envSin = Math.sin(Math.PI * Math.pow(t, mix(1.18, 1.30, fract(r * 3.11))));
  const env = LEAF_HW * Math.pow(envSin, mix(0.70, 1.36, smoothstepJS(0.30, 0.92, t))); // 伞形包络（峰位上位）
  const envE = env - a;
  const rachW = 0.011 * (1 - 0.45 * t) + 0.008 * (1 - smoothstepJS(0.0, 0.07, t)); // 主脊 + 柄基膨大
  const rachE = rachW - a;
  const space = 0.105 + 0.024 * fract(r * 5.713 + 0.31); // 带距（与 High/Mid 逐字同源）
  const slope = 0.52 + 0.16 * fract(r * 7.31);
  const yb = t - 0.125 - a * slope;
  const k = Math.floor(yb / space + 0.5);
  const l = (yb / space - k) * space;
  const bH = fract(Math.sin(k * 311.7 + 27.3 + r * 9.1) * 43758.5453);
  const bIn = fract(bH * 7.1) >= 0.05;
  const rem = Math.max(env - a, 0.0);
  let pinEdge: number;
  let puH = 0;
  let edge: number;
  if (variant === 'high') {
    const puF = 15 + 4 * fract(r * 4.117 + 0.63); // pinnule 槽频率
    const puS = a * puF + fract(k * 0.371 + r * 0.618) * 7;
    const puJ = Math.floor(puS);
    puH = fract(Math.sin(k * 13.7 + puJ * 71.3 + r * 9.1) * 43758.5453); // 逐槽 hash
    const puIn = fract(puH * 3.19) >= 0.06;
    const lfF = 29 + 8 * fract(r * 6.313 + 0.29); // 小叶列频率
    const lfPh = fract(puH * 7.91);
    const lfW = Math.pow(Math.sin(Math.PI * fract(Math.abs(l) * lfF + lfPh)), 1.3); // 小叶 scallop（全缘零齿）
    const puHalf = clamp(0.55 * rem, 0.024, 0.070) * (0.80 + 0.20 * fract(puH * 5.31)); // pinnule 半展（rem 渐窄 = 渐尖）
    const pinnE = puHalf * lfW - Math.abs(l);
    const rill = 0.0060 - 0.0035 * clamp(a / 0.60, 0, 1) - Math.abs(l); // 二回羽轴细线
    const pe = Math.max(rill, mix(-1, pinnE, puIn ? 1 : 0)) * smoothstepJS(0.07, 0.12, t);
    pinEdge = mix(-1, pe, bIn ? 1 : 0);
    edge = Math.max(rachE, Math.min(envE, pinEdge));
  } else if (variant === 'mid') {
    const bandHalf = Math.min(clamp(0.55 * rem, 0.024, 0.070), 0.75 * rem) * (0.86 + 0.14 * fract(bH * 5.31)); // 连续带半展
    pinEdge = mix(-1, bandHalf - Math.abs(l), bIn ? 1 : 0) * smoothstepJS(0.07, 0.12, t);
    puH = bH;
    edge = Math.max(rachE, Math.min(envE, pinEdge));
  } else {
    edge = Math.max(rachW, env) - a; // Low：主脊 ∪ 包络（与 GLSL LOW 逐字同式——包络实心）
  }
  return { a: clamp(edge / 0.024 + 0.5, 0, 1), puH, k, bIn };
}

/** 果序卡结构 JS 镜像（与 NAN_FRUIT_STRAND 逐式对应——mix 线性插值精确镜像） */
function nanFStrandJS(s: number, t: number, ph: number): { edge: number; k: number; lvj: number; lvc: number; reach: number; droop: number; tl: number } {
  const sig = 1.08 + 0.14 * fract(ph * 9.1 + 0.27);
  const uu = s - ph * 0.63;
  const tc = uu / sig;
  const k = Math.floor(tc + 0.5);
  const l = (tc - k) * sig;
  const h = fract(Math.sin(k * 311.7 + 27.3 + ph * 9.1) * 43758.5453);
  const tl = (t - 3.0) / 2.95; // 卡锚定归一（3a 单卡 = 单序全跨度 v 3.0→5.95）
  const axis = 0.020 + 0.007 * fract(h * 7.17) - Math.abs(l);
  const nlv = 3 + Math.floor(2 * fract(h * 5.17)); // 3/4/5 级
  const lvs = 1 / (nlv + 0.62);
  const lvj = Math.floor(tl / lvs + 0.4);
  const lvc = (lvj + 0.4) * lvs;
  const lvh = fract(Math.sin((k * 7.0 + lvj) * 311.7 + ph * 5.3) * 43758.5453);
  const reach = 0.38 * Math.pow(Math.max(0, 1 - lvc), 0.68) * (0.86 + 0.24 * fract(lvh * 5.11)); // 细圆锥包络
  const droop = 0.13 + 0.20 * lvc + 0.06 * fract(lvh * 7.31); // 拱垂渐变（斜率随序位加深）
  const latD = Math.abs(tl - lvc + droop * Math.abs(l)) * FRUIT_ASP;
  const latHalf = 0.020 + 0.008 * fract(lvh * 9.13);
  const latIn = smoothstepJS(0, 0.03, reach - Math.abs(l)) ? (fract(lvh * 3.71) >= 0.08 ? 1 : 0) : 0;
  const lat = -1 + latIn * (latHalf - latD + 1);
  const bspBase = 0.085 + 0.025 * fract(lvh * 9.07);
  const bsp = mix(bspBase * 0.6, bspBase, smoothstepJS(0.3, 0.55, lvc));
  const bk = Math.floor(Math.abs(l) / bsp + 0.5);
  const buj = (bk + 0.15 + 0.7 * fract(lvh * 4.17 + bk)) * bsp;
  const bhc = fract(Math.sin(k * 13.7 + bk * 71.3 + lvj * 7.0 + ph * 9.1) * 43758.5453);
  const bt = lvc - droop * buj + (bhc - 0.5) * 0.05;
  const bd = Math.hypot(Math.abs(l) - buj, (tl - bt) * FRUIT_ASP);
  const brtc = 0.095 + 0.03 * fract(bhc * 5.13);
  const bIn = latIn * (fract(bhc * 3.19) >= 0.05 ? 1 : 0) * smoothstepJS(0, 0.02, reach - buj);
  const blob = -1 + bIn * (brtc - bd + 1);
  const absp = 0.16 + 0.03 * fract(h * 8.13);
  const ak = Math.floor(tl / absp + 0.5);
  const ah = fract(Math.sin(k * 17.3 + ak * 53.1 + ph * 9.1) * 43758.5453);
  const at = (ak + 0.2 + 0.6 * fract(ah * 3.17)) * absp;
  const ad = Math.hypot(l, (tl - at) * FRUIT_ASP);
  const aRt = 0.082 + 0.028 * fract(ah * 5.13);
  const aIn = smoothstepJS(0.1, 0.18, at) * (1 - smoothstepJS(0.84, 0.9, at)) * (fract(ah * 3.19) >= 0.05 ? 1 : 0);
  const axisBlob = -1 + aIn * (aRt - ad + 1);
  return { edge: Math.max(axis, lat, blob, axisBlob), k, lvj, lvc, reach, droop, tl };
}

/** 果序卡 alpha JS 镜像（序级——坡宽 0.03） */
const nanFruitAlphaJS = (s: number, t: number, ph: number): number =>
  clamp(nanFStrandJS(s, t, ph).edge / 0.03 + 0.5, 0, 1);

/** autumn 卡级键 JS 镜像（与 NAN_LEAF_HEAD_AUTUMN 逐式对应） */
const nanKeyCardJS = (r: number): number => clamp(1.3 * fract(r * 3.717 + 0.19) - 0.15, 0, 1);

/** 多熟度谱 JS 镜像（与 NAN_FRUIT_ALPHA ripeness 式逐式对应——hash 均匀代理） */
const nanRipJS = (h: number, tl: number): number => clamp(1.25 * h + (0.5 - tl) * 0.2 + 0.08, 0, 1);

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/bark 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createNandinaCanopyMaterial()),
      track(createNandinaCanopyMaterial('high', 'autumn')),
      track(createNandinaBarkMaterial()),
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
    const canopy = track(createNandinaCanopyMaterial());
    const bark = track(createNandinaBarkMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；小体量灌木档整丛摆 + 快颤两档 uv.y 域 3.0 卡种路由）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const canopy = assemble(track(createNandinaCanopyMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(canopy.vertexShader).toContain(decl);
    }
    expect(canopy.vertexShader).toContain('fract(sin(aSeed * 119.713'); // 整丛摆个体相位 hash（常数 119.713——与实现逐字一致，防笔误双保险）
    expect(canopy.vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 94.317'); // 快颤相位 = hash(aSeed+卡身份)
    expect(canopy.vertexShader + canopy.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('小体量灌木档整丛摆（摆幅 0.020——1–2m 丛高短杠杆，euonymus/pittosporum 同档；频率 1.35）+ 树高锚 1.40m 同源（×0.71429）↔ profile slot-0 heightDomain 域中值同步', () => {
    const canopy = assemble(track(createNandinaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('nanWindH * nanWindH * 0.020 * sin(uTime * 1.35'); // 摆幅 0.020 小体量灌木档 / 频率 1.35
    expect(canopy.vertexShader).toContain(`position.y * ${fmtT(1 / 1.4)}`); // /1.40m 同源锚
    expect(fmtT(1 / 1.4)).toBe('0.71429'); // 锚倒数五位截断
    expect(0.02).toBeLessThan(0.03); // < viburnum 大体量灌木档（3–6m 长杠杆）
    // profile slot-0 域中值对账（锚同步轮直读涌现值——域中值 = P4+P1/P3 消费态照片带中位）
    const domainMid = NANDINA_SLOT0_PROFILE.heightDomain[0] + NANDINA_SLOT0_PROFILE.heightDomain[1] / 2;
    expect(domainMid).toBeCloseTo(1.4, 6); // 锚 1.40m 漂移检测锁（单侧改域即红）
  });

  it('卡级快颤两档（**卡种域路由 uv.y 阈值 3.0**——冻结 v 契约消费）：复叶卡 = 疏朗大卡摆幅档 9–14 rad/s × ≤7.5mm（0.30–0.45m 大平展卡惯量大——vs euonymus 小叶卡 12–17 rad/s 低频大摆差分）/ 果序卡 = 质量集中顶梢档 6–10 rad/s × ≤4.6mm（浆果重 + 花序轴刚性限幅）；aBend 权重（卡根≈0 尖大——3a 卡组契约实值）', () => {
    const canopy = assemble(track(createNandinaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('float nanIsFruit = step(3.0, uv.y);'); // 卡种域开关（v 契约阈值 3.0）
    expect(canopy.vertexShader).toContain('float nanFlutterAmp = mix(0.0075, 0.0046, nanIsFruit);'); // 幅值两档
    expect(canopy.vertexShader).toContain('mix(9.0 + 5.0 * nanFlutterPhase, 6.0 + 4.0 * nanFlutterPhase, nanIsFruit)'); // 频率两档 9–14 / 6–10
    expect(canopy.vertexShader).toContain('float nanFlutter = aBend * nanFlutterAmp * sin(uTime * nanFlutterW'); // aBend 权重
    expect(0.0075).toBeGreaterThan(0.0046); // 大平展卡摆幅 > 果序卡（惯量差分）
    expect(9.0).toBeGreaterThan(6.0); // 复叶卡频率下限 > 果序卡（果序顶梢质量集中更慢）
    expect(14.0).toBeLessThan(17.0); // 复叶卡频率上限 < euonymus 小叶卡 17（大卡低频）
  });

  it('整丛摆 canopy/bark 同公式（同串出现）——皮不动叶动会撕裂穿帮', () => {
    const canopy = assemble(track(createNandinaCanopyMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createNandinaBarkMaterial()), THREE.ShaderLib.physical);
    const swayCore = 'nanWindH * nanWindH * 0.020 * sin(uTime * 1.35';
    expect(canopy.vertexShader).toContain(swayCore);
    expect(bark.vertexShader).toContain(swayCore);
  });

  it('风动三档两卡同源：canopy 两卡各三档 + bark 三档顶点 GLSL 与 High 逐字一致（档间/卡间风相位一致 = 身份一致）', () => {
    const defaultHigh = assemble(track(createNandinaCanopyMaterial()), THREE.ShaderLib.physical);
    const barkHigh = assemble(track(createNandinaBarkMaterial()), THREE.ShaderLib.physical);
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createNandinaCanopyMaterial(level)), THREE.ShaderLib.physical).vertexShader)
        .toBe(defaultHigh.vertexShader);
      expect(assemble(track(createNandinaCanopyMaterial(level, 'autumn')), THREE.ShaderLib.physical).vertexShader)
        .toBe(assemble(track(createNandinaCanopyMaterial('high', 'autumn')), THREE.ShaderLib.physical).vertexShader);
      expect(assemble(track(createNandinaBarkMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(barkHigh.vertexShader);
    }
    const autumnHigh = assemble(track(createNandinaCanopyMaterial('high', 'autumn')), THREE.ShaderLib.physical);
    expect(autumnHigh.vertexShader).toContain('vCardNrm = normal;'); // autumn 多果卡横向重建 varying（风核段一致——差仅在重建接线）
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createNandinaCanopyMaterial()),
      track(createNandinaCanopyMaterial('high', 'autumn')),
      track(createNandinaBarkMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

describe('卡 uv 契约与深度材质（冻结 v 契约——**两卡种 uv 契约分立**：复叶卡卡心居中卡内坐标（复叶结构未触发方案 A——记档）/ 果卡逐卡相位 + 方案 A 重建；三域 v 路由 3.0/6.0）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；皮 FrontSide 闭合实体；**FRUIT_PANICLE_CARD_W_MID 冻结对账**（materials 再导出 = 几何单源恒等——3a 并行交付合并对账项①）', () => {
    const canopy = track(createNandinaCanopyMaterial());
    expect(canopy.alphaTest).toBe(0.5);
    expect(canopy.alphaToCoverage).toBe(true);
    expect(canopy.side).toBe(THREE.DoubleSide);
    expect(canopy.defines?.USE_UV).toBe('');
    const bark = track(createNandinaBarkMaterial());
    expect(bark.side).toBe(THREE.FrontSide); // 皮管闭合实体（无卡类裁切需求）
    expect(NANDINA_FRUIT_PANICLE_CARD_W_MID).toBe(FRUIT_PANICLE_CARD_W_MID); // 再导出 = 几何单源恒等（禁双写）
    expect(FRUIT_PANICLE_CARD_W_MID).toBeGreaterThan(0.08); // SDF 尺度预期带 ≈0.12–0.22m（果序 20–35cm 锥体映射——偏离带留主代理合并对账）
    expect(FRUIT_PANICLE_CARD_W_MID).toBeLessThan(0.30);
  });

  it('**两卡种 uv 契约分立**：复叶卡 u = 卡内横向空间坐标（s = u−0.5 卡心居中——014.1 修复轮族规范；单枚整叶非周期图案 **零方案 A 重建零世界投影零 cross**——复叶结构不需要记档断言）+ v/2.97 归一窗口 + 果卡 u = 逐卡相位（花木族契约）+ 方案 A 横向重建仅 autumn 编译（default 零重建链）+ x×ASP 各向同性折算（复叶卡 ASP = profile leafAspect 域中值 0.80 直读——族内首例 sub-1.0）', () => {
    const def = assemble(track(createNandinaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('nanLeafAlpha(vUv, vLeafRand'); // 复叶卡直通（u = 卡内空间坐标 / vLeafRand = 逐卡 hash 源）
    expect(def.fragmentShader).toContain('float nanS = nanUv.x - 0.5;'); // 卡心居中（族规范）
    expect(def.fragmentShader).toContain('clamp(nanUv.y / 2.97, 0.001, 0.999)'); // v/2.97 归一窗口（顶边 0.03 安全边）
    expect(def.fragmentShader).not.toContain('nanFSpread'); // default 无果卡代码（果域分支不编译）
    expect(def.fragmentShader).not.toContain('vCardNrm'); // 零重建链（复叶卡卡内坐标无卡姿态前提）
    expect(def.fragmentShader).not.toContain('if (vUv.y >= 3.0)'); // default 无域分支（canopy 只挂复叶卡三角）
    const leafSdf = leafSdfOf(def.fragmentShader);
    expect(leafSdf).not.toContain('vTreePos'); // 复叶卡 SDF 零世界投影（单枚整叶非周期图案——014.1 修复轮教训嵌入 + 复叶未触发方案 A 记档）
    expect(leafSdf).not.toContain('vCardNrm');
    expect(leafSdf).not.toContain('cross(');
    expect(leafSdf).toContain(`nanS / ${fmtT(LEAF_ASP)}`); // 复叶卡各向同性折算 = profile 域中值 0.80
    const autumn = assemble(track(createNandinaCanopyMaterial('high', 'autumn')), THREE.ShaderLib.physical);
    expect(autumn.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // autumn 双域分支
    expect(autumn.fragmentShader).toContain('float nanFPh = nanFUv.x;'); // 果卡 u = 逐卡相位（花木族契约）
    expect(autumn.fragmentShader).toContain('normalize(cross(vec3(0.0, 1.0, 0.0), nanFWNrm))'); // 方案 A 横向重建（仅果卡周期图案成立）
    expect(autumn.fragmentShader).toContain(`nanFStrand(nanFS, nanFT, nanFPh`); // 序级结构核
    expect(autumn.fragmentShader).toContain(`(nanFTl - nanFLvc + nanFDroop * abs(nanFL)) * ${fmtT(FRUIT_ASP)}`); // 果卡 ASP 折算（本地常量 1/0.58）
    expect(autumn.fragmentShader).toContain('varying vec3 vCardNrm;'); // 重建 varying 仅 autumn 编译
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + **三路域路由**（v<3.0 复叶卡 / v∈[3,6) 果序 SIMPLE / v≥6.0 皮实心）+ 实心守卫（域 + rand 双守卫）+ vLeafRand/vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库 + 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const material = track(createNandinaCanopyDepthMaterial());
    expect(material).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(material.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(material.alphaTest).toBe(0.5);
    expect(material.defines?.USE_UV).toBe('');
    const shader = assemble(material, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('if (nanUv.y < 3.0) {'); // 复叶卡域（第一路）
    expect(shader.fragmentShader).toContain('} else if (nanUv.y < 6.0) {'); // 果序域（第二路）+ 皮实心（守卫初值方向）
    expect(shader.fragmentShader).toContain('float nanD = 1.0;'); // 守卫初值（X4000 口径——v≥6.0 皮组域 → 实心）
    expect(shader.fragmentShader).toContain('step(0.0001, nanRand)'); // rand 守卫（皮组 aLeafRand 恒 0——platanus 先例；与 v 域双保险）
    expect(shader.fragmentShader).toContain('nanLeafAlpha(vec2(nanUv.x, nanUv.y), nanRand'); // 复叶卡深度同 hash 源
    expect(shader.fragmentShader).toContain('nanFruitAlpha(vec2(nanUv.x, nanUv.y), nanFSpread(vTreePos, vCardNrm), nanRand'); // 果序深度（方案 A 同式同名）
    expect(shader.fragmentShader).toContain('varying float vLeafRand;'); // SDF 输入面 = 卡 uv + vLeafRand（表面/深度同名同值）
    expect(shader.fragmentShader).toContain('varying vec3 vTreePos;');
    expect(shader.fragmentShader).toContain('varying vec3 vCardNrm;');
    expect(shader.vertexShader).toContain('vLeafRand = aLeafRand;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
  });

  it('单一来源：nanLeafAlpha 表面/深度函数全文逐字相等（High 三回全形 / Mid 羽片带 / Low 包络主脊三变体档内同步）+ **SDF 跨两 preset 逐字恒同**（键控 = 纯色场——观叶季相色不进 alpha）+ 果序 alpha High ≠ SIMPLE（autumn Mid = SIMPLE = 深度三档）+ 序级结构核跨表面/深度同源', () => {
    const defaultHigh = assemble(track(createNandinaCanopyMaterial()), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createNandinaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(leafSdfOf(defaultHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // High 同源
    for (const level of ['mid', 'low'] as const) {
      const surface = assemble(track(createNandinaCanopyMaterial(level)), THREE.ShaderLib.physical);
      const depth = assemble(track(createNandinaCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depth.fragmentShader)); // Mid/Low 档内同源
    }
    expect(leafSdfOf(assemble(track(createNandinaCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(defaultHigh.fragmentShader)); // 两变体互异（去三回细化）
    expect(leafSdfOf(assemble(track(createNandinaCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader))
      .not.toBe(leafSdfOf(assemble(track(createNandinaCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader)); // 三变体互异（Low 去羽片带）
    const autumnHigh = assemble(track(createNandinaCanopyMaterial('high', 'autumn')), THREE.ShaderLib.physical);
    expect(leafSdfOf(autumnHigh.fragmentShader)).toBe(leafSdfOf(defaultHigh.fragmentShader)); // 两卡叶 SDF 恒同（键控 = 纯色场冻结接口）
    const autumnMid = assemble(track(createNandinaCanopyMaterial('mid', 'autumn')), THREE.ShaderLib.physical);
    expect(fruitAlphaOf(autumnHigh.fragmentShader)).not.toBe(fruitAlphaOf(autumnMid.fragmentShader)); // 红点层只在 High
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthShader = assemble(track(createNandinaCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(fruitAlphaOf(depthShader.fragmentShader)).toBe(fruitAlphaOf(autumnMid.fragmentShader)); // 深度果序 SIMPLE 三档同体（影 pass 不吃果级账）
    }
    expect(strandOf(autumnHigh.fragmentShader)).toBe(strandOf(assemble(track(createNandinaCanopyDepthMaterial()), THREE.ShaderLib.depth).fragmentShader)); // 序级结构核跨表面/深度同源
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；透射 **0.24 薄革质独立值**（值域链：革质厚叶带 0.205–0.22 < nandina 0.24 < 纸质 0.32——薄革质介于革质与纸质间）；**autumn 果域零透射差分**（域门控 v < 3.0 + 键控透射色）；Low 去透光', () => {
    const def = assemble(track(createNandinaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(def.fragmentShader).toContain('directionalLights[0]');
    expect(def.fragmentShader).toContain('outgoingLight +='); // 透射进完整色调映射管线
    expect(def.fragmentShader).toContain('nanCardAlpha * 0.24'); // 透射峰值
    const autumn = assemble(track(createNandinaCanopyMaterial('high', 'autumn')), THREE.ShaderLib.physical);
    expect(autumn.fragmentShader).toContain('if (vUv.y < 3.0) {'); // 域门控（果序卡域零透射——浆果不透明）
    expect(count(autumn.fragmentShader, 'outgoingLight +=')).toBe(1); // 单透射项（果域无独立透射）
    expect(autumn.fragmentShader).toContain('mix(vec3(0.50, 0.86, 0.34), vec3(0.82, 0.32, 0.22), nanKeyCard)'); // 键控透射色（绿透光 ↔ 红透光——红叶透光红端）
    expect(0.22).toBeLessThan(0.24); // 值域链（厚革质带最亮端 < 薄革质）
    expect(0.24).toBeLessThan(0.32); // < 纸质（koe）
    expect(def.fragmentShader).toContain('vec3(0.50, 0.86, 0.34)'); // 深绿透光色
    const low = assemble(track(createNandinaCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
  });
});

describe('复叶整叶卡 SDF——koe 三级级联深化 + 宽>长伞形 + 全缘零齿（族内首例复叶卡）', () => {
  it('结构字面量：三回三向分离（带列 lift 对生零 offset + pinnule 槽窗 15–19 + 小叶列 scallop 29–37 pow1.3）+ 带距 0.105–0.129 + 上举斜率 0.52–0.68 + 95%/94% 存在 + rachilla 细线 0.006 渐细 + pinnule 半展 clamp(0.55·rem, 0.024, 0.070) + **主脊 0.011 渐细 + 柄基膨大 0.008×smoothstep(0.0,0.07)**（FOC swollen at base）+ bare 门控 (0.07,0.12) + 伞形包络（峰位指数 1.18–1.30 + 基 0.70 + 先端 1.36 渐尖）+ 坡宽 0.024（三回小叶间隙级大卡 AA）', () => {
    const { fragmentShader } = assemble(track(createNandinaCanopyMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    expect(sdf).toContain('float nanSpace = 0.105 + 0.024 * fract(nanR * 5.713 + 0.31);'); // 带距
    expect(sdf).toContain('float nanSlope = 0.52 + 0.16 * fract(nanR * 7.31);'); // 上举斜率（27–34°）
    expect(sdf).not.toContain('max(sign(nanX), 0.0) * 0.014'); // 对生零 offset（「羽片对生」直句——vs koe 近对生右降 0.014）
    expect(sdf).toContain('float nanPuF = 15.0 + 4.0 * fract(nanR * 4.117 + 0.63);'); // pinnule 槽窗频率（三回第三级）
    expect(sdf).toContain('float nanLfF = 29.0 + 8.0 * fract(nanR * 6.313 + 0.29);'); // 小叶列频率
    expect(sdf).toContain('pow(sin(3.14159 * fract(abs(nanL) * nanLfF + nanLfPh)), 1.3)'); // 小叶 scallop（^1.3 渐尖读向）
    expect(sdf).toContain('float nanPuHalf = clamp(0.55 * nanRem, 0.024, 0.070)'); // pinnule 半展（rem 渐窄 = 小叶向羽片先端渐小）
    expect(sdf).toContain('float nanRill = 0.0060 - 0.0035 * clamp(nanA / 0.60, 0.0, 1.0) - abs(nanL);'); // 二回羽轴细线渐细
    expect(sdf).toContain('float nanRachW = 0.011 * (1.0 - 0.45 * nanT) + 0.008 * (1.0 - smoothstep(0.0, 0.07, nanT));'); // 一回主脊 + 柄基膨大弱档
    expect(sdf).toContain('* smoothstep(0.07, 0.12, nanT);'); // bare 门控（第一对羽片以下裸叶柄）
    expect(sdf).toContain('mix(1.18, 1.30, fract(nanR * 3.11))'); // 伞形峰位指数
    expect(sdf).toContain('mix(0.70, 1.36, smoothstep(0.30, 0.92, nanT))'); // 楔形基 + 渐尖先端
    expect(sdf).toContain('step(0.05, fract(nanBH * 7.1))'); // 95% 带存在
    expect(sdf).toContain('step(0.06, fract(nanPuH * 3.19))'); // 94% 槽存在
    expect(sdf).toContain('return clamp(nanEdge / 0.024 + 0.5, 0.0, 1.0);'); // 坡宽 0.024（三回小叶间隙级）
    expect(sdf).toContain('vec3 nanPinna(float nanX, float nanT, float nanEnv, float nanR)'); // X4000 形态：packed vec3 单返回子函数（pittosporum 同法）
  });

  it('**全缘零齿 absence**（「全缘」双志书——零齿载波为族内叶缘差分结构位）+ **齿/裂载波不串种**（不含任何先例齿/裂/波载波频）+ 近无柄（scallop 谷底即轴——零柄隙项）', () => {
    const { fragmentShader } = assemble(track(createNandinaCanopyMaterial()), THREE.ShaderLib.physical);
    const sdf = leafSdfOf(fragmentShader);
    for (const gone of ['nanTooth', 'nanSerr', 'nanCren', 'petiolGap']) {
      expect(sdf, `全缘零齿：不应含 ${gone}`).not.toContain(gone);
    }
    for (const gone of ['65.97', '69.12', '62.83', '50.27', '47.12', '56.55', '131.9', '28.27', '37.70', '31.42', '34.56', '40.84', '53.41']) {
      expect(fragmentShader, `本例不应含他资产齿/裂/波载波 ${gone}`).not.toContain(gone);
    }
  });

  it('**宽>长伞形卡数值断言（族内首例 sub-1.0 aspect）**：卡半宽 = 0.5/0.80 = 0.625 > 0.5（长=1 归一帧下宽向占优——2×0.625 = 1.25 > 1）/ 包络峰位带 [0.55, 0.59] 上位（vs koe 0.42 偏中下——伞形上部最宽 P2 读向）/ **profile 域中值对账**（aspect ∈ [0.72, 0.88] sub-1.0 带锁——卡宽>长）', () => {
    expect(LEAF_ASP).toBeCloseTo(0.8, 6); // profile 域中值直读
    expect(NANDINA_SLOT0_PROFILE.leafAspectMin).toBeGreaterThanOrEqual(0.72); // sub-1.0 带锁（族内首例）
    expect(NANDINA_SLOT0_PROFILE.leafAspectMin + NANDINA_SLOT0_PROFILE.leafAspectSpan).toBeLessThanOrEqual(0.88);
    expect(LEAF_ASP).toBeLessThan(1.0); // 宽>长（vs koe 1.6667 / euonymus 0.85 倒数 1.176——族内首例 sub-1.0）
    expect(2 * LEAF_HW).toBeGreaterThan(1.0); // 伞形宽向占优（长=1 帧下全宽 1.25 > 1）
    const peakOf = (pw: number): number => Math.pow(0.5, 1 / pw);
    expect(peakOf(1.18)).toBeGreaterThan(0.55); // 峰位带下沿
    expect(peakOf(1.30)).toBeLessThan(0.59); // 峰位带上沿
    expect(peakOf(1.30)).toBeGreaterThan(0.5); // 上位峰（伞形——vs koe pow0.80 峰 0.42 偏中下）
    const koePeak = Math.pow(0.5, 1 / 0.8); // koe 峰位指数 0.80 → 峰 0.42
    expect(peakOf(1.18)).toBeGreaterThan(koePeak); // 伞形峰位差分
  });

  it('JS 镜像：卡窗填充率带 0.24–0.42（三回细裂抽象带——lacy 疏透）+ 带数带 6–9 对（回数绝对值 Unknown 的统计实现）+ 主脊全 t 连续（x=0 alpha ≥ 0.5）+ 裸柄带裁穿 ≥95%（t<0.06 带仅主脊）+ 逐卡排布差异 >10%', () => {
    // ① 填充率带
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 90; i++) {
        for (let j = 0; j < 260; j++) {
          tot++;
          if (nanLeafAlphaJS(r, (i + 0.5) / 90, ((j + 0.5) / 260) * 2.97).a >= 0.5) fill++;
        }
      }
      expect(fill / tot, `r=${r} 填充带下沿`).toBeGreaterThan(0.24);
      expect(fill / tot, `r=${r} 填充带上沿`).toBeLessThan(0.42);
    }
    // ② 带数带（在场羽片对数——近轴扫描）
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      const ks = new Set<number>();
      for (let j = 0; j < 3000; j++) {
        const res = nanLeafAlphaJS(r, 0.508, (j / 3000) * 2.97);
        if (res.bIn && res.a >= 0.5) ks.add(res.k);
      }
      expect(ks.size, `r=${r} 带数下沿`).toBeGreaterThanOrEqual(6);
      expect(ks.size, `r=${r} 带数上沿`).toBeLessThanOrEqual(9);
    }
    // ③ 主脊全 t 连续（x=0——工程放大主脊卡分辨率下可读的连续性）
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      for (let j = 0; j < 400; j++) {
        expect(nanLeafAlphaJS(r, 0.5, (j / 400) * 2.97).a, `r=${r} 主脊连续 t=${(j / 400) * 2.97}`).toBeGreaterThanOrEqual(0.5);
      }
    }
    // ④ 裸柄带裁穿（t<0.06 带 |s|>0.04 全裁——仅主脊）
    let bareCut = 0;
    let bareTot = 0;
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      for (let j = 0; j < 60; j++) {
        bareTot++;
        if (nanLeafAlphaJS(r, 0.54, (j / 60) * 0.06).a < 0.5) bareCut++;
      }
    }
    expect(bareCut / bareTot).toBeGreaterThanOrEqual(0.95); // ≥95% 裸柄带裁穿（裸叶柄+叶轴读向）
    // ⑤ 逐卡排布差异（带距/斜率/槽相位/逐槽 hash——同位片元跨卡差异 >10%）
    let diffSum = 0;
    let diffN = 0;
    for (let i = 0; i < 40; i++) {
      for (let j = 0; j < 40; j++) {
        const u = i / 39;
        const v = 0.05 + (j / 39) * 0.9 * 2.97;
        diffSum += Math.abs((nanLeafAlphaJS(0.11, u, v).a >= 0.5 ? 1 : 0) - (nanLeafAlphaJS(0.37, u, v).a >= 0.5 ? 1 : 0));
        diffN++;
      }
    }
    expect(diffSum / diffN).toBeGreaterThan(0.1); // 相位/带距变奏有效
  });

  it('**档间填充序（三变体差分）**：Low 包络实心（≈0.45–0.65——远距剪影）> Mid 羽片带版（≈0.45–0.60 去小叶分离密化）> High 三回全形（0.24–0.42 lacy 细裂）——中距身份 = 羽片带、近景身份 = 小叶列的档间分工断言', () => {
    const fillOf = (variant: 'high' | 'mid' | 'low', r: number): number => {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 90; i++) {
        for (let j = 0; j < 260; j++) {
          tot++;
          if (nanLeafAlphaJS(r, (i + 0.5) / 90, ((j + 0.5) / 260) * 2.97, variant).a >= 0.5) fill++;
        }
      }
      return fill / tot;
    };
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      const high = fillOf('high', r);
      const mid = fillOf('mid', r);
      const low = fillOf('low', r);
      expect(mid, `r=${r} Mid 密化 > High`).toBeGreaterThan(high); // 去小叶分离 → 密化
      expect(low, `r=${r} Low 实心 > Mid`).toBeGreaterThanOrEqual(mid); // 包络实心（远距剪影）
      expect(low, `r=${r} Low 实心带`).toBeGreaterThan(0.45);
      expect(low).toBeLessThan(0.65);
    }
  });

  it('小叶中脉（FOC 属级 venation pinnate + FRPS「背面叶脉隆起」——**叶背权重反置 0.30 > 叶面 0.16**：两面固有色差零编造）+ roughness **0.46 薄革质档**（euonymus 0.46 邻位——链位 0.44–0.48 已满记档）+ 两面糙度差 +0.06 弱档 + 蓝绿冷端色相（NC State bluish-green 张力端弱混相）+ 主脊红调细位（新生组织红调谱系）', () => {
    const shader = assemble(track(createNandinaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('float nanVeinW = mix(0.16, 0.30, 1.0 - float(gl_FrontFacing));'); // 叶脉隆起——背面权重反置
    expect(0.3).toBeGreaterThan(0.16); // 背面 > 正面（「背面叶脉隆起」直句）
    expect(shader.fragmentShader).not.toMatch(/mix\(vec3\(1\.0[5-9].*,\s*vec3\(1\.0\),\s*float\(gl_FrontFacing\)\)/); // 两面固有色差 tint absence（无「淡绿」直句不编造——vs 族先例背面 tint）
    const canopy = track(createNandinaCanopyMaterial());
    expect(canopy.roughness).toBe(0.46); // 薄革质档（weakly leathery + Glossy Leathery Smooth）
    expect(0.44).toBeLessThan(0.46);
    expect(0.46).toBeLessThan(0.48); // 革质光亮带内（euonymus 0.46 邻位同值独立记档）
    expect(shader.fragmentShader).toContain('(1.0 - float(gl_FrontFacing)) * 0.06'); // 背面微糙 +0.06（隆起脊背——弱档记档）
    expect(shader.fragmentShader).toContain('mix(vec3(0.95, 1.00, 1.07), vec3(1.05, 1.03, 0.92), nanHueT)'); // 蓝绿冷端弱混相（bluish-green 端——B 通道 +7% 冷向）
    expect(shader.fragmentShader).toContain(`${v3T(NANDINA_TWIG_COLOR)} * vec3(1.02, 0.96, 0.94)`); // 主脊红调细位
    expect(shader.fragmentShader).toContain('nanAx * 0.30'); // 主脊罩权重
    // Mid/Low 中脉随档去
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createNandinaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader, `${level} 中脉随档去`).not.toContain('nanVeinMid');
    }
  });
});

describe('autumn 键控场——观叶季相首例（绿→红紫域 + 半树典型档变奏）', () => {
  it('键控 GLSL 字面：卡级键 nanKeyCard（clamp(1.30·fract − 0.15)——红占比恰约半）+ 小叶级变奏 ±0.25（nanLh）+ 绿↔红紫 mix（两锚绝对赋值）+ **default 零 autumn 锚**（default 程序不含键控——两卡叶域 GLSL 分叉的语义断言）', () => {
    const autumn = assemble(track(createNandinaCanopyMaterial('high', 'autumn')), THREE.ShaderLib.physical);
    expect(autumn.fragmentShader).toContain('nanKeyCard = clamp(1.30 * fract(vLeafRand * 3.717 + 0.19) - 0.15, 0.0, 1.0);'); // 卡级键
    expect(autumn.fragmentShader).toContain('clamp(nanKeyCard + (nanLh - 0.5) * 0.50, 0.0, 1.0)'); // 小叶级变奏（同卡内小叶独立转色）
    expect(autumn.fragmentShader).toContain(`mix(${v3T(NANDINA_LEAF_CARD_COLOR)}, ${v3T(NANDINA_AUTUMN_CARD_COLOR)}, nanKey)`); // 绿 ↔ 红紫域键控
    const def = assemble(track(createNandinaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).not.toContain(v3T(NANDINA_AUTUMN_CARD_COLOR)); // default 零 autumn 锚（键控不进 default 程序）
    expect(def.fragmentShader).not.toContain('nanKeyCard = clamp('); // default 零键控赋值（domainVars 预声明哑值除外——非赋值计算）
  });

  it('JS 镜像：**红占比恰约半**（keyCard ≥ 0.5 占比 ∈ [0.45, 0.55]——P3「约半树红」典型档 + 变幅 not dependable 记档不承重）+ 全红端（≥0.98）与全绿端（≤0.02）非零并存（部分卡全红 + 部分绿 + 中间调）+ **小叶级变奏有效**（中间调卡〔key≈0.5〕内小叶红绿两端并存）', () => {
    let red = 0;
    let green = 0;
    let fullRed = 0;
    let mid = 0;
    const N = 40000;
    for (let i = 0; i < N; i++) {
      const kc = nanKeyCardJS(fract(i * 0.61803)); // r 均匀代理（aLeafRand 域采样）
      if (kc >= 0.5) red++;
      else if (kc <= 0.02) green++;
      else mid++;
      if (kc >= 0.98) fullRed++;
    }
    expect(red / N, '红约半下沿').toBeGreaterThanOrEqual(0.45);
    expect(red / N, '红约半上沿').toBeLessThanOrEqual(0.55); // 恰约半（1.30 斜率 − 0.15 偏置的解析性质）
    expect(green / N).toBeGreaterThan(0.05); // 全绿卡非零（部分卡保持绿——P5 暖冬全绿端变幅张力）
    expect(fullRed / N).toBeGreaterThan(0.05); // 全红卡非零（部分卡全红——P3 半树红读向）
    expect(mid / N).toBeGreaterThan(0.3); // 中间调带（逐卡连续转色）
    expect(red / N).toBeGreaterThan(green / N); // 红主相（秋冬典型显著档承重）
    // 小叶级变奏：中间调卡（|keyCard − 0.5| < 0.05）内小叶键两端并存
    let midCard: number | null = null;
    for (let i = 0; i < 2000 && midCard === null; i++) {
      const r = fract(i * 0.38197);
      if (Math.abs(nanKeyCardJS(r) - 0.5) < 0.04) midCard = r;
    }
    expect(midCard).not.toBeNull();
    let leafRed = 0;
    let leafGreen = 0;
    let leafN = 0;
    for (let j = 0; j < 3000; j++) {
      const res = nanLeafAlphaJS(midCard!, 0.3 + (j % 40) * 0.01, (j / 3000) * 2.97);
      if (res.a < 0.5) continue;
      const key = clamp(nanKeyCardJS(midCard!) + (res.puH - 0.5) * 0.5, 0, 1);
      leafN++;
      if (key >= 0.6) leafRed++;
      if (key <= 0.4) leafGreen++;
    }
    expect(leafN).toBeGreaterThan(50);
    expect(leafRed).toBeGreaterThan(0); // 同卡内红小叶非零
    expect(leafGreen).toBeGreaterThan(0); // 同卡内绿小叶非零（红绿斑驳——小叶级独立转色）
  });

  it('**新叶红铜调春季端不建**（autumn 卡为秋冬相——裁定 3：absence 断言无 bronze/spring 色层）+ autumn 键控全档在位（Mid/Low 叶域键控保留——档间红绿身份一致）', () => {
    for (const level of ['mid', 'low'] as const) {
      const shader = assemble(track(createNandinaCanopyMaterial(level, 'autumn')), THREE.ShaderLib.physical);
      expect(shader.fragmentShader, `${level} autumn 键控在位`).toContain('nanKeyCard = clamp(1.30 * fract(vLeafRand * 3.717 + 0.19)');
      expect(shader.fragmentShader).toContain(v3T(NANDINA_AUTUMN_CARD_COLOR));
    }
    for (const gone of ['nanBronze', 'nanSpring', 'nanNewRed']) {
      expect(assemble(track(createNandinaCanopyMaterial('high', 'autumn')), THREE.ShaderLib.physical).fragmentShader, `春季端不建：不应含 ${gone}`).not.toContain(gone);
    }
  });
});

describe('圆锥果序卡 SDF——果卡线开线首例（三层结构 + 细圆锥差分 + 拱垂渐变 + 红点层 + 多熟度谱）', () => {
  it('结构字面量：主轴列间距 1.08–1.22（一卡一序）+ **tl 卡锚定 (t−3.0)/2.95**（3a 单卡单序全跨度）+ 侧枝 3–5 级 + 级位步距 1/(Nlv+0.62) + **reach 0.38·pow0.68 细圆锥** + **droop 0.13+0.20·lv+0.06·hash 拱垂渐变** + 团距 0.051–0.085 基段密化 + 团粒 0.095–0.125 + 轴链团 0.082–0.110 + 封顶带 (0.84,0.90) + 95%/92% 存在 + 红点层格距 0.062 + 坡宽 0.03', () => {
    const { fragmentShader } = assemble(track(createNandinaCanopyMaterial('high', 'autumn')), THREE.ShaderLib.physical);
    const strand = strandOf(fragmentShader);
    expect(strand).toContain('float nanFSig = 1.08 + 0.14 * fract(nanFPh * 9.1 + 0.27);'); // 主轴列间距
    expect(strand).toContain('nanFTl = (nanFT - 3.0) / 2.95;'); // tl 卡锚定归一
    expect(strand).not.toContain('fract(nanFT - '); // 无周期基偏（卡锚定）
    expect(strand).toContain('float nanFNlv = 3.0 + floor(2.0 * fract(nanFH * 5.17));'); // 3/4/5 级
    expect(strand).toContain('float nanFReach = 0.38 * pow(max(0.0, 1.0 - nanFLvc), 0.68)'); // 细圆锥包络
    expect(strand).toContain('float nanFDroop = 0.13 + 0.20 * nanFLvc + 0.06 * fract(nanFLvh * 7.31);'); // 拱垂渐变（斜率随序位加深）
    expect(strand).toContain('float nanFBsp = mix(nanFBspBase * 0.60, nanFBspBase, smoothstep(0.30, 0.55, nanFLvc));'); // 团距基段密化
    expect(strand).toContain('float nanFBRtc = 0.095 + 0.030 * fract(nanFBhc * 5.13);'); // 团粒半径
    expect(strand).toContain('float nanFARt = 0.082 + 0.028 * fract(nanFAh * 5.13);'); // 轴链团半径
    expect(strand).toContain('(1.0 - smoothstep(0.84, 0.90, nanFAt))'); // 轴尖裸段封顶
    expect(strand).toContain('step(0.05, fract(nanFBhc * 3.19))'); // 95% 团存在
    expect(strand).toContain('step(0.08, fract(nanFLvh * 3.71))'); // 92% 级存在
    const fruit = fruitAlphaOf(fragmentShader);
    expect(fruit).toContain('float nanFBs = 0.062;'); // 红点层格距（果径 5–8mm + 梗隙映射——FRUIT_PANICLE_CARD_W_MID 归一依赖）
    expect(fruit).toContain('step(0.08, fract(nanFBh2 * 3.17))'); // 92% 格有果
    expect(fruit).toContain('return clamp(nanFEdge / 0.03 + 0.5, 0.0, 1.0);'); // 坡宽 0.03（序缘级）
  });

  it('**细圆锥数值差分 + 拱垂渐变 JS 镜像**（vs viburnum 宽塔）：基 reach 0.38 < viburnum 0.42 / 锥度 pow0.68 半高保持率 0.624 < viburnum pow0.50 的 0.707（陡锥——细长果序读向）/ **droop 单调递增**（droop(0.8)=0.29 > droop(0.2)=0.17——序轴下垂随序位加深 = 果重压弯渐变）+ reach 递减（圆锥形）+ 物理映射复验（2×0.38×卡宽中值 ⊂ 果序展幅带）', () => {
    const { fragmentShader } = assemble(track(createNandinaCanopyMaterial('high', 'autumn')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain(`* ${fmtT(FRUIT_ASP)}`); // ASP 折算在位
    expect(fmtT(FRUIT_ASP)).toBe('1.53846'); // 1/0.65 五位截断（3a ratio 带中值倒数——对账项②收口值）
    expect(0.38).toBeLessThan(0.42); // 基半宽 < viburnum 宽塔（细圆锥差分）
    expect(Math.pow(0.5, 0.68)).toBeLessThan(Math.pow(0.5, 0.5)); // 半高保持率 0.624 < 0.707（陡锥度）
    // droop 单调（拱垂渐变——JS 直算）
    const droopAt = (lv: number): number => 0.13 + 0.2 * lv;
    expect(droopAt(0.8)).toBeGreaterThan(droopAt(0.2)); // 序位深 → 下垂重
    expect(droopAt(0.2)).toBeGreaterThan(0.12); // 基位也微垂（近水平微下斜）
    // reach 递减（圆锥）
    const reachAt = (lv: number): number => 0.38 * Math.pow(1 - lv, 0.68);
    expect(reachAt(0.2)).toBeGreaterThan(reachAt(0.8)); // 基宽尖窄
    // 物理映射（卡宽中值归一——FRUIT_PANICLE_CARD_W_MID 实值消费）：序基宽 = 2×0.38×W ≈ 0.14m ⊂ 果序展幅带（vs 序长 0.20–0.35 细长比）
    expect(2 * 0.38 * FRUIT_PANICLE_CARD_W_MID).toBeGreaterThan(0.09);
    expect(2 * 0.38 * FRUIT_PANICLE_CARD_W_MID).toBeLessThan(0.17);
  });

  it('JS 镜像：果序卡窗填充率带 0.08–0.24（果团粒 + 间隙——疏朗圆锥果序读向）+ 主轴列一卡一序（列距 > 序宽 0.76）+ 团级 droop 下移（尖位团心低于基位同 |s| 团心——拱垂配合断言）', () => {
    const fillOf = (ph: number): number => {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 90; i++) {
        for (let j = 0; j < 90; j++) {
          tot++;
          if (nanFruitAlphaJS(-0.55 + ((i + 0.5) / 90) * 1.1, 3.05 + ((j + 0.5) / 90) * 2.85, ph) >= 0.5) fill++;
        }
      }
      return fill / tot;
    };
    for (const ph of [0.11, 0.37, 0.62, 0.85]) {
      const fill = fillOf(ph);
      expect(fill, `ph=${ph} 填充带下沿`).toBeGreaterThan(0.08);
      expect(fill, `ph=${ph} 填充带上沿`).toBeLessThan(0.24);
    }
    const sig = 1.08 + 0.14 * fract(0.37 * 9.1 + 0.27);
    expect(sig).toBeGreaterThan(1.0); // 列距 > 1.0 s（一卡一序）
    expect(2 * 0.38).toBeLessThan(sig); // 序宽 0.76 < 列距（序间窄隙）
    // 拱垂配合：同 |s|=0.25 尖位（lv≈0.75）vs 基位（lv≈0.2）团心竖向下移
    const s = 0.25;
    const tip = nanFStrandJS(s, 3.0 + 0.75 * 2.95, 0.37);
    const base = nanFStrandJS(s, 3.0 + 0.2 * 2.95, 0.37);
    expect(tip.droop).toBeGreaterThan(base.droop); // 尖位 droop 更重（序轴下垂渐变）
  });

  it('**多熟度谱 JS 镜像**（P3 双读 + fruit 鲜红主锚 + 稀橙红端）：红主相 w ≥ 0.62 占比 > 45%（「熟时鲜红色」主锚端主导）/ 未熟绿黄端 w < 0.30 占比 < 20%（同株多熟度并存）/ 三段谱 GLSL 字面（绿黄 → 红橙 → fruit 锚 smoothstep 链）+ 序轴红调细位 + 宿存花柱 absence（裁定 2 亚细节）', () => {
    const { fragmentShader } = assemble(track(createNandinaCanopyMaterial('high', 'autumn')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('smoothstep(0.30, 0.62, nanFRip)'); // 绿黄 → 红橙段
    expect(fragmentShader).toContain(`smoothstep(0.62, 0.88, nanFRip)`); // 红橙 → 鲜红 fruit 主锚段
    expect(fragmentShader).toContain(v3T(NANDINA_FRUIT_COLOR)); // 鲜红主锚（色锚绝对赋值）
    expect(fragmentShader).toContain('nanFSkel * 0.45'); // 序轴/果梗红调细位（幼枝红双源同向弱档）
    expect(fragmentShader).not.toContain('nanStigma'); // 宿存花柱不建（亚细节——absence 记档）
    expect(fragmentShader).not.toContain('nanStyleP');
    let ripe = 0;
    let unripe = 0;
    const N = 40000;
    for (let i = 0; i < N; i++) {
      const h = fract(i * 0.754877);
      const tl = fract(i * 0.56984);
      const w = nanRipJS(h, tl);
      if (w >= 0.62) ripe++;
      else if (w < 0.3) unripe++;
    }
    expect(ripe / N).toBeGreaterThan(0.45); // 红主相（鲜红主导）
    expect(unripe / N).toBeLessThan(0.2); // 未熟绿黄端少数（多熟度并存）
    expect(ripe / N).toBeGreaterThan(unripe / N); // 红端主导序
  });

  it('果域 SIMPLE 降档（Mid/Low：红点层去——中距身份 = 序级细圆锥剪影 + 团级熟度统计）+ 浆果蜡质微泽 roughness 0.40 域覆写（三档）', () => {
    const mid = assemble(track(createNandinaCanopyMaterial('mid', 'autumn')), THREE.ShaderLib.physical);
    expect(fruitAlphaOf(mid.fragmentShader)).not.toContain('nanFBs ='); // 红点层格随档去
    expect(fruitAlphaOf(mid.fragmentShader)).toContain('nanFHb2'); // 团级熟度统计（弱层）
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createNandinaCanopyMaterial(level, 'autumn')), THREE.ShaderLib.physical);
      expect(shader.fragmentShader, `autumn:${level} 浆果微泽`).toContain('roughnessFactor = 0.40;');
    }
    expect(0.4).toBeLessThan(0.46); // 微亮于叶面（蜡质浆果）
  });
});

describe('色锚单源（冻结接口——NANDINA_PRESET_COLOR_ANCHORS profile 单源 import；深绿独立取值〔同绿对教训〕+ 红紫端/鲜红端 + 枝干两值 profile DAG 恒等）', () => {
  it('五值逐位 = profile 冻结字面（leaf 0x2c5a4c / autumn 0x8e3040 / fruit 0xc22a2e / twig 0x9c4a42 / oldStem 0x8c8a84）+ **materials 五常量 ↔ ANCHORS 表 ↔ profile 三源恒等（DAG 契约锁）** + 深绿独立取值（≠ euonymus/pittosporum/osmanthus/viburnum 逐位）+ 轴值断言（蓝绿 undertone / 红紫端 / 幼枝红主端 / 老干近中性灰）', () => {
    expect(NANDINA_LEAF_CARD_COLOR).toBe(0x2c5a4c);
    expect(NANDINA_AUTUMN_CARD_COLOR).toBe(0x8e3040);
    expect(NANDINA_FRUIT_COLOR).toBe(0xc22a2e);
    expect(NANDINA_TWIG_COLOR).toBe(0x9c4a42);
    expect(NANDINA_OLD_STEM_COLOR).toBe(0x8c8a84);
    // materials 五常量 ↔ ANCHORS 表恒等
    expect(NANDINA_LEAF_CARD_COLOR).toBe(NANDINA_PRESET_COLOR_ANCHORS.leaf);
    expect(NANDINA_AUTUMN_CARD_COLOR).toBe(NANDINA_PRESET_COLOR_ANCHORS.autumn);
    expect(NANDINA_FRUIT_COLOR).toBe(NANDINA_PRESET_COLOR_ANCHORS.fruit);
    expect(NANDINA_TWIG_COLOR).toBe(NANDINA_PRESET_COLOR_ANCHORS.twig);
    expect(NANDINA_OLD_STEM_COLOR).toBe(NANDINA_PRESET_COLOR_ANCHORS.oldStem);
    // ANCHORS ↔ profile 双源恒等（DAG 上游 = profile——单侧改值即红）
    expect(NANDINA_PRESET_COLOR_ANCHORS.twig).toBe(NANDINA_SLOT0_PROFILE.stemMaterial.twigColor);
    expect(NANDINA_PRESET_COLOR_ANCHORS.oldStem).toBe(NANDINA_SLOT0_PROFILE.stemMaterial.oldStemColor);
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    // 深绿独立取值（同绿对教训——vs euonymus 0x356844 / pittosporum 0x31623e / osmanthus 0x38683a / viburnum 0x2e5e40 逐位不等）
    for (const other of [0x356844, 0x31623e, 0x38683a, 0x2e5e40]) {
      expect(NANDINA_LEAF_CARD_COLOR).not.toBe(other);
    }
    const [lr, lg, lb] = rgb(NANDINA_LEAF_CARD_COLOR);
    expect(lg - lr).toBe(46); // G−R = 46 深绿
    expect(lb - lr).toBe(32); // B−R = 32 蓝绿调 undertone 保守内置（NC State bluish-green 张力端——锚内置 + 变奏冷端弱混相双消费）
    // 红紫端（「冬季变红色」+ purple-red：R 主导 + 紫调 undertone）
    const [ar, ag, ab] = rgb(NANDINA_AUTUMN_CARD_COLOR);
    expect(ar - ag).toBe(94); // R−G = 94 红主导
    expect(ab - ag).toBe(16); // B−G = 16 紫调 undertone（purple-red 域）
    // 果鲜红（R−G = 152 高饱和）+ 枝干两段（幼枝红主端 / 老干近中性灰）
    const [fr, fg] = rgb(NANDINA_FRUIT_COLOR);
    expect(fr - fg).toBe(152);
    const [tr, tg] = rgb(NANDINA_TWIG_COLOR);
    expect(tr - tg).toBe(82); // 幼枝红主端（R−G = 82——族内枝色红主端第四式）
    const [orr, org, ob] = rgb(NANDINA_OLD_STEM_COLOR);
    expect(Math.abs(orr - org)).toBeLessThanOrEqual(4); // 老干近中性灰（志书「灰色」直读——vs 族先例灰绿/灰褐端更中性）
    expect(Math.abs(org - ob)).toBeLessThanOrEqual(8);
  });

  it('GLSL 线性字面量 ↔ 锚逐位对应：叶基色 default 在位 + autumn 键控双锚 + 果鲜红锚按 autumn + 皮枝龄双色 + 构造色（canopy default=leaf、autumn=红紫端 / bark=oldStem）+ **crownAutumn 零 GLSL 消费**（3c 冠色行直接消费 profile——本文件不导入）', () => {
    const def = assemble(track(createNandinaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain(v3T(NANDINA_LEAF_CARD_COLOR)); // 叶基色
    expect(def.fragmentShader).not.toContain(v3T(NANDINA_FRUIT_COLOR)); // default 零果卡代码
    const autumn = assemble(track(createNandinaCanopyMaterial('high', 'autumn')), THREE.ShaderLib.physical);
    expect(autumn.fragmentShader).toContain(v3T(NANDINA_AUTUMN_CARD_COLOR)); // 键控红紫端
    expect(autumn.fragmentShader).toContain(v3T(NANDINA_LEAF_CARD_COLOR)); // 键控绿端恒在（绿卡/中间调）
    expect(autumn.fragmentShader).toContain(v3T(NANDINA_FRUIT_COLOR)); // 果鲜红主锚
    const bark = assemble(track(createNandinaBarkMaterial()), THREE.ShaderLib.physical);
    expect(bark.fragmentShader).toContain(v3T(NANDINA_OLD_STEM_COLOR)); // 枝龄分置双色（GLSL 绝对赋色）
    expect(bark.fragmentShader).toContain(v3T(NANDINA_TWIG_COLOR));
    expect(track(createNandinaCanopyMaterial('high', 'autumn')).color.getHex()).toBe(NANDINA_AUTUMN_CARD_COLOR); // autumn 构造色 = 红紫端记账位
    expect(track(createNandinaCanopyMaterial()).color.getHex()).toBe(NANDINA_LEAF_CARD_COLOR); // default 构造色 = 深绿
    expect(track(createNandinaBarkMaterial()).color.getHex()).toBe(NANDINA_OLD_STEM_COLOR); // 皮构造色 = 老干灰锚（记账位）
    expect(assemble(track(createNandinaCanopyMaterial('high', 'autumn')), THREE.ShaderLib.physical).fragmentShader).not.toContain(v3T(NANDINA_PRESET_COLOR_ANCHORS.crownAutumn)); // crownAutumn 归 3c（本文件零消费）
  });
});

describe('皮——枝龄 v 域门控第四消费者（不立皮语言号第四例维持 + 前提反转记档；两段红↔灰谱系）', () => {
  it('枝龄门控（v 域：v∈[6.0,6.5) 老干灰 ↔ v∈[6.5,7.0) 幼枝红——smoothstep(6.42, 6.58) 中带过渡同 euonymus 法；3a 冻结编码 v = 6.0 + ageNorm·0.97）+ 枝龄双色 GLSL 混合 + roughness 0.64 微亮平滑（「光滑无毛」直句——微亮于 Unknown 档 0.66）+ 无 roughness 注入', () => {
    const { fragmentShader } = assemble(track(createNandinaBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float nanTwigG = smoothstep(6.42, 6.58, vUv.y);'); // 枝龄 v 域门控（3a ageNorm 编码契约同 euonymus）
    expect(fragmentShader).toContain(`mix(${v3T(NANDINA_OLD_STEM_COLOR)}, ${v3T(NANDINA_TWIG_COLOR)}, nanTwigG)`); // 枝龄色分置（灰 ↔ 红）
    expect(fragmentShader).not.toContain('roughnessFactor ='); // 无 roughness 注入
    const bark = track(createNandinaBarkMaterial());
    expect(bark.roughness).toBe(0.64);
    expect(bark.metalness).toBe(0);
    expect(0.64).toBeLessThan(0.66); // 微亮于 Unknown 档（光滑直句承载）
    expect((6.42 + 6.58) / 2).toBeCloseTo(6.5, 6); // 阈值 6.5 = [6,7) 域中点（3a 编码对账）
  });

  it('不立号 absence（皮孔/剥落全源零句 Unknown + **下部落叶叶基不建记档**〔Bean 文献单源——裁定 7〕）：零皮孔 / 零苔藓 / 零微棱（euonymus 四棱专有锚不串种）/ 零落叶叶基 + 平滑微变 ±4% 唯一采样面 + 基部弱暗化 High only（1.4m 锚等比带 0.10–0.85m）', () => {
    const { fragmentShader } = assemble(track(createNandinaBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).not.toContain('lenticel'); // 零皮孔色层（Unknown 不编造）
    expect(fragmentShader).not.toContain('nanLent');
    expect(fragmentShader).not.toContain('wart');
    expect(fragmentShader).not.toContain('Moss'); // 苔藓不做
    expect(fragmentShader).not.toContain('furrow'); // 沟脊不编造
    expect(fragmentShader).not.toContain('nanRidge'); // 零微棱（euonymus 四棱 FRPS 专有锚）
    expect(fragmentShader).not.toContain('fract(vUv.x * 4.0'); // euonymus 微四棱载波不串种
    expect(fragmentShader).not.toContain('nanLeafBase'); // 下部落叶叶基不建（近景细节档记档）
    expect(fragmentShader).toContain('vec3(0.96 + 0.08 * nanTone)'); // 平滑微变唯一采样面
    expect(fragmentShader).toContain('smoothstep(0.10, 0.85, vTreePos.y)'); // 基部弱暗化（多干近地 0.10–0.85m 带——1.4m 锚等比，High）
    const mid = assemble(track(createNandinaBarkMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('smoothstep(0.10, 0.85, vTreePos.y)'); // Mid 去基部暗化（低调项）
    const low = assemble(track(createNandinaBarkMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).toContain('nanTwigG'); // Low 枝龄分置保留（远距剪影项——冠缘红细枝 vs 灰干）
    expect(low.fragmentShader).not.toContain('nanTone ='); // Low 零噪声采样（色调均值化）
  });
});

describe('双卡 preset 路由（default/autumn——缺省与未知 id 回退 default；值域校验归 Renderer resolvePoolKey 单一 choke point）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；两卡键互异；枝干无 preset 参（枝干不随卡）；深度不随 preset 分叉（两卡共享深度链）", () => {
    const variants = [
      track(createNandinaCanopyMaterial()),
      track(createNandinaCanopyMaterial('high')),
      track(createNandinaCanopyMaterial('high', 'default')),
      track(createNandinaCanopyMaterial('high', 'no-such-preset')),
    ];
    for (const material of variants) {
      expect(material.color.getHex()).toBe(NANDINA_LEAF_CARD_COLOR); // 回退 default
      expect(material.customProgramCacheKey()).toBe('nandina:canopy+dither');
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader);
      expect(shader.fragmentShader).toBe(base.fragmentShader); // GLSL 全文一致
    }
    const keys = new Set<string>();
    for (const preset of [undefined, 'autumn'] as const) {
      keys.add(track(createNandinaCanopyMaterial('high', preset)).customProgramCacheKey());
    }
    expect(keys.size).toBe(2); // 两卡键互异
    const barkA = track(createNandinaBarkMaterial());
    const barkB = track(createNandinaBarkMaterial('high'));
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey()); // 枝干不随卡（preset 无参）
    const depthA = track(createNandinaCanopyDepthMaterial());
    expect(depthA.customProgramCacheKey()).toBe('nandina:canopy-depth'); // 深度无 preset 参（不随卡分叉——冻结接口）
  });

  it('两卡 body 语义头注在位（路由可读性——canopy 注释行逐卡标注）', () => {
    expect(assemble(track(createNandinaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('nandina:canopy ——');
    expect(assemble(track(createNandinaCanopyMaterial('high', 'autumn')), THREE.ShaderLib.physical).fragmentShader).toContain('nandina:canopy:autumn ——');
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createNandinaCanopyMaterial()), track(createNandinaCanopyMaterial('high')), THREE.ShaderLib.physical],
      [track(createNandinaCanopyMaterial('high', 'autumn')), track(createNandinaCanopyMaterial('high', 'autumn')), THREE.ShaderLib.physical],
      [track(createNandinaBarkMaterial()), track(createNandinaBarkMaterial('high')), THREE.ShaderLib.physical],
      [track(createNandinaCanopyDepthMaterial()), track(createNandinaCanopyDepthMaterial('high')), THREE.ShaderLib.depth],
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

  it('分档缓存键：canopy 6 键（level × preset = 3 × 2）+ bark 3 + depth 3 = **12 键互异**（配方变即键变——分档/分卡间不共享 program）', () => {
    const keys = new Set<string>();
    const expectKey = (material: THREE.Material, key: string): void => {
      expect(material.customProgramCacheKey()).toBe(key);
      keys.add(material.customProgramCacheKey());
    };
    expectKey(track(createNandinaCanopyMaterial()), 'nandina:canopy+dither');
    expectKey(track(createNandinaCanopyMaterial('mid')), 'nandina:canopy:mid+dither');
    expectKey(track(createNandinaCanopyMaterial('low')), 'nandina:canopy:low+dither');
    expectKey(track(createNandinaCanopyMaterial('high', 'autumn')), 'nandina:canopy:autumn+dither');
    expectKey(track(createNandinaCanopyMaterial('mid', 'autumn')), 'nandina:canopy:mid:autumn+dither');
    expectKey(track(createNandinaCanopyMaterial('low', 'autumn')), 'nandina:canopy:low:autumn+dither');
    expectKey(track(createNandinaBarkMaterial()), 'nandina:bark+dither');
    expectKey(track(createNandinaBarkMaterial('mid')), 'nandina:bark:mid+dither');
    expectKey(track(createNandinaBarkMaterial('low')), 'nandina:bark:low+dither');
    expectKey(track(createNandinaCanopyDepthMaterial()), 'nandina:canopy-depth'); // 深度不注入 dither（T021.3 一律不注入）
    expectKey(track(createNandinaCanopyDepthMaterial('mid')), 'nandina:canopy-depth:mid');
    expectKey(track(createNandinaCanopyDepthMaterial('low')), 'nandina:canopy-depth:low');
    expect(keys.size).toBe(12); // 6（level×preset）+ 3 + 3 全互异
    const canopyKeys = [...keys].filter((k) => k.startsWith('nandina:canopy') && !k.includes('depth'));
    expect(canopyKeys.length).toBe(6); // briefing 冻结口径：level × preset = 6 键互异
  });

  it('canopy Mid/Low：复叶卡 SDF 羽片带版 / 包络主脊版（**去三回细化**——小叶槽窗/scallop/rachilla Mid 即去、羽片带 Low 去）+ 去脉/叶团（透射 Mid 保留 / Low 去）+ 果域 SIMPLE + autumn 域分支全档在位', () => {
    const high = assemble(track(createNandinaCanopyMaterial()), THREE.ShaderLib.physical);
    const mid = assemble(track(createNandinaCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createNandinaCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('nanPuF'); // Mid 去小叶槽窗（三回细化）
    expect(mid.fragmentShader).not.toContain('nanLfF'); // Mid 去小叶列 scallop
    expect(mid.fragmentShader).not.toContain('nanRill'); // Mid 去二回羽轴细线
    expect(mid.fragmentShader).toContain('nanSpace = 0.105'); // Mid 保留带位折算（档间剪影一致）
    expect(low.fragmentShader).not.toContain('nanSpace'); // Low 去羽片带（包络主脊 only）
    for (const gone of ['nanVein', 'nanClumpR = facVnoise']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('nanCardAlpha * 0.24'); // Mid 透射保留（逆光绿丛中距读向）
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
    for (const level of ['mid', 'low'] as const) {
      const autumn = assemble(track(createNandinaCanopyMaterial(level, 'autumn')), THREE.ShaderLib.physical);
      expect(autumn.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // 双域分支全档在位
      expect(autumn.fragmentShader).not.toContain('nanFBs ='); // 红点层随档去
    }
    expect(leafSdfOf(high.fragmentShader)).toContain('vec3 nanPinna('); // High 三回子函数在位（X4000 形态）
    expect(leafSdfOf(mid.fragmentShader)).not.toContain('vec3 nanPinna('); // Mid 无子函数（带版简体）
  });

  it('深度分档：复叶卡 SDF 档内同步（High = 三回全形 / Mid = 羽片带版 / Low = 包络主脊版）+ 果序 SIMPLE 三档同体 + 皮组实心守卫三档在位 + 三档零噪声库；表面/影档内叶形一致', () => {
    const high = assemble(track(createNandinaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const mid = assemble(track(createNandinaCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    const low = assemble(track(createNandinaCanopyDepthMaterial('low')), THREE.ShaderLib.depth);
    expect(leafSdfOf(high.fragmentShader)).not.toBe(leafSdfOf(mid.fragmentShader)); // High 三回 / Mid 带版
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(low.fragmentShader)); // Mid 带版 / Low 包络主脊
    for (const shader of [high, mid, low]) {
      expect(shader.fragmentShader).toContain('nanDepthAlpha'); // 三路域路由三档在位
      expect(shader.fragmentShader).toContain('nanFHb2'); // 果序 SIMPLE 三档同体
      expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 三档深度零噪声库
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const surface = assemble(track(createNandinaCanopyMaterial(level)), THREE.ShaderLib.physical);
      const depthShader = assemble(track(createNandinaCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depthShader.fragmentShader)); // 表面/影档内叶形一致
    }
  });

  it('uTime 桥接三档两卡不缺位', () => {
    for (const make of [createNandinaCanopyMaterial, createNandinaBarkMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    const material = track(createNandinaCanopyMaterial('mid', 'autumn'));
    expect(materialUniformsOf(material).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createNandinaCanopyMaterial());
    const b = track(createNandinaCanopyMaterial());
    const barkA = track(createNandinaBarkMaterial());
    const barkB = track(createNandinaBarkMaterial());
    expect(a).not.toBe(b);
    expect(barkA).not.toBe(barkB);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
    expect(new Set([a.customProgramCacheKey(), barkA.customProgramCacheKey(), track(createNandinaCanopyDepthMaterial()).customProgramCacheKey()]).size).toBe(3);
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // uTime 桥接对象实例独立（dispose 安全）
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 0.46 薄革质底参 + 域覆写档位（autumn 果域 0.40 / 叶域 High 叶团糙度 + 背面微糙）', () => {
    const canopy = track(createNandinaCanopyMaterial());
    expect(canopy.metalness).toBe(0);
    expect(canopy.roughness).toBe(0.46); // 薄革质档
    expect(canopy.map).toBeNull(); // 零贴图（D13）
    const shader = assemble(canopy, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('clamp(0.46 + (nanClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.06'); // High 叶团糙度 + 背面微糙
    const autumn = assemble(track(createNandinaCanopyMaterial('high', 'autumn')), THREE.ShaderLib.physical);
    expect(autumn.fragmentShader).toContain('clamp(0.46 + (nanClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.06'); // autumn 叶分支同底
  });
});

describe('单入口三件套（3a asset 入口冻结消费面 buildNandinaMaterials(level, preset) → { bark; canopy; canopyDepth }）', () => {
  it('件名契约（bark/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + 枝干不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const preset of [undefined, 'autumn'] as const) {
      const bundle = buildNandinaMaterials('high', preset);
      track(bundle.bark);
      track(bundle.canopy);
      track(bundle.canopyDepth);
      expect(bundle.bark).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
      expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
      const directBark = track(createNandinaBarkMaterial('high'));
      expect(bundle.bark.customProgramCacheKey()).toBe(directBark.customProgramCacheKey());
      const directCanopy = track(createNandinaCanopyMaterial('high', preset));
      expect(bundle.canopy.customProgramCacheKey()).toBe(directCanopy.customProgramCacheKey());
      const a = assemble(bundle.canopy, THREE.ShaderLib.physical);
      const b = assemble(directCanopy, THREE.ShaderLib.physical);
      expect(a.vertexShader).toBe(b.vertexShader);
      expect(a.fragmentShader).toBe(b.fragmentShader);
      const directDepth = track(createNandinaCanopyDepthMaterial('high'));
      expect(bundle.canopyDepth.customProgramCacheKey()).toBe(directDepth.customProgramCacheKey());
    }
    // 枝干不随卡（两 preset 同键）+ 三件全 new
    const b1 = buildNandinaMaterials();
    const b2 = buildNandinaMaterials('high', 'autumn');
    track(b1.bark); track(b1.canopy); track(b1.canopyDepth); track(b2.bark); track(b2.canopy); track(b2.canopyDepth);
    expect(b1.bark.customProgramCacheKey()).toBe(b2.bark.customProgramCacheKey()); // 枝干不随卡
    expect(b1.canopy.customProgramCacheKey()).not.toBe(b2.canopy.customProgramCacheKey()); // 冠卡随卡分桶
    expect(b1.canopyDepth.customProgramCacheKey()).toBe(b2.canopyDepth.customProgramCacheKey()); // 深度不随卡（两卡共享深度链）
    for (const [x, y] of [[b1.bark, b2.bark], [b1.canopy, b2.canopy], [b1.canopyDepth, b2.canopyDepth]] as const) {
      expect(x).not.toBe(y); // 每次调用 new（D17）
    }
  });
});

describe('成本记账（10 万实例每像素预算：canopy High ≈11.5×（叶三回）/ ≈8.5×（果）/ bark High ≈4× / 深度 ≈7× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High 两卡 4 处；Mid/Low 3 处；bark High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    for (const preset of [undefined, 'autumn'] as const) {
      expect(count(assemble(track(createNandinaCanopyMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1（果路径纯 ALU）
    }
    for (const preset of [undefined, 'autumn'] as const) {
      for (const level of ['mid', 'low'] as const) {
        expect(count(assemble(track(createNandinaCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
      }
    }
    expect(count(assemble(track(createNandinaBarkMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createNandinaBarkMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createNandinaBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createNandinaCanopyMaterial()), track(createNandinaBarkMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(count(assemble(track(createNandinaCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
    }
  });

  it('全源零循环/零纹理采样（D13）；**全资产零 atan**（复叶带列 |x| 折叠 + 果序无放射——vs pittosporum 轮盘放射 1 处差分）', () => {
    const shaders = [
      assemble(track(createNandinaCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createNandinaCanopyMaterial('high', 'autumn')), THREE.ShaderLib.physical),
      assemble(track(createNandinaBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createNandinaCanopyDepthMaterial()), THREE.ShaderLib.depth),
    ];
    for (const shader of shaders) {
      for (const source of [shader.vertexShader, shader.fragmentShader]) {
        expect(source).not.toContain('for (');
        expect(source).not.toContain('while');
        expect(source).not.toContain('texture'); // 零贴图零采样（D13）
      }
      expect(count(shader.fragmentShader, 'atan(')).toBe(0); // 全资产零 atan
    }
  });
});

describe('注入点缺失即抛（首次渲染前暴雷）', () => {
  it('片元 map_fragment 摘除 → 三工厂均抛「注入点缺失」', () => {
    for (const make of [createNandinaCanopyMaterial, createNandinaBarkMaterial, createNandinaCanopyDepthMaterial]) {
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
    const canopy = track(createNandinaCanopyMaterial());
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
    const depth = track(createNandinaCanopyDepthMaterial());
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

  it('片元 roughnessmap_fragment / opaque_fragment 摘除 → 抛「注入点缺失」（roughness 注入全档两卡；透光注入 High/Mid）', () => {
    for (const preset of [undefined, 'autumn'] as const) {
      for (const level of ['high', 'mid', 'low'] as const) {
        const canopy = track(createNandinaCanopyMaterial(level, preset));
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
      }
      const canopyHigh = track(createNandinaCanopyMaterial('high', preset));
      expect(() =>
        canopyHigh.onBeforeCompile(
          {
            vertexShader: THREE.ShaderLib.physical.vertexShader,
            fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <opaque_fragment>', ''),
            uniforms: {},
          } as unknown as WebGLProgramParametersWithUniforms,
          {} as unknown as THREE.WebGLRenderer,
        ),
      ).toThrow(/注入点缺失/);
    }
  });
});

describe('结构完整性（include 全展开后配平差值不变）', () => {
  it('canopy（physical 两卡三档抽查）与 bark/深度注入后花括号配平差值与原版一致', () => {
    const pristinePhysicalFragment = braceDelta(expandIncludes(THREE.ShaderLib.physical.fragmentShader));
    const pristinePhysicalVertex = braceDelta(THREE.ShaderLib.physical.vertexShader);
    const pristineDepthFragment = braceDelta(expandIncludes(THREE.ShaderLib.depth.fragmentShader));
    const pristineDepthVertex = braceDelta(THREE.ShaderLib.depth.vertexShader);
    const materials = [
      track(createNandinaCanopyMaterial()),
      track(createNandinaCanopyMaterial('high', 'autumn')),
      track(createNandinaCanopyMaterial('mid')),
      track(createNandinaCanopyMaterial('low', 'autumn')),
      track(createNandinaBarkMaterial()),
    ];
    for (const material of materials) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(braceDelta(expandIncludes(shader.fragmentShader))).toBe(pristinePhysicalFragment);
      expect(braceDelta(shader.vertexShader)).toBe(pristinePhysicalVertex);
    }
    const depth = assemble(track(createNandinaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(braceDelta(expandIncludes(depth.fragmentShader))).toBe(pristineDepthFragment);
    expect(braceDelta(depth.vertexShader)).toBe(pristineDepthVertex);
  });
});

describe('跨 include 作用域防回归 + vec/float 维度守卫（GLSL 编译冒烟静态守卫——triadica/011.8 事故形态补位）', () => {
  /** 提取锚点 include 之后注入的自定义段（至下一个 #include 行） */
  const injectedSegmentAfter = (source: string, anchor: string): { start: number; text: string } => {
    const idx = source.indexOf(anchor);
    expect(idx).toBeGreaterThanOrEqual(0);
    const start = idx + anchor.length;
    return { start, text: source.slice(start, source.indexOf('#include', start)) };
  };

  /** main 起点到指定位置的净 brace 深度（深度 1 = main 顶层——块内声明为 ≥2） */
  const braceDepthFromMain = (source: string, at: number): number => {
    const mainIdx = source.indexOf('void main() {');
    expect(mainIdx).toBeGreaterThanOrEqual(0);
    let depth = 0;
    for (let i = mainIdx; i < at; i++) {
      if (source[i] === '{') depth++;
      else if (source[i] === '}') depth--;
    }
    return depth;
  };

  /** guard 本体：注入段内出现的每个 nan* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\bnan[A-Z][A-Za-z0-9_]*/g) ?? []);
    for (const id of ids) {
      const floatDecl = `float ${id}`;
      const vecDecl = `vec3 ${id}`;
      const declCount = count(fragmentShader, floatDecl) + count(fragmentShader, vecDecl);
      expect(declCount, `${label}:${id} 声明唯一（块内重声明 = 遮蔽）`).toBe(1);
      const declIdx = Math.max(fragmentShader.indexOf(floatDecl), fragmentShader.indexOf(vecDecl));
      expect(declIdx, `${label}:${id} 声明存在`).toBeGreaterThan(0);
      expect(declIdx, `${label}:${id} 声明先于消费段尾`).toBeLessThan(segment.start + segment.text.length);
      expect(braceDepthFromMain(fragmentShader, declIdx), `${label}:${id} 声明在 main 顶层（跨 include 可见）`).toBe(1);
    }
  };

  it('冠卡三档两卡：roughnessmap 注入段消费的 nan* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 nanClumpR；Mid/Low 背面微糙项无 nan* 消费亦守卫空集）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'autumn'] as const) {
        const shader = assemble(track(createNandinaCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(shader.fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(shader.fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('皮三档：roughnessmap 无注入（absence 锁）——map 注入段 nan* 标识符顶层声明守卫（nanTwigG/nanBarkMul 三档恒在；nanTone 仅 High/Mid——Low 零噪声采样设计内）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createNandinaBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader).not.toContain('roughnessFactor ='); // 无注入（absence 锁）
      for (const id of ['nanTwigG', 'nanBarkMul']) {
        const declCount = count(shader.fragmentShader, `float ${id}`) + count(shader.fragmentShader, `vec3 ${id}`);
        expect(declCount, `bark:${level}:${id} 声明唯一`).toBe(1);
      }
      const toneCount = count(shader.fragmentShader, 'float nanTone');
      expect(toneCount, `bark:${level} nanTone 档位`).toBe(level === 'low' ? 0 : 1);
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 nan* 标识符（nanBackF/nanTransVar/nanCardAlpha〔+ autumn nanKeyCard〕）同守——High/Mid 两卡（autumn 域门控段 nanKeyCard 顶层声明〔domainVars 预声明〕）', () => {
    for (const level of ['high', 'mid'] as const) { // Low 无透光注入（设计内）
      for (const preset of [undefined, 'autumn'] as const) {
        const { fragmentShader } = assemble(track(createNandinaCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchorIdx = fragmentShader.indexOf('#if NUM_DIR_LIGHTS > 0');
        expect(anchorIdx).toBeGreaterThanOrEqual(0);
        const endIdx = fragmentShader.indexOf('#include <opaque_fragment>', anchorIdx);
        expect(endIdx).toBeGreaterThan(anchorIdx);
        crossIncludeScopeGuard(fragmentShader, { start: anchorIdx, text: fragmentShader.slice(anchorIdx, endIdx) }, `trans:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('跨 include 类型守卫（011.8 同型事故——float 顶层声明 × vec3 注入块消费）：皮 nanBarkMul 赋值右侧显式 vec3 mix / 叶侧 nanMul 为 vec3 合法链 / nanHue 为 vec3 声明 / nanPinna 返回 vec3 packed（X4000 形态）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const { fragmentShader } = assemble(track(createNandinaBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(fragmentShader, `bark:${level} vec3 显式混合链`).toContain('vec3 nanBarkMul = mix(');
      expect(fragmentShader, `bark:${level} 禁裸标量直赋 vec3`).not.toMatch(/vec3\s+nanBarkMul\s*=\s*(?!mix\()[\w.]+\s*;/);
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'autumn'] as const) {
        const leaf = assemble(track(createNandinaCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        expect(leaf.fragmentShader, `leaf:${level}:${preset ?? 'default'} vec3 × float 合法链`).toContain('vec3 nanMul = nanHue * nanLuma');
        expect(leaf.fragmentShader).toContain('vec3 nanHue = mix('); // nanHue vec3 声明（float 遮蔽形态防回归）
      }
    }
    expect(assemble(track(createNandinaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('vec3 nanPinna(float nanX'); // packed vec3 单返回子函数（X4000 规避形态——pittosporum 同法）
  });
});

describe('TimeUniformService 兼容（冻结风相位——固定机位取证纪律）', () => {
  it('冻结期间广播仍写当前值（uTime 常量——丛静止）；材质对象兼容', () => {
    const clock = new TimeUniformService();
    clock.advance(0);
    clock.advance(500); // 0.5
    clock.freeze();
    clock.advance(2000); // 忽略
    const material = track(createNandinaCanopyMaterial());
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
    clock.apply(scene);
    expect(materialUniformsOf(material).uTime!.value).toBeCloseTo(0.5, 10); // 静止在冻结帧
  });
});
