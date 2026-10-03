/**
 * tests/runtime/procedural/tree/lagerstroemiaStage.test.ts —— window.__lagerstroemia
 * DEV 出图面句柄测试（T013.7；micromalusStage.test 同构复制——断言集逐条对应，数值面换
 * 紫薇实数 + **花叶同放双卡镜像语义第四例**〔mountCards 缺省 A 左 default 长季绿叶
 * 满冠 / B 右 blossom 夏季花叶同放混布——cerasifera「default 左 / blossom 右」镜像
 * 位序第四例，非 yedoensis/persica/mume 满壳型〕）。
 *
 * 覆盖（零 WebGL——裸 THREE.Scene + 结构桩相机/控制；window 槽装配归 bootstrap 组合根）：
 * - mount/unmount：group 挂 scene 兄弟层 + stats 账目（组 0 皮 22402 恒等拓扑 / 组 1 卡
 *   双卡分源人口——default 6030 / 3015 卡、blossom 5738 / 2869 卡〔2026-10-04 Step 3c
 *   探针实测〕= 资产锁定账目 triangleCount 28432 = 22402 + 6030）+ preset 透传（几何随卡
 *   分源）+ 幂等；
 * - mountCards（双卡并排位）：同 seed 双卡并排 A 左/B 右（−s/2/+s/2）、build 两卡
 *   preset 依次 default/blossom、几何互异（双卡分源自证）；stats.cards 两卡账目（皮同
 *   22402、卡异——卡人口分源读向）；viewCards 排中心机位（球坐标公式复算）；互斥与
 *   幂等（对 mount/mountSlots/mountLevels 双向 dispose 对账）；
 * - mountWindDemo：InstancedMesh ×N 一排 + aSeed 互异 ∈[0,1) + castShadow/
 *   customDepthMaterial；freezeTime/unfreezeTime 转调（未注入 no-op）；
 * - mountSlots：8 槽 4×2 网格独立 Mesh + castShadow/customDepthMaterial；stats 逐槽
 *   账目（皮 22402 跨槽恒等 + 卡 > 0 且 = 卡数×2）；preset 参数透传；viewSlots 网格
 *   中心 + viewSlot(5) 特写 + 越界 warn no-op；互斥、幂等；
 * - mountLevels（deps.build 注入 fake——透传断言不依赖真实 level 路由落地时序）：build
 *   恰 3 次同 seed + level 依次 high/mid/low + preset 透传；3 独立 Mesh 一字排开；互斥
 *   dispose 对账；unmount 全资源释放幂等；stats.levels 3 行序；viewLevels/viewLevel
 *   机位复算 + 未知档位 warn no-op；
 * - customDepthMaterial 同源消费（SOP §1.4「DEV 同源」：源带字段消费同引用、unmount
 *   释放恰一次；不带字段回退自建；mountCards 双份深度材质互异同源）。
 * 数值锚（vs micromalus 差异面）：slot-0 High default 组 0 皮 22402（纯皮拓扑恒等——
 *   先例同拓扑同数口径）/ 卡 6030 / 3015 卡（叶卡满冠；blossom 5738 / 2869——圆锥序
 *   卡 1627 + 成叶卡 1242 混布双卡分源账目〔bare 146 不发射〕）；取景视心高 2.8（族内
 *   「视心 ≈ 树高锚 × 0.67」惯例档——紫薇 4.2 × 0.67 ≈ 2.8；slot-0 实测树高 4.183/
 *   4.241、冠卡域 1.96–4.18 / 2.01–4.24〔冠心实测 3.07/3.13 偏上——惯例档使整树含
 *   1.6m 清干段居中〕；vs micromalus 2.6 / persica 3.2 / mume 3.7 / spectabilis 4.0
 *   ——紫薇 ≈4.2m 级小乔木中体量端）；排距/机位随冠幅取距档（slots 间距 6 = 展开槽
 *   冠幅 ≈4.53m〔proceduralProfile w 3.60–4.53 实测带〕防交叠——micromalus 5/3.46、
 *   persica 9/6.63 的同式随冠幅取距；viewCards 10〔两卡跨 ≈9m——micromalus 8/6.9
 *   同式〕/ viewSlots 25 / viewLevels 18）；双卡 rng 恒等 77138 真流快照（骨架共享
 *   ——皮面三角跨槽恒等的运行时同源；通透 roll 存活计数随流值浮动〔家族机制〕）。
 */
import { describe, expect, it, vi } from 'vitest';
import * as THREE from 'three';
import { createLagerstroemiaHandle } from '../../../../src/runtime/procedural/tree/lagerstroemia/lagerstroemiaStage';
import { meta } from '../../../../src/runtime/procedural/assets/asset_tree_lagerstroemia.asset';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { makeControlsStub, makeFakeBuild, makeFakeBuildWithDepth, makeLog } from '../../../support/procedural-tree/stageFixture';

