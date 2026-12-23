const API = 'https://api.tcgdex.net/v2/en';

const REGIONS = [
  { id: 1, name: "Pewter / Mt. Moon", badge: "Brock (Rock)", cap: 75, capLabel: "75 HP", threshold: "20 cards", theme: ["#7bbf6a", "#3a6a46", "#8ea86a"], meta: "Starting gym area. Stage 1 wilds up to 75 HP.", typeBias: { 'tall-grass': ['Grass','Psychic','Colorless','Lightning'], dungeon: ['Fighting','Psychic','Colorless'], gym: ['Fighting'] },
    locations: [
      { id:"r1-center", name:"Pewter Pokemon Center", type:"pokemon-center", x:50, y:16, desc:"Heal up and reset your resources before heading back out." },
      { id:"r1-grass1", name:"Route 2 Tall Grass", type:"tall-grass", x:82, y:70, desc:"Wild Pokemon appear in the tall grass." },
      { id:"r1-town", name:"Pewter Town", type:"town", x:82, y:36, desc:"A safe town hub for planning your route." },
      { id:"r1-dungeon", name:"Mt. Moon", type:"dungeon", x:50, y:84, desc:"A cave dungeon with trainers and predictable cave Pokemon." },
      { id:"r1-gym", name:"Pewter Gym", type:"gym", x:18, y:36, desc:"Brock's Rock-type gym.", leader:"Brock (Rock)" },
      { id:"r1-grass2", name:"Route 3 Tall Grass", type:"tall-grass", x:18, y:70, desc:"More wild Pokemon along the road." }
    ] },
  { id: 2, name: "Cerulean / Vermilion", badge: "Misty (Water)", cap: 125, capLabel: "125 HP", threshold: "25 cards", theme: ["#6fb7e8", "#2f5f86", "#74c9c2"], meta: "Water-route hub. Wilds up to 125 HP.", typeBias: { 'tall-grass':['Water','Grass','Colorless','Lightning'], dungeon:['Water','Lightning','Fighting'], gym:['Water'] },
    locations: [
      { id:"r2-center", name:"Cerulean Pokemon Center", type:"pokemon-center", x:50, y:16, desc:"Heal up and reset your resources." },
      { id:"r2-grass1", name:"Route 24 Tall Grass", type:"tall-grass", x:82, y:36, desc:"Wild Pokemon appear in the tall grass." },
      { id:"r2-town", name:"Cerulean City", type:"town", x:82, y:70, desc:"A busy city hub between routes." },
      { id:"r2-dungeon", name:"Seaside Cave", type:"dungeon", x:50, y:84, desc:"A cave dungeon with trainers and type-appropriate encounters." },
      { id:"r2-gym", name:"Cerulean Gym", type:"gym", x:18, y:70, desc:"Misty's Water-type gym.", leader:"Misty (Water)" },
      { id:"r2-grass2", name:"Route 6 Tall Grass", type:"tall-grass", x:18, y:36, desc:"Wild Pokemon along the road to Vermilion." }
    ] },
  { id: 3, name: "Celadon / Rock Tunnel", badge: "Erika (Grass)", cap: 175, capLabel: "175 HP", threshold: "30 cards", theme: ["#8ed06a", "#4a6a3d", "#a6c86a"], meta: "Grass/cave hub. Wilds up to 175 HP.", typeBias: { 'tall-grass':['Grass','Colorless','Fairy'], dungeon:['Fighting','Psychic','Darkness'], gym:['Grass'] },
    locations: [
      { id:"r3-center", name:"Celadon Pokemon Center", type:"pokemon-center", x:50, y:16, desc:"Heal up and reset your resources." },
      { id:"r3-grass1", name:"Route 7 Tall Grass", type:"tall-grass", x:82, y:36, desc:"Wild Pokemon appear in the tall grass." },
      { id:"r3-town", name:"Celadon City", type:"town", x:82, y:70, desc:"A major city hub." },
      { id:"r3-dungeon", name:"Rock Tunnel", type:"dungeon", x:50, y:84, desc:"Dark cave with rock/cave-type encounters and trainers." },
      { id:"r3-gym", name:"Celadon Gym", type:"gym", x:18, y:70, desc:"Erika's Grass-type gym.", leader:"Erika (Grass)" },
      { id:"r3-grass2", name:"Route 8 Tall Grass", type:"tall-grass", x:18, y:36, desc:"Wild Pokemon along the route." }
    ] },
  { id: 4, name: "Fuchsia / Lavender", badge: "Koga (Poison)", cap: 250, capLabel: "250 HP", threshold: "40 cards", theme: ["#b79adf", "#5a4a78", "#8fa06f"], meta: "Poison/ghost-flavor hub. Wilds up to 250 HP.", typeBias: { 'tall-grass':['Psychic','Grass','Colorless','Darkness'], dungeon:['Psychic','Darkness'], gym:['Psychic','Darkness'] },
    locations: [
      { id:"r4-center", name:"Fuchsia Pokemon Center", type:"pokemon-center", x:50, y:16, desc:"Heal up and reset your resources." },
      { id:"r4-grass1", name:"Route 15 Tall Grass", type:"tall-grass", x:82, y:36, desc:"Wild Pokemon appear in the tall grass." },
      { id:"r4-town", name:"Lavender Town", type:"town", x:82, y:70, desc:"A quiet town near the tower." },
      { id:"r4-dungeon", name:"Pokemon Tower", type:"dungeon", x:50, y:84, desc:"A spooky dungeon with themed encounters and trainers." },
      { id:"r4-gym", name:"Fuchsia Gym", type:"gym", x:18, y:70, desc:"Koga's Poison-type gym.", leader:"Koga (Poison)" },
      { id:"r4-grass2", name:"Safari-area Tall Grass", type:"tall-grass", x:18, y:36, desc:"Dense grass with stronger wild Pokemon." }
    ] },
  { id: 5, name: "Saffron / Cinnabar / Viridian", badge: "Giovanni (Ground)", cap: 300, capLabel: "300 HP", threshold: "40 cards", theme: ["#e3a86a", "#7a4f3a", "#c28a62"], meta: "Final gym gate before Elite 4. Wilds up to 300 HP.", typeBias: { 'tall-grass':['Fighting','Fire','Colorless','Psychic'], dungeon:['Fighting','Fire','Colorless'], gym:['Fighting'] },
    locations: [
      { id:"r5-center", name:"Viridian Pokemon Center", type:"pokemon-center", x:50, y:16, desc:"Last major stop before the endgame." },
      { id:"r5-grass1", name:"Route 22 Tall Grass", type:"tall-grass", x:82, y:36, desc:"Wild Pokemon appear in the tall grass." },
      { id:"r5-town", name:"Saffron City", type:"town", x:82, y:70, desc:"The big city hub." },
      { id:"r5-dungeon", name:"Victory Road Approach", type:"dungeon", x:50, y:84, desc:"A tough dungeon path with trainers and strong encounters." },
      { id:"r5-gym", name:"Viridian Gym", type:"gym", x:18, y:70, desc:"Giovanni's Ground-type gym.", leader:"Giovanni (Ground)" },
      { id:"r5-grass2", name:"Route 23 Tall Grass", type:"tall-grass", x:18, y:36, desc:"Wild Pokemon on the way to the Plateau." }
    ] },
  { id: 6, name: "Indigo Plateau", badge: "Elite 4 + Champion", cap: 9999, capLabel: "Anything left", threshold: "40 cards", theme: ["#c9a7ff", "#5a4a86", "#7a8ad0"], meta: "Elite 4 run. No Pokemon Center healing between fights. KO restarts run.", typeBias: { elite4:['Water','Fighting','Psychic','Dragon','Darkness','Colorless','Fire'] },
    locations: [
      { id:"r6-center", name:"Indigo Pokemon Center", type:"pokemon-center", x:50, y:16, desc:"Final stop before the Elite 4 run." },
      { id:"r6-e1", name:"Lorelei", type:"elite4", x:82, y:36, desc:"Elite 4 member #1.", leader:"Lorelei (Ice/Water)" },
      { id:"r6-e2", name:"Bruno", type:"elite4", x:82, y:70, desc:"Elite 4 member #2.", leader:"Bruno (Fighting)" },
      { id:"r6-e3", name:"Agatha", type:"elite4", x:50, y:84, desc:"Elite 4 member #3.", leader:"Agatha (Ghost/Poison)" },
      { id:"r6-e4", name:"Lance", type:"elite4", x:18, y:70, desc:"Elite 4 member #4.", leader:"Lance (Dragon)" },
      { id:"r6-champ", name:"Champion Blue", type:"elite4", x:18, y:36, desc:"Final champion fight.", leader:"Champion Blue (Mixed)" }
    ] }
];


// Lore-accurate Kanto (RBY) encounter pools by region/location type.
// Names are Pokemon species names as used by TCGdex. This is used for "Lore accurate" seeding.
// (RBY reference: Kanto routes/towns/caves/gym leader types.)
const LORE = {
  1: {
    'tall-grass': ['Pidgey','Rattata','Spearow','Nidoranâ™€','Nidoranâ™‚','Jigglypuff','Mankey','Caterpie','Weedle','Pikachu'],
    dungeon: ['Zubat','Geodude','Paras','Clefairy','Sandshrew'],
    gym: ['Geodude','Onix','Rhyhorn','Graveler'],
    town: []
  },
  2: {
    'tall-grass': ['Oddish','Bellsprout','Pidgey','Meowth','Abra','Caterpie','Weedle','Psyduck','Krabby','Venonat'],
    dungeon: ['Tentacool','Horsea','Krabby','Voltorb','Magnemite','Zubat','Golbat'],
    gym: ['Staryu','Starmie','Psyduck','Goldeen','Horsea','Seel'],
    town: []
  },
  3: {
    'tall-grass': ['Oddish','Bellsprout','Meowth','Pidgey','Vulpix','Growlithe','Pidgeotto','Sandshrew'],
    dungeon: ['Zubat','Geodude','Machop','Onix','Graveler','Cubone','Voltorb'],
    gym: ['Bellsprout','Weepinbell','Tangela','Oddish','Exeggcute','Victreebel'],
    town: []
  },
  4: {
    'tall-grass': ['Venonat','Doduo','Exeggcute','Rhyhorn','Ponyta','Fearow','Nidorino','Nidorina'],
    dungeon: ['Gastly','Haunter','Cubone','Zubat','Golbat'],
    gym: ['Koffing','Weezing','Muk','Grimer','Ekans','Arbok'],
    town: []
  },
  5: {
    'tall-grass': ['Rattata','Spearow','Ekans','Sandshrew','Mankey','Fearow','Ditto','Doduo'],
    dungeon: ['Machop','Machoke','Geodude','Graveler','Onix','Zubat','Golbat'],
    gym: ['Rhyhorn','Dugtrio','Nidoqueen','Nidoking','Persian','Rhydon'],
    town: []
  },
  6: {
    'tall-grass': [],
    dungeon: [],
    gym: [],
    town: [],
    elite4: ['Dewgong','Cloyster','Slowbro','Jynx','Lapras','Onix','Hitmonchan','Hitmonlee','Machamp','Gengar','Golbat','Haunter','Arbok','Dragonair','Dragonite','Aerodactyl','Gyarados','Pidgeot','Alakazam','Rhydon','Arcanine','Exeggutor']
  }
};


// Factual Kanto (RBY) leader/Elite 4 species reference (lore). Used for digital boss seeding only.
const LEADER_SPECIES = {
  1: ['Geodude','Onix'],
  2: ['Staryu','Starmie','Psyduck','Goldeen','Horsea','Seel'],
  3: ['Victreebel','Tangela','Vileplume','Bellsprout','Oddish'],
  4: ['Koffing','Muk','Weezing','Ekans','Arbok'],
  5: ['Rhyhorn','Dugtrio','Nidoqueen','Nidoking','Rhydon','Persian'],
  6: {
    0: ['Dewgong','Cloyster','Slowbro','Jynx','Lapras'], // Lorelei
    1: ['Onix','Hitmonchan','Hitmonlee','Machamp'], // Bruno
    2: ['Gengar','Golbat','Haunter','Arbok'], // Agatha
    3: ['Gyarados','Dragonair','Aerodactyl','Dragonite'], // Lance
    4: ['Pidgeot','Alakazam','Rhydon','Exeggutor','Gyarados','Arcanine'] // Blue
  }
};

const PROMPTS = [
  { title: "Start of turn", text: "Draw 1 card. If all your Pokemon are KO'd, wake at Pokemon Center: return full discard pile to deck. Potions refill at Town Centers. Elite 4 KO = restart the Elite 4 run." },
  { title: "Gain action tokens", text: "Discard cards from hand to gain action tokens. Energy = 1 token. Pokemon = tokens equal to its retreat cost (that Pokemon can't be used until potion or Pokemon Center). Tokens can be saved." },
  { title: "Take actions", text: "Spend action tokens in any order (once per token). Move (adjacent location), Attack (standard TCG combat / engage), Heroic Action (interact: catch, potion, Pokemon Center, objective), Wild = any." },
  { title: "Encounter / catch", text: "Resolve encounters with standard TCG combat using physical cards. Catch = instead of an attack: discard 1 Energy from hand, flip coin (heads catch, tails escape). If target below half HP, flip a failed flip once. Defeated-not-caught wilds shuffle back into pool." },
  { title: "End / level up", text: "If a Pokemon defeated a wild/trainer Pokemon, gain 1 same-species variant (max 3; main = highest HP). At 3 level-ups you may evolve (resets to 1 card). End turn; next player clockwise." }
];

const TRAINERS = {
  ethan: { label: 'Ethan', src: 'boy-trainer.jpeg', pos: 'center 18%' },
  trainer: { label: 'Trainer', src: 'boy-trainer.jpeg', pos: 'center 18%' },
  dawn: { label: 'Dawn', src: 'lady-trainer.png', pos: 'center 18%' },
  serena: { label: 'Serena', src: 'lady-trainer.png', pos: 'center 18%' }
};

