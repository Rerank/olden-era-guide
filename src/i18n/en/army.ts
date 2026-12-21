/**
 * Строки сравнения армий: t.army.…
 */
export const army = {
  // Сравнение армий
  title: 'Army comparison',
  lead:
    'Compares the strength of armies head-on — by the HP, Attack, Defense and Damage of their creatures. ' +
    'Speed, Initiative and unique abilities are not taken into account.',
  /** «Army III»: номер римской цифрой добавляет armyName */
  label: 'Army',
  addArmy: 'Add army',
  removeArmy: 'Remove army',
  emptySlot: 'empty',
  addTroop: 'Add creature',
  /** «Remove stack: Swordsman» */
  removeTroop: 'Remove stack',
  /** поле количества в ячейке: «Swordsman: amount» */
  quantity: 'amount',

  // «Итог» сравнения: «Strongest army — Army I» или «Armies I and II are about equal»
  strongestArmy: 'Strongest army —',
  armiesPlural: 'Armies',
  /**
   * «Итог» сравнивает отряды единственной заполненной армии:
   * «Strongest stack — Naiad (8 units)» или «Stacks Brewling (15 units) and Naiad (8 units) are about equal»
   */
  strongestTroop: 'Strongest stack —',
  troopsPlural: 'Stacks',
  roughlyEqual: 'are about equal',
  armyNote:
    'In brackets — how far the army is behind the best one in this column; for cost — how much ' +
    'cheaper it is than the most expensive one. A difference within 1–3% should be considered a draw.',
  /** то же, когда «Итог» сравнивает отряды */
  troopNote:
    'In brackets — how far the stack is behind the best one in this column; for cost — how much ' +
    'cheaper it is than the most expensive one. A difference within 1–3% should be considered a draw.',
  /** колонка цены: подсказка у значка золота в итогах армии и в таблице «Итога» */
  gold: 'Cost in Gold',
  /** заголовок колонки цены в «Итоге» — перед значком золота: «cost 🪙» */
  cost: 'Cost',
  /** что значит значок после «cost» — для скринридера: «cost in Gold» */
  inGold: 'in Gold',
  /** пояснения под «Подробнее»; термины в начале строк — damageIndex, hardinessIndex, powerIndex */
  notes: {
    damage:
      'sum over stacks: amount × average damage × K(attack). ' +
      'How much damage the army deals in one volley against a target with no Defense.',
    hardiness:
      'sum over stacks: amount × HP × K(defense). ' +
      'How much damage the army can take before it dies if the enemy has no Attack.',
    power:
      'the square root of their product. A durable army without damage defeats no one, ' +
      'so the indices are multiplied, not added.',
    gold:
      'how much Gold it costs to hire all the stacks. Tier 7 creatures also cost a rare ' +
      'resource — Crystals, Mercury or Gems; it is not counted here.',
    /** K — тот же множитель, что в калькуляторе: domain/damage.ts */
    multiplier:
      'K is the multiplier from the difference between Attack and Defense, as in the damage calculator: the first point ' +
      'of difference gives +4%, each next one 0.04% less. An opponent with no Attack or Defense is chosen because ' +
      'stacks in an army hit creatures of all tiers: with it, the comparison barely differs ' +
      'from an army-on-army battle.',
  },
}
