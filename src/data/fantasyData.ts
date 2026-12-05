export type CharacterClassId =
  | 'warrior'
  | 'mage'
  | 'rogue'
  | 'ranger'
  | 'paladin'
  | 'cleric'
  | 'bard'
  | 'warlock';

export type StatKey = 'str' | 'dex' | 'con' | 'int' | 'wis' | 'cha';

export interface StatBlock {
  str: number;
  dex: number;
  con: number;
  int: number;
  wis: number;
  cha: number;
}

export interface FantasyClass {
  id: CharacterClassId;
  name: string;
  archetype: string;
  hitDie: number;
  baseArmorClass: number;
  primaryStats: StatKey[];
  portraitPath: string;
  summary: string;
  weapons: string[];
  armors: string[];
  relics: string[];
  traits: string[];
  motivations: string[];
}

export interface GeneratedCharacter {
  id: string;
  name: string;
  charClass: FantasyClass;
  ancestry: string;
  homeland: string;
  temperament: string;
  level: number;
  health: number;
  mana: number;
  strength: number;
  hp: number;
  ac: number;
  stats: StatBlock;
  weapon: string;
  armor: string;
  relic: string;
  trait: string;
  bio: string;
  portraitSeed: number;
  createdAt: number;
}

export const FANTASY_CLASSES: FantasyClass[] = [
  {
    id: 'warrior',
    name: 'Warrior',
    archetype: 'Frontline Vanguard',
    hitDie: 12,
    baseArmorClass: 16,
    primaryStats: ['str', 'con', 'dex'],
    portraitPath: '/src/assets/images/class_portrait_warrior_1795172946222.jpg',
    summary: 'Disciplined master of steel and shield who holds the breach when the line falters.',
    weapons: [
      'Tempered Bastard Sword',
      'Notched Greataxe',
      'Heavy Halberd',
      'Flanged Warhammer',
      'Twin Broadswords',
    ],
    armors: [
      'Scarred Half-Plate',
      'Riveted Chain Hauberk',
      'Blackened Iron Brigandine',
      'Scale Mail & Kite Shield',
    ],
    relics: [
      'Silvered Regiment Signet',
      'Whetstone of Highwatch',
      'Tattered Banner Clasp',
      'Ironbound Field Compass',
    ],
    traits: [
      'Unbreakable Stance — Holds ground against staggering blows',
      'Battlefield Read — Spots guard openings within seconds',
      'Second Wind — Recovers poise amid prolonged skirmishes',
      'Shieldbreaker — Cleaves cleanly through wooden defenses',
    ],
    motivations: [
      'seeks to reclaim a lost border garrison',
      'travels to settle an unpaid debt of honor',
      'guards caravan routes through bandit-held passes',
      'searches for the smith who forged their broken blade',
    ],
  },
  {
    id: 'mage',
    name: 'Mage',
    archetype: 'Arcane Scholar',
    hitDie: 6,
    baseArmorClass: 12,
    primaryStats: ['int', 'wis', 'con'],
    portraitPath: '/src/assets/images/class_portrait_mage_1795172948519.jpg',
    summary: 'Studious weaver of elemental and astral currents, turning arcane theorem into raw force.',
    weapons: [
      'Amber-Crowned Oak Staff',
      'Runed Ashwood Wand',
      'Brass Astrolabe Rod',
      'Obsidian Channeling Focus',
      'Silver-Tipped Quarterstaff',
    ],
    armors: [
      'Rune-Stitched Navy Robes',
      'Layered Scholar Mantle',
      'Warded Silk Vestments',
      'Traveller Cloak & Leather Sash',
    ],
    relics: [
      'Starlight Prism Lens',
      'Inkwell of Unfading Ash',
      'Pocket Orrery Dial',
      'Bound Folio of Three Circles',
    ],
    traits: [
      'Arcane Recall — Restores spent spellcraft after brief meditation',
      'Elemental Resonance — Shapes flame and frost with precision',
      'Counterweave — Unravels rival incantations mid-cast',
      'Aether Sight — Detects hidden wards and lingering enchantments',
    ],
    motivations: [
      'hunts for missing pages from a burned library',
      'maps unstable ley lines across the northern frontier',
      'investigates strange celestial omens above the spire',
      'tests centuries-old alchemical theorems in the field',
    ],
  },
  {
    id: 'rogue',
    name: 'Rogue',
    archetype: 'Shadow Infiltrator',
    hitDie: 8,
    baseArmorClass: 14,
    primaryStats: ['dex', 'cha', 'int'],
    portraitPath: '/src/assets/images/class_portrait_rogue_1795172948113.jpg',
    summary: 'Quick-witted specialist in stealth, lockcraft, and decisive strikes from unseen angles.',
    weapons: [
      'Balanced Twin Daggers',
      'Blackened Rapier',
      'Concealed Wrist Crossbow',
      'Curved Stiletto & Dirk',
      'Weighted Throwing Knives',
    ],
    armors: [
      'Oiled Shadow Leather',
      'Darkened Studded Coat',
      'Hooded Courier Mantle',
      'Soft-Soled Gambeson',
    ],
    relics: [
      'Masterwork Brass Lockpicks',
      'Weighted Silver Coin',
      'Smoked-Glass Lantern',
      'Forged Guild Seal Ring',
    ],
    traits: [
      'Silent Step — Moves across creaking timber without a sound',
      'Vital Strike — Punishes distracted foes with surgical precision',
      'Evasion — Twists clear of sudden traps and sweeping blades',
      'Streetwise Ear — Extracts rumors from any tavern crowd',
    ],
    motivations: [
      'plans one final heist to erase a guild ledger',
      'tracks a former partner who vanished with the vault key',
      'delivers sealed dispatches across hostile borders',
      'lifts cursed heirlooms before collectors claim them',
    ],
  },
  {
    id: 'ranger',
    name: 'Ranger',
    archetype: 'Frontier Tracker',
    hitDie: 10,
    baseArmorClass: 15,
    primaryStats: ['dex', 'wis', 'con'],
    portraitPath: '/src/assets/images/class_portrait_ranger_1795172947983.jpg',
    summary: 'Tireless scout of deep forests and mountain ridges who reads every bent twig and wind shift.',
    weapons: [
      'Yew Recurve Longbow',
      'Paired Hunting Hatchets',
      'Ashwood Spear & Shortbow',
      'Serrated Ranger Sabre',
      'Horn-Reinforced Hunting Bow',
    ],
    armors: [
      'Moss-Dyed Brigandine',
      'Weatherproof Waxed Cloak',
      'Elk-Hide Jerkin',
      'Quilted Trail Tunic',
    ],
    relics: [
      'Carved Wolf-Bone Whistle',
      'Fletching Kit & Sinew',
      'Charcoal Trail Map',
      'Tarnished Sun-Dial Compass',
    ],
    traits: [
      'Sure Shot — Fires accurately through dense canopy and crosswinds',
      'Trail Sense — Reads tracks days after rain has fallen',
      'Forager Craft — Sustains an entire company in barren wilds',
      'Quarry Focus — Never loses sight of a marked target',
    ],
    motivations: [
      'tracks an apex beast stalking the valley herds',
      'guides lost settlers around flooded marshlands',
      'charts forgotten ruins hidden beneath ancient pines',
      'keeps watch over a sacred woodland crossing',
    ],
  },
  {
    id: 'paladin',
    name: 'Paladin',
    archetype: 'Oathbound Champion',
    hitDie: 10,
    baseArmorClass: 18,
    primaryStats: ['str', 'cha', 'con'],
    portraitPath: '/src/assets/images/class_portrait_paladin_1795172948727.jpg',
    summary: 'Sworn knight clad in heraldic plate whose unwavering conviction bolsters nearby allies.',
    weapons: [
      'Gilded Longsword',
      'Heraldic Greatsword',
      'Silver-Inlaid Mace',
      'Dawnsteel Lance',
      'Engraved Sunblade',
    ],
    armors: [
      'Etched Heraldic Plate',
      'Crimson Mantle & Breastplate',
      'Silvered Chain & Heater Shield',
      'Tempered Citadel Mail',
    ],
    relics: [
      'Lion-Crest Medallion',
      'Vow Scroll in Brass Tube',
      'Consecrated Oil Phial',
      'Gilded Spur Token',
    ],
    traits: [
      'Aegis of Courage — Steadies allies facing overwhelming odds',
      'Radiant Strike — Channels oathbound resolve into every swing',
      'Lay on Hands — Mends wounds through steady focus',
      'Shield Wall — Intercepts strikes aimed at companions',
    ],
    motivations: [
      'upholds an ancient oath sworn at the Citadel gates',
      'escorts pilgrims across haunted highroads',
      'seeks a fallen knight’s banner in the shattered keeps',
      'roots out corruption within noble border courts',
    ],
  },
  {
    id: 'cleric',
    name: 'Cleric',
    archetype: 'Sacred Mender',
    hitDie: 8,
    baseArmorClass: 15,
    primaryStats: ['wis', 'con', 'cha'],
    portraitPath: '/src/assets/images/class_portrait_cleric_1795172948623.jpg',
    summary: 'Devoted keeper of sanctuary rites who shields the wounded and turns back lingering blight.',
    weapons: [
      'Bronze Sun-Headed Mace',
      'Ashwood Pilgrim Staff',
      'Weighted Flail',
      'Engraved Morning Star',
      'Ironwood Crosier',
    ],
    armors: [
      'Linen Vestments & Bronze Pauldrons',
      'Sanctuary Scale Shirt',
      'Embroidered Bell-Mantle',
      'Reinforced Hospitaller Coat',
    ],
    relics: [
      'Carved Sun-Wheel Talisman',
      'Silver Censer of Myrrh',
      'Illuminated Prayer Book',
      'Beaded Cedar Rosary',
    ],
    traits: [
      'Sanctuary Ward — Raises a calming barrier around allies',
      'Restorative Chant — Knits bone and staves off fever',
      'Turn the Blight — Drives back creeping shadow and dread',
      'Steadfast Vigil — Keeps watch through sleepless nights',
    ],
    motivations: [
      'carries healing salves to besieged mining towns',
      'restores neglected shrines along the old king’s road',
      'seeks the cure for a creeping winter malady',
      'records eyewitness chronicles of miracles and loss',
    ],
  },
  {
    id: 'bard',
    name: 'Bard',
    archetype: 'Lorekeeper & Duelist',
    hitDie: 8,
    baseArmorClass: 14,
    primaryStats: ['cha', 'dex', 'int'],
    portraitPath: '/src/assets/images/class_portrait_bard_1795172947477.jpg',
    summary: 'Quick-tongued chronicler and sword-dancer whose verses turn wary strangers into staunch allies.',
    weapons: [
      'Basket-Hilted Rapier',
      'Carved Rosewood Lute & Dirk',
      'Silvered Duelling Sabre',
      'Hand Crossbow & Cane Sword',
      'Twin Throwing Stilettos',
    ],
    armors: [
      'Burgundy Velvet Doublet',
      'Supple Cuirass & Cape',
      'Gold-Trimmed Stage Coat',
      'Tailored Padded Jerkin',
    ],
    relics: [
      'Tuning Fork of Pure Silver',
      'Leather-Bound Ballad Ledger',
      'Signed Royal Letter of Passage',
      'Mother-of-Pearl Lute Pick',
    ],
    traits: [
      'Inspiring Cadence — Sharpens allies’ timing in the heat of fray',
      'Silver Tongue — Negotiates passage where swords fail',
      'Jack of All Lore — Recalls obscure ballads and local customs',
      'Cutting Wit — Rattles boastful foes off their guard',
    ],
    motivations: [
      'collects forgotten epics from remote border taverns',
      'seeks patronage at the grand autumn tournament',
      'tracks down the true author of a subversive ballad',
      'turns every narrow escape into a crowd-pleasing verse',
    ],
  },
  {
    id: 'warlock',
    name: 'Warlock',
    archetype: 'Pact-Bound Occultist',
    hitDie: 8,
    baseArmorClass: 13,
    primaryStats: ['cha', 'int', 'con'],
    portraitPath: '/src/assets/images/class_portrait_warlock_1795172948107.jpg',
    summary: 'Wielder of sealed bargains and forbidden lore who trades caution for decisive eldritch power.',
    weapons: [
      'Ashen Pact Blade',
      'Brass-Bound Grimoire & Dagger',
      'Twisted Blackthorn Rod',
      'Silvered Ritual Athame',
      'Obsidian-Capped Cane',
    ],
    armors: [
      'High-Collared Charcoal Coat',
      'Buckled Occultist Trench',
      'Midnight Wool Greatcoat',
      'Runed Leather Vest',
    ],
    relics: [
      'Locked Ironbound Grimoire',
      'Cracked Hourglass of Bone',
      'Wax-Sealed Pact Parchment',
      'Tarnished Brass Pendulum',
    ],
    traits: [
      'Eldritch Bolt — Looses crackling force across open ground',
      'Pact Sight — Pierces pitch darkness and illusions alike',
      'Hexcraft — Weakens an adversary’s footing with a whispered sigil',
      'Borrowed Vigor — Draws resilience from victorious duels',
    ],
    motivations: [
      'seeks a loophole in an ancestral written bargain',
      'deciphers star-charts etched beneath sunken ruins',
      'hunts rogue spirits escaping an old sealed vault',
      'collects rare reagents before the winter solstice',
    ],
  },
];

