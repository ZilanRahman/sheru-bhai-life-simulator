import * as THREE from '../vendor/three.module.min.js';
import { getTerrainHeight, OCEAN_X, VILLAGES, CITIES } from './world.js';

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
    id: 'zitu_gp',
    name: 'Zitu GP',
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
  },
  {
    id: 'zitu_jet',
    name: 'Zitu Private Jet',
    category: 'plane',
    typeLabel: 'Royal Supersonic Jet',
    icon: '✈️',
    primary: 0xf8fafc,
    secondary: 0xe6b83a,
    maxSpeed: 56,
    accel: 26,
    turnRate: 1.35
  },
  {
    id: 'city_bus',
    name: 'Zitu Metro Bus',
    category: 'car',
    bodyType: 'bus',
    typeLabel: 'Public City Bus',
    icon: '🚌',
    primary: 0x0284c7,
    secondary: 0xe6b83a,
    maxSpeed: 22,
    accel: 13.5,
    turnRate: 1.55
  },
  {
    id: 'school_bus',
    name: 'Royal School Bus',
    category: 'car',
    bodyType: 'bus',
    typeLabel: 'School Transit Bus',
    icon: '🚌',
    primary: 0xfacc15,
    secondary: 0x111827,
    maxSpeed: 21,
    accel: 13.0,
    turnRate: 1.55
  },
  {
    id: 'cargo_truck',
    name: 'Heavy Cargo Truck',
    category: 'car',
    bodyType: 'truck',
    typeLabel: 'Logistics Box Truck',
    icon: '🚚',
    primary: 0xf8fafc,
    secondary: 0x059669,
    maxSpeed: 22,
    accel: 13.2,
    turnRate: 1.5
  },
  {
    id: 'semi_hauler',
    name: 'King Semi Hauler',
    category: 'car',
    bodyType: 'semi',
    typeLabel: 'Heavy Container Truck',
    icon: '🚛',
    primary: 0xb91c1c,
    secondary: 0xe6b83a,
    maxSpeed: 23,
    accel: 13.8,
    turnRate: 1.45
  },
  {
    id: 'royal_suv',
    name: 'Royal Armored SUV',
    category: 'car',
    bodyType: 'suv',
    typeLabel: '4x4 Executive SUV',
    icon: '🚙',
    primary: 0x1e293b,
    secondary: 0xe6b83a,
    maxSpeed: 27,
    accel: 18.5,
    turnRate: 1.95
  },
  {
    id: 'pickup_4x4',
    name: 'Outback 4x4 Pickup',
    category: 'car',
    bodyType: 'pickup',
    typeLabel: 'Heavy Utility Pickup',
    icon: '🛻',
    primary: 0xea580c,
    secondary: 0x18181b,
    maxSpeed: 26,
    accel: 17.5,
    turnRate: 1.9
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

  // Rider anchor mounted inside leanGroup so Zitu leans smoothly with the bike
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

function buildPlaneMesh(spec) {
  const g = new THREE.Group();
  const bodyGroup = new THREE.Group();
  g.add(bodyGroup);

  const primaryMat = new THREE.MeshPhysicalMaterial({
    color: spec.primary,
    metalness: 0.45,
    roughness: 0.18,
    clearcoat: 1.0
  });
  const goldMat = new THREE.MeshStandardMaterial({ color: spec.secondary, metalness: 0.92, roughness: 0.16 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b1220,
    metalness: 0.2,
    roughness: 0.05,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.78
  });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });

  // Sleek fuselage + tapered nose cone
  const fuselage = new THREE.Mesh(new THREE.CapsuleGeometry(0.92, 8.6, 10, 18), primaryMat);
  fuselage.rotation.x = Math.PI / 2;
  fuselage.position.set(0, 1.55, 0);
  fuselage.castShadow = true;

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.88, 2.4, 16), primaryMat);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 1.52, 5.4);
  nose.castShadow = true;

  const goldStripe = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.18, 7.6), goldMat);
  goldStripe.position.set(0, 1.55, -0.2);

  const cockpitGlass = new THREE.Mesh(new THREE.SphereGeometry(0.84, 16, 12), glassMat);
  cockpitGlass.scale.set(0.92, 0.65, 1.5);
  cockpitGlass.position.set(0, 1.92, 3.65);

  // Swept-back Main Wings + Gold Winglets
  for (const side of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.14, 2.4), primaryMat);
    wing.position.set(side * 3.1, 1.28, -0.5);
    wing.rotation.y = side * -0.32;
    wing.castShadow = true;
    const winglet = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.95, 1.1), goldMat);
    winglet.position.set(side * 5.75, 1.7, -1.45);
    winglet.rotation.z = side * -0.22;
    // Jet Engine Pod
    const engine = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.34, 2.2, 14), goldMat);
    engine.rotation.x = Math.PI / 2;
    engine.position.set(side * 1.65, 1.85, -3.1);
    const glow = new THREE.Mesh(new THREE.CircleGeometry(0.3, 12), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    glow.rotation.y = Math.PI;
    glow.position.set(side * 1.65, 1.85, -4.22);
    bodyGroup.add(wing, winglet, engine, glow);
  }

  // Swept Vertical Tail Fin & Horizontal Stabilizer
  const vTail = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.6, 1.9), goldMat);
  vTail.position.set(0, 3.1, -4.1);
  vTail.rotation.x = -0.35;
  const hTail = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.12, 1.25), primaryMat);
  hTail.position.set(0, 2.25, -4.3);

  // Tricycle Landing Gear
  for (const [gx, gz] of [[0, 3.6], [-1.45, -0.8], [1.45, -0.8]]) {
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.9, 8), darkMat);
    strut.position.set(gx, 0.65, gz);
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.22, 12), darkMat);
    tire.rotation.z = Math.PI / 2;
    tire.position.set(gx, 0.28, gz);
    bodyGroup.add(strut, tire);
  }

  const riderAnchor = new THREE.Object3D();
  riderAnchor.position.set(0, 0.9, 3.2);
  bodyGroup.add(fuselage, nose, goldStripe, cockpitGlass, vTail, hTail, riderAnchor);

  return {
    mesh: g,
    tiltGroup: bodyGroup,
    riderAnchor,
    seatOffset: new THREE.Vector3(0, 0.9, 3.2)
  };
}

