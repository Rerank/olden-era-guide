import { FACTIONS } from '../../data/creatures'
import { SKILL_CATEGORIES, SKILLS } from '../../data/skills'
import type { Skill, Subskill } from '../../data/types'
import { fill, lang, t } from '../../i18n'
import { nameOf } from '../names'

/**
 * Навыки и поднавыки: поиск по id, кто чей родитель, кто кого усиливает,
 * порядок списка и подписи доступа. Нужны разделу «Навыки» и всем, кто
 * упоминает навыки, — артефактам, героям, существам, поиску.
 */

/**
 * Иконки навыков: путь из данных («Might/Offense/Basic_Offense.webp») → адрес.
 * ?no-inline — как у иконок существ (shared/creatures/creatureIcons.ts).
 */
const files = import.meta.glob<string>('../../assets/images/skills/**/*.webp', {
  eager: true,
  query: '?no-inline',
  import: 'default',
})

export const skillIcon = (icon: string): string => files[`../../assets/images/skills/${icon}`]

const SKILL_BY_ID = new Map(SKILLS.map((skill) => [skill.id, skill]))
export const skillById = (id: string) => SKILL_BY_ID.get(id)!

/** Поднавык → его навык. */
const PARENT = new Map<string, Skill>()
const SUBSKILL_BY_ID = new Map<string, Subskill>()
for (const skill of SKILLS) {
  for (const sub of skill.subskills) {
    PARENT.set(sub.id, skill)
    SUBSKILL_BY_ID.set(sub.id, sub)
  }
}

export const parentOf = (sub: Subskill) => PARENT.get(sub.id)!
export const subskillById = (id: string) => SUBSKILL_BY_ID.get(id)

/** Чужие поднавыки, которые с этим навыком вдвое сильнее, — обратная сторона doubledBy. */
export const boostedBy = (skill: Skill): Subskill[] =>
  SKILLS.flatMap((other) => other.subskills).filter((sub) => sub.doubledBy === skill.id)

const CATEGORY_ORDER = new Map(SKILL_CATEGORIES.map((category, index) => [category.id, index]))

/** Порядок как в игре: категория, затем порядок таблицы. */
export const ORDERED_SKILLS = SKILLS.map((skill, index) => ({ skill, index }))
  .sort(
    (a, b) =>
      CATEGORY_ORDER.get(a.skill.category)! - CATEGORY_ORDER.get(b.skill.category)! ||
      a.index - b.index,
  )
  .map((entry) => entry.skill)

export const categoryName = (skill: Skill) =>
  SKILL_CATEGORIES.find((category) => category.id === skill.category)!.name

const factionName = (id: string) => FACTIONS.find((faction) => faction.id === id)?.name[lang] ?? id

/** Кому доступен навык — короткой меткой в строке; у навыков для всех метки нет. */
export function accessTag(skill: Skill) {
  if (skill.access === 'all') return null
  if (skill.access === 'warrior' || skill.access === 'mage')
    return t.skills.accessTags[skill.access]
  return factionName(skill.access)
}

/** Ограничение доступа словами: «только для воинов»; у навыков для всех подписи нет. */
export function accessText(skill: Skill) {
  if (skill.access === 'all') return null
  if (skill.access === 'warrior' || skill.access === 'mage') return t.skills.access[skill.access]
  return fill(t.skills.access.faction, { faction: factionName(skill.access) })
}

/** «Нападение, продвинутый уровень» — где поднавык выбирают. */
export const subskillPlace = (sub: Subskill) =>
  fill(t.skills.subskillPlace, { skill: nameOf(parentOf(sub)), level: t.skills.levels[sub.level] })
