const REGIONS = [
  {
    id: 1,
    name: "Pewter / Mt. Moon hub",
    badge: "Brock (Rock)",
    cap: "75 HP",
    threshold: "20 cards",
    theme: ["#7bbf6a", "#3a6a46", "#6a8f5e"],
    meta: "Starting gym area. Stage 1 wilds up to 75 HP.",
    locations: [
      { id:"r1-center", name:"Pewter Pokemon Center", type:"pokemon-center", meta:"Heal: return full discard pile to deck; refresh potions.", x:50, y:18 },
      { id:"r1-grass1", name:"Route 2 Tall Grass", type:"tall-grass", meta:"Wilds (Stage 1, <=75 HP). 6 face-down per player.", x:18, y:34 },
      { id:"r1-town", name:"Pewter Town", type:"town", meta:"Hub start / resupply / plan.", x:82, y:34 },
      { id:"r1-dungeon", name:"Mt. Moon (Dungeon)", type:"dungeon", meta:"3 trainers. Coin on defeat: heads defeated, tails summons 2nd wild.", x:18, y:68 },
      { id:"r1-gym", name:"Pewter Gym", type:"gym", meta:"3 trainers then Brock (Rock). Badge gate applies.", x:82, y:68 },
      { id:"r1-grass2", name:"Route 3 Tall Grass", type:"tall-grass", meta:"Wilds (Stage 1, <=75 HP). Refresh when empty.", x:50, y:84 }
    ]
  },
  {
    id: 2,
    name: "Cerulean / Vermilion hub",
    badge: "Misty (Water)",
    cap: "125 HP",
    threshold: "25 cards",
    theme: ["#6fb7e8", "#2f5f86", "#6aa9a8"],
    meta: "Water-route hub. Wilds up to 125 HP.",
    locations: [
      { id:"r2-center", name:"Cerulean Pokemon Center", type:"pokemon-center", meta:"Heal: return full discard pile to deck; refresh potions.", x:50, y:18 },
      { id:"r2-grass1", name:"Route 24 Tall Grass", type:"tall-grass", meta:"Wilds (<=125 HP).", x:18, y:34 },
      { id:"r2-town", name:"Cerulean / Vermilion Town", type:"town", meta:"Travel hub / shop flavor (no extra item rules defined).", x:82, y:34 },
      { id:"r2-dungeon", name:"Rock-adjacent Cave (Dungeon)", type:"dungeon", meta:"3 trainers. Predictable type-appropriate encounters.", x:18, y:68 },
      { id:"r2-gym", name:"Cerulean Gym", type:"gym", meta:"3 trainers then Misty (Water).", x:82, y:68 },
      { id:"r2-grass2", name:"Route 6 Tall Grass", type:"tall-grass", meta:"Wilds (<=125 HP). Refresh when empty.", x:50, y:84 }
    ]
  },
  {
    id: 3,
    name: "Celadon / Rock Tunnel hub",
    badge: "Erika (Grass)",
    cap: "175 HP",
    threshold: "30 cards",
    theme: ["#8ed06a", "#4a6a3d", "#a3b86a"],
    meta: "Grass/cave hub. Wilds up to 175 HP.",
    locations: [
      { id:"r3-center", name:"Celadon Pokemon Center", type:"pokemon-center", meta:"Heal: return full discard pile to deck; refresh potions.", x:50, y:18 },
      { id:"r3-grass1", name:"Route 7 Tall Grass", type:"tall-grass", meta:"Wilds (<=175 HP).", x:18, y:34 },
      { id:"r3-town", name:"Celadon City", type:"town", meta:"Major town hub.", x:82, y:34 },
      { id:"r3-dungeon", name:"Rock Tunnel (Dungeon)", type:"dungeon", meta:"Rock/cave types. 3 trainers; coin on first KO.", x:18, y:68 },
      { id:"r3-gym", name:"Celadon Gym", type:"gym", meta:"3 trainers then Erika (Grass).", x:82, y:68 },
      { id:"r3-grass2", name:"Route 8 Tall Grass", type:"tall-grass", meta:"Wilds (<=175 HP). Refresh when empty.", x:50, y:84 }
    ]
  },
  {
    id: 4,
    name: "Fuchsia / Lavender hub",
    badge: "Koga (Poison)",
    cap: "250 HP",
    threshold: "40 cards",
    theme: ["#b79adf", "#5a4a78", "#7f8a6a"],
    meta: "Poison/ghost-flavor hub. Wilds up to 250 HP.",
    locations: [
      { id:"r4-center", name:"Fuchsia Pokemon Center", type:"pokemon-center", meta:"Heal: return full discard pile to deck; refresh potions.", x:50, y:18 },
      { id:"r4-grass1", name:"Route 15 Tall Grass", type:"tall-grass", meta:"Wilds (<=250 HP).", x:18, y:34 },
      { id:"r4-town", name:"Lavender Town", type:"town", meta:"Ghost/psychic flavor area (Pokemon Tower lore).", x:82, y:34 },
      { id:"r4-dungeon", name:"Pokemon Tower / Cave (Dungeon)", type:"dungeon", meta:"3 trainers. Predictable themed encounters.", x:18, y:68 },
      { id:"r4-gym", name:"Fuchsia Gym", type:"gym", meta:"3 trainers then Koga (Poison).", x:82, y:68 },
      { id:"r4-grass2", name:"Safari-area Tall Grass", type:"tall-grass", meta:"Wilds (<=250 HP). Refresh when empty.", x:50, y:84 }
    ]
  },
  {
    id: 5,
    name: "Saffron / Cinnabar / Viridian hub",
    badge: "Giovanni (Ground)",
    cap: "300 HP",
    threshold: "40 cards",
    theme: ["#e3a86a", "#7a4f3a", "#a97a5a"],
    meta: "Final gym gate before Elite 4. Wilds up to 300 HP.",
    locations: [
      { id:"r5-center", name:"Viridian Pokemon Center", type:"pokemon-center", meta:"Heal: return full discard pile to deck; refresh potions.", x:50, y:18 },
      { id:"r5-grass1", name:"Route 22 Tall Grass", type:"tall-grass", meta:"Wilds (<=300 HP).", x:18, y:34 },
      { id:"r5-town", name:"Saffron / Cinnabar Town", type:"town", meta:"Late-game hub.", x:82, y:34 },
      { id:"r5-dungeon", name:"Victory Road approach (Dungeon)", type:"dungeon", meta:"3 trainers. Strong seeded encounters.", x:18, y:68 },
      { id:"r5-gym", name:"Viridian Gym", type:"gym", meta:"3 trainers then Giovanni (Ground). Final badge gate.", x:82, y:68 },
      { id:"r5-grass2", name:"Route 23 Tall Grass", type:"tall-grass", meta:"Wilds (<=300 HP). Refresh when empty.", x:50, y:84 }
    ]
  },
  {
    id: 6,
    name: "Indigo Plateau hub",
    badge: "Elite 4 + Champion",
    cap: "Anything left",
    threshold: "40 cards",
    theme: ["#c9a7ff", "#5a4a86", "#7a8ad0"],
    meta: "Elite 4 run. No Pokemon Center healing between fights. KO restarts run.",
    locations: [
      { id:"r6-center", name:"Indigo Plateau Pokemon Center", type:"pokemon-center", meta:"Last stop before run. No healing between Elite 4 fights.", x:50, y:16 },
      { id:"r6-e1", name:"Lorelei (Ice/Water)", type:"elite4", meta:"Elite 4 fight 1.", x:16, y:36 },
      { id:"r6-e2", name:"Bruno (Fighting)", type:"elite4", meta:"Elite 4 fight 2.", x:84, y:36 },
      { id:"r6-e3", name:"Agatha (Ghost/Poison)", type:"elite4", meta:"Elite 4 fight 3.", x:16, y:68 },
      { id:"r6-e4", name:"Lance (Dragon)", type:"elite4", meta:"Elite 4 fight 4.", x:84, y:68 },
      { id:"r6-champ", name:"Champion Blue (Mixed)", type:"elite4", meta:"Final fight. Win = Pokemon Champion.", x:50, y:86 }
    ]
  }
];