function buildBusMesh(spec) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshPhysicalMaterial({ color: spec.primary, metalness: 0.4, roughness: 0.28, clearcoat: 0.7 });
  const trimMat = new THREE.MeshStandardMaterial({ color: spec.secondary, metalness: 0.65, roughness: 0.25 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x0b1220, metalness: 0.15, roughness: 0.06, transparent: true, opacity: 0.82 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.6 });

  const lower = new THREE.Mesh(new THREE.BoxGeometry(2.55, 1.15, 9.2), bodyMat);
  lower.position.set(0, 1.1, 0);
  lower.castShadow = true;
  lower.receiveShadow = true;
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.22, 9.24), trimMat);
  stripe.position.set(0, 1.56, 0);
  const cabinGlass = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.15, 8.7), glassMat);
  cabinGlass.position.set(0, 2.22, 0.06);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(2.56, 0.24, 9.15), bodyMat);
  roof.position.set(0, 2.9, 0);
  roof.castShadow = true;

  // Roof AC pods & LED Destination Display
  for (const az of [-2.2, 1.6]) {
    const ac = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.26, 1.5), trimMat);
    ac.position.set(0, 3.12, az);
    g.add(ac);
  }
  const destSign = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.24, 0.1), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
  destSign.position.set(0, 2.86, 4.6);

  const bumperF = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.3, 0.24), darkMat);
  bumperF.position.set(0, 0.52, 4.62);
  const bumperR = bumperF.clone();
  bumperR.position.z = -4.62;

  const headMat = new THREE.MeshBasicMaterial({ color: 0xfffbeb });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xff2244 });
  for (const sx of [-0.92, 0.92]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.08), headMat);
    hl.position.set(sx, 0.84, 4.62);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.28, 0.08), tailMat);
    tl.position.set(sx, 0.92, -4.62);
    g.add(hl, tl);
  }

  const wheels = [];
  for (const [wx, wz, isFront] of [[-1.28, 3.05, true], [1.28, 3.05, true], [-1.28, -2.85, false], [1.28, -2.85, false]]) {
    const w = makeWheel(0.54, 0.36, trimMat);
    w.steerPivot.position.set(wx, 0.54, wz);
    g.add(w.steerPivot);
    wheels.push({ steerPivot: w.steerPivot, spinPivot: w.spinPivot, isFront });
  }

  const riderAnchor = new THREE.Object3D();
  riderAnchor.position.set(-0.65, 1.2, 3.2);
  g.add(lower, stripe, cabinGlass, roof, destSign, bumperF, bumperR, riderAnchor);
  return { mesh: g, wheels, riderAnchor, seatOffset: new THREE.Vector3(-0.65, 1.2, 3.2) };
}

