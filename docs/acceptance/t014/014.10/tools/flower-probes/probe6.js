(() => {
  const progs = window.__envProbe.webgl.info.programs;
  return JSON.stringify(progs.map((p, i) => ({
    i,
    keys: Object.keys(p).slice(0, 20),
    type: typeof p.fragmentShader,
    fsHead: typeof p.fragmentShader === 'string' ? p.fragmentShader.slice(0, 120) : String(p.fragmentShader).slice(0, 120),
    usedBy: p.usedByLocations !== undefined ? 'n/a' : (p.meshes ? 'has' : 'no'),
  })));
})()
