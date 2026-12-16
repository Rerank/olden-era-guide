// @vitest-environment happy-dom
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, test } from 'vitest'
import { t } from '../../i18n'
import { armyName } from './armyFormat'
import { ArmyScreen } from './ArmyScreen'

/**
 * Дымовой тест экрана армий: стартовые армии, «Итог» под ними, добавление
 * и удаление армии. Правила правок проверяют тесты переходов, здесь —
 * что экран собран и кнопки работают.
 */

afterEach(cleanup)

const armyHeading = (index: number) => screen.queryByRole('heading', { name: armyName(index) })

describe('экран армий', () => {
  test('открывается со стартовыми армиями и «Итогом»', () => {
    render(<ArmyScreen />)

    expect(armyHeading(0)).not.toBeNull()
    expect(armyHeading(1)).not.toBeNull()
    expect(screen.queryByRole('heading', { name: t.resultTitle })).not.toBeNull()
  })

  test('армию можно добавить и убрать', async () => {
    const user = userEvent.setup()
    render(<ArmyScreen />)

    await user.click(screen.getByRole('button', { name: t.army.addArmy }))
    expect(armyHeading(2)).not.toBeNull()

    const removeButtons = screen.getAllByRole('button', { name: t.army.removeArmy })
    await user.click(removeButtons[removeButtons.length - 1])
    expect(armyHeading(2)).toBeNull()
  })
})
