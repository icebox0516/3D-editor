/**
 * tests/runtime/procedural/assets/asset_stepping_stone.test.ts —— 汀步石资产测试
 * （T027.5 自然小物第五例：natural-prop family 第五消费者零扩 + 园路铺装功能轴
 * ——minY/maxY 语义第五例「功能踏面」+ 形制护栏 + uv 帧冻结契约的资产侧）。
 *
 * 覆盖（D40 五者准入 = 新资产新语义；组织沿 asset_field_rock.test.ts 先例、内容
 * 按本资产语义）：
 * - 槽路由两级确定性（D19）：canonical 槽种子（morphSeedOf）两次 build 逐位全等；
 *   异槽形态互异；无参路径 = slot-0 锚点；非槽种子回落 slot-0 谱位确定性保持；
 * - 形制护栏钳制（Spec §8 + 摘要 #10）：deriveSteppingStoneMorph 参数域采样
 *   100 seed/槽——进深/径比/出露/长宽比/微倾/毛边/顶面起伏/边缘下削/底缘收分
 *   全部钳在槽规格带内（参数域钳制非事后过滤）；**毛边↔切边三带互不相交**
 *   （slab 恒 0 直棱 0 带 < disc 圆度微扰带 < ragged 毛边带——seed 形变不跨形制
 *   端点）；slab 直棱 realized（de-rotate 后顶缘严格落矩形四直边）；
 * - 出露高与埋置带（Spec #7/#8 + §4 功能踏面第五例）：maxY = 出露 E 构造锚逐位
 *   命中 + E 落出露语境带（水 [0.06,0.10] ∥ 土 [0.02,0.06] 互不相交）；minY =
 *   −(厚−出露) = −B 构造锚 + 全高 = 全厚 T（maxY/minY/全高三锚精确——板体座平
 *   构造）；厚径比 T/d = d·r 构造锚 ⊂ 承重锚包络 [1/8, 1/5]（disc 产品端例外
 *   记档）；埋置 B ≥ MIN_EMBED（垫层座置恒有埋入）；
 * - 踏面水平护栏（「上面比较平」+ 平整度语义）：realized 顶面 y 极差 ≤ 0.075
 *   工程带（canonical + 采样 seed——板体座平、倾/起伏全由顶面场承载小带）；
 * - uv 帧冻结契约（Step 2 苔覆键核心依赖——踩踏排除带/水线环带/顶侧处理分离）：
 *   顶/侧 v 域二分区（顶面 v∈[0.5,1]、侧底 v∈[0,0.5) + 共位缘对硬边分区）；顶面
 *   中央-边缘径向场（v = 0.5+0.5·ρ——fan 重心采样径向线性单调逐位命中）；侧面
 *   高度场（v 线性于 y + 水线 y=0 落 (0,0.5)——重力朝向天然对齐）；
 * - 面数线（散布消费最强候选）：单槽 ≤1200 线 + 目标带 ≤800 + meta.
 *   triangleCount = 多槽上界实数（432）；realized 进深构造锚（de-rotate 包围盒
 *   短边 = morph.depth——第一身份尺寸）+ 绕序健康面（顶面缘法线朝上 + 侧壁外向）；
 * - 色卡三卡·石变埋深不变（D44 设施同则移植，027.1 色值链承接）：跨卡 geometry
 *   逐位同构；未知卡防御归默认卡；swatch 与底色同源；材质键接线（Step 2 承接
 *   评估裁定：rock-grain 直复用否决 ⇒ 分基面新键——default/ochre = stepping-grain
 *   跨底色同键、moss = stepping-moss 踩踏排除带独立键）+ flatShading 形制谱位
 *   与注入键正交。
 * 边界：族级共享断言零复制（EXPECTED_TAXONOMY/EXPECTED_PRESETS 锁表、注册计数
 * 接线归 Step 3 主代理机械面）；sourceKey 分桶/缓存共享归 T024 体系测试。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import {
  build,
  deriveSteppingStoneMorph,
  meta,
  MIN_EMBED,
  STEPPING_STONE_SLOTS,
} from '../../../../src/runtime/procedural/assets/asset_stepping_stone.asset';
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

/** 顶面区顶点（v ≥ 0.5 分区——踏面）索引集 */
function topRegionIndices(geometry: THREE.BufferGeometry): number[] {
  const uv = geometry.getAttribute('uv') as THREE.BufferAttribute;
  const idx: number[] = [];
  for (let i = 0; i < uv.count; i++) if (uv.getY(i) >= 0.5) idx.push(i);
  return idx;
}

