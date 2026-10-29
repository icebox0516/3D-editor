// 临时：混植帧同 pose 空场帧（色轴净差佐证用）
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  for (let i = 0; i < 40 && (await evalJs('typeof window.__tree3aPerf')) !== 'object'; i++) await sleep(500);
  for (let i = 0; i < 40 && (await evalJs('typeof window.__miscanthus')) !== 'object'; i++) await sleep(500);
  await evalJs('window.__tree3aPerf.setSunShadow(true)');
  await evalJs('window.__tree3aPerf.freezeTime(3.5)');
  const canvasRect = await evalJs('(function(){ const c=[...document.querySelectorAll("canvas")].sort((a,b)=>b.clientWidth*b.clientHeight-a.clientWidth*a.clientHeight)[0]; const r=c.getBoundingClientRect(); return {x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height)}; })()');
  for (const d of [12, 24]) {
    await evalJs('window.__tree3aPerf.clear()');
    await evalJs(`window.__miscanthus.view({ distance: ${d}, azimuthDeg: 35, elevationDeg: 8 })`);
    await sleep(900);
    await screenshot(`docs/acceptance/t015/015.10/frames/_tmp-empty-${d}m.png`);
  }
  return canvasRect;
};
