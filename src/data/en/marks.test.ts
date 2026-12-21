import { describe, expect, test } from 'vitest'
import { textFields } from './overlay'

/*
 * Пометки подсветки в текстах данных и английских текстах: {good:…} и {bad:…}
 * (shared/wiki/marks.ts). Ставит их scripts/game-texts.mjs (команда marks) по подсветке
 * игры. Здесь — что пометки записаны правильно и что языки подсвечены одинаково.
 */
const DATA = import.meta.glob<Record<string, unknown>>(
  ['../*.ts', '!../*.test.ts', '!../types.ts'],
  {
    eager: true,
  },
)
const ENGLISH = import.meta.glob<Record<string, string>>(
  ['./*.ts', '!./*.test.ts', '!./overlay.ts'],
  { eager: true, import: 'EN' },
)

/** Модули: русские строки данных и английские тексты к ним */
const MODULES = Object.entries(DATA).map(([path, data]) => {
  const name = path.slice(3, -3)
  return { name, ru: textFields(data), en: ENGLISH[`./${name}.ts`] ?? {} }
})

const MARK = /\{(good|bad):([^{}]*)\}/g

/** Что не так с пометками строки — или null */
function problem(text: string) {
  // вне пометок фигурных скобок нет: пометка закрыта и не вложена
  if (/[{}]/.test(text.replace(MARK, ''))) return 'незакрытая или вложенная пометка'
  for (const [, , inner] of text.matchAll(MARK)) {
    if (!inner!.trim()) return 'пустая пометка'
    if (inner !== inner!.trim()) return 'пробел по краю пометки'
    // разметка текстов существ — **…** и [ … ]: пометка их не пересекает
    if (/\*\*|[[\]]/.test(inner!)) return `пометка пересекает разметку: ${inner}`
  }
  return null
}

/** Тона строки: «bad,good» — какие пометки в ней есть */
const tones = (text: string | undefined) =>
  [...new Set([...(text ?? '').matchAll(MARK)].map((match) => match[1]))].sort().join()

describe('пометки подсветки в данных', () => {
  test('записаны правильно — в русских и английских текстах', () => {
    const wrong = MODULES.flatMap(({ name, ru, en }) =>
      [...ru, ...Object.entries(en)].flatMap(([key, text]) => {
        const found = problem(text)
        return found ? [`${name} ${key}: ${found}`] : []
      }),
    )
    expect(wrong).toEqual([])
  })

  test('у русской и английской строки — одни и те же тона', () => {
    // специализация героя: эффект и рост в языках разделены по-разному — сравниваются вместе
    const unit = (key: string) => key.replace(/\.spec\.(effect|growth)$/, '.spec')
    const mismatched = MODULES.flatMap(({ name, ru, en }) => {
      const byUnit = new Map<string, { ru: string; en: string }>()
      for (const [key, text] of ru) {
        if (key.endsWith('.en')) continue
        const entry = byUnit.get(unit(key)) ?? { ru: '', en: '' }
        entry.ru += ` ${text}`
        entry.en += ` ${en[key] ?? ''}`
        byUnit.set(unit(key), entry)
      }
      return [...byUnit]
        .filter(([, texts]) => tones(texts.ru) !== tones(texts.en))
        .map(([key, texts]) => `${name} ${key}: ru «${tones(texts.ru)}», en «${tones(texts.en)}»`)
    })
    expect(mismatched).toEqual([])
  })

  test('пометки есть: подсветка игры перенесена в данные', () => {
    // если команда marks не отработала или разметку потеряли, их будут единицы
    const marked = MODULES.flatMap(({ ru }) => ru.filter(([, text]) => /\{(good|bad):/.test(text)))
    expect(marked.length).toBeGreaterThan(1000)
  })
})
