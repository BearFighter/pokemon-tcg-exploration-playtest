import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { MTLLoader } from 'three/addons/loaders/MTLLoader.js';

const fbxLoader = new FBXLoader();
const modelCache = new Map();

const REGIONS = [
  { id: 1, name: 'Pewter / Mt. Moon', season: 'Spring', leader: 'Brock (Rock)', leaderKey: 'brock', music: 'assets/audio/music/Easy Listening/Loop/EasyListening - Breeze Loop.wav', sky: 0xcfe8ff, fog: 0xd7ead8, ground: 0x7da86a, ring: 0xb7d89a,
    props: { trees: ['CommonTree_1.obj', 'CommonTree_4.obj', 'BirchTree_1.obj', 'BirchTree_3.obj'], bushes: ['Bush_1.obj', 'BushBerries_1.obj'], rocks: ['Rock_Moss_1.obj', 'Rock_Moss_2.obj', 'Rock_2.obj'], accents: ['Flowers.obj', 'Plant_1.obj', 'Plant_3.obj', 'Grass.obj'] } },
  { id: 2, name: 'Cerulean / Vermilion', season: 'Summer', leader: 'Misty (Water)', leaderKey: 'misty', music: 'assets/audio/music/Easy Listening/Loop/EasyListening - Lull Loop.wav', sky: 0xc9ecff, fog: 0xd9f0d6, ground: 0x7fb06b, ring: 0xb9ddb0,
    props: { trees: ['CommonTree_2.obj', 'CommonTree_5.obj', 'Willow_1.obj', 'PalmTree_1.obj', 'PalmTree_2.obj'], bushes: ['Bush_2.obj'], rocks: ['Rock_1.obj', 'Rock_2.obj'], accents: ['Flowers.obj', 'Plant_2.obj', 'Plant_4.obj', 'Grass_2.obj', 'Lilypad.obj'] }, coastline: true },
  { id: 3, name: 'Celadon / Rock Tunnel', season: 'Fall', leader: 'Erika (Grass)', leaderKey: 'erika', music: 'assets/audio/music/Easy Listening/Loop/EasyListening - Soothe Loop.wav', sky: 0xf2ddc2, fog: 0xe7d3b7, ground: 0x8b8a58, ring: 0xc9aa6a,
    props: { trees: ['CommonTree_Autumn_1.obj', 'CommonTree_Autumn_3.obj', 'BirchTree_Autumn_2.obj', 'PineTree_Autumn_1.obj', 'CommonTree_Dead_1.obj'], bushes: ['Bush_1.obj'], rocks: ['Rock_Moss_2.obj', 'Rock_Moss_4.obj', 'Rock_3.obj'], accents: ['WoodLog_Moss.obj', 'TreeStump.obj', 'Plant_1.obj', 'Grass_Short.obj'] } },
  { id: 4, name: 'Fuchsia / Lavender', season: 'Winter', leader: 'Koga (Poison)', leaderKey: 'koga', music: 'assets/audio/music/Easy Listening/Loop/EasyListening - Whisper Loop.wav', sky: 0xdbe7f2, fog: 0xe7eef5, ground: 0xd9e3ea, ring: 0xd2dde6,
    props: { trees: ['PineTree_Snow_1.obj', 'PineTree_Snow_4.obj', 'CommonTree_Snow_2.obj', 'BirchTree_Dead_Snow_1.obj', 'Willow_Dead_Snow_1.obj'], bushes: ['Bush_Snow_1.obj'], rocks: ['Rock_Snow_1.obj', 'Rock_Snow_2.obj', 'Rock_Snow_3.obj'], accents: ['TreeStump_Snow.obj', 'WoodLog_Snow.obj', 'Grass_Short.obj'] } },
  { id: 5, name: 'Saffron / Cinnabar / Viridian', season: 'Spring', leader: 'Giovanni (Ground)', leaderKey: 'giovanni', music: 'assets/audio/music/Easy Listening/Loop/EasyListening - Bliss Loop.wav', sky: 0xd8efff, fog: 0xdff0de, ground: 0x86ad6a, ring: 0xb8d68f,
    props: { trees: ['BirchTree_2.obj', 'Willow_3.obj', 'CommonTree_1.obj', 'CommonTree_5.obj'], bushes: ['BushBerries_2.obj', 'Bush_2.obj'], rocks: ['Rock_5.obj', 'Rock_6.obj', 'Rock_Moss_1.obj'], accents: ['Flowers.obj', 'Plant_3.obj', 'Plant_5.obj', 'Grass.obj', 'Cactus_2.obj', 'CactusFlower_1.obj'] }, cinnabarCactus: true },
  { id: 6, name: 'Indigo Plateau', season: 'Summer', leader: 'Elite 4 + Champion Blue', leaderKey: 'blue', music: 'assets/audio/music/Easy Listening/Loop/EasyListening - Radiant Loop.wav', sky: 0xc8e7ff, fog: 0xdaf2d8, ground: 0x78b064, ring: 0xb5e08a,
    props: { trees: ['Willow_1.obj', 'Willow_5.obj', 'CommonTree_2.obj', 'BirchTree_2.obj'], bushes: ['Bush_1.obj'], rocks: ['Rock_2.obj', 'Rock_3.obj'], accents: ['Flowers.obj', 'Plant_4.obj', 'Grass_2.obj', 'Grass.obj'] } }
];

// Visual template per node slot in the ring. Actual labels come from game location data.
const NODE_TEMPLATES = [
  { slot: 0, key: 'slot0', model: 'townlab',    art: 'pewtertown.jpeg' },
  { slot: 1, key: 'slot1', model: 'pokecenter', art: 'pokemoncenter.jpeg' },
  { slot: 2, key: 'slot2', model: 'tallgrass',  art: 'tallgrass.jpeg' },
  { slot: 3, key: 'slot3', model: 'cave',       art: 'dungeon.jpeg' },
  { slot: 4, key: 'slot4', model: 'tallgrass',  art: 'tallgrass.jpeg' },
  { slot: 5, key: 'slot5', model: 'pokegym',    art: 'gym.jpeg' }
];

