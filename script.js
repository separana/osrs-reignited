const BUILTIN_GOALS = [
  // ☕ 5-10 MIN MICRO-SESSIES
  {
    id: 'm1', cat: 'clue', time: 'micro', mobileOk: true, warmup: 1,
    title: '1x Hespori + Farming Contract',
    desc: '5 minuten werk in de Farming Guild voor Bottomless Compost Bucket kans & zaadpakket.',
    icon: 'https://oldschool.runescape.wiki/images/Bottomless_compost_bucket_detail.png',
    gear: 'Melee wapen + Spade + Seed Dibber + Secateurs',
    spellbook: 'Standard',
    teleport: 'Skills Necklace / Maxed POH Jewellery Box → Farming Guild',
    mobileTip: 'Pak meteen een nieuw contract bij Guildmaster Jane voordat je weggaat.',
    wiki: 'https://oldschool.runescape.wiki/w/Hespori'
  },
  {
    id: 'm2', cat: 'skill', time: 'micro', mobileOk: true, warmup: 1,
    title: 'GE Micro-Sessie: 150 Potions / Superglass Make',
    desc: 'Snelle bankstanding-ronde vanuit de Grand Exchange zonder reistijd.',
    icon: 'https://oldschool.runescape.wiki/images/Super_combat_potion(4)_detail.png',
    gear: 'Graceful / Skilling ring',
    spellbook: 'Lunars (Superglass Make) of Standard',
    teleport: 'Ring of Wealth / POH → Grand Exchange',
    mobileTip: 'Stel je Bank Withdraw-X in op 14 zodat elke inventaris maar 2 tikken kost.',
    wiki: 'https://oldschool.runescape.wiki/w/Herblore_training'
  },
  {
    id: 'm3', cat: 'clue', time: 'micro', mobileOk: true, warmup: 1,
    title: 'Tears of Guthix + Birdhouse Run',
    desc: 'Gratis XP in je laagste skill gevolgd door 4 Birdhouses op Fossil Island.',
    icon: 'https://oldschool.runescape.wiki/images/Tears_of_Guthix_icon.png',
    gear: '4x Clockwork + Logs + Chisel + Hammer + Hop seeds',
    spellbook: 'Standard',
    teleport: 'Games Necklace (Tears) → Digsite Pendant (Fossil Island)',
    mobileTip: 'Doe eerst Tears of Guthix zolang je Quest Cape-tijd maximaal is!',
    wiki: 'https://oldschool.runescape.wiki/w/Tears_of_Guthix'
  },

  // 🧭 QUESTS & 2025/2026 CATCH-UP
  {
    id: 'q1', cat: 'quest', time: 'short', mobileOk: true, warmup: 1,
    title: 'Quest Catch-up: The Graveyard',
    desc: 'Korte, sfeervolle nieuwere quest om je Quest Point Cape weer een stap dichterbij te brengen.',
    icon: 'https://oldschool.runescape.wiki/images/Quest_point_icon.png',
    gear: 'Graceful + eenvoudig melee wapen',
    spellbook: 'Standard',
    teleport: 'POH Portal Nexus / Fairy Ring',
    mobileTip: 'Gebruik de ingebouwde OSRS Mobile Quest Helper-highlights op je minimap.',
    wiki: 'https://oldschool.runescape.wiki/w/Quests'
  },
  {
    id: 'q2', cat: 'quest', time: 'medium', mobileOk: true, warmup: 1,
    title: 'Quest Catch-up: The Red Reef',
    desc: 'Verken deze recente quest en ontdek nieuwe locaties zonder zware tick-perfect gevechten.',
    icon: 'https://oldschool.runescape.wiki/images/Quest_point_cape_detail.png',
    gear: 'Stamina potions + lichte tribrid of melee setup',
    spellbook: 'Standard',
    teleport: 'POH Portal Nexus',
    mobileTip: 'Zet Tap-to-Drop uit tijdens puzzels zodat je geen quest-items per ongeluk dropt.',
    wiki: 'https://oldschool.runescape.wiki/w/Quests'
  },
  {
    id: 'q3', cat: 'quest', time: 'medium', mobileOk: true, warmup: 2,
    title: 'Quest Catch-up: Blood Moon Rises',
    desc: 'Duik terug in de Varlamore / Moon-verhaallijn voor een meeslepend avontuur.',
    icon: 'https://oldschool.runescape.wiki/images/Blood_moon_helm_detail.png',
    gear: 'Melee setup met goede slash/crush defense + food',
    spellbook: 'Standard / Arceuus',
    teleport: 'Civitas illa Fortis / Quetzal whistle',
    mobileTip: 'Zoom iets verder uit op je touchscreen om vloer-patronen tijdens het gevecht vroeg te zien.',
    wiki: 'https://oldschool.runescape.wiki/w/Blood_Moon_Rises'
  },
  {
    id: 'q4', cat: 'quest', time: 'medium', mobileOk: true, warmup: 1,
    title: 'Sailing: Barracuda Trial & Haven-contract',
    desc: 'Stuur je schip door een Barracuda Trial en pak een snelle Sailing-mijlpaal mee.',
    icon: 'https://oldschool.runescape.wiki/images/Sailing_icon.png',
    gear: 'Graceful / scheepsuitrusting + repair kits',
    spellbook: 'Standard',
    teleport: 'Port Sarim / Pandemonium haven',
    mobileTip: 'Gebruik langere tikken vooruit op open water om soepel bij te sturen op mobile.',
    wiki: 'https://oldschool.runescape.wiki/w/Sailing'
  },

  // ⚔️ BOSSING (MOBILE-FRIENDLY & 0-KC JAGER)
  {
    id: 'b1', cat: 'boss', time: 'short', mobileOk: true, warmup: 1, petId: 'mole',
    title: '10x Giant Mole (Falador Park)',
    desc: 'Ideale opwarmer om terug in het ritme te komen, met kans op Mole Slippers & Baby Mole pet.',
    icon: 'https://oldschool.runescape.wiki/images/Baby_mole_detail.png',
    gearKey: 'tbow',
    gear: 'Dharok of Fang + Falador Shield 3/4',
    spellbook: 'Standard / Arceuus (Thralls)',
    teleport: 'Falador Park (Ring of Wealth)',
    mobileTip: 'De Falador Shield-pijl wijst exact waar hij naartoe graaft — super ontspannen op gsm.',
    wiki: 'https://oldschool.runescape.wiki/w/Giant_Mole/Strategies'
  },
  {
    id: 'b2', cat: 'boss', time: 'short', mobileOk: true, warmup: 1,
    title: '5x Barrows Chests',
    desc: 'Klassieke, stressvrije runs met snelle trips via je POH.',
    icon: 'https://oldschool.runescape.wiki/images/Barrows_icon.png',
    gearKey: 'shadow',
    gear: 'Trident / Sang Staff + Strange Old Lockpick',
    spellbook: 'Arceuus (Barrows Teleport)',
    teleport: 'POH Barrows Portal + Ornate Rejuvenation Pool',
    mobileTip: 'Met sterke magic gear smelt elke broer in 2–3 hits; nauwelijks prayer switches nodig.',
    wiki: 'https://oldschool.runescape.wiki/w/Barrows/Strategies'
  },
  {
    id: 'b3', cat: 'boss', time: 'short', mobileOk: true, warmup: 1, petId: 'scurrius',
    title: '10x Scurrius (The Rat King)',
    desc: 'De beste boss om prayer switches en movement weer in je vingers te krijgen na een pauze.',
    icon: 'https://oldschool.runescape.wiki/images/Scurrius_pet_detail.png',
    gearKey: 'scythe',
    gear: 'Bone Mace / Fang + Bandos',
    spellbook: 'Arceuus (Thralls)',
    teleport: 'Varrock Square → Riool ingang',
    mobileTip: 'Zet NPC Highlight aan in OSRS Mobile zodat de kleine ratten direct opvallen.',
    wiki: 'https://oldschool.runescape.wiki/w/Scurrius/Strategies'
  },
  {
    id: 'b4', cat: 'boss', time: 'medium', mobileOk: true, warmup: 2,
    title: '5x Perilous Moons (Lunar Chests)',
    desc: 'Geen eigen potions of food nodig — maak je supplies ter plekke en open 5 Lunar Chests.',
    icon: 'https://oldschool.runescape.wiki/images/Lunar_chest.png',
    gearKey: 'scythe',
    gear: 'Bandos + Fang / Macuahuitl (Slash, Stab & Crush)',
    spellbook: 'Standard',
    teleport: 'Quetzal naar Cam Torum',
    mobileTip: 'Zet True Tile aan in Mobile settings zodat je exact in de oplichtende cirkel staat.',
    wiki: 'https://oldschool.runescape.wiki/w/Moons_of_Peril/Strategies'
  },
  {
    id: 'b5', cat: 'boss', time: 'medium', mobileOk: true, warmup: 2, petId: 'vorki',
    title: '10x Vorkath (Relaxed Ranged)',
    desc: 'Constante winst en spier-geheugen opfrissen zonder ingewikkelde Woox-walk.',
    icon: 'https://oldschool.runescape.wiki/images/Vorki_detail.png',
    gearKey: 'tbow',
    gear: 'Dragon Hunter Crossbow + Salve Amulet (ei)',
    spellbook: 'Standard (Crumble Undead)',
    teleport: 'POH Lunar Isle Portal → Kick off island',
    mobileTip: 'Zet Run uit tijdens de acid-fase en tik gewoon rustig heen en weer over een rechte lijn.',
    wiki: 'https://oldschool.runescape.wiki/w/Vorkath/Strategies'
  },
  {
    id: 'b6', cat: 'boss', time: 'medium', mobileOk: true, warmup: 2, petId: 'kraken',
    title: '15x Kraken (Slayer Task / Chill)',
    desc: 'Maximale ontspanning op touchscreen met kans op Trident & Kraken pet.',
    icon: 'https://oldschool.runescape.wiki/images/Pet_kraken_detail.png',
    gearKey: 'shadow',
    gear: 'Sanguinesti / Trident + Virtus / Ancestral',
    spellbook: 'Standard (Fishing Explosives)',
    teleport: 'POH Fairy Ring (A-K-Q)',
    mobileTip: 'Gebruik Fishing Explosives op de grote draaikolk zodat je niet alle 4 tentakels hoeft aan te tikken.',
    wiki: 'https://oldschool.runescape.wiki/w/Kraken/Strategies'
  },
  {
    id: 'b9', cat: 'zerokc', time: 'medium', mobileOk: true, warmup: 2,
    title: '🆕 0-KC Jager: 5x Royal Titans (Fire & Ice)',
    desc: 'Nieuwe duo/solo titanen-bosses met geweldige prayer-scroll upgrades en sterke mobile-leesbaarheid.',
    icon: 'https://oldschool.runescape.wiki/images/Bran_detail.png',
    gearKey: 'scythe',
    gear: 'Hybrid Melee/Ranged (Bandos + Bowfa/Blowpipe)',
    spellbook: 'Standard (Fire & Water spells voor muren)',
    teleport: 'Giants\' Plateau / POH Fairy Ring',
    mobileTip: 'Gebruik de elementaire spreuken op de ijs-/vuurmuren voor gratis extra schade.',
    wiki: 'https://oldschool.runescape.wiki/w/Royal_Titans'
  },
  {
    id: 'b10', cat: 'zerokc', time: 'medium', mobileOk: true, warmup: 2,
    title: '🆕 0-KC Jager: 5x The Hueycoatl (Varlamore)',
    desc: 'Slangendraak-boss in Varlamore die ideaal is om rustig op je gsm te leren kennen.',
    icon: 'https://oldschool.runescape.wiki/images/Huberte_detail.png',
    gearKey: 'scythe',
    gear: 'Crush melee setup (Inquisitor / Bandos + Bludgeon/Mace)',
    spellbook: 'Standard / Arceuus',
    teleport: 'Quetzal naar Ralos\' Rise',
    mobileTip: 'Volg de oplichtende tegels en bid op tijd tegen de projectielen.',
    wiki: 'https://oldschool.runescape.wiki/w/The_Hueycoatl'
  },
  {
    id: 'b11', cat: 'zerokc', time: 'short', mobileOk: true, warmup: 1,
    title: '🆕 0-KC Jager: 8x Amoxliatl (Frost Nagua)',
    desc: 'Snelle, ritmische Varlamore-boss zonder ingewikkelde gear-switches.',
    icon: 'https://oldschool.runescape.wiki/images/Moxi_detail.png',
    gearKey: 'scythe',
    gear: 'Dual Macuahuitl / Fang + Bandos',
    spellbook: 'Standard',
    teleport: 'Quetzal → Twilight Temple',
    mobileTip: 'Stap één tegel opzij zodra de ijskristallen onder je verschijnen.',
    wiki: 'https://oldschool.runescape.wiki/w/Amoxliatl'
  },

  // BOSSING (PC / END-GAME MODUS)
  {
    id: 'b7', cat: 'boss', time: 'medium', mobileOk: false, warmup: 3,
    title: '1x Tombs of Amascut (Normal/Expert)',
    desc: 'Haal je Tumeken\'s Shadow en Fang van stal voor een volledige ToA-run.',
    icon: 'https://oldschool.runescape.wiki/images/Tumeken%27s_shadow_detail.png',
    gearKey: 'shadow',
    gear: 'Tumeken\'s Shadow + Twisted Bow + Osmumten\'s Fang',
    spellbook: 'Arceuus (Thralls)',
    teleport: 'POH Fairy Ring (A-K-P) of Pharoah\'s Sceptre',
    mobileTip: 'Aanbevolen op PC met RuneLite ToA-plugin voor puzzels en Warden-insanity.',
    wiki: 'https://oldschool.runescape.wiki/w/Tombs_of_Amascut/Strategies'
  },
  {
    id: 'b8', cat: 'boss', time: 'long', mobileOk: false, warmup: 3,
    title: 'The Fractured Archive (Raid 4 Verkenning)',
    desc: 'Duik in de vierde raid van OSRS voor nieuwe mechanieken en end-game loot.',
    icon: 'https://oldschool.runescape.wiki/images/Scythe_of_vitur_detail.png',
    gearKey: 'scythe',
    gear: 'Max Tribrid (Shadow / Tbow / Scythe)',
    spellbook: 'Arceuus (Thralls & Death Charge)',
    teleport: 'Raid lobby teleport',
    mobileTip: 'Speel dit op PC voor F-keys en snelle gear-switches.',
    wiki: 'https://oldschool.runescape.wiki/w/Raids'
  },

  // 🌿 SKILLING (MOBILE-FRIENDLY)
  {
    id: 's1', cat: 'skill', time: 'short', mobileOk: true, warmup: 1, petId: 'herbi',
    title: 'Herbiboar Jacht (25 vangsten)',
    desc: 'Actieve maar super ontspannen Hunter-ronde op Fossil Island met kans op Herbi pet.',
    icon: 'https://oldschool.runescape.wiki/images/Herbi_detail.png',
    gear: 'Graceful + Magic Secateurs + Herb Sack + Stamina potions',
    spellbook: 'Standard',
    teleport: 'Digsite Pendant → Fossil Island Mushroom Meadow',
    mobileTip: 'OSRS Mobile heeft ingebouwde Herbiboar trail-highlights — je hoeft alleen de groene sporen te volgen.',
    wiki: 'https://oldschool.runescape.wiki/w/Herbiboar'
  },
  {
    id: 's2', cat: 'skill', time: 'short', mobileOk: true, warmup: 1, petId: 'tempor',
    title: '3x Tempoross Runs (Solo of Mass)',
    desc: 'Snelle Fishing-minigame met beloningspunten voor de Spirit Angler & Fish Barrel.',
    icon: 'https://oldschool.runescape.wiki/images/Tiny_tempor_detail.png',
    gear: 'Crystal Harpoon / Dragon Harpoon + Spirit Angler',
    spellbook: 'Standard',
    teleport: 'Al Kharid → Boot naar Tempoross Cove',
    mobileTip: 'Gebruik grote tikzones op de harpoonfish-spots voor ontspannen runs.',
    wiki: 'https://oldschool.runescape.wiki/w/Tempoross/Strategies'
  },
  {
    id: 's3', cat: 'skill', time: 'medium', mobileOk: true, warmup: 1,
    title: 'Guardians of the Rift (4 potjes)',
    desc: 'Ritme pakken in Runecrafting zonder saaie bank-runs, met kans op Abyssal Protector.',
    icon: 'https://oldschool.runescape.wiki/images/Abyssal_protector_detail.png',
    gear: 'Raiments of the Eye + Varrock Armour + Colossal Pouch',
    spellbook: 'Lunars (NPC Contact om pouches te repareren)',
    teleport: 'Minigame Group Teleport → Guardians of the Rift',
    mobileTip: 'Met een Colossal Pouch hoef je maar één icoontje aan te tikken om al je essence te vullen/legen.',
    wiki: 'https://oldschool.runescape.wiki/w/Guardians_of_the_Rift/Strategies'
  },
  {
    id: 's4', cat: 'skill', time: 'short', mobileOk: true, warmup: 1,
    title: 'AFK Sessie: Karambwans of Redwoods (30 min)',
    desc: 'Ideaal tijdens een serie of podcast: 1 tik per 3–4 minuten pure vooruitgang.',
    icon: 'https://oldschool.runescape.wiki/images/Raw_karambwan_detail.png',
    gear: 'Fish Barrel + Karambwan Vessel (of Dragon/Crystal Axe)',
    spellbook: 'Standard',
    teleport: 'POH Fairy Ring (D-K-P) of Woodcutting Guild',
    mobileTip: 'Gebruik de Fish Barrel om 54 Karambwans per trip te vangen zonder vaak te banken.',
    wiki: 'https://oldschool.runescape.wiki/w/Raw_karambwan'
  },
  {
    id: 's5', cat: 'skill', time: 'short', mobileOk: true, warmup: 1,
    title: 'Mastering Mixology (20 min Herblore Minigame)',
    desc: 'Haal meer XP per herb in Aldarin en spaar punten voor de Prescription Goggles & Potion Storage.',
    icon: 'https://oldschool.runescape.wiki/images/Prescription_goggles_detail.png',
    gear: 'Graceful + Mox/Aga/Lye paste in hopper',
    spellbook: 'Standard',
    teleport: 'Quetzal naar Aldarin',
    mobileTip: 'Tik op de gekleurde hendels zodra de machine oplicht voor bonuspunten.',
    wiki: 'https://oldschool.runescape.wiki/w/Mastering_Mixology'
  },

  // 📜 CLUES & COLLECTION LOG
  {
    id: 'c2', cat: 'clue', time: 'short', mobileOk: true, warmup: 1,
    title: 'Los 2 Hard of Elite Clue Scrolls op',
    desc: 'Ruim die opgestapelde Clue Scroll in je bank op en jaag op unieke ornament kits.',
    icon: 'https://oldschool.runescape.wiki/images/Clue_scroll_(elite)_detail.png',
    gear: 'Graceful + Maxed POH Jewellery Box / Fairy Ring + Spade',
    spellbook: 'Standard / Arceuus',
    teleport: 'POH Portal Nexus',
    mobileTip: 'Zet de ingebouwde OSRS Mobile Clue Helper aan: puzzeldozen en graafplekken worden vanzelf gemarkeerd!',
    wiki: 'https://oldschool.runescape.wiki/w/Treasure_Trails'
  }
];

