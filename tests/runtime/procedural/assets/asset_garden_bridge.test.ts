/**
 * tests/runtime/procedural/assets/asset_garden_bridge.test.ts —— 景观桥
 * 资产测试（T028.6 建筑件第六成员：园桥语义首证 + 拱曲线结构语言首证 +
 * 契约第六消费者——构件间关系约束域〔跨空通行/临空安全/台阶人机工程〕+
 * 拱曲线身份探针 + taxonomy/presets 契约 + 几何计数 + 确定性 + 色卡消费的
 * 资产侧验证）。
 *
 * 覆盖（D40 五者准入 = 新资产新结构/参数语义面；组织沿 asset_pergola_corridor.
 * test.ts 先例、内容按本资产语义——建筑件 Workflow §Step 1 构件关系断言义务）：
 * - 构件关系域断言（人体工程学尺度锚承重面，Spec @1.0 §2 ★锚——跨径/矢跨比/
 *   桥宽/栏高/台阶强条是园桥身份承重面）：矢跨比 ∈ [1/6, 1/2]（#5 主锚——
 *   陡拱 1/2–1/4 主消费带）/ 净跨径 ∈ [7, 16]（#7 单孔实例簇）/ 桥宽 ∈
 *   [1.5, 3.0]（#6 人行石桥常规带）/ 栏高 ≥1.05（#1 临空护栏强条——从可踩踏
 *   面起算）+ ≤1.2（#16 厂家柱高带）/ 台阶级高 ≤0.15 + 踏面 ≥0.30（#5 强条
 *   双锚）/ 桥面坡 >18%（#4 纵坡超限梯道化——台阶化必要性证）/ 望柱间距设计
 *   档 ∈ [1.2, 2.0]（#15 比读带）/ 净通行带 ≥1.5（GB 6.1.7 梯道净宽——跨组
 *   一致性：桥宽 − 2×地袱宽）；
 * - 拱曲线身份探针（拱曲线结构语言承重面——与 028.4 亭攒尖覆盖轮廓曲线分立
 *   判据的任务书 Acceptance 必答）：拱圈环带顶点到拱弧圆心距离 ∈ 径向厚带
 *   〔R_IN − ε, R_OUT + ε〕（等截面圆弧 = 距圆心恒距——悬链/抛物线轴会漂出
 *   带，#6 圆弧拱工程主流锚的几何证）+ 拱腹顶 ≈ 净矢高（段化 flat 面偏差
 *   ≤0.03 容差）；
 * - 望柱位几何探针（#15 间距带 + 吸附工程化）：柱头帽顶面按所在踏面高聚类
 *   ——期望柱位表（桥头走道中点 ±4.375 / 踏面中点吸附 ±3.15、±1.45 / 平台
 *   跨中 0——均布 + 踏面中点吸附规则的几何结果）逐位命中 + 相邻柱距全落
 *   [1.2, 2.0] + 左右对称；
 * - 就位语义与几何计数：桥台底/拱脚贴地 minY = 0 + 跨中悬空（y<0.05 顶点
 *   |x| ≥ 4.0——建筑件域首例非全底贴地就位的几何证）+ 包围盒落
 *   proceduralProfile 声明带 + 面数 1376 = meta.triangleCount ≤1500 单体线 +
 *   两段合并分层恒等（0 桥身石面组 464 / 1 石栏杆组 912——Step 2 材质接线
 *   依赖面）+ 高度链（台顶 + 10×级高 + 柱身 + 柱头帽四段）；
 * - 确定性（D19 语义）：静态直构无 rng——两次 build 逐位全等 + seed 参数
 *   不消费（任意 seed = 无参路径逐位一致）；
 * - 色卡消费（D44——全石资产两组同变：整桥换石材语义，Spec §7「同桥形制/
 *   材质统一」+ 三照片全桥同色判读；无跨卡恒定材质组为如实退化态记档）：
 *   跨卡几何逐位同构（presetSplitsGeometry 不声明——跨卡共享几何）+ 两组
 *   随卡同变 + 未知卡防御回退默认卡 + swatch 与底色同源（两组消费面验证）；
 * - taxonomy/presets 契约（资产侧锁）：architecture/structure 第六消费者
 *   （既有值零新增）+ presets 双卡（Spec #24 石材色域双卡域 Verified / 色值
 *   Inferred 工程定档 D44 #7）+ shapeFamily {size:1} 声明闸门（presets 伴随
 *   义务，批 A 教训）+ scaleJitter 0 显式（跨径/矢跨比/台阶模数/栏高身份承重）。
 * 边界：族级共享断言零复制（EXPECTED_TAXONOMY/EXPECTED_PRESETS 锁表、注册
 *      计数接线归 Step 3 主代理机械面——本文件已含值域最小编译强制配对行）；
 *      sourceKey 分桶/缓存共享归 T024 体系测试。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { build, GARDEN_BRIDGE_PROFILE, meta } from '../../../../src/runtime/procedural/assets/asset_garden_bridge.asset';
import {
  ASSET_TAXONOMY_CATEGORIES,
  ASSET_TAXONOMY_FAMILIES,
  DEFAULT_COLOR_PRESET_ID,
} from '../../../../src/domain/assets';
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

function materialsOf(source: InstanceSource): THREE.MeshStandardMaterial[] {
  expect(Array.isArray(source.material), '材质分层（数组形态，0 桥身石面 / 1 石栏杆）').toBe(true);
  return source.material as THREE.MeshStandardMaterial[];
}

/** 三角面计数（非索引 merge：index 空时 = position.count/3） */
function trianglesOf(source: InstanceSource): number {
  const index = source.geometry.getIndex();
  return index ? index.count / 3 : source.geometry.getAttribute('position').count / 3;
}

