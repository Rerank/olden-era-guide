// @vitest-environment happy-dom
import { act, cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { t } from '../i18n'
import { armyName } from '../screens/army/armyFormat'
import { App } from './App'

/**
 * Дымовой тест оболочки: экран выбирается по адресу, ссылки в шапке
 * переключают экраны без перезагрузки, а состояние экрана переживает
 * переключение. Проверяется то, что видит пользователь: заголовки экранов,
 * адрес и заголовок вкладки.
 *
 * Экраны грузятся лениво, поэтому появившийся экран ждём (findBy…),
 * а скрытый проверяем сразу (queryBy… — скрытого Activity не видно).
 */

/** Корень сайта — подпапка GitHub Pages из vite.config.ts. */
const BASE = import.meta.env.BASE_URL

// код экрана в тестах при первой загрузке собирается дольше секунды по умолчанию
const shown = (name: string) => screen.findByRole('heading', { level: 1, name }, { timeout: 5000 })
const heading = (name: string) => screen.queryByRole('heading', { level: 1, name })
const navLink = (name: string) => screen.getByRole('link', { name })

beforeEach(() => history.replaceState(null, '', BASE))
afterEach(cleanup)

describe('оболочка', () => {
  test('корень сайта — калькулятор', async () => {
    render(<App />)

    expect(await shown(t.calculator.title)).toBeTruthy()
    expect(document.title).toBe(t.screens.calculator.documentTitle)
  })

  test('экран открывается по прямой ссылке', async () => {
    history.replaceState(null, '', `${BASE}rating/`)
    render(<App />)

    expect(await shown(t.rating.title)).toBeTruthy()
    expect(heading(t.calculator.title)).toBeNull()
  })

  test('ссылка в шапке переключает экран без перезагрузки и меняет адрес', async () => {
    const user = userEvent.setup()
    render(<App />)
    await shown(t.calculator.title)

    await user.click(navLink(t.screens.army.nav))

    expect(await shown(t.army.title)).toBeTruthy()
    // скрытый экран не размонтирован, но и не виден
    expect(heading(t.calculator.title)).toBeNull()
    expect(location.pathname).toBe(`${BASE}army/`)
    expect(document.title).toBe(t.screens.army.documentTitle)
  })

  test('Ctrl-клик по ссылке не перехватывается: экран откроет браузер в новой вкладке', async () => {
    const user = userEvent.setup()
    render(<App />)
    await shown(t.calculator.title)

    // слушатель на document срабатывает после обработчика ссылки: видно, отменён ли
    // переход браузера. Сам переход отменяем уже здесь — в тесте вкладку открыть некуда
    let prevented: boolean | undefined
    const spy = (event: MouseEvent) => {
      prevented = event.defaultPrevented
      event.preventDefault()
    }
    document.addEventListener('click', spy)

    await user.keyboard('{Control>}')
    await user.click(navLink(t.screens.army.nav))
    await user.keyboard('{/Control}')
    document.removeEventListener('click', spy)

    expect(prevented).toBe(false)
    expect(heading(t.calculator.title)).not.toBeNull()
    expect(heading(t.army.title)).toBeNull()
  })

  test('«Назад» в браузере возвращает прежний экран', async () => {
    const user = userEvent.setup()
    render(<App />)
    await shown(t.calculator.title)
    await user.click(navLink(t.screens.army.nav))
    await shown(t.army.title)

    // браузер сам меняет адрес и шлёт popstate — экран догоняет адрес
    act(() => {
      history.replaceState(null, '', BASE)
      dispatchEvent(new PopStateEvent('popstate'))
    })

    expect(await shown(t.calculator.title)).toBeTruthy()
    expect(heading(t.army.title)).toBeNull()
  })

  test('состояние экрана переживает переключение', async () => {
    const user = userEvent.setup()
    render(<App />)
    await shown(t.calculator.title)

    await user.click(navLink(t.screens.army.nav))
    await shown(t.army.title)
    await user.click(screen.getByRole('button', { name: t.army.addArmy }))
    await user.click(navLink(t.screens.calculator.nav))
    await shown(t.calculator.title)
    await user.click(navLink(t.screens.army.nav))
    await shown(t.army.title)

    // третья армия, добавленная до ухода с экрана, на месте
    expect(screen.queryByRole('heading', { name: armyName(2) })).not.toBeNull()
  })
})
