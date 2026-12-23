// ===== src/core/animations.js — ระบบแอนิเมชันผู้เล่นและมอนสเตอร์ (data-driven) =====
// เพิ่มท่าผู้เล่นใหม่ได้ที่ ANIM_STATES หรือ CFG.animSystem.states ใน src/config/settings.js
window.AnimMod = (() => {
  function init(cfg, deps) {
    const log = deps.log || console.warn;
    const ANIM_CFG = Object.assign({ blend: 0.1, debugKeys: false }, cfg.animSystem || {});
    const ANIM_STATES = Object.assign({
      idle:         { clip: [/^Idle_A$/i, /idle/i], loop: true, randomStart: true },
      walk:         { clip: [/^Walking_A$/i, /walk/i], loop: true },
      run:          { clip: [/^Running_A$/i, /run/i], loop: true },
      dash:         { clip: [/dodge_forward/i, /dodge|roll|evade|sidestep/i] },
      dashFallback: { clip: [/^Running_B$/i, /run/i], loop: true, speed: 2 },
      idleAlt:      { clip: [/^Idle_B$/i], loop: true, randomStart: true },
      hit:          { clip: [/^Hit_A$/i] },
      hitAlt:       { clip: [/^Hit_B$/i] },
      death:        { clip: [/^Death_A$/i], lockMove: true, hold: true },
      deathAlt:     { clip: [/^Death_B$/i], lockMove: true, hold: true },
      interact:     { clip: [/^Interact$/i], lockMove: true },
      pickup:       { clip: [/^PickUp$/i], lockMove: true },
      throw:        { clip: [/^Throw$/i], lockMove: true },
      useItem:      { clip: [/^Use_Item$/i], lockMove: true },
      spawnGround:  { clip: [/^Spawn_Ground$/i], lockMove: true },
      spawnAir:     { clip: [/^Spawn_Air$/i], lockMove: true }
    }, deps.combatAnimStates || {}, ANIM_CFG.states || {});
    const LOCO_FALLBACK = { walk: 'run', run: 'walk' };
    const ANIM_DEBUG_ORDER = ['hit', 'death', 'interact', 'pickup', 'throw', 'useItem', 'spawnGround', 'spawnAir', 'idleAlt'];

    const monLogged = new Set();
    let animDebugged = false;

    function setupMonAnims(inst, out, key) {
      const g = inst.animationGroups || [];
      g.forEach(a => a.stop());
      const find = rx => g.find(a => rx.test(a.name));
      const notIdle = /death|die|hit|attack|bite|punch|jump|dance|run|walk|fly|dash|duck|spin|wave|yes|no$/i;
      const A = {
        idle: find(/idle/i) || g.find(a => !notIdle.test(a.name)),
        move: find(/walk/i) || find(/run/i) || find(/fast_fly/i) || find(/fly/i)
      };
      g.forEach(a => { if (a !== A.idle && a !== A.move) a.dispose(); });
      if ((!A.idle || !A.move) && !monLogged.has(key) && monLogged.add(key))
        log('แอนิเมชัน ' + key + ': idle=' + !!A.idle + ' move=' + !!A.move + '\n  ชื่อ: ' + g.map(a => a.name).join(', '));
      let cur = null;
      out.play = k => {
        if (cur === k || !A[k]) return;
        if (cur && A[cur]) A[cur].stop();
        const a = A[k];
        if (k === 'idle') a.start(true, 0.9 + Math.random() * 0.2, a.from + Math.random() * (a.to - a.from), a.to);
        else a.start(true);
        cur = k;
      };
      out.pause = () => { if (cur && A[cur]) A[cur].pause(); };
      out.resume = () => { if (cur && A[cur]) A[cur].play(true); };
      out.play('idle');
    }

    function setupAnims(root, out) {
      const animConts = deps.getAnimConts();
      const map = {};
      root.getChildTransformNodes(false).concat(root.getChildMeshes()).forEach(n => { map[n.name] = n; });
      const groups = [];
      animConts.forEach(ac => ac && ac.animationGroups.forEach(g => {
        const cl = g.clone('c_' + g.name, t => map[t.name] || null);
        cl.stop(); groups.push(cl);
      }));
      groups.forEach(g => g.targetedAnimations.forEach(t => { t.animation.enableBlending = true; t.animation.blendingSpeed = ANIM_CFG.blend; }));
      if (!window._clipList) {
        window._clipList = 1;
        console.info('[anims] ท่าที่โหลดได้ ' + groups.length + ' ท่า:', groups.map(g => g.name.replace(/^c_/, '')).join(', '));
      }

      const states = {};
      for (const k in ANIM_STATES) {
        const d = ANIM_STATES[k]; let g = null, idx = -1;
        [].concat(d.clip).some((rx, i) => { g = groups.find(x => rx.test(x.name.replace(/^c_/, ''))); idx = i; return !!g; });
        if (g) states[k] = Object.assign({}, d, { g, idx });
      }
      const weakAtk = Object.keys(ANIM_STATES).filter(k => /^atk(?!2h|Dual)/.test(k) && (!states[k] || states[k].idx > 0));
      if (weakAtk.length && !window._atkWarned && (window._atkWarned = 1))
        log('ท่าฟันบางท่าไม่พบคลิปชื่อตรง: ' + weakAtk.join(', ') + '\n  ตรวจว่าโหลด weapon/Rig_Medium_CombatMelee.glb ใน CFG.anims แล้ว (ต้องอยู่ที่ assets/weapon/)');
      if (!animDebugged && (!states.idle || !(states.walk || states.run))) {
        animDebugged = true;
        log('แอนิเมชัน: พบ ' + groups.length + ' ท่า, idle=' + !!states.idle + ', walk=' + !!states.walk + ', run=' + !!states.run + '\n  ชื่อ: ' + groups.slice(0, 6).map(g => g.name).join(', '));
      }

      let cur = null, act = null;
      const fpsOf = g => (g.targetedAnimations[0] && g.targetedAnimations[0].animation.framePerSecond) || 30;
      function begin(name, speed, to) {
        const st = states[name]; if (!st) return null;
        if (cur && states[cur]) states[cur].g.stop();
        const g = st.g; let sp = speed || st.speed || 1;
        if (st.randomStart) sp *= 0.9 + Math.random() * 0.2;
        g.start(!!st.loop, sp, g.from, to || g.to);
        if (st.randomStart) g.goToFrame(g.from + Math.random() * (g.to - g.from));
        cur = name; return { st, sp };
      }
      const api = {
        state: () => cur,
        has: n => !!states[n],
        exact: n => !!(states[n] && states[n].idx === 0),
        list: () => Object.keys(states),
        busy: () => !!(act && act.st.lockMove),
        loco(n) {
          const player = deps.getPlayer();
          if (act) { if (act.done && act.st.hold && !(player && player.dead)) { act = null; cur = null; } else return; }
          if (!states[n]) n = LOCO_FALLBACK[n];
          if (n && cur !== n) begin(n);
        },
        act(n, o) {
          const st = states[n]; if (!st) return false;
          act = null;
          if (st.loop) { begin(n); return true; }
          const g = st.g, len = (g.to - g.from) / fpsOf(g);
          const r = begin(n, o && o.duration ? len / o.duration : 0);
          act = { st, left: len / r.sp, done: false }; return true;
        },
        reset() { if (cur && states[cur]) states[cur].g.stop(); act = null; cur = null; },
        tick(dt) { if (act && !act.done && (act.left -= dt) <= 0) { if (act.st.hold) act.done = true; else { act = null; cur = null; } } },
        dash(dur) {
          act = null;
          if (states.dash) {
            const g = states.dash.g, fps = fpsOf(g), len = (g.to - g.from) / fps, r = Math.min(2.5, len / dur);
            begin('dash', r, Math.min(g.to, g.from + r * dur * fps)); return 'real';
          }
          return begin('dashFallback') ? 'fallback' : false;
        }
      };
      out.anim = api;
      out.getSlot = n => map[n] || null;
      out.findSlot = rx => { const k = Object.keys(map).find(n => rx.test(n)); return k ? map[k] : null; };
      console.info('[anims] จุดจับมือที่พบบนตัวละคร:', Object.keys(map).filter(n => /hand|slot/i.test(n)));
      out.dash = api.dash;
      out.play = k => { if (k === 'move') return api.loco('walk'); const st = states[k]; return st && st.loop ? api.loco(k) : api.act(k); };
      api.loco('idle');
    }

    if (ANIM_CFG.debugKeys) addEventListener('keydown', e => {
      const player = deps.getPlayer();
      if (!player || !player.anim || !/^Digit[0-9]$/.test(e.code)) return;
      const n = +e.code.slice(5);
      if (n === 0) player.anim.reset();
      else if (ANIM_DEBUG_ORDER[n - 1]) player.anim.act(ANIM_DEBUG_ORDER[n - 1]);
    });

    return { setupMonAnims, setupAnims, ANIM_CFG, ANIM_STATES, ANIM_DEBUG_ORDER };
  }

  return { init };
})();
