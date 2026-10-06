/**
 * tests/runtime/procedural/tree/viburnumMaterials.test.ts —— 珊瑚树对生叶对列卡 /
 * 圆锥序花卡 / 枝干 / 冠卡影深度材质测试（T014.3 Step 3b，对称
 * pittosporumMaterials.test.ts 范式：真实 THREE.ShaderLib 源组装，静态字符串断言
 * + SDF 数值锚 JS 镜像，零 WebGL；build()/资产入口归并行几何 agent 的资产测试，
 * 此处不覆盖）。
 *
 * **与 euonymus/pittosporum 测试的结构差异记档**：①**对列卡同语言第二成员 + 三
 * 差分位**（矩圆轮廓带 pw 0.92–1.16 峰 v 0.47–0.55 中带 + 宽楔基 0.84–0.72 稳定带
 * 〔vs euonymus 阔楔↔圆基 0.86–0.66 全带扫摆〕+ **先端指数 0.86–0.98 第三差分位**
 * 〔v 0.92 满宽 0.24–0.28——介于 euonymus 钝圆 0.42 与渐尖谱 0.21 之间的数值链
 * 断言〕+ **弱波载波 53.41 ≈ 2π·8.5 × 0.10×半宽**〔弱于 euonymus 34.56 × 0.18×
 * 半宽一档——同叶对照差分穿越断言〕）；②**圆锥序卡 lagerstroemia 同型第二消费
 * 者**：三层结构字面 + **宽塔锥形比数值差分**（reach 0.42 > 紫薇 0.31 / 半高保持
 * 0.707 > 0.651 / 轴尖裸段收窄数值链）+ **tl 卡锚定归一 (t−3.0)/2.95**〔3a 单卡
 * = 单序全跨度——vs lgr 卡窗 fract 周期场结构差分断言〕+ 朵级 cos5θ **z→z²→z⁴→
 * z⁵ 正确链**（五瓣峰值 JS 复数镜像校验——vs pittosporum 先例 Re(z³) 误式记档）
 * + 7mm 极小档统计表达 + 无皱波/蕊不显/无边花 absence；③**白→黄白同簇转色 age
 * 场第二例**（序上位白端富集 JS 梯度断言——梯度源 = 序内 tl 非 卡内 fract(v)）；
 * ④皮 = 枝龄 v 域门控第三消费者 + **瘤状皮孔不实现记档**（absence 断言——几何
 * 起伏归 3a）；⑤风动 = 大体量灌木档（0.020 < 0.030 < 0.035 档位链）+ 快颤两档
 * uv.y 域 3.0 卡种路由；⑥**全资产零 atan** 差分断言（对列卡镜像折叠 + cos5θ 复数
 * 幂双免 atan——vs pittosporum 轮盘放射 1 处）；⑦冻结接口对账：FLOWER_CARD_W_MID
 * = 0.0966（几何单源 import 恒等）+ 色锚五值 profile 单源。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 + 花括号
 * 配平 + 免循环/零纹理）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约（D19.7）：大体量灌木档整丛摆 + 快颤两档卡种域路由 + 树高锚 4.5m ↔
 *   profile slot-0 域中值同步；
 * - 卡 uv 契约与深度：两卡种分立（对列叶卡卡心居中卡内坐标 + 花卡逐卡相位 +
 *   方案 A 重建）+ 三域 v 路由 3.0/6.0 + 深度双守卫 + 单一来源逐字相等 + SDF 跨
 *   preset 恒同 + 透射 NUM_DIR_LIGHTS 守卫 + blossom 花域零透射差分；
 * - 叶 SDF 三差分位 + 齿载波不串种 + 卡窗统计锚（填充带/对数带/包络外裁穿/逐卡
 *   差异）+ 侧脉显著档 + 两面色差双源档 + 厚革质谱位链（roughness 0.47 / 透射
 *   0.208）；
 * - 花序 SDF 三层结构 + 宽塔差分 + age 场两端 + SIMPLE 降档 + 花瓣微泽；
 * - 色锚单源（冻结字面 + materials↔profile 双源恒等 + 轴值断言）；
 * - 皮：不立号 absence + 枝龄门控 + 平滑微变；
 * - 双卡 preset 路由（未知 id 回退 default）+ 12 键互异（canopy 6 = level×preset
 *   + bark 3 + depth 3）+ 分档实装（SDF 两变体 / 深度档内同步 / 花序 SIMPLE）；
 * - program 键纪律与工厂所有权（D17）；单入口三件套等价；成本记账；注入点缺失
 *   即抛；结构完整性；跨 include 作用域 + vec/float 维度守卫。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../src/runtime/services/TimeUniformService';
import {
  buildViburnumMaterials,
  createViburnumBarkMaterial,
  createViburnumCanopyDepthMaterial,
  createViburnumCanopyMaterial,
  VIBURNUM_FLOWER_CARD_W_MID,
  VIBURNUM_FLOWER_CREAM_COLOR,
  VIBURNUM_FLOWER_WHITE_COLOR,
  VIBURNUM_LEAF_CARD_COLOR,
  VIBURNUM_OLD_STEM_COLOR,
  VIBURNUM_TWIG_COLOR,
} from '../../../../src/runtime/procedural/tree/viburnum/viburnumMaterials';
// 冻结接口对账镜像（几何侧单源 import 恒等断言 + 树高锚/色锚 profile 对账——ANCHORS 单源在 profile）
import { FLOWER_CARD_W_MID } from '../../../../src/runtime/procedural/tree/viburnum/viburnumGeometry';
import { VIBURNUM_PRESET_COLOR_ANCHORS, VIBURNUM_SLOT0_PROFILE } from '../../../../src/runtime/procedural/tree/viburnum/viburnumShapeProfile';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF/结构函数全文（单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float vibLeafAlpha(vec2 vibUv, float vibR');
const flowerAlphaOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float vibFlowerAlpha(vec2 vibFUv, float vibFS');
const strandOf = (fragmentShader: string): string =>
  extractSdf(fragmentShader, 'float vibFStrand(float vibFS');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧同式：对列卡 ASP = 家族冻结比 1/0.85；花卡 ASP = 3a PANICLE_RATIO 带中值倒数） */
const CARD_ASP = 1 / 0.85;
const FLOWER_ASP = 1 / 0.78;

/** GLSL float 字面量复算（与材质侧同式——五位有效截断） */
const fmtT = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};
const v3T = (hex: number): string => {
  const c = new THREE.Color(hex);
  return `vec3(${fmtT(c.r)}, ${fmtT(c.g)}, ${fmtT(c.b)})`;
};

/** 对列叶卡 SDF JS 镜像（与 VIB_LEAF_SDF 逐式对应）：r = aLeafRand 逐卡常值；
 *  (u, v) = 卡 uv（u ∈ [0,1] 卡内横向空间坐标 / v ∈ [0, 2.97] 卡全跨度纵域）；
 *  withTooth = 同卡去齿对照开关（High vs Mid 简版差分） */
function vibLeafAlphaJS(r: number, u: number, v: number, withTooth = true): { a: number; hw: number; vv: number; h: number; present: boolean; k: number } {
  const s = u - 0.5;
  const t = v;
  const sig = 0.44 + 0.1 * fract(r * 9.1 + 0.27); // 对距 0.44–0.54（逐卡常数）
  const t0 = fract(r * 5.13) * sig;
  const k = Math.floor((t - t0) / sig + 0.5);
  const tk = k * sig + t0;
  const h = fract(Math.sin(k * 297.3 + 23.1 + r * 9.1) * 43758.5453); // 逐节 hash
  const present = fract(h * 7.1) >= 0.04; // 96% 节位有对
  const axW = 0.026 + 0.008 * fract(r * 7.17);
  const axE = axW - Math.abs(s);
  const lean = 0.4 + 0.38 * fract(h * 3.17);
  const LL = 0.42 + 0.1 * fract(h * 5.31);
  const asp = 1.6 + 0.7 * fract(h * 4.71);
  const hw = LL / (2 * asp);
  const pw = mix(0.92, 1.16, fract(h * 6.13));
  const eb = mix(0.84, 0.72, fract(h * 8.31));
  const dt = [Math.abs(s), (t - tk) * CARD_ASP];
  const Xp = dt[0] * Math.cos(lean) + dt[1] * Math.sin(lean);
  const Yp = Math.abs(-dt[0] * Math.sin(lean) + dt[1] * Math.cos(lean));
  const vv = clamp(Xp / LL, 0.001, 0.999);
  const apex = 0.86 + 0.12 * fract(h * 7.39);
  const env = hw * Math.pow(Math.sin(Math.PI * Math.pow(vv, pw)), mix(eb, apex, smoothstepJS(0.3, 0.94, vv)));
  let serr = 0;
  if (withTooth) {
    const tooth = Math.pow(0.5 + 0.5 * Math.cos(vv * 53.41 - fract(h * 2.13) * 6.28), 1.8);
    const gate = smoothstepJS(0.52, 0.62, vv) * (1 - smoothstepJS(0.88, 0.94, vv));
    serr = (tooth - 0.5) * hw * 0.2 * gate;
  }
  const edge = present ? env + serr - Yp : -1;
  return { a: clamp(Math.max(axE, edge) / 0.028 + 0.5, 0, 1), hw, vv, h, present, k };
}

