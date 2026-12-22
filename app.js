const REGIONS = [
  {
    id: 1,
    name: "Pewter / Mt. Moon",
    badge: "Brock (Rock)",
    cap: "75 HP",
    threshold: "20 cards",
    theme: ["#7bbf6a", "#3a6a46", "#8ea86a"],
    meta: "Starting gym area. Stage 1 wilds up to 75 HP.",
    locations: [
      { id:"r1-center", name:"Pewter Pokemon Center", type:"pokemon-center", x:50, y:16, desc:"Heal up and reset your resources before heading back out." },
      { id:"r1-grass1", name:"Route 2 Tall Grass", type:"tall-grass", x:82, y:70, desc:"Wild Pokemon appear in the tall grass." },
      { id:"r1-town", name:"Pewter Town", type:"town", x:82, y:36, desc:"A safe town hub for planning your route." },
      { id:"r1-dungeon", name:"Mt. Moon", type:"dungeon", x:50, y:84, desc:"A cave dungeon with trainers and predictable cave Pokemon." },
      { id:"r1-gym", name:"Pewter Gym", type:"gym", x:18, y:36, desc:"Brock's Rock-type gym.", leader:"Brock (Rock)" },
      { id:"r1-grass2", name:"Route 3 Tall Grass", type:"tall-grass", x:18, y:70, desc:"More wild Pokemon along the road." }
    ]
  },
  {
    id: 2,
    name: "Cerulean / Vermilion",
    badge: "Misty (Water)",
    cap: "125 HP",
    threshold: "25 cards",
    theme: ["#6fb7e8", "#2f5f86", "#74c9c2"],
    meta: "Water-route hub. Wilds up to 125 HP.",
    locations: [
      { id:"r2-center", name:"Cerulean Pokemon Center", type:"pokemon-center", x:50, y:16, desc:"Heal up and reset your resources." },
      { id:"r2-grass1", name:"Route 24 Tall Grass", type:"tall-grass", x:82, y:36, desc:"Wild Pokemon appear in the tall grass." },
      { id:"r2-town", name:"Cerulean City", type:"town", x:82, y:70, desc:"A busy city hub between routes." },
      { id:"r2-dungeon", name:"Seaside Cave", type:"dungeon", x:50, y:84, desc:"A cave dungeon with trainers and type-appropriate encounters." },
      { id:"r2-gym", name:"Cerulean Gym", type:"gym", x:18, y:70, desc:"Misty's Water-type gym.", leader:"Misty (Water)" },
      { id:"r2-grass2", name:"Route 6 Tall Grass", type:"tall-grass", x:18, y:36, desc:"Wild Pokemon along the road to Vermilion." }
    ]
  },
  {
    id: 3,
    name: "Celadon / Rock Tunnel",
    badge: "Erika (Grass)",
    cap: "175 HP",
    threshold: "30 cards",
    theme: ["#8ed06a", "#4a6a3d", "#a6c86a"],
    meta: "Grass/cave hub. Wilds up to 175 HP.",
    locations: [
      { id:"r3-center", name:"Celadon Pokemon Center", type:"pokemon-center", x:50, y:16, desc:"Heal up and reset your resources." },
      { id:"r3-grass1", name:"Route 7 Tall Grass", type:"tall-grass", x:82, y:36, desc:"Wild Pokemon appear in the tall grass." },
      { id:"r3-town", name:"Celadon City", type:"town", x:82, y:70, desc:"A major city hub." },
      { id:"r3-dungeon", name:"Rock Tunnel", type:"dungeon", x:50, y:84, desc:"Dark cave with rock/cave-type encounters and trainers." },
      { id:"r3-gym", name:"Celadon Gym", type:"gym", x:18, y:70, desc:"Erika's Grass-type gym.", leader:"Erika (Grass)" },
      { id:"r3-grass2", name:"Route 8 Tall Grass", type:"tall-grass", x:18, y:36, desc:"Wild Pokemon along the route." }
    ]
  },
  {
    id: 4,
    name: "Fuchsia / Lavender",
    badge: "Koga (Poison)",
    cap: "250 HP",
    threshold: "40 cards",
    theme: ["#b79adf", "#5a4a78", "#8fa06f"],
    meta: "Poison/ghost-flavor hub. Wilds up to 250 HP.",
    locations: [
      { id:"r4-center", name:"Fuchsia Pokemon Center", type:"pokemon-center", x:50, y:16, desc:"Heal up and reset your resources." },
      { id:"r4-grass1", name:"Route 15 Tall Grass", type:"tall-grass", x:82, y:36, desc:"Wild Pokemon appear in the tall grass." },
      { id:"r4-town", name:"Lavender Town", type:"town", x:82, y:70, desc:"A quiet town near the tower." },
      { id:"r4-dungeon", name:"Pokemon Tower", type:"dungeon", x:50, y:84, desc:"A spooky dungeon with themed encounters and trainers." },
      { id:"r4-gym", name:"Fuchsia Gym", type:"gym", x:18, y:70, desc:"Koga's Poison-type gym.", leader:"Koga (Poison)" },
      { id:"r4-grass2", name:"Safari-area Tall Grass", type:"tall-grass", x:18, y:36, desc:"Dense grass with stronger wild Pokemon." }
    ]
  },
  {
    id: 5,
    name: "Saffron / Cinnabar / Viridian",
    badge: "Giovanni (Ground)",
    cap: "300 HP",
    threshold: "40 cards",
    theme: ["#e3a86a", "#7a4f3a", "#c28a62"],
    meta: "Final gym gate before Elite 4. Wilds up to 300 HP.",
    locations: [
      { id:"r5-center", name:"Viridian Pokemon Center", type:"pokemon-center", x:50, y:16, desc:"Last major stop before the endgame." },
      { id:"r5-grass1", name:"Route 22 Tall Grass", type:"tall-grass", x:82, y:36, desc:"Wild Pokemon appear in the tall grass." },
      { id:"r5-town", name:"Saffron City", type:"town", x:82, y:70, desc:"The big city hub." },
      { id:"r5-dungeon", name:"Victory Road Approach", type:"dungeon", x:50, y:84, desc:"A tough dungeon path with trainers and strong encounters." },
      { id:"r5-gym", name:"Viridian Gym", type:"gym", x:18, y:70, desc:"Giovanni's Ground-type gym.", leader:"Giovanni (Ground)" },
      { id:"r5-grass2", name:"Route 23 Tall Grass", type:"tall-grass", x:18, y:36, desc:"Wild Pokemon on the way to the Plateau." }
    ]
  },
  {
    id: 6,
    name: "Indigo Plateau",
    badge: "Elite 4 + Champion",
    cap: "Anything left",
    threshold: "40 cards",
    theme: ["#c9a7ff", "#5a4a86", "#7a8ad0"],
    meta: "Elite 4 run. No Pokemon Center healing between fights. KO restarts run.",
    locations: [
      { id:"r6-center", name:"Indigo Pokemon Center", type:"pokemon-center", x:50, y:16, desc:"Final stop before the Elite 4 run." },
      { id:"r6-e1", name:"Lorelei", type:"elite4", x:82, y:36, desc:"Elite 4 member #1.", leader:"Lorelei (Ice/Water)" },
      { id:"r6-e2", name:"Bruno", type:"elite4", x:82, y:70, desc:"Elite 4 member #2.", leader:"Bruno (Fighting)" },
      { id:"r6-e3", name:"Agatha", type:"elite4", x:50, y:84, desc:"Elite 4 member #3.", leader:"Agatha (Ghost/Poison)" },
      { id:"r6-e4", name:"Lance", type:"elite4", x:18, y:70, desc:"Elite 4 member #4.", leader:"Lance (Dragon)" },
      { id:"r6-champ", name:"Champion Blue", type:"elite4", x:18, y:36, desc:"Final champion fight.", leader:"Champion Blue (Mixed)" }
    ]
  }
];

