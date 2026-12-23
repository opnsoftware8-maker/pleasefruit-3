// ===== game.js — ตัวเชื่อมระบบทั้งหมด (Bootstrap & Main Loop) =====
// โค้ดแต่ละระบบถูกแยกเป็นไฟล์เล็ก ๆ ใน src/config, src/core, src/systems, src/combat, src/effects
if (typeof BABYLON === 'undefined') {
  const l = document.getElementById('log');
  if (l) { l.style.display = 'block'; l.textContent += 'โหลด Babylon.js ไม่สำเร็จ — กรุณารีเฟรชหน้าเว็บ\n'; }
  const ld = document.getElementById('load');
  if (ld) ld.style.display = 'none';
  throw new Error('BABYLON is not loaded');
}
const B = BABYLON;
const $ = id => document.getElementById(id);
const log = m => { const l = $('log'); if (l) { l.style.display = 'block'; l.textContent += m + '\n'; } };

const _HP = (typeof Health !== 'undefined' ? Health : null) || (log('ไม่พบ src/systems/health.js — ตรวจ <script> ใน index.html'), null);
const Cb = (typeof Combat !== 'undefined' ? Combat : null) || (log('ไม่พบ src/combat/combat-core.js — ตรวจ <script> ใน index.html'), null);
const Hx = _HP || { init() {}, register() {}, update() {}, damage() {} };

// ---------- สร้าง Engine & Scene ----------
const canvasEl = $('c');
let engine;
try {
  try {
    engine = new B.Engine(canvasEl, false, { stencil: false, alpha: false, failIfMajorPerformanceCaveat: false });
  } catch (_) {
    engine = new B.Engine(canvasEl, false, { stencil: false, alpha: false, failIfMajorPerformanceCaveat: false, disableWebGL2Support: true });
  }
} catch (err) {
  log('ไม่สามารถเปิด WebGL ได้: ' + (err && err.message ? err.message : err));
  const ld = $('load'); if (ld) ld.style.display = 'none';
  throw err;
}
if (canvasEl) {
  canvasEl.addEventListener('webglcontextlost', e => { e.preventDefault(); log('WebGL context lost — กำลังกู้คืน...'); });
}
engine.setHardwareScalingLevel((typeof CFG !== 'undefined' && CFG.scale) || 1);
const scene = new B.Scene(engine);
scene.clearColor = new B.Color4(0.38, 0.27, 0.39, 1);
scene.skipPointerMovePicking = true;
scene.autoClearDepthAndStencil = true;

// ---------- ท้องฟ้า ----------
try {
  if (typeof SunsetSky !== 'undefined') {
    SunsetSky.create(scene, B, typeof LIGHTING_CONFIG !== 'undefined' ? LIGHTING_CONFIG : {});
  }
} catch (err) {
  console.warn('[sunset-sky] Could not create sky.', err);
}

// ---------- หน้าจอ & แสง ----------
const Display = DisplayMod.init(engine, canvasEl, CFG.display);
let Lt = typeof Lighting !== 'undefined' ? Lighting : null, ltPending = false;
const ltQueue = [];
function attachLighting() {
  if (!Lt) return;
  if (typeof LIGHTING_CONFIG === 'undefined' || (LIGHTING_CONFIG.receivers || {}).terrain !== false) Lt.addReceiver(ter);
  ltQueue.splice(0).forEach(a => Lt.register(...a));
}
function initFallbackLights() {
  if (!scene.lights.some(l => l instanceof B.HemisphericLight)) {
    new B.HemisphericLight('h', new B.Vector3(0.3, 1, -0.2), scene).intensity = 0.95;
  }
  if (!scene.lights.some(l => l instanceof B.DirectionalLight)) {
    const sun = new B.DirectionalLight('s', new B.Vector3(-0.4, -1, 0.5), scene); sun.intensity = 0.55;
  }
}
if (Lt) {
  try { Lt.init(scene, { B, engine, log }); }
  catch (err) { console.warn('[lighting] init failed, using fallback lights', err); Lt = null; initFallbackLights(); }
} else {
  initFallbackLights();
  ltPending = true;
  const s = document.createElement('script'); s.src = 'src/systems/lighting.js';
  s.onload = () => {
    try { Lt = Lighting; ltPending = false; Lt.init(scene, { B, engine, log }); attachLighting(); }
    catch (err) { console.warn('[lighting] init failed, using fallback lights', err); Lt = null; ltQueue.length = 0; }
  };
  s.onerror = () => { ltPending = false; ltQueue.length = 0; log('โหลด src/systems/lighting.js ไม่ได้ (404?) — ใช้แสงเดิม ไม่มีเงา'); };
  document.head.appendChild(s);
}

