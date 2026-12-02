const BUILTIN_GOALS = [
  // QUESTS & CATCH-UP (2025/2026 + Quest Cape Herstel)
  {
    id: 'q1', cat: 'quest', time: 'short', mobileOk: true, warmup: 1,
    title: 'Quest Catch-up: The Graveyard',
    desc: 'Korte, sfeervolle nieuwere quest om je Quest Point Cape weer een stap dichterbij te brengen.',
    icon: 'https://oldschool.runescape.wiki/images/Quest_point_icon.png',
    gear: 'Lichte gewicht-reductie (Graceful) + eenvoudige melee weapon',
    spellbook: 'Standard',
    teleport: 'POH / Fairy Ring of dichtstbijzijnde stadsteleport',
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
    title: 'Sailing Verkenning: Barracuda Trial',
    desc: 'Stuur je schip door een Barracuda Trial en pak een snelle Sailing-mijlpaal mee.',
    icon: 'https://oldschool.runescape.wiki/images/Sailing_icon.png',
    gear: 'Graceful / scheepsuitrusting + repair kits',
    spellbook: 'Standard',
    teleport: 'Port Sarim / Pandemonium haven',
    mobileTip: 'Gebruik langere tikken vooruit op open water om soepel bij te sturen op mobile.',
    wiki: 'https://oldschool.runescape.wiki/w/Sailing'
  },

  // BOSSING (MOBILE-FRIENDLY)
  {
    id: 'b1', cat: 'boss', time: 'short', mobileOk: true, warmup: 1,
    title: '10x Giant Mole (Falador Park)',
    desc: 'Ideale opwarmer om terug in het ritme te komen, met kans op Mole Slippers & huisdier.',
    icon: 'https://oldschool.runescape.wiki/images/Baby_mole_detail.png',
    gear: 'Twisted Bow + Masori (of Dharok / Fang) + Falador Shield 3/4',
    spellbook: 'Standard / Arceuus (Thralls)',
    teleport: 'Falador Park (Ring of Wealth)',
    mobileTip: 'De Falador Shield-pijl wijst exact waar hij naartoe graaft — super ontspannen op gsm.',
    wiki: 'https://oldschool.runescape.wiki/w/Giant_Mole/Strategies'
  },
  {
    id: 'b2', cat: 'boss', time: 'short', mobileOk: true, warmup: 1,
    title: '5x Barrows Chests',
    desc: 'Klassieke, stressvrije runs met snelle trips via je maxed POH.',
    icon: 'https://oldschool.runescape.wiki/images/Barrows_icon.png',
    gear: 'Tumeken\'s Shadow + Virtus + Strange Old Lockpick',
    spellbook: 'Arceuus (Barrows Teleport)',
    teleport: 'POH Barrows Portal + Ornate Rejuvenation Pool',
    mobileTip: 'Met Tumeken\'s Shadow smelt elke broer in 2–3 hits; nauwelijks prayer switches nodig.',
    wiki: 'https://oldschool.runescape.wiki/w/Barrows/Strategies'
  },
  {
    id: 'b3', cat: 'boss', time: 'short', mobileOk: true, warmup: 1,
    title: '10x Scurrius (The Rat King)',
    desc: 'De beste boss om prayer switches en movement weer in je vingers te krijgen na een pauze.',
    icon: 'https://oldschool.runescape.wiki/images/Scurrius_pet_detail.png',
    gear: 'Scythe of Vitur / Fang + Bandos (of Bone weapon)',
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
    gear: 'Bandos + Scythe / Fang / Macuahuitl (Slash, Stab & Crush)',
    spellbook: 'Standard',
    teleport: 'Quetzal naar Cam Torum',
    mobileTip: 'Zet True Tile aan in Mobile settings zodat je exact in de oplichtende cirkel staat.',
    wiki: 'https://oldschool.runescape.wiki/w/Moons_of_Peril/Strategies'
  },
  {
    id: 'b5', cat: 'boss', time: 'medium', mobileOk: true, warmup: 2,
    title: '10x Vorkath (Relaxed Ranged)',
    desc: 'Constante winst en spier-geheugen opfrissen zonder ingewikkelde Woox-walk.',
    icon: 'https://oldschool.runescape.wiki/images/Vorki_detail.png',
    gear: 'Dragon Hunter Crossbow / Twisted Bow + Salve Amulet (ei)',
    spellbook: 'Standard (Crumble Undead)',
    teleport: 'POH Lunar Isle Portal → Kick off island',
    mobileTip: 'Zet Run uit tijdens de acid-fase en tik gewoon rustig heen en weer over een rechte lijn.',
    wiki: 'https://oldschool.runescape.wiki/w/Vorkath/Strategies'
  },
  {
    id: 'b6', cat: 'boss', time: 'medium', mobileOk: true, warmup: 2,
    title: '15x Kraken (Slayer Task / Chill)',
    desc: 'Maximale ontspanning op touchscreen met kans op Trident & Kraken tentacle.',
    icon: 'https://oldschool.runescape.wiki/images/Pet_kraken_detail.png',
    gear: 'Tumeken\'s Shadow + Virtus + Magic damage gear',
    spellbook: 'Standard (Fishing Explosives)',
    teleport: 'POH Fairy Ring (A-K-Q)',
    mobileTip: 'Gebruik Fishing Explosives op de grote draaikolk zodat je niet alle 4 tentakels hoeft aan te tikken.',
    wiki: 'https://oldschool.runescape.wiki/w/Kraken/Strategies'
  },

  // BOSSING (PC / END-GAME MODUS)
  {
    id: 'b7', cat: 'boss', time: 'medium', mobileOk: false, warmup: 3,
    title: '1x Tombs of Amascut (Normal/Expert)',
    desc: 'Haal je Tumeken\'s Shadow en Fang van stal voor een volledige ToA-run.',
    icon: 'https://oldschool.runescape.wiki/images/Tumeken%27s_shadow_detail.png',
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
    gear: 'Max Tribrid (Shadow / Tbow / Scythe)',
    spellbook: 'Arceuus (Thralls & Death Charge)',
    teleport: 'Raid lobby teleport',
    mobileTip: 'Speel dit op PC voor F-keys en snelle gear-switches.',
    wiki: 'https://oldschool.runescape.wiki/w/Raids'
  },

  // SKILLING (MOBILE-FRIENDLY)
  {
    id: 's1', cat: 'skill', time: 'short', mobileOk: true, warmup: 1,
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
    id: 's2', cat: 'skill', time: 'short', mobileOk: true, warmup: 1,
    title: '3x Tempoross Runs (Solo of Mass)',
    desc: 'Snelle Fishing-minigame met beloningspunten voor de Spirit Angler & Fish Barrel.',
    icon: 'https://oldschool.runescape.wiki/images/Tiny_tempor_detail.png',
    gear: 'Crystal Harpoon / Dragon Harpoon + Spirit Angler',
    spellbook: 'Standard',
    teleport: 'Al Kharid → Boot naar Tempoross Cove',
    mobileTip: 'Zet 1-tap gameplay niet aan; gebruik gewoon grote tikzones op de harpoonfish-spots.',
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

  // CLUES & COLLECTION LOG
  {
    id: 'c1', cat: 'clue', time: 'short', mobileOk: true, warmup: 1,
    title: '1x Hespori + Farming Contract',
    desc: '5 minuten werk in de Farming Guild voor Bottomless Compost Bucket kans & zaadpakket.',
    icon: 'https://oldschool.runescape.wiki/images/Bottomless_compost_bucket_detail.png',
    gear: 'Melee setup + Spade + Seed Dibber + Secateurs',
    spellbook: 'Standard',
    teleport: 'Skills Necklace / POH Jewellery Box → Farming Guild',
    mobileTip: 'Pak meteen een nieuw contract bij Guildmaster Jane voordat je weggaat.',
    wiki: 'https://oldschool.runescape.wiki/w/Hespori'
  },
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
  },
  {
    id: 'c3', cat: 'clue', time: 'short', mobileOk: true, warmup: 1,
    title: 'Tears of Guthix + Birdhouse Run',
    desc: 'Gratis XP in je laagste skill gevolgd door 4 Birdhouses op Fossil Island.',
    icon: 'https://oldschool.runescape.wiki/images/Tears_of_Guthix_icon.png',
    gear: '4x Clockwork + Logs + Chisel + Hammer + Hop seeds',
    spellbook: 'Standard',
    teleport: 'Games Necklace (Tears) → Digsite Pendant (Fossil Island)',
    mobileTip: 'Doe eerst Tears of Guthix zolang je Quest Cape-tijd maximaal is!',
    wiki: 'https://oldschool.runescape.wiki/w/Tears_of_Guthix'
  }
];

