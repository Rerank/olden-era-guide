/**
 * Строки калькулятора урона: t.calculator.…
 */
export const calculator = {
  // Шапка калькулятора
  title: 'Incoming damage calculator',
  /** слагаемые разделены « × »: по нему шапка разбивает формулу для переноса строк */
  headerFormula: 'damage = count × damage × K(ATK − DEF) × (100% + out − in) × (100% − penalty)',
  /**
   * Пояснения под «Подробнее»; термины в начале строк — K из формулы
   * и подписи полей outgoing и incoming
   */
  formulaNotes: {
    /** множитель атаки/защиты; опорные значения посчитаны по domain/damage.ts */
    multiplier:
      'the multiplier from the difference between Attack and Defense, hero bonuses included. The first point of difference ' +
      'gives +4% damage, each next one 0.04% less, and growth stops after a difference of 100. ' +
      'If Attack is higher than Defense, damage is multiplied by K; if lower, divided: a difference of ±10 gives ' +
      '×1.38 and ×0.72, ±20 — ×1.72 and ×0.58. Equal bonuses of both heroes cancel each other out.',
    outgoing: 'the damage bonus in percent of the one who strikes (skills, spells, artifacts).',
    incoming: 'the reduction of incoming damage in percent, same as above.',
    where: 'Both are set in the “Additional” block of each side.',
    floor: 'Together they cut damage by no more than 90%, and the penalty applies on top of that.',
    /**
     * Как вписать несколько бонусов: в игре бонусы из разных слоёв перемножаются,
     * а поле одно — см. «Ограничения» в DEVELOPMENT.md
     */
    stacking:
      'In the game, bonuses from different sources often multiply rather than add up: ' +
      '+20% and +10% give +32% (1.2 × 1.1), not +30%. For approximate damage you can add them up, ' +
      'but the larger the bonuses, the bigger the error: +20%, +10% and +50% give +80% when added ' +
      'and +98% when multiplied.',
    abilities: 'The calculator does not take unique creature abilities into account.',
  },

  // Стороны
  attacker: 'Attacker',
  defender: 'Defender',
  swapSides: 'Swap sides',

  // Герой и параметры существа
  hero: 'Hero',
  template: 'Template',
  /** шаблон без существа; имена существ — в data/creatures.ts */
  customTemplate: 'Custom',
  hp: 'HP',
  hpCurrent: 'HP of the top creature',
  hpMax: 'Max HP of the creature',
  attack: 'Attack',
  defense: 'Defense',
  damage: 'Damage',
  damageMin: 'Minimum damage',
  damageMax: 'Maximum damage',
  count: 'Count',
  ranged: 'Ranged attack',
  penalty: 'Penalty',
  penaltyHint:
    '−10% for each hex beyond three, but no more than −50%. Some creatures have no penalty',
  weakCounter: 'Counterattack 50%',
  weakCounterHint: 'A shooter caught in melee counterattacks at half strength',

  // Дополнительные параметры
  extra: 'Additional',
  extraMarker: 'some parameters are changed',
  outgoing: 'Outgoing dmg bonus',
  incoming: 'Incoming dmg reduction',

  // Кнопки
  strike: 'Strike',
  pin: 'Pin',
  unpin: 'Unpin',
  pinnedTitle: 'Pinned',
  counterCard: 'Counterattack',
  strikeCard: 'Strike on the defender',
  breakdown: 'Breakdown',
  damageGenitive: 'damage',
  outgoingShort: 'out.',
  incomingShort: 'in.',
  penaltyShort: 'penalty',

  // Куски слепка: «Custom · HP 35 · attack 10+4 · … · out. +25% · in. −0%»
  hpShort: 'HP',
  attackShort: 'attack',
  defenseShort: 'def.',
  damageShort: 'damage',
  outgoingSnapshot: 'out.',
  incomingSnapshot: 'in.',

  colMin: 'min',
  colMax: 'max',
  colAvg: 'avg',
  rowDamage: 'Damage taken',
  rowKilled: 'Killed',
  rowSurvived: 'Survived',
  rowHp: 'HP',
}
