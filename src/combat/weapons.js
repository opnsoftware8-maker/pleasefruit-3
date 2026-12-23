// ===== src/combat/weapons.js — ข้อมูลอาวุธ ท่าฟัน คอมโบ และค่าเริ่มต้นสกิลพิเศษ =====
// ส่งไฟล์นี้ไฟล์เดียวให้ Claude Mobile เมื่อต้องการ: เพิ่มอาวุธใหม่, แก้ลำดับคอมโบ, แก้เวลาฟัน/ตัวคูณดาเมจ/สีเสี้ยวฟัน
const CombatData = (() => {
  const atk = (clip, fb) => ({ clip: [new RegExp('^' + clip + '$', 'i'), /Attack/i, fb], lockMove: true });
  const ANIM_STATES = {
    atkDiagonal:   atk('Melee_1H_Attack_Slice_Diagonal', /^Throw$/i),
    atkHorizontal: atk('Melee_1H_Attack_Slice_Horizontal', /^Use_Item$/i),
    atkStab:       atk('Melee_1H_Attack_Stab', /^Throw$/i),
    atkChop:       atk('Melee_1H_Attack_Chop', /^Use_Item$/i),
    atkJumpChop:   atk('Melee_1H_Attack_Jump_Chop', /^Use_Item$/i),
    atk2hChop:     atk('Melee_2H_Attack_Chop', /^Use_Item$/i),
    atk2hSlice:    atk('Melee_2H_Attack_Slice', /^Throw$/i),
    atk2hSpin:     atk('Melee_2H_Attack_Spin', /^Throw$/i),
    atk2hSpinning: atk('Melee_2H_Attack_Spinning', /^Throw$/i),
    atk2hStab:     atk('Melee_2H_Attack_Stab', /^Throw$/i),
    atkDualChop:   atk('Melee_Dualwield_Attack_Chop', /^Use_Item$/i),
    atkDualSlice:  atk('Melee_Dualwield_Attack_Slice', /^Throw$/i),
    atkDualStab:   atk('Melee_Dualwield_Attack_Stab', /^Throw$/i),
    magicRaise:    { clip: [/^Ranged_Magic_Raise$/i], lockMove: true },
    magicShoot:    { clip: [/^Ranged_Magic_Shoot$/i], lockMove: true },
    crouch:        { clip: [/^Crouching$/i], loop: true }
  };

  const grip = (path, slot) => ({ path, slot: slot || 'handslot.r', pos: [0, 0, 0], rot: [0, 0, 0], scale: 1 });

  const WEAPONS = {
    dagger: { name: 'Dagger', model: grip('weapon/dagger.gltf'),
      stats: { damage: 10, range: 2.3, arc: 75, speed: 1 },
      fx: { color: [0.55, 0.95, 1], life: 0.2, reach: 1.5, base: 0.3 },
      combos: { light: { loop: true, window: 0.5, steps: [
        { name: 'ฟันระดับ',     clip: 'atkHorizontal', time: 0.38, hitAt: 0.40, gap: 0.04, mult: 1,   dir: 1 },
        { name: 'จามลง',       clip: 'atkChop',       time: 0.55, hitAt: 0.60, gap: 0.12, mult: 1.4, arc: 95, fx: { reach: 1.8 } },
        { name: 'แทง',         clip: 'atkStab',       time: 0.36, hitAt: 0.35, gap: 0.05, mult: 1.2, range: 2.9, arc: 40 },
        { name: 'ฟันเฉียงย้อน', clip: 'atkDiagonal',   time: 0.46, hitAt: 0.45, gap: 0.22, mult: 1.1, dir: -1 }
      ] } },
      skills: ['light', 'heavy'],
      special: { z: { type: 'sonicDash' }, x: { type: 'slashBarrage' } } },
    sword: { name: 'Sword', model: grip('weapon/sword_1handed.gltf'),
      stats: { damage: 30, range: 3.6, arc: 150, speed: 1 },
      fx: { color: [1, 0.95, 0.75], life: 0.26, reach: 1.45, base: 0.3 },
      combos: { light: { loop: true, window: 0.7, steps: [
        { name: 'ฟันระดับ',     clip: 'atkHorizontal', time: 0.62, hitAt: 0.45, gap: 0.10, mult: 1,   dir: 1 },
        { name: 'จามลง',       clip: 'atkChop',       time: 0.90, hitAt: 0.62, gap: 0.20, mult: 1.6, range: 3.8, arc: 100, fx: { reach: 1.9, life: 0.3 } },
        { name: 'แทง',         clip: 'atkStab',       time: 0.58, hitAt: 0.38, gap: 0.08, mult: 1.3, range: 4.6, arc: 45 },
        { name: 'ฟันระดับย้อน', clip: 'atkHorizontal', time: 0.66, hitAt: 0.45, gap: 0.14, mult: 1.1, dir: -1 },
        { name: 'จามหนัก',      clip: 'atkChop',       time: 1.05, hitAt: 0.60, gap: 0.50, mult: 2.0, range: 3.9, arc: 170, fx: { reach: 2.1, life: 0.34 } }
      ] } },
      skills: ['light', 'heavy'],
      special: { z: { type: 'piercingBeam' }, x: { type: 'crescentWave' } } },
    dualAxe: { name: 'Dual Axe',
      models: [grip('weapon/axe_1handed.gltf', 'handslot.r'), grip('weapon/axe_1handed.gltf', 'handslot.l')],
      stats: { damage: 42, range: 4, arc: 150, speed: 1 },
      fx: { color: [0.9, 0.95, 1], life: 0.32, reach: 1.6, base: 0.3 },
      combos: { light: { loop: true, window: 0.8, steps: [
        { name: 'ขวากวาดขวา', clip: 'atkHorizontal', clips: ['atkHorizontal', 'atkDiagonal', 'atkDualSlice'],
          time: 0.78, hitAt: 0.46, gap: 0.14, mult: 1.0, dir: 1, hand: 'r', range: 4, arc: 150, impact: 3, fx: { reach: 1.9, life: 0.32 } },
        { name: 'ซ้ายสวน', clip: 'atkDiagonal', clips: ['atkDiagonal', 'atkHorizontal', 'atkDualSlice'], mirror: true,
          time: 0.8, hitAt: 0.46, gap: 0.16, mult: 1.25, dir: -1, hand: 'l', range: 4, arc: 160, impact: 3, fx: { reach: 1.9, life: 0.32 } },
        { name: 'ฟาดสองมือ', clip: 'atkChop', clips: ['atk2hChop', 'atkDualChop', 'atkJumpChop', 'atkChop'],
          time: 1.2, hitAt: 0.58, gap: 0.7, mult: 2.3, dir: 1, hand: 'both', range: 4.6, arc: 200, impact: 6, slam: true, fx: { reach: 2.2, life: 0.4 } }
      ] } },
      skills: ['light', 'heavy'],
      special: { z: { type: 'stormCyclone' }, x: { type: 'radialBurst' } } }
  };

  const SKILLS = {
    light: { name: 'Light attack', combo: ['atkDiagonal'], time: 0.5, hitAt: 0.45, dmgMult: 1, cost: 8 },
    heavy: { name: 'Heavy attack', combo: ['atkChop'], time: 1.0, hitAt: 0.55, dmgMult: 2.2, cost: 22, arcMult: 1.3 }
  };

  const SPECIAL_SLOTS = ['z', 'x'];
  const SPECIAL_KEYS = { z: ['KeyZ'], x: ['KeyX'] };
  const CAST_DEF = {
    melee: { time: 0.55, release: 0.3 },
    magic: { raiseTime: 0.4, shootTime: 0.5, releaseAt: 0.6 }
  };
  // ค่าเริ่มต้นของสกิลจะถูกเติมโดยแต่ละไฟล์ใน src/combat/skills/*.js ผ่าน Combat.registerSpecial(type, { def, ... })
  const SPECIAL_DEF = {};

  return { ANIM_STATES, WEAPONS, SKILLS, SPECIAL_SLOTS, SPECIAL_KEYS, CAST_DEF, SPECIAL_DEF };
})();
