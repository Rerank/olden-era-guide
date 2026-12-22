/** Раздел «Существа». Тексты свойств и способностей — в данных, src/data/en/creatureDetails.ts. */
export const creatures = {
  title: 'Creatures',
  /** «149 creatures» — формы для числа, см. shared/plural.ts (по-английски few = many) */
  count: { one: 'creature', few: 'creatures', many: 'creatures' },
  /** на плитке главной: «6 factions and neutrals» */
  factions: '{count} factions and neutrals',
  empty: 'No creature matches these filters.',

  // Фильтры
  faction: 'Faction',
  prop: 'Property',
  tier: 'Tier',
  attack: 'Attack',
  /** тип атаки — три группы, как их называет игра */
  attackGroups: { melee: 'Melee', ranged: 'Ranged', reach: 'Long Reach' },
  propCount: { one: 'property', few: 'properties', many: 'properties' },
  propMenu: 'Filter by properties',
  propSearch: 'Find a property',
  propNone: 'No such property',
  propHint: 'Showing creatures with at least one of the checked properties.',
  propClear: 'Reset',
  propDone: 'Done',
  /** строка мини-карточки свойства */
  propPreview: 'Property · {count} · click to show them all',
  /** подсказка после «all N creatures ›»: «Flying: 36 creatures» */
  familyToast: '{family}: {count}',

  // Список
  /** подгруппа: «Tier III» и справа прирост ранга фракции */
  tierGroup: 'Tier {tier}',
  growth: '+{growth} per week',

  // Карточка
  prev: 'Previous creature',
  next: 'Next creature',
  base: 'base',
  upgraded: 'upgrade',
  stats: {
    attack: 'Attack',
    defense: 'Defense',
    damage: 'Damage',
    hp: 'HP',
    initiative: 'Initiative',
    speed: 'Speed',
  },
  morale: 'Morale',
  luck: 'Luck',
  always: 'always',
  range: '{min} to {max}',

  traits: 'Properties',
  traitKinds: { attack: 'attack', move: 'movement', type: 'creature type' },
  /** «all 36 ›» — фильтр списка по свойству */
  who: 'all {count} ›',
  /** ответный удар, когда он не обычный: «Counterattack — with a shot, full damage.» */
  counter: 'Counterattack — {how}, {damage}.',
  counterHow: { melee: 'in melee', ranged: 'with a shot' },
  counterDamage: {
    full: 'full damage',
    half: '−50% damage',
    double: 'double damage',
    other: 'damage ×{mult}',
  },

  abilities: 'Abilities',
  passive: 'Passive ability',
  energy: 'focus {count}',
  cooldown: 'cooldown {count}',

  line: 'Upgrade line',
  lineNote: 'green — what grew after the upgrade',
  lineCreature: 'Creature',
  /** столбцы таблицы: сокращение и полное название */
  lineColumns: {
    attack: ['Atk', 'Attack'],
    defense: ['Def', 'Defense'],
    damage: ['Dmg', 'Damage'],
    hp: ['HP', 'HP'],
    initiative: ['Init', 'Initiative'],
    speed: ['Spd', 'Speed'],
  },

  hire: 'Hire',
  /** цена: «2400 Gold and 2 Gems» — формы ресурса после числа */
  resources: {
    gold: { one: 'Gold', few: 'Gold', many: 'Gold' },
    wood: { one: 'Wood', few: 'Wood', many: 'Wood' },
    ore: { one: 'Ore', few: 'Ore', many: 'Ore' },
    mercury: { one: 'Mercury', few: 'Mercury', many: 'Mercury' },
    dust: { one: 'Alchemical Dust', few: 'Alchemical Dust', many: 'Alchemical Dust' },
    crystals: { one: 'Crystal', few: 'Crystals', many: 'Crystals' },
    gemstones: { one: 'Gem', few: 'Gems', many: 'Gems' },
  },
  and: 'and',
  /** «growth +4 per week» — число между словами моноширинным */
  hireGrowth: { before: 'growth', after: 'per week' },
  notHired: 'not hired in a town',
  /** где взять на карте — объекты раздела «Объекты» */
  places: {
    title: 'Where to get on the map',
    dwelling: 'dwelling: {weekly} per week',
    growth: ', growth in towns +{growth}',
    /** «guard 6 + 6» — отряды через плюс */
    guard: 'guard {guard}',
    reward: 'a stack for defeating the guard: {count}, once per game',
    lair: 'lair: {weekly} per week after defeating its guards — two dragons of the same kind; the guards return every week and grow stronger after each victory over them',
  },

  heroes: 'Heroes with this specialty',
  hint: '↑ ↓ — neighboring creatures.',
}
