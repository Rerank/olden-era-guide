import { RULES } from '../domain/rules'

/**
 * Границы и шаг полей ввода — общие для калькулятора и армий (количество
 * в отряде). Это настройки формы, а не правила игры, поэтому они не в domain/.
 *
 * Раскладываются прямо в поле: `<NumberField {...F.hp} />`. Отдельного слоя
 * валидации нет — поле само не выпустит наружу значение вне границ.
 */
export const F = {
  hp: { min: 1, max: 9999, step: 1 },
  /** верхнюю границу задаёт hp стороны, поэтому здесь только минимум */
  topHp: { min: 1, max: 9999, step: 1 },
  /** трёхзначные — с запасом на баффы; с бонусом героя в поле видна сумма, до 1098 */
  attack: { min: 0, max: 999, step: 1 },
  defense: { min: 0, max: 999, step: 1 },
  damage: { min: 0, max: 9999, step: 1 },
  count: { min: 1, max: 9999, step: 1 },
  hero: { min: 0, max: 99, step: 1 },
  /** шаг 10: в игре штраф набегает по −10% за гекс свыше трёх */
  rangePenalty: { min: 0, max: RULES.rangePenaltyMax, step: 10 },
  outgoing: { min: 0, max: 500, step: 5 },
  incoming: { min: 0, max: 100, step: 5 },
} as const
