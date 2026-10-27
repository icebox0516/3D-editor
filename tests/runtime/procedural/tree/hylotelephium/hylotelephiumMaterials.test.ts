/**
 * tests/runtime/procedural/tree/hylotelephium/hylotelephiumMaterials.test.ts ——
 * 八宝草本材质 茎生叶长圆-卵状长圆肉质卡（第五位） / 茎顶平顶聚伞花点
 * 统计卡（第十五式·花点版首例）/ 茎管 / 冠卡影深度材质测试（T015.6 Step 3b，
 * 对称 iris/hemerocallis/ophiopogon/hosta/zephyranthes Materials 测试范式：
 * 真实 THREE.ShaderLib 源组装，静态字符串断言 + SDF 数值锚 JS 镜像，零
 * WebGL；build()/资产入口归 3a 侧资产测试，此处不覆盖）。
 *
 * **五者准入记档（本资产新增语义面——草本族第六成员·茎生体变体）**：
 * ①**长圆肉质叶 SDF 第五位**（峰位中位 + **基部渐狭 base attenuate**
 * 〔vs hosta 心形内凹的基部二分——负曲率缺口 absence〕+ **钝圆端近等宽
 * 高原带**〔vs hem 带状渐尖〕+ **急尖-钝两可域 population 门**〔~50% 对半
 * 工程谱——无频度直句记档〕+ 无柄全长 + **蓝绿-灰绿蜡被第六绿** hue 钳绿
 * 轴禁黄绿外推 + **两面近同色 absence**〔全 canopy 零 gl_FrontFacing〕+
 * **零脉载波 absence**〔志书面缺位〕+ **缘疏锯齿判定 = 色层弱载波 High
 * only**〔双源 + 宽叶端消费距离档——判定依据记档，不进 alpha〕）；
 * ②**花点统计卡第十五式**（**cos5θ 五瓣星形 z⁵ 正确链** z→z²→z⁴→z⁵：
 * Re(z⁵) = Re(z⁴·z)——禁 Re(z⁴) 半链〔viburnum 修正参照〕+ 谷底 Kf 0.07-
 * 0.12 离生深谷 + 宽披针 pow + 星径 Rb 0.40-0.46 + **蕾-开双色梯度色层**
 * 〔budFraction 0.30 organ 单源 posHash 门 × budTintStrength 0.30 × 两锚
 * 派生乘性 tint——蕾深花浅非全序翻色〕+ **紫药点层**〔antherPurpleStrength
 * 0.35——High 5 峰弱环 ∥ Mid/Low 盘级中心〕+ **统计卡位点阵语义**〔零
 * Site 链零 s_c 零重建零 vCardNvm 零 W_MID——014.10R 单朵锚定修整类
 * 不适用，oph 果统计卡同构〕+ 统计表达零承诺〔@M3 ≈5px 亚像素〕）；
 * ③**风动草本档·茎生体变体**（整丛缓摆 0.022 × 1.7Hz〔相对摆幅 4.4%
 * **族内最低端续探第一例**——双刚度〕+ 树高锚 0.50m 同源 + fan 空缺整丛
 * 缓摆归属记档〔canopy/scape 共用 wind core h² 顶权〕+ 快颤两档域路由
 * 〔茎生叶 ≤6mm **摆幅下探档 vs zeph ≤8mm** 7-11 rad/s / 花点 ≤4mm 6-9
 * rad/s——uv.y 阈值 7.0〕+ 茎管 aBend 恒 0 恒静〔粗茎更刚记档〕）；
 * ④**透射三域含茎管**（茎生叶 **0.22 景天科多肉厚壁**〔族内叶片最厚端
 * 值序〕∥ **茎管 0.20 低透——茎生体变体首例 scape 材质透射注入** ∥ 花点
 * **0.16 花瓣薄组织微透**〔0.14-0.18 档中位定档记依据〕）；
 * ⑤**冷粉白端短波吸收修适用**（D30 校准轮——弱染色近白端（白 + 冷粉等
 * 低饱和 albedo）适用面：冷粉 spread 13 对 day IBL 蓝谱不免疫活体实证
 * 〔花序带 r−g −30~−42 翻冷侧淡蓝紫白〕，iris/hem 饱和色免疫不迁移；
 * gardenia→hosta→zeph→本例冷粉第四消费者〔herb 第三强制消费·非白花首例
 * ——修正 Step 3b「不适用」预判〕：warm 层注入 + '+warm' 键 + 蕾/紫药
 * 色锚绕过〔gardenia 色锚绕过法〕+ 直射零触碰 + GLSL 注释锚定）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 +
 * 花括号配平 + 免循环/零纹理/全资产零 atan）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约：草本档字面 + 两档两卡同源 + 茎管 aBend 恒 0 语义 + 零除 aSeed；
 * - v 域组门控（三域冻结字面 + 单调可分 + span 同构 + organ 派生单源 +
 *   阈值消费五处一致）；
 * - 卡 uv 契约与深度：canopy alphaTest 0.5 + A2C + DoubleSide；全卡种
 *   u = 卡内横向坐标〔位点阵——零重建链〕+ 深度三路域路由 + 守卫 +
 *   表面/深度 SDF 单一来源逐字相等；
 * - 长圆叶 SDF：结构字面 + 基渐狭/近等宽高原/两可域 population JS 镜像 +
 *   缘齿判定档位 + 叶色面（hue 钳制/luma/叶团/shade/roughness 0.42 蜡被
 *   微泽/两面近同色 absence）；
 * - 花点统计卡 SDF：z⁵ 正确链字面 + 五瓣分离段/谷底/蕾-开人口/药环五峰
 *   JS 镜像 + Mid/Low 盘级降档（蕾-开 tint 三档保留）；
 * - 色锚单源（7 键冻结字面 + 常量↔ANCHORS 双源恒等 + 轴值断言〔leaf
 *   R−B = −14 B 抬升第六绿 / flowerPink R−G ∧ B−G 双高净粉轴锚〕+ 绝对
 *   赋值 ⊆ ANCHORS 表 + 蕾 tint 乘子两锚派生 + crown 双键零 GLSL 消费）；
 * - 茎管材质：光滑单色 + 无枝龄门控 + 透射 0.20 首例 + 三档；
 * - 双卡 preset 路由（未知 id 回退 default）+ 12 键互异 + 分档实装 +
 *   单入口三件套等价；program 键纪律与工厂所有权（D17）；成本记账；
 *   注入点缺失即抛；结构完整性。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../../src/runtime/services/TimeUniformService';
import {
  buildHylotelephiumMaterials,
  createHylotelephiumCanopyDepthMaterial,
  createHylotelephiumCanopyMaterial,
  createHylotelephiumScapeMaterial,
  HYLOTELEPHIUM_ANTHER_PURPLE_COLOR,
  HYLOTELEPHIUM_ANTHER_PURPLE_STRENGTH,
  HYLOTELEPHIUM_ANTHER_RING_IN,
  HYLOTELEPHIUM_ANTHER_RING_OUT,
  HYLOTELEPHIUM_BUD_FRACTION,
  HYLOTELEPHIUM_BUD_TINT_COLOR,
  HYLOTELEPHIUM_BUD_TINT_MULTIPLIER,
  HYLOTELEPHIUM_BUD_TINT_STRENGTH,
  HYLOTELEPHIUM_CARD_V_DOMAINS,
  HYLOTELEPHIUM_FLOWER_POINT_CARD_W_MID,
  HYLOTELEPHIUM_FLOWER_PINK_COLOR,
  HYLOTELEPHIUM_LEAF_CARD_COLOR,
  HYLOTELEPHIUM_PRESET_COLOR_ANCHORS,
  HYLOTELEPHIUM_STEM_COLOR,
} from '../../../../../src/runtime/procedural/tree/hylotelephium/hylotelephiumMaterials';
import {
  HYLOTELEPHIUM_CARD_V_DOMAINS as GEO_CARD_V_DOMAINS,
  HYLOTELEPHIUM_FLOWER_POINT_CARD_W_MID as GEO_FLOWER_POINT_CARD_W_MID,
} from '../../../../../src/runtime/procedural/tree/hylotelephium/hylotelephiumGeometry'; // 冻结接口对账（几何单源 ↔ 材质 re-export 恒等）
import {
  HYLOTELEPHIUM_INFLORESCENCE_PARAMS,
  HYLOTELEPHIUM_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/hylotelephium/hylotelephiumShapeProfile';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF/结构函数全文（单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float hyLeafAlpha(');
const flowerAlphaOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float hyFlowerAlpha(');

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
const LEAF_CARD_INV_SPAN_GLSL = 0.33898; // fmt(1/2.95)
const FLOWER_INV_SPAN_GLSL = 0.33898; // fmt(1/2.95)
const FLOWER_V_CENTER = 8.475; // 7.0 + 0.5/0.33898 卡心 v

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
 * 长圆-卵状长圆形肉质叶覆盖率 JS 镜像（与 HYL_LEAF_SDF 逐式对应——**单一
 * 变体三档同体**）：r = aLeafRand 逐卡常值；(u, v) = 卡 uv（u ∈ [0,1] 卡内
 * 横向空间坐标 / v = 域原始坐标 [3.0, 5.95]——卡基 0 → 叶尖 1）。基渐狭
 * 弓升 ∥ 近等宽高原 ∥ 端带两可域锥。
 */
function hyLeafAlphaJS(r: number, u: number, v: number): {
  a: number; width: number; hwm: number; pk: number; bwf: number; ac: number; ap: number;
  obtuseOn: number; low: number; taper: number; lvN: number;
} {
  const s = u - 0.5;
  const lvN = clamp((v - 3.0) * LEAF_CARD_INV_SPAN_GLSL, 0, 1);
  const h1 = fract(r * 7.61);
  const hwm = 0.44 + 0.05 * fract(h1 * 4.13);
  const pk = 0.42 + 0.14 * fract(h1 * 3.37);
  const bwf = 0.36 + 0.16 * fract(h1 * 6.53);
  const ac = 0.14 + 0.08 * fract(h1 * 8.37);
  const obtuseOn = step(0.5, fract(h1 * 9.31));
  const ap = mix(1.45 + 0.50 * fract(h1 * 5.29), 0.55 + 0.30 * fract(h1 * 7.41), obtuseOn);
  const low = bwf + (1 - bwf) * smoothstepJS(0, pk, lvN);
  const taper = clamp((1 - lvN) / ac, 0, 1);
  const up = Math.pow(taper, ap);
  const width = hwm * Math.min(low, up);
  const edge = width - Math.abs(s);
  const a = clamp(edge / 0.022 + 0.5, 0, 1);
  return { a, width, hwm, pk, bwf, ac, ap, obtuseOn, low, taper, lvN };
}

/**
 * 花点统计卡场 JS 镜像（与 HYL_FLOWER_ALPHA 逐式对应——五瓣波以 cos(5θ)
 * 直读 = z⁵ 复数幂链的解析等价）：r = aLeafRand 逐点常值〔posHash 派生〕；
 * (u, v) = 卡 uv（卡心框 (s, tv) ∈ [-0.5, 0.5]²）。
 */
function hyFlowerCoreJS(r: number, u: number, v: number): {
  h1: number; s: number; tv: number; d: number; pet: number; rb: number; kf: number; pw: number;
  rad: number; rr: number; anth: number; vari: number; alpha: number; budOn: number;
} {
  const s = u - 0.5;
  const tv = (v - 7.0) * FLOWER_INV_SPAN_GLSL - 0.5;
  const h1 = fract(r * 6.89);
  const vari = clamp(0.35 + (fract(h1 * 4.13) - 0.5) * 0.70 + (fract(h1 * 6.37) - 0.5) * 0.30, 0, 1);
  const d = Math.hypot(s, tv);
  const rot = fract(h1 * 7.61) * 6.28318;
  const cr = Math.cos(rot);
  const sr = Math.sin(rot);
  const zx = s * cr + tv * sr;
  const zy = tv * cr - s * sr;
  const z2x = zx * zx - zy * zy;
  const z2y = 2 * zx * zy;
  const z4x = z2x * z2x - z2y * z2y;
  const z4y = 2 * z2x * z2y;
  const re5 = z4x * zx - z4y * zy; // Re(z⁵) = Re(z⁴·z)——正确链终点
  const r2 = Math.max(s * s + tv * tv, 0.000001);
  const c5 = clamp(re5 / Math.pow(r2, 2.5), -1, 1); // cos5θ 解析等价（|z|⁵ = (r²)^2.5）
  const pet = 0.5 + 0.5 * c5;
  const rb = 0.40 + 0.06 * fract(h1 * 6.11);
  const kf = 0.07 + 0.05 * fract(h1 * 8.53);
  const pw = 0.75 + 0.40 * fract(h1 * 3.67);
  const rad = rb * (kf + (1 - kf) * Math.pow(pet, pw));
  const rr = d / Math.max(rb, 0.0001);
  const anth = Math.pow(pet, 3)
    * smoothstepJS(HYLOTELEPHIUM_ANTHER_RING_IN, HYLOTELEPHIUM_ANTHER_RING_IN + 0.06, rr)
    * (1 - smoothstepJS(HYLOTELEPHIUM_ANTHER_RING_OUT - 0.05, HYLOTELEPHIUM_ANTHER_RING_OUT, rr));
  const edge = rad - d;
  const alpha = clamp(edge / 0.03 + 0.5, 0, 1);
  const budOn = step(r, 0.3); // 蕾-开人口门镜像（raw aLeafRand 直读——rand < 0.3 → 蕾相；3a budPointCards 人口账同式）
  return { h1, s, tv, d, pet, rb, kf, pw, rad, rr, anth, vari, alpha, budOn };
}