export const ANCESTRIES = [
  'Human',
  'High Elf',
  'Mountain Dwarf',
  'Halfling',
  'Sylvan Elf',
  'Half-Orc',
  'Tiefling',
  'Dragonborn',
];

export const HOMELANDS = [
  'Silverhold',
  'Ironpeak',
  'Ashenvale',
  'Briarwood',
  'Oakhaven',
  'Stormwatch',
  'Highwatch',
  'Sunspire',
  'Blackmarsh',
  'Frostford',
  'Ravenmoor',
  'Cinderfall',
];

export const TEMPERAMENTS = [
  'Calm and observant',
  'Bold and fiercely loyal',
  'Dry-humored and pragmatic',
  'Stoic and methodical',
  'Curious and restless',
  'Cautious yet resolute',
  'Charismatic and daring',
  'Patient and unforgiving',
];

// Combinatorial name building blocks (> 80,000 possible unique full names)
const FIRST_PREFIXES = [
  'Ael', 'Al', 'Ar', 'Bael', 'Bran', 'Cael', 'Cor', 'Dae', 'Dar', 'Dor',
  'El', 'Elow', 'Fae', 'Fen', 'Gar', 'Gav', 'Hal', 'Har', 'Is', 'Jor',
  'Kael', 'Kor', 'Lir', 'Lor', 'Lyr', 'Mal', 'Mar', 'Mir', 'Mor', 'Nae',
  'Nor', 'Or', 'Os', 'Pyr', 'Quin', 'Rael', 'Row', 'Sar', 'Ser', 'Syl',
  'Thal', 'Tor', 'Val', 'Var', 'Vey', 'Wren', 'Yor', 'Zan', 'Zeph',
];

