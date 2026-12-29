import * as THREE from '../vendor/three.module.min.js';
import {
  createMarbleTexture,
  createAsphaltTexture,
  createTerrainDetailTexture,
  createWaterBumpTexture,
  createBuildingFacadeTexture
} from './textures.js';

export const WORLD_MIN_X = -4600;
export const WORLD_MAX_X = 2400;
export const WORLD_MIN_Z = -6800;
export const WORLD_MAX_Z = 8300;
export const WORLD_BOUNDS = 8300;
export const CITY2_Z = 3700;
export const MANSION_POS = { x: -460, z: -425, y: 18 };
export const MOSQUE_POS = { x: -354, z: -430, y: 18 };
export const BEACH_X = 960;
export const OCEAN_X = 1015;

// 10 Full-Scale Metropolis Cities (5 East Coast Oceanfront + 5 West Crystal Lagoon Belt)
export const CITIES = [
  { id: 'zitu_city', name: 'Zitu City (Capital)', shortName: 'Zitu City', prefix: 'ZITU', desc: 'Capital Metropolis • Downtown Plaza, Mansion & Ocean Beach', cx: 0, cz: 0, isCoastal: true, color: '#60a5fa' },
  { id: 'new_zitu_city', name: 'New Zitu City', shortName: 'New Zitu City', prefix: 'NEW CITY', desc: 'South Waterfront Twin Metropolis • Fountain & Skyscrapers', cx: 0, cz: CITY2_Z, isCoastal: true, color: '#38bdf8' },
  { id: 'north_bay_city', name: 'North Bay City', shortName: 'North Bay City', prefix: 'NORTH BAY', desc: 'North Coastal Tech Hub • Harbor & Ocean Boardwalk', cx: 0, cz: -2400, isCoastal: true, color: '#22d3ee' },
  { id: 'royal_port_city', name: 'Royal Port City', shortName: 'Royal Port City', prefix: 'ROYAL PORT', desc: 'Far North Harbor Metropolis • Airport, Colleges & Pier', cx: 0, cz: -4800, isCoastal: true, color: '#34d399' },
  { id: 'golden_horizon_city', name: 'Golden Horizon City', shortName: 'Golden Horizon', prefix: 'HORIZON', desc: 'Far South Tropical City • Golden Towers & Coastal Pier', cx: 0, cz: 6100, isCoastal: true, color: '#fbbf24' },
  { id: 'west_crown_city', name: 'West Crown City', shortName: 'West Crown City', prefix: 'WEST CROWN', desc: 'West Valley Metropolis • Crystal Lagoon Pier & Skyline', cx: -2700, cz: 0, isCoastal: false, color: '#a78bfa' },
  { id: 'sunset_metro_city', name: 'Sunset Metro City', shortName: 'Sunset Metro', prefix: 'SUNSET', desc: 'SW Twin Metropolis • Sunset Lagoon, Airport & Schools', cx: -2700, cz: CITY2_Z, isCoastal: false, color: '#fb7185' },
  { id: 'emerald_valley_city', name: 'Emerald Valley City', shortName: 'Emerald Valley', prefix: 'EMERALD', desc: 'NW Grand University & Medical Metropolis • Crystal Lagoon', cx: -2700, cz: -2400, isCoastal: false, color: '#10b981' },
  { id: 'silver_peak_city', name: 'Silver Peak City', shortName: 'Silver Peak', prefix: 'SILVER PEAK', desc: 'Far NW Highland Metropolis • Alpine Foothills & Lagoon', cx: -2700, cz: -4800, isCoastal: false, color: '#f472b6' },
  { id: 'starlight_bay_city', name: 'Starlight Bay City', shortName: 'Starlight Bay', prefix: 'STARLIGHT', desc: 'Deep SW Horizon Metropolis • Grand Plaza & Lagoon Pier', cx: -2700, cz: 6100, isCoastal: false, color: '#facc15' }
];

const _VILLAGE_NAMES = [
  'Sundarpur', 'Nabinagar', 'Padmapur', 'Rupnagar', 'Kaliganj', 'Shonargram', 'Anandapur', 'Rajbari',
  'Bishnupur', 'Modhupur', 'Krishnapur', 'Lalpur', 'Jamalpur', 'Chandrakona', 'Greenvalley', 'Nilphamari',
  'Madhabpur', 'Barishal Char', 'Chandipur', 'Sagarpara', 'Fulbari', 'Kamlapur', 'Taltoli', 'Bhanga',
  'Meherpur', 'Chuadanga', 'Magura', 'Jhenaidah', 'Narail', 'Satkhira', 'Bagerhat', 'Patuakhali',
  'Barguna', 'Bhola', 'Pirojpur', 'Jhalokathi', 'Gopalganj', 'Madaripur', 'Shariatpur', 'Faridpur',
  'Manikganj', 'Munshiganj', 'Narayanganj', 'Narsingdi', 'Gazipur', 'Tangail', 'Kishoreganj', 'Netrokona',
  'Sherpur', 'Mymensingh', 'Brahmanbaria', 'Comilla', 'Chandpur', 'Lakshmipur', 'Noakhali', 'Feni',
  'Sylhet', 'Sunamganj', 'Habiganj', 'Moulvibazar', 'Bogra', 'Joypurhat', 'Naogaon', 'Natore',
  'Pabna', 'Sirajganj', 'Dinajpur', 'Thakurgaon', 'Panchagarh', 'Kurigram', 'Gaibandha', 'Rangpur',
  'Lalmonirhat', 'Coxs Bazar', 'Teknaf', 'Bandarban', 'Rangamati', 'Khagrachari', 'Kushtia', 'Chapai',
  'Hatia', 'Sandwip', 'Kuakata', 'Bikrampur', 'Sonargaon', 'Mainamati', 'Paharpur', 'Mahasthangar',
  'Kantaji', 'Srimangal', 'Jaflong', 'Bichanakandi', 'Tanguar Haor', 'Meghna Char'
];

const _VILLAGE_PALETTES = [
  { color: '#22c55e', accent: 0x16a34a, wall: 0xfde68a },
  { color: '#4ade80', accent: 0x15803d, wall: 0xfef3c7 },
  { color: '#34d399', accent: 0x059669, wall: 0xfed7aa },
  { color: '#38bdf8', accent: 0x0284c7, wall: 0xe0f2fe },
  { color: '#a78bfa', accent: 0x7c3aed, wall: 0xede9fe },
  { color: '#f59e0b', accent: 0xd97706, wall: 0xfed7aa },
  { color: '#fb923c', accent: 0xea580c, wall: 0xffedd5 },
  { color: '#f472b6', accent: 0xdb2777, wall: 0xfbcfe8 },
  { color: '#2dd4bf', accent: 0x0d9488, wall: 0xccfbf1 },
  { color: '#f87171', accent: 0xdc2626, wall: 0xfee2e2 }
];

const _VILLAGE_DESCS = [
  'Bazar, Masjid, Primary School, Clinic & Pukur',
  'Haat Market, Rice Farms, Masjid & Village Pond',
  'Green Orchard, Crops, School & Community Bazar',
  'Scenic Countryside • Chai Bazar, Farms & Cottages'
];

// Pack ALL empty inter-city greenbelts & corridors with 94 non-overlapping 320x320 villages
const _GAP_Z_ROWS = [-6050, -3460, -1020, 1520, 2050, 2580, 5080, 7550];
const _GAP_X_COLS = [-3850, -3020, -2380, -1650, -1080, -520, 0, 480];
const _CORRIDOR_Z_ROWS = [-5450, -4800, -4150, -2800, -2200, -1600, -420, 240, 840, 3200, 3800, 4400, 5660, 6240, 6820];
const _CORRIDOR_X_COLS = [-3850, -1080];

export const VILLAGES = (() => {
  const list = [];
  let idx = 0;
  const pushVillage = (x, z) => {
    const base = _VILLAGE_NAMES[idx] || `Zitugram ${idx + 1}`;
    const pal = _VILLAGE_PALETTES[idx % _VILLAGE_PALETTES.length];
    const id = `village_${base.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`;
    list.push({
      id,
      name: `${base} Village`,
      desc: _VILLAGE_DESCS[idx % _VILLAGE_DESCS.length],
      x,
      z,
      kind: 'village',
      color: pal.color,
      accent: pal.accent,
      wall: pal.wall
    });
    idx++;
  };
  for (const z of _GAP_Z_ROWS) {
    for (const x of _GAP_X_COLS) pushVillage(x, z);
  }
  for (const z of _CORRIDOR_Z_ROWS) {
    for (const x of _CORRIDOR_X_COLS) pushVillage(x, z);
  }
  return list;
})();

const _CITY_GPS = CITIES.flatMap((c) => {
  const items = [
    {
      id: c.id,
      name: c.name,
      desc: c.desc,
      x: c.cx,
      z: c.cz,
      kind: 'city',
      color: c.color
    }
  ];
  // City 1 (zitu_city) already has the Zitu Royal Grand Mosque right beside Zitu's house; Cities 2..10 each get 1 Grand Jamia Mosque
  if (c.id !== 'zitu_city') {
    items.push({
      id: `${c.id}_mosque`,
      name: `${c.shortName} Grand Jamia Mosque`,
      desc: `Colossal marble & gold masjid in ${c.shortName}`,
      x: c.cx - 240,
      z: c.cz - 332,
      kind: 'city',
      isMosque: true,
      color: '#10b981'
    });
  }
  if (c.id === 'zitu_city' || c.id === 'new_zitu_city' || c.id === 'west_crown_city') {
    const apName = c.id === 'zitu_city' ? 'Zitu International Airport' : `${c.shortName} Airport`;
    items.push({
      id: `${c.id}_airport`,
      name: apName,
      desc: `${c.shortName} tarmac runway & Private Jet`,
      x: c.cx - 450,
      z: c.cz + 260,
      kind: 'city',
      color: '#c084fc'
    });
    items.push({
      id: `${c.id}_beach`,
      name: c.isCoastal ? `${c.shortName} Beach & Pier` : `${c.shortName} Lagoon & Pier`,
      desc: c.isCoastal ? `${c.shortName} tropical boardwalk & ocean` : `${c.shortName} crystal lagoon & wooden pier`,
      x: c.cx + 966,
      z: c.cz,
      kind: 'city',
      color: '#34d399'
    });
  }
  return items;
});

export const LOCATIONS = [
  { id: 'mansion', name: 'Hilltop Mansion (Home)', desc: "Zitu Bhai's marble estate, palace & helipad", x: -460, z: -414, kind: 'hub', isHome: true, color: '#ffd65a' },
  { id: 'mansion_inside', name: 'Mansion Interior Hall', desc: 'Inside Zitu’s furnished marble palace', x: -460, z: -443, kind: 'hub', color: '#fbbf24' },
  { id: 'garage', name: 'Mansion Garage', desc: 'Luxury vehicle bay & customization', x: -514, z: -419, kind: 'hub', color: '#ff9f43' },
  { id: 'wardrobe', name: 'Royal Wardrobe', desc: 'Switch tailored suits, shades & gold', x: -432, z: -422, kind: 'hub', color: '#f472b6' },
  { id: 'mosque', name: 'Zitu Royal Grand Mosque', desc: 'Premium marble masjid beside Hilltop Mansion', x: -354, z: -392, kind: 'hub', isMosque: true, color: '#10b981' },
  { id: 'rivals', name: 'Banna & Sumon Turf', desc: "Best-friend rival bosses (Zitu's Enemies!)", x: 46, z: -22, kind: 'hub', color: '#f43f5e' },
  { id: 'school', name: 'Zitu Royal School', desc: 'Clocktower campus & basketball court', x: 80, z: -375, kind: 'hub', color: '#fb923c' },
  { id: 'college', name: 'Zitu City College', desc: 'Grand domed university & quad', x: -80, z: -512, kind: 'hub', color: '#38bdf8' },
  { id: 'hospital', name: 'Zitu General Hospital', desc: 'Medical center, ER bay & helipad', x: 240, z: -512, kind: 'hub', color: '#ef4444' },
  { id: 'police', name: 'Zitu Police HQ', desc: 'Central city precinct & patrol', x: 400, z: -512, kind: 'hub', color: '#818cf8' },
  { id: 'suburb', name: 'Zitu Suburb (20 Houses)', desc: 'West residential homes & South villas', x: -388, z: -155, kind: 'hub', color: '#a3e635' },
  ..._CITY_GPS,
  ...VILLAGES
];

const MANSION_CENTER = { x: MANSION_POS.x, z: MANSION_POS.z };
const MANSION_HEIGHT = MANSION_POS.y;

// Ramps connect Mansion courtyard (-460, -378) & Mosque terrace (-354, -384) down to West Highlands Ave (-320, -320, y=0)
const RAMP_A = { x: -460, z: -378 };
const RAMP_B = { x: -320, z: -320 };
const MOSQUE_RAMP_A = { x: MOSQUE_POS.x, z: -384 };

