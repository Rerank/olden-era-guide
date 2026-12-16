// @vitest-environment happy-dom
import { act, cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { App } from './App'
import { armyName } from './components/army/armyFormat'
import { t } from './i18n'

/**
 * Дымовой тест оболочки: экран выбирается по адресу, ссылки в шапке
 * переключают экраны без перезагрузки, а состояние экрана переживает
 * переключение. Проверяется то, что видит пользователь: заголовки экранов,
 * адрес и заголовок вкладки.
 */

/** Корень сайта — подпапка GitHub Pages из vite.config.ts. */
const BASE = import.meta.env.BASE_URL

const heading = (name: string) => screen.queryByRole('heading', { level: 1, name })
const navLink = (name: string) => screen.getByRole('link', { name })

beforeEach(() => history.replaceState(null, '', BASE))
afterEach(cleanup)

describe('оболочка', () => {
  test('корень сайта — калькулятор', () => {
    render(<App />)

    expect(heading(t.calculatorTitle)).not.toBeNull()
    expect(document.title).toBe(t.screens.calculator.documentTitle)
  })

  test('экран открывается по прямой ссылке', () => {
    history.replaceState(null, '', `${BASE}rating/`)
    render(<App />)

    expect(heading(t.ratingTitle)).not.toBeNull()
    expect(heading(t.calculatorTitle)).toBeNull()
  })

  test('ссылка в шапке переключает экран без перезагрузки и меняет адрес', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(navLink(t.screens.army.nav))

    expect(heading(t.armyTitle)).not.toBeNull()
    // скрытый экран не размонтирован, но и не виден
    expect(heading(t.calculatorTitle)).toBeNull()
    expect(location.pathname).toBe(`${BASE}army/`)
    expect(document.title).toBe(t.screens.army.documentTitle)
  })

  test('«Назад» в браузере возвращает прежний экран', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(navLink(t.screens.army.nav))

    // браузер сам меняет адрес и шлёт popstate — экран догоняет адрес
    act(() => {
      history.replaceState(null, '', BASE)
      dispatchEvent(new PopStateEvent('popstate'))
    })

    expect(heading(t.calculatorTitle)).not.toBeNull()
    expect(heading(t.armyTitle)).toBeNull()
  })

  test('состояние экрана переживает переключение', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(navLink(t.screens.army.nav))
    await user.click(screen.getByRole('button', { name: t.addArmy }))
    await user.click(navLink(t.screens.calculator.nav))
    await user.click(navLink(t.screens.army.nav))

    // третья армия, добавленная до ухода с экрана, на месте
    expect(screen.queryByRole('heading', { name: armyName(2) })).not.toBeNull()
  })
})