const FIVE_MIN_ROUTINES = [
  'Check je Kingdom of Miscellania approval (100%) en vul de coffer bij.',
  'Oogst je Battlestaves bij Zaff in Varrock en koop Herb Boxes bij NMZ.',
  'Doe 1 snelle Birdhouse run op Fossil Island + 1 Herb patch.',
  'Open je Farming Guild Seed Vault en voltooi een makkelijk contract.',
  'Ruim 1 tabblad van je bank op of decant al je halve potions bij Bob Barter (GE).'
];

const STORAGE_KEY = 'osrs-reignited-state-v1';
const SKILL_NAMES = [
  'Overall', 'Attack', 'Defence', 'Strength', 'Hitpoints', 'Ranged', 'Prayer', 'Magic',
  'Cooking', 'Woodcutting', 'Fletching', 'Fishing', 'Firemaking', 'Crafting', 'Smithing',
  'Mining', 'Herblore', 'Agility', 'Thieving', 'Slayer', 'Farming', 'Runecraft', 'Hunter', 'Construction', 'Sailing'
];

let STATE = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || {
  rsn: '',
  platform: 'mobile',
  streak: 0,
  rerolls: 3,
  currentGoal: null,
  customGoals: [],
  history: [],
  hiscores: null,
  bingo: []
};