const LOC_MODEL_PATHS = {
  pokecenter: 'assets/meshy/Meshy_AI_PokeCenterMiniature_20261222_image-to-3d-texture_fbx/Meshy_AI_PokeCenterMiniature_20261222_image-to-3d-texture_fbx/Meshy_AI_PokeCenterMiniature_20261222_image-to-3d-texture.fbx',
  pokegym:    'assets/meshy/Meshy_AI_PokeGymMiniature_20261222_image-to-3d-texture_fbx/Meshy_AI_PokeGymMiniature_20261222_image-to-3d-texture_fbx/Meshy_AI_PokeGymMiniature_20261222_image-to-3d-texture.fbx',
  cave:       'assets/meshy/Meshy_AI_CaveEntranceMiniature_20261222_image-to-3d-texture_fbx/Meshy_AI_CaveEntranceMiniature_20261222_image-to-3d-texture_fbx/Meshy_AI_CaveEntranceMiniature_20261222_image-to-3d-texture.fbx',
  townlab:    'assets/meshy/Meshy_AI_TownLabMiniature_20261222_image-to-3d-texture_fbx/Meshy_AI_TownLabMiniature_20261222_image-to-3d-texture_fbx/Meshy_AI_TownLabMiniature_20261222_image-to-3d-texture.fbx',
  tallgrass:  'assets/meshy/Meshy_AI_TallGrassMiniature_20261222_image-to-3d-texture_fbx/Meshy_AI_TallGrassMiniature_20261222_image-to-3d-texture_fbx/Meshy_AI_TallGrassMiniature_20261222_image-to-3d-texture.fbx'
};

const TRAINER_ALIASES = { trainer: 'red' };
function resolveTrainerKey(key){ return TRAINER_ALIASES[key] || key || 'ethan'; }
const TRAINER_MODEL_PATHS = {
  brock: 'assets/meshy/Meshy_AI_BrockGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_BrockGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_BrockGameMiniatureTextured_20261222_image-to-3d-texture.fbx',
  misty: 'assets/meshy/Meshy_AI_MistyGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_MistyGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_MistyGameMiniatureTextured_20261222_image-to-3d-texture.fbx',
  erika: 'assets/meshy/Meshy_AI_ErikaGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_ErikaGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_ErikaGameMiniatureTextured_20261222_image-to-3d-texture.fbx',
  koga: 'assets/meshy/Meshy_AI_KogaGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_KogaGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_KogaGameMiniatureTextured_20261222_image-to-3d-texture.fbx',
  giovanni: 'assets/meshy/Meshy_AI_GiovanniGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_GiovanniGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_GiovanniGameMiniatureTextured_20261222_image-to-3d-texture.fbx',
  bruno: 'assets/meshy/Meshy_AI_BrunoGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_BrunoGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_BrunoGameMiniatureTextured_20261222_image-to-3d-texture.fbx',
  agatha: 'assets/meshy/Meshy_AI_AgathaGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_AgathaGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_AgathaGameMiniatureTextured_20261222_image-to-3d-texture.fbx',
  lance: 'assets/meshy/Meshy_AI_LanceGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_LanceGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_LanceGameMiniatureTextured_20261222_image-to-3d-texture.fbx',
  blue: 'assets/meshy/Meshy_AI_BlueGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_BlueGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_BlueGameMiniatureTextured_20261222_image-to-3d-texture.fbx',
  lorelei: 'assets/meshy/Meshy_AI_LoreleiGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_LoreleiGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_LoreleiGameMiniatureTextured_20261222_image-to-3d-texture.fbx',
  red: 'assets/meshy/Meshy_AI_RedGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_RedGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_RedGameMiniatureTextured_20261222_image-to-3d-texture.fbx',
  ethan: 'assets/meshy/Meshy_AI_EthanGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_EthanGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_EthanGameMiniatureTextured_20261222_image-to-3d-texture.fbx',
  dawn: 'assets/meshy/Meshy_AI_DawnGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_DawnGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_DawnGameMiniatureTextured_20261222_image-to-3d-texture.fbx',
  serena: 'assets/meshy/Meshy_AI_SerenaGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_SerenaGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_SerenaGameMiniatureTextured_20261222_image-to-3d-texture.fbx'
};

const NATURE_BASE = 'assets/quaternius/Ultimate Nature Pack by Quaternius/OBJ/';

let scene, camera, renderer, controls, canvas;
let worldGroup = new THREE.Group();
let nodeGroup = new THREE.Group();
let propGroup = new THREE.Group();
let waterGroup = new THREE.Group();
let raycaster = new THREE.Raycaster();
let pointer = new THREE.Vector2();
let activeRegionId = 1;
let activeRegion = REGIONS[0];
let loadToken = 0;
let playerTrainerKey = 'ethan';
let playerMini = null;
let playerLocationId = null;
let locationIdBySlot = {}; // slot index -> game location id
let slotByLocationId = {};
let nodeMeshesBySlot = {};
let audio = null;
let musicPlaying = false;
let builtForRegionId = null;

function $(id){ return document.getElementById(id); }

function getGame(){ return window.gameApi || null; }
function getState(){ return getGame()?.state || null; }

