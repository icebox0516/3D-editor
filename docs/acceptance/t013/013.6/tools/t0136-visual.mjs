// T013.6 西府海棠 3c 像素量化交付批（M25 双卡基线帧 + 量化输入 + slots/levels 出图面 +
// console 全程收集含转台段）。工具沿 013.5 t0135-visual.mjs 同构派生（__spectabilis→
// __micromalus；视心 2.6 = slot-0 冠域 1.34–3.73 / 1.34–3.86 冠心 ≈2.53/2.60——3c 探针
// 实测定档，micromalusStage 模块头「树高参考」；**窄冠缩距机位**：viewCards 缺省 8m =
// 两卡跨 ≈6.9m 留边档〔persica 14/12.6 同式缩距〕/ viewSlots 20m〔4×2×5m 网格〕/
// viewLevels 15m〔三树跨 ≈13.5m〕——族内最矮端 3.8m 级小树随冠幅缩距）。本批 = 3c
// 交付面（Step 4 主代理判读的量化输入）：空场差分帧（覆盖量化输入）+ 双卡各自 M25
// 基线（default 绿叶满冠 / blossom 花叶同放——花叶同放双卡 cerasifera 型第三例）+
// 双卡并排取证 + 8 槽全景 + LOD 三档档间取证 + 转台 console 检视。启动 = dev server
// localhost:5173 + day 预设固定灯光（启动缺省）+ freezeTime 冻结风相位。
// 金丝雀：每批入口回读页面 canvas 清单 + 主视口 canvas 客户区尺寸（canvas ≈ 主视口
//         才可信——错绑小地图即弃用；截图为整页 CDP 帧非 canvas 直读，canary 记档
//         进返回值供 README 落档）。
// 机位集：empty.png（空场——差分基线，同机位纪律：先 mount→view 定 M25→unmount 再拍）
//         / baseline.png（default 长季绿叶满冠 M25 冻结——D30 统一基线帧）
//         / baseline-blossom.png（花季花叶同放相同参数）/ cards-8m.png（双卡并排
//         viewCards 缺省 8m——两卡横向总跨 ≈6.9m 的留边档）/ slots.png（8 槽 4×2
//         viewSlots 缺省 20m）/ levels.png（三档 viewLevels 缺省 15m）
//         + 转台遍历段（console 零错误零警告口径——四段：加载/双卡/转台/卸载）。
// 量化：node crownband-micromalus.mjs <empty> <mounted> <default|blossom>
//         （blossom = **复合花支口径**〔亮支 ∪ 蓝移支 ∪ 粉支 r−g≥15〕花覆盖——
//         MICROMALUS_M25_FLOWER_COVERAGE_BAND [0.70,0.90] 主对账〔Step 4 裁定重标终值；实测越带报回
//         不自行调带——带与口径成对标定纪律〕；default = 绿覆盖信息读数——spectabilis
//         96.0 先例同口径）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);

  await evalJs(`
    (function () {
      window.__t0136log = [];
      const push = (kind) => (...args) => window.__t0136log.push(kind + ':' + args.map(String).join(' '));
      window.__t0136origError = console.error; window.__t0136origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  const log = {};
  const OUT = 'docs/acceptance/t013/013.6';

  // ── 金丝雀：window.__micromalus 就位 + 页面 canvas 清单（主视口 canvas 客户区 ≈ 大视口
  //    才可信；小地图 canvas 记档排除）──
  for (let i = 0; i < 24 && !(await evalJs('typeof window.__micromalus')); i++) await sleep(500);
  log.canary = await evalJs(`(function () {
    const canvases = [...document.querySelectorAll('canvas')].map((c) => ({
      w: c.clientWidth, h: c.clientHeight, attrW: c.width, attrH: c.height,
    }));
    const main = canvases.slice().sort((a, b) => b.w * b.h - a.w * a.h)[0] || null;
    return { micromalusReady: !!window.__micromalus, canvasCount: canvases.length, canvases, main };
  })()`);

  // ── 机位先定再拍空场（差分基线——覆盖量化分母掩膜输入；**机位必须与挂树帧逐位
  //    相同**：先 mount→view 定 M25 → unmount → 拍空场，杜绝相机位移污染差分〔013.1
  //    3c 修正口径承接〕）──
  await evalJs('window.__micromalus.mount()');
  await evalJs('window.__micromalus.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await evalJs('window.__micromalus.unmount()');
  await sleep(1200);
  await screenshot(`${OUT}/empty.png`);

  // ── default 长季绿叶满冠 M25 基线（D30 统一基线帧：M25 + day 固定灯光 + freezeTime）──
  await evalJs('window.__micromalus.mount()'); // 缺省 default 卡（长季主视觉）
  await evalJs('window.__micromalus.freezeTime()');
  await evalJs('window.__micromalus.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline.png`);
  log.defaultStats = await evalJs('window.__micromalus.stats()');
  await evalJs('window.__micromalus.unmount()');

  // ── blossom 花季花叶同放相同参数基线（双卡对照面——花覆盖量化主对账帧）──
  await evalJs('window.__micromalus.mount({ preset: "blossom" })');
  await evalJs('window.__micromalus.freezeTime()');
  await evalJs('window.__micromalus.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline-blossom.png`);
  log.blossomStats = await evalJs('window.__micromalus.stats()');
  await evalJs('window.__micromalus.unmount()');

  // ── 双卡并排（Step 4 双卡验收载体预验：同 seed 同骨架 rng 76718、只差卡人口与材质）──
  await evalJs('window.__micromalus.mountCards()');
  await evalJs('window.__micromalus.freezeTime()');
  await evalJs('window.__micromalus.viewCards()');
  await sleep(1500);
  await screenshot(`${OUT}/cards-8m.png`);
  log.cardsStats = await evalJs('window.__micromalus.stats()');
  await evalJs('window.__micromalus.unmount()');

  // ── 8 槽全景（mountSlots 缺省 default 长季主视觉 + viewSlots 20m）──
  await evalJs('window.__micromalus.mountSlots()');
  await evalJs('window.__micromalus.freezeTime()');
  await evalJs('window.__micromalus.viewSlots()');
  await sleep(1500);
  await screenshot(`${OUT}/slots.png`);
  log.slotsStats = await evalJs('window.__micromalus.stats()');
  await evalJs('window.__micromalus.unmount()');

  // ── LOD 三档档间取证（mountLevels 缺省 slot-0/default + viewLevels 15m
  //    ——high 左 / mid 中 / low 右一字排开，档间色/形连续判读的取证面）──
  await evalJs('window.__micromalus.mountLevels()');
  await evalJs('window.__micromalus.freezeTime()');
  await evalJs('window.__micromalus.viewLevels()');
  await sleep(1500);
  await screenshot(`${OUT}/levels.png`);
  log.levelsStats = await evalJs('window.__micromalus.stats()');
  await evalJs('window.__micromalus.unmount()');

  // ── 转台遍历段（console 全程口径四段：加载/双卡/转台/卸载——挂载 + 转台 + 双卡/槽/档重挂收集）──
  await evalJs('window.__micromalus.mount()');
  await evalJs('window.__micromalus.turntable(0.3)');
  await sleep(3000);
  await evalJs('window.__micromalus.turntable(0)');
  await evalJs('window.__micromalus.mount({ preset: "blossom" })');
  await evalJs('window.__micromalus.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__micromalus.turntable(0)');
  await evalJs('window.__micromalus.mountCards()');
  await evalJs('window.__micromalus.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__micromalus.turntable(0)');
  await evalJs('window.__micromalus.mountSlots()');
  await evalJs('window.__micromalus.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__micromalus.turntable(0)');
  await evalJs('window.__micromalus.mountLevels()');
  await evalJs('window.__micromalus.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__micromalus.turntable(0)');
  await evalJs('window.__micromalus.dispose()');

  log.console = await evalJs('(function(){ console.error = window.__t0136origError; console.warn = window.__t0136origWarn; return window.__t0136log })()');
  return log;
};
