// @vitest-environment happy-dom
import { describe, expect, test, vi } from 'vitest'
import { textFields } from './overlay'

/*
 * Английская страница целиком, как в браузере: язык записан в <html lang> до
 * загрузки данных (так делает main.tsx), и модули данных сами дожидаются своих
 * английских текстов (см. overlay.ts). Модули берутся все, что есть в src/data, —
 * новый модуль с русским текстом без английского сюда попадёт сам.
 */
vi.hoisted(() => {
  document.documentElement.lang = 'en'
})

// не eager: модули загружаются в тесте, после vi.hoisted — как приложение после main.tsx
const DATA_MODULES = import.meta.glob<Record<string, unknown>>([
  '../*.ts',
  '!../*.test.ts',
  '!../types.ts',
])

describe('английская страница: модули данных приходят уже на английском', () => {
  test.each(Object.keys(DATA_MODULES))('%s — без русских строк', async (path) => {
    const data = await DATA_MODULES[path]()
    expect(textFields(data)).toEqual([])
  })
})