/** 顶面区 y 极差（踏面水平护栏 realized 口径） */
function topYSpan(geometry: THREE.BufferGeometry): number {
  const pos = geometry.getAttribute('position') as THREE.BufferAttribute;
  let lo = Infinity;
  let hi = -Infinity;
  for (const i of topRegionIndices(geometry)) {
    lo = Math.min(lo, pos.getY(i));
    hi = Math.max(hi, pos.getY(i));
  }
  return hi - lo;
}

/** de-rotate（绕质心回转 −yaw）：恢复局部系包围盒水平边长（质心 = 顶面心副本位置） */
function localExtentsOf(
  geometry: THREE.BufferGeometry,
  morph: { yaw: number },
): { sizeX: number; sizeZ: number; rimLocal: { x: number; z: number }[] } {
  const pos = geometry.getAttribute('position') as THREE.BufferAttribute;
  const uv = geometry.getAttribute('uv') as THREE.BufferAttribute;
  const cx = pos.getX(0);
  const cz = pos.getZ(0); // 顶面心副本 = 轮廓质心（fan 中心）
  const cos = Math.cos(-morph.yaw);
  const sin = Math.sin(-morph.yaw);
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  const rimLocal: { x: number; z: number }[] = [];
  for (let i = 0; i < pos.count; i++) {
    const lx = (pos.getX(i) - cx) * cos - (pos.getZ(i) - cz) * sin;
    const lz = (pos.getX(i) - cx) * sin + (pos.getZ(i) - cz) * cos;
    minX = Math.min(minX, lx); maxX = Math.max(maxX, lx);
    minZ = Math.min(minZ, lz); maxZ = Math.max(maxZ, lz);
    if (uv.getY(i) >= 0.999) rimLocal.push({ x: lx, z: lz }); // 顶面缘（局部系）
  }
  return { sizeX: maxX - minX, sizeZ: maxZ - minZ, rimLocal };
}

describe('meta 契约（nature 大类 + natural-prop family 第五消费者零扩）', () => {
  it('id / category / taxonomy / shapeFamily size 6 / variants（无 hueJitter）/ 单档缺省', () => {
    expect(meta.id).toBe('asset_stepping_stone');
    expect(meta.category).toBe('nature');
    expect(meta.taxonomy).toEqual({ category: 'nature', family: 'natural-prop' }); // 第五消费者——零 enum 变更（值已在）
    expect(meta.shapeFamily).toEqual({ size: 6 });
    expect(meta.variants).toEqual({ scaleJitter: 0.08, rotationJitter: 180 }); // 同链规格近齐 → 小 jitter；hueJitter 不用——石色域由色卡表达
    expect(meta.levels).toBeUndefined(); // 单档缺省（不声明 levels/representations）
    expect(meta.representations).toBeUndefined();
    expect(meta.presetSplitsGeometry).toBeUndefined(); // 色不进几何
  });

  it('presets 三卡（default/ochre/moss——027.1 色值链承接）+ proceduralProfile 跨槽实测带 + triangleCount 上界实数', () => {
    expect(meta.presets.map((p) => p.id)).toEqual([DEFAULT_COLOR_PRESET_ID, 'ochre', 'moss']);
    expect(meta.proceduralProfile!.heightRange).toEqual({ min: 0.061, max: 0.127 }); // 全高（= 全厚 T，max−min——027.1 口径统一）canonical 实测；露出高带（maxY 口径）= [0.028, 0.082] 记账于模块头
    expect(meta.proceduralProfile!.widthRange).toEqual({ min: 0.429, max: 1.342 });
    expect(meta.triangleCount).toBe(432);
  });
});

