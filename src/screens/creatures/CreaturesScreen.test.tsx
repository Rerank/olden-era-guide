// @vitest-environment happy-dom
import { act, cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { CREATURE_TEMPLATES } from '../../data/creatures'
import { fill, lang, t } from '../../i18n'
import {
  abilitiesOf,
  FAMILY_COUNT,
  familiesOf,
  lineOf,
  ORDERED_CREATURES,
} from '../../shared/creatures/creatures'
import { count } from '../../shared/plural'
import { CreaturesScreen } from './CreaturesScreen'

/**
 * Дымовой тест раздела «Существа»: карточка (способности, линия улучшения),
 * фильтр свойств меню с галочками, «все N существ» из карточки и свойство
 * из адреса. Существа берутся из данных, тест не завязан на имена.
 */

const BASE = import.meta.env.BASE_URL

beforeEach(() => history.replaceState(null, '', `${BASE}creatures/`))
afterEach(cleanup)

const cardName = () => screen.getByRole('heading', { level: 1 }).textContent
const shownCount = (n: number) =>
  fill(t.wiki.filtered, { shown: String(n), total: String(CREATURE_TEMPLATES.length) })

/** Сколько существ с этим семейством свойств. */
const withFamily = (family: string) =>
  CREATURE_TEMPLATES.filter((creature) => familiesOf(creature).includes(family)).length

describe('раздел «Существа»', () => {
  test('карточка: способности и линия улучшения со ссылками', async () => {
    const user = userEvent.setup()
    const creature = ORDERED_CREATURES.find(
      (item) => abilitiesOf(item).length > 0 && lineOf(item).length === 3,
    )!
    history.replaceState(null, '', `${BASE}creatures/?id=${creature.id}`)
    render(<CreaturesScreen />)

    expect(cardName()).toBe(creature.name[lang])
    for (const ability of abilitiesOf(creature)) {
      expect(screen.getAllByRole('heading', { level: 3, name: ability.ru }).length).toBeGreaterThan(
        0,
      )
    }

    const other = lineOf(creature).find((item) => item.id !== creature.id)!
    const table = screen.getByRole('table')
    await user.click(within(table).getByRole('link', { name: other.name[lang] }))
    expect(cardName()).toBe(other.name[lang])
  })

  test('фильтр свойств: галочка в меню оставляет существ с этим свойством', async () => {
    const user = userEvent.setup()
    render(<CreaturesScreen />)
    const family = [...FAMILY_COUNT.keys()][0]

    await user.click(screen.getByRole('button', { name: new RegExp(t.creatures.prop) }))
    const menu = screen.getByRole('dialog', { name: t.creatures.propMenu })
    await user.click(within(menu).getByRole('checkbox', { name: new RegExp(family) }))

    expect(screen.getByText(shownCount(withFamily(family)))).toBeTruthy()

    await user.click(within(menu).getByRole('button', { name: t.creatures.propDone }))
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  test('«все N существ» в карточке ставит фильтр по свойству', async () => {
    const user = userEvent.setup()
    const creature = ORDERED_CREATURES.find((item) =>
      familiesOf(item).some((family) => (FAMILY_COUNT.get(family) ?? 0) > 1),
    )!
    const family = familiesOf(creature).find((item) => (FAMILY_COUNT.get(item) ?? 0) > 1)!
    history.replaceState(null, '', `${BASE}creatures/?id=${creature.id}`)
    render(<CreaturesScreen />)

    const total = FAMILY_COUNT.get(family)!
    await user.click(
      screen.getAllByRole('button', {
        name: fill(t.creatures.who, { count: count(total, t.creatures.count) }),
      })[0],
    )

    expect(screen.getByText(shownCount(total))).toBeTruthy()
  })

  test('свойство из адреса (из поиска) ставит фильтр и уходит из адреса', () => {
    const family = [...FAMILY_COUNT.keys()][1]
    history.replaceState(null, '', `${BASE}creatures/?prop=${encodeURIComponent(family)}`)
    act(() => {
      render(<CreaturesScreen />)
    })

    expect(screen.getByText(shownCount(withFamily(family)))).toBeTruthy()
    expect(location.search).toBe('')
  })
})
