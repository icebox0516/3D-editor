export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5281');
  await setViewport(1920, 1080);
  await sleep(6000);
  const dump = await evalJs(`(() => {
    const byClass = (cls) => document.querySelectorAll('.' + cls).length;
    return {
      readyState: document.readyState,
      canvases: document.querySelectorAll('canvas').length,
      perfApi: typeof window.__tree3aPerf,
      sceneMgr: typeof window.__sceneManager,
      uiDebug: typeof window.__uiDebugStore,
      browser: byClass('ed-asset-browser'),
      toggle: byClass('ed-asset-browser__toggle'),
      chip: byClass('ed-chip'),
      card: byClass('ed-asset-card'),
      bottomClasses: [...document.querySelectorAll('[class*=browser]')].slice(0, 6).map((e) => e.className),
      rootChildren: document.getElementById('root') ? document.getElementById('root').children.length : -1,
      bodyClassCount: document.body.querySelectorAll('*').length,
    };
  })()`);
  return dump;
};
