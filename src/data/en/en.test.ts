import { describe, expect, test } from 'vitest'
import { ENGLISH_MODULES } from '.'
import { applyOverlay, textFields } from './overlay'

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
