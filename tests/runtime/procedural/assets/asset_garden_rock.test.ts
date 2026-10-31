/**
 * tests/runtime/procedural/assets/asset_garden_rock.test.ts —— 景观石资产测试
 * （T027.1 自然小物首例：natural-prop family 首例值 + nature 大类首个真实消费者；
 * simple-asset 域首个非 DEV 多槽消费者 + 石材质语言首证的几何侧）。
 *
 * 覆盖（D40 五者准入 = 新行为）：
 * - 槽路由两级确定性（D19）：canonical 槽种子（morphSeedOf）两次 build 逐位全等；
 *   异槽形态互异（6 槽 position 两两不同）；无参路径 = slot-0 锚点（与缓存
 *   slot-0 路径同一块石）；
 * - 形态护栏钳制（Spec §7）：deriveRockMorph 参数域采样 100 seed/槽——幅度/
 *   频率/带值全部钳在槽规格带内（参数域钳制非事后过滤）；谱位幅度带互不相交
 *   （圆 < 中 < 棱——seed 形变不跨石种读向端点跳变）；
 * - 埋深负域（Spec §2 #4 + 身份要素「山有脉石有根」）：minY 严格 < 0 且
 *   |minY| ≥ 0.10（第一强条下限）、≤ 槽埋深带上界；maxY = 露出高 ∈ 体量档带
 *   （Spec §2 #1–#3 三档）；
 * - 色卡三卡·石变埋深不变（D44 设施同则移植）：跨卡 geometry 逐位同构、唯一
 *   差异 = 石体底材 color/roughness；未知卡防御归默认卡；swatch 与底色同源；
 * - 面数账：单槽 ≤1500 线 + meta.triangleCount = 多槽上界实数（720）；
 * - uv 域满 [0,1]²（Step 2 噪声/苔面配方的域前提）+ 谱位棱面化（flatShading）。
 * - 石材质配方消费（Step 2 接线）：default/ochre 卡挂 facility:rock-grain（跨底色
 *   同键共享 program）、moss 卡挂 facility:rock-moss（苔被带烘进 GLSL 常量 ⇒ 独立键）；
 *   flatShading 谱位与注入键正交（three program 缓存参数分档——勿假设同 program）。
 * 边界：族级共享断言零复制（facilityAssets 公共面不重写——本资产 nature 域，
 * 注册计数/锁表接线归 Step 3）；sourceKey 分桶/缓存共享归 T024 体系测试。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import {
  build,
  deriveRockMorph,
  GARDEN_ROCK_SLOTS,
  meta,
} from '../../../../src/runtime/procedural/assets/asset_garden_rock.asset';
import { DEFAULT_COLOR_PRESET_ID, morphSeedOf } from '../../../../src/domain/assets';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';

const built: InstanceSource[] = [];

/** 跟踪式构建：产物登记进 built，afterEach 统一 dispose 兜底 */
function buildTracked(params?: { seed?: number; preset?: string }): InstanceSource {
  const source = build(params);
  built.push(source);
  return source;
}

function dispose(source: InstanceSource): void {
  source.geometry.dispose();
  for (const material of Array.isArray(source.material) ? source.material : [source.material]) material.dispose();
}

afterEach(() => {
  for (const source of built.splice(0)) dispose(source);
});

/** canonical 槽种子（D19 两级确定性：生产路径 = SourceCache 传入值） */
function canonicalSeed(slot: number): number {
  return morphSeedOf(meta.id, slot);
}

function materialOf(source: InstanceSource): THREE.MeshStandardMaterial {
  expect(Array.isArray(source.material), '单材质单值形态（非数组）').toBe(false);
  return source.material as THREE.MeshStandardMaterial;
}

function trianglesOf(source: InstanceSource): number {
  return source.geometry.getIndex()!.count / 3;
}

/** 槽谱位幅度带（形态护栏断言用——从导出规格表单源派生） */
const ampBandOf = (spectrum: string): [number, number] => {
  const spec = GARDEN_ROCK_SLOTS.find((s) => s.spectrum === spectrum)!;
  return [spec.amp[0], spec.amp[1]];
};

