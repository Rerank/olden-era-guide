import { SCHOOLS } from '../../data/spells'
import { t } from '../../i18n'
import { ROMAN } from '../../shared/roman'
import { Chip, FilterRow, MultiChoice } from '../../shared/ui/FilterRow'
import { SPELL_RANKS, toggleSchool, type SpellFilters, type SpellUse } from './spellFilters'

const SCHOOL_OPTIONS = SCHOOLS.map((school) => ({ value: school.id, label: school.short }))
const USES: SpellUse[] = ['all', 'combat', 'adventure']

type Props = {
  filters: SpellFilters
  onChange: (filters: SpellFilters) => void
}

/** Фильтры заклинаний: школы — несколько сразу, ранг и применение — по одному. */
export function SpellFiltersPanel({ filters, onChange }: Props) {
  return (
    <>
      <MultiChoice
        id="spells-school-label"
        label={t.spells.school}
        options={SCHOOL_OPTIONS}
        selected={filters.schools}
        onToggle={(school) => onChange(toggleSchool(filters, school, SCHOOLS.length))}
        onAll={() => onChange({ ...filters, schools: [] })}
      />

      {/* ранг — один: щелчок выбирает только его, «Все» снимает выбор */}
      <FilterRow id="spells-rank-label" label={t.spells.rank}>
        <Chip pressed={filters.rank === null} onClick={() => onChange({ ...filters, rank: null })}>
          {t.all}
        </Chip>
        {SPELL_RANKS.map((rank) => (
          <Chip
            key={rank}
            pressed={filters.rank === rank}
            onClick={() => onChange({ ...filters, rank })}
          >
            {ROMAN[rank - 1]}
          </Chip>
        ))}
      </FilterRow>

      <FilterRow id="spells-use-label" label={t.spells.use}>
        {USES.map((use) => (
          <Chip
            key={use}
            pressed={filters.use === use}
            onClick={() => onChange({ ...filters, use })}
          >
            {t.spells.uses[use]}
          </Chip>
        ))}
      </FilterRow>
    </>
  )
}