describe('槽路由确定性（D19 两级：seed 选槽架构自动 + morphSeed 形变）', () => {
  it('canonical 槽种子两次 build：position / uv / normal / index 逐位全等（6 槽全量）', () => {
    for (let slot = 0; slot < STEPPING_STONE_SLOTS.length; slot++) {
      const a = buildTracked({ seed: canonicalSeed(slot) });
      const b = buildTracked({ seed: canonicalSeed(slot) });
      expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
      expect(a.geometry.getAttribute('uv').array).toEqual(b.geometry.getAttribute('uv').array);
      expect(a.geometry.getAttribute('normal').array).toEqual(b.geometry.getAttribute('normal').array);
      expect(a.geometry.getIndex()!.array).toEqual(b.geometry.getIndex()!.array);
    }
  });

  it('异槽形态互异：6 槽 canonical position 数组两两不同', () => {
    const sources = STEPPING_STONE_SLOTS.map((_, slot) => buildTracked({ seed: canonicalSeed(slot) }));
    for (let i = 0; i < sources.length; i++) {
      for (let j = i + 1; j < sources.length; j++) {
        expect(sources[i]!.geometry.getAttribute('position').array).not.toEqual(
          sources[j]!.geometry.getAttribute('position').array,
        );
      }
    }
  });

  it('种子回落双路径：无参 = slot-0 锚点逐位同石；非槽种子回落 slot-0 谱位消费该种子（确定性保持——garden_rock 先例同构）', () => {
    const a = buildTracked();
    const b = buildTracked({ seed: canonicalSeed(0) });
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    const c = buildTracked({ seed: 987654321 });
    const d = buildTracked({ seed: 987654321 });
    expect(c.geometry.getAttribute('position').array).toEqual(d.geometry.getAttribute('position').array);
    expect(c.geometry.getAttribute('position').array).not.toEqual(b.geometry.getAttribute('position').array);
  });

  it('每次调用构造新资源（geometry / material 引用不同——缓存契约）', () => {
    const a = buildTracked({ seed: canonicalSeed(3) });
    const b = buildTracked({ seed: canonicalSeed(3) });
    expect(b.geometry).not.toBe(a.geometry);
    expect(b.material).not.toBe(a.material);
  });
});

describe('形制护栏钳制（毛边 ↔ 切边互不相交——Spec §8 同链形制统一护栏）', () => {
  it('deriveSteppingStoneMorph 参数域采样 100 seed/槽：进深/径比/出露/长宽比/微倾/毛边/起伏/下削/收分全部钳在槽规格带内', () => {
    for (let slot = 0; slot < STEPPING_STONE_SLOTS.length; slot++) {
      const spec = STEPPING_STONE_SLOTS[slot]!;
      for (let s = 0; s < 100; s++) {
        const m = deriveSteppingStoneMorph(slot, s * 2654435761 + 12345);
        expect(m.depth).toBeGreaterThanOrEqual(spec.depth[0] - 1e-9);
        expect(m.depth).toBeLessThanOrEqual(spec.depth[1] + 1e-9);
        expect(m.ratio).toBeGreaterThanOrEqual(spec.ratio[0] - 1e-9);
        expect(m.ratio).toBeLessThanOrEqual(spec.ratio[1] + 1e-9);
        expect(m.aspect).toBeGreaterThanOrEqual(spec.aspect[0] - 1e-9);
        expect(m.aspect).toBeLessThanOrEqual(spec.aspect[1] + 1e-9);
        expect(m.tiltDeg).toBeGreaterThanOrEqual(spec.tilt[0] - 1e-9);
        expect(m.tiltDeg).toBeLessThanOrEqual(spec.tilt[1] + 1e-9);
        expect(m.edgeAmp).toBeGreaterThanOrEqual(spec.edge[0] - 1e-9);
        expect(m.edgeAmp).toBeLessThanOrEqual(spec.edge[1] + 1e-9);
        expect(m.crownAmp).toBeGreaterThanOrEqual(spec.crown[0] - 1e-9);
        expect(m.crownAmp).toBeLessThanOrEqual(spec.crown[1] + 1e-9);
        expect(m.rimDip).toBeGreaterThanOrEqual(spec.rim[0] - 1e-9);
        expect(m.rimDip).toBeLessThanOrEqual(spec.rim[1] + 1e-9);
        expect(m.skirt).toBeGreaterThanOrEqual(spec.skirt[0] - 1e-9);
        expect(m.skirt).toBeLessThanOrEqual(spec.skirt[1] + 1e-9);
        expect(m.contourWaves).toHaveLength(spec.contourWaves); // 结构计数恒定（rng 消费次数恒等）
        expect(m.crownWaves).toHaveLength(spec.crownWaves);
      }
    }
  });

  it('毛边↔切边三带互不相交：slab 恒 0（切边直棱 0 带）< disc 圆度微扰 < ragged 毛边——seed 形变不跨形制端点', () => {
    const bands = { ragged: STEPPING_STONE_SLOTS[0]!.edge, disc: STEPPING_STONE_SLOTS[5]!.edge };
    for (const spec of STEPPING_STONE_SLOTS) {
      if (spec.form === 'slab') {
        expect(spec.edge).toEqual([0, 0]); // 硬 0 带（直棱）
        for (let s = 0; s < 50; s++) {
          expect(deriveSteppingStoneMorph(STEPPING_STONE_SLOTS.indexOf(spec), s * 7919 + 11).edgeAmp).toBe(0);
        }
      }
    }
    expect(bands.disc[1]).toBeLessThan(bands.ragged[0]); // disc 上界 < ragged 下界
    expect(bands.disc[0]).toBeGreaterThan(0); // > slab 0 带上界
    // ragged/disc realized 幅度恒 > 0（毛边/圆度端不可退化为直棱）
    for (let s = 0; s < 50; s++) {
      expect(deriveSteppingStoneMorph(0, s * 104729 + 3).edgeAmp).toBeGreaterThan(0);
      expect(deriveSteppingStoneMorph(5, s * 104729 + 3).edgeAmp).toBeGreaterThan(0);
    }
  });

  it('slab 直棱 realized：de-rotate 后顶面缘严格落矩形四直边（x ∈ ±d/2、z ∈ ±长边/2——切边直棱几何表达）', () => {
    for (const slot of [3, 4]) {
      const morph = deriveSteppingStoneMorph(slot, canonicalSeed(slot));
      const { rimLocal } = localExtentsOf(buildTracked({ seed: canonicalSeed(slot) }).geometry, morph);
      const halfD = morph.depth / 2;
      const halfL = (morph.depth * morph.aspect) / 2;
      for (const p of rimLocal) {
        const onXEdge = Math.abs(Math.abs(p.x) - halfD) < 1e-5;
        const onZEdge = Math.abs(Math.abs(p.z) - halfL) < 1e-5;
        expect(onXEdge || onZEdge, `槽 ${slot} 顶缘点落在矩形直边上 (${p.x.toFixed(4)}, ${p.z.toFixed(4)})`).toBe(true);
      }
    }
  });
});

