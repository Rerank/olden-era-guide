// @vitest-environment happy-dom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { fill, lang, t } from '../../i18n'
import { LAW_FACTIONS } from '../../shared/laws/lawIcons'
import { lawsOf } from './lawPlan'
import { LawsScreen } from './LawsScreen'

/**
 * Дымовой тест раздела «Законы»: дерево фракции, смена фракции,
 * планировщик (уровень закона и сводка печатей) и закон из адреса.
 * Законы берутся из данных, тест не завязан на имена.
 */

const BASE = import.meta.env.BASE_URL

beforeEach(() => history.replaceState(null, '', `${BASE}laws/`))
afterEach(cleanup)

const treeTitle = (faction: string) =>
  fill(t.laws.treeTitle, { faction: t.laws.genitive[faction as keyof typeof t.laws.genitive] })

describe('раздел «Законы»', () => {
  test('дерево первой фракции; кнопка фракции переключает дерево и адрес', async () => {
    const user = userEvent.setup()
    render(<LawsScreen />)
    const [first, second] = LAW_FACTIONS

    expect(screen.getByRole('heading', { level: 2, name: treeTitle(first.id) })).toBeTruthy()
    expect(screen.getByRole('heading', { level: 4, name: lawsOf(first.id)[0].ru })).toBeTruthy()

    const factions = screen.getByRole('group', { name: t.laws.faction })
    await user.click(within(factions).getByRole('button', { name: second.name[lang] }))

    expect(screen.getByRole('heading', { level: 2, name: treeTitle(second.id) })).toBeTruthy()
    expect(location.search).toBe(`?faction=${second.id}`)
  })

  test('планировщик: взятый уровень закона попадает в сводку печатей', async () => {
    const user = userEvent.setup()
    render(<LawsScreen />)
    const law = lawsOf(LAW_FACTIONS[0].id).find((item) => item.rank === 1)!

    await user.click(screen.getByLabelText(t.laws.planner))
    const steps = screen.getByRole('group', { name: fill(t.laws.steps, { name: law.ru }) })
    await user.click(within(steps).getByRole('button', { name: fill(t.laws.step, { level: '1' }) }))

    const spent = document.querySelector('.law-plan__spent')!
    expect(spent.textContent).toBe(String(law.costs[0]))
    expect(document.getElementById(`law-${law.faction}-${law.id}`)!.className).toContain(
      'law--taken',
    )
  })

  test('закон из адреса подсвечен в дереве своей фракции', () => {
    const faction = LAW_FACTIONS[2].id
    const law = lawsOf(faction)[3]
    history.replaceState(null, '', `${BASE}laws/?faction=${faction}&law=${law.id}`)
    render(<LawsScreen />)

    expect(screen.getByRole('heading', { level: 2, name: treeTitle(faction) })).toBeTruthy()
    expect(document.getElementById(`law-${faction}-${law.id}`)!.className).toContain(
      'law--highlight',
    )
  })
})
