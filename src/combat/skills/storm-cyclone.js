// ===== src/combat/skills/storm-cyclone.js — สกิล Z ของ Dual Axe: Cyclone Storm =====
// พุ่งสั้นแล้วสร้างพายุหมุนยักษ์ ดาเมจซ้ำ + สตันแบบต่ออายุทีละทิก (พายุอยู่ต่อแม้ผู้เล่นเดินหนี)
// แก้รัศมี/เวลาอยู่/ความแรง/สตันได้ที่ไฟล์นี้ไฟล์เดียว (หรือ override ใน src/config/combat-config.js)
Combat.registerSpecial('stormCyclone', (() => {
  const def = {
    name: 'Cyclone Storm', cooldown: 18, cost: 85,
    lunge: { distance: 3.5, duration: 0.3 },
    castTime: 0.6, releaseAt: 0.42, spinTime: 0.5,
    anim: ['atk2hSpin', 'atk2hSpinning', 'atkDualSlice', 'atkHorizontal'], spin: 'auto',
    aimRange: 14, centerDist: 7, minCenter: 3, maxCenter: 12,
    radius: 9, duration: 3, collapse: 1.0, shrinkStart: 0.7, shrinkTo: 0.45, height: 11,
    tickInterval: 0.25, tickMult: 0.6, initialMult: 3,
    stun: true, stunPad: 0.15
  };

  let storms = [];

  const stormRadius = (st, clamp01) => {
    const d = st.d, ds = d.duration * d.shrinkStart;
    return d.radius * (st.t <= ds ? 1 : 1 - (1 - d.shrinkTo) * clamp01((st.t - ds) / Math.max(0.01, d.duration - ds)));
  };

  function pulse(st, mult, h) {
    const d = st.d, r = stormRadius(st, h.clamp01) + 0.6, now = new Set();
    for (const m of h.ctx.mobs) {
      if (!h.alive(m) || h.planar(m.wrap.position, st) > r) continue;
      h.hurt(m, h.dmgOf(st.w, mult), 'special:z', st.wid);
      if (h.alive(m)) {
        now.add(m);
        if (d.stun && h.ctx.stun) h.ctx.stun(m, d.tickInterval + (d.stunPad == null ? 0.15 : d.stunPad));
      }
    }
    st.stunned.forEach(m => { if (!now.has(m) && h.ctx.unstun) h.ctx.unstun(m); });
    st.stunned = now;
  }

  function endStorm(st, aborted, h) {
    st.stunned.forEach(m => { try { if (h.ctx.unstun) h.ctx.unstun(m); } catch (e) {} });
    st.stunned = new Set();
    if (st.fxh) {
      if (!aborted) return;
      if (h.isDisposed()) st.fxh.cancel();
      else st.fxh.collapse();
    }
  }

  function release(s, p, h0, tgt, h) {
    const d = s.d, pos = p.wrap.position, fx_ = Math.sin(h0), fz = Math.cos(h0);
    let dist = d.centerDist;
    if (tgt && h.alive(tgt)) dist = Math.min(d.maxCenter, Math.max(d.minCenter, h.planar(tgt.wrap.position, pos)));
    let cx = pos.x, cz = pos.z;
    for (let r = dist; r >= 0; r -= 1) {
      const x = pos.x + fx_ * r, z = pos.z + fz_ * r;
      if (!h.ctx.heightAt || h.ctx.heightAt(x, z) > -0.9) { cx = x; cz = z; break; }
    }
    const gy = h.ctx.heightAt ? h.ctx.heightAt(cx, cz) : pos.y;
    const st = {
      x: cx, y: gy, z: cz, d, w: s.w, wid: s.wid, t: 0, ticks: 0,
      maxTicks: Math.floor(d.duration / d.tickInterval + 1e-6),
      stunned: new Set(), fxh: null
    };
    if (h.hasFX()) st.fxh = SkillFX.storm({
      x: cx, y: gy, z: cz, radius: d.radius, duration: d.duration,
      collapse: d.collapse, shrinkStart: d.shrinkStart, shrinkTo: d.shrinkTo, height: d.height
    });
    storms.push(st);
    pulse(st, d.initialMult, h);
  }

  function start(p, w, d, slot, h) {
    const a = p.anim;
    const tgt = h.nearest(p, d.maxCenter, 140);
    if (h.cfg.autoAim !== false && tgt) h.faceTo(p, tgt.wrap.position.x, tgt.wrap.position.z);
    const h0 = h.ctx.getHeading();
    if (h.ctx.skillDash && d.lunge) h.ctx.skillDash({ distance: d.lunge.distance, duration: d.lunge.duration, iframe: d.lunge.duration });
    const exact = a && d.anim.find(n => a.exact && a.exact(n));
    const clip = exact || (a && d.anim.find(n => a.has(n))) || null;
    const procSpin = d.spin === true || (d.spin !== false && !exact);
    if (clip) a.act(clip, { duration: d.castTime });
    h.logOnce('storm' + (exact ? 'x' : clip ? 'f' : 'n'), '[skill] Cyclone Storm: animation = ' + (exact ? 'exact ' + exact : clip ? 'fallback ' + clip : 'none') + (procSpin ? ' + procedural spin' : ''));
    h.startTimeline(w, d, slot, [{ at: d.releaseAt, fn: (s, pl) => release(s, pl, h0, tgt, h) }], d.castTime, {
      upd: s => { if (procSpin) h.ctx.setHeading(h0 + Math.PI * 2 * h.easeIO(h.clamp01(s.t / d.spinTime))); }
    });
    return true;
  }

  function tick(dt, p, h) {
    if (!storms.length) return;
    const gone = h.isDisposed() || !p || p.dead;
    for (let i = storms.length - 1; i >= 0; i--) {
      const st = storms[i];
      if (gone) { endStorm(st, true, h); storms.splice(i, 1); continue; }
      st.t += dt;
      const due = Math.min(Math.floor(st.t / st.d.tickInterval + 1e-6), st.maxTicks);
      while (st.ticks < due) { st.ticks++; pulse(st, st.d.tickMult, h); }
      if (st.t >= st.d.duration - 1e-6) { endStorm(st, false, h); storms.splice(i, 1); }
    }
  }

  function dispose(h) {
    storms.forEach(st => endStorm(st, true, h));
    storms = [];
  }

  return { def, start, tick, dispose };
})());
