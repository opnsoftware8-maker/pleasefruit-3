// ===== src/config/world/helpers.js — ตัวช่วยวางรั้ว พุ่มหญ้า ถนนหิน ปราสาท ประภาคาร แผงตลาด =====
// ส่งไฟล์นี้ให้ Claude Mobile เฉพาะเมื่อต้องการเพิ่ม/แก้ฟังก์ชันช่วยจัดวางของ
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

// ===== ปราสาทหินฝั่งตะวันตก (Boss / Dungeon Fortress) =====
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
  push(palisadeX(-33,-15,-30,[],0));
  push(palisadeX(15,33,-30,[],0));
  add('skSignpost',-15,-36,face(-15,-36,0,-58));
  push(propRow('barrel',-30,19,-22,19,3,0));
  push(propRow('crate',-30,15,-22,15,3,0));
  add('skChest',-29,9,Math.PI/2);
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
const stall=(x,z,h=0)=>[['skStructureCanvas',x,z,h],['skStructureRoof',x,z,h,undefined,3.0]];
const watchtower=(x,z,h=0)=>[['campStruct',x,z,h],['campPlat',x,z,h,undefined,4.5],['campRoof',x,z,h,undefined,6.75]];
