import type { EliteClass, Talent } from '../../data/types'
import { fill, t } from '../../i18n'
import {
  CLASS_FACTIONS,
  classesOf,
  classFactionName,
  classIcon,
  pairOf,
  pairText,
} from '../../shared/classes/classes'
import { count } from '../../shared/plural'
import { Tag } from '../../shared/ui/Tag'
import { WikiGroup, WikiList, WikiListEmpty, WikiRow } from '../../shared/wiki/WikiList'
import { nameOf } from '../../shared/names'
import { stripMarks } from '../../shared/wiki/marks'

type Props = {
  /** классы под фильтрами — в порядке данных, то есть по фракциям */
  classes: EliteClass[]
  talents: Talent[]
  /** классы под фильтром фракции, даже когда сами классы скрыты: по ним значки в строке таланта */
  matching: EliteClass[]
  selectedId: string
  onSelect: (id: string) => void
  onReset: () => void
}

/**
 * Список раздела: классы по фракциям, справа в строке — пара талантов
 * значками; ниже — таланты, справа — классы, для которых талант нужен.
 */
export function ClassList({ classes, talents, matching, selectedId, onSelect, onReset }: Props) {
  // «24 класса · 20 талантов»; скрытое фильтром «Показать» не называется вовсе
  const meta = [
    classes.length > 0 && count(classes.length, t.classes.classCount),
    talents.length > 0 && count(talents.length, t.classes.talentCount),
  ]
    .filter(Boolean)
    .join(' · ')

  return (
    <WikiList title={t.classes.title} count={meta}>
      {classes.length === 0 && talents.length === 0 && (
        <WikiListEmpty text={t.classes.empty} onReset={onReset} />
      )}

      {CLASS_FACTIONS.map((faction) => {
        const own = classes.filter((item) => item.faction === faction)
        if (own.length === 0) return null

        return (
          <WikiGroup key={faction} title={classFactionName(own[0])} count={own.length}>
            {own.map((item) => (
              <WikiRow
                key={item.id}
                className="class-row"
                selected={item.id === selectedId}
                onSelect={() => onSelect(item.id)}
                icon={classIcon(item.icon)}
                name={
                  <>
                    {nameOf(item)}
                    {item.type !== 'both' && <Tag>{t.classes.typeTags[item.type]}</Tag>}
                  </>
                }
                effect={stripMarks(item.effect)}
              >
                <span className="class-pair" title={pairText(item)}>
                  {pairOf(item).map((talent, i) => (
                    <span key={talent.id} className="class-pair__item">
                      {i > 0 && (
                        <span className="class-pair__plus" aria-hidden="true">
                          +
                        </span>
                      )}
                      <img src={classIcon(talent.icon)} alt="" width={24} height={24} />
                    </span>
                  ))}
                </span>
              </WikiRow>
            ))}
          </WikiGroup>
        )
      })}

      {talents.length > 0 && (
        <WikiGroup title={t.classes.talentsGroup} count={talents.length}>
          <p className="class-group__note">{t.classes.talentsNote}</p>
          {talents.map((talent) => {
            const leads = classesOf(talent).filter((item) => matching.includes(item))
            return (
              <WikiRow
                key={talent.id}
                className="class-row"
                selected={talent.id === selectedId}
                onSelect={() => onSelect(talent.id)}
                icon={classIcon(talent.icon)}
                name={nameOf(talent)}
                effect={stripMarks(talent.effect)}
              >
                <span
                  className="class-leads"
                  title={fill(t.classes.neededForTitle, {
                    classes: leads.map((item) => nameOf(item)).join(', '),
                  })}
                >
                  {leads.map((item) => (
                    <img key={item.id} src={classIcon(item.icon)} alt="" width={22} height={22} />
                  ))}
                </span>
              </WikiRow>
            )
          })}
        </WikiGroup>
      )}
    </WikiList>
  )
}
