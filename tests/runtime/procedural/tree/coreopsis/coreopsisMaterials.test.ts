/**
 * tests/runtime/procedural/tree/coreopsis/coreopsisMaterials.test.ts —— 金鸡菊
 * 草本材质 fan 披针-匙形长柄叶卡（柄叶两段）/ 茎生叶卡（无柄线形缩小版）/
 * 头状双域花卡 / 葶管 / 冠卡影深度材质测试（T015.8 Step 3b，对称 hosta/
 * hylotelephium/miscanthus Materials 测试范式：真实 THREE.ShaderLib 源组装，
 * 静态字符串断言 + SDF 数值锚 JS 镜像，零 WebGL；build()/资产入口归 3a 侧
 * 资产测试，此处不覆盖）。
 *
 * **五者准入记档（本资产新增语义面——草本族第八成员）**：
 * ①**头状双域花卡 SDF 第十七式**（cos8θ 八瓣场 z⁸ = ((z²)²)² 三重平方链
 * 〔整数瓣场第四消费者〕+ cuneate pow 宽差外宽于内〔vs hem 反向端差分〕+
 * 端部缺刻 0.60 organ 单源 + 盘心点阵 48 = 6 环 × 8 点交错相位 + 总苞环
 * 8 齿背衬 + 蕾-开 posHash 门〔hyl 同式 raw 直读〕）；
 * ②**披针-匙形长柄叶 SDF 第八位**（柄叶二段〔pf = ratio/(1+ratio) ∈
 * [0.310, 0.474]——COREOPSIS_FAN_LEAF_PARAMS rand 直读，**3a coreopsis
 * PetioleRatioOf 同式单源镜像**〕+ 峰前位 0.30-0.40 宽端下 1/3 + 基部楔形
 * 0.24-0.40 + 顶端钝圆-渐尖两可域 population + 全缘/零脉/零两面三 absence
 * 锁）+ 茎生叶无柄线形独立 SDF（sessile 直配零柄段域）；
 * ③**四域卡组 v 域门控**（COREOPSIS_CARD_V_DOMAINS——fan [0,2.97] ∥ 茎生
 *   叶卡 [3.0,5.95] ∥ 葶管 [6.0,6.97] ∥ 花卡 [7.0,9.95]，路由阈值 3.0/6.0/
 *   7.0 五处消费面；**3a 已并行落地 coreopsisGeometry——材质侧 = 几何单源
 *   import re-export，合并对账当日收口（四域值/字段名逐位一致零回调）**；
 *   卡宽公式 = coreopsisHeadCardWidthOf 花径×1.30〔3a 冻结接口 1a 整头变径
 *   ——GAIN 1.3 / W_MID 0.065 / RB_NORM 0.5/1.3 派生对账〕）；
 * ④**风动细葶多头高出档**（整丛缓摆 0.028 × 1.6Hz〔相对摆幅 5.1%——
 * briefing ~5% 候选带〕+ 树高锚 0.55m 同源〔briefing 冻结口径〕+ 快颤三档
 * 卡种域路由〔fan ≤26mm 中端 / 茎生叶 ≤5mm 贴葶微摆——briefing 三档未列
 * 位 hosta 沿承补位 / 花头 ≤9mm 细葶大花头档——misc ≤6mm 更柔端〕——
 * aSeed/aBend 契约字段零改动）；
 * ⑤**014.10R 修面**（花卡域 fat 对称阈补偿沿链〔第十一资产——**归一域
 *   器官卡 DAG 3a 冻结：零 s_c 锚零 Site 链零方案 A 重建，花径涌现由卡宽
 *   coreopsisHeadCardWidthOf ×1.3 承载 ⇒ 归一头半径恒 0.5/1.3——vs hosta
 *   朵级 Site 卡的架构差分记档**〕+ **白短波吸收 warm 层不适用占位**〔高饱和
 *   黄端结构性免疫——iris/hem 先例沿承；flowerGold b−r = −228 / discBronze
 * b−r = −140 深负暖端；3c/4 活体确认；零 warm 块零 '+warm' 键 absence 锁〕）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 + 花
 * 括号配平 + 免循环/零纹理/全资产零 atan）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约：草本参数档字面 + 三档两卡同源 + 葶管 aBend 恒 0 语义 + 零除 aSeed；
 * - 卡 uv 契约与深度：canopy alphaTest 0.5 + A2C + DoubleSide；**全卡种
 *   u = 卡内横向 0-1 空间坐标**〔3a emitCardSpatial uPhase=false——花卡 =
 *   整头器官大卡零 s_c 锚〕+ 卡宽公式派生对账（W_MID = coreopsisHeadCard
 *   WidthOf(0.05) = 0.065 / GAIN 1.3 / RB_NORM 0.5/1.3 恒定归一头半径）+
 *   深度四路域路由 + 表面/深度 SDF 单一来源逐字相等；
 * - 披针-匙形叶 SDF：结构字面量 + petioleRatio 同式镜像 + 三 absence 锁 +
 *   JS 镜像形位（峰前位/楔形基/两可域端形分类/柄段带限/镜像/变奏/覆盖带）；
 * - 茎生叶配方：无柄零柄段 + 线形窄幅 + 端形 population 共享；
 * - 头状双域花卡 SDF：结构字面量（z⁸ 链/cuneate/缺刻/点阵/环齿/蕾-开门）+
 *   JS 镜像（八瓣计数/外宽于内/缺刻楔缺/盘径占比物理换算/环带/瓣隙/覆盖带）
 *   + Mid/Low SIMPLE 降档 + 蕾-开门人口统计与几何恒等；
 * - 色锚单源（冻结字面 + 常量↔ANCHORS 双源恒等 + 黄窗双正轴值断言 + 绝对
 *   赋值 ⊆ ANCHORS 表 + crown 双键零 GLSL 消费）；
 * - 葶管材质：光滑单色直句背书 + 无枝龄门控 + 节间纹理 absence + 三档；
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
  buildCoreopsisMaterials,
  COREOPSIS_BUD_FRACTION,
  COREOPSIS_BUD_GREEN_COLOR,
  COREOPSIS_CARD_V_DOMAINS,
  COREOPSIS_DISC_BRONZE_COLOR,
  COREOPSIS_DISC_RATIO,
  COREOPSIS_FLOWER_GOLD_COLOR,
  COREOPSIS_HEAD_CARD_W_GAIN,
  COREOPSIS_HEAD_CARD_W_MID,
  COREOPSIS_HEAD_RB_NORM,
  COREOPSIS_LEAF_CARD_COLOR,
  COREOPSIS_PRESET_COLOR_ANCHORS,
  COREOPSIS_STEM_COLOR,
  COREOPSIS_TREE_HEIGHT,
  createCoreopsisCanopyDepthMaterial,
  createCoreopsisCanopyMaterial,
  createCoreopsisScapeMaterial,
} from '../../../../../src/runtime/procedural/tree/coreopsis/coreopsisMaterials';
import {
  COREOPSIS_FAN_LEAF_PARAMS,
  COREOPSIS_HEAD_PARAMS,
  COREOPSIS_SLOT0_PROFILE,
} from '../../../../../src/runtime/procedural/tree/coreopsis/coreopsisShapeProfile';
import { coreopsisHeadCardWidthOf } from '../../../../../src/runtime/procedural/tree/coreopsis/coreopsisGeometry';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF/结构函数全文（单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float corLeafAlpha(');
const caulineSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float corCaulineAlpha(');
const headAlphaOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float corHeadAlpha(');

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
const HEAD_V_BASE_GLSL = 7.0; // 花卡域 vBase（冻结值——镜像纵向折算基准）
const HEAD_V_CENTER = 8.475; // (7.0 + 9.95) / 2 卡心 v
const HEAD_V_TO_S_GLSL = 0.33898; // fmt(1/2.95)——花卡纵向折算 ASP2
const HEAD_RB_NORM_GLSL = 0.38462; // fmt(0.5 / 1.3)——恒定归一头半径（3a ×1.3 卡宽单源派生——花径涌现由几何卡宽承载）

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
 * 披针-匙形长柄叶覆盖率 JS 镜像（与 COR_LEAF_SDF 逐式对应——**单一变体三档
 * 同体**）：r = aLeafRand 逐卡常值；(u, v) = 卡 uv（u ∈ [0,1] 卡内横向空间
 * 坐标 / v = 域原始坐标 [0, 2.97]——柄基 0 → 叶尖 1）。柄叶两段 + 基部楔形
 * + 顶端两可域 + 柄段带限。
 */
function coreopsisLeafAlphaJS(r: number, u: number, v: number): {
  a: number; width: number; lw: number; bv: number; lvN: number; pf: number;
  petoBand: number; petoEdge: number; bladeEdge: number; petoRatio: number;
  hwm: number; pk: number; bwf: number; ac: number; ap: number; h1: number; obtuseOn: number;
} {
  const s = u - 0.5;
  const lvN = clamp(v * FAN_LEAF_INV_SPAN_GLSL, 0, 1);
  const h1 = fract(r * 8.17);
  const petoRatio = COREOPSIS_FAN_LEAF_PARAMS.petioleRatioMin + COREOPSIS_FAN_LEAF_PARAMS.petioleRatioSpan * r; // rand 直读（与 GLSL corR 同式——3a coreopsisPetioleRatioOf 同式单源镜像：几何卡全长 = 叶片长 × (1+ratio) 与 SDF 柄/叶分位逐位一致）
  const pf = petoRatio / (1 + petoRatio);
  const petoW = 0.030 + 0.018 * fract(h1 * 4.13);
  const hwm = 0.42 + 0.05 * fract(h1 * 6.17);
  const pk = 0.30 + 0.10 * fract(h1 * 3.37);
  const bwf = 0.24 + 0.16 * fract(h1 * 6.53);
  const ac = 0.16 + 0.10 * fract(h1 * 8.37);
  const obtuseOn = step(0.5, fract(h1 * 9.31));
  const ap = mix(1.45 + 0.50 * fract(h1 * 5.29), 0.55 + 0.30 * fract(h1 * 7.41), obtuseOn);
  const petoFlare = petoW * (1 + 0.35 * (1 - smoothstepJS(0, 0.08, lvN)));
  const petoBand = 1 - smoothstepJS(pf - 0.02, pf + 0.02, lvN);
  const petoEdge = mix(-0.06, petoFlare - Math.abs(s), petoBand);
  const bv = clamp((lvN - pf) / Math.max(1 - pf, 0.0001), 0, 1);
  const low = bwf + (1 - bwf) * smoothstepJS(0, pk, bv);
  const taper = clamp((1 - bv) / ac, 0, 1);
  const up = Math.pow(taper, ap);
  const width = hwm * Math.min(low, up);
  const bladeEdge = width - Math.abs(s);
  const edge = Math.max(petoEdge, bladeEdge);
  const a = clamp(edge / 0.022 + 0.5, 0, 1);
  return { a, width, lw: clamp(Math.abs(s) / Math.max(width, 0.0001), 0, 1.5), bv, lvN, pf, petoBand, petoEdge, bladeEdge, petoRatio, hwm, pk, bwf, ac, ap, h1, obtuseOn };
}

/**
 * 头状双域花卡 JS 镜像（与 COR_HEAD_ALPHA 逐式对应——**归一域器官卡 DAG**
 * 〔3a 冻结 misc 穗面卡同型〕）：r = aLeafRand raw posHash〔蕾-开门共源〕；
 * (u, v) = 卡 uv（u ∈ [0,1] 卡内横向空间坐标 / v = 花卡域原始坐标
 * [7.0, 9.95]）。z⁸ 三重平方链 + cuneate + 缺刻 + 盘心点阵 + 总苞环 +
 * **恒定归一头半径 rb = 0.38462**（花径涌现由几何卡宽 coreopsisHeadCard
 * WidthOf ×1.3 承载——SDF 全比率直读零涌现位）+ 蕾-开门不在 SDF（色层
 * 路由——raw aLeafRand 直读）。
 */
