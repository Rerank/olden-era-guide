import { BUILDINGS } from '../../data/buildings'
import type { Building, ResourceId } from '../../data/types'

/**
 * Планировщик построек: модель и правила — чистые функции, без React.
 *
 * Модель: несколько планов — независимых полотен для сравнения стратегий
 * (хоть разных фракций). В плане несколько городов; у города — фракция,
 * построенное и цели в порядке добавления. Расписание города — цели и всё,
 * что для них нужно и ещё не построено: требования раньше зависимых, цели —
 * в порядке добавления. В каждом городе одна постройка в день, города
 * строят параллельно. Открыт один план или ни одного — все свёрнуты.
 *
 * Правки — функции «состояние → новое состояние»: экран зовёт их через
 * usePlanner, а тесты проверяют без отрисовки.
 */

export const WEEK = 7

/** Фракции с городами — в порядке калькулятора, как они записаны в данных. */
export const TOWN_FACTIONS = Object.keys(BUILDINGS)

export type Town = {
  /**
   * Постоянный номер — ключ в списке: после удаления не переиспользуется. В имени его
   * нет: «Город 2» — второй по счёту, поэтому после удаления номера идут подряд
   */
  n: number
  faction: string
  built: string[]
  /** цели в порядке добавления */
  targets: string[]
}

export type Plan = {
  /** постоянный номер, как у города; имя — тоже по месту */
  n: number
  towns: Town[]
  /** открытый город */
  active: number
  nextTown: number
}

export type PlannerState = {
  plans: Plan[]
  /** план, который показывает панель справа; развёрнут, если не collapsed */
  activePlan: number
  /** свёрнуты все полотна */
  collapsed: boolean
  /** сегодняшний день недели, 1–7 — общий для всех планов: день в игре один */
  today: number
  nextPlan: number
}

/** Состояние клетки: построено, цель, нужно для цели, не построено. */
export type BuildingStatus = 'built' | 'target' | 'required' | 'none'

// ─────────────  Связи построек  ─────────────

const BY_ID: Record<string, Map<string, Building>> = {}
const DEPENDENTS: Record<string, Map<string, string[]>> = {}
for (const [faction, list] of Object.entries(BUILDINGS)) {
  BY_ID[faction] = new Map(list.map((b) => [b.id, b]))
  DEPENDENTS[faction] = new Map(list.map((b) => [b.id, []]))
  for (const b of list) for (const r of b.requires) DEPENDENTS[faction].get(r)!.push(b.id)
}

export const buildingOf = (faction: string, id: string) => BY_ID[faction].get(id)!

/** Всё, что нужно для постройки (транзитивно), без неё самой. */
export function ancestors(faction: string, id: string, acc = new Set<string>()) {
  for (const r of buildingOf(faction, id).requires) {
    if (!acc.has(r)) {
      acc.add(r)
      ancestors(faction, r, acc)
    }
  }
  return acc
}

/** Всё, что от постройки зависит (транзитивно). */
export function descendants(faction: string, id: string, acc = new Set<string>()) {
  for (const d of DEPENDENTS[faction].get(id)!) {
    if (!acc.has(d)) {
      acc.add(d)
      descendants(faction, d, acc)
    }
  }
  return acc
}

// ─────────────  Новые города и планы  ─────────────

/** Главное здание I и жилище 1-го ранга есть с начала игры на всех шаблонах. */
const startBuilt = (faction: string) =>
  BUILDINGS[faction].filter((b) => b.startBuilt).map((b) => b.id)

export const newTown = (faction: string, n: number): Town => ({
  n,
  faction,
  built: startBuilt(faction),
  targets: [],
})

const newPlan = (faction: string, n: number): Plan => ({
  n,
  towns: [newTown(faction, 1)],
  active: 0,
  nextTown: 2,
})

export const INITIAL_STATE: PlannerState = {
  plans: [newPlan(TOWN_FACTIONS[0], 1)],
  activePlan: 0,
  collapsed: false,
  today: 1,
  nextPlan: 2,
}

// ─────────────  Расписание и сводка  ─────────────

/**
 * Порядок постройки в городе: обход целей в порядке добавления, перед
 * каждой — её непостроенные требования. Индекс в массиве — день плана.
 */
export function schedule(town: Town) {
  const built = new Set(town.built)
  const seen = new Set<string>()
  const order: string[] = []
  const visit = (id: string) => {
    if (built.has(id) || seen.has(id)) return
    seen.add(id)
    for (const r of buildingOf(town.faction, id).requires) visit(r)
    order.push(id)
  }
  town.targets.forEach(visit)
  return order
}

