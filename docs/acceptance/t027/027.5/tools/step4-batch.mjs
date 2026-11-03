// T027.5 Step 4 视觉验收批 A（027.4 step4-batch 范式移植 stepping_stone）：
//   ① 身份 ×6 槽（扁平板状姿态/顶面近水平/低出露 + 形制双形制：ragged 毛边 ∥ slab 直棱 ∥ disc 圆墩）
//   ② Contact Sheet（6 槽 × 三卡 18 枚 jitter——统一基线；contactBase 1185 每槽恰 3）
//   ③ 域界并置（stepping 链组 vs garden_rock 置石组同场——族门预埋 + 野石三方并置帧）
//   ④ 苔覆位 A/B（moss vs default 同 seed 同机位——踩踏排除带：踏面中央排除/边缘富集环带
//      + 侧水线低角帧——侧面下部湿度暗带）
//   ⑤ 尺度横照（人锚 1.68 并置于 0.62m 中心距链侧——步距节奏语境）+ 成链三式
//      （直线 az90 / 错位 az35 同场景双机位）+ 园路组景（麦冬贴边 + 树石组景）
//   ⑥ tri/dc 对账（单实例 ×6 = 2×槽tri+14 / 同槽 6-run 合 1 桶 dc 不增 / 9 链 ⊆{3,5} 精算）
//   ⑦ 转台轮（console 干净轮 az 0–300 ×6）
// 机位口径沿 027.2 O-1 实证协议：place → view(方向) → freezeTime(25) → Home（落距）；近景 wheel 补偿。
const FRAMES = 'docs/acceptance/t027/027.5/frames/step4';
const SS = 'asset_stepping_stone', GR = 'asset_garden_rock', FR = 'asset_field_rock', TS = 'asset_tree_stump';
const CAMPHOR = 'asset_tree_camphor', OPHIO = 'asset_herb_ophiopogon', P = 'asset_people_standing';
const FIRST = { 0: 6, 1: 3, 2: 1, 3: 4, 4: 2, 5: 10 }; // prep 实测（与 027.2/3/4 逐位一致）
const TRI_SS = { 0: 432, 1: 432, 2: 432, 3: 384, 4: 384, 5: 256 };

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02705ConsoleA = [];
    const push = (level) => (...a) => window.__t02705ConsoleA.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-a-on';
  })()`);

  // 页内期望 tri 计算（通用：place 的 seed→slot→canonical tri 对账表）——域界/组景混排帧用
  const expectHelper = await evalJs(`(async () => {
    const sf = await import('/src/domain/assets/shapeFamily.ts');
    const cache = {};
    const triOf = async (assetId, seed) => {
      const size = assetId === 'asset_stepping_stone' ? 6 : null;
      if (size === null) {
        // 他资产：经注册 meta 拿 shapeFamily size——页面运行时消费侧同源
        const mods = { asset_garden_rock: () => import('/src/runtime/procedural/assets/asset_garden_rock.asset.ts'),
                       asset_field_rock: () => import('/src/runtime/procedural/assets/asset_field_rock.asset.ts'),
                       asset_tree_stump: () => import('/src/runtime/procedural/assets/asset_tree_stump.asset.ts') };
        if (!cache[assetId]) {
          const m = await mods[assetId]();
          cache[assetId] = { mod: m, size: m.GARDEN_ROCK_SLOTS?.length ?? m.FIELD_ROCK_SLOTS?.length ?? m.STUMP_SLOTS?.length ?? null };
        }
        const sz = cache[assetId].size;
        if (!sz) return null;
        const slot = sf.shapeSlotOf(seed, sz);
        const key = assetId + ':' + slot;
        if (!cache[key]) {
          const src = cache[assetId].mod.build({ seed: sf.morphSeedOf(assetId, slot) });
          cache[key] = Math.round((src.geometry.index ? src.geometry.index.count : src.geometry.attributes.position.count) / 3);
          src.geometry.dispose(); (Array.isArray(src.material) ? src.material : [src.material]).forEach((m) => m.dispose());
        }
        return cache[key];
      }
      return TRI_SS[sf.shapeSlotOf(seed, 6)];
    };
    const TRI_SS = ${JSON.stringify(TRI_SS)};
    globalThis.__t02705TriOf = async (assetIds, seedBase, count) => {
      let t = 0; const buckets = new Set();
      for (let i = 0; i < count; i++) {
        const id = assetIds[i % assetIds.length], seed = seedBase + i;
        const tri = await triOf(id, seed);
        if (tri === null) return null;
        t += tri; buckets.add(id + ':' + (id === 'asset_stepping_stone' ? sf.shapeSlotOf(seed, 6) : '?'));
      }
      return { triSum: t, bucketKeys: [...buckets] };
    };
    return 'helper-on';
  })()`);

  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  const wheel = (n) => evalJs(`(() => {
    const c = document.querySelector('canvas');
    for (let i = 0; i < Math.abs(${n}); i++) {
      c.dispatchEvent(new WheelEvent('wheel', { deltaY: ${n} < 0 ? -120 : 120, clientX: 960, clientY: 500, bubbles: true, cancelable: true }));
    }
    return 'wheel';
  })()`);

  const results = [];
  const shot = async (label, placeOpts, viewOpts, file, postHome = null) => {
    const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await pressHome();
    await sleep(1200);
    if (postHome) { await postHome(); await sleep(700); }
    await screenshot(`${FRAMES}/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.unfreezeTime()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(300);
    return { label, placed, dc: st.drawCalls, tri: st.triangles, obj: st.objects, prog: st.programs, file };
  };

  results.push({ label: 'empty-baseline', ...(await evalJs(`window.__tree3aPerf.stats()`)) });

  // ── ① 身份帧 ×6（jitter false 纯槽形；az35 + el40——顶面/出露/毛边三读向同判）──────────
  const IDENT = [
    { slot: 0, d: 2.6 }, { slot: 1, d: 1.7 }, { slot: 2, d: 2.6 },
    { slot: 3, d: 2.3 }, { slot: 4, d: 2.9 }, { slot: 5, d: 1.7 },
  ];
  for (const it of IDENT) {
    results.push(await shot(`slot${it.slot}-identity`,
      { assetId: SS, count: 1, seedBase: FIRST[it.slot], jitter: false },
      { azimuthDeg: 35, elevationDeg: 40, distance: it.d },
      `slot-${it.slot}-identity.png`));
  }

  // ── ② Contact Sheet：18 枚 seedBase 1185 三卡 round-robin（每槽恰 3——每槽三卡各一）──
  results.push(await shot('contact-sheet',
    { assetId: SS, count: 18, seedBase: 1185, presets: ['default', 'ochre', 'moss'], spacing: 2.0, jitter: true },
    { azimuthDeg: 35, elevationDeg: 55, distance: 10 },
    'contact-sheet-6slots-3cards.png'));

  // ── ③ 域界并置：stepping 链组（左）vs garden_rock 置石组（右）+ 野石三方帧────────────
  const domainIds = [SS, SS, GR, GR, SS, SS, GR, GR, SS, SS, GR, GR, SS, SS, GR, GR];
  results.push(await shot('domain-stepping-vs-gardenrock',
    { assetIds: domainIds, count: 16, seedBase: 201, spacing: 2.8, jitter: true },
    { azimuthDeg: 35, elevationDeg: 30, distance: 13 },
    'domain-stepping-vs-gardenrock.png'));
  results.push(await shot('domain-stepping-vs-gardenrock-side',
    { assetIds: domainIds, count: 16, seedBase: 201, spacing: 2.8, jitter: true },
    { azimuthDeg: 90, elevationDeg: 26, distance: 13 },
    'domain-stepping-vs-gardenrock-side.png'));
  const threeWay = [SS, GR, FR, SS, GR, FR, SS, GR, FR, SS, GR, FR, SS, GR, FR];
  results.push(await shot('domain-three-way',
    { assetIds: threeWay, count: 15, seedBase: 201, spacing: 3.0, jitter: true },
    { azimuthDeg: 35, elevationDeg: 30, distance: 14 },
    'domain-three-way.png'));

  // ── ④ 苔覆位 A/B：moss vs default 同 seed 同机位（踩踏排除带径向结构承证面）──────────
  const topCam = { azimuthDeg: 25, elevationDeg: 62, distance: 2.2 };
  results.push(await shot('moss-exclusion-slot0-top',
    { assetId: SS, count: 1, seedBase: FIRST[0], preset: 'moss', jitter: false },
    topCam, 'moss-exclusion-slot0-top.png', () => wheel(-3)));
  results.push(await shot('default-exclusion-slot0-top',
    { assetId: SS, count: 1, seedBase: FIRST[0], jitter: false },
    topCam, 'default-exclusion-slot0-top.png', () => wheel(-3)));
  const discCam = { azimuthDeg: 25, elevationDeg: 62, distance: 1.9 };
  results.push(await shot('moss-exclusion-slot5-top',
    { assetId: SS, count: 1, seedBase: FIRST[5], preset: 'moss', jitter: false },
    discCam, 'moss-exclusion-slot5-top.png', () => wheel(-3)));
  results.push(await shot('default-exclusion-slot5-top',
    { assetId: SS, count: 1, seedBase: FIRST[5], jitter: false },
    discCam, 'default-exclusion-slot5-top.png', () => wheel(-3)));
  const lowCam = { azimuthDeg: 70, elevationDeg: 18, distance: 1.6 };
  results.push(await shot('waterline-slot0-moss-low',
    { assetId: SS, count: 1, seedBase: FIRST[0], preset: 'moss', jitter: false },
    lowCam, 'waterline-slot0-moss-low.png', () => wheel(-2)));
  results.push(await shot('waterline-slot0-default-low',
    { assetId: SS, count: 1, seedBase: FIRST[0], jitter: false },
    lowCam, 'waterline-slot0-default-low.png', () => wheel(-2)));

  // ── ⑤a 尺度横照：人锚 1.68 并置于 0.62m 中心距链侧（步距节奏语境——无玩具/巨物感）────
  const anchorIds = [SS, SS, P, SS, SS, SS];
  results.push(await shot('scale-chain-human',
    { assetIds: anchorIds, count: 6, seedBase: 1185, spacing: 0.62, jitter: true },
    { azimuthDeg: 35, elevationDeg: 16, distance: 4.5 },
    'scale-chain-human.png'));

  // ── ⑤b 成链三式：直线（az90 行坍缩读向）/ 错位（az35 双列斜错读向——P2 证据式）────────
  const chainPlace = { assetId: SS, count: 6, seedBase: 1185, spacing: 0.62, jitter: true };
  results.push(await shot('chain-straight',
    chainPlace, { azimuthDeg: 90, elevationDeg: 24, distance: 4.2 },
    'chain-straight.png'));
  results.push(await shot('chain-staggered',
    chainPlace, { azimuthDeg: 35, elevationDeg: 32, distance: 4.2 },
    'chain-staggered.png'));

  // ── ⑤c 园路组景：草地步石链 + 麦冬贴边（Spec §7 植配语境）+ 树石组景一轮──────────────
  const pathIds = [SS, OPHIO, SS, SS, OPHIO, SS, SS, OPHIO];
  results.push(await shot('garden-path-context',
    { assetIds: pathIds, count: 8, seedBase: 1185, spacing: 1.1, jitter: true },
    { azimuthDeg: 35, elevationDeg: 32, distance: 6.5 },
    'garden-path-context.png'));
  const groupIds = [SS, GR, FR, TS, SS, CAMPHOR, SS, OPHIO, FR, GR, TS, SS];
  results.push(await shot('scene-group-stepping',
    { assetIds: groupIds, count: 12, seedBase: 200, spacing: 3.4, jitter: true },
    { azimuthDeg: 35, elevationDeg: 26, distance: 14 },
    'scene-group-stepping.png'));

  // ── ⑥ tri/dc 对账：同槽 6-run（slot 2 ×6——N 实例合 1 桶 dc 不增）+ 9 链 ⊆{3,5} 精算 ──
  results.push(await shot('batch-same-slot-6run',
    { assetId: SS, count: 6, seedBase: 4030, jitter: false, spacing: 0.9 },
    { azimuthDeg: 35, elevationDeg: 50, distance: 6 },
    'batch-same-slot-6run.png'));
  results.push(await shot('tri-batch-9-chain',
    { assetId: SS, count: 9, seedBase: 729, jitter: false, spacing: 0.75 },
    { azimuthDeg: 90, elevationDeg: 35, distance: 6.5 },
    'tri-batch-9-chain.png'));

  // 混排帧期望 tri（域界/三方/组景——页内 canonical 对账）
  const expectDomain = await evalJs(`globalThis.__t02705TriOf(${JSON.stringify(domainIds)}, 201, 16)`);
  const expectChain = await evalJs(`globalThis.__t02705TriOf(['asset_stepping_stone'], 1185, 6)`);

  // ── ⑦ 转台轮（console 干净轮——az 扫描 × 混槽三卡，无截图）──────────────────────────
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: SS, count: 6, seedBase: 1185, presets: ['default', 'ochre', 'moss'], spacing: 2.0, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 6, azimuthDeg: az, elevationDeg: 45 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  const turntableConsole = await evalJs('window.__t02705ConsoleA');

  return { expectHelper, expectDomain, expectChain, results, turntableConsole };
};
