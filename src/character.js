import * as THREE from '../vendor/three.module.min.js';
import { getTerrainHeight } from './world.js';
import { createFurTexture, createGoldEmbroideryTexture } from './textures.js';

export const OUTFIT_SUITS = [
  { id: 'white_gold', name: 'White & Gold Royal', coat: 0xfafaf9, trim: 0xe6b83a, vest: 0x1e293b, pants: 0xf3e5ab },
  { id: 'black_gold', name: 'Midnight Don', coat: 0x18181b, trim: 0xe6b83a, vest: 0x27272a, pants: 0x18181b },
  { id: 'crimson_maharaja', name: 'Crimson Maharaja', coat: 0x991b1b, trim: 0xfacc15, vest: 0xfef3c7, pants: 0x7f1d1d },
  { id: 'emerald_velvet', name: 'Emerald Velvet', coat: 0x065f46, trim: 0xfde047, vest: 0xecfdf5, pants: 0x064e3b }
];

export const OUTFIT_GLASSES = [
  { id: 'aviator_gold', name: 'Gold Aviators', lens: 0x090d16, frame: 0xe6b83a, visible: true },
  { id: 'royal_rose', name: 'Royal Rose Tint', lens: 0x831843, frame: 0xfde047, visible: true },
  { id: 'stealth', name: 'Stealth Matte', lens: 0x020617, frame: 0x334155, visible: true },
  { id: 'none', name: 'No Sunglasses', lens: 0x000000, frame: 0x000000, visible: false }
];

export const OUTFIT_CHAINS = [
  { id: 'double_gold', name: 'Double Gold Medallion', color: 0xe6b83a, double: true, visible: true },
  { id: 'iced_diamond', name: 'Iced Platinum Chain', color: 0xe2e8f0, double: true, visible: true },
  { id: 'minimal', name: 'Minimalist Chain', color: 0xe6b83a, double: false, visible: true },
  { id: 'none', name: 'No Chains', color: 0xe6b83a, double: false, visible: false }
];

export class ZituCharacter {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.outfit = {
      suit: 'white_gold',
      glasses: 'aviator_gold',
      chain: 'double_gold'
    };

    const furTex = createFurTexture('#f6f3eb');
    const maneTex = createFurTexture('#ede8dc');
    const goldTex = createGoldEmbroideryTexture();

