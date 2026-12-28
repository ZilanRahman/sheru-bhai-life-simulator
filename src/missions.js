import * as THREE from '../vendor/three.module.min.js';
import { getTerrainHeight } from './world.js';

export const MISSION_LIST = [
  {
    id: 'm1_welcome',
    title: 'Welcome to Zitu City',
    subtitle: 'Cruise down from Hilltop Mansion to Downtown Plaza',
    reward: 25000,
    steps: [
      { type: 'enter_vehicle', desc: 'Hop into any Supercar or Bike [F]' },
      { type: 'reach', x: 0, z: 0, radius: 22, desc: 'Drive to Downtown Plaza Fountain' }
    ]
  },
  {
    id: 'm2_turf_war',
    title: 'Turf War: Downtown Ambush',
    subtitle: 'Eliminate Kala Gangsters near Downtown Plaza',
    reward: 50000,
    steps: [
      { type: 'clear_wave', x: 18, z: -28, count: 5, boss: false, desc: 'Eliminate Kala Gangsters (0/5)' }
    ]
  },
  {
    id: 'm3_sky_heist',
    title: 'Sky High Heist',
    subtitle: 'Board the Private Jet at Airport & fly through 3 Sky Rings',
    reward: 75000,
    steps: [
      { type: 'enter_air', x: -450, z: 175, desc: 'Board Zitu Private Jet (or Heli) at Airport' },
      {
        type: 'fly_rings',
        rings: [
          { x: -260, y: 26, z: 120 },
          { x: 160, y: 40, z: 20 },
          { x: 640, y: 36, z: -40 }
        ],
        desc: 'Fly through Golden Sky Rings (0/3)'
      }
    ]
  },
  {
    id: 'm4_beach_boss',
    title: 'Beachfront Boss',
    subtitle: 'Take down the Kala Gang Boss raiding Golden Beach Pier',
    reward: 100000,
    steps: [
      { type: 'reach', x: 960, z: 6, radius: 28, desc: 'Go to Golden Beach & Pier' },
      { type: 'clear_wave', x: 966, z: 6, count: 5, boss: true, desc: 'Defeat Kala Gang Boss & Guards' }
    ]
  },
  {
    id: 'm5_harbor_raid',
    title: 'South Harbor Takedown',
    subtitle: 'Clear the rival cartel squad at South Harbor',
    reward: 120000,
    steps: [
      { type: 'clear_wave', x: 80, z: 560, count: 6, boss: true, desc: 'Clear Cartel Squad at South Harbor' }
    ]
  },
  {
    id: 'm6_banna_sumon',
    title: 'Best Friend Rivals: Banna & Sumon',
    subtitle: 'Defeat Banna Bhai & Sumon Bhai at their Downtown Rival Turf',
    reward: 200000,
    steps: [
      { type: 'reach', x: 46, z: -22, radius: 18, desc: 'Confront Banna Bhai & Sumon Bhai near Bhai Towers' },
      { type: 'clear_duo', x: 46, z: -36, count: 3, desc: 'Defeat Banna Bhai, Sumon Bhai & Crew' }
    ]
  }
];

export const RIVAL_DUO = [
  {
    id: 'banna',
    partnerId: 'sumon',
    name: 'Banna Bhai',
    subtitle: "SUMON'S BESTIE • ZITU ENEMY",
    suitColor: 0x991b1b,
    vestColor: 0x111827,
    trimColor: 0xe6b83a,
    skinColor: 0xd4a373,
    hairColor: 0x1c1917,
    chainColor: 0xe6b83a,
    lensColor: 0x090d16,
    badgeColor: '#f43f5e',
    beard: true,
    x: 43,
    z: -36
  },
  {
    id: 'sumon',
    partnerId: 'banna',
    name: 'Sumon Bhai',
    subtitle: "BANNA'S BESTIE • ZITU ENEMY",
    suitColor: 0x1d4ed8,
    vestColor: 0x0f172a,
    trimColor: 0x38bdf8,
    skinColor: 0xdeb887,
    hairColor: 0x0f172a,
    chainColor: 0xe2e8f0,
    lensColor: 0x020617,
    badgeColor: '#38bdf8',
    beard: false,
    x: 49,
    z: -36
  }
];

function makeRivalNameSprite(name, subtitle, borderColor) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 140;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(10, 14, 24, 0.9)';
  ctx.roundRect(14, 12, 484, 116, 22);
  ctx.fill();
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 46px Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(name.toUpperCase(), 256, 52, 440);

  ctx.fillStyle = borderColor;
  ctx.font = 'bold 22px Segoe UI, sans-serif';
  ctx.fillText(subtitle, 256, 98, 440);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
  sp.scale.set(2.9, 0.8, 1);
  return sp;
}