describe('mount / unmount / stats（preset 透传——双卡分源）', () => {
  it('mount 缺省 default 卡：group 挂 scene + stats = slot-0 锚点实数（皮 22402 / 卡 6030 / 3015 卡 = 资产锁定账目 triangleCount 28432）', () => {
    const scene = new THREE.Scene();
    const handle = createLagerstroemiaHandle({ scene });
    handle.mount();
    expect(scene.children).toHaveLength(1);
    expect(scene.children[0]!.name).toBe('lagerstroemia-dev-stage');
    const stats = handle.stats();
    expect(stats.mounted).toBe(true);
    expect(stats.barkTriangles).toBe(22402); // 纯皮拓扑恒等（= 先例同拓扑同数——本资产圆锥序卡入卡组）
    expect(stats.cardTriangles).toBe(6030); // default 长季绿叶满冠人口（叶卡 only）×2——3c 探针实测
    expect(stats.cardCount).toBe(3015);
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  }, 30000);

  it('mount({ preset: "blossom" })：几何随卡分源——皮组账目同 22402、卡组换夏花花叶同放混布人口（5738 / 2869）；与 default 卡几何互异', () => {
    const scene = new THREE.Scene();
    const handle = createLagerstroemiaHandle({ scene });
    handle.mount({ preset: 'blossom' });
    const stats = handle.stats();
    expect(stats.barkTriangles).toBe(22402); // 骨架/干共享（双卡 rng 恒等 77138 真流快照——皮拓扑不随卡）
    expect(stats.cardTriangles).toBe(5738); // blossom 夏花花叶同放混布人口（圆锥序卡 1627 + 成叶卡 1242——bare 146 不发射，3c 探针实测）
    expect(stats.cardCount).toBe(2869);
    // 双卡几何互证（分源自证）：另挂 default 卡比对 geometry 引用与卡组账目
    const handleB = createLagerstroemiaHandle({ scene });
    handleB.mount(); // default
    const geoA = (scene.children[0]!.children[0] as THREE.Mesh).geometry;
    const geoB = (scene.children[1]!.children[0] as THREE.Mesh).geometry;
    expect(geoA).not.toBe(geoB); // 双卡分源——不同几何实例
    expect(geoA.groups[1]!.count).not.toBe(geoB.groups[1]!.count); // 卡人口不同（5738×3 vs 6030×3）
    handle.dispose();
    handleB.dispose();
    expect(scene.children).toHaveLength(0);
  }, 60000);

  it('mount 落点偏移生效（x/z 透传 group.position）；重复 mount 同位重建不泄漏 group；unmount/dispose 幂等且 stats 归零', () => {
    const scene = new THREE.Scene();
    const handle = createLagerstroemiaHandle({ scene });
    handle.mount({ x: 5, z: -3 });
    handle.mount({ x: 5, z: -3 });
    expect(scene.children).toHaveLength(1);
    expect(scene.children[0]!.position.x).toBe(5);
    expect(scene.children[0]!.position.z).toBe(-3);
    handle.unmount();
    handle.unmount(); // 幂等
    expect(() => handle.dispose()).not.toThrow(); // dispose 幂等
    const stats = handle.stats();
    expect(stats.mounted).toBe(false);
    expect(stats.barkTriangles).toBe(0);
    expect(scene.children).toHaveLength(0);
  }, 60000);

  it('StrictMode 双挂载安全：同 scene 两句柄，先卸 A 不拆 B 的挂载（dispose 只摘自己的）', () => {
    const scene = new THREE.Scene();
    const a = createLagerstroemiaHandle({ scene });
    const b = createLagerstroemiaHandle({ scene });
    a.mount({ x: -20 });
    b.mount({ x: 20 });
    expect(scene.children).toHaveLength(2);
    a.dispose(); // 只拆自己的
    expect(scene.children).toHaveLength(1);
    expect(scene.children[0]!.position.x).toBe(20);
    expect(b.stats().mounted).toBe(true); // B 不受影响
    b.dispose();
    expect(scene.children).toHaveLength(0);
  }, 60000);
});

describe('view 取景（结构桩相机/控制）', () => {
  it('view：相机球坐标落位 + target 置视心 2.8 + update 被调', () => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera();
    const controls = makeControlsStub();
    const handle = createLagerstroemiaHandle({ scene, camera, controls });
    handle.mount({ x: 2, z: 4 });
    handle.view({ distance: 30, azimuthDeg: 0, elevationDeg: 0 });
    // az 0°/el 0°：正 +X 方向距离 30，视心高 2.8（族内「视心 ≈ 树高锚 × 0.67」惯例档——紫薇 4.2 × 0.67，见模块头）
    expect(camera.position.x).toBeCloseTo(32, 5);
    expect(camera.position.y).toBeCloseTo(2.8, 5);
    expect(camera.position.z).toBeCloseTo(4, 5);
    expect(controls.target.x).toBeCloseTo(2, 5);
    expect(controls.target.y).toBeCloseTo(2.8, 5);
    expect(controls.target.z).toBeCloseTo(4, 5);
    expect(controls.updates).toBe(1);
    handle.view({ azimuthDeg: 180, elevationDeg: 90 }); // 仰角 90°：正上方俯瞰
    expect(camera.position.x).toBeCloseTo(2, 5);
    expect(camera.position.y).toBeCloseTo(2.8 + 25, 5); // 缺省距离 25
    expect(camera.position.z).toBeCloseTo(4, 5);
    handle.dispose();
  }, 30000);
});

