// ===== src/core/input.js — จอยสติ๊กบนมือถือ + คีย์บอร์ด (WASD / heldCodes) =====
window.InputMod = (() => {
  function init() {
    const joy = { x: 0, y: 0 }, keys = {};
    const jz = document.getElementById('joy'), kn = document.getElementById('knob');
    let jid = null;

    function joyMove(e) {
      const r = jz.getBoundingClientRect(), R = r.width / 2;
      let dx = e.clientX - (r.left + R), dy = e.clientY - (r.top + R);
      const l = Math.hypot(dx, dy);
      if (l > R) { dx *= R / l; dy *= R / l; }
      kn.style.transform = `translate(${dx}px,${dy}px)`;
      joy.x = dx / R; joy.y = -dy / R;
    }

    if (jz && kn) {
      jz.addEventListener('pointerdown', e => { jid = e.pointerId; jz.setPointerCapture(jid); joyMove(e); });
      jz.addEventListener('pointermove', e => { if (e.pointerId === jid) joyMove(e); });
      ['pointerup', 'pointercancel'].forEach(t => jz.addEventListener(t, e => {
        if (e.pointerId === jid) { jid = null; joy.x = joy.y = 0; kn.style.transform = ''; }
      }));
    }

    addEventListener('keydown', e => keys[e.key.toLowerCase()] = 1);
    addEventListener('keyup', e => keys[e.key.toLowerCase()] = 0);
    const heldCodes = new Set();
    addEventListener('keydown', e => heldCodes.add(e.code));
    addEventListener('keyup', e => heldCodes.delete(e.code));
    addEventListener('blur', () => heldCodes.clear());
    const isHeld = codes => codes.some(c => heldCodes.has(c));

    return { joy, keys, heldCodes, isHeld };
  }

  return { init };
})();
