// ===== config.js — เกาะขยาย X/Z ×3 (183 x 114 ช่อง = 732 x 456 หน่วย) ตามภาพอ้างอิง =====
// ขนาดของตกแต่ง/ตัวละคร/มอนสเตอร์เท่าเดิม — ขยายเฉพาะพื้นที่เกาะ ปราสาท ชายหาด ที่ราบสูง ฯลฯ
const CFG = {
  base: 'assets/',
  faceOffset: 0,
  speed: 12,
  cell: 4,
  lv: { ',': 0, g: 5, h: 10, A: 10, p: 0 },
  step: 5,
  cam: { fov: 62 * Math.PI / 180, pitch: 36, dist: 24 },
  scale: 1,
  fenceStep: 1, // เติมรั้วทุกช่วง ไม่เว้นช่อง
  farFreeze: 90,
  pathW: 5,
  seaSize: 1600,
  farClip: 900,
  anims: ['characters/Rig_Medium_General.glb', 'characters/Rig_Medium_MovementBasic.glb', 'characters/Rig_Medium_MovementAdvanced.glb', 'weapon/Rig_Medium_CombatMelee.glb', 'characters/Rig_Medium_CombatRanged.glb'],   // CombatRanged = ท่าสำรอง Ranged_Magic_Raise/Shoot ของสกิลดาบ (ยืนยันแล้วว่ามีในโฟลเดอร์ characters/)

  // ===== Stamina + Dash (อ่านโดย game.js — ลบบล็อกนี้ได้ จะใช้ค่าเริ่มต้นในเกมแทน) =====
  stamina: {
    max: 1000,          // Stamina สูงสุด
    regen: 28,         // ฟื้นต่อวินาที
    regenDelay: 0.31,   // หน่วงหลังใช้ก่อนเริ่มฟื้น (วินาที)
    dashCost: 15,      // Dash 1 ครั้งกินเท่าไร (100 → Dash ติดกันได้ 4 ครั้ง)
    hud: { left: 16, top: 52, width: 190, height: 12 },   // ตำแหน่งแถบ (px)
  },
  // ===== จอ: แนวนอน + เต็มจอ (อ่านโดย game.js) =====
  display: {
    landscape: true,          // มือถือแนวตั้ง → ขึ้นข้อความให้หมุนเครื่อง และพักเกมไว้ (คอมพิวเตอร์ไม่โดน)
    fullscreen: 'auto',       // 'auto' = เข้าเต็มจอเองตอนแตะ/กดครั้งแรก | 'button' = เฉพาะปุ่มมุมขวาบน/กด F | false = ปิด
    lockOrientation: true,    // ล็อกแนวนอนตอนเต็มจอ (ใช้ได้บน Android/Chrome; iPhone ไม่รองรับ)
    button: true,             // ปุ่มเต็มจอ ⛶ มุมขวาบน
  },
  // ===== ผู้เล่น: HP + สถิติ (อ่านโดย src/health.js) =====
  player: {
    hp: 100,             // HP สูงสุดของผู้เล่น
    regen: 0,            // (เดิม) ฟื้น HP ค่าคงที่ต่อวินาที — ใช้เมื่อ regenPct เป็น null เท่านั้น
    regenPct: 0.05,      // ฟื้น HP = 5% ของ Max HP ต่อวินาที (หลังไม่โดนตี regenDelay วินาที) — 0 = ไม่ฟื้นเอง, null = ใช้ regen ค่าคงที่
    regenDelay: 5,       // ไม่โดนตีนานเท่านี้ก่อนเริ่มฟื้น (วินาที)
    iframe: 0.5,         // อมตะหลังโดนตี (วินาที) กันโดนรัวหลายที
    respawn: 3,          // ตายแล้วเกิดใหม่ใน (วินาที)
    spawn: { x: 0, z: 0 },   // จุดเกิดใหม่
    stats: { power: 1, defense: 0 },   // power = ตัวคูณดาเมจที่ทำ, defense = ลดดาเมจที่โดน (0–0.9)
    hud: { left: 16, top: 28, width: 190, height: 16 },   // แถบ HP (px)
    debugKeys: false,    // true = กด H เพื่อโดน 15 (ทดสอบ HP / ท่า hit / ท่าตาย)
  },
  // ===== สถิติผู้เล่น (อ่านโดย src/player-stats.js + src/player-stats-ui.js) =====
  playerStats: {
    pointsPerLevel: 3,   // แต้มต่อเลเวลที่เพิ่ม (Level 1 = 0 แต้ม) → แต้มรวม = (Level - 1) × 3
    perPoint: { staminaMax: 5, meleeDamage: 5, maxHp: 5, fruitDamage: 5, swordDamage: 5 },
    // อาวุธไหนนับเป็นสถิติอะไร: 'melee' (หมัด/อาวุธประชิดทั่วไป) หรือ 'sword' — อาวุธที่ไม่อยู่ในลิสต์นับเป็น melee
    weaponClass: { dagger: 'melee', dualAxe: 'melee', sword: 'sword' },
    debugLevelUp: true,  // true = มีปุ่มทดสอบ "Lv +1" ในหน้า Stats (ยังไม่มีระบบ EXP) — ปิดเป็น false ก่อนปล่อยจริง
    more: { right: 10, top: 56 },   // ตำแหน่งปุ่ม More (px) — ใต้ปุ่มเต็มจอมุมขวาบน
  },
  // ===== การต่อสู้ (อ่านโดย src/combat.js) =====
  // อาวุธแต่ละชิ้นเป็น component: model (ไฟล์ใน assets/weapon/) + stats + skills — ทับเฉพาะค่าที่อยากเปลี่ยนได้
  combat: {
    weapon: 'dagger',                 // อาวุธเริ่มต้น
    hotbar: ['dagger', 'sword', 'dualAxe'],      // ช่อง 1, 2, ... (กดเลขบนคีย์บอร์ดหรือแตะที่ช่องเพื่อเปลี่ยน)
    autoAim: true,                    // หันหามอนที่ใกล้ที่สุดตอนฟัน
    button: true,                     // ปุ่ม ATTACK บนจอ
    keys: { light: ['KeyJ'], heavy: ['KeyK'] },   // J = ฟันเบา (คอมโบตามอาวุธ), K = ฟันหนัก
    specialKeys: { z: ['KeyZ'], x: ['KeyX'] },   // Z / X = สกิลพิเศษของอาวุธที่ถืออยู่ (ปุ่มบนจอมือถือสร้างโดย src/skill-ui.js; skillButtons:false = ซ่อน)
    // skillFx: { glow: true, glowIntensity: 1.0, shake: true, maxSlashes: 26 },   // ปรับเอฟเฟกต์สกิล (src/skill-effects.js): ปิด glow/สั่นจอ หรือลดจำนวนเส้นสำหรับเครื่องช้า
    // ค่าเริ่มต้นของอาวุธ/คอมโบอยู่ใน src/combat.js — ที่นี่ใส่เฉพาะค่าที่อยากทับ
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
            dash: { distance: 12, duration: 0.26, iframe: 0.26 },    // พุ่งไปข้างหน้า (ใช้ท่า Dodge Forward + ระบบชนของ game.js)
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
            // anim: ['atkChop','atkHorizontal','atkDiagonal','atkChop'],  animFinish: ['atkJumpChop','atkChop']   // ชื่อ state จาก ANIM_STATES ใน combat.js เท่านั้น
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
        // stats: { damage: 42, range: 4, arc: 150, speed: 1 },      // ช้า/หนักมาจากเวลาของแต่ละท่าในคอมโบ (ดู combos ใน src/combat.js: 0.78 / 0.8 / 1.2 วิ, ตัวคูณดาเมจ 1.0 / 1.25 / 2.3)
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
  },
  // วิ่ง: เดินปกติ = speed ด้านบน, วิ่ง = speed × mult (1.5 = เร็วขึ้น 50%)
  run: {
    mult: 1.5,
    keys: ['ShiftLeft', 'ShiftRight'],   // กดค้างเพื่อวิ่ง (คีย์บอร์ด)
    button: true,                        // ปุ่ม RUN บนจอ (กดสลับเปิด/ปิด) สำหรับมือถือ
    staminaPerSec: 0,                    // วิ่งกิน Stamina ต่อวินาที (0 = ไม่กิน)
  },
  // ระบบแอนิเมชัน: เพิ่ม/แก้ท่าได้ที่ states (ดูตัวอย่างโครงสร้างใน game.js ตรง ANIM_STATES)
  animSystem: {
    blend: 0.1,          // ความนุ่มของการเปลี่ยนท่า (มาก = เปลี่ยนเร็ว)
    debugKeys: false,    // true = กด 1-9 ทดสอบท่า hit/death/interact/pickup/throw/useItem/spawn/idleAlt, 0 = รีเซ็ต
    states: {            // ตัวอย่าง: ปรับความเร็วท่าเดิน → walk: { clip: [/^Walking_A$/i], loop: true, speed: 1.2 },
    },
  },
  dash: {
    distance: 10,       // ระยะพุ่ง (หน่วยโลก) — ปรับให้สมดุลกับสเกลเกาะและ speed=12
    duration: 0.22,    // เวลาพุ่ง (วินาที)
    keys: ['Space'],   // ปุ่ม Dash บนคีย์บอร์ด (Shift ใช้วิ่ง)
    delay: 0.25,       // หน่วงก่อน Dash ครั้งถัดไป (วินาที)
    buffer: 0.15,      // กดล่วงหน้าได้ (วินาที)
    iframe: 0.18,      // อมตะช่วงต้น Dash (player.invuln)
    fovKick: 4,        // กล้องซูมออกตอนพุ่ง (องศา) 0 = ปิด
    lean: 0.3,         // เอนตัวไปข้างหน้า (เรเดียน) ตอน Dash เมื่อไม่มีท่า Dodge — 0 = ปิด
  },
};

  

