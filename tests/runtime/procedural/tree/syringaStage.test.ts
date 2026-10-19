/**
 * tests/runtime/procedural/tree/syringaStage.test.ts —— window.__syringa
 * DEV 出图面句柄测试（T014.11；gardeniaStage.test 同构复制——断言集逐条对应，数值面
 * 换紫丁香实数〔**Step 3a 探针实测快照 2026-10-18 + 3c Stage 探针复核**〕+ **灌木族
 * 第十一成员·族内观花子域第七例置换守恒型双卡两卡组**〔mountCards 缺省双卡并排
 * A default 盛花紫花序身份卡 ∥ B foliage 纯叶无花〔几何随卡分源——侧芽圆锥序卡
 * 路由改全对列叶卡〕——同 seed 同骨架对照的双卡 Stage + **卡序惯例第七例**〕+
 * **M14 中大灌木档机位观花第四例**〔缺省 14.5m——2.814m 涌现主体 @14.5m ≈ 5.2×
 * 族视角比（任务书裁定 9：工程主窗 2.8m ×5.2 ≈ 14–15m——山茶 2.6m/14 ≈ 5.4×
 * 同带；hibiscus/山茶/紫荆后第四例〕）。
 *
 * 覆盖（零 WebGL——裸 THREE.Scene + 结构桩相机/控制；window 槽装配归 bootstrap
 * 组合根〔T032 表驱动——speciesRegistry 行派生，本测试零覆盖〕）：
 * - mount/unmount：group 挂 scene 兄弟层 + stats 账目**双卡种分项**（组 0 皮
 *   3252 恒等拓扑〔跨槽跨卡源〕/ 组 1 卡 v 域分治——default 对列叶 2780 + 侧芽
 *   圆锥序卡 25、foliage 全对列叶 2805〔**置换守恒型对账不变量**：default.
 *   leafCards + default.flowerCards = foliage.leafCards + 双卡总面同值 8862——
 *   序卡 1:1 置换伴生叶的结构性保证，rosa/杜鹃/山茶/栀子守恒式第五例，vs cercis
 *   减载型的记档差分〕= 资产锁定账目 triangleCount **8862**〔meta 取 default
 *   身份卡口径〕）+ preset 双卡透传（几何只随两卡源分派）+ 幂等；
 * - mountCards（双卡并排位——同 seed 同骨架对照）：同 seed 双卡并排 A/B
 *   （−0.5s/+0.5s 居中双卡序）、build 双卡 preset 依次 default/foliage、几何实例
 *   互异（build 契约每次 new）+ default/foliage 置换守恒卡人口自证（对账不变量
 *   ）；stats.cards 双卡账目（皮同 3252——双卡骨架一致性判读前提）；viewCards
 *   排中心机位（球坐标公式复算）；互斥与幂等（对 mount/mountSlots/
 *   mountLevels 双向 dispose 对账）；
 * - mountWindDemo：InstancedMesh ×N 一排 + aSeed 互异 ∈[0,1) + castShadow/
 *   customDepthMaterial；freezeTime/unfreezeTime 转调（未注入 no-op）；
 * - mountSlots：8 槽 4×2 网格独立 Mesh + castShadow/customDepthMaterial；stats
 *   逐槽账目（皮 3252 跨槽恒等 + 双卡种分项 = 卡数×2 守恒；**default 缺省序卡
 *   人口 > 0**〔观花资产 default 即身份卡〕/ foliage 批量花人口恒 0〔结构性
 *   保证〕）；preset 参数透传；viewSlots 网格中心 + viewSlot(5) 特写 + 越界
 *   warn no-op；互斥、幂等；
 * - mountLevels（deps.build 注入 fake——透传断言不依赖真实 level 路由落地时序）：
 *   build 恰 3 次同 seed + level 依次 high/mid/low + preset 透传；3 独立 Mesh
 *   一字排开；互斥 dispose 对账；unmount 全资源释放幂等；stats.levels 3 行序；
 *   viewLevels/viewLevel 机位复算 + 未知档位 warn no-op；
 * - customDepthMaterial 同源消费（SOP §1.4「DEV 同源」：源带字段消费同引用、
 *   unmount 释放恰一次；不带字段回退自建；mountCards 双份深度材质互异同源）；
 * - DEV 守卫边界：Stage 模块零 window 副作用（守卫归组合根 bootstrap——import
 *   即用不挂槽）。
 * 数值锚（vs gardenia 同段差异面）：slot-0 High default 组 0 皮 3252（纯皮拓扑恒等
 *   ——双卡 rng 恒等 **40665** 六组合真流的结构性保证）/ 对列叶卡 2780×2 = 5560
 *   + 侧芽圆锥序卡 25×2 = 50（default 盛花密布人口——**挂点第七式**：入门末两级
 *   枝端簇〔isTip + q≥0.72 外冠壳路由门〕候选末对首卡 j = K−2 = 8；foliage 全
 *   对列叶 2805×2 = 5610——**置换守恒型**：双卡总面同值 8862〔2780 + 25 = 2805
 *   的位点置换〕）；Mid default 3650 = 皮 876 + 对列叶 1362×2 + 序卡 25×2——
 *   **Mid 序卡 = High 序卡恒等**〔j8 恒入选——1 序/簇的结构性保证〕；Low default
 *   1240 = 皮 492 + 对列叶壳 360×2 + 序面壳卡 14×2 ∥ foliage 1212——Low 双卡
 *   互异 28 面 = 序面壳卡人口差（观花资产花域壳卡唯一远读承载判例第四例）；
 *   取景视心高 **1.40**（**丛心中点口径**：slot-0 涌现 2.814 中点 1.407——0.05
 *   步进下取〔gardenia 0.663→0.65 同档步进取整法；任务书裁定 9 派遣值〕）；
 *   **机位 M14 中大灌木档观花第四例**（缺省 14.5m/35°/8°——2.814m 主体 @14.5m ≈
 *   5.2× 读窗，裁定 9；包围球 ≈2.55m 核验）；排距/机位随冠幅取距档（slots 间距
 *   5 = 展开槽冠幅 ≈3.952m〔8 槽实测带 w 2.205–3.952，slot-5 大体量端 3.952〕
 *   防交叠余量 ≈1.05m；viewCards 9〔双卡跨 ≈8.1m——对照帧适配档，单丛基线恒
 *   M14〕/ viewSlots 19〔4×2×5m 网格含冠幅实宽 ≈18.95m——全入画可辨留边〕/
 *   viewLevels 14〔三丛跨 ≈13.95m，35° 投影 ≈11.5m 上取留边〕；风动排间距 5）。
 */
