import { useState } from 'react'
import { SPELLS } from '../../data/spells'
import { ORDERED_SPELLS } from '../../shared/spells/spells'
import { useWikiSelection } from '../../shared/wiki/useWikiSelection'
import { WikiLayout } from '../../shared/wiki/WikiLayout'
import { SpellCard } from './SpellCard'
import { SpellFiltersPanel } from './SpellFiltersPanel'
import { SpellList } from './SpellList'
import { matchesFilters, NO_FILTERS } from './spellFilters'
// ссылки на героев с искусной версией — как «Та же специализация» у героев
import '../heroes/heroes.css'
import './spells.css'

/**
 * Раздел «Заклинания»: фильтры по школе, рангу и применению, список по школам
 * и карточка выбранного заклинания рядом.
 *
 * Сила магии героя — одна на все карточки: листаешь заклинания, а числа
 * считаются для того же героя. 0 — пока её не задали: числа равны базовым
 * значениям формул.
 */
export function SpellsScreen() {
  const [filters, setFilters] = useState(NO_FILTERS)
  const [power, setPower] = useState(0)

  const visible = ORDERED_SPELLS.filter((spell) => matchesFilters(spell, filters))
  const selection = useWikiSelection({ screen: 'spells', items: SPELLS, visible })
  const selected = SPELLS.find((spell) => spell.id === selection.selectedId)!

  return (
    <WikiLayout
      cardOpen={selection.cardOpen}
      filters={<SpellFiltersPanel filters={filters} onChange={setFilters} />}
      list={
        <SpellList
          visible={visible}
          selectedId={selection.selectedId}
          onSelect={selection.select}
          onReset={() => setFilters(NO_FILTERS)}
        />
      }
      card={
        <SpellCard
          spell={selected}
          index={visible.indexOf(selected)}
          total={visible.length}
          power={power}
          onPowerChange={setPower}
          onStep={selection.step}
          onClose={selection.close}
        />
      }
    />
  )
}