describe('mountCards（双卡并排位——Step 4 双卡验收载体）', () => {
  it('mountCards 缺省：lagerstroemia-dev-cards 组内 2 独立 Mesh 并排（A 左 −2.5 / B 右 +2.5，spacing 5）；build 两卡 preset 依次 default/blossom（cerasifera「default 左 / blossom 右」镜像位序第四例——default 绿叶满冠左 / blossom 夏花花叶同放右）；双卡几何互异（分源自证）+ castShadow + customDepthMaterial；stats.cards 两卡账目（皮同 22402 / 卡异）', () => {
    const scene = new THREE.Scene();
    const handle = createLagerstroemiaHandle({ scene });
    handle.mountCards();
    expect(scene.children).toHaveLength(1);
    const group = scene.children[0]!;
    expect(group.name).toBe('lagerstroemia-dev-cards');
    expect(group.children).toHaveLength(2);
    const meshes = group.children as THREE.Mesh[];
    expect(meshes[0]!.position.x).toBeCloseTo(-2.5, 5); // A 左 −s/2
    expect(meshes[1]!.position.x).toBeCloseTo(2.5, 5); // B 右 +s/2
    for (const mesh of meshes) {
      expect(mesh.position.z).toBeCloseTo(0, 5);
      expect(mesh.castShadow).toBe(true); // 双卡取证含树影（与 mount 单树同待遇）
      expect(mesh.customDepthMaterial).toBeDefined(); // 卡影 SDF 裁切
    }
    expect(meshes[0]!.geometry).not.toBe(meshes[1]!.geometry); // 双卡分源——几何互异
    const stats = handle.stats();
    expect(stats.mounted).toBe(true);
    expect(stats.cards).toHaveLength(2);
    expect(stats.cards!.map((c) => c.preset)).toEqual(['default', 'blossom']); // 挂载序 A/B 真实卡 id（cerasifera 镜像位序第四例）
    expect(stats.cards![0]!.barkTriangles).toBe(22402); // 骨架共享（同 seed 同骨架——卡间骨架一致性判读前提）
    expect(stats.cards![1]!.barkTriangles).toBe(22402);
    expect(stats.cards![0]!.cardTriangles).toBe(6030); // default 绿叶满冠人口
    expect(stats.cards![1]!.cardTriangles).toBe(5738); // blossom 夏花花叶同放混布人口
    expect(stats.barkTriangles).toBe(22402 * 2); // 顶层「总量」语义 = 两卡合计
    expect(stats.cardTriangles).toBe(6030 + 5738);
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  }, 60000);

  it('mountCards fake build 透传：两卡同 seed 同骨架口径（无 seed 参数 = 锚点 morphSeed 缺省）+ preset 依次透传；自定义 presetA/presetB 与 spacing 生效', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createLagerstroemiaHandle({ scene, build: makeFakeBuild(log) });
    handle.mountCards(); // 缺省 default/blossom、spacing 5
    expect(log.params).toHaveLength(2);
    expect(log.params.map((p) => p?.preset)).toEqual(['default', 'blossom']); // 双卡 preset 透传
    expect(log.params.map((p) => p?.seed)).toEqual([undefined, undefined]); // 锚点缺省 seed（同槽同骨架）
    const meshes = scene.children[0]!.children as THREE.Mesh[];
    expect(meshes[1]!.position.x).toBeCloseTo(2.5, 5);
    log.params.length = 0;
    handle.mountCards({ spacing: 3, presetA: 'blossom', presetB: 'default' }); // 自定义双卡位与间距
    expect(log.params.map((p) => p?.preset)).toEqual(['blossom', 'default']);
    const remeshes = scene.children[0]!.children as THREE.Mesh[];
    expect(remeshes[0]!.position.x).toBeCloseTo(-1.5, 5); // −3/2
    expect(remeshes[1]!.position.x).toBeCloseTo(1.5, 5);
    handle.dispose();
  });

  it('viewCards：缺省机位（10/35/8）球坐标公式复算 + target = 排中心 (0, 2.8, 0)；未挂时回退原点同公式', () => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera();
    const controls = makeControlsStub();
    const log = makeLog();
    const handle = createLagerstroemiaHandle({ scene, camera, controls, build: makeFakeBuild(log) });
    handle.mountCards(); // spacing 5 → 排中心 = 组位原点
    handle.viewCards(); // 缺省 10 / 35° / 8°——公式复算断言（两卡跨 ≈9m 留边档——micromalus 8/6.9 同式随冠幅取距）
    const d = 10;
    const az = (35 * Math.PI) / 180;
    const el = (8 * Math.PI) / 180;
    expect(camera.position.x).toBeCloseTo(d * Math.cos(el) * Math.cos(az), 5);
    expect(camera.position.y).toBeCloseTo(2.8 + d * Math.sin(el), 5);
    expect(camera.position.z).toBeCloseTo(d * Math.cos(el) * Math.sin(az), 5);
    expect(controls.target.y).toBeCloseTo(2.8, 5);
    expect(controls.updates).toBe(1);
    handle.dispose();
  });

  it('互斥与幂等：mountCards ↔ mount/mountSlots/mountLevels 重建 scene.children 恒 1（对向 dispose 计数对账）；unmount/dispose 幂等、cards 模式 stats 归零', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createLagerstroemiaHandle({ scene, build: makeFakeBuild(log) });
    handle.mountCards();
    const cardsGeometries = log.sources.splice(0).map((s) => s.geometry); // 前 2 份 = cards 的
    const cardsDisposed = cardsGeometries.map(() => 0);
    cardsGeometries.forEach((geo, i) => geo.addEventListener('dispose', () => cardsDisposed[i]!++));
    handle.mount(); // 互斥：mount 先摘 cards
    expect(scene.children).toHaveLength(1);
    expect(scene.children[0]!.name).toBe('lagerstroemia-dev-stage');
    expect(cardsDisposed).toEqual([1, 1]); // 双卡资源已全释放
    let stats = handle.stats();
    expect(stats.cards).toBeUndefined(); // 逐卡账目让位
    // 反向互斥：mountCards 释放 mount 的 1 份
    const singleGeometry = log.sources.splice(0).map((s) => s.geometry)[0]!;
    let singleDisposed = 0;
    singleGeometry.addEventListener('dispose', () => singleDisposed++);
    handle.mountCards();
    expect(scene.children[0]!.name).toBe('lagerstroemia-dev-cards');
    expect(singleDisposed).toBe(1);
    stats = handle.stats();
    expect(stats.cards).toHaveLength(2); // 逐卡账目回归
    handle.unmount();
    handle.unmount(); // 幂等
    expect(() => handle.dispose()).not.toThrow(); // dispose 幂等
    expect(scene.children).toHaveLength(0);
    expect(handle.stats().mounted).toBe(false);
    expect(handle.stats().cards).toBeUndefined();
  });
});

