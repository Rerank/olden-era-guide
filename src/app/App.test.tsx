// @vitest-environment happy-dom
import { act, cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { OBJECTS } from '../data/objects'
import { SPELLS } from '../data/spells'
import { LANG_STORAGE_KEY, t } from '../i18n'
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

// Код экрана в тестах при первой загрузке собирается дольше секунды по умолчанию, а когда
// процессор занят другими тестами — и нескольких. Тесту времени больше, чем ожиданию экрана:
// иначе он обрывался бы раньше, чем ожидание успеет сказать, чего не дождалось
const SHOWN_TIMEOUT = 10_000
vi.setConfig({ testTimeout: 2 * SHOWN_TIMEOUT })
const shown = (name: string) =>
  screen.findByRole('heading', { level: 1, name }, { timeout: SHOWN_TIMEOUT })
const heading = (name: string) => screen.queryByRole('heading', { level: 1, name })
/** заголовок главной: «Справочник по игре» и второй строкой — название игры */
const homeTitle = `${t.home.title} ${t.gameTitle}`
const navLink = (name: string | RegExp) => screen.getByRole('link', { name })

// большинство тестов начинают с калькулятора: у него свой адрес, корень — главная
beforeEach(() => history.replaceState(null, '', `${BASE}calculator/`))
afterEach(cleanup)

describe('оболочка', () => {
  test('корень сайта — главная, название игры на ней не ссылка', async () => {
    history.replaceState(null, '', BASE)
    render(<App />)

    expect(await shown(homeTitle)).toBeTruthy()
    expect(document.title).toBe(t.screens.home.documentTitle)
    expect(screen.queryByRole('link', { name: t.gameTitle })).toBeNull()
  })

  test('название игры в шапке ведёт на главную', async () => {
    history.replaceState(null, '', `${BASE}calculator/`)
    const user = userEvent.setup()
    render(<App />)
    await shown(t.calculator.title)

    await user.click(navLink(t.gameTitle))

    expect(await shown(homeTitle)).toBeTruthy()
    expect(location.pathname).toBe(BASE)
  })

  test('плитка на главной открывает инструмент', async () => {
    history.replaceState(null, '', BASE)
    const user = userEvent.setup()
    render(<App />)
    await shown(homeTitle)

    await user.click(navLink(new RegExp(t.home.tiles.rating.name)))

    expect(await shown(t.rating.title)).toBeTruthy()
    expect(location.pathname).toBe(`${BASE}rating/`)
  })

  test('переключатель языка запоминает выбор и перезагружает страницу', async () => {
    history.replaceState(null, '', BASE)
    // перезагрузку в тесте только фиксируем: язык выбирается при загрузке модулей
    const reload = vi.spyOn(window.location, 'reload').mockImplementation(() => {})
    const user = userEvent.setup()
    render(<App />)
    await shown(homeTitle)

    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(localStorage.getItem(LANG_STORAGE_KEY)).toBe('en')
    expect(reload).toHaveBeenCalled()

    localStorage.removeItem(LANG_STORAGE_KEY)
    reload.mockRestore()
  })

  test('плитка планировщика построек ведёт на его экран', async () => {
    history.replaceState(null, '', BASE)
    const user = userEvent.setup()
    render(<App />)
    await shown(homeTitle)

    await user.click(screen.getByRole('link', { name: new RegExp(t.home.tiles.buildings.name) }))

    expect(await shown(t.buildings.title)).toBeTruthy()
    expect(location.pathname).toBe(`${BASE}buildings/`)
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
      history.replaceState(null, '', `${BASE}calculator/`)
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

  test('поиск в шапке начинает с открытого раздела', async () => {
    const user = userEvent.setup()
    history.replaceState(null, '', `${BASE}objects/`)
    render(<App />)
    await shown(OBJECTS[0].ru)

    await user.click(screen.getByRole('combobox', { name: t.search.label }))
    // буквы встречаются в названиях почти всех разделов
    await user.keyboard('сл')
    await waitFor(
      () =>
        expect(document.querySelector('.site-search__group')?.textContent).toContain(
          t.search.groups.object,
        ),
      { timeout: SHOWN_TIMEOUT },
    )
  })

  test('поиск в шапке находит заклинание и открывает его в разделе', async () => {
    const user = userEvent.setup()
    const spell = SPELLS[0]
    render(<App />)
    await shown(t.calculator.title)

    await user.click(screen.getByRole('combobox', { name: t.search.label }))
    await user.keyboard(spell.ru)
    // записи поиска грузятся лениво — при первом открытии
    const option = await screen.findByRole(
      'option',
      { name: new RegExp(spell.ru) },
      { timeout: SHOWN_TIMEOUT },
    )
    await user.click(option)

    expect(
      await screen.findByRole('heading', { level: 1, name: spell.ru }, { timeout: SHOWN_TIMEOUT }),
    ).toBeTruthy()
    expect(location.pathname + location.search).toBe(`${BASE}spells/?id=${spell.id}`)
    // записи поиска тянут данные и иконки всех разделов: в тестах их первая
    // сборка при полном прогоне идёт дольше пяти секунд по умолчанию
  }, 15_000)

  test('Ctrl K ставит фокус в поиск; на главной поле одно — крупное, под заголовком', async () => {
    history.replaceState(null, '', BASE)
    const user = userEvent.setup()
    render(<App />)
    await shown(homeTitle)

    const fields = screen.getAllByRole('combobox', { name: t.search.label })
    expect(fields).toHaveLength(1)

    await user.keyboard('{Control>}k{/Control}')
    expect(document.activeElement).toBe(fields[0])
  })
})