const PET_CATALOG = [
  { id: 'mole', name: 'Baby Mole', icon: 'https://oldschool.runescape.wiki/images/Baby_mole_detail.png', goalId: 'b1' },
  { id: 'scurrius', name: 'Scurry', icon: 'https://oldschool.runescape.wiki/images/Scurrius_pet_detail.png', goalId: 'b3' },
  { id: 'vorki', name: 'Vorki', icon: 'https://oldschool.runescape.wiki/images/Vorki_detail.png', goalId: 'b5' },
  { id: 'kraken', name: 'Pet Kraken', icon: 'https://oldschool.runescape.wiki/images/Pet_kraken_detail.png', goalId: 'b6' },
  { id: 'herbi', name: 'Herbi', icon: 'https://oldschool.runescape.wiki/images/Herbi_detail.png', goalId: 's1' },
  { id: 'tempor', name: 'Tiny Tempor', icon: 'https://oldschool.runescape.wiki/images/Tiny_tempor_detail.png', goalId: 's2' },
  { id: 'tumeken', name: 'Tumeken\'s Guardian', icon: 'https://oldschool.runescape.wiki/images/Tumeken%27s_guardian_detail.png', goalId: 'b7' },
  { id: 'bran', name: 'Bran (Titans)', icon: 'https://oldschool.runescape.wiki/images/Bran_detail.png', goalId: 'b9' },
  { id: 'huberte', name: 'Huberte', icon: 'https://oldschool.runescape.wiki/images/Huberte_detail.png', goalId: 'b10' }
];

