import type { CreatureProperty } from '../../data/types'
import { RichText } from '../wiki/RichText'
import { CREATURE_CANDIDATES, parseMarkup } from './creatureMarkup'
import { PropMention } from './PropMention'

/** Упоминание свойства — фильтр «у кого ещё»: его умеет только раздел существ. */
const renderProp = (prop: CreatureProperty, text: string) => (
  <PropMention prop={prop}>{text}</PropMention>
)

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
            const rich = (
              <RichText text={part.text} candidates={CREATURE_CANDIDATES} renderProp={renderProp} />
            )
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
