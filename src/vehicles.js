import * as THREE from '../vendor/three.module.min.js';
import { getTerrainHeight } from './world.js';

export const VEHICLE_CATALOG = [
  {
    id: 'aurum_gt',
    name: 'Aurum GT',
    category: 'car',
    typeLabel: 'Golden Supercar',
    icon: '🏎️',
    primary: 0xf4c430,
    secondary: 0x18181b,
    maxSpeed: 29,
    accel: 20,
    turnRate: 2.05
  },
  {
    id: 'viper_noir',
    name: 'Viper Noir',
    category: 'car',
    typeLabel: 'Obsidian Hypercar',
    icon: '🚘',
    primary: 0x171717,
    secondary: 0xe6b83a,
    maxSpeed: 32,
    accel: 23,
    turnRate: 2.15
  },
  {
    id: 'crimson_stallion',
    name: 'Crimson Stallion',
    category: 'car',
    typeLabel: 'Ruby Luxury Coupe',
    icon: '🏁',
    primary: 0xc81e3a,
    secondary: 0xfde047,
    maxSpeed: 28,
    accel: 19,
    turnRate: 2.0
  },
  {
    id: 'sheru_gp',
    name: 'Sheru GP',
    category: 'bike',
    typeLabel: 'Gold-Black Superbike',
    icon: '🏍️',
    primary: 0x18181b,
    secondary: 0xe6b83a,
    maxSpeed: 31,
    accel: 24,
    turnRate: 2.3
  },
  {
    id: 'royal_gp',
    name: 'Royal White GP',
    category: 'bike',
    typeLabel: 'White & Gold Superbike',
    icon: '⚡',
    primary: 0xf8fafc,
    secondary: 0xe6b83a,
    maxSpeed: 30,
    accel: 23,
    turnRate: 2.3
  },
  {
    id: 'bhai_chopper',
    name: 'Bhai Chopper',
    category: 'heli',
    typeLabel: 'Gold-Black Helicopter',
    icon: '🚁',
    primary: 0x18181b,
    secondary: 0xe6b83a,
    maxSpeed: 36,
    accel: 22,
    turnRate: 1.75
  },
  {
    id: 'royal_air',
    name: 'Royal Air VIP',
    category: 'heli',
    typeLabel: 'White & Gold Helicopter',
    icon: '✨',
    primary: 0xf8fafc,
    secondary: 0xe6b83a,
    maxSpeed: 38,
    accel: 24,
    turnRate: 1.8
  }
];

function makeWheel(radius, width, rimMat) {
  // Separate steerPivot (Y-axis) and spinPivot (X-axis) so front wheels steer cleanly without axis wobble
  const steerPivot = new THREE.Group();
  const spinPivot = new THREE.Group();
  steerPivot.add(spinPivot);

  const tireMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.72, metalness: 0.1 });
  const tireGeo = new THREE.CylinderGeometry(radius, radius, width, 24);
  tireGeo.rotateZ(Math.PI / 2);
  const tire = new THREE.Mesh(tireGeo, tireMat);
  tire.castShadow = true;

  const rimGeo = new THREE.CylinderGeometry(radius * 0.64, radius * 0.64, width + 0.02, 18);
  rimGeo.rotateZ(Math.PI / 2);
  const rim = new THREE.Mesh(rimGeo, rimMat);

  const spokeGroup = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(width + 0.04, radius * 1.15, 0.055), rimMat);
    spoke.rotation.x = (i / 5) * Math.PI;
    spokeGroup.add(spoke);
  }

  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.18, radius * 0.18, width + 0.06, 12),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.8 })
  );
  hub.rotation.z = Math.PI / 2;

  spinPivot.add(tire, rim, spokeGroup, hub);
  return { steerPivot, spinPivot };
}