const SLAYER_GUIDE = {
  'hellhounds': { mode: '✅ Mobile AFK', tip: 'Kourend Catacombs met Protect from Melee + Venator Bow/Proselyte, of doe Cerberus op PC.' },
  'gargoyles': { mode: '✅ Top Mobile AFK', tip: 'Slayer Tower boven met Guthan\'s of Bandos + Blood Fury; auto-smash aan!' },
  'abyssal demons': { mode: '✅ Mobile AFK', tip: 'Kourend Catacombs met Venator Bow of bursting/barraging.' },
  'kraken': { mode: '✅ Ultimate Mobile Boss', tip: 'Gebruik Fishing Explosives op de grote draaikolk + Tumeken\'s Shadow / Sang Staff.' },
  'greater demons': { mode: '✅ Mobile AFK / Boss', tip: 'Chasm of Fire / Catacombs AFK, of Tormented Demons / K\'ril Tsutsaroth.' },
  'black demons': { mode: '✅ Mobile AFK', tip: 'Catacombs met Protect from Melee (of Demonic Gorillas als je actief wilt spelen).' },
  'bloodveld': { mode: '✅ Top Mobile AFK', tip: 'Mutated Bloodvelds in Meyerditch Labs met Cannon + Venator Bow.' },
  'kalphite': { mode: '⚡ Snelle Task', tip: 'Kalphite Soldiers in de grot met Cannon — klaar in 10 minuten.' },
  'smoke devils': { mode: '✅ Top Mobile Boss', tip: 'Thermonuclear Smoke Devil met Tumeken\'s Shadow of PoH-methode.' }
};

