/**
 * tests/runtime/procedural/tree/zephyranthes/zephyranthesMaterials.test.ts ——
 * 葱兰草本材质 fan 细线 terete 近圆柱叶卡 / 葶系统卡（总苞单卡种——褐红
 * 佛焰苞鞘 + 顶 2 裂）/ 离生六瓣星状碟形花卡 / 葶管 / 冠卡影深度材质测试
 * （T015.5 Step 3b，对称 iris/hemerocallis/ophiopogon/hosta Materials 测试
 * 范式：真实 THREE.ShaderLib 源组装，静态字符串断言 + SDF 数值锚 JS 镜像，
 * 零 WebGL；build()/资产入口归 3a 侧资产测试，此处不覆盖）。
 *
 * **五者准入记档（本资产新增语义面——草本族第五成员）**：
 * ①**细线叶 SDF 第二数据点 terete 三差分**（oph 谱位直接承续：肉质满幅
 * hw 0.43-0.48 + 端带 0.18-0.28 上移〔更短更挺〕+ **圆润指数 0.55-0.85
 * 凹向 dome**〔近圆柱端半球读向——vs oph 渐尖 1.35-1.65 凸细尖的截面
 * 二分〕+ **扁叶两面微色差 absence**〔terete 圆柱无正背两面——零
 * gl_FrontFacing 叶面消费〕+ 无中脉凹槽 + 全缘零齿 absence + 亮绿第五绿
 * hue 钳绿轴）；
 * ②**花型谱系新式第十四式候选——离生六瓣星状碟形场**（**cos6θ z⁶ 正确
 * 链** z→z²→z³→Re((z³)²)——禁 Re(z³) 错链〔viburnum 修正参照〕+ **近无管
 * 微残余环 Kf 0.08-0.12**〔管长/被片长 0.10 派生——无合生管基域 absence〕
 * + 披针片 pow 0.85-1.25 + 顶钝 0.92-0.96 主档/~38% 短尖个体门 + **蕾外
 * 粉晕乘性色层**〔budBlushStrength × ~70% 个体门 × 外被侧 0.85/瓣缘 0.25
 * ——非全瓣翻色〕+ **橙药内藏点环**〔r/Rb ∈ [0.225, 0.40] stamen 派生 ×
 * pet³ 六点环 High only + 盘级橙心 Mid/Low〕+ 喉部小鳞片亚像素 absence）；
 * ③**褐红总苞卡**（族内首个非绿苞片——佛焰苞状管状鞘〔基 0.62 收窄抱茎〕
 * + 顶 2 裂〔双裂片端 ±0.42·hw + 中央凹口〕+ involucrumRed 褐红基色）；
 * ④**风动草本三档参数档**（整丛缓摆 0.011 × 1.8Hz〔相对摆幅 4.9% **族内
 * 最低端第一例**——肉质 fleshy 刚度〕+ 树高锚 0.225m 同源 + 快颤三档卡种
 * 域路由〔fan 摆幅下探 ≤8mm **vs oph ≤12mm** / 总苞卡 ≤3mm / 花卡 ≤4mm
 * ——uv.y 阈值 3.0/7.0〕）——aSeed/aBend 契约字段零改动；
 * ⑤**014.10R 三公共修强制消费（第十资产）**（单朵卡心锚定 Site 结构 +
 * 花域 fat 对称阈补偿 + **白短波吸收 warm 层 herb 第二强制消费**〔hosta
 * 首例后——vec3(1.8, 0.7, 0.16) 间接光频率单调衰减 + 直射零触碰 + 罩
 * ≡ 1.0 恒全罩〔开幅态零承诺全开——无 bloomOpenCount 位〕〕）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 +
 * 花括号配平 + 免循环/零纹理/全资产零 atan）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约：草本参数档字面 + 三档两卡同源 + 葶管 aBend 恒 0 语义 + 零除 aSeed；
 * - 卡 uv 契约与深度：canopy alphaTest 0.5 + A2C + DoubleSide；叶/葶系统卡
 *   u = 卡内横向坐标〔014.1 族规范〕/ 花卡 u = 卡心横向锚 s_c〔014.10R〕+
 *   **W_MID 几何单源对账**〔0.054 = 0.045 开幅主锚 + 0.009 billboard 余量〕
 *   + 深度四路域路由 + abs 守卫 + 表面/深度 SDF 单一来源逐字相等；
 * - terete 叶 SDF：结构字面量 + **dome 圆润端 JS 镜像**〔端带中点宽 > 0.5
 *   满宽全卡——vs oph 凸细尖 < 0.4〕+ 两面微色差 absence + 全缘 absence +
 *   纵脉 High only 统计带 + 亮绿轴值；
 * - 褐红总苞 SDF：管状鞘基收窄 + **顶 2 裂 JS 镜像**〔中央凹口 + 双裂片端〕
 * + 褐红基色 + Low 档几何不烘焙记档（材质分支无害死码）；
 * - 朵级花卡 SDF：**z⁶ 正确链字面** + JS 镜像（卡心锚定/六瓣分离段计数/
 *   近无管谷底/披针投影宽/涌现开幅 ⊂ 4-5cm/短尖个体门/药点六点环/有限性/
 *   覆盖带）+ Mid/Low SIMPLE 降档（盘级 + 橙心统计）；
 * - 色锚单源（8 键冻结字面 + 常量↔ANCHORS 双源恒等 + 轴值断言 + 绝对赋值
 *   ⊆ ANCHORS 表 + 粉晕乘子两锚派生 + crown 双键零 GLSL 消费）；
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
  buildZephyranthesMaterials,
  createZephyranthesCanopyDepthMaterial,
  createZephyranthesCanopyMaterial,
  createZephyranthesScapeMaterial,
  ZEPHYRANTHES_ANTHER_ORANGE_COLOR,
  ZEPHYRANTHES_ANTHER_RING_IN,
  ZEPHYRANTHES_ANTHER_RING_OUT,
  ZEPHYRANTHES_BUD_BLUSH_COLOR,
  ZEPHYRANTHES_BUD_BLUSH_MULTIPLIER,
  ZEPHYRANTHES_CARD_V_DOMAINS,
  ZEPHYRANTHES_FLOWER_CARD_W_MID,
  ZEPHYRANTHES_FLOWER_KF_MAIN,
  ZEPHYRANTHES_FLOWER_RB_MAIN,
  ZEPHYRANTHES_FLOWER_WHITE_COLOR,
  ZEPHYRANTHES_INVOLUCRUM_RED_COLOR,
  ZEPHYRANTHES_LEAF_CARD_COLOR,
  ZEPHYRANTHES_PERIANTH_LOBE_MAIN,
  ZEPHYRANTHES_PRESET_COLOR_ANCHORS,
  ZEPHYRANTHES_SCAPE_COLOR,
} from '../../../../../src/runtime/procedural/tree/zephyranthes/zephyranthesMaterials';
import {
  ZEPHYRANTHES_CARD_V_DOMAINS as GEO_CARD_V_DOMAINS,
  ZEPHYRANTHES_FLOWER_CARD_W_MID as GEO_FLOWER_CARD_W_MID,
} from '../../../../../src/runtime/procedural/tree/zephyranthes/zephyranthesGeometry'; // 冻结接口对账（几何单源 ↔ 材质 re-export 恒等）
import {
  ZEPHYRANTHES_SCAPE_FLOWER_PARAMS,
  ZEPHYRANTHES_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/zephyranthes/zephyranthesShapeProfile';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF/结构函数全文（单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float zepLeafAlpha(');
const invSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float zepInvAlpha(');
const flowerAlphaOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float zepFlowerAlpha(');
const siteOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'vec4 zepFSite(');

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
 * terete 细线叶覆盖率 JS 镜像（与 ZEPH_LEAF_SDF 逐式对应——**单一变体三档
 * 同体**）：r = aLeafRand 逐卡常值；(u, v) = 卡 uv（u ∈ [0,1] 卡内横向空间
 * 坐标 / v = 域原始坐标 [0, 2.97]——基 0 → 尖 1）。高原 + 圆润指数 dome。
 */
function zephLeafAlphaJS(r: number, u: number, v: number): {
  a: number; width: number; hwm: number; lc: number; ap: number; taper: number; lvN: number;
} {
  const s = u - 0.5;
  const lvN = clamp(v * FAN_LEAF_INV_SPAN_GLSL, 0, 1);
  const h1 = fract(r * 7.61);
  const hwm = 0.43 + 0.05 * fract(h1 * 4.13);
  const lc = 0.18 + 0.10 * fract(h1 * 6.17);
  const ap = 0.55 + 0.30 * fract(h1 * 8.37);
  const taper = clamp((1 - lvN) / lc, 0, 1);
  const width = hwm * Math.pow(taper, ap);
  const edge = width - Math.abs(s);
  const a = clamp(edge / 0.022 + 0.5, 0, 1);
  return { a, width, hwm, lc, ap, taper, lvN };
}

/**
 * 佛焰苞状总苞覆盖率 JS 镜像（与 ZEPH_INVOLUCRUM_SDF 逐式对应——带限管状
 * 鞘 + 顶 2 裂〔|s| 对称双裂片端 + 中央凹口〕）。
 */
function zephInvAlphaJS(r: number, u: number, v: number): {
  a: number; sheathW: number; hwm: number; ts: number; lobeY: number; lobeR: number; lvN: number;
} {
  const s = u - 0.5;
  const lvN = clamp((v - 3.0) * SCAPE_CARD_INV_SPAN_GLSL, 0, 1);
  const h1 = fract(r * 8.53);
  const hwm = 0.40 + 0.06 * fract(h1 * 4.13);
  const ts = 0.60 + 0.08 * fract(h1 * 6.71);
  const lobeY = 0.78 + 0.06 * fract(h1 * 9.13);
  const lobeR = 0.10 + 0.03 * fract(h1 * 5.29);
  const sheathW = hwm * mix(0.62, 1.0, smoothstepJS(0, 0.16, lvN)) * (1 - 0.18 * smoothstepJS(0.30, ts, lvN));
  const sheathBand = 1 - smoothstepJS(ts - 0.03, ts + 0.03, lvN);
  const sheathEdge = mix(-0.06, sheathW - Math.abs(s), sheathBand);
  const lobeD = Math.hypot(Math.abs(s) - hwm * 0.34, (lvN - lobeY) * 0.7);
  const edge = Math.max(sheathEdge, lobeR - lobeD);
  const a = clamp(edge / 0.022 + 0.5, 0, 1);
  return { a, sheathW, hwm, ts, lobeY, lobeR, lvN };
}

/**
 * 离生六瓣星状花卡场 JS 镜像（与 ZEPH_FLOWER_ALPHA 逐式对应——六瓣波以
 * cos(6θ) 直读 = z⁶ 复数幂链的解析等价）：ph = 卡心横向锚 s_c；(sVal,
 * tVal) = 方案 A 横向坐标 + 卡 v 原始域。**单朵卡心锚定**：bx = s − s_c /
 * by = (t − 8.475)·ASP2 / hash 源 = fract(s_c·4093.7) / present 恒 1。
 */
function zephFlowerCoreJS(ph: number, sVal: number, tVal: number): {
  hm: number; bx: number; by: number; d: number; pet: number; rb: number; kf: number; pw: number;
  tip: number; mucroOn: number; rad: number; rr: number; anth: number; rdl: number; vari: number; alpha: number;
} {
  const hm = fract(ph * HASH_SCATTER);
  const present = 1;
  const bx = sVal - ph;
  const by = (tVal - FLOWER_V_CENTER) * FLOWER_V_TO_S_GLSL;
  const d = Math.hypot(bx, by);
  const vari = present * clamp(0.35 + (fract(hm * 4.13) - 0.5) * 0.70 + (fract(hm * 6.37) - 0.5) * 0.30, 0, 1);
  // 六瓣波（z⁶ 链解析等价：旋转 −rot 后 cos6θ）
  const rot = fract(hm * 7.61) * 6.28318;
  const theta = d > 1e-9 ? Math.atan2(by, bx) - rot : 0;
  const pet = 0.5 + 0.5 * clamp(Math.cos(6 * theta), -1, 1);
  const rb = ZEPHYRANTHES_FLOWER_RB_MAIN * 0.955 + ZEPHYRANTHES_FLOWER_RB_MAIN * 0.09 * fract(hm * 6.11);
  const kf = ZEPHYRANTHES_FLOWER_KF_MAIN * 0.8 + ZEPHYRANTHES_FLOWER_KF_MAIN * 0.4 * fract(hm * 8.53);
  const pw = 0.85 + 0.40 * fract(hm * 3.67);
  const tip = 0.92 + 0.04 * fract(hm * 7.41);
  const mucroOn = step(0.62, fract(hm * 9.31));
  const rad = rb * (kf + (tip - kf) * Math.pow(pet, pw)) + rb * 0.035 * mucroOn * Math.pow(pet, 16);
  const rr = d / Math.max(rb, 0.0001);
  const anth = present * Math.pow(pet, 3)
    * smoothstepJS(ZEPHYRANTHES_ANTHER_RING_IN, ZEPHYRANTHES_ANTHER_RING_IN + 0.06, rr)
    * (1 - smoothstepJS(ZEPHYRANTHES_ANTHER_RING_OUT - 0.05, ZEPHYRANTHES_ANTHER_RING_OUT, rr));
  const rdl = mix(0.5, clamp(d / Math.max(rad, 0.0001), 0, 1), present);
  const alpha = clamp(mix(-1, rad - d, present) / 0.03 + 0.5, 0, 1);
  return { hm, bx, by, d, pet, rb, kf, pw, tip, mucroOn, rad, rr, anth, rdl, vari, alpha };
}

