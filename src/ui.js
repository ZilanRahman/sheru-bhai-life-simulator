import { OUTFIT_SUITS, OUTFIT_GLASSES, OUTFIT_CHAINS } from './character.js';
import { VEHICLE_CATALOG } from './vehicles.js';
import { LOCATIONS, getZoneName, MANSION_POS, MOSQUE_POS, BEACH_X, OCEAN_X } from './world.js';
import { MISSION_LIST } from './missions.js';

export class GameUI {
  constructor(callbacks) {
    this.cb = callbacks;
    this.phoneOpen = false;
    this.modalOpen = false;
    this.helpOpen = false;
    this.gpsTarget = null;
    this._gpsFilter = 'all';
    this._gpsQuery = '';
    this._lastRadarAt = 0;
    this._hudCache = {};

    this.el = {
      splash: document.getElementById('splash-screen'),
      hud: document.getElementById('hud'),
      minimap: document.getElementById('minimap-canvas'),
      zoneLabel: document.getElementById('zone-label'),
      missionHud: document.getElementById('mission-hud'),
      missionHudTitle: document.getElementById('mission-hud-title'),
      missionHudObj: document.getElementById('mission-hud-obj'),
      statusMode: document.getElementById('status-mode'),
      statusCash: document.getElementById('status-cash'),
      hpBarFill: document.getElementById('hp-bar-fill'),
      hpValue: document.getElementById('hp-value'),
      cubState: document.getElementById('cub-state-text'),
      pistolBtn: document.getElementById('btn-pistol-toggle'),
      autoFireBtn: document.getElementById('btn-autofire-toggle'),
      gateBtn: document.getElementById('btn-gate-toggle'),
      gtaBanner: document.getElementById('gta-banner'),
      gtaBannerTitle: document.getElementById('gta-banner-title'),
      gtaBannerSub: document.getElementById('gta-banner-sub'),
      interactPrompt: document.getElementById('interact-prompt'),
      toastContainer: document.getElementById('toast-container'),
      vehicleHud: document.getElementById('vehicle-hud'),
      vehHudName: document.getElementById('veh-hud-name'),
      vehHudSpeed: document.getElementById('veh-hud-speed'),
      vehHudUnit: document.getElementById('veh-hud-unit'),
      vehHudExtra: document.getElementById('veh-hud-extra'),
      vehSpeedMult: document.getElementById('veh-speed-mult'),
      phonePanel: document.getElementById('phone-panel'),
      phoneTime: document.getElementById('phone-time'),
      phoneSpawnList: document.getElementById('phone-spawn-list'),
      phoneMissionList: document.getElementById('phone-mission-list'),
      phoneSuitOpts: document.getElementById('phone-suit-options'),
      phoneGlassesOpts: document.getElementById('phone-glasses-options'),
      phoneChainOpts: document.getElementById('phone-chain-options'),
      phoneGpsList: document.getElementById('phone-gps-list'),
      gpsSearchInput: document.getElementById('gps-search-input'),
      modalOverlay: document.getElementById('modal-overlay'),
      modalKicker: document.getElementById('modal-kicker'),
      modalTitle: document.getElementById('modal-title'),
      modalBody: document.getElementById('modal-body'),
      helpOverlay: document.getElementById('help-overlay'),
      audioBtn: document.getElementById('btn-audio-toggle')
    };

    this.radarCtx = this.el.minimap.getContext('2d');
    this._bindEvents();
    this._renderPhoneContents();
  }

