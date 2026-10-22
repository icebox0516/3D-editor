/**
 * tests/runtime/procedural/tree/iris/irisMaterials.test.ts —— 鸢尾草本材质
 * fan 剑叶卡 / 葶系统卡（茎生叶+苞片共域）/ 葶顶朵级垂瓣旗瓣花卡 / 葶管 /
 * 冠卡影深度材质测试（T015.1 Step 3b，对称 nerium/gardenia Materials 测试
 * 范式：真实 THREE.ShaderLib 源组装，静态字符串断言 + SDF 数值锚 JS 镜像，
 * 零 WebGL；build()/资产入口归 3a 侧资产测试，此处不覆盖）。
 *
 * **五者准入记档（新 family 首例材质语义面——草本族首成员）**：
 * ①**剑叶 SDF 新形位**（宽剑形纺锤包络：中部略宽峰中带 pw 0.94–1.04 + 基部
 * 鞘状 floor 0.62·hw 精确结构位 + 顶端渐尖-短渐尖 1.20–1.44 + **全缘零齿载波
 * absence 锁**〔种级无明写三源构成记档——pittosporum 锁谱草本谱续〕+ 平行纵
 * 脉弱表达 High only 色层位〔Nv 8–12 × 0.025 亚像素弱档〕）；
 * ②**花型谱系第十一式——垂瓣/旗瓣双层异姿态复合场**（裁定 4 双层复合场路径：
 * 双 z³ 正确链〔瓣基数 3 族内首例〕+ 60° 错相位互生轮〔1.0472 字面〕+ 峰位锚定
 * 下/上〔−π/2 基相位 + 微旋 ±0.24 禁全周〕+ 异姿态方向偏置〔垂瓣 +10% / 旗瓣
 * +5%——r_eff 方向偏置项〕+ RbF 恒 > RbS〔0.41–0.45 > 0.36–0.40 结构性保证〕+
 * retuse 顶端微凹〔pet⁹ 高通门 × 减边 0.045〕）+ **花柱淡蓝第三层色层位非
 * alpha 位**（disc = max(EdgeF, EdgeS) 不含 RadY——nerium 副花冠族判例同位）
 * + 白鸡冠冠饰线〔pet⁶ 中脉窄门 × 径带 × sin(r·88) 锯齿外缘〕+ 深斑驳 + 黄药
 * 点弱表达位 + 同花深浅双谱 var；
 * ③**四域卡组 v 域门控**（IRIS_CARD_V_DOMAINS 单源——fan [0,2.97] ∥ 葶系统卡
 * [3.0,5.95] ∥ 葶管 [6.0,6.97] ∥ 花卡 [7.0,9.95]，路由阈值 3.0/6.0/7.0 五处
 * 消费面：canopy 分支 / 深度三路 / 风动卡种路由 / 透射域路由 / fat 域门）；
 * ④**风动草本参数档**（整丛缓摆 0.020 × 1.60Hz〔相对摆幅 5.1% 草本放大〕+
 * 树高锚 0.39m 同源〔×2.5641——profile slot-0 域中值直读〕+ 快颤三档卡种域路由
 * 〔fan 大摆幅 ≤26mm / 葶系统卡 ≤10mm / 花卡 ≤4.5mm——uv.y 阈值 3.0/7.0〕）
 * ——aSeed/aBend 契约字段零改动；
 * ⑤**014.10R 两公共修强制消费**（单朵卡心锚定 Site 结构〔iriFS/iriFT/iriFPh
 * 三参 + fract(s_c·4093.7) 散列 + present 恒 1〕+ 花域 fat 对称阈补偿〔对称窗
 * + 窗宽钳 1 + 域门 step(7.0, vUv.y)〕——gardenia 修复先例测试锁同型；白瓣
 * 短波吸收不适用记档 absence 锁〔蓝紫 albedo 结构性免疫〕）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 + 花括号
 * 配平 + 免循环/零纹理/全资产零 atan）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约：草本参数档字面 + 三档两卡同源 + 葶管 aBend 恒 0 语义 + 零除 aSeed；
 * - 卡 uv 契约与深度：canopy alphaTest 0.5 + A2C + DoubleSide；叶/葶系统卡
 *   u = 卡内横向坐标〔014.1 族规范〕/ 花卡 u = 卡心横向锚 s_c〔014.10R〕+
 *   IRIS_FLOWER_CARD_W_MID 几何单源对账（0.12 = 0.10 主锚 + 0.02 余量）+
 *   深度三路域路由 + abs 守卫 + 表面/深度 SDF 单一来源逐字相等；
 * - 剑叶 SDF：结构字面量 + 全缘 absence + JS 镜像形位（峰位/鞘基/渐尖/镜像/
 *   变奏/覆盖带）+ 叶色面（纵脉 High only + 二面色差 absence + 背面糙度 +
 *   丛内自遮蔽）；
 * - 葶系统卡配方：苞绿基色〔合并对账记档②〕+ 膜质缘带 High only 域级弱层；
 * - 朵级花卡 SDF：结构字面量 + JS 镜像（c3 代数恒等 / 3+3 峰计数 / 峰位锚定
 *   / 姿态偏置 / Rb 域序 / retuse / 冠饰-斑驳-药点存在性 / 双谱统计 / 求值链
 *   total 化）+ Mid/Low SIMPLE 降档；
 * - 色锚单源（冻结字面 + 常量↔ANCHORS 双源恒等 + 轴值断言 + 绝对赋值 ⊆
 *   ANCHORS 表 + crown 双键零 GLSL 消费）；
 * - 葶管材质：光滑单色 + 无枝龄门控 + 零皮孔沟脊 + 三档；
 * - 双卡 preset 路由（未知 id 回退 default）+ 12 键互异 + 分档实装 + 单入口
 *   三件套等价；
 * - program 键纪律与工厂所有权（D17）；成本记账；注入点缺失即抛；结构完整性。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../../src/runtime/services/TimeUniformService';
import {
  buildIrisMaterials,
  createIrisCanopyDepthMaterial,
  createIrisCanopyMaterial,
  createIrisScapeMaterial,
  IRIS_ANTHER_YELLOW_COLOR,
  IRIS_BRACT_COLOR,
  IRIS_CARD_V_DOMAINS,
  IRIS_CREST_WHITE_COLOR,
  IRIS_FLOWER_CARD_W_MID,
  IRIS_FLOWER_DEEP_COLOR,
  IRIS_FLOWER_VIOLET_COLOR,
  IRIS_LEAF_CARD_COLOR,
  IRIS_PRESET_COLOR_ANCHORS,
  IRIS_SCAPE_COLOR,
  IRIS_STYLE_BLUE_COLOR,
} from '../../../../../src/runtime/procedural/tree/iris/irisMaterials';
import {
  IRIS_CARD_V_DOMAINS as IRIS_CARD_V_DOMAINS_FROM_GEOMETRY,
  IRIS_FLOWER_CARD_W_MID as IRIS_FLOWER_CARD_W_MID_FROM_GEOMETRY,
} from '../../../../../src/runtime/procedural/tree/iris/irisGeometry';
import { IRIS_SLOT0_PROFILE } from '../../../../../src/runtime/procedural/tree/iris/irisShapeProfile';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF/结构函数全文（单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float iriLeafAlpha(');
const flowerAlphaOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float iriFlowerAlpha(');
const siteOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'vec4 iriFSite(');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const step = (edge: number, x: number): number => (x < edge ? 0 : 1);
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧同式——GLSL 五位截断字面量） */
const FAN_LEAF_INV_SPAN_GLSL = 0.3367; // fmt(1/2.97)
const SCAPE_CARD_INV_SPAN_GLSL = 0.33898; // fmt(1/2.95)
const FLOWER_V_CENTER = 8.475; // (7.0 + 9.95) / 2 卡心 v
const FLOWER_V_TO_S_GLSL = 0.33898; // fmt(1/2.95)——花卡纵向折算 ASP2
const HASH_SCATTER = 4093.7; // s_c 散列预处理系数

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
 * 剑叶覆盖率 JS 镜像（与 IRI_LEAF_SDF 逐式对应——**单一变体三档同体**）：
 * r = aLeafRand 逐卡常值；(u, v) = 卡 uv（u ∈ [0,1] 卡内横向空间坐标 / v = 域
 * 原始坐标——fan [0,2.97] 与葶系统卡 [3.0,5.95] 两域各自归一 lv）。
 */
function irisLeafAlphaJS(r: number, u: number, v: number): {
  a: number; env: number; floorW: number; width: number; lw: number; lvN: number;
  hwm: number; pw: number; eb: number; apex: number; h1: number;
} {
  const s = u - 0.5;
  const ln = mix(v * FAN_LEAF_INV_SPAN_GLSL, (v - 3.0) * SCAPE_CARD_INV_SPAN_GLSL, step(3.0, v));
  const lvN = clamp(ln, 0, 1);
  const h1 = fract(r * 7.31);
  const hwm = 0.40 + 0.06 * fract(h1 * 4.13);
  const pw = 0.94 + 0.10 * fract(h1 * 6.17);
  const eb = 0.88 + 0.10 * fract(h1 * 5.29);
  const apex = 1.20 + 0.24 * fract(h1 * 8.37);
  const env = hwm * Math.pow(Math.sin(Math.PI * Math.pow(lvN, pw)), mix(eb, apex, smoothstepJS(0.30, 0.94, lvN)));
  const floorW = hwm * 0.62 * (1 - smoothstepJS(0.03, 0.17, lvN));
  const width = Math.max(env, floorW);
  const edge = width - Math.abs(s);
  const lw = clamp(Math.abs(s) / Math.max(width, 0.0001), 0, 1.5);
  const a = clamp(edge / 0.022 + 0.5, 0, 1);
  return { a, env, floorW, width, lw, lvN, hwm, pw, eb, apex, h1 };
}

/**
 * 朵级垂瓣/旗瓣双层异姿态花卡场 JS 镜像（与 IRI_FLOWER_ALPHA 逐式对应）：
 * ph = 卡心横向锚 s_c（uv.u 同值双消费）；(sVal, tVal) = 方案 A 横向坐标 + 卡
 * v 原始域。**单朵卡心锚定**：bx = s − s_c / by = (t − 8.475)·ASP2 / hash 源 =
 * fract(s_c·4093.7) / present 恒 1（株级疏布归 3a 人口层）。opts.c3FOverride
 * 模拟编译器越界路径（014.10R 求值链 total 化测试锚）。
 */
function irisFlowerCoreJS(ph: number, sVal: number, tVal: number, opts?: { c3FOverride?: number; c3SOverride?: number }): {
  hm: number; bx: number; by: number; d: number; petF: number; petS: number; c3F: number; c3S: number;
  af: number; as: number; rot0: number; rbF: number; rbS: number; rbY: number; kfF: number; kfS: number;
  radF: number; radS: number; radY: number; rn: number; retuse: number; edgeF: number; edgeS: number;
  styleCov: number; fallCov: number; stdCov: number; crest: number; mott: number; anth: number;
  alpha: number; iriVar: number;
} {
  const hm = fract(ph * HASH_SCATTER);
  const present = 1;
  const bx = sVal - ph;
  const by = (tVal - FLOWER_V_CENTER) * FLOWER_V_TO_S_GLSL;
  const d = Math.hypot(bx, by);
  const rg = Math.max(d, 0.0001);
  const iriVar = present * clamp(0.35 + (fract(hm * 3.71) - 0.5) * 0.70 + (fract(hm * 5.53) - 0.5) * 0.30, 0, 1);
  const rbF = 0.41 + 0.04 * fract(hm * 6.11);
  const rbS = 0.36 + 0.04 * fract(hm * 4.31);
  const rbY = 0.28 + 0.03 * fract(hm * 8.13);
  const kfF = 0.26 + 0.06 * fract(hm * 7.47);
  const kfS = 0.20 + 0.05 * fract(hm * 9.23);
  const rot0 = (fract(hm * 5.77) - 0.5) * 0.48;
  // —— 外轮垂瓣场（z³ 正确链；峰位锚定向下 −π/2 + 微旋）——
  const af = -1.5708 + rot0;
  const cf = Math.cos(af);
  const sf = Math.sin(af);
  const zfx = bx * cf + by * sf;
  const zfy = by * cf - bx * sf;
  const re3F = (zfx * zfx - zfy * zfy) * zfx - (2 * zfx * zfy) * zfy;
  const r2F = Math.max(bx * bx + by * by, 0.000001);
  const c3FRaw = opts?.c3FOverride !== undefined ? opts.c3FOverride : re3F / (r2F * Math.sqrt(r2F));
  const c3F = clamp(c3FRaw, -1, 1); // cos3θ 显式界（014.10 修复轮同型）
  const petF = clamp(0.5 + 0.5 * c3F, 0, 1); // 三瓣波显式界 [0,1]
  // —— 内轮旗瓣场（+60° 错相位 = 3+3 互生轮；z³ 同链独立旋转）——
  const as = af + 1.0472;
  const cs = Math.cos(as);
  const ss = Math.sin(as);
  const zsx = bx * cs + by * ss;
  const zsy = by * cs - bx * ss;
  const re3S = (zsx * zsx - zsy * zsy) * zsx - (2 * zsx * zsy) * zsy;
  const r2S = Math.max(bx * bx + by * by, 0.000001);
  const c3SRaw = opts?.c3SOverride !== undefined ? opts.c3SOverride : re3S / (r2S * Math.sqrt(r2S));
  const c3S = clamp(c3SRaw, -1, 1);
  const petS = clamp(0.5 + 0.5 * c3S, 0, 1);
  // —— 异姿态方向偏置（裁定 4 核心项：垂瓣下垂向 +10% / 旗瓣上位 +5%）——
  const dn = clamp(-by / rg, 0, 1);
  const up = clamp(by / rg, 0, 1);
  const radF = rbF * (1 + 0.10 * dn * Math.pow(petF, 3)) * (kfF + (0.94 - kfF) * Math.pow(petF, 0.60));
  const radS = rbS * (1 + 0.05 * up * Math.pow(petS, 3)) * (kfS + (0.92 - kfS) * Math.pow(petS, 1.12));
  const rn = d / Math.max(rbF, 0.0001);
  const retuse = Math.pow(petF, 9) * smoothstepJS(0.88, 0.96, rn); // 高通门：rn ≥ 0.96 恒减边
  const edgeF = radF - d - 0.045 * retuse;
  const edgeS = radS - d;
  const radY = rbY * (1 + 0.06 * up) * (0.14 + 0.82 * Math.pow(petF, 1.35));
  const styleCov = present * clamp((radY - d) / 0.05 + 0.5, 0, 1);
  const fallCov = present * clamp(edgeF / 0.05 + 0.5, 0, 1);
  const stdCov = present * clamp(edgeS / 0.05 + 0.5, 0, 1);
  const crestBand = smoothstepJS(0.08, 0.14, rn) * (1 - smoothstepJS(0.50, 0.60, rn + 0.05 * Math.sin(d * 88.0 + hm * 40.0)));
  const crest = Math.pow(petF, 6) * crestBand * present * (1 - stdCov) * (1 - styleCov);
  const mottGate = smoothstepJS(0.18, 0.40, petF) * (1 - smoothstepJS(0.78, 0.96, petF));
  const mottTex = 0.5 + 0.5 * Math.sin(rn * 69.1 + hm * 80.0 + 4.7 * Math.sin(petF * 31.4 + rn * 23.3));
  const mott = mottGate * smoothstepJS(0.04, 0.10, rn) * (1 - smoothstepJS(0.42, 0.55, rn)) * mottTex * present * (1 - stdCov) * (1 - styleCov) * (1 - crest);
  const anth = Math.pow(petF, 7) * smoothstepJS(0.10, 0.13, rn) * (1 - smoothstepJS(0.16, 0.19, rn)) * (0.55 + 0.45 * Math.sin(d * 93.7 + hm * 50.0)) * present * (1 - styleCov * 0.55);
  const disc = mix(-1, Math.max(edgeF, edgeS), present); // 双层联合——花柱层不进 disc（色层位非 alpha 位）
  const alpha = clamp(disc / 0.03 + 0.5, 0, 1);
  return {
    hm, bx, by, d, petF, petS, c3F, c3S, af, as, rot0, rbF, rbS, rbY, kfF, kfS,
    radF, radS, radY, rn, retuse, edgeF, edgeS, styleCov, fallCov, stdCov,
    crest, mott, anth, alpha, iriVar,
  };
}

