// @vitest-environment happy-dom
import { beforeAll, describe, expect, test, vi } from 'vitest'

/*
 * Разбор английских текстов справочника. Язык выбирается при загрузке модулей,
 * поэтому здесь всё как на английской странице: модуль языка подменён на
 * английский, а язык записан в <html lang> до загрузки данных (так делает
 * main.tsx) — модули данных сами подставят английские тексты.
 */
vi.hoisted(() => {
  document.documentElement.lang = 'en'
})

vi.mock('../i18n', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../i18n')>()),
  lang: 'en',
  otherLang: 'ru',
}))

let spells: typeof import('./spells/spells')
let mentions: typeof import('./wiki/mentions')
let data: typeof import('../data/spells')
let skillsData: typeof import('../data/skills')

beforeAll(async () => {
  spells = await import('./spells/spells')
  mentions = await import('./wiki/mentions')
  data = await import('../data/spells')
  skillsData = await import('../data/skills')
})

describe('английские тексты: заклинания', () => {
  test('формула силы магии считается: 50 + 5 × SP при SP 10 — 100', () => {
    const parts = spells.parseSpellText('Target friendly creature restores 50 + 5 × SP HP.', 10)
    expect(parts.find((part) => part.kind === 'computed')).toMatchObject({ value: '100' })
  })

  test('срок «Duration: 1 + 1 per every 4 SP rounds» — числом раундов', () => {
    const parts = spells.parseSpellText('Duration: 1 + 1 per every 4 SP rounds.', 9)
    expect(parts.find((part) => part.kind === 'computed')).toMatchObject({ value: '3 rounds' })
  })

  test('дробь — через точку: 15% + 0.5% × SP при SP 11 — 20.5%', () => {
    expect(spells.evaluate('15% + 0.5% × SP', 11)).toBe('20.5%')
  })

  test('каждая формула во всех описаниях считается в число', () => {
    for (const spell of data.SPELLS) {
      for (const text of [...spell.levels, spell.masterful]) {
        if (!text) continue
        expect(text, spell.id).not.toMatch(/[А-Яа-яЁё]/)
        for (const part of spells.parseSpellText(text, 7)) {
          if (part.kind === 'computed')
            expect(part.value, `${spell.id}: ${text}`).not.toMatch(/NaN/)
        }
      }
    }
  })

  test('формулы уровней — по английским подписям: «Base Damage», «per Spell Power»', () => {
    const judgement = data.SPELLS.find((spell) => spell.id === 'judgement')!
    expect(spells.levelFormulas(judgement.levels)).toEqual([
      null,
      '400 + 30 × SP',
      '400 + 40 × SP',
      '400 + 60 × SP',
    ])
    const vengeance = data.SPELLS.find((spell) => spell.id === 'vengeance')!
    const duration = spells.levelFormulas(vengeance.levels)[1]!
    expect(
      spells.parseSpellText(duration, 7).find((part) => part.kind === 'computed'),
    ).toMatchObject({
      value: '4 rounds',
    })
  })

  test('упоминание заклинания в “кавычках” — по английскому названию', () => {
    expect(spells.spellByName('Web')?.id).toBe('web')
  })
})

describe('английские тексты: упоминания', () => {
  test('“Scouting.” — навык, точка остаётся текстом', () => {
    const parts = mentions.parseRichText('This bonus is doubled if the hero knows “Scouting.”')
    const mention = parts.find((part) => part.kind === 'mention')
    expect(mention).toMatchObject({ text: 'Scouting' })
    expect(parts.at(-1)).toEqual({ kind: 'text', text: '.' })
  })

  test('неизвестное имя остаётся текстом вместе с кавычками', () => {
    const parts = mentions.parseRichText('Not a “Mystery Thing” at all.')
    expect(parts.every((part) => part.kind !== 'mention')).toBe(true)
  })

  test('дробь в английском тексте — одно число', () => {
    const parts = mentions.parseRichText('Restores 2.5% HP.')
    expect(parts.filter((part) => part.kind === 'number').map((part) => part.text)).toEqual([
      '2.5%',
    ])
  })

  test('в эффектах навыков нет русского текста', () => {
    for (const skill of skillsData.SKILLS) {
      for (const level of skill.levels) expect(level.effect, skill.id).not.toMatch(/[А-Яа-яЁё]/)
    }
  })
})
