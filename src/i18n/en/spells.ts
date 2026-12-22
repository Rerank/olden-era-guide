/** Раздел «Заклинания». Тексты самих заклинаний — в данных, src/data/en/spells.ts. */
export const spells = {
  title: 'Spells',
  /** «57 spells» — формы для числа, см. shared/plural.ts (по-английски few = many) */
  count: { one: 'spell', few: 'spells', many: 'spells' },
  empty: 'No spell matches these filters.',

  // Фильтры
  school: 'School',
  rank: 'Tier',
  use: 'Use',
  uses: {
    all: 'All',
    combat: 'Battle',
    adventure: 'Global Map',
  },

  // Список
  columns: { spell: 'Spell', rank: 'Tier', mana: 'Mana' },
  /** ✦ у названия */
  hasMasterful: 'Has a masterful version',
  adventureTag: 'map',

  // Карточка
  prev: 'Previous spell',
  next: 'Next spell',
  rankTag: 'tier {rank}',
  combat: 'battle',
  adventure: 'global map',
  mana: 'mana',
  power: 'Hero’s Spell Power',
  powerUsed: 'The numbers below are calculated for this Spell Power',
  powerUnused: 'This spell does not depend on Spell Power',
  /** расшифровка сокращения «SP» в тексте */
  powerAbbr: 'hero’s Spell Power',
  action: 'Effect',
  level1: 'Level 1',
  upgrades: 'Upgrades',
  upgradesNote: '— changes from the previous level',
  /** «Lvl 2» перед изменением уровня */
  level: 'Lvl {level}',
  /** справа от строки улучшения: «total: 520» — значение уровня для силы магии героя */
  levelTotal: 'total:',
  masterful: '✦ Masterful version',
  /** подпись над героями с искусной версией — форма по их числу, см. shared/plural.ts */
  masterfulHeroes: {
    one: 'Known by the hero',
    few: 'Known by the heroes',
    many: 'Known by the heroes',
  },
  heroLevel: 'The hero must be at least level {level} to learn this spell.',
  notes: 'SP — hero’s Spell Power. Mana — without upgrades and hero bonuses.',
  hint: '↑ ↓ — neighboring spells.',
}
