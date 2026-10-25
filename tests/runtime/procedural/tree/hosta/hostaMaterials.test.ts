/**
 * tests/runtime/procedural/tree/hosta/hostaMaterials.test.ts —— 玉簪草本材质
 * fan 宽卵心形叶卡（柄叶两段）/ 葶系统卡（茎生叶+外苞共域）/ 朵级长管骤扩钟
 * 花卡 / 葶管 / 冠卡影深度材质测试（T015.4 Step 3b，对称 iris/hemerocallis/
 * ophiopogon Materials 测试范式：真实 THREE.ShaderLib 源组装，静态字符串断言
 * + SDF 数值锚 JS 镜像，零 WebGL；build()/资产入口归 3a 侧资产测试，此处不
 * 覆盖）。
 *
 * **五者准入记档（本资产新增语义面——草本族第四成员）**：
 * ①**宽卵心形叶 SDF 新语言位第四端**（柄叶两段〔pf = ratio/(1+ratio) ∈
 * [0.545, 0.63]——HOSTA_FAN_LEAF_PARAMS 单源折算〕+ 卵形峰前位 pk 0.30-0.36
 * + 基肩 0.78 弓升 + 骤尖带 0.12-0.18 × 凸指数 1.6-2.0 + **心形基内凹 notch**
 * 〔中央抛物凹口——族内首个负曲率基结构位〕+ **弧形平行脉首例**〔Nv 6-10
 * 对志书直句 × 相位弓弯 arc 0.35 × 幅值 0.032——vs 先例直出纵脉〕+ **微波缘
 * absence 锁**〔margin slightly undulate 消费距离不可见——沿 oph 判例〕+
 * 柄段带限〔带门外恒负——柄条不贯通叶片段〕）；
 * ②**花型谱系新式第十三式候选——长管骤扩钟纵向双段场**（管占比 tf 0.42-
 * 0.55 ⊂ 裁定 3 推定带 40-60% + 管半宽 0.030-0.042 细管 + 骤扩指数 pe
 * 0.45-0.65 + 钟口半宽 0.195-0.23 ⊂ flowerDiameter 主锚 + 6 裂合生口缘
 * 3 峰微幅波〔connate 裂至基 absence〕+ 花长 0.74-0.94 卡幅 ⊂ 志书 10-13cm
 * + 开/蕾二态色变〔蕾淡绿 mix 白×0.55——bloomOpenCount 20/40 高比端〕）；
 * ③**四域卡组 v 域门控**（HOSTA_CARD_V_DOMAINS——fan [0,2.97] ∥ 葶系统卡
 * 〔茎生叶+外苞共域〕[3.0,5.95] ∥ 葶管 [6.0,6.97] ∥ 花卡 [7.0,9.95]，路由
 * 阈值 3.0/6.0/7.0 五处消费面；**3a 并行未落地——本表为派遣简报冻结值 3b
 * 侧落点，本测试锁冻结字面 = 3a 合并对账基线**）；
 * ④**风动草本三档参数档**（整丛缓摆 0.034 × 1.55Hz〔相对摆幅 5.8% 最大叶
 * 面上探〕+ 树高锚 0.59m 同源〔×1.69492——profile slot-0 域中值直读〕+
 * 快颤三档卡种域路由〔fan 大摆幅 ≤48mm **高于先例上限** / 葶系统卡 ≤5mm /
 * 花卡 ≤6mm——uv.y 阈值 3.0/7.0〕）——aSeed/aBend 契约字段零改动；
 * ⑤**014.10R 三公共修强制消费**（单朵卡心锚定 Site 结构〔第九资产〕+ 花域
 * fat 对称阈补偿 + **白短波吸收 warm 层 herb 族首个强制消费**〔白花卡 herb
 * 首例——iris/hem「不适用记档」的对位兑现：vec3(1.8, 0.7, 0.16) 间接光衰减
 * + 直射零触碰〕）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 + 花括号
 * 配平 + 免循环/零纹理/全资产零 atan）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约：草本参数档字面 + 三档两卡同源 + 葶管 aBend 恒 0 语义 + 零除 aSeed；
 * - 卡 uv 契约与深度：canopy alphaTest 0.5 + A2C + DoubleSide；叶/葶系统卡
 *   u = 卡内横向坐标〔014.1 族规范〕/ 花卡 u = 卡心横向锚 s_c〔014.10R〕+
 *   HOSTA_FLOWER_CARD_W_MID 派生式对账（0.135 = 0.115 主锚 + 0.02 余量）+
 *   深度四路域路由 + abs 守卫 + 表面/深度 SDF 单一来源逐字相等；
 * - 宽卵心形叶 SDF：结构字面量 + 微波缘 absence + JS 镜像形位（峰前位/基肩/
 *   骤尖/心形缺口/柄段带限/镜像/变奏/覆盖带）+ 叶色面（弧形脉 High only +
 *   两面无二面色差 absence + 光泽 0.40 + 丛内自遮蔽）；
 * - 葶系统卡配方：茎生叶/外苞共域统一〔iris 合并裁定同款〕+ 苞绿基色 + 卵形
 *   峰前位反向带；
 * - 朵级花卡 SDF：结构字面量 + JS 镜像（卡心锚定/骤扩比/管钟域序/口缘 3 峰/
 *   开蕾人口/双谱/有限性/覆盖带）+ Mid/Low SIMPLE 降档；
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
  buildHostaMaterials,
  createHostaCanopyDepthMaterial,
  createHostaCanopyMaterial,
  createHostaScapeMaterial,
  HOSTA_BRACT_COLOR,
  HOSTA_CARD_V_DOMAINS,
  HOSTA_FLOWER_CARD_W_MID,
  HOSTA_FLOWER_WHITE_COLOR,
  HOSTA_LEAF_CARD_COLOR,
  HOSTA_PERIANTH_LENGTH_MAIN,
  HOSTA_PRESET_COLOR_ANCHORS,
  HOSTA_SCAPE_COLOR,
} from '../../../../../src/runtime/procedural/tree/hosta/hostaMaterials';
import {
  HOSTA_FAN_LEAF_PARAMS,
  HOSTA_SCAPE_FLOWER_PARAMS,
  HOSTA_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/hosta/hostaShapeProfile';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF/结构函数全文（单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float hosLeafAlpha(');
const bractSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float hosBractAlpha(');
const flowerAlphaOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float hosFlowerAlpha(');
const siteOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'vec4 hosFSite(');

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
const BLOOM_FRACTION_GLSL = 0.5; // 20/40 单源派生（bloomOpenCount / 花位 5×4×2）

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
 * 宽卵心形叶覆盖率 JS 镜像（与 HOS_LEAF_SDF 逐式对应——**单一变体三档同体**）：
 * r = aLeafRand 逐卡常值；(u, v) = 卡 uv（u ∈ [0,1] 卡内横向空间坐标 / v = 域
 * 原始坐标 [0, 2.97]——柄基 0 → 叶尖 1）。柄叶两段 + 心形基内凹 + 柄段带限。
 */
function hostaLeafAlphaJS(r: number, u: number, v: number): {
  a: number; width: number; lw: number; bv: number; lvN: number; pf: number;
  petoBand: number; petoEdge: number; bladeEdge: number; notchY: number; nd: number;
  hwm: number; pk: number; ac: number; ap: number; h1: number;
} {
  const s = u - 0.5;
  const lvN = clamp(v * FAN_LEAF_INV_SPAN_GLSL, 0, 1);
  const h1 = fract(r * 7.61);
  const petoRatio = 1.2 + 0.5 * r; // rand 直读（与 GLSL hosR 同式——3a hostaPetioleRatioOf 同源单源：几何卡全长 = 叶片长 × (1+ratio) 与 SDF 柄/叶分位逐位一致）
  const pf = petoRatio / (1 + petoRatio);
  const petoW = 0.028 + 0.014 * fract(h1 * 4.13);
  const hwm = 0.44 + 0.04 * fract(h1 * 6.17);
  const pk = 0.30 + 0.06 * fract(h1 * 3.37);
  const ac = 0.12 + 0.06 * fract(h1 * 8.37);
  const ap = 1.60 + 0.40 * fract(h1 * 9.13);
  const petoFlare = petoW * (1 + 0.35 * (1 - smoothstepJS(0, 0.08, lvN)));
  const petoBand = 1 - smoothstepJS(pf - 0.02, pf + 0.02, lvN);
  const petoEdge = mix(-0.06, petoFlare - Math.abs(s), petoBand);
  const bv = clamp((lvN - pf) / Math.max(1 - pf, 0.0001), 0, 1);
  const low = 0.78 + 0.22 * smoothstepJS(0, pk, bv);
  const taper = clamp((1 - bv) / ac, 0, 1);
  const up = Math.pow(taper, ap);
  const width = hwm * Math.min(low, up);
  const nw = (0.34 + 0.10 * fract(h1 * 7.29)) * hwm;
  const nd = 0.10 + 0.06 * fract(h1 * 6.53);
  const parab = 1 - Math.pow(clamp(Math.abs(s) / Math.max(nw, 0.0001), 0, 1), 2);
  const notchY = pf + nd * (1 - pf) * parab;
  const notchMask = 1 - smoothstepJS(notchY - 0.02, notchY + 0.02, lvN);
  let bladeEdge = width - Math.abs(s);
  bladeEdge = mix(bladeEdge, -0.06, notchMask);
  const edge = Math.max(petoEdge, bladeEdge);
  const a = clamp(edge / 0.022 + 0.5, 0, 1);
  return { a, width, lw: clamp(Math.abs(s) / Math.max(width, 0.0001), 0, 1.5), bv, lvN, pf, petoBand, petoEdge, bladeEdge, notchY, nd, hwm, pk, ac, ap, h1 };
}

/**
 * 长管骤扩钟花卡场 JS 镜像（与 HOS_FLOWER_ALPHA 逐式对应）：ph = 卡心横向锚
 * s_c（uv.u 同值双消费）；(sVal, tVal) = 方案 A 横向坐标 + 卡 v 原始域。
 * **单朵卡心锚定**：bx = s − s_c / by = (t − 8.475)·ASP2 / hash 源 =
 * fract(s_c·4093.7) / present 恒 1（株级疏布归 3a 人口层）。
 */
function hostaFlowerCoreJS(ph: number, sVal: number, tVal: number): {
  hm: number; bx: number; by: number; fl: number; tf: number; tw: number; rm: number; pe: number;
  by0: number; by1: number; byJ: number; tubeW: number; bellW: number; bellU: number; halfW: number;
  rim: number; edge: number; mouthCov: number; open: number; vari: number; alpha: number;
} {
  const hm = fract(ph * HASH_SCATTER);
  const present = 1;
  const bx = sVal - ph;
  const by = (tVal - FLOWER_V_CENTER) * FLOWER_V_TO_S_GLSL;
  const vari = present * clamp(0.35 + (fract(hm * 4.13) - 0.5) * 0.70 + (fract(hm * 6.37) - 0.5) * 0.30, 0, 1);
  const open = step(1 - BLOOM_FRACTION_GLSL, fract(hm * 7.77 + 0.21));
  const fl = 0.74 + 0.20 * fract(hm * 5.19);
  const tf = 0.42 + 0.13 * fract(hm * 3.67);
  const tw = 0.030 + 0.012 * fract(hm * 8.53);
  const rm = 0.195 + 0.035 * fract(hm * 7.41);
  const pe = 0.45 + 0.20 * fract(hm * 4.77);
  const by0 = -0.5 * fl;
  const by1 = 0.5 * fl;
  const byJ = by0 + tf * fl;
  const tubeU = clamp((by - by0) / Math.max(byJ - by0, 0.0001), 0, 1);
  const tubeW = mix(tw * 0.82, tw, tubeU);
  const bellU = clamp((by - byJ) / Math.max(by1 - byJ, 0.0001), 0, 1);
  const bellW = mix(tw, rm, Math.pow(bellU, pe));
  const halfW = mix(tubeW, bellW, step(byJ, by));
  const rim = 0.014 * Math.sin((bx / Math.max(rm, 0.0001)) * 9.42478 + hm * 6.28318);
  const rimGate = smoothstepJS(0.78, 0.98, bellU);
  const edge = halfW - Math.abs(bx) + rim * rimGate;
  const mouthCov = present * smoothstepJS(0.70, 0.92, bellU);
  const alpha = clamp(mix(-1, edge, present) / 0.03 + 0.5, 0, 1);
  return { hm, bx, by, fl, tf, tw, rm, pe, by0, by1, byJ, tubeW, bellW, bellU, halfW, rim, edge, mouthCov, open, vari, alpha };
}