const LIGHTING_CONFIG = {
  enabled: true,

brightness: 1.12,
debug: false,

// ท้องฟ้าจากภาพ PNG — ใส่ path ภาพที่ image เพื่อเปิดใช้ (null = ใช้ท้องฟ้าที่โค้ดสร้างเหมือนเดิม)
sky: {
  image: 'assets/sky/file_0000000011288207bde778a9ee0a3f6d.png',  // null = ใช้ท้องฟ้าที่โค้ดสร้าง
  mode: 'panorama',              // ภาพของคุณเป็นพาโนรามา 360° (2:1) | 'backdrop' = ภาพวาดแบนทั่วไป
  yaw: 55,                       // หมุนภาพซ้าย-ขวา (องศา): 55 = ดวงอาทิตย์ในภาพมาอยู่ฝั่งขวาของจอ / 0 = ดวงอาทิตย์อยู่นอกจอทางขวา
  pitchScale: 4,                 // [panorama] บีบภาพแนวตั้ง: กล้องเห็นท้องฟ้าแค่แถบบนสุดของจอ (~11°) → 1 = ตามจริง (เห็นแต่แถบทองขอบฟ้า) / 4 = เห็นเมฆ+ดวงอาทิตย์ / มากกว่านี้ = เห็นฟ้าสูงขึ้นแต่ภาพแบนลง
  pitchOffset: 3,                // [panorama] เลื่อนภาพขึ้น(+)/ลง(-) เป็นองศา — ให้แถบทองของภาพตรงกับขอบฟ้าจริง
  span: 140, bottom: -4,         // [backdrop เท่านั้น] ภาพกว้างกี่องศา / ขอบล่างของภาพอยู่กี่องศาเหนือขอบฟ้า
 tint: [0.98, 1.02, 1.16],
brightness: 1.16,
  sunGlow: 0,                    // 0–1 เพิ่มแสงเรืองทับ ตรงตำแหน่งดวงอาทิตย์ตามมุมแสงที่ตั้งไว้ด้านล่าง (ภาพมีดวงอาทิตย์ของตัวเองแล้ว จึงตั้ง 0)
},

sun: {
  azimuth: -90,
  elevation: 47,
  color: [1.0, 0.97, 0.74],
  intensity: 2.8,
},

ambient: {
  intensity: 0.78,
  sky: [0.68, 0.82, 1.0],
  ground: [0.58, 0.54, 0.46],
},

  // เงาทอดยาวและมีรายละเอียด
  shadows: {
    enabled: true,
    size: 2048,
    radius: 95,
    darkness: 0.22,
    filter: 'pcf',
    quality: 'medium',
    bias: 0.0003,
    normalBias: null,
    refreshEvery: 1,
    casterRefresh: 0.25,
  },

  // ตัวละคร มอนสเตอร์ และวัตถุที่ทอดเงา
  casters: {
    characters: true,
    monsters: true,
    props: [
      '^palm',
      '^pine$',
      '^tree$',
      '^tower(L|M)?$',
      '^house(L)?$',
      '^tent$',
      '^mast(L|M)?$',
      '^ship(L)?$',
      '^wreck$',
      '^wall(L|Win)?$',
      '^gateL?$',
      '^tBase(L|M)?$',
      '^tMidW(L|M)?$',
      '^tTop(L|M)?$',
      '^tRoof(L|M)?$',
      '^flag(H|P|N)(L)?$',
      '^platform$',
      '^pirateCastleDoor$',
      '^pirateStructureFence(Sides)?$',
      '^pirateTowerMiddle$',
      '^campLadder$',
      '^campRocks(High|Low|Ramp)$',
      '^skFence(Doorway|Fortified)?$',
      '^skChest$',
      '^skBarrel(Open)?$',
      '^skBox(Large)?(Open)?$',
      '^skTree',
      '^skTent',
      '^skStructure',
      '^pf(Pine|Tree)',
      '^b(Home|Tavern|Market|Blacksmith|Lumber|Church|Castle|Windmill|Tower|Barracks|Archery|Mine|Well)',
      '^camp(Struct|Roof|Plat)$',
      '^pirateRoof$',
    ],
    exclude:
      'fx|puff|slash|particle|spark|trail|debug|helper|gizmo|hpbar|bar$|^ph$|ring|grip|shadow',
  },

  // พื้นดินรับเงา
  receivers: {
    terrain: true,
  },
};



// ---------- แผนที่: สร้างด้วยโค้ด ----------
const GW = 183, GH = 114;
const wx = c => (c - GW / 2) * 4;
const wz = r => (GH / 2 - r) * 4;

const MAP = (() => {
  const g = Array.from({ length: GH }, () => Array(GW).fill('.'));
  const put = (c, r, ch) => { if (c >= 0 && r >= 0 && c < GW && r < GH) g[r][c] = ch; };
  const rect = (c1, r1, c2, r2, ch) => { for (let r = r1; r < r2; r++) for (let c = c1; c < c2; c++) put(c, r, ch); };
  const nz = (c, r) => Math.sin(c * 0.31 + r * 0.17) * 0.9 + Math.sin(c * 0.13 - r * 0.29 + 2) * 0.8 + Math.sin(c * 0.07 + r * 0.11 + 5) * 1.1;
  const blob = (c1, r1, c2, r2, rad, amp, ch) => {
    const mx = (c1 + c2) / 2, mr = (r1 + r2) / 2, hx = (c2 - c1) / 2 - rad, hr = (r2 - r1) / 2 - rad;
    for (let r = r1 - 3; r < r2 + 3; r++) for (let c = c1 - 3; c < c2 + 3; c++) {
      const qx = Math.abs(c + 0.5 - mx) - hx, qr = Math.abs(r + 0.5 - mr) - hr;
      const d = Math.hypot(Math.max(qx, 0), Math.max(qr, 0)) + Math.min(Math.max(qx, qr), 0) - rad;
      if (d + amp * nz(c, r) * 0.5 < 0) put(c, r, ch);
    }
  };
  const plate = (c1, r1, c2, r2, ch, nw, ne) => {
    for (let r = r1; r < r2; r++) for (let c = c1; c < c2; c++) {
      if ((c - c1) + (r - r1) < nw || (c2 - 1 - c) + (r - r1) < ne) continue;
      put(c, r, ch);
    }
  };
  const isle = (c, r, rc, rr) => blob(c - rc, r - rr, c + rc, r + rr, Math.min(rc, rr) - 1, 1.2, ',');

  blob(9, 45, 177, 91, 14, 2.4, ',');
  blob(15, 45, 172, 69, 9, 1.6, 'g');
  rect(22, 45, 166, 69, 'g');
  for (let r = 0; r < GH; r++) for (let c = 0; c < GW; c++) if (g[r][c] === 'g' && (r < 45 || r >= 69)) g[r][c] = r >= 69 ? ',' : '.';
  plate(30, 9, 104, 45, 'h', 6, 0);
  plate(107, 9, 161, 45, 'A', 0, 6);
  for (let r = 9; r < 44; r++) for (let c = 30; c < 161; c++) {
    if (c >= 100 && c <= 110) continue;
    const edge = r < 13 || (c < 34) || (c > 156);
    if (edge && nz(c, r) > 1.5) g[r][c] = '.';
  }

  // ลบลานเกาะส่วนต่อขยายด้านหลังปราสาทออก ไม่สร้างเกาะยื่นแยกเพิ่ม

  rect(104, 0, 107, 96, '.');
  [14, 55, 64, 78].forEach(r => rect(104, r, 107, r + 1, '='));

  [[86, 92], [120, 126], [144, 150]].forEach(([a, b]) => rect(a, 45, b, 46, '^'));
  [[38, 44], [82, 88], [134, 140]].forEach(([a, b]) => rect(a, 69, b, 70, '^'));

  rect(50, 88, 76, 94, 'p'); rect(62, 94, 65, 107, 'p');
  rect(82, 88, 98, 93, 'p'); rect(88, 93, 91, 105, 'p');
  rect(176, 54, 182, 57, 'p');

  isle(145, 103, 8, 6);
  isle(20, 100, 5, 4);
  isle(166, 96, 6, 4);
  isle(13, 33, 7, 6);

  return g.map(row => row.join(''));
})();

