(() => {
  const progs = window.__envProbe.webgl.info.programs;
  if (!progs) return JSON.stringify({ err: 'no programs' });
  const out = [];
  for (const p of progs) {
    const fs = String(p.fragmentShader || '');
    if (fs.includes('gardF') || fs.includes('gardenia')) {
      const i = fs.indexOf('#include <map_fragment>');
      out.push({
        cacheKeyMarker: (p.cacheKey || '').slice(0, 80),
        len: fs.length,
        hasFlowerAlpha: fs.includes('gardFlowerAlpha'),
        hasSpreadCall: fs.includes('gardFSpread(vTreePos, vCardNrm)'),
        hasVRouting: fs.includes('vUv.y >= 3.0'),
        hasVCardNrmDecl: fs.includes('varying vec3 vCardNrm'),
        hasTransFlowerBranch: fs.includes('vUv.y >= 3.0') && fs.includes('0.20'),
        mapRegion: i >= 0 ? fs.slice(i, i + 500) : 'MAP_FRAGMENT NOT FOUND',
      });
    }
  }
  return JSON.stringify({ totalPrograms: progs.length, gardeniaCount: out.length, programs: out.slice(0, 3) });
})()