function buildTruckMesh(spec) {
  const g = new THREE.Group();
  const isSemi = spec.bodyType === 'semi';
  const cabMat = new THREE.MeshPhysicalMaterial({ color: spec.primary, metalness: 0.55, roughness: 0.25, clearcoat: 0.75 });
  const accentMat = new THREE.MeshStandardMaterial({ color: spec.secondary, metalness: 0.8, roughness: 0.2 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x0b1220, roughness: 0.06, transparent: true, opacity: 0.85 });
  const cargoMat = new THREE.MeshStandardMaterial({ color: isSemi ? 0xf8fafc : 0xe2e8f0, roughness: 0.45 });

  // Heavy Chassis Rails
  const length = isSemi ? 9.6 : 8.2;
  const frame = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.36, length), darkMat);
  frame.position.set(0, 0.68, 0);

  // Cab (forward)
  const cabZ = isSemi ? 2.85 : 2.55;
  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.45, 2.25, 2.5), cabMat);
  cab.position.set(0, 1.95, cabZ);
  cab.castShadow = true;
  if (isSemi) {
    const hood = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.35, 1.45), cabMat);
    hood.position.set(0, 1.48, cabZ + 1.8);
    hood.castShadow = true;
    const grille = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.05, 0.14), accentMat);
    grille.position.set(0, 1.45, cabZ + 2.52);
    g.add(hood, grille);
  }
  const cabGlass = new THREE.Mesh(new THREE.BoxGeometry(2.28, 0.82, 2.54), glassMat);
  cabGlass.position.set(0, 2.38, cabZ + 0.05);

  // Twin Chrome Vertical Exhaust Stacks
  for (const sx of [-1.26, 1.26]) {
    const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.7, 10), accentMat);
    stack.position.set(sx, 2.45, cabZ - 1.18);
    g.add(stack);
  }

  // Rear Cargo Box / Container Trailer
  const boxL = isSemi ? 5.9 : 5.1;
  const boxZ = isSemi ? -1.8 : -1.55;
  const box = new THREE.Mesh(new THREE.BoxGeometry(2.58, 2.75, boxL), cargoMat);
  box.position.set(0, 2.26, boxZ);
  box.castShadow = true;
  box.receiveShadow = true;
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.62, 0.42, boxL * 0.96), accentMat);
  stripe.position.set(0, 2.35, boxZ);

  const headMat = new THREE.MeshBasicMaterial({ color: 0xfffbeb });
  const frontZ = isSemi ? cabZ + 2.54 : cabZ + 1.27;
  for (const sx of [-0.9, 0.9]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.18, 0.08), headMat);
    hl.position.set(sx, 1.02, frontZ);
    g.add(hl);
  }

  const wheels = [];
  const wheelCoords = isSemi
    ? [[-1.28, 4.1, true], [1.28, 4.1, true], [-1.28, -1.3, false], [1.28, -1.3, false], [-1.28, -3.5, false], [1.28, -3.5, false]]
    : [[-1.26, 2.7, true], [1.26, 2.7, true], [-1.26, -2.5, false], [1.26, -2.5, false]];
  for (const [wx, wz, isFront] of wheelCoords) {
    const w = makeWheel(0.55, 0.38, accentMat);
    w.steerPivot.position.set(wx, 0.55, wz);
    g.add(w.steerPivot);
    wheels.push({ steerPivot: w.steerPivot, spinPivot: w.spinPivot, isFront });
  }

  const riderAnchor = new THREE.Object3D();
  riderAnchor.position.set(-0.55, 1.25, cabZ);
  g.add(frame, cab, cabGlass, box, stripe, riderAnchor);
  return { mesh: g, wheels, riderAnchor, seatOffset: new THREE.Vector3(-0.55, 1.25, cabZ) };
}

