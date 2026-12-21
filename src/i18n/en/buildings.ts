/**
 * Строки планировщика построек: t.buildings.… Названия и описания построек —
 * в данных, src/data/buildings.ts (английские — src/data/en/buildings.ts).
 */
export const buildings = {
  title: 'Building planner',
  lead:
    'Mark what is already built and choose your goals — the plan will count resources and days: ' +
    'one building per day in each town.',
  /** пояснения под «Подробнее» */
  notes: [
    'A goal is a building you have chosen. Everything it needs that is not built yet ' +
      'the plan adds by itself and puts earlier: just like in the game, the goal can’t be built without it.',
    'Main Building I and the tier 1 dwelling are built from the start of the game on all map templates — ' +
      'they are already marked. If more is built in your town, mark it with the check box in the corner of the picture.',
    'You can have several plans — to compare strategies or factions. Each plan has its own ' +
      'towns. The plan is stored in this browser and survives a page reload.',
    'The data comes from the official game wiki and the game files, checked against in-game screenshots.',
  ],

  /** «Plan 2» */
  planName: 'Plan {n}',
  /** «Town 2» */
  townName: 'Town {n}',
  addPlan: 'Plan',
  addTown: 'Town',
  removePlan: 'Delete {name}',
  removeTown: 'Remove {name}',
  towns: 'Towns',
  faction: 'Faction',
  /** формы для числа, см. shared/plural.ts (по-английски few = many) */
  townCount: { one: 'town', few: 'towns', many: 'towns' },
  dayCount: { one: 'day', few: 'days', many: 'days' },
  buildCount: { one: 'building', few: 'buildings', many: 'buildings' },
  noTargets: 'no goals',
  noPlan: 'no plan',
  fits: 'on time',
  late: 'not on time',

  // Клетка постройки
  built: 'built',
  /** подпись галочки: «Mark as built: Bank» */
  markBuilt: 'Mark as built',
  unmarkBuilt: 'Unmark “built”',
  info: 'Description',
  /** к названию в подписи клетки для скринридера: «Bank — goal» */
  statusTarget: 'goal',
  statusRequired: 'needed for a goal',

  // Обозначения под сеткой
  legend: {
    title: 'Legend',
    built: 'built',
    target: 'goal',
    required: 'needed for a goal',
    none: 'not built',
    day: 'plan day',
    late: 'next week',
  },

  // Описание постройки — подсказка при наведении и окно «i»
  weekly: 'Creature growth: +{n} per week.',
  upgrades: 'Choose one upgrade of three',
  cost: 'Cost',
  startBuilt: 'Built from the start on all templates.',
  requires: 'Requires',
  hints: {
    built: '✓ in the corner — unmark “built”',
    target: 'Click — remove from the plan',
    required: 'Needed for a goal · click — make it a goal',
    none: 'Click — add to the plan · ✓ in the corner — already built',
  },
  /** кнопки окна «i» */
  actions: {
    add: 'Add to plan',
    remove: 'Remove from plan',
    promote: 'Make it a goal',
    markBuilt: 'Already built',
    unmarkBuilt: 'Unmark “built”',
  },

  // Панель плана справа
  today: 'Today',
  todayGroup: 'Today’s day of the week',
  /** «D3» — день недели, как в углу экрана игры */
  weekday: 'D{n}',
  clear: 'Clear',
  empty:
    'Click a building in the grid — it becomes a goal, and the plan adds everything it needs ' +
    'by itself. The check box in the corner of a picture marks what is already built.',
  verdictFits: 'You make it this week: the last day is D{day}.',
  /** «2 more days» — число с формой слова подставляется в {days} */
  verdictLate: 'You don’t make it this week: {days} more next week.',
  total: 'Total resources',
  byDay: 'By day',
  todayNote: 'today',
  /** «day 3» — номер дня плана */
  dayNote: 'day {n}',
  weekEnd: 'End of week',

  /** названия ресурсов: подпись иконки */
  resources: {
    gold: 'Gold',
    wood: 'Wood',
    ore: 'Ore',
    gemstones: 'Gems',
    crystals: 'Crystals',
    mercury: 'Mercury',
    dust: 'Alchemical Dust',
    graal: 'Grail',
  },
}