function makeRivalBossMesh(cfg) {
  const g = new THREE.Group();
  const suitMat = new THREE.MeshStandardMaterial({ color: cfg.suitColor, roughness: 0.45 });
  const vestMat = new THREE.MeshStandardMaterial({ color: cfg.vestColor, roughness: 0.5 });
  const trimMat = new THREE.MeshStandardMaterial({ color: cfg.trimColor, metalness: 0.78, roughness: 0.25 });
  const skinMat = new THREE.MeshStandardMaterial({ color: cfg.skinColor, roughness: 0.65 });
  const hairMat = new THREE.MeshStandardMaterial({ color: cfg.hairColor, roughness: 0.75 });
  const chainMat = new THREE.MeshStandardMaterial({ color: cfg.chainColor, metalness: 0.92, roughness: 0.16 });
  const glassMat = new THREE.MeshStandardMaterial({ color: cfg.lensColor, metalness: 0.9, roughness: 0.08 });

  const legL = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.54, 6, 10), suitMat);
  legL.position.set(-0.17, 0.47, 0);
  legL.castShadow = true;
  const legR = legL.clone();
  legR.position.x = 0.17;

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.38, 8, 12), suitMat);
  torso.scale.set(1.18, 1, 0.74);
  torso.position.y = 1.26;
  torso.castShadow = true;

  const vest = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.46, 0.32), vestMat);
  vest.position.set(0, 1.26, 0.09);

  // Heavy Gold/Platinum Chain + Medallion
  const chain = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.026, 8, 20), chainMat);
  chain.rotation.x = Math.PI / 2 - 0.35;
  chain.position.set(0, 1.48, 0.16);
  const medal = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.02, 12), chainMat);
  medal.rotation.x = Math.PI / 2;
  medal.position.set(0, 1.33, 0.24);

  const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.45, 6, 10), suitMat);
  armL.position.set(-0.39, 1.25, 0);
  const cuffL = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.08, 10), trimMat);
  cuffL.position.set(-0.39, 1.0, 0);

  const armR = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.45, 6, 10), suitMat);
  armR.position.set(0.39, 1.32, 0.2);
  armR.rotation.x = -Math.PI / 2.3;
  const gun = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.09, 0.32), trimMat);
  gun.position.set(0, -0.34, 0.08);
  gun.rotation.x = Math.PI / 2;
  armR.add(gun);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.23, 14, 12), skinMat);
  head.position.set(0, 1.82, 0);
  head.castShadow = true;

  // Signature Hair / Beard Styling
  const hairTop = new THREE.Mesh(
    new THREE.BoxGeometry(cfg.beard ? 0.38 : 0.34, cfg.beard ? 0.14 : 0.19, cfg.beard ? 0.38 : 0.4),
    hairMat
  );
  hairTop.position.set(0, 2.02, cfg.beard ? -0.01 : 0.03);
  if (cfg.beard) {
    const beard = new THREE.Mesh(new THREE.SphereGeometry(0.21, 10, 8, 0, Math.PI * 2, Math.PI * 0.48, Math.PI * 0.52), hairMat);
    beard.position.set(0, 1.77, 0.04);
    g.add(beard);
  }

  const shades = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.085, 0.07), glassMat);
  shades.position.set(0, 1.84, 0.21);

  const hpBg = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.12), new THREE.MeshBasicMaterial({ color: 0x111827, side: THREE.DoubleSide }));
  hpBg.position.set(0, 2.32, 0);
  const hpFill = new THREE.Mesh(new THREE.PlaneGeometry(0.98, 0.08), new THREE.MeshBasicMaterial({ color: cfg.suitColor === 0x991b1b ? 0xf43f5e : 0x38bdf8, side: THREE.DoubleSide }));
  hpFill.position.set(0, 2.32, 0.01);

  const nameTag = makeRivalNameSprite(cfg.name, cfg.subtitle, cfg.badgeColor);
  nameTag.position.set(0, 2.86, 0);

  g.add(legL, legR, torso, vest, chain, medal, armL, cuffL, armR, head, hairTop, shades, hpBg, hpFill, nameTag);
  g.scale.setScalar(1.16);
  return { group: g, hpFill, hpBg, armR };
}