function buildUtilitySUVMesh(spec) {
  const g = new THREE.Group();
  const isPickup = spec.bodyType === 'pickup';
  const bodyMat = new THREE.MeshPhysicalMaterial({ color: spec.primary, metalness: 0.6, roughness: 0.26, clearcoat: 0.75 });
  const trimMat = new THREE.MeshStandardMaterial({ color: spec.secondary, metalness: 0.85, roughness: 0.2 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.65 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x0b1220, roughness: 0.06, transparent: true, opacity: 0.84 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.98, 5.15), bodyMat);
  body.position.set(0, 0.96, 0);
  body.castShadow = true;

  const cabL = isPickup ? 2.1 : 3.35;
  const cabZ = isPickup ? 0.35 : -0.45;
  const cabGlass = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.8, cabL), glassMat);
  cabGlass.position.set(0, 1.8, cabZ);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(2.06, 0.12, cabL * 0.94), bodyMat);
  roof.position.set(0, 2.24, cabZ - 0.04);

  if (isPickup) {
    const bedRecess = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.14, 1.95), darkMat);
    bedRecess.position.set(0, 1.4, -1.55);
    const rollbar = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.07, 8, 16, Math.PI), trimMat);
    rollbar.position.set(0, 1.45, -0.78);
    g.add(bedRecess, rollbar);
  } else {
    const rack = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.1, 2.5), trimMat);
    rack.position.set(0, 2.34, cabZ - 0.05);
    g.add(rack);
  }

  const bullbar = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.44, 0.25), trimMat);
  bullbar.position.set(0, 0.72, 2.66);

  const headMat = new THREE.MeshBasicMaterial({ color: 0xfffbeb });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xff2244 });
  for (const sx of [-0.84, 0.84]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.08), headMat);
    hl.position.set(sx, 1.04, 2.6);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.08), tailMat);
    tl.position.set(sx, 1.04, -2.6);
    g.add(hl, tl);
  }

  const wheels = [];
  for (const [wx, wz, isFront] of [[-1.18, 1.65, true], [1.18, 1.65, true], [-1.18, -1.65, false], [1.18, -1.65, false]]) {
    const w = makeWheel(0.5, 0.36, trimMat);
    w.steerPivot.position.set(wx, 0.5, wz);
    g.add(w.steerPivot);
    wheels.push({ steerPivot: w.steerPivot, spinPivot: w.spinPivot, isFront });
  }

  const riderAnchor = new THREE.Object3D();
  riderAnchor.position.set(-0.48, 0.45, 0.1);
  g.add(body, cabGlass, roof, bullbar, riderAnchor);
  return { mesh: g, wheels, riderAnchor, seatOffset: new THREE.Vector3(-0.48, 0.45, 0.1) };
}

export class VehicleManager {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.vehicles = [];
    this.starterIds = new Set();
    this.speedMultiplier = 1.0;

