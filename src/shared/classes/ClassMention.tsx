import type { EliteClass, Talent } from '../../data/types'
import { t } from '../../i18n'
import { RichText } from '../wiki/RichText'
import { WikiMention } from '../wiki/WikiMention'
import { classFactionName, classIcon, pairText } from './classes'
import { nameOf } from '../names'

/**
 * Упоминание элитного класса — ссылка с иконкой на него в разделе
 * «Элитные классы» и мини-карточкой: фракция, кому доступен, пара талантов
 * и эффект.
 */
export function ClassMention({
  item,
  bare,
  children,
}: {
  item: EliteClass
  /** без значка: строкой списка, где значок стоит отдельно */
  bare?: boolean
  children?: string
}) {
  return (
    <WikiMention
      to="classes"
      id={item.id}
      icon={bare ? undefined : classIcon(item.icon)}
      square
      className={bare ? 'wiki-mention--bare' : undefined}
      preview={
        <>
          <div className="wiki-preview__head wiki-preview__head--plain">
            <img
              className="wiki-preview__icon wiki-preview__icon--square"
              src={classIcon(item.icon)}
              alt=""
            />
            <div>
              <p className="wiki-preview__name">{nameOf(item)}</p>
              <p className="wiki-preview__meta">
                {classFactionName(item)} · {t.classes.types[item.type]} · {pairText(item)}
              </p>
            </div>
          </div>
          <p className="wiki-preview__text">
            <RichText text={item.effect} />
          </p>
        </>
      }
    >
      {children ?? nameOf(item)}
    </WikiMention>
  )
}

/** Упоминание таланта — ссылка с иконкой и мини-карточкой: бонус таланта. */
export function TalentMention({
  talent,
  bare,
  children,
}: {
  talent: Talent
  bare?: boolean
  children?: string
}) {
  return (
    <WikiMention
      to="classes"
      id={talent.id}
      icon={bare ? undefined : classIcon(talent.icon)}
      className={bare ? 'wiki-mention--bare' : undefined}
      preview={
        <>
          <div className="wiki-preview__head wiki-preview__head--plain">
            <img className="wiki-preview__icon" src={classIcon(talent.icon)} alt="" />
            <div>
              <p className="wiki-preview__name">{nameOf(talent)}</p>
              <p className="wiki-preview__meta">{t.classes.talentTag}</p>
            </div>
          </div>
          <p className="wiki-preview__text">
            <RichText text={talent.effect} />
          </p>
        </>
      }
    >
      {children ?? nameOf(talent)}
    </WikiMention>
  )
}
