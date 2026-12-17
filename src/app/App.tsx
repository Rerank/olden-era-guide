import { Activity, Suspense, useEffect, useState } from 'react'
import { t } from '../i18n'
import { Toast } from '../shared/ui/Toast'
import { useScreen } from './router'
import { ROUTES, SCREENS, type Screen } from './routes'
import { preloadInBackground, screenComponent } from './screenComponents'
import { SiteHeader } from './SiteHeader'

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

  // С главной и из справочника переходят по разделам — их код скачивается
  // заранее, в фоне, чтобы первый щелчок не ждал. Кто пришёл прямо
  // в калькулятор, армии или рейтинг, справочник не качает: может, он ему
  // и не понадобится. Порядок — как в шапке: разделы, потом инструменты
  useEffect(() => {
    if (ROUTES[screen].group === 'tools') return
    void preloadInBackground(
      screen,
      SCREENS.filter((other) => other !== screen && other !== 'home'),
    )
  }, [screen])

  // Заголовок вкладки браузера — по экрану. До запуска скриптов его задаёт
  // сам HTML: index.html у корня сайта, копия с подставленным заголовком у остальных
  useEffect(() => {
    document.title = t.screens[screen].documentTitle
  }, [screen])

  // Ширина страницы — по экрану: инструменты сверстаны под прежние 1024px,
  // справочнику нужна ширина — список и карточка стоят рядом, а планировщику
  // построек ещё больше — сетка в 9 столбцов, как в игре, и план рядом
  const width = ROUTES[screen].full
    ? ' page__inner--full'
    : ROUTES[screen].group !== 'tools'
      ? ' page__inner--wide'
      : ''

  return (
    <div className={'page__inner' + width}>
      <SiteHeader screen={screen} />

      {SCREENS.filter((target) => opened.includes(target)).map((target) => {
        const ScreenComponent = screenComponent(target)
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
