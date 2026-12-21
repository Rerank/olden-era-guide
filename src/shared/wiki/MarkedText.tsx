import { parseMarks, toneClass } from './marks'
import './wiki-text.css'

/**
 * Текст только с пометками подсветки (marks.ts): подсвеченное — цветом тона,
 * остальное — как есть. Без упоминаний и моноширинных чисел — для планировщика
 * построек: RichText тянет за собой данные навыков и заклинаний, а инструменту
 * они не нужны.
 */
export function MarkedText({ text }: { text: string }) {
  return parseMarks(text).map((part, index) =>
    part.tone ? (
      <span key={index} className={toneClass(part.tone)}>
        {part.text}
      </span>
    ) : (
      part.text
    ),
  )
}
