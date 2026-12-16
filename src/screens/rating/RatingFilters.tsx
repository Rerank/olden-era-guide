import type { FactionId } from '../../data/creatures'
import { lang, t } from '../../i18n'
import { RATING_FACTIONS, RATING_TIERS } from './useRating'
import {
  CREATURE_KINDS,
  type CreatureKind,
  type OpponentChoice,
  type RatingOptions,
} from './ratingTransitions'
import { ROMAN } from '../../shared/roman'
import { Chip, FilterRow } from '../../shared/ui/FilterRow'
import { Toggle } from '../../shared/ui/Toggle'
import { Panel } from '../../shared/ui/Panel'
import './rating-filters.css'

type Props = {
  options: RatingOptions
  onToggleTier: (tier: number) => void
  onAllTiers: () => void
  onToggleFaction: (faction: FactionId) => void
  onAllFactions: () => void
  onKindChange: (kind: CreatureKind) => void
  onOpponentChange: (opponent: OpponentChoice) => void
  onWeeklyChange: (weekly: boolean) => void
}

const TIER_OPTIONS = RATING_TIERS.map((tier) => ({ value: tier, label: ROMAN[tier - 1] }))
const OPPONENT_OPTIONS: Array<{ value: OpponentChoice; label: string }> = [
  { value: 'own', label: t.rating.opponentOwn },
  ...TIER_OPTIONS,
]
const FACTION_OPTIONS = RATING_FACTIONS.map((faction) => ({
  value: faction.id,
  label: faction.name[lang],
}))

/**
 * Фильтры — вторичные параметры: какие ранги и фракции показать, каких
 * существ сравнивать, против кого и считать ли прирост. Ранг и фракция
 * только прячут строки — места и доли от лидера по-прежнему считаются среди
 * всех существ ранга. Вид существ решает, кто соревнуется: невыбранных для
 * рейтинга будто нет. Противник меняет сами индексы.
 */
export function RatingFilters({
  options,
  onToggleTier,
  onAllTiers,
  onToggleFaction,
  onAllFactions,
  onKindChange,
  onOpponentChange,
  onWeeklyChange,
}: Props) {
  return (
    <Panel className="rating-filters" aria-label={t.rating.filters}>
      <Choice
        id="rating-tier-label"
        label={t.rating.tier}
        options={TIER_OPTIONS}
        selected={options.tiers}
        onToggle={onToggleTier}
        onAll={onAllTiers}
      />
      <Choice
        id="rating-faction-label"
        label={t.rating.faction}
        options={FACTION_OPTIONS}
        selected={options.factions}
        onToggle={onToggleFaction}
        onAll={onAllFactions}
      />

      {/* выбор ровно один, как у категорий */}
      <FilterRow id="rating-kind-label" label={t.rating.kind}>
        {CREATURE_KINDS.map((kind) => (
          <Chip key={kind} pressed={options.kind === kind} onClick={() => onKindChange(kind)}>
            {t.rating.kinds[kind]}
          </Chip>
        ))}
      </FilterRow>

      {/* тоже выбор ровно один: свой ранг или один из рангов */}
      <FilterRow id="rating-opponent-label" label={t.rating.opponent}>
        {OPPONENT_OPTIONS.map((option) => (
          <Chip
            key={option.value}
            pressed={options.opponent === option.value}
            onClick={() => onOpponentChange(option.value)}
          >
            {option.label}
          </Chip>
        ))}
      </FilterRow>

      <div className="rating-filters__toggle">
        <Toggle id="rating-weekly" checked={options.weekly} onChange={onWeeklyChange} />
        <label className="rating-filters__toggle-label" htmlFor="rating-weekly">
          {t.rating.weekly}
        </label>
        <span className="rating-filters__hint">{t.rating.weeklyHint}</span>
      </div>
    </Panel>
  )
}

type ChoiceProps<T> = {
  /** id подписи: по нему группа кнопок получает своё имя */
  id: string
  label: string
  options: Array<{ value: T; label: string }>
  /** выбранные значения; пусто — «Все» */
  selected: T[]
  onToggle: (value: T) => void
  onAll: () => void
}

/**
 * Множественный выбор кнопками: клик включает или выключает значение,
 * «Все» сбрасывает выбор. Снятое последним значение — снова «Все»:
 * это правило живёт в переходах состояния.
 */
function Choice<T extends string | number>({
  id,
  label,
  options,
  selected,
  onToggle,
  onAll,
}: ChoiceProps<T>) {
  return (
    <FilterRow id={id} label={label}>
      <Chip pressed={selected.length === 0} onClick={onAll}>
        {t.rating.all}
      </Chip>
      {options.map((option) => (
        <Chip
          key={option.value}
          pressed={selected.includes(option.value)}
          onClick={() => onToggle(option.value)}
        >
          {option.label}
        </Chip>
      ))}
    </FilterRow>
  )
}
