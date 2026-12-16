import { RichText } from '../wiki/RichText'
import { CREATURE_CANDIDATES, parseMarkup } from './creatureMarkup'

/**
 * Текст игры о существе абзацами: выделение — жирным, формула урона —
 * в рамке, упоминания свойств, навыков и заклинаний — ссылками, числа —
 * моноширинным. Разметка — в creatureMarkup.ts.
 */
export function CreatureText({ text }: { text: string }) {
  return parseMarkup(text).map((paragraph, p) => (
    <p key={p}>
      {paragraph.map((line, l) => (
        <span key={l}>
          {l > 0 && <br />}
          {line.map((part, i) => {
            const rich = <RichText text={part.text} candidates={CREATURE_CANDIDATES} />
            if (part.kind === 'bold') return <b key={i}>{rich}</b>
            if (part.kind === 'formula') {
              return (
                <span key={i} className="formula-inline">
                  {rich}
                </span>
              )
            }
            return <span key={i}>{rich}</span>
          })}
        </span>
      ))}
    </p>
  ))
}
