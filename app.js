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
      { id:"r1-center", name:"Pewter Pokemon Center", type:"pokemon-center", x:50, y:15, desc:"Heal up and reset your resources before heading back out." },
      { id:"r1-grass1", name:"Route 2 Tall Grass", type:"tall-grass", x:18, y:36, desc:"Wild Pokemon appear in the tall grass." },
      { id:"r1-town", name:"Pewter Town", type:"town", x:82, y:36, desc:"A safe town hub for planning your route." },
      { id:"r1-dungeon", name:"Mt. Moon", type:"dungeon", x:18, y:66, desc:"A cave dungeon with trainers and predictable cave Pokemon." },
      { id:"r1-gym", name:"Pewter Gym", type:"gym", x:82, y:66, desc:"Brock's Rock-type gym.", leader:"Brock (Rock)" },
      { id:"r1-grass2", name:"Route 3 Tall Grass", type:"tall-grass", x:50, y:86, desc:"More wild Pokemon along the road." }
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
      { id:"r2-center", name:"Cerulean Pokemon Center", type:"pokemon-center", x:50, y:15, desc:"Heal up and reset your resources." },
      { id:"r2-grass1", name:"Route 24 Tall Grass", type:"tall-grass", x:18, y:36, desc:"Wild Pokemon appear in the tall grass." },
      { id:"r2-town", name:"Cerulean City", type:"town", x:82, y:36, desc:"A busy city hub between routes." },
      { id:"r2-dungeon", name:"Seaside Cave", type:"dungeon", x:18, y:66, desc:"A cave dungeon with trainers and type-appropriate encounters." },
      { id:"r2-gym", name:"Cerulean Gym", type:"gym", x:82, y:66, desc:"Misty's Water-type gym.", leader:"Misty (Water)" },
      { id:"r2-grass2", name:"Route 6 Tall Grass", type:"tall-grass", x:50, y:86, desc:"Wild Pokemon along the road to Vermilion." }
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
      { id:"r3-center", name:"Celadon Pokemon Center", type:"pokemon-center", x:50, y:15, desc:"Heal up and reset your resources." },
      { id:"r3-grass1", name:"Route 7 Tall Grass", type:"tall-grass", x:18, y:36, desc:"Wild Pokemon appear in the tall grass." },
      { id:"r3-town", name:"Celadon City", type:"town", x:82, y:36, desc:"A major city hub." },
      { id:"r3-dungeon", name:"Rock Tunnel", type:"dungeon", x:18, y:66, desc:"Dark cave with rock/cave-type encounters and trainers." },
      { id:"r3-gym", name:"Celadon Gym", type:"gym", x:82, y:66, desc:"Erika's Grass-type gym.", leader:"Erika (Grass)" },
      { id:"r3-grass2", name:"Route 8 Tall Grass", type:"tall-grass", x:50, y:86, desc:"Wild Pokemon along the route." }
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
      { id:"r4-center", name:"Fuchsia Pokemon Center", type:"pokemon-center", x:50, y:15, desc:"Heal up and reset your resources." },
      { id:"r4-grass1", name:"Route 15 Tall Grass", type:"tall-grass", x:18, y:36, desc:"Wild Pokemon appear in the tall grass." },
      { id:"r4-town", name:"Lavender Town", type:"town", x:82, y:36, desc:"A quiet town near the tower." },
      { id:"r4-dungeon", name:"Pokemon Tower", type:"dungeon", x:18, y:66, desc:"A spooky dungeon with themed encounters and trainers." },
      { id:"r4-gym", name:"Fuchsia Gym", type:"gym", x:82, y:66, desc:"Koga's Poison-type gym.", leader:"Koga (Poison)" },
      { id:"r4-grass2", name:"Safari-area Tall Grass", type:"tall-grass", x:50, y:86, desc:"Dense grass with stronger wild Pokemon." }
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
      { id:"r5-center", name:"Viridian Pokemon Center", type:"pokemon-center", x:50, y:15, desc:"Last major stop before the endgame." },
      { id:"r5-grass1", name:"Route 22 Tall Grass", type:"tall-grass", x:18, y:36, desc:"Wild Pokemon appear in the tall grass." },
      { id:"r5-town", name:"Saffron City", type:"town", x:82, y:36, desc:"The big city hub." },
      { id:"r5-dungeon", name:"Victory Road Approach", type:"dungeon", x:18, y:66, desc:"A tough dungeon path with trainers and strong encounters." },
      { id:"r5-gym", name:"Viridian Gym", type:"gym", x:82, y:66, desc:"Giovanni's Ground-type gym.", leader:"Giovanni (Ground)" },
      { id:"r5-grass2", name:"Route 23 Tall Grass", type:"tall-grass", x:50, y:86, desc:"Wild Pokemon on the way to the Plateau." }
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
      { id:"r6-center", name:"Indigo Pokemon Center", type:"pokemon-center", x:50, y:14, desc:"Final stop before the Elite 4 run." },
      { id:"r6-e1", name:"Lorelei", type:"elite4", x:17, y:36, desc:"Elite 4 member #1.", leader:"Lorelei (Ice/Water)" },
      { id:"r6-e2", name:"Bruno", type:"elite4", x:83, y:36, desc:"Elite 4 member #2.", leader:"Bruno (Fighting)" },
      { id:"r6-e3", name:"Agatha", type:"elite4", x:17, y:68, desc:"Elite 4 member #3.", leader:"Agatha (Ghost/Poison)" },
      { id:"r6-e4", name:"Lance", type:"elite4", x:83, y:68, desc:"Elite 4 member #4.", leader:"Lance (Dragon)" },
      { id:"r6-champ", name:"Champion Blue", type:"elite4", x:50, y:88, desc:"Final champion fight.", leader:"Champion Blue (Mixed)" }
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