const PROMPTS = [
  { title: "Start of turn", text: "Draw 1 card. If all your Pokemon are KO'd, wake at Pokemon Center: return full discard pile to deck and refresh potions. Elite 4 KO = restart the Elite 4 run." },
  { title: "Gain action tokens", text: "Discard cards from hand to gain action tokens. Energy = 1 token. Pokemon = tokens equal to its retreat cost (that Pokemon can't be used until potion or Pokemon Center). Tokens can be saved." },
  { title: "Take actions", text: "Spend action tokens in any order (once per token). Move (adjacent location), Attack (standard TCG combat / engage), Heroic Action (interact: catch, potion, Pokemon Center, objective), Wild = any." },
  { title: "Encounter / catch", text: "Resolve encounters with standard TCG combat using physical cards. Catch = instead of an attack: discard 1 Energy from hand, flip coin (heads catch, tails escape). If target below half HP, flip a failed flip once. Defeated-not-caught wilds shuffle back into pool." },
  { title: "End / level up", text: "If a Pokemon defeated a wild/trainer Pokemon, gain 1 same-species variant (max 3; main = highest HP). At 3 level-ups you may evolve (resets to 1 card). End turn; next player clockwise." }
];

const TRAINERS = {
  boy: { label: 'Boy', src: 'boy-trainer.jpeg', pos: 'center 18%' },
  girl: { label: 'Girl', src: 'lady-trainer.png', pos: 'center 18%' }
};

