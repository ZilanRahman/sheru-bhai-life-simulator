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
      { type: 'reach', x: 962, z: 0, radius: 28, desc: 'Go to Golden Beach & Pier' },
      { type: 'clear_wave', x: 985, z: 0, count: 5, boss: true, desc: 'Defeat Kala Gang Boss & Guards' }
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
  }
];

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
    this.bullets = []; // { mesh, vx, vy, vz, life, fromPlayer, dmg }
    this.pickups = []; // { mesh, type: 'cash'|'health', value, life }
    this.skyRings = []; // { mesh, x, y, z, collected }
    this.beacon = null;

    this.activeMission = null;
    this.stepIndex = 0;
    this.completedIds = new Set();
    this.shootCooldown = 0;
    this.punchCooldown = 0;

    this._buildBeacon();
    this._spawnAmbientGangsters();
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
    } else if (step.type === 'clear_wave') {
      const total = step.count + (step.boss ? 1 : 0);
      for (let i = 0; i < step.count; i++) {
        const angle = (i / step.count) * Math.PI * 2;
        this.spawnEnemy(step.x + Math.cos(angle) * 10, step.z + Math.sin(angle) * 10, false, true);
      }
      if (step.boss) {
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
      if (step.type === 'clear_wave') {
        const alive = this.enemies.filter((e) => e.isMission).length;
        const done = Math.max(0, (step._total || step.count) - alive);
        objectiveText = `${step.boss ? 'Defeat Gang Boss & Crew' : 'Eliminate Kala Gang'} (${done}/${step._total || step.count})`;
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

  firePlayerPistol(originPos, yaw, camPitch = 0) {
    if (this.shootCooldown > 0 || this.wastedTimer > 0) return false;
    this.shootCooldown = 0.24;

    // Aim along player's facing direction (plus slight auto-aim assist toward nearby enemy in front!)
    let dir = new THREE.Vector3(Math.sin(yaw), Math.max(-0.18, Math.min(0.18, -camPitch * 0.35)), Math.cos(yaw)).normalize();
    let bestScore = 0.65; // cosine threshold (~50 deg cone)
    for (const e of this.enemies) {
      const toE = new THREE.Vector3(
        e.mesh.position.x - originPos.x,
        (e.mesh.position.y + 1.2) - originPos.y,
        e.mesh.position.z - originPos.z
      );
      const dist = toE.length();
      if (dist > 45 || dist < 0.5) continue;
      toE.normalize();
      const dot = dir.dot(toE);
      if (dot > bestScore) {
        bestScore = dot;
        dir = toE;
      }
    }

    this._spawnBullet(originPos, dir, 72, true, 38, 0xfacc15);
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

  _spawnBullet(pos, dir, speed, fromPlayer, dmg, color) {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(fromPlayer ? 0.14 : 0.12, 6, 6),
      new THREE.MeshBasicMaterial({ color })
    );
    mesh.position.copy(pos);
    this.scene.add(mesh);
    this.bullets.push({
      mesh,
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
    const ratio = Math.max(0, e.hp / e.maxHp);
    e.hpFill.scale.x = Math.max(0.01, ratio);

    if (e.hp <= 0) {
      const pos = e.mesh.position.clone();
      this.scene.remove(e.mesh);
      this.enemies.splice(index, 1);

      // Drop Cash & Health
      this._spawnPickup(pos.x, pos.z, 'cash', e.isBoss ? 15000 : 2000);
      if (Math.random() < 0.45 || e.isBoss) {
        this._spawnPickup(pos.x + 1.2, pos.z + 0.8, 'health', 30);
      }
      this.cb.onToast(e.isBoss ? '💀 Kala Gang Boss defeated!' : '💥 Rival Gangster defeated! +$');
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

      // Auto-queue next mission cleanly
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

    // Update bullets & hit detection
    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const b = this.bullets[i];
      b.life -= dt;
      b.mesh.position.x += b.vx * dt;
      b.mesh.position.y += b.vy * dt;
      b.mesh.position.z += b.vz * dt;

      let hit = false;
      if (b.fromPlayer) {
        for (let ei = this.enemies.length - 1; ei >= 0; ei--) {
          const e = this.enemies[ei];
          const ex = e.mesh.position.x;
          const ey = e.mesh.position.y + 1.1;
          const ez = e.mesh.position.z;
          const dist = Math.hypot(b.mesh.position.x - ex, b.mesh.position.z - ez);
          if (dist < (e.isBoss ? 1.1 : 0.85) && Math.abs(b.mesh.position.y - ey) < 1.35) {
            this._damageEnemy(ei, b.dmg);
            hit = true;
            break;
          }
        }
      } else {
        const distP = Math.hypot(b.mesh.position.x - playerPos.x, b.mesh.position.z - playerPos.z);
        if (distP < 0.85 && Math.abs(b.mesh.position.y - (playerPos.y + 1.1)) < 1.3) {
          this._damagePlayer(activeVehicle ? Math.ceil(b.dmg * 0.45) : b.dmg);
          hit = true;
        }
      }

      if (hit || b.life <= 0) {
        this.scene.remove(b.mesh);
        this.bullets.splice(i, 1);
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

      const aggroRange = e.isMission ? 75 : 34;
      if (dist < aggroRange && Math.abs(playerPos.y - pos.y) < 12) {
        e.mesh.rotation.y = Math.atan2(dx, dz);
        if (dist > 11) {
          const spd = e.isBoss ? 5.2 : 4.5;
          const nx = pos.x + (dx / dist) * spd * dt;
          const nz = pos.z + (dz / dist) * spd * dt;
          const resolved = this.world.resolveCollision(nx, pos.y + 0.5, nz, 0.65);
          pos.x = resolved.x;
          pos.z = resolved.z;
          pos.y = getTerrainHeight(pos.x, pos.z);
        }

        // Shoot back
        e.fireCooldown -= dt;
        if (e.fireCooldown <= 0 && dist < 34) {
          e.fireCooldown = e.isBoss ? 0.95 : 1.55;
          const origin = new THREE.Vector3(pos.x, pos.y + 1.35, pos.z);
          const target = new THREE.Vector3(
            playerPos.x + (Math.random() - 0.5) * 1.4,
            playerPos.y + 1.15,
            playerPos.z + (Math.random() - 0.5) * 1.4
          );
          const dir = target.sub(origin).normalize();
          this._spawnBullet(origin, dir, 38, false, e.isBoss ? 12 : 7, 0xff3b3b);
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
    } else if (step.type === 'clear_wave') {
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
