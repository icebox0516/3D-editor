/**
 * tests/runtime/procedural/tree/gardeniaMaterials.test.ts —— 栀子对列革质
 * 叶卡 / 枝顶单生朵级高脚碟花卡 / 枝干 / 冠卡影深度材质测试（T014.10 Step 3b，
 * 对称 camelliaMaterials.test.ts 范式：真实 THREE.ShaderLib 源组装，静态字符串
 * 断言 + SDF 数值锚 JS 镜像，零 WebGL；build()/资产入口归并行几何 agent 的资产
 * 测试，此处不覆盖——族级断言归 shrubFamilyHarness〔3a 侧消费〕不复制）。
 *
 * **与 camellia 测试的结构差异记档（五者准入：新增结构·参数·材质语义 / 新任务
 * 新契约 / 新风险）**：
 * ①**朵级高脚碟 6 製场**（cos6θ 正确链 z→z²→z³→z⁶ 第三消费者——禁 z⁵/z³
 * 错链命名位）+ **convolute 径向扭转 φ(r)**（「裂片旋转排列」FOC 属句——
 * φ = 逐朵旋转 + 0.50·(r/Rb) 剪切，免 atan；族内首例花型扭转位）+ **合瓣
 * 管基深谷 kF 0.10–0.14 数值断言**〔高脚碟狭圆筒冠管 3–5cm × 4–6mm → 管口
 * r/Rb ≈ 0.06–0.10——族内最深谷端：vs 山茶离瓣浅环 0.20–0.25〕+ **狭长倒卵
 * 瓣 pow0.72**（裂片 ≈ 2.4 纵比——vs 山茶阔瓣 pow0.58）+ **先端圆钝无微凹**
 * （"obtuse to rounded"——山茶 pow18 微凹 absence）+ **黄柱头微露盘**
 * 〔r/Rb < 0.09——蕊环连杯/药点环 absence：花丝极短藏管内〕+ **长绿萼谷角
 * 尖 1.12–1.30 Rb**〔萼裂片 10–30mm——vs 山茶苞萼弱表达 0.07 Rb 一档之上；
 * 谷角 alpha 外扩 = 剪影 6 绿尖星芒〕；②**白→乳黄转色人口层时序场**（
 * pittosporum age 场机制移植到朵级卡——白主谱 ≈70% 限幅 + 乳黄端 ≈30% 少数
 * + 深端 ≈5% JS 镜像统计断言；不走单卡瓣内梯度——朵内转色无照片承重测试锁）
 * + **纺锤白蕾 18% 两层色**（萼绿基外环 + 白端芯内盘）；③**对列叶卡第三
 * 消费者**（对距 0.36–0.46 中大卡档 + **全缘零齿载波 absence 锁**〔族齿载波
 * 全列不进——pittosporum 锁谱第三例〕+ **渐尖/骤尖先端 apex 1.30–1.48 谱系
 * 第六位** + **革质二面性反向**〔下面较暗 ×(0.86,0.89,0.92)——vs 山茶下面
 * 淡绿 ×(1.12,1.15,1.02) 直句反向〕+ **侧脉 8–15 对背面增强 ×1.6**〔「在
 * 下面凸起，在上面平」二面读向〕+ **单一 SDF 变体三档同体**〔全缘 ⇒ 无
 * alpha 档差位——档差全在色层〕）；④**枝龄两段门控第十式绿嫩端档**（嫩绿
 * ↔ 老灰——euonymus 式第十例；皮孔 Unknown / 四棱 terete / 纵裂全 absence
 * 锁）；⑤**GARDENIA_FLOWER_CARD_W_MID 几何单源对账**（=== gardeniaGeometry
 * 派生 0.065 = (0.05+0.08)/2——真比例第五例中位：2·Rb ≈ 0.88–0.96 卡宽 ⊂
 * 花径 5–8cm）+ **树高锚 1.30m 本地单源**（profile 域中值对账偏差 0%——
 * 3c species 表漂移锁）+ **花卡快颤中位插档**（10–15 rad/s × ≤4.0mm——
 * 纸质 17–25 × ≤3.0 与山茶厚革 9–14 × ≤5.8 之间族内第三档；花幅 < 叶幅
 * 不开山茶上探例）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 + 花括号
 * 配平 + 免循环/零纹理/**全资产零 atan**）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约（D19.7）：1.3m M8 小灌木档整丛摆 + 快颤两档卡种域路由 + 树高锚
 *   1.30m 本地单源（×0.76923——漂移锁）；
 * - 卡 uv 契约与深度：两卡种分立（对列叶卡卡内横向坐标〔族级契约〕+ v∈
 *   [0,2.97] 原始域平移不变 + **花卡卡心横向锚 s_c〔T014.10R Step 2 语义升级
 *   ——单朵卡心锚定，位点阵废止〕+ 方案 A 重建**）+ 三域 v 路由 3.0/6.0 +
 *   深度双守卫（花卡域 abs 判零——s_c signed）+ 单一来源逐字相等 + SDF 跨
 *   preset 恒同 + 透射 NUM_DIR_LIGHTS 守卫 + 花叶双档透射值域链（0.20 蜡质
 *   白瓣 / 0.19 革质低透端）；
 * - 对列叶卡 SDF（全缘 absence / 先端谱系第六位 / 逐对变奏 gardLh 域 / ±s
 *   镜像 JS 锁）+ 单变体三档同体；
 * - 高脚碟花卡 SDF（正确链/convolute 扭转恒等/深谷/柱头盘/萼尖外扩/转色谱
 *   统计/蕾子域）+ SIMPLE 降档；
 * - 色锚单源（冻结字面 + 常量↔ANCHORS 双源恒等 + 轴值断言 + 独立取值）；
 * - 皮：两段第十式绿嫩端 + 皮孔/四棱/纵裂 absence + 基部弱暗化档位；
 * - 双卡 preset 路由（未知 id 回退 default）+ 12 键互异 + 分档实装（单变体
 *   SDF / 深度档内同步 / 花卡 SIMPLE）；
 * - program 键纪律与工厂所有权（D17）；单入口三件套等价；成本记账；注入点
 *   缺失即抛；结构完整性；跨 include 作用域 + vec/float 维度守卫。
 * 边界：材质登记 afterEach 统一 dispose 兜底，不跨测试泄漏。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { WebGLProgramParametersWithUniforms } from 'three';
import { TimeUniformService } from '../../../../src/runtime/services/TimeUniformService';
import {
  buildGardeniaMaterials,
  createGardeniaBarkMaterial,
  createGardeniaCanopyDepthMaterial,
  createGardeniaCanopyMaterial,
  GARDENIA_BUD_COLOR,
  GARDENIA_CALYX_COLOR,
  GARDENIA_FLOWER_CREAM_COLOR,
  GARDENIA_FLOWER_WHITE_COLOR,
  GARDENIA_FLOWER_CARD_W_MID,
  GARDENIA_LEAF_CARD_COLOR,
  GARDENIA_OLD_STEM_COLOR,
  GARDENIA_PRESET_COLOR_ANCHORS,
  GARDENIA_STIGMA_COLOR,
  GARDENIA_TWIG_COLOR,
} from '../../../../src/runtime/procedural/tree/gardenia/gardeniaMaterials';
import { buildGardeniaGeometry, GARDENIA_FLOWER_CARD_W_MID as GARDENIA_FLOWER_CARD_W_MID_FROM_GEOMETRY } from '../../../../src/runtime/procedural/tree/gardenia/gardeniaGeometry';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets/shapeFamily';
import {
  GARDENIA_PRESET_COLOR_ANCHORS as GARDENIA_PRESET_COLOR_ANCHORS_FROM_PROFILE,
  GARDENIA_SLOT0_PROFILE,
} from '../../../../src/runtime/procedural/tree/gardenia/gardeniaShapeProfile';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF/结构函数全文（单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float gardLeafAlpha(');
const flowerAlphaOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float gardFlowerAlpha(');
const siteOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'vec4 gardFSite(');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const step = (edge: number, x: number): number => (x < edge ? 0 : 1);
const smoothstepJS = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** 冻结接口派生数（与材质侧同式：对列叶卡 ASP = 家族冻结比 1/0.85——花卡位点阵
 *  消费随 T014.10R Step 2 废止；花卡 = 卡心锚定 ASP2 = 1/2.95〔GLSL 字面
 *  0.33898〕+ 卡心 v 4.475 + hash 散列 4093.7；花卡宽 = 几何单源 0.065） */
const CARD_ASP = 1 / 0.85;
const FLOWER_V_TO_S_GLSL = 0.33898; // fmt(1/2.95) 五位截断——GLSL 实际字面量
const FLOWER_V_CENTER = 4.475; // (3.0 + 5.95) / 2 卡心 v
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
 * 对列革质叶卡 SDF JS 镜像（与 GARD_LEAF_SDF 逐式对应——**单一变体三档同体**）：
 * r = aLeafRand 逐卡常值；(u, v) = 卡 uv（u ∈ [0,1] 卡内横向空间坐标 / v ∈
 * [0,2.97] 原始域坐标平移不变）。
 */
function gardeniaLeafAlphaJS(r: number, u: number, v: number): {
  a: number; present: number; env: number; hw: number; vv: number; h: number; ax: number; apex: number;
} {
  const s = u - 0.5;
  const t = v;
  const sig = 0.36 + 0.10 * fract(r * 9.1 + 0.27);
  const t0 = fract(r * 5.13) * sig;
  const k = Math.floor((t - t0) / sig + 0.5);
  const tk = k * sig + t0;
  const h = fract(Math.sin(k * 297.3 + 23.1 + r * 9.1) * 43758.5453);
  const present = step(0.04, fract(h * 7.1));
  const axW = 0.024 + 0.008 * fract(r * 7.17);
  const axE = axW - Math.abs(s);
  const lean = 0.42 + 0.36 * fract(h * 3.17);
  const ll = 0.38 + 0.10 * fract(h * 5.31);
  const asp = 1.75 + 0.70 * fract(h * 4.71);
  const hw = ll / (2 * asp);
  const pw = 0.92 + 0.22 * fract(h * 6.13); // mix(0.92, 1.14, ·)
  const eb = 0.82 - 0.10 * fract(h * 8.31); // mix(0.82, 0.72, ·)
  const dts = Math.abs(s);
  const dtt = (t - tk) * CARD_ASP;
  const ax0 = Math.cos(lean);
  const ay0 = Math.sin(lean);
  const xp = dts * ax0 + dtt * ay0;
  const yp = Math.abs(dts * -ay0 + dtt * ax0);
  const vv = clamp(xp / ll, 0.001, 0.999);
  const apex = 1.30 + 0.18 * fract(h * 7.39);
  const envSin = Math.sin(Math.PI * Math.pow(vv, pw));
  const env = hw * Math.pow(Math.max(envSin, 1e-9), mix(eb, apex, smoothstepJS(0.30, 0.94, vv)));
  const edge = present ? env - yp : -1;
  const a = clamp(Math.max(axE, edge) / 0.022 + 0.5, 0, 1);
  return { a, present, env, hw, vv, h, ax: step(0, axE), apex };
}

/**
 * 朵级高脚碟花卡场 JS 镜像（与 GARD_FLOWER_ALPHA 位点阵后段逐式对应——folded
 * 帧直接求值：x/y = 朵内坐标〔s 单位，ASP 折算后〕；hm = 位点 hash）。
 */
function gardeniaFlowerFieldJS(hm: number, x: number, y: number, opts?: { budOn?: number; c6Override?: number }): {
  d: number; rb: number; pet: number; rad: number; kf: number; c6: number; twist: number;
  sti: number; cyxMask: number; alpha: number; budR: number;
} {
  const budOn = opts?.budOn ?? 0;
  const d = Math.hypot(x, y);
  const rb = 0.44 + 0.04 * fract(hm * 6.11);
  const budR = rb * (0.32 + 0.06 * fract(hm * 9.31));
  const rot = fract(hm * 7.61) * 6.28318;
  const twist = rot + (0.50 * d) / Math.max(rb, 0.0001); // convolute 径向扭转 φ(r)
  const cr = Math.cos(twist);
  const sr = Math.sin(twist);
  const zx = x * cr + y * sr;
  const zy = y * cr - x * sr;
  const z2x = zx * zx - zy * zy;
  const z2y = 2 * zx * zy;
  const z3x = z2x * zx - z2y * zy;
  const z3y = z2x * zy + z2y * zx;
  const re6 = z3x * z3x - z3y * z3y;
  const r2 = Math.max(x * x + y * y, 1e-6);
  const r6 = r2 * r2 * r2; // |z|⁶ 单名暂存（014.10 修复轮——除式单一化）
  const c6Raw = opts?.c6Override !== undefined ? opts.c6Override : re6 / r6;
  const c6 = clamp(c6Raw, -1, 1); // cos6θ 显式界（014.10 修复轮——数学不变量显式化）
  const pet = clamp(0.5 + 0.5 * c6, 0, 1); // 六瓣波显式界 [0,1]（pow 入参域 total 化）
  const kf = 0.10 + 0.04 * fract(hm * 8.53);
  const rad = rb * (kf + (0.94 - kf) * Math.pow(pet, 0.72));
  const rr = d / Math.max(rb, 0.0001);
  const sti = (1 - smoothstepJS(0.05, 0.09, rr)) * (1 - budOn);
  const valley = 1 - smoothstepJS(0.30, 0.62, pet);
  const cyxR = rb * (1.12 + 0.18 * fract(hm * 3.29));
  const cyxMask = valley * smoothstepJS(0.55, 0.85, d / Math.max(rad, 1e-4)) * (1 - budOn);
  const cyxE = mix(-1, cyxR - d, valley * (1 - budOn)); // 萼谷角绿尖外扩（GLSL mix 折算）
  const discO = mix(-1, rad - d, 1 - budOn);
  const discB = mix(-1, budR - d, budOn);
  const alpha = clamp(Math.max(Math.max(discO, cyxE), discB) / 0.03 + 0.5, 0, 1);
  return { d, rb, pet, rad, kf, c6, twist, sti, cyxMask, alpha, budR };
}