/** 环形采样的显著峰计数（prominence 0.1——pet 波峰 1 / 谷 0 的鲁棒计数；
 *  上升段跟踪当前峰，下降穿越峰下 0.1 才计数并复位——下降中继伪峰不数） */
function countPeaks(values: number[]): number {
  // 旋转到全局最小值起算（环形连续）
  let minIdx = 0;
  for (let i = 1; i < values.length; i++) if (values[i] < values[minIdx]) minIdx = i;
  const v = [...values.slice(minIdx), ...values.slice(0, minIdx)];
  let peaks = 0;
  let ascended = false;
  let curPeak = v[0];
  for (let i = 0; i < v.length - 1; i++) {
    if (v[i + 1] > v[i]) {
      ascended = true;
      curPeak = Math.max(curPeak, v[i + 1]);
    } else if (v[i + 1] < v[i] && ascended && curPeak - v[i + 1] > 0.1) {
      peaks++; // 完成一次显著下降 = 一个显著峰
      ascended = false;
      curPeak = v[i + 1];
    }
  }
  return peaks;
}

// ── uTime 接线 ──────────────────────────────────────────────────────────────────

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/scape 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    for (const material of [
      track(createIrisCanopyMaterial()),
      track(createIrisCanopyMaterial('high', 'foliage')),
      track(createIrisScapeMaterial()),
    ]) {
      const uniforms = materialUniformsOf(material);
      expect(uniforms.uTime).toBeDefined();
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.uniforms.uTime).toBe(uniforms.uTime); // 同一对象引用——服务写一次两边生效
      expect(shader.vertexShader).toContain('uniform float uTime;');
    }
    const depth = assemble(track(createIrisCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.vertexShader).not.toContain('uniform float uTime'); // 深度 pass 无 uTime 桥接（风动不进 depth）
  });

  it('材质挂场景被逐帧驱动（材质级 → 程序 uniform 闭环）', () => {
    const canopy = track(createIrisCanopyMaterial());
    const scape = track(createIrisScapeMaterial());
    const clock = new TimeUniformService();
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), canopy));
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), scape));
    clock.frame(0, scene);
    expect(materialUniformsOf(canopy).uTime!.value).toBe(0);
    clock.frame(1000, scene);
    expect(materialUniformsOf(canopy).uTime!.value).toBeCloseTo(1, 10); // 服务写一次两边生效
    expect(materialUniformsOf(scape).uTime!.value).toBeCloseTo(1, 10);
  });
});

// ── 风动契约 ───────────────────────────────────────────────────────────────────

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；草本参数档整丛缓摆 + 快颤三档卡种域路由 uv.y 阈值 3.0/7.0）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const { vertexShader } = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain('attribute float aSeed;');
    expect(vertexShader).toContain('attribute float aBend;');
    expect(vertexShader).toContain('attribute float aLeafRand;');
    expect(vertexShader).toContain('fract(sin(aSeed * 103.719 + 4.7) * 43758.5453)'); // 整丛相位 hash（与先例相位流去相关）
    expect(vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 71.843 + 6.3) * 43758.5453)'); // 快颤相位 hash
    expect(vertexShader).not.toMatch(/\/\s*aSeed\b/); // 无除法（aSeed=0 安全）
  });

  it('整丛缓摆草本档（摆幅 0.020——绝对值随体量缩 / 相对摆幅 5.1% 草本放大〔vs 灌木 0.024/0.86%〕；频率 1.60 草本轻质量高频率档）+ 树高锚 0.39m 本地单源（×2.5641——profile slot-0 heightDomain [0.35, 0.08] 域中值直读对账偏差 0%）', () => {
    const { vertexShader } = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain(`clamp(position.y * ${fmtT(1 / 0.39)}`); // 2.5641——本地单源锚（草本锚同步，无独立锚值）
    expect(vertexShader).toContain('0.020 * sin(uTime * 1.60');
    const profileMid = IRIS_SLOT0_PROFILE.heightDomain[0] + IRIS_SLOT0_PROFILE.heightDomain[1] / 2;
    expect(profileMid).toBeCloseTo(0.39, 10); // profile 域中值对账（偏差 0%——3c 实测偏差 >2% 归校准轮）
  });

  it('卡级快颤三档（**卡种域路由 uv.y 阈值 3.0/7.0**——冻结 v 契约消费）：fan 叶卡 = 大摆幅档 7–11 rad/s × ≤26mm（薄叶草本铰接摆——aBend 高值域契约实值〔3a 冻结〕）/ 葶系统卡 = 挺直微摆档 6–9 rad/s × ≤10mm（贴葶草质鞘卡）/ 花卡 = 高频低幅档 13–19 rad/s × ≤4.5mm（10cm 大花薄瓣轻质）；葶管 v∈[6,7) 落葶系统卡档但 aBend 恒 0 恒静', () => {
    const { vertexShader } = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain('float iriIsFlower = step(7.0, uv.y);'); // 冻结 v 契约消费（花卡域起点）
    expect(vertexShader).toContain('float iriIsScapeCard = step(3.0, uv.y) * (1.0 - iriIsFlower);');
    expect(vertexShader).toContain('mix(mix(0.026, 0.010, iriIsScapeCard), 0.0045, iriIsFlower)'); // ≤26mm / ≤10mm / ≤4.5mm 三档
    expect(vertexShader).toContain('mix(mix(7.0 + 4.0 * iriFlutterPhase, 6.0 + 3.0 * iriFlutterPhase, iriIsScapeCard), 13.0 + 6.0 * iriFlutterPhase, iriIsFlower)'); // 7–11 / 6–9 / 13–19 三档
  });

  it('整丛缓摆 canopy/scape 同公式（同串出现）——管卡撕裂穿帮防御（葶挺直微摆由整丛缓摆承载）', () => {
    const canopy = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical).vertexShader;
    const scape = assemble(track(createIrisScapeMaterial()), THREE.ShaderLib.physical).vertexShader;
    const swayCore = 'iriWindH * iriWindH * 0.020 * sin(uTime * 1.60';
    expect(canopy).toContain(swayCore);
    expect(scape).toContain(swayCore);
  });

  it('风动三档两卡同源：canopy 两卡各三档 + scape 三档顶点风动核心逐字一致（档间/卡间风相位一致 = 身份一致）+ foliage 零花域重建链（vCardNrm absence）', () => {
    const windCore = (source: string): string => {
      const start = source.indexOf('// iris wind');
      const endMarker = 'transformed += objectNormal * iriFlutter * 0.9;';
      const end = source.indexOf(endMarker);
      expect(start).toBeGreaterThanOrEqual(0);
      expect(end).toBeGreaterThan(start);
      return source.slice(start, end + endMarker.length);
    };
    const reference = windCore(assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical).vertexShader);
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createIrisCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        expect(windCore(shader.vertexShader)).toBe(reference);
        expect(shader.vertexShader).not.toContain('iriFlutter = 0'); // 无档间风关断
      }
      expect(windCore(assemble(track(createIrisScapeMaterial(level)), THREE.ShaderLib.physical).vertexShader)).toBe(reference);
    }
    const foliage = assemble(track(createIrisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.vertexShader).not.toContain('vCardNrm'); // foliage 零重建链
    expect(foliage.fragmentShader).not.toContain('vCardNrm');
  });
});