function init() {
  canvas = $('scene3d');
  if (!canvas) return; // not on 3D page
  scene = new THREE.Scene();
  scene.add(worldGroup);
  worldGroup.add(propGroup);
  worldGroup.add(waterGroup);
  worldGroup.add(nodeGroup);

  camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / Math.max(1, canvas.clientHeight), 0.1, 300);
  camera.position.set(0, 16, 16);

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 0, 0);
  controls.enableDamping = true;
  controls.maxPolarAngle = Math.PI / 2.35;
  controls.minDistance = 10;
  controls.maxDistance = 34;

  const hemi = new THREE.HemisphereLight(0xfff6e6, 0x8a9a7a, 1.6);
  hemi.position.set(0, 30, 0); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff6dd, 1.8);
  sun.position.set(18, 28, 12); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -35; sun.shadow.camera.right = 35; sun.shadow.camera.top = 35; sun.shadow.camera.bottom = -35;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xddeeff, 0.6);
  fill.position.set(-16, 18, -10); scene.add(fill);

  const ground = new THREE.Mesh(new THREE.CircleGeometry(30, 96), new THREE.MeshStandardMaterial({ color: 0x7da86a, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; ground.name = 'ground'; worldGroup.add(ground);
  const ring = new THREE.Mesh(new THREE.RingGeometry(9.0, 9.8, 96), new THREE.MeshBasicMaterial({ color: 0xdcefd0, side: THREE.DoubleSide, transparent: true, opacity: 0.28 }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.02; ring.name = 'ring'; worldGroup.add(ring);

  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('resize', onResize);
  // Resize when game screen becomes visible
  const gs = document.getElementById('game-screen');
  if (gs) { new MutationObserver(() => { if (!gs.classList.contains('hidden')) { setTimeout(onResize, 50); setTimeout(onResize, 250); } }).observe(gs, { attributes:true, attributeFilter:['class'] }); }
  const ss = document.getElementById('startGameBtn');
  if (ss) ss.addEventListener('click', () => { setTimeout(onResize, 100); setTimeout(onResize, 400); setTimeout(()=>{ syncFromGameState(); }, 500); });
  const cont = document.getElementById('continueGameBtn');
  if (cont) cont.addEventListener('click', () => { setTimeout(onResize, 100); setTimeout(onResize, 400); setTimeout(()=>{ syncFromGameState(); }, 500); });
  bindUi();
  animate();

  // Wait for game state then build.
  waitForGameAndLoad();
}

function bindUi(){
  $('resetCamBtn3d')?.addEventListener('click', () => { controls.target.set(0,0,0); camera.position.set(0,16,16); controls.update(); });
  $('musicBtn3d')?.addEventListener('click', toggleMusic);
  $('endTurnBtnBar')?.addEventListener('click', () => { $('endTurnBtn')?.click(); syncContextHint(); });

  // Dock tabs
  document.querySelectorAll('.dock-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.dock-tab').forEach(t => t.classList.toggle('active', t === tab));
      const target = tab.dataset.panel;
      document.querySelectorAll('.dock-panel').forEach(p => p.classList.toggle('hidden', p.id !== target));
    });
  });

  // Sync deck visuals whenever DOM mutates (simple)
  const obs = new MutationObserver(() => syncDeckVisuals());
  const deckCount = $('deckCount');
  const discardCount = $('discardCount');
  if (deckCount) obs.observe(deckCount, { childList:true, characterData:true, subtree:true });
  if (discardCount) obs.observe(discardCount, { childList:true, characterData:true, subtree:true });
}

function waitForGameAndLoad(){
  const waitForTrainerPreviews = () => new Promise((resolve) => {
    if (window.__trainerPreviewsReady) return resolve();
    window.addEventListener('trainer-previews-ready', resolve, { once: true });
    setTimeout(resolve, 120000);
  });
  const start = async () => {
    // Let trainer mini previews finish loading first so startup doesn't hitch as badly.
    await waitForTrainerPreviews();
    const st = getState();
    const regionId = st?.regionIndex != null ? (st.regionIndex + 1) : 1;
    activeRegionId = Math.min(6, Math.max(1, regionId));
    activeRegion = REGIONS.find(r => r.id === activeRegionId) || REGIONS[0];
    // Trainer from state
    const p = st?.players?.[st?.activePlayer] || st?.players?.[0];
    const tKey = p?.trainerKey || st?.trainerChoices?.[st?.activePlayer || 0] || st?.trainerChoices?.[0] || 'ethan';
    playerTrainerKey = resolveTrainerKey(tKey);
    // Build mapping from current region locations
    rebuildLocationMapping();
    try {
      await loadRegion(activeRegion, true);
    } finally {
      window.__board3dReady = true;
      window.dispatchEvent(new CustomEvent('board3d-ready'));
    }
    // Keep syncing
    setInterval(syncFromGameState, 1200);
  };
  if (getGame() && getState()) start();
  else {
    let tries = 0;
    const t = setInterval(() => {
      tries++;
      if (getGame() && getState()) { clearInterval(t); start(); }
      else if (tries > 50) { clearInterval(t); start(); }
    }, 100);
  }
}

function rebuildLocationMapping(){
  locationIdBySlot = {}; slotByLocationId = {};
  const st = getState();
  const region = (getGame()?.currentRegion && getGame().currentRegion()) || null;
  const locs = region?.locations || [];
  // Map by position/type heuristics: put them in ring order matching visual templates.
  // Our templates are [town, center, grass1, dungeon, grass2, gym] visually placed around ring.
  // Game locations per region are in different orders; map by type.
  const byType = {};
  locs.forEach(l => { (byType[l.type] = byType[l.type] || []).push(l); });
  const ordered = [];
  // desired visual order around ring:
  // slot 0: town, slot 1: pokemon-center, slot 2: tall-grass, slot 3: dungeon, slot 4: tall-grass, slot 5: gym
  if (byType['town']?.[0]) ordered[0] = byType['town'][0];
  if (byType['pokemon-center']?.[0]) ordered[1] = byType['pokemon-center'][0];
  if (byType['tall-grass']?.[0]) ordered[2] = byType['tall-grass'][0];
  if (byType['dungeon']?.[0]) ordered[3] = byType['dungeon'][0];
  if (byType['tall-grass']?.[1]) ordered[4] = byType['tall-grass'][1];
  if (byType['gym']?.[0]) ordered[5] = byType['gym'][0];
  // elite4 region 6: no town/grass/dungeon/gym in same way - map in order
  if (region?.id === 6) {
    const order6 = ['pokemon-center','elite4','elite4','elite4','elite4','elite4'];
    const used = new Set();
    for (let i=0;i<6;i++){
      const t = order6[i];
      const found = (byType[t]||[]).find(l => !used.has(l.id));
      if (found) { ordered[i]=found; used.add(found.id); }
    }
  }
  // fallback: fill any missing with remaining locs
  const usedIds = new Set(ordered.filter(Boolean).map(l=>l.id));
  const rest = locs.filter(l=>!usedIds.has(l.id));
  for (let i=0;i<6;i++){ if(!ordered[i] && rest.length) ordered[i]=rest.shift(); }
  for (let i=0;i<6;i++){ if(ordered[i]) { locationIdBySlot[i]=ordered[i].id; slotByLocationId[ordered[i].id]=i; } }
}

function getLocForSlot(slot){
  const id = locationIdBySlot[slot];
  if (!id) return null;
  return getGame()?.getLocation ? getGame().getLocation(id) : null;
}