const PROMPTS = [
  { title: "Start of turn", text: "Draw 1 card. (If all your Pokemon are KO'd, wake at Pokemon Center: return full discard pile to deck and refresh potions. Elite 4 KO = restart the Elite 4 run.)" },
  { title: "Gain action tokens", text: "Optional: discard cards from hand to gain action tokens. Energy = 1 token. Pokemon = tokens equal to its retreat cost (that Pokemon can't be used until potion or Pokemon Center). Tokens can be saved." },
  { title: "Take actions", text: "Spend action tokens in any order (once per token). Actions: Move (adjacent location), Attack (standard TCG combat / engage), Heroic Action (interact: catch, potion, Pokemon Center, objective), Wild = any." },
  { title: "Encounter / catch", text: "If you enter/trigger an encounter, resolve standard TCG combat using physical cards. Catch = instead of an attack: discard 1 Energy from hand, flip coin (heads catch, tails escape). If target below half HP, flip a failed flip once. Defeated-not-caught wilds shuffle back into pool." },
  { title: "End / level up", text: "If a Pokemon defeated a wild/trainer Pokemon, it gains 1 same-species variant (max 3; main = highest HP). At 3 level-ups it may evolve (resets to 1 card). Update your physical deck/roster. End turn; next player clockwise." }
];