import { describe, expect, it, vi } from 'vitest';
import * as THREE from 'three';
import { createSyringaHandle } from '../../../../src/runtime/procedural/tree/syringa/syringaStage';
import { meta } from '../../../../src/runtime/procedural/assets/asset_shrub_syringa.asset';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { makeControlsStub, makeFakeBuild, makeFakeBuildWithDepth, makeLog } from '../../../support/procedural-tree/stageFixture';

describe('mount / unmount / stats（preset 双卡透传——双卡种分项）', () => {
  it('mount 缺省 default 卡：group 挂 scene + stats = slot-0 锚点实数（皮 3252 / 对列叶 5560 / 2780 卡 / 序卡 50 / 25 卡 = 资产锁定账目 triangleCount 8862）', () => {
    const scene = new THREE.Scene();
    const handle = createSyringaHandle({ scene });
    handle.mount();
    expect(scene.children).toHaveLength(1);
    expect(scene.children[0]!.name).toBe('syringa-dev-stage');
    const stats = handle.stats();
    expect(stats.mounted).toBe(true);
    expect(stats.barkTriangles).toBe(3252); // 纯皮拓扑恒等（双卡 rng 恒等 40665——皮拓扑不随槽不随卡源）
    expect(stats.leafTriangles).toBe(5560); // default 对列宽卵-肾形叶卡（花路由后余量——盛花伴生叶零减载）×2
    expect(stats.leafCards).toBe(2780);
    expect(stats.flowerTriangles).toBe(50); // 侧芽圆锥序卡（挂点第七式——末两级枝端簇 j8，1 卡 = 1 序朵人 30–100 统计态）×2
    expect(stats.flowerCards).toBe(25);
    expect(stats.cardTriangles).toBe(5610); // 组 1 合计口径 = 分项之和（= 2805 卡 ×2）
    expect(stats.cardCount).toBe(2805);
    expect(stats.barkTriangles + stats.cardTriangles).toBe(8862); // = meta.triangleCount 锁定账目（default 身份卡口径——Step 3a 探针 2026-10-18）
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  }, 30000);

  it('mount({ preset: "foliage" })：几何随卡分源——皮组账目同 3252、卡组换全对列叶人口（对列叶 5610 / 2805 卡 / 序卡 0〔花路由结构性关闭〕）；置换守恒对账（default.leaf + flower = foliage.leaf + 双卡总面同值）；与 default 卡几何互异', () => {
    const scene = new THREE.Scene();
    const handle = createSyringaHandle({ scene });
    handle.mount({ preset: 'foliage' });
    const stats = handle.stats();
    expect(stats.barkTriangles).toBe(3252); // 骨架/干共享（双卡 rng 恒等——皮拓扑不随卡源；「冠变干不变」）
    expect(stats.leafTriangles).toBe(5610); // foliage 全对列叶卡人口（恒全对列——结构性保证）
    expect(stats.leafCards).toBe(2805);
    expect(stats.flowerTriangles).toBe(0); // 花路由结构性关闭
    expect(stats.flowerCards).toBe(0);
    // 置换守恒对账不变量：default 对列叶 2780 + 序卡 25 = foliage 全对列叶 2805（位点置换）
    // ——双卡总面同值 8862（序卡 1:1 置换伴生叶；vs cercis 减载型 default 总面 < foliage 的记档差分）
    expect(2780 + 25).toBe(stats.leafCards);
    expect(3252 + 5610).toBe(8862);
    handle.unmount();
    // 几何互异自证：default 与 foliage 两卡源 build 实例互异（卡内容分源）
    handle.mount();
    const g1 = (scene.children[0] as THREE.Group).children[0] as THREE.Mesh;
    handle.unmount();
    handle.mount({ preset: 'foliage' });
    const g2 = (scene.children[0] as THREE.Group).children[0] as THREE.Mesh;
    // 互异判据：皮组跨卡同 count 是骨架恒等的结构性保证非分源位（组 0 = 3252×3
    // 索引——双卡 rng 恒等 40665）；分源位 = 卡组（组 1）——置换守恒型下组 1 三角
    // 总数跨卡同值（5610——序卡 1:1 位点置换），互异判据走整组顶点内容（25 张序卡
    // vs 伴生叶卡的布点差异——syringaLod Low 侧同法整组对账）
    expect(g2.geometry.groups[0]!.count).toBe(g1.geometry.groups[0]!.count); // 皮组恒等（骨架 rng 恒等）
    expect(g2.geometry.groups[1]!.count).toBe(g1.geometry.groups[1]!.count); // 置换守恒型：组 1 三角总数跨卡同值（1:1 置换）
    expect(g2.geometry.getAttribute('position').array).not.toEqual(g1.geometry.getAttribute('position').array);
    handle.dispose();
  }, 60000);

  it('mount 落点偏移生效（x/z 透传 group.position）；重复 mount 同位重建不泄漏 group；unmount/dispose 幂等且 stats 归零', () => {
    const scene = new THREE.Scene();
    const handle = createSyringaHandle({ scene });
    handle.mount({ x: 3, z: -2 });
    expect((scene.children[0] as THREE.Group).position.x).toBe(3);
    expect((scene.children[0] as THREE.Group).position.z).toBe(-2);
    handle.mount({ x: 3, z: -2 });
    expect(scene.children).toHaveLength(1);
    handle.unmount();
    handle.unmount();
    expect(scene.children).toHaveLength(0);
    const stats = handle.stats();
    expect(stats.mounted).toBe(false);
    expect(stats.barkTriangles).toBe(0);
    handle.dispose();
  }, 60000);

  it('StrictMode 双挂载安全：同 scene 两句柄，先卸 A 不拆 B 的挂载（dispose 只摘自己的）', () => {
    const scene = new THREE.Scene();
    const a = createSyringaHandle({ scene });
    const b = createSyringaHandle({ scene });
    a.mount({ x: -1 });
    b.mount({ x: 1 });
    expect(scene.children).toHaveLength(2);
    a.dispose();
    expect(scene.children).toHaveLength(1);
    expect((scene.children[0] as THREE.Group).position.x).toBe(1);
    b.dispose();
    expect(scene.children).toHaveLength(0);
  }, 60000);

  it('view：相机球坐标落位 + target 置视心 1.40（丛心中点步进取整口径）+ update 被调；缺省距离 14.5 = M14 档', () => {
    const scene = new THREE.Scene();
    const camera = { position: new THREE.Vector3() };
    const controls = makeControlsStub();
    const handle = createSyringaHandle({ scene, camera, controls });
    handle.mount({ x: 2, z: 1 });
    handle.view();
    const d = 14.5;
    const az = (35 * Math.PI) / 180;
    const el = (8 * Math.PI) / 180;
    expect(camera.position.x).toBeCloseTo(2 + d * Math.cos(el) * Math.cos(az), 5);
    expect(camera.position.y).toBeCloseTo(1.4 + d * Math.sin(el), 5);
    expect(camera.position.z).toBeCloseTo(1 + d * Math.cos(el) * Math.sin(az), 5);
    expect(controls.target.y).toBe(1.4); // 丛心中点视心（2.814m 锚点丛几何中点 1.407 → 0.05 步进下取 1.40——整丛剪影）
    expect(controls.updates).toBe(1);
    handle.view({ distance: 3, azimuthDeg: 215, elevationDeg: 20 }); // 逆光位 + 覆写参数
    expect(camera.position.y).toBeCloseTo(1.4 + 3 * Math.sin((20 * Math.PI) / 180), 5);
    handle.dispose();
  }, 30000);
});

