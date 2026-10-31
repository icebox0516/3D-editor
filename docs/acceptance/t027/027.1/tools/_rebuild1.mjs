// T027.1 重建批 1：_ortho 正交帧 + _fixup 固定机位 4 帧（原批被环境回滚——判读结论已在
// README 落档，本批重建文件形态证据；机位/seed 与原批逐位一致）。
const FRAMES = 'docs/acceptance/t027/027.1/frames';
const ROCK = 'asset_garden_rock';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5281');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02701Console = [];
    const push = (level) => (...a) => window.__t02701Console.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  const shot = async (placeOpts, viewOpts, file, useHome = false) => {
    const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(800);
    if (useHome) {
      await evalJs(`document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`);
      await sleep(1000);
    }
    await screenshot(`${FRAMES}/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    return { placed, file, stats: st };
  };
  const results = [];

  // 正交帧：三卡槽 0（seedBase 203）az90/el0/dist10
  results.push(await shot({ assetId: ROCK, count: 3, seedBase: 203, presets: ['default', 'ochre', 'moss'], spacing: 5, jitter: false }, { distance: 10, azimuthDeg: 90, elevationDeg: 0 }, '_ortho-rebuild.png'));

  // 固定机位组景（seedBase 190）
  const GROUP = [ROCK, 'asset_tree_camphor', ROCK, 'asset_tree_ginkgo', ROCK, 'asset_herb_ophiopogon', 'asset_people_standing'];
  results.push(await shot({ assetIds: GROUP, count: 7, seedBase: 190, spacing: 7, jitter: true }, { distance: 20, azimuthDeg: 35, elevationDeg: 10 }, 'rock-tree-group-fixed.png'));
  results.push(await shot({ assetIds: GROUP, count: 7, seedBase: 190, spacing: 7, jitter: true }, { distance: 20, azimuthDeg: 90, elevationDeg: 10 }, 'rock-tree-group-side-fixed.png'));

  // 固定机位尺度谱（seedBase 212 + 人）
  results.push(await shot({ assetIds: [ROCK, ROCK, ROCK, ROCK, ROCK, ROCK, 'asset_people_standing'], count: 7, seedBase: 212, spacing: 5, jitter: false }, { distance: 20, azimuthDeg: 35, elevationDeg: 10 }, 'rock-scale-spectrum-fixed.png'));

  const consoleLog = await evalJs('window.__t02701Console');
  return { results, consoleLog };
};