function uid() { return 'c' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); }
function clamp(n,a,b){ return Math.max(a, Math.min(b,n)); }
function shuffle(arr){ const a=[...arr]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function escapeHtml(s){ return String(s??'').replace(/[&<>"']/g, m=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m])); }

const state = {
  regionIndex: 0,
  playerCount: 1,
  selectedLocationId: null,
  promptIndex: 0,
  tokens: [],
  trainerChoices: ['ethan', 'trainer', 'dawn', 'serena'],
  seedCounts: {},
  locationPools: {}, // locId -> [cardInstance]
  activePlayer: 0,
  players: [],
  currentWild: null, // { card, damage, locId, context? }
  log: [],
  seedMode: 'lore', // 'lore' | 'chaos' (collection mode concept only)
  pendingAction: null, // 'move' | 'attack' | 'heroic' | null
  dragging: null,
  dragOffset: {x:0,y:0},
  gymProgress: {}, // regionId -> { dungeonCleared, gymTrainersCleared, leaderDefeated, badgeEarned, eliteIndex }
  encounterContext: null, // { kind:'dungeon-trainer'|'gym-trainer'|'gym-leader'|'elite', regionId, trainerIndex, pokemonIndex, awaitingCoinFlip }
  history: [],
  cardView: 'art' // 'art' | 'details'
};

const els = {
  regionSelect: document.getElementById('regionSelect'),
  playerCount: document.getElementById('playerCount'),
  resetBtn: document.getElementById('resetBtn'),
  newGameBtn: document.getElementById('newGameBtn'),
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
  modalRulesSection: document.getElementById('modalRulesSection'),
  modalArt: document.getElementById('modalArt'),
  modalActions: document.getElementById('modalActions'),
  seedSection: document.getElementById('seedSection'),
  seedText: document.getElementById('seedText'),
  seedCount: document.getElementById('seedCount'),
  seedMinus: document.getElementById('seedMinus'),
  seedPlus: document.getElementById('seedPlus'),
  seedRefresh: document.getElementById('seedRefresh'),
  activePlayerSelect: document.getElementById('activePlayerSelect'),
  drawBtn: document.getElementById('drawBtn'),
  addActionTokenBtn: document.getElementById('addActionTokenBtn'),
  spendActionTokenBtn: document.getElementById('spendActionTokenBtn'),
  pokemonCenterBtn: document.getElementById('pokemonCenterBtn'),
  playerStatus: document.getElementById('playerStatus'),
  activeSlot: document.getElementById('activeSlot'),
  activeMeta: document.getElementById('activeMeta'),
  benchSlots: document.getElementById('benchSlots'),
  benchMeta: document.getElementById('benchMeta'),
  handCards: document.getElementById('handCards'),
  handCount: document.getElementById('handCount'),
  deckCount: document.getElementById('deckCount'),
  discardCount: document.getElementById('discardCount'),
  discardPeek: document.getElementById('discardPeek'),
  shuffleBtn: document.getElementById('shuffleBtn'),
  searchName: document.getElementById('searchName'),
  searchStage: document.getElementById('searchStage'),
  searchType: document.getElementById('searchType'),
  searchHpMax: document.getElementById('searchHpMax'),
  searchBtn: document.getElementById('searchBtn'),
  searchResults: document.getElementById('searchResults'),
  starterType: document.getElementById('starterType'),
  addEnergyBtn: document.getElementById('addEnergyBtn'),
  draw5Btn: document.getElementById('draw5Btn'),
  seedWildBtn: document.getElementById('seedWildBtn'),
  seedStatus: document.getElementById('seedStatus'),
  poolCards: document.getElementById('poolCards'),
  poolCount: document.getElementById('poolCount'),
  revealWildBtn: document.getElementById('revealWildBtn'),
  shufflePoolBtn: document.getElementById('shufflePoolBtn'),
  wildSlot: document.getElementById('wildSlot'),
  wildDamageBtn: document.getElementById('wildDamageBtn'),
  wildDamage50Btn: document.getElementById('wildDamage50Btn'),
  wildHealBtn: document.getElementById('wildHealBtn'),
  catchBtn: document.getElementById('catchBtn'),
  wildDefeatBtn: document.getElementById('wildDefeatBtn'),
  wildEscapeBtn: document.getElementById('wildEscapeBtn'),
  battleLog: document.getElementById('battleLog'),
  encounterLocationLabel: document.getElementById('encounterLocationLabel')
};

function currentRegion() { return REGIONS[state.regionIndex]; }
function activePlayer() { return state.players[state.activePlayer]; }
function getLocation(locId) { return currentRegion().locations.find(l=>l.id===locId) || null; }

function gymProgress(regionId) {
  const id = String(regionId);
  if (!state.gymProgress[id]) {
    state.gymProgress[id] = { dungeonTrainersDefeated: 0, gymTrainersDefeated: 0, leaderDefeated: false, badgeEarned: false, eliteIndex: 0 };
  }
  return state.gymProgress[id];
}
function deckThresholdForRegion(region) {
  // RULES-DRAFT/FRAMEWORK: R1=20, R2=25, R3=30, R4+=40 every gym after.
  if (region.id === 1) return 20;
  if (region.id === 2) return 25;
  if (region.id === 3) return 30;
  return 40;
}
function playerDeckCardCountForThreshold(p) {
  // "reach a deck card count threshold by leveling up your pokemon properly"
  // Interpreted as Pokemon cards owned (including variants). Shown transparently in UI.
  return ownedPokemonCardsCount(p);
}
function canChallengeGymLeader(region, p) {
  const gp = gymProgress(region.id);
  const threshold = deckThresholdForRegion(region);
  const count = playerDeckCardCountForThreshold(p);
  return gp.dungeonTrainersDefeated >= 3 && gp.gymTrainersDefeated >= 3 && count >= threshold;
}
function regionBadgeEarned(regionId) { return !!gymProgress(regionId).badgeEarned; }

function makeEnergyCard(type) {
  return {
    uid: uid(),
    kind: 'energy',
    name: type + ' Energy',
    type,
    image: null,
    hp: null,
    stage: null,
    retreat: 0,
    attacks: [],
    rules: [],
    types: [type],
    source: 'local-energy'
  };
}

function makeCardInstance(apiCard) {
  // apiCard is a TCGdex Card (full or brief+details merged)
  return {
    uid: uid(),
    kind: 'pokemon',
    apiId: apiCard.id,
    name: apiCard.name,
    image: apiCard.image ? apiCard.image + '/high.webp' : null,
    imageLow: apiCard.image ? apiCard.image + '/low.webp' : null,
    hp: Number(apiCard.hp || 0),
    maxHp: Number(apiCard.hp || 0),
    stage: apiCard.stage || 'Basic',
    evolveFrom: apiCard.evolveFrom || null,
    types: apiCard.types || [],
    retreat: (apiCard.retreat != null) ? Number(apiCard.retreat) : 0,
    attacks: apiCard.attacks || [],
    abilities: apiCard.abilities || [],
    rules: apiCard.rules || [],
    rarity: apiCard.rarity || '',
    set: apiCard.set ? { id: apiCard.set.id, name: apiCard.set.name } : null,
    localId: apiCard.localId || '',
    dexId: apiCard.dexId || null,
    category: apiCard.category || 'Pokemon',
    // game state
    damage: 0,
    attachedEnergy: [], // energy card instances
    levelUps: [], // variant card instances gained
    lockedByAction: false, // discarded for action tokens until pokemon center/potion
    isKO: false
  };
}

function cardImageHtml(card, cls='') {
  if (card.image) return `<img class="${cls}" src="${escapeHtml(card.image)}" alt="${escapeHtml(card.name)}" loading="lazy" />`;
  // energy fallback
  const color = typeColor(card.type || (card.types && card.types[0]) || 'Colorless');
  return `<div class="energy-card ${cls}" style="--etype:${color}"><div class="energy-card-inner"><div class="energy-symbol">${escapeHtml((card.type||'Energy')[0])}</div><div class="energy-name">${escapeHtml(card.name)}</div></div></div>`;
}

function typeColor(t) {
  const map = {Grass:'#4fa64f',Fire:'#e76b3c',Water:'#4aa3df',Lightning:'#e6c84a',Psychic:'#b36ad9',Fighting:'#d07a4a',Darkness:'#5a5a6a',Metal:'#9aa3ad',Fairy:'#e39ac3',Dragon:'#7a6ad6',Colorless:'#9aa0a6'};
  return map[t] || '#888';
}

function cardMetaLine(card) {
  if (card.kind === 'energy') return `Energy Â· ${card.type}`;
  const bits = [];
  if (card.stage) bits.push(card.stage);
  if (card.hp) bits.push(`HP ${card.hp}`);
  if (card.types && card.types.length) bits.push(card.types.join('/'));
  if (card.retreat != null) bits.push(`Retreat ${card.retreat}`);
  return bits.join(' Â· ');
}

function log(msg) {
  const time = new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
  state.log.unshift(`[${time}] ${msg}`);
  state.log = state.log.slice(0, 60);
  renderLog();
}

function renderLog() {
  const html = state.log.length
    ? state.log.map(l => `<div class="log-line">${escapeHtml(l)}</div>`).join('')
    : `<div class="log-line muted">Battle/event log will appear here.</div>`;
  if (els.battleLog) els.battleLog.innerHTML = html;
  const j = document.getElementById('journeyLog');
  if (j) j.innerHTML = html;
}

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`API ${res.status} for ${url}`);
  return res.json();
}

async function searchCardsApi({name, stage, type, hpMax, page=1}) {
  const params = new URLSearchParams();
  params.set('category', 'Pokemon');
  if (name) params.set('name', name);
  if (stage) params.set('stage', stage);
  if (type) params.set('types', type);
  if (hpMax) params.set('hp:lte', String(hpMax));
  params.set('pagination:page', String(page));
  params.set('pagination:itemsPerPage', '24');
  params.set('sort:field', 'hp');
  params.set('sort:order', 'asc');
  const url = `${API}/cards?${params.toString()}`;
  return fetchJson(url); // array of CardBrief
}

async function getCardDetail(id) {
  return fetchJson(`${API}/cards/${encodeURIComponent(id)}`);
}

async function findEnergyCardImage(type) {
  // Try to fetch a basic energy card image from TCGdex for nicer visuals.
  try {
    const params = new URLSearchParams();
    params.set('category', 'Energy');
    params.set('name', `Basic ${type} Energy`);
    params.set('pagination:page','1');
    params.set('pagination:itemsPerPage','1');
    const list = await fetchJson(`${API}/cards?${params.toString()}`);
    if (list && list[0] && list[0].image) return list[0].image + '/high.webp';
  } catch(e) { /* fallback to local */ }
  return null;
}
function createPlayer(index) {
  return {
    id: index,
    name: `Player ${index+1}`,
    deck: [],
    hand: [],
    discard: [],
    active: null, // cardInstance
    bench: [], // cardInstances
    actionTokens: 0,
    potions: 1, // "1 potion per 3 Pokemon you control" - refreshed at center; start reasonable
    badges: [],
    knockedOut: false,
    koIds: [], // identities of Pokemon that have been KO'd (for neutral-energy rule)
    energyAttachedThisTurn: false,
    turnNumber: 1
  };
}

function ensurePlayers() {
  const next = [];
  for (let i=0;i<state.playerCount;i++) {
    next.push(state.players[i] || createPlayer(i));
  }
  state.players = next;
  state.activePlayer = clamp(state.activePlayer, 0, state.players.length-1);
  renderActivePlayerSelect();
}

function renderActivePlayerSelect() {
  els.activePlayerSelect.innerHTML = '';
  state.players.forEach((p, i) => {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = p.name;
    els.activePlayerSelect.appendChild(opt);
  });
  els.activePlayerSelect.value = String(state.activePlayer);
}

function playerPokemonCount(p) {
  return (p.active ? 1 : 0) + p.bench.length;
}
function playerMaxPotions(p) {
  // 1 potion per 3 Pokemon you control
  return Math.max(0, Math.floor(playerPokemonCount(p) / 3));
}
function refreshPotions(p) {
  p.potions = playerMaxPotions(p);
}
function syncPotionFloor(p) {
  // don't auto-increase mid-play except at center; but ensure not negative
  if (p.potions < 0) p.potions = 0;
}

function totalDeckCount(p) {
  // "Deck card count threshold" - count cards in deck + hand + discard + in play (active/bench + attached variants?) 
  // Rules say "reach a deck card count threshold by levelling up your pokemon properly" - ambiguous. We'll show total owned cards.
  const inPlay = (p.active ? countCardStack(p.active) : 0) + p.bench.reduce((s,c)=>s+countCardStack(c),0);
  return p.deck.length + p.hand.length + p.discard.length + inPlay;
}
// Roster identity rule (Damon rulings, see FRAMEWORK.md / RULES-DRAFT.md):
// - Damon ruling: max 1 per species to avoid confusion of having multiple of a pokemon in a deck.
// - We follow FRAMEWORK (explicit ruling) and keep this constant easy to change after Damon confirms.
const ROSTER_MAX_PER_SPECIES = 1; // Damon ruling: max 1 per species to avoid confusion

function pokemonIdentity(card) {
  // Prefer dexId (species identity) when available; fallback to normalized name.
  // Identity: max 1 per species (dexId).
  if (!card) return '';
  if (card.dexId) return 'dex:' + card.dexId;
  return 'name:' + String(card.name||'').toLowerCase().replace(/[^a-z0-9]/g,'');
}
function countPokemonIdentityInPlay(p, card) {
  const id = pokemonIdentity(card);
  if (!id) return 0;
  const all = [p.active, ...p.bench].filter(Boolean);
  return all.filter(c => pokemonIdentity(c) === id).length;
}
function playerHasPokemon(p, card) {
  return countPokemonIdentityInPlay(p, card) >= ROSTER_MAX_PER_SPECIES;
}
function playerHadKOdPokemon(p, card) {
  const id = pokemonIdentity(card);
  return !!id && (p.koIds||[]).includes(id);
}

function countCardStack(card) {
  // main card + level up variants + attached energy? Probably not energy; but keep transparent.
  return 1 + (card.levelUps ? card.levelUps.length : 0) + (card.attachedEnergy ? card.attachedEnergy.length : 0);
}
function ownedPokemonCardsCount(p) {
  // count pokemon cards (including variants) owned; a more useful proxy for "deck card count threshold"
  let n = 0;
  const countCard = (c) => { if (!c) return; if (c.kind === 'pokemon') n += 1; if (c.levelUps) c.levelUps.forEach(l=>{ if(l.kind==='pokemon') n++; }); };
  p.deck.forEach(countCard); p.hand.forEach(countCard); p.discard.forEach(countCard);
  if (p.active) countCard(p.active);
  p.bench.forEach(countCard);
  return n;
}

function drawCards(p, n=1) {
  const drawn = [];
  for (let i=0;i<n;i++) {
    if (p.deck.length === 0) break;
    const card = p.deck.shift();
    p.hand.push(card);
    drawn.push(card);
  }
  renderPlayer();
  return drawn;
}

function shuffleDeck(p) {
  p.deck = shuffle(p.deck);
  renderPlayer();
}

function addToHand(p, card) { p.hand.push(card); renderPlayer(); }
function addToDeck(p, card, shuffleIn=false) { p.deck.push(card); if (shuffleIn) p.deck = shuffle(p.deck); renderPlayer(); }
function addToDiscard(p, card) { p.discard.push(card); renderPlayer(); }

function removeFromHand(p, uidVal) {
  const i = p.hand.findIndex(c=>c.uid===uidVal);
  if (i<0) return null;
  return p.hand.splice(i,1)[0];
}

async function attachNeutralEnergyFromHand(p, cardUid) {
  const card = p.hand.find(c=>c.uid===cardUid);
  if (!card) return;
  if (card.kind !== 'pokemon') { log('Only a KO\'d-variant Pokemon card can be used as neutral energy.'); return; }
  const targets = [];
  if (p.active) targets.push({label: p.active.name + ' (active)', uid: p.active.uid, card: p.active});
  p.bench.forEach((b,i)=>targets.push({label: b.name + ' (bench '+(i+1)+')', uid: b.uid, card: b}));
  if (targets.length === 0) { log('No Pokemon in play to attach neutral energy to.'); return; }
  const available = targets.filter(t => !t.card.neutralEnergyAttachedThisTurn);
  if (available.length === 0) { log('All in-play Pokemon already received neutral energy this turn (max 1 per turn per pokemon).'); showToast('Neutral energy limit reached'); return; }
  let targetUid = available[0].uid;
  if (available.length > 1) {
    const choice = await showChoiceModal({
      eyebrow: 'Neutral energy',
      title: 'Attach neutral energy',
      text: '<p>Apply <strong>' + escapeHtml(card.name) + '</strong> as neutral energy to which Pokemon? (Max 1 per turn per pokemon.)</p>',
      options: available.map((t,i)=>({ label: t.label, description: 'Receives +1 neutral energy (Colorless).', value: t.uid, primary: i===0 }))
    });
    if (!choice) return;
    targetUid = choice;
  } else {
    const ok = await showConfirmModal('Attach neutral energy?', 'Apply ' + card.name + ' as neutral energy to ' + available[0].label + '? (Max 1 per turn per pokemon.)', 'Attach', 'Cancel');
    if (!ok) return;
  }
  const removed = removeFromHand(p, cardUid);
  if (!removed) return;
  const target = getPokemonInPlay(p, targetUid);
  if (!target) { p.hand.push(removed); renderPlayer(); return; }
  target.attachedEnergy = target.attachedEnergy || [];
  target.attachedEnergy.push({ uid: uid(), kind:'energy', name:'Neutral Energy ('+removed.name+')', type:'Colorless', image:null, isNeutral:true, sourceCardUid: removed.uid });
  target.neutralEnergyAttachedThisTurn = true;
  // The source card is consumed as energy (goes to discard as the used card record)
  removed.isNeutralEnergyUsed = true;
  p.discard.push(removed);
  log(`${p.name} applied ${removed.name} as neutral energy to ${target.name} (+1 Colorless energy, max 1/turn per pokemon).`);
  renderPlayer(); autoSave();
}

function discardFromHandForTokens(p, cardUid) {
  if (state.currentWild || state.encounterContext) {
    showToast('Action tokens are outside combat only');
    log('Action token system applies outside of combat only. In combat, use Energy for attach/catch/retreat as normal TCG.');
    renderPlayer();
    return;
  }
  const card = removeFromHand(p, cardUid);
  if (!card) return;
  if (card.kind === 'energy') {
    p.actionTokens += 1;
    p.discard.push(card);
    log(`${p.name} discarded ${card.name} for +1 action token (outside combat).`);
  } else if (card.kind === 'pokemon') {
    const tokens = Math.max(0, Number(card.retreat || 0));
    p.actionTokens += tokens;
    card.lockedByAction = true;
    p.discard.push(card);
    log(`${p.name} discarded ${card.name} (retreat ${card.retreat}) for +${tokens} action tokens. (Can't be used until potion/Pokemon Center.)`);
  } else {
    p.discard.push(card);
    log(`${p.name} discarded ${card.name}.`);
  }
  renderPlayer();
}

function spendActionToken(p) {
  if (p.actionTokens <= 0) { log(`${p.name} has no action tokens.`); return; }
  p.actionTokens -= 1;
  log(`${p.name} spent 1 action token (${p.actionTokens} left).`);
  renderPlayer();
}

function visitTownCenter(p, loc) {
  // Damon ruling: potions are only filled at town centers (not Pokemon Centers).
  // Heroic action at town center buys a Great Ball (1 at a time).
  refreshPotions(p);
  const hadBall = (p.greatBalls || 0) > 0;
  if (!hadBall) {
    p.greatBalls = 1;
  }
  log(`${p.name} used Heroic Action at ${loc.name}: potions refilled to ${p.potions}. ${hadBall ? 'Great Ball already held (max 1 at a time).' : 'Bought 1 Great Ball (can spend for 1 extra coin flip on a failed catch).'}`);
  showToast(hadBall ? 'Potions refilled (Great Ball already held)' : 'Potions refilled + Great Ball bought');
  renderPlayer(); autoSave();
}

function pokemonCenter(p) {
  // Return full discard pile to deck. Potions are refilled at Town Centers (Damon ruling), not Pokemon Centers.
  const returned = p.discard.splice(0, p.discard.length);
  // unlock locked-by-action pokemon cards
  returned.forEach(c => { if (c.lockedByAction) c.lockedByAction = false; if (c.isKO) { /* KO cards remain KO state; rules say center returns discard to deck; KO handling is separate */ } });
  p.deck.push(...returned);
  p.deck = shuffle(p.deck);
  // "wake up back at Pokemon Center" when all KO'd - also clear damage on in-play pokemon as practical convenience.
  const woke = p.knockedOut;
  if (p.active) { p.active.damage = 0; p.active.isKO = false; }
  p.bench.forEach(c => { c.damage = 0; c.isKO = false; });
  p.knockedOut = false;
  log(`${p.name} used Pokemon Center: returned ${returned.length} discard card(s) to deck (shuffled). ${woke ? 'Woke up from KO.' : ''} Potions are filled at Town Centers (not here).`);
  renderPlayer();
}

function healBetweenBattles(p) {
  // Damon ruling: heal between battles automatically (to reduce overhead). Can heal between Elite 4 fights and use potions, but not revive Pokemon.
  if (p.active && !p.active.isKO) p.active.damage = 0;
  p.bench.forEach(c => { if(!c.isKO) c.damage = 0; });
  log(`${p.name} healed Pokemon between battles (auto). KO'd Pokemon are not revived.`);
  renderPlayer();
}

function endBattleReturnSurvivors(p) {
  // Damon ruling: Pokemon that don't faint in battle are returned to the deck. Fainted/used cards discarded and not regained until potion/center.
  const returned = [];
  if (p.active && !p.active.isKO) { returned.push(p.active); p.active = null; }
  const survivors = p.bench.filter(c => !c.isKO);
  const ko = p.bench.filter(c => c.isKO);
  p.bench = [];
  // KO'd bench pokemon should have already been handled, but just in case
  ko.forEach(c => p.discard.push(c));
  survivors.forEach(c => { c.damage = 0; returned.push(c); });
  // attached energy stays with card? rule says abilities/energy cards that are used are discarded... not fully specified.
  // We'll return the survivor cards to deck (shuffle) and keep attached energy on them.
  returned.forEach(c => p.deck.push(c));
  p.deck = shuffle(p.deck);
  log(`${p.name} ended battle: returned ${returned.length} non-fainted Pokemon to deck (shuffled). KO'd handled separately.`);
  renderPlayer();
}

function usePotion(p) {
  // 1 per 3 pokemon controlled. Refresh at center. Returns 2 cards from discard to deck and shuffle (8 in subregion 6).
  // Cannot bring a knocked out Pokemon back into the fight, but their cards may be used for retreat cost as neutral energy.
  if (p.potions <= 0) { log(`${p.name} has no potions.`); return; }
  const r = currentRegion();
  const count = (r.id === 6) ? 8 : 2;
  if (p.discard.length === 0) { log(`${p.name} has no discard cards to return.`); return; }
  p.potions -= 1;
  // take up to count cards from top of discard (most recent) - player can manually manage; this is a convenience
  const returned = p.discard.splice(Math.max(0, p.discard.length - count), count);
  returned.forEach(c => { if (c.lockedByAction) c.lockedByAction = false; });
  p.deck.push(...returned);
  p.deck = shuffle(p.deck);
  log(`${p.name} used Potion: returned ${returned.length} card(s) from discard to deck (shuffled). Potions left: ${p.potions}. (KO'd Pokemon cannot return to fight; KO'd-variant cards may be applied as neutral energy to Pokemon, max 1/turn per Pokemon.)`);
  renderPlayer();
}
function setActiveFromHand(p, cardUid) {
  const card = removeFromHand(p, cardUid);
  if (!card) return;
  if (card.kind !== 'pokemon') { p.hand.push(card); log('Only Pokemon can be set active.'); renderPlayer(); return; }
  if (playerHasPokemon(p, card)) { p.hand.push(card); log(`Roster rule: max 1 per species (${card.name} already in roster).`); renderPlayer(); return; }
  if (playerHadKOdPokemon(p, card)) { p.hand.push(card); log(`${card.name} matches a KO'd Pokemon. Per rule, its variant can only be applied as neutral energy to a Pokemon (max 1/turn per Pokemon), not added to roster.`); renderPlayer(); return; }
  if (p.active) {
    // move current active to bench if space
    if (p.bench.length < 5) { p.bench.push(p.active); }
    else { p.hand.push(card); log('Bench full (max 5 bench + 1 active = 6).'); renderPlayer(); return; }
  }
  p.active = card;
  log(`${p.name} set ${card.name} as active.`);
  renderPlayer();
}

function benchFromHand(p, cardUid) {
  const card = removeFromHand(p, cardUid);
  if (!card) return;
  if (card.kind !== 'pokemon') { p.hand.push(card); log('Only Pokemon can be benched.'); renderPlayer(); return; }
  if (playerPokemonCount(p) >= 6) { p.hand.push(card); log('Roster limit is 6 Pokemon.'); renderPlayer(); return; }
  if (playerHasPokemon(p, card)) { p.hand.push(card); log(`Roster rule: max 1 per species (${card.name} already in roster).`); renderPlayer(); return; }
  if (playerHadKOdPokemon(p, card)) { p.hand.push(card); log(`${card.name} matches a KO'd Pokemon. Per rule, its variant can only be applied as neutral energy to a Pokemon (max 1/turn per Pokemon), not added to roster.`); renderPlayer(); return; }
  p.bench.push(card);
  log(`${p.name} benched ${card.name}.`);
  renderPlayer();
}

function attachEnergyFromHand(p, cardUid, targetUid) {
  const card = removeFromHand(p, cardUid);
  if (!card) return;
  if (card.kind !== 'energy') { p.hand.push(card); log('Only Energy can be attached.'); renderPlayer(); return; }
  if (p.energyAttachedThisTurn) {
    p.hand.push(card);
    log(`${p.name} already attached 1 Energy this turn (standard TCG). Use "End turn" to reset, or attach manually if your table rule differs.`);
    renderPlayer(); return;
  }
  const target = getPokemonInPlay(p, targetUid);
  if (!target) { p.hand.push(card); log('No target Pokemon found.'); renderPlayer(); return; }
  target.attachedEnergy = target.attachedEnergy || [];
  target.attachedEnergy.push(card);
  p.energyAttachedThisTurn = true;
  log(`${p.name} attached ${card.name} to ${target.name}. (1 energy/turn used)`);
  renderPlayer(); autoSave();
}

function getPokemonInPlay(p, uidVal) {
  if (p.active && p.active.uid === uidVal) return p.active;
  return p.bench.find(c=>c.uid===uidVal) || null;
}

function moveBenchToActive(p, benchUid) {
  const i = p.bench.findIndex(c=>c.uid===benchUid);
  if (i<0) return;
  const [card] = p.bench.splice(i,1);
  if (p.active) p.bench.push(p.active);
  p.active = card;
  log(`${p.name} switched active to ${card.name}.`);
  renderPlayer();
}

function discardFromPlay(p, cardUid) {
  // remove from bench/active and discard
  if (p.active && p.active.uid === cardUid) {
    const c = p.active; p.active = null;
    p.discard.push(c);
    log(`${p.name} moved ${c.name} from active to discard.`);
    renderPlayer(); return;
  }
  const i = p.bench.findIndex(c=>c.uid===cardUid);
  if (i>=0) { const [c]=p.bench.splice(i,1); p.discard.push(c); log(`${p.name} moved ${c.name} from bench to discard.`); renderPlayer(); }
}

function addDamageToActive(p, amount) {
  if (!p.active) { log('No active Pokemon.'); return; }
  p.active.damage = clamp((p.active.damage||0) + amount, 0, 9999);
  const hp = Number(p.active.hp||0);
  log(`${p.active.name} took ${amount} damage (${p.active.damage}/${hp}).`);
  if (hp > 0 && p.active.damage >= hp) {
    p.active.isKO = true;
    log(`${p.active.name} is Knocked Out!`);
    // move to discard (including attached energy and variants as cards?) - keep simple: move whole stack to discard as separate cards
    koActive(p);
  }
  renderPlayer();
}

function koActive(p) {
  if (!p.active) return;
  const c = p.active;
  const id = pokemonIdentity(c);
  p.koIds = p.koIds || [];
  if (id && !p.koIds.includes(id)) p.koIds.push(id);
  // move attached energy to discard
  (c.attachedEnergy||[]).forEach(e=>p.discard.push(e));
  c.attachedEnergy = [];
  // move level up variant cards to discard? they are part of the pokemon's stack; rules say "cards may be used..." - keep them with discard.
  (c.levelUps||[]).forEach(v=>p.discard.push(v));
  c.levelUps = [];
  p.discard.push(c);
  p.active = null;
  // check all KO
  if (!p.active && p.bench.length === 0) {
    p.knockedOut = true;
    log(`${p.name} has no Pokemon left! KO — wake up at Pokemon Center (use Pokemon Center button).`);
    showToast('KO! Go to Pokemon Center');
  } else {
    log(`${p.name} must promote a bench Pokemon to active (click a bench card or use Switch bench).`);
    showToast('Active KO — promote a bench Pokemon');
  }
}

async function promoteFirstBench(p, opts={}) {
  if (p.bench.length===0) { log('No bench Pokemon to switch to.'); showToast('No bench Pokemon'); return false; }
  let chosen = p.bench[0];
  if (p.bench.length > 1 && !opts.auto) {
    const choice = await showChoiceModal({
      eyebrow: 'Switch active',
      title: 'Choose bench Pokemon',
      text: `<p>Select which bench Pokemon becomes active${p.active ? ' (current active will go to bench)' : ''}.</p>`,
      options: p.bench.map((c, i) => ({
        label: c.name,
        description: `HP ${Math.max(0, Number(c.hp||0)-Number(c.damage||0))}/${c.hp || '?'} · Energy ${(c.attachedEnergy||[]).length} · Retreat ${Number(c.retreat||0)}`,
        value: c.uid,
        primary: i === 0
      }))
    });
    if (!choice) return false;
    chosen = p.bench.find(c=>c.uid===choice) || p.bench[0];
  }
  const i = p.bench.findIndex(c=>c.uid===chosen.uid);
  if (i < 0) return false;
  const [card] = p.bench.splice(i,1);
  if (p.active) p.bench.push(p.active);
  p.active = card;
  log(`${p.name} switched active to ${card.name}.`);
  renderPlayer(); renderBattleActive(); autoSave();
  return true;
}

function healActive(p, amount) {
  if (!p.active) return;
  p.active.damage = clamp((p.active.damage||0) - amount, 0, 9999);
  log(`${p.active.name} healed ${amount} (damage now ${p.active.damage}/${p.active.hp}).`);
  renderPlayer();
}

function getVariantOptions(card) {
  const opts = [];
  (card.abilities||[]).forEach((a, i) => opts.push({ kind:'Ability', label: a.name || ('Ability ' + (i+1)), detail: a.effect || '' }));
  (card.attacks||[]).forEach((a, i) => opts.push({ kind:'Attack', label: a.name || ('Attack ' + (i+1)), detail: (a.damage ? a.damage + ' damage. ' : '') + (a.effect || '') }));
  return opts;
}

async function chooseVariantAbility(card) {
  const opts = getVariantOptions(card);
  if (opts.length === 0) return { kind:'None', label:'(no listed ability/attack)', detail:'' };
  if (opts.length === 1) return opts[0];
  const choice = await showChoiceModal({
    eyebrow: 'Level up',
    title: 'Pick 1 ability/attack to keep',
    text: '<p><strong>' + escapeHtml(card.name) + '</strong> has multiple abilities/attacks. Rule: select <strong>one</strong> to keep; the others are discarded.</p>',
    options: opts.map((o, i) => ({ label: '[' + o.kind + '] ' + o.label, description: o.detail || '', value: i, primary: i === 0 }))
  });
  if (choice === null || choice === undefined) return null; // cancelled
  const idx = Math.max(0, Math.min(opts.length - 1, Number(choice)));
  return opts[idx];
}

async function addVariantToActive(p, variantCard) {
  // Level up: gain an extra ability card (same-species variant). Max 3 variants. Main = highest HP.
  if (!p.active) { log('No active Pokemon to level up.'); return; }
  p.active.levelUps = p.active.levelUps || [];
  if (p.active.levelUps.length >= 3) { log(`${p.active.name} already has 3 variant/level-up cards (max).`); return; }
  // Enforce same-species by dexId when available, else name
  const activeId = pokemonIdentity(p.active);
  const varId = pokemonIdentity(variantCard);
  if (activeId && varId && activeId !== varId) {
    log(`Warning: "${variantCard.name}" may not be the same species/dex line as "${p.active.name}". Rule uses same-species variant; confirm identity with Damon if unclear.`);
  }
  // Ability selection rule: if more than one ability/attack, select one to keep; others discarded.
  const selected = await chooseVariantAbility(variantCard);
  if (selected === null) { log('Variant add cancelled.'); return; }

  variantCard.selectedAbility = selected;

  p.active.levelUps.push(variantCard);
  // Main variant = highest HP variant. Keep main card as active card.
  const all = [p.active, ...p.active.levelUps];
  let main = all[0];
  all.forEach(c => { if (Number(c.hp||0) > Number(main.hp||0)) main = c; });
  if (main.uid !== p.active.uid) {
    // swap
    p.active.levelUps = all.filter(c=>c.uid !== main.uid);
    // preserve damage/energy on the active slot (game state) - carry over
    main.damage = p.active.damage;
    main.attachedEnergy = p.active.attachedEnergy;
    main.lockedByAction = p.active.lockedByAction;
    main.isKO = p.active.isKO;
    main.levelUps = p.active.levelUps;
    p.active = main;
    log(`${p.name} leveled up ${p.active.name}: added variant ${variantCard.name} (kept: [${selected.kind}] ${selected.label}). New main (highest HP) is ${main.name} (HP ${main.hp}).`);
  } else {
    log(`${p.name} leveled up ${p.active.name} with variant ${variantCard.name} (kept: [${selected.kind}] ${selected.label}) (${p.active.levelUps.length}/3).`);
  }
  renderPlayer(); autoSave();
}

function evolveActive(p, evolvedCard) {
  // "When a pokemon has leveled up 3 times it can evolve, but evolving means they go back down to one card, making the power upgrade at a cost."
  if (!p.active) { log('No active Pokemon.'); return; }
  if ((p.active.levelUps||[]).length < 3) { log(`Evolve rule: ${p.active.name} needs 3 level-ups before evolving (currently ${(p.active.levelUps||[]).length}).`); return; }
  // Reset to 1 card (evolved form). Keep attached energy? rules don't specify - keep energy attached as a convenience, log it.
  evolvedCard.damage = 0;
  evolvedCard.attachedEnergy = p.active.attachedEnergy || [];
  evolvedCard.levelUps = [];
  evolvedCard.isKO = false;
  const oldName = p.active.name;
  // discard old main + variants
  p.discard.push(p.active);
  (p.active.levelUps||[]).forEach(v=>p.discard.push(v));
  p.active = evolvedCard;
  log(`${p.name} evolved ${oldName} into ${evolvedCard.name}. Level-ups reset to 1 card (meta evolution cost). Attached energy carried over.`);
  renderPlayer(); autoSave();
}
function getPool(locId) {
  if (!state.locationPools[locId]) state.locationPools[locId] = [];
  return state.locationPools[locId];
}

function setPool(locId, cards) {
  state.locationPools[locId] = cards;
  renderPool();
}

function revealWild(locId) {
  const pool = getPool(locId);
  if (pool.length === 0) { log('Wild pool is empty. Refresh/seed it.'); return; }
  const card = pool.shift(); // take top
  card.damage = 0;
  card.isKO = false;
  state.currentWild = { card, locId };
  log(`Revealed wild ${card.name} (HP ${card.hp}, ${card.stage}) at ${getLocation(locId)?.name || locId}.`);
  renderPool();
  renderWild();
}

function shufflePool(locId) {
  const pool = getPool(locId);
  state.locationPools[locId] = shuffle(pool);
  log('Shuffled wild pool.');
  renderPool();
}

function wildDamage(amount) {
  if (!state.currentWild) { log('No wild Pokemon in encounter.'); return; }
  const w = state.currentWild.card;
  w.damage = clamp((w.damage||0) + amount, 0, 9999);
  log(`Wild ${w.name} took ${amount} damage (${w.damage}/${w.hp}).`);
  if (Number(w.hp) > 0 && w.damage >= Number(w.hp)) {
    log(`Wild ${w.name} is at 0 HP / KO. Auto-resolving win (fight over: survivors returned to deck after encounter; discards stay until Pokemon Center).`);
    renderWild();
    void wildDefeatedByActive();
    return;
  }
  renderWild();
}

function wildHeal(amount) {
  if (!state.currentWild) return;
  const w = state.currentWild.card;
  w.damage = clamp((w.damage||0)-amount, 0, 9999);
  renderWild();
}

function wildEscapes() {
  if (!state.currentWild) return;
  const {card, locId} = state.currentWild;
  card.damage = 0;
  getPool(locId).push(card);
  state.locationPools[locId] = shuffle(getPool(locId));
  log(`Wild ${card.name} escaped / returned and pool shuffled back.`);
  state.currentWild = null;
  renderPool(); renderWild();
}

function endTurn() {
  const p = activePlayer();
  pushHistory('end turn');
  p.energyAttachedThisTurn = false;
  if (p.active) p.active.neutralEnergyAttachedThisTurn = false;
  (p.bench||[]).forEach(c => { c.neutralEnergyAttachedThisTurn = false; });
  p.turnNumber = (p.turnNumber || 1) + 1;
  // Draw to 5 at turn start rule is handled by Draw button; we just reset per-turn flags here.
  log(`${p.name} ended turn. Turn ${p.turnNumber} ready. (Draw to 5 each turn per rules.)`);
  renderPlayer(); autoSave();
}

async function retreatActive() {
  const p = activePlayer();
  if (!p.active) { log('No active Pokemon to retreat.'); return; }
  if (p.bench.length === 0) { log('No bench Pokemon to switch into.'); showToast('No bench Pokemon'); return; }
  const cost = Number(p.active.retreat || 0);
  const attached = p.active.attachedEnergy || [];
  if (attached.length < cost) { log(`Cannot retreat ${p.active.name}: needs ${cost} attached energy to discard (has ${attached.length}).`); showToast(`Retreat needs ${cost} energy`); return; }
  // Choose bench first (so cancel doesn't cost energy)
  let target = p.bench[0];
  if (p.bench.length > 1) {
    const choice = await showChoiceModal({
      eyebrow: 'Retreat',
      title: `Retreat ${p.active.name}?`,
      text: `<p>Retreat cost: <strong>${cost}</strong> attached energy will be discarded (standard TCG retreat). Choose the bench Pokemon to switch in.</p>`,
      options: p.bench.map((c, i) => ({
        label: c.name,
        description: `HP ${Math.max(0, Number(c.hp||0)-Number(c.damage||0))}/${c.hp || '?'} · Energy ${(c.attachedEnergy||[]).length}`,
        value: c.uid,
        primary: i === 0
      }))
    });
    if (!choice) return;
    target = p.bench.find(c=>c.uid===choice) || p.bench[0];
  } else {
    const ok = await showConfirmModal('Retreat?', `Discard ${cost} attached energy from ${p.active.name} to retreat and switch to ${target.name}?`, 'Retreat', 'Cancel');
    if (!ok) return;
  }
  pushHistory('retreat');
  for (let i=0;i<cost;i++) {
    const e = attached.pop();
    if (e) p.discard.push(e);
  }
  const idx = p.bench.findIndex(c=>c.uid===target.uid);
  const [card] = p.bench.splice(idx>=0?idx:0, 1);
  p.bench.push(p.active);
  p.active = card;
  log(`Retreated ${p.bench[p.bench.length-1].name}: discarded ${cost} energy and switched to ${card.name}.`);
  renderPlayer(); renderBattleActive(); renderWild(); autoSave();
}

function canPayEnergyCost(attachedEnergy, cost) {
  const attached = (attachedEnergy || []).map(e => e.type || 'Colorless');
  const required = [...(cost || [])];
  if (required.length === 0) return { ok: true, reason: '' };
  if (attached.length < required.length) return { ok: false, reason: `Needs ${required.length} energy, has ${attached.length}.` };
  // Basic matcher: satisfy specific types first, then Colorless.
  const pool = [...attached];
  const specific = required.filter(t => t && t !== 'Colorless');
  const colorless = required.filter(t => !t || t === 'Colorless');
  for (const need of specific) {
    const i = pool.indexOf(need);
    if (i >= 0) { pool.splice(i, 1); continue; }
    // no exact typed match
    return { ok: false, reason: `Missing ${need} energy for attack cost.` };
  }
  // colorless can be paid by any remaining
  if (pool.length < colorless.length) return { ok: false, reason: `Needs ${required.length} energy, has ${attached.length}.` };
  return { ok: true, reason: '' };
}

function parseAttackDamage(raw) {
  if (raw == null) return { amount: 0, note: 'no damage' };
  const s = String(raw).trim();
  if (!s) return { amount: 0, note: 'no damage' };
  const m = s.match(/^(\d+)/);
  if (!m) return { amount: 0, note: `non-numeric damage "${s}" (apply manually)` };
  const amount = Number(m[1]);
  const suffix = s.slice(m[1].length);
  const note = suffix ? `base ${amount}${suffix} (suffix not auto-calculated)` : '';
  return { amount, note };
}

function activeAttack(atkIndex) {
  const p = activePlayer();
  if (!p || !p.active) { log('No active Pokemon.'); showToast('No active Pokemon'); return; }
  if (!state.currentWild) { log('No wild opponent. Start an encounter first.'); showToast('No opponent'); return; }
  const atk = (p.active.attacks || [])[atkIndex];
  if (!atk) { log('Attack not found.'); return; }
  const cost = atk.cost || [];
  const costCheck = canPayEnergyCost(p.active.attachedEnergy || [], cost);
  if (!costCheck.ok) {
    log(`Cannot use ${atk.name || 'attack'}: ${costCheck.reason}`);
    showToast('Not enough energy');
    return;
  }
  const parsed = parseAttackDamage(atk.damage);
  const w = state.currentWild.card;
  let dmg = parsed.amount;

  // Transparent weakness/resistance application using card data when present.
  let modNote = '';
  if (dmg > 0 && Array.isArray(w.weaknesses)) {
    const weak = w.weaknesses.find(wk => wk && p.active.types && p.active.types.includes(wk.type));
    if (weak && weak.value) {
      if (String(weak.value).startsWith('x')) {
        const mult = Number(String(weak.value).slice(1)) || 2;
        dmg = dmg * mult;
        modNote += ` Weakness x${mult}.`;
      } else if (String(weak.value).startsWith('+')) {
        const add = Number(String(weak.value).slice(1)) || 0;
        dmg = dmg + add;
        modNote += ` Weakness +${add}.`;
      }
    }
  }
  if (dmg > 0 && Array.isArray(w.resistances)) {
    const res = w.resistances.find(rs => rs && p.active.types && p.active.types.includes(rs.type));
    if (res && res.value) {
      const val = String(res.value);
      const n = Number(val.replace(/[^0-9-]/g, ''));
      if (!Number.isNaN(n) && n !== 0) {
        dmg = Math.max(0, dmg + n); // resistance values are usually negative like "-30"
        modNote += ` Resistance ${val}.`;
      }
    }
  }

  pushHistory('attack');
  if (dmg > 0) {
    w.damage = clamp((w.damage || 0) + dmg, 0, 9999);
    log(`${p.active.name} used ${atk.name || 'attack'} for ${dmg} damage.${modNote}${parsed.note ? ' ('+parsed.note+')' : ''}`);
  } else {
    log(`${p.active.name} used ${atk.name || 'attack'}. ${parsed.note || 'No numeric damage to auto-apply; resolve effect manually.'}${modNote}`);
  }

  const hp = Number(w.hp || 0);
  if (hp > 0 && (w.damage || 0) >= hp) {
    log(`${w.name} is Knocked Out! Auto-resolving win (fight over: survivors will be returned to deck after encounter; discards stay until Pokemon Center).`);
    renderWild(); renderPlayer();
    // Auto-claim win (scripted flow handles continuations).
    void wildDefeatedByActive();
  } else {
    renderWild(); renderPlayer();
    autoSave();
  }
}

function wildAutoAttack() {
  if (!state.currentWild) { log('No wild Pokemon.'); return; }
  const p = activePlayer();
  if (!p.active) { log('No active Pokemon to be attacked.'); return; }
  const w = state.currentWild.card;
  const atk = (w.attacks || []).find(a => Number(a.damage) > 0) || (w.attacks || [])[0];
  if (!atk) { log(`${w.name} has no attack data to auto-resolve. Resolve manually.`); return; }
  const dmg = Number(atk.damage || 0);
  if (dmg > 0) {
    p.active.damage = clamp((p.active.damage||0) + dmg, 0, 9999);
    log(`Wild ${w.name} used ${atk.name || 'attack'} for ${dmg} damage to ${p.active.name}.`);
    const hp = Number(p.active.hp||0);
    if (hp > 0 && p.active.damage >= hp) {
      p.active.isKO = true;
      log(`${p.active.name} is Knocked Out!`);
      koActive(p);
    }
  } else {
    log(`Wild ${w.name} used ${atk.name || 'attack'} (no numeric damage to auto-apply). Resolve effect manually.`);
  }
  renderPlayer(); renderWild(); autoSave();
}

async function catchAttempt() {
  const p = activePlayer();
  if (!state.currentWild) { log('No wild Pokemon to catch.'); return; }
  // must discard 1 energy from hand
  const energyIdx = p.hand.findIndex(c => c.kind === 'energy');
  if (energyIdx < 0) { log(`${p.name} needs an Energy card in hand to attempt a catch (discard 1 Energy).`); showToast('Need Energy in hand'); return; }
  pushHistory('catch attempt');
  const energy = p.hand.splice(energyIdx, 1)[0];
  p.discard.push(energy);
  log(`${p.name} discarded ${energy.name} for a catch attempt.`);

  const w = state.currentWild.card;
  const halfHp = Number(w.hp||0) / 2;
  const belowHalf = (w.damage || 0) >= halfHp && halfHp > 0;

  const flip = () => Math.random() < 0.5 ? 'heads' : 'tails';
  let r1 = flip();
  log(`Coin flip: ${r1.toUpperCase()}.`);
  let success = r1 === 'heads';
  if (!success && belowHalf) {
    const r2 = flip();
    log(`Target below half HP (${w.damage}/${w.hp}) - reroll allowed. Second flip: ${r2.toUpperCase()}.`);
    success = r2 === 'heads';
  }
  if (!success && (p.greatBalls || 0) > 0) {
    const useBall = await showConfirmModal('Use Great Ball?', 'Catch failed. Spend 1 Great Ball for one additional coin flip?', 'Use Great Ball', 'No');
    if (useBall) {
      p.greatBalls = Math.max(0, (p.greatBalls || 0) - 1);
      const r3 = flip();
      log(`Great Ball used! Extra coin flip: ${r3.toUpperCase()}. (Great Balls left: ${p.greatBalls})`);
      success = r3 === 'heads';
    }
  }

  if (success) {
    const caught = state.currentWild.card;
    caught.damage = 0;
    state.currentWild = null;
    const choice = await showChoiceModal({
      eyebrow: 'Caught!',
      title: 'Caught ' + caught.name + '!',
      text: '<p>Choose where to put <strong>' + escapeHtml(caught.name) + '</strong>.</p><p class="muted">Rule: caught Pokemon may be added to roster (if legal) or sent to PC (deck/bulk).</p>',
      options: [
        { label: 'Add to Party', description: 'Add to active/bench if roster rules allow.', value: 'party', primary: true },
        { label: 'Send to PC', description: 'Store in deck/bulk for later.', value: 'pc' }
      ]
    });
    if (choice !== 'party') {
      p.deck.push(caught);
      p.deck = shuffle(p.deck);
      log('Caught ' + caught.name + ' and sent to PC (deck/bulk).');
      showToast('Caught ' + caught.name + ' -> PC');
    } else if (playerHasPokemon(p, caught) || playerHadKOdPokemon(p, caught)) {
      p.hand.push(caught);
      log('Caught ' + caught.name + ", but that species is already in your roster (max 1 per species) or KO'd-variant rule applies. Placed in hand (can be used as neutral energy if KO'd rule applies).");
      showToast('Caught ' + caught.name + ' (hand)');
    } else if (!p.active) {
      p.active = caught;
      log('Caught ' + caught.name + '! Added to party as active.');
      showToast('Caught ' + caught.name + '!');
    } else if (playerPokemonCount(p) < 6) {
      p.bench.push(caught);
      log('Caught ' + caught.name + '! Added to party bench.');
      showToast('Caught ' + caught.name + '!');
    } else {
      p.deck.push(caught);
      log('Caught ' + caught.name + '! Party full, sent to deck/PC.');
      showToast('Party full -> PC');
    }
    const bo=document.getElementById('battle-overlay'); if(bo) bo.classList.add('hidden');
  } else {
    log('Catch failed. ' + w.name + ' escaped!');
    showToast('It broke free!');
    const {card, locId} = state.currentWild;
    card.damage = 0;
    getPool(locId).push(card);
    state.locationPools[locId] = shuffle(getPool(locId));
    state.currentWild = null;
  }
  renderPlayer(); renderPool(); renderWild(); renderGymProgress(); autoSave();
}

async function wildDefeatedByActive() {
  // "When a pokemon defeats a wild pokemon or a trainer's pokemon it gains an extra ability card."
  const p = activePlayer();
  if (!state.currentWild) { log('No wild Pokemon.'); return; }
  if (!p.active) { log('No active Pokemon to receive level up.'); return; }
  pushHistory('defeat wild');
  const w = state.currentWild.card;
  const defeatedName = w.name;
  const defeatedCtxLoc = state.currentWild.locId;
  log(`Wild ${w.name} defeated by ${p.active.name}!`);

  // remove wild (defeated, not caught) - rule: "Defeated and not caught Pokemon are shuffled back into the pool"
  const {card, locId} = state.currentWild;
  card.damage = 0;
  getPool(locId).push(card);
  state.locationPools[locId] = shuffle(getPool(locId));
  state.currentWild = null;
  renderPool(); renderWild();
  renderPlayer();

  // Scripted encounter flow (dungeon/gym/elite) may continue the encounter.
  const flow = await handleWildDefeatedFlow();

  // Level-up offer (documented rule). Use in-UI modal.
  const levelChoice = await showChoiceModal({
    eyebrow: 'Victory',
    title: 'Level up?',
    text: '<p><strong>' + escapeHtml(p.active.name) + '</strong> defeated <strong>' + escapeHtml(defeatedName) + '</strong>.</p><p class="muted">Rule: when a Pokemon defeats a wild/trainer Pokemon, it gains an extra ability card (same-species variant, max 3). If the variant has more than one ability, select one to keep.</p>',
    options: [
      { label: 'Choose level-up variant now', description: 'Opens card search prefilled to your Pokemon name. Pick a same-species variant and use "Add as variant to active".', value: 'level', primary: true },
      { label: 'Skip for now', description: 'You can level up later from Party/Card search (manual).', value: 'skip' }
    ]
  });
  if (levelChoice === 'level') {
    els.searchName.value = p.active.name.split(' ')[0];
    els.searchStage.value = '';
    els.searchType.value = '';
    els.searchHpMax.value = '';
    openPartyDrawer();
    const s = document.getElementById('searchName'); if (s) { s.focus(); s.scrollIntoView({behavior:'smooth', block:'center'}); }
    showToast('Search a same-species variant, then "Add as variant to active".');
  }

  // End battle overlay if no follow-up wild was revealed
  if (!state.currentWild) {
    const bo=document.getElementById('battle-overlay'); if(bo) bo.classList.add('hidden');
    // Fight is over: survivors return to deck (Damon ruling). Damage doesn't persist between combats.
    endBattleReturnSurvivors(p);
    log('Fight over: surviving Pokemon returned to deck. Discards stay discarded until Pokemon Center.');
  } else {
    const bo=document.getElementById('battle-overlay'); if(bo) bo.classList.remove('hidden');
  }
  renderPlayer(); renderGymProgress(); autoSave();
}
async function seedLocationPool(locId) {
  const region = currentRegion();
  const loc = getLocation(locId);
  if (!loc) return;
  if (!hasSeedPool(loc) && loc.type !== 'elite4') { log('This location has no wild seed pool.'); return; }

  const count = 6 * state.playerCount;
  const cap = region.cap >= 9999 ? undefined : region.cap;
  // Default to Basic for wild seeding (base forms). Rules text says "Basic wilds only" - see note.
  // For dungeons/gyms, also Basic by default.
  // Evolution scaling (wild/dungeons): past Region 3, Region 1's Basics that have Stage 1 evolutions can appear as Stage 1s
  // in wild/dungeons; Region 4 -> Region 2's Basics as Stage 1s, etc. Always 2-region delay. Never Stage 2s in wild/dungeons.
  // Digital approximation: for wild/dungeons in region >= 4, mix Stage 1 + Basic (never Stage 2). Exact "which region's basics"
  // is a collection/seed choice; auto-seed approximates by stage/cap/type.
  const isGym = loc.type === 'gym';
  const isElite = loc.type === 'elite4';
  const allowStage1InWild = !isGym && !isElite && region.id >= 4;
  const stage = isGym ? 'Stage1' : 'Basic';
  const bias = (region.typeBias && region.typeBias[loc.type]) || [];
  const chosenType = bias.length ? pick(bias) : undefined;

  els.seedStatus.textContent = 'Seeding from TCGdex...';
  try {
    let list = [];

    // Boss/leader seeding (digital): prefer Kanto leader/Elite 4 species (factual lore), no invented mechanics.
    if (isGym || isElite) {
      let species = [];
      if (isElite) {
        const eliteMap = LEADER_SPECIES[6] || {};
        // try to match by leader name
        const name = (loc.leader || loc.name || '').toLowerCase();
        if (name.includes('lorelei')) species = eliteMap[0] || [];
        else if (name.includes('bruno')) species = eliteMap[1] || [];
        else if (name.includes('agatha')) species = eliteMap[2] || [];
        else if (name.includes('lance')) species = eliteMap[3] || [];
        else if (name.includes('blue') || name.includes('champion')) species = eliteMap[4] || [];
        else species = (LORE[6] && LORE[6].elite4) || [];
      } else {
        species = LEADER_SPECIES[region.id] || [];
      }
      // fetch a few species-specific cards
      const wanted = shuffle(species).slice(0, Math.max(4, count));
      for (const sname of wanted) {
        try {
          const params = new URLSearchParams();
          params.set('category', 'Pokemon');
          params.set('name', sname);
          if (cap) params.set('hp:lte', String(cap));
          params.set('pagination:page', '1');
          params.set('pagination:itemsPerPage', '10');
          const found = await fetchJson(`${API}/cards?${params.toString()}`);
          if (found && found.length) list.push(...found.slice(0, 2));
        } catch (e) { /* ignore */ }
      }
      // fallback to type/stage seeding if we got too few
      if (list.length < count) {
        const params = new URLSearchParams();
        params.set('category', 'Pokemon');
        if (!isElite) params.set('stage', 'Stage1');
        if (cap) params.set('hp:lte', String(cap));
        if (chosenType) params.set('types', chosenType);
        params.set('pagination:page', '1');
        params.set('pagination:itemsPerPage', '60');
        try {
          const extra = await fetchJson(`${API}/cards?${params.toString()}`);
          if (extra) list.push(...extra);
        } catch(e) {}
      }
    } else {
      const params = new URLSearchParams();
      params.set('category', 'Pokemon');
      params.set('stage', stage);
      if (cap) params.set('hp:lte', String(cap));
      if (chosenType) params.set('types', chosenType);
      params.set('pagination:page', String(1 + Math.floor(Math.random() * 3))); // a bit of variety
      params.set('pagination:itemsPerPage', '60');
      params.set('sort:field', 'hp');
      params.set('sort:order', 'asc');
      list = await fetchJson(`${API}/cards?${params.toString()}`);
      // Evolution scaling mix: for wild/dungeon region 4+, also pull some Stage 1s (never Stage 2).
      if (allowStage1InWild) {
        try {
          const pStage = new URLSearchParams(params);
          pStage.set('stage', 'Stage1');
          pStage.set('pagination:page', String(1 + Math.floor(Math.random() * 2)));
          const stage1List = await fetchJson(`${API}/cards?${pStage.toString()}`);
          const seen = new Set((list||[]).map(c=>c.id));
          list = [...(list||[]), ...(stage1List||[]).filter(c=>!seen.has(c.id))];
        } catch(e) { /* ignore mix failure */ }
      }
      // fallback: if too few, retry without type
      if ((!list || list.length < count) && chosenType) {
        const p2 = new URLSearchParams(params);
        p2.delete('types');
        p2.set('pagination:page', '1');
        const list2 = await fetchJson(`${API}/cards?${p2.toString()}`);
        const seen = new Set((list||[]).map(c=>c.id));
        list = [...(list||[]), ...(list2||[]).filter(c=>!seen.has(c.id))];
      }
      // fallback: if still empty, try without stage (but keep cap)
      if (!list || list.length === 0) {
        const p3 = new URLSearchParams();
        p3.set('category','Pokemon');
        if (cap) p3.set('hp:lte', String(cap));
        p3.set('pagination:page','1');
        p3.set('pagination:itemsPerPage','60');
        list = await fetchJson(`${API}/cards?${p3.toString()}`);
      }
    }

    const picked = shuffle(list || []).slice(0, count);
    // fetch full details for each (need attacks/retreat etc.)
    const detailed = [];
    for (const brief of picked) {
      try {
        const full = await getCardDetail(brief.id);
        detailed.push(makeCardInstance(full));
      } catch (e) {
        // use brief
        detailed.push(makeCardInstance(brief));
      }
    }
    setPool(locId, detailed);
    state.seedCounts[locId] = detailed.length;
    els.seedStatus.textContent = `Seeded ${detailed.length} cards${chosenType ? ' ('+chosenType+')' : ''}${cap ? ' <= '+cap+' HP' : ''}.`;
    log(`Seeded ${loc.name} with ${detailed.length} cards from TCGdex${isGym||isElite ? ' (Kanto leader/elite species bias)' : (chosenType ? ', type '+chosenType : '')}${cap ? ', <= '+cap+' HP' : ''}.`);
    renderModalIfLocation(locId);
  } catch (e) {
    console.error(e);
    els.seedStatus.textContent = 'Seed failed (see console). You can add cards manually from search.';
    log(`Seeding failed: ${e.message}`);
  }
}

function resolveCardId(cardOrBrief) { return cardOrBrief?.apiId || cardOrBrief?.id; }
async function ensureFullCard(cardOrBrief) {
  if (cardOrBrief && cardOrBrief.uid && cardOrBrief.kind === 'pokemon' && Array.isArray(cardOrBrief.attacks)) return cardOrBrief;
  const id = resolveCardId(cardOrBrief);
  const full = await getCardDetail(id);
  return makeCardInstance(full);
}
function cloneInstance(card) {
  if (card && card.uid && card.kind === 'pokemon') {
    return { ...card, uid: uid(), damage: 0, attachedEnergy: [], levelUps: [], lockedByAction: false, isKO: false };
  }
  return makeCardInstance(card);
}

async function addSearchedCardToPool(cardBrief) {
  const locId = state.selectedLocationId;
  if (!locId) { log('Select a location first.'); return; }
  const loc = getLocation(locId);
  if (!loc || !hasSeedPool(loc)) { log('Selected location has no pool.'); return; }
  try {
    const card = await ensureFullCard(cardBrief);
    const inst = cloneInstance(card);
    getPool(locId).push(inst);
    state.seedCounts[locId] = getPool(locId).length;
    log(`Added ${inst.name} to ${loc.name} pool.`);
    renderPool(); renderModalIfLocation(locId);
  } catch(e) {
    log(`Failed to add card: ${e.message}`);
  }
}

async function addSearchedCardToHand(cardBrief) {
  const p = activePlayer();
  try {
    const card = await ensureFullCard(cardBrief);
    const inst = cloneInstance(card);
    p.hand.push(inst);
    log(`Added ${inst.name} to ${p.name}'s hand.`);
    renderPlayer();
  } catch(e) { log(`Failed: ${e.message}`); }
}

async function addSearchedCardToDeck(cardBrief) {
  const p = activePlayer();
  try {
    const card = await ensureFullCard(cardBrief);
    const inst = cloneInstance(card);
    p.deck.push(inst);
    log(`Added ${inst.name} to ${p.name}'s deck.`);
    renderPlayer();
  } catch(e) { log(`Failed: ${e.message}`); }
}

async function addSearchedCardAsActive(cardBrief) {
  const p = activePlayer();
  try {
    const card = await ensureFullCard(cardBrief);
    const inst = cloneInstance(card);
    if (p.active) {
      if (playerPokemonCount(p) >= 6) { log('Roster full (6).'); return; }
      p.bench.push(inst);
      log(`Added ${inst.name} to ${p.name}'s bench.`);
    } else {
      p.active = inst;
      log(`Set ${inst.name} as ${p.name}'s active Pokemon.`);
    }
    renderPlayer();
  } catch(e) { log(`Failed: ${e.message}`); }
}

async function addVariantFromSearch(cardBrief) {
  const p = activePlayer();
  if (!p.active) { log('No active Pokemon to level up.'); return; }
  try {
    const card = await ensureFullCard(cardBrief);
    await addVariantToActive(p, cloneInstance(card));
  } catch(e) { log(`Failed: ${e.message}`); }
}

async function evolveFromSearch(cardBrief) {
  const p = activePlayer();
  try {
    const card = await ensureFullCard(cardBrief);
    evolveActive(p, cloneInstance(card));
  } catch(e) { log(`Failed: ${e.message}`); }
}
function renderPlayer() {
  ensurePlayers();
  const p = activePlayer();
  const r = currentRegion();
  // status
  const totalOwned = totalDeckCount(p);
  const pokeCards = ownedPokemonCardsCount(p);
  els.playerStatus.innerHTML = `
    <span class="status-pill"><strong>${escapeHtml(p.name)}</strong></span>
    <span class="status-pill">Action tokens: <strong>${p.actionTokens}</strong></span>
    <span class="status-pill">Potions: <strong>${p.potions}</strong> <span class="muted">(max ${playerMaxPotions(p)} / refill at Town Center)</span></span>
    <span class="status-pill">Great Ball: <strong>${p.greatBalls || 0}</strong> <span class="muted">(max 1, buy at Town Center)</span></span>
    <span class="status-pill">Pokemon in play: <strong>${playerPokemonCount(p)}</strong> / 6</span>
    <span class="status-pill">Pokemon cards owned: <strong>${pokeCards}</strong> <span class="muted">(gym threshold ${r.threshold})</span></span>
    <span class="status-pill">Energy attach: <strong>${p.energyAttachedThisTurn ? 'used' : 'available'}</strong></span>
    <span class="status-pill">Turn: <strong>${p.turnNumber || 1}</strong></span>
    ${p.knockedOut ? '<span class="status-pill danger-pill">KO - go to Pokemon Center</span>' : ''}  `;

  // active
  const koIds = p.koIds || [];
  const koHandCards = koIds.length ? p.hand.filter(c => c.kind === 'pokemon' && koIds.includes(pokemonIdentity(c))) : [];
  const koNote = (koIds.length && !p.active && p.bench.length===0)
    ? `<div class="ko-recovery-note"><strong>No Pokemon left (KO).</strong> Go to Pokemon Center to recover. ${koHandCards.length ? `You have ${koHandCards.length} KO'd-variant card(s) in hand — per rule they can only be applied as neutral energy to a Pokemon (max 1/turn per Pokemon) until Pokemon Center/potion recovery.` : ''}</div>`
    : (koIds.length && koHandCards.length ? `<div class="ko-recovery-note muted small">KO'd-variant rule: ${koHandCards.length} card(s) in hand match KO'd Pokemon and can only be applied as neutral energy (max 1/turn per Pokemon) until Pokemon Center recovery.</div>` : '');
  els.activeSlot.innerHTML = (p.active ? renderPokemonCardLarge(p.active, true) : `<div class="empty-slot"><strong>No active Pokemon.</strong><br><span class="muted small">${p.bench.length ? 'Choose a bench Pokemon below to promote.' : 'Set one from hand/search, or go to Pokemon Center if knocked out.'}</span></div>`) + koNote;
  els.activeMeta.textContent = p.active ? `Damage: ${p.active.damage}/${p.active.hp} · Energy: ${(p.active.attachedEnergy||[]).length} · Variants: ${(p.active.levelUps||[]).length}/3` : (p.knockedOut ? 'Knocked out — use Pokemon Center' : '');

  // bench
  els.benchSlots.innerHTML = '';
  for (let i=0;i<5;i++) {
    const c = p.bench[i];
    const slot = document.createElement('div');
    slot.className = 'bench-slot';
    slot.innerHTML = c ? renderPokemonCardSmall(c) : `<div class="empty-slot small-empty">Bench ${i+1}</div>`;
    if (c) slot.addEventListener('click', () => openCardModal(c, 'bench'));
    els.benchSlots.appendChild(slot);
  }
  els.benchMeta.textContent = `${p.bench.length}/5 bench slots used`;

  // hand
  els.handCount.textContent = String(p.hand.length);
  els.handCards.innerHTML = p.hand.length ? p.hand.map(c => renderHandCard(c)).join('') : `<div class="muted small">Hand is empty.</div>`;
  // wire hand card clicks
  els.handCards.querySelectorAll('[data-hand-uid]').forEach(el => {
    el.addEventListener('click', () => {
      const card = p.hand.find(x=>x.uid===el.dataset.handUid);
      if (card) openCardModal(card, 'hand');
    });
  });

  // deck/discard
  els.deckCount.textContent = String(p.deck.length);
  els.discardCount.textContent = String(p.discard.length);
  els.discardPeek.innerHTML = p.discard.length
    ? p.discard.slice(-5).reverse().map(c => `<span class="mini-pill">${escapeHtml(c.name)}</span>`).join('')
    : `<span class="muted small">Empty</span>`;

  renderPool();
  renderWild();
  renderLog();
  renderLocationSummary();
  updateTokenUI();
  renderBattleActive();
  const cv=document.getElementById('toggleCardViewBtn'); if(cv) cv.textContent='Card view: ' + (state.cardView==='details'?'Details':'Art');
}

function renderPokemonCardLarge(card, isActive) {
  const hp = Number(card.hp||0);
  const dmg = Number(card.damage||0);
  const remaining = Math.max(0, hp - dmg);
  const pct = hp > 0 ? (remaining / hp) * 100 : 0;
  const energy = (card.attachedEnergy||[]).map(e=>`<span class="energy-dot" style="background:${typeColor(e.type)}" title="${escapeHtml(e.name)}"></span>`).join('');
  const variants = (card.levelUps||[]).map(v=>{ const sel = v.selectedAbility ? v.selectedAbility.label : 'ability'; return `<span class="mini-pill" title="${escapeHtml((v.selectedAbility?.kind||'') + ': ' + sel)}">+${escapeHtml(sel)}</span>`; }).join('');
  const attachedCount = (card.attachedEnergy||[]).length;
  const retreatCost = Number(card.retreat || 0);
  const p = activePlayer();
  const energyTurn = p ? (p.energyAttachedThisTurn ? 'Energy attached this turn: yes' : 'Energy attached this turn: no') : '';
  const showDetails = state.cardView === 'details';
  const attacks = (card.attacks||[]).slice(0,3).map((a,idx)=>{
    const cost = a.cost || [];
    const check = canPayEnergyCost(card.attachedEnergy || [], cost);
    const affordable = check.ok ? '' : ' atk-unaffordable';
    const title = check.ok ? escapeHtml(a.name||'Attack') : escapeHtml((a.name||'Attack') + ' — ' + check.reason);
    const effect = showDetails && a.effect ? `<div class="atk-effect muted small">${escapeHtml(a.effect)}</div>` : '';
    return `
    <button class="atk-row atk-btn${affordable}" data-atk-idx="${idx}" title="${title}">
      <div class="atk-name">${escapeHtml(a.name||'Attack')}</div>
      <div class="atk-dmg">${escapeHtml(a.damage||'')}</div>
      <div class="atk-cost">${cost.map(t=>`<span class="energy-dot small-dot" style="background:${typeColor(t)}" title="${escapeHtml(t)}"></span>`).join('')}${cost.length===0?'<span class="muted small">free</span>':''}</div>
      ${effect}
    </button>
  `;
  }).join('');
  const rulesLine = showDetails && (card.rules||[]).length ? `<div class="muted small" style="margin-top:6px;">${escapeHtml((card.rules||[]).join(' '))}</div>` : '';

  return `
    <div class="poke-card-large ${isActive ? 'is-active-card' : ''}" data-play-uid="${escapeHtml(card.uid)}">
      <div class="poke-card-art" id="activeArtClick">
        ${cardImageHtml(card)}
        <div class="card-hp-overlay">
          <div class="hp-bar"><div class="hp-fill" style="width:${pct}%; background:${pct>50?'#4fb86a':pct>25?'#e6b84a':'#e05a4a'}"></div></div>
          <div class="hp-text overlay-hp-text">${remaining} / ${hp} HP ${dmg>0?`<span class="muted">(-${dmg})</span>`:''}</div>
          <div class="overlay-energy">${energy || ''}</div>
        </div>
        ${variants ? `<div class="card-ability-overlay">${variants}</div>` : ''}
      </div>
      <div class="poke-card-info compact-info">
        <div class="poke-card-name">${escapeHtml(card.name)}</div>
        <div class="poke-card-status muted small">${showDetails ? `Energy ${attachedCount} · Retreat ${retreatCost} · ${energyTurn}` : `E${attachedCount} · Retreat ${retreatCost}`}</div>
        ${attacks ? `<div class="attacks">${attacks}</div>` : '<div class="muted small" style="margin-top:8px;">Tap Details for card text.</div>'}
        ${rulesLine}
        <div class="active-controls compact-controls">
          <button class="btn btn-small" id="dmgActive10">Damage -10</button>
          <button class="btn btn-small" id="dmgActive30">Damage -30</button>
          <button class="btn btn-small" id="healActive10">Heal +10</button>
          <button class="btn btn-small" id="promoteBenchBtn">Switch bench</button>
          <button class="btn btn-small" id="openActiveCardBtn">Details</button>
        </div>
      </div>
    </div>
  `;
}

function renderPokemonCardSmall(card) {
  const hp = Number(card.hp||0);
  const dmg = Number(card.damage||0);
  const remaining = Math.max(0, hp-dmg);
  return `
    <div class="poke-card-small">
      <div class="poke-card-small-art">${cardImageHtml(card)}</div>
      <div class="poke-card-small-name">${escapeHtml(card.name)}</div>
      <div class="poke-card-small-meta">${remaining}/${hp} HP Â· E${(card.attachedEnergy||[]).length} Â· V${(card.levelUps||[]).length}</div>
    </div>
  `;
}

function renderHandCard(card) {
  const meta = card.kind === 'energy' ? `Energy Â· ${escapeHtml(card.type)}` : `${escapeHtml(card.stage||'')} Â· HP ${escapeHtml(String(card.hp||'-'))}`;
  return `
    <button class="hand-card" data-hand-uid="${escapeHtml(card.uid)}" title="${escapeHtml(card.name)}">
      <div class="hand-card-art">${cardImageHtml(card)}</div>
      <div class="hand-card-name">${escapeHtml(card.name)}</div>
      <div class="hand-card-meta">${meta}</div>
    </button>
  `;
}

function wireActiveControls() {
  const p = activePlayer();
  document.querySelectorAll('[data-atk-idx]').forEach(btn => {
    btn.addEventListener('click', () => { const idx = Number(btn.dataset.atkIdx); activeAttack(idx); });
  });
  const d10 = document.getElementById('dmgActive10');
  const d30 = document.getElementById('dmgActive30');
  const h10 = document.getElementById('healActive10');
  const promo = document.getElementById('promoteBenchBtn');
  const open = document.getElementById('openActiveCardBtn');
  if (d10) d10.onclick = () => addDamageToActive(p, 10);
  if (d30) d30.onclick = () => addDamageToActive(p, 30);
  if (h10) h10.onclick = () => healActive(p, 10);
  if (promo) promo.onclick = () => promoteFirstBench(p);
  if (open && p.active) open.onclick = () => openCardModal(p.active, 'active');
  const art = document.getElementById('activeArtClick');
  if (art && p.active) art.onclick = () => openCardModal(p.active, 'active');
}
function renderPool() {
  const locId = state.selectedLocationId;
  const pool = locId ? getPool(locId) : [];
  els.poolCount.textContent = String(pool.length);
  const loc = locId ? getLocation(locId) : null;
  els.encounterLocationLabel.textContent = loc ? `${loc.name}` : 'No active encounter.';
  if (!locId) { els.poolCards.innerHTML = `<div class="muted small">Select a location.</div>`; return; }
  if (!pool.length) { els.poolCards.innerHTML = `<div class="muted small">No hidden encounters left here. Investigate to refill (auto-seeds).</div>`; return; }
  // Hidden pool: do not reveal card identities. Show face-down markers only.
  els.poolCards.innerHTML = pool.slice(0, 12).map((_, i) => `
    <div class="mystery-card" title="Hidden encounter">
      <div class="mystery-card-inner">?</div>
      <div class="mystery-card-label">Wild</div>
    </div>
  `).join('') + (pool.length > 12 ? `<div class="muted small" style="align-self:center;">+${pool.length-12} more...</div>` : '');
}

function renderBattleBench() {
  const el = document.getElementById('battleBenchSlots');
  if (!el) return;
  const p = activePlayer();
  if (!p) { el.innerHTML = ''; return; }
  if (!p.bench.length) {
    el.innerHTML = '<div class="muted small" style="padding:8px 0;">No bench Pokemon.</div>';
    return;
  }
  el.innerHTML = p.bench.map(card => `
    <button class="poke-card-small bench-switch-card" data-battle-bench="${escapeHtml(card.uid)}" title="Switch to ${escapeHtml(card.name)}">
      <div class="poke-card-small-art">${cardImageHtml(card)}</div>
      <div class="poke-card-small-name">${escapeHtml(card.name)}</div>
      <div class="poke-card-small-meta">${Math.max(0, Number(card.hp||0)-Number(card.damage||0))}/${card.hp||'?'} HP · E${(card.attachedEnergy||[]).length}</div>
      <div class="bench-switch-label">Switch in</div>
    </button>
  `).join('');
  el.querySelectorAll('[data-battle-bench]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const uid = btn.getAttribute('data-battle-bench');
      const card = p.bench.find(c=>c.uid===uid);
      if (!card) return;
      // If active exists, this is a normal switch (not free retreat) - in standard TCG you'd retreat.
      // But the app already has Retreat button for proper retreat. This button is used for KO promotion / manual switch clarity.
      if (p.active) {
        const ok = await showConfirmModal('Switch Pokemon?', `Move ${p.active.name} to bench and make ${card.name} active? (This does not pay retreat cost; use Retreat for standard retreat.)`, 'Switch', 'Cancel');
        if (!ok) return;
        pushHistory('switch');
      }
      const i = p.bench.findIndex(c=>c.uid===uid);
      if (i < 0) return;
      const [picked] = p.bench.splice(i,1);
      if (p.active) p.bench.push(p.active);
      p.active = picked;
      log(`${p.name} switched active to ${picked.name}.`);
      renderPlayer(); renderBattleActive(); renderWild(); autoSave();
    });
  });
}

