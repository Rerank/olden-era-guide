import { describe, expect, test } from 'vitest'
import { SPELLS } from '../../data/spells'
import { SEARCH_ENTRIES } from './entries'
import { normalizeName, search, SEARCH_LIMIT, shownEntries, type SearchEntry } from './search'

/** Запись для проверки порядка и отрывков — без данных разделов. */
const entry = (title: string, text = ''): SearchEntry => ({
  type: 'spell',
  screen: 'spells',
  query: { id: title },
  title,
  meta: '',
  name: normalizeName(title),
  text,
})

describe('поиск по справочнику', () => {
  test('пустой запрос — искать нечего', () => {
    expect(search(SEARCH_ENTRIES, '   ')).toBeNull()
  })

  test('по названию: все слова в любом порядке, регистр, «ё» и знаки не важны', () => {
    const entries = [entry('Огненный шар'), entry('Ледяная стрела'), entry('Шар молний')]
    const titles = (query: string) =>
      search(entries, query)!.byName.flatMap((group) => group.entries.map((found) => found.title))

    expect(titles('шар огн')).toEqual(['Огненный шар'])
    expect(titles('ЛЁДЯНАЯ')).toEqual(['Ледяная стрела'])
    expect(titles('ледяная!')).toEqual(['Ледяная стрела'])
  })

  test('выше — названия, начинающиеся с первого слова, дальше по алфавиту', () => {
    const entries = [entry('Огненный щит'), entry('Щит веры'), entry('Ангельский щит')]
    const titles = search(entries, 'щит')!.byName[0].entries.map((found) => found.title)

    expect(titles).toEqual(['Щит веры', 'Ангельский щит', 'Огненный щит'])
  })

  test('настоящие заклинания находятся и по-русски, и по-английски', () => {
    const spell = SPELLS[0]
    for (const query of [spell.ru, spell.en]) {
      const found = search(SEARCH_ENTRIES, query)!.byName.flatMap((group) => group.entries)
      expect(found.map((item) => item.query.id)).toContain(spell.id)
    }
  })

  test('по описанию — фраза от трёх букв, с отрывком вокруг находки', () => {
    const text = 'Лечит свой отряд без воскрешения. Не действует на нежить.'
    const entries = [entry('Целебная вода', text), entry('Воскрешение', 'Поднимает павших.')]

    const result = search(entries, 'воскреш')!
    // «Воскрешение» нашлось по названию и второй раз в описаниях не показано
    expect(result.byName[0].entries.map((found) => found.title)).toEqual(['Воскрешение'])
    expect(result.byText.hits).toHaveLength(1)
    expect(result.byText.hits[0].snippet).toEqual({
      before: 'Лечит свой отряд без ',
      match: 'воскреш',
      after: 'ения. Не действует на нежить.',
    })

    expect(search(entries, 'во')!.byText.total).toBe(0)
  })

  test('открытый раздел — первым: и среди названий, и среди описаний, остальные — как были', () => {
    const inObjects = (title: string, text = ''): SearchEntry => ({
      ...entry(title, text),
      type: 'object',
      screen: 'objects',
    })
    const spells = Array.from({ length: SEARCH_LIMIT }, (_, i) => entry(`Чары ${i}`, 'даёт ману'))
    const entries = [
      entry('Слабость'),
      ...spells,
      inObjects('Слеза'),
      inObjects('Колодец', 'даёт ману'),
    ]
    const types = (result: ReturnType<typeof search>) => result!.byName.map((group) => group.type)

    expect(types(search(entries, 'сл'))).toEqual(['spell', 'object'])
    expect(types(search(entries, 'сл', 'objects'))).toEqual(['object', 'spell'])
    // у калькулятора своих записей нет — порядок обычный
    expect(types(search(entries, 'сл', 'calculator'))).toEqual(['spell', 'object'])

    // раньше шесть чужих описаний вытеснили бы своё за предел показа
    const titles = search(entries, 'ману', 'objects')!.byText.hits.map((hit) => hit.entry.title)
    expect(titles).toEqual(['Колодец', ...spells.slice(0, -1).map((spell) => spell.title)])
  })

  test('в своём разделе объект и артефакт находятся по двум-четырём буквам', () => {
    const first = (query: string, screen: SearchEntry['screen']) =>
      search(SEARCH_ENTRIES, query, screen)!.byName[0].entries.map((found) => found.title)

    expect(first('сл', 'objects')).toContain('След дракона')
    expect(first('благ', 'artifacts')).toContain('Благословение Вельзевула')
  })

  test('длинный текст обрезается многоточием с обеих сторон', () => {
    const text = `${'а'.repeat(100)} находка ${'б'.repeat(100)}`
    const { snippet } = search([entry('X', text)], 'находка')!.byText.hits[0]

    expect(snippet.before.startsWith('…')).toBe(true)
    expect(snippet.after.endsWith('…')).toBe(true)
    expect(snippet.match).toBe('находка')
  })

  test('в группе — не больше предела, но общее число известно', () => {
    const entries = Array.from({ length: SEARCH_LIMIT + 3 }, (_, i) => entry(`Щит ${i}`))
    const result = search(entries, 'щит')!

    expect(result.byName[0].total).toBe(SEARCH_LIMIT + 3)
    expect(result.byName[0].entries).toHaveLength(SEARCH_LIMIT)
    expect(shownEntries(result)).toHaveLength(SEARCH_LIMIT)
  })

  test('подсказка на месте: примеры из неё что-то находят', () => {
    for (const example of ['дракон', 'счетовод', 'воскреш']) {
      expect(shownEntries(search(SEARCH_ENTRIES, example)).length, example).toBeGreaterThan(0)
    }
  })
})
