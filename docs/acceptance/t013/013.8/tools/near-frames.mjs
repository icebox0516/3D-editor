// T013.8 Step 4 近距判读帧对（复用 013.1 tools/cdp.mjs 驱动 + osmanthusStage
// 句柄——非重建量化工具；013.5 判读距离纪律直接沿用〔簇级读向 6m+ / 朵级贴枝
// 4–5m〕——**本资产簇级 = 腋生点簇层〔香花视觉代理主读向〕：壳位仰角帧为正位**）。
// 冻结风相位（freezeTime）与基线帧同口径。
//   · shell-6m-el22.png：blossom 上斜 22° 外壳视角（6m——满冠腋生白-淡黄点簇层对着
//     天空成像，无纵深堆叠干扰；**满冠腋生簇层 on 深绿冠 = 香花视觉代理主读向的正位
//     判读帧——裁定 10 验收位③：vs 紫薇外缘层 / 海棠枝端聚簇的布局第四式横照**，
//     013.5/013.6/013.7 shell-6m-el22 同位复刻）；
//   · near-flower-4m.png：blossom 卡 4m 侧视——朵级贴枝读向（花冠 3–4mm @4m ≈1–2px
//     **族内最严亚像素档**——朵级 SDF cos4θ 4 裂 + 裂至近基短管 + 黄白-金黄统计变幅
//     的存在性参考；Bean's「visually rather insignificant」朵级可见性零承诺——簇级
//     结论以 shell-6m 为准、本帧只作腋位贴枝参考〔013.5 侧切纵深堆叠教训同位〕）；
//   · near-foliage-5m.png：default 卡 5m——椭圆-椭圆状披针 2.3–3.2:1 革质光亮叶形
//     读向（ligustrum 同科对位复制 + 上半部细锯齿弱载波——013.7 near-foliage-5m
//     同位横照：形同谱位差分读向〔常绿深绿 vs 落叶中绿的色档差异〕）。
// 用法：node docs/acceptance/t013/013.1/tools/cdp.mjs docs/acceptance/t013/013.8/tools/near-frames.mjs
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  const OUT = 'docs/acceptance/t013/013.8';

  // blossom 外壳视角：6m / el22——满冠腋生白-淡黄点簇层对天空成像（香花视觉代理主读向正位帧）
  await evalJs('window.__osmanthus.mount({ preset: "blossom" })');
  await evalJs('window.__osmanthus.freezeTime()');
  await evalJs('window.__osmanthus.view({ distance: 6, azimuthDeg: 35, elevationDeg: 22 })');
  await sleep(1200);
  await screenshot(`${OUT}/shell-6m-el22.png`);
  await evalJs('window.__osmanthus.unmount()');

  // 近距花季卡：4m 侧视——朵级贴枝（亚像素档存在性参考：4 裂短管 + 黄白-金黄变幅）
  await evalJs('window.__osmanthus.mount({ preset: "blossom" })');
  await evalJs('window.__osmanthus.freezeTime()');
  await evalJs('window.__osmanthus.view({ distance: 4, azimuthDeg: 35, elevationDeg: 10 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-flower-4m.png`);
  await evalJs('window.__osmanthus.unmount()');

  // 近距长季卡：5m——椭圆-椭圆状披针革质叶形谱位读向（ligustrum 同科对位 + 弱齿载波）
  await evalJs('window.__osmanthus.mount({ preset: "default" })');
  await evalJs('window.__osmanthus.freezeTime()');
  await evalJs('window.__osmanthus.view({ distance: 5, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-foliage-5m.png`);
  await evalJs('window.__osmanthus.unmount()');
  return { done: true };
};
