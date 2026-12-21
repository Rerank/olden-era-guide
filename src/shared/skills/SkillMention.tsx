import type { Skill, Subskill } from '../../data/types'
import { RichText } from '../wiki/RichText'
import { WikiMention } from '../wiki/WikiMention'
import { accessTag, categoryName, parentOf, skillIcon, subskillPlace } from './skills'
import { nameOf } from '../names'

/**
 * Упоминание навыка — ссылка с иконкой на него в разделе «Навыки»
 * и мини-карточкой: категория, кому доступен (коротко: «воины», «Храм»),
 * эффект базового уровня.
 */
export function SkillMention({
  skill,
  bare,
  children,
}: {
  skill: Skill
  /** без значка в тексте — строкой списка, где значок стоит отдельно (стартовые навыки героя) */
  bare?: boolean
  children?: string
}) {
  return (
    <WikiMention
      to="skills"
      id={skill.id}
      icon={bare ? undefined : skillIcon(skill.levels[0].icon)}
      className={bare ? 'wiki-mention--bare' : undefined}
      preview={
        <>
          <div className="wiki-preview__head wiki-preview__head--plain">
            <img className="wiki-preview__icon" src={skillIcon(skill.levels[2].icon)} alt="" />
            <div>
              <p className="wiki-preview__name">{nameOf(skill)}</p>
              <p className="wiki-preview__meta">
                {[categoryName(skill), accessTag(skill)].filter(Boolean).join(' · ')}
              </p>
            </div>
          </div>
          <p className="wiki-preview__text">
            <RichText text={skill.levels[0].effect} />
          </p>
        </>
      }
    >
      {children ?? nameOf(skill)}
    </WikiMention>
  )
}

/**
 * Упоминание поднавыка — ссылка на его навык с подсвеченным поднавыком
 * (`skills/?id=offense&sub=archery`) и мини-карточкой: где его выбирают
 * и что он даёт.
 */
export function SubskillMention({ sub, children }: { sub: Subskill; children?: string }) {
  return (
    <WikiMention
      to="skills"
      id={parentOf(sub).id}
      query={{ sub: sub.id }}
      icon={skillIcon(sub.icon)}
      square
      preview={
        <>
          <div className="wiki-preview__head wiki-preview__head--plain">
            <img
              className="wiki-preview__icon wiki-preview__icon--square"
              src={skillIcon(sub.icon)}
              alt=""
            />
            <div>
              <p className="wiki-preview__name">{nameOf(sub)}</p>
              <p className="wiki-preview__meta">{subskillPlace(sub)}</p>
            </div>
          </div>
          <p className="wiki-preview__text">
            <RichText text={sub.effect} />
          </p>
        </>
      }
    >
      {children ?? nameOf(sub)}
    </WikiMention>
  )
}
