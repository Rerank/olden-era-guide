import { useEffect, useState } from 'react'
import * as planner from './planner'
import type { PlannerState } from './planner'

/**
 * Ключ в localStorage. Формат поменяется — меняем и ключ: старое сохранение
 * тогда просто не прочитается, а не сломает экран (restore его и так отбросит).
 */
const STORAGE = 'olden-era-guide:buildings-planner:v1'

function load(): PlannerState {
  try {
    return planner.restore(localStorage.getItem(STORAGE)) ?? planner.INITIAL_STATE
  } catch {
    // хранилище недоступно (приватный режим, запрет браузера) — работаем без него
    return planner.INITIAL_STATE
  }
}

/**
 * Состояние планировщика: useState за фасадом хука, правила правок — чистые
 * функции в planner.ts. План переживает перезагрузку страницы: он хранится
 * в браузере — планируют обычно на несколько игровых дней вперёд.
 */
export function usePlanner() {
  const [state, setState] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE, JSON.stringify(state))
    } catch {
      // нет места или хранилище запрещено — план просто не запомнится
    }
  }, [state])

  /** правка из planner.ts, привязанная к состоянию */
  const bind =
    <Args extends unknown[]>(change: (state: PlannerState, ...args: Args) => PlannerState) =>
    (...args: Args) =>
      setState((current) => change(current, ...args))

  return {
    state,
    toggleBuilt: bind(planner.toggleBuilt),
    toggleTarget: bind(planner.toggleTarget),
    setFaction: bind(planner.setFaction),
    selectTown: bind(planner.selectTown),
    addTown: bind(planner.addTown),
    removeTown: bind(planner.removeTown),
    clearPlan: bind(planner.clearPlan),
    togglePlan: bind(planner.togglePlan),
    addPlan: bind(planner.addPlan),
    removePlan: bind(planner.removePlan),
    showTown: bind(planner.showTown),
    setToday: bind(planner.setToday),
  }
}

export type Planner = ReturnType<typeof usePlanner>
