// @vitest-environment happy-dom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { findTemplate } from '../../data/creatures'
import { HEROES } from '../../data/heroes'
import { lang, t } from '../../i18n'
import { HERO_FACTIONS, ORDERED_HEROES, sameSpec } from '../../shared/heroes/heroes'
import { skillById } from '../../shared/skills/skills'
import { HeroesScreen } from './HeroesScreen'

/**
 * Дымовой тест раздела «Герои»: карточка (специализация, стартовые навыки,
 * армия), фильтр фракции и переход к герою с той же специализацией.
 * Герои берутся из данных, тест не завязан на имена.
 */

const BASE = import.meta.env.BASE_URL

beforeEach(() => history.replaceState(null, '', `${BASE}heroes/`))
afterEach(cleanup)

const cardName = () => screen.getByRole('heading', { level: 1 }).textContent

describe('раздел «Герои»', () => {
  test('карточка: специализация, стартовые навыки ссылками и армия', () => {
    render(<HeroesScreen />)
    const hero = ORDERED_HEROES[0]

    expect(cardName()).toBe(hero.ru)
    // название специализации — и в строке списка, и в карточке
    expect(screen.getAllByText(hero.spec.ru).length).toBeGreaterThan(1)
    for (const start of hero.skills) {
      expect(screen.getByRole('link', { name: skillById(start.id).ru })).toBeTruthy()
    }
    for (const unit of hero.army) {
      expect(screen.getByText(findTemplate(unit.creature)!.name[lang])).toBeTruthy()
    }
  })

  test('фильтр фракции оставляет только её героев, внутри — воины и маги', async () => {
    const user = userEvent.setup()
    render(<HeroesScreen />)
    const faction = HERO_FACTIONS[1]

    const filter = screen.getByRole('group', { name: t.heroes.faction })
    await user.click(within(filter).getByRole('button', { name: faction.name[lang] }))

    expect(screen.getByRole('region', { name: faction.name[lang] })).toBeTruthy()
    expect(screen.queryByRole('region', { name: HERO_FACTIONS[0].name[lang] })).toBeNull()
    expect(
      screen.getByRole('heading', { level: 4, name: t.heroes.types.might.plural }),
    ).toBeTruthy()
  })

  test('герой с той же специализацией открывается ссылкой', async () => {
    const user = userEvent.setup()
    const hero = HEROES.find((item) => sameSpec(item).length > 0)!
    const other = sameSpec(hero)[0]
    history.replaceState(null, '', `${BASE}heroes/?id=${hero.id}`)
    render(<HeroesScreen />)

    await user.click(screen.getByRole('link', { name: new RegExp(other.ru) }))

    expect(cardName()).toBe(other.ru)
    expect(location.search).toBe(`?id=${other.id}`)
  })
})
