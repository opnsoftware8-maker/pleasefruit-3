// ===== src/effects/fx-axe.js — เอฟเฟกต์ขวานคู่ (storm, radialBurst, chargeRing, slam) =====
// ส่งไฟล์นี้ไฟล์เดียวให้ Claude Mobile เมื่อต้องการแก้ภาพของ: Cyclone Storm, Slash Burst, วงรวมพลัง, ฟาดพื้น
SkillFX.register({
  name: 'axe',
  build(fx) {
    this.xtra = [];
    this.chunks = [];
    this.stm = { on: false, t: 0, x: 0, y: 0, z: 0, R: 9, H: 11, D: 3, D0: 3, ds: 2.1, C: 1, sto: 0.45, rEnd: 4, rs: [], sl: [], core: null, shell: null, disc: null, ringT: 0, dustT: 0, chunkT: 0, strT: 0 };
    this.bur = { on: false, t: 0, x: 0, y: 0, z: 0, yaw: 0, R: 13, bl: [], sw: [], sd: [], core: null, disc: null, strN: 0 };
    this.dustG = null; this.dustGPos = null;

    const B = fx.B, scene = fx.scene, M = B.MeshBuilder, ALPHA3 = [1, 0.18, 0.9];
    const track = m => { this.xtra.push(m); return m; };
    const mkC = (t, name, material, mode) => {
      const m = t.clone(name); m.material = material; m.isVisible = false; m.isPickable = false; m.alwaysSelectAsActiveMesh = true; m.receiveShadows = false;
      m.hasVertexAlpha = t.hasVertexAlpha;
      if (mode === 'dark') m.alphaIndex = 10;
      else if (mode !== 'plain' && fx.glow) fx.glow.addIncludedOnlyMesh(m);
      return track(m);
    };
    const geo = (name, pos, idx, col) => {
      const m = new B.Mesh(name, scene), vd = new B.VertexData();
      vd.positions = pos; vd.indices = idx; if (col) vd.colors = col; vd.applyToMesh(m);
      if (col) m.hasVertexAlpha = true; m.isVisible = false; m.isPickable = false; return track(m);
    };
    const strip = (N, arms, rowsFn, alphas) => {
      const pos = [], col = [], idx = [], A = alphas || ALPHA3;
      for (let k = 0; k < arms; k++) {
        const base = pos.length / 3;
        for (let i = 0; i <= N; i++) rowsFn(i / N, k).forEach((r, j) => { pos.push(r[0], r[1], r[2]); col.push(1, 1, 1, A[j]); });
        for (let i = 0; i < N; i++) for (let r = 0; r < 2; r++) { const a = base + i * 3 + r, b = a + 3; idx.push(a, b, b + 1, a, b + 1, a + 1); }
      }
      return [pos, idx, col];
    };
    const funnel = (turns, hbMax) => u => {
      const a = turns * 6.2832 * u, r = 0.3 + 0.7 * Math.pow(u, 0.85), hb = hbMax * Math.pow(Math.sin(Math.PI * u), 0.7) * (0.45 + 0.9 * u), x = Math.sin(a) * r, z = Math.cos(a) * r;
      return [[x, u + hb, z], [x, u, z], [x, u - hb, z]];
    };
    const spiral = (u, k) => {
      const a = k * 6.2832 / 3 + 0.9 * 6.2832 * u, r = 0.1 + 0.9 * Math.pow(u, 0.85), w = 0.17 * Math.pow(Math.sin(Math.PI * u), 0.7) * (0.4 + 0.8 * u), ro = r * (1 + w * 0.6), ri = r * (1 - w);
      return [[Math.sin(a) * ro, 0, Math.cos(a) * ro], [Math.sin(a) * r, 0, Math.cos(a) * r], [Math.sin(a) * ri, 0, Math.cos(a) * ri]];
    };
    const swoosh = u => {
      const a = (u - 0.5) * 1.9, ri = 1 - 0.34 * Math.pow(Math.sin(Math.PI * u), 0.8), rm = (1 + ri) / 2;
      return [[Math.sin(a), 0, Math.cos(a)], [Math.sin(a) * rm, 0, Math.cos(a) * rm], [Math.sin(a) * ri, 0, Math.cos(a) * ri]];
    };

    const tHelixW = geo('fxHelixW', ...strip(64, 1, funnel(1.15, 0.12)));
    const tHelixT = geo('fxHelixT', ...strip(72, 1, funnel(2.6, 0.035)));
    const tSpiral = geo('fxSpiral', ...strip(48, 3, spiral));
    const tSwoosh = geo('fxSwoosh', ...strip(28, 1, swoosh, [1, 0.55, 0.2]));
    const tBlade = geo('fxBladeT', [0, 0, -0.5, -0.5, 0, 0, 0, 0, 0.5, 0.5, 0, 0], [0, 1, 2, 0, 2, 3]);
    const tDisc = track(M.CreateDisc('fxDiscT', { radius: 0.5, tessellation: 40 }, scene)); tDisc.isVisible = false;
    const tChunk = track(M.CreateBox('fxChunkT', { size: 1 }, scene)); tChunk.isVisible = false;

    const { mat, tpl, rnd } = fx, stm = this.stm, rs = stm.rs;
    [[mat.dark, 0.18, 1.05, 2.2, 0.75, 1], [mat.white, 0.55, 1.0, -3.2, 0.8], [mat.steel, 1.5, 0.9, 4, 0.6], [mat.dark, 2.2, 0.85, -2.6, 0.7, 1],
     [mat.white, 3.2, 0.72, 5.2, 0.8], [mat.steel, 4.6, 0.55, -6, 0.55], [mat.white, 6.2, 0.38, 7.5, 0.75]].forEach(([mt, y, rm, spd, v0, dk], i) =>
      rs.push({ kind: 'spiral', mesh: mkC(tSpiral, 'fxStSp' + i, mt, dk ? 'dark' : null), y, rm, spd, v0, hm: 1, ang: rnd(0, 6.28), th: 0 }));
    [[mat.white, 1.0, 5, 0.85, 0], [mat.dark, 0.85, 3, 0.7, 1], [mat.steel, 0.75, -4, 0.7, 0], [mat.white, 0.5, -7, 0.8, 0]].forEach(([mt, rm, spd, v0, dk], i) =>
      rs.push({ kind: 'funnel', mesh: mkC(tHelixW, 'fxStFn' + i, mt, dk ? 'dark' : null), y: 0, rm, spd, v0, hm: 1, ang: rnd(0, 6.28), th: 0 }));
    [1.2, 1.05, 0.9, 0.75, 0.6, 0.45].forEach((rm, i) =>
      rs.push({ kind: 'trail', mesh: mkC(tHelixT, 'fxStTr' + i, i % 2 ? mat.steel : mat.white), y: 0, rm, spd: (i % 2 ? -1 : 1) * (4 + i * 1.1), v0: 0.8, hm: 0.9 + i * 0.03, ang: rnd(0, 6.28), th: 0 }));
    const order = rs.map((r, i) => i).sort((a, b) => rs[b].rm - rs[a].rm);
    order.forEach((idx, rank) => { rs[idx].th = 0.18 + 0.62 * rank / (order.length - 1); });
    for (let i = 0; i < 10; i++) stm.sl.push({ mesh: mkC(tpl.box, 'fxStSl' + i, mat.white), a: rnd(0, 6.28), spd: (Math.random() < 0.5 ? -1 : 1) * rnd(1.5, 5), fr: rnd(0.35, 0.95), yh: rnd(0.05, 0.9), len: rnd(2.4, 5), th: rnd(0.15, 0.7) });
    stm.core = mkC(tpl.sphere, 'fxStCore', mat.white); stm.shell = mkC(tpl.sphere, 'fxStShell', mat.ice);
    stm.disc = mkC(tDisc, 'fxStDisc', mat.dark, 'dark'); stm.disc.rotation.x = Math.PI / 2; stm.disc.alphaIndex = 5;

    const bur = this.bur, nb = fx.O.maxBlades || 40;
    for (let i = 0; i < nb; i++) bur.bl.push({ mesh: mkC(tBlade, 'fxBl' + i, mat.white), dk: i < 22 ? mkC(tBlade, 'fxBd' + i, mat.dark, 'dark') : null, hh: i < 14 ? mkC(tBlade, 'fxBh' + i, mat.violet) : null, a: 0, e: 0, d: 0, te: 0.2, R: 1, L: 1, w: 0.4, da: 0 });
    for (let i = 0; i < 8; i++) bur.sw.push({ mesh: mkC(tSwoosh, 'fxSw' + i, mat.white) });
    for (let i = 0; i < 6; i++) bur.sd.push({ mesh: mkC(tSwoosh, 'fxSd' + i, mat.dark, 'dark') });
    bur.core = mkC(tpl.sphere, 'fxBuCore', mat.white);
    bur.disc = mkC(tDisc, 'fxBuDisc', mat.dark, 'dark'); bur.disc.rotation.x = Math.PI / 2; bur.disc.alphaIndex = 5;
    for (let i = 0; i < (fx.O.maxChunks || 28); i++) this.chunks.push({ on: false, mesh: mkC(tChunk, 'fxCh' + i, mat.chunk, 'plain') });

    try {
      this.dustGPos = new B.Vector3();
      const ps = new B.ParticleSystem('skillDustGray', 160, scene);
      ps.particleTexture = fx.tex.puff; ps.emitter = this.dustGPos;
      ps.minEmitBox = new B.Vector3(-1, 0, -1); ps.maxEmitBox = new B.Vector3(1, 0.3, 1);
      ps.direction1 = new B.Vector3(-1, 0.5, -1); ps.direction2 = new B.Vector3(1, 1.8, 1);
      ps.minEmitPower = 1.5; ps.maxEmitPower = 6; ps.minLifeTime = 0.5; ps.maxLifeTime = 1.1; ps.minSize = 0.9; ps.maxSize = 2.8;
      ps.color1 = new B.Color4(0.62, 0.63, 0.67, 0.55); ps.color2 = new B.Color4(0.36, 0.37, 0.4, 0.45); ps.colorDead = new B.Color4(0.2, 0.2, 0.22, 0);
      ps.gravity = new B.Vector3(0, -1.5, 0); ps.emitRate = 0; ps.blendMode = B.ParticleSystem.BLENDMODE_STANDARD;
      ps.start(); this.dustG = ps;
    } catch (e) { this.dustG = null; console.warn('[skill-fx] gray dust unavailable', e); }
  },
  dustGrayAt(x, y, z, n, spread) {
    if (!this.dustG) return;
    this.dustGPos.set(x, y, z); const sp = spread || 1;
    this.dustG.minEmitBox.set(-sp, 0, -sp); this.dustG.maxEmitBox.set(sp, 0.3, sp);
    this.dustG.manualEmitCount = Math.max(0, this.dustG.manualEmitCount) + n;
  },
  chunkSpawn(x, y, z, vx, vy, vz, size, life, fx) {
    const c = fx.take(this.chunks); if (!c) return;
    c.on = true; c.t = 0; c.life = life; c.vx = vx; c.vy = vy; c.vz = vz; c.gy = y; c.size = size; c.sx = fx.rnd(-12, 12); c.sz = fx.rnd(-12, 12);
    c.mesh.position.set(x, y + 0.15, z); c.mesh.rotation.set(fx.rnd(0, 6), fx.rnd(0, 6), fx.rnd(0, 6));
    c.mesh.scaling.set(size, size * fx.rnd(0.6, 1.2), size * fx.rnd(0.7, 1.3)); c.mesh.isVisible = true;
  },
  stormRad(t, fx) {
    const stm = this.stm, R = stm.R, base = t <= stm.ds ? R : R * (1 - (1 - stm.sto) * fx.clamp01((t - stm.ds) / Math.max(0.01, stm.D0 - stm.ds)));
    return base * (0.2 + 0.8 * fx.easeOut3(t / 0.35));
  },
  stormOff() {
    const stm = this.stm; if (!stm) return;
    stm.on = false;
    stm.rs.forEach(r => { r.mesh.isVisible = false; }); stm.sl.forEach(e => { e.mesh.isVisible = false; });
    [stm.core, stm.shell, stm.disc].forEach(m => { if (m) m.isVisible = false; });
  },
  burstOff() {
    const bur = this.bur; if (!bur) return;
    bur.on = false;
    bur.bl.forEach(b => { b.mesh.isVisible = false; if (b.dk) b.dk.isVisible = false; if (b.hh) b.hh.isVisible = false; });
    bur.sw.concat(bur.sd).forEach(s => { s.mesh.isVisible = false; });
    if (bur.core) bur.core.isVisible = false; if (bur.disc) bur.disc.isVisible = false;
  },
  update(dt, fx) {
    let n = 0;
    const stm = this.stm;
    if (stm && stm.on) {
      stm.t += dt; const t = stm.t, C = stm.C;
      if (t >= stm.D + C) this.stormOff();
      else {
        n++;
        let rad, hm, k = 0;
        if (t <= stm.D) { rad = this.stormRad(t, fx); hm = 1; }
        else { k = fx.clamp01((t - stm.D) / C); rad = fx.lerp(stm.rEnd, 0.12 * stm.R, k * k); hm = 1 - 0.65 * k; }
        const decay = fx.clamp01((t - stm.ds) / Math.max(0.01, stm.D0 + C - stm.ds));
        const appear = fx.clamp01(t / 0.25), fadeAll = k > 0.8 ? 1 - (k - 0.8) / 0.2 : 1, gx = stm.x, gy = stm.y, gz = stm.z, H = stm.H;
        for (const r of stm.rs) {
          const m = r.mesh, vis = r.v0 * appear * (1 - fx.clamp01((decay - r.th) / 0.14)) * fadeAll;
          r.ang += r.spd * (1 + 1.2 * decay) * dt;
          if (vis <= 0.01) { m.isVisible = false; continue; }
          const Ri = Math.max(0.05, rad * r.rm);
          m.position.set(gx, gy + r.y * (0.5 + 0.5 * hm), gz); m.rotation.y = r.ang;
          if (r.kind === 'spiral') m.scaling.set(Ri, 1, Ri); else m.scaling.set(Ri, H * hm * r.hm, Ri);
          m.visibility = vis; m.isVisible = true;
        }
        for (const e of stm.sl) {
          e.a += e.spd * (1 + decay) * dt;
          const vis = appear * (1 - fx.clamp01((decay - e.th) / 0.14)) * fadeAll, m = e.mesh;
          if (vis <= 0.01) { m.isVisible = false; continue; }
          const rr = rad * e.fr; m.position.set(gx + Math.sin(e.a) * rr, gy + 0.5 + H * hm * e.yh, gz + Math.cos(e.a) * rr);
          m.rotation.set(0, e.a + Math.PI / 2, 0); m.scaling.set(0.05, 0.05, e.len); m.visibility = 0.95 * vis; m.isVisible = true;
        }
        const cs = k < 0.6 ? 1 : Math.max(0, 1 - (k - 0.6) / 0.4), cm = (0.55 + 0.45 * rad / stm.R) * cs, pulse = 1 + 0.08 * Math.sin(t * 40);
        stm.core.position.set(gx, gy + H * 0.4 * hm, gz); stm.core.scaling.set(1.8 * cm * pulse + 0.01, H * 0.8 * hm * Math.max(0.1, cs), 1.8 * cm * pulse + 0.01); stm.core.visibility = 0.95 * appear * cs; stm.core.isVisible = cs > 0.01;
        stm.shell.position.copyFrom(stm.core.position); stm.shell.scaling.set(3.4 * cm + 0.01, H * 0.8 * hm * Math.max(0.1, cs), 3.4 * cm + 0.01); stm.shell.visibility = 0.35 * appear * cs; stm.shell.isVisible = cs > 0.01;
        const dr = Math.max(0.1, rad * 1.1); stm.disc.position.set(gx, gy + 0.05, gz); stm.disc.scaling.set(2 * dr, 2 * dr, 1); stm.disc.visibility = 0.42 * appear * fadeAll; stm.disc.isVisible = true;
        if (t < stm.D) {
          if ((stm.ringT -= dt) <= 0) { stm.ringT = 0.4; fx.ringSpawn({ x: gx, y: gy + 0.12, z: gz, flat: true, s0: rad * 0.5, s1: rad * 2.3, life: 0.7, v: 0.55, mat: fx.rndPick([fx.mat.white, fx.mat.steel]) }); }
          if ((stm.dustT -= dt) <= 0) { stm.dustT = 0.09; const a = fx.rnd(0, 6.283), r = rad * fx.rnd(0.7, 1.05); this.dustGrayAt(gx + Math.sin(a) * r, gy + 0.3, gz + Math.cos(a) * r, 4, 1.2); }
          if ((stm.chunkT -= dt) <= 0) { stm.chunkT = 0.12; const a = fx.rnd(0, 6.283), r = rad * fx.rnd(0.5, 0.95), sp = fx.rnd(6, 12); this.chunkSpawn(gx + Math.sin(a) * r, gy, gz + Math.cos(a) * r, Math.cos(a) * sp, fx.rnd(6, 12), -Math.sin(a) * sp, fx.rnd(0.2, 0.45), fx.rnd(0.8, 1.2), fx); }
          if ((stm.strT -= dt) <= 0) { stm.strT = 0.06; const a = fx.rnd(0, 6.283), r = rad * fx.rnd(0.5, 1); fx.streakSpawn(gx + Math.sin(a) * r, gy + 0.25, gz + Math.cos(a) * r, a + Math.PI / 2, fx.rnd(3, 6), 16, 0.3, 0.06); }
        }
      }
    }
    const bur = this.bur;
    if (bur && bur.on) {
      bur.t += dt; const t = bur.t;
      if (t > 1.3) this.burstOff();
      else {
        n++;
        const placeBlade = (m, a, e, ri, ro, w, y0) => {
          const rm = (ri + ro) / 2, ce = Math.cos(e);
          m.position.set(bur.x + Math.sin(a) * ce * rm, y0 + Math.sin(e) * rm, bur.z + Math.cos(a) * ce * rm);
          m.rotation.set(-e, a, 0); m.scaling.set(w, 1, Math.max(0.05, ro - ri));
        };
        for (const b of bur.bl) {
          const tt = t - b.d; if (tt < 0) continue;
          const u = fx.easeOut3(tt / b.te), ro = b.R * u, q = fx.clamp01((tt - b.te - 0.1) / 0.3);
          if (q >= 1) { b.mesh.isVisible = false; if (b.dk) b.dk.isVisible = false; if (b.hh) b.hh.isVisible = false; continue; }
          const ri = fx.lerp(Math.max(0.3, ro - Math.min(b.L, ro * 1.2 + 0.5)), ro, q * q), vis = 1 - q * q, y0 = bur.y + 0.15;
          placeBlade(b.mesh, b.a, b.e, ri, ro, b.w, y0); b.mesh.visibility = vis; b.mesh.isVisible = true;
          if (b.dk) { placeBlade(b.dk, b.a + b.da, b.e, ri * 0.9, ro * 0.97, b.w * 2.3, y0 - 0.06); b.dk.visibility = 0.8 * vis; b.dk.isVisible = true; }
          if (b.hh) { placeBlade(b.hh, b.a, b.e, ri, ro, b.w * 3.4, y0); b.hh.visibility = 0.22 * vis; b.hh.isVisible = true; }
        }
        for (const arr of [bur.sw, bur.sd]) for (const s of arr) {
          const tt = t - s.d; if (tt < 0) continue;
          const k = tt / s.life, m = s.mesh; if (k >= 1) { m.isVisible = false; continue; }
          const e = fx.easeOut(k), r = fx.lerp(s.r0, s.r1, e);
          m.position.set(bur.x, bur.y + 0.25 + s.yy, bur.z); m.rotation.set(s.tilt, s.a0 + s.rot * e, 0); m.scaling.set(r, 1, r);
          m.visibility = s.v0 * Math.pow(1 - k, 1.2) * Math.min(1, tt / 0.03); m.isVisible = true;
        }
        const ck = fx.clamp01(t / 0.28), cr = 1.2 + 3.2 * fx.easeOut3(t / 0.1);
        bur.core.position.set(bur.x, bur.y + 0.8, bur.z); bur.core.scaling.setAll(cr); bur.core.visibility = 0.95 * (1 - ck * ck); bur.core.isVisible = ck < 1;
        const dr = bur.R * 0.45 * fx.easeOut(fx.clamp01(t / 0.25)); bur.disc.position.set(bur.x, bur.y + 0.05, bur.z); bur.disc.scaling.set(2 * dr, 2 * dr, 1);
        bur.disc.visibility = 0.5 * (1 - fx.clamp01((t - 0.5) / 0.75)); bur.disc.isVisible = true;
        if (t < 0.32) for (let i = 0; i < 2; i++) {
          const a = Math.random() < 0.4 ? bur.yaw + fx.rnd(-1.4, 1.4) : fx.rnd(0, 6.283), r0 = bur.R * fx.rnd(0.3, 0.6);
          fx.streakSpawn(bur.x + Math.sin(a) * r0, bur.y + fx.rnd(0.1, 0.7), bur.z + Math.cos(a) * r0, a, fx.rnd(4, 8), 38, 0.3, 0.045);
        }
      }
    }
    for (const c of (this.chunks || [])) if (c.on) {
      n++; c.t += dt; const m = c.mesh, k = c.t / c.life;
      if (k >= 1) { c.on = false; m.isVisible = false; continue; }
      c.vy -= 26 * dt; m.position.x += c.vx * dt; m.position.y += c.vy * dt; m.position.z += c.vz * dt;
      if (m.position.y < c.gy + 0.12 && c.vy < 0) { m.position.y = c.gy + 0.12; c.vy *= -0.3; c.vx *= 0.6; c.vz *= 0.6; }
      m.rotation.x += c.sx * dt; m.rotation.z += c.sz * dt;
      const s = c.size * (k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3); m.scaling.setAll(Math.max(0.01, s));
    }
    return n;
  },
  cancel() {
    this.stormOff(); this.burstOff();
    if (this.chunks) this.chunks.forEach(c => { c.on = false; c.mesh.isVisible = false; });
  },
  dispose() {
    if (this.xtra) { this.xtra.forEach(m => { try { m.dispose(); } catch (e) {} }); this.xtra.length = 0; }
    if (this.dustG) { try { this.dustG.dispose(); } catch (e) {} this.dustG = null; this.dustGPos = null; }
    if (this.chunks) this.chunks.length = 0;
    if (this.stm) { this.stm.rs.length = 0; this.stm.sl.length = 0; this.stm.on = false; this.stm.core = this.stm.shell = this.stm.disc = null; }
    if (this.bur) { this.bur.bl.length = 0; this.bur.sw.length = 0; this.bur.sd.length = 0; this.bur.on = false; this.bur.core = this.bur.disc = null; }
  },
  api(fx) {
    const self = this;
    return {
      storm(o) {
        if (!fx.ok || !self.stm || !self.stm.core) return fx.noop;
        const stm = self.stm;
        Object.assign(stm, { on: true, t: 0, x: o.x, y: o.y, z: o.z, R: o.radius, H: o.height || 11, D: o.duration, D0: o.duration, ds: o.duration * (o.shrinkStart == null ? 0.7 : o.shrinkStart), C: o.collapse || 1, sto: o.shrinkTo == null ? 0.45 : o.shrinkTo, ringT: 0, dustT: 0, chunkT: 0, strT: 0 });
        stm.rEnd = stm.R * stm.sto;
        stm.rs.forEach(r => { r.mesh.isVisible = false; }); stm.sl.forEach(e => { e.mesh.isVisible = false; });
        fx.flareSpawn(o.x, o.y + 2, o.z, o.radius * 0.5, o.radius * 1.3, 0.28, 0.9);
        fx.ringSpawn({ x: o.x, y: o.y + 0.15, z: o.z, flat: true, s0: 2, s1: o.radius * 3, life: 0.5, v: 1, mat: fx.mat.white });
        fx.ringSpawn({ x: o.x, y: o.y + 0.2, z: o.z, flat: true, s0: 1.5, s1: o.radius * 2, life: 0.4, v: 0.8, mat: fx.mat.steel });
        self.dustGrayAt(o.x, o.y + 0.3, o.z, 40, o.radius * 0.7);
        for (let i = 0; i < 12; i++) { const a = fx.rnd(0, 6.283), sp = fx.rnd(5, 12); self.chunkSpawn(o.x + Math.sin(a) * o.radius * 0.5, o.y, o.z + Math.cos(a) * o.radius * 0.5, Math.sin(a) * sp, fx.rnd(6, 12), Math.cos(a) * sp, fx.rnd(0.25, 0.5), fx.rnd(0.8, 1.2), fx); }
        fx.shake(0.3, 0.4);
        return {
          collapse() {
            if (!stm.on || stm.t >= stm.D) return;
            stm.rEnd = self.stormRad(stm.t, fx); stm.ds = Math.min(stm.ds, stm.t); stm.D0 = stm.t; stm.D = stm.t;
          },
          cancel() { self.stormOff(); }
        };
      },
      radialBurst(o) {
        if (!fx.ok || !self.bur || !self.bur.core) return;
        const bur = self.bur, R = o.radius || 13, yaw = o.yaw || 0, rnd = fx.rnd;
        Object.assign(bur, { on: true, t: 0, x: o.x, y: o.y, z: o.z, yaw, R, strN: 0 });
        bur.bl.forEach((b, i) => {
          b.a = Math.random() < 0.45 ? yaw + rnd(-1.45, 1.45) : rnd(0, 6.2832);
          b.e = Math.random() < 0.3 ? rnd(0.18, 0.85) : rnd(0, 0.14);
          b.d = rnd(0, 0.06); b.te = rnd(0.16, 0.3); b.R = R * rnd(0.45, 1.05); b.L = R * rnd(0.3, 1.0) * (i % 5 === 0 ? 1.2 : 1); b.w = rnd(0.22, 0.65); b.da = rnd(-0.06, 0.06);
          b.mesh.isVisible = false; if (b.dk) b.dk.isVisible = false; if (b.hh) b.hh.isVisible = false;
        });
        const sws = (arr, dark) => arr.forEach((s, i) => {
          Object.assign(s, { d: rnd(0, 0.07), life: rnd(0.42, 0.62), r0: rnd(1.2, 2.5), r1: R * rnd(0.3, 0.55) * (dark ? 1.1 : 1), a0: rnd(0, 6.28),
            rot: rnd(1.2, 2.8) * (Math.random() < 0.5 ? -1 : 1), tilt: (i % 2 ? rnd(-0.35, 0.35) : (Math.random() < 0.5 ? -1 : 1) * rnd(0.75, 1.25)), v0: dark ? 0.8 : 0.95, yy: i * 0.12 });
          s.mesh.isVisible = false;
        });
        sws(bur.sw, false); sws(bur.sd, true);
        fx.flareSpawn(o.x, o.y + 0.8, o.z, 3, 10, 0.3, 1);
        fx.ringSpawn({ x: o.x, y: o.y + 0.15, z: o.z, flat: true, s0: 2, s1: R * 2.0, life: 0.55, v: 1, mat: fx.mat.white });
        fx.ringSpawn({ x: o.x, y: o.y + 0.2, z: o.z, flat: true, s0: 1.5, s1: R * 1.4, life: 0.45, v: 0.8, mat: fx.mat.steel });
        fx.ringSpawn({ x: o.x, y: o.y + 0.25, z: o.z, flat: true, s0: 1, s1: R * 0.9, life: 0.35, v: 0.9, mat: fx.mat.silver });
        self.dustGrayAt(o.x, o.y + 0.3, o.z, 55, R * 0.4); fx.dustAt(o.x, o.y + 0.3, o.z, 20);
        for (let i = 0; i < 18; i++) { const a = rnd(0, 6.283), sp = rnd(5, 15); self.chunkSpawn(o.x + Math.sin(a) * 1.5, o.y, o.z + Math.cos(a) * 1.5, Math.sin(a) * sp, rnd(7, 15), Math.cos(a) * sp, rnd(0.25, 0.6), rnd(0.8, 1.3), fx); }
        fx.burstSparks(o.x, o.y + 0.5, o.z, 24, 15, 0.4, 0.7, -8, 1);
        fx.shake(0.45, 0.5);
      },
      chargeRing(x, y, z, dur, size) {
        if (!fx.ok) return;
        fx.ringSpawn({ x, y, z, flat: true, s0: size * 1.8, s1: size * 0.35, life: dur, v: 0.8, mat: fx.mat.silver });
        fx.ringSpawn({ x, y: y + 0.03, z, flat: true, s0: size * 1.2, s1: size * 0.25, life: dur * 0.85, v: 0.6, mat: fx.mat.white });
        fx.flareSpawn(x, y + 0.8, z, 0.6, 2.6, dur, 0.55);
      },
      slam(x, y, z, R, power) {
        if (!fx.ok) return;
        const p = power || 1;
        fx.ringSpawn({ x, y: y + 0.12, z, flat: true, s0: 1.5, s1: R * 2, life: 0.5, v: 1, mat: fx.mat.white });
        fx.ringSpawn({ x, y: y + 0.18, z, flat: true, s0: 1, s1: R * 1.4, life: 0.38, v: 0.8, mat: fx.mat.steel });
        fx.flareSpawn(x, y + 0.6, z, 2.5, R * 1.1, 0.25, 0.9);
        self.dustGrayAt(x, y + 0.3, z, 18, R * 0.5);
        for (let i = 0; i < 8; i++) { const a = fx.rnd(0, 6.283), sp = fx.rnd(4, 10); self.chunkSpawn(x + Math.sin(a), y, z + Math.cos(a), Math.sin(a) * sp, fx.rnd(5, 11), Math.cos(a) * sp, fx.rnd(0.2, 0.45), fx.rnd(0.7, 1.1), fx); }
        fx.burstSparks(x, y + 0.4, z, 14, 11, 0.35, 0.5, -8, 1);
        fx.shake(0.22 * p, 0.3);
      }
    };
  }
});
