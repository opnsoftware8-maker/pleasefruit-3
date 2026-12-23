// ===== src/combat/skills/sonic-dash.js — สกิล Z ของ Dagger: Forward Sonic Dash =====
// พุ่งเป็นเส้นตรง เจอศัตรูตัวแรกแล้วล็อก + สตัน + รัวฟันตามเวลาที่กำหนด
// แก้ความแรง/ระยะ/คูลดาวน์/Stamina ของท่านี้ได้ที่ไฟล์นี้ไฟล์เดียว (หรือ override ใน src/config/combat-config.js)
Combat.registerSpecial('sonicDash', (() => {
  const def = {
    name: 'Sonic Dash', cooldown: 6, cost: 40,
    dash: { distance: 12, duration: 0.26, iframe: 0.26 },
    hitRadius: 1.5, aimRange: 14, aimArc: 80, boomSpacing: 1.5,
    barrage: {
      duration: 0.75, tickInterval: 0.125, tickMult: 0.8, stun: 0.75,
      animCycle: 0.19, anim: ['atkHorizontal', 'atkDiagonal', 'atkStab'], fxRate: 110
    }
  };

  function segCircle(x0, z0, x1, z1, cx, cz, r) {
    const dx = x1 - x0, dz = z1 - z0, fx_ = x0 - cx, fz_ = z0 - cz, c = fx_ * fx_ + fz_ * fz_ - r * r;
    if (c <= 0) return 0;
    const a = dx * dx + dz * dz; if (a < 1e-9) return null;
    const b = 2 * (fx_ * dx + fz_ * dz), disc = b * b - 4 * a * c; if (disc < 0) return null;
    const t = (-b - Math.sqrt(disc)) / (2 * a);
    return t >= 0 && t <= 1 ? t : null;
  }

  function onStep(s, p, x0, z0, x1, z1, h) {
    if (h.getSpecial() !== s || s.hit) return;
    const d = s.d, y = p.wrap.position.y;
    s.travel += Math.hypot(x1 - x0, z1 - z0);
    if (h.hasFX()) while (s.travel >= s.nextBoom) {
      SkillFX.dashBoom(x1, y, z1, s.dx, s.dz, s.nextBoom === 0 ? 1.25 : 1);
      s.nextBoom += d.boomSpacing;
    }
    let best = null, bt = 2;
    for (const m of h.ctx.mobs) {
      if (!h.alive(m)) continue;
      const t = segCircle(x0, z0, x1, z1, m.wrap.position.x, m.wrap.position.z, d.hitRadius);
      if (t !== null && t < bt) { bt = t; best = m; }
    }
    if (best) { s.hit = best; if (h.ctx.cancelDash) h.ctx.cancelDash(); }
  }

  function onDashEnd(s, p, h) {
    if (h.getSpecial() !== s || s.phase !== 'dash') return;
    const m = s.hit;
    if (!m || !h.alive(m)) { h.finishSpecial(s); return; }
    const b = s.d.barrage, q = h.mobAt(m);
    s.phase = 'lock'; s.t = 0; s.ticks = 0;
    s.maxTicks = Math.floor(b.duration / b.tickInterval + 1e-6);
    s.animT = 0; s.animI = 0; s.targets = [m];
    h.faceTo(p, q.x, q.z);
    if (h.ctx.stun) h.ctx.stun(m, b.stun);
    if (h.hasFX()) {
      s.fxh = SkillFX.barrage({ x: q.x, y: q.y, z: q.z, duration: b.duration, rate: b.fxRate, radius: 0.9, lenMin: 3.5, lenMax: 8, flare: 1.0 });
      SkillFX.lockRing(q.x, q.gy + 0.08, q.z, b.duration, 3.2);
      SkillFX.hitSpark(q.x, q.y, q.z, 10);
    }
  }

  function endLock(s, h) {
    if (h.getSpecial() !== s) return;
    if (h.ctx.unstun && s.hit) h.ctx.unstun(s.hit);
    if (s.fxh) s.fxh.stop();
    h.finishSpecial(s);
  }

  function start(p, w, d, slot, h) {
    if (h.cfg.autoAim !== false) {
      const t = h.nearest(p, d.aimRange, d.aimArc);
      if (t) h.faceTo(p, t.wrap.position.x, t.wrap.position.z);
    }
    const hd = h.ctx.getHeading();
    const s = {
      slot: slot || 'z', type: 'z', skillType: 'sonicDash', d, w, wid: h.getWeaponId(),
      phase: 'dash', t: 0, hit: null, dx: Math.sin(hd), dz: Math.cos(hd), travel: 0, nextBoom: 0, ticks: 0
    };
    h.setSpecial(s);
    const ok = h.ctx.skillDash({
      distance: d.dash.distance, duration: d.dash.duration, iframe: d.dash.iframe,
      onStep: (x0, z0, x1, z1) => onStep(s, p, x0, z0, x1, z1, h),
      onEnd: () => onDashEnd(s, p, h)
    });
    if (!ok) { h.setSpecial(null); return false; }
    return true;
  }

  function update(s, dt, p, h) {
    s.t += dt;
    if (s.phase === 'dash') { if (s.t > s.d.dash.duration + 0.6) h.abortSpecial(); return; }
    const b = s.d.barrage, m = s.hit;
    if (!h.alive(m)) { endLock(s, h); return; }
    if ((s.animT -= dt) <= 0) {
      s.animT = b.animCycle;
      h.playClip(p, [b.anim[s.animI++ % b.anim.length]], b.animCycle);
    }
    const due = Math.min(Math.floor(s.t / b.tickInterval + 1e-6), s.maxTicks);
    while (s.ticks < due && h.alive(m)) {
      s.ticks++;
      h.hurt(m, h.dmgOf(s.w, b.tickMult), 'special:z');
      if (h.hasFX()) { const q = h.mobAt(m); SkillFX.hitSpark(q.x, q.y, q.z, 3); }
    }
    if (!h.alive(m) || s.t >= b.duration - 1e-6) endLock(s, h);
  }

  return { def, start, update };
})());
