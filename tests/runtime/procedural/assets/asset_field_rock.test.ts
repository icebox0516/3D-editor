/**
 * tests/runtime/procedural/assets/asset_field_rock.test.ts —— 野石资产测试
 * （T027.3 自然小物第三例：natural-prop family 第三消费者零扩 + 散布消费
 * 主力性能位 + 磨圆四级谱护栏 + 埋入比构造锚的资产侧）。
 *
 * 覆盖（D40 五者准入 = 新行为，组织沿 garden_rock 先例、内容按本资产语义）：
 * - 槽路由两级确定性（D19）：canonical 槽种子（morphSeedOf）两次 build 逐位
 *   全等；异槽形态互异（6 槽 position 两两不同）；无参路径 = slot-0 锚点；
 * - 磨圆护栏钳制（Spec §7 承接 + 四级谱 #5）：deriveFieldRockMorph 参数域采样
 *   100 seed/槽——幅度/频率/粒径/埋入比/倾角全部钳在谱位与槽规格带内（参数域
 *   钳制非事后过滤）；四级谱位幅度带互不相交（圆 < 次圆 < 次棱 < 棱——seed
 *   形变不跨磨圆读向端点：河磨浑圆 ↔ 风化棱角不可同槽跳变）；
 * - 粒径谱两段结构（野石身份面 + 与置石域界的操作化，任务书裁决位 8）：漂石
 *   槽带下界 ≥0.3、卵石槽带上界 ≤0.2、无槽跨 0.2–0.3 间隙（野石带独立锚定，
 *   非置石观赏带复用）；realized 名义粒径 = 构造锚（包围盒最长轴 = morph.d）；
 * - 埋深语义（Spec #16 自然嵌土）：minY 严格 < 0；埋入比构造锚 minY = −比×H
 *   逐位命中；全槽 realized 埋入比 ∈ [1/6, 1/3]（野石无置石 ≥10cm 绝对强条，
 *   比值带为锚——较 027.1 差异断言面）；
 * - 散布主力性能位（任务书裁决位 3）：单值材质形态——material 非数组 +
 *   geometry 零 groups（单基元无部件合并，散布合批 1 draw call 档）；面数线
 *   ≤1200 + 目标带 ≤800 + meta.triangleCount = 多槽上界实数（768）；
 * - 色卡三卡·石变埋深不变（D44 设施同则移植，沿 027.1 语义镜像）：跨卡
 *   geometry 逐位同构、唯一差异 = 石体底材 color/roughness；未知卡防御归默认卡；
 *   swatch 与底色同源；
 * - 石材质配方消费（Step 2 终态——磨圆谱位分基面 + 苔卡野外语境覆位）：干石卡
 *   棱角/次棱槽（0/1）挂 facility:rock-grain（风化粗面直复用）、圆/次圆槽（2–5）
 *   挂 facility:pebble-smooth（水磨零方向槽——与侵蚀槽读向矛盾裁定，跨底色同键）；
 *   moss 卡全槽挂 facility:pebble-moss（上部+侧面苔被带——与 rock-moss 观赏置石
 *   下部带语境相反，直复用否决）；flatShading 谱位与注入键正交（moss 同键跨
 *   flat/non-flat 槽）；
 * - uv 域满 [0,1]²（Step 2 噪声/苔面/湿润相配方的域前提）。
 * 边界：族级共享断言零复制（EXPECTED_TAXONOMY/EXPECTED_PRESETS 锁表、注册
 * 计数接线归 Step 3 主代理机械面）；sourceKey 分桶/缓存共享归 T024 体系测试。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import {
  build,
  deriveFieldRockMorph,
  FIELD_ROCK_SLOTS,
  meta,
  ROUNDNESS_BANDS,
} from '../../../../src/runtime/procedural/assets/asset_field_rock.asset';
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

/** 包围盒最长轴（名义粒径 realized 口径） */
function maxExtentOf(geometry: THREE.BufferGeometry): number {
  geometry.computeBoundingBox();
  const size = new THREE.Vector3();
  geometry.boundingBox!.getSize(size);
  return Math.max(size.x, size.y, size.z);
}