describe('出露高与埋置带（minY/maxY 语义第五例「功能踏面」——Spec #7/#8/§4）', () => {
  it('maxY = 出露 E 构造锚逐位命中（功能语义顶点——maxY 精确 = morph.exposure，非观赏高）', () => {
    for (let slot = 0; slot < STEPPING_STONE_SLOTS.length; slot++) {
      const m = deriveSteppingStoneMorph(slot, canonicalSeed(slot));
      const source = buildTracked({ seed: canonicalSeed(slot) });
      source.geometry.computeBoundingBox();
      expect(source.geometry.boundingBox!.max.y, `槽 ${slot} maxY = 踏面高 E`).toBeCloseTo(m.exposure, 5);
    }
  });

  it('出露语境带护栏：realized E 落槽语境带 ⊂ 水 [0.06,0.10] ∥ 土 [0.02,0.06]（互不相交——seed 形变不跨语境端点）', () => {
    let waterMax = -Infinity;
    let soilMax = -Infinity;
    for (let slot = 0; slot < STEPPING_STONE_SLOTS.length; slot++) {
      const spec = STEPPING_STONE_SLOTS[slot]!;
      // 结构面：槽 exposure 带 ⊂ 语境带
      expect(spec.exposure[0]).toBeGreaterThanOrEqual(spec.contextBand[0] - 1e-9);
      expect(spec.exposure[1]).toBeLessThanOrEqual(spec.contextBand[1] + 1e-9);
      if (spec.contextBand[0] >= 0.06) waterMax = Math.max(waterMax, spec.exposure[1]);
      else soilMax = Math.max(soilMax, spec.exposure[1]);
      // realized 面：100 seed 采样 E 恒落语境带（含构造钳 E = min(raw, T−MIN_EMBED) 路径）
      for (let s = 0; s < 100; s++) {
        const m = deriveSteppingStoneMorph(slot, s * 2654435761 + 4242);
        expect(m.exposure, `槽 ${slot} seed${s} 出露落语境带`).toBeGreaterThanOrEqual(spec.contextBand[0] - 1e-9);
        expect(m.exposure).toBeLessThanOrEqual(spec.contextBand[1] + 1e-9);
        expect(m.exposure).toBeLessThanOrEqual(m.thickness - MIN_EMBED + 1e-9); // 构造钳
        expect(m.embed).toBeGreaterThanOrEqual(MIN_EMBED - 1e-9); // 垫层座置恒有埋入（基座不外露）
      }
    }
    expect(soilMax, '土带上界 < 水带下界（语境带互不相交）').toBeLessThan(0.06);
    expect(waterMax).toBeGreaterThanOrEqual(0.06);
  });

  it('minY = −(厚−出露) 构造锚 + 全高 = 全厚 T（maxY/minY/全高三锚精确——板体座平构造，minY 语义 = 垫层座置段非置石生根）', () => {
    for (let slot = 0; slot < STEPPING_STONE_SLOTS.length; slot++) {
      const m = deriveSteppingStoneMorph(slot, canonicalSeed(slot));
      const source = buildTracked({ seed: canonicalSeed(slot) });
      source.geometry.computeBoundingBox();
      const bb = source.geometry.boundingBox!;
      expect(bb.min.y, `槽 ${slot} minY = −埋置 B`).toBeCloseTo(-m.embed, 5);
      expect(bb.min.y, `槽 ${slot} minY 严格负（座置埋入）`).toBeLessThan(0);
      expect(bb.max.y - bb.min.y, `槽 ${slot} 全高 = 全厚 T（构造和 E+B）`).toBeCloseTo(m.thickness, 5);
    }
  });

  it('厚径比构造锚：T = d·r 逐位命中槽 ratio 带 ⊂ 承重锚包络 [1/8, 1/5]（#6 五照片双问；disc 产品单点例外记档 ≥0.11）', () => {
    for (let slot = 0; slot < STEPPING_STONE_SLOTS.length; slot++) {
      const spec = STEPPING_STONE_SLOTS[slot]!;
      for (let s = 0; s < 50; s++) {
        const m = deriveSteppingStoneMorph(slot, s * 48271 + 77);
        expect(m.thickness / m.depth, `槽 ${slot} T/d 构造锚`).toBeCloseTo(m.ratio, 10);
        expect(m.ratio).toBeGreaterThanOrEqual(spec.ratio[0] - 1e-9);
        expect(m.ratio).toBeLessThanOrEqual(spec.ratio[1] + 1e-9);
        expect(m.ratio, '承重锚包络下界（disc 端 0.11–0.125 产品单点例外）').toBeGreaterThanOrEqual(0.11 - 1e-9);
        expect(m.ratio, '承重锚包络上界 1:5').toBeLessThanOrEqual(0.2 + 1e-9);
      }
    }
  });
});

