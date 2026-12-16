import { useEffect, useState } from 'react'
import { navigate, useQueryParam, useScreen } from '../../app/router'
import { CREATURE_TEMPLATES, FACTIONS, type FactionId } from '../../data/creatures'
import { fill, lang, t } from '../../i18n'
import {
  ATTACK_GROUPS,
  attackGroup,
  creatureById,
  FAMILIES,
  FAMILY_COUNT,
  familiesOf,
  ORDERED_CREATURES,
  TIERS,
  type AttackGroup,
} from '../../shared/creatures/creatures'
import { ShowFamilyContext } from '../../shared/creatures/showFamily'
import { matches, NARROW } from '../../shared/media'
import { count } from '../../shared/plural'
import { ROMAN } from '../../shared/roman'
import { Chip, FilterRow } from '../../shared/ui/FilterRow'
import { showToast } from '../../shared/ui/toastStore'
import { useWikiSelection } from '../../shared/wiki/useWikiSelection'
import { WikiLayout } from '../../shared/wiki/WikiLayout'
import { CreatureCard } from './CreatureCard'
import { CreatureList } from './CreatureList'
import { PropFilter } from './PropFilter'
// строка списка, портрет, подгруппы и ячейки характеристик — как у героев
import '../heroes/heroes.css'
import './creatures.css'

type Filters = {
  faction: FactionId | null
  tier: number | null
  attack: AttackGroup | null
  /** отмеченные семейства свойств; пусто — фильтра нет */
  props: string[]
}

const NO_FILTERS: Filters = { faction: null, tier: null, attack: null, props: [] }

/**
 * Раздел «Существа»: фильтры (фракция, свойство, ранг, тип атаки), список
 * по фракциям — внутри по рангам с приростом — и карточка: характеристики,
 * свойства, способности, линия улучшения, найм, герои специализации.
 *
 * Свойства в фильтре — меню с галочками, как в Excel: отмеченные
 * складываются через «или». «У кого ещё это свойство» — одно нажатие
 * из карточки или из поиска (`creatures/?prop=Полёт`).
 */
export function CreaturesScreen() {
  const [filters, setFilters] = useState(NO_FILTERS)
  const set = (patch: Partial<Filters>) => setFilters({ ...filters, ...patch })

  const visible = ORDERED_CREATURES.filter((creature) => {
    const families = filters.props.length > 0 ? familiesOf(creature) : []
    return (
      (filters.faction === null || creature.faction === filters.faction) &&
      (filters.tier === null || creature.tier === filters.tier) &&
      (filters.attack === null || attackGroup(creature) === filters.attack) &&
      (filters.props.length === 0 || families.some((family) => filters.props.includes(family)))
    )
  })
  const selection = useWikiSelection({ screen: 'creatures', items: CREATURE_TEMPLATES, visible })
  const creature = creatureById(selection.selectedId)

  /**
   * «У кого ещё это свойство»: фильтр списка по одному свойству. Остальные
   * фильтры сбрасываются — вопрос про всю игру, а не про одну фракцию.
   * Карточку поверх списка на телефоне закрываем сразу, не через «Назад»:
   * после перехода по линии улучшения «Назад» открыл бы прошлое существо.
   */
  function showFamily(family: string) {
    setFilters({ ...NO_FILTERS, props: [family] })
    showToast(
      fill(t.creatures.familyToast, {
        family,
        count: count(FAMILY_COUNT.get(family) ?? 0, t.creatures.count),
      }),
    )
    if (matches(NARROW) && selection.cardOpen) navigate('creatures', { replace: true })
  }

  // Свойство из поиска приходит в адресе: `creatures/?prop=Полёт`. Фильтр
  // ставится прямо при отрисовке, как выбор объекта по id
  const propParam = useQueryParam('prop')
  const current = useScreen() === 'creatures'
  const [seenProp, setSeenProp] = useState<string>()
  if (current && propParam !== seenProp) {
    setSeenProp(propParam)
    if (propParam && FAMILY_COUNT.has(propParam)) setFilters({ ...NO_FILTERS, props: [propParam] })
  }

  // а из адреса оно уходит: иначе осталось бы там и после того, как фильтр
  // поменяют руками
  useEffect(() => {
    if (current && propParam) navigate('creatures', { replace: true })
  }, [current, propParam])

  return (
    <ShowFamilyContext value={showFamily}>
      <WikiLayout
        cardOpen={selection.cardOpen}
        filters={
          <>
            <FilterRow id="creatures-faction-label" label={t.creatures.faction}>
              <Chip pressed={filters.faction === null} onClick={() => set({ faction: null })}>
                {t.all}
              </Chip>
              {FACTIONS.map((faction) => (
                <Chip
                  key={faction.id}
                  pressed={filters.faction === faction.id}
                  onClick={() => set({ faction: faction.id })}
                >
                  {faction.name[lang]}
                </Chip>
              ))}
            </FilterRow>
            {/* вторым, сразу за фракцией: на широком экране кнопка встаёт в ту же строку */}
            <PropFilter
              families={FAMILIES}
              selected={filters.props}
              onChange={(props) => set({ props })}
            />
            <FilterRow id="creatures-tier-label" label={t.creatures.tier}>
              <Chip pressed={filters.tier === null} onClick={() => set({ tier: null })}>
                {t.all}
              </Chip>
              {TIERS.map((tier) => (
                <Chip key={tier} pressed={filters.tier === tier} onClick={() => set({ tier })}>
                  {ROMAN[tier - 1]}
                </Chip>
              ))}
            </FilterRow>
            <FilterRow id="creatures-attack-label" label={t.creatures.attack}>
              <Chip pressed={filters.attack === null} onClick={() => set({ attack: null })}>
                {t.all}
              </Chip>
              {ATTACK_GROUPS.map((group) => (
                <Chip
                  key={group}
                  pressed={filters.attack === group}
                  onClick={() => set({ attack: group })}
                >
                  {t.creatures.attackGroups[group]}
                </Chip>
              ))}
            </FilterRow>
          </>
        }
        list={
          <CreatureList
            visible={visible}
            selectedId={selection.selectedId}
            onSelect={selection.select}
            onReset={() => setFilters(NO_FILTERS)}
          />
        }
        card={
          <CreatureCard
            creature={creature}
            index={visible.indexOf(creature)}
            total={visible.length}
            onStep={selection.step}
            onClose={selection.close}
          />
        }
      />
    </ShowFamilyContext>
  )
}
