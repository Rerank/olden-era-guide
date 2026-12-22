import type { Query } from '../../app/router'
import type { Screen } from '../../app/routes'
import { lang } from '../../i18n'

/**
 * Поиск по всему справочнику — чистые функции: что нашлось и в каком
 * порядке. Сами записи собирает entries.ts из данных разделов, рисует
 * результаты SiteSearch.tsx.
 *
 * Ищется в два слоя. Сначала по названиям — русскому и английскому: все
 * слова запроса должны встретиться в названии, порядок и падеж не важны
 * («огн шар» найдёт «Огненный шар»). Ниже — по описаниям: там ищется вся
 * строка запроса целиком и не короче трёх букв («воскреш»), иначе
 * описания отвечали бы на каждую букву.
 *
 * В обоих слоях первым идёт открытый раздел: в «Объектах» по «сл» ищут
 * «След дракона», а не «Служителя».
 */

/** Вид записи: по нему результаты собираются в группы. */
export type SearchType =
  | 'creature'
  | 'prop'
  | 'hero'
  | 'spell'
  | 'skill'
  | 'subskill'
  | 'eliteClass'
  | 'talent'
  | 'law'
  | 'artifact'
  | 'set'
  | 'object'

/** Группы в порядке выдачи; группы открытого раздела встают перед остальными. */
export const SEARCH_TYPES: SearchType[] = [
  'creature',
  'prop',
  'hero',
  'spell',
  'skill',
  'subskill',
  'eliteClass',
  'talent',
  'law',
  'artifact',
  'set',
  'object',
]

export type SearchEntry = {
  type: SearchType
  /** куда ведёт выбор: раздел и объект в нём */
  screen: Screen
  query: Query
  title: string
  icon?: string
  /** квадратный значок со скруглёнными углами, а не круглый медальон */
  square?: boolean
  /** строка под названием: «Заклинание · ранг II · 10 маны» */
  meta: string
  /** названия для поиска, уже нормализованные — normalizeName */
  name: string
  /** описания одной строкой — в них ищется фраза */
  text: string
}

/** Регистр, «ё» и знаки в названиях не важны: «Ледяная Стрела!» ~ «ледяная стрела». */
export const normalizeName = (text: string) =>
  text
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/['’«»"!,.]/g, '')

/**
 * Для описаний — только регистр и «ё»: длина строки не меняется, поэтому
 * место находки в нормализованном тексте — то же место в исходном.
 */
const normalizeText = (text: string) => text.toLowerCase().replace(/ё/g, 'е')

/** Отрывок описания вокруг находки: до неё, она сама и после неё. */
export type Snippet = { before: string; match: string; after: string }

export type SearchResult = {
  /** совпадения по названию — группами по виду записи, пустые группы пропущены */
  byName: Array<{ type: SearchType; total: number; entries: SearchEntry[] }>
  /** совпадения по описанию — у записей, которых нет среди совпадений по названию */
  byText: { total: number; hits: Array<{ entry: SearchEntry; snippet: Snippet }> }
}

/** Сколько записей показывать в группе — остальные просит уточнить запрос. */
export const SEARCH_LIMIT = 6

/** Сколько символов показывать до находки и после неё. */
const BEFORE = 38
const AFTER = 60

function snippetOf(text: string, at: number, length: number): Snippet {
  const start = Math.max(0, at - BEFORE)
  const end = Math.min(text.length, at + length + AFTER)
  return {
    before: (start > 0 ? '…' : '') + text.slice(start, at),
    match: text.slice(at, at + length),
    after: text.slice(at + length, end) + (end < text.length ? '…' : ''),
  }
}

/**
 * Что нашлось по запросу; null — запрос пустой, искать нечего. screen — открытый
 * экран: записи его раздела идут первыми. У инструментов и главной записей нет —
 * там порядок обычный.
 */
export function search(
  entries: readonly SearchEntry[],
  query: string,
  screen?: Screen,
): SearchResult | null {
  const words = normalizeName(query).split(/\s+/).filter(Boolean)
  if (words.length === 0) return null

  const named = entries.filter((entry) => words.every((word) => entry.name.includes(word)))
  // выше — те, чьё название начинается с первого слова: «щит» поставит
  // «Щит» раньше «Огненного щита»; дальше — по алфавиту
  const startsFirst = (entry: SearchEntry) => (entry.name.startsWith(words[0]) ? 0 : 1)
  const sorted = [...named].sort(
    (a, b) => startsFirst(a) - startsFirst(b) || a.title.localeCompare(b.title, lang),
  )

  // сортировка устойчивая: среди своих и среди чужих порядок остаётся прежним
  const openFirst = (a: SearchEntry, b: SearchEntry) =>
    Number(b.screen === screen) - Number(a.screen === screen)

  const byName = SEARCH_TYPES.map((type) => {
    const found = sorted.filter((entry) => entry.type === type)
    return { type, total: found.length, entries: found.slice(0, SEARCH_LIMIT) }
  })
    .filter((group) => group.total > 0)
    // все записи одного вида ведут в один раздел — хватает первой
    .sort((a, b) => openFirst(a.entries[0], b.entries[0]))

  const phrase = normalizeText(query.trim())
  const textHits =
    phrase.length < 3
      ? []
      : entries
          .filter((entry) => !named.includes(entry))
          .map((entry) => ({ entry, at: normalizeText(entry.text).indexOf(phrase) }))
          .filter((hit) => hit.at >= 0)
          .sort((a, b) => openFirst(a.entry, b.entry))

  return {
    byName,
    byText: {
      total: textHits.length,
      hits: textHits.slice(0, SEARCH_LIMIT).map(({ entry, at }) => ({
        entry,
        snippet: snippetOf(entry.text, at, phrase.length),
      })),
    },
  }
}

/** Показанные записи подряд — по ним ходят стрелки ↑ ↓. */
export const shownEntries = (result: SearchResult | null): SearchEntry[] =>
  result === null
    ? []
    : [
        ...result.byName.flatMap((group) => group.entries),
        ...result.byText.hits.map((hit) => hit.entry),
      ]
