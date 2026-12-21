/** Раздел «Элитные классы» — классы и таланты. Тексты самих классов — в данных, src/data/en/eliteClasses.ts. */
export const classes = {
  title: 'Elite Classes',
  /** «24 classes», «20 talents» — формы для числа, см. shared/plural.ts (по-английски few = many) */
  classCount: { one: 'class', few: 'classes', many: 'classes' },
  talentCount: { one: 'talent', few: 'talents', many: 'talents' },
  /** «needed for 1 class / 3 classes» — по-английски падежа нет */
  classCountOf: { one: 'class', few: 'classes', many: 'classes' },
  empty: 'No class or talent matches these filters.',

  // Фильтры
  show: 'Show',
  shows: { class: 'Classes', talent: 'Talents' },
  faction: 'Faction',

  // Список
  talentsGroup: 'Talents',
  talentsNote:
    'A pair of talents unlocks an elite class. On the right — the classes that need the talent.',
  /** метка в строке класса; у классов для всех метки нет */
  typeTags: { might: 'warrior', magic: 'mage' },
  /** подсказка у пары значков в строке класса: «Warrior + Custodian» */
  pair: '{first} + {second}',
  /** подсказка у значков классов в строке таланта */
  neededForTitle: 'Needed for: {classes}',

  // Карточка
  prev: 'Previous',
  next: 'Next',
  classTag: 'Elite Class',
  talentTag: 'Talent',
  forAll: 'for all heroes',
  /** кому доступен класс */
  types: {
    might: 'warriors only',
    magic: 'mages only',
    both: 'for warriors and mages',
  },
  effect: 'Effect',
  bonus: 'Bonus',
  howTo: 'How to get',
  howToNote: '— learn both talents',
  howToRule:
    'The class unlocks as soon as the hero has both talents. A hero has at most three talents and only one elite class.',
  /** «Other Temple classes» — фракция из t.laws.genitive (по-английски — просто название) */
  others: 'Other {faction} classes',
  neededFor: 'Needed for the classes',
  neededForNote: '— together with the other talent of the pair',
  /** «Temple · warriors only · also needs Custodian» */
  partner: 'also needs',

  // Правила получения талантов
  rules: 'How a hero gets talents',
  /** «levels 8, 18 and 50» */
  levels: 'level {levels}',
  levelsRange: 'levels {from}–{to}',
  guaranteed: 'a choice of three talents — always',
  chance: 'with a {percent}% chance one of the offered skills is a talent',
  always: 'one of the offered skills is always a talent',
  rulesNote:
    'A hero has at most three talents, and each one gives its bonus right away. A pair of talents unlocks an elite class — a hero has only one. Talents are available to all factions, warriors and mages.',
  hint: '↑ ↓ — neighboring classes and talents.',
}
