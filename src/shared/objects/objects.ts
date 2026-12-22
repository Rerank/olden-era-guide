import { FACTIONS } from '../../data/creatures'
import { OBJECTS } from '../../data/objects'
import type { Artifact, MapObject, ObjectVariant, ResourceId } from '../../data/types'
import { lang, t } from '../../i18n'
import { creatureById } from '../creatures/creatures'
import { RESOURCES } from '../resources/resources'

/**
 * Объекты карты: картинки, поиск по id, группы списка, что объект даёт
 * и где взять существо. Нужны разделу «Объекты», карточке существа и поиску.
 */

/** Картинки: имя файла из данных → адрес. ?no-inline — как у существ. */
const files = import.meta.glob<string>('../../assets/images/objects/*.webp', {
  eager: true,
  query: '?no-inline',
  import: 'default',
})

export const objectIcon = (icon: string): string => files[`../../assets/images/objects/${icon}`]

const OBJECT_BY_ID = new Map(OBJECTS.map((object) => [object.id, object]))
export const objectById = (id: string) => OBJECT_BY_ID.get(id)!

/** Группы в порядке списка — он же порядок записей в данных. */
export const OBJECT_GROUPS = [...new Set(OBJECTS.map((object) => object.group))]

/**
 * Нужен ли бой. Всё из группы «За победу» — с боем, даже «Мираж»: охраны у него
 * нет, но драться придётся с копией своего героя.
 */
export const isGuarded = (object: MapObject) =>
  object.group === 'battle' || Boolean(object.dwelling?.guard.length)

/** Фракция жилища — фракция существа, которое в нём нанимают. */
const dwellingFaction = ({ dwelling }: MapObject) =>
  dwelling && FACTIONS.find((faction) => faction.id === creatureById(dwelling.creature).faction)

/**
 * Заголовок группы, в которой объект стоит в списке. Жилищ 65 — они разбиты
 * по фракциям: «Жилища · Храм».
 */
export function sectionTitle(object: MapObject) {
  const title = t.objects.groups[object.group].title
  if (object.group !== 'dwelling') return title
  return `${title} · ${dwellingFaction(object)?.name[lang] ?? t.objects.otherDwellings}`
}

/** Строка меток под названием: «Жилища · Храм · пока под вашим контролем». */
export const objectTags = (object: MapObject) => [
  sectionTitle(object),
  ...(object.visit ? [t.objects.visits[object.visit]] : []),
]

/** Что объект даёт — без чисел, значками: для строки списка. */
export function givesOf(object: MapObject) {
  const rewards = (object.variants ?? []).flatMap((variant) => variant.rewards)
  const all = [{ resources: object.gives }, ...rewards]
  return {
    creatures: [
      ...new Set([
        ...(object.dwelling ? [object.dwelling.creature] : []),
        ...rewards.flatMap((reward) => reward.creatures ?? []).map(([id]) => id),
      ]),
    ].map(creatureById),
    resources: RESOURCES.filter((id: ResourceId) => all.some((reward) => reward.resources?.[id])),
    artifacts: [
      ...new Set(rewards.flatMap((reward): Artifact['rarity'][] => reward.artifacts ?? [])),
    ].sort(),
  }
}

/** Шанс варианта в процентах: целый, а мелкий — с десятыми: «23», «9,1». */
export function chanceText(variant: ObjectVariant, variants: ObjectVariant[]) {
  const total = variants.reduce((sum, { weight }) => sum + weight, 0)
  const percent = (variant.weight / total) * 100
  const digits = percent < 10 ? 1 : 0
  return `${percent.toLocaleString(lang, { maximumFractionDigits: digits })}%`
}

/** Где на карте взять существо: сначала жилища, потом отряды за победу. */
export const placesOf = (creatureId: string) => [
  ...OBJECTS.filter((object) => object.dwelling?.creature === creatureId),
  ...OBJECTS.filter((object) => rewardCounts(object, creatureId).length > 0),
]

/** Сколько этих существ в наградах объекта — по вариантам. */
export const rewardCounts = (object: MapObject, creatureId: string) =>
  (object.variants ?? [])
    .flatMap((variant) => variant.rewards.flatMap((reward) => reward.creatures ?? []))
    .filter(([id]) => id === creatureId)
    .map(([, amount]) => amount)
