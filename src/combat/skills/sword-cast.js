// ===== src/combat/skills/sword-cast.js — ตัวช่วยท่าร่ายของสกิลดาบ (ใช้ร่วมกันระหว่าง Z: Piercing Beam และ X: Crescent Wave) =====
// เลือกท่าตอนใช้จริง: (1) ท่าฟันดาบที่คลิปชื่อตรง → (2) Ranged_Magic_Raise → Ranged_Magic_Shoot → (3) ท่าสำรองของ atk* → (4) ไม่มีท่า (ปล่อยตามเวลา)
window.SwordCast = (() => {
  function pickCast(p, d) {
    const a = p.anim, m = d.melee, g = d.magic;
    if (a) {
      const exact = m.anim.find(n => a.exact ? a.exact(n) : false);
      if (exact) return { mode: 'melee', segs: [{ clip: exact, at: 0, time: m.time }], releaseAt: m.release, end: m.time + 0.15 };
      if (a.has('magicRaise') && a.has('magicShoot'))
        return { mode: 'magic', segs: [{ clip: 'magicRaise', at: 0, time: g.raiseTime }, { clip: 'magicShoot', at: g.raiseTime, time: g.shootTime }], releaseAt: g.releaseAt, end: g.raiseTime + g.shootTime + 0.1 };
      const weak = m.anim.find(n => a.has(n));
      if (weak) return { mode: 'fallback-atk', segs: [{ clip: weak, at: 0, time: m.time }], releaseAt: m.release, end: m.time + 0.15 };
    }
    return { mode: 'none', segs: [], releaseAt: m.release, end: m.time };
  }

  function start(p, w, d, slot, release, h) {
    const c = pickCast(p, d);
    h.logOnce(d.type + c.mode, '[skill] ' + d.name + ': animation mode = ' + c.mode + (c.segs.length ? ' (' + c.segs.map(x => x.clip).join(' → ') + ')' : ''));
    if (h.cfg.autoAim !== false) {
      const t = h.nearest(p, 14, 120);
      if (t) h.faceTo(p, t.wrap.position.x, t.wrap.position.z);
    }
    h.setSpecial({
      slot, type: 'cast', skillType: d.type, d, w, wid: h.getWeaponId(),
      phase: 'cast', t: 0, segs: c.segs, segI: 0, releaseAt: c.releaseAt, end: c.end,
      released: false, release, mode: c.mode
    });
    return true;
  }

  function update(s, dt, p, h) {
    s.t += dt;
    while (s.segI < s.segs.length && s.t >= s.segs[s.segI].at) {
      const g = s.segs[s.segI++];
      if (p.anim) p.anim.act(g.clip, { duration: g.time });
    }
    if (!s.released && s.t >= s.releaseAt) { s.released = true; s.release(s, p, h); }
    if (s.t >= Math.max(s.end, s.releaseAt + 0.05)) h.finishSpecial(s);
  }

  return { pickCast, start, update };
})();
