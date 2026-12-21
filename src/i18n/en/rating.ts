/**
 * Строки рейтинга существ: t.rating.…
 */
export const rating = {
  // Рейтинг существ
  title: 'Creature rating',
  lead:
    'Compares creatures of one tier — by HP, Attack, Defense and Damage, one by one or as stacks ' +
    'of weekly growth. Speed, Initiative and unique abilities are not taken into account.',
  /**
   * Пояснения под «Подробнее»; термины в начале первых трёх строк — damageIndex,
   * hardinessIndex, powerIndex
   */
  notes: {
    damage:
      'average damage × K(attack − opponent’s defense). How much damage one creature deals to the opponent.',
    hardiness:
      'HP × K(defense − opponent’s attack). How much of the opponent’s damage it takes to kill one creature.',
    power:
      '√(damage index × hardiness index). The balance of offense and toughness: a durable creature without damage ' +
      'defeats no one, so the indices are multiplied, not added.',
    /** K — тот же множитель, что в калькуляторе: domain/damage.ts; 18 существ ранга — см. notePool */
    opponent:
      'The opponent is the average creature of a tier: the average Attack and Defense of all 18 of its creatures. ' +
      'By default it is the creature’s own tier; another one can be chosen in the filters. ' +
      'K is the multiplier from the difference between Attack and Defense, as in the damage calculator: the first point ' +
      'of difference gives +4%, each next one 0.04% less. That is why who is stronger depends on the opponent: ' +
      'against weak targets Attack is worth less than against equal ones.',
    growth:
      'With growth, the comparison is not between single creatures but between stacks of base weekly growth: ' +
      'the index is multiplied by the growth.',
  },
  category: 'Rating category',
  /**
   * Категории рейтинга: карточка выбора, заголовок таблицы и подпись
   * в шапке сводки — поштучно и за неделю
   */
  categories: {
    damage: {
      title: 'Damage',
      // «with Attack» — чтобы категорию не путали с характеристикой «Damage»
      desc: 'How much damage creatures deal, Attack included',
      table: 'Rating by damage potential',
      tableWeekly: 'Rating by weekly damage',
      summary: 'damage',
      summaryWeekly: 'weekly damage',
    },
    hardiness: {
      title: 'Hardiness',
      desc: 'How much damage creatures withstand, Defense included',
      table: 'Rating by hardiness potential',
      tableWeekly: 'Rating by weekly hardiness',
      summary: 'hardiness',
      summaryWeekly: 'weekly hardiness',
    },
    power: {
      title: 'Power',
      desc: 'Damage and hardiness together',
      table: 'Rating by power',
      tableWeekly: 'Rating by weekly power',
      summary: 'power',
      summaryWeekly: 'weekly power',
    },
  },

  // Фильтры рейтинга
  filters: 'Filters',
  /** подпись фильтра и строки таблицы: «Tier III» */
  tier: 'Tier',
  faction: 'Faction',
  /** фильтр по виду существ: базовые, улучшенные или все */
  kind: 'Creatures',
  kinds: {
    all: 'All',
    base: 'Base',
    upgraded: 'Upgraded',
  },
  /** против кого считаются индексы: среднее существо своего ранга или одного из рангов */
  opponent: 'Opponent',
  opponentOwn: 'Own tier',
  weekly: 'Include growth',
  weeklyHint: 'Compares stacks of base weekly growth instead of single creatures',

  // Таблица рейтинга
  columns: {
    place: '#',
    name: 'Creature',
    faction: 'Faction',
    growth: 'Growth',
    value: 'Index',
    valueWeekly: 'Per week',
    share: '% of leader',
    solo: 'Single',
  },
  /**
   * Характеристики: заголовки столбцов — их набор делает прописными — и строка
   * под именем на узком экране: «atk 6 · dmg 4–6»
   */
  stats: {
    attack: 'atk',
    damage: 'dmg',
    hp: 'hp',
    defense: 'def',
  },
  empty: 'Nothing found. Loosen the filters.',
  /**
   * Начало примечания под таблицей — среди кого считаются места: зависит
   * от фильтра «Существа». Числа охраняет тест в creatures.test.ts
   */
  notePool: {
    all: 'Place and % of leader are counted among all 18 creatures of the tier.',
    base: 'Place and % of leader are counted among the 6 base creatures of the tier; upgraded ones do not take part.',
    upgraded:
      'Place and % of leader are counted among the 12 upgraded creatures of the tier; base ones do not take part.',
  },
  note:
    'The tier and faction filters do not change them. An equal index means a shared place, and the next one is skipped. ' +
    'Damage is shown as in the game; the calculation uses the average.',
  /** добавляется к note: против кого посчитано; {tier} — римская цифра */
  noteOpponent: {
    own: 'The opponent is the average creature of its own tier.',
    tier: 'The opponent is the average tier {tier} creature: Attack {attack}, Defense {defense}.',
  },
  /** добавляется к note, когда учитывается прирост */
  noteWeekly:
    'Growth is the base one, without buildings or bonuses; upgrades have the same growth as the base creature. ' +
    '“Single” is the place without growth: ▲ moved up, ▼ moved down.',

  // Сводка по фракциям
  summaryTitle: 'Summary by faction',
  /**
   * Справа в шапке сводки, после него — категория и вид существ, если выбраны
   * не все: «average % of leader · damage · base»
   */
  summaryAside: 'average % of leader',
  summaryKinds: {
    base: 'base',
    upgraded: 'upgraded',
  },
  summaryAverage: 'Average',
  /** пояснение под сводкой: что за числа в ячейках; за ним — пример из текущей сводки */
  summaryNote:
    'The number is how much the faction’s creatures score on average relative to the leader of their tier, in percent.',
  /**
   * Пример под сводкой: откуда берутся 100% и как получилось число в ячейке.
   * I ранг, фракция — первая по сводке без лидера ранга; пересчитывается
   * вместе со сводкой. {leaders} — «Faun Swordswoman (Grove)»
   */
  summaryExampleLeader: 'For example, in tier {tier} 100% is the tier leader, {leaders}.',
  summaryExampleLeaders: 'For example, in tier {tier} 100% are the tier leaders: {leaders}.',
  /** {creatures} — «Ravager 60.0%, Parasite 53.1% and Watcher 53.1%» */
  summaryExample: 'The {faction} faction has {creatures} here — {share} on average.',
  /** то же, когда у фракции в ранге одно существо — при фильтре «Базовые» */
  summaryExampleSingle:
    'The {faction} faction has {creatures} here — that is the number in the cell.',
  summaryExampleAverage: '“Average” is the same across all tiers: {average}.',
  /** выбраны не все ранги — «Среднее» по показанным */
  summaryExampleAverageSelected: '“Average” is the same across the selected tiers: {average}.',
  summaryBest: 'Bold — the best faction of the tier.',
  /** выбраны не все фракции — лучшая и худшая среди показанных */
  summaryBestSelected: 'Bold — the best of the selected factions in the tier.',
}
