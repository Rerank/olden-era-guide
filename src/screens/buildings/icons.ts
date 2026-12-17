import type { ResourceId } from '../../data/types'

/**
 * Иконки планировщика: постройки — по имени файла из данных
 * («H_build_bank.webp» лежит в src/assets/images/buildings/), ресурсы —
 * по id ресурса. ?no-inline — как у существ: иначе Vite вшил бы мелкие
 * картинки в JS строками base64.
 */
const buildingFiles = import.meta.glob<string>('../../assets/images/buildings/*.webp', {
  eager: true,
  query: '?no-inline',
  import: 'default',
})

const resourceFiles = import.meta.glob<string>('../../assets/images/resources/*.webp', {
  eager: true,
  query: '?no-inline',
  import: 'default',
})

export const buildingIcon = (file: string) => buildingFiles[`../../assets/images/buildings/${file}`]

export const resourceIcon = (id: ResourceId) =>
  resourceFiles[`../../assets/images/resources/${id}.webp`]

/** Порядок ресурсов в цене и итогах — как в верхней панели игры, грааль в конце. */
export const RESOURCES: ResourceId[] = [
  'gold',
  'wood',
  'ore',
  'gemstones',
  'crystals',
  'mercury',
  'dust',
  'graal',
]