const state = {
  regionIndex: 0,
  playerCount: 2,
  selectedLocationId: null,
  promptIndex: 0,
  tokens: [],
  seedCounts: {},
  dragging: null,
  dragOffset: {x:0,y:0}
};

const els = {
  regionSelect: document.getElementById('regionSelect'),
  playerCount: document.getElementById('playerCount'),
  resetBtn: document.getElementById('resetBtn'),
  regionLabel: document.getElementById('regionLabel'),
  regionName: document.getElementById('regionName'),
  regionMeta: document.getElementById('regionMeta'),
  badgePill: document.getElementById('badgePill'),
  statCap: document.getElementById('statCap'),
  statThreshold: document.getElementById('statThreshold'),
  board: document.getElementById('board'),
  boardArt: document.getElementById('boardArt'),
  locationsLayer: document.getElementById('locationsLayer'),
  tokensLayer: document.getElementById('tokensLayer'),
  promptText: document.getElementById('promptText'),
  stepCounter: document.getElementById('stepCounter'),
  prevPrompt: document.getElementById('prevPrompt'),
  nextPrompt: document.getElementById('nextPrompt'),
  locationDetail: document.getElementById('locationDetail'),
  selectedLocationName: document.getElementById('selectedLocationName')
};

function currentRegion() { return REGIONS[state.regionIndex]; }

function defaultSeedCount(loc) {
  if (loc.type === 'pokemon-center' || loc.type === 'town') return 0;
  if (loc.type === 'elite4') return 0; // boss encounters, not tall-grass seed pools
  return 6 * state.playerCount;
}

function init() {
  REGIONS.forEach((r, i) => {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = `${r.id}. ${r.name}`;
    els.regionSelect.appendChild(opt);
  });
  els.regionSelect.addEventListener('change', e => { state.regionIndex = +e.target.value; resetHub(); });
  els.playerCount.addEventListener('change', e => { state.playerCount = +e.target.value; resetHub(); });
  els.resetBtn.addEventListener('click', resetHub);
  els.prevPrompt.addEventListener('click', () => { state.promptIndex = (state.promptIndex - 1 + PROMPTS.length) % PROMPTS.length; renderPrompt(); });
  els.nextPrompt.addEventListener('click', () => { state.promptIndex = (state.promptIndex + 1) % PROMPTS.length; renderPrompt(); });
  resetHub();
  window.addEventListener('resize', () => { /* layout is percent-based */ });
}

function resetHub() {
  const r = currentRegion();
  state.selectedLocationId = null;
  state.promptIndex = 0;
  state.seedCounts = {};
  r.locations.forEach(loc => { state.seedCounts[loc.id] = defaultSeedCount(loc); });
  placeTokens();
  render();
}

