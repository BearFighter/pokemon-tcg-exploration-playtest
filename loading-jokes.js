(() => {
  const jokes = [
    "Sleeving Miltanks...",
    "Herding Clefairies...",
    "Waking up Snorlax...",
    "Untangling Tangela...",
    "Polishing Poké Balls...",
    "Charging Pikachus...",
    "Convincing Psyduck it's fine...",
    "Feeding Magikarp (again)...",
    "Negotiating with Team Rocket...",
    "Teaching Meowth Pay Day...",
    "Finding Misty's bike...",
    "Watering Oddish...",
    "Unscrambling Unown...",
    "Buffing Machamp...",
    "Cooling down Charizard...",
    "Digging with Diglett...",
    "Counting Geodude pebbles...",
    "Combing Eevee's hair...",
    "Reattaching Cubone's helmet...",
    "Asking Jigglypuff not to sing...",
    "Catching Butterfree feelings...",
    "Sticking Gloom's flower back on...",
    "Hyping up Farfetch'd...",
    "Untying Ekans (it's a knot now)...",
    "Explaining type matchups to Brock...",
    "Telling Onix to squeeze in...",
    "Refilling Potion bottles...",
    "Looking for the card in the tall grass...",
    "Shuffling the deck (for real this time)...",
    "Pretending MissingNo. isn't there..."
  ];
  const el = () => document.getElementById('startLoadingText');
  const gate = () => document.getElementById('startLoadingGate');
  const fill = () => document.getElementById('startLoadingFill');
  const detail = () => document.getElementById('startLoadingDetail');
  let i = Math.floor(Math.random() * jokes.length);
  let creep = 8;

  function tick() {
    const g = gate();
    if (g && g.classList.contains('hidden')) return;
    const node = el();
    if (node) node.textContent = jokes[i % jokes.length];
    i++;
    setTimeout(tick, 6000);
  }

  // Slow visual creep so the bar never looks dead during long downloads.
  function creepTick() {
    const g = gate();
    if (g && g.classList.contains('hidden')) return;
    const f = fill();
    if (f) {
      const current = parseFloat(f.style.width) || 0;
      if (current < 92) {
        creep = Math.min(92, Math.max(creep, current) + 0.8);
        if (creep > current) f.style.width = creep.toFixed(1) + '%';
      }
    }
    const d = detail();
    if (d && (!d.textContent || d.textContent.trim() === 'Please wait' || d.textContent.trim() === '0%')) {
      d.textContent = 'Downloading board assets...';
    }
    setTimeout(creepTick, 700);
  }

  function start() { tick(); creepTick(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
