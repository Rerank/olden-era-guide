import { CREATURE_PROPERTIES } from '../../data/creatureDetails'
import { nameOf } from '../names'
import { stripMarks } from '../wiki/marks'
import { CANDIDATES, candidate } from '../wiki/mentions'

/**
 * Разметка текстов существ — как в игре: \n — перенос строки, пустая
 * строка — новый абзац, **…** — выделение, [ … ] — формула урона
 * («[ 4 × численность отряда ]»). Упоминания в «ёлочках» и числа
 * разбирает общий parseRichText.
 */

/** Кусок строки: обычный текст, выделенный или формула. */
export type MarkupPart = { kind: 'plain' | 'bold' | 'formula'; text: string }

const INLINE = /\*\*(.+?)\*\*|\[ ([^\]]+) \]/g

function lineParts(line: string): MarkupPart[] {
  const parts: MarkupPart[] = []
  let last = 0
  for (const match of line.matchAll(INLINE)) {
    if (match.index > last) parts.push({ kind: 'plain', text: line.slice(last, match.index) })
    parts.push(
      match[1] !== undefined
        ? { kind: 'bold', text: match[1] }
        : { kind: 'formula', text: match[2] },
    )
    last = match.index + match[0].length
  }
  if (last < line.length) parts.push({ kind: 'plain', text: line.slice(last) })
  return parts
}

/** Текст → абзацы → строки → куски. */
export const parseMarkup = (text: string): MarkupPart[][][] =>
  text.split('\n\n').map((paragraph) => paragraph.split('\n').map(lineParts))

/** Текст без разметки и пометок подсветки — для поиска и мини-карточки. */
export const plainText = (text: string) =>
  stripMarks(text)
    .replace(/\*\*/g, '')
    .replace(/\[ ([^\]]+) \]/g, '$1')
    .replace(/\n+/g, ' ')

/** Кого ищут упоминания в текстах существ: сначала свойства — там они чаще, потом остальное. */
export const CREATURE_CANDIDATES = [
  ...CREATURE_PROPERTIES.map((prop) => candidate({ kind: 'prop', prop }, nameOf(prop))),
  ...CANDIDATES,
]
