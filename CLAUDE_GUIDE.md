# คู่มือแก้ไขโค้ดแบบเฉพาะจุด (Claude AI Mobile Guide)

โปรเจกต์ถูกแยกจากไฟล์ใหญ่ 4 ไฟล์ ออกเป็นไฟล์เล็ก ๆ ที่ทำงานแยกกันชัดเจน เพื่อให้อัปโหลด **แค่ 1–2 ไฟล์** ไปให้ Claude AI บนมือถือแก้หรือเพิ่มฟีเจอร์ได้ โดยไม่กระทบส่วนอื่นของเกม

---

## โครงสร้างโฟลเดอร์ใหม่

```text
index.html                  ลำดับการโหลด <script> ทั้งหมด
game.js                     ตัวเชื่อมระบบหลัก (สั้นและอ่านง่าย)

src/
├── config/                 ตั้งค่าและข้อมูลโลก
│   ├── settings.js         ความเร็ว กล้อง Stamina/Dash/Run การแสดงผล
│   ├── combat-config.js    override อาวุธ, Hotbar, ค่าพลังสกิล Z/X
│   ├── lighting-config.js  ตั้งค่าแสง เงา และสีท้องฟ้า
│   ├── map-data.js         แผนที่ ASCII (MAP) และขนาดช่อง
│   ├── prefabs.js          รายชื่อโมเดล 3D ตัวละคร/สิ่งของ/บ้าน
│   ├── monsters.js         รายชื่อมอนสเตอร์ ขนาด และค่าพลัง AI (MOB_AI)
│   ├── zones.js            ชื่อโซน, เส้นถนน (PATHS), พื้นที่กันต้นไม้ (KEEPOUT), วงสี (RINGS)
│   └── world/              สิ่งของที่วางบนแผนที่
│       ├── helpers.js      ฟังก์ชันช่วยวางของ (tileRect, fenceLineX, castle ฯลฯ)
│       ├── east-town.js    เมืองตะวันออก (TOWN_PROPS)
│       ├── west-town.js    เมืองตะวันตก (WEST_TOWN_PROPS)
│       ├── main-props.js   พร็อพหลัก มอนสเตอร์ และ NPC ทั่วเกาะ (PLACE)
│       └── clumps.js       กลุ่มต้นไม้ ปาล์ม หิน และ SCATTER
│
├── combat/                 ระบบต่อสู้และอาวุธ
│   ├── weapons.js          นิยามอาวุธ คอมโบ และท่าโจมตี (CombatData)
│   ├── combat-core.js      แกนกลาง Hotbar, การถืออาวุธ, คอมโบ, ตัวรันสกิล Z/X
│   └── skills/             สกิลพิเศษแบบ Plugin (แยก 1 สกิล = 1 ไฟล์)
│       ├── sword-cast.js   ตัวช่วยท่าร่ายของสกิลดาบ
│       ├── sonic-dash.js   Dagger Z — Sonic Dash
│       ├── slash-barrage.js Dagger X — Slash Barrage
│       ├── piercing-beam.js Sword Z — Piercing Beam
│       ├── crescent-wave.js Sword X — Crescent Wave
│       ├── storm-cyclone.js Dual Axe Z — Cyclone Storm
│       └── radial-burst.js Dual Axe X — Slash Burst
│
├── effects/                เอฟเฟกต์ภาพของสกิล (Plugin Registry)
│   ├── fx-core.js          แกนกลางและระบบลงทะเบียน SkillFX.register(...)
│   ├── fx-basic.js         เอฟเฟกต์พื้นฐาน + Dagger (dashBoom, barrage, hitSpark, lockRing, finisher)
│   ├── fx-sword.js         เอฟเฟกต์ดาบ (beam, explosion, crescent)
│   └── fx-axe.js           เอฟเฟกต์ขวานคู่ (storm, radialBurst, chargeRing, slam)
│
├── core/                   ระบบพื้นฐานของเกม
│   ├── events.js           ตัวส่ง Event กลาง (Events)
│   ├── display.js          เต็มจอ / บังคับแนวนอนมือถือ
│   ├── camera.js           กล้องตามตัวละคร + ทำของบังกล้องให้โปร่งใส
│   ├── terrain.js          สร้างพื้น 3D, ความสูง, ถนน, รั้วขอบผา, ทะเล
│   ├── collision.js        เช็กการชนสิ่งของ/สะพาน/หน้าผา + expandScatter
│   ├── loader.js           โหลดโมเดล .glb/.gltf พร้อม cache
│   ├── animations.js       ระบบแอนิเมชันผู้เล่นและมอนสเตอร์
│   ├── input.js            จอยสติ๊กมือถือ + คีย์บอร์ด
│   ├── stamina.js          Stamina, Dash, Run, ฝุ่น, stun/knock
│   └── mob-ai.js           AI มอนสเตอร์ (idle / chase / return)
│
├── systems/                ระบบเสริม & UI
│   ├── health.js           HP, ตาย, เกิดใหม่, แถบเลือด
│   ├── lighting.js         ไฟ เงา และอัปเดตกรอบเงาตามกล้อง
│   ├── sunset-sky.js       ท้องฟ้าไล่สี
│   ├── player-stats.js     สถิติและโบนัสดาเมจ
│   ├── player-stats-ui.js  ปุ่ม More + หน้าต่างสถิติ
│   ├── skill-ui.js         ปุ่มสกิล Z/X บนจอ
│   └── debug.js            เครื่องมือดีบัก
│
└── world/
    └── camp.js             ข้อมูล/สคริปต์แคมป์
```