    this.mats = {
      coat: new THREE.MeshStandardMaterial({ color: 0xfafaf9, roughness: 0.42, metalness: 0.05 }),
      trim: new THREE.MeshStandardMaterial({ map: goldTex, color: 0xe8bc42, metalness: 0.88, roughness: 0.22 }),
      vest: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45 }),
      pants: new THREE.MeshStandardMaterial({ color: 0xf3e5ab, roughness: 0.5 }),
      fur: new THREE.MeshStandardMaterial({ map: furTex, color: 0xfaf7f0, roughness: 0.78 }),
      mane: new THREE.MeshStandardMaterial({ map: maneTex, color: 0xf2ede2, roughness: 0.85 }),
      lens: new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.06, metalness: 0.95 }),
      frame: new THREE.MeshStandardMaterial({ color: 0xe6b83a, metalness: 0.94, roughness: 0.14 }),
      chain: new THREE.MeshStandardMaterial({ color: 0xe6b83a, metalness: 0.95, roughness: 0.14 })
    };

    this._buildMesh();
    this.scene.add(this.group);
    this.animTime = 0;
  }

  _buildMesh() {
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0x926113, metalness: 0.5, roughness: 0.28 });
    const noseMat = new THREE.MeshStandardMaterial({ color: 0x3b221e, roughness: 0.45 });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    const innerEarMat = new THREE.MeshStandardMaterial({ color: 0xe7c6bc, roughness: 0.8 });

    this.body = new THREE.Group();
    this.group.add(this.body);

    // Sculpted Trousers & Gold-Buckle Loafers
    const makeLeg = (side) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.19, 0.95, 0);
      const legMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.135, 0.58, 8, 14), this.mats.pants);
      legMesh.position.y = -0.43;
      legMesh.castShadow = true;

      const shoe = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.18, 6, 12), shoeMat);
      shoe.rotation.x = Math.PI / 2;
      shoe.scale.set(1.0, 1.0, 0.68);
      shoe.position.set(0, -0.88, 0.08);
      shoe.castShadow = true;

      const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.035, 0.05), this.mats.chain);
      buckle.position.set(0, -0.82, 0.14);
      pivot.add(legMesh, shoe, buckle);
      return pivot;
    };
    this.legL = makeLeg(-1);
    this.legR = makeLeg(1);
    this.body.add(this.legL, this.legR);

    // Muscular Tailored Torso (rounded athletic chest + shoulders + embroidered lapels)
    this.torso = new THREE.Group();
    this.torso.position.y = 1.38;
    this.body.add(this.torso);

    const upperChest = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.34, 10, 16), this.mats.coat);
    upperChest.scale.set(1.22, 1.0, 0.72);
    upperChest.position.set(0, 0.04, 0);
    upperChest.castShadow = true;
    this.torso.add(upperChest);

    const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.3, 0.42, 16), this.mats.coat);
    waist.scale.set(1.05, 1, 0.74);
    waist.position.set(0, -0.24, 0);
    waist.castShadow = true;
    this.torso.add(waist);

    // Waistcoat + gold buttons
    const vest = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.16, 0.68, 12), this.mats.vest);
    vest.scale.set(1.0, 1, 0.5);
    vest.position.set(0, -0.04, 0.17);
    this.torso.add(vest);

    for (const by of [0.1, -0.05, -0.2]) {
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 8), this.mats.chain);
      btn.position.set(0, by, 0.255);
      this.torso.add(btn);
    }

    // Gold-Embroidered Curved Lapels & Pocket Square
    for (const side of [-1, 1]) {
      const lapel = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.44, 6, 10), this.mats.trim);
      lapel.scale.set(1, 1, 0.35);
      lapel.position.set(side * 0.16, 0.12, 0.22);
      lapel.rotation.z = side * 0.24;
      this.torso.add(lapel);
    }
    const pocketSq = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.07, 0.03), this.mats.trim);
    pocketSq.position.set(0.24, 0.18, 0.21);
    pocketSq.rotation.z = -0.15;
    this.torso.add(pocketSq);

    // Heavy Gold Chains & Lion Medallion
    this.chainGroup = new THREE.Group();
    const chain1 = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.026, 10, 24), this.mats.chain);
    chain1.rotation.x = Math.PI * 0.42;
    chain1.position.set(0, 0.34, 0.15);
    const medal = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.032, 20), this.mats.chain);
    medal.rotation.x = Math.PI / 2;
    medal.position.set(0, 0.17, 0.28);
    this.chainExtra = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.022, 10, 24), this.mats.chain);
    this.chainExtra.rotation.x = Math.PI * 0.36;
    this.chainExtra.position.set(0, 0.28, 0.17);
    this.chainGroup.add(chain1, medal, this.chainExtra);
    this.torso.add(this.chainGroup);

    // Muscular Arms with Embroidered Gold Cuffs, Luxury Watch & Lion Paws
    const makeArm = (side) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.47, 0.32, 0);
      const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.145, 12, 12), this.mats.coat);
      shoulder.castShadow = true;
      const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.118, 0.44, 8, 12), this.mats.coat);
      sleeve.position.y = -0.28;
      sleeve.castShadow = true;
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.118, 0.1, 14), this.mats.trim);
      cuff.position.y = -0.54;
      const paw = new THREE.Mesh(new THREE.SphereGeometry(0.115, 14, 12), this.mats.fur);
      paw.scale.set(0.95, 1.15, 0.95);
      paw.position.y = -0.68;
      paw.castShadow = true;
      pivot.add(shoulder, sleeve, cuff, paw);
      if (side === -1) {
        const watch = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.055, 16), this.mats.chain);
        watch.position.y = -0.61;
        pivot.add(watch);
      }
      return pivot;
    };
    this.armL = makeArm(-1);
    this.armR = makeArm(1);
    this.torso.add(this.armL, this.armR);

    // Royal Gold Pistol attached to right paw
    this.pistolGroup = new THREE.Group();
    const pistolGold = new THREE.MeshStandardMaterial({ color: 0xf4c430, metalness: 0.94, roughness: 0.16 });
    const pistolGrip = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.55 });
    const slide = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 0.34), pistolGold);
    slide.position.set(0, 0.03, 0.12);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.16, 0.08), pistolGrip);
    grip.position.set(0, -0.05, 0.01);
    grip.rotation.x = 0.22;
    this.pistolGroup.add(slide, grip);
    this.pistolGroup.position.set(0, -0.72, 0.08);
    // Rotate pistol so when armR aims forward (rotation.x = -PI/2), barrel points forward (+Z)
    this.pistolGroup.rotation.x = Math.PI / 2;
    this.muzzleAnchor = new THREE.Object3D();
    this.muzzleAnchor.position.set(0, 0.04, 0.31);
    this.pistolGroup.add(this.muzzleAnchor);
    this.pistolGroup.visible = false;
    this.armR.add(this.pistolGroup);

    this.aimTimer = 0;
    this.recoilTimer = 0;
    this.punchTimer = 0;
    this.pistolEquipped = false;

    // Sculpted Royal White Lion Head + Thick Layered Mane
    this.head = new THREE.Group();
    this.head.position.set(0, 0.63, 0.02);
    this.torso.add(this.head);

    const maneBack = new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 16), this.mats.mane);
    maneBack.scale.set(1.06, 1.18, 0.96);
    maneBack.position.set(0, 0.02, -0.07);
    maneBack.castShadow = true;
    this.head.add(maneBack);

    const maneCollar = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.13, 10, 20), this.mats.mane);
    maneCollar.rotation.x = Math.PI * 0.45;
    maneCollar.position.set(0, -0.16, -0.02);
    this.head.add(maneCollar);

    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.25, 8), this.mats.mane);
      tuft.position.set(Math.cos(a) * 0.36, Math.sin(a) * 0.39 + 0.02, -0.02);
      tuft.rotation.z = a - Math.PI / 2;
      tuft.rotation.x = 0.2;
      this.head.add(tuft);
    }

    // Face, Brow, Cheekbones & Snout
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.265, 18, 16), this.mats.fur);
    skull.scale.set(1.02, 1.05, 1.04);
    skull.position.set(0, 0.05, 0.1);
    skull.castShadow = true;

    const snoutBridge = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.12, 8, 12), this.mats.fur);
    snoutBridge.rotation.x = Math.PI / 2.2;
    snoutBridge.position.set(0, 0.01, 0.29);

    const chin = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), this.mats.fur);
    chin.scale.set(1.05, 0.78, 1.0);
    chin.position.set(0, -0.11, 0.29);

    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.065, 6), noseMat);
    nose.rotation.x = Math.PI;
    nose.position.set(0, -0.01, 0.4);
    this.head.add(skull, snoutBridge, chin, nose);

    // Muzzle pads + Ears + Eyes
    for (const side of [-1, 1]) {
      const pad = new THREE.Mesh(new THREE.SphereGeometry(0.072, 10, 10), this.mats.fur);
      pad.position.set(side * 0.068, -0.06, 0.34);
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.082, 12, 10), this.mats.fur);
      ear.scale.set(0.95, 1.1, 0.6);
      ear.position.set(side * 0.22, 0.28, 0.05);
      const earIn = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 8), innerEarMat);
      earIn.position.set(side * 0.22, 0.28, 0.085);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 10), eyeMat);
      eye.position.set(side * 0.1, 0.09, 0.32);
      this.head.add(pad, ear, earIn, eye);
    }

    // Gold-Rimmed Aviator Sunglasses with Temples
    this.glassesGroup = new THREE.Group();
    for (const side of [-1, 1]) {
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.056, 0.02, 12), this.mats.lens);
      lens.rotation.x = Math.PI / 2;
      lens.scale.set(1.12, 1, 0.92);
      lens.position.set(side * 0.098, 0.09, 0.365);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.009, 8, 16), this.mats.frame);
      rim.scale.set(1.12, 0.92, 1);
      rim.position.set(side * 0.098, 0.09, 0.365);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.014, 0.24), this.mats.frame);
      arm.position.set(side * 0.17, 0.1, 0.25);
      this.glassesGroup.add(lens, rim, arm);
    }
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.015, 0.02), this.mats.frame);
    bridge.position.set(0, 0.125, 0.368);
    this.glassesGroup.add(bridge);
    this.head.add(this.glassesGroup);
  }

  applyOutfit({ suit, glasses, chain }) {
    if (suit) {
      const s = OUTFIT_SUITS.find((o) => o.id === suit);
      if (s) {
        this.outfit.suit = suit;
        this.mats.coat.color.setHex(s.coat);
        this.mats.trim.color.setHex(s.trim);
        this.mats.vest.color.setHex(s.vest);
        this.mats.pants.color.setHex(s.pants);
      }
    }
    if (glasses) {
      const g = OUTFIT_GLASSES.find((o) => o.id === glasses);
      if (g) {
        this.outfit.glasses = glasses;
        this.glassesGroup.visible = g.visible;
        this.mats.lens.color.setHex(g.lens);
        this.mats.frame.color.setHex(g.frame);
      }
    }
    if (chain) {
      const c = OUTFIT_CHAINS.find((o) => o.id === chain);
      if (c) {
        this.outfit.chain = chain;
        this.chainGroup.visible = c.visible;
        this.chainExtra.visible = c.double;
        this.mats.chain.color.setHex(c.color);
      }
    }
  }

  setPistolEquipped(equipped) {
    this.pistolEquipped = equipped;
    this.pistolGroup.visible = equipped;
  }

  triggerShootPose() {
    this.setPistolEquipped(true);
    this.aimTimer = 1.4;
    this.recoilTimer = 0.16;
  }

  triggerPunchPose() {
    this.punchTimer = 0.28;
  }

  getMuzzleWorldPos(outVec) {
    this.group.updateMatrixWorld(true);
    return this.muzzleAnchor.getWorldPosition(outVec);
  }

  updateAnimation(dt, speed, isGrounded, inVehicleType) {
    this.animTime += dt;
    this.aimTimer = Math.max(0, this.aimTimer - dt);
    this.recoilTimer = Math.max(0, this.recoilTimer - dt);
    this.punchTimer = Math.max(0, this.punchTimer - dt);

    if (inVehicleType === 'bike') {
      this.pistolGroup.visible = false;
      // Seated cleanly on the superbike saddle, straddling tank, leaning forward to grip handlebars
      this.body.position.y = -0.02;
      this.torso.rotation.x = 0.36;
      this.legL.rotation.set(-0.58, 0, -0.28);
      this.legR.rotation.set(-0.58, 0, 0.28);
      this.armL.rotation.set(-1.08, 0, 0.16);
      this.armR.rotation.set(-1.08, 0, -0.16);
      this.head.rotation.y = 0;
      return;
    }

    if (inVehicleType) {
      this.pistolGroup.visible = false;
      this.body.position.y = -0.15;
      this.torso.rotation.x = 0.05;
      this.legL.rotation.set(-1.25, 0, 0);
      this.legR.rotation.set(-1.25, 0, 0);
      this.armL.rotation.set(-0.75, 0, 0);
      this.armR.rotation.set(-0.75, 0, 0);
      return;
    }

    this.body.position.y = 0;
    this.torso.rotation.x = speed > 6 ? 0.14 : 0.02;
    this.legL.rotation.z = 0;
    this.legR.rotation.z = 0;
    this.armL.rotation.z = 0;
    this.armR.rotation.z = 0;

    if (!isGrounded) {
      this.legL.rotation.x = -0.35;
      this.legR.rotation.x = 0.3;
      this.armL.rotation.x = -0.8;
      this.armR.rotation.x = -0.4;
    } else if (speed > 0.35) {
      const freq = speed > 8 ? 11.5 : 7.2;
      const amp = speed > 8 ? 0.78 : 0.48;
      const s = Math.sin(this.animTime * freq);
      this.legL.rotation.x = s * amp;
      this.legR.rotation.x = -s * amp;
      this.armL.rotation.x = -s * amp * 0.75;
      this.armR.rotation.x = s * amp * 0.75;
      this.body.position.y = Math.abs(Math.cos(this.animTime * freq)) * 0.07;
    } else {
      const idle = Math.sin(this.animTime * 2.1);
      this.legL.rotation.x = 0;
      this.legR.rotation.x = 0;
      this.armL.rotation.x = idle * 0.04;
      this.armR.rotation.x = -idle * 0.04;
      this.head.rotation.y = Math.sin(this.animTime * 0.9) * 0.08;
    }

    // Combat aim / punch pose overlay on foot
    this.pistolGroup.visible = this.pistolEquipped;
    if (this.punchTimer > 0) {
      const p = Math.sin((this.punchTimer / 0.28) * Math.PI);
      this.armR.rotation.x = -1.65 * p;
      this.armL.rotation.x = -0.55 * p;
      this.torso.rotation.y = -0.35 * p;
    } else if (this.aimTimer > 0 || this.pistolEquipped) {
      this.torso.rotation.y = 0;
      if (this.aimTimer > 0) {
        const kick = this.recoilTimer > 0 ? Math.sin((this.recoilTimer / 0.16) * Math.PI) * 0.28 : 0;
        this.armR.rotation.x = -Math.PI / 2 - kick;
      }
    } else {
      this.torso.rotation.y = 0;
    }
  }
}

