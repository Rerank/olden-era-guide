import type { ReactNode } from 'react'
import { Link } from '../../app/Link'
import type { Screen } from '../../app/routes'
import { Tag } from '../../shared/ui/Tag'

type Props = {
  icon: string
  name: string
  /** число объектов раздела; у инструментов его нет */
  count?: string
  text: string
} & (
  | { to: Screen; soon?: never }
  | {
      to?: never
      /** раздел, которого ещё нет: не ссылка, по щелчку — подсказка */
      soon: { label: string; onClick: () => void }
    }
)

/**
 * Плитка раздела или инструмента — ссылка целиком: иконка слева, справа
 * название, число объектов и что внутри. Раздел «скоро» — кнопка
 * с подсказкой: перейти пока некуда.
 */
export function HomeTile({ icon, name, count, text, to, soon }: Props) {
  const inner: ReactNode = (
    <>
      <img className="home-tile__icon" src={icon} alt="" width={64} height={64} />
      <span className="home-tile__body">
        <span className="home-tile__name">
          {name}
          {soon && <Tag>{soon.label}</Tag>}
        </span>
        {count && <span className="home-tile__count">{count}</span>}
        <span className="home-tile__text">{text}</span>
      </span>
    </>
  )

  if (soon) {
    return (
      <button type="button" className="home-tile home-tile--soon" onClick={soon.onClick}>
        {inner}
      </button>
    )
  }

  return (
    <Link to={to} className="home-tile">
      {inner}
    </Link>
  )
}