describe('踏面水平护栏（「上面比较平」身份 + 平整度语义——倾/起伏全由顶面场承载小带）', () => {
  it('realized 顶面 y 极差 ≤ 0.075 工程带（canonical + 采样 seed；微倾 ≤2° + 起伏 ≤0.022·d + 下削 ≤0.014·d 钳制带）', () => {
    for (let slot = 0; slot < STEPPING_STONE_SLOTS.length; slot++) {
      for (let s = 0; s < 12; s++) {
        const seed = s === 0 ? canonicalSeed(slot) : s * 15485863 + slot;
        const source = buildTracked({ seed });
        const span = topYSpan(source.geometry);
        expect(span, `槽 ${slot} seed${s} 顶面 y 极差（踏面水平）`).toBeLessThanOrEqual(0.075);
      }
    }
  });
});

describe('uv 帧冻结契约（Step 2 苔覆键核心依赖——踩踏排除带 / 水线环带 / 顶侧处理分离）', () => {
  it('顶/侧 v 域二分区：顶面（踏面）v ∈ [0.5,1]、侧面+底面 v ∈ [0,0.5)；共位缘对硬边分区（同 3D 位置 v=1 ↔ v<0.5）', () => {
    for (let slot = 0; slot < STEPPING_STONE_SLOTS.length; slot++) {
      const geometry = buildTracked({ seed: canonicalSeed(slot) }).geometry;
      const uv = geometry.getAttribute('uv') as THREE.BufferAttribute;
      const pos = geometry.getAttribute('position') as THREE.BufferAttribute;
      let topCount = 0;
      let sideCount = 0;
      const rimByPos = new Map<string, number>(); // 顶面缘（v=1）位置索引
      for (let i = 0; i < uv.count; i++) {
        const v = uv.getY(i);
        expect(v).toBeGreaterThanOrEqual(-1e-6);
        expect(v).toBeLessThanOrEqual(1 + 1e-6);
        if (v >= 0.5) {
          topCount++;
          expect(v === 0.5 || v === 1, '顶面 v 只取心 0.5 / 缘 1（径向场两层）').toBe(true);
          if (v === 1) rimByPos.set(`${pos.getX(i)},${pos.getY(i)},${pos.getZ(i)}`, i);
        } else {
          sideCount++;
          expect(v).toBeLessThan(0.5);
        }
      }
      expect(topCount).toBeGreaterThan(0);
      expect(sideCount).toBeGreaterThan(0);
      // 共位缘对：每个顶面缘顶点存在同位置侧壁顶点（v<0.5）——盖壁硬边 = uv 分区所需独立顶点
      let pairs = 0;
      for (let i = 0; i < uv.count; i++) {
        if (uv.getY(i) < 0.5 && rimByPos.has(`${pos.getX(i)},${pos.getY(i)},${pos.getZ(i)}`)) pairs++;
      }
      expect(pairs, `槽 ${slot} 共位缘对（硬边分区）`).toBeGreaterThanOrEqual(rimByPos.size);
    }
  });

  it('中央-边缘径向场：顶面 fan tri 重心采样 v = 0.5+0.5·ρ 逐位命中（径向线性单调——踩踏排除带按 v 画带的前提）', () => {
    for (let slot = 0; slot < STEPPING_STONE_SLOTS.length; slot++) {
      const geometry = buildTracked({ seed: canonicalSeed(slot) }).geometry;
      const uv = geometry.getAttribute('uv') as THREE.BufferAttribute;
      const pos = geometry.getAttribute('position') as THREE.BufferAttribute;
      const index = geometry.getIndex()!;
      let fanTris = 0;
      const c = new THREE.Vector3();
      const r1 = new THREE.Vector3();
      const r2 = new THREE.Vector3();
      const m = new THREE.Vector3();
      const q = new THREE.Vector3();
      for (let t = 0; t < index.count; t += 3) {
        const a = index.getX(t);
        const b = index.getX(t + 1);
        const d = index.getX(t + 2);
        const vs = [uv.getY(a), uv.getY(b), uv.getY(d)];
        const centers = vs.filter((v) => v === 0.5).length;
        const rims = vs.filter((v) => v === 1).length;
        if (centers !== 1 || rims !== 2) continue; // 非顶面 fan tri（侧壁/底面）
        fanTris++;
        const ci = vs[0] === 0.5 ? a : vs[1] === 0.5 ? b : d;
        const ri = vs[0] === 1 ? a : vs[1] === 1 ? b : d;
        const rj = ri === a ? (ci === b ? d : b) : ri === b ? (ci === a ? d : a) : ci === a ? b : a;
        c.fromBufferAttribute(pos, ci);
        r1.fromBufferAttribute(pos, ri);
        r2.fromBufferAttribute(pos, rj);
        m.copy(c).add(r1).add(r2).divideScalar(3); // 重心
        q.copy(r1).add(r2).divideScalar(2); // 弦中点（射线与缘交点）
        const rho = m.distanceTo(c) / q.distanceTo(c); // 归一径距
        const vMid = (uv.getY(a) + uv.getY(b) + uv.getY(d)) / 3; // uv 重心插值
        expect(rho).toBeGreaterThan(0);
        expect(rho).toBeLessThan(1);
        expect(vMid, `槽 ${slot} fan tri 径向场 v = 0.5+0.5·ρ`).toBeCloseTo(0.5 + 0.5 * rho, 5);
      }
      expect(fanTris, `槽 ${slot} 顶面 fan tri 全量采样`).toEqual(STEPPING_STONE_SLOTS[slot]!.segments);
    }
  });

  it('侧面高度场：v 线性于 y（v = 0.499·(y−minY)/全高）+ 水线 y=0 落 (0,0.5)——重力朝向天然对齐（v 随 y 单调）', () => {
    for (let slot = 0; slot < STEPPING_STONE_SLOTS.length; slot++) {
      const m = deriveSteppingStoneMorph(slot, canonicalSeed(slot));
      const geometry = buildTracked({ seed: canonicalSeed(slot) }).geometry;
      const uv = geometry.getAttribute('uv') as THREE.BufferAttribute;
      const pos = geometry.getAttribute('position') as THREE.BufferAttribute;
      let minY = Infinity;
      for (let i = 0; i < pos.count; i++) minY = Math.min(minY, pos.getY(i));
      let sideTop = 0;
      for (let i = 0; i < uv.count; i++) {
        const v = uv.getY(i);
        if (v > 1e-4 && v < 0.5) { // 侧壁上缘环（v>0；底面 v=0）
          sideTop++;
          const expected = (0.499 * (pos.getY(i) - minY)) / m.thickness;
          expect(v, `槽 ${slot} 侧壁 v 线性于 y（水线环带消费域）`).toBeCloseTo(expected, 5);
        }
      }
      expect(sideTop).toBe(STEPPING_STONE_SLOTS[slot]!.segments);
      const waterlineV = (0.499 * m.embed) / m.thickness; // y=0 水线 → 侧壁 v
      expect(waterlineV).toBeGreaterThan(0);
      expect(waterlineV).toBeLessThan(0.5);
      // u 环绕满幅（单一经线缝 u≈0/1——配方容忍环缝）
      const uArr = geometry.getAttribute('uv') as THREE.BufferAttribute;
      let uMin = 1, uMax = 0;
      for (let i = 0; i < uArr.count; i++) {
        uMin = Math.min(uMin, uArr.getX(i));
        uMax = Math.max(uMax, uArr.getX(i));
      }
      expect(uMin).toBeGreaterThanOrEqual(-1e-6);
      expect(uMax).toBeLessThanOrEqual(1 + 1e-6);
      expect(uMax - uMin, `槽 ${slot} u 域满幅`).toBeGreaterThan(0.9);
    }
  });
});