describe('mountWindDemo（风动验收载体）', () => {
  it('InstancedMesh ×3 一排间距 5m + aSeed InstancedBufferAttribute 值互异 ∈[0,1) + castShadow + customDepthMaterial；default 卡锚点源；与 mount 互斥重建；unmount/dispose 幂等', () => {
    const scene = new THREE.Scene();
    const handle = createLagerstroemiaHandle({ scene });
    handle.mount();
    let mesh = scene.children[0]!.children[0] as THREE.Mesh;
    expect(mesh.geometry.hasAttribute('aSeed')).toBe(false); // 单树普通 Mesh 无 aSeed（缺省属性 0 路径）
    handle.mountWindDemo(3);
    mesh = scene.children[0]!.children[0] as THREE.Mesh;
    expect(scene.children[0]!.name).toBe('lagerstroemia-dev-wind');
    expect(mesh).toBeInstanceOf(THREE.InstancedMesh);
    expect(mesh.count).toBe(3);
    expect(mesh.castShadow).toBe(true);
    expect(mesh.customDepthMaterial).toBeDefined(); // 卡影 SDF 裁切（default 卡——叶卡中频中幅常档的相位差观察载体）
    const seeds = mesh.geometry.getAttribute('aSeed') as THREE.InstancedBufferAttribute;
    expect(seeds.itemSize).toBe(1);
    const values = Array.from(seeds.array as ArrayLike<number>);
    const fixed = [0.13, 0.41, 0.87]; // 前 3 固定种子（验收口径——Float32 存储舍差用容差）
    for (let i = 0; i < fixed.length; i++) expect(values[i]).toBeCloseTo(fixed[i]!, 5);
    expect(new Set(values).size).toBe(3); // 互异
    for (const v of values) {
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
    // 实例矩阵一排等距 5m：x = −5 / 0 / 5
    const inst = mesh as THREE.InstancedMesh; // 类型收窄（运行时上面已断言 InstancedMesh）
    const m = new THREE.Matrix4();
    inst.getMatrixAt(0, m);
    expect(m.elements[12]).toBeCloseTo(-5, 5);
    inst.getMatrixAt(1, m);
    expect(m.elements[12]).toBeCloseTo(0, 5);
    inst.getMatrixAt(2, m);
    expect(m.elements[12]).toBeCloseTo(5, 5);
    handle.unmount();
    handle.unmount(); // 幂等
    expect(() => handle.dispose()).not.toThrow();
    expect(scene.children).toHaveLength(0);
    expect(handle.stats().mounted).toBe(false);
    expect(handle.stats().cardCount).toBe(0);
  }, 60000);

  it('freezeTime/unfreezeTime 转调注入 time deps；未注入 no-op 不抛', () => {
    const calls: string[] = [];
    const handle = createLagerstroemiaHandle({
      scene: new THREE.Scene(),
      time: { freeze: () => calls.push('freeze'), unfreeze: () => calls.push('unfreeze') },
    });
    handle.freezeTime();
    handle.unfreezeTime();
    expect(calls).toEqual(['freeze', 'unfreeze']);
    const bare = createLagerstroemiaHandle({ scene: new THREE.Scene() });
    expect(() => bare.freezeTime()).not.toThrow(); // deps.time 缺省 no-op（测试/独立使用安全）
    expect(() => bare.unfreezeTime()).not.toThrow();
  });

  it('turntable(0)：无 rAF 环境安全（node 测试环境无 requestAnimationFrame）；(0.5) 同安全不抛', () => {
    const scene = new THREE.Scene();
    const handle = createLagerstroemiaHandle({ scene });
    handle.mount();
    expect(() => handle.turntable(0)).not.toThrow();
    expect(() => handle.turntable(0.5)).not.toThrow(); // 无 rAF 环境：spin 链不启动
    handle.dispose();
  }, 30000);
});

describe('mountSlots / viewSlots / viewSlot（8 槽批量出图面）', () => {
  it('mountSlots：lagerstroemia-dev-slots 组内 8 独立 Mesh 4×2 行主序网格（spacing 6）；castShadow + customDepthMaterial 与单树同待遇；转台对 slots 组无 rAF 安全', () => {
    const scene = new THREE.Scene();
    const handle = createLagerstroemiaHandle({ scene });
    handle.mountSlots();
    expect(scene.children).toHaveLength(1);
    const group = scene.children[0]!;
    expect(group.name).toBe('lagerstroemia-dev-slots');
    expect(group.children).toHaveLength(8);
    const meshes = group.children as THREE.Mesh[];
    for (let slot = 0; slot < 8; slot++) {
      const mesh = meshes[slot]!;
      expect(mesh.position.x).toBeCloseTo(((slot % 4) - 1.5) * 6, 5);
      expect(mesh.position.z).toBeCloseTo(Math.floor(slot / 4) * 6, 5);
      expect(mesh.castShadow).toBe(true); // 批量取证含树影
      expect(mesh.customDepthMaterial).toBeDefined(); // 逐槽卡影 SDF 裁切
      expect(mesh).toBeInstanceOf(THREE.Mesh); // 跨槽几何各异——独立 Mesh
      expect(mesh).not.toBeInstanceOf(THREE.InstancedMesh);
    }
    expect(new Set(meshes.map((m) => m.geometry)).size).toBe(8); // 8 份独立几何（build 契约每次 new）
    expect(() => handle.turntable(0.5)).not.toThrow(); // 转台目标含 slots 组（无 rAF 环境安全）
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  }, 120000);

  it('stats（slots 模式）：8 项逐槽账目，组 0 皮拓扑 22402 跨槽恒等（纯皮——圆锥序卡入卡组）+ 卡面 > 0 且 = 卡数×2；顶层合计 8 棵和；preset 透传（blossom 批量）账目同构', () => {
    const scene = new THREE.Scene();
    const handle = createLagerstroemiaHandle({ scene });
    handle.mountSlots();
    const stats = handle.stats();
    expect(stats.mounted).toBe(true);
    expect(stats.slots).toHaveLength(8);
    for (let slot = 0; slot < 8; slot++) {
      const entry = stats.slots![slot]!;
      expect(entry.slot).toBe(slot);
      expect(entry.barkTriangles).toBe(22402); // 皮拓扑跨槽恒等（结构性上限 = 纯皮，无花果并入）
      expect(entry.cardCount).toBeGreaterThan(0); // 卡人口随槽浮动（簇位/通透 roll 机制）——数值归资产侧测试
      expect(entry.cardTriangles).toBe(entry.cardCount * 2); // 卡 = 2 三角（圆锥序卡与成叶卡同 2 tri）
    }
    expect(stats.barkTriangles).toBe(22402 * 8); // 顶层保持「总量」语义 = 8 棵合计
    expect(stats.cardTriangles).toBe(stats.slots!.reduce((sum, s) => sum + s.cardTriangles, 0));
    expect(stats.cardCount).toBe(stats.slots!.reduce((sum, s) => sum + s.cardCount, 0));
    handle.dispose();
    // blossom 批量：皮恒等同构、卡人口换夏花花叶同放混布
    handle.mountSlots({ preset: 'blossom' });
    const fstats = handle.stats();
    expect(fstats.slots).toHaveLength(8);
    for (const entry of fstats.slots!) {
      expect(entry.barkTriangles).toBe(22402);
      expect(entry.cardTriangles).toBe(entry.cardCount * 2);
    }
    handle.dispose();
  }, 300000);

  it('viewSlots：缺省机位球坐标公式复算落位 + target = 网格中心 (0, 2.8, spacing/2) + update 被调；viewSlot(5) 绕槽 5 树位；viewSlot(9/-1) 越界 warn no-op 不位移', () => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera();
    const controls = makeControlsStub();
    const handle = createLagerstroemiaHandle({ scene, camera, controls });
    handle.mountSlots(); // spacing 6 → 网格中心 z = 3
    handle.viewSlots(); // 缺省 25 / 35° / 16°（4×2×6m 中体量网格适配版——micromalus 20/5 同式随冠幅取距）
    const d = 25;
    const az = (35 * Math.PI) / 180;
    const el = (16 * Math.PI) / 180;
    expect(camera.position.x).toBeCloseTo(d * Math.cos(el) * Math.cos(az), 5);
    expect(camera.position.y).toBeCloseTo(2.8 + d * Math.sin(el), 5);
    expect(camera.position.z).toBeCloseTo(3 + d * Math.cos(el) * Math.sin(az), 5);
    expect(controls.target.y).toBeCloseTo(2.8, 5);
    expect(controls.target.z).toBeCloseTo(3, 5);
    expect(controls.updates).toBe(1);
    handle.viewSlot(5, { distance: 20, azimuthDeg: 0, elevationDeg: 0 });
    // slot 5：col 1 / row 1 → 树位 (−3, 6)；az 0°/el 0° 正 +X 方向 20m
    expect(camera.position.x).toBeCloseTo(17, 5);
    expect(camera.position.y).toBeCloseTo(2.8, 5);
    expect(camera.position.z).toBeCloseTo(6, 5);
    expect(controls.target.x).toBeCloseTo(-3, 5);
    expect(controls.target.z).toBeCloseTo(6, 5);
    expect(controls.updates).toBe(2);
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    camera.position.set(99, 99, 99); // 位移哨兵——越界调用不得动相机
    handle.viewSlot(9);
    handle.viewSlot(-1);
    expect(camera.position.x).toBe(99);
    expect(controls.updates).toBe(2); // no-op 不触发 update
    expect(warn).toHaveBeenCalledTimes(2);
    warn.mockRestore();
    handle.dispose();
  }, 120000);

  it('互斥与幂等：mountSlots ↔ mount/mountCards/mountWindDemo 重建 scene.children 恒 1；自定义 spacing 生效；unmount/dispose 幂等、slots 模式 stats 归零', () => {
    const scene = new THREE.Scene();
    const handle = createLagerstroemiaHandle({ scene });
    handle.mountSlots();
    expect(scene.children).toHaveLength(1);
    handle.mount(); // 互斥：mount 先摘 slots
    expect(scene.children).toHaveLength(1);
    expect(scene.children[0]!.name).toBe('lagerstroemia-dev-stage');
    handle.mountCards(); // 互斥：双卡先摘单树
    expect(scene.children).toHaveLength(1);
    expect(scene.children[0]!.name).toBe('lagerstroemia-dev-cards');
    handle.mountWindDemo(); // 互斥：风动先摘双卡
    expect(scene.children).toHaveLength(1);
    expect(scene.children[0]!.name).toBe('lagerstroemia-dev-wind');
    handle.mountSlots({ spacing: 4 }); // 反向互斥 + 自定义间距：slot 7 = (1.5×4, 4)
    expect(scene.children).toHaveLength(1);
    expect(scene.children[0]!.name).toBe('lagerstroemia-dev-slots');
    const meshes = scene.children[0]!.children as THREE.Mesh[];
    expect(meshes[7]!.position.x).toBeCloseTo(1.5 * 4, 5);
    expect(meshes[7]!.position.z).toBeCloseTo(4, 5);
    handle.unmount();
    handle.unmount(); // 幂等
    expect(() => handle.dispose()).not.toThrow(); // dispose 幂等
    expect(scene.children).toHaveLength(0);
    const stats = handle.stats();
    expect(stats.mounted).toBe(false);
    expect(stats.barkTriangles).toBe(0);
    expect(stats.slots).toBeUndefined(); // 仅 mountSlots 模式提供逐槽账目
  }, 300000);
});