let FILTER_TIME = 'all';
let FILTER_CAT = 'all';

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
}

// Verwijder eventuele lege "." quest-entry uit eerdere WikiSync-imports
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
  setTimeout(() => t.classList.remove('show'), 2800);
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

function updateTopUI() {
  document.getElementById('streakCount').textContent = STATE.streak || 0;
  document.getElementById('warmupLvl').textContent = getWarmupLevel();
  document.getElementById('rerollLeft').textContent = STATE.rerolls ?? 3;
  document.getElementById('rsnDisplay').textContent = STATE.rsn || 'Koppel RSN';
  document.getElementById('inpRsn').value = STATE.rsn || '';
  document.getElementById('completedTotal').textContent = (STATE.history || []).length;

  document.querySelectorAll('#platformSwitch .seg-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.platform === STATE.platform);
  });
}

function catLabel(cat) {
  if (cat === 'quest') return '🧭 Quest & Catch-up';
  if (cat === 'boss') return '⚔️ Bossing';
  if (cat === 'skill') return '🌿 Skilling';
  return '📜 Clues & Log';
}

function timeLabel(t) {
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
  document.getElementById('setupGear').textContent = g.gear || 'Vrije keuze';
  document.getElementById('setupSpell').textContent = g.spellbook || 'Standard';
  document.getElementById('setupTele').textContent = g.teleport || 'POH / Bank';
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
  STATE.streak = (STATE.streak || 0) + 1;
  STATE.history.unshift({
    title: g.title,
    cat: g.cat,
    date: new Date().toLocaleDateString('nl-BE')
  });
  STATE.currentGoal = null;
  saveState();
  updateTopUI();
  renderHistory();
  triggerClogPopup(g.title);

  document.getElementById('cardTitle').textContent = '🎉 Doel Voltooid!';
  document.getElementById('cardDesc').textContent = `Lekker bezig! Je Reignite Streak staat nu op ${STATE.streak}. Klaar voor de volgende roll?`;
  document.getElementById('setupBox').style.display = 'none';
  document.getElementById('btnComplete').disabled = true;
  document.getElementById('btnReroll').disabled = true;
};

document.getElementById('btn5MinSnack').onclick = () => {
  const pick = FIVE_MIN_ROUTINES[Math.floor(Math.random() * FIVE_MIN_ROUTINES.length)];
  showToast(`🧹 5-min snack: ${pick}`);
};

// Platform Toggle & Filters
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