function renderBattleActive() {
  const el = document.getElementById('battleActiveSlot');
  if (!el) return;
  const p = activePlayer();
  if (p && p.active) {
    el.innerHTML = renderPokemonCardLarge(p.active, true);
  } else {
    const hasBench = p && p.bench.length > 0;
    el.innerHTML = `<div class="empty-slot">${hasBench ? '<strong>No active Pokemon!</strong><br><span class="muted small">Your active Pokemon was knocked out. Tap a bench Pokemon below to promote it.</span>' : 'No active Pokemon. Go to Party to set one.'}</div>`;
  }
  // wire controls inside battle active slot too
  const d10 = el.querySelector('#dmgActive10');
  const d30 = el.querySelector('#dmgActive30');
  const h10 = el.querySelector('#healActive10');
  const promo = el.querySelector('#promoteBenchBtn');
  const open = el.querySelector('#openActiveCardBtn');
  if (d10) d10.onclick = () => addDamageToActive(p, 10);
  if (d30) d30.onclick = () => addDamageToActive(p, 30);
  if (h10) h10.onclick = () => healActive(p, 10);
  if (promo) promo.onclick = () => promoteFirstBench(p);
  if (open && p.active) open.onclick = () => openCardModal(p.active, 'active');
  const art = el.querySelector('#activeArtClick');
  if (art && p.active) art.onclick = () => openCardModal(p.active, 'active');
  el.querySelectorAll('[data-atk-idx]').forEach(btn => {
    btn.addEventListener('click', () => { const idx = Number(btn.dataset.atkIdx); activeAttack(idx); });
  });
  renderBattleBench();
}

