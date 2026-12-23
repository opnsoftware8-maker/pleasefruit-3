// ===== src/config/world/clumps.js — กลุ่มป่า โขดหิน และโอเอซิสแบบเจาะจง (ไม่สุ่ม) =====
// ส่งไฟล์นี้ไฟล์เดียวให้ Claude Mobile เมื่อต้องการเพิ่ม/ลด/ย้ายกระจุกต้นไม้ โขดหิน หรือต้นมะพร้าว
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

  // รูปแบบกลุ่มป่าเจาะจง 3 แบบ (ไม่สุ่ม)
  const FOREST_TYPES = [
    ['pfPine', 'skTreeAutumnTall', 'pfPineS', 'skRockA', 'skTreeTrunk', 'pfMushrooms', 'pfFlowersT'],
    ['skTreeTall', 'pine', 'skTreeAutumn', 'skRockB', 'skTreeLogSmall', 'pfPlant', 'pfFlowers'],
    ['pine', 'skTreeAutumnTall', 'pfTree', 'pfRocks', 'skTreeAutumnTrunk', 'pfMushrooms', 'pfGrass'],
  ];
  const forestClump = (cx, cz, want, idx, aimX = 0, aimZ = 0) => {
    const [tMain, tLeft, tRight, rock, wood, underA, underB] = FOREST_TYPES[idx % FOREST_TYPES.length];
    const dir = Math.atan2(aimX - cx, aimZ - cz);
    const sx = Math.sin(dir), sz = Math.cos(dir);
    const rx = Math.cos(dir), rz = -Math.sin(dir);
    tryPut(tMain, cx, cz, dir, want, 3, 1.2);
    tryPut(tLeft, cx - rx * 6.5 - sx * 2.5, cz - rz * 6.5 - sz * 2.5, dir + 0.2, want, 3, 1.0);
    tryPut(tRight, cx + rx * 6.5 - sx * 2.5, cz + rz * 6.5 - sz * 2.5, dir - 0.2, want, 3, 1.0);
    tryPut(rock, cx - rx * 3.8 + sx * 3.2, cz - rz * 3.8 + sz * 3.2, dir + 0.5, want, 2, 0.8);
    tryPut(wood, cx + rx * 4.0 + sx * 2.8, cz + rz * 4.0 + sz * 2.8, dir + Math.PI / 2, want, 2, 0.6);
    tryPut(underA, cx - rx * 2.2 - sx * 1.4, cz - rz * 2.2 - sz * 1.4, dir, want, 2, 0.2);
    tryPut(underB, cx + rx * 2.4 + sx * 1.6, cz + rz * 2.4 + sz * 1.6, dir, want, 2, 0.2);
    tryPut('skPatchGrassLarge', cx + sx * 1.2, cz + sz * 1.2, dir, want, 2, 0.1);
  };

  // กลุ่มโอเอซิสชายหาด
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

  // 1) ขอบเกาะฝั่งเหนือ
  [[-228,168],[-204,174],[-176,176],[-140,176],[-100,176],[-68,176],[-32,174],[4,174],[32,174],
   [-230,136],[-230,96],[-226,68],[-204,64],[-46,62],[24,62],[36,142],[36,102]].forEach(([x,z],i) => forestClump(x, z, 'h', i, -12, 118));
  [[80,172],[112,174],[144,176],[188,176],[224,176],[256,172],
   [262,144],[262,108],[262,78],[76,146],[76,112],[76,80]].forEach(([x,z],i) => forestClump(x, z, 'A', i + 1, 168, 118));

  // 2) ขอบทุ่งกลาง
  [[-236,36],[-200,36],[-160,36],[-120,36],[-80,36],[18,36],[86,36],[154,36],[196,36],[238,36]].forEach(([x,z],i) => forestClump(x, z, 'g', i, x, 6));
  [[-236,-36],[-188,-36],[-140,-36],[-92,-36],[-54,-36],[18,-36],[88,-36],[134,-36],[218,-36],[262,-36]].forEach(([x,z],i) => forestClump(x, z, 'g', i + 1, x, 6));

  // 3) โซนมอนเกิดฝั่งซ้าย
  [[-288,32],[-288,-10],[-282,-30],[-256,-34],[-262,36]].forEach(([x,z],i) => forestClump(x, z, 'g', i, -270, 6));
  [[-318,36],[-322,12],[-318,-18]].forEach(([x,z],i) => palmClump(x, z, i, -290, 6));
  [[-312,-34],[-274,40]].forEach(([x,z],i) => rockClump(x, z, 'g', i, -290, 6));

  // 4) โซนมอนเกิดฝั่งขวา & ทุ่งตะวันออก
  [[296,32],[298,-26],[274,36],[276,-34],[228,34],[226,-34]].forEach(([x,z],i) => forestClump(x, z, 'g', i + 2, 268, 6));
  [[312,30],[314,-16]].forEach(([x,z],i) => rockClump(x, z, 'g', i + 1, 286, 6));

  // 5) โซนทุ่งมอนสเตอร์
  [[-168,26],[-162,-26],[-56,28],[-52,-28]].forEach(([x,z],i) => forestClump(x, z, 'g', i, -100, -6));
  [[-132,34],[-76,-34],[-142,-36],[-64,34]].forEach(([x,z],i) => rockClump(x, z, 'g', i, -100, -6));

  // 6) โซนทดสอบสกิล
  [[88,-32],[172,-34]].forEach(([x,z],i) => forestClump(x, z, 'g', i + 1, 132, 0));

  // 7) ชายหาดและขอบเกาะทรายรอบนอก
  [[-274,-66],[-230,-66],[-180,-66],[-132,-66],[-84,-66],[-46,-66],[16,-66],[66,-66],[112,-66],[156,-66],[208,-66],[276,-66],
   [-268,-106],[-216,-106],[-172,-106],[196,-106],[244,-106],[282,-106]].forEach(([x,z],i) => palmClump(x, z, i, x, -86));
  [[-288,-84],[-246,-112],[-104,-112],[40,-108],[82,-108],[226,-114],[294,-86]].forEach(([x,z],i) => rockClump(x, z, ',', i, x, -86));

  PLACE.push(...placedHere);
})();

// ปิดการสุ่มกระจัดกระจายทั้งหมด — ทุกชิ้นจัดวางเป็นกลุ่มและหันทิศอย่างตั้งใจ
const SCATTER=[];