export function statusOf(town: Town, id: string, planned: Set<string>): BuildingStatus {
  if (town.built.includes(id)) return 'built'
  if (town.targets.includes(id)) return 'target'
  if (planned.has(id)) return 'required'
  return 'none'
}

/** День плана i (с нуля) → день недели 1–7 и номер недели от сегодняшней (0 — эта). */
export function dayOf(i: number, today: number) {
  const offset = today - 1 + i
  return { weekday: (offset % WEEK) + 1, week: Math.floor(offset / WEEK) }
}

export type Cost = Partial<Record<ResourceId, number>>

export function addCost(sum: Cost, cost: Cost) {
  for (const [resource, n] of Object.entries(cost) as Array<[ResourceId, number]>) {
    sum[resource] = (sum[resource] ?? 0) + n
  }
  return sum
}

/** Сводка плана по всем городам: расписания, дни, число построек, ресурсы, успеваем ли. */
export function summarize(plan: Plan, today: number) {
  const orders = plan.towns.map(schedule)
  const total: Cost = {}
  plan.towns.forEach((town, ti) =>
    orders[ti].forEach((id) => addCost(total, buildingOf(town.faction, id).cost)),
  )
  const days = Math.max(0, ...orders.map((order) => order.length))
  return {
    orders,
    total,
    days,
    builds: orders.reduce((n, order) => n + order.length, 0),
    /** дней до конца недели, считая сегодняшний */
    daysLeft: WEEK - today + 1,
    fits: days <= WEEK - today + 1,
  }
}

export type PlanSummary = ReturnType<typeof summarize>

// ─────────────  Сравнение планов  ─────────────

/**
 * Сколько золота стоит единица ресурса на рынке без наценки (DB/resources_exchange.json
 * игры). Наценка зависит от числа рынков, планировщик его не знает. Алхимической пыли
 * и Грааля здесь нет: на рынке их не меняют.
 */
export const MARKET_PRICE = {
  gold: 1,
  wood: 250,
  ore: 250,
  gemstones: 500,
  crystals: 500,
  mercury: 500,
} satisfies Cost

/** Стоимость в золоте — чтобы сравнить планы, которым нужны разные ресурсы. */
export const goldValue = (cost: Cost) =>
  Object.entries(MARKET_PRICE).reduce(
    (sum, [resource, price]) => sum + (cost[resource as ResourceId] ?? 0) * price,
    0,
  )

/**
 * Места самого дорогого и самого дешёвого плана. Планы без целей не участвуют:
 * иначе дешевле всех был бы пустой. null — сравнивать не с чем (план с целями
 * один) или таких планов несколько поровну.
 */
export function priceExtremes(totals: Cost[]) {
  const priced = totals.flatMap((total, index) =>
    Object.keys(total).length > 0 ? [{ index, value: goldValue(total) }] : [],
  )
  const only = (value: number) => {
    const found = priced.filter((plan) => plan.value === value)
    return priced.length > 1 && found.length === 1 ? found[0] : null
  }
  const values = priced.map((plan) => plan.value)
  return { dearest: only(Math.max(...values)), cheapest: only(Math.min(...values)) }
}

// ─────────────  Правки  ─────────────

/** Какое полотно развёрнуто: номер плана или -1, если свёрнуты все. */
export const openIndex = (state: PlannerState) => (state.collapsed ? -1 : state.activePlan)

const updatePlan = (state: PlannerState, change: (plan: Plan) => Plan): PlannerState => ({
  ...state,
  plans: state.plans.map((plan, i) => (i === state.activePlan ? change(plan) : plan)),
})

const updateTown = (state: PlannerState, change: (town: Town) => Town) =>
  updatePlan(state, (plan) => ({
    ...plan,
    towns: plan.towns.map((town, i) => (i === plan.active ? change(town) : town)),
  }))

/** Отметка «построено» тянет за собой требования; снятие — снимает зависимые. */
export const toggleBuilt = (state: PlannerState, id: string) =>
  updateTown(state, (town) => {
    const built = new Set(town.built)
    if (built.has(id)) {
      built.delete(id)
      for (const d of descendants(town.faction, id)) built.delete(d)
    } else {
      built.add(id)
      for (const a of ancestors(town.faction, id)) built.add(a)
    }
    return { ...town, built: [...built], targets: town.targets.filter((t) => !built.has(t)) }
  })

