import { useEffect, useEffectEvent, useState } from 'react'
import { navigate, useQueryParam, useScreen } from '../../app/router'
import type { Screen } from '../../app/routes'
import { NARROW, useMedia } from '../media'

/**
 * Пометка в history.state: карточку открыл переход (ссылка, поиск, строка
 * списка на телефоне) — значит, закрыть её можно кнопкой «Назад».
 */
export const CARD_STATE = { wikiCard: true }

/**
 * Как открыть объект. push — переход, который «Назад» отменит: упоминание,
 * поиск, карточка поверх списка. replace — просто выбор: строка списка на ПК,
 * листание стрелками; историю он не засоряет.
 */
export type OpenHow = 'push' | 'replace'

type Options<T> = {
  screen: Screen
  /** все объекты раздела: по ним проверяется id из адреса */
  items: readonly T[]
  /** объекты под фильтрами в порядке списка: по ним листают стрелки */
  visible: readonly T[]
}

/** Поле ввода в фокусе: стрелки и Esc — его, а не раздела. */
const isTyping = (target: EventTarget | null) =>
  target instanceof Element && target.closest('input, textarea, [contenteditable]') !== null

/**
 * Выбранный объект раздела справочника: строка списка и карточка рядом.
 *
 * Выбор живёт в адресе — `spells/?id=fireball`, — поэтому объект открывается
 * прямой ссылкой, а «Назад» возвращает к прежнему. Но и в состоянии экрана
 * тоже: ушли в другой раздел и вернулись пунктом шапки (адрес без id) —
 * выбрано то же, что было.
 *
 * На узком экране карточка открывается поверх списка, и открыта она ровно
 * тогда, когда в адресе есть id: «Назад» её закрывает, как на любом сайте.
 *
 * Клавиатура: ↑ ↓ — соседний объект списка, Esc — закрыть карточку.
 */
export function useWikiSelection<T extends { id: string }>({ screen, items, visible }: Options<T>) {
  const narrow = useMedia(NARROW)
  const param = useQueryParam('id')
  // экран спрятан, а адрес — чужого раздела: его id нас не касается
  const current = useScreen() === screen
  const urlId = current && items.some((item) => item.id === param) ? param : undefined

  const [selectedId, setSelectedId] = useState(urlId ?? visible[0]?.id ?? items[0].id)

  // Адрес сменился — «Назад», ссылка, поиск, — выбор догоняет его прямо при
  // отрисовке, без лишнего прохода через эффект. Адрес без id выбор не трогает
  const [seenUrlId, setSeenUrlId] = useState(urlId)
  if (urlId !== seenUrlId) {
    setSeenUrlId(urlId)
    if (urlId) setSelectedId(urlId)
  }

  const cardOpen = narrow && urlId !== undefined

  function open(id: string, how: OpenHow) {
    setSelectedId(id)
    navigate(screen, {
      query: { id },
      replace: how === 'replace',
      // замена сохраняет пометку: карточку, открытую переходом, и после
      // листания закрывает «Назад»
      state: how === 'push' ? CARD_STATE : history.state,
    })
  }

  /** Щелчок по строке: на ПК — выбор, на узком экране — карточка поверх списка. */
  const select = (id: string) => open(id, narrow ? 'push' : 'replace')

  /** Соседний объект в списке под фильтрами; выбранный вне фильтров — к краю списка. */
  function step(delta: 1 | -1) {
    if (visible.length === 0) return
    const index = visible.findIndex((item) => item.id === selectedId)
    const next =
      index < 0
        ? visible[delta > 0 ? 0 : visible.length - 1]
        : visible[Math.min(Math.max(index + delta, 0), visible.length - 1)]
    if (next.id !== selectedId) open(next.id, 'replace')
  }

  /** «К списку»: открыл переход — шаг назад по истории, прямая ссылка — просто убрать id. */
  function close() {
    if ((history.state as typeof CARD_STATE | null)?.wikiCard) history.back()
    else navigate(screen, { replace: true })
  }

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (isTyping(event.target) || event.ctrlKey || event.metaKey || event.altKey) return

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      step(event.key === 'ArrowDown' ? 1 : -1)
    } else if (event.key === 'Escape' && cardOpen) {
      close()
    }
  })

  // Спрятанный экран эффектов не держит (Activity), поэтому клавиши слушает
  // только открытый раздел
  useEffect(() => {
    addEventListener('keydown', onKeyDown)
    return () => removeEventListener('keydown', onKeyDown)
  }, [])

  // карточка поверх списка: страница под ней не прокручивается
  useEffect(() => {
    if (!cardOpen) return
    document.body.classList.add('is-wiki-card-open')
    return () => document.body.classList.remove('is-wiki-card-open')
  }, [cardOpen])

  return { selectedId, cardOpen, narrow, open, select, step, close }
}
