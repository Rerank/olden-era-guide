// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'

/**
 * Фоновая загрузка кода экранов: после неё компонент экрана уже на месте,
 * и он рисуется сразу. У модуля своё состояние
 * (что скачано, запущена ли загрузка), поэтому каждый тест берёт его заново.
 */

const fresh = () => import('./screenComponents')

beforeEach(() => vi.resetModules())
afterEach(() => {
  // режим экономии трафика, если тест его включал
  Reflect.deleteProperty(navigator, 'connection')
})

describe('фоновая загрузка экранов', () => {
  test('скачанный в фоне экран готов к отрисовке, нескачанный — нет', async () => {
    const { preloadInBackground, loadedScreen } = await fresh()

    await preloadInBackground('laws', ['spells'])

    expect(loadedScreen('spells')).toBeTruthy()
    expect(loadedScreen('skills')).toBeUndefined()
  }, 30_000)

  test('в режиме экономии трафика фоном ничего не качается', async () => {
    Object.defineProperty(navigator, 'connection', {
      value: { saveData: true },
      configurable: true,
    })
    const { preloadInBackground, loadedScreen } = await fresh()

    await preloadInBackground('laws', ['spells'])

    expect(loadedScreen('spells')).toBeUndefined()
  })

  test('за сессию загрузка запускается один раз', async () => {
    const { preloadInBackground, loadedScreen } = await fresh()

    await preloadInBackground('laws', ['spells'])
    // второй вызов — с другим списком: он уже ничего не делает
    await preloadInBackground('laws', ['artifacts'])

    expect(loadedScreen('artifacts')).toBeUndefined()
  }, 30_000)
})
