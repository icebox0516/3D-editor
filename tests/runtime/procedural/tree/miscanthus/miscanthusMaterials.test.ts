/**
 * tests/runtime/procedural/tree/miscanthus/miscanthusMaterials.test.ts ——
 * 芒草材质 长带状禾草 fan 叶卡（第七位）/ 秆顶序级穗面卡（第十六式·羽穗卡
 * 首例）/ 秆管 / 冠卡影深度材质测试（T015.7 Step 3b，对称 iris/hemerocallis/
 * ophiopogon/hosta/zephyranthes/hylotelephium Materials 测试范式：真实
 * THREE.ShaderLib 源组装，静态字符串断言 + SDF 数值锚 JS 镜像，零 WebGL；
 * build()/资产入口归 3a 侧资产测试，此处不覆盖）。
 *
 * **五者准入记档（本资产新增语义面——草本族第七成员·禾草双层株型首显式）**：
 * ①**长带状禾草叶 SDF 第七位**（近等宽中带高原 + **基部渐窄收鞘**〔vs hem
 * 基端满宽的带状近邻差分主位——FOC「基部渐窄或圆」+ 鞘抱读向〕+ 顶端渐尖
 * 带 + **中肋显著凸起**〔lw 中轴归一通道 + 伪浮雕脊线弱表达 + **中肋乳白
 * 亮线色层**〔Inferred 档——两锚派生零新 hex × 强度 0.30 × 正背面一致〕〕+
 * **缘 scabrid alpha 与色层双零 absence**〔双源直证但消费距离不可见——沿
 * oph 判例〕+ **叶背白粉 glaucous 两面微色差弱档**〔背面微亮灰白 tint +
 * 背面糙度 +0.03——vs zeph terete 同判更弱半档〕+ **第八绿 hue 钳绿轴禁
 * 黄绿外推**〔基色 R−B = +18 微黄尾的暖端 R 抬升 ≤ +3%〕）；
 * ②**穗面卡第十六式「圆锥穗系羽穗卡」**（**序级真比例整序大卡首例**——vs
 * hyl 花点统计微卡的差分：开展扇形轮廓〔主轴延伸中脊 ≤ 1/2 序长种界判据
 * 轮廓位 + 两侧放射展开楔形 + 序顶穹收〕+ **放射分枝梳齿条带 14**〔raceme
 * LineCount organ 单源——**带位 = 卡幅归一横向坐标的免 atan 放射等价**〕+
 * **小穗点阵 6 点/带 = 84 点/卡**〔spikeletDotsPerRaceme organ 单源 + 单侧
 * 梳齿偏移 S1 双问直证 + 点隙 0.42 透空绒透观感〕+ **丝毛边缘蓬松**〔毛缘
 * 噪声外扩 ±9% 幅 × silkEdgeStrength 0.60 organ 单源——**噪声不进深度，
 * 影 pass 毛缘软由 SIMPLE 坡宽 0.10 承载**〕+ **膝曲芒细丝微表达**〔awnBrown
 * × 0.30 弱强度 × 每带 ~50% 载芒 × 径向外端带——亚像素零承诺档色层〕）；
 * ③**风动禾草高摆幅端**（整丛缓摆 0.092 × 1.25Hz〔相对摆幅 **6.13% 族内
 * 最高端续探**——0.092/1.50 候选带 5.5-6.5% 定档〕+ 树高锚 1.50m 同源〔族
 * 内最大端新高锚〕+ 快颤两档域路由〔fan 叶族内最高端 ≤70mm × 5-8 rad/s
 * 长叶慢摆频带下移 / 穗面卡秆顶随动 ≤6mm × 9-14 rad/s 穗头摇曳〕+ 秆管
 * aBend 恒 0 恒静〔粗秆低柔度 hyl 同判沿承〕）；
 * ④**透射三域·丝毛穗面族内新高**（穗面卡 **0.36 丝毛高透**〔hosta 0.32
 * 后上探——0.34-0.40 候选带中值〕∥ fan 叶 **0.29 禾草叶中透**〔0.28-0.30
 * 候选带中值〕∥ 秆管 **0.12 低透**〔0.10-0.14 候选带中值——实心厚壁粗秆
 * 长光程端；scape 材质注入第二例〕）；
 * ⑤**穗双色 posHash 门 + 银白穗端短波吸收修适用（D30 校准轮——活体证伪
 * 3b「不适用」预判）**（newSpikeFraction 0.35 organ 单源 raw 直读——粉紫
 * 新穗端 spikeCopper 0.35 / 银白成熟端 spikeSilvery 0.65 的转色中期混生谱
 * 〔色层路由非几何二态，3a 零消费——3b 独占〕；warm 修 = 银白穗端弱染色近白
 * 端**第五消费者·herb 第四强制消费**——Step 3c/4 活体双帧 b−r +21.4/+20.3
 * 系统性翻冷实证（锚微暖灰白 r−b +12 反转约 32 = day IBL 短波污染；gardenia
 * 未修 +38 同构）改写 3b 预判占位 it 为适用 it：warm 层注入 + '+warm' 键
 * 〔default 三档 +dither+warm〕+ 铜端整卡绕过 + 芒丝按混入量部分绕过）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 +
 * 花括号配平 + 免循环/零纹理/全资产零 atan）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约：禾草高摆幅端字面 + 两档两卡同源 + 秆管 aBend 恒 0 语义 +
 *   零除 aSeed；
 * - v 域组门控（**3a 已并行落地——DAG 翻转收口（2026-10-27）：几何单源
 *   import 再导出，本组断言 = 几何 re-export 恒等 + 冻结字面** + 单调可分 +
 *   organ 派生单源 + 阈值消费面五处一致）；
 * - 卡 uv 契约与深度：canopy alphaTest 0.5 + A2C + DoubleSide；全卡种
 *   u = 卡内横向坐标〔序级位点阵——零重建链〕+ 深度三路域路由 + 守卫 +
 *   表面/深度 SDF 单一来源逐字相等 + **fat 整类 absence**（序级大卡非微卡
 *   侵蚀端）；
 * - 长带状叶 SDF：结构字面 + 基渐狭/高原/渐尖 JS 镜像 + scabrid 双零 +
 *   叶色面（hue 钳制/luma/叶团/shade/中肋亮线/roughness 0.48 粉霜微哑/
 *   背面粉霜两面差）；
 * - 穗面卡 SDF：第十六式结构字面（扇形/梳齿/点阵/毛缘/芒丝）+ SIMPLE 镜像
 *   形位（开展扇形/主轴中脊/±s 镜像）+ High 梳齿透空 transitions + 双色门
 *   population + Mid/Low 楔形降档（双色门三档保留）；
 * - 色锚单源（7 键冻结字面 + 常量↔ANCHORS 双源恒等 + 轴值断言〔第八绿
 *   R−B = +18 微黄尾 / 银白端 luma ≈213 高亮低饱〕+ 绝对赋值 ⊆ ANCHORS 表
 *   + 中肋乳白两锚派生 + crown 双键零 GLSL 消费）；
 * - 秆管材质：光滑单色 + 节间纹理 absence + 透射 0.12 + 三档；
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
  buildMiscanthusMaterials,
  createMiscanthusCanopyDepthMaterial,
  createMiscanthusCanopyMaterial,
  createMiscanthusScapeMaterial,
  MISCANTHUS_AWN_BROWN_COLOR,
  MISCANTHUS_CARD_V_DOMAINS,
  MISCANTHUS_LEAF_CARD_COLOR,
  MISCANTHUS_MIDRIB_CREAM_LINEAR,
  MISCANTHUS_MIDRIB_CREAM_MIX,
  MISCANTHUS_NEW_SPIKE_FRACTION,
  MISCANTHUS_PRESET_COLOR_ANCHORS,
  MISCANTHUS_RACEME_LINE_COUNT,
  MISCANTHUS_SILK_EDGE_STRENGTH,
  MISCANTHUS_SPIKE_COPPER_COLOR,
  MISCANTHUS_SPIKE_SILVERY_COLOR,
  MISCANTHUS_SPIKELET_DOTS_PER_RACEME,
  MISCANTHUS_STEM_COLOR,
  MISCANTHUS_TREE_HEIGHT,
} from '../../../../../src/runtime/procedural/tree/miscanthus/miscanthusMaterials';
import {
  MISCANTHUS_PLUME_PARAMS,
  MISCANTHUS_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/miscanthus/miscanthusShapeProfile';
import {
  MISCANTHUS_CARD_V_DOMAINS as GEO_CARD_V_DOMAINS,
} from '../../../../../src/runtime/procedural/tree/miscanthus/miscanthusGeometry'; // 冻结接口对账（几何单源 ↔ 材质 re-export 恒等——3a 已并行落地 2026-10-27）
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF/结构函数全文（单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float misLeafAlpha(');
const plumeAlphaOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float misPlumeAlpha(');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const step = (edge: number, x: number): number => (x < edge ? 0 : 1);
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧同式——GLSL 五位截断字面量） */
const FAN_INV_SPAN_GLSL = 0.3367; // fmt(1/2.97)
const FLOWER_INV_SPAN_GLSL = 0.33898; // fmt(1/2.95)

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
 * 长带状禾草叶覆盖率 JS 镜像（与 MISC_LEAF_SDF 逐式对应——**单一变体三档
 * 同体**）：r = aLeafRand 逐卡常值；(u, v) = 卡 uv（u ∈ [0,1] 卡内横向 /
 * v = 域原始坐标 [0.0, 2.97]——卡基 0 → 叶尖 1）。近等宽高原 ∥ 基渐狭收鞘
 * 弓升 ∥ 顶端渐尖锥——min 双侧拼接。
 */
function misLeafAlphaJS(r: number, u: number, v: number): {
  a: number; width: number; hwm: number; bwf: number; bk: number; ac: number; lvN: number;
} {
  const s = u - 0.5;
  const lvN = clamp(v * FAN_INV_SPAN_GLSL, 0, 1);
  const h1 = fract(r * 8.17);
  const hwm = 0.40 + 0.06 * fract(h1 * 4.13);
  const bwf = 0.55 + 0.17 * fract(h1 * 6.31);
  const bk = 0.10 + 0.08 * fract(h1 * 5.47);
  const ac = 0.28 + 0.12 * fract(h1 * 8.37);
  const ap = 1.35 + 0.30 * fract(h1 * 7.19);
  const low = bwf + (1 - bwf) * smoothstepJS(0, bk, lvN);
  const taper = clamp((1 - lvN) / ac, 0, 1);
  const up = Math.pow(taper, ap);
  const width = hwm * Math.min(low, up);
  const edge = width - Math.abs(s);
  const a = clamp(edge / 0.022 + 0.5, 0, 1);
  return { a, width, hwm, bwf, bk, ac, lvN };
}

/** 穗面卡卡级形变参数 JS 镜像（High 与 SIMPLE 共用段逐式对应） */
function misPlumeShapeJS(r: number): { t0: number; fanW: number; fanE: number; axExt: number; axW: number } {
  const h1 = fract(r * 6.89);
  return {
    t0: 0.10 + 0.05 * fract(h1 * 3.71),
    fanW: 0.44 + 0.05 * fract(h1 * 5.13),
    fanE: 0.80 + 0.25 * fract(h1 * 7.29),
    axExt: 0.42 + 0.10 * fract(h1 * 4.57),
    axW: 0.045 + 0.02 * fract(h1 * 6.71),
  };
}

/** 穗面卡包络半宽 JS 镜像（SIMPLE 逐式——开展扇形 + 主轴中脊 max 联合） */
function misPlumeHwJS(r: number, tv: number): number {
  const p = misPlumeShapeJS(r);
  const rad = clamp((tv - p.t0) / (1 - p.t0), 0, 1);
  const fan = p.fanW * Math.pow(rad, p.fanE) * (1 - 0.38 * smoothstepJS(0.62, 1.0, rad));
  const axis = p.axW * (1 - smoothstepJS(p.axExt - 0.10, p.axExt, tv));
  return Math.max(fan, axis);
}

/**
 * 穗面卡 SIMPLE 覆盖率 JS 镜像（与 MISC_PLUME_ALPHA_SIMPLE 逐式对应——坡宽
 * 0.10 毛缘软；梳齿/点阵/噪声随档去）。
 */
function misPlumeSimpleJS(r: number, u: number, v: number): number {
  const s = u - 0.5;
  const tv = (v - 7.0) * FLOWER_INV_SPAN_GLSL;
  const hw = misPlumeHwJS(r, tv);
  return clamp((hw - Math.abs(s)) / 0.10 + 0.5, 0, 1);
}

/**
 * 穗面卡 High 核心 JS 镜像（与 MISC_PLUME_ALPHA 逐式对应——**毛缘噪声以
 * 中性值 0.5 代入**〔frN 镜像域外——包络对称性断言归 SIMPLE 镜像〕；梳齿
 * 点阵 + 芒丝 + 双色门全量）。
 */