/**
 * Cute sculpted white lion cub "Chhotu" wearing mini sunglasses & gold chain.
 */
export class LionCub {
  constructor(scene, homePos) {
    this.scene = scene;
    this.homePos = homePos.clone();
    this.followPlayer = false;
    this.group = new THREE.Group();
    this.animTime = 0;

    const furTex = createFurTexture('#fbf9f4');
    const fur = new THREE.MeshStandardMaterial({ map: furTex, color: 0xfbf9f4, roughness: 0.78 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xe6b83a, metalness: 0.94, roughness: 0.16 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.08, metalness: 0.9 });
    const noseMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.5 });

    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.36, 8, 14), fur);
    body.rotation.x = Math.PI / 2;
    body.position.y = 0.4;
    body.castShadow = true;

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.23, 16, 14), fur);
    head.position.set(0, 0.66, 0.35);
    head.castShadow = true;

    const snout = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), fur);
    snout.scale.set(1.1, 0.85, 1.15);
    snout.position.set(0, 0.61, 0.52);

    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), noseMat);
    nose.position.set(0, 0.63, 0.63);

    const earL = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), fur);
    earL.position.set(-0.18, 0.85, 0.31);
    const earR = earL.clone();
    earR.position.x = 0.18;

    // Mini Aviator Sunglasses
    for (const side of [-1, 1]) {
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.048, 0.018, 12), dark);
      lens.rotation.x = Math.PI / 2;
      lens.position.set(side * 0.08, 0.7, 0.56);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.008, 6, 14), gold);
      rim.position.set(side * 0.08, 0.7, 0.56);
      this.group.add(lens, rim);
    }

    const chain = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.02, 8, 18), gold);
    chain.rotation.x = Math.PI * 0.45;
    chain.position.set(0, 0.5, 0.27);

    this.legs = [];
    for (const [lx, lz] of [[-0.14, 0.22], [0.14, 0.22], [-0.14, -0.22], [0.14, -0.22]]) {
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.18, 6, 10), fur);
      leg.position.set(lx, 0.16, lz);
      leg.castShadow = true;
      this.group.add(leg);
      this.legs.push(leg);
    }

    this.tail = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.03, 0.42, 8), fur);
    this.tail.rotation.x = -0.9;
    this.tail.position.set(0, 0.48, -0.45);

    this.group.add(body, head, snout, nose, earL, earR, chain, this.tail);
    this.group.position.copy(this.homePos);
    this.scene.add(this.group);
  }

  update(dt, playerPos, playerInVehicle) {
    this.animTime += dt;
    const target = (this.followPlayer && !playerInVehicle)
      ? new THREE.Vector3(playerPos.x + 1.6, playerPos.y, playerPos.z + 1.4)
      : this.homePos;

    const dx = target.x - this.group.position.x;
    const dz = target.z - this.group.position.z;
    const dist = Math.hypot(dx, dz);

    let moving = false;
    if (dist > 1.2) {
      moving = true;
      const speed = Math.min(11, dist * 2.6);
      this.group.position.x += (dx / dist) * speed * dt;
      this.group.position.z += (dz / dist) * speed * dt;
      this.group.rotation.y = Math.atan2(dx, dz);
    }

    const groundY = getTerrainHeight(this.group.position.x, this.group.position.z);
    this.group.position.y = groundY + (moving ? Math.abs(Math.sin(this.animTime * 11)) * 0.08 : 0);

    for (let i = 0; i < this.legs.length; i++) {
      this.legs[i].rotation.x = moving
        ? Math.sin(this.animTime * 12 + (i % 2 === 0 ? 0 : Math.PI)) * 0.5
        : 0;
    }
    this.tail.rotation.y = Math.sin(this.animTime * 5) * 0.4;
  }
}

