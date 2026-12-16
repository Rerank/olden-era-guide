import { t } from '../i18n'
import { Link } from './Link'
import { HOME_SCREEN, SCREEN_GROUPS, type Screen } from './routes'
import './site-header.css'

type Props = {
  /** открытый экран — его пункт отмечен */
  screen: Screen
}

/**
 * Шапка сайта: название игры — ссылка на корень сайта — и пункты экранов
 * группами («Справочник», «Инструменты»). Одна на все экраны, поэтому стоит
 * над шапкой экрана, а не внутри неё.
 */
export function SiteHeader({ screen }: Props) {
  return (
    <div className="site-header">
      <Link to={HOME_SCREEN} className="site-header__game">
        {t.gameTitle}
      </Link>

      <nav className="site-header__nav" aria-label={t.nav}>
        {SCREEN_GROUPS.map(({ group, screens }) => (
          <div
            key={group}
            className="site-header__group"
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
    </div>
  )
}
