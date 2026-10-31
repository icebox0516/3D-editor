// T026.5 收尾核查：localStorage 模板残留 + console 终态（只读，不留产物）。
export default async ({ navigate, setViewport, evalJs }) => {
  await navigate('http://localhost:5272');
  await setViewport(1920, 1080);
  const templates = await evalJs('localStorage.getItem("t3d-editor.templates")');
  const presets = await evalJs('localStorage.getItem("t3d-editor.asset-presets")');
  return { templates, presets };
};