function buildCarMesh(spec) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: spec.primary,
    metalness: 0.85,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: spec.secondary,
    metalness: 0.9,
    roughness: 0.18
  });
  const carbonMat = new THREE.MeshStandardMaterial({
    color: 0x111827,
    metalness: 0.35,
    roughness: 0.45
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b1220,
    metalness: 0.1,
    roughness: 0.05,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.84
  });

  const profile = new THREE.Shape();
  profile.moveTo(-2.45, 0.25);
  profile.lineTo(2.48, 0.25);
  profile.lineTo(2.55, 0.44);
  profile.lineTo(2.15, 0.68);
  profile.lineTo(1.1, 0.84);
  profile.lineTo(0.3, 1.24);
  profile.lineTo(-0.78, 1.24);
  profile.lineTo(-1.82, 0.94);
  profile.lineTo(-2.42, 0.86);
  profile.lineTo(-2.5, 0.42);
  profile.closePath();

  const extrudeGeo = new THREE.ExtrudeGeometry(profile, {
    depth: 1.96,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.11,
    bevelSegments: 3
  });
  extrudeGeo.center();
  extrudeGeo.rotateY(Math.PI / 2);

  const chassis = new THREE.Mesh(extrudeGeo, bodyMat);
  chassis.position.set(0, 0.74, 0);
  chassis.castShadow = true;
  chassis.receiveShadow = true;
  g.add(chassis);

  const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.44, 1.95), glassMat);
  canopy.position.set(0, 1.06, -0.18);
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.1, 1.15), glassMat);
  windshield.position.set(0, 1.01, 0.72);
  windshield.rotation.x = 0.44;
  g.add(canopy, windshield);

  const splitter = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.08, 0.55), carbonMat);
  splitter.position.set(0, 0.26, 2.38);
  const diffuser = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.2, 0.35), carbonMat);
  diffuser.position.set(0, 0.3, -2.42);
  g.add(splitter, diffuser);

  for (const sx of [-1.08, 1.08]) {
    const intake = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.32, 0.85), carbonMat);
    intake.position.set(sx, 0.62, -0.75);
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 0.14), bodyMat);
    mirror.position.set(sx * 1.06, 0.94, 0.68);
    g.add(intake, mirror);
  }

  const spoiler = new THREE.Mesh(new THREE.BoxGeometry(2.22, 0.07, 0.4), trimMat);
  spoiler.position.set(0, 1.24, -2.28);
  spoiler.castShadow = true;
  for (const sx of [-0.72, 0.72]) {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.32, 0.22), carbonMat);
    strut.position.set(sx, 1.08, -2.25);
    g.add(strut);
  }
  g.add(spoiler);

  const headMat = new THREE.MeshBasicMaterial({ color: 0xfefce8 });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xff2244 });
  for (const sx of [-0.76, 0.76]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.08, 0.1), headMat);
    hl.position.set(sx, 0.58, 2.52);
    g.add(hl);
  }
  const tailBar = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.08, 0.08), tailMat);
  tailBar.position.set(0, 0.78, -2.52);
  g.add(tailBar);

  for (const ex of [-0.58, -0.38, 0.38, 0.58]) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.22, 10), trimMat);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(ex, 0.32, -2.52);
    g.add(pipe);
  }

  const wheels = [];
  for (const [wx, wz, isFront] of [
    [-1.12, 1.54, true],
    [1.12, 1.54, true],
    [-1.12, -1.52, false],
    [1.12, -1.52, false]
  ]) {
    const w = makeWheel(0.42, 0.34, trimMat);
    w.steerPivot.position.set(wx, 0.42, wz);
    g.add(w.steerPivot);
    wheels.push({ steerPivot: w.steerPivot, spinPivot: w.spinPivot, isFront });
  }

  const riderAnchor = new THREE.Object3D();
  riderAnchor.position.set(-0.42, 0.1, -0.15);
  g.add(riderAnchor);

  return { mesh: g, wheels, riderAnchor, seatOffset: new THREE.Vector3(-0.42, 0.1, -0.15) };
}