// ── uTime 接线 ──────────────────────────────────────────────────────────────────

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/scape 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform；深度无桥接', () => {
    for (const material of [
      track(createHylotelephiumCanopyMaterial()),
      track(createHylotelephiumCanopyMaterial('high', 'foliage')),
      track(createHylotelephiumScapeMaterial()),
    ]) {
      const uniforms = materialUniformsOf(material);
      expect(uniforms.uTime).toBeDefined();
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.uniforms.uTime).toBe(uniforms.uTime); // 同一对象引用——服务写一次两边生效
      expect(shader.vertexShader).toContain('uniform float uTime;');
    }
    const depth = assemble(track(createHylotelephiumCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.vertexShader).not.toContain('uniform float uTime'); // 深度 pass 无 uTime 桥接（风动不进 depth）
  });

  it('材质挂场景被逐帧驱动（材质级 → 程序 uniform 闭环）', () => {
    const canopy = track(createHylotelephiumCanopyMaterial());
    const scape = track(createHylotelephiumScapeMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；草本档·茎生体变体整丛缓摆 + 快颤两档域路由 uv.y 阈值 7.0 + 茎管 aBend 恒 0 粗茎更刚记档）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const { vertexShader } = assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain('attribute float aSeed;');
    expect(vertexShader).toContain('attribute float aBend;');
    expect(vertexShader).toContain('attribute float aLeafRand;');
    expect(vertexShader).toContain('fract(sin(aSeed * 107.317 + 4.1) * 43758.5453)'); // 整丛相位 hash（与先例相位流去相关）
    expect(vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 59.831 + 5.7) * 43758.5453)'); // 快颤相位 hash
    expect(vertexShader).not.toMatch(/\/\s*aSeed\b/); // 无除法（aSeed=0 安全）
  });

  it('整丛缓摆双刚度最低相对摆幅端档（摆幅 0.022——相对摆幅 4.4%〔0.022/0.50——族内最低端续探第一例：zeph 4.9% 肉质细叶 → 本例 4.4% 肉质厚叶 + 粗茎双刚度；oph 6.2% / iris 5.1% / hem 5.6% / hosta 5.8%〕；频率 1.7 体量中端 0.50m 平衡档）+ 树高锚 0.50m 本地单源（×2.0——profile slot-0 heightDomain [0.30, 0.40] 域中值直读对账偏差 0%）', () => {
    const { vertexShader } = assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain(`clamp(position.y * ${fmtT(1 / 0.5)}`); // 2.0——本地单源锚（茎高即整株高直读端，草本锚同步）
    expect(vertexShader).toContain('0.022 * sin(uTime * 1.7');
    const profileMid = HYLOTELEPHIUM_SLOT0_PROFILE.heightDomain[0] + HYLOTELEPHIUM_SLOT0_PROFILE.heightDomain[1] / 2;
    expect(profileMid).toBeCloseTo(0.5, 10); // profile 域中值对账（偏差 0%——3c 实测偏差 >2% 归校准轮）
  });

  it('卡级快颤两档（**域路由 uv.y 阈值 7.0**——冻结 v 契约消费；fan 空缺无总苞卡档）：茎生叶卡 = 摆幅下探档 7-11 rad/s × ≤6mm（**vs zeph fan ≤8mm 的厚叶再下探——宽厚肉质叶惯性大** + aBend 卡基 0 → 尖权重契约实值〔3a〕）/ 花点统计卡 = 微摆档 6-9 rad/s × ≤4mm（序面小件随动）；茎管域落叶卡档但 aBend 恒 0 恒静（粗茎更刚记档）', () => {
    const { vertexShader } = assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain('float hyIsFlower = step(7.0, uv.y);'); // 冻结 v 契约消费（花点域起点）
    expect(vertexShader).toContain('mix(0.006, 0.004, hyIsFlower)'); // ≤6mm（茎生叶下探档）/ ≤4mm（花点微摆）两档
    expect(vertexShader).toContain('mix(7.0 + 4.0 * hyFlutterPhase, 6.0 + 3.0 * hyFlutterPhase, hyIsFlower)'); // 7-11 / 6-9 rad/s 两档
  });

  it('整丛缓摆归属记档（fan 空缺——canopy/scape 共用 wind core 同公式同相位 h² 顶权）：同串出现于两材质——管卡撕裂穿帮防御（粗壮茎弹性摆动由整丛缓摆承载——茎顶序冠与茎生叶上段同权）', () => {
    const canopy = assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical).vertexShader;
    const scape = assemble(track(createHylotelephiumScapeMaterial()), THREE.ShaderLib.physical).vertexShader;
    const swayCore = 'hyWindH * hyWindH * 0.022 * sin(uTime * 1.7';
    expect(canopy).toContain(swayCore);
    expect(scape).toContain(swayCore);
  });

  it('风动两档两卡同源：canopy 两卡各三档 + scape 三档顶点风动核心逐字一致（档间/卡间风相位一致 = 身份一致）+ **全资产零 vCardNrm 重建链**（统计卡位点阵——default 亦零重建）', () => {
    const windCore = (source: string): string => {
      const start = source.indexOf('// hylotelephium wind');
      const endMarker = 'transformed += objectNormal * hyFlutter * 0.9;';
      const end = source.indexOf(endMarker);
      expect(start).toBeGreaterThanOrEqual(0);
      expect(end).toBeGreaterThan(start);
      return source.slice(start, end + endMarker.length);
    };
    const reference = windCore(assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical).vertexShader);
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createHylotelephiumCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        expect(windCore(shader.vertexShader)).toBe(reference);
        expect(shader.vertexShader).not.toContain('hyFlutter = 0'); // 无档间风关断
      }
      expect(windCore(assemble(track(createHylotelephiumScapeMaterial(level)), THREE.ShaderLib.physical).vertexShader)).toBe(reference);
    }
    // 全资产零重建链（统计卡位点阵——default/foliage 双侧 vCardNrm absence）
    for (const preset of [undefined, 'foliage'] as const) {
      const shader = assemble(track(createHylotelephiumCanopyMaterial('high', preset)), THREE.ShaderLib.physical);
      expect(shader.vertexShader).not.toContain('vCardNrm');
      expect(shader.fragmentShader).not.toContain('vCardNrm');
    }
  });
});

