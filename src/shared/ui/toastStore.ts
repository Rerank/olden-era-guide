import { useSyncExternalStore } from 'react'

/**
 * Всплывающая подсказка внизу экрана: «Английский язык появится позже».
 * Одна на всё приложение, поэтому её состояние — в модуле, а не в компоненте:
 * показать её может кто угодно — шапка, плитка главной — вызовом showToast,
 * а рисует единственный <Toast /> в оболочке.
 */

/** Сколько подсказка видна, мс. */
const DURATION = 2200

type Message = {
  text: string
  /** новый показ того же текста — новый id: подсказка перерисуется */
  id: number
}

let message: Message | null = null
let lastId = 0
let timer: ReturnType<typeof setTimeout> | undefined
const listeners = new Set<() => void>()

const notify = () => listeners.forEach((listener) => listener())

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** Показать подсказку; прежняя, если ещё видна, сменяется новой. */
export function showToast(text: string) {
  message = { text, id: ++lastId }
  notify()

  clearTimeout(timer)
  timer = setTimeout(() => {
    message = null
    notify()
  }, DURATION)
}

/** Текущая подсказка; null — её нет. */
export const useToastMessage = () => useSyncExternalStore(subscribe, () => message)
