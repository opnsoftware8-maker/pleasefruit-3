// ===== src/config/settings.js — ค่าตั้งต้นหลักของเกม (CFG) =====
// ส่งไฟล์นี้ไฟล์เดียวให้ Claude Mobile เมื่อต้องการปรับ: ความเร็วเดิน/วิ่ง, กล้อง, Stamina, Dash, จอ, HP ผู้เล่น, Stats, แอนิเมชัน
// หมายเหตุ: ค่าอาวุธและสกิล (CFG.combat) แยกอยู่ที่ src/config/combat-config.js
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
  anims: [
    'characters/Rig_Medium_General.glb',
    'characters/Rig_Medium_MovementBasic.glb',
    'characters/Rig_Medium_MovementAdvanced.glb',
    'weapon/Rig_Medium_CombatMelee.glb',
    'characters/Rig_Medium_CombatRanged.glb'
  ],   // CombatRanged = ท่าสำรอง Ranged_Magic_Raise/Shoot ของสกิลดาบ (ยืนยันแล้วว่ามีในโฟลเดอร์ characters/)

  // ===== Stamina + Dash (อ่านโดย src/core/stamina.js — ลบบล็อกนี้ได้ จะใช้ค่าเริ่มต้นในเกมแทน) =====
  stamina: {
    max: 1000,          // Stamina สูงสุด
    regen: 28,          // ฟื้นต่อวินาที
    regenDelay: 0.31,   // หน่วงหลังใช้ก่อนเริ่มฟื้น (วินาที)
    dashCost: 15,       // Dash 1 ครั้งกินเท่าไร (100 → Dash ติดกันได้ 4 ครั้ง)
    hud: { left: 16, top: 52, width: 190, height: 12 },   // ตำแหน่งแถบ (px)
  },
  // ===== จอ: แนวนอน + เต็มจอ (อ่านโดย src/core/display.js) =====
  display: {
    landscape: true,          // มือถือแนวตั้ง → ขึ้นข้อความให้หมุนเครื่อง และพักเกมไว้ (คอมพิวเตอร์ไม่โดน)
    fullscreen: 'auto',       // 'auto' = เข้าเต็มจอเองตอนแตะ/กดครั้งแรก | 'button' = เฉพาะปุ่มมุมขวาบน/กด F | false = ปิด
    lockOrientation: true,    // ล็อกแนวนอนตอนเต็มจอ (ใช้ได้บน Android/Chrome; iPhone ไม่รองรับ)
    button: true,             // ปุ่มเต็มจอ ⛶ มุมขวาบน
  },
  // ===== ผู้เล่น: HP + สถิติ (อ่านโดย src/systems/health.js) =====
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
  // ===== สถิติผู้เล่น (อ่านโดย src/systems/player-stats.js + src/systems/player-stats-ui.js) =====
  playerStats: {
    pointsPerLevel: 3,   // แต้มต่อเลเวลที่เพิ่ม (Level 1 = 0 แต้ม) → แต้มรวม = (Level - 1) × 3
    perPoint: { staminaMax: 5, meleeDamage: 5, maxHp: 5, fruitDamage: 5, swordDamage: 5 },
    // อาวุธไหนนับเป็นสถิติอะไร: 'melee' (หมัด/อาวุธประชิดทั่วไป) หรือ 'sword' — อาวุธที่ไม่อยู่ในลิสต์นับเป็น melee
    weaponClass: { dagger: 'melee', dualAxe: 'melee', sword: 'sword' },
    debugLevelUp: true,  // true = มีปุ่มทดสอบ "Lv +1" ในหน้า Stats (ยังไม่มีระบบ EXP) — ปิดเป็น false ก่อนปล่อยจริง
    more: { right: 10, top: 56 },   // ตำแหน่งปุ่ม More (px) — ใต้ปุ่มเต็มจอมุมขวาบน
  },
  // วิ่ง: เดินปกติ = speed ด้านบน, วิ่ง = speed × mult (1.5 = เร็วขึ้น 50%)
  run: {
    mult: 1.5,
    keys: ['ShiftLeft', 'ShiftRight'],   // กดค้างเพื่อวิ่ง (คีย์บอร์ด)
    button: true,                        // ปุ่ม RUN บนจอ (กดสลับเปิด/ปิด) สำหรับมือถือ
    staminaPerSec: 0,                    // วิ่งกิน Stamina ต่อวินาที (0 = ไม่กิน)
  },
  // ระบบแอนิเมชัน: เพิ่ม/แก้ท่าได้ที่ states (ดูตัวอย่างโครงสร้างใน src/core/animations.js ตรง ANIM_STATES)
  animSystem: {
    blend: 0.1,          // ความนุ่มของการเปลี่ยนท่า (มาก = เปลี่ยนเร็ว)
    debugKeys: false,    // true = กด 1-9 ทดสอบท่า hit/death/interact/pickup/throw/useItem/spawn/idleAlt, 0 = รีเซ็ต
    states: {            // ตัวอย่าง: ปรับความเร็วท่าเดิน → walk: { clip: [/^Walking_A$/i], loop: true, speed: 1.2 },
    },
  },
  dash: {
    distance: 10,       // ระยะพุ่ง (หน่วยโลก) — ปรับให้สมดุลกับสเกลเกาะและ speed=12
    duration: 0.22,     // เวลาพุ่ง (วินาที)
    keys: ['Space'],    // ปุ่ม Dash บนคีย์บอร์ด (Shift ใช้วิ่ง)
    delay: 0.25,        // หน่วงก่อน Dash ครั้งถัดไป (วินาที)
    buffer: 0.15,       // กดล่วงหน้าได้ (วินาที)
    iframe: 0.18,       // อมตะช่วงต้น Dash (player.invuln)
    fovKick: 4,         // กล้องซูมออกตอนพุ่ง (องศา) 0 = ปิด
    lean: 0.3,          // เอนตัวไปข้างหน้า (เรเดียน) ตอน Dash เมื่อไม่มีท่า Dodge — 0 = ปิด
  },
};