describe('meta 契约（nature 大类首例 + natural-prop family 首例值）', () => {
  it('id / category / taxonomy / shapeFamily size 6 / variants（无 hueJitter）/ 单档缺省', () => {
    expect(meta.id).toBe('asset_garden_rock');
    expect(meta.category).toBe('nature');
    expect(meta.taxonomy).toEqual({ category: 'nature', family: 'natural-prop' });
    expect(meta.shapeFamily).toEqual({ size: 6 });
    expect(meta.variants).toEqual({ scaleJitter: 0.12, rotationJitter: 180 }); // hueJitter 不用——石色域由色卡表达
    expect(meta.levels).toBeUndefined(); // 单档缺省（不声明 levels/representations）
    expect(meta.representations).toBeUndefined();
    expect(meta.presetSplitsGeometry).toBeUndefined(); // 色不进几何
  });

  it('presets 三卡（default/ochre/moss）+ proceduralProfile 跨槽实测带 + triangleCount 上界实数', () => {
    expect(meta.presets.map((p) => p.id)).toEqual([DEFAULT_COLOR_PRESET_ID, 'ochre', 'moss']);
    expect(meta.proceduralProfile!.heightRange).toEqual({ min: 0.32, max: 2.77 }); // 全高（max−min 含埋深段——assetTaxonomy 实测落带口径统一）canonical 实测；露出高带 [0.22, 2.27] 记账于模块头
    expect(meta.proceduralProfile!.widthRange).toEqual({ min: 0.52, max: 2.99 });
    expect(meta.triangleCount).toBe(720);
  });
});

describe('槽路由确定性（D19 两级：seed 选槽架构自动 + morphSeed 形变）', () => {
  it('canonical 槽种子两次 build：position / uv / normal / index 逐位全等（6 槽全量）', () => {
    for (let slot = 0; slot < GARDEN_ROCK_SLOTS.length; slot++) {
      const a = buildTracked({ seed: canonicalSeed(slot) });
      const b = buildTracked({ seed: canonicalSeed(slot) });
      expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
      expect(a.geometry.getAttribute('uv').array).toEqual(b.geometry.getAttribute('uv').array);
      expect(a.geometry.getAttribute('normal').array).toEqual(b.geometry.getAttribute('normal').array);
      expect(a.geometry.getIndex()!.array).toEqual(b.geometry.getIndex()!.array);
    }
  });

  it('异槽形态互异：6 槽 canonical position 数组两两不同', () => {
    const sources = GARDEN_ROCK_SLOTS.map((_, slot) => buildTracked({ seed: canonicalSeed(slot) }));
    for (let i = 0; i < sources.length; i++) {
      for (let j = i + 1; j < sources.length; j++) {
        expect(sources[i]!.geometry.getAttribute('position').array).not.toEqual(
          sources[j]!.geometry.getAttribute('position').array,
        );
      }
    }
  });

  it('无参路径 = slot-0 锚点：build() 与显式 slot-0 morphSeed 逐位同石', () => {
    const a = buildTracked();
    const b = buildTracked({ seed: canonicalSeed(0) });
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
  });

  it('每次调用构造新资源（geometry / material 引用不同——缓存契约）', () => {
    const a = buildTracked({ seed: canonicalSeed(2) });
    const b = buildTracked({ seed: canonicalSeed(2) });
    expect(b.geometry).not.toBe(a.geometry);
    expect(b.material).not.toBe(a.material);
  });
});