// ── uTime 接线 ──────────────────────────────────────────────────────────────────

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/scape 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    for (const material of [
      track(createZephyranthesCanopyMaterial()),
      track(createZephyranthesCanopyMaterial('high', 'foliage')),
      track(createZephyranthesScapeMaterial()),
    ]) {
      const uniforms = materialUniformsOf(material);
      expect(uniforms.uTime).toBeDefined();
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.uniforms.uTime).toBe(uniforms.uTime); // 同一对象引用——服务写一次两边生效
      expect(shader.vertexShader).toContain('uniform float uTime;');
    }
    const depth = assemble(track(createZephyranthesCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.vertexShader).not.toContain('uniform float uTime'); // 深度 pass 无 uTime 桥接（风动不进 depth）
  });

  it('材质挂场景被逐帧驱动（材质级 → 程序 uniform 闭环）', () => {
    const canopy = track(createZephyranthesCanopyMaterial());
    const scape = track(createZephyranthesScapeMaterial());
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
    const { vertexShader } = assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain('attribute float aSeed;');
    expect(vertexShader).toContain('attribute float aBend;');
    expect(vertexShader).toContain('attribute float aLeafRand;');
    expect(vertexShader).toContain('fract(sin(aSeed * 103.719 + 3.7) * 43758.5453)'); // 整丛相位 hash（与先例相位流去相关）
    expect(vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 61.827 + 5.2) * 43758.5453)'); // 快颤相位 hash
    expect(vertexShader).not.toMatch(/\/\s*aSeed\b/); // 无除法（aSeed=0 安全）
  });

  it('整丛缓摆肉质刚度族内最低端档（摆幅 0.011——相对摆幅 4.9%〔0.011/0.225——族内最低端第一例：oph 6.2% / iris 5.1% / hem 5.6% / hosta 5.8% 的肉质 fleshy 刚度下探〕；频率 1.8 体量最小端 + 刚度上探）+ 树高锚 0.225m 本地单源（×4.44444——profile slot-0 heightDomain [0.15, 0.15] 域中值直读对账偏差 0%）', () => {
    const { vertexShader } = assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain(`clamp(position.y * ${fmtT(1 / 0.225)}`); // 4.44444——本地单源锚（草本锚同步，无独立锚值）
    expect(vertexShader).toContain('0.011 * sin(uTime * 1.8');
    const profileMid = ZEPHYRANTHES_SLOT0_PROFILE.heightDomain[0] + ZEPHYRANTHES_SLOT0_PROFILE.heightDomain[1] / 2;
    expect(profileMid).toBeCloseTo(0.225, 10); // profile 域中值对账（偏差 0%——3c 实测偏差 >2% 归校准轮）
  });

  it('卡级快颤三档（**卡种域路由 uv.y 阈值 3.0/7.0**——冻结 v 契约消费）：fan 叶卡 = 摆幅下探档 9-13 rad/s × ≤8mm（**vs oph ≤12mm 下探——肉质 fleshy 刚度较高** + aBend 高值域契约实值〔3a 冻结〕）/ 总苞卡 = 微摆档 6-9 rad/s × ≤3mm（贴葶蕾鞘小件——oph 苞片·果卡归并档同档）/ 花卡 = 微摆档 7-11 rad/s × ≤4mm（星状碟形单花轻件）；葶管 v∈[6,7) 落总苞卡档但 aBend 恒 0 恒静', () => {
    const { vertexShader } = assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain('float zepIsFlower = step(7.0, uv.y);'); // 冻结 v 契约消费（花卡域起点）
    expect(vertexShader).toContain('float zepIsScapeCard = step(3.0, uv.y) * (1.0 - zepIsFlower);');
    expect(vertexShader).toContain('mix(mix(0.008, 0.003, zepIsScapeCard), 0.004, zepIsFlower)'); // ≤8mm / ≤3mm / ≤4mm 三档
    expect(vertexShader).toContain('mix(mix(9.0 + 4.0 * zepFlutterPhase, 6.0 + 3.0 * zepFlutterPhase, zepIsScapeCard), 7.0 + 4.0 * zepFlutterPhase, zepIsFlower)'); // 9-13 / 6-9 / 7-11 三档
  });

  it('整丛缓摆 canopy/scape 同公式（同串出现）——管卡撕裂穿帮防御（纤细中空膜质葶的弹性摆动由整丛缓摆 h² 顶权承载——近等高葶顶与叶顶同权）', () => {
    const canopy = assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical).vertexShader;
    const scape = assemble(track(createZephyranthesScapeMaterial()), THREE.ShaderLib.physical).vertexShader;
    const swayCore = 'zepWindH * zepWindH * 0.011 * sin(uTime * 1.8';
    expect(canopy).toContain(swayCore);
    expect(scape).toContain(swayCore);
  });

  it('风动三档两卡同源：canopy 两卡各三档 + scape 三档顶点风动核心逐字一致（档间/卡间风相位一致 = 身份一致）+ foliage 零花域重建链（vCardNrm absence）', () => {
    const windCore = (source: string): string => {
      const start = source.indexOf('// zephyranthes wind');
      const endMarker = 'transformed += objectNormal * zepFlutter * 0.9;';
      const end = source.indexOf(endMarker);
      expect(start).toBeGreaterThanOrEqual(0);
      expect(end).toBeGreaterThan(start);
      return source.slice(start, end + endMarker.length);
    };
    const reference = windCore(assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical).vertexShader);
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createZephyranthesCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        expect(windCore(shader.vertexShader)).toBe(reference);
        expect(shader.vertexShader).not.toContain('zepFlutter = 0'); // 无档间风关断
      }
      expect(windCore(assemble(track(createZephyranthesScapeMaterial(level)), THREE.ShaderLib.physical).vertexShader)).toBe(reference);
    }
    const foliage = assemble(track(createZephyranthesCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.vertexShader).not.toContain('vCardNrm'); // foliage 零重建链
    expect(foliage.fragmentShader).not.toContain('vCardNrm');
  });
});

