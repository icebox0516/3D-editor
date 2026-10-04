// T013.8 桂花 3c 像素量化交付批（M25 双卡基线帧 + 量化输入 + slots/levels 出图面 +
// console 全程收集含转台段 + **判读协议前置对照组帧**〔013.7 新增纪律——已验收资产
// lagerstroemia 同机位同参数对照组，供 Step 4 同批判读〕）。工具沿 013.7 t0137-visual.mjs
// 同构派生（__lagerstroemia→__osmanthus；视心 3.4 = 族内「视心 ≈ 树高锚 × 0.67」惯例档
// 〔桂花 5.0 × 0.67 ≈ 3.35 → 3.4 上取整——slot-0 实测树高 5.0275/5.0275 **双卡同骨架
// 同高恒等**、冠卡域 2.053–5.027 双卡同域〕；**随冠幅取距机位**：viewCards 缺省 12m =
// 两卡跨 ≈11.1m 留边档〔slot-0 冠幅 5.1003 双卡同值 + 6m 间距——lagerstroemia 10/9
// 同式；**文件名 cards-12m = 013.7 cards-10m 的随冠幅取距版**〕/ viewSlots 30m〔4×2×7m
// 网格——宽 ≈26.75m〕/ viewLevels 22m〔三树跨 ≈19.75m〕——桂花 ≈5.0m 级观花小乔木中高
// 体量端随冠幅取距）。本批 = 3c 交付面（Step 4 主代理判读的量化输入）：空场差分帧
// （覆盖量化输入）+ 双卡各自 M25 基线（default 常绿深绿满冠〔常绿身份卡〕/ blossom 秋季
// 花叶同放混布——花叶同放双卡 cerasifera 型第五例 + **香花视觉代理主读向：满冠腋生白-
// 淡黄点簇层 on 深绿冠**）+ 双卡并排取证 + 8 槽全景 + LOD 三档档间取证 + 转台 console
// 检视 + lagerstroemia 对照组两帧。启动 = dev server localhost:5173 + day 预设固定灯光
// （启动缺省）+ freezeTime 冻结风相位。
// 金丝雀：每批入口回读页面 canvas 清单 + 主视口 canvas 客户区尺寸（canvas ≈ 主视口
//         才可信——错绑小地图即弃用；截图为整页 CDP 帧非 canvas 直读，canary 记档
//         进返回值供 README 落档）。
// 机位集：empty.png（空场——差分基线，同机位纪律：先 mount→view 定 M25→unmount 再拍）
//         / baseline.png（default 常绿深绿满冠 M25 冻结——D30 统一基线帧）
//         / baseline-blossom.png（秋季花叶同放相同参数）/ cards-12m.png（双卡并排
//         viewCards 缺省 12m——两卡横向总跨 ≈11.1m 的留边档；013.7 cards-10m 的随冠幅
//         取距版）/ slots.png（8 槽 4×2 viewSlots 缺省 30m）/ levels.png（三档
//         viewLevels 缺省 22m）+ 转台遍历段（console 零错误零警告口径——四段：
//         加载/双卡/转台/卸载）+ 对照组两帧（control-lagerstroemia-*——__lagerstroemia
//         同工具同参数：mountCards+viewCards 缺省 10m〔对照资产自家档〕/ near-flower
//         4m 侧视 el10）。
// 量化：node crownband-osmanthus.mjs <empty> <mounted> <default|blossom>
//         （blossom = **淡黄系双轴亮支口径**〔r≥g≥b × r−g 带判据 × 亮支——绿冠深绿基底
//         上黄白-淡黄点层的防误剔轴设计，013.4 双轴纪律 + 013.5 成对纪律合流〕花覆盖
//         ——OSMANTHUS_M25_FLOWER_COVERAGE_BAND [0.30,0.55] 起步带主对账〔实测越带
//         报回不自行调带——带与口径成对标定纪律〕；default = 绿覆盖信息读数
//         ——lagerstroemia default 94.0 同口径）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);

  await evalJs(`
    (function () {
      window.__t0138log = [];
      const push = (kind) => (...args) => window.__t0138log.push(kind + ':' + args.map(String).join(' '));
      window.__t0138origError = console.error; window.__t0138origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  const log = {};
  const OUT = 'docs/acceptance/t013/013.8';

  // ── 金丝雀：window.__osmanthus 就位 + 页面 canvas 清单（主视口 canvas 客户区 ≈ 大视口
  //    才可信；小地图 canvas 记档排除）──
  for (let i = 0; i < 24 && (await evalJs('typeof window.__osmanthus')) !== 'object'; i++) await sleep(500);
  log.canary = await evalJs(`(function () {
    const canvases = [...document.querySelectorAll('canvas')].map((c) => ({
      w: c.clientWidth, h: c.clientHeight, attrW: c.width, attrH: c.height,
    }));
    const main = canvases.slice().sort((a, b) => b.w * b.h - a.w * b.h)[0] || null;
    return { osmanthusReady: !!window.__osmanthus, canvasCount: canvases.length, canvases, main };
  })()`);

  // ── 机位先定再拍空场（差分基线——覆盖量化分母掩膜输入；**机位必须与挂树帧逐位
  //    相同**：先 mount→view 定 M25 → unmount → 拍空场，杜绝相机位移污染差分〔013.1
  //    3c 修正口径承接〕）──
  await evalJs('window.__osmanthus.mount()');
  await evalJs('window.__osmanthus.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await evalJs('window.__osmanthus.unmount()');
  await sleep(1200);
  await screenshot(`${OUT}/empty.png`);

  // ── default 常绿深绿满冠 M25 基线（D30 统一基线帧：M25 + day 固定灯光 + freezeTime）──
  await evalJs('window.__osmanthus.mount()'); // 缺省 default 卡（长季主视觉——常绿身份卡）
  await evalJs('window.__osmanthus.freezeTime()');
  await evalJs('window.__osmanthus.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline.png`);
  log.defaultStats = await evalJs('window.__osmanthus.stats()');
  await evalJs('window.__osmanthus.unmount()');

  // ── blossom 秋季花叶同放相同参数基线（双卡对照面——花覆盖量化主对账帧）──
  await evalJs('window.__osmanthus.mount({ preset: "blossom" })');
  await evalJs('window.__osmanthus.freezeTime()');
  await evalJs('window.__osmanthus.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline-blossom.png`);
  log.blossomStats = await evalJs('window.__osmanthus.stats()');
  await evalJs('window.__osmanthus.unmount()');

  // ── 双卡并排（Step 4 双卡验收载体预验：同 seed 同骨架 rng 66966、只差卡人口与材质）──
  await evalJs('window.__osmanthus.mountCards()');
  await evalJs('window.__osmanthus.freezeTime()');
  await evalJs('window.__osmanthus.viewCards()');
  await sleep(1500);
  await screenshot(`${OUT}/cards-12m.png`);
  log.cardsStats = await evalJs('window.__osmanthus.stats()');
  await evalJs('window.__osmanthus.unmount()');

  // ── 8 槽全景（mountSlots 缺省 default 常绿满冠主视觉 + viewSlots 30m）──
  await evalJs('window.__osmanthus.mountSlots()');
  await evalJs('window.__osmanthus.freezeTime()');
  await evalJs('window.__osmanthus.viewSlots()');
  await sleep(1500);
  await screenshot(`${OUT}/slots.png`);
  log.slotsStats = await evalJs('window.__osmanthus.stats()');
  await evalJs('window.__osmanthus.unmount()');

  // ── LOD 三档档间取证（mountLevels 缺省 slot-0/default + viewLevels 22m
  //    ——high 左 / mid 中 / low 右一字排开，档间色/形连续判读的取证面）──
  await evalJs('window.__osmanthus.mountLevels()');
  await evalJs('window.__osmanthus.freezeTime()');
  await evalJs('window.__osmanthus.viewLevels()');
  await sleep(1500);
  await screenshot(`${OUT}/levels.png`);
  log.levelsStats = await evalJs('window.__osmanthus.stats()');
  await evalJs('window.__osmanthus.unmount()');

  // ── 转台遍历段（console 全程口径四段：加载/双卡/转台/卸载——挂载 + 转台 + 双卡/槽/档重挂收集）──
  await evalJs('window.__osmanthus.mount()');
  await evalJs('window.__osmanthus.turntable(0.3)');
  await sleep(3000);
  await evalJs('window.__osmanthus.turntable(0)');
  await evalJs('window.__osmanthus.mount({ preset: "blossom" })');
  await evalJs('window.__osmanthus.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__osmanthus.turntable(0)');
  await evalJs('window.__osmanthus.mountCards()');
  await evalJs('window.__osmanthus.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__osmanthus.turntable(0)');
  await evalJs('window.__osmanthus.mountSlots()');
  await evalJs('window.__osmanthus.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__osmanthus.turntable(0)');
  await evalJs('window.__osmanthus.mountLevels()');
  await evalJs('window.__osmanthus.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__osmanthus.turntable(0)');
  await evalJs('window.__osmanthus.dispose()');

  // ── 判读协议前置对照组（013.7 新增纪律——已验收资产 lagerstroemia 同工具同批判读）：
  //    双卡横照（对照资产自家 viewCards 缺省 10m 档）+ 花近帧 4m 侧视 el10（与
  //    near-flower-4m 同参数——Step 4 判读协议横照锚）──
  for (let i = 0; i < 24 && (await evalJs('typeof window.__lagerstroemia')) !== 'object'; i++) await sleep(500);
  await evalJs('window.__lagerstroemia.mountCards()');
  await evalJs('window.__lagerstroemia.freezeTime()');
  await evalJs('window.__lagerstroemia.viewCards()');
  await sleep(1500);
  await screenshot(`${OUT}/control-lagerstroemia-cards-10m.png`);
  await evalJs('window.__lagerstroemia.unmount()');
  await evalJs('window.__lagerstroemia.mount({ preset: "blossom" })');
  await evalJs('window.__lagerstroemia.freezeTime()');
  await evalJs('window.__lagerstroemia.view({ distance: 4, azimuthDeg: 35, elevationDeg: 10 })');
  await sleep(1200);
  await screenshot(`${OUT}/control-lagerstroemia-near-flower-4m.png`);
  await evalJs('window.__lagerstroemia.unmount()');

  log.console = await evalJs('(function(){ console.error = window.__t0138origError; console.warn = window.__t0138origWarn; return window.__t0138log })()');
  return log;
};