describe('meta 契约（nature 大类 + natural-prop family 第三消费者零扩）', () => {
  it('id / category / taxonomy / shapeFamily size 6 / variants（无 hueJitter）/ 单档缺省', () => {
    expect(meta.id).toBe('asset_field_rock');
    expect(meta.category).toBe('nature');
    expect(meta.taxonomy).toEqual({ category: 'nature', family: 'natural-prop' }); // 第三消费者——零 enum 变更（值已在）
    expect(meta.shapeFamily).toEqual({ size: 6 });
    expect(meta.variants).toEqual({ scaleJitter: 0.18, rotationJitter: 180 }); // 全向朝向 = 无观赏面；hueJitter 不用——石色域由色卡表达
    expect(meta.levels).toBeUndefined(); // 单档缺省（不声明 levels/representations）
    expect(meta.representations).toBeUndefined();
    expect(meta.presetSplitsGeometry).toBeUndefined(); // 色不进几何
  });

  it('presets 三卡（default/ochre/moss——027.1 语义镜像）+ proceduralProfile 跨槽实测带 + triangleCount 上界实数', () => {
    expect(meta.presets.map((p) => p.id)).toEqual([DEFAULT_COLOR_PRESET_ID, 'ochre', 'moss']);
    expect(meta.proceduralProfile!.heightRange).toEqual({ min: 0.058, max: 0.694 }); // 全高（max−min 含埋深段——027.1 口径统一）canonical 实测；露出高带 [0.043, 0.565] 记账于模块头
    expect(meta.proceduralProfile!.widthRange).toEqual({ min: 0.071, max: 0.887 });
    expect(meta.triangleCount).toBe(768);
  });
});

