import { describe, expect, test } from 'vitest'
import { chooseLang } from '.'

describe('выбор языка страницы', () => {
  const base = { query: null, stored: null, browser: [] as string[], released: true }

  test('параметр в адресе важнее сохранённого выбора и языка браузера', () => {
    expect(chooseLang({ ...base, query: 'en', stored: 'ru', browser: ['ru-RU'] })).toBe('en')
    expect(chooseLang({ ...base, query: 'ru', stored: 'en', browser: ['en-US'] })).toBe('ru')
  })

  test('сохранённый выбор важнее языка браузера', () => {
    expect(chooseLang({ ...base, stored: 'en', browser: ['ru-RU'] })).toBe('en')
  })

  test('язык браузера: русский для ru…, иначе английский', () => {
    expect(chooseLang({ ...base, browser: ['ru-RU', 'en'] })).toBe('ru')
    expect(chooseLang({ ...base, browser: ['de-DE', 'ru'] })).toBe('en')
  })

  test('до выпуска английского язык браузера не учитывается', () => {
    expect(chooseLang({ ...base, browser: ['en-US'], released: false })).toBe('ru')
    // но явный выбор работает: так английский проверяют до выпуска
    expect(chooseLang({ ...base, query: 'en', released: false })).toBe('en')
  })

  test('непонятные значения не мешают', () => {
    expect(chooseLang({ ...base, query: 'de', stored: 'xx' })).toBe('ru')
  })
})