const FIRST_MIDDLES = [
  '', '', '', 'a', 'e', 'i', 'o', 'u', 'ae', 'an', 'ar', 'el', 'en', 'ir', 'or', 'ul',
];

const FIRST_SUFFIXES = [
  'an', 'as', 'dan', 'drin', 'en', 'eth', 'ian', 'ick', 'iel', 'in',
  'ion', 'is', 'ka', 'la', 'len', 'lin', 'mir', 'na', 'nor', 'on',
  'or', 'os', 'ra', 'ric', 'rin', 'ron', 'ryn', 'sa', 'th', 'us', 'ven', 'wyn',
];

const CURATED_FIRST_NAMES = [
  'Aldric', 'Bryn', 'Cassian', 'Daria', 'Elowen', 'Freyja', 'Garrick', 'Helena',
  'Ivor', 'Isolde', 'Joren', 'Kaelen', 'Lyra', 'Mirella', 'Nolan', 'Orin',
  'Petra', 'Quillan', 'Rowan', 'Seraphina', 'Theron', 'Ulric', 'Vesper', 'Wren',
  'Xander', 'Yara', 'Zarek', 'Astrid', 'Caspian', 'Freya', 'Gideon', 'Leona',
  'Magnus', 'Nadia', 'Osric', 'Rhea', 'Soren', 'Talia', 'Vance', 'Zora',
];