function showLoading(show, text='Loading assets', pct=0, detail=''){
  const el = $('loading3d'); if (!el) return;
  el.classList.toggle('hidden', !show);
  const t=$('loading3dText'); if(t) t.textContent=text;
  const f=$('loading3dFill'); if(f) f.style.width = `${Math.max(0,Math.min(100,pct))}%`;
  const d=$('loading3dDetail'); if(d) d.textContent = detail || `${Math.round(pct)}%`;
  // Also update start-screen gate while initial board load is happening.
  const sg = $('startLoadingGate');
  if (sg && !window.__board3dReady) {
    const sf = $('startLoadingFill'); if (sf) sf.style.width = `${Math.max(0,Math.min(100,pct))}%`;
    const sd = $('startLoadingDetail'); if (sd) sd.textContent = detail || text || `${Math.round(pct)}%`;
    // Don't overwrite #startLoadingText here - rotating jokes own that slot.
  }
}

function setInfo(msg){ const el=$('contextHint'); if(el) el.textContent=msg; }

function clearGroup(group) {
  for (let i = group.children.length - 1; i >= 0; i--) {
    const obj = group.children[i];
    group.remove(obj);
    obj.traverse((c) => {
      if (c.geometry) c.geometry.dispose();
      if (c.material) { const mats = Array.isArray(c.material) ? c.material : [c.material]; mats.forEach(disposeMaterial); }
    });
  }
}
function disposeMaterial(m) { if (m.map) m.map.dispose(); m.dispose(); }

async function loadRegion(region, showLoadScreen) {
  const token = ++loadToken;
  activeRegion = region; activeRegionId = region.id; builtForRegionId = region.id;
  modelCache.clear();
  scene.background = new THREE.Color(region.sky);
  scene.fog = new THREE.Fog(region.fog, 18, 52);
  const ground = worldGroup.getObjectByName('ground'); if (ground) ground.material.color.set(region.ground);
  const ring = worldGroup.getObjectByName('ring'); if (ring) ring.material.color.set(region.ring);
  clearGroup(propGroup); clearGroup(waterGroup); clearGroup(nodeGroup);
  nodeMeshesBySlot = {};
  if (showLoadScreen) showLoading(true, `Loading ${region.name} (${region.season})`, 0, 'Preparing…');

  const tasks = buildRegionTasks(region);
  let done = 0;
  const total = Math.max(1, tasks.length);
  const tick = (label) => { done++; const pct=(done/total)*100; showLoading(true, `Loading ${region.name} (${region.season})`, pct, `${done}/${total} ${label||''}`.trim()); };
  tick('starting');
  await runWithConcurrency(tasks, 4, async (task) => {
    if (token !== loadToken) return;
    try { await task.run(); } catch (err) { console.warn('Asset load failed', task.label, err); }
    finally { tick(task.label); }
  });
  if (token !== loadToken) return;
  syncMusicForRegion(true);
  await spawnPlayerMini();
  showLoading(false);
  highlightSelected();
  syncContextHint();
}

function buildRegionTasks(region) {
  const tasks = [];
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const nodePositions = NODE_TEMPLATES.map((_, i) => {
    const angle = (i / NODE_TEMPLATES.length) * Math.PI * 2 - Math.PI / 2;
    return new THREE.Vector3(Math.cos(angle) * 9.5, 0, Math.sin(angle) * 9.5);
  });
  const isBlocked = (x, z) => {
    for (const p of nodePositions) { if (Math.hypot(x - p.x, z - p.z) < 3.4) return true; }
    return Math.hypot(x, z) < 2.5;
  };

  NODE_TEMPLATES.forEach((t, i) => { tasks.push({ label: (getLocForSlot(i)?.name || t.key), run: () => buildNode(region, t, i) }); });

  for (let i = 0; i < 70; i++) {
    const a = (i / 70) * Math.PI * 2 + Math.random() * 0.35;
    const r = 12.2 + Math.random() * 10.5;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (isBlocked(x, z)) continue;
    const name = pick(region.props.trees);
    tasks.push({ label: name, run: () => placeNatureProp(name, x, z, 0.95 + Math.random() * 0.45, Math.random() * Math.PI * 2) });
  }
  for (let i = 0; i < 28; i++) {
    const a = Math.random() * Math.PI * 2; const r = 2.5 + Math.random() * 6.5;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (isBlocked(x, z)) continue;
    const name = pick(region.props.trees);
    tasks.push({ label: name, run: () => placeNatureProp(name, x, z, 0.85 + Math.random() * 0.35, Math.random() * Math.PI * 2) });
  }
  for (let i = 0; i < 55; i++) {
    const a = Math.random() * Math.PI * 2; const r = 3.8 + Math.random() * 18;
    const x = Math.cos(a) * r; const z = Math.sin(a) * r;
    if (isBlocked(x, z)) continue;
    const name = pick(region.props.bushes.concat(region.props.accents));
    const scale = name.startsWith('Grass') ? 1.0 + Math.random() * 0.6 : 0.85 + Math.random() * 0.6;
    tasks.push({ label: name, run: () => placeNatureProp(name, x, z, scale, Math.random() * Math.PI * 2) });
  }
  for (let i = 0; i < 18; i++) {
    const a = Math.random() * Math.PI * 2; const r = 4.5 + Math.random() * 16;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (isBlocked(x, z)) continue;
    const name = pick(region.props.rocks);
    tasks.push({ label: name, run: () => placeNatureProp(name, x, z, 0.9 + Math.random() * 0.9, Math.random() * Math.PI * 2) });
  }
  if (region.cinnabarCactus) {
    for (let i = 0; i < 8; i++) {
      const a = Math.random() * Math.PI * 2; const r = 12 + Math.random() * 5;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (isBlocked(x, z)) continue;
      const name = i % 3 === 0 ? 'CactusFlowers_2.obj' : (i % 3 === 1 ? 'Cactus_2.obj' : 'CactusFlower_1.obj');
      tasks.push({ label: name, run: () => placeNatureProp(name, x, z, 1.0 + Math.random() * 0.4, Math.random() * Math.PI * 2) });
    }
  }
  tasks.push({ label: 'scene details', run: async () => buildSpecials(region) });
  tasks.push({ label: 'paths', run: async () => buildPaths(nodePositions) });
  return tasks;
}

