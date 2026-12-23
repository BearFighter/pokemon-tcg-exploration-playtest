// 3D board scene module. Exposes window.Board3D for integration with app.js.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { MTLLoader } from 'three/addons/loaders/MTLLoader.js';

const fbxLoader = new FBXLoader();
const texLoader = new THREE.TextureLoader();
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

// Visual node templates (presentation only). Mapped to game location IDs by index/order per region.
const NODE_TEMPLATES = [
  { key: 'town', label: 'Town / Hub Start', type: 'Town', model: 'townlab', art: 'pewtertown.jpeg' },
  { key: 'center', label: 'Pokemon Center', type: 'Pokemon Center', model: 'pokecenter', art: 'pokemoncenter.jpeg' },
  { key: 'grass1', label: 'Tall Grass', type: 'Tall Grass', model: 'tallgrass', art: 'tallgrass.jpeg' },
  { key: 'dungeon', label: 'Dungeon / Cave', type: 'Dungeon', model: 'cave', art: 'dungeon.jpeg' },
  { key: 'grass2', label: 'Tall Grass', type: 'Tall Grass', model: 'tallgrass', art: 'tallgrass.jpeg' },
  { key: 'gym', label: 'Gym', type: 'Gym', model: 'pokegym', art: 'gym.jpeg' }
];

const LOC_MODEL_PATHS = {
  pokecenter: 'assets/meshy/Meshy_AI_PokeCenterMiniature_20261222_image-to-3d-texture_fbx/Meshy_AI_PokeCenterMiniature_20261222_image-to-3d-texture_fbx/Meshy_AI_PokeCenterMiniature_20261222_image-to-3d-texture.fbx',
  pokegym: 'assets/meshy/Meshy_AI_PokeGymMiniature_20261222_image-to-3d-texture_fbx/Meshy_AI_PokeGymMiniature_20261222_image-to-3d-texture_fbx/Meshy_AI_PokeGymMiniature_20261222_image-to-3d-texture.fbx',
  cave: 'assets/meshy/Meshy_AI_CaveEntranceMiniature_20261222_image-to-3d-texture_fbx/Meshy_AI_CaveEntranceMiniature_20261222_image-to-3d-texture_fbx/Meshy_AI_CaveEntranceMiniature_20261222_image-to-3d-texture.fbx',
  townlab: 'assets/meshy/Meshy_AI_TownLabMiniature_20261222_image-to-3d-texture_fbx/Meshy_AI_TownLabMiniature_20261222_image-to-3d-texture_fbx/Meshy_AI_TownLabMiniature_20261222_image-to-3d-texture.fbx',
  tallgrass: 'assets/meshy/Meshy_AI_TallGrassMiniature_20261222_image-to-3d-texture_fbx/Meshy_AI_TallGrassMiniature_20261222_image-to-3d-texture_fbx/Meshy_AI_TallGrassMiniature_20261222_image-to-3d-texture.fbx'
};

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
let activeRegion = REGIONS[0];
let selectedNodeKey = null;
let loadToken = 0;
let playerTrainerKey = 'ethan';
let playerMini = null;
let onNodeClick = null;
let locationIdByKey = {}; // key -> game location id
let keyByLocationId = {};
let highlightedKeys = new Set();
let playerLocationKey = null;

function init(opts = {}) {
  canvas = opts.canvas || document.getElementById('scene');
  onNodeClick = opts.onNodeClick || null;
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
  animate();
}

function setNodeClickHandler(fn) { onNodeClick = fn; }

function setLocationMapping(map) { // {key: locId}
  locationIdByKey = { ...(map || {}) };
  keyByLocationId = {};
  Object.entries(locationIdByKey).forEach(([k, v]) => { keyByLocationId[v] = k; });
}

function getTemplateForKey(key) { return NODE_TEMPLATES.find(t => t.key === key); }
