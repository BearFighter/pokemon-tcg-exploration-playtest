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
    'tall-grass': ['Pidgey','Rattata','Spearow','Nidoran♀','Nidoran♂','Jigglypuff','Mankey','Caterpie','Weedle','Pikachu'],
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

function uid() { return 'c' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); }
function clamp(n,a,b){ return Math.max(a, Math.min(b,n)); }
function shuffle(arr){ const a=[...arr]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function escapeHtml(s){ return String(s??'').replace(/[&<>"']/g, m=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m])); }

const state = {
  regionIndex: 0,
  playerCount: 2,
  selectedLocationId: null,
  promptIndex: 0,
  tokens: [],
  trainerChoices: ['boy', 'girl', 'boy', 'girl'],
  seedCounts: {},
  locationPools: {}, // locId -> [cardInstance]
  activePlayer: 0,
  players: [],
  currentWild: null, // { card, damage, locId }
  log: [],
  seedMode: 'lore', // 'lore' | 'chaos' (collection mode concept only)
  pendingAction: null, // 'move' | 'attack' | 'heroic' | null
  dragging: null,
  dragOffset: {x:0,y:0}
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
  if (card.kind === 'energy') return `Energy · ${card.type}`;
  const bits = [];
  if (card.stage) bits.push(card.stage);
  if (card.hp) bits.push(`HP ${card.hp}`);
  if (card.types && card.types.length) bits.push(card.types.join('/'));
  if (card.retreat != null) bits.push(`Retreat ${card.retreat}`);
  return bits.join(' · ');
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
    koIds: [] // identities of Pokemon that have been KO'd (for neutral-energy rule)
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
function pokemonIdentity(card) {
  // Prefer dexId (species identity) when available; fallback to normalized name.
  if (!card) return '';
  if (card.dexId) return 'dex:' + card.dexId;
  return 'name:' + String(card.name||'').toLowerCase().replace(/[^a-z0-9]/g,'');
}
function playerHasPokemon(p, card) {
  const id = pokemonIdentity(card);
  if (!id) return false;
  const all = [p.active, ...p.bench].filter(Boolean);
  return all.some(c => pokemonIdentity(c) === id);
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

function discardAsNeutralEnergy(p, cardUid) {
  const card = removeFromHand(p, cardUid);
  if (!card) return;
  const tokens = Math.max(0, Number(card.retreat || 0));
  p.actionTokens += tokens;
  p.discard.push(card);
  log(`${p.name} used ${card.name} as neutral energy for +${tokens} action token(s) (retreat cost).`);
  renderPlayer();
}

function discardFromHandForTokens(p, cardUid) {
  const card = removeFromHand(p, cardUid);
  if (!card) return;
  if (card.kind === 'energy') {
    p.actionTokens += 1;
    p.discard.push(card);
    log(`${p.name} discarded ${card.name} for +1 action token.`);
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

function pokemonCenter(p) {
  // Return full discard pile to deck. Refresh potions.
  const returned = p.discard.splice(0, p.discard.length);
  // unlock locked-by-action pokemon cards
  returned.forEach(c => { if (c.lockedByAction) c.lockedByAction = false; if (c.isKO) { /* KO cards remain KO state; rules say center returns discard to deck; KO handling is separate */ } });
  p.deck.push(...returned);
  p.deck = shuffle(p.deck);
  refreshPotions(p);
  // "wake up back at Pokemon Center" when all KO'd - also heal active/bench damage? rules say "returns full discard pile to deck" (literal). 
  // We'll also clear KO flags on pokemon in play as a practical digital convenience and log it clearly.
  const woke = p.knockedOut;
  if (p.active) { p.active.damage = 0; p.active.isKO = false; }
  p.bench.forEach(c => { c.damage = 0; c.isKO = false; });
  p.knockedOut = false;
  log(`${p.name} used Pokemon Center: returned ${returned.length} discard card(s) to deck (shuffled), refreshed potions to ${p.potions}. ${woke ? 'Woke up from KO (damage cleared for playtest).' : ''}`);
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
  log(`${p.name} used Potion: returned ${returned.length} card(s) from discard to deck (shuffled). Potions left: ${p.potions}. (KO'd Pokemon cannot return to fight; their cards may be used as neutral energy for retreat cost.)`);
  renderPlayer();
}
function setActiveFromHand(p, cardUid) {
  const card = removeFromHand(p, cardUid);
  if (!card) return;
  if (card.kind !== 'pokemon') { p.hand.push(card); log('Only Pokemon can be set active.'); renderPlayer(); return; }
  if (playerHasPokemon(p, card)) { p.hand.push(card); log(`Roster rule: you can only have 2 of each species/dex line (${card.name} already at limit).`); renderPlayer(); return; }
  if (playerHadKOdPokemon(p, card)) { p.hand.push(card); log(`${card.name} matches a KO'd Pokemon. Per rule, its variant can only be used for neutral energy (retreat-cost tokens), not added to roster.`); renderPlayer(); return; }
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
  if (playerHasPokemon(p, card)) { p.hand.push(card); log(`Roster rule: you can only have 1 of each Pokemon (${card.name} already in your list).`); renderPlayer(); return; }
  if (playerHadKOdPokemon(p, card)) { p.hand.push(card); log(`${card.name} matches a KO'd Pokemon. Per rule, its variant can only be used for neutral energy (retreat-cost tokens), not added to roster.`); renderPlayer(); return; }
  p.bench.push(card);
  log(`${p.name} benched ${card.name}.`);
  renderPlayer();
}

function attachEnergyFromHand(p, cardUid, targetUid) {
  const card = removeFromHand(p, cardUid);
  if (!card) return;
  if (card.kind !== 'energy') { p.hand.push(card); log('Only Energy can be attached.'); renderPlayer(); return; }
  const target = getPokemonInPlay(p, targetUid);
  if (!target) { p.hand.push(card); log('No target Pokemon found.'); renderPlayer(); return; }
  target.attachedEnergy = target.attachedEnergy || [];
  target.attachedEnergy.push(card);
  log(`${p.name} attached ${card.name} to ${target.name}.`);
  renderPlayer();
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
  } else {
    log(`${p.name} must promote a bench Pokemon to active (click bench card).`);
  }
}

function promoteFirstBench(p) {
  if (p.active || p.bench.length===0) return;
  p.active = p.bench.shift();
  log(`${p.name} promoted ${p.active.name} to active.`);
  renderPlayer();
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

function chooseVariantAbility(card) {
  const opts = getVariantOptions(card);
  if (opts.length === 0) return { kind:'None', label:'(no listed ability/attack)', detail:'' };
  if (opts.length === 1) return opts[0];
  const lines = opts.map((o,i) => `${i+1}. [${o.kind}] ${o.label}${o.detail ? ' — ' + o.detail : ''}`).join('\n');
  const answer = window.prompt(`Select ONE ability/attack to keep for this variant (others discarded).\n\n${lines}\n\nEnter number (1-${opts.length}):`, '1');
  if (answer === null) return null; // cancelled
  const idx = Math.max(1, Math.min(opts.length, parseInt(answer,10) || 1)) - 1;
  return opts[idx];
}

function addVariantToActive(p, variantCard) {
  // Level up: gain an extra ability card (same-species variant). Max 3 variants. Main = highest HP.
  if (!p.active) { log('No active Pokemon to level up.'); return; }
  p.active.levelUps = p.active.levelUps || [];
  if (p.active.levelUps.length >= 3) { log(`${p.active.name} already has 3 variant/level-up cards (max).`); return; }
  // Enforce same-species by dexId when available, else name
  const activeId = pokemonIdentity(p.active);
  const varId = pokemonIdentity(variantCard);
  if (activeId && varId && activeId !== varId) {
    log(`Warning: "${variantCard.name}" is not the same Pokemon as "${p.active.name}" (rule: same-species variant / 1 of each Pokemon). Added anyway only if you confirm this is intended — adjust manually.`);
  }
  // Ability selection rule: if more than one ability/attack, select one to keep; others discarded.
  const selected = chooseVariantAbility(variantCard);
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
  renderPlayer();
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
  log(`${p.name} evolved ${oldName} into ${evolvedCard.name}. Level-ups reset to 1 card (evolution cost). Attached energy carried over.`);
  renderPlayer();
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
    log(`Wild ${w.name} is at 0 HP / KO.`);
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

function catchAttempt() {
  const p = activePlayer();
  if (!state.currentWild) { log('No wild Pokemon to catch.'); return; }
  // must discard 1 energy from hand
  const energyIdx = p.hand.findIndex(c => c.kind === 'energy');
  if (energyIdx < 0) { log(`${p.name} needs an Energy card in hand to attempt a catch (discard 1 Energy).`); return; }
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
    log(`Target below half HP (${w.damage}/${w.hp}) — reroll allowed. Second flip: ${r2.toUpperCase()}.`);
    success = r2 === 'heads';
  }

  if (success) {
    // Caught: add to player's roster/bench (or active if none)
    const caught = state.currentWild.card;
    caught.damage = 0;
    if (playerHasPokemon(p, caught) || playerHadKOdPokemon(p, caught)) {
      p.hand.push(caught);
      log(`Caught ${caught.name}, but you already have/had this Pokemon. Per rules it cannot be added as a duplicate; placed in hand (can be used for neutral energy if KO'd-variant case applies).`);
    } else if (!p.active) {
      p.active = caught;
      log(`Caught ${caught.name}! It became your active Pokemon.`);
    } else if (playerPokemonCount(p) < 6) {
      p.bench.push(caught);
      log(`Caught ${caught.name}! Added to bench.`);
    } else {
      // roster full - put into hand as fallback? Rules don't specify; be transparent.
      p.hand.push(caught);
      log(`Caught ${caught.name}! Roster full (6) — placed in hand for you to manage manually.`);
    }
    state.currentWild = null;
    const bo=document.getElementById('battle-overlay'); if(bo) bo.classList.add('hidden');
    showToast(`Caught ${caught.name}!`);
  } else {
    log(`Catch failed. ${w.name} escaped!`);
    // escapes -> shuffle back into pool
    const {card, locId} = state.currentWild;
    card.damage = 0;
    getPool(locId).push(card);
    state.locationPools[locId] = shuffle(getPool(locId));
    state.currentWild = null;
  }
  renderPlayer(); renderPool(); renderWild();
}

function parseDamage(dmg) {
  if (!dmg) return 0;
  const m = String(dmg).match(/(\d+)/);
  if (!m) return 0;
  return parseInt(m[1], 10);
}

function calcDamage(attack, attacker, defender) {
  let base = parseDamage(attack.damage);
  (defender.weaknesses||[]).forEach(w => {
    if ((attacker.types||[]).includes(w.type)) {
      if (String(w.value).includes('2')) base = base * 2;
      else { const n=parseInt(String(w.value).replace(/[^0-9]/g,''),10); if(n) base += n; }
    }
  });
  (defender.resistances||[]).forEach(r => {
    if ((attacker.types||[]).includes(r.type)) {
      const n=parseInt(String(r.value).replace(/[^0-9\-]/g,''),10);
      base = Math.max(0, base - (Math.abs(n)||0));
    }
  });
  return Math.max(0, base);
}

function canPayCost(card, attack) {
  const cost = attack.cost || [];
  const attached = (card.attachedEnergy||[]).map(e=>e.type);
  const need = [...cost];
  const have = [...attached];
  for (let i=need.length-1;i>=0;i--) {
    if (need[i] === 'Colorless') continue;
    const j = have.indexOf(need[i]);
    if (j>=0) { have.splice(j,1); need.splice(i,1); }
  }
  for (let i=need.length-1;i>=0;i--) {
    if (have.length>0) { have.pop(); need.splice(i,1); }
  }
  return need.length === 0;
}

function activeAttack(attackIndex) {
  const p = activePlayer();
  if (!p.active || !state.currentWild) { log('Need active Pokemon and a wild opponent.'); return; }
  const atk = (p.active.attacks||[])[attackIndex];
  if (!atk) { log('No attack.'); return; }
  if (!canPayCost(p.active, atk)) { log(`${p.active.name} cannot pay energy cost for ${atk.name} (needs: ${(atk.cost||[]).join(', ')||'none'}).`); return; }
  const dmg = calcDamage(atk, p.active, state.currentWild.card);
  state.currentWild.card.damage = clamp((state.currentWild.card.damage||0) + dmg, 0, 9999);
  log(`${p.active.name} used ${atk.name} for ${dmg} damage${atk.effect ? ' (effect: '+atk.effect+')' : ''}. Wild ${state.currentWild.card.name} at ${Math.max(0,(state.currentWild.card.hp||0)-state.currentWild.card.damage)}/${state.currentWild.card.hp} HP.`);
  if ((state.currentWild.card.hp||0) > 0 && state.currentWild.card.damage >= state.currentWild.card.hp) {
    log(`Wild ${state.currentWild.card.name} is KO'd!`);
  }
  renderWild(); renderPlayer();
}

function wildAutoAttack() {
  if (!state.currentWild) { log('No wild Pokemon.'); return; }
  const p = activePlayer();
  if (!p.active) { log('No active player Pokemon.'); return; }
  const w = state.currentWild.card;
  const attacks = w.attacks || [];
  if (!attacks.length) { log(`Wild ${w.name} has no listed attacks.`); return; }
  let chosen = attacks.find(a => canPayCost(w,a)) || attacks[0];
  const affordable = canPayCost(w, chosen);
  const dmg = calcDamage(chosen, w, p.active);
  p.active.damage = clamp((p.active.damage||0) + dmg, 0, 9999);
  log(`Wild ${w.name} used ${chosen.name}${!affordable ? ' (energy not tracked - auto playtest)' : ''} for ${dmg} damage${chosen.effect ? ' (effect: '+chosen.effect+')' : ''}. ${p.active.name} at ${Math.max(0,(p.active.hp||0)-p.active.damage)}/${p.active.hp} HP.`);
  if ((p.active.hp||0) > 0 && p.active.damage >= p.active.hp) {
    p.active.isKO = true;
    log(`${p.active.name} is Knocked Out!`);
    koActive(p);
  }
  renderPlayer(); renderWild();
}

function wildDefeatedByActive() {
  // "When a pokemon defeats a wild pokemon or a trainer's pokemon it gains an extra ability card."
  const p = activePlayer();
  if (!state.currentWild) { log('No wild Pokemon.'); return; }
  if (!p.active) { log('No active Pokemon to receive level up.'); return; }
  const w = state.currentWild.card;
  log(`Wild ${w.name} defeated by ${p.active.name}!`);
  // Level up prompt: search/add a same-species variant manually. We open search prefilled.
  els.searchName.value = p.active.name.split(' ')[0]; // prefill species name
  els.searchStage.value = '';
  els.searchType.value = '';
  els.searchHpMax.value = '';
  log(`Level up: choose another same-species variant for ${p.active.name} (search prefilled). Max 3 variants. Main = highest HP.`);
  // remove wild (defeated, not caught) - rule: "Defeated and not caught Pokemon are shuffled back into the pool"
  const {card, locId} = state.currentWild;
  card.damage = 0;
  getPool(locId).push(card);
  state.locationPools[locId] = shuffle(getPool(locId));
  state.currentWild = null;
  renderPool(); renderWild();
  renderPlayer();
  const bo=document.getElementById('battle-overlay'); if(bo) bo.classList.add('hidden');
  showToast('Victory! Choose a variant to level up.');
  // scroll to search
  document.getElementById('searchName').focus();
}
async function seedLocationPool(locId) {
  const region = currentRegion();
  const loc = getLocation(locId);
  if (!loc) return;
  if (!hasSeedPool(loc) || loc.type === 'elite4') { log('This location has no wild seed pool.'); return; }

  const count = 6 * state.playerCount;
  const cap = region.cap >= 9999 ? undefined : region.cap;
  // Default to Basic for wild seeding (base forms). Rules text says "Basic wilds only" - see note.
  // For dungeons/gyms, also Basic by default.
  // Evolution scaling (wild/dungeons): past Region 3, Region 1's Basics that have Stage 1 evolutions can appear as Stage 1s
  // in wild/dungeons; Region 4 -> Region 2's Basics as Stage 1s, etc. Always 2-region delay. Never Stage 2s in wild/dungeons.
  // Digital approximation: for wild/dungeons in region >= 4, mix Stage 1 + Basic (never Stage 2). Exact "which region's basics"
  // is a collection/seed choice; auto-seed approximates by stage/cap/type.
  const isGym = loc.type === 'gym';
  const allowStage1InWild = !isGym && region.id >= 4;
  const stage = isGym ? 'Stage1' : 'Basic';
  const bias = (region.typeBias && region.typeBias[loc.type]) || [];
  const chosenType = bias.length ? pick(bias) : undefined;

  els.seedStatus.textContent = 'Seeding from TCGdex...';
  try {
    const params = new URLSearchParams();
    params.set('category', 'Pokemon');
    params.set('stage', stage);
    if (cap) params.set('hp:lte', String(cap));
    if (chosenType) params.set('types', chosenType);
    params.set('pagination:page', String(1 + Math.floor(Math.random() * 3))); // a bit of variety
    params.set('pagination:itemsPerPage', '60');
    params.set('sort:field', 'hp');
    params.set('sort:order', 'asc');
    let list = await fetchJson(`${API}/cards?${params.toString()}`);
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
    els.seedStatus.textContent = `Seeded ${detailed.length} cards (${stage}${chosenType ? ', '+chosenType : ''}${cap ? ', <= '+cap+' HP' : ''}).`;
    log(`Seeded ${loc.name} with ${detailed.length} wild cards from TCGdex (${stage}${chosenType ? ', type '+chosenType : ''}${cap ? ', <= '+cap+' HP' : ''}).`);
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
    addVariantToActive(p, cloneInstance(card));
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
    <span class="status-pill">Potions: <strong>${p.potions}</strong> <span class="muted">(max ${playerMaxPotions(p)} / refresh at Center)</span></span>
    <span class="status-pill">Pokemon in play: <strong>${playerPokemonCount(p)}</strong> / 6</span>
    <span class="status-pill">Pokemon cards owned: <strong>${pokeCards}</strong> <span class="muted">(gym threshold ${r.threshold})</span></span>
    <span class="status-pill">Total cards owned: <strong>${totalOwned}</strong></span>
    ${p.knockedOut ? '<span class="status-pill danger-pill">KO — go to Pokemon Center</span>' : ''}
  `;

  // active
  els.activeSlot.innerHTML = p.active ? renderPokemonCardLarge(p.active, true) : `<div class="empty-slot">No active Pokemon.<br><span class="muted small">Search a card and "Set as active", or set from hand.</span></div>`;
  els.activeMeta.textContent = p.active ? `Damage: ${p.active.damage}/${p.active.hp} · Energy: ${(p.active.attachedEnergy||[]).length} · Variants: ${(p.active.levelUps||[]).length}/3` : '';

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
}

function renderPokemonCardLarge(card, isActive) {
  const hp = Number(card.hp||0);
  const dmg = Number(card.damage||0);
  const remaining = Math.max(0, hp - dmg);
  const pct = hp > 0 ? (remaining / hp) * 100 : 0;
  const energy = (card.attachedEnergy||[]).map(e=>`<span class="energy-dot" style="background:${typeColor(e.type)}" title="${escapeHtml(e.name)}"></span>`).join('');
  const variants = (card.levelUps||[]).map(v=>`<span class="mini-pill">${escapeHtml(v.name)}</span>`).join('');
  const attacks = (card.attacks||[]).slice(0,3).map((a,idx)=>`
    <button class="atk-row atk-btn" data-atk-idx="${idx}">
      <div class="atk-name">${escapeHtml(a.name||'Attack')}</div>
      <div class="atk-dmg">${escapeHtml(a.damage||'')}</div>
      <div class="atk-cost">${(a.cost||[]).map(t=>`<span class="energy-dot small-dot" style="background:${typeColor(t)}" title="${escapeHtml(t)}"></span>`).join('')}</div>
    </button>
    ${a.effect ? `<div class="atk-effect">${escapeHtml(a.effect)}</div>` : ''}
  `).join('');

  return `
    <div class="poke-card-large" data-play-uid="${escapeHtml(card.uid)}">
      <div class="poke-card-art" id="activeArtClick">${cardImageHtml(card)}</div>
      <div class="poke-card-info">
        <div class="poke-card-name">${escapeHtml(card.name)}</div>
        <div class="poke-card-meta">${escapeHtml(cardMetaLine(card))}</div>
        <div class="hp-bar"><div class="hp-fill" style="width:${pct}%; background:${pct>50?'#4fb86a':pct>25?'#e6b84a':'#e05a4a'}"></div></div>
        <div class="hp-text">${remaining} / ${hp} HP ${dmg>0?`<span class="muted">(${dmg} dmg)</span>`:''}</div>
        <div class="energy-row"><span class="muted small">Energy:</span> ${energy || '<span class="muted small">none</span>'}</div>
        ${attacks ? `<div class="attacks">${attacks}</div>` : '<div class="muted small" style="margin-top:8px;">No attack data (see card image / physical card).</div>'}
        <div class="variants-row"><span class="muted small">Variants (${(card.levelUps||[]).length}/3):</span> ${variants || '<span class="muted small">none</span>'}</div>
        <div class="active-controls">
          <button class="btn btn-small" id="dmgActive10">-10</button>
          <button class="btn btn-small" id="dmgActive30">-30</button>
          <button class="btn btn-small" id="healActive10">+10 heal</button>
          <button class="btn btn-small" id="promoteBenchBtn">Promote bench</button>
          <button class="btn btn-small" id="openActiveCardBtn">Card actions</button>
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
      <div class="poke-card-small-meta">${remaining}/${hp} HP · E${(card.attachedEnergy||[]).length} · V${(card.levelUps||[]).length}</div>
    </div>
  `;
}

function renderHandCard(card) {
  const meta = card.kind === 'energy' ? `Energy · ${escapeHtml(card.type)}` : `${escapeHtml(card.stage||'')} · HP ${escapeHtml(String(card.hp||'-'))}`;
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

function renderBattleActive() {
  const el = document.getElementById('battleActiveSlot');
  if (!el) return;
  const p = activePlayer();
  el.innerHTML = p && p.active ? renderPokemonCardLarge(p.active, true) : '<div class="empty-slot">No active Pokemon. Go to Party to set one.</div>';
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
}

function nearestLocationIdForPlayer(pIndex=state.activePlayer) {
  const tok = state.tokens[pIndex];
  const r = currentRegion();
  if (!tok || !r) return null;
  let best=null, bestD=Infinity;
  r.locations.forEach(loc => { const d = Math.hypot(tok.x-loc.x, tok.y-loc.y); if(d<bestD){bestD=d; best=loc.id;} });
  return best;
}
function isAdjacent(locAId, locBId) {
  const r=currentRegion();
  const ids=r.locations.map(l=>l.id);
  const a=ids.indexOf(locAId), b=ids.indexOf(locBId);
  if(a<0||b<0) return false;
  const n=ids.length;
  return b === (a+1)%n || b === (a-1+n)%n; // ring adjacency (matches board)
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
  if (!el) return;
  const loc = state.selectedLocationId ? getLocation(state.selectedLocationId) : null;
  const r = currentRegion();
  if (!loc) { if(nameEl) nameEl.textContent='Select a location'; el.innerHTML = '<p class="muted">Tap a map location to see what you can do there.</p>'; return; }
  if(nameEl) nameEl.textContent = loc.name;
  const pool = getPool(loc.id);
  const poolLine = hasSeedPool(loc) && loc.type !== 'elite4' ? `<div class="summary-line"><strong>Wild encounters:</strong> ${pool.length} unknown</div>` : '';
  const obj = {
    'tall-grass': 'Wild grass. Spend an Attack action to encounter a hidden wild Pokemon.',
    'pokemon-center': 'Heal up. Use Pokemon Center to restore discard to deck and refresh potions.',
    'dungeon': 'Dungeon with trainers/wilds. Spend Attack to encounter. (3 trainers before gym leader.)',
    'gym': `Gym (${loc.leader||r.badge}). Beat 3 dungeon trainers + 3 gym trainers + deck threshold ${r.threshold}, then challenge leader.`,
    'town': 'Safe stop. Plan your route.',
    'elite4': `Boss fight: ${loc.leader||loc.name}. No Pokemon Center healing between Elite 4 fights.`
  }[loc.type] || 'Location.';
  el.innerHTML = `
    <div class="summary-type">${escapeHtml(loc.type.replace('-',' '))}</div>
    <p class="summary-text">${escapeHtml(obj)}</p>
    ${poolLine}
  `;
}

function renderWild() {
  if (!state.currentWild) {
    els.wildSlot.innerHTML = `<div class="empty-slot">No current wild. Reveal one from the selected location pool.</div>`;
    return;
  }
  const w = state.currentWild.card;
  const hp = Number(w.hp||0);
  const dmg = Number(w.damage||0);
  const remaining = Math.max(0, hp-dmg);
  const pct = hp>0 ? (remaining/hp)*100 : 0;
  const attacks = (w.attacks||[]).slice(0,3).map(a=>`
    <div class="atk-row">
      <div class="atk-name">${escapeHtml(a.name||'Attack')}</div>
      <div class="atk-dmg">${escapeHtml(a.damage||'')}</div>
      <div class="atk-cost">${(a.cost||[]).map(t=>`<span class="energy-dot small-dot" style="background:${typeColor(t)}" title="${escapeHtml(t)}"></span>`).join('')}</div>
    </div>
    ${a.effect ? `<div class="atk-effect">${escapeHtml(a.effect)}</div>` : ''}
  `).join('');
  els.wildSlot.innerHTML = `
    <div class="poke-card-large wild-card">
      <div class="poke-card-art">${cardImageHtml(w)}</div>
      <div class="poke-card-info">
        <div class="poke-card-name">${escapeHtml(w.name)} <span class="muted small">(wild)</span></div>
        <div class="poke-card-meta">${escapeHtml(cardMetaLine(w))}</div>
        <div class="hp-bar"><div class="hp-fill" style="width:${pct}%; background:${pct>50?'#4fb86a':pct>25?'#e6b84a':'#e05a4a'}"></div></div>
        <div class="hp-text">${remaining} / ${hp} HP ${dmg>0?`<span class="muted">(${dmg} dmg)</span>`:''} ${remaining <= hp/2 && hp>0 ? '<span class="warn-pill">Below half HP</span>' : ''}</div>
        ${attacks ? `<div class="attacks">${attacks}</div>` : '<div class="muted small" style="margin-top:8px;">No attack data.</div>'}
        <div class="muted small" style="margin-top:8px;">Catch: discard 1 Energy from hand, flip coin. Heads = catch, tails = escape. If below half HP, reroll a failed flip once.</div>
      </div>
    </div>
  `;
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
      <div class="muted small">Cost: ${(a.cost||[]).join(', ') || '—'}</div>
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
    if (isEnergy) {
      actions.push(btn('Discard for +1 action token', () => { discardFromHandForTokens(p, card.uid); closeModal(); }));
      actions.push(btn('Attach to active Pokemon', () => { if(p.active){ attachEnergyFromHand(p, card.uid, p.active.uid); closeModal(); } else { log('No active Pokemon.'); } }));
    } else if (koVariant) {
      actions.push(btn(`Use as neutral energy (+${card.retreat||0} tokens, KO'd-variant rule)`, () => { discardAsNeutralEnergy(p, card.uid); closeModal(); }));
      actions.push(btn('Add to deck (top)', () => { const c=removeFromHand(p,card.uid); if(c){p.deck.unshift(c); log(`Moved ${c.name} to top of deck.`); renderPlayer(); closeModal();} }));
    } else {
      actions.push(btn(`Discard for action tokens (retreat ${card.retreat||0})`, () => { discardFromHandForTokens(p, card.uid); closeModal(); }));
      actions.push(btn(`Use as neutral energy (+${card.retreat||0} tokens)`, () => { discardAsNeutralEnergy(p, card.uid); closeModal(); }));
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
    actions.push(btn('Use as level-up target: open search', () => { els.searchName.value = card.name.split(' ')[0]; closeModal(); document.getElementById('searchName').focus(); log('Search for a same-species variant, then use "Add as variant to active".'); }));
  } else if (modalCardSource === 'bench') {
    actions.push(btn('Promote to active', () => { moveBenchToActive(p, card.uid); closeModal(); }));
    actions.push(btn('Attach selected hand energy (manual: click energy in hand)', () => { log('To attach energy: click the energy in hand, then "Attach to active Pokemon" (or use card actions). For bench attach, use the quick attach button below.'); }));
    actions.push(btn('Move to discard', () => { discardFromPlay(p, card.uid); closeModal(); }));
  } else if (modalCardSource === 'search') {
    actions.push(btn('Add to hand', async () => { await addSearchedCardToHand(card); closeModal(); }));
    actions.push(btn('Add to deck', async () => { await addSearchedCardToDeck(card); closeModal(); }));
    actions.push(btn('Set as active / bench', async () => { await addSearchedCardAsActive(card); closeModal(); }));
    actions.push(btn('Add as variant to active (level up)', async () => { await addVariantFromSearch(card); closeModal(); }));
    // No in-game evolution in TCG part (Damon ruling): come in with evolved form you have in party.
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
    ${[...r.locations].sort((p,q)=>Math.atan2(p.y-50, p.x-50) - Math.atan2(q.y-50, q.x-50)).map((l, i) => { const ring = [...r.locations].sort((p,q)=>Math.atan2(p.y-50, p.x-50) - Math.atan2(q.y-50, q.x-50)); const n = ring[(i + 1) % ring.length]; return `<line x1="${l.x*12}" y1="${l.y*9.8}" x2="${n.x*12}" y2="${n.y*9.8}" stroke="rgba(255,255,255,0.35)" stroke-width="3" stroke-dasharray="8 10"/>`; }).join('')}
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
  ensurePlayers();
  resetHub();
  renderPlayer();
  log('New digital game started. Set up starters (search a Pokemon, add as active, then "Add 6 Energy" and "Draw 5").');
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
  els.newGameBtn.addEventListener('click', () => { if (confirm('Start a new digital game? This resets player cards/state.')) newDigitalGame(); });
  if (els.prevPrompt) els.prevPrompt.addEventListener('click', () => { state.promptIndex = (state.promptIndex - 1 + PROMPTS.length) % PROMPTS.length; renderPrompt(); });
  if (els.nextPrompt) els.nextPrompt.addEventListener('click', () => { state.promptIndex = (state.promptIndex + 1) % PROMPTS.length; renderPrompt(); });
  els.modalClose.addEventListener('click', closeModal);
  els.modalBackdrop.addEventListener('click', (e) => { if (e.target === els.modalBackdrop) closeModal(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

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
  if (locationActionBtn) locationActionBtn.addEventListener('click', () => {
    if (!state.selectedLocationId) { log('Select a location first.'); return; }
    const p=activePlayer();
    if(!p||p.actionTokens<=0){ log('No action tokens. Discard a card for tokens, then Attack.'); showToast('Need an action token'); return; }
    p.actionTokens -= 1; state.pendingAction=null; renderPlayer();
    log(`${p.name} spent 1 action token to investigate ${getLocation(state.selectedLocationId)?.name || 'location'}.`);
    startEncounterAtLocation(state.selectedLocationId);
  });
  const runBtn = document.getElementById('runBtn');
  if (runBtn) runBtn.addEventListener('click', () => { 
    if(state.currentWild){ wildEscapes(); } 
    const bo=document.getElementById('battle-overlay'); if(bo) bo.classList.add('hidden');
    showScreen('map-screen'); 
  });
  els.pokemonCenterBtn.addEventListener('click', () => pokemonCenter(activePlayer()));
  const healBattleBtn = document.getElementById('healBattleBtn');
  if (healBattleBtn) healBattleBtn.addEventListener('click', () => healBetweenBattles(activePlayer()));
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
    if (p.active || p.hand.length || p.deck.length) { if(!confirm('Player already has cards. Quick starter will add to current state. Continue?')) return; }
    const name = window.prompt('Starter Pokemon name (e.g. Charmander, Squirtle, Bulbasaur):','Squirtle');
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
      renderPlayer();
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
  if (endBattleBtn) endBattleBtn.addEventListener('click', ()=> { endBattleReturnSurvivors(activePlayer()); const bo=document.getElementById('battle-overlay'); if(bo) bo.classList.add('hidden'); });

  // seed players
  ensurePlayers();
  for (let i=0;i<state.playerCount;i++) state.players[i] = createPlayer(i);
  resetHub();
  renderPlayer();
  log('Ready. Use "New digital game" to reset, or start by searching for a starter Pokemon.');
}

function updateTokenUI() {
  const p = activePlayer();
  const el = document.getElementById('tokenBankCount');
  if (el) el.textContent = String(p ? p.actionTokens : 0);
  const hint = document.getElementById('turnHint');
  if (hint) {
    if (state.pendingAction === 'move') hint.textContent = 'Move mode: tap an adjacent location to move (costs 1 action token).';
    else if (state.pendingAction === 'attack') hint.textContent = 'Attack mode: tap your current location to start an encounter (costs 1 action token).';
    else if (state.pendingAction === 'heroic') hint.textContent = 'Heroic mode: tap a location to interact (Pokemon Center/catch/objective). Costs 1 action token when used.';
    else hint.textContent = 'Draw to 5. Discard cards for action tokens (Energy = 1, Pokemon = retreat cost). Then spend: Move (adjacent), Attack (start encounter), Heroic (interact/catch/heal), Wild = any.';
  }
  const boardHint = document.getElementById('boardHint');
  if (boardHint) boardHint.innerHTML = state.pendingAction === 'move'
    ? '<strong>Move mode:</strong> tap an adjacent location to travel.'
    : 'Tap a location to inspect. Press <strong>Move</strong> then tap an adjacent location.';
}

function renderNavStatus() {
  const el = document.getElementById('navStatus');
  if (!el) return;
  const p = activePlayer();
  const loc = state.selectedLocationId ? getLocation(state.selectedLocationId) : null;
  el.innerHTML = p ? `<strong>${escapeHtml(p.name)}</strong> · Tokens ${p.actionTokens} · Hand ${p.hand.length} · Deck ${p.deck.length}${loc ? ' · Loc: '+escapeHtml(loc.name) : ''}` : '';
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
renderPlayer = function() { _renderPlayer(); wireActiveControls(); renderNavStatus(); };


function initStartScreen() {
  const startScreen = document.getElementById('start-screen');
  const gameScreen = document.getElementById('game-screen');
  const startBtn = document.getElementById('startGameBtn');
  const starterNameInput = document.getElementById('starterNameInput');
  const startStatus = document.getElementById('startStatus');
  const backToMenuBtn = document.getElementById('backToMenuBtn');
  const openPartyBtn = document.getElementById('openPartyBtn');
  const closePartyBtn = document.getElementById('closePartyBtn');
  const partyDrawer = document.getElementById('party-drawer');
  const closeBattleBtn = document.getElementById('closeBattleBtn');

  document.querySelectorAll('[data-trainer]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-trainer]').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      state.trainerChoices[0] = btn.dataset.trainer;
      placeTokens(); renderTokens();
    });
  });
  document.querySelectorAll('[data-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-mode]').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      state.seedMode = btn.dataset.mode;
      const sm = document.getElementById('seedMode');
      if (sm) sm.value = state.seedMode;
    });
  });
  document.querySelectorAll('.starter-suggest').forEach(btn => {
    btn.addEventListener('click', () => { if(starterNameInput) starterNameInput.value = btn.dataset.name || btn.textContent.trim(); });
  });

  if (backToMenuBtn) backToMenuBtn.addEventListener('click', () => {
    if (!confirm('Return to menu? Current run stays in memory until New game.')) return;
    if (gameScreen) gameScreen.classList.add('hidden');
    if (startScreen) startScreen.classList.remove('hidden');
  });
  if (openPartyBtn) openPartyBtn.addEventListener('click', () => { if(partyDrawer) partyDrawer.classList.remove('hidden'); });
  if (closePartyBtn) closePartyBtn.addEventListener('click', () => { if(partyDrawer) partyDrawer.classList.add('hidden'); });
  if (partyDrawer) partyDrawer.addEventListener('click', (e)=>{ if(e.target===partyDrawer) partyDrawer.classList.add('hidden'); });
  if (closeBattleBtn) closeBattleBtn.addEventListener('click', () => { const bo=document.getElementById('battle-overlay'); if(bo) bo.classList.add('hidden'); });

  if (startBtn) startBtn.addEventListener('click', async () => {
    const name = (starterNameInput?.value || 'Bulbasaur').trim();
    startBtn.disabled = true;
    if (startStatus) startStatus.textContent = 'Setting up your journey...';
    try {
      newDigitalGame();
      state.seedMode = document.querySelector('[data-mode].active')?.dataset.mode || 'lore';
      const sm = document.getElementById('seedMode'); if (sm) sm.value = state.seedMode;
      const trainer = document.querySelector('[data-trainer].active')?.dataset.trainer || 'boy';
      state.trainerChoices[0] = trainer; placeTokens(); renderTokens();
      // quick starter inline
      const p = activePlayer();
      const results = await searchCardsApi({name, stage:'Basic'});
      if (results && results.length) {
        const full = await getCardDetail(results[0].id);
        const card = makeCardInstance(full);
        p.active = card;
        const type = (card.types && card.types[0]) || 'Colorless';
        let img=null; try{ img = await findEnergyCardImage(type);}catch{}
        for(let i=0;i<6;i++){ const e=makeEnergyCard(type); if(img) e.image=img; p.deck.push(e); }
        p.deck = shuffle(p.deck);
        drawCards(p,5);
        log(`Starter ready: ${card.name} + 6 ${type} Energy.`);
      } else {
        log('Starter not found. Use Party search to add one.');
      }
      renderPlayer();
      if (startScreen) startScreen.classList.add('hidden');
      if (gameScreen) gameScreen.classList.remove('hidden');
      showToast('Your journey begins!');
    } catch(e) {
      console.error(e);
      log('Start failed: ' + e.message);
      if (startStatus) startStatus.textContent = 'Could not load starter from TCGdex. Check connection and try again.';
    } finally {
      startBtn.disabled = false;
      if (startStatus) startStatus.textContent = '';
    }
  });
}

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