// Klassieke OSRS 3x8 Skill Volgorde + Categoriekleur
const OSRS_SKILLS_META = [
  { name: 'Attack', color: '#f87171' }, { name: 'Hitpoints', color: '#f87171' }, { name: 'Mining', color: '#34d399' },
  { name: 'Strength', color: '#f87171' }, { name: 'Agility', color: '#c084fc' }, { name: 'Smithing', color: '#38bdf8' },
  { name: 'Defence', color: '#f87171' }, { name: 'Herblore', color: '#38bdf8' }, { name: 'Fishing', color: '#34d399' },
  { name: 'Ranged', color: '#f87171' }, { name: 'Thieving', color: '#c084fc' }, { name: 'Cooking', color: '#38bdf8' },
  { name: 'Prayer', color: '#f87171' }, { name: 'Crafting', color: '#38bdf8' }, { name: 'Firemaking', color: '#38bdf8' },
  { name: 'Magic', color: '#f87171' }, { name: 'Fletching', color: '#38bdf8' }, { name: 'Woodcutting', color: '#34d399' },
  { name: 'Runecraft', color: '#38bdf8' }, { name: 'Slayer', color: '#c084fc' }, { name: 'Farming', color: '#34d399' },
  { name: 'Construction', color: '#38bdf8' }, { name: 'Hunter', color: '#34d399' }, { name: 'Sailing', color: '#38bdf8' }
];

const STORAGE_KEY = 'osrs-reignited-state-v1';

let STATE = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || {
  rsn: '',
  platform: 'mobile',
  streak: 0,
  rerolls: 3,
  currentGoal: null,
  customGoals: [],
  history: [],
  hiscores: null,
  bingo: [],
  gear: { tbow: true, shadow: true, scythe: true, fang: true, maxpoh: true, venator: false },
  ownedPets: [],
  dailies: { date: '', birdhouse: false, farming: false, kingdom: false }
};

STATE.gear = STATE.gear || { tbow: true, shadow: true, scythe: true, fang: true, maxpoh: true, venator: false };
STATE.ownedPets = STATE.ownedPets || [];
STATE.dailies = STATE.dailies || { date: '', birdhouse: false, farming: false, kingdom: false };

let FILTER_TIME = 'all';
let FILTER_CAT = 'all';
let SKILL_GRID_FILTER = 'all';
let TIMER_SEC = 20 * 60;
let TIMER_INTERVAL = null;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
}

function cleanInvalidGoals() {
  if (!Array.isArray(STATE.customGoals)) return;
  const before = STATE.customGoals.length;
  STATE.customGoals = STATE.customGoals.filter(g => {
    const qPart = (g.title || '').replace(/^Quest Cape Herstel:\s*/i, '').trim();
    return qPart.length > 1 && qPart !== '.';
  });
  if (STATE.customGoals.length !== before) saveState();
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3200);
}

function triggerClogPopup(titleText) {
  const box = document.getElementById('clogBanner');
  document.getElementById('clogTitle').textContent = titleText;
  box.style.display = 'block';
  setTimeout(() => { box.style.display = 'none'; }, 3600);
}

function getAllGoals() {
  return [...BUILTIN_GOALS, ...(STATE.customGoals || [])];
}

function getWarmupLevel() {
  return Math.min(3, Math.floor((STATE.streak || 0) / 3) + 1);
}

function checkDailiesReset() {
  const today = new Date().toISOString().slice(0, 10);
  if (STATE.dailies.date !== today) {
    STATE.dailies = { date: today, birdhouse: false, farming: false, kingdom: false };
    saveState();
  }
  ['birdhouse', 'farming', 'kingdom'].forEach(k => {
    const btn = document.querySelector(`.daily-pill[data-daily="${k}"]`);
    if (btn) btn.classList.toggle('done', Boolean(STATE.dailies[k]));
  });
}

document.querySelectorAll('.daily-pill').forEach(btn => {
  btn.onclick = () => {
    const key = btn.dataset.daily;
    STATE.dailies[key] = !STATE.dailies[key];
    saveState();
    checkDailiesReset();
    if (STATE.dailies[key]) showToast('☀️ Daily afgevinkt!');
  };
});

function updateTopUI() {
  document.getElementById('streakCount').textContent = STATE.streak || 0;
  document.getElementById('warmupLvl').textContent = getWarmupLevel();
  document.getElementById('rerollLeft').textContent = STATE.rerolls ?? 3;
  document.getElementById('rsnDisplay').textContent = STATE.rsn || 'Koppel RSN';
  document.getElementById('heroRsnTitle').textContent = STATE.rsn || 'Jouw OSRS Account';
  document.getElementById('inpRsn').value = STATE.rsn || '';
  document.getElementById('completedTotal').textContent = (STATE.history || []).length;

  document.querySelectorAll('#platformSwitch .seg-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.platform === STATE.platform);
  });

  document.querySelectorAll('#gearToggles input[type="checkbox"]').forEach(chk => {
    chk.checked = Boolean(STATE.gear[chk.dataset.gear]);
  });
}