// ── instanceColor 安全 ─────────────────────────────────────────────────────────

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createIrisCanopyMaterial()),
      track(createIrisCanopyMaterial('high', 'foliage')),
      track(createIrisScapeMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

// ── v 域组门控（IRIS_CARD_V_DOMAINS 四组）────────────────────────────────────────

describe('v 域组门控（IRIS_CARD_V_DOMAINS 四域卡组单源——fan 叶卡 ∥ 葶系统卡〔茎生叶+苞片共域〕∥ 葶管 ∥ 花卡；路由阈值 3.0/6.0/7.0 五处消费面）', () => {
  it('再导出恒等（materials === irisGeometry 冻结导出——禁双写）+ 四组域值 + v 单调可分（组间安全带非空〔几何不产出〕）', () => {
    expect(IRIS_CARD_V_DOMAINS).toBe(IRIS_CARD_V_DOMAINS_FROM_GEOMETRY); // 单源对账
    expect(IRIS_CARD_V_DOMAINS.fanLeaf).toEqual({ vBase: 0.0, vTip: 2.97 });
    expect(IRIS_CARD_V_DOMAINS.scapeCard).toEqual({ vBase: 3.0, vTip: 5.95 });
    expect(IRIS_CARD_V_DOMAINS.tube).toEqual({ vBase: 6.0, vTip: 6.97 });
    expect(IRIS_CARD_V_DOMAINS.flower).toEqual({ vBase: 7.0, vTip: 9.95 });
    const groups = [IRIS_CARD_V_DOMAINS.fanLeaf, IRIS_CARD_V_DOMAINS.scapeCard, IRIS_CARD_V_DOMAINS.tube, IRIS_CARD_V_DOMAINS.flower];
    for (let i = 1; i < groups.length; i++) {
      expect(groups[i].vBase).toBeGreaterThan(groups[i - 1].vTip); // v 单调可分 + 安全带非空
    }
    expect(IRIS_CARD_V_DOMAINS.scapeCard.vTip - IRIS_CARD_V_DOMAINS.scapeCard.vBase).toBeCloseTo(2.95, 10);
  });

  it('阈值消费面五处一致：canopy 分支（>= 7.0 花 / >= 3.0 葶系统卡 / else fan）/ 深度三路（< 6.0 剑叶 / [6,7) 葶管实心 / >= 7.0 花 SIMPLE）/ 风动卡种路由（step 7.0/3.0）/ 透射域路由（7.0/3.0）/ fat 域门（step(7.0, vUv.y)）+ 剑叶 SDF 域内归一双跨度常量（fan 1/2.97 → 0.3367 / 葶系统卡 1/2.95 → 0.33898）', () => {
    const canopy = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.fragmentShader).toContain('if (vUv.y >= 7.0) {');
    expect(canopy.fragmentShader).toContain('} else if (vUv.y >= 3.0) {');
    expect(canopy.vertexShader).toContain('step(7.0, uv.y)');
    expect(canopy.vertexShader).toContain('step(3.0, uv.y)');
    const depth = assemble(track(createIrisCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (iriUv.y < 6.0) {');
    expect(depth.fragmentShader).toContain('} else if (iriUv.y < 7.0) {');
    expect(depth.fragmentShader).toContain('iriD = 1.0; // 葶管实心'); // [6,7) 显式实心
    const leafSdf = leafSdfOf(canopy.fragmentShader);
    expect(leafSdf).toContain('mix(iriUv.y * 0.3367, (iriUv.y - 3.0) * 0.33898, step(3.0, iriUv.y))'); // 两域各自归一（冻结跨度派生字面）
    const transl = canopy.fragmentShader;
    expect(transl).toContain('if (vUv.y >= 7.0) {');
    expect(transl).toContain('} else if (vUv.y >= 3.0) {');
    expect(transl).toContain('step(7.0, vUv.y))'); // fat 域门（default 三档）
  });
});

// ── 卡 uv 契约与深度材质 ────────────────────────────────────────────────────────

describe('卡 uv 契约与深度材质（卡种 uv 契约分立：fan/葶系统卡 u = 卡内横向空间坐标〔014.1 族规范〕/ 花卡 u = 卡心横向锚 s_c〔014.10R Step 2〕+ 方案 A 横向重建）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；葶管 FrontSide 闭合实体；**IRIS_FLOWER_CARD_W_MID 几何单源对账**（materials 再导出 === irisGeometry 导出 0.12 = 花径主锚 0.10 + billboard 余量 0.02——朵级真比例第七例，禁双写）', () => {
    const canopy = track(createIrisCanopyMaterial());
    expect(propsOf(canopy).side).toBe(THREE.DoubleSide);
    expect(propsOf(canopy).alphaTest).toBe(0.5);
    expect(propsOf(canopy).alphaToCoverage).toBe(true);
    expect(canopy.defines).toEqual({ USE_UV: '' });
    const scape = track(createIrisScapeMaterial());
    expect(propsOf(scape).side).toBe(THREE.FrontSide);
    expect(propsOf(scape).transparent).toBeFalsy();
    expect(propsOf(scape).alphaTest).toBe(0);
    expect(IRIS_FLOWER_CARD_W_MID).toBe(IRIS_FLOWER_CARD_W_MID_FROM_GEOMETRY); // 单源对账
    expect(IRIS_FLOWER_CARD_W_MID).toBeCloseTo(0.10 + 0.02, 10); // 派生式复算（花径主锚 + 余量）
    expect(IRIS_FLOWER_CARD_W_MID).toBe(0.12); // 冻结值
  });

  it('**两卡种 uv 契约分立**：fan/葶系统卡 u = 卡内横向空间坐标（s = u−0.5 卡心居中——族级契约 + v 域原始坐标〔SDF 零方案 A 零世界投影零 cross 零 atan〕）+ **花卡 u = 卡心横向锚 s_c**（iriFPh = iriFUv.x——014.10R Step 2 观花族语义）+ 方案 A 横向重建仅 default 编译（foliage 零重建链）+ 归一分母单源 W_MID', () => {
    const defaultShader = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical);
    const leafSdf = leafSdfOf(defaultShader.fragmentShader);
    expect(leafSdf).toContain('float iriS = iriUv.x - 0.5;'); // 卡内横向空间坐标（族级契约）
    expect(leafSdf).not.toContain('cross('); // 零 cross（叶 SDF 零世界投影）
    const flowerAlpha = flowerAlphaOf(defaultShader.fragmentShader);
    expect(flowerAlpha).toContain('float iriFPh = iriFUv.x;'); // 花卡 u = 卡心横向锚 s_c
    expect(defaultShader.fragmentShader).toContain('normalize(cross(vec3(0.0, 1.0, 0.0), iriFWNrm))'); // 方案 A 重建（锚定核外整段）
    expect(defaultShader.fragmentShader).toContain(`/ ${fmtT(IRIS_FLOWER_CARD_W_MID)}`); // 归一分母单源（GLSL 渲染带空格）
    expect(defaultShader.vertexShader).toContain('vCardNrm = normal;'); // 横向重建 varying 接线（仅 default）
    const foliageShader = assemble(track(createIrisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliageShader.fragmentShader).not.toContain('iriFSpread'); // 方案 A 仅 default 编译
    expect(foliageShader.fragmentShader).not.toContain('iriFSite');
    expect(foliageShader.fragmentShader).not.toContain('iriFlowerAlpha');
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + **三路域路由**（v<6.0 剑叶〔fan+葶系统卡同函数域内归一〕/ v∈[6,7) 葶管实心 / v≥7.0 花卡 SIMPLE）+ 实心守卫（域 + rand 双守卫；花卡域 abs 判零——s_c signed）+ vLeafRand/vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库 + 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const depth = track(createIrisCanopyDepthMaterial());
    expect(depth.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(depth.alphaTest).toBe(0.5);
    expect(depth.defines).toEqual({ USE_UV: '' });
    const shader = assemble(depth, THREE.ShaderLib.depth);
    const frag = shader.fragmentShader;
    expect(frag).toContain('float iriD = 1.0;'); // 守卫初值（X4000——未初始化读不误裁影几何）
    expect(frag).toContain('if (iriUv.y < 6.0) {');
    expect(frag).toContain('} else if (iriUv.y < 7.0) {');
    expect(count(frag, 'step(0.0001, iriRand)')).toBe(1); // 域 + rand 双守卫（叶/葶系统卡域——葶管组 aLeafRand 恒 0 实心守卫）
    expect(frag).toContain('step(0.0001, abs(iriRand))'); // 花卡域 abs 判零（014.10R Step 2：s_c signed——负锚卡不误判实心）
    expect(frag).toContain('iriFSpread(vTreePos, vCardNrm)'); // 与表面同式同名（Color/Depth 裁切语义一致）
    expect(frag).not.toContain('facVnoise'); // 深度零噪声库
    expect(shader.vertexShader).toContain('vTreePos = position;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).not.toContain('iriWindPhase'); // 风动不进 depth pass
  });

  it('单一来源：iriLeafAlpha 表面/深度函数全文逐字相等（**单一变体三档同体**——全缘零齿 ⇒ 无 alpha 档差）+ SDF 跨两 preset 逐字恒同（叶色两卡同源）+ 花卡 alpha High ≠ SIMPLE（Mid = Low = 深度三档）+ Site 核跨表面/深度同源', () => {
    const highDefault = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const highFoliage = assemble(track(createIrisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    const midDefault = assemble(track(createIrisCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    const lowDefault = assemble(track(createIrisCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(leafSdfOf(highFoliage)).toBe(leafSdfOf(highDefault)); // 跨 preset 恒同
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createIrisCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(leafSdfOf(frag)).toBe(leafSdfOf(highDefault)); // 单变体三档同体（档差全在色层）
      expect(count(frag, 'float iriLeafAlpha(')).toBe(1); // 唯一定义
    }
    expect(leafSdfOf(highDefault)).not.toBe(flowerAlphaOf(highDefault)); // 叶/花分立
    expect(flowerAlphaOf(highDefault)).not.toBe(flowerAlphaOf(midDefault)); // High 全形 ≠ SIMPLE
    expect(flowerAlphaOf(midDefault)).toBe(flowerAlphaOf(lowDefault)); // Mid = Low = SIMPLE
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createIrisCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(leafSdfOf(depthFrag)).toBe(leafSdfOf(highDefault)); // 深度档内同步（单一变体）
      expect(flowerAlphaOf(depthFrag)).toBe(flowerAlphaOf(midDefault)); // 深度恒 SIMPLE 三档同体
      expect(siteOf(depthFrag)).toBe(siteOf(highDefault)); // 位点核跨表面/深度同源（SDF 共享同一 GLSL 串）
    }
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；透射值域链（域分档 v 路由）：fan 叶域 **0.30 草质薄叶高透端**（camellia 0.18 厚革 < nerium 0.185 < syringa 0.192 < **本例 0.30——「草质」高透新带顶端**）/ 葶系统卡 0.26 草质 / 花域 0.12 薄瓣微透（lagerstroemia 同值）；foliage 叶域 only；Low 去透光', () => {
    const highDefault = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(count(highDefault, '#if NUM_DIR_LIGHTS > 0')).toBe(1);
    expect(highDefault).toContain('iriTransVar * iriCardAlpha * 0.30;'); // fan 叶域 0.30 草质薄叶高透
    expect(highDefault).toContain('iriTransVar * iriCardAlpha * 0.26;'); // 葶系统卡 0.26
    expect(highDefault).toContain('iriTransVar * iriCardAlpha * 0.12;'); // 花域 0.12 薄瓣微透
    expect(highDefault).toContain('vec3(0.62, 0.88, 0.28)'); // 黄绿透光色（fan 叶）
    expect(highDefault).toContain('vec3(0.52, 0.42, 0.85)'); // 蓝紫透光色（花域）
    const foliage = assemble(track(createIrisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).toContain('iriTransVar * iriCardAlpha * 0.30;');
    expect(foliage).not.toContain('0.26;'); // foliage 叶域 only
    for (const level of ['high', 'mid'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createIrisCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).toContain('#if NUM_DIR_LIGHTS > 0');
      }
    }
    for (const preset of [undefined, 'foliage'] as const) {
      const lowFrag = assemble(track(createIrisCanopyMaterial('low', preset)), THREE.ShaderLib.physical).fragmentShader;
      expect(lowFrag).not.toContain('#if NUM_DIR_LIGHTS > 0'); // Low 去透光
    }
  });
});

// ── 剑叶 SDF——宽剑形纺锤包络 ───────────────────────────────────────────────────

describe('剑叶 SDF——宽剑形纺锤包络四差分位（中部略宽 + 基部鞘状 + 顶端渐尖 + 全缘 absence）+ 平行纵脉弱表达色层位', () => {
  it('结构字面量：半宽 0.40–0.46（真比例满幅——真叶宽 2–3cm 直配卡宽）+ **峰位指数 pw 0.94–1.04（中部略宽峰中带——「中部略宽」FRPS 直句）** + **鞘基宽指数 0.88–0.98 + floor 0.62（「基部鞘状」——vs nerium 楔形收窄 0.68–0.56 的谱系反向）** + **渐尖-短渐尖 1.20–1.44（gardenia 长渐尖 1.30–1.48 与 nerium 急尖 1.16–1.36 谱带交叠中段）** + 坡宽 0.022 小卡 AA 档（gardenia 同值）+ 逐卡 hash（iriH1 域）+ v 域双跨度归一', () => {
    const frag = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = leafSdfOf(frag);
    expect(sdf).toContain('iriH1 = fract(iriR * 7.31);');
    expect(sdf).toContain('iriHwm = 0.40 + 0.06 * fract(iriH1 * 4.13);');
    expect(sdf).toContain('iriPw = 0.94 + 0.10 * fract(iriH1 * 6.17);');
    expect(sdf).toContain('iriEb = 0.88 + 0.10 * fract(iriH1 * 5.29);');
    expect(sdf).toContain('iriApex = 1.20 + 0.24 * fract(iriH1 * 8.37);');
    expect(sdf).toContain('iriFloor = iriHwm * 0.62 * (1.0 - smoothstep(0.03, 0.17, iriLvN));');
    expect(sdf).toContain('/ 0.022 + 0.5'); // 坡宽 0.022（2–3cm 小卡 AA 口径）
    expect(sdf).toContain('max(iriEnv, iriFloor)'); // 鞘基 floor 并集
    expect(sdf).toContain('iriLw = clamp(abs(iriS) / max(iriWidth, 0.0001), 0.0, 1.5);'); // 横向归一（纵脉/缘带色层消费）
  });

  it('**全缘零齿载波 absence 锁**（种级无「全缘」明写〔志书叶形句无缘齿词 + 属级套迭语境 + FOC broadly sword-shaped 三源构成记档——pittosporum 锁谱草本谱续〕）：SDF 内零 cos 载波 + 零齿结构位（iriTooth/iriSerr/iriGate 全 absence）+ **族齿载波频率全列不进**（euonymus 34.56 / viburnum 53.41 / camellia 81.68 / 杜鹃 45.87 / hibiscus 42.73 / rosa 68.49 / micromalus 65.97 / mume 50.27）——本资产自有载波（纵脉/冠饰锯齿）均在色层不在 SDF', () => {
    const frag = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = leafSdfOf(frag);
    expect(sdf).not.toContain('cos('); // SDF 全域零 cos 载波（全缘）
    expect(sdf).not.toContain('iriTooth');
    expect(sdf).not.toContain('iriSerr');
    expect(sdf).not.toContain('iriGate');
    for (const carrier of ['34.56', '53.41', '81.68', '45.87', '42.73', '68.49', '65.97', '50.27']) {
      expect(frag).not.toContain(carrier); // 族齿载波不串种
    }
  });

  it('**JS 镜像形位**：包络峰位 ∈ [0.47, 0.53]（中部略宽峰中带——探针实测 [0.480, 0.515]）+ **鞘基 floor 精确 0.62·hw**（基端宽幅 ≥ 5× 包络值——「基部鞘状」结构性承接 vs nerium 楔形收窄）+ 顶端渐尖（lv 0.97 处宽 < 15% 峰宽——探针实测 ≤ 6.1%）+ apex ∈ [1.20, 1.44] 带内展开 + ±s 严格镜像 + 逐卡变奏（不同 hash 布局差 > 2%）+ 卡窗覆盖带 [0.45, 0.62]（1 卡 = 1 叶真比例满幅——探针实测 0.539）+ 中脉通贯 + 安全带外值有限', () => {
    let filled = 0;
    let total = 0;
    let peakMin = 1;
    let peakMax = 0;
    let apexMin = 2;
    let apexMax = 0;
    let baseRatioMin = 9;
    let baseRatioMax = 0;
    let floorDomMin = 9;
    let taperMax = 0;
    for (let i = 0; i < 200; i++) {
      const r = fract(Math.sin(i * 12.9898) * 43758.5453);
      let peakV = 0;
      let peakE = -1;
      for (let m = 0; m <= 200; m++) {
        const v = (m / 200) * 2.97;
        for (let j = 0; j <= 20; j++) {
          const u = j / 20;
          const L = irisLeafAlphaJS(r, u, v);
          total++;
          if (L.a > 0.5) filled++;
        }
        const L = irisLeafAlphaJS(r, 0.5, v);
        if (L.env > peakE) {
          peakE = L.env;
          peakV = L.lvN;
        }
      }
      peakMin = Math.min(peakMin, peakV);
      peakMax = Math.max(peakMax, peakV);
      const probe = irisLeafAlphaJS(r, 0.5, 2.5);
      apexMin = Math.min(apexMin, probe.apex);
      apexMax = Math.max(apexMax, probe.apex);
      const base = irisLeafAlphaJS(r, 0.5, 0.01);
      baseRatioMin = Math.min(baseRatioMin, base.width / base.hwm);
      baseRatioMax = Math.max(baseRatioMax, base.width / base.hwm);
      floorDomMin = Math.min(floorDomMin, base.width / base.env); // floor 主导（vs 包络基端尖灭）
      const tip = irisLeafAlphaJS(r, 0.5, 2.88); // lv ≈ 0.97
      taperMax = Math.max(taperMax, tip.width / irisLeafAlphaJS(r, 0.5, peakV * 2.97).width);
    }
    const coverage = filled / total;
    expect(coverage).toBeGreaterThan(0.45); // 真比例满幅下限
    expect(coverage).toBeLessThan(0.62); // 上限（叶缘弧线在）
    expect(peakMin).toBeGreaterThan(0.47); // 中部略宽峰中带
    expect(peakMax).toBeLessThan(0.53);
    expect(baseRatioMin).toBeGreaterThan(0.61); // 鞘基 floor 0.62 精确结构位
    expect(baseRatioMax).toBeLessThan(0.63);
    expect(floorDomMin).toBeGreaterThan(5); // 基端宽幅结构性来自 floor（sin 包络基端尖灭）
    expect(taperMax).toBeLessThan(0.15); // 顶端渐尖（长尾收窄）
    expect(apexMin).toBeGreaterThan(1.1999); // 渐尖带〔hash 采样端开区间〕
    expect(apexMax).toBeLessThan(1.4401);
    expect(apexMax - apexMin).toBeGreaterThan(0.1); // 带内展开有效
    // ±s 严格镜像（|s| 折算——剑叶对称零差）
    for (let i = 0; i < 500; i++) {
      const r = fract(Math.sin(i * 78.233) * 43758.5453);
      const u = fract(Math.sin(i * 12.9898) * 43758.5453);
      const v = fract(Math.sin(i * 39.425) * 43758.5453) * 2.97;
      expect(irisLeafAlphaJS(r, u, v).a).toBeCloseTo(irisLeafAlphaJS(r, 1 - u, v).a, 12);
    }
    // 逐卡变奏（不同 hash 布局差 > 2%）
    const rA = 0.13;
    const rB = 0.87;
    let diffSum = 0;
    let diffN = 0;
    for (let j = 0; j <= 40; j++) {
      for (let m = 0; m <= 60; m++) {
        const u = j / 40;
        const v = (m / 60) * 2.97;
        diffSum += Math.abs(irisLeafAlphaJS(rA, u, v).a - irisLeafAlphaJS(rB, u, v).a);
        diffN++;
      }
    }
    expect(diffSum / diffN).toBeGreaterThan(0.02);
    // 中脉通贯（s=0 全 v 轴在）
    for (let m = 0; m <= 30; m++) {
      const v = (m / 30) * 2.97;
      expect(irisLeafAlphaJS(0.5, 0.5, v).a).toBeGreaterThan(0.5);
    }
    // 两域各自归一（v=0→lv0 / v=2.97→lv≈1 / v=3.0→lv0 / v=5.95→lv≈1——域端 ≈1 非
    // 恰 1 = GLSL 截断字面真值〔2.97·0.3367 = 0.999999 / 2.95·0.33898 = 0.999981——
    // 五位有效截断语义，clamp 后叶尖完整覆盖〕）+ 安全带外值有限
    expect(irisLeafAlphaJS(0.5, 0.5, 0.0).lvN).toBeCloseTo(0, 12);
    expect(irisLeafAlphaJS(0.5, 0.5, 2.97).lvN).toBeCloseTo(1, 4);
    expect(irisLeafAlphaJS(0.5, 0.5, 3.0).lvN).toBeCloseTo(0, 12);
    expect(irisLeafAlphaJS(0.5, 0.5, 5.95).lvN).toBeCloseTo(1, 4);
    for (let m = 0; m <= 100; m++) {
      const L = irisLeafAlphaJS(0.37, 0.5, (m / 100) * 9.95); // 全 v 域含安全带
      expect(Number.isFinite(L.a)).toBe(true);
      expect(L.a).toBeGreaterThanOrEqual(0);
      expect(L.a).toBeLessThanOrEqual(1);
    }
  }, 20000);

  it('叶色面：**平行纵脉弱表达 High only**（「数条不明显的纵脉」——Nv 8–12 × 幅值 0.025 亚像素弱档 × 叶内域门控；Mid/Low 随档去）+ **两面无二面色差 absence**（志书无二面色句记档——gl_FrontFacing 仅背面糙度 +0.04 物理面处理非色差）+ 叶团 High only + 丛内自遮蔽（丛冠基 0.05m 工程占位——0.39m 锚等比）+ roughness 0.46 光滑微泽 + 域分支糙度（花 0.68 / 葶系统卡 0.50 / 叶 0.46+）', () => {
    const highFrag = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('iriVNv = 8.0 + 4.0 * fract(iriLh * 3.71);'); // 纵脉统计密度带 8–12
    expect(highFrag).toContain('vec3(1.0 + iriVein * iriVGate * 0.025)'); // 亚像素弱档幅值
    expect(highFrag).toContain('iriClumpR = facVnoise('); // 叶团 High only
    expect(highFrag).toContain('(vTreePos.y - 0.05) / 0.18'); // 丛内自遮蔽（0.39m 锚等比占位）
    expect(highFrag).toContain('0.78 + 0.22 * iriShade'); // shade 地板 0.78
    expect(highFrag).toContain('roughnessFactor = 0.68;'); // 花瓣微泽
    expect(highFrag).toContain('roughnessFactor = 0.50;'); // 草质葶系统卡微哑端
    // 两面无二面色差：gl_FrontFacing 唯一出现 = 背面糙度（roughnessmap 注入段内）
    expect(count(highFrag, 'gl_FrontFacing')).toBe(1);
    expect(highFrag.indexOf('gl_FrontFacing')).toBeGreaterThan(highFrag.indexOf('#include <roughnessmap_fragment>'));
    expect(highFrag).not.toMatch(/float\(gl_FrontFacing\)[^;]*\)\s*\*\s*vec3/); // 无背面色 tint
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createIrisCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('iriVNv'); // 纵脉 High only
      expect(frag).not.toContain('iriClumpR = facVnoise'); // 叶团 Mid/Low 去
      expect(frag).toContain('(1.0 - float(gl_FrontFacing)) * 0.04'); // 背面糙度 +0.04 全档保留
    }
    const canopy = track(createIrisCanopyMaterial());
    expect((canopy as THREE.MeshStandardMaterial).roughness).toBe(0.46); // 光滑微泽（「光滑」FRPS + Smooth）
  });
});

// ── 葶系统卡配方（茎生叶/苞片共域统一）─────────────────────────────────────────

describe('葶系统卡配方——茎生叶/苞片共域统一（3a 冻结接口的材质侧落位——合并对账记档②）', () => {
  it('统一剑叶 SDF 语言 + **苞绿基色 bract**（苞 12 > 茎生叶 6/丛簇 + 葶顶结构卡视觉焦点位——茎生叶 scape 绿期望降级记档）+ **膜质缘带域级弱层 High only**（「边缘膜质，色淡」FRPS——lw 0.78–0.96 提亮 ×(1.22, 1.20, 1.10)·幅值 0.5 减半档；pittosporum revolute 缘带同位反向处理〔压暗 ↔ 提亮〕）/ Mid·Low 平色；**foliage 零葶系统卡面**（苞绿锚 absence）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createIrisCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain(`diffuseColor.rgb = ${v3T(IRIS_BRACT_COLOR)};`); // 苞绿基色（default 三档）
      expect(frag).toContain('0.80 + 0.20 * iriShade'); // 葶系统卡 shade 带（与 fan 叶 0.78/0.22 分置）
    }
    const highFrag = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('iriMem = smoothstep(0.78, 0.96, iriLw);'); // 膜质缘带（横向归一域）
    expect(highFrag).toContain('mix(vec3(1.0), vec3(1.22, 1.20, 1.10), iriMem * 0.5)'); // 提亮减半档
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createIrisCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('iriMem'); // 缘带 High only
    }
    const foliage = assemble(track(createIrisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).not.toContain(v3T(IRIS_BRACT_COLOR)); // foliage 零葶系统卡面
  });
});

// ── 朵级花卡 SDF——垂瓣/旗瓣双层异姿态复合场 ─────────────────────────────────────

describe('朵级花卡 SDF——花型谱系第十一式（双 z³ 链 + 60° 错相位互生轮 + 异姿态方向偏置 + 花柱第三层色层位）', () => {
  it('结构字面量：**双 z³ 正确链 z→z²→z³ 字面**（iriZF2/iriRe3F + iriZS2/iriRe3S——瓣基数 3 族内首例，禁 z⁴/z⁵ 错链）+ **60° 错相位字面 1.0472**（3+3 互生轮——standards 峰对 falls 谷）+ 峰位基相位 −1.5708 + **微旋 ±0.24 rad 禁全周**（(fract−0.5)·0.48）+ 异姿态偏置（1.0 + 0.10·Dn·petF³ 垂瓣下垂 / 1.0 + 0.05·Up·petS³ 旗瓣上位）+ 瓣形指数 pow0.60 宽卵圆 / pow1.12 椭圆 / 花柱 pow1.35 + Rb 三域 + 爪环两档 + retuse（pet⁹ × 减边 0.045）+ cos3θ 显式界 + r² 除法下限守卫（014.10R 求值链 total 化）', () => {
    const frag = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const alpha = flowerAlphaOf(frag);
    expect(alpha).toContain('vec2 iriZF2 = vec2(iriZF.x * iriZF.x - iriZF.y * iriZF.y, 2.0 * iriZF.x * iriZF.y);'); // z²（垂瓣）
    expect(alpha).toContain('float iriRe3F = iriZF2.x * iriZF.x - iriZF2.y * iriZF.y;'); // Re(z³) = Re(z²·z)——正确链终点
    expect(alpha).toContain('vec2 iriZS2 = vec2(iriZS.x * iriZS.x - iriZS.y * iriZS.y, 2.0 * iriZS.x * iriZS.y);'); // z²（旗瓣）
    expect(alpha).toContain('float iriRe3S = iriZS2.x * iriZS.x - iriZS2.y * iriZS.y;'); // Re(z³) 第二链
    expect(alpha).not.toContain('iriZ4');
    expect(alpha).not.toContain('iriZ5');
    expect(alpha).not.toContain('iriRe4');
    expect(alpha).not.toContain('iriRe5'); // 禁错链命名位
    expect(alpha).toContain('float iriAF = -1.5708 + iriRot0;'); // 垂瓣峰锚定向下
    expect(alpha).toContain('float iriAS = iriAF + 1.0472;'); // 旗瓣 +60° 错相位
    expect(alpha).toContain('iriRot0 = (fract(iriHm * 5.77) - 0.5) * 0.48;'); // 微旋 ±0.24（禁全周随机）
    expect(alpha).toContain('iriRadF = iriFRbF * (1.0 + 0.10 * iriDn * pow(iriPetF, 3.0)) * (iriKfF + (0.94 - iriKfF) * pow(iriPetF, 0.60));'); // 垂瓣场（+10% 下垂偏置 + 宽卵圆 pow0.60）
    expect(alpha).toContain('iriRadS = iriFRbS * (1.0 + 0.05 * iriUp * pow(iriPetS, 3.0)) * (iriKfS + (0.92 - iriKfS) * pow(iriPetS, 1.12));'); // 旗瓣场（+5% 上位偏置 + 椭圆 pow1.12）
    expect(alpha).toContain('iriRadY = iriFRbY * (1.0 + 0.06 * iriUp) * (0.14 + 0.82 * pow(iriPetF, 1.35));'); // 花柱层（同垂瓣轴舌形）
    expect(alpha).toContain('iriFRbF = 0.41 + 0.04 * fract(iriHm * 6.11);'); // 垂瓣半径 0.41–0.45
    expect(alpha).toContain('iriFRbS = 0.36 + 0.04 * fract(iriHm * 4.31);'); // 旗瓣半径 0.36–0.40（上界 < 垂瓣下界）
    expect(alpha).toContain('iriFRbY = 0.28 + 0.03 * fract(iriHm * 8.13);'); // 花柱层半径 0.28–0.31
    expect(alpha).toContain('iriKfF = 0.26 + 0.06 * fract(iriHm * 7.47);'); // 垂瓣爪环 0.26–0.32
    expect(alpha).toContain('iriKfS = 0.20 + 0.05 * fract(iriHm * 9.23);'); // 旗瓣爪环 0.20–0.25
    expect(alpha).toContain('iriRetuse = pow(iriPetF, 9.0) * smoothstep(0.88, 0.96, iriRn);'); // 顶端微凹（高通门）
    expect(alpha).toContain('iriEdgeF = iriRadF - iriFD - 0.045 * iriRetuse;'); // 垂瓣 limb（retuse 减边）
    expect(alpha).toContain('float iriR2F = max(dot(iriFBp, iriFBp), 0.000001);'); // r² 除法下限守卫（014.10 修复轮同型）
    expect(alpha).toContain('iriC3F = clamp(iriRe3F / (iriR2F * sqrt(iriR2F)), -1.0, 1.0);'); // cos3θ 显式界（|z|³ = r²·√r²）
    expect(alpha).toContain('iriPetF = clamp(0.5 + 0.5 * iriC3F, 0.0, 1.0);'); // 三瓣波显式界（pow 入参域 total 化）
    expect(alpha).toContain('float iriR2S = max(dot(iriFBp, iriFBp), 0.000001);'); // 第二链同守卫
    expect(alpha).toContain('/ 0.03 + 0.5'); // 坡宽 0.03（朵缘级——族花卡同档）
  });

  it('**JS 镜像恒等 + 峰位锚定**：c3F/c3S 链值 === cos(3(θ−φ))（双 z³ 正确链代数恒等——非 z⁴/z⁵）+ **3+3 峰计数**（prominence 计数两场各 3 峰——瓣基数 3）+ **垂瓣峰锚定向下 / 旗瓣峰锚定向上 + 峰对谷**（petF@down = 1 / petF@up = 0 / petS@up = 1 / petS@down = 0——微旋 |rot0| ≤ 0.24 带内）+ Rb 域序（RbF ∈ [0.41,0.45] > RbS ∈ [0.36,0.40] > RbY ∈ [0.28,0.31]——「旗瓣显著短于垂瓣」结构性保证）', () => {
    for (let i = 0; i < 300; i++) {
      const ph = (fract(Math.sin(i * 91.7) * 43758.5453) - 0.5) * 10;
      const sVal = ph + (fract(Math.sin(i * 12.9898) * 43758.5453) - 0.5) * 1.2;
      const tVal = 7.1 + fract(Math.sin(i * 78.233) * 43758.5453) * 2.8;
      const F = irisFlowerCoreJS(ph, sVal, tVal);
      const theta = Math.atan2(F.by, F.bx);
      expect(F.c3F).toBeCloseTo(Math.cos(3 * (theta - F.af)), 8); // 代数恒等（正确链）
      expect(F.c3S).toBeCloseTo(Math.cos(3 * (theta - F.as)), 8);
      expect(F.rbF).toBeGreaterThanOrEqual(0.41);
      expect(F.rbF).toBeLessThanOrEqual(0.4501);
      expect(F.rbS).toBeGreaterThanOrEqual(0.36);
      expect(F.rbS).toBeLessThanOrEqual(0.4001);
      expect(F.rbY).toBeGreaterThanOrEqual(0.28);
      expect(F.rbY).toBeLessThanOrEqual(0.3101);
      expect(F.rbF - F.rbS).toBeGreaterThan(0.015); // 恒显著短（最劣差 0.0172）
      expect(F.rbS - F.rbY).toBeGreaterThan(0.04); // 花柱同轴内域
      expect(Math.abs(F.rot0)).toBeLessThan(0.2401); // 姿态锚定下小抖动禁全周
      // 峰对谷 + 峰位锚定（沿基相位峰值方向采样）
      const atDown = irisFlowerCoreJS(ph, ph + 0.2 * Math.cos(F.af), 8.475 + (0.2 * Math.sin(F.af)) / FLOWER_V_TO_S_GLSL);
      const atUp = irisFlowerCoreJS(ph, ph + 0.2 * Math.cos(F.af + Math.PI), 8.475 + (0.2 * Math.sin(F.af + Math.PI)) / FLOWER_V_TO_S_GLSL);
      expect(atDown.petF).toBeCloseTo(1, 10); // 垂瓣峰 = 下方向
      expect(atUp.petF).toBeCloseTo(0, 10); // 上方向 = 垂瓣谷
      expect(atUp.petS).toBeCloseTo(1, 10); // 旗瓣峰 = 上方向（af+π ≡ as+2π/3 mod 2π/3）
      expect(atDown.petS).toBeCloseTo(0, 10); // 垂瓣峰位 = 旗瓣谷（峰对谷互生）
    }
    // 3+3 峰计数（环形扫描 prominence 计数）
    for (const ph of [0.37, 1.234, 2.71, 3.95, 4.618]) {
      const petFVals: number[] = [];
      const petSVals: number[] = [];
      for (let a = 0; a < 720; a++) {
        const ang = (a / 720) * Math.PI * 2;
        const F = irisFlowerCoreJS(ph, ph + 0.2 * Math.cos(ang), 8.475 + (0.2 * Math.sin(ang)) / FLOWER_V_TO_S_GLSL);
        petFVals.push(F.petF);
        petSVals.push(F.petS);
      }
      expect(countPeaks(petFVals)).toBe(3); // 垂瓣 3 峰
      expect(countPeaks(petSVals)).toBe(3); // 旗瓣 3 峰（错相位不改峰计数）
    }
  }, 20000);

  it('**异姿态方向偏置 + retuse 顶端微凹**：偏置因子精确（垂瓣峰向 ×1.10 / 旗瓣峰向 ×1.05——pet=1 且方向分量=1 的代数精确值）+ 垂瓣下向有效半径 > 旗瓣上向（比 ∈ [1.05, 1.45]——反折下垂伸长读向 + Rb 恒长共构）+ retuse 高通门减边（rn ≥ 0.96 处 limb 恒减 0.045——「顶端微凹」弱档）+ 卡窗覆盖带 [0.28, 0.45]（探针实测 0.35）', () => {
    let ratioMin = 9;
    let ratioMax = 0;
    for (let i = 0; i < 200; i++) {
      const ph = (fract(Math.sin(i * 17.31) * 43758.5453) - 0.5) * 10;
      const F0 = irisFlowerCoreJS(ph, ph, 8.475);
      const down = irisFlowerCoreJS(ph, ph + 0.2 * Math.cos(F0.af), 8.475 + (0.2 * Math.sin(F0.af)) / FLOWER_V_TO_S_GLSL);
      const upStd = irisFlowerCoreJS(ph, ph + 0.2 * Math.cos(F0.af + Math.PI), 8.475 + (0.2 * Math.sin(F0.af + Math.PI)) / FLOWER_V_TO_S_GLSL);
      // 偏置因子 = radR /（Rb·形状项）——瓣峰向 pet=1 且方向分量 dn/up = −sin(基相位+微旋)
      // （基相位 = GLSL 截断字面 −1.5708——非精确 −π/2，期望式用同字面镜像）的代数精确值
      const biasF = down.radF / (down.rbF * (down.kfF + (0.94 - down.kfF) * Math.pow(down.petF, 0.60)));
      const biasS = upStd.radS / (upStd.rbS * (upStd.kfS + (0.92 - upStd.kfS) * Math.pow(upStd.petS, 1.12)));
      const dirCos = clamp(-Math.sin(-1.5708 + F0.rot0), 0, 1); // 瓣峰向方向余弦（rot0 ∈ ±0.24 ⇒ > 0.97）
      expect(biasF).toBeCloseTo(1 + 0.10 * dirCos, 10); // 垂瓣下垂向伸长 +10%·dirCos
      expect(biasS).toBeCloseTo(1 + 0.05 * dirCos, 10); // 旗瓣上位微伸 +5%·dirCos
      expect(biasF).toBeGreaterThan(1.09); // 偏置在位（> 形状项基线 1.0）
      expect(biasS).toBeGreaterThan(1.04);
      expect(biasF).toBeGreaterThan(biasS); // 垂瓣偏置强于旗瓣（异姿态差分——反折下垂 vs 平展）
      const ratio = down.radF / upStd.radS;
      ratioMin = Math.min(ratioMin, ratio);
      ratioMax = Math.max(ratioMax, ratio);
    }
    expect(ratioMin).toBeGreaterThan(1.05); // 垂瓣下向恒长于旗瓣上向（droop + Rb 双重）
    expect(ratioMax).toBeLessThan(1.45);
    // retuse 高通门：rn ∈ [0.97, 1.0] 的瓣峰向 limb 减边恰 0.045
    const ph = 2.71;
    const F0 = irisFlowerCoreJS(ph, ph, 8.475);
    for (const rr of [0.97, 0.99, 1.0]) {
      const d = rr * F0.rbF;
      const F = irisFlowerCoreJS(ph, ph + d * Math.cos(F0.af), 8.475 + (d * Math.sin(F0.af)) / FLOWER_V_TO_S_GLSL);
      const noRetuse = F.radF - F.d;
      expect(noRetuse - F.edgeF).toBeCloseTo(0.045 * F.retuse, 10); // 减边 = 0.045·retuse
      expect(F.retuse).toBeGreaterThan(0.9); // 高通门全开（rn ≥ 0.96 恒减）
    }
    // 卡窗覆盖带（s_c signed ±5 × 卡窗 s ∈ ±0.5 × v ∈ [7.0, 9.95]）
    let covered = 0;
    let total = 0;
    for (let i = 0; i < 120; i++) {
      const phC = (fract(Math.sin(i * 12.9898) * 43758.5453) - 0.5) * 10;
      for (let j = 0; j < 30; j++) {
        for (let k = 0; k < 30; k++) {
          const sVal = phC + (j / 29 - 0.5);
          const tVal = 7.0 + (2.95 * k) / 29;
          total++;
          if (irisFlowerCoreJS(phC, sVal, tVal).alpha >= 0.5) covered++;
        }
      }
    }
    const coverage = covered / total;
    expect(coverage).toBeGreaterThan(0.28); // 卡窗覆盖带下限
    expect(coverage).toBeLessThan(0.45);
  }, 20000);

  it('**花柱淡蓝第三层 = 色层位非 alpha 位**（nerium 副花冠「色层不影响 alpha」族判例同位）：中心 styleCov > 0.9（拱罩在位）+ alpha 由 max(EdgeF, EdgeS) 唯一驱动（disc 行字面 + RadY 不进 disc）+ 花柱内域 ⊂ 垂瓣域（RadY < RadF 同轴）+ **中心点 total 化**（d=0 处 c3 守卫链有限——D3D clamp(NaN) 塌零路径封死）', () => {
    const frag = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const alpha = flowerAlphaOf(frag);
    expect(alpha).toContain('float iriDisc = mix(-1.0, max(iriEdgeF, iriEdgeS), iriFSi.w);'); // 双层联合唯一驱动
    const discLine = alpha.slice(alpha.indexOf('float iriDisc'), alpha.indexOf(';', alpha.indexOf('float iriDisc')));
    expect(discLine).not.toContain('iriRadY'); // 花柱层不进 disc（色层位）
    expect(alpha).toContain('iriStyleCov = iriFSi.w * clamp((iriRadY - iriFD) / 0.05 + 0.5, 0.0, 1.0);'); // 花柱覆盖罩
    for (const ph of [0.37, 1.234, 3.95]) {
      const F0 = irisFlowerCoreJS(ph, ph, 8.475);
      const d = 0.03;
      const F = irisFlowerCoreJS(ph, ph + d * Math.cos(F0.af), 8.475 + (d * Math.sin(F0.af)) / FLOWER_V_TO_S_GLSL);
      expect(F.styleCov).toBeGreaterThan(0.9); // 中心拱罩在位
      expect(F.alpha).toBeGreaterThan(0.5); // 同点 alpha 由垂瓣内域驱动（色层不改 alpha）
      expect(F.radY).toBeLessThan(F.radF); // 同轴内域
    }
    // 中心点 total 化（bx=by=0 → re3=0 / r² 守卫 1e-6 → c3=0 → pet=0.5——全链有限）
    const center = irisFlowerCoreJS(0.37, 0.37, 8.475);
    expect(Number.isFinite(center.alpha)).toBe(true);
    expect(center.petF).toBeCloseTo(0.5, 10);
  });

  it('**冠饰/斑驳/药点存在性 + 双谱统计**：白鸡冠冠饰线存在（全窗 max > 0.15 / 逐朵 max > 0.04——探针实测逐朵 [0.078, 0.327]；活跃带 rn ∈ [0.35, 0.65] 且 petF > 0.6〔pet⁶ 中脉窄门〕——拱罩缘环带读向）+ 深斑驳（逐朵 max > 0.2 / 全窗 > 0.7——FOC "mottled darker"〔stdCov 罩下环带外——实测逐朵 [0.26, 0.84]〕）+ **黄药点弱表达位**（逐朵 max ∈ [0.05, 0.6]——蕊位亚像素档可见性不承诺〔mume 纪律谱〕；活跃带 r ∈ [0.10, 0.19]·Rb 且 styleCov > 0.2〔藏花柱拱下〕）+ 双谱 var ∈ [0,1] 统计展开', () => {
    const frag = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const alpha = flowerAlphaOf(frag);
    expect(alpha).toContain('iriCrest = pow(iriPetF, 6.0) * iriCrestBand * iriFSi.w * (1.0 - iriStdCov) * (1.0 - iriStyleCov);'); // 中脉窄门 + 双罩排除
    expect(alpha).toContain('iriCrestBand = smoothstep(0.08, 0.14, iriRn) * (1.0 - smoothstep(0.50, 0.60, iriRn + 0.05 * sin(iriFD * 88.0 + iriHm * 40.0)));'); // 径带 + 锯齿波外缘（繸状裂统计形）
    expect(alpha).toContain('iriMottGate = smoothstep(0.18, 0.40, iriPetF) * (1.0 - smoothstep(0.78, 0.96, iriPetF));'); // 冠饰周环带
    expect(alpha).toContain('iriAnth = pow(iriPetF, 7.0) * smoothstep(0.10, 0.13, iriRn) * (1.0 - smoothstep(0.16, 0.19, iriRn))'); // 黄药点径带 [0.10, 0.19]·Rb
    expect(frag).toContain('mix(iriFallCol, '); // 双谱色层（色锚 describe 锁字面）
    let crestGlobalMax = 0;
    let mottGlobalMax = 0;
    let anthGlobalMax = 0;
    const crestRn: number[] = [];
    const anthRn: number[] = [];
    const anthStyle: number[] = [];
    const crestPet: number[] = [];
    const varSamples: number[] = [];
    for (let i = 0; i < 60; i++) {
      const ph = (fract(Math.sin(i * 5.13) * 43758.5453) - 0.5) * 10;
      let crestMax = 0;
      let mottMax = 0;
      let anthMax = 0;
      for (let a = 0; a < 72; a++) {
        for (let rr = 1; rr <= 40; rr++) {
          const ang = (a / 72) * Math.PI * 2;
          const rad = (rr / 40) * 0.5;
          const F = irisFlowerCoreJS(ph, ph + rad * Math.cos(ang), 8.475 + (rad * Math.sin(ang)) / FLOWER_V_TO_S_GLSL);
          crestMax = Math.max(crestMax, F.crest);
          mottMax = Math.max(mottMax, F.mott);
          anthMax = Math.max(anthMax, F.anth);
          if (F.crest > 0.05) {
            crestRn.push(F.rn);
            crestPet.push(F.petF);
          }
          if (F.anth > 0.05) {
            anthRn.push(F.rn);
            anthStyle.push(F.styleCov);
          }
        }
      }
      expect(crestMax).toBeGreaterThan(0.04); // 逐朵存在（探针实测逐朵 min 0.078——拱罩缘环带）
      expect(mottMax).toBeGreaterThan(0.2); // 斑驳逐朵存在（stdCov 罩下环带外——实测逐朵 [0.26, 0.84]：mottTex sin 相位逐朵差使峰幅波动）
      expect(anthMax).toBeGreaterThan(0.05); // 药点逐朵存在（弱表达位——可见性不承诺）
      expect(anthMax).toBeLessThan(0.6); // 弱档上限
      crestGlobalMax = Math.max(crestGlobalMax, crestMax);
      mottGlobalMax = Math.max(mottGlobalMax, mottMax);
      anthGlobalMax = Math.max(anthGlobalMax, anthMax);
      varSamples.push(irisFlowerCoreJS(ph, ph, 8.475).iriVar);
    }
    expect(crestGlobalMax).toBeGreaterThan(0.15); // 全窗存在（实测 0.34）
    expect(crestGlobalMax).toBeLessThan(0.5); // 罩门限幅（(1−style)(1−std) 双罩结构上界）
    expect(mottGlobalMax).toBeGreaterThan(0.7); // 全窗强存在（实测 0.87+）
    expect(crestRn.length).toBeGreaterThan(50); // 活跃样本量（统计门非偶然）
    for (const rn of crestRn) {
      expect(rn).toBeGreaterThan(0.35); // 活跃带 ⊂ 径带 [0.08, 0.60]+锯齿余量
      expect(rn).toBeLessThan(0.65);
    }
    for (const pf of crestPet) {
      expect(pf).toBeGreaterThan(0.6); // pet⁶ 中脉窄门（crest>0.05 ⇒ petF⁶>0.05 ⇒ petF>0.6）
    }
    for (const rn of anthRn) {
      expect(rn).toBeGreaterThan(0.09); // r ∈ [0.10, 0.19]·Rb 径带（门过渡容差）
      expect(rn).toBeLessThan(0.2);
    }
    for (const st of anthStyle) {
      expect(st).toBeGreaterThan(0.2); // 藏花柱拱下（(1−styleCov·0.55) 罩）
    }
    const varMean = varSamples.reduce((s, v) => s + v, 0) / varSamples.length;
    expect(varMean).toBeGreaterThan(0.2); // 双谱统计展开（中心 0.35 双 fract 抖动）
    expect(varMean).toBeLessThan(0.8);
  }, 30000);

  it('花域 SIMPLE 降档（Mid/Low：双层场/冠饰/花柱/药点随档去——盘级 alpha Rb·0.88 + 双谱位统计保留）+ 求值链 total 化回归（c3 越界路径 pet/pow/alpha 恒有限 + 界内 clamp 恒等）', () => {
    const midFrag = assemble(track(createIrisCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    const simple = flowerAlphaOf(midFrag);
    expect(simple).toContain('iriDiscR = iriFRbF * 0.88'); // 盘级 alpha
    expect(simple).not.toContain('iriRetuse'); // 双层场近景子域随档去
    expect(simple).not.toContain('iriZS'); // 旗瓣链随档去（单盘）
    expect(simple).not.toContain('iriCrestBand');
    expect(simple).not.toContain('iriMottGate');
    expect(simple).toContain('iriVar = iriFSi.w * clamp(0.35'); // 双谱位统计保留在 alpha 变体内（远读花色身份主承载）
    expect(midFrag).toContain('0.28 + 0.26 * iriVar'); // SIMPLE 色层双谱位统计保留（IRI_FLOWER_COLOR_SIMPLE——远读蓝紫主调）
    const highFrag = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(flowerAlphaOf(highFrag)).toContain('iriRetuse'); // High 全形在位
    // 014.10R 求值链 total 化：c3 强制越界（模拟编译器重写/折叠）→ pet 有界、pow 入参域 total、alpha 有限
    for (const c3o of [-2.5, -1.5, -1.0000001, -1, 0, 1, 1.0000001, 3.7]) {
      const F = irisFlowerCoreJS(0.37, 0.18, 0.11, { c3FOverride: c3o });
      expect(Number.isFinite(F.petF)).toBe(true);
      expect(F.petF).toBeGreaterThanOrEqual(0); // pow 入参下界
      expect(F.petF).toBeLessThanOrEqual(1); // pow 入参上界
      expect(Number.isFinite(F.radF)).toBe(true); // pow(·, 0.60/3.0) total
      expect(Number.isFinite(F.alpha)).toBe(true); // alpha 链恒有限
    }
    // 界内 clamp 恒等：pet ≡ 0.5+0.5·c3（|c3| ≤ 1 时零差）
    for (let i = 0; i <= 200; i++) {
      const c3o = -1 + (2 * i) / 200;
      const F = irisFlowerCoreJS(0.37, 0.18, 0.11, { c3FOverride: c3o });
      expect(F.petF).toBeCloseTo(0.5 + 0.5 * c3o, 12);
    }
  });
});

// ── 色锚单源 ───────────────────────────────────────────────────────────────────

describe('色锚单源（冻结接口——IRIS_PRESET_COLOR_ANCHORS **profile 单源** irisShapeProfile〔十键冻结表——材质侧八消费键 + crown 双键 3c 消费面〕；花五键 + 叶黄绿 + 葶绿 + 苞绿）', () => {
  it('常量 ↔ ANCHORS 表双源恒等（DAG 契约锁——单侧改值即红）+ 冻结字面（垂瓣蓝紫 0x8679c4 / 深端 0x564a8c / 白冠饰 0xf4f1ea / 花柱淡蓝 0xa9b4d9 / 黄药 0xe8c63c / 叶黄绿 0x7a9a48 / 葶绿 0x6e9450 / 苞绿 0x83a455）+ 轴值断言（蓝紫 B 主 / 叶黄绿 R−B = 50 族内最黄端 / 苞绿 = 叶锚提亮一档）', () => {
    expect(IRIS_FLOWER_VIOLET_COLOR).toBe(IRIS_PRESET_COLOR_ANCHORS.flowerViolet);
    expect(IRIS_FLOWER_DEEP_COLOR).toBe(IRIS_PRESET_COLOR_ANCHORS.flowerDeep);
    expect(IRIS_CREST_WHITE_COLOR).toBe(IRIS_PRESET_COLOR_ANCHORS.crestWhite);
    expect(IRIS_STYLE_BLUE_COLOR).toBe(IRIS_PRESET_COLOR_ANCHORS.styleBlue);
    expect(IRIS_ANTHER_YELLOW_COLOR).toBe(IRIS_PRESET_COLOR_ANCHORS.antherYellow);
    expect(IRIS_LEAF_CARD_COLOR).toBe(IRIS_PRESET_COLOR_ANCHORS.leaf);
    expect(IRIS_SCAPE_COLOR).toBe(IRIS_PRESET_COLOR_ANCHORS.scape);
    expect(IRIS_BRACT_COLOR).toBe(IRIS_PRESET_COLOR_ANCHORS.bract);
    expect(IRIS_FLOWER_VIOLET_COLOR).toBe(0x8679c4);
    expect(IRIS_FLOWER_DEEP_COLOR).toBe(0x564a8c);
    expect(IRIS_CREST_WHITE_COLOR).toBe(0xf4f1ea);
    expect(IRIS_STYLE_BLUE_COLOR).toBe(0xa9b4d9);
    expect(IRIS_ANTHER_YELLOW_COLOR).toBe(0xe8c63c);
    expect(IRIS_LEAF_CARD_COLOR).toBe(0x7a9a48);
    expect(IRIS_SCAPE_COLOR).toBe(0x6e9450);
    expect(IRIS_BRACT_COLOR).toBe(0x83a455);
    // 轴值断言（THREE.Color 线性分量）
    const violet = new THREE.Color(IRIS_FLOWER_VIOLET_COLOR);
    expect(violet.b).toBeGreaterThan(violet.r); // 蓝紫主相（B−R hex = 62——「花蓝紫色」主锚）
    expect(violet.b).toBeGreaterThan(violet.g);
    const deep = new THREE.Color(IRIS_FLOWER_DEEP_COLOR);
    expect(deep.b).toBeGreaterThan(deep.r); // 深端蓝紫加深
    expect(deep.b).toBeGreaterThan(deep.g);
    const crestWhite = new THREE.Color(IRIS_CREST_WHITE_COLOR);
    expect(crestWhite.r).toBeGreaterThan(0.9); // 高明度暖白（白 on 紫对比结构）
    expect(crestWhite.r).toBeGreaterThanOrEqual(crestWhite.g);
    expect(crestWhite.g).toBeGreaterThan(crestWhite.b);
    const styleBlue = new THREE.Color(IRIS_STYLE_BLUE_COLOR);
    expect(styleBlue.b).toBeGreaterThan(styleBlue.r); // 淡蓝（花柱分枝）
    expect(styleBlue.b).toBeGreaterThan(styleBlue.g);
    const anther = new THREE.Color(IRIS_ANTHER_YELLOW_COLOR);
    expect(anther.r).toBeGreaterThan(anther.g); // 鲜黄 R>G>B
    expect(anther.g).toBeGreaterThan(anther.b);
    const leaf = new THREE.Color(IRIS_LEAF_CARD_COLOR);
    expect(leaf.g).toBeGreaterThan(leaf.r); // 绿主相
    const leafHex = IRIS_LEAF_CARD_COLOR;
    const leafR = (leafHex >> 16) & 0xff;
    const leafB = leafHex & 0xff;
    expect(leafR - leafB).toBe(50); // R−B = 50——黄绿尾（「叶基生，黄绿色」FRPS——族内既有叶绿全列最黄端）
    const scape = new THREE.Color(IRIS_SCAPE_COLOR);
    expect(scape.g).toBeGreaterThan(scape.r); // 葶绿 G 主
    const bract = new THREE.Color(IRIS_BRACT_COLOR);
    expect(bract.g).toBeGreaterThan(bract.r); // 苞绿 G 主
    expect(bract.r + bract.g + bract.b).toBeGreaterThan(leaf.r + leaf.g + leaf.b); // 苞绿 = 叶锚提亮一档（合并对账记档②）
  });

  it('GLSL 线性字面 ↔ 锚逐位对应（**绝对赋值 ⊆ ANCHORS 表——禁手写十六进制**：fan 叶/葶系统卡/葶管基色 + 花域五键全在位）+ **foliage 零花锚零苞锚**（葶系统/花域分支不编译——测试锁）+ **crownBlossom/crownFoliage 零 GLSL 消费**（3c 冠色行消费面——材质/冠色分面纪律）+ 构造色（canopy default=蓝紫身份锚 / foliage=叶黄绿 / scape=葶绿）', () => {
    const highDefault = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    for (const literal of [
      v3T(IRIS_FLOWER_VIOLET_COLOR),
      v3T(IRIS_FLOWER_DEEP_COLOR),
      v3T(IRIS_CREST_WHITE_COLOR),
      v3T(IRIS_STYLE_BLUE_COLOR),
      v3T(IRIS_ANTHER_YELLOW_COLOR),
      v3T(IRIS_LEAF_CARD_COLOR),
      v3T(IRIS_BRACT_COLOR),
    ]) {
      expect(highDefault).toContain(literal);
    }
    // 基色绝对赋值 ⊆ ANCHORS（三处绝对赋值逐位 = 锚字面）
    expect(highDefault).toContain(`diffuseColor.rgb = ${v3T(IRIS_LEAF_CARD_COLOR)};`); // fan 叶
    expect(highDefault).toContain(`diffuseColor.rgb = ${v3T(IRIS_BRACT_COLOR)};`); // 葶系统卡
    // 白冠饰线经 ANCHORS 单源（crestWhite 色层 mix）
    expect(highDefault).toContain(`mix(iriFallCol, ${v3T(IRIS_CREST_WHITE_COLOR)}, iriCrest * 0.92)`);
    expect(highDefault).toContain(`mix(iriFallCol, ${v3T(IRIS_FLOWER_DEEP_COLOR)}, iriMott * 0.55)`); // 深斑驳双消费键
    expect(highDefault).toContain(`mix(iriFCol, ${v3T(IRIS_STYLE_BLUE_COLOR)}, iriStyleCov * 0.90)`); // 花柱淡蓝
    expect(highDefault).toContain(`mix(iriFCol, ${v3T(IRIS_ANTHER_YELLOW_COLOR)}, iriAnth * 0.85)`); // 黄药点
    // Mid/Low SIMPLE 花色同锚（远读蓝紫主调）
    const midFrag = assemble(track(createIrisCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).toContain(v3T(IRIS_FLOWER_VIOLET_COLOR));
    expect(midFrag).toContain(v3T(IRIS_FLOWER_DEEP_COLOR));
    // foliage 零花锚零苞锚
    const foliage = assemble(track(createIrisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    for (const absenceLiteral of [
      v3T(IRIS_FLOWER_VIOLET_COLOR),
      v3T(IRIS_FLOWER_DEEP_COLOR),
      v3T(IRIS_CREST_WHITE_COLOR),
      v3T(IRIS_STYLE_BLUE_COLOR),
      v3T(IRIS_ANTHER_YELLOW_COLOR),
      v3T(IRIS_BRACT_COLOR),
    ]) {
      expect(foliage).not.toContain(absenceLiteral);
    }
    expect(foliage).toContain(v3T(IRIS_LEAF_CARD_COLOR)); // 叶绿两卡同源
    // 葶管材质 = 葶绿锚单色
    const scapeFrag = assemble(track(createIrisScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scapeFrag).toContain(`diffuseColor.rgb = ${v3T(IRIS_SCAPE_COLOR)};`);
    // crown 双键零 GLSL 消费（全部材质）
    for (const frag of [highDefault, foliage, scapeFrag]) {
      expect(frag).not.toContain(v3T(IRIS_PRESET_COLOR_ANCHORS.crownBlossom));
      expect(frag).not.toContain(v3T(IRIS_PRESET_COLOR_ANCHORS.crownFoliage));
    }
    // 构造色（记账位——GLSL 域内绝对赋值）
    expect(propsOf(track(createIrisCanopyMaterial())).color).toBe(IRIS_FLOWER_VIOLET_COLOR);
    expect(propsOf(track(createIrisCanopyMaterial('high', 'foliage'))).color).toBe(IRIS_LEAF_CARD_COLOR);
    expect(propsOf(track(createIrisScapeMaterial())).color).toBe(IRIS_SCAPE_COLOR);
  });
});

// ── 葶管材质（皮语言组不设）────────────────────────────────────────────────────

describe('葶管材质——皮语言组不设的材质侧落位（器官账目判定：草本无皮；葶面即材质色）', () => {
  it('葶绿光滑单色（「花茎光滑」FRPS）+ **无枝龄门控 absence**（当季单轴无老化段——vs nerium 枝龄两段式差分）+ 零皮孔/沟脊/毛被（光滑直句 + 亚像素判例——零叶 SDF 零枝干语言）+ 平滑微变 ±4%（High/Mid）+ 基部微暗 High only（0.04–0.16m 近丛带 ×0.90 低调弱档——0.39m 锚等比）+ Low 色调均值化零噪声采样 + roughness 0.55 光滑端', () => {
    const scape = track(createIrisScapeMaterial());
    expect((scape as THREE.MeshStandardMaterial).roughness).toBe(0.55); // 草茎光滑圆截面微哑档
    const highFrag = assemble(scape, THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('iriTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(71.3, 43.9));'); // 平滑微变
    expect(highFrag).toContain('vec3 iriScapeMul = vec3(0.96 + 0.08 * iriTone);'); // ±4%
    expect(highFrag).toContain('smoothstep(0.04, 0.16, vTreePos.y)'); // 基部微暗 High only
    expect(highFrag).not.toMatch(/smoothstep\(\s*6\.\d+,\s*6\.\d+,\s*vUv\.y\)/); // 无枝龄门控（nerium 两段式 absence）
    expect(highFrag).not.toContain('iriLeafAlpha'); // 零叶 SDF（葶管实心非卡）
    expect(highFrag).not.toContain('iriLh');
    const midFrag = assemble(track(createIrisScapeMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).not.toContain('smoothstep(0.04, 0.16'); // Mid 去基部微暗
    const lowFrag = assemble(track(createIrisScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(lowFrag).not.toContain('iriTone = facVnoise('); // Low 零噪声采样调用（色调均值化——库定义在但零调用位）
    expect(lowFrag).toContain('diffuseColor.rgb *= vec3(1.0);');
  });
});

// ── 双卡 preset 路由 ───────────────────────────────────────────────────────────

describe('双卡 preset 路由（default 盛花三卡域全配方 / foliage 纯叶丛簇态——观花子域卡序反转惯例跨族第七例；缺省与未知 id 回退 default；值域校验归 Renderer resolvePoolKey 单一 choke point）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；两卡键互异；葶管无 preset 参（两卡同渲葶管——几何级分源归 3a）；深度不随 preset 分叉（两卡共享深度链）", () => {
    const implicit = track(createIrisCanopyMaterial());
    const explicitDefault = track(createIrisCanopyMaterial('high', 'default'));
    const unknown = track(createIrisCanopyMaterial('high', 'exotic-cultivar'));
    const foliage = track(createIrisCanopyMaterial('high', 'foliage'));
    const keyOf = (m: THREE.Material): string => (m.customProgramCacheKey as () => string)();
    expect(keyOf(implicit)).toBe(keyOf(explicitDefault));
    expect(keyOf(implicit)).toBe(keyOf(unknown)); // 未知 id 回退 default
    expect(keyOf(implicit)).not.toBe(keyOf(foliage));
    const shaderOf = (m: THREE.Material) => assemble(m, THREE.ShaderLib.physical);
    expect(shaderOf(implicit).fragmentShader).toBe(shaderOf(explicitDefault).fragmentShader);
    expect(shaderOf(implicit).fragmentShader).toBe(shaderOf(unknown).fragmentShader);
    expect(shaderOf(implicit).fragmentShader).not.toBe(shaderOf(foliage).fragmentShader);
    expect(shaderOf(implicit).vertexShader).not.toBe(shaderOf(foliage).vertexShader); // vCardNrm 重建链差异
    // 葶管/深度不随 preset（无 preset 参）
    expect(String(createIrisScapeMaterial)).not.toContain('preset');
    expect(String(createIrisCanopyDepthMaterial)).not.toContain('preset');
  });

  it('两卡 body 语义头注在位（路由可读性）+ foliage fan 叶域 GLSL 与 default 逐字同源（叶色两卡同源冻结——叶域指示串比对）', () => {
    const defaultFrag = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const foliageFrag = assemble(track(createIrisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(defaultFrag).toContain('// iris:canopy ——');
    expect(foliageFrag).toContain('// iris:canopy:foliage ——');
    for (const leafMarker of [
      '// iris:leaf ——',
      'float iriHueT = 0.5 + (fract(iriLh * 5.317 + 0.37) - 0.5);',
      'mix(vec3(0.96, 1.00, 1.04), vec3(1.06, 1.03, 0.92), iriHueT)',
      '(vTreePos.y - 0.05) / 0.18',
    ]) {
      expect(defaultFrag).toContain(leafMarker);
      expect(foliageFrag).toContain(leafMarker); // 叶域逐字同源指示串
    }
  });
});

// ── 分档实装 ───────────────────────────────────────────────────────────────────

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    for (const make of [createIrisCanopyMaterial, createIrisScapeMaterial, createIrisCanopyDepthMaterial]) {
      const implicit = track(make());
      const explicit = track(make('high'));
      const lib = implicit instanceof THREE.MeshDepthMaterial ? THREE.ShaderLib.depth : THREE.ShaderLib.physical;
      expect(propsOf(implicit)).toEqual(propsOf(explicit));
      expect((implicit.customProgramCacheKey as () => string)()).toBe((explicit.customProgramCacheKey as () => string)());
      const a = assemble(implicit, lib);
      const b = assemble(explicit, lib);
      expect(a.fragmentShader).toBe(b.fragmentShader);
      expect(a.vertexShader).toBe(b.vertexShader);
    }
  });

  it('分档缓存键：canopy 6 键（level × preset = 3 × 2）+ scape 3 + depth 3 = **12 键互异**（配方变即键变——分档/分卡间不共享 program）+ 键位后缀链（canopy default 三档 +dither+fat / foliage 三档 +dither / scape +dither / depth 裸——fade/公共修两层 hook 的键叠加）', () => {
    const keys = new Set<string>();
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        keys.add((track(createIrisCanopyMaterial(level, preset)).customProgramCacheKey as () => string)());
      }
      keys.add((track(createIrisScapeMaterial(level)).customProgramCacheKey as () => string)());
      keys.add((track(createIrisCanopyDepthMaterial(level)).customProgramCacheKey as () => string)());
    }
    expect(keys.size).toBe(12);
    for (const key of keys) expect(key).toContain('iris:'); // 前缀不与先例混缓存
    for (const level of ['high', 'mid', 'low'] as const) {
      expect((track(createIrisCanopyMaterial(level)).customProgramCacheKey as () => string)()).toMatch(/iris:canopy[^+]*\+dither\+fat$/); // default：fade + fat 两层
      expect((track(createIrisCanopyMaterial(level, 'foliage')).customProgramCacheKey as () => string)()).toMatch(/\+dither$/); // foliage：fade 一层（无 +fat）
      expect((track(createIrisScapeMaterial(level)).customProgramCacheKey as () => string)()).toContain('+dither'); // 葶管 fade
      expect((track(createIrisCanopyDepthMaterial(level)).customProgramCacheKey as () => string)()).not.toContain('+dither'); // 深度不注入 fade（T021.3 深度一律不注入）
    }
  });

  it('canopy Mid/Low 档差（花域 SIMPLE + 叶团/纵脉/缘带随档去〔透射 High/Mid 保留〕+ Low 去透射）+ 域分支全档在位（材质键控兜底）+ uTime 桥接三档两卡不缺位 + 深度分档：单一叶 SDF 三档同体 + 花卡 SIMPLE 三档同体 + 守卫三档在位', () => {
    for (const level of ['mid', 'low'] as const) {
      const defaultFrag = assemble(track(createIrisCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(defaultFrag).toContain('if (vUv.y >= 7.0) {'); // 域分支全档在位（default——材质键控兜底）
      expect(defaultFrag).toContain('iriDiscR'); // 花域 SIMPLE
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createIrisCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).not.toContain('iriClumpR = facVnoise'); // 叶团 Mid/Low 去
        expect(frag).not.toContain('iriVNv'); // 纵脉 High only
      }
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const material = track(createIrisCanopyMaterial(level, preset));
        expect(materialUniformsOf(material).uTime).toBeDefined(); // uTime 桥接不缺位
      }
      const depthFrag = assemble(track(createIrisCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(depthFrag).toContain('step(0.0001, iriRand)'); // 实心守卫三档在位
      expect(depthFrag).toContain('iriDiscR'); // SIMPLE 盘级三档同体
    }
  });
});

// ── program 键纪律与工厂所有权 ─────────────────────────────────────────────────

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createIrisCanopyMaterial());
    const b = track(createIrisCanopyMaterial());
    expect(a).not.toBe(b);
    expect((a.customProgramCacheKey as () => string)()).toBe((b.customProgramCacheKey as () => string)());
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // 独立 uniforms 对象
    const bundleA = buildIrisMaterials();
    const bundleB = buildIrisMaterials();
    expect(bundleA.canopy).not.toBe(bundleB.canopy); // 三件套每次全 new
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 0.46 光滑微泽 + 域覆写档位（花域 0.68 微泽 / 葶系统卡 0.50 微哑）', () => {
    const canopy = track(createIrisCanopyMaterial());
    expect((canopy as THREE.MeshStandardMaterial).metalness).toBe(0);
    expect((canopy as THREE.MeshStandardMaterial).roughness).toBe(0.46);
    const highFrag = assemble(canopy, THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('roughnessFactor = 0.68;');
    expect(highFrag).toContain('roughnessFactor = 0.50;');
  });
});

// ── 单入口三件套 ───────────────────────────────────────────────────────────────

describe('单入口三件套（3a asset 入口冻结消费面 buildIrisMaterials(level, preset) → { scape; canopy; canopyDepth }）', () => {
  it('件名契约（scape/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + 葶管不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const bundle = buildIrisMaterials(level, preset);
        track(bundle.scape);
        track(bundle.canopy);
        track(bundle.canopyDepth);
        expect(bundle.scape).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
        expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
        expect((bundle.canopy.customProgramCacheKey as () => string)()).toBe(
          (createIrisCanopyMaterial(level, preset).customProgramCacheKey as () => string)(),
        );
        const viaFactory = assemble(track(createIrisCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const viaBundle = assemble(bundle.canopy, THREE.ShaderLib.physical);
        expect(viaBundle.fragmentShader).toBe(viaFactory.fragmentShader);
      }
      const scapeBundle = buildIrisMaterials(level);
      const scapeFactory = assemble(track(createIrisScapeMaterial(level)), THREE.ShaderLib.physical);
      expect(assemble(scapeBundle.scape, THREE.ShaderLib.physical).fragmentShader).toBe(scapeFactory.fragmentShader);
    }
  });
});

// ── 成本记账 ───────────────────────────────────────────────────────────────────

describe('成本记账（10 万实例每像素纪律：canopy High 叶/葶系统卡路径 ≈9.5×〔叶路径——vnoise 1×=3×〕/ 花路径 ≈7× 纯 ALU / scape ≈4.5× / 深度 ≈6.5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High 两卡 4 处；Mid/Low 3 处；scape High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    for (const preset of [undefined, 'foliage'] as const) {
      expect(count(assemble(track(createIrisCanopyMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1（花路径纯 ALU）
    }
    for (const preset of [undefined, 'foliage'] as const) {
      for (const level of ['mid', 'low'] as const) {
        expect(count(assemble(track(createIrisCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
      }
    }
    expect(count(assemble(track(createIrisScapeMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createIrisScapeMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createIrisScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createIrisCanopyMaterial()), track(createIrisScapeMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(count(assemble(track(createIrisCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
    }
  });

  it('全源零循环/零纹理采样（D13）；**全资产零 atan**（双 z³ 复数幂免 atan + 剑叶纺锤包络无角向场）', () => {
    const shaders = [
      assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createIrisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical),
      assemble(track(createIrisCanopyMaterial('mid')), THREE.ShaderLib.physical),
      assemble(track(createIrisScapeMaterial()), THREE.ShaderLib.physical),
      assemble(track(createIrisCanopyDepthMaterial()), THREE.ShaderLib.depth),
    ];
    for (const shader of shaders) {
      for (const source of [shader.vertexShader, shader.fragmentShader]) {
        expect(source).not.toContain('for (');
        expect(source).not.toContain('while');
        expect(source).not.toContain('texture'); // 零贴图零采样（D13）
        expect(count(source, 'atan(')).toBe(0); // 全资产零 atan
      }
    }
  });
});

// ── 注入点缺失即抛 ─────────────────────────────────────────────────────────────

describe('注入点缺失即抛（首次渲染前暴雷）', () => {
  it('片元 map_fragment 摘除 → 三工厂均抛「注入点缺失」', () => {
    for (const make of [createIrisCanopyMaterial, createIrisScapeMaterial, createIrisCanopyDepthMaterial]) {
      const material = track(make());
      const lib = material instanceof THREE.MeshDepthMaterial ? THREE.ShaderLib.depth : THREE.ShaderLib.physical;
      const shader = {
        vertexShader: lib.vertexShader,
        fragmentShader: lib.fragmentShader.replace('#include <map_fragment>', ''),
        uniforms: {},
      };
      expect(() => material.onBeforeCompile(shader as unknown as WebGLProgramParametersWithUniforms, {} as unknown as THREE.WebGLRenderer)).toThrow('注入点缺失');
    }
  });

  it('顶点 begin_vertex / common 摘除 → 抛「注入点缺失」', () => {
    for (const anchor of ['#include <begin_vertex>', '#include <common>']) {
      for (const make of [createIrisCanopyMaterial, createIrisScapeMaterial, createIrisCanopyDepthMaterial]) {
        const material = track(make());
        const lib = material instanceof THREE.MeshDepthMaterial ? THREE.ShaderLib.depth : THREE.ShaderLib.physical;
        const shader = {
          vertexShader: lib.vertexShader.replace(anchor, ''),
          fragmentShader: lib.fragmentShader,
          uniforms: {},
        };
        expect(() => material.onBeforeCompile(shader as unknown as WebGLProgramParametersWithUniforms, {} as unknown as THREE.WebGLRenderer)).toThrow('注入点缺失');
      }
    }
  });

  it('片元 roughnessmap_fragment（canopy 全档全 preset）与 opaque_fragment（canopy High/Mid——Low 无透光注入）摘除 → 抛「注入点缺失」', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const material = track(createIrisCanopyMaterial(level, preset));
        const shader = {
          vertexShader: THREE.ShaderLib.physical.vertexShader,
          fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <roughnessmap_fragment>', ''),
          uniforms: {},
        };
        expect(() => material.onBeforeCompile(shader as unknown as WebGLProgramParametersWithUniforms, {} as unknown as THREE.WebGLRenderer)).toThrow('注入点缺失');
        if (level !== 'low') { // Low 无透光注入（opaque 摘除不触发）
          const shader2 = {
            vertexShader: THREE.ShaderLib.physical.vertexShader,
            fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <opaque_fragment>', ''),
            uniforms: {},
          };
          expect(() => material.onBeforeCompile(shader2 as unknown as WebGLProgramParametersWithUniforms, {} as unknown as THREE.WebGLRenderer)).toThrow('注入点缺失');
        }
      }
    }
  });
});

// ── 结构完整性 ─────────────────────────────────────────────────────────────────

describe('结构完整性（include 全展开后配平差值不变）', () => {
  it('canopy（physical 两卡三档抽查）与 scape/深度注入后花括号配平差值与原版一致', () => {
    const cases: [THREE.Material, { vertexShader: string; fragmentShader: string }][] = [
      [track(createIrisCanopyMaterial()), THREE.ShaderLib.physical],
      [track(createIrisCanopyMaterial('mid', 'foliage')), THREE.ShaderLib.physical],
      [track(createIrisCanopyMaterial('low')), THREE.ShaderLib.physical],
      [track(createIrisScapeMaterial()), THREE.ShaderLib.physical],
      [track(createIrisCanopyDepthMaterial()), THREE.ShaderLib.depth],
    ];
    for (const [material, lib] of cases) {
      const assembled = assemble(material, lib);
      for (const source of [assembled.vertexShader, assembled.fragmentShader]) {
        expect(braceDelta(expandIncludes(source))).toBe(braceDelta(expandIncludes(source === assembled.vertexShader ? lib.vertexShader : lib.fragmentShader)));
      }
    }
  });
});

// ── 跨 include 作用域 + vec/float 维度守卫（GLSL 编译冒烟静态守卫）──────────────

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

  /** guard 本体：注入段内出现的每个 iri* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\biri[A-Z][A-Za-z0-9_]*/g) ?? []);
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

  it('冠卡三档两卡：roughnessmap 注入段消费的 iri* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 iriClumpR；Mid/Low 无 iri* 消费亦守卫空集）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createIrisCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(shader.fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(shader.fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('葶管三档：map 注入段 iri* 标识符顶层声明守卫（iriTone/iriScapeMul High·Mid；Low 零 iri 消费守卫空集）+ 葶管无 roughness 注入（absence 锁）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createIrisScapeMaterial(level)), THREE.ShaderLib.physical);
      const segment = injectedSegmentAfter(shader.fragmentShader, '#include <map_fragment>');
      crossIncludeScopeGuard(shader.fragmentShader, segment, `scape:${level}`);
      expect(shader.fragmentShader).not.toContain('roughnessFactor =');
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 iri* 标识符（iriBackF/iriTransVar/iriCardAlpha）同守——High/Mid 两卡（default 三分支透射段域门控内声明于 main 顶层）', () => {
    for (const level of ['high', 'mid'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createIrisCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchor = '#if NUM_DIR_LIGHTS > 0';
        const idx = shader.fragmentShader.indexOf(anchor);
        expect(idx).toBeGreaterThanOrEqual(0);
        const segment = { start: idx, text: shader.fragmentShader.slice(idx, shader.fragmentShader.indexOf('#include <opaque_fragment>', idx)) };
        crossIncludeScopeGuard(shader.fragmentShader, segment, `transl:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('跨 include 类型守卫（011.8 同型事故——float 顶层声明 × vec3 注入块消费）：花 iriFallCol/iriStdCol/iriFCol 为 vec3 声明合法链 / 叶 iriHue·iriMul 为 vec3 链 / 葶 iriScapeMul 显式 vec3 构造', () => {
    const canopy = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(canopy).toContain('vec3 iriHue = mix(');
    expect(canopy).toContain('vec3 iriFallCol = mix(');
    expect(canopy).toContain('vec3 iriStdCol = ');
    expect(canopy).toContain('vec3 iriFCol = iriFallCol;');
    expect(canopy).toMatch(/vec3 iriMul = iriHue \* iriLuma/); // fan/葶系统卡两分支同名 vec3（兄弟作用域合法）
    const scape = assemble(track(createIrisScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scape).toContain('vec3 iriScapeMul = vec3(0.96 + 0.08 * iriTone);');
  });
});

// ── TimeUniformService 兼容 ────────────────────────────────────────────────────

describe('TimeUniformService 兼容（冻结风相位——固定机位取证纪律）', () => {
  it('冻结期间广播仍写当前值（uTime 常量——丛静止）；材质对象兼容', () => {
    const material = track(createIrisCanopyMaterial());
    const uniforms = materialUniformsOf(material);
    const before = uniforms.uTime!.value as number;
    expect(Number.isFinite(before)).toBe(true);
    uniforms.uTime!.value = before + 0;
    expect(uniforms.uTime!.value).toBe(before); // 冻结语义（写常量）
  });
});

// ── T014.10R Step 2 单朵卡心锚定回归（014.10R 两公共修之一）──────────────────────

describe('T014.10R Step 2 单朵卡心锚定回归（gardenia/nerium 逐字结构——观花族铺开第七资产；Site 三参与散列预处理）', () => {
  it('Site 结构字面：bx = s − s_c / by = (t − 8.475)·0.33898（卡心纵向锚 + 名义折算 1/2.95）/ hash 源 = fract(s_c·4093.7) 散列预处理（signed 实数 → [0,1) 变奏源）/ present 恒 1（株级疏布归 3a 人口层——卡级缺席语义废止）+ 位点阵折叠链 absence（iriSigT/iriKy/逐行 sin-hash）', () => {
    const frag = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const site = siteOf(frag);
    expect(site).toContain('iriFHm = fract(iriFPh * 4093.7);'); // 散列预处理（s_c signed 实数）
    expect(site).toContain(`return vec4(iriFS - iriFPh, (iriFT - ${fmtT(FLOWER_V_CENTER)}) * ${fmtT(FLOWER_V_TO_S_GLSL)}, iriFHm, 1.0);`); // 单朵卡心锚定三件 + present 恒 1
    expect(site).not.toContain('iriSigT'); // 位点阵折叠 absence
    expect(site).not.toContain('iriKy'); // 行折叠 absence
    expect(site).not.toContain('293.3'); // 逐行/逐点 sin-hash 链 absence
    expect(frag).toContain('float iriFPh = iriFUv.x;'); // 花卡 u = 卡心横向锚（与 aLeafRand 同值双消费）
  });

  it('**JS 镜像散列一致性**：hm = fract(s_c·4093.7) 乘法散列 CPU/GPU 逐位一致（JS Number 与 GLSL float 同式复算）+ 卡心锚定折算（卡心 s = s_c、t = 8.475 处 bx = by = 0——朵位 = 卡 uv 中心精确）+ |s_c| > 0.0001 安全（深度 abs 守卫不误触发——s_c signed 实数域）', () => {
    for (let i = 0; i < 300; i++) {
      const ph = (fract(Math.sin(i * 91.7) * 43758.5453) - 0.5) * 10; // signed 实数域（3a 花位散布带）
      const F = irisFlowerCoreJS(ph, ph, 8.475); // 卡 uv 中心 = 朵位
      expect(F.bx).toBeCloseTo(0, 12); // bx = s − s_c = 0（卡心锚定精确）
      expect(F.by).toBeCloseTo(0, 12); // by = (t − 8.475)·ASP2 = 0
      expect(F.hm).toBeCloseTo(fract(ph * HASH_SCATTER), 12); // 散列镜像一致
    }
  });
});

// ── T014.10R 花域 alphatest fwidth 距离侵蚀补偿（fat 对称阈——014.10R 两公共修之二）────

describe('T014.10R 花域 A2C fwidth 距离侵蚀补偿（对称窗 + 窗宽钳 1 + 域门 step(7.0, vUv.y)——default canopy 第三层 hook 专属；**白瓣短波吸收修不适用记档**：蓝紫 albedo 结构性免疫——absence 锁）', () => {
  /** a_symclamp / original 的 JS 镜像（gardenia step3a-static 同式——对称窗数学性质） */
  const sstepT = (a: number, b: number, x: number): number => {
    const t = clamp((x - a) / (b - a || 1e-12), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const symClampJS = (alpha: number, w: number): number => sstepT(0.5 - 0.5 * Math.min(w, 1), 0.5 + 0.5 * Math.min(w, 1), alpha);
  const originalJS = (alpha: number, w: number): number => sstepT(0.5, 0.5 + w, alpha);

  it('注入在位 + 域限定：default 三档 fragmentShader 含补偿块（fwidth 捕获 + min(w,1) 钳 + mix 域路由 + 对称窗分支 + 叶/葶系统卡原式分支 + 双 discard 分支；**域门 = step(7.0, vUv.y)——本资产花域冻结 v 契约**）；**default 无 `#include <alphatest_fragment>` 原句（include 行已被补偿块替换）**；foliage/scape/深度零补偿块（iriFw absence）且原句恰一次', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createIrisCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('float iriFwRaw = fwidth(diffuseColor.a);');
      expect(frag).toContain('float iriFwAA = min(iriFwRaw, 1.0);'); // 窗宽钳 1（AA 带屏宽 ≤1px 物理上界）
      expect(frag).toContain('smoothstep(alphaTest - 0.5 * iriFwAA, alphaTest + 0.5 * iriFwAA, diffuseColor.a)'); // 花域对称窗
      expect(frag).toContain('smoothstep(alphaTest, alphaTest + iriFwRaw, diffuseColor.a)'); // 非花域：r0.186 原式逐位（w 未钳）
      expect(frag).toContain('step(7.0, vUv.y)'); // 冻结 v 契约域路由（mix/step 非 if——quad 导数均匀控制流）
      expect(frag).toContain('if (diffuseColor.a == 0.0) discard;'); // A2C 分支 discard 原语义
      expect(frag).toContain('if (diffuseColor.a < alphaTest) discard;'); // 非 MSAA 硬阈回退分支原句
      expect(count(frag, '#include <alphatest_fragment>')).toBe(0); // include 行已被补偿块替换
    }
    for (const material of [
      track(createIrisCanopyMaterial('high', 'foliage')),
      track(createIrisCanopyMaterial('mid', 'foliage')),
      track(createIrisCanopyMaterial('low', 'foliage')),
      track(createIrisScapeMaterial()),
    ]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('iriFw'); // 非花域材质零补偿块
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1); // 原句保留（fade append-only）
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createIrisCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(frag).not.toContain('iriFw'); // 深度链零补偿（影 pass 走 #else 硬阈无侵蚀）
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1);
    }
  });

  it('hook 顺序：补偿块先于 fade dither discardBody（fade append-only 锚 include 行后，补偿替换该行后 discardBody 落位其后顶层）', () => {
    const frag = assemble(track(createIrisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const compIdx = frag.indexOf('float iriFwRaw = fwidth(diffuseColor.a);');
    const fadeIdx = frag.indexOf('float tfdNoise =');
    expect(compIdx).toBeGreaterThan(0);
    expect(fadeIdx).toBeGreaterThan(compIdx);
  });

  it('键纪律：default 三档键以 +dither+fat 结尾（fade 键之上第三层追加——配方变即键变）；foliage 键不含 +fat；补偿注入点缺失即抛（alphatest include 摘除 → 「注入点缺失」——fade/补偿两层任一锚点漂移在首次渲染前暴雷）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const key = (track(createIrisCanopyMaterial(level)).customProgramCacheKey as () => string)();
      expect(key.endsWith('+dither+fat')).toBe(true);
    }
    expect((track(createIrisCanopyMaterial('high', 'foliage')).customProgramCacheKey as () => string)()).not.toContain('+fat');
    const material = track(createIrisCanopyMaterial());
    const shader = {
      vertexShader: THREE.ShaderLib.physical.vertexShader,
      fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <alphatest_fragment>', ''),
      uniforms: {},
    };
    expect(() => material.onBeforeCompile(shader as unknown as WebGLProgramParametersWithUniforms, {} as unknown as THREE.WebGLRenderer)).toThrow('注入点缺失');
  });

  it('公式数值镜像（gardenia step3a-static 同式）：平区 α=1 恒恢复 1.0（w 任意）/ 边缘 α=0.5 恰 0.5（AA 半覆盖语义——对称窗中心 = 硬阈中心）/ 近平区 α=0.95 w=1.6 ≈ 0.993 / AA 带 α=0.55 w=0.17 ≈ 0.89 / 外区 α=0.3 w=1.2 ≈ 0.216（钳位下限外扩轻微溢出可接受）vs original 0（原式外半坡全灭）', () => {
    for (const w of [0.17, 0.9, 1.2, 1.4, 1.6, 2.0]) {
      expect(symClampJS(1.0, w)).toBeCloseTo(1.0, 12); // 平区恒满覆盖（远距恢复）
      expect(symClampJS(0.5, w)).toBeCloseTo(0.5, 12); // 边缘恒半覆盖（对称窗中心性质）
    }
    expect(symClampJS(0.95, 1.6)).toBeCloseTo(0.993, 2);
    expect(symClampJS(0.55, 0.17)).toBeCloseTo(0.89, 2);
    expect(symClampJS(0.3, 1.2)).toBeCloseTo(0.216, 2);
    expect(originalJS(0.3, 1.2)).toBe(0); // 原式外半坡全灭
    expect(originalJS(1.0, 1.6)).toBeCloseTo(0.232, 2); // 原式平区侵蚀量级
  });

  it('**白瓣短波吸收修 absence 锁**（gardenia 白系专属修——本资产蓝紫 albedo 主谱对 day 预设 IBL 蓝谱结构性免疫，零复制零代码）：全材质零 warm 衰减向量 vec3(1.8, 0.7, 0.16) + 零 indirectDiffuse/Specular mix 罩（吸收块整类 absence）', () => {
    for (const material of [
      track(createIrisCanopyMaterial()),
      track(createIrisCanopyMaterial('mid')),
      track(createIrisCanopyMaterial('low')),
      track(createIrisCanopyMaterial('high', 'foliage')),
      track(createIrisScapeMaterial()),
    ]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('vec3(1.8, 0.7, 0.16)'); // warm 衰减向量 absence
      expect(frag).not.toContain('indirectDiffuse = mix('); // 吸收块整类 absence
      expect(frag).not.toContain('indirectSpecular = mix(');
    }
  });
});

afterEach(() => disposeAll());