describe('槽路由确定性（D19 两级：seed 选槽架构自动 + morphSeed 形变）', () => {
  it('canonical 槽种子两次 build：position / uv / normal / index 逐位全等（6 槽全量）', () => {
    for (let slot = 0; slot < FIELD_ROCK_SLOTS.length; slot++) {
      const a = buildTracked({ seed: canonicalSeed(slot) });
      const b = buildTracked({ seed: canonicalSeed(slot) });
      expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
      expect(a.geometry.getAttribute('uv').array).toEqual(b.geometry.getAttribute('uv').array);
      expect(a.geometry.getAttribute('normal').array).toEqual(b.geometry.getAttribute('normal').array);
      expect(a.geometry.getIndex()!.array).toEqual(b.geometry.getIndex()!.array);
    }
  });

  it('异槽形态互异：6 槽 canonical position 数组两两不同', () => {
    const sources = FIELD_ROCK_SLOTS.map((_, slot) => buildTracked({ seed: canonicalSeed(slot) }));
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

describe('磨圆护栏钳制（Spec §7 承接 + 四级谱 #5——seed 形变不跨磨圆读向端点）', () => {
  it('deriveFieldRockMorph 参数域采样 100 seed/槽：粒径/埋入比/高厚比/倾角/幅度/频率全部钳在槽与谱位规格带内', () => {
    for (let slot = 0; slot < FIELD_ROCK_SLOTS.length; slot++) {
      const spec = FIELD_ROCK_SLOTS[slot]!;
      const band = ROUNDNESS_BANDS[spec.roundness];
      for (let s = 0; s < 100; s++) {
        const m = deriveFieldRockMorph(slot, s * 2654435761 + 12345);
        expect(m.diameter).toBeGreaterThanOrEqual(spec.diameter[0] - 1e-9);
        expect(m.diameter).toBeLessThanOrEqual(spec.diameter[1] + 1e-9);
        expect(m.burialRatio).toBeGreaterThanOrEqual(spec.burialRatio[0] - 1e-9);
        expect(m.burialRatio).toBeLessThanOrEqual(spec.burialRatio[1] + 1e-9);
        expect(m.heightRatio).toBeGreaterThanOrEqual(spec.heightRatio[0] - 1e-9);
        expect(m.heightRatio).toBeLessThanOrEqual(spec.heightRatio[1] + 1e-9);
        expect(m.depthRatio).toBeGreaterThanOrEqual(spec.depthRatio[0] - 1e-9);
        expect(m.depthRatio).toBeLessThanOrEqual(spec.depthRatio[1] + 1e-9);
        expect(m.tiltDeg).toBeGreaterThanOrEqual(spec.tilt[0] - 1e-9);
        expect(m.tiltDeg).toBeLessThanOrEqual(spec.tilt[1] + 1e-9);
        expect(m.amp).toBeGreaterThanOrEqual(band.amp[0] - 1e-9);
        expect(m.amp).toBeLessThanOrEqual(band.amp[1] + 1e-9);
        expect(m.waves).toHaveLength(spec.waves); // 结构计数恒定（rng 消费次数恒等）
        for (const w of m.waves) {
          expect(w.freq).toBeGreaterThanOrEqual(band.freq[0] - 1e-9);
          expect(w.freq).toBeLessThanOrEqual(band.freq[1] + 1e-9);
        }
      }
    }
  });

  it('四级谱位幅度带互不相交：圆 < 次圆 < 次棱 < 棱（护栏结构面——跨带即跨磨圆读向）', () => {
    expect(ROUNDNESS_BANDS.rounded.amp[1]).toBeLessThan(ROUNDNESS_BANDS.subrounded.amp[0]);
    expect(ROUNDNESS_BANDS.subrounded.amp[1]).toBeLessThan(ROUNDNESS_BANDS.subangular.amp[0]);
    expect(ROUNDNESS_BANDS.subangular.amp[1]).toBeLessThan(ROUNDNESS_BANDS.angular.amp[0]);
  });
});

describe('粒径谱两段结构与埋深语义（野石身份面 + 与置石域界操作化）', () => {
  it('两段离散段（Spec 摘要 #3）：漂石槽带下界 ≥0.3、卵石槽带上界 ≤0.2、无槽跨 0.2–0.3 间隙（野石带独立锚定）', () => {
    let boulder = 0;
    let pebble = 0;
    for (const spec of FIELD_ROCK_SLOTS) {
      if (spec.diameter[0] >= 0.3) boulder++;
      else if (spec.diameter[1] <= 0.2) pebble++;
      else throw new Error(`槽粒径带 [${spec.diameter}] 跨 0.2–0.3 间隙——野石带两段结构破缺`);
    }
    expect(boulder, '漂石端段（0.3–1.2m）').toBeGreaterThanOrEqual(1);
    expect(pebble, '卵石端段（0.02–0.2m）').toBeGreaterThanOrEqual(1);
    expect(boulder + pebble).toBe(FIELD_ROCK_SLOTS.length); // 全槽落段（互斥——带不重叠 0.3 > 0.2）
  });

  it('名义粒径构造锚：6 槽 realized 包围盒最长轴 = deriveFieldRockMorph.d 且 ∈ 槽带', () => {
    for (let slot = 0; slot < FIELD_ROCK_SLOTS.length; slot++) {
      const spec = FIELD_ROCK_SLOTS[slot]!;
      const m = deriveFieldRockMorph(slot, canonicalSeed(slot));
      const source = buildTracked({ seed: canonicalSeed(slot) });
      const d = maxExtentOf(source.geometry);
      expect(d, `槽 ${slot} realized 粒径 = 构造锚 morph.d`).toBeCloseTo(m.diameter, 5);
      expect(d).toBeGreaterThanOrEqual(spec.diameter[0] - 1e-6);
      expect(d).toBeLessThanOrEqual(spec.diameter[1] + 1e-6);
    }
  });

  it('埋入比构造锚：minY = −比×H 逐位命中（minY 严格负 + maxY = (1−比)×H）', () => {
    for (let slot = 0; slot < FIELD_ROCK_SLOTS.length; slot++) {
      const m = deriveFieldRockMorph(slot, canonicalSeed(slot));
      const source = buildTracked({ seed: canonicalSeed(slot) });
      source.geometry.computeBoundingBox();
      const bb = source.geometry.boundingBox!;
      const H = bb.max.y - bb.min.y;
      expect(bb.min.y, `槽 ${slot} minY 严格负（自然嵌土）`).toBeLessThan(0);
      expect(bb.min.y, `槽 ${slot} minY = −埋入比×全高`).toBeCloseTo(-m.burialRatio * H, 5);
      expect(bb.max.y, `槽 ${slot} maxY = (1−埋入比)×全高`).toBeCloseTo((1 - m.burialRatio) * H, 5);
    }
  });

  it('埋入比工程带：全槽 realized |minY|/全高 ∈ [1/6, 1/3]（Spec #16 下缘 1/5–1/3 包络——野石比值带锚，无置石绝对下限）', () => {
    for (let slot = 0; slot < FIELD_ROCK_SLOTS.length; slot++) {
      const source = buildTracked({ seed: canonicalSeed(slot) });
      source.geometry.computeBoundingBox();
      const bb = source.geometry.boundingBox!;
      const ratio = -bb.min.y / (bb.max.y - bb.min.y);
      expect(ratio, `槽 ${slot} 埋入比 ≥1/6（露土主体不深陷）`).toBeGreaterThanOrEqual(1 / 6 - 1e-6);
      expect(ratio, `槽 ${slot} 埋入比 ≤1/3（下缘埋入带上界）`).toBeLessThanOrEqual(1 / 3 + 1e-6);
    }
    // 槽带单源派生面：全槽埋入比带 ⊂ [1/6, 1/3]（形态护栏前置——带内采样不可能出界）
    for (const spec of FIELD_ROCK_SLOTS) {
      expect(spec.burialRatio[0]).toBeGreaterThanOrEqual(1 / 6 - 1e-9);
      expect(spec.burialRatio[1]).toBeLessThanOrEqual(1 / 3 + 1e-9);
    }
  });
});

describe('色卡三卡消费（石变埋深不变——D44 设施同则移植，027.1 语义镜像）', () => {
  it('缺省路径逐位一致：build() 与显式 default 卡的石体同为灰青 #727d85 / roughness 0.90', () => {
    expect(materialOf(buildTracked()).color.getHexString()).toBe('727d85');
    expect(materialOf(buildTracked()).roughness).toBeCloseTo(0.9, 6);
    expect(materialOf(buildTracked({ preset: DEFAULT_COLOR_PRESET_ID })).color.getHexString()).toBe('727d85');
  });

  it('ochre / moss 卡色锚：#b08a4f / roughness 0.84（河磨锈橙干态）；#7b8760 / roughness 0.95（苔面）', () => {
    const ochre = materialOf(buildTracked({ seed: canonicalSeed(2), preset: 'ochre' }));
    const moss = materialOf(buildTracked({ seed: canonicalSeed(2), preset: 'moss' }));
    expect(ochre.color.getHexString()).toBe('b08a4f');
    expect(ochre.roughness).toBeCloseTo(0.84, 6);
    expect(moss.color.getHexString()).toBe('7b8760');
    expect(moss.roughness).toBeCloseTo(0.95, 6);
  });

  it('石变埋深不变·几何面：跨三卡 geometry 逐位同构（position/index 全等 + 同面数）', () => {
    const seed = canonicalSeed(1);
    const cards = [undefined, 'ochre', 'moss'].map((preset) => buildTracked(preset === undefined ? { seed } : { seed, preset }));
    for (const card of cards) {
      expect(card.geometry.getAttribute('position').array).toEqual(cards[0]!.geometry.getAttribute('position').array);
      expect(card.geometry.getIndex()!.array).toEqual(cards[0]!.geometry.getIndex()!.array);
      expect(trianglesOf(card)).toBe(trianglesOf(cards[0]!));
    }
  });

  it('未知卡 id 防御归默认卡（读侧归一在 resolveDeclaredPreset；build 防御面只认本资产三卡）', () => {
    const fallback = materialOf(buildTracked({ preset: 'nonexistent-card' }));
    expect(fallback.color.getHexString()).toBe('727d85');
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

  it('底材参数域：全卡 metalness 0（无机矿物零金属）+ 槽谱位 flatShading 与 ROUNDNESS_BANDS 单源一致', () => {
    for (let slot = 0; slot < FIELD_ROCK_SLOTS.length; slot++) {
      const spec = FIELD_ROCK_SLOTS[slot]!;
      const material = materialOf(buildTracked({ seed: canonicalSeed(slot), preset: 'moss' }));
      expect(material.metalness).toBe(0);
      expect(material.flatShading, `槽 ${slot}（${spec.roundness}）棱面化谱位一致`).toBe(
        ROUNDNESS_BANDS[spec.roundness].flat,
      );
    }
  });
});

describe('石材质配方消费（Step 2 终态——磨圆谱位分基面 + 苔卡野外语境覆位）', () => {
  it('干石卡按谱位分基面：棱角/次棱槽（0/1）挂 facility:rock-grain（风化粗面直复用）、圆/次圆槽（2–5）挂 facility:pebble-smooth（水磨零方向槽）；跨底色同键共享 program', () => {
    for (let slot = 0; slot < FIELD_ROCK_SLOTS.length; slot++) {
      const spec = FIELD_ROCK_SLOTS[slot]!;
      const def = materialOf(buildTracked({ seed: canonicalSeed(slot) }));
      const ochre = materialOf(buildTracked({ seed: canonicalSeed(slot), preset: 'ochre' }));
      const expected = spec.roundness === 'rounded' || spec.roundness === 'subrounded'
        ? 'facility:pebble-smooth' // 河磨水磨面（竖向侵蚀槽与「水磨浑圆 >95%」读向矛盾——裁决记档模块头）
        : 'facility:rock-grain'; // 风化粗面（草地缀石/旱溪边石语境成立）
      expect(def.customProgramCacheKey(), `槽 ${slot}（${spec.roundness}）`).toBe(expected);
      expect(ochre.customProgramCacheKey(), `槽 ${slot} 干石两卡底色差异走材质 uniform`).toBe(expected);
      expect(Object.prototype.hasOwnProperty.call(def, 'onBeforeCompile'), '应挂配方注入').toBe(true);
      expect(def.defines?.USE_UV, '无贴图材质的 vUv 通路').toBe('');
    }
    // 底材语义保持（注入只在其上叠加细节——既有色卡断言面不变的复认）
    expect(materialOf(buildTracked()).color.getHexString()).toBe('727d85');
    expect(materialOf(buildTracked({ preset: 'ochre' })).color.getHexString()).toBe('b08a4f');
  });

  it('moss 卡全槽挂 facility:pebble-moss（野外阴湿语境上部+侧面苔被带——与 rock-moss 观赏置石下部带语境相反，直复用否决）；苔绿基底语义保持', () => {
    for (let slot = 0; slot < FIELD_ROCK_SLOTS.length; slot++) {
      const spec = FIELD_ROCK_SLOTS[slot]!;
      const moss = materialOf(buildTracked({ seed: canonicalSeed(slot), preset: 'moss' }));
      expect(moss.customProgramCacheKey(), `槽 ${slot}（${spec.roundness}）全槽共享苔键`).toBe('facility:pebble-moss');
      expect(moss.color.getHexString()).toBe('7b8760'); // 苔绿基底（swatch 同源——上部苔被由底色承载）
      expect(moss.roughness).toBeCloseTo(0.95, 6);
    }
  });

  it('flatShading 谱位与注入键正交：moss 卡同键跨 flat（槽 1）/non-flat（槽 2）两谱位（three program 缓存参数自动分档——不假设两谱位同 program）', () => {
    const flat = materialOf(buildTracked({ seed: canonicalSeed(1), preset: 'moss' })); // 槽 1 棱角（旱溪边石块状读向）
    const smooth = materialOf(buildTracked({ seed: canonicalSeed(2), preset: 'moss' })); // 槽 2 圆（大水冲石读向）
    expect(flat.customProgramCacheKey()).toBe(smooth.customProgramCacheKey()); // 苔键全槽同源（质感面不分谱位）
    expect(flat.flatShading).toBe(true); // 谱位差异由 flatShading program 参数承载，非配方键
    expect(smooth.flatShading).toBe(false);
  });
});

describe('散布主力性能位与 uv 域（任务书裁决位 3 + Step 2 配方前提）', () => {
  it('单值材质形态：material 非数组 + geometry 零 groups（单基元无部件合并——散布合批 1 draw call 档，材质组数不随卡变）', () => {
    for (const preset of [undefined, 'ochre', 'moss']) {
      for (let slot = 0; slot < FIELD_ROCK_SLOTS.length; slot++) {
        const source = buildTracked(preset === undefined ? { seed: canonicalSeed(slot) } : { seed: canonicalSeed(slot), preset });
        expect(Array.isArray(source.material), `槽 ${slot} 单材质单值形态`).toBe(false);
        expect(source.geometry.groups, `槽 ${slot} 零分组`).toHaveLength(0);
      }
    }
  });

  it('面数账：单槽 ≤1200 线 + 目标带 ≤800 + 多槽上界实数 = meta.triangleCount（768 = 槽 1 Box 8）', () => {
    let max = 0;
    for (let slot = 0; slot < FIELD_ROCK_SLOTS.length; slot++) {
      const tris = trianglesOf(buildTracked({ seed: canonicalSeed(slot) }));
      expect(tris, `槽 ${slot} 面数线（任务书散布高频档）`).toBeLessThanOrEqual(1200);
      expect(tris, `槽 ${slot} 目标带`).toBeLessThanOrEqual(800);
      expect(tris).toBeLessThanOrEqual(meta.triangleCount!);
      max = Math.max(max, tris);
    }
    expect(max).toBe(meta.triangleCount); // 声明 = 实测上界
  });

  it('uv 满 [0,1]²：u 环绕 / v 全高归一（苔面/湿润相配方的 v 域前提）', () => {
    for (let slot = 0; slot < FIELD_ROCK_SLOTS.length; slot++) {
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
