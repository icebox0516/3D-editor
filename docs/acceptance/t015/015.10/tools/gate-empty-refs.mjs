// T015.10 族门 ③ 辅件：空场参照帧 ×9（各成员主距离档位姿、不 mount——同机位双卡
// 帧的差分底片；供像素量测 silhouette 提取）。day 预设同源；不 mount 即空场景。
const OUT = 'docs/acceptance/t015/015.10';
const MEMBERS = {
  iris: 3, hemerocallis: 7, ophiopogon: 3, hosta: 3, zephyranthes: 3,
  hylotelephium: 3, miscanthus: 8, coreopsis: 3, cosmos: 8,
};
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  const log = { shots: [] };
  for (const m of Object.keys(MEMBERS)) {
    for (let i = 0; i < 40 && (await evalJs(`typeof window.__${m}`)) !== 'object'; i++) await sleep(500);
    await evalJs(`window.__${m}.unmount()`);
    await evalJs(`window.__${m}.view({ distance: ${MEMBERS[m]}, azimuthDeg: 35, elevationDeg: 8 })`);
    await sleep(900);
    await screenshot(`${OUT}/frames/empty-${m}.png`);
    log.shots.push(m);
  }
  return log;
};
