/**
 * tests/runtime/procedural/tree/pittosporumStage.test.ts —— window.__pittosporum
 * DEV 出图面句柄测试（T014.2；euonymusStage.test 同构复制——断言集逐条对应，数值面换
 * 海桐实数 + **灌木族第二成员·双卡三卡组**〔mountCards 缺省三卡并排 A default 常绿
 * 深绿满丛 / B blossom 花位置换〔几何随卡分源——顶位外代花簇 + 伴生减载〕/ C variegata
 * 银边〔材质级——几何与 default 共享〕——族内首个三卡 Stage〕）。
 *
 * 覆盖（零 WebGL——裸 THREE.Scene + 结构桩相机/控制；window 槽装配归 bootstrap 组合根）：
 * - mount/unmount：group 挂 scene 兄弟层 + stats 账目**双卡种分项**（组 0 皮 3180 恒等
 *   拓扑〔跨槽跨卡源〕/ 组 1 卡 v 域分治——default 全轮盘 4454 / 2227 卡、blossom =
 *   伴生叶 2722 / 1361 卡 + 花簇 1170 / 585 卡〔3a 回调轮 2026-10-05 复测——对账不变量
 *   2227 = 1361 + 585 + 减载 281 见 pittosporumGeometry 模块头〕= 资产锁定账目
 *   triangleCount 7634 = 3180 + 4454）+ preset 三卡透传（几何只随两卡源分派；
 *   variegata 与 default 几何共享——卡人口逐位同值的运行时自证）+ 幂等；
 * - mountCards（三卡并排位——族内首例）：同 seed 三卡并排 A/B/C（−s/0/+s 居中三卡序）、
 *   build 三卡 preset 依次 default/blossom/variegata、几何实例互异（build 契约每次
 *   new）+ default/blossom 卡人口互异（卡源分源自证）/ default↔variegata 同人口
 *   （材质级变体几何共享自证）；stats.cards 三卡账目（皮同 3180、卡双卡种分项两值
 *   同值对）；viewCards 排中心机位（球坐标公式复算）；互斥与幂等（对 mount/
 *   mountSlots/mountLevels 双向 dispose 对账）；
 * - mountWindDemo：InstancedMesh ×N 一排 + aSeed 互异 ∈[0,1) + castShadow/
 *   customDepthMaterial；freezeTime/unfreezeTime 转调（未注入 no-op）；
 * - mountSlots：8 槽 4×2 网格独立 Mesh + castShadow/customDepthMaterial；stats 逐槽
 *   账目（皮 3180 跨槽恒等 + 双卡种分项 > 0 且 = 卡数×2）；preset 参数透传；viewSlots
 *   网格中心 + viewSlot(5) 特写 + 越界 warn no-op；互斥、幂等；
 * - mountLevels（deps.build 注入 fake——透传断言不依赖真实 level 路由落地时序）：build
 *   恰 3 次同 seed + level 依次 high/mid/low + preset 透传；3 独立 Mesh 一字排开；互斥
 *   dispose 对账；unmount 全资源释放幂等；stats.levels 3 行序；viewLevels/viewLevel
 *   机位复算 + 未知档位 warn no-op；
 * - customDepthMaterial 同源消费（SOP §1.4「DEV 同源」：源带字段消费同引用、unmount
 *   释放恰一次；不带字段回退自建；mountCards 三份深度材质互异同源）；
 * - DEV 守卫边界：Stage 模块零 window 副作用（守卫归组合根 bootstrap——import 即用
 *   不挂槽）。
 * 数值锚（vs euonymus 差异面）：slot-0 High default 组 0 皮 3180（纯皮拓扑恒等——双卡
 *   rng 恒等 42425 的结构性保证）/ 轮盘叶卡 4454 / 2227 卡（全轮盘人口；blossom 伴生
 *   叶 2722 / 1361 + 花簇 1170 / 585——花位置换分源人口）；取景视心高 **0.75**（丛心
 *   中点口径 = clumpCenterHeight 0.48 × 实测丛高 1.488 ≈ 0.71 → 0.05 步进上取整——
 *   全冠贴地密生〔minY ≡ 0 + 近地面密生地板 0.35〕，乔木族「视心 ≈ 树高锚 × 0.67」式
 *   不适用记档；vs osmanthus 3.4 / euonymus 0.55——1.5m 级灌木中体量端）；**机位 M8
 *   灌木族级口径第二例确认**（缺省 8m/35°/8°——1.5m 主体 @8m 视角比 5.4 ≈ tree M25
 *   5.0，014.1 M8 档候选的消费确认不调档）；排距/机位随冠幅取距档（slots 间距 3 =
 *   展开槽冠幅 ≈2.13m〔proceduralProfile w 0.90–2.13 实测带〕防交叠；viewCards 8
 *   〔三卡跨 ≈6.5m——2×2.5 + 冠幅 1.51，M8 档复用〕/ viewSlots 12 / viewLevels 9；
 *   风动排间距 2.5）。
 */
