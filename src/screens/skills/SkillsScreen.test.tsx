// @vitest-environment happy-dom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { SKILL_CATEGORIES, SKILLS } from '../../data/skills'
import { t } from '../../i18n'
import { boostedBy, ORDERED_SKILLS, parentOf } from '../../shared/skills/skills'
import { SkillsScreen } from './SkillsScreen'

/**
 * Дымовой тест раздела «Навыки»: карточка с деревом уровней, фильтр
 * категории, подсветка поднавыка по адресу и переход по ссылке на чужой
 * поднавык. Навыки берутся из данных, тест не завязан на имена.
 */

const BASE = import.meta.env.BASE_URL

beforeEach(() => history.replaceState(null, '', `${BASE}skills/`))
afterEach(cleanup)

const cardName = () => screen.getByRole('heading', { level: 1 }).textContent

describe('раздел «Навыки»', () => {
  test('карточка показывает уровни и поднавыки выбранного навыка', () => {
    render(<SkillsScreen />)
    const skill = ORDERED_SKILLS[0]

    expect(cardName()).toBe(skill.ru)
    for (const sub of skill.subskills) {
      expect(screen.getByRole('heading', { level: 4, name: sub.ru })).toBeTruthy()
    }
  })

  test('фильтр категории оставляет в списке только её навыки', async () => {
    const user = userEvent.setup()
    render(<SkillsScreen />)
    const category = SKILL_CATEGORIES[1]

    const filter = screen.getByRole('group', { name: t.skills.category })
    await user.click(within(filter).getByRole('button', { name: category.name }))

    expect(screen.getByRole('region', { name: category.name })).toBeTruthy()
    expect(screen.queryByRole('region', { name: SKILL_CATEGORIES[0].name })).toBeNull()
  })

  test('поднавык из адреса подсвечен в карточке своего навыка', () => {
    const skill = SKILLS.find((item) => item.subskills.length > 0)!
    const sub = skill.subskills[1]
    history.replaceState(null, '', `${BASE}skills/?id=${skill.id}&sub=${sub.id}`)
    render(<SkillsScreen />)

    expect(cardName()).toBe(skill.ru)
    const row = screen.getByRole('heading', { level: 4, name: sub.ru }).closest('li')!
    expect(row.className).toContain('subskill-row--highlight')
  })

  test('ссылка на чужой поднавык открывает его навык с подсветкой', async () => {
    const user = userEvent.setup()
    // навык, который удваивает чей-то поднавык, — у него есть ссылки на чужие
    const skill = SKILLS.find((item) => boostedBy(item).length > 0)!
    const sub = boostedBy(skill)[0]
    history.replaceState(null, '', `${BASE}skills/?id=${skill.id}`)
    render(<SkillsScreen />)

    const boosts = screen.getByRole('heading', { level: 3, name: new RegExp(t.skills.boosts) })
    const section = boosts.closest('section')!
    await user.click(within(section).getByRole('link', { name: sub.ru }))

    expect(cardName()).toBe(parentOf(sub).ru)
    expect(location.search).toBe(`?id=${parentOf(sub).id}&sub=${sub.id}`)
  })
})
