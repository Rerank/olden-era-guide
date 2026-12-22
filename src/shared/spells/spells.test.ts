import { describe, expect, test } from 'vitest'
import { SPELLS } from '../../data/spells'
import {
  evaluate,
  firstSentence,
  levelFormulas,
  levelValue,
  parseSpellText,
  spellByName,
  usesPower,
  type TextPart,
} from './spells'

/** Куски обратно в строку: посчитанное — «[значение](формула)». */
const flat = (parts: TextPart[]): string =>
  parts
    .map((part) => {
      switch (part.kind) {
        case 'text':
        case 'number':
          return part.text
        case 'power':
          return 'СМ'
        case 'computed':
          return `[${part.value}](${flat(part.formula)})`
        case 'mention':
          return `<${part.spell.id}>`
      }
    })
    .join('')

describe('формулы силы магии', () => {
  test('слагаемые с «× СМ» умножаются на силу магии, проценты и запятая сохраняются', () => {
    expect(evaluate('50 + 10 × СМ', 10)).toBe('150')
    expect(evaluate('15% + 0,5% × СМ', 11)).toBe('20,5%')
    expect(evaluate('15 × СМ', 0)).toBe('0')
  })

  test('в тексте формула считается, а в скобках парная скобка не дублируется', () => {
    expect(flat(parseSpellText('Лечит на 50 + 5 × СМ без воскрешения.', 4))).toBe(
      'Лечит на [70](50 + 5 × СМ) без воскрешения.',
    )
    expect(flat(parseSpellText('Урон (30% + 3% × СМ).', 10))).toBe('Урон [60%](30% + 3% × СМ).')
  })

  test('срок «N раунд + 1 за каждые K СМ» считается в раундах с нужной формой слова', () => {
    expect(flat(parseSpellText('На 1 раунд + 1 за каждые 4 СМ.', 9))).toBe(
      // слово — в значении, формула без него, как по-английски
      'На [3 раунда](1 + 1 за каждые 4 СМ).',
    )
    expect(flat(parseSpellText('На 2 раунда и ещё на 1 за каждые 5 СМ.', 0))).toBe(
      'На [2 раунда](2 и ещё на 1 за каждые 5 СМ).',
    )
  })

  test('срок как в игре — «Кол-во раундов: N + 1 за каждые K СМ» — одним числом', () => {
    expect(flat(parseSpellText('Кол-во раундов: 1 + 1 за каждые 4 СМ.', 9))).toBe(
      'Кол-во раундов: [3](1 + 1 за каждые 4 СМ).',
    )
  })

  test('числа без СМ — просто числа, «СМ» вне формулы — сокращение', () => {
    const parts = parseSpellText('За каждое очко СМ +6% на 3 раунда', 10)
    expect(parts.filter((part) => part.kind === 'number').map((part) => part.text)).toEqual([
      '+6%',
      '3',
    ])
    expect(parts.some((part) => part.kind === 'power')).toBe(true)
    expect(parts.some((part) => part.kind === 'computed')).toBe(false)
  })

  test('каждая формула во всех описаниях считается в число', () => {
    for (const spell of SPELLS) {
      for (const text of [...spell.levels, spell.masterful]) {
        if (!text) continue
        const computed = parseSpellText(text, 7).filter((part) => part.kind === 'computed')
        for (const part of computed) {
          expect(part.value, `${spell.id}: ${text}`).not.toMatch(/NaN/)
        }
      }
    }
  })
})

describe('упоминания и прочее', () => {
  test('упоминание находится в любом падеже, неизвестное остаётся текстом', () => {
    const someSpell = SPELLS[0]
    expect(spellByName(someSpell.ru)).toBe(someSpell)

    const parts = parseSpellText(`Как «${someSpell.ru}», но не «Неведомое»`, 0)
    expect(flat(parts)).toBe(`Как <${someSpell.id}>, но не «Неведомое»`)
  })

  test('первая фраза — до первой точки с пробелом', () => {
    expect(firstSentence('Лечит отряд. Не действует на нежить.')).toBe('Лечит отряд.')
  })

  test('от силы магии зависят не все заклинания', () => {
    expect(SPELLS.some(usesPower)).toBe(true)
    expect(SPELLS.some((spell) => !usesPower(spell))).toBe(true)
  })
})

