// @vitest-environment happy-dom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { hrefOf } from '../../app/router'
import { HEROES } from '../../data/heroes'
import { SCHOOLS, SPELLS } from '../../data/spells'
import { fill, t } from '../../i18n'
import { ORDERED_SPELLS, parseSpellText } from '../../shared/spells/spells'
import { SpellsScreen } from './SpellsScreen'

/**
 * Дымовой тест раздела «Заклинания»: выбор в списке и по адресу, листание
 * стрелками, фильтр, пересчёт формул от силы магии, переход по упоминанию
 * и герои у искусной версии.
 * Сам разбор текста проверяет shared/spells/spells.test.ts.
 *
 * Тест не завязан на конкретные заклинания: нужные берутся из данных.
 */

const BASE = import.meta.env.BASE_URL

beforeEach(() => history.replaceState(null, '', `${BASE}spells/`))
afterEach(cleanup)

/** Название открытого в карточке заклинания. */
const cardName = () => screen.getByRole('heading', { level: 1 }).textContent
const rowOf = (name: string) =>
  screen.getAllByRole('button').find((button) => button.textContent?.startsWith(name))!

describe('раздел «Заклинания»', () => {
  test('открывается первое заклинание списка, щелчок по строке открывает другое и пишет его в адрес', async () => {
    const user = userEvent.setup()
    render(<SpellsScreen />)
    expect(cardName()).toBe(ORDERED_SPELLS[0].ru)

    const other = ORDERED_SPELLS[3]
    await user.click(rowOf(other.ru))

    expect(cardName()).toBe(other.ru)
    expect(location.search).toBe(`?id=${other.id}`)
  })

  test('прямая ссылка открывает заклинание, стрелки листают соседние', async () => {
    const user = userEvent.setup()
    const [, second, third] = ORDERED_SPELLS
    history.replaceState(null, '', `${BASE}spells/?id=${second.id}`)
    render(<SpellsScreen />)
    expect(cardName()).toBe(second.ru)

    await user.keyboard('{ArrowDown}')
    expect(cardName()).toBe(third.ru)
    await user.keyboard('{ArrowUp}')
    expect(cardName()).toBe(second.ru)
  })

  test('фильтр школы оставляет в списке только её заклинания', async () => {
    const user = userEvent.setup()
    render(<SpellsScreen />)
    const school = SCHOOLS[1]
    const inSchool = SPELLS.filter((spell) => spell.school === school.id).length

    const schools = screen.getByRole('group', { name: t.spells.school })
    await user.click(within(schools).getByRole('button', { name: school.short }))

    expect(
      screen.getByText(
        fill(t.wiki.filtered, { shown: String(inSchool), total: String(SPELLS.length) }),
      ),
    ).toBeTruthy()
    expect(screen.queryByRole('region', { name: SCHOOLS[0].name })).toBeNull()
    expect(screen.getByRole('region', { name: school.name })).toBeTruthy()
  })

  test('сила магии пересчитывает формулы в карточке', async () => {
    const user = userEvent.setup()
    // заклинание, у которого в первом уровне есть формула от силы магии
    const spell = ORDERED_SPELLS.find((candidate) =>
      parseSpellText(candidate.levels[0], 0).some((part) => part.kind === 'computed'),
    )!
    history.replaceState(null, '', `${BASE}spells/?id=${spell.id}`)
    render(<SpellsScreen />)

    const valueAt = (power: number) =>
      parseSpellText(spell.levels[0], power).find((part) => part.kind === 'computed')!
    const shownValues = () =>
      [...document.querySelectorAll('.wiki-card__effect .formula__value')].map(
        (node) => node.textContent,
      )

    const before = valueAt(0)
    expect(before.kind === 'computed' && shownValues()).toContain(before.value)

    await user.click(screen.getByRole('button', { name: `${t.spells.power}: ${t.increase}` }))
    const after = valueAt(1)
    expect(after.kind === 'computed' && shownValues()).toContain(after.value)
  })

  test('упоминание в описании открывает упомянутое заклинание как переход', async () => {
    const user = userEvent.setup()
    // первое упоминание в текстах уровней — у какого-нибудь заклинания оно есть
    const found = ORDERED_SPELLS.flatMap((spell) =>
      spell.levels.flatMap((text) =>
        text === null
          ? []
          : parseSpellText(text, 0).flatMap((part) =>
              part.kind === 'mention' ? [{ spell, mention: part }] : [],
            ),
      ),
    )[0]
    history.replaceState(null, '', `${BASE}spells/?id=${found.spell.id}`)
    render(<SpellsScreen />)
    const historyBefore = history.length

    await user.click(screen.getByRole('link', { name: found.mention.text }))

    expect(cardName()).toBe(found.mention.spell.ru)
    expect(location.search).toBe(`?id=${found.mention.spell.id}`)
    // переход, а не замена: «Назад» вернёт к прежнему заклинанию
    expect(history.length).toBe(historyBefore + 1)
  })

  test('у искусной версии — ссылка на героя, который ею владеет', () => {
    const hero = HEROES.find((candidate) => candidate.spell?.masterful)!
    history.replaceState(null, '', `${BASE}spells/?id=${hero.spell!.id}`)
    render(<SpellsScreen />)

    const link = screen.getByRole('link', { name: new RegExp(hero.ru) })
    expect(link.getAttribute('href')).toBe(hrefOf('heroes', { id: hero.id }))
  })

  test('у каждого героя с искусным заклинанием у заклинания есть искусная версия', () => {
    for (const hero of HEROES) {
      if (!hero.spell?.masterful) continue
      const spell = SPELLS.find((candidate) => candidate.id === hero.spell!.id)
      expect(spell?.masterful, hero.id).toBeTruthy()
    }
  })

  test('у заклинания с требованием к уровню героя — красная плашка', () => {
    const spell = SPELLS.find((candidate) => candidate.heroLevel)!
    history.replaceState(null, '', `${BASE}spells/?id=${spell.id}`)
    render(<SpellsScreen />)

    expect(
      screen.getByText(fill(t.spells.heroLevel, { level: String(spell.heroLevel) })),
    ).toBeTruthy()
  })
})
