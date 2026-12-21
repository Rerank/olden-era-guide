/** Раздел «Герои». Тексты специализаций — в данных, src/data/en/heroes.ts. */
export const heroes = {
  title: 'Heroes',
  /** «108 heroes» — формы для числа, см. shared/plural.ts (по-английски few = many) */
  count: { one: 'hero', few: 'heroes', many: 'heroes' },
  specCount: { one: 'specialization', few: 'specializations', many: 'specializations' },
  empty: 'No hero matches these filters.',

  // Фильтры
  faction: 'Faction',
  type: 'Type',
  spec: 'Specialization',
  /** тип героя: в карточке — «warrior», в фильтре и подгруппе списка — «Warriors» */
  types: {
    might: { name: 'warrior', plural: 'Warriors' },
    magic: { name: 'mage', plural: 'Mages' },
  },

  // Карточка
  prev: 'Previous hero',
  next: 'Next hero',
  /** атака, защита, сила магии, знания — в порядке данных */
  stats: ['Attack', 'Defense', 'Spell Power', 'Knowledge'],
  specTitle: 'Specialization',
  growth: 'Growth with hero level',
  /** существо специализации: «tier III creature» */
  creatureTier: 'tier {tier} creature',
  sameSpec: 'Same specialization',
  start: 'Starting skills and magic',
  /** уровень стартового навыка — строчными, см. t.skills.levels */
  factionSkill: 'faction',
  spell: 'spell',
  masterful: '✦ masterful',
  /** элитные классы, доступные герою по фракции и типу */
  eliteClasses: 'Elite Classes',
  army: 'Starting army',
  armyNote: '— units in each stack',
  hint: '↑ ↓ — neighboring heroes.',
}
