// ===== src/effects/fx-basic.js — เอฟเฟกต์พื้นฐาน & มีดสั้น (dashBoom, barrage, hitSpark, lockRing, finisher) =====
// ส่งไฟล์นี้ไฟล์เดียวให้ Claude Mobile เมื่อต้องการแก้ภาพของ: Sonic Dash, Slash Barrage, เสาพลังตกจากฟ้า, ประกายฟัน
SkillFX.register({
  name: 'basic',
  build(fx) {
    const cyl = (n, m2) => fx.prep(fx.B.MeshBuilder.CreateCylinder(n, { height: 1, diameter: 1, tessellation: 28, cap: fx.B.Mesh.NO_CAP }, fx.scene), m2);
    this.pil = { on: false, t: 0, x: 0, y: 0, z: 0, delay: 0.12, hold: 0.22, fade: 0.55, h: 44, hit: false,
      core: cyl('fxPilCore', fx.mat.white), shell: cyl('fxPilShell', fx.mat.silver), halo: cyl('fxPilHalo', fx.mat.silver) };
    this.barrages = [];
  },
  update(dt, fx) {
    const barrages = this.barrages, pil = this.pil;
    for (let i = barrages.length - 1; i >= 0; i--) {
      const h = barrages[i]; h.t += dt;
      if (!h.alive || h.stopped || h.t >= h.dur) { barrages.splice(i, 1); continue; }
      h.acc += h.rate * dt; let n = Math.min(8, Math.floor(h.acc)); h.acc -= Math.floor(h.acc);
      while (n-- > 0) fx.slashSpawn(h.c.x, h.c.y, h.c.z, h);
      if ((h.flT -= dt) <= 0) {
        h.flT = 0.07;
        fx.flareSpawn(h.c.x + fx.rnd(-0.3, 0.3), h.c.y + fx.rnd(-0.3, 0.3), h.c.z + fx.rnd(-0.3, 0.3),
          fx.rnd(1.4, 2.2) * h.flare, fx.rnd(2.4, 3.6) * h.flare, 0.12, 0.9);
        fx.burstSparks(h.c.x, h.c.y, h.c.z, 2, 9, 0.26, 0.3, 0, 0.7);
      }
    }
    if (pil && pil.on) {
      pil.t += dt;
      const T0 = pil.delay, H = pil.h, gy = pil.y;
      let w, a, bottom;
      if (pil.t < T0) { const k = pil.t / T0; bottom = gy + H * (1 - k * k); w = 0.14; a = 0.65; }
      else {
        if (!pil.hit) { pil.hit = true; this.impactBurst(fx); }
        const kk = pil.t - T0, widen = fx.easeOut3(kk / 0.07), d = fx.clamp01((kk - pil.hold) / pil.fade);
        bottom = gy; w = (0.14 + 0.86 * widen) * (1 - 0.8 * d * d); a = 1 - d * d;
        if (d >= 1) { pil.on = false; [pil.core, pil.shell, pil.halo].forEach(m => { m.isVisible = false; }); return barrages.length; }
      }
      const cy = bottom + H / 2, f = (m, dia, vis) => { m.position.set(pil.x, cy, pil.z); m.scaling.set(dia * w, H, dia * w); m.visibility = vis * a; m.isVisible = vis * a > 0.01; };
      f(pil.core, 2.2, 1); f(pil.shell, 3.9, 0.55); f(pil.halo, 6.2, 0.2);
      return 1;
    }
    return barrages.length;
  },
  impactBurst(fx) {
    const { x, y, z } = this.pil;
    fx.ringSpawn({ x, y: y + 0.12, z, flat: true, s0: 2, s1: 17, life: 0.6, v: 1, mat: fx.mat.white });
    fx.ringSpawn({ x, y: y + 0.16, z, flat: true, s0: 1.5, s1: 10.5, life: 0.45, v: 0.9, mat: fx.mat.silver });
    fx.ringSpawn({ x, y: y + 0.2, z, flat: true, s0: 1, s1: 6, life: 0.32, v: 1, mat: fx.mat.white });
    fx.flareSpawn(x, y + 0.7, z, 3, 12, 0.4, 1);
    fx.flareSpawn(x, y + 3, z, 2, 7, 0.3, 0.9);
    for (let i = 0; i < 14; i++) {
      const a = fx.rnd(0, 6.283), s = fx.rnd(5, 13);
      fx.shardSpawn(x, y + 0.3, z, Math.cos(a) * s, fx.rnd(5, 12), Math.sin(a) * s, fx.rnd(0.7, 1.8), fx.rnd(0.55, 0.9));
    }
    fx.burstSparks(x, y + 0.4, z, 26, 13, 0.4, 0.75, -9, 1);
    fx.dustAt(x, y + 0.2, z, 40);
    fx.shake(0.4, 0.45);
  },
  cancel() {
    if (this.barrages) this.barrages.length = 0;
    if (this.pil) { this.pil.on = false; [this.pil.core, this.pil.shell, this.pil.halo].forEach(m => m && (m.isVisible = false)); }
  },
  dispose() {
    if (this.pil) { [this.pil.core, this.pil.shell, this.pil.halo].forEach(m => m && m.dispose()); this.pil = null; }
    if (this.barrages) this.barrages.length = 0;
  },
  api(fx) {
    const self = this;
    return {
      dashBoom(x, y, z, dx, dz, scale) {
        if (!fx.ok) return;
        const s = scale || 1, yaw = Math.atan2(dx, dz), big = fx.rnd(5.6, 7.4) * s, mid = big * 0.58;
        const cy = y + big * 0.3, spd = 7 * s;
        fx.ringSpawn({ x, y: cy, z, yaw, s0: big * 0.35, s1: big, life: 0.42, v: 1, vx: dx * spd, vz: dz * spd, mat: fx.mat.white });
        fx.ringSpawn({ x: x + dx * 0.5, y: y + mid * 0.3, z: z + dz * 0.5, yaw, s0: mid * 0.3, s1: mid, life: 0.34, v: 0.9, vx: dx * spd * 1.3, vz: dz * spd * 1.3, mat: fx.mat.silver });
        const rx = dz, rz = -dx;
        for (let i = 0; i < 3; i++) {
          const a = fx.rnd(0, 6.283), r = fx.rnd(0.5, 1.8) * s, side = Math.cos(a) * r, up = 0.9 + Math.sin(a) * r * 0.6;
          fx.streakSpawn(x + rx * side, y + Math.max(0.15, up), z + rz * side, yaw, fx.rnd(3.5, 6.5) * s, fx.rnd(26, 38), 0.24, 0.05);
        }
        fx.burstSparks(x, y + 0.3, z, 4, 6, 0.28, 0.4, -6, 0.3);
        const f = fx.P.shard.length ? 2 : 0;
        for (let i = 0; i < f; i++) fx.shardSpawn(x, y + 0.2, z, -dx * fx.rnd(2, 6) + rx * fx.rnd(-5, 5), fx.rnd(2, 5), -dz * fx.rnd(2, 6) + rz * fx.rnd(-5, 5), fx.rnd(0.5, 1.1), 0.45);
        fx.dustAt(x, y, z, 6);
      },
      barrage(o) {
        if (!fx.ok) return fx.noop;
        const h = { c: { x: o.x, y: o.y, z: o.z }, t: 0, dur: o.duration || 1, rate: o.rate || 80, acc: 0,
          radius: o.radius || 1, lenMin: o.lenMin || 4, lenMax: o.lenMax || 9, flare: o.flare || 1, flT: 0, stopped: false, alive: true };
        self.barrages.push(h);
        fx.flareSpawn(h.c.x, h.c.y, h.c.z, 1.2 * h.flare, 4.2 * h.flare, 0.28, 1);
        fx.ringSpawn({ x: h.c.x, y: h.c.y - 0.9, z: h.c.z, flat: true, s0: 1.5, s1: 6.5 * h.flare, life: 0.35, v: 0.9, mat: fx.mat.silver });
        for (let i = 0; i < 8; i++) fx.slashSpawn(h.c.x, h.c.y, h.c.z, h);
        fx.dustAt(h.c.x, h.c.y - 0.8, h.c.z, 10);
        return { setCenter(x, y, z) { h.c.x = x; h.c.y = y; h.c.z = z; }, stop() { h.stopped = true; }, cancel() { h.alive = false; } };
      },
      hitSpark(x, y, z, n) {
        if (!fx.ok) return;
        fx.flareSpawn(x, y, z, 0.8, 2.2, 0.16, 0.9);
        fx.burstSparks(x, y, z, Math.min(n || 4, 12), 7, 0.3, 0.35, -7, 0.8);
      },
      lockRing(x, y, z, dur, size) {
        if (!fx.ok) return;
        fx.ringSpawn({ x, y, z, flat: true, s0: size * 1.6, s1: size, life: Math.max(0.3, dur), v: 0.85, hold: 0.8, pulse: 0.05, mat: fx.mat.silver });
        fx.ringSpawn({ x, y: y + 0.02, z, flat: true, s0: size * 0.6, s1: size * 0.75, life: Math.max(0.3, dur), v: 0.6, hold: 0.8, pulse: 0.08, mat: fx.mat.white });
      },
      finisher(pos, o) {
        if (!fx.ok) return;
        o = o || {};
        const pil = self.pil;
        pil.on = true; pil.t = 0; pil.hit = false; pil.x = pos.x; pil.y = pos.y; pil.z = pos.z;
        pil.delay = Math.max(0.05, o.impactDelay || 0.12); pil.hold = 0.22; pil.fade = 0.55;
        fx.ringSpawn({ x: pos.x, y: pos.y + 0.1, z: pos.z, flat: true, s0: 11, s1: 2, life: pil.delay + 0.04, v: 0.7, mat: fx.mat.silver });
      }
    };
  }
});