describe('面数线与形态锚（散布消费最强候选——成链多实例）', () => {
  it('单值材质形态：material 非数组 + geometry 零 groups（单基元无部件合并——成链合批 1 draw call 档，材质组数不随卡变）', () => {
    for (const preset of [undefined, 'ochre', 'moss']) {
      for (let slot = 0; slot < STEPPING_STONE_SLOTS.length; slot++) {
        const source = buildTracked(preset === undefined ? { seed: canonicalSeed(slot) } : { seed: canonicalSeed(slot), preset });
        expect(Array.isArray(source.material), `槽 ${slot} 单材质单值形态`).toBe(false);
        expect(source.geometry.groups, `槽 ${slot} 零分组`).toHaveLength(0);
      }
    }
  });

  it('面数账与进深构造锚：单槽 ≤1200 线 + 目标带 ≤800 + 上界实数 = meta.triangleCount（432）；de-rotate 短边 = morph.depth（第一身份尺寸）', () => {
    let max = 0;
    for (let slot = 0; slot < STEPPING_STONE_SLOTS.length; slot++) {
      const m = deriveSteppingStoneMorph(slot, canonicalSeed(slot));
      const source = buildTracked({ seed: canonicalSeed(slot) });
      const tris = trianglesOf(source);
      expect(tris, `槽 ${slot} 面数线（任务书散布高频档）`).toBeLessThanOrEqual(1200);
      expect(tris, `槽 ${slot} 目标带`).toBeLessThanOrEqual(800);
      expect(tris).toBeLessThanOrEqual(meta.triangleCount!);
      max = Math.max(max, tris);
      const { sizeX, sizeZ } = localExtentsOf(source.geometry, m);
      expect(Math.min(sizeX, sizeZ), `槽 ${slot} 局部短边 = 进深 d（行走方向第一尺寸）`).toBeCloseTo(m.depth, 4);
    }
    expect(max).toBe(meta.triangleCount); // 声明 = 实测上界
  });

  it('绕序健康面：顶面缘法线 y ≥ 0.9（踏面朝上）+ 侧壁法线外向（沿环切向垂直方向——细长板短边墙的径向度量失效修正）', () => {
    for (let slot = 0; slot < STEPPING_STONE_SLOTS.length; slot++) {
      const geometry = buildTracked({ seed: canonicalSeed(slot) }).geometry;
      const pos = geometry.getAttribute('position') as THREE.BufferAttribute;
      const uv = geometry.getAttribute('uv') as THREE.BufferAttribute;
      const nrm = geometry.getAttribute('normal') as THREE.BufferAttribute;
      const cx = pos.getX(0);
      const cz = pos.getZ(0);
      let rimNormalY = Infinity;
      const ring: number[] = []; // 侧壁上缘环（v ∈ (0, 0.5)——底面 v=0 排除）
      for (let i = 0; i < uv.count; i++) {
        const v = uv.getY(i);
        if (v >= 0.999) rimNormalY = Math.min(rimNormalY, nrm.getY(i));
        if (v < 0.5 && v > 1e-4) ring.push(i);
      }
      expect(ring.length, `槽 ${slot} 侧壁上缘环计数`).toBe(STEPPING_STONE_SLOTS[slot]!.segments);
      // u = 方位角环绕单调 → 按 u 排序还原环序（共位质心被环包围，atan2 单调）
      ring.sort((a, b) => uv.getX(a) - uv.getX(b));
      const n = ring.length;
      for (let k = 0; k < n; k++) {
        const i = ring[k]!;
        const prev = ring[(k - 1 + n) % n]!;
        const next = ring[(k + 1) % n]!;
        // 环切向（前邻 → 后邻）；外向参照 = 切向垂直方向中背离质心的一侧（凸轮廓逐点外向）
        const tx = pos.getX(next) - pos.getX(prev);
        const tz = pos.getZ(next) - pos.getZ(prev);
        let ox = -tz;
        let oz = tx;
        if (ox * (pos.getX(i) - cx) + oz * (pos.getZ(i) - cz) < 0) {
          ox = -ox;
          oz = -oz;
        }
        const oLen = Math.hypot(ox, oz) || 1;
        const outward = (nrm.getX(i) * ox + nrm.getZ(i) * oz) / oLen;
        expect(outward, `槽 ${slot} 侧壁法线外向（切向垂直参照）`).toBeGreaterThan(0.7);
      }
      expect(rimNormalY, `槽 ${slot} 顶面缘法线朝上`).toBeGreaterThanOrEqual(0.9);
    }
  });
});