function nearestLocationIdForPlayer(pIndex=state.activePlayer) {
  const tok = state.tokens[pIndex];
  const r = currentRegion();
  if (!tok || !r) return null;
  let best=null, bestD=Infinity;
  r.locations.forEach(loc => { const d = Math.hypot(tok.x-loc.x, tok.y-loc.y); if(d<bestD){bestD=d; best=loc.id;} });
  return best;
}
function getRegionConnections(region) {
  // Per-hub layout/connections: current ring layout is the intended layout (Damon confirmed).
  // Connections are explicit per region (default ring from location order). Edit here if a hub layout changes.
  if (Array.isArray(region.connections) && region.connections.length) return region.connections;
  const ids = region.locations.map(l => l.id);
  const conns = [];
  for (let i = 0; i < ids.length; i++) conns.push([ids[i], ids[(i + 1) % ids.length]]);
  return conns;
}

function isAdjacent(locAId, locBId) {
  const r = currentRegion();
  return getRegionConnections(r).some(([a,b]) => (a===locAId && b===locBId) || (a===locBId && b===locAId));
}
function movePlayerToLocation(pIndex, locId) {
  const tok = state.tokens[pIndex];
  const loc = getLocation(locId);
  if (!tok || !loc) return;
  tok.x = loc.x; tok.y = loc.y - 6;
  resolveOverlaps();
  renderTokens();
}
function startEncounterAtLocation(locId) {
  const loc = getLocation(locId);
  if (!loc) return;
  if (!hasSeedPool(loc) || loc.type === 'elite4') {
    if (loc.type === 'elite4') { log('Elite 4: build/seed this encounter manually (boss fight).'); showScreen('combat-screen'); }
    else { log('No wild encounter here. Use Pokemon Center or travel.'); }
    return;
  }
  const pool = getPool(locId);
  if (pool.length === 0) {
    // auto-seed hidden pool then reveal
    seedLocationPool(locId).then(() => {
      if (getPool(locId).length > 0) revealWild(locId);
    });
    return;
  }
  revealWild(locId);
}