function resolveDynamicGear(g) {
  let gearText = g.gear || 'Vrije keuze';
  if (g.gearKey === 'tbow' && STATE.gear.tbow) gearText = 'Twisted Bow + Masori (Max Ranged)';
  if (g.gearKey === 'shadow' && STATE.gear.shadow) gearText = 'Tumeken\'s Shadow + Virtus / Ancestral';
  if (g.gearKey === 'scythe' && STATE.gear.scythe) gearText = 'Scythe of Vitur + Bandos / Torva';
  if (STATE.gear.maxpoh && g.teleport && !g.teleport.includes('Maxed POH')) {
    g._resolvedTele = `Maxed POH (${g.teleport})`;
  } else {
    g._resolvedTele = g.teleport || 'POH / Bank';
  }
  return gearText;
}

function catLabel(cat) {
  if (cat === 'quest') return '🧭 Quest & Catch-up';
  if (cat === 'boss') return '⚔️ Bossing';
  if (cat === 'zerokc') return '🆕 0-KC Boss';
  if (cat === 'skill') return '🌿 Skilling';
  return '📜 Clues & Log';
}

function timeLabel(t) {
  if (t === 'micro') return '☕ 5–10 min';
  if (t === 'short') return '⚡ 15–30 min';
  if (t === 'medium') return '⏳ 1–2 uur';
  return '🔥 Project';
}

function renderActiveGoal() {
  const g = STATE.currentGoal;
  const card = document.getElementById('rollCard');
  if (!g) return;

  card.className = `roll-card cat-${g.cat || 'quest'}`;
  document.getElementById('cardCatBadge').textContent = catLabel(g.cat);
  document.getElementById('cardTimeBadge').textContent = timeLabel(g.time);
  document.getElementById('cardPlatformBadge').textContent = g.mobileOk ? '📱 Mobile-proof' : '💻 PC Aanbevolen';

  const iconEl = document.getElementById('cardIcon');
  const fbEl = document.getElementById('cardEmojiFallback');
  if (g.icon) {
    iconEl.style.display = 'block';
    fbEl.style.display = 'none';
    iconEl.src = g.icon;
  } else {
    iconEl.style.display = 'none';
    fbEl.style.display = 'block';
  }

  document.getElementById('cardTitle').textContent = g.title;
  document.getElementById('cardDesc').textContent = g.desc;

  document.getElementById('setupBox').style.display = 'block';
  document.getElementById('setupGear').textContent = resolveDynamicGear(g);
  document.getElementById('setupSpell').textContent = g.spellbook || 'Standard';
  document.getElementById('setupTele').textContent = g._resolvedTele;
  document.getElementById('setupMobileTip').innerHTML = `💡 <b>Tip:</b> ${g.mobileTip || 'Speel op je eigen tempo!'}`;

  document.getElementById('cardLinks').style.display = 'flex';
  document.getElementById('wikiLinkBtn').href = g.wiki || `https://oldschool.runescape.wiki/w/Special:Search?search=${encodeURIComponent(g.title)}`;

  document.getElementById('btnComplete').disabled = false;
  document.getElementById('btnReroll').disabled = (STATE.rerolls <= 0);
}

function rollNewGoal(isReroll = false) {
  if (isReroll) {
    if (STATE.rerolls <= 0) return showToast('Geen rerolls meer over voor deze sessie!');
    STATE.rerolls -= 1;
  } else {
    STATE.rerolls = 3;
  }

  const warmup = getWarmupLevel();
  let pool = getAllGoals().filter(g => {
    if (STATE.platform === 'mobile' && !g.mobileOk) return false;
    if (FILTER_TIME !== 'all' && g.time !== FILTER_TIME) return false;
    if (FILTER_CAT !== 'all' && g.cat !== FILTER_CAT) return false;
    return true;
  });

  const warmupPool = pool.filter(g => (g.warmup || 1) <= warmup);
  if (warmupPool.length >= 2) pool = warmupPool;

  if (pool.length > 1 && STATE.currentGoal) {
    pool = pool.filter(g => g.id !== STATE.currentGoal.id);
  }

  if (!pool.length) {
    return showToast('Geen doelen met deze filtercombinatie — kies een bredere filter.');
  }

  const card = document.getElementById('rollCard');
  card.classList.remove('rolling');
  void card.offsetWidth;
  card.classList.add('rolling');

  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  STATE.currentGoal = pool[buf[0] % pool.length];
  saveState();
  updateTopUI();
  renderActiveGoal();
}

document.getElementById('btnRoll').onclick = () => rollNewGoal(false);
document.getElementById('btnReroll').onclick = () => rollNewGoal(true);

document.getElementById('btnComplete').onclick = () => {
  const g = STATE.currentGoal;
  if (!g) return;
  const note = prompt(`Lekker! "${g.title}" voltooid.\nOptionele loot- of mijlpaalnotitie (laat leeg om over te slaan):`, '') || '';
  STATE.streak = (STATE.streak || 0) + 1;
  STATE.history.unshift({
    title: g.title,
    note: note.trim(),
    cat: g.cat,
    date: new Date().toLocaleDateString('nl-BE')
  });
  STATE.currentGoal = null;
  saveState();
  updateTopUI();
  renderHistory();
  triggerClogPopup(note.trim() ? `${g.title} (${note.trim()})` : g.title);

  document.getElementById('cardTitle').textContent = '🎉 Doel Voltooid!';
  document.getElementById('cardDesc').textContent = `Je Reignite Streak staat nu op ${STATE.streak}. Klaar voor de volgende roll?`;
  document.getElementById('setupBox').style.display = 'none';
  document.getElementById('btnComplete').disabled = true;
  document.getElementById('btnReroll').disabled = true;
};

document.getElementById('btnTimerToggle').onclick = () => {
  if (TIMER_INTERVAL) {
    clearInterval(TIMER_INTERVAL);
    TIMER_INTERVAL = null;
    TIMER_SEC = 20 * 60;
    document.getElementById('timerText').textContent = '20:00';
    return showToast('Sessie-timer gereset');
  }
  showToast('⏱️ 20-minuten sessie gestart!');
  TIMER_INTERVAL = setInterval(() => {
    TIMER_SEC--;
    if (TIMER_SEC <= 0) {
      clearInterval(TIMER_INTERVAL);
      TIMER_INTERVAL = null;
      TIMER_SEC = 20 * 60;
      document.getElementById('timerText').textContent = 'Klaar!';
      return triggerClogPopup('20-minuten sessie voltooid!');
    }
    const m = String(Math.floor(TIMER_SEC / 60)).padStart(2, '0');
    const s = String(TIMER_SEC % 60).padStart(2, '0');
    document.getElementById('timerText').textContent = `${m}:${s}`;
  }, 1000);
};

function updateDropCalc() {
  const denom = Math.max(1, Number(document.getElementById('calcDenominator').value) || 512);
  const kc = Math.max(0, Number(document.getElementById('calcKc').value) || 0);
  const p = 1 / denom;
  const chance = (1 - Math.pow(1 - p, kc)) * 100;
  const k50 = Math.ceil(Math.log(0.5) / Math.log(1 - p));
  const k90 = Math.ceil(Math.log(0.1) / Math.log(1 - p));
  document.getElementById('calcResult').innerHTML = `
    Bij <b>${kc} KC</b> (1/${denom}) had je <b>${chance.toFixed(1)}%</b> kans op minstens 1 drop.<br>
    • 50% kans (mediaan): <b>${k50} KC</b> • 90% kans: <b>${k90} KC</b>
  `;
}