// f=ไฟล์ใต้ assets/, s=scale (อิงขนาดผู้เล่น Knight สูง 2.54 หน่วย), r=รัศมีชน, dy=ยกสูง/ต่ำ, inst=โมเดลซ้ำ
const PREFABS = {
  knight:{f:'characters/Knight.glb',s:1,char:true}, rogue:{f:'characters/Rogue.glb',s:1,char:true},
  barbarian:{f:'characters/Barbarian.glb',s:1,char:true}, mage:{f:'characters/Mage.glb',s:1,char:true},
  barrel:{f:'world/pirate/barrel.glb',s:1.1,r:.65,inst:true}, crate:{f:'world/pirate/crate.glb',s:1.2,r:.65,inst:true},
  crateB:{f:'world/pirate/crate-bottles.glb',s:1.2,r:.65,inst:true},
  palmBend:{f:'world/pirate/palm-bend.glb',s:2.2,r:.65,inst:true}, palmStr:{f:'world/pirate/palm-straight.glb',s:2.2,r:.65,inst:true},
  palmDB:{f:'world/pirate/palm-detailed-bend.glb',s:2.3,r:.65,inst:true}, palmDS:{f:'world/pirate/palm-detailed-straight.glb',s:2.3,r:.65,inst:true},
  wall:{f:'world/pirate/castle-wall.glb',s:1,r:1.2}, wallWin:{f:'world/pirate/castle-window.glb',s:1,r:1.2},
  gate:{f:'world/pirate/castle-gate.glb',s:1}, tower:{f:'world/pirate/tower-complete-large.glb',s:1,r:1.9},
  tBase:{f:'world/pirate/tower-base.glb',s:1,r:1.8}, tMidW:{f:'world/pirate/tower-middle-windows.glb',s:1},
  tTop:{f:'world/pirate/tower-top.glb',s:1}, tRoof:{f:'world/pirate/tower-roof.glb',s:1},
  roof:{f:'world/pirate/structure-roof.glb',s:1}, pirateRoof:{f:'world/pirate/structure-roof.glb',s:2.9},
  house:{f:'world/pirate/structure.glb',s:2.2,r:2.8},
  mast:{f:'world/pirate/mast.glb',s:1,r:1}, flagH:{f:'world/pirate/flag-high.glb',s:1.6},
  flagP:{f:'world/pirate/flag-pirate.glb',s:1.6}, flagN:{f:'world/pirate/flag-pennant.glb',s:1.6},
  platform:{f:'world/pirate/platform.glb',s:2.5,r:1.2},
  rockA:{f:'world/pirate/rocks-a.glb',s:1.0,r:2.0,inst:true}, rockB:{f:'world/pirate/rocks-b.glb',s:1.0,r:2.0,inst:true},
  rockC:{f:'world/pirate/rocks-c.glb',s:1.1,r:1.8,inst:true}, rockSA:{f:'world/pirate/rocks-sand-a.glb',s:1.0,r:2.0,inst:true},
  rockSB:{f:'world/pirate/rocks-sand-b.glb',s:1.0,r:2.0,inst:true}, rockSC:{f:'world/pirate/rocks-sand-c.glb',s:1.1,r:1.8,inst:true},
  grass:{f:'world/pirate/grass.glb',s:3.0,inst:true}, ship:{f:'world/pirate/ship-pirate-medium.glb',s:1.8},
  shipL:{f:'world/pirate/ship-pirate-large.glb',s:2.0}, wreck:{f:'world/pirate/ship-wreck.glb',s:1.8},
  tent:{f:'world/camp/Tent.glb',s:4.2,r:2.3}, target:{f:'world/camp/target.glb',s:3.8,r:.9},
  pine:{f:'world/camp/Tree-high.glb',s:4.4,r:.6,inst:true}, tree:{f:'world/camp/tree.glb',s:4.2,r:.6,inst:true},
  fenceE:{f:'world/camp/fence.glb',s:4,inst:true}, dock:{f:'world/pirate/structure.glb',s:1.6,inst:true},
  bridge:{f:'world/camp/bridge.glb',s:4,dy:-1.85},
  wallL:{f:'world/pirate/castle-wall.glb',s:3,r:3.6}, wallWinL:{f:'world/pirate/castle-window.glb',s:3,r:3.6},
  gateL:{f:'world/pirate/castle-gate.glb',s:3},
  towerL:{f:'world/pirate/tower-complete-large.glb',s:3,r:5.7}, towerM:{f:'world/pirate/tower-complete-large.glb',s:2.4,r:4.6},
  tBaseL:{f:'world/pirate/tower-base.glb',s:3,r:5.4}, tMidWL:{f:'world/pirate/tower-middle-windows.glb',s:3},
  tTopL:{f:'world/pirate/tower-top.glb',s:3}, tRoofL:{f:'world/pirate/tower-roof.glb',s:3},
  tBaseM:{f:'world/pirate/tower-base.glb',s:2.4,r:4.3}, tMidWM:{f:'world/pirate/tower-middle-windows.glb',s:2.4},
  tTopM:{f:'world/pirate/tower-top.glb',s:2.4}, tRoofM:{f:'world/pirate/tower-roof.glb',s:2.4},
  flagHL:{f:'world/pirate/flag-high.glb',s:2.6}, flagNL:{f:'world/pirate/flag-pennant.glb',s:2.4}, flagPL:{f:'world/pirate/flag-pirate.glb',s:2.4},
  houseL:{f:'world/pirate/structure.glb',s:2.9,r:3.8}, mastL:{f:'world/pirate/mast.glb',s:1.8,r:1.4},
  rockSAL:{f:'world/pirate/rocks-sand-a.glb',s:1.8,r:3.6,inst:true}, rockSBL:{f:'world/pirate/rocks-sand-b.glb',s:1.8,r:3.6,inst:true},
  rockSCL:{f:'world/pirate/rocks-sand-c.glb',s:1.9,r:3.2,inst:true},
  seaA:{f:'world/pirate/rocks-a.glb',s:2.4,inst:true}, seaB:{f:'world/pirate/rocks-b.glb',s:2.4,inst:true}, seaC:{f:'world/pirate/rocks-c.glb',s:2.6,inst:true},

  // ===== PIRATE — โมเดลจากชุด Pirate =====
  pirateCastleDoor:{f:'world/pirate/castle-door.glb',s:2.8},
  piratePatchGrass:{f:'world/pirate/patch-grass.glb',s:2.5,inst:true},
  piratePatchSandFoliage:{f:'world/pirate/patch-sand-foliage.glb',s:2.5,inst:true},
  piratePatchSand:{f:'world/pirate/patch-sand.glb',s:2.5,inst:true},
  piratePlatformPlanks:{f:'world/pirate/platform-planks.glb',s:2.2,inst:true},
  pirateStructureFenceSides:{f:'world/pirate/structure-fence-sides.glb',s:2.4,r:2.8},
  pirateStructureFence:{f:'world/pirate/structure-fence.glb',s:2.4,r:2.8},
  pirateTowerMiddle:{f:'world/pirate/tower-middle.glb',s:2.4},

  // ===== CAMP — โมเดลจากชุด Camp (ปรับสเกลให้ตรงกับผู้เล่น + ชิ้นส่วนต่อประกอบ) =====
  campLadder:{f:'world/camp/ladder.glb',s:4.0},
  campPatchDirt:{f:'world/camp/patch-dirt.glb',s:3.5,inst:true},
  campRocksHigh:{f:'world/camp/rocks-high.glb',s:4.2,r:2.0,inst:true},
  campRocksLow:{f:'world/camp/rocks-low.glb',s:3.8,r:1.7,inst:true},
  campRocksRamp:{f:'world/camp/rocks-ramp.glb',s:4.0},
  campStruct:{f:'world/camp/building-structure.glb',s:4.5,r:2.2},
  campPlat:{f:'world/camp/building-platform.glb',s:4.5},
  campRoof:{f:'world/camp/building-roof.glb',s:4.5},
  campFlag:{f:'world/camp/flag.glb',s:4.8,inst:true},
  campPlant:{f:'world/camp/plant.glb',s:3.4,inst:true},
  campStones:{f:'world/camp/stones.glb',s:3.6,inst:true},

  // ===== SURVIVEKIT — โมเดลจากชุด SurviveKit (ปรับจาก s:1 ที่เล็กจิ๋ว ให้สมจริงกับผู้เล่นสูง 2.54) =====
  skBarrelOpen:{f:'world/survivekit/barrel-open.glb',s:4.2,r:.6,inst:true},
  skBarrel:{f:'world/survivekit/barrel.glb',s:4.2,r:.6,inst:true},
  skBedrollFrame:{f:'world/survivekit/bedroll-frame.glb',s:4.5,inst:true},
  skBedrollPacked:{f:'world/survivekit/bedroll-packed.glb',s:4.5,inst:true},
  skBedroll:{f:'world/survivekit/bedroll.glb',s:4.5,inst:true},
  skBottleLarge:{f:'world/survivekit/bottle-large.glb',s:3.5,inst:true},
  skBottle:{f:'world/survivekit/bottle.glb',s:3.5,inst:true},
  skBoxLargeOpen:{f:'world/survivekit/box-large-open.glb',s:4.5,r:.9,inst:true},
  skBoxLarge:{f:'world/survivekit/box-large.glb',s:4.5,r:.9,inst:true},
  skBoxOpen:{f:'world/survivekit/box-open.glb',s:4.2,r:.6,inst:true},
  skBox:{f:'world/survivekit/box.glb',s:4.2,r:.6,inst:true},
  skBucket:{f:'world/survivekit/bucket.glb',s:4.0,inst:true},

  skCampfireFishingStand:{f:'world/survivekit/campfire-fishing-stand.glb',s:7.0,r:1.0},
  skCampfirePit:{f:'world/survivekit/campfire-pit.glb',s:8.5,r:1.1},
  skCampfireStand:{f:'world/survivekit/campfire-stand.glb',s:7.5},
  skChest:{f:'world/survivekit/chest.glb',s:4.5,r:.75},

  skFenceDoorway:{f:'world/survivekit/fence-doorway.glb',s:6.0,inst:true},
  skFenceFortified:{f:'world/survivekit/fence-fortified.glb',s:6.0,r:1.0,inst:true},
  skFence:{f:'world/survivekit/fence.glb',s:6.0,r:0.9,inst:true},

  skFishLarge:{f:'world/survivekit/fish-large.glb',s:4.0,inst:true},
  skFish:{f:'world/survivekit/fish.glb',s:4.0,inst:true},

  skFloorHole:{f:'world/survivekit/floor-hole.glb',s:5.0,inst:true},
  skFloorOld:{f:'world/survivekit/floor-old.glb',s:5.0,inst:true},
  skFloor:{f:'world/survivekit/floor.glb',s:5.0,inst:true},

  skGrassLarge:{f:'world/survivekit/grass-large.glb',s:4.8,inst:true},
  skGrass:{f:'world/survivekit/grass.glb',s:4.5,inst:true},

  skMetalPanelNarrow:{f:'world/survivekit/metal-panel-narrow.glb',s:4.5,inst:true},
  skMetalPanelScrewsHalf:{f:'world/survivekit/metal-panel-screws-half.glb',s:4.5,inst:true},
  skMetalPanelScrewsNarrow:{f:'world/survivekit/metal-panel-screws-narrow.glb',s:4.5,inst:true},
  skMetalPanelScrews:{f:'world/survivekit/metal-panel-screws.glb',s:4.5,inst:true},
  skMetalPanel:{f:'world/survivekit/metal-panel.glb',s:4.5,inst:true},

  skPatchGrassLarge:{f:'world/survivekit/patch-grass-large.glb',s:4.0,inst:true},
  skPatchGrass:{f:'world/survivekit/patch-grass.glb',s:4.0,inst:true},

  skResourcePlanks:{f:'world/survivekit/resource-planks.glb',s:4.5,inst:true},
  skResourceStoneLarge:{f:'world/survivekit/resource-stone-large.glb',s:5.0,r:.9,inst:true},
  skResourceStone:{f:'world/survivekit/resource-stone.glb',s:5.0,inst:true},
  skResourceWood:{f:'world/survivekit/resource-wood.glb',s:4.8,inst:true},

  skRockA:{f:'world/survivekit/rock-a.glb',s:5.5,r:1.4,inst:true},
  skRockB:{f:'world/survivekit/rock-b.glb',s:5.5,r:1.4,inst:true},
  skRockC:{f:'world/survivekit/rock-c.glb',s:5.5,r:1.4,inst:true},
  skRockFlatGrass:{f:'world/survivekit/rock-flat-grass.glb',s:3.5,inst:true},
  skRockFlat:{f:'world/survivekit/rock-flat.glb',s:3.5,inst:true},
  skRockSandA:{f:'world/survivekit/rock-sand-a.glb',s:5.5,r:1.4,inst:true},
  skRockSandB:{f:'world/survivekit/rock-sand-b.glb',s:5.5,r:1.4,inst:true},
  skRockSandC:{f:'world/survivekit/rock-sand-c.glb',s:5.5,r:1.4,inst:true},

  skSignpostSingle:{f:'world/survivekit/signpost-single.glb',s:5.5,inst:true},
  skSignpost:{f:'world/survivekit/signpost.glb',s:5.5,inst:true},

  skStructureCanvas:{f:'world/survivekit/structure-canvas.glb',s:6.0,r:1.4},
  skStructureFloor:{f:'world/survivekit/structure-floor.glb',s:6.0},
  skStructureMetalDoorway:{f:'world/survivekit/structure-metal-doorway.glb',s:6.0},
  skStructureMetalFloor:{f:'world/survivekit/structure-metal-floor.glb',s:6.0},
  skStructureMetalRoof:{f:'world/survivekit/structure-metal-roof.glb',s:6.0},
  skStructureMetalWall:{f:'world/survivekit/structure-metal-wall.glb',s:6.0},
  skStructureMetal:{f:'world/survivekit/structure-metal.glb',s:6.0},
  skStructureRoof:{f:'world/survivekit/structure-roof.glb',s:6.0},
  skStructure:{f:'world/survivekit/structure.glb',s:6.0,r:1.4},

  skTentCanvasHalf:{f:'world/survivekit/tent-canvas-half.glb',s:6.5,r:1.8},
  skTentCanvas:{f:'world/survivekit/tent-canvas.glb',s:6.5,r:1.9},
  skTent:{f:'world/survivekit/tent.glb',s:6.5,r:1.9},

  skToolAxeUpgraded:{f:'world/survivekit/tool-axe-upgraded.glb',s:4.0},
  skToolAxe:{f:'world/survivekit/tool-axe.glb',s:4.0},
  skToolHammerUpgraded:{f:'world/survivekit/tool-hammer-upgraded.glb',s:4.0},
  skToolHammer:{f:'world/survivekit/tool-hammer.glb',s:4.0},
  skToolHoeUpgraded:{f:'world/survivekit/tool-hoe-upgraded.glb',s:4.0},
  skToolHoe:{f:'world/survivekit/tool-hoe.glb',s:4.0},
  skToolPickaxeUpgraded:{f:'world/survivekit/tool-pickaxe-upgraded.glb',s:4.0},
  skToolPickaxe:{f:'world/survivekit/tool-pickaxe.glb',s:4.0},
  skToolShovelUpgraded:{f:'world/survivekit/tool-shovel-upgraded.glb',s:4.0},
  skToolShovel:{f:'world/survivekit/tool-shovel.glb',s:4.0},

  skTreeAutumnTall:{f:'world/survivekit/tree-autumn-tall.glb',s:6.2,r:.6,inst:true},
  skTreeAutumnTrunk:{f:'world/survivekit/tree-autumn-trunk.glb',s:5.5,r:.6,inst:true},
  skTreeAutumn:{f:'world/survivekit/tree-autumn.glb',s:5.8,r:.6,inst:true},
  skTreeLogSmall:{f:'world/survivekit/tree-log-small.glb',s:4.8,r:.7,inst:true},
  skTreeLog:{f:'world/survivekit/tree-log.glb',s:4.8,r:.8,inst:true},
  skTreeTall:{f:'world/survivekit/tree-tall.glb',s:6.2,r:.6,inst:true},
  skTreeTrunk:{f:'world/survivekit/tree-trunk.glb',s:5.5,r:.6,inst:true},
  skTree:{f:'world/survivekit/tree.glb',s:5.8,r:.6,inst:true},

  skWorkbenchAnvil:{f:'world/survivekit/workbench-anvil.glb',s:4.5,r:.9},
  skWorkbenchGrind:{f:'world/survivekit/workbench-grind.glb',s:4.5,r:.9},
  skWorkbench:{f:'world/survivekit/workbench.glb',s:4.5,r:.9},
};