/**
 * Stylish unnamed female companion who stays beside Zitu Bhai everywhere (on foot, indoors & in vehicles).
 */
export class PartnerCompanion {
  constructor(scene, startPos) {
    this.scene = scene;
    this.homePos = startPos.clone();
    this.followPlayer = true;
    this.group = new THREE.Group();
    this.animTime = 0;
    this._yaw = 0;

    this._buildMesh();
    this.group.position.copy(this.homePos);
    this.scene.add(this.group);
  }

  _buildMesh() {
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe2b48f, roughness: 0.56 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x1c1311, roughness: 0.48, metalness: 0.12 });
    const dressMat = new THREE.MeshStandardMaterial({ color: 0xf8f5ee, roughness: 0.42, metalness: 0.05 });
    const skirtMat = new THREE.MeshStandardMaterial({ color: 0xbe185d, roughness: 0.46, metalness: 0.08 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xe6b83a, metalness: 0.92, roughness: 0.16 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0xd4a438, metalness: 0.72, roughness: 0.24 });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
    const lipMat = new THREE.MeshStandardMaterial({ color: 0xd94662, roughness: 0.35 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.08, metalness: 0.9 });

    this.body = new THREE.Group();
    this.group.add(this.body);

    // Legs & Golden Heels
    const makeLeg = (side) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.12, 0.88, 0);
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.082, 0.52, 8, 12), skinMat);
      leg.position.y = -0.4;
      leg.castShadow = true;
      const shoe = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.14, 6, 10), shoeMat);
      shoe.rotation.x = Math.PI / 2;
      shoe.scale.set(0.95, 1, 0.62);
      shoe.position.set(0, -0.82, 0.06);
      const heel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.012, 0.11, 8), goldMat);
      heel.position.set(0, -0.84, -0.05);
      pivot.add(leg, shoe, heel);
      return pivot;
    };
    this.legL = makeLeg(-1);
    this.legR = makeLeg(1);
    this.body.add(this.legL, this.legR);

    // Graceful Flowing Pleated Skirt
    this.skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, 0.56, 16), skirtMat);
    this.skirt.position.set(0, 0.72, 0);
    this.skirt.castShadow = true;
    const skirtTrim = new THREE.Mesh(new THREE.TorusGeometry(0.335, 0.018, 8, 20), goldMat);
    skirtTrim.rotation.x = Math.PI / 2;
    skirtTrim.position.y = 0.45;
    this.body.add(this.skirt, skirtTrim);

    // Tailored Ivory-White & Gold-Trimmed Bodice + Belt
    this.torso = new THREE.Group();
    this.torso.position.y = 1.24;
    this.body.add(this.torso);

    const bodice = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.28, 10, 14), dressMat);
    bodice.scale.set(1.04, 1.0, 0.72);
    bodice.position.y = -0.02;
    bodice.castShadow = true;
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.175, 0.075, 16), goldMat);
    belt.scale.set(1.05, 1, 0.76);
    belt.position.y = -0.22;
    const necklace = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.015, 8, 18), goldMat);
    necklace.rotation.x = Math.PI * 0.44;
    necklace.position.set(0, 0.21, 0.09);
    const pendant = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), goldMat);
    pendant.position.set(0, 0.14, 0.165);
    this.torso.add(bodice, belt, necklace, pendant);

    // Slender Arms with Gold Bangles
    const makeArm = (side) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.27, 0.18, 0);
      const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.26, 8, 10), dressMat);
      sleeve.position.y = -0.17;
      sleeve.castShadow = true;
      const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.056, 0.22, 6, 10), skinMat);
      forearm.position.y = -0.39;
      const bangle = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.012, 6, 12), goldMat);
      bangle.rotation.x = Math.PI / 2;
      bangle.position.y = -0.45;
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 10), skinMat);
      hand.position.y = -0.54;
      pivot.add(sleeve, forearm, bangle, hand);
      return pivot;
    };
    this.armL = makeArm(-1);
    this.armR = makeArm(1);
    this.torso.add(this.armL, this.armR);

    // Sculpted Head, Long Flowing Hair & Gold Tiara Band
    this.head = new THREE.Group();
    this.head.position.set(0, 0.43, 0.02);
    this.torso.add(this.head);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.078, 0.16, 10), skinMat);
    neck.position.y = -0.1;
    const face = new THREE.Mesh(new THREE.SphereGeometry(0.175, 16, 14), skinMat);
    face.scale.set(0.94, 1.06, 0.96);
    face.castShadow = true;

    const hairCrown = new THREE.Mesh(new THREE.SphereGeometry(0.19, 16, 14), hairMat);
    hairCrown.scale.set(1.02, 1.04, 1.02);
    hairCrown.position.set(0, 0.04, -0.02);
    const hairBack = new THREE.Mesh(new THREE.CapsuleGeometry(0.165, 0.34, 8, 12), hairMat);
    hairBack.scale.set(1.12, 1.0, 0.65);
    hairBack.position.set(0, -0.16, -0.11);
    hairBack.castShadow = true;
    const headband = new THREE.Mesh(new THREE.TorusGeometry(0.172, 0.016, 8, 18, Math.PI * 1.15), goldMat);
    headband.rotation.z = -Math.PI * 0.075;
    headband.rotation.y = Math.PI / 2;
    headband.position.set(0, 0.09, 0.02);

    const lips = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), lipMat);
    lips.scale.set(1.3, 0.55, 0.6);
    lips.position.set(0, -0.075, 0.155);
    this.head.add(neck, face, hairCrown, hairBack, headband, lips);

    for (const side of [-1, 1]) {
      const sideLock = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.28, 6, 8), hairMat);
      sideLock.position.set(side * 0.16, -0.11, 0.02);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), eyeMat);
      eye.position.set(side * 0.062, 0.02, 0.152);
      const earring = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), goldMat);
      earring.position.set(side * 0.165, -0.04, 0.03);
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.04, 0.016, 10), glassMat);
      lens.rotation.x = Math.PI / 2;
      lens.scale.set(1.12, 1, 0.85);
      lens.position.set(side * 0.065, 0.022, 0.172);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.007, 6, 14), goldMat);
      rim.scale.set(1.12, 0.85, 1);
      rim.position.set(side * 0.065, 0.022, 0.172);
      this.head.add(sideLock, eye, earring, lens, rim);
    }
  }

  snapBeside(pos, yaw = 0) {
    const rightX = Math.cos(yaw);
    const rightZ = -Math.sin(yaw);
    const tx = pos.x + rightX * 1.9 - Math.sin(yaw) * 0.3;
    const tz = pos.z + rightZ * 1.9 - Math.cos(yaw) * 0.3;
    const ty = Math.abs(pos.y - getTerrainHeight(tx, tz)) < 2.2 ? pos.y : getTerrainHeight(tx, tz);
    this.group.position.set(tx, ty, tz);
    this._yaw = yaw;
    this.group.rotation.set(0, yaw, 0);
  }

  update(dt, { playerPos, playerYaw, activeVehicle, world }) {
    this.animTime += dt;

    // 1) Ride together with Zitu Bhai whenever he drives or flies a vehicle
    if (this.followPlayer && activeVehicle) {
      if (activeVehicle.category === 'bike' || activeVehicle.category === 'heli') {
        this.group.visible = true;
        activeVehicle.mesh.updateMatrixWorld(true);
        const seatPos = new THREE.Vector3();
        const seatQuat = new THREE.Quaternion();
        if (activeVehicle.riderAnchor) {
          activeVehicle.riderAnchor.getWorldPosition(seatPos);
          activeVehicle.riderAnchor.getWorldQuaternion(seatQuat);
        } else {
          seatQuat.copy(activeVehicle.mesh.quaternion);
          seatPos.copy(activeVehicle.seatOffset).applyQuaternion(seatQuat).add(activeVehicle.mesh.position);
        }
        const relOffset = activeVehicle.category === 'bike'
          ? new THREE.Vector3(0, 0.14, -0.58)
          : new THREE.Vector3(0.62, 0, 0);
        this.group.position.copy(relOffset.applyQuaternion(seatQuat).add(seatPos));
        this.group.quaternion.copy(seatQuat);
        if (activeVehicle.category === 'bike') {
          this.body.position.y = -0.02;
          this.torso.rotation.x = 0.34;
          this.legL.rotation.set(-0.56, 0, -0.26);
          this.legR.rotation.set(-0.56, 0, 0.26);
          this.armL.rotation.set(-0.98, 0, 0.14);
          this.armR.rotation.set(-0.98, 0, -0.14);
          this.skirt.rotation.x = -0.22;
        } else {
          this.body.position.y = -0.14;
          this.torso.rotation.x = 0.05;
          this.legL.rotation.set(-1.2, 0, 0);
          this.legR.rotation.set(-1.2, 0, 0);
          this.armL.rotation.set(-0.55, 0, 0);
          this.armR.rotation.set(-0.55, 0, 0);
          this.skirt.rotation.x = -0.45;
        }
        return;
      }
      // Inside car / bus / truck / plane cabin with Zitu
      this.group.visible = false;
      this.group.position.copy(playerPos);
      this._yaw = playerYaw;
      return;
    }

    this.group.visible = true;
    this.group.rotation.set(0, this._yaw, 0);
    this.skirt.rotation.x = 0;

    // 2) Walk alongside Zitu Bhai (right-side offset) or relax at Hilltop Mansion
    const rightX = Math.cos(playerYaw);
    const rightZ = -Math.sin(playerYaw);
    const target = this.followPlayer
      ? new THREE.Vector3(playerPos.x + rightX * 1.95 - Math.sin(playerYaw) * 0.25, playerPos.y, playerPos.z + rightZ * 1.95 - Math.cos(playerYaw) * 0.25)
      : this.homePos;

    const dx = target.x - this.group.position.x;
    const dz = target.z - this.group.position.z;
    const dist = Math.hypot(dx, dz);

    // If extremely far (e.g., after teleport toggle), snap cleanly nearby
    if (this.followPlayer && dist > 65) {
      this.snapBeside(playerPos, playerYaw);
      return;
    }

    let moveSpeed = 0;
    if (dist > 0.7) {
      moveSpeed = Math.min(13.5, dist * 3.0);
      const nextX = this.group.position.x + (dx / dist) * moveSpeed * dt;
      const nextZ = this.group.position.z + (dz / dist) * moveSpeed * dt;
      if (world && world.resolveSteppedCollision) {
        const res = world.resolveSteppedCollision(this.group.position.x, this.group.position.y + 0.5, this.group.position.z, nextX, nextZ, 0.52, false);
        this.group.position.x = res.x;
        this.group.position.z = res.z;
      } else {
        this.group.position.x = nextX;
        this.group.position.z = nextZ;
      }
      const targetYaw = Math.atan2(dx, dz);
      let diff = targetYaw - this._yaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this._yaw += diff * Math.min(1, dt * 10);
    } else if (this.followPlayer) {
      let diff = playerYaw - this._yaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this._yaw += diff * Math.min(1, dt * 6);
    }

    this.group.rotation.set(0, this._yaw, 0);
    const groundY = getTerrainHeight(this.group.position.x, this.group.position.z);
    const targetY = (this.followPlayer && Math.abs(playerPos.y - groundY) < 2.2) ? playerPos.y : groundY;
    this.group.position.y = targetY;

    if (moveSpeed > 0.4) {
      const freq = moveSpeed > 7 ? 11.2 : 7.0;
      const amp = moveSpeed > 7 ? 0.62 : 0.42;
      const s = Math.sin(this.animTime * freq);
      this.legL.rotation.set(s * amp, 0, 0);
      this.legR.rotation.set(-s * amp, 0, 0);
      this.armL.rotation.set(-s * amp * 0.68, 0, -0.06);
      this.armR.rotation.set(s * amp * 0.68, 0, 0.06);
      this.body.position.y = Math.abs(Math.cos(this.animTime * freq)) * 0.05;
      this.torso.rotation.x = moveSpeed > 7 ? 0.1 : 0.03;
      this.head.rotation.y = 0;
    } else {
      const idle = Math.sin(this.animTime * 2.2);
      this.legL.rotation.set(0, 0, 0);
      this.legR.rotation.set(0, 0, 0);
      this.armL.rotation.set(idle * 0.035, 0, -0.06);
      this.armR.rotation.set(-idle * 0.035, 0, 0.06);
      this.body.position.y = 0;
      this.torso.rotation.x = 0.02;
      this.head.rotation.y = Math.sin(this.animTime * 1.1) * 0.1;
    }
  }
}
