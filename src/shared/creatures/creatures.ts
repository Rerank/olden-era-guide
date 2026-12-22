import {
  ATTACK_TYPES,
  CREATURE_ABILITIES,
  CREATURE_DETAILS,
  CREATURE_PROPERTIES,
  CREATURE_TYPES,
  MOVEMENT,
} from '../../data/creatureDetails'
import { CREATURE_TEMPLATES, FACTIONS, type CreatureTemplate } from '../../data/creatures'
import { HEROES } from '../../data/heroes'
import { lang } from '../../i18n'
import { nameOf } from '../names'

/**
 * Существа в справочнике: числа — из creatures.ts (их же считает
 * калькулятор), остальное — из creatureDetails.ts по тому же id.
 * Нужны разделу «Существа», поиску и героям (их армия и специализация).
 */

/** У существа справочника есть подробности; у всех из creatures.ts они есть. */
export const detailsOf = (creature: CreatureTemplate) => CREATURE_DETAILS[creature.id]

const FACTION_ORDER = new Map(FACTIONS.map((faction, index) => [faction.id, index]))

/** Порядок списка: фракция (нейтралы в конце), ранг, дальше — порядок данных. */
export const ORDERED_CREATURES = CREATURE_TEMPLATES.map((creature, index) => ({ creature, index }))
  .sort(
    (a, b) =>
      FACTION_ORDER.get(a.creature.faction)! - FACTION_ORDER.get(b.creature.faction)! ||
      a.creature.tier - b.creature.tier ||
      a.index - b.index,
  )
  .map((entry) => entry.creature)

const CREATURE_BY_ID = new Map(CREATURE_TEMPLATES.map((creature) => [creature.id, creature]))
export const creatureById = (id: string) => CREATURE_BY_ID.get(id)!

export const factionName = (creature: CreatureTemplate) =>
  FACTIONS.find((faction) => faction.id === creature.faction)!.name[lang]

/** Урон: «10–40»; постоянный — одним числом, как в игре: «150», а не «150–150». */
export const damageText = (c: CreatureTemplate) =>
  c.damageMin === c.damageMax ? String(c.damageMin) : `${c.damageMin}–${c.damageMax}`

/** Ранги, которые есть у существ: I–VII у фракций, до VIII у нейтралов. */
export const TIERS = [...new Set(CREATURE_TEMPLATES.map((creature) => creature.tier))].sort(
  (a, b) => a - b,
)

// ─── Справочные таблицы по id ───

const byId = <T extends { id: string }>(items: T[]) => new Map(items.map((item) => [item.id, item]))
const ATTACKS = byId(ATTACK_TYPES)
const TYPES = byId(CREATURE_TYPES)
const MOVES = byId(MOVEMENT)
const PROPS = byId(CREATURE_PROPERTIES)
const ABILITIES = byId(CREATURE_ABILITIES)

export const attackOf = (creature: CreatureTemplate) => ATTACKS.get(detailsOf(creature).attack)!
export const typeOf = (creature: CreatureTemplate) => TYPES.get(detailsOf(creature).type)!
export const moveOf = (creature: CreatureTemplate) => {
  const move = detailsOf(creature).move
  return move ? MOVES.get(move)! : null
}
export const propsOf = (creature: CreatureTemplate) =>
  detailsOf(creature).props.map((id) => PROPS.get(id)!)
export const abilitiesOf = (creature: CreatureTemplate) =>
  detailsOf(creature).abilities.map((id) => ABILITIES.get(id)!)

/** Тип атаки — три группы, как их называет игра: ближний бой, выстрел, атака на расстоянии. */
export type AttackGroup = 'melee' | 'ranged' | 'reach'
export const ATTACK_GROUPS: AttackGroup[] = ['melee', 'ranged', 'reach']
export const attackGroup = (creature: CreatureTemplate): AttackGroup => attackOf(creature).group

// ─── Семейства свойств ───

/**
 * Семейства свойств существа: передвижение (полёт, скачок) и общие свойства
 * без номера ступени. Ступени одного свойства (I–V) — одно семейство:
 * «у кого есть невосприимчивость» важнее, чем «у кого ровно III».
 * Порядок — как в данных игры.
 */
export function familiesOf(creature: CreatureTemplate) {
  const move = moveOf(creature)
  // семейство передвижения — по названию на языке страницы, как у свойств
  const families = move ? [nameOf(move)] : []
  for (const prop of propsOf(creature)) {
    if (!families.includes(prop.family)) families.push(prop.family)
  }
  return families
}

/** У скольких существ есть семейство свойств. */
export const FAMILY_COUNT = new Map<string, number>()
for (const creature of CREATURE_TEMPLATES) {
  for (const family of familiesOf(creature)) {
    FAMILY_COUNT.set(family, (FAMILY_COUNT.get(family) ?? 0) + 1)
  }
}

/** Семейства по алфавиту, как в фильтре Excel: так свойство легче найти глазами. */
export const FAMILIES = [...FAMILY_COUNT.keys()].sort((a, b) => a.localeCompare(b, lang))

// ─── Линия улучшения и герои ───

/**
 * Линия улучшения: базовое существо ранга фракции и два его улучшения.
 * У нейтралов линий нет — существо одно.
 */
export const lineOf = (creature: CreatureTemplate) =>
  creature.faction === 'neutral'
    ? [creature]
    : ORDERED_CREATURES.filter(
        (other) => other.faction === creature.faction && other.tier === creature.tier,
      )

/** Базовое существо линии — без улучшения. */
export const baseOf = (creature: CreatureTemplate) =>
  lineOf(creature).find((other) => !other.upgraded) ?? creature

/** Герои, чья специализация — существо этой линии. */
export const heroesOf = (creature: CreatureTemplate) => {
  const line = new Set(lineOf(creature).map((other) => other.id))
  return HEROES.filter((hero) => hero.spec.creature && line.has(hero.spec.creature))
}
