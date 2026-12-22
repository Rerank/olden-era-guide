import { describe, expect, test } from 'vitest'
import * as artifacts from '../artifacts'
import * as buildings from '../buildings'
import * as creatureDetails from '../creatureDetails'
import * as eliteClasses from '../eliteClasses'
import * as heroes from '../heroes'
import * as laws from '../laws'
import * as objects from '../objects'
import * as skills from '../skills'
import * as spells from '../spells'
import { EN as artifactsEn } from './artifacts'
import { EN as buildingsEn } from './buildings'
import { EN as creatureDetailsEn } from './creatureDetails'
import { EN as eliteClassesEn } from './eliteClasses'
import { EN as heroesEn } from './heroes'
import { EN as lawsEn } from './laws'
import { EN as objectsEn } from './objects'
import { applyOverlay, textFields } from './overlay'
import { EN as skillsEn } from './skills'
import { EN as spellsEn } from './spells'

/*
 * Полнота английских текстов — на русских данных: в тестах <html lang> не
 * английский, и модули данных приходят как есть. Что на английской странице
 * модули сами подставляют свои тексты, проверяет englishPage.test.ts.
 */
const ENGLISH_MODULES = [
  { name: 'artifacts', data: artifacts, en: artifactsEn },
  { name: 'buildings', data: buildings, en: buildingsEn },
  { name: 'creatureDetails', data: creatureDetails, en: creatureDetailsEn },
  { name: 'eliteClasses', data: eliteClasses, en: eliteClassesEn },
  { name: 'heroes', data: heroes, en: heroesEn },
  { name: 'laws', data: laws, en: lawsEn },
  { name: 'objects', data: objects, en: objectsEn },
  { name: 'skills', data: skills, en: skillsEn },
  { name: 'spells', data: spells, en: spellsEn },
]

/** Копия экспортов модуля: подстановка в тесте не должна менять сами данные */
const copyOf = (data: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(data).map(([key, value]) => [key, structuredClone(value)]))

describe.each(ENGLISH_MODULES)('английские тексты: $name', ({ data, en }) => {
  const fields = textFields(data)

  test('у каждой русской строки данных есть английский текст', () => {
    const missing = fields.filter(([key]) => !(key in en)).map(([key, ru]) => `${key}: ${ru}`)
    expect(missing).toEqual([])
  })

  test('нет лишних ключей — каждый текст находит своё место в данных', () => {
    const keys = new Set(fields.map(([key]) => key))
    expect(Object.keys(en).filter((key) => !keys.has(key))).toEqual([])
    expect(applyOverlay(copyOf(data), en)).toEqual([])
  })

  test('в английских текстах нет кириллицы', () => {
    const russian = Object.entries(en).filter(([, text]) => /[А-Яа-яЁё]/.test(text))
    expect(russian).toEqual([])
  })

  test('после подстановки в данных не остаётся русских строк', () => {
    const copy = copyOf(data)
    applyOverlay(copy, en)
    expect(textFields(copy).filter(([key]) => !key.endsWith('.en'))).toEqual([])
  })
})

describe('английские тексты: связи внутри данных', () => {
  test('категории специализаций героев — из списка фильтра, на обоих языках', async () => {
    const heroes = ENGLISH_MODULES.find((m) => m.name === 'heroes')!
    const copy = copyOf(heroes.data) as unknown as typeof import('../heroes')
    applyOverlay(copy, heroes.en)
    for (const data of [heroes.data as unknown as typeof import('../heroes'), copy]) {
      const missing = data.HEROES.filter(
        (hero) => !data.SPEC_CATEGORIES.includes(hero.spec.category),
      )
      expect(missing.map((hero) => `${hero.id}: ${hero.spec.category}`)).toEqual([])
    }
  })
})
