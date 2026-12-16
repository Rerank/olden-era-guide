import { useSyncExternalStore } from 'react'
import { screenFromPath, screenPath, type Screen } from './routes'

/**
 * Свой роутер: адрес страницы — внешнее хранилище, экран выводится из него.
 *
 * Адрес меняется через History API, поэтому экран можно открыть прямой
 * ссылкой, обновить страницу и вернуться кнопкой «Назад». Для статичных
 * адресов экранов библиотека маршрутизации не нужна: весь роутер — этот
 * модуль, routes.ts и ссылка Link.
 *
 * Хранилище — сам location, поэтому переключить экран может кто угодно:
 * шапка, ссылка внутри экрана, «Назад» в браузере. Подписчики узнают
 * об этом из события popstate (браузер) или из navigate (приложение).
 *
 * Кроме экрана в адресе бывают параметры: у раздела справочника — выбранный
 * объект, `spells/?id=fireball`. Путь остаётся адресом экрана, поэтому
 * GitHub Pages отдаёт ту же копию index.html, а прямая ссылка на объект
 * работает без сервера.
 */

/** Корень сайта — подпапка GitHub Pages, заданная `base` в vite.config.ts. */
const BASE = import.meta.env.BASE_URL

/** Параметры адреса: «id» → «fireball». Пустое значение в адрес не попадает. */
export type Query = Record<string, string | undefined>

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  // «Назад» и «Вперёд» меняют адрес сами — экран догоняет его
  addEventListener('popstate', listener)
  return () => {
    listeners.delete(listener)
    removeEventListener('popstate', listener)
  }
}

const currentPath = () => location.pathname
// строка, а не URLSearchParams: снимок хранилища должен сравниваться по значению
const currentSearch = () => location.search

/** Текущий экран — по адресу страницы. */
export const useScreen = (): Screen =>
  screenFromPath(useSyncExternalStore(subscribe, currentPath), BASE)

/** Параметр адреса: `useQueryParam('id')` на `spells/?id=fireball` — «fireball». */
export const useQueryParam = (name: string): string | undefined =>
  new URLSearchParams(useSyncExternalStore(subscribe, currentSearch)).get(name) ?? undefined

/** Адрес экрана для ссылки, с параметрами, если они есть. */
export function hrefOf(screen: Screen, query?: Query) {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value) params.set(key, value)
  }
  const search = params.toString()
  return screenPath(screen, BASE) + (search ? `?${search}` : '')
}

type NavigateOptions = {
  query?: Query
  /**
   * Заменить текущую запись истории, а не добавить новую: выбор строки
   * в списке и листание стрелками — не переходы, «Назад» их не отменяет
   */
  replace?: boolean
  /** что положить в history.state: разделу — пометку, что карточку открыл переход */
  state?: unknown
}

/** Перейти на экран (и к объекту в нём) без перезагрузки страницы. */
export function navigate(
  screen: Screen,
  { query, replace = false, state = null }: NavigateOptions = {},
) {
  const href = hrefOf(screen, query)
  // повторный переход по тому же адресу не плодит записей в истории
  if (href === location.pathname + location.search) return

  if (replace) history.replaceState(state, '', href)
  else history.pushState(state, '', href)
  listeners.forEach((listener) => listener())
}
