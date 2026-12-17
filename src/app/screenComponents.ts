import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import type { Screen } from './routes'

/**
 * Код экранов. Экраны грузятся лениво: код экрана — и его данные —
 * скачивается, когда экран открывают впервые. Калькулятор не тянет за собой
 * рейтинг и справочник. В сборке каждый экран — отдельный файл.
 *
 * Загрузчики вынесены сюда, а не в App.tsx, чтобы их могла позвать и ссылка
 * (Link): при наведении на неё код экрана начинает грузиться заранее,
 * и к щелчку он уже на месте. Повторный вызов загрузчика ничего не качает —
 * модуль браузер уже помнит.
 */
const LOADERS: Record<Screen, () => Promise<{ default: ComponentType }>> = {
  home: () => import('../screens/home/HomeScreen').then((m) => ({ default: m.HomeScreen })),
  creatures: () =>
    import('../screens/creatures/CreaturesScreen').then((m) => ({ default: m.CreaturesScreen })),
  heroes: () => import('../screens/heroes/HeroesScreen').then((m) => ({ default: m.HeroesScreen })),
  skills: () => import('../screens/skills/SkillsScreen').then((m) => ({ default: m.SkillsScreen })),
  spells: () => import('../screens/spells/SpellsScreen').then((m) => ({ default: m.SpellsScreen })),
  laws: () => import('../screens/laws/LawsScreen').then((m) => ({ default: m.LawsScreen })),
  artifacts: () =>
    import('../screens/artifacts/ArtifactsScreen').then((m) => ({ default: m.ArtifactsScreen })),
  calculator: () =>
    import('../screens/calculator/CalculatorScreen').then((m) => ({
      default: m.CalculatorScreen,
    })),
  army: () => import('../screens/army/ArmyScreen').then((m) => ({ default: m.ArmyScreen })),
  rating: () => import('../screens/rating/RatingScreen').then((m) => ({ default: m.RatingScreen })),
}

/** Экраны, чей код уже скачан, — их можно рисовать сразу. */
const loaded = new Map<Screen, ComponentType>()

function load(screen: Screen) {
  return LOADERS[screen]().then((module) => {
    loaded.set(screen, module.default)
    return module
  })
}

const LAZY = Object.fromEntries(
  Object.keys(LOADERS).map((screen) => [screen, lazy(() => load(screen as Screen))]),
) as Record<Screen, LazyExoticComponent<ComponentType>>

/** Какой компонент рисует экран — выбран при первом открытии и дальше не меняется. */
const chosen = new Map<Screen, ComponentType>()

/**
 * Компонент экрана для App. Код уже скачан (навели на ссылку) — сам экран:
 * рисуется в том же кадре. Нет — ленивая обёртка: она приостанавливает
 * отрисовку, пока код грузится, и React потом показывает экран не раньше
 * чем через 300 мс после заглушки (чтобы не мигать) — даже если код пришёл
 * за 15 мс. Поэтому скачанный заранее экран обходит её стороной.
 *
 * Выбор запоминается: если подменить ленивую обёртку на сам экран позже,
 * React сочтёт его другим компонентом и пересоздаст — состояние экрана
 * пропадёт.
 */
export function screenComponent(screen: Screen) {
  let component = chosen.get(screen)
  if (!component) {
    component = loaded.get(screen) ?? LAZY[screen]
    chosen.set(screen, component)
  }
  return component
}

/** Начать загрузку кода экрана заранее — до щелчка по ссылке на него. */
export function preloadScreen(screen: Screen) {
  // ошибку сети покажет сам переход, если до него дойдёт: здесь её глушим,
  // иначе в консоли висело бы необработанное отклонение промиса
  load(screen).catch(() => {})
}