function coreopsisHeadCoreJS(r: number, u: number, v: number): {
  h1: number; s: number; tv: number; vari: number; rb: number; rd: number; ringO: number; ringOut: number;
  c8: number; s8: number; pet: number; a: number; d: number; rad: number; pw: number; notch: number;
  rTip: number; rayE: number; dot: number; disc: number; ring: number; alpha: number;
} {
  const s = u - 0.5;
  const tv = (v - HEAD_V_BASE_GLSL) * HEAD_V_TO_S_GLSL - 0.5;
  const h1 = fract(r * 6.89);
  const vari = clamp(0.35 + (fract(h1 * 4.13) - 0.5) * 0.70 + (fract(h1 * 6.37) - 0.5) * 0.30, 0, 1);
  const rb = HEAD_RB_NORM_GLSL;
  const rd = rb * COREOPSIS_DISC_RATIO;
  const ringO = rd + rb * COREOPSIS_HEAD_PARAMS.phyllaryRingWidth * 0.5;
  // z⁸ = ((z²)²)² 三重平方链
  const zx = s;
  const zy = tv;
  const z2x = zx * zx - zy * zy;
  const z2y = 2 * zx * zy;
  const z4x = z2x * z2x - z2y * z2y;
  const z4y = 2 * z2x * z2y;
  const z8x = z4x * z4x - z4y * z4y;
  const z8y = 2 * z4x * z4y;
  const r2 = Math.max(zx * zx + zy * zy, 0.000001);
  const r8 = Math.pow(r2, 4);
  const c8 = clamp(z8x / r8, -1, 1);
  const s8 = clamp(z8y / r8, -1, 1);
  const pet = 0.5 + 0.5 * c8;
  const a = 1 - pet;
  const d = Math.hypot(zx, zy);
  const rad = clamp((d - ringO) / Math.max(rb - ringO, 0.0001), 0, 1);
  const wm = 0.52 + 0.08 * fract(h1 * 6.17);
  const pw = wm * Math.pow(rad, COREOPSIS_HEAD_PARAMS.rayCuneateStrength);
  const notch = COREOPSIS_HEAD_PARAMS.rayNotchStrength * 0.15 * smoothstepJS(0.86, 0.98, rad) * (1 - smoothstepJS(0, 0.30, a));
  const rTip = rb * (1 - notch);
  const rayE = Math.min((pw - a) * d * 0.3927, rTip - d);
  const rTooth = 0.5 + 0.5 * clamp((c8 - s8) * 0.70711, -1, 1);
  const ringOut = ringO * (0.86 + 0.14 * rTooth);
  const ringE = ringOut - d;
  const edgeD = rd - d;
  // 盘心点阵（6 环 × 8 点交错相位——discDotCount/rayCount 单源）
  const discRings = COREOPSIS_HEAD_PARAMS.discDotCount / COREOPSIS_HEAD_PARAMS.rayCount;
  const rn = d / Math.max(rd, 0.0001);
  const ringId = Math.floor(rn * discRings);
  const ringF = fract(rn * discRings);
  const ev = ringId - 2 * Math.floor(ringId * 0.5);
  const dotJit = (fract(h1 * (3.17 + ringId)) - 0.5) * 0.30;
  const dotPhase = ev * 0.3927 + dotJit;
  const dotW = c8 * Math.cos(dotPhase) - s8 * Math.sin(dotPhase);
  const dotP = 0.5 + 0.5 * clamp(dotW, -1, 1);
  const dotR = 1 - smoothstepJS(0.18, 0.34, Math.abs(ringF - 0.5));
  const dot = dotR * smoothstepJS(0.60, 0.85, dotP);
  const disc = 1 - smoothstepJS(rd * 0.90, rd * 1.04, d);
  const ring = (1 - disc) * (1 - smoothstepJS(ringOut * 0.94, ringOut * 1.02, d));
  const edge = Math.max(rayE, Math.max(edgeD, ringE));
  const alpha = clamp(edge / 0.03 + 0.5, 0, 1);
  return { h1, s, tv, vari, rb, rd, ringO, ringOut, c8, s8, pet, a, d, rad, pw, notch, rTip, rayE, dot, disc, ring, alpha };
}

/** 花卡镜像便捷位（卡心框内偏移直接给参——bx/by = 卡心居中坐标系） */
const headAt = (r: number, bx: number, by: number) =>
  coreopsisHeadCoreJS(r, 0.5 + bx, HEAD_V_CENTER + by / HEAD_V_TO_S_GLSL);

// ── uTime 接线 ──────────────────────────────────────────────────────────────────

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/scape 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform', () => {
    for (const material of [
      track(createCoreopsisCanopyMaterial()),
      track(createCoreopsisCanopyMaterial('high', 'foliage')),
      track(createCoreopsisScapeMaterial()),
    ]) {
      const uniforms = materialUniformsOf(material);
      expect(uniforms.uTime).toBeDefined();
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.uniforms.uTime).toBe(uniforms.uTime); // 同一对象引用——服务写一次两边生效
      expect(shader.vertexShader).toContain('uniform float uTime;');
    }
    const depth = assemble(track(createCoreopsisCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.vertexShader).not.toContain('uniform float uTime'); // 深度 pass 无 uTime 桥接（风动不进 depth）
  });

  it('材质挂场景被逐帧驱动（材质级 → 程序 uniform 闭环）', () => {
    const canopy = track(createCoreopsisCanopyMaterial());
    const scape = track(createCoreopsisScapeMaterial());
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

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；草本档·细葶多头高出层整丛缓摆 + 快颤三档卡种域路由 uv.y 阈值 3.0/7.0）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const { vertexShader } = assemble(track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain('attribute float aSeed;');
    expect(vertexShader).toContain('attribute float aBend;');
    expect(vertexShader).toContain('attribute float aLeafRand;');
    expect(vertexShader).toContain('fract(sin(aSeed * 97.413 + 3.9) * 43758.5453)'); // 整丛相位 hash（与先例相位流去相关）
    expect(vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 61.237 + 5.8) * 43758.5453)'); // 快颤相位 hash
    expect(vertexShader).not.toMatch(/\/\s*aSeed\b/); // 无除法（aSeed=0 安全）
  });

  it('整丛缓摆中体量草本档（摆幅 0.028——相对摆幅 5.1%〔0.028/0.55——briefing ~5% 候选带：zeph 4.9% / iris 5.1% / hem 5.6% / hosta 5.8% / oph 6.2% / misc 6.1% 谱中位带〕；频率 1.6 中体量插值档）+ 树高锚 0.55m 本地单源（×1.81818——profile slot-0 heightDomain [0.48, 0.14] 域中值直读对账偏差 0%——briefing 冻结口径）', () => {
    const { vertexShader } = assemble(track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain(`clamp(position.y * ${fmtT(1 / 0.55)}`); // 1.81818——本地单源锚（草本锚同步，无独立锚值）
    expect(vertexShader).toContain('0.028 * sin(uTime * 1.6');
    const profileMid = COREOPSIS_SLOT0_PROFILE.heightDomain[0] + COREOPSIS_SLOT0_PROFILE.heightDomain[1] / 2;
    expect(profileMid).toBeCloseTo(0.55, 10); // profile 域中值对账（偏差 0%——3c 实测偏差 >2% 归校准轮）
    expect(COREOPSIS_TREE_HEIGHT).toBeCloseTo(0.55, 10); // 导出常量 ↔ profile 域中值恒等
  });

  it('卡级快颤三档（**卡种域路由 uv.y 阈值 3.0/7.0**——冻结 v 契约消费）：fan 叶卡 = 中端档 6-10 rad/s × ≤26mm（briefing ≤20-30mm 候选带中值 + aBend 卡基 0 → 尖权重契约实值〔3a hw 家族公式〕）/ 茎生叶卡 = 贴葶微摆档 5-8 rad/s × ≤5mm（briefing 三档未列位——hosta 葶系统卡档沿承补位记档）/ 花卡 = 细葶大花头档 8-13 rad/s × ≤9mm（misc 穗头 ≤6mm 档的更柔端——briefing ≤8-10mm 候选带）；葶管 v∈[6,7) 落茎生叶档但 aBend 恒 0 恒静', () => {
    const { vertexShader } = assemble(track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain('float corIsHead = step(7.0, uv.y);'); // 冻结 v 契约消费（花卡域起点）
    expect(vertexShader).toContain('float corIsCauline = step(3.0, uv.y) * (1.0 - corIsHead);');
    expect(vertexShader).toContain('mix(mix(0.026, 0.005, corIsCauline), 0.009, corIsHead)'); // ≤26mm / ≤5mm / ≤9mm 三档
    expect(vertexShader).toContain('mix(mix(6.0 + 4.0 * corFlutterPhase, 5.0 + 3.0 * corFlutterPhase, corIsCauline), 8.0 + 5.0 * corFlutterPhase, corIsHead)'); // 6-10 / 5-8 / 8-13 三档
  });

  it('整丛缓摆 canopy/scape 同公式（同串出现）——管卡撕裂穿帮防御（细葶弹性摆动由整丛缓摆承载——高出层 0.78-0.95×h 顶权高位）', () => {
    const canopy = assemble(track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical).vertexShader;
    const scape = assemble(track(createCoreopsisScapeMaterial()), THREE.ShaderLib.physical).vertexShader;
    const swayCore = 'corWindH * corWindH * 0.028 * sin(uTime * 1.6';
    expect(canopy).toContain(swayCore);
    expect(scape).toContain(swayCore);
  });

  it('风动三档两卡同源：canopy 两卡各三档 + scape 三档顶点风动核心逐字一致（档间/卡间风相位一致 = 身份一致）+ foliage 零花域重建链（vCardNrm absence）', () => {
    const windCore = (source: string): string => {
      const start = source.indexOf('// coreopsis wind');
      const endMarker = 'transformed += objectNormal * corFlutter * 0.9;';
      const end = source.indexOf(endMarker);
      expect(start).toBeGreaterThanOrEqual(0);
      expect(end).toBeGreaterThan(start);
      return source.slice(start, end + endMarker.length);
    };
    const reference = windCore(assemble(track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical).vertexShader);
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createCoreopsisCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        expect(windCore(shader.vertexShader)).toBe(reference);
        expect(shader.vertexShader).not.toContain('corFlutter = 0'); // 无档间风关断
      }
      expect(windCore(assemble(track(createCoreopsisScapeMaterial(level)), THREE.ShaderLib.physical).vertexShader)).toBe(reference);
    }
    const foliage = assemble(track(createCoreopsisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliage.vertexShader).not.toContain('vCardNrm'); // foliage 零重建链
    expect(foliage.fragmentShader).not.toContain('vCardNrm');
  });
});

