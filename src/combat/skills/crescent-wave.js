// ===== src/combat/skills/crescent-wave.js — สกิล X ของ Sword: Crescent Wave =====
// คลื่นเสี้ยวพระจันทร์กวาด 180° ด้านหน้า พุ่งไกลมาก ดาเมจสูง + ผลักเล็กน้อย (ไม่สตัน)
// แก้ระยะ/ความเร็ว/มุมกวาด/แรงผลักได้ที่ไฟล์นี้ไฟล์เดียว (หรือ override ใน src/config/combat-config.js)
Combat.registerSpecial('crescentWave', (() => {
  const def = Object.assign({}, CombatData.CAST_DEF, {
    name: 'Crescent Wave', cooldown: 12, cost: 100,
    range: 40, speed: 30, startRadius: 1.2, arcDeg: 180, mult: 5, height: 6.5,
    knock: { dist: 2.2, dur: 0.28 },
    melee: { anim: ['atkHorizontal', 'atkDiagonal'], time: 0.62, release: 0.34 }
  });

  function fireCrescent(s, p, h) {
    const d = s.d, w = s.w, wid = s.wid, pos = p.wrap.position, f = h.forward2();
    if (h.hasFX()) SkillFX.crescent({ x: pos.x, y: pos.y, z: pos.z, yaw: f.h, range: d.range, speed: d.speed, startRadius: d.startRadius, height: d.height });
    const cosHalf = Math.cos(d.arcDeg * Math.PI / 360);
    for (const m of h.ctx.mobs) {
      if (!h.alive(m)) continue;
      const rx = m.wrap.position.x - pos.x, rz = m.wrap.position.z - pos.z, dist = Math.hypot(rx, rz);
      if (dist > d.range + 0.8) continue;
      if (dist > 0.01 && (rx * f.x + rz * f.z) / dist < cosHalf - 1e-6) continue;
      h.later(Math.max(0, dist - 0.8 - d.startRadius) / d.speed, () => {
        if (!h.alive(m)) return;
        const dx = m.wrap.position.x - pos.x, dz = m.wrap.position.z - pos.z;
        if (h.hurt(m, h.dmgOf(w, d.mult), 'special:x', wid) > 0 && h.alive(m)) {
          if (h.ctx.knock) h.ctx.knock(m, dx, dz, d.knock.dist, d.knock.dur);
          if (h.hasFX()) { const q = h.mobAt(m); SkillFX.hitSpark(q.x, q.y, q.z, 8); }
        }
      });
    }
  }

  return {
    def,
    start: (p, w, d, slot, h) => SwordCast.start(p, w, d, slot, fireCrescent, h),
    update: (s, dt, p, h) => SwordCast.update(s, dt, p, h)
  };
})());