// ===== หมู่บ้านในโซน NPC / ปราการตะวันตก — KayKit Medieval Hexagon (assets/mediavalbuid) + Platformer/SurviveKit =====
// ปรับสเกลทุกอาคารให้สัมพันธ์กันทั้งหมดและเข้ากับผู้เล่น Knight (สูง 2.54) พร้อมรัศมีชน r ตามขนาดจริง
Object.assign(PREFABS, {
  bHomeA:{f:'mediavalbuid/building_home_A_blue.gltf',s:7.5,r:3.4},
  bHomeB:{f:'mediavalbuid/building_home_B_blue.gltf',s:7.5,r:4.0},
  bTavern:{f:'mediavalbuid/building_tavern_blue.gltf',s:7.5,r:5.0},
  bMarket:{f:'mediavalbuid/building_market_blue.gltf',s:6.5,r:5.0},
  bBlacksmith:{f:'mediavalbuid/building_blacksmith_blue.gltf',s:6.8,r:4.6},
  bLumber:{f:'mediavalbuid/building_lumbermill_blue.gltf',s:6.8,r:4.8},
  bChurch:{f:'mediavalbuid/building_church_blue.gltf',s:8.2,r:5.0},
  bCastleBlue:{f:'mediavalbuid/building_castle_blue.gltf',s:7.5,r:8.8},
  bWindmill:{f:'mediavalbuid/building_windmill_blue.gltf',s:7.2,r:4.0},
  bTowerA:{f:'mediavalbuid/building_tower_A_blue.gltf',s:7.0,r:4.0},
  bTowerB:{f:'mediavalbuid/building_tower_B_blue.gltf',s:7.0,r:4.6},
  bTowerCatapult:{f:'mediavalbuid/building_tower_catapult_blue.gltf',s:6.8,r:4.0},
  bBarracks:{f:'mediavalbuid/building_barracks_blue.gltf',s:7.2,r:5.8},
  bArchery:{f:'mediavalbuid/building_archeryrange_blue.gltf',s:6.8,r:5.8},
  bMine:{f:'mediavalbuid/building_mine_blue.gltf',s:6.8,r:6.0},
  bWell:{f:'mediavalbuid/building_well_blue.gltf',s:4.8,r:1.9},
  pfFlowers:{f:'world/platform/flowers.glb',s:3.2,inst:true},
  pfFlowersT:{f:'world/platform/flowers-tall.glb',s:3.0,inst:true},
  pfHedge:{f:'world/platform/hedge.glb',s:4.0,r:0.9,inst:true},
  pfHedgeC:{f:'world/platform/hedge-corner.glb',s:4.0,r:0.9,inst:true},
  pfSign:{f:'world/platform/sign.glb',s:3.8,inst:true},
  pfFence:{f:'world/platform/fence-straight.glb',s:4.0,r:0.85,inst:true},
  pfFenceC:{f:'world/platform/fence-corner.glb',s:4.0,r:0.85,inst:true},
  pfFenceLow:{f:'world/platform/fence-low-straight.glb',s:4.0,inst:true},
  pfFenceLowC:{f:'world/platform/fence-low-corner.glb',s:4.0,inst:true},
  pfMushrooms:{f:'world/platform/mushrooms.glb',s:3.0,inst:true},
  pfPlant:{f:'world/platform/plant.glb',s:3.2,inst:true},
  pfStones:{f:'world/platform/stones.glb',s:3.8,inst:true},
  pfGrass:{f:'world/platform/grass.glb',s:3.5,inst:true},
  pfRocks:{f:'world/platform/rocks.glb',s:4.0,r:1.3,inst:true},
  campPatchGrass:{f:'world/camp/patch-grass.glb',s:4.0,inst:true},
  pfPine:{f:'world/platform/tree-pine.glb',s:4.8,r:.6,inst:true},
  pfPineS:{f:'world/platform/tree-pine-small.glb',s:4.0,r:.5,inst:true},
  pfTree:{f:'world/platform/tree.glb',s:4.4,r:.6,inst:true},
});

const MON_DIR = {blob:'monster/blob/',big:'monster/big/',fly:'monster/flying/'};
const MON_FACE = 0;
const SIZE = {npc:.6,mini:.7,large:.95,sub:1.8,boss:3};
const MON = {
  mush:['blob','Mushnub',SIZE.npc,0,.5], npcPink:['blob','PinkBlob',SIZE.npc,0,.5],
  npcGreen:['blob','GreenBlob',SIZE.npc,0,.5], cat:['blob','Cat',SIZE.npc,0,.4],
  dog:['blob','Dog',SIZE.npc,0,.4], chicken:['blob','Chicken',SIZE.npc,0,.4],
  pink:['blob','PinkBlob',SIZE.mini], gblob:['blob','GreenBlob',SIZE.mini], fish:['blob','Fish',SIZE.mini],
  birb:['blob','Birb',SIZE.mini], pigeon:['blob','Pigeon',SIZE.mini], spiky:['blob','GreenSpikyBlob',SIZE.mini],
  mushE:['blob','Mushnub_Evolved',SIZE.mini], cactoro:['blob','Cactoro',SIZE.mini], alien:['blob','Alien',SIZE.mini],
  orcB:['blob','Orc',SIZE.mini], ninjaB:['blob','Ninja',SIZE.mini], wizard:['blob','Wizard',SIZE.mini],
  ghost:['fly','Ghost',SIZE.mini,1], ghostSkull:['fly','Ghost_Skull',SIZE.mini,1], demonF:['fly','Demon',SIZE.mini,1],
  hywirl:['fly','Hywirl',SIZE.mini,1], squidle:['fly','Squidle',SIZE.mini,1], glub:['fly','Glub',SIZE.mini,.8],
  goleling:['fly','Goleling',SIZE.mini,.8],
  yeti:['big','Yeti',SIZE.large], orcL:['big','Orc',SIZE.large], ninjaL:['big','Ninja',SIZE.large],
  cactoroL:['big','Cactoro',SIZE.large], alienL:['big','Alien',SIZE.large], frog:['big','Frog',SIZE.large],
  bunny:['big','Bunny',SIZE.large], monkroose:['big','Monkroose',SIZE.large],
  demon:['big','Demon',SIZE.sub], blueDemon:['big','BlueDemon',SIZE.sub],
  alpakingE:['fly','Alpaking_Evolved',SIZE.sub*.8,1.8], armabeeE:['fly','Armabee_Evolved',SIZE.sub*.8,1.8],
  golelingE:['fly','Goleling_Evolved',SIZE.sub*.8,1.5], dragonE:['fly','Dragon_Evolved',SIZE.sub,2.2],
  kingMush:['big','MushroomKing',SIZE.boss*1.1], dino:['big','Dino',SIZE.boss],
  orcSkull:['big','Orc_Skull',SIZE.boss*.95], tribal:['big','Tribal',SIZE.boss*.9],
};
for (const [k,[d,n,s,hv,r]] of Object.entries(MON))
  PREFABS[k]={f:MON_DIR[d]+n+'.gltf',s,mon:true,fo:MON_FACE,hover:hv||0,...(r?{r}:{})};

const MOB_AI = {
  rogue:{aggro:4.5,leash:8,hp:60}, barbarian:{aggro:6,leash:10,hp:120},
  dummy:{aggro:16.5,leash:27,hp:250}, speed:3.5,turn:10,respawn:3,
};
const T=(aggro,leash,hp,speed,reach)=>({aggro,leash,hp,speed,reach});
Object.assign(MOB_AI,{
  pink:T(4,8,30),gblob:T(4,8,35),fish:T(3.5,7,25),birb:T(4.5,8,30),pigeon:T(4.5,8,30),
  spiky:T(5,9,70),mushE:T(5,9,90),cactoro:T(5,9,80),alien:T(5,9,75),orcB:T(5,9,90),
  ninjaB:T(5.5,10,110),wizard:T(6,10,100),ghost:T(5.5,10,90),ghostSkull:T(6,10,110),
  demonF:T(6,11,130),hywirl:T(5.5,10,100),squidle:T(5.5,10,100),glub:T(5,9,80),goleling:T(5,9,140),
  yeti:T(6.5,11,220),orcL:T(6,10.5,170),ninjaL:T(6.5,11,160),cactoroL:T(6,10.5,150),
  alienL:T(6,10.5,150),frog:T(5.5,10,140),bunny:T(5.5,10,130),monkroose:T(6,10.5,160),
  demon:T(8,13,700,3,2.6),blueDemon:T(8,13,700,3,2.6),
  alpakingE:T(8,14,500,3.2,2.4),armabeeE:T(8,14,500,3.2,2.4),
  golelingE:T(8,14,550,3,2.4),dragonE:T(9,15,900,3.2,2.8),
  kingMush:T(9,15,2500,2.6,3.8),dino:T(9,15,1500,3.2,3.4),
  orcSkull:T(9,15,1400,3,3.2),tribal:T(9,15,1300,3,3.2),
});