function handleLocationClick(locId) {
  const p = activePlayer();
  const loc = getLocation(locId);
  if (!loc) return;
  state.selectedLocationId = locId;
  renderLocations(currentRegion());
  renderLocationSummary();
  if (window.Board3D && window.Board3D.onLocationSelected) window.Board3D.onLocationSelected(locId);

  if (state.pendingAction === 'move' || state.pendingAction === 'wild') {
    const from = nearestLocationIdForPlayer(state.activePlayer);
    if (from && !isAdjacent(from, locId) && from !== locId) { log('Move must be to an adjacent location.'); return; }
    if (from === locId) { log('Already there.'); return; }
    if (p.actionTokens <= 0) { log('No action tokens.'); state.pendingAction=null; updateTokenUI(); return; }
    p.actionTokens -= 1;
    movePlayerToLocation(state.activePlayer, locId);
    log(`${p.name} moved to ${loc.name}.`);
    state.pendingAction = null;
    renderPlayer();
    return;
  }

  if (state.pendingAction === 'attack') {
    if (p.actionTokens <= 0) { log('No action tokens.'); state.pendingAction=null; updateTokenUI(); return; }
    p.actionTokens -= 1;
    state.pendingAction = null;
    log(`${p.name} used Attack action at ${loc.name}.`);
    renderPlayer();
    startEncounterAtLocation(locId);
    return;
  }

  if (state.pendingAction === 'heroic') {
    if (p.actionTokens <= 0) { log('No action tokens.'); state.pendingAction=null; updateTokenUI(); return; }
    if (loc.type === 'pokemon-center') {
      p.actionTokens -= 1; state.pendingAction=null; renderPlayer(); pokemonCenter(p); log(`${p.name} used Heroic Action at Pokemon Center.`); return;
    }
    if (loc.type === 'town') {
      p.actionTokens -= 1; state.pendingAction=null; visitTownCenter(p, loc); return;
    }
    // heroic can also start interaction/catch context; for now start encounter as interaction
    p.actionTokens -= 1;
    state.pendingAction = null;
    log(`${p.name} used Heroic Action at ${loc.name}.`);
    renderPlayer();
    if (hasSeedPool(loc)) startEncounterAtLocation(locId);
    return;
  }

  // no pending action: just inspect
  renderLocationSummary();
}

function renderLocationSummary() {
  const el = document.getElementById('locationSummary');
  const nameEl = document.getElementById('selectedLocationName');
  const typeEl = document.getElementById('selectedLocationType');
  const actionBtn = document.getElementById('locationActionBtn');
  if (!el) return;
  const loc = state.selectedLocationId ? getLocation(state.selectedLocationId) : null;
  const r = currentRegion();
  if (!loc) { if(nameEl) nameEl.textContent='Select a location'; if(typeEl) typeEl.textContent=''; if(actionBtn) actionBtn.textContent='Search for Pokemon'; el.innerHTML = '<p class="muted">Tap a map location to see what you can do there.</p>'; return; }
  if(nameEl) nameEl.textContent = loc.name;
  if(typeEl) typeEl.textContent = loc.type.replace('-', ' ');
  const pool = getPool(loc.id);
  const poolLine = hasSeedPool(loc) && loc.type !== 'elite4' ? `<div class="summary-line"><strong>Hidden wild pool:</strong> ${pool.length} card(s)</div>` : '';
  const obj = {
    'tall-grass': 'Wild grass. Spend an Attack action to encounter a hidden wild Pokemon. (Basics in wild; see region rules.)',
    'pokemon-center': 'Pokemon Center: return discard pile to deck and wake from KO. (Potions refill at Town Centers.)',
    'dungeon': 'Dungeon with trainers/wilds. Use Gym Progress panel for scripted trainer encounters (3 trainers). You can also investigate for a wild encounter.',
    'gym': `Gym (${loc.leader||r.badge}). Beat 3 dungeon trainers + 3 gym trainers + deck threshold ${deckThresholdForRegion(r)}, then challenge leader. Leader has several Pokemon (not 1).`,
    'town': 'Town Center: use Heroic Action here to refill potions and buy 1 Great Ball (max 1 at a time).',
    'elite4': `Boss fight: ${loc.leader||loc.name}. Fight in order. No Pokemon Center healing between Elite 4 fights. Potions allowed; no revives.`
  }[loc.type] || 'Location.';
  el.innerHTML = `
    <div class="summary-type">${escapeHtml(loc.type.replace('-',' '))}</div>
    <p class="summary-text">${escapeHtml(obj)}</p>
    ${poolLine}
  `;
  if (actionBtn) {
    if (loc.type === 'pokemon-center') actionBtn.textContent = 'Use Pokemon Center';
    else if (loc.type === 'town') actionBtn.textContent = 'Visit Town Center (Heroic)';
    else if (loc.type === 'dungeon' || loc.type === 'gym' || loc.type === 'elite4') actionBtn.textContent = 'Investigate / Encounter';
    else actionBtn.textContent = 'Search for Pokemon';
  }
}

function renderWild() {
  if (!state.currentWild) {
    els.wildSlot.innerHTML = `<div class="empty-slot">No wild Pokemon right now. Use <strong>Attack</strong> on the map to encounter one.</div>`;
    return;
  }
  const w = state.currentWild.card;
  const hp = Number(w.hp||0);
  const dmg = Number(w.damage||0);
  const remaining = Math.max(0, hp-dmg);
  const pct = hp>0 ? (remaining/hp)*100 : 0;
  const attacks = (w.attacks||[]).slice(0,3).map(a=>`
    <div class="atk-row enemy-atk">
      <div class="atk-name">${escapeHtml(a.name||'Attack')}</div>
      <div class="atk-dmg">${escapeHtml(a.damage||'')}</div>
      <div class="atk-cost">${(a.cost||[]).map(t=>`<span class="energy-dot small-dot" style="background:${typeColor(t)}" title="${escapeHtml(t)}"></span>`).join('')}</div>
    </div>
  `).join('');
  els.wildSlot.innerHTML = `
    <div class="poke-card-large wild-card">
      <div class="poke-card-art">
        ${cardImageHtml(w)}
        <div class="card-hp-overlay">
          <div class="hp-bar"><div class="hp-fill" style="width:${pct}%; background:${pct>50?'#4fb86a':pct>25?'#e6b84a':'#e05a4a'}"></div></div>
          <div class="hp-text overlay-hp-text">${remaining} / ${hp} HP ${remaining <= hp/2 && hp>0 ? '<span class="warn-pill">Half HP</span>' : ''}</div>
        </div>
      </div>
      <div class="poke-card-info compact-info">
        <div class="poke-card-name">${escapeHtml(w.name)}</div>
        ${attacks ? `<div class="attacks">${attacks}</div>` : '<div class="muted small" style="margin-top:8px;">No attack data.</div>'}
        <div class="active-controls compact-controls" style="margin-top:8px;">
          <button class="btn btn-small" id="wildDmg10">Wild -10</button>
          <button class="btn btn-small" id="wildDmg30">Wild -30</button>
          <button class="btn btn-small" id="wildHeal10">Wild +10 heal</button>
        </div>
        <div class="muted small" style="margin-top:8px;">Catch = discard 1 Energy, flip coin. Half HP gives one reroll on fail. Manual damage controls are for effects/status not auto-resolved.</div>
      </div>
    </div>
  `;
  const wd10 = document.getElementById('wildDmg10');
  const wd30 = document.getElementById('wildDmg30');
  const wh10 = document.getElementById('wildHeal10');
  if (wd10) wd10.onclick = () => wildDamage(10);
  if (wd30) wd30.onclick = () => wildDamage(30);
  if (wh10) wh10.onclick = () => wildHeal(10);
}

let modalMode = null; // 'location' | 'card'
let modalCard = null;
let modalCardSource = null; // 'hand' | 'bench' | 'active' | 'search' | 'pool'

function openCardModal(card, source) {
  modalMode = 'card';
  modalCard = card;
  modalCardSource = source;
  renderCardModal();
  els.modalBackdrop.classList.remove('hidden');
}

function openLocationModal(locId) {
  state.selectedLocationId = locId;
  modalMode = 'location';
  modalCard = null;
  renderLocationModal();
  els.modalBackdrop.classList.remove('hidden');
}

function closeModal() {
  els.modalBackdrop.classList.add('hidden');
  modalMode = null;
  modalCard = null;
}

function renderModalIfLocation(locId) {
  if (modalMode === 'location' && state.selectedLocationId === locId && !els.modalBackdrop.classList.contains('hidden')) {
    renderLocationModal();
  }
}

function renderLocationModal() {
  const r = currentRegion();
  const loc = r.locations.find(l => l.id === state.selectedLocationId);
  if (!loc) return;
  els.modalType.textContent = loc.type.replace('-', ' ');
  els.modalTitle.textContent = loc.name;
  els.modalDesc.innerHTML = `<p>${escapeHtml(loc.desc || '')}${loc.leader ? ` <strong>Leader:</strong> ${escapeHtml(loc.leader)}.` : ''}</p>`;
  els.modalArt.innerHTML = locArt(loc.type);
  els.modalRulesSection.style.display = 'block';
  const rules = locationRules(r, loc);
  els.modalRules.innerHTML = rules.map(rule => `<li>${escapeHtml(rule)}</li>`).join('');
  els.modalActions.innerHTML = `
    <button class="btn btn-small" id="modalSeedBtn">Seed wild pool (TCGdex)</button>
    <button class="btn btn-small" id="modalRevealBtn">Reveal top wild</button>
    <button class="btn btn-small" id="modalShufflePoolBtn">Shuffle pool</button>
  `;
  document.getElementById('modalSeedBtn').onclick = () => seedLocationPool(loc.id);
  document.getElementById('modalRevealBtn').onclick = () => { revealWild(loc.id); closeModal(); };
  document.getElementById('modalShufflePoolBtn').onclick = () => shufflePool(loc.id);

  const showSeeds = hasSeedPool(loc) && loc.type !== 'elite4';
  els.seedSection.style.display = (showSeeds || loc.type === 'elite4') ? 'block' : 'none';
  if (loc.type === 'elite4') {
    els.seedText.textContent = 'No wild seed pool. This is a boss encounter (seed/fight using physical/digital cards per rules).';
    els.seedCount.textContent = '-';
    els.seedMinus.style.display = 'none';
    els.seedPlus.style.display = 'none';
    els.seedRefresh.style.display = 'none';
  } else if (showSeeds) {
    els.seedMinus.style.display = '';
    els.seedPlus.style.display = '';
    els.seedRefresh.style.display = '';
    const seed = state.seedCounts[loc.id] ?? getPool(loc.id).length;
    els.seedText.textContent = loc.type === 'tall-grass'
      ? `Wild pool (digital). Default target: ${6*state.playerCount} (6 per player). Refresh when empty. Defeated-not-caught shuffle back.`
      : `Encounter pool (digital). Default target: ${6*state.playerCount} (6 per player).`;
    els.seedCount.textContent = String(getPool(loc.id).length);
    els.seedMinus.onclick = () => { const pool=getPool(loc.id); if(pool.length) pool.pop(); state.seedCounts[loc.id]=pool.length; renderPool(); renderLocationModal(); };
    els.seedPlus.onclick = () => { /* manual add via search */ log('Use Search to add specific cards to this location pool.'); };
    els.seedRefresh.onclick = () => seedLocationPool(loc.id);
  } else {
    els.seedText.textContent = 'No seed pool for this location.';
    els.seedCount.textContent = '-';
    els.seedMinus.style.display = 'none';
    els.seedPlus.style.display = 'none';
    els.seedRefresh.style.display = 'none';
  }
}

