// ===== src/config/world/west-town.js — หมู่บ้านปราการตะวันตก (West Fortress Castle Village) =====
// ส่งไฟล์นี้ไฟล์เดียวให้ Claude Mobile เมื่อต้องการแก้/เพิ่มสิ่งของ อาคาร หรือ NPC ในหมู่บ้านตะวันตก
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

  // --- โรงเตี๊ยม ---
  ['bTavern',-148,152,Math.PI],
  ...hedgeRect(-160,140,-136,160,{s:[-148]}),
  ['skCampfirePit',-148,144,0], ['skCampfireStand',-148,144,0],
  ...propRow('barrel',-156,144,-156,154,3,0),
  ['skBedroll',-140,144,face(-140,144,-148,144)], ['skBedroll',-140,148,face(-140,148,-148,144)],

  // --- บ้านพักเหนือ ---
  ['bHomeA',-118,152,Math.PI],
  ...fenceRect(-126,142,-110,162,{s:[-118]}),
  ...flowerLine(-122,145,-114,145,3.5,false),

  // --- บ้านพักฝั่งตะวันตก ---
  ['bHomeA',-172,130,Math.PI/2], ['bHomeB',-172,102,Math.PI/2],
  ...fenceRect(-182,92,-162,140,{e:[104,128]}),
  ...flowerLine(-178,96,-166,96,3.5,false), ...flowerLine(-178,136,-166,136,3.5,true),

  // --- โรงตีเหล็กตะวันออก ---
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

  // --- แผงตลาดคู่ + ค่ายนักผจญภัย ---
  ...stall(-154,102,0), ...stall(-144,102,0),
  ...propRow('barrel',-158,97,-150,97,3,0),
  ...propRow('crate',-146,97,-138,97,3,0),
  ['tent',-114,92,face(-114,92,-108,98)], ['skTentCanvas',-102,92,face(-102,92,-108,98)],
  ...fenceLineX(-120,-96,84,Math.PI),
  ['skCampfirePit',-108,98,0], ['skBedroll',-104,98,face(-104,98,-108,98)], ['skBedroll',-112,98,face(-112,98,-108,98)],

  // --- กำแพงไม้ปราการใต้ + หอคอย ---
  ['bTowerB',-184,80,Math.PI], ['bTowerA',-84,80,Math.PI],
  ...watchtower(-208,102,face(-208,102,WX,72)),
  ...palisadeX(-180,-147,72,[],0),
  ...palisadeX(-121,-88,72,[],0),

  // --- แนวต้นไม้รอบขอบที่ราบสูงตะวันตก ---
  ...propRow('pfPine',-228,82,-228,162,6,0),
  ...propRow('skTreeAutumnTall',-204,176,-78,176,7,0),
  ...propRow('pfPine',36,78,36,162,6,0),
];
