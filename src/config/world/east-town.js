// ===== src/config/world/east-town.js — หมู่บ้านปราสาทตะวันออก (East Citadel Castle Village) =====
// ส่งไฟล์นี้ไฟล์เดียวให้ Claude Mobile เมื่อต้องการแก้/เพิ่มสิ่งของ อาคาร หรือ NPC ในหมู่บ้านตะวันออก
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
  ...hedgeLineX(148,156,154,Math.PI), ['pfHedgeC',144,154,CORNER_ROT.sw], ...hedgeLineZ(144,158,158,-Math.PI/2),
  ...hedgeLineX(180,188,154,Math.PI), ['pfHedgeC',192,154,CORNER_ROT.se], ...hedgeLineZ(192,158,158,Math.PI/2),
  ...flowerLine(148,157,156,157,3.5,true), ...flowerLine(180,157,188,157,3.5,true),
  ...stoneLine(168,154,168,138,3.8),
  ...stoneLine(168,124,168,86,3.8),
  ...stoneLine(148,124,160,124,3.8), ...stoneLine(176,124,188,124,3.8),

  // --- ลานกลางเมือง & บ่อน้ำ ---
  ['bWell',168,132,0],
  ['pfFenceLowC',160,136,CORNER_ROT.nw], ['pfFenceLowC',176,136,CORNER_ROT.ne],
  ['pfFenceLowC',160,128,CORNER_ROT.sw], ['pfFenceLowC',176,128,CORNER_ROT.se],
  ['pfFlowers',161,135,0], ['pfFlowers',175,135,0], ['pfFlowers',161,129,0], ['pfFlowers',175,129,0],
  ['skSignpost',158,100,face(158,100,168,68)], ['pfSign',178,100,face(178,100,168,68)],

  // --- ย่านตะวันตก: โบสถ์ ---
  ['bChurch',130,156,Math.PI],
  ...hedgeRect(120,144,140,164,{s:[128,132]}),
  ...stoneLine(130,138,130,148,3.4),
  ...flowerLine(124,148,124,156,4.0,false), ...flowerLine(136,148,136,156,4.0,false),

  // --- ย่านตลาด ---
  ['bMarket',134,128,Math.PI/2],
  ...stall(118,124,Math.PI/2), ...stall(118,134,Math.PI/2),
  ...stoneLine(124,120,124,138,3.6),
  ...propRow('barrel',113,121,113,129,3,0),
  ...propRow('crate',113,131,113,139,3,0),
  ...propRow('skBox',130,118,138,118,3,0),

  // --- ย่านบ้านพักฝั่งตะวันตก ---
  ['bHomeA',90,136,Math.PI/2], ['bHomeB',90,156,Math.PI/2],
  ...fenceRect(80,126,98,166,{e:[138,154]}),
  ...flowerLine(84,130,94,130,3.5,false), ...flowerLine(84,162,94,162,3.5,false),
  ['bTowerCatapult',86,174,Math.PI/4], ['flagNL',95,172,0],

  // --- ย่านโรงเตี๊ยม ---
  ['bTavern',204,150,-Math.PI/2],
  ...fenceLineX(196,208,138,Math.PI), ['pfFenceC',212,138,CORNER_ROT.se], ...fenceLineZ(212,142,158,Math.PI/2),
  ['skCampfirePit',199,143,0], ['skCampfireStand',199,143,0],
  ...propRow('barrel',203,140,209,140,3,0),
  ['skBedroll',196,148,face(196,148,199,143)], ['skBedroll',196,152,face(196,152,199,143)],

  // --- ย่านโรงตีเหล็ก ---
  ['bBlacksmith',204,122,-Math.PI/2],
  ...fenceRect(192,112,216,132,{w:[120],s:[204]}),
  ['skWorkbenchAnvil',197,118,Math.PI/2], ['skWorkbenchGrind',197,123,Math.PI/2], ['skWorkbench',197,128,Math.PI/2],
  ['skResourceStoneLarge',211,116,0], ['skResourceStone',211,122,0], ['skBucket',201,116,0],

  // --- บ้านริมปราสาท NE ---
  ['bHomeA',216,170,Math.PI],
  ...hedgeLineX(208,212,162,Math.PI), ...hedgeLineX(220,224,162,Math.PI),
  ...flowerLine(208,165,212,165,3.5,false), ...flowerLine(220,165,224,165,3.5,false),

  // --- ฟาร์มกังหันลม & บ้านพักตะวันออก ---
  ['bWindmill',240,158,-Math.PI/2], ['bHomeB',240,136,-Math.PI/2],
  ...fenceRect(228,126,252,166,{w:[138,154]}),
  ...flowerLine(232,146,248,146,3.5,true),
  ...propRow('grass',232,162,248,162,4,0),

  // --- โรงเลื่อยตะวันออก ---
  ['bLumber',244,114,-Math.PI/2],
  ...fenceLineX(232,252,104,Math.PI),
  ...propRow('skTreeLog',234,110,234,118,3,Math.PI/2),
  ...propRow('skResourcePlanks',238,108,248,108,3,0),

  // --- กำแพงไม้ปราการใต้ต่อสนิท + ซุ้มประตู ---
  ['bTowerA',106,80,Math.PI], ['bTowerA',242,80,Math.PI],
  ...palisadeX(100,115,68,[],0),
  ...palisadeX(137,155,68,[],0),
  ...palisadeX(181,211,68,[],0),
  ...palisadeX(233,248,68,[],0),
  ['bBarracks',146,82,0], ['flagNL',154,88,0],
  ['bArchery',190,82,0],
  ...fenceLineX(180,200,92,0,'pfFenceLow'),
  ['target',182,95,0], ['target',190,95,0], ['target',198,95,0],
  ['skCampfirePit',168,84,0], ['skBedroll',162,82,face(162,82,168,84)], ['skBedroll',174,82,face(174,82,168,84)],

  // --- แนวต้นไม้รอบขอบหมู่บ้าน ---
  ...propRow('pfPine',76,78,76,162,6,0),
  ...propRow('skTreeAutumnTall',104,174,160,174,4,0),
  ...propRow('skTreeTall',180,178,244,178,4,0),
  ...propRow('pfPine',262,78,262,162,6,0),

  // --- ชาวบ้าน (NPC เป็นมิตร) ---
  ...at('npcPink','npc',[[176,124,Math.PI]]), ...at('chicken','npc',[[158,124,0]]),
  ...at('dog','npc',[[190,114,0]]), ...at('cat','npc',[[148,128,0]]),
  ...at('npcGreen','npc',[[160,144,0]]), ...at('mush','npc',[[182,138,0]]),
];