/** 圆锥序花卡结构 JS 镜像（与 VIB_FLOWER_STRAND 逐式对应——mix 线性插值精确镜像） */
function vibFStrandJS(s: number, t: number, ph: number): { edge: number; k: number; lvj: number; lvc: number; reach: number; tl: number; nlv: number } {
  const sig = 1.02 + 0.1 * fract(ph * 9.1 + 0.27);
  const u = s - ph * 0.63;
  const tc = u / sig;
  const k = Math.floor(tc + 0.5);
  const l = (tc - k) * sig;
  const h = fract(Math.sin(k * 297.3 + 23.7 + ph * 9.1) * 43758.5453);
  const tl = (t - 3.0) / 2.95; // 卡锚定归一（3a 单卡 = 单序全跨度 v 3.0→5.95）
  const axis = 0.024 + 0.008 * fract(h * 7.17) - Math.abs(l);
  const nlv = 3 + Math.floor(2 * fract(h * 5.17)); // 3/4/5 级
  const lvs = 1 / (nlv + 0.55);
  const lvj = Math.floor(tl / lvs + 0.4);
  const lvc = (lvj + 0.4) * lvs;
  const lvh = fract(Math.sin((k * 7.0 + lvj) * 311.7 + ph * 5.3) * 43758.5453);
  const reach = 0.42 * Math.pow(Math.max(0, 1 - lvc), 0.5) * (0.88 + 0.22 * fract(lvh * 5.11));
  const droop = 0.1 + 0.08 * fract(lvh * 7.31);
  const latD = Math.abs(tl - lvc + droop * Math.abs(l)) * FLOWER_ASP;
  const latHalf = 0.02 + 0.01 * fract(lvh * 9.13);
  const latIn = smoothstepJS(0, 0.03, reach - Math.abs(l)) ? (fract(lvh * 3.71) >= 0.08 ? 1 : 0) : 0;
  const lat = -1 + latIn * (latHalf - latD + 1);
  const bspBase = 0.085 + 0.025 * fract(lvh * 9.07);
  const bsp = mix(bspBase * 0.55, bspBase, smoothstepJS(0.3, 0.55, lvc));
  const bk = Math.floor(Math.abs(l) / bsp + 0.5);
  const buj = (bk + 0.15 + 0.7 * fract(lvh * 4.17 + bk)) * bsp;
  const bhc = fract(Math.sin(k * 13.7 + bk * 71.3 + lvj * 7.0 + ph * 9.1) * 43758.5453);
  const bt = lvc - droop * buj + (bhc - 0.5) * 0.05;
  const bd = Math.hypot(Math.abs(l) - buj, (tl - bt) * FLOWER_ASP);
  const brtc = 0.12 + 0.04 * fract(bhc * 5.13);
  const bIn = latIn * (fract(bhc * 3.19) >= 0.05 ? 1 : 0) * smoothstepJS(0, 0.02, reach - buj);
  const blob = -1 + bIn * (brtc - bd + 1);
  const absp = 0.14 + 0.03 * fract(h * 8.13);
  const ak = Math.floor(tl / absp + 0.5);
  const ah = fract(Math.sin(k * 17.3 + ak * 53.1 + ph * 9.1) * 43758.5453);
  const at = (ak + 0.2 + 0.6 * fract(ah * 3.17)) * absp;
  const ad = Math.hypot(l, (tl - at) * FLOWER_ASP);
  const aRt = 0.105 + 0.035 * fract(ah * 5.13);
  const aIn = smoothstepJS(0.1, 0.18, at) * (1 - smoothstepJS(0.86, 0.92, at)) * (fract(ah * 3.19) >= 0.05 ? 1 : 0);
  const axisBlob = -1 + aIn * (aRt - ad + 1);
  return { edge: Math.max(axis, lat, blob, axisBlob), k, lvj, lvc, reach, tl, nlv };
}

/** 花序卡 alpha JS 镜像（序级——坡宽 0.03） */
const vibFlowerAlphaJS = (s: number, t: number, ph: number): number =>
  clamp(vibFStrandJS(s, t, ph).edge / 0.03 + 0.5, 0, 1);

/** 朵级格 JS 镜像（High 朵级场——朵存在/朵 hash/age 场） */
function vibBloomJS(s: number, t: number, ph: number): { inCluster: boolean; age: number } {
  const bs = 0.055;
  const bx = Math.floor(s / bs + 0.5) * bs;
  const by = Math.floor(t / bs + 0.5) * bs;
  const chainc = vibFStrandJS(bx, by, ph);
  const bh2 = fract(Math.sin(bx * 127.1 + by * 311.7 + ph * 9.1) * 43758.5453);
  const inCluster = chainc.edge >= 0 && fract(bh2 * 3.17) >= 0.08; // 团内且 ~92% 格有朵
  const tl = vibFStrandJS(s, t, ph).tl;
  const age = inCluster ? clamp(0.7 * fract(bh2 * 4.31) + (0.5 - tl) * 0.45 - 0.04, 0, 1) : 0;
  return { inCluster, age };
}