function renderCardModal() {
  const card = modalCard;
  if (!card) return;
  const p = activePlayer();
  const isEnergy = card.kind === 'energy';
  els.modalType.textContent = isEnergy ? 'Energy' : (card.stage || 'Pokemon');
  els.modalTitle.textContent = card.name;
  els.modalArt.innerHTML = cardImageHtml(card);

  const attacksHtml = (card.attacks||[]).map(a => `
    <div class="detail-attack">
      <strong>${escapeHtml(a.name||'Attack')}</strong> ${a.damage ? `<span class="muted">(${escapeHtml(a.damage)})</span>` : ''}
      <div class="muted small">Cost: ${(a.cost||[]).join(', ') || 'â€”'}</div>
      ${a.effect ? `<div class="small">${escapeHtml(a.effect)}</div>` : ''}
    </div>
  `).join('');
  const abilitiesHtml = (card.abilities||[]).map(a => `
    <div class="detail-attack">
      <strong>${escapeHtml(a.name||'Ability')}</strong> <span class="muted small">(${escapeHtml(a.type||'Ability')})</span>
      ${a.effect ? `<div class="small">${escapeHtml(a.effect)}</div>` : ''}
    </div>
  `).join('');

  els.modalDesc.innerHTML = isEnergy ? `
    <p><strong>Type:</strong> ${escapeHtml(card.type)}</p>
    <p class="muted small">Energy card (digital token). Discard for +1 action token, or attach to a Pokemon.</p>
  ` : `
    <div class="detail-grid">
      <div><strong>HP</strong> ${escapeHtml(String(card.hp ?? '-'))}</div>
      <div><strong>Stage</strong> ${escapeHtml(card.stage || '-')}</div>
      <div><strong>Type</strong> ${escapeHtml((card.types||[]).join(', ') || '-')}</div>
      <div><strong>Retreat</strong> ${escapeHtml(String(card.retreat ?? '-'))}</div>
      <div><strong>Evolves from</strong> ${escapeHtml(card.evolveFrom || '-')}</div>
      <div><strong>Rarity</strong> ${escapeHtml(card.rarity || '-')}</div>
    </div>
    ${abilitiesHtml ? `<h4 style="margin:10px 0 6px;">Abilities</h4>${abilitiesHtml}` : ''}
    ${attacksHtml ? `<h4 style="margin:10px 0 6px;">Attacks</h4>${attacksHtml}` : ''}
    ${card.rules && card.rules.length ? `<div class="muted small" style="margin-top:8px;">${card.rules.map(r=>escapeHtml(r)).join('<br>')}</div>` : ''}
    <div class="muted small" style="margin-top:8px;">Source: TCGdex (${escapeHtml(card.apiId || card.source || 'local')})</div>
  `;

  els.modalRulesSection.style.display = 'none';
  els.seedSection.style.display = 'none';

  // Actions depend on source
  const actions = [];
  if (modalCardSource === 'hand') {
    const koVariant = (!isEnergy && playerHadKOdPokemon(p, card));
    const inCombat = !!(state.currentWild || state.encounterContext);
    if (isEnergy) {
      if (!inCombat) actions.push(btn('Discard for +1 action token (outside combat)', () => { discardFromHandForTokens(p, card.uid); closeModal(); }));
      actions.push(btn('Attach to active Pokemon (1/turn)', () => { if(p.active){ attachEnergyFromHand(p, card.uid, p.active.uid); closeModal(); } else { log('No active Pokemon.'); } }));
      if (p.bench.length > 0) {
        p.bench.forEach((b,i) => actions.push(btn('Attach to bench: ' + b.name, () => { attachEnergyFromHand(p, card.uid, b.uid); closeModal(); })));
      }
    } else if (koVariant) {
      actions.push(btn(`Apply as neutral energy (KO'd-variant rule, max 1/turn per Pokemon)`, async () => { closeModal(); await attachNeutralEnergyFromHand(p, card.uid); }));
      actions.push(btn('Add to deck (top)', () => { const c=removeFromHand(p,card.uid); if(c){p.deck.unshift(c); log(`Moved ${c.name} to top of deck.`); renderPlayer(); closeModal();} }));
    } else {
      if (!inCombat) actions.push(btn(`Discard for action tokens (retreat ${card.retreat||0}, outside combat)`, () => { discardFromHandForTokens(p, card.uid); closeModal(); }));
      actions.push(btn('Set as active', () => { setActiveFromHand(p, card.uid); closeModal(); }));
      actions.push(btn('Put on bench', () => { benchFromHand(p, card.uid); closeModal(); }));
      actions.push(btn('Add to deck (top)', () => { const c=removeFromHand(p,card.uid); if(c){p.deck.unshift(c); log(`Moved ${c.name} to top of deck.`); renderPlayer(); closeModal();} }));
    }
    actions.push(btn('Discard (no token)', () => { const c=removeFromHand(p,card.uid); if(c){p.discard.push(c); log(`Discarded ${c.name}.`); renderPlayer(); closeModal();} }));
  } else if (modalCardSource === 'active') {
    actions.push(btn('Take 10 damage', () => { addDamageToActive(p,10); renderCardModal(); }));
    actions.push(btn('Heal 10', () => { healActive(p,10); renderCardModal(); }));
    actions.push(btn('Move to bench (if space)', () => {
      if (!p.active || p.active.uid !== card.uid) return;
      if (p.bench.length >= 5) { log('Bench full.'); return; }
      p.bench.push(p.active); p.active=null; log(`${p.name} moved ${card.name} to bench.`); renderPlayer(); closeModal();
    }));
    actions.push(btn('Move to discard', () => { discardFromPlay(p, card.uid); closeModal(); }));
    actions.push(btn('Level up: search same-species variant', () => { els.searchName.value = card.name.split(' ')[0]; closeModal(); openPartyDrawer(); log('Search for a same-species variant, then use "Add as variant to active".'); }));
    actions.push(btn('Evolve (meta rule)', async () => {
      const lv = (p.active?.levelUps||[]).length;
      const ok = await showConfirmModal('Meta evolution (rule)', `Rule: once leveled up 3 times and you have 4 of its cards, the next victory you may choose to evolve to 1 card of the new evolved form. No in-game TCG evolution.\n\nThis Pokemon has ${lv}/3 level-ups. Only proceed if the rule conditions are met (Damon's rule).`, 'Open evolution search', 'Cancel');
      if (!ok) return;
      els.searchName.value = card.name.split(' ')[0];
      closeModal(); openPartyDrawer();
      log('Meta evolution: search the evolved form, then use "Evolve active into this card" from the card modal. (Must meet rule conditions.)');
    }));
  } else if (modalCardSource === 'bench') {
    actions.push(btn('Promote to active', () => { moveBenchToActive(p, card.uid); closeModal(); }));
    actions.push(btn('Attach selected hand energy (manual: click energy in hand)', () => { log('To attach energy: click the energy in hand, then "Attach to active Pokemon" (or use card actions). For bench attach, use the quick attach button below.'); }));
    actions.push(btn('Move to discard', () => { discardFromPlay(p, card.uid); closeModal(); }));
  } else if (modalCardSource === 'search') {
    actions.push(btn('Add to hand', async () => { await addSearchedCardToHand(card); closeModal(); }));
    actions.push(btn('Add to deck', async () => { await addSearchedCardToDeck(card); closeModal(); }));
    actions.push(btn('Set as active / bench', async () => { await addSearchedCardAsActive(card); closeModal(); }));
    actions.push(btn('Add as variant to active (level up)', async () => { await addVariantFromSearch(card); closeModal(); }));
    actions.push(btn('Evolve active into this card (meta rule)', async () => { await evolveFromSearch(card); closeModal(); }));
    actions.push(btn('Add to selected location pool', async () => { await addSearchedCardToPool(card); closeModal(); }));
  } else if (modalCardSource === 'pool') {
    actions.push(btn('Make current wild', () => {
      const locId = state.selectedLocationId;
      if (!locId) return;
      const pool = getPool(locId);
      const idx = pool.findIndex(x=>x.uid===card.uid);
      if (idx>=0) { const [c]=pool.splice(idx,1); c.damage=0; state.currentWild={card:c, locId}; log(`Selected ${c.name} as current wild.`); renderPool(); renderWild(); closeModal(); }
    }));
    actions.push(btn('Remove from pool', () => {
      const locId = state.selectedLocationId; if(!locId) return;
      const pool = getPool(locId); const idx = pool.findIndex(x=>x.uid===card.uid);
      if(idx>=0){ pool.splice(idx,1); state.seedCounts[locId]=pool.length; renderPool(); closeModal(); }
    }));
  }

  els.modalActions.innerHTML = '';
  actions.forEach(a => els.modalActions.appendChild(a));
}

function btn(label, onClick) {
  const b = document.createElement('button');
  b.className = 'btn btn-small';
  b.textContent = label;
  b.onclick = onClick;
  return b;
}

let _choiceResolver = null;
function closeChoiceModal(result=null) {
  const bd = document.getElementById('choiceBackdrop');
  if (bd) bd.classList.add('hidden');
  const r = _choiceResolver; _choiceResolver = null;
  if (r) r(result);
}
function showChoiceModal({ eyebrow='Choice', title='Choose', text='', options=[] }) {
  // options: [{label, description, value, primary, danger}]
  const bd = document.getElementById('choiceBackdrop');
  document.getElementById('choiceEyebrow').textContent = eyebrow;
  document.getElementById('choiceTitle').textContent = title;
  document.getElementById('choiceText').innerHTML = text;
  const wrap = document.getElementById('choiceOptions');
  wrap.innerHTML = '';
  options.forEach(opt => {
    const b = document.createElement('button');
    b.className = 'choice-option' + (opt.primary ? ' primary' : '');
    b.innerHTML = '<strong>' + escapeHtml(opt.label) + '</strong>' + (opt.description ? '<span>' + escapeHtml(opt.description) + '</span>' : '');
    b.onclick = () => closeChoiceModal(opt.value);
    wrap.appendChild(b);
  });
  bd.classList.remove('hidden');
  return new Promise(resolve => { _choiceResolver = resolve; });
}
function showConfirmModal(title, text, confirmLabel='Confirm', cancelLabel='Cancel') {
  return showChoiceModal({
    eyebrow:'Confirm', title, text: '<p>' + escapeHtml(text) + '</p>',
    options: [
      { label: confirmLabel, value: true, primary: true },
      { label: cancelLabel, value: false }
    ]
  });
}
function showNoticeModal(title, text, okLabel='OK') {
  return showChoiceModal({ eyebrow:'Notice', title, text: '<p>' + escapeHtml(text) + '</p>', options:[{label:okLabel, value:true, primary:true}] });
}

// ---- Board / location (kept from original, adapted) ----
function hasSeedPool(loc) { return !['pokemon-center','town'].includes(loc.type); }
function defaultSeedCount(loc) {
  if (!hasSeedPool(loc)) return 0;
  if (loc.type === 'elite4') return 0;
  return 6 * state.playerCount;
}

function locationRules(region, loc) {
  const common = [
    `Subregion cap: ${region.capLabel}. Deck threshold for gym leader challenge: ${region.threshold}.`,
    "Wilds are Basic only (Stage 1/2 must be evolved to)."
  ];
  switch (loc.type) {
    case 'tall-grass':
      return [
        `Seed this location with 6 face-down cards per player (${6*state.playerCount} total now) from your collection that fit this subregion (Stage 1, <= ${region.capLabel}, location-appropriate).`,
        "When the tall-grass pool is empty, refresh it to 6 per player.",
        "When a wild Pokemon is defeated and not caught, shuffle it back into the pool.",
        "Combat uses standard Pokemon TCG combat with physical cards.",
        "Catch (instead of an attack): discard 1 Energy from hand, flip a coin. Heads = catch, tails = escape. If the wild is below half HP, flip a failed flip once."
      ];
    case 'pokemon-center':
      return [
        "Return your full discard pile to your deck.",
        "If all your Pokemon were knocked out, you wake up here.",
        "Potions are filled at Town Centers (not here)."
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
        "Town hub / Town Center: use Heroic Action here to refill potions and buy 1 Great Ball (max 1 at a time).",
        "Great Ball: spend it for one additional coin flip if you failed a catch.",
        "Potions are filled at Town Centers (not Pokemon Centers)."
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
      trainer: state.trainerChoices[i] || (['ethan','trainer','dawn','serena'][i] || 'ethan'),
      x: Math.max(6, Math.min(94, start.x + o.x)),
      y: Math.max(6, Math.min(94, start.y + o.y))
    });
  }
  resolveOverlaps();
}

function resolveOverlaps() {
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
  if (els.regionName) els.regionName.textContent = r.name;
  if (els.regionMeta) els.regionMeta.textContent = r.meta;
  if (els.badgePill) els.badgePill.textContent = r.id === 6 ? r.badge : `${r.badge} badge`;
  if (els.statCap) els.statCap.textContent = r.capLabel;
  if (els.statThreshold) els.statThreshold.textContent = r.threshold;
  const badgeHud = document.getElementById('badgeHud');
  if (badgeHud) badgeHud.textContent = r.id === 6 ? 'Elite 4' : `Badge: ${r.badge}`;
  renderArt(r);
  renderLocations(r);
  renderTrainerSetup();
  renderTokens();
  renderPrompt();
  renderLocationSummary();
  updateTokenUI();
  renderGymProgress();
}