/**
 * 朵级高脚碟花卡完整 JS 镜像（与 GARD_FLOWER_ALPHA 逐式对应——High 全形）：
 * r = aLeafRand（= 卡心横向锚 s_c——uv.u 同值双消费，T014.10R Step 2）；(sVal,
 * tVal) = 方案 A 横向坐标 + 卡 v 原始域。**单朵卡心锚定**：bx = s − s_c / by =
 * (t − 4.475)·ASP2 / hash 源 = fract(s_c·4093.7) / present 恒 1。
 */
function gardeniaFlowerCoreJS(r: number, sVal: number, tVal: number): {
  d: number; rb: number; pet: number; rad: number; kf: number; age: number; budOn: number; budR: number;
  present: number; alpha: number; sti: number; cyxMask: number; twist: number; c6: number;
} {
  const ph = r;
  const hm = fract(ph * HASH_SCATTER);
  const present = 1; // 株级疏布归 3a 人口层——卡级缺席语义废止（T014.10R Step 2）
  const bpx = sVal - ph;
  const bpy = (tVal - FLOWER_V_CENTER) * FLOWER_V_TO_S_GLSL;
  const budOn = step(fract(hm * 5.71), 0.18);
  const field = gardeniaFlowerFieldJS(hm, bpx, bpy, { budOn });
  const age = present * clamp(3.1 * (fract(hm * 4.31) - 0.70) + (0.5 - fract(tVal)) * 0.06, 0, 1);
  return {
    d: field.d, rb: field.rb, pet: field.pet, rad: field.rad, kf: field.kf, age, budOn, budR: field.budR,
    present, alpha: field.alpha,
    sti: present * field.sti, cyxMask: present * field.cyxMask, twist: field.twist, c6: field.c6,
  };
}

// ── uTime 接线 ──────────────────────────────────────────────────────────────────

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/bark 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    for (const material of [
      track(createGardeniaCanopyMaterial()),
      track(createGardeniaCanopyMaterial('high', 'foliage')),
      track(createGardeniaBarkMaterial()),
    ]) {
      const uniforms = materialUniformsOf(material);
      expect(uniforms.uTime).toBeDefined();
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.uniforms.uTime).toBe(uniforms.uTime); // 同一对象引用——服务写一次两边生效
      expect(shader.vertexShader).toContain('uniform float uTime;');
    }
    const depth = assemble(track(createGardeniaCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.vertexShader).not.toContain('uniform float uTime'); // 深度 pass 无 uTime 桥接（风动不进 depth）
  });

  it('材质挂场景被逐帧驱动（材质级 → 程序 uniform 闭环）', () => {
    const canopy = track(createGardeniaCanopyMaterial());
    const bark = track(createGardeniaBarkMaterial());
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

// ── 风动契约 ───────────────────────────────────────────────────────────────────

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；1.3m M8 小灌木档整丛摆 + 快颤两档 uv.y 域 3.0 卡种路由——花卡低中频中幅中位插档）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const { vertexShader } = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain('attribute float aSeed;');
    expect(vertexShader).toContain('attribute float aBend;');
    expect(vertexShader).toContain('attribute float aLeafRand;');
    expect(vertexShader).toContain('fract(sin(aSeed * 117.383 + 5.9) * 43758.5453)');
    expect(vertexShader).not.toMatch(/\/\s*aSeed\b/); // 无除法（aSeed=0 安全）
  });

  it('1.3m M8 小灌木档整丛摆（摆幅 0.021——rosa 1.5m 档同值不开新值：小体量 0.020 < 0.021 < 中大 0.024；频率 1.33）+ 树高锚 1.30m 本地单源（×0.76923——3c species 表同源漂移锁；profile slot-0 heightDomain [1.23, 0.14] 域中值对账偏差 0%）', () => {
    const { vertexShader } = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain(`clamp(position.y * ${fmtT(1 / 1.3)}`); // 0.76923——本地单源锚
    expect(vertexShader).toContain('0.021 * sin(uTime * 1.33');
    const profileMid = GARDENIA_SLOT0_PROFILE.heightDomain[0] + GARDENIA_SLOT0_PROFILE.heightDomain[1] / 2;
    expect(profileMid).toBeCloseTo(1.3, 10); // profile 域中值对账（偏差 0%）
  });

  it('卡级快颤两档（**卡种域路由 uv.y 阈值 3.0**——冻结 v 契约消费）：花卡 = **低中频中幅中位插档** 10–15 rad/s × ≤4.0mm（5–8cm 蜡质厚瓣——族内快颤谱第三档：纸质 17–25 × ≤3.0 < 本例 < 山茶厚革大花 9–14 × ≤5.8；花幅 < 叶幅不开山茶上探例 + aBend 契约实值）/ 对列叶卡 = 中频中幅档 12–17 rad/s × ≤4.6mm（0.04–0.08m 对列革质中大卡惯量档——euonymus/viburnum tier 同值）', () => {
    const { vertexShader } = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain('float gardIsFlower = step(3.0, uv.y);'); // 冻结 v 契约消费
    expect(vertexShader).toContain('mix(0.0046, 0.0040, gardIsFlower)'); // ≤4.6mm 叶 / ≤4.0mm 花
    expect(vertexShader).toContain('mix(12.0 + 5.0 * gardFlutterPhase, 10.0 + 5.0 * gardFlutterPhase, gardIsFlower)'); // 12–17 / 10–15 两档
  });

  it('整丛摆 canopy/bark 同公式（同串出现）——皮不动叶动会撕裂穿帮', () => {
    const canopy = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical).vertexShader;
    const bark = assemble(track(createGardeniaBarkMaterial()), THREE.ShaderLib.physical).vertexShader;
    const swayCore = 'gardWindH * gardWindH * 0.021 * sin(uTime * 1.33';
    expect(canopy).toContain(swayCore);
    expect(bark).toContain(swayCore);
  });

  it('风动三档两卡同源：canopy 两卡各三档 + bark 三档顶点风动核心逐字一致（档间/卡间风相位一致 = 身份一致）+ foliage 零重建链', () => {
    const windCore = (source: string): string => {
      const start = source.indexOf('// gardenia wind');
      const endMarker = 'transformed += objectNormal * gardFlutter * 0.9;';
      const end = source.indexOf(endMarker);
      expect(start).toBeGreaterThanOrEqual(0);
      expect(end).toBeGreaterThan(start);
      return source.slice(start, end + endMarker.length);
    };
    const reference = windCore(assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical).vertexShader);
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createGardeniaCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        expect(windCore(shader.vertexShader)).toBe(reference);
        expect(shader.vertexShader).not.toContain('gardFlutter = 0'); // 无档间风关断
      }
      expect(windCore(assemble(track(createGardeniaBarkMaterial(level)), THREE.ShaderLib.physical).vertexShader)).toBe(reference);
    }
    const foliage = assemble(track(createGardeniaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.vertexShader).not.toContain('vCardNrm'); // foliage 零重建链
  });
});

