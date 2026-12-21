// @vitest-environment happy-dom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { ELITE_CLASSES, TALENTS } from '../../data/eliteClasses'
import { t } from '../../i18n'
import { count } from '../../shared/plural'
import { classesOf, classFactionName, pairOf } from '../../shared/classes/classes'
import { ClassesScreen } from './ClassesScreen'

/**
 * Дымовой тест раздела «Элитные классы»: карточка класса с парой талантов,
 * фильтры «Показать» и «Фракция», карточка таланта по адресу.
 * Записи берутся из данных, тест не завязан на имена.
 */

const BASE = import.meta.env.BASE_URL

beforeEach(() => history.replaceState(null, '', `${BASE}classes/`))
afterEach(cleanup)

const cardName = () => screen.getByRole('heading', { level: 1 }).textContent
const listMeta = () => document.querySelector('.wiki-list__meta')!.textContent
const filter = (name: string) => screen.getByRole('group', { name })

describe('раздел «Элитные классы»', () => {
  test('открыт первый класс: эффект и оба таланта пары', () => {
    render(<ClassesScreen />)
    const first = ELITE_CLASSES[0]

    expect(cardName()).toBe(first.ru)
    const card = screen.getByRole('article')
    for (const talent of pairOf(first)) {
      expect(within(card).getAllByRole('link', { name: talent.ru }).length).toBeGreaterThan(0)
    }
  })

  test('«Показать: Таланты» оставляет в списке только таланты', async () => {
    const user = userEvent.setup()
    render(<ClassesScreen />)

    await user.click(
      within(filter(t.classes.show)).getByRole('button', { name: t.classes.shows.talent }),
    )

    expect(listMeta()).toBe(count(TALENTS.length, t.classes.talentCount))
    expect(screen.getByRole('region', { name: t.classes.talentsGroup })).toBeTruthy()
    expect(screen.queryByRole('region', { name: classFactionName(ELITE_CLASSES[0]) })).toBeNull()
  })

  test('фильтр фракции оставляет её классы и таланты, которые к ним ведут', async () => {
    const user = userEvent.setup()
    render(<ClassesScreen />)
    const faction = ELITE_CLASSES[0].faction
    const own = ELITE_CLASSES.filter((item) => item.faction === faction)
    const talents = TALENTS.filter((talent) => classesOf(talent).some((item) => own.includes(item)))

    await user.click(
      within(filter(t.classes.faction)).getByRole('button', { name: classFactionName(own[0]) }),
    )

    expect(listMeta()).toBe(
      `${count(own.length, t.classes.classCount)} · ${count(talents.length, t.classes.talentCount)}`,
    )
  })

  test('талант по адресу: карточка с классами, для которых он нужен', () => {
    const talent = TALENTS[0]
    history.replaceState(null, '', `${BASE}classes/?id=${talent.id}`)
    render(<ClassesScreen />)

    expect(cardName()).toBe(talent.ru)
    const card = screen.getByRole('article')
    for (const item of classesOf(talent)) {
      expect(within(card).getByRole('link', { name: item.ru })).toBeTruthy()
    }
  })
})
