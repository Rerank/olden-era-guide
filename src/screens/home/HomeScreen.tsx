import { ROUTES, SCREENS, type ScreenGroup } from '../../app/routes'
import { t } from '../../i18n'
import { SiteSearch } from '../../shared/search/SiteSearch'
import { HomeTile } from './HomeTile'
import { TILES, type TileScreen } from './tiles'
import './home.css'

const GROUPS: ScreenGroup[] = ['reference', 'tools']

/** Экраны группы в порядке шапки — у главной группы нет, она сюда не попадёт. */
const screensOf = (group: ScreenGroup) =>
  SCREENS.filter((screen): screen is TileScreen => ROUTES[screen].group === group)

/**
 * Главная — точка входа: заголовок, крупный поиск по всему справочнику
 * и плитки разделов двумя группами, как в шапке, — «Справочник»
 * и «Инструменты».
 */
export function HomeScreen() {
  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
        {/* игра — второй строкой заголовка: справочник открывают и по прямой ссылке */}
        <h1 className="home-hero__title" id="home-title">
          {t.home.title} <span className="home-hero__game">{t.gameTitle}</span>
        </h1>
        <SiteSearch variant="hero" />
      </section>

      {GROUPS.map((group) => (
        <section key={group} className="home-group" aria-labelledby={`home-${group}`}>
          <h2 className="home-group__title" id={`home-${group}`}>
            {t.screenGroups[group]}
          </h2>

          <div className="home-tiles">
            {screensOf(group).map((screen) => (
              <HomeTile
                key={screen}
                to={screen}
                icon={TILES[screen].icon}
                count={TILES[screen].count}
                {...t.home.tiles[screen]}
              />
            ))}
          </div>
        </section>
      ))}
    </>
  )
}