import { describe, expect, it, vi } from 'vitest';
import * as THREE from 'three';
import { createPittosporumHandle } from '../../../../src/runtime/procedural/tree/pittosporum/pittosporumStage';
import { meta } from '../../../../src/runtime/procedural/assets/asset_shrub_pittosporum.asset';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { makeControlsStub, makeFakeBuild, makeFakeBuildWithDepth, makeLog } from '../../../support/procedural-tree/stageFixture';

describe('mount / unmount / stats（preset 三卡透传——双卡种分项 + 材质级变体共享）', () => {
  it('mount 缺省 default 卡：group 挂 scene + stats = slot-0 锚点实数（皮 3180 / 轮盘叶 4454 / 2227 卡 / 花簇 0 = 资产锁定账目 triangleCount 7634——3a 回调轮复测）', () => {
    const scene = new THREE.Scene();
    const handle = createPittosporumHandle({ scene });
    handle.mount();
    expect(scene.children).toHaveLength(1);
    expect(scene.children[0]!.name).toBe('pittosporum-dev-stage');
    const stats = handle.stats();
    expect(stats.mounted).toBe(true);
    expect(stats.barkTriangles).toBe(3180); // 纯皮拓扑恒等（双卡 rng 恒等 42425——皮拓扑不随槽不随卡源）
    expect(stats.leafTriangles).toBe(4454); // default 全轮盘卡人口（叶轮盘域 only）×2——3a 回调轮复测
    expect(stats.leafCards).toBe(2227);
    expect(stats.flowerTriangles).toBe(0); // default 卡零花簇域卡
    expect(stats.flowerCards).toBe(0);
    expect(stats.cardTriangles).toBe(4454); // 组 1 合计口径 = 分项之和
    expect(stats.cardCount).toBe(2227);
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  }, 30000);

  it('mount({ preset: "blossom" })：几何随卡分源——皮组账目同 3180、卡组换花位置换人口（伴生叶 2722 / 1361 + 花簇 1170 / 585）；与 default 卡几何互异', () => {
    const scene = new THREE.Scene();
    const handle = createPittosporumHandle({ scene });
    handle.mount({ preset: 'blossom' });
    const stats = handle.stats();
    expect(stats.barkTriangles).toBe(3180); // 骨架/干共享（双卡 rng 恒等——皮拓扑不随卡源）
    expect(stats.leafTriangles).toBe(2722); // blossom 伴生叶（顶位内代偶方位保留 + 非置换位全轮盘）
    expect(stats.leafCards).toBe(1361);
    expect(stats.flowerTriangles).toBe(1170); // 顶位外代花位置换（sympodial 枝顶花序终止）
    expect(stats.flowerCards).toBe(585);
    expect(stats.cardTriangles).toBe(2722 + 1170); // 合计 = 分项之和
    expect(stats.cardCount).toBe(1361 + 585);
    // 双卡源互证（分源自证）：另挂 default 卡比对 geometry 引用与卡组账目
    const handleB = createPittosporumHandle({ scene });
    handleB.mount(); // default
    const geoA = (scene.children[0]!.children[0] as THREE.Mesh).geometry;
    const geoB = (scene.children[1]!.children[0] as THREE.Mesh).geometry;
    expect(geoA).not.toBe(geoB); // 双卡源分派——不同几何实例
    expect(geoA.groups[1]!.count).not.toBe(geoB.groups[1]!.count); // 卡人口不同（3892×3 vs 4454×3）
    handle.dispose();
    handleB.dispose();
    expect(scene.children).toHaveLength(0);
  }, 60000);

  it('mount({ preset: "variegata" })：材质级变体几何与 default 共享——卡人口逐位同值（4454 / 2227 卡）、几何实例互异（build 契约每次 new）', () => {
    const scene = new THREE.Scene();
    const handleA = createPittosporumHandle({ scene });
    const handleB = createPittosporumHandle({ scene });
    handleA.mount({ preset: 'variegata' });
    handleB.mount(); // default
    const sA = handleA.stats();
    const sB = handleB.stats();
    expect(sA.barkTriangles).toBe(3180);
    expect(sA.leafTriangles).toBe(4454); // variegata 与 default 几何共享——同卡人口
    expect(sA.leafCards).toBe(2227);
    expect(sA.flowerTriangles).toBe(0);
    expect(sB.barkTriangles).toBe(3180);
    expect(sB.leafTriangles).toBe(4454); // default 同
    expect(sB.leafCards).toBe(2227);
    const geoA = (scene.children[0]!.children[0] as THREE.Mesh).geometry;
    const geoB = (scene.children[1]!.children[0] as THREE.Mesh).geometry;
    expect(geoA).not.toBe(geoB); // 实例互异（无缓存共享）；人口同值 = 变体卡几何共享的运行时自证
    handleA.dispose();
    handleB.dispose();
    expect(scene.children).toHaveLength(0);
  }, 60000);

  it('mount 落点偏移生效（x/z 透传 group.position）；重复 mount 同位重建不泄漏 group；unmount/dispose 幂等且 stats 归零', () => {
    const scene = new THREE.Scene();
    const handle = createPittosporumHandle({ scene });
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
    const a = createPittosporumHandle({ scene });
    const b = createPittosporumHandle({ scene });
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

describe('view 取景（结构桩相机/控制——M8 灌木档第二例）', () => {
  it('view：相机球坐标落位 + target 置视心 0.75（丛心中点）+ update 被调；缺省距离 8 = M8 灌木档', () => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera();
    const controls = makeControlsStub();
    const handle = createPittosporumHandle({ scene, camera, controls });
    handle.mount({ x: 2, z: 4 });
    handle.view({ distance: 10, azimuthDeg: 0, elevationDeg: 0 });
    // az 0°/el 0°：正 +X 方向距离 10，视心高 0.75（丛心中点口径——见模块头「丛高参考」）
    expect(camera.position.x).toBeCloseTo(12, 5);
    expect(camera.position.y).toBeCloseTo(0.75, 5);
    expect(camera.position.z).toBeCloseTo(4, 5);
    expect(controls.target.x).toBeCloseTo(2, 5);
    expect(controls.target.y).toBeCloseTo(0.75, 5);
    expect(controls.target.z).toBeCloseTo(4, 5);
    expect(controls.updates).toBe(1);
    handle.view({ azimuthDeg: 180, elevationDeg: 90 }); // 仰角 90°：正上方俯瞰（缺省距离 8 = M8）
    expect(camera.position.x).toBeCloseTo(2, 5);
    expect(camera.position.y).toBeCloseTo(0.75 + 8, 5);
    expect(camera.position.z).toBeCloseTo(4, 5);
    handle.dispose();
  }, 30000);
});

describe('mountCards（三卡并排位——族内首个三卡 Stage，Step 4 三卡验收载体）', () => {
  it('mountCards 缺省：pittosporum-dev-cards 组内 3 独立 Mesh 并排（A −2.5 / B 0 / C +2.5，spacing 2.5 居中三卡序）；build 三卡 preset 依次 default/blossom/variegata；几何实例互异 + 卡源分派/变体共享账目自证 + castShadow + customDepthMaterial；stats.cards 三卡账目（皮同 3180 / 卡双卡种分项 default↔variegata 同值）', () => {
    const scene = new THREE.Scene();
    const handle = createPittosporumHandle({ scene });
    handle.mountCards();
    expect(scene.children).toHaveLength(1);
    const group = scene.children[0]!;
    expect(group.name).toBe('pittosporum-dev-cards');
    expect(group.children).toHaveLength(3);
    const meshes = group.children as THREE.Mesh[];
    expect(meshes[0]!.position.x).toBeCloseTo(-2.5, 5); // A 左 −s（居中三卡序——排中心 = 组位）
    expect(meshes[1]!.position.x).toBeCloseTo(0, 5); // B 中
    expect(meshes[2]!.position.x).toBeCloseTo(2.5, 5); // C 右 +s
    for (const mesh of meshes) {
      expect(mesh.position.z).toBeCloseTo(0, 5);
      expect(mesh.castShadow).toBe(true); // 三卡取证含丛影（与 mount 单丛同待遇）
      expect(mesh.customDepthMaterial).toBeDefined(); // 卡影 SDF 裁切
    }
    expect(new Set(meshes.map((m) => m.geometry)).size).toBe(3); // build 契约每次 new——实例互异
    expect(new Set(meshes.map((m) => m.material)).size).toBe(3); // 材质三卡分源（variegata 缘带换装）
    const stats = handle.stats();
    expect(stats.mounted).toBe(true);
    expect(stats.cards).toHaveLength(3);
    expect(stats.cards!.map((c) => c.preset)).toEqual(['default', 'blossom', 'variegata']); // 挂载序 A/B/C 真实卡 id
    for (const entry of stats.cards!) {
      expect(entry.barkTriangles).toBe(3180); // 骨架共享（同 seed 同 rng 流——三卡骨架一致性判读前提）
    }
    expect(stats.cards![0]!.leafTriangles).toBe(4454); // default 全轮盘人口
    expect(stats.cards![0]!.flowerTriangles).toBe(0);
    expect(stats.cards![1]!.leafTriangles).toBe(2722); // blossom 伴生叶人口（花位置换分源）
    expect(stats.cards![1]!.flowerTriangles).toBe(1170);
    expect(stats.cards![2]!.leafTriangles).toBe(4454); // variegata 与 default 共享几何
    expect(stats.cards![2]!.flowerTriangles).toBe(0);
    expect(stats.barkTriangles).toBe(3180 * 3); // 顶层「总量」语义 = 三卡合计
    expect(stats.leafTriangles).toBe(4454 * 2 + 2722);
    expect(stats.flowerTriangles).toBe(1170);
    expect(stats.cardTriangles).toBe(4454 * 2 + 2722 + 1170); // 合计口径 = 分项之和
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  }, 120000);

  it('mountCards fake build 透传：三卡同 seed 同骨架口径（无 seed 参数 = 锚点 morphSeed 缺省）+ preset 依次透传；自定义 presets 与 spacing 生效', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createPittosporumHandle({ scene, build: makeFakeBuild(log) });
    handle.mountCards(); // 缺省三卡序、spacing 2.5
    expect(log.params).toHaveLength(3);
    expect(log.params.map((p) => p?.preset)).toEqual(['default', 'blossom', 'variegata']); // 三卡 preset 透传
    expect(log.params.map((p) => p?.seed)).toEqual([undefined, undefined, undefined]); // 锚点缺省 seed（同槽同骨架）
    const meshes = scene.children[0]!.children as THREE.Mesh[];
    expect(meshes[2]!.position.x).toBeCloseTo(2.5, 5);
    log.params.length = 0;
    handle.mountCards({ spacing: 1, presets: ['variegata', 'blossom', 'default'] }); // 自定义卡序与间距
    expect(log.params.map((p) => p?.preset)).toEqual(['variegata', 'blossom', 'default']);
    const remeshes = scene.children[0]!.children as THREE.Mesh[];
    expect(remeshes[0]!.position.x).toBeCloseTo(-1, 5); // −s（居中三卡序）
    expect(remeshes[2]!.position.x).toBeCloseTo(1, 5);
    handle.dispose();
  });

  it('viewCards：缺省机位（8/35/8——M8 档复用）球坐标公式复算 + target = 排中心 (0, 0.75, 0)；未挂时回退原点同公式', () => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera();
    const controls = makeControlsStub();
    const log = makeLog();
    const handle = createPittosporumHandle({ scene, camera, controls, build: makeFakeBuild(log) });
    handle.mountCards(); // spacing 2.5 → 排中心 = 组位原点（居中三卡序）
    handle.viewCards(); // 缺省 8 / 35° / 8°——公式复算断言（三卡跨 ≈6.5m 留边档 = M8 复用）
    const d = 8;
    const az = (35 * Math.PI) / 180;
    const el = (8 * Math.PI) / 180;
    expect(camera.position.x).toBeCloseTo(d * Math.cos(el) * Math.cos(az), 5);
    expect(camera.position.y).toBeCloseTo(0.75 + d * Math.sin(el), 5);
    expect(camera.position.z).toBeCloseTo(d * Math.cos(el) * Math.sin(az), 5);
    expect(controls.target.y).toBeCloseTo(0.75, 5);
    expect(controls.updates).toBe(1);
    handle.dispose();
  });

  it('互斥与幂等：mountCards ↔ mount/mountSlots/mountLevels 重建 scene.children 恒 1（对向 dispose 计数对账）；unmount/dispose 幂等、cards 模式 stats 归零', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createPittosporumHandle({ scene, build: makeFakeBuild(log) });
    handle.mountCards();
    const cardsGeometries = log.sources.splice(0).map((s) => s.geometry); // 前 3 份 = cards 的
    const cardsDisposed = cardsGeometries.map(() => 0);
    cardsGeometries.forEach((geo, i) => geo.addEventListener('dispose', () => cardsDisposed[i]!++));
    handle.mount(); // 互斥：mount 先摘 cards
    expect(scene.children).toHaveLength(1);
    expect(scene.children[0]!.name).toBe('pittosporum-dev-stage');
    expect(cardsDisposed).toEqual([1, 1, 1]); // 三卡资源已全释放
    let stats = handle.stats();
    expect(stats.cards).toBeUndefined(); // 逐卡账目让位
    // 反向互斥：mountCards 释放 mount 的 1 份
    const singleGeometry = log.sources.splice(0).map((s) => s.geometry)[0]!;
    let singleDisposed = 0;
    singleGeometry.addEventListener('dispose', () => singleDisposed++);
    handle.mountCards();
    expect(scene.children[0]!.name).toBe('pittosporum-dev-cards');
    expect(singleDisposed).toBe(1);
    stats = handle.stats();
    expect(stats.cards).toHaveLength(3); // 逐卡账目回归
    handle.unmount();
    handle.unmount(); // 幂等
    expect(() => handle.dispose()).not.toThrow(); // dispose 幂等
    expect(scene.children).toHaveLength(0);
    expect(handle.stats().mounted).toBe(false);
    expect(handle.stats().cards).toBeUndefined();
  });
});