describe('形态护栏钳制（Spec §7——seed 形变不跨石种读向端点跳变）', () => {
  it('deriveRockMorph 参数域采样 100 seed/槽：幅度/频率/露出高/埋深/倾角全部钳在槽规格带内', () => {
    for (let slot = 0; slot < GARDEN_ROCK_SLOTS.length; slot++) {
      const spec = GARDEN_ROCK_SLOTS[slot]!;
      for (let s = 0; s < 100; s++) {
        const m = deriveRockMorph(slot, s * 2654435761 + 12345);
        expect(m.amp).toBeGreaterThanOrEqual(spec.amp[0] - 1e-9);
        expect(m.amp).toBeLessThanOrEqual(spec.amp[1] + 1e-9);
        expect(m.exposedHeight).toBeGreaterThanOrEqual(spec.exposed[0] - 1e-9);
        expect(m.exposedHeight).toBeLessThanOrEqual(spec.exposed[1] + 1e-9);
        expect(m.burialDepth).toBeGreaterThanOrEqual(spec.burial[0] - 1e-9);
        expect(m.burialDepth).toBeLessThanOrEqual(spec.burial[1] + 1e-9);
        expect(m.tiltDeg).toBeGreaterThanOrEqual(spec.tilt[0] - 1e-9);
        expect(m.tiltDeg).toBeLessThanOrEqual(spec.tilt[1] + 1e-9);
        expect(m.waves).toHaveLength(spec.waves); // 结构计数恒定（rng 消费次数恒等）
        for (const w of m.waves) {
          expect(w.freq).toBeGreaterThanOrEqual(spec.freq[0] - 1e-9);
          expect(w.freq).toBeLessThanOrEqual(spec.freq[1] + 1e-9);
        }
      }
    }
  });

  it('谱位幅度带互不相交：圆 < 中 < 棱（护栏结构面——跨带即跨石种读向）', () => {
    const round = ampBandOf('round');
    const mid = ampBandOf('mid');
    const angular = ampBandOf('angular');
    expect(round[1]).toBeLessThan(mid[0]);
    expect(mid[1]).toBeLessThan(angular[0]);
  });
});

describe('埋深负域与体量档带（Spec §2 #1–#4——maxY = 露出高，minY < 0）', () => {
  it('6 槽 canonical：maxY ∈ 露出高带 = deriveRockMorph.E；minY 严格负且 = −埋深', () => {
    for (let slot = 0; slot < GARDEN_ROCK_SLOTS.length; slot++) {
      const spec = GARDEN_ROCK_SLOTS[slot]!;
      const m = deriveRockMorph(slot, canonicalSeed(slot));
      const source = buildTracked({ seed: canonicalSeed(slot) });
      source.geometry.computeBoundingBox();
      const bb = source.geometry.boundingBox!;
      expect(bb.max.y, `槽 ${slot} maxY = 露出高 E`).toBeCloseTo(m.exposedHeight, 5);
      expect(bb.max.y).toBeGreaterThanOrEqual(spec.exposed[0] - 1e-6);
      expect(bb.max.y).toBeLessThanOrEqual(spec.exposed[1] + 1e-6);
      expect(bb.min.y, `槽 ${slot} minY = −埋深`).toBeCloseTo(-m.burialDepth, 2);
    }
  });

  it('埋深第一强条：全槽 |minY| ≥ 0.10 且 ≤ 槽埋深带上界（「山有脉石有根」——底面贴地即错）', () => {
    for (let slot = 0; slot < GARDEN_ROCK_SLOTS.length; slot++) {
      const spec = GARDEN_ROCK_SLOTS[slot]!;
      const source = buildTracked({ seed: canonicalSeed(slot) });
      source.geometry.computeBoundingBox();
      const minY = source.geometry.boundingBox!.min.y;
      expect(minY).toBeLessThan(0);
      expect(-minY).toBeGreaterThanOrEqual(0.1 - 1e-6);
      expect(-minY).toBeLessThanOrEqual(spec.burial[1] + 1e-3);
    }
  });

  it('体量三档覆盖（Spec §2 #1–#3）：主景 >1.5 / 腰 0.5–1.5 / 点 0.2–0.45——6 槽 maxY 分档落带', () => {
    const tiers: [number[], number, number][] = [
      [[0, 1], 1.5, 5.5], // 主景石带
      [[2, 3], 0.5, 1.5], // 腰石带
      [[4, 5], 0.2, 0.45], // 点石带
    ];
    for (const [slots, lo, hi] of tiers) {
      for (const slot of slots) {
        const source = buildTracked({ seed: canonicalSeed(slot) });
        source.geometry.computeBoundingBox();
        const maxY = source.geometry.boundingBox!.max.y;
        expect(maxY, `槽 ${slot} 落体量档 [${lo}, ${hi}]`).toBeGreaterThan(lo - 1e-6);
        expect(maxY).toBeLessThan(hi + 1e-6);
      }
    }
  });
});