/** Цель в план или из плана. Построенное целью не бывает. */
export const toggleTarget = (state: PlannerState, id: string) =>
  updateTown(state, (town) => {
    if (town.built.includes(id)) return town
    const targets = town.targets.includes(id)
      ? town.targets.filter((t) => t !== id)
      : [...town.targets, id]
    return { ...town, targets }
  })

/** Другая фракция — другое дерево: построенное и цели города начинаются заново. */
export const setFaction = (state: PlannerState, faction: string) =>
  updateTown(state, (town) => (town.faction === faction ? town : newTown(faction, town.n)))

export const selectTown = (state: PlannerState, index: number) =>
  updatePlan(state, (plan) => ({ ...plan, active: index }))

/** Новый город — той же фракции, что открыт сейчас. */
export const addTown = (state: PlannerState) =>
  updatePlan(state, (plan) => ({
    ...plan,
    towns: [...plan.towns, newTown(plan.towns[plan.active].faction, plan.nextTown)],
    active: plan.towns.length,
    nextTown: plan.nextTown + 1,
  }))

export const removeTown = (state: PlannerState, index: number) =>
  updatePlan(state, (plan) => {
    if (plan.towns.length === 1) return plan
    const towns = plan.towns.filter((_, i) => i !== index)
    const active =
      plan.active > index || plan.active === towns.length ? plan.active - 1 : plan.active
    return { ...plan, towns, active }
  })

/** «Очистить»: цели открытого плана во всех его городах; построенное остаётся. */
export const clearPlan = (state: PlannerState) =>
  updatePlan(state, (plan) => ({
    ...plan,
    towns: plan.towns.map((town) => ({ ...town, targets: [] })),
  }))

/**
 * Щелчок по шапке полотна: свёрнутое разворачивается (прежнее сворачивается —
 * открыто всегда не больше одного), развёрнутое сворачивается.
 */
export const togglePlan = (state: PlannerState, index: number): PlannerState =>
  index === openIndex(state)
    ? { ...state, collapsed: true }
    : { ...state, activePlan: index, collapsed: false }

/** Новый план — с одним городом той же фракции, что открыта сейчас; сразу развёрнут. */
export function addPlan(state: PlannerState): PlannerState {
  const plan = state.plans[state.activePlan]
  return {
    ...state,
    plans: [...state.plans, newPlan(plan.towns[plan.active].faction, state.nextPlan)],
    activePlan: state.plans.length,
    collapsed: false,
    nextPlan: state.nextPlan + 1,
  }
}

export function removePlan(state: PlannerState, index: number): PlannerState {
  if (state.plans.length === 1) return state
  const plans = state.plans.filter((_, i) => i !== index)
  const activePlan =
    state.activePlan > index || state.activePlan === plans.length
      ? state.activePlan - 1
      : state.activePlan
  return { ...state, plans, activePlan }
}

/** Постройка в расписании: открыть её город — и полотно, если все были свёрнуты. */
export const showTown = (state: PlannerState, index: number) => ({
  ...selectTown(state, index),
  collapsed: false,
})

export const setToday = (state: PlannerState, today: number) => ({ ...state, today })

// ─────────────  Сохранение  ─────────────

/**
 * Состояние из localStorage — или null, если сохранено что-то не то: старый
 * формат, ручная правка, данные игры поменялись. Неизвестные постройки
 * выбрасываются молча — так переживается и обновление данных.
 */
export function restore(json: string | null): PlannerState | null {
  try {
    const saved = JSON.parse(json ?? 'null') as PlannerState | null
    if (!saved || !Array.isArray(saved.plans) || saved.plans.length === 0) return null
    const plans = saved.plans.map((plan) => {
      if (!Array.isArray(plan.towns) || plan.towns.length === 0) throw new Error('пустой план')
      const towns = plan.towns.map((town) => {
        if (!BY_ID[town.faction]) throw new Error(`нет фракции ${town.faction}`)
        const known = (id: string) => BY_ID[town.faction].has(id)
        return { ...town, built: town.built.filter(known), targets: town.targets.filter(known) }
      })
      return { ...plan, towns, active: Math.min(Math.max(0, plan.active), towns.length - 1) }
    })
    return {
      ...saved,
      plans,
      activePlan: Math.min(Math.max(0, saved.activePlan), plans.length - 1),
      collapsed: Boolean(saved.collapsed),
      today: saved.today >= 1 && saved.today <= WEEK ? saved.today : 1,
    }
  } catch {
    return null
  }
}