    // Hilltop Mansion + Royal Mosque Fleet
    const starters = [
      this.spawnVehicle('aurum_gt', -464, -404, 0.45, true),
      this.spawnVehicle('zitu_gp', -454, -406, -0.4, true),
      this.spawnVehicle('bhai_chopper', -524, -399, 0.55, true),
      this.spawnVehicle('royal_suv', -374, -390, 0.15, true),
      // Airport Jet
      this.spawnVehicle('zitu_jet', -450, 175, 0, true),
      // Society Fleet across School, Downtown, Suburb & Cargo Port
      this.spawnVehicle('school_bus', 54, -338, Math.PI / 2, true),
      this.spawnVehicle('city_bus', -38, -22, 0, true),
      this.spawnVehicle('semi_hauler', -416, 498, Math.PI / 2, true),
      this.spawnVehicle('cargo_truck', -434, 498, 0, true),
      this.spawnVehicle('pickup_4x4', -374, -180, Math.PI, true),
      this.spawnVehicle('city_bus', 520, 776, Math.PI / 2, true)
    ];

    // Full Metropolis Fleet inside Cities 2..10 (Cities 1..10 all get Supercars, Bikes, Private Jet, Buses & Trucks)
    CITIES.forEach((city, idx) => {
      if (idx === 0) return;
      const ox = city.cx;
      const oz = city.cz;
      starters.push(
        this.spawnVehicle('aurum_gt', ox + 28, oz + 22, 0.35, true),
        this.spawnVehicle('zitu_gp', ox - 28, oz - 22, -0.35, true),
        this.spawnVehicle('zitu_jet', ox - 450, oz + 175, 0, true),
        this.spawnVehicle('school_bus', ox + 54, oz - 338, Math.PI / 2, true),
        this.spawnVehicle('city_bus', ox - 38, oz - 22, 0, true),
        this.spawnVehicle('semi_hauler', ox - 416, oz + 498, Math.PI / 2, true),
        this.spawnVehicle('cargo_truck', ox - 434, oz + 498, 0, true),
        this.spawnVehicle('city_bus', ox + 520, oz + 776, Math.PI / 2, true)
      );
    });

