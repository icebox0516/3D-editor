export default async ({ navigate, setViewport, evalJs }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await new Promise(r => setTimeout(r, 4000));
  return await evalJs(`(function () {
    return [...document.querySelectorAll('canvas')].map((c) => {
      const r = c.getBoundingClientRect();
      return { w: c.clientWidth, h: c.clientHeight, x: Math.round(r.x), y: Math.round(r.y) };
    });
  })()`);
};