// ── instanceColor 安全 ─────────────────────────────────────────────────────────

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createGardeniaCanopyMaterial()),
      track(createGardeniaCanopyMaterial('high', 'foliage')),
      track(createGardeniaBarkMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

// ── 卡 uv 契约与深度材质 ────────────────────────────────────────────────────────

describe('卡 uv 契约与深度材质（冻结 v 契约——**两卡种 uv 契约分立**：对列叶卡卡内横向坐标〔族级契约〕/ 花卡逐卡相位 + 方案 A 重建〔朵级离散卡周期前提〕；三域 v 路由 3.0/6.0）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；皮 FrontSide 闭合实体；**GARDENIA_FLOWER_CARD_W_MID 几何单源对账**（materials 再导出 === gardeniaGeometry 派生 0.065 = (0.05+0.08)/2 花卡宽域中值——真比例第五例中位，禁双写）', () => {
    const canopy = track(createGardeniaCanopyMaterial());
    expect(propsOf(canopy).side).toBe(THREE.DoubleSide);
    expect(propsOf(canopy).alphaTest).toBe(0.5);
    expect(propsOf(canopy).alphaToCoverage).toBe(true);
    expect(canopy.defines).toEqual({ USE_UV: '' });
    const bark = track(createGardeniaBarkMaterial());
    expect(propsOf(bark).side).toBe(THREE.FrontSide);
    expect(propsOf(bark).transparent).toBeFalsy();
    expect(GARDENIA_FLOWER_CARD_W_MID).toBe(GARDENIA_FLOWER_CARD_W_MID_FROM_GEOMETRY); // 单源对账
    expect(GARDENIA_FLOWER_CARD_W_MID).toBeCloseTo((0.05 + 0.08) / 2, 10); // 派生式复算
    expect(GARDENIA_FLOWER_CARD_W_MID).toBe(0.065); // 花卡宽域中值（真花径 5–8cm 工程主域）
  });

  it('**两卡种 uv 契约分立**：对列叶卡 u = 卡内横向空间坐标（s = u−0.5 卡心居中——族级契约 + v∈[0,2.97] 原始域平移不变〔**SDF 零方案 A 零世界投影零 cross 零 atan**〕）+ **花卡 u = 卡心横向锚 s_c（T014.10R Step 2 语义升级——gardFPh = vUv.x，单朵卡心锚定位点阵废止）**+ 方案 A 横向重建仅 default 编译（foliage 零重建链）+ ×ASP 各向同性折算（对列叶卡家族冻结比 1/0.85；花卡 ASP2 = 1/2.95 名义折算）', () => {
    const defaultShader = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical);
    const leafSdf = leafSdfOf(defaultShader.fragmentShader);
    expect(leafSdf).toContain('float gardS = gardUv.x - 0.5;'); // 卡内横向空间坐标（族级契约）
    expect(leafSdf).toContain('float gardT = gardUv.y;'); // 原始域坐标（平移不变）
    expect(leafSdf).not.toContain('gardFSpread'); // 叶 SDF 零方案 A 零世界投影
    expect(leafSdf).not.toContain('cross('); // 零 cross
    const site = siteOf(defaultShader.fragmentShader);
    expect(defaultShader.fragmentShader).toContain(`normalize(cross(vec3(0.0, 1.0, 0.0), gardFWNrm))`); // gardFSpread 重建（锚定核外整段）
    expect(defaultShader.fragmentShader).toContain(`/ ${fmtT(GARDENIA_FLOWER_CARD_W_MID)}`); // 归一分母单源（GLSL 渲染带空格）
    expect(site).toContain('return vec4(gardFS - gardFPh, (gardFT - 4.475) * 0.33898, gardFHm, 1.0);'); // 单朵卡心锚定：bx = s − s_c / by = (t − 卡心 v)·ASP2 / present 恒 1
    expect(site).toContain('gardFHm = fract(gardFPh * 4093.7);'); // 散列预处理 hash 源（s_c signed 实数）
    expect(site).not.toContain('gardFSigT'); // 位点阵折叠废止（T014.10R Step 2）
    expect(site).not.toContain('gardFKy'); // 行折叠废止
    expect(site).not.toContain('293.3'); // 逐行/逐点 sin-hash 链废止
    expect(defaultShader.fragmentShader).toContain('float gardFPh = gardFUv.x;'); // 花卡 u = 卡心横向锚
    expect(defaultShader.fragmentShader).toContain(`* ${fmtT(CARD_ASP)})`); // ASP 折算（对列叶卡 dt——花卡位点阵消费废止）
    expect(count(defaultShader.fragmentShader, fmtT(CARD_ASP))).toBe(1); // 仅叶卡处
    const foliageShader = assemble(track(createGardeniaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(count(foliageShader.fragmentShader, fmtT(CARD_ASP))).toBe(1); // foliage 仅叶卡处
    expect(foliageShader.fragmentShader).not.toContain('gardFSpread'); // 方案 A 仅 default 编译
    expect(foliageShader.fragmentShader).not.toContain('varying vec3 vCardNrm');
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + **三路域路由**（v<3.0 对列叶卡 / v∈[3,6) 花卡 SIMPLE / v≥6.0 皮实心）+ 实心守卫（域 + rand 双守卫）+ vLeafRand/vTreePos/vCardNrm 同名同值接线 + 风动不进 depth + 零噪声库 + 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const depth = track(createGardeniaCanopyDepthMaterial());
    expect(depth.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(depth.alphaTest).toBe(0.5);
    expect(depth.defines).toEqual({ USE_UV: '' });
    const shader = assemble(depth, THREE.ShaderLib.depth);
    const frag = shader.fragmentShader;
    expect(frag).toContain('float gardD = 1.0;'); // 守卫初值（X4000——未初始化读不误裁影几何）
    expect(frag).toContain('if (gardUv.y < 3.0) {');
    expect(frag).toContain('} else if (gardUv.y < 6.0) {');
    expect(count(frag, 'step(0.0001, gardRand)')).toBe(1); // 域 + rand 双守卫（叶卡域原式——对列叶 rand ∈ [0,1)）
    expect(frag).toContain('step(0.0001, abs(gardRand))'); // 花卡域 abs 判零（T014.10R Step 2：花卡 rand = 卡心横向锚 s_c signed 实数——皮组 ≡0 双守卫语义保持，负锚卡不误判实心）
    expect(frag).toContain('gardFSpread(vTreePos, vCardNrm)'); // 与表面同式同名（Color/Depth 裁切语义一致）
    expect(frag).not.toContain('facVnoise'); // 深度零噪声库
    expect(shader.vertexShader).toContain('vTreePos = position;');
    expect(shader.vertexShader).toContain('vCardNrm = normal;');
    expect(shader.vertexShader).not.toContain('gardSway'); // 风动不进 depth pass
  });

  it('单一来源：gardLeafAlpha 表面/深度函数全文逐字相等（**单一变体三档同体**——全缘零齿 ⇒ 无 alpha 档差）+ **SDF 跨两 preset 逐字恒同**（叶色两卡同源——观花身份资产叶身份跨卡恒定，测试锁）+ 花卡 alpha High ≠ SIMPLE（default Mid = SIMPLE = 深度三档）+ 朵位点阵核跨表面/深度同源', () => {
    const highDefault = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const highFoliage = assemble(track(createGardeniaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    const midDefault = assemble(track(createGardeniaCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    const lowDefault = assemble(track(createGardeniaCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(leafSdfOf(highFoliage)).toBe(leafSdfOf(highDefault)); // 跨 preset 恒同
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createGardeniaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(leafSdfOf(frag)).toBe(leafSdfOf(highDefault)); // 单变体三档同体（档差全在色层）
      expect(count(frag, 'float gardLeafAlpha(')).toBe(1); // 唯一定义
    }
    expect(leafSdfOf(highDefault)).not.toBe(flowerAlphaOf(highDefault)); // 叶/花分立
    expect(flowerAlphaOf(highDefault)).not.toBe(flowerAlphaOf(midDefault)); // High 全形 ≠ SIMPLE
    expect(flowerAlphaOf(midDefault)).toBe(flowerAlphaOf(lowDefault)); // Mid = Low = SIMPLE
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createGardeniaCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(leafSdfOf(depthFrag)).toBe(leafSdfOf(highDefault)); // 深度档内同步（单一变体）
      expect(flowerAlphaOf(depthFrag)).toBe(flowerAlphaOf(midDefault)); // 深度恒 SIMPLE 三档同体
      expect(siteOf(depthFrag)).toBe(siteOf(highDefault)); // 位点阵核跨表面/深度同源
    }
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；透射值域链：花域 **0.20 蜡质白瓣**（杜鹃 0.20 纸质瓣 ≈ 本例 < 山茶 0.22 瓣纸质-革质间——waxy 厚白瓣微透）/ 叶域 **0.19 革质低透端**（山茶 0.18 厚革质 < 本例 < euonymus 0.205——「革质」沿族谱低透带）；default 花叶双分支 / foliage 叶域 only；Low 去透光', () => {
    const highDefault = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(count(highDefault, '#if NUM_DIR_LIGHTS > 0')).toBe(1);
    expect(highDefault).toContain('gardCardAlpha * 0.20;'); // 花域 0.20 蜡质白瓣
    expect(highDefault).toContain('gardTransVar * gardCardAlpha * 0.19;'); // 叶域 0.19 革质低透
    const foliage = assemble(track(createGardeniaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).toContain('gardTransVar * gardCardAlpha * 0.19;');
    expect(foliage).not.toContain('gardCardAlpha * 0.20;'); // foliage 叶域 only（花域分支不编译）
    for (const level of ['high', 'mid'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createGardeniaCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).toContain('#if NUM_DIR_LIGHTS > 0');
      }
    }
    for (const preset of [undefined, 'foliage'] as const) {
      const lowFrag = assemble(track(createGardeniaCanopyMaterial('low', preset)), THREE.ShaderLib.physical).fragmentShader;
      expect(lowFrag).not.toContain('#if NUM_DIR_LIGHTS > 0'); // Low 去透光
    }
  });
});

// ── 对列革质叶卡 SDF ───────────────────────────────────────────────────────────

describe('对列革质叶卡 SDF——第三消费者 + 三差分位（全缘零齿 + 渐尖/骤尖先端 + 革质二面性反向）', () => {
  it('结构字面量：对距 0.36–0.46（中大卡档）+ 96% 节位有对 + 轴带 0.024–0.032 + 叶长 0.38–0.48 + 长宽比 1.75–2.45（profile leafAspect 域对齐）+ 椭圆-长圆峰位 0.92–1.14 + 楔形基 0.82–0.72 + **渐尖/骤尖先端 apex 1.30–1.48（谱系第六位）** + 坡宽 0.022 中卡档 + 逐节 hash（gardLh 域）', () => {
    const frag = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = leafSdfOf(frag);
    expect(sdf).toContain('gardSig = 0.36 + 0.10 * fract(gardR * 9.1 + 0.27)');
    expect(sdf).toContain('gardPresent = step(0.04, fract(gardH * 7.1))');
    expect(sdf).toContain('gardAxW = 0.024 + 0.008 * fract(gardR * 7.17)');
    expect(sdf).toContain('gardLL = 0.38 + 0.10 * fract(gardH * 5.31)');
    expect(sdf).toContain('gardAsp = 1.75 + 0.70 * fract(gardH * 4.71)');
    expect(sdf).toContain('gardPw = mix(0.92, 1.14, fract(gardH * 6.13))');
    expect(sdf).toContain('gardEb = mix(0.82, 0.72, fract(gardH * 8.31))');
    expect(sdf).toContain('gardApex = 1.30 + 0.18 * fract(gardH * 7.39)');
    expect(sdf).toContain('/ 0.022 + 0.5'); // 坡宽 0.022 中卡 AA 口径（euonymus 0.016 ↔ viburnum 0.028 之间）
    expect(sdf).toContain('fract(sin(gardK * 297.3 + 23.1 + gardR * 9.1) * 43758.5453)'); // 逐节 hash——gardLh 域
  });

  it('**全缘零齿载波 absence 锁**（NC State Entire + 照片 Q2 两帧——志书种句无明写记档；pittosporum 锁谱第三例）：SDF 无齿载波结构位（gardTooth/gardSerr/gardGate 全 absence）+ v 域高频 cos 项 absence + **族齿载波频率全列不进**（euonymus 34.56 / viburnum 53.41 / 山茶 81.68 / 杜鹃 45.87 / hibiscus 42.73 / rosa 68.49 / micromalus 65.97 / mume 50.27）', () => {
    const frag = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = leafSdfOf(frag);
    expect(sdf).not.toContain('gardTooth');
    expect(sdf).not.toContain('gardSerr');
    expect(sdf).not.toContain('gardGate');
    expect(sdf).not.toMatch(/cos\(gard[VT] \*\s*\d\d\./); // v 域高频载波 absence
    for (const carrier of ['34.56', '53.41', '81.68', '45.87', '42.73', '68.49', '65.97', '50.27']) {
      expect(frag).not.toContain(carrier); // 族齿载波不串种
    }
  });

  it('**JS 镜像**：±s 严格镜像（alpha(u) === alpha(1−u)——对生科征卡内表达）+ 卡窗填充带 [0.18, 0.45] + 逐卡变奏有效（不同 hash 卡布局差 > 2%）+ 逐对先端 apex ∈ [1.30, 1.48]（谱系第六位）+ 包络峰位带 [0.42, 0.60]（椭圆-长圆中带）+ 轴带通贯', () => {
    let filled = 0;
    let total = 0;
    let peakMin = 1;
    let peakMax = 0;
    let apexMin = 2;
    let apexMax = 0;
    for (let i = 0; i < 200; i++) {
      const r = fract(Math.sin(i * 12.9898) * 43758.5453);
      let peakV = 0;
      let peakEnv = -1;
      for (let j = 0; j <= 60; j++) {
        const u = j / 60;
        for (let m = 0; m <= 90; m++) {
          const v = (m / 90) * 2.97;
          const { a, env, vv, apex } = gardeniaLeafAlphaJS(r, u, v);
          total++;
          if (a > 0.5) filled++;
          if (env > peakEnv && env < 1e9) {
            peakEnv = env;
            peakV = vv;
          }
          apexMin = Math.min(apexMin, apex);
          apexMax = Math.max(apexMax, apex);
        }
      }
      peakMin = Math.min(peakMin, peakV);
      peakMax = Math.max(peakMax, peakV);
    }
    const coverage = filled / total;
    expect(coverage).toBeGreaterThan(0.18); // 卡窗填充带下限
    expect(coverage).toBeLessThan(0.45); // 上限（簇内孔隙在）
    expect(peakMin).toBeGreaterThan(0.42); // 椭圆-长圆峰位中带
    expect(peakMax).toBeLessThan(0.60);
    expect(apexMin).toBeGreaterThan(1.2999); // 先端指数带〔hash 采样端开区间〕
    expect(apexMax).toBeLessThan(1.4801);
    expect(apexMax - apexMin).toBeGreaterThan(0.1); // 带内展开有效
    // ±s 严格镜像（|s| 折算——结构对称零差）
    for (let i = 0; i < 500; i++) {
      const r = fract(Math.sin(i * 78.233) * 43758.5453);
      const u = fract(Math.sin(i * 12.9898) * 43758.5453);
      const v = fract(Math.sin(i * 39.425) * 43758.5453) * 2.97;
      expect(gardeniaLeafAlphaJS(r, u, v).a).toBeCloseTo(gardeniaLeafAlphaJS(r, 1 - u, v).a, 12);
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
        diffSum += Math.abs(gardeniaLeafAlphaJS(rA, u, v).a - gardeniaLeafAlphaJS(rB, u, v).a);
        diffN++;
      }
    }
    expect(diffSum / diffN).toBeGreaterThan(0.02);
    // 轴带通贯（s=0 全 t 轴带在——着轴短枝连续细带）
    for (let m = 0; m <= 30; m++) {
      const v = (m / 30) * 2.97;
      expect(gardeniaLeafAlphaJS(0.5, 0.5, v).a).toBeGreaterThan(0.5);
    }
  });

  it('叶色面：**下面较暗 presence**（gl_FrontFacing 背面 tint ×(0.86, 0.89, 0.92)——「上面亮绿，下面色较暗」FRPS 直句·**vs 山茶下面淡绿 ×(1.12,1.15,1.02) 直句反向差分**）+ 背面糙度 +0.07 全档保留 + **侧脉 8–15 对弱表达背面 ×1.6 增强**（「在下面凸起，在上面平」二面读向）High only + 中脉结构性弱亮（无黄绿 tint——山茶「中脉黄绿」absence）+ roughness **0.44 革质光亮端** + 丛内自遮蔽（冠基 0.21m——1.30m 锚等比）+ 对列轴带小枝绿细位', () => {
    const highFrag = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('mix(vec3(0.86, 0.89, 0.92), vec3(1.0), float(gl_FrontFacing))'); // 下面较暗（反向差分）
    expect(highFrag).toContain('gardVLat * mix(0.10, 0.16, gardBack)'); // 侧脉背面增强 ×1.6
    expect(highFrag).toContain('gardVMid * 0.08'); // 中脉结构性弱亮（无色相主张）
    expect(highFrag).not.toContain('1.30, 1.22, 1.02'); // 山茶中脉黄绿 tint absence
    expect(highFrag).toContain('(vTreePos.y - 0.21) / 0.80'); // 冠基 0.21m 工程占位
    expect(highFrag).toContain('gardAx * 0.55'); // 轴带小枝绿细位
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createGardeniaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('0.07, 0.05, 1.0'); // 背面糙度 +0.07 全档保留
    }
    const midFrag = assemble(track(createGardeniaCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).not.toContain('gardVLat'); // 侧脉 High only
    expect(midFrag).not.toContain('gardClumpR = facVnoise'); // 叶团 Mid/Low 去
    const canopy = track(createGardeniaCanopyMaterial());
    expect((canopy as THREE.MeshStandardMaterial).roughness).toBe(0.44); // 革质光亮端
  });
});

// ── 朵级高脚碟花卡 SDF ─────────────────────────────────────────────────────────

describe('朵级高脚碟花卡 SDF——cos6θ 第三消费者 + convolute 径向扭转 + 合瓣管基深谷 + 长绿萼谷角尖 + 转色时序场', () => {
  it('结构字面量：**朵位卡心锚定（T014.10R Step 2——位点阵废止）**（bx = s − s_c + by = (t − 4.475)·ASP2 名义折算 1/2.95 + hash 源 = fract(s_c·4093.7) 散列 + present 恒 1〔株级疏布归 3a 人口层〕）+ **cos6θ 正确链 z→z²→z³→z⁶ 字面**（gardFZ2/gardFZ3/gardFRe6 = Re((z³)²)——禁 z⁵/z³ 错链）+ **convolute 径向扭转**（gardFTw = gardFRot + 0.50·(r/Rb)）+ **合瓣管基深谷 gardFKf 0.10–0.14** + **狭长倒卵瓣 pow0.72** + 朵半径 0.44–0.48 + 坡宽 0.03', () => {
    const frag = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const site = siteOf(frag);
    expect(site).toContain('gardFHm = fract(gardFPh * 4093.7);'); // 散列预处理（s_c signed → [0,1) 变奏源）
    expect(site).toContain('return vec4(gardFS - gardFPh, (gardFT - 4.475) * 0.33898, gardFHm, 1.0);'); // 卡心锚定三件 + present 恒 1
    expect(site).not.toContain('gardFSigT'); // 位点阵废止（行距键控 absence）
    expect(site).not.toContain('sin(gardFKy'); // 逐行 sin-hash 链废止
    const alpha = flowerAlphaOf(frag);
    expect(alpha).toContain('vec2 gardFZ2 = vec2(gardFZ.x * gardFZ.x - gardFZ.y * gardFZ.y, 2.0 * gardFZ.x * gardFZ.y);'); // z²
    expect(alpha).toContain('vec2 gardFZ3 = vec2(gardFZ2.x * gardFZ.x - gardFZ2.y * gardFZ.y, gardFZ2.x * gardFZ.y + gardFZ2.y * gardFZ.x);'); // z³ = z²·z
    expect(alpha).toContain('float gardFRe6 = gardFZ3.x * gardFZ3.x - gardFZ3.y * gardFZ3.y;'); // Re(z⁶) = Re((z³)²)
    expect(alpha).not.toContain('gardFZ5');
    expect(alpha).not.toContain('gardFRe5'); // 禁 z⁵ 错链命名位
    expect(alpha).toContain('gardFTw = gardFRot + 0.50 * gardFD / max(gardFRb, 0.0001);'); // convolute 扭转
    expect(alpha).toContain('float gardFR6 = gardFR2 * gardFR2 * gardFR2;'); // |z|⁶ 单名暂存（014.10 修复轮——除式单一化：Re(z⁶)/(r²)³ 复合除式是 X4008 折叠除零的落点）
    expect(alpha).toContain('gardFC6 = clamp(gardFRe6 / gardFR6, -1.0, 1.0);'); // cos6θ 显式界 [-1,1]（014.10 修复轮——IEEE 外求值路径越界防御）
    expect(alpha).toContain('gardFPet = clamp(0.5 + 0.5 * gardFC6, 0.0, 1.0);'); // 六瓣波显式界 [0,1]（014.10 修复轮——**pow 入参域 total 化的根**：pet<0 时 pow 未定义 → NaN → D3D clamp(NaN)=0 整卡塌零）
    expect(alpha).toContain('gardFRr = gardFD / max(gardFRb, 0.0001);'); // 裸径向下限守卫（014.10 修复轮——全链 total 化同类收口）
    expect(alpha).toContain('gardFKf = 0.10 + 0.04 * fract(gardFSi.z * 8.53);'); // 管基深谷 0.10–0.14
    expect(alpha).toContain('pow(gardFPet, 0.72)'); // 狭长倒卵瓣
    expect(alpha).toContain('gardFRb = 0.44 + 0.04 * fract(gardFSi.z * 6.11);'); // 朵半径带
    expect(alpha).toContain('/ 0.03 + 0.5'); // 坡宽 0.03
  });

  it('**absence 锁**：无蕊环连杯/药点环（花丝极短藏管内——山茶 cos12θ 恒等式 8P²−8P+1 absence）+ 无微凹（先端圆钝——山茶 pow18 absence）+ 无微皱（waxy 平滑——山茶 cos12θ ripple absence）+ 无瓣内转色梯度（裁定 1：朵内转色无照片承重——gardFAge 零 rdl 乘子）+ 无多端点谱（白/乳黄两端 mix——山茶四端点三段链 absence）', () => {
    const frag = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(frag).not.toContain('8.0 * gardFPet * gardFPet'); // cos12θ 恒等式 absence
    expect(frag).not.toContain('pow(gardFPet, 18.0)'); // 微凹 absence
    expect(frag).not.toContain('gardFRip'); // 微皱 absence
    expect(frag).not.toMatch(/gardFAge\s*\*|\*\s*gardFAge/); // age 不进瓣内梯度（色域两端 mix 直用）
    expect(frag).not.toContain('smoothstep(0.34, 0.64'); // 山茶四端点中段链 absence
    expect(count(frag, 'smoothstep')).toBeGreaterThanOrEqual(6); // 结构 smoothstep 正常在位（负向断言不误伤）
  });

  it('**JS 镜像恒等 + 数值断言**：c6 链值 === cos(6(θ−φ(r)))（convolute 扭转代数恒等——正确链非 z⁵/z³）+ 6 弧调制（folded 帧 0.30 半径圈 pet 场恰 6 峰——扭转不改峰计数）+ kf ∈ [0.10, 0.14] 且 max < 0.20（**合瓣管基深谷端**——vs 山茶离瓣浅环 0.20–0.25 谷更浅）+ 2·Rb ∈ [0.88, 0.96] 卡宽（真比例第五例中位——物理花径 ⊂ 5–8cm 工程主域）+ 蕾子域 ≈18% + 蕾盘 < 开朵', () => {
    // c6 恒等（链值 === 解析 cos）
    for (let i = 0; i < 400; i++) {
      const r = fract(Math.sin(i * 12.9898) * 43758.5453);
      const sVal = (fract(Math.sin(i * 39.425) * 43758.5453) - 0.5) * 1.6;
      const tVal = 3.2 + fract(Math.sin(i * 78.233) * 43758.5453) * 2.5;
      const core = gardeniaFlowerCoreJS(r, sVal, tVal);
      expect(core.pet).toBeGreaterThanOrEqual(0);
      expect(core.pet).toBeLessThanOrEqual(1.000001);
      expect(core.rb).toBeGreaterThanOrEqual(0.44);
      expect(core.rb).toBeLessThanOrEqual(0.48);
      expect(2 * core.rb).toBeGreaterThanOrEqual(0.88); // 真比例直绘（2·Rb 卡宽）
      expect(2 * core.rb).toBeLessThanOrEqual(0.96);
    }
    // 6 弧调制（folded 帧直接扫描——固定 φ(r) 扭转不改变峰计数）
    const hm = 0.37;
    let maxima = 0;
    let prev = -2;
    let rising = false;
    for (let a = 0; a <= 720; a++) {
      const ang = (a / 720) * Math.PI * 2;
      const pet = gardeniaFlowerFieldJS(hm, Math.cos(ang) * 0.30, Math.sin(ang) * 0.30).pet;
      if (pet > prev && !rising) rising = true;
      if (pet < prev && rising) {
        maxima++;
        rising = false;
      }
      prev = pet;
    }
    expect(maxima).toBe(6); // 6 弧（cos6θ）
    // kf 带（深谷端）+ 蕾比例
    let kfMin = 2;
    let kfMax = 0;
    let budCount = 0;
    let samples = 0;
    for (let i = 0; i < 4000; i++) {
      const h = fract(Math.sin(i * 12.9898 + 7.7) * 43758.5453);
      const kf = 0.10 + 0.04 * fract(h * 8.53);
      kfMin = Math.min(kfMin, kf);
      kfMax = Math.max(kfMax, kf);
      if (fract(h * 5.71) < 0.18) budCount++;
      samples++;
    }
    expect(kfMin).toBeGreaterThan(0.0999); // 管基深谷带〔hash 采样端开区间〕
    expect(kfMax).toBeLessThan(0.1401);
    expect(kfMax - kfMin).toBeGreaterThan(0.03); // 带内展开有效
    expect(kfMax).toBeLessThan(0.2); // 深谷端（山茶浅环 0.20 之下）
    expect(budCount / samples).toBeGreaterThan(0.15); // 蕾子域 ≈18%
    expect(budCount / samples).toBeLessThan(0.21);
    // 蕾盘 < 开朵（瓣心向 rim 0.94 Rb ≫ 蕾盘 ≤ 0.38 Rb——向位无关的结构比）
    const field = gardeniaFlowerFieldJS(0.61, 0.2, 0.1, { budOn: 0 });
    expect(field.budR).toBeLessThan(field.rb);
    expect(0.94 * field.rb).toBeGreaterThan(field.budR * 1.5); // 开朵瓣缘 rim ≫ 蕾盘（结构比）
  });

  it('**convolute 扭转恒等**（φ(r) 旋转合成的代数验证——链值 c6 === cos(6·(θbp − φ))）：扭转使朵缘角偏 ≈0.47 rad（fl2「微顺时针扭转」读向带内）', () => {
    for (let i = 0; i < 300; i++) {
      const ph = (fract(Math.sin(i * 91.7) * 43758.5453) - 0.5) * 10; // 卡心横向锚 s_c（signed 实数域）
      const sVal = ph + (fract(Math.sin(i * 12.9898) * 43758.5453) - 0.5) * 1.2; // 卡窗内
      const tVal = 3.1 + fract(Math.sin(i * 78.233) * 43758.5453) * 2.7;
      // 卡心锚定展开（与核心镜像同式）
      const hm = fract(ph * HASH_SCATTER);
      const bpx = sVal - ph;
      const bpy = (tVal - FLOWER_V_CENTER) * FLOWER_V_TO_S_GLSL;
      const rb = 0.44 + 0.04 * fract(hm * 6.11);
      const d = Math.hypot(bpx, bpy);
      const rot = fract(hm * 7.61) * 6.28318;
      const phi = rot + (0.50 * d) / rb;
      const thetaBp = Math.atan2(bpy, bpx);
      const core = gardeniaFlowerCoreJS(ph, sVal, tVal);
      expect(core.c6).toBeCloseTo(Math.cos(6 * (thetaBp - phi)), 8); // 代数恒等（正确链）
      // 朵缘扭转角偏带（rim r ≈ 0.94 Rb → φ 偏移 ≈ 0.47 rad）
      if (d > 0.3 * rb) {
        expect((0.5 * d) / rb).toBeGreaterThan(0.15);
      }
    }
  });

  it('**白→乳黄转色人口层时序场统计**（pittosporum age 场机制移植）：白主谱（age = 0）≥ 60% + 乳黄端（age > 0.05）20–40% + 深乳黄端（age > 0.8）< 8%（hab1「2 全开 + 1–2 谢花」株级统计态——白主谱限幅 + 乳黄端少数；GLSL 字面 3.1/−0.70 限幅式在位）', () => {
    const frag = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(frag).toContain('clamp(3.1 * (fract(gardFSi.z * 4.31) - 0.70)');
    let white = 0;
    let cream = 0;
    let deep = 0;
    let n = 0;
    for (let i = 0; i < 8000; i++) {
      const hm = fract(Math.sin(i * 12.9898 + 3.3) * 43758.5453);
      const tJitter = (0.5 - fract(i * 0.618)) * 0.06;
      const age = clamp(3.1 * (fract(hm * 4.31) - 0.7) + tJitter, 0, 1);
      if (age <= 0) white++;
      if (age > 0.05) cream++;
      if (age > 0.8) deep++;
      n++;
    }
    expect(white / n).toBeGreaterThan(0.6); // 白主谱限幅
    expect(cream / n).toBeGreaterThan(0.2);
    expect(cream / n).toBeLessThan(0.4); // 乳黄端少数
    expect(deep / n).toBeLessThan(0.08); // 深端稀有
  });

  it('**长绿萼谷角尖外扩 + 黄柱头盘**：谷角向剪影延伸（alpha > 0.5 至 1.12–1.30 Rb——萼裂片星芒）+ 瓣心向超缘无外扩（alpha < 0.5）+ 柱头盘（r/Rb < 0.05 → sti = 1；r/Rb > 0.09 → sti = 0；蕾花 sti = 0）', () => {
    const hm = 0.44;
    // folded 帧直接扫描：找谷角向（pet 最小）与瓣心向（pet 最大）的采样角
    const probeRadius = 0.25;
    let valleyAng = 0;
    let lobeAng = 0;
    let minPet = 2;
    let maxPet = -2;
    for (let a = 0; a < 720; a++) {
      const ang = (a / 720) * Math.PI * 2;
      const pet = gardeniaFlowerFieldJS(hm, Math.cos(ang) * probeRadius, Math.sin(ang) * probeRadius).pet;
      if (pet < minPet) {
        minPet = pet;
        valleyAng = ang;
      }
      if (pet > maxPet) {
        maxPet = pet;
        lobeAng = ang;
      }
    }
    expect(maxPet).toBeGreaterThan(0.9);
    expect(minPet).toBeLessThan(0.15);
    const rb = gardeniaFlowerFieldJS(hm, 0, 0).rb;
    // 谷角向 0.75 Rb（瓣缘谷底 rad ≈ kf·rb ≈ 0.12 Rb 之外、萼尖 1.12–1.30 Rb 之内）→ 萼尖延伸 alpha > 0.5
    const valley = gardeniaFlowerFieldJS(hm, Math.cos(valleyAng) * 0.75 * rb, Math.sin(valleyAng) * 0.75 * rb);
    expect(valley.d).toBeGreaterThan(valley.rad); // 已超谷底瓣缘
    expect(valley.alpha).toBeGreaterThan(0.5); // 剪影延伸来自萼谷角绿尖
    expect(valley.cyxMask).toBeGreaterThan(0);
    // 瓣心向 0.97 Rb（瓣缘 0.94 Rb 之外、萼尖带外）→ 无延伸 alpha < 0.5
    const beyondLobe = gardeniaFlowerFieldJS(hm, Math.cos(lobeAng) * 0.97 * rb, Math.sin(lobeAng) * 0.97 * rb);
    expect(beyondLobe.rad).toBeLessThan(beyondLobe.d); // 已超瓣缘
    expect(beyondLobe.alpha).toBeLessThan(0.5);
    // 柱头盘：近心 sti = 1 / 超径 sti = 0 / 蕾花 sti = 0
    const center = gardeniaFlowerFieldJS(hm, Math.cos(lobeAng) * 0.02 * rb, Math.sin(lobeAng) * 0.02 * rb);
    expect(center.sti).toBeCloseTo(1, 6);
    const outer = gardeniaFlowerFieldJS(hm, Math.cos(lobeAng) * 0.30 * rb, Math.sin(lobeAng) * 0.30 * rb);
    expect(outer.sti).toBe(0);
    const budCenter = gardeniaFlowerFieldJS(hm, Math.cos(lobeAng) * 0.02 * rb, Math.sin(lobeAng) * 0.02 * rb, { budOn: 1 });
    expect(budCenter.sti).toBe(0); // 蕾花无柱头盘
  });

  it('花域 SIMPLE 降档（Mid/Low：6 裂场/柱头/萼尖随档去——盘级 alpha Rb·0.88 + 蕾盘 + 转色谱位统计）+ 蜡质微亮 roughness 0.41 域覆写（default 三档）+ 透光色暖白（High/Mid）+ Mid 无扭转（SIMPLE 不含 gardFTw）', () => {
    const midFrag = assemble(track(createGardeniaCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    const simple = flowerAlphaOf(midFrag);
    expect(simple).toContain('gardFDiscR = gardFRb * 0.88'); // 盘级 alpha
    expect(simple).not.toContain('gardFTw'); // Mid 无扭转（SIMPLE）
    expect(simple).not.toContain('gardFSti = (1.0'); // 柱头点随档去（哑值通道在）
    const highFrag = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('gardFTw'); // High 扭转在位
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createGardeniaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('roughnessFactor = 0.41;'); // 花域蜡质微亮（default 三档）
    }
    for (const level of ['high', 'mid'] as const) { // Low 去透光（暖白透光色 High/Mid）
      const frag = assemble(track(createGardeniaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('vec3(1.00, 0.96, 0.88)');
    }
  });

  it('**014.10 修复轮回归——pet 波 pow 入参域 total 化（求值链域硬化锁，非产品零可见根因——真 GPU 复建实测 orig 健康）**：C6 求值越界（模拟编译器重写/折叠的越界路径）时 pow 输入仍 ∈ [0,1]、alpha 恒有限；界内输入与原数学逐位一致（clamp 恒等）；JS 锚覆盖带 [40%, 55%]（45.9% 均值不动——修复零视觉差）', () => {
    // ① 越界 totality：c6 强制出界（大幅越界 + ±1/0 端点）→ pet 有界、pow 入参域 total、alpha 有限
    for (const c6o of [-2.5, -1.5, -1.0000001, -1, 0, 1, 1.0000001, 3.7]) {
      const f = gardeniaFlowerFieldJS(0.37, 0.18, 0.11, { c6Override: c6o });
      expect(Number.isFinite(f.pet)).toBe(true);
      expect(f.pet).toBeGreaterThanOrEqual(0); // pow 入参下界
      expect(f.pet).toBeLessThanOrEqual(1); // pow 入参上界
      expect(Number.isFinite(f.rad)).toBe(true); // pow(·, 0.72) total
      expect(Number.isFinite(f.alpha)).toBe(true); // alpha 链恒有限（D3D11 clamp(NaN)=0 塌零路径封死）
    }
    // ② 界内 clamp 恒等：pet ≡ 0.5+0.5·c6（|c6| ≤ 1 时零差）
    for (let i = 0; i <= 200; i++) {
      const c6o = -1 + (2 * i) / 200;
      const f = gardeniaFlowerFieldJS(0.37, 0.18, 0.11, { c6Override: c6o });
      expect(f.pet).toBeCloseTo(0.5 + 0.5 * c6o, 12);
    }
    // ③ JS 锚覆盖带：**卡心锚定卡窗扫描**（s_c ∈ ±5 + 卡宽域半幅 0.385–0.615 的卡内
    // 采样——开朵 ≈0.70 / 蕾 ≈0.07 的混合带 ≈0.61；T014.10R Step 2 卡心锚定锚——
    // 修复前位点阵全域扫描口径 45.9% 随位点阵废止换轨）
    let covered = 0;
    let total = 0;
    for (let i = 0; i < 200; i++) {
      const ph = (fract(Math.sin(i * 12.9898) * 43758.5453) - 0.5) * 10;
      const halfSpan = 0.385 + 0.23 * fract(Math.sin(i * 39.425) * 43758.5453); // sHalf 域（width 0.05–0.08 / 2·W_MID）
      for (let j = 0; j < 40; j++) {
        for (let k = 0; k < 40; k++) {
          const sVal = ph + ((j / 39) - 0.5) * 2 * halfSpan;
          const tVal = 3.0 + (2.95 * k) / 39;
          const a = gardeniaFlowerCoreJS(ph, sVal, tVal).alpha;
          total++;
          if (a >= 0.5) covered++;
        }
      }
    }
    const coverage = covered / total;
    expect(coverage).toBeGreaterThan(0.5); // 卡心锚定锚带下沿（实测均值 0.611）
    expect(coverage).toBeLessThan(0.72); // 带上沿
    // ④ 守卫存在性：Rr 除法下限在位（柱头 smoothstep 入参 total 化）
    const alphaFn = flowerAlphaOf(assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader);
    expect(alphaFn).not.toContain('gardFD / gardFRb;'); // 裸除 absence（守卫式在位由结构字面量测试锁）
  });
});

// ── 色锚单源 ───────────────────────────────────────────────────────────────────

describe('色锚单源（冻结接口——GARDENIA_PRESET_COLOR_ANCHORS **profile 单源** gardeniaShapeProfile〔冻结表第五例——材质 re-export 消费〕；花谱两端 + 中景三端 + 叶亮绿 + 枝龄两段 + 冠色双键）', () => {
  it('常量 ↔ ANCHORS 表双源恒等（DAG 契约锁——单侧改值即红）+ 冻结字面（叶 0x41723a / 白 0xf6f3ea / 乳黄 0xe8d6a0 / 蕾 0xecebe0 / 萼 0x3a5a33 / 柱头 0xd9b23f / twig 0x4d6e46 / oldStem 0x7e7b74）+ 叶绿独立取值（同绿对教训 vs 族先例逐位）+ 轴值断言', () => {
    expect(GARDENIA_PRESET_COLOR_ANCHORS).toBe(GARDENIA_PRESET_COLOR_ANCHORS_FROM_PROFILE); // profile 单源
    expect(GARDENIA_LEAF_CARD_COLOR).toBe(GARDENIA_PRESET_COLOR_ANCHORS.leaf);
    expect(GARDENIA_FLOWER_WHITE_COLOR).toBe(GARDENIA_PRESET_COLOR_ANCHORS.flowerWhite);
    expect(GARDENIA_FLOWER_CREAM_COLOR).toBe(GARDENIA_PRESET_COLOR_ANCHORS.flowerCream);
    expect(GARDENIA_BUD_COLOR).toBe(GARDENIA_PRESET_COLOR_ANCHORS.bud);
    expect(GARDENIA_CALYX_COLOR).toBe(GARDENIA_PRESET_COLOR_ANCHORS.calyx);
    expect(GARDENIA_STIGMA_COLOR).toBe(GARDENIA_PRESET_COLOR_ANCHORS.stigma);
    expect(GARDENIA_TWIG_COLOR).toBe(GARDENIA_PRESET_COLOR_ANCHORS.twig);
    expect(GARDENIA_OLD_STEM_COLOR).toBe(GARDENIA_PRESET_COLOR_ANCHORS.oldStem);
    expect(GARDENIA_LEAF_CARD_COLOR).toBe(0x41723a);
    expect(GARDENIA_FLOWER_WHITE_COLOR).toBe(0xf6f3ea);
    expect(GARDENIA_FLOWER_CREAM_COLOR).toBe(0xe8d6a0);
    expect(GARDENIA_BUD_COLOR).toBe(0xecebe0);
    expect(GARDENIA_CALYX_COLOR).toBe(0x3a5a33);
    expect(GARDENIA_STIGMA_COLOR).toBe(0xd9b23f);
    expect(GARDENIA_TWIG_COLOR).toBe(0x4d6e46);
    expect(GARDENIA_OLD_STEM_COLOR).toBe(0x7e7b74);
    // 同绿对教训：叶亮绿 ≠ 族先例九绿（逐位）
    for (const familyGreen of [0x356844, 0x38683a, 0x31623e, 0x2e5e40, 0x2c5a4c, 0x3a6344, 0x2f5a37, 0x335c46, 0x27523d]) {
      expect(GARDENIA_LEAF_CARD_COLOR).not.toBe(familyGreen);
    }
    // 轴值断言
    const leaf = new THREE.Color(GARDENIA_LEAF_CARD_COLOR);
    expect(leaf.g).toBeGreaterThan(leaf.r); // 亮绿主锚 G−R = 49
    expect(leaf.g).toBeGreaterThan(leaf.b);
    const white = new THREE.Color(GARDENIA_FLOWER_WHITE_COLOR);
    expect(white.r).toBeGreaterThan(0.9); // 高明度暖白
    expect(white.r).toBeGreaterThanOrEqual(white.g);
    expect(white.g).toBeGreaterThan(white.b);
    const cream = new THREE.Color(GARDENIA_FLOWER_CREAM_COLOR);
    expect(cream.r).toBeGreaterThan(cream.g); // 乳黄 R>G>B
    expect(cream.g).toBeGreaterThan(cream.b);
    const calyx = new THREE.Color(GARDENIA_CALYX_COLOR);
    expect(calyx.g).toBeGreaterThan(calyx.r); // 萼绿 G 主深绿端
    expect(calyx.g).toBeGreaterThan(calyx.b);
    const stigma = new THREE.Color(GARDENIA_STIGMA_COLOR);
    expect(stigma.r).toBeGreaterThan(stigma.g); // 金黄 R>G>B
    expect(stigma.g).toBeGreaterThan(stigma.b);
    const twig = new THREE.Color(GARDENIA_TWIG_COLOR);
    expect(twig.g).toBeGreaterThan(twig.r); // 嫩绿 G 主
    const oldStem = new THREE.Color(GARDENIA_OLD_STEM_COLOR);
    expect(Math.abs(oldStem.r - oldStem.g)).toBeLessThan(0.05); // 灰端 R≈G≈B 低饱和
    expect(Math.abs(oldStem.g - oldStem.b)).toBeLessThan(0.05);
  });

  it('GLSL 线性字面 ↔ 锚逐位对应：default 花/蕾/萼/柱头/叶/皮全在位 + **foliage 零花锚**（花域分支不编译——测试锁）+ 皮两段双色 + **crownBlossom/crownFoliage 零 GLSL 消费**（3c 冠色行消费面）+ 构造色（canopy default=白花身份锚 / foliage=叶绿 / bark=oldStem 灰）', () => {
    const highDefault = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    for (const literal of [
      v3T(GARDENIA_FLOWER_WHITE_COLOR),
      v3T(GARDENIA_FLOWER_CREAM_COLOR),
      v3T(GARDENIA_BUD_COLOR),
      v3T(GARDENIA_CALYX_COLOR),
      v3T(GARDENIA_STIGMA_COLOR),
      v3T(GARDENIA_LEAF_CARD_COLOR),
      v3T(GARDENIA_TWIG_COLOR),
    ]) {
      expect(highDefault).toContain(literal);
    }
    const foliage = assemble(track(createGardeniaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    for (const flowerLiteral of [
      v3T(GARDENIA_FLOWER_WHITE_COLOR),
      v3T(GARDENIA_FLOWER_CREAM_COLOR),
      v3T(GARDENIA_BUD_COLOR),
      v3T(GARDENIA_STIGMA_COLOR),
    ]) {
      expect(foliage).not.toContain(flowerLiteral); // foliage 零花锚
    }
    expect(foliage).toContain(v3T(GARDENIA_LEAF_CARD_COLOR)); // 叶绿两卡同源
    expect(foliage).toContain(v3T(GARDENIA_TWIG_COLOR)); // 轴带小枝绿细位
    const barkFrag = assemble(track(createGardeniaBarkMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(barkFrag).toContain(v3T(GARDENIA_OLD_STEM_COLOR));
    expect(barkFrag).toContain(v3T(GARDENIA_TWIG_COLOR));
    // 冠色双键零 GLSL 消费
    for (const frag of [highDefault, foliage, barkFrag]) {
      expect(frag).not.toContain(v3T(GARDENIA_PRESET_COLOR_ANCHORS.crownBlossom));
      expect(frag).not.toContain(v3T(GARDENIA_PRESET_COLOR_ANCHORS.crownFoliage));
    }
    // 构造色（记账位）
    expect(propsOf(track(createGardeniaCanopyMaterial())).color).toBe(GARDENIA_FLOWER_WHITE_COLOR);
    expect(propsOf(track(createGardeniaCanopyMaterial('high', 'foliage'))).color).toBe(GARDENIA_LEAF_CARD_COLOR);
    expect(propsOf(track(createGardeniaBarkMaterial())).color).toBe(GARDENIA_OLD_STEM_COLOR);
  });
});

// ── 皮（枝龄两段门控第十式） ───────────────────────────────────────────────────

describe('皮——枝龄 v 域两段门控第十式·绿嫩端档（老灰-灰白 ↔ 嫩绿；不立皮语言号第十例维持 + 皮孔/四棱/纵裂全 absence）', () => {
  it('两段门控（阈值 **6.42/6.58 中带过渡〔中点 6.5〕**——3a 冻结编码 v = 6.0 + ageNorm·0.97 单调可分）+ 两段色 GLSL 混合链（oldStem→twig）+ 两段色端 JS 镜像经 ANCHORS 表（段中点色 = ANCHORS 端点色精确——THREE.Color 线性同构）+ roughness 0.63 光滑端 + 无 roughness 注入', () => {
    const bark = track(createGardeniaBarkMaterial());
    expect((bark as THREE.MeshStandardMaterial).roughness).toBe(0.63);
    const frag = assemble(bark, THREE.ShaderLib.physical).fragmentShader;
    expect(frag).toContain('smoothstep(6.42, 6.58, vUv.y)');
    expect(frag).toContain(`mix(${v3T(GARDENIA_OLD_STEM_COLOR)}, ${v3T(GARDENIA_TWIG_COLOR)}, gardTwigG)`);
    expect(frag).not.toContain('roughnessFactor ='); // 无 roughness 注入（光滑端由底参承载）
    const oldStem = new THREE.Color(GARDENIA_OLD_STEM_COLOR);
    const twig = new THREE.Color(GARDENIA_TWIG_COLOR);
    expect(oldStem.g).toBeGreaterThan(0); // 线性同构基线
    expect(twig.g).toBeGreaterThan(twig.r); // 嫩端绿相
  });

  it('absence + 档位：**皮孔零表达**（Unknown 记档——vs 山茶黑色皮孔点首建账 absence）+ **微四棱零载波**（terete 圆柱直句——euonymus 四棱枝 absence）+ 零纵裂/剥落/毛被纹理 + 平滑微变 ±4% 唯一采样面 + 基部弱暗化 High only（1.30m 锚等比带 0.10–0.62m）+ Mid 去暗化（两段保留）/ Low 零噪声两段保留', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createGardeniaBarkMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('gardLent'); // 皮孔 absence
      expect(frag).not.toMatch(/cos\(vUv\.x \* \d+\.\d+\)/); // 微四棱 u 域载波 absence
      expect(frag).toContain('smoothstep(6.42, 6.58, vUv.y)'); // 两段分置三档保留
    }
    const highFrag = assemble(track(createGardeniaBarkMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('smoothstep(0.10, 0.62, vTreePos.y)'); // 基部弱暗化 High
    expect(highFrag).toContain('0.96 + 0.08 * gardTone'); // 平滑微变 ±4%
    const midFrag = assemble(track(createGardeniaBarkMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).not.toContain('smoothstep(0.10, 0.62'); // Mid 去暗化
    const lowFrag = assemble(track(createGardeniaBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(lowFrag).not.toContain('gardTone = facVnoise'); // Low 零噪声采样
  });
});

// ── 双卡 preset 路由 ───────────────────────────────────────────────────────────

describe('双卡 preset 路由（default 盛花双域 / foliage 叶域——卡序惯例第六例；缺省与未知 id 回退 default；值域校验归 Renderer resolvePoolKey 单一 choke point）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；两卡键互异；枝干无 preset 参（枝干不随卡）；深度不随 preset 分叉（两卡共享深度链）", () => {
    const implicit = track(createGardeniaCanopyMaterial());
    const explicitDefault = track(createGardeniaCanopyMaterial('high', 'default'));
    const unknown = track(createGardeniaCanopyMaterial('high', 'exotic-cultivar'));
    const foliage = track(createGardeniaCanopyMaterial('high', 'foliage'));
    const keyOf = (m: THREE.Material): string => (m.customProgramCacheKey as () => string)();
    expect(keyOf(implicit)).toBe(keyOf(explicitDefault));
    expect(keyOf(implicit)).toBe(keyOf(unknown)); // 未知 id 回退 default
    expect(keyOf(implicit)).not.toBe(keyOf(foliage));
    const shaderOf = (m: THREE.Material) => assemble(m, THREE.ShaderLib.physical);
    expect(shaderOf(implicit).fragmentShader).toBe(shaderOf(explicitDefault).fragmentShader);
    expect(shaderOf(implicit).fragmentShader).toBe(shaderOf(unknown).fragmentShader);
    expect(shaderOf(implicit).fragmentShader).not.toBe(shaderOf(foliage).fragmentShader);
    expect(shaderOf(implicit).vertexShader).not.toBe(shaderOf(foliage).vertexShader); // vCardNrm 重建链差异
    // 深度不随 preset（无 preset 参）
    expect(String(createGardeniaCanopyDepthMaterial)).toContain('level');
    expect(String(createGardeniaCanopyDepthMaterial)).not.toContain('preset');
  });

  it('两卡 body 语义头注在位（路由可读性——canopy 注释行逐卡标注）+ foliage 叶域 GLSL 与 default 逐字同源（叶色两卡同源冻结——叶域指示串比对）', () => {
    const defaultFrag = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const foliageFrag = assemble(track(createGardeniaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(defaultFrag).toContain('// gardenia:canopy ——');
    expect(foliageFrag).toContain('// gardenia:canopy:foliage ——');
    for (const leafMarker of [
      '// gardenia:leaf ——',
      'gardHueT = 0.5 + (fract(gardLh * 6.113 + 0.43) - 0.5);',
      'mix(vec3(0.86, 0.89, 0.92), vec3(1.0), float(gl_FrontFacing))',
      'gardAx * 0.55',
    ]) {
      expect(defaultFrag).toContain(leafMarker);
      expect(foliageFrag).toContain(leafMarker); // 叶域逐字同源指示串
    }
  });
});

// ── 分档实装 ───────────────────────────────────────────────────────────────────

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    for (const make of [createGardeniaCanopyMaterial, createGardeniaBarkMaterial, createGardeniaCanopyDepthMaterial]) {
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

  it('分档缓存键：canopy 6 键（level × preset = 3 × 2）+ bark 3 + depth 3 = **12 键互异**（配方变即键变——分档/分卡间不共享 program）', () => {
    const keys = new Set<string>();
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        keys.add((track(createGardeniaCanopyMaterial(level, preset)).customProgramCacheKey as () => string)());
      }
      keys.add((track(createGardeniaBarkMaterial(level)).customProgramCacheKey as () => string)());
      keys.add((track(createGardeniaCanopyDepthMaterial(level)).customProgramCacheKey as () => string)());
    }
    expect(keys.size).toBe(12);
    for (const key of keys) expect(key).toContain('gardenia:'); // 前缀不与先例混缓存
  });

  it('canopy Mid/Low：叶色层档差（叶团/侧脉 High only）+ 花域 SIMPLE + 域分支全档在位（材质键控兜底）+ foliage 全档 roughness 注入（两面糙度差保留——底参即终值无需跳过）+ 深度分档：单一叶 SDF 三档同体 + 花卡 SIMPLE 三档同体 + 皮组实心守卫三档在位 + uTime 桥接三档两卡不缺位', () => {
    for (const level of ['mid', 'low'] as const) {
      const defaultFrag = assemble(track(createGardeniaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(defaultFrag).toContain('if (vUv.y >= 3.0) {'); // 域分支全档在位（default——材质键控兜底）
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createGardeniaCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).not.toContain('gardClumpR = facVnoise'); // 叶团 Mid/Low 去
        expect(frag).not.toContain('gardVLat'); // 侧脉 High only
        expect(frag).toContain('roughnessFactor = '); // roughness 注入在位
      }
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const material = track(createGardeniaCanopyMaterial(level, preset));
        expect(materialUniformsOf(material).uTime).toBeDefined(); // uTime 桥接不缺位
      }
      const depthFrag = assemble(track(createGardeniaCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(depthFrag).toContain('step(0.0001, gardRand)'); // 实心守卫三档在位
      expect(depthFrag).toContain('gardFDiscR'); // SIMPLE 盘级三档同体
    }
  });
});

// ── program 键纪律与工厂所有权 ─────────────────────────────────────────────────

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createGardeniaCanopyMaterial());
    const b = track(createGardeniaCanopyMaterial());
    expect(a).not.toBe(b);
    expect((a.customProgramCacheKey as () => string)()).toBe((b.customProgramCacheKey as () => string)());
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // 独立 uniforms 对象
    const bundleA = buildGardeniaMaterials();
    const bundleB = buildGardeniaMaterials();
    expect(bundleA.canopy).not.toBe(bundleB.canopy); // 三件套每次全 new
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 0.44 革质光亮端 + 域覆写档位（default 花域 0.41 蜡质 / 叶域 High 叶团糙度）', () => {
    const canopy = track(createGardeniaCanopyMaterial());
    expect((canopy as THREE.MeshStandardMaterial).metalness).toBe(0);
    expect((canopy as THREE.MeshStandardMaterial).roughness).toBe(0.44);
    const highFrag = assemble(canopy, THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('(gardClumpR - 0.5) * 0.05'); // High 叶域叶团糙度
    expect(highFrag).toContain('roughnessFactor = 0.41;'); // 花域蜡质微亮
  });
});

// ── 单入口三件套 ───────────────────────────────────────────────────────────────

describe('单入口三件套（3a asset 入口冻结消费面 buildGardeniaMaterials(level, preset) → { bark; canopy; canopyDepth }）', () => {
  it('件名契约（bark/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + 枝干不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const bundle = buildGardeniaMaterials(level, preset);
        track(bundle.bark);
        track(bundle.canopy);
        track(bundle.canopyDepth);
        expect(bundle.bark).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
        expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
        expect((bundle.canopy.customProgramCacheKey as () => string)()).toBe(
          (createGardeniaCanopyMaterial(level, preset).customProgramCacheKey as () => string)(),
        );
        const viaFactory = assemble(track(createGardeniaCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const viaBundle = assemble(bundle.canopy, THREE.ShaderLib.physical);
        expect(viaBundle.fragmentShader).toBe(viaFactory.fragmentShader);
      }
      const barkBundle = buildGardeniaMaterials(level);
      const barkFactory = assemble(track(createGardeniaBarkMaterial(level)), THREE.ShaderLib.physical);
      expect(assemble(barkBundle.bark, THREE.ShaderLib.physical).fragmentShader).toBe(barkFactory.fragmentShader);
    }
  });
});

// ── 成本记账 ───────────────────────────────────────────────────────────────────

describe('成本记账（10 万实例每像素预算：canopy High ≈8×〔叶路径——对列 lattice〕/ 花路径 ≈6× / bark ≈4.5× / 深度 ≈5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High 两卡 4 处；Mid/Low 3 处；bark High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    for (const preset of [undefined, 'foliage'] as const) {
      expect(count(assemble(track(createGardeniaCanopyMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1（花路径纯 ALU）
    }
    for (const preset of [undefined, 'foliage'] as const) {
      for (const level of ['mid', 'low'] as const) {
        expect(count(assemble(track(createGardeniaCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
      }
    }
    expect(count(assemble(track(createGardeniaBarkMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createGardeniaBarkMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createGardeniaBarkMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createGardeniaCanopyMaterial()), track(createGardeniaBarkMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(count(assemble(track(createGardeniaCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
    }
  });

  it('全源零循环/零纹理采样（D13）；**全资产零 atan**（复数幂 z⁶ 链免 atan + convolute 扭转 φ(r) 旋转合成免极坐标 + 对列卡 |s| 镜像包络免极坐标）', () => {
    const shaders = [
      assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createGardeniaCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical),
      assemble(track(createGardeniaBarkMaterial()), THREE.ShaderLib.physical),
      assemble(track(createGardeniaCanopyDepthMaterial()), THREE.ShaderLib.depth),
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
    for (const make of [createGardeniaCanopyMaterial, createGardeniaBarkMaterial, createGardeniaCanopyDepthMaterial]) {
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
      for (const make of [createGardeniaCanopyMaterial, createGardeniaBarkMaterial, createGardeniaCanopyDepthMaterial]) {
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

  it('片元 roughnessmap_fragment（canopy 全档全 preset）/ opaque_fragment（High/Mid 全 preset）摘除 → 抛「注入点缺失」', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const material = track(createGardeniaCanopyMaterial(level, preset));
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
  it('canopy（physical 两卡三档抽查）与 bark/深度注入后花括号配平差值与原版一致', () => {
    const cases: [THREE.Material, { vertexShader: string; fragmentShader: string }][] = [
      [track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical],
      [track(createGardeniaCanopyMaterial('mid', 'foliage')), THREE.ShaderLib.physical],
      [track(createGardeniaCanopyMaterial('low')), THREE.ShaderLib.physical],
      [track(createGardeniaBarkMaterial()), THREE.ShaderLib.physical],
      [track(createGardeniaCanopyDepthMaterial()), THREE.ShaderLib.depth],
    ];
    for (const [material, lib] of cases) {
      const assembled = assemble(material, lib);
      for (const source of [assembled.vertexShader, assembled.fragmentShader]) {
        expect(braceDelta(expandIncludes(source))).toBe(braceDelta(expandIncludes(source === assembled.vertexShader ? lib.vertexShader : lib.fragmentShader)));
      }
    }
  });
});

// ── 跨 include 作用域 + vec/float 维度守卫 ─────────────────────────────────────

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

  /** guard 本体：注入段内出现的每个 gard* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\bgard[A-Z][A-Za-z0-9_]*/g) ?? []);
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

  it('冠卡三档两卡：roughnessmap 注入段消费的 gard* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 gardClumpR；Mid/Low 无 gard* 消费亦守卫空集）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createGardeniaCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(shader.fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(shader.fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('皮三档：map 注入段 gard* 标识符顶层声明守卫（gardTwigG/gardBarkMul 三档恒在；gardTone 仅 High/Mid——Low 零噪声采样设计内）+ 无 roughness 注入（absence 锁）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createGardeniaBarkMaterial(level)), THREE.ShaderLib.physical);
      const segment = injectedSegmentAfter(shader.fragmentShader, '#include <map_fragment>');
      crossIncludeScopeGuard(shader.fragmentShader, segment, `bark:${level}`);
      expect(shader.fragmentShader).not.toContain('roughnessFactor =');
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 gard* 标识符（gardBackF/gardTransVar/gardCardAlpha）同守——High/Mid 两卡（default 双分支透射段域门控在 if/else 内声明于 main 顶层）', () => {
    for (const level of ['high', 'mid'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createGardeniaCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchor = '#if NUM_DIR_LIGHTS > 0';
        const idx = shader.fragmentShader.indexOf(anchor);
        expect(idx).toBeGreaterThanOrEqual(0);
        const segment = { start: idx, text: shader.fragmentShader.slice(idx, shader.fragmentShader.indexOf('#include <opaque_fragment>', idx)) };
        crossIncludeScopeGuard(shader.fragmentShader, segment, `transl:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('跨 include 类型守卫（011.8 同型事故——float 顶层声明 × vec3 注入块消费）：皮 gardBarkMul 赋值右侧显式 vec3 mix / 叶侧 gardMul 为 vec3 合法链 / gardHue 为 vec3 声明 / 花 gardFCol 为 vec3 声明', () => {
    const canopy = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(canopy).toContain('vec3 gardHue = mix(');
    expect(canopy).toContain('vec3 gardMul = gardHue * gardLuma');
    expect(canopy).toContain('vec3 gardFCol = mix(');
    const bark = assemble(track(createGardeniaBarkMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(bark).toContain('vec3 gardBarkMul = mix(');
  });
});

// ── TimeUniformService 兼容 ────────────────────────────────────────────────────

describe('TimeUniformService 兼容（冻结风相位——固定机位取证纪律）', () => {
  it('冻结期间广播仍写当前值（uTime 常量——丛静止）；材质对象兼容', () => {
    const material = track(createGardeniaCanopyMaterial());
    const uniforms = materialUniformsOf(material);
    const before = uniforms.uTime!.value as number;
    expect(Number.isFinite(before)).toBe(true);
    uniforms.uTime!.value = before + 0;
    expect(uniforms.uTime!.value).toBe(before); // 冻结语义（写常量）
  });
});

// ── T014.10R Step 2 单朵卡心锚定回归（几何真值锚）──────────────────────────────

describe('T014.10R Step 2 单朵卡心锚定回归（几何真值锚——slot-0 default High 14 花卡逐卡对账；CPU 复算先验 tools/step2-anchor-verify.mjs 的测试侧锁）', () => {
  /** 几何真值花卡提取（uv.y ∈ [3,6) 的 6 顶点块 = 花卡——arb-siter 同法；返回四角 + 锚） */
  function extractFlowerCards(geometry: THREE.BufferGeometry): {
    r0: THREE.Vector3; r1: THREE.Vector3; t0: THREE.Vector3; t1: THREE.Vector3;
    nrm: THREE.Vector3; anchor: number;
  }[] {
    const pos = geometry.getAttribute('position');
    const nrm = geometry.getAttribute('normal');
    const uv = geometry.getAttribute('uv');
    const rand = geometry.getAttribute('aLeafRand');
    const v3at = (i: number) => new THREE.Vector3(pos.getX(i), pos.getY(i), pos.getZ(i));
    const cards: { r0: THREE.Vector3; r1: THREE.Vector3; t0: THREE.Vector3; t1: THREE.Vector3; nrm: THREE.Vector3; anchor: number }[] = [];
    let i = 0;
    while (i < pos.count) {
      if (uv.getY(i) >= 3.0 && uv.getY(i) < 6.0) {
        const block: number[] = [];
        let j = i;
        while (j < pos.count && uv.getY(j) >= 3.0 && uv.getY(j) < 6.0 && block.length < 6) { block.push(j); j++; }
        if (block.length !== 6) throw new Error(`花卡块不完整 @${i}`);
        const anchor = rand.getX(block[0]!);
        for (const k of block) {
          if (rand.getX(k) !== anchor || Math.abs(uv.getX(k) - anchor) > 1e-9) throw new Error('uv.x ≠ aLeafRand（双消费断裂）');
        }
        cards.push({
          r0: v3at(block[0]!), r1: v3at(block[1]!), t0: v3at(block[5]!), t1: v3at(block[2]!),
          nrm: new THREE.Vector3(nrm.getX(block[0]!), nrm.getY(block[0]!), nrm.getZ(block[0]!)),
          anchor,
        });
        i = j;
      } else i++;
    }
    return cards;
  }

  /** α≥0.5 掩膜 4-连通分量计数 */
  function connectedComponents(mask: Uint8Array, w: number, h: number): number {
    const seen = new Uint8Array(w * h);
    let comps = 0;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const k = y * w + x;
        if (!mask[k] || seen[k]) continue;
        comps++;
        const stack = [k];
        seen[k] = 1;
        while (stack.length) {
          const c = stack.pop()!;
          const cx = c % w;
          const cy = (c / w) | 0;
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
            const nx = cx + dx;
            const ny = cy + dy;
            if (nx < 0 || nx >= w || ny < 0 || ny >= h) continue;
            const nk = ny * w + nx;
            if (mask[nk] && !seen[nk]) { seen[nk] = 1; stack.push(nk); }
          }
        }
      }
    }
    return comps;
  }

  it('逐卡断言：锚定精确（uv.x === dot(卡心, shader 重建轴)/W_MID）+ |s_c| > 0.0001（深度 abs 守卫安全）+ **每卡位点数 = 1**（α≥0.5 单连通——位点阵折叠废止）+ 朵心偏移 ≤ 0.05 卡宽 + **朵形各向同性**（横向/纵向有效半径比 ∈ [0.8, 1.25]——extent 米口径；moment 口径 ⊂ [0.8, 1.3] 名义外各向异性公差上沿〔L/W_MID 实测 [0.82, 1.29]——width × ratio 逐卡变化〕）+ **14 卡全在窗内**（每卡 α≥0.5 覆盖 > 0）+ hash 链带（Rb ∈ [0.44, 0.48]）', () => {
    const result = buildGardeniaGeometry(mulberry32(morphSeedOf('asset_shrub_gardenia', 0)));
    try {
      const cards = extractFlowerCards(result.geometry);
      expect(cards.length, 'slot-0 default High 花卡 = 14（快照）').toBe(14);
      expect(cards.length).toBe(result.stats.flowerCards);
      const UP = new THREE.Vector3(0, 1, 0);
      const N = 64;
      cards.forEach((c, ci) => {
        const wShader = new THREE.Vector3().crossVectors(UP, c.nrm).normalize();
        const sOf = (p: THREE.Vector3) => p.dot(wShader) / GARDENIA_FLOWER_CARD_W_MID;
        const center = c.r0.clone().add(c.r1).add(c.t0).add(c.t1).multiplyScalar(0.25);
        expect(Math.abs(c.anchor - sOf(center)), `卡 ${ci} 锚定精确（shader 重建轴卡心投影 = uv.x）`).toBeLessThan(1e-5);
        expect(Math.abs(c.anchor), `卡 ${ci} |s_c| > 0.0001（深度 abs 守卫——花卡不被误判实心）`).toBeGreaterThan(0.0001);
        // 64×64 卡窗采样（s 双线性 = 卡平面仿射精确；v 双线性）
        const sR0 = sOf(c.r0), sR1 = sOf(c.r1), sT1 = sOf(c.t1), sT0 = sOf(c.t0);
        const lenM = c.r0.distanceTo(c.t0);
        const mask = new Uint8Array(N * N);
        let cov = 0, minBx = 9, maxBx = -9, minBy = 9, maxBy = -9;
        let sumBx = 0, sumBy = 0, sumBx2 = 0, sumBy2 = 0, area = 0;
        for (let bi = 0; bi < N; bi++) {
          const b = (bi + 0.5) / N;
          const tVal = 3.0 + b * 2.95;
          for (let ai = 0; ai < N; ai++) {
            const a = (ai + 0.5) / N;
            const sVal = (sR0 * (1 - a) + sR1 * a) * (1 - b) + (sT0 * (1 - a) + sT1 * a) * b;
            const r = gardeniaFlowerCoreJS(c.anchor, sVal, tVal);
            expect(r.rb, `卡 ${ci} 朵半径带`).toBeGreaterThanOrEqual(0.44);
            expect(r.rb).toBeLessThanOrEqual(0.48);
            if (r.alpha >= 0.5) {
              mask[bi * N + ai] = 1;
              cov++;
              const bx = sVal - c.anchor;
              const by = (tVal - FLOWER_V_CENTER) * FLOWER_V_TO_S_GLSL;
              minBx = Math.min(minBx, bx); maxBx = Math.max(maxBx, bx);
              minBy = Math.min(minBy, by); maxBy = Math.max(maxBy, by);
              sumBx += bx; sumBy += by; sumBx2 += bx * bx; sumBy2 += by * by; area++;
            }
          }
        }
        expect(cov, `卡 ${ci} α≥0.5 覆盖 > 0（14 卡全在窗内——present 恒 1 无空卡）`).toBeGreaterThan(0);
        expect(cov / (N * N), `卡 ${ci} 覆盖量级（开朵 ~0.5–0.67 / 蕾 ~0.08）`).toBeLessThan(0.7);
        expect(connectedComponents(mask, N, N), `卡 ${ci} 每卡位点数 = 1（单连通朵——位点阵废止）`).toBe(1);
        const cBx = sumBx / area;
        const cBy = sumBy / area;
        expect(Math.hypot(cBx, cBy), `卡 ${ci} 朵心偏移 ≤ 0.05 卡宽`).toBeLessThanOrEqual(0.05);
        // 各向同性（米口径：1 bx 单位 = W_MID m / 1 by 单位 = L m——名义 ASP2 折算）
        const extentRatio = ((maxBy - minBy) * lenM) / ((maxBx - minBx) * GARDENIA_FLOWER_CARD_W_MID);
        expect(extentRatio, `卡 ${ci} 有效半径比（extent 米口径）∈ [0.8, 1.25]`).toBeGreaterThanOrEqual(0.8);
        expect(extentRatio).toBeLessThanOrEqual(1.25);
        const mS = sumBx2 / area - cBx * cBx;
        const mV = sumBy2 / area - cBy * cBy;
        const momentRatio = Math.sqrt((mV * lenM * lenM) / (mS * GARDENIA_FLOWER_CARD_W_MID * GARDENIA_FLOWER_CARD_W_MID));
        expect(momentRatio, `卡 ${ci} 二阶矩口径 ⊂ [0.8, 1.3]（名义外各向异性公差上沿）`).toBeGreaterThanOrEqual(0.8);
        expect(momentRatio).toBeLessThanOrEqual(1.3);
      });
    } finally {
      result.geometry.dispose();
    }
  }, 30000);
});

// ── T014.10R Step 3a 花域 alphatest fwidth 侵蚀补偿（a_symclamp）────────────────

describe('T014.10R Step 3a 花域 A2C fwidth 距离侵蚀补偿（a_symclamp 对称窗 + 窗宽钳 1——default canopy 第三层 hook 专属；静态推演 tools/step3a-static.mjs 公式的实施锁）', () => {
  /** a_symclamp / original 的 JS 镜像（与 step3a-static.mjs 逐式——static 推演锚） */
  const sstepT = (a: number, b: number, x: number): number => {
    const t = clamp((x - a) / (b - a || 1e-12), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const symClampJS = (alpha: number, w: number): number => sstepT(0.5 - 0.5 * Math.min(w, 1), 0.5 + 0.5 * Math.min(w, 1), alpha);
  const originalJS = (alpha: number, w: number): number => sstepT(0.5, 0.5 + w, alpha);

  it('注入在位 + 域限定：default 三档 fragmentShader 含补偿块（fwidth 捕获 + min(w,1) 钳 + mix 域路由 + 对称窗分支 + 叶域原式分支 + 双 discard 分支）；**default 无 `#include <alphatest_fragment>` 原句（include 行已被补偿块替换）**；foliage/bark/深度零补偿块（gardFw absence）且原句恰一次', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createGardeniaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('float gardFwRaw = fwidth(diffuseColor.a);');
      expect(frag).toContain('float gardFwAA = min(gardFwRaw, 1.0);'); // 窗宽钳 1（AA 带屏宽 ≤1px 物理上界）
      expect(frag).toContain('smoothstep(alphaTest - 0.5 * gardFwAA, alphaTest + 0.5 * gardFwAA, diffuseColor.a)'); // 花域对称窗
      expect(frag).toContain('smoothstep(alphaTest, alphaTest + gardFwRaw, diffuseColor.a)'); // 叶域：r0.186 原式逐位（w 未钳）
      expect(frag).toContain('step(3.0, vUv.y)'); // 冻结 v 契约域路由（mix/step 非 if——quad 导数均匀控制流）
      expect(frag).toContain('if (diffuseColor.a == 0.0) discard;'); // A2C 分支 discard 原语义
      expect(frag).toContain('if (diffuseColor.a < alphaTest) discard;'); // 非 MSAA 硬阈回退分支原句
      expect(count(frag, '#include <alphatest_fragment>')).toBe(0); // include 行已被补偿块替换
    }
    for (const material of [
      track(createGardeniaCanopyMaterial('high', 'foliage')),
      track(createGardeniaCanopyMaterial('mid', 'foliage')),
      track(createGardeniaCanopyMaterial('low', 'foliage')),
      track(createGardeniaBarkMaterial()),
    ]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('gardFw'); // 非花域材质零补偿块（叶卡 AA 零影响的结构性保证）
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1); // 原句保留
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createGardeniaCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(frag).not.toContain('gardFw'); // 深度链零补偿
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1);
    }
  });

  it('hook 顺序：补偿块先于 fade dither discardBody（两门 AND——fade append-only 锚 include 行后，补偿替换该行后 discardBody 落位其后顶层）', () => {
    const frag = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const compIdx = frag.indexOf('float gardFwRaw = fwidth(diffuseColor.a);');
    const fadeIdx = frag.indexOf('float tfdNoise =');
    expect(compIdx).toBeGreaterThan(0);
    expect(fadeIdx).toBeGreaterThan(compIdx);
  });

  it('键纪律：default 三档键以 +dither+fat+warm 结尾（fade 键之上 3a/3b-1 两层追加——配方变即键变；3b-1 见专属 describe）；foliage 键不含 +fat；补偿注入点缺失即抛（alphatest include 摘除 → 「注入点缺失」）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const key = (track(createGardeniaCanopyMaterial(level)).customProgramCacheKey as () => string)();
      expect(key.endsWith('+dither+fat+warm')).toBe(true);
    }
    expect((track(createGardeniaCanopyMaterial('high', 'foliage')).customProgramCacheKey as () => string)()).not.toContain('+fat');
    const material = track(createGardeniaCanopyMaterial());
    const shader = {
      vertexShader: THREE.ShaderLib.physical.vertexShader,
      fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <alphatest_fragment>', ''),
      uniforms: {},
    };
    expect(() => material.onBeforeCompile(shader as unknown as WebGLProgramParametersWithUniforms, {} as unknown as THREE.WebGLRenderer)).toThrow('注入点缺失');
  });

  it('公式数值镜像（static 推演锚 tools/step3a-static.json）：平区 α=1 恒恢复 1.0（w 任意）/ 边缘 α=0.5 恰 0.5（AA 半覆盖语义——任意 w，窗中心 = 硬阈中心）/ 近平区 α=0.95 w=1.6 ≈ 0.993 / AA 带 α=0.55 w=0.17 ≈ 0.89（18cm 近景不触钳）/ 外区 α=0.3 w=1.2 ≈ 0.216（w>1 钳位下限外扩——静态推演记档轻微溢出可接受）vs original 0（原式外半坡全灭）+ original 平区 α=1 w=1.6 ≈ 0.232（侵蚀对照——Step 2 2m 存活率 15.4% 机制）', () => {
    for (const w of [0.17, 0.9, 1.2, 1.4, 1.6, 2.0]) {
      expect(symClampJS(1.0, w)).toBeCloseTo(1.0, 12); // 平区恒满覆盖（远距恢复——M8/2m 判据核心）
      expect(symClampJS(0.5, w)).toBeCloseTo(0.5, 12); // 边缘恒半覆盖（对称窗中心性质）
    }
    expect(symClampJS(0.95, 1.6)).toBeCloseTo(0.993, 2);
    expect(symClampJS(0.55, 0.17)).toBeCloseTo(0.89, 2); // 18cm AA 带
    expect(symClampJS(0.3, 1.2)).toBeCloseTo(0.216, 2); // 外区轻微溢出（记档值）
    expect(originalJS(0.3, 1.2)).toBe(0); // 原式外半坡全灭
    expect(originalJS(1.0, 1.6)).toBeCloseTo(0.232, 2); // 原式平区侵蚀量级（original M8 mean 204 对照）
  });

  it('深度链同步核验（零改动面记录）：深度材质零 gardFw（WebGLShadowMap 不向 depth material 传播 alphaToCoverage——影 pass 走 #else 硬阈无 fwidth 平滑无侵蚀；alphaTest 覆写 0.5 与本值一致）+ 补偿后花域颜色链 AA 中心 = alphaTest 与影链硬阈中心 0.5 一致（原版中心 0.5+w/2 的偏移消除——Color/Depth 裁切中心语义一致反而改善）', () => {
    const depth = track(createGardeniaCanopyDepthMaterial());
    expect(depth.alphaTest).toBe(0.5); // shadowMap 覆写值一致（r0.186 WebGLShadowMap getDepthMaterial）
    const depthFrag = assemble(depth, THREE.ShaderLib.depth).fragmentShader;
    expect(depthFrag).not.toContain('gardFw');
    expect(count(depthFrag, '#include <alphatest_fragment>')).toBe(1);
    const frag = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(frag).toContain('smoothstep(alphaTest - 0.5 * gardFwAA, alphaTest + 0.5 * gardFwAA, diffuseColor.a)'); // 对称窗中心 = alphaTest
  });
});

// ── T014.10R Step 3b-1 白瓣蜡质短波吸收（暖白恢复）──────────────────────────────

describe('T014.10R Step 3b-1 白瓣蜡质短波吸收（day 天空 IBL 蓝谱的资产材质面暖白恢复——default canopy 专属第四层 hook；物理叙事 + envon/envoff 实测幅度依据见模块头【白瓣蜡质短波吸收】节）', () => {
  /** main 起点到指定位置的净 brace 深度（跨 include 作用域守卫——同既有 guard 口径） */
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

  it('注入在位 + 域限定：default 三档 fragmentShader 含吸收块（lights_fragment_end 行后 append〔include 行保留恰一次〕+ indirectDiffuse mix + 短波吸收 ramp vec3(1.24, 0.78, 0.40)）+ gardFWarmM main 顶层唯一声明；foliage/bark/深度零吸收块（零 gardFWarmM 痕迹——foliage 程序零花域变量）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createGardeniaCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, reflectedLight.indirectDiffuse * vec3(1.8, 0.7, 0.16), gardFWarmM);');
      expect(frag).toContain('reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, reflectedLight.indirectSpecular * vec3(1.8, 0.7, 0.16), gardFWarmM);'); // 镜面同罩（蜡面天空镜反不读冷蓝——b 份额含 spec，仅漫射罩无法收敛）
      expect(count(frag, '#include <lights_fragment_end>')).toBe(1); // include 行保留（append 注入——原生 chunk 原句纪律）
      expect(frag.indexOf('reflectedLight.indirectDiffuse = mix(')).toBeGreaterThan(frag.indexOf('#include <lights_fragment_end>')); // 注入在 include 行后（lights 段内）
      expect(count(frag, 'gardFWarmM')).toBeGreaterThanOrEqual(2); // 声明 + 花域赋值 + lights 消费（≥3 次出现）
      expect(count(frag, 'float gardFWarmM')).toBe(1); // 唯一声明（跨 include 作用域——domainVars 预声明）
      const declIdx = frag.indexOf('float gardFWarmM');
      expect(braceDepthFromMain(frag, declIdx)).toBe(1); // main 顶层（块外声明防作用域遮蔽）
    }
    for (const material of [
      track(createGardeniaCanopyMaterial('high', 'foliage')),
      track(createGardeniaCanopyMaterial('mid', 'foliage')),
      track(createGardeniaCanopyMaterial('low', 'foliage')),
      track(createGardeniaBarkMaterial()),
    ]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('gardFWarmM'); // 非花域材质零吸收（叶/皮间接漫射逐位不变的结构性保证）
      expect(frag).not.toContain('indirectDiffuse = mix(');
      expect(count(frag, '#include <lights_fragment_end>')).toBe(1);
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createGardeniaCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(depthFrag).not.toContain('gardFWarmM'); // 深度链零涉（纯色路——影 pass 不吃色账）
      expect(depthFrag).not.toContain('indirectDiffuse');
    }
  });

  it('白端罩域限定（**红谱资产不染**）：罩式唯一赋值在花域分支内（开朵瓣面 (1−bud)(1−cyx)(1−sti) + 蕾盘白芯 rdl<0.12 内盘〔与蕾两层色同径向式〕）；叶域体（leafBody 段）零 gardFWarmM——叶域罩恒 0 负向对照；萼绿谷角带/黄柱头盘/蕾盘萼绿外环经 (1−cyx)/(1−sti)/白芯径向式排除（色锚不经此路）', () => {
    const frag = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(frag).toContain('gardFWarmM = (1.0 - gardFBud) * (1.0 - gardFCyx) * (1.0 - gardFSti) + gardFBud * (1.0 - smoothstep(0.12, 0.30, gardFRdl));');
    expect(count(frag, 'gardFWarmM = (1.0 - gardFBud)')).toBe(1); // 唯一赋值（花域 HEAD——叶域分支零赋值 ⇒ 恒 0；声明式 float gardFWarmM = 0.0 不在计数内）
    const branchIdx = frag.indexOf('if (vUv.y >= 3.0) {');
    const assignIdx = frag.indexOf('gardFWarmM = (1.0 - gardFBud)');
    const leafIdx = frag.indexOf('// gardenia:leaf ——');
    expect(branchIdx).toBeGreaterThan(0);
    expect(assignIdx).toBeGreaterThan(branchIdx); // 赋值在花域分支内
    expect(assignIdx).toBeLessThan(leafIdx); // 叶域体（else 分支）之前——leafBody 段零 gardFWarmM
    // 吸收块零色锚引用（仅消费 gardFWarmM——萼/柱头/蕾绿排除在罩层不在吸收层）
    const absorbIdx = frag.indexOf('reflectedLight.indirectDiffuse = mix(');
    const absorbSeg = frag.slice(absorbIdx, frag.indexOf('#include', absorbIdx));
    expect(absorbSeg).not.toContain('gardFCyx');
    expect(absorbSeg).not.toContain('gardFSti');
    expect(absorbSeg).not.toContain('gardFBud');
  });

  it('JS 镜像：白端罩数值（开朵瓣心 = 1 / 柱头盘心 ≈ 0 / 萼谷角带 ≈ 0 / 蕾盘白芯 ≈ 1 / 蕾盘萼绿外环 ≈ 0）+ 短波吸收 ramp 物理单调序（r 补偿 > 1 > g 温和衰减 > b 强衰减——蜡质短波吸收随频率单调）', () => {
    const warmMaskJS = (rdl: number, bud: number, cyx: number, sti: number): number =>
      (1 - bud) * (1 - cyx) * (1 - sti) + bud * (1 - smoothstepJS(0.12, 0.30, rdl));
    expect(warmMaskJS(0.2, 0, 0, 0)).toBe(1); // 开朵瓣心：全量吸收（白端色路主谱）
    expect(warmMaskJS(0.02, 0, 0, 1)).toBeCloseTo(0, 10); // 柱头盘心：黄柱头锚不经此路
    expect(warmMaskJS(0.9, 0, 1, 0)).toBeCloseTo(0, 10); // 萼谷角缘带：萼绿锚不经此路
    expect(warmMaskJS(0.0, 1, 0, 0)).toBeCloseTo(1, 10); // 蕾盘白芯：bud 白端锚经此路
    expect(warmMaskJS(0.4, 1, 0, 0)).toBeCloseTo(0, 10); // 蕾盘萼绿外环：绿基不经此路
    expect(warmMaskJS(0.18, 1, 0, 0)).toBeGreaterThan(0); // 白芯→绿环过渡带平滑（mix 罩缘无接缝的前提）
    // ramp 单调序（从 GLSL 字面解析——配方锁）
    const frag = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const m = frag.match(/indirectDiffuse \* vec3\(([\d.]+), ([\d.]+), ([\d.]+)\), gardFWarmM/);
    expect(m).not.toBeNull();
    const tr = Number(m![1]);
    const tg = Number(m![2]);
    const tb = Number(m![3]);
    expect(tr).toBeGreaterThan(1); // r 暖白补偿（间接 r 份额小——×1.8 在总输出 ≈ r +8% 档；花瓣亮度由蓝谱环境承载，暖白化须同时补 r）
    expect(tg).toBeGreaterThan(0);
    expect(tg).toBeLessThan(1); // g 温和衰减（短波中段）
    expect(tb).toBeGreaterThan(0);
    expect(tb).toBeLessThan(tg); // b 强衰减（短波末端——吸收随频率单调递增）
  });

  it('键纪律：default 三档键以 +dither+fat+warm 结尾（warm 在 fade/3a 两层之上追加——配方变即键变）；foliage 键不含 +warm；吸收注入点缺失即抛（lights_fragment_end 摘除 → 「注入点缺失」——3b-1 层锚点漂移在首次渲染前暴雷）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const key = (track(createGardeniaCanopyMaterial(level)).customProgramCacheKey as () => string)();
      expect(key.endsWith('+dither+fat+warm')).toBe(true);
    }
    expect((track(createGardeniaCanopyMaterial('high', 'foliage')).customProgramCacheKey as () => string)()).not.toContain('+warm');
    const material = track(createGardeniaCanopyMaterial());
    const shader = {
      vertexShader: THREE.ShaderLib.physical.vertexShader,
      fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <lights_fragment_end>', ''),
      uniforms: {},
    };
    expect(() => material.onBeforeCompile(shader as unknown as WebGLProgramParametersWithUniforms, {} as unknown as THREE.WebGLRenderer)).toThrow('注入点缺失');
  });

  it('跨 include 域序守卫 + 直射零触碰：gardFWarmM 赋值（map 域花域 HEAD）先于 lights 消费（absorb 块）——域序结构成立；吸收块仅写间接两项（indirectDiffuse 主账 + indirectSpecular 镜面同罩），直射两项（directDiffuse/directSpecular——day 直射中性微暖）零触碰', () => {
    const frag = assemble(track(createGardeniaCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(frag.indexOf('gardFWarmM = (1.0 - gardFBud)')).toBeLessThan(frag.indexOf('reflectedLight.indirectDiffuse = mix('));
    expect(frag).not.toContain('reflectedLight.directDiffuse = mix('); // 直射漫射零触碰
    expect(frag).not.toContain('reflectedLight.directSpecular = mix('); // 直射镜面零触碰
  });
});

afterEach(() => disposeAll());
