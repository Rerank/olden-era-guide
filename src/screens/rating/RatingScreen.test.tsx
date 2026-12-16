// @vitest-environment happy-dom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, test } from 'vitest'
import { t } from '../../i18n'
import { RATED_CREATURES } from './useRating'
import { ROMAN } from '../../shared/roman'
import { RatingScreen } from './RatingScreen'

/**
 * Дымовой тест экрана рейтинга: таблица собрана по всем рангам, фильтр
 * ранга прячет строки других рангов. Места и доли проверяют тесты
 * domain/ и переходов, здесь — что экран собран и фильтр откликается.
 */

afterEach(cleanup)

/** Существо по рангу — любое: тест не завязан на конкретные имена. */
const ofTier = (tier: number) => RATED_CREATURES.find((creature) => creature.tier === tier)!

const shown = (name: string) => screen.queryAllByText(name, { exact: true }).length > 0

describe('экран рейтинга', () => {
  test('фильтр ранга оставляет в таблице только выбранный ранг', async () => {
    const user = userEvent.setup()
    const first = ofTier(1).name.ru
    const last = ofTier(7).name.ru
    render(<RatingScreen />)

    expect(shown(first)).toBe(true)
    expect(shown(last)).toBe(true)

    const tiers = screen.getByRole('group', { name: t.rating.tier })
    await user.click(within(tiers).getByRole('button', { name: ROMAN[0] }))

    expect(shown(first)).toBe(true)
    expect(shown(last)).toBe(false)
  })
})
