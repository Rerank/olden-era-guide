/** Раздел «Навыки». Тексты самих навыков — в данных, src/data/en/skills.ts. */
export const skills = {
  title: 'Skills',
  /** «31 skills» — формы для числа, см. shared/plural.ts (по-английски few = many) */
  count: { one: 'skill', few: 'skills', many: 'skills' },
  subskillCount: { one: 'subskill', few: 'subskills', many: 'subskills' },
  category: 'Category',

  /** уровень навыка: в дереве — с прописной, в подписи поднавыка — строчными */
  levelNames: { basic: 'Basic', advanced: 'Advanced', expert: 'Expert' },
  levels: { basic: 'basic', advanced: 'advanced', expert: 'expert' },
  /** «Might skill» в шапке карточки — по категории */
  categorySingular: {
    might: 'Might skill',
    magic: 'Magic skill',
    general: 'General skill',
    faction: 'Faction skill',
  },
  /** метка в строке списка; у фракционных — название фракции */
  accessTags: { warrior: 'warriors', mage: 'mages' },
  access: {
    warrior: 'warriors only',
    mage: 'mages only',
    faction: '{faction} only',
  },

  // Карточка
  prev: 'Previous skill',
  next: 'Next skill',
  tree: 'Levels and subskills',
  /** подпись ветки поднавыков: «one of three» — число словом, если их три */
  choice: 'Choose one subskill of {count}',
  three: 'three',
  givesSpell: 'Grants the spell',
  /** «×2 with the skill Luck» */
  doubledWith: 'with the skill',
  /** кнопки навыка на панели героя в бою */
  actions: 'In battle',
  actionsNote: '— buttons on the hero panel; “/” separates the basic, advanced and expert levels',
  /** «1 Focus Charge» — цена кнопки */
  energy: { one: 'Focus Charge', few: 'Focus Charges', many: 'Focus Charges' },
  boosts: 'Boosts other skills’ subskills',
  boostsNote: '— with this skill their effect is doubled',
  /** где поднавык выбирают: «Offense, advanced level» */
  subskillPlace: '{skill}, {level} level',
  hint: '↑ ↓ — neighboring skills.',
}