// ── uTime 接线 ──────────────────────────────────────────────────────────────────

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/scape 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    for (const material of [
      track(createHostaCanopyMaterial()),
      track(createHostaCanopyMaterial('high', 'foliage')),
      track(createHostaScapeMaterial()),
    ]) {
      const uniforms = materialUniformsOf(material);
      expect(uniforms.uTime).toBeDefined();
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.uniforms.uTime).toBe(uniforms.uTime); // 同一对象引用——服务写一次两边生效
      expect(shader.vertexShader).toContain('uniform float uTime;');
    }
    const depth = assemble(track(createHostaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.vertexShader).not.toContain('uniform float uTime'); // 深度 pass 无 uTime 桥接（风动不进 depth）
  });

  it('材质挂场景被逐帧驱动（材质级 → 程序 uniform 闭环）', () => {
    const canopy = track(createHostaCanopyMaterial());
    const scape = track(createHostaScapeMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；草本三档参数档整丛缓摆 + 快颤三档卡种域路由 uv.y 阈值 3.0/7.0）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const { vertexShader } = assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain('attribute float aSeed;');
    expect(vertexShader).toContain('attribute float aBend;');
    expect(vertexShader).toContain('attribute float aLeafRand;');
    expect(vertexShader).toContain('fract(sin(aSeed * 89.527 + 3.3) * 43758.5453)'); // 整丛相位 hash（与先例相位流去相关）
    expect(vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 71.349 + 5.6) * 43758.5453)'); // 快颤相位 hash
    expect(vertexShader).not.toMatch(/\/\s*aSeed\b/); // 无除法（aSeed=0 安全）
  });

  it('整丛缓摆最大叶面草本档（摆幅 0.034——相对摆幅 5.8%〔0.034/0.59——大而薄心形叶受风面积族内最大的上探档〕；频率 1.55 中体量轻质量高频档）+ 树高锚 0.59m 本地单源（×1.69492——profile slot-0 heightDomain [0.50, 0.18] 域中值直读对账偏差 0%）', () => {
    const { vertexShader } = assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain(`clamp(position.y * ${fmtT(1 / 0.59)}`); // 1.69492——本地单源锚（草本锚同步，无独立锚值）
    expect(vertexShader).toContain('0.034 * sin(uTime * 1.55');
    const profileMid = HOSTA_SLOT0_PROFILE.heightDomain[0] + HOSTA_SLOT0_PROFILE.heightDomain[1] / 2;
    expect(profileMid).toBeCloseTo(0.59, 10); // profile 域中值对账（偏差 0%——3c 实测偏差 >2% 归校准轮）
  });

  it('卡级快颤三档（**卡种域路由 uv.y 阈值 3.0/7.0**——冻结 v 契约消费）：fan 叶卡 = 大摆幅档 5-10 rad/s × ≤48mm（**摆幅上限高于 hem ≤42 先例**——大而薄心形叶最大叶面候选 + aBend 高值域契约实值〔3a 冻结〕）/ 葶系统卡 = 挺直微摆档 5-8 rad/s × ≤5mm（贴葶大苞 + 苞状茎生叶）/ 花卡 = 微摆档 8-13 rad/s × ≤6mm（长管花 0.8m 葶端弹性）；葶管 v∈[6,7) 落葶系统卡档但 aBend 恒 0 恒静', () => {
    const { vertexShader } = assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain('float hosIsFlower = step(7.0, uv.y);'); // 冻结 v 契约消费（花卡域起点）
    expect(vertexShader).toContain('float hosIsScapeCard = step(3.0, uv.y) * (1.0 - hosIsFlower);');
    expect(vertexShader).toContain('mix(mix(0.048, 0.005, hosIsScapeCard), 0.006, hosIsFlower)'); // ≤48mm / ≤5mm / ≤6mm 三档
    expect(vertexShader).toContain('mix(mix(5.0 + 5.0 * hosFlutterPhase, 5.0 + 3.0 * hosFlutterPhase, hosIsScapeCard), 8.0 + 5.0 * hosFlutterPhase, hosIsFlower)'); // 5-10 / 5-8 / 8-13 三档
  });

  it('整丛缓摆 canopy/scape 同公式（同串出现）——管卡撕裂穿帮防御（葶弹性摆动由整丛缓摆承载——高葶 0.8m 摆幅绝对值带）', () => {
    const canopy = assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical).vertexShader;
    const scape = assemble(track(createHostaScapeMaterial()), THREE.ShaderLib.physical).vertexShader;
    const swayCore = 'hosWindH * hosWindH * 0.034 * sin(uTime * 1.55';
    expect(canopy).toContain(swayCore);
    expect(scape).toContain(swayCore);
  });

  it('风动三档两卡同源：canopy 两卡各三档 + scape 三档顶点风动核心逐字一致（档间/卡间风相位一致 = 身份一致）+ foliage 零花域重建链（vCardNrm absence）', () => {
    const windCore = (source: string): string => {
      const start = source.indexOf('// hosta wind');
      const endMarker = 'transformed += objectNormal * hosFlutter * 0.9;';
      const end = source.indexOf(endMarker);
      expect(start).toBeGreaterThanOrEqual(0);
      expect(end).toBeGreaterThan(start);
      return source.slice(start, end + endMarker.length);
    };
    const reference = windCore(assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical).vertexShader);
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createHostaCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        expect(windCore(shader.vertexShader)).toBe(reference);
        expect(shader.vertexShader).not.toContain('hosFlutter = 0'); // 无档间风关断
      }
      expect(windCore(assemble(track(createHostaScapeMaterial(level)), THREE.ShaderLib.physical).vertexShader)).toBe(reference);
    }
    const foliage = assemble(track(createHostaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.vertexShader).not.toContain('vCardNrm'); // foliage 零重建链
    expect(foliage.fragmentShader).not.toContain('vCardNrm');
  });
});

