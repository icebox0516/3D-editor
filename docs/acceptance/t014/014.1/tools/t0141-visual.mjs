// T014.1 冬青卫矛 3c 像素量化交付批（M8 灌木档基线帧 + 量化输入 + 四卡/slots/levels
// 出图面 + 近距叶卡帧 + canopy 远景帧 + console 全程收集含转台段 + 对照组帧〔013.7
// 起纪律——已验收资产 osmanthus 同工具各自自家档 M25 判读参照〕）。工具沿 013.8
// t0138-visual.mjs 同构派生（__osmanthus→__euonymus；**M8 灌木族级口径候选**：
// 缺省 8m/35°/8°——1.1m 主体 @8m ≈ tree M25 体量视角比〔8/1.127 ≈ 7.1 vs 25/5.03 ≈
// 5.0——灌木近消费位微上调距比〕+ 视心 **0.55** 丛心中点〔clumpCenterHeight 0.48 ×
// 实测丛高 1.127 ≈ 0.54 上取整——全冠贴地密生无清干段，乔木「×0.67」式不适用记档〕；
// 随冠幅取距机位：viewCards 缺省 8m = 四卡跨 ≈7.1m 留边档〔3×2 + 冠幅 1.13——
// **M8 档复用：四卡对照帧与基线帧同距比**；任务书帧名 cards-4m 按实测定档记档为
// cards-8m（4m 距 50° fov 横向仅覆 ≈3.7m 装不下 7.1m 排宽——越带报回不自行调带
// 同款纪律）〕/ viewSlots 12m〔4×2×3m 网格——宽 ≈10.86m〕/ viewLevels 9m〔三丛跨
// ≈7.86m〕/ near-2m 近距叶卡 SDF 读向帧〔灌木近消费位——中篱/绿篱球近观〕。
// canopy 远景帧 = **产品路径**（__tree3aPerf.place 经真实命令管线 → 实例化池 → LOD
// Runtime 选档——Stage 直挂组不经 LOD 链，canopy 帧必须走池）@80m：m ≈ 80×tan25°/
// 0.974 ≈ 38.3 ⊂ (16, 60] canopy 带深处（距 midToCanopy 过渡带 2.4×——012.3 教训：
// 机位按包围球体量校验，1.1m 体量极小勿 cull）+ distribution 探针佐证（instances
// canopy 桶 = 1）。
// 本批 = 3c 交付面（Step 4 主代理判读的量化输入）。启动 = dev server localhost:5173
// + day 预设固定灯光（启动缺省）+ freezeTime 冻结风相位。
// 金丝雀：每批入口回读页面 canvas 清单 + 主视口 canvas 客户区尺寸（canvas ≈ 主视口
//         才可信——错绑小地图即弃用；截图为整页 CDP 帧非 canvas 直读，canary 记档
//         进返回值供 README 落档）。
// 机位集：empty.png（空场——差分基线，同机位纪律：先 mount→view 定 M8→unmount 再拍）
//         / baseline.png（default 常绿深绿圆丛 M8 冻结——D30 统一基线帧）
//         / baseline-clipped.png（修剪几何球相同参数）/ cards-8m.png（四卡并排
//         viewCards 缺省 8m——default/clipped/aurea/albo 同框，含两材质级变体卡）
//         / slots.png（8 槽 4×2 viewSlots 缺省 12m）/ levels.png（三档 viewLevels
//         缺省 9m）/ near-2m.png（近距叶卡/SDF 读向——view 2m 侧视）/ canopy-empty.png
//         + canopy-far.png（产品路径 80m 远景 canopy 代理 + distribution 探针）
//         + 转台遍历段（console 零错误零警告口径——四段：加载/四卡/转台/卸载）
//         + 对照组两帧（control-osmanthus-*——__osmanthus 同工具各自自家档 M25：
//         mount+view M25 基线 / mountCards+viewCards 缺省 12m 双卡横照）。
// 量化：node coverage-euonymus.mjs <empty.png> <mounted.png> <label>
//         （差分掩膜 d≥10 + 绿支 g>r+8 && g>b+8〔013.8 default 模式绿支判据逐字〕
//         + 蓝支护栏 bl−r>20 剔除——default/clipped 绿覆盖主读数 + 绿支均值 RGB/g−r/
//         luma 信息位；canopy 远帧同法。产 JSON——量化值 = Step 4 主代理判读输入，
//         越带报回不自行调带）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);

  await evalJs(`
    (function () {
      window.__t0141log = [];
      const push = (kind) => (...args) => window.__t0141log.push(kind + ':' + args.map(String).join(' '));
      window.__t0141origError = console.error; window.__t0141origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  const log = {};
  const OUT = 'docs/acceptance/t014/014.1';

  // ── 金丝雀：window.__euonymus 就位 + 页面 canvas 清单（主视口 canvas 客户区 ≈ 大视口
  //    才可信；小地图 canvas 记档排除）──
  for (let i = 0; i < 24 && (await evalJs('typeof window.__euonymus')) !== 'object'; i++) await sleep(500);
  log.canary = await evalJs(`(function () {
    const canvases = [...document.querySelectorAll('canvas')].map((c) => ({
      w: c.clientWidth, h: c.clientHeight, attrW: c.width, attrH: c.height,
    }));
    const main = canvases.slice().sort((a, b) => b.w * b.h - a.w * a.h)[0] || null;
    return { euonymusReady: !!window.__euonymus, canvasCount: canvases.length, canvases, main };
  })()`);

  // ── 机位先定再拍空场（差分基线——覆盖量化分母掩膜输入；机位必须与挂丛帧逐位相同：
  //    先 mount→view 定 M8 → unmount → 拍空场，杜绝相机位移污染差分〔013.1 3c 修正
  //    口径承接〕）──
  await evalJs('window.__euonymus.mount()');
  await evalJs('window.__euonymus.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })');
  await evalJs('window.__euonymus.unmount()');
  await sleep(1200);
  await screenshot(`${OUT}/empty.png`);

  // ── default 常绿深绿圆丛 M8 基线（D30 统一基线帧：M8 + day 固定灯光 + freezeTime）──
  await evalJs('window.__euonymus.mount()'); // 缺省 default 卡（长季主视觉——常绿身份卡）
  await evalJs('window.__euonymus.freezeTime()');
  await evalJs('window.__euonymus.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline.png`);
  log.defaultStats = await evalJs('window.__euonymus.stats()');
  await evalJs('window.__euonymus.unmount()');

  // ── clipped 修剪几何球相同参数基线（双包络对照面——绿覆盖量化主对账帧）──
  await evalJs('window.__euonymus.mount({ preset: "clipped" })');
  await evalJs('window.__euonymus.freezeTime()');
  await evalJs('window.__euonymus.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline-clipped.png`);
  log.clippedStats = await evalJs('window.__euonymus.stats()');
  await evalJs('window.__euonymus.unmount()');

  // ── 四卡并排（Step 4 四卡验收载体预验：同 seed 同骨架 rng 53902，只差包络人口与
  //    材质——default 自然圆丛 / clipped 修剪几何球 / aurea 金边 / albo 银边同框）──
  await evalJs('window.__euonymus.mountCards()');
  await evalJs('window.__euonymus.freezeTime()');
  await evalJs('window.__euonymus.viewCards()');
  await sleep(1500);
  await screenshot(`${OUT}/cards-8m.png`);
  log.cardsStats = await evalJs('window.__euonymus.stats()');
  await evalJs('window.__euonymus.unmount()');

  // ── 8 槽全景（mountSlots 缺省 default + viewSlots 12m）──
  await evalJs('window.__euonymus.mountSlots()');
  await evalJs('window.__euonymus.freezeTime()');
  await evalJs('window.__euonymus.viewSlots()');
  await sleep(1500);
  await screenshot(`${OUT}/slots.png`);
  log.slotsStats = await evalJs('window.__euonymus.stats()');
  await evalJs('window.__euonymus.unmount()');

  // ── LOD 三档档间取证（mountLevels 缺省 slot-0/default + viewLevels 9m
  //    ——high 左 / mid 中 / low 右一字排开，档间色/形连续判读的取证面）──
  await evalJs('window.__euonymus.mountLevels()');
  await evalJs('window.__euonymus.freezeTime()');
  await evalJs('window.__euonymus.viewLevels()');
  await sleep(1500);
  await screenshot(`${OUT}/levels.png`);
  log.levelsStats = await evalJs('window.__euonymus.stats()');
  await evalJs('window.__euonymus.unmount()');

  // ── 近距叶卡/SDF 读向帧（灌木近消费位——中篱/绿篱球近观；对生叶对列 + 缘带变体
  //    读向：2m 侧视）──
  await evalJs('window.__euonymus.mount()');
  await evalJs('window.__euonymus.freezeTime()');
  await evalJs('window.__euonymus.view({ distance: 2, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-2m.png`);
  await evalJs('window.__euonymus.unmount()');

  // ── canopy 远景帧（产品路径：place 经命令管线 → 实例化池 → LOD Runtime 选 canopy；
  //    Stage 直挂组不经 LOD 链——012.3 教训：机位按包围球体量校验，1.1m 体量极小勿
  //    cull。@80m：m ≈ 80×tan25°/0.974 ≈ 38.3 ⊂ (16,60] 带深处 + distribution 探针
  //    佐证〔canopy 桶 instances = 1〕。同机位纪律：先定机位拍空场再 place）──
  await evalJs('window.__tree3aPerf.view({ distance: 80, azimuthDeg: 35, elevationDeg: 3 })');
  await sleep(1200);
  await screenshot(`${OUT}/canopy-empty.png`);
  const placed = await evalJs('window.__tree3aPerf.place({ assetId: "asset_shrub_euonymus", count: 1 })');
  await evalJs('window.__tree3aPerf.freezeTime(1.5)'); // 确定性风相位（seekTo+freeze——T024.5）
  await sleep(1500);
  await screenshot(`${OUT}/canopy-far.png`);
  log.canopyPlaced = placed;
  log.canopyDistribution = await evalJs('window.__tree3aPerf.distribution()');
  log.canopyStats = await evalJs('window.__tree3aPerf.stats()');
  await evalJs('window.__tree3aPerf.clear()');

  // ── 转台遍历段（console 全程口径四段：加载/四卡/转台/卸载——挂载 + 转台 + 四卡/槽/档重挂收集）──
  await evalJs('window.__euonymus.mount()');
  await evalJs('window.__euonymus.turntable(0.3)');
  await sleep(3000);
  await evalJs('window.__euonymus.turntable(0)');
  await evalJs('window.__euonymus.mount({ preset: "clipped" })');
  await evalJs('window.__euonymus.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__euonymus.turntable(0)');
  await evalJs('window.__euonymus.mountCards()');
  await evalJs('window.__euonymus.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__euonymus.turntable(0)');
  await evalJs('window.__euonymus.mountSlots()');
  await evalJs('window.__euonymus.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__euonymus.turntable(0)');
  await evalJs('window.__euonymus.mountLevels()');
  await evalJs('window.__euonymus.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__euonymus.turntable(0)');
  await evalJs('window.__euonymus.dispose()');

  // ── 对照组（013.7 起纪律——已验收资产 osmanthus 同工具各自自家档 M25：判读协议
  //    像素锚参照）：M25 default 基线 + 双卡横照（对照资产自家 viewCards 缺省 12m 档）──
  for (let i = 0; i < 24 && (await evalJs('typeof window.__osmanthus')) !== 'object'; i++) await sleep(500);
  await evalJs('window.__osmanthus.mount()');
  await evalJs('window.__osmanthus.freezeTime()');
  await evalJs('window.__osmanthus.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/control-osmanthus-baseline-M25.png`);
  await evalJs('window.__osmanthus.unmount()');
  await evalJs('window.__osmanthus.mountCards()');
  await evalJs('window.__osmanthus.freezeTime()');
  await evalJs('window.__osmanthus.viewCards()');
  await sleep(1500);
  await screenshot(`${OUT}/control-osmanthus-cards-12m.png`);
  await evalJs('window.__osmanthus.unmount()');

  log.console = await evalJs('(function(){ console.error = window.__t0141origError; console.warn = window.__t0141origWarn; return window.__t0141log })()');
  return log;
};