document.getElementById('btnToggleCalc').onclick = () => {
  const box = document.getElementById('dropCalcBox');
  box.style.display = box.style.display === 'none' ? 'block' : 'none';
  updateDropCalc();
};
document.getElementById('calcDenominator').oninput = updateDropCalc;
document.getElementById('calcKc').oninput = updateDropCalc;

document.getElementById('btnCheckSlayer').onclick = () => {
  const q = document.getElementById('inpSlayerTask').value.trim().toLowerCase();
  const box = document.getElementById('slayerAdviceBox');
  if (!q) return showToast('Typ eerst een Slayer monster');
  const match = Object.entries(SLAYER_GUIDE).find(([k]) => q.includes(k) || k.includes(q));
  box.style.display = 'grid';
  if (match) {
    box.innerHTML = `<div><b>${match[0].toUpperCase()}</b> • ${match[1].mode}</div><div class="muted">${match[1].tip}</div>`;
  } else {
    box.innerHTML = `<div><b>${q}</b> • Geen vaste preset</div><div class="muted">Check of er een Catacombs-variant is voor Pray-AFK of gebruik je Venator Bow / Cannon op mobile.</div>`;
  }
};

document.querySelectorAll('#platformSwitch .seg-btn').forEach(btn => {
  btn.onclick = () => {
    STATE.platform = btn.dataset.platform;
    saveState();
    updateTopUI();
    showToast(STATE.platform === 'mobile' ? '📱 Mobile Modus actief' : '💻 PC / End-Game Modus actief');
  };
});

document.querySelectorAll('#timeFilterRow .chip').forEach(btn => {
  btn.onclick = () => {
    FILTER_TIME = btn.dataset.time;
    document.querySelectorAll('#timeFilterRow .chip').forEach(b => b.classList.toggle('active', b === btn));
  };
});

document.querySelectorAll('#catFilterRow .chip').forEach(btn => {
  btn.onclick = () => {
    FILTER_CAT = btn.dataset.cat;
    document.querySelectorAll('#catFilterRow .chip').forEach(b => b.classList.toggle('active', b === btn));
  };
});

document.querySelectorAll('#skillGridFilter .mf-btn').forEach(btn => {
  btn.onclick = () => {
    SKILL_GRID_FILTER = btn.dataset.sfilter;
    document.querySelectorAll('#skillGridFilter .mf-btn').forEach(b => b.classList.toggle('active', b === btn));
    renderAccountDashboard();
  };
});

document.querySelectorAll('#gearToggles input[type="checkbox"]').forEach(chk => {
  chk.onchange = () => {
    STATE.gear[chk.dataset.gear] = chk.checked;
    saveState();
    if (STATE.currentGoal) renderActiveGoal();
    showToast('Gear-profiel bijgewerkt!');
  };
});

// ==========================================
// LIVE SYNC & VISUEEL ACCOUNT DASHBOARD
// ==========================================
async function fetchOsrsHiscores(rsnInput) {
  const rsn = (rsnInput || STATE.rsn || '').trim();
  if (!rsn) return showToast('Vul eerst je RuneScape-naam in!');

  STATE.rsn = rsn;
  saveState();
  updateTopUI();
  showToast(`Account ophalen voor ${rsn}...`);

  const skills = {};

  try {
    let wRes = await fetch(`https://api.wiseoldman.net/v2/players/${encodeURIComponent(rsn)}`);
    if (!wRes.ok) {
      wRes = await fetch(`https://api.wiseoldman.net/v2/players/${encodeURIComponent(rsn)}`, { method: 'POST' });
    }
    if (wRes.ok) {
      const wData = await wRes.json();
      const sObj = wData?.latestSnapshot?.data?.skills;
      if (sObj && sObj.overall) {
        Object.entries(sObj).forEach(([key, val]) => {
          const cap = key.charAt(0).toUpperCase() + key.slice(1);
          const cleanName = cap === 'Runecrafting' ? 'Runecraft' : cap;
          if (val && typeof val.level === 'number' && val.level > 0) {
            skills[cleanName] = { rank: val.rank || 0, level: val.level, xp: val.experience || 0 };
          }
        });
      }
    }
  } catch (e) {}

  if (!skills.Overall) {
    try {
      const wsRes = await fetch(`https://sync.runescape.wiki/runelite/player/${encodeURIComponent(rsn)}/STANDARD`);
      if (wsRes.ok) {
        const wsData = await wsRes.json();
        if (wsData && wsData.levels) {
          let total = 0;
          Object.entries(wsData.levels).forEach(([k, lvl]) => {
            const num = Number(lvl);
            if (num > 0) {
              skills[k] = { rank: 0, level: num, xp: 0 };
              if (k !== 'Overall') total += num;
            }
          });
          if (!skills.Overall && total > 0) skills.Overall = { rank: 0, level: total, xp: 0 };
        }
      }
    } catch (e) {}
  }

  if (!skills.Overall) {
    renderAccountDashboard();
    return showToast('Live API geblokkeerd door netwerk. Importeer je WikiSync JSON om al je levels te laden!');
  }

  STATE.hiscores = {
    updatedAt: new Date().toLocaleString('nl-BE'),
    skills
  };
  saveState();
  renderAccountDashboard();
  showToast(`Account & Skill-Grid bijgewerkt voor ${rsn}!`);
}

function setSvgRing(circleId, pct) {
  const c = document.getElementById(circleId);
  if (!c) return;
  const circumference = 2 * Math.PI * 35; // ~220
  const offset = circumference - (Math.min(100, Math.max(0, pct)) / 100) * circumference;
  c.style.strokeDashoffset = offset;
}

