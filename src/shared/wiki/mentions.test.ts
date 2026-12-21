import { describe, expect, test } from 'vitest'
import { SKILLS } from '../../data/skills'
import { SPELLS } from '../../data/spells'
import { textFields } from '../../data/en/overlay'
import { parseMarkup } from '../creatures/creatureMarkup'
import { parseMarks, stripMarks } from './marks'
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

describe('пометки подсветки', () => {
  test('числа внутри пометок получают тон, снаружи — без тона', () => {
    const parts = parseRichText('{good:+12} к атаке, но {bad:–4} к защите, раз в 3 раунда.')
    expect(parts.filter((part) => part.kind === 'number')).toEqual([
      { kind: 'number', text: '+12', tone: 'good' },
      { kind: 'number', text: '–4', tone: 'bad' },
      { kind: 'number', text: '3' },
    ])
    expect(flat(parts)).toBe('[+12] к атаке, но [–4] к защите, раз в [3] раунда.')
  })

  test('слово внутри пометки — с тоном, упоминание рядом — по-прежнему ссылка', () => {
    const parts = parseRichText(`Бонус {good:удваивается}, если герой владеет «${skill.ru}».`)
    expect(parts).toContainEqual({ kind: 'text', text: 'удваивается', tone: 'good' })
    expect(flat(parts)).toBe(`Бонус удваивается, если герой владеет <${skill.id}>.`)
  })
})

describe('пометки: разбор и снятие', () => {
  test('parseMarks делит текст, stripMarks оставляет только слова', () => {
    const text = 'Получает {good:+1} к атаке и {bad:–1} к защите'
    expect(parseMarks(text)).toEqual([
      { text: 'Получает ' },
      { text: '+1', tone: 'good' },
      { text: ' к атаке и ' },
      { text: '–1', tone: 'bad' },
      { text: ' к защите' },
    ])
    expect(stripMarks(text)).toBe('Получает +1 к атаке и –1 к защите')
  })

  test('незнакомая пометка и обычные скобки — просто текст', () => {
    expect(parseMarks('{other:1} и {2}')).toEqual([{ text: '{other:1} и {2}' }])
    expect(stripMarks('{other:1}')).toBe('{other:1}')
  })
})

describe('пометки во всех текстах данных', () => {
  // русские данные и английские тексты: разбор оставляет пометки только тоном, без скобок
  const DATA = import.meta.glob<Record<string, unknown>>(
    ['../../data/*.ts', '!../../data/*.test.ts', '!../../data/types.ts'],
    { eager: true },
  )
  const ENGLISH = import.meta.glob<Record<string, string>>(
    ['../../data/en/*.ts', '!../../data/en/*.test.ts', '!../../data/en/overlay.ts'],
    { eager: true, import: 'EN' },
  )
  const texts = [
    ...Object.values(DATA).flatMap((data) => textFields(data).map(([, text]) => text)),
    ...Object.values(ENGLISH).flatMap((en) => Object.values(en)),
  ]

  test('RichText и разметка существ разбирают каждую пометку', () => {
    const leftovers = texts.filter((text) =>
      parseMarkup(text)
        .flat(2)
        .some((part) =>
          parseRichText(part.text).some(
            (piece) => piece.kind !== 'mention' && /[{}]/.test(piece.text),
          ),
        ),
    )
    expect(leftovers).toEqual([])
  })
})