function renderArt(r) {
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
    ${getRegionConnections(r).map(([aId,bId]) => { const a=r.locations.find(l=>l.id===aId); const b=r.locations.find(l=>l.id===bId); if(!a||!b) return ''; return `<line x1=\"${a.x*12}\" y1=\"${a.y*9.8}\" x2=\"${b.x*12}\" y2=\"${b.y*9.8}\" stroke=\"rgba(255,255,255,0.38)\" stroke-width=\"3\" stroke-dasharray=\"8 10\"/>`; }).join('')}
    <text x="600" y="960" text-anchor="middle" font-size="22" fill="rgba(255,255,255,0.28)" font-family="Trebuchet MS, sans-serif">${r.name}</text>
  `;
}

function renderLocations(r) {
  els.locationsLayer.innerHTML = '';
  r.locations.forEach((loc) => {
    const node = document.createElement('button');
    node.className = `loc-card ${loc.type}` + (state.selectedLocationId === loc.id ? ' selected' : '');
    node.style.left = loc.x + '%';
    node.style.top = loc.y + '%';
    node.dataset.id = loc.id;
    const poolCount = (state.locationPools[loc.id]||[]).length;
    node.innerHTML = `
      <div class="loc-art">${locArt(loc.type)}</div>
      <div class="loc-overlay">
        <div class="loc-type">${loc.type.replace('-', ' ')}</div>
        <div class="loc-name">${escapeHtml(loc.name)}</div>
        ${hasSeedPool(loc) && loc.type !== 'elite4' ? `<div class="loc-pool-count">pool ${poolCount}</div>` : ''}
      </div>
    `;
    node.addEventListener('click', () => { handleLocationClick(loc.id); });
    els.locationsLayer.appendChild(node);
  });
}

function renderTokens() {
  els.tokensLayer.innerHTML = '';
  state.tokens.forEach(t => {
    const tr = TRAINERS[t.trainer] || TRAINERS.ethan;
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
    ['ethan','trainer','dawn','serena'].forEach(key => {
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
  const pr = PROMPTS[state.promptIndex];
  if (!pr) return;
  if (els.promptTitle) els.promptTitle.textContent = pr.title;
  if (els.promptText) els.promptText.textContent = pr.text;
  if (els.stepCounter) els.stepCounter.textContent = `${state.promptIndex + 1} / ${PROMPTS.length}`;
}
async function doSearch() {
  const name = els.searchName.value.trim();
  const stage = els.searchStage.value;
  const type = els.searchType.value;
  const hpMax = els.searchHpMax.value ? Number(els.searchHpMax.value) : undefined;
  els.searchResults.innerHTML = `<div class="muted small">Searching TCGdex...</div>`;
  try {
    const results = await searchCardsApi({name, stage, type, hpMax});
    if (!results || results.length === 0) {
      els.searchResults.innerHTML = `<div class="muted small">No cards found. Try broader filters.</div>`;
      return;
    }
    els.searchResults.innerHTML = results.map(c => {
      const img = c.image ? `${c.image}/low.webp` : '';
      return `
        <button class="hand-card search-card" data-search-id="${escapeHtml(c.id)}" title="${escapeHtml(c.name)}">
          <div class="hand-card-art">${img ? `<img src="${escapeHtml(img)}" alt="${escapeHtml(c.name)}" loading="lazy" />` : `<div class="energy-card"><div class="energy-card-inner"><div class="energy-name">${escapeHtml(c.name)}</div></div></div>`}</div>
          <div class="hand-card-name">${escapeHtml(c.name)}</div>
          <div class="hand-card-meta">${escapeHtml(c.id)}</div>
        </button>
      `;
    }).join('');
    els.searchResults.querySelectorAll('[data-search-id]').forEach(el => {
      el.addEventListener('click', async () => {
        const id = el.dataset.searchId;
        try {
          const full = await getCardDetail(id);
          openCardModal(makeCardInstance(full), 'search');
        } catch (e) { log(`Failed to load card: ${e.message}`); }
      });
    });
  } catch (e) {
    console.error(e);
    els.searchResults.innerHTML = `<div class="muted small">Search failed: ${escapeHtml(e.message)}. (If opened as a local file, some browsers block API calls; try a local server.)</div>`;
  }
}

function resetHub() {
  const r = currentRegion();
  state.selectedLocationId = null;
  state.promptIndex = 0;
  state.seedCounts = {};
  // keep pools per location? reset for this hub
  state.locationPools = {};
  state.currentWild = null;
  state.encounterContext = null;
  r.locations.forEach(loc => { state.seedCounts[loc.id] = defaultSeedCount(loc); state.locationPools[loc.id] = []; });
  placeTokens();
  render();
  renderPool();
  renderWild();
  closeModal();
}

function newDigitalGame() {
  state.players = [];
  for (let i=0;i<state.playerCount;i++) state.players.push(createPlayer(i));
  state.activePlayer = 0;
  state.log = [];
  state.currentWild = null;
  state.locationPools = {};
  state.gymProgress = {};
  state.encounterContext = null;
  state.history = [];
  ensurePlayers();
  resetHub();
  renderPlayer();
  log('New digital game started. Pick a starter and begin your journey.');
  autoSave();
}

function init() {
  REGIONS.forEach((r, i) => {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = `${r.id}. ${r.name}`;
    els.regionSelect.appendChild(opt);
  });
  els.regionSelect.addEventListener('change', e => { state.regionIndex = +e.target.value; resetHub(); });
  els.playerCount.addEventListener('change', e => { state.playerCount = +e.target.value; ensurePlayers(); resetHub(); renderPlayer(); });
  els.resetBtn.addEventListener('click', resetHub);
  els.newGameBtn.addEventListener('click', async () => { if (await showConfirmModal('Start a new digital game?', 'This resets player cards/state.', 'New game', 'Cancel')) newDigitalGame(); });
  if (els.prevPrompt) els.prevPrompt.addEventListener('click', () => { state.promptIndex = (state.promptIndex - 1 + PROMPTS.length) % PROMPTS.length; renderPrompt(); });
  if (els.nextPrompt) els.nextPrompt.addEventListener('click', () => { state.promptIndex = (state.promptIndex + 1) % PROMPTS.length; renderPrompt(); });
  els.modalClose.addEventListener('click', closeModal);
  els.modalBackdrop.addEventListener('click', (e) => { if (e.target === els.modalBackdrop) closeModal(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeModal(); closeChoiceModal(null); } });
  const choiceClose = document.getElementById('choiceClose');
  const choiceBackdrop = document.getElementById('choiceBackdrop');
  if (choiceClose) choiceClose.addEventListener('click', () => closeChoiceModal(null));
  if (choiceBackdrop) choiceBackdrop.addEventListener('click', (e) => { if (e.target === choiceBackdrop) closeChoiceModal(null); });
  const saveBtn = document.getElementById('saveGameBtn');
  const undoBtn = document.getElementById('undoBtn');
  const clearSaveBtn = document.getElementById('clearSaveBtn');
  if (saveBtn) saveBtn.addEventListener('click', () => saveGame('manual'));
  if (undoBtn) undoBtn.addEventListener('click', undoLast);
  if (clearSaveBtn) clearSaveBtn.addEventListener('click', async () => { if(await showConfirmModal('Clear saved game?','This removes the local autosave from this browser.','Clear save','Cancel')) clearSave(); });

  els.activePlayerSelect.addEventListener('change', e => { state.activePlayer = +e.target.value; renderPlayer(); });
  els.drawBtn.addEventListener('click', () => { const p=activePlayer(); const need=Math.max(0,5-p.hand.length); if(need===0){ log(`${p.name} already has 5+ cards in hand.`); return; } const d=drawCards(p,need); log(`${p.name} drew to 5 (${d.length} card(s)).`); });
  els.addActionTokenBtn.addEventListener('click', () => { const p=activePlayer(); p.actionTokens++; log(`${p.name} gained +1 action token (manual).`); renderPlayer(); });
  if (els.spendActionTokenBtn) els.spendActionTokenBtn.addEventListener('click', () => spendActionToken(activePlayer()));
  const spendMoveBtn = document.getElementById('spendMoveBtn');
  const spendAttackBtn = document.getElementById('spendAttackBtn');
  const spendHeroicBtn = document.getElementById('spendHeroicBtn');
  const spendWildBtn = document.getElementById('spendWildBtn');
  if (spendMoveBtn) spendMoveBtn.addEventListener('click', () => {
    const p=activePlayer(); if(!p||p.actionTokens<=0){ log('No action tokens. Discard a card for tokens first.'); return; }
    state.pendingAction = 'move'; updateTokenUI(); log(`${p.name} prepared Move (tap an adjacent location). Token will be spent on move.`);
  });
  if (spendAttackBtn) spendAttackBtn.addEventListener('click', () => {
    const p=activePlayer(); if(!p||p.actionTokens<=0){ log('No action tokens.'); return; }
    // if already at selected location, attack immediately
    const here = nearestLocationIdForPlayer(state.activePlayer);
    if (state.selectedLocationId && here === state.selectedLocationId) {
      p.actionTokens -= 1; state.pendingAction=null; renderPlayer();
      log(`${p.name} used Attack action.`);
      startEncounterAtLocation(state.selectedLocationId);
      return;
    }
    state.pendingAction = 'attack'; updateTokenUI(); log(`Attack: tap a location to encounter (token spent on encounter).`);
  });
  if (spendHeroicBtn) spendHeroicBtn.addEventListener('click', () => {
    const p=activePlayer(); if(!p||p.actionTokens<=0){ log('No action tokens.'); return; }
    state.pendingAction = 'heroic'; updateTokenUI(); log(`${p.name} prepared Heroic Action (tap location to interact). Token will be spent.`);
  });
  if (spendWildBtn) spendWildBtn.addEventListener('click', () => {
    const p=activePlayer(); if(!p||p.actionTokens<=0){ log('No action tokens.'); return; }
    state.pendingAction = 'wild'; updateTokenUI(); log(`${p.name} prepared Wild action (acts as Move/Attack/Heroic). Tap a location.`);
  });
  const locationActionBtn = document.getElementById('locationActionBtn');
  if (locationActionBtn) locationActionBtn.addEventListener('click', async () => {
    if (!state.selectedLocationId) { log('Select a location first.'); return; }
    const loc = getLocation(state.selectedLocationId);
    const p=activePlayer();
    if (loc && loc.type === 'pokemon-center') {
      // Heroic/interact at center: free convenience action (also available as Heroic). No token required to match "interact".
      pokemonCenter(p);
      showToast('Pokemon Center');
      autoSave();
      return;
    }
    if (loc && loc.type === 'town') {
      if(!p||p.actionTokens<=0){ log('No action tokens. Discard a card for tokens, then use Heroic at Town Center.'); showToast('Need an action token'); return; }
      pushHistory('town center');
      p.actionTokens -= 1; state.pendingAction=null; renderPlayer();
      visitTownCenter(p, loc);
      return;
    }
    if(!p||p.actionTokens<=0){ log('No action tokens. Discard a card for tokens, then Attack.'); showToast('Need an action token'); return; }
    pushHistory('investigate');
    p.actionTokens -= 1; state.pendingAction=null; renderPlayer();
    log(`${p.name} spent 1 action token to investigate ${getLocation(state.selectedLocationId)?.name || 'location'}.`);
    startEncounterAtLocation(state.selectedLocationId);
    autoSave();
  });
  const runBtn = document.getElementById('runBtn');
  if (runBtn) runBtn.addEventListener('click', () => { 
    pushHistory('run');
    if(state.currentWild){ wildEscapes(); } 
    endBattleReturnSurvivors(activePlayer());
    state.encounterContext = null;
    const bo=document.getElementById('battle-overlay'); if(bo) bo.classList.add('hidden');
    showScreen('map-screen'); 
    autoSave();
  });
  els.pokemonCenterBtn.addEventListener('click', () => { pushHistory('pokemon center'); pokemonCenter(activePlayer()); autoSave(); });
  const healBattleBtn = document.getElementById('healBattleBtn');
  if (healBattleBtn) healBattleBtn.addEventListener('click', () => { pushHistory('heal'); healBetweenBattles(activePlayer()); autoSave(); });
  const usePotionBtn = document.getElementById('usePotionBtn');
  if (usePotionBtn) usePotionBtn.addEventListener('click', () => { pushHistory('potion'); usePotion(activePlayer()); autoSave(); });
  const seedMode = document.getElementById('seedMode');
  if (seedMode) seedMode.addEventListener('change', (e)=>{ state.seedMode = e.target.value; log(`Seed mode: ${state.seedMode}`); });
  els.shuffleBtn.addEventListener('click', () => { shuffleDeck(activePlayer()); log(`${activePlayer().name} shuffled deck.`); });

  document.querySelectorAll('.mode-tab[data-screen]').forEach(btn => {
    btn.addEventListener('click', () => showScreen(btn.dataset.screen));
  });

  els.searchBtn.addEventListener('click', doSearch);
  els.searchName.addEventListener('keydown', (e)=>{ if(e.key==='Enter') doSearch(); });

    const quickStarterBtn = document.getElementById('quickStarterBtn');
  if (quickStarterBtn) quickStarterBtn.addEventListener('click', async () => {
    const p = activePlayer();
    if (p.active || p.hand.length || p.deck.length) { if(!await showConfirmModal('Add quick starter?','Player already has cards. Quick starter will add to current state.','Continue','Cancel')) return; }
    const name = await showChoiceModal({
      eyebrow:'Starter',
      title:'Choose a starter Pokemon',
      text:'<p>Pick a starter (Basic). You will get this Pokemon + 6 matching Energy + draw to 5.</p>',
      options:[
        {label:'Bulbasaur', value:'Bulbasaur', primary:true},
        {label:'Charmander', value:'Charmander'},
        {label:'Squirtle', value:'Squirtle'},
        {label:'Pikachu', value:'Pikachu'},
        {label:'Cancel', value:null}
      ]
    });
    if (!name) return;
    try {
      els.seedStatus.textContent = 'Setting up starter...';
      const results = await searchCardsApi({name: name.trim(), stage: 'Basic'});
      if (!results || !results.length) { log('No starter Pokemon found for "'+name+'".'); els.seedStatus.textContent='Starter not found.'; return; }
      const full = await getCardDetail(results[0].id);
      const card = makeCardInstance(full);
      if (!p.active && !playerHasPokemon(p, card)) { p.active = card; log(`${p.name} chose ${card.name} as starter.`); }
      else { p.hand.push(card); log(`Added ${card.name} to hand.`); }
      const type = (card.types && card.types[0]) || 'Colorless';
      let img = null; try { img = await findEnergyCardImage(type); } catch {}
      for (let i=0;i<6;i++){ const e=makeEnergyCard(type); if(img) e.image=img; p.deck.push(e); }
      p.deck = shuffle(p.deck);
      drawCards(p,5);
      log(`${p.name} starter ready: ${card.name} + 6 ${type} Energy + drew to 5.`);
      els.seedStatus.textContent = 'Starter ready.';
      renderPlayer(); autoSave();
    } catch(e) { log('Starter setup failed: '+e.message); els.seedStatus.textContent='Starter failed.'; }
  });

  els.addEnergyBtn.addEventListener('click', async () => {
    const p = activePlayer();
    const type = els.starterType.value;
    // try to find real energy card image
    let img = null;
    try { img = await findEnergyCardImage(type); } catch {}
    for (let i=0;i<6;i++) {
      const e = makeEnergyCard(type);
      if (img) e.image = img;
      p.deck.push(e);
    }
    p.deck = shuffle(p.deck);
    log(`${p.name} added 6 ${type} Energy to deck (shuffled).`);
    renderPlayer();
  });
  els.draw5Btn.addEventListener('click', () => { const p=activePlayer(); const d=drawCards(p,5); log(`${p.name} drew ${d.length} card(s) for setup.`); });

  els.seedWildBtn.addEventListener('click', () => {
    if (!state.selectedLocationId) { log('Select a location first.'); return; }
    seedLocationPool(state.selectedLocationId);
  });

  els.revealWildBtn.addEventListener('click', () => { if(!state.selectedLocationId){log('Select a location.'); return;} revealWild(state.selectedLocationId); });
  els.shufflePoolBtn.addEventListener('click', () => { if(!state.selectedLocationId){log('Select a location.'); return;} shufflePool(state.selectedLocationId); });
  els.wildDamageBtn.addEventListener('click', () => wildDamage(10));
  els.wildDamage50Btn.addEventListener('click', () => wildDamage(50));
  els.wildHealBtn.addEventListener('click', () => wildHeal(10));
  const waa = document.getElementById('wildAutoAttackBtn'); if (waa) waa.addEventListener('click', wildAutoAttack);
  els.catchBtn.addEventListener('click', catchAttempt);
  els.wildDefeatBtn.addEventListener('click', wildDefeatedByActive);
  els.wildEscapeBtn.addEventListener('click', wildEscapes);
  const endBattleBtn = document.getElementById('endBattleBtn');
  if (endBattleBtn) endBattleBtn.addEventListener('click', ()=> { pushHistory('end battle'); endBattleReturnSurvivors(activePlayer()); state.encounterContext = null; const bo=document.getElementById('battle-overlay'); if(bo) bo.classList.add('hidden'); renderGymProgress(); autoSave(); });
  const retreatBtn = document.getElementById('retreatBtn');
  if (retreatBtn) retreatBtn.addEventListener('click', retreatActive);
  const endTurnBtn = document.getElementById('endTurnBtn');
  if (endTurnBtn) endTurnBtn.addEventListener('click', endTurn);

  // seed players
  ensurePlayers();
  for (let i=0;i<state.playerCount;i++) state.players[i] = createPlayer(i);
  resetHub();
  renderPlayer();
  renderGymProgress();
  renderSaveStatus();
  log('Ready. Start a new journey or continue a saved one.');
}



function renderGymProgress() {
  const el = document.getElementById('gymProgressPanel');
  const label = document.getElementById('progressRegionLabel');
  if (!el) return;
  const r = currentRegion();
  const p = activePlayer();
  const gp = gymProgress(r.id);
  if (label) label.textContent = r.name;
  const threshold = deckThresholdForRegion(r);
  const count = p ? playerDeckCardCountForThreshold(p) : 0;
  const thresholdMet = count >= threshold;
  const leaderReady = canChallengeGymLeader(r, p);

  if (r.id === 6) {
    // Elite 4
    const names = ['Lorelei','Bruno','Agatha','Lance','Champion Blue'];
    const idx = gp.eliteIndex || 0;
    el.innerHTML = `
      <div class="progress-row"><span><strong>Elite 4 run</strong><div class="progress-note">Fight in order. No Pokemon Center healing between fights. Potions allowed; no revives. KO restarts run.</div></span><span class="progress-badge ${idx>=5?'done':''}">${idx>=5?'Champion!':(idx+1)+'/5'}</span></div>
      ${names.map((n,i)=>`<div class="progress-row"><span>${i+1}. ${escapeHtml(n)}</span><span class="progress-badge ${i<idx?'done':(i===idx?'':'locked')}">${i<idx?'Defeated':(i===idx?'Next':'Locked')}</span></div>`).join('')}
      <div class="progress-actions">
        <button class="btn btn-small btn-primary" id="startEliteBtn">${idx>=5?'Run complete':'Start/Next Elite fight ('+(names[idx]||'Done')+')'}</button>
        <button class="btn btn-small" id="resetEliteBtn">Reset Elite run</button>
      </div>
      <div class="progress-note">Note: KO during Elite 4 = restart run (common-sense fill; confirm with Damon).</div>
    `;
    const startBtn = document.getElementById('startEliteBtn');
    if (startBtn) startBtn.onclick = () => startEliteEncounter();
    const resetBtn = document.getElementById('resetEliteBtn');
    if (resetBtn) resetBtn.onclick = async () => { if(await showConfirmModal('Reset Elite 4 run?','This resets Elite 4 progress for this region.','Reset','Cancel')) { pushHistory('reset elite'); gp.eliteIndex=0; gp.leaderDefeated=false; gp.badgeEarned=false; renderGymProgress(); autoSave(); } };
    return;
  }

  el.innerHTML = `
    <div class="progress-row"><span><strong>Dungeon trainers</strong><div class="progress-note">Clear 3 trainers. On defeat flip coin: heads = trainer defeated, tails = summons second wild.</div></span><span class="progress-badge ${gp.dungeonTrainersDefeated>=3?'done':''}">${gp.dungeonTrainersDefeated}/3</span></div>
    <div class="progress-row"><span><strong>Gym trainers</strong><div class="progress-note">Defeat 3 gym trainers before leader. No wild-summon coin rule in traditional sense.</div></span><span class="progress-badge ${gp.gymTrainersDefeated>=3?'done':''}">${gp.gymTrainersDefeated}/3</span></div>
    <div class="progress-row"><span><strong>Deck threshold</strong><div class="progress-note">Pokemon cards owned (including variants). Threshold is a deck-building gate.</div></span><span class="progress-badge ${thresholdMet?'done':''}">${count}/${threshold}</span></div>
    <div class="progress-row"><span><strong>Gym leader (${escapeHtml(r.badge)})</strong><div class="progress-note">Needs dungeon 3/3, gym 3/3, and threshold met. Leader has several Pokemon (not 1).</div></span><span class="progress-badge ${gp.badgeEarned?'done':(leaderReady?'':'locked')}">${gp.badgeEarned?'Badge earned':(leaderReady?'Ready':'Locked')}</span></div>
    <div class="progress-actions">
      <button class="btn btn-small" id="startDungeonTrainerBtn">Dungeon trainer</button>
      <button class="btn btn-small" id="startGymTrainerBtn">Gym trainer</button>
      <button class="btn btn-small btn-primary" id="challengeLeaderBtn">Challenge leader</button>
    </div>
    <div class="progress-note">${gp.badgeEarned ? 'Badge earned for this subregion. You can advance.' : 'Follow the documented gates. No mechanics invented.'}</div>
  `;

  const dungeonBtn = document.getElementById('startDungeonTrainerBtn');
  if (dungeonBtn) dungeonBtn.onclick = () => startDungeonTrainerEncounter();
  const gymBtn = document.getElementById('startGymTrainerBtn');
  if (gymBtn) gymBtn.onclick = () => startGymTrainerEncounter();
  const leaderBtn = document.getElementById('challengeLeaderBtn');
  if (leaderBtn) leaderBtn.onclick = () => startGymLeaderEncounter();
}

async function ensureLocationPool(locId) {
  const pool = getPool(locId);
  if (pool.length > 0) return pool;
  await seedLocationPool(locId);
  return getPool(locId);
}

function getDungeonLocationForRegion(region) {
  return region.locations.find(l=>l.type==='dungeon') || region.locations.find(l=>hasSeedPool(l)) || null;
}
function getGymLocationForRegion(region) {
  return region.locations.find(l=>l.type==='gym') || null;
}

async function startDungeonTrainerEncounter() {
  const r = currentRegion(); const p = activePlayer(); const gp = gymProgress(r.id);
  if (gp.dungeonTrainersDefeated >= 3) { showToast('Dungeon trainers already cleared.'); return; }
  const loc = getDungeonLocationForRegion(r);
  if (!loc) { showNoticeModal('No dungeon', 'No dungeon location found for this region.'); return; }
  if (p.actionTokens <= 0) { showNoticeModal('Need action token', 'Spend/earn action tokens first (discard a card for tokens).'); return; }
  pushHistory('dungeon trainer');
  p.actionTokens -= 1;
  state.encounterContext = { kind:'dungeon-trainer', regionId:r.id, trainerIndex: gp.dungeonTrainersDefeated + 1, pokemonIndex: 1, awaitingCoinFlip:false };
  await ensureLocationPool(loc.id);
  if (getPool(loc.id).length === 0) { showNoticeModal('No cards', 'Could not seed dungeon encounter pool (TCGdex). Try again or seed manually.'); p.actionTokens += 1; state.encounterContext=null; renderPlayer(); return; }
  revealWild(loc.id);
  log(`Dungeon trainer ${gp.dungeonTrainersDefeated+1}/3: first Pokemon revealed. Defeat it, then flip coin (heads defeated, tails summons second wild).`);
  showToast('Dungeon trainer battle!');
  renderPlayer(); renderGymProgress(); autoSave();
}

async function startGymTrainerEncounter() {
  const r = currentRegion(); const p = activePlayer(); const gp = gymProgress(r.id);
  if (gp.gymTrainersDefeated >= 3) { showToast('Gym trainers already cleared.'); return; }
  const loc = getGymLocationForRegion(r);
  if (!loc) { showNoticeModal('No gym', 'No gym location found for this region.'); return; }
  if (p.actionTokens <= 0) { showNoticeModal('Need action token', 'Spend/earn action tokens first (discard a card for tokens).'); return; }
  pushHistory('gym trainer');
  p.actionTokens -= 1;
  state.encounterContext = { kind:'gym-trainer', regionId:r.id, trainerIndex: gp.gymTrainersDefeated + 1, pokemonIndex: 1, awaitingCoinFlip:false };
  await ensureLocationPool(loc.id);
  if (getPool(loc.id).length === 0) { showNoticeModal('No cards', 'Could not seed gym encounter pool. Try again.'); p.actionTokens += 1; state.encounterContext=null; renderPlayer(); return; }
  revealWild(loc.id);
  log(`Gym trainer ${gp.gymTrainersDefeated+1}/3 engaged (no wild-summon coin rule in traditional sense).`);
  showToast('Gym trainer battle!');
  renderPlayer(); renderGymProgress(); autoSave();
}

async function startGymLeaderEncounter() {
  const r = currentRegion(); const p = activePlayer(); const gp = gymProgress(r.id);
  if (gp.badgeEarned) { showToast('Badge already earned.'); return; }
  if (!canChallengeGymLeader(r,p)) {
    const threshold = deckThresholdForRegion(r);
    const count = playerDeckCardCountForThreshold(p);
    showNoticeModal('Leader locked', `Gym leader challenge gating (per rules):\n- Dungeon trainers: ${gp.dungeonTrainersDefeated}/3\n- Gym trainers: ${gp.gymTrainersDefeated}/3\n- Deck/Pokemon-card threshold: ${count}/${threshold}\n\nAll three must be met.`);
    return;
  }
  if (p.actionTokens <= 0) { showNoticeModal('Need action token', 'Spend/earn action tokens first (discard a card for tokens).'); return; }
  pushHistory('gym leader');
  p.actionTokens -= 1;
  const loc = getGymLocationForRegion(r);
  state.encounterContext = { kind:'gym-leader', regionId:r.id, trainerIndex: 1, pokemonIndex: 1, awaitingCoinFlip:false };
  if (loc) await ensureLocationPool(loc.id);
  const poolLoc = loc || getDungeonLocationForRegion(r);
  if (!poolLoc || getPool(poolLoc.id).length === 0) { showNoticeModal('No cards', 'Could not seed leader encounter pool. Seed the gym location manually.'); p.actionTokens += 1; state.encounterContext=null; renderPlayer(); return; }
  revealWild(poolLoc.id);
  log(`Gym Leader ${r.badge} challenged! Leader has several Pokemon to defeat (not 1). Defeat each one; use "Next leader Pokemon" after victories.`);
  showToast('Gym Leader battle!');
  renderPlayer(); renderGymProgress(); autoSave();
}

async function startEliteEncounter() {
  const r = currentRegion(); const p = activePlayer(); const gp = gymProgress(r.id);
  if (r.id !== 6) { showNoticeModal('Elite 4', 'Elite 4 is in Subregion 6 (Indigo Plateau).'); return; }
  const names = ['Lorelei','Bruno','Agatha','Lance','Champion Blue'];
  if (gp.eliteIndex >= 5) { showNoticeModal('Champion', 'You already beat the Elite 4 in this run.'); return; }
  if (p.actionTokens <= 0) { showNoticeModal('Need action token', 'Spend/earn action tokens first.'); return; }
  pushHistory('elite encounter');
  p.actionTokens -= 1;
  const idx = gp.eliteIndex;
  const loc = r.locations[Math.min(idx, r.locations.length-1)] || r.locations[0];
  state.encounterContext = { kind:'elite', regionId:r.id, trainerIndex: idx+1, pokemonIndex: 1, awaitingCoinFlip:false, eliteName:names[idx] };
  await ensureLocationPool(loc.id);
  if (getPool(loc.id).length === 0) { showNoticeModal('No cards', 'Could not seed Elite encounter pool. Seed manually.'); p.actionTokens+=1; state.encounterContext=null; renderPlayer(); return; }
  revealWild(loc.id);
  log(`Elite 4: ${names[idx]} (fight ${idx+1}/5). No Pokemon Center healing between fights.`);
  showToast(names[idx] + '!');
  renderPlayer(); renderGymProgress(); autoSave();
}

async function handleWildDefeatedFlow() {
  // Called after wild is defeated (before/around end of battle). Handles scripted encounter rules.
  const ctx = state.encounterContext;
  const r = currentRegion();
  const p = activePlayer();
  const gp = gymProgress(r.id);
  if (!ctx) return { handled:false };

  if (ctx.kind === 'dungeon-trainer') {
    if (ctx.pokemonIndex === 1 && !ctx.awaitingCoinFlip) {
      ctx.awaitingCoinFlip = true;
      const choice = await showChoiceModal({
        eyebrow:'Dungeon trainer rule',
        title:'Flip coin for trainer',
        text:"<p>The trainer's first Pokemon was defeated. Per rules: flip a coin â€” <strong>heads = trainer defeated</strong>, <strong>tails = trainer summons a second wild Pokemon</strong>.</p>",
        options:[
          { label:'Flip coin', description:'Resolve the documented coin flip.', value:'flip', primary:true }
        ]
      });
      if (choice === 'flip') {
        const result = Math.random() < 0.5 ? 'heads' : 'tails';
        log(`Coin flip: ${result.toUpperCase()}.`);
        if (result === 'heads') {
          gp.dungeonTrainersDefeated = Math.min(3, gp.dungeonTrainersDefeated + 1);
          state.encounterContext = null;
          await showNoticeModal('Trainer defeated', `Heads! Dungeon trainer defeated (${gp.dungeonTrainersDefeated}/3).`);
          renderGymProgress(); autoSave(); return { handled:true, trainerDefeated:true };
        } else {
          // summon second wild
          ctx.pokemonIndex = 2; ctx.awaitingCoinFlip = false;
          const loc = getDungeonLocationForRegion(r);
          if (loc) { await ensureLocationPool(loc.id); if (getPool(loc.id).length>0) revealWild(loc.id); }
          await showNoticeModal('Second wild summoned', 'Tails! Trainer summons a second wild Pokemon. Defeat it to defeat the trainer.');
          renderGymProgress(); autoSave(); return { handled:true, summonedSecond:true };
        }
      }
    } else if (ctx.pokemonIndex === 2) {
      gp.dungeonTrainersDefeated = Math.min(3, gp.dungeonTrainersDefeated + 1);
      state.encounterContext = null;
      await showNoticeModal('Trainer defeated', `Second Pokemon defeated. Dungeon trainer defeated (${gp.dungeonTrainersDefeated}/3).`);
      renderGymProgress(); autoSave(); return { handled:true, trainerDefeated:true };
    }
  }

  if (ctx.kind === 'gym-trainer') {
    gp.gymTrainersDefeated = Math.min(3, gp.gymTrainersDefeated + 1);
    state.encounterContext = null;
    await showNoticeModal('Gym trainer defeated', `Gym trainer defeated (${gp.gymTrainersDefeated}/3).`);
    renderGymProgress(); autoSave(); return { handled:true, trainerDefeated:true };
  }

  if (ctx.kind === 'gym-leader') {
    // Leader has several Pokemon to defeat (not 1). We ask if there is another leader Pokemon.
    const next = await showChoiceModal({
      eyebrow:'Gym leader',
      title:'Leader Pokemon defeated',
      text:'<p>This leader Pokemon was defeated. Rules: gym leader has <strong>several Pokemon</strong> to defeat (not 1).</p>',
      options:[
        { label:'Next leader Pokemon', description:'Reveal another leader Pokemon (continues leader battle).', value:'next', primary:true },
        { label:'Leader fully defeated (award badge)', description:'Use when all leader Pokemon are defeated.', value:'done' }
      ]
    });
    if (next === 'next') {
      ctx.pokemonIndex = (ctx.pokemonIndex||1) + 1;
      const loc = getGymLocationForRegion(r) || getDungeonLocationForRegion(r);
      if (loc) { await ensureLocationPool(loc.id); if (getPool(loc.id).length>0) revealWild(loc.id); }
      log(`Gym leader sends out next Pokemon (#${ctx.pokemonIndex}).`);
      renderGymProgress(); autoSave(); return { handled:true, continued:true };
    } else {
      gp.leaderDefeated = true; gp.badgeEarned = true; state.encounterContext = null;
      await showNoticeModal('Badge earned!', `You defeated ${r.badge} and earned the badge for this subregion. You can advance.`);
      log(`Badge earned: ${r.badge} (${r.name}).`);
      renderGymProgress(); autoSave(); return { handled:true, badge:true };
    }
  }

  if (ctx.kind === 'elite') {
    gp.eliteIndex = Math.min(5, (gp.eliteIndex||0) + 1);
    const names = ['Lorelei','Bruno','Agatha','Lance','Champion Blue'];
    const done = gp.eliteIndex >= 5;
    state.encounterContext = null;
    if (done) { gp.badgeEarned = true; gp.leaderDefeated = true; await showNoticeModal('Champion!', 'You beat the Elite 4 and became Pokemon Champion! (Per rules.)'); }
    else { await showNoticeModal('Elite win', `${names[gp.eliteIndex-1]} defeated. Next: ${names[gp.eliteIndex]}. No Pokemon Center healing between fights (potions allowed, no revives).`); }
    renderGymProgress(); autoSave(); return { handled:true, elite:true };
  }

  return { handled:false };
}
const SAVE_KEY = 'kantoJourneySaveV1';