// ── instanceColor 安全 ─────────────────────────────────────────────────────────

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createCoreopsisCanopyMaterial()),
      track(createCoreopsisCanopyMaterial('high', 'foliage')),
      track(createCoreopsisScapeMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

// ── v 域组门控（COREOPSIS_CARD_V_DOMAINS 四组——3a 合并对账基线）────────────────────

describe('v 域组门控（COREOPSIS_CARD_V_DOMAINS 四域卡组——fan 叶卡 ∥ 茎生叶卡 ∥ 葶管 ∥ 花卡；路由阈值 3.0/6.0/7.0 五处消费面；**3a 并行未落地——本表 = 派遣简报冻结值 3b 侧落点，本组断言即合并对账基线**）', () => {
  it('四组域值冻结字面（iris/hemerocallis/ophiopogon/hosta 族先例逐位同值）+ v 单调可分（组间安全带非空〔几何不产出〕）+ 跨度同构（fan 2.97 / 茎生叶卡·花卡 2.95 / 葶管 0.97）+ 字段名 head（briefing 花卡域 [7, 9.95]）', () => {
    expect(COREOPSIS_CARD_V_DOMAINS.fanLeaf).toEqual({ vBase: 0.0, vTip: 2.97 });
    expect(COREOPSIS_CARD_V_DOMAINS.scapeCard).toEqual({ vBase: 3.0, vTip: 5.95 });
    expect(COREOPSIS_CARD_V_DOMAINS.tube).toEqual({ vBase: 6.0, vTip: 6.97 });
    expect(COREOPSIS_CARD_V_DOMAINS.head).toEqual({ vBase: 7.0, vTip: 9.95 });
    const groups = [COREOPSIS_CARD_V_DOMAINS.fanLeaf, COREOPSIS_CARD_V_DOMAINS.scapeCard, COREOPSIS_CARD_V_DOMAINS.tube, COREOPSIS_CARD_V_DOMAINS.head];
    for (let i = 1; i < groups.length; i++) {
      expect(groups[i].vBase).toBeGreaterThan(groups[i - 1].vTip); // v 单调可分 + 安全带非空
    }
    expect(COREOPSIS_CARD_V_DOMAINS.scapeCard.vTip - COREOPSIS_CARD_V_DOMAINS.scapeCard.vBase).toBeCloseTo(2.95, 10);
    expect(COREOPSIS_CARD_V_DOMAINS.head.vTip - COREOPSIS_CARD_V_DOMAINS.head.vBase).toBeCloseTo(2.95, 10);
    expect(COREOPSIS_CARD_V_DOMAINS.tube.vTip - COREOPSIS_CARD_V_DOMAINS.tube.vBase).toBeCloseTo(0.97, 10);
  });

  it('阈值消费面五处一致：canopy 分支（>= 7.0 花卡 / >= 3.0 茎生叶卡 / else fan）/ 深度四路（< 3.0 叶 / [3,6) 茎生叶 / [6,7) 葶管实心 / >= 7.0 花卡 SIMPLE）/ 风动卡种路由（step 7.0/3.0）/ 透射域路由（7.0）/ fat 域门（step(7.0, vUv.y)）+ 叶 SDF 域内归一常量（fan 1/2.97 → 0.3367）+ 茎生叶 SDF 域归一（(v − 3.0) × 1/2.95）', () => {
    const canopy = assemble(track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.fragmentShader).toContain('if (vUv.y >= 7.0) {');
    expect(canopy.fragmentShader).toContain('} else if (vUv.y >= 3.0) {');
    expect(canopy.vertexShader).toContain('step(7.0, uv.y)');
    expect(canopy.vertexShader).toContain('step(3.0, uv.y)');
    const depth = assemble(track(createCoreopsisCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.fragmentShader).toContain('if (corUv.y < 3.0) {');
    expect(depth.fragmentShader).toContain('} else if (corUv.y < 6.0) {');
    expect(depth.fragmentShader).toContain('} else if (corUv.y < 7.0) {');
    expect(depth.fragmentShader).toContain('corD = 1.0; // 葶管实心'); // [6,7) 显式实心
    const leafSdf = leafSdfOf(canopy.fragmentShader);
    expect(leafSdf).toContain(`corUv.y * ${fmtT(1 / 2.97)}`); // fan 域归一（冻结跨度派生字面）
    const caulineSdf = caulineSdfOf(canopy.fragmentShader);
    expect(caulineSdf).toContain(`(corUv.y - 3.0) * ${SCAPE_CARD_INV_SPAN_GLSL}`); // 茎生叶卡域归一
    const transl = canopy.fragmentShader;
    expect(transl).toContain('if (vUv.y >= 7.0) {');
    expect(transl).toContain('step(7.0, vUv.y)'); // fat 域门（default 三档）
  });
});

// ── 卡 uv 契约与深度材质 ────────────────────────────────────────────────────────

describe('卡 uv 契约与深度材质（**全卡种 uv 契约统一**：fan/茎生叶/花卡 u = 卡内横向 0-1 空间坐标〔3a emitCardSpatial uPhase=false——花卡 = 整头器官大卡零 s_c 锚，归一域器官卡 DAG〕+ v 域原始坐标）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；葶管 FrontSide 闭合实体；**花卡宽公式派生对账（3a 冻结接口 1a 收口）**：GAIN 1.30 = coreopsisHeadCardWidthOf 探针恒等〔×1.30 billboard 相对余量——vs 先例 iris/hem/hosta 绝对余量 0.02 链差分记档〕+ W_MID = coreopsisHeadCardWidthOf(头径域中值 0.050) = **0.065** + RB_NORM = 0.5/1.3 恒定归一头半径〔花径 4-6cm 涌现全由几何卡宽承载——SDF 全比率直读零涌现位；朵级真比例第十一例方卡；briefing 豁免条款随 3a 落地撤销记档〕', () => {
    const canopy = track(createCoreopsisCanopyMaterial());
    expect(propsOf(canopy).side).toBe(THREE.DoubleSide);
    expect(propsOf(canopy).alphaTest).toBe(0.5);
    expect(propsOf(canopy).alphaToCoverage).toBe(true);
    expect(canopy.defines).toEqual({ USE_UV: '' });
    const scape = track(createCoreopsisScapeMaterial());
    expect(propsOf(scape).side).toBe(THREE.FrontSide);
    expect(propsOf(scape).transparent).toBeFalsy();
    expect(propsOf(scape).alphaTest).toBe(0);
    const headDiaMain = COREOPSIS_HEAD_PARAMS.headDiameterMin + COREOPSIS_HEAD_PARAMS.headDiameterSpan / 2; // 头径域中值（profile 单源派生式）
    expect(headDiaMain).toBeCloseTo(0.05, 10); // 工程主档 4-6cm 中值
    expect(COREOPSIS_HEAD_CARD_W_GAIN).toBeCloseTo(1.3, 10); // ×1.30 billboard 相对余量（几何单源公式锁）
    expect(COREOPSIS_HEAD_CARD_W_MID).toBeCloseTo(coreopsisHeadCardWidthOf(headDiaMain), 10); // 几何单源派生式复算
    expect(COREOPSIS_HEAD_CARD_W_MID).toBeCloseTo(0.065, 10); // 派生冻结值（0.05 × 1.3）
    expect(COREOPSIS_HEAD_RB_NORM).toBeCloseTo(0.5 / 1.3, 10); // 归一头半径恒 = 0.5/GAIN（花径涌现全由几何卡宽承载）
  });

  it('**全卡种 uv 契约统一（3a emitCardSpatial uPhase=false）**：fan/茎生叶/花卡 u = 卡内横向 0-1 空间坐标（s = u−0.5 卡心居中）+ v 域原始坐标〔SDF 零世界投影零 cross 零 atan——**花卡零 s_c 锚零 Site 链零方案 A 重建**（归一域器官卡 DAG 3a 冻结：corHS = corHUv.x − 0.5 直读 + 恒定 Rb 常量直进——花径涌现由几何卡宽承载，vs hosta 朵级 Site 卡架构差分记档）〕+ 零 vCardNrm 死 varying（全域零重建链）+ 茎生叶/花卡 SDF 仅 default 编译（foliage 键控兜底）', () => {
    const defaultShader = assemble(track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical);
    const leafSdf = leafSdfOf(defaultShader.fragmentShader);
    expect(leafSdf).toContain('float corS = corUv.x - 0.5;'); // 卡内横向空间坐标（族级契约）
    const headAlpha = headAlphaOf(defaultShader.fragmentShader);
    expect(headAlpha).toContain('float corHS = corHUv.x - 0.5;'); // 花卡 u = 卡内横向坐标（归一域零 s_c 锚）
    expect(headAlpha).toContain(`float corHRb = ${fmtT(COREOPSIS_HEAD_RB_NORM)};`); // 恒定归一头半径（RB_NORM 常量——零涌现换算）
    expect(defaultShader.fragmentShader).not.toContain('cross('); // 全域零横向重建（叶 SDF 零世界投影 + 花卡零方案 A）
    expect(defaultShader.vertexShader).not.toContain('vCardNrm'); // 零重建链（顶点零 vCardNrm 死 varying——恢复轮清除）
    const foliageShader = assemble(track(createCoreopsisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical);
    expect(foliageShader.fragmentShader).not.toContain('corFSpread'); // Site 链 absence（归一域架构不引入）
    expect(foliageShader.fragmentShader).not.toContain('corFSite');
    expect(foliageShader.fragmentShader).not.toContain('corHeadAlpha');
    expect(foliageShader.fragmentShader).not.toContain('corCaulineAlpha'); // 茎生叶 SDF 不进 foliage 程序（键控兜底）
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + **四路域路由**（v<3.0 披针-匙形叶 / [3,6) 茎生叶无柄线形 / [6,7) 葶管实心 / v≥7.0 花卡 SIMPLE）+ 实心守卫（域 + rand 双守卫 ×3；**无 abs 守卫位**——本资产全 rand 无符号〔花卡 rand = posHash raw 非 hosta s_c signed〕）+ vLeafRand 同名同值接线（深度片元只读 vUv + vLeafRand——零重建死 varying）+ 风动不进 depth + 零噪声库 + 守卫初值 1.0（T021.8 X4000 口径）', () => {
    const depth = track(createCoreopsisCanopyDepthMaterial());
    expect(depth.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(depth.alphaTest).toBe(0.5);
    expect(depth.defines).toEqual({ USE_UV: '' });
    const shader = assemble(depth, THREE.ShaderLib.depth);
    const frag = shader.fragmentShader;
    expect(frag).toContain('float corD = 1.0;'); // 守卫初值（X4000——未初始化读不误裁影几何）
    expect(frag).toContain('if (corUv.y < 3.0) {');
    expect(frag).toContain('} else if (corUv.y < 6.0) {');
    expect(frag).toContain('} else if (corUv.y < 7.0) {');
    expect(count(frag, 'step(0.0001, corRand)')).toBe(3); // 域 + rand 双守卫（fan 叶/茎生叶/花卡域——葶管组 aLeafRand 恒 0 实心守卫）
    expect(frag).not.toContain('abs(corRand)'); // 无 abs 守卫位（rand 无符号——posHash raw）
    expect(frag).not.toContain('corFSpread'); // 归一域零重建链（与表面同判——零 Site 函数；Color/Depth 裁切语义一致由同名同参 SDF 单源保证）
    expect(frag).not.toContain('facVnoise'); // 深度零噪声库
    expect(shader.vertexShader).toContain('vLeafRand = aLeafRand;'); // 唯一 varying 接线（SDF 逐卡 hash + 实心守卫双职）
    expect(shader.vertexShader).not.toContain('vTreePos'); // 零重建死 varying（恢复轮清除）
    expect(shader.vertexShader).not.toContain('vCardNrm');
    expect(shader.vertexShader).not.toContain('corWindPhase'); // 风动不进 depth pass
  });

  it('单一来源：corLeafAlpha/corCaulineAlpha/corHeadAlpha 表面/深度函数全文逐字相等（叶/茎生叶**单一变体三档同体**——全缘 absence ⇒ 无 alpha 档差）+ SDF 跨两 preset 逐字恒同（叶色两卡同源）+ 花卡 alpha High ≠ SIMPLE（Mid = Low = 深度三档）', () => {
    const highDefault = assemble(track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const highFoliage = assemble(track(createCoreopsisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    const midDefault = assemble(track(createCoreopsisCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    const lowDefault = assemble(track(createCoreopsisCanopyMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(leafSdfOf(highFoliage)).toBe(leafSdfOf(highDefault)); // 跨 preset 恒同
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createCoreopsisCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(leafSdfOf(frag)).toBe(leafSdfOf(highDefault)); // 单变体三档同体（档差全在色层）
      expect(count(frag, 'float corLeafAlpha(')).toBe(1); // 唯一定义
    }
    expect(caulineSdfOf(highDefault)).toBeTruthy(); // 茎生叶 SDF 在位（default）
    expect(leafSdfOf(highDefault)).not.toBe(headAlphaOf(highDefault)); // 叶/花分立
    expect(headAlphaOf(highDefault)).not.toBe(headAlphaOf(midDefault)); // High 全形 ≠ SIMPLE
    expect(headAlphaOf(midDefault)).toBe(headAlphaOf(lowDefault)); // Mid = Low = SIMPLE
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createCoreopsisCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(leafSdfOf(depthFrag)).toBe(leafSdfOf(highDefault)); // 深度档内同步（单一变体）
      expect(caulineSdfOf(depthFrag)).toBe(caulineSdfOf(highDefault)); // 茎生叶 SDF 深度同步
      expect(headAlphaOf(depthFrag)).toBe(headAlphaOf(midDefault)); // 深度恒 SIMPLE 三档同体
    }
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；透射三域值域（域分档 v 路由）：花卡域 **0.23 舌片薄平中透**（briefing 0.20-0.26 候选带中值——hyl 花瓣 0.16 与 zeph 叶 0.26 之间的舌片薄组织带；**盘心实心低透 0.10**〔corHDiscT 盘域调制〕∥ **蕾态绿苞实心低透 0.10**〔corBudOn 调制〕——双调制 mix 链）/ 叶域〔fan+茎生同叶组织〕**0.26 草叶中透**（briefing 0.24-0.28 候选带中值——zeph 0.26 同值带）；茎管 0.12 归 scape 材质；暖金/中绿透光色；foliage 叶域 only；Low 去透光', () => {
    const highDefault = assemble(track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(count(highDefault, '#if NUM_DIR_LIGHTS > 0')).toBe(1);
    expect(highDefault).toContain('mix(mix(0.23, 0.10, corHDiscT), 0.10, corBudOn)'); // 花卡域双调制透射（舌片 0.23 / 盘心·蕾态实心 0.10）
    expect(highDefault).toContain('corTransVar * corCardAlpha * 0.26;'); // 叶域 0.26 草叶中透
    expect(highDefault).toContain('vec3(1.00, 0.90, 0.44)'); // 暖金透光色（舌片逆光）
    expect(highDefault).toContain('vec3(0.62, 0.88, 0.30)'); // 中绿透光色（叶域）
    const scapeFrag = assemble(track(createCoreopsisScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scapeFrag).toContain('corTransVar * 0.12;'); // 茎管 0.12 低透（scape 材质独立注入第三例）
    const foliage = assemble(track(createCoreopsisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).toContain('corTransVar * corCardAlpha * 0.26;');
    expect(foliage).not.toContain('0.23'); // foliage 零花卡域透射
    for (const level of ['high', 'mid'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createCoreopsisCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).toContain('#if NUM_DIR_LIGHTS > 0');
      }
      expect(assemble(track(createCoreopsisScapeMaterial(level)), THREE.ShaderLib.physical).fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    }
    for (const preset of [undefined, 'foliage'] as const) {
      const lowFrag = assemble(track(createCoreopsisCanopyMaterial('low', preset)), THREE.ShaderLib.physical).fragmentShader;
      expect(lowFrag).not.toContain('#if NUM_DIR_LIGHTS > 0'); // Low 去透光
    }
    expect(assemble(track(createCoreopsisScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader).not.toContain('#if NUM_DIR_LIGHTS > 0');
  });
});

// ── 披针-匙形长柄叶 SDF——柄叶两段 + 基部楔形 + 顶端两可域 ───────────────────────

describe('披针-匙形长柄叶 SDF——族内谱空档填补第八位（柄叶两段 + 峰前位 + 基部楔形 + 顶端钝圆-渐尖两可域 + 全缘 absence）', () => {
  it('结构字面量：**柄叶配比单源折算**（ratio 0.45-0.90 ← COREOPSIS_FAN_LEAF_PARAMS 字面注入 → pf = ratio/(1+ratio) ∈ [0.310, 0.474]——**3a coreopsisPetioleRatioOf 同式单源镜像**〔hosta hostaPetioleRatioOf 同构；柄短于叶片的反向带 vs hosta 1.2-1.7 柄长端〕）+ 柄半宽 0.030-0.048 + 基部微喇叭 ×1.35 + **柄段带限**（corPetoBand 带门外恒负——柄条不贯通叶片段）+ 叶片半宽 0.42-0.47（真比例满幅——真叶片宽 8-18mm 直配卡宽）+ **峰前位 pk 0.30-0.40**（宽端下 1/3——FOC ovate-lanceolate + S4 双问）+ **基宽比 0.24-0.40**（基部楔形 cuneate——vs hosta 心形基内凹的正曲率差分）+ 端带 0.16-0.26 + **两可域个体门**（obtuseOn ~50% 对半 + 指数 1.45-1.95 ∥ 0.55-0.85）+ 坡宽 0.022 + 逐卡 hash（corH1 域）', () => {
    const frag = assemble(track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = leafSdfOf(frag);
    expect(sdf).toContain('corH1 = fract(corR * 8.17);');
    expect(sdf).toContain(`corPetoRatio = ${fmtT(COREOPSIS_FAN_LEAF_PARAMS.petioleRatioMin)} + ${fmtT(COREOPSIS_FAN_LEAF_PARAMS.petioleRatioSpan)} * corR;`); // 柄叶配比 rand 直读（profile 字面注入——3a coreopsisPetioleRatioOf 同式单源镜像）
    expect(sdf).toContain('corPf = corPetoRatio / (1.0 + corPetoRatio);');
    expect(sdf).toContain('corPetoW = 0.030 + 0.018 * fract(corH1 * 4.13);');
    expect(sdf).toContain('corPetoFlare = corPetoW * (1.0 + 0.35 * (1.0 - smoothstep(0.0, 0.08, corLvN)));');
    expect(sdf).toContain('corPetoBand = 1.0 - smoothstep(corPf - 0.02, corPf + 0.02, corLvN);'); // 柄段带限
    expect(sdf).toContain('corPetoEdge = mix(-0.06, corPetoFlare - abs(corS), corPetoBand);');
    expect(sdf).toContain('corHwm = 0.42 + 0.05 * fract(corH1 * 6.17);');
    expect(sdf).toContain('corPk = 0.30 + 0.10 * fract(corH1 * 3.37);'); // 披针峰前位（宽端下 1/3）
    expect(sdf).toContain('corBwf = 0.24 + 0.16 * fract(corH1 * 6.53);'); // 基部楔形（cuneate 渐狭）
    expect(sdf).toContain('corAc = 0.16 + 0.10 * fract(corH1 * 8.37);');
    expect(sdf).toContain('corObtuseOn = step(0.5, fract(corH1 * 9.31));'); // 顶端两可域个体门
    expect(sdf).toContain('corAp = mix(1.45 + 0.50 * fract(corH1 * 5.29), 0.55 + 0.30 * fract(corH1 * 7.41), corObtuseOn);');
    expect(sdf).toContain('corWidth = corHwm * min(corLow, corUp);'); // 披针包络（双侧拼接）
    expect(sdf).toContain('max(corPetoEdge, corWidth - abs(corS));'); // 柄叶联合（柄条上延贯通叶基中央）
    expect(sdf).toContain('/ 0.022 + 0.5'); // 坡宽 0.022（窄幅中卡 AA 口径）
    // 柄叶配比组对账：profile 值直读（0.45 + 0.45——柄比近等主档）
    expect(COREOPSIS_FAN_LEAF_PARAMS.petioleRatioMin).toBe(0.45);
    expect(COREOPSIS_FAN_LEAF_PARAMS.petioleRatioSpan).toBe(0.45);
    expect(COREOPSIS_FAN_LEAF_PARAMS.caulineLeafScale).toBeCloseTo(0.4, 10); // 茎生叶 0.40 缩小档（3a 卡幅消费）
  });

  it('**三 absence 锁**：全缘（alpha 零缘载波——SDF 内零 corSerr/corUndu/corWave 结构位 + 族齿/缘载波频率全列不进）+ 零脉载波（志书面缺位——零 corVein/corMid 域）+ 两面近同色（全 canopy 域零 gl_FrontFacing——hyl 同判：无背面色直句）', () => {
    const frag = assemble(track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = leafSdfOf(frag);
    expect(sdf).not.toContain('corSerr'); // 全缘 absence
    expect(sdf).not.toContain('corUndu');
    expect(sdf).not.toContain('corWave');
    expect(sdf).not.toContain('corVein'); // 零脉载波 absence
    expect(sdf).not.toContain('corMid');
    for (const carrier of ['34.56', '53.41', '81.68', '45.87', '42.73', '68.49', '65.97', '50.27']) {
      expect(frag).not.toContain(carrier); // 族齿载波不串种
    }
    expect(count(frag, 'gl_FrontFacing')).toBe(0); // 两面近同色 absence（全 canopy 域零正背面语义）
  });

  it('**JS 镜像形位**：**峰前位**（最宽带首达 bv ∈ [0.22, 0.36] + argmax ∈ [0.26, 0.44]——披针宽端下 1/3）+ **基部楔形**（基端宽/最宽 = bwf ∈ [0.239, 0.401]——cuneate 正曲率渐狭）+ **顶端两可域分类**（钝圆类 tip ≥ 0.14 / 渐尖类 tip ≤ 0.10——两类均出现〔~50% 对半 population〕）+ **柄段带限**（带门上 < 0.01 / 下 > 0.99——柄条不贯通叶片段）+ pf ∈ [0.309, 0.475]（柄叶配比单源折算域）+ ±s 严格镜像 + 逐卡变奏（不同 hash 布局差 > 2%）+ 卡窗覆盖带 + 中域通贯 + 全域值有限', () => {
    let filled = 0;
    let total = 0;
    let firstReachMin = 1;
    let firstReachMax = 0;
    let argmaxMin = 1;
    let argmaxMax = 0;
    let baseRatioMin = 9;
    let baseRatioMax = 0;
    let pfMin = 1;
    let pfMax = 0;
    let bandAboveOk = 0;
    let bandBelowOk = 0;
    let obtuseCount = 0;
    let acuminateCount = 0;
    let n = 0;
    for (let i = 0; i < 200; i++) {
      const r = fract(Math.sin(i * 12.9898) * 43758.5453);
      n++;
      pfMin = Math.min(pfMin, coreopsisLeafAlphaJS(r, 0.5, 0.001).pf);
      pfMax = Math.max(pfMax, coreopsisLeafAlphaJS(r, 0.5, 0.001).pf);
      // 覆盖带
      for (let m = 0; m <= 60; m++) {
        for (let j = 0; j <= 20; j++) {
          const u = j / 20;
          const v = (m / 60) * 2.97;
          total++;
          if (coreopsisLeafAlphaJS(r, u, v).a > 0.5) filled++;
        }
      }
      // 峰前位 / argmax / 基部楔形 / 顶端两可域（叶片段局部 bv 扫描）
      const L0 = coreopsisLeafAlphaJS(r, 0.5, 0.001);
      baseRatioMin = Math.min(baseRatioMin, L0.width / L0.hwm);
      baseRatioMax = Math.max(baseRatioMax, L0.width / L0.hwm);
      let firstReach = 1;
      let best = 0;
      let arg = 0;
      for (let m = 0; m <= 200; m++) {
        const bv = m / 200;
        const L = coreopsisLeafAlphaJS(r, 0.5, (L0.pf + bv * (1 - L0.pf)) * 2.97);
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
      // 顶端两可域分类（bv 0.97 处宽/峰宽）
      const tip = coreopsisLeafAlphaJS(r, 0.5, (L0.pf + 0.97 * (1 - L0.pf)) * 2.97);
      const tipRatio = tip.width / L0.hwm;
      if (L0.obtuseOn === 1) {
        expect(tipRatio, '钝圆类 tip ≥ 0.14').toBeGreaterThanOrEqual(0.14);
        obtuseCount++;
      } else {
        expect(tipRatio, '渐尖类 tip ≤ 0.10').toBeLessThanOrEqual(0.10);
        acuminateCount++;
      }
      // 柄段带限
      if (coreopsisLeafAlphaJS(r, 0.5, (L0.pf + 0.05) * 2.97).petoBand < 0.01) bandAboveOk++;
      if (coreopsisLeafAlphaJS(r, 0.5, (L0.pf - 0.05) * 2.97).petoBand > 0.99) bandBelowOk++;
    }
    const coverage = filled / total;
    expect(coverage).toBeGreaterThan(0.42); // 柄 + 叶片两段覆盖下限（探针实测 0.498——真比例满幅宽带叶）
    expect(coverage).toBeLessThan(0.58); // 上限
    expect(firstReachMin).toBeGreaterThan(0.22); // 披针峰前带（探针实测 ≤ 0.37——0.99 峰宽首达远前于中位）
    expect(firstReachMax).toBeLessThan(0.38);
    expect(argmaxMin).toBeGreaterThan(0.26);
    expect(argmaxMax).toBeLessThan(0.44); // 最宽处下 1/3 域（宽端下）
    expect(baseRatioMin).toBeGreaterThan(0.239); // 基部楔形域 [0.24, 0.40]
    expect(baseRatioMax).toBeLessThan(0.401);
    expect(pfMin).toBeGreaterThan(0.309); // 柄叶配比折算域 [0.310, 0.474]
    expect(pfMax).toBeLessThan(0.475);
    expect(obtuseCount).toBeGreaterThan(n * 0.3); // 两可域两类均出现（~50% 对半 population 带）
    expect(acuminateCount).toBeGreaterThan(n * 0.3);
    expect(bandAboveOk).toBe(n); // 柄段带限上界（柄条不贯通叶片段）
    expect(bandBelowOk).toBe(n);
    // ±s 严格镜像（|s| 折算——披针对称零差）
    for (let i = 0; i < 500; i++) {
      const r = fract(Math.sin(i * 78.233) * 43758.5453);
      const u = fract(Math.sin(i * 12.9898) * 43758.5453);
      const v = fract(Math.sin(i * 39.425) * 43758.5453) * 2.97;
      expect(coreopsisLeafAlphaJS(r, u, v).a).toBeCloseTo(coreopsisLeafAlphaJS(r, 1 - u, v).a, 12);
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
        diffSum += Math.abs(coreopsisLeafAlphaJS(rA, u, v).a - coreopsisLeafAlphaJS(rB, u, v).a);
        diffN++;
      }
    }
    expect(diffSum / diffN).toBeGreaterThan(0.02);
    // 中域通贯（s=0 叶片段中段在——中脉域）
    for (const bvProbe of [0.4, 0.6, 0.8]) {
      const L0 = coreopsisLeafAlphaJS(0.5, 0.5, 0.001);
      expect(coreopsisLeafAlphaJS(0.5, 0.5, (L0.pf + bvProbe * (1 - L0.pf)) * 2.97).a).toBeGreaterThan(0.5);
    }
    // 全 v 域（含安全带）值有限
    for (let m = 0; m <= 100; m++) {
      const L = coreopsisLeafAlphaJS(0.37, 0.5, (m / 100) * 9.95);
      expect(Number.isFinite(L.a)).toBe(true);
      expect(L.a).toBeGreaterThanOrEqual(0);
      expect(L.a).toBeLessThanOrEqual(1);
    }
  }, 20000);
});

// ── 茎生叶卡配方（无柄线形缩小版）─────────────────────────────────────────────

describe('茎生叶卡配方——无柄线形缩小版（FRPS「茎上部叶少数，无柄，线形或线状披针形」——sessile 直配零柄段域；caulineLeafScale 0.40 缩小档归 3a 卡幅）', () => {
  it('统一线形包络（**窄幅 hw 0.36-0.42**——线形-线状披针 + **峰位中前 0.34-0.48**——线形近等宽弱峰 + **宽基带 0.55-0.75** 无柄抱茎连续〔vs fan 叶楔形基 0.24-0.40 的反向〕+ 端形两可域 population 共享〔种级无独立直句记档〕）+ **零柄段域**（SDF 零 corPeto 结构位——sessile 直配）+ 叶绿基色同源 leaf 锚 + 变奏 + shade 三档同体；**foliage 零茎生叶面**', () => {
    const frag = assemble(track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = caulineSdfOf(frag);
    expect(sdf).toContain('corHwm = 0.36 + 0.06 * fract(corH1 * 4.13);'); // 线形窄幅
    expect(sdf).toContain('corPk = 0.34 + 0.14 * fract(corH1 * 3.37);'); // 峰位中前（线形近等宽）
    expect(sdf).toContain('corBwf = 0.55 + 0.20 * fract(corH1 * 6.53);'); // 宽基带（无柄抱茎连续）
    expect(sdf).toContain('corObtuseOn = step(0.5, fract(corH1 * 9.31));'); // 两可域 population 共享门
    expect(sdf).not.toContain('corPeto'); // 零柄段域（sessile 直配——vs fan 叶柄叶两段）
    expect(sdf).toContain('/ 0.022 + 0.5');
    for (const level of ['high', 'mid', 'low'] as const) {
      const levelFrag = assemble(track(createCoreopsisCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(levelFrag).toContain(`diffuseColor.rgb = ${v3T(COREOPSIS_LEAF_CARD_COLOR)};`); // 叶绿基色（default 三档——同 leaf 锚同组织色）
      expect(levelFrag).toContain('0.80 + 0.20 * corCShade'); // 茎生叶 shade 带（与 fan 叶 0.78/0.22 分置）
    }
    const foliage = assemble(track(createCoreopsisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).not.toContain('corCaulineAlpha'); // foliage 零茎生叶卡面（键控兜底）
    // JS 镜像：sessile 中域通贯（s=0 全高在——无柄零断带）
    const caulineJS = (r: number, u: number, v: number): number => {
      const s = u - 0.5;
      const lvN = clamp((v - 3.0) * SCAPE_CARD_INV_SPAN_GLSL, 0, 1);
      const h1 = fract(r * 8.53);
      const hwm = 0.36 + 0.06 * fract(h1 * 4.13);
      const pk = 0.34 + 0.14 * fract(h1 * 3.37);
      const bwf = 0.55 + 0.20 * fract(h1 * 6.53);
      const ac = 0.14 + 0.08 * fract(h1 * 8.37);
      const obtuseOn = step(0.5, fract(h1 * 9.31));
      const ap = mix(1.45 + 0.50 * fract(h1 * 5.29), 0.55 + 0.30 * fract(h1 * 7.41), obtuseOn);
      const low = bwf + (1 - bwf) * smoothstepJS(0, pk, lvN);
      const taper = clamp((1 - lvN) / ac, 0, 1);
      const width = hwm * Math.min(low, Math.pow(taper, ap));
      return clamp((width - Math.abs(s)) / 0.022 + 0.5, 0, 1);
    };
    for (const lv of [0.1, 0.3, 0.5, 0.7, 0.9]) {
      expect(caulineJS(0.42, 0.5, 3.0 + lv * 2.95)).toBeGreaterThan(0.5); // 中域通贯（sessile 全高无断带）
    }
  });
});

// ── 头状双域花卡 SDF——第十七式 ────────────────────────────────────────────────

describe('头状双域花卡 SDF——第十七式「头状双域卡」（cos8θ 八瓣场 z⁸ 链 + cuneate 宽差 + 端部缺刻 + 盘心点阵 + 总苞环 + 蕾-开门）', () => {
  it('结构字面量：**cos8θ 八瓣场 z⁸ = ((z²)²)² 三重平方链**（整数瓣场第四消费者——iris Re(z³)→zeph cos6θ→hyl cos5θ 后 cos8θ 首例；rayCount 8 organ 单源 + |z|⁸ = (r²)⁴ 显式界）+ **恒定归一头半径 RB_NORM = 0.5/1.3**（3a ×1.3 卡宽单源派生——花径域 [0.04, 0.06] organ 涌现由几何卡宽承载，SDF 零涌现位）+ **盘心 discRatio 0.26** + **总苞环 0.18 × 0.5 投影折减 + 8 齿错列 π/8**（0.70711(cos8θ − sin8θ)）+ **cuneate pow 宽差**（rayCuneateStrength 0.55 organ 单源指数——外宽于内 vs hem 反向端差分）+ **端部缺刻 0.60 × 0.15**（顶端齿裂近帧识别点）+ **盘心点阵 6 环 × 8 点**（discDotCount/rayCount 单源派生环数 + 逐环 hash 相位散布 + 奇偶 π/8 交错——色层位）+ 坡宽 0.03 朵缘级', () => {
    const frag = assemble(track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const alpha = headAlphaOf(frag);
    expect(alpha).toContain('vec2 corFZ2 = vec2(corFZ.x * corFZ.x - corFZ.y * corFZ.y, 2.0 * corFZ.x * corFZ.y);'); // z²
    expect(alpha).toContain('vec2 corFZ4 = vec2(corFZ2.x * corFZ2.x - corFZ2.y * corFZ2.y, 2.0 * corFZ2.x * corFZ2.y);'); // z⁴ = (z²)²
    expect(alpha).toContain('vec2 corFZ8 = vec2(corFZ4.x * corFZ4.x - corFZ4.y * corFZ4.y, 2.0 * corFZ4.x * corFZ4.y);'); // z⁸ = (z⁴)²——正确链终点
    expect(alpha).toContain('float corFR8 = pow(corFR2, 4.0);'); // |z|⁸ = (r²)⁴ 显式界
    expect(alpha).toContain('float corHS = corHUv.x - 0.5;'); // 卡内横向坐标（归一域零 s_c 锚——3a emitCardSpatial uPhase=false）
    expect(alpha).toContain(`float corHRb = ${fmtT(COREOPSIS_HEAD_RB_NORM)};`); // 恒定归一头半径（3a ×1.3 卡宽单源派生——花径涌现由几何卡宽承载）
    expect(alpha).toContain('float corH1 = fract(corR * 6.89);'); // 逐卡 hash = aLeafRand raw posHash（蕾-开门共源——misc 穗面卡同判）
    expect(alpha).toContain(`corHRd = corHRb * ${fmtT(COREOPSIS_DISC_RATIO)};`); // 盘心占比
    expect(alpha).toContain('corHRingO = corHRd + corHRb * 0.09;'); // 总苞环外沿（0.18 × 0.5 投影折减）
    expect(alpha).toContain('corHPw = corHWm * pow(corHRad, 0.55);'); // cuneate pow 宽差（organ 0.55 指数）
    expect(alpha).toContain('corHNotch = 0.6 * 0.15 * smoothstep(0.86, 0.98, corHRad) * (1.0 - smoothstep(0.0, 0.30, corFA));'); // 端部缺刻（organ 0.60）
    expect(alpha).toContain('clamp((corFC8 - corFS8) * 0.70711, -1.0, 1.0)'); // 8 齿错列 π/8
    expect(alpha).toContain(`floor(corHRn * ${fmtT(COREOPSIS_HEAD_PARAMS.discDotCount / COREOPSIS_HEAD_PARAMS.rayCount)})`); // 点阵环数（discDotCount/rayCount = 6 单源派生）
    expect(alpha).toContain('corHDotPhase = corHEv * 0.3927 + corHDotJit;'); // 奇偶 π/8 交错 + 逐环 hash 散布
    expect(alpha).toContain('corHDot = corHDotR * smoothstep(0.60, 0.85, corHDotP);'); // 点阵（色层位）
    expect(alpha).toContain('/ 0.03 + 0.5'); // 坡宽 0.03（朵缘级）
    expect(alpha).not.toContain('corRand'); // SDF 零 rand 输入（蕾-开 = 色层路由——几何恒等）
    // organ 单源对账
    expect(COREOPSIS_HEAD_PARAMS.rayCount).toBe(8); // 八瓣场硬数值锚（三重源 + S2 双问）
    expect(COREOPSIS_HEAD_PARAMS.discDotCount / COREOPSIS_HEAD_PARAMS.rayCount).toBeCloseTo(6, 10);
    expect(COREOPSIS_HEAD_PARAMS.phyllaryRingCount).toBe(8); // 总苞 8 片 2 层（FOC 属级）
  });

  it('**JS 镜像形位**：**z⁸ 链正确性**（镜像 c8 ≡ cos(8θ) 解析——免 atan 链的代数恒等）+ **八瓣计数**（0.8 Rb 圆周扫描覆盖弧 = 8——舌轮一轮 8 枚）+ **cuneate 外宽于内**（同卡瓣半宽 pw(0.75) > pw(0.30) × 1.4——pow 宽差 vs hem 内宽外窄反向端）+ **端部缺刻楔缺**（瓣轴 0.97 Rb 不覆盖 / 瓣侧翼 0.97 Rb 覆盖——顶端齿裂 V 缺读向）+ **恒定 Rb 与物理换算恒等**（rb ≡ RB_NORM 0.38462 全头零涌现位 + 头径物理恒等式 2·rb·cardWidthOf(dia) ≡ dia ⊂ [0.04, 0.06] organ 域 + 盘径 = discRatio·dia ⊂ [10.4, 15.6]mm ⊂ 志书 10-16 主档）+ **总苞环带**（瓣间中点环带半径覆盖 / 0.55 Rb 瓣间透空——绿环背衬 + 瓣隙可见）+ **盘心点阵**（盘内点覆盖率 ∈ [0.15, 0.55]——统计纹理密度）+ 卡窗覆盖带 + 全窗值有限', () => {
    // z⁸ 链正确性（代数恒等——镜像 c8 vs 解析 cos(8·atan2)）
    for (let i = 0; i < 300; i++) {
      const rI = fract(Math.sin(i * 91.7) * 43758.5453);
      const th = fract(Math.sin(i * 12.9898) * 43758.5453) * 6.28318;
      const rr = 0.05 + fract(Math.sin(i * 39.425) * 43758.5453) * 0.42;
      const H = headAt(rI, rr * Math.cos(th), rr * Math.sin(th));
      const zTh = Math.atan2(H.tv, H.s); // 镜像实际 z 坐标解析角（headAt v 域往返含 fmt 五位截断常量偏移 ~5.5e-6——GLSL 同源固有，恒等式按实际 z 复算）
      expect(Math.abs(H.c8 - Math.cos(8 * zTh))).toBeLessThan(1e-9); // z⁸ 链 ≡ cos8θ（代数恒等）
      expect(Math.abs(H.s8 - Math.sin(8 * zTh))).toBeLessThan(1e-9);
    }
    // 八瓣计数 + cuneate + 缺刻 + 环带 + 透空（逐头）
    let arcs8 = 0;
    let cuneateOk = 0;
    let notchAxisOpen = 0;
    let notchFlankCovered = 0;
    let ringCovered = 0;
    let gapOpen = 0;
    let dotAreaSum = 0;
    let dotAreaN = 0;
    let n = 0;
    for (let i = 0; i < 120; i++) {
      const rI = fract(Math.sin(i * 91.7) * 43758.5453);
      const H0 = headAt(rI, 0, 0);
      n++;
      expect(H0.rb).toBe(HEAD_RB_NORM_GLSL); // 恒定归一头半径（逐头零涌现位——花径涌现由几何卡宽承载）
      // 八瓣计数（0.8 Rb 圆周覆盖弧——环形采样去重首尾）
      let arcs = 0;
      let prev = headAt(rI, 0.8 * H0.rb, 0).alpha > 0.5; // j=0 起点预置（环形去重——首尾同点不双计）
      for (let j = 1; j <= 720; j++) {
        const th = (j / 720) * 6.28318;
        const covered = headAt(rI, 0.8 * H0.rb * Math.cos(th), 0.8 * H0.rb * Math.sin(th)).alpha > 0.5;
        if (covered && !prev) arcs++;
        prev = covered;
      }
      expect(arcs).toBe(8); // 舌轮一轮 8 枚（hard）
      arcs8 += arcs === 8 ? 1 : 0;
      // cuneate 外宽于内（同卡瓣半宽 pow 宽差）
      const pwIn = headAt(rI, H0.ringO + 0.30 * (H0.rb - H0.ringO), 0).pw;
      const pwOut = headAt(rI, H0.ringO + 0.75 * (H0.rb - H0.ringO), 0).pw;
      if (pwOut > pwIn * 1.4) cuneateOk++;
      // 端部缺刻楔缺（瓣轴 0.97 Rb 不覆盖 / 侧翼 a≈0.45 覆盖）
      if (headAt(rI, 0.97 * H0.rb, 0).alpha < 0.5) notchAxisOpen++;
      const flankTh = 0.45 * 0.3927; // a 域 0.45 → 弧度（半周期 22.5°）
      if (headAt(rI, 0.97 * H0.rb * Math.cos(flankTh), 0.97 * H0.rb * Math.sin(flankTh)).alpha > 0.5) notchFlankCovered++;
      // 总苞环带（瓣间中点 θ=π/8 处环带半径覆盖）+ 瓣间透空（0.55 Rb）
      if (headAt(rI, 0.9 * H0.ringOut * Math.cos(Math.PI / 8), 0.9 * H0.ringOut * Math.sin(Math.PI / 8)).alpha > 0.5) ringCovered++;
      if (headAt(rI, 0.55 * H0.rb * Math.cos(Math.PI / 8), 0.55 * H0.rb * Math.sin(Math.PI / 8)).alpha < 0.5) gapOpen++;
      // 盘心点阵覆盖（盘内统计）
      for (let j = 0; j < 40; j++) {
        const th = fract(Math.sin((i * 40 + j) * 12.9898) * 43758.5453) * 6.28318;
        const rq = Math.sqrt(fract(Math.sin((i * 40 + j) * 39.425) * 43758.5453)) * H0.rd * 0.98;
        dotAreaSum += headAt(rI, rq * Math.cos(th), rq * Math.sin(th)).dot;
        dotAreaN++;
      }
    }
    expect(arcs8).toBe(n); // 八瓣全头通过
    expect(cuneateOk).toBe(n); // cuneate 外宽于内全头通过
    expect(notchAxisOpen).toBe(n); // 缺刻楔缺（瓣轴近尖端开）
    expect(notchFlankCovered).toBe(n); // 侧翼覆盖（V 缺读向）
    expect(ringCovered).toBe(n); // 总苞环带覆盖
    expect(gapOpen).toBe(n); // 瓣间透空（瓣隙可见）
    // 头径物理恒等式（几何卡宽承载涌现——2·rb·cardWidthOf(dia) ≡ dia ⊂ organ 域 [0.04, 0.06]）+ 盘径 = discRatio·dia ⊂ [10.4, 15.6]mm（志书 10-16 主档）
    for (const dia of [0.04, 0.05, 0.06]) {
      expect(2 * COREOPSIS_HEAD_RB_NORM * coreopsisHeadCardWidthOf(dia)).toBeCloseTo(dia, 12); // 头径恒等
      expect(2 * COREOPSIS_HEAD_RB_NORM * COREOPSIS_DISC_RATIO * coreopsisHeadCardWidthOf(dia)).toBeCloseTo(COREOPSIS_DISC_RATIO * dia, 12); // 盘径恒等
    }
    expect(COREOPSIS_DISC_RATIO * 0.04).toBeGreaterThan(0.0103); // 盘径域端 ⊂ [10.4, 15.6]mm
    expect(COREOPSIS_DISC_RATIO * 0.06).toBeLessThan(0.0157);
    const dotArea = dotAreaSum / dotAreaN;
    expect(dotArea).toBeGreaterThan(0.15); // 点阵统计密度带
    expect(dotArea).toBeLessThan(0.55);
    // 卡窗覆盖带（u ∈ [0,1] × v ∈ [7.0, 9.95] 逐卡 hash r 全窗探针）+ 全窗有限
    let covered = 0;
    let total = 0;
    for (let i = 0; i < 120; i++) {
      const rI = fract(Math.sin(i * 12.9898) * 43758.5453);
      for (let j = 0; j < 30; j++) {
        for (let k = 0; k < 30; k++) {
          const u = j / 29;
          const v = 7.0 + (2.95 * k) / 29;
          const H = coreopsisHeadCoreJS(rI, u, v);
          total++;
          expect(Number.isFinite(H.alpha)).toBe(true);
          if (H.alpha >= 0.5) covered++;
        }
      }
    }
    const coverage = covered / total;
    expect(coverage).toBeGreaterThan(0.14); // 卡窗覆盖带（面视径向大卡）
    expect(coverage).toBeLessThan(0.32);
  }, 20000);

  it('花卡域 SIMPLE 降档（Mid/Low：**8 瓣粗轮剪影** z⁸ 链保留 + 谷底 kf 0.34-0.42 粗瓣形 pow 0.80——缺刻/点阵/环齿随档去〔影 pass 不吃点阵账族判例〕+ 盘域 coarse 保留 + 双谱位统计保留）+ 深度三档同体取用', () => {
    const midFrag = assemble(track(createCoreopsisCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    const simple = headAlphaOf(midFrag);
    expect(simple).toContain('corFKf = 0.34 + 0.08 * fract(corH1 * 8.53);'); // 粗轮谷底
    expect(simple).toContain('pow(corFPet, 0.80)'); // 粗瓣形
    expect(simple).not.toContain('corHNotch'); // 缺刻随档去
    expect(simple).not.toContain('corHDotPhase'); // 点阵随档去
    expect(simple).not.toContain('corHRingOut'); // 环齿随档去
    expect(simple).toContain('corHVar = clamp(0.35'); // 双谱位统计保留
    expect(simple).toContain('/ 0.05 + 0.5'); // 坡宽 0.05（远读软）
    const highFrag = assemble(track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(headAlphaOf(highFrag)).toContain('corHNotch'); // High 全形在位
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createCoreopsisCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(headAlphaOf(depthFrag)).toBe(simple); // 深度恒 SIMPLE 三档同体
    }
    // Mid/Low 花色 SIMPLE：金黄远读主承载 + 盘心深端 + 蕾-开统计（与 High 双谱底同锚）
    expect(midFrag).toContain(`mix(${v3T(COREOPSIS_FLOWER_GOLD_COLOR)} * (0.90 + 0.14 * corHVar), ${v3T(COREOPSIS_DISC_BRONZE_COLOR)}, corHDisc)`);
  });

  it('**蕾-开 posHash 阈值门**（hyl hyBudOn 同式逐字承接）：step(vLeafRand, budFraction 0.25 organ 单源) raw 直读 + 人口统计 ≈ 25%（S1 多时相并存读向工程档）+ **色层路由非几何二态**（SDF 零 rand 输入——卡形恒开态，蕾态 = budGreen 主导色读向〔绿苞球远读色读向非几何球〕）+ 三档同体（Mid/Low 统计保留）+ SIMPLE 同门', () => {
    const highFrag = assemble(track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain(`corBudOn = step(vLeafRand, ${fmtT(COREOPSIS_BUD_FRACTION)});`); // raw 直读（budFraction organ 单源——hyl 同式）
    expect(COREOPSIS_BUD_FRACTION).toBe(COREOPSIS_HEAD_PARAMS.budFraction); // 导出常量 ↔ organ 恒等
    expect(COREOPSIS_BUD_FRACTION).toBeCloseTo(0.25, 10);
    // 蕾态绿苞主导色层（High + SIMPLE 两版均在位）
    expect(highFrag).toContain(`mix(corHC, ${v3T(COREOPSIS_BUD_GREEN_COLOR)} * (0.92 + 0.16 * corHVar), corBudOn * 0.88)`);
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createCoreopsisCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain(`corBudOn = step(vLeafRand, ${fmtT(COREOPSIS_BUD_FRACTION)});`); // 三档同体
      expect(frag).toContain('corBudOn * 0.88'); // 蕾-开统计保留
    }
    // 色层路由非几何二态：SDF 零 rand 输入（头形与蕾-开无关——同式同形）
    expect(headAlphaOf(highFrag)).not.toContain('corRand');
    expect(headAlphaOf(highFrag)).not.toContain('vLeafRand');
    // 人口统计 ≈ 25%（raw rand < 0.25 ⇒ 蕾态——3a 蕾-开人口账同式对账）
    let budCount = 0;
    const N = 2000;
    for (let i = 0; i < N; i++) {
      const rand = fract(Math.sin(i * 12.9898) * 43758.5453);
      if (step(rand, COREOPSIS_BUD_FRACTION) === 1) budCount++; // step(rand, 0.25)：0.25 ≥ rand ⇒ 蕾态
    }
    expect(budCount / N).toBeGreaterThan(0.22);
    expect(budCount / N).toBeLessThan(0.28);
    // foliage 零蕾-开门（花卡域分支不编译）
    const foliage = assemble(track(createCoreopsisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).not.toContain('corBudOn');
  });
});

// ── 色锚单源 ───────────────────────────────────────────────────────────────────

describe('色锚单源（冻结接口——COREOPSIS_PRESET_COLOR_ANCHORS **profile 单源** coreopsisShapeProfile〔7 键冻结表——材质侧五消费键 + crown 双键 3c 消费面〕；叶/葶/蕾/舌片/盘心五器官色）', () => {
  it('常量 ↔ ANCHORS 表双源恒等（DAG 契约锁——单侧改值即红）+ 冻结字面（叶第九绿 0x5c9e44 / 葶绿 0x4f8a3c / 蕾绿苞 0x6ebe52 / 舌片金黄 0xf5c211 / 盘心深金青铜 0xa8751c）+ 轴值断言（**净黄花轴双正信号窗**：flowerGold r−g = 51 ≥ 25 ∧ g−b = 177 ≥ 80 黄窗直配 + discBronze r−g = 51 ≥ 25 ∧ g−b = 89 ≥ 80 黄窗内深端 / leaf G−R = 66 中高饱和中绿 R−B = 24 微暖尾 / budGreen = leaf 提亮一档派生）', () => {
    expect(COREOPSIS_LEAF_CARD_COLOR).toBe(COREOPSIS_PRESET_COLOR_ANCHORS.leaf);
    expect(COREOPSIS_STEM_COLOR).toBe(COREOPSIS_PRESET_COLOR_ANCHORS.stem);
    expect(COREOPSIS_BUD_GREEN_COLOR).toBe(COREOPSIS_PRESET_COLOR_ANCHORS.budGreen);
    expect(COREOPSIS_FLOWER_GOLD_COLOR).toBe(COREOPSIS_PRESET_COLOR_ANCHORS.flowerGold);
    expect(COREOPSIS_DISC_BRONZE_COLOR).toBe(COREOPSIS_PRESET_COLOR_ANCHORS.discBronze);
    expect(COREOPSIS_LEAF_CARD_COLOR).toBe(0x5c9e44);
    expect(COREOPSIS_STEM_COLOR).toBe(0x4f8a3c);
    expect(COREOPSIS_BUD_GREEN_COLOR).toBe(0x6ebe52);
    expect(COREOPSIS_FLOWER_GOLD_COLOR).toBe(0xf5c211);
    expect(COREOPSIS_DISC_BRONZE_COLOR).toBe(0xa8751c);
    // 轴值断言（hex 域）
    const ch = (hex: number, shift: number) => (hex >> shift) & 0xff;
    // 净黄花轴双正窗（briefing 裁定 4——r−g ≥ 25 ∧ g−b ≥ 80）
    expect(ch(COREOPSIS_FLOWER_GOLD_COLOR, 16) - ch(COREOPSIS_FLOWER_GOLD_COLOR, 8)).toBe(51); // r−g = 51 ≥ 25
    expect(ch(COREOPSIS_FLOWER_GOLD_COLOR, 8) - ch(COREOPSIS_FLOWER_GOLD_COLOR, 0)).toBe(177); // g−b = 177 ≥ 80
    expect(ch(COREOPSIS_DISC_BRONZE_COLOR, 16) - ch(COREOPSIS_DISC_BRONZE_COLOR, 8)).toBe(51); // r−g = 51
    expect(ch(COREOPSIS_DISC_BRONZE_COLOR, 8) - ch(COREOPSIS_DISC_BRONZE_COLOR, 0)).toBe(89); // g−b = 89 ≥ 80（黄窗内深端）
    // 第九绿中绿均衡端
    expect(ch(COREOPSIS_LEAF_CARD_COLOR, 8) - ch(COREOPSIS_LEAF_CARD_COLOR, 16)).toBe(66); // G−R = 66 中高饱和
    expect(ch(COREOPSIS_LEAF_CARD_COLOR, 16) - ch(COREOPSIS_LEAF_CARD_COLOR, 0)).toBe(24); // R−B = +24 微暖尾
    // budGreen = leaf 提亮一档派生（hosta bract 同构）
    expect(ch(COREOPSIS_BUD_GREEN_COLOR, 16) + ch(COREOPSIS_BUD_GREEN_COLOR, 8) + ch(COREOPSIS_BUD_GREEN_COLOR, 0)).toBeGreaterThan(
      ch(COREOPSIS_LEAF_CARD_COLOR, 16) + ch(COREOPSIS_LEAF_CARD_COLOR, 8) + ch(COREOPSIS_LEAF_CARD_COLOR, 0),
    );
  });

  it('GLSL 线性字面 ↔ 锚逐位对应（**绝对赋值 ⊆ ANCHORS 表——禁手写十六进制**：fan/茎生叶基色 + 葶管基色 + 花域三锚全在位）+ **foliage 零花锚**（花卡/茎生叶分支不编译——测试锁）+ **crownBlossom/crownFoliage 零 GLSL 消费**（3c 冠色行消费面——材质/冠色分面纪律）+ 构造色（canopy default=金黄身份锚 / foliage=第九绿 / scape=葶绿）', () => {
    const highDefault = assemble(track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    for (const literal of [
      v3T(COREOPSIS_LEAF_CARD_COLOR),
      v3T(COREOPSIS_BUD_GREEN_COLOR),
      v3T(COREOPSIS_FLOWER_GOLD_COLOR),
      v3T(COREOPSIS_DISC_BRONZE_COLOR),
    ]) {
      expect(highDefault).toContain(literal);
    }
    // 基色绝对赋值 ⊆ ANCHORS（叶域逐位 = 锚字面）
    expect(highDefault).toContain(`diffuseColor.rgb = ${v3T(COREOPSIS_LEAF_CARD_COLOR)};`); // fan 叶
    const midFrag = assemble(track(createCoreopsisCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).toContain(v3T(COREOPSIS_FLOWER_GOLD_COLOR)); // Mid/Low SIMPLE 花色同锚
    // foliage 零花锚（花卡/茎生叶分支不编译——叶绿两卡同源）
    const foliage = assemble(track(createCoreopsisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    for (const absenceLiteral of [
      v3T(COREOPSIS_FLOWER_GOLD_COLOR),
      v3T(COREOPSIS_BUD_GREEN_COLOR),
      v3T(COREOPSIS_DISC_BRONZE_COLOR),
    ]) {
      expect(foliage).not.toContain(absenceLiteral);
    }
    expect(foliage).toContain(v3T(COREOPSIS_LEAF_CARD_COLOR));
    // 葶管材质 = 葶绿锚单色
    const scapeFrag = assemble(track(createCoreopsisScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scapeFrag).toContain(`diffuseColor.rgb = ${v3T(COREOPSIS_STEM_COLOR)};`);
    // crown 双键零 GLSL 消费（全部材质）
    for (const frag of [highDefault, foliage, scapeFrag]) {
      expect(frag).not.toContain(v3T(COREOPSIS_PRESET_COLOR_ANCHORS.crownBlossom));
      expect(frag).not.toContain(v3T(COREOPSIS_PRESET_COLOR_ANCHORS.crownFoliage));
    }
    // 构造色（记账位——GLSL 域内绝对赋值）
    expect(propsOf(track(createCoreopsisCanopyMaterial())).color).toBe(COREOPSIS_FLOWER_GOLD_COLOR);
    expect(propsOf(track(createCoreopsisCanopyMaterial('high', 'foliage'))).color).toBe(COREOPSIS_LEAF_CARD_COLOR);
    expect(propsOf(track(createCoreopsisScapeMaterial())).color).toBe(COREOPSIS_STEM_COLOR);
  });
});

// ── 葶管材质（皮语言组不设）────────────────────────────────────────────────────

describe('葶管材质——皮语言组不设的材质侧落位（器官账目判定：草本无皮；iris/hem/oph/hosta/zeph/hyl/misc 同判第七例）', () => {
  it('葶绿光滑单色（**"Smooth round green stems" NCS 直句背书** + FRPS 直立绿茎）+ **无枝龄门控 absence**（当季单轴无老化段）+ **节间纹理 absence**（细葶节远读不可辨——零节环零节间载波，测试锁）+ 零皮孔/沟脊/毛被 + 平滑微变 ±4%（High/Mid）+ 基部微暗 High only（0.05-0.23m 近丛带 ×0.90 低调弱档——0.55m 锚等比）+ Low 色调均值化零噪声采样 + roughness 0.52 光滑微泽（vs 叶 0.46 光泽差分位）', () => {
    const scape = track(createCoreopsisScapeMaterial());
    expect((scape as THREE.MeshStandardMaterial).roughness).toBe(0.52); // 光滑圆绿细茎微泽
    const highFrag = assemble(scape, THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('corTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(71.3, 55.9));'); // 平滑微变
    expect(highFrag).toContain('vec3 corStemMul = vec3(0.96 + 0.08 * corTone);'); // ±4%
    expect(highFrag).toContain('smoothstep(0.05, 0.23, vTreePos.y)'); // 基部微暗 High only（0.55m 锚等比）
    expect(highFrag).not.toMatch(/smoothstep\(\s*6\.\d+,\s*6\.\d+,\s*vUv\.y\)/); // 无枝龄门控（nerium 两段式 absence）
    expect(highFrag).not.toContain('corLeafAlpha'); // 零叶 SDF（葶管实心非卡）
    expect(highFrag).not.toContain('corLh');
    const midFrag = assemble(track(createCoreopsisScapeMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).not.toContain('smoothstep(0.05, 0.23'); // Mid 去基部微暗
    const lowFrag = assemble(track(createCoreopsisScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(lowFrag).not.toContain('corTone = facVnoise('); // Low 零噪声采样调用（色调均值化——库定义在但零调用位）
    expect(lowFrag).toContain('diffuseColor.rgb *= vec3(1.0);');
  });
});

// ── 双卡 preset 路由 ───────────────────────────────────────────────────────────

describe('双卡 preset 路由（default 盛花金黄身份卡三卡域全配方 / foliage 纯叶丛营养态——观花资产卡序反转跨族第十五例·herb 第八例；缺省与未知 id 回退 default；值域校验归 Renderer resolvePoolKey 单一 choke point）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；两卡键互异；葶管无 preset 参（default 单卡消费位——scapeClosesAtAlt 标准型 foliage 管面恒 0）；深度不随 preset 分叉（两卡共享深度链）", () => {
    const implicit = track(createCoreopsisCanopyMaterial());
    const explicitDefault = track(createCoreopsisCanopyMaterial('high', 'default'));
    const unknown = track(createCoreopsisCanopyMaterial('high', 'exotic-cultivar'));
    const foliage = track(createCoreopsisCanopyMaterial('high', 'foliage'));
    const keyOf = (m: THREE.Material): string => (m.customProgramCacheKey as () => string)();
    expect(keyOf(implicit)).toBe(keyOf(explicitDefault));
    expect(keyOf(implicit)).toBe(keyOf(unknown)); // 未知 id 回退 default
    expect(keyOf(implicit)).not.toBe(keyOf(foliage));
    const shaderOf = (m: THREE.Material) => assemble(m, THREE.ShaderLib.physical);
    expect(shaderOf(implicit).fragmentShader).toBe(shaderOf(explicitDefault).fragmentShader);
    expect(shaderOf(implicit).fragmentShader).toBe(shaderOf(unknown).fragmentShader);
    expect(shaderOf(implicit).fragmentShader).not.toBe(shaderOf(foliage).fragmentShader);
    expect(shaderOf(implicit).vertexShader).toBe(shaderOf(foliage).vertexShader); // 零重建链 ⇒ 顶点程序 preset 无关（风动/声明两卡同源结构性锁——恢复轮反转记档：原 vCardNrm 差异随归一域收口清除）
    // 葶管/深度不随 preset（无 preset 参）
    expect(String(createCoreopsisScapeMaterial)).not.toContain('preset');
    expect(String(createCoreopsisCanopyDepthMaterial)).not.toContain('preset');
  });

  it('两卡 body 语义头注在位（路由可读性）+ foliage fan 叶域 GLSL 与 default 逐字同源（叶色两卡同源冻结——叶域指示串比对）', () => {
    const defaultFrag = assemble(track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const foliageFrag = assemble(track(createCoreopsisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(defaultFrag).toContain('// coreopsis:canopy ——');
    expect(foliageFrag).toContain('// coreopsis:canopy:foliage ——');
    for (const leafMarker of [
      '// coreopsis:leaf ——',
      'float corHueT = 0.5 + (fract(corLh * 5.317 + 0.37) - 0.5);',
      '(vTreePos.y - 0.06) / 0.20',
    ]) {
      expect(defaultFrag).toContain(leafMarker);
      expect(foliageFrag).toContain(leafMarker); // 叶域逐字同源指示串
    }
  });
});

// ── 分档实装 ───────────────────────────────────────────────────────────────────

describe('分档实装（level 参数；缺省 high = 显式 high）', () => {
  it('三工厂缺省与显式 high 逐位一致（属性 + 键 + GLSL 全文）', () => {
    for (const make of [createCoreopsisCanopyMaterial, createCoreopsisScapeMaterial, createCoreopsisCanopyDepthMaterial]) {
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

  it("分档缓存键：canopy 6 键（level × preset = 3 × 2）+ scape 3 + depth 3 = **12 键互异**（配方变即键变——分档/分卡间不共享 program）+ 键位后缀链（canopy default 三档 +dither+fat / foliage 三档 +dither / scape +dither / depth 裸——fade + fat 两层 hook 的键叠加；+warm 后缀全列 absence——warm 修不适用占位）", () => {
    const keys = new Set<string>();
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        keys.add((track(createCoreopsisCanopyMaterial(level, preset)).customProgramCacheKey as () => string)());
      }
      keys.add((track(createCoreopsisScapeMaterial(level)).customProgramCacheKey as () => string)());
      keys.add((track(createCoreopsisCanopyDepthMaterial(level)).customProgramCacheKey as () => string)());
    }
    expect(keys.size).toBe(12);
    for (const key of keys) expect(key).toContain('coreopsis:'); // 前缀不与先例混缓存
    for (const key of keys) expect(key).not.toContain('+warm'); // warm 修不适用——零 '+warm' 键（占位记档）
    for (const level of ['high', 'mid', 'low'] as const) {
      expect((track(createCoreopsisCanopyMaterial(level)).customProgramCacheKey as () => string)()).toMatch(/coreopsis:canopy[^+]*\+dither\+fat$/); // default：fade + fat 两层
      expect((track(createCoreopsisCanopyMaterial(level, 'foliage')).customProgramCacheKey as () => string)()).toMatch(/\+dither$/); // foliage：fade 一层（无 +fat）
      expect((track(createCoreopsisScapeMaterial(level)).customProgramCacheKey as () => string)()).toContain('+dither'); // 葶管 fade
      expect((track(createCoreopsisCanopyDepthMaterial(level)).customProgramCacheKey as () => string)()).not.toContain('+dither'); // 深度不注入 fade（T021.3 深度一律不注入）
    }
  });

  it('canopy Mid/Low 档差（花卡域 SIMPLE + 叶团随档去〔透射 High/Mid 保留〕+ Low 去透射）+ 域分支全档在位（材质键控兜底）+ uTime 桥接三档两卡不缺位 + 深度分档：叶/茎生叶 SDF 三档同体 + 花卡 SIMPLE 三档同体 + 守卫三档在位', () => {
    for (const level of ['mid', 'low'] as const) {
      const defaultFrag = assemble(track(createCoreopsisCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(defaultFrag).toContain('if (vUv.y >= 7.0) {'); // 域分支全档在位（default——材质键控兜底）
      expect(defaultFrag).toContain('corFKf'); // 花卡域 SIMPLE 8 瓣粗轮
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createCoreopsisCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).not.toContain('corClumpR = facVnoise'); // 叶团 Mid/Low 去
      }
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const material = track(createCoreopsisCanopyMaterial(level, preset));
        expect(materialUniformsOf(material).uTime).toBeDefined(); // uTime 桥接不缺位
      }
      const depthFrag = assemble(track(createCoreopsisCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(depthFrag).toContain('step(0.0001, corRand)'); // 实心守卫三档在位
      expect(depthFrag).toContain('corFKf'); // SIMPLE 粗轮三档同体
    }
  });
});

// ── program 键纪律与工厂所有权 ─────────────────────────────────────────────────

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createCoreopsisCanopyMaterial());
    const b = track(createCoreopsisCanopyMaterial());
    expect(a).not.toBe(b);
    expect((a.customProgramCacheKey as () => string)()).toBe((b.customProgramCacheKey as () => string)());
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // 独立 uniforms 对象
    const bundleA = buildCoreopsisMaterials();
    const bundleB = buildCoreopsisMaterials();
    expect(bundleA.canopy).not.toBe(bundleB.canopy); // 三件套每次全 new
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 0.46 光滑微泽（无毛-疏被硬毛普通草叶端）+ 域覆写档位（花卡域 0.55 舌片薄平微哑）+ **两面糙度差 absence**（零 gl_FrontFacing 全域）', () => {
    const canopy = track(createCoreopsisCanopyMaterial());
    expect((canopy as THREE.MeshStandardMaterial).metalness).toBe(0);
    expect((canopy as THREE.MeshStandardMaterial).roughness).toBe(0.46);
    const highFrag = assemble(canopy, THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('roughnessFactor = 0.55;'); // 舌片薄平微哑
    expect(highFrag).toContain('clamp(0.46 + (corClumpR - 0.5) * 0.04, 0.05, 1.0)'); // 叶域 High 叶团糙度 ±
    const midFrag = assemble(track(createCoreopsisCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).toContain('roughnessFactor = 0.46;'); // Mid/Low 均值
  });
});

// ── 单入口三件套 ───────────────────────────────────────────────────────────────

describe('单入口三件套（3a asset 入口冻结消费面 buildCoreopsisMaterials(level, preset) → { scape; canopy; canopyDepth }）', () => {
  it('件名契约（scape/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + 葶管不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const bundle = buildCoreopsisMaterials(level, preset);
        track(bundle.scape);
        track(bundle.canopy);
        track(bundle.canopyDepth);
        expect(bundle.scape).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
        expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
        expect((bundle.canopy.customProgramCacheKey as () => string)()).toBe(
          (createCoreopsisCanopyMaterial(level, preset).customProgramCacheKey as () => string)(),
        );
        const viaFactory = assemble(track(createCoreopsisCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const viaBundle = assemble(bundle.canopy, THREE.ShaderLib.physical);
        expect(viaBundle.fragmentShader).toBe(viaFactory.fragmentShader);
      }
      const scapeBundle = buildCoreopsisMaterials(level);
      const scapeFactory = assemble(track(createCoreopsisScapeMaterial(level)), THREE.ShaderLib.physical);
      expect(assemble(scapeBundle.scape, THREE.ShaderLib.physical).fragmentShader).toBe(scapeFactory.fragmentShader);
    }
  });
});

// ── 成本记账 ───────────────────────────────────────────────────────────────────

describe('成本记账（10 万实例每像素纪律：canopy High 取最重花卡路径 ≈12×〔z⁸ 链 4× + 三域 3× + 点阵 3.5× + 色合成 1.5×〕/ 叶路径 ≈9×〔叶团 vnoise 1×=3×〕/ scape ≈4.5× / 深度 ≈6.5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High 两卡 4 处；Mid/Low 3 处；scape High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    for (const preset of [undefined, 'foliage'] as const) {
      expect(count(assemble(track(createCoreopsisCanopyMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1（花卡路径纯 ALU——点阵 cos 前向场）
    }
    for (const preset of [undefined, 'foliage'] as const) {
      for (const level of ['mid', 'low'] as const) {
        expect(count(assemble(track(createCoreopsisCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
      }
    }
    expect(count(assemble(track(createCoreopsisScapeMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createCoreopsisScapeMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createCoreopsisScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createCoreopsisCanopyMaterial()), track(createCoreopsisScapeMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(count(assemble(track(createCoreopsisCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
    }
  });

  it('全源零循环/零纹理采样（D13）；**全资产零 atan**（z⁸ 复数幂链免角向 + 总苞环齿/盘心点阵 cos 前向场——misc 零 atan 首例后的延续判定记档）；max/min 全双参（GLSL ES 无三参重载）', () => {
    const shaders = [
      assemble(track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createCoreopsisCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical),
      assemble(track(createCoreopsisCanopyMaterial('mid')), THREE.ShaderLib.physical),
      assemble(track(createCoreopsisScapeMaterial()), THREE.ShaderLib.physical),
      assemble(track(createCoreopsisCanopyDepthMaterial()), THREE.ShaderLib.depth),
    ];
    for (const shader of shaders) {
      for (const source of [shader.vertexShader, shader.fragmentShader]) {
        expect(source).not.toContain('for (');
        expect(source).not.toContain('while');
        expect(source).not.toContain('texture'); // 零贴图零采样（D13）
        expect(count(source, 'atan(')).toBe(0); // 全资产零 atan
        expect(source).not.toMatch(/\bmax\([^()]*,[^()]*,[^()]*\)/); // max 全双参（三参形式 absence——嵌套双参合法）
        expect(source).not.toMatch(/\bmin\([^()]*,[^()]*,[^()]*\)/); // min 全双参
      }
    }
  });
});

// ── 注入点缺失即抛 ─────────────────────────────────────────────────────────────

describe('注入点缺失即抛（首次渲染前暴雷）', () => {
  it('片元 map_fragment 摘除 → 三工厂均抛「注入点缺失」', () => {
    for (const make of [createCoreopsisCanopyMaterial, createCoreopsisScapeMaterial, createCoreopsisCanopyDepthMaterial]) {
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
      for (const make of [createCoreopsisCanopyMaterial, createCoreopsisScapeMaterial, createCoreopsisCanopyDepthMaterial]) {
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
        const material = track(createCoreopsisCanopyMaterial(level, preset));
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
      [track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical],
      [track(createCoreopsisCanopyMaterial('mid', 'foliage')), THREE.ShaderLib.physical],
      [track(createCoreopsisCanopyMaterial('low')), THREE.ShaderLib.physical],
      [track(createCoreopsisScapeMaterial()), THREE.ShaderLib.physical],
      [track(createCoreopsisCanopyDepthMaterial()), THREE.ShaderLib.depth],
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

  /** guard 本体：注入段内出现的每个 cor* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\bcor[A-Z][A-Za-z0-9_]*/g) ?? []);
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

  it('冠卡三档两卡：roughnessmap 注入段消费的 cor* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 corClumpR；Mid/Low 无 cor* 消费亦守卫空集）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createCoreopsisCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(shader.fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(shader.fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('葶管三档：map 注入段 cor* 标识符顶层声明守卫（corTone/corStemMul High·Mid；Low 零 cor 消费守卫空集）+ 葶管无 roughness 注入（absence 锁）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createCoreopsisScapeMaterial(level)), THREE.ShaderLib.physical);
      const segment = injectedSegmentAfter(shader.fragmentShader, '#include <map_fragment>');
      crossIncludeScopeGuard(shader.fragmentShader, segment, `scape:${level}`);
      expect(shader.fragmentShader).not.toContain('roughnessFactor =');
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 cor* 标识符（corBackF/corTransVar/corCardAlpha + default 侧 corHDiscT/corBudOn）同守——High/Mid 两卡（default 分支透射段域门控内声明于 main 顶层）+ 跨 include 类型守卫（花 corRayC/corHC 为 vec3 声明合法链 / 叶 corHue·corMul·corCMul 为 vec3 链）', () => {
    for (const level of ['high', 'mid'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createCoreopsisCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchor = '#if NUM_DIR_LIGHTS > 0';
        const idx = shader.fragmentShader.indexOf(anchor);
        expect(idx).toBeGreaterThanOrEqual(0);
        const segment = { start: idx, text: shader.fragmentShader.slice(idx, shader.fragmentShader.indexOf('#include <opaque_fragment>', idx)) };
        crossIncludeScopeGuard(shader.fragmentShader, segment, `transl:${level}:${preset ?? 'default'}`);
      }
      expect(assemble(track(createCoreopsisScapeMaterial(level)), THREE.ShaderLib.physical).fragmentShader).toContain('#if NUM_DIR_LIGHTS > 0');
    }
    const canopy = assemble(track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(canopy).toContain('vec3 corHue = mix(');
    expect(canopy).toMatch(/vec3 corMul = corHue \* corLuma/); // fan/茎生叶两分支同名 vec3（兄弟作用域合法）
    expect(canopy).toContain('vec3 corCMul = corHue * corLuma');
    expect(canopy).toContain('vec3 corRayC = '); // 花卡色链 vec3
    expect(canopy).toContain('vec3 corHC = mix(corRayC, corDiscC, corHDisc);');
    const scape = assemble(track(createCoreopsisScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scape).toContain('vec3 corStemMul = vec3(0.96 + 0.08 * corTone);');
  });
});

// ── TimeUniformService 兼容 ────────────────────────────────────────────────────

describe('TimeUniformService 兼容（冻结风相位——固定机位取证纪律）', () => {
  it('冻结期间广播仍写当前值（uTime 常量——丛静止）；材质对象兼容', () => {
    const material = track(createCoreopsisCanopyMaterial());
    const uniforms = materialUniformsOf(material);
    const before = uniforms.uTime!.value as number;
    expect(Number.isFinite(before)).toBe(true);
    uniforms.uTime!.value = before + 0;
    expect(uniforms.uTime!.value).toBe(before); // 冻结语义（写常量）
  });
});

// ── 归一域器官卡契约回归（3a 冻结 DAG——零 Site 链）────────────────────────────

describe('归一域器官卡契约回归（3a 冻结 misc 穗面卡同型 DAG——vs hosta 朵级 Site 卡架构差分记档：零 s_c 锚零 Site 链零方案 A 重建；花径涌现由几何卡宽 coreopsisHeadCardWidthOf ×1.3 承载 ⇒ 材质 SDF 恒定 RB_NORM 零涌现位；恢复轮记档：前会话悬空名 COR_HEAD_SITE 已收口删除）', () => {
  it('零重建链 absence 锁：全程序（canopy 三档两卡 + scape 三档 + 深度三档）顶点/片元零 corFSite/corFSpread/corFWNrm/vCardNrm + 零散列预处理 4093.7 + 零位点阵折叠链（corSigT/corKy/293.3）——Site 架构不再引入的结构性锁', () => {
    const shaders = [
      ...(['high', 'mid', 'low'] as const).flatMap((level) => ([
        assemble(track(createCoreopsisCanopyMaterial(level)), THREE.ShaderLib.physical),
        assemble(track(createCoreopsisCanopyMaterial(level, 'foliage')), THREE.ShaderLib.physical),
      ])),
      ...(['high', 'mid', 'low'] as const).map((level) => assemble(track(createCoreopsisScapeMaterial(level)), THREE.ShaderLib.physical)),
      ...(['high', 'mid', 'low'] as const).map((level) => assemble(track(createCoreopsisCanopyDepthMaterial(level)), THREE.ShaderLib.depth)),
    ];
    for (const shader of shaders) {
      for (const source of [shader.vertexShader, shader.fragmentShader]) {
        expect(source).not.toContain('corFSite'); // Site 函数 absence
        expect(source).not.toContain('corFSpread'); // 横向重建核 absence
        expect(source).not.toContain('corFWNrm'); // 重建法线域 absence
        expect(source).not.toContain('vCardNrm'); // 重建 varying absence
        expect(source).not.toContain('4093.7'); // s_c 散列预处理 absence
        expect(source).not.toContain('corSigT'); // 位点阵折叠 absence
        expect(source).not.toContain('corKy'); // 行折叠 absence
        expect(source).not.toContain('293.3'); // 逐行/逐点 sin-hash 链 absence
      }
    }
  });

  it('**恒定归一头半径单源链 + JS 镜像一致性**：RB_NORM = 0.5/GAIN（GAIN = coreopsisHeadCardWidthOf 探针恒等——比率与探针值无关）+ 头径物理恒等式 2·RB_NORM·cardWidthOf(dia) ≡ dia（0.04-0.06 organ 域——涌现全由几何卡宽承载）+ 卡心锚定（u = 0.5、v = 8.475 ⇒ s = 0、tv ≈ 0——朵位 = 卡 uv 中心；tv 残差 = fmt 五位截断 ~5.5e-6 物理可忽略）+ h1 散列镜像一致（fract(r·6.89) CPU/GPU 同式）+ 盘心覆盖（卡心 alpha > 0.5）', () => {
    expect(COREOPSIS_HEAD_RB_NORM).toBeCloseTo(0.5 / COREOPSIS_HEAD_CARD_W_GAIN, 12); // 单源链锁
    expect(COREOPSIS_HEAD_CARD_W_GAIN).toBeCloseTo(coreopsisHeadCardWidthOf(0.05) / 0.05, 12); // 几何单源同式（探针恒等）
    for (const dia of [0.04, 0.05, 0.06]) {
      expect(2 * COREOPSIS_HEAD_RB_NORM * coreopsisHeadCardWidthOf(dia)).toBeCloseTo(dia, 12); // 头径物理恒等式
    }
    for (let i = 0; i < 300; i++) {
      const r = fract(Math.sin(i * 91.7) * 43758.5453);
      const H = headAt(r, 0, 0); // 卡 uv 中心 = 朵位
      expect(H.s).toBeCloseTo(0, 12); // s = u − 0.5 = 0（卡心居中精确）
      expect(H.tv).toBeCloseTo(0, 4); // tv = (v − 7.0)·0.33898 − 0.5 ≈ 0（五位截断残差 ~5.5e-6——物理可忽略）
      expect(H.h1).toBeCloseTo(fract(r * 6.89), 12); // 散列镜像一致
      expect(H.rb).toBe(HEAD_RB_NORM_GLSL); // 恒定归一头半径
      expect(H.alpha).toBeGreaterThan(0.5); // 盘心覆盖（朵位实心）
    }
  });
});

// ── 014.10R 花卡域 alphatest fwidth 距离侵蚀补偿（fat）+ 白短波吸收（warm 不适用占位）────────

describe('T014.10R 花卡域 A2C fwidth 距离侵蚀补偿（对称窗 + 窗宽钳 1 + 域门 step(7.0, vUv.y)——default canopy 第三层 hook 专属）+ **白短波吸收 warm 层不适用占位记档**（高饱和黄端结构性免疫——iris/hem 先例沿承）', () => {
  /** a_symclamp / original 的 JS 镜像（gardenia step3a-static 同式——对称窗数学性质） */
  const sstepT = (a: number, b: number, x: number): number => {
    const t = clamp((x - a) / (b - a || 1e-12), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const symClampJS = (alpha: number, w: number): number => sstepT(0.5 - 0.5 * Math.min(w, 1), 0.5 + 0.5 * Math.min(w, 1), alpha);
  const originalJS = (alpha: number, w: number): number => sstepT(0.5, 0.5 + w, alpha);

  it('fat 注入在位 + 域限定：default 三档 fragmentShader 含补偿块（fwidth 捕获 + min(w,1) 钳 + mix 域路由 + 对称窗分支 + 叶/茎生叶卡原式分支 + 双 discard 分支；**域门 = step(7.0, vUv.y)——本资产花卡域冻结 v 契约**）；**default 无 `#include <alphatest_fragment>` 原句（include 行已被补偿块替换）**；foliage/scape/深度零补偿块（corFw absence）且原句恰一次', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createCoreopsisCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).toContain('float corFwRaw = fwidth(diffuseColor.a);');
      expect(frag).toContain('float corFwAA = min(corFwRaw, 1.0);'); // 窗宽钳 1（AA 带屏宽 ≤1px 物理上界）
      expect(frag).toContain('smoothstep(alphaTest - 0.5 * corFwAA, alphaTest + 0.5 * corFwAA, diffuseColor.a)'); // 花卡域对称窗
      expect(frag).toContain('smoothstep(alphaTest, alphaTest + corFwRaw, diffuseColor.a)'); // 非花卡域：r0.186 原式逐位（w 未钳）
      expect(frag).toContain('step(7.0, vUv.y)'); // 冻结 v 契约域路由（mix/step 非 if——quad 导数均匀控制流）
      expect(frag).toContain('if (diffuseColor.a == 0.0) discard;'); // A2C 分支 discard 原语义
      expect(frag).toContain('if (diffuseColor.a < alphaTest) discard;'); // 非 MSAA 硬阈回退分支原句
      expect(count(frag, '#include <alphatest_fragment>')).toBe(0); // include 行已被补偿块替换
    }
    for (const material of [
      track(createCoreopsisCanopyMaterial('high', 'foliage')),
      track(createCoreopsisCanopyMaterial('mid', 'foliage')),
      track(createCoreopsisCanopyMaterial('low', 'foliage')),
      track(createCoreopsisScapeMaterial()),
    ]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('corFw'); // 非花卡域材质零补偿块
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1); // 原句保留（fade append-only）
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const frag = assemble(track(createCoreopsisCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(frag).not.toContain('corFw'); // 深度链零补偿（影 pass 走 #else 硬阈无侵蚀）
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1);
    }
  });

  it('**白短波吸收修不适用占位（高饱和黄端结构性免疫——iris/hem 饱和色先例沿承）**：全材质零 warm 衰减块（vec3(1.8, 0.7, 0.16) absence——flowerGold/discBronze 均深负暖端非弱染色近白端，day IBL 蓝谱暴露免疫）+ 轴值锚定（flowerGold b−r = −228 / discBronze b−r = −140 深负暖端——3c/4 活体确认读向；若活体翻冷证伪 ⇒ D30 校准轮按 misc 时序改写适用）；全键零 +warm 后缀', () => {
    const ch = (hex: number, shift: number) => (hex >> shift) & 0xff;
    expect(ch(COREOPSIS_FLOWER_GOLD_COLOR, 0) - ch(COREOPSIS_FLOWER_GOLD_COLOR, 16)).toBe(-228); // b−r = 17 − 245 深负暖端
    expect(ch(COREOPSIS_DISC_BRONZE_COLOR, 0) - ch(COREOPSIS_DISC_BRONZE_COLOR, 16)).toBe(-140); // b−r = 28 − 168 深负暖端
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createCoreopsisCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).not.toContain('vec3(1.8, 0.7, 0.16)'); // warm 衰减向量 absence（不适用占位）
        expect(frag).not.toContain('reflectedLight.indirectDiffuse = mix('); // 零 warm 间接光改写
      }
      expect(assemble(track(createCoreopsisScapeMaterial(level)), THREE.ShaderLib.physical).fragmentShader).not.toContain('vec3(1.8, 0.7, 0.16)');
      expect(assemble(track(createCoreopsisCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader).not.toContain('vec3(1.8, 0.7, 0.16)'); // 深度纯色路零涉
    }
  });

  it('fat 公式数值镜像（gardenia step3a-static 同式）+ hook 顺序（fat 补偿块先于 fade dither discardBody；键以 +dither+fat 结尾；补偿注入点缺失即抛——alphatest include 摘除）', () => {
    for (const w of [0.17, 0.9, 1.2, 1.4, 1.6, 2.0]) {
      expect(symClampJS(1.0, w)).toBeCloseTo(1.0, 12); // 平区恒满覆盖（远距恢复——金黄花层主承载）
      expect(symClampJS(0.5, w)).toBeCloseTo(0.5, 12); // 边缘恒半覆盖（对称窗中心性质）
    }
    expect(symClampJS(0.95, 1.6)).toBeCloseTo(0.993, 2);
    expect(symClampJS(0.55, 0.17)).toBeCloseTo(0.89, 2);
    expect(symClampJS(0.3, 1.2)).toBeCloseTo(0.216, 2);
    expect(originalJS(0.3, 1.2)).toBe(0); // 原式外半坡全灭
    expect(originalJS(1.0, 1.6)).toBeCloseTo(0.232, 2); // 原式平区侵蚀量级
    const frag = assemble(track(createCoreopsisCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const compIdx = frag.indexOf('float corFwRaw = fwidth(diffuseColor.a);');
    const fadeIdx = frag.indexOf('float tfdNoise =');
    expect(compIdx).toBeGreaterThan(0);
    expect(fadeIdx).toBeGreaterThan(compIdx); // fat 先于 fade discardBody
    for (const level of ['high', 'mid', 'low'] as const) {
      expect((track(createCoreopsisCanopyMaterial(level)).customProgramCacheKey as () => string)()).toMatch(/\+dither\+fat$/);
    }
    const material = track(createCoreopsisCanopyMaterial());
    const shader = {
      vertexShader: THREE.ShaderLib.physical.vertexShader,
      fragmentShader: THREE.ShaderLib.physical.fragmentShader.replace('#include <alphatest_fragment>', ''),
      uniforms: {},
    };
    expect(() => material.onBeforeCompile(shader as unknown as WebGLProgramParametersWithUniforms, {} as unknown as THREE.WebGLRenderer)).toThrow();
  });
});

afterEach(() => disposeAll());