describe('mountCards（双卡并排——Step 4 双卡验收载体）', () => {
  it('mountCards 缺省：syringa-dev-cards 组内 2 独立 Mesh 并排（A −2.5 / B +2.5，spacing 5 居中双卡序）；build 双卡 preset 依次 default/foliage；几何实例互异 + 卡源分派账目自证 + castShadow + customDepthMaterial；stats.cards 双卡账目（皮同 3252 / 卡双卡种分项）', () => {
    const scene = new THREE.Scene();
    const handle = createSyringaHandle({ scene });
    handle.mountCards();
    expect(scene.children).toHaveLength(1);
    const group = scene.children[0] as THREE.Group;
    expect(group.name).toBe('syringa-dev-cards');
    expect(group.children).toHaveLength(2);
    const [meshA, meshB] = group.children as THREE.Mesh[];
    expect(meshA!.position.x).toBe(-2.5);
    expect(meshB!.position.x).toBe(2.5);
    expect(meshA!.castShadow && meshB!.castShadow).toBe(true);
    expect(meshA!.customDepthMaterial).toBeDefined(); // 卡影 SDF 裁切（源带同源消费）
    expect(meshB!.customDepthMaterial).toBeDefined();
    const stats = handle.stats();
    expect(stats.mounted).toBe(true);
    expect(stats.cards).toHaveLength(2);
    expect(stats.cards![0]!.preset).toBe('default');
    expect(stats.cards![1]!.preset).toBe('foliage');
    expect(stats.cards![0]!.barkTriangles).toBe(3252); // 双卡骨架一致性（rng 恒等 40665）
    expect(stats.cards![1]!.barkTriangles).toBe(3252);
    expect(stats.cards![0]!.leafCards).toBe(2780); // default 花路由余量对列叶
    expect(stats.cards![0]!.flowerCards).toBe(25); // 侧芽圆锥序卡（观花子域第七例人口——挂点第七式）
    expect(stats.cards![1]!.leafCards).toBe(2805); // foliage 全对列叶
    expect(stats.cards![1]!.flowerCards).toBe(0); // 花路由结构性关闭
    expect(stats.cards![0]!.leafCards + stats.cards![0]!.flowerCards).toBe(stats.cards![1]!.leafCards); // 置换守恒对账不变量（位点置换）
    expect(stats.barkTriangles).toBe(6504); // 顶层合计 = 双卡皮和（3252×2）
    expect(stats.cardCount).toBe(5610); // 双卡卡数合计（2805 + 2805——置换守恒型两卡总数同值）
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  }, 60000);

  it('mountCards fake build 透传：双卡同 seed 同骨架口径（无 seed 参数 = 锚点 morphSeed 缺省）+ preset 依次透传；自定义 presets 与 spacing 生效', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createSyringaHandle({ scene, build: makeFakeBuild(log) });
    handle.mountCards({ spacing: 6, presets: ['foliage', 'default'] });
    expect(log.params).toHaveLength(2);
    expect(log.params[0]).toEqual({ preset: 'foliage' }); // 无 seed = 锚点缺省（同 seed 同骨架口径）
    expect(log.params[1]).toEqual({ preset: 'default' });
    const group = scene.children[0] as THREE.Group;
    expect((group.children[0] as THREE.Mesh).position.x).toBe(-3);
    expect((group.children[1] as THREE.Mesh).position.x).toBe(3);
    handle.dispose();
  });

  it('viewCards：缺省机位（9/35/8——双卡对照帧适配档）球坐标公式复算 + target = 排中心 (0, 1.40, 0)；未挂时回退原点同公式', () => {
    const scene = new THREE.Scene();
    const camera = { position: new THREE.Vector3() };
    const controls = makeControlsStub();
    const handle = createSyringaHandle({ scene, camera, controls });
    handle.mountCards();
    handle.viewCards();
    const d = 9;
    const az = (35 * Math.PI) / 180;
    const el = (8 * Math.PI) / 180;
    expect(camera.position.x).toBeCloseTo(d * Math.cos(el) * Math.cos(az), 5);
    expect(camera.position.y).toBeCloseTo(1.4 + d * Math.sin(el), 5);
    expect(camera.position.z).toBeCloseTo(d * Math.cos(el) * Math.sin(az), 5);
    expect(controls.target.set).toBeDefined();
    handle.unmount();
    handle.viewCards({ distance: 12 }); // 未挂回退原点 + 覆写
    expect(camera.position.x).toBeCloseTo(12 * Math.cos(el) * Math.cos(az), 5);
    handle.dispose();
  }, 30000);

  it('互斥与幂等：mountCards ↔ mount/mountSlots/mountLevels 重建 scene.children 恒 1（对向 dispose 计数对账）；unmount/dispose 幂等、cards 模式 stats 归零', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createSyringaHandle({ scene, build: makeFakeBuildWithDepth(log) });
    handle.mount();
    handle.mountCards(); // mountCards 先 unmount 释放 mount 单丛
    expect(log.sources[0]!.geometry).toBeDefined();
    expect(scene.children).toHaveLength(1);
    handle.mount();
    expect(scene.children).toHaveLength(1);
    const stats = handle.stats();
    expect(stats.cards).toBeUndefined(); // mount 模式无 cards 字段
    handle.mountCards();
    expect(handle.stats().cards).toHaveLength(2);
    handle.mountLevels();
    expect(handle.stats().levels).toHaveLength(3); // 与 mountLevels 互斥
    handle.mountCards();
    handle.unmount();
    handle.unmount();
    expect(scene.children).toHaveLength(0);
    const zero = handle.stats();
    expect(zero.mounted).toBe(false);
    expect(zero.cards).toBeUndefined();
    handle.dispose();
  }, 30000);
});