function locArt(type) {
  const common = (inner) => `<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  if (type === 'tall-grass') return common(`
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#9fd7ff"/><stop offset="100%" stop-color="#dff3ff"/></linearGradient></defs>
    <rect width="200" height="120" fill="url(#sky)"/>
    <rect y="72" width="200" height="48" fill="#6db85f"/>
    <rect y="86" width="200" height="34" fill="#58a34d"/>
    <circle cx="160" cy="28" r="10" fill="#ffe36f"/>
    <g fill="#3f8f3a">
      <path d="M20 92 l10-38 10 38z"/><path d="M38 94 l12-46 12 46z"/><path d="M60 92 l10-34 10 34z"/>
      <path d="M82 96 l14-52 14 52z"/><path d="M110 92 l10-36 10 36z"/><path d="M130 95 l13-48 13 48z"/>
      <path d="M156 92 l10-34 10 34z"/><path d="M172 94 l9-28 9 28z"/>
    </g>
    <g fill="#7fd06a" opacity="0.9">
      <path d="M28 92 l8-28 8 28z"/><path d="M92 96 l10-38 10 38z"/><path d="M142 94 l8-30 8 30z"/>
    </g>`);
  if (type === 'pokemon-center') return common(`
    <defs><linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#bfe9ff"/><stop offset="100%" stop-color="#eef9ff"/></linearGradient></defs>
    <rect width="200" height="120" fill="url(#sky2)"/>
    <rect y="84" width="200" height="36" fill="#8ccf7a"/>
    <rect x="45" y="48" width="110" height="46" rx="6" fill="#f5f3ef"/>
    <rect x="45" y="48" width="110" height="10" rx="6" fill="#e65a5a"/>
    <path d="M38 52 L100 20 L162 52 Z" fill="#e65a5a"/>
    <rect x="92" y="70" width="16" height="24" rx="2" fill="#8fd3f5"/>
    <circle cx="100" cy="52" r="10" fill="#fff" stroke="#d84a4a" stroke-width="3"/>
    <circle cx="100" cy="52" r="3" fill="#fff" stroke="#d84a4a" stroke-width="2"/>
    <line x1="90" y1="52" x2="110" y2="52" stroke="#d84a4a" stroke-width="3"/>
    <rect x="58" y="68" width="18" height="14" rx="2" fill="#bde7ff"/>
    <rect x="124" y="68" width="18" height="14" rx="2" fill="#bde7ff"/>`);
  if (type === 'dungeon') return common(`
    <defs><linearGradient id="sky3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#8aa0b8"/><stop offset="100%" stop-color="#c7d2db"/></linearGradient></defs>
    <rect width="200" height="120" fill="url(#sky3)"/>
    <path d="M0 90 L35 55 L70 72 L105 38 L145 68 L200 50 L200 120 L0 120 Z" fill="#7a7f86"/>
    <path d="M0 120 L0 95 L30 78 L60 92 L95 70 L130 90 L170 76 L200 92 L200 120 Z" fill="#656a72"/>
    <path d="M82 120 L82 82 C82 66 118 66 118 82 L118 120 Z" fill="#2f3238"/>
    <path d="M88 120 L88 86 C88 74 112 74 112 86 L112 120 Z" fill="#1f2228"/>
    <rect y="108" width="200" height="12" fill="#5a8d55"/>`);
  if (type === 'gym') return common(`
    <defs><linearGradient id="sky4" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffe7a8"/><stop offset="100%" stop-color="#fff6da"/></linearGradient></defs>
    <rect width="200" height="120" fill="url(#sky4)"/>
    <rect y="84" width="200" height="36" fill="#8bc275"/>
    <rect x="42" y="46" width="116" height="48" rx="4" fill="#efe6d8"/>
    <path d="M34 50 L100 18 L166 50 Z" fill="#6a8fc8"/>
    <rect x="90" y="68" width="20" height="26" rx="2" fill="#8a6a4f"/>
    <rect x="56" y="60" width="18" height="18" rx="2" fill="#bde3ff"/>
    <rect x="126" y="60" width="18" height="18" rx="2" fill="#bde3ff"/>
    <circle cx="100" cy="44" r="8" fill="#f2c94c" stroke="#b8891f" stroke-width="2"/>
    <text x="100" y="47" text-anchor="middle" font-size="8" font-family="Trebuchet MS" fill="#7a5a10">GYM</text>`);
  if (type === 'town') return common(`
    <defs><linearGradient id="sky5" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#bfe6ff"/><stop offset="100%" stop-color="#eef9ff"/></linearGradient></defs>
    <rect width="200" height="120" fill="url(#sky5)"/>
    <rect y="84" width="200" height="36" fill="#7fc06e"/>
    <rect x="20" y="62" width="38" height="28" fill="#f2d9b8"/><path d="M16 62 L39 42 L62 62 Z" fill="#d9786a"/>
    <rect x="68" y="54" width="46" height="36" fill="#f5efe6"/><path d="M62 54 L91 30 L120 54 Z" fill="#7aa6d8"/>
    <rect x="128" y="64" width="34" height="26" fill="#ecdcc8"/><path d="M124 64 L145 46 L166 64 Z" fill="#cf7f6f"/>
    <rect x="86" y="74" width="10" height="16" fill="#8a6a4f"/>
    <rect x="34" y="72" width="8" height="8" fill="#bde7ff"/><rect x="141" y="74" width="8" height="8" fill="#bde7ff"/>`);
  if (type === 'elite4') return common(`
    <defs><linearGradient id="sky6" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d8c7ff"/><stop offset="100%" stop-color="#f4efff"/></linearGradient></defs>
    <rect width="200" height="120" fill="url(#sky6)"/>
    <rect y="86" width="200" height="34" fill="#9a93b8"/>
    <rect x="55" y="44" width="90" height="46" fill="#ece8f6"/>
    <path d="M45 48 L100 18 L155 48 Z" fill="#7a6bb0"/>
    <rect x="68" y="58" width="10" height="32" fill="#cfc7e8"/>
    <rect x="95" y="58" width="10" height="32" fill="#cfc7e8"/>
    <rect x="122" y="58" width="10" height="32" fill="#cfc7e8"/>
    <rect x="90" y="72" width="20" height="18" fill="#8a7ac0"/>
    <circle cx="100" cy="42" r="6" fill="#ffd86a"/>`);
  return common(`<rect width="200" height="120" fill="#777"/>`);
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

function placeTokens() {
  const r = currentRegion();
  const start = r.locations.find(l => l.type === 'pokemon-center') || r.locations[0];
  state.tokens = [];
  for (let i=0;i<state.playerCount;i++) {
    state.tokens.push({
      id: 'p'+(i+1),
      label: 'P'+(i+1),
      cls: 'p'+(i+1),
      x: start.x + (i - (state.playerCount-1)/2)*3.2,
      y: start.y + 8
    });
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
  renderTokens();
  renderPrompt();
}

function renderArt(r) {
  const [a,b,c] = r.theme;
  els.boardArt.innerHTML = `
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${a}" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="${b}" stop-opacity="0.75"/>
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="45%" r="50%">
        <stop offset="0%" stop-color="${c}" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="${c}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1200" height="760" fill="url(#bg)"/>
    <ellipse cx="600" cy="390" rx="470" ry="290" fill="url(#glow)"/>
    <path d="M0 560 C 160 520, 280 640, 430 590 C 590 535, 700 650, 900 590 C 1020 555, 1120 610, 1200 580 L1200 760 L0 760 Z" fill="${b}" opacity="0.35"/>
    <path d="M70 150 C 200 90, 340 110, 460 160 C 580 210, 710 130, 860 160 C 960 180, 1040 150, 1130 170" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="14" stroke-linecap="round"/>
    <path d="M150 620 C 280 560, 390 590, 500 550 C 640 500, 760 560, 900 520 C 980 498, 1050 520, 1120 500" fill="none" stroke="rgba(255,255,255,0.10)" stroke-width="10" stroke-linecap="round"/>
    ${r.locations.map(l => `<line x1="${l.x*12}" y1="${l.y*7.6}" x2="${nearestCenterX(r,l)*12}" y2="${nearestCenterY(r,l)*7.6}" stroke="rgba(255,255,255,0.13)" stroke-width="3" stroke-dasharray="8 10"/>`).join('')}
    <g fill="rgba(255,245,200,0.12)">
      <circle cx="120" cy="120" r="28"/><circle cx="1080" cy="110" r="24"/><circle cx="1080" cy="640" r="34"/><circle cx="120" cy="640" r="26"/>
    </g>
    <text x="600" y="735" text-anchor="middle" font-size="22" fill="rgba(255,255,255,0.22)" font-family="Trebuchet MS, sans-serif">${r.name}</text>
  `;
}

function nearestCenterX(r, loc) { if (loc.type === 'pokemon-center') return loc.x; return 50; }
function nearestCenterY(r, loc) { if (loc.type === 'pokemon-center') return loc.y; return 50; }

function renderLocations(r) {
  els.locationsLayer.innerHTML = '';
  r.locations.forEach(loc => {
    const node = document.createElement('button');
    node.className = `loc-card ${loc.type}`;
    node.style.left = loc.x + '%';
    node.style.top = loc.y + '%';
    node.dataset.id = loc.id;
    const seed = state.seedCounts[loc.id] ?? 0;
    let foot = '';
    if (loc.type === 'tall-grass') foot = `Seeds: ${seed} face-down`;
    else if (loc.type === 'dungeon' || loc.type === 'gym') foot = `Seeded encounter (${seed})`;
    else if (loc.type === 'elite4') foot = loc.leader || 'Boss fight';
    else if (loc.type === 'pokemon-center') foot = 'Heal / refresh';
    else foot = 'Route hub';
    node.innerHTML = `
      <div class="loc-art">${locArt(loc.type)}</div>
      <div class="loc-type">${loc.type.replace('-', ' ')}</div>
      <div class="loc-name">${loc.name}</div>
      <div class="loc-foot">${foot}</div>
    `;
    node.addEventListener('click', () => openModal(loc.id));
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
  const up = () => {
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