const SURNAME_PREFIXES = [
  'Ash', 'Black', 'Bright', 'Cinder', 'Dawn', 'Dusk', 'Elder', 'Ember',
  'Frost', 'Gale', 'Gold', 'Gray', 'Hawk', 'High', 'Iron', 'Moon',
  'North', 'Oak', 'Raven', 'Red', 'Shadow', 'Silver', 'Star', 'Stone',
  'Storm', 'Sun', 'Swift', 'Thorn', 'Vale', 'West', 'Wild', 'Winter',
];

const SURNAME_SUFFIXES = [
  'bane', 'blade', 'borne', 'brook', 'crest', 'croft', 'crown', 'fall',
  'field', 'fist', 'ford', 'garde', 'hart', 'haven', 'helm', 'hold',
  'keep', 'moor', 'ridge', 'shield', 'song', 'spire', 'stone', 'stride',
  'thorn', 'vale', 'ward', 'watch', 'weaver', 'wind', 'wood', 'wright',
];

const CURATED_SURNAMES = [
  'Ashbourne', 'Blackwood', 'Crestfall', 'Duskweaver', 'Fairwind', 'Grimshaw',
  'Hawthorne', 'Ironhelm', 'Kestrel', 'Lockhart', 'Mercer', 'Nightingale',
  'Oakenshield', 'Ravencroft', 'Silvermane', 'Starling', 'Stormwatch', 'Thornvale',
  'Vanguard', 'Whitethorn', 'Winterborne', 'Wyrmwood',
];