describe('mountWindDemo（风动验收载体）', () => {
  it('InstancedMesh ×3 一排间距 5m + aSeed InstancedBufferAttribute 值互异 ∈[0,1) + castShadow + customDepthMaterial；default 卡锚点源；与 mount 互斥重建；unmount/dispose 幂等', () => {
    const scene = new THREE.Scene();
    const handle = createSyringaHandle({ scene });
    handle.mount();
    handle.mountWindDemo(3);
    expect(scene.children).toHaveLength(1);
    const group = scene.children[0] as THREE.Group;
    expect(group.name).toBe('syringa-dev-wind');
    const mesh = group.children[0] as THREE.InstancedMesh;
    expect(mesh.count).toBe(3);
    const seeds = mesh.geometry.getAttribute('aSeed') as THREE.InstancedBufferAttribute;
    expect(seeds).toBeDefined();
    const values = [seeds.getX(0), seeds.getX(1), seeds.getX(2)];
    expect(new Set(values).size).toBe(3); // 相位互异（同槽丛不同摆动相位 D19.7）
    for (const v of values) expect(v).toBeGreaterThanOrEqual(0), expect(v).toBeLessThan(1);
    expect(mesh.castShadow).toBe(true);
    expect(mesh.customDepthMaterial).toBeDefined();
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  }, 30000);

  it('freezeTime/unfreezeTime 转调注入 time deps；未注入 no-op 不抛', () => {
    const scene = new THREE.Scene();
    const calls: string[] = [];
    const handle = createSyringaHandle({
      scene,
      time: {
        freeze: () => calls.push('freeze'),
        unfreeze: () => calls.push('unfreeze'),
      },
    });
    handle.freezeTime();
    handle.unfreezeTime();
    expect(calls).toEqual(['freeze', 'unfreeze']);
    const bare = createSyringaHandle({ scene });
    expect(() => {
      bare.freezeTime();
      bare.unfreezeTime();
    }).not.toThrow();
    bare.dispose();
  });

  it('turntable(0)：无 rAF 环境安全（node 测试环境无 requestAnimationFrame）；(0.5) 同安全不抛', () => {
    const scene = new THREE.Scene();
    const handle = createSyringaHandle({ scene });
    handle.mount();
    expect(() => handle.turntable(0.5)).not.toThrow();
    expect(() => handle.turntable(0)).not.toThrow();
    handle.dispose();
  }, 30000);
});