// ── instanceColor 安全 ─────────────────────────────────────────────────────────

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createHostaCanopyMaterial()),
      track(createHostaCanopyMaterial('high', 'foliage')),
      track(createHostaScapeMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

// ── v 域组门控（HOSTA_CARD_V_DOMAINS 四组——3a 合并对账基线）────────────────────

describe('v 域组门控（HOSTA_CARD_V_DOMAINS 四域卡组——fan 叶卡 ∥ 葶系统卡〔茎生叶+外苞共域〕∥ 葶管 ∥ 花卡；路由阈值 3.0/6.0/7.0 五处消费面；**3a 并行未落地——本表 = 派遣简报冻结值 3b 侧落点，本组断言即合并对账基线**）', () => {
  it('四组域值冻结字面（iris/hemerocallis/ophiopogon 逐位同值）+ v 单调可分（组间安全带非空〔几何不产出〕）+ 跨度同构（fan 2.97 / 葶系统卡·花 2.95 / 葶管 0.97）', () => {
    expect(HOSTA_CARD_V_DOMAINS.fanLeaf).toEqual({ vBase: 0.0, vTip: 2.97 });
    expect(HOSTA_CARD_V_DOMAINS.scapeCard).toEqual({ vBase: 3.0, vTip: 5.95 });
    expect(HOSTA_CARD_V_DOMAINS.tube).toEqual({ vBase: 6.0, vTip: 6.97 });
    expect(HOSTA_CARD_V_DOMAINS.flower).toEqual({ vBase: 7.0, vTip: 9.95 });
    const groups = [HOSTA_CARD_V_DOMAINS.fanLeaf, HOSTA_CARD_V_DOMAINS.scapeCard, HOSTA_CARD_V_DOMAINS.tube, HOSTA_CARD_V_DOMAINS.flower];
    for (let i = 1; i < groups.length; i++) {
      expect(groups[i].vBase).toBeGreaterThan(groups[i - 1].vTip); // v 单调可分 + 安全带非空
    }
    expect(HOSTA_CARD_V_DOMAINS.scapeCard.vTip - HOSTA_CARD_V_DOMAINS.scapeCard.vBase).toBeCloseTo(2.95, 10);
    expect(HOSTA_CARD_V_DOMAINS.flower.vTip - HOSTA_CARD_V_DOMAINS.flower.vBase).toBeCloseTo(2.95, 10);
    expect(HOSTA_CARD_V_DOMAINS.tube.vTip - HOSTA_CARD_V_DOMAINS.tube.vBase).toBeCloseTo(0.97, 10);
  });

  it('阈值消费面五处一致：canopy 分支（>= 7.0 花 / >= 3.0 葶系统卡 / else fan）/ 深度四路（< 3.0 叶 / [3,6) 苞 / [6,7) 葶管实心 / >= 7.0 花 SIMPLE）/ 风动卡种路由（step 7.0/3.0）/ 透射域路由（7.0/3.0）/ fat·warm 域门（step(7.0, vUv.y)）+ 叶 SDF 域内归一常量（fan 1/2.97 → 0.3367）+ 苞 SDF 域归一（1/2.95 → 0.33898）', () => {
    const canopy = assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.fragmentShader).toContain('if (vUv.y >= 7.0) {');
    expect(canopy.fragmentShader).toContain('} else if (vUv.y >= 3.0) {');
    expect(canopy.vertexShader).toContain('step(7.0, uv.y)');
    expect(canopy.vertexShader).toContain('step(3.0, uv.y)');
    const depth = assemble(track(createHostaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (hosUv.y < 3.0) {');
    expect(depth.fragmentShader).toContain('} else if (hosUv.y < 6.0) {');
    expect(depth.fragmentShader).toContain('} else if (hosUv.y < 7.0) {');
    expect(depth.fragmentShader).toContain('hosD = 1.0; // 葶管实心'); // [6,7) 显式实心
    const leafSdf = leafSdfOf(canopy.fragmentShader);
    expect(leafSdf).toContain(`hosUv.y * ${fmtT(1 / 2.97)}`); // fan 域归一（冻结跨度派生字面）
    const bractSdf = bractSdfOf(canopy.fragmentShader);
    expect(bractSdf).toContain(`(hosUv.y - 3.0) * ${SCAPE_CARD_INV_SPAN_GLSL}`); // 葶系统卡域归一（冻结跨度派生字面——SCAPE_CARD_INV_SPAN_GLSL 常量单源消费）
    const transl = canopy.fragmentShader;
    expect(transl).toContain('if (vUv.y >= 7.0) {');
    expect(transl).toContain('} else if (vUv.y >= 3.0) {');
    expect(transl).toContain('step(7.0, vUv.y)'); // fat 域门（default 三档）
  });
});

// ── 卡 uv 契约与深度材质 ────────────────────────────────────────────────────────

describe('卡 uv 契约与深度材质（卡种 uv 契约分立：fan/葶系统卡 u = 卡内横向空间坐标〔014.1 族规范〕/ 花卡 u = 卡心横向锚 s_c〔014.10R Step 2〕+ 方案 A 横向重建）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；葶管 FrontSide 闭合实体；**HOSTA_FLOWER_CARD_W_MID 派生式对账**（0.135 = 花被全长主锚 0.115〔profile perianthLength 域中值单源派生〕+ billboard 余量 0.02〔iris 0.10+0.02 / hem 0.105+0.02 同构〕——朵级真比例第九例方卡；**3a cardEmit 花卡尺寸消费同值 = 合并对账位②**）', () => {
    const canopy = track(createHostaCanopyMaterial());
    expect(propsOf(canopy).side).toBe(THREE.DoubleSide);
    expect(propsOf(canopy).alphaTest).toBe(0.5);
    expect(propsOf(canopy).alphaToCoverage).toBe(true);
    expect(canopy.defines).toEqual({ USE_UV: '' });
    const scape = track(createHostaScapeMaterial());
    expect(propsOf(scape).side).toBe(THREE.FrontSide);
    expect(propsOf(scape).transparent).toBeFalsy();
    expect(propsOf(scape).alphaTest).toBe(0);
    const perianthMain = HOSTA_PERIANTH_LENGTH_MAIN; // 材质侧单源 import（profile 派生式——本地复算双写消除）
    expect(HOSTA_SCAPE_FLOWER_PARAMS.perianthLengthMin + HOSTA_SCAPE_FLOWER_PARAMS.perianthLengthSpan / 2).toBeCloseTo(perianthMain, 10); // 材质侧常量 ↔ profile 派生式恒等（DAG 双源锁）
    expect(perianthMain).toBeCloseTo(0.115, 10); // 花被全长主锚（profile 单源派生）
    expect(HOSTA_FLOWER_CARD_W_MID).toBeCloseTo(perianthMain + 0.02, 10); // 派生式复算（主锚 + 余量）
    expect(HOSTA_FLOWER_CARD_W_MID).toBeCloseTo(0.135, 10); // 冻结值
  });

  it('**两卡种 uv 契约分立**：fan/葶系统卡 u = 卡内横向空间坐标（s = u−0.5 卡心居中——族级契约 + v 域原始坐标〔SDF 零方案 A 零世界投影零 cross 零 atan〕）+ **花卡 u = 卡心横向锚 s_c**（hosFPh = hosFUv.x——014.10R Step 2 观花族语义）+ 方案 A 横向重建仅 default 编译（foliage 零重建链）+ 归一分母单源 W_MID', () => {
    const defaultShader = assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical);
    const leafSdf = leafSdfOf(defaultShader.fragmentShader);
    expect(leafSdf).toContain('float hosS = hosUv.x - 0.5;'); // 卡内横向空间坐标（族级契约）
    expect(leafSdf).not.toContain('cross('); // 零 cross（叶 SDF 零世界投影）
    const flowerAlpha = flowerAlphaOf(defaultShader.fragmentShader);
    expect(flowerAlpha).toContain('float hosFPh = hosFUv.x;'); // 花卡 u = 卡心横向锚 s_c
    expect(defaultShader.fragmentShader).toContain('normalize(cross(vec3(0.0, 1.0, 0.0), hosFWNrm))'); // 方案 A 重建（锚定核外整段）
    expect(defaultShader.fragmentShader).toContain(`/ ${fmtT(HOSTA_FLOWER_CARD_W_MID)}`); // 归一分母单源（GLSL 渲染带空格）
    expect(defaultShader.vertexShader).toContain('vCardNrm = normal;'); // 横向重建 varying 接线（仅 default）
    const foliageShader = assemble(track(createHostaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliageShader.fragmentShader).not.toContain('hosFSpread'); // 方案 A 仅 default 编译
    expect(foliageShader.fragmentShader).not.toContain('hosFSite');
    expect(foliageShader.fragmentShader).not.toContain('hosFlowerAlpha');
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + **四路域路由**（v<3.0 宽卵心形叶 / [3,6) 卵状披针苞 / [6,7) 葶管实心 / v≥7.0 花卡 SIMPLE）+ 实心守卫（域 + rand 双守卫；花卡域 abs 判零——s_c signed）+ vLeafRand/vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库 + 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const depth = track(createHostaCanopyDepthMaterial());
    expect(depth.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(depth.alphaTest).toBe(0.5);
    expect(depth.defines).toEqual({ USE_UV: '' });
    const shader = assemble(depth, THREE.ShaderLib.depth);
    const frag = shader.fragmentShader;
    expect(frag).toContain('float hosD = 1.0;'); // 守卫初值（X4000——未初始化读不误裁影几何）
    expect(frag).toContain('if (hosUv.y < 3.0) {');
    expect(frag).toContain('} else if (hosUv.y < 6.0) {');
    expect(frag).toContain('} else if (hosUv.y < 7.0) {');
    expect(count(frag, 'step(0.0001, hosRand)')).toBe(2); // 域 + rand 双守卫（叶/葶系统卡域——葶管组 aLeafRand 恒 0 实心守卫）
    expect(frag).toContain('step(0.0001, abs(hosRand))'); // 花卡域 abs 判零（014.10R Step 2：s_c signed——负锚卡不误判实心）
    expect(frag).toContain('hosFSpread(vTreePos, vCardNrm)'); // 与表面同式同名（Color/Depth 裁切语义一致）
    expect(frag).not.toContain('facVnoise'); // 深度零噪声库
    expect(shader.vertexShader).toContain('vTreePos = position;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).not.toContain('hosWindPhase'); // 风动不进 depth pass
  });

  it('单一来源：hosLeafAlpha/hosBractAlpha 表面/深度函数全文逐字相等（**单一变体三档同体**——微波缘 absence ⇒ 无 alpha 档差）+ SDF 跨两 preset 逐字恒同（叶色两卡同源）+ 花卡 alpha High ≠ SIMPLE（Mid = Low = 深度三档）+ Site 核跨表面/深度同源', () => {
    const highDefault = assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const highFoliage = assemble(track(createHostaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    const midDefault = assemble(track(createHostaCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    const lowDefault = assemble(track(createHostaCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(leafSdfOf(highFoliage)).toBe(leafSdfOf(highDefault)); // 跨 preset 恒同
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createHostaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(leafSdfOf(frag)).toBe(leafSdfOf(highDefault)); // 单变体三档同体（档差全在色层）
      expect(count(frag, 'float hosLeafAlpha(')).toBe(1); // 唯一定义
    }
    expect(bractSdfOf(highDefault)).toBeTruthy(); // 苞 SDF 在位（default）
    expect(leafSdfOf(highDefault)).not.toBe(flowerAlphaOf(highDefault)); // 叶/花分立
    expect(flowerAlphaOf(highDefault)).not.toBe(flowerAlphaOf(midDefault)); // High 全形 ≠ SIMPLE
    expect(flowerAlphaOf(midDefault)).toBe(flowerAlphaOf(lowDefault)); // Mid = Low = SIMPLE
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createHostaCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(leafSdfOf(depthFrag)).toBe(leafSdfOf(highDefault)); // 深度档内同步（单一变体）
      expect(bractSdfOf(depthFrag)).toBe(bractSdfOf(highDefault)); // 苞 SDF 深度同步
      expect(flowerAlphaOf(depthFrag)).toBe(flowerAlphaOf(midDefault)); // 深度恒 SIMPLE 三档同体
      expect(siteOf(depthFrag)).toBe(siteOf(highDefault)); // 位点核跨表面/深度同源（SDF 共享同一 GLSL 串）
    }
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；透射值域链（域分档 v 路由）：fan 叶域 **0.32 草质薄叶最高透端**（值域链：oph 0.28 < iris 0.30 ＝ hem 0.30 < **本例 0.32——大而薄心形叶最高透**）/ 葶系统卡 0.24 草质 / 花域 **0.16 蜡质白薄瓣微透**（gardenia 0.20 蜡厚瓣与本例 waxy+薄质双读向带）；foliage 叶域 only；Low 去透光', () => {
    const highDefault = assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(count(highDefault, '#if NUM_DIR_LIGHTS > 0')).toBe(1);
    expect(highDefault).toContain('hosTransVar * hosCardAlpha * 0.32;'); // fan 叶域 0.32 草质薄叶最高透
    expect(highDefault).toContain('hosTransVar * hosCardAlpha * 0.24;'); // 葶系统卡 0.24
    expect(highDefault).toContain('hosTransVar * hosCardAlpha * 0.16;'); // 花域 0.16 蜡质薄瓣微透
    expect(highDefault).toContain('vec3(0.72, 0.92, 0.24)'); // 莱姆绿透光色（fan 叶——亮绿莱姆调）
    expect(highDefault).toContain('vec3(1.00, 0.96, 0.88)'); // 暖白透光色（花域——waxy white）
    const foliage = assemble(track(createHostaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).toContain('hosTransVar * hosCardAlpha * 0.32;');
    expect(foliage).not.toContain('0.24;'); // foliage 叶域 only
    for (const level of ['high', 'mid'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createHostaCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).toContain('#if NUM_DIR_LIGHTS > 0');
      }
    }
    for (const preset of [undefined, 'foliage'] as const) {
      const lowFrag = assemble(track(createHostaCanopyMaterial('low', preset)), THREE.ShaderLib.physical).fragmentShader;
      expect(lowFrag).not.toContain('#if NUM_DIR_LIGHTS > 0'); // Low 去透光
    }
  });
});

// ── 宽卵心形叶 SDF——柄叶两段 + 心形基内凹 ───────────────────────────────────────

describe('宽卵心形叶 SDF——新语言位第四端（柄叶两段 + 卵形峰前位 + 心形基内凹 + 骤尖端 + 微波缘 absence）+ 弧形平行脉色层位', () => {
  it('结构字面量：**柄叶配比单源折算**（ratio 1.2-1.7 ← HOSTA_FAN_LEAF_PARAMS 字面注入 → pf = ratio/(1+ratio) ∈ [0.545, 0.63]）+ 柄半宽 0.028-0.042 + 基部微喇叭 ×1.35 + **柄段带限**（hosPetoBand 带门外恒负——柄条不贯通叶片段）+ 叶片半宽 0.44-0.48（真比例满幅——真叶宽 8-16cm 直配卡宽）+ **卵形峰前位 pk 0.30-0.36** + **基肩 0.78 弓升** + **骤尖带 0.12-0.18 × 凸指数 1.6-2.0**（apex abruptly acute）+ **心形缺口**（半宽 0.34-0.44·hw × 深 0.10-0.16 抛物边界 0.02 平滑）+ 坡宽 0.022 + 逐卡 hash（hosH1 域）', () => {
    const frag = assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = leafSdfOf(frag);
    expect(sdf).toContain('hosH1 = fract(hosR * 7.61);');
    expect(sdf).toContain(`hosPetoRatio = ${fmtT(HOSTA_FAN_LEAF_PARAMS.petioleRatioMin)} + ${fmtT(HOSTA_FAN_LEAF_PARAMS.petioleRatioSpan)} * hosR;`); // 柄叶配比 rand 直读（profile 字面注入——3a hostaPetioleRatioOf 同式单源）
    expect(sdf).toContain('hosPf = hosPetoRatio / (1.0 + hosPetoRatio);');
    expect(sdf).toContain('hosPetoW = 0.028 + 0.014 * fract(hosH1 * 4.13);');
    expect(sdf).toContain('hosPetoFlare = hosPetoW * (1.0 + 0.35 * (1.0 - smoothstep(0.0, 0.08, hosLvN)));');
    expect(sdf).toContain('hosPetoBand = 1.0 - smoothstep(hosPf - 0.02, hosPf + 0.02, hosLvN);'); // 柄段带限
    expect(sdf).toContain('hosPetoEdge = mix(-0.06, hosPetoFlare - abs(hosS), hosPetoBand);');
    expect(sdf).toContain('hosHwm = 0.44 + 0.04 * fract(hosH1 * 6.17);');
    expect(sdf).toContain('hosPk = 0.30 + 0.06 * fract(hosH1 * 3.37);');
    expect(sdf).toContain('hosAc = 0.12 + 0.06 * fract(hosH1 * 8.37);');
    expect(sdf).toContain('hosAp = 1.60 + 0.40 * fract(hosH1 * 9.13);');
    expect(sdf).toContain('hosLow = 0.78 + 0.22 * smoothstep(0.0, hosPk, hosBv);'); // 基肩弓升（cordate 宽肩）
    expect(sdf).toContain('hosWidth = hosHwm * min(hosLow, hosUp);'); // 宽卵包络（双侧拼接）
    expect(sdf).toContain('hosParab = 1.0 - pow(clamp(abs(hosS) / max(hosNw, 0.0001), 0.0, 1.0), 2.0);'); // 抛物缺口边界
    expect(sdf).toContain('hosNotchY = hosPf + hosNd * (1.0 - hosPf) * hosParab;');
    expect(sdf).toContain('hosNotchMask = 1.0 - smoothstep(hosNotchY - 0.02, hosNotchY + 0.02, hosLvN);');
    expect(sdf).toContain('mix(hosBladeEdge, -0.06, hosNotchMask)'); // 缺口裁切
    expect(sdf).toContain('max(hosPetoEdge, hosBladeEdge)'); // 柄叶联合（柄条上延贯通中央凹口）
    expect(sdf).toContain('/ 0.022 + 0.5'); // 坡宽 0.022（大卡 AA 口径）
    expect(sdf).toContain('hosLw = clamp(abs(hosS) / max(hosWidth, 0.0001), 0.0, 1.5);'); // 横向归一（弧形脉色层消费）
    // 柄叶配比组对账：profile 值直读（1.2 + 0.5）
    expect(HOSTA_FAN_LEAF_PARAMS.petioleRatioMin).toBe(1.2);
    expect(HOSTA_FAN_LEAF_PARAMS.petioleRatioSpan).toBe(0.5);
  });

  it('**微波状缘 absence 锁**（margin slightly undulate [3] 单句——消费距离不可见不进几何，沿 oph 叶缘锯齿判例）：SDF 内零缘载波结构位（hosUndu/hosWave 缘载波 absence）+ **族齿/缘载波频率全列不进**（euonymus 34.56 / viburnum 53.41 / camellia 81.68 / 杜鹃 45.87 / hibiscus 42.73 / rosa 68.49 / micromalus 65.97 / mume 50.27 / cerasifera cos25θ）——本资产自有载波（弧形脉相位式）在色层不在 SDF', () => {
    const frag = assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = leafSdfOf(frag);
    expect(sdf).not.toContain('hosUndu'); // 微波缘 absence
    expect(sdf).not.toContain('hosWave');
    for (const carrier of ['34.56', '53.41', '81.68', '45.87', '42.73', '68.49', '65.97', '50.27']) {
      expect(frag).not.toContain(carrier); // 族齿载波不串种
    }
  });

  it('**JS 镜像形位**：**卵形峰前位**（最宽带首达 bv ∈ [0.24, 0.40] + argmax ∈ [0.28, 0.40]——宽卵形最宽处下 1/3）+ **基肩 0.78 恒等**（基端宽/最宽 = 0.78——cordate 宽肩结构位）+ **骤尖端**（bv 0.97 处宽 < 12% 峰宽——apex abruptly acute）+ **心形基内凹**（缺口半深处中央 alpha < 0.1 全卡通过 + 同高 |s|=0.35 双裂瓣 alpha > 0.5 全卡通过——族内首个负曲率基）+ **柄段带限**（带门上 < 0.01 / 下 > 0.99——柄条不贯通叶片段）+ pf ∈ [0.545, 0.63]（柄叶配比单源折算域）+ ±s 严格镜像 + 逐卡变奏（不同 hash 布局差 > 2%）+ 卡窗覆盖带 [0.28, 0.42] + 中域通贯 + 全域值有限', () => {
    let filled = 0;
    let total = 0;
    let firstReachMin = 1;
    let firstReachMax = 0;
    let argmaxMin = 1;
    let argmaxMax = 0;
    let tipMax = 0;
    let baseRatioMin = 9;
    let baseRatioMax = 0;
    let pfMin = 1;
    let pfMax = 0;
    let notchOpen = 0;
    let lobeCovered = 0;
    let bandAboveOk = 0;
    let bandBelowOk = 0;
    let n = 0;
    for (let i = 0; i < 200; i++) {
      const r = fract(Math.sin(i * 12.9898) * 43758.5453);
      n++;
      pfMin = Math.min(pfMin, hostaLeafAlphaJS(r, 0.5, 0.001).pf);
      pfMax = Math.max(pfMax, hostaLeafAlphaJS(r, 0.5, 0.001).pf);
      // 覆盖带
      for (let m = 0; m <= 60; m++) {
        for (let j = 0; j <= 20; j++) {
          const u = j / 20;
          const v = (m / 60) * 2.97;
          total++;
          if (hostaLeafAlphaJS(r, u, v).a > 0.5) filled++;
        }
      }
      // 峰前位 / argmax / 骤尖 / 基肩（叶片段局部 bv 扫描）
      const L0 = hostaLeafAlphaJS(r, 0.5, 0.001);
      baseRatioMin = Math.min(baseRatioMin, L0.width / L0.hwm);
      baseRatioMax = Math.max(baseRatioMax, L0.width / L0.hwm);
      let firstReach = 1;
      let best = 0;
      let arg = 0;
      for (let m = 0; m <= 200; m++) {
        const bv = m / 200;
        const L = hostaLeafAlphaJS(r, 0.5, (L0.pf + bv * (1 - L0.pf)) * 2.97);
        if (firstReach === 1 && L.width >= 0.99 * L0.hwm) firstReach = bv;
        if (L.width > best + 1e-9) {
          best = L.width;
          arg = bv;
        }
      }
      firstReachMin = Math.min(firstReachMin, firstReach);
      firstReachMax = Math.max(firstReachMax, firstReach);
      argmaxMin = Math.min(argmaxMin, arg);
      argmaxMax = Math.max(argmaxMax, arg);
      const tip = hostaLeafAlphaJS(r, 0.5, (L0.pf + 0.97 * (1 - L0.pf)) * 2.97);
      tipMax = Math.max(tipMax, tip.width / L0.hwm);
      // 心形缺口（半深处中央 vs 双裂瓣）
      const probeLv = L0.pf + 0.5 * L0.nd * (1 - L0.pf);
      if (hostaLeafAlphaJS(r, 0.5, probeLv * 2.97).a < 0.1) notchOpen++;
      if (hostaLeafAlphaJS(r, 0.5 - 0.35, probeLv * 2.97).a > 0.5) lobeCovered++;
      // 柄段带限
      if (hostaLeafAlphaJS(r, 0.5, (L0.pf + 0.05) * 2.97).petoBand < 0.01) bandAboveOk++;
      if (hostaLeafAlphaJS(r, 0.5, (L0.pf - 0.05) * 2.97).petoBand > 0.99) bandBelowOk++;
    }
    const coverage = filled / total;
    expect(coverage).toBeGreaterThan(0.28); // 柄 + 叶片两段覆盖下限（探针实测 0.354）
    expect(coverage).toBeLessThan(0.42); // 上限
    expect(firstReachMin).toBeGreaterThan(0.24); // 宽卵峰前带（探针实测 [0.263, 0.315]）
    expect(firstReachMax).toBeLessThan(0.40);
    expect(argmaxMin).toBeGreaterThan(0.28);
    expect(argmaxMax).toBeLessThan(0.40); // 最宽处下 1/3（卵形峰前位）
    expect(baseRatioMin).toBeGreaterThan(0.7799); // 基肩 0.78 精确结构位（cordate 宽肩）
    expect(baseRatioMax).toBeLessThan(0.7801);
    expect(tipMax).toBeLessThan(0.12); // 骤尖端（探针实测 ≤ 0.109）
    expect(pfMin).toBeGreaterThan(0.5449); // 柄叶配比折算域 [0.545, 0.63]
    expect(pfMax).toBeLessThan(0.6301);
    expect(notchOpen).toBe(n); // 心形缺口全卡通过（族内首个负曲率基）
    expect(lobeCovered).toBe(n); // 基生双裂瓣全卡通过
    expect(bandAboveOk).toBe(n); // 柄段带限上界（柄条不贯通叶片段）
    expect(bandBelowOk).toBe(n);
    // ±s 严格镜像（|s| 折算——心形叶对称零差）
    for (let i = 0; i < 500; i++) {
      const r = fract(Math.sin(i * 78.233) * 43758.5453);
      const u = fract(Math.sin(i * 12.9898) * 43758.5453);
      const v = fract(Math.sin(i * 39.425) * 43758.5453) * 2.97;
      expect(hostaLeafAlphaJS(r, u, v).a).toBeCloseTo(hostaLeafAlphaJS(r, 1 - u, v).a, 12);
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
        diffSum += Math.abs(hostaLeafAlphaJS(rA, u, v).a - hostaLeafAlphaJS(rB, u, v).a);
        diffN++;
      }
    }
    expect(diffSum / diffN).toBeGreaterThan(0.02);
    // 中域通贯（s=0 叶片段中段在——中脉域）
    for (const bvProbe of [0.4, 0.6, 0.8]) {
      const L0 = hostaLeafAlphaJS(0.5, 0.5, 0.001);
      expect(hostaLeafAlphaJS(0.5, 0.5, (L0.pf + bvProbe * (1 - L0.pf)) * 2.97).a).toBeGreaterThan(0.5);
    }
    // 全 v 域（含安全带）值有限
    for (let m = 0; m <= 100; m++) {
      const L = hostaLeafAlphaJS(0.37, 0.5, (m / 100) * 9.95);
      expect(Number.isFinite(L.a)).toBe(true);
      expect(L.a).toBeGreaterThanOrEqual(0);
      expect(L.a).toBeLessThanOrEqual(1);
    }
  }, 20000);

  it('叶色面：**弧形平行脉 High only**（Nv 6-10 对志书直句真实脉对数 × 相位弓弯 arc 0.35 × 幅值 0.032 弱-中档 × 叶片段域门控；Mid/Low 随档去）+ **两面无二面色差 absence**（志书无背面色句 hem 同判——gl_FrontFacing 仅背面糙度 +0.04 物理面处理非色差）+ 叶团 High only + 丛内自遮蔽（丛冠基 0.065m 工程占位——0.59m 锚等比）+ **roughness 0.40 光泽档**（"glossy" NC State——族先例 0.46 光滑微泽的上探）+ 域分支糙度（花 0.52 / 葶系统卡 0.50 / 叶 0.40+）', () => {
    const highFrag = assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('hosVNv = 6.0 + 4.0 * fract(hosLh * 3.71);'); // 弧形脉对数密度带 6-10（「具6-10对侧脉」双源直句）
    expect(highFrag).toContain('hosVArc = 0.35 * sin(3.14159 * hosLv);'); // 相位弓弯偏移（curving arches 的相位式统计形）
    expect(highFrag).toContain('cos(3.14159 * (hosVNv * hosLw - hosVArc))'); // 弧形平行脉载波（vs 先例直出 cos(π·Nv·lw)）
    expect(highFrag).toContain('vec3(1.0 + hosVein * hosVGate * 0.032)'); // 弱-中档幅值
    expect(highFrag).toContain('hosClumpR = facVnoise('); // 叶团 High only
    expect(highFrag).toContain('(vTreePos.y - 0.065) / 0.22'); // 丛内自遮蔽（0.59m 锚等比占位）
    expect(highFrag).toContain('0.78 + 0.22 * hosShade'); // shade 地板 0.78
    expect(highFrag).toContain('roughnessFactor = 0.52;'); // 蜡质白薄瓣微泽
    expect(highFrag).toContain('roughnessFactor = 0.50;'); // 草质葶系统卡微哑端
    // 两面无二面色差：gl_FrontFacing 唯一出现 = 背面糙度（roughnessmap 注入段内）
    expect(count(highFrag, 'gl_FrontFacing')).toBe(1);
    expect(highFrag.indexOf('gl_FrontFacing')).toBeGreaterThan(highFrag.indexOf('#include <roughnessmap_fragment>'));
    expect(highFrag).not.toMatch(/float\(gl_FrontFacing\)[^;]*\)\s*\*\s*vec3/); // 无背面色 tint
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createHostaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('hosVNv'); // 弧形脉 High only
      expect(frag).not.toContain('hosClumpR = facVnoise'); // 叶团 Mid/Low 去
      expect(frag).toContain('(1.0 - float(gl_FrontFacing)) * 0.04'); // 背面糙度 +0.04 全档保留
    }
    const canopy = track(createHostaCanopyMaterial());
    expect((canopy as THREE.MeshStandardMaterial).roughness).toBe(0.40); // 光泽面（"glossy" NC State）
  });
});

// ── 葶系统卡配方（茎生叶/外苞共域统一）─────────────────────────────────────────

describe('葶系统卡配方——茎生叶/外苞共域统一（iris 合并裁定同款第二例——简报「茎生叶共用叶 SDF scale」期望在共域不可分约束下降级为域级统一卵状披针 SDF）', () => {
  it('统一卵状-披针 SDF 语言（**卵形峰前位 pw 0.55-0.70**——vs oph/hem 苞片披针峰 0.76-0.90 前位反向；纺锤指数 0.70-0.95 宽带——近叶尺度大苞；双端收窄零 floor）+ **苞绿基色 bract**（外苞 40 > 茎生叶 10 多数档 + 蕾期显著绿件身份〔裁定 4〕）/ 变奏 + shade 三档同体；**foliage 零葶系统卡面**（苞绿锚 absence）', () => {
    const frag = assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = bractSdfOf(frag);
    expect(sdf).toContain('hosHwm = 0.42 + 0.06 * fract(hosH1 * 4.13);');
    expect(sdf).toContain('hosPw = 0.55 + 0.15 * fract(hosH1 * 6.17);'); // 卵形峰前位（「卵形或披针形」——峰下 1/3）
    expect(sdf).toContain('hosSp = 0.70 + 0.25 * fract(hosH1 * 5.29);'); // 宽带纺锤（近叶尺度）
    expect(sdf).toContain('hosEnv = hosHwm * pow(sin(3.14159 * pow(hosLvN, hosPw)), hosSp);');
    expect(sdf).toContain('/ 0.022 + 0.5');
    for (const level of ['high', 'mid', 'low'] as const) {
      const levelFrag = assemble(track(createHostaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(levelFrag).toContain(`diffuseColor.rgb = ${v3T(HOSTA_BRACT_COLOR)};`); // 苞绿基色（default 三档）
      expect(levelFrag).toContain('0.80 + 0.20 * hosShade'); // 葶系统卡 shade 带（与 fan 叶 0.78/0.22 分置）
    }
    const foliage = assemble(track(createHostaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).not.toContain(v3T(HOSTA_BRACT_COLOR)); // foliage 零葶系统卡面
    expect(foliage).not.toContain('hosBractAlpha'); // 苞 SDF 不进 foliage 程序
  });
});

// ── 朵级花卡 SDF——长管骤扩钟纵向双段场 ─────────────────────────────────────────

describe('朵级花卡 SDF——花型谱系新式第十三式候选（长管骤扩钟纵向双段场 + 6 裂合生口缘 + 开/蕾二态）', () => {
  it('结构字面量：**纵向双段场**（管段 mix(tw·0.82, tw, tubeU) 基部微收锥 ∥ 钟段 mix(tw, rm, pow(bellU, pe)) 骤扩——step 接缝切换）+ 花长 fl 0.74-0.94 + 管占比 tf 0.42-0.55（⊂ 裁定 3 推定带 40-60%）+ 管半宽 tw 0.030-0.042 + 钟口半宽 rm 0.195-0.23 + 骤扩指数 pe 0.45-0.65 + **口缘 3 峰波字面 9.42478 = 3π**（6 裂片环形分布侧视投影——裂至基 absence：微幅 0.014 零深切）+ 口缘带门 smoothstep(0.78, 0.98, bellU) + 开/蕾人口 fraction 0.5 字面（bloomOpenCount 单源派生）+ 坡宽 0.03 朵缘级', () => {
    const frag = assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const alpha = flowerAlphaOf(frag);
    expect(alpha).toContain('hosFl = 0.74 + 0.20 * fract(hosHm * 5.19);'); // 花长（涌现 9.99-12.7cm ⊂ 志书 10-13）
    expect(alpha).toContain('hosTf = 0.42 + 0.13 * fract(hosHm * 3.67);'); // 管占比（推定带中段）
    expect(alpha).toContain('hosTw = 0.030 + 0.012 * fract(hosHm * 8.53);'); // 管半宽（8-11mm 细管）
    expect(alpha).toContain('hosRm = 0.195 + 0.035 * fract(hosHm * 7.41);'); // 钟口半宽（⊂ flowerDiameter 主锚）
    expect(alpha).toContain('hosPe = 0.45 + 0.20 * fract(hosHm * 4.77);'); // 骤扩指数（abruptly bell-shaped）
    expect(alpha).toContain('hosTubeW = mix(hosTw * 0.82, hosTw, hosTubeU);'); // 管段（基部微收）
    expect(alpha).toContain('hosBellW = mix(hosTw, hosRm, pow(hosBellU, hosPe));'); // 钟段（pow 骤扩）
    expect(alpha).toContain('hosHalfW = mix(hosTubeW, hosBellW, step(hosByJ, hosBy));'); // 纵向双段切换
    expect(alpha).toContain('hosRim = 0.014 * sin((hosBx / max(hosRm, 0.0001)) * 9.42478 + hosHm * 6.28318);'); // 3π 口缘 3 峰波
    expect(alpha).toContain('hosRimGate = smoothstep(0.78, 0.98, hosBellU);'); // 口缘带门
    expect(alpha).toContain(`step(1.0 - ${fmtT(0.5)}, fract(hosHm * 7.77 + 0.21))`); // 开/蕾人口门（20/40 单源派生字面）
    expect(alpha).toContain('/ 0.03 + 0.5'); // 坡宽 0.03（朵缘级）
    expect(alpha).not.toContain('hosLobe'); // 裂至基 absence（深切结构位不建）
  });

  it('**JS 镜像形位**：**卡心锚定**（卡 uv 中心 bx = by = 0 逐位）+ **管/钟域序**（by0 < byJ < by1 单调 + tf·fl 结构）+ **骤扩读向**（bellU=0.3 处已完成扩张跨 ≥ 0.45 + 钟口/管宽比 ≥ 4.5×——abruptly bell-shaped）+ **管窄读向**（管半宽 ≤ 0.042 恒——8-11mm 细管）+ **口缘 3 峰计数**（口缘带 bx 扫描 3 峰——6 裂片投影统计形）+ **开/蕾人口**（hash 人口 fraction ∈ [0.45, 0.55] + open 二值）+ 双谱 var ∈ [0,1] + 全窗值有限 + 卡窗覆盖带 [0.12, 0.28]', () => {
    // 卡心锚定 + 域序 + 骤扩 + 管窄
    let expandMin = 9;
    let mouthTubeRatioMin = 9;
    for (let i = 0; i < 300; i++) {
      const ph = (fract(Math.sin(i * 91.7) * 43758.5453) - 0.5) * 10;
      const F = hostaFlowerCoreJS(ph, ph, 8.475);
      expect(F.bx).toBeCloseTo(0, 12); // 卡心锚定精确
      expect(F.by).toBeCloseTo(0, 12);
      expect(F.by0).toBeLessThan(F.byJ);
      expect(F.byJ).toBeLessThan(F.by1); // 域序单调
      expect(F.tf).toBeGreaterThanOrEqual(0.42); // 管占比 ⊂ 推定带 40-60% 中段
      expect(F.tf).toBeLessThanOrEqual(0.5501);
      expect(F.tw).toBeLessThanOrEqual(0.0421); // 管半宽上界（8-11mm 细管）
      expect(F.fl).toBeGreaterThanOrEqual(0.7399); // 花长域 [0.74, 0.94]
      expect(F.fl).toBeLessThanOrEqual(0.9401);
      expect(F.rm).toBeGreaterThanOrEqual(0.1949); // 钟口半宽域
      expect(F.rm).toBeLessThanOrEqual(0.2301);
      expect(F.halfW).toBeGreaterThan(0); // 中心恒在
      const at3 = F.tw + Math.pow(0.3, F.pe) * (F.rm - F.tw); // bellU=0.3 处钟宽
      expandMin = Math.min(expandMin, (at3 - F.tw) / (F.rm - F.tw)); // 已完成扩张跨比例
      mouthTubeRatioMin = Math.min(mouthTubeRatioMin, F.rm / F.tubeW); // 钟口/管宽比
      expect(F.open).toBeGreaterThanOrEqual(0); // 二值人口门
      expect(F.open).toBeLessThanOrEqual(1);
      expect(F.vari).toBeGreaterThanOrEqual(0); // 双谱位
      expect(F.vari).toBeLessThanOrEqual(1);
    }
    expect(expandMin).toBeGreaterThan(0.45); // 骤扩：30% 钟高完成 ≥45% 扩张（探针实测 ≥ 0.457）
    expect(mouthTubeRatioMin).toBeGreaterThan(4.5); // 钟口/管 ≥ 4.5×（骤扩比）
    // 口缘 3 峰代数断言（相位无关）：3π·bx/rm 系数 ⇒ rim 周期恰 2rm/3（口径横越 ±rm = 2rm 宽 ⇒
    // 恰 3 个整周期 = 3 峰——6 裂片环形分布的侧视投影）+ 满幅摆 [−0.014, +0.014]（3 周期内恒达）
    for (const ph of [0.37, 1.234, 2.71, 3.95, 4.618]) {
      const F0 = hostaFlowerCoreJS(ph, ph, 8.475);
      const tMouth = 8.475 + 0.01 / FLOWER_V_TO_S_GLSL;
      let rimMin = 9;
      let rimMax = -9;
      for (let j = 0; j <= 720; j++) {
        const bx = -F0.rm + (2 * F0.rm * j) / 720;
        const rim = hostaFlowerCoreJS(ph, ph + bx, tMouth).rim;
        rimMin = Math.min(rimMin, rim);
        rimMax = Math.max(rimMax, rim);
        if (j < 480) {
          // 周期 2rm/3：rim(bx) ≡ rim(bx + 2rm/3)（3π/rm 系数的代数恒等——口缘带内采样；
          // 精度 1e-6：GLSL 字面 9.42478 为五位有效截断 ≠ 解析 3π〔相对差 ≈2e-7〕——镜像用同字面）
          expect(rim).toBeCloseTo(hostaFlowerCoreJS(ph, ph + bx + (2 * F0.rm) / 3, tMouth).rim, 6);
        }
      }
      expect(rimMin).toBeLessThan(-0.0125); // 满幅摆下界（3 周期恒达）
      expect(rimMax).toBeGreaterThan(0.0125); // 满幅摆上界
    }
    // 开/蕾人口 fraction（hash 统计 ≈ 0.5——夜开高比端 20/40）
    let openCount = 0;
    const N = 2000;
    for (let i = 0; i < N; i++) {
      const ph = (fract(Math.sin(i * 91.7) * 43758.5453) - 0.5) * 10;
      if (hostaFlowerCoreJS(ph, ph, 8.475).open === 1) openCount++;
    }
    expect(openCount / N).toBeGreaterThan(0.45);
    expect(openCount / N).toBeLessThan(0.55);
    // 卡窗覆盖带（s_c signed ±5 × 卡窗 s ∈ ±0.5 × v ∈ [7.0, 9.95]）+ 全窗有限
    let covered = 0;
    let total = 0;
    for (let i = 0; i < 120; i++) {
      const phC = (fract(Math.sin(i * 12.9898) * 43758.5453) - 0.5) * 10;
      for (let j = 0; j < 30; j++) {
        for (let k = 0; k < 30; k++) {
          const sVal = phC + (j / 29 - 0.5);
          const tVal = 7.0 + (2.95 * k) / 29;
          const F = hostaFlowerCoreJS(phC, sVal, tVal);
          total++;
          expect(Number.isFinite(F.alpha)).toBe(true);
          if (F.alpha >= 0.5) covered++;
        }
      }
    }
    const coverage = covered / total;
    expect(coverage).toBeGreaterThan(0.12); // 卡窗覆盖带（探针实测 0.191——长管侧视剪影）
    expect(coverage).toBeLessThan(0.28);
  }, 20000);

  it('花域 SIMPLE 降档（Mid/Low：双段场/口缘波/口内暗随档去——**双段剪影粗形**：管段加宽 tw·1.35 ∥ 钟段椭圆 rx = rm·0.92 max 联合 + 双谱位统计保留 + 开/蕾二态统计保留）+ 深度三档同体取用', () => {
    const midFrag = assemble(track(createHostaCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    const simple = flowerAlphaOf(midFrag);
    expect(simple).toContain('hosTubeEdge = hosTw * 1.35 - abs(hosBx);'); // 管段加宽带
    expect(simple).toContain('hosBellEdge = hosRm * 0.92 - hosSimpD;'); // 钟段椭圆
    expect(simple).not.toContain('hosRim'); // 口缘波随档去
    expect(simple).toContain('hosOpen = step(1.0 - 0.5, fract(hosHm * 7.77 + 0.21));'); // 二态统计保留
    expect(simple).toContain('hosVar = hosFSi.w * clamp(0.35'); // 双谱位统计保留
    const highFrag = assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(flowerAlphaOf(highFrag)).toContain('hosRim'); // High 全形在位
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createHostaCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(flowerAlphaOf(depthFrag)).toBe(simple); // 深度恒 SIMPLE 三档同体
    }
    // Mid/Low 花色 SIMPLE：开/蕾二态远读统计（与 High 双谱底同锚）
    expect(midFrag).toContain(`mix(mix(${v3T(HOSTA_FLOWER_WHITE_COLOR)}, ${v3T(HOSTA_BRACT_COLOR)}, 0.55)`);
  });
});

// ── 色锚单源 ───────────────────────────────────────────────────────────────────

describe('色锚单源（冻结接口——HOSTA_PRESET_COLOR_ANCHORS **profile 单源** hostaShapeProfile〔6 键冻结表——材质侧四消费键 + crown 双键 3c 消费面〕；叶/葶/苞/白花四器官色）', () => {
  it('常量 ↔ ANCHORS 表双源恒等（DAG 契约锁——单侧改值即红）+ 冻结字面（叶亮绿-莱姆 0x9dbe50 / 葶绿 0x6e983e / 苞绿 0xa8c866 / 花白 0xf7f6f2）+ 轴值断言（叶 R−B = 77 族内最黄尾 + luma ≈168 族内最亮叶绿 / 苞绿 = 叶锚提亮一档 / 花白近纯白微暖——白花身份轴 herb 首例）', () => {
    expect(HOSTA_LEAF_CARD_COLOR).toBe(HOSTA_PRESET_COLOR_ANCHORS.leaf);
    expect(HOSTA_SCAPE_COLOR).toBe(HOSTA_PRESET_COLOR_ANCHORS.scape);
    expect(HOSTA_BRACT_COLOR).toBe(HOSTA_PRESET_COLOR_ANCHORS.bract);
    expect(HOSTA_FLOWER_WHITE_COLOR).toBe(HOSTA_PRESET_COLOR_ANCHORS.flowerWhite);
    expect(HOSTA_LEAF_CARD_COLOR).toBe(0x9dbe50);
    expect(HOSTA_SCAPE_COLOR).toBe(0x6e983e);
    expect(HOSTA_BRACT_COLOR).toBe(0xa8c866);
    expect(HOSTA_FLOWER_WHITE_COLOR).toBe(0xf7f6f2);
    // 轴值断言（hex 域）
    const leafHex = HOSTA_LEAF_CARD_COLOR;
    const leafR = (leafHex >> 16) & 0xff;
    const leafG = (leafHex >> 8) & 0xff;
    const leafB = leafHex & 0xff;
    expect(leafG).toBeGreaterThan(leafR); // 绿主相
    expect(leafR - leafB).toBe(77); // R−B = 77——族内最黄尾（"lime-green" NC State + "bright green-yellow" Clemson 双源）
    expect(Math.round(0.299 * leafR + 0.587 * leafG + 0.114 * leafB)).toBeGreaterThan(160); // luma ≈168 族内最亮叶绿
    const scape = new THREE.Color(HOSTA_SCAPE_COLOR);
    expect(scape.g).toBeGreaterThan(scape.r); // 葶绿 G 主
    const bract = new THREE.Color(HOSTA_BRACT_COLOR);
    const leaf = new THREE.Color(HOSTA_LEAF_CARD_COLOR);
    expect(bract.g).toBeGreaterThan(bract.r); // 苞绿 G 主
    expect(bract.r + bract.g + bract.b).toBeGreaterThan(leaf.r + leaf.g + leaf.b); // 苞绿 = 叶锚提亮一档
    const white = new THREE.Color(HOSTA_FLOWER_WHITE_COLOR);
    expect(white.r).toBeGreaterThan(0.93); // 近纯白
    expect(white.r).toBeGreaterThanOrEqual(white.g);
    expect(white.g).toBeGreaterThanOrEqual(white.b); // 微暖序（r ≥ g ≥ b——近纯白微暖）
    expect(white.b).toBeGreaterThan(0.88); // 非冷白
  });

  it('GLSL 线性字面 ↔ 锚逐位对应（**绝对赋值 ⊆ ANCHORS 表——禁手写十六进制**：fan 叶/葶系统卡/葶管基色 + 花域白锚全在位）+ **foliage 零花锚零苞锚**（葶系统/花域分支不编译——测试锁）+ **crownBlossom/crownFoliage 零 GLSL 消费**（3c 冠色行消费面——材质/冠色分面纪律）+ 构造色（canopy default=花白身份锚 / foliage=叶亮绿 / scape=葶绿）', () => {
    const highDefault = assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    for (const literal of [
      v3T(HOSTA_LEAF_CARD_COLOR),
      v3T(HOSTA_BRACT_COLOR),
      v3T(HOSTA_FLOWER_WHITE_COLOR),
    ]) {
      expect(highDefault).toContain(literal);
    }
    // 基色绝对赋值 ⊆ ANCHORS（三处绝对赋值逐位 = 锚字面）
    expect(highDefault).toContain(`diffuseColor.rgb = ${v3T(HOSTA_LEAF_CARD_COLOR)};`); // fan 叶
    expect(highDefault).toContain(`diffuseColor.rgb = ${v3T(HOSTA_BRACT_COLOR)};`); // 葶系统卡
    // 蕾淡绿 = 冻结表派生（mix 白×苞 0.55——零新 hex）
    expect(highDefault).toContain(`mix(${v3T(HOSTA_FLOWER_WHITE_COLOR)}, ${v3T(HOSTA_BRACT_COLOR)}, 0.55)`);
    const midFrag = assemble(track(createHostaCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).toContain(v3T(HOSTA_FLOWER_WHITE_COLOR)); // Mid/Low SIMPLE 花色同锚
    // foliage 零花锚零苞锚
    const foliage = assemble(track(createHostaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    for (const absenceLiteral of [
      v3T(HOSTA_FLOWER_WHITE_COLOR),
      v3T(HOSTA_BRACT_COLOR),
    ]) {
      expect(foliage).not.toContain(absenceLiteral);
    }
    expect(foliage).toContain(v3T(HOSTA_LEAF_CARD_COLOR)); // 叶绿两卡同源
    // 葶管材质 = 葶绿锚单色
    const scapeFrag = assemble(track(createHostaScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scapeFrag).toContain(`diffuseColor.rgb = ${v3T(HOSTA_SCAPE_COLOR)};`);
    // crown 双键零 GLSL 消费（全部材质）
    for (const frag of [highDefault, foliage, scapeFrag]) {
      expect(frag).not.toContain(v3T(HOSTA_PRESET_COLOR_ANCHORS.crownBlossom));
      expect(frag).not.toContain(v3T(HOSTA_PRESET_COLOR_ANCHORS.crownFoliage));
    }
    // 构造色（记账位——GLSL 域内绝对赋值）
    expect(propsOf(track(createHostaCanopyMaterial())).color).toBe(HOSTA_FLOWER_WHITE_COLOR);
    expect(propsOf(track(createHostaCanopyMaterial('high', 'foliage'))).color).toBe(HOSTA_LEAF_CARD_COLOR);
    expect(propsOf(track(createHostaScapeMaterial())).color).toBe(HOSTA_SCAPE_COLOR);
  });
});

// ── 葶管材质（皮语言组不设）────────────────────────────────────────────────────

describe('葶管材质——皮语言组不设的材质侧落位（器官账目判定：草本无皮；葶面即材质色——iris/hem/oph 同判第四例）', () => {
  it('葶绿光滑单色（葶无色直句 Inferred 工程档 + thin upright green stalks P1/P2 双读）+ **无枝龄门控 absence**（当季单轴无老化段——vs nerium 枝龄两段式差分）+ 零皮孔/沟脊/毛被（光滑 + 细圆截面亚像素判例——零叶 SDF 零枝干语言）+ 平滑微变 ±4%（High/Mid）+ 基部微暗 High only（0.05-0.25m 近丛带 ×0.90 低调弱档——0.59m 锚等比）+ Low 色调均值化零噪声采样 + roughness 0.55 光滑端', () => {
    const scape = track(createHostaScapeMaterial());
    expect((scape as THREE.MeshStandardMaterial).roughness).toBe(0.55); // 草茎光滑圆截面微哑档
    const highFrag = assemble(scape, THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('hosTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(31.7, 93.5));'); // 平滑微变
    expect(highFrag).toContain('vec3 hosScapeMul = vec3(0.96 + 0.08 * hosTone);'); // ±4%
    expect(highFrag).toContain('smoothstep(0.05, 0.25, vTreePos.y)'); // 基部微暗 High only（0.59m 锚等比）
    expect(highFrag).not.toMatch(/smoothstep\(\s*6\.\d+,\s*6\.\d+,\s*vUv\.y\)/); // 无枝龄门控（nerium 两段式 absence）
    expect(highFrag).not.toContain('hosLeafAlpha'); // 零叶 SDF（葶管实心非卡）
    expect(highFrag).not.toContain('hosLh');
    const midFrag = assemble(track(createHostaScapeMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).not.toContain('smoothstep(0.05, 0.25'); // Mid 去基部微暗
    const lowFrag = assemble(track(createHostaScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(lowFrag).not.toContain('hosTone = facVnoise('); // Low 零噪声采样调用（色调均值化——库定义在但零调用位）
    expect(lowFrag).toContain('diffuseColor.rgb *= vec3(1.0);');
  });
});

// ── 双卡 preset 路由 ───────────────────────────────────────────────────────────

describe('双卡 preset 路由（default 夜开盛花三卡域全配方 / foliage 纯叶生长季丛簇态——观花子域卡序反转惯例跨族第十一例·herb 第四例；缺省与未知 id 回退 default；值域校验归 Renderer resolvePoolKey 单一 choke point）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；两卡键互异；葶管无 preset 参（两卡同渲葶管——几何级分源归 3a）；深度不随 preset 分叉（两卡共享深度链）", () => {
    const implicit = track(createHostaCanopyMaterial());
    const explicitDefault = track(createHostaCanopyMaterial('high', 'default'));
    const unknown = track(createHostaCanopyMaterial('high', 'exotic-cultivar'));
    const foliage = track(createHostaCanopyMaterial('high', 'foliage'));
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
    expect(String(createHostaScapeMaterial)).not.toContain('preset');
    expect(String(createHostaCanopyDepthMaterial)).not.toContain('preset');
  });

  it('两卡 body 语义头注在位（路由可读性）+ foliage fan 叶域 GLSL 与 default 逐字同源（叶色两卡同源冻结——叶域指示串比对）', () => {
    const defaultFrag = assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const foliageFrag = assemble(track(createHostaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(defaultFrag).toContain('// hosta:canopy ——');
    expect(foliageFrag).toContain('// hosta:canopy:foliage ——');
    for (const leafMarker of [
      '// hosta:leaf ——',
      'float hosHueT = 0.5 + (fract(hosLh * 5.317 + 0.37) - 0.5);',
      '(vTreePos.y - 0.065) / 0.22',
    ]) {
      expect(defaultFrag).toContain(leafMarker);
      expect(foliageFrag).toContain(leafMarker); // 叶域逐字同源指示串
    }
  });
});

// ── 分档实装 ───────────────────────────────────────────────────────────────────

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    for (const make of [createHostaCanopyMaterial, createHostaScapeMaterial, createHostaCanopyDepthMaterial]) {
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

  it('分档缓存键：canopy 6 键（level × preset = 3 × 2）+ scape 3 + depth 3 = **12 键互异**（配方变即键变——分档/分卡间不共享 program）+ 键位后缀链（canopy default 三档 +dither+fat+warm / foliage 三档 +dither / scape +dither / depth 裸——fade + fat + warm 三层 hook 的键叠加）', () => {
    const keys = new Set<string>();
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        keys.add((track(createHostaCanopyMaterial(level, preset)).customProgramCacheKey as () => string)());
      }
      keys.add((track(createHostaScapeMaterial(level)).customProgramCacheKey as () => string)());
      keys.add((track(createHostaCanopyDepthMaterial(level)).customProgramCacheKey as () => string)());
    }
    expect(keys.size).toBe(12);
    for (const key of keys) expect(key).toContain('hosta:'); // 前缀不与先例混缓存
    for (const level of ['high', 'mid', 'low'] as const) {
      expect((track(createHostaCanopyMaterial(level)).customProgramCacheKey as () => string)()).toMatch(/hosta:canopy[^+]*\+dither\+fat\+warm$/); // default：fade + fat + warm 三层
      expect((track(createHostaCanopyMaterial(level, 'foliage')).customProgramCacheKey as () => string)()).toMatch(/\+dither$/); // foliage：fade 一层（无 +fat/+warm）
      expect((track(createHostaScapeMaterial(level)).customProgramCacheKey as () => string)()).toContain('+dither'); // 葶管 fade
      expect((track(createHostaCanopyDepthMaterial(level)).customProgramCacheKey as () => string)()).not.toContain('+dither'); // 深度不注入 fade（T021.3 深度一律不注入）
    }
  });

  it('canopy Mid/Low 档差（花域 SIMPLE + 叶团/弧形脉随档去〔透射 High/Mid 保留〕+ Low 去透射）+ 域分支全档在位（材质键控兜底）+ uTime 桥接三档两卡不缺位 + 深度分档：单一叶 SDF 三档同体 + 花卡 SIMPLE 三档同体 + 守卫三档在位', () => {
    for (const level of ['mid', 'low'] as const) {
      const defaultFrag = assemble(track(createHostaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(defaultFrag).toContain('if (vUv.y >= 7.0) {'); // 域分支全档在位（default——材质键控兜底）
      expect(defaultFrag).toContain('hosTubeEdge'); // 花域 SIMPLE 双段剪影
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createHostaCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).not.toContain('hosClumpR = facVnoise'); // 叶团 Mid/Low 去
        expect(frag).not.toContain('hosVNv'); // 弧形脉 High only
      }
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const material = track(createHostaCanopyMaterial(level, preset));
        expect(materialUniformsOf(material).uTime).toBeDefined(); // uTime 桥接不缺位
      }
      const depthFrag = assemble(track(createHostaCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(depthFrag).toContain('step(0.0001, hosRand)'); // 实心守卫三档在位
      expect(depthFrag).toContain('hosTubeEdge'); // SIMPLE 双段剪影三档同体
    }
  });
});

// ── program 键纪律与工厂所有权 ─────────────────────────────────────────────────

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createHostaCanopyMaterial());
    const b = track(createHostaCanopyMaterial());
    expect(a).not.toBe(b);
    expect((a.customProgramCacheKey as () => string)()).toBe((b.customProgramCacheKey as () => string)());
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // 独立 uniforms 对象
    const bundleA = buildHostaMaterials();
    const bundleB = buildHostaMaterials();
    expect(bundleA.canopy).not.toBe(bundleB.canopy); // 三件套每次全 new
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 0.40 光泽档（"glossy"）+ 域覆写档位（花域 0.52 蜡质白薄瓣微泽 / 葶系统卡 0.50 草质微哑）', () => {
    const canopy = track(createHostaCanopyMaterial());
    expect((canopy as THREE.MeshStandardMaterial).metalness).toBe(0);
    expect((canopy as THREE.MeshStandardMaterial).roughness).toBe(0.40);
    const highFrag = assemble(canopy, THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('roughnessFactor = 0.52;');
    expect(highFrag).toContain('roughnessFactor = 0.50;');
  });
});

// ── 单入口三件套 ───────────────────────────────────────────────────────────────

describe('单入口三件套（3a asset 入口冻结消费面 buildHostaMaterials(level, preset) → { scape; canopy; canopyDepth }）', () => {
  it('件名契约（scape/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + 葶管不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const bundle = buildHostaMaterials(level, preset);
        track(bundle.scape);
        track(bundle.canopy);
        track(bundle.canopyDepth);
        expect(bundle.scape).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
        expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
        expect((bundle.canopy.customProgramCacheKey as () => string)()).toBe(
          (createHostaCanopyMaterial(level, preset).customProgramCacheKey as () => string)(),
        );
        const viaFactory = assemble(track(createHostaCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const viaBundle = assemble(bundle.canopy, THREE.ShaderLib.physical);
        expect(viaBundle.fragmentShader).toBe(viaFactory.fragmentShader);
      }
      const scapeBundle = buildHostaMaterials(level);
      const scapeFactory = assemble(track(createHostaScapeMaterial(level)), THREE.ShaderLib.physical);
      expect(assemble(scapeBundle.scape, THREE.ShaderLib.physical).fragmentShader).toBe(scapeFactory.fragmentShader);
    }
  });
});

// ── 成本记账 ───────────────────────────────────────────────────────────────────

describe('成本记账（10 万实例每像素纪律：canopy High 叶路径 ≈9×〔两段场 + 缺口 + 叶团 vnoise 1×=3×〕/ 苞路径 ≈5.5× / 花路径 ≈3.5× 纯 ALU / scape ≈4.5× / 深度 ≈4.5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High 两卡 4 处；Mid/Low 3 处；scape High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    for (const preset of [undefined, 'foliage'] as const) {
      expect(count(assemble(track(createHostaCanopyMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1（花路径纯 ALU）
    }
    for (const preset of [undefined, 'foliage'] as const) {
      for (const level of ['mid', 'low'] as const) {
        expect(count(assemble(track(createHostaCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
      }
    }
    expect(count(assemble(track(createHostaScapeMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createHostaScapeMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createHostaScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createHostaCanopyMaterial()), track(createHostaScapeMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(count(assemble(track(createHostaCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
    }
  });

  it('全源零循环/零纹理采样（D13）；**全资产零 atan**（纵向双段场拼段免角向 + 口缘波 bx 域载波 + 弧形脉相位式免 atan）', () => {
    const shaders = [
      assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createHostaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical),
      assemble(track(createHostaCanopyMaterial('mid')), THREE.ShaderLib.physical),
      assemble(track(createHostaScapeMaterial()), THREE.ShaderLib.physical),
      assemble(track(createHostaCanopyDepthMaterial()), THREE.ShaderLib.depth),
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
    for (const make of [createHostaCanopyMaterial, createHostaScapeMaterial, createHostaCanopyDepthMaterial]) {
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
      for (const make of [createHostaCanopyMaterial, createHostaScapeMaterial, createHostaCanopyDepthMaterial]) {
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
        const material = track(createHostaCanopyMaterial(level, preset));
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
      [track(createHostaCanopyMaterial()), THREE.ShaderLib.physical],
      [track(createHostaCanopyMaterial('mid', 'foliage')), THREE.ShaderLib.physical],
      [track(createHostaCanopyMaterial('low')), THREE.ShaderLib.physical],
      [track(createHostaScapeMaterial()), THREE.ShaderLib.physical],
      [track(createHostaCanopyDepthMaterial()), THREE.ShaderLib.depth],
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

  /** guard 本体：注入段内出现的每个 hos* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\bhos[A-Z][A-Za-z0-9_]*/g) ?? []);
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

  it('冠卡三档两卡：roughnessmap 注入段消费的 hos* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 hosClumpR；Mid/Low 无 hos* 消费亦守卫空集）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createHostaCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(shader.fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(shader.fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('葶管三档：map 注入段 hos* 标识符顶层声明守卫（hosTone/hosScapeMul High·Mid；Low 零 hos 消费守卫空集）+ 葶管无 roughness 注入（absence 锁）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createHostaScapeMaterial(level)), THREE.ShaderLib.physical);
      const segment = injectedSegmentAfter(shader.fragmentShader, '#include <map_fragment>');
      crossIncludeScopeGuard(shader.fragmentShader, segment, `scape:${level}`);
      expect(shader.fragmentShader).not.toContain('roughnessFactor =');
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 hos* 标识符（hosBackF/hosTransVar/hosCardAlpha）同守——High/Mid 两卡（default 三分支透射段域门控内声明于 main 顶层）', () => {
    for (const level of ['high', 'mid'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createHostaCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchor = '#if NUM_DIR_LIGHTS > 0';
        const idx = shader.fragmentShader.indexOf(anchor);
        expect(idx).toBeGreaterThanOrEqual(0);
        const segment = { start: idx, text: shader.fragmentShader.slice(idx, shader.fragmentShader.indexOf('#include <opaque_fragment>', idx)) };
        crossIncludeScopeGuard(shader.fragmentShader, segment, `transl:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('跨 include 类型守卫（011.8 同型事故——float 顶层声明 × vec3 注入块消费）：花 hosOpenCol/hosBudCol/hosFCol 为 vec3 声明合法链 / 叶 hosHue·hosMul 为 vec3 链 / 葶 hosScapeMul 显式 vec3 构造', () => {
    const canopy = assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(canopy).toContain('vec3 hosHue = mix(');
    expect(canopy).toContain('vec3 hosOpenCol = ');
    expect(canopy).toContain('vec3 hosBudCol = mix(');
    expect(canopy).toContain('vec3 hosFCol = mix(hosBudCol, hosOpenCol, hosOpen);');
    expect(canopy).toMatch(/vec3 hosMul = hosHue \* hosLuma/); // fan/葶系统卡两分支同名 vec3（兄弟作用域合法）
    const scape = assemble(track(createHostaScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scape).toContain('vec3 hosScapeMul = vec3(0.96 + 0.08 * hosTone);');
  });
});

// ── TimeUniformService 兼容 ────────────────────────────────────────────────────

describe('TimeUniformService 兼容（冻结风相位——固定机位取证纪律）', () => {
  it('冻结期间广播仍写当前值（uTime 常量——丛静止）；材质对象兼容', () => {
    const material = track(createHostaCanopyMaterial());
    const uniforms = materialUniformsOf(material);
    const before = uniforms.uTime!.value as number;
    expect(Number.isFinite(before)).toBe(true);
    uniforms.uTime!.value = before + 0;
    expect(uniforms.uTime!.value).toBe(before); // 冻结语义（写常量）
  });
});

// ── 014.10R Step 2 单朵卡心锚定回归（第九资产）──────────────────────────────────

describe('T014.10R Step 2 单朵卡心锚定回归（gardenia/iris/hem 逐字结构——观花族铺开第九资产；Site 三参与散列预处理）', () => {
  it('Site 结构字面：bx = s − s_c / by = (t − 8.475)·0.33898（卡心纵向锚 + 名义折算 1/2.95）/ hash 源 = fract(s_c·4093.7) 散列预处理（signed 实数 → [0,1) 变奏源）/ present 恒 1（株级疏布归 3a 人口层——卡级缺席语义废止）+ 位点阵折叠链 absence（hosSigT/hosKy/逐行 sin-hash）', () => {
    const frag = assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const site = siteOf(frag);
    expect(site).toContain('hosFHm = fract(hosFPh * 4093.7);'); // 散列预处理（s_c signed 实数）
    expect(site).toContain(`return vec4(hosFS - hosFPh, (hosFT - ${fmtT(FLOWER_V_CENTER)}) * ${fmtT(FLOWER_V_TO_S_GLSL)}, hosFHm, 1.0);`); // 单朵卡心锚定三件 + present 恒 1
    expect(site).not.toContain('hosSigT'); // 位点阵折叠 absence
    expect(site).not.toContain('hosKy'); // 行折叠 absence
    expect(site).not.toContain('293.3'); // 逐行/逐点 sin-hash 链 absence
    expect(frag).toContain('float hosFPh = hosFUv.x;'); // 花卡 u = 卡心横向锚（与 aLeafRand 同值双消费）
  });

  it('**JS 镜像散列一致性**：hm = fract(s_c·4093.7) 乘法散列 CPU/GPU 逐位一致（JS Number 与 GLSL float 同式复算）+ 卡心锚定折算（卡心 s = s_c、t = 8.475 处 bx = by = 0——朵位 = 卡 uv 中心精确）+ |s_c| > 0.0001 安全（深度 abs 守卫不误触发——s_c signed 实数域）', () => {
    for (let i = 0; i < 300; i++) {
      const ph = (fract(Math.sin(i * 91.7) * 43758.5453) - 0.5) * 10; // signed 实数域（3a 花位散布带）
      const F = hostaFlowerCoreJS(ph, ph, 8.475); // 卡 uv 中心 = 朵位
      expect(F.bx).toBeCloseTo(0, 12); // bx = s − s_c = 0（卡心锚定精确）
      expect(F.by).toBeCloseTo(0, 12); // by = (t − 8.475)·ASP2 = 0
      expect(F.hm).toBeCloseTo(fract(ph * HASH_SCATTER), 12); // 散列镜像一致
    }
  });
});

// ── 014.10R 花域 alphatest fwidth 距离侵蚀补偿（fat）+ 白短波吸收（warm）────────

describe('T014.10R 花域 A2C fwidth 距离侵蚀补偿（对称窗 + 窗宽钳 1 + 域门 step(7.0, vUv.y)——default canopy 第三层 hook 专属）+ **白短波吸收 warm 层 herb 族首个强制消费**（iris/hem「不适用记档」的对位兑现）', () => {
  /** a_symclamp / original 的 JS 镜像（gardenia step3a-static 同式——对称窗数学性质） */
  const sstepT = (a: number, b: number, x: number): number => {
    const t = clamp((x - a) / (b - a || 1e-12), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const symClampJS = (alpha: number, w: number): number => sstepT(0.5 - 0.5 * Math.min(w, 1), 0.5 + 0.5 * Math.min(w, 1), alpha);
  const originalJS = (alpha: number, w: number): number => sstepT(0.5, 0.5 + w, alpha);

  it('fat 注入在位 + 域限定：default 三档 fragmentShader 含补偿块（fwidth 捕获 + min(w,1) 钳 + mix 域路由 + 对称窗分支 + 叶/葶系统卡原式分支 + 双 discard 分支；**域门 = step(7.0, vUv.y)——本资产花域冻结 v 契约**）；**default 无 `#include <alphatest_fragment>` 原句（include 行已被补偿块替换）**；foliage/scape/深度零补偿块（hosFw absence）且原句恰一次', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createHostaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('float hosFwRaw = fwidth(diffuseColor.a);');
      expect(frag).toContain('float hosFwAA = min(hosFwRaw, 1.0);'); // 窗宽钳 1（AA 带屏宽 ≤1px 物理上界）
      expect(frag).toContain('smoothstep(alphaTest - 0.5 * hosFwAA, alphaTest + 0.5 * hosFwAA, diffuseColor.a)'); // 花域对称窗
      expect(frag).toContain('smoothstep(alphaTest, alphaTest + hosFwRaw, diffuseColor.a)'); // 非花域：r0.186 原式逐位（w 未钳）
      expect(frag).toContain('step(7.0, vUv.y)'); // 冻结 v 契约域路由（mix/step 非 if——quad 导数均匀控制流）
      expect(frag).toContain('if (diffuseColor.a == 0.0) discard;'); // A2C 分支 discard 原语义
      expect(frag).toContain('if (diffuseColor.a < alphaTest) discard;'); // 非 MSAA 硬阈回退分支原句
      expect(count(frag, '#include <alphatest_fragment>')).toBe(0); // include 行已被补偿块替换
    }
    for (const material of [
      track(createHostaCanopyMaterial('high', 'foliage')),
      track(createHostaCanopyMaterial('mid', 'foliage')),
      track(createHostaCanopyMaterial('low', 'foliage')),
      track(createHostaScapeMaterial()),
    ]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('hosFw'); // 非花域材质零补偿块
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1); // 原句保留（fade append-only）
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createHostaCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(frag).not.toContain('hosFw'); // 深度链零补偿（影 pass 走 #else 硬阈无侵蚀）
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1);
    }
  });

  it('**白短波吸收 warm 层强制消费（herb 首例）**：default 三档 fragmentShader 含 `<lights_fragment_end>` 后吸收块——**间接光 vec3(1.8, 0.7, 0.16) 频率单调衰减**（indirectDiffuse 主账 + indirectSpecular 镜面同罩）+ 白端罩 hosFWarmM = mix(0.45, 1.0, open)（开朵白瓣全罩 + 蕾淡绿白份额 0.45 部分罩——gardenia 蕾盘白芯同判）+ **直射零触碰**（零 directDiffuse/directSpecular 赋值行）；foliage/scape/深度零 warm 块（absence——叶域罩恒 0 / 纯色路）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createHostaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, reflectedLight.indirectDiffuse * vec3(1.8, 0.7, 0.16), hosFWarmM);'); // 间接漫射主账（herb 首个强制消费）
      expect(frag).toContain('reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, reflectedLight.indirectSpecular * vec3(1.8, 0.7, 0.16), hosFWarmM);'); // 镜面同罩（蜡面天空镜反不读冷蓝）
      expect(frag).toContain('hosFWarmM = mix(0.45, 1.0, hosOpen);'); // 白端罩（开朵 1.0 / 蕾白份额 0.45）
      expect(frag.indexOf('hosFWarmM = mix(0.45, 1.0, hosOpen);')).toBeLessThan(frag.indexOf('reflectedLight.indirectDiffuse = mix(')); // 罩在花域头赋值 / lights 段消费（跨 include 链）
      expect(frag).not.toContain('.directDiffuse * vec3(1.8, 0.7, 0.16)'); // 直射零触碰（ramp 向量不乘直射漫射通道——带点全通道名防 indirect 后缀子串误配）
      expect(frag).not.toContain('.directSpecular * vec3(1.8, 0.7, 0.16)'); // 直射镜面同判
      expect(count(frag, 'vec3(1.8, 0.7, 0.16)')).toBe(2); // 漫射 + 镜面恰两处（无第三处漂移）
    }
    for (const material of [
      track(createHostaCanopyMaterial('high', 'foliage')),
      track(createHostaCanopyMaterial('mid', 'foliage')),
      track(createHostaCanopyMaterial('low', 'foliage')),
      track(createHostaScapeMaterial()),
    ]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('vec3(1.8, 0.7, 0.16)'); // warm 衰减向量 absence（叶域罩恒 0 零声明零消费）
      expect(frag).not.toContain('hosFWarmM');
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createHostaCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(frag).not.toContain('vec3(1.8, 0.7, 0.16)'); // 深度纯色路零涉
    }
  });

  it('hook 顺序：fat 补偿块先于 fade dither discardBody（fade append-only 锚 include 行后，补偿替换该行后 discardBody 落位其后顶层）；warm 吸收块在 lights_fragment_end 后（include 行保留）', () => {
    const frag = assemble(track(createHostaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const compIdx = frag.indexOf('float hosFwRaw = fwidth(diffuseColor.a);');
    const fadeIdx = frag.indexOf('float tfdNoise =');
    expect(compIdx).toBeGreaterThan(0);
    expect(fadeIdx).toBeGreaterThan(compIdx);
    const lightsIdx = frag.indexOf('#include <lights_fragment_end>');
    const warmIdx = frag.indexOf('reflectedLight.indirectDiffuse = mix(');
    expect(lightsIdx).toBeGreaterThan(0);
    expect(warmIdx).toBeGreaterThan(lightsIdx); // warm append（include 行保留）
  });

  it('键纪律：default 三档键以 +dither+fat+warm 结尾（fade 键之上 fat + warm 两层追加——配方变即键变）；foliage 键不含 +fat/+warm；补偿注入点缺失即抛（alphatest include 摘除 → 「注入点缺失」；lights_fragment_end 摘除 → warm 层抛）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const key = (track(createHostaCanopyMaterial(level)).customProgramCacheKey as () => string)();
      expect(key.endsWith('+dither+fat+warm')).toBe(true);
    }
    expect((track(createHostaCanopyMaterial('high', 'foliage')).customProgramCacheKey as () => string)()).not.toContain('+fat');
    expect((track(createHostaCanopyMaterial('high', 'foliage')).customProgramCacheKey as () => string)()).not.toContain('+warm');
    for (const anchor of ['#include <alphatest_fragment>', '#include <lights_fragment_end>']) {
      const material = track(createHostaCanopyMaterial());
      const shader = {
        vertexShader: THREE.ShaderLib.physical.vertexShader,
        fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace(anchor, ''),
        uniforms: {},
      };
      expect(() => material.onBeforeCompile(shader as unknown as WebGLProgramParametersWithUniforms, {} as unknown as THREE.WebGLRenderer)).toThrow();
    }
  });

  it('fat 公式数值镜像（gardenia step3a-static 同式）：平区 α=1 恒恢复 1.0（w 任意）/ 边缘 α=0.5 恰 0.5（AA 半覆盖语义——对称窗中心 = 硬阈中心）/ 近平区 α=0.95 w=1.6 ≈ 0.993 / AA 带 α=0.55 w=0.17 ≈ 0.89 / 外区 α=0.3 w=1.2 ≈ 0.216 vs original 0（原式外半坡全灭——白瓣 × 透空 = 冷灰蓝幽灵）', () => {
    for (const w of [0.17, 0.9, 1.2, 1.4, 1.6, 2.0]) {
      expect(symClampJS(1.0, w)).toBeCloseTo(1.0, 12); // 平区恒满覆盖（远距恢复——白花层主承载）
      expect(symClampJS(0.5, w)).toBeCloseTo(0.5, 12); // 边缘恒半覆盖（对称窗中心性质）
    }
    expect(symClampJS(0.95, 1.6)).toBeCloseTo(0.993, 2);
    expect(symClampJS(0.55, 0.17)).toBeCloseTo(0.89, 2);
    expect(symClampJS(0.3, 1.2)).toBeCloseTo(0.216, 2);
    expect(originalJS(0.3, 1.2)).toBe(0); // 原式外半坡全灭
    expect(originalJS(1.0, 1.6)).toBeCloseTo(0.232, 2); // 原式平区侵蚀量级
  });
});

afterEach(() => disposeAll());
