import { useState } from 'react'
import { OBJECTS } from '../../data/objects'
import type { ObjectGroupId } from '../../data/types'
import { t } from '../../i18n'
import { isGuarded, OBJECT_GROUPS, objectById } from '../../shared/objects/objects'
import { Chip, FilterRow } from '../../shared/ui/FilterRow'
import { useWikiSelection } from '../../shared/wiki/useWikiSelection'
import { WikiLayout } from '../../shared/wiki/WikiLayout'
import { ObjectCard } from './ObjectCard'
import { ObjectList } from './ObjectList'
import './objects.css'

/**
 * Раздел «Объекты»: что дают объекты карты приключений и кто их охраняет.
 * Первой стоит группа «За победу»: таблицы охраны и наград смотрят чаще всего —
 * запомнить их трудно.
 */
export function ObjectsScreen() {
  const [group, setGroup] = useState<ObjectGroupId | null>(null)
  const [guarded, setGuarded] = useState<boolean | null>(null)

  const visible = OBJECTS.filter(
    (object) =>
      (group === null || object.group === group) &&
      (guarded === null || isGuarded(object) === guarded),
  )
  const selection = useWikiSelection({ screen: 'objects', items: OBJECTS, visible })
  const selected = objectById(selection.selectedId)

  return (
    <WikiLayout
      cardOpen={selection.cardOpen}
      filters={
        <>
          <FilterRow id="objects-group-label" label={t.objects.group}>
            <Chip pressed={group === null} onClick={() => setGroup(null)}>
              {t.all}
            </Chip>
            {OBJECT_GROUPS.map((id) => (
              <Chip key={id} pressed={group === id} onClick={() => setGroup(id)}>
                {t.objects.groups[id].name}
              </Chip>
            ))}
          </FilterRow>
          <FilterRow id="objects-guard-label" label={t.objects.guard}>
            <Chip pressed={guarded === null} onClick={() => setGuarded(null)}>
              {t.all}
            </Chip>
            <Chip pressed={guarded === true} onClick={() => setGuarded(true)}>
              {t.objects.guards.yes}
            </Chip>
            <Chip pressed={guarded === false} onClick={() => setGuarded(false)}>
              {t.objects.guards.no}
            </Chip>
          </FilterRow>
        </>
      }
      list={
        <ObjectList
          visible={visible}
          selectedId={selection.selectedId}
          onSelect={selection.select}
          onReset={() => {
            setGroup(null)
            setGuarded(null)
          }}
        />
      }
      card={
        <ObjectCard
          object={selected}
          index={visible.indexOf(selected)}
          total={visible.length}
          onStep={selection.step}
          onClose={selection.close}
        />
      }
    />
  )
}