// ===== ตัวช่วยวางรั้ว พุ่มหญ้า ทางเดินหิน แปลงดอกไม้ แถวสิ่งของ และการหันหน้าตามเป้าหมาย =====
const face = (x, z, tx, tz) => +Math.atan2(tx - x, tz - z).toFixed(2);
const CORNER_ROT = { nw: -Math.PI/2, ne: 0, se: Math.PI/2, sw: Math.PI };
function tileRect(x1, z1, x2, z2, straight, corner, gaps = {}) {
  const o = [], step = 4;
  const skip = (arr, v) => arr && arr.some(g => Math.abs(v - g) < 1.5);
  o.push(
    [corner, x1, z2, CORNER_ROT.nw],
    [corner, x2, z2, CORNER_ROT.ne],
    [corner, x2, z1, CORNER_ROT.se],
    [corner, x1, z1, CORNER_ROT.sw]
  );
  for (let x = x1 + step; x <= x2 - step + 0.01; x += step) {
    if (!skip(gaps.n, x)) o.push([straight, x, z2, 0]);
    if (!skip(gaps.s, x)) o.push([straight, x, z1, Math.PI]);
  }
  for (let z = z1 + step; z <= z2 - step + 0.01; z += step) {
    if (!skip(gaps.e, z)) o.push([straight, x2, z, Math.PI/2]);
    if (!skip(gaps.w, z)) o.push([straight, x1, z, -Math.PI/2]);
  }
  return o;
}
const hedgeRect = (x1, z1, x2, z2, gaps) => tileRect(x1, z1, x2, z2, 'pfHedge', 'pfHedgeC', gaps);
const fenceRect = (x1, z1, x2, z2, gaps, low = false) => tileRect(x1, z1, x2, z2, low ? 'pfFenceLow' : 'pfFence', low ? 'pfFenceLowC' : 'pfFenceC', gaps);
const hedgeLineX = (x1, x2, z, rot = 0) => { const o=[]; for (let x=x1; x<=x2+0.01; x+=4) o.push(['pfHedge', x, z, rot]); return o; };
const hedgeLineZ = (x, z1, z2, rot = Math.PI/2) => { const o=[]; for (let z=z1; z<=z2+0.01; z+=4) o.push(['pfHedge', x, z, rot]); return o; };
const fenceLineX = (x1, x2, z, rot = 0, k = 'pfFence') => { const o=[]; for (let x=x1; x<=x2+0.01; x+=4) o.push([k, x, z, rot]); return o; };
const fenceLineZ = (x, z1, z2, rot = Math.PI/2, k = 'pfFence') => { const o=[]; for (let z=z1; z<=z2+0.01; z+=4) o.push([k, x, z, rot]); return o; };
const palisadeX = (x1, x2, z, doorXs = [], rot = 0) => {
  const o = [];
  for (let x = x1; x <= x2 + 0.01; x += 3) {
    o.push([doorXs.some(d => Math.abs(x - d) < 1.2) ? 'skFenceDoorway' : 'skFenceFortified', x, z, rot]);
  }
  return o;
};
const palisadeZ = (x, z1, z2, doorZs = [], rot = Math.PI/2) => {
  const o = [];
  for (let z = z1; z <= z2 + 0.01; z += 3) {
    o.push([doorZs.some(d => Math.abs(z - d) < 1.2) ? 'skFenceDoorway' : 'skFenceFortified', x, z, rot]);
  }
  return o;
};
const stoneLine = (x1, z1, x2, z2, step = 3.6) => {
  const len = Math.hypot(x2 - x1, z2 - z1), n = Math.max(1, Math.round(len / step));
  const rot = Math.atan2(x2 - x1, z2 - z1);
  return Array.from({ length: n + 1 }, (_, j) => { const t = n === 0 ? 0 : j / n; return ['pfStones', +(x1 + (x2 - x1) * t).toFixed(2), +(z1 + (z2 - z1) * t).toFixed(2), rot]; });
};
const flowerLine = (x1, z1, x2, z2, step = 3.2, tall = false) => {
  const len = Math.hypot(x2 - x1, z2 - z1), n = Math.max(1, Math.round(len / step));
  return Array.from({ length: n + 1 }, (_, j) => { const t = n === 0 ? 0 : j / n; return [tall ? 'pfFlowersT' : 'pfFlowers', +(x1 + (x2 - x1) * t).toFixed(2), +(z1 + (z2 - z1) * t).toFixed(2), 0]; });
};
const propRow = (k, x1, z1, x2, z2, n, h = 0) => Array.from({ length: n }, (_, j) => {
  const t = n === 1 ? 0 : j / (n - 1);
  return [k, +(x1 + (x2 - x1) * t).toFixed(2), +(z1 + (z2 - z1) * t).toFixed(2), h];
});

// ===== ปราสาทหินฝั่งตะวันตก (Boss / Dungeon Fortress): ลานกลางโล่ง จัดของเป็นแถวชิดกำแพงสมมาตร =====
function castle(cx,cz) {
  const o=[],add=(k,x,z,h,t,dy)=>o.push([k,cx+x,cz+z,h,t,dy]);
  const push=arr=>arr.forEach(a=>o.push([a[0],cx+a[1],cz+a[2],a[3],a[4],a[5]]));
  const S=6;
  for(const s of [-1,1]) for(let x=9;x<=33;x+=S) add('wallL',s*x,-24,Math.PI);
  add('gateL',0,-24,Math.PI);
  for(let x=-33;x<=33;x+=S) add(Math.abs(x)<6?'wallWinL':'wallL',x,24,0);
  for(const s of [-1,1]) for(let z=-18;z<=18;z+=S) add('wallL',s*36,z,Math.PI/2);
  for(const sx of [-1,1]) for(const sz of [-1,1]) add('towerL',sx*36,sz*24,0);
  for(const s of [-1,1]) add('towerM',s*21,-28,0);
  for(const s of [-1,1]) {
    const x=s*18,z=10;
    add('tBaseL',x,z,0,undefined,0); add('tMidWL',x,z,0,undefined,6);
    add('tTopL',x,z,0,undefined,12); add('tRoofL',x,z,0,undefined,20.34);
  }
  // ธง & คบไฟคู่หน้าประตู + แนวหินทางเดินเข้ากลางลานบอส
  for(const s of [-1,1]) {
    add('flagHL',s*10,-19,0);
    add('skCampfirePit',s*10,-15,0);
    add('flagPL',s*29,-16,0);
    add('skBedroll',s*27,-12,face(s*27,-12,0,-12));
    add('flagNL',s*12,-31,Math.PI);
    add('skCampfirePit',s*12,-36,0);
  }
  push(stoneLine(0,-40,0,-10,3.8));
  push(hedgeLineX(-20,-12,-14,Math.PI));
  push(hedgeLineX(12,20,-14,Math.PI));
  // ปีกกำแพงไม้ต่อสนิทหน้าประตู (เว้นทางเข้ากลางกว้าง 26 หน่วย)
  push(palisadeX(-33,-15,-30,[],0));
  push(palisadeX(15,33,-30,[],0));
  add('skSignpost',-15,-36,face(-15,-36,0,-58));
  // มุมเสบียง NW จัดเป็นแถวชิดกำแพง
  push(propRow('barrel',-30,19,-22,19,3,0));
  push(propRow('crate',-30,15,-22,15,3,0));
  add('skChest',-29,9,Math.PI/2);
  // มุมช่างตีเหล็ก NE จัดเป็นแถวชิดกำแพง
  add('skWorkbenchAnvil',28,18,-Math.PI/2);
  add('skWorkbenchGrind',28,13,-Math.PI/2);
  add('skWorkbench',28,8,-Math.PI/2);
  add('skBucket',24,13,0);
  add('barrel',24,18,0);
  return o;
}
function lighthouse(x,z){
  return [['tBaseM',x,z,0],['tMidWM',x,z,0,undefined,4.8],['tTopM',x,z,0,undefined,9.6],['tRoofM',x,z,0,undefined,16.27]];
}
const at=(k,tag,pts)=>pts.map(([x,z,h=Math.PI])=>[k,x,z,h,tag]);
const pack=(cx,cz,...m)=>m.map(([k,dx,dz,h=Math.PI])=>[k,cx+dx,cz+dz,h,'mob']);
const mobAt=(k,pts)=>at(k,'mob',pts);
const npcs=(k,pts)=>at(k,'npc',pts);
const npcTo=(k,x,z,tx,tz)=>[[k,x,z,Math.atan2(tx-x,tz-z),'npc']];
const line=(k,x1,z1,x2,z2,n,h=0)=>Array.from({length:n},(_,j)=>{const t=n===1?0:j/(n-1);return[k,x1+(x2-x1)*t,z1+(z2-z1)*t,h];});
const ring=(k,cx,cz,r,n,a0=0)=>Array.from({length:n},(_,j)=>{const a=a0+j*Math.PI*2/n;return[k,cx+Math.cos(a)*r,cz+Math.sin(a)*r,a*1.7];});
// ต่อปะติดปะต่อแผงตลาดไม้ (structure-canvas + structure-roof สูง 3.0)
const stall=(x,z,h=0)=>[['skStructureCanvas',x,z,h],['skStructureRoof',x,z,h,undefined,3.0]];
// ต่อปะติดปะต่อหอสังเกตการณ์ไม้ (campStruct + campPlat + campRoof)
const watchtower=(x,z,h=0)=>[['campStruct',x,z,h],['campPlat',x,z,h,undefined,4.5],['campRoof',x,z,h,undefined,6.75]];

const CASTLE=[-12,108];
const WEST_TOWN=[-134,122];
const TOWN=[168,118];
const ARENA=[132,0];

const PATHS=[
  [[-262,6],[300,6]],
  [[-12,6],[-12,60],[-12,84]],
  [[-12,66],[-60,66],[-60,170],[62,170]],
  [[-60,122],[-134,122]],
  [[62,170],[106,170],[106,112],[168,112]],
  [[126,6],[126,100],[168,100],[168,112]],[[222,6],[222,100],[168,100]],
  [[-202,6],[-202,-46]],[[-26,6],[-26,-46]],[[182,6],[182,-46]],
  [[-202,-86],[300,-86]],
  [[-26,-46],[-26,-126]],[[-112,-86],[-112,-126]],
];

const KEEPOUT=[
  [-92,44,50,146],[-230,56,-56,184],
  [66,52,272,186],
  [76,-32,186,32],[228,-30,270,38],[-266,-12,-226,46],[-278,-24,-220,26],
  [-172,-152,-60,-96],[-44,-152,28,-96],[330,-8,364,18],
  [-330,-20,-278,48],[278,-24,326,30],
  [196,-200,232,-168],
];
const RINGS=[[CASTLE[0],CASTLE[1],'#c0392b',9],[ARENA[0],ARENA[1],'#e67e22',6]];

