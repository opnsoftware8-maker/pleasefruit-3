// ===== src/config/combat-config.js — ค่าปรับแต่งอาวุธและสกิล (CFG.combat) =====
// ส่งไฟล์นี้ไฟล์เดียวให้ Claude Mobile เมื่อต้องการปรับ: คูลดาวน์, Stamina, ดาเมจ, ระยะ, Hotbar, ปุ่มโจมตี/สกิล
// ตรรกะอาวุธพื้นฐานอยู่ที่ src/combat/weapons.js · ตรรกะแต่ละสกิลอยู่ที่ src/combat/skills/*.js
CFG.combat = {
  weapon: 'dagger',                 // อาวุธเริ่มต้น
  hotbar: ['dagger', 'sword', 'dualAxe'],      // ช่อง 1, 2, ... (กดเลขบนคีย์บอร์ดหรือแตะที่ช่องเพื่อเปลี่ยน)
  autoAim: true,                    // หันหามอนที่ใกล้ที่สุดตอนฟัน
  button: true,                     // ปุ่ม ATTACK บนจอ
  keys: { light: ['KeyJ'], heavy: ['KeyK'] },   // J = ฟันเบา (คอมโบตามอาวุธ), K = ฟันหนัก
  specialKeys: { z: ['KeyZ'], x: ['KeyX'] },   // Z / X = สกิลพิเศษของอาวุธที่ถืออยู่ (ปุ่มบนจอมือถือสร้างโดย src/systems/skill-ui.js; skillButtons:false = ซ่อน)
  // skillFx: { glow: true, glowIntensity: 1.0, shake: true, maxSlashes: 26 },   // ปรับเอฟเฟกต์สกิล (src/effects/*): ปิด glow/สั่นจอ หรือลดจำนวนเส้นสำหรับเครื่องช้า
  // ค่าเริ่มต้นของอาวุธ/คอมโบอยู่ใน src/combat/weapons.js — ที่นี่ใส่เฉพาะค่าที่อยากทับ
  //   stats: damage ดาเมจ / range ระยะ / arc มุมฟัน(องศา) / speed ความไว (2 = ไวขึ้นเท่าตัว, 0.5 = ช้าลงครึ่งหนึ่ง)
  //   combos.light: { loop, window, recovery, steps:[{ clip, time, hitAt, gap, mult, range, arc, dir, fx }] } — ทับทั้งก้อน
  //     time = เวลาฟัน(วิ) / gap = ระยะคั่นหลังท่า(วิ) / recovery = คูลดาวน์หลังจบคอมโบ(เมื่อ loop:false)
  //     clip: atkDiagonal | atkHorizontal | atkStab | atkChop | atkJumpChop
  //   fx: เสี้ยวฟัน { color:[r,g,b], life: ความยาวหาง(วิ), reach: ขยายเลยปลายดาบกี่เท่า, base: จุดโคนแถบ 0–1 }
  weapons: {
    dagger: {
      // stats: { damage: 10, range: 2.3, arc: 75, speed: 1 },     // ดาบสั้น 4 ท่า: ฟันระดับ→จามลง→แทง→ฟันเฉียงย้อน แล้ววนซ้ำ
      // fx: { color: [0.55, 0.95, 1] },
      // model: { path: 'weapon/dagger.gltf', pos: [0, 0, 0], rot: [0, 0, 0], scale: 1 },   // ปรับถ้าอาวุธเอียง/หลุดมือ

      // ----- สกิลพิเศษ 2 ช่อง: Z และ X (อาวุธแต่ละชิ้นมีได้ช่องละ 1 สกิล — ไม่ใส่ special = ช่องนั้นว่าง) -----
      // type: 'sonicDash' | 'slashBarrage'  ·  ดาเมจทุกทิก = stats.damage × mult × Health.player.stats.power
      special: {
        z: { type: 'sonicDash', name: 'Sonic Dash',
          cooldown: 6, cost: 40,                                   // คูลดาวน์ (วินาที) / Stamina ที่หัก (หักครั้งเดียวตอนกด)
          dash: { distance: 12, duration: 0.26, iframe: 0.26 },    // พุ่งไปข้างหน้า (ใช้ท่า Dodge Forward + ระบบชนของเกม)
          hitRadius: 1.5,                                          // รัศมีโดนศัตรูตลอดเส้นทางพุ่ง (ศัตรูตัวแรกที่เจอ)
          aimRange: 14, aimArc: 80,                                // ช่วยเล็งก่อนพุ่ง (ใช้เมื่อ combat.autoAim เปิด)
          boomSpacing: 1.5,                                        // ระยะห่างวงแหวนเสียงแตก
          barrage: { duration: 0.75, tickInterval: 0.125, tickMult: 0.8, stun: 0.75 },   // ล็อก+สตัน 0.75 วิ: ดาเมจ 6 ทิก ทิกละ damage × 0.8
        },
        x: { type: 'slashBarrage', name: 'Slash Barrage',
          cooldown: 14, cost: 120,
          range: 8, maxTargets: 6,                                 // เป้าหมายในรัศมีนี้ (นับจากผู้เล่น) ถูกล็อก+สตัน
          duration: 3, hitInterval: 0.25, tickMult: 0.5,           // รัว 3 วิ: ทุก 0.25 วิ ดาเมจ damage × 0.5 (รวม 12 ทิก)
          stun: 3.6,                                               // สตัน (วินาที) — ตั้ง ≥ duration + finisherDelay เพื่อล็อกจนจบฟินิชเชอร์
          finalMult: 6, finalRadius: 5,                            // ฟินิชเชอร์ครั้งเดียว: damage × 6 ทุกตัวในรัศมี 5 รอบจุดตก
          finisherDelay: 0.4, impactDelay: 0.12, finisherTail: 0.6,
          // anim: ['atkChop','atkHorizontal','atkDiagonal','atkChop'],  animFinish: ['atkJumpChop','atkChop']   // ชื่อ state จาก ANIM_STATES ใน weapons.js เท่านั้น
        },
      },
    },
    sword: {
      // stats: { damage: 30, range: 3.6, arc: 150, speed: 1 },    // ดาบยาว 5 ท่า: ฟันระดับ→จามลง→แทง→ฟันย้อน→จามหนัก แล้ววนซ้ำ (พัก 0.5 วิก่อนวน)
      // fx: { color: [1, 0.95, 0.75] },
      // model: { path: 'weapon/sword_1handed.gltf', pos: [0, 0, 0], rot: [0, 0, 0], scale: 1 },

      // ----- สกิลพิเศษของดาบ (ไม่สตันศัตรู) -----
      special: {
        z: { type: 'piercingBeam', name: 'Piercing Beam',
          cooldown: 8, cost: 60,
          length: 26, width: 1.5,                                  // ความยาวลำแสง / ความกว้างครึ่งหนึ่งที่โดนดาเมจ (ทะลุทุกตัวในแนว)
          beamMult: 3,                                             // ดาเมจลำแสง = stats.damage × 3 ต่อตัว (โดนครั้งเดียว)
          explosion: { radius: 5.5, mult: 4, delay: 0.06 },        // ระเบิดที่ปลายลำแสง: ดาเมจวงกลม damage × 4 (ไม่สตัน ไม่ผลัก)
          // melee: { anim: ['atkStab', 'atkChop'], time: 0.55, release: 0.3 },        // ท่าฟันดาบจริง (ต้องโหลด CombatMelee ได้ชื่อตรง) — ปล่อยลำแสงที่ release วินาที
          // magic: { raiseTime: 0.4, shootTime: 0.5, releaseAt: 0.6 },                // ท่าสำรอง Ranged_Magic_Raise → Ranged_Magic_Shoot
        },
        x: { type: 'crescentWave', name: 'Crescent Wave',
          cooldown: 12, cost: 100,
          range: 40, speed: 30,                                    // คลื่นพุ่งไกล 40 หน่วย ความเร็ว 30 หน่วย/วินาที ครอบคลุม 180° ด้านหน้า
          mult: 5,                                                 // ดาเมจสูง = stats.damage × 5 ต่อตัว (โดนครั้งเดียวตอนคลื่นผ่าน)
          knock: { dist: 2.2, dur: 0.28 },                         // แรงผลักเล็กน้อย (procedural) — ไม่สตัน ไม่เปลี่ยนท่าของมอน
          height: 6.5,                                             // ความสูงคลื่นเสี้ยวพระจันทร์
          // melee: { anim: ['atkHorizontal', 'atkDiagonal'], time: 0.62, release: 0.34 },
          // magic: { raiseTime: 0.4, shootTime: 0.5, releaseAt: 0.6 },
        },
      },
    },
    // ---------- ขวานคู่ (หนัก ช้า กว้าง) ----------
    // ถือ 2 เล่ม: models[0] = มือขวา, models[1] = มือซ้าย — ปรับ pos [x,y,z] / rot [x,y,z เรเดียน] / scale ของแต่ละเล่มได้อิสระ
    // slot = ชื่อจุดจับบนตัวละคร (ขวา 'handslot.r' / ซ้าย 'handslot.l') ถ้าชื่อไม่ตรง ระบบจะลองหาชื่อที่ใกล้เคียงให้ และดูรายชื่อจริงใน console: [anims] จุดจับมือที่พบ
    dualAxe: {
      models: [
        { path: 'weapon/axe_1handed.gltf', slot: 'handslot.r', pos: [0, 0, 0], rot: [0, 0, 0], scale: 1 },
        { path: 'weapon/axe_1handed.gltf', slot: 'handslot.l', pos: [0, 0, 0], rot: [0, 0, 0], scale: 1 },   // ถ้าขวานซ้ายหันผิดด้าน ลอง rot: [0, Math.PI, 0] หรือ [0, 0, Math.PI]
      ],
      // stats: { damage: 42, range: 4, arc: 150, speed: 1 },      // ช้า/หนักมาจากเวลาของแต่ละท่าในคอมโบ (ดู combos ใน src/combat/weapons.js: 0.78 / 0.8 / 1.2 วิ, ตัวคูณดาเมจ 1.0 / 1.25 / 2.3)
      // fx: { color: [0.9, 0.95, 1] },

      special: {
        z: { type: 'stormCyclone', name: 'Cyclone Storm',
          cooldown: 18, cost: 85,
          lunge: { distance: 3.5, duration: 0.3 },                 // พุ่งหมุนสั้นๆ ก่อนปล่อยพายุ (ระบบพุ่งชนของเดิม)
          radius: 9, duration: 3,                                  // รัศมีพายุ / เวลาที่ทำดาเมจ
          tickInterval: 0.25, tickMult: 0.6, initialMult: 3,       // ดาเมจทุก 0.25 วิ = damage × 0.6, แรงกระแทกแรก = damage × 3
          stun: true, stunPad: 0.15,                               // สตันเฉพาะช่วงพายุ (ต่ออายุทีละทิก; ออกนอกพายุ/จบ/ผู้เล่นตาย = ปล่อยทันที)
          collapse: 1.0, shrinkStart: 0.7, shrinkTo: 0.45,         // ยุบตัว: 70% แรกเต็มรัศมี → หดเหลือ 45% → ยุบเข้าแกนใน 1 วิ
          centerDist: 7, maxCenter: 12,                            // ศูนย์กลางพายุอยู่ข้างหน้า 7 หน่วย (หรือที่ศัตรูใกล้สุดข้างหน้า ไม่เกิน 12)
          // anim: ['atk2hSpin', 'atk2hSpinning', 'atkDualSlice', 'atkHorizontal'], spin: 'auto',
        },
        x: { type: 'radialBurst', name: 'Slash Burst',
          cooldown: 15, cost: 80,
          crouchTime: 0.55, squash: 0.14,                          // ช่วงย่อตัว (ท่า Crouching + บีบตัวลง 14%)
          radius: 13, centerOffset: 3, rearLimit: 4,               // รัศมีระเบิด 13 รอบจุดข้างหน้า 3 หน่วย; ด้านหลังตัวเกิน 4 ไม่โดน
          mult: 5.5,                                               // ดาเมจครั้งเดียว = damage × 5.5 ต่อมอน
          knock: { dist: 7, dur: 0.4 },                            // ผลักแรงออกจากศูนย์กลาง (ไม่สตัน)
          // anim: { release: ['atk2hChop', 'atkDualChop', 'atkJumpChop', 'atkChop'] },
        },
      },
    },
  },
  skills: {
    // light: { cost: 8 },                       // ต้นทุน Stamina ต่อครั้ง (ท่าในคอมโบมี time/mult ของตัวเอง)
    // heavy: { time: 1.0, cost: 22, dmgMult: 2.2 },
  },
};