function pickRandom<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function buildCandidateName(): string {
  let firstName: string;
  if (Math.random() < 0.35) {
    firstName = pickRandom(CURATED_FIRST_NAMES);
  } else {
    const prefix = pickRandom(FIRST_PREFIXES);
    const middle = pickRandom(FIRST_MIDDLES);
    const suffix = pickRandom(FIRST_SUFFIXES);
    const raw = `${prefix}${middle}${suffix}`;
    // Avoid awkward triple letters
    firstName = raw.replace(/(.)\1{2,}/g, '$1$1');
    if (firstName.length < 4 || firstName.length > 10) {
      firstName = pickRandom(CURATED_FIRST_NAMES);
    }
  }

  let surname: string;
  if (Math.random() < 0.3) {
    surname = pickRandom(CURATED_SURNAMES);
  } else {
    const sp = pickRandom(SURNAME_PREFIXES);
    const ss = pickRandom(SURNAME_SUFFIXES);
    if (sp.toLowerCase() === ss.toLowerCase()) {
      surname = pickRandom(CURATED_SURNAMES);
    } else {
      surname = `${sp}${ss}`;
    }
  }

  return `${firstName} ${surname}`;
}

export function generateUniqueName(existingNames: Set<string>): string {
  for (let attempt = 0; attempt < 150; attempt++) {
    const candidate = buildCandidateName();
    if (!existingNames.has(candidate)) {
      return candidate;
    }
  }
  // Guaranteed fallback if pool collisions somehow occur
  let counter = 2;
  const base = buildCandidateName();
  while (existingNames.has(`${base} ${toRoman(counter)}`)) {
    counter++;
  }
  return `${base} ${toRoman(counter)}`;
}

function toRoman(num: number): string {
  const numerals: Array<[number, string]> = [
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ];
  let n = num;
  let res = '';
  for (const [val, sym] of numerals) {
    while (n >= val) {
      res += sym;
      n -= val;
    }
  }
  return res;
}

function roll4d6DropLowest(): number {
  const rolls = [
    Math.floor(Math.random() * 6) + 1,
    Math.floor(Math.random() * 6) + 1,
    Math.floor(Math.random() * 6) + 1,
    Math.floor(Math.random() * 6) + 1,
  ];
  rolls.sort((a, b) => a - b);
  return rolls[1] + rolls[2] + rolls[3];
}

