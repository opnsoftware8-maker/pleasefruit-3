// ===== src/combat/skills/piercing-beam.js — สกิล Z ของ Sword: Piercing Beam =====
// ลำแสงตรงไปข้างหน้า ทะลุทุกตัวในแนว ดาเมจครั้งเดียวต่อตัว แล้วระเบิดที่ปลายลำแสง (ไม่สตัน)
// แก้ระยะ/ความกว้าง/ความแรง/ระเบิดปลายลำได้ที่ไฟล์นี้ไฟล์เดียว (หรือ override ใน src/config/combat-config.js)
Combat.registerSpecial('piercingBeam', (() => {
  const def = Object.assign({}, CombatData.CAST_DEF, {
    name: 'Piercing Beam', cooldown: 8, cost: 60,
    length: 26, width: 1.5, beamSpeed: 120, beamMult: 3,
    explosion: { radius: 5.5, mult: 4, delay: 0.06 },
    melee: { anim: ['atkStab', 'atkChop'], time: 0.55, release: 0.3 }
  });

  function fireBeam(s, p, h) {
    const d = s.d, w = s.w, wid = s.wid, pos = p.wrap.position, f = h.forward2(), L = d.length;
    const ox = pos.x + f.x * 0.8, oz = pos.z + f.z * 0.8, oy = pos.y + 1.3;
    const ex = pos.x + f.x * L, ez = pos.z + f.z * L;
    const gy = h.ctx.heightAt ? h.ctx.heightAt(ex, ez) : pos.y;
    if (h.hasFX()) SkillFX.beam({ x: ox, y: oy, z: oz, yaw: f.h, length: L, speed: d.beamSpeed, width: d.width });
    for (const m of h.ctx.mobs) {
      if (!h.alive(m)) continue;
      const rx = m.wrap.position.x - pos.x, rz = m.wrap.position.z - pos.z;
      const along = rx * f.x + rz * f.z, perp = Math.abs(rx * f.z - rz * f.x);
      if (along < -0.3 || along > L + 0.8 || perp > d.width + 0.7) continue;
      h.later(Math.max(0, along) / d.beamSpeed, () => {
        h.hurt(m, h.dmgOf(w, d.beamMult), 'special:z', wid);
        if (h.hasFX() && h.alive(m)) { const q = h.mobAt(m); SkillFX.hitSpark(q.x, q.y, q.z, 6); }
      });
    }
    h.later(L / d.beamSpeed + d.explosion.delay, () => {
      if (h.hasFX()) SkillFX.explosion(ex, gy, ez, d.explosion.radius);
      for (const m of h.ctx.mobs) {
        if (h.alive(m) && h.planar(m.wrap.position, { x: ex, z: ez }) <= d.explosion.radius + 0.6) {
          h.hurt(m, h.dmgOf(w, d.explosion.mult), 'special:z:explosion', wid);
        }
      }
    });
  }

  return {
    def,
    start: (p, w, d, slot, h) => SwordCast.start(p, w, d, slot, fireBeam, h),
    update: (s, dt, p, h) => SwordCast.update(s, dt, p, h)
  };
})());
