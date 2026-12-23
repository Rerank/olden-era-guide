// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, test } from 'vitest'
import { t } from '../i18n'
import { NavMenu } from './NavMenu'
import { SECTION_ICONS } from './sectionIcons'

/**
 * Выпадающее меню компактной шапки. Когда оно появляется, решает замер
 * ширины в SiteHeader — в тестовом окружении ширин нет, поэтому меню
 * проверяется само по себе.
 */

afterEach(cleanup)

const toggle = () => screen.getByRole('button', { name: new RegExp(t.screens.skills.nav) })

describe('меню шапки', () => {
  test('кнопка называет открытый раздел; пункты появляются по нажатию', async () => {
    const user = userEvent.setup()
    render(<NavMenu screen="skills" />)

    expect(toggle().getAttribute('aria-expanded')).toBe('false')
    expect(screen.queryByRole('link', { name: t.screens.creatures.nav })).toBeNull()

    await user.click(toggle())

    expect(toggle().getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByRole('link', { name: t.screens.creatures.nav })).toBeTruthy()
    expect(screen.getByRole('link', { name: t.screens.buildings.nav })).toBeTruthy()
    const current = screen.getByRole('link', { name: t.screens.skills.nav })
    expect(current.getAttribute('aria-current')).toBe('page')
  })

  test('Esc закрывает меню и возвращает фокус на кнопку', async () => {
    const user = userEvent.setup()
    render(<NavMenu screen="skills" />)
    await user.click(toggle())

    await user.keyboard('{Escape}')

    expect(toggle().getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(toggle())
  })

  test('щелчок мимо меню закрывает его', async () => {
    const user = userEvent.setup()
    render(<NavMenu screen="skills" />)
    await user.click(toggle())

    fireEvent.pointerDown(document.body)

    expect(toggle().getAttribute('aria-expanded')).toBe('false')
  })

  test('на кнопке — значок открытого раздела', () => {
    render(<NavMenu screen="skills" />)
    expect(toggle().querySelector('img')!.getAttribute('src')).toBe(SECTION_ICONS.skills)
  })

  test('на главной открытого раздела нет — кнопка называется «Разделы», без значка раздела', () => {
    render(<NavMenu screen="home" />)
    const button = screen.getByRole('button', { name: t.nav })
    expect(button.querySelector('img')).toBeNull()
  })
})
