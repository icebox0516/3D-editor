// 拼图截图：file:// montage-src.html → contact-sheet-4.png（2×2 网格 1920 宽）
export default async ({ navigate, setViewport, screenshot, sleep }) => {
  await setViewport(1920, 920);
  await navigate('file:///D:/3D-editor/docs/acceptance/t012/012.5/tools/montage-src.html');
  await sleep(2500);
  await screenshot('docs/acceptance/t012/012.5/contact-sheet-4.png');
  return 'shot ok';
};