    // Park a drivable vehicle at every one of the 94 Villages (Pickup, Trucks, Buses, SUV, Bikes)
    const vFleet = ['pickup_4x4', 'royal_gp', 'cargo_truck', 'zitu_gp', 'city_bus', 'royal_suv', 'crimson_stallion', 'school_bus'];
    VILLAGES.forEach((v, idx) => {
      const id = vFleet[idx % vFleet.length];
      starters.push(this.spawnVehicle(id, v.x - 20, v.z + 22, Math.PI / 2, true));
    });
    for (const v of starters) {
      this.starterIds.add(v.uid);
    }
  }

  setSpeedMultiplier(mult) {
    this.speedMultiplier = Math.max(0.4, Math.min(2.0, mult));
  }

  spawnVehicle(catalogId, x, z, yaw = 0, isStarter = false) {
    const spec = VEHICLE_CATALOG.find((v) => v.id === catalogId) || VEHICLE_CATALOG[0];
    let built;
    if (spec.bodyType === 'bus') built = buildBusMesh(spec);
    else if (spec.bodyType === 'truck' || spec.bodyType === 'semi') built = buildTruckMesh(spec);
    else if (spec.bodyType === 'suv' || spec.bodyType === 'pickup') built = buildUtilitySUVMesh(spec);
    else if (spec.category === 'car') built = buildCarMesh(spec);
    else if (spec.category === 'bike') built = buildBikeMesh(spec);
    else if (spec.category === 'plane') built = buildPlaneMesh(spec);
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
      pitch: 0,
      roll: 0,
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
    let bestDist = Infinity;
    for (const v of this.vehicles) {
      if (!v.mesh.visible) continue;
      const isHeavy = v.spec?.bodyType === 'bus' || v.spec?.bodyType === 'truck' || v.spec?.bodyType === 'semi';
      const range = v.category === 'plane' ? Math.max(maxDist, 9.2) : isHeavy ? Math.max(maxDist, 7.8) : maxDist;
      const d = Math.hypot(v.mesh.position.x - pos.x, v.mesh.position.z - pos.z);
      const dy = Math.abs(v.mesh.position.y - pos.y);
      if (d < range && d < bestDist && dy < 5.5) {
        bestDist = d;
        best = v;
      }
    }
    if (this.world.trafficCars) {
      for (const tc of this.world.trafficCars) {
        if (!tc.mesh.visible) continue;
        const range = (tc.halfLen || 2.2) > 3.2 ? Math.max(maxDist, 7.6) : maxDist;
        const d = Math.hypot(tc.mesh.position.x - pos.x, tc.mesh.position.z - pos.z);
        const dy = Math.abs(tc.mesh.position.y - pos.y);
        if (d < range && d < bestDist && dy < 4.5) {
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

  updateVehicles(dt, activeVehicle, controls, playerPos = null) {
    for (const v of this.vehicles) {
      if (playerPos && v !== activeVehicle) {
        const dx = v.mesh.position.x - playerPos.x;
        const dz = v.mesh.position.z - playerPos.z;
        const dSq = dx * dx + dz * dz;
        v.mesh.visible = dSq < (620 * 620);
        if (!v.mesh.visible && Math.abs(v.speed) < 0.05 && Math.abs(v.vy || 0) < 0.05 && Math.hypot(v.vx || 0, v.vz || 0) < 0.05) {
          continue;
        }
      } else {
        v.mesh.visible = true;
      }
      if (v.category === 'heli') {
        this._updateHeli(v, dt, v === activeVehicle ? controls : null);
      } else if (v.category === 'plane') {
        this._updatePlane(v, dt, v === activeVehicle ? controls : null);
      } else {
        this._updateGroundVehicle(v, dt, v === activeVehicle ? controls : null);
      }
    }
  }

  _updateGroundVehicle(v, dt, controls) {
    const spec = v.spec;
    const mult = this.speedMultiplier;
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

    const maxSpd = (boost ? spec.maxSpeed * 1.28 : spec.maxSpeed) * mult;
    const accel = (boost ? spec.accel * 1.35 : spec.accel) * mult;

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

    if (groundY < -1.1) {
      v.speed *= -0.25;
    } else {
      const isHeavy = ['bus', 'truck', 'semi'].includes(v.spec?.bodyType);
      const colRadius = v.category === 'bike' ? 0.9 : isHeavy ? 2.15 : 1.7;
      let resolved = this.world.resolveSteppedCollision(v.mesh.position.x, groundY + 0.5, v.mesh.position.z, nextX, nextZ, colRadius, false);
      // Also collide with NPC traffic cars & other parked player/world vehicles
      if (this.world.resolveTrafficCollision) {
        resolved = this.world.resolveTrafficCollision(resolved.x, resolved.z, colRadius);
      }
      for (const other of this.vehicles) {
        if (other === v || !other.mesh.visible) continue;
        const dyOther = Math.abs(other.mesh.position.y - groundY);
        if (dyOther > 3.2) continue;
        const oHeavy = ['bus', 'truck', 'semi'].includes(other.spec?.bodyType);
        const oRad = other.category === 'bike' ? 0.9 : other.category === 'plane' ? 3.2 : other.category === 'heli' ? 2.4 : oHeavy ? 2.15 : 1.7;
        const minSep = colRadius + oRad;
        const odx = resolved.x - other.mesh.position.x;
        const odz = resolved.z - other.mesh.position.z;
        const oDistSq = odx * odx + odz * odz;
        if (oDistSq < minSep * minSep) {
          const oDist = Math.sqrt(oDistSq) || 0.01;
          const push = minSep - oDist;
          resolved.x += (odx / oDist) * push;
          resolved.z += (odz / oDist) * push;
        }
      }
      if (Math.hypot(resolved.x - nextX, resolved.z - nextZ) > 0.05) {
        v.speed *= 0.25;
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

      const thrust = v.spec.accel * this.speedMultiplier;
      v.vx += (fwdX * pitchInput + rightX * strafeInput) * thrust * dt;
      v.vz += (fwdZ * pitchInput + rightZ * strafeInput) * thrust * dt;
    }

    v.vx *= Math.exp(-2.1 * dt);
    v.vz *= Math.exp(-2.1 * dt);
    v.vy = Math.max(-20, Math.min(24, v.vy));

    const nextX = pos.x + v.vx * dt;
    const nextZ = pos.z + v.vz * dt;
    const resolved = this.world.resolveSteppedCollision(pos.x, pos.y + 0.5, pos.z, nextX, nextZ, 2.2, false);
    if (Math.hypot(resolved.x - nextX, resolved.z - nextZ) > 0.05) {
      v.vx *= 0.2;
      v.vz *= 0.2;
    }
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

  _updatePlane(v, dt, controls) {
    const pos = v.mesh.position;
    const groundY = getTerrainHeight(pos.x, pos.z);
    const isAirborne = pos.y > groundY + 0.5;
    const mult = this.speedMultiplier;

    let throttle = 0;
    let turn = 0;
    let climb = 0;
    if (controls) {
      if (controls.forward) throttle += 1;
      if (controls.backward) throttle -= 1;
      if (controls.left) turn += 1;
      if (controls.right) turn -= 1;
      if (controls.jump) climb += 1;
      if (controls.sprint) climb -= 1;
    }

    const maxSpd = v.spec.maxSpeed * mult;
    if (throttle > 0) {
      v.speed += v.spec.accel * mult * dt;
    } else if (throttle < 0) {
      v.speed -= v.spec.accel * 1.15 * dt;
    } else if (isAirborne) {
      // Smooth aerodynamic cruise floor in air
      v.speed = THREE.MathUtils.lerp(v.speed, 22 * mult, Math.min(1, dt * 0.8));
    } else {
      v.speed *= Math.exp(-2.2 * dt);
    }

    const minSpeed = isAirborne ? 14 * mult : -6;
    v.speed = Math.max(minSpeed, Math.min(maxSpd, v.speed));

    const steerScale = isAirborne ? 1.0 : Math.min(1, Math.abs(v.speed) / 8);
    v.yaw += turn * v.spec.turnRate * steerScale * dt;

    // Pitch / climb physics
    if (isAirborne || (climb > 0 && v.speed > 12)) {
      v.pitch = THREE.MathUtils.lerp(v.pitch, climb * 0.42, Math.min(1, dt * 3.5));
      const liftVel = Math.sin(v.pitch) * v.speed + (climb > 0 ? 6 : 0);
      v.vy = THREE.MathUtils.lerp(v.vy, liftVel, Math.min(1, dt * 4));
    } else {
      v.pitch = THREE.MathUtils.lerp(v.pitch, 0, Math.min(1, dt * 5));
      v.vy = 0;
    }

    const fwdX = Math.sin(v.yaw);
    const fwdZ = Math.cos(v.yaw);
    const nextX = pos.x + fwdX * v.speed * dt;
    const nextZ = pos.z + fwdZ * v.speed * dt;
    const resolved = this.world.resolveSteppedCollision(pos.x, pos.y + 1.2, pos.z, nextX, nextZ, 3.2, false);
    if (Math.hypot(resolved.x - nextX, resolved.z - nextZ) > 0.05) {
      v.speed *= 0.25;
    }
    pos.x = resolved.x;
    pos.z = resolved.z;
    pos.y += v.vy * dt;

    const newGround = Math.max(0.05, getTerrainHeight(pos.x, pos.z));
    if (pos.y <= newGround) {
      pos.y = newGround;
      v.vy = 0;
      v.pitch = Math.max(0, v.pitch);
    }
    pos.y = Math.min(170, pos.y);

    v.mesh.rotation.y = v.yaw;
    if (v.tiltGroup) {
      const targetRoll = isAirborne ? -turn * 0.48 : 0;
      v.roll = THREE.MathUtils.lerp(v.roll, targetRoll, Math.min(1, dt * 5));
      v.tiltGroup.rotation.order = 'YXZ';
      v.tiltGroup.rotation.x = -v.pitch;
      v.tiltGroup.rotation.z = v.roll;
    }
  }
}