async function runWithConcurrency(items, limit, worker) {
  const queue = items.slice();
  const runners = Array.from({ length: Math.min(limit, queue.length) }, async () => {
    while (queue.length) { const item = queue.shift(); if (!item) return; await worker(item); }
  });
  await Promise.all(runners);
}

async function buildNode(region, t, i) {
  const radius = 9.5;
  const angle = (i / NODE_TEMPLATES.length) * Math.PI * 2 - Math.PI / 2;
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  const loc = getLocForSlot(i);
  const label = loc?.name || t.key;
  const type = loc?.type || 'location';

  const node = new THREE.Group();
  node.position.set(x, 0, z);
  node.userData = { slot: i, locId: loc?.id || null, label, type };

  const cardSize = 4.6;
  const card = await makeLocationCard(t.art, label, cardSize);
  card.position.y = 0.045;
  card.rotation.set(-Math.PI / 2, 0, -angle + Math.PI / 2 + Math.PI);
  card.userData.slot = i;
  card.userData.locId = loc?.id || null;
  node.add(card);

  const outward = new THREE.Vector3(x, 0, z).normalize();
  const inward = outward.clone().negate();
  const right = new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0), outward).normalize();
  const baseRadius = 0.42, baseHeight = 0.06, baseY = 0.05;

  const addMini = async (modelPath, pos, targetH, miniLabel) => {
    const model = await loadFbxModel(modelPath);
    fitModelToHeight(model, targetH);
    model.position.x += pos.x; model.position.z += pos.z; model.position.y += baseY + baseHeight;
    model.rotation.y = Math.atan2(inward.x, inward.z);
    node.add(model);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(baseRadius, baseRadius * 1.05, baseHeight, 24), new THREE.MeshStandardMaterial({ color: 0x2f2a24, roughness: 0.85, metalness: 0.1 }));
    base.position.set(pos.x, baseY + baseHeight / 2, pos.z);
    base.receiveShadow = true; base.castShadow = true; node.add(base);
    if (miniLabel) {
      const tag = makeTitleCard(miniLabel);
      tag.position.set(pos.x, baseY + baseHeight + targetH + 0.35, pos.z);
      tag.scale.set(1.8, 0.45, 1);
      node.add(tag);
    }
    return targetH;
  };

  let maxH = 1.0;
  const outer = outward.clone().multiplyScalar(1.45);
  if (t.model && LOC_MODEL_PATHS[t.model]) {
    try {
      const targetH = t.model === 'tallgrass' ? 0.95 : 1.1;
      const isGym = type === 'gym';
      const pos = isGym ? outer.clone().add(right.clone().multiplyScalar(-0.55)) : outer.clone();
      maxH = Math.max(maxH, await addMini(LOC_MODEL_PATHS[t.model], pos, targetH, null));
    } catch (err) { console.warn('Location model failed', t.model, err); }
  }

  // Gym leader / boss miniature on gym/elite card
  if ((type === 'gym' || type === 'elite4') && region.leaderKey && TRAINER_MODEL_PATHS[region.leaderKey]) {
    try {
      const leaderKey = type === 'elite4' ? getEliteLeaderKey(loc) : region.leaderKey;
      if (leaderKey && TRAINER_MODEL_PATHS[leaderKey]) {
        const leaderPos = outer.clone().add(right.clone().multiplyScalar(type === 'gym' ? 0.55 : 0));
        maxH = Math.max(maxH, await addMini(TRAINER_MODEL_PATHS[leaderKey], leaderPos, 1.0, (loc?.leader || region.leader || '').split(' ')[0]));
      }
    } catch (err) { console.warn('Leader model failed', err); }
  }

  const title = makeTitleCard(label);
  title.position.set(outer.x, baseY + baseHeight + maxH + (type === 'gym' ? 0.85 : 0.45), outer.z);
  node.add(title);

  // Selection ring (hidden by default)
  const sel = new THREE.Mesh(new THREE.RingGeometry(2.5, 2.75, 48), new THREE.MeshBasicMaterial({ color: 0xf4d35e, side: THREE.DoubleSide, transparent: true, opacity: 0.95 }));
  sel.rotation.x = -Math.PI / 2; sel.position.y = 0.05; sel.visible = false; sel.name = 'selectRing';
  node.add(sel);

  nodeGroup.add(node);
  nodeMeshesBySlot[i] = node;
}

function getEliteLeaderKey(loc){
  if (!loc) return null;
  const n = (loc.name||'').toLowerCase();
  if (n.includes('lorelei')) return 'lorelei';
  if (n.includes('bruno')) return 'bruno';
  if (n.includes('agatha')) return 'agatha';
  if (n.includes('lance')) return 'lance';
  if (n.includes('blue') || n.includes('champion')) return 'blue';
  return null;
}

function makeLocationCard(artPath, label, size = 4.6) {
  return new Promise((resolve) => {
    const geo = new THREE.PlaneGeometry(size, size);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, metalness: 0.02 });
    const mesh = new THREE.Mesh(geo, baseMat);
    mesh.receiveShadow = true;
    const buildTexture = (img) => {
      const c = document.createElement('canvas'); c.width = 768; c.height = 768;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#f2ead8'; ctx.fillRect(0,0,c.width,c.height);
      const pad = 48; const aw = c.width - pad*2; const ah = c.height - pad*2;
      if (img) {
        const iw = img.width, ih = img.height;
        const scale = Math.max(aw/iw, ah/ih);
        const sw = aw/scale, sh = ah/scale;
        ctx.drawImage(img, (iw-sw)/2, (ih-sh)/2, sw, sh, pad, pad, aw, ah);
      } else {
        ctx.fillStyle = '#d8d2c0'; ctx.fillRect(pad,pad,aw,ah);
        ctx.fillStyle = '#333'; ctx.font = 'bold 42px Georgia'; ctx.textAlign='center';
        ctx.fillText(label, c.width/2, c.height/2);
      }
      ctx.strokeStyle = 'rgba(35, 30, 22, 0.8)'; ctx.lineWidth = 10; ctx.strokeRect(pad,pad,aw,ah);
      ctx.strokeStyle = 'rgba(70, 55, 35, 0.55)'; ctx.lineWidth = 6; ctx.strokeRect(10,10,c.width-20,c.height-20);
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true;
      baseMat.map = tex; baseMat.needsUpdate = true; resolve(mesh);
    };
    const img = new Image();
    img.onload = () => buildTexture(img);
    img.onerror = () => buildTexture(null);
    img.src = artPath;
  });
}

