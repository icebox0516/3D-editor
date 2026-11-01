// T027.4 Step 4 域界/尺度帧槽序补账（stats tri 对账用——两帧混置 tree_stump 的槽路由）
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5297');
  await setViewport(1920, 1080);
  await sleep(1500);
  const r = await evalJs(`(async () => {
    const mod = await import('/src/domain/assets/shapeFamily.ts');
    const s = (x) => mod.shapeSlotOf(x, 6);
    const dw = []; for (let i = 0; i < 8; i++) dw.push(s(200 + i));
    const st = []; for (let i = 0; i < 8; i++) st.push(s(208 + i));
    const DW_TRI = { 0: 600, 1: 788, 2: 470, 3: 520, 4: 520, 5: 324 };
    const ST_TRI = { 0: 768, 1: 768, 2: 768, 3: 768, 4: 768, 5: 1048 };
    // scale-human-anchor 帧：ids [DW,P,DW*6] → DW seeds 200..206 + 人 976
    const dwA = []; for (let i = 0; i < 7; i++) dwA.push(s(200 + i));
    return {
      domain: { dw, st, dwSum: dw.reduce((t, k) => t + DW_TRI[k], 0), stSum: st.reduce((t, k) => t + ST_TRI[k], 0) },
      anchor: { dw: dwA, dwSum: dwA.reduce((t, k) => t + DW_TRI[k], 0) },
    };
  })()`);
  return r;
};