const state = {
  regionIndex: 0,
  playerCount: 2,
  selectedLocationId: null,
  promptIndex: 0,
  tokens: [],
  trainerChoices: ['boy', 'girl', 'boy', 'girl'],
  seedCounts: {},
  dragging: null,
  dragOffset: {x:0,y:0}
};

const els = {
  regionSelect: document.getElementById('regionSelect'),
  playerCount: document.getElementById('playerCount'),
  resetBtn: document.getElementById('resetBtn'),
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
  promptTitle: document.getElementById('promptTitle'),
  stepCounter: document.getElementById('stepCounter'),
  prevPrompt: document.getElementById('prevPrompt'),
  nextPrompt: document.getElementById('nextPrompt'),
  trainerSetup: document.getElementById('trainerSetup'),
  modalBackdrop: document.getElementById('modalBackdrop'),
  modalClose: document.getElementById('modalClose'),
  modalType: document.getElementById('modalType'),
  modalTitle: document.getElementById('modalTitle'),
  modalDesc: document.getElementById('modalDesc'),
  modalRules: document.getElementById('modalRules'),
  modalArt: document.getElementById('modalArt'),
  seedSection: document.getElementById('seedSection'),
  seedText: document.getElementById('seedText'),
  seedCount: document.getElementById('seedCount'),
  seedMinus: document.getElementById('seedMinus'),
  seedPlus: document.getElementById('seedPlus'),
  seedRefresh: document.getElementById('seedRefresh')
};

function currentRegion() { return REGIONS[state.regionIndex]; }
function hasSeedPool(loc) { return !['pokemon-center','town'].includes(loc.type); }
function defaultSeedCount(loc) {
  if (!hasSeedPool(loc)) return 0;
  if (loc.type === 'elite4') return 0;
  return 6 * state.playerCount;
}

function locationRules(region, loc) {
  const common = [
    `Subregion cap: ${region.cap}. Deck threshold for gym leader challenge: ${region.threshold}.`,
    "Wilds are Stage 1 only (Stage 2/3 must be evolved to)."
  ];
  switch (loc.type) {
    case 'tall-grass':
      return [
        `Seed this location with 6 face-down cards per player (${6*state.playerCount} total now) from your collection that fit this subregion (Stage 1, <= ${region.cap}, location-appropriate).`,
        "When the tall-grass pool is empty, refresh it to 6 per player.",
        "When a wild Pokemon is defeated and not caught, shuffle it back into the pool.",
        "Combat uses standard Pokemon TCG combat with physical cards.",
        "Catch (instead of an attack): discard 1 Energy from hand, flip a coin. Heads = catch, tails = escape. If the wild is below half HP, flip a failed flip once."
      ];
    case 'pokemon-center':
      return [
        "Return your full discard pile to your deck.",
        "Refresh potions.",
        "If all your Pokemon were knocked out, you wake up here.",
        "Elite 4 note: no Pokemon Center healing between Elite 4 fights (and KO during Elite 4 restarts the run)."
      ];
    case 'dungeon':
      return [
        "Dungeon is a consistent source of predictable, type-appropriate encounters (seeded from your collection by type/tier). Not refreshed like tall grass.",
        "Contains 3 trainers.",
        "Trainer fight: fight the trainer's first Pokemon. When that Pokemon is defeated, flip a coin: heads = trainer defeated, tails = trainer summons a second wild Pokemon.",
        "Clearing the dungeon's 3 trainers counts toward gym leader challenge gating (dungeon 3 + gym 3 + deck threshold)."
      ];
    case 'gym':
      return [
        `Gym leader: ${loc.leader || region.badge}. Proper type for the gym leader as accurately presented.`,
        "3 gym trainers must be defeated before challenging the leader.",
        "Gyms operate similarly to dungeons but do not summon wild Pokemon in the traditional sense.",
        "Gym leader has several Pokemon to defeat (not 1).",
        "Leader challenge gating: clear dungeon (3 trainers) + clear gym (3 trainers) + reach deck card count threshold.",
        `Threshold for this subregion: ${region.threshold}.`,
        "Win = badge for this subregion's gym; you can advance."
      ];
    case 'town':
      return [
        "Town hub for planning and moving through the subregion.",
        "Use this as a safe route/location node on the board (no special combat rule unless you decide one)."
      ];
    case 'elite4':
      return [
        `Elite 4 / Champion fight: ${loc.leader || loc.name}.`,
        "Fight Lorelei, Bruno, Agatha, Lance, then Champion Blue in sequence.",
        "No Pokemon Center healing between fights.",
        "KO during the Elite 4 run = restart the Elite 4 run (common-sense fill).",
        "Beat the Elite 4 and become Pokemon Champion."
      ];
    default:
      return common;
  }
}

