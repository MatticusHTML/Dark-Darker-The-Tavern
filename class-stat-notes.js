// Per-class explanations shown in the rank-modal popup. Keys must match the
// class names exactly as rendered in each page's .rank-name text.
// Grounded in the actual perks/skills/builds documented on each class page —
// not generic filler.

const CLASS_STAT_NOTES = {

  strength: {
    Barbarian: "The class's whole identity runs through this number — Two-Hander, Executioner, and the entire Heavy Hitter build assume you're already at the top of the Physical Power Bonus curve. Every extra point past 15 is close to free damage, since nothing else on the sheet competes for it.",
    Fighter: "Sits exactly on the Physical Power breakeven point without spending a single extra point — the Shield & Sword and Dual Wield builds both lean on this baseline being \"enough\" so investment can go elsewhere.",
    Bard: "The surprise entry — high enough to make the Combat Bard's rapier swings hit like a real weapon, not a backup option. Most players don't expect a support class to have this much raw power sitting on the sheet already.",
    Ranger: "Sits below the 15-point breakeven on the Physical Power Bonus curve, meaning even a pure bow build is technically under a small damage penalty at base — worth a few extra points before chasing anything else.",
    Druid: "Mostly irrelevant unless you're running the Bear build, where it's the literal damage stat behind Swipe and Bash. For the Nature Caster or Panther builds, this number barely matters.",
    Cleric: "Below the breakeven line, and it shows on the Battle Cleric build specifically — Blunt Weapon Mastery's mace bonus is fighting an uphill battle without a few points invested here first.",
    Warlock: "Low enough that the Demon Form build leans on Blood Pact's flat health and armor bonuses rather than raw hitting power — this class was never going to out-damage a dedicated melee build through Strength alone.",
    Sorcerer: "Essentially irrelevant — nothing in any Sorcerer build touches physical damage, and every point here is a point not going toward Will or Knowledge.",
    Rogue: "Deliberately low — this class's whole plan is avoiding the kind of extended trades where raw Physical Power would matter, leaning on positioning and poison instead.",
    Wizard: "The lowest in the game, and it's not close — this class was never meant to swing a weapon, and the number reflects it."
  },

  vigor: {
    Barbarian: "The highest health pool in the game before a single point is spent, and the Juggernaut Tank build spends more on top of it — Iron Will and Robust stack directly onto an already-massive base.",
    Fighter: "Clears the Health Recovery Bonus breakeven with zero investment, matching the same \"flat 15, no wrong stat\" story that runs through this class's whole sheet.",
    Warlock: "High for a caster, and it matters — Blood Pact's Demon Form costs health every second it's active, so starting with more of it buys real time in that form.",
    Cleric: "Solid but unremarkable — this class leans on healing itself back up rather than starting with a bigger buffer, which fits the Pure Healer identity more than a raw stat investment would.",
    Druid: "Middling on its own, but the Bear form's +50% max health bonus multiplies whatever base you're bringing into it — worth a few extra points specifically to make that multiplier count for more.",
    Bard: "Enough to not feel fragile, without being a priority — every build on this class's page spends its stat points on Knowledge or Dexterity instead.",
    Ranger: "Below the breakeven, and worth noting given how squishy a bow build already feels — a few points here go further than they look on a class this exposed.",
    Sorcerer: "Low, and deliberately spent elsewhere — the Berserker Burst build specifically recommends extra Vigor investment to offset how much health that build burns through on its own.",
    Wizard: "About as low as it gets, and the Glass Cannon build makes it worse on purpose by trading more of it away for power — this class lives or dies on never getting hit in the first place.",
    Rogue: "The lowest in the game — the entire class is built on the idea that you're not supposed to be in a position to take damage at all."
  },

  agility: {
    Rogue: "Highest in the game, and every build on this class leans on it — Ambush, Creep, and the whole Stealth Assassin identity assume you're already faster than whatever's chasing you.",
    Ranger: "Second-highest, and it's not a coincidence — kiting only works if you can actually out-run what you just shot, which is the entire point of the class.",
    Fighter: "Clears the Action Speed Rating breakeven at zero cost, same story as every other stat on this flat-15 sheet.",
    Wizard: "Surprisingly high for a caster, and it matters more than people expect — this is most of what keeps a Glass Cannon build alive long enough to land a second cast.",
    Warlock: "Enough to reposition between spell casts without feeling rooted, though nothing on this class's page specifically depends on it.",
    Barbarian: "Below average, and it's the class's one real physical weakness — the wiki calls out slow movement explicitly, and this number is why.",
    Bard: "Middling, and mostly there to support Dancing Feet's move speed bonus on the Debuff & Control build rather than being a priority on its own.",
    Cleric: "Low, and it's part of why the class isn't built to chase anyone down — Cleric wins fights by outlasting or out-healing, not by closing distance.",
    Druid: "Unremarkable in human form, but almost irrelevant once shapeshifted — Panther's own kit provides its speed bonus regardless of this base number.",
    Sorcerer: "The lowest in the game, and Apex of Sorcery leans directly into it — a build willing to drop to 1% move speed anyway doesn't lose much by starting near the bottom."
  },

  dexterity: {
    Rogue: "Tied for the highest in the game, feeding directly into the class's whole \"fastest hands in the dungeon\" identity — equip speed, action speed, all of it.",
    Bard: "Tied for highest, and the reason the Combat Bard build works at all — this is the stat that makes swapping between instrument and rapier feel instant instead of clumsy.",
    Sorcerer: "High for a caster, and it quietly supports spell casting speed across every build on the class's page without needing a dedicated perk to make it matter.",
    Ranger: "High, and directly responsible for how fast this class can actually fire — every build benefits, even the ones that list something else as primary.",
    Wizard: "Solid, and part of why this class isn't quite as helpless up close as the stat sheet otherwise suggests — enough Dexterity to at least get a weapon swap off.",
    Fighter: "Clears the breakeven with no investment, same flat-15 story as the rest of this class's sheet.",
    Warlock: "Enough to keep up with weapon swaps between spells, without being anything the class's builds specifically chase.",
    Cleric: "A little behind, and it shows in how deliberate the Battle Cleric build has to be about closing distance before swinging.",
    Barbarian: "Low, and it's a real contributor to why this class feels slow to actually start swinging, even before movement speed comes into it.",
    Druid: "Unremarkable in human form; largely irrelevant once shapeshifted, since Bear and Panther's attack speed comes from their form, not this base number."
  },

  will: {
    Sorcerer: "Highest in the game, and it's the entire class in one number — every build on this page lists it as the top priority, no exceptions.",
    Cleric: "Second-highest, and it powers both halves of the class at once — healing output and divine damage both scale off the same number here.",
    Warlock: "High enough to make every build on the class's page viable at once — Demon Form, Curse Casting, and Vampiric Drain all draw from the same well.",
    Wizard: "Strong, though secondary to Knowledge for this specific class — Will still feeds the Fire Specialist and Chain Lightning builds' raw damage output underneath the surface.",
    Barbarian: "Higher than most people expect from a melee class, and it's exactly why Iron Will's magic resistance bonus is worth taking on the Juggernaut Tank build instead of ignoring magic entirely.",
    Druid: "Tied for the same number as Barbarian, and it's the backbone of the Nature Caster build's healing output specifically.",
    Fighter: "Clears the Buff Duration breakeven with zero investment — not a priority for any build on the page, but not a dead stat either.",
    Bard: "Low, and it's the one real gap in an otherwise well-rounded stat sheet — this class was never meant to hit hard with magic, only to buff and debuff around it.",
    Rogue: "Essentially irrelevant — nothing about this class's identity touches magic in either direction.",
    Ranger: "Tied for the bottom, and it's exactly why the Strength page has to remind Ranger builds not to dump every non-Dexterity stat — Will genuinely doesn't matter here, but that's the exception, not the rule."
  },

  knowledge: {
    Wizard: "Highest in the game by five clear points, and it's the whole reason the class exists — every build on the page treats it as the unquestioned top priority.",
    Cleric: "Part of the four-way tie at the top, and it directly funds how many prayers and heals this class can actually carry into a run.",
    Druid: "Tied at the top, and it's specifically what makes the Nature Caster build viable — more spell memory means more of the healing kit stays available mid-fight.",
    Bard: "Tied at the top, and it's the other half of what makes Bard function — Memory Capacity here is directly what determines how many songs you can carry.",
    Sorcerer: "Tied at the top, and it pairs with the class's even-higher Will to make every build's spellcasting genuinely fast, not just powerful.",
    Fighter: "Clears the Spell Casting Speed breakeven at zero cost — meaningless for this class specifically, since Fighter doesn't cast spells at all, but the number is there regardless.",
    Warlock: "Enough to keep curses and dark spells cycling at a reasonable pace, without this class ever needing to prioritize it directly.",
    Ranger: "Below the breakeven — irrelevant to a class with no spellcasting kit to speak of, similar to Fighter's situation.",
    Rogue: "Essentially unused — nothing on this class's kit touches spellcasting in any build.",
    Barbarian: "The lowest in the game by a wide margin, and it's not a flaw — this class was never going to cast a spell, and the number just reflects that honestly."
  },

  resourcefulness: {
    Rogue: "Highest in the game, and it's the quiet backbone of the class — faster interactions, faster cooldowns on Caltrops and Smoke Pot, all of it traces back here.",
    Ranger: "Second-highest, and directly why this class can set traps and light campfires faster than anyone else in the dungeon.",
    Druid: "High for a caster, and it's the literal damage stat behind Chicken's Insect Predation heal — one of the few places on the whole sheet where Resourcefulness is a damage number, not just a speed one.",
    Fighter: "Clears the Cooldown Reduction breakeven with no investment, consistent with the rest of this class's flat-15 sheet.",
    Bard: "Solid, and it's the dominant half of Interaction Speed alongside Dexterity — this is what makes swapping instruments feel fast rather than clumsy.",
    Wizard: "Middling, and mostly relevant through Meditation's mana recovery on the Glass Cannon build rather than being a build-defining number on its own.",
    Warlock: "Enough to keep skills like Blow of Corruption and Exploitation Strike cycling reasonably, without this class ever treating it as a priority.",
    Barbarian: "Low, and it's part of why this class's interaction speed feels sluggish even outside of combat — matches the general \"slow but powerful\" theme running through the whole sheet.",
    Cleric: "Unremarkable, and not something any build on the class's page specifically chases — Will does the heavy lifting instead.",
    Sorcerer: "Low, and irrelevant to every build on the page — Will and Knowledge do all the real work for this class."
  }

};