function placeTokens() {
  const r = currentRegion();
  const start = r.locations.find(l => l.type === 'pokemon-center') || r.locations[0];
  state.tokens = [];
  for (let i=0;i<state.playerCount;i++) {
    state.tokens.push({
      id: 'p'+(i+1),
      label: 'P'+(i+1),
      cls: 'p'+(i+1),
      x: start.x + (i- (state.playerCount-1)/2)*3.5,
      y: start.y + 6
    });
  }
}

function render() {
  const r = currentRegion();
  els.regionLabel.textContent = `Subregion ${r.id}`;
  els.regionName.textContent = r.name;
  els.regionMeta.textContent = r.meta;
  els.badgePill.textContent = r.id === 6 ? `Endgame: ${r.badge}` : `Badge: ${r.badge}`;
  els.statCap.textContent = r.cap;
  els.statThreshold.textContent = r.threshold;
  renderArt(r);
  renderLocations(r);
  renderTokens();
  renderPrompt();
  renderLocationDetail();
}

function renderArt(r) {
  const [a,b,c] = r.theme;
  els.boardArt.innerHTML = `
    <defs>
      <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${a}" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="${b}" stop-opacity="0.55"/>
      </linearGradient>
      <radialGradient id="g2" cx="50%" cy="45%" r="45%">
        <stop offset="0%" stop-color="${c}" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="${c}" stop-opacity="0"/>
      </radialGradient>
      <filter id="blur"><feGaussianBlur stdDeviation="2" /></filter>
    </defs>
    <rect x="0" y="0" width="1000" height="700" fill="url(#g1)"/>
    <ellipse cx="500" cy="360" rx="430" ry="270" fill="url(#g2)"/>
    <path d="M0,560 C180,520 260,620 420,590 C580,560 650,640 1000,590 L1000,700 L0,700 Z" fill="${b}" opacity="0.35"/>
    <path d="M120,140 C220,80 340,90 430,140 C520,190 620,120 760,150" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="10" stroke-linecap="round"/>
    <path d="M160,500 C260,430 360,470 470,430 C600,380 700,450 840,410" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="8" stroke-linecap="round"/>
    <circle cx="500" cy="350" r="210" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="3" stroke-dasharray="10 10"/>
    <circle cx="500" cy="350" r="285" fill="none" stroke="rgba(255,255,255,0.10)" stroke-width="2" stroke-dasharray="6 12"/>
    ${r.locations.map(l => `<line x1="500" y1="350" x2="${l.x*10}" y2="${l.y*7}" stroke="rgba(255,255,255,0.12)" stroke-width="2" />`).join('')}
    <g fill="rgba(255,255,255,0.10)">
      <circle cx="120" cy="120" r="26"/><circle cx="860" cy="120" r="22"/><circle cx="900" cy="560" r="30"/><circle cx="110" cy="560" r="24"/>
    </g>
    <text x="500" y="685" text-anchor="middle" font-size="18" fill="rgba(255,255,255,0.25)" font-family="Trebuchet MS, sans-serif">${r.name}</text>
  `;
}

function renderLocations(r) {
  els.locationsLayer.innerHTML = '';
  r.locations.forEach(loc => {
    const node = document.createElement('div');
    node.className = `location-node ${loc.type} ${state.selectedLocationId===loc.id ? 'selected' : ''}`;
    node.style.left = loc.x + '%';
    node.style.top = loc.y + '%';
    node.dataset.id = loc.id;
    const seed = state.seedCounts[loc.id] ?? 0;
    const seedLabel = (loc.type === 'pokemon-center' || loc.type === 'town') ? 'No seed pool' : (loc.type === 'elite4' ? 'Boss fight' : `Seed pool: ${seed} (face-down)`);
    node.innerHTML = `
      <div class="loc-type">${loc.type.replace('-', ' ')}</div>
      <div class="loc-name">${loc.name}</div>
      <div class="loc-meta">${loc.meta || ''}</div>
      <div class="loc-seed">${seedLabel}</div>
    `;
    node.addEventListener('click', () => { state.selectedLocationId = loc.id; renderLocations(r); renderLocationDetail(); });
    els.locationsLayer.appendChild(node);
  });
}

