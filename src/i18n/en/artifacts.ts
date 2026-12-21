/** Раздел «Артефакты». Тексты самих артефактов — в данных, src/data/en/artifacts.ts. */
export const artifacts = {
  title: 'Artifacts',
  /** «126 artifacts» — формы для числа, см. shared/plural.ts (по-английски few = many) */
  count: { one: 'artifact', few: 'artifacts', many: 'artifacts' },
  setCount: { one: 'set', few: 'sets', many: 'sets' },
  items: { one: 'item', few: 'items', many: 'items' },
  empty: 'No artifact matches these filters.',

  // Фильтры
  slot: 'Slot',
  rarity: 'Rarity',
  /** редкость 1–5: в карточке — «Rare», в фильтре — тоже */
  rarities: {
    1: { name: 'Common', plural: 'Common' },
    2: { name: 'Rare', plural: 'Rare' },
    3: { name: 'Epic', plural: 'Epic' },
    4: { name: 'Legendary', plural: 'Legendary' },
    5: { name: 'Mythic', plural: 'Mythic' },
  },

  // Список
  columns: { artifact: 'Artifact', rarity: 'Rarity' },
  setTag: 'set',

  // Карточка
  prev: 'Previous artifact',
  next: 'Next artifact',
  effect: 'Effect',
  effectAndUpgrade: 'Effect and upgrade',
  noUpgrade: '— cannot be upgraded',
  baseEffect: 'Base effect',
  upgrade: 'Upgrade',
  upgradeLevels: 'Upgrades up to level 10',
  /** «· 300 Dust» после подписи улучшения */
  dust: 'Dust',
  dustFurther: 'for the first one, more after that',
  levelsTable: 'Upgrade costs by level',
  levelsRows: { level: 'Level', cost: 'Dust', total: 'Total' },
  /** заголовок блока набора: «Set “Titan’s Armor”» */
  set: 'Set “{name}”',
  scrolls: 'Spells in the scroll',
  /** «— 12, one per scroll» */
  scrollsNote: '— {count}, one per scroll',
  hint: '↑ ↓ — neighboring artifacts.',
}
