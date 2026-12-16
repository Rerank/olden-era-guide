import type { Artifact } from '../../data/types'
import './rarity-mark.css'

/** Ромб редкости артефакта — как ромб школы магии: метка цветом, а не заливка. */
export function RarityMark({ rarity }: { rarity: Artifact['rarity'] }) {
  return <span className={`rarity-mark rarity-mark--${rarity}`} aria-hidden="true" />
}
