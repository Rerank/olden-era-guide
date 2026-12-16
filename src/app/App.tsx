import {
  Activity,
  lazy,
  Suspense,
  useEffect,
  useState,
  type ComponentType,
  type LazyExoticComponent,
} from 'react'
import { t } from '../i18n'
import { Toast } from '../shared/ui/Toast'
import { useScreen } from './router'
import { ROUTES, SCREENS, type Screen } from './routes'
import { SiteHeader } from './SiteHeader'

/**
 * Экраны грузятся лениво: код экрана — и его данные — скачивается, когда
 * экран открывают впервые. Калькулятор не тянет за собой рейтинг, а потом —
 * и справочник. В сборке каждый экран — отдельный файл.
 */
const SCREEN_COMPONENTS: Record<Screen, LazyExoticComponent<ComponentType>> = {
  home: lazy(() =>
    import('../screens/home/HomeScreen').then((module) => ({ default: module.HomeScreen })),
  ),
  creatures: lazy(() =>
    import('../screens/creatures/CreaturesScreen').then((module) => ({
      default: module.CreaturesScreen,
    })),
  ),
  heroes: lazy(() =>
    import('../screens/heroes/HeroesScreen').then((module) => ({ default: module.HeroesScreen })),
  ),
  skills: lazy(() =>
    import('../screens/skills/SkillsScreen').then((module) => ({ default: module.SkillsScreen })),
  ),
  spells: lazy(() =>
    import('../screens/spells/SpellsScreen').then((module) => ({ default: module.SpellsScreen })),
  ),
  laws: lazy(() =>
    import('../screens/laws/LawsScreen').then((module) => ({ default: module.LawsScreen })),
  ),
  artifacts: lazy(() =>
    import('../screens/artifacts/ArtifactsScreen').then((module) => ({
      default: module.ArtifactsScreen,
    })),
  ),
  calculator: lazy(() =>
    import('../screens/calculator/CalculatorScreen').then((module) => ({
      default: module.CalculatorScreen,
    })),
  ),
  army: lazy(() =>
    import('../screens/army/ArmyScreen').then((module) => ({ default: module.ArmyScreen })),
  ),
  rating: lazy(() =>
    import('../screens/rating/RatingScreen').then((module) => ({ default: module.RatingScreen })),
  ),
}

/**
 * Оболочка: шапка сайта, экраны и всплывающая подсказка.
 *
 * Открытый хотя бы раз экран не размонтируется: Activity прячет его через
 * display: none и отключает его эффекты. Поэтому при переключении
 * сохраняется всё — ввод, результаты, раскрытые блоки, прокрутка. Самим
 * экранам об этом знать не нужно: их состояние живёт в них же.
 */
export function App() {
  const screen = useScreen()

  // Экраны, которые уже открывали. Список дополняется прямо при отрисовке,
  // а не в эффекте: новый экран появляется в том же кадре, без лишнего прохода
  const [opened, setOpened] = useState<Screen[]>([screen])
  if (!opened.includes(screen)) setOpened([...opened, screen])

  // Заголовок вкладки браузера — по экрану. До запуска скриптов его задаёт
  // сам HTML: index.html у корня сайта, копия с подставленным заголовком у остальных
  useEffect(() => {
    document.title = t.screens[screen].documentTitle
  }, [screen])

  // Ширина страницы — по экрану: инструменты сверстаны под прежние 1024px,
  // а справочнику нужна ширина — список и карточка стоят рядом
  const wide = ROUTES[screen].group !== 'tools'

  return (
    <div className={'page__inner' + (wide ? ' page__inner--wide' : '')}>
      <SiteHeader screen={screen} />

      {SCREENS.filter((target) => opened.includes(target)).map((target) => {
        const ScreenComponent = SCREEN_COMPONENTS[target]
        return (
          <Activity key={target} mode={target === screen ? 'visible' : 'hidden'}>
            {/* пока код экрана грузится, на его месте пусто — это доли секунды */}
            <Suspense fallback={null}>
              <ScreenComponent />
            </Suspense>
          </Activity>
        )
      })}

      <Toast />
    </div>
  )
}
