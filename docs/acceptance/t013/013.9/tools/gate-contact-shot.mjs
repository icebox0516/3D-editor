// T013.9 族门 ③ 拼图截图：file:// montage-src-*.html → contact-default.png / contact-second.png
// （4×2 网格 1920 宽；第二卡拼图名 = 帧清单语义名「blossom/花季卡合集」——README 记档
// 实际为 foliage×3 + blossom×5 按成员卡位语义）
export default async ({ navigate, setViewport, screenshot, sleep }) => {
  await setViewport(1920, 920);
  await navigate('file:///D:/3D-editor/docs/acceptance/t013/013.9/tools/montage-src-default.html');
  await sleep(2500);
  await screenshot('docs/acceptance/t013/013.9/contact-default.png');
  await navigate('file:///D:/3D-editor/docs/acceptance/t013/013.9/tools/montage-src-second.html');
  await sleep(2500);
  await screenshot('docs/acceptance/t013/013.9/contact-blossom.png');
  return 'both contact sheets shot ok';
};
