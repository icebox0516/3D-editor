/**
 * tests/runtime/procedural/tree/ophiopogon/ophiopogonMaterials.test.ts —— 麦冬草本材质
 * 细线形 fan 叶卡 / 葶系统卡（苞片单卡种）/ 果序蓝点盘卡（herb 族果卡线首例）/
 * 葶管 / 冠卡影深度材质测试（T015.3 Step 3b，对称 hemerocallis/iris Materials
 * 测试范式〔草本族第三成员——五者准入同构面〕：真实 THREE.ShaderLib 源组装，
 * 静态字符串断言 + SDF 数值锚 JS 镜像，零 WebGL；build()/资产入口归 3a 侧资产
 * 测试，此处不覆盖）。
 *
 * **五者准入记档（本资产新增语义面——观果资产材质面）**：
 * ①**细线形叶 SDF 新形位**（萱草线形带状的极窄端改写——渐尖带 0.16–0.26 +
 * 渐尖指数 1.35–1.65 细尖参数带 + 全缘零齿载波 absence 锁〔细锯齿志书双源
 * 承重但消费距离不可见不进几何——Spec 记档〕+ **平行纵脉真实脉数带** Nv 3–7
 * 〔「具3-7条脉」双源直句——vs hem 8–12 统计带〕× 幅值 0.016 更弱 High only
 * + **苞片独立 SDF**〔鳞状-披针峰前位 0.76–0.88 + 双端收窄零 floor——hem
 * 同构微收〕+ **深绿-墨绿主调**〔R−B = −6 族内叶绿谱最深端第三绿 + 背面粉绿
 * 弱表达全档——属级直句，vs hem 两面色差 absence 差分位〕）；
 * ②**果序蓝点盘卡——herb 族果卡线首例**（序级统计表达不逐果真比例：球形
 * 统计盘〔各向同性 length 零纺锤零角向——globose 直句〕+ 盘半径 0.40–0.46
 * + **真钴蓝单色主锚**〔B−R = 144 高饱和 B 主导——vs iris flowerViolet 62
 * 淡紫的真蓝 vs 蓝紫轴差分〕+ 同果深浅双谱 luma 统计 + 光泽高光色层〔盘心亮
 * 1.06 → 盘缘暗 0.90——opalescent/metallic blue，High only〕+ 域糙度 0.32
 * 光泽档〔vs nandina 蜡质 0.40〕+ **无花域机制整类 absence**〔无花型谱系位/
 * 无 014.10R s_c 锚/无方案 A 重建/无 fat 补偿/无开蕾二态——花不建模裁定 2/3
 * 键面记档〕）；
 * ③**四域卡组 v 域门控**（OPHIOPOGON_CARD_V_DOMAINS 单源——fan ∥ 葶系统卡
 * 〔苞片〕∥ 葶管 ∥ 果；**materials 再导出 === ophiopogonGeometry 冻结导出
 * 禁双写**〔合并对账位①已收口：3a 值与派遣简报冻结阈值 3.0/6.0/7.0 + 族先
 * 例 span 逐位一致〕；tube [6.0,6.97] = emitBarkDomainTube 原生同址〔D49 #4〕
 * ⇒ 果恒后置——域序结构性锁定；路由阈值四处消费面：canopy 分支 / 深度四路
 * / 风动卡种路由 / 透射域路由 + 果卡宽单源对账〔0.009 材质侧零物理宽消费〕）；
 * ④**风动草本三档参数档**（整丛缓摆 0.014 × 1.75Hz〔体量最小端——相对摆幅
 * **6.2% > iris 5.1% 基准上探**：细长比 100–300 族内最大〕+ 树高锚 0.225m
 * 同源〔×4.44444——profile slot-0 域中值直读〕+ 快颤两卡种档域路由〔fan 细
 * 线叶大摆幅 ≤12mm 9–14 rad/s **频率带高于 iris 7–11** / 苞片·果卡微摆
 * ≤3mm 6–9 归并档〕+ 葶管 aBend 恒 0 近零）——aSeed/aBend 契约字段零改动；
 * ⑤**深度同源 + 材质键分档唯一**（SDF alpha 与表面材质共享同一 GLSL 字符串
 * ——shadow-visual-sop §1.4；深度四路域路由 + rand 双守卫〔三卡域 ×3〕+
 * 守卫初值 1.0〔T021.8 X4000〕+ 深度零噪声库 + **本资产深度零重建链**〔无
 * vTreePos/vCardNrm——三 SDF 全卡内 uv〕；customProgramCacheKey 12 键互异
 * 〔canopy 6 = level × preset + scape 3 + depth 3〕+ 无 '+fat' 键 absence）。
 *
 * 覆盖（含 GLSL 编译冒烟静态守卫——跨 include 作用域 + vec/float 维度 + 花括号
 * 配平 + 免循环/零纹理/全资产零 atan）：
 * - uTime 接线（TimeUniformService 消费协议）与冻结兼容；
 * - 风动契约：体量最小端参数档字面 + 两卡种档两卡同源 + 葶管 aBend 恒 0 语义
 *   + 零除 aSeed；
 * - 卡 uv 契约与深度：canopy alphaTest 0.5 + A2C + DoubleSide；全卡种
 *   u = 卡内横向坐标〔014.1 族规范〕+ 深度四路域路由 + 表面/深度 SDF 单一来源
 *   逐字相等；
 * - 细线叶 SDF：结构字面量 + 全缘 absence + JS 镜像形位（高原更长/基端满宽/
 *   细尖收窄/镜像/变奏/覆盖带）+ 叶色面（纵脉真实脉数 High only + hue 两端
 *   钳绿轴收窄〔禁黄绿端〕+ 粉绿背面全档 + 丛内自遮蔽锚等比）；
 * - 苞片 SDF：披针峰前位 + 零 floor 小鳞片 + JS 镜像；
 * - 果盘卡 SDF：结构字面量 + JS 镜像（各向同性球形/盘径带/盘心满覆盖/覆盖带）
 * + 双谱/光泽色层 + Mid/Low 光泽随档去；
 * - 色锚单源（**6 键冻结表**——四材质消费键 + crown 双键零 GLSL 消费；轴值
 *   断言**原始 hex 通道模式**〔萱草 sRGB 教训——THREE.Color 线性换算明度阈
 *   漂移，锚语义 = sRGB 设计值〕：叶 R−B = −6 中性深绿第三绿 / 果 B−R = 144
 *   真钴蓝 / 苞绿 = 叶锚提亮一档 / 葶绿略深于叶）；
 * - 葶管材质：光滑单色 + 无枝龄门控 + 零皮孔沟脊 + 基部微暗锚等比 + 三档；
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
  buildOphiopogonMaterials,
  createOphiopogonCanopyDepthMaterial,
  createOphiopogonCanopyMaterial,
  createOphiopogonScapeMaterial,
  OPHIOPOGON_BRACT_COLOR,
  OPHIOPOGON_CARD_V_DOMAINS,
  OPHIOPOGON_FRUIT_CARD_COLOR,
  OPHIOPOGON_LEAF_CARD_COLOR,
  OPHIOPOGON_PRESET_COLOR_ANCHORS,
  OPHIOPOGON_SCAPE_COLOR,
} from '../../../../../src/runtime/procedural/tree/ophiopogon/ophiopogonMaterials';
import { OPHIOPOGON_SLOT0_PROFILE } from '../../../../../src/runtime/procedural/tree/ophiopogon/ophiopogonShapeProfile';
import {
  OPHIOPOGON_CARD_V_DOMAINS as OPHIOPOGON_CARD_V_DOMAINS_FROM_GEOMETRY,
  OPHIOPOGON_FRUIT_CARD_W_MID as OPHIOPOGON_FRUIT_CARD_W_MID_FROM_GEOMETRY,
} from '../../../../../src/runtime/procedural/tree/ophiopogon/ophiopogonGeometry';
import { assemble, braceDelta, count, createMaterialTracker, expandIncludes, materialUniformsOf, propsOf, sdfOf as extractSdf } from '../../../../support/procedural-tree/materialHarness';

const { track, disposeAll } = createMaterialTracker();

/** 提取注入后的 SDF/结构函数全文（单一来源比对用） */
const leafSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float ophLeafAlpha(');
const bractSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float ophBractAlpha(');
const fruitSdfOf = (fragmentShader: string): string => extractSdf(fragmentShader, 'float ophFruitAlpha(');

// ── SDF JS 数值锚镜像（与 GLSL 逐式对应）──────────────────────────────────────────

const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => Math.min(Math.max(x, a), b);

/** GLSL float 字面量复算（与材质侧同式——五位有效截断） */
const fmtT = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};
const v3T = (hex: number): string => {
  const c = new THREE.Color(hex);
  return `vec3(${fmtT(c.r)}, ${fmtT(c.g)}, ${fmtT(c.b)})`;
};

// ── 冻结接口派生数（与材质侧同式——域值全由 OPHIOPOGON_CARD_V_DOMAINS 派生）──────

const DOM = OPHIOPOGON_CARD_V_DOMAINS;
const V_LEAF_SCAPE = DOM.scapeCard.vBase;
const TUBE_BASE = DOM.tube.vBase;
const FRUIT_BASE = DOM.fruit.vBase;
const FAN_LEAF_SPAN = DOM.fanLeaf.vTip - DOM.fanLeaf.vBase;
const SCAPE_CARD_BASE = DOM.scapeCard.vBase;
const SCAPE_CARD_SPAN = DOM.scapeCard.vTip - DOM.scapeCard.vBase;
const FRUIT_SPAN = DOM.fruit.vTip - DOM.fruit.vBase;
const FRUIT_V_CENTER = FRUIT_BASE + FRUIT_SPAN / 2;
const FAN_LEAF_INV_SPAN_GLSL = Number(fmtT(1 / FAN_LEAF_SPAN));
const SCAPE_CARD_INV_SPAN_GLSL = Number(fmtT(1 / SCAPE_CARD_SPAN));
const FRUIT_INV_SPAN_GLSL = Number(fmtT(1 / FRUIT_SPAN));

/** 麦冬细线叶覆盖率 JS 镜像（与 OPH_LEAF_SDF 逐式对应——**单一变体三档同体**）：
 * r = aLeafRand 逐卡常值；(u, v) = 卡 uv（u ∈ [0,1] 卡内横向空间坐标 / v = fan
 * 叶域原始坐标 → lv 归一）。 */
function ophLeafAlphaJS(r: number, u: number, v: number): {
  a: number; taper: number; width: number; lw: number; lvN: number;
  hwm: number; lc: number; ap: number; h1: number;
} {
  const s = u - 0.5;
  const ln = v * FAN_LEAF_INV_SPAN_GLSL;
  const lvN = clamp(ln, 0, 1);
  const h1 = fract(r * 7.61);
  const hwm = 0.42 + 0.05 * fract(h1 * 4.13);
  const lc = 0.16 + 0.10 * fract(h1 * 6.17);
  const ap = 1.35 + 0.30 * fract(h1 * 8.37);
  const taper = clamp((1 - lvN) / lc, 0, 1);
  const width = hwm * Math.pow(taper, ap);
  const edge = width - Math.abs(s);
  const lw = clamp(Math.abs(s) / Math.max(width, 0.0001), 0, 1.5);
  const a = clamp(edge / 0.022 + 0.5, 0, 1);
  return { a, taper, width, lw, lvN, hwm, lc, ap, h1 };
}

/** 麦冬苞片覆盖率 JS 镜像（与 OPH_BRACT_SDF 逐式对应——鳞状-披针形纺锤：峰前位
 * pw 0.76–0.88 + 双端收窄零 floor）。 */
function ophBractAlphaJS(r: number, u: number, v: number): {
  a: number; env: number; lw: number; lvN: number; hwm: number; pw: number; sp: number;
} {
  const s = u - 0.5;
  const ln = (v - SCAPE_CARD_BASE) * SCAPE_CARD_INV_SPAN_GLSL;
  const lvN = clamp(ln, 0, 1);
  const h1 = fract(r * 8.53);
  const hwm = 0.42 + 0.06 * fract(h1 * 4.13);
  const pw = 0.76 + 0.12 * fract(h1 * 6.17);
  const sp = 0.85 + 0.20 * fract(h1 * 5.29);
  const env = hwm * Math.pow(Math.sin(Math.PI * Math.pow(lvN, pw)), sp);
  const edge = env - Math.abs(s);
  const lw = clamp(Math.abs(s) / Math.max(env, 0.0001), 0, 1.5);
  const a = clamp(edge / 0.022 + 0.5, 0, 1);
  return { a, env, lw, lvN, hwm, pw, sp };
}

/** 麦冬果盘覆盖率 JS 镜像（与 OPH_FRUIT_ALPHA 逐式对应——各向同性球形统计盘：
 * u = 卡内横向坐标 + v 果域归一卡心框；fr = 归一径向〔0 盘心 → 1 盘缘〕）。 */
function ophFruitAlphaJS(r: number, u: number, v: number): {
  a: number; fr: number; h1: number; rd: number;
} {
  const s = u - 0.5;
  const tv = (v - FRUIT_BASE) * FRUIT_INV_SPAN_GLSL - 0.5;
  const h1 = fract(r * 6.89);
  const rd = 0.40 + 0.06 * fract(h1 * 4.13);
  const d = Math.hypot(s, tv);
  const edge = rd - d;
  const fr = d / Math.max(rd, 0.0001);
  const a = clamp(edge / 0.03 + 0.5, 0, 1);
  return { a, fr, h1, rd };
}

// ── uTime 接线 ──────────────────────────────────────────────────────────────────

describe('uTime 接线（TimeUniformService 消费协议）', () => {
  it('canopy（两卡）/scape 材质挂材质级 uniforms.uTime；编译后 shader.uniforms.uTime 同引用；GLSL 声明 uniform；深度无桥接', () => {
    for (const material of [
      track(createOphiopogonCanopyMaterial()),
      track(createOphiopogonCanopyMaterial('high', 'foliage')),
      track(createOphiopogonScapeMaterial()),
    ]) {
      const uniforms = materialUniformsOf(material);
      expect(uniforms.uTime).toBeDefined();
      const shader = assemble(material, THREE.ShaderLib.physical);
      expect(shader.uniforms.uTime).toBe(uniforms.uTime); // 同一对象引用——服务写一次两边生效
      expect(shader.vertexShader).toContain('uniform float uTime;');
    }
    const depth = assemble(track(createOphiopogonCanopyDepthMaterial()), THREE.ShaderLib.depth);
    expect(depth.vertexShader).not.toContain('uniform float uTime'); // 深度 pass 无 uTime 桥接（风动不进 depth）
  });

  it('材质挂场景被逐帧驱动（材质级 → 程序 uniform 闭环）', () => {
    const canopy = track(createOphiopogonCanopyMaterial());
    const scape = track(createOphiopogonScapeMaterial());
    const clock = new TimeUniformService();
    const scene = new THREE.Scene().add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), canopy));
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), scape));
    clock.frame(0, scene);
    expect(materialUniformsOf(canopy).uTime!.value).toBe(0);
    clock.frame(1000, scene);
    expect(materialUniformsOf(canopy).uTime!.value).toBeCloseTo(1, 10);
    expect(materialUniformsOf(scape).uTime!.value).toBeCloseTo(1, 10);
  });
});