describe('mountWindDemo（风动验收载体）', () => {
  it('InstancedMesh ×3 一排间距 2.5m + aSeed InstancedBufferAttribute 值互异 ∈[0,1) + castShadow + customDepthMaterial；default 卡锚点源；与 mount 互斥重建；unmount/dispose 幂等', () => {
    const scene = new THREE.Scene();
    const handle = createPittosporumHandle({ scene });
    handle.mount();
    let mesh = scene.children[0]!.children[0] as THREE.Mesh;
    expect(mesh.geometry.hasAttribute('aSeed')).toBe(false); // 单丛普通 Mesh 无 aSeed（缺省属性 0 路径）
    handle.mountWindDemo(3);
    mesh = scene.children[0]!.children[0] as THREE.Mesh;
    expect(scene.children[0]!.name).toBe('pittosporum-dev-wind');
    expect(mesh).toBeInstanceOf(THREE.InstancedMesh);
    expect(mesh.count).toBe(3);
    expect(mesh.castShadow).toBe(true);
    expect(mesh.customDepthMaterial).toBeDefined(); // 卡影 SDF 裁切（default 卡——灌木缓摆缩档的相位差观察载体）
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
    // 实例矩阵一排等距 2.5m：x = −2.5 / 0 / 2.5（灌木冠幅 1.51m 级防交叠缩档）
    const inst = mesh as THREE.InstancedMesh; // 类型收窄（运行时上面已断言 InstancedMesh）
    const m = new THREE.Matrix4();
    inst.getMatrixAt(0, m);
    expect(m.elements[12]).toBeCloseTo(-2.5, 5);
    inst.getMatrixAt(1, m);
    expect(m.elements[12]).toBeCloseTo(0, 5);
    inst.getMatrixAt(2, m);
    expect(m.elements[12]).toBeCloseTo(2.5, 5);
    handle.unmount();
    handle.unmount(); // 幂等
    expect(() => handle.dispose()).not.toThrow();
    expect(scene.children).toHaveLength(0);
    expect(handle.stats().mounted).toBe(false);
    expect(handle.stats().cardCount).toBe(0);
  }, 60000);

  it('freezeTime/unfreezeTime 转调注入 time deps；未注入 no-op 不抛', () => {
    const calls: string[] = [];
    const handle = createPittosporumHandle({
      scene: new THREE.Scene(),
      time: { freeze: () => calls.push('freeze'), unfreeze: () => calls.push('unfreeze') },
    });
    handle.freezeTime();
    handle.unfreezeTime();
    expect(calls).toEqual(['freeze', 'unfreeze']);
    const bare = createPittosporumHandle({ scene: new THREE.Scene() });
    expect(() => bare.freezeTime()).not.toThrow(); // deps.time 缺省 no-op（测试/独立使用安全）
    expect(() => bare.unfreezeTime()).not.toThrow();
  });

  it('turntable(0)：无 rAF 环境安全（node 测试环境无 requestAnimationFrame）；(0.5) 同安全不抛', () => {
    const scene = new THREE.Scene();
    const handle = createPittosporumHandle({ scene });
    handle.mount();
    expect(() => handle.turntable(0)).not.toThrow();
    expect(() => handle.turntable(0.5)).not.toThrow(); // 无 rAF 环境：spin 链不启动
    handle.dispose();
  }, 30000);
});