// ===== หมู่บ้านปราสาทตะวันออก (East Citadel Castle Village — จัดระเบียบสมมาตร รั้ว/พุ่มหญ้าต่อสนิทเป็นลานๆ) =====
const TX=TOWN[0],TZ=TOWN[1];
const TOWN_PROPS=[
  // --- NPC เควสหลักที่ลานกลาง ---
  ['mage',TX,TZ-4,Math.PI,'npc'],

  // --- ปราสาทหลัก & หอคอยขนาบ + สวนพุ่มหญ้าสมมาตรหน้าปราสาท ---
  ['bCastleBlue',168,168,Math.PI],
  ['bTowerB',146,168,Math.PI], ['bTowerB',190,168,Math.PI],
  ['flagHL',158,154,0], ['flagHL',178,154,0],
  ['skCampfirePit',158,149,0], ['skCampfirePit',178,149,0],
  ['skChest',152,158,Math.PI/2], ['skChest',184,158,-Math.PI/2],
  // สวนพุ่มหญ้ารูปตัว L ต่อสนิทซ้าย-ขวา
  ...hedgeLineX(148,156,154,Math.PI), ['pfHedgeC',144,154,CORNER_ROT.sw], ...hedgeLineZ(144,158,158,-Math.PI/2),
  ...hedgeLineX(180,188,154,Math.PI), ['pfHedgeC',192,154,CORNER_ROT.se], ...hedgeLineZ(192,158,158,Math.PI/2),
  ...flowerLine(148,157,156,157,3.5,true), ...flowerLine(180,157,188,157,3.5,true),
  // ถนนหินหน้าปราสาทตรงสู่บ่อน้ำและประตูใต้
  ...stoneLine(168,154,168,138,3.8),
  ...stoneLine(168,124,168,86,3.8),
  ...stoneLine(148,124,160,124,3.8), ...stoneLine(176,124,188,124,3.8),

  // --- ลานกลางเมือง & บ่อน้ำ (เว้นกว้างโล่งสำหรับรับเควส & ลากมอน) ---
  ['bWell',168,132,0],
  ['pfFenceLowC',160,136,CORNER_ROT.nw], ['pfFenceLowC',176,136,CORNER_ROT.ne],
  ['pfFenceLowC',160,128,CORNER_ROT.sw], ['pfFenceLowC',176,128,CORNER_ROT.se],
  ['pfFlowers',161,135,0], ['pfFlowers',175,135,0], ['pfFlowers',161,129,0], ['pfFlowers',175,129,0],
  ['skSignpost',158,100,face(158,100,168,68)], ['pfSign',178,100,face(178,100,168,68)],

  // --- ย่านตะวันตก: โบสถ์ (ล้อมรั้วพุ่มหญ้าต่อสนิท) ---
  ['bChurch',130,156,Math.PI],
  ...hedgeRect(120,144,140,164,{s:[128,132]}),
  ...stoneLine(130,138,130,148,3.4),
  ...flowerLine(124,148,124,156,4.0,false), ...flowerLine(136,148,136,156,4.0,false),

  // --- ย่านตลาด (แผงคู่เรียงตรง + แถวลัง/ถังเป็นระเบียบ) ---
  ['bMarket',134,128,Math.PI/2],
  ...stall(118,124,Math.PI/2), ...stall(118,134,Math.PI/2),
  ...stoneLine(124,120,124,138,3.6),
  ...propRow('barrel',113,121,113,129,3,0),
  ...propRow('crate',113,131,113,139,3,0),
  ...propRow('skBox',130,118,138,118,3,0),

  // --- ย่านบ้านพักฝั่งตะวันตก (รั้วไม้ต่อสนิทเป็นลานเดียว + แถวดอกไม้) ---
  ['bHomeA',90,136,Math.PI/2], ['bHomeB',90,156,Math.PI/2],
  ...fenceRect(80,126,98,166,{e:[138,154]}),
  ...flowerLine(84,130,94,130,3.5,false), ...flowerLine(84,162,94,162,3.5,false),
  ['bTowerCatapult',86,174,Math.PI/4], ['flagNL',95,172,0],

  // --- ย่านโรงเตี๊ยม (เฉลียงรั้วไม้ต่อสนิทรูปตัว L) ---
  ['bTavern',204,150,-Math.PI/2],
  ...fenceLineX(196,208,138,Math.PI), ['pfFenceC',212,138,CORNER_ROT.se], ...fenceLineZ(212,142,158,Math.PI/2),
  ['skCampfirePit',199,143,0], ['skCampfireStand',199,143,0],
  ...propRow('barrel',203,140,209,140,3,0),
  ['skBedroll',196,148,face(196,148,199,143)], ['skBedroll',196,152,face(196,152,199,143)],

  // --- ย่านโรงตีเหล็ก (รั้วไม้ต่อสนิท + โต๊ะช่างเรียงแถวตรง) ---
  ['bBlacksmith',204,122,-Math.PI/2],
  ...fenceRect(192,112,216,132,{w:[120],s:[204]}),
  ['skWorkbenchAnvil',197,118,Math.PI/2], ['skWorkbenchGrind',197,123,Math.PI/2], ['skWorkbench',197,128,Math.PI/2],
  ['skResourceStoneLarge',211,116,0], ['skResourceStone',211,122,0], ['skBucket',201,116,0],

  // --- บ้านริมปราสาท NE (แนวพุ่มหญ้าหน้าบ้านสมมาตร) ---
  ['bHomeA',216,170,Math.PI],
  ...hedgeLineX(208,212,162,Math.PI), ...hedgeLineX(220,224,162,Math.PI),
  ...flowerLine(208,165,212,165,3.5,false), ...flowerLine(220,165,224,165,3.5,false),

  // --- ฟาร์มกังหันลม & บ้านพักตะวันออก (รั้วไม้ต่อสนิท + แถวทุ่งหญ้า/ดอกไม้) ---
  ['bWindmill',240,158,-Math.PI/2], ['bHomeB',240,136,-Math.PI/2],
  ...fenceRect(228,126,252,166,{w:[138,154]}),
  ...flowerLine(232,146,248,146,3.5,true),
  ...propRow('grass',232,162,248,162,4,0),

  // --- โรงเลื่อยตะวันออก (แนวไม้ซุงเรียงขนานหลังรั้วไม้) ---
  ['bLumber',244,114,-Math.PI/2],
  ...fenceLineX(232,252,104,Math.PI),
  ...propRow('skTreeLog',234,110,234,118,3,Math.PI/2),
  ...propRow('skResourcePlanks',238,108,248,108,3,0),

  // --- กำแพงไม้ปราการใต้ต่อสนิท + ซุ้มประตู (เว้นช่องทางเดิน/ทางลาดทุกเส้น 100%) ---
  ['bTowerA',106,80,Math.PI], ['bTowerA',242,80,Math.PI],
  ...palisadeX(100,115,68,[],0),
  ...palisadeX(137,155,68,[],0),
  ...palisadeX(181,211,68,[],0),
  ...palisadeX(233,248,68,[],0),
  ['bBarracks',146,82,0], ['flagNL',154,88,0],
  ['bArchery',190,82,0],
  // แนวเป้าธนู 3 เป้าเรียงตรงหลังรั้วเตี้ยต่อสนิท
  ...fenceLineX(180,200,92,0,'pfFenceLow'),
  ['target',182,95,0], ['target',190,95,0], ['target',198,95,0],
  ['skCampfirePit',168,84,0], ['skBedroll',162,82,face(162,82,168,84)], ['skBedroll',174,82,face(174,82,168,84)],

  // --- แนวต้นไม้เรียงแถวตรงเป็นระเบียบรอบขอบหมู่บ้าน ---
  ...propRow('pfPine',76,78,76,162,6,0),
  ...propRow('skTreeAutumnTall',104,174,160,174,4,0),
  ...propRow('skTreeTall',180,178,244,178,4,0),
  ...propRow('pfPine',262,78,262,162,6,0),

  // --- ชาวบ้าน (NPC เป็นมิตร) ---
  ...at('npcPink','npc',[[176,124,Math.PI]]), ...at('chicken','npc',[[158,124,0]]),
  ...at('dog','npc',[[190,114,0]]), ...at('cat','npc',[[148,128,0]]),
  ...at('npcGreen','npc',[[160,144,0]]), ...at('mush','npc',[[182,138,0]]),
];

