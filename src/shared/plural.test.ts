import { describe, expect, test } from 'vitest'
import { count, plural } from './plural'

const spells = { one: 'заклинание', few: 'заклинания', many: 'заклинаний' }

describe('формы слова для числа', () => {
  test('1, 21, 101 — «одно»; 2–4, 22 — «несколько»; 5–20, 11–14, 0 — «много»', () => {
    expect([1, 21, 101].map((n) => plural(n, spells))).toEqual(Array(3).fill('заклинание'))
    expect([2, 3, 4, 22].map((n) => plural(n, spells))).toEqual(Array(4).fill('заклинания'))
    expect([0, 5, 11, 12, 14, 20, 57].map((n) => plural(n, spells))).toEqual(
      Array(7).fill('заклинаний'),
    )
  })

  test('число со словом', () => {
    expect(count(57, spells)).toBe('57 заклинаний')
    expect(count(31, { one: 'навык', few: 'навыка', many: 'навыков' })).toBe('31 навык')
  })
})
