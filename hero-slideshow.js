const HERO_ART_IMAGES = [
  'assets/images/hero-slideshow/C_Barbarian_FM.png',
  'assets/images/hero-slideshow/C_Barbarian_M.png',
  'assets/images/hero-slideshow/C_Bard_FM.png',
  'assets/images/hero-slideshow/C_Bard_M.png',
  'assets/images/hero-slideshow/C_Cleric_FM.png',
  'assets/images/hero-slideshow/C_Cleric_M.png',
  'assets/images/hero-slideshow/C_Druid_FM.png',
  'assets/images/hero-slideshow/C_Druid_M.png',
  'assets/images/hero-slideshow/C_Fighter_FM.png',
  'assets/images/hero-slideshow/C_Fighter_M.png',
  'assets/images/hero-slideshow/C_Ranger_FM.png',
  'assets/images/hero-slideshow/C_Ranger_M.png',
  'assets/images/hero-slideshow/C_Rogue_FM.png',
  'assets/images/hero-slideshow/C_Rogue_M.png',
  'assets/images/hero-slideshow/C_Sorcerer_Fm.png',
  'assets/images/hero-slideshow/C_Sorcerer_M.png',
  'assets/images/hero-slideshow/C_Warlock_FM.png',
  'assets/images/hero-slideshow/C_Warlock_M.png',
  'assets/images/hero-slideshow/C_Wizard_FM.png',
  'assets/images/hero-slideshow/C_Wizard_M.png',
];

const FADE_IN_MS = 1000;
const HOLD_MS = 5000;
const FADE_OUT_MS = 1000;
const CYCLE_MS = FADE_IN_MS + HOLD_MS + FADE_OUT_MS;

document.addEventListener('DOMContentLoaded', () => {
  const img = document.getElementById('heroArtImg');
  if (!img || HERO_ART_IMAGES.length === 0) return;

  function pickRandom(exclude) {
    if (HERO_ART_IMAGES.length === 1) return HERO_ART_IMAGES[0];
    let choice;
    do {
      choice = HERO_ART_IMAGES[Math.floor(Math.random() * HERO_ART_IMAGES.length)];
    } while (choice === exclude);
    return choice;
  }

  let current = pickRandom(null);
  let next = pickRandom(current);
  new Image().src = next; // warm the cache for the first swap

  function showCurrent() {
    img.src = current;
    // start fetching the following image now, so it's cached long before its turn
    new Image().src = next;

    img.classList.remove('visible');
    // force layout so the browser registers opacity:0 before we transition to 1
    void img.offsetWidth;
    img.classList.add('visible');

    setTimeout(() => img.classList.remove('visible'), FADE_IN_MS + HOLD_MS);
    setTimeout(() => {
      current = next;
      next = pickRandom(current);
      showCurrent();
    }, CYCLE_MS);
  }

  showCurrent();
});
