import type { ComponentType } from 'react'
import type { Screen } from './routes'

/**
 * Код экранов. Экраны грузятся лениво: код экрана — и его данные —
 * скачивается, когда экран открывают впервые. Калькулятор не тянет за собой
 * рейтинг и справочник. В сборке каждый экран — отдельный файл.
 *
 * Чтобы первый щелчок по разделу не ждал загрузки, код экранов можно
 * скачать заранее, в фоне, — preloadInBackground. Повторный вызов загрузчика
 * ничего не качает: модуль браузер уже помнит.
 */
const LOADERS: Record<Screen, () => Promise<{ default: ComponentType }>> = {
  home: () => import('../screens/home/HomeScreen').then((m) => ({ default: m.HomeScreen })),
  creatures: () =>
    import('../screens/creatures/CreaturesScreen').then((m) => ({ default: m.CreaturesScreen })),
  heroes: () => import('../screens/heroes/HeroesScreen').then((m) => ({ default: m.HeroesScreen })),
  skills: () => import('../screens/skills/SkillsScreen').then((m) => ({ default: m.SkillsScreen })),
  classes: () =>
    import('../screens/classes/ClassesScreen').then((m) => ({ default: m.ClassesScreen })),
  spells: () => import('../screens/spells/SpellsScreen').then((m) => ({ default: m.SpellsScreen })),
  laws: () => import('../screens/laws/LawsScreen').then((m) => ({ default: m.LawsScreen })),
  artifacts: () =>
    import('../screens/artifacts/ArtifactsScreen').then((m) => ({ default: m.ArtifactsScreen })),
  objects: () =>
    import('../screens/objects/ObjectsScreen').then((m) => ({ default: m.ObjectsScreen })),
  calculator: () =>
    import('../screens/calculator/CalculatorScreen').then((m) => ({
      default: m.CalculatorScreen,
    })),
  army: () => import('../screens/army/ArmyScreen').then((m) => ({ default: m.ArmyScreen })),
  rating: () => import('../screens/rating/RatingScreen').then((m) => ({ default: m.RatingScreen })),
  buildings: () =>
    import('../screens/buildings/BuildingsScreen').then((m) => ({ default: m.BuildingsScreen })),
}

/** Экраны, чей код уже скачан, — их можно рисовать сразу. */
const loaded = new Map<Screen, ComponentType>()

/** Компонент экрана, если его код уже скачан. */
export const loadedScreen = (screen: Screen) => loaded.get(screen)

/** Скачать код экрана. Повторный вызов ничего не качает и отдаёт тот же компонент. */
export async function loadScreen(screen: Screen) {
  const component = (await LOADERS[screen]()).default
  loaded.set(screen, component)
  return component
}

/** Свободная минута браузера: когда он не занят отрисовкой и ответом пользователю. */
const whenIdle = (callback: () => void) =>
  typeof requestIdleCallback === 'function'
    ? requestIdleCallback(callback, { timeout: 2000 })
    : setTimeout(callback, 200)

/** Пользователь попросил браузер экономить трафик — тогда фоном ничего не качаем. */
const saveData = () =>
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true

let preloading = false

/**
 * Скачать код экранов заранее, в фоне: по одному, в свободные минуты
 * браузера, — чтобы не спорить с картинками открытого экрана. Данные
 * справочника главная уже скачала сама (числа на плитках), поэтому остаётся
 * немного: код всех экранов — около 115 КБ в gzip, меньше основного файла.
 * Зато первый щелчок по разделу мгновенный: код на месте, и экран рисуется
 * в том же кадре (см. LoadedScreen.tsx). На английской странице
 * с данными раздела приходят и его английские тексты — их дожидается сам
 * модуль данных (data/en/overlay.ts), так что в фоне докачиваются и они.
 *
 * Начинает, когда скачан открытый экран (current): сначала — то, что
 * человек видит. Срабатывает один раз за сессию. Возвращает обещание,
 * которое выполнится, когда скачается всё (или если качать не нужно), —
 * для тестов.
 */
export function preloadInBackground(current: Screen, screens: Screen[]): Promise<void> {
  if (preloading || saveData()) return Promise.resolve()
  preloading = true

  const queue = screens.filter((screen) => !loaded.has(screen))
  return new Promise((resolve) => {
    const next = () => {
      const screen = queue.shift()
      if (!screen) return resolve()
      // ошибка сети — не повод бросать остальное: экран догрузится при открытии
      loadScreen(screen)
        .catch(() => {})
        .finally(() => whenIdle(next))
    }
    // открытый экран уже грузит оболочка: второй вызов ничего не качает, только
    // дожидается его
    loadScreen(current)
      .catch(() => {})
      .finally(() => whenIdle(next))
  })
}