function makeTitleCard(text) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(245, 239, 226, 0.96)';
  roundRect(ctx, 8, 8, c.width-16, c.height-16, 16); ctx.fill();
  ctx.strokeStyle = 'rgba(60, 45, 28, 0.8)'; ctx.lineWidth = 6; ctx.stroke();
  ctx.fillStyle = '#2a241c'; ctx.font = 'bold 44px Georgia'; ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.fillText(text, c.width/2, c.height/2);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: true });
  const sprite = new THREE.Sprite(mat); sprite.scale.set(3.2, 0.8, 1); return sprite;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x+r, y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath();
}

function fitModelToHeight(model, targetHeight) {
  const box = new THREE.Box3().setFromObject(model); const size = new THREE.Vector3(); box.getSize(size);
  const height = size.y || 1; const scale = targetHeight / height; model.scale.setScalar(scale);
  const box2 = new THREE.Box3().setFromObject(model); const center = new THREE.Vector3(); box2.getCenter(center);
  model.position.x -= center.x; model.position.z -= center.z; model.position.y -= box2.min.y;
}

async function placeNatureProp(filename, x, z, scale, rotY) {
  if (!filename) return;
  try {
    const model = await loadObjModel(NATURE_BASE + filename);
    model.position.set(x, 0, z); model.rotation.y = rotY; model.scale.setScalar(scale);
    model.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
    propGroup.add(model);
  } catch (err) { console.warn('Prop failed', filename, err); }
}

function loadFbxModel(path) {
  if (modelCache.has(path)) return Promise.resolve(modelCache.get(path).clone(true));
  return new Promise((resolve, reject) => {
    fbxLoader.load(path, (fbx) => {
      fbx.traverse((c) => {
        if (c.isMesh) {
          c.castShadow = true; c.receiveShadow = true;
          const mats = Array.isArray(c.material) ? c.material : [c.material];
          mats.forEach((m) => {
            m.side = THREE.FrontSide;
            if ('roughness' in m) m.roughness = Math.max(0.8, m.roughness ?? 0.8);
            if ('metalness' in m) m.metalness = Math.min(0.1, m.metalness ?? 0.0);
            if ('shininess' in m) m.shininess = Math.min(8, m.shininess ?? 8);
            if ('specular' in m && m.specular && m.specular.set) m.specular.set(0x222222);
            m.needsUpdate = true;
          });
        }
      });
      modelCache.set(path, fbx); resolve(fbx.clone(true));
    }, undefined, reject);
  });
}

function loadObjModel(path) {
  if (modelCache.has(path)) return Promise.resolve(modelCache.get(path).clone(true));
  const mtlPath = path.replace(/\.obj$/i, '.mtl');
  return new Promise((resolve, reject) => {
    const mLoader = new MTLLoader(); const oLoader = new OBJLoader();
    mLoader.load(mtlPath, (materials) => {
      materials.preload(); oLoader.setMaterials(materials);
      oLoader.load(path, (obj) => {
        obj.traverse((c) => {
          if (c.isMesh) {
            c.castShadow = true; c.receiveShadow = true;
            const mats = Array.isArray(c.material) ? c.material : [c.material];
            const newMats = mats.map((m) => {
              const col = (m.color ? m.color.clone() : new THREE.Color(0xcccccc));
              col.multiplyScalar(2.2); col.r=Math.min(1,col.r); col.g=Math.min(1,col.g); col.b=Math.min(1,col.b);
              const std = new THREE.MeshStandardMaterial({ color: col, roughness: 1.0, metalness: 0.0, flatShading: false });
              if (m.map) { std.map = m.map; }
              std.side = THREE.FrontSide; return std;
            });
            c.material = Array.isArray(c.material) ? newMats : newMats[0];
          }
        });
        modelCache.set(path, obj); resolve(obj.clone(true));
      }, undefined, reject);
    }, undefined, () => {
      const oLoader2 = new OBJLoader();
      oLoader2.load(path, (obj) => { obj.traverse((c) => { if (c.isMesh) { c.castShadow=true; c.receiveShadow=true; } }); modelCache.set(path, obj); resolve(obj.clone(true)); }, undefined, reject);
    });
  });
}

async function buildSpecials(region) {
  if (region.coastline) {
    const water = new THREE.Mesh(new THREE.PlaneGeometry(40, 18), new THREE.MeshStandardMaterial({ color: 0x4da6d8, transparent: true, opacity: 0.72, roughness: 0.2, metalness: 0.05 }));
    water.rotation.x = -Math.PI / 2; water.position.set(0, 0.03, -20); waterGroup.add(water);
    const shore = new THREE.Mesh(new THREE.PlaneGeometry(40, 2.4), new THREE.MeshStandardMaterial({ color: 0xe8d9a8, roughness: 1 }));
    shore.rotation.x = -Math.PI / 2; shore.position.set(0, 0.04, -11.2); waterGroup.add(shore);
  }
}

