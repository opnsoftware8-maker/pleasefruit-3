// ===== src/config/lighting-config.js — แสง ท้องฟ้า และเงา (LIGHTING_CONFIG) =====
// ส่งไฟล์นี้ไฟล์เดียวให้ Claude Mobile เมื่อต้องการปรับ: ท้องฟ้า PNG, มุมดวงอาทิตย์, ความสว่าง, เงา, รายชื่อโมเดลที่ทอดเงา
const LIGHTING_CONFIG = {
  enabled: true,

  brightness: 1.12,
  debug: false,

  // ท้องฟ้าจากภาพ PNG — ใส่ path ภาพที่ image เพื่อเปิดใช้ (null = ใช้ท้องฟ้าที่โค้ดสร้างเหมือนเดิม)
  sky: {
    image: 'assets/sky/file_0000000011288207bde778a9ee0a3f6d.png',  // null = ใช้ท้องฟ้าที่โค้ดสร้าง
    mode: 'panorama',              // ภาพของคุณเป็นพาโนรามา 360° (2:1) | 'backdrop' = ภาพวาดแบนทั่วไป
    yaw: 55,                       // หมุนภาพซ้าย-ขวา (องศา): 55 = ดวงอาทิตย์ในภาพมาอยู่ฝั่งขวาของจอ / 0 = ดวงอาทิตย์อยู่นอกจอทางขวา
    pitchScale: 4,                 // [panorama] บีบภาพแนวตั้ง: กล้องเห็นท้องฟ้าแค่แถบบนสุดของจอ (~11°) → 1 = ตามจริง / 4 = เห็นเมฆ+ดวงอาทิตย์
    pitchOffset: 3,                // [panorama] เลื่อนภาพขึ้น(+)/ลง(-) เป็นองศา — ให้แถบทองของภาพตรงกับขอบฟ้าจริง
    span: 140, bottom: -4,         // [backdrop เท่านั้น] ภาพกว้างกี่องศา / ขอบล่างของภาพอยู่กี่องศาเหนือขอบฟ้า
    tint: [0.98, 1.02, 1.16],
    brightness: 1.16,
    sunGlow: 0,                    // 0–1 เพิ่มแสงเรืองทับ ตรงตำแหน่งดวงอาทิตย์ตามมุมแสงที่ตั้งไว้ด้านล่าง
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
