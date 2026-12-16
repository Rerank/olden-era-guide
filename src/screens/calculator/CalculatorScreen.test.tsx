// @vitest-environment happy-dom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, test } from 'vitest'
import { findTemplate } from '../../data/creatures'
import { t } from '../../i18n'
import { CalculatorScreen } from './CalculatorScreen'

/**
 * Дымовой тест экрана калькулятора: форма, «Удар», «Итог» и выбор
 * существа работают вместе. Сам расчёт проверяют тесты domain/, здесь —
 * только что экран собран и откликается.
 */

afterEach(cleanup)

const resultHeading = (name: string) => screen.queryByRole('heading', { level: 2, name })

/** Панель стороны: секция с заголовком «Атакующий» или «Защищающийся». */
const sidePanel = (title: string) =>
  screen.getByRole('heading', { name: title }).closest('section') as HTMLElement

describe('экран калькулятора', () => {
  test('«Удар» показывает «Итог», «Закрепить» уносит его в закреплённые', async () => {
    const user = userEvent.setup()
    render(<CalculatorScreen />)
    expect(resultHeading(t.resultTitle)).toBeNull()

    await user.click(screen.getByRole('button', { name: t.calculator.strike }))
    expect(resultHeading(t.resultTitle)).not.toBeNull()

    await user.click(screen.getByRole('button', { name: t.calculator.pin }))
    expect(resultHeading(t.calculator.pinnedTitle)).not.toBeNull()
    expect(resultHeading(t.resultTitle)).toBeNull()
  })

  test('выбор существа подставляет его параметры', async () => {
    const user = userEvent.setup()
    const swordsman = findTemplate('swordsman')!
    render(<CalculatorScreen />)

    const attacker = sidePanel(t.calculator.attacker)
    await user.click(
      within(attacker).getByRole('button', { name: new RegExp(t.calculator.template) }),
    )
    await user.type(screen.getByPlaceholderText(t.templateSearch), swordsman.name.ru)
    await user.click(screen.getByRole('option', { name: new RegExp(`^${swordsman.name.ru}`) }))

    const attack = document.getElementById('attacker-attack') as HTMLInputElement
    expect(attack.value).toBe(String(swordsman.attack))
    expect(
      within(attacker).getByRole('button', { name: new RegExp(t.calculator.template) }).textContent,
    ).toContain(swordsman.name.ru)
  })
})
