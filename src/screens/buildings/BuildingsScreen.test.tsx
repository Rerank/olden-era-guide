// @vitest-environment happy-dom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { BUILDINGS } from '../../data/buildings'
import { fill, t } from '../../i18n'
import { RESOURCES } from '../../shared/resources/resources'
import { BuildingsScreen } from './BuildingsScreen'
import { ancestors, TOWN_FACTIONS } from './planner'

/**
 * Дымовой тест планировщика: цель и расписание, отметка «построено», второй
 * план, сворачивание, номера после удаления, диаграмма ресурсов и сохранение
 * в браузере. Правила по отдельности
 * проверяет planner.test.ts; постройки берутся из данных.
 */

const text = t.buildings
const faction = TOWN_FACTIONS[0]
/** постройка с самой длинной цепочкой требований */
const deepest = [...BUILDINGS[faction]].sort(
  (a, b) => ancestors(faction, b.id).size - ancestors(faction, a.id).size,
)[0]
const planName = (n: number) => fill(text.planName, { n: String(n) })
const townName = (n: number) => fill(text.townName, { n: String(n) })

beforeEach(() => localStorage.clear())
afterEach(cleanup)

/**
 * Кнопка самой постройки — в развёрнутом плане: у свёрнутых рабочая область
 * тоже в разметке (нулевой высоты и inert, ради анимации сворачивания)
 */
const body = (name: string) =>
  within(document.querySelector<HTMLElement>('.build-canvas--open')!)
    .getAllByRole('button', { name: new RegExp(`^${name}`) })
    .find((button) => button.classList.contains('build-cell__body'))!
const panel = () => screen.getByRole('complementary', { name: new RegExp(planName(1)) })
const toggle = (n: number) => screen.getByRole('button', { name: new RegExp(`^${planName(n)}`) })

