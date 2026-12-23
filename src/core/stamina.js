// ===== src/core/stamina.js — Stamina, Dash, Run, เอฟเฟกต์ฝุ่น, และ API สตัน/ผลักมอน =====
window.StaminaMod = (() => {
  function init(B, scene, cfg, deps) {
    const SC = Object.assign({
      max: 100, regen: 28, regenDelay: 0.9, dashCost: 25,
      hud: { left: 16, top: 52, width: 190, height: 12 }
    }, cfg.stamina || {});
    const DC = Object.assign({
      distance: 5.5, duration: 0.2, delay: 0.25, keys: ['Space'],
      buffer: 0.15, iframe: 0.16, fovKick: 4, lean: 0.3
    }, cfg.dash || {});
    const RC = Object.assign({
      mult: 1.5, keys: ['ShiftLeft', 'ShiftRight'], button: true, staminaPerSec: 0
    }, cfg.run || {});

    const stam = { value: SC.max, since: 9, flash: 0 };
    const dash = {
      lean: 0, on: false, e: 0, dx: 0, dz: 0, cd: 0, buf: 0, trail: 0, fov: 0,
      dist: 0, dur: 0, iframe: 0, onStep: null, onEnd: null
    };
    window.Stamina = {
      cfg: SC, dash: DC, state: stam,
      add: n => { stam.value = Math.max(0, Math.min(SC.max, stam.value + n)); },
      refill: () => { stam.value = SC.max; },
      spend: n => { if (stam.value < n) { stam.flash = 0.3; return false; } stam.value -= n; stam.since = 0; return true; }
    };

    const el = (css, parent) => { const d = document.createElement('div'); d.style.cssText = css; (parent || document.body).appendChild(d); return d; };
    const sBar = el(`position:fixed;left:${SC.hud.left}px;top:${SC.hud.top}px;width:${SC.hud.width}px;height:${SC.hud.height}px;background:rgba(0,0,0,.45);border:2px solid rgba(255,255,255,.8);border-radius:9px;overflow:hidden;z-index:20;pointer-events:none`);
    const sFill = el('height:100%;width:100%;background:linear-gradient(#ffe97a,#f0a315)', sBar);
    const sTick = el('position:absolute;top:0;width:2px;height:100%;background:rgba(255,255,255,.85)', sBar);
    const dBtn = el('position:fixed;right:26px;bottom:34px;width:86px;height:86px;border-radius:50%;background:rgba(255,255,255,.22);border:3px solid rgba(255,255,255,.85);color:#fff;font:700 15px sans-serif;display:flex;align-items:center;justify-content:center;z-index:20;touch-action:none;user-select:none;-webkit-user-select:none;text-shadow:0 1px 3px #000');
    dBtn.textContent = 'DASH';
    const pressDash = () => { dash.buf = DC.buffer; };
    dBtn.addEventListener('pointerdown', e => { e.preventDefault(); pressDash(); });
    addEventListener('keydown', e => { if (DC.keys.includes(e.code)) { e.preventDefault(); if (!e.repeat) pressDash(); } });

    let runToggle = false;
    if (RC.button) {
      const rBtn = el('position:fixed;right:40px;bottom:134px;width:62px;height:62px;border-radius:50%;background:rgba(255,255,255,.22);border:3px solid rgba(255,255,255,.85);color:#fff;font:700 13px sans-serif;display:flex;align-items:center;justify-content:center;z-index:20;touch-action:none;user-select:none;-webkit-user-select:none;text-shadow:0 1px 3px #000');
      rBtn.textContent = 'RUN';
      rBtn.addEventListener('pointerdown', e => {
        e.preventDefault();
        runToggle = !runToggle;
        rBtn.style.background = runToggle ? 'rgba(255,200,60,.65)' : 'rgba(255,255,255,.22)';
      });
    }

    const puffs = Array.from({ length: 10 }, () => {
      const m = B.MeshBuilder.CreateSphere('puff', { diameter: 1, segments: 6 }, scene);
      m.material = deps.mat('#ffffff'); m.material.emissiveColor = new B.Color3(1, 1, 1); m.isPickable = false; m.isVisible = false;
      return { m, t: 0, life: 0.35 };
    });
    function puff(x, y, z) { const q = puffs.find(q => q.t <= 0) || puffs[0]; q.t = q.life; q.m.position.set(x, y + 0.2, z); q.m.isVisible = true; }
    function updatePuffs(dt) {
      for (const q of puffs) if (q.t > 0) {
        q.t -= dt; const k = 1 - Math.max(q.t, 0) / q.life;
        q.m.scaling.setAll(0.4 + k * 1.1); q.m.visibility = 0.5 * (1 - k);
        if (q.t <= 0) q.m.isVisible = false;
      }
    }

    function updateStamina(dt) {
      stam.since += dt;
      if (!dash.on && stam.since >= SC.regenDelay) stam.value = Math.min(SC.max, stam.value + SC.regen * dt);
      stam.value = Math.min(stam.value, SC.max);
      if (stam.flash > 0) stam.flash -= dt;
      sFill.style.width = (stam.value / SC.max * 100) + '%';
      sFill.style.background = stam.flash > 0 ? '#e5484d' : stam.value < SC.dashCost ? 'linear-gradient(#ffb36b,#e0701f)' : 'linear-gradient(#ffe97a,#f0a315)';
      sTick.style.left = Math.min(100, SC.dashCost / SC.max * 100) + '%';
      const ready = dash.cd <= 0 && stam.value >= SC.dashCost;
      dBtn.style.opacity = ready ? 1 : 0.45;
    }

    function startDash(mx, mz, l, o) {
      const player = deps.getPlayer(), heading = deps.getHeading();
      let dx, dz;
      if (l > 0.1) { dx = mx / l; dz = mz / l; } else { dx = Math.sin(heading); dz = Math.cos(heading); }
      dash.on = true; dash.e = 0; dash.dx = dx; dash.dz = dz; dash.trail = 0; dash.buf = 0;
      dash.dist = (o && o.distance) || DC.distance; dash.dur = (o && o.duration) || DC.duration;
      dash.iframe = o && o.iframe != null ? o.iframe : DC.iframe;
      dash.onStep = (o && o.onStep) || null; dash.onEnd = (o && o.onEnd) || null;
      if (!(o && o.free)) { stam.value -= SC.dashCost; stam.since = 0; }
      const h = Math.atan2(dx, dz);
      deps.setHeading(h);
      player.invuln = true; player.dashing = true;
      const r = player.dash(dash.dur); dash.lean = r === 'real' ? 0 : DC.lean;
      const p = player.wrap.position; puff(p.x, p.y, p.z);
    }

    function endDash() {
      const player = deps.getPlayer();
      dash.on = false; dash.cd = DC.delay; dash.fov = 0;
      player.invuln = false; player.dashing = false; player.wrap.rotation.x = 0;
      const f = dash.onEnd; dash.onStep = dash.onEnd = null;
      if (f) { try { f(); } catch (e) { console.error('[dash] onEnd', e); } }
    }

    function resetDashOnDeath() {
      const player = deps.getPlayer();
      dash.on = false; dash.fov = 0;
      player.invuln = false; player.dashing = false; player.wrap.rotation.x = 0;
      dash.onStep = dash.onEnd = null;
    }

    function stepDash(dt, p) {
      const player = deps.getPlayer();
      const T = dash.dur, e0 = dash.e, e1 = Math.min(T, e0 + dt), ease = u => 1 - (1 - u) * (1 - u);
      const d = dash.dist * (ease(e1 / T) - ease(e0 / T)), n = Math.max(1, Math.ceil(d / 0.3)), x0 = p.x, z0 = p.z;
      for (let k = 0; k < n; k++) deps.tryMove(p, p.x + dash.dx * d / n, p.z + dash.dz * d / n);
      p.y = deps.heightAt(p.x, p.z);
      dash.e = e1; player.invuln = e1 < dash.iframe;
      if ((dash.trail -= dt) <= 0) { puff(p.x, p.y, p.z); dash.trail = 0.05; }
      dash.fov = DC.fovKick * Math.sin(Math.PI * e1 / T);
      if (dash.lean) player.wrap.rotation.x = dash.lean * Math.sin(Math.PI * e1 / T);
      if (dash.onStep) {
        try { dash.onStep(x0, z0, p.x, p.z, e1 / T); } catch (e) { console.error('[dash] onStep', e); }
        if (!dash.on) return;
      }
      if (e1 >= T) endDash();
    }

    function skillDash(o) {
      const player = deps.getPlayer();
      if (!player || player.dead || dash.on) return false;
      const h = deps.getHeading();
      startDash(Math.sin(h), Math.cos(h), 1, Object.assign({ free: true }, o));
      return true;
    }
    function cancelDash() { if (dash.on) endDash(); }

    function stunMob(m, dur) {
      if (!m || m.dead || m.phase !== 'alive' || !(dur > 0)) return false;
      m.stunT = Math.max(m.stunT || 0, dur); return true;
    }
    function knockMob(m, dx, dz, dist, dur) {
      if (!m || m.dead || m.phase !== 'alive' || !(dist > 0) || !(dur > 0)) return false;
      const l = Math.hypot(dx, dz) || 1; m.kb = { vx: dx / l, vz: dz / l, dist, dur, t: 0 }; return true;
    }
    function unstunMob(m) { if (m && m.stunT > 0) m.stunT = 0; }

    return {
      SC, DC, RC, stam, dash, getRunToggle: () => runToggle,
      puff, updatePuffs, updateStamina, startDash, endDash, stepDash,
      resetDashOnDeath, skillDash, cancelDash, stunMob, knockMob, unstunMob
    };
  }

  return { init };
})();
