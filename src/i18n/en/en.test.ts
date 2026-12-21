import { describe, expect, test } from 'vitest'
import { en } from '.'
import { ru } from '../ru'

/** Все строки словаря: [путь, значение] */
function strings(value: unknown, path = ''): [string, string][] {
  if (typeof value === 'string') return [[path, value]]
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, inner]) =>
      strings(inner, path ? `${path}.${key}` : key),
    )
  }
  return []
}

describe('английский словарь интерфейса', () => {
  test('в значениях нет русского (кроме названия русского языка в переключателе)', () => {
    const russian = strings(en).filter(
      ([path, text]) => /[А-Яа-яЁё]/.test(text) && path !== 'languages.ru',
    )
    expect(russian).toEqual([])
  })

  test('подстановки {…} те же, что в русском', () => {
    const slots = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort()
    const ruStrings = new Map(strings(ru))
    const differ = strings(en).filter(
      ([path, text]) => JSON.stringify(slots(text)) !== JSON.stringify(slots(ruStrings.get(path)!)),
    )
    expect(differ).toEqual([])
  })
})
