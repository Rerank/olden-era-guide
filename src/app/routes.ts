/**
 * Экраны приложения: адрес и группа в шапке. Модуль без React и без
 * import.meta.env: его читает не только приложение, но и сборка —
 * vite.config.ts кладёт копию index.html по адресу каждого экрана
 * (зачем — см. там). Компоненты экранов подключает App.tsx.
 */

export type Screen =
  | 'home'
  | 'creatures'
  | 'heroes'
  | 'skills'
  | 'classes'
  | 'spells'
  | 'laws'
  | 'artifacts'
  | 'objects'
  | 'calculator'
  | 'army'
  | 'rating'
  | 'buildings'

/** Группы в шапке: разделы справочника по игре и инструменты-калькуляторы. */
export type ScreenGroup = 'reference' | 'tools'

type Route = {
  /**
   * Адрес относительно корня сайта. Со слешем на конце: экран в сборке лежит
   * папкой с index.html, и GitHub Pages отдаёт её именно так, а адрес без
   * слеша перенаправляет на адрес со слешем. Пустой — корень сайта.
   */
  path: string
  /** группа в шапке; у главной группы нет — на неё ведёт название игры */
  group?: ScreenGroup
  /**
   * Страница шире справочника: планировщику построек нужны сетка в 9 столбцов,
   * как в игре, и план рядом. Без флага ширина — по группе (см. App.tsx).
   */
  full?: boolean
}

/** Порядок объявления — порядок пунктов в шапке и плиток на главной. */
export const ROUTES: Record<Screen, Route> = {
  home: { path: '' },
  creatures: { path: 'creatures/', group: 'reference' },
  heroes: { path: 'heroes/', group: 'reference' },
  skills: { path: 'skills/', group: 'reference' },
  classes: { path: 'classes/', group: 'reference' },
  spells: { path: 'spells/', group: 'reference' },
  laws: { path: 'laws/', group: 'reference' },
  artifacts: { path: 'artifacts/', group: 'reference' },
  objects: { path: 'objects/', group: 'reference' },
  calculator: { path: 'calculator/', group: 'tools' },
  army: { path: 'army/', group: 'tools' },
  rating: { path: 'rating/', group: 'tools' },
  buildings: { path: 'buildings/', group: 'tools', full: true },
}

/** Экраны в порядке объявления. */
export const SCREENS = Object.keys(ROUTES) as Screen[]

/** Группы в порядке шапки и экраны каждой — пустые группы не показываются. */
export const SCREEN_GROUPS = (['reference', 'tools'] as const)
  .map((group) => ({ group, screens: SCREENS.filter((screen) => ROUTES[screen].group === group) }))
  .filter(({ screens }) => screens.length > 0)

/** Экран в корне сайта — им же открывается неизвестный адрес. */
export const HOME_SCREEN = SCREENS.find((screen) => ROUTES[screen].path === '')!

/** Полный адрес экрана: `base` — корень сайта, например '/olden-era-guide/'. */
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
