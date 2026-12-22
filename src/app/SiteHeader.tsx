import { useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { t } from '../i18n'
import { SiteSearch } from '../shared/search/SiteSearch'
import { LangSwitch } from './LangSwitch'
import { Link } from './Link'
import { NavMenu } from './NavMenu'
import { HOME_SCREEN, SCREEN_GROUPS, type Screen } from './routes'
import './site-header.css'

type Props = {
  /** открытый экран — его пункт отмечен */
  screen: Screen
}

/**
 * Шапка сайта, одна на все экраны: сверху название игры, поиск по справочнику
 * и переключатель языка, под ними пункты экранов двумя группами — «Справочник»
 * и «Инструменты». Двойная линия под шапкой отделяет её от экрана.
 *
 * Пункты не помещаются в строку — вместо неё кнопка с открытым разделом
 * и выпадающее меню (NavMenu). Строка при этом остаётся в разметке, только
 * невидимой: по ней шапка и меряет, помещаются ли пункты.
 *
 * Название игры ведёт на главную; на самой главной это просто текст.
 */
export function SiteHeader({ screen }: Props) {
  const headerRef = useRef<HTMLElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const compact = useCompactNav(headerRef, navRef)

  return (
    <header ref={headerRef} className={'site-header' + (compact ? ' site-header--compact' : '')}>
      <div className="site-header__top">
        {screen === HOME_SCREEN ? (
          <p className="site-header__game">{t.gameTitle}</p>
        ) : (
          <Link to={HOME_SCREEN} className="site-header__game" title={t.toHome}>
            {t.gameTitle}
          </Link>
        )}

        <div className="site-header__tools">
          {/* на главной поиск не в шапке, а крупно под заголовком */}
          {screen !== HOME_SCREEN && <SiteSearch variant="bar" screen={screen} />}
          <LangSwitch />
        </div>
      </div>

      {/* в компактной шапке строка невидима и недоступна, но остаётся для замера */}
      <nav ref={navRef} className="site-header__nav" aria-label={t.nav} inert={compact}>
        {SCREEN_GROUPS.map(({ group, screens }) => (
          <div
            key={group}
            className={`site-header__group site-header__group--${group}`}
            role="group"
            aria-label={t.screenGroups[group]}
          >
            {screens.map((target) => {
              const current = target === screen

              return (
                <Link
                  key={target}
                  to={target}
                  className={'site-header__link' + (current ? ' site-header__link--current' : '')}
                  aria-current={current ? 'page' : undefined}
                >
                  {t.screens[target].nav}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* ключ — экран: после перехода меню открывается закрытым */}
      {compact && <NavMenu key={screen} screen={screen} />}
    </header>
  )
}

/**
 * Помещаются ли пункты в строку. Порога ширины нет: подписи бывают разной
 * длины (и на другом языке будут другими), поэтому меряется сама строка —
 * сумма ширин групп с промежутком между ними против ширины шапки. Группы
 * не сжимаются уже своего текста (пункты не переносятся), поэтому их ширина
 * честная и в строке, и в невидимой строке компактной шапки.
 *
 * Меряем до отрисовки (useLayoutEffect), заново — при изменении ширины шапки
 * и когда догрузятся шрифты: моноширинный шрифт подписей шире запасного.
 */
function useCompactNav(
  headerRef: RefObject<HTMLElement | null>,
  navRef: RefObject<HTMLElement | null>,
) {
  const [compact, setCompact] = useState(false)

  useLayoutEffect(() => {
    const header = headerRef.current
    const nav = navRef.current
    if (!header || !nav) return

    const measure = () => {
      const groups = [...nav.children].map((group) => group.getBoundingClientRect().width)
      const gap = parseFloat(getComputedStyle(nav).columnGap) || 0
      const needed = groups.reduce((sum, width) => sum + width, 0) + gap * (groups.length - 1)
      setCompact(needed > header.clientWidth + 0.5)
    }

    measure()
    void document.fonts?.ready.then(measure)
    // в тестовом окружении наблюдателя может не быть — там шапка всегда строкой
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    observer.observe(header)
    return () => observer.disconnect()
  }, [headerRef, navRef])

  return compact
}