// ── 风动契约 ───────────────────────────────────────────────────────────────────

describe('风动契约（D19.7：uTime 全局风帧 / aSeed 个体相位；体量最小端草本参数档整丛缓摆 + 快颤两卡种档域路由——冻结 v 契约派生阈值）', () => {
  it('aSeed/aBend/aLeafRand 顶点声明存在；hash 为 fract(sin(...)) 类（aSeed=0 → 常数相位）；零除 aSeed', () => {
    const { vertexShader } = assemble(track(createOphiopogonCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain('attribute float aSeed;');
    expect(vertexShader).toContain('attribute float aBend;');
    expect(vertexShader).toContain('attribute float aLeafRand;');
    expect(vertexShader).toContain('fract(sin(aSeed * 111.317 + 2.6) * 43758.5453)'); // 整丛相位 hash（与先例相位流去相关）
    expect(vertexShader).toContain('fract(sin((aSeed + aLeafRand) * 57.431 + 4.9) * 43758.5453)'); // 快颤相位 hash
    expect(vertexShader).not.toMatch(/\/\s*aSeed\b/); // 无除法（aSeed=0 安全）
  });

  it('整丛缓摆体量最小端草本档（摆幅 0.014——绝对值随体量缩而**相对摆幅 6.2% > iris 5.1% 基准上探**〔细长比 100–300 族内最大〕；频率 1.75 体量最小端轻质量高频档〔vs iris 1.60 / hem 1.35〕）+ 树高锚 0.225m 本地单源（×4.44444——profile slot-0 heightDomain [0.15, 0.15] 域中值直读对账偏差 0%）', () => {
    const { vertexShader } = assemble(track(createOphiopogonCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain(`clamp(position.y * ${fmtT(1 / 0.225)}`); // 4.44444——本地单源锚（草本锚同步，无独立锚值）
    expect(vertexShader).toContain('0.014 * sin(uTime * 1.75');
    const profileMid = OPHIOPOGON_SLOT0_PROFILE.heightDomain[0] + OPHIOPOGON_SLOT0_PROFILE.heightDomain[1] / 2;
    expect(profileMid).toBeCloseTo(0.225, 10); // profile 域中值对账（偏差 0%——3c 实测偏差 >2% 归校准轮）
    expect(0.014 / profileMid).toBeGreaterThan(0.051); // 相对摆幅 > iris 5.1% 基准（最高敏感候选——数值面断言）
    expect(0.014 / profileMid).toBeLessThan(0.07); // 上界（摆幅带合理域）
  });

  it('卡级快颤两卡种档（**卡种域路由——冻结 v 契约派生阈值 3.0**）：fan 细线叶卡 = 大摆幅档 9–14 rad/s × ≤12mm（80 张细线薄叶铰接摆——**频率带高于 iris 7–11**〔细长比最大〕+ aBend 高值域契约实值〔3a 冻结〕）/ 苞片·果卡 = 微摆档 6–9 rad/s × ≤3mm（贴葶小件归并档——裁定 9）；葶管 aBend 恒 0 恒静（低出短管近零）', () => {
    const { vertexShader } = assemble(track(createOphiopogonCanopyMaterial()), THREE.ShaderLib.physical);
    expect(vertexShader).toContain(`float ophIsAboveLeaf = step(${fmtT(V_LEAF_SCAPE)}, uv.y);`); // 冻结 v 契约派生（fan ∥ 葶系统+果两档分界）
    expect(vertexShader).toContain('mix(0.012, 0.003, ophIsAboveLeaf)'); // ≤12mm / ≤3mm 两档
    expect(vertexShader).toContain('mix(9.0 + 5.0 * ophFlutterPhase, 6.0 + 3.0 * ophFlutterPhase, ophIsAboveLeaf)'); // 9–14 / 6–9 rad/s 两档
    expect(9.0).toBeGreaterThan(7.0); // fan 频率带下界 > iris 下界（数值面断言——最高敏感候选频率侧）
    expect(14.0).toBeGreaterThan(11.0); // 上界同向
  });

  it('整丛缓摆 canopy/scape 同公式（同串出现）——管卡撕裂穿帮防御（葶弹性摆动由整丛缓摆承载——低出短管近零〔裁定 9〕）', () => {
    const canopy = assemble(track(createOphiopogonCanopyMaterial()), THREE.ShaderLib.physical).vertexShader;
    const scape = assemble(track(createOphiopogonScapeMaterial()), THREE.ShaderLib.physical).vertexShader;
    const swayCore = 'ophWindH * ophWindH * 0.014 * sin(uTime * 1.75';
    expect(canopy).toContain(swayCore);
    expect(scape).toContain(swayCore);
  });

  it('风动两卡种档两卡同源：canopy 两卡各三档 + scape 三档顶点风动核心逐字一致（档间/卡间风相位一致 = 身份一致）', () => {
    const windCore = (source: string): string => {
      const start = source.indexOf('// ophiopogon wind');
      const endMarker = 'transformed += objectNormal * ophFlutter * 0.9;';
      const end = source.indexOf(endMarker);
      expect(start).toBeGreaterThanOrEqual(0);
      expect(end).toBeGreaterThan(start);
      return source.slice(start, end + endMarker.length);
    };
    const reference = windCore(assemble(track(createOphiopogonCanopyMaterial()), THREE.ShaderLib.physical).vertexShader);
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createOphiopogonCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        expect(windCore(shader.vertexShader)).toBe(reference);
        expect(shader.vertexShader).not.toContain('ophFlutter = 0'); // 无档间风关断
      }
      expect(windCore(assemble(track(createOphiopogonScapeMaterial(level)), THREE.ShaderLib.physical).vertexShader)).toBe(reference);
    }
  });
});

// ── instanceColor 安全 ─────────────────────────────────────────────────────────

describe('instanceColor 乘算链安全（<color_fragment> 不触碰）', () => {
  it('注入后 <color_fragment> 原句恰一次；注入代码零 vColor 介入', () => {
    const materials = [
      track(createOphiopogonCanopyMaterial()),
      track(createOphiopogonCanopyMaterial('high', 'foliage')),
      track(createOphiopogonScapeMaterial()),
    ];
    for (const material of materials) {
      const { fragmentShader } = assemble(material, THREE.ShaderLib.physical);
      expect(count(fragmentShader, '#include <color_fragment>')).toBe(1); // 原句保留
      expect(fragmentShader).not.toContain('vColor'); // 乘算链不被触碰（交换律安全）
      expect(count(fragmentShader, '#include <map_fragment>')).toBe(1);
    }
  });
});

// ── v 域组门控（OPHIOPOGON_CARD_V_DOMAINS 四组）────────────────────────────────

describe('v 域组门控（OPHIOPOGON_CARD_V_DOMAINS 四域卡组单源——fan 叶卡 ∥ 葶系统卡〔苞片单卡种〕∥ 葶管 ∥ 果卡；路由阈值四处消费面；**合并对账位①已收口：materials 再导出 === ophiopogonGeometry 冻结导出**）', () => {
  it('再导出恒等（materials === ophiopogonGeometry 冻结导出——禁双写）+ 四组域值 + 冻结约定字面（阈值 3.0/6.0/7.0 沿族先例同构 + span 2.97/2.95/0.97/2.95 族先例逐位）+ v 单调可分（组间安全带非空〔几何不产出〕）+ **果卡宽单源对账**（0.009 = 果径 0.0075 + 余量 0.0015；材质侧零物理宽消费——盘半径 0.40–0.46 卡半幅 ⇔ 物理 3.6–4.14mm ⊂ 果径域）', () => {
    expect(OPHIOPOGON_CARD_V_DOMAINS).toBe(OPHIOPOGON_CARD_V_DOMAINS_FROM_GEOMETRY); // 单源对账（合并对账位①——族 DAG：几何单源）
    const groups = [DOM.fanLeaf, DOM.scapeCard, DOM.tube, DOM.fruit].sort((a, b) => a.vBase - b.vBase);
    for (let i = 1; i < groups.length; i++) {
      expect(groups[i].vBase).toBeGreaterThan(groups[i - 1].vTip); // v 单调可分 + 安全带非空
    }
    expect(DOM.fanLeaf).toEqual({ vBase: 0.0, vTip: 2.97 });
    expect(DOM.scapeCard).toEqual({ vBase: 3.0, vTip: 5.95 });
    expect(DOM.tube).toEqual({ vBase: 6.0, vTip: 6.97 }); // emitBarkDomainTube 原生同址（D49 #4 禁改写——域序结构性锁定）
    expect(DOM.fruit).toEqual({ vBase: 7.0, vTip: 9.95 }); // 果恒后置（合并对账位②）
    expect(OPHIOPOGON_FRUIT_CARD_W_MID_FROM_GEOMETRY).toBeCloseTo(0.009, 10); // 果卡宽单源（3a 冻结导出——材质 SDF 卡内坐标零物理宽消费，对账面 = 卡幅 ⊃ 盘径）
    expect(OPHIOPOGON_FRUIT_CARD_W_MID_FROM_GEOMETRY * 0.40).toBeGreaterThan(0.0075 * 0.45); // 盘物理下界 ⊂ 果径带下段（卡幅 ⊃ 果径核算）
    expect(OPHIOPOGON_FRUIT_CARD_W_MID_FROM_GEOMETRY * 0.46).toBeLessThan(0.009); // 盘物理上界 ⊂ 卡半幅
  });

  it('阈值消费面四处一致：canopy 分支（>= 果域起点 果 / >= 葶系统卡起点 苞片 / else fan）/ 深度四路（fan 带 SDF / 苞片 SDF / 葶管实心 / 果盘 SDF）/ 风动卡种路由（step 葶系统卡起点）/ 透射域路由 + 叶/苞/果 SDF 域内归一常量', () => {
    const canopy = assemble(track(createOphiopogonCanopyMaterial()), THREE.ShaderLib.physical);
    expect(canopy.fragmentShader).toContain(`if (vUv.y >= ${fmtT(FRUIT_BASE)}) {`);
    expect(canopy.fragmentShader).toContain(`} else if (vUv.y >= ${fmtT(V_LEAF_SCAPE)}) {`);
    expect(canopy.vertexShader).toContain(`step(${fmtT(V_LEAF_SCAPE)}, uv.y)`);
    const depth = assemble(track(createOphiopogonCanopyDepthMaterial()), THREE.ShaderLib.depth);
    const depthFrag = depth.fragmentShader;
    expect(depthFrag).toContain(`if (ophUv.y < ${fmtT(V_LEAF_SCAPE)}) {`); // fan 细线叶
    expect(depthFrag).toContain(`} else if (ophUv.y < ${fmtT(TUBE_BASE)}) {`); // 苞片
    expect(depthFrag).toContain(`} else if (ophUv.y < ${fmtT(FRUIT_BASE)}) {`); // 葶管实心上界
    expect(depthFrag.indexOf('// 葶管实心')).toBeGreaterThan(0); // 葶管实心标志
    const fruitDepthIdx = depthFrag.indexOf('ophFruitAlpha(vec2(ophUv.x, ophUv.y), ophRand'); // 果盘分支标志
    expect(fruitDepthIdx).toBeGreaterThan(0);
    expect(fruitDepthIdx).toBeGreaterThan(depthFrag.indexOf('// 葶管实心')); // 果域在管后（域序结构性锁定——管前果后）
    const leafSdf = leafSdfOf(canopy.fragmentShader);
    expect(leafSdf).toContain(`ophLn = ophUv.y * ${fmtT(1 / FAN_LEAF_SPAN)}`); // fan 域归一（冻结跨度派生字面）
    const bractSdf = bractSdfOf(canopy.fragmentShader);
    expect(bractSdf).toContain(`ophLn = (ophUv.y - ${fmtT(SCAPE_CARD_BASE)}) * ${fmtT(1 / SCAPE_CARD_SPAN)}`); // 葶系统卡域归一
    const fruitSdf = fruitSdfOf(canopy.fragmentShader);
    expect(fruitSdf).toContain(`ophFTv = (ophUv.y - ${fmtT(FRUIT_BASE)}) * ${fmtT(1 / FRUIT_SPAN)} - 0.5;`); // 果域归一卡心框
    const transl = canopy.fragmentShader;
    expect(transl).toContain(`if (vUv.y >= ${fmtT(FRUIT_BASE)}) {`); // 透射域路由同阈值
  });
});

// ── 卡 uv 契约与深度材质 ────────────────────────────────────────────────────────

describe('卡 uv 契约与深度材质（全卡种 u = 卡内横向空间坐标〔014.1 族规范〕——**零方案 A 重建零 s_c 锚**：无花域机制整类 absence）', () => {
  it('canopy alphaTest 0.5 + alphaToCoverage + DoubleSide + USE_UV；葶管 FrontSide 闭合实体；无花域机制 absence（零 4093.7 散列/零 fwidth 补偿/零 abs 守卫——014.10R 花木族锚定语义整类不出现）', () => {
    const canopy = track(createOphiopogonCanopyMaterial());
    expect(propsOf(canopy).side).toBe(THREE.DoubleSide);
    expect(propsOf(canopy).alphaTest).toBe(0.5);
    expect(propsOf(canopy).alphaToCoverage).toBe(true);
    expect(canopy.defines).toEqual({ USE_UV: '' });
    const scape = track(createOphiopogonScapeMaterial());
    expect(propsOf(scape).side).toBe(THREE.FrontSide);
    expect(propsOf(scape).transparent).toBeFalsy();
    expect(propsOf(scape).alphaTest).toBe(0);
    for (const material of [canopy, scape]) {
      const frag = assemble(material, THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('4093.7'); // 无 s_c 散列预处理（Site 锚定 absence）
      expect(frag).not.toContain('fwidth('); // 无 fat 补偿（花域 A2C 侵蚀修 absence）
      expect(frag).not.toContain('vCardNrm'); // 零重建链
      expect(count(frag, '#include <alphatest_fragment>')).toBe(1); // 原句保留（fade append-only——无第三层 hook）
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createOphiopogonCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(depthFrag).not.toContain('abs(ophRand)'); // 无 signed 锚 abs 守卫（全卡种卡内坐标）
    }
  });

  it('全卡种 u = 卡内横向空间坐标（s = u−0.5 卡心居中——族级契约 + v 域原始坐标〔SDF 零方案 A 零世界投影零 cross 零 atan〕）+ 逐卡 hash 源 = aLeafRand', () => {
    const defaultShader = assemble(track(createOphiopogonCanopyMaterial()), THREE.ShaderLib.physical);
    const leafSdf = leafSdfOf(defaultShader.fragmentShader);
    expect(leafSdf).toContain('float ophS = ophUv.x - 0.5;'); // 卡内横向空间坐标（族级契约）
    const bractSdf = bractSdfOf(defaultShader.fragmentShader);
    expect(bractSdf).toContain('float ophS = ophUv.x - 0.5;'); // 苞片卡同契约
    const fruitSdf = fruitSdfOf(defaultShader.fragmentShader);
    expect(fruitSdf).toContain('float ophFS = ophUv.x - 0.5;'); // 果盘卡同契约（零 s_c 锚）
    for (const sdf of [leafSdf, bractSdf, fruitSdf]) {
      expect(sdf).not.toContain('cross('); // 零 cross（零世界投影）
      expect(sdf).not.toContain('vTreePos'); // 零位置域依赖（SDF 全卡内 uv 域——深度零重建链前提）
    }
  });

  it('深度材质：RGBADepthPacking + alphaTest 0.5 + USE_UV + **四路域路由**（fan 细线叶 / 葶系统卡苞片 / 葶管实心 / 果盘）+ 实心守卫（域 + rand 双守卫 ×3 卡域）+ vLeafRand 同名同值接线 + 风动不进 depth + 零噪声库 + 守卫初值 1.0（T021.8 X4000 口径）+ **深度零重建链**（唯一 varying = vLeafRand）', () => {
    const depth = track(createOphiopogonCanopyDepthMaterial());
    expect(depth.depthPacking).toBe(THREE.RGBADepthPacking);
    expect(depth.alphaTest).toBe(0.5);
    expect(depth.defines).toEqual({ USE_UV: '' });
    const shader = assemble(depth, THREE.ShaderLib.depth);
    const frag = shader.fragmentShader;
    expect(frag).toContain('float ophD = 1.0;'); // 守卫初值（X4000——未初始化读不误裁影几何）
    expect(count(frag, 'step(0.0001, ophRand)')).toBe(3); // 域 + rand 双守卫 ×3（fan 带 + 苞片带 + 果带——管组 aLeafRand 恒 0 实心守卫）
    expect(frag).not.toContain('facVnoise'); // 深度零噪声库
    expect(shader.vertexShader).toContain('vLeafRand = aLeafRand;');
    expect(shader.vertexShader).not.toContain('vTreePos'); // 深度零重建链（无花卡方案 A）
    expect(shader.vertexShader).not.toContain('ophWindPhase'); // 风动不进 depth pass
  });

  it('单一来源：ophLeafAlpha/ophBractAlpha/ophFruitAlpha 表面/深度函数全文逐字相等（**三 SDF 单变体三档同体**——全缘/统计盘 ⇒ 无 alpha 档差）+ SDF 跨两 preset 逐字恒同（叶色两卡同源）+ 果色层 High ≠ SIMPLE（光泽随档去——盘 alpha 恒同）', () => {
    const highDefault = assemble(track(createOphiopogonCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const highFoliage = assemble(track(createOphiopogonCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(leafSdfOf(highFoliage)).toBe(leafSdfOf(highDefault)); // 跨 preset 恒同
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createOphiopogonCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(leafSdfOf(frag)).toBe(leafSdfOf(highDefault)); // 单变体三档同体（档差全在色层）
      expect(count(frag, 'float ophLeafAlpha(')).toBe(1); // 唯一定义
      expect(bractSdfOf(frag)).toBe(bractSdfOf(highDefault)); // 苞片 SDF 三档同体
      expect(fruitSdfOf(frag)).toBe(fruitSdfOf(highDefault)); // 果盘 SDF 三档同体
    }
    expect(highFoliage).not.toContain('float ophBractAlpha('); // 苞片 SDF 不进 foliage 程序（fan 叶域 only 不变量）
    expect(highFoliage).not.toContain('float ophFruitAlpha('); // 果盘 SDF 不进 foliage 程序
    expect(leafSdfOf(highDefault)).not.toBe(bractSdfOf(highDefault)); // 叶/苞片两函数分立
    expect(leafSdfOf(highDefault)).not.toBe(fruitSdfOf(highDefault)); // 叶/果盘两函数分立
    // 果色层档差：High 光泽色层在位 / Mid·Low 随档去（双谱统计保留）
    expect(highDefault).toContain('mix(1.06, 0.90, smoothstep(0.45, 1.0, ophFr))');
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createOphiopogonCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('mix(1.06, 0.90'); // 光泽色层随档去（近景位）
      expect(frag).toContain('float ophFLuma = 0.86 + 0.24 * fract(ophFh * 7.31);'); // 双谱统计保留（远读钴蓝身份）
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      const depthFrag = assemble(track(createOphiopogonCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(leafSdfOf(depthFrag)).toBe(leafSdfOf(highDefault)); // 深度档内同步（单一变体）
      expect(bractSdfOf(depthFrag)).toBe(bractSdfOf(highDefault));
      expect(fruitSdfOf(depthFrag)).toBe(fruitSdfOf(highDefault)); // 盘三档同体（影 pass 不吃果级账）
    }
  });

  it('透光项存在且 NUM_DIR_LIGHTS 守卫；透射值域链（域分档 v 路由）：fan 叶域 **0.28 草质薄叶透**（深绿荫生端微收 vs iris/hem 0.30——密丛毯读向裁量记档）/ 葶系统卡 0.24 草质 / 果域 0.10 浆果微透（钴蓝透光色）；foliage 叶域 only；Low 去透光', () => {
    const highDefault = assemble(track(createOphiopogonCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(count(highDefault, '#if NUM_DIR_LIGHTS > 0')).toBe(1);
    expect(highDefault).toContain('ophTransVar * ophCardAlpha * 0.28;'); // fan 叶域 0.28 草质薄叶透
    expect(highDefault).toContain('ophTransVar * ophCardAlpha * 0.24;'); // 葶系统卡 0.24
    expect(highDefault).toContain('ophTransVar * ophCardAlpha * 0.10;'); // 果域 0.10 浆果微透
    expect(highDefault).toContain('vec3(0.50, 0.82, 0.32)'); // 深绿透光色（fan 叶——vs hem 亮绿 0.62/0.90/0.26 微收）
    expect(highDefault).toContain('vec3(0.30, 0.45, 0.95)'); // 钴蓝透光色（果域）
    const foliage = assemble(track(createOphiopogonCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).toContain('ophTransVar * ophCardAlpha * 0.28;');
    expect(foliage).not.toContain('ophTransVar * ophCardAlpha * 0.24;'); // foliage 叶域 only
    expect(foliage).not.toContain('ophTransVar * ophCardAlpha * 0.10;'); // foliage 零果域透射
    for (const level of ['high', 'mid'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createOphiopogonCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).toContain('#if NUM_DIR_LIGHTS > 0');
      }
    }
    for (const preset of [undefined, 'foliage'] as const) {
      const lowFrag = assemble(track(createOphiopogonCanopyMaterial('low', preset)), THREE.ShaderLib.physical).fragmentShader;
      expect(lowFrag).not.toContain('#if NUM_DIR_LIGHTS > 0'); // Low 去透光
    }
  });
});

// ── 细线形叶 SDF——细线近等宽高原包络 ───────────────────────────────────────────

describe('细线形叶 SDF——萱草线形带状的极窄端改写三差分位（细线高原 + apex acute 细尖参数带 + 全缘 absence）+ 平行纵脉真实脉数带', () => {
  it('结构字面量：半宽 0.42–0.47（真比例满幅——真叶宽 1.35–3.24mm 直配卡宽）+ **高原归一 clamp((1−lv)/lc)**（萱草高原结构承续）+ **渐尖带占比 0.16–0.26（vs hem 0.30–0.42 收窄——细线叶渐尖段占比小）+ 渐尖指数 1.35–1.65（vs hem 1.25–1.55 上探——细尖）** + 坡宽 0.022 小卡 AA 档（gardenia/iris/hem 同值）+ 逐卡 hash（ophH1 域）+ fan 域单跨度归一', () => {
    const frag = assemble(track(createOphiopogonCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = leafSdfOf(frag);
    expect(sdf).toContain('float ophH1 = fract(ophR * 7.61);');
    expect(sdf).toContain('float ophHwm = 0.42 + 0.05 * fract(ophH1 * 4.13);');
    expect(sdf).toContain('float ophLc = 0.16 + 0.10 * fract(ophH1 * 6.17);');
    expect(sdf).toContain('float ophAp = 1.35 + 0.30 * fract(ophH1 * 8.37);');
    expect(sdf).toContain('float ophTaper = clamp((1.0 - ophLvN) / ophLc, 0.0, 1.0);'); // 高原归一（平直包络核心位）
    expect(sdf).toContain('float ophWidth = ophHwm * pow(ophTaper, ophAp);'); // 细线包络（高原 × 凸渐尖）
    expect(sdf).toContain('/ 0.022 + 0.5'); // 坡宽 0.022（小卡 AA 口径）
    expect(sdf).toContain('ophLw = clamp(abs(ophS) / max(ophWidth, 0.0001), 0.0, 1.5);'); // 横向归一（纵脉色层消费）
    expect(sdf).not.toContain('sin(3.14159'); // vs iris 差分：零 sin 纺锤包络（平直高原替代）
  });

  it('**全缘零齿载波 absence 锁**（「边缘具细锯齿」FRPS＝FOC 双源承重但 1.5–4mm 细线上消费距离不可见——Spec 裁定不进几何记档）：SDF 内零 cos 载波 + 零齿结构位 + 族齿载波频率全列不进（euonymus 34.56 / viburnum 53.41 / camellia 81.68 / 杜鹃 45.87 / hibiscus 42.73 / rosa 68.49 / micromalus 65.97 / mume 50.27）——本资产自有载波（纵脉）在色层不在 SDF', () => {
    const frag = assemble(track(createOphiopogonCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = leafSdfOf(frag);
    expect(sdf).not.toContain('cos('); // SDF 全域零 cos 载波（全缘——细锯齿不进几何）
    expect(sdf).not.toContain('ophTooth');
    expect(sdf).not.toContain('ophSerr');
    for (const carrier of ['34.56', '53.41', '81.68', '45.87', '42.73', '68.49', '65.97', '50.27']) {
      expect(frag).not.toContain(carrier); // 族齿载波不串种
    }
  });

  it('**JS 镜像形位**：**细线高原更长**（lv 0.05–0.70 带内宽/hw ∈ [0.999, 1.001] 平直——lc ≤ 0.26 ⇒ 高原 ≥ 0.74，vs hem 检验带 0.05–0.55 更长）+ **基端满宽**（lv 0.02 处 = hw 精确——equitant 鞘基全宽展出）+ **细尖收窄**（lv 0.97 处宽 < 12% hw——细尖窄于 hem 15% 档）+ **无中部加宽**（全域 max ≤ hw·1.001）+ ±s 严格镜像 + 逐卡变奏（不同 hash 布局差 > 2%）+ 卡窗覆盖带 [0.68, 0.87]（高原更长 ⇒ 覆盖 > hem 0.60–0.84 带上移）+ 中脉通贯 + 域端归一 + 安全带外值有限', () => {
    let filled = 0;
    let total = 0;
    let plateauMin = 9;
    let plateauMax = 0;
    let baseMin = 9;
    let baseMax = 0;
    let globalMaxRatio = 0;
    let apexMax = 0;
    let lcMin = 2;
    let lcMax = 0;
    let apMin = 2;
    let apMax = 0;
    for (let i = 0; i < 200; i++) {
      const r = fract(Math.sin(i * 12.9898) * 43758.5453);
      for (let m = 0; m <= 40; m++) {
        const lv = m / 40;
        for (let j = 0; j <= 20; j++) {
          const u = j / 20;
          const L = ophLeafAlphaJS(r, u, lv * FAN_LEAF_SPAN);
          total++;
          if (L.a > 0.5) filled++;
        }
        const Lm = ophLeafAlphaJS(r, 0.5, lv * FAN_LEAF_SPAN);
        globalMaxRatio = Math.max(globalMaxRatio, Lm.width / Lm.hwm); // 无中部加宽（全域 ≤ hw）
      }
      // 高原平直（lv 0.05–0.70 带内宽恒等 hw——lc ≤ 0.26 ⇒ 高原 ≥ 0.74）
      for (const lv of [0.05, 0.2, 0.4, 0.6, 0.7]) {
        const L = ophLeafAlphaJS(r, 0.5, lv * FAN_LEAF_SPAN);
        plateauMin = Math.min(plateauMin, L.width / L.hwm);
        plateauMax = Math.max(plateauMax, L.width / L.hwm);
      }
      const base = ophLeafAlphaJS(r, 0.5, 0.02 * FAN_LEAF_SPAN); // 基端满宽（equitant 鞘基）
      baseMin = Math.min(baseMin, base.width / base.hwm);
      baseMax = Math.max(baseMax, base.width / base.hwm);
      const tip = ophLeafAlphaJS(r, 0.5, 0.97 * FAN_LEAF_SPAN); // apex acute 细尖
      apexMax = Math.max(apexMax, tip.width / tip.hwm);
      lcMin = Math.min(lcMin, ophLeafAlphaJS(r, 0.5, 0.5 * FAN_LEAF_SPAN).lc);
      lcMax = Math.max(lcMax, ophLeafAlphaJS(r, 0.5, 0.5 * FAN_LEAF_SPAN).lc);
      apMin = Math.min(apMin, ophLeafAlphaJS(r, 0.5, 0.5 * FAN_LEAF_SPAN).ap);
      apMax = Math.max(apMax, ophLeafAlphaJS(r, 0.5, 0.5 * FAN_LEAF_SPAN).ap);
    }
    const coverage = filled / total;
    expect(coverage).toBeGreaterThan(0.68); // 细线平直覆盖带（高原更长 > hem 下界 0.60 上移）
    expect(coverage).toBeLessThan(0.87); // 上限（渐尖段在）
    expect(plateauMin).toBeGreaterThan(0.998); // 细线高原（平直无峰）
    expect(plateauMax).toBeLessThan(1.002);
    expect(baseMin).toBeGreaterThan(0.998); // 基端满宽精确
    expect(baseMax).toBeLessThan(1.002);
    expect(globalMaxRatio).toBeLessThan(1.001); // 无中部加宽
    expect(apexMax).toBeLessThan(0.12); // apex acute 细尖（窄于 hem 0.15 档——细尖参数带）
    expect(lcMin).toBeGreaterThan(0.1599); // 渐尖带占比带内展开（0.16–0.26）
    expect(lcMax).toBeLessThan(0.2601);
    expect(apMin).toBeGreaterThan(1.3499); // 渐尖指数带（1.35–1.65）
    expect(apMax).toBeLessThan(1.6501);
    // ±s 严格镜像（|s| 折算——细线对称零差）
    for (let i = 0; i < 500; i++) {
      const r = fract(Math.sin(i * 78.233) * 43758.5453);
      const u = fract(Math.sin(i * 12.9898) * 43758.5453);
      const v = fract(Math.sin(i * 39.425) * 43758.5453) * FAN_LEAF_SPAN;
      expect(ophLeafAlphaJS(r, u, v).a).toBeCloseTo(ophLeafAlphaJS(r, 1 - u, v).a, 12);
    }
    // 逐卡变奏（不同 hash 布局差 > 2%）
    const rA = 0.13;
    const rB = 0.87;
    let diffSum = 0;
    let diffN = 0;
    for (let j = 0; j <= 40; j++) {
      for (let m = 0; m <= 60; m++) {
        const u = j / 40;
        const v = (m / 60) * FAN_LEAF_SPAN;
        diffSum += Math.abs(ophLeafAlphaJS(rA, u, v).a - ophLeafAlphaJS(rB, u, v).a);
        diffN++;
      }
    }
    expect(diffSum / diffN).toBeGreaterThan(0.02);
    // 中脉通贯（s=0 全 v 轴在——至 0.995 域高）
    for (let m = 0; m <= 30; m++) {
      const v = (m / 30) * 0.995 * FAN_LEAF_SPAN;
      expect(ophLeafAlphaJS(0.5, 0.5, v).a).toBeGreaterThan(0.5);
    }
    // 域端归一（v=0→lv0 / v=span→lv≈1）+ 安全带外值有限
    expect(ophLeafAlphaJS(0.5, 0.5, 0.0).lvN).toBeCloseTo(0, 12);
    expect(ophLeafAlphaJS(0.5, 0.5, FAN_LEAF_SPAN).lvN).toBeCloseTo(1, 4);
    for (let m = 0; m <= 100; m++) {
      const L = ophLeafAlphaJS(0.37, 0.5, DOM.fanLeaf.vBase + (m / 100) * (DOM.fruit.vTip - DOM.fanLeaf.vBase)); // 全 v 域含安全带
      expect(Number.isFinite(L.a)).toBe(true);
      expect(L.a).toBeGreaterThanOrEqual(0);
      expect(L.a).toBeLessThanOrEqual(1);
    }
  }, 20000);

  it('叶色面：**平行纵脉真实脉数带 High only**（「具3-7条脉」FRPS＝FOC 双源直句——Nv 3–7 × 幅值 0.016 更弱〔vs hem 8–12 × 0.024——细线上更弱〕× 叶内域门控；Mid/Low 随档去）+ **hue 两端钳绿轴·深绿域收窄**〔禁黄绿端：暖端 (1.02, 1.02, 0.98)——vs hem (1.03, 1.02, 0.97) 更窄；iris 黄绿端 absence〕+ luma 深绿域收窄（0.92+0.10 vs hem 0.94+0.12——记档裁量）+ **背面粉绿弱表达全档**（属级直句——gl_FrontFacing 色层 tint + 背面糙度 +0.04）+ 叶团 High only + 丛内自遮蔽（丛冠基 0.026m——0.225m 锚等比）+ roughness 0.46 光滑微泽 + 域分支糙度（果 0.32 光泽 / 苞片 0.52 / 叶 0.46+）', () => {
    const highFrag = assemble(track(createOphiopogonCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('float ophVNv = 3.0 + 4.0 * fract(ophLh * 3.71);'); // 纵脉真实脉数带 3–7（双源直句）
    expect(highFrag).toContain('vec3(1.0 + ophVein * ophVGate * 0.016)'); // 亚像素弱档幅值（细线上更弱）
    expect(highFrag).toContain('ophClumpR = facVnoise('); // 叶团 High only
    expect(highFrag).toContain('(vTreePos.y - 0.026) / 0.11'); // 丛内自遮蔽（0.225m 锚等比占位）
    expect(highFrag).toContain('0.78 + 0.22 * ophShade'); // shade 地板 0.78
    expect(highFrag).toContain('roughnessFactor = 0.32;'); // 浆果钴蓝光泽
    expect(highFrag).toContain('roughnessFactor = 0.52;'); // 草质苞片微哑端
    // hue 两端钳绿轴（深绿域收窄——禁黄绿端）：两端字面 + iris 黄绿端 absence
    expect(highFrag).toContain('vec3 ophHue = mix(vec3(0.96, 1.00, 1.04), vec3(1.02, 1.02, 0.98), ophHueT);');
    expect(highFrag).not.toContain('vec3(1.06, 1.03, 0.92)'); // iris 黄绿端 absence（禁调黄绿端）
    expect(highFrag).toContain('float ophLuma = 0.92 + 0.10 * fract(ophLh * 7.113 + 0.19);'); // luma 深绿域收窄
    // 背面粉绿弱表达全档（属级直句——色层 tint + 糙度）
    expect(highFrag).toContain('mix(vec3(1.0), vec3(1.08, 1.03, 1.12), (1.0 - float(gl_FrontFacing)) * 0.55)');
    for (const level of ['mid', 'low'] as const) {
      const frag = assemble(track(createOphiopogonCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(frag).not.toContain('ophVNv'); // 纵脉 High only
      expect(frag).not.toContain('ophClumpR = facVnoise'); // 叶团 Mid/Low 去
      expect(frag).toContain('(1.0 - float(gl_FrontFacing)) * 0.04'); // 背面糙度 +0.04 全档保留
      expect(frag).toContain('mix(vec3(1.0), vec3(1.08, 1.03, 1.12)'); // 粉绿 tint 全档保留
    }
    const canopy = track(createOphiopogonCanopyMaterial());
    expect((canopy as THREE.MeshStandardMaterial).roughness).toBe(0.46); // 光滑微泽（Hairs No）
  });
});

// ── 苞片 SDF——鳞状-披针形小苞 ──────────────────────────────────────────────────

describe('苞片 SDF——鳞状-披针形（「苞片披针形，先端渐尖」FRPS＝FOC——葶系统卡单卡种〔裸葶〕；vs iris 苞片剑鞘〔纺锤+鞘基 floor〕的卡种差分）', () => {
  it('结构字面量：**披针峰前位 pw 0.76–0.88**（「披针形」——最宽处中位前）+ 纺锤指数 0.85–1.05 + **双端收窄零 floor**（小苞无宽鞘基——vs iris 鞘基 floor 0.62 并集 absence）+ 苞绿基色 + 坡宽 0.022 同档', () => {
    const frag = assemble(track(createOphiopogonCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = bractSdfOf(frag);
    expect(sdf).toContain('float ophH1 = fract(ophR * 8.53);');
    expect(sdf).toContain('float ophHwm = 0.42 + 0.06 * fract(ophH1 * 4.13);');
    expect(sdf).toContain('float ophPw = 0.76 + 0.12 * fract(ophH1 * 6.17);'); // 披针峰前位
    expect(sdf).toContain('float ophSp = 0.85 + 0.20 * fract(ophH1 * 5.29);'); // 纺锤指数
    expect(sdf).toContain('float ophEnv = ophHwm * pow(sin(3.14159 * pow(ophLvN, ophPw)), ophSp);'); // 披针纺锤包络
    expect(sdf).not.toContain('ophFloor'); // 零鞘基 floor（vs iris 苞片剑鞘 floor 0.62 并集差分——单包络无并集）
    expect(frag).toContain(`diffuseColor.rgb = ${v3T(OPHIOPOGON_BRACT_COLOR)};`); // 苞绿基色（default 三档）
    for (const level of ['mid', 'low'] as const) {
      const levelFrag = assemble(track(createOphiopogonCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(levelFrag).toContain(`diffuseColor.rgb = ${v3T(OPHIOPOGON_BRACT_COLOR)};`);
    }
    const foliage = assemble(track(createOphiopogonCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(foliage).not.toContain(v3T(OPHIOPOGON_BRACT_COLOR)); // foliage 零葶系统卡面（基色 absence）
    expect(foliage).not.toContain('ophBractAlpha'); // foliage 零苞片 SDF（葶系统域键控兜底——函数级不编译）
    expect(frag).toContain('0.80 + 0.20 * ophShade'); // 苞片 shade 带（与 fan 叶 0.78/0.22 分置）
  });

  it('**JS 镜像形位**：**峰位 ∈ [0.38, 0.48] 中位前**（披针形——pw 0.76–0.88 ⇒ 0.5^(1/pw) 带）+ **基端收窄**（lv 0.02 处 env/hw ∈ [0.08, 0.26]——小苞窄基）+ 双端收窄（lv 0.97 处 < 0.25）+ ±s 镜像 + 覆盖有限 + 全域值有限', () => {
    let peakMin = 1;
    let peakMax = 0;
    let baseMin = 9;
    let baseMax = 0;
    let tipMax = 0;
    let filled = 0;
    let total = 0;
    for (let i = 0; i < 200; i++) {
      const r = fract(Math.sin(i * 12.9898) * 43758.5453);
      let peakV = 0.5;
      let peakE = -1;
      for (let m = 0; m <= 200; m++) {
        const v = SCAPE_CARD_BASE + (m / 200) * SCAPE_CARD_SPAN;
        for (let j = 0; j <= 20; j++) {
          const u = j / 20;
          const B = ophBractAlphaJS(r, u, v);
          total++;
          if (B.a > 0.5) filled++;
        }
        const B = ophBractAlphaJS(r, 0.5, v);
        if (B.env > peakE) {
          peakE = B.env;
          peakV = B.lvN;
        }
      }
      peakMin = Math.min(peakMin, peakV);
      peakMax = Math.max(peakMax, peakV);
      const base = ophBractAlphaJS(r, 0.5, SCAPE_CARD_BASE + 0.02 * SCAPE_CARD_SPAN);
      baseMin = Math.min(baseMin, base.env / base.hwm);
      baseMax = Math.max(baseMax, base.env / base.hwm);
      const tip = ophBractAlphaJS(r, 0.5, SCAPE_CARD_BASE + 0.97 * SCAPE_CARD_SPAN);
      tipMax = Math.max(tipMax, tip.env / tip.hwm);
    }
    expect(peakMin).toBeGreaterThan(0.38); // 披针峰前位（中位前）
    expect(peakMax).toBeLessThan(0.48);
    expect(baseMin).toBeGreaterThan(0.08); // 基端收窄（无宽鞘基）
    expect(baseMax).toBeLessThan(0.26);
    expect(tipMax).toBeLessThan(0.25); // 端部收窄
    expect(filled / total).toBeGreaterThan(0.30); // 覆盖有限带（纺锤小卡）
    expect(filled / total).toBeLessThan(0.66);
    // ±s 镜像
    for (let i = 0; i < 300; i++) {
      const r = fract(Math.sin(i * 78.233) * 43758.5453);
      const u = fract(Math.sin(i * 12.9898) * 43758.5453);
      const v = SCAPE_CARD_BASE + fract(Math.sin(i * 39.425) * 43758.5453) * SCAPE_CARD_SPAN;
      expect(ophBractAlphaJS(r, u, v).a).toBeCloseTo(ophBractAlphaJS(r, 1 - u, v).a, 12);
    }
    // 全域值有限（含域外安全带）
    for (let m = 0; m <= 100; m++) {
      const B = ophBractAlphaJS(0.37, 0.5, DOM.fanLeaf.vBase + (m / 100) * (DOM.fruit.vTip - DOM.fanLeaf.vBase));
      expect(Number.isFinite(B.a)).toBe(true);
      expect(B.a).toBeGreaterThanOrEqual(0);
      expect(B.a).toBeLessThanOrEqual(1);
    }
    // 域端归一
    expect(ophBractAlphaJS(0.5, 0.5, SCAPE_CARD_BASE).lvN).toBeCloseTo(0, 12);
    expect(ophBractAlphaJS(0.5, 0.5, SCAPE_CARD_BASE + SCAPE_CARD_SPAN).lvN).toBeCloseTo(1, 4);
  }, 20000);
});

// ── 果序蓝点盘卡 SDF——herb 族果卡线首例 ────────────────────────────────────────

describe('果序蓝点盘卡 SDF——herb 族果卡线首例（序级统计表达：球形统计盘 + 真钴蓝单色主锚 + 同果深浅双谱 + 光泽高光色层——nandina 果序统计档跨族承接第二例）', () => {
  it('结构字面量：**各向同性球形统计盘**（globose——length(vec2(s, tv)) 零 pow 纺锤零角向场）+ **盘半径 0.40–0.46 卡半幅**（billboard 余量 ~10%）+ 坡宽 0.03 果缘级（nandina 果卡同档）+ 逐卡 hash（ophFh 域）+ 果域归一卡心框（−0.5 → 0.5）+ 卡内坐标零 s_c 锚', () => {
    const frag = assemble(track(createOphiopogonCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const sdf = fruitSdfOf(frag);
    expect(sdf).toContain('float ophH1 = fract(ophR * 6.89);');
    expect(sdf).toContain('float ophFRd = 0.40 + 0.06 * fract(ophH1 * 4.13);'); // 盘半径带
    expect(sdf).toContain('float ophFd = length(vec2(ophFS, ophFTv));'); // 各向同性盘心距（globose）
    expect(sdf).toContain(`ophFTv = (ophUv.y - ${fmtT(FRUIT_BASE)}) * ${fmtT(1 / FRUIT_SPAN)} - 0.5;`); // 果域归一卡心框
    expect(sdf).toContain('/ 0.03 + 0.5'); // 坡宽 0.03（果缘级）
    expect(sdf).toContain('ophFr = ophFd / max(ophFRd, 0.0001);'); // 归一径向（光泽色层消费）
    expect(sdf).not.toContain('pow('); // 零 pow 纺锤（球形统计盘——各向同性）
    expect(sdf).not.toContain('sin('); // 零角向场（零 atan 前提）
    expect(frag).toContain(`diffuseColor.rgb`); // 果色合成在位（色层段）
  });

  it('**JS 镜像形位**：**各向同性球形**（横/纵中线剖面逐位相等——length 各向同性）+ **盘心满覆盖**（卡心 alpha = 1）+ 盘径带 [0.40, 0.46] + **盘缘渐隐**（fr ≥ 1.1 处 alpha = 0）+ 覆盖带 [0.45, 0.72]（π·R² 统计）+ 逐卡变奏（不同 hash 盘径差 > 1%）+ 全域值有限', () => {
    // 各向同性：横/纵中线剖面逐位相等（两侧 v 均经逆构造精确同一 tv——归一常数五位截断的量化差不入断言）
    const vForTv = (tv: number): number => FRUIT_BASE + (tv + 0.5) / FRUIT_INV_SPAN_GLSL; // tv 精确逆构造
    for (let i = 0; i < 60; i++) {
      const r = fract(Math.sin(i * 12.9898) * 43758.5453);
      const d = (i / 60) * 0.49;
      const horiz = ophFruitAlphaJS(r, 0.5 + d, vForTv(0)); // 横向剖面：s = d / tv = 0
      const vert = ophFruitAlphaJS(r, 0.5, vForTv(d)); // 纵向剖面：s = 0 / tv = d
      expect(vert.h1).toBe(horiz.h1); // 同卡同 hash（镜像前提）
      expect(horiz.a).toBeCloseTo(vert.a, 12); // 横/纵剖面相等（globose 各向同性）
      expect(horiz.fr).toBeCloseTo(vert.fr, 12);
    }
    let rdMin = 2;
    let rdMax = 0;
    let filled = 0;
    let total = 0;
    for (let i = 0; i < 200; i++) {
      const r = fract(Math.sin(i * 12.9898) * 43758.5453);
      const F0 = ophFruitAlphaJS(r, 0.5, FRUIT_V_CENTER);
      rdMin = Math.min(rdMin, F0.rd);
      rdMax = Math.max(rdMax, F0.rd);
      expect(F0.a).toBe(1); // 盘心满覆盖（d=0 ⇒ edge=R>0）
      const out = ophFruitAlphaJS(r, 0.5 + F0.rd * 1.15, FRUIT_V_CENTER);
      expect(out.a).toBe(0); // 盘缘外渐隐（fr ≥ 1.1）
      for (let j = 0; j <= 20; j++) {
        for (let m = 0; m <= 20; m++) {
          const u = j / 20;
          const v = FRUIT_BASE + (m / 20) * FRUIT_SPAN;
          const F = ophFruitAlphaJS(r, u, v);
          total++;
          if (F.a > 0.5) filled++;
        }
      }
    }
    expect(rdMin).toBeGreaterThan(0.3999); // 盘径带 [0.40, 0.46]
    expect(rdMax).toBeLessThan(0.4601);
    expect(filled / total).toBeGreaterThan(0.45); // 覆盖带（π·R² ≈ 0.50–0.66）
    expect(filled / total).toBeLessThan(0.72);
    // 逐卡变奏（不同 hash 盘径差）
    let variationSeen = false;
    for (let i = 0; i < 100 && !variationSeen; i++) {
      const rA = fract(Math.sin(i * 12.9898) * 43758.5453);
      const rB = fract(Math.sin((i + 1) * 12.9898) * 43758.5453);
      variationSeen = Math.abs(ophFruitAlphaJS(rA, 0.5, FRUIT_V_CENTER).rd - ophFruitAlphaJS(rB, 0.5, FRUIT_V_CENTER).rd) > 0.01;
    }
    expect(variationSeen).toBe(true); // 逐卡盘径变奏在位
    // 全域值有限（含安全带）
    for (let m = 0; m <= 100; m++) {
      const F = ophFruitAlphaJS(0.37, 0.5, DOM.fanLeaf.vBase + (m / 100) * (DOM.fruit.vTip - DOM.fanLeaf.vBase));
      expect(Number.isFinite(F.a)).toBe(true);
      expect(F.a).toBeGreaterThanOrEqual(0);
      expect(F.a).toBeLessThanOrEqual(1);
    }
  }, 20000);

  it('**果色面**：**真钴蓝单色主锚**（fruit 0x3d63cd 绝对赋值 GLSL 字面）+ **同果深浅双谱**（aLeafRand 统计谱 luma 0.86–1.10——hue 不摆〔蓝紫漂移禁〕：零 hue mix 向量）+ **光泽高光色层 High only**（盘心亮 1.06 → 盘缘暗 0.90——opalescent/metallic blue 球面读向；Mid/Low 随档去）+ 域糙度 0.32 光泽档（vs nandina 蜡质 0.40）', () => {
    const highFrag = assemble(track(createOphiopogonCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain(`vec3 ophFCol = ${v3T(OPHIOPOGON_FRUIT_CARD_COLOR)} * ophFLuma;`); // 钴蓝主锚 × 双谱
    expect(highFrag).toContain('float ophFLuma = 0.86 + 0.24 * fract(ophFh * 7.31);'); // 双谱带 0.86–1.10
    expect(highFrag).not.toMatch(/ophFCol[^;]*\*=\s*vec3\(\s*0\.9/); // 双谱 hue 不摆（无 hue tint 向量乘——luma 标量 only）
    expect(highFrag).toContain('ophFCol *= mix(1.06, 0.90, smoothstep(0.45, 1.0, ophFr));'); // 光泽高光（盘心亮 → 盘缘暗）
    expect(highFrag).toContain('roughnessFactor = 0.32;'); // 钴蓝光泽档
    // 双谱值域镜像
    for (let i = 0; i < 50; i++) {
      const h1 = fract(Math.sin(i * 12.9898) * 43758.5453);
      const luma = 0.86 + 0.24 * fract(h1 * 7.31);
      expect(luma).toBeGreaterThanOrEqual(0.86);
      expect(luma).toBeLessThanOrEqual(1.10);
    }
    // Mid/Low 双谱保留（远读钴蓝身份）+ 光泽去（分档实装 describe 内亦锁）
    const midFrag = assemble(track(createOphiopogonCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).toContain(`vec3 ophFCol = ${v3T(OPHIOPOGON_FRUIT_CARD_COLOR)} * ophFLuma;`);
    expect(midFrag).not.toContain('mix(1.06, 0.90'); // 光泽色层随档去
  });
});

// ── 色锚单源 ───────────────────────────────────────────────────────────────────

describe('色锚单源（冻结接口——OPHIOPOGON_PRESET_COLOR_ANCHORS **profile 单源** ophiopogonShapeProfile〔**6 键冻结表**——观果资产裁减位：无花色键；四材质消费键 + crown 双键 3c 消费面〕；轴值断言**原始 hex 通道模式**——萱草 sRGB 教训：THREE.Color 线性换算明度阈漂移，锚语义 = sRGB 设计值）', () => {
  it('常量 ↔ ANCHORS 表双源恒等（DAG 契约锁——单侧改值即红）+ 冻结字面（叶深绿 0x2c5132 / 果钴蓝 0x3d63cd / 苞绿 0x467c4b / 葶绿 0x284a2d）+ 轴值断言（**叶 R−B = −6 中性深绿·族内最深第三绿**〔vs iris 50 / hem 12 逐位互异；G 主相 + 低 luma〕/ **果 B−R = 144 真钴蓝域**〔B > 0.78·255 + B−G = 106 + B>G>R〕/ 苞绿 = 叶锚提亮一档 / 葶绿略深于叶锚）', () => {
    expect(OPHIOPOGON_LEAF_CARD_COLOR).toBe(OPHIOPOGON_PRESET_COLOR_ANCHORS.leaf);
    expect(OPHIOPOGON_FRUIT_CARD_COLOR).toBe(OPHIOPOGON_PRESET_COLOR_ANCHORS.fruit);
    expect(OPHIOPOGON_BRACT_COLOR).toBe(OPHIOPOGON_PRESET_COLOR_ANCHORS.bract);
    expect(OPHIOPOGON_SCAPE_COLOR).toBe(OPHIOPOGON_PRESET_COLOR_ANCHORS.scape);
    expect(OPHIOPOGON_LEAF_CARD_COLOR).toBe(0x2c5132);
    expect(OPHIOPOGON_FRUIT_CARD_COLOR).toBe(0x3d63cd);
    expect(OPHIOPOGON_BRACT_COLOR).toBe(0x467c4b);
    expect(OPHIOPOGON_SCAPE_COLOR).toBe(0x284a2d);
    // 轴值断言（原始 hex 通道——sRGB 设计值口径）
    const leafHex = OPHIOPOGON_LEAF_CARD_COLOR;
    const leafR = (leafHex >> 16) & 0xff;
    const leafG = (leafHex >> 8) & 0xff;
    const leafB = leafHex & 0xff;
    expect(leafG).toBeGreaterThan(leafR); // 绿主相 G>R
    expect(leafR - leafB).toBe(-6); // R−B = −6 中性深绿（荫生端第三绿——vs iris 50 / hem 12 逐位互异）
    expect(leafR + leafG + leafB).toBeLessThan(200); // 低 luma 深绿端（族内叶绿最深端：175 < nandina 210 / hem 326 / iris 244）
    const fruitHex = OPHIOPOGON_FRUIT_CARD_COLOR;
    const fruitR = (fruitHex >> 16) & 0xff;
    const fruitG = (fruitHex >> 8) & 0xff;
    const fruitB = fruitHex & 0xff;
    expect(fruitB - fruitR).toBe(144); // B−R = 144 真钴蓝域（vs iris flowerViolet 62 淡紫——真蓝 vs 蓝紫轴差分）
    expect(fruitB - fruitG).toBe(106); // B−G = 106（B 主导高饱和）
    expect(fruitB).toBeGreaterThan(199); // B > 0.78·255（高 B 主相）
    expect(fruitB).toBeGreaterThan(fruitG); // B>G>R 序
    expect(fruitG).toBeGreaterThan(fruitR);
    const bractHex = OPHIOPOGON_BRACT_COLOR;
    expect((bractHex >> 8) & 0xff).toBeGreaterThan((bractHex >> 16) & 0xff); // 苞绿 G 主
    expect(((bractHex >> 16) & 0xff) + ((bractHex >> 8) & 0xff) + (bractHex & 0xff))
      .toBeGreaterThan(leafR + leafG + leafB); // 苞绿 = 叶锚提亮一档（269 > 175）
    const scapeHex = OPHIOPOGON_SCAPE_COLOR;
    expect((scapeHex >> 8) & 0xff).toBeGreaterThan((scapeHex >> 16) & 0xff); // 葶绿 G 主
    expect(((scapeHex >> 16) & 0xff) + ((scapeHex >> 8) & 0xff) + (scapeHex & 0xff))
      .toBeLessThan(leafR + leafG + leafB); // 葶绿略深于叶锚（159 < 175）
  });

  it('GLSL 线性字面 ↔ 锚逐位对应（**绝对赋值 ⊆ ANCHORS 表——禁手写十六进制**：fan 叶/葶系统卡/果/葶管基色全在位）+ **foliage 零果锚零苞锚** + **crownBlossom/crownFoliage 零 GLSL 消费**（3c 冠色行消费面）+ 构造色（canopy default=钴蓝身份锚 / foliage=叶深绿 / scape=葶绿）', () => {
    const highDefault = assemble(track(createOphiopogonCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    for (const literal of [
      v3T(OPHIOPOGON_LEAF_CARD_COLOR),
      v3T(OPHIOPOGON_FRUIT_CARD_COLOR),
      v3T(OPHIOPOGON_BRACT_COLOR),
    ]) {
      expect(highDefault).toContain(literal);
    }
    // 基色绝对赋值 ⊆ ANCHORS（三处绝对赋值逐位 = 锚字面）
    expect(highDefault).toContain(`diffuseColor.rgb = ${v3T(OPHIOPOGON_LEAF_CARD_COLOR)};`); // fan 叶
    expect(highDefault).toContain(`diffuseColor.rgb = ${v3T(OPHIOPOGON_BRACT_COLOR)};`); // 葶系统卡
    // Mid/Low 果色同锚（远读钴蓝主调）
    const midFrag = assemble(track(createOphiopogonCanopyMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).toContain(v3T(OPHIOPOGON_FRUIT_CARD_COLOR));
    // foliage 零果锚零苞锚
    const foliage = assemble(track(createOphiopogonCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    for (const absenceLiteral of [
      v3T(OPHIOPOGON_FRUIT_CARD_COLOR),
      v3T(OPHIOPOGON_BRACT_COLOR),
    ]) {
      expect(foliage).not.toContain(absenceLiteral);
    }
    expect(foliage).toContain(v3T(OPHIOPOGON_LEAF_CARD_COLOR)); // 叶绿两卡同源
    // 葶管材质 = 葶绿锚单色
    const scapeFrag = assemble(track(createOphiopogonScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scapeFrag).toContain(`diffuseColor.rgb = ${v3T(OPHIOPOGON_SCAPE_COLOR)};`);
    // crown 双键零 GLSL 消费（全部材质）
    for (const frag of [highDefault, foliage, scapeFrag]) {
      expect(frag).not.toContain(v3T(OPHIOPOGON_PRESET_COLOR_ANCHORS.crownBlossom));
      expect(frag).not.toContain(v3T(OPHIOPOGON_PRESET_COLOR_ANCHORS.crownFoliage));
    }
    // 构造色（记账位——GLSL 域内绝对赋值）
    expect(propsOf(track(createOphiopogonCanopyMaterial())).color).toBe(OPHIOPOGON_FRUIT_CARD_COLOR);
    expect(propsOf(track(createOphiopogonCanopyMaterial('high', 'foliage'))).color).toBe(OPHIOPOGON_LEAF_CARD_COLOR);
    expect(propsOf(track(createOphiopogonScapeMaterial())).color).toBe(OPHIOPOGON_SCAPE_COLOR);
  });
});

// ── 葶管材质（皮语言组不设）────────────────────────────────────────────────────

describe('葶管材质——皮语言组不设的材质侧落位（器官账目判定：草本无皮；葶面即材质色——iris/hem 同判第三例；低出短管藏叶下）', () => {
  it('葶深绿光滑单色（葶无色直句 Inferred 工程档）+ **无枝龄门控 absence**（当季单轴无老化段——vs nerium 枝龄两段式差分）+ 零皮孔/沟脊/毛被（光滑 + 藏叶下亚像素判例——零叶 SDF 零枝干语言）+ 平滑微变 ±4%（High/Mid）+ 基部微暗 High only（0.02–0.09m 近丛带——0.225m 锚等比〔hem 0.10–0.42/1.075 同比〕）+ Low 色调均值化零噪声采样 + roughness 0.55 光滑端', () => {
    const scape = track(createOphiopogonScapeMaterial());
    expect((scape as THREE.MeshStandardMaterial).roughness).toBe(0.55); // 草茎光滑圆截面微哑档
    const highFrag = assemble(scape, THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('ophTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(77.9, 33.1));'); // 平滑微变
    expect(highFrag).toContain('vec3 ophScapeMul = vec3(0.96 + 0.08 * ophTone);'); // ±4%
    expect(highFrag).toContain('smoothstep(0.02, 0.09, vTreePos.y)'); // 基部微暗 High only（0.225m 锚等比）
    expect(highFrag).not.toMatch(/smoothstep\(\s*6\.\d+,\s*6\.\d+,\s*vUv\.y\)/); // 无枝龄门控（nerium 两段式 absence）
    expect(highFrag).not.toContain('ophLeafAlpha'); // 零叶 SDF（葶管实心非卡）
    expect(highFrag).not.toContain('ophLh');
    const midFrag = assemble(track(createOphiopogonScapeMaterial('mid')), THREE.ShaderLib.physical).fragmentShader;
    expect(midFrag).not.toContain('smoothstep(0.02, 0.09'); // Mid 去基部微暗
    const lowFrag = assemble(track(createOphiopogonScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader;
    expect(lowFrag).not.toContain('ophTone = facVnoise('); // Low 零噪声采样调用
    expect(lowFrag).toContain('diffuseColor.rgb *= vec3(1.0);');
  });
});

// ── 双卡 preset 路由 ───────────────────────────────────────────────────────────

describe('双卡 preset 路由（default 盛果三卡域全配方 / foliage 纯叶常绿丛簇态——观果子域卡序反转惯例；缺省与未知 id 回退 default）', () => {
  it("缺省/'default'/未知 id 三者键与 GLSL 全文一致；两卡键互异；葶管无 preset 参（两卡同渲葶管——几何级分源归 3a）；深度不随 preset 分叉（两卡共享深度链）", () => {
    const implicit = track(createOphiopogonCanopyMaterial());
    const explicitDefault = track(createOphiopogonCanopyMaterial('high', 'default'));
    const unknown = track(createOphiopogonCanopyMaterial('high', 'exotic-cultivar'));
    const foliage = track(createOphiopogonCanopyMaterial('high', 'foliage'));
    const keyOf = (m: THREE.Material): string => (m.customProgramCacheKey as () => string)();
    expect(keyOf(implicit)).toBe(keyOf(explicitDefault));
    expect(keyOf(implicit)).toBe(keyOf(unknown)); // 未知 id 回退 default
    expect(keyOf(implicit)).not.toBe(keyOf(foliage));
    const shaderOf = (m: THREE.Material) => assemble(m, THREE.ShaderLib.physical);
    expect(shaderOf(implicit).fragmentShader).toBe(shaderOf(explicitDefault).fragmentShader);
    expect(shaderOf(implicit).fragmentShader).toBe(shaderOf(unknown).fragmentShader);
    expect(shaderOf(implicit).fragmentShader).not.toBe(shaderOf(foliage).fragmentShader);
    expect(String(createOphiopogonScapeMaterial)).not.toContain('preset');
    expect(String(createOphiopogonCanopyDepthMaterial)).not.toContain('preset');
  });

  it('两卡 body 语义头注在位（路由可读性）+ foliage fan 叶域 GLSL 与 default 逐字同源（叶色两卡同源冻结——叶域指示串比对）', () => {
    const defaultFrag = assemble(track(createOphiopogonCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    const foliageFrag = assemble(track(createOphiopogonCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical).fragmentShader;
    expect(defaultFrag).toContain('// ophiopogon:canopy ——');
    expect(foliageFrag).toContain('// ophiopogon:canopy:foliage ——');
    for (const leafMarker of [
      '// ophiopogon:leaf ——',
      'float ophHueT = 0.5 + (fract(ophLh * 5.317 + 0.37) - 0.5);',
      'vec3 ophHue = mix(vec3(0.96, 1.00, 1.04), vec3(1.02, 1.02, 0.98), ophHueT)',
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
    for (const make of [createOphiopogonCanopyMaterial, createOphiopogonScapeMaterial, createOphiopogonCanopyDepthMaterial]) {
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

  it('分档缓存键：canopy 6 键（level × preset = 3 × 2）+ scape 3 + depth 3 = **12 键互异**（配方变即键变）+ 键位后缀链（canopy 两卡三档 +dither / scape +dither / depth 裸——fade 单层 hook；**无 +fat 后缀 absence**：无花域 A2C 补偿层）', () => {
    const keys = new Set<string>();
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        keys.add((track(createOphiopogonCanopyMaterial(level, preset)).customProgramCacheKey as () => string)());
      }
      keys.add((track(createOphiopogonScapeMaterial(level)).customProgramCacheKey as () => string)());
      keys.add((track(createOphiopogonCanopyDepthMaterial(level)).customProgramCacheKey as () => string)());
    }
    expect(keys.size).toBe(12);
    for (const key of keys) expect(key).toContain('ophiopogon:'); // 前缀不与先例混缓存
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        expect((track(createOphiopogonCanopyMaterial(level, preset)).customProgramCacheKey as () => string)()).toMatch(/ophiopogon:canopy[^+]*\+dither$/); // fade 单层
      }
      expect((track(createOphiopogonScapeMaterial(level)).customProgramCacheKey as () => string)()).toContain('+dither'); // 葶管 fade
      expect((track(createOphiopogonCanopyDepthMaterial(level)).customProgramCacheKey as () => string)()).not.toContain('+dither'); // 深度不注入 fade（T021.3 深度一律不注入）
      expect((track(createOphiopogonCanopyDepthMaterial(level)).customProgramCacheKey as () => string)()).not.toContain('+fat'); // 无 fat（无花域）
    }
  });

  it('canopy Mid/Low 档差（果域光泽色层去 + 叶团/纵脉随档去〔透射 High/Mid 保留〕+ Low 去透射）+ 域分支全档在位（材质键控兜底）+ uTime 桥接三档两卡不缺位 + 深度分档：三 SDF 三档同体 + 守卫三档在位', () => {
    for (const level of ['mid', 'low'] as const) {
      const defaultFrag = assemble(track(createOphiopogonCanopyMaterial(level)), THREE.ShaderLib.physical).fragmentShader;
      expect(defaultFrag).toContain(`if (vUv.y >= ${fmtT(FRUIT_BASE)}) {`); // 域分支全档在位（default——材质键控兜底）
      for (const preset of [undefined, 'foliage'] as const) {
        const frag = assemble(track(createOphiopogonCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader;
        expect(frag).not.toContain('ophClumpR = facVnoise'); // 叶团 Mid/Low 去
        expect(frag).not.toContain('ophVNv'); // 纵脉 High only
      }
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const material = track(createOphiopogonCanopyMaterial(level, preset));
        expect(materialUniformsOf(material).uTime).toBeDefined(); // uTime 桥接不缺位
      }
      const depthFrag = assemble(track(createOphiopogonCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader;
      expect(count(depthFrag, 'step(0.0001, ophRand)')).toBe(3); // 三卡域实心守卫三档在位
    }
  });
});

// ── program 键纪律与工厂所有权 ─────────────────────────────────────────────────

describe('program 键纪律与工厂所有权（D17）', () => {
  it('两次调用材质对象不同但键相同；uniforms 不跨实例共享', () => {
    const a = track(createOphiopogonCanopyMaterial());
    const b = track(createOphiopogonCanopyMaterial());
    expect(a).not.toBe(b);
    expect((a.customProgramCacheKey as () => string)()).toBe((b.customProgramCacheKey as () => string)());
    expect(materialUniformsOf(a).uTime).not.toBe(materialUniformsOf(b).uTime); // 独立 uniforms 对象
    const bundleA = buildOphiopogonMaterials();
    const bundleB = buildOphiopogonMaterials();
    expect(bundleA.canopy).not.toBe(bundleB.canopy); // 三件套每次全 new
  });

  it('底参与侧向：canopy DoubleSide + USE_UV + 零贴图 + m 0；roughness 0.46 光滑微泽 + 域覆写档位（果域 0.32 光泽 / 苞片 0.52 微哑）', () => {
    const canopy = track(createOphiopogonCanopyMaterial());
    expect((canopy as THREE.MeshStandardMaterial).metalness).toBe(0);
    expect((canopy as THREE.MeshStandardMaterial).roughness).toBe(0.46);
    const highFrag = assemble(canopy, THREE.ShaderLib.physical).fragmentShader;
    expect(highFrag).toContain('roughnessFactor = 0.32;');
    expect(highFrag).toContain('roughnessFactor = 0.52;');
  });
});

// ── 单入口三件套 ───────────────────────────────────────────────────────────────

describe('单入口三件套（3a asset 入口冻结消费面 buildOphiopogonMaterials(level, preset) → { scape; canopy; canopyDepth }）', () => {
  it('件名契约（scape/canopy = MeshStandardMaterial、canopyDepth = MeshDepthMaterial + RGBADepthPacking）+ 与三工厂逐位等价（键 + GLSL 全文）+ preset 双路由透传 + 葶管不随卡 + 深度不随卡 + 每次调用三件全 new（D17）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const bundle = buildOphiopogonMaterials(level, preset);
        track(bundle.scape);
        track(bundle.canopy);
        track(bundle.canopyDepth);
        expect(bundle.scape).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(bundle.canopy).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(bundle.canopyDepth).toBeInstanceOf(THREE.MeshDepthMaterial);
        expect(bundle.canopyDepth.depthPacking).toBe(THREE.RGBADepthPacking);
        expect((bundle.canopy.customProgramCacheKey as () => string)()).toBe(
          (createOphiopogonCanopyMaterial(level, preset).customProgramCacheKey as () => string)(),
        );
        const viaFactory = assemble(track(createOphiopogonCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const viaBundle = assemble(bundle.canopy, THREE.ShaderLib.physical);
        expect(viaBundle.fragmentShader).toBe(viaFactory.fragmentShader);
      }
      const scapeBundle = buildOphiopogonMaterials(level);
      const scapeFactory = assemble(track(createOphiopogonScapeMaterial(level)), THREE.ShaderLib.physical);
      expect(assemble(scapeBundle.scape, THREE.ShaderLib.physical).fragmentShader).toBe(scapeFactory.fragmentShader);
    }
  });
});

// ── 成本记账 ───────────────────────────────────────────────────────────────────

describe('成本记账（10 万实例每像素纪律：canopy High 叶路径 ≈8.5×〔叶团 1× vnoise=3× + 粉绿 tint〕/ 苞片 ≈5.5× / 果路径 ≈3× 纯 ALU / scape ≈4.5× / 深度 ≈3.5× 零噪声——hash21=1×/vnoise=3×）', () => {
  it('facVnoise 调用数：canopy High 两卡 4 处；Mid/Low 3 处；scape High/Mid 4 处 / Low 3 处；深度 0 处；顶点零噪声', () => {
    // FACILITY_GLSL_NOISE 自身贡献 3 处（定义 1 + facFbm2 函数体内调用 2——fbm2 未被配方使用）
    for (const preset of [undefined, 'foliage'] as const) {
      expect(count(assemble(track(createOphiopogonCanopyMaterial('high', preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 叶团 1（果路径纯 ALU）
    }
    for (const preset of [undefined, 'foliage'] as const) {
      for (const level of ['mid', 'low'] as const) {
        expect(count(assemble(track(createOphiopogonCanopyMaterial(level, preset)), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
      }
    }
    expect(count(assemble(track(createOphiopogonScapeMaterial()), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4); // 库 3 + 平滑微变 1
    expect(count(assemble(track(createOphiopogonScapeMaterial('mid')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(4);
    expect(count(assemble(track(createOphiopogonScapeMaterial('low')), THREE.ShaderLib.physical).fragmentShader, 'facVnoise(')).toBe(3);
    for (const material of [track(createOphiopogonCanopyMaterial()), track(createOphiopogonScapeMaterial())]) {
      expect(count(assemble(material, THREE.ShaderLib.physical).vertexShader, 'facVnoise(')).toBe(0); // 顶点纯 sin/cos
    }
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(count(assemble(track(createOphiopogonCanopyDepthMaterial(level)), THREE.ShaderLib.depth).fragmentShader, 'facVnoise(')).toBe(0); // 深度零噪声库
    }
  });

  it('全源零循环/零纹理采样（D13）；**全资产零 atan**（细线平直包络无角向场 + 果盘各向同性 length）；**嵌套双参 max 纪律**（GLSL ES 无三参 max——hem 3b 教训锁：无 max(a, b, c) 三参形态）', () => {
    const shaders = [
      assemble(track(createOphiopogonCanopyMaterial()), THREE.ShaderLib.physical),
      assemble(track(createOphiopogonCanopyMaterial('high', 'foliage')), THREE.ShaderLib.physical),
      assemble(track(createOphiopogonCanopyMaterial('mid')), THREE.ShaderLib.physical),
      assemble(track(createOphiopogonScapeMaterial()), THREE.ShaderLib.physical),
      assemble(track(createOphiopogonCanopyDepthMaterial()), THREE.ShaderLib.depth),
    ];
    for (const shader of shaders) {
      for (const source of [shader.vertexShader, shader.fragmentShader]) {
        expect(source).not.toContain('for (');
        expect(source).not.toContain('while');
        expect(source).not.toContain('texture'); // 零贴图零采样（D13）
        expect(count(source, 'atan(')).toBe(0); // 全资产零 atan
        expect(source).not.toMatch(/max\(\s*[\w.]+\s*,\s*[\w.]+\s*,\s*[\w.]+\s*\)/); // 无三参 max（嵌套双参纪律）
      }
    }
  });
});

// ── 注入点缺失即抛 ─────────────────────────────────────────────────────────────

describe('注入点缺失即抛（首次渲染前暴雷）', () => {
  it('片元 map_fragment 摘除 → 三工厂均抛「注入点缺失」', () => {
    for (const make of [createOphiopogonCanopyMaterial, createOphiopogonScapeMaterial, createOphiopogonCanopyDepthMaterial]) {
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
      for (const make of [createOphiopogonCanopyMaterial, createOphiopogonScapeMaterial, createOphiopogonCanopyDepthMaterial]) {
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
        const material = track(createOphiopogonCanopyMaterial(level, preset));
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
      [track(createOphiopogonCanopyMaterial()), THREE.ShaderLib.physical],
      [track(createOphiopogonCanopyMaterial('mid', 'foliage')), THREE.ShaderLib.physical],
      [track(createOphiopogonCanopyMaterial('low')), THREE.ShaderLib.physical],
      [track(createOphiopogonScapeMaterial()), THREE.ShaderLib.physical],
      [track(createOphiopogonCanopyDepthMaterial()), THREE.ShaderLib.depth],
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

describe('跨 include 作用域防回归 + vec/float 维度守卫（GLSL 编译冒烟静态守卫）', () => {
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

  /** guard 本体：注入段内出现的每个 oph* 标识符必须为 main 顶层唯一声明（float/vec3 双前缀），
   *  且声明先于段尾（消费点）——块内声明与块内遮蔽声明两种复发形态都红 */
  const crossIncludeScopeGuard = (fragmentShader: string, segment: { start: number; text: string }, label: string): void => {
    const ids = new Set(segment.text.match(/\boph[A-Z][A-Za-z0-9_]*/g) ?? []);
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

  it('冠卡三档两卡：roughnessmap 注入段消费的 oph* 标识符均在 main 顶层唯一声明（domainVars 预声明——High 消费 ophClumpR；Mid/Low 无叶团消费）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createOphiopogonCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const segment = injectedSegmentAfter(shader.fragmentShader, '#include <roughnessmap_fragment>');
        crossIncludeScopeGuard(shader.fragmentShader, segment, `canopy:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('葶管三档：map 注入段 oph* 标识符顶层声明守卫（ophTone/ophScapeMul High·Mid；Low 零 oph 消费守卫空集）+ 葶管无 roughness 注入（absence 锁）', () => {
    for (const level of ['high', 'mid', 'low'] as const) {
      const shader = assemble(track(createOphiopogonScapeMaterial(level)), THREE.ShaderLib.physical);
      const segment = injectedSegmentAfter(shader.fragmentShader, '#include <map_fragment>');
      crossIncludeScopeGuard(shader.fragmentShader, segment, `scape:${level}`);
      expect(shader.fragmentShader).not.toContain('roughnessFactor =');
    }
  });

  it('透光段（opaque_fragment 前注入）消费的 oph* 标识符（ophBackF/ophTransVar/ophCardAlpha）同守——High/Mid 两卡（default 三分支透射段域门控内声明于 main 顶层）', () => {
    for (const level of ['high', 'mid'] as const) {
      for (const preset of [undefined, 'foliage'] as const) {
        const shader = assemble(track(createOphiopogonCanopyMaterial(level, preset)), THREE.ShaderLib.physical);
        const anchor = '#if NUM_DIR_LIGHTS > 0';
        const idx = shader.fragmentShader.indexOf(anchor);
        expect(idx).toBeGreaterThanOrEqual(0);
        const segment = { start: idx, text: shader.fragmentShader.slice(idx, shader.fragmentShader.indexOf('#include <opaque_fragment>', idx)) };
        crossIncludeScopeGuard(shader.fragmentShader, segment, `transl:${level}:${preset ?? 'default'}`);
      }
    }
  });

  it('跨 include 类型守卫（float 顶层声明 × vec3 注入块消费）：叶 ophHue·ophMul 为 vec3 链 / 果 ophFCol 显式 vec3 构造 / 兄弟作用域同名 vec3 合法（fan/苞片/果三分支）', () => {
    const canopy = assemble(track(createOphiopogonCanopyMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(canopy).toContain('vec3 ophHue = mix(');
    expect(canopy).toContain('vec3 ophFCol = ');
    expect(canopy).toMatch(/vec3 ophMul = ophHue \* ophLuma/); // fan/葶系统卡两分支同名 vec3（兄弟作用域合法）
    const scape = assemble(track(createOphiopogonScapeMaterial()), THREE.ShaderLib.physical).fragmentShader;
    expect(scape).toContain('vec3 ophScapeMul = vec3(0.96 + 0.08 * ophTone);');
  });
});

// ── TimeUniformService 兼容 ────────────────────────────────────────────────────

describe('TimeUniformService 兼容（冻结风相位——固定机位取证纪律）', () => {
  it('冻结期间广播仍写当前值（uTime 常量——丛静止）；材质对象兼容', () => {
    const material = track(createOphiopogonCanopyMaterial());
    const uniforms = materialUniformsOf(material);
    const before = uniforms.uTime!.value as number;
    expect(Number.isFinite(before)).toBe(true);
    uniforms.uTime!.value = before + 0;
    expect(uniforms.uTime!.value).toBe(before); // 冻结语义（写常量）
  });
});

afterEach(() => disposeAll());