function makeEnemyMesh(isBoss) {
  const g = new THREE.Group();
  const suitColor = isBoss ? 0x7f1d1d : 0x27272a;
  const trimColor = isBoss ? 0xe6b83a : 0xdc2626;
  const skinColor = 0xd6b090;

  const suitMat = new THREE.MeshStandardMaterial({ color: suitColor, roughness: 0.55 });
  const trimMat = new THREE.MeshStandardMaterial({ color: trimColor, metalness: 0.6, roughness: 0.3 });
  const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.7 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x090d16, metalness: 0.85, roughness: 0.1 });

  const scale = isBoss ? 1.18 : 1.0;

  const legL = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.52, 6, 10), suitMat);
  legL.position.set(-0.16, 0.46, 0);
  legL.castShadow = true;
  const legR = legL.clone();
  legR.position.x = 0.16;

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.26, 0.36, 8, 12), suitMat);
  torso.scale.set(1.15, 1, 0.72);
  torso.position.y = 1.24;
  torso.castShadow = true;

  const tie = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.04), trimMat);
  tie.position.set(0, 1.28, 0.2);

  const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.44, 6, 10), suitMat);
  armL.position.set(-0.36, 1.24, 0);
  const armR = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.44, 6, 10), suitMat);
  armR.position.set(0.36, 1.32, 0.2);
  armR.rotation.x = -Math.PI / 2.3;

  const gun = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.28), new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.8 }));
  gun.position.set(0, -0.34, 0.08);
  gun.rotation.x = Math.PI / 2;
  armR.add(gun);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), skinMat);
  head.position.set(0, 1.78, 0);
  head.castShadow = true;

  const shades = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.07, 0.06), glassMat);
  shades.position.set(0, 1.8, 0.2);

  // Overhead HP bar
  const hpBg = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.11), new THREE.MeshBasicMaterial({ color: 0x111827, side: THREE.DoubleSide }));
  hpBg.position.set(0, 2.26, 0);
  const hpFill = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.07), new THREE.MeshBasicMaterial({ color: isBoss ? 0xfacc15 : 0xef4444, side: THREE.DoubleSide }));
  hpFill.position.set(0, 2.26, 0.01);

  g.add(legL, legR, torso, tie, armL, armR, head, shades, hpBg, hpFill);
  g.scale.setScalar(scale);
  return { group: g, hpFill, hpBg, armR };
}

export class MissionAndCombatManager {
  constructor(scene, world, callbacks) {
    this.scene = scene;
    this.world = world;
    this.cb = callbacks;

    this.playerHP = 100;
    this.maxHP = 100;
    this.cash = 9999999;
    this.wastedTimer = 0;

    this.enemies = []; // { mesh, hpFill, hpBg, hp, maxHp, isBoss, isMission, homeX, homeZ, fireCooldown, hitFlash }
    this.bullets = []; // { mesh, prevX, prevY, prevZ, vx, vy, vz, life, fromPlayer, dmg }
    this.sparks = []; // { mesh, life }
    this.pickups = []; // { mesh, type: 'cash'|'health', value, life }
    this.skyRings = []; // { mesh, x, y, z, collected }
    this.beacon = null;

    this.activeMission = null;
    this.stepIndex = 0;
    this.completedIds = new Set();
    this.shootCooldown = 0;
    this.punchCooldown = 0;
    this.rivalRespawnTimer = 0;
    this.duoChatCooldown = 0;
    this._duoSpottedNotified = false;
    this._duoRevengeNotified = false;

    this._buildBeacon();
    this._spawnAmbientGangsters();
    this._spawnRivalDuo(false);
    this.startMission('m1_welcome', true);
  }

  _buildBeacon() {
    const geo = new THREE.CylinderGeometry(2.2, 2.2, 65, 20, 1, true);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    this.beacon = new THREE.Mesh(geo, mat);
    this.beacon.visible = false;
    this.scene.add(this.beacon);
  }

  _spawnAmbientGangsters() {
    const spots = [
      { x: -110, z: -200, count: 2 },
      { x: 110, z: 120, count: 2 },
      { x: 240, z: -200, count: 2 },
      { x: -420, z: 540, count: 3 },
      { x: 380, z: 380, count: 2 }
    ];
    for (const s of spots) {
      for (let i = 0; i < s.count; i++) {
        this.spawnEnemy(s.x + (i - 0.5) * 7, s.z + (i % 2) * 6, false, false);
      }
    }
  }

  _spawnRivalDuo(isMission = false) {
    if (isMission) {
      // Remove ambient free-roam duo so only one Banna & Sumon exist during mission
      this.enemies = this.enemies.filter((e) => {
        if (!e.isRivalDuo) return true;
        this.scene.remove(e.mesh);
        return false;
      });
    } else if (this.enemies.some((e) => e.isRivalDuo)) {
      return;
    }

    this._duoSpottedNotified = false;
    this._duoRevengeNotified = false;
    for (const cfg of RIVAL_DUO) {
      const built = makeRivalBossMesh(cfg);
      const y = getTerrainHeight(cfg.x, cfg.z);
      built.group.position.set(cfg.x, y, cfg.z);
      built.group.rotation.y = Math.atan2(-cfg.x, -cfg.z); // Face Downtown Plaza
      this.scene.add(built.group);

      const maxHp = 260;
      this.enemies.push({
        mesh: built.group,
        hpFill: built.hpFill,
        hpBg: built.hpBg,
        armR: built.armR,
        hp: maxHp,
        maxHp,
        isBoss: true,
        isMission,
        isRivalDuo: true,
        rivalId: cfg.id,
        partnerId: cfg.partnerId,
        rivalName: cfg.name,
        provoked: false,
        enraged: false,
        homeX: cfg.x,
        homeZ: cfg.z,
        fireCooldown: 0.7 + Math.random() * 0.6,
        hitFlash: 0
      });
    }
  }

  _hasAliveRivalDuo() {
    return this.enemies.some((e) => e.isRivalDuo);
  }