/** 确定性比较：index 与全部 attributes 逐位相等（静态直构零 rng 验证） */
function geometriesIdentical(a: THREE.BufferGeometry, b: THREE.BufferGeometry): boolean {
  const countA = a.getIndex() ? a.getIndex()!.count : a.getAttribute('position').count;
  const countB = b.getIndex() ? b.getIndex()!.count : b.getAttribute('position').count;
  if (countA !== countB) return false;
  for (const name of Object.keys(a.attributes)) {
    const attrA = a.getAttribute(name) as THREE.BufferAttribute;
    const attrB = b.getAttribute(name) as THREE.BufferAttribute | undefined;
    if (!attrB || attrA.count !== attrB.count) return false;
    for (let i = 0; i < attrA.count; i++) if (attrA.getX(i) !== attrB.getX(i)) return false;
    if (attrA.itemSize > 1) {
      for (let i = 0; i < attrA.count; i++) if (attrA.getY(i) !== attrB.getY(i)) return false;
    }
    if (attrA.itemSize > 2) {
      for (let i = 0; i < attrA.count; i++) if (attrA.getZ(i) !== attrB.getZ(i)) return false;
    }
  }
  return true;
}

/** 望柱位期望表（柱头帽顶面 = 所在踏面高 + 柱身 1.06 + 帽 0.06——按踏面高
 *  分档聚类即柱位；推导：桥头柱 = 走道单元中点 ±(4.0+0.75/2)=±4.375、台阶
 *  柱 = 均布点踏面中点吸附 ±3.15〔踏面 3 中点〕/±1.45〔踏面 8 中点〕、跨中
 *  柱 = 平台单元中点 0；柱位 y = deckTop = 1.55/1.91/2.51/2.75） */
const EXPECTED_POSTS: { x: number; y: number }[] = [
  { x: -4.375, y: 1.55 },
  { x: -3.15, y: 1.91 },
  { x: -1.45, y: 2.51 },
  { x: 0, y: 2.75 },
  { x: 1.45, y: 2.51 },
  { x: 3.15, y: 1.91 },
  { x: 4.375, y: 1.55 },
];
const POST_BODY_HEIGHT = 1.06; // 望柱身高（资产私有——柱顶微高于寻杖顶）
const POST_CAP_HEIGHT = 0.06; // 柱头帽厚
const PLINTH_WIDTH = 0.22; // 地袱宽（净通行带链）