function renderAccountDashboard() {
  const progHeader = document.getElementById('visualProgressHeader');
  const gridPanel = document.getElementById('skillGridPanel');
  const gridEl = document.getElementById('osrsSkillGrid');
  const nearestEl = document.getElementById('nearestLevelUps');
  const questsBox = document.getElementById('importedQuestsBox');
  const suggList = document.getElementById('smartSuggestionsList');
  const baseBadge = document.getElementById('baseLevelBadge');

  const importedQuests = (STATE.customGoals || []).filter(g => g.cat === 'quest');
  const hasHiscores = Boolean(STATE.hiscores && STATE.hiscores.skills && STATE.hiscores.skills.Overall);

  if (hasHiscores || importedQuests.length > 0) {
    progHeader.style.display = 'grid';

    // Total Level Ring
    const totalLvl = hasHiscores ? (STATE.hiscores.skills.Overall.level || 0) : 0;
    const maxTotal = 2376;
    const pctTotal = Math.min(100, Math.round((totalLvl / maxTotal) * 100));
    document.getElementById('ringTotalPct').textContent = `${pctTotal}%`;
    document.getElementById('progTotalText').textContent = hasHiscores ? `${totalLvl} / ${maxTotal}` : '—';
    setSvgRing('ringTotalCircle', pctTotal);

    const sk = hasHiscores ? STATE.hiscores.skills : {};
    const maxed99Count = OSRS_SKILLS_META.filter(s => (sk[s.name]?.level || 1) >= 99).length;
    document.getElementById('maxedCountText').textContent = `${maxed99Count} / 24 skills op 99`;

    // Base Level Badge
    if (hasHiscores) {
      const minLvl = Math.min(...OSRS_SKILLS_META.map(s => sk[s.name]?.level || 1));
      baseBadge.style.display = 'inline-block';
      baseBadge.textContent = `Base ${minLvl}`;
    } else {
      baseBadge.style.display = 'none';
    }

    // Quest Cape Ring
    const openQ = importedQuests.length;
    const totalQuestsEst = 175;
    const doneQ = Math.max(0, totalQuestsEst - openQ);
    const pctQ = openQ === 0 && !hasHiscores ? 0 : Math.min(100, Math.round((doneQ / totalQuestsEst) * 100));
    document.getElementById('ringQuestPct').textContent = `${pctQ}%`;
    document.getElementById('progQuestText').textContent = openQ > 0 ? `Nog ${openQ} open` : 'Quest Cape klaar!';
    document.getElementById('questSubText').textContent = openQ > 0 ? `${doneQ} / ~${totalQuestsEst} voltooid` : 'Alle quests afgerond';
    setSvgRing('ringQuestCircle', pctQ);
  } else {
    progHeader.style.display = 'none';
    baseBadge.style.display = 'none';
  }

  if (hasHiscores) {
    gridPanel.style.display = 'block';
    const sk = STATE.hiscores.skills;

    const visibleSkills = OSRS_SKILLS_META.filter(s => {
      const lvl = sk[s.name]?.level || 1;
      if (SKILL_GRID_FILTER === 'train') return lvl < 99;
      if (SKILL_GRID_FILTER === 'max') return lvl >= 99;
      return true;
    });

    gridEl.innerHTML = visibleSkills.map(s => {
      const lvl = sk[s.name]?.level || 1;
      const isMax = lvl >= 99;
      const pct = Math.min(100, Math.round((lvl / 99) * 100));
      const barColor = isMax ? '#fde047' : s.color;
      return `
        <div class="skill-tile ${isMax ? 'maxed' : ''}" onclick="rollSkillGoal('${s.name}', ${lvl})">
          <div class="skill-icon-box">
            <img src="https://oldschool.runescape.wiki/images/${s.name}_icon.png" alt="${s.name}">
          </div>
          <div class="skill-info">
            <div class="skill-lvl-row">
              <span class="skill-lvl-num">${lvl}</span>
              ${!isMax ? '<span class="skill-lvl-cap">/99</span>' : ''}
            </div>
            <div class="skill-name-lbl">${s.name}</div>
          </div>
          <div class="skill-bottom-track">
            <div class="skill-bottom-fill" style="width:${pct}%;background:${barColor}"></div>
          </div>
        </div>
      `;
    }).join('');

    const under99 = OSRS_SKILLS_META
      .map(s => ({ name: s.name, lvl: sk[s.name]?.level || 1 }))
      .filter(s => s.lvl < 99)
      .sort((a, b) => b.lvl - a.lvl);

    const lowest = [...under99].sort((a, b) => a.lvl - b.lvl)[0];
    const topClosest = under99.slice(0, 3).map(s => `<b>${s.name}</b> (${s.lvl}/99)`).join(' • ');
    nearestEl.innerHTML = `
      🎯 <b>Dichtst bij 99:</b> ${topClosest || 'Alles 99!'}<br>
      💧 <b>Tears of Guthix target:</b> ${lowest ? `<b>${lowest.name}</b> (Lv. ${lowest.lvl})` : 'Geen'}
    `;
  } else {
    gridPanel.style.display = 'none';
  }

  if (importedQuests.length > 0) {
    questsBox.style.display = 'block';
    document.getElementById('openQuestCount').textContent = importedQuests.length;
    suggList.innerHTML = importedQuests.map((q, idx) => `
      <div class="sugg-item">
        <div>
          <b>${q.title.replace('Quest Cape Herstel: ', '')}</b>
          <div class="muted" style="font-size:11px">Openstaande quest uit WikiSync</div>
        </div>
        <button class="btn-gold btn-sm" onclick="activateQuestGoal(${idx})">Start</button>
      </div>
    `).join('');
    window._openQuestsList = importedQuests;
  } else {
    questsBox.style.display = 'none';
  }
}

window.rollSkillGoal = function(skillName, lvl) {
  STATE.currentGoal = {
    id: `skill_${skillName}_${Date.now()}`,
    cat: 'skill',
    time: 'short',
    mobileOk: true,
    warmup: 1,
    title: lvl >= 99 ? `Post-99 Pet/XP sessie: ${skillName}` : `Level-up sessie: ${skillName} (${lvl} → ${lvl + 1})`,
    desc: `Focus 20–30 minuten op ${skillName} voor directe progressie op je Skill-Grid.`,
    icon: `https://oldschool.runescape.wiki/images/${skillName}_icon.png`,
    gear: `${skillName} skilling outfit`,
    spellbook: 'Standard',
    teleport: 'Maxed POH / Guild teleport',
    mobileTip: 'Zet XP-drops aan in je Mobile HUD om je XP/uur te volgen.',
    wiki: `https://oldschool.runescape.wiki/w/${skillName}_training`
  };
  STATE.rerolls = 3;
  saveState();
  switchTab('tabRoll');
  renderActiveGoal();
  showToast(`${skillName} doel klaargezet!`);
};

window.activateQuestGoal = function(idx) {
  const g = window._openQuestsList?.[idx];
  if (!g) return;
  STATE.currentGoal = g;
  STATE.rerolls = 3;
  saveState();
  switchTab('tabRoll');
  renderActiveGoal();
  showToast('Quest klaargezet op je Roll-kaart!');
};

document.getElementById('btnFetchHiscores').onclick = () => fetchOsrsHiscores(document.getElementById('inpRsn').value);
document.getElementById('btnQuickSync').onclick = () => {
  if (!STATE.rsn) {
    switchTab('tabAccount');
    document.getElementById('inpRsn').focus();
    return showToast('Vul eerst je RSN in op het Account-tabblad');
  }
  fetchOsrsHiscores(STATE.rsn);
};

document.getElementById('btnAddCustomGoal').onclick = () => {
  const title = document.getElementById('custTitle').value.trim();
  if (!title) return showToast('Geef een titel op voor je doel');
  STATE.customGoals.push({
    id: 'cust_' + Date.now(),
    cat: document.getElementById('custCat').value,
    time: document.getElementById('custTime').value,
    mobileOk: document.getElementById('custMobileOk').checked,
    warmup: 1,
    title,
    desc: 'Persoonlijk doel uit jouw eigen lijst.',
    icon: 'https://oldschool.runescape.wiki/images/Quest_point_icon.png',
    gear: 'Eigen voorkeur',
    spellbook: 'Standard',
    teleport: 'POH',
    mobileTip: 'Toegevoegd als eigen comeback-doel.'
  });
  document.getElementById('custTitle').value = '';
  saveState();
  renderAccountDashboard();
  showToast('Toegevoegd aan je rol-pool!');
};