// ── instanceColor 安全 ─────────────────────────────────────────────────────────

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createHylotelephiumCanopyMaterial()),
      track(createHylotelephiumCanopyMaterial('high', 'foliage')),
      track(createHylotelephiumScapeMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

// ── v 域组门控（HYLOTELEPHIUM_CARD_V_DOMAINS 三组——本地冻结单源 mume 型 DAG）────

describe('v 域组门控（HYLOTELEPHIUM_CARD_V_DOMAINS 三域卡组——茎生叶 ∥ 茎管 ∥ 花点统计卡；路由阈值 3.0/6.0/7.0 五处消费面；**3a 已并行落地——本组断言锁几何单源 ↔ 材质 re-export 恒等〔合并对账位①② 已收口〕**）', () => {
  it('三组域值冻结字面（族先例阈值 3.0/6.0/7.0 + span 2.95/0.97/2.95 同构——fan 项归零茎生叶域占 scapeCard 位）+ **材质 re-export ↔ hylotelephiumGeometry 导出恒等**（合并对账位①）+ v 单调可分 + 跨度同构（茎生叶·花点 2.95 / 茎管 0.97）+ 茎生叶域基位 3.0（fan 缺位 [0, 3.0) 死区）', () => {
    expect(HYLOTELEPHIUM_CARD_V_DOMAINS).toBe(GEO_CARD_V_DOMAINS); // 同一对象引用（re-export 单源——DAG 几何上游）
    expect(HYLOTELEPHIUM_FLOWER_POINT_CARD_W_MID).toBe(GEO_FLOWER_POINT_CARD_W_MID); // 花点卡宽单源 re-export
    expect(HYLOTELEPHIUM_CARD_V_DOMAINS.caulineLeaf).toEqual({ vBase: 3.0, vTip: 5.95 });
    expect(HYLOTELEPHIUM_CARD_V_DOMAINS.tube).toEqual({ vBase: 6.0, vTip: 6.97 });
    expect(HYLOTELEPHIUM_CARD_V_DOMAINS.flower).toEqual({ vBase: 7.0, vTip: 9.95 });
    const groups = [HYLOTELEPHIUM_CARD_V_DOMAINS.caulineLeaf, HYLOTELEPHIUM_CARD_V_DOMAINS.tube, HYLOTELEPHIUM_CARD_V_DOMAINS.flower];
    for (let i = 1; i < groups.length; i++) {
      expect(groups[i].vBase).toBeGreaterThan(groups[i - 1].vTip); // v 单调可分 + 安全带非空
    }
    expect(HYLOTELEPHIUM_CARD_V_DOMAINS.caulineLeaf.vTip - HYLOTELEPHIUM_CARD_V_DOMAINS.caulineLeaf.vBase).toBeCloseTo(2.95, 10);
    expect(HYLOTELEPHIUM_CARD_V_DOMAINS.flower.vTip - HYLOTELEPHIUM_CARD_V_DOMAINS.flower.vBase).toBeCloseTo(2.95, 10);
    expect(HYLOTELEPHIUM_CARD_V_DOMAINS.tube.vTip - HYLOTELEPHIUM_CARD_V_DOMAINS.tube.vBase).toBeCloseTo(0.97, 10);
  });

  it('organ 派生单源（HYLOTELEPHIUM_INFLORESCENCE_PARAMS 三消费位——蕾-开门/蕾色强度/紫药强度全部 import 派生零本地魔法数）+ 药环内藏工程域（雄蕊 10 不伸出种界判据① ⇒ r/Rb < 0.5 恒成立）+ 着序计数账目（1 序/茎 × 40 点——花点统计卡语义）', () => {
    expect(HYLOTELEPHIUM_BUD_FRACTION).toBe(HYLOTELEPHIUM_INFLORESCENCE_PARAMS.budFraction); // 蕾-开人口门单源
    expect(HYLOTELEPHIUM_BUD_FRACTION).toBeCloseTo(0.3, 10);
    expect(HYLOTELEPHIUM_BUD_TINT_STRENGTH).toBe(HYLOTELEPHIUM_INFLORESCENCE_PARAMS.budTintStrength); // 蕾色层强度单源
    expect(HYLOTELEPHIUM_BUD_TINT_STRENGTH).toBeCloseTo(0.3, 10);
    expect(HYLOTELEPHIUM_ANTHER_PURPLE_STRENGTH).toBe(HYLOTELEPHIUM_INFLORESCENCE_PARAMS.antherPurpleStrength); // 紫药层强度单源
    expect(HYLOTELEPHIUM_ANTHER_PURPLE_STRENGTH).toBeCloseTo(0.35, 10);
    expect(HYLOTELEPHIUM_ANTHER_RING_IN).toBeCloseTo(0.16, 10); // 药环内沿（内藏位工程域——记档族门复核）
    expect(HYLOTELEPHIUM_ANTHER_RING_OUT).toBeCloseTo(0.3, 10); // 药环外沿
    expect(HYLOTELEPHIUM_ANTHER_RING_OUT).toBeLessThan(0.5); // r/Rb < 0.5（雄蕊内藏不伸出——种界判据①恒成立）
    expect(HYLOTELEPHIUM_INFLORESCENCE_PARAMS.cymesPerScape).toBe(1); // 1 序/茎顶生
    expect(HYLOTELEPHIUM_INFLORESCENCE_PARAMS.flowerPointsPerCyme).toBe(40); // 40 点/序统计卡
    expect(HYLOTELEPHIUM_INFLORESCENCE_PARAMS.flowerPointSize).toBeCloseTo(0.01, 10); // 花径 1cm 双源主锚
    // 花点卡宽单源派生式对账（3a：flowerPointSize 0.010 + billboard 余量 0.002 = 0.012——星径 ⇔ 物理花径半径换算面）
    expect(HYLOTELEPHIUM_FLOWER_POINT_CARD_W_MID - HYLOTELEPHIUM_INFLORESCENCE_PARAMS.flowerPointSize).toBeCloseTo(0.002, 10);
    const rbLow = 0.4 * HYLOTELEPHIUM_FLOWER_POINT_CARD_W_MID; // 星径下沿 × 卡宽 = 瓣尖物理达
    const rbHigh = 0.46 * HYLOTELEPHIUM_FLOWER_POINT_CARD_W_MID;
    expect(rbLow).toBeGreaterThan(0.0047); // 4.8mm ≈ 花径半径 5mm（真比例统计档换算对账）
    expect(rbHigh).toBeLessThan(0.0056);
  });

  it('阈值消费面五处一致：canopy 分支（>= 7.0 花点 / else 茎生叶）/ 深度三路（< 6.0 叶 / [6,7) 茎管实心 / >= 7.0 花点 SIMPLE）/ 风动卡种路由（step 7.0）/ 透射域路由（7.0）/ fat·域门（step(7.0, vUv.y)）+ 叶 SDF 域内归一常量（(v − 3.0) × 0.33898）+ 花点 SDF 域归一（(v − 7.0) × 0.33898 − 0.5）', () => {
    const canopy = assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.fragmentShader).toContain('if (vUv.y >= 7.0) {');
    expect(canopy.vertexShader).toContain('step(7.0, uv.y)');
    const depth = assemble(track(createHylotelephiumCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (hyUv.y < 6.0) {');
    expect(depth.fragmentShader).toContain('} else if (hyUv.y < 7.0) {');
    expect(depth.fragmentShader).toContain('hyD = 1.0; // 茎管实心'); // [6,7) 显式实心
    const leafSdf = leafSdfOf(canopy.fragmentShader);
    expect(leafSdf).toContain(`(hyUv.y - ${fmtT(3.0)}) * ${LEAF_CARD_INV_SPAN_GLSL}`); // 茎生叶域归一（冻结跨度派生字面）
    const flowerAlpha = flowerAlphaOf(canopy.fragmentShader);
    expect(flowerAlpha).toContain(`(hyFUv.y - ${fmtT(7.0)}) * ${FLOWER_INV_SPAN_GLSL} - 0.5`); // 花点域归一卡心框
    const transl = canopy.fragmentShader;
    expect(transl).toContain('if (vUv.y >= 7.0) {'); // 透射域路由
    expect(transl).toContain('step(7.0, vUv.y)'); // fat 域门（default 三档）
  });
});

// ── 卡 uv 契约与深度材质 ────────────────────────────────────────────────────────

describe('卡 uv 契约与深度材质（全卡种 u = 卡内横向空间坐标〔位点阵语义——统计卡零 s_c 锚零重建链；014.10R 单朵锚定修整类不适用〕）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；茎管 FrontSide 闭合实体', () => {
    const canopy = track(createHylotelephiumCanopyMaterial());
    expect(propsOf(canopy).side).toBe(THREE.DoubleSide);
    expect(propsOf(canopy).alphaTest).toBe(0.5);
    expect(propsOf(canopy).alphaToCoverage).toBe(true);
    expect(canopy.defines).toEqual({ USE_UV: '' });
    const scape = track(createHylotelephiumScapeMaterial());
    expect(propsOf(scape).side).toBe(THREE.FrontSide);
    expect(propsOf(scape).transparent).toBeFalsy();
    expect(propsOf(scape).alphaTest).toBe(0);
  });

  it('**全卡种 uv 契约 = 卡内横向空间坐标**（s = u−0.5 卡心居中——族级契约 + v 域原始坐标〔SDF 零方案 A 零世界投影零 cross 零 atan 零 W_MID〕）+ 花点卡同卡内坐标（统计位点阵——**hyFSite/hyFSpread/4093.7 整类 absence**）+ foliage 零花点 SDF', () => {
    const defaultShader = assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical);
    const leafSdf = leafSdfOf(defaultShader.fragmentShader);
    expect(leafSdf).toContain('float hyS = hyUv.x - 0.5;'); // 卡内横向空间坐标（族级契约）
    expect(leafSdf).not.toContain('cross('); // 零 cross（叶 SDF 零世界投影）
    const flowerAlpha = flowerAlphaOf(defaultShader.fragmentShader);
    expect(flowerAlpha).toContain('float hyFS = hyFUv.x - 0.5;'); // 花点卡 = 卡内坐标（位点阵——非 s_c 锚）
    expect(flowerAlpha).not.toContain('cross('); // 零世界投影
    expect(defaultShader.fragmentShader).not.toContain('hyFSite'); // 014.10R 单朵锚定整类 absence
    expect(defaultShader.fragmentShader).not.toContain('hyFSpread'); // 方案 A 重建 absence
    expect(defaultShader.fragmentShader).not.toContain('4093.7'); // s_c 散列预处理 absence
    expect(defaultShader.fragmentShader).not.toContain('W_MID'); // 花点卡宽零消费面（卡内归一域——oph 同构）
    const foliageShader = assemble(track(createHylotelephiumCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliageShader.fragmentShader).not.toContain('hyFlowerAlpha'); // 花点 SDF 不进 foliage 程序
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + **三路域路由**（v < 6.0 长圆叶 / [6,7) 茎管实心 / v ≥ 7.0 花点 SIMPLE）+ 实心守卫（域 + rand 双守卫；**无 abs 守卫位**——全卡种卡内坐标零 signed 锚）+ vLeafRand 同名同值接线 + 风动不进 depth + 零噪声库 + 零重建链（vTreePos/vCardNrm 均不需）+ 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const depth = track(createHylotelephiumCanopyDepthMaterial());
    expect(depth.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(depth.alphaTest).toBe(0.5);
    expect(depth.defines).toEqual({ USE_UV: '' });
    const shader = assemble(depth, THREE.ShaderLib.depth);
    const frag = shader.fragmentShader;
    expect(frag).toContain('float hyD = 1.0;'); // 守卫初值（X4000——未初始化读不误裁影几何）
    expect(frag).toContain('if (hyUv.y < 6.0) {');
    expect(frag).toContain('} else if (hyUv.y < 7.0) {');
    expect(count(frag, 'step(0.0001, hyRand)')).toBe(2); // 域 + rand 双守卫（茎生叶/花点卡域——茎管组 aLeafRand 恒 0 实心守卫）
    expect(frag).not.toContain('abs(hyRand)'); // 无 abs 守卫位（卡内坐标零 signed 锚——统计卡位点阵）
    expect(frag).not.toContain('facVnoise'); // 深度零噪声库
    expect(shader.vertexShader).toContain('vLeafRand = aLeafRand;');
    expect(shader.vertexShader).not.toContain('vTreePos'); // 深度零重建链
    expect(shader.vertexShader).not.toContain('hyWindPhase'); // 风动不进 depth pass
  });

  it('单一来源：hyLeafAlpha/hyFlowerAlpha 表面/深度函数全文逐字相等（**叶 SDF 单变体三档同体**——缘疏锯齿不进 alpha ⇒ 无档差位）+ SDF 跨两 preset 逐字恒同（叶色两卡同源）+ 花点 alpha High ≠ SIMPLE（Mid = Low = 深度三档）', () => {
    const highDefault = assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const highFoliage = assemble(track(createHylotelephiumCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    const midDefault = assemble(track(createHylotelephiumCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    const lowDefault = assemble(track(createHylotelephiumCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(leafSdfOf(highFoliage)).toBe(leafSdfOf(highDefault)); // 跨 preset 恒同
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createHylotelephiumCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(leafSdfOf(frag)).toBe(leafSdfOf(highDefault)); // 单变体三档同体（档差全在色层）
      expect(count(frag, 'float hyLeafAlpha(')).toBe(1); // 唯一定义
    }
    expect(leafSdfOf(highDefault)).not.toBe(flowerAlphaOf(highDefault)); // 叶/花分立
    expect(flowerAlphaOf(highDefault)).not.toBe(flowerAlphaOf(midDefault)); // High 全形 ≠ SIMPLE
    expect(flowerAlphaOf(midDefault)).toBe(flowerAlphaOf(lowDefault)); // Mid = Low = SIMPLE
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createHylotelephiumCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(leafSdfOf(depthFrag)).toBe(leafSdfOf(highDefault)); // 深度档内同步（单一变体）
      expect(flowerAlphaOf(depthFrag)).toBe(flowerAlphaOf(midDefault)); // 深度恒 SIMPLE 三档同体
    }
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；**透射三域三值**（茎生叶域 **0.22 景天科多肉厚壁**〔族内叶片最厚端：camellia 0.18 厚革 < 本例 0.22 多肉厚壁散射 < nandina 0.24 薄革 < zeph 0.26 石蒜科肉质 < oph 0.28 < iris/hem 0.30 < hosta 0.32〕/ 花点域 **0.16 花瓣薄组织微透**〔0.14-0.18 档中位——hosta 0.16 蜡质白薄瓣同值不同机理、zeph 0.18 低半档；薄肉质非蜡质冷粉记依据〕/ **茎管 0.20 低透归 scape 材质独立注入——茎生体变体首例**）；foliage 叶域 only；Low 去透光（canopy + scape 双侧）', () => {
    const highDefault = assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(count(highDefault, '#if NUM_DIR_LIGHTS > 0')).toBe(1);
    expect(highDefault).toContain('hyTransVar * hyCardAlpha * 0.22;'); // 茎生叶域 0.22 多肉厚壁
    expect(highDefault).toContain('hyTransVar * hyCardAlpha * 0.16;'); // 花点域 0.16 薄瓣微透
    expect(highDefault).toContain('vec3(0.50, 0.82, 0.38)'); // 蓝绿透光色（茎生叶——B 抬升灰绿域）
    expect(highDefault).toContain('vec3(1.00, 0.92, 0.96)'); // 冷粉透光色（花点）
    const foliage = assemble(track(createHylotelephiumCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).toContain('hyTransVar * hyCardAlpha * 0.22;');
    expect(foliage).not.toContain('0.16;'); // foliage 叶域 only
    // 茎管透射（茎生体变体首例——scape 材质独立注入）
    const scapeHigh = assemble(track(createHylotelephiumScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scapeHigh).toContain('hyTransVar * 0.20;'); // 茎管低透 0.20 < 叶 0.22（厚壁圆柱长光程端）
    expect(scapeHigh).toContain('vec3(0.52, 0.84, 0.36)'); // 微暗绿透光色
    expect(scapeHigh).toContain('fract(vUv.y * 3.17 + 0.41)'); // uv 域变奏（管组 aLeafRand 恒 0 契约——uv 域 hash）
    for (const level of ['high', 'mid'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createHylotelephiumCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).toContain('#if NUM_DIR_LIGHTS > 0');
      }
      const scapeFrag = assemble(track(createHylotelephiumScapeMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(scapeFrag).toContain('#if NUM_DIR_LIGHTS > 0'); // 茎管透射 High/Mid
    }
    for (const preset of [undefined, 'foliage'] as const) {
      const lowFrag = assemble(track(createHylotelephiumCanopyMaterial('low', preset)), THREE.ShaderLib.physical).fragmentShader;
      expect(lowFrag).not.toContain('#if NUM_DIR_LIGHTS > 0'); // Low 去透光
    }
    const scapeLow = assemble(track(createHylotelephiumScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(scapeLow).not.toContain('#if NUM_DIR_LIGHTS > 0'); // 茎管 Low 去透光
  });
});

// ── 长圆肉质叶 SDF——第五位三差分 ────────────────────────────────────────────────

describe('长圆-卵状长圆形肉质叶 SDF——族内叶形谱第五位（峰位中位 + 基渐狭 + 近等宽高原 + 急尖-钝两可域 + 蓝绿蜡被第六绿）', () => {
  it('结构字面量：真比例满幅半宽 0.44-0.49 + 峰位中位 pk 0.42-0.56（长圆对称——vs hosta 卵形峰前位 0.30-0.36 差分）+ **基宽比 bwf 0.36-0.52**（base attenuate 渐狭抱茎）+ 端带占比 ac 0.14-0.22（短端带——近等宽主体 vs hem 长渐尖带）+ **两可域个体门 step(0.5, ...)** + 端形指数双带（急尖凸锥 1.45-1.95 ∥ 钝 dome 0.55-0.85）+ min 双侧拼接 + 坡宽 0.022 + **零脉载波/零中脉凹槽/零心形缺口 absence**（志书面缺位——hyVein/hyGroove/hyNotch 结构位零）', () => {
    const frag = assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = leafSdfOf(frag);
    expect(sdf).toContain('hyH1 = fract(hyR * 7.61);');
    expect(sdf).toContain('hyHwm = 0.44 + 0.05 * fract(hyH1 * 4.13);');
    expect(sdf).toContain('hyPk = 0.42 + 0.14 * fract(hyH1 * 3.37);');
    expect(sdf).toContain('hyBwf = 0.36 + 0.16 * fract(hyH1 * 6.53);'); // 基宽比（渐狭）
    expect(sdf).toContain('hyAc = 0.14 + 0.08 * fract(hyH1 * 8.37);');
    expect(sdf).toContain('hyObtuseOn = step(0.5, fract(hyH1 * 9.31));'); // 两可域个体门
    expect(sdf).toContain('hyAp = mix(1.45 + 0.50 * fract(hyH1 * 5.29), 0.55 + 0.30 * fract(hyH1 * 7.41), hyObtuseOn);'); // 端形指数双带
    expect(sdf).toContain('hyLow = hyBwf + (1.0 - hyBwf) * smoothstep(0.0, hyPk, hyLvN);'); // 基部渐狭弓升
    expect(sdf).toContain('hyWidth = hyHwm * min(hyLow, hyUp);'); // min 双侧拼接（峰位 = 交点域）
    expect(sdf).toContain('/ 0.022 + 0.5'); // 坡宽 0.022（大卡 AA 口径）
    expect(sdf).toContain('hyLw = clamp(abs(hyS) / max(hyWidth, 0.0001), 0.0, 1.5);'); // 横向归一（缘齿色层消费）
    expect(sdf).not.toContain('hyVein'); // 零脉载波 absence（志书面缺位——肉质叶脉序不显）
    expect(sdf).not.toContain('hyGroove'); // 零中脉凹槽
    expect(sdf).not.toContain('hyNotch'); // 零心形缺口（基渐狭 vs hosta 心形内凹的基部二分——负曲率 absence）
  });

  it('**缘疏锯齿判定档位 = 色层弱载波 High only（非 alpha）**（双源「边缘有疏锯齿」FRPS ＝ margin sparsely serrate FOC + 叶宽 2-5.5cm 宽叶端消费距离档——近景 1-1.5m 齿 1-2mm ≈ 2-3px 弱可辨 ⇒ 色层位：叶 SDF 单变体三档同体保持 + 影 pass 亚像素稳定 + A2C 侵蚀不敏感——判定依据记档）：SDF 内零缘载波（hySerr 不在 SDF）+ High 色层载波在位（统计密度 Nt 5-9「疏」× 幅值 0.014 × 缘带 + 主体段门控）+ Mid/Low 随档去 + **族齿载波频率全列不进**（euonymus 34.56 / viburnum 53.41 / camellia 81.68 / 杜鹃 45.87 / hibiscus 42.73 / rosa 68.49 / micromalus 65.97 / mume 50.27）', () => {
    const frag = assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = leafSdfOf(frag);
    expect(sdf).not.toContain('hySerr'); // 缘齿不进 SDF（判定记档：色层位非 alpha 位）
    expect(sdf).not.toContain('cos('); // SDF 纯包络（载波全在色层）
    expect(frag).toContain('hyNt = 5.0 + 4.0 * fract(hyLh * 3.71);'); // 统计密度 5-9（「疏」工程谱）
    expect(frag).toContain('cos(hyLv * 6.28318 * hyNt)'); // 缘齿载波（沿叶长齿列）
    expect(frag).toContain('vec3(1.0 + hySerr * hySerrGate * 0.014)'); // 弱档幅值 0.014
    expect(frag).toContain('smoothstep(0.84, 0.94, hyLw) * smoothstep(0.12, 0.20, hyLv) * (1.0 - smoothstep(0.82, 0.93, hyLv))'); // 缘带 + 主体段门控（基渐狭段与端带无齿）
    for (const level of ['mid', 'low'] as const) {
      const levelFrag = assemble(track(createHylotelephiumCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(levelFrag).not.toContain('hySerr'); // 缘齿 High only
      expect(levelFrag).not.toContain('hyNt');
    }
    const foliage = assemble(track(createHylotelephiumCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).toContain('hySerrGate'); // foliage 叶域同源（High 载波在位）
    for (const carrier of ['34.56', '53.41', '81.68', '45.87', '42.73', '68.49', '65.97', '50.27']) {
      expect(frag).not.toContain(carrier); // 族齿载波不串种
    }
  });

  it('**JS 镜像形位**：**基部渐狭**（lv→0 宽/满宽 ∈ [0.35, 0.53]——attenuate 基端起弓；vs hosta 基肩 0.78 宽肩 / zeph 基端满宽的双向差分）+ **近等宽高原**（[pk, 1−ac] 中点宽 ≥ 0.985 满宽——oblong 平行侧边）+ **急尖-钝两可域 population**（~50% ∈ [0.35, 0.65]——对半工程谱记档）+ **端带中点二分**（钝 dome 卡 > 0.5 满宽 / 急尖卡 < 0.42 满宽——两态互斥带）+ 尖端收零（lv = 1 宽 < 1% 满宽）+ ±s 严格镜像 + 逐卡变奏（不同 hash 布局差 > 2%）+ 卡窗覆盖带 + 全域值有限', () => {
    let baseMin = 9;
    let baseMax = 0;
    let obtuseCount = 0;
    const N = 200;
    for (let i = 0; i < N; i++) {
      const r = fract(Math.sin(i * 12.9898) * 43758.5453);
      const L = hyLeafAlphaJS(r, 0.5, 3.001);
      // 基部渐狭（attenuate 主证）
      baseMin = Math.min(baseMin, L.width / L.hwm);
      baseMax = Math.max(baseMax, L.width / L.hwm);
      // 近等宽高原（[pk, 1−ac] 中点）
      const midLvN = (L.pk + (1 - L.ac)) / 2;
      const plateau = hyLeafAlphaJS(r, 0.5, 3.0 + midLvN * 2.95);
      expect(plateau.width / plateau.hwm).toBeGreaterThan(0.985); // 近等宽高原段恒满宽
      // 端带中点二分（dome ∥ 凸锥）
      const apexMid = hyLeafAlphaJS(r, 0.5, 3.0 + (1 - L.ac / 2) * 2.95);
      const apexRatio = apexMid.width / apexMid.hwm;
      if (L.obtuseOn === 1) {
        expect(apexRatio).toBeGreaterThan(0.5); // 钝 dome 圆端（ap < 1 凹向——zeph terete 同带）
        expect(apexRatio).toBeLessThan(0.75);
        obtuseCount++;
      } else {
        expect(apexRatio).toBeLessThan(0.42); // 急尖凸锥（ap > 1.45 凸加速）
        expect(apexRatio).toBeGreaterThan(0.2);
      }
      // 尖端收零
      const tip = hyLeafAlphaJS(r, 0.5, 5.95);
      expect(tip.width / tip.hwm).toBeLessThan(0.01);
    }
    expect(baseMin).toBeGreaterThan(0.35); // 基部渐狭（attenuate——基端 0.36-0.52 起弓）
    expect(baseMax).toBeLessThan(0.53);
    expect(obtuseCount / N).toBeGreaterThan(0.35); // 两可域对半工程谱（无频度直句记档）
    expect(obtuseCount / N).toBeLessThan(0.65);
    // ±s 严格镜像（对称零差）
    for (let i = 0; i < 500; i++) {
      const r = fract(Math.sin(i * 78.233) * 43758.5453);
      const u = fract(Math.sin(i * 12.9898) * 43758.5453);
      const v = 3.0 + fract(Math.sin(i * 39.425) * 43758.5453) * 2.95;
      expect(hyLeafAlphaJS(r, u, v).a).toBeCloseTo(hyLeafAlphaJS(r, 1 - u, v).a, 12);
    }
    // 逐卡变奏（不同 hash 布局差 > 2%）
    const rA = 0.13;
    const rB = 0.87;
    let diffSum = 0;
    let diffN = 0;
    for (let j = 0; j <= 40; j++) {
      for (let m = 0; m <= 60; m++) {
        const u = j / 40;
        const v = 3.0 + (m / 60) * 2.95;
        diffSum += Math.abs(hyLeafAlphaJS(rA, u, v).a - hyLeafAlphaJS(rB, u, v).a);
        diffN++;
      }
    }
    expect(diffSum / diffN).toBeGreaterThan(0.02);
    // 卡窗覆盖带 + 全 v 域（含安全带）值有限
    let filled = 0;
    let total = 0;
    for (let i = 0; i < 200; i++) {
      const r = fract(Math.sin(i * 12.9898) * 43758.5453);
      for (let m = 0; m <= 60; m++) {
        for (let j = 0; j <= 20; j++) {
          const u = j / 20;
          const v = 3.0 + (m / 60) * 2.95;
          total++;
          if (hyLeafAlphaJS(r, u, v).a > 0.5) filled++;
        }
      }
    }
    const coverage = filled / total;
    expect(coverage).toBeGreaterThan(0.66); // 满幅长圆叶覆盖下限（探针口径）
    expect(coverage).toBeLessThan(0.88);
    for (let m = 0; m <= 100; m++) {
      const L = hyLeafAlphaJS(0.37, 0.5, (m / 100) * 9.95);
      expect(Number.isFinite(L.a)).toBe(true);
      expect(L.a).toBeGreaterThanOrEqual(0);
      expect(L.a).toBeLessThanOrEqual(1);
    }
  }, 20000);

  it('叶色面：**蓝绿-灰绿蜡被第六绿 hue 钳绿轴禁黄绿外推**（冷端 (0.97, 1.00, 1.05) B 抬升 ↔ 暖端 (1.01, 1.01, 0.99) R−B ≤ +2%——族内最黄尾已归 hosta/iris 的收窄档）+ luma ±5% + 叶团 High only（×11.7 = 0.50m 锚等比换算 zeph 26.0/0.225）+ 丛内自遮蔽（丛冠基 0.058m/带宽 0.24——0.50m 锚等比占位）+ **roughness 0.42 蜡被肉质微泽**（「低强度 gloss 变体」弱档——hosta 0.40 与 zeph 0.43 之间）+ 花点域糙度 0.50 + **两面近同色 absence**（全 canopy 域零 gl_FrontFacing——肉质叶无两面色差直句 zeph terete 同判记档）+ 零叶团/缘齿 Mid/Low', () => {
    const highFrag = assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('vec3 hyHue = mix(vec3(0.97, 1.00, 1.05), vec3(1.01, 1.01, 0.99), hyHueT);'); // hue 钳绿轴（B 抬升灰绿域禁黄绿外推）
    expect(highFrag).toContain('float hyLuma = 0.94 + 0.10 * fract(hyLh * 7.113 + 0.19);'); // luma ±5%
    expect(highFrag).toContain('hyClumpR = facVnoise('); // 叶团 High only
    expect(highFrag).toContain('* 11.7 + vec2(73.3, 49.1)'); // 0.50m 锚等比波长
    expect(highFrag).toContain('(vTreePos.y - 0.058) / 0.24'); // 丛内自遮蔽（0.50m 锚等比占位）
    expect(highFrag).toContain('0.78 + 0.22 * hyShade'); // shade 地板 0.78
    expect(highFrag).toContain('roughnessFactor = 0.50;'); // 花点薄瓣微哑
    // 两面近同色 absence：全部 canopy 程序（两卡三档）零 gl_FrontFacing
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createHylotelephiumCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(count(frag, 'gl_FrontFacing')).toBe(0); // 两面近同色 + 统计卡无正背面语义——全域 absence
      }
    }
    const scapeFrag = assemble(track(createHylotelephiumScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(count(scapeFrag, 'gl_FrontFacing')).toBe(0);
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createHylotelephiumCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('hyClumpR = facVnoise'); // 叶团 Mid/Low 去
      expect(frag).not.toContain('hyNt'); // 缘齿 High only
    }
    const canopy = track(createHylotelephiumCanopyMaterial());
    expect((canopy as THREE.MeshStandardMaterial).roughness).toBe(0.42); // 蜡被肉质微泽（低强度 gloss 弱档）
  });
});

// ── 花点统计卡 SDF——第十五式（花点版序级统计卡首例）──────────────────────────────

describe('花点统计卡 SDF——花型谱系新式第十五式（cos5θ 五瓣星形 z⁵ 正确链 + 离生深谷 + 宽披针 pow + 蕾-开色层 + 紫药点层；统计表达零承诺）', () => {
  it('结构字面量：**z⁵ 正确链**（z→z²→z⁴→z⁵：z⁴ = (z²)²、Re(z⁵) = Re(z⁴·z) = z4.x·z.x − z4.y·z.y——素数幂两步平方式；**禁 Re(z⁴) 半链**〔四瓣错形——viburnum 修正参照链同判〕）+ cos5θ 显式界 clamp（|z|⁵ = (r²)^2.5 + 点心 0 除守卫）+ 星径 Rb 0.40-0.46（花径 1cm 真比例统计档）+ **谷底 Kf 0.07-0.12 离生深谷**（「花瓣 5 离生」）+ 宽披针 pow 0.75-1.15（apex acuminate 入瓣形——瓣尖达 = Rb 无独立短尖位）+ 紫药环域字面（内藏工程域 [0.16, 0.30] × pet³ 角锐化）+ 坡宽 0.03 + **零 Site 链零重建链**（hyFSite/hyFSpread absence——统计卡位点阵）', () => {
    const frag = assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const alpha = flowerAlphaOf(frag);
    expect(alpha).toContain('vec2 hyFZ2 = vec2(hyFZ.x * hyFZ.x - hyFZ.y * hyFZ.y, 2.0 * hyFZ.x * hyFZ.y); // z²');
    expect(alpha).toContain('vec2 hyFZ4 = vec2(hyFZ2.x * hyFZ2.x - hyFZ2.y * hyFZ2.y, 2.0 * hyFZ2.x * hyFZ2.y); // z⁴ = (z²)²');
    expect(alpha).toContain('float hyFRe5 = hyFZ4.x * hyFZ.x - hyFZ4.y * hyFZ.y;'); // Re(z⁵) = Re(z⁴·z)——正确链终点（瓣数 5）
    expect(alpha).toContain('clamp(hyFRe5 / pow(hyFR2, 2.5), -1.0, 1.0)'); // cos5θ 显式界
    expect(alpha).toContain('hyFRb = 0.40 + 0.06 * fract(hyH1 * 6.11);'); // 星径（花径 1cm 统计档）
    expect(alpha).toContain('hyFKf = 0.07 + 0.05 * fract(hyH1 * 8.53);'); // 离生深谷
    expect(alpha).toContain('hyFPw = 0.75 + 0.40 * fract(hyH1 * 3.67);'); // 宽披针 pow 档
    expect(alpha).toContain(`smoothstep(${fmtT(HYLOTELEPHIUM_ANTHER_RING_IN)}, ${fmtT(HYLOTELEPHIUM_ANTHER_RING_IN + 0.06)}, hyFRr)`);
    expect(alpha).toContain(`(1.0 - smoothstep(${fmtT(HYLOTELEPHIUM_ANTHER_RING_OUT - 0.05)}, ${fmtT(HYLOTELEPHIUM_ANTHER_RING_OUT)}, hyFRr))`);
    expect(alpha).toContain('pow(hyFPet, 3.0)'); // 五峰角锐化
    expect(alpha).toContain('/ 0.03 + 0.5'); // 坡宽 0.03（朵缘级）
    expect(frag).not.toContain('hyFSite'); // 单朵卡心锚定修整类不适用（统计卡）
    expect(frag).not.toContain('hyFSpread'); // 方案 A 重建 absence
    expect(frag).not.toContain('4093.7'); // s_c 散列 absence
  });

  it('**JS 镜像形位**：**五瓣分离段**（r = 0.5·Rb 环带 filled 角段恰 5 段——花瓣离生读向）+ **离生谷底**（min 径向/Rb ∈ [0.065, 0.125]——瓣间近裂至心）+ **瓣尖达 = Rb**（max 径向/Rb ≈ 1.0——apex acuminate 入瓣形）+ **蕾-开人口**（population ∈ [0.24, 0.36]——budFraction 0.30 organ 单源）+ **紫药五峰**（r/Rb = 0.23 环带 pet³ 锐化恰 5 峰——雄蕊 10 内藏 5 峰统计简化）+ 双谱 var ∈ [0,1] + 全窗值有限 + 卡窗覆盖带（**±s 镜像不适用记档**——逐点旋转 hash 刻意破轴对称：星形姿态逐点互异）', () => {
    // 谷底 + 瓣尖达 + 蕾-开人口 + 双谱
    let valleyMin = 9;
    let valleyMax = 0;
    let reachMax = 0;
    let budCount = 0;
    const N = 400;
    for (let i = 0; i < N; i++) {
      const r = fract(Math.sin(i * 91.7) * 43758.5453);
      const F0 = hyFlowerCoreJS(r, 0.5, FLOWER_V_CENTER); // 卡 uv 中心 = 点位
      expect(F0.vari).toBeGreaterThanOrEqual(0);
      expect(F0.vari).toBeLessThanOrEqual(1);
      expect(F0.kf).toBeGreaterThanOrEqual(0.0699); // 谷底域 [0.07, 0.12]
      expect(F0.kf).toBeLessThanOrEqual(0.1201);
      if (F0.budOn === 1) budCount++;
      let vmin = 9;
      let rmax = 0;
      for (let k = 0; k < 360; k++) {
        const ang = (k / 360) * 6.28318;
        const s = 0.5 + Math.cos(ang) * 0.05;
        const t = FLOWER_V_CENTER + Math.sin(ang) * 0.05 / FLOWER_INV_SPAN_GLSL;
        const F = hyFlowerCoreJS(r, s, t);
        vmin = Math.min(vmin, F.rad / F.rb);
        rmax = Math.max(rmax, F.rad / F.rb);
      }
      valleyMin = Math.min(valleyMin, vmin);
      valleyMax = Math.max(valleyMax, vmin);
      reachMax = Math.max(reachMax, rmax);
    }
    expect(valleyMin).toBeGreaterThan(0.065); // 离生谷底（深谷带）
    expect(valleyMax).toBeLessThan(0.125);
    expect(reachMax).toBeGreaterThan(0.995); // 瓣尖达 = Rb（apex acuminate 入瓣形）
    expect(reachMax).toBeLessThanOrEqual(1.0001);
    expect(budCount / N).toBeGreaterThan(0.24); // 蕾-开人口 ≈ 30%（budFraction 单源）
    expect(budCount / N).toBeLessThan(0.36);
    // 五瓣分离段 + 紫药五峰（固定点逐项；回绕安全段计数）
    for (const r of [0.37, 1.234, 2.71, 3.95, 4.618]) {
      const F0 = hyFlowerCoreJS(r, 0.5, FLOWER_V_CENTER);
      const rProbe = 0.5 * F0.rb; // 中瓣带半径（谷底 Kf·Rb < r < 瓣尖——分离可辨）
      const K = 720;
      const ring: boolean[] = [];
      for (let k = 0; k < K; k++) {
        const ang = (k / K) * 6.28318;
        const s = 0.5 + Math.cos(ang) * rProbe;
        const t = FLOWER_V_CENTER + Math.sin(ang) * rProbe / FLOWER_INV_SPAN_GLSL;
        ring.push(hyFlowerCoreJS(r, s, t).alpha > 0.5);
      }
      let segs = 0; // 环形上升沿计数（回绕段不重复计）
      for (let k = 0; k < K; k++) {
        if (ring[k] && !ring[(k + K - 1) % K]) segs++;
      }
      expect(segs).toBe(5); // 离生五瓣——五分离段（星形读向）
      // 紫药五峰（r/Rb = 0.23 环带 pet³ 锐化——雄蕊 10 内藏 5 峰统计简化）
      let peaks = 0;
      for (let k = 0; k < 720; k++) {
        const angPrev = ((k - 1) / 720) * 6.28318;
        const ang = (k / 720) * 6.28318;
        const angNext = ((k + 1) / 720) * 6.28318;
        const mk = (a: number): number => hyFlowerCoreJS(r, 0.5 + Math.cos(a) * 0.23 * F0.rb, FLOWER_V_CENTER + Math.sin(a) * 0.23 * F0.rb / FLOWER_INV_SPAN_GLSL).anth;
        if (mk(ang) > mk(angPrev) && mk(ang) >= mk(angNext) && mk(ang) > 0.3) peaks++;
      }
      expect(peaks).toBe(5); // 五峰药环（pet³ 角锐化）
    }
    // ±s 镜像不适用记档：逐点旋转 hash（hyFRot）刻意破轴对称——星形姿态逐点互异（叶 SDF 的 |s| 对称在花点域不成立，vs 叶镜像测试）
    // 卡窗覆盖带 + 全窗有限
    let covered = 0;
    let total = 0;
    for (let i = 0; i < 120; i++) {
      const r = fract(Math.sin(i * 12.9898) * 43758.5453);
      for (let j = 0; j < 30; j++) {
        for (let k = 0; k < 30; k++) {
          const u = j / 29;
          const v = 7.0 + (2.95 * k) / 29;
          const F = hyFlowerCoreJS(r, u, v);
          total++;
          expect(Number.isFinite(F.alpha)).toBe(true);
          if (F.alpha >= 0.5) covered++;
        }
      }
    }
    const coverage = covered / total;
    expect(coverage).toBeGreaterThan(0.15); // 五瓣星形覆盖带（宽披针瓣 + 深谷）
    expect(coverage).toBeLessThan(0.34);
  }, 20000);

  it('花点域 SIMPLE 降档（Mid/Low：z⁵ 链/药环随档去——**盘级剪影** Rb·0.88 + **盘级紫心** r/Rb < 0.18 + 双谱位统计保留 + fh 透传〔蕾-开 tint 项保留〕）+ 深度三档同体取用 + **色层三档同体**（蕾-开 tint/紫药混色 Mid/Low 同式——远读统计身份主承载）', () => {
    const midFrag = assemble(track(createHylotelephiumCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    const simple = flowerAlphaOf(midFrag);
    expect(simple).toContain('hyDiscR = hyFRb * 0.88;'); // 盘级 alpha
    expect(simple).toContain('hyFAnth = 1.0 - smoothstep(0.12, 0.18, hyFD / max(hyFRb, 0.0001));'); // 盘级紫心
    expect(simple).not.toContain('hyFZ4'); // z⁵ 链随档去
    expect(simple).toContain('hyFVar = clamp(0.35'); // 双谱位统计保留
    expect(simple).toContain('hyFh = hyH1;'); // hash 透传（蕾-开门消费）
    const highFrag = assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(flowerAlphaOf(highFrag)).toContain('hyFZ4'); // High z⁵ 链在位
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createHylotelephiumCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(flowerAlphaOf(depthFrag)).toBe(simple); // 深度恒 SIMPLE 三档同体
    }
    // 色层三档同体（蕾-开 tint + 紫药混色 Mid/Low 同锚同式）
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createHylotelephiumCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain(v3T(HYLOTELEPHIUM_FLOWER_PINK_COLOR));
      expect(frag).toContain('hyBudOn = step(vLeafRand, 0.3);'); // 蕾-开门保留（raw aLeafRand 直读——3a budPointCards 人口账同式）
      expect(frag).toContain(`mix(hyFCol, ${v3T(HYLOTELEPHIUM_ANTHER_PURPLE_COLOR)}, hyFAnth * 0.35)`); // 紫药混色保留
    }
  });
});

// ── 蕾-开双色梯度色层与紫药点层 ────────────────────────────────────────────────

describe('蕾-开双色梯度色层（蕾深花浅照片端 Inferred——budFraction 0.30 posHash 门 × budTintStrength 0.30 × 两锚派生乘性 tint；非全序翻色）+ 紫药点层（antherPurpleStrength 0.35）', () => {
  it('**乘子两锚派生**（budTint/flowerPink 线性域逐通道比——零新 hex）+ 方向断言（**全通道 < 1 深端收暗**〔蕾微紫晕深 budTint 三通道均低于盛放端——乘性收暗非增亮〕+ b 通道相对最高〔微紫晕 B−G = +22 紫晕结构〕）+ 强度 = budTintStrength 0.30 单源 + **上限 ~0.30 非全序翻色**（0.30 × 变奏 1.0）', () => {
    const [mr, mg, mb] = HYLOTELEPHIUM_BUD_TINT_MULTIPLIER;
    const pink = new THREE.Color(HYLOTELEPHIUM_FLOWER_PINK_COLOR);
    const bud = new THREE.Color(HYLOTELEPHIUM_BUD_TINT_COLOR);
    expect(mr).toBeCloseTo(bud.r / pink.r, 10); // 两锚派生恒等
    expect(mg).toBeCloseTo(bud.g / pink.g, 10);
    expect(mb).toBeCloseTo(bud.b / pink.b, 10);
    expect(mr).toBeLessThan(1); // 深端收暗（蕾深花浅——非增亮非翻色）
    expect(mg).toBeLessThan(1);
    expect(mb).toBeLessThan(1);
    expect(mb).toBeGreaterThan(mg); // 微紫晕（B 通道相对最高——紫晕结构）
    expect(HYLOTELEPHIUM_BUD_TINT_STRENGTH).toBeCloseTo(0.3, 10); // organ 组单源
    const maxTint = 0.3 * 1.0; // 强度 × 变奏上界（0.8 + 0.2 = 1.0）
    expect(maxTint).toBeLessThan(0.34); // 非全序翻色上限锁
  });

  it('High 色层结构字面：蕾-开人口门 step(fract(hyFh·5.31), 0.3)〔budFraction organ 单源——色层路由非几何二态〕+ 冷粉主调双谱 + 乘性 tint（budTintStrength 单源 × 逐点变异）+ 紫药混色（antherPurpleStrength 单源）；Mid/Low 同式保留（统计身份）；foliage 零花色面', () => {
    const highFrag = assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('hyBudOn = step(vLeafRand, 0.3);'); // 蕾-开人口门（**raw aLeafRand 直读**——organ 单源字面 0.3；3a budPointCards 人口账同式对账〔card.rand < budFraction ⇒ 蕾相〕）
    expect(highFrag).toContain(`vec3 hyFCol = ${v3T(HYLOTELEPHIUM_FLOWER_PINK_COLOR)} * (0.90 + 0.14 * hyFVar);`); // 冷粉主调 + 双谱
    const budTint = `vec3(${fmtT(HYLOTELEPHIUM_BUD_TINT_MULTIPLIER[0])}, ${fmtT(HYLOTELEPHIUM_BUD_TINT_MULTIPLIER[1])}, ${fmtT(HYLOTELEPHIUM_BUD_TINT_MULTIPLIER[2])})`;
    expect(highFrag).toContain(`mix(vec3(1.0), ${budTint}, hyBudOn * 0.3 * (0.8 + 0.2 * fract(hyFh * 8.913)))`); // 蕾相乘性 tint（强度单源 × 逐点变异）
    expect(highFrag).toContain(`hyFCol = mix(hyFCol, ${v3T(HYLOTELEPHIUM_ANTHER_PURPLE_COLOR)}, hyFAnth * 0.35);`); // 紫药点层（强度单源）
    const foliage = assemble(track(createHylotelephiumCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).not.toContain('hyBudOn'); // foliage 零蕾-开面
    expect(foliage).not.toContain(v3T(HYLOTELEPHIUM_FLOWER_PINK_COLOR));
    expect(foliage).not.toContain(v3T(HYLOTELEPHIUM_BUD_TINT_COLOR));
    expect(foliage).not.toContain(v3T(HYLOTELEPHIUM_ANTHER_PURPLE_COLOR));
  });
});

// ── 冷粉白端短波吸收修适用（D30 校准轮——活体证伪 Step 3b「不适用」预判）──────

describe('冷粉白端短波吸收修适用记档（D30 校准轮——弱染色近白端（白 + 冷粉等低饱和 albedo）适用面：冷粉 spread 13 对 day IBL 蓝谱不免疫，@M3 活体实测花序带 r−g −30~−42 翻冷侧淡蓝紫白〔gardenia 白花冷白缺陷的粉端同构〕；iris/hem 饱和色免疫不迁移——gardenia→hosta→zeph→本例冷粉第四消费者〔herb 第三强制消费·非白花首例〕）', () => {
  it('default 三档 warm 层存在：`<lights_fragment_end>` 后间接光 vec3(1.8, 0.7, 0.16) 频率单调衰减（indirectDiffuse 主账 + indirectSpecular 镜面同罩——恰两处）+ 罩 hyFWarmM = (1.0 - hyBudOn) * (1.0 - hyFAnth)（**花点域分支内赋值——域门花点域 only**；蕾相·紫药绕过〔gardenia 色锚绕过法——budTint 深端 r−g +40 已饱和暖向 / antherPurple b−g +60 暗紫 b 强衰减偏暖紫〕）+ 直射零触碰 + foliage/scape/深度零 warm 块（absence——叶域罩恒 0 零声明 / 纯色路）+ 键尾 +dither+fat+warm + GLSL 注释锚定', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createHylotelephiumCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, reflectedLight.indirectDiffuse * vec3(1.8, 0.7, 0.16), hyFWarmM);'); // 间接漫射主账（herb 第三强制消费——冷粉第四消费者）
      expect(frag).toContain('reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, reflectedLight.indirectSpecular * vec3(1.8, 0.7, 0.16), hyFWarmM);'); // 镜面同罩（薄瓣天空镜反不读冷蓝）
      expect(count(frag, 'vec3(1.8, 0.7, 0.16)')).toBe(2); // 漫射 + 镜面恰两处（无第三处漂移）
      expect(frag).toContain('hyFWarmM = (1.0 - hyBudOn) * (1.0 - hyFAnth);'); // 罩式（gardenia 色锚绕过法）：盛放冷粉全罩 × 蕾相/紫药绕过
      expect(frag.indexOf('hyFWarmM = (1.0 - hyBudOn)')).toBeGreaterThan(0);
      expect(frag.indexOf('hyFWarmM = (1.0 - hyBudOn)')).toBeLessThan(frag.indexOf('reflectedLight.indirectDiffuse = mix(')); // 罩在花域头（map 段）赋值 / lights 段消费（跨 include 链）
      // 域门：罩赋值在花点域分支内（v ≥ 7.0 花点域 only——茎生叶/茎管域不进分支恒 0；首个域分支 = map 段 body 的 if}
      const gateIdx = frag.indexOf('if (vUv.y >= 7.0) {');
      const branchEnd = frag.indexOf('} else {', gateIdx);
      expect(frag.substring(gateIdx, branchEnd)).toContain('hyFWarmM = (1.0 - hyBudOn) * (1.0 - hyFAnth);'); // 罩赋值 ⊆ 花点域分支（域门花点域 only——茎生叶/茎管域零影响）
      expect(frag).not.toContain('.directDiffuse * vec3(1.8, 0.7, 0.16)'); // 直射零触碰（ramp 向量不乘直射漫射通道——带点全通道名防 indirect 后缀子串误配）
      expect(frag).not.toContain('.directSpecular * vec3(1.8, 0.7, 0.16)'); // 直射镜面同判（直射零触碰判据沿 014.10R）
    }
    const defaultFrag = assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(defaultFrag).toContain('冷粉白端短波吸收修（014.10R warm 同款）适用记档（D30 校准轮）'); // GLSL 注释锚定（适用记档锚——修正 Step 3b「不适用」预判）
    // foliage / scape 零 warm（absence——叶域罩恒 0 零声明零消费 / 茎管不经此路）
    for (const material of [
      track(createHylotelephiumCanopyMaterial('high', 'foliage')),
      track(createHylotelephiumCanopyMaterial('mid', 'foliage')),
      track(createHylotelephiumCanopyMaterial('low', 'foliage')),
      track(createHylotelephiumScapeMaterial()),
    ]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('vec3(1.8, 0.7, 0.16)'); // warm 衰减向量 absence
      expect(frag).not.toContain('hyFWarmM'); // 罩零声明（foliage 零花点域痕迹）
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createHylotelephiumCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(depthFrag).not.toContain('vec3(1.8, 0.7, 0.16)'); // 深度纯色路零涉（SDF alpha 不变——warm 段不进深度路径）
      expect(depthFrag).not.toContain('hyFWarmM'); // 深度链零改动（共享 SDF 字符串无 warm 副作用）
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const key = (track(createHylotelephiumCanopyMaterial(level)).customProgramCacheKey as () => string)();
      expect(key.endsWith('+dither+fat+warm')).toBe(true); // warm 层键追加（D30——fade + fat + warm 三层 hook 键叠加）
    }
  });
});

// ── 色锚单源 ───────────────────────────────────────────────────────────────────

describe('色锚单源（冻结接口——HYLOTELEPHIUM_PRESET_COLOR_ANCHORS **profile 单源** hylotelephiumShapeProfile〔7 键冻结表——材质侧五消费键 + crown 双键 3c 消费面〕；叶/茎/冷粉花点三器官色 + 蕾晕/紫药两色层）', () => {
  it('常量 ↔ ANCHORS 表双源恒等（DAG 契约锁——单侧改值即红）+ 冻结字面（叶蓝绿蜡被 0x7fa38d / 茎绿 0x6a9a64 / 冷粉 0xe9dce4 / 蕾晕 0xcaa2b8 / 紫药 0x744a86）+ 轴值断言（叶 **R−B = −14 族内首个 B 通道抬升第六绿** + G−R = 36 低饱和 + luma ≈150 / 茎 R−B = +6 鲜绿〔vs 叶 −14 器官对比〕/ 冷粉 **R−G = +13 ∧ B−G = +8 双高**〔净粉轴信号窗候选第五型读向锚〕+ luma ≈224 近白端 / 蕾晕 B−G = +22 紫晕 / 紫药 B−G = +60 紫端主导）', () => {
    expect(HYLOTELEPHIUM_LEAF_CARD_COLOR).toBe(HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.leaf);
    expect(HYLOTELEPHIUM_STEM_COLOR).toBe(HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.stem);
    expect(HYLOTELEPHIUM_FLOWER_PINK_COLOR).toBe(HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.flowerPink);
    expect(HYLOTELEPHIUM_BUD_TINT_COLOR).toBe(HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.budTint);
    expect(HYLOTELEPHIUM_ANTHER_PURPLE_COLOR).toBe(HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.antherPurple);
    expect(HYLOTELEPHIUM_LEAF_CARD_COLOR).toBe(0x7fa38d);
    expect(HYLOTELEPHIUM_STEM_COLOR).toBe(0x6a9a64);
    expect(HYLOTELEPHIUM_FLOWER_PINK_COLOR).toBe(0xe9dce4);
    expect(HYLOTELEPHIUM_BUD_TINT_COLOR).toBe(0xcaa2b8);
    expect(HYLOTELEPHIUM_ANTHER_PURPLE_COLOR).toBe(0x744a86);
    // 轴值断言（hex 域）
    const leafR = (HYLOTELEPHIUM_LEAF_CARD_COLOR >> 16) & 0xff;
    const leafG = (HYLOTELEPHIUM_LEAF_CARD_COLOR >> 8) & 0xff;
    const leafB = HYLOTELEPHIUM_LEAF_CARD_COLOR & 0xff;
    expect(leafR - leafB).toBe(-14); // R−B = −14——族内首个 B 通道抬升叶绿端·第六绿（灰绿蜡被）
    expect(leafG - leafR).toBe(36); // G−R = 36 低饱和灰绿
    expect(Math.round(0.299 * leafR + 0.587 * leafG + 0.114 * leafB)).toBeGreaterThan(140); // luma ≈150 中亮
    const stemR = (HYLOTELEPHIUM_STEM_COLOR >> 16) & 0xff;
    const stemG = (HYLOTELEPHIUM_STEM_COLOR >> 8) & 0xff;
    const stemB = HYLOTELEPHIUM_STEM_COLOR & 0xff;
    expect(stemR - stemB).toBe(6); // R−B = +6 中性鲜绿（vs 叶 −14 的器官对比）
    expect(stemG - stemR).toBe(48);
    const pinkR = (HYLOTELEPHIUM_FLOWER_PINK_COLOR >> 16) & 0xff;
    const pinkG = (HYLOTELEPHIUM_FLOWER_PINK_COLOR >> 8) & 0xff;
    const pinkB = HYLOTELEPHIUM_FLOWER_PINK_COLOR & 0xff;
    expect(pinkR - pinkG).toBe(13); // R−G = +13 ∧ B−G = +8 双高——净粉轴信号窗候选第五型读向锚
    expect(pinkB - pinkG).toBe(8);
    expect(pinkR).toBeGreaterThan(225); // 近白端（luma ≈224）
    expect(pinkG).toBeGreaterThan(210);
    const budG = (HYLOTELEPHIUM_BUD_TINT_COLOR >> 8) & 0xff;
    const budB = HYLOTELEPHIUM_BUD_TINT_COLOR & 0xff;
    expect(budB - budG).toBe(22); // B−G = +22 微紫晕结构
    const anthG = (HYLOTELEPHIUM_ANTHER_PURPLE_COLOR >> 8) & 0xff;
    const anthB = HYLOTELEPHIUM_ANTHER_PURPLE_COLOR & 0xff;
    expect(anthB - anthG).toBe(60); // B−G = +60 紫端主导（花心暗紫）
  });

  it('GLSL 线性字面 ↔ 锚逐位对应（**绝对赋值 ⊆ ANCHORS 表——禁手写十六进制**：茎生叶/茎管基色 + 花点域冷粉/蕾晕乘子/紫药全在位）+ **foliage 零花色锚**（花点域分支不编译——测试锁）+ **crownBlossom/crownFoliage 零 GLSL 消费**（3c 冠色行消费面——材质/冠色分面纪律）+ 构造色（canopy default=冷粉身份锚 / foliage=叶蓝绿 / scape=茎绿）', () => {
    const highDefault = assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    for (const literal of [
      v3T(HYLOTELEPHIUM_LEAF_CARD_COLOR),
      v3T(HYLOTELEPHIUM_FLOWER_PINK_COLOR),
      v3T(HYLOTELEPHIUM_ANTHER_PURPLE_COLOR),
    ]) {
      expect(highDefault).toContain(literal);
    }
    // 基色绝对赋值 ⊆ ANCHORS（绝对赋值逐位 = 锚字面）
    expect(highDefault).toContain(`diffuseColor.rgb = ${v3T(HYLOTELEPHIUM_LEAF_CARD_COLOR)};`); // 茎生叶
    const midFrag = assemble(track(createHylotelephiumCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).toContain(v3T(HYLOTELEPHIUM_FLOWER_PINK_COLOR)); // Mid/Low SIMPLE 花色同锚
    // foliage 零花色锚
    const foliage = assemble(track(createHylotelephiumCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    for (const absenceLiteral of [
      v3T(HYLOTELEPHIUM_FLOWER_PINK_COLOR),
      v3T(HYLOTELEPHIUM_BUD_TINT_COLOR),
      v3T(HYLOTELEPHIUM_ANTHER_PURPLE_COLOR),
    ]) {
      expect(foliage).not.toContain(absenceLiteral);
    }
    expect(foliage).toContain(v3T(HYLOTELEPHIUM_LEAF_CARD_COLOR)); // 叶绿两卡同源
    // 茎管材质 = 茎绿锚单色
    const scapeFrag = assemble(track(createHylotelephiumScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scapeFrag).toContain(`diffuseColor.rgb = ${v3T(HYLOTELEPHIUM_STEM_COLOR)};`);
    // crown 双键零 GLSL 消费（全部材质）
    for (const frag of [highDefault, foliage, scapeFrag]) {
      expect(frag).not.toContain(v3T(HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.crownBlossom));
      expect(frag).not.toContain(v3T(HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.crownFoliage));
    }
    // 构造色（记账位——GLSL 域内绝对赋值）
    expect(propsOf(track(createHylotelephiumCanopyMaterial())).color).toBe(HYLOTELEPHIUM_FLOWER_PINK_COLOR);
    expect(propsOf(track(createHylotelephiumCanopyMaterial('high', 'foliage'))).color).toBe(HYLOTELEPHIUM_LEAF_CARD_COLOR);
    expect(propsOf(track(createHylotelephiumScapeMaterial())).color).toBe(HYLOTELEPHIUM_STEM_COLOR);
  });
});

// ── 茎管材质（皮语言组不设——葶广义化承体）──────────────────────────────────────

describe('茎管材质——皮语言组不设的材质侧落位（葶广义化承体：茎 = 承体本体；器官账目判定：草本无皮——iris/hem/oph/hosta/zeph 同判第六例；**scapeClosesAtAlt 例外行：两卡恒在 foliage 恒消费**）', () => {
  it('茎绿光滑单色（粗壮肉质光滑绿茎——光滑无毛无棱）+ **无枝龄门控 absence**（当季单轴无老化段——vs nerium 枝龄两段式差分）+ 零皮孔/沟脊/毛被（光滑 + Ø 6-14mm cm 级粗茎近景光滑端——零叶 SDF 零枝干语言）+ 平滑微变 ±4%（High/Mid）+ 基部微暗 High only（0.05-0.22m 近丛带 ×0.90 低调弱档——0.50m 锚等比）+ Low 色调均值化零噪声采样 + roughness 0.50 肉质茎微泽（vs 先例草茎 0.55——肉质多汁茎面光泽差）', () => {
    const scape = track(createHylotelephiumScapeMaterial());
    expect((scape as THREE.MeshStandardMaterial).roughness).toBe(0.5); // 肉质茎微泽
    const highFrag = assemble(scape, THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('hyTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(91.7, 35.3));'); // 平滑微变
    expect(highFrag).toContain('vec3 hyStemMul = vec3(0.96 + 0.08 * hyTone);'); // ±4%
    expect(highFrag).toContain('smoothstep(0.05, 0.22, vTreePos.y)'); // 基部微暗 High only（0.50m 锚等比）
    expect(highFrag).not.toMatch(/smoothstep\(\s*6\.\d+,\s*6\.\d+,\s*vUv\.y\)/); // 无枝龄门控（nerium 两段式 absence）
    expect(highFrag).not.toContain('hyLeafAlpha'); // 零叶 SDF（茎管实心非卡）
    expect(highFrag).not.toContain('hyLh');
    const midFrag = assemble(track(createHylotelephiumScapeMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).not.toContain('smoothstep(0.05, 0.22'); // Mid 去基部微暗
    const lowFrag = assemble(track(createHylotelephiumScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(lowFrag).not.toContain('hyTone = facVnoise('); // Low 零噪声采样调用（色调均值化——库定义在但零调用位）
    expect(lowFrag).toContain('diffuseColor.rgb *= vec3(1.0);');
  });

  it('**茎管透射 0.20 低透——茎生体变体首例 scape 材质透射注入**（茎即体量的可见粗壮肉质茎：厚壁圆柱截面光程长于叶面 ⇒ 0.20 < 叶 0.22；先例葶管零透射〔花器承体细管亚像素〕的对位差分记档；uv 域变奏——管组 aLeafRand 恒 0 契约不用 attribute 相位）：High/Mid 注入 + NUM_DIR_LIGHTS 守卫 + Low 去透光', () => {
    for (const level of ['high', 'mid'] as const) {
      const frag = assemble(track(createHylotelephiumScapeMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('#if NUM_DIR_LIGHTS > 0'); // 守卫
      expect(frag).toContain('hyTransVar = 0.55 + 0.45 * fract(vUv.y * 3.17 + 0.41);'); // uv 域变奏（aLeafRand 恒 0 不用）
      expect(frag).toContain('hyTransVar * 0.20;'); // 茎管低透 0.20
    }
    const lowFrag = assemble(track(createHylotelephiumScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(lowFrag).not.toContain('hyTransVar'); // Low 去透光
  });
});

// ── 双卡 preset 路由 ───────────────────────────────────────────────────────────

describe('双卡 preset 路由（default 盛花两卡域全配方 / foliage 纯茎叶营养丛态——观花子域卡序反转惯例跨族第十三例·herb 第五例；**茎管两卡恒渲——scapeClosesAtAlt 例外行**；**落叶宿根——foliage 卡非全年有效**；缺省与未知 id 回退 default；值域校验归 Renderer resolvePoolKey 单一 choke point）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；两卡键互异；茎管无 preset 参（茎管 = 株型骨架两卡恒渲——几何级分源归 3a）；深度不随 preset 分叉（两卡共享深度链）", () => {
    const implicit = track(createHylotelephiumCanopyMaterial());
    const explicitDefault = track(createHylotelephiumCanopyMaterial('high', 'default'));
    const unknown = track(createHylotelephiumCanopyMaterial('high', 'exotic-cultivar'));
    const foliage = track(createHylotelephiumCanopyMaterial('high', 'foliage'));
    const keyOf = (m: THREE.Material): string => (m.customProgramCacheKey as () => string)();
    expect(keyOf(implicit)).toBe(keyOf(explicitDefault));
    expect(keyOf(implicit)).toBe(keyOf(unknown)); // 未知 id 回退 default（'Autumn Joy' 等品种谱 + 近缘紫红端域外防混入的材质侧兜底）
    expect(keyOf(implicit)).not.toBe(keyOf(foliage));
    const shaderOf = (m: THREE.Material) => assemble(m, THREE.ShaderLib.physical);
    expect(shaderOf(implicit).fragmentShader).toBe(shaderOf(explicitDefault).fragmentShader);
    expect(shaderOf(implicit).fragmentShader).toBe(shaderOf(unknown).fragmentShader);
    expect(shaderOf(implicit).fragmentShader).not.toBe(shaderOf(foliage).fragmentShader);
    expect(shaderOf(implicit).vertexShader).toBe(shaderOf(foliage).vertexShader); // 零重建链——顶点风动同构（vs zeph vCardNrm 差异的 absence 端）
    // 茎管/深度不随 preset（无 preset 参）
    expect(String(createHylotelephiumScapeMaterial)).not.toContain('preset');
    expect(String(createHylotelephiumCanopyDepthMaterial)).not.toContain('preset');
  });

  it('两卡 body 语义头注在位（路由可读性）+ foliage 茎生叶域 GLSL 与 default 逐字同源（叶色两卡同源冻结——叶域指示串比对）+ foliage 头注含茎管保留例外行（scapeClosesAtAlt）', () => {
    const defaultFrag = assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const foliageFrag = assemble(track(createHylotelephiumCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(defaultFrag).toContain('// hylotelephium:canopy ——');
    expect(foliageFrag).toContain('// hylotelephium:canopy:foliage ——');
    expect(foliageFrag).toContain('茎管保留 = scape 材质恒在'); // 例外行头注
    for (const leafMarker of [
      '// hylotelephium:leaf ——',
      'float hyHueT = 0.5 + (fract(hyLh * 5.317 + 0.37) - 0.5);',
      '(vTreePos.y - 0.058) / 0.24',
    ]) {
      expect(defaultFrag).toContain(leafMarker);
      expect(foliageFrag).toContain(leafMarker); // 叶域逐字同源指示串
    }
  });
});

// ── 分档实装 ───────────────────────────────────────────────────────────────────

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    for (const make of [createHylotelephiumCanopyMaterial, createHylotelephiumScapeMaterial, createHylotelephiumCanopyDepthMaterial]) {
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

  it('分档缓存键：canopy 6 键（level × preset = 3 × 2）+ scape 3 + depth 3 = **12 键互异**（配方变即键变——分档/分卡间不共享 program）+ 键位后缀链（canopy default 三档 +dither+fat+warm / foliage 三档 +dither / scape +dither / depth 裸——fade + fat + warm 三层 hook 的键叠加〔warm = D30 校准轮〕）', () => {
    const keys = new Set<string>();
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        keys.add((track(createHylotelephiumCanopyMaterial(level, preset)).customProgramCacheKey as () => string)());
      }
      keys.add((track(createHylotelephiumScapeMaterial(level)).customProgramCacheKey as () => string)());
      keys.add((track(createHylotelephiumCanopyDepthMaterial(level)).customProgramCacheKey as () => string)());
    }
    expect(keys.size).toBe(12);
    for (const key of keys) expect(key).toContain('hylotelephium:'); // 前缀不与先例混缓存
    for (const level of ['high', 'mid', 'low'] as const) {
      expect((track(createHylotelephiumCanopyMaterial(level)).customProgramCacheKey as () => string)()).toMatch(/hylotelephium:canopy[^+]*\+dither\+fat\+warm$/); // default：fade + fat + warm 三层
      expect((track(createHylotelephiumCanopyMaterial(level, 'foliage')).customProgramCacheKey as () => string)()).toMatch(/\+dither$/); // foliage：fade 一层（无 +fat/+warm）
      expect((track(createHylotelephiumScapeMaterial(level)).customProgramCacheKey as () => string)()).toContain('+dither'); // 茎管 fade
      expect((track(createHylotelephiumCanopyDepthMaterial(level)).customProgramCacheKey as () => string)()).not.toContain('+dither'); // 深度不注入 fade（T021.3 深度一律不注入）
    }
  });

  it('canopy Mid/Low 档差（花点域 SIMPLE + 叶团/缘齿随档去〔透射 High/Mid 保留〕+ Low 去透射）+ 域分支全档在位（材质键控兜底）+ uTime 桥接三档两卡不缺位 + 深度分档：单一叶 SDF 三档同体 + 花点 SIMPLE 三档同体 + 守卫三档在位', () => {
    for (const level of ['mid', 'low'] as const) {
      const defaultFrag = assemble(track(createHylotelephiumCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(defaultFrag).toContain('if (vUv.y >= 7.0) {'); // 域分支全档在位（default——材质键控兜底）
      expect(defaultFrag).toContain('hyDiscR'); // 花点域 SIMPLE 盘级
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createHylotelephiumCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).not.toContain('hyClumpR = facVnoise'); // 叶团 Mid/Low 去
        expect(frag).not.toContain('hyNt'); // 缘齿 High only
      }
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const material = track(createHylotelephiumCanopyMaterial(level, preset));
        expect(materialUniformsOf(material).uTime).toBeDefined(); // uTime 桥接不缺位
      }
      const depthFrag = assemble(track(createHylotelephiumCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(depthFrag).toContain('step(0.0001, hyRand)'); // 实心守卫三档在位
      expect(depthFrag).toContain('hyDiscR'); // SIMPLE 盘级三档同体
    }
  });
});

// ── program 键纪律与工厂所有权 ─────────────────────────────────────────────────

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createHylotelephiumCanopyMaterial());
    const b = track(createHylotelephiumCanopyMaterial());
    expect(a).not.toBe(b);
    expect((a.customProgramCacheKey as () => string)()).toBe((b.customProgramCacheKey as () => string)());
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // 独立 uniforms 对象
    const bundleA = buildHylotelephiumMaterials();
    const bundleB = buildHylotelephiumMaterials();
    expect(bundleA.canopy).not.toBe(bundleB.canopy); // 三件套每次全 new
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 0.42 蜡被肉质微泽 + 域覆写档位（花点域 0.50 冷粉薄瓣微哑）；茎管 roughness 0.50', () => {
    const canopy = track(createHylotelephiumCanopyMaterial());
    expect((canopy as THREE.MeshStandardMaterial).metalness).toBe(0);
    expect((canopy as THREE.MeshStandardMaterial).roughness).toBe(0.42);
    const highFrag = assemble(canopy, THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('roughnessFactor = 0.50;');
    expect(highFrag).toContain('clamp(0.42 + (hyClumpR - 0.5) * 0.04, 0.05, 1.0)'); // 叶团糙度 ±（High）
    const scape = track(createHylotelephiumScapeMaterial());
    expect((scape as THREE.MeshStandardMaterial).roughness).toBe(0.5);
    expect((scape as THREE.MeshStandardMaterial).metalness).toBe(0);
  });
});

// ── 单入口三件套 ───────────────────────────────────────────────────────────────

describe('单入口三件套（3a asset 入口冻结消费面 buildHylotelephiumMaterials(level, preset) → { scape; canopy; canopyDepth }）', () => {
  it('件名契约（scape/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + 茎管不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const bundle = buildHylotelephiumMaterials(level, preset);
        track(bundle.scape);
        track(bundle.canopy);
        track(bundle.canopyDepth);
        expect(bundle.scape).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
        expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
        expect((bundle.canopy.customProgramCacheKey as () => string)()).toBe(
          (createHylotelephiumCanopyMaterial(level, preset).customProgramCacheKey as () => string)(),
        );
        const viaFactory = assemble(track(createHylotelephiumCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const viaBundle = assemble(bundle.canopy, THREE.ShaderLib.physical);
        expect(viaBundle.fragmentShader).toBe(viaFactory.fragmentShader);
      }
      const scapeBundle = buildHylotelephiumMaterials(level);
      const scapeFactory = assemble(track(createHylotelephiumScapeMaterial(level)), THREE.ShaderLib.physical);
      expect(assemble(scapeBundle.scape, THREE.ShaderLib.physical).fragmentShader).toBe(scapeFactory.fragmentShader);
    }
  });
});

// ── 成本记账 ───────────────────────────────────────────────────────────────────

describe('成本记账（10 万实例每像素纪律：canopy High 叶路径 ≈9.5×〔长圆 SDF min 双侧拼接 pow×2 + 色合成 + 叶团 vnoise 1×=3×〕/ 花点路径 ≈6.5× 纯 ALU〔z⁵ 链 + 瓣形 + 色层〕/ scape ≈4.5× / 深度 ≈3.5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High 两卡 4 处；Mid/Low 3 处；scape High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    for (const preset of [undefined, 'foliage'] as const) {
      expect(count(assemble(track(createHylotelephiumCanopyMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1（花点路径纯 ALU）
    }
    for (const preset of [undefined, 'foliage'] as const) {
      for (const level of ['mid', 'low'] as const) {
        expect(count(assemble(track(createHylotelephiumCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
      }
    }
    expect(count(assemble(track(createHylotelephiumScapeMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createHylotelephiumScapeMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createHylotelephiumScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createHylotelephiumCanopyMaterial()), track(createHylotelephiumScapeMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(count(assemble(track(createHylotelephiumCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
    }
  });

  it('全源零循环/零纹理采样（D13）；**全资产零 atan**（z⁵ 复数幂链免角向 + 缘齿直出载波 + |s| 对称）', () => {
    const shaders = [
      assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createHylotelephiumCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical),
      assemble(track(createHylotelephiumCanopyMaterial('mid')), THREE.ShaderLib.physical),
      assemble(track(createHylotelephiumScapeMaterial()), THREE.ShaderLib.physical),
      assemble(track(createHylotelephiumCanopyDepthMaterial()), THREE.ShaderLib.depth),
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
    for (const make of [createHylotelephiumCanopyMaterial, createHylotelephiumScapeMaterial, createHylotelephiumCanopyDepthMaterial]) {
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
      for (const make of [createHylotelephiumCanopyMaterial, createHylotelephiumScapeMaterial, createHylotelephiumCanopyDepthMaterial]) {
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

  it('片元 roughnessmap_fragment（canopy 全档全 preset）与 opaque_fragment（canopy High/Mid + **scape High/Mid——茎管透射注入首例**；Low 无透光注入）摘除 → 抛「注入点缺失」', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const material = track(createHylotelephiumCanopyMaterial(level, preset));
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
      if (level !== 'low') { // 茎管透射（High/Mid）注入点守卫
        const material = track(createHylotelephiumScapeMaterial(level));
        const shader3 = {
          vertexShader: THREE.ShaderLib.physical.vertexShader,
          fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <opaque_fragment>', ''),
          uniforms: {},
        };
        expect(() => material.onBeforeCompile(shader3 as unknown as WebGLProgramParametersWithUniforms, {} as unknown as THREE.WebGLRenderer)).toThrow('注入点缺失');
      }
    }
  });
});

// ── 结构完整性 ─────────────────────────────────────────────────────────────────

describe('结构完整性（include 全展开后配平差值不变）', () => {
  it('canopy（physical 两卡三档抽查）与 scape/深度注入后花括号配平差值与原版一致', () => {
    const cases: [THREE.Material, { vertexShader: string; fragmentShader: string }][] = [
      [track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical],
      [track(createHylotelephiumCanopyMaterial('mid', 'foliage')), THREE.ShaderLib.physical],
      [track(createHylotelephiumCanopyMaterial('low')), THREE.ShaderLib.physical],
      [track(createHylotelephiumScapeMaterial()), THREE.ShaderLib.physical],
      [track(createHylotelephiumCanopyDepthMaterial()), THREE.ShaderLib.depth],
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

  /** guard 本体：注入段内出现的每个 hy* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\bhy[A-Z][A-Za-z0-9_]*/g) ?? []);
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

  it('冠卡三档两卡：roughnessmap 注入段消费的 hy* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 hyClumpR；Mid/Low 无 hy* 消费亦守卫空集）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createHylotelephiumCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(shader.fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(shader.fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('茎管三档：map 注入段 hy* 标识符顶层声明守卫（hyTone/hyStemMul High·Mid；Low 零 hy 消费守卫空集）+ 茎管无 roughness 注入（absence 锁）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createHylotelephiumScapeMaterial(level)), THREE.ShaderLib.physical);
      const segment = injectedSegmentAfter(shader.fragmentShader, '#include <map_fragment>');
      crossIncludeScopeGuard(shader.fragmentShader, segment, `scape:${level}`);
      expect(shader.fragmentShader).not.toContain('roughnessFactor =');
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 hy* 标识符（hyBackF/hyTransVar/hyCardAlpha）同守——High/Mid 两卡 + 茎管 High/Mid（茎生体变体透射注入）', () => {
    for (const level of ['high', 'mid'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createHylotelephiumCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchor = '#if NUM_DIR_LIGHTS > 0';
        const idx = shader.fragmentShader.indexOf(anchor);
        expect(idx).toBeGreaterThanOrEqual(0);
        const segment = { start: idx, text: shader.fragmentShader.slice(idx, shader.fragmentShader.indexOf('#include <opaque_fragment>', idx)) };
        crossIncludeScopeGuard(shader.fragmentShader, segment, `transl:${level}:${preset ?? 'default'}`);
      }
      const scapeShader = assemble(track(createHylotelephiumScapeMaterial(level)), THREE.ShaderLib.physical);
      const anchor = '#if NUM_DIR_LIGHTS > 0';
      const idx = scapeShader.fragmentShader.indexOf(anchor);
      expect(idx).toBeGreaterThanOrEqual(0);
      const segment = { start: idx, text: scapeShader.fragmentShader.slice(idx, scapeShader.fragmentShader.indexOf('#include <opaque_fragment>', idx)) };
      crossIncludeScopeGuard(scapeShader.fragmentShader, segment, `transl:scape:${level}`);
    }
  });

  it('跨 include 类型守卫（011.8 同型事故——float 顶层声明 × vec3 注入块消费）：叶 hyHue·hyMul 为 vec3 链 / 花点 hyFCol 为 vec3 链 / 茎管 hyStemMul 显式 vec3 构造', () => {
    const canopy = assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(canopy).toContain('vec3 hyHue = mix(');
    expect(canopy).toContain('vec3 hyFCol = ');
    expect(canopy).toMatch(/vec3 hyMul = hyHue \* hyLuma/); // 茎生叶分支 vec3（兄弟作用域合法）
    const scape = assemble(track(createHylotelephiumScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scape).toContain('vec3 hyStemMul = vec3(0.96 + 0.08 * hyTone);');
  });
});

// ── TimeUniformService 兼容 ────────────────────────────────────────────────────

describe('TimeUniformService 兼容（冻结风相位——固定机位取证纪律）', () => {
  it('冻结期间广播仍写当前值（uTime 常量——丛静止）；材质对象兼容', () => {
    const material = track(createHylotelephiumCanopyMaterial());
    const uniforms = materialUniformsOf(material);
    const before = uniforms.uTime!.value as number;
    expect(Number.isFinite(before)).toBe(true);
    uniforms.uTime!.value = before + 0;
    expect(uniforms.uTime!.value).toBe(before); // 冻结语义（写常量）
  });
});

// ── 统计卡位点阵语义回归（第十五式——014.10R 整类不适用）────────────────────────

describe('统计卡位点阵语义回归（第十五式花点版首例——1 卡 = 1 花点统计位；014.10R 单朵卡心锚定修整类不适用）', () => {
  it('Site 三参与散列预处理整类 absence（hyFSite/hyFSpread/4093.7 零出现）+ 花点卡 u = 卡内横向坐标（hyFS = hyFUv.x − 0.5）+ 零 vCardNrm/vTreePos 深度重建链 + 花点卡宽 W_MID 零消费面（卡内归一域——3a 卡宽单源合并对账记档②）', () => {
    const defaultShader = assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical);
    for (const absence of ['hyFSite', 'hyFSpread', '4093.7', 'W_MID']) {
      expect(defaultShader.fragmentShader).not.toContain(absence); // 位点阵折叠链 / s_c 锚 / 卡宽依赖整类 absence
    }
    expect(defaultShader.fragmentShader).toContain('float hyFS = hyFUv.x - 0.5;'); // 卡内坐标直读
    const depthShader = assemble(track(createHylotelephiumCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depthShader.vertexShader).not.toContain('vTreePos'); // 深度零重建链（oph 同构）
    expect(depthShader.vertexShader).not.toContain('vCardNrm');
  });
});

// ── 花点域 alphatest fwidth 距离侵蚀补偿（fat——014.10R 观花族公共修）────────────

describe('T014.10R 花点域 A2C fwidth 距离侵蚀补偿（对称窗 + 窗宽钳 1 + 域门 step(7.0, vUv.y)——default canopy 第三层 hook 专属；**花点微卡 @M3 ≈5px 族内最强 A2C 侵蚀端**）', () => {
  /** a_symclamp / original 的 JS 镜像（gardenia step3a-static 同式——对称窗数学性质） */
  const sstepT = (a: number, b: number, x: number): number => {
    const t = clamp((x - a) / (b - a || 1e-12), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const symClampJS = (alpha: number, w: number): number => sstepT(0.5 - 0.5 * Math.min(w, 1), 0.5 + 0.5 * Math.min(w, 1), alpha);
  const originalJS = (alpha: number, w: number): number => sstepT(0.5, 0.5 + w, alpha);

  it('fat 注入在位 + 域限定：default 三档 fragmentShader 含补偿块（fwidth 捕获 + min(w,1) 钳 + mix 域路由 + 对称窗分支 + 叶原式分支 + 双 discard 分支；**域门 = step(7.0, vUv.y)——本资产花点域冻结 v 契约**）；**default 无 `#include <alphatest_fragment>` 原句（include 行已被补偿块替换）**；foliage/scape/深度零补偿块（hyFw absence）且原句恰一次', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createHylotelephiumCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('float hyFwRaw = fwidth(diffuseColor.a);');
      expect(frag).toContain('float hyFwAA = min(hyFwRaw, 1.0);'); // 窗宽钳 1（AA 带屏宽 ≤1px 物理上界）
      expect(frag).toContain('smoothstep(alphaTest - 0.5 * hyFwAA, alphaTest + 0.5 * hyFwAA, diffuseColor.a)'); // 花点域对称窗
      expect(frag).toContain('smoothstep(alphaTest, alphaTest + hyFwRaw, diffuseColor.a)'); // 非花点域：r0.186 原式逐位（w 未钳）
      expect(frag).toContain('step(7.0, vUv.y)'); // 冻结 v 契约域路由（mix/step 非 if——quad 导数均匀控制流）
      expect(frag).toContain('if (diffuseColor.a == 0.0) discard;'); // A2C 分支 discard 原语义
      expect(frag).toContain('if (diffuseColor.a < alphaTest) discard;'); // 非 MSAA 硬阈回退分支原句
      expect(count(frag, '#include <alphatest_fragment>')).toBe(0); // include 行已被补偿块替换
    }
    for (const material of [
      track(createHylotelephiumCanopyMaterial('high', 'foliage')),
      track(createHylotelephiumCanopyMaterial('mid', 'foliage')),
      track(createHylotelephiumCanopyMaterial('low', 'foliage')),
      track(createHylotelephiumScapeMaterial()),
    ]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('hyFw'); // 非花点域材质零补偿块
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1); // 原句保留（fade append-only）
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createHylotelephiumCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(frag).not.toContain('hyFw'); // 深度链零补偿（影 pass 走 #else 硬阈无侵蚀）
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1);
    }
  });

  it('hook 顺序：fat 补偿块先于 fade dither discardBody（fade append-only 锚 include 行后，补偿替换该行后 discardBody 落位其后顶层）；warm 吸收块在 lights_fragment_end 后（include 行保留——D30 校准轮）', () => {
    const frag = assemble(track(createHylotelephiumCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const compIdx = frag.indexOf('float hyFwRaw = fwidth(diffuseColor.a);');
    const fadeIdx = frag.indexOf('float tfdNoise =');
    expect(compIdx).toBeGreaterThan(0);
    expect(fadeIdx).toBeGreaterThan(compIdx);
    const lightsIdx = frag.indexOf('#include <lights_fragment_end>');
    const warmIdx = frag.indexOf('reflectedLight.indirectDiffuse = mix(');
    expect(lightsIdx).toBeGreaterThan(0);
    expect(warmIdx).toBeGreaterThan(lightsIdx); // warm 吸收块在 lights_fragment_end 后（include 行保留）
  });

  it('键纪律：default 三档键以 +dither+fat+warm 结尾（fade + fat 键之上 warm 一层追加——配方变即键变〔D30 校准轮〕）；foliage 键不含 +fat/+warm；补偿注入点缺失即抛（alphatest include 摘除 → 「注入点缺失」）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const key = (track(createHylotelephiumCanopyMaterial(level)).customProgramCacheKey as () => string)();
      expect(key.endsWith('+dither+fat+warm')).toBe(true); // warm 层键（冷粉白端短波吸收——弱染色近白端适用）
    }
    expect((track(createHylotelephiumCanopyMaterial('high', 'foliage')).customProgramCacheKey as () => string)()).not.toContain('+fat');
    const material = track(createHylotelephiumCanopyMaterial());
    const shader = {
      vertexShader: THREE.ShaderLib.physical.vertexShader,
      fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <alphatest_fragment>', ''),
      uniforms: {},
    };
    expect(() => material.onBeforeCompile(shader as unknown as WebGLProgramParametersWithUniforms, {} as unknown as THREE.WebGLRenderer)).toThrow('注入点缺失');
  });

  it('fat 公式数值镜像（gardenia step3a-static 同式）：平区 α=1 恒恢复 1.0（w 任意）/ 边缘 α=0.5 恰 0.5（AA 半覆盖语义）/ 近平区 α=0.95 w=1.6 ≈ 0.993 / AA 带 α=0.55 w=0.17 ≈ 0.89 / 外区 α=0.3 w=1.2 ≈ 0.216 vs original 0（原式外半坡全灭——花点 × 透空 = 幽灵；@M3 ≈5px 花点卡的族内最强侵蚀端）', () => {
    for (const w of [0.17, 0.9, 1.2, 1.4, 1.6, 2.0]) {
      expect(symClampJS(1.0, w)).toBeCloseTo(1.0, 12); // 平区恒满覆盖（远距恢复——冷粉序冠主承载）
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
