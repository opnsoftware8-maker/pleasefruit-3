// ===== src/core/loader.js — โหลดโมเดล 3D (.glb/.gltf) พร้อม cache และแก้พาธ Textures =====
window.LoaderMod = (() => {
  function init(B, scene, cfg) {
    const fixTex = u => u.replace(/(^|\/)Textures\//i, '$1');
    try { B.Tools.PreprocessUrl = fixTex; } catch (e) {}
    B.SceneLoader.OnPluginActivatedObservable.add(l => {
      if ('preprocessUrlAsync' in l || l.name === 'gltf') l.preprocessUrlAsync = u => Promise.resolve(fixTex(u));
    });

    const cache = {};
    function load(path) { if (!cache[path]) cache[path] = tryLoad(path); return cache[path]; }
    async function tryLoad(path) {
      const i = path.lastIndexOf('/') + 1, rawDir = cfg.base + path.slice(0, i), f = path.slice(i);
      const dirs = [];
      for (const d of [rawDir, rawDir.replace(/\/monster(s?)\//i, '/monster$1/'), rawDir.replace(/\/monsters?\//i, '/Monster/')]) {
        for (const v of [d, d.replace(/\/(blob|big|flying)\//i, m => '/' + m.slice(1, 2).toUpperCase() + m.slice(2).toLowerCase())])
          if (!dirs.includes(v)) dirs.push(v);
      }
      const names = [...new Set([f, f[0].toUpperCase() + f.slice(1), f.replace(/(^|[_-])([a-z])/g, (m, a, b) => a + b.toUpperCase())])];
      let err = '';
      for (const dir of dirs) for (const n of names) {
        try { return await B.SceneLoader.LoadAssetContainerAsync(dir, n, scene); }
        catch (e) { err = (e && (e.message || e.reason || e)) + ''; }
      }
      console.warn('โหลดไม่ได้: ' + rawDir + f + '\n  ลองแล้ว: ' + dirs.join(', ') + '\n  สาเหตุ: ' + err.slice(0, 150));
      return null;
    }

    return { load, tryLoad, fixTex };
  }

  return { init };
})();
