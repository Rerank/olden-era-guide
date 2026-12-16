import { ARTIFACT_SETS, ARTIFACT_SLOTS, ARTIFACTS } from '../../data/artifacts'
import type { Artifact } from '../../data/types'

/**
 * Артефакты: иконки, поиск по id, порядок списка, слоты и наборы. Нужны
 * разделу «Артефакты» и поиску.
 */

/**
 * Иконки: путь из данных («Head/Crown_of_Courage.webp») → адрес. У свитков
 * папка глубже — «Item/Magic_Scroll/…», поэтому шаблон с **. ?no-inline —
 * как у существ.
 */
const files = import.meta.glob<string>('../../assets/images/artifacts/**/*.webp', {
  eager: true,
  query: '?no-inline',
  import: 'default',
})

export const artifactIcon = (icon: string): string => files[`../../assets/images/artifacts/${icon}`]

const ARTIFACT_BY_ID = new Map(ARTIFACTS.map((artifact) => [artifact.id, artifact]))
export const artifactById = (id: string) => ARTIFACT_BY_ID.get(id)!

const SLOT_ORDER = new Map(ARTIFACT_SLOTS.map((slot, index) => [slot.id, index]))

/** Порядок как в игре: слот, затем редкость, затем порядок каталога. */
export const ORDERED_ARTIFACTS = ARTIFACTS.map((artifact, index) => ({ artifact, index }))
  .sort(
    (a, b) =>
      SLOT_ORDER.get(a.artifact.slot)! - SLOT_ORDER.get(b.artifact.slot)! ||
      a.artifact.rarity - b.artifact.rarity ||
      a.index - b.index,
  )
  .map((entry) => entry.artifact)

export const slotName = (artifact: Artifact) =>
  ARTIFACT_SLOTS.find((slot) => slot.id === artifact.slot)!.name

const SET_BY_ID = new Map(ARTIFACT_SETS.map((set) => [set.id, set]))
export const setOf = (artifact: Artifact) =>
  artifact.set === null ? null : SET_BY_ID.get(artifact.set)!
