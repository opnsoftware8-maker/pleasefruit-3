// ===== src/core/collision.js — ระบบชนสิ่งของ/หน้าผา/สะพาน และการกระจายของตกแต่ง (SCATTER) =====
window.CollisionMod = (() => {
  function init(terrain) {
    const { CELL, X0, ZN, chAt, flatH, heightAt, onPath } = terrain;
    const COLL = [];
    const hitProp = (x, z) => COLL.some(c => (x - c[0]) ** 2 + (z - c[1]) ** 2 < (c[2] + 0.45) ** 2);

    function onBridge(x, z) {
      const c = Math.floor((x - X0) / CELL), i = Math.floor((ZN - z) / CELL);
      if (chAt(c, i) !== '=') return true;
      const ew = chAt(c - 1, i) !== '.' && chAt(c + 1, i) !== '.';
      return (ew ? Math.abs(z - (ZN - i * CELL - 2)) : Math.abs(x - (X0 + c * CELL + 2))) < 1.5;
    }

    function tryMove(p, nx, nz) {
      const gy = heightAt(p.x, p.z);
      const ok = (x, z) => { const h = heightAt(x, z); return h > -1 && Math.abs(h - gy) < 1.25 && !hitProp(x, z) && onBridge(x, z); };
      if (ok(nx, p.z)) p.x = nx;
      if (ok(p.x, nz)) p.z = nz;
    }

    function interior(x, z) {
      const c = Math.floor((x - X0) / CELL), i = Math.floor((ZN - z) / CELL), f = flatH(c, i);
      if (f === null) return false;
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (flatH(c + a, i + b) !== f) return false;
      return true;
    }

    const inKeepout = (x, z) => typeof KEEPOUT !== 'undefined' && KEEPOUT.some(k => x > k[0] && z > k[1] && x < k[2] && z < k[3]);

    function expandScatter() {
      const out = [], pts = [[0, 0], ...PLACE.map(p => [p[1], p[2]])];
      SCATTER.forEach(([k, n, x1, z1, x2, z2, seed]) => {
        let s = seed * 9973 + 1;
        const rnd = () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
        let got = 0, tries = 0;
        while (got < n && tries++ < n * 40) {
          const x = x1 + (x2 - x1) * rnd(), z = z1 + (z2 - z1) * rnd();
          if (!interior(x, z) || inKeepout(x, z) || onPath(x, z) || pts.some(q => (q[0] - x) ** 2 + (q[1] - z) ** 2 < 12)) continue;
          pts.push([x, z]); out.push([k, x, z, rnd() * 6.28]); got++;
        }
      });
      return out;
    }

    return { COLL, hitProp, onBridge, tryMove, interior, inKeepout, expandScatter };
  }

  return { init };
})();
