// static (non-cycling) class portrait for individual class pages (ranger.html, etc.) —
// picks one of the two gender variants at random on load and holds it.
// each class page just needs: <div class="hero-art" data-class="Ranger"><img alt=""></div>
const CLASS_PORTRAITS = {
  Barbarian: ['C_Barbarian_M.png', 'C_Barbarian_FM.png'],
  Bard:      ['C_Bard_M.png', 'C_Bard_FM.png'],
  Cleric:    ['C_Cleric_M.png', 'C_Cleric_FM.png'],
  Druid:     ['C_Druid_M.png', 'C_Druid_FM.png'],
  Fighter:   ['C_Fighter_M.png', 'C_Fighter_FM.png'],
  Ranger:    ['C_Ranger_M.png', 'C_Ranger_FM.png'],
  Rogue:     ['C_Rogue_M.png', 'C_Rogue_FM.png'],
  Sorcerer:  ['C_Sorcerer_M.png', 'C_Sorcerer_Fm.png'],
  Warlock:   ['C_Warlock_M.png', 'C_Warlock_FM.png'],
  Wizard:    ['C_Wizard_M.png', 'C_Wizard_FM.png'],
};

document.addEventListener('DOMContentLoaded', () => {
  const el = document.querySelector('.hero-art[data-class]');
  if (!el) return;
  const img = el.querySelector('img');
  const files = CLASS_PORTRAITS[el.dataset.class];
  if (!img || !files) return;

  img.src = 'assets/images/hero-slideshow/' + files[Math.floor(Math.random() * files.length)];
  void img.offsetWidth; // force layout so the fade-in transition actually runs
  img.classList.add('visible');
});