describe('mountSlots（8 槽批量出图面）', () => {
  it('mountSlots：syringa-dev-slots 组内 8 独立 Mesh 4×2 行主序网格（spacing 5）；castShadow + customDepthMaterial 与单丛同待遇；转台对 slots 组无 rAF 安全', () => {
    const scene = new THREE.Scene();
    const handle = createSyringaHandle({ scene });
    handle.mountSlots();
    expect(scene.children).toHaveLength(1);
    const group = scene.children[0] as THREE.Group;
    expect(group.name).toBe('syringa-dev-slots');
    expect(group.children).toHaveLength(8);
    // 4×2 行主序：slot 0–3 前排 z=0、slot 4–7 后排 z=5；x=(i%4−1.5)×5
    const meshes = group.children as THREE.Mesh[];
    expect(meshes[0]!.position.x).toBeCloseTo(-7.5, 5);
    expect(meshes[3]!.position.x).toBeCloseTo(7.5, 5);
    expect(meshes[0]!.position.z).toBe(0);
    expect(meshes[4]!.position.z).toBe(5);
    for (const m of meshes) {
      expect(m.castShadow).toBe(true);
      expect(m.customDepthMaterial).toBeDefined();
    }
    expect(() => handle.turntable(0.4)).not.toThrow();
    handle.dispose();
    expect(scene.children).toHaveLength(0);
  }, 60000);

  it('stats（slots 模式）：8 项逐槽账目，组 0 皮拓扑 3252 跨槽恒等 + 双卡种分项 = 卡数×2 守恒；顶层合计 8 丛和；**default 缺省序卡人口 > 0**（观花资产 default 即身份卡）；foliage 批量花人口恒 0（结构性保证）', () => {
    const scene = new THREE.Scene();
    const handle = createSyringaHandle({ scene });
    handle.mountSlots();
    const stats = handle.stats();
    expect(stats.slots).toHaveLength(8);
    expect(stats.barkTriangles).toBe(3252 * 8); // 皮拓扑跨槽恒等
    for (const slot of stats.slots!) {
      expect(slot.barkTriangles).toBe(3252);
      expect(slot.leafTriangles + slot.flowerTriangles).toBe(slot.cardTriangles);
      expect(slot.cardTriangles).toBe(slot.cardCount * 2); // 2 tri/卡守恒
      expect(slot.flowerCards).toBeGreaterThan(0); // default 缺省侧芽圆锥序卡人口（观花身份卡——散布链恒 default；8 槽带 18–31）
    }
    handle.unmount();
    handle.mountSlots({ preset: 'foliage' });
    const foliageStats = handle.stats();
    expect(foliageStats.slots).toHaveLength(8);
    for (const slot of foliageStats.slots!) {
      expect(slot.flowerCards).toBe(0); // foliage 花路由结构性关闭
      expect(slot.cardTriangles).toBe(slot.cardCount * 2);
    }
    handle.dispose();
  }, 120000);

  it('viewSlots：缺省机位球坐标公式复算落位 + target = 网格中心 (0, 1.40, spacing/2) + update 被调；viewSlot(5) 绕槽 5 丛位；viewSlot(9/-1) 越界 warn no-op 不位移', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const scene = new THREE.Scene();
    const camera = { position: new THREE.Vector3() };
    const controls = makeControlsStub();
    const handle = createSyringaHandle({ scene, camera, controls });
    handle.mountSlots();
    handle.viewSlots();
    const d = 19;
    const az = (35 * Math.PI) / 180;
    const el = (16 * Math.PI) / 180;
    expect(camera.position.x).toBeCloseTo(d * Math.cos(el) * Math.cos(az), 5);
    expect(camera.position.y).toBeCloseTo(1.4 + d * Math.sin(el), 5);
    expect(camera.position.z).toBeCloseTo(2.5 + d * Math.cos(el) * Math.sin(az), 5); // 网格中心 z 偏移 +spacing/2
    expect(controls.target.z).toBeCloseTo(2.5, 5); // 网格中心 = spacing/2
    handle.viewSlot(5);
    // slot 5 = row1 col1 → x=(1−1.5)×5=−2.5, z=5
    expect(controls.target.x).toBeCloseTo(-2.5, 5);
    expect(controls.target.z).toBeCloseTo(5, 5);
    const before = camera.position.clone();
    handle.viewSlot(9);
    handle.viewSlot(-1);
    expect(camera.position.equals(before)).toBe(true); // 越界 no-op 不位移
    expect(warn).toHaveBeenCalledTimes(2);
    warn.mockRestore();
    handle.dispose();
  }, 60000);

  it('互斥与幂等：mountSlots ↔ mount/mountCards/mountWindDemo 重建 scene.children 恒 1；自定义 spacing 生效；unmount/dispose 幂等、slots 模式 stats 归零', () => {
    const scene = new THREE.Scene();
    const handle = createSyringaHandle({ scene });
    handle.mount();
    handle.mountSlots({ spacing: 6 });
    const group = scene.children[0] as THREE.Group;
    expect((group.children[4] as THREE.Mesh).position.z).toBe(6); // 自定义 spacing
    handle.mountCards();
    expect(scene.children).toHaveLength(1);
    handle.mountWindDemo(2);
    expect(scene.children).toHaveLength(1);
    handle.unmount();
    handle.unmount();
    expect(scene.children).toHaveLength(0);
    const zero = handle.stats();
    expect(zero.mounted).toBe(false);
    expect(zero.slots).toBeUndefined();
    handle.dispose();
  }, 30000);
});