const ART = {
  'tall-grass': 'tallgrass.jpeg',
  'pokemon-center': 'pokemoncenter.jpeg',
  'dungeon': 'dungeon.jpeg',
  'gym': 'gym.jpeg',
  'town': 'pewtertown.jpeg',
  'elite4': 'gym.jpeg'
};

function locArt(type) {
  const src = ART[type];
  if (src) return `<img src="${src}" alt="${type}" />`;
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#556"/></svg>`;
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
  els.modalClose.addEventListener('click', closeModal);
  els.modalBackdrop.addEventListener('click', (e) => { if (e.target === els.modalBackdrop) closeModal(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
  resetHub();
}

function resetHub() {
  const r = currentRegion();
  state.selectedLocationId = null;
  state.promptIndex = 0;
  state.seedCounts = {};
  r.locations.forEach(loc => { state.seedCounts[loc.id] = defaultSeedCount(loc); });
  placeTokens();
  render();
  closeModal();
}

function slotToPercent(index) {
  const slots = [
    {x:50, y:16},
    {x:82, y:36},
    {x:82, y:70},
    {x:50, y:84},
    {x:18, y:70},
    {x:18, y:36}
  ];
  return slots[index] || {x:50,y:50};
}

function placeTokens() {
  const r = currentRegion();
  const startIndex = Math.max(0, r.locations.findIndex(l => l.type === 'pokemon-center'));
  const start = slotToPercent(startIndex);
  state.tokens = [];
  const offsets = [
    {x:-3.5, y:5.5}, {x:3.5, y:5.5}, {x:-3.5, y:11}, {x:3.5, y:11}
  ];
  for (let i=0;i<state.playerCount;i++) {
    const o = offsets[i] || {x:(i*4), y:8};
    state.tokens.push({
      id: 'p'+(i+1),
      label: 'P'+(i+1),
      cls: 'p'+(i+1),
      trainer: state.trainerChoices[i] || (i % 2 === 0 ? 'boy' : 'girl'),
      x: Math.max(6, Math.min(94, start.x + o.x)),
      y: Math.max(6, Math.min(94, start.y + o.y))
    });
  }
  resolveOverlaps();
}

function resolveOverlaps() {
  // Separation must exceed the 50px token diameter, scaled to the board width.
  const bw = (els.board && els.board.getBoundingClientRect) ? els.board.getBoundingClientRect().width : 800;
  const minDist = Math.max(12, 5000 / Math.max(1, bw));
  for (let pass=0; pass<24; pass++) {
    for (let i=0;i<state.tokens.length;i++) {
      for (let j=i+1;j<state.tokens.length;j++) {
        const a = state.tokens[i], b = state.tokens[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let dist = Math.sqrt(dx*dx + dy*dy);
        if (dist === 0) { dx = 1; dy = 0.6; dist = Math.sqrt(dx*dx+dy*dy); }
        if (dist < minDist) {
          const push = (minDist - dist) / 2;
          const nx = dx / dist, ny = dy / dist;
          a.x = Math.max(4, Math.min(95, a.x - nx * push));
          a.y = Math.max(4, Math.min(95, a.y - ny * push));
          b.x = Math.max(4, Math.min(95, b.x + nx * push));
          b.y = Math.max(4, Math.min(95, b.y + ny * push));
        }
      }
    }
  }
}

function render() {
  const r = currentRegion();
  els.regionName.textContent = r.name;
  els.regionMeta.textContent = r.meta;
  els.badgePill.textContent = r.id === 6 ? r.badge : `${r.badge} badge`;
  els.statCap.textContent = r.cap;
  els.statThreshold.textContent = r.threshold;
  renderArt(r);
  renderLocations(r);
  renderTrainerSetup();
  renderTokens();
  renderPrompt();
}

function renderArt(r) {
  // Background image: use region1 art for region 1; fall back to gradient for others.
  const bg = document.getElementById('boardBg');
  const overlay = document.querySelector('.board-overlay');
  if (r.id === 1) {
    bg.style.display = '';
    bg.src = 'region1.jpeg';
    overlay.style.display = '';
  } else {
    bg.style.display = 'none';
    overlay.style.display = 'none';
  }
  const [a,b,c] = r.theme;
  const showPaint = r.id !== 1;
  els.boardArt.innerHTML = `
    <defs>
      <linearGradient id="bggrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${a}" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="${b}" stop-opacity="0.75"/>
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="45%" r="50%">
        <stop offset="0%" stop-color="${c}" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="${c}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    ${showPaint ? `<rect width="1200" height="980" fill="url(#bggrad)"/>
    <ellipse cx="600" cy="460" rx="470" ry="330" fill="url(#glow)"/>
    <path d="M0 700 C 160 660, 280 780, 430 730 C 590 675, 700 790, 900 730 C 1020 695, 1120 750, 1200 720 L1200 980 L0 920 Z" fill="${b}" opacity="0.35"/>` : ``}
    ${[...r.locations].sort((p,q)=>Math.atan2(p.y-50, p.x-50) - Math.atan2(q.y-50, q.x-50)).map((l, i) => { const ring = [...r.locations].sort((p,q)=>Math.atan2(p.y-50, p.x-50) - Math.atan2(q.y-50, q.x-50)); const n = ring[(i + 1) % ring.length]; return `<line x1="${l.x*12}" y1="${l.y*9.8}" x2="${n.x*12}" y2="${n.y*9.8}" stroke="rgba(255,255,255,0.35)" stroke-width="3" stroke-dasharray="8 10"/>`; }).join('')}
    <text x="600" y="960" text-anchor="middle" font-size="22" fill="rgba(255,255,255,0.28)" font-family="Trebuchet MS, sans-serif">${r.name}</text>
  `;
}

function renderLocations(r) {
  els.locationsLayer.innerHTML = '';
  r.locations.forEach((loc) => {
    const node = document.createElement('button');
    node.className = `loc-card ${loc.type}`;
    node.style.left = loc.x + '%';
    node.style.top = loc.y + '%';
    node.dataset.id = loc.id;
    node.innerHTML = `
      <div class="loc-art">${locArt(loc.type)}</div>
      <div class="loc-overlay">
        <div class="loc-type">${loc.type.replace('-', ' ')}</div>
        <div class="loc-name">${loc.name}</div>
      </div>
    `;
    node.addEventListener('click', () => openModal(loc.id));
    els.locationsLayer.appendChild(node);
  });
}

function renderTokens() {
  els.tokensLayer.innerHTML = '';
  state.tokens.forEach(t => {
    const tr = TRAINERS[t.trainer] || TRAINERS.boy;
    const el = document.createElement('div');
    el.className = `token ${t.cls}`;
    el.style.left = t.x + '%';
    el.style.top = t.y + '%';
    el.title = `${t.label} (${tr.label} trainer)`;
    el.innerHTML = `<img src="${tr.src}" alt="${tr.label} trainer" style="object-position:${tr.pos}" /><span class="token-label">${t.label}</span>`;
    el.addEventListener('pointerdown', (e) => startDrag(e, t.id));
    els.tokensLayer.appendChild(el);
  });
}

function renderTrainerSetup() {
  els.trainerSetup.innerHTML = '';
  for (let i=0;i<state.playerCount;i++) {
    const wrap = document.createElement('div');
    wrap.className = 'trainer-picker';
    wrap.innerHTML = `<span class="trainer-picker-label">P${i+1}</span>`;
    ['boy','girl'].forEach(key => {
      const tr = TRAINERS[key];
      const btn = document.createElement('button');
      btn.className = `trainer-choice ${(state.trainerChoices[i]||'boy')===key ? 'active' : ''}`;
      btn.title = `Player ${i+1}: ${tr.label} trainer`;
      btn.innerHTML = `<img src="${tr.src}" alt="${tr.label}" style="object-position:${tr.pos}" />`;
      btn.addEventListener('click', () => {
        state.trainerChoices[i] = key;
        const tok = state.tokens.find(t => t.id === 'p'+(i+1));
        if (tok) tok.trainer = key;
        renderTrainerSetup();
        renderTokens();
      });
      wrap.appendChild(btn);
    });
    els.trainerSetup.appendChild(wrap);
  }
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
  const up = () => {
    state.dragging = null;
    resolveOverlaps();
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', up);
    renderTokens();
  };
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', up);
}

function renderPrompt() {
  const p = PROMPTS[state.promptIndex];
  els.promptTitle.textContent = p.title;
  els.promptText.textContent = p.text;
  els.stepCounter.textContent = `${state.promptIndex + 1} / ${PROMPTS.length}`;
}

function openModal(locId) {
  state.selectedLocationId = locId;
  renderModal();
  els.modalBackdrop.classList.remove('hidden');
}
function closeModal() {
  els.modalBackdrop.classList.add('hidden');
}

function renderModal() {
  const r = currentRegion();
  const loc = r.locations.find(l => l.id === state.selectedLocationId);
  if (!loc) return;
  els.modalType.textContent = loc.type.replace('-', ' ');
  els.modalTitle.textContent = loc.name;
  els.modalDesc.textContent = loc.desc + (loc.leader ? ` Leader: ${loc.leader}.` : '');
  els.modalArt.innerHTML = locArt(loc.type);
  const rules = locationRules(r, loc);
  els.modalRules.innerHTML = rules.map(rule => `<li>${rule}</li>`).join('');

  const showSeeds = hasSeedPool(loc) && loc.type !== 'elite4';
  els.seedSection.style.display = showSeeds ? 'block' : (loc.type === 'elite4' ? 'block' : 'none');
  if (loc.type === 'elite4') {
    els.seedText.textContent = 'No wild seed pool. This is a boss encounter (seed/fight using your physical cards per the rules).';
    els.seedCount.textContent = '-';
    els.seedMinus.style.display = 'none';
    els.seedPlus.style.display = 'none';
    els.seedRefresh.style.display = 'none';
  } else if (showSeeds) {
    els.seedMinus.style.display = '';
    els.seedPlus.style.display = '';
    els.seedRefresh.style.display = '';
    const seed = state.seedCounts[loc.id] ?? 0;
    els.seedText.textContent = loc.type === 'tall-grass'
      ? `Face-down wild pool for this location. Default: ${6*state.playerCount} (6 per player). Refresh when empty. Defeated-not-caught shuffle back.`
      : `Seeded encounter pool for this location (type/tier appropriate). Default: ${6*state.playerCount} (6 per player).`;
    els.seedCount.textContent = String(seed);
    els.seedMinus.onclick = () => { state.seedCounts[loc.id] = Math.max(0, (state.seedCounts[loc.id]||0)-1); syncSeedUI(loc); };
    els.seedPlus.onclick = () => { state.seedCounts[loc.id] = (state.seedCounts[loc.id]||0)+1; syncSeedUI(loc); };
    els.seedRefresh.onclick = () => { state.seedCounts[loc.id] = 6*state.playerCount; syncSeedUI(loc); };
  } else {
    els.seedText.textContent = 'No seed pool for this location.';
    els.seedCount.textContent = '-';
    els.seedMinus.style.display = 'none';
    els.seedPlus.style.display = 'none';
    els.seedRefresh.style.display = 'none';
  }
}

function syncSeedUI(loc) {
  els.seedCount.textContent = String(state.seedCounts[loc.id] ?? 0);
  renderLocations(currentRegion());
  // keep modal open
}

init();


