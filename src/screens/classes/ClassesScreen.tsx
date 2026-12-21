import { useState } from 'react'
import { ELITE_CLASSES, TALENTS } from '../../data/eliteClasses'
import type { FactionId } from '../../data/creatures'
import type { EliteClass, Talent } from '../../data/types'
import { t } from '../../i18n'
import {
  CLASS_FACTIONS,
  classById,
  classFactionName,
  talentById,
} from '../../shared/classes/classes'
import { Chip, FilterRow } from '../../shared/ui/FilterRow'
import { useWikiSelection } from '../../shared/wiki/useWikiSelection'
import { WikiLayout } from '../../shared/wiki/WikiLayout'
import { ClassCard } from './ClassCard'
import { ClassList } from './ClassList'
import { TalentCard } from './TalentCard'
import './classes.css'

/** Что показывать в списке: всё, только классы или только таланты. */
type Show = 'class' | 'talent' | null

/** Объект раздела — класс или талант; у них общий список и общие id. */
type ClassItem = EliteClass | Talent

const isClass = (item: ClassItem): item is EliteClass => 'talents' in item

const ITEMS: ClassItem[] = [...ELITE_CLASSES, ...TALENTS]

/**
 * Раздел «Элитные классы»: классы по фракциям и таланты одним списком.
 * Класс открывает пара талантов — в строке класса она видна значками,
 * в строке таланта — классы, для которых он нужен.
 *
 * Фильтр «Фракция» оставляет классы фракции и таланты, которые к ним ведут;
 * «Показать» — только классы или только таланты, чтобы не листать до них.
 * Тип героя в фильтры не вынесен: кому доступен класс, видно меткой в строке.
 */
export function ClassesScreen() {
  const [show, setShow] = useState<Show>(null)
  const [faction, setFaction] = useState<FactionId | null>(null)

  // классы фракции и таланты, которые к ним ведут; без фильтра — все таланты
  const classes = ELITE_CLASSES.filter((item) => faction === null || item.faction === faction)
  const used = new Set(classes.flatMap((item) => item.talents))
  const talents = TALENTS.filter((talent) => faction === null || used.has(talent.id))
  const visible: ClassItem[] = [
    ...(show === 'talent' ? [] : classes),
    ...(show === 'class' ? [] : talents),
  ]

  const selection = useWikiSelection({ screen: 'classes', items: ITEMS, visible })
  const selected = ITEMS.find((item) => item.id === selection.selectedId)!
  const cardProps = {
    index: visible.indexOf(selected),
    total: visible.length,
    onStep: selection.step,
    onClose: selection.close,
  }

  return (
    <WikiLayout
      cardOpen={selection.cardOpen}
      filters={
        <>
          <FilterRow id="classes-show-label" label={t.classes.show}>
            <Chip pressed={show === null} onClick={() => setShow(null)}>
              {t.all}
            </Chip>
            <Chip pressed={show === 'class'} onClick={() => setShow('class')}>
              {t.classes.shows.class}
            </Chip>
            <Chip pressed={show === 'talent'} onClick={() => setShow('talent')}>
              {t.classes.shows.talent}
            </Chip>
          </FilterRow>
          <FilterRow id="classes-faction-label" label={t.classes.faction}>
            <Chip pressed={faction === null} onClick={() => setFaction(null)}>
              {t.all}
            </Chip>
            {CLASS_FACTIONS.map((id) => (
              <Chip key={id} pressed={faction === id} onClick={() => setFaction(id)}>
                {classFactionName(ELITE_CLASSES.find((item) => item.faction === id)!)}
              </Chip>
            ))}
          </FilterRow>
        </>
      }
      list={
        <ClassList
          classes={show === 'talent' ? [] : classes}
          talents={show === 'class' ? [] : talents}
          matching={classes}
          selectedId={selection.selectedId}
          onSelect={selection.select}
          onReset={() => {
            setShow(null)
            setFaction(null)
          }}
        />
      }
      card={
        isClass(selected) ? (
          <ClassCard item={classById(selected.id)} {...cardProps} />
        ) : (
          <TalentCard talent={talentById(selected.id)} matching={classes} {...cardProps} />
        )
      }
    />
  )
}
