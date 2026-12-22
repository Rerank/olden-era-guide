/** Раздел «Объекты» — объекты карты приключений. Тексты самих объектов — в данных, src/data/en/objects.ts. */
export const objects = {
  title: 'Map Objects',
  count: { one: 'object', few: 'objects', many: 'objects' },
  dwellingCount: { one: 'dwelling', few: 'dwellings', many: 'dwellings' },
  empty: 'No object matches these filters.',

  // Фильтры
  group: 'Group',
  /** ключи — ObjectGroupId: name — кнопка фильтра, title — заголовок группы в списке */
  groups: {
    battle: { name: 'For victory', title: 'Rewards for victory' },
    income: { name: 'Income', title: 'Mines and income' },
    hero: { name: 'Hero growth', title: 'Hero growth' },
    magic: { name: 'Magic', title: 'Magic' },
    bonus: { name: 'Bonuses', title: 'Temporary bonuses' },
    find: { name: 'Finds', title: 'Finds' },
    dwelling: { name: 'Dwellings', title: 'Dwellings' },
    trade: { name: 'Trade', title: 'Purchase and exchange' },
  },
  /** «Dwellings · other» — гильдия наёмников и другие без своего существа */
  otherDwellings: 'other',
  guard: 'Guard',
  guards: { yes: 'Yes', no: 'No' },

  /** как часто можно посетить — ключи ObjectVisit */
  visits: {
    once: 'once per game',
    weekly: 'once per week, first hero',
    hero: 'once for each hero',
    heroWeekly: 'once per week for each hero',
    heroDaily: 'once per day for each hero',
    always: 'no limit',
    owned: 'while you control it',
    lair: 'one battle per week',
    restocked: 'refreshes every week',
  },

  // Карточка: охрана и награда
  prev: 'Previous object',
  next: 'Next object',
  guardAndReward: 'Guard and reward',
  /** только когда отряды охраны разные */
  guardOrder: 'in the same order as in the game window before the battle',
  guardScale:
    'Guard numbers are for the Hard (100%) setting of Enemy Strength. They differ on other settings.',
  chance: 'Chance',
  reward: 'Reward',
  mayDrop: 'Possible rewards',
  /** между наградами на выбор */
  or: 'or',
  /** «Common artifact», «3 Legendary artifacts» — ключи Artifact['rarity'] */
  artifacts: {
    1: { one: 'Common artifact', few: 'Common artifacts', many: 'Common artifacts' },
    2: { one: 'Rare artifact', few: 'Rare artifacts', many: 'Rare artifacts' },
    3: { one: 'Epic artifact', few: 'Epic artifacts', many: 'Epic artifacts' },
    4: { one: 'Legendary artifact', few: 'Legendary artifacts', many: 'Legendary artifacts' },
    5: { one: 'Mythic artifact', few: 'Mythic artifacts', many: 'Mythic artifacts' },
  },
  /** «one of 3 Rare artifacts» — артефакты в форме many */
  oneOf: 'one of {count} {artifacts}',
  curses: 'and one of the curses for 2 days:',
  noCurse: 'no curse',

  // Карточка: поле боя
  placement: 'Placement',
  heroCells: 'Cells for your troops. The “Tactics” skill does not add new ones.',
  heroCellsWider: 'Cells for your troops. The “Tactics” skill adds more.',

  // Карточка: жилище
  hire: 'Hire',
  weekly: 'Per week',
  growth: 'Growth in towns',

  // Карточка: цены и обмен
  cost: 'Cost',
  costPer: { skill: 'Cost of one skill', conversion: 'Cost of one conversion' },
  spells: 'Which spells are offered',
  /** «Tier II — 60%» */
  spellRank: 'Tier {rank} — {chance}%',
  skills: 'Which skills',
  skillsNote: 'with equal chances',
  tiers: {
    upgrade: { title: 'Upgrade cost', note: 'as a percentage of the usual cost, by creature tier' },
    chance: { title: 'Tier chance', note: 'for each of the three creatures' },
  },
  exchange: 'Rate',
  sells: 'For sale',
  converts: 'How many creatures are needed',
  /** «for one Lich Dragon» */
  convertsTo: 'for one {creature}',
  hint: '↑ ↓ — neighboring objects.',
}