function buildPaths(nodePositions) {
  const pathMat = new THREE.MeshStandardMaterial({ color: 0xcdbb93, roughness: 1, metalness: 0 });
  const edgeMat = new THREE.MeshStandardMaterial({ color: 0xa89a77, roughness: 1, metalness: 0 });
  const addSegment = (from, to, width = 1.6) => {
    const start = from.clone(); const end = to.clone(); const dir = end.clone().sub(start);
    const len = dir.length(); if (len < 0.1) return;
    const mid = start.clone().add(end).multiplyScalar(0.5); const angle = Math.atan2(dir.x, dir.z);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, 0.06, len), pathMat);
    mesh.position.set(mid.x, 0.035, mid.z); mesh.rotation.y = angle; mesh.receiveShadow = true; propGroup.add(mesh);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(width + 0.25, 0.02, len), edgeMat);
    edge.position.set(mid.x, 0.02, mid.z); edge.rotation.y = angle; edge.receiveShadow = true; propGroup.add(edge);
  };
  for (let i = 0; i < nodePositions.length; i++) {
    const a = nodePositions[i]; const b = nodePositions[(i + 1) % nodePositions.length];
    const dir = b.clone().sub(a); const inset = 2.6;
    const start = a.clone().add(dir.clone().normalize().multiplyScalar(inset));
    const end = b.clone().add(dir.clone().normalize().multiplyScalar(-inset));
    addSegment(start, end, 1.7);
  }
  // Path leading off from behind gym slot
  const gymSlot = 5; const gymPos = nodePositions[gymSlot];
  if (gymPos) {
    const outward = gymPos.clone().normalize();
    const start = gymPos.clone().add(outward.clone().multiplyScalar(2.6));
    const end = gymPos.clone().add(outward.clone().multiplyScalar(11.5));
    addSegment(start, end, 2.0);
    const sign = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 0.9), new THREE.MeshStandardMaterial({ color: 0x8b6a45, roughness: 1 }));
    sign.position.set(end.x, 0.5, end.z); sign.rotation.y = Math.atan2(outward.x, outward.z); propGroup.add(sign);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.8, 10), new THREE.MeshStandardMaterial({ color: 0x6f5438, roughness: 1 }));
    post.position.set(end.x, 0.25, end.z); propGroup.add(post);
  }
}

function onPointerDown(event) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(nodeGroup.children, true);
  if (!hits.length) return;
  let cur = hits[0].object; let slot = null;
  while (cur) {
    if (cur.userData && typeof cur.userData.slot === 'number') { slot = cur.userData.slot; break; }
    cur = cur.parent;
  }
  if (slot == null) return;
  const locId = locationIdBySlot[slot];
  if (locId && getGame()?.selectLocationById) {
    getGame().selectLocationById(locId);
  } else if (locId && getGame()?.handleLocationClick) {
    getGame().handleLocationClick(locId);
  }
  highlightSelected();
  syncContextHint();
}

async function spawnPlayerMini() {
  if (playerMini) {
    nodeGroup.remove(playerMini);
    playerMini.traverse((c) => { if (c.geometry) c.geometry.dispose(); if (c.material) { const mats = Array.isArray(c.material)?c.material:[c.material]; mats.forEach(disposeMaterial); } });
    playerMini = null;
  }
  const path = TRAINER_MODEL_PATHS[resolveTrainerKey(playerTrainerKey)];
  if (!path) return;
  try {
    const model = await loadFbxModel(path);
    fitModelToHeight(model, 1.0);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.441, 0.06, 24), new THREE.MeshStandardMaterial({ color: 0x2f2a24, roughness: 0.85, metalness: 0.1 }));
    base.receiveShadow = true; base.castShadow = true;
    base.name = 'playerBase';
    const group = new THREE.Group(); group.add(base); group.add(model);
    group.userData.isPlayer = true;
    playerMini = group; nodeGroup.add(group);
    const st = getState();
    const p = st?.players?.[st?.activePlayer] || st?.players?.[0];
    playerLocationId = p?.locationId || null;
    placePlayerMiniAtLocation(playerLocationId);
  } catch (err) { console.warn('Player mini failed', playerTrainerKey, err); }
}

function placePlayerMiniAtLocation(locId){
  if (!playerMini) return;
  const slot = (locId && slotByLocationId[locId] != null) ? slotByLocationId[locId] : 0;
  const angle = (slot / NODE_TEMPLATES.length) * Math.PI * 2 - Math.PI / 2;
  const radius = 9.5;
  const x = Math.cos(angle) * radius; const z = Math.sin(angle) * radius;
  const outward = new THREE.Vector3(x, 0, z).normalize();
  const inward = outward.clone().negate();
  const right = new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0), outward).normalize();
  const place = outward.clone().multiplyScalar(0.55).add(right.clone().multiplyScalar(0.75));
  // Position the whole group; model was normalized to origin in fitModelToHeight, so offset children.
  playerMini.position.set(x + place.x, 0.11, z + place.z);
  playerMini.rotation.y = Math.atan2(inward.x, inward.z);
  const base = playerMini.getObjectByName('playerBase');
  if (base) { base.position.set(0, -0.03, 0); }
}

function getPlayerSlot(){
  const st = getState();
  const p = st?.players?.[st?.activePlayer] || st?.players?.[0];
  const locId = p?.locationId;
  if (locId && slotByLocationId[locId] != null) return slotByLocationId[locId];
  // fallback: town slot 0
  return 0;
}

function highlightSelected(){
  const st = getState();
  const selId = st?.selectedLocationId;
  const selSlot = selId ? slotByLocationId[selId] : null;
  Object.entries(nodeMeshesBySlot).forEach(([slotStr, node]) => {
    const slot = Number(slotStr);
    const ring = node.getObjectByName('selectRing');
    if (ring) ring.visible = (selSlot === slot);
  });
}

function onLocationSelected(locId){
  highlightSelected();
  syncContextHint();
  // also sync player position in case a move just happened
  const st = getState();
  const p = st?.players?.[st?.activePlayer] || st?.players?.[0];
  const ploc = p?.locationId || null;
  if (ploc && ploc !== playerLocationId) { playerLocationId = ploc; placePlayerMiniAtLocation(ploc); }
}