// ---------- เริ่มระบบย่อยใน src/core/* ----------
const { cam, focus, updateCam, fadeProps } = CameraMod.init(B, scene, CFG);
const terrain = TerrainMod.init(B, scene, CFG);
const { CELL, COLS, ROWS, X0, ZN, LV, chAt, heightAt, perimeterFence, mat, ter } = terrain;
attachLighting();

const { COLL, tryMove, expandScatter } = CollisionMod.init(terrain);
const { load } = LoaderMod.init(B, scene, CFG);
const { joy, keys, isHeld } = InputMod.init();
const { updateMobs } = MobAIMod.init(CFG, { heightAt, tryMove });

let player, heading = 0, frameCount = 0, animConts = [];
const props = [], mobs = [];

const animSys = AnimMod.init(CFG, {
  log,
  combatAnimStates: (typeof Combat !== 'undefined' && Combat.animStates) || {},
  getPlayer: () => player,
  getAnimConts: () => animConts
});

const stamSys = StaminaMod.init(B, scene, CFG, {
  mat, heightAt, tryMove,
  getPlayer: () => player,
  getHeading: () => heading,
  setHeading: h => { heading = h; player.wrap.rotation.y = h + CFG.faceOffset; }
});
const { SC, RC, stam, dash, getRunToggle, updatePuffs, updateStamina, startDash, stepDash, resetDashOnDeath, skillDash, cancelDash, stunMob, knockMob, unstunMob } = stamSys;

Hx.init({ B, scene, engine, cam, canvas: $('c'), heightAt, mobs });

// ---------- สร้างตัวละคร / มอน / สิ่งของ ----------
async function spawn(key, x, z, heading_ = 0, tag, dy = 0) {
  const p = PREFABS[key];
  if (p.flat) { const ch = chAt(Math.floor((x - X0) / CELL), Math.floor((ZN - z) / CELL)); if (!(ch in LV) || ch === 'p') return null; }
  const c = await load(p.f);
  const wrap = new B.TransformNode('w', scene);
  wrap.position.set(x, Math.max(heightAt(x, z), -1.1) + dy + (p.dy || 0), z);
  const fo = CFG.faceOffset + (p.fo || 0);
  wrap.rotation.y = heading_ + fo;
  const noopAnim = { state: () => null, has: () => false, exact: () => false, list: () => [], busy: () => false, loco() {}, act: () => false, reset() {}, tick() {}, dash: () => false };
  const out = { wrap, tag, key, fo, play() {}, pause() {}, resume() {}, anim: noopAnim, dash: () => false, getSlot: () => null, findSlot: () => null };
  out.home = { x, z }; out.homeRot = heading_; out.heading = heading_; out.state = 'idle';
  if (tag === 'mob' || tag === 'dummy') {
    const ai = MOB_AI[tag === 'dummy' ? 'dummy' : key];
    if (ai) { out.ai = ai; out.hp = ai.hp; out.hpMax = ai.hp; mobs.push(out); Hx.register(out); }
  }
  if (p.r) COLL.push([x, z, p.r]);
  if (!c) {
    const m = B.MeshBuilder.CreateBox('ph', { size: 1.5 }, scene);
    m.position.y = 0.75; m.parent = wrap; m.material = mat('#ff40c0'); m.isPickable = false; return out;
  }
  const inst = c.instantiateModelsToScene(n => n, false, p.inst ? {} : { doNotInstantiate: true });
  const root = inst.rootNodes[0];
  root.parent = wrap; root.scaling.scaleInPlace(p.s || 1);
  const meshes = root.getChildMeshes();
  if (p.char) { meshes.forEach(m => { m.isPickable = false; }); animSys.setupAnims(root, out); }
  else if (p.mon) { meshes.forEach(m => { m.isPickable = false; }); root.position.y += p.hover || 0; animSys.setupMonAnims(inst, out, key); }
  else if (p.inst) { wrap.computeWorldMatrix(true); meshes.forEach(m => { m.isPickable = false; m.computeWorldMatrix(true); m.freezeWorldMatrix(); }); }
  else {
    const prop = { meshes, v: 1 };
    meshes.forEach(m => { m.metadata = { prop }; });
    props.push(prop);
    wrap.computeWorldMatrix(true);
    meshes.forEach(m => { m.computeWorldMatrix(true); m.freezeWorldMatrix(); });
  }
  if (Lt) Lt.register(root, key, p); else if (ltPending) ltQueue.push([root, key, p]);
  return out;
}

