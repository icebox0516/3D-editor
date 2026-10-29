// 临时工具：PNG → JPEG 缩图（vite 同源避 tainted canvas；供 analyze_image 判读）
const JOBS = (process.env.ENC_JOBS || '').split(';').filter(Boolean).map((s) => s.split('|'));
export default async ({ navigate, evalJs }) => {
  await navigate('http://localhost:5173/docs/acceptance/t015/015.10/mixed-planting-log.json');
  const fs = await import('node:fs');
  const out = [];
  for (const [name, w] of JOBS) {
    const dataUrl = await evalJs(`(async () => {
      const img = new Image();
      img.src = '/docs/acceptance/t015/015.10/' + ${JSON.stringify(name)};
      await new Promise((r, j) => { img.onload = r; img.onerror = () => j(new Error('img load fail ' + img.src)); });
      const c = document.createElement('canvas');
      c.width = ${w}; c.height = Math.round(img.height * (${w} / img.width));
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      return c.toDataURL('image/jpeg', 0.85);
    })()`);
    const dst = 'docs/acceptance/t015/015.10/' + name.replace('.png', '') + '-view.jpg';
    fs.writeFileSync(dst, Buffer.from(dataUrl.split(',')[1], 'base64'));
    out.push(dst);
  }
  return out;
};
