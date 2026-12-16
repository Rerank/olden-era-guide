import type { SchoolId, Spell } from '../../data/types'
import { toggleChoice } from '../../shared/wiki/choice'

/** Применение: в бою или на карте приключений. */
export type SpellUse = 'all' | 'combat' | 'adventure'

export type SpellFilters = {
  /** выбранные школы; пусто — «Все» */
  schools: SchoolId[]
  /** ранг выбирается один: null — «Все» */
  rank: number | null
  use: SpellUse
}

export const NO_FILTERS: SpellFilters = { schools: [], rank: null, use: 'all' }

export const SPELL_RANKS = [1, 2, 3, 4, 5]

export const matchesFilters = (spell: Spell, filters: SpellFilters) =>
  (filters.schools.length === 0 || filters.schools.includes(spell.school)) &&
  (filters.rank === null || filters.rank === spell.rank) &&
  (filters.use === 'all' || (filters.use === 'adventure') === spell.adventure)

/** Школа включается или выключается; все пять разом — то же, что «Все». */
export const toggleSchool = (filters: SpellFilters, school: SchoolId, total: number) => ({
  ...filters,
  schools: toggleChoice(filters.schools, school, total),
})