describe('asset_garden_bridge（景观桥——建筑件第六成员）', () => {
  it('构件关系域断言（园桥身份承重面）：矢跨比/跨径/桥宽/栏高强条/台阶强条/坡度梯道线/望柱间距/净通行带', () => {
    const p = GARDEN_BRIDGE_PROFILE;
    // 矢跨比：#5 主锚 1/2–1/6（span/rise ∈ [2, 6]）——陡拱 1/2–1/4 主消费带（#8）
    expect(p.span / p.rise).toBeGreaterThanOrEqual(2);
    expect(p.span / p.rise).toBeLessThanOrEqual(4); // 陡拱主消费带内（1/3.64）
    expect(p.span / p.rise).toBeLessThanOrEqual(6); // 主锚全带上界
    // 净跨径：#7 单孔 7–16m 实例簇（「跨度不超过 10 米」常规上限语内）
    expect(p.span).toBeGreaterThanOrEqual(7);
    expect(p.span).toBeLessThanOrEqual(16);
    expect(p.span).toBeLessThanOrEqual(10); // 常规上限内（人行小跨主流档）
    // 桥面全宽：#6 人行石桥 1.5–3m 常规带
    expect(p.deckWidth).toBeGreaterThanOrEqual(1.5);
    expect(p.deckWidth).toBeLessThanOrEqual(3.0);
    // 栏杆高：#1 临空护栏 ≥1.05m 强条（从可踩踏面起算 = 寻杖顶）+ #16 柱高 1–1.2m 档
    expect(p.parapetHeight).toBeGreaterThanOrEqual(1.05);
    expect(p.parapetHeight).toBeLessThanOrEqual(1.2);
    // 台阶强条双锚（#5 + 天津导则 [2]）：级高 ≤0.15 / 踏面 ≥0.30
    expect(p.stepRise).toBeLessThanOrEqual(0.15);
    expect(p.stepRun).toBeGreaterThanOrEqual(0.3);
    // 台阶化必要性（#4 GB 6.1.5：纵坡超 18% 宜设梯道——桥面坡 = 级升/踏面）
    const deckSlope = p.stepRise / p.stepRun;
    expect(deckSlope).toBeGreaterThan(0.18); // 拱桥桥面坡超限 → 台阶化蹬道路径（Q3 直证谱位）
    // 望柱间距设计档：#15 望柱间距 1.2–2m 比读带（实际段距几何证见探针 it）
    expect(p.postSpacing).toBeGreaterThanOrEqual(1.2);
    expect(p.postSpacing).toBeLessThanOrEqual(2.0);
    // 净通行带（跨组一致性：桥宽 − 双侧地袱 ≥ GB 6.1.7 梯道净宽 1.5）
    const clearPassage = p.deckWidth - 2 * PLINTH_WIDTH;
    expect(clearPassage).toBeGreaterThanOrEqual(1.5);
    // 望柱截面：#16 厂家规格「柱子 15*15cm」直陈（Column 组语义位移位——结构柱 → 望柱）
    expect(p.columnWidth).toBeCloseTo(0.15, 6);
    expect(p.columnDepth).toBeCloseTo(0.15, 6);
    // 栏板厚：#16「栏板厚度 7-8 公分」直陈
    expect(p.panelThickness).toBeGreaterThanOrEqual(0.07);
    expect(p.panelThickness).toBeLessThanOrEqual(0.08);
    // 拱圈径向厚量级档（小跨直陈锚缺——大跨 130cm 量级对照缩档记档）
    expect(p.archThickness).toBeGreaterThanOrEqual(0.3);
    expect(p.archThickness).toBeLessThanOrEqual(0.6);
    // 桥台顶路面高：抬高设栏谱位（#19「桥宜较高并加栏杆」）+ 桥下净空联动
    expect(p.abutmentTopHeight).toBeGreaterThanOrEqual(0.8);
    expect(p.abutmentTopHeight).toBeLessThanOrEqual(p.rise);
  });

  it('拱曲线身份探针（承重结构曲线语言首证——等截面圆弧证）：环带顶点距拱弧圆心恒 ∈ 径向厚带 + 拱腹顶 ≈ 净矢高', () => {
    const p = GARDEN_BRIDGE_PROFILE;
    const source = buildTracked();
    const pos = source.geometry.getAttribute('position') as THREE.BufferAttribute;
    const halfSpan = p.span / 2;
    const R_IN = (halfSpan * halfSpan + p.rise * p.rise) / (2 * p.rise); // 拱腹线半径（4.736）
    const arcCy = p.rise - R_IN; // 拱弧圆心 y（−2.536）
    const R_OUT = R_IN + p.archThickness;
    // 环带顶点（拱圈区——y < 台顶高筛除桥身台阶/走道顶点，拱圈中低段承担环带证）
    // 到圆心距离恒在径向厚带内——等截面圆弧的几何证
    //（悬链线/抛物线拱轴在跨内偏离圆弧 >0.05 量级会漂出 ±0.015 带）
    let ringVerts = 0;
    let outOfBand = 0;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const d = Math.hypot(x, y - arcCy);
      if (d >= R_IN - 0.1 && d <= R_OUT + 0.1 && y > 0.05 && y < p.abutmentTopHeight && Math.abs(x) < 4.4) {
        ringVerts++;
        if (d < R_IN - 0.015 || d > R_OUT + 0.015) outOfBand++;
      }
    }
    expect(ringVerts).toBeGreaterThan(100); // 拱圈 16 段 + 桥身拱背弧采样的环带顶点集非空
    expect(outOfBand).toBe(0); // 带外零顶点——块石 flat 面弦内陷 ≤0.01 均在带内
    // 拱腹顶（x≈0 处环带最低顶点）= 净矢高（段化 flat 面偏差 ≤0.03 容差）
    let crownSoffit = Infinity;
    for (let i = 0; i < pos.count; i++) {
      if (Math.abs(pos.getX(i)) < 0.02 && pos.getY(i) < p.rise + 0.1) {
        crownSoffit = Math.min(crownSoffit, pos.getY(i));
      }
    }
    expect(crownSoffit).toBeGreaterThan(p.rise - 0.03);
    expect(crownSoffit).toBeLessThan(p.rise + 0.03);
  });

  it('望柱位几何探针（#15 间距带 + 踏面吸附）：柱头帽顶面聚类 = 期望柱位表逐位命中 + 段距全落 [1.2, 2.0] + 左右对称', () => {
    const source = buildTracked();
    const pos = source.geometry.getAttribute('position') as THREE.BufferAttribute;
    // 期望柱位表逐位验证：每柱帽顶面（y = deckTop + 1.06 + 0.06 精确命中；Box 角点
    // 在柱心 x ± 帽半宽 0.095 / z 中线 ±1.05 ± 帽半宽内——角点无 z=±1.05 精确值，
    // 容差取帽半宽邻域）两侧各命中
    for (const post of EXPECTED_POSTS) {
      const capTopY = post.y + POST_BODY_HEIGHT + POST_CAP_HEIGHT;
      for (const side of [-1, 1]) {
        let found = false;
        for (let i = 0; i < pos.count; i++) {
          if (
            Math.abs(pos.getX(i) - post.x) < 0.096 &&
            Math.abs(pos.getY(i) - capTopY) < 0.001 &&
            side * pos.getZ(i) > 0.95 &&
            side * pos.getZ(i) < 1.15
          ) {
            found = true;
            break;
          }
        }
        expect(found, `柱帽顶面 @ x=${post.x}, y=${capTopY.toFixed(2)}, z=${side * 1.05}`).toBe(true);
      }
    }
    // 相邻柱距（3D 段距）全落 #15 望柱间距带 [1.2, 2.0]（均布设计档 + 踏面吸附的几何结果）
    for (let k = 0; k + 1 < EXPECTED_POSTS.length; k++) {
      const a = EXPECTED_POSTS[k];
      const b = EXPECTED_POSTS[k + 1];
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      expect(dist).toBeGreaterThanOrEqual(1.2);
      expect(dist).toBeLessThanOrEqual(2.0);
    }
    // 左右对称（x_i = −x_{n−1−i}，y 同位）
    for (let k = 0; k < EXPECTED_POSTS.length; k++) {
      const mirror = EXPECTED_POSTS[EXPECTED_POSTS.length - 1 - k];
      expect(EXPECTED_POSTS[k].x).toBeCloseTo(-mirror.x, 6);
      expect(EXPECTED_POSTS[k].y).toBeCloseTo(mirror.y, 6);
    }
  });

  it('就位语义（建筑件域首例非全底贴地）：桥台底/拱脚贴地 minY = 0 + 跨中悬空（y<0.05 顶点 |x| ≥ 4.0）', () => {
    const p = GARDEN_BRIDGE_PROFILE;
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    expect(source.geometry.boundingBox!.min.y).toBeCloseTo(0, 6); // 桥台底面贴地（float32 精确 0）
    // 跨段悬空：贴地顶点（y<0.05）只存在于拱脚/桥台区（|x| ≥ 半跨 4.0）——拱洞无贴地几何
    const pos = source.geometry.getAttribute('position') as THREE.BufferAttribute;
    let minAbsX = Infinity;
    for (let i = 0; i < pos.count; i++) {
      if (pos.getY(i) < 0.05) minAbsX = Math.min(minAbsX, Math.abs(pos.getX(i)));
    }
    expect(minAbsX).toBeGreaterThanOrEqual(p.span / 2 - 0.01);
  });

  it('高度链一致性（四段链：台顶 + 10×级高 + 望柱身 + 柱头帽）：几何 maxY = 3.87', () => {
    const p = GARDEN_BRIDGE_PROFILE;
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    const stepCount = Math.round((p.rise + p.archThickness + 0.15 - p.abutmentTopHeight) / p.stepRise); // 台阶级数（10——台阶账目闭合）
    const chainTop = p.abutmentTopHeight + stepCount * p.stepRise + POST_BODY_HEIGHT + POST_CAP_HEIGHT;
    expect(source.geometry.boundingBox!.max.y).toBeCloseTo(chainTop, 5);
    expect(chainTop).toBeCloseTo(3.87, 6);
  });

  it('几何计数与分层恒等：1376 tri = meta.triangleCount ≤ 1500 单体线；两段合并 2 groups（桥身石面 464 / 石栏杆 912）', () => {
    const source = buildTracked();
    expect(trianglesOf(source)).toBe(1376);
    expect(meta.triangleCount).toBe(1376);
    expect(trianglesOf(source)).toBeLessThanOrEqual(1500); // 任务书待裁决位 10 单体线
    // 两段合并：同面部件预合并 → 材质面再组（分层表语义：0 桥身石面 / 1 石栏杆）
    const groups = source.geometry.groups;
    expect(groups).toHaveLength(2);
    expect(groups[0].materialIndex).toBe(0);
    expect(groups[1].materialIndex).toBe(1);
    expect(groups[0].count / 3).toBe(464); // 桥身石面组：Extrude 桥身 272 + 拱圈块石 16 Box × 12
    expect(groups[1].count / 3).toBe(912); // 石栏杆组：望柱身/帽 28 Box × 12 + 地袱/栏板 24 Box × 12 + 寻杖 12 Cylinder(6) × 24
  });

  it('包围盒实测落 proceduralProfile 声明带（assetTaxonomy ε=0.01 同口径）：X 9.50 桥全长 / Z 2.40 桥宽', () => {
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    const box = source.geometry.boundingBox!;
    const height = box.max.y - box.min.y;
    const widthX = box.max.x - box.min.x;
    const depthZ = box.max.z - box.min.z;
    const width = Math.max(widthX, depthZ); // 宽 = 水平展幅 max(X, Z) 口径
    expect(Math.abs(height - meta.proceduralProfile!.heightRange!.max)).toBeLessThanOrEqual(0.01);
    expect(Math.abs(width - meta.proceduralProfile!.widthRange!.max)).toBeLessThanOrEqual(0.01);
    // 展幅方向账目：X = 桥台端面间全长（跨 8.0 + 桥台段 2×0.75）/ Z = 桥面全宽
    expect(widthX).toBeCloseTo(9.5, 5);
    expect(depthZ).toBeCloseTo(2.4, 5);
  });

  it('确定性（D19）：两次 build 逐位全等；seed 参数不消费（静态直构零 rng）', () => {
    const first = buildTracked();
    const second = buildTracked();
    expect(geometriesIdentical(first.geometry, second.geometry)).toBe(true);
    const seeded = buildTracked({ seed: 987654321 });
    expect(geometriesIdentical(first.geometry, seeded.geometry)).toBe(true);
  });

  it('色卡消费（全石两组同变——整桥换石材语义，Spec §7 同桥材质统一 + 三照片全桥同色判读）：跨卡几何恒等 + 两组随卡同变 + 未知卡防御 + swatch 同源', () => {
    const defaultSource = buildTracked();
    const defaultMain = materialsOf(defaultSource)[0];
    const defaultRail = materialsOf(defaultSource)[1];
    // 两组同色底材（同石材整桥——组间 roughness 微差为 Step 2 分立注入位）
    expect(defaultMain.color.getHexString()).toBe(defaultRail.color.getHexString());

    // 跨卡几何逐位同构（presetSplitsGeometry 不声明——跨卡共享几何结构性成立）
    const marbleSource = buildTracked({ preset: 'marble-white' });
    expect(geometriesIdentical(defaultSource.geometry, marbleSource.geometry)).toBe(true);
    // 两组随卡同变（D44 #1「冠变干不变」在全石单一材质资产上的退化态——
    // 无第二材质面可恒定，全部可见面随卡变 = 整桥换石材，如实断言记档）
    const marbleMain = materialsOf(marbleSource)[0];
    const marbleRail = materialsOf(marbleSource)[1];
    expect(marbleMain.color.getHexString()).not.toBe(defaultMain.color.getHexString());
    expect(marbleMain.color.getHexString()).toBe('dcd6c8'); // 汉白玉暖白域（Spec #24）
    expect(marbleRail.color.getHexString()).toBe(marbleMain.color.getHexString()); // 两组同变

    // swatch 与底色同源（消费面验证：meta.presets 卡 ↔ build 两组底色逐一对应）
    for (const preset of meta.presets) {
      const cardSource = buildTracked({ preset: preset.id });
      expect(materialsOf(cardSource)[0].color.getHexString()).toBe(preset.swatch.replace('#', ''));
      expect(materialsOf(cardSource)[1].color.getHexString()).toBe(preset.swatch.replace('#', ''));
    }

    // 未知卡防御回退默认卡（读侧 resolveDeclaredPreset 之外的第二层防御）
    const unknownSource = buildTracked({ preset: 'nonexistent-card' });
    expect(materialsOf(unknownSource)[0].color.getHexString()).toBe(defaultMain.color.getHexString());
    expect(materialsOf(unknownSource)[1].color.getHexString()).toBe(defaultRail.color.getHexString());
    // 缺省路径 = 默认卡（默认卡零变化红线，D44 #8）
    expect(defaultMain.color.getHexString()).toBe('8d908b'); // 青灰（芝麻灰花岗岩/青石域，Spec #24）
  });

  it('taxonomy/presets 契约（资产侧锁）：architecture/structure 第六消费者（既有值零新增）+ 双卡 + shapeFamily 闸门 + scaleJitter 0', () => {
    // 建筑件域第六消费者（既有值零新增——值域落型锁；EXPECTED_TAXONOMY 登表归 Step 3 接线）
    expect(meta.taxonomy.category).toBe('architecture');
    expect(meta.taxonomy.family).toBe('structure');
    expect(ASSET_TAXONOMY_CATEGORIES).toContain('architecture');
    expect(ASSET_TAXONOMY_FAMILIES).toContain('structure');
    // presets 双卡（Spec #24 石材色域双卡域 Verified / 色值 Inferred 工程定档 D44 #7）：
    // default 首位 + 卡 id 唯一
    expect(meta.presets.map((preset) => preset.id)).toEqual([DEFAULT_COLOR_PRESET_ID, 'marble-white']);
    expect(new Set(meta.presets.map((preset) => preset.id)).size).toBe(meta.presets.length);
    // shapeFamily {size:1} 声明闸门：presets 声明必须伴随（批 A 教训——缺声明色卡静默失效）
    expect(meta.shapeFamily).toEqual({ size: 1 });
    // scaleJitter 0 显式声明：跨径/矢跨比/台阶模数/栏高是身份承重面不做缩放抖动（廊架/连廊同型先例）
    expect(meta.variants!.scaleJitter).toBe(0);
  });
});