function renderTokens() {
  els.tokensLayer.innerHTML = '';
  state.tokens.forEach(t => {
    const el = document.createElement('div');
    el.className = `token ${t.cls}`;
    el.style.left = t.x + '%';
    el.style.top = t.y + '%';
    el.textContent = t.label;
    el.addEventListener('pointerdown', (e) => startDrag(e, t.id));
    els.tokensLayer.appendChild(el);
  });
}

function startDrag(e, tokenId) {
  e.preventDefault();
  const t = state.tokens.find(x => x.id === tokenId);
  if (!t) return;
  state.dragging = tokenId;
  const rect = els.board.getBoundingClientRect();
  state.dragOffset.x = (e.clientX - rect.left) / rect.width * 100 - t.x;
  state.dragOffset.y = (e.clientY - rect.top) / rect.height * 100 - t.y;
  e.target.classList.add('dragging');
  e.target.setPointerCapture(e.pointerId);
  const move = (ev) => {
    if (state.dragging !== tokenId) return;
    const r = els.board.getBoundingClientRect();
    t.x = Math.max(2, Math.min(98, (ev.clientX - r.left) / r.width * 100 - state.dragOffset.x));
    t.y = Math.max(2, Math.min(98, (ev.clientY - r.top) / r.height * 100 - state.dragOffset.y));
    renderTokens();
  };
  const up = (ev) => {
    state.dragging = null;
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', up);
    renderTokens();
  };
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', up);
}

function renderPrompt() {
  const p = PROMPTS[state.promptIndex];
  els.promptText.innerHTML = `<div class="eyebrow" style="margin-bottom:8px;">${p.title}</div><div>${p.text}</div>`;
  els.stepCounter.textContent = `Step ${state.promptIndex + 1}/${PROMPTS.length}`;
}

function renderLocationDetail() {
  const r = currentRegion();
  const loc = r.locations.find(l => l.id === state.selectedLocationId);
  if (!loc) {
    els.selectedLocationName.textContent = 'None selected';
    els.locationDetail.innerHTML = '<span class="muted">Click a location node on the board.</span>';
    return;
  }
  els.selectedLocationName.textContent = loc.name;
  const seed = state.seedCounts[loc.id] ?? 0;
  const isPool = !(loc.type === 'pokemon-center' || loc.type === 'town');
  const poolControls = isPool ? `
    <div class="seed-controls">
      <button class="btn secondary" id="seedMinus">-1</button>
      <span class="pill">Seed: ${seed}</span>
      <button class="btn secondary" id="seedPlus">+1</button>
      <button class="btn secondary" id="seedRefresh">Refresh to ${6*state.playerCount}</button>
    </div>
    <div class="muted small" style="margin-top:8px;">${loc.type === 'tall-grass' ? 'Tall grass refreshes when empty (rule). Defeated-not-caught shuffle back.' : loc.type === 'elite4' ? 'Boss fight slot (no tall-grass pool).' : 'Dungeon/gym seeded from collection by type/tier (not auto-refreshed like tall grass).'}</div>
  ` : `<div class="muted small" style="margin-top:8px;">No wild seed pool. Pokemon Center: return full discard pile to deck; refresh potions.</div>`;

  els.locationDetail.innerHTML = `
    <div class="detail-row"><span class="pill">${loc.type.replace('-', ' ')}</span></div>
    <div class="detail-row">${loc.meta || ''}</div>
    <div class="detail-row muted small">Subregion rule: wild cap ${r.cap}, threshold ${r.threshold}, Stage 1 wilds only, type/location-appropriate.</div>
    ${poolControls}
  `;

  if (isPool) {
    document.getElementById('seedMinus').onclick = () => { state.seedCounts[loc.id] = Math.max(0, (state.seedCounts[loc.id]||0)-1); renderLocations(r); renderLocationDetail(); };
    document.getElementById('seedPlus').onclick = () => { state.seedCounts[loc.id] = (state.seedCounts[loc.id]||0)+1; renderLocations(r); renderLocationDetail(); };
    document.getElementById('seedRefresh').onclick = () => { state.seedCounts[loc.id] = 6*state.playerCount; renderLocations(r); renderLocationDetail(); };
  }
}

init();
