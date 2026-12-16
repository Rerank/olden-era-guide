import { PropMention } from '../creatures/PropMention'
import { SkillMention } from '../skills/SkillMention'
import { SpellMention } from '../spells/SpellText'
import { parseRichText, type Candidate, type Mention } from './mentions'

type Props = {
  text: string
  /** кого искать в «ёлочках»; по умолчанию — навыки и заклинания */
  candidates?: readonly Candidate[]
  /** упоминание, которое остаётся текстом: объект, чья карточка открыта */
  skip?: (mention: Mention) => boolean
}

/**
 * Текст справочника: упоминания навыков и заклинаний — ссылками с иконкой
 * и мини-карточкой, числа — моноширинным. Разбор — в richText.ts.
 */
export function RichText({ text, candidates, skip }: Props) {
  return parseRichText(text, { candidates, skip }).map((part, index) => {
    switch (part.kind) {
      case 'text':
        return part.text
      case 'number':
        return (
          <span key={index} className="num">
            {part.text}
          </span>
        )
      case 'mention':
        return <MentionLink key={index} mention={part.mention} text={part.text} />
    }
  })
}

function MentionLink({ mention, text }: { mention: Mention; text: string }) {
  switch (mention.kind) {
    case 'skill':
      return <SkillMention skill={mention.skill}>{text}</SkillMention>
    case 'spell':
      return <SpellMention spell={mention.spell}>{text}</SpellMention>
    case 'prop':
      return <PropMention prop={mention.prop}>{text}</PropMention>
  }
}
