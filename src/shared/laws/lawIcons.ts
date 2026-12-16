import { FACTIONS } from '../../data/creatures'
import { LAWS } from '../../data/laws'

/**
 * Иконки законов: путь из данных («Temple/Resource_Riches_1.webp») → адрес.
 * ?no-inline — как у иконок существ (shared/creatures/creatureIcons.ts).
 */
const files = import.meta.glob<string>('../../assets/images/laws/**/*.webp', {
  eager: true,
  query: '?no-inline',
  import: 'default',
})

export const lawIcon = (icon: string): string => files[`../../assets/images/laws/${icon}`]

/** Фракции, у которых есть законы, — в порядке калькулятора; у нейтралов законов нет. */
export const LAW_FACTIONS = FACTIONS.filter((faction) =>
  LAWS.some((law) => law.faction === faction.id),
)
