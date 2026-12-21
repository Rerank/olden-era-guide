import { FACTIONS } from '../../data/creatures'
import { ELITE_CLASSES, TALENT_RULES, TALENTS } from '../../data/eliteClasses'
import type { FactionId } from '../../data/creatures'
import type { EliteClass, Hero, Talent } from '../../data/types'
import { fill, lang, t } from '../../i18n'
import { nameOf } from '../names'

/**
 * Таланты и элитные классы: иконки, поиск по id, пары и обратные связи,
 * подписи. Нужны разделу «Элитные классы», карточке героя и поиску.
 */

/** Иконки: путь из данных («Talents/Warrior.webp») → адрес. ?no-inline — как у существ. */
const files = import.meta.glob<string>('../../assets/images/elite-classes/**/*.webp', {
  eager: true,
  query: '?no-inline',
  import: 'default',
})

export const classIcon = (icon: string): string =>
  files[`../../assets/images/elite-classes/${icon}`]

const TALENT_BY_ID = new Map(TALENTS.map((talent) => [talent.id, talent]))
const CLASS_BY_ID = new Map(ELITE_CLASSES.map((item) => [item.id, item]))

export const talentById = (id: string) => TALENT_BY_ID.get(id)!
export const classById = (id: string) => CLASS_BY_ID.get(id)!

/** Пара талантов класса. */
export const pairOf = (item: EliteClass): [Talent, Talent] => [
  talentById(item.talents[0]),
  talentById(item.talents[1]),
]

/** Классы, для которых нужен талант, — в порядке классов. */
export const classesOf = (talent: Talent) =>
  ELITE_CLASSES.filter((item) => item.talents.includes(talent.id))

/** Второй талант пары: для класса нужен и он. */
export const partnerOf = (item: EliteClass, talent: Talent) =>
  talentById(item.talents.find((id) => id !== talent.id)!)

/** Фракции с элитными классами — в порядке калькулятора. */
export const CLASS_FACTIONS = [...new Set(ELITE_CLASSES.map((item) => item.faction))]

export const classFactionName = (item: EliteClass) =>
  FACTIONS.find((faction) => faction.id === item.faction)!.name[lang]

/** Классы, доступные герою: своей фракции и для его типа (или для всех). */
export const classesForHero = (hero: Hero) =>
  ELITE_CLASSES.filter(
    (item) => item.faction === hero.faction && (item.type === 'both' || item.type === hero.type),
  )

/** Классы фракции — для «Других классов Храма». */
export const classesOfFaction = (faction: FactionId) =>
  ELITE_CLASSES.filter((item) => item.faction === faction)

/** «Воитель + Хранитель» */
export const pairText = (item: EliteClass) => {
  const [first, second] = pairOf(item)
  return fill(t.classes.pair, { first: nameOf(first), second: nameOf(second) })
}

/** «8, 18 и 50» — уровни, на которых талант предлагают всегда. */
export function guaranteedLevels() {
  const levels = TALENT_RULES.guaranteed.map(String)
  return `${levels.slice(0, -1).join(', ')} ${t.and} ${levels.at(-1)}`
}
