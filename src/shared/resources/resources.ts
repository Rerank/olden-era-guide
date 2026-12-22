import type { Amount, ResourceId } from '../../data/types'
import { lang } from '../../i18n'

/**
 * Ресурсы игры: значки и порядок. Значки — src/assets/images/resources/<id>.webp,
 * нужны планировщику построек (цены и итоги), сравнению армий (цена в золоте)
 * и объектам карты (награды и цены).
 * ?no-inline — как у существ: иначе Vite вшил бы мелкие картинки в JS
 * строками base64.
 */
const files = import.meta.glob<string>('../../assets/images/resources/*.webp', {
  eager: true,
  query: '?no-inline',
  import: 'default',
})

export const resourceIcon = (id: ResourceId) => files[`../../assets/images/resources/${id}.webp`]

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

/** Число с разрядами по языку страницы, диапазон — через тире: «5 000–20 000». */
export const amountText = (amount: Amount) =>
  (typeof amount === 'number' ? [amount] : amount).map((n) => n.toLocaleString(lang)).join('–')