describe('色卡三卡消费（石变埋深不变——D44 设施同则移植）', () => {
  it('缺省路径逐位一致：build() 与显式 default 卡的石体同为灰青 #67707a / roughness 0.90', () => {
    expect(materialOf(buildTracked()).color.getHexString()).toBe('67707a');
    expect(materialOf(buildTracked()).roughness).toBeCloseTo(0.9, 6);
    expect(materialOf(buildTracked({ preset: DEFAULT_COLOR_PRESET_ID })).color.getHexString()).toBe('67707a');
  });

  it('ochre / moss 卡色锚：#b08a4f / roughness 0.78（蜡状）；#7b8760 / roughness 0.95（苔面）', () => {
    const ochre = materialOf(buildTracked({ seed: canonicalSeed(2), preset: 'ochre' }));
    const moss = materialOf(buildTracked({ seed: canonicalSeed(2), preset: 'moss' }));
    expect(ochre.color.getHexString()).toBe('b08a4f');
    expect(ochre.roughness).toBeCloseTo(0.78, 6);
    expect(moss.color.getHexString()).toBe('7b8760');
    expect(moss.roughness).toBeCloseTo(0.95, 6);
  });

  it('石变埋深不变·几何面：跨三卡 geometry 逐位同构（position/index 全等 + 同面数）', () => {
    const seed = canonicalSeed(3);
    const cards = [undefined, 'ochre', 'moss'].map((preset) => buildTracked(preset === undefined ? { seed } : { seed, preset }));
    for (const card of cards) {
      expect(card.geometry.getAttribute('position').array).toEqual(cards[0]!.geometry.getAttribute('position').array);
      expect(card.geometry.getIndex()!.array).toEqual(cards[0]!.geometry.getIndex()!.array);
      expect(trianglesOf(card)).toBe(trianglesOf(cards[0]!));
    }
  });

  it('未知卡 id 防御归默认卡（读侧归一在 resolveDeclaredPreset；build 防御面只认本资产三卡）', () => {
    const fallback = materialOf(buildTracked({ preset: 'nonexistent-card' }));
    expect(fallback.color.getHexString()).toBe('67707a');
    expect(fallback.roughness).toBeCloseTo(0.9, 6);
  });

  it('meta 声明与消费同源：swatch hex 与石体三卡底色相等', () => {
    const def = materialOf(buildTracked());
    const ochre = materialOf(buildTracked({ preset: 'ochre' }));
    const moss = materialOf(buildTracked({ preset: 'moss' }));
    expect(meta.presets[0]!.swatch).toBe(`#${def.color.getHexString()}`);
    expect(meta.presets[1]!.swatch).toBe(`#${ochre.color.getHexString()}`);
    expect(meta.presets[2]!.swatch).toBe(`#${moss.color.getHexString()}`);
  });

  it('底材参数域：全卡 metalness 0（无机矿物零金属）+ 棱槽 flatShading / 圆中槽平滑', () => {
    for (let slot = 0; slot < GARDEN_ROCK_SLOTS.length; slot++) {
      const spec = GARDEN_ROCK_SLOTS[slot]!;
      const material = materialOf(buildTracked({ seed: canonicalSeed(slot), preset: 'moss' }));
      expect(material.metalness).toBe(0);
      expect(material.flatShading, `槽 ${slot}（${spec.spectrum}）棱面化谱位一致`).toBe(spec.flat);
    }
  });
});