describe('планировщик построек', () => {
  test('цель добавляет в план и всё нужное для неё; панель показывает дни и ресурсы', async () => {
    const user = userEvent.setup()
    render(<BuildingsScreen />)
    expect(screen.getByText(text.empty)).toBeTruthy()

    await user.click(body(deepest.ru))

    expect(body(deepest.ru).getAttribute('aria-label')).toContain(text.statusTarget)
    const required = document.querySelectorAll('.build-cell--required').length
    expect(required).toBeGreaterThan(0)
    // дней — столько, сколько построек в плане: город один
    expect(
      within(panel()).getAllByText(new RegExp(`^${text.weekday.replace('{n}', '\\d')}$`)).length,
    ).toBeGreaterThan(required)
    expect(within(panel()).getByText(text.total)).toBeTruthy()
  })

  test('отметка «построено» убирает постройку и её требования из плана', async () => {
    const user = userEvent.setup()
    render(<BuildingsScreen />)
    await user.click(body(deepest.ru))

    await user.click(screen.getByRole('button', { name: `${text.markBuilt}: ${deepest.ru}` }))

    expect(document.querySelectorAll('.build-cell--target, .build-cell--required')).toHaveLength(0)
    expect(screen.getByText(text.empty)).toBeTruthy()
  })

  test('второй план — пустой и развёрнут, первый сворачивается, но помнит свои цели', async () => {
    const user = userEvent.setup()
    render(<BuildingsScreen />)
    await user.click(body(deepest.ru))

    await user.click(screen.getByRole('button', { name: text.addPlan }))

    expect(toggle(2).getAttribute('aria-expanded')).toBe('true')
    expect(toggle(1).getAttribute('aria-expanded')).toBe('false')
    expect(screen.getByRole('heading', { level: 2, name: planName(2) })).toBeTruthy()

    await user.click(toggle(1))
    expect(toggle(1).getAttribute('aria-expanded')).toBe('true')
    expect(body(deepest.ru).getAttribute('aria-label')).toContain(text.statusTarget)

    // щелчок по развёрнутому сворачивает и его
    await user.click(toggle(1))
    expect(toggle(1).getAttribute('aria-expanded')).toBe('false')
    expect(toggle(2).getAttribute('aria-expanded')).toBe('false')
  })

  test('номера городов и планов — по месту: после удаления идут подряд', async () => {
    const user = userEvent.setup()
    render(<BuildingsScreen />)
    const click = (name: string) => user.click(screen.getByRole('button', { name }))
    const names = (selector: string) =>
      [...document.querySelectorAll(selector)].map((element) => element.textContent)
    const towns = () => names('.build-canvas--open .build-town__name')
    const plans = () => names('.build-canvas__name')

    await click(text.addTown)
    await click(fill(text.removeTown, { name: townName(2) }))
    await click(text.addTown)
    expect(towns()).toEqual([townName(1), townName(2)])

    // удалён не последний — следующие сдвигаются
    await click(text.addTown)
    await click(fill(text.removeTown, { name: townName(2) }))
    expect(towns()).toEqual([townName(1), townName(2)])

    await click(text.addPlan)
    await click(fill(text.removePlan, { name: planName(2) }))
    await click(text.addPlan)
    expect(plans()).toEqual([planName(1), planName(2)])

    // удалён первый — открытый второй стал первым, и панель справа называет его так же
    await click(fill(text.removePlan, { name: planName(1) }))
    expect(plans()).toEqual([planName(1)])
    expect(screen.getByRole('heading', { level: 2, name: planName(1) })).toBeTruthy()
  })

  test('диаграмма ресурсов — когда планов несколько: полоски всех планов и подпись', async () => {
    const user = userEvent.setup()
    render(<BuildingsScreen />)
    const chart = () => screen.queryByRole('region', { name: text.chart.title })
    const caption = () => document.querySelector('.plan-chart__caption')?.textContent
    const cost = deepest.cost
    // постройка дешевле: у неё нет требований кроме построенного с начала игры
    const cheap = BUILDINGS[faction].find(
      (one) => !one.startBuilt && ancestors(faction, one.id).size <= 1 && one.id !== deepest.id,
    )!

    await user.click(body(deepest.ru))
    expect(chart()).toBeNull()

    // второй план пуст: сравнить ресурсы уже можно, назвать дешёвый — нет
    await user.click(screen.getByRole('button', { name: text.addPlan }))
    const blocks = within(chart()!).getAllByRole('heading', { level: 3 })
    expect(blocks.map((block) => block.textContent)).toEqual(
      RESOURCES.map((id) => t.resources[id]).filter((name) =>
        blocks.some((block) => block.textContent === name),
      ),
    )
    expect(blocks.length).toBeGreaterThanOrEqual(Object.keys(cost).length)
    expect(within(chart()!).getAllByRole('listitem')).toHaveLength(2 * blocks.length)
    expect(caption()).toBeUndefined()

    await user.click(body(cheap.ru))
    expect(caption()).toContain(`${text.chart.dearest} ${planName(1)}`)
    expect(caption()).toContain(`${text.chart.cheapest} ${planName(2)}`)
    // самый большой план — жирным, его полоска во всю длину
    const gold = within(chart()!).getAllByRole('list')[0]
    expect(gold.querySelectorAll('.plan-chart__row--max')).toHaveLength(1)
    expect(gold.querySelector('.plan-chart__row--max')!.textContent).toContain(planName(1))
    expect(
      gold.querySelector<HTMLElement>('.plan-chart__row--max .plan-chart__fill')!.style.width,
    ).toBe('100%')

    await user.click(
      screen.getByRole('button', { name: fill(text.removePlan, { name: planName(2) }) }),
    )
    expect(chart()).toBeNull()
  })

  test('план переживает перезагрузку страницы', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<BuildingsScreen />)
    await user.click(body(deepest.ru))
    unmount()

    render(<BuildingsScreen />)
    expect(body(deepest.ru).getAttribute('aria-label')).toContain(text.statusTarget)
  })
})
