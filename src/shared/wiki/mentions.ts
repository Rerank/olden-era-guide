import { SKILLS } from '../../data/skills'
import { SPELLS } from '../../data/spells'
import type { CreatureProperty, Skill, Spell } from '../../data/types'

/**
 * Текст справочника → куски для отрисовки: упоминания других объектов
 * в «ёлочках» становятся ссылками, числа — моноширинными. Так написаны
 * эффекты навыков, артефактов, специализаций героев и способностей
 * существ. У заклинаний свой разбор — с формулами силы магии
 * (shared/spells/spells.ts).
 */

/**
 * Что можно упомянуть в тексте. Свойство существ («Полёт», «Снайпер»)
 * упоминают только тексты существ — оно ведёт не на страницу, а к фильтру
 * списка «у кого ещё».
 */
export type Mention =
  | { kind: 'skill'; skill: Skill }
  | { kind: 'spell'; spell: Spell }
  | { kind: 'prop'; prop: CreatureProperty }

export type RichPart =
  | { kind: 'text'; text: string }
  /** число — «+15%», «−2», «1 000» */
  | { kind: 'number'; text: string }
  /** упоминание; text — как в тексте, в его падеже: «Берсерку» */
  | { kind: 'mention'; mention: Mention; text: string }

/** Основа слова без окончания: «Тактику» и «Тактика» → «такти». */
const stem = (text: string) =>
  text
    .toLowerCase()
    .replace(/ё/g, 'е')
    .split(/\s+/)
    .map((word) => (word.length > 4 ? word.slice(0, -2) : word))
    .join(' ')

const exactName = (text: string) => text.toLowerCase().replace(/ё/g, 'е')

export type Candidate = { mention: Mention; name: string; stem: string }

export const candidate = (mention: Mention, ru: string): Candidate => ({
  mention,
  name: exactName(ru),
  stem: stem(ru),
})

/** Кого ищут упоминания: навыки, потом заклинания. Существа добавляют свои свойства. */
export const CANDIDATES: Candidate[] = [
  ...SKILLS.map((skill) => candidate({ kind: 'skill', skill }, skill.ru)),
  ...SPELLS.map((spell) => candidate({ kind: 'spell', spell }, spell.ru)),
]

/** В текстах игры заклинание иногда названо не так, как в книге магии. */
const ALIASES: Record<string, string> = { 'шар огня': 'огненный шар' }

/**
 * Что упомянуто под этим именем. Сначала имя целиком: у короткого «Завал»
 * основа слишком мала для сравнения. Потом — основы: окончания в тексте
 * другие («Берсерку», «Боевой магии»), поэтому одна основа должна
 * начинаться с другой. «Искусная целебная вода» — искусная версия
 * «Целебной воды»: приставка перед сравнением отбрасывается.
 */
export function findMention(name: string, candidates: readonly Candidate[] = CANDIDATES) {
  const exact = ALIASES[exactName(name)] ?? exactName(name)
  const same = candidates.find((item) => item.name === exact)
  if (same) return same.mention

  const nameStem = stem(name.replace(/^искусн\S*\s+/i, ''))
  if (nameStem.length < 4) return undefined
  return candidates.find(
    (item) =>
      item.stem.length >= 4 && (item.stem.startsWith(nameStem) || nameStem.startsWith(item.stem)),
  )?.mention
}

/** Числа: знак, разряды через пробел, дробь через запятую, проценты. */
const NUMBER = /[+−–-]?\d+(?:[  ]\d{3})*(?:,\d+)?%?/g

function withNumbers(text: string): RichPart[] {
  const parts: RichPart[] = []
  let last = 0
  for (const match of text.matchAll(NUMBER)) {
    if (match.index > last) parts.push({ kind: 'text', text: text.slice(last, match.index) })
    parts.push({ kind: 'number', text: match[0] })
    last = match.index + match[0].length
  }
  if (last < text.length) parts.push({ kind: 'text', text: text.slice(last) })
  return parts
}

type Options = {
  candidates?: readonly Candidate[]
  /**
   * Упоминание, которое ссылкой не становится, — объект, чья карточка
   * открыта: вести некуда, он уже на экране
   */
  skip?: (mention: Mention) => boolean
}

/** Текст → куски: упоминания, числа и текст между ними. */
export function parseRichText(text: string, { candidates, skip }: Options = {}): RichPart[] {
  const parts: RichPart[] = []
  let last = 0

  for (const match of text.matchAll(/«([^»]+)»/g)) {
    const mention = findMention(match[1], candidates)
    // неизвестное или пропущенное имя остаётся текстом вместе с «ёлочками»
    if (!mention || skip?.(mention)) continue

    parts.push(...withNumbers(text.slice(last, match.index)))
    parts.push({ kind: 'mention', mention, text: match[1] })
    last = match.index + match[0].length
  }

  parts.push(...withNumbers(text.slice(last)))
  return parts
}
