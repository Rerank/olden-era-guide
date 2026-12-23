import { describe, expect, test } from 'vitest'
import { BUILDINGS } from '../../data/buildings'
import {
  addPlan,
  addTown,
  ancestors,
  buildingOf,
  dayOf,
  goldValue,
  INITIAL_STATE,
  openIndex,
  priceExtremes,
  removePlan,
  removeTown,
  restore,
  schedule,
  setFaction,
  summarize,
  toggleBuilt,
  togglePlan,
  toggleTarget,
  TOWN_FACTIONS,
  type Cost,
  type PlannerState,
} from './planner'

/**
 * Правила планировщика на настоящих данных. Тест не завязан на конкретные
 * постройки: самая «глубокая» берётся из данных — у неё больше всего требований.
 */

const faction = TOWN_FACTIONS[0]
const deepest = [...BUILDINGS[faction]].sort(
  (a, b) => ancestors(faction, b.id).size - ancestors(faction, a.id).size,
)[0]
const townOf = (state: PlannerState) =>
  state.plans[state.activePlan].towns[state.plans[state.activePlan].active]

describe('расписание', () => {
  test('цель — последней, каждое требование раньше зависимого, построенного нет', () => {
    const state = toggleTarget(INITIAL_STATE, deepest.id)
    const town = townOf(state)
    const order = schedule(town)

    expect(order.at(-1)).toBe(deepest.id)
    for (const [day, id] of order.entries()) {
      for (const r of buildingOf(faction, id).requires) {
        if (!town.built.includes(r)) expect(order.indexOf(r), `${r} → ${id}`).toBeLessThan(day)
      }
    }
    for (const id of town.built) expect(order).not.toContain(id)
  })

  test('общее требование двух целей строится один раз', () => {
    let state = toggleTarget(INITIAL_STATE, deepest.id)
    const other = BUILDINGS[faction].find(
      (b) =>
        b.id !== deepest.id &&
        [...ancestors(faction, b.id)].some((a) => ancestors(faction, deepest.id).has(a)),
    )!
    state = toggleTarget(state, other.id)
    const order = schedule(townOf(state))
    expect(new Set(order).size).toBe(order.length)
  })

  test('дни недели: после седьмого — снова первый, уже следующей недели', () => {
    expect(dayOf(0, 6)).toEqual({ weekday: 6, week: 0 })
    expect(dayOf(1, 6)).toEqual({ weekday: 7, week: 0 })
    expect(dayOf(2, 6)).toEqual({ weekday: 1, week: 1 })
  })

  test('сводка: дней — как в самом длинном городе, «успеваете» — по сегодняшнему дню', () => {
    const state = toggleTarget(
      addTown(toggleTarget(INITIAL_STATE, deepest.id)),
      BUILDINGS[faction][1].id,
    )
    const plan = state.plans[0]
    const s = summarize(plan, 1)
    expect(s.days).toBe(Math.max(...plan.towns.map((town) => schedule(town).length)))
    expect(s.builds).toBe(plan.towns.reduce((n, town) => n + schedule(town).length, 0))
    expect(summarize(plan, 1).fits).toBe(s.days <= 7)
    expect(summarize(plan, 7).fits).toBe(s.days <= 1)
  })
})

describe('отметка «построено»', () => {
  test('тянет за собой все требования и убирает цель', () => {
    const state = toggleBuilt(toggleTarget(INITIAL_STATE, deepest.id), deepest.id)
    const town = townOf(state)
    for (const a of ancestors(faction, deepest.id)) expect(town.built).toContain(a)
    expect(town.targets).not.toContain(deepest.id)
    expect(schedule(town)).toEqual([])
  })

  test('снятие снимает и всё, что от постройки зависит', () => {
    const first = [...ancestors(faction, deepest.id)].find(
      (id) => !BUILDINGS[faction].find((b) => b.id === id)!.startBuilt,
    )!
    const state = toggleBuilt(toggleBuilt(INITIAL_STATE, deepest.id), first)
    expect(townOf(state).built).not.toContain(deepest.id)
    expect(townOf(state).built).not.toContain(first)
  })

  test('главное здание I и жилище 1-го ранга построены с самого начала', () => {
    expect(townOf(INITIAL_STATE).built).toEqual(
      BUILDINGS[faction].filter((b) => b.startBuilt).map((b) => b.id),
    )
  })
})