function buildBikeMesh(spec) {
  const g = new THREE.Group();
  const bodyGroup = new THREE.Group();
  g.add(bodyGroup);

  const primaryMat = new THREE.MeshPhysicalMaterial({
    color: spec.primary,
    metalness: 0.75,
    roughness: 0.18,
    clearcoat: 0.9
  });
  const goldMat = new THREE.MeshStandardMaterial({ color: spec.secondary, metalness: 0.92, roughness: 0.16 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.35 });

  const bikeShape = new THREE.Shape();
  bikeShape.moveTo(-0.95, 0.56);
  bikeShape.lineTo(-0.25, 0.62);
  bikeShape.lineTo(0.25, 0.96);
  bikeShape.lineTo(0.75, 0.94);
  bikeShape.lineTo(1.12, 0.65);
  bikeShape.lineTo(0.72, 0.36);
  bikeShape.lineTo(-0.45, 0.38);
  bikeShape.lineTo(-1.05, 0.74);
  bikeShape.closePath();

  const fairingGeo = new THREE.ExtrudeGeometry(bikeShape, {
    depth: 0.38,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 2
  });
  fairingGeo.center();
  fairingGeo.rotateY(Math.PI / 2);
  const fairing = new THREE.Mesh(fairingGeo, primaryMat);
  fairing.position.set(0, 0.76, 0.04);
  fairing.castShadow = true;
  bodyGroup.add(fairing);

  // Sculpted Saddle & Tank Trim
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.1, 0.54), darkMetal);
  seat.position.set(0, 0.89, -0.24);
  const tankTrim = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.52), goldMat);
  tankTrim.position.set(0, 1.0, 0.2);
  const windscreen = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.32, 0.06),
    new THREE.MeshPhysicalMaterial({ color: 0x0f172a, roughness: 0.08, transparent: true, opacity: 0.75 })
  );
  windscreen.position.set(0, 1.12, 0.78);
  windscreen.rotation.x = -0.6;
  bodyGroup.add(seat, tankTrim, windscreen);

  // Twin Exhausts & Taillight
  for (const fx of [-0.14, 0.14]) {
    const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.72, 10), goldMat);
    exhaust.rotation.x = Math.PI / 2 - 0.18;
    exhaust.position.set(fx * 1.75, 0.45, -0.58);
    bodyGroup.add(exhaust);
  }
  const taillight = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.06), new THREE.MeshBasicMaterial({ color: 0xff2244 }));
  taillight.position.set(0, 0.88, -1.04);
  bodyGroup.add(taillight);

  // Front Steerable Fork + Handlebar + Front Wheel Assembly
  const frontSteerGroup = new THREE.Group();
  frontSteerGroup.position.set(0, 0, 0.74);
  bodyGroup.add(frontSteerGroup);

  for (const fx of [-0.14, 0.14]) {
    const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.75, 10), goldMat);
    fork.position.set(fx, 0.72, 0.04);
    fork.rotation.x = -0.35;
    frontSteerGroup.add(fork);
  }
  const handleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.88, 10), darkMetal);
  handleBar.rotation.z = Math.PI / 2;
  handleBar.position.set(0, 1.08, -0.14);
  const headlight = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 0.08), new THREE.MeshBasicMaterial({ color: 0xfffbeb }));
  headlight.position.set(0, 0.86, 0.4);
  frontSteerGroup.add(handleBar, headlight);

  const frontW = makeWheel(0.36, 0.22, goldMat);
  frontW.steerPivot.position.set(0, 0.36, 0.21);
  frontSteerGroup.add(frontW.steerPivot);

  const rearW = makeWheel(0.36, 0.24, goldMat);
  rearW.steerPivot.position.set(0, 0.36, -0.92);
  bodyGroup.add(rearW.steerPivot);

  const wheels = [
    { steerPivot: frontSteerGroup, spinPivot: frontW.spinPivot, isFront: true },
    { steerPivot: rearW.steerPivot, spinPivot: rearW.spinPivot, isFront: false }
  ];

  // Rider anchor mounted inside leanGroup so Sheru leans smoothly with the bike
  const riderAnchor = new THREE.Object3D();
  riderAnchor.position.set(0, -0.02, -0.2);
  bodyGroup.add(riderAnchor);

  return {
    mesh: g,
    leanGroup: bodyGroup,
    riderAnchor,
    wheels,
    seatOffset: new THREE.Vector3(0, -0.02, -0.2)
  };
}