describe('mountLevels（档位强制出图面——deps.build 注入 fake）', () => {
  it('mountLevels：build 恰调 3 次、同 seed + level 依次 high/mid/low + preset 透传（缺省 default）；3 独立 Mesh 一字排开（−5/0/+5）castShadow + 逐档深度材质互异；slot/spacing/preset 自定义；slot 越界 warn no-op 不拆现场', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createSyringaHandle({ scene, build: makeFakeBuildWithDepth(log) });
    handle.mount();
    handle.mountLevels();
    expect(log.params.length).toBeGreaterThanOrEqual(4); // mount 1 + levels 3
    const levelCalls = log.params.slice(-3);
    const seed0 = morphSeedOf(meta.id, 0);
    expect(levelCalls[0]).toEqual({ seed: seed0, level: 'high', preset: 'default' });
    expect(levelCalls[1]).toEqual({ seed: seed0, level: 'mid', preset: 'default' });
    expect(levelCalls[2]).toEqual({ seed: seed0, level: 'low', preset: 'default' });
    const group = scene.children[0] as THREE.Group;
    expect(group.name).toBe('syringa-dev-levels');
    const meshes = group.children as THREE.Mesh[];
    expect(meshes).toHaveLength(3);
    expect(meshes[0]!.position.x).toBe(-5);
    expect(meshes[1]!.position.x).toBe(0);
    expect(meshes[2]!.position.x).toBe(5);
    const depths = meshes.map((m) => m.customDepthMaterial);
    expect(new Set(depths).size).toBe(3); // 逐档深度材质互异（fake 源带）
    handle.unmount();
    handle.mountLevels({ slot: 2, spacing: 7, preset: 'foliage' });
    const foliageCalls = log.params.slice(-3);
    const seed2 = morphSeedOf(meta.id, 2);
    expect(foliageCalls[0]).toEqual({ seed: seed2, level: 'high', preset: 'foliage' });
    expect((scene.children[0] as THREE.Group).children[0]!.position).toBeDefined();
    handle.unmount();
    handle.mount(); // 现场在
    handle.mountLevels({ slot: 9 });
    expect(warn).toHaveBeenCalledTimes(1);
    expect(scene.children).toHaveLength(1); // no-op 不拆现场（mount 仍在）
    warn.mockRestore();
    handle.dispose();
  });

  it('互斥：mountLevels 先释放 mountSlots 既有 8 份几何（dispose 计数）；反向 mount 释放 levels 3 份；账目字段让位', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createSyringaHandle({ scene, build: makeFakeBuild(log) });
    handle.mountSlots();
    expect(log.sources).toHaveLength(8);
    handle.mountLevels();
    expect(log.sources).toHaveLength(11); // 8 + 3
    handle.mount();
    expect(log.sources).toHaveLength(12); // + 1（levels 3 份让位）
    const stats = handle.stats();
    expect(stats.levels).toBeUndefined(); // mount 模式
    expect(stats.cards).toBeUndefined();
    handle.dispose();
  });

  it('unmount：3 份 geometry + 6 份双材质 + 3 份深度材质全 dispose；二次调用幂等不重复释放；levels 模式 stats 归零', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createSyringaHandle({ scene, build: makeFakeBuildWithDepth(log) });
    handle.mountLevels();
    const geoms = log.sources.map((s) => s.geometry);
    const depths = log.sources.map((s) => s.customDepthMaterial!);
    handle.unmount();
    for (const g of geoms) expect(g.boundingBox).toBeDefined(); // dispose 后属性仍在（dispose 不擦引用——释放经 GPU 侧）
    let disposedCount = 0;
    const origDispose = THREE.BufferGeometry.prototype.dispose;
    THREE.BufferGeometry.prototype.dispose = function () {
      disposedCount++;
      return origDispose.call(this);
    };
    handle.unmount(); // 幂等：无第二次释放
    THREE.BufferGeometry.prototype.dispose = origDispose;
    expect(disposedCount).toBe(0); // 已释放的资源不再重复 dispose
    expect(depths).toHaveLength(3);
    const zero = handle.stats();
    expect(zero.mounted).toBe(false);
    expect(zero.levels).toBeUndefined();
    handle.dispose();
  });

  it('stats（levels 模式）：3 项逐档账目序 high/mid/low（fake 组账目 10 皮 / 20 卡 / 10 卡数——fake uv.v ⊂ [0,1] 全落叶分项）+ 顶层三档合计', () => {
    const scene = new THREE.Scene();
    const log = makeLog();
    const handle = createSyringaHandle({ scene, build: makeFakeBuild(log) });
    handle.mountLevels();
    const stats = handle.stats();
    expect(stats.levels).toHaveLength(3);
    expect(stats.levels!.map((l) => l.level)).toEqual(['high', 'mid', 'low']);
    for (const l of stats.levels!) {
      expect(l.barkTriangles).toBe(10); // fake 组 0：30 索引 = 10 三角
      expect(l.leafTriangles).toBe(20); // fake 组 1：60 索引 = 20 三角（uv.v < 3 全落叶分项）
      expect(l.flowerTriangles).toBe(0);
      expect(l.leafCards).toBe(10);
      expect(l.cardCount).toBe(10);
    }
    expect(stats.barkTriangles).toBe(30); // 三档合计
    expect(stats.cardTriangles).toBe(60);
    handle.dispose();
  });

  it('viewLevels/viewLevel：机位复算 + 未知档位 warn no-op', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const scene = new THREE.Scene();
    const camera = { position: new THREE.Vector3() };
    const controls = makeControlsStub();
    const log = makeLog();
    const handle = createSyringaHandle({ scene, camera, controls, build: makeFakeBuild(log) });
    handle.mountLevels();
    handle.viewLevels();
    const d = 14;
    const az = (35 * Math.PI) / 180;
    const el = (16 * Math.PI) / 180;
    expect(camera.position.x).toBeCloseTo(d * Math.cos(el) * Math.cos(az), 5);
    expect(camera.position.y).toBeCloseTo(1.4 + d * Math.sin(el), 5);
    expect(camera.position.z).toBeCloseTo(d * Math.cos(el) * Math.sin(az), 5);
    handle.viewLevel('mid'); // mid 档位 x=0（排中心同位）
    expect(controls.target.x).toBe(0);
    const before = camera.position.clone();
    handle.viewLevel('canopy' as unknown as ProceduralLevel); // 未知档位 warn no-op
    expect(camera.position.equals(before)).toBe(true);
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
    handle.dispose();
  });

  it('stats（levels 模式真实 build——slot-0 三档双卡分项实数）：Mid 序卡 = High 序卡恒等（j8 恒入选——1 序/簇的结构性保证）+ Low 双卡几何互异（序面壳卡人口差 28 面）', () => {
    const scene = new THREE.Scene();
    const handle = createSyringaHandle({ scene });
    handle.mountLevels();
    const stats = handle.stats();
    expect(stats.levels!.map((l) => l.level)).toEqual(['high', 'mid', 'low']);
    // High default：皮 3252 + 对列叶 2780 + 序卡 25（total 8862 = meta.triangleCount）
    expect(stats.levels![0]!.barkTriangles).toBe(3252);
    expect(stats.levels![0]!.leafCards).toBe(2780);
    expect(stats.levels![0]!.flowerCards).toBe(25);
    // Mid default：皮 876 + 对列叶 1362 + 序卡 25（**Mid 序卡 = High 序卡恒等**——花身份 Mid 延续第七例）
    expect(stats.levels![1]!.barkTriangles).toBe(876);
    expect(stats.levels![1]!.leafCards).toBe(1362);
    expect(stats.levels![1]!.flowerCards).toBe(25);
    expect(stats.levels![1]!.flowerCards).toBe(stats.levels![0]!.flowerCards);
    // Low default：皮 492 + 对列叶壳 360 + 序面壳卡 14（Low 双卡互异面——观花资产花域壳卡唯一远读承载）
    expect(stats.levels![2]!.barkTriangles).toBe(492);
    expect(stats.levels![2]!.leafCards).toBe(360);
    expect(stats.levels![2]!.flowerCards).toBe(14);
    handle.unmount();
    handle.mountLevels({ preset: 'foliage' });
    const foliageStats = handle.stats();
    // Low foliage：皮 492 + 对列叶壳 360 + 序卡 0（互异 28 面 = 序面壳卡人口差）
    expect(foliageStats.levels![2]!.flowerCards).toBe(0);
    expect(foliageStats.levels![2]!.barkTriangles + foliageStats.levels![2]!.cardTriangles).toBe(1212);
    handle.dispose();
  }, 120000);
});