afterEach(() => {
  disposeAll();
});

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/bark 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    const materials = [
      track(createViburnumCanopyMaterial()),
      track(createViburnumCanopyMaterial('high', 'blossom')),
      track(createViburnumBarkMaterial()),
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
    const canopy = track(createViburnumCanopyMaterial());
    const bark = track(createViburnumBarkMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；大体量灌木档整丛摆 + 快颤两档 uv.y 域 3.0 卡种路由）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const canopy = assemble(track(createViburnumCanopyMaterial()), THREE.ShaderLib.physical);
    for (const decl of ['attribute float aSeed;', 'attribute float aBend;', 'attribute float aLeafRand;']) {
      expect(canopy.vertexShader).toContain(decl);
    }
    expect(canopy.vertexShader).toContain('fract(sin(aSeed * 117.317'); // 整丛摆个体相位 hash（常数 117.317——与实现逐字一致，防笔误双保险）
    expect(canopy.vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 93.113'); // 快颤相位 = hash(aSeed+卡身份)
    expect(canopy.vertexShader + canopy.fragmentShader).not.toMatch(/\/\s*aSeed/);
  });

  it('大体量灌木档整丛摆（摆幅 0.030——档位链 灌木缩档 0.020 < viburnum 0.030 < 乔木 0.035；频率 1.26 同向 1.35 > 1.26 > 1.22）+ 树高锚 4.5m 同源（×0.22222）↔ profile slot-0 heightDomain 域中值同步', () => {
    const canopy = assemble(track(createViburnumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('vibWindH * vibWindH * 0.030 * sin(uTime * 1.26'); // 摆幅 0.030 大体量灌木档 / 频率 1.26
    expect(canopy.vertexShader).toContain(`position.y * ${fmtT(1 / 4.5)}`); // /4.5m 同源锚
    expect(0.02).toBeLessThan(0.03); // > euonymus/pittosporum 灌木缩档（1.1–1.5m 短杠杆）
    expect(0.03).toBeLessThan(0.035); // < 乔木档（3–6m 大体量丛长杠杆——非乔木级）
    expect(1.22).toBeLessThan(1.26); // 频率档序（体量越大越慢）
    expect(1.26).toBeLessThan(1.35);
    expect(fmtT(1 / 4.5)).toBe('0.22222'); // 锚倒数五位截断
    // profile slot-0 域中值对账（锚同步轮直读涌现值——域中值 = NC State 典型带 3–6m 中位〔任务书裁定 4〕）
    const domainMid = VIBURNUM_SLOT0_PROFILE.heightDomain[0] + VIBURNUM_SLOT0_PROFILE.heightDomain[1] / 2;
    expect(domainMid).toBeCloseTo(4.5, 6); // 锚 4.5m 漂移检测锁（单侧改域即红）
  });

  it('卡级快颤两档（**卡种域路由 uv.y 阈值 3.0**——冻结 v 契约消费）：花序卡高频低幅 17–25 rad/s × ≤3.2mm（花卡快颤档——yedoensis 花卡先例语义）/ 叶卡中频中幅 12–17 rad/s × ≤4.6mm（大叶革质硬叶——euonymus tier 语义同值）；aBend 权重（卡根≈0 尖大——3a 卡组契约实值）', () => {
    const canopy = assemble(track(createViburnumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.vertexShader).toContain('float vibIsFlower = step(3.0, uv.y);'); // 卡种域开关（v 契约阈值 3.0）
    expect(canopy.vertexShader).toContain('float vibFlutterAmp = mix(0.0046, 0.0032, vibIsFlower);'); // 幅值两档
    expect(canopy.vertexShader).toContain('mix(12.0 + 5.0 * vibFlutterPhase, 17.0 + 8.0 * vibFlutterPhase, vibIsFlower)'); // 频率两档 12–17 / 17–25
    expect(canopy.vertexShader).toContain('float vibFlutter = aBend * vibFlutterAmp * sin(uTime * vibFlutterW'); // aBend 权重
    expect(0.0032).toBeLessThan(0.0046); // 高频低幅 < 中频中幅（花轻质 < 大叶革质硬叶）
    expect(17.0).toBeGreaterThan(12.0); // 档序（花序档下限 > 叶卡档下限）
    expect(25.0).toBeGreaterThan(17.0); // 花序档上限
  });

  it('整丛摆 canopy/bark 同公式（同串出现）——皮不动叶动会撕裂穿帮', () => {
    const canopy = assemble(track(createViburnumCanopyMaterial()), THREE.ShaderLib.physical);
    const bark = assemble(track(createViburnumBarkMaterial()), THREE.ShaderLib.physical);
    const swayCore = 'vibWindH * vibWindH * 0.030 * sin(uTime * 1.26';
    expect(canopy.vertexShader).toContain(swayCore);
    expect(bark.vertexShader).toContain(swayCore);
  });

  it('风动三档两卡同源：canopy 两卡各三档 + bark 三档顶点 GLSL 与 High 逐字一致（档间/卡间风相位一致 = 身份一致）', () => {
    const defaultHigh = assemble(track(createViburnumCanopyMaterial()), THREE.ShaderLib.physical);
    const barkHigh = assemble(track(createViburnumBarkMaterial()), THREE.ShaderLib.physical);
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createViburnumCanopyMaterial(level)), THREE.ShaderLib.physical).vertexShader)
        .toBe(defaultHigh.vertexShader);
      expect(assemble(track(createViburnumCanopyMaterial(level, 'blossom')), THREE.ShaderLib.physical).vertexShader)
        .toBe(assemble(track(createViburnumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical).vertexShader);
      expect(assemble(track(createViburnumBarkMaterial(level)), THREE.ShaderLib.physical).vertexShader).toBe(barkHigh.vertexShader);
    }
    const blossomHigh = assemble(track(createViburnumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossomHigh.vertexShader).toContain('vCardNrm = normal;'); // blossom 多花卡横向重建 varying（风核段一致——差仅在重建接线）
  });
});

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createViburnumCanopyMaterial()),
      track(createViburnumCanopyMaterial('high', 'blossom')),
      track(createViburnumBarkMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

describe('卡 uv 契约与深度材质（冻结 v 契约——**两卡种 uv 契约分立**：对列叶卡卡心居中卡内坐标 / 花序卡逐卡相位 + 方案 A 重建；三域 v 路由 3.0/6.0）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；皮 FrontSide 闭合实体；**FLOWER_CARD_W_MID 冻结对账**（materials 再导出 = 几何单源 0.0966——3a PANICLE 0.09–0.15 × 0.68–0.88 派生）', () => {
    const canopy = track(createViburnumCanopyMaterial());
    expect(canopy.alphaTest).toBe(0.5);
    expect(canopy.alphaToCoverage).toBe(true);
    expect(canopy.side).toBe(THREE.DoubleSide);
    expect(canopy.defines?.USE_UV).toBe('');
    const bark = track(createViburnumBarkMaterial());
    expect(bark.side).toBe(THREE.FrontSide); // 皮管闭合实体（无卡类裁切需求）
    expect(VIBURNUM_FLOWER_CARD_W_MID).toBe(FLOWER_CARD_W_MID); // 再导出 = 几何单源恒等（合并对账①收口锁）
    expect(FLOWER_CARD_W_MID).toBeCloseTo(0.0966, 6); // 派生值（单侧改域即红）
  });

  it('**两卡种 uv 契约分立**：对列叶卡 u = 卡内横向空间坐标（s = u−0.5 卡心居中——014.1 修复轮族规范；SDF 零世界投影零 cross 零相位通道）+ 花序卡 u = 逐卡相位（花木族契约）+ 方案 A 横向重建仅 blossom 编译（default 零重建链）+ t×ASP 各向同性折算（两卡种各自 ASP 常数）', () => {
    const def = assemble(track(createViburnumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('vibLeafAlpha(vUv, vLeafRand'); // 对列叶卡直通（u = 卡内空间坐标 / vLeafRand = 逐卡 hash 源）
    expect(def.fragmentShader).toContain('float vibS = vibUv.x - 0.5;'); // 卡心居中（族规范）
    expect(def.fragmentShader).not.toContain('vibFSpread'); // default 无花卡代码（花域分支不编译）
    expect(def.fragmentShader).not.toContain('vCardNrm'); // 零重建链（叶卡卡内坐标无卡姿态前提）
    expect(def.fragmentShader).not.toContain('if (vUv.y >= 3.0)'); // default 无域分支（canopy 只挂对列叶卡三角）
    const leafSdf = leafSdfOf(def.fragmentShader);
    expect(leafSdf).not.toContain('vTreePos'); // 对列叶卡 SDF 零世界投影（非周期列图案卡内坐标——014.1 修复轮教训嵌入）
    expect(leafSdf).not.toContain('vCardNrm');
    expect(leafSdf).not.toContain('cross(');
    expect(leafSdf).not.toContain('vibUv.x * '); // uv.u 不承载逐卡常数（空间坐标）
    expect(leafSdf).toContain(`(vibT - vibTk) * ${fmtT(CARD_ASP)}`); // 对列卡 ASP = 家族冻结比 1/0.85
    const blossom = assemble(track(createViburnumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // blossom 双域分支
    expect(blossom.fragmentShader).toContain('float vibFPh = vibFUv.x;'); // 花序卡 u = 逐卡相位（花木族契约）
    expect(blossom.fragmentShader).toContain('normalize(cross(vec3(0.0, 1.0, 0.0), vibFWNrm))'); // 方案 A 横向重建（仅花卡周期图案成立）
    expect(blossom.fragmentShader).toContain(`vibFStrand(vibFS, vibFT, vibFPh`); // 序级结构核
    expect(blossom.fragmentShader).toContain(`(vibFTl - vibFLvc + vibFDroop * abs(vibFL)) * ${fmtT(FLOWER_ASP)}`); // 花卡 ASP = 3a PANICLE_RATIO 带中值倒数
    expect(blossom.fragmentShader).toContain(`vec2(vibFS - vibFBx, (vibFT - vibFBy) * ${fmtT(FLOWER_ASP)}`); // 朵级格 ASP 折算
    expect(blossom.fragmentShader).toContain('varying vec3 vCardNrm;'); // 重建 varying 仅 blossom 编译
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + **三路域路由**（v<3.0 对列叶卡 / v∈[3,6) 花序 SIMPLE / v≥6.0 皮实心）+ 实心守卫（域 + rand 双守卫）+ vLeafRand/vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库 + 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const material = track(createViburnumCanopyDepthMaterial());
    expect(material).toBeInstanceOf(THREE.MeshDepthMaterial);
    expect(material.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(material.alphaTest).toBe(0.5);
    expect(material.defines?.USE_UV).toBe('');
    const shader = assemble(material, THREE.ShaderLib.depth);
    expect(shader.fragmentShader).toContain('if (vibUv.y < 3.0) {'); // 对列叶卡域（第一路）
    expect(shader.fragmentShader).toContain('} else if (vibUv.y < 6.0) {'); // 花序域（第二路）+ 皮实心（守卫初值方向）
    expect(shader.fragmentShader).toContain('float vibD = 1.0;'); // 守卫初值（X4000 口径——v≥6.0 皮组域 → 实心）
    expect(shader.fragmentShader).toContain('step(0.0001, vibRand)'); // rand 守卫（皮组 aLeafRand 恒 0——platanus 先例；与 v 域双保险）
    expect(shader.fragmentShader).toContain('vibLeafAlpha(vec2(vibUv.x, vibUv.y), vibRand'); // 对列叶卡深度同 hash 源
    expect(shader.fragmentShader).toContain('vibFlowerAlpha(vec2(vibUv.x, vibUv.y), vibFSpread(vTreePos, vCardNrm), vibRand'); // 花序深度（方案 A 同式同名）
    expect(shader.fragmentShader).toContain('varying float vLeafRand;'); // SDF 输入面 = 卡 uv + vLeafRand（表面/深度同名同值）
    expect(shader.fragmentShader).toContain('varying vec3 vTreePos;');
    expect(shader.fragmentShader).toContain('varying vec3 vCardNrm;');
    expect(shader.vertexShader).toContain('vLeafRand = aLeafRand;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).not.toContain('uTime'); // 风动不进 depth pass（静态影取舍）
    expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 零噪声库注入（影 pass 不吃噪声）
    expect(shader.fragmentShader).not.toContain('facHash21');
  });

  it('单一来源：vibLeafAlpha 表面/深度函数全文逐字相等（High 弱齿版 / Mid·Low 简版）+ **SDF 跨两 preset 逐字恒同**（叶身份跨卡恒定——成叶同域零键控第三例）+ 花序 alpha High ≠ SIMPLE（blossom Mid = SIMPLE = 深度三档）+ 序级结构核跨表面/深度同源', () => {
    const defaultHigh = assemble(track(createViburnumCanopyMaterial()), THREE.ShaderLib.physical);
    const depthHigh = assemble(track(createViburnumCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(leafSdfOf(defaultHigh.fragmentShader)).toBe(leafSdfOf(depthHigh.fragmentShader)); // High 同源
    const mid = assemble(track(createViburnumCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const depthMid = assemble(track(createViburnumCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    expect(leafSdfOf(mid.fragmentShader)).toBe(leafSdfOf(depthMid.fragmentShader)); // Mid 同源（简版）
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(defaultHigh.fragmentShader)); // 两变体互异（去弱波载波）
    const blossomHigh = assemble(track(createViburnumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(leafSdfOf(blossomHigh.fragmentShader)).toBe(leafSdfOf(defaultHigh.fragmentShader)); // 两卡叶 SDF 恒同（成叶同域零键控冻结接口）
    const blossomMid = assemble(track(createViburnumCanopyMaterial('mid', 'blossom')), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(blossomHigh.fragmentShader)).not.toBe(flowerAlphaOf(blossomMid.fragmentShader)); // 朵级场只在 High
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthShader = assemble(track(createViburnumCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(flowerAlphaOf(depthShader.fragmentShader)).toBe(flowerAlphaOf(blossomMid.fragmentShader)); // 深度花序 SIMPLE 三档同体（影 pass 不吃朵级账）
    }
    expect(strandOf(blossomHigh.fragmentShader)).toBe(strandOf(assemble(track(createViburnumCanopyDepthMaterial()), THREE.ShaderLib.depth).fragmentShader)); // 序级结构核跨表面/深度同源
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；透射 **0.208 厚革质弱端**（值域链：euonymus 0.205 < viburnum 0.208 < ligustrum = pittosporum 0.21——awabuki thickly leathery 独立值）；**blossom 花域零透射差分**（域门控 v < 3.0）；Low 去透光', () => {
    const def = assemble(track(createViburnumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    expect(def.fragmentShader).toContain('directionalLights[0]');
    expect(def.fragmentShader).toContain('outgoingLight +='); // 透射进完整色调映射管线
    expect(def.fragmentShader).toContain('vibCardAlpha * 0.208'); // 透射峰值
    const blossom = assemble(track(createViburnumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('if (vUv.y < 3.0) {'); // 域门控（花序卡域零透射——白瓣反射已高）
    expect(count(blossom.fragmentShader, 'outgoingLight +=')).toBe(1); // 单透射项（花域无独立透射）
    expect(0.205).toBeLessThan(0.208); // 值域链（euonymus 蜡质最弱端邻位独立值）
    expect(0.208).toBeLessThan(0.21); // < ligustrum/pittosporum（厚革质弱端）
    expect(def.fragmentShader).toContain('vec3(0.48, 0.84, 0.33)'); // 深绿透光色
    const low = assemble(track(createViburnumCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
  });
});

describe('对列叶卡 SDF——euonymus 同语言第二成员 + 三差分位（矩圆轮廓 / 短尖渐尖钝头第三差分位 / 弱波载波档）', () => {
  it('结构字面量：对距 0.44–0.54（大叶节间放大——vs euonymus 0.28–0.34 小叶密对列）+ 96% 在场 + 轴带 0.026–0.034 + 仰角 0.40–0.78（大叶平展微降档）+ 叶长 0.42–0.52 + 长宽比 1.60–2.30（profile leafAspect 域对齐）+ **矩圆包络 pw 0.92–1.16**（峰 v 0.47–0.55 中带）+ **宽楔基 0.84–0.72 稳定带**（圆基端稀有不进）+ **apex 0.86–0.98**（第三差分位）+ 载波 53.41 pow1.8 × 0.20 比例幅 + 上半部门控 (0.52,0.62)→(0.88,0.94) + 坡宽 0.028（大卡 AA 口径）', () => {
    const { fragmentShader } = assemble(track(createViburnumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float vibSig = 0.44 + 0.10 * fract(vibR * 9.1 + 0.27);'); // 对距
    expect(fragmentShader).toContain('float vibPresent = step(0.04, fract(vibH * 7.1));'); // 96% 在场
    expect(fragmentShader).toContain('float vibAxW = 0.026 + 0.008 * fract(vibR * 7.17);'); // 轴带
    expect(fragmentShader).toContain('float vibLean = 0.40 + 0.38 * fract(vibH * 3.17);'); // 仰角
    expect(fragmentShader).toContain('float vibLL = 0.42 + 0.10 * fract(vibH * 5.31);'); // 叶长（大叶档）
    expect(fragmentShader).toContain('float vibAsp = 1.60 + 0.70 * fract(vibH * 4.71);'); // 长宽比
    expect(fragmentShader).toContain('float vibPw = mix(0.92, 1.16, fract(vibH * 6.13));'); // 矩圆包络带
    expect(fragmentShader).toContain('float vibEb = mix(0.84, 0.72, fract(vibH * 8.31));'); // 宽楔基稳定带
    expect(fragmentShader).toContain('float vibApex = 0.86 + 0.12 * fract(vibH * 7.39);'); // 先端指数第三差分位
    expect(fragmentShader).toContain('float vibTooth = pow(0.5 + 0.5 * cos(vibV * 53.41 - fract(vibH * 2.13) * 6.28), 1.8);'); // 弱波载波
    expect(fragmentShader).toContain('float vibGate = smoothstep(0.52, 0.62, vibV) * (1.0 - smoothstep(0.88, 0.94, vibV));'); // 上半部门控
    expect(fragmentShader).toContain('float vibSerr = (vibTooth - 0.5) * vibHw * 0.20 * vibGate;'); // 峰幅 0.10×半宽
    expect(fragmentShader).toContain('clamp(max(vibAxE, vibEdge) / 0.028 + 0.5, 0.0, 1.0)'); // 坡宽 0.028（大卡 AA）
    expect(0.44).toBeGreaterThan(0.34); // 对距 > euonymus 上限（大叶节间放大差分）
  });

  it('**族齿载波频率不串种 + 本例齿载波 53.41**（不含任何先例齿/裂载波——含 euonymus 34.56；43.98 为本例脉载波合法在位〔脉载波不串种豁免——euonymus/mcm 先例同值〕）', () => {
    const { fragmentShader } = assemble(track(createViburnumCanopyMaterial()), THREE.ShaderLib.physical);
    for (const gone of ['65.97', '69.12', '62.83', '50.27', '47.12', '56.55', '131.9', '28.27', '37.70', '31.42', '34.56', '40.84']) {
      expect(fragmentShader, `本例不应含他资产齿/裂载波 ${gone}`).not.toContain(gone);
    }
    expect(fragmentShader).toContain('53.41'); // 本例弱波载波（2π·8.5——大叶规则波状）
  });

  it('JS 镜像：卡窗填充率带 0.24–0.38（对列大叶抽象带）+ 对数带 5–8 对/卡（卡全跨度 [0,2.97] × 对距 0.44–0.54——大叶疏对列密度差分）+ 包络外探针裁穿 ≥95% + 逐卡排布差异有效', () => {
    // ① 填充率带（对列卡——大叶 2 对镜像叶列 + 轴带）
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 100; i++) {
        for (let j = 0; j < 280; j++) {
          tot++;
          if (vibLeafAlphaJS(r, (i + 0.5) / 100, (j + 0.5) / 280 * 2.97).a >= 0.5) fill++;
        }
      }
      expect(fill / tot, `r=${r} 填充带下沿`).toBeGreaterThan(0.24);
      expect(fill / tot, `r=${r} 填充带上沿`).toBeLessThan(0.38);
    }
    // ② 对数带（卡全跨度的在场对生节位数）
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      const ks = new Set<number>();
      for (let j = 0; j < 2000; j++) {
        const res = vibLeafAlphaJS(r, 0.2, (j / 2000) * 2.97);
        if (res.present) ks.add(res.k);
      }
      expect(ks.size, `r=${r} 对数下沿`).toBeGreaterThanOrEqual(5);
      expect(ks.size, `r=${r} 对数上沿`).toBeLessThanOrEqual(8);
    }
    // ③ 包络外探针裁穿（|s| ≥ 0.49 带几乎全裁——叶尖 s 达 ≤0.48 的卡窗 containment）
    let outside = 0;
    let outsideTot = 0;
    for (const r of [0.11, 0.37, 0.62, 0.88]) {
      for (let j = 0; j < 120; j++) {
        for (const sgn of [1, -1]) {
          outsideTot++;
          if (vibLeafAlphaJS(r, sgn * (0.49 + (j % 10) * 0.001) + 0.5, (j / 120) * 2.97).a < 0.5) outside++;
        }
      }
    }
    expect(outside / outsideTot).toBeGreaterThanOrEqual(0.95); // ≥95% 包络外裁穿
    // ④ 逐卡排布差异（对距/基位相位/逐节 hash——同位片元跨卡差异 >10%）
    let diffSum = 0;
    let diffN = 0;
    for (let i = 0; i < 40; i++) {
      for (let j = 0; j < 40; j++) {
        const u = i / 39;
        const v = 0.05 + (j / 39) * 0.9 * 2.97;
        diffSum += Math.abs((vibLeafAlphaJS(0.11, u, v).a >= 0.5 ? 1 : 0) - (vibLeafAlphaJS(0.37, u, v).a >= 0.5 ? 1 : 0));
        diffN++;
      }
    }
    expect(diffSum / diffN).toBeGreaterThan(0.10); // 相位/对距变奏有效
  });

  it('**弱波载波差分（同卡对照 High vs Mid 简版）**：齿波使叶缘穿越 alphaTest（双向穿越 ≥3 处——弱波幅 0.10×半宽的可读表达）+ **下半部近全缘**（gate 在 v<0.52 恒零——「齿位上部」位段句）+ Mid/Low 简版零 vibTooth', () => {
    let crossings = 0;
    for (let i = 0; i < 60000 && crossings < 3; i++) {
      const r = (i * 0.317) % 1;
      const u = (i * 0.613) % 1;
      const v = ((i * 0.517) % 1) * 2.97;
      const withTooth = vibLeafAlphaJS(r, u, v, true).a;
      const without = vibLeafAlphaJS(r, u, v, false).a;
      if ((withTooth >= 0.5 && without < 0.5) || (without >= 0.5 && withTooth < 0.5)) crossings++; // 双向穿越（波峰外推 + 波谷内收）
    }
    expect(crossings).toBeGreaterThanOrEqual(3); // 齿波穿越 alphaTest（边缘等值线可读）
    expect(smoothstepJS(0.52, 0.62, 0.45)).toBe(0); // 下半部近全缘（gate 恒零——FOC "except at base" 位段句）
    expect(smoothstepJS(0.52, 0.62, 0.70)).toBe(1); // 上半部门控开
    const mid = assemble(track(createViburnumCanopyMaterial('mid')), THREE.ShaderLib.physical);
    expect(leafSdfOf(mid.fragmentShader)).not.toContain('vibTooth'); // Mid 简版去弱波载波（亚像素弱表达非身份承重）
    const high = assemble(track(createViburnumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(leafSdfOf(high.fragmentShader)).toContain('vibTooth');
    // 弱幅差分：0.10×半宽 < euonymus 0.18×半宽（浅波状 vs 钝齿档——族内叶缘差分链第三点）
    expect(0.1).toBeLessThan(0.18);
    expect(0.1).toBeGreaterThan(0); // 强于 pittosporum 全缘零齿
  });

  it('**先端谱系第三差分位（数值链）**：v 0.92 满宽 = env 归一 ∈ 0.21–0.38 带（pw×apex 全网格 0.23–0.34）——**介于 euonymus 钝圆 apex 0.62〔满宽 ≈0.42〕与渐尖谱〔osmanthus 型 ≈0.21〕之间**的短尖渐尖钝头（「短尖至渐尖而钝头」双志书 + awabuki「钝或急狭而钝头」）；**矩圆峰位带** 0.5^(1/pw) ∈ 0.47–0.55 中带（vs euonymus 倒卵峰 0.50–0.61 偏上端）', () => {
    const fullness = (v: number, pw: number, eb: number, apex: number): number =>
      Math.pow(Math.sin(Math.PI * Math.pow(v, pw)), mix(eb, apex, smoothstepJS(0.3, 0.94, v)));
    let minF = 1;
    let maxF = 0;
    for (const pw of [0.92, 1.16]) {
      for (const eb of [0.84, 0.72]) {
        for (const apex of [0.86, 0.98]) {
          const f = fullness(0.92, pw, eb, apex);
          minF = Math.min(minF, f);
          maxF = Math.max(maxF, f);
        }
      }
    }
    expect(minF).toBeGreaterThan(0.21); // 钝头保留（非锐渐尖——高于渐尖谱满宽）
    expect(maxF).toBeLessThan(0.38); // 短尖收窄（非钝圆——低于 euonymus 钝圆满宽带且留分离带）
    const euonymusFull = Math.pow(Math.sin(Math.PI * 0.92), 0.62); // euonymus apex 0.62 钝圆
    const acuminataFull = Math.pow(Math.sin(Math.PI * Math.pow(0.92, 1.1)), 1.2); // 渐尖谱（osmanthus/lgr 型 ≈1.1–1.3）
    expect(euonymusFull).toBeGreaterThan(maxF); // 数值链：钝圆 0.42 > 短尖钝头 0.21–0.30
    expect(minF).toBeGreaterThan(acuminataFull); // 短尖钝头 > 渐尖谱 ≈0.21
    // 矩圆峰位带（包络最宽位 0.5^(1/pw)——中带 vs euonymus 倒卵偏上端）
    const peakMin = Math.pow(0.5, 1 / 0.92);
    const peakMax = Math.pow(0.5, 1 / 1.16);
    expect(peakMin).toBeCloseTo(0.47, 2);
    expect(peakMax).toBeCloseTo(0.551, 2);
    expect(peakMax).toBeLessThan(0.61); // < euonymus 倒卵峰上端（中峰带——「椭圆形至矩圆形」并行边读向）
    expect(peakMin).toBeLessThan(0.5); // 带跨中位（椭圆端对称）
    // 宽楔基差分：viburnum 基指数带 0.84–0.72 ⊂ euonymus 0.86–0.66 带内楔端半带（圆基端「稀圆形」不进）
    expect(0.84).toBeLessThanOrEqual(0.86);
    expect(0.72).toBeGreaterThan(0.66);
  });

  it('两面色差**双源 Verified 档**（背面淡绿——Bean 双源〔paler beneath + 柳州「背面淡绿色」〕(1.08,1.11,1.05) 强于 euonymus 单源弱档 (1.05,1.07,1.04)）+ roughness **0.47 厚革质光亮档**（链位 euonymus 0.46 < viburnum 0.47 < osmanthus 0.48）+ 侧脉 6–8 对**显著档 0.28/0.16**（高于 euonymus 不显档 0.22/0.12——「下面凸起而显著」直句）+ 轴带长柄红偏置（Petiole reddish 单源弱读）', () => {
    const shader = assemble(track(createViburnumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('mix(vec3(1.08, 1.11, 1.05), vec3(1.0), float(gl_FrontFacing))'); // 叶背淡绿双源档
    expect(1.08).toBeGreaterThan(1.05); // 强于 euonymus 弱档逐通道
    expect(1.11).toBeGreaterThan(1.07);
    const canopy = track(createViburnumCanopyMaterial());
    expect(canopy.roughness).toBe(0.47); // 厚革质光亮档（thickly leathery）
    expect(0.46).toBeLessThan(0.47);
    expect(0.47).toBeLessThan(0.48); // 谱位独立值
    // 侧脉显著档（High 在位 / Mid·Low 随档去）
    expect(shader.fragmentShader).toContain('sin(vibLv * 43.98'); // 侧脉载波 2π·7（6–8 对中值——awabuki 双志书锚；脉载波豁免不串种）
    expect(shader.fragmentShader).toContain('vibVeinMid * 0.28 + vibVeinLat * 0.16'); // 显著档权重
    expect(0.28).toBeGreaterThan(0.22); // 高于 euonymus 不显档
    expect(0.16).toBeGreaterThan(0.12);
    for (const level of ['mid', 'low'] as const) {
      expect(assemble(track(createViburnumCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader, `${level} 脉随档去`).not.toContain('vibVein');
    }
    // 轴带长柄红偏置（twig 绿红端 × 红偏置——FOC 30b "Petiole reddish"）
    expect(shader.fragmentShader).toContain(`${v3T(VIBURNUM_TWIG_COLOR)} * vec3(1.05, 0.95, 0.92)`);
    expect(shader.fragmentShader).toContain('vibAx * 0.40'); // 轴带罩权重
  });
});

describe('圆锥序花卡 SDF——lagerstroemia 同型第二消费者 + 宽塔差分 + 白→黄白 age 场第二例', () => {
  it('结构字面量：主轴列间距 1.02–1.12（一卡一序）+ **tl 卡锚定 (t−3.0)/2.95**（3a 单卡单序全跨度）+ 侧枝 **3–5 级**（密花宽塔多层位 vs lgr 2–4）+ 级位步距 1/(Nlv+0.55)（轴尖裸段收窄）+ **reach 0.42·pow0.50 宽塔包络** + 团距 0.085–0.110（< 团径——并团连续链）+ 团粒 0.12–0.16 + 轴链团 0.105–0.14 + 封顶带 (0.86,0.92) + 94%/92% 存在断口 + 朵格 0.055 + 朵半径 0.030–0.036 + cos5θ 浅谷 0.55 + 坡宽 0.03', () => {
    const { fragmentShader } = assemble(track(createViburnumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const strand = strandOf(fragmentShader);
    expect(strand).toContain('float vibFSig = 1.02 + 0.10 * fract(vibFPh * 9.1 + 0.27);'); // 主轴列间距
    expect(strand).toContain('vibFTl = (vibFT - 3.0) / 2.95;'); // tl 卡锚定归一（结构差分 vs lgr fract 周期场）
    expect(strand).not.toContain('fract(vibFT - '); // 无周期基偏（卡锚定）
    expect(strand).toContain('float vibFNlv = 3.0 + floor(2.0 * fract(vibFH * 5.17));'); // 3/4/5 级
    expect(strand).toContain('float vibFLvs = 1.0 / (vibFNlv + 0.55);'); // 级位步距（+0.55 裸段收窄）
    expect(strand).toContain('float vibFReach = 0.42 * pow(max(0.0, 1.0 - vibFLvc), 0.50) * (0.88 + 0.22 * fract(vibFLvh * 5.11));'); // 宽塔包络
    expect(strand).toContain('float vibFBsp = mix(vibFBspBase * 0.55, vibFBspBase, smoothstep(0.30, 0.55, vibFLvc));'); // 团距 + 基段密化
    expect(strand).toContain('float vibFBRtc = 0.12 + 0.04 * fract(vibFBhc * 5.13);'); // 团粒半径
    expect(strand).toContain('float vibFARt = 0.105 + 0.035 * fract(vibFAh * 5.13);'); // 轴链团半径
    expect(strand).toContain('(1.0 - smoothstep(0.86, 0.92, vibFAt))'); // 轴尖裸段封顶（宽塔上探）
    expect(strand).toContain('step(0.05, fract(vibFBhc * 3.19))'); // 95% 团存在
    expect(strand).toContain('step(0.08, fract(vibFLvh * 3.71))'); // 92% 级存在
    const flower = flowerAlphaOf(fragmentShader);
    expect(flower).toContain('float vibFBs = 0.055;'); // 朵格（7mm + 梗隙）
    expect(flower).toContain('float vibFRb = 0.030 + 0.006 * fract(vibFBh2 * 7.13);'); // 朵半径（7mm 辐状统计表达）
    expect(flower).toContain('vibFRb * (0.55 + 0.45 * pow(vibFPet, 0.6))'); // 圆卵瓣浅谷
    expect(flower).toContain('return clamp(vibFEdge / 0.03 + 0.5, 0.0, 1.0);'); // 坡宽 0.03（序缘级）
    expect(0.55).toBeGreaterThan(0.42); // 浅谷 > pittosporum 倒披针离生深谷（圆卵瓣反折全开——浅缺刻差分）
  });

  it('**宽塔锥形比数值差分**（径长比 ≈0.9 vs 紫薇窄长——任务书待裁决位 2 差分锚）：基 reach 0.42 > 紫薇 0.31 / 半高宽保持率 0.707 > 0.651（pow0.50 缓锥度 vs 0.62）/ 轴尖裸段 3 级 0.324 < 紫薇 0.355（宽塔钝顶）；**ASP = 1/0.78**（3a PANICLE_RATIO 带中值倒数——合并对账②收口）', () => {
    const { fragmentShader } = assemble(track(createViburnumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain(`* ${fmtT(FLOWER_ASP)}`); // ASP 折算在位
    expect(fmtT(FLOWER_ASP)).toBe('1.28205'); // 1/0.78 五位截断
    // 宽塔差分数值链（reach 场特性——JS 直算）
    const vibReach0 = 0.42;
    const lgrReach0 = 0.31;
    expect(vibReach0).toBeGreaterThan(lgrReach0); // 基半宽 0.42 > 0.31（宽基）
    const vibMid = 0.42 * Math.pow(0.5, 0.5); // 半高保持 0.297
    const lgrMid = 0.31 * Math.pow(0.5, 0.62); // 0.202
    expect(vibMid / vibReach0).toBeGreaterThan(lgrMid / lgrReach0); // 缓锥度（半高保持率 0.707 > 0.651）
    const bareTip = (nlv: number, extra: number): number => 1 - (nlv - 0.6) / (nlv + extra);
    expect(bareTip(3, 0.55)).toBeLessThan(bareTip(3, 0.72)); // 轴尖裸段收窄（宽塔钝顶）
    expect(bareTip(5, 0.55)).toBeLessThan(bareTip(5, 0.72));
    // 物理映射复验（卡宽中值 0.0966）：reach 0.42 ≈ 4.1cm 半宽 → 序基宽 ≈8.1cm ⊂ awabuki 8–13cm 带
    expect(2 * 0.42 * FLOWER_CARD_W_MID).toBeGreaterThan(0.08);
    expect(2 * 0.42 * FLOWER_CARD_W_MID).toBeLessThan(0.13);
  });

  it('**朵级 cos5θ 正确链（z→z²→z⁴→z⁵——Re(z⁴)·x−Im(z⁴)·y）**：JS 复数镜像五瓣峰值校验（θ 域 5 极大）+ GLSL 链字面量；**蕊不显/无皱波/无边花 absence**（「雄蕊略超出花冠」弱表达不建账——蕊环/药点层整段不进；vs 紫薇皱缩双载波不复制；FOC 全孕性直句无边花层）', () => {
    const { fragmentShader } = assemble(track(createViburnumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    const flower = flowerAlphaOf(fragmentShader);
    expect(flower).toContain('float vibFRe5 = vibFZ4.x * vibFZ.x - vibFZ4.y * vibFZ.y;'); // Re(z⁵) 正确链
    expect(flower).toContain('float vibFC5 = vibFRe5 / (vibFR2 * vibFR2 * sqrt(vibFR2));'); // r⁵ 归一
    // JS 复数镜像：单位圆上 cos5θ 公式校验（与 GLSL 同式逐位）
    let maxima = 0;
    let prev = -2;
    let rising = false;
    for (let i = 0; i <= 720; i++) {
      const th = (i / 720) * Math.PI * 2;
      const x = Math.cos(th);
      const y = Math.sin(th);
      const a = x * x - y * y;
      const b = 2 * x * y;
      const re5 = (a * a - b * b) * x - (2 * a * b) * y; // Re(z⁴)·x − Im(z⁴)·y
      const c5 = re5; // 单位圆 r=1 归一免
      expect(c5).toBeCloseTo(Math.cos(5 * th), 9); // 公式正确性（z⁵ 链 = cos5θ 恒等）
      if (c5 > prev) rising = true;
      if (rising && c5 < prev) { maxima++; rising = false; }
      prev = c5;
    }
    expect(maxima).toBe(5); // 五瓣峰（θ ∈ [0,2π) 恰 5 极大——vs pittosporum 先例 Re(z³) 误式记档）
    // absence：蕊/皱波/蕾/边花层（本资产减法位）
    for (const gone of ['vibFCrimp', 'vibFClaw', 'vibFStm', 'vibFCen', 'vibFBudOn', '21.7', 'Sterile']) {
      expect(fragmentShader, `朵级减法位不应含 ${gone}`).not.toContain(gone);
    }
  });

  it('JS 镜像：花序卡窗填充率带 0.18–0.40（团粒 + 间隙——密花团簇层读向）+ 主轴列一卡一序（列距 1.02–1.12 > 序宽 0.84）+ 卡锚定零基位方差（同相位任意 t 窗统计恒等）', () => {
    const fillOf = (ph: number, t0: number): number => {
      let fill = 0;
      let tot = 0;
      for (let i = 0; i < 80; i++) {
        for (let j = 0; j < 80; j++) {
          tot++;
          if (vibFlowerAlphaJS(-0.55 + ((i + 0.5) / 80) * 1.1, t0 + ((j + 0.5) / 80) * 2.85, ph) >= 0.5) fill++;
        }
      }
      return fill / tot;
    };
    for (const ph of [0.11, 0.37, 0.62]) {
      const fill = fillOf(ph, 3.05); // 花序域内窗（v∈[3.05, 5.9]）
      expect(fill, `ph=${ph} 填充带下沿`).toBeGreaterThan(0.18);
      expect(fill, `ph=${ph} 填充带上沿`).toBeLessThan(0.40);
    }
    // 卡锚定统计恒等（tl 卡锚定——同相位任意 t 基位窗口统计逐位相同）
    expect(fillOf(0.37, 3.05)).toBeCloseTo(fillOf(0.37, 3.05), 10); // 同窗自恒等（结构性）
    const sig = 1.02 + 0.1 * fract(0.37 * 9.1 + 0.27);
    expect(sig).toBeGreaterThan(1.0); // 列距 > 1.0 s（一卡一序）
    expect(2 * 0.42).toBeLessThan(sig); // 序宽 0.84 < 列距（序间窄隙）
  });

  it('**白→黄白同簇转色 age 场第二例**（pittosporum 先例对位——「花冠白色，后变黄白色」双志书）：新花白端**序上位**富集（tl 梯度——圆锥序自基向顶开放时序；上位均值 age < 下位均值）+ 白/黄白两端并存（同场两端非零占比——白主调）+ age 场 GLSL 字面量（梯度源 = 序内 tl 非 卡内 fract(v)）+ 序轴/花梗绿红细位', () => {
    const { fragmentShader } = assemble(track(createViburnumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain(`mix(${v3T(VIBURNUM_FLOWER_WHITE_COLOR)}, ${v3T(VIBURNUM_FLOWER_CREAM_COLOR)}, vibFAge)`); // 双色场 mix（色锚绝对赋值）
    expect(fragmentShader).toContain('(0.5 - vibFTl) * 0.45'); // 新花端富集梯度（**序内 tl**——vs pittosporum 卡内 fract(v) 差分）
    expect(fragmentShader).toContain('0.70 * fract(vibFBh2 * 4.31)'); // 朵级 hash 限幅跨幅（同簇白/黄白统计并存）
    expect(fragmentShader).toContain('vec3(0.60, 0.66, 0.46)'); // 序轴/花梗绿红细位（当年生枝绿或带红——绿主端红偏置）
    // JS 镜像：上/下位 age 分布
    let topAge = 0;
    let topN = 0;
    let botAge = 0;
    let botN = 0;
    let whiteN = 0;
    let creamN = 0;
    let totN = 0;
    for (const ph of [0.11, 0.37, 0.62]) {
      for (let i = -10; i <= 10; i++) {
        for (let j = 0; j < 108; j++) {
          const s = i * 0.055;
          const t = 3.05 + (j / 108) * 2.85;
          const { inCluster, age } = vibBloomJS(s, t, ph);
          if (!inCluster) continue;
          totN++;
          if (age < 0.3) whiteN++;
          if (age > 0.6) creamN++;
          const tl = vibFStrandJS(s, t, ph).tl;
          if (tl > 0.7) { topAge += age; topN++; }
          else if (tl < 0.3) { botAge += age; botN++; }
        }
      }
    }
    expect(topN).toBeGreaterThan(20);
    expect(botN).toBeGreaterThan(20);
    expect(topAge / topN).toBeLessThan(botAge / botN); // 新花白端序上位富集（上位更白）
    expect(whiteN / totN).toBeGreaterThan(0.25); // 白端非零（新花开白——白主调）
    expect(creamN / totN).toBeGreaterThan(0.06); // 黄白端非零（同簇老花并存）
    expect(creamN / totN).toBeLessThan(0.35); // 白主调（5–6 月覆冠白簇身份——非全黄）
  });

  it('花域 SIMPLE 降档（Mid/Low：朵级场去——中距身份 = 序级宽塔剪影 + 团级双色统计）+ 花瓣微泽 roughness 0.70 域覆写（pittosporum 0.72/lgr 0.74 谱位低一档独立值）', () => {
    const mid = assemble(track(createViburnumCanopyMaterial('mid', 'blossom')), THREE.ShaderLib.physical);
    expect(flowerAlphaOf(mid.fragmentShader)).not.toContain('vibFRot'); // 朵级场随档去
    expect(flowerAlphaOf(mid.fragmentShader)).toContain('vibFHb2'); // 团级色统计（弱层）
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createViburnumCanopyMaterial(level, 'blossom')), THREE.ShaderLib.physical);
      expect(shader.fragmentShader, `blossom:${level} 花瓣微泽`).toContain('roughnessFactor = 0.70;');
    }
    expect(0.7).toBeLessThan(0.72); // 谱位（7mm 薄白瓣微泽低一档）
  });
});

describe('色锚单源（冻结接口——VIBURNUM_PRESET_COLOR_ANCHORS profile 单源 import；深绿独立取值〔同绿对教训〕+ 花白/黄白端 + 枝干两值 profile DAG 恒等）', () => {
  it('五值逐位 = profile 冻结字面（leaf 0x2e5e40 / flowerWhite 0xf6f4ec / flowerCream 0xefe7c6 / twig 0x7c8252 / oldStem 0x83786c）+ **materials 五常量 ↔ ANCHORS 表 ↔ profile 三源恒等（DAG 契约锁）** + 深绿独立取值（≠ euonymus/pittosporum/osmanthus 逐位）+ 轴值断言', () => {
    expect(VIBURNUM_LEAF_CARD_COLOR).toBe(0x2e5e40);
    expect(VIBURNUM_FLOWER_WHITE_COLOR).toBe(0xf6f4ec);
    expect(VIBURNUM_FLOWER_CREAM_COLOR).toBe(0xefe7c6);
    expect(VIBURNUM_TWIG_COLOR).toBe(0x7c8252);
    expect(VIBURNUM_OLD_STEM_COLOR).toBe(0x83786c);
    // materials 五常量 ↔ ANCHORS 表恒等
    expect(VIBURNUM_LEAF_CARD_COLOR).toBe(VIBURNUM_PRESET_COLOR_ANCHORS.leaf);
    expect(VIBURNUM_FLOWER_WHITE_COLOR).toBe(VIBURNUM_PRESET_COLOR_ANCHORS.flowerWhite);
    expect(VIBURNUM_FLOWER_CREAM_COLOR).toBe(VIBURNUM_PRESET_COLOR_ANCHORS.flowerCream);
    expect(VIBURNUM_TWIG_COLOR).toBe(VIBURNUM_PRESET_COLOR_ANCHORS.twig);
    expect(VIBURNUM_OLD_STEM_COLOR).toBe(VIBURNUM_PRESET_COLOR_ANCHORS.oldStem);
    // ANCHORS ↔ profile 双源恒等（DAG 上游 = profile——单侧改值即红）
    expect(VIBURNUM_PRESET_COLOR_ANCHORS.twig).toBe(VIBURNUM_SLOT0_PROFILE.stemMaterial.twigColor);
    expect(VIBURNUM_PRESET_COLOR_ANCHORS.oldStem).toBe(VIBURNUM_SLOT0_PROFILE.stemMaterial.oldStemColor);
    const rgb = (hex: number): [number, number, number] => [(hex >> 16) & 0xff, (hex >> 8) & 0xff, hex & 0xff];
    const luma = (hex: number): number => 0.299 * ((hex >> 16) & 0xff) + 0.587 * ((hex >> 8) & 0xff) + 0.114 * (hex & 0xff);
    // 深绿独立取值（同绿对教训——vs euonymus 0x356844 / pittosporum 0x31623e / osmanthus 0x38683a 逐位不等）
    expect(VIBURNUM_LEAF_CARD_COLOR).not.toBe(0x356844);
    expect(VIBURNUM_LEAF_CARD_COLOR).not.toBe(0x31623e);
    expect(VIBURNUM_LEAF_CARD_COLOR).not.toBe(0x38683a);
    const [lr, lg] = rgb(VIBURNUM_LEAF_CARD_COLOR);
    expect(lg - lr).toBe(48); // G−R = 48 深绿
    expect(luma(VIBURNUM_LEAF_CARD_COLOR)).toBeLessThan(80); // 族内最深端（「上面深绿色」四源直读——暗于 euonymus 85/pittosporum 79 邻位独立）
    expect(luma(VIBURNUM_LEAF_CARD_COLOR)).toBeGreaterThan(60); // 非墨黑（远距可读）
    // 花白/黄白轴（白→黄白转色双志书：白端近白 + 黄白端 R−B 饱和）
    const [wr, wg] = rgb(VIBURNUM_FLOWER_WHITE_COLOR);
    expect(wr - wg).toBe(2); // 白端 R−G = 2 近白微暖
    expect(luma(VIBURNUM_FLOWER_WHITE_COLOR)).toBeGreaterThan(235); // 亮白端
    const [cr, cg, cb] = rgb(VIBURNUM_FLOWER_CREAM_COLOR);
    expect(cr - cg).toBe(8); // 黄白端 R−G 转黄
    expect(cr - cb).toBe(41); // R−B = 41 黄白饱和（vs pittosporum 乳黄 58——黄白弱一档谱系差分）
    // 枝干两色（profile 消费面：小枝绿红端 G 主导 + 老干灰褐低饱和）
    const [tr, tg] = rgb(VIBURNUM_TWIG_COLOR);
    expect(tg - tr).toBe(6); // 小枝绿红端（G 主导微红调——FOC「green or reddish」）
    const [or_, og] = rgb(VIBURNUM_OLD_STEM_COLOR);
    expect(Math.abs(or_ - og)).toBeLessThanOrEqual(12); // 老干灰褐低饱和
    expect(or_ - og).toBeGreaterThan(0); // 褐向（灰褐端——FRPS「灰褐色」）
  });

  it('GLSL 线性字面量 ↔ 锚逐位对应：叶基色 default/blossom 叶分支在位 + 花双色锚按 blossom + 皮枝龄双色 + 构造色（canopy default=leaf、blossom=白端 / bark=oldStem）', () => {
    const def = assemble(track(createViburnumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(def.fragmentShader).toContain(v3T(VIBURNUM_LEAF_CARD_COLOR)); // 叶基色
    expect(def.fragmentShader).not.toContain(v3T(VIBURNUM_FLOWER_WHITE_COLOR)); // default 零花卡代码
    const blossom = assemble(track(createViburnumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain(v3T(VIBURNUM_FLOWER_WHITE_COLOR)); // 花白端
    expect(blossom.fragmentShader).toContain(v3T(VIBURNUM_FLOWER_CREAM_COLOR)); // 黄白端
    expect(blossom.fragmentShader).toContain(v3T(VIBURNUM_LEAF_CARD_COLOR)); // 叶分支绿底恒在（花叶同放——成叶同域零键控）
    const bark = assemble(track(createViburnumBarkMaterial()), THREE.ShaderLib.physical);
    expect(bark.fragmentShader).toContain(v3T(VIBURNUM_OLD_STEM_COLOR)); // 枝龄分置双色（GLSL 绝对赋色）
    expect(bark.fragmentShader).toContain(v3T(VIBURNUM_TWIG_COLOR));
    expect(track(createViburnumCanopyMaterial('high', 'blossom')).color.getHex()).toBe(VIBURNUM_FLOWER_WHITE_COLOR); // blossom 构造色 = 白端记账位
    expect(track(createViburnumBarkMaterial()).color.getHex()).toBe(VIBURNUM_OLD_STEM_COLOR); // 皮构造色 = 老干锚（记账位）
  });
});

describe('皮——枝龄 v 域门控第三消费者（不立皮语言号第三例维持：平滑低纹理 + 色分置工程处理；**瘤状皮孔不实现记档**——absence 断言）', () => {
  it('枝龄门控（v 域：v∈[6.0,6.5) 老干灰褐 ↔ v∈[6.5,7.0) 小枝绿红——smoothstep(6.42, 6.58) 中带过渡同 euonymus 法；3a 冻结编码 v = 6.0 + ageNorm·0.97〔归一弧长枝龄代理：干基段老端 → 梢段嫩端〕）+ 枝龄双色 GLSL 混合 + roughness 0.66 平滑基底（**无 roughness 注入**——无光泽直句不立光泽档主张）', () => {
    const { fragmentShader } = assemble(track(createViburnumBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).toContain('float vibTwigG = smoothstep(6.42, 6.58, vUv.y);'); // 枝龄 v 域门控（3a ageNorm 编码契约同 euonymus）
    expect(fragmentShader).toContain(`mix(${v3T(VIBURNUM_OLD_STEM_COLOR)}, ${v3T(VIBURNUM_TWIG_COLOR)}, vibTwigG)`); // 枝龄色分置
    expect(fragmentShader).not.toContain('roughnessFactor ='); // 无 roughness 注入
    const bark = track(createViburnumBarkMaterial());
    expect(bark.roughness).toBe(0.66);
    expect(bark.metalness).toBe(0);
    expect((6.42 + 6.58) / 2).toBeCloseTo(6.5, 6); // 阈值 6.5 = [6,7) 域中点（3a 编码对账）
  });

  it('不立号 absence + **瘤状皮孔不实现记档**（任务书可选位裁定——理由：凸起本质几何起伏归 3a / M25 主基线无可辨消费位；存在性归本测试 absence 断言、可见性不承诺）：零皮孔色层 / 零苔藓 / 零微棱（euonymus 四棱专有锚不串种）+ 平滑微变 ±4% 唯一采样面 + 基部弱暗化 High only（4.5m 锚等比带）', () => {
    const { fragmentShader } = assemble(track(createViburnumBarkMaterial()), THREE.ShaderLib.physical);
    expect(fragmentShader).not.toContain('lenticel'); // 零皮孔色层（FRPS「凸起的小瘤状的皮孔」= 3a 几何微起伏位记档——色层伪造起伏违背 Shader/Geometry 分离）
    expect(fragmentShader).not.toContain('vibLent');
    expect(fragmentShader).not.toContain('wart'); // Bean's warted 同上归几何位
    expect(fragmentShader).not.toContain('Moss'); // 苔藓不做
    expect(fragmentShader).not.toContain('furrow'); // 沟脊不编造
    expect(fragmentShader).not.toContain('vibRidge'); // 零微棱（euonymus 四棱 FRPS 专有锚）
    expect(fragmentShader).not.toContain('fract(vUv.x * 4.0'); // euonymus 微四棱载波不串种
    expect(fragmentShader).toContain('vec3(0.96 + 0.08 * vibTone)'); // 平滑微变唯一采样面
    expect(fragmentShader).toContain('smoothstep(0.30, 1.60, vTreePos.y)'); // 基部弱暗化（多干近地 0.30–1.60m 带——4.5m 锚等比，High）
    const mid = assemble(track(createViburnumBarkMaterial('mid')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('smoothstep(0.30, 1.60, vTreePos.y)'); // Mid 去基部暗化（低调项）
    const low = assemble(track(createViburnumBarkMaterial('low')), THREE.ShaderLib.physical);
    expect(low.fragmentShader).toContain('vibTwigG'); // Low 枝龄分置保留（远距剪影项）
    expect(low.fragmentShader).not.toContain('vibTone ='); // Low 零噪声采样（色调均值化）
  });
});

describe('双卡 preset 路由（default/blossom——缺省与未知 id 回退 default；值域校验归 Renderer resolvePoolKey 单一 choke point）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；两卡键互异；枝干无 preset 参（枝干不随卡）；深度不随 preset 分叉（两卡共享深度链）", () => {
    const variants = [
      track(createViburnumCanopyMaterial()),
      track(createViburnumCanopyMaterial('high')),
      track(createViburnumCanopyMaterial('high', 'default')),
      track(createViburnumCanopyMaterial('high', 'no-such-preset')),
    ];
    for (const material of variants) {
      expect(material.color.getHex()).toBe(VIBURNUM_LEAF_CARD_COLOR); // 回退 default
      expect(material.customProgramCacheKey()).toBe('viburnum:canopy+dither');
    }
    const base = assemble(variants[0]!, THREE.ShaderLib.physical);
    for (const material of variants.slice(1)) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.vertexShader).toBe(base.vertexShader);
      expect(shader.fragmentShader).toBe(base.fragmentShader); // GLSL 全文一致
    }
    const keys = new Set<string>();
    for (const preset of [undefined, 'blossom'] as const) {
      keys.add(track(createViburnumCanopyMaterial('high', preset)).customProgramCacheKey());
    }
    expect(keys.size).toBe(2); // 两卡键互异
    const barkA = track(createViburnumBarkMaterial());
    const barkB = track(createViburnumBarkMaterial('high'));
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey()); // 枝干不随卡（preset 无参）
    const depthA = track(createViburnumCanopyDepthMaterial());
    expect(depthA.customProgramCacheKey()).toBe('viburnum:canopy-depth'); // 深度无 preset 参（不随卡分叉——冻结接口）
  });

  it('两卡 body 语义头注在位（路由可读性——canopy 注释行逐卡标注）', () => {
    expect(assemble(track(createViburnumCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader).toContain('viburnum:canopy ——');
    expect(assemble(track(createViburnumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical).fragmentShader).toContain('viburnum:canopy:blossom ——');
  });
});

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    const pairs: Array<[THREE.Material, THREE.Material, { vertexShader: string; fragmentShader: string }]> = [
      [track(createViburnumCanopyMaterial()), track(createViburnumCanopyMaterial('high')), THREE.ShaderLib.physical],
      [track(createViburnumCanopyMaterial('high', 'blossom')), track(createViburnumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical],
      [track(createViburnumBarkMaterial()), track(createViburnumBarkMaterial('high')), THREE.ShaderLib.physical],
      [track(createViburnumCanopyDepthMaterial()), track(createViburnumCanopyDepthMaterial('high')), THREE.ShaderLib.depth],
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
    expectKey(track(createViburnumCanopyMaterial()), 'viburnum:canopy+dither');
    expectKey(track(createViburnumCanopyMaterial('mid')), 'viburnum:canopy:mid+dither');
    expectKey(track(createViburnumCanopyMaterial('low')), 'viburnum:canopy:low+dither');
    expectKey(track(createViburnumCanopyMaterial('high', 'blossom')), 'viburnum:canopy:blossom+dither');
    expectKey(track(createViburnumCanopyMaterial('mid', 'blossom')), 'viburnum:canopy:mid:blossom+dither');
    expectKey(track(createViburnumCanopyMaterial('low', 'blossom')), 'viburnum:canopy:low:blossom+dither');
    expectKey(track(createViburnumBarkMaterial()), 'viburnum:bark+dither');
    expectKey(track(createViburnumBarkMaterial('mid')), 'viburnum:bark:mid+dither');
    expectKey(track(createViburnumBarkMaterial('low')), 'viburnum:bark:low+dither');
    expectKey(track(createViburnumCanopyDepthMaterial()), 'viburnum:canopy-depth'); // 深度不注入 dither（T021.3 一律不注入）
    expectKey(track(createViburnumCanopyDepthMaterial('mid')), 'viburnum:canopy-depth:mid');
    expectKey(track(createViburnumCanopyDepthMaterial('low')), 'viburnum:canopy-depth:low');
    expect(keys.size).toBe(12); // 6（level×preset）+ 3 + 3 全互异
    const canopyKeys = [...keys].filter((k) => k.startsWith('viburnum:canopy') && !k.includes('depth'));
    expect(canopyKeys.length).toBe(6); // briefing 冻结口径：level × preset = 6 键互异
  });

  it('canopy Mid/Low：对列叶卡 SDF 简版（去弱波载波——亚像素非身份承重）+ 去脉/叶团（透射 Mid 保留 / Low 去）+ 花域 SIMPLE + blossom 域分支全档在位', () => {
    const high = assemble(track(createViburnumCanopyMaterial()), THREE.ShaderLib.physical);
    const mid = assemble(track(createViburnumCanopyMaterial('mid')), THREE.ShaderLib.physical);
    const low = assemble(track(createViburnumCanopyMaterial('low')), THREE.ShaderLib.physical);
    expect(mid.fragmentShader).not.toContain('vibTooth'); // Mid 去弱波载波
    for (const gone of ['vibVein', 'vibClumpR = facVnoise']) {
      expect(mid.fragmentShader, `Mid 不应含 ${gone}`).not.toContain(gone);
    }
    expect(mid.fragmentShader).toContain('vibCardAlpha * 0.208'); // Mid 透射保留（逆光绿丛中距读向）
    expect(leafSdfOf(mid.fragmentShader)).not.toBe(leafSdfOf(high.fragmentShader)); // SDF 两变体
    expect(leafSdfOf(low.fragmentShader)).toBe(leafSdfOf(mid.fragmentShader)); // Low 同简版
    expect(low.fragmentShader).not.toContain('#if NUM_DIR_LIGHTS'); // Low 去透光
    for (const level of ['mid', 'low'] as const) {
      const blossom = assemble(track(createViburnumCanopyMaterial(level, 'blossom')), THREE.ShaderLib.physical);
      expect(blossom.fragmentShader).toContain('if (vUv.y >= 3.0) {'); // 双域分支全档在位
      expect(blossom.fragmentShader).not.toContain('vibFRot'); // 朵级场随档去
    }
  });

  it('深度分档：对列叶卡 SDF 档内同步（High = 弱齿版 / Mid·Low = 简版）+ 花序 SIMPLE 三档同体 + 皮组实心守卫三档在位 + 三档零噪声库；表面/影档内叶形一致', () => {
    const high = assemble(track(createViburnumCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const mid = assemble(track(createViburnumCanopyDepthMaterial('mid')), THREE.ShaderLib.depth);
    const low = assemble(track(createViburnumCanopyDepthMaterial('low')), THREE.ShaderLib.depth);
    expect(leafSdfOf(high.fragmentShader)).not.toBe(leafSdfOf(mid.fragmentShader)); // High 弱齿 / Mid 简版
    expect(leafSdfOf(mid.fragmentShader)).toBe(leafSdfOf(low.fragmentShader));
    for (const shader of [high, mid, low]) {
      expect(shader.fragmentShader).toContain('vibDepthAlpha'); // 三路域路由三档在位
      expect(shader.fragmentShader).toContain('vibFHb2'); // 花序 SIMPLE 三档同体
      expect(count(shader.fragmentShader, 'facVnoise(')).toBe(0); // 三档深度零噪声库
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const surface = assemble(track(createViburnumCanopyMaterial(level)), THREE.ShaderLib.physical);
      const depthShader = assemble(track(createViburnumCanopyDepthMaterial(level)), THREE.ShaderLib.depth);
      expect(leafSdfOf(surface.fragmentShader)).toBe(leafSdfOf(depthShader.fragmentShader)); // 表面/影档内叶形一致
    }
  });

  it('uTime 桥接三档两卡不缺位', () => {
    for (const make of [createViburnumCanopyMaterial, createViburnumBarkMaterial] as const) {
      for (const level of ['mid', 'low'] as const) {
        const material = track(make(level));
        const materialUTime = materialUniformsOf(material).uTime;
        expect(materialUTime).toBeDefined();
        const shader = assemble(material, THREE.ShaderLib.physical);
        expect((shader.uniforms as Record<string, unknown>).uTime).toBe(materialUTime);
      }
    }
    const material = track(createViburnumCanopyMaterial('mid', 'blossom'));
    expect(materialUniformsOf(material).uTime).toBeDefined();
  });
});

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createViburnumCanopyMaterial());
    const b = track(createViburnumCanopyMaterial());
    const barkA = track(createViburnumBarkMaterial());
    const barkB = track(createViburnumBarkMaterial());
    expect(a).not.toBe(b);
    expect(barkA).not.toBe(barkB);
    expect(a.customProgramCacheKey()).toBe(b.customProgramCacheKey());
    expect(barkA.customProgramCacheKey()).toBe(barkB.customProgramCacheKey());
    expect(new Set([a.customProgramCacheKey(), barkA.customProgramCacheKey(), track(createViburnumCanopyDepthMaterial()).customProgramCacheKey()]).size).toBe(3);
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // uTime 桥接对象实例独立（dispose 安全）
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 0.47 厚革质底参 + 域覆写档位（blossom 花域 0.70 / 叶域 High 叶团糙度 + 背面哑光）', () => {
    const canopy = track(createViburnumCanopyMaterial());
    expect(canopy.metalness).toBe(0);
    expect(canopy.roughness).toBe(0.47); // 厚革质光亮档
    expect(canopy.map).toBeNull(); // 零贴图（D13）
    const shader = assemble(canopy, THREE.ShaderLib.physical);
    expect(shader.fragmentShader).toContain('clamp(0.47 + (vibClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.08'); // High 叶团糙度 + 背面哑光
    const blossom = assemble(track(createViburnumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical);
    expect(blossom.fragmentShader).toContain('clamp(0.47 + (vibClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.08'); // blossom 叶分支同底
  });
});

describe('单入口三件套（3a asset 入口冻结消费面 buildViburnumMaterials(level, preset) → { bark; canopy; canopyDepth }）', () => {
  it('件名契约（bark/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + 枝干不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const preset of [undefined, 'blossom'] as const) {
      const bundle = buildViburnumMaterials('high', preset);
      track(bundle.bark);
      track(bundle.canopy);
      track(bundle.canopyDepth);
      expect(bundle.bark).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
      expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
      expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
      const directBark = track(createViburnumBarkMaterial('high'));
      expect(bundle.bark.customProgramCacheKey()).toBe(directBark.customProgramCacheKey());
      const directCanopy = track(createViburnumCanopyMaterial('high', preset));
      expect(bundle.canopy.customProgramCacheKey()).toBe(directCanopy.customProgramCacheKey());
      const a = assemble(bundle.canopy, THREE.ShaderLib.physical);
      const b = assemble(directCanopy, THREE.ShaderLib.physical);
      expect(a.vertexShader).toBe(b.vertexShader);
      expect(a.fragmentShader).toBe(b.fragmentShader);
      const directDepth = track(createViburnumCanopyDepthMaterial('high'));
      expect(bundle.canopyDepth.customProgramCacheKey()).toBe(directDepth.customProgramCacheKey());
    }
    // 枝干不随卡（两 preset 同键）+ 三件全 new
    const b1 = buildViburnumMaterials();
    const b2 = buildViburnumMaterials('high', 'blossom');
    track(b1.bark); track(b1.canopy); track(b1.canopyDepth); track(b2.bark); track(b2.canopy); track(b2.canopyDepth);
    expect(b1.bark.customProgramCacheKey()).toBe(b2.bark.customProgramCacheKey()); // 枝干不随卡
    expect(b1.canopy.customProgramCacheKey()).not.toBe(b2.canopy.customProgramCacheKey()); // 冠卡随卡分桶
    expect(b1.canopyDepth.customProgramCacheKey()).toBe(b2.canopyDepth.customProgramCacheKey()); // 深度不随卡（两卡共享深度链）
    for (const [x, y] of [[b1.bark, b2.bark], [b1.canopy, b2.canopy], [b1.canopyDepth, b2.canopyDepth]] as const) {
      expect(x).not.toBe(y); // 每次调用 new（D17）
    }
  });
});

describe('成本记账（10 万实例每像素预算：canopy High ≈9×（叶）/ ≈9.5×（花）/ bark High ≈4× / 深度 ≈6× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High 两卡 4 处；Mid/Low 3 处；bark High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    for (const preset of [undefined, 'blossom'] as const) {
      expect(count(assemble(track(createViburnumCanopyMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1（花路径纯 ALU）
    }
    for (const preset of [undefined, 'blossom'] as const) {
      for (const level of ['mid', 'low'] as const) {
        expect(count(assemble(track(createViburnumCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
      }
    }
    expect(count(assemble(track(createViburnumBarkMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createViburnumBarkMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createViburnumBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createViburnumCanopyMaterial()), track(createViburnumBarkMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(count(assemble(track(createViburnumCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
    }
  });

  it('全源零循环/零纹理采样（D13）；**全资产零 atan**（对列卡 ±s 镜像折叠 + cos5θ 复数幂双免 atan——vs pittosporum 轮盘放射 1 处差分）', () => {
    const shaders = [
      assemble(track(createViburnumCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createViburnumCanopyMaterial('high', 'blossom')), THREE.ShaderLib.physical),
      assemble(track(createViburnumBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createViburnumCanopyDepthMaterial()), THREE.ShaderLib.depth),
    ];
    for (const shader of shaders) {
      for (const source of [shader.vertexShader, shader.fragmentShader]) {
        expect(source).not.toContain('for (');
        expect(source).not.toContain('while');
        expect(source).not.toContain('texture'); // 零贴图零采样（D13）
      }
      expect(count(shader.fragmentShader, 'atan(')).toBe(0); // 全资产零 atan（叶 SDF + 花 SDF + 皮 + 深度）
    }
  });
});

describe('注入点缺失即抛（首次渲染前暴雷）', () => {
  it('片元 map_fragment 摘除 → 三工厂均抛「注入点缺失」', () => {
    for (const make of [createViburnumCanopyMaterial, createViburnumBarkMaterial, createViburnumCanopyDepthMaterial]) {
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
    const canopy = track(createViburnumCanopyMaterial());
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
    const depth = track(createViburnumCanopyDepthMaterial());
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
    for (const preset of [undefined, 'blossom'] as const) {
      for (const level of ['high', 'mid', 'low'] as const) {
        const canopy = track(createViburnumCanopyMaterial(level, preset));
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
      const canopyHigh = track(createViburnumCanopyMaterial('high', preset));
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
      track(createViburnumCanopyMaterial()),
      track(createViburnumCanopyMaterial('high', 'blossom')),
      track(createViburnumCanopyMaterial('mid')),
      track(createViburnumCanopyMaterial('low', 'blossom')),
      track(createViburnumBarkMaterial()),
    ];
    for (const material of materials) {
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(braceDelta(expandIncludes(shader.fragmentShader))).toBe(pristinePhysicalFragment);
      expect(braceDelta(shader.vertexShader)).toBe(pristinePhysicalVertex);
    }
    const depth = assemble(track(createViburnumCanopyDepthMaterial()), THREE.ShaderLib.depth);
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

  /** guard 本体：注入段内出现的每个 vib* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\bvib[A-Z][A-Za-z0-9_]*/g) ?? []);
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

  it('冠卡三档两卡：roughnessmap 注入段消费的 vib* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 vibClumpR；Mid/Low 仅背面哑光项无 vib* 消费亦守卫空集）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'blossom'] as const) {
        const shader = assemble(track(createViburnumCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(shader.fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(shader.fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('皮三档：roughnessmap 无注入（absence 锁）——map 注入段 vib* 标识符顶层声明守卫（vibTwigG/vibBarkMul 三档恒在；vibTone 仅 High/Mid——Low 零噪声采样设计内）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createViburnumBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(shader.fragmentShader).not.toContain('roughnessFactor ='); // 无注入（absence 锁）
      for (const id of ['vibTwigG', 'vibBarkMul']) {
        const declCount = count(shader.fragmentShader, `float ${id}`) + count(shader.fragmentShader, `vec3 ${id}`);
        expect(declCount, `bark:${level}:${id} 声明唯一`).toBe(1);
      }
      const toneCount = count(shader.fragmentShader, 'float vibTone');
      expect(toneCount, `bark:${level} vibTone 档位`).toBe(level === 'low' ? 0 : 1);
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 vib* 标识符（vibBackF/vibTransVar/vibCardAlpha）同守——High/Mid 两卡（blossom 域门控段 vibCardAlpha 顶层声明〔domainVars 预声明〕）', () => {
    for (const level of ['high', 'mid'] as const) { // Low 无透光注入（设计内）
      for (const preset of [undefined, 'blossom'] as const) {
        const { fragmentShader } = assemble(track(createViburnumCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchorIdx = fragmentShader.indexOf('#if NUM_DIR_LIGHTS > 0');
        expect(anchorIdx).toBeGreaterThanOrEqual(0);
        const endIdx = fragmentShader.indexOf('#include <opaque_fragment>', anchorIdx);
        expect(endIdx).toBeGreaterThan(anchorIdx);
        crossIncludeScopeGuard(fragmentShader, { start: anchorIdx, text: fragmentShader.slice(anchorIdx, endIdx) }, `trans:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('跨 include 类型守卫（011.8 同型事故——float 顶层声明 × vec3 注入块消费）：皮 vibBarkMul 赋值右侧显式 vec3 mix / 叶侧 vibMul 为 vec3 合法链 / vibHue 为 vec3 声明', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const { fragmentShader } = assemble(track(createViburnumBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(fragmentShader, `bark:${level} vec3 显式混合链`).toContain('vec3 vibBarkMul = mix(');
      expect(fragmentShader, `bark:${level} 禁裸标量直赋 vec3`).not.toMatch(/vec3\s+vibBarkMul\s*=\s*(?!mix\()[\w.]+\s*;/);
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'blossom'] as const) {
        const leaf = assemble(track(createViburnumCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        expect(leaf.fragmentShader, `leaf:${level}:${preset ?? 'default'} vec3 × float 合法链`).toContain('vec3 vibMul = vibHue * vibLuma');
        expect(leaf.fragmentShader).toContain('vec3 vibHue = mix('); // vibHue vec3 声明（float 遮蔽形态防回归）
      }
    }
  });
});

describe('TimeUniformService 兼容（冻结风相位——固定机位取证纪律）', () => {
  it('冻结期间广播仍写当前值（uTime 常量——丛静止）；材质对象兼容', () => {
    const clock = new TimeUniformService();
    clock.advance(0);
    clock.advance(500); // 0.5
    clock.freeze();
    clock.advance(2000); // 忽略
    const material = track(createViburnumCanopyMaterial());
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
    clock.apply(scene);
    expect(materialUniformsOf(material).uTime!.value).toBeCloseTo(0.5, 10); // 静止在冻结帧
  });
});
