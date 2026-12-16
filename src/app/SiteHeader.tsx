import { t } from '../i18n'
import { SiteSearch } from '../shared/search/SiteSearch'
import { LangSwitch } from './LangSwitch'
import { Link } from './Link'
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
 * Название игры ведёт на главную; на самой главной это просто текст.
 */
export function SiteHeader({ screen }: Props) {
  return (
    <header className="site-header">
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
          {screen !== HOME_SCREEN && <SiteSearch variant="bar" />}
          <LangSwitch />
        </div>
      </div>

      <nav className="site-header__nav" aria-label={t.nav}>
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
    </header>
  )
}