  spawnEnemy(x, z, isBoss = false, isMission = false) {
    const built = makeEnemyMesh(isBoss);
    const y = getTerrainHeight(x, z);
    built.group.position.set(x, y, z);
    this.scene.add(built.group);

    const maxHp = isBoss ? 220 : 80;
    const enemy = {
      mesh: built.group,
      hpFill: built.hpFill,
      hpBg: built.hpBg,
      armR: built.armR,
      hp: maxHp,
      maxHp,
      isBoss,
      isMission,
      homeX: x,
      homeZ: z,
      fireCooldown: 0.9 + Math.random() * 1.1,
      hitFlash: 0
    };
    this.enemies.push(enemy);
    return enemy;
  }

  startMission(missionId, silent = false) {
    // Clear previous mission-only entities
    this._clearMissionObjects();

    const m = MISSION_LIST.find((item) => item.id === missionId);
    if (!m) return;
    this.activeMission = m;
    this.stepIndex = 0;
    this._setupCurrentStep();
    if (!silent) {
      this.cb.onToast(`🎯 Mission Started: ${m.title}`);
    }
  }

  _clearMissionObjects() {
    this.enemies = this.enemies.filter((e) => {
      if (!e.isMission) return true;
      this.scene.remove(e.mesh);
      return false;
    });
    for (const r of this.skyRings) this.scene.remove(r.mesh);
    this.skyRings = [];
    this.beacon.visible = false;
  }

