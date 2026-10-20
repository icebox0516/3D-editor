// T014.13 族门 ③ 拼图截图：**T013.9 gate-contact-shot.mjs 结构逐字派生**——
// file:// montage-src-*.html → contact-default.png / contact-second.png（4×3 网格
// 1920 宽——12 成员；视口高 920→1420：三行 420px 格 + caption 适配，防裁切）；
// 第二卡拼图名 second（帧清单语义 = clipped×1 + blossom×2 + autumn×1 + foliage×8
// 按成员卡位语义，README 记档）。
export default async ({ navigate, setViewport, screenshot, sleep }) => {
  await setViewport(1920, 1420);
  await navigate('file:///D:/3D-editor/docs/acceptance/t014/014.13/tools/montage-src-default.html');
  await sleep(2500);
  await screenshot('docs/acceptance/t014/014.13/contact-default.png');
  await navigate('file:///D:/3D-editor/docs/acceptance/t014/014.13/tools/montage-src-second.html');
  await sleep(2500);
  await screenshot('docs/acceptance/t014/014.13/contact-second.png');
  return 'both contact sheets shot ok';
};
