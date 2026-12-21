/**
 * Пометки подсветки в текстах справочника — как в игре: «{good:+12} к атаке, но
 * {bad:–4} к защите». good — хорошее для игрока (зелёным), bad — плохое (красным).
 * Тон — по смыслу, а не по знаку: «{good:–2} к атаке» отряду противника — хорошее.
 *
 * Пометки ставит скрипт по разметке игры (scripts/game-texts.mjs, команда marks):
 * игра оборачивает значение тегом <style=Positive_effect>…</style> или
 * <style=Negative_effect>…</style>. Своё правило одно — «удваивается» в предложении
 * об удвоении поднавыка. Пометки не вкладываются друг в друга.
 */
export type Tone = 'good' | 'bad'

/** Кусок текста: tone — если он внутри пометки */
export type MarkPart = { text: string; tone?: Tone }

const MARK = /\{(good|bad):([^{}]*)\}/g

/** Текст → куски вне пометок и внутри них. */
export function parseMarks(text: string): MarkPart[] {
  const parts: MarkPart[] = []
  let last = 0
  for (const match of text.matchAll(MARK)) {
    if (match.index > last) parts.push({ text: text.slice(last, match.index) })
    parts.push({ text: match[2]!, tone: match[1] as Tone })
    last = match.index + match[0].length
  }
  if (last < text.length) parts.push({ text: text.slice(last) })
  return parts
}

/** Текст без пометок — для поиска, строк списка и сравнения с игрой. */
export const stripMarks = (text: string) => text.replace(MARK, '$2')

/**
 * Классы — общие для всех разборов текста (RichText, SpellText, законы, постройки):
 * число — моноширинным, подсвеченное — ещё цветом тона и жирнее (wiki-text.css).
 */
export const numClass = (tone?: Tone) => (tone ? `num num--${tone}` : 'num')
export const toneClass = (tone: Tone) => `tone tone--${tone}`