  _setupCurrentStep() {
    const step = this.getCurrentStep();
    if (!step) return;

    this.beacon.visible = false;
    for (const r of this.skyRings) this.scene.remove(r.mesh);
    this.skyRings = [];

    if (step.type === 'reach' || step.type === 'enter_air') {
      const y = getTerrainHeight(step.x, step.z);
      this.beacon.position.set(step.x, y + 32, step.z);
      this.beacon.visible = true;
    } else if (step.type === 'clear_wave' || step.type === 'clear_duo') {
      const isDuo = step.type === 'clear_duo';
      const total = step.count + (isDuo ? 2 : step.boss ? 1 : 0);
      for (let i = 0; i < step.count; i++) {
        const angle = (i / step.count) * Math.PI * 2;
        this.spawnEnemy(step.x + Math.cos(angle) * 11, step.z + Math.sin(angle) * 11, false, true);
      }
      if (isDuo) {
        this._spawnRivalDuo(true);
      } else if (step.boss) {
        this.spawnEnemy(step.x, step.z, true, true);
      }
      step._total = total;
      const y = getTerrainHeight(step.x, step.z);
      this.beacon.position.set(step.x, y + 32, step.z);
      this.beacon.visible = true;
    } else if (step.type === 'fly_rings') {
      for (const rc of step.rings) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(9.5, 0.85, 12, 36),
          new THREE.MeshBasicMaterial({ color: 0xfacc15 })
        );
        ring.position.set(rc.x, rc.y, rc.z);
        this.scene.add(ring);
        this.skyRings.push({ mesh: ring, x: rc.x, y: rc.y, z: rc.z, collected: false });
      }
    }
  }

  getCurrentStep() {
    if (!this.activeMission) return null;
    return this.activeMission.steps[this.stepIndex] || null;
  }

  getMissionHUDState() {
    if (!this.activeMission) return null;
    const step = this.getCurrentStep();
    let objectiveText = step ? step.desc : '';
    let target = null;

    if (step) {
      if (step.type === 'clear_wave' || step.type === 'clear_duo') {
        const alive = this.enemies.filter((e) => e.isMission).length;
        const done = Math.max(0, (step._total || step.count) - alive);
        objectiveText = step.type === 'clear_duo'
          ? `Defeat Banna & Sumon + Crew (${done}/${step._total || step.count})`
          : `${step.boss ? 'Defeat Gang Boss & Crew' : 'Eliminate Kala Gang'} (${done}/${step._total || step.count})`;
        const firstAlive = this.enemies.find((e) => e.isMission);
        target = firstAlive
          ? { x: firstAlive.mesh.position.x, z: firstAlive.mesh.position.z, color: '#ef4444' }
          : { x: step.x, z: step.z, color: '#ef4444' };
      } else if (step.type === 'fly_rings') {
        const nextRing = this.skyRings.find((r) => !r.collected);
        const collected = this.skyRings.filter((r) => r.collected).length;
        objectiveText = `Fly through Golden Sky Rings (${collected}/${this.skyRings.length})`;
        if (nextRing) target = { x: nextRing.x, z: nextRing.z, color: '#facc15' };
      } else if (step.type === 'reach' || step.type === 'enter_air') {
        target = { x: step.x, z: step.z, color: '#facc15' };
      }
    }

    return {
      title: this.activeMission.title,
      objective: objectiveText,
      reward: this.activeMission.reward,
      target
    };
  }

  getNearestEnemy(pos, maxDist = 36, maxVertical = 14) {
    const playerInEstate = this.world.isInsideEstate ? this.world.isInsideEstate(pos.x, pos.z) : false;
    const gateClosed = !!(this.world.mainGate && this.world.mainGate.collider.active);
    let best = null;
    let bestDist = maxDist;
    for (const e of this.enemies) {
      if (e.hp <= 0) continue;
      const ex = e.mesh.position.x;
      const ez = e.mesh.position.z;
      const enemyInEstate = this.world.isInsideEstate ? this.world.isInsideEstate(ex, ez) : false;
      // Don't auto-lock through solid Estate perimeter walls if gate is shut or away from open gate
      if (playerInEstate !== enemyInEstate) {
        const throughOpenGate = !gateClosed && Math.abs(pos.x + 460) < 10 && Math.abs(pos.z + 376) < 16 && Math.abs(ex + 460) < 12;
        if (!throughOpenGate) continue;
      }
      const dx = ex - pos.x;
      const dz = ez - pos.z;
      const dy = Math.abs(e.mesh.position.y - pos.y);
      if (dy > maxVertical) continue;
      const dist = Math.hypot(dx, dz);
      if (dist <= bestDist) {
        bestDist = dist;
        best = e;
      }
    }
    if (!best) return null;
    return {
      enemy: best,
      dist: bestDist,
      yaw: Math.atan2(best.mesh.position.x - pos.x, best.mesh.position.z - pos.z)
    };
  }

  firePlayerPistol(originPos, yaw, aimYaw = null, playerPos = null) {
    if (this.shootCooldown > 0 || this.wastedTimer > 0) return false;
    this.shootCooldown = 0.21;

    // 360-degree smart target lock onto nearest enemy within 48m; otherwise fire cleanly horizontally along aim/facing
    const lock = this.getNearestEnemy(playerPos || originPos, 48);
    let dir;
    if (lock) {
      const e = lock.enemy;
      dir = new THREE.Vector3(
        e.mesh.position.x - originPos.x,
        (e.mesh.position.y + 1.25) - originPos.y,
        e.mesh.position.z - originPos.z
      ).normalize();
    } else {
      const fx = aimYaw != null ? -Math.sin(aimYaw) : Math.sin(yaw);
      const fz = aimYaw != null ? -Math.cos(aimYaw) : Math.cos(yaw);
      dir = new THREE.Vector3(fx, 0.015, fz).normalize();
    }

    this._spawnBullet(originPos, dir, 82, true, 42, 0xfacc15);
    this._spawnSpark(originPos, 0xfef08a, 0.24, 0.07);
    this.cb.onSound('shoot');
    return true;
  }

  playerPunch(playerPos, yaw) {
    if (this.punchCooldown > 0 || this.wastedTimer > 0) return false;
    this.punchCooldown = 0.4;
    this.cb.onSound('punch');

    const fwdX = Math.sin(yaw);
    const fwdZ = Math.cos(yaw);
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      const dx = e.mesh.position.x - playerPos.x;
      const dz = e.mesh.position.z - playerPos.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 2.8) {
        const dot = (dx * fwdX + dz * fwdZ) / (dist || 1);
        if (dot > 0.1 || dist < 1.3) {
          e.mesh.position.x += (dx / (dist || 1)) * 1.4;
          e.mesh.position.z += (dz / (dist || 1)) * 1.4;
          this._damageEnemy(i, 48);
        }
      }
    }
    return true;
  }

  _spawnSpark(pos, color = 0xfacc15, size = 0.32, life = 0.14) {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(size, 6, 6),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.92 })
    );
    mesh.position.copy(pos);
    this.scene.add(mesh);
    this.sparks.push({ mesh, life, maxLife: life });
  }

  _spawnBullet(pos, dir, speed, fromPlayer, dmg, color) {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(fromPlayer ? 0.18 : 0.14, 6, 6),
      new THREE.MeshBasicMaterial({ color })
    );
    mesh.position.copy(pos);
    this.scene.add(mesh);
    this.bullets.push({
      mesh,
      prevX: pos.x,
      prevY: pos.y,
      prevZ: pos.z,
      vx: dir.x * speed,
      vy: dir.y * speed,
      vz: dir.z * speed,
      life: 1.2,
      fromPlayer,
      dmg
    });
  }

  _damageEnemy(index, dmg) {
    const e = this.enemies[index];
    if (!e) return;
    e.hp -= dmg;
    e.hitFlash = 0.14;
    if (e.isRivalDuo) {
      e.provoked = true;
      const bestie = this.enemies.find((other) => other.rivalId === e.partnerId);
      if (bestie) {
        bestie.provoked = true;
        if (!this._duoSpottedNotified) {
          this._duoSpottedNotified = true;
          this.cb.onToast(`🔥 ${bestie.rivalName}: Hey Zitu! Touch ${e.rivalName} & face BOTH of us!`);
        }
      }
    }
    const ratio = Math.max(0, e.hp / e.maxHp);
    e.hpFill.scale.x = Math.max(0.01, ratio);

    if (e.hp <= 0) {
      const pos = e.mesh.position.clone();
      this.scene.remove(e.mesh);
      this.enemies.splice(index, 1);

      // Drop Cash & Health
      this._spawnPickup(pos.x, pos.z, 'cash', e.isRivalDuo ? 25000 : e.isBoss ? 15000 : 2000);
      if (Math.random() < 0.45 || e.isBoss) {
        this._spawnPickup(pos.x + 1.2, pos.z + 0.8, 'health', 30);
      }
      if (e.isRivalDuo) {
        const survivor = this.enemies.find((other) => other.rivalId === e.partnerId);
        if (survivor && !this._duoRevengeNotified) {
          this._duoRevengeNotified = true;
          survivor.enraged = true;
          survivor.provoked = true;
          this.cb.onToast(`😡 ${survivor.rivalName}: NO! You hurt ${e.rivalName}! Avenging my best friend!`);
        } else {
          this.cb.onToast(`💀 ${e.rivalName} defeated! (+$25,000)`);
        }
      } else {
        this.cb.onToast(e.isBoss ? '💀 Kala Gang Boss defeated!' : '💥 Rival Gangster defeated! +$');
      }
    }
  }

  _spawnPickup(x, z, type, value) {
    const color = type === 'cash' ? 0x22c55e : 0xef4444;
    const geo = type === 'cash' ? new THREE.BoxGeometry(0.6, 0.35, 0.35) : new THREE.OctahedronGeometry(0.38, 0);
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color }));
    const y = getTerrainHeight(x, z) + 0.6;
    mesh.position.set(x, y, z);
    this.scene.add(mesh);
    this.pickups.push({ mesh, type, value, life: 35 });
  }

  _damagePlayer(dmg) {
    if (this.wastedTimer > 0) return;
    this.playerHP = Math.max(0, this.playerHP - dmg);
    if (this.playerHP <= 0) {
      this.wastedTimer = 2.4;
      this.cb.onWasted();
    }
  }

  _advanceStep() {
    this.stepIndex++;
    if (this.stepIndex >= this.activeMission.steps.length) {
      const finished = this.activeMission;
      this.cash += finished.reward;
      this.completedIds.add(finished.id);
      this._clearMissionObjects();
      this.cb.onMissionPassed(finished);

      // Auto-queue next mission cleanly + respawn free-roam Banna & Sumon duo if needed
      if (!this._hasAliveRivalDuo()) {
        this.rivalRespawnTimer = 4.0;
      }
      const idx = MISSION_LIST.findIndex((m) => m.id === finished.id);
      const next = MISSION_LIST[(idx + 1) % MISSION_LIST.length];
      setTimeout(() => {
        if (!this.activeMission || this.activeMission.id === finished.id) {
          this.startMission(next.id, true);
        }
      }, 2800);
    } else {
      this._setupCurrentStep();
      const s = this.getCurrentStep();
      if (s) this.cb.onToast(`Next Objective: ${s.desc}`);
    }
  }

  update(dt, time, { playerPos, activeVehicle, cameraPos }) {
    this.shootCooldown = Math.max(0, this.shootCooldown - dt);
    this.punchCooldown = Math.max(0, this.punchCooldown - dt);
    this.duoChatCooldown = Math.max(0, this.duoChatCooldown - dt);

    // Respawn free-roam Banna Bhai & Sumon Bhai together if defeated outside mission
    if (!this._hasAliveRivalDuo() && this.activeMission?.id !== 'm6_banna_sumon') {
      if (this.rivalRespawnTimer <= 0) this.rivalRespawnTimer = 22.0;
      this.rivalRespawnTimer -= dt;
      if (this.rivalRespawnTimer <= 0) {
        this._spawnRivalDuo(false);
        this.cb.onToast('🔥 Banna Bhai & Sumon Bhai are back at their Downtown Turf!');
      }
    }

    if (this.wastedTimer > 0) {
      this.wastedTimer -= dt;
      if (this.wastedTimer <= 0) {
        this.playerHP = this.maxHP;
        this.cb.onRespawnAtHospital();
      }
      return;
    }

    // Gentle passive health regen when out of combat up to 100 near Mansion / Hospital
    if (this.playerHP < this.maxHP && Math.hypot(playerPos.x - 240, playerPos.z + 512) < 28) {
      this.playerHP = Math.min(this.maxHP, this.playerHP + 18 * dt);
    }

    // Update bullets & swept-segment hit detection (prevents fast bullets tunneling past enemies)
    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const b = this.bullets[i];
      b.life -= dt;
      b.prevX = b.mesh.position.x;
      b.prevY = b.mesh.position.y;
      b.prevZ = b.mesh.position.z;
      b.mesh.position.x += b.vx * dt;
      b.mesh.position.y += b.vy * dt;
      b.mesh.position.z += b.vz * dt;

      const sx = b.mesh.position.x - b.prevX;
      const sy = b.mesh.position.y - b.prevY;
      const sz = b.mesh.position.z - b.prevZ;
      const segLenSq = sx * sx + sy * sy + sz * sz || 1e-6;

      let hit = false;
      if (b.mesh.position.y < getTerrainHeight(b.mesh.position.x, b.mesh.position.z) - 0.1 ||
          (this.world.isBulletBlockedByEstate && this.world.isBulletBlockedByEstate(b.mesh.position.x, b.mesh.position.y, b.mesh.position.z))) {
        this._spawnSpark(b.mesh.position, 0xe2e8f0, 0.22, 0.1);
        hit = true;
      }
      if (!hit && b.fromPlayer) {
        for (let ei = this.enemies.length - 1; ei >= 0; ei--) {
          const e = this.enemies[ei];
          const ex = e.mesh.position.x;
          const ey = e.mesh.position.y + 1.15;
          const ez = e.mesh.position.z;
          const t = Math.max(0, Math.min(1, ((ex - b.prevX) * sx + (ey - b.prevY) * sy + (ez - b.prevZ) * sz) / segLenSq));
          const cx = b.prevX + sx * t;
          const cy = b.prevY + sy * t;
          const cz = b.prevZ + sz * t;
          const distXZ = Math.hypot(cx - ex, cz - ez);
          if (distXZ < (e.isBoss ? 1.45 : 1.25) && Math.abs(cy - ey) < 1.65) {
            this._spawnSpark(new THREE.Vector3(cx, cy, cz), 0xfb923c, 0.36, 0.16);
            this._damageEnemy(ei, b.dmg);
            hit = true;
            break;
          }
        }
      } else {
        const px = playerPos.x;
        const py = playerPos.y + 1.1;
        const pz = playerPos.z;
        const t = Math.max(0, Math.min(1, ((px - b.prevX) * sx + (py - b.prevY) * sy + (pz - b.prevZ) * sz) / segLenSq));
        const cx = b.prevX + sx * t;
        const cy = b.prevY + sy * t;
        const cz = b.prevZ + sz * t;
        const distP = Math.hypot(cx - px, cz - pz);
        if (distP < 0.9 && Math.abs(cy - py) < 1.35) {
          this._damagePlayer(activeVehicle ? Math.ceil(b.dmg * 0.45) : b.dmg);
          hit = true;
        }
      }

      if (hit || b.life <= 0) {
        this.scene.remove(b.mesh);
        this.bullets.splice(i, 1);
      }
    }

    // Update muzzle & hit sparks
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const sp = this.sparks[i];
      sp.life -= dt;
      const ratio = Math.max(0, sp.life / sp.maxLife);
      sp.mesh.scale.setScalar(1 + (1 - ratio) * 1.4);
      sp.mesh.material.opacity = ratio;
      if (sp.life <= 0) {
        this.scene.remove(sp.mesh);
        this.sparks.splice(i, 1);
      }
    }

    // Update Enemy Gangsters AI
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      const pos = e.mesh.position;
      const dx = playerPos.x - pos.x;
      const dz = playerPos.z - pos.z;
      const dist = Math.hypot(dx, dz);

      // Vehicle ramming takedown
      if (activeVehicle && Math.abs(activeVehicle.speed) > 6 && activeVehicle.category !== 'heli' && activeVehicle.category !== 'plane') {
        const vx = activeVehicle.mesh.position.x - pos.x;
        const vz = activeVehicle.mesh.position.z - pos.z;
        if (Math.hypot(vx, vz) < 2.6 && Math.abs(activeVehicle.mesh.position.y - pos.y) < 2.2) {
          this._damageEnemy(i, 120);
          continue;
        }
      }

      // Face camera on HP bar
      if (cameraPos) {
        e.hpBg.lookAt(cameraPos);
        e.hpFill.lookAt(cameraPos);
      }

      const bestie = e.isRivalDuo ? this.enemies.find((other) => other.rivalId === e.partnerId) : null;
      const playerInEstate = this.world.isInsideEstate ? this.world.isInsideEstate(playerPos.x, playerPos.z) : false;
      const enemyInEstate = this.world.isInsideEstate ? this.world.isInsideEstate(pos.x, pos.z) : false;
      const blockedByWall = playerInEstate !== enemyInEstate;
      const aggroRange = e.isMission ? 78 : (e.isRivalDuo ? 44 : 34);
      const engaged = !blockedByWall && (e.provoked || (dist < aggroRange && Math.abs(playerPos.y - pos.y) < 12));

      if (engaged) {
        if (e.isRivalDuo) {
          if (bestie && !bestie.provoked) bestie.provoked = true;
          if (!this._duoSpottedNotified && dist < 42) {
            this._duoSpottedNotified = true;
            this.cb.onToast('🔥 Banna Bhai & Sumon Bhai spotted Zitu! Best-friend rivals attack together!');
          }
        }
        e.mesh.rotation.y = Math.atan2(dx, dz);
        // Duo flank offset so Banna & Sumon fight side-by-side without stacking
        let goalX = playerPos.x;
        let goalZ = playerPos.z;
        if (e.isRivalDuo && bestie) {
          const perpX = -dz / (dist || 1);
          const perpZ = dx / (dist || 1);
          const side = e.rivalId === 'banna' ? -2.6 : 2.6;
          goalX += perpX * side;
          goalZ += perpZ * side;
        }
        const gdx = goalX - pos.x;
        const gdz = goalZ - pos.z;
        const gDist = Math.hypot(gdx, gdz);
        if (gDist > 10.5) {
          const spd = e.enraged ? 6.8 : e.isBoss ? 5.4 : 4.5;
          const nx = pos.x + (gdx / gDist) * spd * dt;
          const nz = pos.z + (gdz / gDist) * spd * dt;
          const resolved = this.world.resolveSteppedCollision(pos.x, pos.y + 0.5, pos.z, nx, nz, 0.65, true);
          pos.x = resolved.x;
          pos.z = resolved.z;
          pos.y = getTerrainHeight(pos.x, pos.z);
        }

        // Shoot back
        e.fireCooldown -= dt;
        if (e.fireCooldown <= 0 && dist < 38) {
          e.fireCooldown = e.enraged ? 0.68 : e.isBoss ? 0.92 : 1.55;
          const origin = new THREE.Vector3(pos.x, pos.y + 1.35, pos.z);
          const target = new THREE.Vector3(
            playerPos.x + (Math.random() - 0.5) * 1.4,
            playerPos.y + 1.15,
            playerPos.z + (Math.random() - 0.5) * 1.4
          );
          const dir = target.sub(origin).normalize();
          const bulletCol = e.rivalId === 'sumon' ? 0x38bdf8 : 0xff3b3b;
          this._spawnBullet(origin, dir, 40, false, e.enraged ? 14 : e.isBoss ? 11 : 7, bulletCol);
        }
      } else if (e.isRivalDuo && bestie) {
        // Stay close together as best friends when hanging out at Turf
        const bdx = bestie.mesh.position.x - pos.x;
        const bdz = bestie.mesh.position.z - pos.z;
        const bDist = Math.hypot(bdx, bdz);
        if (bDist > 7.0) {
          const nx = pos.x + (bdx / bDist) * 3.8 * dt;
          const nz = pos.z + (bdz / bDist) * 3.8 * dt;
          const resolved = this.world.resolveSteppedCollision(pos.x, pos.y + 0.5, pos.z, nx, nz, 0.65, true);
          pos.x = resolved.x;
          pos.z = resolved.z;
          pos.y = getTerrainHeight(pos.x, pos.z);
          e.mesh.rotation.y = Math.atan2(bdx, bdz);
        }
      }
    }

    // Update Pickups
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const p = this.pickups[i];
      p.life -= dt;
      p.mesh.rotation.y += dt * 2.6;
      const dist = Math.hypot(p.mesh.position.x - playerPos.x, p.mesh.position.z - playerPos.z);
      if (dist < 2.2) {
        if (p.type === 'cash') {
          this.cash += p.value;
          this.cb.onToast(`💵 +$${p.value.toLocaleString()}`);
        } else {
          this.playerHP = Math.min(this.maxHP, this.playerHP + p.value);
          this.cb.onToast(`❤️ +${p.value} HP`);
        }
        this.cb.onSound('pickup');
        this.scene.remove(p.mesh);
        this.pickups.splice(i, 1);
        continue;
      }
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        this.pickups.splice(i, 1);
      }
    }

    // Animate beacon & check mission progress
    if (this.beacon.visible) {
      this.beacon.rotation.y += dt * 1.5;
    }

    const step = this.getCurrentStep();
    if (!step) return;

    if (step.type === 'enter_vehicle') {
      if (activeVehicle && (activeVehicle.category === 'car' || activeVehicle.category === 'bike')) {
        this._advanceStep();
      }
    } else if (step.type === 'reach') {
      if (Math.hypot(playerPos.x - step.x, playerPos.z - step.z) <= step.radius) {
        this._advanceStep();
      }
    } else if (step.type === 'clear_wave' || step.type === 'clear_duo') {
      const alive = this.enemies.filter((e) => e.isMission).length;
      if (alive === 0) {
        this._advanceStep();
      }
    } else if (step.type === 'enter_air') {
      if (activeVehicle && (activeVehicle.category === 'plane' || activeVehicle.category === 'heli')) {
        this._advanceStep();
      }
    } else if (step.type === 'fly_rings') {
      for (const r of this.skyRings) {
        if (r.collected) continue;
        r.mesh.rotation.y += dt * 1.2;
        const d = Math.hypot(playerPos.x - r.x, playerPos.z - r.z);
        if (d < 13 && Math.abs(playerPos.y - r.y) < 13) {
          r.collected = true;
          r.mesh.visible = false;
          this.cb.onSound('pickup');
          this.cb.onToast('✨ Sky Ring Cleared!');
        }
      }
      if (this.skyRings.every((r) => r.collected)) {
        this._advanceStep();
      }
    }
  }
}
