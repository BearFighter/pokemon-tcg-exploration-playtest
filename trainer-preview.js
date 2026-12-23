import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';
import { FBXLoader } from 'https://unpkg.com/three@0.160.0/examples/jsm/loaders/FBXLoader.js';

const MINI_PATHS = {
  ethan: 'assets/meshy/Meshy_AI_EthanGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_EthanGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_EthanGameMiniatureTextured_20261222_image-to-3d-texture.fbx',
  red: 'assets/meshy/Meshy_AI_RedGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_RedGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_RedGameMiniatureTextured_20261222_image-to-3d-texture.fbx',
  dawn: 'assets/meshy/Meshy_AI_DawnGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_DawnGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_DawnGameMiniatureTextured_20261222_image-to-3d-texture.fbx',
  serena: 'assets/meshy/Meshy_AI_SerenaGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_SerenaGameMiniatureTextured_20261222_image-to-3d-texture_fbx/Meshy_AI_SerenaGameMiniatureTextured_20261222_image-to-3d-texture.fbx',
};

const loader = new FBXLoader();
const cache = new Map();
const previews = [];
let sharedRenderer = null;

function getSharedRenderer() {
  if (sharedRenderer) return sharedRenderer;
  sharedRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  sharedRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  sharedRenderer.outputColorSpace = THREE.SRGBColorSpace;
  sharedRenderer.setClearColor(0x000000, 0);
  return sharedRenderer;
}

function loadModel(key){
  if (cache.has(key)) return cache.get(key);
  const p = new Promise((resolve, reject) => {
    loader.load(MINI_PATHS[key], (obj) => resolve(obj), undefined, reject);
  });
  cache.set(key, p);
  return p;
}

function centerAndScale(object, targetHeight = 1.6){
  const box = new THREE.Box3().setFromObject(object);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const scale = targetHeight / maxDim;
  object.scale.setScalar(scale);
  const box2 = new THREE.Box3().setFromObject(object);
  const c2 = new THREE.Vector3();
  box2.getCenter(c2);
  object.position.sub(c2);
  const box3 = new THREE.Box3().setFromObject(object);
  object.position.y -= box3.min.y;
  return object;
}

async function makePreview(btn){
  const key = btn.dataset.mini;
  const canvas = btn.querySelector('.trainer-mini-canvas');
  const fallback = btn.querySelector('.trainer-mini-fallback');
  if (!key || !canvas || !MINI_PATHS[key]) return;

  const ctx2d = canvas.getContext('2d');
  if (!ctx2d) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 20);
  camera.position.set(0, 1.1, 3.2);
  camera.lookAt(0, 0.85, 0);

  scene.add(new THREE.HemisphereLight(0xfff3d8, 0x7a856d, 1.25));
  const keyLight = new THREE.DirectionalLight(0xfff6e8, 1.0);
  keyLight.position.set(2, 4, 3);
  scene.add(keyLight);
  const rim = new THREE.DirectionalLight(0xddeeff, 0.45);
  rim.position.set(-2, 2, -2);
  scene.add(rim);

  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.72, 0.14, 24),
    new THREE.MeshStandardMaterial({ color: 0xd8cfb0, roughness: 0.85, metalness: 0.05 })
  );
  pedestal.position.y = 0.07;
  scene.add(pedestal);

  const group = new THREE.Group();
  scene.add(group);

  const size = { w: 0, h: 0 };
  const setSize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(80, Math.floor((canvas.clientWidth || 140) * dpr));
    const h = Math.max(100, Math.floor((canvas.clientHeight || 180) * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w; canvas.height = h;
    }
    size.w = w; size.h = h;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  setSize();

  try {
    const original = await loadModel(key);
    const model = original.clone(true);
    model.traverse((n) => {
      if (n.isMesh) {
        n.castShadow = false;
        n.receiveShadow = false;
        const mats = Array.isArray(n.material) ? n.material : [n.material];
        mats.forEach((m) => {
          if (!m) return;
          if (m.map) m.map.colorSpace = THREE.SRGBColorSpace;
          if ('roughness' in m) m.roughness = Math.max(0.9, m.roughness ?? 0.9);
          if ('metalness' in m) m.metalness = Math.min(0.02, m.metalness ?? 0.0);
          if ('shininess' in m) m.shininess = Math.min(4, m.shininess ?? 4);
          if ('specular' in m && m.specular && typeof m.specular.setScalar === 'function') m.specular.setScalar(0.02);
          if ('envMapIntensity' in m) m.envMapIntensity = 0;
          if ('reflectivity' in m) m.reflectivity = 0;
          m.needsUpdate = true;
        });
      }
    });
    centerAndScale(model, 1.45);
    group.add(model);
    canvas.classList.add('is-ready');
    if (fallback) fallback.style.display = 'none';
  } catch (err) {
    console.warn('Trainer preview failed', key, err);
    if (fallback) fallback.style.display = '';
    return;
  }

  previews.push({ scene, camera, group, canvas, ctx2d, size, setSize, ready: true });
}

let animating = false;
function isStartVisible() {
  const start = document.getElementById('start-screen');
  return !!(start && !start.classList.contains('hidden'));
}
function animate(){
  if (animating) return;
  animating = true;
  const renderer = getSharedRenderer();
  let last = 0;
  const interval = 1000 / 12; // ~12fps to keep UI responsive
  const tick = (now) => {
    requestAnimationFrame(tick);
    if (!isStartVisible()) return; // don't render when start screen hidden
    if (now - last < interval) return;
    last = now;
    for (const p of previews) {
      if (!p.ready) continue;
      try {
        p.setSize();
        if (p.size.w < 2 || p.size.h < 2) continue;
        renderer.setSize(p.size.w, p.size.h, false);
        p.group.rotation.y += 0.03;
        renderer.render(p.scene, p.camera);
        p.ctx2d.clearRect(0, 0, p.size.w, p.size.h);
        p.ctx2d.drawImage(renderer.domElement, 0, 0, p.size.w, p.size.h);
      } catch (err) {
        console.warn('Trainer preview render failed', err);
        p.ready = false; // stop this preview but keep others going
      }
    }
  };
  requestAnimationFrame(tick);
}

function setStartLoading(progress, detail) {
  const fill = document.getElementById('startLoadingFill');
  const det = document.getElementById('startLoadingDetail');
  if (fill) fill.style.width = Math.max(0, Math.min(100, progress)) + '%';
  if (det && detail) det.textContent = detail;
}

async function init(){
  const buttons = Array.from(document.querySelectorAll('.trainer-pick-btn[data-mini]'));
  if (!buttons.length) {
    window.__trainerPreviewsReady = true;
    window.dispatchEvent(new CustomEvent('trainer-previews-ready'));
    return;
  }
  const total = buttons.length;
  let done = 0;
  for (const btn of buttons) {
    const label = (btn.dataset.mini || 'trainer');
    setStartLoading(10 + (done / total) * 50, 'Loading ' + label + ' mini...');
    // eslint-disable-next-line no-await-in-loop
    await makePreview(btn);
    done++;
    setStartLoading(10 + (done / total) * 50, 'Loaded ' + label + ' mini.');
    // yield so loading UI can paint between heavy model parses
    await new Promise(r => setTimeout(r, 40));
  }
  window.addEventListener('resize', () => previews.forEach(p => p.setSize()));
  animate();
  window.__trainerPreviewsReady = true;
  setStartLoading(65, 'Trainer minis ready.');
  window.dispatchEvent(new CustomEvent('trainer-previews-ready'));
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