  _bindEvents() {
    document.getElementById('btn-play').addEventListener('click', () => {
      this.el.splash.classList.add('hidden');
      this.el.hud.classList.remove('hidden');
      this.cb.onStartGame();
    });

    document.getElementById('btn-phone-toggle').addEventListener('click', () => this.togglePhone());
    document.getElementById('btn-phone-close').addEventListener('click', () => this.togglePhone(false));
    document.getElementById('btn-wardrobe-quick').addEventListener('click', () => this.openWardrobeModal());
    document.getElementById('btn-cub-toggle').addEventListener('click', () => this.cb.onToggleCub());
    document.getElementById('btn-audio-toggle').addEventListener('click', () => this.cb.onToggleAudio());
    document.getElementById('btn-help-toggle').addEventListener('click', () => this.toggleHelp(true));
    document.getElementById('btn-help-close').addEventListener('click', () => this.toggleHelp(false));
    document.getElementById('btn-modal-close').addEventListener('click', () => this.closeModal());
    document.getElementById('btn-clear-vehicles').addEventListener('click', () => this.cb.onClearVehicles());
    if (this.el.pistolBtn) {
      this.el.pistolBtn.addEventListener('click', () => this.cb.onTogglePistol());
    }
    if (this.el.autoFireBtn) {
      this.el.autoFireBtn.addEventListener('click', () => this.cb.onToggleAutoFire());
    }
    if (this.el.gateBtn) {
      this.el.gateBtn.addEventListener('click', () => this.cb.onToggleGate());
    }

    // Vehicle Speed Multiplier Controls
    document.getElementById('btn-spd-down')?.addEventListener('click', () => this.cb.onAdjustSpeed(-0.2));
    document.getElementById('btn-spd-up')?.addEventListener('click', () => this.cb.onAdjustSpeed(0.2));
    document.querySelectorAll('.spd-mode-btn, .phone-spd-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = parseFloat(btn.dataset.mult || '1.0');
        this.cb.onSetSpeed(m);
      });
    });

    // Phone Tabs
    document.querySelectorAll('.phone-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        document.querySelectorAll('.phone-tab').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.phone-tab-content').forEach((c) => c.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(`tab-${target}`).classList.add('active');
      });
    });

    document.querySelectorAll('.gps-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this._gpsFilter = btn.dataset.gpsFilter || 'all';
        document.querySelectorAll('.gps-filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
        this._renderGpsList();
      });
    });
    this.el.gpsSearchInput?.addEventListener('input', (e) => {
      this._gpsQuery = (e.target.value || '').trim().toLowerCase();
      this._renderGpsList();
    });

    // Update phone clock
    const updateClock = () => {
      const now = new Date();
      this.el.phoneTime.textContent = now.toTimeString().slice(0, 5);
    };
    updateClock();
    setInterval(updateClock, 15000);
  }

  _renderPhoneContents() {
    // Motors tab
    this.el.phoneSpawnList.innerHTML = '';
    for (const v of VEHICLE_CATALOG) {
      const row = document.createElement('div');
      row.className = 'spawn-item';
      row.innerHTML = `
        <div class="spawn-meta">
          <div class="spawn-icon">${v.icon}</div>
          <div>
            <div class="spawn-title">${v.name}</div>
            <div class="spawn-sub">${v.typeLabel}</div>
          </div>
        </div>
        <button class="btn-spawn">SPAWN</button>
      `;
      row.querySelector('.btn-spawn').addEventListener('click', () => {
        this.cb.onSpawnVehicle(v.id);
      });
      this.el.phoneSpawnList.appendChild(row);
    }

    // Style tab
    this.refreshStyleUI({ suit: 'white_gold', glasses: 'aviator_gold', chain: 'double_gold' });

    // Missions tab
    this.refreshMissionsUI(null, new Set());

    // GPS tab
    this._renderGpsList();
  }

  _renderGpsList() {
    this.el.phoneGpsList.innerHTML = '';
    const f = this._gpsFilter || 'all';
    const q = this._gpsQuery || '';
    for (const loc of LOCATIONS) {
      const kind = loc.kind || 'village';
      if (f !== 'all' && kind !== f) continue;
      if (q && !loc.name.toLowerCase().includes(q) && !loc.desc.toLowerCase().includes(q)) continue;
      const row = document.createElement('div');
      row.className = 'gps-item';
      row.innerHTML = `
        <div class="spawn-meta">
          <div class="spawn-icon" style="color:${loc.color}">📍</div>
          <div>
            <div class="spawn-title">${loc.name}</div>
            <div class="spawn-sub">${loc.desc}</div>
          </div>
        </div>
        <div style="display:flex;gap:5px;">
          <button class="btn-spawn btn-track" style="background:rgba(255,255,255,0.12);color:#ffe28a;">PING</button>
          <button class="btn-spawn btn-tp">GO</button>
        </div>
      `;
      row.querySelector('.btn-track').addEventListener('click', () => {
        this.gpsTarget = loc;
        this.showToast(`GPS locked: ${loc.name}`);
      });
      row.querySelector('.btn-tp').addEventListener('click', () => {
        this.gpsTarget = loc;
        this.cb.onTeleport(loc);
        this.togglePhone(false);
      });
      this.el.phoneGpsList.appendChild(row);
    }
  }

  refreshMissionsUI(activeId, completedIds) {
    if (!this.el.phoneMissionList) return;
    this.el.phoneMissionList.innerHTML = '';
    for (const m of MISSION_LIST) {
      const isActive = m.id === activeId;
      const isDone = completedIds && completedIds.has(m.id);
      const row = document.createElement('div');
      row.className = 'gps-item';
      row.innerHTML = `
        <div class="spawn-meta">
          <div class="spawn-icon">${isActive ? '🔥' : isDone ? '✅' : '🎯'}</div>
          <div>
            <div class="spawn-title">${m.title}</div>
            <div class="spawn-sub">${m.subtitle} • +$${m.reward.toLocaleString()}</div>
          </div>
        </div>
        <button class="btn-spawn">${isActive ? 'ACTIVE' : 'START'}</button>
      `;
      row.querySelector('.btn-spawn').addEventListener('click', () => {
        this.cb.onStartMission(m.id);
        this.togglePhone(false);
      });
      this.el.phoneMissionList.appendChild(row);
    }
  }

  refreshSpeedUI(mult) {
    if (this.el.vehSpeedMult) {
      this.el.vehSpeedMult.textContent = `${mult.toFixed(2).replace(/\.00$/, '.0')}x`;
    }
    document.querySelectorAll('.spd-mode-btn, .phone-spd-btn').forEach((btn) => {
      const bm = parseFloat(btn.dataset.mult || '1.0');
      btn.classList.toggle('active', Math.abs(bm - mult) < 0.08);
    });
  }

  setPistolEquipped(equipped) {
    if (this.el.pistolBtn) {
      this.el.pistolBtn.textContent = equipped ? '🔫 Pistol: ON' : '🔫 Pistol';
    }
  }

  setAutoFire(enabled) {
    if (this.el.autoFireBtn) {
      this.el.autoFireBtn.innerHTML = enabled ? '🎯 Auto: ON <kbd>T</kbd>' : '🎯 Auto: OFF <kbd>T</kbd>';
      this.el.autoFireBtn.classList.toggle('active', enabled);
    }
  }

  setGateLocked(locked) {
    if (this.el.gateBtn) {
      this.el.gateBtn.innerHTML = locked ? '🔒 Gate: LOCKED <kbd>L</kbd>' : '🚧 Gate: AUTO <kbd>L</kbd>';
      this.el.gateBtn.classList.toggle('active', locked);
    }
  }

  showBanner(title, sub, isWasted = false) {
    if (!this.el.gtaBanner) return;
    this.el.gtaBannerTitle.textContent = title;
    this.el.gtaBannerSub.textContent = sub;
    this.el.gtaBanner.classList.toggle('wasted', isWasted);
    this.el.gtaBanner.classList.remove('hidden');
    clearTimeout(this._bannerTimer);
    this._bannerTimer = setTimeout(() => {
      this.el.gtaBanner.classList.add('hidden');
    }, 2500);
  }

  refreshStyleUI(outfit) {
    const fillGroup = (container, items, activeId, key) => {
      container.innerHTML = '';
      for (const item of items) {
        const btn = document.createElement('button');
        btn.className = `style-chip ${item.id === activeId ? 'active' : ''}`;
        btn.textContent = item.name;
        btn.addEventListener('click', () => this.cb.onChangeOutfit({ [key]: item.id }));
        container.appendChild(btn);
      }
    };
    fillGroup(this.el.phoneSuitOpts, OUTFIT_SUITS, outfit.suit, 'suit');
    fillGroup(this.el.phoneGlassesOpts, OUTFIT_GLASSES, outfit.glasses, 'glasses');
    fillGroup(this.el.phoneChainOpts, OUTFIT_CHAINS, outfit.chain, 'chain');
  }

  openWardrobeModal() {
    const outfit = this.cb.getOutfit();
    this.el.modalKicker.textContent = 'HILLTOP MANSION';
    this.el.modalTitle.textContent = 'ROYAL WARDROBE';
    this.el.modalBody.innerHTML = '';

    const addSection = (title, items, activeId, key) => {
      const h = document.createElement('div');
      h.className = 'phone-section-title';
      h.textContent = title;
      const grid = document.createElement('div');
      grid.className = 'modal-grid';
      for (const item of items) {
        const btn = document.createElement('button');
        btn.className = `modal-choice ${item.id === activeId ? 'active' : ''}`;
        btn.innerHTML = `<div class="modal-choice-title">${item.name}</div><div class="modal-choice-sub">Tap to equip</div>`;
        btn.addEventListener('click', () => {
          this.cb.onChangeOutfit({ [key]: item.id });
          this.openWardrobeModal();
        });
        grid.appendChild(btn);
      }
      this.el.modalBody.appendChild(h);
      this.el.modalBody.appendChild(grid);
    };

    addSection('TAILORED SUITS', OUTFIT_SUITS, outfit.suit, 'suit');
    addSection('DESIGNER SUNGLASSES', OUTFIT_GLASSES, outfit.glasses, 'glasses');
    addSection('GOLD & PLATINUM CHAINS', OUTFIT_CHAINS, outfit.chain, 'chain');

    this.modalOpen = true;
    this.el.modalOverlay.classList.remove('hidden');
    if (this.cb.onOverlayChanged) this.cb.onOverlayChanged(true);
    if (document.pointerLockElement) document.exitPointerLock();
  }

  openGarageModal() {
    this.el.modalKicker.textContent = 'HILLTOP MANSION';
    this.el.modalTitle.textContent = 'LUXURY GARAGE';
    this.el.modalBody.innerHTML = '';

    const grid = document.createElement('div');
    grid.className = 'modal-grid';
    for (const v of VEHICLE_CATALOG) {
      const btn = document.createElement('button');
      btn.className = 'modal-choice';
      btn.innerHTML = `
        <div class="modal-choice-title">${v.icon} ${v.name}</div>
        <div class="modal-choice-sub">${v.typeLabel} • Spawn outside garage</div>
      `;
      btn.addEventListener('click', () => {
        this.cb.onSpawnVehicle(v.id, true);
        this.closeModal();
      });
      grid.appendChild(btn);
    }
    this.el.modalBody.appendChild(grid);

    this.modalOpen = true;
    this.el.modalOverlay.classList.remove('hidden');
    if (this.cb.onOverlayChanged) this.cb.onOverlayChanged(true);
    if (document.pointerLockElement) document.exitPointerLock();
  }

  closeModal() {
    this.modalOpen = false;
    this.el.modalOverlay.classList.add('hidden');
    if (this.cb.onOverlayChanged) this.cb.onOverlayChanged(false);
  }

  togglePhone(force) {
    this.phoneOpen = typeof force === 'boolean' ? force : !this.phoneOpen;
    this.el.phonePanel.classList.toggle('hidden', !this.phoneOpen);
    if (this.cb.onOverlayChanged) this.cb.onOverlayChanged(this.isAnyOverlayOpen());
    if (this.phoneOpen && document.pointerLockElement) {
      document.exitPointerLock();
    }
  }

  toggleHelp(force) {
    this.helpOpen = typeof force === 'boolean' ? force : !this.helpOpen;
    this.el.helpOverlay.classList.toggle('hidden', !this.helpOpen);
    if (this.cb.onOverlayChanged) this.cb.onOverlayChanged(this.isAnyOverlayOpen());
    if (this.helpOpen && document.pointerLockElement) {
      document.exitPointerLock();
    }
  }

  isAnyOverlayOpen() {
    return this.phoneOpen || this.modalOpen || this.helpOpen || !this.el.splash.classList.contains('hidden');
  }

  setPrompt(text) {
    const val = text || '';
    if (this._hudCache.prompt === val) return;
    this._hudCache.prompt = val;
    if (!val) {
      this.el.interactPrompt.classList.add('hidden');
    } else {
      this.el.interactPrompt.textContent = val;
      this.el.interactPrompt.classList.remove('hidden');
    }
  }

  setCubState(following) {
    this.el.cubState.textContent = following ? 'Following' : 'Home';
  }

  setAudioMuted(muted) {
    this.el.audioBtn.textContent = muted ? '🔇 Muted' : '🔊 Sound';
  }

  showToast(message) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = message;
    this.el.toastContainer.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }

  updateHUD({ playerPos, playerYaw, activeVehicle, world, vehicles, missions }) {
    const c = this._hudCache;
    const zone = getZoneName(playerPos.x, playerPos.z);
    if (c.zone !== zone) {
      c.zone = zone;
      this.el.zoneLabel.textContent = zone;
    }

    if (missions) {
      if (c.cash !== missions.cash) {
        c.cash = missions.cash;
        this.el.statusCash.textContent = `$ ${missions.cash.toLocaleString()}`;
      }
      const hpVal = Math.round(missions.playerHP);
      if (c.hpVal !== hpVal) {
        c.hpVal = hpVal;
        const hpPct = Math.max(0, Math.min(100, (missions.playerHP / missions.maxHP) * 100));
        this.el.hpBarFill.style.width = `${hpPct}%`;
        this.el.hpBarFill.style.background = hpPct > 50
          ? 'linear-gradient(90deg, #22c55e, #4ade80)'
          : hpPct > 25
            ? 'linear-gradient(90deg, #eab308, #facc15)'
            : 'linear-gradient(90deg, #dc2626, #f87171)';
        this.el.hpValue.textContent = hpVal;
      }

      const mState = missions.getMissionHUDState();
      const mKey = mState ? `${mState.title}|${mState.reward}|${mState.objective}` : '';
      if (c.missionKey !== mKey) {
        c.missionKey = mKey;
        if (mState) {
          this.el.missionHud.classList.remove('hidden');
          this.el.missionHudTitle.textContent = `${mState.title} (+$${(mState.reward / 1000).toFixed(0)}K)`;
          this.el.missionHudObj.textContent = mState.objective;
        } else {
          this.el.missionHud.classList.add('hidden');
        }
      }
    }

    if (activeVehicle) {
      const modeText = `DRIVING • ${activeVehicle.spec.name.toUpperCase()}`;
      if (c.modeText !== modeText) {
        c.modeText = modeText;
        this.el.statusMode.textContent = modeText;
        this.el.vehicleHud.classList.remove('hidden');
        this.el.vehHudName.textContent = activeVehicle.spec.name.toUpperCase();
      }
      const kmh = Math.round(Math.abs(activeVehicle.speed) * 4.2);
      if (c.kmh !== kmh) {
        c.kmh = kmh;
        this.el.vehHudSpeed.textContent = kmh;
      }

      let extra = 'SHIFT: Nitro • SPACE: Brake • [ ] Speed • F: Exit';
      if (activeVehicle.category === 'heli') {
        extra = `ALT: ${Math.max(0, Math.round(activeVehicle.mesh.position.y))}m • SPACE Ascend • SHIFT Descend • F Exit`;
      } else if (activeVehicle.category === 'plane') {
        extra = `ALT: ${Math.max(0, Math.round(activeVehicle.mesh.position.y))}m • SPACE Climb • SHIFT Dive • [ ] Speed • F Exit`;
      }
      if (c.vehExtra !== extra) {
        c.vehExtra = extra;
        this.el.vehHudExtra.textContent = extra;
      }
    } else if (c.modeText !== 'ON FOOT • ROYAL SWAG') {
      c.modeText = 'ON FOOT • ROYAL SWAG';
      this.el.statusMode.textContent = c.modeText;
      this.el.vehicleHud.classList.add('hidden');
    }

    const now = performance.now();
    if (now - this._lastRadarAt >= 55) {
      this._lastRadarAt = now;
      this._drawRadar(playerPos, playerYaw, world, vehicles, missions);
    }
  }

  _drawRadar(playerPos, playerYaw, world, vehicles, missions) {
    const ctx = this.radarCtx;
    const size = 190;
    const half = size / 2;
    const zoom = 0.11; // Scaled for the 9km open-world map & 20 big villages

    ctx.clearRect(0, 0, size, size);
    ctx.save();
    ctx.beginPath();
    ctx.arc(half, half, half, 0, Math.PI * 2);
    ctx.clip();

    // Base land
    ctx.fillStyle = '#1f4d3a';
    ctx.fillRect(0, 0, size, size);

    const toRadar = (wx, wz) => ({
      x: half + (wx - playerPos.x) * zoom,
      y: half + (wz - playerPos.z) * zoom
    });

    // Sand & Ocean
    const sandEdge = toRadar(BEACH_X, 0).x;
    ctx.fillStyle = '#b99c5b';
    ctx.fillRect(sandEdge, 0, size - sandEdge + 120, size);

    const oceanEdge = toRadar(OCEAN_X, 0).x;
    ctx.fillStyle = '#0c5b8c';
    ctx.fillRect(oceanEdge, 0, size - oceanEdge + 120, size);

    // Hilltop Mansion & Royal Mosque plateaus
    const mCenter = toRadar(MANSION_POS.x, MANSION_POS.z);
    const mqCenter = toRadar(MOSQUE_POS.x, MOSQUE_POS.z);
    ctx.fillStyle = '#3c7a52';
    ctx.beginPath();
    ctx.arc(mCenter.x, mCenter.y, 50 * zoom, 0, Math.PI * 2);
    ctx.arc(mqCenter.x, mqCenter.y, 46 * zoom, 0, Math.PI * 2);
    ctx.fill();

    // Roads (skip far roads outside ±1200m of player for crisp radar FPS across both cities)
    ctx.fillStyle = '#334155';
    for (const r of world.roadRects) {
      if (Math.abs(r.x - playerPos.x) > 1200 + r.w / 2 || Math.abs(r.z - playerPos.z) > 1200 + r.l / 2) continue;
      const p = toRadar(r.x - r.w / 2, r.z - r.l / 2);
      ctx.fillRect(p.x, p.y, r.w * zoom, r.l * zoom);
    }

    // Mansion ramp line
    const rA = toRadar(-460, -378);
    const rB = toRadar(-320, -320);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 10 * zoom;
    ctx.beginPath();
    ctx.moveTo(rA.x, rA.y);
    ctx.lineTo(rB.x, rB.y);
    ctx.stroke();

    // City & village buildings (distance-culled for 60 FPS across 10 cities & 94 villages)
    ctx.fillStyle = '#64748b';
    for (const b of world.buildingRects) {
      if (Math.abs(b.x - playerPos.x) > 1200 + b.w / 2 || Math.abs(b.z - playerPos.z) > 1200 + b.d / 2) continue;
      const p = toRadar(b.x - b.w / 2, b.z - b.d / 2);
      ctx.fillRect(p.x, p.y, b.w * zoom, b.d * zoom);
    }

    // Traffic Lights on Radar
    const nsColor = world.getSignalState('ns') === 'green' ? '#22c55e' : '#ef4444';
    ctx.fillStyle = nsColor;
    for (const sig of world.trafficSignals) {
      if (Math.abs(sig.x - playerPos.x) > 1200 || Math.abs(sig.z - playerPos.z) > 1200) continue;
      const p = toRadar(sig.x, sig.z);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Landmarks
    for (const loc of LOCATIONS) {
      if (Math.abs(loc.x - playerPos.x) > 1200 || Math.abs(loc.z - playerPos.z) > 1200) continue;
      const p = toRadar(loc.x, loc.z);
      ctx.fillStyle = loc.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // NPC Traffic Cars
    ctx.fillStyle = 'rgba(226, 232, 240, 0.72)';
    for (const tc of world.trafficCars) {
      if (!tc.mesh.visible) continue;
      const p = toRadar(tc.mesh.position.x, tc.mesh.position.z);
      ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
    }

    // Spawned Vehicles
    for (const v of vehicles) {
      if (!v.mesh.visible) continue;
      const p = toRadar(v.mesh.position.x, v.mesh.position.z);
      ctx.fillStyle = v.category === 'plane' ? '#f472b6' : v.category === 'heli' ? '#38bdf8' : v.category === 'bike' ? '#fb923c' : '#fde047';
      ctx.fillRect(p.x - 2.5, p.y - 2.5, 5, 5);
    }

    // Rival Enemies
    if (missions && missions.enemies) {
      for (const e of missions.enemies) {
        const p = toRadar(e.mesh.position.x, e.mesh.position.z);
        if (e.isRivalDuo) {
          ctx.fillStyle = e.rivalId === 'banna' ? '#f43f5e' : '#38bdf8';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 4.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        } else {
          ctx.fillStyle = e.isBoss ? '#facc15' : '#ef4444';
          ctx.beginPath();
          ctx.arc(p.x, p.y, e.isBoss ? 3.8 : 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Mission Waypoint or Manual GPS Target
    const mState = missions ? missions.getMissionHUDState() : null;
    const activeTarget = this.gpsTarget || (mState && mState.target ? mState.target : null);
    if (activeTarget) {
      const gp = toRadar(activeTarget.x, activeTarget.z);
      ctx.strokeStyle = activeTarget.color || '#ffd65a';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(half, half);
      ctx.lineTo(gp.x, gp.y);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(gp.x, gp.y, 6, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Player Arrow at center (rotated by playerYaw; yaw=0 faces +Z which is south/down on North-up radar)
    ctx.save();
    ctx.translate(half, half);
    ctx.rotate(-playerYaw + Math.PI);
    ctx.fillStyle = '#ffe28a';
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.lineTo(6, 6);
    ctx.lineTo(0, 3);
    ctx.lineTo(-6, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }
}
