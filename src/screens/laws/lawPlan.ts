import { LAW_RANK_THRESHOLDS, LAWS } from '../../data/laws'
import type { Law } from '../../data/types'
import { parseMarks, type Tone } from '../../shared/wiki/marks'

/**
 * Планировщик законов — чистые функции: сколько печатей потрачено, какие
 * ранги открыты и что в плане нарушает правила. Экран только рисует.
 *
 * Правила игры: каждый уровень фракции даёт печать, за игру их набирается
 * до 100. Ранг открыт, когда на законы младших рангов потрачено не меньше
 * порога (0, 5, 15, 30, 50). «Законы Роя» снижают пороги следующих рангов
 * на 2 печати за каждый свой уровень.
 */

export const RANKS = [1, 2, 3, 4, 5]

/** Столько печатей набирается за игру. */
export const SEALS_PER_GAME = 100

/** «Законы Роя»: каждый уровень снижает порог рангов на 2 печати. */
const DISCOUNT_LAW = { faction: 'hive', id: 'lawsofthehive', perLevel: 2 }

/** Один и тот же закон бывает у разных фракций — ключ плана с фракцией. */
export const lawKey = (law: Law) => `${law.faction}:${law.id}`

/** Выбранные уровни законов; закона нет — уровень 0, не взят. */
export type Levels = ReadonlyMap<string, number>

export const levelOf = (levels: Levels, law: Law) => levels.get(lawKey(law)) ?? 0

const spentOn = (levels: Levels, law: Law) =>
  law.costs.slice(0, levelOf(levels, law)).reduce((sum, cost) => sum + cost, 0)

export const lawsOf = (faction: string) => LAWS.filter((law) => law.faction === faction)

/** Цена всех уровней всех законов фракции. */
export const allSeals = (faction: string) =>
  lawsOf(faction).reduce((sum, law) => sum + law.costs.reduce((a, b) => a + b, 0), 0)

export type Plan = {
  /** потрачено печатей всего */
  total: number
  /** порог ранга с учётом скидки «Законов Роя» */
  threshold: (rank: number) => number
  /** открыт ли ранг */
  open: (rank: number) => boolean
  /** потрачено на ранги младше этого */
  spentBelow: (rank: number) => number
  /** взятые законы в закрытых рангах — план так не собрать */
  invalid: Law[]
}

/**
 * План фракции. Ранг открыт, если на младшие ранги потрачено не меньше
 * порога: так не важно, в каком порядке законы выбирали.
 */
export function planOf(faction: string, levels: Levels): Plan {
  const laws = lawsOf(faction)
  const spentByRank = RANKS.map((rank) =>
    laws.filter((law) => law.rank === rank).reduce((sum, law) => sum + spentOn(levels, law), 0),
  )
  const spentBelow = (rank: number) => spentByRank.slice(0, rank - 1).reduce((a, b) => a + b, 0)

  const discountLaw = laws.find((law) => law.id === DISCOUNT_LAW.id)
  const discount =
    faction === DISCOUNT_LAW.faction && discountLaw
      ? levelOf(levels, discountLaw) * DISCOUNT_LAW.perLevel
      : 0

  const threshold = (rank: number) =>
    rank === 1 ? 0 : Math.max(0, LAW_RANK_THRESHOLDS[rank - 1] - discount)
  const open = (rank: number) => spentBelow(rank) >= threshold(rank)

  return {
    total: spentByRank.reduce((a, b) => a + b, 0),
    threshold,
    open,
    spentBelow,
    invalid: laws.filter((law) => levelOf(levels, law) > 0 && !open(law.rank)),
  }
}

/** Кусок эффекта: текст, число или значения по уровням «+2/4»; tone — внутри пометки подсветки. */
export type EffectPart =
  | { kind: 'text'; text: string; tone?: Tone }
  | { kind: 'number'; text: string; tone?: Tone }
  | { kind: 'levels'; values: string[]; tone?: Tone }

// знак — и тире игры «–», но не между цифрами: «5–9» — диапазон, а не «5» и «−9»
const NUMBER = '(?:(?<!\\d)[+−–-])?\\d+(?:,\\d+)?%?'
// «+2/4», «250/500/750», «10%/15%/20%» — значения по уровням закона
const BY_LEVEL = new RegExp(`${NUMBER}(?:/${NUMBER})+|${NUMBER}`, 'g')

/**
 * Эффект → куски: значения через «/» — по уровням, прочие числа — отдельно.
 * Пометки подсветки (shared/wiki/marks.ts) делят текст первыми и дают тон кускам внутри.
 */
export function parseLawEffect(text: string): EffectPart[] {
  return parseMarks(text).flatMap(({ text, tone }) =>
    withLevels(text).map((part) => (tone ? { ...part, tone } : part)),
  )
}

function withLevels(text: string): EffectPart[] {
  const parts: EffectPart[] = []
  let last = 0
  for (const match of text.matchAll(BY_LEVEL)) {
    if (match.index > last) parts.push({ kind: 'text', text: text.slice(last, match.index) })
    parts.push(
      match[0].includes('/')
        ? { kind: 'levels', values: match[0].split('/') }
        : { kind: 'number', text: match[0] },
    )
    last = match.index + match[0].length
  }
  if (last < text.length) parts.push({ kind: 'text', text: text.slice(last) })
  return parts
}
