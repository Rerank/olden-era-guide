import { useState } from 'react'
import { SPEC_CATEGORIES } from '../../data/heroes'
import { HEROES } from '../../data/heroes'
import type { FactionId } from '../../data/creatures'
import type { HeroType } from '../../data/types'
import { lang, t } from '../../i18n'
import { HERO_FACTIONS, HERO_TYPES, heroById, ORDERED_HEROES } from '../../shared/heroes/heroes'
import { Chip, FilterRow } from '../../shared/ui/FilterRow'
import { useWikiSelection } from '../../shared/wiki/useWikiSelection'
import { WikiLayout } from '../../shared/wiki/WikiLayout'
import { HeroCard } from './HeroCard'
import { HeroList } from './HeroList'
import './heroes.css'

type Filters = {
  faction: FactionId | null
  type: HeroType | null
  /** категория специализации из SPEC_CATEGORIES */
  spec: string | null
}

const NO_FILTERS: Filters = { faction: null, type: null, spec: null }

/**
 * Раздел «Герои»: фильтры по фракции, типу и специализации (по одному),
 * список по фракциям — внутри воины и маги — и карточка героя.
 *
 * Герои в игре делятся только на воинов и магов: классов («рыцарь»,
 * «некромант») нет нигде. Лора (биографий) в справочнике нет.
 */
export function HeroesScreen() {
  const [filters, setFilters] = useState(NO_FILTERS)
  const set = (patch: Partial<Filters>) => setFilters({ ...filters, ...patch })

  const visible = ORDERED_HEROES.filter(
    (hero) =>
      (filters.faction === null || hero.faction === filters.faction) &&
      (filters.type === null || hero.type === filters.type) &&
      (filters.spec === null || hero.spec.category === filters.spec),
  )
  const selection = useWikiSelection({ screen: 'heroes', items: HEROES, visible })
  const hero = heroById(selection.selectedId)

  return (
    <WikiLayout
      cardOpen={selection.cardOpen}
      filters={
        <>
          <FilterRow id="heroes-faction-label" label={t.heroes.faction}>
            <Chip pressed={filters.faction === null} onClick={() => set({ faction: null })}>
              {t.all}
            </Chip>
            {HERO_FACTIONS.map((faction) => (
              <Chip
                key={faction.id}
                pressed={filters.faction === faction.id}
                onClick={() => set({ faction: faction.id })}
              >
                {faction.name[lang]}
              </Chip>
            ))}
          </FilterRow>
          <FilterRow id="heroes-type-label" label={t.heroes.type}>
            <Chip pressed={filters.type === null} onClick={() => set({ type: null })}>
              {t.all}
            </Chip>
            {HERO_TYPES.map((type) => (
              <Chip key={type} pressed={filters.type === type} onClick={() => set({ type })}>
                {t.heroes.types[type].plural}
              </Chip>
            ))}
          </FilterRow>
          <FilterRow id="heroes-spec-label" label={t.heroes.spec}>
            <Chip pressed={filters.spec === null} onClick={() => set({ spec: null })}>
              {t.all}
            </Chip>
            {SPEC_CATEGORIES.map((spec) => (
              <Chip key={spec} pressed={filters.spec === spec} onClick={() => set({ spec })}>
                {spec}
              </Chip>
            ))}
          </FilterRow>
        </>
      }
      list={
        <HeroList
          visible={visible}
          selectedId={selection.selectedId}
          onSelect={selection.select}
          onReset={() => setFilters(NO_FILTERS)}
        />
      }
      card={
        <HeroCard
          hero={hero}
          index={visible.indexOf(hero)}
          total={visible.length}
          onStep={selection.step}
          onClose={selection.close}
        />
      }
    />
  )
}
