import type { ReactNode } from 'react'
import type { CreatureProperty } from '../../data/types'
import { SkillMention } from '../skills/SkillMention'
import { SpellMention } from '../spells/SpellText'
import { numClass, toneClass } from './marks'
import { parseRichText, type Candidate, type Mention } from './mentions'

type Props = {
  text: string
  /** кого искать в «ёлочках»; по умолчанию — навыки и заклинания */
  candidates?: readonly Candidate[]
  /** упоминание, которое остаётся текстом: объект, чья карточка открыта */
  skip?: (mention: Mention) => boolean
  /**
   * Как показать упоминание свойства существ. Свойства упоминают только
   * тексты существ, поэтому и рисует их раздел существ (CreatureText):
   * так остальные разделы не тянут за собой данные существ.
   */
  renderProp?: (prop: CreatureProperty, text: string) => ReactNode
}

/**
 * Текст справочника: упоминания навыков и заклинаний — ссылками с иконкой
 * и мини-карточкой, числа — моноширинным. Разбор — в mentions.ts.
 */
export function RichText({ text, candidates, skip, renderProp }: Props) {
  return parseRichText(text, { candidates, skip }).map((part, index) => {
    switch (part.kind) {
      case 'text':
        // слово внутри пометки подсветки («удваивается») — цветом её тона
        return part.tone ? (
          <span key={index} className={toneClass(part.tone)}>
            {part.text}
          </span>
        ) : (
          part.text
        )
      case 'number':
        return (
          <span key={index} className={numClass(part.tone)}>
            {part.text}
          </span>
        )
      case 'mention': {
        const { mention } = part
        if (mention.kind === 'skill') {
          return (
            <SkillMention key={index} skill={mention.skill}>
              {part.text}
            </SkillMention>
          )
        }
        if (mention.kind === 'spell') {
          return (
            <SpellMention key={index} spell={mention.spell}>
              {part.text}
            </SpellMention>
          )
        }
        // свойство без своего рисовальщика — как в тексте игры, в «ёлочках»
        return (
          <span key={index}>
            {renderProp ? renderProp(mention.prop, part.text) : `«${part.text}»`}
          </span>
        )
      }
    }
  })
}
