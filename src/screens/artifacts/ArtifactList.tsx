import { ARTIFACT_SLOTS, ARTIFACTS } from '../../data/artifacts'
import type { Artifact } from '../../data/types'
import { fill, t } from '../../i18n'
import { artifactIcon } from '../../shared/artifacts/artifacts'
import { RarityMark } from '../../shared/artifacts/RarityMark'
import { count } from '../../shared/plural'
import { ROMAN } from '../../shared/roman'
import { Tag } from '../../shared/ui/Tag'
import { WikiGroup, WikiList, WikiListEmpty, WikiRow } from '../../shared/wiki/WikiList'
import { nameOf } from '../../shared/names'
import { stripMarks } from '../../shared/wiki/marks'

type Props = {
  /** артефакты под фильтрами, в порядке списка */
  visible: Artifact[]
  selectedId: string
  onSelect: (id: string) => void
  onReset: () => void
}

/** Список артефактов по слотам: иконка, название (с меткой набора), эффект и редкость. */
export function ArtifactList({ visible, selectedId, onSelect, onReset }: Props) {
  const total = ARTIFACTS.length

  return (
    <WikiList
      title={t.artifacts.title}
      count={
        visible.length === total
          ? count(total, t.artifacts.count)
          : fill(t.wiki.filtered, { shown: String(visible.length), total: String(total) })
      }
      columnsClassName="wiki-list__columns--artifacts"
      columns={
        <>
          <span>{t.artifacts.columns.artifact}</span>
          <span className="artifact-columns__rarity">{t.artifacts.columns.rarity}</span>
        </>
      }
    >
      {visible.length === 0 ? (
        <WikiListEmpty text={t.artifacts.empty} onReset={onReset} />
      ) : (
        ARTIFACT_SLOTS.map((slot) => {
          const items = visible.filter((artifact) => artifact.slot === slot.id)
          if (items.length === 0) return null

          return (
            <WikiGroup key={slot.id} title={slot.name} count={items.length}>
              {items.map((artifact) => (
                <WikiRow
                  key={artifact.id}
                  className="artifact-row"
                  selected={artifact.id === selectedId}
                  onSelect={() => onSelect(artifact.id)}
                  icon={artifactIcon(artifact.icon)}
                  name={
                    <>
                      {nameOf(artifact)}
                      {artifact.set && <Tag>{t.artifacts.setTag}</Tag>}
                    </>
                  }
                  effect={stripMarks(artifact.effect)}
                >
                  <span
                    className="artifact-row__rarity"
                    title={t.artifacts.rarities[artifact.rarity].name}
                  >
                    <RarityMark rarity={artifact.rarity} />
                    {ROMAN[artifact.rarity - 1]}
                  </span>
                </WikiRow>
              ))}
            </WikiGroup>
          )
        })
      )}
    </WikiList>
  )
}