// ===== หมู่บ้านปราการตะวันตก (West Fortress Castle Village — จัดระเบียบสมมาตร รั้ว/พุ่มหญ้าต่อสนิท) =====
const WX=WEST_TOWN[0],WZ=WEST_TOWN[1];
const WEST_TOWN_PROPS=[
  // --- NPC เควส/ชาวบ้าน ---
  ['rogue',WX+4,WZ-8,Math.PI,'npc'],
  ...at('npcGreen','npc',[[WX-10,WZ-2,Math.PI/2]]), ...at('mush','npc',[[WX+12,WZ+4,-Math.PI/2]]),
  ...at('dog','npc',[[WX-6,WZ-16,0]]), ...at('chicken','npc',[[WX+16,WZ-12,0]]),

  // --- ลานกลางหมู่บ้าน & ทางหินกากบาท ---
  ['bWell',WX,WZ,0],
  ['pfFenceLowC',WX-8,WZ+4,CORNER_ROT.nw], ['pfFenceLowC',WX+8,WZ+4,CORNER_ROT.ne],
  ['pfFenceLowC',WX-8,WZ-4,CORNER_ROT.sw], ['pfFenceLowC',WX+8,WZ-4,CORNER_ROT.se],
  ...stoneLine(WX,72,WX,114,3.8),
  ...stoneLine(WX,130,WX,144,3.6),
  ...stoneLine(WX+12,WZ,WX+44,WZ,3.8),
  ['skSignpost',WX+18,WZ-18,face(WX+18,WZ-18,WX,72)], ['pfSign',WX-16,WZ-18,face(WX-16,WZ-18,WX,72)],

  // --- โรงเตี๊ยม (ล้อมพุ่มหญ้าต่อสนิท) ---
  ['bTavern',-148,152,Math.PI],
  ...hedgeRect(-160,140,-136,160,{s:[-148]}),
  ['skCampfirePit',-148,144,0], ['skCampfireStand',-148,144,0],
  ...propRow('barrel',-156,144,-156,154,3,0),
  ['skBedroll',-140,144,face(-140,144,-148,144)], ['skBedroll',-140,148,face(-140,148,-148,144)],

  // --- บ้านพักเหนือ (ล้อมรั้วไม้ต่อสนิท) ---
  ['bHomeA',-118,152,Math.PI],
  ...fenceRect(-126,142,-110,162,{s:[-118]}),
  ...flowerLine(-122,145,-114,145,3.5,false),

  // --- บ้านพักฝั่งตะวันตก (รั้วไม้ต่อสนิทเป็นลานเดียว + แถวดอกไม้) ---
  ['bHomeA',-172,130,Math.PI/2], ['bHomeB',-172,102,Math.PI/2],
  ...fenceRect(-182,92,-162,140,{e:[104,128]}),
  ...flowerLine(-178,96,-166,96,3.5,false), ...flowerLine(-178,136,-166,136,3.5,true),

  // --- โรงตีเหล็กตะวันออก (รั้วไม้ต่อสนิท + โต๊ะช่างเรียงตรง) ---
  ['bBlacksmith',-94,142,-Math.PI/2],
  ...fenceRect(-102,132,-86,152,{w:[142],s:[-94]}),
  ['skWorkbenchAnvil',-99,135,face(-99,135,-99,122)], ['skWorkbenchGrind',-94,135,face(-94,135,-94,122)],
  ['skResourceStone',-89,141,0], ['skBucket',-89,136,0],

  // --- เหมือง/ทางเข้าดันเจี้ยนฝั่งตะวันตกเฉียงเหนือ ---
  ['bMine',-202,154,0],
  ...palisadeZ(-214,144,162,[],-Math.PI/2),
  ...propRow('skResourceStone',-192,148,-192,158,3,0),
  ...propRow('skTreeLog',-208,142,-198,142,3,0),
  ['skCampfirePit',-196,146,0],

  // --- แผงตลาดคู่เรียงตรง + ค่ายนักผจญภัยหลังรั้วไม้ (เต็นท์และที่นอนหันเข้าหากองไฟ) ---
  ...stall(-154,102,0), ...stall(-144,102,0),
  ...propRow('barrel',-158,97,-150,97,3,0),
  ...propRow('crate',-146,97,-138,97,3,0),
  ['tent',-114,92,face(-114,92,-108,98)], ['skTentCanvas',-102,92,face(-102,92,-108,98)],
  ...fenceLineX(-120,-96,84,Math.PI),
  ['skCampfirePit',-108,98,0], ['skBedroll',-104,98,face(-104,98,-108,98)], ['skBedroll',-112,98,face(-112,98,-108,98)],

  // --- กำแพงไม้ปราการใต้ต่อสนิท + หอคอย (เว้นทางเข้ากลางกว้าง 26 หน่วย) ---
  ['bTowerB',-184,80,Math.PI], ['bTowerA',-84,80,Math.PI],
  ...watchtower(-208,102,face(-208,102,WX,72)),
  ...palisadeX(-180,-147,72,[],0),
  ...palisadeX(-121,-88,72,[],0),

  // --- แนวต้นไม้เรียงแถวตรงรอบขอบที่ราบสูงตะวันตก ---
  ...propRow('pfPine',-228,82,-228,162,6,0),
  ...propRow('skTreeAutumnTall',-204,176,-78,176,7,0),
  ...propRow('pfPine',36,78,36,162,6,0),
];

const PLACE=[
  // ===== ปราสาทหินตะวันตก =====
  ...castle(CASTLE[0],CASTLE[1]),
  ...npcTo('chicken',6,58,CASTLE[0],84),

  // ===== หมู่บ้านปราการตะวันตก (ข้างปราสาทหิน) =====
  ...WEST_TOWN_PROPS,

  // ===== เมือง NPC / ปราสาทตะวันออก =====
  ...TOWN_PROPS,

  // ===== ลานทดสอบสกิล =====
  ['barbarian',ARENA[0],ARENA[1],Math.PI,'dummy'],
  ['target',102,-21,Math.PI],['target',132,-24,Math.PI],['target',162,-21,Math.PI],['target',96,21,Math.PI],['target',168,21,Math.PI],
  ['tent',186,-36,face(186,-36,179,-32)],['skCampfirePit',179,-32,0],['barrel',177,-36,0],['crate',181,-40,face(181,-40,179,-32)],
  ...npcTo('dog',177,-27,ARENA[0],ARENA[1]),...npcTo('mush',33,18,0,2),

  // ===== ค่ายตะวันออก (เต็นท์และที่นอนหันเข้าหากองไฟ) =====
  ['tent',250,18,face(250,18,246,-4)],['tent',252,-24,face(252,-24,246,-4)],['skCampfirePit',246,-4,0],
  ['skBedroll',242,-2,face(242,-2,246,-4)],['skBedroll',250,-6,face(250,-6,246,-4)],
  ['flagPL',240,36,0],['barrel',266,17,face(266,17,246,-4)],['crate',254,-8,face(254,-8,246,-4)],

  // ===== ป่าตะวันตก (เต็นท์หันเข้าหากองไฟกลางค่าย) =====
  ['tent',-250,30,face(-250,30,-244,22)],['tent',-238,12,face(-238,12,-244,22)],['skCampfirePit',-244,22,0],
  ['skBedroll',-247,20,face(-247,20,-244,22)],['skBedroll',-241,24,face(-241,24,-244,22)],
  ['barrel',-244,16,0],['platform',-258,-18,face(-258,-18,-244,22)],['crate',-254,-10,face(-254,-10,-244,22)],

  // ===== ทุ่งกลาง (ป้ายหันรับผู้เล่นจากจุดเกิด) =====
  ['skSignpost',-22,22,face(-22,22,0,0)], ['pfFlowers',-10,14,0], ['pfFlowersT',12,12,0.5], ['pfStones',0,10,0],

  // ===== ชายหาด + ท่าเรือ (เต็นท์หันหน้าออกทางถนน/ท่าเรือ) =====
  ['houseL',-150,-104,Math.PI],['pirateRoof',-150,-104,Math.PI,undefined,6.38],['barrel',-130,-100,0],['crate',-124,-102,0],['crateB',-118,-100,0],
  ['houseL',150,-104,Math.PI],['pirateRoof',150,-104,Math.PI,undefined,6.38],['barrel',130,-100,0],['crate',124,-102,0],['crateB',170,-100,0],
  ['barrel',-34,-108,0],['crate',-28,-110,0],['barrel',20,-106,0],['crate',24,-110,0],
  ['tent',250,-70,face(250,-70,250,-86)],['skCampfirePit',250,-77,0],['barrel',243,-73,face(243,-73,250,-77)],['crate',257,-73,face(257,-73,250,-77)],
  ...npcTo('npcGreen',-60,-100,-112,-128),...npcTo('mush',90,-100,-8,-128),
  ['mastL',-160,-127,0],['mastL',-72,-127,0],['mastL',-160,-145,0],['mastL',-72,-145,0],['flagPL',-150,-127,0],['flagPL',-82,-127,0],
  ['barrel',-98,-132,0],['crate',-92,-136,0],['crateB',-130,-136,0],['barrel',-136,-130,0],
  ['mastL',-36,-127,0],['mastL',20,-127,0],['mastL',-36,-141,0],['flagPL',-24,-127,0],['flagPL',8,-127,0],['barrel',0,-134,0],['crate',-20,-136,0],
  ['mastL',340,10,0],['mastL',356,10,0],['flagPL',348,10,0],['barrel',346,18,0],
  ['ship',-124,-178,0],['shipL',-98,-176,0],['ship',-20,-166,0],['shipL',6,-168,0],
  ['wreck',90,-160,.5],['shipL',356,-14,Math.PI/2],['ship',-350,-30,Math.PI/2],

  // ===== เกาะเล็ก + หินกลางทะเล (เต็นท์หันเข้าหาเกาะหลักและกองไฟ) =====
  ...lighthouse(214,-184),
  ['seaB',192,-176,0],['seaA',238,-192,1],['seaC',198,-202,2],['seaA',230,-168,3],['palmDS',204,-176,0],['grass',224,-182,0],['grass',208,-194,1],
  ['palmDS',-286,-172,0],['seaB',-298,-178,0],['seaA',-276,-168,2],
  ['palmStr',298,-156,0],['seaB',306,-160,1],['rockSAL',290,-152,0],
  ['tent',-314,96,face(-314,96,-260,96)],['skCampfirePit',-306,96,0],['barrel',-306,91,0],['crate',-319,100,face(-319,100,-306,96)],['palmDB',-310,104,0],['rockSBL',-322,90,1],
  ['seaA',-344,-20,0],['seaB',-352,70,1],['seaC',-340,150,2],['seaA',-346,-110,3],['seaB',330,-100,1],['seaC',346,60,2],
  ['seaA',-250,-200,0],['seaC',-40,-212,1],['seaB',110,-226,2],['seaA',300,-232,3],['seaB',-90,-222,4],['seaC',340,170,5],['seaA',-330,200,6],
  ['seaB',-300,-120,2],['seaA',260,-130,1],['seaB',-200,-190,3],['seaC',150,-200,0],
];