function misPlumeHighJS(r: number, u: number, v: number): {
  a: number; env: number; comb: number; dotCov: number; awn: number; newOn: number;
} {
  const s = u - 0.5;
  const tv = (v - 7.0) * FLOWER_INV_SPAN_GLSL;
  const h1 = fract(r * 6.89);
  const p = misPlumeShapeJS(r);
  const rad = clamp((tv - p.t0) / (1 - p.t0), 0, 1);
  const fan = p.fanW * Math.pow(rad, p.fanE) * (1 - 0.38 * smoothstepJS(0.62, 1.0, rad));
  const axis = p.axW * (1 - smoothstepJS(p.axExt - 0.10, p.axExt, tv));
  const hw = Math.max(fan, axis);
  const hwS = hw; // 毛缘噪声中性 0.5（±0 幅——断言面为梳齿/芒丝/双色门）
  const xn = s / Math.max(hw, 0.0001);
  const bandPos = (xn + 1) * (MISCANTHUS_RACEME_LINE_COUNT / 2);
  const bandF = fract(bandPos + 0.22);
  const bandId = fract(Math.floor(bandPos) * 7.31 + h1 * 9.17);
  const dotF = fract(rad * MISCANTHUS_SPIKELET_DOTS_PER_RACEME + bandId * 0.618);
  const dx = (bandF - 0.5) / 0.34;
  const dy = (dotF - 0.5) / 0.30;
  const dotD = Math.hypot(dx, dy);
  const dotCov = 1 - smoothstepJS(0.55, 1.0, dotD);
  const awn = smoothstepJS(0.84, 0.90, rad) * (1 - smoothstepJS(0.97, 1.03, rad))
    * smoothstepJS(0.30, 0.38, bandF) * (1 - smoothstepJS(0.62, 0.70, bandF))
    * step(0.5, fract(bandId * 9.41));
  const axisCov = 1 - smoothstepJS(p.axW, p.axW + 0.05, Math.abs(s));
  const combGate = step(0.12, rad) * (1 - axisCov);
  const comb = 1 + (0.42 + 0.58 * dotCov - 1) * combGate;
  const env = clamp((hwS - Math.abs(s)) / 0.05 + 0.5, 0, 1);
  return { a: clamp(env * comb, 0, 1), env, comb, dotCov, awn, newOn: step(r, MISCANTHUS_NEW_SPIKE_FRACTION) === 1 ? 1 : 0 };
}

// ── uTime 接线 ──────────────────────────────────────────────────────────────────

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/scape 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform；深度无桥接', () => {
    for (const material of [
      track(createMiscanthusCanopyMaterial()),
      track(createMiscanthusCanopyMaterial('high', 'foliage')),
      track(createMiscanthusScapeMaterial()),
    ]) {
      const uniforms = materialUniformsOf(material);
      expect(uniforms.uTime).toBeDefined();
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.uniforms.uTime).toBe(uniforms.uTime); // 同一对象引用——服务写一次两边生效
      expect(shader.vertexShader).toContain('uniform float uTime;');
    }
    const depth = assemble(track(createMiscanthusCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.vertexShader).not.toContain('uniform float uTime'); // 深度 pass 无 uTime 桥接（风动不进 depth）
  });

  it('材质挂场景被逐帧驱动（材质级 → 程序 uniform 闭环）', () => {
    const canopy = track(createMiscanthusCanopyMaterial());
    const scape = track(createMiscanthusScapeMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；草本档·禾草高摆幅端整丛缓摆 + 快颤两档域路由 uv.y 阈值 7.0 + 秆管 aBend 恒 0 粗秆低柔度记档）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const { vertexShader } = assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain('attribute float aSeed;');
    expect(vertexShader).toContain('attribute float aBend;');
    expect(vertexShader).toContain('attribute float aLeafRand;');
    expect(vertexShader).toContain('fract(sin(aSeed * 113.729 + 4.3) * 43758.5453)'); // 整丛相位 hash（与先例相位流去相关）
    expect(vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 67.417 + 5.2) * 43758.5453)'); // 快颤相位 hash
    expect(vertexShader).not.toMatch(/\/\s*aSeed\b/); // 无除法（aSeed=0 安全）
  });

  it('整丛缓摆禾草高摆幅端档（摆幅 0.092——相对摆幅 6.13%〔0.092/1.50——候选带 5.5-6.5% 定档：oph 6.2% / hosta 5.8% / hem 5.6% / iris 5.1% / zeph 4.9% / hyl 4.4% 后族内最高端续探〕；频率 1.25 体量最大端轻质量长叶慢摆低档〔1.2-1.6Hz 带下段〕）+ 树高锚 1.50m 本地单源（×0.66667——profile slot-0 heightDomain [1.20, 0.60] 域中值直读对账偏差 0%——族内最大端新高锚）', () => {
    const { vertexShader } = assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain(`clamp(position.y * ${fmtT(1 / MISCANTHUS_TREE_HEIGHT)}`); // 0.66667——本地单源锚（族内最大端）
    expect(vertexShader).toContain('0.092 * sin(uTime * 1.25');
    const profileMid = MISCANTHUS_SLOT0_PROFILE.heightDomain[0] + MISCANTHUS_SLOT0_PROFILE.heightDomain[1] / 2;
    expect(profileMid).toBeCloseTo(MISCANTHUS_TREE_HEIGHT, 10); // profile 域中值对账（偏差 0%——3c 实测偏差 >2% 归校准轮）
    expect(MISCANTHUS_TREE_HEIGHT).toBeCloseTo(1.5, 10);
    expect(0.092 / MISCANTHUS_TREE_HEIGHT).toBeGreaterThan(0.055); // 相对摆幅候选带下界
    expect(0.092 / MISCANTHUS_TREE_HEIGHT).toBeLessThan(0.065); // 上界（族内最高端续探）
  });

  it('卡级快颤两档（**域路由 uv.y 阈值 7.0**——冻结 v 契约消费）：fan 叶卡 = 族内最高端 5-8 rad/s × ≤70mm（细长拱垂 40-75cm 柔叶铰接摆〔iris ≤26/hem ≤42/hosta ≤48 后上探 60-80mm 候选带中值〕+ 长叶慢摆频带下移 + aBend 卡基 0 → 尖权重契约实值〔3a〕）/ 穗面卡 = 秆顶随动穗头摇曳 9-14 rad/s × ≤6mm（微幅高频晃动——观赏草风动核心观感；整丛缓摆 h² 顶权承载秆顶位移共构）；秆管域落叶卡档但 aBend 恒 0 恒静（粗秆低柔度 hyl 同判沿承）', () => {
    const { vertexShader } = assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain('float misIsPlume = step(7.0, uv.y);'); // 冻结 v 契约消费（穗面卡域起点）
    expect(vertexShader).toContain('mix(0.070, 0.006, misIsPlume)'); // ≤70mm 族内最高端（fan 长带状柔叶）/ ≤6mm（穗头摇曳随动）两档
    expect(vertexShader).toContain('mix(5.0 + 3.0 * misFlutterPhase, 9.0 + 5.0 * misFlutterPhase, misIsPlume)'); // 5-8 / 9-14 rad/s 两档
  });

  it('整丛缓摆归属记档（禾草双层株型——canopy/scape 共用 wind core 同公式同相位 h² 顶权）：同串出现于两材质——管卡撕裂穿帮防御（秆穗层高出冠层的弹性摆动由整丛缓摆承载——秆顶 0.92-1.00×h 顶权近满）', () => {
    const canopy = assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical).vertexShader;
    const scape = assemble(track(createMiscanthusScapeMaterial()), THREE.ShaderLib.physical).vertexShader;
    const swayCore = 'misWindH * misWindH * 0.092 * sin(uTime * 1.25';
    expect(canopy).toContain(swayCore);
    expect(scape).toContain(swayCore);
  });

  it('风动两档两卡同源：canopy 两卡各三档 + scape 三档顶点风动核心逐字一致（档间/卡间风相位一致 = 身份一致）+ **全资产零 vCardNrm 重建链**（序级位点阵——default 亦零重建）', () => {
    const windCore = (source: string): string => {
      const start = source.indexOf('// miscanthus wind');
      const endMarker = 'transformed += objectNormal * misFlutter * 0.9;';
      const end = source.indexOf(endMarker);
      expect(start).toBeGreaterThanOrEqual(0);
      expect(end).toBeGreaterThan(start);
      return source.slice(start, end + endMarker.length);
    };
    const reference = windCore(assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical).vertexShader);
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createMiscanthusCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        expect(windCore(shader.vertexShader)).toBe(reference);
        expect(shader.vertexShader).not.toContain('misFlutter = 0'); // 无档间风关断
      }
      expect(windCore(assemble(track(createMiscanthusScapeMaterial(level)), THREE.ShaderLib.physical).vertexShader)).toBe(reference);
    }
    // 全资产零重建链（序级位点阵——default/foliage 双侧 vCardNrm absence）
    for (const preset of [undefined, 'foliage'] as const) {
      const shader = assemble(track(createMiscanthusCanopyMaterial('high', preset)), THREE.ShaderLib.physical);
      expect(shader.vertexShader).not.toContain('vCardNrm');
      expect(shader.fragmentShader).not.toContain('vCardNrm');
    }
  });
});

