import * as THREE from '../vendor/three.module.min.js';
import { OpenWorld, getTerrainHeight, MANSION_POS, MOSQUE_POS } from './world.js';
import { ZituCharacter, LionCub, PartnerCompanion } from './character.js';
import { VehicleManager, VEHICLE_CATALOG } from './vehicles.js';
import { GameUI } from './ui.js';
import { createTropicalEnvMap } from './textures.js';
import { MissionAndCombatManager } from './missions.js';

class SoundFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.engineOsc = null;
    this.engineGain = null;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();

    this.engineOsc = this.ctx.createOscillator();
    this.engineOsc.type = 'sawtooth';
    this.engineOsc.frequency.value = 55;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 240;

    this.engineGain = this.ctx.createGain();
    this.engineGain.gain.value = 0;

    this.engineOsc.connect(filter);
    filter.connect(this.engineGain);
    this.engineGain.connect(this.ctx.destination);
    this.engineOsc.start();
  }

  chime(freq = 660) {
    if (this.muted || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.35, this.ctx.currentTime + 0.14);
    g.gain.setValueAtTime(0.08, this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.18);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.19);
  }

  playAction(kind) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    if (kind === 'shoot') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.11);
      g.gain.setValueAtTime(0.14, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    } else if (kind === 'punch') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(45, now + 0.09);
      g.gain.setValueAtTime(0.12, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.11);
    } else if (kind === 'pickup') {
      this.chime(880);
    } else if (kind === 'mission') {
      this.chime(523);
      setTimeout(() => this.chime(659), 110);
      setTimeout(() => this.chime(784), 220);
    }
  }

  updateEngine(activeVehicle) {
    if (!this.engineGain || !this.engineOsc) return;
    if (this.muted || !activeVehicle) {
      this.engineGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
      return;
    }
    const speedRatio = Math.min(1, Math.abs(activeVehicle.speed) / 48);
    const baseFreq = activeVehicle.category === 'heli' ? 38 : activeVehicle.category === 'bike' ? 80 : 54;
    const targetFreq = baseFreq + speedRatio * (activeVehicle.category === 'heli' ? 28 : 95);
    this.engineOsc.frequency.setTargetAtTime(targetFreq, this.ctx.currentTime, 0.08);
    this.engineGain.gain.setTargetAtTime(0.025 + speedRatio * 0.03, this.ctx.currentTime, 0.08);
  }
}

