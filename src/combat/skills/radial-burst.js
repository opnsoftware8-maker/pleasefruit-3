// ===== src/combat/skills/radial-burst.js — สกิล X ของ Dual Axe: Slash Burst =====
// ย่อตัวสะสมพลังแล้วระเบิดเส้นฟันรอบทิศ พร้อมผลักศัตรูออกอย่างแรง (ไม่สตัน)
// แก้เวลาย่อ/รัศมี/ความแรง/แรงผลักได้ที่ไฟล์นี้ไฟล์เดียว (หรือ override ใน src/config/combat-config.js)
Combat.registerSpecial('radialBurst', (() => {
  const def = {
    name: 'Slash Burst', cooldown: 15, cost: 80,
    crouchTime: 0.55, squash: 0.14, releaseTime: 0.55, burstAt: 0.2,
    anim: { release: ['atk2hChop', 'atkDualChop', 'atkJumpChop', 'atkChop'] },
    aimRange: 14, centerOffset: 3, radius: 13, rearLimit: 4,
    mult: 5.5, knock: { dist: 7, dur: 0.4 }
  };

  function burstNow(s, p, f, h) {
    const d = s.d, pos = p.wrap.position;
    const cx = pos.x + f.x * d.centerOffset, cz = pos.z + f.z * d.centerOffset;
    const gy = h.ctx.heightAt ? h.ctx.heightAt(cx, cz) : pos.y;
    if (h.hasFX()) SkillFX.radialBurst({ x: cx, y: gy, z: cz, yaw: f.h, radius: d.radius });
    const hit = new Set();
    for (const m of h.ctx.mobs) {
      if (!h.alive(m) || hit.has(m)) continue;
      const mp = m.wrap.position;
      if (Math.hypot(mp.x - cx, mp.z - cz) > d.radius + 0.6) continue;
      if ((mp.x - pos.x) * f.x + (mp.z - pos.z) * f.z < -d.rearLimit) continue;
      hit.add(m);
      h.hurt(m, h.dmgOf(s.w, d.mult), 'special:x', s.wid);
      if (h.alive(m)) {
        let kx = mp.x - cx, kz = mp.z - cz;
        if (Math.hypot(kx, kz) < 0.5) { kx = f.x; kz = f.z; }
        if (h.ctx.knock) h.ctx.knock(m, kx, kz, d.knock.dist, d.knock.dur);
        if (h.hasFX()) { const q = h.mobAt(m); SkillFX.hitSpark(q.x, q.y, q.z, 5); }
      }
    }
  }

  function start(p, w, d, slot, h) {
    const a = p.anim, pos = p.wrap.position;
    if (h.cfg.autoAim !== false) {
      const t = h.nearest(p, d.aimRange, 160);
      if (t) h.faceTo(p, t.wrap.position.x, t.wrap.position.z);
    }
    const f = h.forward2(), crouchOk = !!(a && a.has('crouch'));
    if (crouchOk) a.act('crouch');
    h.pose.target = d.squash;
    if (h.hasFX()) SkillFX.chargeRing(pos.x, pos.y + 0.1, pos.z, d.crouchTime, 7);
    const rel = a && (d.anim.release.find(n => a.exact && a.exact(n)) || d.anim.release.find(n => a.has(n)));
    h.logOnce('burst' + crouchOk + (rel || ''), '[skill] Slash Burst: crouch clip = ' + (crouchOk ? 'Crouching' : 'missing → procedural squash only') + ', release = ' + (rel || 'none'));
    h.startTimeline(w, d, slot, [
      { at: d.crouchTime, fn: (s, pl) => { h.pose.target = 0; if (rel && pl.anim) pl.anim.act(rel, { duration: d.releaseTime }); } },
      { at: d.crouchTime + d.burstAt, fn: (s, pl) => burstNow(s, pl, f, h) }
    ], d.crouchTime + d.releaseTime + 0.05);
    return true;
  }

  return { def, start };
})());
