import { en } from './en'
import { ru, type Dictionary } from './ru'

export type Lang = 'ru' | 'en'
export type { Dictionary }

/**
 * Английский выпущен: язык выбирается и по языку браузера, переключатель
 * в шапке работает. До выпуска английский включается только явно —
 * параметром ?lang=en в адресе (для проверки), выбор запоминается.
 */
export const ENGLISH_RELEASED = false

/** Ключ в localStorage: выбранный язык переживает перезагрузку и новые визиты */
export const LANG_STORAGE_KEY = 'olden-era-guide:lang'

const isLang = (value: unknown): value is Lang => value === 'ru' || value === 'en'

/**
 * Язык страницы — чистая функция, чтобы её можно было проверить тестом:
 *   1. параметр ?lang= в адресе — явный выбор (ссылка «на английском»);
 *   2. сохранённый выбор;
 *   3. язык браузера — русский для «ru…», иначе английский (только после выпуска);
 *   4. русский.
 */
export function chooseLang(input: {
  query: string | null
  stored: string | null
  browser: readonly string[]
  released: boolean
}): Lang {
  if (isLang(input.query)) return input.query
  if (isLang(input.stored)) return input.stored
  if (input.released && input.browser.length) {
    return input.browser[0]!.toLowerCase().startsWith('ru') ? 'ru' : 'en'
  }
  return 'ru'
}

/**
 * Язык выбирается один раз, при загрузке страницы: словарь, форматтеры чисел
 * и списки, собранные при загрузке модулей, остаются простыми константами.
 * Смена языка — перезагрузка страницы (switchLang). Вне браузера (сборка,
 * скрипты) — русский; в тестах язык браузера не учитывается.
 */
function detectLang(): Lang {
  if (typeof window === 'undefined') return 'ru'
  let stored: string | null = null
  try {
    stored = window.localStorage.getItem(LANG_STORAGE_KEY)
  } catch {
    // хранилище недоступно (приватный режим) — просто без запомненного выбора
  }
  const query = new URLSearchParams(window.location.search).get('lang')
  const lang = chooseLang({
    query,
    stored,
    browser: import.meta.env.MODE === 'test' ? [] : navigator.languages,
    released: ENGLISH_RELEASED,
  })
  // явный выбор из адреса запоминается: дальше по ссылкам сайта параметра уже не будет
  if (isLang(query)) {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, query)
    } catch {
      // без хранилища выбор живёт до перезагрузки
    }
  }
  return lang
}

/**
 * Активный язык и словарь. `lang` нужен отдельно от словаря: имена в данных
 * лежат сразу на двух языках — `template.name[lang]`, `nameOf(spell)`.
 */
export const lang: Lang = detectLang()
export const t: Dictionary = lang === 'en' ? en : ru

/** Второй язык — для подписи под названием: на русской странице — английское и наоборот */
export const otherLang: Lang = lang === 'ru' ? 'en' : 'ru'

/** Сменить язык: запомнить выбор и перезагрузить страницу без параметра ?lang */
export function switchLang(next: Lang) {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, next)
  } catch {
    // без хранилища язык сменится только через параметр в адресе
  }
  const url = new URL(window.location.href)
  url.searchParams.delete('lang')
  if (url.href === window.location.href) window.location.reload()
  else window.location.replace(url.href)
}

/**
 * Подставляет значения в шаблон строки: «{faction} в {tier} ранге» →
 * «Роща в I ранге». Шаблон, а не склейка кусков: в переводе порядок слов
 * может быть другим. Неизвестный ключ остаётся в тексте как есть — ошибку
 * в шаблоне видно сразу.
 */
export const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match)