describe('города и планы', () => {
  test('смена фракции начинает город заново', () => {
    const state = setFaction(toggleTarget(INITIAL_STATE, deepest.id), TOWN_FACTIONS[1])
    expect(townOf(state).faction).toBe(TOWN_FACTIONS[1])
    expect(townOf(state).targets).toEqual([])
  })

  test('планы независимы: цели нового плана не трогают прежний', () => {
    let state = toggleTarget(INITIAL_STATE, deepest.id)
    state = addPlan(state)
    expect(state.activePlan).toBe(1)
    expect(townOf(state).targets).toEqual([])
    expect(state.plans[0].towns[0].targets).toEqual([deepest.id])
  })

  test('щелчок по открытому плану сворачивает все, по свёрнутому — открывает его', () => {
    let state = addPlan(INITIAL_STATE)
    state = togglePlan(state, 1)
    expect(openIndex(state)).toBe(-1)
    state = togglePlan(state, 0)
    expect(openIndex(state)).toBe(0)
  })

  test('удаление города и плана сдвигает открытый, последний не удаляется', () => {
    let state = addTown(addTown(INITIAL_STATE))
    state = removeTown(state, 2)
    expect(state.plans[0].active).toBe(1)
    expect(removeTown(removeTown(state, 0), 0).plans[0].towns).toHaveLength(1)

    state = removePlan(addPlan(INITIAL_STATE), 1)
    expect(state.plans).toHaveLength(1)
    expect(state.activePlan).toBe(0)
    expect(removePlan(state, 0)).toBe(state)
  })
})

describe('сравнение планов по стоимости', () => {
  /** пять планов разных фракций: ни один не первый сразу по каждому ресурсу */
  const totals: Cost[] = [
    { gold: 25250, wood: 55, ore: 40, gemstones: 31, crystals: 11, mercury: 11 },
    { gold: 33750, wood: 40, ore: 50, gemstones: 2, crystals: 26, mercury: 2 },
    { gold: 37000, wood: 50, ore: 50, mercury: 5 },
    { gold: 33000, wood: 70, ore: 30, dust: 20 },
    { gold: 28000, wood: 40, ore: 30, gemstones: 6, crystals: 6, mercury: 6, dust: 20 },
  ]

  test('ресурсы переводятся в золото, пыль и Грааль не считаются', () => {
    expect(totals.map(goldValue)).toEqual([75500, 71250, 64500, 58000, 54500])
    expect(goldValue({ gold: 100, dust: 50, graal: 1 })).toBe(100)
  })

  test('самый дорогой и самый дешёвый — по стоимости, пустые планы не участвуют', () => {
    expect(priceExtremes(totals)).toEqual({
      dearest: { index: 0, value: 75500 },
      cheapest: { index: 4, value: 54500 },
    })
    expect(priceExtremes([{}, ...totals]).cheapest).toEqual({ index: 5, value: 54500 })
  })

  test('поровну или план с целями один — ответа нет', () => {
    const none = { dearest: null, cheapest: null }
    expect(priceExtremes([totals[0], totals[0]])).toEqual(none)
    expect(priceExtremes([totals[0], {}])).toEqual(none)
    expect(priceExtremes([{}, {}])).toEqual(none)
    // дешевле всех один, а дороже всех — двое
    expect(priceExtremes([totals[0], totals[0], totals[1]])).toEqual({
      dearest: null,
      cheapest: { index: 2, value: 71250 },
    })
  })
})

describe('сохранение', () => {
  test('сохранённое читается обратно, неизвестные постройки выбрасываются', () => {
    const state = toggleTarget(INITIAL_STATE, deepest.id)
    const json = JSON.parse(JSON.stringify(state))
    json.plans[0].towns[0].targets.push('Build_Unknown_L9')
    expect(restore(JSON.stringify(json))).toEqual(state)
  })

  test('мусор и чужой формат — null, экран начнёт с чистого плана', () => {
    expect(restore(null)).toBeNull()
    expect(restore('{')).toBeNull()
    expect(restore('{"towns":[]}')).toBeNull()
    expect(restore(JSON.stringify({ plans: [{ towns: [{ faction: 'atlantis' }] }] }))).toBeNull()
  })
})
