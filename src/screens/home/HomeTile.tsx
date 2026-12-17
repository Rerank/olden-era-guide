import { Link } from '../../app/Link'
import type { Screen } from '../../app/routes'

type Props = {
  icon: string
  name: string
  /** число объектов раздела; у инструментов его нет */
  count?: string
  text: string
  to: Screen
}

/**
 * Плитка раздела или инструмента — ссылка целиком: иконка слева, справа
 * название, число объектов и что внутри.
 */
export function HomeTile({ icon, name, count, text, to }: Props) {
  return (
    <Link to={to} className="home-tile">
      <img className="home-tile__icon" src={icon} alt="" width={64} height={64} />
      <span className="home-tile__body">
        <span className="home-tile__name">{name}</span>
        {count && <span className="home-tile__count">{count}</span>}
        <span className="home-tile__text">{text}</span>
      </span>
    </Link>
  )
}