// ===== จัดกลุ่มป่า โขดหิน และโอเอซิสแบบเจาะจงเป็นกระจุกๆ ตามขอบเกาะและรอบโซนมอนเกิด (ไม่สุ่ม!) =====
(() => {
  const cellOf = (x, z) => {
    const c = Math.floor((x + GW * 2) / 4), r = Math.floor((GH * 2 - z) / 4);
    return (c < 0 || r < 0 || c >= GW || r >= GH) ? '.' : MAP[r][c];
  };
  const nearPath = (x, z, pad = 6) => PATHS.some(pl => {
    for (let k = 0; k < pl.length - 1; k++) {
      const [ax, az] = pl[k], [bx, bz] = pl[k + 1], dx = bx - ax, dz = bz - az;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / ((dx * dx + dz * dz) || 1)));
      if (Math.hypot(x - (ax + dx * t), z - (az + dz * t)) < (CFG.pathW || 5) + pad) return true;
    }
    return false;
  });
  const blocked = (x, z, pad = 1.6) => PLACE.some(([k, px, pz]) => {
    const pr = PREFABS[k] && PREFABS[k].r ? PREFABS[k].r : 0;
    return pr > 0 && Math.hypot(x - px, z - pz) < pr + pad;
  });
  const placedHere = [];
  const tryPut = (k, x, z, h, want, minEdge = 3, pad = 1.0) => {
    const rx = +(x).toFixed(1), rz = +(z).toFixed(1);
    if (cellOf(rx, rz) !== want) return false;
    if (minEdge > 0) {
      for (const [dx, dz] of [[minEdge,0],[-minEdge,0],[0,minEdge],[0,-minEdge]]) {
        if (cellOf(rx + dx, rz + dz) !== want) return false;
      }
    }
    const r = PREFABS[k] && PREFABS[k].r ? PREFABS[k].r : 0;
    if (nearPath(rx, rz, r > 0 ? 5.5 : 3.5)) return false;
    if (Math.hypot(rx, rz) < 16) return false;
    if (r > 0) {
      if (blocked(rx, rz, r + pad)) return false;
      if (placedHere.some(([pk, px, pz]) => {
        const pr = PREFABS[pk] && PREFABS[pk].r ? PREFABS[pk].r : 0;
        return pr > 0 && Math.hypot(rx - px, rz - pz) < pr + r + 0.6;
      })) return false;
    }
    placedHere.push([k, rx, rz, h]);
    return true;
  };

  // รูปแบบกลุ่มป่าเจาะจง 3 แบบ (ไม่สุ่ม): ต้นหลักตรงกลาง + ต้นรองเรียงโค้ง + ตอ/หิน + ดอกไม้/เห็ด/หญ้าติดโคน
  const FOREST_TYPES = [
    ['pfPine', 'skTreeAutumnTall', 'pfPineS', 'skRockA', 'skTreeTrunk', 'pfMushrooms', 'pfFlowersT'],
    ['skTreeTall', 'pine', 'skTreeAutumn', 'skRockB', 'skTreeLogSmall', 'pfPlant', 'pfFlowers'],
    ['pine', 'skTreeAutumnTall', 'pfTree', 'pfRocks', 'skTreeAutumnTrunk', 'pfMushrooms', 'pfGrass'],
  ];
  const forestClump = (cx, cz, want, idx, aimX = 0, aimZ = 0) => {
    const [tMain, tLeft, tRight, rock, wood, underA, underB] = FOREST_TYPES[idx % FOREST_TYPES.length];
    const dir = Math.atan2(aimX - cx, aimZ - cz);
    const sx = Math.sin(dir), sz = Math.cos(dir);   // ด้านหน้ากลุ่ม (หันเข้าหาลาน/ทางเดิน)
    const rx = Math.cos(dir), rz = -Math.sin(dir);  // ด้านข้างซ้าย-ขวา
    tryPut(tMain, cx, cz, dir, want, 3, 1.2);
    tryPut(tLeft, cx - rx * 6.5 - sx * 2.5, cz - rz * 6.5 - sz * 2.5, dir + 0.2, want, 3, 1.0);
    tryPut(tRight, cx + rx * 6.5 - sx * 2.5, cz + rz * 6.5 - sz * 2.5, dir - 0.2, want, 3, 1.0);
    tryPut(rock, cx - rx * 3.8 + sx * 3.2, cz - rz * 3.8 + sz * 3.2, dir + 0.5, want, 2, 0.8);
    tryPut(wood, cx + rx * 4.0 + sx * 2.8, cz + rz * 4.0 + sz * 2.8, dir + Math.PI / 2, want, 2, 0.6);
    tryPut(underA, cx - rx * 2.2 - sx * 1.4, cz - rz * 2.2 - sz * 1.4, dir, want, 2, 0.2);
    tryPut(underB, cx + rx * 2.4 + sx * 1.6, cz + rz * 2.4 + sz * 1.6, dir, want, 2, 0.2);
    tryPut('skPatchGrassLarge', cx + sx * 1.2, cz + sz * 1.2, dir, want, 2, 0.1);
  };

  // กลุ่มโอเอซิสชายหาดแบบเจาะจง: มะพร้าว 3 ต้นเรียงโค้ง + หินทราย + หญ้าชายหาด
  const palmClump = (cx, cz, idx, aimX = 0, aimZ = 0) => {
    const dir = Math.atan2(aimX - cx, aimZ - cz);
    const sx = Math.sin(dir), sz = Math.cos(dir), rx = Math.cos(dir), rz = -Math.sin(dir);
    const pA = idx % 2 ? 'palmStr' : 'palmDS', pB = idx % 2 ? 'palmDB' : 'palmBend';
    tryPut(pA, cx, cz, dir, ',', 3, 1.0);
    tryPut(pB, cx - rx * 6.0 - sx * 1.8, cz - rz * 6.0 - sz * 1.8, dir + 0.35, ',', 3, 0.8);
    tryPut('palmDS', cx + rx * 6.0 - sx * 1.8, cz + rz * 6.0 - sz * 1.8, dir - 0.35, ',', 3, 0.8);
    tryPut(idx % 2 ? 'skRockSandA' : 'skRockSandB', cx - rx * 3.5 + sx * 3.2, cz - rz * 3.5 + sz * 3.2, dir, ',', 2, 0.7);
    tryPut('skGrassLarge', cx + rx * 3.2 + sx * 2.4, cz + rz * 3.2 + sz * 2.4, dir, ',', 2, 0.2);
    tryPut('piratePatchSandFoliage', cx + sx * 1.0, cz + sz * 1.0, dir, ',', 2, 0.1);
  };

  // กลุ่มโขดหินตกแต่งมุมขอบหน้าผา
  const rockClump = (cx, cz, want, idx, aimX = 0, aimZ = 0) => {
    const dir = Math.atan2(aimX - cx, aimZ - cz);
    const sx = Math.sin(dir), sz = Math.cos(dir), rx = Math.cos(dir), rz = -Math.sin(dir);
    tryPut(want === ',' ? 'rockSA' : 'rockB', cx, cz, dir, want, 3, 1.0);
    tryPut(want === ',' ? 'skRockSandC' : 'skRockC', cx - rx * 4.2 + sx * 1.5, cz - rz * 4.2 + sz * 1.5, dir + 0.4, want, 2, 0.8);
    tryPut(want === ',' ? 'skRockSandB' : 'campRocksLow', cx + rx * 4.2 + sx * 1.5, cz + rz * 4.2 + sz * 1.5, dir - 0.4, want, 2, 0.8);
    tryPut(want === ',' ? 'grass' : 'pfPlant', cx + sx * 3.2, cz + sz * 3.2, dir, want, 2, 0.2);
  };

  // 1) ขอบเกาะฝั่งเหนือ — รอบขอบที่ราบสูงตะวันตก ('h') และตะวันออก ('A')
  [[-228,168],[-204,174],[-176,176],[-140,176],[-100,176],[-68,176],[-32,174],[4,174],[32,174],
   [-230,136],[-230,96],[-226,68],[-204,64],[-46,62],[24,62],[36,142],[36,102]].forEach(([x,z],i) => forestClump(x, z, 'h', i, -12, 118));
  [[80,172],[112,174],[144,176],[188,176],[224,176],[256,172],
   [262,144],[262,108],[262,78],[76,146],[76,112],[76,80]].forEach(([x,z],i) => forestClump(x, z, 'A', i + 1, 168, 118));

  // 2) ขอบทุ่งกลาง ('g') — เชิงหน้าผาเหนือ & ขอบใต้เหนือชายหาด (หันหน้าเข้าหาถนนกลาง)
  [[-236,36],[-200,36],[-160,36],[-120,36],[-80,36],[18,36],[86,36],[154,36],[196,36],[238,36]].forEach(([x,z],i) => forestClump(x, z, 'g', i, x, 6));
  [[-236,-36],[-188,-36],[-140,-36],[-92,-36],[-54,-36],[18,-36],[88,-36],[134,-36],[218,-36],[262,-36]].forEach(([x,z],i) => forestClump(x, z, 'g', i + 1, x, 6));

  // 3) โซนมอนเกิดฝั่งซ้าย (-300, 12) — กลุ่มป่าล้อมขอบซ้าย/เหนือ/ใต้ เว้นกลางโล่งไว้สู้
  [[-288,32],[-288,-10],[-282,-30],[-256,-34],[-262,36]].forEach(([x,z],i) => forestClump(x, z, 'g', i, -270, 6));
  [[-318,36],[-322,12],[-318,-18]].forEach(([x,z],i) => palmClump(x, z, i, -290, 6));
  [[-312,-34],[-274,40]].forEach(([x,z],i) => rockClump(x, z, 'g', i, -290, 6));

  // 4) โซนมอนเกิดฝั่งขวา (300, 12) & ทุ่งตะวันออก (262, 0) — กลุ่มป่าล้อมขอบนอก เว้นลานสู้โล่ง
  [[296,32],[298,-26],[274,36],[276,-34],[228,34],[226,-34]].forEach(([x,z],i) => forestClump(x, z, 'g', i + 2, 268, 6));
  [[312,30],[314,-16]].forEach(([x,z],i) => rockClump(x, z, 'g', i + 1, 286, 6));

  // 5) โซนทุ่งมอนสเตอร์ (-100, -6) — กลุ่มป่าและโขดหินเป็นจุดๆ รอบขอบโซน ไม่ขวางถนนและลานตีมอน
  [[-168,26],[-162,-26],[-56,28],[-52,-28]].forEach(([x,z],i) => forestClump(x, z, 'g', i, -100, -6));
  [[-132,34],[-76,-34],[-142,-36],[-64,34]].forEach(([x,z],i) => rockClump(x, z, 'g', i, -100, -6));

  // 6) โซนทดสอบสกิล (132, 0) — กลุ่มป่าประดับมุมด้านหลังเป้าซ้อม
  [[88,-32],[172,-34]].forEach(([x,z],i) => forestClump(x, z, 'g', i + 1, 132, 0));

  // 7) ชายหาด (0, -120) และขอบเกาะทรายรอบนอก (',') — โอเอซิสมะพร้าวและโขดหินทรายเรียงเป็นกลุ่มๆ หันหน้าเข้าหาทาง/ทะเล
  [[-274,-66],[-230,-66],[-180,-66],[-132,-66],[-84,-66],[-46,-66],[16,-66],[66,-66],[112,-66],[156,-66],[208,-66],[276,-66],
   [-268,-106],[-216,-106],[-172,-106],[196,-106],[244,-106],[282,-106]].forEach(([x,z],i) => palmClump(x, z, i, x, -86));
  [[-288,-84],[-246,-112],[-104,-112],[40,-108],[82,-108],[226,-114],[294,-86]].forEach(([x,z],i) => rockClump(x, z, ',', i, x, -86));

  PLACE.push(...placedHere);
})();

// ปิดการสุ่มกระจัดกระจายทั้งหมด — ทุกชิ้นจัดวางเป็นกลุ่มและหันทิศอย่างตั้งใจ
const SCATTER=[];

const ZONES=[
  {name:'โซนบอส (ปราสาทหิน)',x:CASTLE[0],z:CASTLE[1],r:62},
  {name:'หมู่บ้านปราการตะวันตก',x:WEST_TOWN[0],z:WEST_TOWN[1],r:92},
  {name:'หมู่บ้านปราสาทตะวันออก (NPC)',x:TOWN[0],z:TOWN[1],r:100},
  {name:'แม่น้ำกลาง',x:56,z:0,r:30},
  {name:'โซนทดสอบสกิล',x:ARENA[0],z:ARENA[1],r:62},
  {name:'ทุ่งตะวันออก',x:262,z:0,r:56},
  {name:'จุดเกิดมอนสเตอร์ฝั่งซ้าย',x:-300,z:12,r:58},
  {name:'จุดเกิดมอนสเตอร์ฝั่งขวา',x:300,z:12,r:58},
  {name:'ทุ่งมอนสเตอร์',x:-100,z:-6,r:80},
  {name:'ชายหาด',x:0,z:-120,r:100},
];