function blendSegmentHeight(x, z, a, b, halfFlat, halfTotal, startH, endH) {
  const abx = b.x - a.x;
  const abz = b.z - a.z;
  const abLenSq = abx * abx + abz * abz;
  const tProj = ((x - a.x) * abx + (z - a.z) * abz) / abLenSq;
  if (tProj < -0.05 || tProj > 1.05) return 0;
  const tClamped = Math.max(0, Math.min(1, tProj));
  const px = a.x + abx * tClamped;
  const pz = a.z + abz * tClamped;
  const perpDist = Math.hypot(x - px, z - pz);
  if (perpDist >= halfTotal) return 0;
  const rampTarget = startH + (endH - startH) * smoothstep(0.05, 0.95, tClamped);
  const blend = 1 - smoothstep(halfFlat, halfTotal, perpDist);
  return { rampTarget, blend };
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

const _CITY_ROW_ZS = [-4800, -2400, 0, CITY2_Z, 6100];

/**
 * Exact continuous terrain elevation at (x, z) across the 10-City, 94-Village Mega World.
 */
export function getTerrainHeight(x, z) {
  // Rectangular Fortified Royal Estate Plateau (X: -565..-405, Z: -529..-373) + adjacent Royal Mosque plateau
  const edX = Math.max(0, Math.abs(x + 485) - 80);
  const edZ = Math.max(0, Math.abs(z + 451) - 78);
  const distEstate = Math.hypot(edX, edZ);
  let hillH = distEstate < 44 ? MANSION_HEIGHT * (1 - smoothstep(0, 44, distEstate)) : 0;

  const distMosque = Math.hypot(x - MOSQUE_POS.x, z - MOSQUE_POS.z);
  if (distMosque < 86) {
    hillH = Math.max(hillH, MANSION_HEIGHT * (1 - smoothstep(46, 86, distMosque)));
  }

  const ridge = blendSegmentHeight(x, z, { x: MANSION_CENTER.x + 35, z: -428 }, { x: MOSQUE_POS.x, z: -428 }, 12, 26, MANSION_HEIGHT, MANSION_HEIGHT);
  if (ridge) {
    hillH = hillH * (1 - ridge.blend) + Math.max(hillH, ridge.rampTarget) * ridge.blend;
  }

  // Smooth driveway ramps down to West Highlands Ave
  const rMain = blendSegmentHeight(x, z, RAMP_A, RAMP_B, 8, 16, MANSION_HEIGHT, 0);
  if (rMain) {
    hillH = hillH * (1 - rMain.blend) + Math.max(hillH, rMain.rampTarget) * rMain.blend;
  }
  const rMosque = blendSegmentHeight(x, z, MOSQUE_RAMP_A, RAMP_B, 8, 15, MANSION_HEIGHT, 0);
  if (rMosque) {
    hillH = hillH * (1 - rMosque.blend) + Math.max(hillH, rMosque.rampTarget) * rMosque.blend;
  }

  // Scenic rolling green mountain rim beyond the 10 cities & 94 villages
  if (x < -4350 || z < -6500 || z > 7900) {
    const edgeFactor = Math.max(
      x < -4350 ? smoothstep(-4350, -4900, x) : 0,
      z < -6500 ? smoothstep(-6500, -7100, z) : 0,
      z > 7900 ? smoothstep(7900, 8500, z) : 0
    );
    const wave = (Math.sin(x * 0.008) * Math.cos(z * 0.008) + 1) * 0.5;
    hillH = Math.max(hillH, edgeFactor * (14 + wave * 32));
  }

  // East Coast Golden Beach slope into the Ocean
  if (x > BEACH_X) {
    const beachSlope = -3.2 * smoothstep(BEACH_X, BEACH_X + 68, x);
    return hillH + beachSlope;
  }

  // West Valley Cities Crystal Lagoon basin (x: -1740 .. -1495 inside West City Z-bands)
  if (x > -1740 && x < -1495) {
    for (const rcz of _CITY_ROW_ZS) {
      const dz = Math.abs(z - rcz);
      if (dz < 835) {
        const zFade = 1 - smoothstep(760, 835, dz);
        const wIn = smoothstep(-1740, -1680, x);
        const eOut = 1 - smoothstep(-1555, -1495, x);
        return hillH - 2.9 * wIn * eOut * zFade;
      }
    }
  }

  return hillH;
}

export function getZoneName(x, z) {
  const mlx = x - MANSION_CENTER.x;
  const mlz = z - MANSION_CENTER.z;
  if (Math.abs(mlx) < 42.4 && mlz < -15.0 && mlz > -63.4) {
    if (mlz <= -47.2) {
      if (mlx <= -14.0) return 'MANSION MASTER SUITE';
      if (mlx >= 14.0) return 'MANSION GYM & TROPHY';
      return 'MANSION INDOOR SPA';
    }
    if (mlz <= -31.2) {
      if (mlx <= -14.0) return 'MANSION WAR ROOM';
      if (mlx >= 14.0) return 'MANSION GOLD VAULT';
      return 'MANSION THRONE HALL';
    }
    if (mlx <= -14.0) return 'MANSION VIP CINEMA';
    if (mlx >= 14.0) return 'MANSION BANQUET HALL';
    return 'MANSION GRAND LOBBY';
  }
  if (Math.abs(x - MOSQUE_POS.x) < 22 && z > MOSQUE_POS.z - 28 && z < MOSQUE_POS.z + 8) {
    return 'ZITU ROYAL MOSQUE HALL';
  }
  if (Math.hypot(x - MOSQUE_POS.x, z - MOSQUE_POS.z) < 50) return 'ZITU ROYAL GRAND MOSQUE';
  if (mlx >= -104 && mlx <= 53 && mlz >= -103 && mlz <= 51) return 'ZITU ROYAL ESTATE';

  // Uniform district check across ALL 10 Full Cities
  for (const c of CITIES) {
    const rx = x - c.cx;
    const rz = z - c.cz;
    if (rx >= -600 && rx <= 1120 && rz >= -680 && rz <= 1060) {
      const pfx = c.prefix;
      if (c.id !== 'zitu_city' && rx > -312 && rx < -168 && rz > -472 && rz < -328) return `${pfx} GRAND JAMIA MOSQUE`;
      if (rx > 195 && rx < 285 && rz < -495 && rz > -615) return `${pfx} GENERAL HOSPITAL`;
      if (rx > -130 && rx < -30 && rz < -495 && rz > -615) return `${pfx} CITY COLLEGE`;
      if (rx > 10 && rx < 150 && rz > -470 && rz < -330) return `${pfx} ROYAL SCHOOL`;
      if (rx > 350 && rx < 450 && rz < -495 && rz > -615) return `${pfx} POLICE HQ`;
      if (rx > -440 && rx < -335 && rz > -275 && rz < 15) return `${pfx} RESIDENTIAL SUBURB`;
      if (rz > 975 && rz < 1045 && rx > -300 && rx < 445) return `${pfx} MARINA VILLAS`;
      if (rx > BEACH_X) return c.isCoastal ? `${pfx} BEACH` : `${pfx} LAGOON`;
      if (rx > 910 && rx <= BEACH_X) return `${pfx} COASTAL BLVD`;
      if (rx < -360 && rz > 100 && rz < 440) return `${pfx} AIRPORT`;
      if (rx > -580 && rx < 910 && rz > -650 && rz < 970) return `${c.shortName.toUpperCase()}`;
    }
  }

  for (const v of VILLAGES) {
    if (Math.abs(x - v.x) < 185 && Math.abs(z - v.z) < 185 && Math.hypot(x - v.x, z - v.z) < 185) {
      return v.name.toUpperCase();
    }
  }
  if (x > BEACH_X) return 'GOLDEN OCEAN BEACH';
  if (x > 910 && x <= BEACH_X) return 'COASTAL EXPRESSWAY';
  if (x < -4300 || z < -6450 || z > 7850) return 'OUTER HIGHLANDS';
  return 'ZITU COUNTRYSIDE';
}

export class OpenWorld {
  constructor(scene, options = {}) {
    this.scene = scene;
    this.lowPower = !!options.lowPower;
    this.colliders = [];
    this._colliderGrid = new Map();
    this._colliderTag = 0;
    this._roadGrid = new Map();
    this.interactables = [];
    this.trafficCars = [];
    this.trafficSignals = []; // { x, z }
    this.signalCycleTime = 0;
    this._lastNsState = '';
    this._lastEwState = '';
    this._lastSunX = Infinity;
    this._lastSunZ = Infinity;
    this.clouds = [];
    this.waterMesh = null;
    this.waterBump = null;
    this.poolMesh = null;
    this.mainGate = null;
    this.roadRects = [];
    this.buildingRects = [];
    this.villageGroups = [];
    this.villageNpcGroups = [];
    this.cityGroups = CITIES.map((city) => {
      const group = new THREE.Group();
      this.scene.add(group);
      return { city, group, cx: city.cx, cz: city.cz };
    });
    this.cityCrowds = [];
    this._signTexCache = new Map();
    this._treeGrid = new Map();
    this._treeClearZones = [];
    this._treeExcludeRects = [];
    this._nightWindowMats = [];
    this._mosqueLanternMat = null;
    this.timeMode = 'day'; // 'day' | 'sunset' | 'night' | 'auto'
    this._cyclePhase = 0.25; // 0=midnight, 0.25=noon, 0.52=sunset
    this._lastSkyStopKey = '';

    this._shared = {
      palmTrunkMat: new THREE.MeshStandardMaterial({ color: 0x7c4d2b, roughness: 0.9 }),
      palmLeafMat: new THREE.MeshStandardMaterial({ color: 0x1f8a3e, roughness: 0.65, side: THREE.DoubleSide }),
      lampPoleMat: new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.82, roughness: 0.28 }),
      lampGoldMat: new THREE.MeshStandardMaterial({ color: 0xe6b83a, metalness: 0.88, roughness: 0.2 }),
      lampBulbMat: new THREE.MeshBasicMaterial({ color: 0xfff8cc }),
      lampGlowMat: null,
      lampPoleGeo: new THREE.CylinderGeometry(0.11, 0.16, 6.6, 8),
      lampArmGeo: new THREE.BoxGeometry(1.75, 0.14, 0.14),
      lampHeadGeo: new THREE.BoxGeometry(0.62, 0.2, 0.4),
      trafficBodyMats: new Map(),
      trafficWheelGeos: new Map(),
      trafficGlassMat: new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.1, metalness: 0.85 }),
      trafficTrimMat: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 }),
      trafficGoldMat: new THREE.MeshStandardMaterial({ color: 0xe6b83a, metalness: 0.85, roughness: 0.2 }),
      trafficWheelMat: new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.78 }),
      trafficRimMat: new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.82, roughness: 0.24 }),
      trafficHlMat: new THREE.MeshBasicMaterial({ color: 0xfffbeb }),
      trafficTlMat: new THREE.MeshBasicMaterial({ color: 0xff2244 })
    };

    this.marbleTex = createMarbleTexture(6, 6);
    this.marbleFineTex = createMarbleTexture(2, 2);
    this.asphaltTex = createAsphaltTexture(2, 24);

    this._buildSkyAndLighting();
    this._buildTerrain();
    this._buildOceanAndBeach();
    this._buildRoads();
    this._buildTrafficLights();
    this._buildMansion();
    this._buildPremiumMosque();
    this._buildAirport();
    this._buildCity();
    this._buildCityMosques();
    this._buildCivicCampuses();
    this._buildHouses();
    this._buildStreetLights();
    this._buildCityCrowds();
    this._buildVillages();
    this._buildVillageNpcs();
    this._buildWorldForests();
    this._buildBillboards();
    this._buildTraffic();
    this.setTimeMode('day');
  }

  _buildSkyAndLighting() {
    const skyGeo = new THREE.SphereGeometry(1850, 28, 18);
    const skyCanvas = document.createElement('canvas');
    skyCanvas.width = 32;
    skyCanvas.height = 256;
    this._skyCanvas = skyCanvas;
    this._skyCtx = skyCanvas.getContext('2d');
    const skyTex = new THREE.CanvasTexture(skyCanvas);
    skyTex.colorSpace = THREE.SRGBColorSpace;
    this._skyTex = skyTex;
    const skyMat = new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, depthWrite: false });
    this.skyMesh = new THREE.Mesh(skyGeo, skyMat);
    this.scene.add(this.skyMesh);

    // Night & Sunset Starfield Dome
    const starCount = 460;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const u = ((i * 97) % 1000) / 1000;
      const v = ((i * 313) % 1000) / 1000;
      const theta = u * Math.PI * 2;
      const phi = Math.acos(0.14 + v * 0.85);
      const r = 1650;
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.cos(phi);
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    this._starMat = new THREE.PointsMaterial({ color: 0xfff8e7, size: 7.5, transparent: true, opacity: 0, fog: false });
    this.starField = new THREE.Points(starGeo, this._starMat);
    this.scene.add(this.starField);

    // Glowing Night Crescent/Full Moon
    this._moonMat = new THREE.MeshBasicMaterial({ color: 0xfff3c4, transparent: true, opacity: 0, fog: false });
    this.moonMesh = new THREE.Mesh(new THREE.SphereGeometry(26, 18, 18), this._moonMat);
    this.moonMesh.position.set(-720, 620, -640);
    this.scene.add(this.moonMesh);

    this.scene.fog = new THREE.FogExp2(0xaad9fa, 0.00028);

    const hemi = new THREE.HemisphereLight(0xdbf0ff, 0x9c8253, 0.65);
    this.hemiLight = hemi;
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xffe9ba, 2.15);
    sun.position.set(145, 185, -115);
    sun.castShadow = true;
    const smSize = this.lowPower ? 1024 : 1536;
    sun.shadow.mapSize.set(smSize, smSize);
    sun.shadow.camera.near = 20;
    sun.shadow.camera.far = 360;
    const d = this.lowPower ? 90 : 125;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.03;
    this.scene.add(sun);
    this.scene.add(sun.target);
    this.sunLight = sun;

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.52);
    rimLight.position.set(-240, 120, 240);
    this.rimLight = rimLight;
    this.scene.add(rimLight);

    this._sunDiscMat = new THREE.MeshBasicMaterial({ color: 0xfff8d6, transparent: true, opacity: 1, fog: false });
    const sunDisc = new THREE.Mesh(new THREE.SphereGeometry(28, 20, 20), this._sunDiscMat);
    sunDisc.position.set(780, 620, -640);
    this.sunDisc = sunDisc;
    this.scene.add(sunDisc);

    // Streetlight Soft Warm Ground Pool Texture & Material (bright at night & sunset)
    const glowCanvas = document.createElement('canvas');
    glowCanvas.width = 64;
    glowCanvas.height = 64;
    const gctx = glowCanvas.getContext('2d');
    const gg = gctx.createRadialGradient(32, 32, 2, 32, 32, 31);
    gg.addColorStop(0, 'rgba(255, 224, 130, 1)');
    gg.addColorStop(0.45, 'rgba(251, 191, 36, 0.42)');
    gg.addColorStop(1, 'rgba(251, 191, 36, 0)');
    gctx.fillStyle = gg;
    gctx.fillRect(0, 0, 64, 64);
    const glowTex = new THREE.CanvasTexture(glowCanvas);
    glowTex.colorSpace = THREE.SRGBColorSpace;
    this._shared.lampGlowMat = new THREE.MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.95,
      metalness: 0,
      transparent: true,
      opacity: 0.84
    });
    this._cloudMat = cloudMat;
    for (let i = 0; i < 68; i++) {
      const cg = new THREE.Group();
      for (let p = 0; p < 5; p++) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(12 + (p % 3) * 5, 8, 6), cloudMat);
        puff.scale.set(1.6, 0.65, 1.1);
        puff.position.set((p - 2) * 11, (p % 2) * 2.5, ((p * 3) % 5 - 2) * 3);
        cg.add(puff);
      }
      cg.position.set(-4400 + (i % 8) * 920, 128 + (i % 4) * 22, -6200 + Math.floor(i / 8) * 1780);
      this.scene.add(cg);
      this.clouds.push({ mesh: cg, speed: 2.2 + (i % 3) * 0.8 });
    }
  }

  setTimeMode(mode) {
    this.timeMode = ['day', 'sunset', 'night', 'auto'].includes(mode) ? mode : 'day';
    if (mode === 'day') this._cyclePhase = 0.25;
    else if (mode === 'sunset') this._cyclePhase = 0.52;
    else if (mode === 'night') this._cyclePhase = 0.88;
    this._applyAtmosphere(this.timeMode === 'auto' ? this._cyclePhase : (mode === 'sunset' ? 0.52 : mode === 'night' ? 0.88 : 0.25), true);
  }

  _applyAtmosphere(phase, forceRedraw = false) {
    // 0.0..0.15 night, 0.15..0.45 day, 0.45..0.62 sunset, 0.62..1.0 night
    let nightFactor = 0;
    let sunsetFactor = 0;
    if (phase < 0.15) nightFactor = 1;
    else if (phase < 0.25) nightFactor = 1 - (phase - 0.15) / 0.10;
    else if (phase <= 0.44) nightFactor = 0;
    else if (phase <= 0.56) sunsetFactor = Math.sin(((phase - 0.44) / 0.12) * Math.PI);
    else if (phase <= 0.64) {
      sunsetFactor = 1 - (phase - 0.56) / 0.08;
      nightFactor = (phase - 0.56) / 0.08;
    } else nightFactor = 1;
    const dayFactor = Math.max(0, 1 - nightFactor - sunsetFactor * 0.7);
    this._nightFactor = nightFactor;
    this._sunsetFactor = sunsetFactor;

    const lerpColor = (aHex, bHex, cHex) => {
      const ca = new THREE.Color(aHex);
      const cb = new THREE.Color(bHex);
      const cc = new THREE.Color(cHex);
      const out = new THREE.Color(
        ca.r * dayFactor + cb.r * sunsetFactor + cc.r * nightFactor,
        ca.g * dayFactor + cb.g * sunsetFactor + cc.g * nightFactor,
        ca.b * dayFactor + cb.b * sunsetFactor + cc.b * nightFactor
      );
      return out;
    };

    const stopKey = `${Math.round(dayFactor * 15)}_${Math.round(sunsetFactor * 15)}_${Math.round(nightFactor * 15)}`;
    if ((forceRedraw || stopKey !== this._lastSkyStopKey) && this._skyCtx) {
      this._lastSkyStopKey = stopKey;
      const topCol = lerpColor('#134e9e', '#3b245e', '#030714');
      const midCol = lerpColor('#3b92e8', '#c2410c', '#0b1736');
      const lowCol = lerpColor('#9ed6ff', '#f59e0b', '#172554');
      const horCol = lerpColor('#ffe3ad', '#fde047', '#1e293b');
      const grad = this._skyCtx.createLinearGradient(0, 0, 0, 256);
      grad.addColorStop(0.0, `#${topCol.getHexString()}`);
      grad.addColorStop(0.36, `#${midCol.getHexString()}`);
      grad.addColorStop(0.76, `#${lowCol.getHexString()}`);
      grad.addColorStop(1.0, `#${horCol.getHexString()}`);
      this._skyCtx.fillStyle = grad;
      this._skyCtx.fillRect(0, 0, 32, 256);
      this._skyTex.needsUpdate = true;
    }

    if (this.scene.fog) {
      const fogCol = lerpColor('#aad9fa', '#e5925d', '#0b132b');
      this.scene.fog.color.copy(fogCol);
      this.scene.fog.density = 0.00028 + nightFactor * 0.0001 + sunsetFactor * 0.00005;
    }

    if (this.sunLight && this.hemiLight) {
      this.sunLight.intensity = 2.15 * dayFactor + 1.45 * sunsetFactor + 0.62 * nightFactor;
      this.sunLight.color.copy(lerpColor('#ffe9ba', '#ff9e4a', '#a5c4ff'));
      this.hemiLight.intensity = 0.65 * dayFactor + 0.55 * sunsetFactor + 0.45 * nightFactor;
      this.hemiLight.color.copy(lerpColor('#dbf0ff', '#fdba74', '#475569'));
      this.hemiLight.groundColor.copy(lerpColor('#9c8253', '#6d4c3d', '#1e293b'));
      if (this.rimLight) {
        this.rimLight.intensity = 0.52 * dayFactor + 0.45 * sunsetFactor + 0.35 * nightFactor;
      }
      this.scene.environmentIntensity = 0.85 * dayFactor + 0.62 * sunsetFactor + 0.32 * nightFactor;
    }

    if (this._starMat) this._starMat.opacity = Math.min(0.95, nightFactor * 0.95 + sunsetFactor * 0.32);
    if (this._moonMat) this._moonMat.opacity = Math.min(1, nightFactor * 1.0 + sunsetFactor * 0.25);
    if (this._sunDiscMat) this._sunDiscMat.opacity = Math.max(0, 1 - nightFactor * 1.25);
    if (this._cloudMat) {
      this._cloudMat.color.copy(lerpColor('#ffffff', '#fcd34d', '#334155'));
      this._cloudMat.opacity = 0.84 - nightFactor * 0.38;
    }

    const lampGlowLevel = Math.min(1, nightFactor * 1.0 + sunsetFactor * 0.55);
    if (this._shared.lampGlowMat) {
      this._shared.lampGlowMat.opacity = lampGlowLevel * 0.72;
    }
    if (this._shared.lampBulbMat) {
      const brightBulb = new THREE.Color('#fffbeb').lerp(new THREE.Color('#fde047'), lampGlowLevel);
      this._shared.lampBulbMat.color.copy(brightBulb);
    }
    if (this._mosqueLanternMat) {
      this._mosqueLanternMat.emissiveIntensity = 0.45 + lampGlowLevel * 1.55;
    }
    for (const fm of this._nightWindowMats) {
      fm.emissiveIntensity = 0.06 + lampGlowLevel * 0.92;
    }
  }

  _buildTerrain() {
    const width = 7600;
    const depth = 16800;
    const offsetX = -1700;
    const offsetZ = 800;
    const geo = new THREE.PlaneGeometry(width, depth, 190, 320);
    geo.rotateX(-Math.PI / 2);
    geo.translate(offsetX, 0, offsetZ);

    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y = getTerrainHeight(x, z);
      pos.setY(i, y);

      let r = 0.23, g = 0.52, b = 0.22;
      if (x > BEACH_X) {
        const wet = smoothstep(BEACH_X + 35, BEACH_X + 62, x);
        r = 0.92 - 0.14 * wet;
        g = 0.82 - 0.13 * wet;
        b = 0.56 - 0.1 * wet;
      } else if (x > -1765 && x < -1490 && y < -0.04) {
        r = 0.90;
        g = 0.81;
        b = 0.55;
      } else if (y > MANSION_HEIGHT - 1.2 && Math.hypot(x - (-485), z - (-451)) < 98) {
        r = 0.28; g = 0.58; b = 0.27;
      } else if (y > 0.8 && y < MANSION_HEIGHT - 0.5) {
        const slopeMix = smoothstep(0.8, MANSION_HEIGHT, y);
        const cliff = Math.sin(x * 0.15 + z * 0.12) * 0.06;
        r = 0.34 + 0.16 * slopeMix + cliff;
        g = 0.48 - 0.08 * slopeMix + cliff;
        b = 0.24 + 0.05 * slopeMix;
      }
      colors[i * 3] = r;
      colors[i * 3 + 1] = g;
      colors[i * 3 + 2] = b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const detailTex = createTerrainDetailTexture(160, 320);
    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: detailTex,
      roughness: 0.92,
      metalness: 0.02
    });
    const terrain = new THREE.Mesh(geo, mat);
    terrain.receiveShadow = true;
    this.scene.add(terrain);

    // High-resolution Hilltop Mansion & Mosque plateau overlay so driveway ramps stay razor-sharp across the 16.8km map
    const hillGeo = new THREE.PlaneGeometry(420, 420, 56, 56);
    hillGeo.rotateX(-Math.PI / 2);
    hillGeo.translate(-445, 0, -430);
    const hPos = hillGeo.attributes.position;
    const hCols = new Float32Array(hPos.count * 3);
    for (let i = 0; i < hPos.count; i++) {
      const hx = hPos.getX(i);
      const hz = hPos.getZ(i);
      const hy = getTerrainHeight(hx, hz);
      hPos.setY(i, hy > 0.06 ? hy + 0.03 : -0.15);
      let r = 0.23, g = 0.52, b = 0.22;
      if (hy > MANSION_HEIGHT - 1.2 && Math.hypot(hx + 485, hz + 451) < 98) {
        r = 0.28; g = 0.58; b = 0.27;
      } else if (hy > 0.8 && hy < MANSION_HEIGHT - 0.5) {
        const slopeMix = smoothstep(0.8, MANSION_HEIGHT, hy);
        const cliff = Math.sin(hx * 0.15 + hz * 0.12) * 0.06;
        r = 0.34 + 0.16 * slopeMix + cliff;
        g = 0.48 - 0.08 * slopeMix + cliff;
        b = 0.24 + 0.05 * slopeMix;
      }
      hCols[i * 3] = r;
      hCols[i * 3 + 1] = g;
      hCols[i * 3 + 2] = b;
    }
    hillGeo.setAttribute('color', new THREE.BufferAttribute(hCols, 3));
    hillGeo.computeVertexNormals();
    const hillMesh = new THREE.Mesh(hillGeo, mat);
    hillMesh.receiveShadow = true;
    this.scene.add(hillMesh);
  }

  _buildOceanAndBeach() {
    this.waterBump = createWaterBumpTexture(80, 360);
    const oceanGeo = new THREE.PlaneGeometry(3500, 17600, 32, 120);
    oceanGeo.rotateX(-Math.PI / 2);
    const oceanMat = new THREE.MeshStandardMaterial({
      color: 0x0688c4,
      roughness: 0.12,
      metalness: 0.45,
      bumpMap: this.waterBump,
      bumpScale: 0.28,
      transparent: true,
      opacity: 0.86
    });
    this.waterMesh = new THREE.Mesh(oceanGeo, oceanMat);
    this.waterMesh.position.set(OCEAN_X + 1740, -0.45, 800);
    this.waterMesh.receiveShadow = true;
    this.scene.add(this.waterMesh);

    const foam = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 17600),
      new THREE.MeshBasicMaterial({ color: 0xe0f7ff, transparent: true, opacity: 0.45 })
    );
    foam.rotation.x = -Math.PI / 2;
    foam.position.set(OCEAN_X - 4, -0.32, 800);
    this.scene.add(foam);

    const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c4f27, roughness: 0.85 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 });
    const umbrellaColors = [0xff5e5b, 0xffd166, 0x06d6a0, 0x38bdf8];
    const lagoonGeo = new THREE.PlaneGeometry(245, 1660);
    lagoonGeo.rotateX(-Math.PI / 2);
    const sandStripGeo = new THREE.PlaneGeometry(58, 1680);
    sandStripGeo.rotateX(-Math.PI / 2);
    const sandMat = new THREE.MeshStandardMaterial({ color: 0xe6cf8b, roughness: 0.9 });

    // Wooden Piers, Beach Umbrellas, Lifeguard Towers & Waterfront Palms across ALL 10 Cities
    for (const cg of this.cityGroups) {
      const { city, group: targetGrp, cx, cz } = cg;
      const localBeachX = cx + BEACH_X;

      if (!city.isCoastal) {
        const sandStrip = new THREE.Mesh(sandStripGeo, sandMat);
        sandStrip.position.set(localBeachX + 12, 0.02, cz + 120);
        sandStrip.receiveShadow = true;
        const lagoon = new THREE.Mesh(lagoonGeo, oceanMat);
        lagoon.position.set(cx + OCEAN_X + 70, -0.38, cz + 120);
        lagoon.receiveShadow = true;
        targetGrp.add(sandStrip, lagoon);
      }

      const pierGroup = new THREE.Group();
      const deck = new THREE.Mesh(new THREE.BoxGeometry(110, 0.5, 8.5), woodMat);
      deck.position.set(localBeachX + 60, 0.65, cz);
      deck.castShadow = !this.lowPower && city.id === 'zitu_city';
      deck.receiveShadow = true;
      pierGroup.add(deck);

      for (let px = localBeachX + 10; px <= localBeachX + 112; px += 12) {
        for (const pz of [-3.6, 3.6]) {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 4.2, 8), woodMat);
          post.position.set(px, -0.8, cz + pz);
          pierGroup.add(post);
        }
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.26, 6, 6), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
        lamp.position.set(px, 1.5, cz - 3.6);
        pierGroup.add(lamp);
      }
      targetGrp.add(pierGroup);

      for (let i = 0; i < 24; i++) {
        const bz = cz - 640 + i * 62;
        if (Math.abs(bz - cz) < 18) continue;
        const bx = localBeachX + 14 + (i % 3) * 6;
        const by = getTerrainHeight(bx, bz);
        this._addBeachSpot(bx, by, bz, umbrellaColors[i % umbrellaColors.length], targetGrp);
      }

      for (const tz of [-340, 340, 720]) {
        const tower = new THREE.Group();
        const stilts = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.2, 3.4), woodMat);
        stilts.position.y = 1.6;
        const cabin = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.5, 3.8), whiteMat);
        cabin.position.y = 4.4;
        const roof = new THREE.Mesh(new THREE.ConeGeometry(3.2, 1.4, 4), redMat);
        roof.rotation.y = Math.PI / 4;
        roof.position.y = 6.3;
        tower.add(stilts, cabin, roof);
        tower.position.set(localBeachX + 10, getTerrainHeight(localBeachX + 10, cz + tz), cz + tz);
        targetGrp.add(tower);
        this._addCollider(localBeachX + 10, cz + tz, 4.0, 4.0, 8);
      }

      for (let z = cz - 640; z <= cz + 920; z += 76) {
        if (Math.abs(z - cz) < 16) continue;
        this._addPalmTree(localBeachX + 1.5, getTerrainHeight(localBeachX + 1.5, z), z, 1.1, targetGrp);
      }
    }
  }

  _addBeachSpot(x, y, z, color, targetGrp = this.scene) {
    const g = new THREE.Group();
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.07, 3.1, 8),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.4 })
    );
    pole.position.y = 1.55;
    const canopy = new THREE.Mesh(
      new THREE.ConeGeometry(2.15, 0.8, 12),
      new THREE.MeshStandardMaterial({ color, roughness: 0.65 })
    );
    canopy.position.y = 3.1;
    canopy.castShadow = true;
    const lounger = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 0.28, 2.35),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.7 })
    );
    lounger.position.set(1.3, 0.24, 0);
    lounger.castShadow = true;
    g.add(pole, canopy, lounger);
    g.position.set(x, y, z);
    targetGrp.add(g);
  }

  _buildRoads() {
    const roadMat = new THREE.MeshStandardMaterial({
      map: this.asphaltTex,
      roughness: 0.85,
      metalness: 0.05
    });
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    const sidewalkMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9 });

    const hDashPositions = [];
    const vDashPositions = [];

    const indexRoad = (r) => {
      const x0 = Math.floor((r.x - r.w / 2 - 5) / 64);
      const x1 = Math.floor((r.x + r.w / 2 + 5) / 64);
      const z0 = Math.floor((r.z - r.l / 2 - 5) / 64);
      const z1 = Math.floor((r.z + r.l / 2 + 5) / 64);
      for (let gx = x0; gx <= x1; gx++) {
        for (let gz = z0; gz <= z1; gz++) {
          const key = `${gx},${gz}`;
          let list = this._roadGrid.get(key);
          if (!list) { list = []; this._roadGrid.set(key, list); }
          list.push(r);
        }
      }
    };

    const addRoadSegment = (x, z, w, l, horizontal, targetGrp = this.scene) => {
      const sw = new THREE.Mesh(new THREE.BoxGeometry(w + 3.4, 0.14, l + 3.4), sidewalkMat);
      sw.position.set(x, 0.04, z);
      sw.receiveShadow = true;
      targetGrp.add(sw);

      const road = new THREE.Mesh(new THREE.BoxGeometry(w, 0.18, l), roadMat);
      road.position.set(x, 0.06, z);
      road.receiveShadow = true;
      targetGrp.add(road);

      const rect = { x, z, w, l };
      this.roadRects.push(rect);
      indexRoad(rect);

      const length = horizontal ? w : l;
      const count = Math.floor(length / 16);
      const target = horizontal ? hDashPositions : vDashPositions;
      for (let i = 0; i < count; i++) {
        const offset = -length / 2 + 8 + i * 16;
        target.push(horizontal ? x + offset : x, 0.16, horizontal ? z : z + offset);
      }
    };

    // Build Complete Road Network for ALL 10 Full Cities (culled inside each city's group)
    for (const cg of this.cityGroups) {
      const { cx, cz, group: targetGrp } = cg;
      for (const ax of [-320, -160, 0, 160, 320, 480, 640, 800, 930]) {
        const startZ = (ax === -320 ? -320 : -648) + cz;
        const endZ = 975 + cz;
        const len = endZ - startZ;
        const midZ = (startZ + endZ) / 2;
        addRoadSegment(cx + ax, midZ, 16, len, false, targetGrp);
      }

      for (const sz of [-640, -480, -320, -160, 0, 160, 320, 480, 640, 800, 960]) {
        const startX = sz <= -480 ? -160 : (sz >= 480 ? -560 : -320);
        const endX = 938;
        const len = endX - startX;
        const midX = cx + (startX + endX) / 2;
        addRoadSegment(midX, cz + sz, len, 16, true, targetGrp);
      }

      addRoadSegment(cx - 560, cz + 720, 16, 496, false, targetGrp);
      addRoadSegment(cx - 388, cz - 125, 12, 260, false, targetGrp);
      addRoadSegment(cx - 354, cz - 160, 56, 12, true, targetGrp);
      addRoadSegment(cx - 354, cz, 56, 12, true, targetGrp);
    }

    // Grand Intercity & 94-Village Connected Highway Grid across the 16.8 km Mega Region
    // 1) Continuous North-South Trunk Highways connecting all cities & corridor villages (Z = -6060..+7560)
    for (const hx of [-3850, -3020, -2380, -1080, 480, 930]) {
      addRoadSegment(hx, 750, hx === 930 ? 16 : 14, 13620, false);
    }
    // Central East-City Axis X=0 across open village gaps (avoiding downtown & mansion interiors)
    for (const [z0, z1] of [[-6060, -5448], [-3790, -3048], [-1390, -648], [975, 3052], [4660, 5452], [7060, 7560]]) {
      addRoadSegment(0, (z0 + z1) / 2, 14, z1 - z0, false);
    }
    // 2) Full East-West Intercity Expressways across every horizontal village gap band
    for (const hz of _GAP_Z_ROWS) {
      addRoadSegment(-1460, hz, 4800, 14, true);
    }
    // 3) Side Feeder Links tying Far-West & Central Valley Villages into every city's avenues
    for (const rcz of _CITY_ROW_ZS) {
      addRoadSegment(-3550, rcz, 600, 14, true); // Far-West X=-3850 -> West City X=-3260
      addRoadSegment(-820, rcz, 530, 14, true);  // Central Valley X=-1080 -> East City X=-560
    }
    // 4) Crossroads inside ALL 94 Villages (visualized in batched InstancedMeshes in _buildVillages or scene highways)
    for (const v of VILLAGES) {
      addRoadSegment(v.x, v.z, 320, 14, true);
      addRoadSegment(v.x, v.z, 14, 320, false);
    }

    // Batch all road dashes into just 2 GPU InstancedMesh draw calls
    const dummy = new THREE.Object3D();
    for (const [positions, geo] of [
      [hDashPositions, new THREE.BoxGeometry(6.5, 0.04, 0.35)],
      [vDashPositions, new THREE.BoxGeometry(0.35, 0.04, 6.5)]
    ]) {
      const count = positions.length / 3;
      if (count > 0) {
        const im = new THREE.InstancedMesh(geo, lineMat, count);
        im.frustumCulled = false;
        for (let i = 0; i < count; i++) {
          dummy.position.set(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]);
          dummy.updateMatrix();
          im.setMatrixAt(i, dummy.matrix);
        }
        im.instanceMatrix.needsUpdate = true;
        this.scene.add(im);
      }
    }

    // Scenic Hilltop Ramps from Mansion & Royal Mosque down to West Highlands Ave (-320, -320)
    for (const [rStart, rEnd, width] of [[RAMP_A, RAMP_B, 13], [MOSQUE_RAMP_A, RAMP_B, 11]]) {
      const segs = 40;
      for (let i = 0; i < segs; i++) {
        const t0 = i / segs;
        const t1 = (i + 1) / segs;
        const x0 = rStart.x + (rEnd.x - rStart.x) * t0;
        const z0 = rStart.z + (rEnd.z - rStart.z) * t0;
        const x1 = rStart.x + (rEnd.x - rStart.x) * t1;
        const z1 = rStart.z + (rEnd.z - rStart.z) * t1;
        const y0 = getTerrainHeight(x0, z0);
        const y1 = getTerrainHeight(x1, z1);
        const len = Math.hypot(x1 - x0, z1 - z0) + 1.0;
        const pitch = Math.atan2(y1 - y0, Math.hypot(x1 - x0, z1 - z0));
        const yaw = Math.atan2(x1 - x0, z1 - z0);

        const tile = new THREE.Mesh(new THREE.BoxGeometry(width, 0.25, len), roadMat);
        tile.position.set((x0 + x1) / 2, (y0 + y1) / 2 + 0.04, (z0 + z1) / 2);
        tile.rotation.order = 'YXZ';
        tile.rotation.y = yaw;
        tile.rotation.x = -pitch;
        tile.receiveShadow = true;
        this.scene.add(tile);
      }
    }

    // Central Downtown Roundabout Fountain Plazas + Coastal Highway Palms & Lamps for ALL 10 Cities
    const marbleMat = new THREE.MeshStandardMaterial({ map: this.marbleFineTex, roughness: 0.22, metalness: 0.08 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xe6b83a, metalness: 0.9, roughness: 0.16 });
    const basinMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9, roughness: 0.08, metalness: 0.35, bumpMap: this.waterBump, bumpScale: 0.12
    });
    const fRingGeo = new THREE.CylinderGeometry(11.5, 12.2, 0.75, 28);
    const fBasinGeo = new THREE.CylinderGeometry(9.8, 9.8, 0.45, 28);
    const fPillarGeo = new THREE.CylinderGeometry(1.4, 1.9, 4.6, 16);
    const fStatueGeo = new THREE.IcosahedronGeometry(1.8, 1);

    for (const cg of this.cityGroups) {
      const { cx, cz, group: targetGrp, city } = cg;
      const plaza = new THREE.Group();
      const ring = new THREE.Mesh(fRingGeo, marbleMat);
      ring.position.y = 0.37;
      ring.receiveShadow = true;
      const basin = new THREE.Mesh(fBasinGeo, basinMat);
      basin.position.y = 0.58;
      const pillar = new THREE.Mesh(fPillarGeo, marbleMat);
      pillar.position.y = 2.6;
      const lionStatue = new THREE.Mesh(fStatueGeo, goldMat);
      lionStatue.position.y = 6.0;
      plaza.add(ring, basin, pillar, lionStatue);
      plaza.position.set(cx, 0, cz);
      if (!this.lowPower && city.id === 'zitu_city') {
        plaza.traverse((m) => { if (m.isMesh) m.castShadow = true; });
      }
      targetGrp.add(plaza);
      this._addCollider(cx, cz, 20, 20, 8);

      for (let z = -620; z <= 940; z += 56) {
        const wz = cz + z;
        if (Math.abs(z % 160) >= 18) {
          this._addPalmTree(cx + 917, 0, wz, 1.08, targetGrp);
        }
        const lampZ = z + 14;
        const lampMod = Math.abs(lampZ % 160);
        if (lampMod >= 18 && lampMod <= 142 && lampZ <= 940) {
          this._addStreetLamp(cx + 918.5, 0, cz + lampZ, targetGrp);
        }
      }
    }
  }

  _buildTrafficLights() {
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.75, roughness: 0.3 });
    const housingMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 });
    this.signalMats = {
      ns: {
        red: new THREE.MeshBasicMaterial({ color: 0x3f1212 }),
        yellow: new THREE.MeshBasicMaterial({ color: 0x3f3312 }),
        green: new THREE.MeshBasicMaterial({ color: 0x22ff66 })
      },
      ew: {
        red: new THREE.MeshBasicMaterial({ color: 0xff2b2b }),
        yellow: new THREE.MeshBasicMaterial({ color: 0x3f3312 }),
        green: new THREE.MeshBasicMaterial({ color: 0x123f1e })
      }
    };

    const postGeo = new THREE.CylinderGeometry(0.16, 0.22, 7.6, 8);
    const armNSGeo = new THREE.BoxGeometry(5.2, 0.16, 0.16);
    const armEWGeo = new THREE.BoxGeometry(0.16, 0.16, 5.2);
    const boxGeo = new THREE.BoxGeometry(0.65, 1.75, 0.65);
    const bulbGeo = new THREE.SphereGeometry(0.18, 6, 6);
    const dummy = new THREE.Object3D();

    for (const cg of this.cityGroups) {
      const { cx, cz, group: targetGrp } = cg;
      const intersections = [];
      for (const ix of [-160, 0, 160, 320, 480, 640, 800, 930]) {
        for (const iz of [-480, -320, -160, 0, 160, 320, 480, 640, 800]) {
          if (ix === 0 && iz === 0) continue; // Fountain plaza is a roundabout
          const sig = { x: cx + ix, z: cz + iz };
          intersections.push(sig);
          this.trafficSignals.push(sig);
        }
      }

      const totalPoles = intersections.length * 2;
      const postInst = new THREE.InstancedMesh(postGeo, poleMat, totalPoles);
      const armNSInst = new THREE.InstancedMesh(armNSGeo, poleMat, totalPoles);
      const armEWInst = new THREE.InstancedMesh(armEWGeo, poleMat, totalPoles);
      const boxInst = new THREE.InstancedMesh(boxGeo, housingMat, totalPoles * 2);
      const nsRedInst = new THREE.InstancedMesh(bulbGeo, this.signalMats.ns.red, totalPoles);
      const nsYelInst = new THREE.InstancedMesh(bulbGeo, this.signalMats.ns.yellow, totalPoles);
      const nsGrnInst = new THREE.InstancedMesh(bulbGeo, this.signalMats.ns.green, totalPoles);
      const ewRedInst = new THREE.InstancedMesh(bulbGeo, this.signalMats.ew.red, totalPoles);
      const ewYelInst = new THREE.InstancedMesh(bulbGeo, this.signalMats.ew.yellow, totalPoles);
      const ewGrnInst = new THREE.InstancedMesh(bulbGeo, this.signalMats.ew.green, totalPoles);

      let pIdx = 0;
      let bIdx = 0;
      for (const inter of intersections) {
        const corners = [
          { ox: -11.4, oz: -11.4 },
          { ox: 11.4, oz: 11.4 }
        ];
        for (const c of corners) {
          const px = inter.x + c.ox;
          const pz = inter.z + c.oz;
          this._addCollider(px, pz, 0.7, 0.7, 8);

          dummy.rotation.set(0, 0, 0);
          dummy.position.set(px, 3.8, pz);
          dummy.updateMatrix();
          postInst.setMatrixAt(pIdx, dummy.matrix);

          dummy.position.set(px + (c.ox < 0 ? 2.6 : -2.6), 7.4, pz);
          dummy.updateMatrix();
          armNSInst.setMatrixAt(pIdx, dummy.matrix);

          dummy.position.set(px, 7.4, pz + (c.oz < 0 ? 2.6 : -2.6));
          dummy.updateMatrix();
          armEWInst.setMatrixAt(pIdx, dummy.matrix);

          const nbx = px + (c.ox < 0 ? 4.8 : -4.8);
          const nbz = pz;
          const nRot = c.oz < 0 ? 0 : Math.PI;
          const nFace = Math.cos(nRot) * 0.3;
          dummy.position.set(nbx, 6.8, nbz);
          dummy.rotation.set(0, nRot, 0);
          dummy.updateMatrix();
          boxInst.setMatrixAt(bIdx++, dummy.matrix);

          dummy.rotation.set(0, 0, 0);
          dummy.position.set(nbx, 7.3, nbz + nFace);
          dummy.updateMatrix();
          nsRedInst.setMatrixAt(pIdx, dummy.matrix);
          dummy.position.set(nbx, 6.8, nbz + nFace);
          dummy.updateMatrix();
          nsYelInst.setMatrixAt(pIdx, dummy.matrix);
          dummy.position.set(nbx, 6.3, nbz + nFace);
          dummy.updateMatrix();
          nsGrnInst.setMatrixAt(pIdx, dummy.matrix);

          const ebx = px;
          const ebz = pz + (c.oz < 0 ? 4.8 : -4.8);
          const eRot = c.ox < 0 ? Math.PI / 2 : -Math.PI / 2;
          const eFace = Math.sin(eRot) * 0.3;
          dummy.position.set(ebx, 6.8, ebz);
          dummy.rotation.set(0, eRot, 0);
          dummy.updateMatrix();
          boxInst.setMatrixAt(bIdx++, dummy.matrix);

          dummy.rotation.set(0, 0, 0);
          dummy.position.set(ebx + eFace, 7.3, ebz);
          dummy.updateMatrix();
          ewRedInst.setMatrixAt(pIdx, dummy.matrix);
          dummy.position.set(ebx + eFace, 6.8, ebz);
          dummy.updateMatrix();
          ewYelInst.setMatrixAt(pIdx, dummy.matrix);
          dummy.position.set(ebx + eFace, 6.3, ebz);
          dummy.updateMatrix();
          ewGrnInst.setMatrixAt(pIdx, dummy.matrix);

          pIdx++;
        }
      }

      for (const im of [postInst, armNSInst, armEWInst, boxInst, nsRedInst, nsYelInst, nsGrnInst, ewRedInst, ewYelInst, ewGrnInst]) {
        im.instanceMatrix.needsUpdate = true;
        im.frustumCulled = false;
        targetGrp.add(im);
      }
    }
  }

  getSignalState(axis) {
    // 14s cycle: 0..5.5 NS green, 5.5..7 NS yellow, 7..12.5 EW green, 12.5..14 EW yellow
    const t = this.signalCycleTime % 14;
    if (axis === 'ns') {
      if (t < 5.5) return 'green';
      if (t < 7.0) return 'yellow';
      return 'red';
    }
    if (t >= 7.0 && t < 12.5) return 'green';
    if (t >= 12.5) return 'yellow';
    return 'red';
  }

  _buildMansion() {
    const g = new THREE.Group();
    const baseY = MANSION_HEIGHT;
    g.position.set(MANSION_CENTER.x, baseY, MANSION_CENTER.z);

    const marble = new THREE.MeshStandardMaterial({ map: this.marbleFineTex, color: 0xead4b2, roughness: 0.34, metalness: 0.04 });
    const marbleDeck = new THREE.MeshStandardMaterial({ map: this.marbleTex, color: 0xd4b48c, roughness: 0.38, metalness: 0.05 });
    const darkMarble = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.22, metalness: 0.25 });
    const slateTrim = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.2 });
    const woodGazebo = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.5 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xe8bc42, metalness: 0.92, roughness: 0.16 });
    const steelGateMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.82, roughness: 0.24 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.08, metalness: 0.9, emissive: 0x3b2f17, emissiveIntensity: 0.28 });
    const roofTile = new THREE.MeshStandardMaterial({ color: 0x8c2f15, roughness: 0.65 });
    const crimson = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.78 });
    const creamVelvet = new THREE.MeshStandardMaterial({ color: 0xfefce8, roughness: 0.62 });
    const emeraldVelvet = new THREE.MeshStandardMaterial({ color: 0x065f46, roughness: 0.58 });
    const aquaPoolMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.08, metalness: 0.3, bumpMap: this.waterBump, bumpScale: 0.14 });

    // 1. Massive 153m x 150m Royal Estate Courtyard Terrace (local x: -102..+51, z: -101..+49)
    const estateDeck = new THREE.Mesh(new THREE.BoxGeometry(156, 0.36, 154), marbleDeck);
    estateDeck.position.set(-25.5, -0.16, -26);
    estateDeck.receiveShadow = true;
    const drivewayPad = new THREE.Mesh(new THREE.BoxGeometry(14, 0.06, 66), new THREE.MeshStandardMaterial({ map: this.asphaltTex, color: 0x1e293b, roughness: 0.82 }));
    drivewayPad.position.set(0, 0.04, 17);
    drivewayPad.receiveShadow = true;
    g.add(estateDeck, drivewayPad);

    // 2. Fortified Perimeter Walls enclosing ALL 4 sides (ONLY opening: 14m Main Gate at lx=0, lz=49 -> world -460, -376)
    const addSecWall = (lx, lz, w, d) => {
      const wallH = 7.4;
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, wallH, d), marble);
      wall.position.set(lx, wallH / 2, lz);
      wall.castShadow = true;
      wall.receiveShadow = true;
      const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 0.5, d + 0.3), gold);
      cap.position.set(lx, wallH + 0.2, lz);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, 0.9, Math.min(d, 0.35)), slateTrim);
      rail.position.set(lx, wallH + 0.8, lz);
      g.add(wall, cap, rail);
      // Tall solid collider (+14m height) so neither fast cars nor Zitu can jump/pierce over
      this._addCollider(MANSION_CENTER.x + lx, MANSION_CENTER.z + lz, w + 0.4, d + 0.4, baseY + 14);
    };

    addSecWall(-102, -26, 2.8, 153);   // West Wall (world x = -562)
    addSecWall(51, -26, 2.8, 153);     // East Wall (world x = -409, keeps 19m gap from Mosque plinth)
    addSecWall(-25.5, -101, 156, 2.8); // North Wall (world z = -526)
    addSecWall(-54.5, 49, 95.0, 2.8);  // South Wall West of Main Gate (-102..-7)
    addSecWall(29.0, 49, 44.0, 2.8);   // South Wall East of Main Gate (+7..+51)

    // 4 Corner Guard Watchtowers
    for (const [tx, tz] of [[-101, -100], [50, -100], [-101, 48], [50, 48]]) {
      const tower = new THREE.Mesh(new THREE.BoxGeometry(6.8, 13.5, 6.8), marble);
      tower.position.set(tx, 6.75, tz);
      tower.castShadow = true;
      const tRoof = new THREE.Mesh(new THREE.ConeGeometry(5.6, 3.8, 4), gold);
      tRoof.rotation.y = Math.PI / 4;
      tRoof.position.set(tx, 15.2, tz);
      g.add(tower, tRoof);
      this._addCollider(MANSION_CENTER.x + tx, MANSION_CENTER.z + tz, 7.2, 7.2, baseY + 15);
    }

    // 3. ONE Main Automatic Security Gate at South Ramp Entrance (world -460, -376, width 14m)
    const gatePillarGeo = new THREE.BoxGeometry(3.4, 11.4, 3.4);
    const gatePL = new THREE.Mesh(gatePillarGeo, marble);
    gatePL.position.set(-8.6, 5.7, 49);
    const gatePR = new THREE.Mesh(gatePillarGeo, marble);
    gatePR.position.set(8.6, 5.7, 49);
    const gateBridge = new THREE.Mesh(new THREE.BoxGeometry(20.6, 2.0, 3.4), gold);
    gateBridge.position.set(0, 10.6, 49);
    const gateSign = this._makeSignSprite('ZITU ROYAL ESTATE • MAIN GATE', '#ffd65a');
    gateSign.scale.set(16.5, 3.8, 1);
    gateSign.position.set(0, 14.2, 49);
    g.add(gatePL, gatePR, gateBridge, gateSign);
    this._addCollider(MANSION_CENTER.x - 8.6, MANSION_CENTER.z + 49, 3.6, 3.6, baseY + 14);
    this._addCollider(MANSION_CENTER.x + 8.6, MANSION_CENTER.z + 49, 3.6, 3.6, baseY + 14);

    // Status Beacon Lights (Red = Closed/Locked, Green = Open) on both sides of pillars
    const gateBeaconMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const beaconGeo = new THREE.SphereGeometry(0.45, 10, 8);
    for (const bx of [-8.6, 8.6]) {
      for (const bz of [47.2, 50.8]) {
        const bMesh = new THREE.Mesh(beaconGeo, gateBeaconMat);
        bMesh.position.set(bx, 11.9, bz);
        g.add(bMesh);
      }
    }

    // Sliding Steel & Gold Main Gate Leaves (retract sideways inside walls)
    const buildGateLeaf = (isLeft) => {
      const leaf = new THREE.Group();
      const frame = new THREE.Mesh(new THREE.BoxGeometry(7.1, 6.8, 1.3), steelGateMat);
      frame.position.y = 3.4;
      frame.castShadow = true;
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.5, 1.45), gold);
      topBar.position.y = 6.95;
      const midBar = new THREE.Mesh(new THREE.BoxGeometry(7.15, 0.4, 1.42), gold);
      midBar.position.y = 3.4;
      leaf.add(frame, topBar, midBar);
      for (let i = -2; i <= 2; i++) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 6.6, 1.42), gold);
        bar.position.set(i * 1.35, 3.4, 0);
        leaf.add(bar);
      }
      leaf.position.set(isLeft ? -3.55 : 3.55, 0, 49);
      g.add(leaf);
      return leaf;
    };

    const leftLeaf = buildGateLeaf(true);
    const rightLeaf = buildGateLeaf(false);
    this.mainGate = {
      centerX: MANSION_CENTER.x,
      centerZ: MANSION_CENTER.z + 49, // world -460, -376
      baseY,
      leftLeaf,
      rightLeaf,
      statusMat: gateBeaconMat,
      openProgress: 0,
      locked: false,
      _wasOpen: false,
      _lastLockToastAt: 0,
      collider: {
        minX: MANSION_CENTER.x - 7.5,
        maxX: MANSION_CENTER.x + 7.5,
        minZ: MANSION_CENTER.z + 47.4,
        maxZ: MANSION_CENTER.z + 50.6,
        maxY: baseY + 14,
        active: true
      }
    };

    // 4. Giant 84m x 48m 9-Room Luxury Palace (local x: -42..+42, z: -15.2..-63.2)
    const hallFloor = new THREE.Mesh(new THREE.BoxGeometry(85.2, 0.28, 49.0), marbleDeck);
    hallFloor.position.set(0, -0.09, -39.2);
    hallFloor.receiveShadow = true;
    const hallCeiling = new THREE.Mesh(new THREE.BoxGeometry(85.2, 0.36, 49.0), marble);
    hallCeiling.position.set(0, 12.15, -39.2);
    g.add(hallFloor, hallCeiling);

    const addPalaceWall = (lx, lz, w, d, h = 12.4, yPos = 6.2, withCollider = true) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), marble);
      m.position.set(lx, yPos, lz);
      m.castShadow = true;
      m.receiveShadow = true;
      g.add(m);
      if (withCollider) {
        this._addCollider(MANSION_CENTER.x + lx, MANSION_CENTER.z + lz, w + 0.2, d + 0.2, baseY + 14);
      }
    };

    // Exterior Palace Walls (front wide 7m grand entrance at x = -3.5..+3.5, z = -15.2)
    addPalaceWall(-22.95, -15.2, 38.9, 0.9);
    addPalaceWall(22.95, -15.2, 38.9, 0.9);
    addPalaceWall(0, -15.2, 7.2, 0.9, 6.8, 9.0, false); // Entrance lintel
    addPalaceWall(0, -63.2, 85.2, 0.9);
    addPalaceWall(-42.2, -39.2, 0.9, 49.0);
    addPalaceWall(42.2, -39.2, 0.9, 49.0);

    // Interior EW Dividers (z = -31.2 & z = -47.2) with 5.6m Golden Archways at x = -28, 0, +28
    for (const pz of [-31.2, -47.2]) {
      addPalaceWall(-36.4, pz, 11.2, 0.7);
      addPalaceWall(-14.0, pz, 22.4, 0.7);
      addPalaceWall(14.0, pz, 22.4, 0.7);
      addPalaceWall(36.4, pz, 11.2, 0.7);
      for (const ax of [-28, 0, 28]) {
        const beam = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.45, 0.9), gold);
        beam.position.set(ax, 5.5, pz);
        addPalaceWall(ax, pz, 5.6, 0.7, 6.6, 9.0, false);
        g.add(beam);
      }
    }

    // Interior NS Dividers (x = -14 & x = +14) with 5.6m Golden Archways at z = -23.2, -39.2, -55.2
    for (const px of [-14.0, 14.0]) {
      addPalaceWall(px, -17.8, 0.7, 5.2);
      addPalaceWall(px, -31.2, 0.7, 10.4);
      addPalaceWall(px, -47.2, 0.7, 10.4);
      addPalaceWall(px, -60.6, 0.7, 5.2);
      for (const az of [-23.2, -39.2, -55.2]) {
        const beam = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.45, 5.8), gold);
        beam.position.set(px, 5.5, az);
        addPalaceWall(px, az, 0.7, 5.6, 6.6, 9.0, false);
        g.add(beam);
      }
    }

    // Royal Crimson & Gold Carpet Runner straight through Lobby into Throne Hall
    const carpetTrim = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.03, 31.0), gold);
    carpetTrim.position.set(0, 0.04, -30.5);
    const carpet = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.04, 30.6), crimson);
    carpet.position.set(0, 0.05, -30.5);
    g.add(carpetTrim, carpet);

    // Chandeliers & Warm Lighting across all 9 Luxury Rooms
    for (const rx of [-28, 0, 28]) {
      for (const rz of [-23.2, -39.2, -55.2]) {
        const roomLight = new THREE.PointLight(0xffe6b0, rx === 0 ? 2.2 : 1.5, 32, 1.2);
        roomLight.position.set(rx, 9.5, rz);
        g.add(roomLight);
        if (rx === 0 && rz !== -55.2) {
          const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.8, 8), gold);
          rod.position.set(rx, 10.7, rz);
          const ring = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.12, 8, 24), gold);
          ring.rotation.x = Math.PI / 2;
          ring.position.set(rx, 9.3, rz);
          g.add(rod, ring);
        }
      }
    }

    // ROOM (0, -39.2): Imperial Throne Hall & Giant Zitu Portrait
    const artTex = new THREE.TextureLoader().load('zitu_bhai.jpg');
    artTex.colorSpace = THREE.SRGBColorSpace;
    const dais = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.42, 4.0), gold);
    dais.position.set(0, 0.21, -39.5);
    const throneBase = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.9, 2.2), crimson);
    throneBase.position.set(0, 0.87, -39.8);
    const throneBack = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.2, 0.45), gold);
    throneBack.position.set(0, 2.3, -40.7);
    const throneCush = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.6, 0.2), crimson);
    throneCush.position.set(0, 2.2, -40.45);
    g.add(dais, throneBase, throneBack, throneCush);
    this._addCollider(MANSION_CENTER.x, MANSION_CENTER.z - 39.8, 4.0, 3.2, baseY + 4);

    for (const [tx, tz] of [[-7.8, -35], [7.8, -35], [-7.8, -43.5], [7.8, -43.5]]) {
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.8, 1.4, 12), marble);
      ped.position.set(tx, 0.7, tz);
      const cup = new THREE.Mesh(new THREE.OctahedronGeometry(0.6, 0), gold);
      cup.position.set(tx, 2.05, tz);
      g.add(ped, cup);
    }

    // ROOM (-28, -23.2): VIP Private IMAX Cinema & Lounge
    const cinemaRug = new THREE.Mesh(new THREE.BoxGeometry(16.0, 0.04, 11.2), darkMarble);
    cinemaRug.position.set(-28, 0.05, -23.2);
    const tvFrame = new THREE.Mesh(new THREE.BoxGeometry(0.35, 5.4, 11.0), gold);
    tvFrame.position.set(-41.4, 4.5, -23.2);
    const tvScreen = new THREE.Mesh(new THREE.PlaneGeometry(10.2, 4.8), new THREE.MeshBasicMaterial({ map: artTex }));
    tvScreen.rotation.y = Math.PI / 2;
    tvScreen.position.set(-41.2, 4.5, -23.2);
    const cineSofa = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.35, 8.6), creamVelvet);
    cineSofa.position.set(-33.5, 0.75, -23.2);
    const cineTable = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.52, 4.6), gold);
    cineTable.position.set(-36.5, 0.45, -23.2);
    g.add(cinemaRug, tvFrame, tvScreen, cineSofa, cineTable);
    this._addCollider(MANSION_CENTER.x - 33.5, MANSION_CENTER.z - 23.2, 2.2, 8.6, baseY + 3);
    this._addCollider(MANSION_CENTER.x - 36.5, MANSION_CENTER.z - 23.2, 1.5, 4.6, baseY + 2);

    // ROOM (-28, -39.2): Executive War Room & Lounge
    const warTable = new THREE.Mesh(new THREE.BoxGeometry(6.4, 1.05, 3.6), darkMarble);
    warTable.position.set(-28, 0.55, -39.2);
    const warRim = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.14, 3.8), gold);
    warRim.position.set(-28, 1.12, -39.2);
    g.add(warTable, warRim);
    this._addCollider(MANSION_CENTER.x - 28, MANSION_CENTER.z - 39.2, 6.6, 3.8, baseY + 2.5);

    // ROOM (-28, -55.2): Master Royal Bedroom Suite & Indoor Wardrobe
    const bedRug = new THREE.Mesh(new THREE.BoxGeometry(16.0, 0.04, 10.6), emeraldVelvet);
    bedRug.position.set(-28, 0.05, -55.2);
    const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.85, 5.0), gold);
    bedFrame.position.set(-36.5, 0.5, -55.2);
    const mattress = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.55, 4.6), creamVelvet);
    mattress.position.set(-36.5, 1.1, -55.2);
    const blanket = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.58, 4.65), crimson);
    blanket.position.set(-35.6, 1.12, -55.2);
    const headboard = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.4, 5.2), gold);
    headboard.position.set(-39.6, 1.9, -55.2);
    const mirrorFrame = new THREE.Mesh(new THREE.BoxGeometry(3.4, 4.8, 0.25), gold);
    mirrorFrame.position.set(-21.0, 2.6, -62.4);
    const mirrorGlass = new THREE.Mesh(new THREE.BoxGeometry(3.0, 4.4, 0.28), glass);
    mirrorGlass.position.set(-21.0, 2.6, -62.35);
    g.add(bedRug, bedFrame, mattress, blanket, headboard, mirrorFrame, mirrorGlass);
    this._addCollider(MANSION_CENTER.x - 36.5, MANSION_CENTER.z - 55.2, 6.2, 5.0, baseY + 3);

    const indoorWardRing = this._makeGlowRing(0xf472b6);
    indoorWardRing.position.set(-21.0, 0.07, -58.5);
    g.add(indoorWardRing);
    this.interactables.push({
      id: 'wardrobe',
      label: 'Master Suite Wardrobe',
      prompt: 'Press [E] to open Royal Wardrobe',
      x: MANSION_CENTER.x - 21.0,
      y: baseY,
      z: MANSION_CENTER.z - 58.5,
      radius: 3.6,
      ring: indoorWardRing
    });

    // ROOM (0, -55.2): Indoor Heated Royal Spa & Portrait Wall
    const pFrame = new THREE.Mesh(new THREE.BoxGeometry(10.6, 6.0, 0.28), gold);
    pFrame.position.set(0, 6.4, -62.55);
    const pCanvas = new THREE.Mesh(new THREE.PlaneGeometry(9.8, 5.2), new THREE.MeshBasicMaterial({ map: artTex }));
    pCanvas.position.set(0, 6.4, -62.35);
    const spaRim = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.45, 7.6), marble);
    spaRim.position.set(0, 0.2, -55.2);
    const spaWater = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.5, 6.2), aquaPoolMat);
    spaWater.position.set(0, 0.26, -55.2);
    g.add(pFrame, pCanvas, spaRim, spaWater);

    // ROOM (+28, -23.2): Grand Banquet Dining & Kitchen Bar
    const dinTable = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.22, 6.8), darkMarble);
    dinTable.position.set(28, 1.05, -23.2);
    const barCounter = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.35, 10.6), marble);
    barCounter.position.set(39.8, 0.75, -23.2);
    const barTop = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.16, 10.8), gold);
    barTop.position.set(39.8, 1.48, -23.2);
    g.add(dinTable, barCounter, barTop);
    for (const cz of [-25.5, -23.2, -20.9]) {
      for (const cx of [25.8, 30.2]) {
        const chair = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.35, 0.95), crimson);
        chair.position.set(cx, 0.7, cz);
        g.add(chair);
      }
    }
    this._addCollider(MANSION_CENTER.x + 28, MANSION_CENTER.z - 23.2, 3.8, 6.8, baseY + 2.5);
    this._addCollider(MANSION_CENTER.x + 39.8, MANSION_CENTER.z - 23.2, 2.2, 10.8, baseY + 2.5);

    // ROOM (+28, -39.2): 24K Solid Gold Vault & Treasury
    const vaultFrame = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.38, 10, 28, Math.PI), gold);
    vaultFrame.position.set(28, 3.4, -31.2);
    const goldStackGeo = new THREE.BoxGeometry(2.8, 1.4, 2.8);
    for (const [vx, vz] of [[36.5, -36], [36.5, -42], [20.5, -42]]) {
      const vaultPed = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.85, 3.4), darkMarble);
      vaultPed.position.set(vx, 0.42, vz);
      const bars = new THREE.Mesh(goldStackGeo, gold);
      bars.position.set(vx, 1.55, vz);
      g.add(vaultPed, bars);
      this._addCollider(MANSION_CENTER.x + vx, MANSION_CENTER.z + vz, 3.4, 3.4, baseY + 3);
    }
    g.add(vaultFrame);

    // ROOM (+28, -55.2): Private Fitness Gym & Golden Trophy Gallery
    const gymMat = new THREE.Mesh(new THREE.BoxGeometry(14.0, 0.06, 9.6), slateTrim);
    gymMat.position.set(28, 0.06, -55.2);
    const gymBench = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.7, 3.2), crimson);
    gymBench.position.set(36, 0.4, -55.2);
    const gymRack = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.2, 5.2), gold);
    gymRack.position.set(39.6, 1.1, -55.2);
    g.add(gymMat, gymBench, gymRack);
    this._addCollider(MANSION_CENTER.x + 36, MANSION_CENTER.z - 55.2, 1.6, 3.4, baseY + 2);

    // Grand Wrap-Around Palace Balcony, Terracotta Crown Roof & Towering Golden Central Dome
    const balcony = new THREE.Mesh(new THREE.BoxGeometry(85.6, 0.55, 3.6), marble);
    balcony.position.set(0, 6.2, -14.1);
    balcony.castShadow = true;
    g.add(balcony);
    for (let bx = -41.0; bx <= 41.0; bx += 2.2) {
      if (Math.abs(bx) < 7.2) continue;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 1.15, 8), marble);
      post.position.set(bx, 6.98, -12.7);
      g.add(post);
    }
    const railL = new THREE.Mesh(new THREE.BoxGeometry(34.0, 0.18, 0.28), gold);
    railL.position.set(-24.2, 7.6, -12.7);
    const railR = railL.clone();
    railR.position.x = 24.2;
    g.add(railL, railR);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(86.4, 1.25, 50.6), roofTile);
    roof.position.set(0, 12.9, -39.2);
    roof.castShadow = true;
    const goldTrim = new THREE.Mesh(new THREE.BoxGeometry(87.2, 0.5, 51.4), gold);
    goldTrim.position.set(0, 12.2, -39.2);
    const palaceDome = new THREE.Mesh(new THREE.SphereGeometry(9.2, 26, 16, 0, Math.PI * 2, 0, Math.PI / 2), gold);
    palaceDome.position.set(0, 13.5, -39.2);
    const domeSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.38, 5.2, 10), gold);
    domeSpire.position.set(0, 24.8, -39.2);
    g.add(roof, goldTrim, palaceDome, domeSpire);

    for (const tx of [-33, 33]) {
      const turret = new THREE.Mesh(new THREE.SphereGeometry(4.8, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), roofTile);
      turret.position.set(tx, 13.5, -39.2);
      const tFinial = new THREE.Mesh(new THREE.ConeGeometry(0.75, 2.5, 10), gold);
      tFinial.position.set(tx, 19.2, -39.2);
      g.add(turret, tFinial);
    }

    // Grand Front Portico & Facade Windows
    const step1 = new THREE.Mesh(new THREE.BoxGeometry(16.0, 0.28, 5.6), marble);
    step1.position.set(0, -0.09, -12.4);
    const porticoRoof = new THREE.Mesh(new THREE.BoxGeometry(18.0, 1.0, 7.2), marble);
    porticoRoof.position.set(0, 8.8, -12.4);
    const pediment = new THREE.Mesh(new THREE.ConeGeometry(9.6, 3.6, 4), gold);
    pediment.rotation.y = Math.PI / 4;
    pediment.scale.set(1.25, 1, 0.55);
    pediment.position.set(0, 10.9, -12.4);
    g.add(step1, porticoRoof, pediment);

    for (const cx of [-7.2, -3.2, 3.2, 7.2]) {
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.55, 1.3), marble);
      base.position.set(cx, 0.65, -10.0);
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.54, 8.0, 18), marble);
      col.position.set(cx, 4.6, -10.0);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.48, 1.25), gold);
      cap.position.set(cx, 8.3, -10.0);
      g.add(base, col, cap);
    }

    const doorFrameTop = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.48, 1.0), gold);
    doorFrameTop.position.set(0, 5.4, -15.2);
    const doorL = new THREE.Mesh(new THREE.BoxGeometry(3.0, 5.1, 0.3), new THREE.MeshStandardMaterial({ color: 0x3b2313, roughness: 0.35 }));
    doorL.position.set(-3.4, 2.65, -16.5);
    doorL.rotation.y = 1.25;
    const doorR = doorL.clone();
    doorR.position.x = 3.4;
    doorR.rotation.y = -1.25;
    g.add(doorFrameTop, doorL, doorR);

    for (const wx of [-36, -28, -20, -11, 11, 20, 28, 36]) {
      for (const wy of [3.5, 9.2]) {
        const frame = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.1, 0.25), gold);
        frame.position.set(wx, wy, -14.88);
        const win = new THREE.Mesh(new THREE.BoxGeometry(2.85, 2.75, 0.34), glass);
        win.position.set(wx, wy, -14.82);
        g.add(frame, win);
      }
    }

    // Outdoor Royal Wardrobe Pavilion (East Garden +28, -4)
    const wardGazebo = new THREE.Mesh(new THREE.BoxGeometry(7, 5, 6), woodGazebo);
    wardGazebo.position.set(28, 2.5, -4);
    const wardRoof = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.5, 6.6), gold);
    wardRoof.position.set(28, 5.2, -4);
    g.add(wardGazebo, wardRoof);
    this._addCollider(MANSION_CENTER.x + 28, MANSION_CENTER.z - 4, 7, 6, baseY + 5);

    const wardSign = this._makeSignSprite('ROYAL WARDROBE', '#ffd65a');
    wardSign.position.set(28, 6.6, -1.5);
    g.add(wardSign);

    const wardRing = this._makeGlowRing(0xf472b6);
    wardRing.position.set(28, 0.14, 3);
    g.add(wardRing);
    this.interactables.push({
      id: 'wardrobe',
      label: 'Royal Wardrobe',
      prompt: 'Press [E] to open Royal Wardrobe',
      x: MANSION_CENTER.x + 28,
      y: baseY,
      z: MANSION_CENTER.z + 3,
      radius: 4.5,
      ring: wardRing
    });

    // Expanded 4-Bay Luxury Garage Wing on West Estate Grounds (-68, -6)
    const garBack = new THREE.Mesh(new THREE.BoxGeometry(22, 6.8, 1.2), slateTrim);
    garBack.position.set(-68, 3.4, -14);
    const garSideL = new THREE.Mesh(new THREE.BoxGeometry(1.2, 6.8, 18), slateTrim);
    garSideL.position.set(-78.5, 3.4, -5.5);
    const garSideR = new THREE.Mesh(new THREE.BoxGeometry(1.2, 6.8, 18), slateTrim);
    garSideR.position.set(-57.5, 3.4, -5.5);
    const garRoof = new THREE.Mesh(new THREE.BoxGeometry(23.2, 0.9, 19.2), gold);
    garRoof.position.set(-68, 7.0, -5.5);
    g.add(garBack, garSideL, garSideR, garRoof);
    this._addCollider(MANSION_CENTER.x - 68, MANSION_CENTER.z - 14, 22, 1.5, baseY + 7);
    this._addCollider(MANSION_CENTER.x - 78.5, MANSION_CENTER.z - 5.5, 1.5, 18, baseY + 7);

    const garSign = this._makeSignSprite('LUXURY GARAGE', '#ff9f43');
    garSign.position.set(-68, 8.6, 3.5);
    g.add(garSign);

    const garRing = this._makeGlowRing(0xff9f43);
    garRing.position.set(-54, 0.14, 6);
    g.add(garRing);
    this.interactables.push({
      id: 'garage',
      label: 'Luxury Garage',
      prompt: 'Press [E] to access Mansion Garage',
      x: MANSION_CENTER.x - 54,
      y: baseY,
      z: MANSION_CENTER.z + 6,
      radius: 5.0,
      ring: garRing
    });

    // Olympic Resort Pool Deck in SE Estate Grounds (+30, +24)
    const poolFrame = new THREE.Mesh(new THREE.BoxGeometry(18, 0.5, 26), new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.35 }));
    poolFrame.position.set(30, 0.12, 24);
    const poolWater = new THREE.Mesh(new THREE.BoxGeometry(16.0, 0.4, 24.0), aquaPoolMat);
    poolWater.position.set(30, 0.25, 24);
    this.poolMesh = poolWater;
    g.add(poolFrame, poolWater);

    // Royal Helipad in SW Estate Grounds (-64, +26) -> world (-524, -399)
    const padBase = new THREE.Mesh(
      new THREE.CylinderGeometry(9.2, 9.5, 0.22, 40),
      new THREE.MeshStandardMaterial({ map: this.asphaltTex, color: 0x1e293b, roughness: 0.78 })
    );
    padBase.position.set(-64, 0.05, 26);
    const padRing = new THREE.Mesh(
      new THREE.RingGeometry(7.8, 8.5, 40),
      new THREE.MeshBasicMaterial({ color: 0xe6b83a, side: THREE.DoubleSide })
    );
    padRing.rotation.x = -Math.PI / 2;
    padRing.position.set(-64, 0.17, 26);
    const hLeft = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, 5.4), new THREE.MeshBasicMaterial({ color: 0xe6b83a }));
    hLeft.position.set(-65.8, 0.17, 26);
    const hRight = hLeft.clone();
    hRight.position.x = -62.2;
    const hBar = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.04, 0.9), new THREE.MeshBasicMaterial({ color: 0xe6b83a }));
    hBar.position.set(-64, 0.17, 26);
    g.add(padBase, padRing, hLeft, hRight, hBar);

    const palmOffsets = [
      [-92, -88], [-64, -88], [-28, -88], [16, -88], [42, -88],
      [-92, -32], [-92, 24], [-92, 40], [42, -32], [44, 42],
      [-14, 34], [14, 34]
    ];
    for (const [px, pz] of palmOffsets) {
      this._addPalmTree(MANSION_CENTER.x + px, baseY, MANSION_CENTER.z + pz, 1.15);
    }

    const flowerMat = new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.65 });
    const bushMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.85 });
    for (const [fx, fz] of [[-12, -10], [12, -10], [-14, 16], [14, 16]]) {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 0.85, 0.8, 12), marble);
      pot.position.set(fx, 0.4, fz);
      const bush = new THREE.Mesh(new THREE.IcosahedronGeometry(1.3, 1), bushMat);
      bush.position.set(fx, 1.1, fz);
      const blossoms = new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 1), flowerMat);
      blossoms.position.set(fx + 0.35, 1.75, fz + 0.2);
      g.add(pot, bush, blossoms);
    }

    this.scene.add(g);
  }

  _buildPremiumMosque() {
    const g = new THREE.Group();
    const baseY = MOSQUE_POS.y;
    g.position.set(MOSQUE_POS.x, baseY, MOSQUE_POS.z);

    const marble = new THREE.MeshStandardMaterial({ map: this.marbleFineTex, color: 0xead5b4, roughness: 0.32, metalness: 0.05 });
    const marbleDeck = new THREE.MeshStandardMaterial({ map: this.marbleTex, color: 0xc9aa80, roughness: 0.38, metalness: 0.05 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xe6b83a, metalness: 0.92, roughness: 0.16 });
    const emerald = new THREE.MeshStandardMaterial({ color: 0x047857, roughness: 0.32, metalness: 0.22 });
    const emeraldLight = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.28, metalness: 0.35 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.08, metalness: 0.85, emissive: 0xfde68a, emissiveIntensity: 0.35 });

    // Raised Marble Courtyard Terrace (top sits flush at +0.03m so feet & carpets never sink)
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(72, 0.5, 76), marbleDeck);
    plinth.position.set(0, -0.22, 2);
    plinth.receiveShadow = true;
    const plinthRim = new THREE.Mesh(new THREE.BoxGeometry(72.6, 0.16, 76.6), gold);
    plinthRim.position.set(0, -0.02, 2);
    g.add(plinth, plinthRim);

    // West Overlook Terrace beside Royal Mosque (-405..-390, strictly outside Estate Wall at -409!)
    const promDeck = new THREE.Mesh(new THREE.BoxGeometry(16, 0.45, 11), marbleDeck);
    promDeck.position.set(-44, -0.2, 2);
    promDeck.receiveShadow = true;
    const promCarpet = new THREE.Mesh(new THREE.BoxGeometry(14, 0.04, 4.2), emerald);
    promCarpet.position.set(-44, 0.05, 2);
    g.add(promDeck, promCarpet);
    for (const pz of [-3.3, 7.3]) {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(16, 0.35, 0.35), gold);
      curb.position.set(-44, 0.2, pz);
      g.add(curb);
    }

    // Courtyard Geometric Inlay & Central Octagonal Wudu Ablution Fountain (z = +26)
    const ringFloor = new THREE.Mesh(new THREE.RingGeometry(8.2, 9.2, 8), gold);
    ringFloor.rotation.x = -Math.PI / 2;
    ringFloor.position.set(0, 0.05, 26);
    const basinOuter = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 6.0, 0.72, 8), marble);
    basinOuter.position.set(0, 0.36, 26);
    basinOuter.castShadow = true;
    const basinWater = new THREE.Mesh(
      new THREE.CylinderGeometry(4.8, 4.8, 0.52, 8),
      new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.08, metalness: 0.3, bumpMap: this.waterBump, bumpScale: 0.14 })
    );
    basinWater.position.set(0, 0.5, 26);
    const fCol = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.85, 2.8, 12), marble);
    fCol.position.set(0, 1.45, 26);
    const fBowl = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 0.7, 0.55, 12), gold);
    fBowl.position.set(0, 2.45, 26);
    const fTop = new THREE.Mesh(new THREE.SphereGeometry(0.55, 12, 10), gold);
    fTop.position.set(0, 3.1, 26);
    g.add(ringFloor, basinOuter, basinWater, fCol, fBowl, fTop);
    this._addCollider(MOSQUE_POS.x, MOSQUE_POS.z + 26, 9.5, 9.5, baseY + 4);

    // South Grand Steps
    for (let s = 0; s < 3; s++) {
      const st = new THREE.Mesh(new THREE.BoxGeometry(20 + s * 2, 0.16, 1.6), marble);
      st.position.set(0, -0.05 - s * 0.16, 40.4 + s * 1.4);
      g.add(st);
    }

    // Walkable Open Prayer Hall Interior (x: -22..22, z: -28..8; center 9m Arch Portal at z=+8 is open!)
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x065f46, roughness: 0.88 });
    const carpetBase = new THREE.Mesh(new THREE.BoxGeometry(42.5, 0.05, 34.5), floorMat);
    carpetBase.position.set(0, 0.05, -10);
    carpetBase.receiveShadow = true;
    g.add(carpetBase);
    for (let sz = -23; sz <= 4; sz += 4.5) {
      const safLine = new THREE.Mesh(new THREE.BoxGeometry(39, 0.03, 0.24), gold);
      safLine.position.set(0, 0.08, sz);
      g.add(safLine);
    }

    // Prayer Hall Walls (with wide open 9m entrance arch)
    const wallQibla = new THREE.Mesh(new THREE.BoxGeometry(44, 15, 1.0), marble);
    wallQibla.position.set(0, 7.5, -28);
    wallQibla.castShadow = true;
    wallQibla.receiveShadow = true;
    const wallL = new THREE.Mesh(new THREE.BoxGeometry(1.0, 15, 36), marble);
    wallL.position.set(-22, 7.5, -10);
    wallL.castShadow = true;
    wallL.receiveShadow = true;
    const wallR = wallL.clone();
    wallR.position.x = 22;
    const wallFL = new THREE.Mesh(new THREE.BoxGeometry(17.5, 15, 1.0), marble);
    wallFL.position.set(-13.25, 7.5, 8);
    wallFL.castShadow = true;
    const wallFR = wallFL.clone();
    wallFR.position.x = 13.25;
    const wallLintel = new THREE.Mesh(new THREE.BoxGeometry(9.4, 6.2, 1.0), marble);
    wallLintel.position.set(0, 11.9, 8);
    const hallCeiling = new THREE.Mesh(new THREE.BoxGeometry(44, 0.5, 36), marble);
    hallCeiling.position.set(0, 15.1, -10);
    g.add(wallQibla, wallL, wallR, wallFL, wallFR, wallLintel, hallCeiling);

    this._addCollider(MOSQUE_POS.x, MOSQUE_POS.z - 28, 44, 1.6, baseY + 18);
    this._addCollider(MOSQUE_POS.x - 22, MOSQUE_POS.z - 10, 1.6, 36, baseY + 18);
    this._addCollider(MOSQUE_POS.x + 22, MOSQUE_POS.z - 10, 1.6, 36, baseY + 18);
    this._addCollider(MOSQUE_POS.x - 13.25, MOSQUE_POS.z + 8, 17.5, 1.6, baseY + 18);
    this._addCollider(MOSQUE_POS.x + 13.25, MOSQUE_POS.z + 8, 17.5, 1.6, baseY + 18);

    // Ornate Golden Mihrab Alcove & Stepped Minbar on North Qibla Wall
    const mihrabArch = new THREE.Mesh(new THREE.BoxGeometry(6.8, 10.2, 0.9), gold);
    mihrabArch.position.set(0, 5.1, -27.3);
    const mihrabRecess = new THREE.Mesh(new THREE.BoxGeometry(5.2, 8.8, 0.65), emerald);
    mihrabRecess.position.set(0, 4.5, -26.9);
    g.add(mihrabArch, mihrabRecess);
    for (let st = 0; st < 4; st++) {
      const stepBox = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.65 + st * 0.65, 1.2), marble);
      stepBox.position.set(6.2, (0.65 + st * 0.65) / 2, -23.5 - st * 1.15);
      const trimS = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.14, 1.25), gold);
      trimS.position.set(6.2, 0.65 + st * 0.65 + 0.05, -23.5 - st * 1.15);
      g.add(stepBox, trimS);
    }

    // Interior Marble Columns & Grand Golden Crystal Chandelier
    for (const [ix, iz] of [[-11, -18], [11, -18], [-11, -1], [11, -1]]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.78, 14.5, 16), marble);
      col.position.set(ix, 7.25, iz);
      const cCap = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.55, 1.7), gold);
      cCap.position.set(ix, 14.3, iz);
      g.add(col, cCap);
      this._addCollider(MOSQUE_POS.x + ix, MOSQUE_POS.z + iz, 1.6, 1.6, baseY + 15);
    }

    const chandLight = new THREE.PointLight(0xffe6b0, 3.0, 58, 1.15);
    chandLight.position.set(0, 11.4, -10);
    const chandRod = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 3.6, 8), gold);
    chandRod.position.set(0, 13.2, -10);
    const chandRingOuter = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.14, 10, 32), gold);
    chandRingOuter.rotation.x = Math.PI / 2;
    chandRingOuter.position.set(0, 11.2, -10);
    const chandRingInner = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.1, 8, 24), gold);
    chandRingInner.rotation.x = Math.PI / 2;
    chandRingInner.position.set(0, 10.4, -10);
    g.add(chandLight, chandRod, chandRingOuter, chandRingInner);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfff8d6 }));
      bulb.position.set(Math.cos(a) * 3.2, 11.45, -10 + Math.sin(a) * 3.2);
      g.add(bulb);
    }

    // Glowing Arched Windows on East/West/Front Walls
    for (const wz of [-20, -10, 0]) {
      for (const sx of [-22.15, 22.15]) {
        const wFrame = new THREE.Mesh(new THREE.BoxGeometry(0.35, 7.2, 3.6), gold);
        wFrame.position.set(sx, 7.8, wz);
        const wGlass = new THREE.Mesh(new THREE.BoxGeometry(0.42, 6.4, 2.9), glass);
        wGlass.position.set(sx, 7.8, wz);
        g.add(wFrame, wGlass);
      }
    }
    for (const fx of [-15.5, -10.5, 10.5, 15.5]) {
      const wFrame = new THREE.Mesh(new THREE.BoxGeometry(3.2, 6.8, 0.35), gold);
      wFrame.position.set(fx, 7.8, 8.2);
      const wGlass = new THREE.Mesh(new THREE.BoxGeometry(2.5, 6.0, 0.42), glass);
      wGlass.position.set(fx, 7.8, 8.2);
      g.add(wFrame, wGlass);
    }

    // Grand 5-Arch South Portico Arcade (z = +14.5)
    for (const ax of [-18, -11, -4.8, 4.8, 11, 18]) {
      const pBase = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.6, 1.6), marble);
      pBase.position.set(ax, 0.3, 14.5);
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 11.4, 16), marble);
      col.position.set(ax, 6.0, 14.5);
      col.castShadow = true;
      const cap = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.55, 1.5), gold);
      cap.position.set(ax, 11.8, 14.5);
      g.add(pBase, col, cap);
      this._addCollider(MOSQUE_POS.x + ax, MOSQUE_POS.z + 14.5, 1.5, 1.5, baseY + 12);
    }
    const porticoRoof = new THREE.Mesh(new THREE.BoxGeometry(39, 1.5, 8.0), marble);
    porticoRoof.position.set(0, 12.8, 11.8);
    porticoRoof.castShadow = true;
    const porticoTrim = new THREE.Mesh(new THREE.BoxGeometry(39.6, 0.6, 8.4), emerald);
    porticoTrim.position.set(0, 13.7, 11.8);
    const centerIwanArch = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.55, 10, 24, Math.PI), gold);
    centerIwanArch.position.set(0, 7.8, 14.6);
    g.add(porticoRoof, porticoTrim, centerIwanArch);

    // Emerald & Sculpted Gold Roof Cornice + Grand Central Ribbed Gold Dome
    const goldCornice = new THREE.Mesh(new THREE.BoxGeometry(45.8, 0.7, 37.8), gold);
    goldCornice.position.set(0, 15.6, -10);
    const emeraldParapet = new THREE.Mesh(new THREE.BoxGeometry(45.2, 1.5, 37.2), emerald);
    emeraldParapet.position.set(0, 16.5, -10);

    const drum = new THREE.Mesh(new THREE.CylinderGeometry(11.8, 12.6, 4.8, 24), marble);
    drum.position.set(0, 19.6, -10);
    const drumGoldBand = new THREE.Mesh(new THREE.CylinderGeometry(12.2, 12.2, 0.7, 24), gold);
    drumGoldBand.position.set(0, 21.8, -10);
    const mainDome = new THREE.Mesh(new THREE.SphereGeometry(11.8, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2), gold);
    mainDome.position.set(0, 22.0, -10);
    mainDome.castShadow = true;
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.34, 5.2, 10), gold);
    spire.position.set(0, 35.8, -10);
    for (const fy of [34.2, 35.4, 36.6]) {
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), gold);
      orb.position.set(0, fy, -10);
      g.add(orb);
    }
    const crescent = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.22, 8, 22, Math.PI * 1.35), gold);
    crescent.rotation.z = 0.6;
    crescent.position.set(0, 38.9, -10);
    g.add(goldCornice, emeraldParapet, drum, drumGoldBand, mainDome, spire, crescent);

    // 4 Corner Emerald & Gold Side Domes
    for (const [sx, sz] of [[-15, -21], [15, -21], [-15, 1], [15, 1]]) {
      const sBase = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.8, 1.2, 16), marble);
      sBase.position.set(sx, 17.6, sz);
      const sDome = new THREE.Mesh(new THREE.SphereGeometry(4.5, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), emeraldLight);
      sDome.position.set(sx, 18.2, sz);
      const sSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.16, 2.2, 8), gold);
      sSpire.position.set(sx, 23.6, sz);
      g.add(sBase, sDome, sSpire);
    }

    // 4 Majestic Multi-Tiered Marble & Gold Minarets
    for (const [mx, mz] of [[-29, -28], [29, -28], [-29, 32], [29, 32]]) {
      const mPedestal = new THREE.Mesh(new THREE.BoxGeometry(5.2, 4.5, 5.2), marble);
      mPedestal.position.set(mx, 2.25, mz);
      const mShaft = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 2.1, 29, 12), marble);
      mShaft.position.set(mx, 18.8, mz);
      mShaft.castShadow = true;
      const mBalc1 = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.1, 1.1, 12), gold);
      mBalc1.position.set(mx, 22.5, mz);
      const mBalc2 = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 1.85, 1.0, 12), gold);
      mBalc2.position.set(mx, 30.2, mz);
      const lantern = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 3.2, 8), glass);
      lantern.position.set(mx, 32.3, mz);
      const mCap = new THREE.Mesh(new THREE.ConeGeometry(1.75, 6.2, 12), gold);
      mCap.position.set(mx, 36.8, mz);
      const mCresc = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.12, 8, 16, Math.PI * 1.35), gold);
      mCresc.rotation.z = 0.6;
      mCresc.position.set(mx, 40.5, mz);
      g.add(mPedestal, mShaft, mBalc1, mBalc2, lantern, mCap, mCresc);
      this._addCollider(MOSQUE_POS.x + mx, MOSQUE_POS.z + mz, 5.2, 5.2, baseY + 42);
    }

    // Courtyard Palms & Lanterns
    for (const [px, pz] of [[-22, 26], [22, 26], [-24, 36], [24, 36]]) {
      this._addPalmTree(MOSQUE_POS.x + px, baseY, MOSQUE_POS.z + pz, 1.1);
    }

    const portalLight = new THREE.PointLight(0xfff1c2, 2.2, 65);
    portalLight.position.set(0, 13, 18);
    const mSign = this._makeSignSprite('ZITU ROYAL GRAND MOSQUE', '#fde047');
    mSign.scale.set(13.5, 3.1, 1);
    mSign.position.set(0, 16.2, 16.5);
    g.add(portalLight, mSign);

    this.scene.add(g);
    this.buildingRects.push({ x: MOSQUE_POS.x, z: MOSQUE_POS.z - 10, w: 46, d: 36 });
  }

  _buildAirport() {
    const tarmacMat = new THREE.MeshStandardMaterial({ map: this.asphaltTex, color: 0x1e293b, roughness: 0.85 });
    const whiteMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    const hangarMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.4, roughness: 0.4 });
    const poleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });
    const cabMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.85, roughness: 0.15 });

    for (const cg of this.cityGroups) {
      const { cx, cz, group: targetGrp, city } = cg;
      const g = new THREE.Group();
      const runway = new THREE.Mesh(new THREE.BoxGeometry(52, 0.18, 280), tarmacMat);
      runway.position.set(cx - 450, 0.05, cz + 260);
      runway.receiveShadow = true;
      g.add(runway);
      this.roadRects.push({ x: cx - 450, z: cz + 260, w: 52, l: 280 });

      for (let rz = 135; rz <= 385; rz += 22) {
        const dash = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.04, 11), whiteMat);
        dash.position.set(cx - 450, 0.16, cz + rz);
        g.add(dash);
      }

      const hangar = new THREE.Mesh(
        new THREE.CylinderGeometry(18, 18, 36, 16, 1, false, 0, Math.PI),
        hangarMat
      );
      hangar.rotation.z = Math.PI / 2;
      hangar.position.set(cx - 502, 0, cz + 210);
      hangar.castShadow = !this.lowPower && city.id === 'zitu_city';
      g.add(hangar);
      this._addCollider(cx - 502, cz + 210, 36, 36, 20);

      const towerPole = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.6, 24, 12), poleMat);
      towerPole.position.set(cx - 495, 12, cz + 310);
      towerPole.castShadow = !this.lowPower && city.id === 'zitu_city';
      const towerCab = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 5.0, 5.5, 12), cabMat);
      towerCab.position.set(cx - 495, 25.5, cz + 310);
      const apTitle = city.id === 'zitu_city' ? 'ZITU AIRPORT' : `${city.prefix} AIRPORT`;
      const sign = this._makeSignSprite(apTitle, '#c084fc');
      sign.position.set(cx - 495, 32, cz + 310);
      g.add(towerPole, towerCab, sign);
      this._addCollider(cx - 495, cz + 310, 10, 10, 30);

      targetGrp.add(g);
    }
  }

  _buildCity() {
    const palettes = [
      { color: '#1e3a5f', accent: '#38bdf8' },
      { color: '#b45309', accent: '#fbbf24' },
      { color: '#065f46', accent: '#34d399' },
      { color: '#27272a', accent: '#e6b83a' },
      { color: '#7c2d12', accent: '#fb923c' },
      { color: '#0f766e', accent: '#5eead4' },
      { color: '#d6b384', accent: '#b45309' },
      { color: '#312e81', accent: '#a78bfa' }
    ];

    const labels = new Map([
      ['80,-80', 'BHAI TOWERS'],
      ['-80,80', 'ZITU MOTORS'],
      ['80,80', 'GOLD EMPORIUM'],
      ['240,-80', 'SUNSET CLUB'],
      ['240,80', 'PALM SUITES'],
      ['400,-80', 'OCEAN VIEW'],
      ['-80,-240', 'ROYAL PLAZA'],
      ['240,240', 'MARINA MALL'],
      ['80,560', 'SOUTH HARBOR'],
      ['240,560', 'METRO BANK'],
      ['-440,560', 'CARGO PORT'],
      ['720,80', 'EAST FINANCIAL'],
      ['865,240', 'BAYFRONT PLAZA'],
      ['560,720', 'ZITU TECH PARK']
    ]);

    const facadeCache = new Map();
    const accCache = new Map();
    const getFacadeMat = (color, accent, floors) => {
      const key = `${color}_${accent}_${floors}`;
      if (!facadeCache.has(key)) {
        const tex = createBuildingFacadeTexture(color, accent, 7, floors);
        const mat = new THREE.MeshStandardMaterial({
          map: tex,
          emissiveMap: tex,
          emissive: new THREE.Color(0xffe0a3),
          emissiveIntensity: 0.06,
          roughness: 0.35,
          metalness: 0.25
        });
        facadeCache.set(key, mat);
        this._nightWindowMats.push(mat);
      }
      return facadeCache.get(key);
    };
    const getAccMat = (accent) => {
      if (!accCache.has(accent)) {
        accCache.set(accent, new THREE.MeshStandardMaterial({ color: accent, metalness: 0.72, roughness: 0.22 }));
      }
      return accCache.get(accent);
    };

    const colCenters = [-440, -240, -80, 80, 240, 400, 560, 720, 865];
    const rowCenters = [-400, -240, -80, 80, 240, 400, 560, 720, 880];
    const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);

    this.cityGroups.forEach((cg, cityIdx) => {
      const { cx: cxOffset, cz: czOffset, group: targetGrp, city } = cg;
      let idx = cityIdx * 3;
      for (const bx of colCenters) {
        for (const bz of rowCenters) {
          if (bx === -440 && bz < 560) continue;
          if (bx === -240 && bz === -400) continue;
          if (bx === 80 && bz === -400) continue;

          const pal = palettes[idx % palettes.length];
          idx++;
          const isNarrowEastCol = bx === 865;
          const offsets = isNarrowEastCol
            ? [[-22, -26, 36, 42, 32 + (idx % 5) * 9], [22, 28, 36, 42, 28 + (idx % 4) * 10]]
            : (idx % 2 === 0)
              ? [[-34, -26, 46, 44, 34 + (idx % 5) * 9], [34, 28, 44, 46, 28 + (idx % 4) * 10]]
              : [[-30, 28, 48, 42, 42 + (idx % 4) * 11], [32, -26, 44, 46, 30 + (idx % 5) * 8]];

          offsets.forEach(([ox, oz, w, d, h], subIdx) => {
            const cx = cxOffset + bx + ox;
            const cz = czOffset + bz + oz;
            const bGroup = new THREE.Group();
            const bodyMat = getFacadeMat(pal.color, pal.accent, Math.max(7, Math.floor(h / 3.4)));
            const accMat = getAccMat(pal.accent);

            const tower = new THREE.Mesh(unitBoxGeo, bodyMat);
            tower.scale.set(w, h, d);
            tower.position.y = h / 2;
            tower.castShadow = !this.lowPower && city.id === 'zitu_city';
            tower.receiveShadow = true;
            const crown = new THREE.Mesh(unitBoxGeo, accMat);
            crown.scale.set(w + 1.1, 1.8, d + 1.1);
            crown.position.y = h - 0.7;
            const penthouse = new THREE.Mesh(unitBoxGeo, bodyMat);
            penthouse.scale.set(w * 0.56, 3.6, d * 0.56);
            penthouse.position.y = h + 1.8;
            bGroup.add(tower, crown, penthouse);

            const key = `${bx},${bz}`;
            if (subIdx === 0 && labels.has(key)) {
              const title = cityIdx === 0 ? labels.get(key) : `${labels.get(key)} • ${city.prefix}`;
              const sign = this._makeSignSprite(title, '#ffe28a');
              sign.position.set(0, 7.2, d / 2 + 1.5);
              bGroup.add(sign);
            }

            bGroup.position.set(cx, 0, cz);
            targetGrp.add(bGroup);
            this._addCollider(cx, cz, w, d, h + 4);
            this.buildingRects.push({ x: cx, z: cz, w, d });
          });
        }
      }
    });
  }

  _buildCityMosques() {
    // Colossal Premium Grand Jamia Mosque on empty central-north block (-240, -400) inside ALL 10 CITIES
    const marbleMat = new THREE.MeshStandardMaterial({ map: this.marbleFineTex, color: 0xfbf7ee, roughness: 0.24, metalness: 0.06 });
    const deckMat = new THREE.MeshStandardMaterial({ map: this.marbleTex, color: 0xe6dac4, roughness: 0.3, metalness: 0.05 });
    const emeraldMat = new THREE.MeshStandardMaterial({ color: 0x059669, roughness: 0.28, metalness: 0.18 });
    const emeraldBrightMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.25, metalness: 0.22 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xe8bc42, metalness: 0.92, roughness: 0.14 });
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9, roughness: 0.08, metalness: 0.35, bumpMap: this.waterBump, bumpScale: 0.12
    });
    if (!this._mosqueLanternMat) {
      this._mosqueLanternMat = new THREE.MeshStandardMaterial({
        color: 0xfef08a,
        emissive: 0xfbbf24,
        emissiveIntensity: 0.45,
        roughness: 0.2
      });
    }
    const lanternMat = this._mosqueLanternMat;
    this._nightWindowMats.push(lanternMat);

    // Shared geometries across all 10 City Grand Mosques
    const terraceGeo = new THREE.BoxGeometry(118, 1.2, 98);
    const stepGeo = new THREE.BoxGeometry(36, 0.45, 7.5);
    const hallGeo = new THREE.BoxGeometry(74, 22, 52);
    const corniceGeo = new THREE.BoxGeometry(76.6, 1.4, 54.6);
    const parapetGeo = new THREE.BoxGeometry(75.4, 2.2, 53.4);
    const winBandGeo = new THREE.BoxGeometry(74.6, 4.6, 52.6);
    const iwanGeo = new THREE.BoxGeometry(20, 24, 6);
    const drumGeo = new THREE.CylinderGeometry(18.5, 19.6, 6.2, 24);
    const drumBandGeo = new THREE.CylinderGeometry(19.0, 19.0, 1.1, 24);
    const mainDomeGeo = new THREE.SphereGeometry(18.2, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2);
    const mainSpireGeo = new THREE.CylinderGeometry(0.22, 0.48, 7.5, 10);
    const orbGeo = new THREE.SphereGeometry(0.75, 10, 8);
    const crescentGeo = new THREE.TorusGeometry(2.1, 0.34, 8, 20, Math.PI * 1.35);
    const sideBaseGeo = new THREE.CylinderGeometry(10.2, 10.6, 2.2, 18);
    const sideDomeGeo = new THREE.SphereGeometry(10.0, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2);
    const sideSpireGeo = new THREE.CylinderGeometry(0.14, 0.28, 3.8, 8);
    const mPedGeo = new THREE.BoxGeometry(8.0, 6.2, 8.0);
    const mShaftGeo = new THREE.CylinderGeometry(2.1, 3.1, 44, 14);
    const mBalcGeo = new THREE.CylinderGeometry(3.8, 3.0, 1.4, 14);
    const mLanternGeo = new THREE.CylinderGeometry(1.85, 1.85, 4.8, 10);
    const mCapGeo = new THREE.ConeGeometry(2.6, 9.2, 12);
    const mCrescentGeo = new THREE.TorusGeometry(0.95, 0.16, 8, 14, Math.PI * 1.35);
    const hauzRimGeo = new THREE.CylinderGeometry(9.2, 9.8, 0.9, 28);
    const hauzWaterGeo = new THREE.CylinderGeometry(7.8, 7.8, 0.5, 28);

    for (const cg of this.cityGroups) {
      const { cx, cz, group: targetGrp, city } = cg;
      if (city.id === 'zitu_city') {
        // City 1 keeps Zitu Royal Grand Mosque beside Hilltop Mansion (no 2nd mosque here — add scenic Royal Palm Park instead)
        for (const [px, pz] of [[-230, -445], [-195, -445], [-230, -395], [-195, -395], [-230, -350], [-195, -350]]) {
          this._addPalmTree(px, 0, pz, 1.15, targetGrp);
        }
        continue;
      }
      const mx = cx - 240;
      const mz = cz - 400;
      const g = new THREE.Group();
      g.position.set(mx, 0, mz);

      const terrace = new THREE.Mesh(terraceGeo, deckMat);
      terrace.position.y = 0.6;
      terrace.receiveShadow = true;
      const steps = new THREE.Mesh(stepGeo, marbleMat);
      steps.position.set(0, 0.28, 51);
      g.add(terrace, steps);

      const hall = new THREE.Mesh(hallGeo, marbleMat);
      hall.position.set(0, 12.2, -16);
      hall.castShadow = !this.lowPower && city.id === 'zitu_city';
      hall.receiveShadow = true;
      const cornice = new THREE.Mesh(corniceGeo, goldMat);
      cornice.position.set(0, 23.6, -16);
      const parapet = new THREE.Mesh(parapetGeo, emeraldMat);
      parapet.position.set(0, 25.0, -16);
      const winBandLow = new THREE.Mesh(winBandGeo, lanternMat);
      winBandLow.position.set(0, 7.5, -16);
      const winBandHigh = new THREE.Mesh(winBandGeo, lanternMat);
      winBandHigh.position.set(0, 16.5, -16);
      const iwan = new THREE.Mesh(iwanGeo, goldMat);
      iwan.position.set(0, 13.2, 11.2);
      const iwanArch = new THREE.Mesh(new THREE.BoxGeometry(14, 17, 6.4), lanternMat);
      iwanArch.position.set(0, 10.2, 11.4);
      g.add(hall, cornice, parapet, winBandLow, winBandHigh, iwan, iwanArch);

      // Colossal Central Gold Dome + Crest
      const drum = new THREE.Mesh(drumGeo, marbleMat);
      drum.position.set(0, 29.0, -16);
      const drumBand = new THREE.Mesh(drumBandGeo, goldMat);
      drumBand.position.set(0, 32.0, -16);
      const mainDome = new THREE.Mesh(mainDomeGeo, goldMat);
      mainDome.position.set(0, 32.2, -16);
      mainDome.castShadow = !this.lowPower && city.id === 'zitu_city';
      const spire = new THREE.Mesh(mainSpireGeo, goldMat);
      spire.position.set(0, 53.0, -16);
      const orb = new THREE.Mesh(orbGeo, goldMat);
      orb.position.set(0, 52.0, -16);
      const crescent = new THREE.Mesh(crescentGeo, goldMat);
      crescent.rotation.z = 0.6;
      crescent.position.set(0, 57.6, -16);
      g.add(drum, drumBand, mainDome, spire, orb, crescent);

      // Flanking Emerald Domes
      for (const sx of [-26, 26]) {
        const sBase = new THREE.Mesh(sideBaseGeo, marbleMat);
        sBase.position.set(sx, 27.0, -16);
        const sDome = new THREE.Mesh(sideDomeGeo, emeraldBrightMat);
        sDome.position.set(sx, 28.0, -16);
        const sSpire = new THREE.Mesh(sideSpireGeo, goldMat);
        sSpire.position.set(sx, 39.2, -16);
        g.add(sBase, sDome, sSpire);
      }

      // 4 Sky-Piercing 66m Corner Minarets
      for (const [px, pz] of [[-50, -40], [50, -40], [-50, 40], [50, 40]]) {
        const ped = new THREE.Mesh(mPedGeo, marbleMat);
        ped.position.set(px, 4.2, pz);
        const shaft = new THREE.Mesh(mShaftGeo, marbleMat);
        shaft.position.set(px, 28.5, pz);
        shaft.castShadow = !this.lowPower && city.id === 'zitu_city';
        const b1 = new THREE.Mesh(mBalcGeo, goldMat);
        b1.position.set(px, 34.0, pz);
        const b2 = new THREE.Mesh(mBalcGeo, goldMat);
        b2.position.set(px, 46.5, pz);
        const lan = new THREE.Mesh(mLanternGeo, lanternMat);
        lan.position.set(px, 51.0, pz);
        const cap = new THREE.Mesh(mCapGeo, goldMat);
        cap.position.set(px, 57.8, pz);
        const mc = new THREE.Mesh(mCrescentGeo, goldMat);
        mc.rotation.z = 0.6;
        mc.position.set(px, 63.4, pz);
        g.add(ped, shaft, b1, b2, lan, cap, mc);
        this._addCollider(mx + px, mz + pz, 8.2, 8.2, 65);
      }

      // Courtyard Fountain (Wuzu Hauz) + Palms
      const hauzRim = new THREE.Mesh(hauzRimGeo, marbleMat);
      hauzRim.position.set(0, 1.55, 29);
      const hauzWat = new THREE.Mesh(hauzWaterGeo, waterMat);
      hauzWat.position.set(0, 1.85, 29);
      g.add(hauzRim, hauzWat);
      for (const [px, pz] of [[-32, 26], [32, 26], [-32, 38], [32, 38]]) {
        this._addPalmTree(mx + px, 1.2, mz + pz, 1.15, targetGrp);
      }

      const sign = this._makeSignSprite(`${city.prefix} GRAND JAMIA MOSQUE`, '#fde047');
      sign.scale.set(17, 3.8, 1);
      sign.position.set(0, 28.5, 13.5);
      g.add(sign);

      targetGrp.add(g);
      this._addCollider(mx, mz - 16, 74, 52, 58);
      this.buildingRects.push({ x: mx, z: mz - 16, w: 78, d: 56 });
    }
  }

  _buildCivicCampuses() {
    const winMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.12, metalness: 0.85, emissive: 0x93c5fd, emissiveIntensity: 0.2 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xe2c9a6, roughness: 0.42 });
    const tealHospMat = new THREE.MeshStandardMaterial({ color: 0x0e7490, roughness: 0.35 });
    const navyPoliceMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xe6b83a, metalness: 0.85, roughness: 0.2 });

    const brick = new THREE.MeshStandardMaterial({ color: 0xc2410c, roughness: 0.68 });
    const trim = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.45 });
    const hospBlue = new THREE.MeshStandardMaterial({ color: 0x67e8f9, roughness: 0.3 });
    const redCrossMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const stone = new THREE.MeshStandardMaterial({ color: 0xd6b384, roughness: 0.45 });
    const domeMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, metalness: 0.55, roughness: 0.3 });
    const blueMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.35 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 });

    for (const cg of this.cityGroups) {
      const { cx: ox, cz, group: targetGrp, city } = cg;
      const pfx = city.prefix;

      // 1. ROYAL SCHOOL at (ox + 80, cz - 400)
      {
        const g = new THREE.Group();
        const main = new THREE.Mesh(new THREE.BoxGeometry(56, 12, 22), brick);
        main.position.set(0, 6, -15);
        main.castShadow = !this.lowPower && city.id === 'zitu_city';
        main.receiveShadow = true;
        const roof = new THREE.Mesh(new THREE.BoxGeometry(58, 1.2, 24), trim);
        roof.position.set(0, 12.6, -15);
        const wingL = new THREE.Mesh(new THREE.BoxGeometry(14, 10, 18), brick);
        wingL.position.set(-21, 5, 4);
        const wingR = wingL.clone();
        wingR.position.x = 21;
        const clockTower = new THREE.Mesh(new THREE.BoxGeometry(7, 10, 7), trim);
        clockTower.position.set(0, 17, -15);
        const spire = new THREE.Mesh(new THREE.ConeGeometry(5.2, 6, 4), goldMat);
        spire.rotation.y = Math.PI / 4;
        spire.position.set(0, 25, -15);
        const wBand = new THREE.Mesh(new THREE.BoxGeometry(52, 2.8, 22.3), winMat);
        wBand.position.set(0, 7.2, -15);
        const wBandLow = wBand.clone();
        wBandLow.position.y = 3.2;
        const court = new THREE.Mesh(new THREE.BoxGeometry(28, 0.14, 16), new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.8 }));
        court.position.set(0, 0.08, 34);
        const courtLine = new THREE.Mesh(new THREE.BoxGeometry(26, 0.04, 14), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
        courtLine.position.set(0, 0.16, 34);
        const sign = this._makeSignSprite(`${pfx} ROYAL SCHOOL`, '#fb923c');
        sign.position.set(0, 15.5, -2);
        g.add(main, roof, wingL, wingR, clockTower, spire, wBand, wBandLow, court, courtLine, sign);
        g.position.set(ox + 80, 0, cz - 400);
        targetGrp.add(g);
        this._addCollider(ox + 80, cz - 415, 56, 22, 16);
        this._addCollider(ox + 59, cz - 396, 14, 18, 12);
        this._addCollider(ox + 101, cz - 396, 14, 18, 12);
        this.buildingRects.push({ x: ox + 80, z: cz - 415, w: 56, d: 22 });
      }

      // 2. GENERAL HOSPITAL at (ox + 240, cz - 560)
      {
        const g = new THREE.Group();
        const base = new THREE.Mesh(new THREE.BoxGeometry(62, 22, 32), tealHospMat);
        base.position.set(0, 11, 0);
        base.castShadow = !this.lowPower && city.id === 'zitu_city';
        base.receiveShadow = true;
        for (const fy of [5, 10.5, 16]) {
          const band = new THREE.Mesh(new THREE.BoxGeometry(62.4, 2.4, 32.4), winMat);
          band.position.y = fy;
          g.add(band);
        }
        const canopy = new THREE.Mesh(new THREE.BoxGeometry(20, 0.8, 10), hospBlue);
        canopy.position.set(0, 5.2, 20);
        for (const px of [-8, 8]) {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 5.2, 10), whiteMat);
          post.position.set(px, 2.6, 24);
          g.add(post);
        }
        const crossV = new THREE.Mesh(new THREE.BoxGeometry(1.8, 5.4, 0.4), redCrossMat);
        crossV.position.set(0, 18.5, 16.2);
        const crossH = new THREE.Mesh(new THREE.BoxGeometry(5.4, 1.8, 0.4), redCrossMat);
        crossH.position.set(0, 18.5, 16.2);
        const pad = new THREE.Mesh(new THREE.CylinderGeometry(7.5, 7.5, 0.25, 28), new THREE.MeshStandardMaterial({ color: 0x334155 }));
        pad.position.set(0, 22.15, 0);
        const padH1 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.05, 4.4), redCrossMat);
        padH1.position.set(-1.5, 22.3, 0);
        const padH2 = padH1.clone();
        padH2.position.x = 1.5;
        const padHBar = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.05, 0.8), redCrossMat);
        padHBar.position.set(0, 22.3, 0);
        const amb = new THREE.Group();
        const ambBody = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.2, 5.4), whiteMat);
        ambBody.position.y = 1.5;
        const ambStripe = new THREE.Mesh(new THREE.BoxGeometry(2.46, 0.45, 5.44), redCrossMat);
        ambStripe.position.y = 1.4;
        amb.add(ambBody, ambStripe);
        amb.position.set(-16, 0, 24);
        amb.rotation.y = Math.PI / 2;
        const sign = this._makeSignSprite(`${pfx} HOSPITAL`, '#ef4444');
        sign.position.set(0, 26.5, 16);
        g.add(base, canopy, crossV, crossH, pad, padH1, padH2, padHBar, amb, sign);
        g.position.set(ox + 240, 0, cz - 560);
        targetGrp.add(g);
        this._addCollider(ox + 240, cz - 560, 62, 32, 24);
        this.buildingRects.push({ x: ox + 240, z: cz - 560, w: 62, d: 32 });
      }

      // 3. CITY COLLEGE at (ox - 80, cz - 560)
      {
        const g = new THREE.Group();
        const hall = new THREE.Mesh(new THREE.BoxGeometry(66, 15, 28), stone);
        hall.position.set(0, 7.5, 0);
        hall.castShadow = !this.lowPower && city.id === 'zitu_city';
        hall.receiveShadow = true;
        for (const fy of [4.2, 9.6]) {
          const band = new THREE.Mesh(new THREE.BoxGeometry(66.4, 2.6, 28.4), winMat);
          band.position.y = fy;
          g.add(band);
        }
        const drum = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 9.5, 4.5, 20), stone);
        drum.position.set(0, 17.2, 0);
        const dome = new THREE.Mesh(new THREE.SphereGeometry(8.5, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), domeMat);
        dome.position.set(0, 19.4, 0);
        const portico = new THREE.Mesh(new THREE.BoxGeometry(20, 1.0, 7), stone);
        portico.position.set(0, 11.5, 17);
        for (const px of [-7, -2.5, 2.5, 7]) {
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 11, 14), stone);
          col.position.set(px, 5.5, 19);
          g.add(col);
        }
        const walkway = new THREE.Mesh(new THREE.BoxGeometry(10, 0.12, 36), new THREE.MeshStandardMaterial({ color: 0x9a3412 }));
        walkway.position.set(0, 0.06, 36);
        const sign = this._makeSignSprite(`${pfx} CITY COLLEGE`, '#38bdf8');
        sign.position.set(0, 29, 8);
        g.add(hall, drum, dome, portico, walkway, sign);
        g.position.set(ox - 80, 0, cz - 560);
        targetGrp.add(g);
        this._addCollider(ox - 80, cz - 560, 66, 28, 22);
        this.buildingRects.push({ x: ox - 80, z: cz - 560, w: 66, d: 28 });
      }

      // 4. POLICE HQ at (ox + 400, cz - 560) & FIRE STATION at (ox - 390, cz + 42)
      {
        const pg = new THREE.Group();
        const pBody = new THREE.Mesh(new THREE.BoxGeometry(46, 14, 24), navyPoliceMat);
        pBody.position.set(0, 7, 0);
        const pTrim = new THREE.Mesh(new THREE.BoxGeometry(46.6, 2.2, 24.6), blueMat);
        pTrim.position.y = 13.2;
        const pWin = new THREE.Mesh(new THREE.BoxGeometry(46.3, 3.0, 24.3), winMat);
        pWin.position.y = 7.5;
        const pSign = this._makeSignSprite(`${pfx} POLICE HQ`, '#60a5fa');
        pSign.position.set(0, 18, 12);
        pg.add(pBody, pTrim, pWin, pSign);
        pg.position.set(ox + 400, 0, cz - 560);
        targetGrp.add(pg);
        this._addCollider(ox + 400, cz - 560, 46, 24, 16);
        this.buildingRects.push({ x: ox + 400, z: cz - 560, w: 46, d: 24 });

        const fg = new THREE.Group();
        const fBody = new THREE.Mesh(new THREE.BoxGeometry(30, 10, 20), redMat);
        fBody.position.set(0, 5, 0);
        const fTrim = new THREE.Mesh(new THREE.BoxGeometry(30.6, 1.4, 20.6), whiteMat);
        fTrim.position.y = 9.8;
        const fDoor = new THREE.Mesh(new THREE.BoxGeometry(16, 5.5, 0.5), new THREE.MeshStandardMaterial({ color: 0x334155 }));
        fDoor.position.set(0, 2.75, -10.1);
        const fSign = this._makeSignSprite('FIRE STATION', '#f87171');
        fSign.position.set(0, 14, -10);
        fg.add(fBody, fTrim, fDoor, fSign);
        fg.position.set(ox - 390, 0, cz + 42);
        targetGrp.add(fg);
        this._addCollider(ox - 390, cz + 42, 30, 20, 12);
        this.buildingRects.push({ x: ox - 390, z: cz + 42, w: 30, d: 20 });
      }
    }
  }

  _buildHouses() {
    const westZs = [-235, -200, -125, -90, -55];
    const southXs = [-275, -210, -110, -45, 45, 110, 205, 270, 355, 415];
    this.cityGroups.forEach((cg, cityIdx) => {
      const { cx: ox, cz, group: targetGrp } = cg;
      let houseIdx = cityIdx * 20;
      for (const z of westZs) {
        this._addHouse(ox - 414, cz + z, Math.PI / 2, houseIdx++, targetGrp);
        this._addHouse(ox - 362, cz + z, -Math.PI / 2, houseIdx++, targetGrp);
      }
      for (const x of southXs) {
        this._addHouse(ox + x, cz + 996, Math.PI, houseIdx++, targetGrp);
      }
    });
  }

  _buildStreetLights() {
    // Premium Obsidian & Gold Roadside Streetlamps with Nighttime Warm Light Pools across ALL 10 Cities + Highways
    const sPool = this._shared;
    const poleGeo = sPool.lampPoleGeo;
    const armGeo = sPool.lampArmGeo;
    const bulbGeo = sPool.lampHeadGeo;
    const glowGeo = new THREE.PlaneGeometry(14, 14);
    glowGeo.rotateX(-Math.PI / 2);

    const dummy = new THREE.Object3D();
    const buildLampBatch = (lamps, parentGroup) => {
      if (lamps.length === 0) return;
      const poleInst = new THREE.InstancedMesh(poleGeo, sPool.lampPoleMat, lamps.length);
      const armInst = new THREE.InstancedMesh(armGeo, sPool.lampGoldMat, lamps.length);
      const bulbInst = new THREE.InstancedMesh(bulbGeo, sPool.lampBulbMat, lamps.length);
      const glowInst = new THREE.InstancedMesh(glowGeo, sPool.lampGlowMat, lamps.length);

      lamps.forEach((l, i) => {
        dummy.rotation.set(0, l.rot, 0);
        dummy.scale.set(1, 1, 1);
        dummy.position.set(l.x, 3.3, l.z);
        dummy.updateMatrix();
        poleInst.setMatrixAt(i, dummy.matrix);

        const ox = Math.cos(l.rot);
        const oz = -Math.sin(l.rot);
        dummy.position.set(l.x + ox * 0.78, 6.5, l.z + oz * 0.78);
        dummy.updateMatrix();
        armInst.setMatrixAt(i, dummy.matrix);

        dummy.position.set(l.x + ox * 1.48, 6.38, l.z + oz * 1.48);
        dummy.updateMatrix();
        bulbInst.setMatrixAt(i, dummy.matrix);

        dummy.rotation.set(0, 0, 0);
        dummy.position.set(l.x + ox * 2.2, 0.11, l.z + oz * 2.2);
        dummy.updateMatrix();
        glowInst.setMatrixAt(i, dummy.matrix);
      });

      for (const im of [poleInst, armInst, bulbInst, glowInst]) {
        im.instanceMatrix.needsUpdate = true;
        im.frustumCulled = false;
        parentGroup.add(im);
      }
    };

    // 1) Urban Avenue & Boulevard Streetlights for EVERY City (culled per city for 60 FPS)
    const nsAves = [-160, 0, 160, 320, 480, 640, 800];
    const ewBoulevards = [-640, -480, -320, -160, 0, 160, 320, 480, 640, 800, 960];
    for (const cg of this.cityGroups) {
      const { cx, cz, group: targetGrp } = cg;
      const cityLamps = [];
      for (const ax of nsAves) {
        for (let z = -608; z <= 928; z += 56) {
          if (Math.abs((z + 640) % 160) < 22 || Math.abs((z + 640) % 160) > 138) continue;
          const side = ((Math.round((z + 608) / 56)) % 2 === 0) ? 1 : -1;
          cityLamps.push({
            x: cx + ax + side * 9.5,
            z: cz + z,
            rot: side > 0 ? Math.PI : 0
          });
        }
      }
      for (const sz of ewBoulevards) {
        const minX = sz <= -480 ? -120 : (sz >= 480 ? -520 : -280);
        for (let x = minX; x <= 890; x += 64) {
          const mod = Math.abs((x + 640) % 160);
          if (mod < 22 || mod > 138) continue;
          const side = ((Math.round(x / 64)) % 2 === 0) ? 1 : -1;
          cityLamps.push({
            x: cx + x,
            z: cz + sz + side * 9.5,
            rot: side > 0 ? Math.PI / 2 : -Math.PI / 2
          });
        }
      }
      buildLampBatch(cityLamps, targetGrp);
    }

    // 2) Highway Roadside Streetlights along Trunk Corridors & Expressways
    const hwyLamps = [];
    for (const hx of [-3850, -3020, -2380, -1080, 480, 930]) {
      for (let z = -6000; z <= 7500; z += 150) {
        const inCityBand = _CITY_ROW_ZS.some((cz) => Math.abs(z - cz - 140) < 820) && (hx === 480 || hx === 930 || hx === -3020 || hx === -2380);
        if (inCityBand) continue;
        const nearInter = _GAP_Z_ROWS.some((gz) => Math.abs(z - gz) < 28);
        if (nearInter) continue;
        const side = (Math.round(z / 150) % 2 === 0) ? 1 : -1;
        hwyLamps.push({ x: hx + side * 8.6, z, rot: side > 0 ? Math.PI : 0 });
      }
    }
    for (const hz of _GAP_Z_ROWS) {
      for (let x = -3800; x <= 860; x += 150) {
        const nearInter = [-3850, -3020, -2380, -1650, -1080, -520, 0, 480].some((vx) => Math.abs(x - vx) < 28);
        if (nearInter) continue;
        const side = (Math.round(x / 150) % 2 === 0) ? 1 : -1;
        hwyLamps.push({ x, z: hz + side * 8.6, rot: side > 0 ? Math.PI / 2 : -Math.PI / 2 });
      }
    }
    buildLampBatch(hwyLamps, this.scene);
  }

  _buildCityCrowds() {
    // 180 animated pedestrians per city (1,800 city citizens across all 10 cities!) rendered in 7 InstancedMeshes per city
    const torsoGeo = new THREE.BoxGeometry(0.54, 0.72, 0.32);
    const headGeo = new THREE.SphereGeometry(0.21, 7, 6);
    const hairGeo = new THREE.CylinderGeometry(0.2, 0.21, 0.13, 7);
    const armGeo = new THREE.BoxGeometry(0.16, 0.6, 0.16);
    armGeo.translate(0, -0.25, 0);
    const legGeo = new THREE.BoxGeometry(0.17, 0.64, 0.17);
    legGeo.translate(0, -0.32, 0);

    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.72 });
    const skins = [0xd69e72, 0xc28458, 0xe8b896, 0x9c6644];
    const shirts = [0xef4444, 0x3b82f6, 0x10b981, 0xf59e0b, 0xec4899, 0x8b5cf6, 0x14b8a6, 0xf97316, 0xf8fafc, 0x1e293b, 0x0284c7, 0xe11d48];
    const pants = [0x1e293b, 0x334155, 0x0f172a, 0x4338ca, 0x1f2937];
    const hairColors = [0x18181b, 0x451a03, 0xf8fafc, 0xfacc15, 0x0f172a];

    const dummy = new THREE.Object3D();
    const tmpCol = new THREE.Color();

    this.cityGroups.forEach((cg, cityIdx) => {
      const { cx, cz, group: targetGrp } = cg;
      const peds = [];

      // 1) 110 Sidewalk Walkers along all avenues & boulevards (offset ±9.4m safely off road traffic)
      const nsAxes = [-160, 0, 160, 320, 480, 640, 800, 930];
      for (let i = 0; i < 60; i++) {
        const ax = nsAxes[i % nsAxes.length];
        const side = i % 2 === 0 ? 9.4 : -9.4;
        const zStart = -440 + ((i * 193) % 1100);
        const zSpan = 90 + (i % 5) * 35;
        peds.push({
          role: 'walk',
          ax: cx + ax + side,
          az: cz + zStart,
          bx: cx + ax + side,
          bz: cz + zStart + zSpan,
          t: (i * 0.17) % 1,
          dir: i % 2 === 0 ? 1 : -1,
          speed: 1.45 + (i % 4) * 0.25,
          phase: i * 1.1,
          x: cx + ax + side,
          z: cz + zStart,
          yaw: 0
        });
      }
      const ewAxes = [-480, -320, -160, 0, 160, 320, 480, 640, 800];
      for (let i = 0; i < 50; i++) {
        const sz = ewAxes[i % ewAxes.length];
        const side = i % 2 === 0 ? 9.4 : -9.4;
        const xStart = -260 + ((i * 167) % 950);
        const xSpan = 95 + (i % 4) * 30;
        peds.push({
          role: 'walk',
          ax: cx + xStart,
          az: cz + sz + side,
          bx: cx + xStart + xSpan,
          bz: cz + sz + side,
          t: (i * 0.23) % 1,
          dir: i % 2 === 0 ? 1 : -1,
          speed: 1.45 + (i % 3) * 0.25,
          phase: i * 0.9,
          x: cx + xStart,
          z: cz + sz + side,
          yaw: Math.PI / 2
        });
      }

      // 2) 24 Downtown Fountain Plaza Crowd (circling rim + corner chat clusters)
      for (let i = 0; i < 12; i++) {
        const a0 = (i / 12) * Math.PI * 2;
        const a1 = a0 + 0.55;
        const rad = 14.5 + (i % 3) * 1.4;
        peds.push({
          role: 'walk',
          ax: cx + Math.cos(a0) * rad,
          az: cz + Math.sin(a0) * rad,
          bx: cx + Math.cos(a1) * rad,
          bz: cz + Math.sin(a1) * rad,
          t: (i * 0.21) % 1,
          dir: i % 2 === 0 ? 1 : -1,
          speed: 1.3,
          phase: i * 0.7,
          x: cx + Math.cos(a0) * rad,
          z: cz + Math.sin(a0) * rad,
          yaw: a0
        });
      }
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + 0.2;
        const px = cx + Math.cos(a) * 15.8;
        const pz = cz + Math.sin(a) * 15.8;
        peds.push({
          role: 'chat',
          x: px,
          z: pz,
          yaw: Math.atan2(cx - px, cz - pz),
          phase: i * 1.4
        });
      }

      // 3) 18 Campus & Hospital Crowds (School, City College, General Hospital ER)
      const campusSpots = [
        [62, -372, 98, -372], [68, -366, 94, -366], [74, -376, 86, -376],
        [58, -380, 102, -380], [64, -362, 90, -362], [78, -370, 96, -370],
        [-102, -525, -58, -525], [-96, -518, -64, -518], [-90, -530, -70, -530],
        [-105, -522, -62, -522], [-88, -514, -68, -514], [-94, -528, -72, -528],
        [222, -526, 258, -526], [226, -520, 254, -520], [230, -530, 250, -530],
        [224, -524, 256, -524], [228, -516, 252, -516], [234, -528, 248, -528]
      ];
      campusSpots.forEach(([x0, z0, x1, z1], i) => {
        peds.push({
          role: i % 3 === 0 ? 'chat' : 'walk',
          ax: cx + x0,
          az: cz + z0,
          bx: cx + x1,
          bz: cz + z1,
          t: (i * 0.29) % 1,
          dir: i % 2 === 0 ? 1 : -1,
          speed: 1.5,
          phase: i * 1.2,
          x: cx + (x0 + x1) * 0.5,
          z: cz + z0,
          yaw: 0
        });
      });

      // 4) 18 Beach Boardwalk & Wooden Pier Visitors
      for (let i = 0; i < 8; i++) {
        const side = i % 2 === 0 ? -2.2 : 2.2;
        peds.push({
          role: 'walk',
          ax: cx + BEACH_X + 12,
          az: cz + side,
          bx: cx + BEACH_X + 102,
          bz: cz + side,
          t: (i * 0.13) % 1,
          dir: i % 2 === 0 ? 1 : -1,
          speed: 1.55,
          phase: i * 0.8,
          x: cx + BEACH_X + 20 + i * 9,
          z: cz + side,
          yaw: Math.PI / 2
        });
      }
      for (let i = 0; i < 10; i++) {
        const zBase = cz - 260 + i * 58;
        const bx = cx + BEACH_X + 8 + (i % 3) * 4;
        peds.push({
          role: 'walk',
          ax: bx,
          az: zBase,
          bx,
          bz: zBase + 60,
          t: (i * 0.2) % 1,
          dir: i % 2 === 0 ? 1 : -1,
          speed: 1.65,
          phase: i * 1.0,
          x: bx,
          z: zBase,
          yaw: 0
        });
      }

      // 5) 10 Suburb & Marina Residents
      for (let i = 0; i < 6; i++) {
        const sx = cx - 394 + (i % 2) * 12;
        const sz = cz - 220 + i * 32;
        peds.push({
          role: 'walk',
          ax: sx,
          az: sz,
          bx: sx,
          bz: sz + 42,
          t: (i * 0.25) % 1,
          dir: i % 2 === 0 ? 1 : -1,
          speed: 1.4,
          phase: i * 1.3,
          x: sx,
          z: sz,
          yaw: 0
        });
      }
      for (let i = 0; i < 4; i++) {
        const mx = cx - 140 + i * 95;
        peds.push({
          role: 'walk',
          ax: mx,
          az: cz + 986,
          bx: mx + 55,
          bz: cz + 986,
          t: (i * 0.3) % 1,
          dir: 1,
          speed: 1.4,
          phase: i * 1.5,
          x: mx,
          z: cz + 986,
          yaw: Math.PI / 2
        });
      }

      const n = peds.length;
      const torsoInst = new THREE.InstancedMesh(torsoGeo, whiteMat, n);
      const headInst = new THREE.InstancedMesh(headGeo, whiteMat, n);
      const hairInst = new THREE.InstancedMesh(hairGeo, whiteMat, n);
      const armLInst = new THREE.InstancedMesh(armGeo, whiteMat, n);
      const armRInst = new THREE.InstancedMesh(armGeo, whiteMat, n);
      const legLInst = new THREE.InstancedMesh(legGeo, whiteMat, n);
      const legRInst = new THREE.InstancedMesh(legGeo, whiteMat, n);

      peds.forEach((p, i) => {
        const seed = cityIdx * 211 + i;
        const shCol = shirts[seed % shirts.length];
        const skCol = skins[seed % skins.length];
        const ptCol = pants[seed % pants.length];
        const hrCol = hairColors[seed % hairColors.length];

        tmpCol.setHex(shCol);
        torsoInst.setColorAt(i, tmpCol);
        armLInst.setColorAt(i, tmpCol);
        armRInst.setColorAt(i, tmpCol);
        tmpCol.setHex(skCol);
        headInst.setColorAt(i, tmpCol);
        tmpCol.setHex(hrCol);
        hairInst.setColorAt(i, tmpCol);
        tmpCol.setHex(ptCol);
        legLInst.setColorAt(i, tmpCol);
        legRInst.setColorAt(i, tmpCol);

        this._posePedestrianInstances(p, i, 0, dummy, torsoInst, headInst, hairInst, armLInst, armRInst, legLInst, legRInst);
      });

      const meshes = [torsoInst, headInst, hairInst, armLInst, armRInst, legLInst, legRInst];
      for (const im of meshes) {
        im.instanceMatrix.needsUpdate = true;
        if (im.instanceColor) im.instanceColor.needsUpdate = true;
        im.frustumCulled = false;
        targetGrp.add(im);
      }

      this.cityCrowds.push({ cityIdx, cx, cz, peds, meshes });
    });
  }

  _posePedestrianInstances(p, i, swing, dummy, torsoInst, headInst, hairInst, armLInst, armRInst, legLInst, legRInst) {
    const yaw = p.yaw || 0;
    const cos = Math.cos(yaw);
    const sin = Math.sin(yaw);

    dummy.rotation.set(0, yaw, 0);
    dummy.scale.set(1, 1, 1);

    dummy.position.set(p.x, 1.03, p.z);
    dummy.updateMatrix();
    torsoInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(p.x, 1.56, p.z);
    dummy.updateMatrix();
    headInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(p.x, 1.72, p.z);
    dummy.updateMatrix();
    hairInst.setMatrixAt(i, dummy.matrix);

    dummy.rotation.order = 'YXZ';
    dummy.rotation.set(-swing * 0.65, yaw, 0);
    dummy.position.set(p.x - 0.37 * cos, 1.32, p.z + 0.37 * sin);
    dummy.updateMatrix();
    armLInst.setMatrixAt(i, dummy.matrix);

    dummy.rotation.set(swing * 0.65, yaw, 0);
    dummy.position.set(p.x + 0.37 * cos, 1.32, p.z - 0.37 * sin);
    dummy.updateMatrix();
    armRInst.setMatrixAt(i, dummy.matrix);

    dummy.rotation.set(swing, yaw, 0);
    dummy.position.set(p.x - 0.15 * cos, 0.66, p.z + 0.15 * sin);
    dummy.updateMatrix();
    legLInst.setMatrixAt(i, dummy.matrix);

    dummy.rotation.set(-swing, yaw, 0);
    dummy.position.set(p.x + 0.15 * cos, 0.66, p.z - 0.15 * sin);
    dummy.updateMatrix();
    legRInst.setMatrixAt(i, dummy.matrix);
    dummy.rotation.order = 'XYZ';
  }

  _addHouse(x, z, yaw, idx, targetGrp = this.scene) {
    const wallColors = [0xd97706, 0x0284c7, 0x059669, 0xbe185d, 0xea580c, 0x7c3aed, 0xb45309, 0x0f766e];
    const roofColors = [0x7c2d12, 0x1e293b, 0x451a03, 0x1e3a8a, 0x064e3b];

    const g = new THREE.Group();
    const wallMat = new THREE.MeshStandardMaterial({ color: wallColors[idx % wallColors.length], roughness: 0.62 });
    const roofMat = new THREE.MeshStandardMaterial({ color: roofColors[idx % roofColors.length], roughness: 0.72 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.4 });
    const winMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.12, metalness: 0.8, emissive: 0xfde68a, emissiveIntensity: 0.25 });

    const yard = new THREE.Mesh(new THREE.BoxGeometry(17, 0.08, 16), new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.9 }));
    yard.position.y = 0.04;
    const drive = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.1, 7), new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85 }));
    drive.position.set(3.5, 0.06, 8.2);

    const body = new THREE.Mesh(new THREE.BoxGeometry(13.5, 5.4, 10.5), wallMat);
    body.position.y = 2.7;
    body.castShadow = true;
    body.receiveShadow = true;

    const roof = new THREE.Mesh(new THREE.ConeGeometry(9.6, 3.6, 4), roofMat);
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1.08, 1, 0.86);
    roof.position.y = 7.2;
    roof.castShadow = true;

    const chimney = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.4, 1.1), new THREE.MeshStandardMaterial({ color: 0x7f1d1d }));
    chimney.position.set(-3.4, 7.6, -1.8);

    const porch = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.3, 2.2), trimMat);
    porch.position.set(-1.5, 0.2, 6.1);
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.7, 3.2, 0.25), new THREE.MeshStandardMaterial({ color: 0x451a03 }));
    door.position.set(-1.5, 1.75, 5.28);

    for (const wx of [-4.6, 1.8, 4.6]) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.6, 0.22), winMat);
      win.position.set(wx, 2.9, 5.26);
      g.add(win);
    }

    g.add(yard, drive, body, roof, chimney, porch, door);
    g.position.set(x, 0, z);
    g.rotation.y = yaw;
    targetGrp.add(g);

    const w = Math.abs(Math.cos(yaw)) > 0.5 ? 13.5 : 10.5;
    const d = Math.abs(Math.cos(yaw)) > 0.5 ? 10.5 : 13.5;
    this._addCollider(x, z, w, d, 9);
    this.buildingRects.push({ x, z, w, d });
  }

  _buildVillages() {
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0xd6b384, roughness: 0.45 });
    const whiteTrim = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.4 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xe6b83a, metalness: 0.88, roughness: 0.2 });
    const emeraldMat = new THREE.MeshStandardMaterial({ color: 0x059669, roughness: 0.35 });
    const mosqueWallMat = new THREE.MeshStandardMaterial({ color: 0xedd9b8, roughness: 0.35 });
    const brickMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.65 });
    const tealMat = new THREE.MeshStandardMaterial({ color: 0x0e7490, roughness: 0.4 });
    const redMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.8 });
    const winMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.12, metalness: 0.8, emissive: 0xfde68a, emissiveIntensity: 0.3 });
    const bazPadMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85 });
    const courtMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.72 });
    const pondWaterMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.1, metalness: 0.3, bumpMap: this.waterBump, bumpScale: 0.12 });
    const hayMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.85 });
    const cropMats = [
      new THREE.MeshStandardMaterial({ color: 0x65a30d, roughness: 0.9 }),
      new THREE.MeshStandardMaterial({ color: 0x84cc16, roughness: 0.9 }),
      new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.9 })
    ];
    const sharedWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.72 });
    const gateAccentMats = new Map();
    const roofPal = [0x9a3412, 0x1e3a8a, 0x065f46, 0x7c2d12, 0x334155, 0xb45309];
    const stallColors = [0xdc2626, 0x059669, 0xd97706, 0x0284c7, 0x9333ea, 0x16a34a, 0xe11d48, 0x0d9488];

    // Shared geometries across all 94 villages — featuring HUGE Premium Village Grand Masjids!
    const gatePillarGeo = new THREE.BoxGeometry(1.8, 9.2, 1.8);
    const gateBeamGeo = new THREE.BoxGeometry(22.4, 1.8, 1.8);
    const mPlinthGeo = new THREE.BoxGeometry(48, 0.85, 42);
    const mHallGeo = new THREE.BoxGeometry(34, 13.5, 26);
    const mTrimGeo = new THREE.BoxGeometry(35.2, 1.1, 27.2);
    const mWinGeo = new THREE.BoxGeometry(34.4, 3.2, 26.4);
    const mDrumGeo = new THREE.CylinderGeometry(9.4, 10.0, 3.2, 20);
    const mDomeGeo = new THREE.SphereGeometry(9.2, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2);
    const mSpireGeo = new THREE.CylinderGeometry(0.16, 0.3, 4.4, 8);
    const mSideDomeGeo = new THREE.SphereGeometry(4.2, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2);
    const minPedGeo = new THREE.BoxGeometry(3.8, 3.4, 3.8);
    const minShaftGeo = new THREE.CylinderGeometry(1.15, 1.65, 22, 10);
    const minBalcGeo = new THREE.CylinderGeometry(2.1, 1.7, 0.8, 10);
    const minLanternGeo = new THREE.CylinderGeometry(1.0, 1.0, 2.4, 8);
    const minCapGeo = new THREE.ConeGeometry(1.5, 4.8, 10);
    const mDoorGeo = new THREE.BoxGeometry(7.2, 7.8, 0.45);
    const vLanternMat = this._mosqueLanternMat || winMat;
    const scPadGeo = new THREE.BoxGeometry(46, 0.16, 34);
    const scBodyGeo = new THREE.BoxGeometry(34, 7.5, 15);
    const scRoofGeo = new THREE.BoxGeometry(35.6, 0.75, 16.4);
    const scWinGeo = new THREE.BoxGeometry(28, 2.1, 15.2);
    const scCourtGeo = new THREE.BoxGeometry(32, 0.18, 14);
    const clPadGeo = new THREE.BoxGeometry(32, 0.16, 26);
    const clBodyGeo = new THREE.BoxGeometry(22, 6.4, 14);
    const clRoofGeo = new THREE.BoxGeometry(23.2, 0.65, 15.2);
    const clCrossVGeo = new THREE.BoxGeometry(0.95, 2.9, 0.35);
    const clCrossHGeo = new THREE.BoxGeometry(2.9, 0.95, 0.35);
    const bazPadGeo = new THREE.BoxGeometry(62, 0.18, 48);
    const pondBankGeo = new THREE.BoxGeometry(54, 0.38, 38);
    const pondWaterGeo = new THREE.BoxGeometry(48, 0.42, 32);
    const cropBigGeo = new THREE.BoxGeometry(48, 0.25, 42);

    const cottageInstances = [];
    const stallInstances = [];
    const hayInstances = [];
    const lampInstances = [];

    VILLAGES.forEach((v, vIdx) => {
      const vg = new THREE.Group();
      vg.position.set(v.x, 0, v.z);
      this._treeClearZones.push({ x: v.x, z: v.z, r: 175 });

      if (!gateAccentMats.has(v.accent)) {
        gateAccentMats.set(v.accent, new THREE.MeshStandardMaterial({ color: v.accent, roughness: 0.4 }));
      }
      const gateBeamMat = gateAccentMats.get(v.accent);

      // 1. Grand Welcome Archway & Village Sign (South Entrance z = +142, clear of road x = ±7)
      const gateL = new THREE.Mesh(gatePillarGeo, brickMat);
      gateL.position.set(-10.2, 4.6, 142);
      const gateR = new THREE.Mesh(gatePillarGeo, brickMat);
      gateR.position.set(10.2, 4.6, 142);
      const gateBeam = new THREE.Mesh(gateBeamGeo, gateBeamMat);
      gateBeam.position.set(0, 9.8, 142);
      const sign = this._makeSignSprite(v.name.toUpperCase(), v.color);
      sign.scale.set(18, 4.2, 1);
      sign.position.set(0, 14.0, 142);
      vg.add(gateL, gateR, gateBeam, sign);
      this._addCollider(v.x - 10.2, v.z + 142, 2.0, 2.0, 10);
      this._addCollider(v.x + 10.2, v.z + 142, 2.0, 2.0, 10);

      // 2. Colossal Village Grand Mosque ("Obnek Boro Grameen Masjid") in NW Quadrant (-62, -58)
      const mg = new THREE.Group();
      mg.position.set(-62, 0, -58);
      const mPlinth = new THREE.Mesh(mPlinthGeo, stoneMat);
      mPlinth.position.y = 0.42;
      const mHall = new THREE.Mesh(mHallGeo, mosqueWallMat);
      mHall.position.set(0, 7.2, -2);
      mHall.castShadow = !this.lowPower && vIdx < 4;
      const mTrim = new THREE.Mesh(mTrimGeo, emeraldMat);
      mTrim.position.set(0, 14.3, -2);
      const mWinBand = new THREE.Mesh(mWinGeo, vLanternMat);
      mWinBand.position.set(0, 7.8, -2);
      const mDrum = new THREE.Mesh(mDrumGeo, stoneMat);
      mDrum.position.set(0, 16.0, -2);
      const mDome = new THREE.Mesh(mDomeGeo, goldMat);
      mDome.position.set(0, 17.5, -2);
      const mSpire = new THREE.Mesh(mSpireGeo, goldMat);
      mSpire.position.set(0, 28.4, -2);
      mg.add(mPlinth, mHall, mTrim, mWinBand, mDrum, mDome, mSpire);
      for (const sx of [-11.5, 11.5]) {
        const sDome = new THREE.Mesh(mSideDomeGeo, emeraldMat);
        sDome.position.set(sx, 14.8, -2);
        mg.add(sDome);
      }
      for (const [mx, mz] of [[-20, -17], [20, -17], [-20, 16], [20, 16]]) {
        const mPed = new THREE.Mesh(minPedGeo, stoneMat);
        mPed.position.set(mx, 2.0, mz);
        const minShaft = new THREE.Mesh(minShaftGeo, stoneMat);
        minShaft.position.set(mx, 14.4, mz);
        const minBalc = new THREE.Mesh(minBalcGeo, goldMat);
        minBalc.position.set(mx, 21.5, mz);
        const minLan = new THREE.Mesh(minLanternGeo, vLanternMat);
        minLan.position.set(mx, 25.5, mz);
        const minCap = new THREE.Mesh(minCapGeo, goldMat);
        minCap.position.set(mx, 29.0, mz);
        mg.add(mPed, minShaft, minBalc, minLan, minCap);
      }
      const mDoor = new THREE.Mesh(mDoorGeo, goldMat);
      mDoor.position.set(0, 4.4, 11.05);
      const mSign = this._makeSignSprite('GRAND VILLAGE MASJID', '#fde047');
      mSign.scale.set(12.5, 2.9, 1);
      mSign.position.set(0, 19.0, 12.2);
      mg.add(mDoor, mSign);
      vg.add(mg);
      this._addCollider(v.x - 62, v.z - 60, 35, 27, 22);
      this.buildingRects.push({ x: v.x - 62, z: v.z - 60, w: 48, d: 42 });

      // 3. Full Village School Campus (+54, -52) & Health Clinic Complex (+116, -46) in NE Quadrant
      const scPad = new THREE.Mesh(scPadGeo, stoneMat);
      scPad.position.set(54, 0.08, -52);
      const scBody = new THREE.Mesh(scBodyGeo, brickMat);
      scBody.position.set(54, 3.75, -58);
      scBody.castShadow = !this.lowPower && vIdx < 4;
      const scRoof = new THREE.Mesh(scRoofGeo, whiteTrim);
      scRoof.position.set(54, 7.85, -58);
      const scWin = new THREE.Mesh(scWinGeo, winMat);
      scWin.position.set(54, 4.1, -58);
      const scCourt = new THREE.Mesh(scCourtGeo, courtMat);
      scCourt.position.set(54, 0.14, -41);
      const scSign = this._makeSignSprite('PRIMARY SCHOOL', '#fbbf24');
      scSign.scale.set(9.8, 2.4, 1);
      scSign.position.set(54, 10.8, -50);
      vg.add(scPad, scBody, scRoof, scWin, scCourt, scSign);
      this._addCollider(v.x + 54, v.z - 58, 34, 15, 10);
      this.buildingRects.push({ x: v.x + 54, z: v.z - 58, w: 36, d: 17 });
      this._treeExcludeRects.push({ x: v.x + 54, z: v.z - 52, w: 50, d: 38 });

      const clPad = new THREE.Mesh(clPadGeo, stoneMat);
      clPad.position.set(116, 0.08, -46);
      const clBody = new THREE.Mesh(clBodyGeo, tealMat);
      clBody.position.set(116, 3.2, -48);
      clBody.castShadow = !this.lowPower && vIdx < 4;
      const clRoof = new THREE.Mesh(clRoofGeo, whiteTrim);
      clRoof.position.set(116, 6.7, -48);
      const clCrossV = new THREE.Mesh(clCrossVGeo, redMat);
      clCrossV.position.set(116, 4.2, -40.85);
      const clCrossH = new THREE.Mesh(clCrossHGeo, redMat);
      clCrossH.position.set(116, 4.2, -40.85);
      const clSign = this._makeSignSprite('HEALTH CLINIC', '#f87171');
      clSign.scale.set(7.6, 1.9, 1);
      clSign.position.set(116, 9.5, -41);
      vg.add(clPad, clBody, clRoof, clCrossV, clCrossH, clSign);
      this._addCollider(v.x + 116, v.z - 48, 22, 14, 9);
      this.buildingRects.push({ x: v.x + 116, z: v.z - 48, w: 26, d: 18 });
      this._treeExcludeRects.push({ x: v.x + 116, z: v.z - 46, w: 36, d: 30 });

      // 4. Grand Haat Bazar Plaza (-62, +56) with 8 Colorful Stalls in SW Quadrant
      const bazPad = new THREE.Mesh(bazPadGeo, bazPadMat);
      bazPad.position.set(-62, 0.09, 56);
      const bazSign = this._makeSignSprite('HAAT BAZAR', '#fb923c');
      bazSign.scale.set(10.2, 2.5, 1);
      bazSign.position.set(-62, 10.2, 32);
      vg.add(bazPad, bazSign);
      this._treeExcludeRects.push({ x: v.x - 62, z: v.z + 56, w: 68, d: 54 });

      for (let row = 0; row < 2; row++) {
        const sz = row === 0 ? 44 : 66;
        for (let col = 0; col < 4; col++) {
          const sx = -82 + col * 14;
          const si = row * 4 + col;
          stallInstances.push({
            x: v.x + sx,
            z: v.z + sz,
            color: stallColors[(si + vIdx) % stallColors.length]
          });
          this._addCollider(v.x + sx, v.z + sz, 8.6, 2.6, 5);
        }
      }

      // 5. Grand Village Pond (Pukur) in SW Quadrant (-64, +122)
      const pondBank = new THREE.Mesh(pondBankGeo, stoneMat);
      pondBank.position.set(-64, 0.14, 122);
      const pondWater = new THREE.Mesh(pondWaterGeo, pondWaterMat);
      pondWater.position.set(-64, 0.21, 122);
      const pondSign = this._makeSignSprite('VILLAGE PUKUR', '#38bdf8');
      pondSign.scale.set(8.2, 2.0, 1);
      pondSign.position.set(-64, 7.6, 103);
      vg.add(pondBank, pondWater, pondSign);
      this._treeExcludeRects.push({ x: v.x - 64, z: v.z + 122, w: 58, d: 42 });

      // 6. Expansive Rice, Mustard & Vegetable Crop Estates across Quadrants + Haystacks
      const cropSpecs = [
        [-124, -52, 0],
        [-124, -114, 1],
        [116, -112, 2],
        [-126, 56, 0],
        [118, 62, 1]
      ];
      cropSpecs.forEach(([fx, fz, mIdx]) => {
        const crop = new THREE.Mesh(cropBigGeo, cropMats[mIdx]);
        crop.position.set(fx, 0.1, fz);
        vg.add(crop);
        this._treeExcludeRects.push({ x: v.x + fx, z: v.z + fz, w: 52, d: 46 });
        hayInstances.push({ x: v.x + fx - 13, z: v.z + fz + 10 });
        if (mIdx !== 0) hayInstances.push({ x: v.x + fx + 12, z: v.z + fz - 10 });
      });

      // 7. 12 Spacious Village Cottages per Village (240 Batched Rural Homes!)
      const houseSpots = [
        [-38, -110, 0], [-64, -110, 0], [-86, -110, 0],
        [34, -110, 0], [56, -110, 0], [76, -110, 0],
        [-122, 110, 0], [-122, 134, 0],
        [38, 42, Math.PI], [68, 42, Math.PI],
        [38, 72, Math.PI], [68, 72, Math.PI]
      ];
      houseSpots.forEach(([hx, hz, hyaw], hi) => {
        cottageInstances.push({
          x: v.x + hx,
          z: v.z + hz,
          yaw: hyaw,
          wallColor: hi % 2 === 0 ? v.wall : 0xfef3c7,
          roofColor: roofPal[(vIdx + hi) % roofPal.length]
        });
        this._addCollider(v.x + hx, v.z + hz, 12.2, 9.6, 7.5);
        this.buildingRects.push({ x: v.x + hx, z: v.z + hz, w: 12.2, d: 9.6 });
      });

      // Collect Crossroads & Entrance Lamps for Instanced Rendering
      for (const [lx, lz, rot] of [
        [-11, -28, 0], [11, 28, Math.PI],
        [-28, 11, -Math.PI / 2], [28, -11, Math.PI / 2],
        [-12, 112, 0], [12, 112, Math.PI]
      ]) {
        lampInstances.push({ x: v.x + lx, z: v.z + lz, rot });
      }

      vg.visible = false;
      this.scene.add(vg);
      this.villageGroups.push({ vx: v.x, vz: v.z, group: vg });
    });

    const dummy = new THREE.Object3D();
    const tmpCol = new THREE.Color();

    // Batch all 240 Cottages into 3 InstancedMeshes
    if (cottageInstances.length > 0) {
      const bodyInst = new THREE.InstancedMesh(new THREE.BoxGeometry(12.2, 5.0, 9.6), sharedWhiteMat, cottageInstances.length);
      const roofInst = new THREE.InstancedMesh(new THREE.ConeGeometry(8.8, 3.2, 4), sharedWhiteMat, cottageInstances.length);
      const doorInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1.7, 3.0, 0.28), woodMat, cottageInstances.length);

      cottageInstances.forEach((c, i) => {
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.position.set(c.x, 2.5, c.z);
        dummy.updateMatrix();
        bodyInst.setMatrixAt(i, dummy.matrix);
        tmpCol.setHex(c.wallColor);
        bodyInst.setColorAt(i, tmpCol);

        dummy.rotation.set(0, Math.PI / 4, 0);
        dummy.scale.set(1.08, 1, 0.88);
        dummy.position.set(c.x, 6.5, c.z);
        dummy.updateMatrix();
        roofInst.setMatrixAt(i, dummy.matrix);
        tmpCol.setHex(c.roofColor);
        roofInst.setColorAt(i, tmpCol);

        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.position.set(c.x, 1.5, c.z + (Math.cos(c.yaw) >= 0 ? 4.85 : -4.85));
        dummy.updateMatrix();
        doorInst.setMatrixAt(i, dummy.matrix);
      });

      for (const im of [bodyInst, roofInst, doorInst]) {
        im.instanceMatrix.needsUpdate = true;
        if (im.instanceColor) im.instanceColor.needsUpdate = true;
        im.frustumCulled = false;
        this.scene.add(im);
      }
    }

    // Batch all 160 Haat Bazar Stalls into 2 InstancedMeshes
    if (stallInstances.length > 0) {
      const canopyInst = new THREE.InstancedMesh(new THREE.BoxGeometry(10.2, 0.48, 5.8), sharedWhiteMat, stallInstances.length);
      const counterInst = new THREE.InstancedMesh(new THREE.BoxGeometry(8.4, 1.35, 2.3), woodMat, stallInstances.length);

      stallInstances.forEach((s, i) => {
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.position.set(s.x, 3.6, s.z);
        dummy.updateMatrix();
        canopyInst.setMatrixAt(i, dummy.matrix);
        tmpCol.setHex(s.color);
        canopyInst.setColorAt(i, tmpCol);

        dummy.position.set(s.x, 0.68, s.z);
        dummy.updateMatrix();
        counterInst.setMatrixAt(i, dummy.matrix);
      });

      for (const im of [canopyInst, counterInst]) {
        im.instanceMatrix.needsUpdate = true;
        if (im.instanceColor) im.instanceColor.needsUpdate = true;
        im.frustumCulled = false;
        this.scene.add(im);
      }
    }

    // Batch all Village Haystacks into 1 InstancedMesh
    if (hayInstances.length > 0) {
      const hayInst = new THREE.InstancedMesh(new THREE.ConeGeometry(3.0, 3.8, 9), hayMat, hayInstances.length);
      hayInstances.forEach((h, i) => {
        dummy.rotation.set(0, (i * 0.7) % (Math.PI * 2), 0);
        dummy.scale.set(1, 1, 1);
        dummy.position.set(h.x, 1.9, h.z);
        dummy.updateMatrix();
        hayInst.setMatrixAt(i, dummy.matrix);
      });
      hayInst.instanceMatrix.needsUpdate = true;
      hayInst.frustumCulled = false;
      this.scene.add(hayInst);
    }

    // Batch all 120 Village Streetlamps into 3 InstancedMeshes
    if (lampInstances.length > 0) {
      const sPool = this._shared;
      const poleInst = new THREE.InstancedMesh(sPool.lampPoleGeo, sPool.lampPoleMat, lampInstances.length);
      const armInst = new THREE.InstancedMesh(sPool.lampArmGeo, sPool.lampPoleMat, lampInstances.length);
      const bulbInst = new THREE.InstancedMesh(sPool.lampHeadGeo, sPool.lampBulbMat, lampInstances.length);

      lampInstances.forEach((l, i) => {
        dummy.rotation.set(0, l.rot, 0);
        dummy.scale.set(1, 1, 1);
        dummy.position.set(l.x, 3.1, l.z);
        dummy.updateMatrix();
        poleInst.setMatrixAt(i, dummy.matrix);

        const ox = Math.cos(l.rot);
        const oz = -Math.sin(l.rot);
        dummy.position.set(l.x + ox * 0.65, 6.1, l.z + oz * 0.65);
        dummy.updateMatrix();
        armInst.setMatrixAt(i, dummy.matrix);

        dummy.position.set(l.x + ox * 1.25, 5.98, l.z + oz * 1.25);
        dummy.updateMatrix();
        bulbInst.setMatrixAt(i, dummy.matrix);
      });

      for (const im of [poleInst, armInst, bulbInst]) {
        im.instanceMatrix.needsUpdate = true;
        im.frustumCulled = false;
        this.scene.add(im);
      }
    }
  }

  _buildVillageNpcs() {
    // Shared low-poly geometries & materials for 240+ villagers (distance-culled per village for 60 FPS!)
    const bodyGeo = new THREE.BoxGeometry(0.56, 0.72, 0.34);
    const headGeo = new THREE.SphereGeometry(0.21, 8, 7);
    const armGeo = new THREE.BoxGeometry(0.17, 0.62, 0.17);
    armGeo.translate(0, -0.25, 0);
    const legGeo = new THREE.BoxGeometry(0.17, 0.62, 0.17);
    legGeo.translate(0, -0.28, 0);
    const hatGeo = new THREE.ConeGeometry(0.42, 0.22, 8);
    const capGeo = new THREE.CylinderGeometry(0.19, 0.2, 0.12, 8);
    const benchGeo = new THREE.BoxGeometry(4.2, 0.52, 1.0);
    const tableGeo = new THREE.BoxGeometry(1.1, 0.62, 0.9);
    const kettleGeo = new THREE.CylinderGeometry(0.14, 0.18, 0.26, 8);

    const skins = [0xd69e72, 0xc28458, 0xe8b896].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7 }));
    const shirts = [0xef4444, 0x3b82f6, 0x10b981, 0xf59e0b, 0xec4899, 0x8b5cf6, 0x14b8a6, 0xf97316, 0xf8fafc].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.72 }));
    const pants = [0x1e293b, 0x334155, 0x064e3b, 0x7c2d12, 0x4338ca].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 }));
    const hatMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.85 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 });
    const benchMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.8 });
    const metalMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.75, roughness: 0.25 });

    const makeVillager = (seed, opts = {}) => {
      const root = new THREE.Group();
      const torso = new THREE.Group();
      torso.position.y = 0.64;

      const chest = new THREE.Mesh(bodyGeo, shirts[seed % shirts.length]);
      chest.position.y = 0.36;
      const head = new THREE.Mesh(headGeo, skins[seed % skins.length]);
      head.position.y = 0.92;
      torso.add(chest, head);

      if (opts.strawHat) {
        const hat = new THREE.Mesh(hatGeo, hatMat);
        hat.position.y = 1.12;
        torso.add(hat);
      } else if (seed % 3 === 0) {
        const cap = new THREE.Mesh(capGeo, capMat);
        cap.position.y = 1.1;
        torso.add(cap);
      }

      const armL = new THREE.Mesh(armGeo, shirts[seed % shirts.length]);
      armL.position.set(-0.37, 0.65, 0);

      const armR = new THREE.Mesh(armGeo, shirts[seed % shirts.length]);
      armR.position.set(0.37, 0.65, 0);
      torso.add(armL, armR);

      const legL = new THREE.Mesh(legGeo, pants[seed % pants.length]);
      legL.position.set(-0.15, 0.64, 0);

      const legR = new THREE.Mesh(legGeo, pants[seed % pants.length]);
      legR.position.set(0.15, 0.64, 0);

      root.add(torso, legL, legR);
      return { root, torso, head, armL, armR, legL, legR };
    };

    VILLAGES.forEach((v, vIdx) => {
      const vg = new THREE.Group();
      vg.position.set(v.x, 0, v.z);
      const npcs = [];

      // Haat Bazar Adda Chai Benches & Tea Stalls (inside SW Bazar Plaza middle aisle z = 55)
      for (const bx of [-74, -48]) {
        const bench = new THREE.Mesh(benchGeo, benchMat);
        bench.position.set(bx, 0.26, 55);
        const teaStand = new THREE.Mesh(tableGeo, benchMat);
        teaStand.position.set(bx + 2.8, 0.31, 55);
        const kettle = new THREE.Mesh(kettleGeo, metalMat);
        kettle.position.set(bx + 2.8, 0.75, 55);
        vg.add(bench, teaStand, kettle);
      }

      // 1) 4 Sitting Villagers chatting ("bazar a bose adda dibe") on the 2 Bazar Chai Benches
      const seatSpots = [
        [-75.3, 55.05, 0.45],
        [-72.8, 54.95, -0.45],
        [-49.3, 55.05, 0.42],
        [-46.8, 54.95, -0.42]
      ];
      seatSpots.forEach(([sx, sz, syaw], i) => {
        const rig = makeVillager(vIdx * 13 + i);
        rig.root.position.set(sx, -0.1, sz);
        rig.root.rotation.y = syaw;
        rig.legL.rotation.x = -Math.PI / 2.15;
        rig.legR.rotation.x = -Math.PI / 2.15;
        vg.add(rig.root);
        npcs.push({ ...rig, role: 'sit', phase: vIdx * 0.8 + i * 1.6, baseYaw: syaw });
      });

      // 2) 4 Working Villagers ("kaj korbe"): 2 Crop Farmers + 2 Bazar Shopkeepers
      const workSpots = [
        [-118, -50, 0.6, true],
        [115, 60, -0.8, true],
        [-82, 41.2, 0, false],
        [-54, 63.2, 0, false]
      ];
      workSpots.forEach(([wx, wz, wyaw, isFarmer], i) => {
        const rig = makeVillager(vIdx * 13 + 4 + i, { strawHat: isFarmer });
        rig.root.position.set(wx, 0.12, wz);
        rig.root.rotation.y = wyaw;
        vg.add(rig.root);
        npcs.push({ ...rig, role: isFarmer ? 'farm' : 'vendor', phase: vIdx * 0.7 + i * 1.9, baseYaw: wyaw });
      });

      // 3) 4 Walking Villagers ("hatbe") strolling along Sidewalks, Courtyard & Lanes
      const walkRoutes = [
        { ax: 10.5, az: 126, bx: 10.5, bz: 26, speed: 1.75 },
        { ax: -42, az: -84, bx: -78, bz: -84, speed: 1.55 },
        { ax: -42, az: 84, bx: -84, bz: 84, speed: 1.65 },
        { ax: 38, az: 57, bx: 72, bz: 57, speed: 1.5 }
      ];
      walkRoutes.forEach((rt, i) => {
        const rig = makeVillager(vIdx * 13 + 8 + i);
        rig.root.position.set(rt.ax, 0, rt.az);
        vg.add(rig.root);
        npcs.push({
          ...rig,
          role: 'walk',
          rt,
          t: (i * 0.27) % 1,
          dir: i % 2 === 0 ? 1 : -1,
          phase: i * 1.3
        });
      });

      vg.visible = false;
      this.scene.add(vg);
      this.villageNpcGroups.push({ vx: v.x, vz: v.z, group: vg, npcs });
    });
  }

  _isSpotClearForTree(x, z) {
    if (x > BEACH_X - 4) return false;
    if (x >= -572 && x <= -400 && z >= -534 && z <= -368) return false; // Fortified Royal Estate
    for (const c of CITIES) {
      const rx = x - c.cx;
      const rz = z - c.cz;
      if (rx >= -590 && rx <= 1190 && rz >= -675 && rz <= 1040) {
        if (rx <= 965 || !c.isCoastal) return false;
      }
    }
    if (Math.hypot(x - MANSION_CENTER.x, z - MANSION_CENTER.z) < 92) return false;
    if (Math.hypot(x - MOSQUE_POS.x, z - MOSQUE_POS.z) < 88) return false;
    for (const cz of this._treeClearZones) {
      if (Math.abs(x - cz.x) < 90 && Math.abs(z - cz.z) < 90 && Math.hypot(x - cz.x, z - cz.z) < cz.r * 0.45) return false;
    }
    // O(1) spatial hash checks against roads & colliders across the 94-village, 10-city map
    const gx = Math.floor(x / 64);
    const gz = Math.floor(z / 64);
    for (let ox = -1; ox <= 1; ox++) {
      for (let oz = -1; oz <= 1; oz++) {
        const key = `${gx + ox},${gz + oz}`;
        const rList = this._roadGrid.get(key);
        if (rList) {
          for (const r of rList) {
            if (Math.abs(x - r.x) < r.w / 2 + 4.2 && Math.abs(z - r.z) < r.l / 2 + 4.2) return false;
          }
        }
        const cList = this._colliderGrid.get(key);
        if (cList) {
          for (const col of cList) {
            if (x >= col.minX - 4.0 && x <= col.maxX + 4.0 && z >= col.minZ - 4.0 && z <= col.maxZ + 4.0) return false;
          }
        }
      }
    }
    return true;
  }

  _buildWorldForests() {
    const shadeTrees = [];
    const palmTrees = [];

    const tryAddShade = (x, z, scale = 1.0) => {
      if (x < -4450 || x > BEACH_X - 8 || z < -6450 || z > 7850) return;
      if (this._isSpotClearForTree(x, z)) {
        shadeTrees.push({ x, z, y: getTerrainHeight(x, z), scale });
      }
    };
    const tryAddPalm = (x, z, scale = 1.0) => {
      if (x < -4450 || x > BEACH_X + 6 || z < -6450 || z > 7850) return;
      if (this._isSpotClearForTree(x, z)) {
        palmTrees.push({ x, z, y: getTerrainHeight(x, z), scale });
      }
    };

    // 1. Trees lining the North-South Intercity & Village Corridors
    for (const hx of [-3850, -3020, -2380, -1080, 480]) {
      for (let z = -6100; z <= 7600; z += 140) {
        tryAddShade(hx - 16, z, 1.15);
        tryAddPalm(hx + 16, z + 42, 1.1);
      }
    }
    for (const hz of _GAP_Z_ROWS) {
      for (let x = -3900; x <= 880; x += 130) {
        tryAddShade(x, hz - 16, 1.12);
        tryAddPalm(x + 40, hz + 16, 1.08);
      }
    }

    // 2. Village Orchards & Groves around all 94 Villages
    for (const v of VILLAGES) {
      for (let i = 0; i < 18; i++) {
        const ang = (i / 18) * Math.PI * 2;
        const rad = 172 + (i % 3) * 20;
        const tx = v.x + Math.cos(ang) * rad;
        const tz = v.z + Math.sin(ang) * rad;
        if (i % 3 === 0) tryAddPalm(tx, tz, 1.05 + (i % 3) * 0.14);
        else tryAddShade(tx, tz, 1.0 + (i % 4) * 0.18);
      }
      for (const [ox, oz] of [[64, 114], [48, 126], [80, 126], [-22, -126], [16, -126]]) {
        tryAddShade(v.x + ox, v.z + oz, 1.08);
      }
    }

    // 3. Countryside Woods & Foothills across the 16.8 km Mega Region
    for (let gx = -4300; gx <= 900; gx += 290) {
      for (let gz = -6400; gz <= 7700; gz += 290) {
        const seed = Math.abs(Math.sin(gx * 0.017 + gz * 0.031));
        const tx = gx + (seed - 0.5) * 115;
        const tz = gz + (Math.cos(gx * 0.023 - gz * 0.019) * 58);
        if (seed > 0.62) tryAddPalm(tx, tz, 1.0 + seed * 0.35);
        else tryAddShade(tx, tz, 0.95 + seed * 0.45);
      }
    }

    // 4. City Border Parks around all 10 Cities
    for (const c of CITIES) {
      for (let x = c.cx - 540; x <= c.cx + 880; x += 88) {
        tryAddShade(x, c.cz - 672, 1.1);
        tryAddPalm(x + 28, c.cz + 1024, 1.15);
      }
    }

    // Build 3 InstancedMeshes for all Shade Trees (1 draw call each -> 3 draw calls for 400+ trees!)
    const dummy = new THREE.Object3D();
    const greens = [0x15803d, 0x16a34a, 0x22c55e, 0x166534, 0x4d7c0f, 0x059669];
    const tmpCol = new THREE.Color();

    if (shadeTrees.length > 0) {
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b3e1d, roughness: 0.9 });
      const leafMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.78 });
      const trunkInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.32, 0.52, 4.4, 7), trunkMat, shadeTrees.length);
      const lowCrownInst = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(2.8, 1), leafMat, shadeTrees.length);
      const topCrownInst = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(2.1, 1), leafMat, shadeTrees.length);

      shadeTrees.forEach((t, i) => {
        const s = t.scale;
        dummy.rotation.set(0, (i * 1.1) % (Math.PI * 2), 0);
        dummy.position.set(t.x, t.y + 2.2 * s, t.z);
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        trunkInst.setMatrixAt(i, dummy.matrix);

        dummy.position.set(t.x, t.y + 5.1 * s, t.z);
        dummy.scale.set(s * 1.15, s * 0.9, s * 1.15);
        dummy.updateMatrix();
        lowCrownInst.setMatrixAt(i, dummy.matrix);

        dummy.position.set(t.x + 0.35 * s, t.y + 6.9 * s, t.z - 0.25 * s);
        dummy.scale.set(s * 0.95, s * 0.85, s * 0.95);
        dummy.updateMatrix();
        topCrownInst.setMatrixAt(i, dummy.matrix);

        tmpCol.setHex(greens[i % greens.length]);
        lowCrownInst.setColorAt(i, tmpCol);
        tmpCol.setHex(greens[(i + 2) % greens.length]);
        topCrownInst.setColorAt(i, tmpCol);

        this._addTreeCollider(t.x, t.z, 0.65 * s);
      });

      for (const im of [trunkInst, lowCrownInst, topCrownInst]) {
        im.instanceMatrix.needsUpdate = true;
        if (im.instanceColor) im.instanceColor.needsUpdate = true;
        im.frustumCulled = false;
        this.scene.add(im);
      }
    }

    // Build 2 InstancedMeshes for all Countryside/Village Palms (2 draw calls for 200+ palms!)
    if (palmTrees.length > 0) {
      const pTrunkMat = this._shared.palmTrunkMat;
      const pCrownMat = this._shared.palmLeafMat;
      const pTrunkInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.24, 0.44, 8.2, 7), pTrunkMat, palmTrees.length);
      const pCrownInst = new THREE.InstancedMesh(new THREE.ConeGeometry(3.4, 2.2, 7), pCrownMat, palmTrees.length);

      palmTrees.forEach((t, i) => {
        const s = t.scale;
        dummy.rotation.set(0.05, (i * 1.7) % (Math.PI * 2), 0.04);
        dummy.position.set(t.x, t.y + 4.1 * s, t.z);
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        pTrunkInst.setMatrixAt(i, dummy.matrix);

        dummy.rotation.set(0, (i * 1.7) % (Math.PI * 2), 0);
        dummy.position.set(t.x + 0.25 * s, t.y + 8.1 * s, t.z);
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        pCrownInst.setMatrixAt(i, dummy.matrix);

        this._addTreeCollider(t.x, t.z, 0.55 * s);
      });

      for (const im of [pTrunkInst, pCrownInst]) {
        im.instanceMatrix.needsUpdate = true;
        im.frustumCulled = false;
        this.scene.add(im);
      }
    }
  }

  _addTreeCollider(x, z, r) {
    const key = `${Math.floor(x / 40)},${Math.floor(z / 40)}`;
    if (!this._treeGrid.has(key)) this._treeGrid.set(key, []);
    this._treeGrid.get(key).push({ x, z, r });
  }

  _buildBillboards() {
    const loader = new THREE.TextureLoader();
    const tex = loader.load('zitu_bhai.jpg');
    tex.colorSpace = THREE.SRGBColorSpace;
    const postMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8, roughness: 0.3 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xe6b83a, metalness: 0.9, roughness: 0.18 });
    const artMat = new THREE.MeshBasicMaterial({ map: tex });
    const poleGeo = new THREE.CylinderGeometry(0.65, 0.9, 13, 12);
    const frameGeo = new THREE.BoxGeometry(20.6, 12.0, 0.8);
    const planeGeo = new THREE.PlaneGeometry(19.2, 10.8);

    const spots = [
      { x: 905, z: -100, ry: -Math.PI / 3 },
      { x: -138, z: -240, ry: Math.PI / 4 },
      { x: 540, z: 380, ry: -Math.PI / 4 }
    ];

    for (const cg of this.cityGroups) {
      const { cx, cz, group: targetGrp, city } = cg;
      for (const s of spots) {
        const bbGroup = new THREE.Group();
        const pole = new THREE.Mesh(poleGeo, postMat);
        pole.position.y = 6.5;
        const frame = new THREE.Mesh(frameGeo, goldMat);
        frame.position.y = 15.5;
        const art = new THREE.Mesh(planeGeo, artMat);
        art.position.set(0, 15.5, 0.45);
        const artBack = new THREE.Mesh(planeGeo, artMat);
        artBack.rotation.y = Math.PI;
        artBack.position.set(0, 15.5, -0.45);

        bbGroup.add(pole, frame, art, artBack);
        bbGroup.position.set(cx + s.x, 0, cz + s.z);
        bbGroup.rotation.y = s.ry;
        if (!this.lowPower && city.id === 'zitu_city') {
          bbGroup.traverse((m) => { if (m.isMesh) m.castShadow = true; });
        }
        targetGrp.add(bbGroup);
        this._addCollider(cx + s.x, cz + s.z, 2.5, 2.5, 22);
      }
    }
  }

  _buildTraffic() {
    const colors = [0xfef08a, 0x38bdf8, 0xfb7185, 0xa78bfa, 0x34d399, 0xf97316, 0xe2e8f0, 0x1e293b];
    const styles = ['sedan', 'bus', 'truck', 'suv', 'taxi', 'pickup', 'semi', 'van', 'coupe', 'school_bus'];
    const baseUrbanLoops = [
      { pts: [[926, -636], [926, 956], [644, 956], [644, -636]], speed: 11.2, count: 6 },
      { pts: [[934, 956], [934, -636], [484, -636], [484, 956]], speed: 10.8, count: 6 },
      { pts: [[-156, -320], [-156, 320], [156, 320], [156, -320]], speed: 11.0, count: 6 },
      { pts: [[-316, -320], [-316, 320], [-164, 320], [-164, -320]], speed: 10.5, count: 5 },
      { pts: [[-156, -156], [476, -156], [476, -316], [-156, -316]], speed: 11.5, count: 5 },
      { pts: [[-156, 164], [476, 164], [476, 324], [-156, 324]], speed: 11.2, count: 5 },
      { pts: [[4, -476], [4, -32], [156, -32], [156, -476]], speed: 10.6, count: 4 },
      { pts: [[-4, 476], [-4, 32], [-156, 32], [-156, 476]], speed: 10.6, count: 4 },
      { pts: [[-316, 484], [476, 484], [476, 796], [-316, 796]], speed: 11.0, count: 5 },
      { pts: [[484, 324], [796, 324], [796, 956], [484, 956]], speed: 11.2, count: 5 }
    ];

    const loops = [];
    // Populate Urban Traffic Loops inside ALL 10 Full Cities
    CITIES.forEach((city, cityIdx) => {
      for (const src of baseUrbanLoops) {
        loops.push({
          pts: src.pts.map(([px, pz]) => [px + city.cx, pz + city.cz]),
          speed: src.speed,
          count: cityIdx === 0 ? src.count : Math.max(3, Math.floor(src.count * 0.6))
        });
      }
    });

    // Intercity & 94-Village Corridor Highway Loops (Buses, Semis, Cargo Trucks & Pickups)
    for (const hx of [-3850, -3020, -2380, -1080, 480, 930]) {
      loops.push({
        pts: [[hx - 3, -6050], [hx - 3, 7550], [hx + 3, 7550], [hx + 3, -6050]],
        speed: 15.5,
        count: 10
      });
    }
    for (const hz of _GAP_Z_ROWS) {
      loops.push({
        pts: [[-3850, hz - 3], [930, hz - 3], [930, hz + 3], [-3850, hz + 3]],
        speed: 14.8,
        count: 6
      });
    }

    loops.forEach((loop, idx) => {
      for (let k = 0; k < loop.count; k++) {
        const style = styles[(idx * 2 + k) % styles.length];
        const color = style === 'taxi' || style === 'school_bus' ? 0xfacc15
          : style === 'bus' ? (k % 2 === 0 ? 0x0284c7 : 0x059669)
          : style === 'semi' ? (k % 2 === 0 ? 0xb91c1c : 0x1e3a8a)
          : style === 'truck' ? 0xf8fafc
          : colors[(idx * 3 + k) % colors.length];
        const built = this._makeTrafficCar(style, color);
        this.scene.add(built.mesh);
        const startSeg = k % loop.pts.length;
        const startT = ((k * 0.19) % 0.8) + 0.08;
        const pA = loop.pts[startSeg];
        const pB = loop.pts[(startSeg + 1) % loop.pts.length];
        const x = pA[0] + (pB[0] - pA[0]) * startT;
        const z = pA[1] + (pB[1] - pA[1]) * startT;
        built.mesh.position.set(x, getTerrainHeight(x, z) + 0.06, z);
        this.trafficCars.push({
          isTraffic: true,
          spec: built.spec,
          mesh: built.mesh,
          wheels: built.wheels,
          riderAnchor: built.riderAnchor,
          halfLen: built.halfLen,
          halfWidth: built.halfWidth,
          pts: loop.pts,
          seg: startSeg,
          t: startT,
          maxSpeed: (style === 'bus' || style === 'school_bus' || style === 'truck' || style === 'semi') ? loop.speed * 0.85 : loop.speed,
          curSpeed: loop.speed * 0.85,
          yaw: Math.atan2(pB[0] - pA[0], pB[1] - pA[1])
        });
      }
    });
  }

  _makeTrafficCar(style, color) {
    const g = new THREE.Group();
    const sPool = this._shared;
    if (!sPool.trafficBodyMats.has(color)) {
      sPool.trafficBodyMats.set(color, new THREE.MeshStandardMaterial({ color, roughness: 0.28, metalness: 0.55 }));
    }
    const bodyMat = sPool.trafficBodyMats.get(color);
    const glassMat = sPool.trafficGlassMat;
    const trimMat = sPool.trafficTrimMat;
    const goldMat = sPool.trafficGoldMat;
    const wheelMat = sPool.trafficWheelMat;
    const rimMat = sPool.trafficRimMat;
    const hlMat = sPool.trafficHlMat;
    const tlMat = sPool.trafficTlMat;

    const wheels = [];
    const addWheelSet = (radius, width, coords) => {
      const key = `${radius}_${width}`;
      if (!sPool.trafficWheelGeos.has(key)) {
        const wGeo = new THREE.CylinderGeometry(radius, radius, width, 12);
        wGeo.rotateZ(Math.PI / 2);
        const rGeo = new THREE.CylinderGeometry(radius * 0.6, radius * 0.6, width + 0.02, 10);
        rGeo.rotateZ(Math.PI / 2);
        sPool.trafficWheelGeos.set(key, { wGeo, rGeo });
      }
      const { wGeo, rGeo } = sPool.trafficWheelGeos.get(key);
      for (const [wx, wz] of coords) {
        const steerPivot = new THREE.Group();
        steerPivot.position.set(wx, radius, wz);
        const spinPivot = new THREE.Group();
        spinPivot.add(new THREE.Mesh(wGeo, wheelMat), new THREE.Mesh(rGeo, rimMat));
        steerPivot.add(spinPivot);
        g.add(steerPivot);
        wheels.push({ steerPivot, spinPivot, isFront: wz > 0 });
      }
    };

    if (style === 'bus' || style === 'school_bus') {
      const isSchool = style === 'school_bus';
      const busL = isSchool ? 8.6 : 9.2;
      const lower = new THREE.Mesh(new THREE.BoxGeometry(2.45, 1.15, busL), bodyMat);
      lower.position.y = 1.08;
      lower.castShadow = true;
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.49, 0.22, busL + 0.04), isSchool ? trimMat : goldMat);
      stripe.position.y = 1.56;
      const glass = new THREE.Mesh(new THREE.BoxGeometry(2.38, 1.05, busL - 0.5), glassMat);
      glass.position.set(0, 2.15, 0.05);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(2.46, 0.22, busL - 0.05), bodyMat);
      roof.position.y = 2.78;
      const dest = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.22, 0.08), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      dest.position.set(0, 2.74, busL / 2);
      for (const sx of [-0.88, 0.88]) {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.16, 0.08), hlMat);
        hl.position.set(sx, 0.82, busL / 2 + 0.02);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.24, 0.08), tlMat);
        tl.position.set(sx, 0.88, -busL / 2 - 0.02);
        g.add(hl, tl);
      }
      addWheelSet(0.52, 0.34, [[-1.24, busL * 0.32], [1.24, busL * 0.32], [-1.24, -busL * 0.32], [1.24, -busL * 0.32]]);
      const riderAnchor = new THREE.Object3D();
      riderAnchor.position.set(-0.6, 1.1, busL * 0.33);
      g.add(lower, stripe, glass, roof, dest, riderAnchor);
      return {
        mesh: g,
        wheels,
        riderAnchor,
        halfLen: busL / 2 + 0.15,
        halfWidth: 1.32,
        spec: {
          id: `npc_${style}`,
          bodyType: 'bus',
          name: isSchool ? 'Royal School Bus' : 'Zitu City Bus',
          category: 'car',
          typeLabel: 'Transit Bus',
          icon: '🚌',
          maxSpeed: 21,
          accel: 13.5,
          turnRate: 1.55
        }
      };
    }

    if (style === 'truck' || style === 'semi') {
      const isSemi = style === 'semi';
      const totalL = isSemi ? 9.6 : 8.2;
      const frame = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.34, totalL), trimMat);
      frame.position.y = 0.68;
      const cabZ = isSemi ? 2.8 : 2.5;
      const cab = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.2, 2.45), isSemi ? bodyMat : new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3 }));
      cab.position.set(0, 1.92, cabZ);
      cab.castShadow = true;
      const cabGlass = new THREE.Mesh(new THREE.BoxGeometry(2.24, 0.8, 2.49), glassMat);
      cabGlass.position.set(0, 2.34, cabZ + 0.05);
      const boxL = isSemi ? 5.8 : 5.0;
      const boxZ = isSemi ? -1.8 : -1.5;
      const box = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.65, boxL), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 }));
      box.position.set(0, 2.2, boxZ);
      box.castShadow = true;
      const boxBand = new THREE.Mesh(new THREE.BoxGeometry(2.54, 0.36, boxL - 0.1), isSemi ? goldMat : new THREE.MeshStandardMaterial({ color: 0x059669 }));
      boxBand.position.set(0, 2.25, boxZ);
      const frontZ = cabZ + 1.25;
      for (const sx of [-0.88, 0.88]) {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.16, 0.08), hlMat);
        hl.position.set(sx, 1.0, frontZ);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.2, 0.08), tlMat);
        tl.position.set(sx, 0.9, -totalL / 2 - 0.02);
        const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.5, 8), rimMat);
        stack.position.set(sx * 1.38, 2.3, cabZ - 1.15);
        g.add(hl, tl, stack);
      }
      const wCoords = isSemi
        ? [[-1.25, 3.7], [1.25, 3.7], [-1.25, -1.2], [1.25, -1.2], [-1.25, -3.4], [1.25, -3.4]]
        : [[-1.22, 2.7], [1.22, 2.7], [-1.22, -2.5], [1.22, -2.5]];
      addWheelSet(0.52, 0.35, wCoords);
      const riderAnchor = new THREE.Object3D();
      riderAnchor.position.set(-0.55, 1.2, cabZ);
      g.add(frame, cab, cabGlass, box, boxBand, riderAnchor);
      return {
        mesh: g,
        wheels,
        riderAnchor,
        halfLen: totalL / 2 + 0.15,
        halfWidth: 1.32,
        spec: {
          id: `npc_${style}`,
          bodyType: style,
          name: isSemi ? 'Semi Hauler Truck' : 'Cargo Box Truck',
          category: 'car',
          typeLabel: 'Heavy Truck',
          icon: isSemi ? '🚛' : '🚚',
          maxSpeed: 22,
          accel: 13.5,
          turnRate: 1.5
        }
      };
    }

    if (style === 'pickup' || style === 'van') {
      const isPickup = style === 'pickup';
      const bodyL = isPickup ? 5.0 : 5.2;
      const bodyH = isPickup ? 0.92 : 1.75;
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, bodyH, bodyL), bodyMat);
      body.position.y = 0.45 + bodyH / 2;
      body.castShadow = true;
      if (isPickup) {
        const cab = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.78, 2.0), glassMat);
        cab.position.set(0, 1.72, 0.35);
        const roof = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.1, 1.85), bodyMat);
        roof.position.set(0, 2.15, 0.32);
        const roll = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.06, 8, 14, Math.PI), trimMat);
        roll.position.set(0, 1.4, -0.75);
        g.add(cab, roof, roll);
      } else {
        const win = new THREE.Mesh(new THREE.BoxGeometry(2.22, 0.68, 2.0), glassMat);
        win.position.set(0, 1.78, 1.45);
        const band = new THREE.Mesh(new THREE.BoxGeometry(2.24, 0.2, 4.9), goldMat);
        band.position.set(0, 1.15, -0.1);
        g.add(win, band);
      }
      for (const sx of [-0.76, 0.76]) {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.14, 0.08), hlMat);
        hl.position.set(sx, 0.85, bodyL / 2 + 0.02);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.18, 0.08), tlMat);
        tl.position.set(sx, 0.88, -bodyL / 2 - 0.02);
        g.add(hl, tl);
      }
      addWheelSet(0.46, 0.32, [[-1.12, 1.55], [1.12, 1.55], [-1.12, -1.55], [1.12, -1.55]]);
      const riderAnchor = new THREE.Object3D();
      riderAnchor.position.set(-0.45, 0.35, 0.15);
      g.add(body, riderAnchor);
      return {
        mesh: g,
        wheels,
        riderAnchor,
        halfLen: bodyL / 2 + 0.1,
        halfWidth: 1.2,
        spec: {
          id: `npc_${style}`,
          bodyType: style,
          name: isPickup ? 'Society 4x4 Pickup' : 'Delivery Van',
          category: 'car',
          typeLabel: isPickup ? '4x4 Pickup' : 'Commercial Van',
          icon: isPickup ? '🛻' : '🚐',
          maxSpeed: 24,
          accel: 16.0,
          turnRate: 1.85
        }
      };
    }

    const isSUV = style === 'suv';
    const isCoupe = style === 'coupe';

    const bodyH = isSUV ? 0.88 : isCoupe ? 0.58 : 0.68;
    const bodyL = isSUV ? 4.6 : 4.45;
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.12, bodyH, bodyL), bodyMat);
    body.position.y = 0.4 + bodyH / 2;
    body.castShadow = true;
    body.receiveShadow = true;

    const cabH = isSUV ? 0.72 : isCoupe ? 0.48 : 0.56;
    const cabL = isSUV ? 2.8 : isCoupe ? 1.85 : 2.2;
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.78, cabH, cabL), glassMat);
    cab.position.set(0, 0.4 + bodyH + cabH / 2 - 0.06, isSUV ? -0.3 : -0.15);
    cab.castShadow = true;

    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.08, cabL * 0.84), bodyMat);
    roof.position.set(0, 0.4 + bodyH + cabH - 0.04, isSUV ? -0.3 : -0.18);

    const fBump = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.22, 0.16), trimMat);
    fBump.position.set(0, 0.42, bodyL / 2 + 0.04);
    const rBump = fBump.clone();
    rBump.position.z = -bodyL / 2 - 0.04;

    for (const sx of [-0.74, 0.74]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.08), hlMat);
      hl.position.set(sx, 0.65, bodyL / 2 + 0.02);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.08), tlMat);
      tl.position.set(sx, 0.68, -bodyL / 2 - 0.02);
      g.add(hl, tl);
    }

    if (style === 'taxi') {
      const sign = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 0.18, 0.28),
        new THREE.MeshBasicMaterial({ color: 0xfef08a })
      );
      sign.position.set(0, 0.4 + bodyH + cabH + 0.08, 0);
      g.add(sign);
    }

    addWheelSet(0.4, 0.3, [[-1.06, 1.38], [1.06, 1.38], [-1.06, -1.38], [1.06, -1.38]]);
    const riderAnchor = new THREE.Object3D();
    riderAnchor.position.set(-0.4, 0.1, -0.15);
    g.add(body, cab, roof, fBump, rBump, riderAnchor);

    const names = { taxi: 'Yellow Taxi', suv: 'City SUV', coupe: 'City Coupe', sedan: 'City Sedan' };
    const spec = {
      id: `npc_${style}`,
      name: names[style] || 'City Car',
      category: 'car',
      typeLabel: 'Street Vehicle',
      icon: style === 'taxi' ? '🚕' : '🚗',
      maxSpeed: style === 'coupe' ? 27 : 24,
      accel: 16.5,
      turnRate: 2.0
    };
    return { mesh: g, wheels, riderAnchor, spec, halfLen: bodyL / 2, halfWidth: 1.12 };
  }

  _addPalmTree(x, y, z, scale = 1, targetGrp = this.scene) {
    const g = new THREE.Group();
    const trunkMat = this._shared.palmTrunkMat;
    const leafMat = this._shared.palmLeafMat;

    let curY = 0;
    let curX = 0;
    const segs = 4;
    const segH = (7.6 * scale) / segs;
    for (let s = 0; s < segs; s++) {
      const rBot = (0.42 - s * 0.05) * scale;
      const rTop = (0.37 - s * 0.05) * scale;
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, segH + 0.12, 8), trunkMat);
      curX += s * 0.14 * scale;
      curY += segH;
      seg.position.set(curX, curY - segH / 2, 0);
      seg.rotation.z = -s * 0.065;
      seg.castShadow = !this.lowPower;
      g.add(seg);
    }

    const crownPos = new THREE.Vector3(curX + 0.15 * scale, curY, 0);
    for (let layer = 0; layer < 2; layer++) {
      const count = 5;
      for (let i = 0; i < count; i++) {
        const angle = ((i + layer * 0.5) / count) * Math.PI * 2;
        const frondGroup = new THREE.Group();
        frondGroup.position.copy(crownPos);
        frondGroup.rotation.y = angle;

        const frond = new THREE.Mesh(new THREE.ConeGeometry(0.55 * scale, 4.2 * scale, 4), leafMat);
        frond.scale.set(1.2, 1, 0.16);
        frond.rotation.z = -Math.PI * (0.48 + layer * 0.16);
        frond.position.set(1.85 * scale, 0.25 - layer * 0.35, 0);
        frondGroup.add(frond);
        g.add(frondGroup);
      }
    }

    g.position.set(x, y, z);
    targetGrp.add(g);
    this._addCollider(x, z, 1.0, 1.0, y + 8);
  }

  _addStreetLamp(x, y, z, targetGrp = this.scene) {
    const g = new THREE.Group();
    const sPool = this._shared;
    const pole = new THREE.Mesh(sPool.lampPoleGeo, sPool.lampPoleMat);
    pole.position.y = 3.1;
    const arm = new THREE.Mesh(sPool.lampArmGeo, sPool.lampPoleMat);
    arm.position.set(0.65, 6.1, 0);
    const lamp = new THREE.Mesh(sPool.lampHeadGeo, sPool.lampBulbMat);
    lamp.position.set(1.25, 5.98, 0);
    g.add(pole, arm, lamp);
    g.position.set(x, y, z);
    targetGrp.add(g);
  }

  _makeGlowRing(color) {
    const mesh = new THREE.Mesh(
      new THREE.RingGeometry(1.6, 2.2, 36),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
    );
    mesh.rotation.x = -Math.PI / 2;
    return mesh;
  }

  _makeSignSprite(text, color = '#ffe28a') {
    const key = `${text}|${color}`;
    let mat = this._signTexCache.get(key);
    if (!mat) {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = 'rgba(14, 17, 26, 0.88)';
      ctx.roundRect(10, 14, 492, 100, 20);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 6;
      ctx.stroke();

      ctx.fillStyle = color;
      let fontSize = 40;
      ctx.font = `bold ${fontSize}px Segoe UI, sans-serif`;
      while (ctx.measureText(text).width > 450 && fontSize > 22) {
        fontSize -= 2;
        ctx.font = `bold ${fontSize}px Segoe UI, sans-serif`;
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 256, 66, 456);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      mat = new THREE.SpriteMaterial({ map: tex, transparent: true });
      this._signTexCache.set(key, mat);
    }
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(10.5, 2.6, 1);
    return sprite;
  }

  _addCollider(cx, cz, w, d, maxY) {
    const c = {
      minX: cx - w / 2,
      maxX: cx + w / 2,
      minZ: cz - d / 2,
      maxZ: cz + d / 2,
      maxY,
      _tag: 0
    };
    this.colliders.push(c);
    const x0 = Math.floor(c.minX / 64);
    const x1 = Math.floor(c.maxX / 64);
    const z0 = Math.floor(c.minZ / 64);
    const z1 = Math.floor(c.maxZ / 64);
    for (let gx = x0; gx <= x1; gx++) {
      for (let gz = z0; gz <= z1; gz++) {
        const key = `${gx},${gz}`;
        let list = this._colliderGrid.get(key);
        if (!list) {
          list = [];
          this._colliderGrid.set(key, list);
        }
        list.push(c);
      }
    }
  }

  setGateLocked(locked) {
    if (!this.mainGate) return;
    this.mainGate.locked = !!locked;
  }

  isInsideEstate(x, z) {
    return x >= -560.5 && x <= -410.5 && z >= -524.5 && z <= -377.5;
  }

  isBulletBlockedByEstate(x, y, z) {
    if (y > MANSION_HEIGHT + 7.8) return false;
    // Check 4 perimeter security walls + closed Main Gate
    if (Math.abs(x + 562) < 1.6 && z >= -527 && z <= -375) return true;
    if (Math.abs(x + 409) < 1.6 && z >= -527 && z <= -375) return true;
    if (Math.abs(z + 526) < 1.6 && x >= -563 && x <= -408) return true;
    if (Math.abs(z + 376) < 1.6 && x >= -563 && x <= -408) {
      const inGateGap = Math.abs(x + 460) < 7.0;
      if (!inGateGap) return true;
      if (this.mainGate && this.mainGate.collider.active) return true;
    }
    return false;
  }

  resolveSteppedCollision(fromX, y, fromZ, toX, toZ, radius = 0.8, isEnemy = false) {
    const dist = Math.hypot(toX - fromX, toZ - fromZ);
    const steps = Math.max(1, Math.min(8, Math.ceil(dist / 0.45)));
    let curX = fromX;
    let curZ = fromZ;
    for (let s = 1; s <= steps; s++) {
      const stepX = curX + (toX - fromX) / steps;
      const stepZ = curZ + (toZ - fromZ) / steps;
      const res = this.resolveCollision(stepX, y, stepZ, radius, isEnemy);
      curX = res.x;
      curZ = res.z;
    }
    return { x: curX, z: curZ };
  }

  resolveCollision(x, y, z, radius = 0.8, isEnemy = false) {
    let rx = Math.max(WORLD_MIN_X, Math.min(WORLD_MAX_X, x));
    let rz = Math.max(WORLD_MIN_Z, Math.min(WORLD_MAX_Z, z));

    const resolveBox = (c) => {
      if (y > c.maxY) return;
      const closestX = Math.max(c.minX, Math.min(rx, c.maxX));
      const closestZ = Math.max(c.minZ, Math.min(rz, c.maxZ));
      const dx = rx - closestX;
      const dz = rz - closestZ;
      const distSq = dx * dx + dz * dz;
      if (distSq < radius * radius) {
        const dist = Math.sqrt(distSq);
        if (dist > 0.0001) {
          const push = radius - dist;
          rx += (dx / dist) * push;
          rz += (dz / dist) * push;
        } else {
          const dl = Math.abs(rx - c.minX);
          const dr = Math.abs(c.maxX - rx);
          const dt = Math.abs(rz - c.minZ);
          const db = Math.abs(c.maxZ - rz);
          const m = Math.min(dl, dr, dt, db);
          if (m === dl) rx = c.minX - radius;
          else if (m === dr) rx = c.maxX + radius;
          else if (m === dt) rz = c.minZ - radius;
          else rz = c.maxZ + radius;
        }
      }
    };

    // O(1) Spatial Hash Collider Lookup (fast even across 10 cities & 94 villages)
    const nearby = [];
    const tag = ++this._colliderTag;
    const gx0 = Math.floor((rx - radius - 4) / 64);
    const gx1 = Math.floor((rx + radius + 4) / 64);
    const gz0 = Math.floor((rz - radius - 4) / 64);
    const gz1 = Math.floor((rz + radius + 4) / 64);
    for (let gx = gx0; gx <= gx1; gx++) {
      for (let gz = gz0; gz <= gz1; gz++) {
        const list = this._colliderGrid.get(`${gx},${gz}`);
        if (!list) continue;
        for (const c of list) {
          if (c._tag !== tag) {
            c._tag = tag;
            nearby.push(c);
          }
        }
      }
    }

    // Two solver passes guarantee zero corner/wall penetration for fast cars or Zitu Bhai
    for (let pass = 0; pass < 2; pass++) {
      for (const c of nearby) {
        resolveBox(c);
      }
      if (this.mainGate && (this.mainGate.collider.active || isEnemy)) {
        resolveBox(this.mainGate.collider);
      }
    }

    // Fast O(1) spatial hash check for 600+ instanced world trees
    if (this._treeGrid.size > 0 && y < 22) {
      const gx = Math.floor(rx / 40);
      const gz = Math.floor(rz / 40);
      for (let ox = -1; ox <= 1; ox++) {
        for (let oz = -1; oz <= 1; oz++) {
          const list = this._treeGrid.get(`${gx + ox},${gz + oz}`);
          if (!list) continue;
          for (const t of list) {
            const minD = radius + t.r;
            const dx = rx - t.x;
            const dz = rz - t.z;
            const distSq = dx * dx + dz * dz;
            if (distSq < minD * minD) {
              const dist = Math.sqrt(distSq) || 0.01;
              const push = minD - dist;
              rx += (dx / dist) * push;
              rz += (dz / dist) * push;
            }
          }
        }
      }
    }
    return { x: rx, z: rz };
  }

  resolveTrafficCollision(x, z, radius = 1.2) {
    let rx = x;
    let rz = z;
    for (const tc of this.trafficCars) {
      if (!tc.mesh.visible) continue;
      const tx = tc.mesh.position.x;
      const tz = tc.mesh.position.z;
      const dx = rx - tx;
      const dz = rz - tz;
      const sin = Math.sin(tc.yaw || 0);
      const cos = Math.cos(tc.yaw || 0);
      const localRight = dx * cos - dz * sin;
      const localFwd = dx * sin + dz * cos;
      const hw = tc.halfWidth || 1.15;
      const hl = tc.halfLen || 2.25;
      const clRight = Math.max(-hw, Math.min(hw, localRight));
      const clFwd = Math.max(-hl, Math.min(hl, localFwd));
      const dr = localRight - clRight;
      const df = localFwd - clFwd;
      const distSq = dr * dr + df * df;
      if (distSq < radius * radius) {
        const dist = Math.sqrt(distSq);
        let pushR = 0;
        let pushF = 0;
        if (dist > 0.0001) {
          const push = radius - dist;
          pushR = (dr / dist) * push;
          pushF = (df / dist) * push;
        } else {
          pushR = localRight >= 0 ? (hw + radius - localRight) : (-hw - radius - localRight);
        }
        rx += pushR * cos + pushF * sin;
        rz += -pushR * sin + pushF * cos;
      }
    }
    return { x: rx, z: rz };
  }

  update(dt, time, playerPos = null, vehicles = []) {
    this.signalCycleTime += dt;

    // Automatic Main Estate Gate control (opens cleanly ONLY for Zitu / vehicles in doorway; auto-closes when clear!)
    if (this.mainGate && playerPos) {
      const g = this.mainGate;
      const pDist = Math.hypot(playerPos.x - g.centerX, playerPos.z - g.centerZ);
      const zituNear = pDist < 14.5 && playerPos.y >= 13;
      let vehInDoorway = false;
      for (const v of vehicles) {
        const vp = v.mesh.position;
        if (Math.abs(vp.x - g.centerX) < 8.0 && Math.abs(vp.z - g.centerZ) < 4.5 && vp.y >= 13) {
          vehInDoorway = true;
          break;
        }
      }
      const shouldOpen = !g.locked && (zituNear || (g.openProgress > 0.35 && vehInDoorway));
      const target = shouldOpen ? 1 : 0;
      const step = dt * 2.2;
      if (g.openProgress < target) g.openProgress = Math.min(target, g.openProgress + step);
      else if (g.openProgress > target) g.openProgress = Math.max(target, g.openProgress - step);

      const slide = g.openProgress * 7.2;
      g.leftLeaf.position.x = -3.55 - slide;
      g.rightLeaf.position.x = 3.55 + slide;
      g.collider.active = g.openProgress < 0.78;
      g.statusMat.color.setHex(g.collider.active ? 0xef4444 : 0x22c55e);
    }
    const nsState = this.getSignalState('ns');
    const ewState = this.getSignalState('ew');

    // Update 6 shared traffic signal materials ONLY when signal state flips
    if (this.signalMats) {
      if (nsState !== this._lastNsState) {
        this._lastNsState = nsState;
        this.signalMats.ns.red.color.setHex(nsState === 'red' ? 0xff2b2b : 0x3f1212);
        this.signalMats.ns.yellow.color.setHex(nsState === 'yellow' ? 0xffd02b : 0x3f3312);
        this.signalMats.ns.green.color.setHex(nsState === 'green' ? 0x22ff66 : 0x123f1e);
      }
      if (ewState !== this._lastEwState) {
        this._lastEwState = ewState;
        this.signalMats.ew.red.color.setHex(ewState === 'red' ? 0xff2b2b : 0x3f1212);
        this.signalMats.ew.yellow.color.setHex(ewState === 'yellow' ? 0xffd02b : 0x3f3312);
        this.signalMats.ew.green.color.setHex(ewState === 'green' ? 0x22ff66 : 0x123f1e);
      }
    }

    // Keep sun shadow frustum centered around player (stepped on an 8m grid to avoid shadow shimmer)
    if (playerPos && this.sunLight) {
      const sx = Math.round(playerPos.x / 8) * 8;
      const sz = Math.round(playerPos.z / 8) * 8;
      if (sx !== this._lastSunX || sz !== this._lastSunZ) {
        this._lastSunX = sx;
        this._lastSunZ = sz;
        this.sunLight.position.set(sx + 145, 185, sz - 115);
        this.sunLight.target.position.set(sx, 0, sz);
        this.sunLight.target.updateMatrixWorld();
      }
    }

    if (this.waterMesh) {
      this.waterMesh.position.y = -0.45 + Math.sin(time * 1.3) * 0.12;
      if (this.waterBump) {
        this.waterBump.offset.x = time * 0.025;
        this.waterBump.offset.y = time * 0.018;
      }
    }

    // Advance Auto Day/Sunset/Night Cycle + center infinite sky/stars/moon & distance-cull 10 cities & 94 villages
    if (this.timeMode === 'auto') {
      this._cyclePhase = (this._cyclePhase + dt * 0.014) % 1;
      this._applyAtmosphere(this._cyclePhase, false);
    }

    if (playerPos) {
      if (this.skyMesh) this.skyMesh.position.set(playerPos.x, 0, playerPos.z);
      if (this.starField) this.starField.position.set(playerPos.x, 0, playerPos.z);
      if (this.sunDisc) this.sunDisc.position.set(playerPos.x + 780, 620, playerPos.z - 640);
      if (this.moonMesh) this.moonMesh.position.set(playerPos.x - 720, 620, playerPos.z - 640);
      for (const cg of this.cityGroups) {
        cg.group.visible = Math.abs(playerPos.x - cg.cx) < 2150 && Math.abs(playerPos.z - cg.cz) < 2250;
      }
      for (const vg of this.villageGroups) {
        const dx = vg.vx - playerPos.x;
        const dz = vg.vz - playerPos.z;
        vg.group.visible = (dx * dx + dz * dz) < (950 * 950);
      }

      // Animate & distance-cull dense City Crowds (1,800 citizens across 10 cities; updates within 240m)
      if (this.cityCrowds.length > 0) {
        if (!this._pedDummy) this._pedDummy = new THREE.Object3D();
        const dummy = this._pedDummy;
        for (const crowd of this.cityCrowds) {
          if (Math.abs(playerPos.x - crowd.cx) > 2150 || Math.abs(playerPos.z - crowd.cz) > 2250) continue;
          const [torsoInst, headInst, hairInst, armLInst, armRInst, legLInst, legRInst] = crowd.meshes;
          let updated = false;
          for (let i = 0; i < crowd.peds.length; i++) {
            const p = crowd.peds[i];
            if (p.role === 'walk') {
              const pdx = p.x - playerPos.x;
              const pdz = p.z - playerPos.z;
              if ((pdx * pdx + pdz * pdz) > (240 * 240)) continue;
              const segLen = Math.hypot(p.bx - p.ax, p.bz - p.az) || 1;
              p.t += (p.dir * p.speed * dt) / segLen;
              if (p.t >= 1) { p.t = 1; p.dir = -1; }
              else if (p.t <= 0) { p.t = 0; p.dir = 1; }
              p.x = p.ax + (p.bx - p.ax) * p.t;
              p.z = p.az + (p.bz - p.az) * p.t;
              p.yaw = Math.atan2((p.bx - p.ax) * p.dir, (p.bz - p.az) * p.dir);
              const swing = Math.sin(time * 6.5 + p.phase) * 0.55;
              this._posePedestrianInstances(p, i, swing, dummy, torsoInst, headInst, hairInst, armLInst, armRInst, legLInst, legRInst);
              updated = true;
            } else {
              const pdx = p.x - playerPos.x;
              const pdz = p.z - playerPos.z;
              if ((pdx * pdx + pdz * pdz) > (180 * 180)) continue;
              const chatSwing = Math.sin(time * 3.1 + p.phase) * 0.22;
              this._posePedestrianInstances(p, i, chatSwing * 0.15, dummy, torsoInst, headInst, hairInst, armLInst, armRInst, legLInst, legRInst);
              updated = true;
            }
          }
          if (updated) {
            for (const im of crowd.meshes) im.instanceMatrix.needsUpdate = true;
          }
        }
      }
    }

    for (const cl of this.clouds) {
      cl.mesh.position.x += cl.speed * dt;
      if (cl.mesh.position.x > 2600) cl.mesh.position.x = -4600;
    }

    for (const it of this.interactables) {
      if (it.ring) {
        const s = 1 + Math.sin(time * 3.5) * 0.1;
        it.ring.scale.set(s, s, 1);
      }
    }

    // Animate & distance-cull villagers across all 94 villages (only nearest village within 260m runs on CPU/GPU)
    if (playerPos && this.villageNpcGroups.length > 0) {
      for (const vnpc of this.villageNpcGroups) {
        const dx = vnpc.vx - playerPos.x;
        const dz = vnpc.vz - playerPos.z;
        const inRange = (dx * dx + dz * dz) < (260 * 260);
        vnpc.group.visible = inRange;
        if (!inRange) continue;

        for (const n of vnpc.npcs) {
          const ph = time * 2.6 + n.phase;
          if (n.role === 'sit') {
            n.head.rotation.y = Math.sin(ph * 0.8) * 0.35;
            n.head.rotation.x = Math.sin(ph * 1.4) * 0.09;
            n.armR.rotation.x = -0.75 + Math.sin(ph * 1.3) * 0.28;
            n.armL.rotation.x = -0.45 + Math.cos(ph * 1.1) * 0.18;
          } else if (n.role === 'farm') {
            n.torso.rotation.x = 0.28 + Math.sin(ph * 1.2) * 0.18;
            n.armR.rotation.x = -0.8 + Math.sin(ph * 1.2) * 0.55;
            n.armL.rotation.x = -0.6 + Math.sin(ph * 1.2) * 0.45;
          } else if (n.role === 'vendor') {
            n.head.rotation.y = Math.sin(ph * 0.65) * 0.28;
            n.armR.rotation.x = -0.5 + Math.sin(ph * 1.1) * 0.35;
          } else if (n.role === 'walk') {
            const rt = n.rt;
            const segLen = Math.hypot(rt.bx - rt.ax, rt.bz - rt.az) || 1;
            n.t += (n.dir * rt.speed * dt) / segLen;
            if (n.t >= 1) {
              n.t = 1;
              n.dir = -1;
            } else if (n.t <= 0) {
              n.t = 0;
              n.dir = 1;
            }
            const wx = rt.ax + (rt.bx - rt.ax) * n.t;
            const wz = rt.az + (rt.bz - rt.az) * n.t;
            n.root.position.set(wx, 0, wz);
            const vx = (rt.bx - rt.ax) * n.dir;
            const vz = (rt.bz - rt.az) * n.dir;
            n.root.rotation.y = Math.atan2(vx, vz);

            const step = Math.sin(time * 6.5 + n.phase) * 0.55;
            n.legL.rotation.x = step;
            n.legR.rotation.x = -step;
            n.armL.rotation.x = -step * 0.65;
            n.armR.rotation.x = step * 0.65;
          }
        }
      }
    }

    // Distance-cull & simulate traffic within 680m so all 10 cities + highways stay 60 FPS
    const activeTraffic = [];
    for (const tc of this.trafficCars) {
      if (playerPos) {
        const pdx = tc.mesh.position.x - playerPos.x;
        const pdz = tc.mesh.position.z - playerPos.z;
        const dSq = pdx * pdx + pdz * pdz;
        if (dSq > 680 * 680) {
          tc.mesh.visible = false;
          continue;
        }
        tc.mesh.visible = dSq < 560 * 560;
      }
      activeTraffic.push(tc);
    }

    for (const tc of activeTraffic) {
      const a = tc.pts[tc.seg];
      const b = tc.pts[(tc.seg + 1) % tc.pts.length];
      const dx = b[0] - a[0];
      const dz = b[1] - a[1];
      const segLen = Math.hypot(dx, dz) || 1;
      const dirX = dx / segLen;
      const dirZ = dz / segLen;
      const axis = Math.abs(dirZ) > Math.abs(dirX) ? 'ns' : 'ew';
      const mySignal = axis === 'ns' ? nsState : ewState;

      let blocked = false;
      const cx = tc.mesh.position.x;
      const cz = tc.mesh.position.z;

      // 1. Obey Traffic Lights when approaching an intersection stop line
      const myHalfLen = tc.halfLen || 2.25;
      if (mySignal !== 'green') {
        for (const sig of this.trafficSignals) {
          const sx = sig.x - cx;
          const sz = sig.z - cz;
          if (Math.abs(sx) > 24 || Math.abs(sz) > 24) continue;
          const along = sx * dirX + sz * dirZ;
          const perp = Math.abs(sx * -dirZ + sz * dirX);
          if (along > myHalfLen + 7.2 && along < myHalfLen + 17.5 && perp < 8.5) {
            blocked = true;
            break;
          }
        }
      }

      // 2. Yield to player / player vehicle ahead
      if (!blocked && playerPos) {
        const px = playerPos.x - cx;
        const pz = playerPos.z - cz;
        const along = px * dirX + pz * dirZ;
        const perp = Math.abs(px * -dirZ + pz * dirX);
        if (along > myHalfLen * 0.6 && along < myHalfLen + 7.5 && perp < 2.6 && playerPos.y < 3) {
          blocked = true;
        }
      }

      // 3. Yield to nearby active traffic vehicles ahead
      if (!blocked) {
        for (const other of activeTraffic) {
          if (other === tc) continue;
          const ox = other.mesh.position.x - cx;
          const oz = other.mesh.position.z - cz;
          const along = ox * dirX + oz * dirZ;
          const perp = Math.abs(ox * -dirZ + oz * dirX);
          const safeGap = myHalfLen + (other.halfLen || 2.25) + 4.0;
          if (along > 0.5 && along < safeGap && perp < 2.3) {
            blocked = true;
            break;
          }
        }
      }

      const targetSpd = blocked ? 0 : tc.maxSpeed;
      tc.curSpeed = THREE.MathUtils.lerp(tc.curSpeed, targetSpd, Math.min(1, dt * (blocked ? 6.5 : 2.5)));
      tc.t += (tc.curSpeed * dt) / segLen;
      if (tc.t >= 1) {
        tc.t -= 1;
        tc.seg = (tc.seg + 1) % tc.pts.length;
      }
      const na = tc.pts[tc.seg];
      const nb = tc.pts[(tc.seg + 1) % tc.pts.length];
      const x = na[0] + (nb[0] - na[0]) * tc.t;
      const z = na[1] + (nb[1] - na[1]) * tc.t;
      const y = getTerrainHeight(x, z);
      tc.mesh.position.set(x, y + 0.06, z);

      if (tc.mesh.visible) {
        const targetYaw = Math.atan2(nb[0] - na[0], nb[1] - na[1]);
        let yDiff = targetYaw - tc.yaw;
        while (yDiff > Math.PI) yDiff -= Math.PI * 2;
        while (yDiff < -Math.PI) yDiff += Math.PI * 2;
        tc.yaw += yDiff * Math.min(1, dt * 8);
        tc.mesh.rotation.y = tc.yaw;

        for (const w of tc.wheels) {
          w.spinPivot.rotation.x += tc.curSpeed * dt * 2.1;
        }
      }
    }
  }
}