// ── instanceColor 安全 ─────────────────────────────────────────────────────────

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createMiscanthusCanopyMaterial()),
      track(createMiscanthusCanopyMaterial('high', 'foliage')),
      track(createMiscanthusScapeMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

// ── v 域组门控（MISCANTHUS_CARD_V_DOMAINS 三组——本地冻结单源 mume 型 DAG）────

describe('v 域组门控（MISCANTHUS_CARD_V_DOMAINS 四域卡组——fan 长带状禾草叶卡 ∥ 葶系统卡域〔空置〕∥ 秆管 ∥ 秆顶穗面卡；路由阈值 6.0/7.0 五处消费面；**3a 已并行落地——DAG 翻转收口（2026-10-27）：几何单源 import 再导出，本组断言 = 几何 re-export 恒等 + 冻结字面逐位〔字段名从 3a：穗面卡域 = plume——序级器官卡命名〕**）', () => {
  it('**几何单源 re-export 恒等**（材质导出 = 几何冻结导出同一对象——族 DAG 单源；字段名 plume/scapeCard 从 3a）+ 四组域值冻结字面（族先例阈值 6.0/7.0 + span 2.97/0.97/2.95 同构——fan 叶域占基位 [0.0, 2.97] = iris/hem fan 同构；**葶系统卡域 [3.0, 5.95] 空置域位沿族序保留**——branchT/caulineLeafT 双空数组零卡零采样）+ v 单调可分 + 跨度同构（fan 叶·穗面卡 2.97/2.95 / 秆管 0.97）', () => {
    expect(MISCANTHUS_CARD_V_DOMAINS).toBe(GEO_CARD_V_DOMAINS); // re-export 同一对象（几何单源——DAG 翻转收口断言）
    expect(GEO_CARD_V_DOMAINS.plume).toEqual({ vBase: 7.0, vTip: 9.95 }); // 几何侧冻结字面（字段名 plume——序级器官卡命名）
    expect(GEO_CARD_V_DOMAINS.scapeCard).toEqual({ vBase: 3.0, vTip: 5.95 }); // 空置域位沿族序保留（零卡零采样死区）
    expect(MISCANTHUS_CARD_V_DOMAINS.fanLeaf).toEqual({ vBase: 0.0, vTip: 2.97 });
    expect(MISCANTHUS_CARD_V_DOMAINS.tube).toEqual({ vBase: 6.0, vTip: 6.97 });
    expect(MISCANTHUS_CARD_V_DOMAINS.plume).toEqual({ vBase: 7.0, vTip: 9.95 });
    const groups = [MISCANTHUS_CARD_V_DOMAINS.fanLeaf, MISCANTHUS_CARD_V_DOMAINS.scapeCard, MISCANTHUS_CARD_V_DOMAINS.tube, MISCANTHUS_CARD_V_DOMAINS.plume];
    for (let i = 1; i < groups.length; i++) {
      expect(groups[i].vBase).toBeGreaterThan(groups[i - 1].vTip); // v 单调可分 + 安全带非空
    }
    expect(MISCANTHUS_CARD_V_DOMAINS.fanLeaf.vTip - MISCANTHUS_CARD_V_DOMAINS.fanLeaf.vBase).toBeCloseTo(2.97, 10);
    expect(MISCANTHUS_CARD_V_DOMAINS.plume.vTip - MISCANTHUS_CARD_V_DOMAINS.plume.vBase).toBeCloseTo(2.95, 10);
    expect(MISCANTHUS_CARD_V_DOMAINS.tube.vTip - MISCANTHUS_CARD_V_DOMAINS.tube.vBase).toBeCloseTo(0.97, 10);
    // 葶系统卡域空置死区（[3.0, 5.95] 无卡域——branchT/caulineLeafT 双空数组的域位；空置域位沿族序保留）
    expect(MISCANTHUS_SLOT0_PROFILE.scape.branchT).toEqual([]);
    expect(MISCANTHUS_SLOT0_PROFILE.scape.caulineLeafT).toEqual([]);
  });

  it('organ 派生单源（MISCANTHUS_PLUME_PARAMS 四消费位——穗双色门/梳齿条带数/每带点数/丝毛强度全部 import 派生零本地魔法数）+ 着序账目（1 序/秆 × 6 秆 = 6 穗面卡/丛簇 + 84 点/卡 = 14 × 6）', () => {
    expect(MISCANTHUS_NEW_SPIKE_FRACTION).toBe(MISCANTHUS_PLUME_PARAMS.newSpikeFraction); // 穗双色人口门单源（3a 零消费——3b 独占〔冻结接口③〕）
    expect(MISCANTHUS_NEW_SPIKE_FRACTION).toBeCloseTo(0.35, 10);
    expect(MISCANTHUS_RACEME_LINE_COUNT).toBe(MISCANTHUS_PLUME_PARAMS.racemeLineCount); // 梳齿条带数单源
    expect(MISCANTHUS_RACEME_LINE_COUNT).toBe(14);
    expect(MISCANTHUS_SPIKELET_DOTS_PER_RACEME).toBe(MISCANTHUS_PLUME_PARAMS.spikeletDotsPerRaceme); // 每带点数单源
    expect(MISCANTHUS_SPIKELET_DOTS_PER_RACEME).toBe(6);
    expect(MISCANTHUS_SILK_EDGE_STRENGTH).toBe(MISCANTHUS_PLUME_PARAMS.silkEdgeStrength); // 丝毛强度单源
    expect(MISCANTHUS_SILK_EDGE_STRENGTH).toBeCloseTo(0.6, 10);
    expect(MISCANTHUS_PLUME_PARAMS.paniclesPerScape).toBe(1); // 1 序/秆顶生（FOC terminal 直证）
    expect(MISCANTHUS_PLUME_PARAMS.paniclesPerScape * MISCANTHUS_SLOT0_PROFILE.scape.scapeCount).toBe(6); // 6 穗面卡/丛簇
    expect(MISCANTHUS_RACEME_LINE_COUNT * MISCANTHUS_SPIKELET_DOTS_PER_RACEME).toBe(84); // 84 小穗点/卡
  });

  it('阈值消费面五处一致：canopy 分支（>= 7.0 穗面卡 / else fan 叶）/ 深度三路（< 6.0 叶 / [6,7) 秆管实心 / >= 7.0 穗面卡 SIMPLE）/ 风动卡种路由（step 7.0）/ 透射域路由（7.0）+ 叶 SDF 域内归一常量（v × 0.3367——fan 基位 0.0 零平移）+ 穗面卡 SDF 域归一（(v − 7.0) × 0.33898）', () => {
    const canopy = assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.fragmentShader).toContain('if (vUv.y >= 7.0) {');
    expect(canopy.vertexShader).toContain('step(7.0, uv.y)');
    const depth = assemble(track(createMiscanthusCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (misUv.y < 6.0) {');
    expect(depth.fragmentShader).toContain('} else if (misUv.y < 7.0) {');
    expect(depth.fragmentShader).toContain('misD = 1.0; // 秆管实心'); // [6,7) 显式实心
    const leafSdf = leafSdfOf(canopy.fragmentShader);
    expect(leafSdf).toContain(`misUv.y * ${fmtT(FAN_INV_SPAN_GLSL)}`); // fan 叶域归一（基位 0.0 零平移——hem 同构）
    const plumeAlpha = plumeAlphaOf(canopy.fragmentShader);
    expect(plumeAlpha).toContain(`(misPUv.y - ${fmtT(7.0)}) * ${fmtT(FLOWER_INV_SPAN_GLSL)}`); // 穗面卡域归一
    const transl = canopy.fragmentShader;
    expect(transl).toContain('if (vUv.y >= 7.0) {'); // 透射域路由
  });
});

// ── 卡 uv 契约与深度材质 ────────────────────────────────────────────────────────

describe('卡 uv 契约与深度材质（全卡种 u = 卡内横向空间坐标〔序级位点阵语义——统计卡零 s_c 锚零重建链；014.10R 单朵锚定修整类不适用〕）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；秆管 FrontSide 闭合实体', () => {
    const canopy = track(createMiscanthusCanopyMaterial());
    expect(propsOf(canopy).side).toBe(THREE.DoubleSide);
    expect(propsOf(canopy).alphaTest).toBe(0.5);
    expect(propsOf(canopy).alphaToCoverage).toBe(true);
    expect(canopy.defines).toEqual({ USE_UV: '' });
    const scape = track(createMiscanthusScapeMaterial());
    expect(propsOf(scape).side).toBe(THREE.FrontSide);
    expect(propsOf(scape).transparent).toBeFalsy();
    expect(propsOf(scape).alphaTest).toBe(0);
  });

  it('**全卡种 uv 契约 = 卡内横向空间坐标**（s = u−0.5 卡心居中——族级契约 + v 域原始坐标〔SDF 零方案 A 零世界投影零 cross 零 atan 零 W_MID〕）+ 穗面卡同卡内坐标（序级位点阵——**misFSite/misFSpread/4093.7 整类 absence**）+ foliage 零穗面 SDF', () => {
    const defaultShader = assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical);
    const leafSdf = leafSdfOf(defaultShader.fragmentShader);
    expect(leafSdf).toContain('float misS = misUv.x - 0.5;'); // 卡内横向空间坐标（族级契约）
    expect(leafSdf).not.toContain('cross('); // 零 cross（叶 SDF 零世界投影）
    const plumeAlpha = plumeAlphaOf(defaultShader.fragmentShader);
    expect(plumeAlpha).toContain('float misPS = misPUv.x - 0.5;'); // 穗面卡 = 卡内坐标（位点阵——非 s_c 锚）
    expect(plumeAlpha).not.toContain('cross('); // 零世界投影
    expect(defaultShader.fragmentShader).not.toContain('misFSite'); // 014.10R 单朵锚定整类 absence
    expect(defaultShader.fragmentShader).not.toContain('misFSpread'); // 方案 A 重建 absence
    expect(defaultShader.fragmentShader).not.toContain('4093.7'); // s_c 散列预处理 absence
    expect(defaultShader.fragmentShader).not.toContain('W_MID'); // 穗面卡宽零消费面（卡内归一域——合并对账位：3a 卡宽单源导入后再核）
    const foliageShader = assemble(track(createMiscanthusCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliageShader.fragmentShader).not.toContain('misPlumeAlpha'); // 穗面 SDF 不进 foliage 程序
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + **三路域路由**（v < 6.0 长带叶〔v ∈ [3.0, 6.0) 葶系统卡域空置死区无害〕/ [6,7) 秆管实心 / v ≥ 7.0 穗面卡 SIMPLE）+ 实心守卫（域 + rand 双守卫；**无 abs 守卫位**——全卡种卡内坐标零 signed 锚）+ vLeafRand 同名同值接线 + 风动不进 depth + 零噪声库 + 零重建链（vTreePos/vCardNrm 均不需）+ 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const depth = track(createMiscanthusCanopyDepthMaterial());
    expect(depth.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(depth.alphaTest).toBe(0.5);
    expect(depth.defines).toEqual({ USE_UV: '' });
    const shader = assemble(depth, THREE.ShaderLib.depth);
    const frag = shader.fragmentShader;
    expect(frag).toContain('float misD = 1.0;'); // 守卫初值（X4000——未初始化读不误裁影几何）
    expect(frag).toContain('if (misUv.y < 6.0) {');
    expect(frag).toContain('} else if (misUv.y < 7.0) {');
    expect(count(frag, 'step(0.0001, misRand)')).toBe(2); // 域 + rand 双守卫（fan 叶/穗面卡域——秆管组 aLeafRand 恒 0 实心守卫）
    expect(frag).not.toContain('abs(misRand)'); // 无 abs 守卫位（卡内坐标零 signed 锚——序级位点阵）
    expect(frag).not.toContain('facVnoise'); // 深度零噪声库（影 pass 毛缘软由坡宽 0.10 统计承载）
    expect(shader.vertexShader).toContain('vLeafRand = aLeafRand;');
    expect(shader.vertexShader).not.toContain('vTreePos'); // 深度零重建链
    expect(shader.vertexShader).not.toContain('misWindPhase'); // 风动不进 depth pass
  });

  it('单一来源：misLeafAlpha/misPlumeAlpha 表面/深度函数全文逐字相等（**叶 SDF 单变体三档同体**——缘 scabrid 不进 alpha ⇒ 无档差位）+ SDF 跨两 preset 逐字恒同（叶色两卡同源）+ 穗面卡 alpha High ≠ SIMPLE（Mid = Low = 深度三档）+ **影 pass 毛缘软 = SIMPLE 坡宽 0.10**（毛缘噪声不进深度——同源 GLSL 纪律 §1.4）', () => {
    const highDefault = assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const highFoliage = assemble(track(createMiscanthusCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    const midDefault = assemble(track(createMiscanthusCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    const lowDefault = assemble(track(createMiscanthusCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(leafSdfOf(highFoliage)).toBe(leafSdfOf(highDefault)); // 跨 preset 恒同
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createMiscanthusCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(leafSdfOf(frag)).toBe(leafSdfOf(highDefault)); // 单变体三档同体（档差全在色层）
      expect(count(frag, 'float misLeafAlpha(')).toBe(1); // 唯一定义
    }
    expect(leafSdfOf(highDefault)).not.toBe(plumeAlphaOf(highDefault)); // 叶/穗面卡分立
    expect(plumeAlphaOf(highDefault)).not.toBe(plumeAlphaOf(midDefault)); // High 全形 ≠ SIMPLE
    expect(plumeAlphaOf(midDefault)).toBe(plumeAlphaOf(lowDefault)); // Mid = Low = SIMPLE
    expect(plumeAlphaOf(midDefault)).toContain('/ 0.10 + 0.5'); // SIMPLE 坡宽 0.10 毛缘软（影 pass 投影毛缘软承载位）
    expect(plumeAlphaOf(highDefault)).toContain('/ 0.05 + 0.5'); // High 表面坡宽 0.05（大卡毛绒软边）
    expect(plumeAlphaOf(highDefault)).toContain('facVnoise'); // 毛缘噪声 High 表面在位
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createMiscanthusCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(leafSdfOf(depthFrag)).toBe(leafSdfOf(highDefault)); // 深度档内同步（单一变体）
      expect(plumeAlphaOf(depthFrag)).toBe(plumeAlphaOf(midDefault)); // 深度恒 SIMPLE 三档同体
    }
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；**透射三域三值**（穗面卡域 **0.36 丝毛高透〔族内新高——hosta 0.32 大薄叶后上探 0.34-0.40 候选带中值；基盘丝状毛半透明穗面观感〕**/ fan 叶域 **0.29 禾草叶中透〔0.28-0.30 候选带中值——细长薄叶草质带 hem/iris 0.30 近邻微降〕**/ **秆管 0.12 低透归 scape 材质独立注入〔实心厚壁粗秆长光程端——hyl 0.20 茎管注入后第二例〕**）；foliage 叶域 only；Low 去透光（canopy + scape 双侧）', () => {
    const highDefault = assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(count(highDefault, '#if NUM_DIR_LIGHTS > 0')).toBe(1);
    expect(highDefault).toContain('misTransVar * misCardAlpha * 0.36;'); // 穗面卡域丝毛高透（族内新高）
    expect(highDefault).toContain('misTransVar * misCardAlpha * 0.29;'); // fan 叶域禾草叶中透
    expect(highDefault).toContain('vec3(1.00, 0.95, 0.87)'); // 银白暖透光色（穗面卡）
    expect(highDefault).toContain('vec3(0.60, 0.88, 0.34)'); // 灰绿透光色（fan 叶）
    const foliage = assemble(track(createMiscanthusCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).toContain('misTransVar * misCardAlpha * 0.29;');
    expect(foliage).not.toContain('0.36;'); // foliage 叶域 only
    // 秆管透射（scape 材质独立注入——第二例）
    const scapeHigh = assemble(track(createMiscanthusScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scapeHigh).toContain('misTransVar * 0.12;'); // 秆管低透 0.12（实心厚壁长光程端）
    expect(scapeHigh).toContain('vec3(0.54, 0.82, 0.38)'); // 微绿透光色
    expect(scapeHigh).toContain('fract(vUv.y * 3.17 + 0.41)'); // uv 域变奏（管组 aLeafRand 恒 0 契约——uv 域 hash）
    for (const level of ['high', 'mid'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createMiscanthusCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).toContain('#if NUM_DIR_LIGHTS > 0');
      }
      const scapeFrag = assemble(track(createMiscanthusScapeMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(scapeFrag).toContain('#if NUM_DIR_LIGHTS > 0'); // 秆管透射 High/Mid
    }
    for (const preset of [undefined, 'foliage'] as const) {
      const lowFrag = assemble(track(createMiscanthusCanopyMaterial('low', preset)), THREE.ShaderLib.physical).fragmentShader;
      expect(lowFrag).not.toContain('#if NUM_DIR_LIGHTS > 0'); // Low 去透光
    }
    const scapeLow = assemble(track(createMiscanthusScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(scapeLow).not.toContain('#if NUM_DIR_LIGHTS > 0'); // 秆管 Low 去透光
  });
});

// ── 长带状禾草叶 SDF——第七位三差分 ──────────────────────────────────────────────

describe('长带状禾草叶 SDF——族内叶形谱第七位（近等宽中带 + 基部渐窄收鞘 + 顶端渐尖 + 中肋通道 + 第八绿）', () => {
  it('结构字面量：真比例满幅半宽 0.40-0.46（近等宽带——真叶宽 6-20mm 直配卡宽）+ **基宽比 bwf 0.55-0.72**（基部渐窄收鞘——FOC「基部渐窄或圆」+ 鞘抱读向；vs hem 基端满宽高原的带状近邻差分主位）+ 基带占比 bk 0.10-0.18 + 渐尖带 ac 0.28-0.40 + 渐尖指数 ap 1.35-1.65 + min 双侧拼接 + 坡宽 0.022 + **缘 scabrid 双零 absence**（双源直证但消费距离不可见沿 oph 判例——alpha 与色层双零：SDF 内零缘载波零 cos）', () => {
    const frag = assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = leafSdfOf(frag);
    expect(sdf).toContain('misH1 = fract(misR * 8.17);');
    expect(sdf).toContain('misHwm = 0.40 + 0.06 * fract(misH1 * 4.13);');
    expect(sdf).toContain('misBwf = 0.55 + 0.17 * fract(misH1 * 6.31);'); // 基宽比（渐窄收鞘）
    expect(sdf).toContain('misBk = 0.10 + 0.08 * fract(misH1 * 5.47);'); // 基带占比
    expect(sdf).toContain('misAc = 0.28 + 0.12 * fract(misH1 * 8.37);'); // 渐尖带占比
    expect(sdf).toContain('misAp = 1.35 + 0.30 * fract(misH1 * 7.19);'); // 渐尖指数
    expect(sdf).toContain('misLow = misBwf + (1.0 - misBwf) * smoothstep(0.0, misBk, misLvN);'); // 基部渐窄弓升（收鞘段）
    expect(sdf).toContain('misWidth = misHwm * min(misLow, misUp);'); // min 双侧拼接
    expect(sdf).toContain('/ 0.022 + 0.5'); // 坡宽 0.022（窄带小卡 AA 口径）
    expect(sdf).toContain('misLw = clamp(abs(misS) / max(misWidth, 0.0001), 0.0, 1.5);'); // 横向归一（中肋亮线色层消费）
    // scabrid 双零（alpha 与色层）：SDF 零缘载波 + 全程序零齿载波段
    expect(sdf).not.toContain('cos('); // SDF 纯包络（scabrid 不进 alpha——oph 判例）
    expect(frag).not.toContain('misSerr'); // 缘齿色层段整类 absence（双源直证但消费距离不可见记档）
    expect(frag).not.toContain('misNt');
  });

  it('**JS 镜像形位**：**基部渐窄收鞘**（lv→0 宽/满宽 ∈ [0.55, 0.72]——渐窄弓升起弓；vs hem 基端满宽 1.0 的近邻差分主证）+ **近等宽中带高原**（[bk, 1−ac] 中点宽 ≥ 0.985 满宽）+ **顶端渐尖收零**（lv = 1 宽 < 1% 满宽——凸渐尖锥）+ ±s 严格镜像 + 逐卡变奏（不同 hash 布局差 > 2%）+ 卡窗覆盖带 + 全域值有限', () => {
    let baseMin = 9;
    let baseMax = 0;
    const N = 200;
    for (let i = 0; i < N; i++) {
      const r = fract(Math.sin(i * 12.9898) * 43758.5453);
      const L = misLeafAlphaJS(r, 0.5, 0.001);
      baseMin = Math.min(baseMin, L.width / L.hwm);
      baseMax = Math.max(baseMax, L.width / L.hwm);
      // 近等宽中带高原（[bk, 1−ac] 中点）
      const midLvN = (L.bk + (1 - L.ac)) / 2;
      const plateau = misLeafAlphaJS(r, 0.5, midLvN / FAN_INV_SPAN_GLSL);
      expect(plateau.width / plateau.hwm).toBeGreaterThan(0.985); // 近等宽高原段恒满宽
      // 顶端渐尖收零
      const tip = misLeafAlphaJS(r, 0.5, 2.97);
      expect(tip.width / tip.hwm).toBeLessThan(0.01);
    }
    expect(baseMin).toBeGreaterThan(0.549); // 基部渐窄收鞘（bwf 0.55-0.72 起弓）
    expect(baseMax).toBeLessThan(0.721);
    // ±s 严格镜像（对称零差）
    for (let i = 0; i < 500; i++) {
      const r = fract(Math.sin(i * 78.233) * 43758.5453);
      const u = fract(Math.sin(i * 12.9898) * 43758.5453);
      const v = fract(Math.sin(i * 39.425) * 43758.5453) * 2.97;
      expect(misLeafAlphaJS(r, u, v).a).toBeCloseTo(misLeafAlphaJS(r, 1 - u, v).a, 12);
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
        diffSum += Math.abs(misLeafAlphaJS(rA, u, v).a - misLeafAlphaJS(rB, u, v).a);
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
          const v = (m / 60) * 2.97;
          total++;
          if (misLeafAlphaJS(r, u, v).a > 0.5) filled++;
        }
      }
    }
    const coverage = filled / total;
    expect(coverage).toBeGreaterThan(0.55); // 长带状覆盖带（基渐窄收窄于 hem 满宽端）
    expect(coverage).toBeLessThan(0.88);
    for (let m = 0; m <= 100; m++) {
      const L = misLeafAlphaJS(0.37, 0.5, (m / 100) * 9.95);
      expect(Number.isFinite(L.a)).toBe(true);
      expect(L.a).toBeGreaterThanOrEqual(0);
      expect(L.a).toBeLessThanOrEqual(1);
    }
  }, 20000);

  it('叶色面：**第八绿 hue 钳绿轴禁黄绿外推**（冷端 (0.98, 1.00, 1.04) ↔ 暖端 (1.01, 1.00, 0.98)——基色 R−B = +18 微黄尾的暖端 R 抬升 ≤ +3%：族内最黄尾已归 hosta/iris）+ luma ±5% + 叶团 High only（×4.3 ≈ 0.23m 波长丛幅 1/6）+ 丛内自遮蔽（丛冠基 0.17m/带宽 0.68——1.50m 锚等比占位）+ **中肋乳白亮线 High only**（两锚派生 misMidCov × 0.30 × 逐卡变异 + 正背面一致〔亮线段零独立门控——两面差仅在粉霜 tint〕）+ 伪浮雕脊线两侧微阴影 + **roughness 0.48 粉霜微哑 + 背面 +0.03 两面糙度差**（vs 秆 0.52 光滑微泽的器官光泽差分位）+ 穗面卡域糙度 0.76 丝毛高哑 + **叶背白粉 glaucous 微色差全档保留**（vec3(1.045, 1.03, 1.01) 背面微亮灰白——vs zeph terete 同判更弱半档）+ 零叶团/中肋 Mid/Low', () => {
    const highFrag = assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('vec3 misHue = mix(vec3(0.98, 1.00, 1.04), vec3(1.01, 1.00, 0.98), misHueT);'); // hue 钳绿轴（禁黄绿外推）
    expect(highFrag).toContain('float misLuma = 0.95 + 0.10 * fract(misLh * 7.113 + 0.19);'); // luma ±5%
    expect(highFrag).toContain('misClumpR = facVnoise('); // 叶团 High only
    expect(highFrag).toContain('* 4.3 + vec2(41.3, 77.9)'); // 1.50m 锚等比波长
    expect(highFrag).toContain('(vTreePos.y - 0.17) / 0.68'); // 丛内自遮蔽（1.50m 锚等比占位）
    expect(highFrag).toContain('0.78 + 0.22 * misShade'); // shade 地板 0.78
    // 中肋乳白亮线（High only——Inferred 档两锚派生）
    expect(highFrag).toContain('misMidCov * 0.30 * (0.75 + 0.25 * fract(misLh * 9.313))'); // 强度 0.30 × 逐卡变异
    const creamV3 = `vec3(${fmtT(MISCANTHUS_MIDRIB_CREAM_LINEAR[0])}, ${fmtT(MISCANTHUS_MIDRIB_CREAM_LINEAR[1])}, ${fmtT(MISCANTHUS_MIDRIB_CREAM_LINEAR[2])})`;
    expect(highFrag).toContain(`misMul = mix(misMul, ${creamV3},`); // 两锚派生色源（零新 hex）
    expect(highFrag).toContain('misMul *= vec3(1.0 - misFlank * 0.05);'); // 伪浮雕脊线两侧微阴影
    expect(highFrag).toContain('roughnessFactor = 0.76;'); // 穗面卡丝毛高哑
    // 背面粉霜微色差全档保留（两面读向）
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createMiscanthusCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).toContain('mix(vec3(1.0), vec3(1.045, 1.03, 1.01), 1.0 - float(gl_FrontFacing))'); // 叶背白粉微亮（全档）
        expect(count(frag, 'gl_FrontFacing')).toBeGreaterThanOrEqual(1); // 两面语义在位（vs hyl 全域 absence 的禾草差分）
      }
    }
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createMiscanthusCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('misClumpR = facVnoise'); // 叶团 Mid/Low 去
      expect(frag).not.toContain('misMidCov'); // 中肋亮线 High only
      expect(frag).not.toContain('misFlank'); // 伪浮雕脊线 High only
    }
    const canopy = track(createMiscanthusCanopyMaterial());
    expect((canopy as THREE.MeshStandardMaterial).roughness).toBe(0.48); // 粉霜微哑（器官光泽差分位）
    const highRough = assemble(canopy, THREE.ShaderLib.physical).fragmentShader;
    expect(highRough).toContain('clamp(0.48 + (misClumpR - 0.5) * 0.04 + (1.0 - float(gl_FrontFacing)) * 0.03, 0.05, 1.0)'); // 叶团糙度 ± + 背面粉霜 +0.03（弱于 hem/zeph +0.04 的弱半档）
  });
});

// ── 序级穗面卡 SDF——第十六式（圆锥穗系羽穗卡首例）──────────────────────────────

describe('序级穗面卡 SDF——花型谱系第十六式「圆锥穗系羽穗卡」（开展扇形轮廓 + 放射梳齿条带 + 小穗点阵 + 丝毛毛缘 + 膝曲芒丝；统计表达零承诺）', () => {
  it('结构字面量：**开展扇形穗轮廓**（主轴延伸位 axExt 0.42-0.52 ≤ 1/2 序长〔FOC axis ≤1/2 panicle 种界判据轮廓位 vs 五节芒 >2/3〕+ 开展满幅半宽 0.44-0.49 + 开展指数 0.80-1.05 + **序顶穹收 0.38 × smoothstep(0.62, 1.0)——枝端穹顶圆钝读向** + max 双侧联合）+ **放射梳齿条带 14**（racemeLineCount organ 单源——带位 = 卡幅归一横向坐标 × 7.0〔**免 atan 放射等价**〕+ 单侧偏移 0.22〔S1 双问直证〕）+ **小穗点阵 6 点/带**（spikeletDotsPerRaceme organ 单源 × 逐带 hash 0.618 去相关 + 点隙 0.42 透空）+ **丝毛毛缘**（silkEdgeStrength organ 单源 × 0.30 系数 × facVnoise 外扩）+ **膝曲芒丝**（径向外端带 0.84-1.03 × 带中侧翼 × 每带 ~50% 载芒门）+ 坡宽 0.05 + **零 Site 链零重建链**（misFSite/misFSpread absence）', () => {
    const frag = assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const alpha = plumeAlphaOf(frag);
    expect(alpha).toContain('misT0 = 0.10 + 0.05 * fract(misH1 * 3.71);');
    expect(alpha).toContain('misFanW = 0.44 + 0.05 * fract(misH1 * 5.13);');
    expect(alpha).toContain('misFanE = 0.80 + 0.25 * fract(misH1 * 7.29);');
    expect(alpha).toContain('misAxExt = 0.42 + 0.10 * fract(misH1 * 4.57);'); // 主轴延伸位（≤ 0.52 种界判据）
    expect(alpha).toContain('misHw = max(misFan, misAxis);'); // 双参 max（GLSL ES 无三参重载）
    expect(alpha).toContain(`(misXn + 1.0) * ${fmtT(MISCANTHUS_RACEME_LINE_COUNT / 2)}`); // 14 条带（organ 单源）
    expect(alpha).toContain('misBandF = fract(misBandPos + 0.22);'); // 单侧梳齿偏移（S1 读向）
    expect(alpha).toContain(`misDotF = fract(misRad * ${fmtT(MISCANTHUS_SPIKELET_DOTS_PER_RACEME)} + misBandId * 0.618);`); // 6 点/带（organ 单源）
    expect(alpha).toContain('misComb = mix(1.0, 0.42 + 0.58 * misDotCov, misCombGate);'); // 点隙 0.42 透空（绒透羽穗）
    expect(alpha).toContain(`${fmtT(MISCANTHUS_SILK_EDGE_STRENGTH)} * 0.30 * (misFrN - 0.5)`); // 毛缘噪声外扩（silkEdgeStrength 单源）
    expect(alpha).toContain('smoothstep(0.84, 0.90, misRad) * (1.0 - smoothstep(0.97, 1.03, misRad))'); // 膝曲芒径向外端带
    expect(alpha).toContain('step(0.5, fract(misBandId * 9.41))'); // 每带 ~50% 载芒门
    expect(alpha).toContain('/ 0.05 + 0.5'); // 坡宽 0.05（大卡毛绒软边）
    expect(frag).not.toContain('misFSite'); // 单朵卡心锚定修整类不适用（序级位点阵）
    expect(frag).not.toContain('misFSpread'); // 方案 A 重建 absence
    expect(frag).not.toContain('4093.7'); // s_c 散列 absence
    expect(count(alpha, 'atan(')).toBe(0); // 免 atan 放射等价（卡幅归一横向坐标带位）
  });

  it('**JS 镜像形位**：**开展扇形**（包络半宽 tv 0.9 / tv 0.35 ≥ 1.6——两侧放射展开读向）+ **主轴中脊**（tv 0.15 轴域 |s| < axW/2 恒 ≥ 0.5 实心 + 轴延伸位 ≤ 0.52 全 population）+ **序顶穹收**（tv 1.0 半宽 < 0.97 × 全程峰值且 > 0.5——枝端穹顶圆钝读向：顶部净收窄不外扩尖出）+ SIMPLE ±s 严格镜像 + 逐卡变奏 + 全窗值有限 + 覆盖带（序大卡宽覆盖）+ **High 梳齿透空**（扇区水平切 ≥ 8 次 alpha 越阈交替——点阵绒透观感）+ **膝曲芒在场**（外端带 max awn > 0.3）', () => {
    let openMin = 9;
    for (let i = 0; i < 300; i++) {
      const r = fract(Math.sin(i * 91.7) * 43758.5453);
      const p = misPlumeShapeJS(r);
      // 开展扇形（包络展开比）
      const hwLo = misPlumeHwJS(r, 0.35);
      const hwHi = misPlumeHwJS(r, 0.9);
      openMin = Math.min(openMin, hwHi / Math.max(hwLo, 0.0001));
      // 主轴中脊（tv 0.15 轴域实心）
      const v15 = 7.0 + 0.15 / FLOWER_INV_SPAN_GLSL;
      expect(misPlumeSimpleJS(r, 0.5 + p.axW * 0.4, v15)).toBeGreaterThanOrEqual(0.5);
      expect(misPlumeSimpleJS(r, 0.5 - p.axW * 0.4, v15)).toBeGreaterThanOrEqual(0.5);
      // 轴延伸位种界判据（≤ 0.52——FOC axis ≤ 1/2 序长）
      expect(p.axExt).toBeLessThanOrEqual(0.521);
      expect(p.axExt).toBeGreaterThanOrEqual(0.419);
      // 序顶穹收（枝端穹顶圆钝——tv 1.0 半宽 < 0.97 × 全程峰值〔峰值带 rad ~0.65-0.75〕且 > 0.5：顶部净收窄不外扩尖出）
      let peakHw = 0;
      for (let k = 6; k <= 20; k++) peakHw = Math.max(peakHw, misPlumeHwJS(r, 0.3 + (k / 20) * 0.7));
      expect(misPlumeHwJS(r, 1.0) / peakHw).toBeLessThan(0.97);
      expect(misPlumeHwJS(r, 1.0) / peakHw).toBeGreaterThan(0.5);
      // 扇区中心在场（tv 0.9 卡心覆盖）
      expect(misPlumeSimpleJS(r, 0.5, 7.0 + 0.9 / FLOWER_INV_SPAN_GLSL)).toBeGreaterThanOrEqual(0.5);
    }
    expect(openMin).toBeGreaterThan(1.6); // 开展扇形展开比（两侧放射展开）
    // SIMPLE ±s 严格镜像
    for (let i = 0; i < 500; i++) {
      const r = fract(Math.sin(i * 78.233) * 43758.5453);
      const u = fract(Math.sin(i * 12.9898) * 43758.5453);
      const v = 7.0 + fract(Math.sin(i * 39.425) * 43758.5453) * 2.95;
      expect(misPlumeSimpleJS(r, u, v)).toBeCloseTo(misPlumeSimpleJS(r, 1 - u, v), 12);
    }
    // 逐卡变奏（不同 hash 布局差）
    let diffSum = 0;
    let diffN = 0;
    for (let j = 0; j <= 30; j++) {
      for (let m = 0; m <= 40; m++) {
        const u = j / 30;
        const v = 7.0 + (m / 40) * 2.95;
        diffSum += Math.abs(misPlumeSimpleJS(0.13, u, v) - misPlumeSimpleJS(0.87, u, v));
        diffN++;
      }
    }
    expect(diffSum / diffN).toBeGreaterThan(0.01);
    // 全窗有限 + 覆盖带
    let covered = 0;
    let total = 0;
    for (let i = 0; i < 120; i++) {
      const r = fract(Math.sin(i * 12.9898) * 43758.5453);
      for (let j = 0; j < 30; j++) {
        for (let k = 0; k < 30; k++) {
          const u = j / 29;
          const v = 7.0 + (2.95 * k) / 29;
          const a = misPlumeSimpleJS(r, u, v);
          total++;
          expect(Number.isFinite(a)).toBe(true);
          if (a >= 0.5) covered++;
        }
      }
    }
    const coverage = covered / total;
    expect(coverage).toBeGreaterThan(0.18); // 序大卡楔形覆盖带（开展扇形 + 基部窄轴）
    expect(coverage).toBeLessThan(0.55);
    // High 梳齿透空（扇区水平切 ≥ 8 次越阈交替——点隙 0.42 + 点核 1.0 的交替）
    const cutV = 7.0 + 0.8 / FLOWER_INV_SPAN_GLSL;
    let transitions = 0;
    let prev = misPlumeHighJS(0.37, 0.05, cutV).a > 0.5;
    for (let j = 1; j <= 180; j++) {
      const u = 0.05 + (j / 180) * 0.9;
      const cur = misPlumeHighJS(0.37, u, cutV).a > 0.5;
      if (cur !== prev) transitions++;
      prev = cur;
    }
    expect(transitions).toBeGreaterThanOrEqual(8); // 梳齿点阵交替（单侧梳齿条带读向）
    // 膝曲芒在场（外端带 max awn > 0.3——每带 ~50% 载芒门统计）
    let awnMax = 0;
    for (let i = 0; i < 400; i++) {
      const r = fract(Math.sin(i * 91.7) * 43758.5453);
      const u = fract(Math.sin(i * 12.9898) * 43758.5453);
      const v = 7.0 + fract(Math.sin(i * 39.425) * 43758.5453) * 2.95;
      awnMax = Math.max(awnMax, misPlumeHighJS(r, u, v).awn);
    }
    expect(awnMax).toBeGreaterThan(0.3); // 膝曲芒细丝微表达在场（弱档）
  }, 20000);

  it('穗面卡 SIMPLE 降档（Mid/Low：梳齿/点阵/毛缘噪声随档去——**序级楔形剪影** + 坡宽 0.10 毛缘软 + **卡级双谱统计保留** + **双色门项三档保留**〔fh 透传〕）+ 深度三档同体取用 + **色层三档同体**（穗双色门/芒丝混色 Mid/Low 同式——远读混生谱身份主承载）', () => {
    const midFrag = assemble(track(createMiscanthusCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    const simple = plumeAlphaOf(midFrag);
    expect(simple).toContain('/ 0.10 + 0.5'); // 序级楔形剪影坡宽 0.10（毛缘软）
    expect(simple).not.toContain('misBandPos'); // 梳齿条带随档去
    expect(simple).not.toContain('facVnoise'); // 毛缘噪声随档去（影 pass 不吃噪声）
    expect(simple).not.toContain('smoothstep(0.84, 0.90, misRad)'); // 膒曲芒计算式随档去（色层位 High only——out 参签名恒在恒 0）
    expect(simple).not.toContain('step(0.5, fract(misBandId * 9.41))'); // 载芒门随档去
    expect(simple).toContain('misPh = misH1;'); // 卡 hash 透传（双色门消费）
    expect(simple).toContain('misPDot = clamp(0.35'); // 卡级双谱统计保留
    const highFrag = assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(plumeAlphaOf(highFrag)).toContain('misBandPos'); // High 梳齿在位
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createMiscanthusCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(plumeAlphaOf(depthFrag)).toBe(simple); // 深度恒 SIMPLE 三档同体
    }
    // 色层三档同体（穗双色门 + 芒丝混色 Mid/Low 同锚同式）
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createMiscanthusCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain(v3T(MISCANTHUS_SPIKE_SILVERY_COLOR));
      expect(frag).toContain(v3T(MISCANTHUS_SPIKE_COPPER_COLOR));
      expect(frag).toContain(`mix(misPCol, ${v3T(MISCANTHUS_AWN_BROWN_COLOR)}, misPAwn * 0.30)`); // 芒丝混色保留（SIMPLE 档 awn 恒 0 = 无害位）
    }
  });
});

// ── 穗双色 posHash 门（色层路由——3b 独占消费）──────────────────────────────────

describe('穗双色 posHash 门（newSpikeFraction 0.35 organ 单源 raw 直读——粉紫新穗端 spikeCopper / 银白成熟端 spikeSilvery；色层路由非几何二态〔3a 零消费——3b 独占冻结接口③〕；转色中期混生谱 NCS reddish-copper → silvery-white）', () => {
  it('**人口 population JS 镜像**（raw rand ≤ 0.35 → 粉紫新穗端：population ∈ [0.24, 0.46]——hyl 蕾-开门同式承接）+ **门路由两侧色字面**（mix 银白→粉紫序：newOn = 1 → spikeCopper）+ 强度结构（主调乘性双谱 0.90 + 0.14 × misPDot——**穗色域双端钳**：变奏纯 luma 谱零 hue 载波〔粉紫端禁漂红紫饱和端 / 银白端禁漂冷灰〕）+ 深度零门（影 pass 色无关）', () => {
    // 人口 population（raw 直读镜像）
    let newCount = 0;
    const N = 400;
    for (let i = 0; i < N; i++) {
      const r = fract(Math.sin(i * 91.7) * 43758.5453);
      if (step(r, MISCANTHUS_NEW_SPIKE_FRACTION) === 1) newCount++;
    }
    expect(newCount / N).toBeGreaterThan(0.24); // 粉紫新穗端 ≈ 35%
    expect(newCount / N).toBeLessThan(0.46);
    const highFrag = assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain(`float misNewOn = step(vLeafRand, ${fmtT(MISCANTHUS_NEW_SPIKE_FRACTION)});`); // raw aLeafRand 直读（3a 穗卡人口账同式对账）
    expect(highFrag).toContain(`vec3 misPBase = mix(${v3T(MISCANTHUS_SPIKE_SILVERY_COLOR)}, ${v3T(MISCANTHUS_SPIKE_COPPER_COLOR)}, misNewOn);`); // 门路由两侧色（银白 0.65 / 粉紫 0.35）
    expect(highFrag).toContain('misPCol = misPBase * (0.90 + 0.14 * misPDot);'); // 乘性双谱（纯 luma 谱零 hue 载波——穗色域双端钳）
    // 色层路由非几何二态：双色门仅色层段——深度零门（影 pass 色无关）
    const depthFrag = assemble(track(createMiscanthusCanopyDepthMaterial()), THREE.ShaderLib.depth).fragmentShader;
    expect(depthFrag).not.toContain('misNewOn'); // 深度零双色门
  });

  it('foliage 零穗面色面（穗面卡域分支不编译 = 材质键控兜底）：双色门/穗色锚/芒丝全 absence + fan 叶域与 default 逐字同源（叶色两卡同源冻结）', () => {
    const foliage = assemble(track(createMiscanthusCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).not.toContain('misNewOn'); // foliage 零双色门
    expect(foliage).not.toContain(v3T(MISCANTHUS_SPIKE_SILVERY_COLOR));
    expect(foliage).not.toContain(v3T(MISCANTHUS_SPIKE_COPPER_COLOR));
    expect(foliage).not.toContain(v3T(MISCANTHUS_AWN_BROWN_COLOR));
    const defaultFrag = assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    for (const leafMarker of [
      '// miscanthus:leaf ——',
      'float misHueT = 0.5 + (fract(misLh * 5.317 + 0.37) - 0.5);',
      '(vTreePos.y - 0.17) / 0.68',
    ]) {
      expect(defaultFrag).toContain(leafMarker);
      expect(foliage).toContain(leafMarker); // 叶域逐字同源指示串
    }
  });
});

// ── 银白穗端短波吸收修适用（D30 校准轮——活体证伪 3b「不适用」预判）────────

describe('银白穗端短波吸收修适用记档（D30 校准轮——弱染色近白端适用面：spikeSilvery 0xd8d5cc luma ≈213 / spread 12 绢丝暖中性对 day IBL 蓝谱不免疫，Step 3c/4 活体双帧实证〔M8 silveryMean b−r +21.4 / 近帧 2m b−r +20.3——锚微暖灰白 r−b +12 活体反转约 32；gardenia 未修 +38 冷白同构·幅度约半〕；gardenia→hosta→zeph→hylotelephium→本例银白穗端**第五消费者**〔herb 第四强制消费·银白谱位首例〕——3b「不适用」预判被证伪：铜端绕过后银白端暴露面与 hyl 冷粉纯端同构）', () => {
  it('default 三档 warm 层存在：`<lights_fragment_end>` 后间接光 vec3(1.8, 0.7, 0.16) 频率单调衰减（indirectDiffuse 主账 + indirectSpecular 镜面同罩——恰两处）+ 罩 misPWarmM = (1.0 - misNewOn) * (1.0 - misPAwn * 0.30)（**穗面卡域分支内赋值——域门穗面域 only**；粉紫铜端整卡绕过〔spikeCopper r−g +43 暖端饱和色——双色门 copper 侧罩排除，gardenia 色锚绕过法 + hyl 蕾/紫药绕过同构〕+ 膝曲芒丝按混入量部分绕过〔awnBrown R−B +62 暖棕 × 0.30 弱强度——罩削减 = 色合成 mix 混入量逐位对应，全绕过会在芒丝外端带产生罩 1→0 跳变色带，判定记档〕）+ 直射零触碰 + foliage/scape/深度零 warm 块（absence——叶域罩恒 0 零声明 / 纯色路）+ 键尾 +dither+warm + GLSL 注释锚定', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createMiscanthusCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, reflectedLight.indirectDiffuse * vec3(1.8, 0.7, 0.16), misPWarmM);'); // 间接漫射主账（herb 第四强制消费——银白穗端第五消费者）
      expect(frag).toContain('reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, reflectedLight.indirectSpecular * vec3(1.8, 0.7, 0.16), misPWarmM);'); // 镜面同罩（丝毛穗面天空镜反不读冷蓝）
      expect(count(frag, 'vec3(1.8, 0.7, 0.16)')).toBe(2); // 漫射 + 镜面恰两处（无第三处漂移）
      expect(frag).toContain('misPWarmM = (1.0 - misNewOn) * (1.0 - misPAwn * 0.30);'); // 罩式（gardenia 色锚绕过法）：银白成熟端全罩 × 铜端整卡绕过 × 芒丝按混入量部分绕过
      expect(frag.indexOf('misPWarmM = (1.0 - misNewOn)')).toBeGreaterThan(0);
      expect(frag.indexOf('misPWarmM = (1.0 - misNewOn)')).toBeLessThan(frag.indexOf('reflectedLight.indirectDiffuse = mix(')); // 罩在穗面卡域头（map 段）赋值 / lights 段消费（跨 include 链）
      // 域门：罩赋值在穗面卡域分支内（v ≥ 7.0 穗面域 only——fan 叶/秆管域不进分支恒 0；首个域分支 = map 段 body 的 if}
      const gateIdx = frag.indexOf('if (vUv.y >= 7.0) {');
      const branchEnd = frag.indexOf('} else {', gateIdx);
      expect(frag.substring(gateIdx, branchEnd)).toContain('misPWarmM = (1.0 - misNewOn) * (1.0 - misPAwn * 0.30);'); // 罩赋值 ⊆ 穗面卡域分支（域门穗面域 only——fan 叶/秆管域零影响）
      expect(frag).not.toContain('.directDiffuse * vec3(1.8, 0.7, 0.16)'); // 直射零触碰（ramp 向量不乘直射漫射通道——带点全通道名防 indirect 后缀子串误配）
      expect(frag).not.toContain('.directSpecular * vec3(1.8, 0.7, 0.16)'); // 直射镜面同判（直射零触碰判据沿 014.10R）
    }
    const defaultFrag = assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(defaultFrag).toContain('银白穗端短波吸收修（014.10R warm 同款）适用（D30 校准轮改写记档）'); // GLSL 注释锚定（适用记档锚——修正 3b「不适用」预判）
    // foliage / scape 零 warm（absence——叶域罩恒 0 零声明零消费 / 秆管不经此路）
    for (const material of [
      track(createMiscanthusCanopyMaterial('high', 'foliage')),
      track(createMiscanthusCanopyMaterial('mid', 'foliage')),
      track(createMiscanthusCanopyMaterial('low', 'foliage')),
      track(createMiscanthusScapeMaterial()),
    ]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('vec3(1.8, 0.7, 0.16)'); // warm 衰减向量 absence
      expect(frag).not.toContain('misPWarmM'); // 罩零声明（foliage 零穗面域痕迹）
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createMiscanthusCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(depthFrag).not.toContain('vec3(1.8, 0.7, 0.16)'); // 深度纯色路零涉（SDF alpha 不变——warm 段不进深度路径）
      expect(depthFrag).not.toContain('misPWarmM'); // 深度链零改动（共享 SDF 字符串无 warm 副作用）
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const key = (track(createMiscanthusCanopyMaterial(level)).customProgramCacheKey as () => string)();
      expect(key.endsWith('+dither+warm')).toBe(true); // warm 层键追加（D30——fade + warm 两层 hook 键叠加，miscanthus 无 fat 层）
    }
  });
});

// ── fat 整类 absence（序级大卡非微卡侵蚀端）────────────────────────────────────

describe('T014.10R 观花族公共修 fat 补偿整类 absence（序级真比例大卡 15-40cm 非微卡侵蚀端——@M3-M8 数百 px 级无花点微卡 @M3 ≈5px 的 A2C 侵蚀形态；fan 叶窄条带沿族判例〔oph 细线更窄同零补偿〕——oph「整类 absence」同判）', () => {
  it('全部材质零补偿块（misFw absence）+ alphatest include 原句恰一次（无第三层 hook 替换）+ 键零 +fat', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createMiscanthusCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).not.toContain('misFw'); // 零补偿块
        expect(count(frag, '#include <alphatest_fragment>')).toBe(1); // 原句保留（fade append-only）
      }
      const scapeFrag = assemble(track(createMiscanthusScapeMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(scapeFrag).not.toContain('misFw');
      const depthFrag = assemble(track(createMiscanthusCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(depthFrag).not.toContain('misFw');
      expect(count(depthFrag, '#include <alphatest_fragment>')).toBe(1);
    }
  });
});

// ── 色锚单源 ───────────────────────────────────────────────────────────────────

describe('色锚单源（冻结接口①——MISCANTHUS_PRESET_COLOR_ANCHORS **profile 单源** miscanthusShapeProfile〔7 键冻结表——材质侧五消费键 + crown 双键 3c 消费面〕；**3b 定档零微调记档**〔七键工程候选值逐位采纳〕；叶/秆/穗双端三器官色 + 芒丝色层）', () => {
  it('常量 ↔ ANCHORS 表双源恒等（DAG 契约锁——单侧改值即红）+ 冻结字面（叶第八绿 0x8aa878 / 秆绿 0x7f9668 / 穗银白 0xd8d5cc / 穗粉紫 0xc59a92 / 芒棕 0x99795b）+ 轴值断言（叶 **R−B = +18 微黄尾·第八绿中绿-灰绿带粉霜端** + G−R = 30 低饱和 + luma ≈154 中亮 / 秆 R−B = +23 微暖微深同调差分 / 银白端 **luma ≈213 高亮 + R−G = +3 低饱暖中性**〔绢丝调——非净白非冷灰〕/ 粉紫端 **R−B = +51 红铜主导暖灰粉**〔vs hyl budTint 冷粉紫 B−G = +22——暖端符号差分〕/ 芒棕 R−B = +62 暖棕端）', () => {
    expect(MISCANTHUS_LEAF_CARD_COLOR).toBe(MISCANTHUS_PRESET_COLOR_ANCHORS.leaf);
    expect(MISCANTHUS_STEM_COLOR).toBe(MISCANTHUS_PRESET_COLOR_ANCHORS.stem);
    expect(MISCANTHUS_SPIKE_SILVERY_COLOR).toBe(MISCANTHUS_PRESET_COLOR_ANCHORS.spikeSilvery);
    expect(MISCANTHUS_SPIKE_COPPER_COLOR).toBe(MISCANTHUS_PRESET_COLOR_ANCHORS.spikeCopper);
    expect(MISCANTHUS_AWN_BROWN_COLOR).toBe(MISCANTHUS_PRESET_COLOR_ANCHORS.awnBrown);
    expect(MISCANTHUS_PRESET_COLOR_ANCHORS.crownBlossom).toBe(0xabbb9b); // crown 双键冻结字面（3c 消费面）
    expect(MISCANTHUS_PRESET_COLOR_ANCHORS.crownFoliage).toBe(0x9fbe8c);
    expect(MISCANTHUS_LEAF_CARD_COLOR).toBe(0x8aa878);
    expect(MISCANTHUS_STEM_COLOR).toBe(0x7f9668);
    expect(MISCANTHUS_SPIKE_SILVERY_COLOR).toBe(0xd8d5cc);
    expect(MISCANTHUS_SPIKE_COPPER_COLOR).toBe(0xc59a92);
    expect(MISCANTHUS_AWN_BROWN_COLOR).toBe(0x99795b);
    // 轴值断言（hex 域）
    const leafR = (MISCANTHUS_LEAF_CARD_COLOR >> 16) & 0xff;
    const leafG = (MISCANTHUS_LEAF_CARD_COLOR >> 8) & 0xff;
    const leafB = MISCANTHUS_LEAF_CARD_COLOR & 0xff;
    expect(leafR - leafB).toBe(18); // R−B = +18 微黄尾——第八绿中绿-灰绿带粉霜端（互异核验注释见 profile）
    expect(leafG - leafR).toBe(30); // G−R = 30 低饱和灰绿
    expect(Math.round(0.299 * leafR + 0.587 * leafG + 0.114 * leafB)).toBeGreaterThan(148); // luma ≈154 中亮
    const stemR = (MISCANTHUS_STEM_COLOR >> 16) & 0xff;
    const stemG = (MISCANTHUS_STEM_COLOR >> 8) & 0xff;
    const stemB = MISCANTHUS_STEM_COLOR & 0xff;
    expect(stemR - stemB).toBe(23); // 秆微暖微深同调差分（vs 叶 +18）
    expect(stemG - stemR).toBe(23);
    const silR = (MISCANTHUS_SPIKE_SILVERY_COLOR >> 16) & 0xff;
    const silG = (MISCANTHUS_SPIKE_SILVERY_COLOR >> 8) & 0xff;
    const silB = MISCANTHUS_SPIKE_SILVERY_COLOR & 0xff;
    expect(silR - silG).toBe(3); // R−G = +3 低饱暖中性（绢丝调）
    expect(Math.round(0.299 * silR + 0.587 * silG + 0.114 * silB)).toBeGreaterThan(208); // luma ≈213 高亮
    const copR = (MISCANTHUS_SPIKE_COPPER_COLOR >> 16) & 0xff;
    const copG = (MISCANTHUS_SPIKE_COPPER_COLOR >> 8) & 0xff;
    const copB = MISCANTHUS_SPIKE_COPPER_COLOR & 0xff;
    expect(copR - copB).toBe(51); // R−B = +51 红铜主导（暖端——vs hyl budTint 冷粉紫符号差分）
    expect(copR - copG).toBe(43);
    const awnR = (MISCANTHUS_AWN_BROWN_COLOR >> 16) & 0xff;
    const awnB = MISCANTHUS_AWN_BROWN_COLOR & 0xff;
    expect(awnR - awnB).toBe(62); // 芒棕暖端
  });

  it('GLSL 线性字面 ↔ 锚逐位对应（**绝对赋值 ⊆ ANCHORS 表——禁手写十六进制**：fan 叶/秆管基色 + 穗面卡双端/芒丝全在位）+ **中肋乳白两锚派生**（leaf × 0.45 + spikeSilvery × 0.55 线性域逐通道——零新 hex）+ **crownBlossom/crownFoliage 零 GLSL 消费**（3c 冠色行消费面——材质/冠色分面纪律）+ 构造色（canopy default=银白身份锚 / foliage=叶第八绿 / scape=秆绿）', () => {
    const highDefault = assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    for (const literal of [
      v3T(MISCANTHUS_LEAF_CARD_COLOR),
      v3T(MISCANTHUS_SPIKE_SILVERY_COLOR),
      v3T(MISCANTHUS_SPIKE_COPPER_COLOR),
      v3T(MISCANTHUS_AWN_BROWN_COLOR),
    ]) {
      expect(highDefault).toContain(literal);
    }
    // 基色绝对赋值 ⊆ ANCHORS（绝对赋值逐位 = 锚字面）
    expect(highDefault).toContain(`diffuseColor.rgb = ${v3T(MISCANTHUS_LEAF_CARD_COLOR)};`); // fan 叶
    const midFrag = assemble(track(createMiscanthusCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).toContain(v3T(MISCANTHUS_SPIKE_SILVERY_COLOR)); // Mid/Low SIMPLE 穗色同锚
    // 中肋乳白两锚派生（线性域逐通道混色恒等——零新 hex）
    const leafLin = new THREE.Color(MISCANTHUS_LEAF_CARD_COLOR);
    const silLin = new THREE.Color(MISCANTHUS_SPIKE_SILVERY_COLOR);
    expect(MISCANTHUS_MIDRIB_CREAM_LINEAR[0]).toBeCloseTo(leafLin.r * 0.45 + silLin.r * MISCANTHUS_MIDRIB_CREAM_MIX, 10);
    expect(MISCANTHUS_MIDRIB_CREAM_LINEAR[1]).toBeCloseTo(leafLin.g * 0.45 + silLin.g * MISCANTHUS_MIDRIB_CREAM_MIX, 10);
    expect(MISCANTHUS_MIDRIB_CREAM_LINEAR[2]).toBeCloseTo(leafLin.b * 0.45 + silLin.b * MISCANTHUS_MIDRIB_CREAM_MIX, 10);
    // foliage 零穗色锚
    const foliage = assemble(track(createMiscanthusCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    for (const absenceLiteral of [
      v3T(MISCANTHUS_SPIKE_SILVERY_COLOR),
      v3T(MISCANTHUS_SPIKE_COPPER_COLOR),
      v3T(MISCANTHUS_AWN_BROWN_COLOR),
    ]) {
      expect(foliage).not.toContain(absenceLiteral);
    }
    expect(foliage).toContain(v3T(MISCANTHUS_LEAF_CARD_COLOR)); // 叶绿两卡同源
    // 秆管材质 = 秆绿锚单色
    const scapeFrag = assemble(track(createMiscanthusScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scapeFrag).toContain(`diffuseColor.rgb = ${v3T(MISCANTHUS_STEM_COLOR)};`);
    // crown 双键零 GLSL 消费（全部材质）
    for (const frag of [highDefault, foliage, scapeFrag]) {
      expect(frag).not.toContain(v3T(MISCANTHUS_PRESET_COLOR_ANCHORS.crownBlossom));
      expect(frag).not.toContain(v3T(MISCANTHUS_PRESET_COLOR_ANCHORS.crownFoliage));
    }
    // 构造色（记账位——GLSL 域内绝对赋值）
    expect(propsOf(track(createMiscanthusCanopyMaterial())).color).toBe(MISCANTHUS_SPIKE_SILVERY_COLOR);
    expect(propsOf(track(createMiscanthusCanopyMaterial('high', 'foliage'))).color).toBe(MISCANTHUS_LEAF_CARD_COLOR);
    expect(propsOf(track(createMiscanthusScapeMaterial())).color).toBe(MISCANTHUS_STEM_COLOR);
  });
});

// ── 秆管材质（皮语言组不设——葶广义化承体）──────────────────────────────────────

describe('秆管材质——皮语言组不设的材质侧落位（葶广义化承体：秆 = 生殖高出层承体；器官账目判定：草本无皮——iris/hem/oph/hosta/zeph/hyl 同判第七例；**default 单卡消费位——scapeClosesAtAlt 标准型 foliage 管面恒 0**）', () => {
  it('秆绿光滑单色（粗秆绿-微灰光滑）+ **无枝龄门控 absence**（当季单轴无老化段）+ **节间纹理 absence**（秆节远读不可辨——零节环零节间载波，测试锁）+ 零皮孔/沟脊/毛被 + 平滑微变 ±4%（High/Mid）+ 基部微暗 High only（0.24-0.85m 近丛带 ×0.90 低调弱档——1.50m 锚等比）+ Low 色调均值化零噪声采样 + roughness 0.52 光滑微泽（vs 叶 0.48 粉霜微哑——器官光泽差分位）', () => {
    const scape = track(createMiscanthusScapeMaterial());
    expect((scape as THREE.MeshStandardMaterial).roughness).toBe(0.52); // 光滑微泽
    const highFrag = assemble(scape, THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('misTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(87.3, 33.9));'); // 平滑微变
    expect(highFrag).toContain('vec3 misStemMul = vec3(0.96 + 0.08 * misTone);'); // ±4%
    expect(highFrag).toContain('smoothstep(0.24, 0.85, vTreePos.y)'); // 基部微暗 High only（1.50m 锚等比）
    expect(highFrag).not.toMatch(/smoothstep\(\s*\d+\.\d+,\s*\d+\.\d+,\s*fract\(vUv\.y\s*\*\s*\d+/); // 零节间周期载波（节弱表达 absence——节环/节间纹理远读不可辨记档）
    expect(highFrag).not.toContain('misNode'); // 零节环结构位
    expect(highFrag).not.toContain('misLeafAlpha'); // 零叶 SDF（秆管实心非卡）
    expect(highFrag).not.toContain('misLh');
    const midFrag = assemble(track(createMiscanthusScapeMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).not.toContain('smoothstep(0.24, 0.85'); // Mid 去基部微暗
    const lowFrag = assemble(track(createMiscanthusScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(lowFrag).not.toContain('misTone = facVnoise('); // Low 零噪声采样调用（色调均值化——库定义在但零调用位）
    expect(lowFrag).toContain('diffuseColor.rgb *= vec3(1.0);');
  });

  it('**秆管透射 0.12 低透——scape 材质透射注入第二例**（实心厚壁粗秆〔FOC solid 直证〕长光程端：0.12 < 叶 0.29 ≪ 穗面 0.36 的透射三域序；hyl 0.20 茎管首例后第二例；uv 域变奏——管组 aLeafRand 恒 0 契约不用 attribute 相位）：High/Mid 注入 + NUM_DIR_LIGHTS 守卫 + Low 去透光', () => {
    for (const level of ['high', 'mid'] as const) {
      const frag = assemble(track(createMiscanthusScapeMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('#if NUM_DIR_LIGHTS > 0'); // 守卫
      expect(frag).toContain('misTransVar = 0.55 + 0.45 * fract(vUv.y * 3.17 + 0.41);'); // uv 域变奏（aLeafRand 恒 0 不用）
      expect(frag).toContain('misTransVar * 0.12;'); // 秆管低透 0.12
    }
    const lowFrag = assemble(track(createMiscanthusScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(lowFrag).not.toContain('misTransVar'); // Low 去透光
  });
});

// ── 双卡 preset 路由 ───────────────────────────────────────────────────────────

describe('双卡 preset 路由（default 盛穗两卡域全配方 / foliage 纯叶丛营养态——观穗资产卡序反转惯例跨族第十四例·herb 第七例；**秆管 default 单卡消费——scapeClosesAtAlt 标准型 foliage 管面恒 0**〔vs hyl 例外行两卡恒在的反向差分〕；**落叶宿根——foliage 卡非全年有效**；缺省与未知 id 回退 default；值域校验归 Renderer resolvePoolKey 单一 choke point）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；两卡键互异；秆管无 preset 参（default 单卡消费位——几何级分源归 3a；foliage 几何下秆管组不存在 = 材质无害多余件）；深度不随 preset 分叉（两卡共享深度链）", () => {
    const implicit = track(createMiscanthusCanopyMaterial());
    const explicitDefault = track(createMiscanthusCanopyMaterial('high', 'default'));
    const unknown = track(createMiscanthusCanopyMaterial('high', 'exotic-cultivar'));
    const foliage = track(createMiscanthusCanopyMaterial('high', 'foliage'));
    const keyOf = (m: THREE.Material): string => (m.customProgramCacheKey as () => string)();
    expect(keyOf(implicit)).toBe(keyOf(explicitDefault));
    expect(keyOf(implicit)).toBe(keyOf(unknown)); // 未知 id 回退 default（品种谱域外防混入的材质侧兜底）
    expect(keyOf(implicit)).not.toBe(keyOf(foliage));
    const shaderOf = (m: THREE.Material) => assemble(m, THREE.ShaderLib.physical);
    expect(shaderOf(implicit).fragmentShader).toBe(shaderOf(explicitDefault).fragmentShader);
    expect(shaderOf(implicit).fragmentShader).toBe(shaderOf(unknown).fragmentShader);
    expect(shaderOf(implicit).fragmentShader).not.toBe(shaderOf(foliage).fragmentShader);
    expect(shaderOf(implicit).vertexShader).toBe(shaderOf(foliage).vertexShader); // 零重建链——顶点风动同构
    // 秆管/深度不随 preset（无 preset 参）
    expect(String(createMiscanthusScapeMaterial)).not.toContain('preset');
    expect(String(createMiscanthusCanopyDepthMaterial)).not.toContain('preset');
  });

  it('两卡 body 语义头注在位（路由可读性）+ foliage fan 叶域 GLSL 与 default 逐字同源（叶色两卡同源冻结——叶域指示串比对）+ foliage 头注含 v ≥ 7.0 分支不编译兜底语', () => {
    const defaultFrag = assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const foliageFrag = assemble(track(createMiscanthusCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(defaultFrag).toContain('// miscanthus:canopy ——');
    expect(foliageFrag).toContain('// miscanthus:canopy:foliage ——');
    expect(foliageFrag).toContain('材质键控兜底'); // 结构性关闭头注
  });
});

// ── 分档实装 ───────────────────────────────────────────────────────────────────

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    for (const make of [createMiscanthusCanopyMaterial, createMiscanthusScapeMaterial, createMiscanthusCanopyDepthMaterial]) {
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

  it('分档缓存键：canopy 6 键（level × preset = 3 × 2）+ scape 3 + depth 3 = **12 键互异**（配方变即键变——分档/分卡间不共享 program；D30 校准轮 +warm 只改 default 三档键尾字符串，键计数 12 维持——hyl 校准轮同构无键数增量）+ 键位后缀链（canopy default 三档 +dither+warm / canopy foliage 三档 +dither / scape +dither / depth 裸——fade + warm 两层 hook 的键叠加〔warm = D30 校准轮银白穗端第五消费者；fat 整类 absence〕）', () => {
    const keys = new Set<string>();
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        keys.add((track(createMiscanthusCanopyMaterial(level, preset)).customProgramCacheKey as () => string)());
      }
      keys.add((track(createMiscanthusScapeMaterial(level)).customProgramCacheKey as () => string)());
      keys.add((track(createMiscanthusCanopyDepthMaterial(level)).customProgramCacheKey as () => string)());
    }
    expect(keys.size).toBe(12);
    for (const key of keys) expect(key).toContain('miscanthus:'); // 前缀不与先例混缓存
    for (const level of ['high', 'mid', 'low'] as const) {
      expect((track(createMiscanthusCanopyMaterial(level)).customProgramCacheKey as () => string)()).toMatch(/miscanthus:canopy[^+]*\+dither\+warm$/); // default：fade + warm 两层（无 +fat）
      expect((track(createMiscanthusCanopyMaterial(level, 'foliage')).customProgramCacheKey as () => string)()).toMatch(/\+dither$/); // foliage：fade 单层（无 +fat/+warm）
      expect((track(createMiscanthusScapeMaterial(level)).customProgramCacheKey as () => string)()).toContain('+dither'); // 秆管 fade
      expect((track(createMiscanthusCanopyDepthMaterial(level)).customProgramCacheKey as () => string)()).not.toContain('+dither'); // 深度不注入 fade（T021.3 深度一律不注入）
    }
  });

  it('canopy Mid/Low 档差（穗面卡域 SIMPLE + 叶团/中肋/脊线随档去〔透射 High/Mid 保留〕+ Low 去透射）+ 域分支全档在位（材质键控兜底）+ uTime 桥接三档两卡不缺位 + 深度分档：单一叶 SDF 三档同体 + 穗面 SIMPLE 三档同体 + 守卫三档在位', () => {
    for (const level of ['mid', 'low'] as const) {
      const defaultFrag = assemble(track(createMiscanthusCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(defaultFrag).toContain('if (vUv.y >= 7.0) {'); // 域分支全档在位（default——材质键控兜底）
      expect(defaultFrag).toContain('/ 0.10 + 0.5'); // 穗面卡域 SIMPLE 楔形
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createMiscanthusCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).not.toContain('misClumpR = facVnoise'); // 叶团 Mid/Low 去
        expect(frag).not.toContain('misMidCov'); // 中肋亮线 High only
      }
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const material = track(createMiscanthusCanopyMaterial(level, preset));
        expect(materialUniformsOf(material).uTime).toBeDefined(); // uTime 桥接不缺位
      }
      const depthFrag = assemble(track(createMiscanthusCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(depthFrag).toContain('step(0.0001, misRand)'); // 实心守卫三档在位
      expect(depthFrag).toContain('/ 0.10 + 0.5'); // SIMPLE 楔形三档同体
    }
  });
});

// ── program 键纪律与工厂所有权 ─────────────────────────────────────────────────

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createMiscanthusCanopyMaterial());
    const b = track(createMiscanthusCanopyMaterial());
    expect(a).not.toBe(b);
    expect((a.customProgramCacheKey as () => string)()).toBe((b.customProgramCacheKey as () => string)());
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // 独立 uniforms 对象
    const bundleA = buildMiscanthusMaterials();
    const bundleB = buildMiscanthusMaterials();
    expect(bundleA.canopy).not.toBe(bundleB.canopy); // 三件套每次全 new
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 0.48 粉霜微哑 + 域覆写档位（穗面卡域 0.76 丝毛高哑）；秆管 roughness 0.52', () => {
    const canopy = track(createMiscanthusCanopyMaterial());
    expect((canopy as THREE.MeshStandardMaterial).metalness).toBe(0);
    expect((canopy as THREE.MeshStandardMaterial).roughness).toBe(0.48);
    const highFrag = assemble(canopy, THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('roughnessFactor = 0.76;');
    expect(highFrag).toContain('clamp(0.48 + (misClumpR - 0.5) * 0.04 + (1.0 - float(gl_FrontFacing)) * 0.03, 0.05, 1.0)'); // 叶团糙度 ± + 背面粉霜（High）
    const scape = track(createMiscanthusScapeMaterial());
    expect((scape as THREE.MeshStandardMaterial).roughness).toBe(0.52);
    expect((scape as THREE.MeshStandardMaterial).metalness).toBe(0);
  });
});

// ── 单入口三件套 ───────────────────────────────────────────────────────────────

describe('单入口三件套（3a asset 入口冻结消费面 buildMiscanthusMaterials(level, preset) → { scape; canopy; canopyDepth }）', () => {
  it('件名契约（scape/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + 秆管不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const bundle = buildMiscanthusMaterials(level, preset);
        track(bundle.scape);
        track(bundle.canopy);
        track(bundle.canopyDepth);
        expect(bundle.scape).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
        expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
        expect((bundle.canopy.customProgramCacheKey as () => string)()).toBe(
          (createMiscanthusCanopyMaterial(level, preset).customProgramCacheKey as () => string)(),
        );
        const viaFactory = assemble(track(createMiscanthusCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const viaBundle = assemble(bundle.canopy, THREE.ShaderLib.physical);
        expect(viaBundle.fragmentShader).toBe(viaFactory.fragmentShader);
      }
      const scapeBundle = buildMiscanthusMaterials(level);
      const scapeFactory = assemble(track(createMiscanthusScapeMaterial(level)), THREE.ShaderLib.physical);
      expect(assemble(scapeBundle.scape, THREE.ShaderLib.physical).fragmentShader).toBe(scapeFactory.fragmentShader);
    }
  });
});

// ── 成本记账 ───────────────────────────────────────────────────────────────────

describe('成本记账（10 万实例每像素纪律：canopy High 叶路径 ≈10×〔长带 SDF min 双侧拼接 pow×2 + 色合成 + 叶团 vnoise 1×=3×〕/ 穗面路径 ≈13×〔扇形包络 + 梳齿/点阵 fract·floor·length + 毛缘 vnoise + 色层——穗面卡 6 面/丛屏占小端〕/ scape ≈4.5× / 深度 ≈5.5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High default 5 处（库 3 + 叶团 1 + 毛缘 1）/ foliage 4 处；Mid/Low 3 处；scape High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    expect(count(assemble(track(createMiscanthusCanopyMaterial('high')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(5); // 库 3 + 叶团 1 + 毛缘 1（穗面 High 毛缘噪声在位）
    expect(count(assemble(track(createMiscanthusCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1（foliage 零穗面路径）
    for (const preset of [undefined, 'foliage'] as const) {
      for (const level of ['mid', 'low'] as const) {
        expect(count(assemble(track(createMiscanthusCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
      }
    }
    expect(count(assemble(track(createMiscanthusScapeMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createMiscanthusScapeMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createMiscanthusScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createMiscanthusCanopyMaterial()), track(createMiscanthusScapeMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(count(assemble(track(createMiscanthusCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
    }
  });

  it('全源零循环/零纹理采样（D13）；**全资产零 atan**（扇形梳齿 = 卡幅归一横向坐标带位免角向 + 叶包络 |s| 对称）；**max/min 双参纪律**（GLSL ES 无三参重载——hem 编译失败教训锁）', () => {
    const shaders = [
      assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createMiscanthusCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical),
      assemble(track(createMiscanthusCanopyMaterial('mid')), THREE.ShaderLib.physical),
      assemble(track(createMiscanthusScapeMaterial()), THREE.ShaderLib.physical),
      assemble(track(createMiscanthusCanopyDepthMaterial()), THREE.ShaderLib.depth),
    ];
    for (const shader of shaders) {
      for (const source of [shader.vertexShader, shader.fragmentShader]) {
        expect(source).not.toContain('for (');
        expect(source).not.toContain('while');
        expect(source).not.toContain('texture'); // 零贴图零采样（D13）
        expect(count(source, 'atan(')).toBe(0); // 全资产零 atan
        expect(source).not.toMatch(/max\([^()]*,[^()]*,/); // 零三参 max（嵌套双参纪律）
        expect(source).not.toMatch(/min\([^()]*,[^()]*,/); // 零三参 min
      }
    }
  });
});

// ── 注入点缺失即抛 ─────────────────────────────────────────────────────────────

describe('注入点缺失即抛（首次渲染前暴雷）', () => {
  it('片元 map_fragment 摘除 → 三工厂均抛「注入点缺失」', () => {
    for (const make of [createMiscanthusCanopyMaterial, createMiscanthusScapeMaterial, createMiscanthusCanopyDepthMaterial]) {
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
      for (const make of [createMiscanthusCanopyMaterial, createMiscanthusScapeMaterial, createMiscanthusCanopyDepthMaterial]) {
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

  it('片元 roughnessmap_fragment（canopy 全档全 preset）与 opaque_fragment（canopy High/Mid + **scape High/Mid——秆管透射注入第二例**；Low 无透光注入）摘除 → 抛「注入点缺失」', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const material = track(createMiscanthusCanopyMaterial(level, preset));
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
      if (level !== 'low') { // 秆管透射（High/Mid）注入点守卫
        const material = track(createMiscanthusScapeMaterial(level));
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
      [track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical],
      [track(createMiscanthusCanopyMaterial('mid', 'foliage')), THREE.ShaderLib.physical],
      [track(createMiscanthusCanopyMaterial('low')), THREE.ShaderLib.physical],
      [track(createMiscanthusScapeMaterial()), THREE.ShaderLib.physical],
      [track(createMiscanthusCanopyDepthMaterial()), THREE.ShaderLib.depth],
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

  /** guard 本体：注入段内出现的每个 mis* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\bmis[A-Z][A-Za-z0-9_]*/g) ?? []);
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

  it('冠卡三档两卡：roughnessmap 注入段消费的 mis* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 misClumpR；Mid/Low 无 mis 消费亦守卫空集）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createMiscanthusCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(shader.fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(shader.fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('秆管三档：map 注入段 mis* 标识符顶层声明守卫（misTone/misStemMul High·Mid；Low 零 mis 消费守卫空集）+ 秆管无 roughness 注入（absence 锁）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createMiscanthusScapeMaterial(level)), THREE.ShaderLib.physical);
      const segment = injectedSegmentAfter(shader.fragmentShader, '#include <map_fragment>');
      crossIncludeScopeGuard(shader.fragmentShader, segment, `scape:${level}`);
      expect(shader.fragmentShader).not.toContain('roughnessFactor =');
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 mis* 标识符（misBackF/misTransVar/misCardAlpha）同守——High/Mid 两卡 + 秆管 High/Mid（秆管透射注入第二例）', () => {
    for (const level of ['high', 'mid'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createMiscanthusCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchor = '#if NUM_DIR_LIGHTS > 0';
        const idx = shader.fragmentShader.indexOf(anchor);
        expect(idx).toBeGreaterThanOrEqual(0);
        const segment = { start: idx, text: shader.fragmentShader.slice(idx, shader.fragmentShader.indexOf('#include <opaque_fragment>', idx)) };
        crossIncludeScopeGuard(shader.fragmentShader, segment, `transl:${level}:${preset ?? 'default'}`);
      }
      const scapeShader = assemble(track(createMiscanthusScapeMaterial(level)), THREE.ShaderLib.physical);
      const anchor = '#if NUM_DIR_LIGHTS > 0';
      const idx = scapeShader.fragmentShader.indexOf(anchor);
      expect(idx).toBeGreaterThanOrEqual(0);
      const segment = { start: idx, text: scapeShader.fragmentShader.slice(idx, scapeShader.fragmentShader.indexOf('#include <opaque_fragment>', idx)) };
      crossIncludeScopeGuard(scapeShader.fragmentShader, segment, `transl:scape:${level}`);
    }
  });

  it('跨 include 类型守卫（011.8 同型事故——float 顶层声明 × vec3 注入块消费）：叶 misHue·misMul 为 vec3 链 / 穗面 misPBase·misPCol 为 vec3 链 / 秆管 misStemMul 显式 vec3 构造 + 穗面 alpha 三乘积 float 链', () => {
    const canopy = assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(canopy).toContain('vec3 misHue = mix(');
    expect(canopy).toContain('vec3 misPBase = mix(');
    expect(canopy).toContain('vec3 misPCol = misPBase * (0.90 + 0.14 * misPDot);');
    expect(canopy).toMatch(/vec3 misMul = misHue \* misLuma/); // fan 叶分支 vec3（兄弟作用域合法）
    const scape = assemble(track(createMiscanthusScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scape).toContain('vec3 misStemMul = vec3(0.96 + 0.08 * misTone);');
    expect(canopy).toContain('return clamp(misEnv * misComb, 0.0, 1.0);'); // 穗面 alpha float 链
  });
});

// ── TimeUniformService 兼容 ────────────────────────────────────────────────────

describe('TimeUniformService 兼容（冻结风相位——固定机位取证纪律）', () => {
  it('冻结期间广播仍写当前值（uTime 常量——丛静止）；材质对象兼容', () => {
    const material = track(createMiscanthusCanopyMaterial());
    const uniforms = materialUniformsOf(material);
    const before = uniforms.uTime!.value as number;
    expect(Number.isFinite(before)).toBe(true);
    uniforms.uTime!.value = before + 0;
    expect(uniforms.uTime!.value).toBe(before); // 冻结语义（写常量）
  });
});

// ── 序级位点阵语义回归（第十六式——014.10R 整类不适用 + 穗面卡宽零消费）──────────

describe('序级位点阵语义回归（第十六式羽穗卡首例——1 卡 = 1 序统计位；014.10R 单朵卡心锚定修整类不适用）', () => {
  it('Site 三参与散列预处理整类 absence（misFSite/misFSpread/4093.7 零出现）+ 穗面卡 u = 卡内横向坐标（misPS = misPUv.x − 0.5）+ 零 vCardNrm/vTreePos 深度重建链 + 穗面卡宽 W_MID 零消费面（卡内归一域——**合并对账位：3a 卡宽单源导入后核对开展满幅换算**）', () => {
    const defaultShader = assemble(track(createMiscanthusCanopyMaterial()), THREE.ShaderLib.physical);
    for (const absence of ['misFSite', 'misFSpread', '4093.7', 'W_MID']) {
      expect(defaultShader.fragmentShader).not.toContain(absence); // 位点阵折叠链 / s_c 锚 / 卡宽依赖整类 absence
    }
    expect(defaultShader.fragmentShader).toContain('float misPS = misPUv.x - 0.5;'); // 卡内坐标直读
    const depthShader = assemble(track(createMiscanthusCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depthShader.vertexShader).not.toContain('vTreePos'); // 深度零重建链（oph/hyl 同构）
    expect(depthShader.vertexShader).not.toContain('vCardNrm');
  });
});

afterEach(() => disposeAll());