describe('mountLevels / viewLevels / viewLevel（档位强制出图面——deps.build 注入 fake）', () => {
  it('mountLevels：build 恰调 3 次、同 seed + level 依次 high/mid/low + preset 透传（缺省 default）；3 独立 Mesh 一字排开（−6/0/+6）castShadow + 逐档深度材质互异；slot/spacing/preset 自定义；slot 越界 warn no-op 不拆现场', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createLagerstroemiaHandle({ scene, build: makeFakeBuild(log) });
    handle.mountLevels(); // 缺省 slot 0 / spacing 6 / preset default
    expect(log.params).toHaveLength(3);
    const expectedSeed = morphSeedOf(meta.id, 0); // seed 口径同 mountSlots：morphSeedOf(id, slot)
    expect(log.params.map((p) => p?.seed)).toEqual([expectedSeed, expectedSeed, expectedSeed]); // 同槽同 seed——档位是唯一变量
    expect(log.params.map((p) => p?.level)).toEqual(['high', 'mid', 'low']); // level 透传依次三档
    expect(log.params.map((p) => p?.preset)).toEqual(['default', 'default', 'default']); // preset 透传（缺省 default）
    expect(scene.children).toHaveLength(1);
    const group = scene.children[0]!;
    expect(group.name).toBe('lagerstroemia-dev-levels');
    const meshes = group.children as THREE.Mesh[];
    expect(meshes).toHaveLength(3);
    expect(meshes[0]!.position.x).toBeCloseTo(-6, 5); // high 左（−s）
    expect(meshes[1]!.position.x).toBeCloseTo(0, 5); // mid 中
    expect(meshes[2]!.position.x).toBeCloseTo(6, 5); // low 右（+s）
    for (const mesh of meshes) {
      expect(mesh.position.z).toBeCloseTo(0, 5);
      expect(mesh).toBeInstanceOf(THREE.Mesh); // 档间几何各异——独立 Mesh
      expect(mesh.castShadow).toBe(true); // 档位取证含树影
      expect(mesh.customDepthMaterial).toBeDefined(); // 逐档卡影 SDF 裁切
    }
    expect(new Set(meshes.map((m) => m.geometry)).size).toBe(3); // 3 份独立几何（build 契约每次 new）
    expect(new Set(meshes.map((m) => m.customDepthMaterial)).size).toBe(3); // 3 份独立深度材质实例
    expect(() => handle.turntable(0.5)).not.toThrow(); // 转台目标含 levels 组（无 rAF 环境安全）
    // 自定义 slot + spacing + preset：seed 随槽、排距随参、卡位随参
    log.params.length = 0;
    handle.mountLevels({ slot: 5, spacing: 4, preset: 'blossom' });
    expect(log.params.map((p) => p?.seed)).toEqual(Array<number>(3).fill(morphSeedOf(meta.id, 5)));
    expect(log.params.map((p) => p?.preset)).toEqual(['blossom', 'blossom', 'blossom']);
    const remeshes = scene.children[0]!.children as THREE.Mesh[];
    expect(remeshes[0]!.position.x).toBeCloseTo(-4, 5);
    expect(remeshes[2]!.position.x).toBeCloseTo(4, 5);
    // slot 越界：warn + no-op 不动既有挂载
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    handle.mountLevels({ slot: 8 });
    handle.mountLevels({ slot: -1 });
    expect(warn).toHaveBeenCalledTimes(2);
    expect(scene.children).toHaveLength(1); // 现场未拆
    expect(scene.children[0]!.children).toHaveLength(3);
    warn.mockRestore();
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  });

  it('互斥：mountLevels 先释放 mountSlots 既有 8 份几何（dispose 计数）；反向 mount 释放 levels 3 份；账目字段让位', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createLagerstroemiaHandle({ scene, build: makeFakeBuild(log) });
    handle.mountSlots(); // fake build 下 8 份快速产出
    const slotsGeometries = log.sources.splice(0).map((s) => s.geometry); // 前 8 份 = slots 的
    const slotsDisposed = slotsGeometries.map(() => 0);
    slotsGeometries.forEach((geo, i) => geo.addEventListener('dispose', () => slotsDisposed[i]!++));
    handle.mountLevels(); // 互斥：先摘 slots
    expect(scene.children).toHaveLength(1);
    expect(scene.children[0]!.name).toBe('lagerstroemia-dev-levels');
    expect(slotsDisposed).toEqual([1, 1, 1, 1, 1, 1, 1, 1]); // 原 slots 资源已全释放
    let stats = handle.stats();
    expect(stats.slots).toBeUndefined(); // 逐槽账目让位
    expect(stats.levels).toHaveLength(3);
    // 反向互斥：mount 单树释放 levels
    const levelsGeometries = log.sources.splice(0).map((s) => s.geometry); // 3 份 = levels 的
    const levelsDisposed = levelsGeometries.map(() => 0);
    levelsGeometries.forEach((geo, i) => geo.addEventListener('dispose', () => levelsDisposed[i]!++));
    handle.mount();
    expect(scene.children[0]!.name).toBe('lagerstroemia-dev-stage');
    expect(levelsDisposed).toEqual([1, 1, 1]); // levels 资源已全释放
    stats = handle.stats();
    expect(stats.levels).toBeUndefined(); // 逐档账目让位
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  });

  it('unmount：3 份 geometry + 6 份双材质 + 3 份深度材质全 dispose；二次调用幂等不重复释放；levels 模式 stats 归零', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createLagerstroemiaHandle({ scene, build: makeFakeBuild(log) });
    handle.mountLevels();
    const depths = (scene.children[0]!.children as THREE.Mesh[]).map((m) => m.customDepthMaterial as THREE.Material);
    let geoDisposed = 0;
    let matDisposed = 0;
    let depthDisposed = 0;
    for (const source of log.sources) {
      source.geometry.addEventListener('dispose', () => geoDisposed++);
      for (const material of source.material as THREE.Material[]) material.addEventListener('dispose', () => matDisposed++); // 双材质组逐项监听
    }
    for (const depth of depths) depth.addEventListener('dispose', () => depthDisposed++);
    handle.unmount();
    expect(geoDisposed).toBe(3); // 3 份 source 几何
    expect(matDisposed).toBe(6); // 双材质组 ×3
    expect(depthDisposed).toBe(3); // 逐档深度材质
    handle.unmount(); // 幂等
    expect(() => handle.dispose()).not.toThrow();
    expect(geoDisposed).toBe(3); // 不重复释放
    expect(matDisposed).toBe(6);
    expect(depthDisposed).toBe(3);
    expect(scene.children).toHaveLength(0);
    const stats = handle.stats();
    expect(stats.mounted).toBe(false);
    expect(stats.levels).toBeUndefined(); // levels 账目随卸载消失
    expect(stats.cardCount).toBe(0);
  });

  it('stats（levels 模式）：3 项逐档账目序 high/mid/low（fake 组账目 10 皮 / 20 卡 / 10 卡数）+ 顶层三档合计', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createLagerstroemiaHandle({ scene, build: makeFakeBuild(log) });
    handle.mountLevels();
    const stats = handle.stats();
    expect(stats.mounted).toBe(true);
    expect(stats.levels).toHaveLength(3);
    expect(stats.levels!.map((l) => l.level)).toEqual(['high', 'mid', 'low']); // 账目序 = 排布序
    for (const entry of stats.levels!) {
      expect(entry.barkTriangles).toBe(10); // fake 皮组 30 索引 / 3——任意合法值（真实档位面数归 LOD 侧测试）
      expect(entry.cardTriangles).toBe(20);
      expect(entry.cardCount).toBe(10);
    }
    expect(stats.barkTriangles).toBe(30); // 顶层保持「总量」语义 = 三档合计
    expect(stats.cardTriangles).toBe(60);
    expect(stats.cardCount).toBe(30);
    expect(stats.slots).toBeUndefined(); // 仅 levels 模式提供逐档账目
    handle.dispose();
  });

  it('viewLevels：缺省机位（18/35/16）球坐标公式复算 + target = 排中心 (0, 2.8, 0)；viewLevel 三档特写绕档树位；未知档位 warn no-op 不动相机', () => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera();
    const controls = makeControlsStub();
    const log = makeLog();
    const handle = createLagerstroemiaHandle({ scene, camera, controls, build: makeFakeBuild(log) });
    handle.mountLevels(); // spacing 6 → 排中心 = 组位原点
    handle.viewLevels(); // 缺省 18 / 35° / 16°——公式复算断言（三树跨 ≈16.5m 留边档——micromalus 15/13.5 同式随冠幅取距）
    const d = 18;
    const az = (35 * Math.PI) / 180;
    const el = (16 * Math.PI) / 180;
    expect(camera.position.x).toBeCloseTo(d * Math.cos(el) * Math.cos(az), 5);
    expect(camera.position.y).toBeCloseTo(2.8 + d * Math.sin(el), 5);
    expect(camera.position.z).toBeCloseTo(d * Math.cos(el) * Math.sin(az), 5);
    expect(controls.target.y).toBeCloseTo(2.8, 5);
    expect(controls.updates).toBe(1);
    handle.viewLevel('low', { distance: 20, azimuthDeg: 0, elevationDeg: 0 });
    // low = +6：az 0°/el 0° 正 +X 方向 20m → 相机 x = 6 + 20、target = 档树位
    expect(camera.position.x).toBeCloseTo(26, 5);
    expect(camera.position.y).toBeCloseTo(2.8, 5);
    expect(controls.target.x).toBeCloseTo(6, 5);
    expect(controls.updates).toBe(2);
    handle.viewLevel('high', { azimuthDeg: 0, elevationDeg: 0 });
    // high = −6：缺省距离 25 → 相机 x = −6 + 25
    expect(camera.position.x).toBeCloseTo(19, 5);
    expect(controls.target.x).toBeCloseTo(-6, 5);
    // 自定义 spacing 复算档位树位：spacing 4 → high = −4
    handle.mountLevels({ spacing: 4 });
    handle.viewLevel('high', { azimuthDeg: 0, elevationDeg: 0 });
    expect(camera.position.x).toBeCloseTo(21, 5); // −4 + 25
    expect(controls.target.x).toBeCloseTo(-4, 5);
    // 未知档位（类型外运行时垃圾输入）：warn + no-op 不动相机
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    camera.position.set(99, 99, 99); // 位移哨兵
    handle.viewLevel('ultra' as unknown as ProceduralLevel);
    expect(camera.position.x).toBe(99);
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
    handle.dispose();
  });
});