function syncContextHint(){
  const st = getState();
  const p = st?.players?.[st?.activePlayer] || st?.players?.[0];
  const locId = st?.selectedLocationId;
  const loc = locId && getGame()?.getLocation ? getGame().getLocation(locId) : null;
  const hint = $('contextHint');
  const here = (p && typeof getGame()?.nearestLocationIdForPlayer === 'function') ? getGame().nearestLocationIdForPlayer(st.activePlayer||0) : (p?.locationId || null);
  const adjacent = !!(here && locId && (here === locId || getGame()?.isAdjacent?.(here, locId)));
  const inBattle = !!st?.currentWild;

  // Context-reliant action visibility
  const show = (id, on) => { const el=$(id); if(el) el.style.display = on ? '' : 'none'; };
  show('drawBtn', !!p && !inBattle);
  show('spendMoveBtn', !!p && !!loc && !inBattle);
  show('spendAttackBtn', !!p && !!loc && !inBattle && (loc.type==='tall-grass' || loc.type==='dungeon' || loc.type==='gym' || loc.type==='elite4'));
  show('spendHeroicBtn', !!p && !!loc && !inBattle && (loc.type==='pokemon-center' || loc.type==='town' || loc.type==='tall-grass' || loc.type==='dungeon' || loc.type==='gym'));
  show('spendWildBtn', !!p && !inBattle);
  show('pokemonCenterBtn', !!p && !!loc && loc.type==='pokemon-center' && !inBattle);
  show('locationActionBtn', !!p && !!loc && !inBattle);
  show('endTurnBtnBar', !!p && inBattle);

  const actionBtn = $('locationActionBtn');
  if (actionBtn && loc) {
    if (loc.type === 'pokemon-center') actionBtn.textContent = 'Use Pokemon Center';
    else if (loc.type === 'town') actionBtn.textContent = 'Visit Town Center';
    else if (loc.type === 'dungeon') actionBtn.textContent = 'Investigate Dungeon';
    else if (loc.type === 'gym') actionBtn.textContent = 'Challenge / Investigate Gym';
    else if (loc.type === 'elite4') actionBtn.textContent = 'Challenge';
    else actionBtn.textContent = 'Search Tall Grass';
  }

  // Highlight pending action
  ['spendMoveBtn','spendAttackBtn','spendHeroicBtn','spendWildBtn'].forEach(id=>{
    const el=$(id); if(!el) return;
    const key = id.replace('spend','').replace('Btn','').toLowerCase();
    el.classList.toggle('active', st?.pendingAction === key);
  });

  if (!hint) return;
  if (!p) { hint.textContent = 'Start a game to play.'; return; }
  if (!loc) { hint.textContent = `Tokens: ${p.actionTokens||0}. Select a location on the board.`; return; }
  let extra = '';
  if (st.pendingAction === 'move') extra = adjacent && here !== locId ? 'Click this adjacent location to move (costs 1 token).' : (here === locId ? 'You are here.' : 'Choose an adjacent location to move.');
  else if (st.pendingAction === 'attack') extra = 'Click a location to use Attack action (costs 1 token).';
  else if (st.pendingAction === 'heroic') extra = 'Click a location to use Heroic action (costs 1 token).';
  else if (st.pendingAction === 'wild') extra = 'Wild = any action. Choose an adjacent location to move, or use action buttons for other actions.';
  else extra = adjacent ? (here === locId ? 'You are here. Use an action button.' : 'Adjacent. Spend Move to travel here, or pick an action.') : 'Not adjacent. Move step-by-step through adjacent locations.';
  hint.textContent = `Tokens: ${p.actionTokens||0} · ${extra}`;
}

function syncDeckVisuals(){
  const dc = $('deckCount')?.textContent || '0';
  const disc = $('discardCount')?.textContent || '0';
  const dv = $('deckCountVisual'); if (dv) dv.textContent = dc;
  const dsv = $('discardCountVisual'); if (dsv) dsv.textContent = disc;
}

function syncFromGameState(){
  const st = getState();
  if (!st) return;
  // region change
  const regionId = (st.regionIndex != null ? st.regionIndex + 1 : 1);
  if (regionId !== builtForRegionId) {
    activeRegion = REGIONS.find(r=>r.id===regionId) || REGIONS[0];
    rebuildLocationMapping();
    loadRegion(activeRegion, true);
    return;
  }
  const p = st?.players?.[st?.activePlayer] || st?.players?.[0];
  // trainer change
  const tKey = resolveTrainerKey(p?.trainerKey || st?.trainerChoices?.[st?.activePlayer || 0] || st?.trainerChoices?.[0] || 'ethan');
  if (tKey !== playerTrainerKey) { playerTrainerKey = tKey; playerLocationId = null; spawnPlayerMini(); }
  // player moved
  const locId = p?.locationId || null;
  if (locId && locId !== playerLocationId) { playerLocationId = locId; placePlayerMiniAtLocation(locId); }
  // keep selection highlight and hint in sync
  highlightSelected();
  syncContextHint();
  syncDeckVisuals();
}

function ensureAudio() {
  if (!audio) { audio = new Audio(activeRegion.music); audio.loop = true; audio.volume = 0.45; }
  return audio;
}
async function startMusic(){
  const a = ensureAudio();
  try { await a.play(); musicPlaying = true; const b=$('musicBtn3d'); if(b) b.textContent='Pause music'; return true; }
  catch(e){ musicPlaying=false; const b=$('musicBtn3d'); if(b) b.textContent='Music'; return false; }
}
function toggleMusic(){
  if (!audio) ensureAudio();
  if (musicPlaying) { audio.pause(); musicPlaying=false; const b=$('musicBtn3d'); if(b) b.textContent='Music'; }
  else { startMusic(); }
}
function syncMusicForRegion(autoplay=false){
  const wasPlaying = musicPlaying;
  if (audio) audio.pause();
  audio = new Audio(activeRegion.music); audio.loop = true; audio.volume = 0.45;
  musicPlaying = false; const b=$('musicBtn3d'); if(b) b.textContent='Music';
  if (autoplay || wasPlaying) {
    startMusic().then((ok) => {
      if (!ok && autoplay) {
        const resume = () => { startMusic(); window.removeEventListener('pointerdown', resume); window.removeEventListener('keydown', resume); };
        window.addEventListener('pointerdown', resume, { once: true });
        window.addEventListener('keydown', resume, { once: true });
      }
    });
  }
}

function onResize() {
  if (!canvas || !renderer || !camera) return;
  const w = canvas.clientWidth; const h = canvas.clientHeight;
  camera.aspect = w / Math.max(1,h); camera.updateProjectionMatrix(); renderer.setSize(w, h, false);
}
function animate() { requestAnimationFrame(animate); if (controls) controls.update(); if (renderer && scene && camera) renderer.render(scene, camera); }

// Expose API for app.js
window.Board3D = {
  onLocationSelected,
  syncFromGameState,
  getSlotForLocationId: (id) => slotByLocationId[id],
  getLocationIdForSlot: (slot) => locationIdBySlot[slot],
  reload: () => { const st=getState(); const regionId = (st?.regionIndex != null ? st.regionIndex+1 : 1); activeRegion = REGIONS.find(r=>r.id===regionId)||REGIONS[0]; rebuildLocationMapping(); loadRegion(activeRegion,true); }
};

init();