function buildHeliMesh(spec) {
  const g = new THREE.Group();
  const bodyGroup = new THREE.Group();
  g.add(bodyGroup);

  const primaryMat = new THREE.MeshPhysicalMaterial({
    color: spec.primary,
    metalness: 0.78,
    roughness: 0.16,
    clearcoat: 0.9
  });
  const goldMat = new THREE.MeshStandardMaterial({ color: spec.secondary, metalness: 0.92, roughness: 0.16 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b1220,
    metalness: 0.15,
    roughness: 0.04,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.72
  });

  const hull = new THREE.Mesh(new THREE.SphereGeometry(1.25, 22, 16), primaryMat);
  hull.scale.set(0.95, 0.86, 2.05);
  hull.position.set(0, 1.48, 0.35);
  hull.castShadow = true;

  const canopy = new THREE.Mesh(new THREE.SphereGeometry(1.14, 20, 14), glassMat);
  canopy.scale.set(0.92, 0.76, 1.45);
  canopy.position.set(0, 1.52, 1.38);

  const cowling = new THREE.Mesh(new THREE.CapsuleGeometry(0.48, 1.5, 8, 12), primaryMat);
  cowling.rotation.x = Math.PI / 2;
  cowling.position.set(0, 2.38, -0.1);
  cowling.castShadow = true;

  const belt = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.08, 8, 28), goldMat);
  belt.rotation.x = Math.PI / 2;
  belt.scale.set(0.96, 1.95, 1);
  belt.position.set(0, 1.28, 0.35);

  const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.42, 4.6, 14), primaryMat);
  boom.rotation.x = Math.PI / 2;
  boom.position.set(0, 1.68, -3.55);
  boom.castShadow = true;

  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.45, 0.95), goldMat);
  fin.position.set(0, 2.25, -5.65);
  fin.rotation.x = -0.22;

  const hStab = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.08, 0.45), goldMat);
  hStab.position.set(0, 1.72, -4.9);

  for (const sx of [-1.05, 1.05]) {
    const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4.5, 10), goldMat);
    skid.rotation.x = Math.PI / 2;
    skid.position.set(sx, 0.12, 0.35);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), goldMat);
    tip.position.set(sx, 0.18, 2.62);
    const strut1 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.95, 8), goldMat);
    strut1.position.set(sx * 0.85, 0.52, 1.25);
    strut1.rotation.z = sx * 0.28;
    const strut2 = strut1.clone();
    strut2.position.z = -0.8;
    bodyGroup.add(skid, tip, strut1, strut2);
  }

  const mainRotor = new THREE.Group();
  mainRotor.position.set(0, 2.86, 0.15);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.55, 12), goldMat);
  mast.position.y = -0.22;
  const hubCap = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), goldMat);
  const bladeMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.28 });
  const blade1 = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.04, 0.32), bladeMat);
  const blade2 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 9.6), bladeMat);
  mainRotor.add(mast, hubCap, blade1, blade2);

  const tailRotor = new THREE.Group();
  tailRotor.position.set(0.2, 2.25, -5.75);
  const tailBlade = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.65, 0.18), goldMat);
  tailRotor.add(tailBlade);

  const riderAnchor = new THREE.Object3D();
  riderAnchor.position.set(0, 0.18, 0.9);
  bodyGroup.add(riderAnchor);

  bodyGroup.add(hull, canopy, cowling, belt, boom, fin, hStab, mainRotor, tailRotor);
  return {
    mesh: g,
    tiltGroup: bodyGroup,
    riderAnchor,
    mainRotor,
    tailRotor,
    seatOffset: new THREE.Vector3(0, 0.18, 0.9)
  };
}