describe('色卡三卡消费（石变埋深不变——D44 设施同则移植，027.1 色值链承接）', () => {
  it('缺省路径逐位一致：build() 与显式 default 卡的石体同为灰青 #67707a / roughness 0.90（青石板岩第一石种）', () => {
    expect(materialOf(buildTracked()).color.getHexString()).toBe('67707a');
    expect(materialOf(buildTracked()).roughness).toBeCloseTo(0.9, 6);
    expect(materialOf(buildTracked({ preset: DEFAULT_COLOR_PRESET_ID })).color.getHexString()).toBe('67707a');
  });

  it('ochre / moss 卡色锚：#b08a4f / roughness 0.85（黄木纹碎拼系糙面）；#7b8760 / roughness 0.95（苔绿基底承载苔被）', () => {
    const ochre = materialOf(buildTracked({ seed: canonicalSeed(0), preset: 'ochre' }));
    const moss = materialOf(buildTracked({ seed: canonicalSeed(0), preset: 'moss' }));
    expect(ochre.color.getHexString()).toBe('b08a4f');
    expect(ochre.roughness).toBeCloseTo(0.85, 6);
    expect(moss.color.getHexString()).toBe('7b8760');
    expect(moss.roughness).toBeCloseTo(0.95, 6);
  });

  it('石变埋深不变·几何面：跨三卡 geometry 逐位同构（position/index 全等 + 同面数）', () => {
    const seed = canonicalSeed(2);
    const cards = [undefined, 'ochre', 'moss'].map((preset) => buildTracked(preset === undefined ? { seed } : { seed, preset }));
    for (const card of cards) {
      expect(card.geometry.getAttribute('position').array).toEqual(cards[0]!.geometry.getAttribute('position').array);
      expect(card.geometry.getIndex()!.array).toEqual(cards[0]!.geometry.getIndex()!.array);
      expect(trianglesOf(card)).toBe(trianglesOf(cards[0]!));
    }
  });

  it('未知卡 id 防御归默认卡（读侧归一在 resolveDeclaredPreset；build 防御面只认本资产三卡）+ swatch 与底色同源', () => {
    const fallback = materialOf(buildTracked({ preset: 'nonexistent-card' }));
    expect(fallback.color.getHexString()).toBe('67707a');
    expect(fallback.roughness).toBeCloseTo(0.9, 6);
    const def = materialOf(buildTracked());
    const ochre = materialOf(buildTracked({ preset: 'ochre' }));
    const moss = materialOf(buildTracked({ preset: 'moss' }));
    expect(meta.presets[0]!.swatch).toBe(`#${def.color.getHexString()}`);
    expect(meta.presets[1]!.swatch).toBe(`#${ochre.color.getHexString()}`);
    expect(meta.presets[2]!.swatch).toBe(`#${moss.color.getHexString()}`);
  });

  it('材质键接线（Step 2 承接评估裁定）：default/ochre 全槽挂 facility:stepping-grain（跨底色同键——rock-grain 直复用否决 ⇒ 分基面新键）、moss 全槽挂 facility:stepping-moss（踩踏排除带独立键）+ flatShading 形制谱位与注入键正交', () => {
    for (let slot = 0; slot < STEPPING_STONE_SLOTS.length; slot++) {
      const spec = STEPPING_STONE_SLOTS[slot]!;
      for (const preset of [undefined, 'ochre', 'moss']) {
        const material = materialOf(buildTracked(preset === undefined ? { seed: canonicalSeed(slot) } : { seed: canonicalSeed(slot), preset }));
        const expectedKey = preset === 'moss' ? 'facility:stepping-moss' : 'facility:stepping-grain';
        expect(material.customProgramCacheKey(), `槽 ${slot} 卡 ${preset ?? 'default'} 键接线（moss = 苔覆独立键，default/ochre 跨底色同键）`).toBe(expectedKey);
        expect(Object.prototype.hasOwnProperty.call(material, 'onBeforeCompile'), '应挂配方注入').toBe(true);
        expect(material.defines?.USE_UV, '无贴图材质的 vUv 通路（Step 2 v 域配方前提）').toBe('');
        expect(material.metalness, '无机矿物零金属').toBe(0);
        expect(material.flatShading, `槽 ${slot}（${spec.form}）形制谱位一致`).toBe(spec.flat);
      }
    }
  });
});
