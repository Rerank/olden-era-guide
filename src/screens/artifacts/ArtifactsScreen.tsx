import { useState } from 'react'
import { useQueryParam, useScreen } from '../../app/router'
import { ARTIFACT_SLOTS, ARTIFACTS } from '../../data/artifacts'
import type { Artifact } from '../../data/types'
import { t } from '../../i18n'
import { artifactById, ORDERED_ARTIFACTS } from '../../shared/artifacts/artifacts'
import { Chip, FilterRow } from '../../shared/ui/FilterRow'
import { useWikiSelection } from '../../shared/wiki/useWikiSelection'
import { WikiLayout } from '../../shared/wiki/WikiLayout'
import { ArtifactCard } from './ArtifactCard'
import { ArtifactList } from './ArtifactList'
import './artifacts.css'

type Rarity = Artifact['rarity']
const RARITIES: Rarity[] = [1, 2, 3, 4, 5]

/**
 * Раздел «Артефакты»: фильтры по слоту и редкости (по одному), список
 * по слотам и карточка — эффект и улучшение деревом, набор, заклинания
 * свитка.
 *
 * Набор открывается карточкой одного из его артефактов, прокрученной
 * к набору: `artifacts/?id=…&set=1` — так ведут поиск и состав набора.
 */
export function ArtifactsScreen() {
  const [slot, setSlot] = useState<string | null>(null)
  const [rarity, setRarity] = useState<Rarity | null>(null)

  const visible = ORDERED_ARTIFACTS.filter(
    (artifact) =>
      (slot === null || artifact.slot === slot) && (rarity === null || artifact.rarity === rarity),
  )
  const selection = useWikiSelection({ screen: 'artifacts', items: ARTIFACTS, visible })
  const artifact = artifactById(selection.selectedId)

  const setParam = useQueryParam('set')
  const toSet = useScreen() === 'artifacts' && setParam !== undefined && artifact.set !== null

  const reset = () => {
    setSlot(null)
    setRarity(null)
  }

  return (
    <WikiLayout
      cardOpen={selection.cardOpen}
      filters={
        <>
          <FilterRow id="artifacts-slot-label" label={t.artifacts.slot}>
            <Chip pressed={slot === null} onClick={() => setSlot(null)}>
              {t.all}
            </Chip>
            {ARTIFACT_SLOTS.map((item) => (
              <Chip key={item.id} pressed={slot === item.id} onClick={() => setSlot(item.id)}>
                {item.name}
              </Chip>
            ))}
          </FilterRow>
          <FilterRow id="artifacts-rarity-label" label={t.artifacts.rarity}>
            <Chip pressed={rarity === null} onClick={() => setRarity(null)}>
              {t.all}
            </Chip>
            {RARITIES.map((item) => (
              <Chip key={item} pressed={rarity === item} onClick={() => setRarity(item)}>
                {t.artifacts.rarities[item].plural}
              </Chip>
            ))}
          </FilterRow>
        </>
      }
      list={
        <ArtifactList
          visible={visible}
          selectedId={selection.selectedId}
          onSelect={selection.select}
          onReset={reset}
        />
      }
      card={
        <ArtifactCard
          artifact={artifact}
          toSet={toSet}
          index={visible.indexOf(artifact)}
          total={visible.length}
          onStep={selection.step}
          onClose={selection.close}
        />
      }
    />
  )
}
