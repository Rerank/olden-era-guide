import { OBJECTS } from '../../data/objects'
import type { MapObject } from '../../data/types'
import { fill, lang, t } from '../../i18n'
import { RarityMark } from '../../shared/artifacts/RarityMark'
import { creatureIcon } from '../../shared/creatures/creatureIcons'
import { nameOf } from '../../shared/names'
import { givesOf, objectIcon, sectionTitle } from '../../shared/objects/objects'
import { count } from '../../shared/plural'
import { resourceIcon } from '../../shared/resources/resources'
import { stripMarks } from '../../shared/wiki/marks'
import { WikiGroup, WikiList, WikiListEmpty, WikiRow } from '../../shared/wiki/WikiList'

type Props = {
  /** объекты под фильтрами — в порядке данных: группы идут подряд */
  visible: MapObject[]
  selectedId: string
  onSelect: (id: string) => void
  onReset: () => void
}

/** Список объектов по группам; справа в строке — что объект даёт. */
export function ObjectList({ visible, selectedId, onSelect, onReset }: Props) {
  const total = OBJECTS.length
  const titles = [...new Set(visible.map(sectionTitle))]

  return (
    <WikiList
      title={t.objects.title}
      count={
        visible.length === total
          ? count(total, t.objects.count)
          : fill(t.wiki.filtered, { shown: String(visible.length), total: String(total) })
      }
    >
      {visible.length === 0 && <WikiListEmpty text={t.objects.empty} onReset={onReset} />}

      {titles.map((title) => {
        const own = visible.filter((object) => sectionTitle(object) === title)
        return (
          <WikiGroup key={title} title={title} count={own.length}>
            {own.map((object) => (
              <WikiRow
                key={object.id}
                className="object-row"
                selected={object.id === selectedId}
                onSelect={() => onSelect(object.id)}
                icon={objectIcon(object.icon)}
                iconClassName="object-row__icon"
                name={nameOf(object)}
                effect={stripMarks(object.text)}
              >
                <Gives object={object} />
              </WikiRow>
            ))}
          </WikiGroup>
        )
      })}
    </WikiList>
  )
}

/** Ресурсов в строке — не больше четырёх: больше не оставили бы места описанию. */
const RESOURCES_SHOWN = 4

/** Что даёт объект — значками: существа, ресурсы, редкости артефактов. */
function Gives({ object }: { object: MapObject }) {
  const { creatures, resources, artifacts } = givesOf(object)
  // не помещаются — последнее место занимает «+2»
  const shown = resources.length > RESOURCES_SHOWN ? RESOURCES_SHOWN - 1 : RESOURCES_SHOWN

  return (
    <span className="object-gives">
      {creatures.map((creature) => (
        <img
          key={creature.id}
          className="object-gives__creature"
          src={creatureIcon(creature.id)}
          alt={creature.name[lang]}
          title={creature.name[lang]}
          loading="lazy"
          width={28}
          height={28}
        />
      ))}
      {resources.slice(0, shown).map((id) => (
        <img
          key={id}
          className="object-gives__resource"
          src={resourceIcon(id)}
          alt={t.resources[id]}
          title={t.resources[id]}
          width={20}
          height={20}
        />
      ))}
      {resources.length > shown && (
        <span
          className="object-gives__more"
          title={resources
            .slice(shown)
            .map((id) => t.resources[id])
            .join(', ')}
        >
          +{resources.length - shown}
        </span>
      )}
      {artifacts.map((rarity) => (
        <span key={rarity} title={t.objects.artifacts[rarity].one}>
          <RarityMark rarity={rarity} />
        </span>
      ))}
    </span>
  )
}
