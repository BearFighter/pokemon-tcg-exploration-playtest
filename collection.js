/* Collection mode (separate workstream). Static, no backend.
 * Stores owned printings in localStorage; groups by Pokemon -> mechanical variant.
 * Uses TCGdex v2 (https://api.tcgdex.net/v2/en). */
(() => {
  const API = 'https://api.tcgdex.net/v2/en';
  const STORE_KEY = 'kantoCollectionV1';
  const IMAGE = (set, localId) => `https://assets.tcgdex.net/en/${set}/${localId}/high.webp`;

  // Rule-stated targets (labeled in UI). Damon's direction (2026-12-22): catching = 1 card,
  // level ups give +1 each; evolving happens when you have 4 cards and level up again, so each
  // pokemon needs 4 cards to be playable. Pokemon without 4 cards are rare but allowed to use a
  // duplicate card with a second ability (both when both ability cards are drawn) - noted, not enforced.
  const RULE_TARGETS = {
    playableCards: 4,
    variantSlots: 3 // max 3 variant slots/level-ups (RULES-DRAFT); 4th is the base/caught card = 4 total
  };

  const $ = (id) => document.getElementById(id);
  const els = {
    screen: $('collection-screen'),
    startScreen: $('start-screen'),
    gameScreen: $('game-screen'),
    openBtn: $('openCollectionBtn'),
    backBtn: $('collectionBackBtn'),
    masterToggle: $('masterSetModeToggle'),
    exportBtn: $('collectionExportBtn'),
    importInput: $('collectionImportInput'),
    searchInput: $('collectionSearchInput'),
    searchBtn: $('collectionSearchBtn'),
    searchStatus: $('collectionSearchStatus'),
    searchResults: $('collectionSearchResults'),
    summary: $('collectionSummary'),
    guide: $('collectionGuide'),
    list: $('collectionList'),
    filterInput: $('collectionFilterInput'),
    filterSelect: $('collectionFilterSelect'),
    // scan
    scanMode: $('scanModeSelect'),
    scanStart: $('scanStartBtn'),
    scanCapture: $('scanCaptureBtn'),
    scanStop: $('scanStopBtn'),
    scanVideo: $('scanVideo'),
    scanCanvas: $('scanCanvas'),
    scanOverlay: $('scanOverlay'),
    scanManualInput: $('scanManualInput'),
    scanManualResolve: $('scanManualResolveBtn'),
    scanStatus: $('scanStatus'),
    scanLog: $('scanLogList'),
    scanCommitAll: $('scanCommitAllBtn'),
    scanClearLog: $('scanClearLogBtn'),
    // trainer items
    tiName: $('trainerItemName'),
    tiKind: $('trainerItemKind'),
    tiSet: $('trainerItemSet'),
    // qty removed (overkill) - keep backward compat in data
    tiAdd: $('trainerItemAddBtn'),
    tiList: $('trainerItemList'),
  };

  function uid() { return 'id' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); }
  function esc(s) { return String(s ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;', "'":'&#39;' }[m])); }
  function norm(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
  function now() { return Date.now(); }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return freshStore();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return freshStore();
      return {
        v: 1,
        updatedAt: parsed.updatedAt || 0,
        masterSetMode: !!parsed.masterSetMode,
        displayChoices: parsed.displayChoices && typeof parsed.displayChoices === 'object' ? parsed.displayChoices : {},
        printings: parsed.printings && typeof parsed.printings === 'object' ? parsed.printings : {},
        trainerItems: Array.isArray(parsed.trainerItems) ? parsed.trainerItems : [],
        scanLog: Array.isArray(parsed.scanLog) ? parsed.scanLog : [],
      };
    } catch { return freshStore(); }
  }
  function freshStore() { return { v:1, updatedAt:0, masterSetMode:false, displayChoices:{}, printings:{}, trainerItems:[], scanLog:[] }; }
  let store = loadStore();
  let selectedPokemonKey = null;
  function saveStore() { store.updatedAt = now(); localStorage.setItem(STORE_KEY, JSON.stringify(store)); }

  // --- TCGdex ---
  async function fetchJson(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return res.json();
  }
  const detailCache = new Map();
  async function getCardDetail(id) {
    if (detailCache.has(id)) return detailCache.get(id);
    const data = await fetchJson(`${API}/cards/${encodeURIComponent(id)}`);
    detailCache.set(id, data);
    return data;
  }
  async function searchByName(name) {
    const q = encodeURIComponent(String(name||'').trim());
    if (!q) return [];
    // TCGdex: /cards?name=...
    return fetchJson(`${API}/cards?name=${q}`);
  }
  async function resolveSetNumber(setId, localId) {
    const id = `${String(setId).trim()}-${String(localId).trim()}`;
    return getCardDetail(id);
  }

  // --- identity / grouping ---
  function pokemonKey(card) {
    const dex = Array.isArray(card.dexId) && card.dexId.length ? card.dexId[0] : null;
    if (dex != null) return `dex:${dex}`;
    return `name:${norm(card.name)}`;
  }
  function pokemonLabel(card) {
    const dex = Array.isArray(card.dexId) && card.dexId.length ? `#${card.dexId[0]} ` : '';
    return dex + (card.name || 'Unknown');
  }
  function mechanicSignature(card) {
    // Mechanical identity for gameplay access. Ignore rarity/art/set.
    const attacks = Array.isArray(card.attacks) ? card.attacks : [];
    const abilities = Array.isArray(card.abilities) ? card.abilities : [];
    const parts = [];
    for (const ab of abilities) {
      parts.push(`A:${norm(ab.type)}:${norm(ab.name)}:${norm(ab.effect)}`);
    }
    for (const at of attacks) {
      const cost = Array.isArray(at.cost) ? at.cost.map(norm).join('+') : '';
      parts.push(`M:${norm(at.name)}:${cost}:${norm(at.damage)}:${norm(at.effect)}`);
    }
    if (!parts.length) return `base:${norm(card.name)}:${norm(card.stage)}:${norm(card.category||'pokemon')}`;
    return parts.sort().join('|');
  }
  function mechanicSummary(card) {
    const attacks = Array.isArray(card.attacks) ? card.attacks : [];
    const abilities = Array.isArray(card.abilities) ? card.abilities : [];
    const bits = [];
    abilities.forEach(a => bits.push(`[${a.type || 'Ability'}] ${a.name}`));
    attacks.forEach(a => bits.push(a.name + (a.damage ? ` (${a.damage})` : '')));
    return bits.length ? bits.join(' • ') : (card.category === 'Trainer' ? (card.trainerType || 'Trainer') : (card.category || 'No attacks/abilities listed'));
  }
  function setLabel(card) {
    const setName = card.set?.name || card.set?.id || 'Unknown set';
    const year = card.set?.releaseDate ? String(card.set.releaseDate).slice(0,4) : (card.releaseDate ? String(card.releaseDate).slice(0,4) : '—');
    return { setName, year, localId: card.localId || card.number || '?' };
  }
  function isOwnedPrinting(p) { return !!p && !!p.owned && (Number(p.qty) || 0) > 0; }
  function printingOwnedForGameplay(p) { return isOwnedPrinting(p); }
  function printingOwnedForMasterSet(p) {
    // In master-set mode, a printing counts as "master-owned" if owned AND (no variant tracking needed OR all ownedVariants true)
    if (!isOwnedPrinting(p)) return false;
    const keys = variantKeysFor(p);
    if (!keys.length) return true;
    const ov = p.ownedVariants && typeof p.ownedVariants === 'object' ? p.ownedVariants : {};
    return keys.every(k => !!ov[k]);
  }
  function variantKeysFor(p) {
    const v = p.variants;
    if (Array.isArray(v)) return v.map(String);
    if (v && typeof v === 'object') return Object.keys(v).filter(k => v[k]);
    return [];
  }

  // --- store mutations ---
  function ensurePrintingFromDetail(detail, source='manual', opts={}) {
    const id = detail.id;
    if (!id) return null;
    const existing = store.printings[id];
    const setInfo = detail.set || {};
    const base = {
      id,
      dexId: Array.isArray(detail.dexId) ? detail.dexId : (detail.dexId != null ? [detail.dexId] : []),
      name: detail.name || 'Unknown',
      set: { id: setInfo.id || '', name: setInfo.name || '', cardCount: setInfo.cardCount || null, releaseDate: setInfo.releaseDate || '' },
      localId: String(detail.localId || ''),
      rarity: detail.rarity || '',
      types: detail.types || [],
      stage: detail.stage || '',
      hp: detail.hp || '',
      evolveFrom: detail.evolveFrom || '',
      image: detail.image ? `${detail.image}/high.webp` : (setInfo.id && detail.localId ? IMAGE(setInfo.id, detail.localId) : ''),
      attacks: (detail.attacks || []).map(a => ({ name:a.name||'', cost:a.cost||[], damage:a.damage||'', effect:a.effect||'' })),
      abilities: (detail.abilities || []).map(a => ({ name:a.name||'', type:a.type||'', effect:a.effect||'' })),
      regulationMark: detail.regulationMark || '',
      variants: detail.variants || null,
      illustrator: detail.illustrator || '',
      category: detail.category || '',
      trainerType: detail.trainerType || '',
      retreat: detail.retreat || null,
      legal: detail.legal || null,
    };
    if (existing) {
      // refresh metadata but keep ownership
      store.printings[id] = { ...existing, ...base, owned: existing.owned, qty: existing.qty, ownedVariants: existing.ownedVariants || {}, keptForMasterSet: !!existing.keptForMasterSet, note: existing.note || '', addedAt: existing.addedAt || now(), source: existing.source || source };
      if (opts.markOwned) { store.printings[id].owned = true; if (!store.printings[id].qty) store.printings[id].qty = 1; }
    } else {
      const ownedVariants = {};
      const vks = variantKeysFor(base);
      const markOwned = opts.markOwned !== false; // default true
      if (vks.length && markOwned) ownedVariants[vks[0]] = true; // default first variant when added
      store.printings[id] = { ...base, owned: !!markOwned, qty: markOwned ? 1 : 0, ownedVariants, keptForMasterSet: false, note: '', addedAt: now(), source };
    }
    saveStore();
    return store.printings[id];
  }
  function addPrintingById(id, source='manual', opts={}) {
    return getCardDetail(id).then(detail => ensurePrintingFromDetail(detail, source, opts));
  }
  function setOwned(id, owned) {
    const p = store.printings[id];
    if (!p) return;
    p.owned = !!owned;
    if (p.owned && (!p.qty || p.qty < 1)) p.qty = 1;
    if (!p.owned) p.qty = 0;
    saveStore();
  }
  function setQty(id, qty) {
    const p = store.printings[id];
    if (!p) return;
    p.qty = Math.max(0, Number(qty) || 0);
    p.owned = p.qty > 0;
    saveStore();
  }
  function toggleVariant(id, key) {
    const p = store.printings[id];
    if (!p) return;
    const ov = p.ownedVariants && typeof p.ownedVariants === 'object' ? { ...p.ownedVariants } : {};
    ov[key] = !ov[key];
    p.ownedVariants = ov;
    // in master mode, owning any variant means owned; gameplay also means owned
    if (Object.values(ov).some(Boolean)) { p.owned = true; if (!p.qty) p.qty = 1; }
    saveStore();
  }
  function setDisplayPrinting(pokemonKeyStr, cardId) {
    store.displayChoices[pokemonKeyStr] = cardId;
    saveStore();
  }

  // --- grouping / derived view ---
  function getGrouped() {
    const byPokemon = new Map();
    for (const p of Object.values(store.printings)) {
      const pk = pokemonKey(p);
      if (!byPokemon.has(pk)) byPokemon.set(pk, { key: pk, label: pokemonLabel(p), dexId: (p.dexId&&p.dexId[0]) || 99999, name: p.name || '', printings: [] });
      byPokemon.get(pk).printings.push(p);
    }
    const groups = [...byPokemon.values()].map(g => {
      // group by mechanical variant
      const byMech = new Map();
      for (const p of g.printings) {
        const mk = mechanicSignature(p);
        if (!byMech.has(mk)) byMech.set(mk, { key: mk, printings: [], summary: mechanicSummary(p), representative: p });
        byMech.get(mk).printings.push(p);
      }
      const mechVariants = [...byMech.values()].map(m => {
        m.printings.sort((a,b) => String(a.set?.releaseDate||'').localeCompare(String(b.set?.releaseDate||'')) || String(a.localId).localeCompare(String(b.localId), undefined, {numeric:true}));
        m.ownedPrintings = m.printings.filter(printingOwnedForGameplay);
        m.owned = m.ownedPrintings.length > 0;
        m.masterOwned = m.printings.some(printingOwnedForMasterSet) || (m.owned && m.printings.every(printingOwnedForMasterSet));
        const displayId = store.displayChoices[g.key];
        m.display = m.printings.find(x => x.id === displayId && isOwnedPrinting(x)) || m.ownedPrintings[0] || m.printings[0];
        return m;
      });
      // sort mechanical variants by abilities/mechanics summary (not rarity)
      mechVariants.sort((a,b) => a.summary.localeCompare(b.summary) || a.key.localeCompare(b.key));
      g.mechVariants = mechVariants;
      g.ownedVariantCount = mechVariants.filter(v => v.owned).length;
      g.totalVariantCount = mechVariants.length;
      g.ownedPrintingCount = g.printings.filter(isOwnedPrinting).length;
      g.display = (() => {
        const displayId = store.displayChoices[g.key];
        const chosen = g.printings.find(x => x.id === displayId && isOwnedPrinting(x));
        if (chosen) return chosen;
        // prefer owned, then highest stage? keep simple: owned first
        const owned = g.printings.find(isOwnedPrinting);
        return owned || g.printings[0];
      })();
      // "Playable by numbers": 4 cards needed to be playable (Damon). We count owned mechanical variants
      // as the closest proxy in collection data; display as owned/4.
      g.isPlayableByNumbers = g.ownedVariantCount >= RULE_TARGETS.playableCards;
      g.nearPlayable = !g.isPlayableByNumbers && g.ownedVariantCount > 0;
      return g;
    });
    groups.sort((a,b) => (a.dexId - b.dexId) || a.name.localeCompare(b.name));
    return groups;
  }
  // --- rendering ---
  function renderSummary() {
    const groups = getGrouped();
    const ownedPokemon = groups.filter(g => g.ownedVariantCount > 0).length;
    const totalPrintings = Object.values(store.printings).filter(isOwnedPrinting).reduce((s,p)=>s + (Number(p.qty)||0), 0);
    const playable = groups.filter(g => g.isPlayableByNumbers).length;
    const mode = store.masterSetMode ? 'Master set mode (track missing printings/variants)' : 'Gameplay mode (one per mechanical variant is enough)';
    els.summary.innerHTML = `
      <div class="summary-pill"><strong>${ownedPokemon}</strong><span>Pokemon owned</span></div>
      <div class="summary-pill"><strong>${totalPrintings}</strong><span>Printings/copies</span></div>
      <div class="summary-pill"><strong>${playable}</strong><span>Playable (${RULE_TARGETS.playableCards}/4 cards)</span></div>
      <div class="summary-pill summary-pill-wide"><strong>Mode</strong><span>${esc(mode)}</span></div>
    `;
  }

  function renderGuide() {
    const groupsAll = getGrouped();
    const selected = selectedPokemonKey ? groupsAll.find(g => g.key === selectedPokemonKey) : null;
    const groups = groupsAll.filter(g => g.ownedVariantCount > 0);
    const near = groups.filter(g => !g.isPlayableByNumbers).sort((a,b) => (b.ownedVariantCount - a.ownedVariantCount) || a.name.localeCompare(b.name));
    const playable = groups.filter(g => g.isPlayableByNumbers).sort((a,b)=>a.name.localeCompare(b.name));
    const rows = (arr, empty) => arr.length ? arr.map(g => {
      const pct = Math.min(100, Math.round((g.ownedVariantCount / RULE_TARGETS.playableCards) * 100));
      const need = Math.max(0, RULE_TARGETS.playableCards - g.ownedVariantCount);
      const note = g.isPlayableByNumbers
        ? 'Playable (4 cards). Can evolve after 4 cards + next level-up (per rules).'
        : `Needs ${need} more. Rare exception (rule): may use a duplicate card with a second ability when both ability cards are drawn.`;
      return `<div class="guide-row">
        <div class="guide-name">${esc(g.label)}</div>
        <div class="guide-bar"><div class="guide-bar-fill" style="width:${pct}%"></div></div>
        <div class="guide-count">${g.ownedVariantCount}/${RULE_TARGETS.playableCards} cards</div>
        <div class="guide-note muted small">${esc(note)}</div>
      </div>`;
    }).join('') : `<div class="muted small">${empty}</div>`;

    const selectedHtml = selected ? `
      <div class="pokedex-entry">
        <div class="pokedex-entry-head">
          ${selected.display?.image ? `<img class="pokedex-entry-art" src="${esc(selected.display.image)}" alt="${esc(selected.name)}" loading="lazy"/>` : '<div class="pokedex-entry-art pokedex-entry-art-empty">?</div>'}
          <div>
            <div class="pokedex-entry-name">${esc(selected.label)}</div>
            <div class="muted small">${selected.ownedVariantCount}/${selected.totalVariantCount} mechanical variants owned  ·  ${selected.ownedPrintingCount} printing(s)</div>
            <div style="margin-top:8px;">${selected.isPlayableByNumbers ? '<span class="badge playable">Playable (4/4)</span>' : '<span class="badge missing">Not playable yet</span>'}</div>
          </div>
        </div>
        <div class="pokedex-entry-variants">
          ${selected.mechVariants.map(v => `
            <div class="mech-variant ${v.owned ? 'is-owned' : 'is-missing'}">
              <div class="mech-variant-head">
                ${v.display?.image ? `<img class="variant-thumb" src="${esc(v.display.image)}" alt="" loading="lazy" />` : '<div class="variant-thumb variant-thumb-empty"></div>'}
                <div class="mech-variant-meta">
                  <div class="mech-variant-title">${esc(v.summary)}</div>
                  <div class="muted small">${v.printings.length} printing(s)</div>
                </div>
                <div class="mech-variant-status">${v.owned ? '<span class="badge owned">Owned</span>' : '<span class="badge missing">Missing</span>'}</div>
              </div>
            </div>`).join('')}
        </div>
      </div>` : `<div class="empty-state">Select a Pokémon from the list to see its Pokédex entry.</div>`;

    els.guide.innerHTML = `
      ${selectedHtml}
      <div class="guide-cols" style="margin-top:16px;">
        <div class="guide-col"><h4>Closest to playable</h4>${rows(near.slice(0,8), 'No partial Pokemon yet. Search/add cards to see progress.')}</div>
        <div class="guide-col"><h4>Playable now (by numbers)</h4>${rows(playable.slice(0,8), 'None yet.')}</div>
      </div>
      <div class="muted small guide-foot">Target (Damon, 2026-12-22): catch = 1 card, each level-up = +1 card, evolve when you have 4 cards and level up again; <strong>4 cards needed to be playable</strong>. Pokemon without 4 cards are rare but may use a duplicate card with a second ability (both when both ability cards are drawn). Master-set tracking is separate/optional.</div>
    `;
  }
  function renderPokedexDetail(){ renderGuide(); }

  function renderList() {
    const q = norm(els.filterInput?.value || '');
    const filter = els.filterSelect?.value || 'all';
    let groups = getGrouped();
    // Only show groups that have any printing in store; also include search results? no, store is source of truth.
    groups = groups.filter(g => g.printings.length > 0);
    if (q) groups = groups.filter(g => norm(g.label).includes(q) || norm(g.name).includes(q));
    if (filter === 'owned') groups = groups.filter(g => g.ownedVariantCount > 0);
    if (filter === 'missing') groups = groups.filter(g => g.mechVariants.some(v => !v.owned || (store.masterSetMode && v.printings.some(p => !printingOwnedForMasterSet(p)))));
    if (filter === 'playable') groups = groups.filter(g => g.isPlayableByNumbers);
    if (filter === 'near') groups = groups.filter(g => g.nearPlayable);

    if (!groups.length) {
      els.list.innerHTML = `<div class="empty-state">No Pokemon in your collection yet. Search a Pokemon name on the left and add cards you own (or scan/enter manually).</div>`;
      return;
    }
    els.list.innerHTML = groups.map(g => renderPokemonGroup(g)).join('');
  }

  function renderPokemonGroup(g) {
    const display = g.display;
    const img = display?.image ? `<img class="poke-thumb" src="${esc(display.image)}" alt="${esc(g.name)}" loading="lazy" />` : `<div class="poke-thumb poke-thumb-empty">?</div>`;
    const ownedBadge = g.ownedVariantCount > 0 ? `<span class="badge owned">${g.ownedVariantCount}/${g.totalVariantCount} variants</span>` : `<span class="badge missing">0/${g.totalVariantCount} variants</span>`;
    const playable = g.isPlayableByNumbers ? `<span class="badge playable">Playable</span>` : '';
    return `<details class="poke-group" data-key="${esc(g.key)}" ${selectedPokemonKey===g.key ? 'open' : ''}>
      <summary class="poke-group-summary">
        ${img}
        <div class="poke-group-meta">
          <div class="poke-group-name">${esc(g.label)}</div>
          <div class="poke-group-sub muted small">${esc(g.mechVariants.length)} mechanical variant(s) • ${g.ownedPrintingCount} owned printing(s)</div>
        </div>
        <div class="poke-group-badges">${ownedBadge}${playable}</div>
      </summary>
      <div class="poke-group-body">
        ${g.mechVariants.map(v => renderMechanicVariant(g, v)).join('')}
      </div>
    </details>`;
  }

  function renderMechanicVariant(g, v) {
    const owned = v.owned;
    const status = owned ? '<span class="badge owned">Gameplay owned</span>' : '<span class="badge missing">Missing</span>';
    const display = v.display;
    const displayImg = display?.image ? `<img class="variant-thumb" src="${esc(display.image)}" alt="" loading="lazy" />` : `<div class="variant-thumb variant-thumb-empty"></div>`;
    // show printings (collapsed-ish)
    const printingsHtml = v.printings.map(p => renderPrintingRow(g, v, p)).join('');
    return `<div class="mech-variant ${owned ? 'is-owned' : 'is-missing'}">
      <div class="mech-variant-head">
        ${displayImg}
        <div class="mech-variant-meta">
          <div class="mech-variant-title">${esc(v.summary)}</div>
          <div class="muted small">Mechanical variant (sorted by abilities) • ${v.printings.length} printing(s)</div>
        </div>
        <div class="mech-variant-status">${status}</div>
      </div>
      <div class="printing-list">${printingsHtml}</div>
    </div>`;
  }
  function renderPrintingRow(g, v, p) {
    const info = setLabel(p);
    const owned = isOwnedPrinting(p);
    const isDisplay = store.displayChoices[g.key] === p.id;
    const variantKeys = variantKeysFor(p);
    const ov = p.ownedVariants && typeof p.ownedVariants === 'object' ? p.ownedVariants : {};
    const masterFlags = store.masterSetMode && variantKeys.length ? `<div class="master-variants">${variantKeys.map(k => {
      const on = !!ov[k];
      return `<label class="mv-flag ${on?'on':''}"><input type="checkbox" data-action="toggle-variant" data-id="${esc(p.id)}" data-variant="${esc(k)}" ${on?'checked':''}/> ${esc(k)}</label>`;
    }).join('')}</div>` : '';
    const masterMissing = store.masterSetMode && owned && variantKeys.length && !variantKeys.every(k => !!ov[k]);
    const shopInfo = `<button class="link-btn" data-action="shop-info" data-id="${esc(p.id)}">Set/year</button>`;
    return `<div class="printing-row ${owned?'owned':'unowned'} ${masterMissing?'master-missing':''}">
      <div class="printing-main">
        <div class="printing-name">
          <span class="printing-set">${esc(info.setName)}</span>
          <span class="printing-num">#${esc(info.localId)}</span>
          <span class="printing-year muted">${esc(info.year)}</span>
          ${p.rarity ? `<span class="printing-rarity muted">${esc(p.rarity)}</span>` : ''}
        </div>
        <div class="printing-sub muted small">
          ${esc(p.stage || p.category || '')} ${p.hp ? `• ${esc(String(p.hp))} HP` : ''} ${p.regulationMark ? `• Reg ${esc(p.regulationMark)}` : ''}
          ${masterMissing ? '<span class="warn-inline">• missing print variants for master set</span>' : ''}
        </div>
        ${masterFlags}
      </div>
      <div class="printing-actions">
        ${owned ? `<label class="qty-label">Qty <input class="qty-input" type="number" min="0" value="${Number(p.qty)||0}" data-action="qty" data-id="${esc(p.id)}" /></label>` : ''}
        <button class="btn btn-sm ${owned?'':'btn-primary'}" data-action="toggle-owned" data-id="${esc(p.id)}">${owned?'Remove':'Add'}</button>
        ${owned ? `<button class="btn btn-sm btn-ghost" data-action="set-display" data-pk="${esc(g.key)}" data-id="${esc(p.id)}" ${isDisplay?'disabled':''}>${isDisplay?'Shown':'Show this art'}</button>` : ''}
        ${shopInfo}
        <a class="btn btn-sm btn-ghost" href="${esc(p.image || '#')}" target="_blank" rel="noopener">Art</a>
      </div>
    </div>`;
  }

  function bindListEvents() {
    els.list.addEventListener('toggle', (e) => {
      const d = e.target.closest('details.poke-group[data-key]');
      if (!d) return;
      if (d.open) {
        selectedPokemonKey = d.dataset.key;
        // keep single-open pokedex behavior
        els.list.querySelectorAll('details.poke-group[open]').forEach(o => { if (o !== d) o.open = false; });
        renderPokedexDetail();
      }
    }, true);
    els.list.onclick = async (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const id = btn.dataset.id;
      if (action === 'toggle-owned') {
        const p = store.printings[id];
        if (!p) return;
        if (isOwnedPrinting(p)) { setOwned(id, false); } else { setOwned(id, true); }
        renderAll();
      } else if (action === 'set-display') {
        setDisplayPrinting(btn.dataset.pk, id);
        renderAll();
      } else if (action === 'shop-info') {
        const p = store.printings[id];
        if (!p) return;
        const info = setLabel(p);
        alert(`${p.name} (${p.stage || p.category || ''})\nSet: ${info.setName}\nYear: ${info.year}\nNumber: ${info.localId}\nCard ID: ${p.id}\nRarity: ${p.rarity || '—'}\n\nUse set + number/year when rifling boxes sorted by set.`);
      } else if (action === 'toggle-variant') {
        toggleVariant(id, btn.dataset.variant);
        renderAll();
      }
    };
    els.list.onchange = (e) => {
      const el = e.target;
      if (el?.dataset?.action === 'qty') {
        setQty(el.dataset.id, el.value);
        renderAll();
      }
    };
  }

  // --- search / add flow ---
  async function runSearch() {
    const name = (els.searchInput.value || '').trim();
    if (!name) return;
    els.searchStatus.textContent = 'Searching TCGdex...';
    els.searchResults.innerHTML = '';
    try {
      const results = await searchByName(name);
      // group light results by pokemon name+dexId for selection, then show printings
      const list = Array.isArray(results) ? results : [];
      if (!list.length) { els.searchStatus.textContent = 'No cards found.'; return; }
      // Fetch details lazily? we need attacks/abilities for mechanical grouping. Fetch details for first page (limit).
      const limited = list.slice(0, 60);
      els.searchStatus.textContent = `Found ${list.length} card(s). Loading details for ${limited.length} (on demand)...`;
      const details = await mapLimit(limited, 6, async (c) => {
        try { return await getCardDetail(c.id); } catch { return c; }
      });
      // Store seen printings as known catalog entries (unowned) so missing/shop checklist works.
      // Do not mark owned here; "Add" does that.
      for (const d of details) { if (d?.id && !store.printings[d.id]) ensurePrintingFromDetail(d, 'catalog', { markOwned:false }); }
      saveStore();
      renderSearchResults(details, list.length);
      els.searchStatus.textContent = `Showing ${details.length} of ${list.length} result(s). Cataloged for missing/shop view; click Add to mark owned.`;
    } catch (err) {
      console.error(err);
      els.searchStatus.textContent = `Search failed: ${err.message}`;
    }
  }

  async function mapLimit(items, limit, fn) {
    const out = [];
    let i = 0;
    const workers = Array.from({length: Math.min(limit, items.length)}, async () => {
      while (i < items.length) {
        const idx = i++;
        out[idx] = await fn(items[idx], idx);
      }
    });
    await Promise.all(workers);
    return out;
  }

  function renderSearchResults(details, total) {
    // group by pokemon then mechanical variant for display
    const byPokemon = new Map();
    for (const card of details) {
      const pk = pokemonKey(card);
      if (!byPokemon.has(pk)) byPokemon.set(pk, { key: pk, label: pokemonLabel(card), dexId: (card.dexId&&card.dexId[0])||99999, name: card.name, cards: [] });
      byPokemon.get(pk).cards.push(card);
    }
    const groups = [...byPokemon.values()].sort((a,b)=>(a.dexId-b.dexId)||a.name.localeCompare(b.name));
    els.searchResults.innerHTML = groups.map(g => {
      // subgroup by mechanic
      const byMech = new Map();
      for (const c of g.cards) {
        const mk = mechanicSignature(c);
        if (!byMech.has(mk)) byMech.set(mk, { key: mk, summary: mechanicSummary(c), cards: [] });
        byMech.get(mk).cards.push(c);
      }
      const mechs = [...byMech.values()].sort((a,b)=>a.summary.localeCompare(b.summary));
      return `<div class="search-pokemon">
        <div class="search-pokemon-head"><strong>${esc(g.label)}</strong> <span class="muted small">${g.cards.length} printing(s), ${mechs.length} mechanical variant(s)</span></div>
        ${mechs.map(m => `
          <div class="search-mech">
            <div class="search-mech-title">${esc(m.summary)}</div>
            <div class="search-printings">
              ${m.cards.sort((a,b)=>String(a.set?.releaseDate||'').localeCompare(String(b.set?.releaseDate||''))).map(c => {
                const info = setLabel(c);
                const inStore = !!store.printings[c.id] && isOwnedPrinting(store.printings[c.id]);
                const img = c.image ? `${c.image}/low.webp` : (c.set?.id && c.localId ? `https://assets.tcgdex.net/en/${c.set.id}/${c.localId}/low.webp` : '');
                return `<div class="search-card ${inStore?'in-collection':''}">
                  ${img ? `<img class="search-card-img" src="${esc(img)}" alt="" loading="lazy" />` : ''}
                  <div class="search-card-meta">
                    <div class="search-card-name">${esc(c.name)} <span class="muted">#${esc(info.localId)}</span></div>
                    <div class="muted small">${esc(info.setName)} • ${esc(info.year)} • ${esc(c.rarity||'')}</div>
                  </div>
                  <button class="btn btn-sm ${inStore?'':'btn-primary'}" data-add-id="${esc(c.id)}">${inStore?'Owned' : 'Add'}</button>
                </div>`;
              }).join('')}
            </div>
          </div>`).join('')}
      </div>`;
    }).join('') + (total > details.length ? `<div class="muted small">Showing first ${details.length} of ${total}. Refine your search for more.</div>` : '');
  }
  async function handleAddFromSearch(cardId) {
    try {
      els.searchStatus.textContent = `Adding ${cardId}...`;
      await addPrintingById(cardId, 'manual', { markOwned: true });
      els.searchStatus.textContent = `Added ${cardId}.`;
      renderAll();
      // refresh button state
      const btn = els.searchResults.querySelector(`[data-add-id="${CSS.escape(cardId)}"]`);
      if (btn) { btn.textContent = 'Owned'; btn.classList.remove('btn-primary'); }
    } catch (err) {
      console.error(err);
      els.searchStatus.textContent = `Add failed: ${err.message}`;
    }
  }

  // --- scan / camera ---
  let scanStream = null;
  let autoTimer = null;
  let lastAutoScan = 0;
  let scanBusy = false;

  async function startCamera() {
    try {
      scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false });
      els.scanVideo.srcObject = scanStream;
      els.scanOverlay.textContent = '';
      els.scanOverlay.classList.add('hidden');
      els.scanCapture.disabled = false;
      els.scanStop.disabled = false;
      els.scanStart.disabled = true;
      els.scanStatus.textContent = 'Camera on. ' + (els.scanMode.value === 'auto' ? 'Autoscan will capture every 3s.' : 'Use Capture/Scan to log a card.');
      if (els.scanMode.value === 'auto') startAutoscan();
    } catch (err) {
      console.error(err);
      els.scanStatus.textContent = `Camera failed: ${err.message}. You can still enter cards manually.`;
    }
  }
  function stopCamera() {
    stopAutoscan();
    if (scanStream) { scanStream.getTracks().forEach(t => t.stop()); scanStream = null; }
    els.scanVideo.srcObject = null;
    els.scanOverlay.textContent = 'Camera off';
    els.scanOverlay.classList.remove('hidden');
    els.scanCapture.disabled = true;
    els.scanStop.disabled = true;
    els.scanStart.disabled = false;
    els.scanStatus.textContent = 'Camera stopped.';
  }
  function startAutoscan() {
    stopAutoscan();
    autoTimer = setInterval(() => { captureScan(true); }, 3000);
  }
  function stopAutoscan() { if (autoTimer) { clearInterval(autoTimer); autoTimer = null; } }

  function captureFrameDataUrl() {
    const video = els.scanVideo;
    if (!video || !video.videoWidth) return null;
    const canvas = els.scanCanvas;
    const w = Math.min(1280, video.videoWidth);
    const h = Math.round(video.videoHeight * (w / video.videoWidth));
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, w, h);
    return canvas.toDataURL('image/jpeg', 0.82);
  }

  let tesseractLoading = null;
  async function ensureTesseract() {
    if (window.Tesseract) return window.Tesseract;
    if (tesseractLoading) return tesseractLoading;
    tesseractLoading = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
      s.async = true;
      s.onload = () => resolve(window.Tesseract);
      s.onerror = () => reject(new Error('Tesseract.js failed to load'));
      document.head.appendChild(s);
    }).catch(err => { tesseractLoading = null; throw err; });
    return tesseractLoading;
  }

  async function captureScan(isAuto=false) {
    const nowTs = Date.now();
    if (isAuto && (nowTs - lastAutoScan < 2500 || scanBusy)) return;
    if (scanBusy) { els.scanStatus.textContent = 'Scan already in progress...'; return; }
    lastAutoScan = nowTs;
    scanBusy = true;
    try {
    const img = captureFrameDataUrl();
    if (!img && !isAuto) { els.scanStatus.textContent = 'Camera not ready.'; return; }
    // OCR-assisted (proven static pattern): read number/name, then resolve via TCGdex.
    els.scanStatus.textContent = isAuto ? 'Autoscan captured frame...' : 'Captured frame...';
    let ocrText = '';
    try {
      if (img) {
        // Load OCR on demand (only when scanning is actually used).
        if (!window.Tesseract) { els.scanStatus.textContent = 'Loading OCR engine (first scan only)...'; }
        const T = await ensureTesseract();
        const result = await T.recognize(img, 'eng', { logger: () => {} });
        ocrText = (result?.data?.text || '').trim();
      }
    } catch (e) { console.warn('OCR unavailable/failed', e); els.scanStatus.textContent = 'OCR unavailable; logging frame for manual resolve.'; }

    const parsed = parseOcrForCard(ocrText);
    const entry = {
      id: uid(),
      at: now(),
      raw: ocrText || (isAuto ? '[autoscan frame]' : '[manual capture]'),
      imageThumb: img,
      parsed,
      resolvedCardId: null,
      status: 'unclear',
      note: ''
    };

    if (parsed.cardId) {
      try {
        const detail = await getCardDetail(parsed.cardId);
        entry.resolvedCardId = detail.id;
        entry.resolvedName = detail.name;
        entry.status = classifyScan(detail);
        entry.note = `${detail.name} (${detail.set?.name || detail.set?.id || ''} #${detail.localId || ''})`;
      } catch {
        entry.status = 'unclear';
        entry.note = `Could not resolve ${parsed.cardId}`;
      }
    } else if (parsed.name) {
      // try name search and flag as unclear for confirmation
      entry.status = 'unclear';
      entry.note = `OCR/name guess: "${parsed.name}"${parsed.number ? ' #' + parsed.number : ''}. Resolve manually.`;
    } else {
      entry.status = 'unclear';
      entry.note = 'No card id/number recognized. Use manual resolve (name or set-number like sv1-4).';
    }

    store.scanLog.unshift(entry);
    store.scanLog = store.scanLog.slice(0, 200);
    saveStore();
    renderScanLog();
    els.scanStatus.textContent = entry.status === 'unclear' ? `Scan logged as unclear: ${entry.note}` : `Scan resolved: ${entry.note}`;
    } finally { scanBusy = false; }
  }

  function parseOcrForCard(text) {
    const raw = String(text || '');
    const cleaned = raw.replace(/\s+/g, ' ').trim();
    // look for set code + number like SV1 4 / sv1-4 / 025/198
    const idMatch = cleaned.match(/\b([a-z]{1,5}\d{0,3}[a-z]?)[\s\-\/]+(\d{1,3})\b/i);
    let cardId = null;
    if (idMatch) {
      const set = idMatch[1].toLowerCase();
      const num = String(parseInt(idMatch[2], 10));
      // avoid false positives like hp 120
      if (!/^(hp|lv|rc)$/i.test(set)) cardId = `${set}-${num}`;
    }
    // collector number like 025/198
    const numMatch = cleaned.match(/\b(\d{1,3})\s*\/\s*(\d{2,3})\b/);
    const number = numMatch ? String(parseInt(numMatch[1], 10)) : (idMatch ? String(parseInt(idMatch[2],10)) : null);
    // name guess: first line with letters
    const lines = raw.split(/\n+/).map(s => s.trim()).filter(Boolean);
    const nameLine = lines.find(l => /[a-zA-Z]{3,}/.test(l) && !/^\d+/.test(l) && !/hp\s*\d+/i.test(l));
    const name = nameLine ? nameLine.replace(/[^A-Za-z0-9\s'’.:-]/g,'').trim().slice(0,40) : null;
    return { cardId, number, name, cleaned };
  }

  function classifyScan(detail) {
    const existing = store.printings[detail.id];
    if (existing && isOwnedPrinting(existing)) {
      // already owned printing - could be duplicate or master variant
      if (store.masterSetMode) return 'master-variant';
      return 'duplicate';
    }
    // if same mechanical variant exists already owned but different printing
    const pk = pokemonKey(detail);
    const sig = mechanicSignature(detail);
    const groups = getGrouped();
    const g = groups.find(x => x.key === pk);
    if (g) {
      const mv = g.mechVariants.find(v => v.key === sig);
      if (mv && mv.owned) return store.masterSetMode ? 'master-variant' : 'duplicate';
    }
    return 'resolved';
  }
  async function resolveManualScan() {
    const raw = (els.scanManualInput.value || '').trim();
    if (!raw) return;
    els.scanStatus.textContent = `Resolving "${raw}"...`;
    try {
      let detail = null;
      // if looks like card id
      if (/^[a-z0-9]+-[a-z0-9]+$/i.test(raw)) {
        detail = await getCardDetail(raw.toLowerCase());
      } else {
        // treat as name search; pick first match for confirmation log
        const results = await searchByName(raw);
        if (Array.isArray(results) && results.length) {
          detail = await getCardDetail(results[0].id);
          if (results.length > 1) {
            els.scanStatus.textContent = `Multiple matches for "${raw}". Using first (${results[0].id}). Refine with set-number id for exact printing.`;
          }
        }
      }
      if (!detail) throw new Error('No match');
      const entry = {
        id: uid(), at: now(), raw, imageThumb: null,
        parsed: { cardId: detail.id, name: detail.name },
        resolvedCardId: detail.id, resolvedName: detail.name,
        status: classifyScan(detail),
        note: `${detail.name} (${detail.set?.name || detail.set?.id || ''} #${detail.localId || ''})`
      };
      store.scanLog.unshift(entry);
      saveStore();
      renderScanLog();
      els.scanManualInput.value = '';
      els.scanStatus.textContent = `Resolved: ${entry.note} [${entry.status}]`;
    } catch (err) {
      console.error(err);
      store.scanLog.unshift({ id: uid(), at: now(), raw, imageThumb: null, parsed:{}, resolvedCardId:null, status:'unclear', note:`Manual resolve failed: ${err.message}` });
      saveStore();
      renderScanLog();
      els.scanStatus.textContent = `Could not resolve "${raw}". Try a card id like sv1-1 or a more specific name.`;
    }
  }

  function renderScanLog() {
    if (!store.scanLog.length) { els.scanLog.innerHTML = `<div class="muted small">No scans yet.</div>`; return; }
    els.scanLog.innerHTML = store.scanLog.slice(0,40).map(entry => {
      const time = new Date(entry.at).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
      const thumb = entry.imageThumb ? `<img class="scan-thumb" src="${entry.imageThumb}" alt="" />` : '';
      const statusClass = entry.status === 'resolved' ? 'good' : (entry.status === 'unclear' ? 'warn' : 'info');
      const canCommit = !!entry.resolvedCardId && entry.status !== 'committed';
      return `<div class="scan-log-entry ${statusClass}">
        ${thumb}
        <div class="scan-log-meta">
          <div class="scan-log-top"><span class="scan-status ${statusClass}">${esc(entry.status)}</span> <span class="muted small">${time}</span></div>
          <div class="scan-log-note">${esc(entry.note || entry.raw || '')}</div>
          ${entry.resolvedCardId ? `<div class="muted small">${esc(entry.resolvedCardId)}</div>` : ''}
        </div>
        <div class="scan-log-actions-row">
          ${canCommit ? `<button class="btn btn-sm" data-scan-commit="${esc(entry.id)}">Commit</button>` : ''}
          <button class="btn btn-sm btn-ghost" data-scan-delete="${esc(entry.id)}">Delete</button>
        </div>
      </div>`;
    }).join('');
  }

  async function commitScanEntry(entryId) {
    const entry = store.scanLog.find(e => e.id === entryId);
    if (!entry || !entry.resolvedCardId) return;
    try {
      await addPrintingById(entry.resolvedCardId, 'scan');
      entry.status = 'committed';
      entry.note = (entry.note || entry.resolvedCardId) + ' (committed)';
      saveStore();
      renderAll();
    } catch (err) {
      entry.status = 'unclear';
      entry.note = `Commit failed: ${err.message}`;
      saveStore();
      renderScanLog();
    }
  }

  // --- trainer items ---
  function renderTrainerItems() {
    if (!store.trainerItems.length) { els.tiList.innerHTML = `<div class="muted small">No trainer items/cards/stadiums tracked yet.</div>`; return; }
    els.tiList.innerHTML = store.trainerItems.map(item => `
      <div class="trainer-item-row">
        <div class="trainer-item-main">
          <strong>${esc(item.name)}</strong>
          <span class="muted small">${esc(item.kind)} ${item.set ? '• '+esc(item.set) : ''} ${item.year ? '• '+esc(item.year) : ''}</span>
        </div>
        <div class="trainer-item-actions">
          <button class="btn btn-sm btn-ghost" data-ti-del="${esc(item.id)}">Remove</button>
        </div>
      </div>`).join('');
  }
  function addTrainerItem() {
    const name = (els.tiName.value||'').trim();
    if (!name) return;
    store.trainerItems.unshift({ id: uid(), name, kind: els.tiKind.value || 'other', qty: 1, note:'', set:(els.tiSet.value||'').trim(), year:'' });
    els.tiName.value = ''; els.tiSet.value='';
    saveStore();
    renderTrainerItems();
  }

  async function searchTrainerCards() {
    const name = (document.getElementById('trainerSearchInput')?.value || '').trim();
    const out = document.getElementById('trainerSearchResults');
    if (!out) return;
    if (!name) { out.innerHTML = ''; return; }
    out.innerHTML = '<div class="muted small">Searching trainers/stadiums...</div>';
    try {
      const results = await fetchJson(`${API}/cards?name=${encodeURIComponent(name)}&category=trainer`);
      const list = Array.isArray(results) ? results.slice(0, 30) : [];
      if (!list.length) { out.innerHTML = '<div class="muted small">No trainer/stadium cards found.</div>'; return; }
      // fetch minimal details for kind/set/year
      const details = await mapLimit(list, 6, async (c) => { try { return await getCardDetail(c.id); } catch { return c; } });
      out.innerHTML = details.map(c => {
        const info = setLabel(c);
        const kind = c.trainerType === 'Stadium' ? 'stadium' : (c.trainerType === 'Tool' ? 'item' : (c.trainerType === 'Item' ? 'item' : 'trainer'));
        const img = c.image ? `${c.image}/low.webp` : '';
        return `<div class="search-card">
          ${img ? `<img class="search-card-img" src="${esc(img)}" alt="" loading="lazy" />` : ''}
          <div class="search-card-meta">
            <div class="search-card-name">${esc(c.name || '')} <span class="muted">#${esc(info.localId)}</span></div>
            <div class="muted small">${esc(c.trainerType || 'Trainer')} • ${esc(info.setName)} • ${esc(info.year)}</div>
          </div>
          <button class="btn btn-sm" data-add-trainer="${esc(c.id)}" data-trainer-name="${esc(c.name||'')}" data-trainer-kind="${esc(kind)}" data-trainer-set="${esc(info.setName)}" data-trainer-year="${esc(info.year)}">Add</button>
        </div>`;
      }).join('');
    } catch (err) {
      out.innerHTML = `<div class="muted small">Search failed: ${esc(err.message)}</div>`;
    }
  }

  // --- export/import ---
  function exportCollection() {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `kanto-collection-${new Date().toISOString().slice(0,10)}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  }
  async function importCollection(file) {
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object' || !parsed.printings) throw new Error('Invalid collection JSON');
    // merge: imported printings overwrite by id, keep existing ones
    store.masterSetMode = !!parsed.masterSetMode;
    store.displayChoices = { ...(parsed.displayChoices||{}), ...(store.displayChoices||{}) };
    store.printings = { ...store.printings, ...(parsed.printings||{}) };
    store.trainerItems = Array.isArray(parsed.trainerItems) ? [...parsed.trainerItems, ...store.trainerItems] : store.trainerItems;
    // dedupe trainer items by id
    const seen = new Set();
    store.trainerItems = store.trainerItems.filter(it => { if (!it.id || seen.has(it.id)) return false; seen.add(it.id); return true; });
    saveStore();
    renderAll();
  }

  function renderShopChecklist() {
    const el = document.getElementById('shopChecklist');
    if (!el) return;
    const q = norm(document.getElementById('shopFilterInput')?.value || '');
    const mode = document.getElementById('shopFilterSelect')?.value || 'missing-gameplay';
    const groups = getGrouped();

    // collect missing items
    const items = [];
    for (const g of groups) {
      for (const v of g.mechVariants) {
        for (const p of v.printings) {
          const owned = isOwnedPrinting(p);
          const masterMissing = store.masterSetMode && owned && variantKeysFor(p).length && !variantKeysFor(p).every(k => !!(p.ownedVariants||{})[k]);
          const gameplayMissing = !v.owned; // whole mech variant missing
          let include = false;
          if (mode === 'all-missing') include = !owned;
          else if (mode === 'missing-master') include = (!owned && (v.owned || store.masterSetMode)) || masterMissing;
          else include = gameplayMissing && !owned; // missing gameplay variants
          if (!include) continue;
          const info = setLabel(p);
          items.push({ g, v, p, info, gameplayMissing, masterMissing });
        }
      }
    }

    const filtered = q ? items.filter(it => norm(it.g.label).includes(q) || norm(it.info.setName).includes(q) || norm(it.p.id).includes(q)) : items;
    if (!filtered.length) {
      el.innerHTML = `<div class="empty-state">No missing cards to show. Search a Pokemon by name to catalog its printings, then missing cards will appear here grouped by set.</div>`;
      return;
    }

    // group by set
    const bySet = new Map();
    for (const it of filtered) {
      const key = it.p.set?.id || it.info.setName || 'unknown';
      if (!bySet.has(key)) bySet.set(key, { key, name: it.info.setName, year: it.info.year, items: [] });
      bySet.get(key).items.push(it);
    }
    const sets = [...bySet.values()].sort((a,b) => String(a.year).localeCompare(String(b.year)) || a.name.localeCompare(b.name));
    for (const s of sets) s.items.sort((a,b) => norm(a.g.name).localeCompare(norm(b.g.name)) || String(a.p.localId).localeCompare(String(b.p.localId), undefined, {numeric:true}));

    el.innerHTML = sets.map(s => `
      <details class="shop-set" open>
        <summary class="shop-set-summary">
          <span class="shop-set-name">${esc(s.name)}</span>
          <span class="muted small">${esc(s.year)} • ${s.items.length} missing</span>
        </summary>
        <div class="shop-set-items">
          ${s.items.map(it => `
            <div class="shop-item">
              <div class="shop-item-main">
                <strong>${esc(it.g.label)}</strong>
                <span class="muted small">#${esc(it.info.localId)} • ${esc(it.v.summary)}</span>
              </div>
              <div class="shop-item-meta muted small">
                ${it.gameplayMissing ? '<span class="badge missing">missing variant</span>' : ''}
                ${it.masterMissing ? '<span class="badge">master variant missing</span>' : ''}
                <button class="link-btn" data-shop-add="${esc(it.p.id)}">Add owned</button>
              </div>
            </div>`).join('')}
        </div>
      </details>`).join('');
  }

  function renderAll() {
    renderSummary();
    renderGuide();
    renderList();
    renderShopChecklist();
    renderScanLog();
    renderTrainerItems();
    els.masterToggle.checked = !!store.masterSetMode;
  }

  // --- screen nav ---
  let returnTo = 'start';
  function openCollection(from) {
    if (from) returnTo = from;
    else returnTo = (els.gameScreen && !els.gameScreen.classList.contains('hidden')) ? 'game' : 'start';
    els.startScreen?.classList.add('hidden');
    els.gameScreen?.classList.add('hidden');
    els.screen?.classList.remove('hidden');
    renderAll();
  }
  function closeCollection() {
    els.screen?.classList.add('hidden');
    if (returnTo === 'game' && els.gameScreen) els.gameScreen.classList.remove('hidden');
    else els.startScreen?.classList.remove('hidden');
  }

  function init() {
    if (!els.screen) return;
    document.querySelectorAll('.collection-tab[data-collection-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.collectionTab;
        document.querySelectorAll('.collection-tab[data-collection-tab]').forEach(b => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.collection-tab-panel').forEach(p => p.classList.toggle('hidden', p.id !== `collectionTab-${tab}`));
      });
    });
    els.openBtn?.addEventListener('click', () => openCollection('start'));
    $('openCollectionGameBtn')?.addEventListener('click', () => openCollection('game'));
    els.backBtn?.addEventListener('click', closeCollection);
    els.masterToggle?.addEventListener('change', () => { store.masterSetMode = !!els.masterToggle.checked; saveStore(); renderAll(); });
    els.exportBtn?.addEventListener('click', exportCollection);
    els.importInput?.addEventListener('change', async (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      try { await importCollection(f); els.searchStatus.textContent = 'Collection imported.'; }
      catch (err) { alert('Import failed: ' + err.message); }
      e.target.value = '';
    });
    els.searchBtn?.addEventListener('click', runSearch);
    els.searchInput?.addEventListener('keydown', (e) => { if (e.key === 'Enter') runSearch(); });
    els.searchResults?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add-id]');
      if (btn) handleAddFromSearch(btn.dataset.addId);
    });
    els.filterInput?.addEventListener('input', renderList);
    els.filterSelect?.addEventListener('change', renderList);
    bindListEvents();
    document.getElementById('shopFilterInput')?.addEventListener('input', renderShopChecklist);
    document.getElementById('shopFilterSelect')?.addEventListener('change', renderShopChecklist);
    document.getElementById('shopChecklist')?.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-shop-add]');
      if (!btn) return;
      try { await addPrintingById(btn.dataset.shopAdd, 'manual', { markOwned: true }); renderAll(); }
      catch (err) { alert('Add failed: ' + err.message); }
    });

    // scan
    els.scanStart?.addEventListener('click', startCamera);
    els.scanStop?.addEventListener('click', stopCamera);
    els.scanCapture?.addEventListener('click', () => captureScan(false));
    els.scanMode?.addEventListener('change', () => {
      if (scanStream) { if (els.scanMode.value === 'auto') startAutoscan(); else stopAutoscan(); }
      els.scanStatus.textContent = els.scanMode.value === 'auto' ? 'Autoscan mode: captures every 3s while camera is on.' : 'Manual mode: use Capture/Scan.';
    });
    els.scanManualResolve?.addEventListener('click', resolveManualScan);
    els.scanManualInput?.addEventListener('keydown', (e) => { if (e.key === 'Enter') resolveManualScan(); });
    els.scanCommitAll?.addEventListener('click', async () => {
      const pending = store.scanLog.filter(e => e.resolvedCardId && e.status !== 'committed');
      for (const e of pending) { await commitScanEntry(e.id); }
    });
    els.scanClearLog?.addEventListener('click', () => { store.scanLog = []; saveStore(); renderScanLog(); });
    els.scanLog?.addEventListener('click', async (e) => {
      const commit = e.target.closest('[data-scan-commit]');
      const del = e.target.closest('[data-scan-delete]');
      if (commit) await commitScanEntry(commit.dataset.scanCommit);
      if (del) { store.scanLog = store.scanLog.filter(x => x.id !== del.dataset.scanDelete); saveStore(); renderScanLog(); }
    });

    // trainer items
    els.tiAdd?.addEventListener('click', addTrainerItem);
    els.tiList?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-ti-del]');
      if (!btn) return;
      store.trainerItems = store.trainerItems.filter(x => x.id !== btn.dataset.tiDel);
      saveStore(); renderTrainerItems();
    });
    document.getElementById('trainerSearchBtn')?.addEventListener('click', searchTrainerCards);
    document.getElementById('trainerSearchInput')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') searchTrainerCards(); });
    document.getElementById('trainerSearchResults')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add-trainer]');
      if (!btn) return;
      store.trainerItems.unshift({ id: uid(), cardId: btn.dataset.addTrainer || '', name: btn.dataset.trainerName || 'Unknown', kind: btn.dataset.trainerKind || 'trainer', qty: 1, note:'', set: btn.dataset.trainerSet || '', year: btn.dataset.trainerYear || '' });
      saveStore(); renderTrainerItems();
      btn.textContent = 'Added';
    });

    // expose for debugging
    window.kantoCollection = { store, openCollection, closeCollection, getGrouped };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