describe('面数账与 uv 域（Step 2 配方前提）', () => {
  it('单槽 ≤1500 线 + ≤ meta.triangleCount；多槽上界实数 = 720（槽 1/2 Ico d5）', () => {
    let max = 0;
    for (let slot = 0; slot < GARDEN_ROCK_SLOTS.length; slot++) {
      const tris = trianglesOf(buildTracked({ seed: canonicalSeed(slot) }));
      expect(tris).toBeLessThanOrEqual(1500);
      expect(tris).toBeLessThanOrEqual(meta.triangleCount!);
      max = Math.max(max, tris);
    }
    expect(max).toBe(meta.triangleCount); // 声明 = 实测上界
  });

  it('uv 满 [0,1]²：u 环绕 / v 全高归一（苔面下部混合的 v 域前提）', () => {
    for (let slot = 0; slot < GARDEN_ROCK_SLOTS.length; slot++) {
      const uv = buildTracked({ seed: canonicalSeed(slot) }).geometry.getAttribute('uv') as THREE.BufferAttribute;
      let uMin = 1, uMax = 0, vMin = 1, vMax = 0;
      for (let i = 0; i < uv.count; i++) {
        uMin = Math.min(uMin, uv.getX(i)); uMax = Math.max(uMax, uv.getX(i));
        vMin = Math.min(vMin, uv.getY(i)); vMax = Math.max(vMax, uv.getY(i));
      }
      expect(uMin).toBeGreaterThanOrEqual(-1e-6);
      expect(uMax).toBeLessThanOrEqual(1 + 1e-6);
      expect(vMin).toBeGreaterThanOrEqual(-1e-6);
      expect(vMax).toBeLessThanOrEqual(1 + 1e-6);
      expect(uMax - uMin, `槽 ${slot} u 域满幅`).toBeGreaterThan(0.9);
      expect(vMax - vMin, `槽 ${slot} v 域满幅`).toBeGreaterThan(0.9);
    }
  });
});

describe('石材质配方消费（Step 2——facility 谱系注入通道，石材质语言首证）', () => {
  it('default/ochre 卡挂 facility:rock-grain（跨底色同键）、moss 卡挂 facility:rock-moss；注入叠加质感不接管底材（色值/糙度语义保持）', () => {
    const def = materialOf(buildTracked());
    const ochre = materialOf(buildTracked({ seed: canonicalSeed(1), preset: 'ochre' }));
    const moss = materialOf(buildTracked({ seed: canonicalSeed(1), preset: 'moss' }));
    expect(def.customProgramCacheKey()).toBe('facility:rock-grain');
    expect(ochre.customProgramCacheKey()).toBe('facility:rock-grain'); // 干石两卡底色差异走材质 uniform，不占 program
    expect(moss.customProgramCacheKey()).toBe('facility:rock-moss'); // 苔被带烘进 GLSL 常量 ⇒ 独立配方键
    for (const material of [def, ochre, moss]) {
      expect(Object.prototype.hasOwnProperty.call(material, 'onBeforeCompile'), '应挂配方注入').toBe(true);
      expect(material.defines?.USE_UV, '无贴图材质的 vUv 通路').toBe('');
    }
    // 底材语义保持（注入只在其上叠加细节——既有色卡断言面不变的复认）
    expect(def.color.getHexString()).toBe('67707a');
    expect(ochre.color.getHexString()).toBe('b08a4f');
    expect(moss.color.getHexString()).toBe('7b8760'); // 苔绿基底承载下部苔被，上部由配方还原石本色
  });

  it('flatShading 谱位与注入键正交：同配方键下棱槽/圆槽各随槽（three program 缓存参数自动分档——不假设两谱位同 program）', () => {
    const angular = materialOf(buildTracked({ seed: canonicalSeed(0) })); // 槽 0 棱（黄石读向）
    const round = materialOf(buildTracked({ seed: canonicalSeed(2) })); // 槽 2 圆（黄蜡石读向）
    expect(angular.customProgramCacheKey()).toBe(round.customProgramCacheKey()); // 配方键同源（质感面不分谱位）
    expect(angular.flatShading).toBe(true); // 谱位差异由 flatShading program 参数承载，非配方键
    expect(round.flatShading).toBe(false);
  });
});
