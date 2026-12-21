import type { Spell } from '../../data/types'
import { fill, t } from '../../i18n'
import { ROMAN } from '../roman'
import { numClass, toneClass } from '../wiki/marks'
import { WikiMention } from '../wiki/WikiMention'
import { SchoolMark } from './SchoolMark'
import { spellIcon } from './spellIcons'
import { parseSpellText, POWER_ABBR, schoolOf, type TextPart } from './spells'
import { nameOf } from '../names'

type Props = {
  text: string
  /**
   * Сила магии героя: формулы показываются посчитанными для неё. Нет её —
   * вне раздела заклинаний, где поля силы магии нет, — формулы как есть
   */
  power?: number
}

/**
 * Описание заклинания: упоминания других заклинаний — ссылками с иконкой,
 * формулы и сроки — посчитанными для силы магии, числа — моноширинным,
 * «СМ» — сокращением с расшифровкой. Разбор — в spellText.ts.
 */
export function SpellText({ text, power }: Props) {
  return <Parts parts={parseSpellText(text, power ?? 0)} power={power} />
}

function Parts({ parts, power }: { parts: TextPart[]; power: number | undefined }) {
  return parts.map((part, index) => {
    switch (part.kind) {
      case 'text':
        return part.tone ? (
          <span key={index} className={toneClass(part.tone)}>
            {part.text}
          </span>
        ) : (
          part.text
        )
      case 'power':
        return (
          <abbr key={index} title={t.spells.powerAbbr}>
            {POWER_ABBR}
          </abbr>
        )
      case 'number':
        return (
          <span key={index} className={numClass(part.tone)}>
            {part.text}
          </span>
        )
      case 'computed': {
        // считать не для кого — формула текстом, как в игре; числа в ней — тоном пометки
        if (power === undefined) {
          const { tone } = part
          const formula = tone
            ? part.formula.map((piece) => (piece.kind === 'number' ? { ...piece, tone } : piece))
            : part.formula
          return <Parts key={index} parts={formula} power={power} />
        }
        // посчитанное значение и так зелёное; плохое по разметке игры — красным
        return (
          <span key={index} className="formula">
            <span
              className={'formula__value' + (part.tone === 'bad' ? ' formula__value--bad' : '')}
            >
              {part.value}
            </span>{' '}
            <span className="formula__expr">
              <Parts parts={part.formula} power={power} />
            </span>
          </span>
        )
      }
      case 'mention':
        return (
          <SpellMention key={index} spell={part.spell} power={power}>
            {part.text}
          </SpellMention>
        )
    }
  })
}

/**
 * Упоминание заклинания — ссылка с иконкой на него в разделе «Заклинания»
 * и мини-карточкой при наведении. Текст ссылки — как в описании, в его
 * падеже: «Паутину».
 */
export function SpellMention({
  spell,
  power,
  iconOnly,
  bare,
  children,
}: {
  spell: Spell
  power?: number
  /** только значок, без названия — заклинания свитка */
  iconOnly?: boolean
  /** без значка в тексте — строкой списка, где значок стоит отдельно (стартовая магия героя) */
  bare?: boolean
  children?: string
}) {
  return (
    <WikiMention
      to="spells"
      id={spell.id}
      icon={bare ? undefined : spellIcon(spell.icon)}
      className={bare ? 'wiki-mention--bare' : undefined}
      label={iconOnly ? nameOf(spell) : undefined}
      preview={<SpellPreview spell={spell} power={power} />}
    >
      {iconOnly ? null : (children ?? nameOf(spell))}
    </WikiMention>
  )
}

/** Мини-карточка заклинания: иконка, школа и ранг, мана и начало описания. */
function SpellPreview({ spell, power }: { spell: Spell; power: number | undefined }) {
  return (
    <>
      <div className="wiki-preview__head">
        <img className="wiki-preview__icon" src={spellIcon(spell.icon)} alt="" />
        <div>
          <p className="wiki-preview__name">{nameOf(spell)}</p>
          <p className="wiki-preview__meta">
            <SchoolMark school={spell.school} />
            {schoolOf(spell.school).short} ·{' '}
            {fill(t.spells.rankTag, { rank: ROMAN[spell.rank - 1] })}
          </p>
        </div>
        <span className="wiki-preview__number">{spell.mana}</span>
      </div>
      <p className="wiki-preview__text">
        <SpellText text={spell.levels[0]} power={power} />
      </p>
    </>
  )
}
