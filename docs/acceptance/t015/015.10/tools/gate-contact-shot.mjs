// T015.10 族门 ③ 拼图截图：**T014.13 gate-contact-shot.mjs 结构逐字派生**——
// file:// montage-src-*.html → contact-default.png / contact-foliage.png（3×3 网格
// 1920 宽——9 成员；视口高 920→1560：三行 470px 格 + caption 适配，防裁切）。
export default async ({ navigate, setViewport, screenshot, sleep }) => {
  await setViewport(1920, 1560);
  await navigate('file:///D:/3D-editor/docs/acceptance/t015/015.10/tools/montage-src-default.html');
  await sleep(2500);
  await screenshot('docs/acceptance/t015/015.10/contact-default.png');
  await navigate('file:///D:/3D-editor/docs/acceptance/t015/015.10/tools/montage-src-foliage.html');
  await sleep(2500);
  await screenshot('docs/acceptance/t015/015.10/contact-foliage.png');
  return 'both contact sheets shot ok';
};