// ---------- ลูปหลัก ----------
function update() {
  if (!player) return;
  const dt = Math.min(engine.getDeltaTime() / 1000, 0.05);
  let mx = joy.x + (keys.d ? 1 : 0) - (keys.a ? 1 : 0), mz = joy.y + (keys.w ? 1 : 0) - (keys.s ? 1 : 0);
  const l = Math.hypot(mx, mz); if (l > 1) { mx /= l; mz /= l; }
  const p = player.wrap.position;
  updateStamina(dt);
  if (dash.cd > 0) dash.cd -= dt;
  if (player.dead && dash.on) resetDashOnDeath();
  if (dash.buf > 0) {
    dash.buf -= dt;
    if (!dash.on && dash.cd <= 0 && !player.dead && !(Cb && Cb.specialActive)) {
      if (stam.value >= SC.dashCost) startDash(mx, mz, l);
      else { stam.flash = 0.3; dash.buf = 0; }
    }
  }
  const anim = player.anim;
  anim.tick(dt);
  if (dash.on) stepDash(dt, p);
  else if (l > 0.1 && !anim.busy() && !(Cb && Cb.specialActive)) {
    const running = (isHeld(RC.keys) || getRunToggle()) && (RC.staminaPerSec <= 0 || stam.value > 0);
    if (running && RC.staminaPerSec > 0) { stam.value = Math.max(0, stam.value - RC.staminaPerSec * dt); stam.since = 0; }
    const spd = CFG.speed * (running ? RC.mult : 1);
    tryMove(p, p.x + mx * spd * dt, p.z + mz * spd * dt);
    const target = Math.atan2(mx, mz), diff = Math.atan2(Math.sin(target - heading), Math.cos(target - heading));
    heading += diff * Math.min(1, dt * 14);
    player.wrap.rotation.y = heading + CFG.faceOffset;
    anim.loco(running ? 'run' : 'walk');
  } else anim.loco('idle');
  if (Cb) Cb.update(dt);
  updatePuffs(dt);
  cam.fov += (CFG.cam.fov + dash.fov * Math.PI / 180 - cam.fov) * Math.min(1, dt * 18);
  p.y = heightAt(p.x, p.z);
  updateMobs(dt, player, mobs);
  Hx.update(dt);
  updateCam(p); if ((frameCount++ & 3) === 0) fadeProps(p, props);
  if (Lt) Lt.update(dt, focus);
  const z = ZONES.find(z => Math.hypot(p.x - z.x, p.z - z.z) < z.r);
  const zoneEl = $('zone');
  if (zoneEl) zoneEl.textContent = z ? z.name : 'ลานกลางเกาะ';
}

// ---------- เริ่มเกม ----------
(async () => {
  animConts = await Promise.all(CFG.anims.map(load));
  player = await spawn('knight', 0, 0, 0);
  if (Hx.bindPlayer) Hx.bindPlayer(player, Object.assign({ spawn: { x: 0, z: 0 }, heightAt }, CFG.player || {}));
  if (Cb) Cb.init({
    getPlayer: () => player, mobs, load, Health: _HP, Stamina: window.Stamina,
    getHeading: () => heading, setHeading: h => { heading = h; player.wrap.rotation.y = h + CFG.faceOffset; },
    cfg: CFG.combat || {}, heightAt, skillDash, cancelDash, stun: stunMob, unstun: unstunMob, knock: knockMob
  });
  if (typeof PlayerStats !== 'undefined') PlayerStats.init({ Health: _HP, Stamina: window.Stamina, cfg: CFG.playerStats || {} });
  if (typeof PlayerStatsUI !== 'undefined' && typeof PlayerStats !== 'undefined') PlayerStatsUI.init(PlayerStats, CFG.playerStats || {});
  updateCam(player.wrap.position, true);
  let renderErrLogged = false;
  engine.runRenderLoop(() => {
    if (engine.getRenderWidth() === 0 || engine.getRenderHeight() === 0) engine.resize();
    try { if (!Display.blocked) update(); }
    catch (e) { if (!renderErrLogged) { renderErrLogged = true; console.error('[update]', e); log('Update error: ' + e.message); } }
    try { scene.render(); }
    catch (e) { if (!renderErrLogged) { renderErrLogged = true; console.error('[render]', e); log('Render error: ' + e.message); } }
  });
  $('load').style.display = 'none';
  const cellProps = [];
  for (let i = 0; i < ROWS; i++) for (let c = 0; c < COLS; c++) {
    const ch = MAP[i][c], x = X0 + c * CELL + CELL / 2, z = ZN - i * CELL - CELL / 2;
    if (ch === 'p') cellProps.push(['dock', x, z, 0]);
    if (ch === '=') cellProps.push(['bridge', x, z, (chAt(c - 1, i) !== '.' && chAt(c + 1, i) !== '.') ? 0 : Math.PI / 2]);
  }
  const all = [...PLACE, ...cellProps, ...perimeterFence(), ...expandScatter()];
  all.sort((a, b) => Math.hypot(a[1], a[2]) - Math.hypot(b[1], b[2]));
  for (let k = 0; k < all.length; k += 12) {
    await Promise.all(all.slice(k, k + 12).map(a => spawn(...a)));
    await new Promise(r => setTimeout(r, 0));
  }
})().catch(e => { log('ERROR: ' + e.message); $('load').style.display = 'none'; });