export class VehicleManager {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.vehicles = [];
    this.starterIds = new Set();

    const aurum = this.spawnVehicle('aurum_gt', -464, -404, 0.45, true);
    const bike = this.spawnVehicle('sheru_gp', -454, -406, -0.4, true);
    const heli = this.spawnVehicle('bhai_chopper', -482, -401, 0.55, true);
    this.starterIds.add(aurum.uid);
    this.starterIds.add(bike.uid);
    this.starterIds.add(heli.uid);
  }

  spawnVehicle(catalogId, x, z, yaw = 0, isStarter = false) {
    const spec = VEHICLE_CATALOG.find((v) => v.id === catalogId) || VEHICLE_CATALOG[0];
    let built;
    if (spec.category === 'car') built = buildCarMesh(spec);
    else if (spec.category === 'bike') built = buildBikeMesh(spec);
    else built = buildHeliMesh(spec);

    const y = getTerrainHeight(x, z);
    built.mesh.position.set(x, y, z);
    built.mesh.rotation.y = yaw;
    this.scene.add(built.mesh);

    const veh = {
      uid: `${spec.id}_${Math.random().toString(36).slice(2, 8)}`,
      spec,
      category: spec.category,
      mesh: built.mesh,
      wheels: built.wheels || [],
      leanGroup: built.leanGroup || null,
      tiltGroup: built.tiltGroup || null,
      riderAnchor: built.riderAnchor || null,
      mainRotor: built.mainRotor || null,
      tailRotor: built.tailRotor || null,
      seatOffset: built.seatOffset,
      isStarter,
      vx: 0,
      vy: 0,
      vz: 0,
      speed: 0,
      yaw,
      steerAngle: 0,
      rotorSpeed: spec.category === 'heli' ? 2.5 : 0,
      occupied: false
    };

    this.vehicles.push(veh);
    return veh;
  }

  clearExtraVehicles(currentVehicle) {
    let removed = 0;
    this.vehicles = this.vehicles.filter((v) => {
      if (v.isStarter || v === currentVehicle) return true;
      this.scene.remove(v.mesh);
      removed++;
      return false;
    });
    return removed;
  }

  findNearestVehicle(pos, maxDist = 6.2) {
    let best = null;
    let bestDist = maxDist;
    for (const v of this.vehicles) {
      const d = Math.hypot(v.mesh.position.x - pos.x, v.mesh.position.z - pos.z);
      const dy = Math.abs(v.mesh.position.y - pos.y);
      if (d < bestDist && dy < 4.5) {
        bestDist = d;
        best = v;
      }
    }
    if (this.world.trafficCars) {
      for (const tc of this.world.trafficCars) {
        const d = Math.hypot(tc.mesh.position.x - pos.x, tc.mesh.position.z - pos.z);
        const dy = Math.abs(tc.mesh.position.y - pos.y);
        if (d < bestDist && dy < 4.5) {
          bestDist = d;
          best = tc;
        }
      }
    }
    return best;
  }

  claimTrafficCar(tc) {
    const idx = this.world.trafficCars.indexOf(tc);
    if (idx !== -1) this.world.trafficCars.splice(idx, 1);

    const veh = {
      uid: `npc_${Math.random().toString(36).slice(2, 8)}`,
      spec: tc.spec,
      category: 'car',
      mesh: tc.mesh,
      wheels: tc.wheels,
      leanGroup: null,
      tiltGroup: null,
      riderAnchor: tc.riderAnchor,
      mainRotor: null,
      tailRotor: null,
      seatOffset: new THREE.Vector3(-0.4, 0.1, -0.15),
      isStarter: false,
      vx: 0,
      vy: 0,
      vz: 0,
      speed: tc.curSpeed || 0,
      yaw: tc.yaw || tc.mesh.rotation.y,
      steerAngle: 0,
      rotorSpeed: 0,
      occupied: false
    };
    this.vehicles.push(veh);
    return veh;
  }

  updateVehicles(dt, activeVehicle, controls) {
    for (const v of this.vehicles) {
      if (v.category === 'heli') {
        this._updateHeli(v, dt, v === activeVehicle ? controls : null);
      } else {
        this._updateGroundVehicle(v, dt, v === activeVehicle ? controls : null);
      }
    }
  }

  _updateGroundVehicle(v, dt, controls) {
    const spec = v.spec;
    let throttle = 0;
    let steer = 0;
    let boost = false;
    let brake = false;

    if (controls) {
      if (controls.forward) throttle += 1;
      if (controls.backward) throttle -= 1;
      if (controls.left) steer += 1;
      if (controls.right) steer -= 1;
      boost = controls.sprint;
      brake = controls.jump;
    }

    const maxSpd = boost ? spec.maxSpeed * 1.28 : spec.maxSpeed;
    const accel = boost ? spec.accel * 1.35 : spec.accel;

    if (throttle !== 0) {
      v.speed += throttle * accel * dt;
    } else {
      v.speed *= Math.exp(-3.0 * dt);
      if (Math.abs(v.speed) < 0.15) v.speed = 0;
    }

    if (brake) {
      v.speed *= Math.exp(-8.0 * dt);
    }

    v.speed = Math.max(-maxSpd * 0.45, Math.min(maxSpd, v.speed));

    if (Math.abs(v.speed) > 0.35) {
      const dirSign = v.speed >= 0 ? 1 : -1;
      const steerFactor = Math.min(1, Math.abs(v.speed) / 6);
      v.yaw += steer * spec.turnRate * steerFactor * dirSign * dt;
    }

    const nextX = v.mesh.position.x + Math.sin(v.yaw) * v.speed * dt;
    const nextZ = v.mesh.position.z + Math.cos(v.yaw) * v.speed * dt;
    const groundY = getTerrainHeight(nextX, nextZ);

    if (nextX > 535 && groundY < -1.1) {
      v.speed *= -0.25;
    } else {
      const colRadius = v.category === 'bike' ? 0.9 : 1.7;
      let resolved = this.world.resolveCollision(nextX, groundY + 0.5, nextZ, colRadius);
      // Also collide with NPC traffic cars
      if (this.world.resolveTrafficCollision) {
        resolved = this.world.resolveTrafficCollision(resolved.x, resolved.z, colRadius);
      }
      if (Math.hypot(resolved.x - nextX, resolved.z - nextZ) > 0.05) {
        v.speed *= 0.4;
      }
      v.mesh.position.x = resolved.x;
      v.mesh.position.z = resolved.z;
    }

    const pos = v.mesh.position;
    const hCenter = getTerrainHeight(pos.x, pos.z);
    const hFront = getTerrainHeight(pos.x + Math.sin(v.yaw) * 1.5, pos.z + Math.cos(v.yaw) * 1.5);
    const hBack = getTerrainHeight(pos.x - Math.sin(v.yaw) * 1.5, pos.z - Math.cos(v.yaw) * 1.5);
    const pitch = Math.atan2(hBack - hFront, 3.0);

    pos.y = hCenter + 0.04;
    v.mesh.rotation.order = 'YXZ';
    v.mesh.rotation.y = v.yaw;
    v.mesh.rotation.x = THREE.MathUtils.lerp(v.mesh.rotation.x, pitch, Math.min(1, dt * 10));

    // Smooth, unmistakable front wheel steering (even while stationary or rolling)
    v.steerAngle = THREE.MathUtils.lerp(v.steerAngle, steer * 0.52, Math.min(1, dt * 11));
    for (const w of v.wheels) {
      w.spinPivot.rotation.x += v.speed * dt * 2.2;
      if (w.isFront) {
        w.steerPivot.rotation.y = v.steerAngle;
      }
    }

    if (v.leanGroup) {
      const targetLean = -steer * Math.min(1, Math.abs(v.speed) / 14) * 0.36;
      v.leanGroup.rotation.z = THREE.MathUtils.lerp(v.leanGroup.rotation.z, targetLean, Math.min(1, dt * 8));
    }
  }

  _updateHeli(v, dt, controls) {
    const pos = v.mesh.position;
    const groundY = getTerrainHeight(pos.x, pos.z);
    const isAirborne = pos.y > groundY + 0.35;

    const targetRotor = controls ? 24 : (isAirborne ? 18 : 2.2);
    v.rotorSpeed = THREE.MathUtils.lerp(v.rotorSpeed, targetRotor, Math.min(1, dt * 2.5));
    if (v.mainRotor) v.mainRotor.rotation.y += v.rotorSpeed * dt;
    if (v.tailRotor) v.tailRotor.rotation.x += v.rotorSpeed * 1.8 * dt;

    let pitchInput = 0;
    let yawInput = 0;
    let strafeInput = 0;
    let liftInput = 0;

    if (controls) {
      if (controls.forward) pitchInput += 1;
      if (controls.backward) pitchInput -= 1;
      if (controls.left) yawInput += 1;
      if (controls.right) yawInput -= 1;
      if (controls.strafeLeft) strafeInput += 1;
      if (controls.strafeRight) strafeInput -= 1;
      if (controls.jump) liftInput += 1;
      if (controls.sprint) liftInput -= 1;
    }

    if (controls) {
      v.vy += liftInput * 20 * dt;
      if (liftInput === 0 && isAirborne) {
        v.vy *= Math.exp(-3.5 * dt);
      }
    } else if (isAirborne) {
      v.vy -= 9.5 * dt;
    }

    if (isAirborne || liftInput > 0) {
      v.yaw += yawInput * v.spec.turnRate * dt;
      const fwdX = Math.sin(v.yaw);
      const fwdZ = Math.cos(v.yaw);
      const rightX = Math.cos(v.yaw);
      const rightZ = -Math.sin(v.yaw);

      const thrust = v.spec.accel;
      v.vx += (fwdX * pitchInput + rightX * strafeInput) * thrust * dt;
      v.vz += (fwdZ * pitchInput + rightZ * strafeInput) * thrust * dt;
    }

    v.vx *= Math.exp(-2.1 * dt);
    v.vz *= Math.exp(-2.1 * dt);
    v.vy = Math.max(-20, Math.min(24, v.vy));

    const nextX = pos.x + v.vx * dt;
    const nextZ = pos.z + v.vz * dt;
    const resolved = this.world.resolveCollision(nextX, pos.y + 0.5, nextZ, 2.2);
    pos.x = resolved.x;
    pos.z = resolved.z;
    pos.y += v.vy * dt;

    const newGround = getTerrainHeight(pos.x, pos.z);
    const minAlt = Math.max(0.1, newGround);
    if (pos.y <= minAlt) {
      pos.y = minAlt;
      v.vy = 0;
      v.vx *= Math.exp(-6 * dt);
      v.vz *= Math.exp(-6 * dt);
    }
    pos.y = Math.min(115, pos.y);

    v.speed = Math.hypot(v.vx, v.vz);
    v.mesh.rotation.y = v.yaw;

    if (v.tiltGroup) {
      const targetPitch = isAirborne ? pitchInput * 0.22 : 0;
      const targetRoll = isAirborne ? (strafeInput * 0.2 + yawInput * 0.14) : 0;
      v.tiltGroup.rotation.x = THREE.MathUtils.lerp(v.tiltGroup.rotation.x, targetPitch, Math.min(1, dt * 5));
      v.tiltGroup.rotation.z = THREE.MathUtils.lerp(v.tiltGroup.rotation.z, targetRoll, Math.min(1, dt * 5));
    }
  }
}
