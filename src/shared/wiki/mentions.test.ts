import { describe, expect, test } from 'vitest'
import { SKILLS } from '../../data/skills'
import { SPELLS } from '../../data/spells'
import { findMention, parseRichText, type RichPart } from './mentions'

/** Куски обратно в строку: упоминание — <id>, число — [число]. */
const flat = (parts: RichPart[]) =>
  parts
    .map((part) =>
      part.kind === 'text'
        ? part.text
        : part.kind === 'number'
          ? `[${part.text}]`
          : `<${
              part.mention.kind === 'skill'
                ? part.mention.skill.id
                : part.mention.kind === 'spell'
                  ? part.mention.spell.id
                  : part.mention.prop.id
            }>`,
    )
    .join('')

const skill = SKILLS.find((item) => item.ru.split(' ')[0].length > 6)!
const spell = SPELLS.find((item) => item.ru.split(' ')[0].length > 6)!

describe('упоминания в тексте', () => {
  test('имя целиком и в другом падеже находит навык и заклинание', () => {
    expect(findMention(skill.ru)).toEqual({ kind: 'skill', skill })
    expect(findMention(spell.ru)).toEqual({ kind: 'spell', spell })
    // «Тактику» вместо «Тактика»: окончание другое, основа та же
    expect(findMention(skill.ru.slice(0, -1) + 'у')).toEqual({ kind: 'skill', skill })
  })

  test('«Искусная …» — искусная версия заклинания, «Шар огня» — «Огненный шар»', () => {
    expect(findMention(`Искусная ${spell.ru.toLowerCase()}`)).toEqual({ kind: 'spell', spell })
    const fireball = SPELLS.find((item) => item.ru === 'Огненный шар')
    if (fireball) expect(findMention('Шар огня')).toEqual({ kind: 'spell', spell: fireball })
  })

  test('неизвестное имя и короткая основа — не упоминание', () => {
    expect(findMention('Неведомая штука')).toBeUndefined()
    expect(findMention('Ой')).toBeUndefined()
  })

  test('текст: упоминания — ссылки, числа — отдельно, неизвестное — с «ёлочками»', () => {
    const parts = parseRichText(`С «${skill.ru}» урон +15% на 2 раунда, «Неведомое» −1 000.`)
    expect(flat(parts)).toBe(`С <${skill.id}> урон [+15%] на [2] раунда, «Неведомое» [−1 000].`)
  })

  test('пропущенное упоминание остаётся текстом', () => {
    const parts = parseRichText(`Как «${skill.ru}».`, {
      skip: (mention) => mention.kind === 'skill',
    })
    expect(flat(parts)).toBe(`Как «${skill.ru}».`)
  })
})