document.getElementById('inpImportJson').onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const rawText = (await file.text()).replace(/^\uFEFF/, '').trim();
    const data = JSON.parse(rawText);
    if (Array.isArray(data.customGoals)) {
      STATE = { ...STATE, ...data };
      cleanInvalidGoals();
      saveState();
      updateTopUI();
      renderAccountDashboard();
      renderPetGallery();
      renderBingo();
      renderHistory();
      showToast('OSRS Reignited backup hersteld!');
    } else if (data.quests && typeof data.quests === 'object') {
      if (data.levels && typeof data.levels === 'object') {
        const skills = {};
        let total = 0;
        Object.entries(data.levels).forEach(([k, lvl]) => {
          const num = Number(lvl);
          if (num > 0) {
            skills[k] = { rank: 0, level: num, xp: 0 };
            if (k !== 'Overall') total += num;
          }
        });
        if (!skills.Overall && total > 0) skills.Overall = { rank: 0, level: total, xp: 0 };
        if (skills.Overall) {
          STATE.hiscores = { updatedAt: 'WikiSync JSON', skills };
        }
      }

      STATE.customGoals = (STATE.customGoals || []).filter(g => !String(g.id).startsWith('ws_'));

      const incomplete = Object.entries(data.quests)
        .filter(([qName, status]) => {
          const cleanName = (qName || '').trim();
          return cleanName.length > 1 && cleanName !== '.' && status !== 2 && status !== 'FINISHED';
        });

      incomplete.forEach(([qName], i) => {
        STATE.customGoals.push({
          id: 'ws_' + Date.now() + '_' + i,
          cat: 'quest',
          time: 'medium',
          mobileOk: true,
          warmup: 1,
          title: `Quest Cape Herstel: ${qName}`,
          desc: 'Openstaande quest uit je RuneLite WikiSync-export.',
          icon: 'https://oldschool.runescape.wiki/images/Quest_point_cape_detail.png',
          gear: 'Quest setup + Stamina potions',
          spellbook: 'Standard',
          teleport: 'POH Portal Nexus',
          mobileTip: 'Gebruik de OSRS Mobile Quest Helper op je minimap.',
          wiki: `https://oldschool.runescape.wiki/w/${encodeURIComponent(qName.replace(/ /g, '_'))}`
        });
      });
      saveState();
      renderAccountDashboard();
      showToast(`${incomplete.length} quests & je vernieuwde Skill-Grid geladen!`);
    } else {
      showToast('Bestand herkend, maar geen standaard WikiSync of backup formaat.');
    }
  } catch (err) {
    showToast('Fout bij lezen van JSON-bestand');
  }
  e.target.value = '';
};

document.getElementById('btnExportBackup').onclick = () => {
  const blob = new Blob([JSON.stringify(STATE, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'osrs-reignited-backup.json';
  a.click();
};

function renderPetGallery() {
  const grid = document.getElementById('petGalleryGrid');
  document.getElementById('petCountOwned').textContent = STATE.ownedPets.length;
  grid.innerHTML = PET_CATALOG.map(p => {
    const owned = STATE.ownedPets.includes(p.id);
    return `
      <div class="pet-card ${owned ? 'owned' : ''}">
        ${owned ? '<span class="pet-crown">👑</span>' : ''}
        <img src="${p.icon}" alt="${p.name}" onclick="togglePetOwned('${p.id}')">
        <div class="pet-name" onclick="togglePetOwned('${p.id}')">${p.name}</div>
        <button class="btn-glass pet-hunt-btn" onclick="huntPet('${p.goalId}')">🎲 Jaag</button>
      </div>
    `;
  }).join('');
}

window.togglePetOwned = function(petId) {
  if (STATE.ownedPets.includes(petId)) {
    STATE.ownedPets = STATE.ownedPets.filter(id => id !== petId);
  } else {
    STATE.ownedPets.push(petId);
    const pet = PET_CATALOG.find(p => p.id === petId);
    if (pet) triggerClogPopup(`Pet ontgrendeld: ${pet.name}!`);
  }
  saveState();
  renderPetGallery();
};

window.huntPet = function(goalId) {
  const goal = BUILTIN_GOALS.find(g => g.id === goalId);
  if (!goal) return;
  STATE.currentGoal = goal;
  STATE.rerolls = 3;
  saveState();
  switchTab('tabRoll');
  renderActiveGoal();
  showToast(`Pet hunt gestart: ${goal.title}`);
};

function generateBingoCard() {
  const pool = getAllGoals().filter(g => STATE.platform === 'pc' || g.mobileOk);
  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 9);
  STATE.bingo = shuffled.map(g => ({ title: g.title, done: false }));
  saveState();
  renderBingo();
}

function renderBingo() {
  if (!STATE.bingo || STATE.bingo.length < 9) return generateBingoCard();
  const grid = document.getElementById('bingoGrid');
  grid.innerHTML = STATE.bingo.map((cell, idx) => `
    <div class="bingo-cell ${cell.done ? 'done' : ''}" onclick="toggleBingoCell(${idx})">
      ${cell.done ? '✅ ' : ''}${cell.title}
    </div>
  `).join('');
}

window.toggleBingoCell = function(idx) {
  STATE.bingo[idx].done = !STATE.bingo[idx].done;
  if (STATE.bingo[idx].done) {
    STATE.streak = (STATE.streak || 0) + 1;
    triggerClogPopup(`Bingo: ${STATE.bingo[idx].title}`);
  }
  saveState();
  updateTopUI();
  renderBingo();
};

document.getElementById('btnNewBingo').onclick = () => {
  generateBingoCard();
  showToast('Nieuwe 3×3 Comeback Bingokaart gemaakt!');
};

function renderHistory() {
  const list = document.getElementById('historyList');
  if (!STATE.history || !STATE.history.length) {
    list.innerHTML = `<div class="muted">Nog geen doelen afgevinkt. Rol je eerste doel om te beginnen!</div>`;
    return;
  }
  list.innerHTML = STATE.history.map(h => `
    <div class="hist-item">
      <div>
        <b>${h.title}</b>
        ${h.note ? `<div class="muted" style="font-size:11px;color:#fef0c3">💎 ${h.note}</div>` : ''}
      </div>
      <span class="muted" style="font-size:11px">${h.date}</span>
    </div>
  `).join('');
}

function switchTab(tabId) {
  document.querySelectorAll('.tab-view').forEach(el => {
    el.style.display = el.id === tabId ? 'block' : 'none';
  });
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });
}

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.onclick = () => switchTab(btn.dataset.tab);
});

// Init
cleanInvalidGoals();
checkDailiesReset();
updateTopUI();
if (STATE.currentGoal) renderActiveGoal();
renderAccountDashboard();
renderPetGallery();
renderBingo();
renderHistory();
