import { SCHOOLS, SPELLS } from '../../data/spells'
import type { Spell } from '../../data/types'
import { fill, t } from '../../i18n'
import { count } from '../../shared/plural'
import { ROMAN } from '../../shared/roman'
import { SchoolMark } from '../../shared/spells/SchoolMark'
import { spellIcon } from '../../shared/spells/spellIcons'
import { firstSentence } from '../../shared/spells/spells'
import { Tag } from '../../shared/ui/Tag'
import { WikiGroup, WikiList, WikiListEmpty, WikiRow } from '../../shared/wiki/WikiList'
import { nameOf } from '../../shared/names'

type Props = {
  /** заклинания под фильтрами, в порядке списка */
  visible: Spell[]
  selectedId: string
  onSelect: (id: string) => void
  onReset: () => void
}

/** Список заклинаний по школам: иконка, название, первая фраза действия, ранг и мана. */
export function SpellList({ visible, selectedId, onSelect, onReset }: Props) {
  const total = SPELLS.length

  return (
    <WikiList
      title={t.spells.title}
      count={
        visible.length === total
          ? count(total, t.spells.count)
          : fill(t.wiki.filtered, { shown: String(visible.length), total: String(total) })
      }
      columnsClassName="wiki-list__columns--spells"
      columns={
        <>
          <span>{t.spells.columns.spell}</span>
          <span className="spell-columns__rank">{t.spells.columns.rank}</span>
          <span className="spell-columns__mana">{t.spells.columns.mana}</span>
        </>
      }
    >
      {visible.length === 0 ? (
        <WikiListEmpty text={t.spells.empty} onReset={onReset} />
      ) : (
        SCHOOLS.map((school) => {
          const spells = visible.filter((spell) => spell.school === school.id)
          if (spells.length === 0) return null

          return (
            <WikiGroup
              key={school.id}
              title={school.name}
              mark={<SchoolMark school={school.id} />}
              count={spells.length}
            >
              {spells.map((spell) => (
                <SpellRow
                  key={spell.id}
                  spell={spell}
                  selected={spell.id === selectedId}
                  onSelect={() => onSelect(spell.id)}
                />
              ))}
            </WikiGroup>
          )
        })
      )}
    </WikiList>
  )
}

function SpellRow({
  spell,
  selected,
  onSelect,
}: {
  spell: Spell
  selected: boolean
  onSelect: () => void
}) {
  return (
    <WikiRow
      className="spell-row"
      selected={selected}
      onSelect={onSelect}
      icon={spellIcon(spell.icon)}
      name={
        <>
          {nameOf(spell)}
          {spell.masterful && (
            <span className="spell-row__masterful" title={t.spells.hasMasterful}>
              ✦
            </span>
          )}
          {/* «Поход» — у меньшинства, поэтому помечаем только его */}
          {spell.adventure && <Tag>{t.spells.adventureTag}</Tag>}
        </>
      }
      effect={firstSentence(spell.levels[0])}
    >
      <span className="spell-row__rank">{ROMAN[spell.rank - 1]}</span>
      <span className="spell-row__mana">{spell.mana}</span>
    </WikiRow>
  )
}