function generateWeightedStats(primaryOrder: StatKey[]): StatBlock {
  const rolledPool = Array.from({ length: 6 }, () => roll4d6DropLowest()).sort((a, b) => b - a);
  const allKeys: StatKey[] = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
  const remaining = allKeys.filter((k) => !primaryOrder.includes(k));
  // Shuffle remaining keys so non-primary stats vary naturally
  for (let i = remaining.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
  }
  const orderedKeys = [...primaryOrder, ...remaining];

  const stats: StatBlock = { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 };
  orderedKeys.forEach((key, idx) => {
    stats[key] = rolledPool[idx];
  });
  return stats;
}

export function formatModifier(score: number): string {
  const mod = Math.floor((score - 10) / 2);
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

export function getStatModifier(score: number): number {
  return Math.floor((score - 10) / 2);
}

const ORIGIN_UPBRINGINGS = [
  'Raised among the lantern-lit guildhalls of {homeland}',
  'Once an apprentice watchkeeper in the misty valleys of {homeland}',
  'Forged by harsh winters along the borderlands of {homeland}',
  'Born beneath an eclipsed moon in the stone citadels of {homeland}',
  'Trained from youth by wandering chroniclers near {homeland}',
  'Orphaned after a border skirmish outside {homeland}',
  'Schooled in quiet abbey vaults overlooking {homeland}',
  'Raised aboard river barges drifting past {homeland}',
  'Exiled from a minor noble house in {homeland}',
  'Celebrated as a stubborn prodigy in the markets of {homeland}',
];

const ORIGIN_TURNING_POINTS = [
  'survived a collapsed ruin expedition with only their {relic} intact',
  'inherited a tarnished {weapon} from a mentor who vanished overnight',
  'deciphered a brass-bound cipher that marked them for the road',
  'stood alone at a burning bridge until the town garrison could rally',
  'struck an uneasy truce with an ancient spirit beneath sunken stones',
  'uncovered a forged ledger implicating the high magistrates',
  'won their freedom from a frontier prison in a midnight wager',
  'heard a prophetic bell toll three times before an empty shrine',
  'rescued a sealed alchemical satchel from an ambushed courier',
  'swore never to return home until an ancestral debt is settled',
];

const LORE_RUMORS = [
  'Now {name} walks the frontier as a {ancestry} {classLower}, carrying a {weapon} while {motivation}.',
  'Today this {temperamentLower} {ancestry} {classLower} keeps a {relic} close at hand and {motivation}.',
  'Driven by quiet resolve, {name}—a {temperamentLower} {classLower}—now {motivation}.',
  'Bearing the scars of that night, the {ancestry} {classLower} {motivation}.',
  'Equipped with a {weapon} and {relic}, {name} travels light and {motivation}.',
];

const ONE_SENTENCE_TEMPLATES = [
  'After fleeing {homeland} with little more than a {relic}, {name}—a {temperamentLower} {ancestry} {classLower}—now {motivation}.',
  'Once a reluctant ward of the {homeland} watch, {name} took up a {weapon} as a {classLower} and {motivation}.',
  'Marked by an unsolved omen in {homeland}, this {temperamentLower} {ancestry} {classLower} {motivation}.',
  'Having outlived a doomed expedition beyond {homeland}, {name} relies on a {weapon} and {relic} while {motivation}.',
];

function fillLoreTemplate(
  template: string,
  character: Pick<
    GeneratedCharacter,
    'name' | 'ancestry' | 'homeland' | 'temperament' | 'weapon' | 'relic' | 'charClass'
  >,
  motivation: string
): string {
  return template
    .replaceAll('{name}', character.name)
    .replaceAll('{ancestry}', character.ancestry)
    .replaceAll('{homeland}', character.homeland)
    .replaceAll('{temperamentLower}', character.temperament.toLowerCase())
    .replaceAll('{classLower}', character.charClass.name.toLowerCase())
    .replaceAll('{weapon}', character.weapon.toLowerCase())
    .replaceAll('{relic}', character.relic.toLowerCase())
    .replaceAll('{motivation}', motivation)
    .replace('wanderingchroniclers', 'wandering chroniclers');
}

export function generateCharacterBackstory(
  character: Pick<
    GeneratedCharacter,
    'name' | 'ancestry' | 'homeland' | 'temperament' | 'weapon' | 'relic' | 'charClass' | 'bio'
  >,
  usedBackstories?: Set<string>
): string {
  const seen = usedBackstories ?? new Set<string>();

  for (let attempt = 0; attempt < 80; attempt++) {
    const motivation = pickRandom(character.charClass.motivations);
    let candidate: string;

    if (Math.random() < 0.3) {
      candidate = fillLoreTemplate(pickRandom(ONE_SENTENCE_TEMPLATES), character, motivation);
    } else {
      const opening = fillLoreTemplate(pickRandom(ORIGIN_UPBRINGINGS), character, motivation);
      const turn = fillLoreTemplate(pickRandom(ORIGIN_TURNING_POINTS), character, motivation);
      const closing = fillLoreTemplate(pickRandom(LORE_RUMORS), character, motivation);
      candidate = `${opening}, ${character.name} ${turn}. ${closing}`;
    }

    if (candidate !== character.bio && !seen.has(candidate)) {
      return candidate;
    }
  }

  const fallbackMotivation = pickRandom(character.charClass.motivations);
  return fillLoreTemplate(pickRandom(ONE_SENTENCE_TEMPLATES), character, fallbackMotivation);
}

export function generateFantasyCharacter(
  usedNames: Set<string>,
  preferredClassId?: CharacterClassId | 'any',
  usedBackstories?: Set<string>
): GeneratedCharacter {
  const charClass =
    preferredClassId && preferredClassId !== 'any'
      ? FANTASY_CLASSES.find((c) => c.id === preferredClassId) ?? pickRandom(FANTASY_CLASSES)
      : pickRandom(FANTASY_CLASSES);

  const name = generateUniqueName(usedNames);
  const ancestry = pickRandom(ANCESTRIES);
  const homeland = pickRandom(HOMELANDS);
  const temperament = pickRandom(TEMPERAMENTS);
  const level = Math.floor(Math.random() * 5) + 1; // Level 1–5 starting adventurer
  const stats = generateWeightedStats(charClass.primaryStats);

  const conMod = getStatModifier(stats.con);
  const dexMod = getStatModifier(stats.dex);
  const hp = Math.max(
    8,
    charClass.hitDie + conMod + (level - 1) * Math.max(3, Math.ceil(charClass.hitDie / 2) + conMod)
  );
  const ac = Math.max(11, charClass.baseArmorClass + Math.min(2, Math.max(0, dexMod)));

  const rollRange = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

  const health = (() => {
    switch (charClass.id) {
      case 'warrior':
      case 'paladin':
        return rollRange(105, 160) + Math.max(0, conMod) * 4;
      case 'ranger':
      case 'cleric':
      case 'bard':
        return rollRange(80, 125) + Math.max(0, conMod) * 3;
      default:
        return rollRange(60, 100) + Math.max(0, conMod) * 3;
    }
  })();

  const mana = (() => {
    switch (charClass.id) {
      case 'mage':
      case 'warlock':
        return rollRange(105, 165);
      case 'cleric':
      case 'bard':
        return rollRange(80, 135);
      case 'paladin':
      case 'ranger':
        return rollRange(45, 85);
      default:
        return rollRange(15, 45);
    }
  })();

  const strength = (() => {
    switch (charClass.id) {
      case 'warrior':
      case 'paladin':
        return Math.max(stats.str, rollRange(16, 26));
      case 'ranger':
      case 'cleric':
      case 'rogue':
        return rollRange(11, 20);
      default:
        return rollRange(8, 16);
    }
  })();

  const weapon = pickRandom(charClass.weapons);
  const armor = pickRandom(charClass.armors);
  const relic = pickRandom(charClass.relics);
  const trait = pickRandom(charClass.traits);

  const bio = generateCharacterBackstory(
    {
      name,
      ancestry,
      homeland,
      temperament,
      weapon,
      relic,
      charClass,
      bio: '',
    },
    usedBackstories
  );

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    charClass,
    ancestry,
    homeland,
    temperament,
    level,
    health,
    mana,
    strength,
    hp,
    ac,
    stats,
    weapon,
    armor,
    relic,
    trait,
    bio,
    portraitSeed: 1,
    createdAt: Date.now(),
  };
}
