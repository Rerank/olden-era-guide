/**
 * Экраны приложения: адрес и группа в шапке. Модуль без React и без
 * import.meta.env: его читает не только приложение, но и сборка —
 * vite.config.ts кладёт копию index.html по адресу каждого экрана
 * (зачем — см. там). Компоненты экранов подключает App.tsx.
 */

export type Screen = 'calculator' | 'army' | 'rating'

/**
 * Группы в шапке: справочник по игре и инструменты-калькуляторы. Справочника
 * пока нет — его разделы встанут в первую группу.
 */
export type ScreenGroup = 'reference' | 'tools'

type Route = {
  /**
   * Адрес относительно корня сайта. Со слешем на конце: экран в сборке лежит
   * папкой с index.html, и GitHub Pages отдаёт её именно так, а адрес без
   * слеша перенаправляет на адрес со слешем. Пустой — корень сайта.
   */
  path: string
  group: ScreenGroup
}

/** Порядок объявления — порядок пунктов в шапке. */
export const ROUTES: Record<Screen, Route> = {
  calculator: { path: '', group: 'tools' },
  army: { path: 'army/', group: 'tools' },
  rating: { path: 'rating/', group: 'tools' },
}

/** Экраны в порядке объявления. */
export const SCREENS = Object.keys(ROUTES) as Screen[]

/** Группы в порядке шапки и экраны каждой — пустые группы не показываются. */
export const SCREEN_GROUPS = (['reference', 'tools'] as const)
  .map((group) => ({ group, screens: SCREENS.filter((screen) => ROUTES[screen].group === group) }))
  .filter(({ screens }) => screens.length > 0)

/** Экран в корне сайта — им же открывается неизвестный адрес. */
export const HOME_SCREEN = SCREENS.find((screen) => ROUTES[screen].path === '')!

/** Полный адрес экрана: `base` — корень сайта, например '/calcDmgOldenEra/'. */
export const screenPath = (screen: Screen, base: string) => base + ROUTES[screen].path

/**
 * Какой экран открыт по этому адресу. Чужой или неизвестный адрес — корень
 * сайта: GitHub Pages такие адреса до приложения не пропустит, а дев-сервер
 * отдаёт приложение по любому адресу.
 */
export function screenFromPath(pathname: string, base: string): Screen {
  if (!pathname.startsWith(base)) return HOME_SCREEN

  // «army» и «army/» — один экран: без слеша адрес набирают руками
  const rest = pathname.slice(base.length)
  const path = rest === '' ? '' : rest.replace(/\/*$/, '/')

  return SCREENS.find((screen) => ROUTES[screen].path === path) ?? HOME_SCREEN
}