describe('mountSlots / viewSlots / viewSlot（8 槽批量出图面）', () => {
  it('mountSlots：pittosporum-dev-slots 组内 8 独立 Mesh 4×2 行主序网格（spacing 3）；castShadow + customDepthMaterial 与单丛同待遇；转台对 slots 组无 rAF 安全', () => {
    const scene = new THREE.Scene();
    const handle = createPittosporumHandle({ scene });
    handle.mountSlots();
    expect(scene.children).toHaveLength(1);
    const group = scene.children[0]!;
    expect(group.name).toBe('pittosporum-dev-slots');
    expect(group.children).toHaveLength(8);
    const meshes = group.children as THREE.Mesh[];
    for (let slot = 0; slot < 8; slot++) {
      const mesh = meshes[slot]!;
      expect(mesh.position.x).toBeCloseTo(((slot % 4) - 1.5) * 3, 5);
      expect(mesh.position.z).toBeCloseTo(Math.floor(slot / 4) * 3, 5);
      expect(mesh.castShadow).toBe(true); // 批量取证含丛影
      expect(mesh.customDepthMaterial).toBeDefined(); // 逐槽卡影 SDF 裁切
      expect(mesh).toBeInstanceOf(THREE.Mesh); // 跨槽几何各异——独立 Mesh
      expect(mesh).not.toBeInstanceOf(THREE.InstancedMesh);
    }
    expect(new Set(meshes.map((m) => m.geometry)).size).toBe(8); // 8 份独立几何（build 契约每次 new）
    expect(() => handle.turntable(0.5)).not.toThrow(); // 转台目标含 slots 组（无 rAF 环境安全）
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  }, 120000);

  it('stats（slots 模式）：8 项逐槽账目，组 0 皮拓扑 3180 跨槽恒等 + 双卡种分项 = 卡数×2 守恒；顶层合计 8 丛和；preset 透传（blossom 批量）账目同构', () => {
    const scene = new THREE.Scene();
    const handle = createPittosporumHandle({ scene });
    handle.mountSlots();
    const stats = handle.stats();
    expect(stats.mounted).toBe(true);
    expect(stats.slots).toHaveLength(8);
    for (let slot = 0; slot < 8; slot++) {
      const entry = stats.slots![slot]!;
      expect(entry.slot).toBe(slot);
      expect(entry.barkTriangles).toBe(3180); // 皮拓扑跨槽恒等（结构性上限 = 纯皮）
      expect(entry.leafTriangles).toBeGreaterThan(0); // 卡人口随槽浮动（密度场/簇级抑制机制）——数值归资产侧测试
      expect(entry.leafTriangles).toBe(entry.leafCards * 2); // 卡 = 2 三角（轮盘/花簇卡同 2 tri）
      expect(entry.flowerTriangles).toBe(entry.flowerCards * 2);
      expect(entry.cardTriangles).toBe(entry.leafTriangles + entry.flowerTriangles);
    }
    expect(stats.barkTriangles).toBe(3180 * 8); // 顶层保持「总量」语义 = 8 丛合计
    expect(stats.cardTriangles).toBe(stats.slots!.reduce((sum, s) => sum + s.cardTriangles, 0));
    expect(stats.cardCount).toBe(stats.slots!.reduce((sum, s) => sum + s.cardCount, 0));
    handle.dispose();
    // blossom 批量：皮恒等同构、卡组换花位置换人口（槽间波动机制同族——分项守恒同构）
    handle.mountSlots({ preset: 'blossom' });
    const fstats = handle.stats();
    expect(fstats.slots).toHaveLength(8);
    for (const entry of fstats.slots!) {
      expect(entry.barkTriangles).toBe(3180);
      expect(entry.leafTriangles).toBe(entry.leafCards * 2);
      expect(entry.flowerTriangles).toBe(entry.flowerCards * 2);
      expect(entry.flowerTriangles).toBeGreaterThan(0); // blossom High 各槽均有花位置换卡
    }
    handle.dispose();
  }, 300000);

  it('viewSlots：缺省机位球坐标公式复算落位 + target = 网格中心 (0, 0.75, spacing/2) + update 被调；viewSlot(5) 绕槽 5 丛位；viewSlot(9/-1) 越界 warn no-op 不位移', () => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera();
    const controls = makeControlsStub();
    const handle = createPittosporumHandle({ scene, camera, controls });
    handle.mountSlots(); // spacing 3 → 网格中心 z = 1.5
    handle.viewSlots(); // 缺省 12 / 35° / 16°（4×2×3m 网格适配版——冠幅带宽 2.13m 级）
    const d = 12;
    const az = (35 * Math.PI) / 180;
    const el = (16 * Math.PI) / 180;
    expect(camera.position.x).toBeCloseTo(d * Math.cos(el) * Math.cos(az), 5);
    expect(camera.position.y).toBeCloseTo(0.75 + d * Math.sin(el), 5);
    expect(camera.position.z).toBeCloseTo(1.5 + d * Math.cos(el) * Math.sin(az), 5);
    expect(controls.target.y).toBeCloseTo(0.75, 5);
    expect(controls.target.z).toBeCloseTo(1.5, 5);
    expect(controls.updates).toBe(1);
    handle.viewSlot(5, { distance: 6, azimuthDeg: 0, elevationDeg: 0 });
    // slot 5：col 1 / row 1 → 丛位 (−1.5, 3)；az 0°/el 0° 正 +X 方向 6m（近距特写档）
    expect(camera.position.x).toBeCloseTo(4.5, 5);
    expect(camera.position.y).toBeCloseTo(0.75, 5);
    expect(camera.position.z).toBeCloseTo(3, 5);
    expect(controls.target.x).toBeCloseTo(-1.5, 5);
    expect(controls.target.z).toBeCloseTo(3, 5);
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
    const handle = createPittosporumHandle({ scene });
    handle.mountSlots();
    expect(scene.children).toHaveLength(1);
    handle.mount(); // 互斥：mount 先摘 slots
    expect(scene.children).toHaveLength(1);
    expect(scene.children[0]!.name).toBe('pittosporum-dev-stage');
    handle.mountCards(); // 互斥：三卡先摘单丛
    expect(scene.children).toHaveLength(1);
    expect(scene.children[0]!.name).toBe('pittosporum-dev-cards');
    handle.mountWindDemo(); // 互斥：风动先摘三卡
    expect(scene.children).toHaveLength(1);
    expect(scene.children[0]!.name).toBe('pittosporum-dev-wind');
    handle.mountSlots({ spacing: 4 }); // 反向互斥 + 自定义间距：slot 7 = (1.5×4, 4)
    expect(scene.children).toHaveLength(1);
    expect(scene.children[0]!.name).toBe('pittosporum-dev-slots');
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
  it('mountLevels：build 恰调 3 次、同 seed + level 依次 high/mid/low + preset 透传（缺省 default）；3 独立 Mesh 一字排开（−3/0/+3）castShadow + 逐档深度材质互异；slot/spacing/preset 自定义；slot 越界 warn no-op 不拆现场', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createPittosporumHandle({ scene, build: makeFakeBuild(log) });
    handle.mountLevels(); // 缺省 slot 0 / spacing 3 / preset default
    expect(log.params).toHaveLength(3);
    const expectedSeed = morphSeedOf(meta.id, 0); // seed 口径同 mountSlots：morphSeedOf(id, slot)
    expect(log.params.map((p) => p?.seed)).toEqual([expectedSeed, expectedSeed, expectedSeed]); // 同槽同 seed——档位是唯一变量
    expect(log.params.map((p) => p?.level)).toEqual(['high', 'mid', 'low']); // level 透传依次三档
    expect(log.params.map((p) => p?.preset)).toEqual(['default', 'default', 'default']); // preset 透传（缺省 default）
    expect(scene.children).toHaveLength(1);
    const group = scene.children[0]!;
    expect(group.name).toBe('pittosporum-dev-levels');
    const meshes = group.children as THREE.Mesh[];
    expect(meshes).toHaveLength(3);
    expect(meshes[0]!.position.x).toBeCloseTo(-3, 5); // high 左（−s）
    expect(meshes[1]!.position.x).toBeCloseTo(0, 5); // mid 中
    expect(meshes[2]!.position.x).toBeCloseTo(3, 5); // low 右（+s）
    for (const mesh of meshes) {
      expect(mesh.position.z).toBeCloseTo(0, 5);
      expect(mesh).toBeInstanceOf(THREE.Mesh); // 档间几何各异——独立 Mesh
      expect(mesh.castShadow).toBe(true); // 档位取证含丛影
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
    const handle = createPittosporumHandle({ scene, build: makeFakeBuild(log) });
    handle.mountSlots(); // fake build 下 8 份快速产出
    const slotsGeometries = log.sources.splice(0).map((s) => s.geometry); // 前 8 份 = slots 的
    const slotsDisposed = slotsGeometries.map(() => 0);
    slotsGeometries.forEach((geo, i) => geo.addEventListener('dispose', () => slotsDisposed[i]!++));
    handle.mountLevels(); // 互斥：先摘 slots
    expect(scene.children).toHaveLength(1);
    expect(scene.children[0]!.name).toBe('pittosporum-dev-levels');
    expect(slotsDisposed).toEqual([1, 1, 1, 1, 1, 1, 1, 1]); // 原 slots 资源已全释放
    let stats = handle.stats();
    expect(stats.slots).toBeUndefined(); // 逐槽账目让位
    expect(stats.levels).toHaveLength(3);
    // 反向互斥：mount 单丛释放 levels
    const levelsGeometries = log.sources.splice(0).map((s) => s.geometry); // 3 份 = levels 的
    const levelsDisposed = levelsGeometries.map(() => 0);
    levelsGeometries.forEach((geo, i) => geo.addEventListener('dispose', () => levelsDisposed[i]!++));
    handle.mount();
    expect(scene.children[0]!.name).toBe('pittosporum-dev-stage');
    expect(levelsDisposed).toEqual([1, 1, 1]); // levels 资源已全释放
    stats = handle.stats();
    expect(stats.levels).toBeUndefined(); // 逐档账目让位
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  });

  it('unmount：3 份 geometry + 6 份双材质 + 3 份深度材质全 dispose；二次调用幂等不重复释放；levels 模式 stats 归零', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createPittosporumHandle({ scene, build: makeFakeBuild(log) });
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

  it('stats（levels 模式）：3 项逐档账目序 high/mid/low（fake 组账目 10 皮 / 20 卡 / 10 卡数——fake uv.v ⊂ [0,1] 全落轮盘叶分项）+ 顶层三档合计', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createPittosporumHandle({ scene, build: makeFakeBuild(log) });
    handle.mountLevels();
    const stats = handle.stats();
    expect(stats.mounted).toBe(true);
    expect(stats.levels).toHaveLength(3);
    expect(stats.levels!.map((l) => l.level)).toEqual(['high', 'mid', 'low']); // 账目序 = 排布序
    for (const entry of stats.levels!) {
      expect(entry.barkTriangles).toBe(10); // fake 皮组 30 索引 / 3——任意合法值（真实档位面数归 LOD 侧测试）
      expect(entry.leafTriangles).toBe(20);
      expect(entry.leafCards).toBe(10);
      expect(entry.flowerTriangles).toBe(0); // fake BoxGeometry uv.v ⊂ [0,1] < 3.0——全落轮盘叶分项
      expect(entry.flowerCards).toBe(0);
    }
    expect(stats.barkTriangles).toBe(30); // 顶层保持「总量」语义 = 三档合计
    expect(stats.leafTriangles).toBe(60);
    expect(stats.cardTriangles).toBe(60);
    expect(stats.cardCount).toBe(30);
    expect(stats.slots).toBeUndefined(); // 仅 levels 模式提供逐档账目
    handle.dispose();
  });

  it('viewLevels：缺省机位（9/35/16）球坐标公式复算 + target = 排中心 (0, 0.75, 0)；viewLevel 三档特写绕档丛位；未知档位 warn no-op 不动相机', () => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera();
    const controls = makeControlsStub();
    const log = makeLog();
    const handle = createPittosporumHandle({ scene, camera, controls, build: makeFakeBuild(log) });
    handle.mountLevels(); // spacing 3 → 排中心 = 组位原点
    handle.viewLevels(); // 缺省 9 / 35° / 16°——公式复算断言（三丛跨 ≈8.1m 留边档）
    const d = 9;
    const az = (35 * Math.PI) / 180;
    const el = (16 * Math.PI) / 180;
    expect(camera.position.x).toBeCloseTo(d * Math.cos(el) * Math.cos(az), 5);
    expect(camera.position.y).toBeCloseTo(0.75 + d * Math.sin(el), 5);
    expect(camera.position.z).toBeCloseTo(d * Math.cos(el) * Math.sin(az), 5);
    expect(controls.target.y).toBeCloseTo(0.75, 5);
    expect(controls.updates).toBe(1);
    handle.viewLevel('low', { distance: 6, azimuthDeg: 0, elevationDeg: 0 });
    // low = +3：az 0°/el 0° 正 +X 方向 6m → 相机 x = 3 + 6、target = 档丛位
    expect(camera.position.x).toBeCloseTo(9, 5);
    expect(camera.position.y).toBeCloseTo(0.75, 5);
    expect(controls.target.x).toBeCloseTo(3, 5);
    expect(controls.updates).toBe(2);
    handle.viewLevel('high', { azimuthDeg: 0, elevationDeg: 0 });
    // high = −3：缺省距离 8（M8 档）→ 相机 x = −3 + 8
    expect(camera.position.x).toBeCloseTo(5, 5);
    expect(controls.target.x).toBeCloseTo(-3, 5);
    // 自定义 spacing 复算档位丛位：spacing 4 → high = −4
    handle.mountLevels({ spacing: 4 });
    handle.viewLevel('high', { azimuthDeg: 0, elevationDeg: 0 });
    expect(camera.position.x).toBeCloseTo(4, 5); // −4 + 8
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
    const handle = createPittosporumHandle({ scene, build: makeFakeBuildWithDepth(log) });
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

  it('mountCards：三卡各消费自己 source.customDepthMaterial（互异引用——三卡深度材质不共享同实例口径）；unmount 释放 3 份源深度材质恰一次，幂等', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createPittosporumHandle({ scene, build: makeFakeBuildWithDepth(log) });
    handle.mountCards();
    const meshes = scene.children[0]!.children as THREE.Mesh[];
    expect(meshes).toHaveLength(3);
    for (let i = 0; i < 3; i++) {
      expect(meshes[i]!.customDepthMaterial).toBe(log.sources[i]!.customDepthMaterial); // 逐卡同源
    }
    expect(new Set(meshes.map((m) => m.customDepthMaterial)).size).toBe(3); // 三卡互异实例
    const depths = log.sources.map((s) => s.customDepthMaterial as THREE.Material);
    let depthDisposed = 0;
    for (const depth of depths) depth.addEventListener('dispose', () => depthDisposed++);
    handle.unmount();
    expect(depthDisposed).toBe(3); // 全部经 disposeSource 释放（自建回退数组为空——不自建）
    handle.unmount(); // 幂等
    expect(() => handle.dispose()).not.toThrow();
    expect(depthDisposed).toBe(3);
  });

  it('mountLevels：三档消费各自 source.customDepthMaterial（互异引用、逐档 level 匹配）；unmount 释放 3 份源深度材质恰一次，幂等', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createPittosporumHandle({ scene, build: makeFakeBuildWithDepth(log) });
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
    const handle = createPittosporumHandle({ scene, build: makeFakeBuild(log) }); // 不带深度字段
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

describe('DEV 守卫边界（守卫归组合根 bootstrap——生产零痕迹由 import.meta.env.DEV 承载）', () => {
  it('Stage 模块零 window 副作用：import 即用不挂槽（window.__pittosporum 装配断言归 bootstrap 组合根测试）', () => {
    expect(typeof createPittosporumHandle).toBe('function');
    expect((globalThis as { __pittosporum?: unknown }).__pittosporum).toBeUndefined(); // 模块 import 不挂槽
    const handle = createPittosporumHandle({ scene: new THREE.Scene() }); // 无 DEV 守卫——测试环境直接可用
    handle.mount();
    expect(handle.stats().mounted).toBe(true);
    handle.dispose();
  }, 30000);
});
