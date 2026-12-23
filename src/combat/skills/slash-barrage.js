// ===== src/combat/skills/slash-barrage.js — สกิล X ของ Dagger: Three-Second Slash Barrage =====
// รัวฟันรอบตัว 3 วิ พร้อมสตัน แล้วปิดท้ายด้วยเสาพลังตกจากฟ้า
// แก้ความแรง/จำนวนเป้าหมาย/เวลาสตัน/รัศมีฟินิชเชอร์ได้ที่ไฟล์นี้ไฟล์เดียว (หรือ override ใน src/config/combat-config.js)
Combat.registerSpecial('slashBarrage', (() => {
  const def = {
    name: 'Slash Barrage', cooldown: 14, cost: 120,
    range: 8, maxTargets: 6, duration: 3, hitInterval: 0.25, tickMult: 0.5,
    stun: 3.6,
    finalMult: 6, finalRadius: 5,
    finisherDelay: 0.4, impactDelay: 0.12, finisherTail: 0.6,
    animCycle: 0.38, anim: ['atkChop', 'atkHorizontal', 'atkDiagonal', 'atkChop'],
    animFinish: ['atkJumpChop', 'atkChop'], animFinishTime: 0.75, fxRate: 80
  };

  function start(p, w, d, slot, h) {
    const pos = p.wrap.position;
    const targets = h.ctx.mobs
      .filter(m => h.alive(m) && m.wrap.isEnabled() && h.planar(m.wrap.position, pos) <= d.range + 0.8)
      .sort((a, b) => h.planar(a.wrap.position, pos) - h.planar(b.wrap.position, pos))
      .slice(0, d.maxTargets);
    const pr = targets[0];
    let c;
    if (pr) {
      const q = h.mobAt(pr);
      c = { x: q.x, y: q.y, z: q.z, gy: q.gy };
    } else {
      const [fx_, fz_] = h.fwd(), R = Math.min(4, d.range * 0.5);
      const x = pos.x + fx_ * R, z = pos.z + fz_ * R;
      const gy = h.ctx.heightAt ? h.ctx.heightAt(x, z) : pos.y;
      c = { x, y: gy + 1.1, z, gy };
    }
    h.faceTo(p, c.x, c.z);
    targets.forEach(m => { if (h.ctx.stun) h.ctx.stun(m, d.stun); });
    const s = {
      slot: slot || 'x', type: 'x', skillType: 'slashBarrage', d, w, wid: h.getWeaponId(),
      phase: 'barrage', t: 0, ticks: 0,
      maxTicks: Math.floor(d.duration / d.hitInterval + 1e-6),
      targets, c, animT: 0, animI: 0, ft: 0, fxSent: false, dealt: false
    };
    h.setSpecial(s);
    if (h.hasFX()) {
      s.fxh = SkillFX.barrage({ x: c.x, y: c.y, z: c.z, duration: d.duration, rate: d.fxRate, radius: 1.3, lenMin: 5, lenMax: 11, flare: 1.5 });
      targets.forEach(m => {
        const q = h.mobAt(m);
        SkillFX.lockRing(q.x, q.gy + 0.08, q.z, d.duration + d.finisherDelay, 3.4);
      });
    }
    return true;
  }

  function update(s, dt, p, h) {
    const d = s.d; s.t += dt;
    if (s.phase === 'barrage') {
      if ((s.animT -= dt) <= 0) {
        s.animT = d.animCycle;
        h.faceTo(p, s.c.x, s.c.z);
        h.playClip(p, [d.anim[s.animI++ % d.anim.length]], d.animCycle);
      }
      const due = Math.min(Math.floor(s.t / d.hitInterval + 1e-6), s.maxTicks);
      while (s.ticks < due) {
        s.ticks++;
        for (const m of s.targets) {
          if (!h.alive(m)) continue;
          h.hurt(m, h.dmgOf(s.w, d.tickMult), 'special:x');
          if (h.hasFX()) { const q = h.mobAt(m); SkillFX.hitSpark(q.x, q.y, q.z, 2); }
        }
      }
      if (s.t >= d.duration - 1e-6) {
        s.phase = 'finisher'; s.ft = 0;
        if (s.fxh) s.fxh.stop();
        h.playClip(p, d.animFinish, d.animFinishTime);
      }
      return;
    }
    s.ft += dt;
    if (!s.fxSent && s.ft >= Math.max(0, d.finisherDelay - d.impactDelay)) {
      s.fxSent = true;
      if (h.hasFX()) SkillFX.finisher({ x: s.c.x, y: s.c.gy, z: s.c.z }, { impactDelay: d.impactDelay, radius: 1 });
    }
    if (!s.dealt && s.ft >= d.finisherDelay) {
      s.dealt = true;
      const hitSet = new Set(s.targets.filter(h.alive));
      for (const m of h.ctx.mobs) if (h.alive(m) && h.planar(m.wrap.position, s.c) <= d.finalRadius) hitSet.add(m);
      hitSet.forEach(m => h.hurt(m, h.dmgOf(s.w, d.finalMult), 'special:x:final'));
    }
    if (s.ft >= d.finisherDelay + d.finisherTail) h.finishSpecial(s);
  }

  return { def, start, update };
})());