---

## ตารางลัด: อยากแก้อะไร → โหลดไฟล์ไหนส่งให้ Claude Mobile

| งานที่ต้องการแก้/เพิ่ม | ไฟล์ที่ต้องอัปโหลด |
| --- | --- |
| ปรับความเร็วเดิน / วิ่ง / Dash / กล้อง / Stamina | `src/config/settings.js` |
| ปรับดาเมจ/ระยะ/คอมโบอาวุธเดิม | `src/combat/weapons.js` (+ `src/config/combat-config.js` ถ้ามี override) |
| **เพิ่มอาวุธใหม่** | `src/combat/weapons.js` + `src/config/combat-config.js` |
| แก้สกิล Z ของ Dagger (Sonic Dash) | `src/combat/skills/sonic-dash.js` |
| แก้สกิล X ของ Dagger (Slash Barrage) | `src/combat/skills/slash-barrage.js` |
| แก้สกิล Z ของ Sword (Piercing Beam) | `src/combat/skills/piercing-beam.js` |
| แก้สกิล X ของ Sword (Crescent Wave) | `src/combat/skills/crescent-wave.js` |
| แก้สกิล Z ของ Dual Axe (Cyclone Storm) | `src/combat/skills/storm-cyclone.js` |
| แก้สกิล X ของ Dual Axe (Slash Burst) | `src/combat/skills/radial-burst.js` |
| **เพิ่มสกิลใหม่** | ตัวอย่างสกิล 1 ไฟล์ (เช่น `sonic-dash.js`) + `src/combat/combat-core.js` แล้วเพิ่ม `<script>` 1 บรรทัดใน `index.html` |
| แก้เอฟเฟกต์ภาพของดาบ / ขวาน / พื้นฐาน | `src/effects/fx-sword.js` / `fx-axe.js` / `fx-basic.js` |
| **เพิ่มเอฟเฟกต์ภาพใหม่** | `src/effects/fx-core.js` + สร้างไฟล์ใหม่ลงทะเบียนด้วย `SkillFX.register(...)` และเพิ่ม `<script>` ใน `index.html` |
| เพิ่ม/แก้มอนสเตอร์, ขนาด, ค่า HP/AI | `src/config/monsters.js` |
| แก้ผังเมืองตะวันออก / ตะวันตก | `src/config/world/east-town.js` / `west-town.js` |
| ย้ายของ/มอน/NPC ทั่วเกาะ | `src/config/world/main-props.js` |
| แก้กลุ่มต้นไม้/หิน | `src/config/world/clumps.js` |
| แก้แผนที่ ASCII เกาะ | `src/config/map-data.js` |
| แก้แสง เงา ท้องฟ้า | `src/config/lighting-config.js` (+ `src/systems/lighting.js` หรือ `sunset-sky.js`) |
| แก้พฤติกรรม AI มอนสเตอร์ | `src/core/mob-ai.js` |
| แก้ Stamina / Dash / ผลัก / สตัน | `src/core/stamina.js` |
| แก้ระบบ HP / ตาย / เกิดใหม่ | `src/systems/health.js` |
| แก้ปุ่มสกิลมือถือ Z/X | `src/systems/skill-ui.js` |

---

## Prompt สำเร็จรูปสำหรับวางใน Claude AI Mobile

```text
นี่คือไฟล์เดียวจากเกม Babylon.js แบบ Vanilla JS (ไม่ใช้ import/export และไม่มี build step)
กรุณาแก้เฉพาะสิ่งที่ขอ โดย:
1. คงชื่อตัวแปร Global และรูปแบบการลงทะเบียนเดิมไว้ (เช่น Combat.registerSpecial / SkillFX.register / window.*Mod)
2. อย่าลบหรือเปลี่ยนชื่อฟังก์ชันสาธารณะที่ไฟล์อื่นเรียกใช้
3. ส่งโค้ดทั้งไฟล์กลับมาให้พร้อมวางทับไฟล์เดิมได้ทันที

สิ่งที่ต้องการแก้: [ระบุตรงนี้]
```

## กฎสำคัญสำหรับไฟล์สกิลใหม่ (`src/combat/skills/*.js`)

- ลงทะเบียนผ่าน `Combat.registerSpecial('ชื่อสกิล', { def, start, update?, tick?, dispose? })`
- ถ้าไม่ใช้ `h.startTimeline(...)` และมี `update(s, dt, p, h)` ต้องใส่ `skillType: 'ชื่อสกิล'` ไว้ในออบเจกต์ `s` ที่ส่งให้ `h.setSpecial(s)` เพื่อให้ตัวรันใน `combat-core.js` เรียก `update` ถูกไฟล์
- เพิ่มแท็ก `<script src="src/combat/skills/ชื่อไฟล์.js"></script>` ใน `index.html` หลัง `src/combat/combat-core.js`
