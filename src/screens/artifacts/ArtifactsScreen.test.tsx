// @vitest-environment happy-dom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { ARTIFACT_SETS, ARTIFACTS } from '../../data/artifacts'
import { SPELLS } from '../../data/spells'
import { fill, t } from '../../i18n'
import { artifactById, ORDERED_ARTIFACTS } from '../../shared/artifacts/artifacts'
import { ArtifactsScreen } from './ArtifactsScreen'

/**
 * Дымовой тест раздела «Артефакты»: карточка, фильтр редкости, набор
 * с переходом по составу, свиток с заклинаниями и таблица цен по уровням.
 * Артефакты берутся из данных, тест не завязан на имена.
 */

const BASE = import.meta.env.BASE_URL

beforeEach(() => history.replaceState(null, '', `${BASE}artifacts/`))
afterEach(cleanup)

const cardName = () => screen.getByRole('heading', { level: 1 }).textContent
const open = (id: string) => history.replaceState(null, '', `${BASE}artifacts/?id=${id}`)

describe('раздел «Артефакты»', () => {
  test('открывается первый артефакт; фильтр редкости сужает список', async () => {
    const user = userEvent.setup()
    render(<ArtifactsScreen />)
    expect(cardName()).toBe(ORDERED_ARTIFACTS[0].ru)

    const rarities = screen.getByRole('group', { name: t.artifacts.rarity })
    await user.click(within(rarities).getByRole('button', { name: t.artifacts.rarities[4].plural }))

    const legendary = ARTIFACTS.filter((artifact) => artifact.rarity === 4).length
    expect(
      screen.getByText(
        fill(t.wiki.filtered, { shown: String(legendary), total: String(ARTIFACTS.length) }),
      ),
    ).toBeTruthy()
  })

  test('набор: состав и бонусы; другой предмет набора открывается ссылкой', async () => {
    const user = userEvent.setup()
    const set = ARTIFACT_SETS[0]
    const [first, second] = set.members.map(artifactById)
    open(first.id)
    render(<ArtifactsScreen />)

    const block = screen.getByRole('heading', { name: new RegExp(set.ru) }).closest('section')!
    expect(within(block).getAllByRole('listitem').length).toBeGreaterThanOrEqual(
      set.members.length + set.bonuses.length,
    )

    await user.click(within(block).getByRole('link', { name: second.ru }))
    expect(cardName()).toBe(second.ru)
    expect(location.search).toBe(`?id=${second.id}&set=1`)
  })

  test('свиток показывает свои заклинания ссылками', () => {
    const scroll = ARTIFACTS.find((artifact) => artifact.scrolls)!
    open(scroll.id)
    render(<ArtifactsScreen />)

    const spell = SPELLS.find((item) => item.id === scroll.scrolls![0])!
    expect(screen.getByRole('link', { name: spell.ru })).toBeTruthy()
  })

  test('у многоуровневого — таблица цен улучшения по уровням', () => {
    const leveled = ARTIFACTS.find((artifact) => artifact.levels)!
    open(leveled.id)
    render(<ArtifactsScreen />)

    const table = screen.getByRole('region', { name: t.artifacts.levelsTable })
    expect(within(table).getAllByRole('cell')).toHaveLength(leveled.levels!.length * 3)
  })
})