describe('customDepthMaterial 同源消费（SOP §1.4「DEV 同源」：源带字段消费之，fake 不带回退自建）', () => {
  it('mount：源带深度材质 → mesh.customDepthMaterial 与 source 同引用（不自建）；unmount 随 disposeSource 释放恰一次，幂等不重复', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createLagerstroemiaHandle({ scene, build: makeFakeBuildWithDepth(log) });
    handle.mount();
    const mesh = scene.children[0]!.children[0] as THREE.Mesh;
    expect(mesh.customDepthMaterial).toBe(log.sources[0]!.customDepthMaterial); // 同源单一真相
    const depths = log.sources.map((s) => s.customDepthMaterial as THREE.Material);
    let depthDisposed = 0;
    for (const depth of depths) depth.addEventListener('dispose', () => depthDisposed++);
    handle.unmount();
    expect(depthDisposed).toBe(1); // 源带深度材质归 disposeSource 释放（非自持数组）
    handle.unmount(); // 幂等
    expect(() => handle.dispose()).not.toThrow();
    expect(depthDisposed).toBe(1); // 不重复释放
  });

  it('mountCards：双卡各消费自己 source.customDepthMaterial（互异引用——双卡深度材质不共享同实例口径）；unmount 释放 2 份源深度材质恰一次，幂等', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createLagerstroemiaHandle({ scene, build: makeFakeBuildWithDepth(log) });
    handle.mountCards();
    const meshes = scene.children[0]!.children as THREE.Mesh[];
    expect(meshes).toHaveLength(2);
    for (let i = 0; i < 2; i++) {
      expect(meshes[i]!.customDepthMaterial).toBe(log.sources[i]!.customDepthMaterial); // 逐卡同源
    }
    expect(new Set(meshes.map((m) => m.customDepthMaterial)).size).toBe(2); // 双卡互异实例
    const depths = log.sources.map((s) => s.customDepthMaterial as THREE.Material);
    let depthDisposed = 0;
    for (const depth of depths) depth.addEventListener('dispose', () => depthDisposed++);
    handle.unmount();
    expect(depthDisposed).toBe(2); // 全部经 disposeSource 释放（自建回退数组为空——不自建）
    handle.unmount(); // 幂等
    expect(() => handle.dispose()).not.toThrow();
    expect(depthDisposed).toBe(2);
  });

  it('mountLevels：三档消费各自 source.customDepthMaterial（互异引用、逐档 level 匹配）；unmount 释放 3 份源深度材质恰一次，幂等', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createLagerstroemiaHandle({ scene, build: makeFakeBuildWithDepth(log) });
    handle.mountLevels();
    const meshes = scene.children[0]!.children as THREE.Mesh[];
    for (let i = 0; i < 3; i++) {
      expect(meshes[i]!.customDepthMaterial).toBe(log.sources[i]!.customDepthMaterial); // 逐档同源
    }
    expect(new Set(meshes.map((m) => m.customDepthMaterial)).size).toBe(3);
    const depths = log.sources.map((s) => s.customDepthMaterial as THREE.Material);
    let depthDisposed = 0;
    for (const depth of depths) depth.addEventListener('dispose', () => depthDisposed++);
    handle.unmount();
    expect(depthDisposed).toBe(3);
    handle.unmount(); // 幂等
    expect(depthDisposed).toBe(3);
  });

  it('回退路径对账：fake build 不带字段 → 回退自建深度材质挂载并随 unmount 释放恰一次（既有行为不回归）', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createLagerstroemiaHandle({ scene, build: makeFakeBuild(log) }); // 不带深度字段
    handle.mount();
    const mesh = scene.children[0]!.children[0] as THREE.Mesh;
    expect(mesh.customDepthMaterial).toBeDefined(); // 回退自建（源不带字段）
    const depth = mesh.customDepthMaterial as THREE.Material;
    let depthDisposed = 0;
    depth.addEventListener('dispose', () => depthDisposed++);
    handle.unmount();
    expect(depthDisposed).toBe(1); // 自建回退进自持 cardDepth 释放
    handle.dispose(); // 幂等
    expect(depthDisposed).toBe(1);
  });
});
