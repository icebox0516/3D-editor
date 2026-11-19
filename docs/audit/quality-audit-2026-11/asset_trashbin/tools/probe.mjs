// 诊断：① /node_modules/three 直连可否 import；② __ab 两 mesh 的真实构造器/材质形态；③ 场景内 mesh 构造器盘点
const DEBUG_PORT = 9340;
const res = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/list`);
const tabs = await res.json();
const tab = tabs.find((t) => t.url.includes('localhost:5175'));
if (!tab) { console.log('tabs:', tabs.map((t) => t.url)); process.exit(1); }
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
let seq = 0; const pending = new Map();
ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result); } };
const send = (m, p = {}) => new Promise((r, j) => { const id = ++seq; pending.set(id, { resolve: r, reject: j }); ws.send(JSON.stringify({ id, method: m, params: p })); });
await send('Runtime.enable');
const js = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result.value;
console.log('three import:', await js(`import('/node_modules/three/build/three.module.js').then(m => ({ ok: true, Mesh: typeof m.Mesh, StdMat: typeof m.MeshStandardMaterial })).catch(e => ({ ok: false, err: String(e) }))`));
console.log('__ab state:', await js(`window.__ab ? { aCtor: window.__ab.a?.constructor?.name, aIsMesh: !!window.__ab.a?.isMesh, aMatType: Array.isArray(window.__ab.a?.material) ? 'array:' + window.__ab.a.material.length : typeof window.__ab.a?.material, aVisible: window.__ab.a?.visible, aInScene: !!window.__ab.a?.parent, bCtor: window.__ab.b?.constructor?.name, bVisible: window.__ab.b?.visible } : 'gone'`));
console.log('mesh ctor inventory:', await js(`(() => { const seen = new Map(); window.__envProbe.scene.traverse((n) => { if (n?.isObject3D && n?.isMesh === true) { const k = n.constructor.name; seen.set(k, (seen.get(k) ?? 0) + 1); } }); return [...seen.entries()]; })()`));
ws.close(); process.exit(0);