class ZituGame {
  constructor() {
    this.isTouchDevice = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
    this.canvas = document.getElementById('game-canvas');
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: !this.isTouchDevice,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isTouchDevice ? 1.25 : 1.5));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = this.isTouchDevice ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.96;

    this.scene = new THREE.Scene();
    this.scene.environment = createTropicalEnvMap(this.renderer);
    this.scene.environmentIntensity = 0.85;
    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.2, this.isTouchDevice ? 1900 : 2300);

    this.world = new OpenWorld(this.scene, { lowPower: this.isTouchDevice });
    this.zitu = new ZituCharacter(this.scene);

    // Nighttime Vehicle Headlight Beam Cone (zero per-vehicle overhead; activates on Sunset/Night driving)
    const hlCanvas = document.createElement('canvas');
    hlCanvas.width = 64;
    hlCanvas.height = 64;
    const hctx = hlCanvas.getContext('2d');
    const hg = hctx.createRadialGradient(32, 6, 2, 32, 34, 34);
    hg.addColorStop(0, 'rgba(255, 248, 210, 0.85)');
    hg.addColorStop(0.5, 'rgba(253, 224, 130, 0.32)');
    hg.addColorStop(1, 'rgba(253, 224, 130, 0)');
    hctx.fillStyle = hg;
    hctx.fillRect(0, 0, 64, 64);
    const hlTex = new THREE.CanvasTexture(hlCanvas);
    hlTex.colorSpace = THREE.SRGBColorSpace;
    const hlGeo = new THREE.PlaneGeometry(8.5, 24);
    hlGeo.rotateX(-Math.PI / 2);
    hlGeo.translate(0, 0, 12);
    this.headlightCone = new THREE.Mesh(hlGeo, new THREE.MeshBasicMaterial({
      map: hlTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    }));
    this.headlightCone.visible = false;
    this.scene.add(this.headlightCone);
    this.cub = new LionCub(this.scene, new THREE.Vector3(-456, getTerrainHeight(-456, -412), -412));
    this.partner = new PartnerCompanion(this.scene, new THREE.Vector3(-458, getTerrainHeight(-458, -413.5), -413.5));
    this.vehicleMgr = new VehicleManager(this.scene, this.world);
    this.sfx = new SoundFX();

    this.missions = new MissionAndCombatManager(this.scene, this.world, {
      onToast: (msg) => this.ui.showToast(msg),
      onSound: (kind) => this.sfx.playAction(kind),
      onMissionPassed: (m) => {
        this.sfx.playAction('mission');
        this.ui.showBanner('MISSION PASSED!', `+$${m.reward.toLocaleString()} • ${m.title}`, false);
        this.ui.refreshMissionsUI(this.missions.activeMission?.id, this.missions.completedIds);
      },
      onWasted: () => {
        this.ifExitForWasted();
        this.ui.showBanner('WASTED', 'Recovering at Zitu General Hospital...', true);
      },
      onRespawnAtHospital: () => {
        this.playerPos.set(240, getTerrainHeight(240, -512), -512);
        this.playerVelY = 0;
        if (this.partner?.followPlayer) this.partner.snapBeside(this.playerPos, this.playerYaw);
        this.ui.showToast('🏥 Discharged from Zitu General Hospital (100 HP)');
      }
    });

    // Player physics state (starts in front of Hilltop Mansion)
    this.playerPos = new THREE.Vector3(-460, getTerrainHeight(-460, -414), -414);
    this.playerVelY = 0;
    this.playerYaw = 0; // Facing +Z (towards courtyard, golden car, bike, chopper, and coast view!)
    this.isGrounded = true;
    this.activeVehicle = null;
    this.spawnEffects = [];

    // Camera orbit state (looking over Zitu's shoulder toward courtyard & coast)
    this.camYaw = Math.PI - 0.18;
    this.camPitch = 0.25;
    this.camDist = 7.2;
    this.camTarget = new THREE.Vector3();
    this.draggingMouse = false;
    this._mouseDownPos = { x: 0, y: 0 };
    this._mouseDragged = false;
    this.lastMouseMove = 0;

    this.keys = {};
    this.touchControls = {
      x: 0,
      y: 0,
      jump: false,
      boost: false,
      gas: false,
      brake: false,
      reverse: false,
      enabled: false
    };
    this.started = false;
    this.allowPortraitMobile = false;
    this.autoFire = true;
    this.shootHeld = false;
    this._lastAutoEnemy = null;

    this.ui = new GameUI({
      onStartGame: () => {
        this.started = true;
        this.sfx.init();
        if (this.isTouchDevice) {
          this._enterMobileLandscape();
        }
        this.ui.showToast('Welcome to Zitu Bhai’s Hilltop Mansion! Press [P] for Golden Phone.');
      },
      onSpawnVehicle: (id, atGarage = false) => this.handleSpawnVehicle(id, atGarage),
      onClearVehicles: () => {
        const count = this.vehicleMgr.clearExtraVehicles(this.activeVehicle);
        this.ui.showToast(count > 0 ? `Cleared ${count} extra vehicle(s)` : 'No extra vehicles to clear');
      },
      onChangeOutfit: (patch) => {
        this.zitu.applyOutfit(patch);
        this.ui.refreshStyleUI(this.zitu.outfit);
        this.sfx.chime(760);
        this.ui.showToast('Royal drip updated!');
      },
      getOutfit: () => ({ ...this.zitu.outfit }),
      onTeleport: (loc) => {
        this.teleportTo(loc.x, loc.z, loc.name);
      },
      onToggleCub: () => {
        this.cub.followPlayer = !this.cub.followPlayer;
        this.ui.setCubState(this.cub.followPlayer);
        this.ui.showToast(this.cub.followPlayer ? 'Chhotu is following you!' : 'Chhotu returned to the Mansion.');
      },
      onTogglePartner: () => this.togglePartner(),
      onToggleAudio: () => {
        this.sfx.init();
        this.sfx.muted = !this.sfx.muted;
        this.ui.setAudioMuted(this.sfx.muted);
      },
      onTogglePistol: () => this.togglePistol(),
      onToggleAutoFire: () => this.toggleAutoFire(),
      onToggleGate: () => this.toggleGateLock(),
      onOverlayChanged: (open) => {
        if (open) this._resetHeldInputs();
      },
      onStartMission: (id) => {
        this.missions.startMission(id);
        this.ui.refreshMissionsUI(id, this.missions.completedIds);
      },
      onSetSpeed: (mult) => {
        this.vehicleMgr.setSpeedMultiplier(mult);
        this.ui.refreshSpeedUI(this.vehicleMgr.speedMultiplier);
        this.ui.showToast(`Vehicle Speed: ${this.vehicleMgr.speedMultiplier.toFixed(1)}x`);
      },
      onAdjustSpeed: (delta) => {
        this.vehicleMgr.setSpeedMultiplier(this.vehicleMgr.speedMultiplier + delta);
        this.ui.refreshSpeedUI(this.vehicleMgr.speedMultiplier);
        this.ui.showToast(`Vehicle Speed: ${this.vehicleMgr.speedMultiplier.toFixed(1)}x`);
      },
      onCycleTime: () => this.cycleTimeMode(),
      onSetTimeMode: (mode) => this.setTimeMode(mode)
    });

    this.ui.refreshMissionsUI(this.missions.activeMission?.id, this.missions.completedIds);
    this.ui.refreshSpeedUI(this.vehicleMgr.speedMultiplier);
    this.ui.setAutoFire(this.autoFire);
    this.ui.setTimeMode(this.world.timeMode);

    this._bindInputs();
    this._bindTouchControls();
    this._bindOrientationGuard();
    this.clock = new THREE.Clock();
    this._animate();
  }

  _enterMobileLandscape() {
    const docEl = document.documentElement;
    const reqFs = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
    const lockLandscape = () => {
      if (screen.orientation && screen.orientation.lock) {
        screen.orientation.lock('landscape').catch(() => {});
      }
    };
    if (reqFs && !document.fullscreenElement) {
      try {
        const p = reqFs.call(docEl);
        if (p && typeof p.then === 'function') p.then(lockLandscape).catch(lockLandscape);
        else lockLandscape();
      } catch (_) {
        lockLandscape();
      }
    } else {
      lockLandscape();
    }
  }

  _syncOrientationPrompt() {
    const overlay = document.getElementById('rotate-overlay');
    if (!overlay) return;
    const isMobileUA = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    const isPortraitMobile = (this.isTouchDevice || isMobileUA) && window.innerWidth <= 920 && window.innerHeight > window.innerWidth;
    if (!isPortraitMobile) {
      this.allowPortraitMobile = false;
    }
    overlay.classList.toggle('hidden', !(isPortraitMobile && !this.allowPortraitMobile));
  }

  _bindOrientationGuard() {
    const btnForce = document.getElementById('btn-force-landscape');
    const btnSkip = document.getElementById('btn-allow-portrait');
    btnForce?.addEventListener('click', () => {
      this._enterMobileLandscape();
      this._syncOrientationPrompt();
    });
    btnSkip?.addEventListener('click', () => {
      this.allowPortraitMobile = true;
      this._syncOrientationPrompt();
    });
    window.addEventListener('orientationchange', () => {
      setTimeout(() => this._syncOrientationPrompt(), 120);
    });
    this._syncOrientationPrompt();
  }

  _bindInputs() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      if (!this.touchManualOverride) {
        const isMobile = 'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth <= 920 || window.innerHeight <= 500;
        this._setTouchMode(isMobile);
      }
      this._syncOrientationPrompt();
    });

    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      const code = e.code;
      this.keys[code] = true;

      if (!this.started) return;

      if (code === 'KeyP') {
        this.ui.togglePhone();
      } else if (code === 'KeyB') {
        this.ui.toggleWorldMap();
      } else if (code === 'KeyN') {
        this.cycleTimeMode();
      } else if (code === 'KeyU') {
        if (this.ui.modalOpen) this.ui.closeModal();
        else this.ui.openWardrobeModal();
      } else if (code === 'KeyH') {
        this.ui.toggleHelp();
      } else if (code === 'KeyM') {
        this.sfx.init();
        this.sfx.muted = !this.sfx.muted;
        this.ui.setAudioMuted(this.sfx.muted);
      } else if (code === 'KeyC') {
        this.cub.followPlayer = !this.cub.followPlayer;
        this.ui.setCubState(this.cub.followPlayer);
        this.ui.showToast(this.cub.followPlayer ? 'Chhotu is following you!' : 'Chhotu returned to the Mansion.');
      } else if (code === 'KeyK') {
        this.togglePartner();
      } else if (code === 'Escape') {
        this.ui.closeModal();
        this.ui.togglePhone(false);
        this.ui.toggleHelp(false);
        this.ui.toggleWorldMap(false);
      } else if (code === 'KeyF' && !this.ui.isAnyOverlayOpen()) {
        this.toggleEnterExitVehicle();
      } else if (code === 'KeyE' && !this.ui.isAnyOverlayOpen() && !this.activeVehicle) {
        this.tryInteractZone();
      } else if (code === 'KeyR' && !this.ui.isAnyOverlayOpen() && !this.activeVehicle) {
        this.togglePistol();
      } else if (code === 'KeyT' && !this.ui.isAnyOverlayOpen()) {
        this.toggleAutoFire();
      } else if (code === 'KeyL' && !this.ui.isAnyOverlayOpen()) {
        this.toggleGateLock();
      } else if (code === 'KeyJ' && !this.ui.isAnyOverlayOpen() && !this.activeVehicle) {
        this.shootHeld = true;
        this.shootAction();
      } else if (code === 'KeyG' && !this.ui.isAnyOverlayOpen() && !this.activeVehicle) {
        this.punchAction();
      } else if (code === 'BracketLeft') {
        this.vehicleMgr.setSpeedMultiplier(this.vehicleMgr.speedMultiplier - 0.2);
        this.ui.refreshSpeedUI(this.vehicleMgr.speedMultiplier);
        this.ui.showToast(`Speed: ${this.vehicleMgr.speedMultiplier.toFixed(1)}x`);
      } else if (code === 'BracketRight') {
        this.vehicleMgr.setSpeedMultiplier(this.vehicleMgr.speedMultiplier + 0.2);
        this.ui.refreshSpeedUI(this.vehicleMgr.speedMultiplier);
        this.ui.showToast(`Speed: ${this.vehicleMgr.speedMultiplier.toFixed(1)}x`);
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
      if (e.code === 'KeyJ') this.shootHeld = false;
    });

    // Smooth camera orbit via Pointer Lock OR Mouse Drag (+ click shoots cleanly without misfiring during camera drag)
    this.canvas.addEventListener('click', () => {
      if (!this.started || this.ui.isAnyOverlayOpen()) return;
      this.sfx.init();
      if (!this.activeVehicle && (!this._mouseDragged || document.pointerLockElement === this.canvas)) {
        this.shootAction();
      }
      if (document.pointerLockElement !== this.canvas && !this._mouseDragged && this.canvas.requestPointerLock) {
        try {
          const p = this.canvas.requestPointerLock();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } catch (_) {
          // Pointer lock unavailable; mouse drag orbit still works
        }
      }
    });

    this.canvas.addEventListener('mousedown', (e) => {
      if (e.button === 0) {
        this._mouseDownPos = { x: e.clientX, y: e.clientY };
        this._mouseDragged = false;
        this.draggingMouse = true;
        if (document.pointerLockElement === this.canvas && !this.activeVehicle && this.started && !this.ui.isAnyOverlayOpen()) {
          this.shootHeld = true;
          this.shootAction();
        }
      }
    });
    window.addEventListener('mouseup', () => {
      this.draggingMouse = false;
      this.shootHeld = false;
    });
    window.addEventListener('blur', () => this._resetHeldInputs());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this._resetHeldInputs();
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.started || this.ui.isAnyOverlayOpen()) return;
      if (this.draggingMouse && Math.hypot(e.clientX - this._mouseDownPos.x, e.clientY - this._mouseDownPos.y) > 6) {
        this._mouseDragged = true;
      }
      if (document.pointerLockElement === this.canvas || this.draggingMouse) {
        this.camYaw -= e.movementX * 0.0032;
        this.camPitch = Math.max(-0.25, Math.min(1.15, this.camPitch + e.movementY * 0.0028));
        this.lastMouseMove = performance.now();
      }
    });

    window.addEventListener('wheel', (e) => {
      if (!this.started || this.ui.isAnyOverlayOpen()) return;
      this.camDist = Math.max(4.0, Math.min(22.0, this.camDist + e.deltaY * 0.005));
    }, { passive: true });
  }

  _setTouchMode(enabled) {
    this.touchControls.enabled = enabled;
    document.body.classList.toggle('touch-mode', enabled);
    const mc = document.getElementById('mobile-controls');
    if (mc) mc.classList.toggle('hidden', !enabled);
    const btn = document.getElementById('btn-touch-toggle');
    if (btn) btn.textContent = enabled ? '🕹️ Touch: ON' : '🕹️ Touch';
  }

  _bindTouchControls() {
    this.touchManualOverride = false;
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth <= 920 || window.innerHeight <= 500;
    this._setTouchMode(isTouchDevice);

    const toggleBtn = document.getElementById('btn-touch-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        this.touchManualOverride = true;
        this._setTouchMode(!this.touchControls.enabled);
      });
    }

    // Left Virtual Analog Joystick (Pointer Events work for both touch and mouse)
    const joyZone = document.getElementById('joy-zone');
    const joyKnob = document.getElementById('joy-knob');
    if (joyZone && joyKnob) {
      let joyPtrId = null;
      const maxR = 42;
      const resetJoy = () => {
        joyPtrId = null;
        this.touchControls.x = 0;
        this.touchControls.y = 0;
        joyKnob.style.transform = 'translate(0px, 0px)';
      };
      const updateJoy = (clientX, clientY) => {
        const rect = joyZone.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        let dx = clientX - cx;
        let dy = this.activeVehicle ? 0 : (clientY - cy);
        const dist = Math.hypot(dx, dy);
        if (dist > maxR) {
          dx = (dx / dist) * maxR;
          dy = (dy / dist) * maxR;
        }
        this.touchControls.x = dx / maxR;
        this.touchControls.y = this.activeVehicle ? 0 : (dy / maxR);
        joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
      };

      joyZone.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.sfx.init();
        joyPtrId = e.pointerId;
        if (joyZone.setPointerCapture) joyZone.setPointerCapture(e.pointerId);
        updateJoy(e.clientX, e.clientY);
      });
      joyZone.addEventListener('pointermove', (e) => {
        if (e.pointerId !== joyPtrId) return;
        updateJoy(e.clientX, e.clientY);
      });
      joyZone.addEventListener('pointerup', (e) => {
        if (e.pointerId === joyPtrId) resetJoy();
      });
      joyZone.addEventListener('pointercancel', (e) => {
        if (e.pointerId === joyPtrId) resetJoy();
      });
    }

    // Touch Camera Orbit & Pinch Zoom on 3D Canvas
    let camTouchId = null;
    let lastTX = 0;
    let lastTY = 0;
    let lastPinchDist = null;

    this.canvas.addEventListener('touchstart', (e) => {
      if (!this.started || this.ui.isAnyOverlayOpen()) return;
      this.sfx.init();
      if (!this.touchControls.enabled) this._setTouchMode(true);

      if (e.touches.length === 1 && camTouchId === null) {
        const t = e.touches[0];
        camTouchId = t.identifier;
        lastTX = t.clientX;
        lastTY = t.clientY;
      } else if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        lastPinchDist = Math.hypot(dx, dy);
      }
    }, { passive: true });

    this.canvas.addEventListener('touchmove', (e) => {
      if (!this.started || this.ui.isAnyOverlayOpen()) return;
      if (e.touches.length === 2 && lastPinchDist !== null) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        this.camDist = Math.max(4.0, Math.min(22.0, this.camDist - (dist - lastPinchDist) * 0.03));
        lastPinchDist = dist;
        return;
      }
      for (const t of e.touches) {
        if (t.identifier === camTouchId) {
          const dx = t.clientX - lastTX;
          const dy = t.clientY - lastTY;
          lastTX = t.clientX;
          lastTY = t.clientY;
          this.camYaw -= dx * 0.0055;
          this.camPitch = Math.max(-0.25, Math.min(1.15, this.camPitch + dy * 0.0045));
          this.lastMouseMove = performance.now();
        }
      }
    }, { passive: true });

    const endCamTouch = (e) => {
      if (e.touches.length < 2) lastPinchDist = null;
      let stillActive = false;
      for (const t of e.touches) {
        if (t.identifier === camTouchId) stillActive = true;
      }
      if (!stillActive) camTouchId = null;
    };
    this.canvas.addEventListener('touchend', endCamTouch, { passive: true });
    this.canvas.addEventListener('touchcancel', endCamTouch, { passive: true });

    // Mobile Action Buttons
    const bindHoldBtn = (id, key) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.sfx.init();
        this.touchControls[key] = true;
      });
      const release = () => { this.touchControls[key] = false; };
      btn.addEventListener('pointerup', release);
      btn.addEventListener('pointercancel', release);
      btn.addEventListener('pointerleave', release);
    };
    bindHoldBtn('btn-m-jump', 'jump');
    bindHoldBtn('btn-m-boost', 'boost');
    bindHoldBtn('btn-m-gas', 'gas');
    bindHoldBtn('btn-m-brake', 'brake');
    bindHoldBtn('btn-m-rev', 'reverse');
    bindHoldBtn('btn-m-nitro', 'boost');

    const enterBtn = document.getElementById('btn-m-enter');
    if (enterBtn) {
      enterBtn.addEventListener('click', () => {
        if (this.started && !this.ui.isAnyOverlayOpen()) this.toggleEnterExitVehicle();
      });
    }
    const interactBtn = document.getElementById('btn-m-interact');
    if (interactBtn) {
      interactBtn.addEventListener('click', () => {
        if (this.started && !this.ui.isAnyOverlayOpen() && !this.activeVehicle) this.tryInteractZone();
      });
    }
    const shootBtn = document.getElementById('btn-m-shoot');
    if (shootBtn) {
      shootBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.sfx.init();
        if (this.started && !this.ui.isAnyOverlayOpen() && !this.activeVehicle) {
          this.shootHeld = true;
          this.shootAction();
        }
      });
      for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) {
        shootBtn.addEventListener(ev, () => {
          this.shootHeld = false;
        });
      }
    }
    const punchBtn = document.getElementById('btn-m-punch');
    if (punchBtn) {
      punchBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.sfx.init();
        if (this.started && !this.ui.isAnyOverlayOpen() && !this.activeVehicle) this.punchAction();
      });
    }
  }

  togglePistol() {
    if (this.activeVehicle) return;
    const next = !this.zitu.pistolEquipped;
    this.zitu.setPistolEquipped(next);
    this.ui.setPistolEquipped(next);
    this.ui.showToast(next ? '🔫 Gold Pistol equipped!' : 'Gold Pistol holstered');
  }

  toggleAutoFire() {
    this.autoFire = !this.autoFire;
    this.ui.setAutoFire(this.autoFire);
    this.ui.showToast(this.autoFire ? '🎯 Auto-Fire Defense: ON (shoots nearby enemies!)' : '🎯 Auto-Fire Defense: OFF');
  }

  toggleGateLock() {
    if (!this.world.mainGate) return;
    const next = !this.world.mainGate.locked;
    this.world.setGateLocked(next);
    this.ui.setGateLocked(next);
    this.ui.showToast(next ? '🔒 Estate Main Gate LOCKED (nothing can enter!)' : '🚧 Estate Main Gate: AUTO MODE');
  }

  togglePartner() {
    this.partner.followPlayer = !this.partner.followPlayer;
    this.ui.setPartnerState(this.partner.followPlayer);
    this.ui.showToast(this.partner.followPlayer ? '💃 Partner is staying together with you!' : '💃 Partner is relaxing at Hilltop Mansion.');
  }

  setTimeMode(mode) {
    this.world.setTimeMode(mode);
    this.ui.setTimeMode(this.world.timeMode);
    const msgs = {
      day: '☀️ Time set to Bright Tropical Day',
      sunset: '🌇 Time set to Golden Sunset',
      night: '🌙 Time set to Neon City Night (Streetlights Active!)',
      auto: '🔄 Time set to Dynamic Day/Night Cycle'
    };
    this.ui.showToast(msgs[this.world.timeMode] || 'Time updated');
  }

  cycleTimeMode() {
    const order = ['day', 'sunset', 'night', 'auto'];
    const curIdx = order.indexOf(this.world.timeMode);
    const next = order[(curIdx + 1) % order.length];
    this.setTimeMode(next);
  }

  shootAction(targetLock = null) {
    if (this.activeVehicle || !this.started || this.missions.wastedTimer > 0) return;
    if (!this.zitu.pistolEquipped) {
      this.zitu.setPistolEquipped(true);
      this.ui.setPistolEquipped(true);
    }
    const lock = targetLock || this.missions.getNearestEnemy(this.playerPos, 48);
    if (lock) {
      this.playerYaw = lock.yaw;
      this.zitu.group.rotation.y = this.playerYaw;
    } else if (Math.hypot((this.keys.KeyW || this.keys.ArrowUp ? 1 : 0), (this.keys.KeyD || this.keys.ArrowRight ? 1 : 0)) < 0.1) {
      // Face camera forward cleanly when standing still & shooting manually without nearby enemy
      this.playerYaw = this.camYaw + Math.PI;
      this.zitu.group.rotation.y = this.playerYaw;
    }
    this.zitu.triggerShootPose();
    const muzzle = new THREE.Vector3();
    this.zitu.getMuzzleWorldPos(muzzle);
    this.missions.firePlayerPistol(muzzle, this.playerYaw, this.camYaw, this.playerPos);
  }

  punchAction() {
    if (this.activeVehicle || !this.started) return;
    this.zitu.triggerPunchPose();
    this.missions.playerPunch(this.playerPos, this.playerYaw);
  }

  ifExitForWasted() {
    if (this.activeVehicle) this.exitVehicle();
  }

  _resetHeldInputs() {
    this.keys = {};
    this.shootHeld = false;
    this.draggingMouse = false;
    this._mouseDragged = false;
    this.touchControls.x = 0;
    this.touchControls.y = 0;
    this.touchControls.jump = false;
    this.touchControls.boost = false;
    this.touchControls.gas = false;
    this.touchControls.brake = false;
    this.touchControls.reverse = false;
  }

  handleSpawnVehicle(catalogId, atGarage = false) {
    if (this.activeVehicle) {
      this.exitVehicle();
    }
    const spec = VEHICLE_CATALOG.find((v) => v.id === catalogId) || VEHICLE_CATALOG[0];
    const inPalace = Math.abs(this.playerPos.x - MANSION_POS.x) < 42.5
      && this.playerPos.z < MANSION_POS.z - 15.0
      && this.playerPos.z > MANSION_POS.z - 63.5
      && this.playerPos.y >= MANSION_POS.y - 1;
    const inMosqueHall = Math.abs(this.playerPos.x - MOSQUE_POS.x) < 22
      && this.playerPos.z > MOSQUE_POS.z - 28
      && this.playerPos.z < MOSQUE_POS.z + 8
      && this.playerPos.y >= MOSQUE_POS.y - 1;

    let sx, sz, syaw;
    if (spec.category === 'plane' && (inPalace || inMosqueHall)) {
      sx = -450;
      sz = 200;
      syaw = 0;
    } else if (atGarage || inPalace) {
      sx = atGarage ? -514 : -460;
      sz = atGarage ? -404 : -398;
      syaw = 0.25;
    } else if (inMosqueHall) {
      sx = -354;
      sz = -392;
      syaw = 0;
    } else {
      const dist = spec.category === 'plane' ? 11.0 : spec.category === 'heli' ? 8.5 : 6.0;
      sx = this.playerPos.x + Math.sin(this.playerYaw) * dist;
      sz = this.playerPos.z + Math.cos(this.playerYaw) * dist;
      syaw = this.playerYaw + Math.PI / 2;
    }

    const colRad = spec.category === 'plane' ? 3.8 : 2.2;
    const resolved = this.world.resolveCollision(sx, Math.max(getTerrainHeight(sx, sz), this.playerPos.y) + 1, sz, colRad);
    const veh = this.vehicleMgr.spawnVehicle(catalogId, resolved.x, resolved.z, syaw, false);
    this._createSpawnRing(resolved.x, getTerrainHeight(resolved.x, resolved.z) + 0.15, resolved.z);
    this.sfx.chime(580);
    const deliveryPlace = spec.category === 'plane' && (inPalace || inMosqueHall)
      ? ' at Airport Runway'
      : inPalace ? ' in Mansion Courtyard' : inMosqueHall ? ' at Mosque Courtyard' : '';
    this.ui.showToast(`${spec.icon} ${spec.name} delivered${deliveryPlace}!`);
    this.ui.togglePhone(false);
    return veh;
  }

  _createSpawnRing(x, y, z) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.6, 3.2, 32),
      new THREE.MeshBasicMaterial({ color: 0xffe28a, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, y, z);
    this.scene.add(ring);
    this.spawnEffects.push({ mesh: ring, age: 0 });
  }

  teleportTo(x, z, label) {
    if (this.activeVehicle) this.exitVehicle();
    const y = getTerrainHeight(x, z);
    this.playerPos.set(x, y, z);
    this.playerVelY = 0;
    if (this.partner?.followPlayer) {
      this.partner.snapBeside(this.playerPos, this.playerYaw);
    }
    this.sfx.chime(720);
    this.ui.showToast(`Arrived at ${label}`);
  }

  toggleEnterExitVehicle() {
    if (this.activeVehicle) {
      this.exitVehicle();
      return;
    }
    let near = this.vehicleMgr.findNearestVehicle(this.playerPos, 6.2);
    if (!near) return;

    if (near.isTraffic) {
      near = this.vehicleMgr.claimTrafficCar(near);
    }

    this.activeVehicle = near;
    near.occupied = true;
    this.sfx.chime(500);
    this.ui.showToast(`Entered ${near.spec.name}`);
  }

  exitVehicle() {
    const v = this.activeVehicle;
    if (!v) return;
    v.occupied = false;
    const vx = v.mesh.position.x;
    const vz = v.mesh.position.z;
    const vy = v.mesh.position.y;
    const candidates = [
      [vx + Math.cos(v.yaw) * 2.7, vz - Math.sin(v.yaw) * 2.7],
      [vx - Math.cos(v.yaw) * 2.7, vz + Math.sin(v.yaw) * 2.7],
      [vx - Math.sin(v.yaw) * 3.4, vz - Math.cos(v.yaw) * 3.4]
    ];
    let chosen = this.world.resolveSteppedCollision(vx, vy + 0.5, vz, candidates[0][0], candidates[0][1], 0.8, false);
    for (const [cx, cz] of candidates) {
      const res = this.world.resolveSteppedCollision(vx, vy + 0.5, vz, cx, cz, 0.8, false);
      if (Math.hypot(res.x - cx, res.z - cz) < 0.25) {
        chosen = res;
        break;
      }
    }
    this.playerPos.set(chosen.x, Math.max(getTerrainHeight(chosen.x, chosen.z), vy), chosen.z);
    this.playerVelY = 0;
    this.activeVehicle = null;
    if (this.partner?.followPlayer) {
      this.partner.snapBeside(this.playerPos, this.playerYaw);
    }
    this.touchControls.gas = false;
    this.touchControls.brake = false;
    this.touchControls.reverse = false;
    this.touchControls.boost = false;
    this.touchControls.jump = false;
    this.zitu.group.rotation.set(0, this.playerYaw, 0);
  }

  tryInteractZone() {
    for (const it of this.world.interactables) {
      const d = Math.hypot(this.playerPos.x - it.x, this.playerPos.z - it.z);
      if (d <= it.radius && Math.abs(this.playerPos.y - it.y) < 3) {
        if (it.id === 'wardrobe') this.ui.openWardrobeModal();
        else if (it.id === 'garage') this.ui.openGarageModal();
        return;
      }
    }
  }

  _getControls() {
    if (!this.started || this.ui.isAnyOverlayOpen()) {
      return { forward: false, backward: false, left: false, right: false, strafeLeft: false, strafeRight: false, sprint: false, jump: false };
    }
    if (this.activeVehicle) {
      const isAir = this.activeVehicle.category === 'heli' || this.activeVehicle.category === 'plane';
      if (isAir) {
        return {
          forward: !!(this.keys.KeyW || this.keys.ArrowUp || this.touchControls.gas),
          backward: !!(this.keys.KeyS || this.keys.ArrowDown || this.touchControls.reverse),
          left: !!(this.keys.KeyA || this.keys.ArrowLeft || this.touchControls.x < -0.14),
          right: !!(this.keys.KeyD || this.keys.ArrowRight || this.touchControls.x > 0.14),
          strafeLeft: !!this.keys.KeyQ,
          strafeRight: !!this.keys.KeyE,
          sprint: !!(this.keys.ShiftLeft || this.keys.ShiftRight || this.touchControls.brake),
          jump: !!(this.keys.Space || this.touchControls.boost || this.touchControls.jump)
        };
      }
      // Ground vehicles: joystick ONLY turns (no speed on Y), dedicated Speed / Nitro / Brake / Reverse buttons!
      return {
        forward: !!(this.keys.KeyW || this.keys.ArrowUp || this.touchControls.gas || this.touchControls.boost),
        backward: !!(this.keys.KeyS || this.keys.ArrowDown || this.touchControls.reverse),
        left: !!(this.keys.KeyA || this.keys.ArrowLeft || this.touchControls.x < -0.14),
        right: !!(this.keys.KeyD || this.keys.ArrowRight || this.touchControls.x > 0.14),
        strafeLeft: !!this.keys.KeyQ,
        strafeRight: !!this.keys.KeyE,
        sprint: !!(this.keys.ShiftLeft || this.keys.ShiftRight || this.touchControls.boost),
        jump: !!(this.keys.Space || this.touchControls.brake || this.touchControls.jump)
      };
    }

    const joyMag = Math.hypot(this.touchControls.x, this.touchControls.y);
    return {
      forward: !!(this.keys.KeyW || this.keys.ArrowUp || this.touchControls.y < -0.22),
      backward: !!(this.keys.KeyS || this.keys.ArrowDown || this.touchControls.y > 0.22),
      left: !!(this.keys.KeyA || this.keys.ArrowLeft || this.touchControls.x < -0.22),
      right: !!(this.keys.KeyD || this.keys.ArrowRight || this.touchControls.x > 0.22),
      strafeLeft: !!this.keys.KeyQ,
      strafeRight: !!this.keys.KeyE,
      sprint: !!(this.keys.ShiftLeft || this.keys.ShiftRight || this.touchControls.boost || joyMag > 0.78),
      jump: !!(this.keys.Space || this.touchControls.jump)
    };
  }

  _updatePlayerOnFoot(dt, controls) {
    let moveZ = (controls.forward ? 1 : 0) - (controls.backward ? 1 : 0);
    let moveX = (controls.right ? 1 : 0) - (controls.left ? 1 : 0);

    // Camera forward projected onto XZ plane
    const camFwdX = -Math.sin(this.camYaw);
    const camFwdZ = -Math.cos(this.camYaw);
    const camRightX = Math.cos(this.camYaw);
    const camRightZ = -Math.sin(this.camYaw);

    let dirX = camFwdX * moveZ + camRightX * moveX;
    let dirZ = camFwdZ * moveZ + camRightZ * moveX;
    const len = Math.hypot(dirX, dirZ);

    let horizSpeed = 0;
    if (len > 0.01) {
      dirX /= len;
      dirZ /= len;
      horizSpeed = controls.sprint ? 12.8 : 6.4;

      const targetYaw = Math.atan2(dirX, dirZ);
      let diff = targetYaw - this.playerYaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.playerYaw += diff * Math.min(1, dt * 12);
    }

    const nextX = this.playerPos.x + dirX * horizSpeed * dt;
    const nextZ = this.playerPos.z + dirZ * horizSpeed * dt;
    let resolved = this.world.resolveSteppedCollision(this.playerPos.x, this.playerPos.y + 0.5, this.playerPos.z, nextX, nextZ, 0.65, false);
    if (this.world.resolveTrafficCollision) {
      resolved = this.world.resolveTrafficCollision(resolved.x, resolved.z, 0.65);
    }

    this.playerPos.x = resolved.x;
    this.playerPos.z = resolved.z;

    if (controls.jump && this.isGrounded) {
      this.playerVelY = 8.4;
      this.isGrounded = false;
    }

    this.playerVelY -= 22 * dt;
    this.playerPos.y += this.playerVelY * dt;

    const groundY = Math.max(-0.4, getTerrainHeight(this.playerPos.x, this.playerPos.z));
    if (this.playerPos.y <= groundY) {
      this.playerPos.y = groundY;
      this.playerVelY = 0;
      this.isGrounded = true;
    }

    this.zitu.group.visible = true;
    this.zitu.group.position.copy(this.playerPos);
    this.zitu.group.rotation.set(0, this.playerYaw, 0);
    this.zitu.updateAnimation(dt, horizSpeed, this.isGrounded, null);
  }

  _syncPlayerInVehicle(dt) {
    const v = this.activeVehicle;
    v.mesh.updateMatrixWorld(true);
    const worldSeat = new THREE.Vector3();
    const worldQuat = new THREE.Quaternion();
    if (v.riderAnchor) {
      v.riderAnchor.getWorldPosition(worldSeat);
      v.riderAnchor.getWorldQuaternion(worldQuat);
    } else {
      worldSeat.copy(v.seatOffset).applyQuaternion(v.mesh.quaternion).add(v.mesh.position);
      worldQuat.copy(v.mesh.quaternion);
    }
    this.playerPos.copy(worldSeat);
    this.playerYaw = v.yaw;

    // Show Zitu seated cleanly on open superbikes & inside helicopter cockpits
    this.zitu.group.visible = v.category !== 'car' && v.category !== 'plane';
    if (this.zitu.group.visible) {
      this.zitu.group.position.copy(worldSeat);
      this.zitu.group.quaternion.copy(worldQuat);
      this.zitu.updateAnimation(dt, Math.abs(v.speed), true, v.category);
    }
  }

  _updateCamera(dt) {
    if (this.activeVehicle && Math.abs(this.activeVehicle.speed) > 1.5 && performance.now() - this.lastMouseMove > 1300) {
      const targetCamYaw = this.activeVehicle.yaw + Math.PI;
      let diff = targetCamYaw - this.camYaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.camYaw += diff * Math.min(1, dt * 2.4);
    }

    const isHeavyVeh = this.activeVehicle && ['bus', 'truck', 'semi'].includes(this.activeVehicle.spec?.bodyType);
    const focus = this.activeVehicle
      ? this.activeVehicle.mesh.position.clone().add(new THREE.Vector3(0, isHeavyVeh ? 2.6 : 1.8, 0))
      : this.playerPos.clone().add(new THREE.Vector3(0, 1.85, 0));

    this.camTarget.lerp(focus, Math.min(1, dt * 14));

    const insideMansion = !this.activeVehicle
      && Math.abs(this.playerPos.x - MANSION_POS.x) < 42.4
      && this.playerPos.z < MANSION_POS.z - 15.0
      && this.playerPos.z > MANSION_POS.z - 63.4
      && this.playerPos.y >= MANSION_POS.y - 1;

    const insideMosque = !this.activeVehicle
      && Math.abs(this.playerPos.x - MOSQUE_POS.x) < 21.4
      && this.playerPos.z > MOSQUE_POS.z - 27.4
      && this.playerPos.z < MOSQUE_POS.z + 7.4
      && this.playerPos.y >= MOSQUE_POS.y - 1;

    const insideHall = insideMansion || insideMosque;

    const extraDist = this.activeVehicle
      ? (this.activeVehicle.category === 'plane' ? 10.5
        : this.activeVehicle.category === 'heli' ? 6.5
        : isHeavyVeh ? 6.8 : 2.8)
      : 0;
    const dist = insideHall ? Math.min(this.camDist, 3.6) : (this.camDist + extraDist);

    const horizDist = Math.cos(this.camPitch) * dist;
    let camX = this.camTarget.x + Math.sin(this.camYaw) * horizDist;
    let camZ = this.camTarget.z + Math.cos(this.camYaw) * horizDist;
    let camY = this.camTarget.y + Math.sin(this.camPitch) * dist;

    if (insideMansion) {
      const px = this.playerPos.x - MANSION_POS.x;
      const pz = this.playerPos.z - MANSION_POS.z;
      let minX = -40.8, maxX = 40.8, minZ = -62.0, maxZ = -15.8;
      if (Math.abs(px + 14) > 2.6 && Math.abs(px - 14) > 2.6) {
        if (px < -14) maxX = -14.6;
        else if (px > 14) minX = 14.6;
        else { minX = -13.4; maxX = 13.4; }
      }
      if (Math.abs(pz + 31.2) > 2.6 && Math.abs(pz + 47.2) > 2.6) {
        if (pz <= -47.2) maxZ = -47.8;
        else if (pz >= -31.2) minZ = -30.6;
        else { minZ = -46.6; maxZ = -31.8; }
      }
      camX = Math.max(MANSION_POS.x + minX, Math.min(MANSION_POS.x + maxX, camX));
      camZ = Math.max(MANSION_POS.z + minZ, Math.min(MANSION_POS.z + maxZ, camZ));
      camY = Math.min(MANSION_POS.y + 10.6, camY);
    } else if (insideMosque) {
      camX = Math.max(MOSQUE_POS.x - 20.4, Math.min(MOSQUE_POS.x + 20.4, camX));
      camZ = Math.max(MOSQUE_POS.z - 26.6, Math.min(MOSQUE_POS.z + 6.8, camZ));
      camY = Math.min(MOSQUE_POS.y + 13.0, camY);
    }

    const minGroundY = getTerrainHeight(camX, camZ) + 0.8;
    if (camY < minGroundY) camY = minGroundY;

    this.camera.position.set(camX, camY, camZ);
    this.camera.lookAt(this.camTarget);
  }

  _updatePrompts() {
    const mEnter = document.getElementById('btn-m-enter');
    const mInteract = document.getElementById('btn-m-interact');
    const footRow = document.getElementById('mobile-foot-row');
    const driveRow = document.getElementById('mobile-drive-row');
    const steerLbl = document.getElementById('joy-steer-label');

    if (!this.started || this.ui.isAnyOverlayOpen()) {
      this.ui.setPrompt(null);
      if (mEnter) mEnter.classList.add('hidden');
      if (mInteract) mInteract.classList.add('hidden');
      document.body.classList.remove('driving-mode');
      return;
    }

    if (this.activeVehicle) {
      this.ui.setPrompt(null);
      if (mInteract) mInteract.classList.add('hidden');
      if (footRow) footRow.classList.add('hidden');
      if (driveRow) driveRow.classList.remove('hidden');
      if (steerLbl) steerLbl.classList.remove('hidden');
      document.body.classList.add('driving-mode');
      if (mEnter) {
        mEnter.textContent = '🚪 Exit';
        mEnter.classList.remove('hidden');
      }
      const isAir = this.activeVehicle.category === 'heli' || this.activeVehicle.category === 'plane';
      const pedalMode = isAir ? 'air' : 'ground';
      if (this._lastPedalMode !== pedalMode) {
        this._lastPedalMode = pedalMode;
        const revBtn = document.getElementById('btn-m-rev');
        const brkBtn = document.getElementById('btn-m-brake');
        const ntrBtn = document.getElementById('btn-m-nitro');
        const gasBtn = document.getElementById('btn-m-gas');
        if (isAir) {
          if (revBtn) revBtn.innerHTML = '🛑<span class="pedal-lbl">SLOW</span>';
          if (brkBtn) brkBtn.innerHTML = '▼<span class="pedal-lbl">DOWN</span>';
          if (ntrBtn) ntrBtn.innerHTML = '▲<span class="pedal-lbl">UP</span>';
          if (gasBtn) gasBtn.innerHTML = '✈️<span class="pedal-lbl">SPEED</span>';
        } else {
          if (revBtn) revBtn.innerHTML = '⏪<span class="pedal-lbl">REV</span>';
          if (brkBtn) brkBtn.innerHTML = '🛑<span class="pedal-lbl">BRAKE</span>';
          if (ntrBtn) ntrBtn.innerHTML = '⚡<span class="pedal-lbl">NITRO</span>';
          if (gasBtn) gasBtn.innerHTML = '🚀<span class="pedal-lbl">SPEED</span>';
        }
      }
      return;
    }

    document.body.classList.remove('driving-mode');
    if (footRow) footRow.classList.remove('hidden');
    if (driveRow) driveRow.classList.add('hidden');
    if (steerLbl) steerLbl.classList.add('hidden');

    // Check interactables (Wardrobe / Garage)
    for (const it of this.world.interactables) {
      const d = Math.hypot(this.playerPos.x - it.x, this.playerPos.z - it.z);
      if (d <= it.radius && Math.abs(this.playerPos.y - it.y) < 3) {
        this.ui.setPrompt(it.prompt);
        if (mInteract) {
          mInteract.textContent = `✨ ${it.id === 'garage' ? 'Garage' : 'Wardrobe'}`;
          mInteract.classList.remove('hidden');
        }
        if (mEnter) mEnter.classList.add('hidden');
        return;
      }
    }
    if (mInteract) mInteract.classList.add('hidden');

    // Check nearby vehicle (including NPC street traffic)
    const nearVeh = this.vehicleMgr.findNearestVehicle(this.playerPos, 6.2);
    if (nearVeh) {
      this.ui.setPrompt(`Press [F] to enter ${nearVeh.spec.name}`);
      if (mEnter) {
        mEnter.textContent = `${nearVeh.spec.icon} Enter`;
        mEnter.classList.remove('hidden');
      }
      return;
    }

    if (mEnter) mEnter.classList.add('hidden');
    this.ui.setPrompt(null);
  }

  _animate() {
    requestAnimationFrame(() => this._animate());
    const dt = Math.min(0.05, this.clock.getDelta());
    const elapsed = this.clock.elapsedTime;
    const controls = this._getControls();

    this.world.update(dt, elapsed, this.playerPos, this.vehicleMgr.vehicles);
    if (this.world.mainGate) {
      const isOpenNow = !this.world.mainGate.collider.active;
      if (isOpenNow !== this.world.mainGate._wasOpen) {
        this.world.mainGate._wasOpen = isOpenNow;
        if (this.started) {
          this.ui.showToast(isOpenNow ? '🔓 Estate Main Gate Opened' : '🔒 Estate Main Gate Closed');
        }
      }
    }
    this.vehicleMgr.updateVehicles(dt, this.activeVehicle, controls, this.playerPos);

    if (this.activeVehicle) {
      this._syncPlayerInVehicle(dt);
      const nf = Math.min(1, (this.world._nightFactor || 0) + (this.world._sunsetFactor || 0) * 0.55);
      if (nf > 0.08 && this.activeVehicle.category !== 'heli' && this.activeVehicle.category !== 'plane') {
        this.headlightCone.visible = true;
        this.headlightCone.position.set(this.activeVehicle.mesh.position.x, this.activeVehicle.mesh.position.y + 0.14, this.activeVehicle.mesh.position.z);
        this.headlightCone.rotation.y = this.activeVehicle.yaw;
        this.headlightCone.material.opacity = nf * 0.72;
      } else {
        this.headlightCone.visible = false;
      }
    } else {
      this.headlightCone.visible = false;
      this._updatePlayerOnFoot(dt, controls);
      if (this.started && !this.ui.isAnyOverlayOpen() && this.missions.wastedTimer <= 0) {
        if (this.shootHeld) {
          this.shootAction();
        } else if (this.autoFire) {
          const threat = this.missions.getNearestEnemy(this.playerPos, 36);
          if (threat) {
            if (this._lastAutoEnemy !== threat.enemy) {
              this._lastAutoEnemy = threat.enemy;
              const label = threat.enemy.rivalName || (threat.enemy.isBoss ? 'Gang Boss' : 'Enemy');
              this.ui.showToast(`🎯 Auto-Fire locked onto ${label}!`);
            }
            this.shootAction(threat);
          } else {
            this._lastAutoEnemy = null;
          }
        }
      }
    }

    this.cub.update(dt, this.playerPos, !!this.activeVehicle);
    this.partner.update(dt, {
      playerPos: this.playerPos,
      playerYaw: this.playerYaw,
      activeVehicle: this.activeVehicle,
      world: this.world
    });
    this.missions.update(dt, elapsed, {
      playerPos: this.playerPos,
      activeVehicle: this.activeVehicle,
      cameraPos: this.camera.position
    });
    this._updateCamera(dt);
    this._updatePrompts();
    this.sfx.updateEngine(this.activeVehicle);

    // Animate golden spawn rings
    for (let i = this.spawnEffects.length - 1; i >= 0; i--) {
      const fx = this.spawnEffects[i];
      fx.age += dt;
      const scale = 1 + fx.age * 2.2;
      fx.mesh.scale.set(scale, scale, 1);
      fx.mesh.material.opacity = Math.max(0, 0.9 - fx.age * 1.4);
      if (fx.age > 0.7) {
        this.scene.remove(fx.mesh);
        this.spawnEffects.splice(i, 1);
      }
    }

    if (this.started) {
      this.ui.updateHUD({
        playerPos: this.playerPos,
        playerYaw: this.playerYaw,
        activeVehicle: this.activeVehicle,
        world: this.world,
        vehicles: this.vehicleMgr.vehicles,
        missions: this.missions
      });
    }

    this.renderer.render(this.scene, this.camera);
  }
}

new ZituGame();

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === '127.0.0.1' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
      reg.update().catch(() => {});
    }).catch(() => {});
  });
}