function snapshotState() {
  // Plain JSON snapshot (state is data-only).
  return JSON.parse(JSON.stringify(state));
}
function pushHistory(label='') {
  try {
    state.history = state.history || [];
    state.history.push({ label, at: Date.now(), state: snapshotState() });
    if (state.history.length > 30) state.history.shift();
  } catch (e) { /* ignore */ }
}
function undoLast() {
  const h = state.history || [];
  if (h.length === 0) { showToast('Nothing to undo'); return; }
  const prev = h.pop();
  const keepHistory = h;
  const restored = prev.state;
  // preserve runtime-only fields
  Object.keys(state).forEach(k => delete state[k]);
  Object.assign(state, restored);
  state.history = keepHistory;
  render(); renderPlayer(); renderLog(); renderGymProgress();
  saveGame('auto');
  showToast('Undid: ' + (prev.label || 'last action'));
}
function saveGame(mode='manual') {
  try {
    const data = snapshotState();
    data.history = []; // don't persist history stack
    localStorage.setItem(SAVE_KEY, JSON.stringify({ v:1, savedAt: Date.now(), state: data }));
    if (mode === 'manual') showToast('Game saved');
    renderSaveStatus();
  } catch (e) { console.warn('save failed', e); if(mode==='manual') showToast('Save failed'); }
}
function normalizeLoadedState() {
  state.history = Array.isArray(state.history) ? state.history : [];
  state.gymProgress = state.gymProgress && typeof state.gymProgress === 'object' ? state.gymProgress : {};
  state.locationPools = state.locationPools && typeof state.locationPools === 'object' ? state.locationPools : {};
  state.seedCounts = state.seedCounts && typeof state.seedCounts === 'object' ? state.seedCounts : {};
  state.tokens = Array.isArray(state.tokens) ? state.tokens : [];
  state.trainerChoices = Array.isArray(state.trainerChoices) ? state.trainerChoices : ['ethan','trainer','dawn','serena'];
  state.log = Array.isArray(state.log) ? state.log : [];
  if (state.cardView !== 'details' && state.cardView !== 'art') state.cardView = 'art';
  if (typeof state.regionIndex !== 'number') state.regionIndex = 0;
  if (typeof state.playerCount !== 'number') state.playerCount = 1;
  if (typeof state.activePlayer !== 'number') state.activePlayer = 0;
  ensurePlayers();
  (state.players || []).forEach(p => {
    p.deck = Array.isArray(p.deck) ? p.deck : [];
    p.hand = Array.isArray(p.hand) ? p.hand : [];
    p.discard = Array.isArray(p.discard) ? p.discard : [];
    p.bench = Array.isArray(p.bench) ? p.bench : [];
    p.koIds = Array.isArray(p.koIds) ? p.koIds : [];
    if (typeof p.actionTokens !== 'number') p.actionTokens = 0;
    if (typeof p.turnNumber !== 'number') p.turnNumber = 1;
    if (typeof p.energyAttachedThisTurn !== 'boolean') p.energyAttachedThisTurn = false;
    if (typeof p.potions !== 'number') p.potions = 1;
    if (typeof p.greatBalls !== 'number') p.greatBalls = 0;
    if (p.active) { p.active.attachedEnergy = Array.isArray(p.active.attachedEnergy) ? p.active.attachedEnergy : []; p.active.levelUps = Array.isArray(p.active.levelUps) ? p.active.levelUps : []; if(typeof p.active.damage!=='number') p.active.damage=0; if(typeof p.active.neutralEnergyAttachedThisTurn!=='boolean') p.active.neutralEnergyAttachedThisTurn=false; }
    p.bench.forEach(c=>{ c.attachedEnergy = Array.isArray(c.attachedEnergy)?c.attachedEnergy:[]; c.levelUps = Array.isArray(c.levelUps)?c.levelUps:[]; if(typeof c.damage!=='number') c.damage=0; if(typeof c.neutralEnergyAttachedThisTurn!=='boolean') c.neutralEnergyAttachedThisTurn=false; });
  });
}

function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.state) return false;
    const loaded = parsed.state;
    Object.keys(state).forEach(k => delete state[k]);
    Object.assign(state, {
      regionIndex:0, playerCount:1, selectedLocationId:null, promptIndex:0, tokens:[], trainerChoices:['ethan','trainer','dawn','serena'],
      seedCounts:{}, locationPools:{}, activePlayer:0, players:[], currentWild:null, log:[], seedMode:'lore', pendingAction:null,
      dragging:null, dragOffset:{x:0,y:0}, gymProgress:{}, encounterContext:null, history:[], cardView:'art'
    }, loaded);
    normalizeLoadedState();
    render(); renderPlayer(); renderLog(); renderGymProgress();
    renderSaveStatus(parsed.savedAt);
    return true;
  } catch (e) { console.warn('load failed', e); return false; }
}
function clearSave() {
  localStorage.removeItem(SAVE_KEY);
  renderSaveStatus();
  showToast('Save cleared');
}
function renderSaveStatus(savedAt) {
  const el = document.getElementById('saveStatus');
  if (!el) return;
  let t = savedAt;
  if (!t) { try { const raw=localStorage.getItem(SAVE_KEY); if(raw) t=JSON.parse(raw).savedAt; } catch{} }
  el.textContent = t ? ('Saved ' + new Date(t).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})) : 'Not saved';
}
function autoSave() { saveGame('auto'); }

function updateTokenUI() {
  const p = activePlayer();
  const el = document.getElementById('tokenBankCount');
  if (el) el.textContent = String(p ? p.actionTokens : 0);
  const hint = document.getElementById('turnHint');
  if (hint) {
    if (state.pendingAction === 'move') hint.textContent = 'Move mode: tap an adjacent location to move (costs 1 action token).';
    else if (state.pendingAction === 'attack') hint.textContent = 'Attack mode: tap your current location to start an encounter (costs 1 action token).';
    else if (state.pendingAction === 'heroic') hint.textContent = 'Heroic mode: tap a location to interact (Pokemon Center/catch/objective). Costs 1 action token when used.';
    else hint.textContent = 'Outside combat: discard cards for action tokens (Energy = 1, Pokemon = retreat cost). Spend: Move, Attack, Heroic, Wild. In combat: play Energy/attacks like standard TCG (1 Energy attach/turn).';
  }
  const boardHint = document.getElementById('boardHint');
  if (boardHint) {
    const layoutNote = ' <span class="layout-note">(Current per-hub layout: ring connections.)</span>';
    boardHint.innerHTML = state.pendingAction === 'move'
      ? '<strong>Move mode:</strong> tap an adjacent location to travel.' + layoutNote
      : 'Tap a location to inspect. Press <strong>Move</strong> then tap an adjacent location.' + layoutNote;
  }
}

function renderNavStatus() {
  const el = document.getElementById('navStatus');
  if (!el) return;
  const p = activePlayer();
  const loc = state.selectedLocationId ? getLocation(state.selectedLocationId) : null;
  el.innerHTML = p ? `<strong>${escapeHtml(p.name)}</strong> Â· Tokens ${p.actionTokens} Â· Hand ${p.hand.length} Â· Deck ${p.deck.length}${loc ? ' Â· Loc: '+escapeHtml(loc.name) : ''}` : '';
}

function showScreen(screenId) {
  // Legacy support + new UI
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === screenId));
  document.querySelectorAll('.mode-tab[data-screen]').forEach(btn => btn.classList.toggle('active', btn.dataset.screen === screenId));
  // New: battle overlay
  const bo = document.getElementById('battle-overlay');
  if (screenId === 'combat-screen' && bo) bo.classList.remove('hidden');
  renderNavStatus();
}

// Patch renderPlayer to wire active controls after DOM insert
const _renderPlayer = renderPlayer;
renderPlayer = function() { _renderPlayer(); wireActiveControls(); renderNavStatus(); renderGymProgress(); };


function initStartScreen() {
  const startScreen = document.getElementById('start-screen');
  const gameScreen = document.getElementById('game-screen');
  const startBtn = document.getElementById('startGameBtn');
  const continueBtn = document.getElementById('continueGameBtn');
  const starterNameInput = document.getElementById('starterNameInput');
  const startStatus = document.getElementById('startStatus');
  const backToMenuBtn = document.getElementById('backToMenuBtn');
  const openPartyBtn = document.getElementById('openPartyBtn');
  const closePartyBtn = document.getElementById('closePartyBtn');
  const partyDrawer = document.getElementById('party-drawer');
  const closeBattleBtn = document.getElementById('closeBattleBtn');

  // show continue if save exists
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw && continueBtn) continueBtn.classList.remove('hidden');
  } catch {}
  if (continueBtn) continueBtn.addEventListener('click', () => {
    const ok = loadGame();
    if (ok) {
      if (startScreen) startScreen.classList.add('hidden');
      if (gameScreen) gameScreen.classList.remove('hidden');
      showToast('Journey continued.');
      renderGymProgress();
    } else {
      showToast('No save found.');
    }
  });

  document.querySelectorAll('[data-trainer]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-trainer]').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      state.trainerChoices[0] = btn.dataset.trainer;
      placeTokens(); renderTokens();
    });
  });
  function syncStarterModeUi() {
    const mode = state.seedMode || document.querySelector('[data-mode].active')?.dataset.mode || 'lore';
    state.seedMode = mode;
    const hint = document.getElementById('starterHint');
    if (hint) {
      hint.textContent = mode === 'chaos'
        ? 'Chaos mode: choose any valid Basic Pokemon from any generation with a variant 75 HP or below. You start with this Basic Pokemon + 6 matching Energy.'
        : 'Choose any valid Basic Pokemon in the Kanto region with a variant 75 HP or below. You start with this Basic Pokemon + 6 matching Energy.';
    }
    const input = document.getElementById('starterNameInput');
    if (input) input.placeholder = mode === 'chaos'
      ? 'Any generation Basic (e.g. Bulbasaur, Treecko, Torchic...)'
      : 'e.g. Bulbasaur, Charmander, Squirtle';
  }
  document.querySelectorAll('[data-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-mode]').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      state.seedMode = btn.dataset.mode;
      const sm = document.getElementById('seedMode');
      if (sm) sm.value = state.seedMode;
      syncStarterModeUi();
    });
  });
  syncStarterModeUi();
  document.querySelectorAll('.starter-suggest').forEach(btn => {
    btn.addEventListener('click', () => { if(starterNameInput) starterNameInput.value = btn.dataset.name || btn.textContent.trim(); });
  });

  if (backToMenuBtn) backToMenuBtn.addEventListener('click', async () => {
    if (!await showConfirmModal('Return to menu?', 'Current run stays in memory until New game.', 'Return to menu', 'Cancel')) return;
    if (gameScreen) gameScreen.classList.add('hidden');
    if (startScreen) startScreen.classList.remove('hidden');
  });
  if (openPartyBtn) openPartyBtn.addEventListener('click', () => { if(partyDrawer) partyDrawer.classList.remove('hidden'); });
  if (closePartyBtn) closePartyBtn.addEventListener('click', () => { if(partyDrawer) partyDrawer.classList.add('hidden'); });
  const toggleCardViewBtn = document.getElementById('toggleCardViewBtn');
  const syncCardViewBtn = () => { if (toggleCardViewBtn) toggleCardViewBtn.textContent = 'Card view: ' + (state.cardView === 'details' ? 'Details' : 'Art'); };
  if (toggleCardViewBtn) toggleCardViewBtn.addEventListener('click', () => {
    state.cardView = state.cardView === 'details' ? 'art' : 'details';
    syncCardViewBtn();
    renderPlayer(); renderWild();
  });
  syncCardViewBtn();
  if (partyDrawer) partyDrawer.addEventListener('click', (e)=>{ if(e.target===partyDrawer) partyDrawer.classList.add('hidden'); });
  if (closeBattleBtn) closeBattleBtn.addEventListener('click', () => { endBattleReturnSurvivors(activePlayer()); state.encounterContext = null; const bo=document.getElementById('battle-overlay'); if(bo) bo.classList.add('hidden'); renderGymProgress(); autoSave(); });

  if (startBtn) startBtn.addEventListener('click', async () => {
    const name = (starterNameInput?.value || 'Bulbasaur').trim();
    const mode = document.querySelector('[data-mode].active')?.dataset.mode || state.seedMode || 'lore';
    const withTimeout = (promise, ms, label) => Promise.race([
      promise,
      new Promise((_, reject) => setTimeout(() => reject(new Error(`${label} timed out. Check your connection and try again.`)), ms))
    ]);
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const ok = window.confirm('A saved journey exists on this device. Start a new journey anyway?');
        if (!ok) return;
      }
    } catch {}
    startBtn.disabled = true;
    startBtn.classList.add('is-loading');
    startBtn.textContent = 'Starting...';
    if (startStatus) startStatus.textContent = 'Setting up your journey...';
    try {
      newDigitalGame();
      state.seedMode = mode;
      const sm = document.getElementById('seedMode'); if (sm) sm.value = state.seedMode;
      const trainer = document.querySelector('[data-trainer].active')?.dataset.trainer || 'ethan';
      state.trainerChoices[0] = trainer; placeTokens(); renderTokens();
      // Damon rule: valid Basic Pokemon, variant <= 75 HP.
      // Chaos mode: any generation allowed. Lore/Kanto mode: Kanto-region intent (selection by name; not hard-blocked in code).
      const p = activePlayer();
      if (startStatus) startStatus.textContent = `Finding ${name}...`;
      const results = await withTimeout(searchCardsApi({name, stage:'Basic'}), 15000, 'Starter search');
      const candidates = (results || []).filter(r => {
        const hp = parseInt(r.hp || '0', 10);
        return r.stage === 'Basic' && (!hp || hp <= 75);
      });
      const pick = candidates[0] || (results || []).find(r => r.stage === 'Basic') || (results || [])[0];
      if (pick) {
        if (startStatus) startStatus.textContent = `Loading ${pick.name || name}...`;
        const full = await withTimeout(getCardDetail(pick.id), 15000, 'Card load');
        const card = makeCardInstance(full);
        const hp = parseInt(card.hp || '0', 10);
        if (card.stage !== 'Basic' || (hp && hp > 75)) {
          if (startStatus) startStatus.textContent = 'Starter must be a Basic Pokemon with a variant 75 HP or below. Try another name.';
          log('Starter rejected: must be Basic and <= 75 HP.');
          return;
        }
        p.active = card;
        const type = (card.types && card.types[0]) || 'Colorless';
        let img=null; try{ img = await withTimeout(findEnergyCardImage(type), 8000, 'Energy lookup'); }catch{}
        for(let i=0;i<6;i++){ const e=makeEnergyCard(type); if(img) e.image=img; p.deck.push(e); }
        p.deck = shuffle(p.deck);
        drawCards(p,5);
        // Damon rule: starting hands shouldn't allow all energy.
        if (p.hand.length > 0 && p.hand.every(c => c.kind === 'energy')) {
          p.deck.push(...p.hand.splice(0, p.hand.length));
          p.deck = shuffle(p.deck);
          drawCards(p,5);
        }
        log(`Starter ready: ${card.name} + 6 ${type} Energy.`);
      } else {
        log('Starter not found. Use Party search to add one.');
        if (startStatus) startStatus.textContent = mode === 'chaos'
          ? 'Starter not found. Pick any valid Basic Pokemon from any generation (75 HP or below).'
          : 'Starter not found. Pick a valid Basic Pokemon (75 HP or below).';
      }
      renderPlayer();
      if (startScreen) startScreen.classList.add('hidden');
      if (gameScreen) gameScreen.classList.remove('hidden');
      showToast('Your journey begins!');
      // Let board3d sync pick up the new state.
      setTimeout(() => { window.dispatchEvent(new Event('resize')); }, 80);
    } catch(e) {
      console.error(e);
      log('Start failed: ' + e.message);
      if (startStatus) startStatus.textContent = (e && e.message) ? e.message : 'Could not load starter from TCGdex. Check connection and try again.';
      showToast('Start failed. Check connection.');
    } finally {
      startBtn.disabled = false;
      startBtn.classList.remove('is-loading');
      startBtn.textContent = 'Start journey';
      if (startStatus && !startStatus.textContent.includes('not found') && !startStatus.textContent.includes('must be')) startStatus.textContent = '';
    }
  });
}

function openPartyDrawer() { const d=document.getElementById('party-drawer'); if(d) d.classList.remove('hidden'); }
function closePartyDrawer() { const d=document.getElementById('party-drawer'); if(d) d.classList.add('hidden'); }

function showToast(msg) {
  const t = document.getElementById('mapToast');
  if (!t) return;
  t.textContent = msg;
  t.classList.remove('hidden');
  t.classList.add('show');
  setTimeout(()=>{ t.classList.remove('show'); t.classList.add('hidden'); }, 1800);
}

// show battle overlay when revealWild happens
const _revealWild = revealWild;
revealWild = function(locId) {
  _revealWild(locId);
  const bo = document.getElementById('battle-overlay');
  if (bo) bo.classList.remove('hidden');
  showScreen('map-screen');
};

init();
initStartScreen();

// --- 3D board integration hooks (appended) ---
window.gameApi = {
  get state(){ return typeof state !== 'undefined' ? state : null; },
  getState(){ return typeof state !== 'undefined' ? state : null; },
  currentRegion: function(){ return typeof currentRegion !== 'undefined' ? currentRegion() : null; },
  getLocation: function(id){ return typeof getLocation !== 'undefined' ? getLocation(id) : null; },
  getPool: function(id){ return typeof getPool !== 'undefined' ? getPool(id) : []; },
  hasSeedPool: function(loc){ return typeof hasSeedPool !== 'undefined' ? hasSeedPool(loc) : false; },
  activePlayer: function(){ return typeof activePlayer !== 'undefined' ? activePlayer() : null; },
  renderAll: function(){ return typeof renderAll !== 'undefined' ? renderAll() : null; },
  handleLocationClick: function(id){ return typeof handleLocationClick !== 'undefined' ? handleLocationClick(id) : null; },
  renderLocationSummary: function(){ return typeof renderLocationSummary !== 'undefined' ? renderLocationSummary() : null; },
  isAdjacent: function(a,b){ return typeof isAdjacent !== 'undefined' ? isAdjacent(a,b) : false; },
  nearestLocationIdForPlayer: function(i){ return typeof nearestLocationIdForPlayer !== 'undefined' ? nearestLocationIdForPlayer(i) : null; },
  deckThresholdForRegion: function(r){ return typeof deckThresholdForRegion !== 'undefined' ? deckThresholdForRegion(r) : 20; },
  calcPokemonCardCount: function(p){ return typeof calcPokemonCardCount !== 'undefined' ? calcPokemonCardCount(p) : 0; },
  selectLocationById: function(id){ if(typeof handleLocationClick==='function') handleLocationClick(id); },
  doLocationAction: function(){ document.getElementById('locationActionBtn')?.click(); },
  drawToFive: function(){ document.getElementById('drawBtn')?.click(); },
  spendMove: function(){ document.getElementById('spendMoveBtn')?.click(); },
  spendAttack: function(){ document.getElementById('spendAttackBtn')?.click(); },
  spendHeroic: function(){ document.getElementById('spendHeroicBtn')?.click(); },
  spendWild: function(){ document.getElementById('spendWildBtn')?.click(); },
  pokemonCenter: function(){ document.getElementById('pokemonCenterBtn')?.click(); },
  endTurn: function(){ const b=document.getElementById('endTurnBtnBar')||document.getElementById('endTurnBtn'); b?.click(); }
};