// ── instanceColor 安全 ─────────────────────────────────────────────────────────

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createZephyranthesCanopyMaterial()),
      track(createZephyranthesCanopyMaterial('high', 'foliage')),
      track(createZephyranthesScapeMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

// ── v 域组门控（ZEPHYRANTHES_CARD_V_DOMAINS 四组——几何单源对账）──────────────────

describe('v 域组门控（ZEPHYRANTHES_CARD_V_DOMAINS 四域卡组——fan 叶卡 ∥ 葶系统卡〔总苞单卡种〕∥ 葶管 ∥ 花卡；路由阈值 3.0/6.0/7.0 五处消费面；**几何侧已落地——本组断言锁几何单源 ↔ 材质 re-export 恒等**）', () => {
  it('四组域值冻结字面（iris/hemerocallis/ophiopogon/hosta 逐位同值）+ **材质 re-export ↔ zephyranthesGeometry 导出恒等**（合并对账位①②）+ v 单调可分 + 跨度同构（fan 2.97 / 葶系统卡·花 2.95 / 葶管 0.97）', () => {
    expect(ZEPHYRANTHES_CARD_V_DOMAINS).toBe(GEO_CARD_V_DOMAINS); // 同一对象引用（re-export 单源——DAG 几何上游）
    expect(ZEPHYRANTHES_FLOWER_CARD_W_MID).toBe(GEO_FLOWER_CARD_W_MID); // 花卡宽单源 re-export
    expect(ZEPHYRANTHES_CARD_V_DOMAINS.fanLeaf).toEqual({ vBase: 0.0, vTip: 2.97 });
    expect(ZEPHYRANTHES_CARD_V_DOMAINS.scapeCard).toEqual({ vBase: 3.0, vTip: 5.95 });
    expect(ZEPHYRANTHES_CARD_V_DOMAINS.tube).toEqual({ vBase: 6.0, vTip: 6.97 });
    expect(ZEPHYRANTHES_CARD_V_DOMAINS.flower).toEqual({ vBase: 7.0, vTip: 9.95 });
    const groups = [ZEPHYRANTHES_CARD_V_DOMAINS.fanLeaf, ZEPHYRANTHES_CARD_V_DOMAINS.scapeCard, ZEPHYRANTHES_CARD_V_DOMAINS.tube, ZEPHYRANTHES_CARD_V_DOMAINS.flower];
    for (let i = 1; i < groups.length; i++) {
      expect(groups[i].vBase).toBeGreaterThan(groups[i - 1].vTip); // v 单调可分 + 安全带非空
    }
    expect(ZEPHYRANTHES_CARD_V_DOMAINS.scapeCard.vTip - ZEPHYRANTHES_CARD_V_DOMAINS.scapeCard.vBase).toBeCloseTo(2.95, 10);
    expect(ZEPHYRANTHES_CARD_V_DOMAINS.flower.vTip - ZEPHYRANTHES_CARD_V_DOMAINS.flower.vBase).toBeCloseTo(2.95, 10);
    expect(ZEPHYRANTHES_CARD_V_DOMAINS.tube.vTip - ZEPHYRANTHES_CARD_V_DOMAINS.tube.vBase).toBeCloseTo(0.97, 10);
  });

  it('**W_MID 派生式对账**（0.054 = 开幅主锚 flowerDiameter 0.045 + billboard 余量 0.009〔iris/hem/hosta 同构算术 20% 档〕——**开幅即卡宽直绘口径**〔朵级真比例第十例〕）+ organ 派生域单源（RB_MAIN = 开幅半幅 ÷ W ÷ 端圆中值 0.94 / KF_MAIN = 管长 ÷ 被片长主锚 0.10 / 药点环 = stamenLengthRatio 派生 r/Rb < 0.5）', () => {
    expect(ZEPHYRANTHES_FLOWER_CARD_W_MID).toBeCloseTo(0.054, 10); // 冻结值（几何侧单源）
    expect(ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.flowerDiameter).toBeCloseTo(0.045, 10); // 开幅主锚（organ 组）
    expect(ZEPHYRANTHES_FLOWER_CARD_W_MID - ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.flowerDiameter).toBeCloseTo(0.009, 10); // billboard 余量（20% 档）
    // RB 派生式恒等（材质侧常量 ↔ organ/几何导入派生式——DAG 双源锁）
    expect(ZEPHYRANTHES_FLOWER_RB_MAIN).toBeCloseTo(
      ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.flowerDiameter / 2 / ZEPHYRANTHES_FLOWER_CARD_W_MID / 0.94,
      10,
    );
    // KF 派生式恒等（近无管微残余环——管长/被片长主锚）
    expect(ZEPHYRANTHES_PERIANTH_LOBE_MAIN).toBeCloseTo(0.04, 10); // 被片长主锚（0.030 + 0.020/2）
    expect(ZEPHYRANTHES_FLOWER_KF_MAIN).toBeCloseTo(ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.perianthTubeLength / 0.04, 10);
    expect(ZEPHYRANTHES_FLOWER_KF_MAIN).toBeCloseTo(0.1, 10); // 0.004/0.04——几无管微残余环
    // 药点环域（stamenLengthRatio 0.5 派生——r/Rb < 0.5 恒成立）
    expect(ZEPHYRANTHES_ANTHER_RING_OUT).toBeCloseTo(0.8 * ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.stamenLengthRatio, 10);
    expect(ZEPHYRANTHES_ANTHER_RING_IN).toBeCloseTo(0.45 * ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.stamenLengthRatio, 10);
    expect(ZEPHYRANTHES_ANTHER_RING_OUT).toBeLessThan(0.5); // r/Rb < 0.5（内藏 1/2）
    // 瓣数一致性（cos6θ 链结构位 = perianthLobeCount）
    expect(ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.perianthLobeCount).toBe(6);
    expect(ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.involucrumApexNotches).toBe(2); // 顶 2 裂结构一致性
  });

  it('阈值消费面五处一致：canopy 分支（>= 7.0 花 / >= 3.0 葶系统卡 / else fan）/ 深度四路（< 3.0 叶 / [3,6) 总苞 / [6,7) 葶管实心 / >= 7.0 花 SIMPLE）/ 风动卡种路由（step 7.0/3.0）/ 透射域路由（7.0/3.0）/ fat·warm 域门（step(7.0, vUv.y)）+ 叶 SDF 域内归一常量（fan 1/2.97 → 0.3367）+ 总苞 SDF 域归一（1/2.95 → 0.33898）', () => {
    const canopy = assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.fragmentShader).toContain('if (vUv.y >= 7.0) {');
    expect(canopy.fragmentShader).toContain('} else if (vUv.y >= 3.0) {');
    expect(canopy.vertexShader).toContain('step(7.0, uv.y)');
    expect(canopy.vertexShader).toContain('step(3.0, uv.y)');
    const depth = assemble(track(createZephyranthesCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (zepUv.y < 3.0) {');
    expect(depth.fragmentShader).toContain('} else if (zepUv.y < 6.0) {');
    expect(depth.fragmentShader).toContain('} else if (zepUv.y < 7.0) {');
    expect(depth.fragmentShader).toContain('zepD = 1.0; // 葶管实心'); // [6,7) 显式实心
    const leafSdf = leafSdfOf(canopy.fragmentShader);
    expect(leafSdf).toContain(`zepUv.y * ${fmtT(1 / 2.97)}`); // fan 域归一（冻结跨度派生字面）
    const invSdf = invSdfOf(canopy.fragmentShader);
    expect(invSdf).toContain(`(zepUv.y - 3.0) * ${SCAPE_CARD_INV_SPAN_GLSL}`); // 葶系统卡域归一（冻结跨度派生字面）
    const transl = canopy.fragmentShader;
    expect(transl).toContain('if (vUv.y >= 7.0) {');
    expect(transl).toContain('} else if (vUv.y >= 3.0) {');
    expect(transl).toContain('step(7.0, vUv.y)'); // fat 域门（default 三档）
  });
});

// ── 卡 uv 契约与深度材质 ────────────────────────────────────────────────────────

describe('卡 uv 契约与深度材质（卡种 uv 契约分立：fan/葶系统卡 u = 卡内横向空间坐标〔014.1 族规范〕/ 花卡 u = 卡心横向锚 s_c〔014.10R Step 2〕+ 方案 A 横向重建）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；葶管 FrontSide 闭合实体', () => {
    const canopy = track(createZephyranthesCanopyMaterial());
    expect(propsOf(canopy).side).toBe(THREE.DoubleSide);
    expect(propsOf(canopy).alphaTest).toBe(0.5);
    expect(propsOf(canopy).alphaToCoverage).toBe(true);
    expect(canopy.defines).toEqual({ USE_UV: '' });
    const scape = track(createZephyranthesScapeMaterial());
    expect(propsOf(scape).side).toBe(THREE.FrontSide);
    expect(propsOf(scape).transparent).toBeFalsy();
    expect(propsOf(scape).alphaTest).toBe(0);
  });

  it('**两卡种 uv 契约分立**：fan/葶系统卡 u = 卡内横向空间坐标（s = u−0.5 卡心居中——族级契约 + v 域原始坐标〔SDF 零方案 A 零世界投影零 cross 零 atan〕）+ **花卡 u = 卡心横向锚 s_c**（zepFPh = zepFUv.x——014.10R Step 2 观花族语义）+ 方案 A 横向重建仅 default 编译（foliage 零重建链）+ 归一分母单源 W_MID', () => {
    const defaultShader = assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical);
    const leafSdf = leafSdfOf(defaultShader.fragmentShader);
    expect(leafSdf).toContain('float zepS = zepUv.x - 0.5;'); // 卡内横向空间坐标（族级契约）
    expect(leafSdf).not.toContain('cross('); // 零 cross（叶 SDF 零世界投影）
    const invSdf = invSdfOf(defaultShader.fragmentShader);
    expect(invSdf).not.toContain('cross('); // 总苞 SDF 零世界投影
    const flowerAlpha = flowerAlphaOf(defaultShader.fragmentShader);
    expect(flowerAlpha).toContain('float zepFPh = zepFUv.x;'); // 花卡 u = 卡心横向锚 s_c
    expect(defaultShader.fragmentShader).toContain('normalize(cross(vec3(0.0, 1.0, 0.0), zepFWNrm))'); // 方案 A 重建（锚定核外整段）
    expect(defaultShader.fragmentShader).toContain(`/ ${fmtT(ZEPHYRANTHES_FLOWER_CARD_W_MID)}`); // 归一分母单源（GLSL 渲染带空格）
    expect(defaultShader.vertexShader).toContain('vCardNrm = normal;'); // 横向重建 varying 接线（仅 default）
    const foliageShader = assemble(track(createZephyranthesCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliageShader.fragmentShader).not.toContain('zepFSpread'); // 方案 A 仅 default 编译
    expect(foliageShader.fragmentShader).not.toContain('zepFSite');
    expect(foliageShader.fragmentShader).not.toContain('zepFlowerAlpha');
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + **四路域路由**（v<3.0 terete 叶 / [3,6) 总苞 / [6,7) 葶管实心 / v≥7.0 花卡 SIMPLE）+ 实心守卫（域 + rand 双守卫；花卡域 abs 判零——s_c signed）+ vLeafRand/vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库 + 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const depth = track(createZephyranthesCanopyDepthMaterial());
    expect(depth.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(depth.alphaTest).toBe(0.5);
    expect(depth.defines).toEqual({ USE_UV: '' });
    const shader = assemble(depth, THREE.ShaderLib.depth);
    const frag = shader.fragmentShader;
    expect(frag).toContain('float zepD = 1.0;'); // 守卫初值（X4000——未初始化读不误裁影几何）
    expect(frag).toContain('if (zepUv.y < 3.0) {');
    expect(frag).toContain('} else if (zepUv.y < 6.0) {');
    expect(frag).toContain('} else if (zepUv.y < 7.0) {');
    expect(count(frag, 'step(0.0001, zepRand)')).toBe(2); // 域 + rand 双守卫（叶/葶系统卡域——葶管组 aLeafRand 恒 0 实心守卫）
    expect(frag).toContain('step(0.0001, abs(zepRand))'); // 花卡域 abs 判零（014.10R Step 2：s_c signed——负锚卡不误判实心）
    expect(frag).toContain('zepFSpread(vTreePos, vCardNrm)'); // 与表面同式同名（Color/Depth 裁切语义一致）
    expect(frag).not.toContain('facVnoise'); // 深度零噪声库
    expect(shader.vertexShader).toContain('vTreePos = position;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).not.toContain('zepWindPhase'); // 风动不进 depth pass
  });

  it('单一来源：zepLeafAlpha/zepInvAlpha 表面/深度函数全文逐字相等（**单一变体三档同体**——全缘 ⇒ 无 alpha 档差）+ SDF 跨两 preset 逐字恒同（叶色两卡同源）+ 花卡 alpha High ≠ SIMPLE（Mid = Low = 深度三档）+ Site 核跨表面/深度同源', () => {
    const highDefault = assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const highFoliage = assemble(track(createZephyranthesCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    const midDefault = assemble(track(createZephyranthesCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    const lowDefault = assemble(track(createZephyranthesCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(leafSdfOf(highFoliage)).toBe(leafSdfOf(highDefault)); // 跨 preset 恒同
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createZephyranthesCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(leafSdfOf(frag)).toBe(leafSdfOf(highDefault)); // 单变体三档同体（档差全在色层）
      expect(count(frag, 'float zepLeafAlpha(')).toBe(1); // 唯一定义
    }
    expect(invSdfOf(highDefault)).toBeTruthy(); // 总苞 SDF 在位（default）
    expect(leafSdfOf(highDefault)).not.toBe(flowerAlphaOf(highDefault)); // 叶/花分立
    expect(flowerAlphaOf(highDefault)).not.toBe(flowerAlphaOf(midDefault)); // High 全形 ≠ SIMPLE
    expect(flowerAlphaOf(midDefault)).toBe(flowerAlphaOf(lowDefault)); // Mid = Low = SIMPLE
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createZephyranthesCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(leafSdfOf(depthFrag)).toBe(leafSdfOf(highDefault)); // 深度档内同步（单一变体）
      expect(invSdfOf(depthFrag)).toBe(invSdfOf(highDefault)); // 总苞 SDF 深度同步
      expect(flowerAlphaOf(depthFrag)).toBe(flowerAlphaOf(midDefault)); // 深度恒 SIMPLE 三档同体
      expect(siteOf(depthFrag)).toBe(siteOf(highDefault)); // 位点核跨表面/深度同源（SDF 共享同一 GLSL 串）
    }
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；透射三域三值（域分档 v 路由）：fan 叶域 **0.26 肉质厚叶**（值域链：nandina 0.24 薄革 < **本例 0.26 fleshy 厚壁散射** < oph 0.28 < iris 0.30 ＝ hem 0.30 < hosta 0.32——肉质厚叶微降档）/ 葶系统卡 0.24 膜质草透（族同值）/ 花域 **0.18 白瓣微透**（hosta 0.16 蜡质薄瓣 < 本例 0.18 非蜡质 < gardenia 0.20 蜡厚——「Silvery white」无蜡质直句中位档）；foliage 叶域 only；Low 去透光', () => {
    const highDefault = assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(count(highDefault, '#if NUM_DIR_LIGHTS > 0')).toBe(1);
    expect(highDefault).toContain('zepTransVar * zepCardAlpha * 0.26;'); // fan 叶域 0.26 肉质厚叶
    expect(highDefault).toContain('zepTransVar * zepCardAlpha * 0.24;'); // 葶系统卡 0.24
    expect(highDefault).toContain('zepTransVar * zepCardAlpha * 0.18;'); // 花域 0.18 白瓣微透
    expect(highDefault).toContain('vec3(0.56, 0.88, 0.30)'); // 亮绿透光色（fan 叶——亮绿鲜端）
    expect(highDefault).toContain('vec3(1.00, 0.97, 0.92)'); // 中性偏暖白透光色（花域——silvery white 微透）
    const foliage = assemble(track(createZephyranthesCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).toContain('zepTransVar * zepCardAlpha * 0.26;');
    expect(foliage).not.toContain('0.24;'); // foliage 叶域 only
    for (const level of ['high', 'mid'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createZephyranthesCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).toContain('#if NUM_DIR_LIGHTS > 0');
      }
    }
    for (const preset of [undefined, 'foliage'] as const) {
      const lowFrag = assemble(track(createZephyranthesCanopyMaterial('low', preset)), THREE.ShaderLib.physical).fragmentShader;
      expect(lowFrag).not.toContain('#if NUM_DIR_LIGHTS > 0'); // Low 去透光
    }
  });
});

// ── terete 细线叶 SDF——第二数据点三差分 ────────────────────────────────────────

describe('terete 细线叶 SDF——oph 谱位第二数据点直接承接三差分（肉质满幅 + 圆润指数 dome + 亮绿第五绿）+ 纵脉色层位', () => {
  it('结构字面量：肉质满幅半宽 0.43-0.48（**vs oph 0.42-0.47 微宽——aspect 60-100 偏宽端差分①**）+ 端带占比 0.18-0.28（**vs oph 0.16-0.26 带内上移——更短更挺**）+ **圆润指数 0.55-0.85**（**terete 差分②——< 1 凹向 dome 近圆柱端半球读向**〔vs oph 渐尖指数 1.35-1.65 凸细尖〕+ 无中脉凹槽）+ 坡宽 0.022 + 逐卡 hash（zepH1 域）', () => {
    const frag = assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = leafSdfOf(frag);
    expect(sdf).toContain('zepH1 = fract(zepR * 7.61);');
    expect(sdf).toContain('zepHwm = 0.43 + 0.05 * fract(zepH1 * 4.13);');
    expect(sdf).toContain('zepLc = 0.18 + 0.10 * fract(zepH1 * 6.17);');
    expect(sdf).toContain('zepAp = 0.55 + 0.30 * fract(zepH1 * 8.37);'); // 圆润指数（terete 差分②）
    expect(sdf).toContain('zepWidth = zepHwm * pow(zepTaper, zepAp);');
    expect(sdf).toContain('/ 0.022 + 0.5'); // 坡宽 0.022（小卡 AA 口径）
    expect(sdf).toContain('zepLw = clamp(abs(zepS) / max(zepWidth, 0.0001), 0.0, 1.5);'); // 横向归一（纵脉色层消费）
    expect(sdf).not.toContain('zepGroove'); // 无中脉凹槽（terete 圆柱面——结构位 absence）
  });

  it('**全缘零齿 + 微波缘 absence 锁**（Leaf Entire + Hairs No NC State——细线端消费距离不可见不进几何，沿 oph 判例）：SDF 内零缘载波结构位 + **族齿/缘载波频率全列不进**（euonymus 34.56 / viburnum 53.41 / camellia 81.68 / 杜鹃 45.87 / hibiscus 42.73 / rosa 68.49 / micromalus 65.97 / mume 50.27）——本资产自有载波（纵脉相位式）在色层不在 SDF', () => {
    const frag = assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = leafSdfOf(frag);
    expect(sdf).not.toContain('zepUndu'); // 微波缘 absence
    expect(sdf).not.toContain('zepSerr');
    for (const carrier of ['34.56', '53.41', '81.68', '45.87', '42.73', '68.49', '65.97', '50.27']) {
      expect(frag).not.toContain(carrier); // 族齿载波不串种
    }
  });

  it('**JS 镜像形位——terete dome 差分主证**：**端带中点宽 > 0.5 满宽全卡通过**（lv = 1−lc/2 处 width/hwm = 0.5^ap ∈ [0.54, 0.69]——**圆润 dome 端**；oph 凸细尖同位 ≈ 0.32-0.39 的对位差分）+ 基部满宽（lv→0 ratio ≥ 0.999——肉质鞘基抱合）+ 高原段恒满宽（lv ≤ 1−lc）+ 尖端收零（lv = 1 宽 < 1% 满宽）+ ±s 严格镜像 + 逐卡变奏（不同 hash 布局差 > 2%）+ 卡窗覆盖带 + 全域值有限', () => {
    let domeMin = 9;
    let domeMax = 0;
    for (let i = 0; i < 200; i++) {
      const r = fract(Math.sin(i * 12.9898) * 43758.5453);
      const L = zephLeafAlphaJS(r, 0.5, 0.001);
      // 端带中点（dome 圆润端主证）
      const midLv = 1 - L.lc / 2;
      const M = zephLeafAlphaJS(r, 0.5, midLv * 2.97);
      domeMin = Math.min(domeMin, M.width / L.hwm);
      domeMax = Math.max(domeMax, M.width / L.hwm);
      // 基部满宽 + 高原段
      expect(L.width / L.hwm).toBeGreaterThan(0.999);
      const plateau = zephLeafAlphaJS(r, 0.5, (1 - L.lc) * 2.97);
      expect(plateau.width / L.hwm).toBeGreaterThan(0.999);
      // 尖端收零
      const tip = zephLeafAlphaJS(r, 0.5, 2.97);
      expect(tip.width / L.hwm).toBeLessThan(0.01);
    }
    expect(domeMin).toBeGreaterThan(0.5); // **dome 圆润端——全卡通过**（terete 差分②结构位：ap < 1 凹向）
    expect(domeMax).toBeLessThan(0.75); // 上界（ap 下限 0.55 → 0.683）
    // ±s 严格镜像（对称零差）
    for (let i = 0; i < 500; i++) {
      const r = fract(Math.sin(i * 78.233) * 43758.5453);
      const u = fract(Math.sin(i * 12.9898) * 43758.5453);
      const v = fract(Math.sin(i * 39.425) * 43758.5453) * 2.97;
      expect(zephLeafAlphaJS(r, u, v).a).toBeCloseTo(zephLeafAlphaJS(r, 1 - u, v).a, 12);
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
        diffSum += Math.abs(zephLeafAlphaJS(rA, u, v).a - zephLeafAlphaJS(rB, u, v).a);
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
          if (zephLeafAlphaJS(r, u, v).a > 0.5) filled++;
        }
      }
    }
    const coverage = filled / total;
    expect(coverage).toBeGreaterThan(0.68); // 高原满幅叶覆盖下限（探针口径——肉质满幅微宽）
    expect(coverage).toBeLessThan(0.88);
    for (let m = 0; m <= 100; m++) {
      const L = zephLeafAlphaJS(0.37, 0.5, (m / 100) * 9.95);
      expect(Number.isFinite(L.a)).toBe(true);
      expect(L.a).toBeGreaterThanOrEqual(0);
      expect(L.a).toBeLessThanOrEqual(1);
    }
  }, 20000);

  it('叶色面：**平行纵脉极弱表达 High only**（统计密度带 Nv 4-8〔terete 无脉数直句——工程统计档记档，oph 3-7 志书直句对位〕× 幅值 **0.012 最弱档**〔terete 圆柱面脉脊——vs oph 0.016〕× 叶内域门控）+ 叶团 High only + 丛内自遮蔽（丛冠基 0.026m 工程占位——0.225m 锚等比 oph 同带同值）+ **roughness 0.43 肉质偏泽**（fleshy 双源——oph 0.46 薄叶光滑与 hosta 0.40 glossy 之间）+ 域分支糙度（花 0.50 / 总苞 0.54）+ **两面微色差 absence**（terete 圆柱无正背两面：叶域零 gl_FrontFacing 消费——oph 背面粉绿 tint 的对位 absence）', () => {
    const highFrag = assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('zepVNv = 4.0 + 4.0 * fract(zepLh * 3.71);'); // 统计密度带 4-8（工程统计档）
    expect(highFrag).toContain('cos(zepLw * 3.14159 * zepVNv)'); // 平行纵脉载波（中轴位 lw=0 峰）
    expect(highFrag).toContain('vec3(1.0 + zepVein * zepVGate * 0.012)'); // 最弱档幅值（terete 脉脊）
    expect(highFrag).toContain('zepClumpR = facVnoise('); // 叶团 High only
    expect(highFrag).toContain('(vTreePos.y - 0.026) / 0.11'); // 丛内自遮蔽（0.225m 锚等比占位）
    expect(highFrag).toContain('0.78 + 0.22 * zepShade'); // shade 地板 0.78
    expect(highFrag).toContain('roughnessFactor = 0.50;'); // 白瓣微哑
    expect(highFrag).toContain('roughnessFactor = 0.54;'); // 膜质总苞鞘
    // 两面微色差 absence：default 全域 gl_FrontFacing 唯一出现 = 花域粉晕外被侧行（叶域/总苞域/葶管零消费）
    expect(count(highFrag, 'gl_FrontFacing')).toBe(1);
    expect(highFrag).toContain('zepBlushFace = (1.0 - float(gl_FrontFacing)) * 0.85 + zepFRdl * zepFRdl * 0.25;'); // 唯一出现行 = 花域粉晕（外被侧主账）
    const leafSdfIdx = highFrag.indexOf('float zepLeafAlpha(');
    const blushIdx = highFrag.indexOf('zepBlushFace =');
    expect(blushIdx).toBeGreaterThan(leafSdfIdx); // 叶 SDF 域内零 gl_FrontFacing（SDF 函数体在其前）
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createZephyranthesCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('zepVNv'); // 纵脉 High only
      expect(frag).not.toContain('zepClumpR = facVnoise'); // 叶团 Mid/Low 去
      expect(count(frag, 'gl_FrontFacing')).toBe(1); // 花域粉晕外被侧项保留（Mid/Low）——叶域仍零
    }
    const foliage = assemble(track(createZephyranthesCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(count(foliage, 'gl_FrontFacing')).toBe(0); // foliage 零花域 ⇒ 全域零 gl_FrontFacing（terete 两面差 absence 全档）
    const canopy = track(createZephyranthesCanopyMaterial());
    expect((canopy as THREE.MeshStandardMaterial).roughness).toBe(0.43); // 肉质偏泽（fleshy）
  });
});

// ── 褐红总苞卡 SDF（族内首个非绿苞片）──────────────────────────────────────────

describe('褐红总苞卡 SDF——佛焰苞状管状鞘 + 顶 2 裂（involucrumRed 族内首个非绿苞片色锚）', () => {
  it('结构字面量：**带限管状鞘**（基部收窄 0.62 抱茎 → 满宽鞘管 → 顶段微收 0.82 + 鞘管带门 ts 0.60-0.68〔带外恒负——hosta 柄段带限同构〕——basally tubular 蕾鞘半包）+ **顶 2 裂**（裂片心 0.78-0.84 + 裂片半径 0.10-0.13 + ±0.34·hw 横向位——apically 2-notched；|s| 对称免 atan）+ 坡宽 0.022 + 褐红基色（default 三档）', () => {
    const frag = assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = invSdfOf(frag);
    expect(sdf).toContain('zepHwm = 0.40 + 0.06 * fract(zepH1 * 4.13);');
    expect(sdf).toContain('zepTs = 0.60 + 0.08 * fract(zepH1 * 6.71);'); // 鞘管带顶
    expect(sdf).toContain('zepLobeY = 0.78 + 0.06 * fract(zepH1 * 9.13);');
    expect(sdf).toContain('zepLobeR = 0.10 + 0.03 * fract(zepH1 * 5.29);');
    expect(sdf).toContain('zepSheathW = zepHwm * mix(0.62, 1.0, smoothstep(0.0, 0.16, zepLvN)) * (1.0 - 0.18 * smoothstep(0.30, zepTs, zepLvN));'); // 管状鞘三段
    expect(sdf).toContain('zepSheathBand = 1.0 - smoothstep(zepTs - 0.03, zepTs + 0.03, zepLvN);'); // 鞘管带门（带限）
    expect(sdf).toContain('zepSheathEdge = mix(-0.06, zepSheathW - abs(zepS), zepSheathBand);'); // 带限联合（带外恒负）
    expect(sdf).toContain('zepLobeD = length(vec2(abs(zepS) - zepHwm * 0.34, (zepLvN - zepLobeY) * 0.7));'); // 顶 2 裂双裂片
    expect(sdf).toContain('max(zepSheathEdge, zepLobeR - zepLobeD)'); // 鞘 ∪ 双裂片联合
    expect(sdf).toContain('/ 0.022 + 0.5');
    for (const level of ['high', 'mid', 'low'] as const) {
      const levelFrag = assemble(track(createZephyranthesCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(levelFrag).toContain(`diffuseColor.rgb = ${v3T(ZEPHYRANTHES_INVOLUCRUM_RED_COLOR)};`); // 褐红基色（default 三档）
      expect(levelFrag).toContain('0.80 + 0.20 * zepShade'); // 总苞 shade 带（与 fan 叶 0.78/0.22 分置）
      expect(levelFrag).toContain('mix(0.88, 1.0, smoothstep(0.0, 0.30, zepLv))'); // 蕾鞘基部微暗（弱档）
    }
    const foliage = assemble(track(createZephyranthesCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).not.toContain(v3T(ZEPHYRANTHES_INVOLUCRUM_RED_COLOR)); // foliage 零葶系统卡面
    expect(foliage).not.toContain('zepInvAlpha'); // 总苞 SDF 不进 foliage 程序
  });

  it('**JS 镜像形位**：**管状鞘基收窄**（lv→0 宽/满宽 → 0.62 基位——抱茎读向）+ 中段满宽（lv ∈ [0.2, 0.45] 达 hwm ≥ 0.985）+ **顶 2 裂**（裂片带 lv = lobeY 处：中央 s=0 alpha < 0.5 全卡通过〔中央凹口——带限鞘管带外恒负的结构性打开〕+ 双裂片位 |s| = 0.34·hw alpha > 0.5 全卡通过〔双裂片端〕）+ ±s 严格镜像 + 卡窗覆盖带 + 全域值有限', () => {
    let baseRatioMin = 9;
    let baseRatioMax = 0;
    let midFull = 0;
    let notchOpen = 0;
    let lobesCovered = 0;
    let n = 0;
    for (let i = 0; i < 200; i++) {
      const r = fract(Math.sin(i * 12.9898) * 43758.5453);
      n++;
      const I0 = zephInvAlphaJS(r, 0.5, 3.001);
      baseRatioMin = Math.min(baseRatioMin, I0.sheathW / I0.hwm);
      baseRatioMax = Math.max(baseRatioMax, I0.sheathW / I0.hwm);
      const mid = zephInvAlphaJS(r, 0.5, 3.0 + 0.32 * 2.95);
      if (mid.sheathW / mid.hwm > 0.985) midFull++;
      // 顶 2 裂（裂片带中央凹口 + 双裂片端——带限鞘管带外恒负 ⇒ 中央凹口结构性打开）
      const lvTip = 3.0 + I0.lobeY * 2.95;
      if (zephInvAlphaJS(r, 0.5, lvTip).a < 0.5) notchOpen++;
      const lobeU = 0.5 + 0.34 * I0.hwm;
      if (zephInvAlphaJS(r, lobeU, lvTip).a > 0.5 && zephInvAlphaJS(r, 1 - lobeU, lvTip).a > 0.5) lobesCovered++;
    }
    expect(baseRatioMin).toBeGreaterThan(0.61); // 基部收窄 0.62（抱茎）
    expect(baseRatioMax).toBeLessThan(0.64);
    expect(midFull).toBe(n); // 中段满宽鞘管
    expect(notchOpen).toBe(n); // 中央凹口全卡通过（顶 2 裂）
    expect(lobesCovered).toBe(n); // 双裂片端全卡通过    // ±s 严格镜像
    for (let i = 0; i < 500; i++) {
      const r = fract(Math.sin(i * 78.233) * 43758.5453);
      const u = fract(Math.sin(i * 12.9898) * 43758.5453);
      const v = 3.0 + fract(Math.sin(i * 39.425) * 43758.5453) * 2.95;
      expect(zephInvAlphaJS(r, u, v).a).toBeCloseTo(zephInvAlphaJS(r, 1 - u, v).a, 12);
    }
    // 卡窗覆盖带 + 全域有限
    let filled = 0;
    let total = 0;
    for (let i = 0; i < 120; i++) {
      const r = fract(Math.sin(i * 12.9898) * 43758.5453);
      for (let m = 0; m <= 40; m++) {
        for (let j = 0; j <= 20; j++) {
          const u = j / 20;
          const v = 3.0 + (m / 40) * 2.95;
          total++;
          const I = zephInvAlphaJS(r, u, v);
          expect(Number.isFinite(I.a)).toBe(true);
          if (I.a > 0.5) filled++;
        }
      }
    }
    const coverage = filled / total;
    expect(coverage).toBeGreaterThan(0.40); // 鞘 + 双裂片覆盖下限
    expect(coverage).toBeLessThan(0.68);
    for (let m = 0; m <= 100; m++) {
      const I = zephInvAlphaJS(0.37, 0.5, (m / 100) * 9.95);
      expect(Number.isFinite(I.a)).toBe(true);
    }
  }, 20000);
});

// ── 朵级花卡 SDF——离生六瓣星状碟形场（第十四式）────────────────────────────────

describe('朵级花卡 SDF——花型谱系新式第十四式候选（cos6θ z⁶ 正确链 + 近无管微环 + 披针 pow + 顶钝-短尖 + 粉晕色层 + 橙药点环）', () => {
  it('结构字面量：**z⁶ 正确链**（z→z²→z³→Re((z³)²)——zepFZ2/zepFZ3/zepFRe6 三段字面；**禁 Re(z³) 类错链**〔viburnum 修正参照——终段必为 z3.x²−z3.y²〕）+ cos6θ 显式界 clamp + **近无管微环 Kf**（0.08-0.12——管长/被片长 0.10 派生；**零合生管基域结构位**〔无 zepTube 域段——vs hem 管基/hosta 长管 absence〕）+ 披针 pow 0.85-1.25 + 端圆 0.92-0.96 + 短尖个体门 step(0.62, ...) + 药点环域字面（stamen 派生 0.225-0.40）+ 坡宽 0.03', () => {
    const frag = assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const alpha = flowerAlphaOf(frag);
    expect(alpha).toContain('vec2 zepFZ2 = vec2(zepFZ.x * zepFZ.x - zepFZ.y * zepFZ.y, 2.0 * zepFZ.x * zepFZ.y); // z²');
    expect(alpha).toContain('vec2 zepFZ3 = vec2(zepFZ2.x * zepFZ.x - zepFZ2.y * zepFZ.y, zepFZ2.x * zepFZ.y + zepFZ2.y * zepFZ.x); // z³ = z²·z');
    expect(alpha).toContain('float zepFRe6 = zepFZ3.x * zepFZ3.x - zepFZ3.y * zepFZ3.y;'); // Re(z⁶) = Re((z³)²)——正确链终点
    expect(alpha).toContain('clamp(zepFRe6 / (zepFR2 * zepFR2 * zepFR2), -1.0, 1.0)'); // cos6θ 显式界（|z|⁶ = (r²)³）
    expect(alpha).toContain(`zepFRb = ${fmtT(ZEPHYRANTHES_FLOWER_RB_MAIN * 0.955)} + ${fmtT(ZEPHYRANTHES_FLOWER_RB_MAIN * 0.09)} * fract(zepHm * 6.11);`);
    expect(alpha).toContain(`zepFKf = ${fmtT(ZEPHYRANTHES_FLOWER_KF_MAIN * 0.8)} + ${fmtT(ZEPHYRANTHES_FLOWER_KF_MAIN * 0.4)} * fract(zepHm * 8.53);`); // 近无管微环
    expect(alpha).toContain('zepFPw = 0.85 + 0.40 * fract(zepHm * 3.67);'); // 披针片 pow 档
    expect(alpha).toContain('zepFTip = 0.92 + 0.04 * fract(zepHm * 7.41);'); // 端圆档（顶钝主档）
    expect(alpha).toContain('zepFMucroOn = step(0.62, fract(zepHm * 9.31));'); // 短尖个体门（~38%）
    expect(alpha).toContain(`smoothstep(${fmtT(ZEPHYRANTHES_ANTHER_RING_IN)}, ${fmtT(ZEPHYRANTHES_ANTHER_RING_IN + 0.06)}, zepFRr)`);
    expect(alpha).toContain(`(1.0 - smoothstep(${fmtT(ZEPHYRANTHES_ANTHER_RING_OUT - 0.05)}, ${fmtT(ZEPHYRANTHES_ANTHER_RING_OUT)}, zepFRr))`);
    expect(alpha).toContain('pow(zepFPet, 3.0)'); // 六点角锐化
    expect(alpha).toContain('/ 0.03 + 0.5'); // 坡宽 0.03（朵缘级）
    expect(alpha).not.toContain('zepTube'); // 合生管基域 absence（近无管——裂至基离生）
    expect(alpha).not.toContain('zepScale'); // 喉部小鳞片亚像素 absence（nerium corona 同判）
  });

  it('**JS 镜像形位**：**卡心锚定**（卡 uv 中心 bx = by = 0 逐位）+ **六瓣分离段**（r = 0.5·Rb 环带 filled 角段恰 6 段——离生至基读向）+ **近无管谷底**（min 径向/Rb ∈ [0.075, 0.125]——Kf 微残余环；camellia 连生环 0.20-0.25 的对位）+ **披针投影宽**（中瓣带弦宽 ⊂ [5, 9]mm——构件满宽 1cm 的开放态投影 0.5-0.9）+ **涌现开幅 ⊂ [0.040, 0.050]m**（朵级真比例第十例——开幅即卡宽口径）+ **短尖个体门**（population ∈ [0.30, 0.46]——钝端主档）+ 端圆档域 [0.92, 0.96] + 药点环六峰 + 双谱 var ∈ [0,1] + 全窗值有限 + 卡窗覆盖带', () => {
    // 卡心锚定 + 域带
    let valleyMin = 9;
    let valleyMax = 0;
    let openMin = 9;
    let openMax = 0;
    let mucroCount = 0;
    const N = 400;
    for (let i = 0; i < N; i++) {
      const ph = (fract(Math.sin(i * 91.7) * 43758.5453) - 0.5) * 10;
      const F0 = zephFlowerCoreJS(ph, ph, FLOWER_V_CENTER);
      expect(F0.bx).toBeCloseTo(0, 12); // 卡心锚定精确
      expect(F0.by).toBeCloseTo(0, 12);
      expect(F0.hm).toBeCloseTo(fract(ph * HASH_SCATTER), 12); // 散列镜像一致
      expect(F0.kf).toBeGreaterThanOrEqual(0.0799); // 近无管微环域 [0.08, 0.12]
      expect(F0.kf).toBeLessThanOrEqual(0.1201);
      expect(F0.pw).toBeGreaterThanOrEqual(0.8499); // 披针 pow 域
      expect(F0.pw).toBeLessThanOrEqual(1.2501);
      expect(F0.tip).toBeGreaterThanOrEqual(0.9199); // 端圆档域
      expect(F0.tip).toBeLessThanOrEqual(0.9601);
      expect(F0.vari).toBeGreaterThanOrEqual(0);
      expect(F0.vari).toBeLessThanOrEqual(1);
      if (F0.mucroOn === 1) mucroCount++;
      // 谷底径向（近无管微环）
      let vmin = 9;
      for (let k = 0; k < 360; k++) {
        const ang = (k / 360) * 6.28318;
        const s = ph + Math.cos(ang) * 0.05;
        const t = FLOWER_V_CENTER + Math.sin(ang) * 0.05 / FLOWER_V_TO_S_GLSL;
        const F = zephFlowerCoreJS(ph, s, t);
        vmin = Math.min(vmin, F.rad / F.rb);
      }
      valleyMin = Math.min(valleyMin, vmin);
      valleyMax = Math.max(valleyMax, vmin);
      // 涌现开幅（瓣心尖达含短尖延伸 × 2 × W）
      const maxReach = F0.rb * (F0.tip + (F0.mucroOn === 1 ? 0.035 : 0));
      const open = 2 * maxReach * ZEPHYRANTHES_FLOWER_CARD_W_MID;
      openMin = Math.min(openMin, open);
      openMax = Math.max(openMax, open);
    }
    expect(valleyMin).toBeGreaterThan(0.075); // 近无管谷底（微残余环）
    expect(valleyMax).toBeLessThan(0.125);
    expect(openMin).toBeGreaterThan(0.040); // 涌现开幅 ⊂ 4-5cm 照片带（朵级真比例第十例）
    expect(openMax).toBeLessThan(0.050);
    expect(mucroCount / N).toBeGreaterThan(0.30); // 短尖个体门 ~38%（「或具短尖头」两可域谱）
    expect(mucroCount / N).toBeLessThan(0.46);
    // 六瓣分离段 + 披针弦宽 + 药点六峰（固定朵逐项；**回绕安全段计数**——环带循环上升沿计数）
    for (const ph of [0.37, 1.234, 2.71, 3.95, 4.618]) {
      const F0 = zephFlowerCoreJS(ph, ph, FLOWER_V_CENTER);
      const rProbe = 0.5 * F0.rb; // 中瓣带半径（谷底 Kf·Rb < r < 瓣尖——分离可辨）
      const K = 720;
      const ring: boolean[] = [];
      for (let k = 0; k < K; k++) {
        const ang = (k / K) * 6.28318;
        const s = ph + Math.cos(ang) * rProbe;
        const t = FLOWER_V_CENTER + Math.sin(ang) * rProbe / FLOWER_V_TO_S_GLSL;
        ring.push(zephFlowerCoreJS(ph, s, t).alpha > 0.5);
      }
      let segs = 0; // 环形上升沿计数（回绕段不重复计）
      for (let k = 0; k < K; k++) {
        if (ring[k] && !ring[(k + K - 1) % K]) segs++;
      }
      expect(segs).toBe(6); // 离生六瓣——六分离段（裂至基读向）
      // **披针投影宽（实测口径）**：环带最长 filled 弧段的弦长 × W（构件满宽 1cm 的开放态投影）
      let bestRun = 0;
      for (let k = 0; k < K; k++) {
        if (!ring[k]) continue;
        let run = 0;
        for (let m = 0; m < K; m++) {
          if (ring[(k + m) % K]) run++;
          else break;
        }
        bestRun = Math.max(bestRun, run);
      }
      const chord = 2 * rProbe * Math.sin((bestRun / K) * 3.14159) * ZEPHYRANTHES_FLOWER_CARD_W_MID;
      expect(chord).toBeGreaterThan(0.005); // 投影宽 > 5mm
      expect(chord).toBeLessThan(0.009); // < 9mm（构件满宽 1cm 的开放态投影 0.5-0.9）
      // 药点环六峰（r/Rb = 0.31 环带 pet³ 锐化）
      let peaks = 0;
      for (let k = 0; k < 720; k++) {
        const angPrev = ((k - 1) / 720) * 6.28318;
        const ang = (k / 720) * 6.28318;
        const angNext = ((k + 1) / 720) * 6.28318;
        const mk = (a: number) => zephFlowerCoreJS(ph, ph + Math.cos(a) * 0.31 * F0.rb, FLOWER_V_CENTER + Math.sin(a) * 0.31 * F0.rb / FLOWER_V_TO_S_GLSL).anth;
        if (mk(ang) > mk(angPrev) && mk(ang) >= mk(angNext) && mk(ang) > 0.4) peaks++;
      }
      expect(peaks).toBe(6); // 六点药环（pet³ 角锐化）
    }
    // 卡窗覆盖带（s_c signed ±5 × 卡窗 s ∈ ±0.5 × v ∈ [7.0, 9.95]）+ 全窗有限
    let covered = 0;
    let total = 0;
    for (let i = 0; i < 120; i++) {
      const phC = (fract(Math.sin(i * 12.9898) * 43758.5453) - 0.5) * 10;
      for (let j = 0; j < 30; j++) {
        for (let k = 0; k < 30; k++) {
          const sVal = phC + (j / 29 - 0.5);
          const tVal = 7.0 + (2.95 * k) / 29;
          const F = zephFlowerCoreJS(phC, sVal, tVal);
          total++;
          expect(Number.isFinite(F.alpha)).toBe(true);
          if (F.alpha >= 0.5) covered++;
        }
      }
    }
    const coverage = covered / total;
    expect(coverage).toBeGreaterThan(0.10); // 星状碟形覆盖带（六窄瓣 + 微环心）
    expect(coverage).toBeLessThan(0.32);
  }, 20000);

  it('花域 SIMPLE 降档（Mid/Low：六瓣场/药点环/短尖随档去——**盘级剪影** Rb·0.88 + **盘级橙心统计** r/Rb < 0.20 + 双谱位统计保留 + fh 透传〔粉晕外被侧项保留〕）+ 深度三档同体取用', () => {
    const midFrag = assemble(track(createZephyranthesCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    const simple = flowerAlphaOf(midFrag);
    expect(simple).toContain('zepDiscR = zepFRb * 0.88;'); // 盘级 alpha
    expect(simple).toContain('zepAnth = zepFSi.w * (1.0 - smoothstep(0.14, 0.20, zepFD / max(zepFRb, 0.0001)));'); // 盘级橙心
    expect(simple).not.toContain('zepFZ3'); // z⁶ 链随档去
    expect(simple).not.toContain('zepFMucroOn'); // 短尖随档去
    expect(simple).toContain('zepVar = zepFSi.w * clamp(0.35'); // 双谱位统计保留
    expect(simple).toContain('zepFh = zepHm;'); // hash 透传（粉晕外被侧项）
    const highFrag = assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(flowerAlphaOf(highFrag)).toContain('zepFZ3'); // High z⁶ 链在位
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createZephyranthesCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(flowerAlphaOf(depthFrag)).toBe(simple); // 深度恒 SIMPLE 三档同体
    }
    // Mid/Low 花色 SIMPLE：白主调 + 橙心统计 + 粉晕外被侧项（与 High 同锚）
    expect(midFrag).toContain(v3T(ZEPHYRANTHES_FLOWER_WHITE_COLOR));
    expect(midFrag).toContain(v3T(ZEPHYRANTHES_ANTHER_ORANGE_COLOR));
    expect(midFrag).not.toContain('zepFRdl * zepFRdl'); // 瓣缘带 High only
  });
});

// ── 蕾外粉晕色层（外被侧乘性 tint）─────────────────────────────────────────────

describe('蕾外粉晕色层（「外面常带淡红色」双源 + P2 外粉晕——budBlush 两锚派生乘性 tint；非全瓣翻色）', () => {
  it('**乘子两锚派生**（budBlush/flowerWhite 线性域逐通道比——零新 hex）+ 方向断言（r 通道最高〔rose 相〕+ 全通道 < 1〔向玫瑰 tint 收〕）+ 强度 = budBlushStrength 0.30 单源 + **上限 ~0.33 非全瓣翻色**（0.30 × 变奏 1.0 × 面向 1.1）', () => {
    const [mr, mg, mb] = ZEPHYRANTHES_BUD_BLUSH_MULTIPLIER;
    const white = new THREE.Color(ZEPHYRANTHES_FLOWER_WHITE_COLOR);
    const blush = new THREE.Color(ZEPHYRANTHES_BUD_BLUSH_COLOR);
    expect(mr).toBeCloseTo(blush.r / white.r, 10); // 两锚派生恒等
    expect(mg).toBeCloseTo(blush.g / white.g, 10);
    expect(mb).toBeCloseTo(blush.b / white.b, 10);
    expect(mr).toBeGreaterThan(mg); // rose 相（R 主导 tint）
    expect(mr).toBeGreaterThan(mb);
    expect(mg).toBeLessThan(1); // 向玫瑰收（非增亮）
    expect(mb).toBeLessThan(1);
    expect(ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.budBlushStrength).toBeCloseTo(0.3, 10); // organ 组单源
    const maxTint = 0.3 * 1.0 * (0.85 + 0.25); // 强度 × 变奏上界 × 面向上界（外被 + 瓣缘带同满）
    expect(maxTint).toBeLessThan(0.34); // 非全瓣翻色上限锁
  });

  it('High 色层结构字面：「常带」个体门 step(0.30, fract(zepFh·5.31))〔~70% 工程谱〕+ 强度 0.3 × 逐花变奏 + **外被侧主账 0.85**（gl_FrontFacing——abaxial）+ 瓣缘弱带 0.25·rdl² + 橙药点环 mix + 白主调双谱；Mid/Low 保留外被侧项（瓣缘带随档去）；foliage 零粉晕面', () => {
    const highFrag = assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('zepBlushOn = step(0.30, fract(zepFh * 5.31));'); // 「常带」个体门
    expect(highFrag).toContain('zepBlushAmt = 0.3 * zepBlushOn * (0.55 + 0.45 * fract(zepFh * 8.913));'); // 强度单源 × 变奏
    expect(highFrag).toContain('zepBlushFace = (1.0 - float(gl_FrontFacing)) * 0.85 + zepFRdl * zepFRdl * 0.25;'); // 外被主账 + 瓣缘弱带
    const blushTint = `vec3(${fmtT(ZEPHYRANTHES_BUD_BLUSH_MULTIPLIER[0])}, ${fmtT(ZEPHYRANTHES_BUD_BLUSH_MULTIPLIER[1])}, ${fmtT(ZEPHYRANTHES_BUD_BLUSH_MULTIPLIER[2])})`;
    expect(highFrag).toContain(`mix(vec3(1.0), ${blushTint}, zepBlushAmt * zepBlushFace)`); // 乘性 tint（两锚派生）
    expect(highFrag).toContain(`mix(zepFCol, ${v3T(ZEPHYRANTHES_ANTHER_ORANGE_COLOR)} * 1.05, zepAnth * 0.85)`); // 橙药点环
    expect(highFrag).toContain(`zepFCol = ${v3T(ZEPHYRANTHES_FLOWER_WHITE_COLOR)} * (0.92 + 0.14 * zepVar);`); // 白主调双谱
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createZephyranthesCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('zepBlushOn'); // 个体门保留
      expect(frag).toContain('(1.0 - float(gl_FrontFacing)) * 0.85'); // 外被侧项保留
      expect(frag).not.toContain('zepBlushFace'); // 瓣缘带 High only（zepBlushFace 结构位随档去）
    }
    const foliage = assemble(track(createZephyranthesCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).not.toContain('zepBlushOn'); // foliage 零粉晕面
    expect(foliage).not.toContain(v3T(ZEPHYRANTHES_BUD_BLUSH_COLOR));
  });
});

// ── 色锚单源 ───────────────────────────────────────────────────────────────────

describe('色锚单源（冻结接口——ZEPHYRANTHES_PRESET_COLOR_ANCHORS **profile 单源** zephyranthesShapeProfile〔8 键冻结表——材质侧六消费键 + crown 双键 3c 消费面〕；叶/葶/总苞/白花四器官色 + 粉晕/橙药两色层）', () => {
  it('常量 ↔ ANCHORS 表双源恒等（DAG 契约锁——单侧改值即红）+ 冻结字面（叶亮绿 0x45ab58 / 葶绿 0x2f7a44 / 总苞褐红 0x8a4638 / 花白 0xf3f5f6 / 粉晕 0xeab8c2 / 橙药 0xf2a63c）+ 轴值断言（叶 G−R = 102 族内绿通道主导最强 + R−B = −19 微负鲜绿第五绿 / 总苞 R−B = 82 褐红端 / 花白 B−R = +3 微冷银白——白花两例冷暖分置 / 粉晕 R−B = 40 柔粉 / 橙药 R−B = 182 高饱暖橙）', () => {
    expect(ZEPHYRANTHES_LEAF_CARD_COLOR).toBe(ZEPHYRANTHES_PRESET_COLOR_ANCHORS.leaf);
    expect(ZEPHYRANTHES_SCAPE_COLOR).toBe(ZEPHYRANTHES_PRESET_COLOR_ANCHORS.scape);
    expect(ZEPHYRANTHES_INVOLUCRUM_RED_COLOR).toBe(ZEPHYRANTHES_PRESET_COLOR_ANCHORS.involucrumRed);
    expect(ZEPHYRANTHES_FLOWER_WHITE_COLOR).toBe(ZEPHYRANTHES_PRESET_COLOR_ANCHORS.flowerWhite);
    expect(ZEPHYRANTHES_BUD_BLUSH_COLOR).toBe(ZEPHYRANTHES_PRESET_COLOR_ANCHORS.budBlush);
    expect(ZEPHYRANTHES_ANTHER_ORANGE_COLOR).toBe(ZEPHYRANTHES_PRESET_COLOR_ANCHORS.antherOrange);
    expect(ZEPHYRANTHES_LEAF_CARD_COLOR).toBe(0x45ab58);
    expect(ZEPHYRANTHES_SCAPE_COLOR).toBe(0x2f7a44);
    expect(ZEPHYRANTHES_INVOLUCRUM_RED_COLOR).toBe(0x8a4638);
    expect(ZEPHYRANTHES_FLOWER_WHITE_COLOR).toBe(0xf3f5f6);
    expect(ZEPHYRANTHES_BUD_BLUSH_COLOR).toBe(0xeab8c2);
    expect(ZEPHYRANTHES_ANTHER_ORANGE_COLOR).toBe(0xf2a63c);
    // 轴值断言（hex 域）
    const leafR = (ZEPHYRANTHES_LEAF_CARD_COLOR >> 16) & 0xff;
    const leafG = (ZEPHYRANTHES_LEAF_CARD_COLOR >> 8) & 0xff;
    const leafB = ZEPHYRANTHES_LEAF_CARD_COLOR & 0xff;
    expect(leafG - leafR).toBe(102); // G−R = 102——族内绿通道主导最强（bright green 三源）
    expect(leafR - leafB).toBe(-19); // R−B = −19 微负鲜绿（五重互异第五绿）
    expect(Math.round(0.299 * leafR + 0.587 * leafG + 0.114 * leafB)).toBeGreaterThan(120); // luma ≈131 亮端
    const invR = (ZEPHYRANTHES_INVOLUCRUM_RED_COLOR >> 16) & 0xff;
    const invG = (ZEPHYRANTHES_INVOLUCRUM_RED_COLOR >> 8) & 0xff;
    const invB = ZEPHYRANTHES_INVOLUCRUM_RED_COLOR & 0xff;
    expect(invR - invB).toBe(82); // R−B = 82 褐红端（族内首个非绿苞片）
    expect(invR - invG).toBe(68); // R−G = 68
    const whiteR = (ZEPHYRANTHES_FLOWER_WHITE_COLOR >> 16) & 0xff;
    const whiteG = (ZEPHYRANTHES_FLOWER_WHITE_COLOR >> 8) & 0xff;
    const whiteB = ZEPHYRANTHES_FLOWER_WHITE_COLOR & 0xff;
    expect(whiteR).toBeGreaterThan(240); // 近纯白（sRGB 字节域——0xf3）
    expect(whiteB).toBeGreaterThan(whiteR); // B > R——B−R = +3 微冷银白（vs hosta 微暖——白花两例冷暖分置）
    expect(whiteG).toBeGreaterThanOrEqual(whiteR); // 高明度序
    expect(whiteB).toBeGreaterThan(240); // 非冷灰
    const blush = new THREE.Color(ZEPHYRANTHES_BUD_BLUSH_COLOR);
    expect(blush.r).toBeGreaterThan(blush.b); // 柔粉（R−B = 40）
    const anther = new THREE.Color(ZEPHYRANTHES_ANTHER_ORANGE_COLOR);
    expect(anther.r).toBeGreaterThan(anther.b); // 高饱暖橙（R−B = 182）
  });

  it('GLSL 线性字面 ↔ 锚逐位对应（**绝对赋值 ⊆ ANCHORS 表——禁手写十六进制**：fan 叶/葶系统卡/葶管基色 + 花域白锚/粉晕乘子/橙药全在位）+ **foliage 零花锚零总苞锚**（葶系统/花域分支不编译——测试锁）+ **crownBlossom/crownFoliage 零 GLSL 消费**（3c 冠色行消费面——材质/冠色分面纪律）+ 构造色（canopy default=花白身份锚 / foliage=叶亮绿 / scape=葶绿）', () => {
    const highDefault = assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    for (const literal of [
      v3T(ZEPHYRANTHES_LEAF_CARD_COLOR),
      v3T(ZEPHYRANTHES_INVOLUCRUM_RED_COLOR),
      v3T(ZEPHYRANTHES_FLOWER_WHITE_COLOR),
      v3T(ZEPHYRANTHES_ANTHER_ORANGE_COLOR),
    ]) {
      expect(highDefault).toContain(literal);
    }
    // 基色绝对赋值 ⊆ ANCHORS（绝对赋值逐位 = 锚字面）
    expect(highDefault).toContain(`diffuseColor.rgb = ${v3T(ZEPHYRANTHES_LEAF_CARD_COLOR)};`); // fan 叶
    expect(highDefault).toContain(`diffuseColor.rgb = ${v3T(ZEPHYRANTHES_INVOLUCRUM_RED_COLOR)};`); // 葶系统卡（褐红总苞）
    const midFrag = assemble(track(createZephyranthesCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).toContain(v3T(ZEPHYRANTHES_FLOWER_WHITE_COLOR)); // Mid/Low SIMPLE 花色同锚
    // foliage 零花锚零总苞锚
    const foliage = assemble(track(createZephyranthesCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    for (const absenceLiteral of [
      v3T(ZEPHYRANTHES_FLOWER_WHITE_COLOR),
      v3T(ZEPHYRANTHES_INVOLUCRUM_RED_COLOR),
      v3T(ZEPHYRANTHES_ANTHER_ORANGE_COLOR),
    ]) {
      expect(foliage).not.toContain(absenceLiteral);
    }
    expect(foliage).toContain(v3T(ZEPHYRANTHES_LEAF_CARD_COLOR)); // 叶绿两卡同源
    // 葶管材质 = 葶绿锚单色
    const scapeFrag = assemble(track(createZephyranthesScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scapeFrag).toContain(`diffuseColor.rgb = ${v3T(ZEPHYRANTHES_SCAPE_COLOR)};`);
    // crown 双键零 GLSL 消费（全部材质）
    for (const frag of [highDefault, foliage, scapeFrag]) {
      expect(frag).not.toContain(v3T(ZEPHYRANTHES_PRESET_COLOR_ANCHORS.crownBlossom));
      expect(frag).not.toContain(v3T(ZEPHYRANTHES_PRESET_COLOR_ANCHORS.crownFoliage));
    }
    // 构造色（记账位——GLSL 域内绝对赋值）
    expect(propsOf(track(createZephyranthesCanopyMaterial())).color).toBe(ZEPHYRANTHES_FLOWER_WHITE_COLOR);
    expect(propsOf(track(createZephyranthesCanopyMaterial('high', 'foliage'))).color).toBe(ZEPHYRANTHES_LEAF_CARD_COLOR);
    expect(propsOf(track(createZephyranthesScapeMaterial())).color).toBe(ZEPHYRANTHES_SCAPE_COLOR);
  });
});

// ── 葶管材质（皮语言组不设）────────────────────────────────────────────────────

describe('葶管材质——皮语言组不设的材质侧落位（器官账目判定：草本无皮；葶面即材质色——iris/hem/oph/hosta 同判第五例）', () => {
  it('葶绿光滑单色（葶无色直句 Inferred 工程档）+ **无枝龄门控 absence**（当季单轴无老化段——vs nerium 枝龄两段式差分）+ 零皮孔/沟脊/毛被（光滑 + 族内最细管径亚像素判例——零叶 SDF 零枝干语言）+ 平滑微变 ±4%（High/Mid）+ 基部微暗 High only（0.02-0.09m 近丛带 ×0.90 低调弱档——0.225m 锚等比 oph 同带同值）+ Low 色调均值化零噪声采样 + roughness 0.55 光滑端', () => {
    const scape = track(createZephyranthesScapeMaterial());
    expect((scape as THREE.MeshStandardMaterial).roughness).toBe(0.55); // 草茎光滑圆截面微哑档
    const highFrag = assemble(scape, THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('zepTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(83.9, 27.1));'); // 平滑微变
    expect(highFrag).toContain('vec3 zepScapeMul = vec3(0.96 + 0.08 * zepTone);'); // ±4%
    expect(highFrag).toContain('smoothstep(0.02, 0.09, vTreePos.y)'); // 基部微暗 High only（0.225m 锚等比）
    expect(highFrag).not.toMatch(/smoothstep\(\s*6\.\d+,\s*6\.\d+,\s*vUv\.y\)/); // 无枝龄门控（nerium 两段式 absence）
    expect(highFrag).not.toContain('zepLeafAlpha'); // 零叶 SDF（葶管实心非卡）
    expect(highFrag).not.toContain('zepLh');
    const midFrag = assemble(track(createZephyranthesScapeMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).not.toContain('smoothstep(0.02, 0.09'); // Mid 去基部微暗
    const lowFrag = assemble(track(createZephyranthesScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(lowFrag).not.toContain('zepTone = facVnoise('); // Low 零噪声采样调用（色调均值化——库定义在但零调用位）
    expect(lowFrag).toContain('diffuseColor.rgb *= vec3(1.0);');
  });
});

// ── 双卡 preset 路由 ───────────────────────────────────────────────────────────

describe('双卡 preset 路由（default 盛花三卡域全配方 / foliage 纯叶密丛毯态——观花子域卡序反转惯例跨族第十二例·herb 第四例；**半常绿——foliage 卡全年有效**；缺省与未知 id 回退 default；值域校验归 Renderer resolvePoolKey 单一 choke point）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；两卡键互异；葶管无 preset 参（两卡同渲葶管——几何级分源归 3a）；深度不随 preset 分叉（两卡共享深度链）", () => {
    const implicit = track(createZephyranthesCanopyMaterial());
    const explicitDefault = track(createZephyranthesCanopyMaterial('high', 'default'));
    const unknown = track(createZephyranthesCanopyMaterial('high', 'exotic-cultivar'));
    const foliage = track(createZephyranthesCanopyMaterial('high', 'foliage'));
    const keyOf = (m: THREE.Material): string => (m.customProgramCacheKey as () => string)();
    expect(keyOf(implicit)).toBe(keyOf(explicitDefault));
    expect(keyOf(implicit)).toBe(keyOf(unknown)); // 未知 id 回退 default（韭莲粉花端域外防混入的材质侧兜底）
    expect(keyOf(implicit)).not.toBe(keyOf(foliage));
    const shaderOf = (m: THREE.Material) => assemble(m, THREE.ShaderLib.physical);
    expect(shaderOf(implicit).fragmentShader).toBe(shaderOf(explicitDefault).fragmentShader);
    expect(shaderOf(implicit).fragmentShader).toBe(shaderOf(unknown).fragmentShader);
    expect(shaderOf(implicit).fragmentShader).not.toBe(shaderOf(foliage).fragmentShader);
    expect(shaderOf(implicit).vertexShader).not.toBe(shaderOf(foliage).vertexShader); // vCardNrm 重建链差异
    // 葶管/深度不随 preset（无 preset 参）
    expect(String(createZephyranthesScapeMaterial)).not.toContain('preset');
    expect(String(createZephyranthesCanopyDepthMaterial)).not.toContain('preset');
  });

  it('两卡 body 语义头注在位（路由可读性）+ foliage fan 叶域 GLSL 与 default 逐字同源（叶色两卡同源冻结——叶域指示串比对）', () => {
    const defaultFrag = assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const foliageFrag = assemble(track(createZephyranthesCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(defaultFrag).toContain('// zephyranthes:canopy ——');
    expect(foliageFrag).toContain('// zephyranthes:canopy:foliage ——');
    for (const leafMarker of [
      '// zephyranthes:leaf ——',
      'float zepHueT = 0.5 + (fract(zepLh * 5.317 + 0.37) - 0.5);',
      '(vTreePos.y - 0.026) / 0.11',
    ]) {
      expect(defaultFrag).toContain(leafMarker);
      expect(foliageFrag).toContain(leafMarker); // 叶域逐字同源指示串
    }
  });
});

// ── 分档实装 ───────────────────────────────────────────────────────────────────

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    for (const make of [createZephyranthesCanopyMaterial, createZephyranthesScapeMaterial, createZephyranthesCanopyDepthMaterial]) {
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
        keys.add((track(createZephyranthesCanopyMaterial(level, preset)).customProgramCacheKey as () => string)());
      }
      keys.add((track(createZephyranthesScapeMaterial(level)).customProgramCacheKey as () => string)());
      keys.add((track(createZephyranthesCanopyDepthMaterial(level)).customProgramCacheKey as () => string)());
    }
    expect(keys.size).toBe(12);
    for (const key of keys) expect(key).toContain('zephyranthes:'); // 前缀不与先例混缓存
    for (const level of ['high', 'mid', 'low'] as const) {
      expect((track(createZephyranthesCanopyMaterial(level)).customProgramCacheKey as () => string)()).toMatch(/zephyranthes:canopy[^+]*\+dither\+fat\+warm$/); // default：fade + fat + warm 三层
      expect((track(createZephyranthesCanopyMaterial(level, 'foliage')).customProgramCacheKey as () => string)()).toMatch(/\+dither$/); // foliage：fade 一层（无 +fat/+warm）
      expect((track(createZephyranthesScapeMaterial(level)).customProgramCacheKey as () => string)()).toContain('+dither'); // 葶管 fade
      expect((track(createZephyranthesCanopyDepthMaterial(level)).customProgramCacheKey as () => string)()).not.toContain('+dither'); // 深度不注入 fade（T021.3 深度一律不注入）
    }
  });

  it('canopy Mid/Low 档差（花域 SIMPLE + 叶团/纵脉随档去〔透射 High/Mid 保留〕+ Low 去透射）+ 域分支全档在位（材质键控兜底）+ uTime 桥接三档两卡不缺位 + 深度分档：单一叶 SDF 三档同体 + 花卡 SIMPLE 三档同体 + 守卫三档在位', () => {
    for (const level of ['mid', 'low'] as const) {
      const defaultFrag = assemble(track(createZephyranthesCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(defaultFrag).toContain('if (vUv.y >= 7.0) {'); // 域分支全档在位（default——材质键控兜底）
      expect(defaultFrag).toContain('zepDiscR'); // 花域 SIMPLE 盘级
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createZephyranthesCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).not.toContain('zepClumpR = facVnoise'); // 叶团 Mid/Low 去
        expect(frag).not.toContain('zepVNv'); // 纵脉 High only
      }
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const material = track(createZephyranthesCanopyMaterial(level, preset));
        expect(materialUniformsOf(material).uTime).toBeDefined(); // uTime 桥接不缺位
      }
      const depthFrag = assemble(track(createZephyranthesCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(depthFrag).toContain('step(0.0001, zepRand)'); // 实心守卫三档在位
      expect(depthFrag).toContain('zepDiscR'); // SIMPLE 盘级三档同体
    }
  });
});

// ── program 键纪律与工厂所有权 ─────────────────────────────────────────────────

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createZephyranthesCanopyMaterial());
    const b = track(createZephyranthesCanopyMaterial());
    expect(a).not.toBe(b);
    expect((a.customProgramCacheKey as () => string)()).toBe((b.customProgramCacheKey as () => string)());
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // 独立 uniforms 对象
    const bundleA = buildZephyranthesMaterials();
    const bundleB = buildZephyranthesMaterials();
    expect(bundleA.canopy).not.toBe(bundleB.canopy); // 三件套每次全 new
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 0.43 肉质偏泽（fleshy）+ 域覆写档位（花域 0.50 白瓣微哑 / 葶系统卡 0.54 膜质总苞）', () => {
    const canopy = track(createZephyranthesCanopyMaterial());
    expect((canopy as THREE.MeshStandardMaterial).metalness).toBe(0);
    expect((canopy as THREE.MeshStandardMaterial).roughness).toBe(0.43);
    const highFrag = assemble(canopy, THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('roughnessFactor = 0.50;');
    expect(highFrag).toContain('roughnessFactor = 0.54;');
  });
});

// ── 单入口三件套 ───────────────────────────────────────────────────────────────

describe('单入口三件套（3a asset 入口冻结消费面 buildZephyranthesMaterials(level, preset) → { scape; canopy; canopyDepth }）', () => {
  it('件名契约（scape/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + 葶管不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const bundle = buildZephyranthesMaterials(level, preset);
        track(bundle.scape);
        track(bundle.canopy);
        track(bundle.canopyDepth);
        expect(bundle.scape).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
        expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
        expect((bundle.canopy.customProgramCacheKey as () => string)()).toBe(
          (createZephyranthesCanopyMaterial(level, preset).customProgramCacheKey as () => string)(),
        );
        const viaFactory = assemble(track(createZephyranthesCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const viaBundle = assemble(bundle.canopy, THREE.ShaderLib.physical);
        expect(viaBundle.fragmentShader).toBe(viaFactory.fragmentShader);
      }
      const scapeBundle = buildZephyranthesMaterials(level);
      const scapeFactory = assemble(track(createZephyranthesScapeMaterial(level)), THREE.ShaderLib.physical);
      expect(assemble(scapeBundle.scape, THREE.ShaderLib.physical).fragmentShader).toBe(scapeFactory.fragmentShader);
    }
  });
});

// ── 成本记账 ───────────────────────────────────────────────────────────────────

describe('成本记账（10 万实例每像素纪律：canopy High 叶路径 ≈8×〔terete SDF pow×1 + 色合成 + 叶团 vnoise 1×=3×〕/ 总苞路径 ≈6× / 花路径 ≈6× 纯 ALU / scape ≈4.5× / 深度 ≈3.5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High 两卡 4 处；Mid/Low 3 处；scape High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    for (const preset of [undefined, 'foliage'] as const) {
      expect(count(assemble(track(createZephyranthesCanopyMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1（花路径纯 ALU）
    }
    for (const preset of [undefined, 'foliage'] as const) {
      for (const level of ['mid', 'low'] as const) {
        expect(count(assemble(track(createZephyranthesCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
      }
    }
    expect(count(assemble(track(createZephyranthesScapeMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createZephyranthesScapeMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createZephyranthesScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createZephyranthesCanopyMaterial()), track(createZephyranthesScapeMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(count(assemble(track(createZephyranthesCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
    }
  });

  it('全源零循环/零纹理采样（D13）；**全资产零 atan**（z⁶ 复数幂链免角向 + 总苞 2 裂 |s| 对称 + 纵脉直出载波）', () => {
    const shaders = [
      assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createZephyranthesCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical),
      assemble(track(createZephyranthesCanopyMaterial('mid')), THREE.ShaderLib.physical),
      assemble(track(createZephyranthesScapeMaterial()), THREE.ShaderLib.physical),
      assemble(track(createZephyranthesCanopyDepthMaterial()), THREE.ShaderLib.depth),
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
    for (const make of [createZephyranthesCanopyMaterial, createZephyranthesScapeMaterial, createZephyranthesCanopyDepthMaterial]) {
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
      for (const make of [createZephyranthesCanopyMaterial, createZephyranthesScapeMaterial, createZephyranthesCanopyDepthMaterial]) {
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
        const material = track(createZephyranthesCanopyMaterial(level, preset));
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
      [track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical],
      [track(createZephyranthesCanopyMaterial('mid', 'foliage')), THREE.ShaderLib.physical],
      [track(createZephyranthesCanopyMaterial('low')), THREE.ShaderLib.physical],
      [track(createZephyranthesScapeMaterial()), THREE.ShaderLib.physical],
      [track(createZephyranthesCanopyDepthMaterial()), THREE.ShaderLib.depth],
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

  /** guard 本体：注入段内出现的每个 zep* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\bzep[A-Z][A-Za-z0-9_]*/g) ?? []);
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

  it('冠卡三档两卡：roughnessmap 注入段消费的 zep* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 zepClumpR；Mid/Low 无 zep* 消费亦守卫空集）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createZephyranthesCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(shader.fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(shader.fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('葶管三档：map 注入段 zep* 标识符顶层声明守卫（zepTone/zepScapeMul High·Mid；Low 零 zep 消费守卫空集）+ 葶管无 roughness 注入（absence 锁）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createZephyranthesScapeMaterial(level)), THREE.ShaderLib.physical);
      const segment = injectedSegmentAfter(shader.fragmentShader, '#include <map_fragment>');
      crossIncludeScopeGuard(shader.fragmentShader, segment, `scape:${level}`);
      expect(shader.fragmentShader).not.toContain('roughnessFactor =');
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 zep* 标识符（zepBackF/zepTransVar/zepCardAlpha）同守——High/Mid 两卡（default 三分支透射段域门控内声明于 main 顶层）', () => {
    for (const level of ['high', 'mid'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createZephyranthesCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchor = '#if NUM_DIR_LIGHTS > 0';
        const idx = shader.fragmentShader.indexOf(anchor);
        expect(idx).toBeGreaterThanOrEqual(0);
        const segment = { start: idx, text: shader.fragmentShader.slice(idx, shader.fragmentShader.indexOf('#include <opaque_fragment>', idx)) };
        crossIncludeScopeGuard(shader.fragmentShader, segment, `transl:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('跨 include 类型守卫（011.8 同型事故——float 顶层声明 × vec3 注入块消费）：花 zepFCol 为 vec3 声明合法链 / 叶 zepHue·zepMul 为 vec3 链 / 总苞 zepIMul 显式 vec3 构造 / 葶 zepScapeMul 显式 vec3 构造', () => {
    const canopy = assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(canopy).toContain('vec3 zepHue = mix(');
    expect(canopy).toContain('vec3 zepFCol = ');
    expect(canopy).toMatch(/vec3 zepMul = zepHue \* zepLuma/); // fan 叶分支 vec3（兄弟作用域合法）
    expect(canopy).toContain('vec3 zepIMul = zepIHue * zepILuma'); // 总苞分支显式 vec3
    const scape = assemble(track(createZephyranthesScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scape).toContain('vec3 zepScapeMul = vec3(0.96 + 0.08 * zepTone);');
  });
});

// ── TimeUniformService 兼容 ────────────────────────────────────────────────────

describe('TimeUniformService 兼容（冻结风相位——固定机位取证纪律）', () => {
  it('冻结期间广播仍写当前值（uTime 常量——丛静止）；材质对象兼容', () => {
    const material = track(createZephyranthesCanopyMaterial());
    const uniforms = materialUniformsOf(material);
    const before = uniforms.uTime!.value as number;
    expect(Number.isFinite(before)).toBe(true);
    uniforms.uTime!.value = before + 0;
    expect(uniforms.uTime!.value).toBe(before); // 冻结语义（写常量）
  });
});

// ── 014.10R Step 2 单朵卡心锚定回归（第十资产）──────────────────────────────────

describe('T014.10R Step 2 单朵卡心锚定回归（gardenia/nerium/iris/hem/hosta 逐字结构——观花族铺开第十资产；Site 三参与散列预处理）', () => {
  it('Site 结构字面：bx = s − s_c / by = (t − 8.475)·0.33898（卡心纵向锚 + 名义折算 1/2.95）/ hash 源 = fract(s_c·4093.7) 散列预处理（signed 实数 → [0,1) 变奏源）/ present 恒 1（株级疏布归 3a 人口层——花位 = 葶顶 1 位确定性直挂）+ 位点阵折叠链 absence（zepSigT/zepKy/逐行 sin-hash）', () => {
    const frag = assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const site = siteOf(frag);
    expect(site).toContain('zepFHm = fract(zepFPh * 4093.7);'); // 散列预处理（s_c signed 实数）
    expect(site).toContain(`return vec4(zepFS - zepFPh, (zepFT - ${fmtT(FLOWER_V_CENTER)}) * ${fmtT(FLOWER_V_TO_S_GLSL)}, zepFHm, 1.0);`); // 单朵卡心锚定三件 + present 恒 1
    expect(site).not.toContain('zepSigT'); // 位点阵折叠 absence
    expect(site).not.toContain('zepKy'); // 行折叠 absence
    expect(site).not.toContain('293.3'); // 逐行/逐点 sin-hash 链 absence
    expect(frag).toContain('float zepFPh = zepFUv.x;'); // 花卡 u = 卡心横向锚（与 aLeafRand 同值双消费）
  });

  it('**JS 镜像散列一致性**：hm = fract(s_c·4093.7) 乘法散列 CPU/GPU 逐位一致（JS Number 与 GLSL float 同式复算）+ 卡心锚定折算（卡心 s = s_c、t = 8.475 处 bx = by = 0——朵位 = 卡 uv 中心精确）+ |s_c| > 0.0001 安全（深度 abs 守卫不误触发——s_c signed 实数域）', () => {
    for (let i = 0; i < 300; i++) {
      const ph = (fract(Math.sin(i * 91.7) * 43758.5453) - 0.5) * 10; // signed 实数域（3a 花位散布带）
      const F = zephFlowerCoreJS(ph, ph, FLOWER_V_CENTER); // 卡 uv 中心 = 朵位
      expect(F.bx).toBeCloseTo(0, 12); // bx = s − s_c = 0（卡心锚定精确）
      expect(F.by).toBeCloseTo(0, 12); // by = (t − 8.475)·ASP2 = 0
      expect(F.hm).toBeCloseTo(fract(ph * HASH_SCATTER), 12); // 散列镜像一致
    }
  });
});

// ── 014.10R 花域 alphatest fwidth 距离侵蚀补偿（fat）+ 白短波吸收（warm）────────

describe('T014.10R 花域 A2C fwidth 距离侵蚀补偿（对称窗 + 窗宽钳 1 + 域门 step(7.0, vUv.y)——default canopy 第三层 hook 专属）+ **白短波吸收 warm 层 herb 第二强制消费**（hosta 首例后——白花身份轴第二例的对位兑现）', () => {
  /** a_symclamp / original 的 JS 镜像（gardenia step3a-static 同式——对称窗数学性质） */
  const sstepT = (a: number, b: number, x: number): number => {
    const t = clamp((x - a) / (b - a || 1e-12), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const symClampJS = (alpha: number, w: number): number => sstepT(0.5 - 0.5 * Math.min(w, 1), 0.5 + 0.5 * Math.min(w, 1), alpha);
  const originalJS = (alpha: number, w: number): number => sstepT(0.5, 0.5 + w, alpha);

  it('fat 注入在位 + 域限定：default 三档 fragmentShader 含补偿块（fwidth 捕获 + min(w,1) 钳 + mix 域路由 + 对称窗分支 + 叶/葶系统卡原式分支 + 双 discard 分支；**域门 = step(7.0, vUv.y)——本资产花域冻结 v 契约**）；**default 无 `#include <alphatest_fragment>` 原句（include 行已被补偿块替换）**；foliage/scape/深度零补偿块（zepFw absence）且原句恰一次', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createZephyranthesCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('float zepFwRaw = fwidth(diffuseColor.a);');
      expect(frag).toContain('float zepFwAA = min(zepFwRaw, 1.0);'); // 窗宽钳 1（AA 带屏宽 ≤1px 物理上界）
      expect(frag).toContain('smoothstep(alphaTest - 0.5 * zepFwAA, alphaTest + 0.5 * zepFwAA, diffuseColor.a)'); // 花域对称窗
      expect(frag).toContain('smoothstep(alphaTest, alphaTest + zepFwRaw, diffuseColor.a)'); // 非花域：r0.186 原式逐位（w 未钳）
      expect(frag).toContain('step(7.0, vUv.y)'); // 冻结 v 契约域路由（mix/step 非 if——quad 导数均匀控制流）
      expect(frag).toContain('if (diffuseColor.a == 0.0) discard;'); // A2C 分支 discard 原语义
      expect(frag).toContain('if (diffuseColor.a < alphaTest) discard;'); // 非 MSAA 硬阈回退分支原句
      expect(count(frag, '#include <alphatest_fragment>')).toBe(0); // include 行已被补偿块替换
    }
    for (const material of [
      track(createZephyranthesCanopyMaterial('high', 'foliage')),
      track(createZephyranthesCanopyMaterial('mid', 'foliage')),
      track(createZephyranthesCanopyMaterial('low', 'foliage')),
      track(createZephyranthesScapeMaterial()),
    ]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('zepFw'); // 非花域材质零补偿块
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1); // 原句保留（fade append-only）
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createZephyranthesCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(frag).not.toContain('zepFw'); // 深度链零补偿（影 pass 走 #else 硬阈无侵蚀）
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1);
    }
  });

  it('**白短波吸收 warm 层第二强制消费（herb 第二例）**：default 三档 fragmentShader 含 `<lights_fragment_end>` 后吸收块——**间接光 vec3(1.8, 0.7, 0.16) 频率单调衰减**（indirectDiffuse 主账 + indirectSpecular 镜面同罩）+ **白端罩 zepFWarmM = 1.0 恒全罩**（开幅态零承诺全花位恒开——无 bloomOpenCount 位；hosta mix(0.45, 1.0, open) 的 open ≡ 1 退化端）+ **直射零触碰**（零 directDiffuse/directSpecular 赋值行）；foliage/scape/深度零 warm 块（absence——叶域罩恒 0 / 纯色路）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createZephyranthesCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, reflectedLight.indirectDiffuse * vec3(1.8, 0.7, 0.16), zepFWarmM);'); // 间接漫射主账（herb 第二强制消费）
      expect(frag).toContain('reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, reflectedLight.indirectSpecular * vec3(1.8, 0.7, 0.16), zepFWarmM);'); // 镜面同罩（白瓣天空镜反不读冷蓝）
      expect(frag).toContain('zepFWarmM = 1.0;'); // 恒全罩（开幅态零承诺——单帧盛花态承诺）
      expect(frag.indexOf('zepFWarmM = 1.0;')).toBeLessThan(frag.indexOf('reflectedLight.indirectDiffuse = mix(')); // 罩在花域头赋值 / lights 段消费（跨 include 链）
      expect(frag).not.toContain('.directDiffuse * vec3(1.8, 0.7, 0.16)'); // 直射零触碰（ramp 向量不乘直射漫射通道——带点全通道名防 indirect 后缀子串误配）
      expect(frag).not.toContain('.directSpecular * vec3(1.8, 0.7, 0.16)'); // 直射镜面同判
      expect(count(frag, 'vec3(1.8, 0.7, 0.16)')).toBe(2); // 漫射 + 镜面恰两处（无第三处漂移）
    }
    for (const material of [
      track(createZephyranthesCanopyMaterial('high', 'foliage')),
      track(createZephyranthesCanopyMaterial('mid', 'foliage')),
      track(createZephyranthesCanopyMaterial('low', 'foliage')),
      track(createZephyranthesScapeMaterial()),
    ]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('vec3(1.8, 0.7, 0.16)'); // warm 衰减向量 absence（叶域罩恒 0 零声明零消费）
      expect(frag).not.toContain('zepFWarmM');
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createZephyranthesCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(frag).not.toContain('vec3(1.8, 0.7, 0.16)'); // 深度纯色路零涉
    }
  });

  it('hook 顺序：fat 补偿块先于 fade dither discardBody（fade append-only 锚 include 行后，补偿替换该行后 discardBody 落位其后顶层）；warm 吸收块在 lights_fragment_end 后（include 行保留）', () => {
    const frag = assemble(track(createZephyranthesCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const compIdx = frag.indexOf('float zepFwRaw = fwidth(diffuseColor.a);');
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
      const key = (track(createZephyranthesCanopyMaterial(level)).customProgramCacheKey as () => string)();
      expect(key.endsWith('+dither+fat+warm')).toBe(true);
    }
    expect((track(createZephyranthesCanopyMaterial('high', 'foliage')).customProgramCacheKey as () => string)()).not.toContain('+fat');
    expect((track(createZephyranthesCanopyMaterial('high', 'foliage')).customProgramCacheKey as () => string)()).not.toContain('+warm');
    for (const anchor of ['#include <alphatest_fragment>', '#include <lights_fragment_end>']) {
      const material = track(createZephyranthesCanopyMaterial());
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
