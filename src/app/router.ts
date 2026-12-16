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
 */

/** Корень сайта — подпапка GitHub Pages, заданная `base` в vite.config.ts. */
const BASE = import.meta.env.BASE_URL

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

/** Текущий экран — по адресу страницы. */
export const useScreen = (): Screen =>
  screenFromPath(useSyncExternalStore(subscribe, currentPath), BASE)

/** Адрес экрана для ссылки. */
export const hrefOf = (screen: Screen) => screenPath(screen, BASE)

/** Перейти на экран без перезагрузки страницы. */
export function navigate(screen: Screen) {
  const path = hrefOf(screen)
  // повторный переход на открытый экран не плодит записей в истории
  if (path === location.pathname) return
  history.pushState(null, '', path)
  listeners.forEach((listener) => listener())
}