describe('описание: пометки подсветки', () => {
  test('формула внутри пометки — посчитанное значение с её тоном', () => {
    const parts = parseSpellText('Отряд восстанавливает {good:50 + 5 × СМ} здоровья.', 10)
    expect(parts.find((part) => part.kind === 'computed')).toMatchObject({
      value: '100',
      tone: 'good',
    })
  })

  test('число внутри пометки — с тоном, снаружи — без, «СМ» тона не получает', () => {
    const parts = parseSpellText('Отряд получает {bad:–2} к атаке на 3 раунда.', 0)
    expect(parts.filter((part) => part.kind === 'number')).toEqual([
      { kind: 'number', text: '–2', tone: 'bad' },
      { kind: 'number', text: '3' },
    ])
  })

  test('первая фраза для строки списка — без пометок', () => {
    expect(firstSentence('Получает {good:+2} к скорости. Ещё фраза.')).toBe(
      'Получает +2 к скорости.',
    )
  })
})

describe('знак тире «–» в формулах', () => {
  test('«–5 × СМ» считается как минус, «5–9» остаётся диапазоном', () => {
    expect(evaluate('–5 × СМ', 2)).toBe('-10')
    expect(parseSpellText('Урон 5–9.', 0).filter((part) => part.kind === 'number')).toEqual([
      { kind: 'number', text: '5' },
      { kind: 'number', text: '9' },
    ])
  })
})

describe('пометки во всех описаниях заклинаний', () => {
  test('разбор не оставляет сырых пометок — ни в одном описании', () => {
    // у части заклинаний уровни без текста — null, как в данных
    const texts = SPELLS.flatMap((spell) => [...spell.levels, spell.masterful]).filter(
      (text): text is string => Boolean(text),
    )
    const raw = (parts: TextPart[]): boolean =>
      parts.some(
        (part) =>
          ((part.kind === 'text' || part.kind === 'number') && /[{}]/.test(part.text)) ||
          (part.kind === 'computed' && raw(part.formula)),
      )
    expect(texts.filter((text) => raw(parseSpellText(text, 10)))).toEqual([])
  })
})

describe('формулы уровней', () => {
  const levelsOf = (id: string) => SPELLS.find((spell) => spell.id === id)!.levels

  test('«Кара»: изменения уровней — по очереди, «40 > 60» меняет множитель, ставший 40', () => {
    expect(levelFormulas(levelsOf('judgement'))).toEqual([
      null,
      '400 + 30 × СМ',
      '400 + 40 × СМ',
      '400 + 60 × СМ',
    ])
  })

  test('итог уровня — значение формулы для силы магии: «520», «3 раунда»', () => {
    expect(levelValue('400 + 40 × СМ', 3)).toBe('520')
    expect(levelValue('3 раунда + 1 за каждые 7 СМ', 3)).toBe('3 раунда')
  })

  test('срок: «Базовая длительность эффекта: 1 > 3» — со словом «раунд» для значения', () => {
    expect(
      levelFormulas([
        'Отряд получает урон. Кол-во раундов: 1 + 1 за каждые 7 СМ.',
        'Базовая длительность эффекта: 1 > 3.',
      ]),
    ).toEqual([null, '3 раунда + 1 за каждые 7 СМ'])
  })

  test('строка не про формулу СМ — без формулы, даже если число совпало', () => {
    // «2» в «Бонус к скорости: 2 > 4» совпадает с началом срока, но это не он
    expect(
      levelFormulas([
        'Отряд получает +2 к скорости. Кол-во раундов: 2 + 1 за каждые 4 СМ.',
        'Бонус к скорости: 2 > 4.',
        'Базовая стоимость: 12 > 10 маны.',
      ]),
    ).toEqual([null, null, null])
  })

  test('каждая формула уровня в данных считается в число', () => {
    const formulas = SPELLS.flatMap((spell) => levelFormulas(spell.levels)).filter(
      (formula): formula is string => formula !== null,
    )
    expect(formulas.length).toBeGreaterThan(20)
    for (const formula of formulas) {
      const computed = parseSpellText(formula, 7).find((part) => part.kind === 'computed')
      expect(computed, formula).toBeDefined()
      expect(computed && 'value' in computed ? computed.value : '', formula).not.toMatch(/NaN/)
    }
  })
})

describe('формулы уровней: несколько изменений в строке', () => {
  test('«Цепная молния»: «…скачков: +1. Базовый урон: 100 > 300.» — меняется база', () => {
    const levels = SPELLS.find((spell) => spell.id === 'chainlightning')!.levels
    expect(levelFormulas(levels)[2]).toMatch(/^300 \+ \d+ × СМ$/)
  })
})
