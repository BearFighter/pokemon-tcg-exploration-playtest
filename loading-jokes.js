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
  let i = Math.floor(Math.random() * jokes.length);
  function tick() {
    const node = el();
    if (!node) return;
    // stop rotating once gate is hidden
    const gate = document.getElementById('startLoadingGate');
    if (gate && gate.classList.contains('hidden')) return;
    node.textContent = jokes[i % jokes.length];
    i++;
    setTimeout(tick, 2200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick);
  else tick();
})();