// ==========================================
// LIVE OSRS HISCORES KOPPELING (Wise Old Man + TempleOSRS + Proxies)
// ==========================================
async function fetchOsrsHiscores(rsnInput) {
  const rsn = (rsnInput || STATE.rsn || '').trim();
  if (!rsn) return showToast('Vul eerst je RuneScape-naam in!');

  STATE.rsn = rsn;
  saveState();
  updateTopUI();
  showToast(`Stats ophalen voor ${rsn}...`);

  const skills = {};

  // Poging 1: Wise Old Man API (open CORS + triggert live OSRS Hiscores update)
  try {
    let wRes = await fetch(`https://api.wiseoldman.net/v2/players/${encodeURIComponent(rsn)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    if (!wRes.ok) {
      wRes = await fetch(`https://api.wiseoldman.net/v2/players/${encodeURIComponent(rsn)}`);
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

  // Poging 2: TempleOSRS Public API
  if (!skills.Overall) {
    try {
      const tRes = await fetch(`https://templeosrs.com/api/player_stats.php?player=${encodeURIComponent(rsn)}&bosses=1`);
      if (tRes.ok) {
        const tJson = await tRes.json();
        const d = tJson?.data;
        if (d && typeof d.Overall_level === 'number') {
          SKILL_NAMES.forEach(name => {
            const lvl = d[`${name}_level`];
            const xp = d[name];
            const rank = d[`${name}_rank`] || 0;
            if (typeof lvl === 'number' && lvl > 0) {
              skills[name] = { rank, level: lvl, xp: xp || 0 };
            }
          });
        }
      }
    } catch (e) {}
  }

  // Poging 3: Officiële OSRS Hiscores via CORS-proxies
  if (!skills.Overall) {
    const targetUrl = `https://secure.runescape.com/m=hiscore_oldschool/index_lite.ws?player=${encodeURIComponent(rsn)}`;
    const proxies = [
      `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(targetUrl)}`,
      `https://corsproxy.io/?url=${encodeURIComponent(targetUrl)}`,
      `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`
    ];

    for (const p of proxies) {
      try {
        const res = await fetch(p);
        if (res.ok) {
          const txt = await res.text();
          if (txt && txt.includes(',')) {
            const lines = txt.trim().split('\n');
            SKILL_NAMES.forEach((name, idx) => {
              if (!lines[idx]) return;
              const [rank, level, xp] = lines[idx].split(',').map(Number);
              if (level > 0) skills[name] = { rank, level, xp };
            });
            if (skills.Overall) break;
          }
        }
      } catch (e) {}
    }
  }

  if (!skills.Overall) {
    renderAccountInfo();
    return showToast('Live API geblokkeerd. Tip: importeer je WikiSync JSON — daar staan je levels ook in!');
  }

  STATE.hiscores = {
    updatedAt: new Date().toLocaleString('nl-BE'),
    skills
  };
  saveState();
  renderAccountInfo();
  showToast(`Stats bijgewerkt voor ${rsn}!`);
}

function renderAccountInfo() {
  const box = document.getElementById('accountSummary');
  const suggPanel = document.getElementById('smartSuggestionsPanel');
  const suggList = document.getElementById('smartSuggestionsList');

  const importedQuests = (STATE.customGoals || []).filter(g => g.cat === 'quest');
  const hasHiscores = Boolean(STATE.hiscores && STATE.hiscores.skills && STATE.hiscores.skills.Overall);

  if (!hasHiscores && importedQuests.length === 0) {
    box.style.display = 'none';
    suggPanel.style.display = 'none';
    return;
  }

  box.style.display = 'grid';
  let summaryHtml = '';

  if (hasHiscores) {
    const sk = STATE.hiscores.skills;
    const totalLvl = sk.Overall?.level || '?';
    const totalXp = sk.Overall?.xp ? Math.round(sk.Overall.xp / 1000000) + 'M XP' : '';
    const skillChips = Object.entries(sk)
      .filter(([k]) => k !== 'Overall')
      .map(([k, v]) => `${k}: <b>${v.level}</b>`)
      .join(' • ');

    summaryHtml += `
      <div>👤 <b>${STATE.rsn}</b> • Total Level: <b>${totalLvl}</b> ${totalXp ? `(${totalXp})` : ''}</div>
      <div class="muted" style="font-size:11px;line-height:1.5;margin-top:4px">${skillChips}</div>
      <div class="muted" style="font-size:11px">Bron: ${STATE.hiscores.updatedAt}</div>
    `;
  } else if (STATE.rsn) {
    summaryHtml += `<div>👤 <b>${STATE.rsn}</b> • Nog geen live levels geladen</div>`;
  }

  if (importedQuests.length > 0) {
    summaryHtml += `
      <div style="margin-top:6px;padding-top:6px;border-top:1px dashed rgba(255,255,255,.15)">
        🧭 <b>${importedQuests.length} geïmporteerde quests</b> actief in je rol-pool
      </div>
    `;
  }

  box.innerHTML = summaryHtml;

  const suggestions = [];

  if (hasHiscores) {
    const sk = STATE.hiscores.skills;
    const trainable = Object.entries(sk)
      .filter(([k, v]) => k !== 'Overall' && v.level < 99)
      .sort((a, b) => a[1].level - b[1].level);

    const lowest = trainable[0];
    if (lowest) {
      suggestions.push({
        id: 'dyn_tog',
        cat: 'clue',
        time: 'short',
        mobileOk: true,
        warmup: 1,
        title: `Tears of Guthix voor ${lowest[0]} (Lv. ${lowest[1].level})`,
        desc: `${lowest[0]} is momenteel je laagste skill (${lowest[1].level}). Pak gratis XP mee!`,
        icon: 'https://oldschool.runescape.wiki/images/Tears_of_Guthix_icon.png',
        gear: 'Vrije inventory + Games Necklace',
        spellbook: 'Standard',
        teleport: 'Games Necklace → Tears of Guthix',
        mobileTip: 'Wacht op groene aders die net verschenen zijn voor maximale tranen.',
        wiki: 'https://oldschool.runescape.wiki/w/Tears_of_Guthix'
      });
    }

    trainable.slice(1, 4).forEach(([skillName, data]) => {
      suggestions.push({
        id: `dyn_${skillName.toLowerCase()}`,
        cat: 'skill',
        time: 'short',
        mobileOk: true,
        warmup: 1,
        title: `Level-up sessie: ${skillName} (${data.level} → ${data.level + 1})`,
        desc: `Train ${skillName} één level omhoog voor een snelle, tastbare mijlpaal.`,
        icon: `https://oldschool.runescape.wiki/images/${skillName}_icon.png`,
        gear: `${skillName} skilling outfit`,
        spellbook: 'Standard',
        teleport: 'POH / Dichtstbijzijnde guild',
        mobileTip: 'Zet XP-drops aan in je Mobile HUD om je tempo te zien.',
        wiki: `https://oldschool.runescape.wiki/w/${skillName}_training`
      });
    });
  }

  importedQuests.slice(0, 6).forEach(q => {
    suggestions.push(q);
  });

  if (suggestions.length) {
    suggPanel.style.display = 'block';
    suggList.innerHTML = suggestions.map((s, idx) => `
      <div class="sugg-item">
        <div>
          <b>${s.title}</b>
          <div class="muted" style="font-size:11px">${s.desc}</div>
        </div>
        <button class="btn-gold btn-sm" onclick="activateSuggestedGoal(${idx})">Kies</button>
      </div>
    `).join('');
    window._dynamicSuggestions = suggestions;
  } else {
    suggPanel.style.display = 'none';
  }
}

window.activateSuggestedGoal = function(idx) {
  const g = window._dynamicSuggestions?.[idx];
  if (!g) return;
  STATE.currentGoal = g;
  STATE.rerolls = 3;
  saveState();
  switchTab('tabRoll');
  renderActiveGoal();
  showToast('Doel klaargezet op je Roll-kaart!');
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

// Eigen doel toevoegen & JSON Import/Export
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
  renderAccountInfo();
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
      renderAccountInfo();
      renderBingo();
      renderHistory();
      showToast('OSRS Reignited backup hersteld!');
    } else if (data.quests && typeof data.quests === 'object') {
      // Lees ook direct skill-levels uit WikiSync JSON als die aanwezig zijn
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
        if (!skills.Overall && total > 0) {
          skills.Overall = { rank: 0, level: total, xp: 0 };
        }
        if (skills.Overall) {
          STATE.hiscores = {
            updatedAt: 'WikiSync JSON (' + new Date().toLocaleDateString('nl-BE') + ')',
            skills
          };
        }
      }

      const incomplete = Object.entries(data.quests)
        .filter(([qName, status]) => {
          const cleanName = (qName || '').trim();
          return cleanName.length > 1 && cleanName !== '.' && status !== 2 && status !== 'FINISHED';
        });

      let added = 0;
      incomplete.forEach(([qName], i) => {
        const cleanTitle = `Quest Cape Herstel: ${qName}`;
        if (!STATE.customGoals.some(g => g.title === cleanTitle)) {
          STATE.customGoals.push({
            id: 'ws_' + Date.now() + '_' + i,
            cat: 'quest',
            time: 'medium',
            mobileOk: true,
            warmup: 1,
            title: cleanTitle,
            desc: 'Openstaande quest uit je RuneLite WikiSync-export.',
            icon: 'https://oldschool.runescape.wiki/images/Quest_point_cape_detail.png',
            gear: 'Quest setup + Stamina potions',
            spellbook: 'Standard',
            teleport: 'POH Portal Nexus',
            mobileTip: 'Gebruik de OSRS Mobile Quest Helper op je minimap.',
            wiki: `https://oldschool.runescape.wiki/w/${encodeURIComponent(qName.replace(/ /g, '_'))}`
          });
          added++;
        }
      });
      saveState();
      renderAccountInfo();
      showToast(`${added} quests${STATE.hiscores ? ' & je skill-levels' : ''} geladen uit WikiSync!`);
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

// ==========================================
// 3x3 BINGO & LOGBOEK
// ==========================================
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
      <div><b>${h.title}</b></div>
      <span class="muted" style="font-size:11px">${h.date}</span>
    </div>
  `).join('');
}

// Bottom Navigation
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
updateTopUI();
if (STATE.currentGoal) renderActiveGoal();
renderAccountInfo();
renderBingo();
renderHistory();
