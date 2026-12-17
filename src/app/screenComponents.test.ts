// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'

/**
 * Фоновая загрузка кода экранов: после неё экран рисуется сразу — его
 * компонент сам экран, а не ленивая обёртка. У модуля своё состояние
 * (что скачано, запущена ли загрузка), поэтому каждый тест берёт его заново.
 */

/** Ленивая обёртка React — у неё свой $$typeof. */
const isLazy = (component: unknown) =>
  (component as { $$typeof?: symbol }).$$typeof === Symbol.for('react.lazy')

const fresh = () => import('./screenComponents')

beforeEach(() => vi.resetModules())
afterEach(() => {
  // режим экономии трафика, если тест его включал
  Reflect.deleteProperty(navigator, 'connection')
})

describe('фоновая загрузка экранов', () => {
  test('скачанный в фоне экран рисуется сразу, нескачанный — через ленивую обёртку', async () => {
    const { preloadInBackground, screenComponent } = await fresh()

    await preloadInBackground('laws', ['spells'])

    expect(isLazy(screenComponent('spells'))).toBe(false)
    expect(isLazy(screenComponent('skills'))).toBe(true)
  }, 30_000)

  test('в режиме экономии трафика фоном ничего не качается', async () => {
    Object.defineProperty(navigator, 'connection', {
      value: { saveData: true },
      configurable: true,
    })
    const { preloadInBackground, screenComponent } = await fresh()

    await preloadInBackground('laws', ['spells'])

    expect(isLazy(screenComponent('spells'))).toBe(true)
  })

  test('за сессию загрузка запускается один раз', async () => {
    const { preloadInBackground, screenComponent } = await fresh()

    await preloadInBackground('laws', ['spells'])
    // второй вызов — с другим списком: он уже ничего не делает
    await preloadInBackground('laws', ['artifacts'])

    expect(isLazy(screenComponent('artifacts'))).toBe(true)
  }, 30_000)
})
