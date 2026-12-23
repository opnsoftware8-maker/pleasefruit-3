// ===== src/core/mob-ai.js — สมองมอนสเตอร์: idle → ไล่ตามผู้เล่น → เดินกลับจุดเกิด (+ สตัน/ผลัก) =====
window.MobAIMod = (() => {
  function init(cfg, deps) {
    function out_heading(m) {
      m.wrap.rotation.y = m.homeRot + m.fo;
      return m.homeRot;
    }

    function updateMobs(dt, player, mobs) {
      const p = player.wrap.position;
      for (const m of mobs) {
        if (m.dead) { m.kb = null; if (m.stunT) { m.stunT = 0; m.stunned = false; } continue; }
        if (m.stunT > 0) {
          m.stunT -= dt;
          if (!m.stunned) { m.stunned = true; m.pause(); }
          if (m.stunT > 0) continue;
        }
        if (m.stunned) { m.stunned = false; m.stunT = 0; if (m.far) m.pause(); else m.resume(); }
        const w = m.wrap.position, ai = m.ai;
        if (m.kb) {
          const k = m.kb, ez = u => 1 - (1 - u) * (1 - u), t1 = Math.min(k.dur, k.t + dt);
          const d = k.dist * (ez(t1 / k.dur) - ez(k.t / k.dur));
          deps.tryMove(w, w.x + k.vx * d, w.z + k.vz * d); k.t = t1;
          if (t1 >= k.dur) m.kb = null;
        }
        const dp = Math.hypot(p.x - w.x, p.z - w.z);
        const dh = Math.hypot(m.home.x - w.x, m.home.z - w.z);
        const far = dp > (cfg.farFreeze || 80);
        if (far !== !!m.far) { m.far = far; far ? m.pause() : m.resume(); }
        if (far && m.state === 'idle') continue;

        if (m.state !== 'return' && dp <= ai.aggro && dh < ai.leash && !player.dead) m.state = 'chase';
        else if (m.state === 'chase' && (dp > ai.aggro * 1.2 || dh >= ai.leash || player.dead)) m.state = 'return';

        let vx = 0, vz = 0;
        if (m.state === 'chase') {
          if (dp > (ai.reach || 1.4)) { vx = (p.x - w.x) / dp; vz = (p.z - w.z) / dp; }
        } else if (m.state === 'return') {
          if (dh < 0.5) {
            m.state = 'idle';
            w.y = deps.heightAt(w.x, w.z);
            m.heading = out_heading(m);
            continue;
          }
          vx = (m.home.x - w.x) / dh; vz = (m.home.z - w.z) / dh;
        }

        if (vx || vz) {
          const sp = ai.speed || MOB_AI.speed;
          deps.tryMove(w, w.x + vx * sp * dt, w.z + vz * sp * dt);
          const target = Math.atan2(vx, vz), diff = Math.atan2(Math.sin(target - m.heading), Math.cos(target - m.heading));
          m.heading += diff * Math.min(1, dt * MOB_AI.turn);
          m.wrap.rotation.y = m.heading + m.fo;
          m.play('move');
        } else {
          m.play(m.state === 'chase' ? 'move' : 'idle');
        }
        w.y = deps.heightAt(w.x, w.z);
      }
    }

    return { updateMobs, out_heading };
  }

  return { init };
})();
