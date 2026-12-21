/** Раздел «Законы». Тексты самих законов — в данных, src/data/en/laws.ts. */
export const laws = {
  title: 'Laws',
  /** «31 laws» — формы для числа, см. shared/plural.ts (по-английски few = many) */
  count: { one: 'law', few: 'laws', many: 'laws' },
  /** печати — в английской игре «Law Points» */
  seals: { one: 'Law Point', few: 'Law Points', many: 'Law Points' },
  /** «after 5 Law Points» */
  sealsAfter: { one: 'Law Point', few: 'Law Points', many: 'Law Points' },
  factionCount: { one: 'faction', few: 'factions', many: 'factions' },

  // Фракция и планировщик
  faction: 'Faction',
  panel: 'Faction and planner',
  planner: 'Planner',
  plannerHint: 'choose law levels — I’ll count the Law Points and unlocked tiers',

  // Дерево
  /** «Temple laws» */
  treeTitle: '{faction} laws',
  /** по-русски — родительный падеж; по-английски — просто названия фракций */
  genitive: {
    temple: 'Temple',
    necropolis: 'Necropolis',
    grove: 'Grove',
    hive: 'Hive',
    schism: 'Schism',
    dungeon: 'Dungeon',
  },
  /** сводка без планировщика: «31 laws · all levels — 150 Law Points» */
  summary: '{laws} · all levels — {seals}',
  columns: {
    rank: 'Tier',
    faction: 'Faction',
    factionNote: '— economy and heroes',
    army: 'Army',
    armyNote: '— bonuses to troops',
  },
  rank: 'Tier {rank}',
  openNow: 'unlocked from the start',
  after: 'after {count}',
  opened: 'unlocked',
  need: '{count} more',
  /** подпись цены уровней при наведении: «Cost in Law Points: lvl 1 — 3, lvl 2 — 2» */
  price: 'Cost in Law Points: {list}',
  priceLevel: 'lvl {level} — {cost}',
  notes:
    'The numbers on the right are the cost of law levels in Law Points. Values separated by “/” are the effect by level. Each faction level gives a Law Point, up to 100 per game.',

  // Планировщик
  /** «12 of 100 Law Points» — первое число жирным */
  spentOf: 'of {total} Law Points',
  allOpen: 'all tiers unlocked',
  oneOpen: 'tier {rank} unlocked',
  someOpen: 'tiers {first}–{last} unlocked',
  toNext: '{count} more to tier {rank}',
  tooMany: 'you can’t collect that many Law Points in one game',
  invalid: '{count} in locked tiers',
  reset: 'Reset',
  steps: 'Level of the law “{name}”',
  step: 'lvl {level}',
  take: 'Take up to level {level}',
  drop: 'Remove this level',
}
